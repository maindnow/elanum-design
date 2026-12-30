/* ============================================================
   ELANUM Fächer
   In der Mitte das Resonanzrad, darum ein Fächer je Mensch. Er zeigt acht Eigenschaften, die aus den neun
   Elementen des Rads entstehen. Dasselbe Bild steht an jedem Ort: im Profil, im Umfeld, zu zweit, bei der
   Arbeit, bei einem Kind und im Dating (Chris Beyeler, 29.12.2026: «Soll alles gleich aussehen»).

   BEDEUTUNG
   - Der Fächer ist eine schwingende Saite mit acht gleich breiten Bäuchen, einer je Eigenschaft. Die Breite sagt
     nie etwas aus. Etwas aussagen kann erst der Abstand zwischen zwei Fächern: eng heisst ähnlich, weit heisst
     verschieden. Kein Ende ist besser.
   - Dein Fächer ist blau bis violett, in Legende und Auswahl steht dafür ein Punkt. Der Fächer aller anderen ist
     rosa bis pink, dafür steht ein Quadrat. So trägt nie die Farbe allein.
   - Zwei Menschen liegen aufeinander auf derselben Bahn, ihre Bäuche liegen abwechselnd oben.
   - Drei Stände je Eigenschaft. Beantwortet: der Bauch ist offen. Erst Geburt: eine feine Linie, die Saite in
     Ruhe. Ohne Angabe oder hier nicht gezeigt: Punkte innen am Rad.
   - Die acht Eigenschaften stehen immer am selben Platz, «Nähe» rechts oben, dann im Uhrzeigersinn.
   - Bei Austausch, Neugier, Tatkraft und Richtung liegt das andere Wort aussen (aussen: 0). So stehen innen und
     aussen gleich starke Wörter, und «aussen» liest sich nie als «mehr».

   GEOMETRIE, auf einer Fläche von 340 × 340
   Rad bis Radius 90, die Bahn von 97 bis 144, ein Bauch ist an der dicksten Stelle 13 breit. Die Lage auf der Bahn
   ist 0,1 + 0,85 × Stufe ÷ 8. Der Rand folgt R(g) ± 6,5 × sin(4g), g ist der Winkel in Grad. Durch die acht Lagen
   läuft eine geschlossene Kurve, die nie über einen Wert hinausschwingt.

   EIN FÄCHER ist eine Liste mit acht Einträgen, in der Reihenfolge von ElanumFaecher.eigenschaften:
     { stand: 'antwort' | 'geburt' | 'leer' | 'zu', stufe: 0 bis 8 }
     Die Stufe gehört zu 'antwort' und 'geburt'. 0 bis 2 ist das erste Wort, 4 das mittlere, 6 bis 8 das letzte.
     Eine Gruppe kann auch dazwischen liegen. 'zu' heisst: Dieser Ort zeigt die Eigenschaft nicht.
     Der Baustein rechnet keine Eigenschaft aus. Die Rechnung gehört auf den Server der App.

   API
     ElanumFaecher.mount(el, { waehlen: function (id) {}, klein: false })   gibt { set(zustand), el } zurück.
        waehlen meldet die getippte Eigenschaft. klein: nur Rad und dein Fächer, ohne Wörter und Bedienung.
     set({ du, andere, name, gewaehlt, quelle, elemente, fern, grund, wechsel })
        du, andere: Fächer. Einer genügt. name: Name des anderen Menschen.
        gewaehlt: id der Eigenschaft. Ihr Wort steht kräftig, dazu kommen Punkt und Quadrat.
        quelle: true lässt im Rad nur die Elemente kräftig, aus denen die gewählte Eigenschaft entsteht.
        elemente: ids der ausgefüllten Elemente im Rad (Vorgabe: alle neun).
        fern: ids, die an diesem Ort nicht zählen. grund: der Satz dazu für Vorleseprogramme.
        wechsel: 'sofort', 'ruecken' (Vorgabe, --motion-move) oder 'oeffnen' (nach dem Match, zweimal
        --motion-reveal). Das erste Bild steht sofort, ausser bei 'oeffnen'.
     ElanumFaecher.zeichen(faecher, { name, gruppe, wer })   kleiner Fächer für eine Übersicht, als HTML. In der Mitte
        die Initiale, mit gruppe: true drei Punkte. wer: 'du' oder 'andere' (Vorgabe).
     ElanumFaecher.gruppe([faecher, …])   der mittlere Mensch je Eigenschaft, als Fächer.
     ElanumFaecher.legende({ du, andere, name, abstand })   die Legende als HTML. abstand: true erklärt eng und weit.
     ElanumFaecher.marke(wer)   Punkt oder Quadrat als HTML.
     ElanumFaecher.wort(id, stufe), lage(stufe)   das Wort und seine Lage: 0 erstes, 1 mittleres, 2 letztes.
   Namen werden als Text gesetzt, nie als HTML.
   Braucht resonanzrad.js und resonanzrad.css. Klassisches Skript, damit es auch unter file:// lädt.
   ============================================================ */
(function () {
  'use strict';

  /* felder: die Elemente des Resonanzrads, aus denen die Eigenschaft entsteht. aussen: welches Wort aussen liegt. */
  var EIGENSCHAFTEN = [
    { id: 'nae', name: 'Nähe', worte: ['braucht Raum', 'mag beides', 'sucht Nähe'], aussen: 2, felder: ['astrology', 'numerology', 'values', 'attachment', 'closeness'] },
    { id: 'mit', name: 'Mitgefühl', worte: ['sachlich', 'abwägend', 'einfühlsam'], aussen: 2, felder: ['astrology', 'human-design', 'personality', 'values', 'conflict'] },
    { id: 'aus', name: 'Austausch', worte: ['ruhig', 'zugänglich', 'gesellig'], aussen: 0, felder: ['astrology', 'numerology', 'personality'] },
    { id: 'neu', name: 'Neugier', worte: ['bodenständig', 'beweglich', 'ideenreich'], aussen: 0, felder: ['astrology', 'personality', 'values'] },
    { id: 'tat', name: 'Tatkraft', worte: ['abwartend', 'je nach Lage', 'anpackend'], aussen: 0, felder: ['astrology', 'numerology', 'human-design', 'values', 'conflict'] },
    { id: 'ric', name: 'Richtung', worte: ['suchend', 'unterwegs', 'zielbewusst'], aussen: 0, felder: ['human-design', 'direction'] },
    { id: 'bes', name: 'Beständigkeit', worte: ['spontan', 'flexibel', 'strukturiert'], aussen: 2, felder: ['astrology', 'numerology', 'personality', 'values'] },
    { id: 'gel', name: 'Gelassenheit', worte: ['empfindsam', 'achtsam', 'gelassen'], aussen: 2, felder: ['human-design', 'personality', 'attachment'] }
  ];
  var N = 8, SCHRITT = 45, GRAD = Math.PI / 180;

  var CFG = {
    flaeche: 340,
    innen: 97, ring: 47,                 /* die Bahn beginnt bei 97 und ist 47 breit */
    lageInnen: .1, lageAussen: .95,      /* Mitte des Bauchs auf der Bahn, 0 innen bis 1 aussen */
    leer: .03,                           /* ohne Angabe: Punkte direkt am Rad */
    bauch: 13, rand: 1.7, faden: .8, faeden: 5,
    linie: 1.5, hof: 4, punkt: 1.2, punktAbstand: 5.8,
    wortOben: 155, wortUnten: 165,       /* Grundlinie der acht Wörter */
    knopf: 132                           /* Mitte der Tippfläche */
  };
  /* Der kleine Fächer in der Übersicht: dieselben Verhältnisse auf 96 × 96 */
  var ZEICHEN = { mitte: 48, innen: 29.9, ring: 14.5, bauch: 5.6, faeden: 2, strich: .8 };
  /* Deine Mitte in der Übersicht: dieselben Masse wie gross, nur kräftigere Linien */
  var KLEIN = { bauch: 14.5, faeden: 3, strich: 1.7 };

  var STAND = { antwort: 2, geburt: 1, leer: 0, zu: 0 };
  var nummer = 0;

  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function platz(id) { for (var i = 0; i < N; i++) if (EIGENSCHAFTEN[i].id === id) return i; return -1; }
  function lage(stufe) { return stufe < 3 ? 0 : stufe > 5 ? 2 : 1; }
  function wort(id, stufe) { return EIGENSCHAFTEN[platz(id)].worte[lage(stufe)]; }
  function ruhig() { return matchMedia('(prefers-reduced-motion: reduce)').matches || document.body.getAttribute('data-motion') === 'off'; }
  function dauer(name) { var w = getComputedStyle(document.documentElement).getPropertyValue(name).trim(), z = parseFloat(w) || 0; return /[^m]s$/.test(w) ? z * 1000 : z; }

  /* ---------- Geometrie ---------- */
  function punkt(r, g, m) { return [m + r * Math.sin(g * GRAD), m - r * Math.cos(g * GRAD)]; }
  function zahl(p) { return p[0].toFixed(1) + ' ' + p[1].toFixed(1); }

  /* Ort auf der Bahn, 0 innen bis 1 aussen */
  function ort(i, e) {
    if (!STAND[e.stand]) return CFG.leer;
    var s = EIGENSCHAFTEN[i].aussen === 0 ? 8 - e.stufe : e.stufe;
    return CFG.lageInnen + (CFG.lageAussen - CFG.lageInnen) * s / 8;
  }
  function form(faecher) { return faecher && { ort: faecher.map(function (e, i) { return ort(i, e); }), stand: faecher.map(function (e) { return STAND[e.stand]; }) }; }
  /* Zwischenbild: jeder Wert gleitet für sich. Fehlt das alte Bild, beginnt alles bei null. */
  function mischen(a, b, t) {
    if (!b) return null;
    var gleiten = function (k) { return b[k].map(function (x, i) { var v = a ? a[k][i] : 0; return v + (x - v) * t; }); };
    return { ort: gleiten('ort'), stand: gleiten('stand') };
  }

  /* Weich durch gleich verteilte Werte, ohne über einen Wert hinauszuschwingen (monotone Hermite-Kurve, geschlossen).
     versetzt: Der erste Wert liegt in der Mitte seines Abschnitts statt bei null Grad. */
  function weich(werte, versetzt) {
    var n = werte.length, schritt = 360 / n;
    var stufen = werte.map(function (x, i) { return werte[(i + 1) % n] - x; });
    var steigung = werte.map(function (x, i) { var p = stufen[(i + n - 1) % n], q = stufen[i]; return p * q <= 0 ? 0 : 2 * p * q / (p + q); });
    return function (g) {
      var x = (((g - (versetzt ? schritt / 2 : 0)) % 360) + 360) % 360 / schritt;
      var i = Math.floor(x) % n, j = (i + 1) % n, t = x - Math.floor(x), t2 = t * t, t3 = t2 * t;
      return (2 * t3 - 3 * t2 + 1) * werte[i] + (t3 - 2 * t2 + t) * steigung[i] + (3 * t2 - 2 * t3) * werte[j] + (t3 - t2) * steigung[j];
    };
  }
  /* Die Bahn eines Menschen. Fehlt daneben etwas, behält der Bauch am Rand die Höhe seiner Mitte. */
  function bahn(f) {
    var kurve = weich(f.ort, true), da = f.stand.map(function (x) { return Math.min(1, x); }), stuetzen = [];
    for (var i = 0; i < N; i++) {
      var v = (i + N - 1) % N, a = da[i] * (1 - da[v]), b = da[v] * (1 - da[i]);
      stuetzen.push(a * f.ort[i] + b * f.ort[v] + (1 - a - b) * kurve(i * SCHRITT), f.ort[i]);
    }
    return weich(stuetzen, false);
  }

  function verlauf(id, von, bis, stopps) {
    return '<linearGradient id="' + id + '" gradientUnits="userSpaceOnUse" x1="' + von[0].toFixed(1) + '" y1="' + von[1].toFixed(1) + '" x2="' + bis[0].toFixed(1) + '" y2="' + bis[1].toFixed(1) + '">' +
      stopps.map(function (s) { return '<stop offset="' + s[0] + '" class="faecher__ton-' + s[1] + '"' + (s[2] ? ' stop-opacity="' + s[2] + '"' : '') + '/>'; }).join('') + '</linearGradient>';
  }
  /* Ein heller Bauch läuft von Licht über Hell nach Mitte, ein dunkler von Mitte über Tief nach Hell. */
  var HELL = [[0, 'licht', .85], [.5, 'hell', .8], [1, 'mitte', .7]], DUNKEL = [[0, 'mitte', .7], [.5, 'tief', .8], [1, 'hell', .75]];

  /* ---------- Ein Mensch ----------
     Liefert acht Bäuche und getrennt davon die feinen Linien und Punkte, die über beiden Menschen liegen. */
  function mensch(f, wer, m) {
    var id = 'fae' + (++nummer), mitte = m.mitte, k = m.strich, kurve = bahn(f);
    var R = function (g) { return m.innen + m.ring * kurve(g); }, welle = function (g) { return Math.sin(4 * g * GRAD); };
    var offen = function (i) { return f.stand[i % N] > 1.02; };
    var linie = function (r, a, b) {
      var p = []; for (var g = a; g < b - .01; g += 3) p.push(zahl(punkt(r(g), g, mitte)));
      p.push(zahl(punkt(r(b), b, mitte))); return 'M' + p.join('L');
    };
    var deckkraft = function (u) { return u < 1 ? ' opacity="' + u.toFixed(2) + '"' : ''; };
    var ecke = mitte * .61, defs = verlauf(id, [mitte - ecke, mitte - ecke], [mitte + ecke, mitte + ecke], [[0, 'mitte'], [1, 'tief']]);
    var strich = function (klasse, d, breite, farbig) { return '<path class="' + klasse + '"' + (farbig ? ' stroke="url(#' + id + ')"' : '') + ' stroke-width="' + (breite * k).toFixed(2) + '" d="' + d + '"/>'; };
    var bauch = [], oben = '', i;

    for (i = 0; i < N; i++) {
      if (!offen(i)) { bauch.push(''); continue; }
      var a = i * SCHRITT, w = a + SCHRITT / 2, h = m.bauch / 2 * Math.min(1, f.stand[i] - 1), rand = seite(R, welle, h);
      defs += verlauf(id + '-' + i, punkt(R(w) - m.bauch / 2, w - 16, mitte), punkt(R(w) + m.bauch / 2, w + 16, mitte), i % 2 ? DUNKEL : HELL);
      var faeden = ''; for (var n = 0; n < m.faeden; n++) faeden += linie(rand((n + .6) / (m.faeden + .2) * 2 - 1), a, a + SCHRITT);
      bauch.push('<path class="faecher__flaeche" fill="url(#' + id + '-' + i + ')" d="' + flaeche(rand(1), rand(-1), a, mitte) + '"/>' +
        '<path class="faecher__faden" stroke-width="' + (CFG.faden * k).toFixed(2) + '" d="' + faeden + '"/>' +
        strich('faecher__rand', linie(rand(1), a, a + SCHRITT) + linie(rand(-1), a, a + SCHRITT), CFG.rand, true));
    }
    /* Erst Geburt: gleich weit geöffnete Nachbarn teilen sich eine Linie. Der helle Hof hält sie über dem anderen Fächer sichtbar. */
    for (i = 0; i < N; i++) {
      var da = Math.min(1, f.stand[i]); if (da < .02 || offen(i)) continue;
      var l = 1; while (i + l < N && !offen(i + l) && Math.abs(f.stand[i + l] - f.stand[i]) < .01) l++;
      var d = linie(R, i * SCHRITT, (i + l) * SCHRITT);
      oben += '<g' + deckkraft(da) + '>' + strich('faecher__hof', d, CFG.hof) + strich('faecher__geburt', d, CFG.linie, true) + '</g>';
      i += l - 1;
    }
    /* Ohne Angabe: Punkte innen am Rad, immer auf derselben Höhe */
    var r = m.innen + m.ring * CFG.leer, weite = SCHRITT / Math.round(SCHRITT * GRAD * r / (CFG.punktAbstand * k));
    for (i = 0; i < N; i++) {
      var fehlt = 1 - f.stand[i]; if (fehlt < .02) continue;
      var kreise = ''; for (var g = i * SCHRITT + weite / 2; g < (i + 1) * SCHRITT; g += weite) { var p = punkt(r, g, mitte); kreise += '<circle cx="' + p[0].toFixed(1) + '" cy="' + p[1].toFixed(1) + '" r="' + (CFG.punkt * k).toFixed(2) + '"/>'; }
      oben += '<g class="faecher__offen" fill="url(#' + id + ')"' + deckkraft(fehlt) + '>' + kreise + '</g>';
    }
    return { wer: wer, defs: defs, bauch: bauch, oben: oben };
  }
  /* Eine Linie im Bauch: t von -1 (innerer Rand) bis 1 (äusserer Rand) */
  function seite(R, welle, h) { return function (t) { return function (g) { return R(g) + h * t * welle(g); }; }; }
  function flaeche(aussen, innen, a, mitte) {
    var hin = [], her = [];
    for (var g = a; g <= a + SCHRITT + .01; g += 3) { hin.push(zahl(punkt(aussen(g), g, mitte))); her.unshift(zahl(punkt(innen(g), g, mitte))); }
    return 'M' + hin.concat(her).join('L') + 'Z';
  }
  /* Zwei Menschen: Die Bäuche liegen abwechselnd oben, so flechten sie sich ineinander. */
  function flechten(menschen) {
    var g = function (x, inhalt) { return inhalt ? '<g data-wer="' + x.wer + '">' + inhalt + '</g>' : ''; };
    var s = menschen.map(function (x) { return g(x, '<defs>' + x.defs + '</defs>'); }).join('');
    for (var i = 0; i < N; i++) (i % 2 ? menschen.slice().reverse() : menschen).forEach(function (x) { s += g(x, x.bauch[i]); });
    return s + menschen.map(function (x) { return g(x, x.oben); }).join('');
  }

  /* ---------- Das Bild ---------- */
  function mount(el, opts) {
    opts = opts || {};
    var W = CFG.flaeche, M = W / 2, klein = !!opts.klein, uid = 'faecher' + (++nummer), jetzt = null, lauf = 0;
    var masse = { mitte: M, innen: CFG.innen, ring: CFG.ring, bauch: klein ? KLEIN.bauch : CFG.bauch, faeden: klein ? KLEIN.faeden : CFG.faeden, strich: klein ? KLEIN.strich : 1 };
    var winkel = function (i) { return i * SCHRITT + SCHRITT / 2; };

    /* Die Wörter der unteren Hälfte laufen gegen den Uhrzeigersinn, so steht keines auf dem Kopf. */
    var bahnen = klein ? '' : EIGENSCHAFTEN.map(function (e, i) {
      var w = winkel(i), unten = w > 90 && w < 270, r = unten ? CFG.wortUnten : CFG.wortOben, h = SCHRITT / 2 + 2;
      return '<path id="' + uid + '-' + e.id + '" d="M' + zahl(punkt(r, unten ? w + h : w - h, M)) + 'A' + r + ' ' + r + ' 0 0 ' + (unten ? 0 : 1) + ' ' + zahl(punkt(r, unten ? w - h : w + h, M)) + '"/>';
    }).join('');
    var namen = klein ? '' : EIGENSCHAFTEN.map(function (e) {
      return '<text class="faecher__name" data-eigenschaft="' + e.id + '"><textPath href="#' + uid + '-' + e.id + '" startOffset="50%" text-anchor="middle">' + e.name + '</textPath></text>';
    }).join('');
    var knoepfe = klein ? '' : '<div class="faecher__knoepfe" role="group" aria-label="Acht Eigenschaften">' + EIGENSCHAFTEN.map(function (e, i) {
      var p = punkt(CFG.knopf, winkel(i), M);
      return '<button type="button" data-waehlen="' + e.id + '" aria-pressed="false" style="left:' + (p[0] / W * 100).toFixed(2) + '%;top:' + (p[1] / W * 100).toFixed(2) + '%"></button>';
    }).join('') + '</div>';
    el.classList.add('faecher'); el.classList.toggle('faecher--klein', klein);
    el.innerHTML = '<div class="faecher__rad"></div>' +
      '<svg viewBox="' + (klein ? '24 24 292 292' : '0 0 ' + W + ' ' + W) + '" aria-hidden="true" focusable="false"><defs>' + bahnen + '</defs><g data-menschen></g><g data-punkte></g>' + namen + '</svg>' + knoepfe;
    var rad = el.firstChild, menschen = el.querySelector('[data-menschen]'), punkte = el.querySelector('[data-punkte]');

    /* Punkt und Quadrat an der gewählten Stelle. Liegen sie zu nah beieinander, rücken sie auf der Bahn zur Seite. */
    function zeichnen(z, du, andere) {
      menschen.innerHTML = flechten([].concat(andere ? [mensch(andere, 'andere', masse)] : [], du ? [mensch(du, 'du', masse)] : []));
      var i = platz(z.gewaehlt), s = '';
      if (i >= 0 && !klein) {
        var w = winkel(i), r = function (f) { return CFG.innen + CFG.ring * f.ort[i]; };
        var a = andere && STAND[z.andere[i].stand], b = du && STAND[z.du[i].stand];
        var weg = a && b && Math.abs(r(andere) - r(du)) < 13 ? 7 / r(du) / GRAD : 0, p;
        if (a) { p = punkt(r(andere), w + weg, M); s += '<rect class="faecher__punkt" data-wer="andere" x="' + (p[0] - 5.5).toFixed(1) + '" y="' + (p[1] - 5.5).toFixed(1) + '" width="11" height="11" rx="2.5"/>'; }
        if (b) { p = punkt(r(du), w - weg, M); s += '<circle class="faecher__punkt" data-wer="du" cx="' + p[0].toFixed(1) + '" cy="' + p[1].toFixed(1) + '" r="6"/>'; }
      }
      punkte.innerHTML = s;
    }

    function zeichneRad(z) {
      var R = window.ElanumResonanzrad, alle = R.items.map(function (it) { return it.id; }), da = z.elemente || alle, stand = da.join();
      if (rad.getAttribute('data-elemente') !== stand) {
        rad.setAttribute('data-elemente', stand);
        var voll = R.items.filter(function (it) { return da.indexOf(it.id) >= 0; }).map(function (it) { return it.label; });
        R.mini(rad, { done: da, zeichen: true, label: 'Dein Resonanzrad: ' + (voll.length ? voll.join(', ') + ' ausgefüllt' : 'noch leer') });
      }
      var i = platz(z.gewaehlt), quelle = z.quelle && i >= 0 ? EIGENSCHAFTEN[i].felder.filter(function (f) { return da.indexOf(f) >= 0; }) : null;
      var matt = function (n) { return !!quelle && quelle.indexOf(alle[n]) < 0; };
      rad.querySelectorAll('.rad__farbe').forEach(function (x) { x.classList.toggle('ist-matt', matt(+x.style.getPropertyValue('--i'))); });
      rad.querySelectorAll('.rad__icon').forEach(function (x, n) { x.classList.toggle('ist-matt', matt(n)); });
    }

    function stand(e, id) { return e.stand === 'antwort' ? wort(id, e.stufe) : e.stand === 'geburt' ? 'erst Geburt' : e.stand === 'zu' ? 'hier nicht gezeigt' : 'ohne Angabe'; }
    function beschriften(z) {
      el.querySelectorAll('[data-eigenschaft]').forEach(function (x) { x.classList.toggle('ist-gewaehlt', x.getAttribute('data-eigenschaft') === z.gewaehlt); });
      el.querySelectorAll('[data-waehlen]').forEach(function (x, i) {
        var e = EIGENSCHAFTEN[i];
        x.setAttribute('aria-pressed', String(e.id === z.gewaehlt));
        x.setAttribute('aria-label', z.fern && z.fern.indexOf(e.id) >= 0 ? e.name + '. ' + (z.grund || 'Das zählt hier nicht.') :
          e.name + (z.du ? ', bei dir ' + stand(z.du[i], e.id) : '') + (z.andere ? ', bei ' + z.name + ' ' + stand(z.andere[i], e.id) : ''));
      });
    }

    function set(z) {
      cancelAnimationFrame(lauf);
      var du = form(z.du), andere = form(z.andere), art = z.wechsel || 'ruecken';
      zeichneRad(z); beschriften(z);
      if (ruhig() || !el.clientWidth || art === 'sofort' || (!jetzt && art !== 'oeffnen')) { jetzt = { du: du, andere: andere }; zeichnen(z, du, andere); return; }
      var von = jetzt || {}, zeit = art === 'oeffnen' ? 2 * dauer('--motion-reveal') : dauer('--motion-move'), start = performance.now();
      (function bild(t) {
        var q = Math.min(1, Math.max(0, (t - start) / zeit)); if (ruhig()) q = 1;
        var k = 1 - Math.pow(1 - q, 3);
        jetzt = { du: mischen(von.du, du, k), andere: mischen(von.andere, andere, k) };
        zeichnen(z, jetzt.du, jetzt.andere);
        if (q < 1) lauf = requestAnimationFrame(bild);
      })(start);
    }

    /* Die acht Wörter messen auf dem Bildschirm mindestens 15 px. Stellt ein Mensch die Schrift grösser, wachsen sie mit,
       so weit das längste Wort in seinen Bogen passt. */
    function schrift() {
      var b = el.clientWidth; if (!b) return;
      var label = parseFloat(getComputedStyle(document.documentElement).fontSize) * .9375;
      el.style.setProperty('--faecher-schrift', (Math.max(15, Math.min(label, b * .053)) * W / b).toFixed(2) + 'px');
    }
    if (!klein) { if (window.ResizeObserver) new ResizeObserver(schrift).observe(el); schrift(); }
    el.addEventListener('click', function (ev) { var b = ev.target.closest('[data-waehlen]'); if (b && opts.waehlen) opts.waehlen(b.getAttribute('data-waehlen')); });

    return { set: set, el: el };
  }

  /* ---------- Übersicht und Legende ---------- */
  function zeichen(faecher, opts) {
    opts = opts || {};
    return '<span class="faecher-zeichen" aria-hidden="true"><svg viewBox="0 0 96 96" focusable="false">' + flechten([mensch(form(faecher), opts.wer || 'andere', ZEICHEN)]) + '</svg>' +
      '<span class="faecher-zeichen__kern">' + (opts.gruppe ? '<i></i><i></i><i></i>' : esc((opts.name || '').charAt(0))) + '</span></span>';
  }
  /* Der mittlere Mensch von allen, die dazu geantwortet haben. Hat niemand geantwortet, der mittlere aus der Geburt.
     Bei gerader Zahl liegt der Wert zwischen den zwei mittleren. */
  function gruppe(liste) {
    return EIGENSCHAFTEN.map(function (e, i) {
      var alle = liste.map(function (f) { return f[i]; }), mit = function (s) { return alle.filter(function (x) { return x.stand === s; }).map(function (x) { return x.stufe; }).sort(function (a, b) { return a - b; }); };
      var da = mit('antwort'), art = 'antwort'; if (!da.length) { da = mit('geburt'); art = 'geburt'; }
      var n = da.length;
      if (!n) return { stand: alle.length && alle.every(function (x) { return x.stand === 'zu'; }) ? 'zu' : 'leer' };
      return { stand: art, stufe: (da[(n - 1) >> 1] + da[n >> 1]) / 2 };
    });
  }
  function marke(wer) { return '<i class="faecher-marke" data-wer="' + wer + '" aria-hidden="true"></i>'; }
  var PROBE = {
    geburt: '<path d="M2 7h30" stroke="currentColor" stroke-width="1.4"/>',
    offen: '<g fill="currentColor"><circle cx="4" cy="7" r="1.6"/><circle cx="10.5" cy="7" r="1.6"/><circle cx="17" cy="7" r="1.6"/><circle cx="23.5" cy="7" r="1.6"/><circle cx="30" cy="7" r="1.6"/></g>',
    eng: '<path data-wer="du" d="M2 5.5h30"/><path data-wer="andere" d="M2 8.5h30"/>',
    weit: '<path data-wer="du" d="M2 1.5h30"/><path data-wer="andere" d="M2 12.5h30"/>'
  };
  function probe(art, text) { return '<span><svg viewBox="0 0 34 14" aria-hidden="true" focusable="false">' + PROBE[art] + '</svg>' + text + '</span>'; }
  function legende(z) {
    var alle = [].concat(z.du || [], z.andere || []), gibt = function (s) { return alle.some(function (e) { return e.stand === s; }); };
    return '<div class="faecher-legende"><p>' + (z.du ? '<span>' + marke('du') + 'Du</span>' : '') + (z.andere ? '<span>' + marke('andere') + esc(z.name) + '</span>' : '') +
      (gibt('geburt') ? probe('geburt', 'erst Geburt') : '') + (gibt('leer') ? probe('offen', 'ohne Angabe') : '') + (gibt('zu') ? probe('offen', 'hier nicht gezeigt') : '') + '</p>' +
      (z.abstand ? '<p>' + probe('eng', 'eng: ähnlich') + probe('weit', 'weit: verschieden') + '</p>' : '') + '</div>';
  }

  window.ElanumFaecher = { mount: mount, zeichen: zeichen, gruppe: gruppe, legende: legende, marke: marke, wort: wort, lage: lage, eigenschaften: EIGENSCHAFTEN };
})();
