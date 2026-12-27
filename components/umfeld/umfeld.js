/* ============================================================
   ELANUM Umfeld
   «Ich» in der Mitte, die Menschen darum. Wer zusammengehört, steht beieinander: Je Art der
   Verbindung liegt eine runde Form im Sand, das Wort steht an der Form. So zeigt es die App seit
   dem 21.11.2026 (Wolke). Der Abstand sagt nichts über die Nähe, die Linien führen nirgends hin.

   Der farbige Rand um einen Menschen zeigt eure Mischung aus vier Tönen: Vertrautheit, Freiraum, Anregung und
   Ergänzung (mischung.js). Kein Ton ist besser als ein anderer. Gestrichelt heisst: Es fehlen noch Antworten.
   Ein grauer gestrichelter Kreis heisst: Es ist noch keine Rechnung möglich.

   Zwei Ansichten: «Gruppen» ist das Bild mit den Formen, «Mischung» zeigt alle Menschen in einem Feld zwischen den vier
   Tönen. Je näher bei einer Ecke, desto mehr davon steckt in der Verbindung. Die Legende nennt die vier Töne als Knöpfe:
   Gedrückt treten alle Menschen ohne diesen Ton zurück.

   Feste Plätze: Wer zuerst eingetragen ist, steht am Ausgangspunkt seiner Form. Die Form wächst im
   Wabenraster Ring um Ring um ihn, ein neuer Mensch kommt an den Rand, niemand wechselt den Platz.
   Jede Art hat eine feste Richtung (RICHTUNG). Die Formen rücken auseinander, bis sich weder Formen
   noch Wörter berühren. Das Ich steht waagrecht in der Mitte, das Bild endet dort, wo der Inhalt endet.

   Mobile-first: Ist der Baustein schmaler als 520 px, steht über dem Bild eine Filterzeile. «Alle» ist die Übersicht:
   Kreise mit ihrem Rand, ohne Namen, je Form ein Knopf. Eine Art zeigt nur ihre Menschen, gross, mit Initialen
   und dem Vornamen darunter. Partnerschaft zeigt den Beziehungsraum, wenn sein Skript geladen ist. Ab
   520 px zeigt das Bild alle mit Initialen. Zwei Knöpfe vergrössern das Bild bis auf das Vierfache, es
   lässt sich dann schieben. Die Wörter messen am Bildschirm mindestens 15 px.

   Zuerst ist niemand gewählt. Ein Tipp auf einen Menschen öffnet das Panel: der Name links, rechts die
   Pfeile und das Kreuz, darunter Art und Rolle, «Eure Mischung» mit Titel, Sätzen und Rat und der Weg in den Beziehungsraum.

   Sandwellen gehen vom Ich aus und laufen vor jeder Form und jedem Wort aus (Maske aus dem Bild gerechnet).

   API: ElanumUmfeld.mount(root, { link: 'pfad/zum/beziehungsraum/', heading: 'h3', people: [...], kinds: [...],
                                   action: { label: 'Einen Menschen eintragen', href: '…' } })
        people: Array { name, kind, role, mischung (Format in mischung.js, fehlt sie: noch keine Rechnung), note (steht nur
        ohne Mischung), resonance, proximity, openness (0 bis 100) und complete (nur für den Beziehungsraum) }. Fehlt es, gelten die Beispielmenschen
        (window.ElanumUmfeld.people). Namen und Sätze werden als Text gesetzt, nie als HTML.
        kinds: Reihenfolge der Arten als Array von Strings (Vorgabe window.ElanumUmfeld.kinds). Arten, die nur in people
        vorkommen, hängen hinten an, Arten ohne Menschen entfallen. Gibt es weniger als zwei Arten, gibt es weder Wörter
        noch Filter. Wer in einem Umfeld mit mehreren Arten keine hat, steht in der Gruppe «Weitere».
        action: der nächste Schritt unter dem Bild, solange niemand gewählt ist.
        gibt { select(i), close(), unmount(), parts } zurück. select(i) wählt den Menschen i (läuft um).
        parts: { me, forms, people: [{ index, person, contour, rand, name }], view: 'wide' | 'all' | 'kind' | 'raum' | 'feld' }.
   Braucht mischung.js, für die Partnerschaft am Telefon beziehungsraum.js.
   ============================================================ */
(function () {
  'use strict';
  var NS = 'http://www.w3.org/2000/svg';
  /* Masse in Einheiten des Bildes. Ein Mensch misst R + 5 mal ring im Radius, das ist sein Platz mit Rand. fs0: Grundgrösse der Wörter, px0: Breite, falls noch nicht messbar. */
  var LAYOUTS = {
    wide: { W: 760, ME: 58, R: 40, ring: 7, fs0: 17, px0: 640 },
    /* Übersicht am Telefon */
    all: { W: 400, ME: 38, R: 6, ring: 5, fs0: 15, px0: 358 },
    /* Dieselbe Übersicht vergrössert, mit Initialen: gleicher Platz, darum bewegt sich nichts. */
    nah: { W: 400, ME: 38, R: 14, ring: 3.4, fs0: 15, px0: 358 },
    kind: { W: 400, ME: 52, R: 44, ring: 6, fs0: 15, px0: 358 }
  };
  var MI = window.ElanumMischung;
  var DEFAULT_KINDS = ['Partnerschaft', 'Familie', 'Freundschaft', 'Innerer Weg', 'Arbeit'];
  /* Richtung der Form je Art in Grad: 0 rechts, 90 unten. Andere Arten nehmen den nächsten freien Platz. */
  var RICHTUNG = { 'Partnerschaft': -90, 'Familie': 0, 'Arbeit': 45, 'Freundschaft': 90, 'Innerer Weg': 135, 'Früher': 180, 'Weitere': -135 };
  function fest(kind) { return Object.prototype.hasOwnProperty.call(RICHTUNG, kind); }
  var FREI = [180, -135, -45, 157, -157, 22, -22];
  /* Der farbige Rand nimmt 0,3 des Radius, in der kleinen Übersicht 0,5, sonst wäre er dort nicht zu erkennen. */
  var RAND_BREITE = .3, RAND_KLEIN = .5, RINGE = 5, MIN_WORD = 15, WABE = 2.15, FORM_RAND = 1.35, FORM_LUFT = .9, RAND = 16, ZOOM_MAX = 4, ZOOM_SCHRITT = 1.5;
  var RAUM_ART = 'Partnerschaft';
  var SAMPLE = [
    { name: 'Mara', kind: 'Partnerschaft', role: 'Partnerin', resonance: 80, proximity: 84,
      mischung: { rand: [{ ton: 'vertrautheit', teil: 4 }, { ton: 'ergaenzung', teil: 2 }], stark: ['vertrautheit'], dazu: ['ergaenzung'], ort: { x: 0, y: 1 }, genau: true } },
    { name: 'Lea', kind: 'Familie', role: 'Schwester', resonance: 60, proximity: 24,
      mischung: { rand: [{ ton: 'vertrautheit', teil: 2 }, { ton: 'freiraum', teil: 4 }], stark: ['freiraum'], dazu: ['vertrautheit'], ort: { x: 3, y: 0 }, genau: true } },
    { name: 'Tom', kind: 'Familie', role: 'Bruder', resonance: 35, proximity: 62,
      mischung: { rand: [{ ton: 'freiraum', teil: 1 }, { ton: 'anregung', teil: 4 }], stark: ['anregung'], dazu: ['freiraum'], ort: { x: 4, y: 3 }, genau: true } },
    { name: 'Ana', kind: 'Familie', role: 'Mutter', resonance: 80, proximity: 80,
      mischung: { rand: [{ ton: 'vertrautheit', teil: 4 }, { ton: 'freiraum', teil: 4 }], stark: ['vertrautheit', 'freiraum'], dazu: [], ort: { x: 2, y: 0 }, genau: true } },
    { name: 'Jonas', kind: 'Freundschaft', role: 'Freund', resonance: 35, proximity: 52,
      mischung: { rand: [{ ton: 'anregung', teil: 2 }, { ton: 'ergaenzung', teil: 4 }], stark: ['ergaenzung'], dazu: ['anregung'], ort: { x: 1, y: 3 }, genau: true } },
    { name: 'Sam', kind: 'Freundschaft', role: 'Freund', resonance: 60, proximity: 72, complete: false,
      mischung: { rand: [{ ton: 'freiraum', teil: 1 }, { ton: 'anregung', teil: 4 }, { ton: 'ergaenzung', teil: 1 }], stark: ['anregung'], dazu: ['freiraum', 'ergaenzung'], ort: { x: 3, y: 3 }, genau: false } },
    { name: 'Nia', kind: 'Innerer Weg', role: 'Begleiterin', resonance: 100, proximity: 38,
      mischung: { rand: [{ ton: 'ergaenzung', teil: 4 }], stark: ['ergaenzung'], dazu: [], ort: { x: 0, y: 4 }, genau: true } },
    { name: 'Ben', kind: 'Arbeit', role: 'Kollege', resonance: 20, proximity: 28,
      mischung: { rand: [{ ton: 'vertrautheit', teil: 4 }, { ton: 'freiraum', teil: 4 }, { ton: 'anregung', teil: 4 }, { ton: 'ergaenzung', teil: 4 }], stark: ['vertrautheit', 'freiraum', 'anregung', 'ergaenzung'], dazu: [], ort: { x: 2, y: 2 }, genau: true } },
    { name: 'Ida', kind: 'Arbeit', role: 'Kollegin', proximity: 58, note: 'Für Ida fehlt noch das Geburtsdatum. Danach steht hier eure Mischung.' }
  ];
  function num(v, fallback) { v = Number(v); return isFinite(v) ? Math.max(0, Math.min(100, v)) : fallback; }
  function f2(n) { return Math.round(n * 100) / 100; }
  /* Menschen und Arten der App ordnen: Werte säubern, Arten in die Reihenfolge von opts.kinds bringen. Innerhalb einer Art
     bleibt die Folge des Eintrags. */
  function prepare(opts) {
    var raw = opts.people === undefined ? SAMPLE : Array.isArray(opts.people) ? opts.people : [];
    var list = [];
    raw.forEach(function (src, nr) {
      if (!src || typeof src !== 'object') return;
      list.push({
        nr: nr, name: src.name == null || !String(src.name).trim() ? 'Ohne Namen' : String(src.name), kind: src.kind == null ? '' : String(src.kind).trim(), role: src.role == null ? '' : String(src.role),
        resonance: num(src.resonance, 0), proximity: num(src.proximity, 50), openness: num(src.openness, 34),
        complete: src.complete !== false, mischung: MI.pruefe(src.mischung), note: src.note == null ? '' : String(src.note)
      });
    });
    var order = [];
    (Array.isArray(opts.kinds) ? opts.kinds : DEFAULT_KINDS).concat(list.map(function (p) { return p.kind; })).forEach(function (k) {
      k = k == null ? '' : String(k).trim();
      if (k && order.indexOf(k) < 0) order.push(k);
    });
    var present = order.filter(function (k) { return list.some(function (p) { return p.kind === k; }); });
    var grouped = present.length >= 2;
    if (grouped) {
      if (list.some(function (p) { return !p.kind; })) { list.forEach(function (p) { if (!p.kind) p.kind = 'Weitere'; }); if (present.indexOf('Weitere') < 0) present.push('Weitere'); }
      list = list.map(function (p, i) { return { p: p, i: i }; }).sort(function (a, b) { return (present.indexOf(a.p.kind) - present.indexOf(b.p.kind)) || (a.i - b.i); }).map(function (e) { return e.p; });
    }
    return { people: list, kinds: grouped ? present : [], grouped: grouped };
  }
  /* Ein Ring je Stufe im Beziehungsraum, Stufe mal 20 ergibt den Wert. */
  function stufe(p) { return p.resonance < .5 ? 0 : Math.max(1, Math.min(RINGE, Math.round(p.resonance / 20))); }
  function words(p) {
    return [p.kind, p.role, p.mischung ? MI.titel(p.mischung) : 'noch keine Rechnung möglich', p.mischung && !p.mischung.genau ? 'es fehlen noch Antworten' : ''].filter(Boolean).join(', ');
  }
  function initialen(name) { return name.trim().split(/[\s-]+/).filter(Boolean).slice(0, 2).map(function (w) { return Array.from(w)[0]; }).join('').toLocaleUpperCase('de'); }
  function vorname(name) { return name.trim().split(/\s+/)[0] || ''; }
  function el(name, attrs, cls) { var n = document.createElementNS(NS, name); for (var k in attrs) n.setAttribute(k, attrs[k]); if (cls) n.setAttribute('class', cls); return n; }
  function tag(name, cls, text) { var n = document.createElement(name); if (cls) n.className = cls; if (text != null) n.textContent = text; return n; }

  /* ---------- Die Rechnung der Formen ---------- */
  /* Wabenplätze um (0,0), Ring um Ring, je Ring ab der Richtung start im Uhrzeigersinn. */
  function waben(n, abstand, start) {
    var roh = [], k = Math.ceil(Math.sqrt(n)) + 2, q, r;
    for (q = -k; q <= k; q++) for (r = -k; r <= k; r++) roh.push({ x: abstand * (q + r / 2), y: abstand * r * Math.sqrt(3) / 2 });
    var ring = function (p) { return Math.round(Math.hypot(p.x, p.y) / (abstand * .5)); };
    var winkel = function (p) {
      var d = Math.atan2(p.y, p.x) - start;
      while (d < -1e-6) d += 2 * Math.PI;
      while (d >= 2 * Math.PI - 1e-6) d -= 2 * Math.PI;
      return d;
    };
    return roh.sort(function (a, b) { return ring(a) - ring(b) || winkel(a) - winkel(b); }).slice(0, n);
  }
  /* Konvexe Hülle (monotone Kette). */
  function huelle(pts) {
    var p = pts.slice().sort(function (a, b) { return a.x - b.x || a.y - b.y; });
    if (p.length < 3) return p;
    var kreuz = function (o, a, b) { return (a.x - o.x) * (b.y - o.y) - (a.y - o.y) * (b.x - o.x); };
    var kette = function (liste) {
      var out = [];
      liste.forEach(function (q) { while (out.length >= 2 && kreuz(out[out.length - 2], out[out.length - 1], q) <= 0) out.pop(); out.push(q); });
      return out.slice(0, -1);
    };
    return kette(p).concat(kette(p.slice().reverse()));
  }
  /* Formen nach aussen schieben (feste Schritte, ohne Zufall), bis nichts mehr aneinanderstösst. Im breiten Bild (gleich)
     beginnt jede Form gleich weit vom Ich, am Telefon rücken sie so nah ans Ich, wie es geht. */
  function verteilen(haufen, R, fs, mitWort, gleich) {
    var mitte = function (h) { return { x: Math.cos(h.w) * h.d, y: Math.sin(h.w) * h.d }; };
    var wort = function (h) {
      if (!mitWort || !h.kind) return null;
      var c = mitte(h), ys = h.lokal.map(function (p) { return p.y; }), unten = c.y > R;
      var y = unten ? c.y + Math.max.apply(null, ys) + R * 1.6 + fs * 1.15 : c.y + Math.min.apply(null, ys) - R * 1.6 - fs * .45;
      var halb = h.kind.length * fs * .3 + R * .3;
      return { x: c.x, y: y, x0: c.x - halb, x1: c.x + halb, y0: y - fs * .8, y1: y + fs * .35 };
    };
    var kasten = function (p, q) { return p && q && p.x0 < q.x1 && q.x0 < p.x1 && p.y0 < q.y1 && q.y0 < p.y1; };
    var kreis = function (b, c, r) { return b && Math.hypot(Math.max(b.x0, Math.min(c.x, b.x1)) - c.x, Math.max(b.y0, Math.min(c.y, b.y1)) - c.y) < r; };
    var runde = function (alle) {
      for (var schritt = 0; schritt < 400; schritt++) {
        var bewegt = false;
        for (var i = 0; i < haufen.length; i++) for (var j = i + 1; j < haufen.length; j++) {
          var A = haufen[i], B = haufen[j], a = mitte(A), b = mitte(B), ta = wort(A), tb = wort(B);
          if (Math.hypot(a.x - b.x, a.y - b.y) < A.cr + B.cr + R * FORM_LUFT || kasten(ta, tb) || kreis(ta, b, B.cr) || kreis(tb, a, A.cr)) {
            (alle ? haufen : [A, B]).forEach(function (h) { h.d += R * .1; });
            bewegt = true;
          }
        }
        if (!bewegt) break;
      }
    };
    haufen.forEach(function (h) { h.d = h.d0; });
    runde(false);
    if (gleich && haufen.length > 1) {
      var innen = Math.max.apply(null, haufen.map(function (h) { return h.d - h.cr; }));
      haufen.forEach(function (h) { h.d = innen + h.cr; });
      runde(true);
    }
    haufen.forEach(function (h) { h.c = mitte(h); h.wort = wort(h); });
  }
  /* Rahmen des Bildes um Ich, Formen und Wörter, mindestens W breit, damit wenige Menschen nicht riesig werden. */
  function rahmen(haufen, ME, R, W, px, mittig, unten) {
    var x0 = -ME, x1 = ME, y0 = -ME, y1 = ME, rand = R * FORM_RAND + 4;
    haufen.forEach(function (h) {
      h.lokal.forEach(function (p) {
        x0 = Math.min(x0, h.c.x + p.x - rand); x1 = Math.max(x1, h.c.x + p.x + rand);
        y0 = Math.min(y0, h.c.y + p.y - rand); y1 = Math.max(y1, h.c.y + p.y + rand + unten);
      });
      if (h.wort) { x0 = Math.min(x0, h.wort.x0); x1 = Math.max(x1, h.wort.x1); y0 = Math.min(y0, h.wort.y0); y1 = Math.max(y1, h.wort.y1); }
    });
    if (mittig) { x1 = Math.max(-x0, x1); x0 = -x1; }
    if (x1 - x0 + 2 * RAND < W) { var m = (x0 + x1) / 2; x0 = m - W / 2 + RAND; x1 = m + W / 2 - RAND; }
    var x = Math.floor(x0 - RAND), y = Math.floor(y0 - RAND);
    return { x: x, y: y, w: Math.ceil(x1 + RAND) - x, h: Math.ceil(y1 + RAND) - y };
  }
  /* Das ganze Bild: Lage von Ich, Formen, Menschen und Wörtern. Das Ich steht auf (0,0). */
  function bild(liste, view, kinds, px, nah) {
    var L = LAYOUTS[view === 'all' && nah ? 'nah' : view], aussen = L.R + L.ring * RINGE, R = aussen + 6;
    var mitWort = kinds.length > 0 && view !== 'kind', folge = mitWort ? kinds : [''], frei = FREI.slice(), belegt = {};
    folge.forEach(function (k) { if (fest(k)) belegt[RICHTUNG[k]] = 1; });
    var einzeln = folge.length === 1, dicht = einzeln && view === 'kind', ME = dicht ? L.R : Math.min(L.ME, R * 1.3);
    /* Mehr eigene Arten, als es freie Plätze gibt: Dann stehen alle gleichmässig rundum. */
    var rundum = folge.filter(function (k) { return !fest(k); }).length > FREI.filter(function (g) { return !belegt[g]; }).length;
    var haufen = folge.map(function (kind, nr) {
      var ms = kind ? liste.filter(function (e) { return e.p.kind === kind; }) : liste, grad = 90;
      if (!einzeln) { if (rundum) grad = nr * 360 / folge.length - 90; else if (fest(kind)) grad = RICHTUNG[kind]; else { while (frei.length > 1 && belegt[frei[0]]) frei.shift(); grad = frei.length > 1 ? frei.shift() : frei[0]; } }
      var w = grad * Math.PI / 180, lokal = waben(ms.length, R * WABE, w + Math.PI);
      if (dicht && lokal.length) {
        var xs = lokal.map(function (p) { return p.x; }), oben = Math.min.apply(null, lokal.map(function (p) { return p.y; }));
        var mx = (Math.min.apply(null, xs) + Math.max.apply(null, xs)) / 2;
        lokal = lokal.map(function (p) { return { x: p.x - mx, y: p.y - oben }; });
      }
      var cr = Math.max.apply(null, [0].concat(lokal.map(function (p) { return Math.hypot(p.x, p.y); }))) + R * FORM_RAND;
      return { kind: kind, ms: ms, w: w, lokal: lokal, cr: cr, d0: dicht ? ME + R * .55 + R * FORM_RAND : ME + R * 1.6 + cr };
    }).filter(function (h) { return h.ms.length; });
    /* Die Schrift hängt an der Breite des Bildes und die Breite an den Wörtern: sechs Durchgänge genügen.
       Eine Art gross: Unter jedem Kreis steht der Vorname, die Reihen rücken dafür um eine Zeile auseinander. */
    var fs = L.fs0, vb = { x: -L.W / 2, y: -L.W / 2, w: L.W, h: L.W }, unten = 0, enge = dicht && haufen[0] ? haufen[0].lokal : [];
    for (var pass = 0; pass < 6; pass++) {
      fs = Math.max(L.fs0, MIN_WORD * vb.w / px);
      if (dicht && haufen[0]) {
        var zeile = fs * 1.45, strecken = Math.max(1, (2 * aussen + zeile + 4) / (R * WABE * Math.sqrt(3) / 2));
        haufen[0].lokal = enge.map(function (p) { return { x: p.x, y: p.y * strecken }; });
        unten = Math.max(0, aussen + zeile + 8 - R * FORM_RAND);
      }
      verteilen(haufen, R, fs, mitWort, view === 'wide');
      vb = rahmen(haufen, ME, R, L.W, px, !dicht, unten);
    }
    var menschen = [], formen = haufen.map(function (h) {
      var mitten = h.lokal.map(function (p) { return { x: h.c.x + p.x, y: h.c.y + p.y }; });
      h.ms.forEach(function (e, i) { menschen.push({ i: e.i, p: e.p, x: f2(mitten[i].x), y: f2(mitten[i].y) }); });
      var pts = huelle(unten ? mitten.concat(mitten.map(function (q) { return { x: q.x, y: q.y + unten }; })) : mitten);
      var xs = mitten.map(function (q) { return q.x; }), ys = mitten.map(function (q) { return q.y; });
      return { kind: h.kind, n: h.ms.length, wort: h.wort, breite: f2(R * 2.7),
        d: 'M' + pts.map(function (q) { return f2(q.x) + ' ' + f2(q.y); }).join('L') + (pts.length > 2 ? 'Z' : pts.length === 1 ? 'L' + f2(pts[0].x + .1) + ' ' + f2(pts[0].y) : ''),
        box: [Math.min.apply(null, xs) - R * 1.4, Math.min.apply(null, ys) - R * 1.4, Math.max.apply(null, xs) + R * 1.4, Math.max.apply(null, ys) + R * 1.4] };
    });
    return { L: L, ME: ME, R: R, aussen: aussen, fs: fs, vb: vb, dicht: dicht, menschen: menschen, formen: formen };
  }

  /* ---------- Der Hang ----------
     Eine Erhebung ohne Rand und ohne Fläche: Licht fällt von links oben auf den weichen Hang, rechts unten liegt er im
     Halbschatten. Der Sand scheint durch. s ist die Breite des Hangs, beide Masse in Einheiten des Bildes. */
  function hang(id, vb, s) {
    var f = el('filter', { id: id, filterUnits: 'userSpaceOnUse', primitiveUnits: 'userSpaceOnUse', x: vb.x - 40, y: vb.y - 40, width: vb.w + 80, height: vb.h + 80, 'color-interpolation-filters': 'sRGB' });
    f.appendChild(el('feGaussianBlur', { in: 'SourceAlpha', stdDeviation: f2(s), result: 'weich' }));
    f.appendChild(el('feOffset', { in: 'weich', dx: f2(s * .8), dy: f2(s * .95), result: 'unten' }));
    f.appendChild(el('feOffset', { in: 'weich', dx: f2(-s * .8), dy: f2(-s * .8), result: 'oben' }));
    [['oben', 'unten', 'licht'], ['unten', 'oben', 'schatten']].forEach(function (z) {
      f.appendChild(el('feComposite', { in: z[0], in2: z[1], operator: 'arithmetic', k1: 0, k2: 1.4, k3: -1.4, k4: 0, result: z[2] }));
      f.appendChild(el('feFlood', { result: z[2] + '-farbe' }, 'umfeld__' + z[2]));
      f.appendChild(el('feComposite', { in: z[2] + '-farbe', in2: z[2], operator: 'in', result: z[2] + '-hang' }));
    });
    var m = el('feMerge', {}); m.appendChild(el('feMergeNode', { in: 'schatten-hang' })); m.appendChild(el('feMergeNode', { in: 'licht-hang' })); f.appendChild(m);
    return f;
  }

  var ICON = { prev: 'M14.5 6l-6 6 6 6', next: 'M9.5 6l6 6-6 6', close: 'M6.5 6.5l11 11M17.5 6.5l-11 11', minus: 'M6 12h12', plus: 'M6 12h12M12 6v12', go: 'M5 12h13M13 6.5l5.5 5.5-5.5 5.5' };
  function icon(name) { var s = el('svg', { viewBox: '0 0 24 24', 'aria-hidden': 'true' }, 'icon'); s.appendChild(el('path', { d: ICON[name] })); return s; }
  function iconButton(name, label, fn) {
    var b = tag('button', 'button button--secondary button--icon glow-edge'); b.type = 'button'; b.setAttribute('aria-label', label); b.appendChild(icon(name)); b.addEventListener('click', fn); return b;
  }
  /* Legende: die vier Töne als Knöpfe, ein Druck hebt einen Ton hervor. Die zwei Zeilen zum Strich stehen nur, wenn das Bild
     sie zeigt. Worte statt Zahlen. */
  function legende(waehlen) {
    var box = tag('div', 'umfeld__legende'), toene = tag('div', 'umfeld__toene'), zeilen = {};
    toene.setAttribute('role', 'group'); toene.setAttribute('aria-label', 'Was die Farben bedeuten');
    box.appendChild(tag('p', '', 'Jede Verbindung ist eine eigene Mischung. Mehr Farbe heisst mehr davon.'));
    var knoepfe = MI.toene.map(function (t) {
      var b = tag('button', 'umfeld__ton glow-edge'); b.type = 'button'; b.setAttribute('data-ton', t.ton); b.setAttribute('aria-pressed', 'false'); b.title = t.name + ' hervorheben';
      b.appendChild(punkt(t.ton)); b.appendChild(document.createTextNode(t.name)); b.addEventListener('click', function () { waehlen(t.ton); });
      toene.appendChild(b); return b;
    });
    box.appendChild(toene);
    [['strich', 'Ein gestrichelter Rand heisst, dass noch Antworten fehlen.'], ['offen', 'Ein grauer gestrichelter Kreis heisst, dass noch keine Rechnung möglich ist.']].forEach(function (z) { box.appendChild(zeilen[z[0]] = tag('p', '', z[1])); });
    return { box: box, knoepfe: knoepfe, zeilen: zeilen };
  }
  function punkt(ton) { var p = tag('span', 'umfeld__punkt'); p.setAttribute('aria-hidden', 'true'); p.style.setProperty('--punkt', 'var(--ton-' + ton + ')'); return p; }

  var count = 0;
  function mount(root, opts) {
    opts = opts || {};
    var uid = 'uf' + (++count), heading = /^h[1-6]$/.test(opts.heading) ? opts.heading : 'h2', link = opts.link || '../beziehungsraum/';
    var data = prepare(opts), PEOPLE = data.people, KINDS = data.kinds, GROUPED = data.grouped;
    var selected = -1, filter = 'all', ansicht = 'gruppen', ton = null, wieOffen = false, view = '', tall = false, zoom = 1, lastW = -1, masse = '', vorW = -1, api = { parts: {} };
    var calm = function () { return window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches; };
    if (root._umfeld) root._umfeld.unmount();
    root.classList.add('umfeld'); root.textContent = '';

    /* Aufbau: Bühne mit Umschalter, Filter, Bild, Zoom, nächstem Schritt und Legende, daneben oder darunter das Panel. */
    var stage = tag('div', 'umfeld__stage'), filterBar = tag('div', 'umfeld__filter segmented'), scene = tag('div', 'umfeld__scene'), blatt = tag('div', 'umfeld__blatt');
    filterBar.setAttribute('role', 'group'); filterBar.setAttribute('aria-label', 'Gruppe wählen'); filterBar.hidden = true;
    var kleiner = iconButton('minus', 'Bild verkleinern', function () { zoomTo(zoom / ZOOM_SCHRITT); }), groesser = iconButton('plus', 'Bild vergrössern', function () { zoomTo(zoom * ZOOM_SCHRITT); });
    var zoomBar = tag('div', 'umfeld__zoom'); zoomBar.setAttribute('role', 'group'); zoomBar.setAttribute('aria-label', 'Bildgrösse'); zoomBar.appendChild(kleiner); zoomBar.appendChild(groesser);
    var ansichtBar = tag('div', 'umfeld__ansicht segmented'); ansichtBar.setAttribute('role', 'group'); ansichtBar.setAttribute('aria-label', 'Ansicht wählen'); ansichtBar.hidden = !PEOPLE.length;
    var ansichten = [['gruppen', 'Gruppen'], ['mischung', 'Mischung']].map(function (a) {
      var b = tag('button', '', a[1]); b.type = 'button'; b.setAttribute('data-ansicht', a[0]); b.addEventListener('click', function () { setAnsicht(a[0]); }); ansichtBar.appendChild(b); return b;
    });
    scene.appendChild(blatt); stage.appendChild(ansichtBar); stage.appendChild(filterBar); stage.appendChild(scene); stage.appendChild(zoomBar);
    var action = null;
    if (opts.action && opts.action.label) {
      action = tag(opts.action.href ? 'a' : 'button', 'button umfeld__action', opts.action.label);
      if (opts.action.href) action.href = opts.action.href; else action.type = 'button';
      stage.appendChild(action);
    }
    var leg = legende(function (t) { ton = ton === t ? null : t; mark(); }); if (PEOPLE.length) stage.appendChild(leg.box);
    var panel = tag('div', 'umfeld__panel'), nav = tag('div', 'umfeld__nav'), current = tag(heading, 'umfeld__current'), knoepfe = tag('div', 'umfeld__knoepfe');
    var prev = iconButton('prev', '', function () { step(-1); }), next = iconButton('next', '', function () { step(1); }), zu = iconButton('close', '', function () { close(true); });
    zu.classList.add('umfeld__zu'); current.tabIndex = -1;
    [prev, next, zu].forEach(function (b) { b.classList.add('button--compact'); knoepfe.appendChild(b); }); prev.hidden = next.hidden = PEOPLE.length < 2;
    nav.appendChild(current); nav.appendChild(knoepfe);
    var pills = tag('div', 'umfeld__pills'), mix = tag('div', 'umfeld__mischung'), note = tag('p', 'secondary'), open = tag('a', 'button', 'Beziehungsraum öffnen ');
    open.appendChild(icon('go'));
    [nav, pills, mix, note, open].forEach(function (n) { panel.appendChild(n); });
    var live = tag('p', 'umfeld__live'); live.setAttribute('aria-live', 'polite');
    root.appendChild(stage); root.appendChild(panel); root.appendChild(live);

    /* Filterzeile: «Alle» und je eine vorhandene Art, einzeilig und wischbar. */
    var filterButtons = (GROUPED ? ['Alle'].concat(KINDS) : []).map(function (label, n) {
      var b = tag('button', '', label), key = n ? label : 'all'; b.type = 'button'; b.setAttribute('data-filter', key);
      b.addEventListener('click', function () { setFilter(key); });
      filterBar.appendChild(b); return b;
    });
    /* Weicher Rand als Hinweis, dass die Zeile weitergeht (Maske, keine Farbe). */
    function fadeFilter() {
      var max = filterBar.scrollWidth - filterBar.clientWidth, left = filterBar.scrollLeft;
      filterBar.style.setProperty('--fade-l', left > 1 ? '28px' : '0px');
      filterBar.style.setProperty('--fade-r', left < max - 1 ? '28px' : '0px');
    }
    filterBar.addEventListener('scroll', fadeFilter, { passive: true });
    /* Die gewählte Pille rollt in den sichtbaren Bereich der Zeile. Nur die Zeile scrollt, nie die Seite. */
    function markFilter() {
      filterBar.hidden = !tall || !GROUPED;
      filterButtons.forEach(function (b) { b.setAttribute('aria-pressed', String(b.getAttribute('data-filter') === filter)); });
      var b = filterButtons.filter(function (x) { return x.getAttribute('aria-pressed') === 'true'; })[0];
      if (b && !filterBar.hidden) {
        var pad = 12, l = b.offsetLeft, r = l + b.offsetWidth, v0 = filterBar.scrollLeft, w = filterBar.clientWidth, to = v0;
        if (l - pad < v0) to = Math.max(0, l - pad); else if (r + pad > v0 + w) to = r + pad - w;
        if (Math.abs(to - v0) >= 1) { if (api.ready && !calm()) filterBar.scrollTo({ left: to, behavior: 'smooth' }); else filterBar.scrollLeft = to; }
      }
      fadeFilter();
    }
    function setFilter(f) {
      if (f === filter) return;
      filter = f; zoom = 1;
      /* Das Panel folgt dem Filter, wie in der App: «Alle» schliesst es, steht nur ein Mensch in der Gruppe, ist er gleich offen. */
      var gruppe = PEOPLE.filter(function (p) { return p.kind === f; });
      if (selected >= 0 && PEOPLE[selected].kind !== f) close();
      draw(true);
      if (gruppe.length === 1 && selected < 0) select(PEOPLE.indexOf(gruppe[0]));
    }

    /* Ansicht wechseln: Das Bild steht danach wieder ganz da. Die Übersicht am Telefon zeigt niemanden einzeln, ist jemand
       offen, steht darum seine Art da. */
    function setAnsicht(a) {
      if (a === ansicht) return;
      ansicht = a; zoom = 1;
      if (a === 'gruppen' && tall && GROUPED && filter === 'all' && selected >= 0) filter = PEOPLE[selected].kind;
      draw(true);
    }

    /* Zoom: Das Blatt wird wirklich breiter gezeichnet, Linien und Schrift bleiben scharf. Die Mitte des Fensters bleibt stehen. */
    function zoomTo(wunsch) {
      var neu = wunsch < 1.05 ? 1 : Math.min(ZOOM_MAX, wunsch), alt = zoom;
      if (neu === alt) return;
      var mx = scene.clientWidth / 2, my = scene.clientHeight / 2, x = (scene.scrollLeft + mx) * neu / alt - mx, y = (scene.scrollTop + my) * neu / alt - my;
      zoom = neu; draw(); scene.scrollLeft = x; scene.scrollTop = y;
    }

    function draw(fade, nachziehen) {
      vorW = nachziehen ? lastW : -1;
      var fokus = blatt.contains(document.activeElement) ? document.activeElement.getAttribute('data-key') : null;
      view = !tall ? 'wide' : !GROUPED || filter !== 'all' ? 'kind' : 'all';
      if (view === 'kind' && PEOPLE.length && window.ElanumBeziehung && (GROUPED ? filter === RAUM_ART : PEOPLE.every(function (p) { return p.kind === RAUM_ART; }))) view = 'raum';
      if (ansicht === 'mischung' && PEOPLE.length) view = 'feld';
      scene.dataset.layout = tall ? 'tall' : 'wide'; scene.dataset.view = view;
      /* Die Höhe bleibt, bis das neue Bild steht: sonst springt die Seite an den Anfang. */
      blatt.style.minHeight = blatt.offsetHeight + 'px'; raeumeAus(); blatt.textContent = '';
      var liste = [];
      PEOPLE.forEach(function (p, i) { if (!tall || filter === 'all' || p.kind === filter) liste.push({ p: p, i: i }); });
      if (view === 'raum') raum(liste); else if (view === 'feld') feld(liste); else zeichne(liste);
      blatt.style.minHeight = '';
      zoomBar.hidden = view === 'raum' || view === 'feld' || !PEOPLE.length;
      ansichten.forEach(function (b) { b.setAttribute('aria-pressed', String(b.getAttribute('data-ansicht') === ansicht)); });
      /* Der Beziehungsraum zeigt keinen Ton, darum steht dort keine Legende. Das Feld erklärt den Strich selbst. */
      leg.box.hidden = view === 'raum';
      leg.zeilen.strich.hidden = view === 'feld' || !liste.some(function (e) { return e.p.mischung && !e.p.mischung.genau; });
      leg.zeilen.offen.hidden = view === 'feld' || !liste.some(function (e) { return !e.p.mischung; });
      kleiner.setAttribute('aria-disabled', String(zoom === 1)); groesser.setAttribute('aria-disabled', String(zoom === ZOOM_MAX));
      if (zoom > 1) { scene.dataset.zoom = ''; scene.tabIndex = 0; scene.setAttribute('role', 'region'); scene.setAttribute('aria-label', 'Vergrössertes Bild, mit den Pfeiltasten verschieben'); }
      else { delete scene.dataset.zoom; ['tabindex', 'role', 'aria-label'].forEach(function (a) { scene.removeAttribute(a); }); }
      if (fade && !calm()) { scene.classList.remove('is-fresh'); void scene.offsetWidth; scene.classList.add('is-fresh'); }
      mark(); markFilter();
      if (fokus) { var z = Array.prototype.filter.call(blatt.querySelectorAll('[data-key]'), function (n) { return n.getAttribute('data-key') === fokus; })[0]; if (z) z.focus({ preventScroll: true }); }
    }

    function raeumeAus() { if (window.ElanumBeziehung) (api.parts.people || []).forEach(function (q) { if (q.frame) window.ElanumBeziehung.unmount(q.frame); }); }
    /* Partnerschaft am Telefon: je Mensch ein Beziehungsraum. Der Knopf darüber trägt den Namen für Vorleser. */
    function raum(liste) {
      blatt.style.width = ''; scene.style.removeProperty('--umfeld-seite');
      api.parts = { view: 'raum', me: null, forms: [], people: liste.map(function (e) {
        var box = tag('div', 'umfeld__raum'), frame = tag('div', 'relationship-frame');
        frame.setAttribute('data-beziehung', ''); frame.setAttribute('aria-hidden', 'true'); frame.setAttribute('data-freiraum', 'aus');
        if (!e.p.complete) frame.setAttribute('data-offen', '');
        frame.appendChild(el('svg', { viewBox: '0 0 720 400', 'aria-hidden': 'true' }));
        [['a', 'Du'], ['b', vorname(e.p.name)]].forEach(function (z) { var l = tag('div', 'relationship-label', z[1]); l.setAttribute('data-person', z[0]); frame.appendChild(l); });
        var b = knopf(e, 'umfeld__raum-knopf');
        box.appendChild(frame); box.appendChild(b); blatt.appendChild(box);
        window.ElanumBeziehung.mount(frame);
        window.ElanumBeziehung.set(frame, { proximity: e.p.proximity, resonance: stufe(e.p) * 20, openness: e.p.openness }, true);
        return { index: e.i, person: e.p, frame: frame, rand: null, contour: null, name: b };
      }) };
    }
    function knopf(e, cls) {
      var b = tag('button', cls); b.type = 'button'; b.setAttribute('data-key', 'm' + e.i); b.setAttribute('aria-expanded', 'false');
      b.setAttribute('aria-label', e.p.name + ', ' + words(e.p));
      b.addEventListener('click', function () { if (selected === e.i) close(); else select(e.i); });
      return b;
    }

    /* Der Kreis eines Menschen: aussen der farbige Sand seiner Mischung, darin die Erhebung mit der Initiale. */
    function scheibe(p, breite) {
      var s = tag('span', 'umfeld__scheibe'); s.setAttribute('aria-hidden', 'true');
      if (p.mischung) s.appendChild(MI.rand(p.mischung, breite));
      var kern = tag('span', 'umfeld__kern'); kern.style.setProperty('--kern', f2((1 - breite) * 100) + '%'); s.appendChild(kern);
      return s;
    }

    /* «Mischung»: alle Menschen im Feld zwischen den vier Tönen, in der Reihenfolge des Eintrags. So verschiebt ein neuer
       Mensch niemanden. Unter «Alle» ist am Telefon nur für Initialen Platz. */
    function feld(liste) {
      blatt.style.width = '';
      var rem = (parseFloat(getComputedStyle(document.documentElement).fontSize) || 16) / 16, breit = lastW = scene.getBoundingClientRect().width;
      var kurz = tall && GROUPED && filter === 'all', drin = liste.filter(function (e) { return e.p.mischung; }).sort(function (a, b) { return a.p.nr - b.p.nr; }), ohne = liste.filter(function (e) { return !e.p.mischung; });
      var B = MI.feld(drin.map(function (e) { return { text: vorname(e.p.name), ort: e.p.mischung.ort }; }), { breite: (breit || 358) / rem, kurz: kurz });
      var box = tag('div', 'umfeld__feld'), sand = tag('div', 'umfeld__sand'); sand.style.setProperty('--seite', f2(B.breite / B.hoehe * 1000) / 1000);
      var korn = tag('span', 'umfeld__korn'); korn.setAttribute('aria-hidden', 'true'); sand.appendChild(korn);
      box.setAttribute('role', 'group'); box.setAttribute('aria-label', 'Deine Menschen zwischen Vertrautheit, Freiraum, Anregung und Ergänzung');
      var ecken = function (y) {
        var z = tag('div', 'umfeld__ecken');
        MI.toene.filter(function (t) { return t.y === y; }).sort(function (a, b) { return a.x - b.x; }).forEach(function (t) { var e = tag('span', 'umfeld__ecke'); e.appendChild(punkt(t.ton)); e.appendChild(document.createTextNode(t.name)); z.appendChild(e); });
        return z;
      };
      var people = drin.map(function (e, n) {
        var b = knopf(e, 'umfeld__schild' + (kurz ? ' umfeld__schild--kurz' : '')), o = B.plaetze[n];
        b.style.left = f2(o.x) + '%'; b.style.top = f2(o.y) + '%'; b.style.width = f2(o.w / 16) + 'rem';
        b.appendChild(scheibe(e.p, RAND_BREITE)); b.appendChild(tag('span', kurz ? 'umfeld__initiale' : 'umfeld__rufname', kurz ? initialen(e.p.name) : vorname(e.p.name)));
        sand.appendChild(b); return { index: e.i, person: e.p, rand: b, contour: null, name: b };
      });
      box.appendChild(ecken(0)); box.appendChild(sand); box.appendChild(ecken(4)); blatt.appendChild(box);
      var saetze = tag('div', 'umfeld__saetze'); blatt.appendChild(saetze);
      saetze.appendChild(tag('p', '', 'Je näher bei einer Ecke, desto mehr davon steckt in eurer Verbindung. Die meisten liegen dazwischen.'));
      if (drin.some(function (e) { return !e.p.mischung.genau; })) saetze.appendChild(tag('p', '', 'Bei einem gestrichelten Rand fehlen noch Antworten. Der Platz kann sich ändern.'));
      if (ohne.length) {
        var o = tag('p', '', 'Noch ohne Platz im Feld: ');
        ohne.forEach(function (e, n) {
          if (n) o.appendChild(document.createTextNode(n === ohne.length - 1 ? ' und ' : ', '));
          var b = knopf(e, 'umfeld__ohne'); b.textContent = e.p.name; o.appendChild(b); people.push({ index: e.i, person: e.p, rand: null, contour: null, name: b });
        });
        saetze.appendChild(o);
      }
      var wie = tag('details', 'umfeld__wie'), kopf = tag('summary', '', 'So entsteht der Platz '); kopf.setAttribute('data-key', 'wie'); kopf.appendChild(icon('next')); wie.appendChild(kopf);
      ['Links stehen Menschen, mit denen dich eine gemeinsame Richtung verbindet, rechts solche mit eigenen Zielen. Dafür zählen Werte, Persönlichkeit und Lebensrichtung.',
        'Oben stehen Menschen, mit denen du ähnlich umgehst, unten solche, die es auf ihre Art tun. Dafür zählen Astrologie, Human Design, Numerologie, Bindungsstil, Nähe & Zuneigung und Konfliktstil.',
        'Gezählt wird nur, was ihr beide ausgefüllt habt. Deine Einschätzung zählt halb.'].forEach(function (t) { wie.appendChild(tag('p', '', t)); });
      wie.open = wieOffen; wie.addEventListener('toggle', function () { wieOffen = wie.open; });
      saetze.appendChild(wie);
      api.parts = { me: null, forms: [box], people: people, view: 'feld' };
    }

    function zeichne(liste) {
      /* lastW bleibt 0, solange der Baustein verborgen ist: Er zeichnet sich neu, sobald er sichtbar wird. */
      var breit = lastW = scene.getBoundingClientRect().width; breit = breit || LAYOUTS[view].px0;
      var gross = zoom >= 2, B = bild(liste, view, view === 'kind' ? [] : KINDS, breit, gross), vb = B.vb, L = B.L, px = breit * zoom / vb.w, e1 = 1 / px;   /* e1: ein Pixel in Einheiten des Bildes */
      var punkte = view === 'all' && !gross;
      var fx = function (x) { return f2((x - vb.x) / vb.w * 100) + '%'; }, fy = function (y) { return f2((y - vb.y) / vb.h * 100) + '%'; };
      var setz = function (n, x, y, w, h) { n.style.left = fx(x); n.style.top = fy(y); if (w) n.style.width = f2(w / vb.w * 100) + '%'; if (h) n.style.height = f2(h / vb.h * 100) + '%'; blatt.appendChild(n); return n; };
      blatt.style.width = zoom * 100 + '%'; scene.style.setProperty('--umfeld-seite', f2(vb.w / vb.h * 100) / 100);
      /* So breit muss das Bild sein, damit die Mitten zweier Nachbarn 44 px auseinander stehen. */
      scene.style.setProperty('--umfeld-min', Math.ceil(44 * vb.w / (B.R * WABE)) + 'px');
      /* Vergrössert wachsen die Wörter nur wenig mit. */
      var fsWort = B.fs * Math.min(zoom, 1.3) / zoom;

      var svg = el('svg', { viewBox: [vb.x, vb.y, vb.w, vb.h].join(' '), 'aria-hidden': 'true' }, 'umfeld__svg'), defs = el('defs', {});
      svg.appendChild(defs);
      defs.appendChild(hang(uid + '-form', vb, Math.min(7 * e1, B.R * .24)));
      defs.appendChild(hang(uid + '-ich', vb, Math.min(7 * e1, B.ME * .2)));
      /* Formen: eine Spur heller als der Sand, der Hang ringsum. */
      var hell = el('g', {}, 'umfeld__flaechen'), rand = el('g', { filter: 'url(#' + uid + '-form)' }, 'umfeld__formen'), woerter = el('g', {}, 'umfeld__woerter');
      B.formen.forEach(function (w) {
        hell.appendChild(el('path', { d: w.d, 'stroke-width': w.breite })); rand.appendChild(el('path', { d: w.d, 'stroke-width': w.breite, style: '--innen:' + f2(w.breite - 3 * e1) + 'px' }));
        if (w.wort) { var t = el('text', { x: f2(w.wort.x), y: f2(w.wort.y), 'font-size': f2(fsWort), 'text-anchor': 'middle' }, 'umfeld__kind'); t.textContent = w.kind; woerter.appendChild(t); }
      });
      svg.appendChild(hell); svg.appendChild(rand); svg.appendChild(woerter);
      var linien = el('g', {}, 'umfeld__contours'), breite = punkte ? RAND_KLEIN : RAND_BREITE;
      var ichG = el('g', { filter: 'url(#' + uid + '-ich)' }, 'umfeld__hoehen'), me = el('circle', { cx: 0, cy: 0, r: f2(B.ME * .94) }, 'umfeld__me');
      ichG.appendChild(me); svg.appendChild(ichG); svg.appendChild(linien);

      /* Eine Linie steht nur ohne Rechnung (grau, gestrichelt) und um den gewählten Menschen, ausserhalb seines Rands. */
      var people = B.menschen.map(function (m) {
        var offen = null, contour = el('circle', { cx: m.x, cy: m.y, r: f2(B.aussen + 4) }, 'umfeld__contour');
        if (!m.p.mischung) { offen = el('circle', { cx: m.x, cy: m.y, r: f2(B.aussen - 1) }, 'umfeld__contour is-offen'); linien.appendChild(offen); }
        linien.appendChild(contour);
        return { index: m.i, person: m.p, rand: offen, contour: contour, x: m.x, y: m.y, name: null };
      });
      wellen(B, breit * zoom);
      blatt.appendChild(svg);

      var ich = setz(tag('span', 'umfeld__name umfeld__name--me', 'Ich'), 0, 0); ich.style.fontSize = f2(Math.max(15, Math.min(28, 2 * B.ME * px * .36))) + 'px';
      if (punkte) {
        /* Übersicht am Telefon: je Form ein Knopf über der Form, mindestens 44 px. */
        var min = 44 * e1;
        B.formen.forEach(function (w) {
          if (!w.kind) return;
          var b = w.box, mx = (b[0] + b[2]) / 2, my = (b[1] + b[3]) / 2, bw = Math.max(min, b[2] - b[0]), bh = Math.max(min, b[3] - b[1]);
          var n = tag('button', 'umfeld__group'); n.type = 'button'; n.setAttribute('data-kind', w.kind); n.setAttribute('data-key', 'g' + w.kind);
          n.setAttribute('aria-label', w.kind + ', ' + w.n + (w.n === 1 ? ' Mensch' : ' Menschen') + ', öffnen');
          n.addEventListener('click', function () { setFilter(w.kind); var b = filterButtons.filter(function (x) { return x.getAttribute('data-filter') === w.kind; })[0]; if (b) b.focus({ preventScroll: true }); });
          setz(n, mx - bw / 2, my - bh / 2, bw, bh);
        });
        people.forEach(function (q) { var s = scheibe(q.person, breite); q.scheibe = setz(s, q.x - B.aussen, q.y - B.aussen, 2 * B.aussen, 2 * B.aussen); });
      } else people.forEach(function (q) {
        var b = knopf({ p: q.person, i: q.index }, 'umfeld__name umfeld__pick'), text = initialen(q.person.name), kern = 2 * B.aussen * (1 - breite) * px, g = Math.max(2 * B.aussen, 44 * e1), s = scheibe(q.person, breite);
        s.style.width = f2(2 * B.aussen / g * 100) + '%'; b.appendChild(s);
        /* Passt die Initiale nur kleiner als 13 px, steht ein Punkt da. Der Name steht im Knopf und im Panel. */
        var passt = kern / (text.length > 1 ? 1.9 : 1.12), t = tag('span', passt < 13 ? 'umfeld__klein' : 'umfeld__initiale', passt < 13 ? '' : text);
        if (passt >= 13) t.style.fontSize = 'min(' + f2(passt) + 'px,max(var(--size-label),' + f2(Math.min(24, kern * .4) / 16) + 'rem))';
        b.appendChild(t); setz(b, q.x - g / 2, q.y - g / 2, g, g); q.name = b;
        if (B.dicht) { var v = tag('span', 'umfeld__vorname', vorname(q.person.name)); v.setAttribute('aria-hidden', 'true'); v.style.fontSize = f2(fsWort * px) + 'px'; setz(v, q.x, q.y + B.aussen + B.fs * .15, B.R * WABE - 12); q.label = v; }
      });
      api.parts = { svg: svg, me: me, forms: [hell, rand, woerter], people: people, view: view };
    }

    /* Sandwellen: Sie gehen vom Ich aus. Die Maske lässt sie vor Formen und Wörtern weich auslaufen. Sie ist ein kleines SVG
       mit denselben Formen, im selben Koordinatensystem wie das Bild. Im CSS stehen Bild, Grösse (--wellen-breite, in
       Breiten der Szene) und der Rand. */
    function wellen(B, px) {
      var w = tag('div', 'umfeld__wellen'); w.setAttribute('aria-hidden', 'true');
      w.style.left = f2(-B.vb.x / B.vb.w * 100) + '%'; w.style.top = f2(-B.vb.y / B.vb.h * 100) + '%';
      blatt.appendChild(w);
      /* Am Telefon laufen die Wellen über den Bildschirm hinaus. Sonst enden sie weich vor dem Rand der Seite: Ihre Fläche
         wird schmaler, die Zeichnung behält ihre Grösse. */
      var kasten = w.getBoundingClientRect(), weich = 9 * B.vb.w / px;
      if (!tall) {
        var seite = root.getBoundingClientRect(), mx = kasten.left + kasten.width / 2, weit = Math.min(kasten.width / 2, mx - seite.left + 20, seite.right + 20 - mx);
        w.style.width = Math.max(0, Math.round(2 * weit)) + 'px'; w.style.setProperty('--wellen-bild', Math.round(kasten.width * 2.6) + 'px');
        kasten = w.getBoundingClientRect();
      }
      var kante = kasten.width / px * B.vb.w || B.vb.w * 2;
      w.style.setProperty('--wellen-oben', f2((.5 + B.vb.y / kante) * 100) + '%');
      var teile = B.formen.map(function (o) {
        return '<path d="' + o.d + '" stroke-width="' + f2(o.breite + weich * 2) + '"/>' + (o.wort ? '<rect x="' + f2(o.wort.x0 - weich) + '" y="' + f2(o.wort.y0 - weich) + '" width="' + f2(o.wort.x1 - o.wort.x0 + 2 * weich) + '" height="' + f2(o.wort.y1 - o.wort.y0 + 2 * weich) + '" rx="' + f2(weich * 2) + '"/>' : '');
      }).join('');
      var q = f2(-kante / 2), voll = '<rect x="' + q + '" y="' + q + '" width="' + f2(kante) + '" height="' + f2(kante) + '"';
      var s = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="' + [q, q, f2(kante), f2(kante)].join(' ') + '"><defs><filter id="b" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="' + f2(weich) + '"/></filter>' +
        '<mask id="m" maskUnits="userSpaceOnUse" x="' + q + '" y="' + q + '" width="' + f2(kante) + '" height="' + f2(kante) + '">' + voll + ' fill="white"/><g filter="url(#b)" fill="black" stroke="black" stroke-linejoin="round" stroke-linecap="round">' + teile + '</g></mask></defs>' + voll + ' mask="url(#m)"/></svg>';
      w.style.setProperty('--wellen-frei', 'url("data:image/svg+xml,' + encodeURIComponent(s) + '")');
    }

    function mark() {
      (api.parts.people || []).forEach(function (q) {
        var on = q.index === selected;
        [q.contour, q.name, q.label].forEach(function (n) { if (n) n.classList.toggle('is-active', on); });
        /* Ein Ton ist hervorgehoben: Wer ihn nicht im Rand trägt, tritt zurück. */
        var leise = !!ton && !(q.person.mischung && q.person.mischung.rand.some(function (e) { return e.ton === ton; }));
        [q.name, q.label, q.rand, q.scheibe].forEach(function (n) { if (n) n.classList.toggle('is-leise', leise); });
        if (q.name) q.name.setAttribute('aria-expanded', String(on));
      });
      root.toggleAttribute('data-ton', !!ton);
      leg.knoepfe.forEach(function (b) { b.setAttribute('aria-pressed', String(b.getAttribute('data-ton') === ton)); });
    }
    function step(d) { var i = ((selected + d) % PEOPLE.length + PEOPLE.length) % PEOPLE.length; select(i); }
    function select(i) {
      if (!PEOPLE.length) return;
      selected = i = ((i % PEOPLE.length) + PEOPLE.length) % PEOPLE.length;
      var p = PEOPLE[i], n = PEOPLE.length, vor = PEOPLE[(i + n - 1) % n], nach = PEOPLE[(i + 1) % n];
      current.textContent = p.name; pills.textContent = '';
      [p.kind, p.role].forEach(function (t) { if (t) pills.appendChild(tag('span', 'element-chip umfeld__pill', t)); });
      zeigeMischung(p); note.textContent = p.note; note.hidden = !p.note || !!p.mischung;
      open.href = link + '?person=' + encodeURIComponent(p.name) + '&proximity=' + p.proximity + '&resonance=' + p.resonance + '&openness=' + p.openness;
      prev.setAttribute('aria-label', 'Vorheriger Mensch: ' + vor.name); next.setAttribute('aria-label', 'Nächster Mensch: ' + nach.name); zu.setAttribute('aria-label', p.name + ' schliessen');
      /* Gehört der Mensch zu einer anderen Art, wechselt der Filter mit (nur am Telefon). Im Feld steht er unter «Alle» schon einzeln da. */
      if (tall && GROUPED && filter !== p.kind && !(ansicht === 'mischung' && filter === 'all')) { filter = p.kind; zoom = 1; panelZeigen(true); draw(true); } else { panelZeigen(true); mark(); }
      if (api.ready) panel.scrollIntoView({ block: 'nearest', behavior: calm() ? 'auto' : 'smooth' });
      if (api.ready) live.textContent = 'Du und ' + p.name + ', ' + words(p);
    }
    /* «Eure Mischung» im Panel: Titel, je Ton ein Satz, zuletzt worauf ihr achten könnt. */
    function zeigeMischung(p) {
      var m = p.mischung, t = MI.texte(m), unter = 'h' + Math.min(6, Number(heading.slice(1)) + 1);
      mix.textContent = ''; mix.hidden = !m; if (!m) return;
      var kopf = tag('div', 'umfeld__mischung-kopf'), bild = scheibe(p, RAND_BREITE), wort = tag('div', '');
      bild.appendChild(tag('span', 'umfeld__initiale', initialen(p.name)));
      wort.appendChild(tag(unter, 'umfeld__etikett', 'Eure Mischung')); wort.appendChild(tag('p', 'umfeld__mischung-titel', MI.titel(m)));
      kopf.appendChild(bild); kopf.appendChild(wort); mix.appendChild(kopf);
      if (!m.genau) mix.appendChild(tag('p', 'secondary', 'Ein gestrichelter Rand heisst, dass noch Antworten fehlen.'));
      if (t.toene.length) {
        var ul = tag('ul', 'umfeld__saetze-toene'); ul.setAttribute('role', 'list');
        t.toene.forEach(function (x) { var li = tag('li'), w = tag('span'); li.appendChild(punkt(x.ton)); w.appendChild(tag('strong', '', x.name + ' ')); w.appendChild(document.createTextNode(x.satz)); li.appendChild(w); ul.appendChild(li); });
        mix.appendChild(ul);
      }
      if (t.rat) { mix.appendChild(tag('h' + Math.min(6, Number(unter.slice(1)) + 1), 'umfeld__etikett umfeld__etikett--rat', 'Darauf könnt ihr achten')); mix.appendChild(tag('p', 'secondary', t.rat)); }
    }
    function close(fokus) {
      var i = selected; selected = -1; panelZeigen(false); mark(); live.textContent = '';
      if (!fokus) return;
      var q = (api.parts.people || []).filter(function (x) { return x.index === i; })[0], ziel = q && q.name || filterBar.querySelector('[aria-pressed=true]');
      if (ziel) ziel.focus({ preventScroll: true });
    }
    function panelZeigen(an) { panel.hidden = !an; if (action) action.hidden = an; root.toggleAttribute('data-gewaehlt', an); layout(); }

    /* Hochformat, wenn der Baustein schmaler als 520 px ist. Zwei Spalten, sobald der Baustein mindestens 54rem breit ist und jemand gewählt ist,
       gemessen an ihm selbst: Im Rahmen der App steht daneben die Seitenleiste. */
    function layout() {
      var rem = parseFloat(getComputedStyle(document.documentElement).fontSize) || 16, breite = root.getBoundingClientRect().width;
      root.toggleAttribute('data-breit', breite >= 54 * rem);
      return breite > 0 && breite < 520;
    }
    panel.hidden = true;
    tall = layout(); draw();
    api.ready = true;
    /* Die Wellen laufen einmal beim Einstieg, danach liegt der Sand still, auch wenn das Bild neu gezeichnet wird. */
    function steht(e) { if (e.animationName === 'wellen-lauf') root.setAttribute('data-steht', ''); }
    root.addEventListener('animationend', steht);
    var groesse = window.ResizeObserver ? new ResizeObserver(function () {
      var t = layout(), w = scene.getBoundingClientRect().width, m = [root.clientWidth, window.innerHeight, getComputedStyle(document.documentElement).fontSize].join('/');
      /* Verborgen, zum Beispiel hinter einem Reiter: Alles bleibt, wie es war. */
      if (!root.clientWidth) return;
      if (m !== masse) { masse = m; vorW = -1; }
      /* Das Seitenverhältnis folgt der Wortgrösse und die Breite dem Seitenverhältnis. Kehrt bei gleichem
         Platz die vorletzte Breite zurück, bleibt das Bild darum stehen, sonst schaukelten sich beide endlos auf. */
      if (t !== tall || (view !== 'raum' && Math.abs(w - lastW) > .5 && Math.abs(w - vorW) > .5)) {
        /* Der Filter bleibt. Nur wenn das hohe Bild den gewählten Menschen sonst nicht zeigte, wechselt er auf dessen Art. */
        if (t !== tall) { tall = t; zoom = 1; if (t && GROUPED && selected >= 0 && !(ansicht === 'mischung' && filter === 'all')) filter = PEOPLE[selected].kind; }
        draw(false, true);
      } else fadeFilter();
    }) : null;
    if (groesse) groesse.observe(root);
    api.select = select; api.close = close;
    api.unmount = function () {
      if (groesse) groesse.disconnect();
      root.removeEventListener('animationend', steht); raeumeAus();
      if (root._umfeld !== api) return;
      root.textContent = '';
      ['data-gewaehlt', 'data-breit', 'data-steht', 'data-ton'].forEach(function (a) { root.removeAttribute(a); });
      delete root._umfeld;
    };
    root._umfeld = api;
    return api;
  }
  window.ElanumUmfeld = { mount: mount, people: SAMPLE, kinds: DEFAULT_KINDS };
})();
