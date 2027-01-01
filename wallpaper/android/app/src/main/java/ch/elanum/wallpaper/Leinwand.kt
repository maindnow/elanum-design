package ch.elanum.wallpaper

import android.content.res.AssetManager
import android.opengl.EGL14
import android.opengl.EGLConfig
import android.opengl.EGLContext
import android.opengl.EGLDisplay
import android.opengl.EGLSurface
import android.opengl.GLES20
import android.os.Handler
import android.os.HandlerThread
import android.os.Process
import android.util.Log
import android.view.Choreographer
import java.util.concurrent.CountDownLatch
import java.util.concurrent.TimeUnit

/**
 * Eigener Render-Thread mit eigenem EGL-Kontext und Bildtakt. Wallpaper und Vorschau nutzen
 * dieselbe Klasse, jede Fläche hat ihre eigene Instanz.
 *
 * Alle öffentlichen Methoden werden auf dem Hauptthread gerufen. Felder darunter gehören
 * allein dem Render-Thread.
 */
class Leinwand(private val assets: AssetManager) {
    private val thread = HandlerThread("elanum-sand", Process.THREAD_PRIORITY_DISPLAY).apply { start() }
    private val handler = Handler(thread.looper)

    private var fenster: Any? = null
    private var breite = 0
    private var hoehe = 0
    private var px = 1f
    private var sichtbar = false
    private var zustand = Zustand()
    private var zeit = 0.0
    private var letztesBild = 0L
    /** Fortschritt des Logo-Aufbaus, 0 bis 1. Eine neue Leinwand beginnt leer. */
    private var aufbau = 0.0
    /** Bildschirm aus: der Aufbau wartet. */
    private var wartet = false
    private val wischen = Wischen()

    private var anzeige: EGLDisplay = EGL14.EGL_NO_DISPLAY
    private var konfiguration: EGLConfig? = null
    private var kontext: EGLContext = EGL14.EGL_NO_CONTEXT
    private var flaeche: EGLSurface = EGL14.EGL_NO_SURFACE
    private var renderer: SandRenderer? = null
    private var kaputt = false

    private val takt = object : Choreographer.FrameCallback {
        override fun doFrame(jetzt: Long) {
            if (!laeuft()) return
            // Vor dem Zeichnen neu anmelden. Etwas früher als das Soll, der Choreographer
            // wartet dann auf das passende VSync (60, 90 und 120 Hz).
            Choreographer.getInstance()
                .postFrameCallbackDelayed(this, 1000L / bilderProSekunde() - 6)
            if (letztesBild != 0L) {
                val dt = ((jetzt - letztesBild) / 1e9).coerceIn(0.0, 0.1)
                zeit = (zeit + dt * (0.35 + 1.3 * zustand.intensitaet)) % 600.0
                wischen.weiter(dt)
                if (!wartet) aufbau = (aufbau + dt / AUFBAU_SEKUNDEN[zustand.aufart]).coerceAtMost(1.0)
            }
            letztesBild = jetzt
            zeichnen()
        }
    }

    /** [neu] ist ein Surface, SurfaceHolder oder SurfaceTexture. */
    fun flaecheSetzen(neu: Any, b: Int, h: Int, pixelProDp: Float) {
        handler.post {
            if (fenster !== neu || b != breite || h != hoehe) flaecheFreigeben()
            fenster = neu
            breite = b
            hoehe = h
            px = pixelProDp
            zeichnen()
            planen()
        }
    }

    /** Kehrt erst zurück, wenn die Fläche nicht mehr benutzt wird. */
    fun flaecheWeg() = warten {
        fenster = null
        planen()
        flaecheFreigeben()
    }

    fun sichtbarkeit(neu: Boolean) {
        handler.post {
            if (sichtbar == neu) return@post
            sichtbar = neu
            if (neu) {
                wartet = false
                zeichnen()
            }
            planen()
        }
    }

    /** Weg des Fingers seit dem Aufsetzen, in Pixeln. */
    fun ziehen(dx: Float, dy: Float) {
        handler.post { if (laeuft()) wischen.ziehen(dx, dy, breite, hoehe) }
    }

    fun loslassen() {
        handler.post { wischen.loslassen() }
    }

    fun blaettern(seiten: Float) {
        handler.post { if (laeuft()) wischen.stossen(seiten, breite) }
    }

    /** Spielt den Aufbau von vorn. */
    fun aufbauStarten() {
        handler.post {
            aufbau = 0.0
            wartet = false
            letztesBild = 0L
            if (sichtbar) zeichnen()
        }
    }

    /**
     * Legt das leere Bild schon jetzt in die Fläche, auch wenn sie unsichtbar ist. So blitzt beim
     * Einschalten nicht kurz das fertige Logo auf.
     */
    fun bildschirmAus() {
        handler.post {
            aufbau = 0.0
            wartet = true
            zeichnen()
        }
    }

    fun bildschirmAn() {
        handler.post {
            wartet = false
            letztesBild = 0L
        }
    }

    fun zustandSetzen(neu: Zustand) {
        handler.post {
            if (neu == zustand) return@post
            val taktGleich = neu.ruhig == zustand.ruhig && neu.bilderProSekunde == zustand.bilderProSekunde
            zustand = neu
            if (sichtbar && neu.ruhig) zeichnen()
            if (!taktGleich) planen()
        }
    }

    fun sofortZeichnen() = warten { zeichnen() }

    fun beenden() {
        warten {
            fenster = null
            sichtbar = false
            planen()
            allesFreigeben()
        }
        thread.quitSafely()
    }

    private fun warten(aufgabe: () -> Unit) {
        val fertig = CountDownLatch(1)
        val angenommen = handler.post {
            try {
                aufgabe()
            } finally {
                fertig.countDown()
            }
        }
        if (angenommen) fertig.await(2, TimeUnit.SECONDS)
    }

    /** Beim Wischen und beim Aufbau aus dem Sand doppelt so viele Bilder: Zeichen und Körner laufen dann ruhig. */
    private fun bilderProSekunde() =
        if ((wischen.lebt || (zustand.aufart == 1 && aufbau < 1.0)) && zustand.bilderProSekunde >= 30) 60 else zustand.bilderProSekunde

    private fun laeuft() = sichtbar && fenster != null && !zustand.ruhig

    /** Unsichtbar oder ruhig heisst: kein einziger Rückruf mehr. */
    private fun planen() {
        val choreographer = Choreographer.getInstance()
        choreographer.removeFrameCallback(takt)
        letztesBild = 0L
        if (laeuft()) choreographer.postFrameCallback(takt) else wischen.stillstehen()
    }

    private fun zeichnen() {
        val ziel = fenster ?: return
        if (breite <= 0 || hoehe <= 0 || !kontextBereit()) return
        if (flaeche == EGL14.EGL_NO_SURFACE) {
            flaeche = try {
                EGL14.eglCreateWindowSurface(anzeige, konfiguration, ziel, intArrayOf(EGL14.EGL_NONE), 0)
            } catch (e: IllegalArgumentException) {
                Log.w(NAME, "Fläche ist nicht mehr gültig", e)
                EGL14.EGL_NO_SURFACE
            }
            if (flaeche == EGL14.EGL_NO_SURFACE) return
        }
        if (!EGL14.eglMakeCurrent(anzeige, flaeche, flaeche, kontext)) return fehlerBehandeln()

        if (renderer == null && !kaputt) {
            try {
                renderer = SandRenderer(assets)
            } catch (e: Exception) {
                kaputt = true
                Log.e(NAME, "Renderer startet nicht", e)
            }
        }
        // Ohne Animationen steht das Logo sofort fertig da.
        if (zustand.ruhig) aufbau = 1.0
        try {
            renderer?.zeichne(breite, hoehe, px, zeit.toFloat(), aufbau.toFloat(), zustand, wischen.x.toFloat(), wischen.y.toFloat())
                ?: grundfarbe()
        } catch (e: IllegalStateException) {
            kaputt = true
            renderer = null
            Log.e(NAME, "Zeichnen fehlgeschlagen", e)
            grundfarbe()
        }
        if (!EGL14.eglSwapBuffers(anzeige, flaeche)) fehlerBehandeln()
    }

    /** Rückfall, wenn die Shader auf dem Gerät nicht laufen: ruhige Fläche im gewählten Ton. */
    private fun grundfarbe() {
        val farbe = tonFarbe(zustand.ton)
        GLES20.glBindFramebuffer(GLES20.GL_FRAMEBUFFER, 0)
        GLES20.glViewport(0, 0, breite, hoehe)
        GLES20.glClearColor(
            (farbe shr 16 and 0xFF) / 255f, (farbe shr 8 and 0xFF) / 255f, (farbe and 0xFF) / 255f, 1f,
        )
        GLES20.glClear(GLES20.GL_COLOR_BUFFER_BIT)
    }

    private fun kontextBereit(): Boolean {
        if (kontext != EGL14.EGL_NO_CONTEXT) return true
        anzeige = EGL14.eglGetDisplay(EGL14.EGL_DEFAULT_DISPLAY)
        val version = IntArray(2)
        if (!EGL14.eglInitialize(anzeige, version, 0, version, 1)) return false
        val wunsch = intArrayOf(
            EGL14.EGL_RENDERABLE_TYPE, EGL14.EGL_OPENGL_ES2_BIT,
            EGL14.EGL_SURFACE_TYPE, EGL14.EGL_WINDOW_BIT,
            EGL14.EGL_RED_SIZE, 8,
            EGL14.EGL_GREEN_SIZE, 8,
            EGL14.EGL_BLUE_SIZE, 8,
            EGL14.EGL_NONE,
        )
        val gefunden = arrayOfNulls<EGLConfig>(1)
        val anzahl = IntArray(1)
        if (!EGL14.eglChooseConfig(anzeige, wunsch, 0, gefunden, 0, 1, anzahl, 0) || anzahl[0] == 0) return false
        konfiguration = gefunden[0]
        kontext = EGL14.eglCreateContext(
            anzeige, konfiguration, EGL14.EGL_NO_CONTEXT,
            intArrayOf(EGL14.EGL_CONTEXT_CLIENT_VERSION, 2, EGL14.EGL_NONE), 0,
        )
        return kontext != EGL14.EGL_NO_CONTEXT
    }

    private fun fehlerBehandeln() {
        val fehler = EGL14.eglGetError()
        Log.w(NAME, "EGL-Fehler 0x${Integer.toHexString(fehler)}")
        // Kontextverlust: alles neu anlegen. Sonst nur die Fläche; das nächste Bild versucht es wieder.
        if (fehler == EGL14.EGL_CONTEXT_LOST) allesFreigeben() else flaecheFreigeben()
    }

    private fun flaecheFreigeben() {
        if (flaeche == EGL14.EGL_NO_SURFACE) return
        EGL14.eglMakeCurrent(anzeige, EGL14.EGL_NO_SURFACE, EGL14.EGL_NO_SURFACE, EGL14.EGL_NO_CONTEXT)
        EGL14.eglDestroySurface(anzeige, flaeche)
        flaeche = EGL14.EGL_NO_SURFACE
    }

    /** Die GL-Objekte des Renderers verschwinden mit dem Kontext. Das Display teilen sich alle. */
    private fun allesFreigeben() {
        flaecheFreigeben()
        if (kontext != EGL14.EGL_NO_CONTEXT) {
            EGL14.eglDestroyContext(anzeige, kontext)
            kontext = EGL14.EGL_NO_CONTEXT
            EGL14.eglReleaseThread()
        }
        renderer = null
        kaputt = false
    }

    private companion object {
        const val NAME = "ElanumSand"

        /** Dauer je Aufbauart, gleich wie DAUER in kern/sand.js. «Aus dem Sand» braucht am längsten. */
        val AUFBAU_SEKUNDEN = doubleArrayOf(4.2, 6.5, 4.2)
    }
}

/** Grundfarbe je Ton, auch für die Systemfarben des Wallpapers. */
fun tonFarbe(ton: Int): Int = when (ton) {
    TON_TINTE -> 0xFF16363B.toInt()
    else -> 0xFFF5E7CD.toInt()
}
