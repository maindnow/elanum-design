package ch.elanum.wallpaper

/** Alles, was ein Bild ausser Grösse, Zeit und Aufbau-Fortschritt bestimmt. */
data class Zustand(
    val stil: Int = STIL_FARBSAND,
    val aufart: Int = AUF_KREISE,
    val ton: Int = TON_HELL,
    val intensitaet: Float = Einstellungen.INTENSITAET_START / 100f,
    val bilderProSekunde: Int = 30,
    /** Animationen sind im System aus: ein ruhiges Standbild. */
    val ruhig: Boolean = false,
)
