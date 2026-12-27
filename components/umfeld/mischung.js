/* ============================================================
   ELANUM Mischung
   Jede Verbindung ist eine Mischung aus vier Tönen: Vertrautheit, Freiraum, Anregung und Ergänzung
   (Chris Beyeler und Tris, 27.12.2026, github.com/maindnow/elanum/pull/216). Kein Ton ist besser als
   ein anderer. Die vier Farben (--ton-…) gehören nur den Tönen, keine kommt im Resonanzrad vor.

                      gemeinsame Richtung   eigene Ziele
   ähnlicher Umgang   Vertrautheit          Freiraum
   jeder auf s. Art   Ergänzung             Anregung

   Gerechnet wird in der App. Dieser Baustein zeigt nur, was sie liefert, im selben Format:
     mischung: { rand: [{ ton, teil }], stark: [ton], dazu: [ton], ort: { x, y }, richtung, genau, nurTitel }
     rand      die Töne im Rand, teil 1 bis 4: ihr grober Anteil
     stark     die stärksten Töne (gleichauf), dazu die übrigen im Rand. Fehlt stark, gelten die mit dem höchsten teil
     ort       Platz im Feld, je 0 bis 4: x nach rechts (eigene Ziele), y nach unten (auf seine Art)
     richtung  falsch: zur Richtung fehlt jede Antwort · genau falsch: der Rand ist gestrichelt
     nurTitel  wahr: ohne Sätze und Rat (Kinder)

   API: ElanumMischung.pruefe(m) gibt die Mischung mit bekannten Tönen zurück, sonst null
        ElanumMischung.titel(m)  «Viel Ergänzung, dazu Anregung»
        ElanumMischung.texte(m)  { toene: [{ ton, name, satz }], rat }
        ElanumMischung.rand(m, breite)  der farbige Rand als Element, füllt sein Elternteil; breite ist der Anteil am Radius
        ElanumMischung.feld(menschen, { breite, kurz })  die Plätze im Feld, siehe unten
        ElanumMischung.toene  [{ ton, name, satz, rat, x, y }]
   ============================================================ */
(function () {
  'use strict';
  /* Feste Reihenfolge, zugleich die Reihenfolge im Kreis (im Uhrzeigersinn). x und y nennen die Ecke im Feld. */
  var TOENE = [
    { ton: 'vertrautheit', name: 'Vertrautheit', x: 0, y: 0, satz: 'Vieles versteht ihr ohne Erklärung.', rat: 'Weil so vieles klar scheint, bleibt manches ungesagt. Sprecht auch aus, was euch selbstverständlich vorkommt.' },
    { ton: 'freiraum', name: 'Freiraum', x: 4, y: 0, satz: 'Jeder hat Platz für eigene Ziele.', rat: 'Bei Plänen merkt ihr oft spät, dass jeder etwas anderes meint. Sagt früh, was ihr vorhabt und was euch daran wichtig ist.' },
    { ton: 'anregung', name: 'Anregung', x: 4, y: 4, satz: 'Ihr bringt einander auf neue Ideen.', rat: 'Was für die eine Seite klar ist, versteht die andere leicht anders. Fragt nach, bevor ihr antwortet: «Wie meinst du das?»' },
    { ton: 'ergaenzung', name: 'Ergänzung', x: 0, y: 4, satz: 'Ihr wollt Ähnliches und geht es auf zwei Arten an.', rat: 'Über den Weg zum Ziel redet ihr leicht aneinander vorbei. Teilt auf, wer was auf seine Art macht.' }
  ];
  var RAT_ALLE = 'Mal versteht ihr euch sofort, mal braucht es eine Erklärung. Fragt nach, wenn euch etwas überrascht.';
  function ton(key) { return TOENE.filter(function (t) { return t.ton === key; })[0]; }
  function name(key) { return ton(key).name; }
  function reihe(woerter, und) { return woerter.length < 2 ? woerter.join('') : woerter.slice(0, -1).join(', ') + ' ' + und + ' ' + woerter[woerter.length - 1]; }
  function stufe(v) { v = Number(v); return isFinite(v) ? Math.max(0, Math.min(4, v)) : 2; }

  function pruefe(m) {
    if (!m || typeof m !== 'object' || !Array.isArray(m.rand)) return null;
    var rand = TOENE.map(function (t) { return m.rand.filter(function (e) { return e && e.ton === t.ton; })[0]; }).filter(Boolean)
      .map(function (e) { return { ton: e.ton, teil: Math.max(1, Math.min(4, Number(e.teil) || 1)) }; });
    if (!rand.length) return null;
    var im = rand.map(function (e) { return e.ton; }), aus = function (l) { return im.filter(function (t) { return Array.isArray(l) && l.indexOf(t) >= 0; }); };
    var stark = aus(m.stark); if (!stark.length) { var hoch = Math.max.apply(null, rand.map(function (e) { return e.teil; })); stark = rand.filter(function (e) { return e.teil === hoch; }).map(function (e) { return e.ton; }); }
    return { rand: rand, stark: stark, dazu: im.filter(function (t) { return stark.indexOf(t) < 0; }), ort: { x: stufe((m.ort || {}).x), y: stufe((m.ort || {}).y) },
      richtung: m.richtung !== false, genau: m.genau !== false && m.richtung !== false, nurTitel: m.nurTitel === true || m.richtung === false };
  }
  function titel(m) {
    if (!m) return '';
    if (m.stark.length === TOENE.length) return 'Von allem etwas';
    if (!m.richtung) return reihe(m.stark.map(name), 'oder');
    var stark = reihe(m.stark.map(name), 'und');
    if (m.stark.length > 1) return stark;
    return m.dazu.length ? 'Viel ' + stark + ', dazu ' + reihe(m.dazu.map(name), 'und') : 'Vor allem ' + stark;
  }
  function texte(m) {
    if (!m || m.nurTitel) return { toene: [], rat: '' };
    return { toene: m.stark.concat(m.dazu).map(ton), rat: m.stark.length === TOENE.length ? RAT_ALLE : ton(m.stark[0]).rat };
  }

  /* ---------- Der Rand ----------
     Der stärkste Ton liegt oben in der Mitte, die übrigen folgen im Uhrzeigersinn, je nach Anteil länger oder kürzer. Die
     Übergänge sind weich und in OKLab gemischt, in RGB würden sie grau. Ein Übergang nimmt höchstens 17 % des Umfangs. */
  var UEBERGANG = .17;
  function verlauf(m) {
    var n = m.rand.length, farbe = function (e) { return 'var(--ton-' + e.ton + ')'; };
    if (n === 1) return 'conic-gradient(' + farbe(m.rand[0]) + ',' + farbe(m.rand[0]) + ')';
    var start = 0, summe = 0; m.rand.forEach(function (e, i) { if (e.ton === m.stark[0]) start = i; summe += e.teil; });
    var folge = m.rand.slice(start).concat(m.rand.slice(0, start)), grad = function (v) { return Math.round(v * 36000) / 100 + 'deg'; }, ab = 0;
    var halten = folge.map(function (e, i) {
      var l = e.teil / summe, halb = function (x) { return Math.min(UEBERGANG, l, x.teil / summe) / 2; }, von = ab; ab += l;
      return farbe(e) + ' ' + grad(von + halb(folge[(i + n - 1) % n])) + ',' + farbe(e) + ' ' + grad(ab - halb(folge[(i + 1) % n]));
    });
    var naht = 'color-mix(in oklab,' + farbe(folge[0]) + ',' + farbe(folge[n - 1]) + ')';
    return 'conic-gradient(from ' + grad(-folge[0].teil / summe / 2) + ' in oklab,' + naht + ' 0deg,' + halten.join(',') + ',' + naht + ' 360deg)';
  }
  function rand(m, breite) {
    var s = document.createElement('span'); s.className = 'mischung-rand' + (m.genau ? '' : ' is-strich'); s.setAttribute('aria-hidden', 'true');
    s.style.setProperty('--rand-verlauf', verlauf(m)); s.style.setProperty('--rand-innen', Math.round((1 - (breite || .3)) * 1000) / 10 + '%');
    return s;
  }

  /* ---------- Das Feld ----------
     Jeder Mensch hat einen Wunschplatz aus der groben Stufe ort, um die Mitte gestreckt. Viele teilen dieselbe Stufe, darum
     stehen die Schilder in Zeilen und rücken auf den nächsten freien Platz. Wer zuerst wählt, sagt die Reihenfolge des
     Eintrags: Ein neuer Mensch verschiebt niemanden vor ihm. Beim Ausweichen bleibt jeder auf seiner Seite der Mitte, sonst
     stünde er näher bei einer Ecke, zu der die Verbindung nicht neigt. Wird es zu eng, wächst das Feld in der Höhe.
     Masse in px bei 16 px Grundschrift, der Baustein setzt sie in rem. Dieselbe Rechnung wie in der App (mischungFeld.js),
     nur mit 12 statt 8 px Abstand zum Rand, weil die Farbe dort weich ausläuft. */
  var RAND = 12, LUFT = 8, KREIS = 46, SCHILD = 44, NAME_MAX = 120;
  function anteil(s) { return Math.min(1, Math.max(0, .5 + ((s + .5) / 5 - .5) * 1.3)); }
  function zeichen(z) { return /[iljtfrI1.'’-]/.test(z) ? .4 : /[mwMW]/.test(z) ? .96 : z !== z.toLowerCase() ? .74 : /[\p{Ll}0-9]/u.test(z) ? .6 : 1; }
  function breiteVon(text, kurz) { return kurz ? KREIS : Math.ceil(56 + Math.min(NAME_MAX, Array.from(text).reduce(function (s, z) { return s + zeichen(z) * 15; }, 0))); }
  /* Nächster freier Platz in einer Zeile oder null. dicht: nur an der Kante einer Lücke, damit kein Rest liegen bleibt. */
  function frei(belegt, breite, ziel, von, bis, dicht) {
    var bester = null, links = -Infinity;
    belegt.concat([[Infinity, Infinity]]).forEach(function (b) {
      var lo = Math.max(von, links + breite / 2), hi = Math.min(bis, b[0] - breite / 2);
      if (lo <= hi) { var x = !dicht ? Math.min(hi, Math.max(lo, ziel)) : ziel - lo <= hi - ziel ? lo : hi; if (bester === null || Math.abs(x - ziel) < Math.abs(bester - ziel)) bester = x; }
      links = b[1];
    });
    return bester;
  }
  function setzen(schilder, W, hoehe, schild, zeilen, seite, dicht) {
    var schritt = (hoehe - 2 * RAND - schild) / (zeilen - 1), mitte = (zeilen - 1) / 2, belegt = [], plaetze = [], z;
    for (z = 0; z < zeilen; z++) belegt.push([]);
    for (var i = 0; i < schilder.length; i++) {
      var s = schilder[i], von = RAND + s.w / 2, bis = W - RAND - s.w / 2, bester = null;
      var zielX = Math.min(bis, Math.max(von, RAND + schild / 2 + anteil(s.x) * (W - 2 * RAND - schild))), zielZ = Math.round(anteil(s.y) * (zeilen - 1));
      for (z = 0; z < zeilen; z++) {
        if (seite && ((s.y < 2 && z > mitte) || (s.y > 2 && z < mitte))) continue;
        var x = frei(belegt[z], s.w, zielX, seite && s.x > 2 ? Math.max(von, W / 2) : von, seite && s.x < 2 ? Math.min(bis, W / 2) : bis, dicht);
        if (x === null) continue;
        var weg = Math.pow(x - zielX, 2) + Math.pow((z - zielZ) * schritt, 2);
        if (!bester || weg < bester.weg - 1e-6) bester = { z: z, x: x, weg: weg };
      }
      if (!bester) return null;
      belegt[bester.z].push([bester.x - s.w / 2 - LUFT, bester.x + s.w / 2 + LUFT]);
      belegt[bester.z].sort(function (a, b) { return a[0] - b[0]; });
      plaetze.push({ x: bester.x / W * 100, y: (RAND + schild / 2 + bester.z * schritt) / hoehe * 100, w: s.w });
    }
    return plaetze;
  }
  /* menschen: [{ text, ort }]. Gibt { hoehe, plaetze: [{ x, y, w }] }, x und y in Prozent des Felds, w in px. */
  function feld(menschen, opt) {
    var schild = opt.kurz ? KREIS : SCHILD, W = Math.max(opt.breite, schild + 2 * RAND);
    var schilder = menschen.map(function (m) { return { x: m.ort.x, y: m.ort.y, w: Math.min(W - 2 * RAND, breiteVon(m.text, opt.kurz)) }; });
    /* Ungerade viele Zeilen: Nur dann liegt eine genau in der Mitte. */
    var zeilen = Math.max(3, Math.floor((W - 2 * RAND + LUFT) / (schild + LUFT))); if (zeilen % 2 === 0) zeilen -= 1;
    for (; ; zeilen += 2) {
      var hoehe = Math.max(W, 2 * RAND + zeilen * (schild + LUFT) - LUFT);
      var p = setzen(schilder, W, hoehe, schild, zeilen, true, false) || (hoehe > 1.5 * W ? setzen(schilder, W, hoehe, schild, zeilen, true, true) : null) ||
        (hoehe > 2.5 * W ? setzen(schilder, W, hoehe, schild, zeilen, false, true) : null);
      if (p) return { hoehe: hoehe, breite: W, plaetze: p };
    }
  }
  window.ElanumMischung = { toene: TOENE, pruefe: pruefe, titel: titel, texte: texte, rand: rand, feld: feld };
})();
