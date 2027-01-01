# ELANUM Hintergrund

Animiertes Logo auf bewegtem Sand, als Hintergrund für Android und macOS. Stand 01.01.2027: Entwurf. Chris hat entschieden: Farbsand als Start, Wellen mit farbigen Körnern, dunkel in Tinte, ein Regler von 0 bis 100, Hell und Dunkel automatisch. Der Aufbau «Aus dem Sand» spielt als Start, das Logo darf hier eine Kugel mit Schatten sein (`MARKE.md`, «Zeichen»). Der Ordner gehört nicht zum Paket `@elanum/design`.

- `kern/`: die zwei Shader (`relief.frag`, `bild.frag`), dazu `web.frag` mit dem Aussehen für Website und App, `logo.png` für die App-Symbole, `murmel.png` und `form.png` fürs Bild und `sand.js` für WebGL. Nach jeder Änderung `node wallpaper/kern/bauen.mjs` ausführen, das schreibt `dist/wallpaper.html`, und `node tools/sandbild-bauen.mjs` für den Web-Baustein `components/sandbild/`.
- `android/`: Live-Wallpaper, `ch.elanum.wallpaper`, ab Android 8. Bindet `kern/` beim Bauen ein.
- `mac/`: App für die Menüleiste, ab macOS 13. `bash wallpaper/mac/bauen.sh` baut und startet sie auf dem Mac.

Alle Bewegungen gehen in 600 Sekunden auf, darum läuft das Bild ohne Sprung weiter.

## Logo-Aufbau

Der Aufbau dauert 4,2 Sekunden, «Aus dem Sand» 6,5 Sekunden mit 60 Bildern pro Sekunde, und geht ohne Sprung in die stetige Bewegung über (`u_auf` läuft von 0 bis 1).

- «Aus Kreisen»: Fünf der 14 Kreise der Konstruktion (`assets/ELANUM-Konstruktion-Harmonic.svg`) ziehen sich als Rillen in den Sand, dann füllt Farbe die Form. Ändert sich die Konstruktion, die Werte in `kern/relief.frag` nachführen.
- «Aus dem Sand» (Start): Das Logo steigt als 3D-Körper durch den Sand. Der Sand rutscht in die Schnitte, läuft durch die Öffnung und aus der Kerbe ab.
- «Lichtspur»: Licht folgt den Linien des Logos von der Öffnung bis zum Rand und hebt die Falten als Relief hervor.

Höhen, Linien und Laufweg stehen in `kern/form.png`. Im selben Bild liegen der Körper und der Ablauf des rutschenden Sands. Neu rechnen, in dieser Reihenfolge (`ABLAGE` ist ein leerer Ordner):

1. `python3 wallpaper/kern/form.py` schreibt Linien und Laufweg aus `tools/build_logo_circles.py` (braucht numpy und Pillow).
2. `python3 wallpaper/kern/koerper.py ABLAGE` schleift das Zeichen in die Kugel und schreibt `murmel.png` (braucht dazu scipy).
3. `python3 wallpaper/kern/rutsch.py ABLAGE` rechnet den Sand: Er bleibt liegen, bis der Hang steiler ist als sein Schüttwinkel, dann rutscht er zum tieferen Nachbarn.
4. `python wallpaper/kern/blender_licht.py ABLAGE` rechnet Licht und Schatten mit Blender Cycles (braucht `pip install bpy`).
5. `python3 wallpaper/kern/packen.py ABLAGE` setzt `form.png` und die Bilder fürs Web zusammen.
6. `node wallpaper/kern/bauen.mjs` und `node tools/sandbild-bauen.mjs`.

Er spielt beim Start und nach dem Einschalten oder Entsperren.

Nach jedem Aufbau liegt das Logo als Murmel im Sand. Seine Farbe wechselt langsam mit dem Licht. Ein Lichtkegel wandert in 20 Sekunden einmal um sie herum. Er trifft nur das Logo, der Sand bleibt matt. Die farbigen Körner wandern mit den Wellen.

## Platz, Grösse und Wischen

- Grösse 50 bis 170 Prozent, Platz von Rand zu Rand in Prozent. Das Logo bleibt dabei ganz im Bild. Start: 100, 50 und 42.
- Android: Logo in der Vorschau ziehen oder die Regler nehmen. Mac: Regler im Menü.
- Android: Beim Wischen folgt das Logo dem Finger und gleitet danach an seinen Platz zurück. Der Sand weiter aussen bleibt liegen, das Licht fällt entsprechend anders ein. Gibt ein Startbildschirm keine Berührung weiter, zählt der Seitenwechsel. Die Werte stehen in `kern/sand.js` und `Wischen.kt`, beide gleich halten.
