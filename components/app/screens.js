/* ============================================================
   ELANUM App-Screens · Vorschau
   Inhalte und Abläufe der Beispielseiten. Nicht Teil des Pakets:
   Die App bringt ihre eigenen Daten mit und nutzt nur den Rahmen
   (app.css, app.js) und die Bausteine.
   Alles bleibt in diesem Dokument: kein Versand, keine Speicherung.
   ============================================================ */
(function () {
  'use strict';
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var A = window.ElanumApp, R = window.ElanumResonanzrad;
  /* Antwort am Ort der Handlung: Der Knopf des Formulars zeigt «läuft» und «bestätigt»
     (assets/button.js). In der Vorschau wartet nichts wirklich, darum eine kurze Frist. */
  function commit(form, after, still) {
    var button = form.querySelector('[data-commit]');
    if (!button || !window.ElanumButton) { after(); return; }
    if (button.getAttribute('aria-disabled') === 'true') return;
    /* still() sagt, ob die Handlung noch gilt. Wer das Sheet schliesst, während der Knopf läuft, bricht ab: Der Knopf kehrt zur Ruhe zurück. */
    window.ElanumButton.commit(button, function () {
      return new Promise(function (done, stop) { setTimeout(function () { if (still && !still()) stop(new Error('abgebrochen')); else done(); }, 900); });
    }).then(after, function () {});
  }
  var screen = document.body.dataset.screen;
  var reduced = matchMedia('(prefers-reduced-motion: reduce)');
  var calm = function () { return reduced.matches || document.body.dataset.motion === 'off'; };
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function icon(id) { return A.iconSvg(id); }
  function radIcon(id) { return R ? R.iconSvg(id) : ''; }

  /* Seiten, die es als Vorschau gibt. Alle anderen Ziele zeigen „Folgt“. */
  var PAGES = ['heute', 'ich', 'umfeld', 'weg', 'entdecken', 'chats', 'profil', 'aktivitaeten', 'ankommen'];
  var href = function (id) { return PAGES.indexOf(id) >= 0 ? id + '.html' : 'folgt.html?s=' + id; };
  var kosmosOf = function (id) {
    var k = A.kosmen.filter(function (k) { return k.items.some(function (it) { return it.id === id; }); })[0];
    return k ? k.id : 'resonanz';
  };

  var current = screen;
  if (screen === 'folgt') current = new URLSearchParams(location.search).get('s') || 'likes';
  if (screen === 'astrologie' || screen === 'so-bist-du') current = 'ich';   /* beide gehören zu Ich */
  /* Zu zweit: Der Mensch steht in der Adresse, Titel und Rückweg folgen ihm. Nach dem Match führt der Rückweg zu den Chats. */
  var wer = new URLSearchParams(location.search).get('wer') || 'Sam', imDating = ['Noah', 'Elias', 'Luca'].indexOf(wer) >= 0;
  var wenige = new URLSearchParams(location.search).has('wenige');   /* höchstens sechs Kontakte: ohne Gruppen */
  if (screen === 'zwei') {
    var kreis = window.ElanumFaecherBeispiel.kreisVon(wer);
    if (!kreis && !imDating) { wer = 'Sam'; kreis = 'Partnerschaft'; }
    current = imDating ? 'chats' : 'umfeld';
    $('.app-kicker').textContent = imDating ? 'Euer Chat ist offen' : kreis;
    $('.app-title .wort').textContent = wer;
    document.title = 'ELANUM · Du und ' + wer;
    var zurueck = $('.app-head__zurueck');
    zurueck.href = imDating ? 'chats.html#' + wer.toLowerCase() : wenige ? 'umfeld.html?wenige=1' : 'umfeld.html#' + kreis.toLowerCase().replace(/ /g, '-');
    if (imDating) $('span', zurueck).textContent = 'Chats';
  }
  A.mount({ kosmos: kosmosOf(current), current: current, href: href, base: '../../' });
  $$('svg[data-rad-icon]').forEach(function (s) { s.outerHTML = radIcon(s.getAttribute('data-rad-icon')); });

  /* ---------- Heute ---------- */
  if (screen === 'heute') {
    var mini = $('[data-mini-rad]');
    if (mini && R) { var st = R.mini(mini, { focus: 'personality' }); $('[data-mini-rad-count]').textContent = st.done + ' von ' + st.total + ' ausgefüllt'; }
    A.dayArc($('[data-day-arc]'), { now: '19:10' });
    /* Herkunft je Aussage: der Baustein Fliesstext, leise Stufe. */
    if (window.ElanumFliesstext) {
      var tagQuellen = {
        'astrology': { text: 'Mond in den Fischen. Der Mond wechselt etwa alle zweieinhalb Tage das Zeichen. In den Fischen färbt er, wie du Stimmungen wahrnimmst.', href: 'ich.html' },
        'numerology': { text: 'Persönlicher Tag 7, aus deinem Geburtsdatum und dem heutigen Datum. Die 7 steht für Rückzug und Nachdenken.', href: 'ich.html' }
      };
      var wocheQuellen = {
        'astrology': { text: 'Saturn steht diese Woche deinem Mond gegenüber. Saturn steht für Struktur und Grenzen, dein Mond für dein Gefühl.', href: 'ich.html' }
      };
      /* 5.1.1: Stimme, «Für deinen Tag» (zwei Zeilen) und «Heute aus deiner Woche». */
      ['[data-day-voice]', '[data-day-text]', '[data-day-focus]'].forEach(function (s) { if ($(s)) ElanumFliesstext.mount($(s), { quellen: tagQuellen }); });
      ['[data-week-text]', '[data-week-line]'].forEach(function (s) { if ($(s)) ElanumFliesstext.mount($(s), { quellen: wocheQuellen }); });
    }
    $('[data-note]').addEventListener('submit', function (e) {
      e.preventDefault();
      var v = $('#noteField').value.trim();
      if (!v) { $('[data-note-state]').textContent = 'Schreibe zuerst einen Satz.'; return; }
      commit(e.currentTarget, function () { $('[data-note-state]').textContent = 'Behalten für heute. Nur in dieser Vorschau.'; });
    });
  }

  /* ---------- Ich ---------- */
  if (screen === 'ich' && R) R.mount($('[data-resonanzrad]'), { heading: 'h2', next: 'personality' });

  /* ---------- Weg: Zeitstufe ---------- */
  if (screen === 'weg') {
    $$('[data-scale]').forEach(function (b) {
      b.addEventListener('click', function () { $$('[data-scale]').forEach(function (x) { x.setAttribute('aria-pressed', String(x === b)); }); });
    });
  }

  /* ---------- Fächer: die Seiten, auf denen ein Mensch steht ----------
     Vorlage und Reihenfolge stehen in menschen.js, die Menschen und Sätze in ../faecher/beispiel.js. */
  var F = window.ElanumFaecher, B = window.ElanumFaecherBeispiel, M = window.ElanumMenschen;
  var liste = function (werte, klasse, name) { return '<ul class="' + klasse + '" aria-label="' + name + '">' + werte.map(function (w) { return '<li>' + esc(w) + '</li>'; }).join('') + '</ul>'; };
  var rillen = function (n, da) { var s = ''; for (var i = 0; i < n; i++) s += '<i' + (i <= da ? ' class="ist-da"' : '') + '></i>'; return '<span class="striche" aria-hidden="true">' + s + '</span>'; };
  /* Nach dem Match gilt im Datingkosmos alles ausser Vertrauen. Das teilt ihr dort nie. */
  var ohneVertrauen = function () { return B.felder.alle.filter(function (f) { return f !== 'attachment'; }); };
  var nachMatch = function (name) {
    return { du: B.du, andere: B.zuZweit(name, B.felder.alle, { welt: ohneVertrauen() })[1], name: name, eig: B.zeigt.acht, texte: 'umfeld', dating: true };
  };

  if (screen === 'ich' && F && B) $('[data-mein-faecher]').innerHTML = F.zeichen(B.faecher(B.du), { name: 'Lina', wer: 'du' });

  if (screen === 'so-bist-du') M.person($('[data-person]'), function () { return { du: B.du, eig: B.zeigt.acht, texte: 'umfeld' }; });

  if (screen === 'umfeld') {
    var kreisAus = function () { var h = decodeURIComponent(location.hash.slice(1)); return B.kreise.map(function (k) { return k.name; }).filter(function (n) { return n.toLowerCase().replace(/ /g, '-') === h; })[0]; };
    M.uebersicht($('[data-uebersicht]'), {
      kreis: kreisAus(), wenige: wenige,
      href: function (n) { return 'zwei.html?wer=' + encodeURIComponent(n) + (wenige ? '&wenige=1' : ''); },
      stand: function (s) {
        $('[data-kicker]').textContent = s.kreis || wenige ? 'Tippe auf einen Menschen' : 'Tippe auf eine Gruppe';
        history.replaceState(null, '', s.kreis ? '#' + s.kreis.toLowerCase().replace(/ /g, '-') : location.pathname + location.search);
      }
    });
  }

  if (screen === 'zwei') {
    if (wer === 'Mia') kind(wer);
    else M.person($('[data-person]'), function () { return imDating ? nachMatch(wer) : M.umfeldOrt(wer); });
  }

  /* ---------- Ein Kind: sieben Fragen, eine nach der anderen ----------
     Die Eltern beobachten, das Kind beantwortet nichts. Das Bild steht, mit jeder Antwort öffnet sich ein Bauch.
     Tippen beantwortet und geht weiter. Mit den Pfeiltasten wählst du nur, «Weiter» bestätigt. */
  function kind(name) {
    var FRAGEN = B.zeigt.kind.map(function (k) { return B.texte.kind.filter(function (e) { return e.id === k; })[0]; });
    var schritt = 0, antwort = {}, host = $('[data-person]');
    var ohneName = function (t) { return t.replace('{n} ', '').replace(' {n}', ''); };
    var fragen = function () {
      var f = FRAGEN[schritt], a = antwort[f.id];
      return '<div class="faecher-frage">' + rillen(FRAGEN.length, schritt) + '<div class="app-next"><p class="app-next__kicker">Was hast du zuletzt gesehen?</p><h2 class="app-next__title" tabindex="-1">' + f.anlass + ' …</h2></div>' +
        '<fieldset class="wahl"><legend class="visually-hidden">' + f.anlass + '</legend>' + [ohneName(f.pol[0]), 'mal so, mal so', ohneName(f.pol[1])].map(function (t, i) {
          return '<label class="wahl__punkt glow-edge"><input type="radio" name="kind" value="' + i + '"' + (a === i ? ' checked' : '') + '><span>' + t + '</span></label>';
        }).join('') + '</fieldset><div class="faecher-frage__weg">' + (schritt ? '<button type="button" class="app-more glow-edge" data-frage="zurueck">Zurück</button>' : '') +
        '<button type="button" class="app-more glow-edge" data-frage="offen">Weiss ich nicht</button><button type="button" class="app-more glow-edge" data-frage="behalten"' + (a == null ? ' hidden' : '') + '>Weiter</button></div></div>';
    };
    var ort = function () {
      var fertig = schritt >= FRAGEN.length;
      B.beobachte(name, antwort);
      return { du: B.du, andere: B.zuZweit(name, B.felder.alle, { nur: Object.keys(antwort), welt: B.felder.kind, beobachtet: true }, B.zeigt.kind)[1], name: name, eig: B.zeigt.kind, texte: 'kind',
        grund: 'Das zählt bei Kindern nicht.', eingeschaetzt: true, herkunft: 'So hast du es beobachtet', ohneFrage: true,
        gewaehlt: fertig ? '' : FRAGEN[schritt].id, statt: fertig ? '' : fragen(),
        /* Solange die Fragen laufen, führt ein Tipp im Bild zur Frage dieser Eigenschaft. */
        beimWaehlen: function (id) {
          if (fertig) return false;
          var i = FRAGEN.map(function (f) { return f.id; }).indexOf(id); if (i >= 0) weiter(i);
          return true;
        },
        mehr: fertig ? '<div class="faecher-frage__weg"><button type="button" class="button button--secondary glow-edge" data-frage="vorn">Antworten ändern</button></div>' : '' };
    };
    var ansicht = M.person(host, ort);
    var weiter = function (n) { schritt = n; ansicht.zeige({ neu: true }); ansicht.fokusTitel(); };
    host.addEventListener('click', function (e) {
      var b = e.target.closest('[data-frage]'), i = e.target.closest('.wahl__punkt input');
      if (i && e.detail) { antwort[FRAGEN[schritt].id] = +i.value; weiter(schritt + 1); return; }
      if (!b) return;
      if (b.dataset.frage === 'offen') delete antwort[FRAGEN[schritt].id];
      weiter(b.dataset.frage === 'vorn' ? 0 : b.dataset.frage === 'zurueck' ? schritt - 1 : schritt + 1);
    });
    host.addEventListener('change', function (e) {
      var i = e.target.closest('.wahl__punkt input'), f = FRAGEN[schritt]; if (!i || !f || antwort[f.id] === +i.value) return;
      antwort[f.id] = +i.value; ansicht.zeichne(); $('[data-frage="behalten"]', host).hidden = false;
    });
  }

  /* ---------- Dating-Profil: einmal fragen, jeder entscheidet für sich ----------
     Du siehst deinen Fächer, wie ihn andere vor dem Match sehen: drei Eigenschaften, nur aus der Persönlichkeit. */
  if (screen === 'profil') {
    var FREI = {
      '': { t: 'Drei Eigenschaften von dir', s: 'Andere sehen sie schon vor dem Match. Danach sehen sie auch Mitgefühl und Gelassenheit. Du kannst das jederzeit ändern.' },
      ja: { t: 'Andere sehen diese drei', s: 'Nach dem Match sehen sie auch Mitgefühl und Gelassenheit.' },
      nein: { t: 'Vor dem Match sieht niemand deinen Fächer', s: 'Nach dem Match gilt, was du bei jedem Fragebogen gewählt hast.' }
    };
    var frei = '', profil = M.person($('[data-person]'), function () {
      return { du: B.verdeckt(B.profil('Du', ['personality'], { allein: true }), frei === 'nein' ? [] : B.zeigt.vorher), eig: B.zeigt.vorher, texte: 'umfeld', dating: true, grund: 'Vor dem Match sieht das niemand.', text: FREI[frei], tatenImText: true };
    }, { taten: $('[data-taten]') });
    $('[data-taten]').addEventListener('click', function (e) {
      var b = e.target.closest('[data-frei]'); if (!b) return;
      frei = b.dataset.frei;
      $$('[data-frei]').forEach(function (x) { x.hidden = !!frei === !!x.dataset.frei; });
      $('[data-fertig]').hidden = !frei;
      profil.zeige({ neu: true }); profil.fokusTitel();
    });
  }

  /* ---------- Entdecken: ein Mensch je Ansicht, drei Stationen ----------
     Ohne Tagesgrenze, ohne Foto, ohne Ort und ohne Zahl. Vor dem Match liegen drei Eigenschaften offen, der Rest ist
     gepunktet. Gibt jemand nichts frei, ist sein ganzer Fächer gepunktet, der Satz verrät nicht warum. Nach dem Match
     öffnet sich der Fächer an derselben Stelle. */
  var PEOPLE = [
    { id: 'noah', name: 'Noah', age: 38, match: true, line: 'Ich höre lieber eine Frage zu viel als eine zu wenig.',
      prompts: [['Ein guter Sonntag', 'Lange frühstücken, dann irgendwohin, wo man weit sieht.'], ['Was ich gerade lerne', 'Nicht jede Frage sofort zu beantworten.']],
      facts: ['Keine Kinder', 'Raucht nicht'], interests: ['Wandern', 'Kaffee', 'Tiefe Gespräche'] },
    { id: 'elias', name: 'Elias', age: 41, line: 'Am liebsten zu Fuss, egal wohin.',
      prompts: [['Ein perfekter Abend', 'Ein Tisch draussen, zu viel Brot, niemand muss früh weg.'], ['Woran ich glaube', 'Dass man Orte zu Fuss besser kennenlernt.']],
      facts: ['Hat Kinder', 'Raucht nicht'], interests: ['Spazieren', 'Essen gehen', 'Freunde', 'Reisen'] },
    { id: 'luca', name: 'Luca', age: 36, match: true, zu: true, line: 'Ich koche, du wählst die Musik.',
      prompts: [['Ein guter Sonntag', 'Markt am Morgen, Kochen am Nachmittag, Gäste am Abend.'], ['Was mich zum Lachen bringt', 'Hunde, die sich für Menschen halten.']],
      facts: ['Offen für Kinder', 'Trinkt gelegentlich'], interests: ['Kochen', 'Märkte', 'Tiere'] }
  ];

  if (screen === 'entdecken') {
    var artikel = $('[data-mensch]'), zwischen = $('[data-zwischen]'), taten = $('[data-taten]'), ansage = $('[data-ansage]');
    var warten = PEOPLE.slice(), uebersprungen = [], letzte = null, station = 0, themenGezeigt = false;
    var jetzt = null, stand = 'mensch';   /* mensch: vor deiner Antwort, moment: du hast Ja gesagt, match: ihr beide */
    var tiefe = A.sheet($('#tiefeSheet')), menue = A.sheet($('#menueSheet'));
    var schloss = '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><rect x="4" y="10" width="16" height="11" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/></svg>';
    var haken = '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="8.5"/><path d="M8.4 12.3l2.5 2.5 4.8-5.3"/></svg>';
    var geprueft = '<span class="mensch__geprueft">' + haken + 'Verifiziert</span>';
    var bilder = function (p) { return '<p class="mensch__bilder">' + schloss + '<span>Eure Bilder seht ihr beide, sobald auch ' + esc(p.name) + ' dich kennenlernen möchte.</span></p>'; };
    var frage = function (q) { return '<figure class="worte"><figcaption>' + esc(q[0]) + '</figcaption><blockquote>«' + esc(q[1]) + '»</blockquote></figure>'; };
    var STATIONEN = ['Ihr zwei', 'Zum Anhören', 'Aus dem Leben'];

    /* Die Pfeile der drei Stationen stehen links und rechts vom Titel, wie auf «Ich». */
    var kopf = function (h2) {
      var pfeil = function (d, name, zu) { return '<button class="app-icon-button glow-edge" type="button" data-blatt="' + d + '" aria-label="' + name + '"' + (zu ? ' aria-disabled="true"' : '') + '>' + icon(d < 0 ? 'zurueck' : 'weiter') + '</button>'; };
      return '<div class="faecher-stationen">' + pfeil(-1, 'Vorige Ansicht', !station) + '<div>' + rillen(3, station) + '<p class="mensch__station" role="status">' + STATIONEN[station] + '</p>' + h2 + '</div>' + pfeil(1, 'Nächste Ansicht', station === 2) + '</div>';
    };
    var klang = function (name) { var s = ''; for (var i = 0; i < 44; i++) s += '<i style="--h:' + (24 + 62 * Math.abs(Math.sin(i * 1.7 + name.length))).toFixed(0) + '%"></i>'; return s; };
    var anhoeren = function (p) {
      return '<div class="mensch__stimme"><button class="button button--secondary button--icon glow-edge" type="button" data-stimme aria-pressed="false" aria-label="Stimme anhören"><svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5.5v13l10.5-6.5z"/></svg></button><span class="mensch__ton" aria-hidden="true">' + klang(p.name) + '</span></div>' + frage(p.prompts[0]);
    };
    var leben = function (p) {
      return liste(p.facts.slice(0, 3), 'mensch__fakten', 'Lebensfakten') + liste(p.interests.slice(0, 4), 'marken', 'Interessen') + bilder(p) +
        '<button class="button button--secondary button--compact glow-edge" type="button" data-mehr aria-haspopup="dialog">Mehr lesen</button>';
    };
    var ort = function () {
      var p = jetzt;
      if (stand === 'match') { var n = nachMatch(p.name); n.unterSatz = 'Euer Chat ist offen. Ab jetzt seht ihr auch eure Bilder.'; return n; }
      var o = { du: B.du, andere: B.zuZweit(p.name, ['personality'], { allein: true }, p.zu ? [] : B.zeigt.vorher)[1], name: p.name, eig: B.zeigt.vorher, texte: 'umfeld', dating: true, grund: 'Das siehst du nach dem Match.', ohneFrage: true };
      if (stand === 'moment') { o.text = { t: 'Jetzt ist ' + p.name + ' dran', s: 'Sagt ' + p.name + ' auch Ja, öffnet sich euer Chat. Dann seht ihr beide eure Bilder.' }; return o; }
      if (p.zu) o.text = { t: 'Nach dem Match seht ihr mehr', s: 'Dann liegen eure Fächer aufeinander. Hör dir vorher die Stimme an.' }; else o.unterSatz = 'Mehr öffnet sich nach dem Match.';
      o.kopf = kopf; if (station) o.inhalt = station === 1 ? anhoeren(p) : leben(p);
      o.beimWaehlen = function () { if (!station) return false; station = 0; ansicht.zeige(); return true; };
      return o;
    };
    jetzt = warten[0];
    var ansicht = M.person(artikel, ort, { taten: taten });

    /* Der Titel der Seite nennt den Menschen. Statt eines Menschen steht dort «Entdecken». */
    var kopfzeile = function (p) {
      var k = $('[data-kicker]'), h = $('#menschName');
      k.innerHTML = !p ? '' : stand === 'match' ? esc(p.name) + ' möchte dich auch kennenlernen' : p.age + ' Jahre ' + geprueft; k.hidden = !p;
      h.innerHTML = p ? 'Du und <em class="wort">' + esc(p.name) + '</em>.' : '<em class="wort">Entdecken</em>.';
      $('.app-head__title').textContent = h.textContent; $('[data-menue]').hidden = !p;
    };
    /* Wechsel zwischen Mensch, Moment, Match, Themen und Ende. Die Leiste unten bleibt, nur ihre Knöpfe wechseln. */
    var leiste = function (art) {
      var mitMensch = art === 'mensch' || art === 'moment' || art === 'match';
      artikel.hidden = !mitMensch; zwischen.hidden = mitMensch;
      if (!mitMensch) zwischen.after(taten);
      $$('[data-bei]', taten).forEach(function (b) { b.hidden = b.dataset.bei !== art; });
      if (art === 'mensch') {
        var z = $('[data-zurueckholen]'); z.hidden = !letzte;
        if (letzte) z.setAttribute('aria-label', letzte.name + ' zurückholen');
      }
    };
    var nachOben = function () { scrollTo({ top: 0, behavior: calm() ? 'auto' : 'smooth' }); };
    var zeige = function (art, p, wechsel) {
      stand = art; jetzt = p; station = 0; zwischen.innerHTML = ''; leiste(art); kopfzeile(p); ansicht.zeige({ neu: true, wechsel: wechsel }); nachOben();
    };
    var zeigeMensch = function () {
      if (warten.length) return zeige('mensch', warten[0]);
      if (!themenGezeigt) { themenGezeigt = true; return zeigeZwischen('themen'); }
      zeigeZwischen('ende');
    };
    var zeigeZwischen = function (art) {
      leiste(art); kopfzeile(null);
      var titel = function (html) { return '<h2 class="zwischen__titel" id="zwischenTitel" tabindex="-1">' + html + '</h2>'; };
      if (art === 'themen') {
        var offen = R.items.filter(function (it) { return !it.done; });
        zwischen.innerHTML = titel('Mach dein Bild schärfer.') + '<p class="secondary">Noch ' + offen.length + ' Themen zu dir sind offen. Mit jeder Antwort wird dein Fächer genauer.</p>';
      } else {
        var n = uebersprungen.length;
        zwischen.innerHTML = titel('Du hast alle Profile gesehen.') + '<p class="secondary">' + (n === 1 ? 'Du hast 1 Profil übersprungen. Du kannst es dir noch einmal ansehen.' : n ? 'Du hast ' + n + ' Profile übersprungen. Du kannst sie dir noch einmal ansehen.' : 'Den aktuellen Kreis hast du durchgesehen.') + '</p>';
      }
      nachOben(); $('#zwischenTitel').focus({ preventScroll: true });
    };
    /* Führt ein Knopf im Blatt zum nächsten Menschen, steht der Fokus nach dem Schliessen auf dessen Namen. */
    var gewechselt = false;
    var fokusTitel = function () { $(artikel.hidden ? '#zwischenTitel' : '#menschName').focus({ preventScroll: true }); };
    [['#tiefeSheet', tiefe], ['#menueSheet', menue]].forEach(function (d) {
      $(d[0]).addEventListener('close', function () { if (gewechselt) { gewechselt = false; fokusTitel(); } });
    });
    var schliesse = function (blatt, wahl) { if ($(wahl).open) { gewechselt = true; blatt.close(); } };
    var ausSheet = function () { schliesse(tiefe, '#tiefeSheet'); };
    $$('[data-weiter]').forEach(function (b) {
      b.addEventListener('click', function () {
        letzte = warten.shift(); uebersprungen.push(letzte); zeigeMensch(); ausSheet();
        ansage.textContent = letzte.name + ' übersprungen.' + (warten.length ? ' Jetzt ' + warten[0].name + ', ' + warten[0].age + '.' : '');
      });
    });
    $$('[data-kennenlernen]').forEach(function (b) {
      b.addEventListener('click', function () {
        var p = warten.shift(), s = $('[data-schreiben]'); letzte = null;
        s.textContent = p.name + ' schreiben'; s.href = 'chats.html#' + p.id;
        zeige(p.match ? 'match' : 'moment', p, p.match ? 'oeffnen' : ''); ausSheet(); fokusTitel();
      });
    });
    $('[data-zurueckholen]').addEventListener('click', function () {
      warten.unshift(uebersprungen.pop()); letzte = null; zeigeMensch();
      ansage.textContent = 'Jetzt ' + warten[0].name + ', ' + warten[0].age + '.'; fokusTitel();
    });
    $$('[data-weitere]').forEach(function (b) { b.addEventListener('click', function () { zeigeMensch(); fokusTitel(); }); });
    $('[data-neu]').addEventListener('click', function () {
      warten = uebersprungen.length ? uebersprungen : PEOPLE.slice(); uebersprungen = []; letzte = null; themenGezeigt = false; zeigeMensch(); fokusTitel();
    });
    $('[data-menue]').addEventListener('click', function () { menue.open(); });
    $('[data-blockieren]').addEventListener('click', function () {
      var p = jetzt; warten = warten.filter(function (x) { return x !== p; }); letzte = null; zeigeMensch(); schliesse(menue, '#menueSheet'); ansage.textContent = p.name + ' blockiert.';
    });

    /* Blättern: Pfeile, Pfeiltasten und Wischen mit dem Finger ab 40 px. Der Wechsel steht sofort, das Bild bleibt. */
    var blaettere = function (d) { if (stand !== 'mensch' || station + d < 0 || station + d > 2) return; station += d; ansicht.zeige(); };
    artikel.addEventListener('click', function (e) {
      var b = e.target.closest('button'); if (!b) return;
      if (b.dataset.blatt) { blaettere(+b.dataset.blatt); ansicht.fokus('[data-blatt="' + b.dataset.blatt + '"]'); }
      if (b.dataset.stimme != null) { var an = b.getAttribute('aria-pressed') !== 'true'; b.setAttribute('aria-pressed', String(an)); b.setAttribute('aria-label', an ? 'Stimme anhalten' : 'Stimme anhören'); }
    });
    artikel.addEventListener('keydown', function (e) {
      if (e.altKey || e.ctrlKey || e.metaKey || (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') || !e.target.closest('.app-next')) return;
      e.preventDefault(); blaettere(e.key === 'ArrowRight' ? 1 : -1); ansicht.fokus('[data-blatt="' + (e.key === 'ArrowRight' ? 1 : -1) + '"]');
    });
    var zug = null;
    artikel.addEventListener('pointerdown', function (e) { zug = e.pointerType === 'mouse' ? null : { x: e.clientX, y: e.clientY }; });
    artikel.addEventListener('pointerup', function (e) {
      if (!zug) return;
      var dx = e.clientX - zug.x, dy = e.clientY - zug.y; zug = null;
      if (Math.abs(dx) >= 40 && Math.abs(dx) > Math.abs(dy)) blaettere(dx < 0 ? 1 : -1);
    });
    artikel.addEventListener('pointercancel', function () { zug = null; });

    /* «Mehr lesen» zeigt nur, was der Mensch selbst schreibt. Was ELANUM vergleicht, steht im Fächer. */
    artikel.addEventListener('click', function (e) {
      var b = e.target.closest('[data-mehr]'); if (!b) return;
      var p = jetzt;
      $('[data-tiefe-titel]').textContent = p.name + ', ' + p.age;
      $('[data-tiefe]').innerHTML = '<p class="tiefe__stand">' + geprueft + '</p>' +
        '<section class="app-section" aria-labelledby="tiefePerson"><h3 class="app-section__title" id="tiefePerson">Das sagt ' + esc(p.name) + ' über sich</h3>' +
          p.prompts.map(frage).join('') +
          '<div class="tiefe__teil"><h4 class="app-kicker">Über ' + esc(p.name) + '</h4><p>' + esc(p.line) + '</p></div>' +
          '<div class="tiefe__teil"><h4 class="app-kicker">Lebensfakten</h4>' + liste(p.facts, 'mensch__fakten', 'Lebensfakten') + '</div>' +
          '<div class="tiefe__teil"><h4 class="app-kicker">Interessen</h4>' + liste(p.interests, 'marken', 'Interessen') + '</div></section>' + bilder(p);
      tiefe.open(b); $('.app-sheet__body', $('#tiefeSheet')).scrollTop = 0; $('#tiefeSheet').scrollTop = 0;
      $('[data-tiefe-titel]').focus({ preventScroll: true });
    });
    zeigeMensch();
  }

  /* ---------- Chats: Liste und Verlauf ---------- */
  var CHATS = [
    { id: 'noah', name: 'Noah', when: 'Jetzt', isNew: true, preview: 'Möchte dich auch kennenlernen',
      element: { label: 'Ein guter Sonntag', quote: 'Lange frühstücken, dann irgendwohin, wo man weit sieht.' },
      messages: [['them', 'Schön, dass du auch Ja gesagt hast. Wo siehst du am liebsten weit?', '19:02']],
      ideas: ['Am liebsten vom Hörnli aus. Und du?', 'Was gehört für dich zu einem langen Frühstück?', 'Welche Frage stellst du gern zu viel?'] },
    { id: 'elias', name: 'Elias', when: '18:20', preview: 'Dann bis Donnerstag beim Hafen?',
      messages: [['them', 'Hast du am Donnerstag Zeit für einen Spaziergang?', '17:48'], ['me', 'Gern. Nach der Arbeit, so ab halb sieben?', '18:05'], ['them', 'Dann bis Donnerstag beim Hafen?', '18:20']],
      ideas: [] },
    { id: 'luca', name: 'Luca', when: 'Mo', preview: 'Du: Das klingt nach einem guten Plan.',
      messages: [['them', 'Ich probiere am Wochenende ein neues Rezept aus. Mit Kürbis.', 'Mo 20:11'], ['me', 'Das klingt nach einem guten Plan.', 'Mo 20:30']],
      ideas: [] }
  ];
  if (screen === 'chats') {
    var split = $('[data-chats]'), list = $('[data-chat-list]'), body = $('[data-thread-body]'), active = 0;
    var desktop = matchMedia('(min-width:1024px)');
    var renderList = function () {
      list.innerHTML = CHATS.map(function (c, i) {
        return '<li><a class="app-row glow-edge' + (c.isNew ? ' is-new' : '') + '" href="#' + c.id + '" data-chat="' + i + '"' + (desktop.matches && i === active ? ' aria-current="true"' : '') + '>' +
          '<span class="person">' + esc(c.name[0]) + '</span><span class="app-row__body"><span class="app-row__title">' + esc(c.name) + '</span>' +
          '<span class="app-row__text">' + esc(c.preview) + '</span></span><span class="app-row__meta">' + esc(c.when) + (c.isNew ? '<span class="visually-hidden">, neu</span>' : '') + '</span></a></li>';
      }).join('');
    };
    var bubble = function (m) { return '<div class="bubble' + (m[0] === 'me' ? ' bubble--me' : '') + '">' + esc(m[1]) + '<span class="bubble__time">' + (m[0] === 'me' ? 'Du · ' : '') + esc(m[2]) + '</span></div>'; };
    var renderThread = function () {
      var c = CHATS[active];
      $('[data-thread-name]').textContent = c.name;
      $('[data-thread-initial]').textContent = c.name[0];
      $('[data-thread-space]').href = 'zwei.html?wer=' + encodeURIComponent(c.name);
      $('[data-composer-label]').textContent = 'Nachricht an ' + c.name;
      body.innerHTML = '<p class="app-thread__day">Heute</p>' +
        (c.element ? '<div class="bubble bubble--element"><span class="bubble__resonance">' + icon('likes') + 'Ihr möchtet euch beide kennenlernen</span><strong class="t-heading">' + esc(c.element.label) + '</strong><span>«' + esc(c.element.quote) + '»</span></div>' : '') +
        c.messages.map(bubble).join('');
      $('[data-thread-ideas]').hidden = !c.ideas.length;
      $('[data-thread-chips]').innerHTML = c.ideas.map(function (t) { return '<button class="idea glow-edge" type="button">' + esc(t) + '</button>'; }).join('');
    };
    var setView = function (view) { split.dataset.view = view; document.body.dataset.view = view; };
    var open = function (i, push) {
      active = i; CHATS[i].isNew = false; renderList(); renderThread(); setView('detail');
      if (push && !desktop.matches) history.pushState({ chat: i }, '', '#' + CHATS[i].id);
      if (!desktop.matches) { scrollTo(0, 0); $('[data-back]').focus(); }
    };
    list.addEventListener('click', function (e) { var a = e.target.closest('[data-chat]'); if (!a) return; e.preventDefault(); open(+a.dataset.chat, true); });
    $('[data-back]').addEventListener('click', function () { if (history.state && history.state.chat != null) history.back(); else { setView('list'); renderList(); } });
    addEventListener('popstate', function () { setView(history.state && history.state.chat != null ? 'detail' : 'list'); renderList(); });
    $('[data-thread-chips]').addEventListener('click', function (e) { var b = e.target.closest('.idea'); if (!b) return; $('#message').value = b.textContent; $('#message').focus(); });
    $('[data-composer]').addEventListener('submit', function (e) {
      e.preventDefault();
      var v = $('#message').value.trim(); if (!v) return;
      var to = active;
      commit(e.currentTarget, function () {
        CHATS[to].messages.push(['me', v, 'Jetzt']); CHATS[to].ideas = []; CHATS[to].preview = 'Du: ' + v; CHATS[to].when = 'Jetzt';
        $('#message').value = ''; renderThread(); renderList();
      });
    });
    desktop.addEventListener('change', function () { renderList(); });
    var start = CHATS.map(function (c) { return '#' + c.id; }).indexOf(location.hash);
    renderList(); renderThread();
    if (start >= 0) open(start, false); else setView(desktop.matches ? 'detail' : 'list');
  }

  /* ---------- Aktivitäten: Karten und Sheet ----------
     Wie in der App (activities.*): Gruppengrösse 2 bis 8, die gastgebende Person eingeschlossen, immer ein fester Termin.
     Wer mitkommen möchte, sendet eine Anfrage. Teilnehmende, Treffpunkt und Gespräch gibt es erst mit der Zusage. */
  var EVENTS = [
    { kind: 'Essen', day: '16', dow: 'Do', month: 'Okt', date: 'Do, 16.10.2025', title: 'Abendessen zu sechst', time: '19:30 bis 22:30', place: 'Zürich, Kreis 4', seats: 6, people: ['Selin', 'Tim', 'Ana', 'Ruedi'],
      text: 'Sechs Menschen, ein Tisch, drei Gänge. Den Treffpunkt siehst du mit der Zusage. Am Tisch hilft eine Karte mit Fragen beim Anfangen.', host: 'Selin' },
    { kind: 'Draussen', day: '18', dow: 'Sa', month: 'Okt', date: 'Sa, 18.10.2025', title: 'Auf den Uetliberg, ohne Eile', time: '09:00 bis 13:00', place: 'Zürich, Triemli', seats: 8, people: ['Jonas', 'Mira', 'Pascal', 'Lou', 'Nina', 'Ben', 'Ida'],
      text: 'Ein langsamer Aufstieg, oben ein Tee aus der Thermoskanne. Wer schneller ist, wartet. Gutes Schuhwerk genügt.', host: 'Jonas' },
    { kind: 'Stille', day: '19', dow: 'So', month: 'Okt', date: 'So, 19.10.2025', title: 'Eine Stunde ohne Worte', time: '17:00 bis 18:00', place: 'Winterthur, Altstadt', seats: 6, people: ['Ana', 'Mira'],
      text: 'Gemeinsam schweigen, danach ein Satz pro Person. Für alle, die Ruhe lieber teilen als suchen.', host: 'Ana' },
    { kind: 'Kochen', day: '22', dow: 'Mi', month: 'Okt', date: 'Mi, 22.10.2025', title: 'Kochen mit Kürbis', time: '18:30 bis 21:30', place: 'Zürich, Wiedikon', seats: 8, people: ['Tim', 'Lou', 'Selin', 'Pascal', 'Nina', 'Ben'],
      text: 'Wir kochen zusammen, was der Markt gerade hat. Alle schneiden mit, alle essen mit.', host: 'Tim' }
  ];
  if (screen === 'aktivitaeten') {
    var gefragt = {}, grid = $('[data-events]'), sheetEl = $('#eventSheet'), eventSheet = A.sheet(sheetEl), opened = 0;
    var gruppe = function (e) { return 'Gruppengrösse ' + e.seats + ', ' + e.people.length + ' dabei'; };
    var gastgeber = function (e) { return '<span class="event__host"><span class="person person--sm" aria-hidden="true">' + esc(e.host[0]) + '</span>Vorhaben von ' + esc(e.host) + '</span>'; };
    var renderEvents = function () {
      grid.innerHTML = EVENTS.map(function (e, i) {
        var feature = i === 0;
        return '<li' + (feature ? ' class="event-feature"' : '') + '><button class="' + (feature ? 'app-hero' : 'app-card') + ' event glow-edge" type="button" data-event="' + i + '" aria-haspopup="dialog">' +
          (feature ? '<span class="event__flag">Diese Woche besonders</span>' : '') +
          '<span class="event__date" aria-hidden="true"><span class="event__day">' + e.day + '</span>' + e.dow + ' · ' + e.month + '</span>' +
          '<span class="event__head"><span class="event__kind">' + esc(e.kind) + '<span class="visually-hidden">, ' + esc(e.date) + '</span></span><span class="event__title">' + esc(e.title) + '</span></span>' +
          (feature ? '<span class="event__text">' + esc(e.text) + '</span>' : '') +
          '<span class="event__meta"><span>' + icon('uhr') + esc(e.time.split(' ')[0]) + '</span><span>' + icon('ort') + esc(e.place) + '</span></span>' +
          '<span class="event__foot">' + gastgeber(e) + '<span class="event__seats">' + (gefragt[i] ? '<strong>Anfrage offen</strong>' : gruppe(e)) + '</span></span></button></li>';
      }).join('');
    };
    var renderSheet = function () {
      var e = EVENTS[opened];
      $('[data-event-kind]').textContent = e.kind;
      $('[data-event-body]').innerHTML =
        '<h2 class="t-title" id="eventTitle">' + esc(e.title) + '</h2>' +
        '<dl class="event-facts"><div><dt>' + icon('uhr') + '<span class="visually-hidden">Zeit</span></dt><dd>' + esc(e.date) + '<span>' + esc(e.time) + '</span></dd></div>' +
        '<div><dt>' + icon('ort') + '<span class="visually-hidden">Ort</span></dt><dd>' + esc(e.place) + '</dd></div></dl>' +
        '<p>' + esc(e.text) + '</p>' +
        '<div class="who">' + gastgeber(e) + '<span class="secondary">' + gruppe(e) + '</span></div>' +
        '<section class="rsvp" aria-labelledby="fragTitel"><h3 class="app-section__title" id="fragTitel">Möchtest du mitkommen?</h3>' +
          (gefragt[opened] ? '' : '<p class="secondary">Erst mit der Zusage bekommst du Zugriff auf Teilnehmende, Treffpunkt und Gespräch.</p>') +
          '<div data-anfrage-stand role="status">' + (gefragt[opened] ? '<div class="status" data-role="info"><span class="status__sign" aria-hidden="true">i</span><div><strong class="status__title">Anfrage offen</strong><p class="status__text">Deine Anfrage ist offen. Du findest sie unter Meine Aktivitäten.</p></div></div>' : '') + '</div>' +
          '<button class="button' + (gefragt[opened] ? ' button--secondary glow-edge' : '') + '" type="button" data-anfrage>' + (gefragt[opened] ? 'Anfrage zurückziehen' : 'Anfrage senden') + '</button></section>';
    };
    grid.addEventListener('click', function (e) {
      var b = e.target.closest('[data-event]'); if (!b) return;
      opened = +b.dataset.event; sheetEl.setAttribute('data-sheet-return', '[data-event="' + opened + '"]');
      renderSheet(); eventSheet.open(b);
    });
    sheetEl.addEventListener('click', function (e) {
      if (!e.target.closest('[data-anfrage]')) return;
      gefragt[opened] = !gefragt[opened]; renderSheet(); renderEvents();
      $('[data-anfrage]', sheetEl).focus();
      var st = $('[data-anfrage-stand] .status', sheetEl); if (st) document.dispatchEvent(new CustomEvent('elanum:status', { detail: { element: st } }));
    });
    $$('.erleben-when button').forEach(function (b) {
      b.addEventListener('click', function () { $$('.erleben-when button').forEach(function (x) { x.setAttribute('aria-pressed', String(x === b)); }); });
    });
    renderEvents();
  }

  /* ---------- Ankommen: der Einstieg, ein Schirm und eine Frage ----------
     Aufbau, Reihenfolge und Texte wie in der App (EinstiegGast.svelte, Registrierung, Willkommen).
     Alle Schirme stehen im HTML, hier wird umgeschaltet. Nichts wird gespeichert oder verschickt. */
  if (screen === 'ankommen') {
    var REIHE = ['datum', 'satz-1', 'satz-2', 'satz-3', 'email', 'code', 'vorname', 'nachname', 'geschlecht', 'ort', 'zeit', 'wohnort', 'willkommen'];
    var schirm = 'datum';
    var kasten = function (id) { return $('[data-schritt="' + id + '"]'); };
    var wert = function (n) { var f = $('[name="' + n + '"]'); return f ? f.value.trim() : ''; };
    var rad = function (name, done, label) { var h = $('[data-rad="' + name + '"]'); if (h && R) R.mini(h, { done: done, label: label }); };
    var STERNE = ['astrology', 'numerology', 'human-design'];
    var ganzeZeit = function () { return /^\d{1,2}$/.test(wert('stunde')) && /^\d{1,2}$/.test(wert('minute')) && +wert('stunde') < 24 && +wert('minute') < 60; };
    var zeichneZeit = function () {
      var ganz = ganzeZeit();
      rad('zeit', ganz ? STERNE : ['numerology'], ganz ? 'Resonanzrad: 3 Elemente stehen, 6 Elemente füllst du mit Fragen zu dir' : 'Resonanzrad: 1 Element steht aus deinem Geburtsdatum, 2 Elemente werden mit deiner Geburtszeit genau, 6 Elemente füllst du mit Fragen zu dir');
    };
    rad('leer', [], 'Resonanzrad: noch leer, es beginnt mit deinem Geburtsdatum');
    rad('spaeter', STERNE, 'Resonanzrad: 6 Elemente sind noch offen');
    rad('willkommen', STERNE, 'Resonanzrad: 3 von 9 Elementen gefüllt');
    zeichneZeit();

    /* Jede Prüfung gibt den Satz zum Fehler und das Feld dazu zurück, oder nichts. */
    var PRUEFE = {
      datum: function () {
        var t = +wert('tag'), m = +wert('monat'), j = +wert('jahr'), d = new Date(j, m - 1, t), heute = new Date();
        if (!/^\d{4}$/.test(wert('jahr')) || d.getFullYear() !== j || d.getMonth() !== m - 1 || d.getDate() !== t) return ['Bitte gib Tag, Monat und Jahr vollständig ein.', 'tag'];
        if (new Date(j + 18, m - 1, t) > heute) return ['ELANUM ist ab 18 Jahren. Schau gern wieder vorbei, sobald du 18 bist.', 'tag'];
      },
      email: function () {
        if (!/^\S+@\S+\.\S{2,}$/.test(wert('email'))) return ['Bitte gültige E-Mail-Adresse eingeben.', 'email'];
        if (!$('[name="agb"]').checked) return ['Bitte bestätige die AGB und die Datenschutzerklärung.', 'agb'];
      },
      code: function () { if (!/^\d{6}$/.test(wert('code'))) return ['Ungültiger oder abgelaufener Code. Fordere einen neuen an.', 'code']; },
      vorname: function () { if (!wert('vorname')) return ['Bitte trag deine Vornamen laut Identitätskarte ein.', 'vorname']; },
      geschlecht: function () { if (!$('[name="geschlecht"]:checked')) return ['Bitte wähle dein Geschlecht aus.', 'geschlecht']; },
      ort: function () { if (!wert('ort')) return ['Bitte wähle deinen Geburtsort aus.', 'ort']; },
      zeit: function () { if (!ganzeZeit()) return ['Bitte gib deine Geburtszeit ein oder wähle «Später ergänzen».', 'stunde']; },
      wohnort: function () { if (!wert('wohnort')) return ['Bitte wähle deinen Wohnort aus.', 'wohnort']; }
    };
    var melde = function (id, fund) {
      var k = kasten(id), box = $('[data-fehler]', k);
      $$('[aria-invalid]', k).forEach(function (f) { f.removeAttribute('aria-invalid'); });
      if (!box) return;
      box.innerHTML = fund ? '<div class="status" data-role="error"><span class="status__sign" aria-hidden="true">!</span><p class="status__text">' + esc(fund[0]) + '</p></div>' : '';
      if (fund) { var f = $('[name="' + fund[1] + '"]', k); f.setAttribute('aria-invalid', 'true'); f.focus(); }
    };
    var fuelle = function () {
      var zwei = function (n) { return ('0' + wert(n)).slice(-2); };
      $('[data-email]').textContent = wert('email') || 'lina@example.com';
      $('[data-vorname]').textContent = wert('vorname') || 'Lina';
      $('[data-geburt]').textContent = [zwei('tag') + '.' + zwei('monat') + '.' + wert('jahr'), ganzeZeit() ? zwei('stunde') + ':' + zwei('minute') : 'Uhrzeit offen', wert('ort').split(',')[0] || 'Ort offen'].join(', ');
    };
    /* Schirm zeigen: von oben, Fokus auf der Überschrift. Beim Laden bleibt der Fokus, wo er ist. */
    var zeige = function (id, laden) {
      if (!kasten(id)) id = 'datum';
      melde(schirm); schirm = id; fuelle();
      $$('[data-schritt]').forEach(function (k) { k.hidden = k.dataset.schritt !== id; });
      scrollTo(0, 0);
      if (!laden) $('#t-' + id).focus({ preventScroll: true });
      if (id === 'code') {
        var karte = $('[data-karte]');
        karte.setAttribute('aria-pressed', 'false');
        setTimeout(function () { if (schirm === 'code' && karte.getAttribute('aria-pressed') === 'false') karte.click(); }, calm() ? 0 : 420);
      }
    };
    var geh = function (id) { history.pushState({ schirm: id }, '', '#' + id); zeige(id); };
    addEventListener('popstate', function () { zeige(location.hash.slice(1) || 'datum'); });
    zeige(location.hash.slice(1) || 'datum', true);

    $$('[data-weiter]').forEach(function (b) {
      b.addEventListener('click', function () {
        var fund = PRUEFE[schirm] && PRUEFE[schirm]();
        melde(schirm, fund);
        if (!fund) geh(REIHE[REIHE.indexOf(schirm) + 1]);
      });
    });
    /* Der Satz zum Fehler geht, sobald jemand etwas ändert. */
    ['input', 'change'].forEach(function (art) { $('#main').addEventListener(art, function () { melde(schirm); }); });
    $$('[data-zurueck]').forEach(function (b) { b.addEventListener('click', function () { geh(REIHE[REIHE.indexOf(schirm) - 1]); }); });
    $$('[data-zu]').forEach(function (b) {
      b.addEventListener('click', function () {
        if (schirm === 'nachname') $('[name="nachname"]').value = '';
        if (schirm === 'zeit') { $('[name="stunde"]').value = ''; $('[name="minute"]').value = ''; zeichneZeit(); }
        geh(b.dataset.zu);
      });
    });
    $('[data-erneut]').addEventListener('click', function () { $('[data-ansage]').textContent = 'Wir haben dir einen Code an ' + $('[data-email]').textContent + ' geschickt.'; });

    /* Datum und Uhrzeit: nur Ziffern, ein volles Segment gibt an das nächste weiter, Rücktaste im leeren geht zurück. */
    $$('.segmente').forEach(function (g) {
      var f = $$('input', g);
      f.forEach(function (i, n) {
        i.addEventListener('input', function () {
          i.value = i.value.replace(/\D/g, '');
          if (i.value.length >= i.maxLength && f[n + 1]) { f[n + 1].focus(); f[n + 1].select(); }
          if (g.classList.contains('segmente--zeit')) zeichneZeit();
        });
        i.addEventListener('keydown', function (e) { if (e.key === 'Backspace' && !i.value && f[n - 1]) f[n - 1].focus(); });
      });
    });
    /* Eingabetaste im Feld geht weiter. Auf den drei Sätzen blättern auch Pfeiltasten und Wischen. */
    $('#main').addEventListener('keydown', function (e) {
      if (e.key === 'Enter' && e.target.matches('input')) { e.preventDefault(); $('[data-weiter]', kasten(schirm)).click(); }
      if (!/^satz/.test(schirm) || e.altKey || e.ctrlKey || e.metaKey) return;
      if (e.key === 'ArrowRight') $('[data-weiter]', kasten(schirm)).click();
      if (e.key === 'ArrowLeft') geh(REIHE[REIHE.indexOf(schirm) - 1]);
    });
    var start = null;
    $('#main').addEventListener('pointerdown', function (e) { start = /^satz/.test(schirm) && e.pointerType !== 'mouse' ? { x: e.clientX, y: e.clientY } : null; });
    $('#main').addEventListener('pointerup', function (e) {
      if (!start) return;
      var dx = e.clientX - start.x, dy = e.clientY - start.y; start = null;
      if (Math.abs(dx) >= 40 && Math.abs(dx) > Math.abs(dy)) geh(REIHE[REIHE.indexOf(schirm) + (dx < 0 ? 1 : -1)]);
    });

    /* Startliste: Der Haken steht nur bei Ja, wie in der App. Danach ist das Rad an der Reihe. */
    var satzText = $('[data-satz-text]'), frageSatz = satzText.textContent;
    $$('[data-satz]').forEach(function (b) {
      b.addEventListener('click', function () {
        var w = b.dataset.satz, li = $('[data-punkt="satz"]'), z = $('.start__zeichen', li);
        li.setAttribute('data-stand-punkt', w === 'ja' ? 'fertig' : w === 'neu' ? 'jetzt' : 'offen');
        $('[data-punkt="rad"]').setAttribute('data-stand-punkt', w === 'neu' ? 'offen' : 'jetzt');
        z.innerHTML = w === 'ja' ? $('[data-punkt="geburt"] .start__zeichen').innerHTML : '2';
        satzText.textContent = w === 'ja' ? 'Abgemacht. Dein Satz kommt ab morgen früh.' : w === 'nein' ? 'Gut, dann bleibt es still. Unter Konto, Benachrichtigungen kannst du es jederzeit einschalten.' : frageSatz;
        $('[data-satz-wahl]').hidden = w !== 'neu'; $('[data-satz="neu"]').hidden = w === 'neu';
        $('[data-rad-knopf]').textContent = w === 'neu' ? 'Nächstes Element füllen' : 'Mehr erfahren';
        $('[data-rad-knopf]').classList.toggle('button--secondary', w === 'neu');
        $$('[data-start-striche] i').forEach(function (s, i) { s.classList.toggle('ist-da', i < (w === 'ja' ? 2 : 1)); });
        $('p[data-stand]').textContent = (w === 'ja' ? 2 : 1) + ' von 3 erledigt';
        $('#satzTitel').focus({ preventScroll: true });
      });
    });
  }

  /* ---------- Astrologie: das Profil eines Elements ----------
     Ein Sprung aus Hauptfläche, Rad, Tabelle oder Inhalt öffnet den Eintrag, bevor der
     Browser rollt, markiert ihn und setzt den Fokus auf seinen Titel. Angesagt wird die
     Überschrift. Ein geöffneter Eintrag bleibt offen, auch nach dem Neuladen (Founder
     der App, 23.11.2026): Gemerkt wird jedes Öffnen und Schliessen im localStorage. */
  if (screen === 'astrologie') {
    var zeige = function (id) {
      var ziel = id && document.getElementById(id);
      if (!ziel) return;
      $$('.app-entry.is-target').forEach(function (e) { e.classList.remove('is-target'); });
      var eintrag = ziel.closest('.app-entry'), klappe = ziel.closest('details');
      if (klappe) klappe.open = true;
      if (eintrag) {
        var lang = eintrag.querySelector('details');
        if (lang) lang.open = true;
        eintrag.classList.add('is-target');
      }
      requestAnimationFrame(function () { ziel.focus({ preventScroll: true }); });
    };
    var vomHash = function () { try { zeige(decodeURIComponent(location.hash.slice(1))); } catch (e) { /* kein gültiges Ziel */ } };
    document.addEventListener('click', function (e) {
      var a = e.target.closest('a[data-vp-sprung]');
      if (a) zeige(decodeURIComponent((a.getAttribute('href') || '').slice(1)));
    });
    addEventListener('hashchange', vomHash);
    var OFFEN = 'elanum_profil_offen';
    var langtexte = Array.prototype.slice.call(document.querySelectorAll('.app-entry > details'));
    var titelVon = function (d) { var t = d.parentNode.querySelector('.app-entry__title'); return t ? t.id : ''; };
    var gemerkt = [];
    try { gemerkt = JSON.parse(localStorage.getItem(OFFEN)) || []; } catch (e) { /* kein Speicher: alles bleibt zu */ }
    langtexte.forEach(function (d) { if (gemerkt.indexOf(titelVon(d)) >= 0) d.open = true; });
    var merke = function () {
      try { localStorage.setItem(OFFEN, JSON.stringify(langtexte.filter(function (d) { return d.open; }).map(titelVon))); } catch (e) { /* kein Speicher */ }
    };
    langtexte.forEach(function (d) { d.addEventListener('toggle', merke); });
    if (location.hash) vomHash();
    /* «Nach oben» erscheint ab dem vierten Bildschirm und bleibt, solange es den Fokus hat. */
    var oben = $('[data-vp-oben]');
    if (oben) {
      var weit = function () { oben.hidden = !(scrollY > 3 * innerHeight || document.activeElement === oben); };
      addEventListener('scroll', weit, { passive: true });
      oben.addEventListener('blur', weit);
      weit();
    }
  }

  /* ---------- Folgt ---------- */
  if (screen === 'folgt') {
    var all = [];
    A.kosmen.forEach(function (k) { k.items.forEach(function (it) { all.push({ id: it.id, label: it.name || it.label, kosmos: k.name }); }); });
    A.more.forEach(function (m) { all.push({ id: m.id, label: m.label, kosmos: 'Menü' }); });
    var f = all.filter(function (x) { return x.id === current; })[0] || { label: 'Folgt', kosmos: '' };
    $('[data-folgt-title]').textContent = f.label;
    $('[data-folgt-kosmos]').textContent = f.kosmos;
    document.title = 'ELANUM · ' + f.label;
  }
})();
