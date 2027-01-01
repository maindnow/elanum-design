package ch.elanum.wallpaper

import kotlin.math.abs
import kotlin.math.ceil
import kotlin.math.tanh

/**
 * Versatz des Zeichens beim Wischen, in Pixeln, x nach rechts und y nach unten.
 * Unter dem Finger folgt es rasch, danach gleitet es an seinen Platz zurück.
 * Dieselben Werte stehen in kern/sand.js.
 */
class Wischen {
    var x = 0.0
        private set
    var y = 0.0
        private set
    private var tempoX = 0.0
    private var tempoY = 0.0
    private var zielX = 0.0
    private var zielY = 0.0
    private var fest = false

    val lebt: Boolean
        get() = fest || abs(x) + abs(y) > 0.5 || abs(tempoX) + abs(tempoY) > 5.0

    /** Weg des Fingers seit dem Aufsetzen. */
    fun ziehen(dx: Float, dy: Float, breite: Int, hoehe: Int) {
        if (breite <= 0 || hoehe <= 0) return
        val weit = 0.30 * breite
        val hoch = 0.10 * hoehe
        fest = true
        zielX = weit * tanh(0.55 * dx / weit)
        zielY = hoch * tanh(0.30 * dy / hoch)
    }

    fun loslassen() {
        fest = false
        zielX = 0.0
        zielY = 0.0
    }

    /** Der Launcher hat um [seiten] weitergeblättert, ohne dass ein Finger zu sehen war. */
    fun stossen(seiten: Float, breite: Int) {
        if (!fest) x = (x - 0.22 * breite * seiten).coerceIn(-0.3 * breite, 0.3 * breite)
    }

    fun weiter(dt: Double) {
        if (!lebt) return stillstehen()
        val kraft = if (fest) 20.0 else 6.5
        val daempfung = if (fest) 1.0 else 0.86
        val schritte = ceil(dt * 120).toInt().coerceAtLeast(1)
        val s = dt / schritte
        repeat(schritte) {
            tempoX += (kraft * kraft * (zielX - x) - 2 * daempfung * kraft * tempoX) * s
            x += tempoX * s
            tempoY += (kraft * kraft * (zielY - y) - 2 * daempfung * kraft * tempoY) * s
            y += tempoY * s
        }
    }

    fun stillstehen() {
        loslassen()
        x = 0.0
        y = 0.0
        tempoX = 0.0
        tempoY = 0.0
    }
}
