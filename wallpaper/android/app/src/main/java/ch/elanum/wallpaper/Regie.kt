package ch.elanum.wallpaper

import android.content.BroadcastReceiver
import android.content.Context
import android.content.Intent
import android.content.IntentFilter
import android.content.SharedPreferences
import android.content.res.Configuration
import android.database.ContentObserver
import android.os.Handler
import android.os.Looper
import android.os.PowerManager
import android.provider.Settings

/**
 * Beobachtet Einstellungen, Energiesparmodus und Animations-Schalter und meldet den [Zustand].
 * Läuft auf dem Hauptthread. Den Wechsel Hell/Dunkel meldet der Besitzer über [melden].
 */
class Regie(private val context: Context, private val empfang: (Zustand) -> Unit) {
    private val speicher = Einstellungen.speicher(context)
    private val beiWahl = SharedPreferences.OnSharedPreferenceChangeListener { _, _ -> melden() }
    private val beiStrom = object : BroadcastReceiver() {
        override fun onReceive(c: Context?, intent: Intent?) = melden()
    }
    private val beiAnimation = object : ContentObserver(Handler(Looper.getMainLooper())) {
        override fun onChange(selfChange: Boolean) = melden()
    }

    fun start() {
        speicher.registerOnSharedPreferenceChangeListener(beiWahl)
        context.registerReceiver(beiStrom, IntentFilter(PowerManager.ACTION_POWER_SAVE_MODE_CHANGED))
        context.contentResolver.registerContentObserver(
            Settings.Global.getUriFor(Settings.Global.ANIMATOR_DURATION_SCALE), false, beiAnimation,
        )
        melden()
    }

    fun stopp() {
        speicher.unregisterOnSharedPreferenceChangeListener(beiWahl)
        context.unregisterReceiver(beiStrom)
        context.contentResolver.unregisterContentObserver(beiAnimation)
    }

    fun melden() {
        val nacht = context.resources.configuration.uiMode and Configuration.UI_MODE_NIGHT_MASK ==
            Configuration.UI_MODE_NIGHT_YES
        val ton = when (speicher.getInt(Einstellungen.HELLIGKEIT, HELL_AUTO)) {
            HELL_IMMER -> TON_HELL
            DUNKEL_IMMER -> TON_TINTE
            else -> if (nacht) TON_TINTE else TON_HELL
        }
        val sparen = context.getSystemService(PowerManager::class.java)?.isPowerSaveMode == true
        val skala = Settings.Global.getFloat(context.contentResolver, Settings.Global.ANIMATOR_DURATION_SCALE, 1f)
        empfang(
            Zustand(
                stil = speicher.getInt(Einstellungen.STIL, STIL_FARBSAND).coerceIn(STIL_WELLEN, STIL_FARBSAND),
                aufart = speicher.getInt(Einstellungen.AUFART, AUF_SAND).coerceIn(AUF_KREISE, AUF_LICHTSPUR),
                ton = ton,
                intensitaet = speicher.getInt(Einstellungen.INTENSITAET, Einstellungen.INTENSITAET_START)
                    .coerceIn(0, 100) / 100f,
                groesse = speicher.getInt(Einstellungen.GROESSE, Einstellungen.GROESSE_START)
                    .coerceIn(Einstellungen.GROESSE_MIN, Einstellungen.GROESSE_MAX) / 100f,
                lageX = speicher.getInt(Einstellungen.LAGE_X, Einstellungen.LAGE_X_START).coerceIn(0, 100) / 100f,
                lageY = speicher.getInt(Einstellungen.LAGE_Y, Einstellungen.LAGE_Y_START).coerceIn(0, 100) / 100f,
                bilderProSekunde = if (sparen) 15 else 30,
                ruhig = skala == 0f,
            ),
        )
    }
}
