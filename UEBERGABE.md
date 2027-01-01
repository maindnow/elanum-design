# Übergabe: ELANUM Gestaltungsatlas

Stand 30. Dezember 2026. Auf `main` steht **Atlas 6.1** (Paket `@elanum/design` 6.1.0, [PR #36](https://github.com/maindnow/elanum-design/pull/36)), der Tag `v6.1.0` ist gesetzt. Der Entwurfs-PR «Fächer» bringt 6.2. Was die App dafür braucht, steht in «Atlas 6.2 in die App holen». Auf GitHub fehlen die Tags `v4.11.0`, `v4.11.1` und `v4.13.0`, der Push aus der Claude-Session wurde mit HTTP 403 abgelehnt. Mergen macht Chris (`CLAUDE.md`, «Mergen»). Diese Datei fasst alles zusammen, was es zum Weiterarbeiten braucht, auch Entscheide, die bisher nur in Gesprächen mit Claude standen.

**Nachtrag 21. November 2026:** Atlas 5.0 ist auf `main`, der Tag `v5.0.0` steht, die App zeigt in soulresonance.ch PR #81 darauf. Der Entwurfs-PR «Resonanzrad, zweite Runde» bringt **Atlas 5.1** (Paket 5.1.0): Kernsatz am Telefon, «Mehr lesen», zugeklappte Liste, Blatt in zwei Stufen, kleinere Mitte, Tablet hochkant. Nach dem Merge der Tag `v5.1.0`. Offen dazu: `DESIGN-NOTES.md`, „Offen nach 5.1“.

**Nachtrag 21. November 2026, abends:** Der Entwurfs-PR «Heute, Für deinen Tag» bringt **5.1.1** (Patch): der App-Screen Heute folgt der Überarbeitung in soulresonance.ch (Stimme allein in der Hauptfläche, Chips bleiben, Hinweis «Deutung», Karte «Für deinen Tag», «Heute aus deiner Woche» in der Wochenkarte). Nach dem Merge der Tag `v5.1.1`. Offen dazu: `DESIGN-NOTES.md`, „Offen nach 5.1.1“.

**Nachtrag 23. November 2026:** Der Entwurfs-PR «Profil eines Elements» bringt **Atlas 5.2** (Paket 5.2.0, Minor): der neunte App-Screen «Astrologie» und die lange Lesefläche in `app.css` (Kapitel, Eintrag, Aufklapper, Tabelle). Anlass ist der Entscheid des Founders der App vom 23.11.2026 zu soulresonance.ch PR #92 («A, A, A»): Aussage vor Tabelle, Einträge zugeklappt, kein Zeichen je Satz auf den Profilen von Astrologie, Human Design und Numerologie. Nach dem Merge der Tag `v5.2.0`. Offen dazu: `DESIGN-NOTES.md`, „Offen nach 5.2“.

**Nachtrag 24. November 2026:** PR #28 ist auf `main`, der Tag `v5.2.0` steht. Der Entwurfs-PR «Wortlaut Astrologie» bringt **5.2.1** (Patch): Der Screen trägt die Sätze, die Chris am 24.11.2026 gewählt hat, und die Entscheide des Founders der App zu F1 bis F5 (Kopf «Ganzer Text», Hinweis am Rad, Merken im `localStorage`). Massstab von Chris für diese Texte: breite Zielgruppe, praxisnah und greifbar, nicht esoterisch. Nach dem Merge der Tag `v5.2.1`. Alle Sätze: `DESIGN-NOTES.md`, „Wortlaut (5.2.1)“.

**Nachtrag 27. November 2026:** Der Entwurfs-PR «Statusform ohne Balken» bringt **5.3.1** (Patch): `.status` in `base.css` verliert den 4-px-Balken am linken Rand und die ungleichen Radien, die Fläche trägt rundum `--radius-button`. Zeichen im Kreis, Label und Hauchfläche der Rolle bleiben und tragen die Bedeutung. Entscheid Chris Beyeler, 27.11.2026: keine einseitigen Balken, an keiner Stelle. Im Paket war `.status` die einzige Stelle (gemessen mit `grep` über alle CSS-Dateien). Die App zieht in soulresonance.ch PR 128 nach und hebt dort den Entscheid vom 12.11.2026 auf, der den Balken als Ausnahme erlaubte.

**Nachtrag 4. Dezember 2026:** Der Tag `v5.3.1` steht. PR #32 «Lücken der App als Tokens» ist gemergt und bringt **5.4.0** (Minor, nur neue Tokens): `--gemeinsam` (L1, L2), `--button-fill`, `--button-fill-hover`, `--button-shadow`, `--button-shadow-pressed` (L11), `--segmented-inset`, `--radius-segmented` (L62), `--type-metric` (L63), `--mono-font` (L68), `--label-color` (L75). Anlass: Entscheid Chris Beyeler 04.12.2026, Punkt 6A («Lücken ins Design-Repo»). Dazu die Abbildung der App-Namen auf die Paket-Namen. Im selben PR zwei Muster in `base.css`, deren Form Chris am 04.12.2026 entschieden hat: `.segmented--wischbar` mit `assets/segmented.js` für Reiter mit mehr als vier Zielen (L62, App-Frage 249 a vom 19.10.2026) und die Kennzahl-Kachel `.kennzahl` im Raster `.kennzahlen` (L63, Antwort «A A»: Etikett, Zahl, Satz; alle Kacheln gleich, die wichtigste zuerst; nur Portal und Verwaltung). Tag `v5.4.0` auf den Merge `72e8aec` noch offen. Alles in `DESIGN-NOTES.md`, „Lücken der App als Tokens (5.4)“.

**Nachtrag 27. Dezember 2026:** [PR #34](https://github.com/maindnow/elanum-design/pull/34) «Warmer Sand» ist gemergt und bringt **Atlas 6.0** (Paket 6.0.0, Major). Grundlage ist das Brandbook, das Chris Beyeler an diesem Tag in allen 13 Kapiteln angenommen hat. Die Regeln stehen in `MARKE.md`, die Umsetzung, die Tokens und die offenen Entscheide in `DESIGN-NOTES.md`, „Warmer Sand (6.0)“. Das Glossar ist unverändert, zehn Einträge passen nicht mehr ganz und brauchen eine Freigabe von Chris. Umfeld, Entdecken, Ankommen und Aktivitäten folgen dem Stand von `tris` vom 27.12.2026. Chris hat alle Screens am selben Tag am Bild beurteilt und angenommen. Der Tag `v6.0.0` steht. Zwei Fragen zur App hat Chris am selben Tag beantwortet: Das Resonanzrad bleibt beim Ziehen stehen, und die Karte in Entdecken ist Sand. Was die App braucht, steht unten in «Atlas 6.0 in die App holen».

**Nachtrag 28. Dezember 2026:** Der Entwurfs-PR «Brandbook im Atlas» bringt **Atlas 6.1** (Paket 6.1.0, Minor). Das Brandbook steht jetzt im Atlas, die Kapitel in zwei Teilen «Marke» und «System», neu sind «Anwendungen» und «Regeln». Das Resonanzrad füllt am Telefon wieder die Breite, Tageskreis und Beziehungsraum werden so gross, wie es der Knopf darunter erlaubt. Anlass war ein Bild von Chris vom Pixel 10 XL mit einem Rad von halber Breite. Neu im Paket sind die Optionen `zeichen` und `namen` von `ElanumResonanzrad.mini`. Nach dem Merge der Tag `v6.1.0`. Einzelheiten in `DESIGN-NOTES.md`, „Brandbook und grosse Kreise (6.1)“.

**Nachtrag 30. Dezember 2026:** Der Entwurfs-PR «Fächer» bringt **Atlas 6.2** (Paket 6.2.0, Minor). Jeder Mensch hat ein Bild aus acht Eigenschaften um das Resonanzrad, an jedem Ort gleich. Auftrag Chris Beyeler, 30.12.2026: «Bau alles ins elanum-design ein.» Neu sind der Baustein `components/faecher/`, acht Farb-Tokens und die Screens «So bist du», «Zu zweit» und «Dating-Profil». Umfeld, Ich, Entdecken und Chats folgen. Der alte Baustein Umfeld mit den vier Tönen bleibt im Paket, bis Tris zustimmt. Einzelheiten in `DESIGN-NOTES.md`, „Fächer (6.2)“, die Rechenregeln im [Konzept in PR 225 der App](https://github.com/maindnow/elanum/blob/claude/relaxed-cerf-zqm7mm/.planning/bausteine/faecher-2026-12-30/KONZEPT.md). Nach dem Merge der Tag `v6.2.0`.

**Nachtrag 1. Januar 2027:** [PR #39](https://github.com/maindnow/elanum-design/pull/39) «Sandbild» bringt **Atlas 6.3** (Paket 6.3.0, Minor): die Animationen aus dem Hintergrund für Handy und Mac als Baustein `components/sandbild/`, Eine Kugel aus Sand steigt auf, der Sand rieselt ab und gibt das leicht gewölbte Zeichen frei. Entscheide und offene Punkte in `DESIGN-NOTES.md`, „Sandbild (6.3)“. Für die App: `kern.js` und `sandbild.js` laden, auf Ankommen `data-sandbild="zeichen" data-lauf="dauernd"`, beim Verlassen `destroy()`. Nach dem Merge der Tag `v6.3.0`.

## In zwei Minuten

- **Was:** der interaktive Gestaltungsatlas der App ELANUM (Stil warmer Sand). Er ist die einzige Designquelle der App: Tokens, Bausteine, Zeichen, Glossar und zwölf App-Screens.
- **Wo:** dieses Repository `github.com/maindnow/elanum-design`. Die App liegt in `maindnow/soulresonance.ch` und bindet den Atlas als Paket über einen Tag ein (siehe README, „In der App verwenden“).
- **Ohne Build:** reines HTML, CSS und JavaScript. Zum Ansehen genügt `python3 tools/serve.py` im Repo-Ordner, dann http://127.0.0.1:4173.
- **Verbindlich:** die Begriffe im Glossar (`assets/glossar.js`, daraus `GLOSSAR.md`) und die Werte in `tokens.css`. Begründungen stehen in `DESIGN-NOTES.md`, Arbeitsregeln in `CLAUDE.md`.

## Weitermachen

**Mit Claude Code:** das Repository in einer neuen Session öffnen oder klonen. `CLAUDE.md` wird automatisch gelesen und verweist hierher. Am Anfang schreiben: „Lies UEBERGABE.md und mach dort weiter.“

**Lokal ansehen (Mac, zsh):** diesen Block ins Terminal kopieren. Er klont das Repo nach `~/elanum-design`, falls es fehlt, beendet einen alten Server, setzt den Ordner genau auf den Stand von `main` und öffnet den Atlas. Beenden mit Ctrl+C.

```bash
cd ~
[ -d elanum-design ] || git clone https://github.com/maindnow/elanum-design.git
cd ~/elanum-design
git merge --abort 2>/dev/null
lsof -ti:4173 | xargs kill -9 2>/dev/null
git fetch origin
git reset --hard
git checkout -B main origin/main
git log --oneline -1
(sleep 1 && open http://127.0.0.1:4173) & python3 tools/serve.py
```

## Offen

1. **Tags setzen (offen):** `v4.11.0` auf `2f6776f` (PR #18), `v4.11.1` auf `b2e2114` (PR #21), `v4.13.0` auf `ab6a914` (PR #22 «Feinschliff»). Die Tags sind geprüft: die `package.json` an diesen Commits trägt die passende Version. Setzen mit der Vorlage in `CLAUDE.md` oder per `git tag` und `git push origin <tag>`. Die Claude-Session bekam beim Push HTTP 403. Danach die App auf den neuesten Tag anheben (Abschnitt „In der App“).
1b. **Reife 4.13, offene Entscheide:** Abstände der Bausteine ins 4er-Raster (170 Stellen), Lesespalte 62ch oder 56ch, Karte «Wo es schwingt» hell wie in der App (L36), Sheet am Computer in der Mitte wie in der App (L52). Liste in `DESIGN-NOTES.md`, „Reife (4.13)“.
1a. **Feinschliff 4.12, offene Punkte:** grösste Schrift noch mehrfach auf Ich und Aktivitäten, feste Farben in den Skripten der Bausteine, Wörter am Button ohne Glossar-Freigabe. Liste in `DESIGN-NOTES.md`, „Feinschliff (4.12)“.
1. **Freigaben von Chris zu 5.0, noch offen:** der Wortlaut der Glossar-Einträge Umfeld, Art, Beziehungsraum, Feld, «Nähe · Resonanz · Freiraum» und Atmung (in `assets/glossar.js` eingetragen, «Verbindung» ist gestrichen); die neuen Masse in `DESIGN-NOTES.md`, Abschnitt Bausteine.
1. **Nähe in der App braucht einen eigenen Wert je Mensch.** Heute leitet die App die Nähe fest aus der Art ab (`NAEHE_JE_KATEGORIE` in `src/lib/components/elanum/umfeldGeometrie.js`: Partnerschaft 100, Familie 70, Freundschaft und Innerer Weg 40, Arbeit 10). Im Umfeld 5.0 sagt schon der Winkel die Art. Mit der festen Ableitung stünden alle Menschen einer Gruppe gleich weit weg, und der Abstand sagte nichts Eigenes mehr. Entscheid Chris und Tris: Woher kommt die Nähe (vom Menschen selbst gesetzt, oder aus der Rechnung)?
1. **Freiraum in der App:** Der Beziehungsraum zeigt ihn als helle Fläche um jede Person. Die App führt den Wert nicht und setzt den Startwert 34. Liefert sie auch künftig keinen, setzt sie `data-freiraum="aus"`.
2. **Glossar, Namen aus dem Fliesstext (4.11):** Fliesstext, Aussage, Quelle, Quellenkarte. Noch ohne Freigabe.
3. **Abgleich mit dem Muster M1 „Herkunft je Satz“ der App** (`src/lib/components/signatur/AbsatzMitHerkunft.svelte` in `maindnow/soulresonance.ch`, gelesen am 14.10.2026). Gleich sind das Zeichen am Satzende als Knopf, die Markierung beim Antippen, Esc und Fokus zurück. Anders sind drei Dinge:
   - Im Fliesstext ist die Aussage auch in Ruhe leise unterstrichen, in M1 erst beim Antippen.
   - Die Herleitung steht hier in der Quellenkarte, in M1 als Aufklapper unter dem Absatz.
   - Die Farben folgen hier den drei Bereichen des Resonanzrads, in M1 hat jedes System eine eigene Quellenfarbe.

   Empfehlung: den Fliesstext als Vorgabe nehmen. In der App entscheidet der Founder über Muster, eine neue Form geht ihm vorher als Frage mit Bild zu (`.planning/MUSTER-VERBINDLICH.md`).
4. **Wort „Resonanzraum“** im Text „Dein erstes Muster“: kein Glossarbegriff, liegt nah an „Beziehungsraum“. Steht so, wie Chris es geschrieben hat.
5. **Leitsatz nennt noch die alten Phasen:** „Mit ELANUM findest du zu dir, zueinander und miteinander. Resonanz zeigt den Weg.“ steht im Glossar, im Einstieg des Atlas und auf dem App-Screen Ankommen. Er blieb bewusst stehen, entschieden ist noch nichts. Vorschlag von Claude: „Mit ELANUM findest du Resonanz: in dir, in der Liebe und mit anderen.“
6. **Partner oder Partnerschaft:** Resonanz sagt „zu deinem Partner“ (so von Chris formuliert), der Resonanzkosmos „in deiner Partnerschaft“. Beides ist so freigegeben. „Partner“ schliesst Partnerinnen sprachlich aus. Bei Gelegenheit angleichen, falls gewünscht.
7. **Namen in der App noch ohne Freigabe im Glossar:** Entdecken, Likes, Chats, Profil, Aktivitäten, Events, Meine, Menü, dazu App-Rahmen, Leiste, Schiene, Seitenleiste, Sheet, Hauptfläche, Tagesbogen, „Eine Frage für heute“, „Resonanz zeigen“. Liste in `DESIGN-NOTES.md`, „Offene Freigaben“.
8. **Kapitel Haltung im Atlas:** Bei Datingkosmos und Erlebniskosmos steht unter „Darin“ noch „folgt“, obwohl es seit 4.10 die Screens Entdecken, Chats und Aktivitäten gibt. Beim nächsten Atlas-Stand nachführen.
9. **Alter Branch `codex/elanum-styleguide-2026-09-18`:** zwei Commits vom 18. September, älter als Stand 4.4 und durch alles Spätere ersetzt. Kann gelöscht werden. PR #20 (Übergabe: App-Seite) ist in PR #18 enthalten, alle anderen `claude/*`-Branches sind in `main`.
10. **Rosa als Token (Lücke L1/L2 der App):** Die App nutzt für „gemeinsam“ (Paar-Ansichten, Personenfarben) den Wert `#B5387F` (4,86:1 auf Papier). Das Paket hat dafür kein Token (gemessen am 4. November 2026: kein Treffer in `tokens.css`). Vorschlag: als Token ins Paket (Minor), danach in der App ersetzen. Entscheid Chris. **Stand 4. Dezember 2026:** als `--gemeinsam` im Entwurfs-PR 5.4.0 (Entscheid Chris 04.12.2026, Punkt 6A).

## In der App (`maindnow/soulresonance.ch`)

- **Stand:** Die App pinnt `github:maindnow/elanum-design#v4.10.0` (gemessen am 16. November 2026 auf `main`). ELANUM ist dort seit dem 20. Oktober 2026 live.
- **Zweig von Chris:** `chris-design` (seit 11. November 2026, vorher `chris`). Chris committet nie auf `main`, jede Änderung geht als Entwurfs-PR, das Release macht Tris. Anleitung `docs/INFO-CHRIS.md`, Abläufe `docs/RUNBOOK-LOKAL.md`, dein Stand `.planning/stand/chris.md`.
- **Design-Lücken:** `docs/elanum-migration.md` führt 75 Lücken L1 bis L75 zwischen App und Paket. Geschlossen werden sie hier im Paket, nie mit lokalen Werten in der App.
- **Neue Paketversion in die App holen:**
    1. Hier mergen und den Tag setzen (`CLAUDE.md`, „Versionen“).
    2. Im Hauptrepo auf `chris-design` die Zeile `@elanum/design` in `package.json` auf den neuen Tag ändern, dann `npm install`.
    3. `tests/design/elanum-theme.test.js` prüft den Tag, die Ladereihenfolge und dass jedes genannte Token im Paket existiert. Ein entferntes oder umbenanntes Token (Major) fällt dort auf.
    4. Entwurfs-PR mit den angepassten Seiten und Screenshots.
### Atlas 6.2 in die App holen (für Tris)

Zwei Schritte, die nichts miteinander zu tun haben müssen. Zuerst die neue Version, später der Fächer.

**Version anheben.** Sie ändert in der App nur Rad und Namen.

1. Tag in `package.json` auf `v6.2.0`, dann `npm install`.
2. Die Zeichen im Rad sitzen neu auf Radius 80 und sind 36 gross. Die App zeichnet das Rad selbst, darum dieselben Werte in `src/lib/components/elanum/resonanzrad.js` und in `ElanumResonanceWheel.kt` setzen. `elanum-resonanzrad-dom.test.js` und `ElanumRadTest` halten die alten Werte fest und ziehen mit.
3. `elanum-theme.test.js` laufen lassen. Er liest die Tokens selbst aus dem Paket, auch die acht neuen `--faecher-…`.
4. Zwei Elemente heissen neu «Vertrauen» und «Zuneigung». Die ids `attachment` und `closeness` bleiben, es ändern sich nur Texte, auch auf Englisch.
5. `app.css` setzt neu unter 900 px `scroll-padding-bottom` auf `html`. `V2Shell.svelte` hat dafür schon einen eigenen Wert. Einer von beiden genügt.
6. In `DESIGN.md` der App dieselbe Ausnahme bei der Farbregel eintragen: Das Markenspektrum färbt sonst keine Kategorie, im Fächer heissen seine Töne «du» und «andere».

**Fächer bauen.** Reihenfolge, Rechenregeln, neue Fragen und Schutzregeln stehen im [Konzept](https://github.com/maindnow/elanum/blob/claude/relaxed-cerf-zqm7mm/.planning/bausteine/faecher-2026-12-30/KONZEPT.md), Abschnitte 5 bis 12. Das Aussehen kommt aus `faecher.css` und `faecher.js`, den Seitenaufbau zeigt `components/app/menschen.js`.

### Atlas 6.1 in die App holen (für Tris)

Gemessen in einer Kopie der App am 28. Dezember 2026. Claude setzt die Schritte 2 bis 4 in [App-PR 224](https://github.com/maindnow/elanum/pull/224) um, Schritt 1 folgt dort, sobald der Tag `v6.1.0` steht. Vorher darf der App-PR nicht auf `tris`, das Rad würde mit dem alten Paket kleiner.

1. Tag in `package.json` auf `v6.1.0`, dann `npm install`.
2. `src/routes/profil/+page.svelte` und `src/routes/werkzeuge/umfeld/[id]/rad/+page.svelte`: `--rad-rest` unter 600 px entfernen, das Paket liest es dort nicht mehr.
3. `src/routes/heute/+page.svelte`: `--becken` auf die Breite des Bildschirms minus 24 px heben. Der Deckel von 22 rem machte den Tageskreis kleiner als im Atlas. `.heute-kreis` und `.rad-kleber` (`Resonanzrad.svelte`) brauchen `grid-template-columns: minmax(0, 1fr)`, sonst steht der Kreis am Telefon 8 px neben der Mitte.
4. `tests/signatur/rad-hoehe-computer.test.js` hält die alten Formeln fest und zieht mit.

### Atlas 6.0 in die App holen (erledigt am 27. Dezember 2026)

Gelesen im App-Repo am 27. Dezember 2026, damals pinnte die App `v5.4.0`.

1. Tag in `package.json` auf `v6.0.0`, dann `npm install`. Der Ordner `assets/sand/` muss mit ausgeliefert werden, `base.css` lädt ihn relativ.
2. `tests/design/elanum-theme.test.js` laufen lassen. Entfallen sind nur `--glow-rose`, `--glow-now` und `--glow-dot`, die App nennt sie nirgends. `--edge-stops`, `--under` und `--glow-line` bleiben bis 7.0 gültig.
3. Yrsa ersetzen: 43 Dateien in `src`, `static` und `app-kmp` nennen die Schrift direkt, auch E-Mails, Karten zum Teilen und Druck. Bis dahin lädt das Paket sie weiter.
4. Die Svelte-Bausteine der App (`Resonanzrad.svelte`, `Umfeld.svelte`, `Beziehungsraum.svelte`, `RadMini.svelte`) zeichnen selbst und sind nachzubauen. Vorlage sind die Skripte im Paket.
    - **Umfeld:** Es folgt dem Stand von `tris` am 27.12.2026 mit den vier Tönen ([PR 216](https://github.com/maindnow/elanum/pull/216)). Format der Mischung, Rand, Feld, Texte und Klick-Verhalten sind gleich. Neu sind der Hang (`hang()` in `umfeld.js`), die Sandwellen mit Maske, die Tippfläche von 44 px und das Feld als farbiger Sand in einer Mulde. Drei Dinge sind anders als in der App: Schilder halten 12 statt 8 px Abstand zum Rand des Felds, die Farbe liegt mit 66 % auf Sand, und das Element heisst wie überall «Nähe & Zuneigung». Nur die App hat das Vergrössern mit zwei Fingern, mit Ctrl und Mausrad und den Knopf «Ganzes Bild», das bleibt dort.
    - **Klassen im Umfeld:** Entfallen sind `.umfeld__arc`, `.umfeld__arcs`, `.umfeld__reader`, `.umfeld__ring`, `.umfeld__rings`, `.umfeld__platz` und die Farbklassen der Ringe. Neu sind `.mischung-rand`, `.umfeld__scheibe`, `.umfeld__kern`, `.umfeld__feld`, `.umfeld__sand`, `.umfeld__schild`, `.umfeld__toene` und `.umfeld__mischung`.
    - **Farben der Töne:** `--ton-vertrautheit`, `--ton-freiraum`, `--ton-anregung` und `--ton-ergaenzung` stehen jetzt in `tokens.css`. Die Kopie in `global.css` der App kann danach weg.
    - **Beziehungsraum:** fünf Ringe wie in der App, dazu Hang und Initialen. Die drei Werte als Wort erscheinen nur noch mit `data-skala="an"`.
    - **Resonanzrad:** zwei Bilder aus `assets/sand/` statt gezeichneter Stücke. Das Licht ist im Bild festgelegt, darum bleibt das Rad auch beim Ziehen stehen und nur die Auswahl wandert (Entscheid Chris, 27.12.2026).
    - **Entdecken:** Die Karte ist Sand. Die Färbung nach dem Rad der Person entfällt, weil eine Bereichsfarbe nie für einen Menschen steht (Entscheid Chris, 27.12.2026, hebt «Weg B» vom 26.11.2026 auf). Betroffen sind `bereichDerKarte` in `src/lib/shared/feedKarte.js`, `FeedKarte.svelte`, `src/lib/server/app/discoverPresentation.js` und der Test `tests/components/entdecken-karte.test.js`.
    - **Wort in der Legende:** Die App schreibt «Graue Ringe sind noch frei», hier heisst es «Ringe ohne Farbe sind noch frei», weil die Linien sandbraun sind.
5. `assets/button.js` laden, sonst gibt der Knopf nur nach und sinkt nicht ein.

### Atlas 5.0 in die App holen (für Tris)

Gelesen im App-Repo am 16. November 2026 (`main`, Commit `4f9662fc`). Die App baut Umfeld und Beziehungsraum als Svelte-Bausteine nach und übernimmt vom Paket nur das Stylesheet (Entscheid 16 in `docs/elanum-migration.md`). Darum reicht es nicht, den Tag anzuheben.

**Was bricht, sobald der Tag auf `v5.0.0` steht**

- `tests/design/elanum-umfeld-bausteine.test.js` schlägt absichtlich fehl: Er sucht im Quelltext des Pakets die alten Masse (Layouts 720 × 600 und 400 × 560, Öffnung 16°, Strich `1.4 + p.resonance * .022`, Radius 128, Zentren `172 + 0.4 × Nähe`, Umschalten unter 560 px).
- `beziehungsraum.css`: `.relationship-label` steht neu unter den Personen (`top:46.944cqw`, `.relationship-frame` ist ein Container), die Regel für `[data-bridge]` gibt es nicht mehr.
- `umfeld.css`: Entfernt sind `.umfeld__bridge`, `.umfeld__bridges`, `.umfeld__nodes`, `.umfeld__list`, `.umfeld__person`, `.umfeld__person-name`, `.umfeld__person-state`, `.umfeld__detail`, `.umfeld__side`. `Umfeld.svelte` nutzt alle davon.

**Was neu zu bauen ist**

| Datei in der App | Neu |
|---|---|
| `src/lib/components/elanum/umfeldGeometrie.js` | Geometrie aus `components/beziehungsraum/beziehungsraum.js` (Konstanten `CY`, `PERSON`, `ROOM`, `FIELD`, `GAP`, Funktion `draw`) und `components/umfeld/umfeld.js` (Layouts `wide`, `all`, `kind`, Gruppen nach Art, Bögen, Ringe). Offene Kontur, Verbindung und Knoten entfallen |
| `Beziehungsraum.svelte` | Zwei Personenkreise (`.relief-disc`, `[data-contour]`), je eine helle Fläche `[data-room]` mit `clip-path` an der Mitte, drei Feldlinien `[data-field]`, Namen unter den Personen, darunter `.relationship-scale` (`dl` mit Nähe, Resonanz, Freiraum) |
| `Umfeld.svelte` | Geschlossene Kreise, Ringe `.umfeld__ring` statt Linie zur Mitte, Bögen `.umfeld__arc` mit Wort `.umfeld__kind`, Kreis-Knöpfe `.umfeld__name.umfeld__pick`, Panel `.umfeld__panel` (Pfeile mit Name, Pillen, Notiz, Knopf) statt Liste, auf dem Telefon Filter `.umfeld__filter` und Gruppen-Knöpfe `.umfeld__group` |
| `tests/design/elanum-umfeld-bausteine.test.js` | Wächter auf die neuen Masse und Klassen umschreiben |

**Wörter und Stufen:** `ElanumBeziehung.SCALE` und `ElanumBeziehung.words()` in `beziehungsraum.js` tragen die Stufen (Nähe: weit, nah, sehr nah; Resonanz: keine, leise, spürbar, stark; Freiraum: klein, offen, weit offen) mit ihren Grenzen. Die Resonanz-Stufen der App (1 bis 5, mal 20) fallen so auf null bis drei Linien: 0 keine, 20 eine, 40 und 60 zwei, 80 und 100 drei.

**Arten:** Das Umfeld nimmt die fünf Arten der App (`partner`, `family`, `friend`, `spiritual`, `work`) mit ihren Wörtern Partnerschaft, Familie, Freundschaft, Innerer Weg, Arbeit, in dieser Reihenfolge im Uhrzeigersinn. Das Skript des Pakets lässt sich jetzt auch mit eigenen Daten montieren: `ElanumUmfeld.mount(root, { link, heading, people, kinds })`, siehe README.

**Regeln der App, die im Paket nicht stehen und beim Nachbau neu zu entscheiden sind** (alle aus `umfeldGeometrie.js`): Foto im Kreis mit Name darunter; gestrichelter Kreis ohne Rechnung; Kinder ohne Stufe mit einheitlicher Linie (neu: Wie viele Linien?); viele Menschen rücken nach aussen; der Kreis als Zeigerziel (Ticket 267) und die Fokusführung über die Liste (die Liste gibt es im Paket nicht mehr, die Kreise sind Knöpfe, die Pfeile im Panel wechseln). Das Panel ist ein neues Bedienmuster: nach `.planning/MUSTER-VERBINDLICH.md` geht es dem Founder vorher als Frage mit Bild zu. Bilder liegen unter `docs/pruefung/` in diesem Repo und im PR #24.

**Geprüft im Atlas:** 320 bis 1440 px, mit und ohne reduzierte Bewegung, kein waagrechter Überlauf, keine Schrift unter 15 px, keine Konsolenfehler. Nicht geprüft: Wischen mit dem Finger auf einem echten Telefon (nur simuliert), Vorleser.

- **Geschichte:** Das Paket entstand am 13. Oktober 2026 mit 4.8.0 (PR #15). Am 14. Oktober folgte Etappe 1 der Umstellung in der App (`maindnow/soulresonance.ch` PR #6, Konzept `.planning/KONZEPT-ELANUM-UMSTELLUNG-2026-10-13.md`). Eine Zusammenfassung für den Owner vom 14. Oktober lag nur als Claude-Docs-Dokument im Konto von Chris; sie ist überholt, die Fakten stehen hier und in `.planning/stand/chris.md`.

## Versionen bis heute

| Stand | Inhalt |
|---|---|
| 4.4 | Freigegebener Stand (`abb9939`), Kurvenkorrektur des Zeichens |
| 4.5 | Ruhe, fünf Schriftstufen, Bereichsfarben des Resonanzrads, echte Bausteine, erklärende Bewegung, Glossar, Zeichen als Kreiskonstruktion im Goldenen Schnitt |
| 4.6 | Phasen heissen Kosmen: Resonanzkosmos, Datingkosmos, Erlebniskosmos |
| 4.7 | Resonanz neu gefasst |
| 4.8 | „Sterne & Ursprung“ statt „Grundtöne“ (Code `sterne`), Resonanz ohne „Das Leitthema:“, Server ohne Cache. Paket 4.8.0, Tag `v4.8.0` |
| 4.9 | Das Zeichen bewegt sich, seine Form steht: Zeichenaufbau und Lichtlauf, Baustein `components/zeichen/`. Tag `v4.9.0` |
| 4.10 | ELANUM als App, mobile zuerst: App-Rahmen `components/app/`, acht Screens, Kapitel „In der App“. Tag `v4.10.0` |
| 4.11 | Fliesstext: Aussagen mit ihrer Quelle, Quellenkarte „Woher kommt diese Aussage?“, Baustein `components/fliesstext/`, im Atlas und auf Heute. PR #18 gemergt, Tag `v4.11.0` offen |
| 4.11.1 | Das Resonanzrad steht still. PR #21 gemergt, Tag `v4.11.1` offen |
| 4.12 | Feinschliff: zwei Kurven und fünf Dauern als Tokens, ein Ort im Atemtakt je Screen, Schliessen mit Übergang, Button mit «läuft» und «bestätigt», jeder Wert mit Namen, `tools/token-check.js`. Kein eigener Tag, geht in 4.13 auf |
| 4.13 | Reife: Schrift in rem, Abstände, Trefferfläche, Fokus und Ebenen als Tokens, Kante der Felder, ausgeglichener Umbruch, Antwort auf Druck überall, Kontrastmodus des Systems, `.button--compact`, `.button--danger`, `tokens.json`, `tools/regel-messung.js`. Schliesst die Lücken L7, L8, L9, L11, L35, L41, L53, L55 der App. Tag `v4.13.0` offen (Merge `ab6a914`) |
| 5.0 | Beziehungsraum und Umfeld neu, ohne Regler lesbar: Abstand, Platz um jeden, Feld um beide; Umfeld in Gruppen nach Art, Linien um den Kreis, Karte mit Pfeilen, Filter auf dem Telefon. Enthält 4.11.2 (Seitentitel bei 320 px). PR #24, Tag `v5.0.0` gesetzt |
| 5.1 | Resonanzrad, zweite Runde: Kernsatz am Telefon, «Mehr lesen», Liste zugeklappt, Blatt in zwei Stufen. Tag `v5.1.0` gesetzt |
| 5.1.1 | Heute folgt der Überarbeitung in der App: Stimme, Karte «Für deinen Tag». Tag `v5.1.1` gesetzt |
| 5.2 / 5.2.1 | Screen Astrologie, lange Lesefläche; Wortlaut nach Entscheid Chris. Tags `v5.2.0` und `v5.2.1` gesetzt |
| 5.3 / 5.3.1 | Anordnung «Dein Tag» mit Tagesbogen ins Paket; Statusform ohne Balken. Tags `v5.3.0` und `v5.3.1` gesetzt |
| 5.4 | Lücken der App als Tokens, Reiter wischbar, Kennzahl-Kachel. PR #32 gemergt, Tag `v5.4.0` gesetzt |
| 6.0 | Warmer Sand: Hang statt Schatten in fünf Höhen, Sandwellen, violetter Sand als Auswahl, Logofarbe für ein Wort je Überschrift, Albert Sans auch in Titeln, Heute, Ich und Umfeld mit gleichem Aufbau. PR #34 gemergt, Tag `v6.0.0` gesetzt |
| 6.1 | Brandbook im Atlas: Teile «Marke» und «System», neue Kapitel «Anwendungen» und «Regeln». Grosse Kreise am Telefon. PR #36 gemergt, Tag `v6.1.0` gesetzt |
| 6.2 | Fächer: ein Bild je Mensch mit acht Eigenschaften, zu zweit aufeinander. Neue Screens «So bist du», «Zu zweit» und «Dating-Profil». Grössere Zeichen im Rad. Tag `v6.2.0` nach dem Merge |
| 6.3 | Sandbild: Eine Kugel aus Sand steigt auf, der Sand rieselt ab und gibt das leicht gewölbte Zeichen frei. Der Hintergrund für Handy und Mac zeigt es als Murmel. Dauernd bewegt auf Startseite und Ankommen. Tag `v6.3.0` nach dem Merge. |

Das Glossar trägt die Version 5.0.

## Entscheide zur Benennung (12. Oktober 2026, mit Chris)

Freigegeben und umgesetzt:

| Begriff | Satz | Darin |
|---|---|---|
| **Resonanzkosmos** | Resonanz in dir, in deiner Partnerschaft und in deinem Umfeld. | Resonanzrad, Heute, Weg, Umfeld, Beziehungsraum. Der Einstieg. |
| **Datingkosmos** | Finde die eine Resonanz. | nur Dating |
| **Erlebniskosmos** | Resoniere mit anderen. | Events, unabhängig vom Dating |
| **Resonanz** | Es schwingt zu dir, zu deinem Partner oder deinem Umfeld. | |
| **Sterne & Ursprung** | Bereich in Violett: Astrologie, Numerologie, Human Design. Alle drei gehen von deiner Geburt aus. | Code `sterne`, Tokens `--sterne-*` |

- Die drei heissen **Kosmen**, nicht Phasen: Datingkosmos und Erlebniskosmos stehen gleichwertig neben dem Resonanzkosmos, es gibt keine feste Reihenfolge. Namen immer in einem Wort, wie Resonanzrad.
- Der Beziehungsraum gehört zum Resonanzkosmos (Partnerschaft), nicht zum Dating.

Verworfen, damit es nicht wieder vorgeschlagen wird:

- Soul Kosmos, Dating Kosmos, Event Kosmos: passten nicht; Englisch, zu eng.
- Ich-Kosmos, Du-Kosmos, Wir-Kosmos: „Ich“ passt nicht, im ersten Kosmos geht es um dich und andere.
- „Finde die gegenseitige Resonanz“: „gegen“ klingt negativ.
- „Grosse Resonanz“: heisst im Deutschen „viel Echo“, also Beliebtheit.
- „Erlebe Resonanz mit anderen“: Chris wählte „Resoniere mit anderen“.
- Für den violetten Bereich: „Grundtöne“ sagt nichts aus. „Anlage & Ursprung“ und „Geburt & Anlage“: „Anlage“ passt nicht. „Herkunft“: klingt nach Familie oder Nationalität.

Die weiteren Entscheide zu Zeichen, Bewegung und App (zum Beispiel: Farbatem verworfen, Zeichen in der App in Spektrum, Dating ohne Prozent-Score) stehen mit Datum und Begründung in `DESIGN-NOTES.md`.

## Arbeitsweise

- **Sprache:** Deutsch, Schweizer Schreibweise („ss“ statt „ß“). Begriffe genau wie im Glossar.
- **Ablauf:** Claude arbeitet auf einem Branch `claude/…` und eröffnet einen PR als Entwurf, mit einem Abschnitt «Für Tris», wenn er die App berührt. Chris prüft lokal mit dem Block aus `CLAUDE.md`. **Mergen macht Chris** (27.12.2026), Claude merged nie. Nach dem Merge den Block für `main` und, bei neuer Paketversion, den Block für den Tag. PR #18 und #21 hat Claude am 15.11.2026 noch auf Chris' Wort gemergt, bevor diese Regel feststand.
- **Glossar ändern:** nur mit Freigabe von Chris und mit neuer Atlas-Version. Immer `assets/glossar.js` bearbeiten, dann `node tools/glossar-md.js`. `GLOSSAR.md` nie von Hand.
- **Versionen und Tags:** Regeln in `CLAUDE.md`, „Versionen“. Die App verlässt sich auf die Tags: nie verschieben oder löschen.
- **Vor jedem Push:** die Prüfungen aus `CLAUDE.md`, dazu der Atlas im Browser (Desktop, Tablet, Telefon, ohne Konsolenfehler).
- **Lehre aus der Arbeit:** Chris sah lange einen alten Stand, weil sein lokaler Ordner nicht nachgezogen war. Deshalb gibt es `tools/serve.py` (ohne Browser-Cache), und nach jedem Merge gehört der Block für `main` in die Antwort.

## Was gebaut ist

**6.2 Fächer:** Jeder Mensch hat ein Bild aus acht Eigenschaften um das Resonanzrad, an jedem Ort gleich. Einzelheiten in `DESIGN-NOTES.md`, „Fächer (6.2)“.

**6.1 Brandbook und grosse Kreise:** Der Atlas zeigt die Marke und ihre Anwendungen, die Kreise sind am Telefon wieder gross. Einzelheiten in `DESIGN-NOTES.md`, „Brandbook und grosse Kreise (6.1)“.

**6.0 Warmer Sand:** Tokens, Basis, alle Bausteine, alle App-Screens und der Atlas selbst stehen im neuen Stil. Regeln in `MARKE.md`, Einzelheiten in `DESIGN-NOTES.md`, „Warmer Sand (6.0)“. Umfeld und Beziehungsraum folgen darin dem Stand der App (Formen je Art, vier Töne im Umfeld, fünf Ringe im Beziehungsraum), der Abschnitt 5.0 unten ist überholt.

**5.0 Beziehungsraum und Umfeld neu** (PR #24): Beide Bausteine sind ohne Regler lesbar, jeder Wert hat ein eigenes Zeichen.
- Beziehungsraum (`components/beziehungsraum/`): Nähe ist der Abstand zweier Personenkreise, Freiraum die helle Fläche um jeden, Resonanz das Feld um beide (null bis drei Linien im Spektrum). Namen stehen unter den Personen, darunter die drei Werte als Wort.
- Umfeld (`components/umfeld/`): Menschen derselben Art stehen beieinander, ein Bogen mit Wort fasst jede Gruppe. Abstand ist die Nähe, Linien um den Kreis sind die Resonanz. Kreise sind Knöpfe; ein Panel zeigt Name, Pillen (Art, Nähe, Resonanz), Notiz und «Beziehungsraum öffnen», mit Pfeilen und zum Ziehen.
- Auf dem Telefon (unter 520 px Bühnenbreite) wählt man über dem Bild «Alle» oder eine Art: «Alle» zeigt die Gruppen als Punkte, eine Art ihre Menschen gross.
- Was verworfen wurde und warum, steht in DESIGN-NOTES, Abschnitt Bausteine. Bilder unter `docs/pruefung/`.

**4.11 Fliesstext** (`components/fliesstext/`, PR #18): Ein Text, der zu einem Menschen spricht und bei jeder Kernaussage zeigt, woher sie kommt.
- Aussage leise unterstrichen in der Bereichsfarbe, am Satzende ein runder Knopf je Element mit dessen Icon, Tippfläche 44 px.
- Quellenkarte „Woher kommt diese Aussage?“ als `<dialog>`: Telefon von unten, sonst schwebend; Auswahl bei mehreren Quellen; die Seite rollt die Aussage über die Karte.
- Zwei Stufen: Stimme (gross und leicht) und leise (Stufe Text).
- Eingebunden auf der eigenen Seite („Dein erstes Muster“), im Atlas (Kapitel Sprache, Karte bei den Bausteinen) und in der App auf Heute.
- API und Markup im [README](README.md), Abschnitt Fliesstext.
- Der Originalentwurf liegt unter [docs/entwuerfe/2026-10-14-fliesstext-entwurf.html](docs/entwuerfe/2026-10-14-fliesstext-entwurf.html). Was beim Übersetzen geändert wurde und warum, steht in DESIGN-NOTES, Abschnitt „Fliesstext (4.11)“.
- Nebenbei: `.element-chip` liegt jetzt in `base.css`. Die Ansicht-Auswahl im Kapitel „In der App“ bricht unter 360 px um statt überzulaufen.

**4.10 App-Rahmen** (`components/app/`, auf `main`): Navigation in drei Formen (Leiste unten bis 599 px, Schiene bis 1023 px, Seitenleiste ab 1024 px), Kopf, Sheet, Hauptfläche in weichem Licht, Tagesbogen, Frage zum Umdrehen. Acht Screens als echte Seiten: Heute, Ich, Umfeld, Weg, Entdecken, Chats, Aktivitäten, Ankommen, dazu ein Platzhalter für Ziele ohne eigene Vorschau. Im Atlas das Kapitel „In der App“ mit Gerätevorschau (Telefon steuert Desktop, freie Breite 320 bis 1440 px).

**4.9 Zeichen in Bewegung** (`components/zeichen/`, auf `main`): Zeichenaufbau (einmal) und Lichtlauf (dauernd), die Form bewegt sich nie.

Ältere Stände: README, Abschnitt „Stand und Historie“.

## Was gilt (aus Chris’ Rückmeldungen)

- **Mobile zuerst und voll responsiv.** Jede Fläche auf 320, 390, 834, 1280 und 1440 px prüfen.
- **Das Zeichen ist nie Ink**, immer Spektrum, auch auf den Seiten der Bausteine.
- **Das bewegte Zeichen bleibt:** Lichtlauf in Navigation und Kopf, Zeichenaufbau beim ersten Start.
- **Auswahlen sind Segmentleisten** wie im Atlas (`.segmented`), keine eigenen Knopfreihen.
- **Weich, warm, verbindend, geborgen** (seit 6.0): warmer Sand, weicher Hang statt Karte, ein Kreis als Mitte. Nie scharf, hart, grell oder kitschig, kein Glitzer.
- **Designregeln:** fünf Schriftstufen, nichts unter 15 px, kein Kursiv, keine Versalien als Grössenersatz. Das Markenspektrum nur für Zeichen und Verbindung, nie als Fläche; die Logofarbe für genau ein Wort je Überschrift. Raum statt Rahmen.

## Aufträge bisher, wörtlich

14.10.2026:
1. „Wir brauchen basierend auf der aktuellen Website ein paar Mockups und Beispiele zur Integration im Atlas, damit die App eine Grundlage hat. Sowohl Mobile als auch Desktop. Ich will zukünftig Mobile First und fully Reponsive. Analysiere das bestehende Design und recherchiere vergleichbare Plattformen, sowie neue und moderne Konzepte. Implementiere diese, Loope mit der NUtzung und bring das beste ERgebnis hervor.“ → App-Rahmen und Screens, 4.10.
2. „Wichtig, das Logo darf nicht die Ink Version sein. Es wirkt aktuell alles noch sehr fade. Es braucht mehr Führung und mehr Feinfüligkeit, muss sich aber geil anfühlen. Weisst du, was ich meine?“ → Spektrum überall, mehr Führung.
3. „Die Anordnung der BUttons sieht scheisse aus und entspricht nicht dem Design. Bitte anpassen. Gesamthaft gefällt mir das Erscheinungsbild noch zu wenig. Es soll weich sein, aber animieren zu nutzen. Freude machen, Neugierig machen. Was würdest du als Brand und UX Experte sagen?“ → eine Segmentleiste, „Weiches Licht“.
4. „gut, ich habe noch einen merge mit Logo ANpassung gemacht, führ alles zusammen.“ → Zeichen in Bewegung (4.9) und App-Rahmen zusammengeführt.
5. „Ich will dass das animierte Logo aus dem anderen merge bleibt.“ → Lichtlauf und Zeichenaufbau in der App, PR #16 gemergt, Tags v4.9.0 und v4.10.0.
6. Entwurf `elanum-flowtext.html` mit „Bitte als Element integrieren und beschreiben.“ → Baustein Fliesstext, 4.11, PR #18.

04.11.2026:
7. „Ich muss den Account schliessen, commite alles in das Repo mit allen Informationen für eine Übergabe, sodass ich beim nächsten Repo Kloning alles habe.“ → diese Datei.

## Prüfen und neue Bausteine

- **Im Browser prüfen** (mit Playwright, mit und ohne reduzierte Bewegung): kein horizontaler Überlauf, kein sichtbarer Text unter 15 px, keine Konsolenfehler, Bedienung mit Tastatur, Esc und Fokus zurück. Bekannter Fehlalarm: `<small>Konto</small>` in der Seitenleiste ist unter 1024 px ausgeblendet und wirkt in einer reinen Schriftgrössen-Suche wie 12,5 px.
- **Neuer Baustein:** eigener Ordner `components/<name>/` mit `<name>.css`, `<name>.js` (klassisches Skript mit `mount()`, läuft auch unter `file://`) und einer Seite `index.html`. Beide Dateien in `files` der `package.json`, Version als Minor anheben, „Gestaltungsatlas X.Y“ in allen Seiten nachziehen, Karte im Kapitel Bausteine, API im README, Begründung in DESIGN-NOTES.

## Wo was liegt

| Datei oder Ordner | Inhalt |
|---|---|
| `index.html`, `style.css`, `app.js` | Der Atlas mit allen Kapiteln |
| `tokens.css`, `base.css` | Alle Werte und die gemeinsamen Grundlagen |
| `components/` | Bausteine als eigene Seiten: Resonanzrad, Umfeld, Beziehungsraum, Weg, Zeichen, Fliesstext, App (mit den acht Screens) |
| `assets/` | Zeichen (SVG), Schriften, Sand (`sand/`), Bewegung (`motion.js`, GSAP), Glossar |
| `tools/` | Zeichen erzeugen, Schriften einbetten, Glossar erzeugen, Screenshots, lokaler Server |
| `docs/screenshots/` | Bilder für das README |
| `README.md` | Überblick, Aufbau, Verwendung in der App, Prüfen |
| `MARKE.md` | Regelwerk der Marke aus dem Brandbook |
| `DESIGN-NOTES.md` | Entscheide und Begründungen, nach Version |
| `GLOSSAR.md` | Alle verbindlichen Begriffe und was nicht mehr verwendet wird |
| `CLAUDE.md` | Arbeitsregeln, Befehlsvorlagen, Versionen |

## Bezug zur App

- Repository `maindnow/soulresonance.ch`, eigene Regeln in dessen `CLAUDE.md` und `AGENTS.md`. Muster der App: `.planning/MUSTER-VERBINDLICH.md`. Ein früherer Fliesstext-Entwurf der App liegt dort unter `.planning/bausteine/flowtext-2026-09-18/`.
- Grundlage der App-Screens im Atlas war die App mit Stand 14.10.2026 (siehe DESIGN-NOTES, „In der App (4.10)“, mit Recherche zu vergleichbaren Plattformen).
