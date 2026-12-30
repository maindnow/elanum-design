/* ============================================================
   ELANUM Menschen-Ansichten · Vorschau
   Zwei Ansichten mit dem Fächer: ein Mensch (allein, zu zweit, Arbeit, Kind, Dating) und die Übersicht im Umfeld.
   Jeder Ort nutzt dieselbe Vorlage in derselben Reihenfolge: Bild, Legende, Titel, Satz, Frage, Karte, dann das Eigene.
   Nicht Teil des Pakets: Die App baut dieselben Ansichten in Svelte, die Klassen dazu kommen aus faecher.css und app.css.
   Braucht resonanzrad.js, faecher.js, beispiel.js, app.js und segmented.js.

   API
     ElanumMenschen.person(host, ort, { taten })   gibt { zeige({ wechsel }), fokusTitel() } zurück.
        ort() beschreibt den Ort bei jedem Zeichnen neu, die Felder stehen bei ORT. taten: Element mit den Handlungen.
     ElanumMenschen.uebersicht(host, { href, kreis, wenige, ohneBlick, stand })   Gruppen, Menschen, deine Wörter als Filter.
        href(name) ist die Seite eines Menschen, stand({ kreis }) meldet den Wechsel der Gruppe.
     ElanumMenschen.umfeldOrt(name)   der Ort «zu zweit» oder «Arbeit» für einen Menschen aus dem Umfeld
   ============================================================ */
(function () {
  'use strict';
  const F = window.ElanumFaecher, B = window.ElanumFaecherBeispiel, EIG = F.eigenschaften;
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const icon = id => window.ElanumApp.iconSvg(id), stelle = id => EIG.findIndex(e => e.id === id);
  const breit = matchMedia('(min-width:900px)'), niedrig = matchMedia('(max-height:700px)');
  let taste = false;
  addEventListener('keydown', () => { taste = true; }, true);
  addEventListener('pointerdown', () => { taste = false; }, true);
  /* Nach einem Wechsel steht der Fokus wieder auf demselben Knopf. Den Ring sieht nur, wer mit der Tastatur arbeitet. */
  const fokus = (host, sel) => { const x = host.querySelector(sel); if (x) x.focus({ preventScroll: true, focusVisible: taste }); };

  const satz = (wer, text, klein) => `<p class="faecher-satz">${F.marke(wer)}<span>${esc(text)}</span>${klein ? `<small>${esc(klein)}</small>` : ''}</p>`;
  const falte = (titel, inhalt, offen) => `<details class="app-fold"${offen ? ' open' : ''}><summary class="app-fold__head">${icon('weiter')}${titel}</summary><div class="app-fold__body">${inhalt}</div></details>`;

  /* ---------- Ein Mensch ----------
     ORT: { du, andere, name, eig, texte: 'umfeld' | 'arbeit' | 'kind', dating, elemente, grund,
            eingeschaetzt, herkunft, ohneFrage, gewaehlt, text: { t, s }, unterSatz, kopf(h2), inhalt, statt, mehr } */
  function person(host, ort, opts) {
    const taten = (opts || {}).taten;
    let o, start = '', gewaehlt = '', hell = false;
    host.innerHTML = '<div class="rad rad--blatt faecher-seite"><div class="rad__stage"><div class="rad__wheel"><div class="rad__wellen" aria-hidden="true"></div><div data-bild></div></div><div data-legende></div></div><div class="faecher-seite__text" data-text></div></div>';
    const text = host.querySelector('[data-text]'), legende = host.querySelector('[data-legende]');
    const bild = F.mount(host.querySelector('[data-bild]'), { waehlen: id => {
      /* Ein zweites Tippen auf dieselbe Eigenschaft bringt den Titel zurück. */
      const zu = hell && gewaehlt === id && !!text.querySelector('[data-karte]'); gewaehlt = zu ? start : id; hell = !zu;
      if (o.beimWaehlen && o.beimWaehlen(id)) return; nurKarte();
    } });

    /* Zählt die Eigenschaft an diesem Ort? Bei der Arbeit und bei Kindern steht sonst nur der Grund. */
    const zaehlt = id => o.dating || !o.andere || o.eig.includes(id), quelle = id => hell && !o.gewaehlt && !o.dating && zaehlt(id);
    function zeichne(wechsel) {
      const id = o.gewaehlt || gewaehlt;
      bild.set({ du: B.faecher(o.du), andere: o.andere && B.faecher(o.andere), name: o.name, gewaehlt: id, quelle: quelle(id), elemente: o.elemente, fern: EIG.map(e => e.id).filter(k => !zaehlt(k)), grund: o.grund, wechsel });
    }

    function karte(id) {
      const i = stelle(id), e = B.texte[o.texte][i], x = o.du[i], y = o.andere && o.andere[i], innen = e.aussen === 0 ? 2 : 0, fern = !zaehlt(id);
      let t = '';
      if (fern || x.zu) t = `<p>${o.grund}</p>`;
      else if (!x.antwort) t = x.teile.length ? '<p>Dazu ist erst deine Geburt bekannt. Darum siehst du hier eine feine Linie.</p>' : '<p>Dazu fehlt noch eine Angabe. Darum ist die Linie hier gepunktet.</p>';
      else {
        t = satz('du', B.satz(e, x.v, 'Du') + '.');
        if (!y) t += o.dating ? '' : `<p>${x.teile.length < 2 ? 'Dazu gibt es erst eine Angabe.' : x.streuung > B.vielseitig ? 'Deine Profile und Antworten zeigen hier verschiedene Seiten.' : 'Deine Profile und Antworten zeigen hier ein ähnliches Bild.'}</p>`;
        else if (y.zu) t += satz('andere', o.grund);
        else if (!y.antwort) t += satz('andere', o.texte === 'kind' ? 'Dazu hast du noch nichts angegeben.' : `Von ${o.name} fehlt dazu noch eine Antwort.`);
        else {
          const tipp = B.tipp(e, x.v, y.v);
          t += satz('andere', B.satz(e, y.v, o.name) + '.', o.eingeschaetzt ? (o.texte === 'kind' ? 'Das hast du beobachtet.' : 'Das ist deine Einschätzung.') : '') + `<p><b>${tipp.kopf}</b> ${tipp.text}</p>`;
        }
      }
      return `<div class="faecher-karte__kopf"><button type="button" class="rad-karte__pfeil" data-schritt="-1" aria-label="Eigenschaft davor">${icon('zurueck')}</button><h2 class="faecher-karte__name" aria-live="polite">${e.name}</h2><button type="button" class="rad-karte__pfeil" data-schritt="1" aria-label="Eigenschaft danach">${icon('weiter')}</button></div>` +
        (fern ? '' : `<p class="faecher-karte__lage"><span>innen: ${e.worte[innen]}</span><span>aussen: ${e.worte[2 - innen]}</span></p>`) + t +
        (quelle(id) ? `<p class="app-kicker">Kräftig im Rad sind die Elemente, aus denen «${e.name}» entsteht.</p>` : '') + (o.andere || o.dating ? '' : herkunft(i));
    }
    /* Nur im eigenen Profil: welches Element was sagt */
    function herkunft(i) {
      const teile = o.du[i].teile.slice().sort((a, b) => b.g - a.g);
      return teile.length ? falte('So entsteht das Ergebnis', `<dl class="app-facts">${teile.map(t => `<dt>${esc(t.f.name)}${t.g > 2 ? ', zählt dreifach' : ''}</dt><dd>${EIG[i].worte[B.lage(t.v)]}</dd>`).join('')}</dl>`) : '';
    }

    /* Am Telefon kleben die Handlungen über der Navigation. Am Rechner und auf niedrigen Bildschirmen stehen sie unter dem
       Titel, damit sie nichts verdecken. Nach dem Tippen steht die Karte am Telefon direkt unter dem Bild. */
    function ordne() {
      const kopf = text.querySelector(':scope>.app-next'), k = text.querySelector('[data-karte]'), aktiv = document.activeElement;
      if (!kopf || !host.isConnected) return;
      if (k) { if (hell && !breit.matches) text.prepend(k); else kopf.after(k); }
      if (taten) { if (breit.matches || niedrig.matches || o.tatenImText) kopf.after(taten); else host.append(taten); }
      behalte(aktiv);
    }
    /* Beim Umziehen verliert ein Knopf den Fokus. Er bekommt ihn zurück. */
    function behalte(knopf) { if (taten && knopf !== document.activeElement && taten.contains(knopf)) knopf.focus({ preventScroll: true, focusVisible: taste }); }
    breit.addEventListener('change', ordne); niedrig.addEventListener('change', ordne);

    function nurKarte() { const k = text.querySelector('[data-karte]'); if (k) k.innerHTML = karte(gewaehlt); ordne(); zeichne(); }

    function zeige(wie) {
      wie = wie || {};
      o = ort();
      if (wie.neu) { gewaehlt = ''; hell = false; }
      const T = o.text || (o.andere ? B.titel(o.name, o.du, o.andere, o) : B.titelAllein(o.du));
      start = T.wo || o.eig[0]; if (!gewaehlt) gewaehlt = start;
      const beide = o.andere && o.andere.some((x, i) => x.antwort && o.du[i].antwort) && o.eig !== B.zeigt.vorher;
      legende.innerHTML = F.legende({ du: B.faecher(o.du), andere: o.andere && B.faecher(o.andere), name: o.name, abstand: beide });
      const h2 = `<h2 class="app-next__title" tabindex="-1">${esc(T.t)}</h2>`, kopf = o.kopf || (x => x);
      const aktiv = document.activeElement;
      if (taten) host.append(taten);
      text.innerHTML = o.inhalt ? `<div class="app-next">${kopf('')}${o.inhalt}</div>` :
        `<div class="app-next"${o.statt ? ' hidden' : ''}>${kopf(h2)}${T.s ? `<p class="app-next__text">${esc(T.s)}</p>` : ''}${o.herkunft && T.wo ? `<p class="app-kicker">${o.herkunft}</p>` : ''}${o.unterSatz ? `<p class="app-kicker">${o.unterSatz}</p>` : ''}${T.frage && !o.ohneFrage ? `<p class="faecher-seite__frage">${esc(T.frage)}</p>` : ''}</div>` +
        (o.statt || `<div class="app-card faecher-karte" data-karte>${karte(gewaehlt)}</div>`) + (o.mehr || '');
      ordne(); behalte(aktiv); zeichne(wie.wechsel);
    }
    text.addEventListener('click', ev => {
      const b = ev.target.closest('[data-schritt]'); if (!b) return;
      hell = true; gewaehlt = EIG[(stelle(gewaehlt) + +b.dataset.schritt + EIG.length) % EIG.length].id; nurKarte();
      fokus(text, `[data-schritt="${b.dataset.schritt}"]`);
    });
    zeige({ neu: true });
    return { zeige, zeichne: () => { o = ort(); zeichne(); }, fokus: sel => fokus(text, sel), fokusTitel: () => { const h = text.querySelector('.app-next:not([hidden]) .app-next__title') || text.querySelector('.app-next__title:not([hidden] *)'); if (h) { h.focus({ preventScroll: true }); h.scrollIntoView({ block: 'nearest' }); } } };
  }

  /* Die drei Bögen mit eigenem Ergebnis: Im Streit offen, Vertrauen und Zuneigung zu */
  const boegen = (name, arbeit) => `<div class="faecher-seite__falten">${B.boegen(name, arbeit).map((b, i) =>
    falte(b.titel, satz('du', b.du) + (b.andere ? satz('andere', b.andere) + `<p><b>Tipp:</b> ${b.tipp}</p>` : `<p>Von ${esc(name)} fehlt dazu noch eine Antwort.</p>`), !i)).join('')}</div>`;

  function umfeldOrt(name) {
    const arbeit = B.kreisVon(name) === 'Arbeit', eig = arbeit ? B.zeigt.arbeit : B.zeigt.acht, [du, andere] = B.zuZweit(name, B.felder.alle, {}, eig), eingeschaetzt = B.geschaetzt.includes(name);
    return { du, andere, name, eig, texte: arbeit ? 'arbeit' : 'umfeld', grund: 'Das zählt bei der Arbeit nicht.', eingeschaetzt, herkunft: eingeschaetzt ? 'Nach deiner Einschätzung' : '', mehr: boegen(name, arbeit) };
  }

  /* ---------- Die Übersicht ----------
     Du in der Mitte, darum ein Fächer je Gruppe oder höchstens sechs Menschen, immer von A bis Z. Der Platz sagt nichts aus. */
  const PLATZ = { 5: [[50, 0], [83, 14], [74, 66], [26, 66], [17, 14]], 6: [[50, 0], [83, 14], [83, 55], [50, 73], [17, 55], [17, 14]] };
  const WENIGE = ['Ada', 'Dan', 'Greta', 'Lea', 'Sam', 'Vera'];
  function uebersicht(host, opts) {
    const eigVon = n => B.kreisVon(n) === 'Arbeit' ? B.zeigt.arbeit : n === 'Mia' ? B.zeigt.kind : B.zeigt.acht;
    const profile = {};
    B.kreise.forEach(k => k.leute.forEach(n => { profile[n] = B.zuZweit(n, B.felder.alle, n === 'Mia' ? { welt: B.felder.kind, nur: [] } : {}, eigVon(n))[1]; }));
    const bild = n => B.faecher(profile[n]), gruppe = k => F.gruppe(k.leute.map(bild));
    /* Wo du in der Mitte liegst, gibt es kein Wort zum Filtern. */
    const worte = EIG.map((e, i) => ({ e: B.texte.umfeld[i], i, l: B.lage(B.du[i].v) })).filter(x => x.l !== 1);
    let kreis = Math.max(-1, B.kreise.findIndex(k => k.name === opts.kreis)), seite = 0, wort = '', ende = 'wie';
    const gewaehlt = () => worte.find(x => x.e.id === wort), soll = x => ende === 'wie' ? x.l : 2 - x.l;
    const passt = n => { const x = gewaehlt(), y = x && profile[n][x.i]; return !x || (y.antwort && B.lage(y.v) === soll(x)); };
    const unter = n => { const x = gewaehlt(); return x ? B.kurzZu(x.e, B.du[x.i].v, profile[n][x.i].v) : B.kurz(profile[n], eigVon(n)); };

    const mensch = (n, zeile) => ({ tag: `a href="${esc(opts.href(n))}"`, bild: F.zeichen(bild(n), { name: n }), name: n, zeile: zeile || unter(n) });
    function rund(teile) {
      const n = teile.length > 5 ? 6 : 5, ort = { 1: [0], 2: [1, 4], 3: [0, 2, 3], 4: [1, 2, 3, 4] }[teile.length];
      return `<div class="faecher-kreis"><div class="faecher-kreis__wellen" aria-hidden="true"></div><div data-ich></div>${teile.map((t, i) => {
        const [x, y] = PLATZ[n][ort ? ort[i] : i];
        return `<${t.tag} class="faecher-ort" style="--x:${x}%;--y:${y}%">${t.bild}<b>${esc(t.name)}</b><span>${esc(t.zeile)}</span></${t.tag.split(' ')[0]}>`;
      }).join('')}</div>`;
    }
    const reiter = () => `<div class="segmented segmented--wischbar" role="group" aria-label="Gruppe">${['Alle', ...B.kreise.map(k => k.name)].map((t, i) => `<button type="button" data-kreis="${i - 1}" aria-pressed="${kreis === i - 1}">${t}</button>`).join('')}</div>`;
    function filter(eig) {
      const x = gewaehlt();
      return `<div class="faecher-worte"><p>${x ? `Du siehst alle, die ${ende === 'wie' ? 'wie du ' : ''}${x.e.kurz[soll(x)]} sind.` : 'Wer ist wie du? Tippe auf ein Wort von dir.'}</p>` +
        `<div class="segmented segmented--wischbar" role="group" aria-label="Deine Wörter">${worte.filter(w => eig.includes(w.e.id)).map(w => `<button type="button" data-wort="${w.e.id}" aria-pressed="${wort === w.e.id}">${w.e.kurz[w.l]}</button>`).join('')}</div>` +
        (x ? `<div class="segmented" role="group" aria-label="Wie du oder anders"><button type="button" data-ende="wie" aria-pressed="${ende === 'wie'}">wie du</button><button type="button" data-ende="anders" aria-pressed="${ende === 'anders'}">${x.e.kurz[2 - x.l]}</button></div>` : '') + '</div>';
    }
    function zeige() {
      const k = B.kreise[kreis]; let html, zeigt;
      if (k) {
        const l = k.leute.filter(passt), seiten = Math.max(1, Math.ceil(l.length / 6)); seite = (seite + seiten) % seiten;
        const da = l.slice(seite * 6, seite * 6 + 6); zeigt = da.map(bild);
        html = (da.length ? rund(da.map(n => mensch(n))) : '<p class="secondary">In dieser Gruppe ist niemand so. Tippe nochmals auf das Wort, dann siehst du wieder alle.</p>') +
          (seiten > 1 ? `<div class="faecher-blatt"><button type="button" class="rad-karte__pfeil glow-edge" data-seite="-1" aria-label="Menschen davor">${icon('zurueck')}</button><p role="status">${da[0]} bis ${da[da.length - 1]}</p><button type="button" class="rad-karte__pfeil glow-edge" data-seite="1" aria-label="Weitere Menschen">${icon('weiter')}</button></div>` : '') +
          F.legende({ du: B.faecher(B.du), andere: [].concat(...zeigt), name: 'andere' }) + filter(k.name === 'Arbeit' ? B.zeigt.arbeit : B.zeigt.acht);
      } else {
        const n = opts.wenige ? 'Greta' : 'Mateo'; zeigt = opts.wenige ? WENIGE.map(bild) : B.kreise.map(gruppe);
        /* Eine Gruppe mit einem einzigen Menschen zeigt direkt diesen Menschen. */
        html = rund(opts.wenige ? WENIGE.map(x => mensch(x)) : B.kreise.map((g, i) => g.leute.length === 1 ? mensch(g.leute[0], g.name) : { tag: `button type="button" data-kreis="${i}"`, bild: F.zeichen(zeigt[i], { gruppe: true }), name: g.name, zeile: g.leute.length + ' Menschen' })) +
          F.legende({ du: B.faecher(B.du), andere: [].concat(...zeigt), name: 'andere' }) +
          (opts.ohneBlick ? '' : `<div class="app-next"><p class="app-next__kicker">Heute im Blick</p><h2 class="app-next__title">Du und ${n}</h2><p class="app-next__text">${esc(B.titel(n, B.du, profile[n]).frage)}</p><div class="app-next__actions"><a class="button" href="${esc(opts.href(n))}">Ansehen</a></div></div>`);
      }
      host.innerHTML = `<div class="faecher-umfeld">${opts.wenige ? '' : reiter()}${html}</div>`;
      const ich = host.querySelector('[data-ich]'); if (ich) F.mount(ich, { klein: true }).set({ du: B.faecher(B.du) });
      host.querySelectorAll('.segmented--wischbar').forEach(l => { if (window.ElanumSegmented) window.ElanumSegmented.mount(l); });
      if (opts.stand) opts.stand({ kreis: k ? k.name : '' });
    }
    host.addEventListener('click', ev => {
      const b = ev.target.closest('button'); if (!b) return; const d = b.dataset;
      if (d.kreis) { const imReiter = !!b.closest('.segmented'); kreis = +d.kreis; seite = 0; wort = ''; zeige(); fokus(host, `.segmented [data-kreis="${kreis}"]`); if (!imReiter) host.querySelector('.segmented').scrollIntoView({ block: 'nearest' }); }
      else if (d.seite) { seite += +d.seite; zeige(); fokus(host, `[data-seite="${d.seite}"]`); }
      else if (d.wort) { wort = wort === d.wort ? '' : d.wort; ende = 'wie'; seite = 0; zeige(); fokus(host, `[data-wort="${d.wort}"]`); }
      else if (d.ende) { ende = d.ende; seite = 0; zeige(); fokus(host, `[data-ende="${d.ende}"]`); }
    });
    zeige();
  }

  window.ElanumMenschen = { person, uebersicht, umfeldOrt };
})();
