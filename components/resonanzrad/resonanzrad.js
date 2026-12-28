/* ============================================================
   ELANUM Resonanzrad
   Wiederhergestellt aus dem persönlichen Rad (Repo-Stand 8995945) und
   für 4.5 überarbeitet.

   VERBINDLICHE GEOMETRIE
   Die Silhouette ist jederzeit ein exakter Kreis. Neun gleich grosse
   Stücke à 40 Grad, darüber ein Ring aus drei Bereichen à 120 Grad. Alle
   Bögen teilen denselben Mittelpunkt und werden aus Polarkoordinaten
   berechnet.

   BEDEUTUNG
   - Ein Bereich, eine Farbe: Sterne & Ursprung Violett, Ich & Orientierung
     Koralle, Beziehung & Verbindung Petrol (tokens.css).
   - Farbe heisst ausgefüllt: Im Stück liegt farbiger Sand, am Rand kräftig,
     zur Mitte läuft er aus. Alle ausgefüllten Stücke eines Bereichs sehen
     gleich aus. Keine Nuancen, denn Helligkeit liest sich sonst als Menge.
   - Offen ist Sand mit einer punktierten Linie:
     Hier fehlt noch etwas, hier kannst du ausfüllen.
   - Feine Rillen trennen die Stücke, in der Mitte steht «Ich» leicht erhoben.
   - Aussen läuft je Bereich ein dünner Bogen in der Bereichsfarbe, dahinter
     steht der Name im tiefen Ton. Alle drei gleich stark, nichts hervorgehoben.
   - Vom Rad gehen stille Sandwellen aus. Sie laufen vor dem Text aus.
   - Im Rad steht je Stück nur das Zeichen. Das gewählte Element steht
     unter dem Rad (am Computer daneben), Namen und Ergebnisse stehen in
     der Liste und im Blatt, nie kleiner als 15 px.
   - Auswahl nie nur über Farbe: Bogen, Hang, Liste, Text und
     aria-current tragen dieselbe Information.

   BEDIENUNG (5.1, wie in der App seit der zweiten Runde vom 16.11.2026)
   - Das Rad steht. Beim Öffnen ist nichts gewählt.
   - Ein Tipp ins Rad oder auf die Pfeile wählt nur. Unter dem Rad steht
     das gewählte Element: Name mit den Pfeilen daneben, das eigene Wort
     gross, der Kernsatz (auch am Telefon), darunter «Mehr lesen» (hell)
     oder «Ausfüllen» (dunkel).
   - Die Liste ist zugeklappt: eine Zeile «Alle neun Elemente».
   - «Mehr lesen» und die Liste öffnen das Detail als Blatt (dialog):
     Telefon von unten, ab 600 px in der Mitte. Schliessen, Esc und ein
     Tipp daneben schliessen, der Fokus kehrt zum Öffner zurück.
   - Im Blatt zwei Stufen: zuerst Name klein, Wort gross, Kernsatz.
     «Alle Details» zeigt Fachzeile und Text im selben Blatt.

   API:  ElanumResonanzrad.mount(root, { heading: 'h2'|'h3', select: id, next: id })
                next: das offene Element, das als Nächstes wartet. Solange nichts gewählt ist, steht es unter
                dem Rad als nächster Schritt mit Knopf. Im Rad ist dabei nichts gewählt.
         gibt { select(i), open(), close(), parts } zurück; parts dient
         motion.js. select wählt beim Start ein Element vor (sonst keines).
         ElanumResonanzrad.mini(root, { done: [ids], focus: id, label })
         zeichnet ein kleines Rad für Karten, gibt { done, total } zurück.
         zeichen: true setzt die neun Zeichen und «Ich» dazu, namen: true auch die Namen der Bereiche.
         So steht das ganze Rad als Bild, ohne Bedienung.
   Klassisches Skript, damit es auch unter file:// lädt.
   ============================================================ */
(function () {
  'use strict';

  var CFG = {
    size: 320, cx: 160, cy: 160,
    centerRadius: 34,      /* erhobene Mitte */
    innerRadius: 37,       /* hier beginnen die Stücke */
    iconRadius: 66, iconSize: 26,
    contourRadius: 103, contourDeg: 14,
    segmentRadius: 117,
    activeRadius: 122.5,
    bandRadius: 128,       /* Bögen der Bereiche */
    labelOuter: 141.5,
    segmentDeg: 40,
    groupGapDeg: 4,
    activeInsetDeg: 5
  };

  var GROUPS = [
    { id: 'sterne', label: 'Sterne & Ursprung' },
    { id: 'ich', label: 'Ich & Orientierung' },
    { id: 'bezug', label: 'Beziehung & Verbindung' }
  ];

  /* Inhalte der Demo. done/result zeigen den Ausfüllstatus. */
  var ITEMS = [
    { id: 'astrology', group: 'sterne', label: 'Astrologie', done: true, result: 'Jungfrau',
      lead: 'Die Konstellation zum Zeitpunkt deiner Geburt.',
      text: 'Sonne, Mond und Aszendent ergeben ein Bild, in dem sich viele Menschen wiedererkennen. Es ist eine Sprache für Muster, keine Vorhersage.',
      rows: [['Sonne', 'Jungfrau'], ['Mond', 'Fische'], ['Aszendent', 'Waage']] },
    { id: 'numerology', group: 'sterne', label: 'Numerologie', done: true, result: '7',
      lead: 'Zahlen als Muster deines Namens und Datums.',
      text: 'Aus Geburtsdatum und Namen entsteht ein wiederkehrendes Muster. Es zeigt Themen, die sich durch dein Leben ziehen.',
      rows: [['Lebenszahl', '7, der Suchende'], ['Namenszahl', '3, der Vermittler']] },
    { id: 'human-design', group: 'sterne', label: 'Human Design', done: true, result: 'Generator',
      lead: 'Wie du Energie aufnimmst und entscheidest.',
      text: 'Typ, Autorität und offene Zentren beschreiben, woher deine Energie kommt und woran du merkst, dass eine Entscheidung stimmig ist.',
      rows: [['Typ', 'Generator'], ['Autorität', 'Sakral'], ['Profil', '3 / 5']] },
    { id: 'direction', group: 'ich', label: 'Lebensrichtung', done: false,
      lead: 'Wohin du dich gerade bewegst.',
      text: 'Was dich zieht, woran du festhältst und was du gerade hinter dir lässt. Die Richtung darf sich ändern, sie ist kein Ergebnis.' },
    { id: 'personality', group: 'ich', label: 'Persönlichkeit', done: false,
      lead: 'Wie du wahrnimmst, entscheidest und handelst.',
      text: 'Deine Art zu denken, zu fühlen und zu reagieren. Im Alltag, und noch deutlicher unter Druck.' },
    { id: 'values', group: 'ich', label: 'Werte', done: true, result: 'Ehrlichkeit',
      lead: 'Woran du misst, was zählt.',
      text: 'Die wenigen Dinge, für die du Unbequemes in Kauf nimmst. Werte zeigen sich weniger im Reden als in dem, was du wirklich wählst.',
      rows: [['Zuerst', 'Ehrlichkeit, auch wenn sie kostet'], ['Dann', 'Eigenständigkeit'], ['Dann', 'Verlässlichkeit']] },
    { id: 'attachment', group: 'bezug', label: 'Bindungsstil', done: true, result: 'Sicher',
      lead: 'Wie du Nähe und Abstand regelst.',
      text: 'Was in dir passiert, wenn jemand näher kommt, und was, wenn jemand geht. Bindung ist ein Muster, kein Urteil.',
      rows: [['Grundmuster', 'Sicher'], ['Unter Stress', 'Leicht vermeidend']] },
    { id: 'closeness', group: 'bezug', label: 'Nähe & Zuneigung', done: false,
      lead: 'Wie du Zuneigung zeigst und annimmst.',
      text: 'Worin du Zuwendung ausdrückst und woran du sie erkennst. Zwei Menschen meinen oft dasselbe und zeigen es völlig verschieden.' },
    { id: 'conflict', group: 'bezug', label: 'Konfliktstil', done: false,
      lead: 'Was du im Streit tust.',
      text: 'Ob du zugehst, ausweichst oder zumachst. Und was dich danach wieder erreichbar macht.' }
  ];

  /* Linien-Icons im 24er-Raster: Kreise, Öffnungen, Verbindungen. */
  var ICONS = {
    'astrology': '<circle cx="12" cy="12" r="3.6"/><path d="M4.6 15.4A8 8 0 0 1 12 4a8 8 0 0 1 7.4 4.9"/><path d="M19.4 15.1A8 8 0 0 1 8 19"/><circle cx="19.6" cy="12" r="1.3"/>',
    'numerology': '<circle cx="6" cy="17" r="2"/><circle cx="12" cy="12" r="2.6"/><circle cx="18.2" cy="6.4" r="1.6"/><path d="M7.5 15.6l2.6-2.2M13.9 10.2l3.1-2.7"/>',
    'human-design': '<circle cx="12" cy="4.8" r="2.2"/><path d="M12 7v2.4M12 9.4l6 5.6-6 5.6-6-5.6z"/><path d="M9 15h6"/>',
    'direction': '<path d="M16.6 7.4A7 7 0 1 0 19 12"/><path d="M12 12l7.6-7.6M15 4.4h4.6V9"/>',
    'personality': '<circle cx="12" cy="12" r="1.6"/><path d="M8.3 14.4A4.4 4.4 0 1 1 16.4 12"/><path d="M5 15.6A7.8 7.8 0 1 1 19.8 12.4"/>',
    'values': '<path d="M5 9.2L8.4 4.8h7.2L19 9.2 12 19.4z"/><path d="M5 9.2h14M9.6 9.2L12 19.4l2.4-10.2"/>',
    'attachment': '<circle cx="9" cy="12" r="5"/><circle cx="15" cy="12" r="5"/>',
    'closeness': '<path d="M12 19c-5.4-3.6-7.6-6.6-7.6-9.4A3.8 3.8 0 0 1 12 8.1a3.8 3.8 0 0 1 7.6 1.5c0 2.8-2.2 5.8-7.6 9.4z"/>',
    'conflict': '<path d="M8.4 5.6A7.4 7.4 0 0 0 8.4 18.4M15.6 5.6a7.4 7.4 0 0 1 0 12.8"/><path d="M12.8 6.6l-2 4.8 2.6 1.4-2 4.6"/>'
  };

  /* Wörter der Bedienung, im Wortlaut der App. */
  var WORTE = {
    auswahl: 'Element wählen', leer: 'Tippe auf ein Element im Rad oder in der Liste.',
    lesen: 'Mehr lesen', ausfuellen: 'Ausfüllen', offen: 'Noch offen', schritt: 'Nächster Schritt', beginnen: 'Jetzt beginnen', schliessen: 'Schliessen', liste: 'Alle neun Elemente', alles: 'Alle Details',
    z_ausgefuellt: 'Ergebnis ansehen', z_offen: 'Noch offen, ausfüllen'
  };

  var NS = 'http://www.w3.org/2000/svg', RAD = Math.PI / 180;
  function r2(n) { return Math.round(n * 100) / 100; }
  function pt(r, a) { return [r2(CFG.cx + r * Math.sin(a * RAD)), r2(CFG.cy - r * Math.cos(a * RAD))]; }
  function segAngle(i) { return i * CFG.segmentDeg; }
  function norm(d) { return ((d % 360) + 360) % 360; }
  function ringPath(a0, a1, ri, ro) {
    var o0 = pt(ro, a0), o1 = pt(ro, a1), i1 = pt(ri, a1), i0 = pt(ri, a0);
    return 'M' + o0.join(' ') + ' A' + ro + ' ' + ro + ' 0 0 1 ' + o1.join(' ') + ' L' + i1.join(' ') + ' A' + ri + ' ' + ri + ' 0 0 0 ' + i0.join(' ') + ' Z';
  }
  function arcPath(r, a0, a1) { var p0 = pt(r, a0), p1 = pt(r, a1); return 'M' + p0.join(' ') + ' A' + r + ' ' + r + ' 0 0 1 ' + p1.join(' '); }
  function arcPathRev(r, a1, a0) { var p1 = pt(r, a1), p0 = pt(r, a0); return 'M' + p1.join(' ') + ' A' + r + ' ' + r + ' 0 0 0 ' + p0.join(' '); }
  function el(name, attrs) { var n = document.createElementNS(NS, name); for (var k in attrs) if (attrs[k] != null) n.setAttribute(k, attrs[k]); return n; }
  function html(tag, cls, text) { var n = document.createElement(tag); if (cls) n.className = cls; if (text != null) n.textContent = text; return n; }
  function tone(item, step) { return 'var(--' + item.group + '-' + step + ')'; }
  /* Das Rad ist aus Sand. Zwei Bilder tragen es (assets/sand): rad.webp mit Rillen, Bögen und der erhobenen
     Mitte, darüber je ausgefülltes Stück sein Keil aus rad-farbe.webp. Beide sind mit dem Zeichner des
     Markenbuchs gerechnet, die Geometrie hier ist dieselbe. */
  function farbeHtml(i) { return '<span class="rad__farbe" style="--i:' + i + '"></span>'; }
  /* Nur für den Kontrastmodus des Systems: dieselben Rillen und Bögen als Linien. */
  function linienPath() {
    var d = '', i, a, r = CFG.innerRadius;
    for (i = 0; i < ITEMS.length; i++) { a = segAngle(i) + CFG.segmentDeg / 2; d += 'M' + pt(r, a).join(' ') + 'L' + pt(CFG.segmentRadius, a).join(' '); }
    d += 'M' + pt(r, 0).join(' ') + 'A' + r + ' ' + r + ' 0 1 1 ' + pt(r, 180).join(' ') + 'A' + r + ' ' + r + ' 0 1 1 ' + pt(r, 0).join(' ');
    GROUPS.forEach(function (g, gi) { d += arcPath(CFG.bandRadius, segAngle(gi * 3) - 16, segAngle(gi * 3 + 2) + 16); });
    return d;
  }
  function facePath(a) { return ringPath(a - CFG.segmentDeg / 2, a + CFG.segmentDeg / 2, CFG.innerRadius, CFG.segmentRadius); }
  /* Das angehobene Stück liegt zwischen seinen Rillen, die runden Ecken kommen von der Kontur (4 Einheiten). */
  function liftPath(a) { return ringPath(a - 17.6, a + 17.6, CFG.innerRadius + 5, CFG.segmentRadius - 3.5); }
  function iconSvg(id, cls) { return '<svg class="' + (cls || 'icon') + '" viewBox="0 0 24 24" aria-hidden="true">' + ICONS[id] + '</svg>'; }

  var count = 0, bilder = 0;
  function mount(root, opts) {
    opts = opts || {};
    var uid = 'rr' + (++count), heading = opts.heading || 'h2';
    var reduced = matchMedia('(prefers-reduced-motion: reduce)');
    var half = CFG.segmentDeg / 2;

    /* ---------- Gerüst ---------- */
    root.classList.add('rad', 'rad--blatt');
    root.innerHTML =
      '<div class="rad__stage">' +
        '<div class="rad__wheel" data-rad-wheel>' +
          '<div class="rad__wellen" aria-hidden="true"></div>' +
          '<div class="rad__bild" aria-hidden="true"></div>' +
          '<svg class="rad__svg rad__svg--unten" viewBox="0 0 320 320" aria-hidden="true" focusable="false"><defs></defs><path class="rad__lift"></path></svg>' +
          '<div class="rad__farben" aria-hidden="true"></div>' +
          '<svg class="rad__svg" viewBox="0 0 320 320" aria-hidden="true" focusable="false"><defs></defs>' +
            '<path class="rad__linien" d="' + linienPath() + '"></path>' +
            '<g class="rad__ring-labels"></g><g class="rad__faces"></g><g class="rad__contours"></g><g class="rad__icons"></g><path class="rad__active"></path>' +
          '</svg>' +
          '<div class="rad__center" aria-hidden="true"><span>Ich</span></div>' +
        '</div>' +
      '</div>' +
      /* Das gewählte Element: Pfeile neben dem Namen, das Wort gross, ein Satz, die Handlung. */
      '<div class="rad-karte rad-karte--leer" data-rad-karte>' +
        '<div class="rad-karte__kopf">' +
          '<button class="rad-karte__pfeil" type="button" data-nav="prev" aria-label="Vorheriges Element"><svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M14.5 6l-6 6 6 6"/></svg></button>' +
          '<p class="rad-karte__name" aria-hidden="true"></p>' +
          '<button class="rad-karte__pfeil" type="button" data-nav="next" aria-label="Nächstes Element"><svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M9.5 6l6 6-6 6"/></svg></button>' +
        '</div>' +
        '<p class="rad-karte__wort" aria-live="polite">' + WORTE.auswahl + '</p>' +
        '<p class="rad-karte__satz">' + WORTE.leer + '</p>' +
        '<button class="button rad-karte__knopf" type="button" data-rad-lesen aria-haspopup="dialog" hidden>' + WORTE.lesen + '</button>' +
      '</div>' +
      /* Das Detail als Blatt. Der Inhalt entsteht beim Öffnen. */
      '<dialog class="rad-blatt" aria-label="Resonanzrad">' +
        '<div class="rad-blatt__inhalt rad__reader" id="' + uid + '-panel">' +
          '<div class="rad-blatt__griff" aria-hidden="true"></div>' +
          '<div class="rad-blatt__kopf"><p class="rad-karte__name rad-blatt__name" aria-hidden="true"></p>' +
            '<button class="rad-blatt__zu" type="button" aria-label="' + WORTE.schliessen + '"><svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11"/></svg></button></div>' +
          '<div data-rad-detail></div>' +
        '</div>' +
      '</dialog>' +
      /* Die Liste ist zugeklappt: Rad und Element tragen die Seite, die Liste ist der zweite Weg. */
      '<details class="rad__overview rad-liste-klappe" data-rad-liste><summary class="rad-liste-kopf"><' + heading + ' class="rad-liste-titel">' + WORTE.liste + '</' + heading + '>' +
        '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M9.5 6l6 6-6 6"/></svg></summary>' +
      '<p class="rad__progress t-label" data-progress></p>' +
      '<div class="rad__list"></div></details>';

    var svg = root.querySelector('.rad__svg:not(.rad__svg--unten)'), defs = svg.querySelector('defs');
    var ringLabels = root.querySelector('.rad__ring-labels'), farben = root.querySelector('.rad__farben');
    var faces = root.querySelector('.rad__faces'), contours = root.querySelector('.rad__contours');
    var icons = root.querySelector('.rad__icons'), active = root.querySelector('.rad__active'), lift = root.querySelector('.rad__lift');
    var wheel = root.querySelector('[data-rad-wheel]'), list = root.querySelector('.rad__list');
    var karte = root.querySelector('[data-rad-karte]'), blatt = root.querySelector('.rad-blatt'), detail = root.querySelector('[data-rad-detail]');
    var karteName = karte.querySelector('.rad-karte__name'), wort = karte.querySelector('.rad-karte__wort'), satz = karte.querySelector('.rad-karte__satz'), knopf = karte.querySelector('[data-rad-lesen]');

    var filter = el('filter', { id: uid + '-lift', x: '-40%', y: '-40%', width: '180%', height: '180%', 'color-interpolation-filters': 'sRGB' });
    filter.appendChild(el('feDropShadow', { dx: 3, dy: 3.6, stdDeviation: 3.6, 'flood-color': 'var(--hang-schatten)', 'flood-opacity': 0.38 }));
    filter.appendChild(el('feDropShadow', { dx: -3, dy: -3, stdDeviation: 3, 'flood-color': 'var(--hang-licht)', 'flood-opacity': 0.9 }));
    root.querySelector('.rad__svg--unten defs').appendChild(filter);
    lift.setAttribute('filter', 'url(#' + uid + '-lift)');

    /* ---------- Aussen: hinter jedem Bogen der Name des Bereichs ---------- */
    var rMid = CFG.labelOuter, tracks = [];
    GROUPS.forEach(function (g, gi) {
      var a0 = segAngle(gi * 3) - half + CFG.groupGapDeg / 2, a1 = segAngle(gi * 3 + 2) + half - CFG.groupGapDeg / 2;
      defs.appendChild(el('path', { id: uid + '-t-' + g.id, d: arcPath(rMid, a0 + 2, a1 - 2) }));
      defs.appendChild(el('path', { id: uid + '-t-' + g.id + '-flip', d: arcPathRev(rMid, a1 - 2, a0 + 2) }));
      var text = el('text', { class: 'rad__ring-label', 'data-group': g.id, 'dominant-baseline': 'central' });
      text.style.setProperty('--band', 'var(--' + g.id + '-tief)');
      var tp = el('textPath', { href: '#' + uid + '-t-' + g.id, startOffset: '50%', 'text-anchor': 'middle' });
      tp.textContent = g.label; text.appendChild(tp); ringLabels.appendChild(text);
      tracks.push({ id: g.id, center: segAngle(gi * 3 + 1), path: tp, text: text });
    });

    /* ---------- Neun Stücke, Konturen, Icons, Liste ---------- */
    var groupLists = {};
    GROUPS.forEach(function (g) {
      var box = html('div', 'rad__group area'); box.setAttribute('data-area', g.id);
      var title = html('p', 'chip', g.label); box.appendChild(title);
      var ul = html('div', 'rad__items'); box.appendChild(ul);
      list.appendChild(box); groupLists[g.id] = ul;
    });
    var segs = ITEMS.map(function (item, i) {
      var a = segAngle(i);
      var face = el('path', { class: 'rad__face' + (item.done ? ' is-done' : ''), 'data-index': i, d: facePath(a) });
      /* Wer mit der Maus auf einem Stück ruht, liest seinen Namen. */
      var titel = el('title', {}); titel.textContent = item.label; face.appendChild(titel);
      faces.appendChild(face);
      var farbe = null;
      if (item.done) { farben.insertAdjacentHTML('beforeend', farbeHtml(i)); farbe = farben.lastChild; }

      /* Kontur nur bei offenen Stücken: ein punktierter Bogen. */
      var contour = null;
      if (!item.done) {
        contour = el('path', { class: 'rad__contour', d: arcPath(CFG.contourRadius, a - CFG.contourDeg, a + CFG.contourDeg) });
        contours.appendChild(contour);
      }

      /* Im Stück steht sein Zeichen, im tiefen Ton des Bereichs. Name und Ergebnis stehen unter dem Rad und in der Liste. */
      var m = pt(CFG.iconRadius, a), k = CFG.iconSize / 24;
      var icon = el('g', { class: 'rad__icon', transform: 'translate(' + r2(m[0] - CFG.iconSize / 2) + ' ' + r2(m[1] - CFG.iconSize / 2) + ') scale(' + r2(k) + ')' });
      icon.innerHTML = ICONS[item.id];
      icon.style.color = tone(item, 'tief');
      icons.appendChild(icon);

      /* Ein Eintrag der Liste wählt das Element und öffnet sein Blatt. Der vorgelesene Name beginnt mit dem,
         was man sieht (Name, dann das eigene Wort), danach folgt unsichtbar, was der Eintrag tut. */
      var tab = html('button', 'rad__item glow-edge'); tab.type = 'button';
      tab.id = uid + '-tab-' + item.id; tab.setAttribute('aria-haspopup', 'dialog');
      tab.dataset.index = i;
      if (!item.done) tab.classList.add('is-open');
      tab.innerHTML = iconSvg(item.id) + '<span class="rad__item-name">' + item.label + '</span> ' +
        (item.done ? '<span class="rad__item-state">' + item.result + '</span>'
                   : '<span class="rad__item-state rad__fill-cta" aria-hidden="true">+ Ausfüllen</span>') +
        '<span class="visually-hidden"> ' + (item.done ? WORTE.z_ausgefuellt : WORTE.z_offen) + '</span>';
      groupLists[item.group].appendChild(tab);
      return { face: face, farbe: farbe, contour: contour, icon: icon, tab: tab, angle: a };
    });
    var doneCount = ITEMS.filter(function (it) { return it.done; }).length, openCount = ITEMS.length - doneCount;
    root.querySelector('[data-progress]').innerHTML = '<span>' + doneCount + ' von ' + ITEMS.length + ' ausgefüllt' +
      (openCount ? ' · ' + openCount + (openCount === 1 ? ' wartet' : ' warten') + ' auf dich' : '') + '</span>';

    /* Die Namen der Bereiche wachsen mit dem Rad, zwischen 15 und 20 px. --u ist eine Einheit des Bildes in px. */
    function schrift() {
      var w = wheel.getBoundingClientRect().width || 320;
      root.style.setProperty('--rad-schrift', r2(Math.max(15, Math.min(20, 11.5 * w / CFG.size)) * CFG.size / w) + 'px');
    }
    if (window.ResizeObserver) new ResizeObserver(schrift).observe(wheel);
    schrift();

    /* ---------- Auswahl ---------- */
    /* Das Rad steht (Chris Beyeler 14.11.2026): Die Auswahl dreht nichts, sie hebt das Stück an seinem Platz. */
    var index = -1;
    tracks.forEach(function (t) {
      var onScreen = norm(t.center);
      t.path.setAttribute('href', '#' + uid + '-t-' + t.id + (onScreen > 90 && onScreen < 270 ? '-flip' : ''));
    });

    function punktName(text) { return '<i class="rad-karte__punkt"></i><span>' + text + '</span>'; }

    /* Das Detail im Blatt in zwei Stufen: zuerst Name klein, Wort gross und der Kernsatz. «Alle Details»
       zeigt Fachzeile und Text im selben Blatt, der Fokus geht auf den neuen Teil.
       Ein offenes Element trägt statt Wort und Fachzeile seine Einleitung und den Weg zum Ausfüllen. */
    function renderDetail(item) {
      var g = GROUPS.filter(function (x) { return x.id === item.group; })[0];
      blatt.setAttribute('aria-label', item.label);
      blatt.querySelector('.rad-blatt__name').innerHTML = punktName(g.label);
      blatt.querySelector('.rad-blatt__kopf').style.setProperty('--tone', tone(item, 'tief'));
      var body = '<section class="rad-detail" aria-labelledby="' + uid + '-detail-titel"><div class="rad-detail-kopf">' +
        '<h2 class="rad-detail-titel" id="' + uid + '-detail-titel" tabindex="-1">' + item.label + '</h2>';
      if (item.done) {
        body += '<p class="rad-detail-ergebnis">' + item.result + '</p></div>' +
          '<p class="rad__text rad-detail-kern">' + item.lead + '</p>' +
          '<button class="button button--secondary rad-detail-alles" type="button" data-rad-alles aria-expanded="false" aria-controls="' + uid + '-stufe">' + WORTE.alles + '</button>' +
          '<div class="rad-detail-stufe" id="' + uid + '-stufe" data-rad-stufe tabindex="-1" hidden><dl class="rad-detail-fach">' +
          item.rows.map(function (r) { return '<div><dt>' + r[0] + '</dt><dd>' + r[1] + '</dd></div>'; }).join('') + '</dl>' +
          '<p class="rad__text secondary">' + item.text + '</p></div>';
      } else {
        body += '</div><p class="rad__lead t-heading rad-detail-einleitung">' + item.lead + '</p><p class="rad__text secondary">' + item.text + '</p>' +
          '<div class="rad__open"><button class="button" type="button" data-fill>Jetzt ausfüllen</button><p class="rad__note secondary" data-fill-note aria-live="polite"></p></div>';
      }
      detail.innerHTML = body + '</section>';
      var alles = detail.querySelector('[data-rad-alles]');
      if (alles) alles.addEventListener('click', function () {
        var stufe = detail.querySelector('[data-rad-stufe]');
        stufe.hidden = false; alles.hidden = true;
        stufe.focus({ preventScroll: true });
      });
      var fillButton = detail.querySelector('[data-fill]');
      if (fillButton) fillButton.addEventListener('click', function () {
        detail.querySelector('[data-fill-note]').textContent = 'Nur diese Vorschau. Kein Versand, keine Speicherung.';
      });
    }

    /* Wählen: Das Stück hebt sich an seinem Platz, darunter steht das Element. Nichts öffnet sich. */
    function select(i) {
      i = ((i % ITEMS.length) + ITEMS.length) % ITEMS.length;
      if (i === index) return;
      var item = ITEMS[i], a = segAngle(i);
      index = i;
      active.setAttribute('d', arcPath(CFG.activeRadius, a - half + CFG.activeInsetDeg, a + half - CFG.activeInsetDeg));
      /* Das gewählte Stück wächst aus dem Sand: volle Fläche, Hang nach aussen. */
      lift.setAttribute('d', liftPath(a));
      lift.style.setProperty('--stueck', item.done ? tone(item, 'flaeche') : 'var(--paper)');
      /* Auswahlbogen im tiefen Ton seines Bereichs */
      root.style.setProperty('--arc', tone(item, 'tief'));
      segs.forEach(function (s, k) {
        var on = k === i;
        if (on) s.tab.setAttribute('aria-current', 'true'); else s.tab.removeAttribute('aria-current');
        s.face.classList.toggle('is-active', on);
      });
      karte.classList.remove('rad-karte--leer', 'rad-karte--schritt'); karteName.setAttribute('aria-hidden', 'true');
      karte.style.setProperty('--tone', tone(item, 'tief'));
      karteName.innerHTML = punktName(item.label);
      /* Für Vorleser steht der Name des Elements davor, sonst hiesse es nur «7» oder «Noch offen». */
      wort.innerHTML = '<span class="visually-hidden"></span><span></span>';
      wort.firstChild.textContent = item.label + ': '; wort.lastChild.textContent = item.done ? item.result : WORTE.offen;
      satz.textContent = item.lead;
      knopf.textContent = item.done ? WORTE.lesen : WORTE.ausfuellen;
      /* «Mehr lesen» ist der leise Weg, «Ausfüllen» die Handlung der Seite. */
      knopf.classList.toggle('button--secondary', !!item.done);
      knopf.hidden = false;
    }

    /* Nächster Schritt: steht unter dem Rad, solange nichts gewählt ist. */
    var naechstes = opts.next == null ? -1 : ITEMS.map(function (it) { return it.id; }).indexOf(opts.next);
    if (naechstes >= 0) {
      karteName.textContent = WORTE.schritt; karteName.removeAttribute('aria-hidden');
      wort.textContent = ITEMS[naechstes].label; satz.textContent = ITEMS[naechstes].lead;
      knopf.textContent = WORTE.beginnen; knopf.hidden = false;
      karte.classList.add('rad-karte--schritt');
    }

    /* Blatt: öffnen, schliessen, Fokus zurück zum Öffner. */
    var opener = null;
    function open(from) {
      if (index < 0 && naechstes >= 0) select(naechstes);
      if (index < 0) return;
      opener = from || document.activeElement;
      renderDetail(ITEMS[index]);
      blatt.classList.remove('is-schliesst');
      if (!blatt.open) { if (blatt.showModal) blatt.showModal(); else blatt.setAttribute('open', ''); }
      blatt.scrollTop = 0;
      var titel = detail.querySelector('.rad-detail-titel'); if (titel) titel.focus({ preventScroll: true });
    }
    /* Was kommt, geht auch: Das Blatt läuft denselben Weg zurück (CSS .is-schliesst), erst danach schliesst
       der Dialog. Ohne Bewegung schliesst es sofort. */
    function close() {
      if (!blatt.open || blatt.classList.contains('is-schliesst')) return;
      var ruhig = reduced.matches || (document.body.getAttribute('data-motion') === 'off');
      var zu = function () { blatt.classList.remove('is-schliesst'); if (blatt.open) { if (blatt.close) blatt.close(); else blatt.removeAttribute('open'); } };
      if (ruhig) { zu(); return; }
      var fertig = false, ende = function () { if (fertig) return; fertig = true; blatt.removeEventListener('animationend', ende); zu(); };
      blatt.classList.add('is-schliesst');
      blatt.addEventListener('animationend', ende);
      setTimeout(ende, 600);   /* Sicherung: Der Dialog schliesst auch, wenn keine Animation läuft. */
    }
    blatt.addEventListener('cancel', function (e) { e.preventDefault(); close(); });
    blatt.addEventListener('close', function () {
      var ziel = opener && opener.isConnected ? opener : knopf; opener = null;
      if (ziel && ziel.focus) ziel.focus({ preventScroll: true });
    });
    blatt.addEventListener('click', function (e) { if (e.target === blatt) close(); });
    blatt.querySelector('.rad-blatt__zu').addEventListener('click', close);

    /* Ein Tipp ins Rad wählt das Stück. Kein Ziehen, kein Drehen, kein Öffnen. */
    wheel.addEventListener('click', function (e) {
      var t = e.target.closest ? e.target.closest('.rad__face') : null;
      if (t) select(Number(t.getAttribute('data-index')));
    });
    /* Die Liste wählt und öffnet. */
    list.addEventListener('click', function (e) {
      var t = e.target.closest('.rad__item'); if (!t) return;
      select(Number(t.dataset.index)); open(t);
    });
    /* Die Pfeile wählen nur. Ohne Auswahl beginnt «weiter» beim ersten, «zurück» beim letzten Element. */
    root.querySelectorAll('[data-nav]').forEach(function (b) {
      b.addEventListener('click', function () {
        var vor = b.getAttribute('data-nav') === 'next';
        select(index < 0 ? (vor ? 0 : ITEMS.length - 1) : index + (vor ? 1 : -1));
      });
    });
    knopf.addEventListener('click', function () { open(knopf); });
    if (opts.select != null) {
      var start = typeof opts.select === 'number' ? opts.select : ITEMS.map(function (it) { return it.id; }).indexOf(opts.select);
      if (start >= 0) select(start);
    }
    root.classList.add('is-ready');

    var api = {
      select: select, open: open, close: close,
      parts: {
        wheel: wheel, bild: root.querySelector('.rad__bild'), wellen: root.querySelector('.rad__wellen'), center: root.querySelector('.rad__center'),
        ringLabels: tracks.map(function (t) { return t.text; }),
        faces: segs.map(function (s) { return s.face; }), farben: segs.map(function (s) { return s.farbe; }).filter(Boolean), contours: segs.map(function (s) { return s.contour; }).filter(Boolean),
        icons: segs.map(function (s) { return s.icon; }), lift: lift, active: active,
        groups: GROUPS.map(function (g) { return g.id; }), items: ITEMS, list: root.querySelector('.rad__overview'), reader: karte, nav: null, sheet: blatt
      }
    };
    root._resonanzrad = api;
    return api;
  }

  /* ---------- Kleines Rad für Karten ----------
     Dieselben zwei Bilder, dazu die offenen Konturen. Keine Schrift im
     Rad: Name und Stand stehen daneben. Ohne Auswahl. opts.done: Liste der
     ausgefüllten Element-ids, sonst gilt der Stand der Demo. opts.focus: id
     des Elements, das als Nächstes wartet; seine Kontur steht im tiefen Ton. */
  function mini(root, opts) {
    opts = opts || {};
    var count = 0, farben = '', konturen = '', zeichen = '', namen = '', bahnen = '';
    var isDone = opts.done ? function (it) { return opts.done.indexOf(it.id) >= 0; } : function (it) { return it.done; };
    ITEMS.forEach(function (item, i) {
      var a = segAngle(i), focus = opts.focus === item.id;
      if (opts.zeichen || opts.namen) {
        var m = pt(CFG.iconRadius, a), h = CFG.iconSize / 2;
        zeichen += '<g class="rad__icon" style="color:' + tone(item, 'tief') + '" transform="translate(' + r2(m[0] - h) + ' ' + r2(m[1] - h) + ') scale(' + r2(CFG.iconSize / 24) + ')">' + ICONS[item.id] + '</g>';
      }
      if (isDone(item)) { count++; farben += farbeHtml(i); return; }
      konturen += '<path class="rad__contour' + (focus ? ' is-focus' : '') + '"' + (focus ? ' style="--kontur:' + tone(item, 'tief') + '"' : '') + ' d="' + arcPath(CFG.contourRadius, a - CFG.contourDeg, a + CFG.contourDeg) + '"/>';
    });
    if (opts.namen) {
      var uid = 'rm' + (++bilder);
      GROUPS.forEach(function (g, gi) {
        /* Der Name in der unteren Hälfte läuft gegen den Uhrzeigersinn, so steht er nie auf dem Kopf. */
        var mitte = segAngle(gi * 3 + 1), a0 = mitte - 56, a1 = mitte + 56, unten = mitte > 90 && mitte < 270;
        bahnen += '<path id="' + uid + '-' + g.id + '" d="' + (unten ? arcPathRev(CFG.labelOuter, a1, a0) : arcPath(CFG.labelOuter, a0, a1)) + '"/>';
        namen += '<text class="rad__ring-label" dominant-baseline="central" style="--band:var(--' + g.id + '-tief)"><textPath href="#' + uid + '-' + g.id + '" startOffset="50%" text-anchor="middle">' + g.label.replace('&', '&amp;') + '</textPath></text>';
      });
    }
    var label = opts.label || 'Resonanzrad: ' + count + ' von ' + ITEMS.length + ' Elementen ausgefüllt';
    root.innerHTML = '<div class="rad-mini" role="img" aria-label="' + label + '"><div class="rad__bild"></div>' + farben +
      '<svg class="rad__svg" viewBox="0 0 320 320" aria-hidden="true" focusable="false">' + (bahnen ? '<defs>' + bahnen + '</defs>' : '') + '<path class="rad__linien" d="' + linienPath() + '"/>' + konturen + zeichen + namen + '</svg>' +
      (zeichen ? '<div class="rad__center" aria-hidden="true"><span>Ich</span></div>' : '') + '</div>';
    return { done: count, total: ITEMS.length };
  }

  window.ElanumResonanzrad = {
    mount: mount,
    mini: mini,
    groups: GROUPS, items: ITEMS, icons: ICONS,
    iconSvg: iconSvg
  };
})();
