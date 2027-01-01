package ch.elanum.wallpaper

import android.content.res.AssetManager
import android.graphics.Bitmap
import android.graphics.BitmapFactory
import android.opengl.GLES20
import android.opengl.GLUtils
import java.nio.ByteBuffer
import java.nio.ByteOrder

/**
 * Zwei Durchgänge in OpenGL ES 2.0: relief.frag in eine Textur mit halber Auflösung,
 * danach bild.frag auf den Schirm. Braucht einen aktuellen GL-Kontext.
 * Alle Objekte verschwinden mit dem Kontext.
 */
class SandRenderer(assets: AssetManager) {
    private val relief: Programm
    private val bild: Programm
    private val logo: Int
    private val form: Int
    private val dreieck: Int
    private val reliefTextur: Int
    private val reliefPuffer: Int
    private var reliefBreite = 0
    private var reliefHoehe = 0

    init {
        relief = Programm(lesen(assets, "kern/relief.frag"))
        bild = Programm(lesen(assets, "kern/bild.frag"))

        val id = IntArray(1)
        GLES20.glGenBuffers(1, id, 0)
        dreieck = id[0]
        val ecken = ByteBuffer.allocateDirect(6 * 4).order(ByteOrder.nativeOrder()).asFloatBuffer()
        ecken.put(floatArrayOf(-1f, -1f, 3f, -1f, -1f, 3f)).position(0)
        GLES20.glBindBuffer(GLES20.GL_ARRAY_BUFFER, dreieck)
        GLES20.glBufferData(GLES20.GL_ARRAY_BUFFER, 6 * 4, ecken, GLES20.GL_STATIC_DRAW)

        // Das Zeichen ohne gemalte Schatten, ein Farbbild mit vormultipliziertem Alpha.
        logo = textur(GLES20.GL_LINEAR_MIPMAP_LINEAR)
        hochladen(assets, "kern/murmel.png", vormultipliziert = true)
        GLES20.glGenerateMipmap(GLES20.GL_TEXTURE_2D)
        // form.png trägt Daten, keine Farbe: unverändert laden, ohne Mipmaps.
        form = textur(GLES20.GL_LINEAR)
        hochladen(assets, "kern/form.png", vormultipliziert = false)

        reliefTextur = textur(GLES20.GL_LINEAR)
        GLES20.glGenFramebuffers(1, id, 0)
        reliefPuffer = id[0]
    }

    fun zeichne(breite: Int, hoehe: Int, px: Float, zeit: Float, auf: Float, z: Zustand, zugX: Float, zugY: Float) {
        val halbB = (breite + 1) / 2
        val halbH = (hoehe + 1) / 2
        if (halbB != reliefBreite || halbH != reliefHoehe) reliefAnlegen(halbB, halbH)

        GLES20.glBindBuffer(GLES20.GL_ARRAY_BUFFER, dreieck)
        GLES20.glEnableVertexAttribArray(0)
        GLES20.glVertexAttribPointer(0, 2, GLES20.GL_FLOAT, false, 0, 0)

        GLES20.glActiveTexture(GLES20.GL_TEXTURE1)
        GLES20.glBindTexture(GLES20.GL_TEXTURE_2D, logo)
        GLES20.glActiveTexture(GLES20.GL_TEXTURE2)
        GLES20.glBindTexture(GLES20.GL_TEXTURE_2D, form)
        GLES20.glActiveTexture(GLES20.GL_TEXTURE0)
        GLES20.glBindTexture(GLES20.GL_TEXTURE_2D, 0)
        GLES20.glBindFramebuffer(GLES20.GL_FRAMEBUFFER, reliefPuffer)
        durchgang(relief, halbB, halbH, breite, hoehe, px, zeit, auf, z, zugX, zugY)

        GLES20.glBindFramebuffer(GLES20.GL_FRAMEBUFFER, 0)
        GLES20.glBindTexture(GLES20.GL_TEXTURE_2D, reliefTextur)
        durchgang(bild, breite, hoehe, breite, hoehe, px, zeit, auf, z, zugX, zugY)
    }

    /** Lage und Grösse werden am Schirm bestimmt und auf das Ziel des Durchgangs umgerechnet. */
    private fun durchgang(
        p: Programm, zielB: Int, zielH: Int, breite: Int, hoehe: Int, px: Float, zeit: Float, auf: Float,
        z: Zustand, zugX: Float, zugY: Float,
    ) {
        // «Aus dem Sand»: Die Kugel kommt näher, gleich wie in kern/sand.js
        val fern = if (z.aufart == 1 && !z.ruhig && auf < .6f) 1f - auf / .6f else 0f
        val radius = zeichenRadius(breite, hoehe, z.groesse) * (1f - .14f * fern * fern * (3f - 2f * fern))
        val rand = zeichenRand(breite, hoehe, z.groesse)
        val mitteX = rand + (breite - 2 * rand) * z.lageX + zugX
        val mitteVonOben = rand + (hoehe - 2 * rand) * z.lageY + zugY
        val sx = zielB.toFloat() / breite
        val sy = zielH.toFloat() / hoehe

        GLES20.glViewport(0, 0, zielB, zielH)
        GLES20.glUseProgram(p.id)
        GLES20.glUniform2f(p.res, zielB.toFloat(), zielH.toFloat())
        GLES20.glUniform2f(p.mitte, mitteX * sx, (hoehe - mitteVonOben) * sy)
        GLES20.glUniform2f(p.zug, zugX / radius, -zugY / radius)
        GLES20.glUniform1f(p.radius, radius * sx)
        GLES20.glUniform1f(p.px, px * sx)
        GLES20.glUniform1f(p.zeit, zeit)
        GLES20.glUniform1f(p.intensitaet, z.intensitaet)
        GLES20.glUniform1f(p.stil, z.stil.toFloat())
        GLES20.glUniform1f(p.auf, auf)
        GLES20.glUniform1f(p.aufart, z.aufart.toFloat())
        GLES20.glUniform1f(p.ton, z.ton.toFloat())
        GLES20.glUniform1i(p.reliefEinheit, 0)
        GLES20.glUniform1i(p.logoEinheit, 1)
        GLES20.glUniform1i(p.formEinheit, 2)
        GLES20.glDrawArrays(GLES20.GL_TRIANGLES, 0, 3)
    }

    private fun reliefAnlegen(breite: Int, hoehe: Int) {
        GLES20.glActiveTexture(GLES20.GL_TEXTURE0)
        GLES20.glBindTexture(GLES20.GL_TEXTURE_2D, reliefTextur)
        GLES20.glTexImage2D(
            GLES20.GL_TEXTURE_2D, 0, GLES20.GL_RGBA, breite, hoehe, 0,
            GLES20.GL_RGBA, GLES20.GL_UNSIGNED_BYTE, null,
        )
        GLES20.glBindFramebuffer(GLES20.GL_FRAMEBUFFER, reliefPuffer)
        GLES20.glFramebufferTexture2D(
            GLES20.GL_FRAMEBUFFER, GLES20.GL_COLOR_ATTACHMENT0, GLES20.GL_TEXTURE_2D, reliefTextur, 0,
        )
        check(GLES20.glCheckFramebufferStatus(GLES20.GL_FRAMEBUFFER) == GLES20.GL_FRAMEBUFFER_COMPLETE) {
            "Framebuffer unvollständig"
        }
        reliefBreite = breite
        reliefHoehe = hoehe
    }

    private fun textur(verkleinern: Int): Int {
        val id = IntArray(1)
        GLES20.glGenTextures(1, id, 0)
        GLES20.glActiveTexture(GLES20.GL_TEXTURE0)
        GLES20.glBindTexture(GLES20.GL_TEXTURE_2D, id[0])
        GLES20.glTexParameteri(GLES20.GL_TEXTURE_2D, GLES20.GL_TEXTURE_MIN_FILTER, verkleinern)
        GLES20.glTexParameteri(GLES20.GL_TEXTURE_2D, GLES20.GL_TEXTURE_MAG_FILTER, GLES20.GL_LINEAR)
        GLES20.glTexParameteri(GLES20.GL_TEXTURE_2D, GLES20.GL_TEXTURE_WRAP_S, GLES20.GL_CLAMP_TO_EDGE)
        GLES20.glTexParameteri(GLES20.GL_TEXTURE_2D, GLES20.GL_TEXTURE_WRAP_T, GLES20.GL_CLAMP_TO_EDGE)
        return id[0]
    }

    /** Lädt in die gebundene Textur. texImage2D legt die erste Bildzeile auf v=0. */
    private fun hochladen(assets: AssetManager, pfad: String, vormultipliziert: Boolean) {
        val optionen = BitmapFactory.Options().apply {
            inScaled = false
            inPremultiplied = vormultipliziert
            inPreferredConfig = Bitmap.Config.ARGB_8888
        }
        val bitmap = assets.open(pfad).use { BitmapFactory.decodeStream(it, null, optionen) }
            ?: error("$pfad ist nicht lesbar")
        GLUtils.texImage2D(GLES20.GL_TEXTURE_2D, 0, bitmap, 0)
        bitmap.recycle()
    }

    private fun lesen(assets: AssetManager, pfad: String): String =
        assets.open(pfad).bufferedReader().use { it.readText() }

    private class Programm(fragment: String) {
        val id: Int = GLES20.glCreateProgram()
        val res: Int
        val mitte: Int
        val zug: Int
        val radius: Int
        val px: Int
        val zeit: Int
        val intensitaet: Int
        val stil: Int
        val auf: Int
        val aufart: Int
        val ton: Int
        val reliefEinheit: Int
        val logoEinheit: Int
        val formEinheit: Int

        init {
            GLES20.glAttachShader(id, shader(GLES20.GL_VERTEX_SHADER, ECKEN))
            GLES20.glAttachShader(id, shader(GLES20.GL_FRAGMENT_SHADER, fragment))
            GLES20.glBindAttribLocation(id, 0, "a")
            GLES20.glLinkProgram(id)
            val ok = IntArray(1)
            GLES20.glGetProgramiv(id, GLES20.GL_LINK_STATUS, ok, 0)
            check(ok[0] != 0) { "Shader verbinden: ${GLES20.glGetProgramInfoLog(id)}" }
            res = ort("u_res")
            mitte = ort("u_c")
            zug = ort("u_zug")
            radius = ort("u_r")
            px = ort("u_px")
            zeit = ort("u_t")
            intensitaet = ort("u_int")
            stil = ort("u_style")
            auf = ort("u_auf")
            aufart = ort("u_aufart")
            ton = ort("u_ton")
            reliefEinheit = ort("u_relief")
            logoEinheit = ort("u_logo")
            formEinheit = ort("u_form")
        }

        private fun ort(name: String) = GLES20.glGetUniformLocation(id, name)

        private fun shader(art: Int, quelle: String): Int {
            val s = GLES20.glCreateShader(art)
            GLES20.glShaderSource(s, quelle)
            GLES20.glCompileShader(s)
            val ok = IntArray(1)
            GLES20.glGetShaderiv(s, GLES20.GL_COMPILE_STATUS, ok, 0)
            check(ok[0] != 0) { "Shader übersetzen: ${GLES20.glGetShaderInfoLog(s)}" }
            return s
        }
    }

    private companion object {
        const val ECKEN = "attribute vec2 a; void main(){ gl_Position = vec4(a, 0.0, 1.0); }"
    }
}
