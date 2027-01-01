package ch.elanum.wallpaper

/** Alles, was ein Bild ausser Grösse, Zeit und Aufbau-Fortschritt bestimmt. */
data class Zustand(
    val stil: Int = STIL_FARBSAND,
    val aufart: Int = AUF_SAND,
    val ton: Int = TON_HELL,
    val intensitaet: Float = Einstellungen.INTENSITAET_START / 100f,
    val groesse: Float = 1f,
    /** Platz von Rand zu Rand, 0 bis 1: links nach rechts und oben nach unten. */
    val lageX: Float = Einstellungen.LAGE_X_START / 100f,
    val lageY: Float = Einstellungen.LAGE_Y_START / 100f,
    val bilderProSekunde: Int = 30,
    /** Animationen sind im System aus: ein ruhiges Standbild. */
    val ruhig: Boolean = false,
)

/** Radius des Zeichens in Pixeln, gleich wie in kern/sand.js. */
fun zeichenRadius(breite: Int, hoehe: Int, groesse: Float): Float =
    (if (hoehe >= breite) 0.27f * breite else 0.20f * hoehe) * groesse

/** So nah kommt die Mitte des Zeichens an den Rand. Es bleibt ganz im Bild. */
fun zeichenRand(breite: Int, hoehe: Int, groesse: Float): Float = 1.06f * zeichenRadius(breite, hoehe, groesse)
