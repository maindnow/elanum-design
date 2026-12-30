/* ============================================================
   ELANUM Fächer · Beispiel
   Erfundene Menschen, die Rechnung und alle Sätze für die Vorschau im Atlas. Nicht Teil des Pakets:
   Die App rechnet auf dem Server und schickt nur Stand und Stufe je Eigenschaft.

   Woher es kommt: Konzept «Ein Fächer für jeden Menschen» (Chris Beyeler, 30.12.2026),
   https://github.com/maindnow/elanum/pull/225. Dort stehen Gewichte, Grenzen, Schutzregeln und texte.json mit
   allen Sätzen auf Deutsch und Englisch. Weicht dieses Beispiel ab, gilt das Konzept.

   window.ElanumFaecherBeispiel
     profil(name, felder, opts)      acht Werte eines Menschen, faecher(profil) macht daraus die Eingabe für den Baustein
     zuZweit(name, felder, opts, zeigt)   dein Profil und das eines anderen, ohne was der Ort nicht zeigt
     titel(…), titelAllein(…), kurz(…), satz(…), tipp(…)   die Sätze zu einem Bild
   ============================================================ */
(function () {
  'use strict';
  const F = window.ElanumFaecher;

  /* ---------- Sätze je Eigenschaft ----------
     kurz: zwei Wörter für die Übersicht, wo das Wort des Bilds dort nicht passt.
     satz: je Wort ein Satz [über dich, über den anderen Menschen].
     beide: ganzer Satz, wenn beide am gleichen Ende liegen [erstes Wort, letztes Wort].
     tipp: wenn ihr verschieden seid. achte: wenn ihr gleich seid [erstes Wort, letztes Wort]. frage: an den anderen. */
  const SAETZE = {
    nae: {
      kurz: ['gern für sich', '', 'gern nah'],
      satz: [['brauchst viel Raum für dich', 'braucht viel Raum für sich'], ['bist mal gern nah, mal gern für dich', 'ist mal gern nah, mal gern für sich'], ['suchst viel Nähe', 'sucht viel Nähe']],
      beide: ['Ihr braucht beide viel Raum für euch', 'Ihr sucht beide viel Nähe'],
      tipp: 'Macht ab, wann ihr zusammen seid und wann alle Zeit für sich haben.',
      achte: ['Macht einen festen Abend ab, sonst seht ihr euch selten.', 'Haltet auch Zeit für andere Menschen frei.'],
      frage: 'Wann möchtest du lieber für dich sein?'
    },
    mit: {
      satz: [['sagst deine Meinung geradeheraus', 'sagt die eigene Meinung geradeheraus'], ['hilfst gern und achtest auch auf dich', 'hilft gern und achtet auch auf sich'], ['nimmst viel Rücksicht auf andere', 'nimmt viel Rücksicht auf andere']],
      beide: ['Ihr sagt beide eure Meinung geradeheraus', 'Ihr nehmt beide viel Rücksicht auf andere'],
      tipp: 'Fragt nach, wenn ein Satz hart klingt.',
      achte: ['Fragt nach, wie ein Satz angekommen ist.', 'Sagt auch, was ihr selbst braucht.'],
      frage: 'Was hilft dir, wenn dich etwas beschäftigt?'
    },
    aus: {
      satz: [['magst es lieber ruhig', 'mag es lieber ruhig'], ['magst Gesellschaft und auch Ruhe', 'mag Gesellschaft und auch Ruhe'], ['bist gern unter Leuten', 'ist gern unter Leuten']],
      beide: ['Ihr mögt es beide lieber ruhig', 'Ihr seid beide gern unter Leuten'],
      tipp: 'Sagt einander, wonach euch gerade ist.',
      achte: ['Sagt es, wenn euch etwas beschäftigt.', 'Plant auch Zeit nur für euch zwei.'],
      frage: 'Mit wem redest du am liebsten lange?'
    },
    neu: {
      satz: [['bleibst gern bei Vertrautem', 'bleibt gern bei Vertrautem'], ['probierst Neues in kleinen Schritten', 'probiert Neues in kleinen Schritten'], ['probierst gern Neues aus', 'probiert gern Neues aus']],
      beide: ['Ihr bleibt beide gern bei Vertrautem', 'Ihr probiert beide gern Neues aus'],
      tipp: 'Verbindet Neues mit etwas, das ihr beide schon mögt.',
      achte: ['Probiert ab und zu etwas Kleines aus.', 'Sucht euch eine Idee aus und macht sie fertig.'],
      frage: 'Was machst du seit Jahren immer wieder gern?'
    },
    tat: {
      satz: [['lässt anderen oft den Vortritt', 'lässt anderen oft den Vortritt'], ['setzt dich ein, wenn es darauf ankommt', 'setzt sich ein, wenn es darauf ankommt'], ['setzt dich gern durch', 'setzt sich gern durch']],
      beide: ['Ihr lasst beide anderen oft den Vortritt', 'Ihr setzt euch beide gern durch'],
      tipp: 'Lasst einander ausreden, bevor ihr entscheidet.',
      achte: ['Macht ab, wer den Anfang macht.', 'Macht ab, wer worüber entscheidet.'],
      frage: 'Wobei soll ich dir den Vortritt lassen?'
    },
    ric: {
      satz: [['probierst verschiedene Wege aus', 'probiert verschiedene Wege aus'], ['hast eine Richtung und lässt manches offen', 'hat eine Richtung und lässt manches offen'], ['gehst auf ein klares Ziel zu', 'geht auf ein klares Ziel zu']],
      beide: ['Ihr probiert beide verschiedene Wege aus', 'Ihr geht beide auf ein klares Ziel zu'],
      tipp: 'Erzählt einander, was euch zuletzt Freude gemacht hat.',
      achte: ['Erzählt einander, was euch gerade guttut.', 'Schaut, wo eure Ziele zusammenpassen.'],
      frage: 'Was hat dir zuletzt richtig Freude gemacht?'
    },
    bes: {
      satz: [['entscheidest lieber spontan', 'entscheidet lieber spontan'], ['planst nur das Wichtigste', 'plant nur das Wichtigste'], ['planst gern voraus', 'plant gern voraus']],
      beide: ['Ihr entscheidet beide lieber spontan', 'Ihr plant beide gern voraus'],
      tipp: 'Macht einen Tag fest und lasst offen, was ihr dann unternehmt.',
      achte: ['Schreibt auf, was wirklich fertig werden muss.', 'Lasst ab und zu einen Tag offen.'],
      frage: 'Was planst du nie?'
    },
    gel: {
      satz: [['brauchst bei Stress viel Ruhe', 'braucht bei Stress viel Ruhe'], ['findest nach Aufregung bald zur Ruhe', 'findet nach Aufregung bald zur Ruhe'], ['bleibst auch bei Stress ruhig', 'bleibt auch bei Stress ruhig']],
      beide: ['Ihr braucht bei Stress beide Ruhe', 'Ihr bleibt beide auch bei Stress ruhig'],
      tipp: 'Nehmt einander an vollen Tagen etwas ab.',
      achte: ['Macht früh eine Pause.', 'Fragt einander trotzdem, wie es euch geht.'],
      frage: 'Woran merke ich, dass dir etwas zu viel ist?'
    }
  };

  /* Bei der Arbeit gelten eigene Tipps und Fragen. */
  const ARBEITSSAETZE = {
    mit: {
      tipp: 'Sagt bei Kritik zuerst, was gut läuft.',
      achte: ['Fragt nach, wie eine Kritik angekommen ist.', 'Sagt auch, wenn euch etwas zu viel wird.'],
      frage: 'Wie soll ich dir sagen, wenn mich etwas stört?'
    },
    aus: {
      tipp: 'Haltet Sitzungen kurz und schickt die Fragen vorher.',
      achte: ['Macht eine feste Zeit für den Austausch ab.', 'Haltet auch ruhige Stunden frei.'],
      frage: 'Wann arbeitest du am liebsten ungestört?'
    },
    neu: {
      tipp: 'Probiert Neues zuerst an einer kleinen Aufgabe aus.',
      achte: ['Testet ab und zu etwas Neues.', 'Entscheidet euch für eine Idee und macht sie fertig.'],
      frage: 'Was soll bei uns so bleiben, wie es ist?'
    },
    tat: {
      tipp: 'Fragt alle nach ihrer Meinung, bevor ihr entscheidet.',
      achte: ['Macht ab, wer den Anfang macht.', 'Macht ab, wer worüber entscheidet.'],
      frage: 'Wobei soll ich dir den Vortritt lassen?'
    },
    bes: {
      tipp: 'Macht einen Termin fest und lasst den Weg dorthin offen.',
      achte: ['Schreibt auf, was bis wann fertig sein muss.', 'Plant etwas Zeit für Unerwartetes ein.'],
      frage: 'Was brauchst du, damit du gut planen kannst?'
    }
  };

  /* Bei einem Kind beobachten die Eltern. anlass und pol bilden die Frage, er ist der Satz über das Kind
     [erstes, mittleres, letztes Wort]. {n} steht für den Namen. */
  const KINDERSAETZE = {
    nae: {
      anlass: 'Nach der Schule', pol: ['ist {n} gern zuerst für sich', 'sucht {n} gern Nähe'],
      er: ['ist gern zuerst für sich', 'ist mal gern nah, mal gern für sich', 'sucht gern Nähe'],
      tipp: 'Macht ab, wann ihr zusammen seid und wann jemand für sich sein darf.',
      achte: ['Fragt später nach dem Tag.', 'Trefft auch andere Menschen.'],
      frage: 'Was machst du gern allein?'
    },
    mit: {
      anlass: 'Wenn jemand weint', pol: ['sucht {n} nach einer Lösung', 'tröstet {n} gern'],
      er: ['sucht zuerst nach einer Lösung', 'schaut zuerst, was es braucht', 'tröstet andere gern'],
      tipp: 'Fragt einander, ob es gerade eine Lösung oder eine Umarmung braucht.',
      achte: ['Fragt zuerst, was gerade guttut.', 'Sagt auch, was ihr selbst braucht.'],
      frage: 'Was hilft dir, wenn du traurig bist?'
    },
    aus: {
      anlass: 'Auf einem Fest', pol: ['schaut {n} zuerst zu', 'ist {n} gleich mittendrin'],
      er: ['schaut zuerst gern zu', 'mag Trubel und auch Ruhe', 'ist gern mittendrin'],
      tipp: 'Macht vorher ab, wie lange ihr bleibt.',
      achte: ['Kommt früh, dann ist es noch ruhig.', 'Plant danach eine stille Stunde ein.'],
      frage: 'Mit wem spielst du am liebsten?'
    },
    neu: {
      anlass: 'Beim Spielen', pol: ['bleibt {n} gern bei Bekanntem', 'denkt sich {n} gern Neues aus'],
      er: ['bleibt gern bei Bekanntem', 'probiert Neues in kleinen Schritten', 'denkt sich gern Neues aus'],
      tipp: 'Nehmt ein bekanntes Spiel und ändert eine Regel.',
      achte: ['Probiert ab und zu etwas Kleines aus.', 'Macht eine Idee zusammen fertig.'],
      frage: 'Welches Spiel könntest du immer wieder spielen?'
    },
    tat: {
      anlass: 'Mit anderen Kindern', pol: ['wartet {n} gern ab', 'gibt {n} gern den Ton an'],
      er: ['wartet gern ab', 'entscheidet je nach Lage', 'gibt gern den Ton an'],
      tipp: 'Wechselt ab, wer entscheiden darf.',
      achte: ['Fragt einander, wer anfangen möchte.', 'Wechselt ab, wer entscheiden darf.'],
      frage: 'Was möchtest du heute bestimmen?'
    },
    bes: {
      anlass: 'Am Morgen', pol: ['nimmt {n} es, wie es kommt', 'mag {n} es, wenn alles gleich läuft'],
      er: ['nimmt den Tag gern, wie er kommt', 'mag etwas Plan und etwas Freiheit', 'mag es, wenn alles gleich läuft'],
      tipp: 'Macht zwei Dinge fest und lasst den Rest offen.',
      achte: ['Legt am Abend bereit, was es am Morgen braucht.', 'Lasst ab und zu einen Tag offen.'],
      frage: 'Was soll jeden Tag gleich sein?'
    },
    gel: {
      anlass: 'Nach einem vollen Tag', pol: ['braucht {n} viel Ruhe', 'bleibt {n} gelassen'],
      er: ['braucht nach einem vollen Tag viel Ruhe', 'kommt nach einem vollen Tag bald zur Ruhe', 'bleibt auch nach einem vollen Tag gelassen'],
      tipp: 'Plant nach einem vollen Tag eine stille halbe Stunde ein.',
      achte: ['Lasst nach einem vollen Tag etwas weg.', 'Fragt einander trotzdem, wie es euch geht.'],
      frage: 'Was tut dir nach einem langen Tag gut?'
    }
  };

  const EIG = F.eigenschaften.map(e => ({ ...e, kurz: e.worte, ...SAETZE[e.id] }));
  /* Je Ort dieselben acht Eigenschaften, nur mit eigenen Sätzen */
  const mitSaetzen = eigene => EIG.map(e => {
    const s = eigene[e.id];
    return s ? { ...e, ...s, satz: s.er ? e.satz.map(([du], i) => [du, s.er[i]]) : e.satz } : e;
  });
  const TEXTE = { umfeld: EIG, arbeit: mitSaetzen(ARBEITSSAETZE), kind: mitSaetzen(KINDERSAETZE) };

  /* Was ein Ort zeigt */
  const ACHT = EIG.map(e => e.id), ARBEIT = ['mit', 'aus', 'neu', 'tat', 'bes'], KIND = ACHT.filter(k => k !== 'ric'), VORHER = ['aus', 'neu', 'bes'];

  /* ---------- Neun Elemente, je mit ihrem Gewicht ----------
     Ein Fragebogen, der genau diese Eigenschaft misst, zählt dreifach. Die ersten drei kommen aus der Geburt. */
  const ELEMENTE = [
    { id: 'astrology', zu: { nae: 1, mit: 1, aus: 1, neu: 1, tat: 1, bes: 1 } },
    { id: 'numerology', zu: { nae: 1, aus: 1, tat: 1, bes: 1 } },
    { id: 'human-design', zu: { mit: 1, tat: 1, ric: 1, gel: 1 } },
    { id: 'direction', zu: { ric: 3 } },
    { id: 'personality', zu: { mit: 3, aus: 3, neu: 3, bes: 3, gel: 3 } },
    { id: 'values', zu: { nae: 1, mit: 1, neu: 1, tat: 1, bes: 1 } },
    { id: 'attachment', zu: { nae: 1, gel: 1 } },
    { id: 'closeness', zu: { nae: 3 } },
    { id: 'conflict', zu: { mit: 1, tat: 3 } }
  ].map((f, i) => ({ ...f, geburt: i < 3, name: window.ElanumResonanzrad.items.find(it => it.id === f.id).label }));
  const ALLE = ELEMENTE.map(f => f.id), GEBURT = ALLE.slice(0, 3), MIT_PERSOENLICHKEIT = [...GEBURT, 'personality'];

  /* ---------- Menschen ----------
     an: ausgefüllte Elemente. w: Wert je Element und Eigenschaft, 0 erstes bis 1 letztes Wort. */
  const MENSCHEN = {
    Du: {
      astrology: { mit: .35, nae: .3, aus: .3, neu: .5, bes: .35, tat: .85 },
      numerology: { nae: .85 },
      'human-design': { mit: .8, ric: .7, tat: .55, gel: .4 },
      direction: { ric: .78 },
      personality: { mit: .78, aus: .5, neu: .8, bes: .8, gel: .55 },
      values: { mit: .7, nae: .75, neu: .8, bes: .7, tat: .6 },
      attachment: { nae: .78, gel: .7 },
      closeness: { nae: .8 },
      conflict: { tat: .66, mit: .8 }
    },
    Lea: {
      astrology: { mit: .35, nae: .22, aus: .72, neu: .88, bes: .3, tat: .8 },
      numerology: { nae: .85 },
      'human-design': { mit: .8, ric: .7, tat: .55, gel: .4 },
      direction: { ric: .5 },
      personality: { mit: .88, aus: .75, neu: .82, bes: .18, gel: .6 },
      values: { mit: .8, nae: .75, neu: .8, bes: .3, tat: .4 },
      attachment: { nae: .82, gel: .7 },
      closeness: { nae: .85 },
      conflict: { tat: .3, mit: .75 }
    },
    Sam: {
      astrology: { mit: .4, nae: .35, aus: .25, neu: .25, bes: .9, tat: .45 },
      numerology: { nae: .85 },
      'human-design': { mit: .45, ric: .3, tat: .2, gel: .25 },
      direction: { ric: .92 },
      personality: { mit: .28, aus: .18, neu: .3, bes: .92, gel: .85 },
      values: { mit: .35, nae: .3, bes: .85, tat: .75, neu: .3 },
      attachment: { nae: .2, gel: .75 },
      closeness: { nae: .15 },
      conflict: { tat: .8, mit: .3 }
    }
  };
  Object.keys(MENSCHEN).forEach(n => { MENSCHEN[n] = { an: ALLE, w: MENSCHEN[n] }; });

  /* Alle anderen entstehen aus ihrem Namen, damit sie bei jedem Öffnen gleich aussehen. */
  function wuerfel(text) {
    let h = 2166136261;
    for (const z of text) h = Math.imul(h ^ z.charCodeAt(0), 16777619);
    return () => { h = (h + 0x6D2B79F5) | 0; let t = Math.imul(h ^ (h >>> 15), 1 | h); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
  }
  function erfinde(name, an, basis) {
    const r = wuerfel(name + 'elanum'), w = {}, mitte = {};
    for (let i = 0; i < 9; i++) r();
    EIG.forEach((e, i) => { mitte[e.id] = basis ? basis[i] : .5 + Math.sign(r() - .5) * Math.pow(r(), .7) * .46; });
    const zahl = ['tat', 'nae', 'aus', 'bes', 'bes', 'nae', 'nae', 'tat', null][Math.floor(r() * 9)];
    ELEMENTE.forEach(f => {
      w[f.id] = {};
      Object.keys(f.zu).forEach(k => {
        if (f.id === 'numerology' && k !== zahl) return;
        w[f.id][k] = Math.min(.97, Math.max(.03, f.geburt ? .12 + r() * .76 : mitte[k] + (r() - .5) * .22));
      });
    });
    MENSCHEN[name] = { an, w };
  }

  const KREISE = [
    { name: 'Partnerschaft', leute: 'Sam' },
    { name: 'Familie', leute: 'Ada Bruno Daniela Felix Ida Jonas Karin Maja Mia Theo Vera' },
    { name: 'Arbeit', leute: 'Aline Dan Eva Lio Mona Robin Sara Tim' },
    { name: 'Freundschaft', leute: 'Ana Ben Carlo Clara Elif Finn Greta Hannah Iris Jan Kai Lea Leo Mateo Mira Nils Nina Ole Pia Rea Romy Selma Timo Zoe' },
    { name: 'Innerer Weg', leute: 'Alma Liv Ravi Sol' }
  ].map(k => ({ ...k, leute: k.leute.split(' ') }));
  const NUR_GEBURT = 'Vera Maja Lio Robin Carlo Ole Rea Sol'.split(' '), TEILS = 'Bruno Theo Mona Ben Finn Jan Mira Romy Alma'.split(' ');
  const FEST = { Greta: [.12, .2, .16, .1, .3, .12, .1, .22], Felix: [.16, .22, .84, .14, .24, .9, .14, .24] };
  KREISE.forEach(k => k.leute.forEach(n => {
    if (n !== 'Mia' && !MENSCHEN[n]) erfinde(n, NUR_GEBURT.includes(n) ? GEBURT : TEILS.includes(n) ? MIT_PERSOENLICHKEIT : ALLE, FEST[n]);
  }));
  /* Drei Menschen im Datingkosmos und ein Kind */
  erfinde('Noah', ALLE, [.75, .7, .2, .86, .34, .76, .26, .7]);
  erfinde('Elias', ALLE, [.3, .75, .86, .5, .3, .2, .84, .7]);
  erfinde('Luca', ALLE, [.24, .3, .88, .16, .9, .28, .84, .3]);
  erfinde('Mia', [...GEBURT, 'personality', 'closeness', 'conflict'], Array(8).fill(.5));
  delete MENSCHEN.Mia.w.conflict.mit;
  const KINDERELEMENTE = [...GEBURT, 'personality', 'closeness', 'conflict'];
  /* Die Beobachtung der Eltern steht dort, wo sonst der Fragebogen steht. */
  const BEOBACHTUNG = { nae: 'closeness', mit: 'personality', aus: 'personality', neu: 'personality', tat: 'conflict', bes: 'personality', gel: 'personality' };
  function beobachte(name, antworten) { Object.keys(antworten).forEach(k => { MENSCHEN[name].w[BEOBACHTUNG[k]][k] = [.14, .5, .86][antworten[k]]; }); }
  /* Diese drei haben selbst nichts beantwortet, du hast sie eingeschätzt. */
  const GESCHAETZT = ['Ben', 'Mona', 'Theo'];
  const kreisVon = n => (KREISE.find(k => k.leute.includes(n)) || {}).name;

  /* ---------- Rechnen ----------
     Gewichtetes Mittel, was fehlt, zählt als Mitte. Bild und Wort kommen aus demselben Wert. */
  const TIEF = .43, HOCH = .57, VIELSEITIG = .17;
  const lage = v => v < TIEF ? 0 : v > HOCH ? 2 : 1;
  /* Eine von sieben Stufen verlässt den Server, nie ein genauer Wert: 0 bis 2 erstes Wort, 4 Mitte, 6 bis 8 letztes. */
  function stufe(v) {
    const drei = t => Math.round(2 * Math.min(1, Math.max(0, t)));
    return lage(v) === 1 ? 4 : lage(v) ? 6 + drei((v - HOCH) / .35) : drei((v - .08) / .35);
  }
  /* welt: Elemente, die es für diesen Menschen gibt (ein Kind füllt keine Werte aus).
     nur: Eigenschaften, zu denen es eine Antwort gibt. allein: Es zählen nur die genannten Elemente (vor dem Match).
     beobachtet: Sobald es eine Beobachtung gibt, zählt nur sie. */
  function profil(name, felder = ALLE, { welt = ALLE, nur, allein, beobachtet } = {}) {
    const m = MENSCHEN[name];
    return EIG.map(e => {
      let summe = 0, gewicht = 0, bekannt = 0, bekanntesGewicht = 0; const teile = [];
      ELEMENTE.forEach(f => {
        const v = m.w[f.id][e.id];
        if (!f.zu[e.id] || !welt.includes(f.id) || v == null) return;
        const g = f.zu[e.id], da = felder.includes(f.id) && m.an.includes(f.id) && (f.geburt || !nur || nur.includes(e.id));
        gewicht += g; summe += g * (da ? v : .5);
        if (da) { bekanntesGewicht += g; bekannt += g * v; teile.push({ f, g, v }); }
      });
      const kern = bekanntesGewicht ? bekannt / bekanntesGewicht : .5;
      const streuung = bekanntesGewicht ? Math.sqrt(teile.reduce((x, t) => x + t.g * (t.v - kern) ** 2, 0) / bekanntesGewicht) : 0;
      const eigene = teile.filter(t => !t.f.geburt), antwort = eigene.length > 0;
      const wert = beobachtet && antwort ? eigene.reduce((x, t) => x + t.g * t.v, 0) / eigene.reduce((x, t) => x + t.g, 0) : allein ? kern : summe / gewicht;
      /* Ist erst die Geburt bekannt, liegt die feine Linie beim Mittel aus der Geburt. Ein Wort gibt es dann noch nicht. */
      return { id: e.id, v: wert, linie: antwort ? wert : kern, streuung, teile, antwort, zu: false };
    });
  }
  const faecher = p => p.map(x => x.zu ? { stand: 'zu' } : x.teile.length ? { stand: x.antwort ? 'antwort' : 'geburt', stufe: stufe(x.linie) } : { stand: 'leer' });
  const verdeckt = (p, zeigt) => p.map(x => zeigt.includes(x.id) ? x : { ...x, teile: [], antwort: false, zu: true });
  const DU = profil('Du');
  /* Zu zweit bleibt jeder Mensch, wie er allein ist. Dein Fächer ist überall derselbe. */
  const zuZweit = (name, felder, opts, zeigt = ACHT) => [DU, verdeckt(profil(name, felder, opts), zeigt)];
  const kennt = p => p.some(x => x.antwort);

  /* ---------- Sätze ---------- */
  const aufzaehlen = l => l.length < 2 ? l.join('') : l.slice(0, -1).join(', ') + ' und ' + l[l.length - 1];
  const satz = (e, v, wer) => wer + ' ' + e.satz[lage(v)][wer === 'Du' ? 0 : 1];
  /* Gleiches und Verschiedenes stehen in einer Liste, das Auffälligste zuerst. teils: ein Schritt Unterschied. */
  function vergleich(a, b, eig = ACHT, texte = 'umfeld') {
    const alle = TEXTE[texte].map((e, i) => ({ e, i, a: a[i].v, b: b[i].v, ja: a[i].antwort && b[i].antwort })).filter(x => eig.includes(x.e.id));
    const da = alle.filter(x => x.ja).map(x => {
      const schritte = Math.abs(lage(x.a) - lage(x.b));
      return { ...x, art: schritte === 2 ? 'fern' : schritte ? 'teils' : lage(x.a) !== 1 ? 'gleich' : 'mitte', stark: schritte ? Math.abs(x.a - x.b) : Math.abs(x.a + x.b - 1) };
    });
    const nur = (...arten) => da.filter(x => arten.includes(x.art)).sort((x, y) => y.stark - x.stark);
    return { alle: [...nur('gleich', 'fern'), ...nur('teils')], da, ganz: da.length === alle.length, bekannt: da.length > 0 };
  }
  /* eingeschaetzt: Die Seite des anderen Menschen kommt von dir. Dann gibt es nie einen Satz mit «Ihr … beide». */
  function satzZuZweit(x, name, eingeschaetzt) {
    if (x.art === 'gleich' && !eingeschaetzt) return x.e.beide[lage(x.a) ? 1 : 0];
    const gleich = x.art === 'gleich' || x.art === 'mitte', eigenerSatz = x.e.satz[lage(x.a)][1] !== SAETZE[x.e.id].satz[lage(x.a)][1];
    return satz(x.e, x.a, 'Du') + ', ' + (gleich && !eigenerSatz ? name + ' auch' : satz(x.e, x.b, name));
  }
  /* Titel: das Auffälligste zwischen euch. Der Satz darunter ist von der anderen Art, damit nie nur Gleiches oder nur
     Verschiedenes dasteht. Dann eine Frage zum Unterschied. */
  function titel(name, a, b, { eig = ACHT, texte = 'umfeld', eingeschaetzt = false } = {}) {
    const p = vergleich(a, b, eig, texte), x = p.alle[0], frage = z => 'Frag ' + name + ': ' + z.e.frage;
    if (!kennt(a)) return { t: 'Von dir ist erst die Geburt bekannt', s: 'Beantworte etwas über dich. Dann siehst du dich und ' + name + ' im Vergleich.' };
    if (!kennt(b)) return { t: 'Von ' + name + ' ist erst die Geburt bekannt', s: 'Darum siehst du von ' + name + ' erst eine feine Linie. Mit jeder Antwort öffnet sich der Fächer.' };
    if (!p.bekannt) return { t: 'Für den Vergleich fehlt noch etwas', s: 'Von dir und ' + name + ' sind verschiedene Eigenschaften bekannt. Sobald es zur gleichen Eigenschaft von euch beiden etwas gibt, steht hier der Vergleich.' };
    const rest = !p.ganz ? 'Zum Rest fehlen noch Antworten.' : eingeschaetzt ? '' : 'Beim Rest mögt ihr beide von allem etwas.';
    /* Beide in der Mitte: «von allem etwas» gilt nur, wenn an diesem Ort alles bekannt ist. */
    if (!x) return { t: !p.ganz ? satzZuZweit(p.da[0], name, eingeschaetzt) : eingeschaetzt ? 'Du magst von allem etwas, ' + name + ' auch' : 'Ihr mögt beide von allem etwas', s: p.ganz ? '' : rest, frage: frage(p.da[0]), wo: p.da[0].e.id };
    const y = p.alle.slice(1).find(z => (z.art === 'gleich') !== (x.art === 'gleich')) || p.alle[1];
    return { t: satzZuZweit(x, name, eingeschaetzt), s: y ? satzZuZweit(y, name, eingeschaetzt) + '.' : rest, frage: frage([x, y].find(z => z && z.art !== 'gleich') || x), wo: x.e.id };
  }
  function titelAllein(a) {
    const l = EIG.map((e, i) => ({ e, x: a[i] }));
    const stark = l.filter(q => q.x.antwort && lage(q.x.v) !== 1 && q.e.id !== 'nae').sort((p, q) => Math.abs(q.x.v - .5) - Math.abs(p.x.v - .5)).slice(0, 3).map(q => q.e.worte[lage(q.x.v)]);
    if (!a.some(x => x.teile.length)) return { t: 'Noch ist nichts bekannt', s: 'Mit jeder Antwort öffnet sich ein Stück von deinem Fächer.' };
    if (!kennt(a)) return { t: 'Erst deine Geburt ist bekannt', s: 'Darum siehst du erst eine feine Linie. Mit jeder Antwort öffnet sich dein Fächer.' };
    const breit = l.filter(q => q.x.antwort && q.x.teile.length > 1).sort((p, q) => q.x.streuung - p.x.streuung)[0];
    const t = stark.length ? 'Du bist ' + aufzaehlen(stark) : 'Du magst von allem etwas', wo = breit && breit.e.id;
    return breit && breit.x.streuung > VIELSEITIG ? { t, s: 'Am vielfältigsten bist du bei ' + breit.e.name + '. Dort zeigen deine Profile und Antworten verschiedene Seiten.', wo } : { t, s: 'Deine Profile und Antworten zeigen überall ein ähnliches Bild.', wo };
  }
  /* Zwei kurze Wörter für die Übersicht, nach derselben Regel wie der Titel */
  function kurz(b, eig = ACHT) {
    const p = vergleich(DU, b, eig), x = p.alle[0] || p.da[0];
    return !kennt(b) ? 'erst Geburt' : !p.bekannt ? 'noch kein Vergleich' : !p.alle.length && p.ganz ? 'vielseitig, du auch' : kurzZu(x.e, x.a, x.b);
  }
  const kurzZu = (e, a, b) => { const w = v => e.kurz[lage(v)] || e.worte[1]; return lage(a) === lage(b) ? w(b) + ', du auch' : w(b) + ', du ' + w(a); };
  /* Der Hinweis zu einer Eigenschaft: gleich am selben Ende hat einen eigenen. */
  const tipp = (e, a, b) => lage(a) === lage(b) && lage(a) !== 1 ? { kopf: 'Darauf könnt ihr achten:', text: e.achte[lage(a) ? 1 : 0] } : { kopf: 'Tipp:', text: e.tipp };

  /* ---------- Direkte Ergebnisse aus drei Fragebögen ----------
     Sie stehen nur im Umfeld unter dem Vergleich, je zwei Sätze [über dich, über den anderen]. Im Dating fehlt Vertrauen immer. */
  const BOEGEN = [
    { titel: 'Im Streit', element: 'conflict', id: 'tat', tipp: (a, b) => Math.abs(a - b) === 2 ? 'Lasst einander ausreden, bevor ihr entscheidet.' : 'Macht ab, wann ihr nochmals darüber redet.',
      satz: [['brauchst im Streit zuerst Abstand', 'braucht zuerst Abstand'], ['suchst im Streit einen Mittelweg', 'sucht einen Mittelweg'], ['sagst im Streit klar deine Meinung', 'sagt klar die eigene Meinung']] },
    { titel: 'Vertrauen', element: 'attachment', id: 'nae', privat: true, tipp: () => 'Fragt nach und lasst Zeit für die Antwort.',
      satz: [['machst Schweres zuerst mit dir selbst aus', 'macht Schweres zuerst mit sich selbst aus'], ['fragst mal nach und machst mal alles mit dir selbst aus', 'fragt mal nach und macht mal alles mit sich selbst aus'], ['bittest leicht um Hilfe', 'bittet leicht um Hilfe']] },
    { titel: 'Zuneigung', element: 'closeness', id: 'nae', privat: true, tipp: () => 'Erledigt etwas zusammen und nehmt euch Zeit dafür.',
      satz: [['freust dich besonders über praktische Hilfe', 'mag am liebsten praktische Hilfe'], ['freust dich besonders über liebe Worte', 'hört am liebsten liebe Worte'], ['freust dich besonders über gemeinsame Zeit', 'mag am liebsten Zeit zusammen']] }
  ];
  /* Je Bogen { titel, du, andere, tipp }, andere fehlt ohne Antwort. Bei der Arbeit steht nur «Im Streit». */
  function boegen(name, arbeit) {
    return BOEGEN.filter(b => !arbeit || !b.privat).map(b => {
      const l = n => lage(MENSCHEN[n].w[b.element][b.id]), da = MENSCHEN[name].an.includes(b.element);
      return { titel: b.titel, du: 'Du ' + b.satz[l('Du')][0] + '.', andere: da ? name + ' ' + b.satz[l(name)][1] + '.' : '', tipp: da ? b.tipp(l('Du'), l(name)) : '' };
    });
  }

  window.ElanumFaecherBeispiel = {
    menschen: MENSCHEN, kreise: KREISE, kreisVon, geschaetzt: GESCHAETZT, texte: TEXTE,
    felder: { alle: ALLE, geburt: GEBURT, persoenlichkeit: MIT_PERSOENLICHKEIT, kind: KINDERELEMENTE },
    zeigt: { acht: ACHT, arbeit: ARBEIT, kind: KIND, vorher: VORHER }, vielseitig: VIELSEITIG, du: DU,
    profil, faecher, verdeckt, zuZweit, beobachte, lage, titel, titelAllein, kurz, kurzZu, satz, tipp, boegen
  };
})();
