package ch.elanum.wallpaper

import android.annotation.TargetApi
import android.app.WallpaperColors
import android.content.BroadcastReceiver
import android.content.Context
import android.content.Intent
import android.content.IntentFilter
import android.content.res.Configuration
import android.graphics.Bitmap
import android.graphics.Color
import android.os.Build
import android.os.SystemClock
import android.service.wallpaper.WallpaperService
import android.view.MotionEvent
import android.view.SurfaceHolder

/** Startbildschirm, Sperrbildschirm und Vorschau bekommen je eine eigene Engine mit eigenem Thread. */
class SandWallpaperService : WallpaperService() {
    private val engines = mutableSetOf<SandEngine>()

    /** War der Bildschirm aus, spielt jede Engine den Logo-Aufbau beim nächsten Zeigen neu. */
    private val bildschirm = object : BroadcastReceiver() {
        override fun onReceive(context: Context?, intent: Intent?) {
            when (intent?.action) {
                Intent.ACTION_SCREEN_OFF -> engines.forEach { it.leinwand.bildschirmAus() }
                Intent.ACTION_SCREEN_ON -> engines.forEach { it.leinwand.bildschirmAn() }
            }
        }
    }

    override fun onCreate() {
        super.onCreate()
        registerReceiver(
            bildschirm,
            IntentFilter(Intent.ACTION_SCREEN_OFF).apply { addAction(Intent.ACTION_SCREEN_ON) },
        )
    }

    override fun onDestroy() {
        unregisterReceiver(bildschirm)
        super.onDestroy()
    }

    override fun onCreateEngine(): Engine = SandEngine()

    override fun onConfigurationChanged(newConfig: Configuration) {
        super.onConfigurationChanged(newConfig)
        engines.forEach { it.regie.melden() }
    }

    inner class SandEngine : Engine() {
        val leinwand = Leinwand(assets)
        private var ton = -1

        private var finger = MotionEvent.INVALID_POINTER_ID
        private var startX = 0f
        private var startY = 0f
        private var letzteBeruehrung = 0L
        private var seite = Float.NaN
        val regie = Regie(this@SandWallpaperService) { zustand ->
            leinwand.zustandSetzen(zustand)
            if (zustand.ton != ton) {
                // Beim ersten Stand fragt das System selbst, gemeldet wird nur ein Wechsel.
                val wechsel = ton != -1
                ton = zustand.ton
                if (wechsel && Build.VERSION.SDK_INT >= Build.VERSION_CODES.O_MR1) notifyColorsChanged()
            }
        }

        override fun onCreate(surfaceHolder: SurfaceHolder) {
            super.onCreate(surfaceHolder)
            // Nur mitlesen: Das Wischen gehört weiter dem Startbildschirm.
            setTouchEventsEnabled(true)
            engines += this
            regie.start()
        }

        override fun onSurfaceChanged(holder: SurfaceHolder, format: Int, width: Int, height: Int) {
            super.onSurfaceChanged(holder, format, width, height)
            leinwand.flaecheSetzen(holder, width, height, resources.displayMetrics.density)
            leinwand.sichtbarkeit(isVisible)
        }

        override fun onSurfaceRedrawNeeded(holder: SurfaceHolder) {
            super.onSurfaceRedrawNeeded(holder)
            leinwand.sofortZeichnen()
        }

        override fun onVisibilityChanged(visible: Boolean) {
            if (visible) regie.melden()
            if (!visible) fingerWeg()
            leinwand.sichtbarkeit(visible)
        }

        override fun onTouchEvent(event: MotionEvent) {
            super.onTouchEvent(event)
            letzteBeruehrung = SystemClock.uptimeMillis()
            when (event.actionMasked) {
                MotionEvent.ACTION_DOWN -> {
                    finger = event.getPointerId(0)
                    startX = event.x
                    startY = event.y
                }
                MotionEvent.ACTION_MOVE -> {
                    val i = event.findPointerIndex(finger)
                    if (i >= 0) leinwand.ziehen(event.getX(i) - startX, event.getY(i) - startY)
                }
                MotionEvent.ACTION_POINTER_UP ->
                    if (event.getPointerId(event.actionIndex) == finger) fingerWeg()
                MotionEvent.ACTION_UP, MotionEvent.ACTION_CANCEL -> fingerWeg()
            }
        }

        private fun fingerWeg() {
            finger = MotionEvent.INVALID_POINTER_ID
            leinwand.loslassen()
        }

        /** Für Startbildschirme, die keine Berührung weitergeben, aber die Seite melden. */
        override fun onOffsetsChanged(
            xOffset: Float, yOffset: Float, xOffsetStep: Float, yOffsetStep: Float,
            xPixelOffset: Int, yPixelOffset: Int,
        ) {
            super.onOffsetsChanged(xOffset, yOffset, xOffsetStep, yOffsetStep, xPixelOffset, yPixelOffset)
            val neu = if (xOffsetStep > 0f) xOffset / xOffsetStep else xOffset
            val weg = neu - seite
            seite = neu
            val beruehrt = SystemClock.uptimeMillis() - letzteBeruehrung < 1500
            if (!weg.isNaN() && weg != 0f && !beruehrt && isVisible) leinwand.blaettern(weg.coerceIn(-1f, 1f))
        }

        override fun onSurfaceDestroyed(holder: SurfaceHolder) {
            leinwand.flaecheWeg()
            super.onSurfaceDestroyed(holder)
        }

        override fun onDestroy() {
            regie.stopp()
            engines -= this
            leinwand.beenden()
            super.onDestroy()
        }

        @TargetApi(Build.VERSION_CODES.O_MR1)
        override fun onComputeColors(): WallpaperColors {
            val farbe = tonFarbe(ton.coerceAtLeast(TON_HELL))
            if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.S) {
                val hinweise = if (ton > TON_HELL) {
                    WallpaperColors.HINT_SUPPORTS_DARK_THEME
                } else {
                    WallpaperColors.HINT_SUPPORTS_DARK_TEXT
                }
                val wert = Color.valueOf(farbe)
                return WallpaperColors(wert, wert, wert, hinweise)
            }
            // Vor Android 12 leitet nur fromBitmap ab, ob dunkle Schrift lesbar ist.
            val bild = Bitmap.createBitmap(16, 16, Bitmap.Config.ARGB_8888).apply { eraseColor(farbe) }
            return WallpaperColors.fromBitmap(bild).also { bild.recycle() }
        }
    }
}
