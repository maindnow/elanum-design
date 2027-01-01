/* ELANUM Sandbild · Seite. Jede Wahl ändert die Bühne und das Markup darunter. */
(function () {
  'use strict';
  var $ = function (s) { return document.querySelector(s); };
  var START = { aufbau: 'sand', muster: 'farbsand', ton: 'hell', lauf: 'ruht', wischen: 'aus' };
  var WAHL = [
    ['sandbild', 'Form', [['flaeche', 'Fläche'], ['sand', 'Nur Sand'], ['zeichen', 'Zeichen']]],
    ['aufbau', 'Aufbau', [['sand', 'Aus Sand'], ['kreise', 'Aus Kreisen'], ['licht', 'Lichtspur']]],
    ['muster', 'Muster', [['farbsand', 'Farbsand'], ['wellen', 'Wellen']]],
    ['ton', 'Ton', [['hell', 'Hell'], ['tinte', 'Tinte']]],
    ['lauf', 'Nach dem Aufbau', [['ruht', 'Kommt zur Ruhe'], ['dauernd', 'Läuft weiter']]]
  ];
  var w = { sandbild: 'flaeche', aufbau: 'sand', muster: 'farbsand', ton: 'hell', lauf: 'ruht', wischen: 'an' };
  var bild = ElanumSandbild.mount($('#probe'), w);
  $('#wahl').innerHTML = WAHL.map(function (g) {
    return '<fieldset class="probe__gruppe"><legend>' + g[1] + '</legend><div class="segmented">' + g[2].map(function (o) {
      return '<button type="button" data-k="' + g[0] + '" data-v="' + o[0] + '">' + o[1] + '</button>';
    }).join('') + '</div></fieldset>';
  }).join('');
  function zeigen() {
    Array.prototype.forEach.call(document.querySelectorAll('[data-k]'), function (b) { b.setAttribute('aria-pressed', String(w[b.dataset.k] === b.dataset.v)); });
    $('#code').textContent = '<div class="sandbild" data-sandbild="' + w.sandbild + '"' + Object.keys(START).filter(function (k) { return w[k] !== START[k]; }).map(function (k) { return ' data-' + k + '="' + w[k] + '"'; }).join('') + '></div>';
  }
  $('#wahl').addEventListener('click', function (e) {
    var b = e.target.closest('[data-k]'); if (!b) return;
    w[b.dataset.k] = b.dataset.v; bild.set(w); zeigen();
    if (/aufbau|lauf|sandbild|muster/.test(b.dataset.k)) bild.play();
  });
  $('#nochmals').addEventListener('click', function () { bild.play(); });
  var reduced = matchMedia('(prefers-reduced-motion: reduce)'), paused = false, toggle = $('[data-motion-toggle]');
  function sync() {
    var off = paused || reduced.matches;
    document.body.dataset.motion = off ? 'off' : 'on';
    toggle.setAttribute('aria-pressed', String(off)); toggle.disabled = reduced.matches; $('#nochmals').disabled = off;
    toggle.textContent = reduced.matches ? 'Bewegung reduziert' : paused ? 'Bewegung fortsetzen' : 'Bewegung pausieren';
    document.dispatchEvent(new CustomEvent('elanum:motion', { detail: { off: off } }));
  }
  toggle.addEventListener('click', function () { paused = !paused; sync(); });
  reduced.addEventListener('change', sync);
  zeigen(); sync();
})();
