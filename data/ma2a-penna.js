/* Matematik nivå 2a: pennlösningarnas scener (se .claude/ma2a/PLAN.md).
 *
 * Samma upplägg som data/ma1a-penna.js: varje tillämpningsexempel finns i
 * en variant per yrkesprogram (data/program-1a.js), och pennscenen är EN
 * parametriserad layoutfunktion per exempel. md-filen skriver
 *
 *     ::: handskrift
 *     typ: ma2a-formellosut
 *     variant: bygg
 *     :::
 *
 * och funktionen hämtar variantens tal och ord ur sin egen tabell. Talen
 * ska vara IDENTISKA med textlösningen i md-filen (tabellerna genereras
 * tillsammans med textlösningarna). Exempel utan varianter skrivs som
 * vanliga scener.
 *
 * Alla regler i handskrift.js filhuvud gäller. Filen laddas efter
 * handskrift.js (och data/ma1a-penna.js) i katalog.html och avsnitt.html,
 * och .claude/verify-handskrift.js granskar varje variant för sig. Scener
 * som löser ekvationer stöder båda redovisningslägena (mkEkvOp, ekvval). */
(function () {
  if (!window.HANDSKRIFT || !window.HANDSKRIFT.registrera) return;
  var V = window.HANDSKRIFT.verktyg;
  var BLUE = V.BLUE;

  /* Hämta variantens rad, med grundvarianten som reserv. */
  function variant(tabell, cfg) {
    return tabell[(cfg && cfg.variant) || 'standard'] || tabell.standard;
  }

  /* Svarsrad med understrykning. */
  function svar(T, text, x, y) { var xe = T.str(text, x, y); T.underline(xe, y); T.stepEnd(); }

  /* Svarsrad som slutar med ett bråk: strecket dras under nämnaren. */
  function svarBrak(T, pre, num, den, x, y, F) {
    var xe = T.str(pre, x, y);
    xe = T.fracH(num, den, xe, y);
    T.underline(xe, y + 1.35 * F);
    T.stepEnd();
  }

  /* Skriver faktor(term1 op term2) och sparar x-intervallen. */
  function parentes(T, faktor, t1, op, t2, x, y) {
    var f0 = x; x = T.str(faktor, x, y); var f1 = x;
    x = T.str('(', x, y);
    var a0 = x; x = T.str(t1, x, y); var a1 = x;
    x = T.str(op, x, y);
    var b0 = x; x = T.str(t2, x, y); var b1 = x;
    x = T.str(')', x, y);
    return { f: [f0, f1], a: [a0, a1], b: [b0, b1], x: x };
  }

  /* REGELNOT (se filhuvudet i handskrift.js): en regel som bara tillämpas
   * i raden poppar upp i blått ovanför raden och tonar bort när raden är
   * klar. En regelnot per klicksteg. */
  function regelNot(T, F, text, x, yb) {
    var tmp = [], sc = 0.7;
    V.placeString(text, x, yb, (F / 100) * sc, F * sc, tmp, BLUE);
    var n = { pop: 1, wins: [],
              strokes: tmp.filter(function (a) { return a.kind === 'stroke'; }) };
    T.acts.push({ kind: 'show', obj: n });
    T.pause(520);
    return n;
  }
  function regelGom(T, n) {
    T.pause(320);
    T.acts.push({ kind: 'hide', obj: n });
    T.pause(200);
  }
  /* Skriv en rad där en regel tillämpas: noten ovanför, raden, noten bort. */
  function medRegel(T, F, regel, rad, x, y, utanSteg) {
    var n = regelNot(T, F, regel, x, y - 1.45 * F);
    var xe = T.str(rad, x, y);
    regelGom(T, n);
    if (!utanSteg) T.stepEnd();
    return xe;
  }
  var KV1 = 'Första kvadreringsregeln: (a+b)^2=a^2+2ab+b^2';
  var KV2 = 'Andra kvadreringsregeln: (a-b)^2=a^2-2ab+b^2';
  var KONJ = 'Konjugatregeln: (a+b)(a-b)=a^2-b^2';

  /* ===== GENERERADE TABELLER ===== */
  /* ===== ma2a-1.1 ===== */
  /* Exempel 3: Y = m + kX, lös ut X och sätt in. Tabellen är genererad
   * tillsammans med textlösningarna (samma tal). */
  var FORMEL = {
    standard: { Y: 'K', X: 's', ms: '45', ks: '14', ys: '395', ds: '350', xs: '25', psv: 'Svar: 25 km' },
    barn: { Y: 'K', X: 'n', ms: '1 800', ks: '350', ys: '8 800', ds: '7 000', xs: '20', psv: 'Svar: 20 deltagare' },
    bygg: { Y: 'K', X: 'd', ms: '800', ks: '950', ys: '5 550', ds: '4 750', xs: '5', psv: 'Svar: 5 dygn' },
    el: { Y: 'K', X: 't', ms: '495', ks: '640', ys: '2 415', ds: '1 920', xs: '3', psv: 'Svar: 3 timmar' },
    fordon: { Y: 'K', X: 's', ms: '1 200', ks: '35', ys: '2 950', ds: '1 750', xs: '50', psv: 'Svar: 50 km' },
    frisor: { Y: 'P', X: 'm', ms: '690', ks: '3', ys: '900', ds: '210', xs: '70', psv: 'Svar: 70 g' },
    handel: { Y: 'L', X: 'F', ms: '18 000', ks: '0,05', ys: '25 500', ds: '7 500', xs: '150 000', psv: 'Svar: 150 000 kr' },
    hotell: { Y: 'K', X: 'n', ms: '3 500', ks: '495', ys: '15 875', ds: '12 375', xs: '25', psv: 'Svar: 25 deltagare' },
    industri: { Y: 'T', X: 'n', ms: '45', ks: '0,8', ys: '285', ds: '240', xs: '300', psv: 'Svar: 300 detaljer' },
    natur: { Y: 'K', X: 'A', ms: '1 200', ks: '850', ys: '9 700', ds: '8 500', xs: '10', psv: 'Svar: 10 ha' },
    restaurang: { Y: 'K', X: 'n', ms: '1 500', ks: '185', ys: '10 750', ds: '9 250', xs: '50', psv: 'Svar: 50 gäster' },
    vvs: { Y: 'K', X: 't', ms: '595', ks: '720', ys: '3 475', ds: '2 880', xs: '4', psv: 'Svar: 4 timmar' },
    vard: { Y: 'V', X: 't', ms: '200', ks: '125', ys: '950', ds: '750', xs: '6', psv: 'Svar: 6 timmar' }
  };
  /* ===== slut ma2a-1.1 ===== */
  /* ===== ma2a-1.5 ===== */
  /* Exempel 3: Y = k·X² (k = 1 för kvadratiska ytor), lös ut X.
   * Tabellen är genererad tillsammans med textlösningarna (samma tal). */
  var KVADRAT = {
    standard: { Y: 'A', X: 's', ks: '', ys: '625', qs: '625', rs: '25', neg: 'En sida kan inte vara negativ.', psv: 'Svar: 25 m' },
    barn: { Y: 'A', X: 's', ks: '', ys: '6,25', qs: '6,25', rs: '2,5', neg: 'En sida kan inte vara negativ.', psv: 'Svar: 2,5 m' },
    bygg: { Y: 'A', X: 's', ks: '', ys: '30,25', qs: '30,25', rs: '5,5', neg: 'En sida kan inte vara negativ.', psv: 'Svar: 5,5 m' },
    el: { Y: 'P', X: 'I', ks: '20', ys: '500', qs: '25', rs: '5', neg: 'Vi söker strömmens storlek, som är positiv.', psv: 'Svar: 5 A' },
    fordon: { Y: 's', X: 'v', ks: '0,005', ys: '32', qs: '6 400', rs: '80', neg: 'Farten är positiv.', psv: 'Svar: 80 km/h' },
    frisor: { Y: 'A', X: 's', ks: '', ys: '20,25', qs: '20,25', rs: '4,5', neg: 'En sida kan inte vara negativ.', psv: 'Svar: 4,5 m' },
    handel: { Y: 'A', X: 's', ks: '', ys: '144', qs: '144', rs: '12', neg: 'En sida kan inte vara negativ.', psv: 'Svar: 12 m' },
    hotell: { Y: 'A', X: 's', ks: '', ys: '64', qs: '64', rs: '8', neg: 'En sida kan inte vara negativ.', psv: 'Svar: 8 m' },
    industri: { Y: 'A', X: 's', ks: '', ys: '0,49', qs: '0,49', rs: '0,7', neg: 'En sida kan inte vara negativ.', psv: 'Svar: 0,7 m' },
    natur: { Y: 'A', X: 's', ks: '', ys: '2 500', qs: '2 500', rs: '50', neg: 'En sida kan inte vara negativ.', psv: 'Svar: 50 m' },
    restaurang: { Y: 'A', X: 's', ks: '', ys: '1 600', qs: '1 600', rs: '40', neg: 'En sida kan inte vara negativ.', psv: 'Svar: 40 cm' },
    vvs: { Y: 'A', X: 's', ks: '', ys: '6,76', qs: '6,76', rs: '2,6', neg: 'En sida kan inte vara negativ.', psv: 'Svar: 2,6 m' },
    vard: { Y: 'A', X: 's', ks: '', ys: '100', qs: '100', rs: '10', neg: 'En sida kan inte vara negativ.', psv: 'Svar: 10 cm' }
  };
  /* ===== slut ma2a-1.5 ===== */
  /* ===== ma2a-1.8 ===== */
  /* Exempel 3: x(x + d) = A, rektangel med längden d längre än bredden.
   * Tabellen är genererad tillsammans med textlösningarna (samma tal). */
  var REKTANGEL = {
    standard: { ds: '5', As: '300', hs: '2,5', vs: '306,25', rs: '17,5', x1s: '15', x2s: '−20', ls: '20', u: 'm' },
    barn: { ds: '6', As: '160', hs: '3', vs: '169', rs: '13', x1s: '10', x2s: '−16', ls: '16', u: 'm' },
    bygg: { ds: '2', As: '24', hs: '1', vs: '25', rs: '5', x1s: '4', x2s: '−6', ls: '6', u: 'm' },
    el: { ds: '3', As: '40', hs: '1,5', vs: '42,25', rs: '6,5', x1s: '5', x2s: '−8', ls: '8', u: 'm' },
    fordon: { ds: '10', As: '600', hs: '5', vs: '625', rs: '25', x1s: '20', x2s: '−30', ls: '30', u: 'm' },
    frisor: { ds: '4', As: '45', hs: '2', vs: '49', rs: '7', x1s: '5', x2s: '−9', ls: '9', u: 'm' },
    handel: { ds: '8', As: '240', hs: '4', vs: '256', rs: '16', x1s: '12', x2s: '−20', ls: '20', u: 'm' },
    hotell: { ds: '3', As: '70', hs: '1,5', vs: '72,25', rs: '8,5', x1s: '7', x2s: '−10', ls: '10', u: 'm' },
    industri: { ds: '20', As: '1 500', hs: '10', vs: '1 600', rs: '40', x1s: '30', x2s: '−50', ls: '50', u: 'cm' },
    natur: { ds: '15', As: '700', hs: '7,5', vs: '756,25', rs: '27,5', x1s: '20', x2s: '−35', ls: '35', u: 'm' },
    restaurang: { ds: '2', As: '35', hs: '1', vs: '36', rs: '6', x1s: '5', x2s: '−7', ls: '7', u: 'm' },
    vvs: { ds: '1', As: '12', hs: '0,5', vs: '12,25', rs: '3,5', x1s: '3', x2s: '−4', ls: '4', u: 'm' },
    vard: { ds: '2', As: '48', hs: '1', vs: '49', rs: '7', x1s: '6', x2s: '−8', ls: '8', u: 'm' }
  };
  /* ===== slut ma2a-1.8 ===== */
  /* ===== SLUT GENERERADE TABELLER ===== */

  /* -------- förenkla: multiplicera in och slå ihop (ma2a-1.1 ex 1).
   * Ingen variant. Båge från faktorn till varje term, sedan ringas termerna
   * av samma slag in och slås ihop (mkSamla). */
  window.HANDSKRIFT.registrera('ma2a-forenkla', function (cfg, F) {
    var T = V.mathTools(F), acts = T.acts, padL = T.padL, y;
    var tanke = V.mkTanke(T), multIn = V.mkMultIn(T), samla = V.mkSamla(T);
    /* ihop: vilken produkt (0 eller 1) som slås ihop med termen efter
     * parentesen; den andra skrivs som den är, i sin ordning. */
    function del(bokstav, faktor, t1, op, t2, sist, prod1, prod2, ihop, sammanslagen, svarText, ytop, forsta, andra) {
      var y = ytop, xx, x0, x1;
      xx = T.str(bokstav + ') ', padL, y);
      var P = parentes(T, faktor, t1, op, t2, xx, y);
      T.str(sist, P.x, y);
      T.stepEnd();
      tanke(y, forsta);
      var yArc = y - 0.95 * F;
      y += 2.6 * F;
      xx = T.str('=', padL, y);
      var delar = [
        { fran: P.f, till: P.a, skriv: prod1, hojd: 26 },
        { fran: P.f, till: P.b, skriv: prod2, hojd: 42, dx: 4 }
      ];
      xx = multIn(xx, y, yArc, delar);
      x0 = xx; xx = T.str(sist, xx, y); x1 = xx;
      T.stepEnd();
      tanke(y, andra);
      var yRad = y;
      y += 2.6 * F;
      xx = T.str('=', padL, y);
      var ring = { ringar: [[delar[ihop].x0, delar[ihop].x1, yRad], [x0, x1, yRad]], skriv: sammanslagen };
      var ovrig = { skriv: ihop === 0 ? prod2 : prod1 };
      samla(xx, y, ihop === 0 ? [ring, ovrig] : [ovrig, ring]);
      T.stepEnd();
      y += 2.6 * F;
      svar(T, 'Svar: ' + svarText, padL, y);
      return y;
    }
    y = del('a', '3', '2x', '+', '5', '-4x', '6x', '+15', 0, '2x', '2x+15', 92, [
      [['3 multipliceras med VARJE']],
      [['term i parentesen.']]
    ], [
      [['6x och -4x är termer av']],
      [['samma slag: 6x-4x=2x.']]
    ]);
    y = del('b', 'x', 'x', '+', '5', '-3x', 'x^2', '+5x', 1, '+2x', 'x^2+2x', y + 3.6 * F, [
      [['Nu är faktorn x. x gånger x']],
      [['blir x^2, och x gånger 5 blir 5x.']]
    ], [
      [['5x och -3x slås ihop. x^2 är']],
      [['en annan sorts term.']]
    ]);
    return { acts: acts, contentW: 620, lastBase: y + 0.9 * F, padL: padL };
  });

  /* -------- ekvationer i flera steg (ma2a-1.1 ex 2). Ingen variant.
   * a) parentes och x i båda led, b) bråk. Båda redovisningslägena. */
  window.HANDSKRIFT.registrera('ma2a-ekvflera', function (cfg, F) {
    var T = V.mathTools(F), acts = T.acts, padL = T.padL, y, xx;
    var tanke = V.mkTanke(T), vagg = !!cfg.vagg, ekvOp = V.mkEkvOp(T, vagg), multIn = V.mkMultIn(T);
    var xwA = padL + T.adv('a) 4(x-3)=x+9') + 0.9 * F;
    var xwB = padL + T.adv('b) xxx+3=7') + 0.9 * F;
    var brakVopt = { h0: 1.25, h1: 1.15 };
    tanke(20, [
      [['Först multiplicerar jag in 4.']],
      [['Sedan samlar jag x i vänster led.']]
    ], 0);
    y = 200;
    xx = T.str('a) ', padL, y);
    var P = parentes(T, '4', 'x', '-', '3', xx, y);
    T.str('=x+9', P.x, y);
    T.stepEnd();
    var yArc = y - 0.95 * F;
    y += 2.6 * F;
    xx = multIn(padL, y, yArc, [
      { fran: P.f, till: P.a, skriv: '4x', hojd: 26 },
      { fran: P.f, till: P.b, skriv: '-12', hojd: 42, dx: 4 }
    ]);
    T.str('=x+9', xx, y);
    T.stepEnd();
    y = ekvOp(y, '-x', xwA, '4x-12=x+9');
    T.str('3x-12=9', padL, y);
    T.stepEnd();
    y = ekvOp(y, '+12', xwA, '3x-12=9');
    T.str('3x=21', padL, y);
    T.stepEnd();
    y = ekvOp(y, '/3', xwA, '3x=21');
    T.str('x=7', padL, y);
    T.stepEnd();
    y += 2.4 * F;
    svar(T, 'Svar: x=7', padL, y);

    tanke(y, [
      [['Först tar jag bort termen 3.']],
      [['Sedan multiplicerar jag med 5.']]
    ]);
    y += 4.0 * F;
    xx = T.str('b) ', padL, y);
    xx = T.fracH('x', '5', xx, y);
    T.str('+3=7', xx, y);
    T.stepEnd();
    y = ekvOp(y, '-3', xwB, function (yb) {
      var q = T.fracH('x', '5', padL, yb);
      q = T.str('+3', q, yb);
      q = T.str('-3', q, yb, BLUE);
      q = T.str('=7', q, yb);
      T.str('-3', q, yb, BLUE);
    }, { dy: 3.2, dyRes: 3.0, dyVagg: 3.0, vopt: brakVopt });
    xx = T.fracH('x', '5', padL, y);
    T.str('=4', xx, y);
    T.stepEnd();
    tanke(y, [
      [['x delas med 5. Jag multiplicerar']],
      [['båda led med 5.']]
    ]);
    y = ekvOp(y, '·5', xwB, function (yb) {
      var q = T.fracH('x', '5', padL, yb);
      q = T.str('·5', q, yb, BLUE);
      q = T.str('=4', q, yb);
      T.str('·5', q, yb, BLUE);
    }, { dy: 3.2, dyRes: 2.6, dyVagg: 2.6, vopt: brakVopt });
    T.str('x=20', padL, y);
    T.stepEnd();
    y += 2.4 * F;
    svar(T, 'Svar: x=20', padL, y);
    return { acts: acts, contentW: 620, lastBase: y + 0.9 * F, padL: padL, ekvval: 1 };
  });

  /* -------- formel med fast del: lös ut och sätt in (ma2a-1.1 ex 3).
   * 13 varianter (tabellen FORMEL). Samma uppställning som ma1a-celsius:
   * först bort med termen, sedan faktorn, sedan insättning. */
  window.HANDSKRIFT.registrera('ma2a-formellosut', function (cfg, F) {
    var d = variant(FORMEL, cfg);
    var T = V.mathTools(F), acts = T.acts, padL = T.padL, y, xx;
    var tanke = V.mkTanke(T), vagg = !!cfg.vagg, ekvOp = V.mkEkvOp(T, vagg);
    var formel = d.Y + '=' + d.ms + '+' + d.ks + d.X;
    var rad2 = d.Y + '-' + d.ms + '=' + d.ks + d.X;
    var xw = padL + T.adv('a) ' + formel) + 0.9 * F;
    tanke(20, [
      [['Först tar jag bort termen ' + d.ms + ',']],
      [['sedan faktorn ' + d.ks + '.']]
    ], 0);
    y = 250;
    T.str('a) ' + formel, padL, y);
    T.stepEnd();
    y = ekvOp(y, '-' + d.ms, xw, formel);
    T.str(rad2, padL, y);
    T.stepEnd();
    /* Resultatraden är ett bråk: lika mycket luft ovanför i båda lägena. */
    y = ekvOp(y, '/' + d.ks, xw, rad2, { dyVagg: 2.9 });
    xx = T.fracH(d.Y + '-' + d.ms, d.ks, padL, y);
    T.str('=' + d.X, xx, y);
    T.stepEnd();
    y += 3.2 * F;
    xx = T.str(d.X + '=', padL, y);
    T.fracH(d.Y + '-' + d.ms, d.ks, xx, y);
    T.stepEnd();
    y += 3.0 * F;
    svarBrak(T, 'Svar: ' + d.X + '=', d.Y + '-' + d.ms, d.ks, padL, y, F);

    tanke(y + 1.3 * F, [
      [['Jag sätter in ' + d.Y + '=' + d.ys + '. Täljaren']],
      [['räknas först.']]
    ]);
    y += 4.4 * F;
    xx = T.str('b) ' + d.X + '=', padL, y);
    xx = T.fracH(d.ys + '-' + d.ms, d.ks, xx, y);
    /* Ryms inte hela kedjan före pilzonen fortsätter den på nästa rad,
     * vid vänsterkanten och med likhetstecknet först. */
    var resten = T.adv('=' + d.ds + '=' + d.xs) + 0.6 * F;
    if (xx + resten > V.PAPER_W - 40) {
      T.stepEnd();
      y += 3.2 * F;
      xx = padL;
    }
    xx = T.str('=', xx, y);
    xx = T.fracH(d.ds, d.ks, xx, y);
    T.str('=' + d.xs, xx, y);
    T.stepEnd();
    y += 3.0 * F;
    svar(T, d.psv, padL, y);
    return { acts: acts, contentW: 620, lastBase: y + 0.9 * F, padL: padL, ekvval: 1 };
  });

  /* ================= ma2a-1.2 Kvadreringsreglerna ================= */

  /* Utveckla med regeln (ex 1, och ex 1 i 1.3 med konjugatregeln).
   * delar: [{ bokstav, uttryck, regel, insatt, tanke1, tanke2, resultat }] */
  function utvecklaScen(cfg, F, delar) {
    var T = V.mathTools(F), acts = T.acts, padL = T.padL, y = 200;
    var tanke = V.mkTanke(T);
    delar.forEach(function (d, i) {
      if (i) y += 4.2 * F;
      T.str(d.bokstav + ') ' + d.uttryck, padL, y);
      T.stepEnd();
      tanke(y, d.tanke1);
      y += 3.0 * F;
      medRegel(T, F, d.regel, '=' + d.insatt, padL, y);
      tanke(y, d.tanke2);
      y += 2.6 * F;
      T.str('=' + d.resultat, padL, y);
      T.stepEnd();
      y += 2.6 * F;
      svar(T, 'Svar: ' + d.resultat, padL, y);
    });
    return { acts: acts, contentW: 620, lastBase: y + 0.9 * F, padL: padL };
  }

  window.HANDSKRIFT.registrera('ma2a-kvadrering', function (cfg, F) {
    return utvecklaScen(cfg, F, [
      { bokstav: 'a', uttryck: '(x+5)^2', regel: KV1, insatt: 'x^2+2·x·5+5^2', resultat: 'x^2+10x+25',
        tanke1: [[['Första kvadreringsregeln']], [['med a=x och b=5.']]],
        tanke2: [[['2·x·5=10x och 5^2=25.']]] },
      { bokstav: 'b', uttryck: '(2x-3)^2', regel: KV2, insatt: '(2x)^2-2·2x·3+3^2', resultat: '4x^2-12x+9',
        tanke1: [[['Andra kvadreringsregeln med']], [['a=2x och b=3.']]],
        tanke2: [[['Hela 2x kvadreras:']], [['(2x)^2=4x^2.']]] }
    ]);
  });

  /* Ex 2: (x+4)^2-(x-1)^2. Teckenbytet skrivs i blått, termerna som tar
   * ut varandra ringas in. */
  window.HANDSKRIFT.registrera('ma2a-kvadforenkla', function (cfg, F) {
    var T = V.mathTools(F), acts = T.acts, padL = T.padL, y = 200, xx;
    var tanke = V.mkTanke(T), samla = V.mkSamla(T);
    T.str('(x+4)^2-(x-1)^2', padL, y);
    T.stepEnd();
    tanke(y, [[['Jag utvecklar båda kvadraterna.']], [['Den andra behåller sin parentes.']]]);
    y += 3.0 * F;
    xx = medRegel(T, F, KV1, '=x^2+8x+16', padL, y);
    var n2 = regelNot(T, F, KV2, padL, y - 1.45 * F);
    T.str('-(x^2-2x+1)', xx, y);
    regelGom(T, n2);
    T.stepEnd();
    tanke(y, [[['Minus framför parentesen byter']], [['tecken på varje term i den.']]]);
    var yRad = y;
    y += 2.6 * F;
    xx = T.str('=', padL, y);
    var t = {};
    [['a', 'x^2', null], ['b', '+8x', null], ['c', '+16', null],
     ['d', '-x^2', BLUE], ['e', '+2x', BLUE], ['f', '-1', BLUE]].forEach(function (p) {
      var x0 = xx; xx = T.str(p[1], xx, y, p[2]); t[p[0]] = [x0, xx, y];
    });
    T.stepEnd();
    tanke(y, [[['x^2 och -x^2 tar ut varandra.']], [['Sedan samlar jag x-termerna och talen.']]]);
    y += 2.6 * F;
    xx = T.str('=', padL, y);
    samla(xx, y, [
      { ringar: [t.a, t.d], skriv: '' },
      { ringar: [t.b, t.e], skriv: '10x' },
      { ringar: [t.c, t.f], skriv: '+15' }
    ]);
    T.stepEnd();
    y += 2.6 * F;
    svar(T, 'Svar: 10x+15', padL, y);
    return { acts: acts, contentW: 620, lastBase: y + 0.9 * F, padL: padL };
  });

  /* Ex 3: (x+3)^2 = x^2+33. Båda redovisningslägena. */
  window.HANDSKRIFT.registrera('ma2a-kvadekv', function (cfg, F) {
    var T = V.mathTools(F), acts = T.acts, padL = T.padL, y;
    var tanke = V.mkTanke(T), vagg = !!cfg.vagg, ekvOp = V.mkEkvOp(T, vagg);
    var xw = padL + T.adv('x^2+6x+9=x^2+33') + 0.9 * F;
    tanke(20, [[['Först utvecklar jag kvadraten.']], [['Sedan tar x^2 ut varandra.']]], 0);
    y = 220;
    T.str('(x+3)^2=x^2+33', padL, y);
    T.stepEnd();
    y += 3.0 * F;
    medRegel(T, F, KV1, 'x^2+6x+9=x^2+33', padL, y);
    tanke(y, [[['x^2 finns i båda led. Jag']], [['subtraherar x^2 i båda led.']]]);
    y = ekvOp(y, '-x^2', xw, 'x^2+6x+9=x^2+33');
    T.str('6x+9=33', padL, y);
    T.stepEnd();
    y = ekvOp(y, '-9', xw, '6x+9=33');
    T.str('6x=24', padL, y);
    T.stepEnd();
    y = ekvOp(y, '/6', xw, '6x=24');
    T.str('x=4', padL, y);
    T.stepEnd();
    y += 2.4 * F;
    svar(T, 'Svar: x=4', padL, y);
    return { acts: acts, contentW: 620, lastBase: y + 0.9 * F, padL: padL, ekvval: 1 };
  });

  /* ================= ma2a-1.3 Konjugatregeln ================= */

  window.HANDSKRIFT.registrera('ma2a-konjugat', function (cfg, F) {
    return utvecklaScen(cfg, F, [
      { bokstav: 'a', uttryck: '(x+6)(x-6)', regel: KONJ, insatt: 'x^2-6^2', resultat: 'x^2-36',
        tanke1: [[['Samma termer, olika tecken:']], [['konjugatregeln med a=x och b=6.']]],
        tanke2: [[['6^2=36.']]] },
      { bokstav: 'b', uttryck: '(3x+2)(3x-2)', regel: KONJ, insatt: '(3x)^2-2^2', resultat: '9x^2-4',
        tanke1: [[['Konjugatregeln med a=3x']], [['och b=2.']]],
        tanke2: [[['Hela 3x kvadreras:']], [['(3x)^2=9x^2.']]] }
    ]);
  });

  /* Ex 2: 52·48 i huvudet. */
  window.HANDSKRIFT.registrera('ma2a-konjugatrakna', function (cfg, F) {
    var T = V.mathTools(F), acts = T.acts, padL = T.padL, y = 200;
    var tanke = V.mkTanke(T);
    T.str('52·48', padL, y);
    T.stepEnd();
    tanke(y, [[['Båda talen ligger 2 från 50:']], [['52=50+2 och 48=50-2.']]]);
    y += 2.6 * F;
    T.str('=(50+2)(50-2)', padL, y);
    T.stepEnd();
    y += 3.0 * F;
    medRegel(T, F, KONJ, '=50^2-2^2', padL, y);
    y += 2.6 * F;
    T.str('=2 500-4', padL, y);
    T.stepEnd();
    y += 2.6 * F;
    T.str('=2 496', padL, y);
    T.stepEnd();
    y += 2.6 * F;
    svar(T, 'Svar: 2 496', padL, y);
    return { acts: acts, contentW: 620, lastBase: y + 0.9 * F, padL: padL };
  });

  /* Ex 3: (x+4)(x-4) = x(x-2). Vänster led med konjugatregeln, höger led
   * med bågar från x. Båda redovisningslägena. */
  window.HANDSKRIFT.registrera('ma2a-konjugatekv', function (cfg, F) {
    var T = V.mathTools(F), acts = T.acts, padL = T.padL, y, xx;
    var tanke = V.mkTanke(T), vagg = !!cfg.vagg, ekvOp = V.mkEkvOp(T, vagg), multIn = V.mkMultIn(T);
    var xw = padL + T.adv('x^2-16=x^2-2x') + 1.6 * F;
    tanke(20, [[['Vänster led med konjugatregeln,']], [['höger led genom att multiplicera in x.']]], 0);
    y = 240;
    T.str('(x+4)(x-4)=x(x-2)', padL, y);
    T.stepEnd();
    y += 3.0 * F;
    xx = medRegel(T, F, KONJ, 'x^2-16=', padL, y, true);
    var P = parentes(T, 'x', 'x', '-', '2', xx, y);
    T.stepEnd();
    var yArc = y - 0.95 * F;
    tanke(y, [[['x multipliceras med varje term']], [['i parentesen.']]]);
    y += 2.6 * F;
    xx = T.str('x^2-16=', padL, y);
    multIn(xx, y, yArc, [
      { fran: P.f, till: P.a, skriv: 'x^2', hojd: 26 },
      { fran: P.f, till: P.b, skriv: '-2x', hojd: 42, dx: 4 }
    ]);
    T.stepEnd();
    tanke(y, [[['x^2 finns i båda led och']], [['tar ut varandra.']]]);
    y = ekvOp(y, '-x^2', xw, 'x^2-16=x^2-2x');
    T.str('-16=-2x', padL, y);
    T.stepEnd();
    /* Väggen skriver /(-2); i båda led står -2 utan parentes i nämnaren. */
    y = ekvOp(y, '/(-2)', xw, function (yb) {
      var q = T.fracH('-16', '-2', padL, yb, null, BLUE);
      q = T.str('=', q, yb);
      T.fracH('-2x', '-2', q, yb, null, BLUE);
    }, { dy: 3.0, dyRes: 2.9 });
    T.str('8=x', padL, y);
    T.stepEnd();
    y += 2.4 * F;
    svar(T, 'Svar: x=8', padL, y);
    return { acts: acts, contentW: 620, lastBase: y + 0.9 * F, padL: padL, ekvval: 1 };
  });

  /* ================= ma2a-1.4 Faktorisering ================= */

  /* Ex 1: bryt ut. Faktorn skrivs, den öppnande parentesen, termerna en i
   * taget och den stängande parentesen med sista termen (PARENTESEN
   * STÄNGS SIST). */
  window.HANDSKRIFT.registrera('ma2a-brytaut', function (cfg, F) {
    var T = V.mathTools(F), acts = T.acts, padL = T.padL, y = 200, xx;
    var tanke = V.mkTanke(T);
    function del(bokstav, uttryck, t1, mellan, faktor, a, b, svarText, tankar) {
      T.str(bokstav + ') ' + uttryck, padL, y);
      T.stepEnd();
      tanke(y, tankar[0]);
      y += 2.6 * F;
      T.str('=' + mellan, padL, y);
      T.stepEnd();
      tanke(y, tankar[1]);
      y += 2.6 * F;
      xx = T.str('=' + faktor + '(', padL, y);
      T.pause(200);
      xx = T.str(a, xx, y);
      T.pause(200);
      T.str(b + ')', xx, y);
      T.stepEnd();
      y += 2.6 * F;
      svar(T, 'Svar: ' + svarText, padL, y);
    }
    del('a', '12x-18', null, '6·2x-6·3', '6', '2x', '-3', '6(2x-3)', [
      [[['12 och 18 är båda delbara']], [['med 6. Jag skriver varje']], [['term som 6 gånger något.']]],
      [[['6 är gemensam. Den bryts ut']], [['och skrivs framför parentesen.']]]
    ]);
    y += 4.2 * F;
    del('b', '5x^2+15x', null, '5x·x+5x·3', '5x', 'x', '+3', '5x(x+3)', [
      [[['Båda termerna innehåller 5']], [['och x. Gemensam faktor: 5x.']]],
      [[['5x bryts ut.']]]
    ]);
    return { acts: acts, contentW: 620, lastBase: y + 0.9 * F, padL: padL };
  });

  var KONJB = 'Konjugatregeln: a^2-b^2=(a+b)(a-b)';
  window.HANDSKRIFT.registrera('ma2a-faktkonjugat', function (cfg, F) {
    var T = V.mathTools(F), acts = T.acts, padL = T.padL, y = 200;
    var tanke = V.mkTanke(T);
    function del(bokstav, uttryck, kvadrater, svarText, tankar) {
      T.str(bokstav + ') ' + uttryck, padL, y);
      T.stepEnd();
      tanke(y, tankar[0]);
      y += 2.6 * F;
      T.str('=' + kvadrater, padL, y);
      T.stepEnd();
      tanke(y, tankar[1]);
      y += 3.0 * F;
      medRegel(T, F, KONJB, '=' + svarText, padL, y);
      y += 2.6 * F;
      svar(T, 'Svar: ' + svarText, padL, y);
    }
    del('a', 'x^2-64', 'x^2-8^2', '(x+8)(x-8)', [
      [[['64=8^2, så det är en skillnad']], [['mellan två kvadrater.']]],
      [[['Konjugatregeln baklänges']], [['med a=x och b=8.']]]
    ]);
    y += 4.2 * F;
    del('b', '4x^2-9', '(2x)^2-3^2', '(2x+3)(2x-3)', [
      [[['4x^2=(2x)^2 och 9=3^2.']]],
      [[['Konjugatregeln baklänges']], [['med a=2x och b=3.']]]
    ]);
    return { acts: acts, contentW: 620, lastBase: y + 0.9 * F, padL: padL };
  });

  window.HANDSKRIFT.registrera('ma2a-faktkvadrat', function (cfg, F) {
    var T = V.mathTools(F), acts = T.acts, padL = T.padL, y = 200;
    var tanke = V.mkTanke(T);
    T.str('x^2-12x+36', padL, y);
    T.stepEnd();
    tanke(y, [[['x^2 och 36=6^2 är kvadrater.']], [['Är -12x dubbla produkten?']]]);
    y += 2.6 * F;
    T.str('=x^2-2·x·6+6^2', padL, y);
    T.stepEnd();
    tanke(y, [[['Ja, 2·x·6=12x. Andra']], [['kvadreringsregeln baklänges.']]]);
    y += 3.0 * F;
    medRegel(T, F, 'Andra kvadreringsregeln: a^2-2ab+b^2=(a-b)^2', '=(x-6)^2', padL, y);
    y += 2.6 * F;
    svar(T, 'Svar: (x-6)^2', padL, y);
    return { acts: acts, contentW: 620, lastBase: y + 0.9 * F, padL: padL };
  });
  /* ================= ma2a-1.5 Ekvationer av typen x² = a ================= */

  /* Dela en tankerad i rader om högst max tecken. */
  function radbryt(text, max) {
    var ord = text.split(' '), rader = [], rad = '';
    ord.forEach(function (o) {
      if (rad && (rad + ' ' + o).length > max) { rader.push(rad); rad = o; } else rad = rad ? rad + ' ' + o : o;
    });
    if (rad) rader.push(rad);
    return rader.map(function (r) { return [[r]]; });
  }
  /* Roten ur båda led som egen rad: X=±√q, sedan X=±r (ROTEN UR BÅDA LED
   * SOM EGEN RAD). Returnerar y för raden med ±r. */
  function rotRader(T, F, X, qs, rs, padL, y, ungefar) {
    var xx = T.str(X + '=±', padL, y);
    T.rot(qs, xx + 0.15 * F, y);
    T.stepEnd();
    y += 2.8 * F;
    T.str(X + (ungefar ? '≈±' : '=±') + rs, padL, y);
    T.stepEnd();
    return y;
  }

  /* Ex 1: a) x²=49, b) 3x²−12=0. Båda redovisningslägena (b). */
  window.HANDSKRIFT.registrera('ma2a-xkvadrat', function (cfg, F) {
    var T = V.mathTools(F), acts = T.acts, padL = T.padL, y;
    var tanke = V.mkTanke(T), vagg = !!cfg.vagg, ekvOp = V.mkEkvOp(T, vagg);
    var xw = padL + T.adv('b) 3x^2-12=0') + 0.9 * F;
    tanke(20, [[['Jag drar roten ur båda led.']], [['Både 7 och -7 i kvadrat blir 49.']]], 0);
    y = 230;
    T.str('a) x^2=49', padL, y);
    T.stepEnd();
    y += 2.8 * F;
    y = rotRader(T, F, 'x', '49', '7', padL, y);
    y += 2.4 * F;
    svar(T, 'Svar: x=±7', padL, y);

    tanke(y, [[['Först får jag x^2 ensamt,']], [['sedan drar jag roten ur.']]]);
    y += 4.0 * F;
    T.str('b) 3x^2-12=0', padL, y);
    T.stepEnd();
    y = ekvOp(y, '+12', xw, '3x^2-12=0');
    T.str('3x^2=12', padL, y);
    T.stepEnd();
    y = ekvOp(y, '/3', xw, '3x^2=12');
    T.str('x^2=4', padL, y);
    T.stepEnd();
    y += 2.8 * F;
    y = rotRader(T, F, 'x', '4', '2', padL, y);
    y += 2.4 * F;
    svar(T, 'Svar: x=±2', padL, y);
    return { acts: acts, contentW: 620, lastBase: y + 0.9 * F, padL: padL, ekvval: 1 };
  });

  /* Ex 2: a) x²=20 (räknare), b) x²+9=0 saknar lösning. */
  window.HANDSKRIFT.registrera('ma2a-xkvadratrot', function (cfg, F) {
    var T = V.mathTools(F), acts = T.acts, padL = T.padL, y, xx;
    var tanke = V.mkTanke(T), vagg = !!cfg.vagg, ekvOp = V.mkEkvOp(T, vagg);
    var xw = padL + T.adv('b) x^2+9=0') + 0.9 * F;
    tanke(20, [[['Roten ur 20 går inte jämnt upp.']], [['Jag tar räknaren till hjälp.']]], 0);
    y = 230;
    T.str('a) x^2=20', padL, y);
    T.stepEnd();
    y += 2.8 * F;
    y = rotRader(T, F, 'x', '20', '4,47', padL, y, true);
    y += 2.4 * F;
    svar(T, 'Svar: x≈±4,47', padL, y);

    y += 4.0 * F;
    T.str('b) x^2+9=0', padL, y);
    T.stepEnd();
    y = ekvOp(y, '-9', xw, 'x^2+9=0');
    T.str('x^2=-9', padL, y);
    T.stepEnd();
    tanke(y, [[['Ingen kvadrat är negativ. Inget']], [['tal i kvadrat blir -9.']]]);
    y += 2.6 * F;
    xx = T.str('Svar: Ekvationen saknar lösning', padL, y);
    T.underline(xx, y);
    T.stepEnd();
    return { acts: acts, contentW: 620, lastBase: y + 0.9 * F, padL: padL, ekvval: 1 };
  });

  /* Ex 3: Y = k·X² med 13 varianter (tabellen KVADRAT). k saknas (ks '')
   * för kvadratiska ytor: då behövs ingen division. */
  window.HANDSKRIFT.registrera('ma2a-kvadratyta', function (cfg, F) {
    var d = variant(KVADRAT, cfg);
    var T = V.mathTools(F), acts = T.acts, padL = T.padL, y;
    var tanke = V.mkTanke(T), vagg = !!cfg.vagg, ekvOp = V.mkEkvOp(T, vagg);
    var hl = d.ks ? d.ks + '·' + d.X + '^2' : d.X + '^2';
    var rad1 = d.ys + '=' + hl;
    var xw = padL + T.adv(rad1) + 0.9 * F;
    tanke(20, [[['Jag sätter in ' + d.Y + '=' + d.ys + ' i formeln']], [['och löser ut ' + d.X + '.']]], 0);
    y = 230;
    T.str(d.Y + '=' + hl, padL, y);
    T.stepEnd();
    y += 2.6 * F;
    T.str(rad1, padL, y);
    T.stepEnd();
    if (d.ks) {
      y = ekvOp(y, '/' + d.ks, xw, rad1, { dyVagg: 2.6 });
      T.str(d.qs + '=' + d.X + '^2', padL, y);
      T.stepEnd();
    }
    y += 2.6 * F;
    T.str(d.X + '^2=' + d.qs, padL, y);
    T.stepEnd();
    tanke(y, [[['Roten ur båda led ger']], [['två lösningar.']]]);
    y += 2.8 * F;
    y = rotRader(T, F, d.X, d.qs, d.rs, padL, y);
    tanke(y, radbryt(d.neg, 26));
    y += 2.6 * F;
    svar(T, d.psv, padL, y);
    return { acts: acts, contentW: 620, lastBase: y + 0.9 * F, padL: padL, ekvval: 1 };
  });

  /* ================= ma2a-1.6 Nollproduktmetoden ================= */

  /* "f1=0  eller  f2=0" och lösningarna rakt under. */
  var NP_X2 = 330;
  function ellerRad(T, F, v1, v2, padL, y) {
    T.str(v1, padL, y);
    T.pause(200);
    T.str('eller', padL + NP_X2 - 3.2 * F, y, null, 0.62);
    T.pause(200);
    T.str(v2, padL + NP_X2, y);
    T.stepEnd();
  }
  function losRad(T, F, l1, l2, padL, y) {
    T.str(l1, padL, y);
    T.pause(260);
    T.str(l2, padL + NP_X2, y);
    T.stepEnd();
  }

  window.HANDSKRIFT.registrera('ma2a-nollprod', function (cfg, F) {
    var T = V.mathTools(F), acts = T.acts, padL = T.padL, y = 200;
    var tanke = V.mkTanke(T);
    T.str('a) (x-3)(x+5)=0', padL, y);
    T.stepEnd();
    tanke(y, [[['Produkten är 0, så någon av']], [['parenteserna måste vara 0.']]]);
    y += 2.8 * F;
    ellerRad(T, F, 'x-3=0', 'x+5=0', padL, y);
    y += 2.6 * F;
    losRad(T, F, 'x_1=3', 'x_2=-5', padL, y);
    y += 2.6 * F;
    svar(T, 'Svar: x_1=3, x_2=-5', padL, y);

    y += 4.2 * F;
    T.str('b) x(2x-7)=0', padL, y);
    T.stepEnd();
    tanke(y, [[['Faktorerna är x och 2x-7.']]]);
    y += 2.8 * F;
    ellerRad(T, F, 'x=0', '2x-7=0', padL, y);
    y += 2.6 * F;
    T.str('2x=7', padL + NP_X2, y);
    T.stepEnd();
    y += 2.6 * F;
    losRad(T, F, 'x_1=0', 'x_2=3,5', padL, y);
    y += 2.6 * F;
    svar(T, 'Svar: x_1=0, x_2=3,5', padL, y);
    return { acts: acts, contentW: 620, lastBase: y + 0.9 * F, padL: padL };
  });

  /* Ex 2: x²−6x=0. x bryts ut (parentesen stängs sist). */
  window.HANDSKRIFT.registrera('ma2a-nollprodbryt', function (cfg, F) {
    var T = V.mathTools(F), acts = T.acts, padL = T.padL, y = 200, xx;
    var tanke = V.mkTanke(T);
    T.str('x^2-6x=0', padL, y);
    T.stepEnd();
    tanke(y, [[['Båda termerna innehåller x.']], [['Jag bryter ut x.']]]);
    y += 2.6 * F;
    xx = T.str('x(', padL, y);
    T.pause(200);
    xx = T.str('x', xx, y);
    T.pause(200);
    T.str('-6)=0', xx, y);
    T.stepEnd();
    tanke(y, [[['Nu är det en produkt som är 0.']]]);
    y += 2.8 * F;
    ellerRad(T, F, 'x=0', 'x-6=0', padL, y);
    y += 2.6 * F;
    losRad(T, F, 'x_1=0', 'x_2=6', padL, y);
    y += 2.6 * F;
    svar(T, 'Svar: x_1=0, x_2=6', padL, y);
    return { acts: acts, contentW: 620, lastBase: y + 0.9 * F, padL: padL };
  });

  /* Ex 3: 3x²=12x. Allt till ett led (båda redovisningslägena), bryt ut 3x. */
  window.HANDSKRIFT.registrera('ma2a-nollprodekv', function (cfg, F) {
    var T = V.mathTools(F), acts = T.acts, padL = T.padL, y, xx;
    var tanke = V.mkTanke(T), vagg = !!cfg.vagg, ekvOp = V.mkEkvOp(T, vagg);
    var xw = padL + T.adv('3x^2-12x=0') + 0.9 * F;
    tanke(20, [[['Jag dividerar inte med x, då']], [['försvinner lösningen x=0.']], [['Jag samlar allt i ett led.']]], 0);
    y = 240;
    T.str('3x^2=12x', padL, y);
    T.stepEnd();
    y = ekvOp(y, '-12x', xw, '3x^2=12x');
    T.str('3x^2-12x=0', padL, y);
    T.stepEnd();
    tanke(y, [[['Båda termerna innehåller 3x.']], [['Jag bryter ut 3x.']]]);
    y += 2.6 * F;
    xx = T.str('3x(', padL, y);
    T.pause(200);
    xx = T.str('x', xx, y);
    T.pause(200);
    T.str('-4)=0', xx, y);
    T.stepEnd();
    y += 2.8 * F;
    ellerRad(T, F, '3x=0', 'x-4=0', padL, y);
    y += 2.6 * F;
    losRad(T, F, 'x_1=0', 'x_2=4', padL, y);
    y += 2.6 * F;
    svar(T, 'Svar: x_1=0, x_2=4', padL, y);
    return { acts: acts, contentW: 620, lastBase: y + 0.9 * F, padL: padL, ekvval: 1 };
  });

  /* ================= ma2a-1.7 pq-formeln ================= */

  /* Insättning i pq-formeln: rubrik, x=m±√(inre), x=m±√v, (x=m±r),
   * x_1 och x_2. o: { rubrik, m, inre, v, r, x1, x2, ungefar } */
  function pqRader(T, F, padL, y, o, tanke) {
    T.str(o.rubrik, padL, y - 2.1 * F, null, 0.62);
    var xx = T.str('x=' + o.m + '±', padL, y);
    T.rot(o.inre, xx + 0.15 * F, y);
    T.stepEnd();
    y += 3.0 * F;
    xx = T.str('x=' + o.m + '±', padL, y);
    xx = T.rot(o.v, xx + 0.15 * F, y);
    if (o.r) xx = T.str('=' + o.m + '±' + o.r, xx, y);
    T.stepEnd();
    if (o.tanke2) tanke(y, o.tanke2);
    y += 3.0 * F;
    T.str(o.x1, padL, y);
    T.pause(260);
    if (o.underVarandra) { y += 2.6 * F; T.str(o.x2, padL, y); }
    else T.str(o.x2, padL + 300, y);
    T.stepEnd();
    return y;
  }

  window.HANDSKRIFT.registrera('ma2a-pq1', function (cfg, F) {
    var T = V.mathTools(F), acts = T.acts, padL = T.padL, y = 200;
    var tanke = V.mkTanke(T);
    T.str('x^2+2x-15=0', padL, y);
    T.stepEnd();
    tanke(y, [[['Normalform med p=2 och q=-15.']], [['Halva p är 1, så -p/2=-1.']]]);
    y += 4.6 * F;
    y = pqRader(T, F, padL, y, { rubrik: 'Sätter in p=2 och q=-15 i formeln', m: '-1', inre: '1^2+15', v: '16', r: '4',
      x1: 'x_1=-1+4=3', x2: 'x_2=-1-4=-5' }, tanke);
    y += 2.6 * F;
    svar(T, 'Svar: x_1=3, x_2=-5', padL, y);
    return { acts: acts, contentW: 620, lastBase: y + 0.9 * F, padL: padL };
  });

  /* Ex 2: dela med 2 först (båda redovisningslägena). */
  window.HANDSKRIFT.registrera('ma2a-pq2', function (cfg, F) {
    var T = V.mathTools(F), acts = T.acts, padL = T.padL, y;
    var tanke = V.mkTanke(T), vagg = !!cfg.vagg, ekvOp = V.mkEkvOp(T, vagg);
    var xw = padL + T.adv('2x^2-8x-10=0') + 0.9 * F;
    tanke(20, [[['Framför x^2 står 2. Formeln kräver']], [['1, så jag dividerar med 2 först.']]], 0);
    y = 230;
    T.str('2x^2-8x-10=0', padL, y);
    T.stepEnd();
    y = ekvOp(y, '/2', xw, '2x^2-8x-10=0');
    T.str('x^2-4x-5=0', padL, y);
    T.stepEnd();
    tanke(y, [[['p=-4 och q=-5.']], [['-p/2=2.']]]);
    y += 4.6 * F;
    y = pqRader(T, F, padL, y, { rubrik: 'Sätter in p=-4 och q=-5 i formeln', m: '2', inre: '2^2+5', v: '9', r: '3',
      x1: 'x_1=2+3=5', x2: 'x_2=2-3=-1' }, tanke);
    y += 2.6 * F;
    svar(T, 'Svar: x_1=5, x_2=-1', padL, y);
    return { acts: acts, contentW: 620, lastBase: y + 0.9 * F, padL: padL, ekvval: 1 };
  });

  /* Ex 3: roten går inte jämnt upp, svar med två decimaler. */
  window.HANDSKRIFT.registrera('ma2a-pq3', function (cfg, F) {
    var T = V.mathTools(F), acts = T.acts, padL = T.padL, y = 200;
    var tanke = V.mkTanke(T);
    T.str('x^2-3x-2=0', padL, y);
    T.stepEnd();
    tanke(y, [[['p=-3 och q=-2. Halva p är']], [['-1,5, så -p/2=1,5.']]]);
    y += 4.6 * F;
    y = pqRader(T, F, padL, y, { rubrik: 'Sätter in p=-3 och q=-2 i formeln', m: '1,5', inre: '1,5^2+2', v: '4,25',
      tanke2: [[['Roten ur 4,25 går inte jämnt']], [['upp. Jag använder räknaren.']]],
      x1: 'x_1≈3,56', x2: 'x_2≈-0,56' }, tanke);
    y += 2.6 * F;
    svar(T, 'Svar: x_1≈3,56, x_2≈-0,56', padL, y);
    return { acts: acts, contentW: 620, lastBase: y + 0.9 * F, padL: padL };
  });
  /* ================= ma2a-1.8 Problemlösning ================= */

  /* Rektangel med längden d längre än bredden x och arean A:
   * x(x+d)=A → x^2+dx−A=0 → pq. d = { ds, As, hs, vs, rs, x1s, x2s, ls, u } */
  function rektangelScen(cfg, F, d) {
    var T = V.mathTools(F), acts = T.acts, padL = T.padL, y, xx;
    var tanke = V.mkTanke(T), vagg = !!cfg.vagg, ekvOp = V.mkEkvOp(T, vagg), multIn = V.mkMultIn(T);
    var rad = 'x^2+' + d.ds + 'x=' + d.As;
    var xw = padL + T.adv(rad) + 0.9 * F;
    tanke(20, [[['Bredden är x. Då är längden']], [['x+' + d.ds + ', och arean är bredd']], [['gånger längd.']]], 0);
    y = 240;
    var P = parentes(T, 'x', 'x', '+', d.ds, padL, y);
    T.str('=' + d.As, P.x, y);
    T.stepEnd();
    var yArc = y - 0.95 * F;
    y += 2.6 * F;
    xx = multIn(padL, y, yArc, [
      { fran: P.f, till: P.a, skriv: 'x^2', hojd: 26 },
      { fran: P.f, till: P.b, skriv: '+' + d.ds + 'x', hojd: 42, dx: 4 }
    ]);
    T.str('=' + d.As, xx, y);
    T.stepEnd();
    y = ekvOp(y, '-' + d.As, xw, rad);
    T.str('x^2+' + d.ds + 'x-' + d.As + '=0', padL, y);
    T.stepEnd();
    tanke(y, [[['Normalform med p=' + d.ds]], [['och q=-' + d.As + '.']]]);
    y += 4.6 * F;
    y = pqRader(T, F, padL, y, { rubrik: 'Sätter in p=' + d.ds + ' och q=-' + d.As + ' i formeln', m: '-' + d.hs,
      inre: d.hs + '^2+' + d.As, v: d.vs, r: d.rs,
      x1: 'x_1=-' + d.hs + '+' + d.rs + '=' + d.x1s, x2: 'x_2=-' + d.hs + '-' + d.rs + '=' + d.x2s.replace('−', '-'), underVarandra: true }, tanke);
    tanke(y, [[['En bredd kan inte vara negativ.']], [['Bredden är ' + d.x1s + ' ' + d.u + '.']]]);
    y += 2.6 * F;
    T.str('Längden: ' + d.x1s + '+' + d.ds + '=' + d.ls, padL, y);
    T.stepEnd();
    y += 2.6 * F;
    svar(T, 'Svar: Bredden ' + d.x1s + ' ' + d.u + ', längden ' + d.ls + ' ' + d.u, padL, y);
    return { acts: acts, contentW: 620, lastBase: y + 0.9 * F, padL: padL, ekvval: 1 };
  }

  window.HANDSKRIFT.registrera('ma2a-rektangelarea', function (cfg, F) {
    return rektangelScen(cfg, F, { ds: '4', As: '60', hs: '2', vs: '64', rs: '8', x1s: '6', x2s: '-10', ls: '10', u: 'cm' });
  });
  window.HANDSKRIFT.registrera('ma2a-rektangel', function (cfg, F) {
    return rektangelScen(cfg, F, variant(REKTANGEL, cfg));
  });

  /* Ex 2: gång runt en bassäng, (8+2x)(12+2x)=192. Bågarna från andra
   * termen ritas underifrån. */
  window.HANDSKRIFT.registrera('ma2a-gang', function (cfg, F) {
    var T = V.mathTools(F), acts = T.acts, padL = T.padL, y, xx;
    var tanke = V.mkTanke(T), vagg = !!cfg.vagg, ekvOp = V.mkEkvOp(T, vagg), multIn = V.mkMultIn(T), samla = V.mkSamla(T);
    var xw = padL + T.adv('4x^2+40x+96=192') + 0.9 * F;
    tanke(20, [[['Gången finns på båda sidor.']], [['Hela ytan är 8+2x bred']], [['och 12+2x lång.']]], 0);
    y = 240;
    var a1, a1b, a2, a2b, b1, b1b, b2, b2b;
    xx = T.str('(', padL, y);
    a1 = xx; xx = T.str('8', xx, y); a1b = xx;
    xx = T.str('+', xx, y);
    a2 = xx; xx = T.str('2x', xx, y); a2b = xx;
    xx = T.str(')(', xx, y);
    b1 = xx; xx = T.str('12', xx, y); b1b = xx;
    xx = T.str('+', xx, y);
    b2 = xx; xx = T.str('2x', xx, y); b2b = xx;
    T.str(')=192', xx, y);
    T.stepEnd();
    tanke(y, [[['Varje term i den första parentesen']], [['gånger varje term i den andra.']]]);
    var yArc = y - 0.95 * F;
    y += 3.1 * F;
    var delar = [
      { fran: [a1, a1b], till: [b1, b1b], skriv: '96', hojd: 26 },
      { fran: [a1, a1b], till: [b2, b2b], skriv: '+16x', hojd: 48, dx: 3 },
      { fran: [a2, a2b], till: [b1, b1b], skriv: '+24x', hojd: 20, under: true },
      { fran: [a2, a2b], till: [b2, b2b], skriv: '+4x^2', hojd: 36, dx: 3, under: true }
    ];
    xx = multIn(padL, y, yArc, delar);
    T.str('=192', xx, y);
    T.stepEnd();
    var yRad = y;
    y += 2.6 * F;
    xx = samla(padL, y, [
      { skriv: '4x^2' },
      { ringar: [[delar[1].x0, delar[1].x1, yRad], [delar[2].x0, delar[2].x1, yRad]], skriv: '+40x' },
      { skriv: '+96' }
    ]);
    T.str('=192', xx, y);
    T.stepEnd();
    y = ekvOp(y, '-192', xw, '4x^2+40x+96=192');
    T.str('4x^2+40x-96=0', padL, y);
    T.stepEnd();
    tanke(y, [[['Framför x^2 står 4. Jag']], [['dividerar med 4 för normalform.']]]);
    y = ekvOp(y, '/4', xw, '4x^2+40x-96=0');
    T.str('x^2+10x-24=0', padL, y);
    T.stepEnd();
    y += 4.6 * F;
    y = pqRader(T, F, padL, y, { rubrik: 'Sätter in p=10 och q=-24 i formeln', m: '-5', inre: '5^2+24', v: '49', r: '7',
      x1: 'x_1=-5+7=2', x2: 'x_2=-5-7=-12' }, tanke);
    tanke(y, [[['En bredd kan inte vara negativ.']], [['Prövning: 12·16=192.']]]);
    y += 2.6 * F;
    svar(T, 'Svar: Gången är 2 m bred', padL, y);
    return { acts: acts, contentW: 620, lastBase: y + 0.9 * F, padL: padL, ekvval: 1 };
  });

  /* ================= ma2a-1.9 Mönster och generella resonemang ================= */

  /* Ex 1: plattmönster. Figuren står redan i uppgiften och ritas inte av. */
  window.HANDSKRIFT.registrera('ma2a-monster', function (cfg, F) {
    var T = V.mathTools(F), acts = T.acts, padL = T.padL, y = 200;
    var tanke = V.mkTanke(T);
    tanke(y - 2.6 * F, [[['Figur 3 har en kvadrat med 3·3']], [['plattor och en rad med 3.']]], 0);
    T.str('a) Figur 10:', padL, y, null, 0.62);
    y += 2.4 * F;
    T.str('10·10+10=100+10=110', padL, y);
    T.stepEnd();
    y += 2.6 * F;
    svar(T, 'Svar: 110 plattor', padL, y);

    y += 4.0 * F;
    T.str('b) Figur n:', padL, y, null, 0.62);
    tanke(y, [[['Kvadraten har n·n plattor']], [['och raden n plattor.']]]);
    y += 2.4 * F;
    T.str('n·n+n=n^2+n', padL, y);
    T.stepEnd();
    y += 2.6 * F;
    T.str('Kontroll, figur 2: 2^2+2=6', padL, y);
    T.stepEnd();
    y += 2.6 * F;
    svar(T, 'Svar: n^2+n', padL, y);
    return { acts: acts, contentW: 620, lastBase: y + 0.9 * F, padL: padL };
  });

  /* Ex 2: summan av tre tal i följd. Bevis, ingen svarsrad. */
  window.HANDSKRIFT.registrera('ma2a-treital', function (cfg, F) {
    var T = V.mathTools(F), acts = T.acts, padL = T.padL, y = 200, xx;
    var tanke = V.mkTanke(T);
    T.str('Talen: n, n+1 och n+2', padL, y);
    T.stepEnd();
    tanke(y, [[['Jag kallar det minsta talet n.']], [['Då gäller det för alla heltal.']]]);
    y += 2.8 * F;
    T.str('n+(n+1)+(n+2)', padL, y);
    T.stepEnd();
    y += 2.6 * F;
    T.str('=3n+3', padL, y);
    T.stepEnd();
    tanke(y, [[['Båda termerna är delbara']], [['med 3. Jag bryter ut 3.']]]);
    y += 2.6 * F;
    xx = T.str('=3(', padL, y);
    T.pause(200);
    xx = T.str('n', xx, y);
    T.pause(200);
    T.str('+1)', xx, y);
    T.stepEnd();
    tanke(y, [[['3 gånger ett heltal är alltid']], [['delbart med 3.']]]);
    y += 2.8 * F;
    xx = T.str('Summan är alltid delbar med 3.', padL, y);
    T.underline(xx, y);
    T.stepEnd();
    return { acts: acts, contentW: 620, lastBase: y + 0.9 * F, padL: padL };
  });

  /* Ex 3: (n+1)^2 − n^2 = 2n+1, och 51^2 − 50^2. */
  window.HANDSKRIFT.registrera('ma2a-uddatal', function (cfg, F) {
    var T = V.mathTools(F), acts = T.acts, padL = T.padL, y = 200, xx;
    var tanke = V.mkTanke(T);
    T.str('a) (n+1)^2-n^2', padL, y);
    T.stepEnd();
    tanke(y, [[['Jag utvecklar kvadraten med']], [['första kvadreringsregeln.']]]);
    y += 3.0 * F;
    medRegel(T, F, KV1, '=n^2+2n+1-n^2', padL, y);
    tanke(y, [[['n^2 och -n^2 tar ut varandra.']]]);
    y += 2.6 * F;
    T.str('=2n+1', padL, y);
    T.stepEnd();
    tanke(y, [[['2n är jämnt, och ett jämnt tal']], [['plus 1 är udda.']]]);
    y += 2.8 * F;
    xx = T.str('Skillnaden är alltid udda.', padL, y);
    T.underline(xx, y);
    T.stepEnd();

    y += 4.0 * F;
    T.str('b) 51^2-50^2', padL, y);
    T.stepEnd();
    tanke(y, [[['Här är n=50.']]]);
    y += 2.6 * F;
    T.str('=2·50+1=101', padL, y);
    T.stepEnd();
    y += 2.6 * F;
    svar(T, 'Svar: 101', padL, y);
    return { acts: acts, contentW: 620, lastBase: y + 0.9 * F, padL: padL };
  });
})();
