/* ============================================================
   ELANUM Segmentleiste 6.2 · Reiter mit mehr als vier Zielen
   Zur Klasse .segmented--wischbar in base.css. Die Leiste steht
   in einer Zeile und ist waagrecht wischbar. Dieses Skript

   - holt den aktiven Reiter beim Laden in den Blick
     (aria-selected, aria-pressed oder aria-current),
   - hält einen gewählten oder fokussierten Reiter im Blick,
   - setzt --fade-l und --fade-r: ein weicher Rand auf der Seite,
     wo es weitergeht.

     ElanumSegmented.mount(leiste)    eine Leiste, die später erscheint
     ElanumSegmented.zeigen(leiste)   den aktiven Reiter neu in den Blick holen

   Beim Laden montiert es jede .segmented--wischbar von selbst.
   Drückt jemand mit Maus oder Finger, rückt die Leiste erst nach
   dem Klick. Sonst läge beim Loslassen schon ein anderer Reiter
   unter dem Zeiger und der Klick ginge verloren.
   Die Seite rollt dabei nie senkrecht, nur die Leiste waagrecht.
   Ohne Skript bleibt die Leiste wischbar, der aktive Reiter
   kann dann ausserhalb stehen.
   ============================================================ */
(function () {
  'use strict';
  var RAND = 32;   /* Breite des weichen Rands in px, wie --space-8 */
  var AKTIV = '[aria-selected=true],[aria-pressed=true],[aria-current]:not([aria-current=false])';

  function ruhig() {
    return (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) || document.body.getAttribute('data-motion') === 'off';
  }

  function rand(leiste) {
    var rest = leiste.scrollWidth - leiste.clientWidth - leiste.scrollLeft;
    leiste.style.setProperty('--fade-l', leiste.scrollLeft > 1 ? RAND + 'px' : '0px');
    leiste.style.setProperty('--fade-r', rest > 1 ? RAND + 'px' : '0px');
  }

  /* Steht ziel nicht ganz ausserhalb des weichen Rands, rückt sein Anfang an den Rand.
     Das ist genau ein Rastpunkt (scroll-padding in base.css), das Einrasten verschiebt also nichts mehr.
     Am Ende der Leiste begrenzt der Browser, der Reiter steht dann ganz rechts ohne weichen Rand. */
  function holen(leiste, ziel, sanft) {
    if (!ziel || leiste.scrollWidth <= leiste.clientWidth) { rand(leiste); return; }
    var l = leiste.getBoundingClientRect(), z = ziel.getBoundingClientRect();
    var links = z.left - l.left, rechts = l.right - z.right;
    var amAnfang = leiste.scrollLeft <= 1, amEnde = leiste.scrollWidth - leiste.clientWidth - leiste.scrollLeft <= 1;
    var verdeckt = links < (amAnfang ? 0 : RAND) || rechts < (amEnde ? 0 : RAND);
    if (verdeckt) leiste.scrollTo({ left: leiste.scrollLeft + links - RAND, behavior: sanft && !ruhig() ? 'smooth' : 'auto' });
    rand(leiste);
  }

  function zeigen(leiste, sanft) { holen(leiste, leiste.querySelector(AKTIV), sanft); }

  function mount(leiste) {
    if (!leiste || leiste._elanumSegmented) return;
    leiste._elanumSegmented = true;
    leiste.addEventListener('scroll', function () { rand(leiste); }, { passive: true });
    leiste.addEventListener('click', function () { requestAnimationFrame(function () { zeigen(leiste, true); }); });
    /* Der Fokus kommt schon beim Drücken. Solange der Zeiger unten ist, bleibt die Leiste stehen, nach dem Klick holt
       der Handler darüber den gewählten Reiter. Mit der Tastatur rückt sie sofort. */
    var zeiger = false, los = function () { zeiger = false; removeEventListener('pointerup', los, true); removeEventListener('pointercancel', los, true); };
    leiste.addEventListener('pointerdown', function () { zeiger = true; addEventListener('pointerup', los, true); addEventListener('pointercancel', los, true); });
    leiste.addEventListener('focusin', function (e) { if (e.target !== leiste && !zeiger) holen(leiste, e.target, true); });
    if (window.ResizeObserver) new ResizeObserver(function () { rand(leiste); }).observe(leiste);
    zeigen(leiste, false);
  }

  function alle() { Array.prototype.forEach.call(document.querySelectorAll('.segmented--wischbar'), function (l) { if (l._elanumSegmented) zeigen(l, false); else mount(l); }); }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', alle); else alle();
  /* Schriften verändern die Breiten: danach noch einmal messen. */
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(alle);

  window.ElanumSegmented = { mount: mount, zeigen: zeigen };
})();
