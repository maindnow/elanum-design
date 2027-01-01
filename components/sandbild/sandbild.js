/* ============================================================
   ELANUM Sandbild
   Eine Kugel aus Sand steigt auf, der Sand rieselt ab und gibt das
   Zeichen frei. Material und Licht aus dem Design System, der Ablauf
   aus dem Hintergrund für Handy und Mac (wallpaper/). Braucht kern.js davor.

   Markup: <div class="sandbild" data-sandbild="flaeche"></div>
     data-sandbild  flaeche · Sand mit Zeichen, füllt seinen Platz
                    sand    · nur Sand, füllt seinen Platz
                    zeichen · frei stehend, quadratisch, weicher Rand
     data-aufbau    sand (3,6 s, steigt aus dem Sand) · kreise (4,2 s) ·
                    licht (4,2 s, Lichtspur) · aus
     data-muster    farbsand · wellen
     data-ton       hell · tinte · auto (folgt dem System)
     data-lauf      ruht (Aufbau, dann kommt der Sand zur Ruhe) · dauernd
     data-staerke   0 bis 100, Start 50
     data-groesse   Grösse des Zeichens, 50 bis 170, Start 100
     data-platz     Platz des Zeichens in Prozent, "50 42"
     data-wischen   an · das Zeichen folgt dem Finger und gleitet zurück

   Sparsam: startet erst, wenn es zu sehen ist, hält ausserhalb des
   Bilds an, zeichnet höchstens 60 Bilder je Sekunde und senkt die
   Auflösung, wenn das Gerät nicht nachkommt. In Ruhe rechnet nichts.
   Reduzierte Bewegung und Pause (body[data-motion=off], elanum:motion)
   zeigen das fertige Bild. Tab beendet den Aufbau.

   API: ElanumSandbild.mount(root, { …dieselben Namen, bilder }) gibt
        { play(), set(werte), destroy() } zurück. mountAll(scope) montiert
        jedes [data-sandbild]. Ereignis am Element: sandbild:aufgebaut.
   ============================================================ */
(function () {
  'use strict';
  var script = document.currentScript, hier = script ? script.src : location.href;
  var url = function (p) { return new URL(p, hier).href; };
  var BILDER = { logo: url('../../assets/sandbild/zeichen.webp'), form: url('../../assets/sandbild/form.webp'), ablauf: url('../../assets/sandbild/ablauf.webp') };
  var FLACH = url('../../assets/ELANUM-Master-Spektrum-Harmonic.svg');
  var AUFBAU = { kreise: 0, sand: 1, licht: 2 };
  var NACHLAUF = 4, AUSKLANG = 4;        /* Sekunden Bewegung nach dem Aufbau, dann Sekunden bis zur Ruhe */
  var PUNKTE = 1.6e6;                    /* höchstens so viele Bildpunkte */
  var reduced = matchMedia('(prefers-reduced-motion: reduce)'), dunkel = matchMedia('(prefers-color-scheme: dark)');
  var mounted = [], pause = false;
  function motionOn() { return !pause && !reduced.matches && document.body.dataset.motion !== 'off'; }

  function mount(root, opts) {
    if (root._sandbild) return root._sandbild;
    opts = opts || {};
    var w = {}, START = { sandbild: 'flaeche', aufbau: 'sand', muster: 'farbsand', ton: 'hell', lauf: 'ruht', staerke: 50, groesse: 100, platz: '', wischen: 'aus' };
    for (var k in START) w[k] = opts[k] !== undefined ? opts[k] : root.dataset[k] || START[k];
    var canvas = null, sand = null, nah = false, sichtbar = false, gespielt = false, gemeldet = false, tot = false, fehler = false;
    var takt = 0, vorher = 0, ruhe = 0, schaerfe = 1, langsam = 0, dauer = 0, gezaehlt = 0, davor = 0, scharf = 1, fest = false, finger = null;
    var ersatz = root.querySelector('.sandbild__ersatz');

    function attribute() {
      root.classList.add('sandbild');
      root.dataset.sandbild = w.sandbild; root.dataset.wischen = w.wischen;
      root.dataset.ton = w.ton === 'auto' ? (dunkel.matches ? 'tinte' : 'hell') : w.ton;
      if (w.sandbild !== 'sand' && !ersatz) {
        ersatz = document.createElement('img'); ersatz.className = 'sandbild__ersatz';
        ersatz.src = FLACH; ersatz.alt = ''; ersatz.width = ersatz.height = 960; root.prepend(ersatz);
      }
      if (ersatz) ersatz.hidden = w.sandbild === 'sand';
    }
    function werte() {
      var frei = w.sandbild === 'zeichen', p = String(w.platz || (frei ? '50 50' : '50 42')).split(/[\s,]+/).map(Number);
      var flaeche = Math.max(1, root.clientWidth * root.clientHeight);
      return {
        ohne: w.sandbild === 'sand', style: w.muster === 'wellen' ? 0 : 1, aufart: AUFBAU[w.aufbau] === undefined ? 1 : AUFBAU[w.aufbau],
        ton: root.dataset.ton === 'tinte' ? 1 : 0, intensity: w.staerke / 100, size: w.groesse / 100 * (frei ? 1.1 : 1),
        x: p[0] / 100, y: p[1] / 100, fps: 60, dauer: 3.6, dpr: Math.min(window.devicePixelRatio || 1, 2, Math.sqrt(PUNKTE / flaeche)) * schaerfe
      };
    }
    function aufbauend() { return w.sandbild !== 'sand' && w.aufbau !== 'aus'; }
    /* Ein Takt für Zeit, Ausklang und Tempo des Geräts. Das Zeichnen selbst macht kern.js. */
    function zaehlen(jetzt) {
      takt = 0; if (!sand || !sichtbar || !motionOn()) return;
      var dt = (jetzt - vorher) / 1000; vorher = jetzt;
      if (dt < .5) {
        gezaehlt++; dauer += dt; if (dt > .024) langsam++;
        /* Alle 30 Bilder prüfen. Kommt das Gerät nicht nach, sinkt die Auflösung in möglichst einem Schritt.
           Hilft das nichts, gibt das Gerät den Takt vor (Stromsparmodus): Dann bleibt das Bild scharf. */
        if (gezaehlt >= 30) {
          var mittel = dauer / gezaehlt;
          if (langsam > 12 && !fest) {
            if (davor && mittel > .85 * davor) { schaerfe = scharf; fest = true; }
            else if (schaerfe > .45) { davor = mittel; scharf = schaerfe; schaerfe = Math.max(.42, schaerfe * Math.min(.8, Math.sqrt(.02 / mittel))); }
            sand.set(werte());
          } else davor = 0;
          gezaehlt = langsam = dauer = 0;
        }
      }
      if (sand.stand() >= 1) {
        melden();
        if (w.lauf !== 'dauernd' && !finger) {
          ruhe += Math.min(dt, .1);
          var rest = 1 - Math.max(0, ruhe - NACHLAUF) / AUSKLANG;
          if (rest <= 0) { sand.set({ tempo: 0, paused: true }); return; }
          sand.tempo(rest * rest * (3 - 2 * rest));
        }
      }
      takt = requestAnimationFrame(zaehlen);
    }
    function melden() { if (!gemeldet) { gemeldet = true; root.dispatchEvent(new CustomEvent('sandbild:aufgebaut', { bubbles: true })); } }
    function fertig() { return w.lauf !== 'dauernd' && ruhe >= NACHLAUF + AUSKLANG; }
    function stellen() {
      if (!sand) return;
      var an = motionOn(), neu = werte();
      neu.ruhig = !an; neu.paused = !an || !sichtbar || fertig();
      if (!an) { gespielt = true; ruhe = NACHLAUF + AUSKLANG; }
      sand.set(neu);
      if (!an) { melden(); return; }
      if (sichtbar && !gespielt) { gespielt = true; spielen(); return; }
      if (!neu.paused && !takt) { vorher = performance.now(); takt = requestAnimationFrame(zaehlen); }
    }
    function spielen() {
      gemeldet = false; ruhe = 0;
      sand.tempo(1); if (aufbauend()) sand.aufbau(); else sand.fertig();
      stellen();
    }
    function bauen() {
      if (canvas || tot || fehler) return;
      canvas = document.createElement('canvas'); canvas.className = 'sandbild__leinwand'; canvas.setAttribute('aria-hidden', 'true');
      root.prepend(canvas);
      var c = canvas; /* Nimmt das Gerät den Grafikspeicher weg, steht so lange das flache Zeichen da. */
      c.addEventListener('webglcontextlost', function () { if (canvas === c && !tot) root.classList.add('is-fort'); });
      try {
        sand = window.ElanumSandBauen(canvas, Object.assign({}, window.ElanumSandShader, BILDER, opts.bilder));
        if (!sand) throw new Error('kein WebGL');
        c.addEventListener('webglcontextrestored', function () { if (canvas === c && !tot) root.classList.remove('is-fort'); });
      } catch (e) { ohne(); return; }
      var s = sand;
      s.set({ paused: true });
      if (aufbauend() && motionOn()) root.classList.add('is-wartend');
      s.bereit.then(function () { if (tot) return; root.classList.add('is-bereit'); root.classList.remove('is-wartend'); stellen(); }, ohne);
    }
    function ohne() { /* kein WebGL oder Bilder fehlen: Sandton und flaches Zeichen bleiben */
      if (tot) return;
      fehler = true; if (sand) sand.ende(); sand = null; if (canvas) canvas.remove(); canvas = null;
      root.classList.remove('is-bereit', 'is-wartend', 'is-fort'); melden();
    }

    var bald = new IntersectionObserver(function (e) { if (e[e.length - 1].isIntersecting) { nah = true; bald.disconnect(); bauen(); } }, { rootMargin: '200px' });
    var sicht = new IntersectionObserver(function (e) { sichtbar = e[e.length - 1].intersectionRatio > 0; if (root.classList.contains('is-bereit')) stellen(); }, { threshold: [0, .15] });
    var mass = new ResizeObserver(function () { if (root.classList.contains('is-bereit')) sand.set(werte()); });
    function ab(e) {
      if (w.wischen !== 'an' || !sand || !motionOn() || (e.target.closest && e.target.closest('a,button,input,select,textarea'))) return;
      finger = { id: e.pointerId, x: e.clientX, y: e.clientY };
      if (fertig()) ruhe = NACHLAUF;
      sand.set({ paused: false }); if (!takt) { vorher = performance.now(); takt = requestAnimationFrame(zaehlen); }
    }
    function zieht(e) { if (finger && finger.id === e.pointerId) sand.wischen(e.clientX - finger.x, e.clientY - finger.y); }
    function los(e) { if (finger && finger.id === e.pointerId) { finger = null; if (sand) sand.wischen(); ruhe = Math.min(ruhe, NACHLAUF); } }
    root.addEventListener('pointerdown', ab); window.addEventListener('pointermove', zieht);
    window.addEventListener('pointerup', los); window.addEventListener('pointercancel', los);

    var api = {
      /* Spielt den Aufbau von vorn. Bei ausgeschalteter Bewegung bleibt das fertige Bild. */
      play: function () { if (sand && motionOn()) { gespielt = true; spielen(); } },
      /* Ändert Werte im Betrieb, mit denselben Namen wie die Attribute. */
      set: function (neu) { for (var n in neu) if (n in w) w[n] = neu[n]; attribute(); if (w.lauf === 'dauernd') { ruhe = 0; if (sand) sand.tempo(1); } if (root.classList.contains('is-bereit')) stellen(); },
      /* Räumt alles weg, für Seitenwechsel in der App. */
      destroy: function () {
        tot = true; bald.disconnect(); sicht.disconnect(); mass.disconnect(); cancelAnimationFrame(takt);
        root.removeEventListener('pointerdown', ab); window.removeEventListener('pointermove', zieht);
        window.removeEventListener('pointerup', los); window.removeEventListener('pointercancel', los);
        if (sand) sand.ende(); sand = null; if (canvas) canvas.remove();
        root.classList.remove('is-bereit', 'is-wartend', 'is-fort'); root.dataset.ton = w.ton; delete root._sandbild;
        mounted = mounted.filter(function (m) { return m !== api; });
      },
      _stellen: function () { attribute(); if (root.classList.contains('is-bereit')) stellen(); },
      _tab: function () { if (sand && sand.stand() < 1) sand.fertig(); }
    };
    attribute(); bald.observe(root); sicht.observe(root); mass.observe(root);
    mounted.push(api); root._sandbild = api;
    return api;
  }
  function alle(name) { mounted.slice().forEach(function (m) { m[name](); }); }
  document.addEventListener('elanum:motion', function (e) { pause = !!(e.detail && e.detail.off); alle('_stellen'); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Tab') alle('_tab'); });
  reduced.addEventListener('change', function () { alle('_stellen'); });
  dunkel.addEventListener('change', function () { alle('_stellen'); });
  window.ElanumSandbild = {
    mount: mount,
    mountAll: function (scope) { return Array.prototype.map.call((scope || document).querySelectorAll('[data-sandbild]'), function (n) { return mount(n); }); }
  };
})();
