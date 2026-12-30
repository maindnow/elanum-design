/* Nur für die Seite des Bausteins, nicht Teil des Pakets. */
(function () {
  'use strict';
  const F = window.ElanumFaecher, B = window.ElanumFaecherBeispiel, M = window.ElanumMenschen;
  const allein = felder => ({ du: B.profil('Du', felder), eig: B.zeigt.acht, texte: 'umfeld', elemente: felder });
  const STAND = { zwei: () => M.umfeldOrt('Sam'), du: () => allein(B.felder.alle), geburt: () => allein(B.felder.geburt), leer: () => allein([]) };
  let stand = 'zwei';
  const ansicht = M.person(document.querySelector('[data-person]'), () => STAND[stand]());
  const knoepfe = document.querySelectorAll('[data-stand]');
  knoepfe.forEach(b => b.addEventListener('click', () => {
    stand = b.dataset.stand;
    knoepfe.forEach(x => x.setAttribute('aria-pressed', String(x === b)));
    ansicht.zeige({ neu: true, wechsel: 'ruecken' });
  }));

  const bild = (name, zeigt) => B.faecher(B.zuZweit(name, B.felder.alle, {}, zeigt || B.zeigt.acht)[1]);
  const familie = B.kreise.find(k => k.name === 'Familie').leute.map(n => bild(n));
  const KLEIN = [
    ['Du', 'mit deiner Farbe', F.zeichen(B.faecher(B.du), { name: 'Lina', wer: 'du' })],
    ['Sam', 'alles bekannt', F.zeichen(bild('Sam'), { name: 'Sam' })],
    ['Vera', 'erst Geburt', F.zeichen(bild('Vera'), { name: 'Vera' })],
    ['Dan', 'bei der Arbeit', F.zeichen(bild('Dan', B.zeigt.arbeit), { name: 'Dan' })],
    ['Familie', 'eine Gruppe', F.zeichen(F.gruppe(familie), { gruppe: true })]
  ];
  document.querySelector('[data-klein]').innerHTML = KLEIN.map(([name, text, svg]) => `<li>${svg}<b>${name}</b><small>${text}</small></li>`).join('');
})();
