# ELANUM Gestaltungsatlas 6.3

6.3 bringt das Sandbild: die Animationen aus dem Hintergrund für Handy und Mac, für Website und App. Einzelheiten unten, „Sandbild (6.3)“.

6.2 bringt den Fächer. Jeder Mensch hat ein Bild aus acht Eigenschaften, das an jedem Ort gleich aussieht. Auftrag von Chris Beyeler, 30.12.2026: «Bau alles ins elanum-design ein.» Einzelheiten unten, „Fächer (6.2)“.

6.1 baut das Brandbook in den Atlas ein und macht die Kreise am Telefon wieder gross. Auftrag von Chris Beyeler, 28.12.2026: «Bau das Brandbook in den Designatlas ein. Und dann stelle sicher, dass die Elemente richtig gebaut werden.» Einzelheiten unten, „Brandbook und grosse Kreise (6.1)“.

6.0 legt alles auf warmen Sand. Flächen wachsen mit einem weichen Hang aus dem Grund, die Auswahl ist violetter Sand, ein Wort je Überschrift trägt die Logofarbe, und Albert Sans steht jetzt auch in den Titeln. Grundlage ist das Brandbook, das Chris Beyeler am 27.12.2026 in allen 13 Kapiteln angenommen hat. Regeln in [MARKE.md](MARKE.md), Entscheide und Folgen unten, „Warmer Sand (6.0)“.

5.0 fasst Beziehungsraum und Umfeld neu, damit sie ohne Regler lesbar sind. Im Beziehungsraum ist Nähe der Abstand zweier Kreise, Freiraum die helle Fläche um jeden und Resonanz das Feld um beide. Im Umfeld stehen Menschen derselben Art beieinander, der Abstand zeigt die Nähe, Linien um den Kreis die Resonanz. Verbindungslinien und Öffnungen entfallen, darum eine neue Hauptversion.

4.12 gibt der Bewegung ein Vokabular und jedem Wert einen Namen. Zwei Kurven und fünf Dauern stehen als Tokens. Farben, Schatten und Radien stehen als Wert nur noch in `tokens.css`, `tools/token-check.js` prüft das. Je Screen atmet ein Ort, der Glührand wandert nur noch, wenn man ihn berührt. Sheet und Quellenkarte schliessen mit Übergang, der Button kennt die Zustände «läuft» und «bestätigt», und in der App steht der Seitentitel in der Stufe Überschrift. Grundlage ist ein Vergleich mit fünf Referenz-Clips, freigegeben von Chris am 15.11.2026.

4.11 bringt den Baustein Fliesstext: ein Text, der zu einem Menschen spricht und bei jeder Kernaussage zeigt, woher sie kommt. Grundlage ist Chris’ Entwurf „Christopher, das bist du.“ (14.10.2026), übersetzt in die Regeln des Atlas. Eigene Seite unter `components/fliesstext/` mit dem ersten Muster als Beispiel, im Atlas im Kapitel Sprache, in der App auf Heute.

4.10 zeigt ELANUM als App. Neuer Baustein App-Rahmen unter `components/app/`, acht Screens als echte, responsive Seiten und im Atlas das Kapitel „In der App“ mit einer Gerätevorschau: Telefon und Desktop nebeneinander oder in freier Breite von 320 bis 1440 px. Grundlage ist die heutige App unter soulresonance.ch. Das Zeichen steht als Marke überall in Spektrum, in Navigation und Kopf der App mit Lichtlauf, beim ersten Start im Zeichenaufbau.

4.9 lässt das ELANUM-Zeichen sich bewegen. Seine Form bewegt sich nie, nur Licht und Farbe bewegen sich darin: einmal im Zeichenaufbau oder sanft und dauernd im Lichtlauf, gross wie klein. Der Einstieg baut das Zeichen auf. Neuer Baustein `components/zeichen/`, zwei neue Begriffe im Glossar.

4.8 benennt den violetten Bereich des Resonanzrads neu: Sterne & Ursprung statt Grundtöne, im Code `sterne` statt `grund`. Resonanz heisst im Glossar nur noch: Es schwingt zu dir, zu deinem Partner oder deinem Umfeld. Der lokale Server `tools/serve.py` liefert jede Datei frisch aus.

4.7 fasst den Begriff Resonanz neu: Es schwingt zu dir, zu deinem Partner oder deinem Umfeld.

4.6 benennt die drei Phasen neu. Sie heissen jetzt Kosmen: Resonanzkosmos, Datingkosmos, Erlebniskosmos. Gestaltung und Werte bleiben wie in 4.5.

4.5 beruhigt den Atlas: weniger Schriftwechsel, mehr Raum, mehr Kontrast. Die Farben folgen jetzt den drei Bereichen des Resonanzrads. Das Rad, das Umfeld, der Beziehungsraum und der Weg sind echte Bausteine mit eigenen Seiten. Die neun Teile des Resonanzrads heissen Elemente. Die Bewegung erklärt, wie etwas funktioniert, statt nur einzublenden. Eine Quelle für alle Werte ist `tokens.css`.

## Sandbild (6.3)

Entscheide von Chris Beyeler, 01.01.2027:

- **Einsatz:** Der Sand läuft auf der Startseite und auf Ankommen dauernd. Anderswo kommt er 8 Sekunden nach dem Aufbau zur Ruhe.
- **Startwert:** Aufbau «Aus dem Sand».
- **Formen:** Fläche, nur Sand und Zeichen, alle im Paket.
- **Kugel:** in Website und App nur als Sand im Sandbild. Das Zeichen ist dort leicht gewölbt, in Kopf, Menü und Druck bleibt es flach.
- **3D-Körper:** «Versuche, daraus wirklich ein 3D-Objekt zu machen, das effektiv den Sand richtig heruntergleiten lässt.» Gerechnet mit Blender, auf seinen Wunsch.
- **Form und Material:** «Form passt, nimm Murmel.» Dazu aus der Besprechung am 3D-Modell: Öffnung und Kerbe gehen ganz durch, scharfe und weiche Kanten kombiniert, die Oberfläche glatt wie eine Murmel. Die Farbe wechselt mit Blick und Lichteinfall und geht immer von derselben Farbe aus.

**Web und Kino:** Der Ablauf ist überall derselbe, das Aussehen nicht. Chris, 01.01.2027: «Ich will, dass die Idee vom Kino 1:1 in einer Webversion dargestellt wird … nicht als 3D Rendering oder Video, sondern mit den bestehenden Designelementen.» Und dazu: «Schneller und flüssiger, aber noch genauso episch.»

- **Website und App** (`web.frag`): Die Sandkugel ist ein Hang in den Farben `--hang-licht` und `--hang-schatten` auf `--canvas` mit Körnung. Kugel und Zeichen sind gewölbt und werfen einen Schatten nach rechts unten, über dem Zeichen kreist der Lichtlauf in 24 Sekunden. Chris, 01.01.2027: «Der Anfang aus dem Sand sollte schneller … dreidimensioneller aussehen … Der Sand im Hintergrund darf auch schon früher auftreten und die Wellen … ein bisschen 3D-realistischer … aber nicht zu viel.» Die Wellen laufen darum ab Beginn los. Die Körner nehmen beim Abrieseln die Farben des Zeichens mit. Dauer 3,6 Sekunden, nach rund 0,4 Sekunden reisst die Kugel am Scheitel auf, noch während sie steigt (Chris, 01.01.2027: «schon oben der erste Sand runterrieseln und die Farbe hervorkommen»), 60 Bilder pro Sekunde.
- **Öffnung und Kerbe** (Chris, 01.01.2027: «… als wäre es Teil von der Kugel und nicht durchlässig. Ich möchte, dass … das 3D-Objekt … genutzt wird»): Der Sand sinkt dort als Trichter ein und rieselt durch. Dahinter liegt der Boden mit dem Schatten des Körpers. Er ist innen und aussen gleich gerechnet und läuft darum ohne Kante aus der Kerbe. `form.png` trägt dafür an diesen Stellen die Füllhöhe statt der Schichtdicke.
- **Handy und Mac** (`bild.frag`): Murmel, tiefes Seitenlicht und schwere Schatten. Dauer 6,5 Sekunden.

**Körper:** eine glatte Kugel, in die das Zeichen geschliffen ist (`koerper.py`). Scharf sind Spirale, Schweif und die untere Spitze der Kerbe. Weich sind alle Ausläufe und die obere Lippe der Kerbe, ihre Ecke ist leicht gerundet. Die Schnitte sind bis zu 30 % des Radius tief. Die Linien kommen aus der Kreiskonstruktion, Öffnung und Kerbe aus dem Logo.

**Farbe:** `murmel.png` trägt die Farben des Zeichens ohne gemalte Schatten und Glanzlichter, Licht und Schatten rechnet der Shader. Beim Farbwechsel wandert jede Stelle auf der Palette des Logos: Blau, Violett, Pink, Orange und zurück.

**Sand:** Chris, 01.01.2027: «In meinen Augen müsste aus dem Sand eine Art Kugel geformt kommen … nach unten ablaufen … das müsste herausrieseln … episch und cineastisch.» Eine geschlossene Kugel aus Sand drückt sich aus dem Boden. Dann reisst ihre Schicht oben auf, und der Sand läuft im Bild nach unten, über die Kugel, durch Schnitte, Öffnung und Kerbe und über den unteren Rand. `rutsch.py` rechnet das in 128 Schritten auf 192 × 192 Zellen, mit einem Gefälle nach unten. Blender Cycles rechnet Licht und Schatten für 64 Bilder, die Sonne steht zuerst tief und steigt mit. Der Shader blendet zwischen den Bildern und zeichnet die rieselnden Körner. Am Telefon läuft keine Simulation, nur das Abspielen.

**Ruhe im Bild:** Chris, 01.01.2027: «flackert noch zu viel.» Liegende Körner liegen fest und rutschen genau einmal weg. Rieselnde Körner bleiben auf ihrer Bahn, haben das Licht ihrer Umgebung und bewegen sich je Bild weniger weit, als sie lang sind. Dafür läuft der Aufbau mit 60 Bildern pro Sekunde. Danach sind es im Web weiter 60, auf Handy und Mac 30. Die farbigen Körner rundherum laufen langsam und Nachbarn fast gleich schnell. Kommt ein Gerät nicht nach, sinkt die Auflösung möglichst in einem einzigen Schritt.

**Nebenwirkung:** Android und Mac zeigen die Kinofassung nach dem nächsten Bau.

### Offen nach 6.3

- Tempo und Akku auf echten Telefonen sowie Safari sind nicht gemessen.
- Die Apps für Android und Mac sind mit den neuen Shadern und `murmel.png` noch nicht gebaut.

## Fächer (6.2)

Anlass war Chris am 27.12.2026: «Als User von Elanum möchte ich sehen, wie die Verbindung und Resonanz mit einer Person in meinem Umfeld habe. All das basierend auf dem Resonanzrad.» Er hat das Konzept am 30.12.2026 freigegeben. Rechenregeln, Fragebögen und Etappen für die App stehen im [Konzept in PR 225 der App](https://github.com/maindnow/elanum/blob/claude/relaxed-cerf-zqm7mm/.planning/bausteine/faecher-2026-12-30/KONZEPT.md). Hier steht, wie der Fächer aussieht und sich bedient.

### Was gilt

- **Ein Bild an jedem Ort.** Im Profil, im Umfeld, zu zweit, bei der Arbeit, mit einem Kind und im Dating liegt in der Mitte das Resonanzrad und darum der Fächer. Chris, 29.12.2026: «Soll alles gleich aussehen, sonst verwirrt es.»
- **Rad und Fächer sagen Verschiedenes.** Das Rad zeigt neun Elemente und was davon ausgefüllt ist. Der Fächer zeigt acht Eigenschaften, die daraus entstehen.
- **Acht Bäuche, alle gleich breit.** Die Breite sagt nichts aus, weil allein das Gegenüber fehlt. Erst zu zweit zählt der Abstand der beiden Fächer. Eng heisst ähnlich, weit heisst verschieden. Kein Ende ist besser.
- **Drei Stände.** Beantwortet ist der Bauch offen. Ist erst die Geburt bekannt, liegt dort eine feine Linie. Ohne Angabe stehen Punkte innen am Rad. Punkte stehen auch, wo ein Ort eine Eigenschaft nicht zeigt. Die Legende sagt dann «hier nicht gezeigt», ohne Grund.
- **Aussen heisst nie «mehr».** Bei Austausch, Neugier, Tatkraft und Richtung liegt das andere Wort aussen. So stehen innen und aussen gleich starke Wörter.
- **Keine Zahl, keine Rangfolge.** Die Übersicht ordnet von A bis Z, der Platz im Kreis sagt nichts aus.

### Farben

Zwei Farben trennen dich und andere, je mit einem Verlauf von hell nach dunkel. Dein Fächer ist blau bis violett, der aller anderen rosa bis pink. Helle und dunkle Bäuche wechseln sich ab. Ein heller läuft von Licht über Hell nach Mitte, ein dunkler von Mitte über Tief nach Hell. Die vier Stufen sind aus dem Markenspektrum abgeleitet.

| Token | Wert | Aus dem Spektrum |
|---|---|---|
| `--faecher-du-licht` | `#CDE8FF` | `oklch(from var(--blue) .92 .05 calc(h - 12))` |
| `--faecher-du-hell` | `#88C3FF` | `oklch(from var(--blue) .8 .105 calc(h - 14))` |
| `--faecher-du-mitte` | `#4D7FE8` | `--blue` |
| `--faecher-du-tief` | `#6756D9` | `--violet` |
| `--faecher-andere-licht` | `#FFDCE6` | `oklch(from var(--pink) .93 .045 h)` |
| `--faecher-andere-hell` | `#FDA7BF` | `oklch(from var(--pink) .82 .105 h)` |
| `--faecher-andere-mitte` | `#D7488F` | `oklch(from var(--pink) .62 .19 calc(h - 8))` |
| `--faecher-andere-tief` | `#BD307D` | `oklch(from var(--rose) .55 .19 calc(h + 7))` |

- Mitte und Tief tragen die Randlinien. Auf Sand haben sie 3,1 und 4,4 (du) sowie 3,3 und 4,4 (andere) zu 1.
- Die Werte stehen als Hex, weil die App-Vorschau in Kotlin die CSS-Ableitung nicht lesen kann.
- Farbe trägt nie allein. In Legende, Auswahl und Text steht für dich ein Punkt und für andere ein Quadrat. Bei hohem Kontrast und in den Farben des Systems wechseln beide auf dunkle, klar verschiedene Töne.
- Die Regel «Markenspektrum: keine Fläche, keine Kategorie» bekommt damit eine Ausnahme. Im Fächer heissen die Töne «du» und «andere», sonst nirgends.

### Masse

Fläche 340 × 340, Mitte 170. Das kleine Zeichen nutzt dieselben Verhältnisse auf 96 × 96.

| Teil | Gross | Klein |
|---|---|---|
| Resonanzrad, Radius | 90 | ohne Rad, in der Mitte Initiale oder Foto |
| Bahn des Fächers | 97 bis 144 | 29,9 bis 44,4 |
| Bauch an der dicksten Stelle | 13 | 5,6 |
| Randlinie | 1,7 | 1,36 |
| Feine Linien im Bauch | 5 zu 0,8 | 2 zu 0,64 |

Die Mitte eines Bauchs liegt bei 0,1 + 0,85 × Stufe ÷ 8 der Bahn, die Stufe geht von 0 bis 8. Ohne Angabe liegt sie bei 0,03. Durch die acht Lagen läuft eine geschlossene Kurve, die nie über einen Wert hinausschwingt.

**Zeichen im Resonanzrad.** Sie sassen nahe am «Ich» und stehen jetzt in der Mitte ihres Felds, knapp 40 Prozent grösser. `iconRadius` steigt von 66 auf 80, `iconSize` von 26 auf 36. Der Kontrast auf dem Feld bleibt bei mindestens 3,1:1. Chris hat das am 30.12.2026 entschieden. Es gilt für jedes Rad im Paket.

### Aufbau einer Seite mit einem Menschen

Etikett, Name, Bild, Legende, Titel, zweiter Satz, Frage, Karte mit Tipp. Danach kommt, was nur dieser Ort braucht.

- Am Telefon steht alles untereinander. Bis 700 px Höhe ist das Bild 280 px breit, damit der Titel ohne Scrollen zu lesen ist.
- Ab 900 px steht das Bild links und bleibt beim Scrollen stehen, der Text steht rechts.
- Tippst du auf eine Eigenschaft, rückt ihre Karte am Telefon direkt unter die Legende. Ein zweites Tippen bringt den Titel zurück.
- Ist im Rad etwas kräftig, sind es die Elemente, aus denen die gewählte Eigenschaft entsteht.

### Screens

| Screen | Was er zeigt |
|---|---|
| Ich | Resonanzrad wie bisher, darunter neu die Zeile «So bist du» mit deinem kleinen Fächer |
| So bist du (neu) | dein Fächer allein, je Eigenschaft «So entsteht das Ergebnis» |
| Umfeld | du in der Mitte, darum ein Fächer je Gruppe oder höchstens sechs Menschen. Bei höchstens sechs Kontakten stehen sie direkt da (`?wenige=1`) |
| Zu zweit (neu) | zwei Fächer aufeinander, dazu «Im Streit», «Vertrauen» und «Zuneigung» |
| Bei der Arbeit | dieselbe Seite mit fünf Eigenschaften, ohne Nähe, Richtung und Gelassenheit |
| Mit einem Kind | sieben Fragen an dich. Das Kind beantwortet nichts. Mit jeder Antwort öffnet sich ein Bauch, ein Tipp im Bild führt zur Frage dieser Eigenschaft |
| Entdecken | drei Eigenschaften vor dem Match, danach öffnet sich der ganze Fächer an derselben Stelle |
| Dating-Profil (neu) | was andere vor dem Match sehen, «Zeigen» oder «Nicht zeigen» |
| Chats | der Link über dem Verlauf heisst «Eure Fächer ansehen» |

In Entdecken entfallen die Ringe, das Wort zur Resonanz und der Abschnitt «Das sieht ELANUM zwischen euch». Vor dem Match sind drei Eigenschaften sichtbar, mehr kann ELANUM dort nicht vergleichen. «Mehr lesen» zeigt nur noch, was ein Mensch über sich schreibt.

### Bewegung

Das erste Bild steht sofort. Wechselt der Inhalt, rückt der Fächer in `--motion-move` an seinen neuen Platz. Nach einem Match öffnet er sich in zweimal `--motion-reveal`. Bei reduzierter Bewegung steht immer sofort der Endzustand.

### Im Paket: neu und geändert

- Neu: `components/faecher/` mit Skript und Stylesheet, dazu acht Tokens `--faecher-…`.
- Neu in `app.css`: Rückweg im Kopf (`.app-head__zurueck`), schlichte Zeile (`.app-row--schlicht`), Fortschritt (`.striche`), Auswahl (`fieldset.wahl`) und Interessen (`ul.marken`). Die Teile eines Menschen (`.mensch__…`) lagen bis 6.1 nur in der Vorschau.
- `html` bekommt unter 900 px unten Scroll-Abstand. So bleibt ein Knopf mit Fokus über der festen Leiste sichtbar.
- Zwei Elemente heissen neu: «Vertrauen» statt «Bindungsstil» und «Zuneigung» statt «Nähe & Zuneigung». So meint «Nähe» immer dasselbe, nämlich die Eigenschaft im Fächer. Die ids `attachment` und `closeness` bleiben.
- Behoben: In einer wischbaren Segmentleiste rückte ein angeschnittener Reiter beim Drücken weg, der Klick traf ihn nicht. `segmented.js` holt ihn jetzt nur noch bei Tastatur ins Bild.

### Was der Fächer ablöst

Chris will die vier Töne im Umfeld ersetzen (28.12.2026). Für die App fehlt dazu noch das Ja von Tris. Darum bleiben der Baustein `components/umfeld/` und die Tokens `--ton-…` im Paket. Atlas und App-Screens nutzen sie nicht mehr, der Atlas zeigt die Töne als «werden abgelöst». Entfernt werden sie erst mit einer Major-Version. Der Beziehungsraum bleibt als Bild der Marke im Atlas und auf Heute.

### Offen nach 6.2

- **Zugang.** Geprüft in Chromium mit axe, Tastatur und 125 Prozent Schrift. Safari, Firefox, echte Telefone und Screenreader fehlen.
- **Englisch.** Die Wörter der acht Eigenschaften gibt es im Baustein nur auf Deutsch. Eine englische Fassung liegt im Konzept, sie braucht jemanden mit Englisch als Muttersprache.
- **Rad und Fächer im Beispiel.** Auf «Ich» sind fünf von neun Elementen ausgefüllt, der Fächer rechnet mit allen neun. So zeigt der Atlas offene Elemente im Rad und einen vollständigen Fächer. In der App kommen beide aus denselben Angaben.
- **Echte Menschen.** Alle Fächer im Atlas sind erfunden. Ob sich die acht Eigenschaften richtig anfühlen, zeigt erst ein Test.
- **Rückweg.** Die Seite Astrologie hat noch ihren eigenen Rückweg im Kopf. Sie kann auf `.app-head__zurueck` wechseln.
- **Glossar.** «Fächer» und «Eigenschaft» sind neu, «Umfeld», «Art» und «Markenspektrum» angepasst. Der Wortlaut gilt mit der Freigabe des PR durch Chris.

## Brandbook und grosse Kreise (6.1)

### Kapitel

Der Atlas hat zwei Teile. **Marke** sagt, wie ELANUM aussieht und spricht: Haltung, Das Zeichen, Farbe, Typografie, Material, Resonanzrad, Beziehung, Bewegung, Sprache, Anwendungen, Regeln. **System** sagt, wie es gebaut ist: Bedienung, Im Produkt, In der App, Bausteine, Prüfung, Glossar, Assets & Tokens. Die Anker der Kapitel sind dieselben wie vorher.

| Aus dem Brandbook | Wo im Atlas |
|---|---|
| Idee und Wirkung | Haltung |
| Zeichen auf Sand und Tinte, Schutzraum, drei Grössen | Das Zeichen |
| Anteile der Farben | Farbe, «So viel Platz bekommt jede Farbe» |
| Ein farbiges Wort: richtig, zu viel, zu klein | Typografie |
| Schnitt durch eine Fläche, Körnung unter der Lupe | Material |
| Website, Beiträge, Story, Folien, Plakat, Dossier, Karten, E-Mail, Signatur, App-Symbol, Visitenkarte | Anwendungen (neu) |
| Was ELANUM nie macht | Regeln (neu) |

Der Schutzraum ist die Öffnung in der Mitte des Zeichens, gemessen 26,6 % seiner Breite. Die Anwendungen sind HTML mit den Bausteinen des Pakets, keine Bilder: Ändert sich ein Token, ändern sie sich mit.

### Kreise

6.0 band die Kreise am Telefon an die Höhe des Fensters. Mit der grösseren Grundschrift der App blieb vom Resonanzrad auf einem Pixel 10 XL 221 px, die Hälfte der Breite. Chris hatte am 28.11.2026 anders entschieden: «Rad so gross wie am 14.11. (füllt die Breite), Karte beginnt am unteren Rand der ersten Ansicht». Das gilt wieder.

| Kreis | Telefon | Ab 600 px |
|---|---|---|
| Resonanzrad (`.rad--blatt`) | Breite des Bildschirms minus 24 px | hochkant nach der Höhe, 28 rem bis 560 px, daneben wie bisher bis 520 px |
| Tageskreis (`.becken`) | bis Breite minus 24 px, der Knopf des nächsten Schritts bleibt über der Navigation | nach der Höhe, 22 bis 30 rem |
| Beziehungsraum in Entdecken (`.mensch__becken`) | bis Breite minus 24 px, Name und Knöpfe bleiben im Bild | bis 27 rem |

Gemessen in Chromium, in px:

| Fenster | Resonanzrad | Tageskreis | Beziehungsraum |
|---|---|---|---|
| 360 × 740 | 336 | 300 | 229 |
| 390 × 844 | 366 | 366 | 366 |
| 412 × 915 | 388 | 388 | 388 |
| 448 × 820 | 424 | 380 | 371 |

Jede Hülle eines solchen Kreises ist ein Raster mit der Spalte `minmax(0, 1fr)`. Ohne sie wächst die Spalte mit dem Kreis und er steht 8 px neben der Mitte.

## Warmer Sand (6.0)

Auftrag von Chris Beyeler, 27.12.2026: «Warmer Sand ist das Gefühl, wo dabei entstehen soll. Strand, Geborgenheit, Nähe.» Und: «Soll mehr Erhebung und weniger Karte sein, der drüber fliegt.» Das Regelwerk dazu steht in [MARKE.md](MARKE.md). Dieser Abschnitt sagt, wie der Atlas es umsetzt.

### Was gilt

| Regel | Was gilt | Wo |
|---|---|---|
| Ein Grund, eine Körnung | Canvas ist Sand `#F5E7CD`. Dieselbe Körnung läuft durch Grund, Hang, Farbe und Knopf. | `assets/sand/koernung.png`, `.sand` in `base.css` |
| Fünf Höhen | Vertieft (Feld, Umschalter), Hauch (Navigation), Leicht (Karte), Sanft (Kreis), Mittel (Knopf). Mittel ist das Maximum. | `--hoehe-vertieft` bis `--hoehe-mittel`, `.hoehe` |
| Hang statt Schatten | Links oben hell, rechts unten im Halbschatten, aussen und innen gleich stark. So hat die Fläche keine sichtbare Kante und nichts schwebt. | `tokens.css`, Block «Höhen» |
| Flächen scheinen durch | Karten haben keine eigene Farbe, nur etwas Licht. Vertiefungen sind etwas Halbschatten. Beim Zeigen wird die Fläche heller. | `--erhoben`, `--erhoben-hell`, `--mulde` |
| Knopf | Klare Kante, dünne Sandspur am Fuss. Beim Antippen sinkt er ein, wird leicht bedeckt und kommt wieder hoch, zusammen 1,27 s. Die Handlung selbst startet sofort. | `.button`, `assets/button.js`, `--motion-sink` |
| Sandwellen | Stille Ringe um einen Kreis. Eine Ansicht hat einen Ursprung, die Ringe laufen vor Text aus. | `.wellen`, `--wellen-r`, `--wellen-maske` |
| Auswahl | Violetter Sand und kräftigere Schrift. | `--auswahl`, `--auf-auswahl` |
| Logofarbe | Genau ein Wort je Überschrift, ab 28 px. | `.wort`, auf Tinte `.wort--auf-tinte` |
| Offen und ausgefüllt | Ausgefüllt ist farbiger Sand, am Rand kräftig, zur Mitte hin Sand. Offen bleibt Sand mit einer punktierten Linie. | `components/resonanzrad/` |
| Weg und Tageslinie | Eine Rille. Bis «jetzt» liegt violetter Sand darin, danach ist sie leer. Offene Stationen sind kleine Punkte. | `.track` in `base.css` |
| Rand der Mischung | Der farbige Sand um einen Menschen im Umfeld: vier Töne, der stärkste oben in der Mitte. Gestrichelt heisst: Es fehlen noch Antworten. | `components/umfeld/mischung.js`, `--ton-…` |
| Ringe der Resonanz | Fünf Ringe um zwei Menschen im Beziehungsraum. Null bis fünf tragen Farbe, der Rest bleibt fein und sandbraun. | `components/beziehungsraum/` |
| Ruhe | Was sich beim Einstieg zeichnet, steht danach still. Zwei Ausnahmen: der Glanz im Zeichen und die Atmung im Beziehungsraum. | `assets/motion.js`, `components/app/app.css` |

### App

- **Derselbe Aufbau:** Titel, Kreis, nächster Schritt, Navigation. Am Telefon füllt der Kreis die Breite, soweit die Höhe reicht. Auf Heute steht der Knopf des nächsten Schritts ohne Scrollen über der Navigation (gemessen ab 360 × 640 px), auf Ich beginnt dort das Element (seit 6.1). So stehen Heute (Tageskreis), Ich (Resonanzrad) und Umfeld (Menschen). Weg, Entdecken, Chats, Aktivitäten, Ankommen und Astrologie tragen denselben Titelkopf, dieselbe Navigation und dieselben Flächen, ihre Mitte ist aber eine Linie, eine Liste oder ein Text statt eines Kreises.
- **Becken:** Der Kreis liegt in einer Mulde (`.becken`), darunter steigt der Sand an und trägt Text und Knopf, mittig und ohne Karte.
- **Seitentitel** stehen wieder gross, in der Stufe Titel. Das hebt die Regel aus 4.12 auf (Seitentitel in der Stufe Überschrift). Beim Rollen steht der Name klein in der Kopfleiste. Die Kopfleiste ist oben auf der Seite unsichtbar.
- **Handlungsleiste:** kein Kasten mehr. Der Inhalt läuft unter Sand, der nach oben weich ausläuft.
- **Ich:** Unter dem Rad steht ohne Auswahl der nächste Schritt (`next: 'personality'` beim Einbau des Rads), im Rad ist nichts gewählt.
- **Menschen** sind Kreise mit Initiale, auch in Entdecken. Fotos von Menschen gibt es keine (MARKE.md, «Bilder»).

### Umgesetzt im Browser

Alles ist CSS und SVG, dazu 7 Bilder in `assets/sand/` (zusammen 724 KB). Der Hang ist ein `box-shadow` mit äusserem und innerem Teil. Runde Formen in SVG tragen ihn als `filter`: die Form weichzeichnen, nach links oben und rechts unten versetzen und voneinander abziehen. Der Sand scheint so durch, es gibt weder Rand noch Fläche. Das Rad liegt als zwei Bilder vor (`rad.webp` leer, `rad-farbe.webp` mit Farbe), jedes Stück deckt seinen Keil auf. Die Sandwellen im Umfeld tragen eine Maske aus denselben Formen und Wörtern, darum laufen sie davor aus. Die Körnung auf dunklen Flächen läuft über `background-blend-mode: soft-light`. Im Kontrastmodus des Systems fallen Hang, Körnung und Wellen weg, Konturen und Systemfarben übernehmen.

### Tokens: neu, geändert, entfallen

**Neu:** `--sand-hell`, `--auswahl`, `--auf-auswahl`, `--sterne-sand`, `--ich-sand`, `--bezug-sand`, `--logofarbe`, `--logofarbe-auf-tinte` (je mit `-stops`), `--hang-licht`, `--hang-schatten`, `--hoehe-vertieft`, `--hoehe-hauch`, `--hoehe-leicht`, `--hoehe-sanft`, `--hoehe-klein`, `--hoehe-mittel`, `--mulde`, `--erhoben`, `--erhoben-hell`, `--rille-schatten`, `--relief-line`, `--pressed-button`, `--weight-display`, `--tracking-display`, `--tracking-title`, `--motion-sink`, `--motion-draw`, `--motion-raise`, dazu die vier Töne `--ton-vertrautheit`, `--ton-freiraum`, `--ton-anregung`, `--ton-ergaenzung`.

**Geändert, gleicher Name:** alle Flächen- und Schattenwerte. `--display-font` ist Albert Sans. `--motion-ui` steht auf 200 ms statt 180 ms. `--raised`, `--raised-sm`, `--paper-shadow`, `--pressed`, `--raised-button`, `--lifted` und `--glow` zeigen auf die fünf Höhen.

**Entfallen:** `--glow-rose`, `--glow-now`, `--glow-dot`. Die App nennt sie nirgends (gesucht am 27.12.2026 in `src`, `static`, `tests` und `app-kmp`).

**Übergang bis 7.0:** `--edge-stops`, `--under`, `--under-far` und `--glow-line` bleiben gültig, zeigen aber nichts Leuchtendes mehr. Die Klasse `.glow-edge` bleibt, ihre Bedeutung ist neu: beim Zeigen heller, gewählt violetter Sand. Yrsa bleibt als Schriftdatei im Paket, weil die App sie in 43 Dateien beim Namen nennt (gezählt am 27.12.2026 in `src`, `static` und `app-kmp`).

**Im Paket ohne Verwendung:** `--relief-zeichen`, `--drop-soft`, `--raised-dark`, `--raised-button`, `--text-lift`. Kandidaten für 7.0, vorher in der App suchen. `--ease` nutzt im Paket niemand, die App aber 55-mal (gezählt am 27.12.2026).

### Wo der Atlas vom Regelwerk abweicht

| Thema | Regelwerk | Atlas | Stand |
|---|---|---|---|
| Kleinste Schrift | 13 px | 15 px, auch in der Navigation | Atlas ist strenger und bleibt |
| Namen der Farben | Sand, Licht, Tinte, Logofarbe | Canvas, Papier, Ink, Markenspektrum | offen, Glossar |

### Entscheide von Chris am 27.12.2026

1. **Glanz im Zeichen:** Er wandert dauernd. Die Form bleibt unverändert.
2. **Namen der Elemente:** überall kurz, also Astrologie, Numerologie, Human Design und so weiter. Auch auf der Website.
3. **Beziehungsraum:** Er atmet weiter.
4. **Kreis in der Mitte:** nur dort, wo er etwas zeigt. Heute, Ich und Umfeld tragen einen, die übrigen Screens nicht.
5. **Resonanzrad in der App:** Es bleibt beim Ziehen stehen, nur die Auswahl wandert. So stimmt das Licht im Sand. Im Atlas steht das Rad seit 4.11.1.
6. **Karte in Entdecken:** Sie ist auch in der App Sand und trägt keine Farbe nach dem Rad der Person.

### Offen nach 6.0

- **Glossar.** `assets/glossar.js` ist unverändert. Die Einträge «Glührand», «Relief», «ausgefüllt · offen», «Station», «Weg», «Bereichsfarbe», «Canvas · Papier · Ink», «Markenspektrum», «Status» und «Feld» («null bis drei» Linien, neu fünf Ringe) beschreiben zum Teil noch den Stand 5.4. Neu gebraucht werden Sandwellen, Mulde, Logofarbe, Mischung und die vier Töne. Der Atlas zeigt im Kapitel Glossar den Hinweis «Freigabe offen».
- **Safari, Firefox, echte Telefone und Screenreader** sind noch nicht geprüft. Gemessen wurde in Chromium.
- **Entdecken, Ankommen und Aktivitäten** folgen dem App-Code vom 27.12.2026 (`tris`). Weggelassen sind Stimme anhören, der zweite Weg über Dating mit Fotos und Selfie, «Genauer machen» und die Ortssuche mit Vorschlägen. Die App färbt die Karte in Entdecken heute noch nach dem Rad der Person, das entfällt (Entscheid 6).
- **Wörter, die App und Atlas verschieden brauchen:** fünf Stärkewörter in der App, vier im Beziehungsraum; «Feld» auf Willkommen in der App, «Element» im Glossar; drei Arten von Aktivitäten in der App, vier im Atlas.
- **Beispieldaten:** Linas Rad zeigt die Sonne in der Jungfrau (30.08.1985), die Seite Astrologie noch den Widder.
- **App-Vorschau in Kotlin** (`app-kmp/`) hat eigene Farbwerte und folgt dem Paket nicht von selbst.

## Lücken der App als Tokens (5.4)

Anlass ist der Entscheid von Chris Beyeler vom 04.12.2026 (soulresonance.ch, `.planning/bausteine/harness-2026-12-04/ENTSCHEIDE-CHRIS-2026-12-04-DESIGN.md`, Punkt 6A): Fehlende Tokens kommen als Entwurf ins Paket, die Lückenliste der App (`docs/elanum-migration.md`) auf den richtigen Stand. Die App führt diese Werte heute selbst. Neu sind Tokens und zwei Muster in `base.css`, deren Form Chris am 04.12.2026 entschieden hat: die wischbare Segmentleiste (L62) und die Kennzahl-Kachel (L63). Sonst sieht im Atlas nichts anders aus.

| Lücke | Neu in `tokens.css` | Wert | Woher in der App |
|---|---|---|---|
| L1, L2 | `--gemeinsam` | `#B5387F`: 4,9:1 auf Papier, 4,6:1 auf Canvas, weisse Schrift darauf 5,5:1 | `--color-together`, `src/lib/styles/global.css:3637` |
| L11 | `--button-fill`, `--button-fill-hover`, `--button-shadow`, `--button-shadow-pressed` | Ink-Verlauf aus `--ink` und `--ink-soft`; beim Zeigen 14 % Licht darüber; `--raised-button`, gedrückt `--pressed-ink` | `--button-primary-background`, `-hover-background`, `-active-background`, `-shadow` in `global.css:3716` bis `3722` |
| L62 | `--segmented-inset`, `--radius-segmented` | 6 px, Radius der Kontrolle plus 6 px | Mulde der Reiter: `src/routes/admin/(v2)/_components/verwaltungRahmen.css:78, 81` (Verwaltung), `src/lib/components/coach/CoachPortalShell.svelte:1116, 1123` (Portal) |
| L63 | `--type-metric` | Stufe Titel, Zeilenhöhe 1 | `.kpi-value` in `src/routes/hr/+page.svelte:395` (`--fs-2xl`, unter ELANUM die Stufe Titel, `line-height: 1`) |
| L68 | `--mono-font` | `ui-monospace,monospace` | `src/routes/admin/(v2)/users/_components/KontoZugang.svelte:346` |
| L75 | `--label-color` | `--ink-2`: 7,2:1 auf Canvas, 7,5:1 auf Papier, mit mehr Kontrast Ink | Etiketten auf `--fs-micro`, unter ELANUM 15 px (`global.css:3682`) |

**Hauptknopf (L11).** `.button` in `base.css` trug Verlauf und Schatten schon aus Tokens (`--ink`, `--ink-soft`, `--raised-button`, `--pressed-ink`). Neu stehen sie unter dem Namen ihrer Aufgabe, und `.button` nutzt diese Namen. Die App kann die Ebene mit Licht über dem Knopf nicht übernehmen, weil ihre Vorlagen den Hintergrund tauschen. Dafür gibt es `--button-fill-hover`: dieselben Farben mit 14 % Weiss gemischt, so wie die Ebene sie zeigt. Die App setzt heute im Verlauf `#34565A` statt `--ink-soft` (`#2E4B50`), beim Zeigen `#506E71` nach `#375256`. `#375256` ist genau Ink mit 14 % Licht, nur der helle Ton des Verlaufs weicht leicht ab. Mit den Tokens gilt der Wert des Pakets (Entscheid 1B vom 04.12.2026: bei Widerspruch gewinnt das Design-Repo).

**Reiter (L62) und Kennzahl (L63).** Die Lückenliste nennt beide «kein Muster». Die Reiter der App sind schon die Mulde der Segmentleiste, `.segmented` nutzt jetzt `--segmented-inset` und `--radius-segmented`. Die Form beider Muster ist entschieden:

- **Reiter mit mehr als vier Zielen (L62).** Entschieden schon mit der App-Frage 249 a vom 19.10.2026: am Telefon waagrecht wischbar in der Mulde der Segmentleiste. Gebaut als Variante `.segmented--wischbar` in `base.css`: eine Zeile ohne Umbruch, waagrecht scrollbar, jeder Reiter rastet an seinem Anfang ein, Bedienziele mindestens 44 × 44 px (`--target`), der Fokusring hat 6 px Platz in der Mulde und wird nicht abgeschnitten. `assets/segmented.js` holt den aktiven Reiter beim Laden in den Blick, hält einen gewählten oder fokussierten Reiter darin und zeigt mit einem weichen Rand, auf welcher Seite es weitergeht. Die Leiste ist nur so breit wie ihr Inhalt: Passt alles, steht sie in breiten Fenstern wie jede Segmentleiste, ohne eigene Regel je Breite. Im Atlas: Kapitel Bedienung, «Viele Ziele, eine Zeile», sechs Reiter der Verwaltung.
- **Kennzahl-Kachel (L63).** Entscheid Chris Beyeler 04.12.2026, Antwort «A A». Form A: oben das Etikett (`--label-color`, Stufe Label wie die Kicker), darunter die Zahl in `--type-metric` mit `font-variant-numeric: tabular-nums`, darunter ein Satz. Hervorhebung A: Alle Kacheln sehen gleich aus, die wichtigste steht zuerst. Eine getönte oder hervorgehobene Kachel gibt es nicht. Gebaut als `.kennzahl` mit `.kennzahl__etikett`, `.kennzahl__zahl`, `.kennzahl__satz` und dem Raster `.kennzahlen` (jede Kachel mindestens 13 rem breit, am Telefon eine Spalte). Als Link (`a.kennzahl`) ist die ganze Karte antippbar und hebt sich wie die Karten der App (`a.app-card`). Im Atlas: Kapitel Bedienung, «Kennzahlen im Portal».
- **Wo die Kennzahl gilt.** Nur im Portal (Coach, HR) und in der Verwaltung. Nie auf Seiten für Menschen, die sich selbst erkunden: Dort bleibt die Regel «keine Zähler, keine Scores» (Abschnitt Feinschliff).

**Etikett (L75).** Das Paket kennt keine Schrift unter 15 px, darum gibt es das Mikro-Etikett mit 3,6:1 hier nicht. `--label-color` benennt die Farbe der Etiketten; `.app-kicker` und `.app-card__kicker` nutzen weiter `--ink-2`, mit demselben Wert.

### Namen in App und Paket

Die App führt für dieselben Aufgaben eigene Namen. Sie bilden so ab (gelesen in `src/lib/styles/global.css`, Grundwerte ab Zeile 291, ELANUM-Block ab Zeile 3579). Die App-Dateien bleiben unverändert; wer eine Stelle anfasst, nimmt den Namen des Pakets.

| App | Paket | Hinweis |
|---|---|---|
| `--sp-xs` bis `--sp-3xl` | `--space-1` bis `--space-16` | 4er-Raster in rem, die Zahl mal 4 ergibt Pixel |
| `--fs-micro`, `--fs-xs`, `--fs-sm` | `--size-label` | 15 px, nichts ist kleiner |
| `--fs-base` | `--size-body` | |
| `--fs-lg` | `--size-heading` | |
| `--fs-xl`, `--fs-2xl` | `--size-title` | |
| `--z-nav`, `--z-sticky`, `--z-toast` | `--layer-nav`, `--layer-float` oder `--layer-head`, `--layer-toast` | Sheet, Dialog und ihr Hintergrund (`--z-sheet`, `--z-modal`, `--z-backdrop`) brauchen keine Ebene, sie liegen als `dialog` zuoberst |
| `--control-size-min` | `--target` | 44 px |
| `--radius-pill` | `--radius-round` | |
| `--color-together` | `--gemeinsam` | neu in 5.4 |
| `--button-primary-background`, `-hover-background`, `-active-background`, `-shadow` | `--button-fill`, `--button-fill-hover`, `--button-fill`, `--button-shadow` und `--button-shadow-pressed` | neu in 5.4 |
| `--focus-width` | `--focus-width` | gleicher Name, in der App 2 px, das Theme setzt 3 px |
| `--rose` | `--rose` | gleicher Name, anderer Wert: in der App unter ELANUM `--sterne-tief`, im Paket der Stopp `#D85BA9` des Spektrums |

### Offen nach 5.4

- Die App ersetzt ihre Werte durch die neuen Tokens, sobald der Tag `v5.4.0` steht (Lücken L1, L2, L11, L62, L63, L68, L75 in `docs/elanum-migration.md`). Reiter in Verwaltung und Portal nehmen `.segmented--wischbar`, die Kacheln in HR und Verwaltung `.kennzahl`.
- Wischen und Einrasten sind in Chromium mit Tastatur und simulierter Breite geprüft, nicht mit dem Finger auf einem echten Telefon.

## Tagesbogen in «Dein Tag» (5.3)

Anlass ist der Bau des Tagesbogens in der App (soulresonance.ch, Freigabe-Artefakt Runde 5, Chris Beyeler 24.11.2026, Punkt B7). Zeichner (`ElanumApp.dayArc`) und Aussehen des Bogens (`.day-arc*`) lagen schon im Paket, die Anordnung der Hauptfläche nur in `screens.css`. Die App hätte sie nachbauen müssen.

| Regel | Was gilt | Wo |
|---|---|---|
| Anordnung im Paket | Links Kicker «Dein Tag» und der Satz zur Tageszeit, rechts der Bogen. Die Regeln stehen jetzt in `app.css`, nicht mehr in `screens.css`. Werte und Aussehen bleiben gleich. | `.day`, `.day__top`, `.day__intro`, `.day__phase`, `.day__arc` |
| Zwei Spalten nach Platz | Die Hauptspalte ist ein Container. Ab 620 px Breite des Tags steht der Bogen in einer eigenen Spalte neben allem, was folgt. | `.heute-main`, `@container heute` |

### Offen nach 5.3

- **Satz zur Tageszeit:** Die App zeigt drei Sätze nach der Tageszeit im Wohnort: «Morgen, die Zeit zum Ankommen», «Tag, die Zeit für das Wesentliche», «Abend, die Zeit zum Nachspüren» (Chris 24.11.2026). Im Atlas steht nur der Abend. Im Glossar stehen die Sätze nicht.
- **Stationen:** Die Punkte auf dem Bogen sind im Atlas die Momente der Tageslinie. Welche Zeitpunkte die App zeigt, entscheidet der Founder der App.

## Profil eines Elements (5.2)

Anlass ist die Prüfung der Seite `/ich/astrologie` der App (soulresonance.ch PR #92, Chris Beyeler 22.11.2026). Gemessen am Telefon: 52 Einträge mit 8074 Wörtern standen offen, die Seite war 57 Bildschirme lang, der erste gedeutete Satz stand bei 2366 px, nach jedem Satz stand dasselbe Zeichen (483 Mal). Der Founder der App hat am 23.11.2026 drei Fragen mit «A, A, A» beantwortet. Dieser Stand gibt der App dafür die Vorlage. Der Screen zeigt die Astrologie, die Regeln gelten gleich für Human Design und Numerologie.

| Regel | Was gilt | Wo |
|---|---|---|
| Aussage zuerst | Seitenkopf mit Bereich, Titel und einem Satz Einleitung. Darunter drei Kurztexte (Sonne, Mond, Aszendent) als Hauptfläche. Der erste Kurztext steht am Telefon bei 403 px. | `astrologie.html`, `.vp-kern` |
| Jeder Kurztext führt zu seinem Eintrag | Die drei Zeilen der Hauptfläche sind Links. So liest niemand denselben Satz zweimal, ohne zu wissen, wo er steht. | `.vp-kern__zeile` |
| Rad vor Tabelle, Tabelle zugeklappt | Nach dem Rad folgt direkt der Kopf «Alle Stellungen». Die Tabelle bleibt im Dokument und ist der Textweg zum Rad. | `.vp-stellungen`, `.app-table` |
| Tabelle verschiebt nichts | Ab 760 px Platz stehen Hauptfläche und Rad nebeneinander, «Alle Stellungen» darunter über die ganze Breite. | `@container vp` |
| Kapitel sind die einzigen Linien | Ein Kapitel beginnt mit einer Linie, sein Titel steht in der Stufe Titel. | `.app-section--chapter` |
| Eintrag zeigt Titel und Kurztext | Der Titel steht in der Stufe Überschrift, der Kurztext in der Farbe des Bereichs. Der lange Text liegt in «Ganzer Text». Zu beim ersten Besuch, danach bleibt offen, was man geöffnet hat (5.2.1). | `.app-entry`, `.app-fold`, `screens.js` |
| Kopf des Aufklappers ist ein Wort | Nie eine Überschrift. Für Screenreader folgt der Titel des Eintrags, damit 52 gleiche Köpfe unterscheidbar sind. Pfeil rechts, er dreht beim Öffnen. | `.app-fold__head` |
| Ein Sprung öffnet den Eintrag | Aus Hauptfläche, Rad, Tabelle und Inhalt. Der Eintrag trägt danach Rand und Hauch des Bereichs, der Fokus steht auf seinem Titel. | `screens.js`, `.app-entry.is-target` |
| Kein Zeichen je Satz | Die Seite zeigt ein Element und nennt es im Titel. Die Herkunft steht je Eintrag in «Woher das kommt», am Ende des langen Texts. | `.app-facts` |
| Rückweg bleibt sichtbar | «Zurück zum Rad» steht ausserhalb des Aufklappers. | `.app-entry__back` |
| Lesespalte | Eintrag und Tabelle messen sich an `--measure`. Rand und Polster der Markierung liegen ausserhalb der Spalte. | `.app-entry` |

Gemessen am Screen (23.11.2026, Beispiel mit 27 von 52 Einträgen): Telefon 390 px 10,9 Bildschirme, Laptop 1280 px 9,5 Bildschirme, kein waagrechter Überlauf.

### Wortlaut (5.2.1)

5.2.0 trug Sätze, die Claude vorgeschlagen hatte. Der Founder der App hatte am 23.11.2026 schon anders entschieden (F1 bis F5 der A11y-Vorprüfung), und Chris hat am 24.11.2026 die Einleitungen gewählt. Massstab von Chris: Die Texte sind für eine breite Zielgruppe, praxisnah und greifbar, nicht esoterisch. 5.2.1 zieht den Screen nach.

| Stelle | Gilt | Wer |
|---|---|---|
| Einleitung Astrologie | «Hier steht, was dich antreibt, was du brauchst und wie du auf andere wirkst.» | Chris 24.11.2026 |
| Einleitung Human Design | «Hier steht, wie du entscheidest, wie du deine Kraft einteilst und wie du anderen begegnest.» | Chris 24.11.2026 |
| Einleitung Numerologie | «Hier steht, was dir liegt, woran du wächst und was dieses Jahr für dich ansteht.» | Chris 24.11.2026 |
| Kopf des langen Texts | «Ganzer Text» | Founder der App 23.11.2026, Chris 24.11.2026 |
| Hinweis am Rad | «Tippe ein Zeichen an oder öffne «Alle Stellungen».» | Founder der App 23.11.2026, Chris 24.11.2026 |
| Hinweis Human Design | «Tippe ein Zentrum an oder öffne «Alle Zentren».» | Chris 24.11.2026 |
| Namen der Aufklapper | «Alle Stellungen», «Alle Zentren», «Alle Zahlen» | Chris 24.11.2026 |
| Merken | Ein geöffneter Eintrag bleibt offen, auch nach dem Neuladen (`localStorage`). | Founder der App 23.11.2026 |

Abgelehnt von Chris als zu esoterisch: «Hier liest du, was der Himmel im Moment deiner Geburt über dich sagt, das Wichtigste zuerst.» Den Zusatz «Das Wichtigste zuerst.» hat Chris bei allen drei Einleitungen gestrichen.

### Offen nach 5.2

- **Wörter ohne Freigabe im Glossar:** «Alle Stellungen», «Ganzer Text», «Woher das kommt», «Inhalt», «Nach oben», «Zurück zum Rad», «Allgemein erklärt». Das Glossar ist nicht angefasst.
- **Ort von «Woher das kommt»:** hier am Ende des langen Texts, also im geöffneten «Ganzer Text». Die App zeigt es direkt am Eintrag.
- **Human Design und Numerologie:** Der Screen zeigt nur die Astrologie. Der Founder der App hat für beide dieselbe Form entschieden, mit «Alle Zentren» und «Alle Zahlen». Eigene Screens dafür fehlen.
- **Das Rad ist ein Standbild.** Die App zeichnet das Geburtsrad selbst. Ein Baustein dafür fehlt im Paket.
- **Beispieltexte:** Titel, Kurztexte und der lange Text zu «Sonne im Widder» stammen aus der App (Testkonto). Die übrigen langen Texte sind Platzhalter.

## Heute, Für deinen Tag (5.1.1)

Nachzug aus der App (soulresonance.ch, Konzept `.planning/KONZEPT-HEUTE-STARTSEITE-2026-11-21.md`, freigegeben von Chris Beyeler am 21.11.2026 im Freigabe-Artefakt, Runden 1 und 2). Nur der App-Screen Heute, keine neuen Werte, darum ein Patch.

| Was | Warum | Wo |
|---|---|---|
| Die Hauptfläche trägt nur die Stimme | Chris: «muss optisch besser aufgeteilt sein» (E1), Variante 2 gewählt (L1). Die Stimme ist die Aussage des Tages, mit Quelle wie im Fliesstext. | `heute.html`, `[data-day-voice]`, `.day [data-day-voice] p` |
| Chips bleiben unter der Stimme | Chris E4 Variante B: «Mond in den Fischen» und «Persönlicher Tag 7» bleiben, zusätzlich zur Quelle am Satz. Das nimmt die Regel aus 4.11 («der Fliesstext ersetzt die Chips») für Heute zurück. | `heute.html`, `.element-chips` |
| «Mehr zu deinem Tag» statt «Weiter vertiefen» | Wortlaut der App. | `heute.html` |
| Hinweis «Deutung» am Ende der Hauptfläche | Regel M8 der App: einmal je Fläche, Wortlaut der App. | `.day__deutung` |
| Karte «Für deinen Tag» auf Papier | Die zwei Zeilen «Im Gespräch» und «Dein Fokus» stehen unter der Hauptfläche, Titel in Ink-2, Etiketten in Tief des Bereichs. | `.day-lines` |
| «Heute aus deiner Woche» in «Diese Woche» | Chris G1: die Tageszeile aus dem Wochenimpuls zieht in die Wochenkarte, dazu «Ganze Woche lesen». | `heute.html`, Begleitspalte |

### Offen nach 5.1.1

- **Wörter ohne Freigabe im Glossar:** «Für deinen Tag», «Im Gespräch», «Dein Fokus», «Heute aus deiner Woche», «Ganze Woche lesen», «Mehr zu deinem Tag». Im Wortlaut der App, das Glossar ist nicht angefasst.
- **Hintergrund des Tages:** In der App stehen Werte des Himmels, Mondphase und Tagesmotiv in einem Aufklapper «Hintergrund des Tages». Der Screen hier zeigt ihn nicht.
- **Begrüssung und Umschalter in der App:** Die App grüsst jetzt wie hier. Den Umschalter Woche und Tag entfernt sie erst nach dem Wort des Founders (soulresonance.ch Issue #85).

## Resonanzrad, zweite Runde (5.1)

Anlass war die Rückmeldung von Chris zum Live-Stand der App vom 15.11.2026: «Man tippt durch und erhält keine Information» und «zu unruhig». Die App hat den neuen Aufbau am 16.11.2026 bekommen (soulresonance.ch, PR #81). Dieser Stand zieht das Paket nach, damit es wieder die Quelle ist.

| Regel | Was gilt | Wo |
|---|---|---|
| Wer durchtippt, erfährt etwas | Unter dem gewählten Wort steht der Kernsatz, auch am Telefon. Drei Zeilen fest (bis 700 px Höhe zwei), damit beim Durchtippen nichts springt. 4.13 hatte den Satz am Telefon ausgeblendet. | `.rad-karte__satz` |
| Lesen ist leise, Ausfüllen ist die Handlung | «Mehr lesen» trägt die helle Form (`.button--secondary`), «Ausfüllen» die dunkle. | `resonanzrad.js`, `select` |
| Die Liste ist der zweite Weg | Zugeklappt zu einer Zeile «Alle neun Elemente», ohne Linien, in normaler Stärke. Rad und Element tragen die Seite. | `.rad-liste-klappe`, natives `details` |
| Erst das Wesentliche | Das Blatt zeigt zuerst Name, Wort und Kernsatz. «Alle Details» zeigt Fachzeile und Text im selben Blatt, der Fokus geht auf den neuen Teil. | `renderDetail`, `.rad-detail-stufe` |
| Die Mitte tritt zurück | «Ich» in der Mitte misst 1,25 rem statt 2 rem. Die grösste Schrift im Bild ist das gewählte Wort. | `.rad--blatt .rad__center` |
| Die Handlung steht im Bild (am Telefon seit 6.1 aufgehoben) | Das Rad richtet sich nach der Höhe des Fensters, neu auch auf dem Tablet hochkant (600 bis 899 px). Vorgabe für `--rad-rest`: 30 rem am Telefon, 26,25 rem bis 700 px Höhe, 37,5 rem auf dem Tablet. Mindestens 13 rem. | `.rad--blatt .rad__wheel` |

### Offen nach 5.1

- **Satz über dich im Kopf der Seite:** Die App zeigt über dem Rad den ersten Satz des Portraits und den Weg «Dein Portrait lesen». Der App-Screen Ich im Atlas hat kein Portrait, darum steht der Satz hier noch nicht. Entscheid Chris, ob der Screen Ich ein Portrait bekommt.
- **Wörter ohne Freigabe im Glossar:** «Mehr lesen», «Alle Details», «Alle neun Elemente». Im Wortlaut der App, das Glossar ist nicht angefasst.
- **Herkunft im Blatt:** Die App zeigt in der ersten Stufe auch das Herkunftszeichen und «Woher das kommt». Der Baustein hier führt keine Herkunft.

## Reife (4.13)

Chris wollte am 15.11.2026 mehr Regeln im Design und alles auf dem neusten Stand. Diese Runde hat drei Quellen. Erstens die Lückenliste der App (`docs/elanum-migration.md` in soulresonance.ch, L1 bis L61): Sie nennt, was dem Paket fehlt. Zweitens sieben Kits und Regelwerke als Messlatte: Untitled UI, Magic UI, SmoothUI, RetroUI, die Skills von shadcn/ui, React Bits und `ui-ux-pro-max` mit 120 Regeln. Drittens eine Messung im Browser: jede Seite des Atlas, jeder Baustein und jeder App-Screen in sechs Breiten, 90 Seitenaufrufe, vorher und nachher mit demselben Skript (`tools/regel-messung.js`: 310 Funde vorher, keiner nachher).

| Regel | Was gilt | Gemessen vorher, nachher | Wo |
|---|---|---|---|
| Die Schrift wächst mit | Jede Schriftgrösse steht in rem. Stellt ein Mensch im Browser oder in der App eine grössere Schrift ein, wächst jede Stufe mit. Jede Stufe gibt es als Ganzes (`--type-…`) und einzeln (`--size-…`, `--leading-…`). Bei 100 % bleibt jede Grösse gleich. | Schrift in px: 12 Stellen, 0 | `tokens.css`, `node tools/token-check.js` |
| Ein Titel verteilt sich | Titel und Stimme verteilen sich gleichmässig auf ihre Zeilen (`text-wrap: balance`). Lauftext endet nicht mit einem einsamen Wort (`text-wrap: pretty`). Zeiten und Plätze, die untereinander stehen, tragen Tabellenziffern. | Titel ohne Ausgleich: 141, 0. Einsame Wörter: 73, 0 | `base.css`, Titelklassen der Bausteine |
| Alles ist treffbar, nichts berührt sich | Jedes Bedienelement trifft man auf 44 × 44 px (`--target`). In der Liste des Resonanzrads stiessen Name und Stand aneinander; ohne Farbfeld haben beide Platz. | Ziele unter 44 px: 87, 0. Berührungen: 8, 0. Überlauf: 1, 0 | `base.css`, `components/resonanzrad/resonanzrad.css` |
| Ein Feld hat eine Kante | Die Vertiefung allein hebt ein Feld nur mit etwa 1,5:1 vom Grund ab. Darum trägt es eine feine Kante (`--line-control`, 3,6:1 auf Canvas). Fokus bleibt das Glühen, ein Fehler der Ring in der Fehlerfarbe. | Kontrast der Feldgrenze: 1,5:1, 3,6:1 | `.field` in `base.css` |
| Fokus und Ebenen haben Namen | Der Fokusring steht als `--focus-width`, `--focus-offset`, `--focus-color`. Was über was liegt, steht als `--layer-…`. | Feste Ebenen: 10, 0. Fester Fokusring: 2, 0 | `tokens.css`, `node tools/token-check.js` |
| Drücken antwortet sofort | Jedes Bedienelement gibt beim Drücken in 90 ms nach (`--motion-press`), auch die leisen: Zeichen-Knopf, Link mit Pfeil, Rückweg, Quelle im Fliesstext, Zeile im Rad und im Umfeld, Karte zum Umdrehen. Der Haken im Zustand «bestätigt» zeichnet sich in einem Zug. | Arten von Bedienelementen ohne Antwort auf Druck: 16, 0 (282 geprüft) | `base.css`, `components/app/app.css`, `assets/button.js` |
| Das System hat das letzte Wort | ELANUM sagt dem Browser, dass es hell ist (`color-scheme`). Im Kontrastmodus des Systems bekommt jede Fläche eine Kontur und jede Auswahl die Auswahlfarbe, kein Satz verschwindet. Verlangt das System mehr Kontrast, wird Sekundärtext zu Ink und jede Linie kräftiger. Verlangt es weniger Durchsicht, stehen die Leisten ohne Schleier. | Im Kontrastmodus unsichtbar: Aussagen im Fliesstext, Stationen, Auswahl, Feldgrenzen. Jetzt sichtbar | `@media` in `tokens.css`, `base.css`, `components/app/app.css`, `components/fliesstext/fliesstext.css`, `components/resonanzrad/resonanzrad.css` |
| Der Name kommt aus dem sichtbaren Text | Was ein Vorleser sagt, beginnt mit dem, was man sieht. Zusätze stehen unsichtbar im Text, nicht in einem abweichenden `aria-label`. | axe: 2 Arten von Verstössen, 0 | `components/resonanzrad/resonanzrad.js`, `components/app/app.js` |
| Ein Seitenwechsel ohne Fahrt | Navigation und Kopf bleiben stehen. Der alte Inhalt blendet in 180 ms aus, der neue in 360 ms ein, der aktive Ort gleitet. Der getippte Ort ist sofort markiert. Die neue Seite steht oben, sie rollt nicht von der alten Stelle herauf. Die App setzt keine eigenen Regeln daneben. | In der App gemessen (15.11.2026): 1,3 bis 1,5 s Fahrt über 6812 px, mit der Regel keine | `components/app/app.css`, `html[data-seitenwechsel]` in `base.css` |

**Neue Namen in `tokens.css`.**

- Schrift: `--size-display`, `--size-title`, `--size-heading`, `--size-body`, `--size-label` und dazu `--leading-…`. Die fünf `--type-…` setzen sich daraus zusammen.
- Abstände: `--space-1` bis `--space-16`, zehn Stufen im 4er-Raster in rem. Die Zahl im Namen mal 4 ergibt Pixel.
- Bedienung: `--target` (44 px), `--button-height` (52 px), `--focus-width`, `--focus-offset`, `--focus-color`, `--focus-color-dark`.
- Ebenen: `--layer-float`, `--layer-head`, `--layer-nav`, `--layer-toast`, `--layer-skip`. Sheets und Karten brauchen keine Ebene, sie liegen als `dialog` zuoberst.
- Linie: `--line-control`, die Kante eines Bedienelements.

**Neu am Rahmen der App.** `data-kopf-titel-sofort` am Seitenkopf zeigt den Seitentitel am Telefon sofort im Kopf der App, die `h1` bleibt für Vorleser. So gebaut in der App für das Resonanzrad.

**Neue Varianten.** `.button--compact` für Zeilen und Leisten (44 px hoch). `.button--danger` für Löschen und Auflösen: ruhig wie die zweite Handlung, das Wort in der Fehlerfarbe. `.app-row--danger` für dieselbe Handlung als Zeile.

**Neu im Paket.** `tokens.json` listet jedes Token mit Name, Wert, Gruppe und Notiz, erzeugt aus `tokens.css` (`node tools/tokens-json.js`). Werkzeuge und Agenten lesen die Werte, ohne CSS zu zerlegen.

**Zwei Prüfungen.** `tools/token-check.js` prüft neu auch Schrift in px, Ebenen und den Fokusring. `tools/regel-messung.js` misst im Browser, was sich im CSS nicht ablesen lässt: Bedienziel, Berührung, einsames Wort, Titel ohne Ausgleich, Überlauf oder abgeschnittener Text, ein Wort auf zwei Zeilen. Es lädt 17 Seiten in sieben Breiten (119 Seitenaufrufe). Mit `SCHRIFT=125` misst es dieselben Regeln bei grösserer Schrift.

**Aus der App zurück in den Atlas.** Chris hat am 15.11.2026 den Seitenwechsel der App freigegeben (Zweig `claude/focused-bell-gs6h2s` in soulresonance.ch, Punkte E1 bis E8). Die App hat ihre eigenen Übergänge entfernt und nutzt die des Pakets. Zwei Dinge daraus stehen jetzt im Paket, damit beide gleich bleiben: Während eines Seitenwechsels setzt die App `data-seitenwechsel` auf `<html>`, dann rollt nichts (das weiche Rollen des Pakets gilt nur für Sprünge innerhalb einer Seite). Und das Detail im Umfeld blendet in 180 ms ein, bei jedem Wechsel des Menschen, weil der Inhalt bewegt wird und nicht der Rahmen. Die Fahrt hat die App gemessen, nicht dieser Atlas.

**Sichtbar anders.** Eingabefelder haben eine feine Kante. Der Datumskreis der Erlebnisse misst auf jeder Karte 5 rem (80 px) statt 72 px. Titel brechen ausgeglichen um («Abendessen / zu sechst» statt «Abendessen zu / sechst»). Das Resonanzrad hat den Aufbau der App: nichts gewählt beim Öffnen, das gewählte Element unter dem Rad, das Detail als Blatt, die Liste ohne Farbfeld (Abschnitt Bausteine). Auf dem Screen Ich steht der Seitentitel am Telefon im Kopf der App (`data-kopf-titel-sofort`). Der Beziehungsraum ist ohne Regler lesbar (Zweig `claude/beziehungsraum-lesbar`, zusammengeführt): Abstand, Platz um jeden, Feld um beide, darunter die drei Werte als Wort. Die Karte eines Erlebnisses zeigt bis 19 rem Inhaltsbreite den Datumskreis mittig und den Titel darunter, wie in der App (Lücke L43). Die Seitenleiste des Atlas ist 68 px länger, weil ihre Links 44 statt 40 px hoch sind. Auf Telefonen unter 400 px wird der Seitentitel der Bausteinseiten mit dem Fenster kleiner, damit «Beziehungsraum» ganz bleibt (dieselbe Zeile wie in PR #23). Die Regler im Beziehungsraum sind 44 statt 36 px hoch.

**Lücken der App, die damit schliessen.** L7 (Schrift in rem), L8 (Abstandsskala, die breite Lesespalte fehlt weiter), L9 (Trefferfläche und Fokus), L11 (Knopfhöhe als Token, kompakt, Löschen), L35 (Kante der Felder), L41 (Datumskreis), L43 (schmale Karte eines Erlebnisses), L53 (Zeile für gefährliche Handlungen), L55 (Masse des Rahmens gelten ausserhalb von `.app`). Schon mit 4.12 geschlossen: L10, L31, L33, L46, L54.

**Aus den Kits übernommen.**

- Untitled UI: Grösse und Zeilenhöhe als Paar je Stufe. Abstände als benannte Skala im 4er-Raster. Der Fokusring als Teil des Systems. Die Prüfung des Kontrasts an jeder Farbe gab es im Atlas schon.
- SmoothUI: Die Kurve fürs Erscheinen ist dieselbe wie bei ELANUM (`cubic-bezier(.23,1,.32,1)`). Übernommen ist die Liste je Baustein: Tastatur, Namen für Vorleser, reduzierte Bewegung. Sie ist hier als Messung gebaut, nicht als Tabelle.
- shadcn/ui Skills und React Bits: Ein Paket beschreibt sich so, dass ein Agent es lesen kann. Daraus ist `tokens.json` entstanden.
- `ui-ux-pro-max`: die Regeln zu Trefferfläche, Umbruch, Tabellenziffern, Antwort auf Druck, Systemeinstellungen und zum Namen aus dem sichtbaren Text.

**Bewusst nicht übernommen.**

- Schmuckbewegung aus Magic UI und React Bits: Laufbänder, Zahlen, die hochzählen, wandernde Hintergründe, Textzerfall, Zeiger-Effekte. Bei ELANUM hat jede Bewegung einen Grund.
- Federn mit Überschwingen (SmoothUI). ELANUM läuft aus, es federt nicht.
- Die Pixel-Ästhetik von RetroUI. Sie zeigt, wie stark ein System wirkt, das eine Idee durchzieht. Die Idee von ELANUM ist das warme Relief.
- Eine Schatten-Skala von klein bis gross (Untitled UI). ELANUM benennt Schatten nach ihrer Aufgabe (erhaben, vertieft, schwebend), nicht nach ihrer Grösse.
- Eine dunkle Darstellung. Chris hat am 15.10.2026 für die App entschieden, dass es keinen dunklen Hintergrund mehr gibt (Entscheid 35 in `docs/elanum-migration.md`).
- Eigene Formen für Kästchen und Auswahlfelder. Das Kästchen des Browsers in Ink ist bedienbar, bekannt und im Kontrastmodus sicher.

**Offen nach 4.13.**

- Abstände in den Bausteinen: 415 von 585 liegen im 4er-Raster, 170 auf Zwischenwerten (6, 10, 14, 18, 22 px). Die Skala steht in `tokens.css`, die Bausteine nutzen sie noch nicht. Angleichen würde an 170 Stellen 2 px verschieben.
- Die Lesespalte `--measure` (62ch) ergibt gemessen 83 bis 88 Zeichen je Zeile. Als gut lesbar gelten 60 bis 75. Mit 56ch wären es rund 75.
- Die dunkle Karte «Wo es schwingt» gibt es seit 6.0 nicht mehr, der Beziehungsraum liegt auf Entdecken frei im Sand (Lücke L36 erledigt).
- Das Sheet steht ab 1024 px am rechten Rand. In der App steht es in der Mitte (Lücke L52).
- `screens.css` liegt nicht im Paket (Lücke L25). Ein eigener Baustein für Meldung, Auswahlfeld, Tabelle und Fortschritt fehlt (Lücke L16).
- Die Schrift im Resonanzrad und im Umfeld ist Teil der Zeichnung und wächst nicht mit (Lücke L60).
- (Stand 5.1, überholt mit 6.1) Resonanzrad auf dem Screen Ich, gemessen am Telefon: «Lesen» ist ohne Scrollen sichtbar ab 360 × 780 px (14 px Luft zur Leiste), bei 375 × 667 und 390 × 844 px mit 41 px. Bei 320 × 640 px liegt der Knopf 2 px unter der Kante der Leiste, das Rad hat dort schon sein Minimum von 10 rem.
- Das Detail im Blatt zeigt im Atlas Beispieltext. Die Wege der App (Einzelbefund, Profil der Lehre, «Alle Details») und der Fragebogen sind nicht nachgebaut.
- Die Wörter der Bedienung im Resonanzrad kommen aus der App («Element wählen», «Lesen», «Ausfüllen», «Noch offen», «Deine neun Elemente») und stehen noch nicht im Glossar.
- Bei 125 % Schrift bleiben im Atlas selbst 7 Funde (gemessen): 8 px Überlauf auf der Bausteinseite Fliesstext bei 320 px, 25 px Überlauf im Atlas und auf der Übersicht der App bei 360 px, und die Titel der drei Kosmen brechen bei 320 und 360 px mitten im Wort. In den App-Screens bleibt keiner.
- Die zweite Prüfung hat Lücken der Werkzeuge benannt, die offen sind: `tools/token-check.js` übersieht Schrift in einer eigenen Variablen und einzelne `outline`-Angaben. `tools/regel-messung.js` misst keine Zustände und nichts in geschlossenen Dialogen.
- Der Kontrastmodus ist in Chromium nachgestellt geprüft (hell und dunkel), nicht auf einem Gerät mit Windows.
- Silbentrennung ist nicht eingeschaltet. Lange Wörter brechen nur im Notfall, dann ohne Trennstrich.
- `tools/regel-messung.js` braucht Playwright und läuft darum nicht mit den Prüfbefehlen vor jedem Push.

## Feinschliff (4.12)

> Teilweise überholt durch 6.0: Der Seitentitel steht wieder in der Stufe Titel, der Glührand und der Atemtakt der Orte sind weg, `--motion-ui` ist 200 ms. Es gilt „Warmer Sand (6.0)“.

Chris hat am 15.11.2026 fünf Clips eines Studios und ein Markenbrett als Messlatte geschickt. Sie wurden Bild für Bild vermessen, ELANUM mit denselben Massen. Ergebnis: Zurückhaltung, Zeiten und Staffelung von ELANUM lagen schon auf der Höhe der Referenz (Auftritt 700 ms gegen 700–770 ms, Staffelung 90 ms gegen rund 100 ms), bei der Lesbarkeit ist ELANUM strenger. Es fehlte an Entschiedenheit im Einzelnen. Acht Regeln standen zur Freigabe, sieben sind gebaut.

| Regel | Was gilt | Wo |
|---|---|---|
| Ein Moment, eine Grösse | Der Seitentitel der App steht in der Stufe Überschrift. Die grösste Schrift gehört dem einen Moment des Screens. | `.app-title` in `components/app/app.css` |
| Zwei Kurven mit Namen | `--ease-out` für alles, was erscheint oder antwortet. `--ease-in-out` für alles, was den Ort wechselt (der Wert, den der Zeichenaufbau schon nutzte). `linear` nur in Dauerschleifen. `--ease` bleibt als zweiter Name von `--ease-out`. | `tokens.css` |
| Fünf Dauern mit Namen | `--motion-press` 90 ms, `--motion-ui` 180 ms, `--motion-enter` 360 ms, `--motion-move` 520 ms, `--motion-reveal` 700 ms, dazu `--motion-stagger` 90 ms als Versatz. Längere Abläufe sind ein Vielfaches (`calc`). Verzögerungen dürfen Zahlen sein. | `tokens.css` |
| Was kommt, geht auch | Sheet und Quellenkarte laufen beim Schliessen denselben Weg zurück, in zwei Dritteln der Zeit. Erst danach schliesst der Dialog, auch mit Esc. Ohne Bewegung schliesst er sofort. | `components/app/app.js`, `components/fliesstext/fliesstext.js` |
| Antwort am Ort der Handlung | Wer speichert oder sendet, sieht am selben Knopf Ruhe, läuft, bestätigt. «läuft» erscheint erst nach 300 ms und trägt `aria-busy`, «bestätigt» zeigt Haken und Wort. Beides wird angesagt. | `assets/button.js`, `.button__sign` in `base.css` |
| Dauerschleifen sind die Ausnahme | Der Glührand wandert nur bei Hover und Fokus, in der Auswahl steht er. Je Screen atmet ein Ort, neben dem ELANUM-Zeichen im Lichtlauf. Schleifen bewegen nur Deckkraft und Lage. | `base.css`, Abschnitte Glührand und Atemtakt |
| Jeder Wert hat einen Namen | Farben, Schatten und Radien stehen als Wert nur in `tokens.css`. | `node tools/token-check.js` |

**Ein Ort im Atemtakt.** Rangfolge je Screen: «jetzt» im Tagesbogen, der Auswahlbogen im Resonanzrad, «jetzt» auf der Spur, sonst der aktive Ort der Navigation. Wo der Beziehungsraum atmet, atmet die Navigation nicht. Solange eine Spur noch verdeckt ist, atmet ihr «jetzt» nicht, und ausserhalb des Fensters ruht jede Schleife. Jeder dieser Orte hat eine eigene Glüh-Ebene, im Atemtakt bewegt sich nur ihre Deckkraft. Alle anderen Orte glühen ruhig: die Auswahl, das wartende Stück im kleinen Rad, der Kreis des Tagesbogens. Gemessen auf Heute bei vierfach gedrosseltem Prozessor: vorher 21 Dauerschleifen, davon 14 unsichtbar, und 63 % Last auf dem Hauptfaden. Nachher 2 Schleifen und 9 %.

**Neue Namen in `tokens.css`.**

- Farben: `--paper-light`, `--sand`, `--sand-deep`, `--ink-soft`, `--on-dark`, `--white`, `--black` und die fünf Stopps des Markenspektrums einzeln als `--violet`, `--blue`, `--orchid`, `--rose`, `--pink`. Stufen der Deckkraft entstehen mit `color-mix(in srgb, <Name> <Anteil>, transparent)`.
- Relief: `--raised-button`, `--cast`, `--lifted`, `--lifted-deep`, `--lifted-dark`, `--sheen`, `--under`, `--under-far`, `--sheet-shadow`, `--float-shadow`, `--bar-shadow`, `--pressed-ink`, `--raised-dark`, `--pressed-dark`, `--text-lift`.
- Runde Formen (als `filter`): `--relief-disc`, `--relief-disc-sm`, `--relief-disc-soft`, `--relief-disc-dark`, `--relief-zeichen`, `--relief-line-dark`, `--drop-soft`, `--drop-line`.
- Glühen: `--glow-line`, `--glow-rose`, `--glow-now`, `--glow-dot`, `--glow-thumb`.
- Form: `--radius-round`.

Zusammengeführt: Sechs fast gleiche Papiertöne sind `--paper` und `--paper-light`, sieben Beigetöne sind `--offen`, zehn Radien stehen auf Control, Button, Fläche oder rund. Eine Kontur oder Linie ohne Weichzeichnung (`0 0 0 2px Farbe`) gilt nicht als Schatten und darf im CSS stehen, wenn ihre Farbe einen Namen hat. Ein abgeleiteter Radius steht als `calc()` aus einem Token: ein Drittel von Control (4 px) am Status und an der Aussage, zwei Drittel (8 px) an der Ecke der Sprechblase.

**Geänderter Wert.** `--motion-reveal` steht neu auf 700 ms statt 900 ms. Im Paket nutzte bisher keine Regel das Token, die App nutzt es nicht (gemessen im Klon der App). Die Auftritte im Atlas laufen weiter mit 900 ms, sie kommen aus `assets/motion.js`.

**Sichtbar anders durch die Namen.** Die Hauptfläche hat 28 statt 32 px Radius, Sprechblasen und Gesprächsideen 28 statt 22 px, Composer und Handlungsleiste 28 statt 26 px, das Ziel der Leiste 16 statt 18 px. Im Atlas haben das dunkle Kapitel und die Gerätevorschau 28 px Radius und einen leichteren Schatten. Notiz, Papierkarte, Rad-Zentrum und Bühnen sind einen Hauch dunkler (`--paper` und `--offen` statt eigener Töne). Der Bildplatz auf Entdecken ist aus benannten Farben gemischt.

**Bewusst nicht übernommen.** Die Clips sind Werbung für erfundene Produkte. Diese sechs Dinge machen dort Eindruck und würden ELANUM schaden:

- Kleine Schrift in Versalien. ELANUM bleibt bei 15 px als Minimum.
- Dunkles Glas über Foto. ELANUM gehört das warme Relief.
- Kursiv als Betonung. Kursiv gibt es nicht mehr.
- Kamerafahrt, animierte Unschärfe und Ton.
- Zahlen, die hochzählen. ELANUM zeigt keine Zähler und keine Scores.
- Die Zeiten der Clips für direkte Rückmeldung. Was am Finger antwortet, bleibt bei 180 ms.

**Abgelehnt.** Die Hauptfläche trägt weiter den Schleier ihres Bereichs, nicht dessen volle Fläche.

**Bestätigt von Chris am 15.11.2026:** der Seitentitel in der Stufe Überschrift, die Begrenzung der Dauerschleifen samt Rangfolge des Atemtakts, die sichtbaren Folgen der Namen (Radien, Papiertöne, Schatten im Atlas) und `--motion-reveal` mit 700 ms.

**Offen nach 4.12.**

- Die grösste Schrift steht noch mehrfach auf Ich (Rad-Zentrum und Name des gewählten Elements) und auf Aktivitäten (Datum im Kreis und Titel des Erlebnisses), am Desktop auch auf Weg und Ankommen. Freigegeben war nur der Schritt am Seitentitel.
- Die Skripte der Bausteine zeichnen SVG noch mit festen Farben (Beziehungsraum, Umfeld, Zeichen, Tagesbogen, Resonanzrad, 38 Stellen). `tools/token-check.js` prüft nur das CSS.
- Die Szenen in `assets/motion.js` haben eigene Zeiten und Kurven. Sie sind Erzählung, nicht Bedienung. Einzelne Skripte nennen Kurven noch beim Schlüsselwort (`app.js` des Atlas, `components/zeichen/zeichen.js`).
- Zweimal Esc kurz hintereinander schliesst ein Sheet ohne Übergang, das macht der Browser. Der Fokus kehrt trotzdem zurück.
- Ausserhalb des Fensters ruhen Lichtlauf und Atemtakt nur, wenn `assets/motion.js` geladen ist. Ohne das Skript laufen sie dort weiter.
- Im Beziehungsraum rücken die Kreise über eine eigene Näherung zusammen, dort gibt es keine Kurve zum Tauschen.
- Die Zusage im Sheet (Dabei, Vielleicht, Nicht dabei) ist eine Auswahl mit Status darunter und hat die Zustände des Buttons nicht.
- Wörter am Button ohne Freigabe im Glossar: «Einen Moment» und «Erledigt» als Vorgabe, in den Screens «Wird gesendet», «Gesendet», «Speichert», «Gespeichert», «Wird behalten», «Behalten», «Wird übernommen», «Übernommen».

## Fliesstext (4.11)

Der Entwurf zeigt, was ELANUM nach dem Ankommen als Erstes sagt: ein persönlicher Text in grosser Schrift, die Kernaussagen unterstrichen, am Satzende runde Zeichen für Astrologie, Numerologie und Human Design, beim Antippen eine Karte „Woher kommt diese Aussage?“. Das Prinzip trägt: Lesen bleibt ruhig, und wer wissen will, woher ein Satz kommt, findet es genau dort, wo der Satz steht. Übernommen sind Aufbau, Texte, Reihenfolge und die Bedienung (Karte unten, Esc, Fokus zurück, Name im Fenster gehalten).

Übersetzt in den Atlas:

- **Schrift:** Yrsa statt Iowan, Albert Sans statt Avenir (seit 6.0 alles Albert Sans). Der gelesene Text steht in der Stufe Titel (32 bis 48 px) mit ruhiger Zeilenhöhe 1,36, der Name im Muster in der Stufe Display. Kleine Versalien mit Sperrung (0,72 bis 0,78 rem) gibt es nicht: Kicker, Legende und Hinweis stehen in 15 px, normal geschrieben.
- **Farbe:** Der Entwurf gibt jeder Quelle eine eigene Farbe (Violett, Blau, Rosé). Im Atlas sind Astrologie, Numerologie und Human Design Elemente desselben Bereichs Sterne & Ursprung und tragen alle dessen Violett. Unterschieden wird über das Icon des Elements aus dem Resonanzrad. Eine Aussage aus einem Element von Ich & Orientierung oder Beziehung & Verbindung trägt Koralle oder Petrol. Kein Rauschen im Grund, die Fläche bleibt Canvas.
- **Aussage:** Unterstrich in der Bereichsfarbe mit 42 % Deckkraft, damit sie nie wie ein Link aussieht (der ist Ink mit 1 px). Geöffnet bekommt die Aussage den Hauch ihres Bereichs als Grund und den vollen Unterstrich.
- **Quelle:** Ring 1,6 px in der Bereichsfarbe, Grund im Hauch, Icon mit 1,6 px. Sichtbar 0,86 em, Trefferfläche 44 px statt der knapp 30 px im Entwurf. Hover und Fokus zeigen den Glührand und den Namen in 15 px auf Papier. Das letzte Wort bleibt mit den Quellen in einer Zeile.
- **Quellenkarte:** ein echtes `<dialog>`, damit Fokus, Esc und Hintergrund von selbst stimmen. Auf dem Telefon von unten wie ein Sheet, ab 600 px schwebend über dem unteren Rand, so bleibt der Text darüber lesbar. Die Karte zeigt zusätzlich den Satz selbst, und bei zwei Quellen eine Auswahl. „Mehr dazu“ heisst „Mehr über Astrologie“ und erscheint nur mit Ziel. Liegt die Aussage hinter der Karte, rollt die Seite sie darüber.
- **Linien:** Der Entwurf trennt Kopf, Text und Schluss mit Haarlinien. Im Atlas trennt Raum.
- **Zwei Stufen:** Stimme (Stufe Titel, seit 6.0 Albert Sans leicht) für den Moment, in dem ELANUM zu dir spricht, leise (Albert Sans, Stufe Text) in Karten. Auf Heute ersetzt der leise Fliesstext die Chips „Mond in den Fischen“ und „Persönlicher Tag 7“ unter dem Tagestext: Die Herkunft steht jetzt beim Satz, den sie betrifft.

Abgleich mit der App: soulresonance.ch hat dasselbe Prinzip schon als Muster M1 „Herkunft je Satz“ (`AbsatzMitHerkunft.svelte`). Gleich sind Zeichen am Satzende als Knopf, Markierung des Satzes beim Antippen, Esc und Fokus zurück. Anders sind drei Dinge, die vor dem Nachzug in der App zu entscheiden sind: (1) Im Fliesstext ist die Kernaussage auch in Ruhe leise unterstrichen, in M1 erst beim Antippen. (2) Die Herleitung steht hier in der Quellenkarte, in M1 als Aufklapper unter dem Absatz. (3) Die Farben folgen hier den Bereichen des Rads, in M1 hat jedes System eine eigene Quellenfarbe.

### Offene Freigaben (Fliesstext)

Diese Namen stehen im Baustein, aber noch nicht im Glossar: Fliesstext, Aussage, Quelle, Quellenkarte. Das Glossar ist unverändert, bis sie freigegeben sind.

## In der App (4.10)

> Teilweise überholt durch 6.0: Glührand, Schleier der Hauptfläche, glühendes Stück im kleinen Rad und Kartenfarben sind weg. Aufbau, Navigation und Breiten gelten weiter. Es gilt „Warmer Sand (6.0)“.

### Grundlage

Die heutige App (Repository `maindnow/soulresonance.ch`, Stand 14.10.2026) hat drei streng getrennte Bereiche mit eigener Leiste: Soul Kosmos (Jetzt, Ich, Umfeld, Mein Weg), Resonanzen (Entdecken, Likes, Chats, Mein Profil) und Gemeinsam erleben (Aktivitäten, Meine Aktivitäten, Events), jeweils mit „Menü“ am Ende. Gewechselt wird bewusst über „Bereich wechseln“. Ab 1024 px ersetzt eine Seitenleiste von 240 px Kopf und Leiste. Die Fläche ist dunkel mit Glas, die Säulen tragen Cyan, Magenta und Purple, Passung im Dating steht als Prozent-Score, Labels stehen in Versalien unter 15 px.

4.9 übernimmt die Struktur und übersetzt sie in ELANUM: dieselben Kosmen mit eigenen Zielen, dieselbe Grenze von 1024 px, dieselbe Regel für Gesten. Fläche, Farbe, Schrift und Sprache kommen aus dem Atlas.

| Thema | Heute in der App | In ELANUM |
|---|---|---|
| Namen der Bereiche | Soul Kosmos, Resonanzen, Gemeinsam erleben | Resonanzkosmos, Datingkosmos, Erlebniskosmos |
| Ziele im Resonanzkosmos | Jetzt, Ich, Umfeld, Mein Weg | Heute, Ich, Umfeld, Weg |
| Fläche | dunkel, Glas | warmes Relief, Licht von links oben, ein dunkler Hauptmoment pro Screen |
| Farbe der Elemente | Cyan, Magenta, Purple je Säule | Violett, Koralle, Petrol je Bereich |
| Passung im Dating | Score in Prozent | Beobachtungen in Worten, an Elementen festgemacht, dazu der Beziehungsraum |
| Schrift | Versalien unter 15 px | Yrsa und Albert Sans, nichts unter 15 px |
| Tablet | Leiste unten bis 1023 px | Schiene ab 600 px |
| Bleibt | | Seitenleiste ab 1024 px, getrennte Kosmen mit Menü, jede Geste mit Knopf, kein Online-Status, keine Zähler |

### Navigation: drei Formen, dieselben Ziele

- **Bis 599 px Leiste unten** in der Daumenzone, höchstens fünf Ziele, das letzte ist „Menü“ (Kosmos wechseln, Wissen, Konto, Hilfe, Abmelden). Namen in echten 15 px, gemessen: „Entdecken“ 73 px, „Aktivitäten“ 75 px. Die Spalten sind mindestens so breit wie ihr Inhalt, darum passen fünf Ziele ab 340 px; unter 360 px rückt die Leiste zusammen, die Schrift bleibt 15 px.
- **600 bis 1023 px Schiene** links, Icon über dem Namen.
- **Ab 1024 px Seitenleiste** mit Namen, gegliedert nach Kosmos, darunter „Kosmos wechseln“ mit dem Satz jedes Kosmos aus dem Glossar.
- Ziele: Resonanzkosmos Heute, Ich, Umfeld, Weg · Datingkosmos Entdecken, Likes, Chats, Profil · Erlebniskosmos Aktivitäten, Events, Meine.
- Neues steht als Punkt, nie als Zahl.

### Führung und Feinheit

Rückmeldung nach dem ersten Stand (14.10.2026): Das Zeichen darf nicht Ink sein, alles wirkte fade, es braucht mehr Führung und mehr Feinfühligkeit. Daraus:

- **Zeichen in Spektrum** in Navigation, Kopf, Favicon und im Atlas. Ink bleibt für Einfarbiges. Seit dem Zusammenführen mit 4.9 bewegt es sich mit dem Baustein Zeichen: in Navigation und Kopf der App sanft und dauernd im Lichtlauf, beim ersten Start (Ankommen) einmal im Zeichenaufbau. Die Form steht.
- **Ein Moment pro Screen:** die Hauptfläche `.app-hero`. Heute: der Satz des Tages mit Tagesbogen. Weg: das aktuelle Kapitel. Entdecken: der Beziehungsraum mit dem Menschen der Ansicht. Aktivitäten: das eine Erlebnis der Woche. Ankommen: die Frage des Schritts.
- **Ein nächster Schritt:** Heute führt direkt unter dem Tag zum nächsten offenen Element, mit kleinem Resonanzrad und einer primären Handlung.
- **Tagesbogen:** Der Tag als offener Kreis, die Öffnung unten ist die Nacht. Bis „jetzt“ führt die Verbindung im Markenspektrum (wie die Spur der Tageslinie bis „jetzt“), danach bleibt der Bogen gestrichelt offen. Stationen sind Knoten, „jetzt“ ist ein Ring, der im Atemtakt glüht. Der Kreis steht seit 4.12 still.
- **Wo du bist, glüht:** Der aktive Ort in der Navigation trägt den Glührand. Seit 4.12 steht der Rand, und der Ort atmet nur, wenn der Screen keinen eigenen Ort im Atemtakt hat. Beim Wechsel gleitet er zum neuen Ziel (View Transitions zwischen Seiten), Navigation und Kopf bleiben stehen, der Inhalt steigt weich auf.
- **Licht von links oben** auch auf der Grundfläche: eine warme Aufhellung oben links, ein Hauch Schatten unten rechts.
- **Drücken gibt nach:** Karten, Zeilen und Ziele der Leiste geben beim Tippen kurz nach (90 ms).
- **Resonanz ist Verbindung:** Die Nachricht „Ihr möchtet euch beide kennenlernen“ im Chat trägt den Rand im Markenspektrum, neue Nachrichten einen Punkt im Spektrum.

Das Markenspektrum bleibt bei Zeichen, Verbindung und Glührand. Es wird nie Fläche.

### Weiches Licht

Zweite Rückmeldung (14.10.2026): Die Auswahl über der Vorschau entsprach nicht dem Atlas, und gesamthaft soll es weich sein, aber zum Nutzen animieren, Freude und Neugier wecken. Einschätzung: Die Marke lebt im Zeichen (Spektrum, Tiefe, Bewegung), in der App kam davon zu wenig an. Viel Beige, gleich schwere Flächen, und die dunklen Flächen gaben Führung, aber Schwere statt Weichheit. Vor allem antwortete fast nichts auf Berührung. Daraus:

- **Licht statt Schwere:** Die Hauptfläche ist hell und trägt den Schleier der Fläche ihres Bereichs (`data-area`), darunter ein Glühen in Tief. Ohne Bereich ein warmer, neutraler Schleier. Dunkel ist nur noch das Dazwischen, `.app-hero--dark` für den Beziehungsraum, wie im Atlas.
- **Farbe mit Bedeutung:** Karten tragen die Farbe des Bereichs, aus dem ihr Inhalt kommt (`.app-card--tint`): „Diese Woche“ Violett (Sterne), „Umfeld“ Petrol (Beziehung), der nächste Schritt Koralle (Persönlichkeit). Im kleinen Rad hebt sich das Stück ab, das wartet, und glüht (`mini({ focus })`).
- **Bewegung, die antwortet:** Beim Öffnen steigt der Inhalt auf, der Tagesbogen zeichnet sich bis jetzt, jetzt blüht auf, das kleine Rad baut sich Stück für Stück auf. Rein in CSS, nur mit erlaubter Bewegung (`.app-in`), die Endwerte stehen in den Elementen.
- **Neugier:** „Eine Frage für heute“ zum Umdrehen (`.app-flip`), vorne die Frage aus einem Element, hinten ein Anstoss.
- **Resonanz als Moment:** Nach „Kennenlernen“ steht „Jetzt ist Noah dran.“ Möchten beide, rücken zwei Kreise zusammen und die Verbindung entsteht. Ohne Konfetti.
- **Vorschau:** Die Screens stehen in einer Segmentleiste wie überall im Atlas, die Kosmen trennt nur Abstand. Darunter steht, wo man ist, rechts die Ansicht. Die Rahmen stehen unten bündig. Wer im Telefon tippt, nimmt den Desktop mit.

### Screens

- **Heute:** Begrüssung, dunkler Tag mit Satz, Herkunft (Element-Chips) und Tagesbogen, nächster Schritt, Tageslinie, Notiz auf Papier. Begleitspalte: Diese Woche, Umfeld.
- **Ich:** das Resonanzrad als Baustein, darunter «So bist du» (6.2) und der Weg bis jetzt.
- **Umfeld** (6.2): du in der Mitte, darum ein Fächer je Gruppe oder Mensch, verlinkt zur Seite «Zu zweit».
- **Weg:** das aktuelle Kapitel zuerst, dann Zeitstufe (Monat, Jahr, Leben) und die Spur, daneben ein gespeicherter Gedanke auf Papier.
- **Entdecken** (6.0, Stand der App): ein Mensch je Ansicht, ohne Tagesgrenze. Drei Stationen: „Ihr zwei“, „Zum Anhören“ und „Aus dem Leben“, seit 6.2 mit dem Fächer, der über allen drei stehen bleibt. Blättern mit Pfeil, Pfeiltaste oder Wischen. Handlungen „Weiter“ und „Kennenlernen“ in der Daumenzone, nach „Weiter“ holt „Noah zurückholen“ den letzten zurück. Bilder sehen beide erst, wenn beide Ja gesagt haben.
- **Chats:** Liste und Verlauf, ab 1024 px nebeneinander. Auf dem Telefon ersetzt der Kopf des Verlaufs (Zurück, Person, eure Fächer) Kopf und Leiste. Gesprächsideen, solange es still ist, in einer Zeile zum Wischen.
- **Aktivitäten** (6.0, Stand der App): ein hervorgehobenes Erlebnis, darunter Karten mit Datum als Kreis, Gruppengrösse 2 bis 8 und fester Termin. Das Team prüft jede Aktivität. Das Sheet fragt „Möchtest du mitkommen?“ mit „Anfrage senden“, die Teilnehmenden sieht man erst nach der Zusage.
- **Ankommen** (6.0, Stand der App): eine Frage je Bildschirm, ohne Navigation. Geburtsdatum, drei Sätze, E-Mail und Code, sechs Fragen, Willkommen mit drei Schritten. Jeder Bildschirm hat eine eigene Adresse (`ankommen.html#ort`), Zurück im Browser geht.

Alle Ziele ohne eigene Vorschau (Likes, Events, Meine, Wissen, Konto, Hilfe) zeigen einen ruhigen Platzhalter mit derselben Navigation.

### Recherche

Übernommen wird, was beim Wählen hilft; was zum Weitermachen belohnt, bleibt draussen.

- **Hinge:** endliche Auswahl am Tag, Like auf eine bestimmte Antwort statt auf den ganzen Menschen → im Atlas bis 5.4 „Resonanz zeigen“ auf eine Frage, seit 6.0 wie in der App „Kennenlernen“.
- **Once, The League:** ein Mensch auf einmal statt eines Rasters → Entdecken zeigt einen Menschen je Ansicht.
- **Co-Star, The Pattern:** Text zuerst, ruhige Typografie, Beziehung als Perspektive, nicht als Urteil. Kritik an Co-Star: abstrakte Icons ohne Namen verwirren → Icons tragen immer Namen.
- **Headspace, Stoic:** ein Satz pro Tag, Morgen und Abend als Rhythmus, langsame Übergänge → Heute mit Tagesbogen und Tageslinie.
- **Timeleft, Luma, Partiful:** wer dabei ist, sichtbar vor der Zusage, Antwort in natürlicher Reihenfolge, Ort am Vortag.
- **Material 3 (adaptive Navigation), Apple (Tab-Leiste zu Seitenleiste, Liquid Glass):** Leiste, Schiene und Seitenleiste mit denselben Zielen. Sheets mit Griff, Schliessen-Knopf, Esc und Fokus zurück (WCAG 2.2: jede Geste mit Alternative, Ziele ab 44 px).
- **Mobile zuerst 2026:** Container Queries statt nur Fensterbreiten, Safe Areas und dynamische Höhe (`dvh`), View Transitions zwischen Seiten.

### Offene Freigaben

Diese Namen stehen in der App, aber noch nicht im Glossar: die Ziele Entdecken, Likes, Chats, Profil, Aktivitäten, Events, Meine und Menü (aus der heutigen App übernommen), dazu App-Rahmen, Leiste, Schiene, Seitenleiste, Sheet, Hauptfläche, Tagesbogen, „Eine Frage für heute“ und „Resonanz zeigen“. Das Glossar ist unverändert, bis sie freigegeben sind.

## Benennung

Verbindlich ist das **Glossar**: eine Quelle in `assets/glossar.js`, sichtbar im Atlas (Kapitel Glossar, mit Suche) und als `GLOSSAR.md`, erzeugt mit `node tools/glossar-md.js`. Begriffe gelten in Produkt, Texten, Gestaltung und Code genau in dieser Schreibweise. Änderungen nur mit Freigabe und einer neuen Atlas-Version.

Kurz: ELANUM hat drei **Kosmen**. Der **Resonanzkosmos** ist der Einstieg: Resonanz in dir, in deiner Partnerschaft und in deinem Umfeld. Daneben stehen gleichwertig der **Datingkosmos** mit „Finde die eine Resonanz“ und der **Erlebniskosmos** mit „Resoniere mit anderen“. Im Zentrum steht das **Resonanzrad** mit neun **Elementen** in drei **Bereichen**. Rad, Umfeld, Beziehungsraum und Weg sind **Bausteine**. Das Symbol heisst **ELANUM-Zeichen**. Ältere Arbeitsnamen (Soul Resonance, Soul Kosmos, Dating Kosmos, Event Kosmos, Dating-Plattform, Zu dir, Zueinander und Miteinander als Namen, Klangrad, Klangsignatur, Felder) werden nicht mehr verwendet.

## Richtung

Offene Flächen, klare Kreise, bewusst gesetzte Öffnungen und kurze Verbindungen. Abstand gliedert, Linien trennen nur Kapitel. Der dunkle Beziehungsraum ist das einzige dunkle Kapitel. Die Form des Zeichens bleibt unverändert und unbewegt; Licht und Farbe dürfen sich darin bewegen.

## Typografie: fünf Stufen

In einer App ist die meiste Schrift klein, schnell und bedienbar: Buttons, Listen, Werte, Beschriftungen. Albert Sans trägt sie. Grosse x-Höhe und Tabellenziffern halten sie ab 15 px klar lesbar. Seit 6.0 trägt dieselbe Familie auch die Titel, gross und im leichten Schnitt (300). Betont wird über Grösse, Gewicht oder Farbe, nie kursiv. Genau ein Wort je Überschrift steht in der Logofarbe, erst ab 28 px.

| Stufe | Schrift | Telefon / Desktop | Einsatz |
|---|---|---|---|
| Display | Albert Sans 300 | 40 / 92 px | H1, eine grosse Aussage |
| Titel | Albert Sans 300 | 34 / 56 px | Kapitel, Seitentitel der App, Namen |
| Überschrift | Albert Sans 600 | 20 / 21 px | Unterabschnitte, Karten, Werte |
| Text | Albert Sans 400 | 17 / 18 px | Fliesstext |
| Label | Albert Sans 500, betont 600 | 15 px | Beschriftung, Tabs, Buttons. Das Minimum. |

Grosse leichte Schrift steht enger: `--tracking-display` −0,038 em, `--tracking-title` −0,03 em.

Sekundärtext ist `#3D5055` (6,9:1 auf Sand). Im Rad werden Ringschrift und Icons auf echte 15 bzw. 30 px umgerechnet, egal wie gross das Rad gezeigt wird.

## Farbe: vier Rollen

**Neutral:** Canvas `#F5E7CD` (der Sand), Papier `#F8ECD5`, Licht `#FFFAEE`, Ink `#16363B`, Sekundärtext `#3D5055`.

**Bereiche des Resonanzrads:** Jeder Bereich hat vier Töne: Tief für Schrift und Zeichen, Sand für die Elemente im Rad, eine Fläche für Balken und Kästchen und den Hauch hinter Text.

| Bereich | Tief · Schrift | Sand · Rad | Fläche | Hauch |
|---|---|---|---|---|
| Sterne & Ursprung · Violett | `#59479A` | `#9681E2` | `#BCAADA` | `#E8DAE2` |
| Ich & Orientierung · Koralle | `#8E3931` | `#E98A7B` | `#EEAF9C` | `#F6D8C6` |
| Beziehung & Verbindung · Petrol | `#006868` | `#54AEAD` | `#94C5BA` | `#DAE2CF` |

**Du und andere im Fächer:** zwei Verläufe in vier Stufen, Werte und Kontraste oben unter „Fächer (6.2)“. Sie stehen nur im Fächer.

**Vier Töne einer Verbindung (werden vom Fächer abgelöst):** Vertrautheit `#A65176`, Freiraum `#E3BE7B`, Anregung `#7F9A5D`, Ergänzung `#5082C4`. Sie färben im Umfeld Rand, Feld und Punkt, nie Schrift. Keiner kommt im Resonanzrad vor, damit eine Farbe nur eine Bedeutung hat.

Offene Elemente bleiben Sand (`--offen`).

**Ein Zustand, ein Zeichen.** Im Resonanzrad heisst Farbe ausgefüllt: Alle ausgefüllten Elemente eines Bereichs liegen in demselben farbigen Sand. Offen heisst Sand mit einer punktierten Linie. Früher trug jedes Element eine eigene Nuance (Stufe 1 bis 3) und zusätzlich eine geschlossene oder geöffnete Kontur. Helligkeit las sich dabei als Menge: Bindungsstil (Stufe 1) wirkte „voller“ als Werte (Stufe 3), obwohl beide gleich ausgefüllt waren. Deshalb gibt es keine Nuancen mehr, die Elemente eines Bereichs unterscheiden sich über Icon und Name.

Violett, Koralle und Petrol wurden gegen andere Trios getestet, auch für Farbsehschwächen. Merkbar sind sie über ihre Bedeutung: Violett für Herkunft und Tiefe, Koralle für Wärme und das Selbst, Petrol für Verbindung und die Nähe zum Ink.

Regeln: Weisse Schrift nur auf Tief. Tief als Schriftfarbe auf Sand (mindestens 5,4:1) und Hauch (mindestens 4,8:1). Ink auf der Fläche mindestens 6:1. Ein dünner Bogen aussen am Rad trägt je Bereich die Farbe, dahinter steht der Name im tiefen Ton. Die frühere Feldpalette aus 4.4 (Blue, Orchid, Pink, Amber, Moss, Teal in Gruppen A–C) ist ersetzt.

**Auswahl:** violetter Sand `#D3C3F2`, Schrift darauf `#1F1A4A` (9,9:1).

**Markenspektrum** Violet → Blue → Orchid → Rose → Pink: für das Zeichen und die Verbindung zwischen zwei Menschen. Keine Fläche, keine Kategorie. Einzige Ausnahme ist der Fächer (6.2): Seine Töne sind aus Blue, Violet, Rose und Pink abgeleitet und heissen dort «du» und «andere».

**Logofarbe:** ein dunklerer Verlauf für genau ein Wort je Überschrift, ab 28 px. Auf Sand 4,0 bis 6,1:1.

**Verläufe als Liste** (auch im Atlas kopierbar, Werte in `tokens.css`):

- Markenspektrum: `#6756D9, #4D7FE8, #9466DF, #D85BA9, #F0719A`
- Verbindung: `#6756D9, #D85BA9`
- Fächer, du: `#CDE8FF, #88C3FF, #4D7FE8, #6756D9`
- Fächer, andere: `#FFDCE6, #FDA7BF, #D7488F, #BD307D`
- Logofarbe: `#4A3FC4, #7A3FC4 38%, #B8357F 74%, #C4473A`
- Logofarbe auf Ink: `#B7A6FF, #E19BF0 42%, #FF9FB8 74%, #FFB58E`
- Sterne & Ursprung, tief bis Hauch: `#59479A, #9681E2, #BCAADA, #E8DAE2`
- Ich & Orientierung, tief bis Hauch: `#8E3931, #E98A7B, #EEAF9C, #F6D8C6`
- Beziehung & Verbindung, tief bis Hauch: `#006868, #54AEAD, #94C5BA, #DAE2CF`

**Status:** Info `#245C9F`, Hinweis `#7A4C00`, Fehler `#A32326`, Erfolg `#266A39`, je mit eigener Hauchfläche, die als farbiger Sand in einer flachen Mulde liegt. Text auf der Fläche hat mindestens 5:1. Jeder Status hat ein gefülltes Zeichen im Kreis und ein Label. Weil Koralle-Tief nahe am Fehler-Rot liegt, unterscheidet die Form: Status hat immer Zeichen und Label, Bereiche nie. Der 4-px-Balken am linken Rand ist seit 5.3.1 weg (Chris Beyeler, 27.11.2026: keine einseitigen Balken, an keiner Stelle). Die Fläche trägt rundum den Radius der Zeile (`--radius-button`), wie `.note`.

## Material

Alles ist Sand, das Licht kommt von links oben. Flächen wachsen mit einem weichen Hang aus dem Grund, Eingaben und Umschalter liegen in einer Mulde, der Knopf ragt am höchsten heraus. Die fünf Höhen, die Sandwellen und die Körnung stehen oben in „Warmer Sand (6.0)“. Radien: Control 12 px, Button 16 px, Fläche 28 px. Der Hang trägt nie allein eine Funktion; Auswahl hat immer auch Text, Fokus oder ein Zeichen.

**Zeigen und Wählen:** Beim Zeigen wird eine Fläche heller, sie hebt sich nicht und nichts wandert. Gewähltes liegt in violettem Sand und trägt kräftigere Schrift. Den Fokus zeigt der Fokusring in Violett (3 px). Links bekommen beim Zeigen eine kräftigere Unterstreichung, der Griff des Schiebereglers einen Ring. Der frühere Glührand ist seit 6.0 weg, der Klassenname `.glow-edge` bleibt.

Buttons blitzen nicht: Hover hellt über eine eigene Ebene auf, statt den Hintergrund zu tauschen. In 4.4 tauschte die Hover-Regel den Verlauf gegen eine Fläche, die von transparent einblendete; dazwischen schien die helle Fläche durch.

## Das ELANUM-Zeichen: Kreiskonstruktion im Goldenen Schnitt

Das ELANUM-Zeichen ist vollständig aus Kreisen gebaut, alle Radien stammen aus einer Reihe im Goldenen Schnitt. Die bisherigen Innenkonturen waren freie Bézier-Kurven: Innerhalb eines Bogens schwankte der Radius (z. B. 289 → 249 → 342), an den Übergängen sprang er (z. B. 245 → 289). Die Tangenten schlossen an, die Krümmung nicht. Dadurch wirkten die Rundungen unruhig. Die Kurvenkorrektur aus 4.4 hat nur Kontrollpunkte verschoben und konnte das nicht beheben.

Konstruktionsregeln:

- Jede Kontur ist eine Kette aus Kreisbögen. Zwei aufeinanderfolgende Bögen berühren sich tangential: Ihre Mittelpunkte liegen mit dem Übergangspunkt auf einer Geraden. Gemessener Knick an allen Übergängen: 0°.
- Radien: Stufen der Reihe R · φ^(−k/4); vier Stufen ergeben genau den Goldenen Schnitt. Verwendet: k = 11, 10, 9, 8, 7, 6, 5, 4, 3, 0, −2.
- Rahmen: Aussenkreis R 460,54 und Kreisöffnung r₀ = Stufe 11 = 122,62.
- Die beiden feinen Linien sind wie Schriftzüge gebaut. Eine Mittellinie aus Kreisbögen trägt die Form, ihre Radien ändern sich stetig. Der Linienkörper ist konzentrisch zur Mittellinie und überall gleich stark (obere Linie 6, untere 5 Einheiten). An den Enden ersetzen je zwei sich berührende Spitzenkreise den Körper, die Stärke nimmt gleichmässig von 0 auf den vollen Wert zu und am Ende wieder ab.
- Berührpunkte: E (obere Linie an der Öffnung), S (untere Linie an der Öffnung), T (obere Linie und Kerbe) und W (Spitze der unteren Linie). In T berühren sich vier Kreise in derselben Tangente. Die Kerbe ist eine Mondsichel zweier Kreise, die sich in T berühren.
- Die Farbkanten des Spektrums laufen auf Konstruktionskreisen. Das Farbnetz (Verläufe, Masken, Farben) ist unverändert aus der Kurvenkorrektur übernommen, nur die Clip-Pfade sind ersetzt.
- Abweichung zur Kurvenkorrektur: 22,2 Einheiten im 960er-Raster. Die obere Linie liegt weiter aussen, die Kerbe öffnet sich weiter. Das ist gewollt: Die alten Kurven hatten selbst Dellen, die Konstruktion übernimmt sie nicht.

`tools/build_logo_circles.py` (nur Python-Standardbibliothek) erzeugt `ELANUM-System-Ink-Harmonic.svg`, `ELANUM-Master-Spektrum-Harmonic.svg` und das Blueprint `ELANUM-Konstruktion-Harmonic.svg`. Es prüft dabei die Knicke und die Abweichung. Mit `--masks` gibt es die Relief-Maske für `app.js` aus. Die Originale und die Kurvenkorrektur bleiben als Referenz im Repository, der Atlas verlinkt sie nicht mehr.

Die Zeichen-Karte im Atlas zeigt nur dieses Zeichen: Spektrum, Ink, Invers, Relief und Blueprint. „Relief“ nutzt die Ink-Silhouette als eingebettete Maske.

### Bewegung des Zeichens (4.9)

Die Form bewegt sich nie: kein Skalieren, Drehen oder Verformen. Unter jeder Bewegung liegt die unveränderte Datei `ELANUM-Master-Spektrum-Harmonic.svg`, am Ende steht immer genau sie. Das Farbnetz hat 697 Verläufe. Es wird nur einmal gezeichnet und nie animiert. Bewegt werden Deckkraft und Drehung eigener, leichter Ebenen (`components/zeichen/`); das rechnet die Grafikkarte.

- **Zeichenaufbau**, einmal, knapp 3 s: Aussenkreis mit Kerbe und Öffnung zeichnen sich als feine Linie (1,4 px) im Markenspektrum, weich beschleunigt und gebremst. Ab 1,1 s blendet die Farbe in 1,4 s sanft ein, danach verschwindet die Linie. Keine Hilfskreise, keine Mittellinien. Die Kontur schreibt `tools/build_logo_circles.py` in die Zeile `var K` von `zeichen.js`.
- **Lichtlauf**, dauernd: ein weicher, weisser Glanz, auf die Silhouette zugeschnitten, kreist um die Mitte des Aussenkreises, 24 s pro Umlauf, Überblendung „screen“ mit 60 % Deckkraft. Die Maske steht still, nur der Glanz dreht sich als eigene HTML-Ebene.

Ohne Skript, bei reduzierter Bewegung und in der Pause steht das ruhende Zeichen. Tab beendet einen laufenden Zeichenaufbau.

Im Atlas: Der Einstieg baut das Zeichen auf. Das Kapitel Zeichen zeigt beide Bewegungen gross, in 64 und 40 px und in der Marke mit 30 px. Im Kapitel Farbe steht das Zeichen im Lichtlauf neben dem Markenspektrum.

Entscheid (14.10.2026): Chris gibt die Bewegung frei. „Es darf sich auch in Klein bewegen, aber sanft dauernd oder einmal intensiv im Aufbau.“ Der Satz „Das Zeichen bewegt sich nie“ heisst jetzt „Seine Form bewegt sich nie, nur Licht und Farbe bewegen sich darin“.

Nach der ersten Durchsicht (14.10.2026):

- Der Farbatem ist verworfen. Er legte eine farbverschobene Kopie des Spektrums im Atemtakt darüber; das Ergebnis war unbrauchbar.
- Der Zeichenaufbau zeigte zuerst die ganze Konstruktion: alle Kreise wie im Blueprint, Mittellinien und Farbkanten in Ink, dann ein harter Kreis, der das Spektrum aus der Öffnung freilegte. Das war zu technisch. Jetzt bleiben nur Aussenkontur und Öffnung, und die Farbe blendet weich ein.
- Der Lichtlauf stockte. Gemessen in Chrome auf der ganzen Atlas-Seite mit Retina-Auflösung: Der erste Zeichenaufbau zeichnete das Farbnetz bei jedem Bild neu, 2,3 s Rechenarbeit in 3,2 s, und bremste damit alles andere. Jetzt sind es 0,09 s, weil Linie und Farbe auf eigenen Ebenen liegen und nur die Deckkraft wechselt; das Bild hat dafür dauerhaft eine eigene Ebene. Die Drehung des Glanzes lief schon vorher ohne Neuzeichnen. Sie läuft jetzt aber als eigene HTML-Ebene statt innerhalb einer SVG, denn Safari beschleunigt Drehungen in SVG-Elementen nicht. Die frühere Angabe „60 Bilder pro Sekunde“ beruhte auf einer Messung, die das Neuzeichnen nicht erfasst. Sie war deshalb falsch.

### Entscheid (12.10.2026)

Zwei Fassungen standen zur Wahl: der Goldene Schnitt und eine Konstruktion aus sechs Grundkreisen mit fünf krümmungsstetigen Brücken (`-Geometrisch`, aus dem ELANUM-Geometrie-Paket, PR #9). Nach einem direkten Vergleich in Spektrum, Ink, Kleingrössen und Blueprint fiel der Entscheid auf den Goldenen Schnitt. Die Fassung „Sechs Grundkreise“ bleibt als geprüfte Alternative mit `tools/build_logo_geometrie.py` und `assets/*-Geometrisch.*` im Repository, sie wird nicht verwendet. Die frühere Variante „Nah am Original“ (`-Circles`) ist nicht mehr gültig.

## Frühere Stufe: Kurvenkorrektur (4.4)

Die Dateien ohne Suffix sind die unveränderten Quellen. `-Curves.svg` bezeichnet eine separate Kurvenkorrektur. Aussensilhouette, Kreisöffnung, Kreisradien, Ankerpunkte, Pfadanzahl und Linienanordnung bleiben erhalten. Angepasst wurden nur Bézier-Kontrollpunkte an den vorhandenen Innenkurven, damit benachbarte Tangenten sauber anschliessen. Die bewusste Abzweigung an der Logo-Öffnung bleibt unverändert. Gemeinsame Grenzen der Farbebenen verwenden identische Kontrollpunkte.

Die separate SVG-Konturüberlagerung stellt Original und Korrektur gegenüber. Seit 4.5 ersetzt die Kreiskonstruktion im Goldenen Schnitt die Kurvenkorrektur im Atlas; die Dateien bleiben als Referenz im Repository. Invers ist die identische Ink-Datei in Weiss, kein weiteres geometrisches Logo.

Geometrischer Vergleich: 5 Pfade beim Spektrum, 2 bei Ink — jeweils gleich viele wie im Original. Alle Anker und Bogenparameter sind identisch. Die grösste abgetastete Abweichung der Innenkurven beträgt 5,33 Einheiten im 960er-Koordinatenraum, entsprechend etwa 0,36 Pixel bei einer 64-Pixel-Darstellung. Es handelt sich bewusst um eine minimale Korrektur, nicht um eine neue Kreis- oder Spiralform.

## Bausteine

Im Zentrum steht das Resonanzrad mit neun Elementen: den Grundlagen, aus denen Resonanz entsteht. Alle Bausteine liegen unter `components/` und laufen als eigene Seite sowie eingebettet im Atlas, mit demselben Code. Sie sind klassische Skripte mit einer `mount()`-Funktion, weil Chrome ES-Module unter `file://` nicht lädt.

**Resonanzrad** (`components/resonanzrad/`), wiederhergestellt aus dem persönlichen Rad (Repo-Stand `8995945`) und überarbeitet:
- Geometrie unverändert verbindlich: exakter Kreis, neun Stücke à 40°, drei Bereiche à 120°, ein gemeinsamer Mittelpunkt.
- Farbe heisst ausgefüllt: Ein ausgefülltes Stück trägt die Fläche seines Bereichs, alle drei Elemente eines Bereichs gleich. Ein offenes Stück bleibt Sand mit einer punktierten Linie. In der Liste steht „+ Ausfüllen“; ein Tipp darauf wählt das Element und öffnet sein Blatt mit „Jetzt ausfüllen“.
- Im Rad steht je Stück nur das Zeichen, aussen der Name des Bereichs. Name, Ergebnis und Handlung stehen in der Zeile unter dem Rad (am Computer daneben) und in der Liste. Die Liste ist die Tastaturbedienung, jede Zeile ist ein Knopf. Die Beschriftung im Stück ab 500 px Raddurchmesser (bis 5.4) entfällt.
- Der Ring zeigt die drei Bereiche gleich stark und hebt nichts hervor. Icons, Konturen und Auswahlbogen sind Ink.
- Seit 4.11.1 steht das Rad still: Ein Tipp wählt das Stück an seinem Platz, nichts dreht und nichts lässt sich ziehen. Seit 4.13 hat der Baustein den Aufbau der App (dort live seit dem 15.11.2026): Beim Öffnen ist nichts gewählt. Rad und Pfeile wählen nur. Unter dem Rad steht das gewählte Element mit den Pfeilen neben dem Namen, dem eigenen Wort in der Stufe Titel, einem Satz und «Lesen» oder «Ausfüllen». «Lesen» und die Liste öffnen das Detail als Blatt (`dialog`, Telefon von unten, ab 600 px in der Mitte). Im Blatt stehen Name klein, Wort gross, Fachzeile, Kernsatz und Text. Am Telefon steht das Element ohne Rahmen, und das Rad richtet sich nach der Höhe des Fensters (`--rad-rest`), damit «Lesen» ohne Scrollen sichtbar ist. Die Liste trägt kein Farbfeld und keine Legende mehr, das Zeichen in der Bereichsfarbe genügt. Die Regeln der früheren Form (`.rad__nav`, `.rad__current`, `.rad__swatch`, `.rad__legend`, `.rad__result`) bleiben im Stylesheet gültig.

**Fächer** (`components/faecher/`), neu in 6.2: acht Eigenschaften als schwingende Saite um das Resonanzrad, ein Fächer je Mensch. Masse, Farben und Regeln oben unter „Fächer (6.2)“. Der Baustein zeichnet nur, die Rechnung gehört auf den Server der App.

**Umfeld** (`components/umfeld/`), wird vom Fächer abgelöst. Neu in 6.0 nach dem Stand der App (`umfeldWolke.js`, gelesen am 27.12.2026). Anlass: Chris am 27.12.2026, «die Übersicht entspricht nicht der aktuellen Übersicht».
- Du stehst in der Mitte. Die Richtung ist die Art (Partnerschaft oben, dann im Uhrzeigersinn Familie, Arbeit, Freundschaft, Innerer Weg).
- Wer zusammengehört, liegt in derselben Form aus Sand. Ein Wort je Art steht aussen daran.
- Der farbige Rand um einen Menschen zeigt eure Mischung aus vier Tönen: Vertrautheit, Freiraum, Anregung und Ergänzung. Er ersetzt die fünf Ringe der Resonanz (Entscheid von Chris und Tris, 27.12.2026, [PR 216 der App](https://github.com/maindnow/elanum/pull/216)). Der stärkste Ton liegt oben in der Mitte, die übrigen folgen im Uhrzeigersinn, die Übergänge sind in OKLab gemischt. Gestrichelt heisst: Es fehlen noch Antworten. Ein grauer gestrichelter Kreis heisst: noch keine Rechnung möglich.
- Zwei Ansichten: «Gruppen» ist das Bild mit den Formen. «Mischung» legt alle Menschen in ein Feld aus farbigem Sand zwischen den vier Tönen, je näher bei einer Ecke, desto mehr davon. Die Schilder weichen einander aus und bleiben auf ihrer Seite der Mitte.
- Die Legende nennt die vier Töne als Knöpfe. Ein Druck hebt einen Ton hervor, wer ihn nicht im Rand trägt, tritt zurück.
- Das Panel zeigt «Eure Mischung»: Titel, je Ton ein Satz und ein Rat. Texte und Rechenregel stammen aus der App, der Baustein rechnet nichts.
- Zuerst ist niemand gewählt. Ein Tipp öffnet das Panel, am Telefon rollt es ins Bild, ab 54rem steht es daneben. «Alle» schliesst es. Steht nur ein Mensch in der Gruppe, ist er gleich offen (wie in der App, Chris 24.12.2026).
- Am Telefon wählt der Filter «Alle» oder eine Art. Zwei Knöpfe vergrössern das Bild.
- Tippflächen messen 44 × 44 px, das Bild wird dafür nie schmaler als nötig (`--umfeld-min`).
- Entfallen: Bögen um die Gruppen, Nähe als Abstand zur Mitte, der Lesebereich zum Ziehen.

**Beziehungsraum** (`components/beziehungsraum/`), neue Darstellung vom 15.11.2026 (Entwurf, PR 24). Der Baustein wird in der App ohne Regler gezeigt, darum muss das Bild allein lesbar sein. Jeder Wert hat ein eigenes Zeichen:
- SVG-Raum 720 × 400, Mitte y = 170. Die Person ist ein Kreis mit Radius 50, immer gleich gross.
- **Nähe** ist der Abstand der zwei Personenkreise: Lücke 190 bei «weit» bis 10 bei «sehr nah» (190 − 1,8 × Nähe). Sie überlappen nie.
- **Freiraum** ist die helle Fläche um jede Person, Radius 62 bis 98. Auf Sand läuft sie weich aus. In der Mitte endet der eigene Platz dort, wo der des anderen beginnt.
- **Resonanz** ist das Feld um beide: seit 6.0 fünf Ringe im Abstand 104, 118, 132, 146 und 160 um beide Personen, wie in der App. Null bis fünf tragen Farbe, der Rest bleibt fein und ohne Farbe.
- Die drei Werte als Wort (`.relationship-scale`) stehen seit 6.0 nur noch mit `data-skala="an"` unter dem Bild. Der Vorlesetext des Bilds nennt die drei Stufen immer.
- Im Kreis steht die Initiale. Namen sind HTML-Text unter den Personen. Stehen zwei Menschen sehr nah, rücken die Namen so weit auseinander, dass sie sich nicht berühren. Werte sind Gestaltungsparameter, keine Messung.
- Es atmet nur der Freiraum (5 %), das Feld wird im Atem leicht kräftiger.
- Verworfen: die frühere Form mit zwei grossen Kreisen (Radius 128), Verbindungslinie und Öffnung unten. Bei grosser Nähe war die Resonanz nicht lesbar, die Öffnung sagte nichts über Freiraum, und es fehlte jede Referenz für Minimum und Maximum. Ebenfalls verworfen: Wortreihen mit allen Stufen, Messlinien, Beschriftung im Bild, Freiraum als Grösse des Personenkreises.
- Seit 4.11.2 wird der Seitentitel der Bausteinseiten (`.page-intro h1`) unter 400 px Fensterbreite mit dem Fenster kleiner (13vw, bei 320 px sind das 41,6 px). Vorher war «Beziehungsraum» in 52 px 325 px breit, Platz waren 272 px.

- Die fünf Arten sind die der App (`partner`, `family`, `friend`, `spiritual`, `work`), mit ihren Wörtern: Partnerschaft, Familie, Freundschaft, Innerer Weg, Arbeit (Entscheid Chris, 16.11.2026). Eine erste Fassung hatte vier eigene Wörter (Partner, Familie, Freunde, Arbeit). Der Baustein nimmt jede Liste an (`opts.kinds`).

- Zwei Spalten (Bild neben Karte) gelten, sobald der Baustein selbst 61rem breit ist. Zuerst waren es 52rem: Dann war die Bildspalte aber unter 520 px breit und zeigte neben der Karte die Telefon-Ansicht (gemessen in der App bei 1280 px, 16.11.2026). Das Skript misst ihn und setzt `data-cols`. Vorher schaltete die Breite des Fensters (900 px): Im App-Rahmen mit Seitenleiste und bei 125 % Schrift wurde die Karte so schmal, dass der Name umbrach (gemessen bei 1024 px).

- Lange Namen im Kreis: der volle Name, wenn er passt, sonst der Vorname, sonst gekürzt mit Auslassung. Der volle Name steht in der Pfeilzeile und im Vorlesetext. Die Regel kommt aus der App; mit ihren Daten lief «Imaginärer Solo-Partner» aus dem Kreis (gemessen 16.11.2026, Entscheid Chris).

- `resonanzrad.css` trug seit 4.13 eine überzählige schliessende Klammer (Zeile 86). Browser übergehen sie, der Bau der App (postcss) bricht daran ab. In 5.0 entfernt; gefunden beim Einbinden in die App am 16.11.2026.

**Weg und Tageslinie** (`components/weg/`, Baustein `.track` in `base.css`): Stationen erledigt (heller Punkt in der Farbe), jetzt (Ring) und offen (kleiner Punkt). Die Linie ist seit 6.0 eine Rille: Bis „jetzt“ liegt violetter Sand darin, danach ist sie leer. Labels stehen in einer eigenen Spalte und kreuzen die Linie nie. Waagrecht ab 900 px, darunter senkrecht.

**Zeichen in Bewegung** (`components/zeichen/`): Zeichenaufbau und Lichtlauf, siehe oben beim ELANUM-Zeichen. Markup `<div class="zeichen" data-zeichen="aufbau | lichtlauf">` mit dem Spektrum als `<img>`; ohne Skript steht das Bild.

**Fliesstext** (`components/fliesstext/`): Aussage, Quelle und Quellenkarte, siehe oben unter Fliesstext. Markup `<mark class="fliesstext__aussage" data-quellen="…">` in einem `[data-fliesstext]`; ohne Skript bleibt ein ruhiger Text mit leise unterstrichenen Aussagen.

**Linien-System:** Kontur 1,6 px, Verbindung 2,8 px, Knoten 3,3 px Radius. **Icons:** 24er-Raster, 1,6 px, runde Enden, keine Füllung, Sprache aus Kreisen, Öffnungen und Verbindungen.

## Bewegung

Bewegung erklärt: Kreise rücken zusammen, das Rad baut sich Bereich für Bereich auf, eine Spur zeichnet sich bis zu dir. GSAP 3.15 mit ScrollTrigger, SplitText und DrawSVG liegt lokal unter `assets/vendor/gsap/`; nur `assets/motion.js` spricht damit. Die Ziele stehen als `data-anim` im Markup. Kein Smooth-Scroll; die beiden Scroll-gekoppelten Szenen nutzen `scrub: 1`.

| Moment | Was sich bewegt |
|---|---|
| Einstieg | Titelzeilen steigen maskiert auf (140 ms Versatz), Text und Link folgen, unter 1,5 s. Daneben baut sich das Zeichen auf, knapp 3 s. |
| Kapiteltitel | Zeilen steigen einmal auf, ab 85 % Fensterhöhe. |
| Blöcke und Gruppen | Einmal, 900 ms, 24 px, ab 88 %; Gruppen 120 ms Versatz, höchstens 0,48 s. |
| Beziehung | Kreise starten weit, Konturen zeichnen sich, dann rücken sie auf „nah“, die Verbindung entsteht. Die Regler laufen mit und zeigen, was sie bedeuten. Wer einen Regler anfasst, übernimmt sofort. |
| Resonanzrad | Das einzige festgehaltene Kapitel (ab 900 px): Zentrum, drei Bereiche nacheinander, Stücke, Füllung der ausgefüllten Elemente, Konturen. Daneben erklären vier Schritte, was geschieht. Schmaler läuft dieselbe Folge einmal ohne Festhalten. |
| Farbe | Jede Rampe wächst von Tief nach Hauch. |
| Umfeld | Zuerst Ich, dann die Formen, dann die Menschen mit ihrem Rand. Alles nur über die Deckkraft, bis 2,6 s. |
| Weg und Tageslinie | Die Spur wächst, Stationen erscheinen beim Erreichen. Auf der Element-Seite an den Scroll gekoppelt. |
| Status | Das Zeichen erscheint beim Wechsel kurz und weich. |
| Knopf | Sinkt in 0,2 s ein, wird leicht bedeckt und kommt in 0,95 s wieder hoch (`--motion-sink`). |
| Bedienung | 200 ms (`--motion-ui`), Drücken 90 ms (`--motion-press`), ohne Blitz. |
| Schliessen | Sheet und Quellenkarte laufen denselben Weg zurück, in zwei Dritteln der Zeit. |
| Antwort | Der Button zeigt «läuft» und «bestätigt» am Ort der Handlung. |
| Zeichen | Zeichenaufbau einmal, sobald das Zeichen zu sehen ist. Lichtlauf dauernd, wo er gesetzt ist. Die Form steht. |
| Immer | Nur die Atmung: 3,4 s Raum geben, 4,4 s zur Ruhe, höchstens 7,5 % Radius. Im Zeichen dazu der Lichtlauf, wo gesetzt. |

Alle Auftritte setzen ihre Endwerte ausdrücklich, und der Versteck-Guard wird vor dem Anlegen gelöst; vorher sprangen manche Blöcke am Ende schlagartig auf. Das festgehaltene Kapitel wird zuerst angelegt, damit alle Auftritte dahinter zur richtigen Stelle auslösen, und jeder einmalige Auftritt gilt bis zum Seitenende, damit auch schnelles Scrollen oder ein Sprung über die Navigation ihn auslöst. Ohne Festhalten (Telefon) baut sich nur das Rad auf, Lesebereich und Liste sind sofort da.

Kein Auftritt versteckt Inhalte. Ohne JavaScript und bei reduzierter Bewegung ist alles sofort sichtbar, spätestens nach 5 s auch dann, wenn GSAP nicht lädt. Was beim Laden schon im Bild ist, erscheint ohne Auftritt. Versteckt wird nur über die Deckkraft, damit alles per Tab erreichbar bleibt. Tastatur, Fokus auf etwas noch Unsichtbarem und die globale Pause beenden alle Auftritte und lösen das festgehaltene Kapitel. Titel werden erst nach dem Laden der Schriften gesplittet, Screenreader lesen den ganzen Satz.

## Interaktion und Bedienbarkeit

- Alles läuft lokal, ohne Backend und ohne externe Anfragen. Unter `file://` lädt `assets/boot.js` eingebettete Schriften.
- Farbwerte und Tokens sind kopierbar; der Tokenblock liest die Werte live aus `tokens.css`.
- Tabs, Rad-Liste und Umfeld (Kreise und Karte) sind per Tastatur bedienbar und für assistive Technik ausgezeichnet.
- 44-px-Ziele, sichtbarer Fokus, bewegungsreduzierte Darstellung.
- Die Prüfcheckliste ist eine Arbeitshilfe und keine automatische Freigabe.
