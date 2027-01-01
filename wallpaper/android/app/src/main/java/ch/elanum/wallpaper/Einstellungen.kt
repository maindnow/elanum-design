package ch.elanum.wallpaper

import android.content.Context
import android.content.SharedPreferences

const val HELL_AUTO = 0
const val HELL_IMMER = 1
const val DUNKEL_IMMER = 2

const val TON_HELL = 0
const val TON_TINTE = 1

const val STIL_WELLEN = 0
const val STIL_FARBSAND = 1

const val AUF_KREISE = 0
const val AUF_SAND = 1
const val AUF_LICHTSPUR = 2

/** Die Wahl der Person. App und laufendes Wallpaper lesen dieselben SharedPreferences. */
object Einstellungen {
    const val STIL = "stil2" // neu benannt: die Zahlen unter «stil» hiessen bis 1.0 anders
    const val AUFART = "aufart"
    const val HELLIGKEIT = "helligkeit"
    const val INTENSITAET = "intensitaet"
    const val INTENSITAET_START = 50
    const val GROESSE = "groesse"
    const val GROESSE_START = 100
    const val GROESSE_MIN = 50
    const val GROESSE_MAX = 170
    const val LAGE_X = "lage_x"
    const val LAGE_X_START = 50
    const val LAGE_Y = "lage_y"
    const val LAGE_Y_START = 42

    fun speicher(context: Context): SharedPreferences =
        context.getSharedPreferences("sand", Context.MODE_PRIVATE)
}
