# ELANUM Glossar 6.3

<!-- Automatisch erzeugt aus assets/glossar.js mit `node tools/glossar-md.js`. Nicht von Hand bearbeiten. -->

Diese Begriffe sind verbindlich. Sie gelten in Produkt, Texten, Gestaltung und Code, genau in dieser Schreibweise, inklusive Gross- und Kleinschreibung und „&“. Neue Begriffe oder Änderungen nur mit Freigabe und einer neuen Atlas-Version.

> Mit ELANUM findest du zu dir, zueinander und miteinander. Resonanz zeigt den Weg.

## Marke

| Begriff | Bedeutung | Im Code |
|---|---|---|
| **ELANUM** | Die Marke. Immer in Versalien. |  |
| **ELANUM-Zeichen** | Das runde, farbige Symbol der Marke, vollständig aus Kreisbögen konstruiert, alle Radien im Goldenen Schnitt. Darstellungen: Spektrum, Ink, Invers, Relief, Blueprint. Seine Form bewegt sich nie, nur Licht und Farbe bewegen sich darin: im Zeichenaufbau und im Lichtlauf. | `assets/ELANUM-*-Harmonic.svg · components/zeichen` |
| **Kreiskonstruktion** | Bauweise des ELANUM-Zeichens: jede Kontur ein Kreisbogen, alle Radien aus der Reihe R·φ^(−k/4) (Goldener Schnitt), Übergänge ohne Knick. | `tools/build_logo_circles.py` |
| **Blueprint** | Darstellung des ELANUM-Zeichens mit allen Konstruktionskreisen, Mittelpunkten und Berührpunkten. | `assets/ELANUM-Konstruktion-Harmonic.svg` |
| **Zeichenaufbau** | Bewegung des ELANUM-Zeichens, einmal: Aussenkreis und Öffnung zeichnen sich als feine Linie im Markenspektrum, dann füllt sich das Zeichen sanft mit Farbe. Knapp 3 s, danach steht das Zeichen. | `data-zeichen="aufbau"` |
| **Lichtlauf** | Bewegung des ELANUM-Zeichens, sanft und dauernd: Ein weicher Glanz wandert im Kreis durch das Zeichen, 24 s pro Umlauf. | `data-zeichen="lichtlauf"` |
| **Sandbild** | Bewegter Sand mit dem ELANUM-Zeichen. Das Zeichen steigt aus dem Sand auf. | `components/sandbild` |
| **Resonanz** | Es schwingt zu dir, zu deinem Partner oder deinem Umfeld. |  |

## Kosmen

Die drei Räume von ELANUM. Der Resonanzkosmos ist der Einstieg, Datingkosmos und Erlebniskosmos stehen gleichwertig daneben.

| Begriff | Bedeutung | Im Code |
|---|---|---|
| **Kosmos** | Einer der drei Räume von ELANUM, jeder mit einem eigenen Satz. Mehrzahl: Kosmen. Der Name immer in einem Wort, wie Resonanzrad. |  |
| **Resonanzkosmos** | Resonanz in dir, in deiner Partnerschaft und in deinem Umfeld. Der Einstieg in ELANUM. | `Resonanzrad · Heute · Weg · Umfeld · Beziehungsraum` |
| **Datingkosmos** | Finde die eine Resonanz. Hier geht es nur ums Dating. |  |
| **Erlebniskosmos** | Resoniere mit anderen. Events, unabhängig vom Dating. |  |

## Resonanzrad

| Begriff | Bedeutung | Im Code |
|---|---|---|
| **Resonanzrad** | Das Zentrum von ELANUM. Es beschreibt einen Menschen in neun Elementen. Immer ein Wort. | `components/resonanzrad · ElanumResonanzrad` |
| **Ich** | Die Mitte des Resonanzrads. Das Rad beschreibt nur dich, nie andere. |  |
| **Element** | Einer der neun Teile des Resonanzrads: eine Grundlage, aus der Resonanz entsteht. Mehrzahl: Elemente. | `items[].id` |
| **Bereich** | Eine der drei Gruppen im Resonanzrad mit je drei Elementen und einer eigenen Farbe. | `sterne · ich · bezug` |
| **Sterne & Ursprung** | Bereich in Violett: Astrologie, Numerologie, Human Design. Alle drei gehen von deiner Geburt aus. | `sterne` |
| **Ich & Orientierung** | Bereich in Koralle: Lebensrichtung, Persönlichkeit, Werte. | `ich` |
| **Beziehung & Verbindung** | Bereich in Petrol: Vertrauen, Zuneigung, Konfliktstil. | `bezug` |
| **Ergebnis** | Was ein ausgefülltes Element über dich sagt, zum Beispiel „Jungfrau“ oder „Sicher“. |  |
| **ausgefüllt · offen** | Zustand eines Elements. Ausgefüllt: Fläche in der Farbe seines Bereichs. Offen: grau, gestrichelt umrandet, mit einem Plus zum Ausfüllen. | `done · --offen` |

## Bausteine

Gestaltete Darstellungen mit eigener Seite und gleichem Code im Atlas.

| Begriff | Bedeutung | Im Code |
|---|---|---|
| **Baustein** | Eine gestaltete Darstellung wie Resonanzrad, Umfeld oder Weg. | `components/` |
| **Heute** | Dein Tag. Zeigt die Tageslinie. Gehört zum Resonanzkosmos. |  |
| **Tageslinie** | Momente eines Tages als Stationen, ohne Feed. | `.track` |
| **Weg** | Deine Entwicklung als Stationen bis jetzt, danach eine Unterbrechung. | `components/weg` |
| **Station** | Ein Punkt auf Weg oder Tageslinie: erledigt (gefüllt), jetzt (Ring), offen (Kontur mit Öffnung). | `data-state="done · now · open"` |
| **Fächer** | Das Bild eines Menschen: acht Eigenschaften als schwingende Saite um das Resonanzrad. Zu zweit liegen zwei Fächer aufeinander. Eng heisst ähnlich, weit heisst verschieden. | `components/faecher` |
| **Eigenschaft** | Eine von acht Stellen im Fächer: Nähe, Mitgefühl, Austausch, Neugier, Tatkraft, Richtung, Beständigkeit und Gelassenheit. Sie entsteht aus mehreren Elementen des Resonanzrads. Kein Ende ist besser. | `ElanumFaecher.eigenschaften` |
| **Umfeld** | Du in der Mitte, darum die Menschen in deinem Leben, jeder mit seinem Fächer. Zuerst siehst du die Gruppen, dann höchstens sechs Menschen von A bis Z. | `components/app/umfeld.html` |
| **Art** | Wie ein Mensch zu dir steht: Partnerschaft, Familie, Freundschaft, Innerer Weg oder Arbeit. Im Umfeld ist jede Art eine Gruppe. | `kind` |
| **Beziehungsraum** | Zwei Menschen: der Abstand zwischen ihnen, der Platz um jeden und das Feld um beide. | `components/beziehungsraum` |
| **Feld** | Die Linien im Spektrum um zwei Menschen im Beziehungsraum. Null bis fünf zeigen die Resonanz. |  |
| **Nähe · Resonanz · Freiraum** | Die drei Werte einer Beziehung: Abstand der zwei Kreise, Feld um beide, Platz um jeden. Gestaltungswerte, keine Messung. | `proximity · resonance · openness` |
| **Atmung** | Der gemeinsame Bewegungstakt im Beziehungsraum: 3,4 s Raum geben, 4,4 s zur Ruhe kommen. Es atmet der Freiraum. |  |

## Farbe und Material

| Begriff | Bedeutung | Im Code |
|---|---|---|
| **Canvas · Papier · Ink** | Grundfläche, warme Fläche für Persönliches, Schriftfarbe. | `--canvas · --paper · --ink` |
| **Bereichsfarbe** | Die Farbe eines Bereichs in drei Stufen: Tief (Schrift), Fläche (ausgefüllte Elemente, eine Farbe für alle drei Elemente des Bereichs), Hauch (Ring, Flächen hinter Text). | `--sterne-tief · --sterne-flaeche · --sterne-hauch` |
| **Markenspektrum** | Violett bis Pink. Nur für das ELANUM-Zeichen, die Verbindung und den Glührand. Der Fächer nimmt daraus eigene Töne für dich und andere. | `--spectrum-stops` |
| **Glührand** | Rand im Markenspektrum, der bei Hover, Fokus und Auswahl im Kreis wandert, dazu ein weiches Glühen. | `.glow-edge · --edge-stops` |
| **Status** | Info, Hinweis, Fehler, Erfolg. Immer mit Zeichen, Balken und Text, nie nur Farbe. | `data-role` |
| **Relief** | Licht von links oben. Bedienbares ist angehoben, Eingaben sind vertieft. | `--raised · --pressed` |

## Nicht mehr verwenden

| Alt | Stattdessen |
|---|---|
| ~~Soul Resonance~~ | **ELANUM** |
| ~~Soul Kosmos~~ | **Resonanzkosmos** |
| ~~Dating Kosmos, Dating-Plattform~~ | **Datingkosmos** |
| ~~Event Kosmos~~ | **Erlebniskosmos** |
| ~~Zu dir, Zueinander, Miteinander (als Name)~~ | **Resonanzkosmos, Datingkosmos, Erlebniskosmos** |
| ~~Phase, Phasen (für die drei Räume)~~ | **Kosmos, Kosmen** |
| ~~Klangrad, persönliches Rad~~ | **Resonanzrad** |
| ~~Klangsignatur, Logo-Signatur~~ | **ELANUM-Zeichen** |
| ~~Kurvenkorrektur (als aktuelles Zeichen)~~ | **Kreiskonstruktion** |
| ~~Sechs Grundkreise, Nah am Original (als aktuelles Zeichen)~~ | **ELANUM-Zeichen** |
| ~~Eigenklang, Klang~~ | **Resonanz** |
| ~~Grundtöne~~ | **Sterne & Ursprung** |
| ~~Felder, Stücke~~ | **Elemente** |
| ~~Kategorie, Gruppe A–C~~ | **Bereich** |
| ~~Bindungsstil~~ | **Vertrauen** |
| ~~Nähe & Zuneigung (als Element)~~ | **Zuneigung** |
| ~~Netz, Blume, Saite (für das Bild eines Menschen)~~ | **Fächer** |
