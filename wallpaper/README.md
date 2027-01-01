# ELANUM Hintergrund

Animiertes Logo auf bewegtem Sand, als Hintergrund für Android und macOS. Stand 01.01.2027: Entwurf. Runde 1 hat Chris entschieden: Farbsand als Start, Wellen mit farbigen Körnern, dunkel in Tinte, ein Regler von 0 bis 100, Hell und Dunkel automatisch. Offen sind Logo-Aufbau und Licht. Der Ordner gehört nicht zum Paket `@elanum/design`.

- `kern/`: die zwei Shader (`relief.frag`, `bild.frag`), das Logo, `form.png` und `sand.js` für WebGL. Nach jeder Änderung `node wallpaper/kern/bauen.mjs` ausführen, das schreibt `dist/wallpaper.html`.
- `android/`: Live-Wallpaper, `ch.elanum.wallpaper`, ab Android 8. Bindet `kern/` beim Bauen ein.
- `mac/`: App für die Menüleiste, ab macOS 13. `bash wallpaper/mac/bauen.sh` baut und startet sie auf dem Mac.

Alle Bewegungen gehen in 600 Sekunden auf, darum läuft das Bild ohne Sprung weiter.

## Logo-Aufbau

Der Aufbau dauert 4,2 Sekunden, «Aus dem Sand» 9 Sekunden, und geht ohne Sprung in die stetige Bewegung über (`u_auf` läuft von 0 bis 1).

- «Aus Kreisen» (Start): Fünf der 14 Kreise der Konstruktion (`assets/ELANUM-Konstruktion-Harmonic.svg`) ziehen sich als Rillen in den Sand, dann füllt Farbe die Form. Ändert sich die Konstruktion, die Werte in `kern/relief.frag` nachführen.
- «Aus dem Sand»: Das Logo steigt langsam als Kugel durch den Sand, der Sand rieselt an ihr ab.
- «Lichtspur»: Licht folgt den Linien des Logos von der Öffnung bis zum Rand und hebt die Falten als Relief hervor.

Höhen, Linien und Laufweg stehen in `kern/form.png`. `python3 wallpaper/kern/form.py` schreibt das Bild aus `tools/build_logo_circles.py` neu (braucht numpy und Pillow).

Er spielt beim Start und nach dem Einschalten oder Entsperren.

Nach jedem Aufbau liegt das Logo als Kugel im Sand. Ein Lichtkegel wandert in 20 Sekunden einmal um sie herum. Er trifft nur das Logo, der Sand bleibt matt. Die farbigen Körner wandern mit den Wellen.
