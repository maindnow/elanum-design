# Marke ELANUM

Stand: 27.12.2026, aus dem Brandbook, Entwurf 4. Chris Beyeler hat alle 13 Kapitel angenommen. Gezeigt wird es im Atlas, Teil «Marke».

Diese Datei sagt, wie ELANUM aussieht und spricht. Die Werte für Code stehen in [tokens.css](tokens.css), die Umsetzung in [DESIGN-NOTES.md](https://github.com/maindnow/elanum-design/blob/main/DESIGN-NOTES.md), „Warmer Sand (6.0)“. Dort steht auch, wo der Atlas davon abweicht: kleinste Schrift 15 px statt 13, Namen der Farben. Für Begriffe gilt das [Glossar](GLOSSAR.md).

## Idee
ELANUM fühlt sich an wie ein Abend am Strand: warmer Sand, darunter Farbe. Wo etwas wichtig wird, kommt der farbige Sand zum Vorschein.

Herkunft: «Warmer Sand ist das Gefühl, wo dabei entstehen soll. Strand, Geborgenheit, Nähe.» (Chris, 27.12.2026)

So wirkt ELANUM: weich, warm, verbindend, geborgen. So wirkt ELANUM nie: scharf, hart, grell, kitschig.

## Zeichen
- Die Form des Zeichens bleibt unverändert. Es dreht sich nie und bekommt keinen Schatten. Darüber wandert dauernd ein weicher Glanz (Chris, 27.12.2026). Zwei Ausnahmen: Im Hintergrund für Handy und Mac (`wallpaper/`) darf es eine Murmel mit Schatten und Spiegelung sein, deren Farbe mit dem Licht wechselt (Chris, 01.01.2027). Die Linien bleiben auch dort gleich, am Umriss ist nur die obere Ecke der Kerbe leicht gerundet. Im Sandbild für Website und App (`components/sandbild/`) ist es leicht gewölbt und wirft einen weichen Schatten auf den Sand, seine Farben bleiben fest (Chris, 01.01.2027). Überall sonst bleibt das Zeichen flach.
- Es steht auf Sand, auf Licht oder auf Tinte, immer in Farbe.
- Rundum bleibt mindestens die Breite seiner Öffnung frei.
- Der Name steht rechts daneben: ELANUM, Albert Sans 500, Versalien, Laufweite 0.14 em. Das Zeichen ist doppelt so hoch wie die Schrift gross ist.
- Um das Zeichen wird nie Sand ausgeschnitten.

## Resonanzrad
Das zweite Erkennungsmerkmal. Neun Elemente in drei Bereichen, je drei nebeneinander:

| Bereich | Elemente, im Uhrzeigersinn ab oben |
|---|---|
| Sterne & Ursprung | Astrologie, Numerologie, Human Design |
| Ich & Orientierung | Lebensrichtung, Persönlichkeit, Werte |
| Beziehung & Verbindung | Vertrauen, Zuneigung, Konfliktstil |

Diese kurzen Namen gelten überall: App, Website, Texte (Chris, 27.12.2026). «Vertrauen» und «Zuneigung» hat Chris am 29.12.2026 bestätigt, vorher hiessen sie «Bindungsstil» und «Nähe & Zuneigung».

- Ausgefüllte Elemente liegen als farbiger Sand im Rad. Die Farbe ist am Rand kräftig und läuft zur Mitte in Sand aus. Feine Rillen trennen die Elemente.
- Offene Elemente bleiben Sand mit einer punktierten Linie.
- Aussen läuft je Bereich ein dünner Bogen in der Bereichsfarbe, dahinter steht der Name im tiefen Ton.
- Jedes Element hat ein eigenes Strichsymbol, Strichbreite 1.7 bei 24 Pixeln. Die neun Symbole zeichnet `components/resonanzrad/resonanzrad.js`.
- In der Mitte steht «Ich» auf einem leicht erhobenen Kreis.
- Das Rad zeichnet sich beim Einstieg einmal, danach steht es still.
- Am Telefon füllt es die Breite, bis 12 px vor den Rand des Bildschirms.
- Als Ausschnitt darf es gross über den Rand laufen, dann ohne Symbole und Namen.

## Sand
**Höhen.** Der Knopf ist das Höchste. Nichts liegt darüber.

| Stufe | Wert | Wofür |
|---|---|---|
| Vertieft | −5 | Eingabefeld, Umschalter |
| Hauch | 1.5 | Navigation |
| Leicht | 2.5 | Karten |
| Sanft | 3.5 | Kreise |
| Mittel | 5 | Knöpfe |

- Jede Fläche wächst mit einem Hang aus dem Sand. Oben ist sie eben und hat fast dieselbe Farbe wie der Grund.
- Licht kommt von links oben: Der Hang ist links und oben hell, rechts und unten warm und halb im Schatten.
- Der Hang ist breit und flach: (9 + 3.4 × Wert) Pixel, bei Vertieftem 2.5 × Wert.
- **Der Knopf** behält klare Kanten. Nur an seinem Fuss liegt eine dünne Spur Sand.

**Sandwellen.** Stille Ringe, die von einem Kreis ausgehen: Rad, Zeichen, Tageskreis oder ein erhobener Kreis.
- Der erste Ring liegt direkt am Kreis. Jeder weitere ist um den Faktor 1.272 weiter aussen, jeder zweite damit im Goldenen Schnitt.
- Nach aussen werden sie schwächer. Nach etwa sechs Ringen ist der Sand glatt.
- Eine Ansicht hat einen einzigen Ursprung.
- Die Ringe laufen weich aus, bevor Text oder Zeichen beginnt.

**Körnung.** Eine Körnung für Grund, Hang, Farbe und Knopf: viele feine Körner, ein halbes Pixel gross. Sie bleibt beim Vergrössern einer Fläche gleich fein.

## Farbe
| Name | Wert | Aufgabe | Anteil |
|---|---|---|---|
| Sand | #F5E7CD | Grund, von #FFF7E6 links oben bis #EDDDBB rechts unten | 44 % |
| Licht | #FFFAEE | Papier, E-Mail, Druck | 16 % |
| Tinte | #16363B | Schrift und Hauptknopf (Knopffläche #18383E) | 16 % |
| Violett | #9681E2 | Sterne & Ursprung, dazu Auswahl und Tageszeit | 7 % |
| Koralle | #E98A7B | Ich & Orientierung | 7 % |
| Petrol | #54AEAD | Beziehung & Verbindung | 7 % |
| Logofarbe | #4A3FC4, #7A3FC4, #B8357F, #C4473A | ein Wort je Überschrift | 5 % |

- Text zweiter Ordnung: #3D5055, auf Tinte #CBD9D6.
- Schrift in einer Bereichsfarbe nimmt den tiefen Ton: #59479A, #8E3931, #006868.
- Logofarbe auf Tinte: #B7A6FF, #E19BF0, #FF9FB8, #FFB58E.
- Eine Bereichsfarbe steht nie für einen ganzen Menschen.
- Im Fächer ist dein Verlauf blau bis violett (#CDE8FF, #88C3FF, #4D7FE8, #6756D9), der aller anderen rosa bis pink (#FFDCE6, #FDA7BF, #D7488F, #BD307D). Für dich steht dazu ein Punkt, für andere ein Quadrat. Diese Töne stehen nur im Fächer. Entscheid von Chris Beyeler vom 30.12.2026.
- Vier Töne zeigen in der heutigen App im Umfeld, woraus eine Verbindung besteht. Der Fächer löst sie ab, sobald er gebaut ist: Vertrautheit #A65176, Freiraum #E3BE7B, Anregung #7F9A5D, Ergänzung #5082C4. Sie färben nur Sand, nie Schrift, und der Name steht immer dabei. Kein Ton ist besser als ein anderer. Entscheid von Chris Beyeler und Tris vom 27.12.2026, [PR 216 der App](https://github.com/maindnow/elanum/pull/216).
- Gemessener Kontrast auf Sand: Tinte 10.6, Text zweiter Ordnung 6.9, tiefe Töne 5.4 bis 6.2, Logofarbe 4.0 bis 6.1 (nur ab 28 Pixel). Weiss auf dem Knopf: 12.5.

## Schrift
Albert Sans trägt alles. Mindestens 13 Pixel.

| Stufe | Schnitt | Grösse | Zeile | Laufweite |
|---|---|---|---|---|
| Gross | 300 | clamp(40px, 5.5vw, 92px) | 1.02 | −0.038 em |
| Gross neben dem Rad | 300 | clamp(31px, 4.7vw, 80px) | 1.1 | −0.03 em |
| Titel | 300 | clamp(34px, 4.2vw, 56px) | 1.08 | −0.03 em |
| Titel in der App | 300 | 31px, im Kreis 25 bis 29px | 1.1 | −0.03 em |
| Kartentitel | 300 | 23 bis 27px | 1.15 | −0.025 em |
| Überschrift | 600 | 21px | 1.3 | 0 |
| Text | 400 | 17px, Einleitung 18px | 1.6 | 0 |
| Label und Knopf | 600 | 13 bis 15px, Knopf 17px | 1.6 | 0 |

- Genau ein Wort je Überschrift trägt die Logofarbe: das Wort, um das es geht. Erst ab 28 Pixel.
- Titel stehen linksbündig und haben zwei bis drei Zeilen.

## Form und Raum
- Rundungen: 12 Auswahl in der Navigation, 16 Knopf, Eingabefeld und Umschalter, 28 Karte und Navigation. Kreise sind ganz rund.
- Knopf 52 hoch, Eingabefeld 56, jede Tippfläche mindestens 44.
- Seitenrand: clamp(20px, 5vw, 88px). Zwischen Kapiteln: 72 bis 130.
- **App:** Jeder Screen hat denselben Aufbau: Titel, Kreis, nächster Schritt, Navigation. Der Kreis liegt in einer Mulde. Darunter steigt der Sand an und trägt Text und Knopf, mittig gesetzt, ohne Karte. Der Kreis steht nur dort, wo er etwas zeigt: der Tag, das Rad, die Menschen (Chris, 27.12.2026).
- **Website:** Titel links, Rad rechts. Auf dem Telefon steht das Rad oben, dann Titel, Feld und Knopf.

## Bewegung
| Dauer | Was |
|---|---|
| 3,4 s | Eine Fläche hebt sich, Sand läuft an den Seiten hinunter |
| 2,6 s | Das Rad zeichnet sich, einmal beim Einstieg |
| 1,3 s | Ein Knopf sinkt in den Sand, wird leicht bedeckt und kommt wieder hoch |
| 0,2 s | Die Auswahl wechselt |

Kurve: cubic-bezier(.2, .7, .2, 1). Danach liegt alles still, auch die Wellen. Drei Ausnahmen: Der Glanz im Zeichen wandert, der Beziehungsraum atmet (Chris, 27.12.2026). Im Hintergrund für Handy und Mac (`wallpaper/`) bewegt sich der Sand dauernd, einzelne farbige Körner blitzen auf (Chris, 01.01.2027). In Website und App bewegt er sich dauernd nur im Sandbild auf der Startseite und auf Ankommen. Anderswo kommt das Sandbild nach dem Aufbau zur Ruhe, sonst liegt der Sand still (Chris, 01.01.2027). Bei ausgeschalteter Bewegung steht sofort der Endzustand.

## Bilder
Keine Fotos von Menschen. Wenn Menschen vorkommen, dann gezeichnet oder als Kreis mit Namen. Zwei Menschen liegen in einer gemeinsamen Linie in Logofarbe.

## Sprache
1. **Beobachten statt urteilen.** «Du brauchst mehr Raum für dich.»
2. **Unterschiede benennen, ohne zu werten.** «Hier seid ihr unterschiedlich.»
3. **Verständliche Sätze statt Punktzahlen.** «Ihr braucht nicht dasselbe, um euch nah zu sein.»
4. **Per du und im Alltag.** «Was hat dich heute berührt?»
5. **Esoterik zeigt das Bild, die Sprache bleibt praxisnah.** «Lerne dich kennen.» statt Fachwörtern beim Einstieg.

Schreibweise: echte Umlaute, ss, Datum TT.MM.JJJJ, kein Gedankenstrich.

## Das macht ELANUM nie
1. Flächen schweben lassen oder Schlagschatten setzen
2. Glitzer, Funken oder Sternenstaub zeigen
3. Erhebungen im Sand hart abkanten
4. Etwas höher legen als einen Knopf
5. Sandwellen hinter Text legen oder Sand um Text und Zeichen ausschneiden
6. Mehr als ein Wort je Überschrift färben oder Schrift unter 28 Pixel in Logofarbe setzen
7. Sand dauernd bewegen, ausser im Hintergrund für Handy und Mac, auf der Startseite und auf Ankommen
8. Das Zeichen drehen, verformen oder nachzeichnen
9. Eine Bereichsfarbe einem Menschen geben
10. Fotos von Menschen verwenden

## Was sich gegenüber Atlas 5.4 ändert
| Heute | Neu |
|---|---|
| Yrsa für Titel, Albert Sans für Bedienung | Albert Sans für alles, Titel leicht |
| Markenspektrum nur für Zeichen, Verbindung und Glührand | Logofarbe für ein Wort je Überschrift, abgeleitete Töne im Fächer |
| Glührand zeigt die Auswahl | Violetter Sand zeigt die Auswahl |
| Schatten heben Flächen ab | Ein Hang aus Sand |
| Offene Elemente grau | Offene Elemente Sand |
| Canvas, Papier, Ink, Markenspektrum | Sand, Licht, Tinte, Logofarbe |
