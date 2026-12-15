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
  /* ===== ma2a-2.1 ===== */
  /* Exempel 1: tabell → y = kx + m och värdet för x = X. */
  var LINTAB = {
    standard: { ms: '300', ks: '250', y1s: '550', Xs: '12', kXs: '3 000', yXs: '3 300', psv: 'Svar: 3 300 kr' },
    barn: { ms: '150', ks: '90', y1s: '240', Xs: '10', kXs: '900', yXs: '1 050', psv: 'Svar: 1 050 kr' },
    bygg: { ms: '600', ks: '450', y1s: '1 050', Xs: '8', kXs: '3 600', yXs: '4 200', psv: 'Svar: 4 200 kr' },
    el: { ms: '500', ks: '650', y1s: '1 150', Xs: '5', kXs: '3 250', yXs: '3 750', psv: 'Svar: 3 750 kr' },
    fordon: { ms: '150', ks: '30', y1s: '180', Xs: '20', kXs: '600', yXs: '750', psv: 'Svar: 750 kr' },
    frisor: { ms: '2 000', ks: '50', y1s: '2 050', Xs: '120', kXs: '6 000', yXs: '8 000', psv: 'Svar: 8 000 kr' },
    handel: { ms: '400', ks: '2', y1s: '402', Xs: '900', kXs: '1 800', yXs: '2 200', psv: 'Svar: 2 200 kr' },
    hotell: { ms: '3 000', ks: '450', y1s: '3 450', Xs: '40', kXs: '18 000', yXs: '21 000', psv: 'Svar: 21 000 kr' },
    industri: { ms: '30', ks: '2', y1s: '32', Xs: '150', kXs: '300', yXs: '330', psv: 'Svar: 330 min' },
    natur: { ms: '800', ks: '500', y1s: '1 300', Xs: '9', kXs: '4 500', yXs: '5 300', psv: 'Svar: 5 300 kr' },
    restaurang: { ms: '500', ks: '95', y1s: '595', Xs: '60', kXs: '5 700', yXs: '6 200', psv: 'Svar: 6 200 kr' },
    vvs: { ms: '450', ks: '600', y1s: '1 050', Xs: '6', kXs: '3 600', yXs: '4 050', psv: 'Svar: 4 050 kr' },
    vard: { ms: '250', ks: '120', y1s: '370', Xs: '30', kXs: '3 600', yXs: '3 850', psv: 'Svar: 3 850 kr' }
  };
  /* ===== slut ma2a-2.1 ===== */
  /* ===== ma2a-2.3 ===== */
  /* Exempel 2: två värden → k ur två punkter, m ur en punkt, värdet för X. */
  var TVAPUNKT = {
    standard: { x1: '4', y1: '1 400', x2: '10', y2: '3 200', dy: '1 800', dx: '6', ks: '300', kx1: '1 200', ms: '200', Xs: '12', kX: '3 600', yXs: '3 800', psv: 'Svar: 3 800 kr' },
    barn: { x1: '5', y1: '700', x2: '12', y2: '1 540', dy: '840', dx: '7', ks: '120', kx1: '600', ms: '100', Xs: '20', kX: '2 400', yXs: '2 500', psv: 'Svar: 2 500 kr' },
    bygg: { x1: '3', y1: '1 700', x2: '7', y2: '3 300', dy: '1 600', dx: '4', ks: '400', kx1: '1 200', ms: '500', Xs: '10', kX: '4 000', yXs: '4 500', psv: 'Svar: 4 500 kr' },
    el: { x1: '2', y1: '1 800', x2: '6', y2: '4 600', dy: '2 800', dx: '4', ks: '700', kx1: '1 400', ms: '400', Xs: '9', kX: '6 300', yXs: '6 700', psv: 'Svar: 6 700 kr' },
    fordon: { x1: '8', y1: '400', x2: '20', y2: '700', dy: '300', dx: '12', ks: '25', kx1: '200', ms: '200', Xs: '30', kX: '750', yXs: '950', psv: 'Svar: 950 kr' },
    frisor: { x1: '50', y1: '3 500', x2: '150', y2: '7 500', dy: '4 000', dx: '100', ks: '40', kx1: '2 000', ms: '1 500', Xs: '200', kX: '8 000', yXs: '9 500', psv: 'Svar: 9 500 kr' },
    handel: { x1: '200', y1: '900', x2: '600', y2: '2 100', dy: '1 200', dx: '400', ks: '3', kx1: '600', ms: '300', Xs: '1 000', kX: '3 000', yXs: '3 300', psv: 'Svar: 3 300 kr' },
    hotell: { x1: '10', y1: '6 500', x2: '30', y2: '14 500', dy: '8 000', dx: '20', ks: '400', kx1: '4 000', ms: '2 500', Xs: '50', kX: '20 000', yXs: '22 500', psv: 'Svar: 22 500 kr' },
    industri: { x1: '40', y1: '140', x2: '100', y2: '320', dy: '180', dx: '60', ks: '3', kx1: '120', ms: '20', Xs: '200', kX: '600', yXs: '620', psv: 'Svar: 620 min' },
    natur: { x1: '4', y1: '2 400', x2: '10', y2: '5 100', dy: '2 700', dx: '6', ks: '450', kx1: '1 800', ms: '600', Xs: '12', kX: '5 400', yXs: '6 000', psv: 'Svar: 6 000 kr' },
    restaurang: { x1: '20', y1: '2 100', x2: '50', y2: '4 650', dy: '2 550', dx: '30', ks: '85', kx1: '1 700', ms: '400', Xs: '80', kX: '6 800', yXs: '7 200', psv: 'Svar: 7 200 kr' },
    vvs: { x1: '2', y1: '1 450', x2: '5', y2: '3 100', dy: '1 650', dx: '3', ks: '550', kx1: '1 100', ms: '350', Xs: '8', kX: '4 400', yXs: '4 750', psv: 'Svar: 4 750 kr' },
    vard: { x1: '10', y1: '1 300', x2: '25', y2: '2 950', dy: '1 650', dx: '15', ks: '110', kx1: '1 100', ms: '200', Xs: '40', kX: '4 400', yXs: '4 600', psv: 'Svar: 4 600 kr' }
  };
  /* ===== slut ma2a-2.3 ===== */
  /* ===== ma2a-2.4 ===== */
  /* Exempel 3: två alternativ, skärningspunkten med GeoGebra. */
  var SKARNING = {
    standard: { ka: '150', ma: '400', kb: '250', mb: '100', xs: '3', ys: '850', kax: '450', kbx: '750', psv: 'Svar: Vid 3 månader' },
    barn: { ka: '60', ma: '300', kb: '100', mb: '100', xs: '5', ys: '600', kax: '300', kbx: '500', psv: 'Svar: Vid 5 lektioner' },
    bygg: { ka: '300', ma: '1 200', kb: '450', mb: '600', xs: '4', ys: '2 400', kax: '1 200', kbx: '1 800', psv: 'Svar: Vid 4 dagar' },
    el: { ka: '500', ma: '600', kb: '600', mb: '300', xs: '3', ys: '2 100', kax: '1 500', kbx: '1 800', psv: 'Svar: Vid 3 timmar' },
    fordon: { ka: '20', ma: '300', kb: '40', mb: '100', xs: '10', ys: '500', kax: '200', kbx: '400', psv: 'Svar: Vid 10 mil' },
    frisor: { ka: '20', ma: '3 000', kb: '40', mb: '1 000', xs: '100', ys: '5 000', kax: '2 000', kbx: '4 000', psv: 'Svar: Vid 100 kunder' },
    handel: { ka: '2', ma: '500', kb: '3', mb: '200', xs: '300', ys: '1 100', kax: '600', kbx: '900', psv: 'Svar: Vid 300 köp' },
    hotell: { ka: '300', ma: '4 000', kb: '400', mb: '2 000', xs: '20', ys: '10 000', kax: '6 000', kbx: '8 000', psv: 'Svar: Vid 20 deltagare' },
    industri: { ka: '2', ma: '60', kb: '4', mb: '20', xs: '20', ys: '100', kax: '40', kbx: '80', psv: 'Svar: Vid 20 detaljer' },
    natur: { ka: '400', ma: '1 000', kb: '600', mb: '400', xs: '3', ys: '2 200', kax: '1 200', kbx: '1 800', psv: 'Svar: Vid 3 timmar' },
    restaurang: { ka: '80', ma: '800', kb: '100', mb: '200', xs: '30', ys: '3 200', kax: '2 400', kbx: '3 000', psv: 'Svar: Vid 30 portioner' },
    vvs: { ka: '550', ma: '500', kb: '650', mb: '200', xs: '3', ys: '2 150', kax: '1 650', kbx: '1 950', psv: 'Svar: Vid 3 timmar' },
    vard: { ka: '15', ma: '100', kb: '20', mb: '40', xs: '12', ys: '280', kax: '180', kbx: '240', psv: 'Svar: Vid 12 km' }
  };
  /* ===== slut ma2a-2.4 ===== */
  /* ===== ma2a-2.7 ===== */
  /* Exempel 1: två sorter, antal och värde. */
  var TVASORTER = {
    standard: { N: '40', T: '7 600', px: '250', py: '150', dd: '100', pyN: '6 000', rest: '1 600', xs: '16', ys: '24', xn: 'vuxenbiljetter', yn: 'ungdomsbiljetter' },
    barn: { N: '25', T: '2 440', px: '120', py: '80', dd: '40', pyN: '2 000', rest: '440', xs: '11', ys: '14', xn: 'pussel', yn: 'bilderböcker' },
    bygg: { N: '50', T: '2 250', px: '60', py: '35', dd: '25', pyN: '1 750', rest: '500', xs: '20', ys: '30', xn: 'plankor', yn: 'reglar' },
    el: { N: '30', T: '4 300', px: '250', py: '90', dd: '160', pyN: '2 700', rest: '1 600', xs: '10', ys: '20', xn: 'dimrar', yn: 'LED-lampor' },
    fordon: { N: '32', T: '4 200', px: '150', py: '100', dd: '50', pyN: '3 200', rest: '1 000', xs: '20', ys: '12', xn: 'oljefilter', yn: 'luftfilter' },
    frisor: { N: '36', T: '12 200', px: '450', py: '200', dd: '250', pyN: '7 200', rest: '5 000', xs: '20', ys: '16', xn: 'klippningar', yn: 'skäggtrimningar' },
    handel: { N: '45', T: '9 450', px: '300', py: '150', dd: '150', pyN: '6 750', rest: '2 700', xs: '18', ys: '27', xn: 'tröjor', yn: 't-shirts' },
    hotell: { N: '40', T: '10 700', px: '350', py: '200', dd: '150', pyN: '8 000', rest: '2 700', xs: '18', ys: '22', xn: 'båtturer', yn: 'stadsvandringar' },
    industri: { N: '60', T: '180', px: '4', py: '2', dd: '2', pyN: '120', rest: '60', xs: '30', ys: '30', xn: 'stora lådor', yn: 'små lådor' },
    natur: { N: '40', T: '8 940', px: '350', py: '120', dd: '230', pyN: '4 800', rest: '4 140', xs: '18', ys: '22', xn: 'äppelträd', yn: 'bärbuskar' },
    restaurang: { N: '80', T: '7 800', px: '115', py: '65', dd: '50', pyN: '5 200', rest: '2 600', xs: '52', ys: '28', xn: 'luncher', yn: 'barnportioner' },
    vvs: { N: '30', T: '12 900', px: '1 200', py: '150', dd: '1 050', pyN: '4 500', rest: '8 400', xs: '8', ys: '22', xn: 'blandare', yn: 'packningssatser' },
    vard: { N: '40', T: '2 600', px: '80', py: '50', dd: '30', pyN: '2 000', rest: '600', xs: '20', ys: '20', xn: 'kartonger handskar', yn: 'kartonger munskydd' }
  };
  /* ===== slut ma2a-2.7 ===== */
  /* ===== ma2a-2.8 ===== */
  /* Exempel 1: kostnad, intäkt, nollpunkt och vinst. */
  var NOLLPUNKT = {
    standard: { F: '2 400', r: '30', p: '90', X: '60', dd: '60', x0: '40', pX: '5 400', rX: '1 800', K: '4 200', V: '1 200', enh: 'skal' },
    barn: { F: '3 000', r: '15', p: '40', X: '150', dd: '25', x0: '120', pX: '6 000', rX: '2 250', K: '5 250', V: '750', enh: 'barn' },
    bygg: { F: '6 000', r: '80', p: '230', X: '55', dd: '150', x0: '40', pX: '12 650', rX: '4 400', K: '10 400', V: '2 250', enh: 'holkar' },
    el: { F: '12 000', r: '300', p: '900', X: '30', dd: '600', x0: '20', pX: '27 000', rX: '9 000', K: '21 000', V: '6 000', enh: 'jobb' },
    fordon: { F: '18 000', r: '25', p: '175', X: '150', dd: '150', x0: '120', pX: '26 250', rX: '3 750', K: '21 750', V: '4 500', enh: 'tvättar' },
    frisor: { F: '36 000', r: '50', p: '450', X: '110', dd: '400', x0: '90', pX: '49 500', rX: '5 500', K: '41 500', V: '8 000', enh: 'kunder' },
    handel: { F: '24 000', r: '20', p: '50', X: '1 000', dd: '30', x0: '800', pX: '50 000', rX: '20 000', K: '44 000', V: '6 000', enh: 'glassar' },
    hotell: { F: '45 000', r: '150', p: '450', X: '200', dd: '300', x0: '150', pX: '90 000', rX: '30 000', K: '75 000', V: '15 000', enh: 'gästnätter' },
    industri: { F: '120 000', r: '40', p: '100', X: '2 500', dd: '60', x0: '2 000', pX: '250 000', rX: '100 000', K: '220 000', V: '30 000', enh: 'detaljer' },
    natur: { F: '3 000', r: '15', p: '45', X: '140', dd: '30', x0: '100', pX: '6 300', rX: '2 100', K: '5 100', V: '1 200', enh: 'kartonger' },
    restaurang: { F: '60 000', r: '40', p: '115', X: '1 000', dd: '75', x0: '800', pX: '115 000', rX: '40 000', K: '100 000', V: '15 000', enh: 'luncher' },
    vvs: { F: '30 000', r: '600', p: '1 600', X: '40', dd: '1 000', x0: '30', pX: '64 000', rX: '24 000', K: '54 000', V: '10 000', enh: 'jobb' },
    vard: { F: '15 000', r: '40', p: '340', X: '70', dd: '300', x0: '50', pX: '23 800', rX: '2 800', K: '17 800', V: '6 000', enh: 'behandlingar' }
  };
  /* ===== slut ma2a-2.8 ===== */
  /* ===== ma2a-3.1 ===== */
  /* Exempel 3: definitions- och värdemängd i ett sammanhang. */
  var DEFMANGD = {
    standard: { fn: 'K', v: 't', F: '200', op: '+', ar: '50', X: '4', rX: '200', Y: '400', max: '6', rmax: '300', Ymax: '500', lo: '200', hi: '500', okar: 1, ts: '4 timmar kostar 400 kr.', tb1: 'Tiden kan inte vara negativ', tb2: 'och är högst 6 timmar.' },
    barn: { fn: 'K', v: 't', F: '400', op: '+', ar: '100', X: '3', rX: '300', Y: '700', max: '5', rmax: '500', Ymax: '900', lo: '400', hi: '900', okar: 1, ts: '3 timmar kostar 700 kr.', tb1: 'Tiden kan inte vara negativ', tb2: 'och är högst 5 timmar.' },
    bygg: { fn: 'K', v: 't', F: '600', op: '+', ar: '350', X: '6', rX: '2 100', Y: '2 700', max: '8', rmax: '2 800', Ymax: '3 400', lo: '600', hi: '3 400', okar: 1, ts: '6 timmar kostar 2 700 kr.', tb1: 'Tiden kan inte vara negativ', tb2: 'och är högst 8 timmar.' },
    el: { fn: 'E', v: 't', F: '20', op: '+', ar: '7', X: '4', rX: '28', Y: '48', max: '6', rmax: '42', Ymax: '62', lo: '20', hi: '62', okar: 1, ts: 'Efter 4 timmar finns 48 kWh.', tb1: 'Tiden kan inte vara negativ', tb2: 'och är högst 6 timmar.' },
    fordon: { fn: 'K', v: 's', F: '900', op: '+', ar: '12', X: '150', rX: '1 800', Y: '2 700', max: '300', rmax: '3 600', Ymax: '4 500', lo: '900', hi: '4 500', okar: 1, ts: '150 km kostar 2 700 kr.', tb1: 'Sträckan kan inte vara negativ', tb2: 'och är högst 300 km.' },
    frisor: { fn: 'K', v: 't', F: '150', op: '+', ar: '90', X: '5', rX: '450', Y: '600', max: '8', rmax: '720', Ymax: '870', lo: '150', hi: '870', okar: 1, ts: '5 timmar kostar 600 kr.', tb1: 'Tiden kan inte vara negativ', tb2: 'och är högst 8 timmar.' },
    handel: { fn: 'K', v: 'd', F: '300', op: '+', ar: '40', X: '14', rX: '560', Y: '860', max: '30', rmax: '1 200', Ymax: '1 500', lo: '300', hi: '1 500', okar: 1, ts: '14 dagar kostar 860 kr.', tb1: 'Antalet dagar kan inte vara', tb2: 'negativt och är högst 30.' },
    hotell: { fn: 'K', v: 't', F: '800', op: '+', ar: '250', X: '4', rX: '1 000', Y: '1 800', max: '9', rmax: '2 250', Ymax: '3 050', lo: '800', hi: '3 050', okar: 1, ts: '4 timmar kostar 1 800 kr.', tb1: 'Tiden kan inte vara negativ', tb2: 'och är högst 9 timmar.' },
    industri: { fn: 'V', v: 't', F: '10', op: '+', ar: '4', X: '6', rX: '24', Y: '34', max: '10', rmax: '40', Ymax: '50', lo: '10', hi: '50', okar: 1, ts: 'Efter 6 minuter: 34 liter.', tb1: 'Tiden kan inte vara negativ', tb2: 'och är högst 10 minuter.' },
    natur: { fn: 'V', v: 't', F: '200', op: '+', ar: '25', X: '8', rX: '200', Y: '400', max: '12', rmax: '300', Ymax: '500', lo: '200', hi: '500', okar: 1, ts: 'Efter 8 minuter: 400 liter.', tb1: 'Tiden kan inte vara negativ', tb2: 'och är högst 12 minuter.' },
    restaurang: { fn: 'T', v: 't', F: '20', op: '+', ar: '15', X: '10', rX: '150', Y: '170', max: '14', rmax: '210', Ymax: '230', lo: '20', hi: '230', okar: 1, ts: 'Efter 10 minuter: 170 °C.', tb1: 'Tiden kan inte vara negativ', tb2: 'och är högst 14 minuter.' },
    vvs: { fn: 'K', v: 't', F: '400', op: '+', ar: '150', X: '5', rX: '750', Y: '1 150', max: '8', rmax: '1 200', Ymax: '1 600', lo: '400', hi: '1 600', okar: 1, ts: '5 timmar kostar 1 150 kr.', tb1: 'Tiden kan inte vara negativ', tb2: 'och är högst 8 timmar.' },
    vard: { fn: 'V', v: 't', F: '500', op: '-', ar: '125', X: '2', rX: '250', Y: '250', max: '4', rmax: '500', Ymax: '0', lo: '0', hi: '500', okar: 0, ts: 'Efter 2 timmar: 250 ml kvar.', tb1: 'Tiden kan inte vara negativ', tb2: 'och påsen är tom efter 4 h.' }
  };
  /* ===== slut ma2a-3.1 ===== */
  /* ===== ma2a-3.3 ===== */
  /* Exempel 1: största arean mot en vägg. */
  var MAXHAGE = {
    standard: { L: '24', h: '12', q: '6', A: '72', kort: 'vägg' },
    barn: { L: '32', h: '16', q: '8', A: '128', kort: 'vägg' },
    bygg: { L: '60', h: '30', q: '15', A: '450', kort: 'vägg' },
    el: { L: '20', h: '10', q: '5', A: '50', kort: 'vägg' },
    fordon: { L: '80', h: '40', q: '20', A: '800', kort: 'vägg' },
    frisor: { L: '16', h: '8', q: '4', A: '32', kort: 'vägg' },
    handel: { L: '28', h: '14', q: '7', A: '98', kort: 'fasad' },
    hotell: { L: '36', h: '18', q: '9', A: '162', kort: 'fasad' },
    industri: { L: '100', h: '50', q: '25', A: '1 250', kort: 'vägg' },
    natur: { L: '120', h: '60', q: '30', A: '1 800', kort: 'vägg' },
    restaurang: { L: '44', h: '22', q: '11', A: '242', kort: 'vägg' },
    vvs: { L: '40', h: '20', q: '10', A: '200', kort: 'grund' },
    vard: { L: '48', h: '24', q: '12', A: '288', kort: 'vägg' }
  };
  /* ===== slut ma2a-3.3 ===== */
  /* ===== ma2a-3.4 ===== */
  /* Exempel 2: vinsten och priset med GeoGebra. */
  var GGBVINST = {
    standard: { V: '-2x^2+180x-2 550', p: '45', M: '1 500', x1: '17,6', x2: '72,4', k1: '18', k2: '72', per: 'per dag' },
    barn: { V: '-x^2+300x-16 500', p: '150', M: '6 000', x1: '72,5', x2: '227,5', k1: '73', k2: '227', per: 'per dag' },
    bygg: { V: '-3x^2+2 400x-390 000', p: '400', M: '90 000', x1: '226,8', x2: '573,2', k1: '227', k2: '573', per: 'per månad' },
    el: { V: '-x^2+1 200x-260 000', p: '600', M: '100 000', x1: '283,8', x2: '916,2', k1: '284', k2: '916', per: 'per månad' },
    fordon: { V: '-2x^2+1 600x-270 000', p: '400', M: '50 000', x1: '241,9', x2: '558,1', k1: '242', k2: '558', per: 'per vecka' },
    frisor: { V: '-x^2+700x-77 500', p: '350', M: '45 000', x1: '137,9', x2: '562,1', k1: '138', k2: '562', per: 'per månad' },
    handel: { V: '-4x^2+1 200x-60 000', p: '150', M: '30 000', x1: '63,4', x2: '236,6', k1: '63', k2: '237', per: 'per månad' },
    hotell: { V: '-x^2+2 400x-1 020 000', p: '1 200', M: '420 000', x1: '551,9', x2: '1 848,1', k1: '552', k2: '1 848', per: 'per månad' },
    industri: { V: '-50x^2+4 000x-50 000', p: '40', M: '30 000', x1: '15,5', x2: '64,5', k1: '16', k2: '64', per: 'per vecka' },
    natur: { V: '-2x^2+1 200x-120 000', p: '300', M: '60 000', x1: '126,8', x2: '473,2', k1: '127', k2: '473', per: 'per månad' },
    restaurang: { V: '-10x^2+2 200x-101 000', p: '110', M: '20 000', x1: '65,3', x2: '154,7', k1: '65', k2: '155', per: 'per vecka' },
    vvs: { V: '-x^2+1 800x-610 000', p: '900', M: '200 000', x1: '452,8', x2: '1 347,2', k1: '453', k2: '1 347', per: 'per månad' },
    vard: { V: '-2x^2+2 000x-400 000', p: '500', M: '100 000', x1: '276,4', x2: '723,6', k1: '276', k2: '724', per: 'per månad' }
  };
  /* ===== slut ma2a-3.4 ===== */
  /* ===== ma2a-4.4 ===== */
  /* Exempel 3: potensekvation i en tillämpning. */
  var POTMODELL = {
    standard: { C: '', a: 3, Y: 'V', X: 's', v: '50', q: '50', r3: '3,68', rs: '3,7', enh: 'dm', neg: '' },
    barn: { C: '', a: 2, Y: 'A', X: 's', v: '6', q: '6', r3: '2,45', rs: '2,4', enh: 'm', neg: 'En sida kan inte vara negativ.' },
    bygg: { C: '', a: 3, Y: 'V', X: 's', v: '0,2', q: '0,2', r3: '0,585', rs: '0,58', enh: 'm', neg: '' },
    el: { C: '20', a: 2, Y: 'P', X: 'I', v: '300', q: '15', r3: '3,87', rs: '3,9', enh: 'A', neg: 'Vi söker strömmens storlek, som är positiv.' },
    fordon: { C: '0,005', a: 2, Y: 's', X: 'v', v: '40', q: '8 000', r3: '89,4', rs: '89', enh: 'km/h', neg: 'Farten är positiv.' },
    frisor: { C: '', a: 2, Y: 'A', X: 's', v: '4,5', q: '4,5', r3: '2,12', rs: '2,1', enh: 'm', neg: 'En sida kan inte vara negativ.' },
    handel: { C: '', a: 3, Y: 'V', X: 's', v: '30', q: '30', r3: '3,11', rs: '3,1', enh: 'dm', neg: '' },
    hotell: { C: '', a: 2, Y: 'A', X: 's', v: '40', q: '40', r3: '6,32', rs: '6,3', enh: 'm', neg: 'En sida kan inte vara negativ.' },
    industri: { C: '', a: 3, Y: 'V', X: 's', v: '2', q: '2', r3: '1,26', rs: '1,3', enh: 'm', neg: '' },
    natur: { C: '0,01', a: 3, Y: 'm', X: 'L', v: '800', q: '80 000', r3: '43,1', rs: '43', enh: 'cm', neg: '' },
    restaurang: { C: '', a: 3, Y: 'V', X: 's', v: '12', q: '12', r3: '2,29', rs: '2,3', enh: 'm', neg: '' },
    vvs: { C: '', a: 3, Y: 'V', X: 's', v: '1,5', q: '1,5', r3: '1,14', rs: '1,1', enh: 'm', neg: '' },
    vard: { C: '', a: 2, Y: 'A', X: 's', v: '12', q: '12', r3: '3,46', rs: '3,5', enh: 'm', neg: 'En sida kan inte vara negativ.' }
  };
  /* ===== slut ma2a-4.4 ===== */
  /* ===== ma2a-4.5 ===== */
  /* ===== ma2a-4.5 och 4.6 ===== */
  /* 4.5 Exempel 2: modell och värde efter n år. */
  var EXPMODELL = {
    standard: { C: '1 800 000', fakt: '1+0,04=1,04', a: '1,04', n: 6, raw: '2 277 574', ans: '2 280 000', enh: 'kr', okn: 'ökar', pr: '4' },
    barn: { C: '2 400', fakt: '1-0,02=0,98', a: '0,98', n: 5, raw: '2 169', ans: '2 170', enh: 'barn', okn: 'minskar', pr: '2' },
    bygg: { C: '950 000', fakt: '1-0,12=0,88', a: '0,88', n: 4, raw: '569 711', ans: '570 000', enh: 'kr', okn: 'minskar', pr: '12' },
    el: { C: '850', fakt: '1+0,18=1,18', a: '1,18', n: 5, raw: '1 945', ans: '1 940', enh: 'anläggningar', okn: 'ökar', pr: '18' },
    fordon: { C: '320 000', fakt: '1-0,15=0,85', a: '0,85', n: 3, raw: '196 520', ans: '197 000', enh: 'kr', okn: 'minskar', pr: '15' },
    frisor: { C: '450', fakt: '1+0,06=1,06', a: '1,06', n: 4, raw: '568', ans: '568', enh: 'kunder', okn: 'ökar', pr: '6' },
    handel: { C: '4,2', fakt: '1+0,05=1,05', a: '1,05', n: 3, raw: '4,862', ans: '4,86', enh: 'miljoner kr', okn: 'ökar', pr: '5' },
    hotell: { C: '12 000', fakt: '1+0,08=1,08', a: '1,08', n: 5, raw: '17 632', ans: '17 600', enh: 'övernattningar', okn: 'ökar', pr: '8' },
    industri: { C: '2 400 000', fakt: '1-0,1=0,9', a: '0,9', n: 5, raw: '1 417 176', ans: '1 420 000', enh: 'kr', okn: 'minskar', pr: '10' },
    natur: { C: '6 000', fakt: '1-0,07=0,93', a: '0,93', n: 6, raw: '3 882', ans: '3 880', enh: 'abborrar', okn: 'minskar', pr: '7' },
    restaurang: { C: '115', fakt: '1+0,03=1,03', a: '1,03', n: 5, raw: '133', ans: '133', enh: 'kr', okn: 'ökar', pr: '3' },
    vvs: { C: '8 500', fakt: '1+0,035=1,035', a: '1,035', n: 6, raw: '10 449', ans: '10 400', enh: 'kr', okn: 'ökar', pr: '3,5' },
    vard: { C: '3 200', fakt: '1+0,04=1,04', a: '1,04', n: 8, raw: '4 379', ans: '4 380', enh: 'personer', okn: 'ökar', pr: '4' }
  };
  /* 4.6 Exempel 3: när nås gränsen? */
  var EXPGGB = {
    standard: { C: '1 800 000', a: '1,04', G: '2 500 000', x2: '8,38', x1: '8,4', fakt: '1+0,04=1,04' },
    barn: { C: '2 400', a: '0,98', G: '2 000', x2: '9,02', x1: '9,0', fakt: '1-0,02=0,98' },
    bygg: { C: '950 000', a: '0,88', G: '400 000', x2: '6,77', x1: '6,8', fakt: '1-0,12=0,88' },
    el: { C: '850', a: '1,18', G: '2 000', x2: '5,17', x1: '5,2', fakt: '1+0,18=1,18' },
    fordon: { C: '320 000', a: '0,85', G: '150 000', x2: '4,66', x1: '4,7', fakt: '1-0,15=0,85' },
    frisor: { C: '450', a: '1,06', G: '600', x2: '4,94', x1: '4,9', fakt: '1+0,06=1,06' },
    handel: { C: '4,2', a: '1,05', G: '6', x2: '7,31', x1: '7,3', fakt: '1+0,05=1,05' },
    hotell: { C: '12 000', a: '1,08', G: '20 000', x2: '6,64', x1: '6,6', fakt: '1+0,08=1,08' },
    industri: { C: '2 400 000', a: '0,9', G: '1 000 000', x2: '8,31', x1: '8,3', fakt: '1-0,1=0,9' },
    natur: { C: '6 000', a: '0,93', G: '3 000', x2: '9,55', x1: '9,6', fakt: '1-0,07=0,93' },
    restaurang: { C: '115', a: '1,03', G: '150', x2: '8,99', x1: '9,0', fakt: '1+0,03=1,03' },
    vvs: { C: '8 500', a: '1,035', G: '10 000', x2: '4,72', x1: '4,7', fakt: '1+0,035=1,035' },
    vard: { C: '3 200', a: '1,04', G: '5 000', x2: '11,38', x1: '11,4', fakt: '1+0,04=1,04' }
  };
  /* ===== slut ma2a-4.5 ===== */
  /* ===== ma2a-5.1 ===== */
  /* Exempel 2: medelvärde eller median? */
  var LAGEVARIANT = {
    standard: { sum: '267 000', m: '38 143', med: '29 000', max: '95 000', enh: 'kr', ung: '≈', cirka: 'Cirka ' },
    barn: { sum: '1 970', m: '281', med: '180', max: '950', enh: 'kr', ung: '≈', cirka: 'Cirka ' },
    bygg: { sum: '134', m: '19,1', med: '15', max: '45', enh: 'dagar', ung: '≈', cirka: 'Cirka ' },
    el: { sum: '2 370', m: '339', med: '250', max: '900', enh: 'kWh', ung: '≈', cirka: 'Cirka ' },
    fordon: { sum: '33 500', m: '4 786', med: '2 600', max: '18 500', enh: 'kr', ung: '≈', cirka: 'Cirka ' },
    frisor: { sum: '4 200', m: '600', med: '450', max: '1 500', enh: 'kr', ung: '=', cirka: '' },
    handel: { sum: '155', m: '22,1', med: '15', max: '64', enh: 'tröjor', ung: '≈', cirka: 'Cirka ' },
    hotell: { sum: '11 750', m: '1 679', med: '1 200', max: '4 900', enh: 'kr', ung: '≈', cirka: 'Cirka ' },
    industri: { sum: '385', m: '55', med: '25', max: '240', enh: 'min', ung: '=', cirka: '' },
    natur: { sum: '252', m: '36', med: '24', max: '110', enh: 'fåglar', ung: '=', cirka: '' },
    restaurang: { sum: '433', m: '61,9', med: '50', max: '140', enh: 'gäster', ung: '≈', cirka: 'Cirka ' },
    vvs: { sum: '3 360', m: '480', med: '340', max: '1 400', enh: 'liter', ung: '=', cirka: '' },
    vard: { sum: '465', m: '66,4', med: '40', max: '240', enh: 'min', ung: '≈', cirka: 'Cirka ' }
  };
  /* ===== slut ma2a-5.1 ===== */
  /* ===== ma2a-5.3 ===== */
  /* ===== ma2a-5.3–5.4 ===== */
  /* 5.3 Exempel 2: vem är jämnast? */
  var STDVARIANT = {
    standard: { m: '14,83', mu: '≈', s: '0,65', jv: '1,1', enh: 's', cmp: '<', svar: 'I den första klassen' },
    barn: { m: '11,25', mu: '=', s: '0,75', jv: '0,5', enh: 'h', cmp: '>', svar: 'På den andra avdelningen' },
    bygg: { m: '2 400,0', mu: '=', s: '2,8', jv: '1,2', enh: 'mm', cmp: '>', svar: 'Kapsågens reglar' },
    el: { m: '231,0', mu: '=', s: '2,1', jv: '3,5', enh: 'V', cmp: '<', svar: 'I det första huset' },
    fordon: { m: '7,10', mu: '=', s: '0,39', jv: '0,9', enh: 'l/100 km', cmp: '<', svar: 'Den första föraren' },
    frisor: { m: '30,6', mu: '≈', s: '2,5', jv: '4,2', enh: 'min', cmp: '<', svar: 'Den första frisören' },
    handel: { m: '43,0', mu: '=', s: '4,7', jv: '8,5', enh: 'kunder', cmp: '<', svar: 'I den första butiken' },
    hotell: { m: '25,6', mu: '≈', s: '2,5', jv: '4,5', enh: 'min', cmp: '<', svar: 'Den första städaren' },
    industri: { m: '25,000', mu: '=', s: '0,019', jv: '0,04', enh: 'mm', cmp: '<', svar: 'Den första svarven' },
    natur: { m: '59,5', mu: '=', s: '2,7', jv: '1,5', enh: 'g', cmp: '>', svar: 'På den andra gården' },
    restaurang: { m: '251,5', mu: '=', s: '6,7', jv: '3,5', enh: 'g', cmp: '>', svar: 'Den andra kocken' },
    vvs: { m: '9,88', mu: '≈', s: '0,67', jv: '0,3', enh: 'l/min', cmp: '>', svar: 'I det andra huset' },
    vard: { m: '69,4', mu: '≈', s: '6,4', jv: '12', enh: 'slag/min', cmp: '<', svar: 'På den första avdelningen' }
  };
  /* 5.4 Exempel 1: procentsatserna */
  var NORMVARIANT = {
    standard: { v: '154|160|166|172|178', s: '6', enh: 'cm', N: '400', c: '63,6', ung: '≈64', cr: '64', cirka: 'Cirka ', sak: 'kvinnor' },
    barn: { v: '2 500|3 000|3 500|4 000|4 500', s: '500', enh: 'g', N: '600', c: '95,4', ung: '≈95', cr: '95', cirka: 'Cirka ', sak: 'nyfödda barn' },
    bygg: { v: '2 992|2 996|3 000|3 004|3 008', s: '4', enh: 'mm', N: '500', c: '79,5', ung: '≈80', cr: '80', cirka: 'Cirka ', sak: 'reglar' },
    el: { v: '21 000|23 000|25 000|27 000|29 000', s: '2 000', enh: 'h', N: '800', c: '127,2', ung: '≈127', cr: '127', cirka: 'Cirka ', sak: 'lampor' },
    fordon: { v: '35 000|40 000|45 000|50 000|55 000', s: '5 000', enh: 'km', N: '400', c: '63,6', ung: '≈64', cr: '64', cirka: 'Cirka ', sak: 'däck' },
    frisor: { v: '70|80|90|100|110', s: '10', enh: 'min', N: '200', c: '31,8', ung: '≈32', cr: '32', cirka: 'Cirka ', sak: 'färgningar' },
    handel: { v: '18 000|21 000|24 000|27 000|30 000', s: '3 000', enh: 'kr', N: '300', c: '47,7', ung: '≈48', cr: '48', cirka: 'Cirka ', sak: 'dagar' },
    hotell: { v: '140|160|180|200|220', s: '20', enh: 'gäster', N: '300', c: '47,7', ung: '≈48', cr: '48', cirka: 'Cirka ', sak: 'dagar' },
    industri: { v: '490|495|500|505|510', s: '5', enh: 'g', N: '1 000', c: '159', ung: '', cr: '159', cirka: '', sak: 'påsar' },
    natur: { v: '1 000|1 200|1 400|1 600|1 800', s: '200', enh: 'g', N: '500', c: '79,5', ung: '≈80', cr: '80', cirka: 'Cirka ', sak: 'smågrisar' },
    restaurang: { v: '138|144|150|156|162', s: '6', enh: 'g', N: '500', c: '79,5', ung: '≈80', cr: '80', cirka: 'Cirka ', sak: 'hamburgare' },
    vvs: { v: '54|56|58|60|62', s: '2', enh: '°C', N: '400', c: '63,6', ung: '≈64', cr: '64', cirka: 'Cirka ', sak: 'mätningar' },
    vard: { v: '100|110|120|130|140', s: '10', enh: 'mmHg', N: '600', c: '95,4', ung: '≈95', cr: '95', cirka: 'Cirka ', sak: 'personer' }
  };
  /* ===== slut ma2a-5.3 ===== */
  /* ===== ma2a-5.5 ===== */
  /* ===== ma2a-5.5 och 6.1 ===== */
  /* 5.5 Exempel 2: rubriken med procent */
  var PROCENTVARIANT = {
    standard: { f: '2', e: '4', n: '500', kv: '2', ok: '1', p: '100', a1: '0,004', a2: '0,008', p1: '0,4', p2: '0,8', pd: '0,4' },
    barn: { f: '4', e: '6', n: '800', kv: '1,5', ok: '0,5', p: '50', a1: '0,005', a2: '0,0075', p1: '0,5', p2: '0,75', pd: '0,25' },
    bygg: { f: '2', e: '3', n: '400', kv: '1,5', ok: '0,5', p: '50', a1: '0,005', a2: '0,0075', p1: '0,5', p2: '0,75', pd: '0,25' },
    el: { f: '4', e: '5', n: '1 000', kv: '1,25', ok: '0,25', p: '25', a1: '0,004', a2: '0,005', p1: '0,4', p2: '0,5', pd: '0,1' },
    fordon: { f: '5', e: '8', n: '500', kv: '1,6', ok: '0,6', p: '60', a1: '0,01', a2: '0,016', p1: '1', p2: '1,6', pd: '0,6' },
    frisor: { f: '1', e: '2', n: '200', kv: '2', ok: '1', p: '100', a1: '0,005', a2: '0,01', p1: '0,5', p2: '1', pd: '0,5' },
    handel: { f: '10', e: '15', n: '2 000', kv: '1,5', ok: '0,5', p: '50', a1: '0,005', a2: '0,0075', p1: '0,5', p2: '0,75', pd: '0,25' },
    hotell: { f: '5', e: '9', n: '1 000', kv: '1,8', ok: '0,8', p: '80', a1: '0,005', a2: '0,009', p1: '0,5', p2: '0,9', pd: '0,4' },
    industri: { f: '10', e: '14', n: '5 000', kv: '1,4', ok: '0,4', p: '40', a1: '0,002', a2: '0,0028', p1: '0,2', p2: '0,28', pd: '0,08' },
    natur: { f: '2', e: '3', n: '250', kv: '1,5', ok: '0,5', p: '50', a1: '0,008', a2: '0,012', p1: '0,8', p2: '1,2', pd: '0,4' },
    restaurang: { f: '2', e: '6', n: '4 000', kv: '3', ok: '2', p: '200', a1: '0,0005', a2: '0,0015', p1: '0,05', p2: '0,15', pd: '0,1' },
    vvs: { f: '4', e: '7', n: '1 000', kv: '1,75', ok: '0,75', p: '75', a1: '0,004', a2: '0,007', p1: '0,4', p2: '0,7', pd: '0,3' },
    vard: { f: '3', e: '6', n: '500', kv: '2', ok: '1', p: '100', a1: '0,006', a2: '0,012', p1: '0,6', p2: '1,2', pd: '0,6' }
  };
  /* 6.1 Exempel 2: är hörnet rätt? */
  var HORNVARIANT = {
    standard: { a: '4', b: '3', a2: '16', b2: '9', s: '25', m: '5,1', m2: '26,01', r: '5', enh: 'm' },
    barn: { a: '2,4', b: '1,8', a2: '5,76', b2: '3,24', s: '9', m: '3,1', m2: '9,61', r: '3', enh: 'm' },
    bygg: { a: '8', b: '6', a2: '64', b2: '36', s: '100', m: '10,1', m2: '102,01', r: '10', enh: 'm' },
    el: { a: '80', b: '60', a2: '6 400', b2: '3 600', s: '10 000', m: '103', m2: '10 609', r: '100', enh: 'cm' },
    fordon: { a: '3,6', b: '1,5', a2: '12,96', b2: '2,25', s: '15,21', m: '4', m2: '16', r: '3,9', enh: 'm' },
    frisor: { a: '160', b: '120', a2: '25 600', b2: '14 400', s: '40 000', m: '203', m2: '41 209', r: '200', enh: 'cm' },
    handel: { a: '2,4', b: '1', a2: '5,76', b2: '1', s: '6,76', m: '2,7', m2: '7,29', r: '2,6', enh: 'm' },
    hotell: { a: '6', b: '4,5', a2: '36', b2: '20,25', s: '56,25', m: '7,6', m2: '57,76', r: '7,5', enh: 'm' },
    industri: { a: '150', b: '80', a2: '22 500', b2: '6 400', s: '28 900', m: '172', m2: '29 584', r: '170', enh: 'cm' },
    natur: { a: '12', b: '5', a2: '144', b2: '25', s: '169', m: '13,1', m2: '171,61', r: '13', enh: 'm' },
    restaurang: { a: '210', b: '72', a2: '44 100', b2: '5 184', s: '49 284', m: '224', m2: '50 176', r: '222', enh: 'cm' },
    vvs: { a: '120', b: '64', a2: '14 400', b2: '4 096', s: '18 496', m: '139', m2: '19 321', r: '136', enh: 'cm' },
    vard: { a: '2', b: '1,5', a2: '4', b2: '2,25', s: '6,25', m: '2,6', m2: '6,76', r: '2,5', enh: 'm' }
  };
  /* ===== slut ma2a-5.5 ===== */
  /* ===== ma2a-6.2 ===== */
  /* 6.2 Exempel 2: avstånd och mittpunkt på en ritning */
  var RITNING = {
    standard: { x1: '2', y1: '1', x2: '9', y2: '6', dx: '7', dy: '5', s: '74', d: '8,6', mx: '5,5', my: '3,5', m: '(5,5; 3,5)', enh: 'm' },
    barn: { x1: '1', y1: '2', x2: '7', y2: '6', dx: '6', dy: '4', s: '52', d: '7,2', mx: '4', my: '4', m: '(4, 4)', enh: 'm' },
    bygg: { x1: '2', y1: '3', x2: '10', y2: '8', dx: '8', dy: '5', s: '89', d: '9,4', mx: '6', my: '5,5', m: '(6; 5,5)', enh: 'm' },
    el: { x1: '1', y1: '1', x2: '8', y2: '5', dx: '7', dy: '4', s: '65', d: '8,1', mx: '4,5', my: '3', m: '(4,5; 3)', enh: 'm' },
    fordon: { x1: '3', y1: '2', x2: '12', y2: '6', dx: '9', dy: '4', s: '97', d: '9,8', mx: '7,5', my: '4', m: '(7,5; 4)', enh: 'km' },
    frisor: { x1: '1', y1: '2', x2: '6', y2: '5', dx: '5', dy: '3', s: '34', d: '5,8', mx: '3,5', my: '3,5', m: '(3,5; 3,5)', enh: 'm' },
    handel: { x1: '2', y1: '1', x2: '8', y2: '4', dx: '6', dy: '3', s: '45', d: '6,7', mx: '5', my: '2,5', m: '(5; 2,5)', enh: 'm' },
    hotell: { x1: '2', y1: '2', x2: '11', y2: '7', dx: '9', dy: '5', s: '106', d: '10,3', mx: '6,5', my: '4,5', m: '(6,5; 4,5)', enh: 'm' },
    industri: { x1: '3', y1: '2', x2: '9', y2: '7', dx: '6', dy: '5', s: '61', d: '7,8', mx: '6', my: '4,5', m: '(6; 4,5)', enh: 'cm' },
    natur: { x1: '10', y1: '20', x2: '70', y2: '60', dx: '60', dy: '40', s: '5 200', d: '72,1', mx: '40', my: '40', m: '(40, 40)', enh: 'm' },
    restaurang: { x1: '1', y1: '2', x2: '7', y2: '4', dx: '6', dy: '2', s: '40', d: '6,3', mx: '4', my: '3', m: '(4, 3)', enh: 'm' },
    vvs: { x1: '2', y1: '1', x2: '7', y2: '8', dx: '5', dy: '7', s: '74', d: '8,6', mx: '4,5', my: '4,5', m: '(4,5; 4,5)', enh: 'm' },
    vard: { x1: '2', y1: '3', x2: '12', y2: '8', dx: '10', dy: '5', s: '125', d: '11,2', mx: '7', my: '5,5', m: '(7; 5,5)', enh: 'm' }
  };
  /* ===== slut ma2a-6.2 ===== */
  /* ===== ma2a-6.3 ===== */
  /* 6.3 Exempel 2: cylinderns diameter */
  var CYLINDER = {
    standard: { V: '200', h: '9', r2: '7,073...', r: '2,659...', D: '5,3', enh: 'dm' },
    barn: { V: '0,8', h: '0,3', r2: '0,8488...', r: '0,9213...', D: '1,8', enh: 'm' },
    bygg: { V: '0,15', h: '2,4', r2: '0,01989...', r: '0,1410...', D: '0,28', enh: 'm' },
    el: { V: '0,2', h: '0,9', r2: '0,07073...', r: '0,2659...', D: '0,53', enh: 'm' },
    fordon: { V: '300', h: '12', r2: '7,957...', r: '2,820...', D: '5,6', enh: 'dm' },
    frisor: { V: '500', h: '18', r2: '8,841...', r: '2,973...', D: '5,9', enh: 'cm' },
    handel: { V: '400', h: '11', r2: '11,57...', r: '3,402...', D: '6,8', enh: 'cm' },
    hotell: { V: '1,5', h: '0,9', r2: '0,5305...', r: '0,7283...', D: '1,5', enh: 'm' },
    industri: { V: '6', h: '2,5', r2: '0,7639...', r: '0,8740...', D: '1,7', enh: 'm' },
    natur: { V: '0,6', h: '0,5', r2: '0,3819...', r: '0,6180...', D: '1,2', enh: 'm' },
    restaurang: { V: '10 000', h: '20', r2: '159,1...', r: '12,61...', D: '25', enh: 'cm' },
    vvs: { V: '300', h: '15', r2: '6,366...', r: '2,523...', D: '5,0', enh: 'dm' },
    vard: { V: '20', h: '7', r2: '0,9094...', r: '0,9536...', D: '1,9', enh: 'cm' }
  };
  /* ===== slut ma2a-6.3 ===== */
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

  /* ================= Kapitel 2: räta linjer ================= */

  /* Koordinatsystem på papperets rutnät. Storheten x står ovanför x-axeln
   * och enheten under; storheten y till höger om y-axeln och enheten till
   * vänster (diagramregeln). o: mkAxes-inställningar + xt/yt (talen som
   * skrivs ut) och xu/yu (enheter). */
  function k2axlar(T, F, o) {
    var A = V.mkAxes(T, F, o);
    A.rita = function () {
      var i0 = T.acts.length;
      A.axes();
      /* mkAxes skriver x under pilspetsen: flytta upp den ovanför axeln */
      var xg = A.X(o.xmax);
      for (var i = i0; i < T.acts.length; i++) {
        var a = T.acts[i];
        if (a.kind !== 'stroke' || a.ax) continue;
        if (a.pts.every(function (p) { return p[1] > A.oy + 8 && p[0] > xg; }))
          a.pts = a.pts.map(function (p) { return [p[0], p[1] - 36]; });
      }
      A.ticks(o.xs, o.ys, o.xt, o.yt);
      var x1 = A.X(o.xmax) + 0.85 * A.u, y0 = A.Y(o.ymax) - 0.85 * A.u;
      if (o.xu) T.str(o.xu, x1 + 8, A.oy + 30, null, 0.45);
      if (o.yu) T.str(o.yu, A.ox - 12 - T.adv(o.yu, 0.45), y0 + 2, null, 0.45);
    };
    return A;
  }
  function k2steg(a, b, s) { var v = [], i; for (i = a; i <= b + 1e-9; i += s) v.push(Math.round(i * 1e6) / 1e6); return v; }
  function k2svarRader(T, rader, x, y, F) {
    var xe;
    rader.forEach(function (r, i) { if (i) y += 2.0 * F; xe = T.str(r, x, y); });
    T.underline(xe, y);
    T.stepEnd();
    return y;
  }

  /* Riktningskoefficient ur två punkter (REGEL INSÄTTNING I FORMELN FÖR k):
   * punkterna på en rad med x_1, y_1, x_2, y_2 i blått under, formeln, och
   * insättningen värde för värde: pennan ringar in koordinaten och skriver
   * den. Negativa värden inom parentes. p = { x1, y1, x2, y2, dy, dx, ks }.
   * Returnerar y för sista raden (= dy/dx = k). */
  function kInsatt(T, F, padL, y, p, tanke) {
    var xx, cols = [];
    var par = function (v) { return v.charAt(0) === '-' ? '(' + v + ')' : v; };
    T.str('Punkterna', padL, y - 1.6 * F, null, 0.62);
    var yp = y;
    function koord(t) { var x0 = xx; xx = T.str(t, xx, yp); cols.push([x0, xx]); }
    xx = T.str('(', padL, yp); koord(p.x1); xx = T.str(', ', xx, yp); koord(p.y1);
    xx = T.str(')  och  (', xx, yp); koord(p.x2); xx = T.str(', ', xx, yp); koord(p.y2);
    T.str(')', xx, yp);
    T.stepEnd();
    ['x_1', 'y_1', 'x_2', 'y_2'].forEach(function (t, i) {
      var w = T.adv(t, 0.62), c = (cols[i][0] + cols[i][1]) / 2;
      T.str(t, c - w / 2, yp + 1.15 * F, V.BLUE, 0.62);
    });
    T.stepEnd();
    y += 5.4 * F;
    T.str('Riktningskoefficient', padL, y - 2.0 * F, null, 0.62);
    xx = T.str('k=', padL, y);
    var xk = T.fracH('y_2-y_1', 'x_2-x_1', xx, y);
    T.stepEnd();
    if (p.tanke) tanke(y, p.tanke, 1.05);
    xx = T.str('=', xk, y);
    var numS = p.y2 + '-' + par(p.y1), denS = p.x2 + '-' + par(p.x1);
    var ybar = y - 0.34 * F;
    var fw = Math.max(T.adv(numS), T.adv(denS)) + 0.3 * F;
    function sattIn(i, t, x, yb) {
      var st = T.ring(cols[i][0], cols[i][1], yp);
      T.pause(380);
      var xe2 = T.str(t, x, yb);
      T.pause(200);
      T.fade(st);
      T.pause(160);
      return xe2;
    }
    var xn = xx + (fw - T.adv(numS)) / 2, yn = ybar - 0.14 * F;
    xn = sattIn(3, p.y2 + '-', xn, yn);
    sattIn(1, par(p.y1), xn, yn);
    T.line([xx, ybar], [xx + fw, ybar]);
    T.pause(130);
    var xd = xx + (fw - T.adv(denS)) / 2, yd = ybar + 1.04 * F;
    xd = sattIn(2, p.x2 + '-', xd, yd);
    sattIn(0, par(p.x1), xd, yd);
    T.stepEnd();
    y += 3.8 * F;
    xx = T.str('=', padL, y);
    xx = T.fracH(p.dy, p.dx, xx, y);
    T.str('=' + p.ks, xx, y);
    T.stepEnd();
    return y;
  }

  /* ----- ma2a-2.1 Exempel 1: tabell → formel (13 varianter). Tabellen står
   * i uppgiften och ritas inte av. */
  window.HANDSKRIFT.registrera('ma2a-tabellformel', function (cfg, F) {
    var d = variant(LINTAB, cfg);
    var T = V.mathTools(F), acts = T.acts, padL = T.padL, y = 200;
    var tanke = V.mkTanke(T);
    tanke(20, [[['När x=0 är y=' + d.ms + '.']], [['Det är den fasta delen.']]], 0);
    T.str('a) m=' + d.ms, padL, y);
    T.stepEnd();
    tanke(y, [[['För varje steg i x ökar y']], [['lika mycket. Det är k.']]]);
    y += 2.6 * F;
    T.str('k=' + d.y1s + '-' + d.ms + '=' + d.ks, padL, y);
    T.stepEnd();
    y += 2.6 * F;
    T.str('y=' + d.ks + 'x+' + d.ms, padL, y);
    T.stepEnd();
    y += 2.6 * F;
    svar(T, 'Svar: y=' + d.ks + 'x+' + d.ms, padL, y);
    y += 4.0 * F;
    T.str('b) y=' + d.ks + '·' + d.Xs + '+' + d.ms, padL, y);
    T.stepEnd();
    y += 2.6 * F;
    T.str('=' + d.kXs + '+' + d.ms + '=' + d.yXs, padL, y);
    T.stepEnd();
    y += 2.6 * F;
    svar(T, d.psv, padL, y);
    return { acts: acts, contentW: 620, lastBase: y + 0.9 * F, padL: padL };
  });

  /* ----- ma2a-2.1 Exempel 2: taxigrafen y = 25x + 50 (given). */
  window.HANDSKRIFT.registrera('ma2a-taxigraf', function (cfg, F) {
    var T = V.mathTools(F), acts = T.acts, padL = T.padL, y, xx;
    var tanke = V.mkTanke(T);
    var A = k2axlar(T, F, { ox: 108, oy: 513, u: 27, xmin: 0, xmax: 10, ymin: 0, ymax: 300, xsc: 1, ysc: 25,
      xs: k2steg(1, 10, 1), ys: k2steg(25, 300, 25), xt: [2, 4, 6, 8, 10], yt: [50, 100, 150, 200, 250, 300], xu: 'km', yu: 'kr' });
    V.forritad(T, function () {
      A.rita();
      A.rule([A.X(0), A.Y(50)], [A.X(10), A.Y(300)], V.BLUE);
    });
    tanke(A.oy + 1.9 * F, [[['Linjen skär y-axeln i 50.']], [['Det är den fasta avgiften.']]], 0);
    y = A.oy + 3.2 * F;
    T.str('a) m=50', padL, y);
    A.dot(0, 50);
    T.stepEnd();
    tanke(y, [[['Från x=0 till x=4 ökar']], [['kostnaden från 50 till 150 kr.']]]);
    A.stair(0, 50, 4, 150, '4', '100', { pilar: true });
    T.stepEnd();
    y += 3.0 * F;
    xx = T.str('k=', padL, y);
    xx = T.fracH('100', '4', xx, y);
    T.str('=25', xx, y);
    T.stepEnd();
    y += 3.0 * F;
    y = k2svarRader(T, ['Svar: Fast avgift 50 kr,', '25 kr per km'], padL, y, F);
    y += 4.0 * F;
    T.str('b) y=25x+50', padL, y);
    T.stepEnd();
    y += 2.6 * F;
    svar(T, 'Svar: y=25x+50', padL, y);
    y += 4.0 * F;
    T.str('c) y=25·18+50=450+50=500', padL, y);
    T.stepEnd();
    y += 2.6 * F;
    svar(T, 'Svar: 500 kr', padL, y);
    return { acts: acts, contentW: 660, lastBase: y + 0.9 * F, padL: padL };
  });

  /* ----- ma2a-2.1 Exempel 3: två hyrfirmor. Båda redovisningslägena. */
  window.HANDSKRIFT.registrera('ma2a-erbjudanden', function (cfg, F) {
    var T = V.mathTools(F), acts = T.acts, padL = T.padL, y;
    var tanke = V.mkTanke(T), vagg = !!cfg.vagg, ekvOp = V.mkEkvOp(T, vagg);
    var xw = padL + T.adv('2x+300=4x+100') + 0.9 * F;
    tanke(20, [[['Firmorna kostar lika mycket']], [['när formlerna ger samma y.']]], 0);
    y = 240;
    T.str('A: y=2x+300', padL, y);
    T.pause(200);
    T.str('B: y=4x+100', padL + 260, y);
    T.stepEnd();
    y += 3.4 * F;
    T.str('a) Lika dyrt när', padL, y - 1.5 * F, null, 0.62);
    T.str('2x+300=4x+100', padL, y);
    T.stepEnd();
    y = ekvOp(y, '-2x', xw, '2x+300=4x+100');
    T.str('300=2x+100', padL, y);
    T.stepEnd();
    y = ekvOp(y, '-100', xw, '300=2x+100');
    T.str('200=2x', padL, y);
    T.stepEnd();
    y = ekvOp(y, '/2', xw, '200=2x');
    T.str('100=x', padL, y);
    T.stepEnd();
    y += 2.6 * F;
    svar(T, 'Svar: 100 km', padL, y);
    y += 4.0 * F;
    T.str('b) A: 2·150+300=600', padL, y);
    T.stepEnd();
    y += 2.6 * F;
    T.str('B: 4·150+100=700', padL, y);
    T.stepEnd();
    y += 2.6 * F;
    svar(T, 'Svar: Firma A', padL, y);
    return { acts: acts, contentW: 620, lastBase: y + 0.9 * F, padL: padL, ekvval: 1 };
  });

  /* ----- ma2a-2.2 Exempel 1: k och m, ligger punkten på linjen? */
  window.HANDSKRIFT.registrera('ma2a-kmekv', function (cfg, F) {
    var T = V.mathTools(F), acts = T.acts, padL = T.padL, y = 200;
    var tanke = V.mkTanke(T);
    T.str('y=3x-2', padL, y);
    T.stepEnd();
    tanke(y, [[['k står framför x. m är talet']], [['utan x, med sitt tecken.']]]);
    y += 2.6 * F;
    svar(T, 'Svar: k=3 och m=-2', padL, y);
    y += 4.0 * F;
    T.str('b) Punkten (2, 4):', padL, y - 1.5 * F, null, 0.62);
    T.str('y=3·2-2=4', padL, y);
    T.stepEnd();
    tanke(y, [[['Samma y som punkten.']], [['Den ligger på linjen.']]]);
    y += 3.6 * F;
    T.str('Punkten (-1, -4):', padL, y - 1.5 * F, null, 0.62);
    T.str('y=3·(-1)-2=-5', padL, y);
    T.stepEnd();
    tanke(y, [[['-5 är inte -4. Punkten']], [['ligger inte på linjen.']]]);
    y += 2.8 * F;
    y = k2svarRader(T, ['Svar: (2, 4) ligger på linjen,', '(-1, -4) gör det inte'], padL, y, F);
    return { acts: acts, contentW: 620, lastBase: y + 0.9 * F, padL: padL };
  });

  /* ----- ma2a-2.2 Exempel 2: läs av linjen y = 2x + 1 (given). */
  window.HANDSKRIFT.registrera('ma2a-linjegraf', function (cfg, F) {
    var T = V.mathTools(F), acts = T.acts, padL = T.padL, y;
    var tanke = V.mkTanke(T);
    var A = k2axlar(T, F, { ox: 162, oy: 567, u: 54, xmin: -1, xmax: 3, ymin: -1, ymax: 7,
      xs: k2steg(-1, 3, 1), ys: k2steg(-1, 7, 1), xt: [-1, 1, 2, 3], yt: [1, 2, 3, 4, 5, 6, 7] });
    V.forritad(T, function () {
      A.rita();
      A.rule([A.X(-1), A.Y(-1)], [A.X(3), A.Y(7)], V.BLUE);
    });
    tanke(A.Y(-1) + 1.6 * F, [[['Linjen skär y-axeln i 1,']], [['så m=1.']]], 0);
    y = A.Y(-1) + 3.0 * F;
    A.dot(0, 1);
    T.str('m=1', padL, y);
    T.stepEnd();
    tanke(y, [[['Ett steg åt höger: linjen']], [['går två steg upp.']]]);
    A.stair(0, 1, 1, 3, '1', '2', { pilar: true });
    T.stepEnd();
    y += 2.6 * F;
    T.str('k=2', padL, y);
    T.stepEnd();
    y += 2.6 * F;
    svar(T, 'Svar: y=2x+1', padL, y);
    return { acts: acts, contentW: 660, lastBase: y + 0.9 * F, padL: padL };
  });

  /* ----- ma2a-2.2 Exempel 3: parallell linje genom (3, 4). */
  window.HANDSKRIFT.registrera('ma2a-parallell', function (cfg, F) {
    var T = V.mathTools(F), acts = T.acts, padL = T.padL, y;
    var tanke = V.mkTanke(T), vagg = !!cfg.vagg, ekvOp = V.mkEkvOp(T, vagg);
    var xw = padL + T.adv('4=2·3+m') + 0.9 * F;
    tanke(20, [[['Parallella linjer har samma k.']], [['k=2, och m tar jag reda på.']]], 0);
    y = 240;
    T.str('y=2x+m', padL, y);
    T.stepEnd();
    y += 3.4 * F;
    T.str('Sätter in punkten (3, 4)', padL, y - 1.5 * F, null, 0.62);
    T.str('4=2·3+m', padL, y);
    T.stepEnd();
    y += 2.6 * F;
    T.str('4=6+m', padL, y);
    T.stepEnd();
    y = ekvOp(y, '-6', xw, '4=6+m');
    T.str('-2=m', padL, y);
    T.stepEnd();
    y += 2.6 * F;
    svar(T, 'Svar: y=2x-2', padL, y);
    return { acts: acts, contentW: 620, lastBase: y + 0.9 * F, padL: padL, ekvval: 1 };
  });

  /* ----- ma2a-2.3 Exempel 1: linjen genom (−2, 1) och (2, 9). */
  window.HANDSKRIFT.registrera('ma2a-tvapunkt', function (cfg, F) {
    var T = V.mathTools(F), acts = T.acts, padL = T.padL, y;
    var tanke = V.mkTanke(T), vagg = !!cfg.vagg, ekvOp = V.mkEkvOp(T, vagg);
    var xw = padL + T.adv('9=2·2+m') + 0.9 * F;
    tanke(20, [[['Jag döper punkterna först och']], [['håller sedan ordning på dem.']]], 0);
    y = 270;
    y = kInsatt(T, F, padL, y, { x1: '-2', y1: '1', x2: '2', y2: '9', dy: '8', dx: '4', ks: '2',
      tanke: [[['Negativa tal sätts in']], [['inom parentes.']]] }, tanke);
    y += 4.4 * F;
    T.str('Sätter in punkten (2, 9) i y=2x+m', padL, y - 1.5 * F, null, 0.62);
    T.str('9=2·2+m', padL, y);
    T.stepEnd();
    y += 2.6 * F;
    T.str('9=4+m', padL, y);
    T.stepEnd();
    y = ekvOp(y, '-4', xw, '9=4+m');
    T.str('5=m', padL, y);
    T.stepEnd();
    y += 2.6 * F;
    svar(T, 'Svar: y=2x+5', padL, y);
    return { acts: acts, contentW: 620, lastBase: y + 0.9 * F, padL: padL, ekvval: 1 };
  });

  /* ----- ma2a-2.3 Exempel 2: en funktion ur två värden (13 varianter). */
  window.HANDSKRIFT.registrera('ma2a-tvapunktfunk', function (cfg, F) {
    var d = variant(TVAPUNKT, cfg);
    var T = V.mathTools(F), acts = T.acts, padL = T.padL, y;
    var tanke = V.mkTanke(T), vagg = !!cfg.vagg, ekvOp = V.mkEkvOp(T, vagg);
    var rad = d.y1 + '=' + d.kx1 + '+m';
    var xw = padL + T.adv(d.y1 + '=' + d.ks + '·' + d.x1 + '+m') + 0.9 * F;
    tanke(20, [[['De två värdena ger två punkter']], [['på linjen. Först tar jag fram k.']]], 0);
    y = 270;
    y = kInsatt(T, F, padL, y, { x1: d.x1, y1: d.y1, x2: d.x2, y2: d.y2, dy: d.dy, dx: d.dx, ks: d.ks }, tanke);
    y += 4.4 * F;
    T.str('Sätter in (' + d.x1 + ', ' + d.y1 + ') i y=' + d.ks + 'x+m', padL, y - 1.5 * F, null, 0.62);
    T.str(d.y1 + '=' + d.ks + '·' + d.x1 + '+m', padL, y);
    T.stepEnd();
    y += 2.6 * F;
    T.str(rad, padL, y);
    T.stepEnd();
    y = ekvOp(y, '-' + d.kx1, xw, rad);
    T.str(d.ms + '=m', padL, y);
    T.stepEnd();
    y += 2.6 * F;
    svar(T, 'Svar: y=' + d.ks + 'x+' + d.ms, padL, y);
    y += 4.0 * F;
    T.str('b) y=' + d.ks + '·' + d.Xs + '+' + d.ms, padL, y);
    T.stepEnd();
    y += 2.6 * F;
    T.str('=' + d.kX + '+' + d.ms + '=' + d.yXs, padL, y);
    T.stepEnd();
    y += 2.6 * F;
    svar(T, d.psv, padL, y);
    return { acts: acts, contentW: 620, lastBase: y + 0.9 * F, padL: padL, ekvval: 1 };
  });

  /* ----- ma2a-2.3 Exempel 3: anpassa en linje till mätpunkterna (givna). */
  window.HANDSKRIFT.registrera('ma2a-anpassa', function (cfg, F) {
    var T = V.mathTools(F), acts = T.acts, padL = T.padL, y, xx;
    var tanke = V.mkTanke(T);
    var P = [[1, 6], [2, 9], [3, 9], [4, 13], [5, 15], [6, 16]];
    var A = k2axlar(T, F, { ox: 108, oy: 459, u: 27, xmin: 0, xmax: 8, ymin: 0, ymax: 20, xsc: 1, ysc: 2,
      xs: k2steg(1, 8, 1), ys: k2steg(2, 20, 2), xt: [2, 4, 6, 8], yt: [4, 8, 12, 16, 20], xu: 'veckor', yu: 'cm' });
    V.forritad(T, function () {
      A.rita();
      P.forEach(function (p) { A.dot(p[0], p[1]); });
    });
    tanke(A.oy + 1.9 * F, [[['Jag lägger linjalen så att punkterna']], [['hamnar nära linjen, ungefär lika']], [['många över som under.']]], 0);
    A.linjal([A.X(0), A.Y(4)], [A.X(8), A.Y(20)], V.BLUE);
    T.stepEnd();
    y = A.oy + 3.6 * F;
    T.str('a) Linjen går genom (0, 4) och (6, 16)', padL, y);
    A.dot(0, 4, V.BLUE);
    A.dot(6, 16, V.BLUE);
    T.stepEnd();
    A.stair(0, 4, 6, 16, '6', '12', { pilar: true });
    T.stepEnd();
    y += 3.2 * F;
    xx = T.str('k=', padL, y);
    xx = T.fracH('16-4', '6-0', xx, y);
    xx = T.str('=', xx, y);
    xx = T.fracH('12', '6', xx, y);
    T.str('=2', xx, y);
    T.stepEnd();
    y += 3.0 * F;
    T.str('m=4', padL, y);
    T.stepEnd();
    y += 2.6 * F;
    svar(T, 'Svar: y=2x+4 (ungefär)', padL, y);
    y += 4.0 * F;
    T.str('b) y=2·9+4=22', padL, y);
    T.stepEnd();
    tanke(y, [[['Modellen förutsätter att plantan']], [['växer lika fort. Svaret är en']], [['uppskattning.']]]);
    y += 2.6 * F;
    svar(T, 'Svar: Cirka 22 cm', padL, y);
    return { acts: acts, contentW: 660, lastBase: y + 0.9 * F, padL: padL };
  });

  /* ================= Kapitel 2: ekvationssystem ================= */

  /* EKVATIONSSYSTEM MED KLAMMER: samma klammer som systemKlammer i
   * handskrift.js (den är inte exporterad). Returnerar x där ekvationerna
   * börjar. */
  function k2klammer(T, F, x, yTop, yBot) {
    var ym = (yTop + yBot) / 2;
    T.acts.push({ kind: 'stroke', pts: V.humanize(
      [[x + 9, yTop], [x + 3, yTop + 9], [x + 4, ym - 10],
       [x - 3, ym], [x + 4, ym + 10], [x + 3, yBot - 9],
       [x + 9, yBot]]) });
    T.pause(200);
    return x + 16;
  }
  /* Systemet med två ekvationer och deras nummer. Returnerar raderna. */
  var K2_NR = 470;
  function k2system(T, F, x, y, e1, e2, n1, n2) {
    var xx = k2klammer(T, F, x, y - 1.0 * F, y + 3.1 * F);
    /* numren rakt under varandra, till höger om den längsta ekvationen */
    var xn = Math.max(K2_NR, xx + Math.max(T.adv(e1), T.adv(e2)) + 1.2 * F);
    var x1 = T.str(e1, xx, y);
    T.str(n1 || '(1)', xn, y);
    T.pause(240);
    var x2 = T.str(e2, xx, y + 2.4 * F);
    T.str(n2 || '(2)', xn, y + 2.4 * F);
    T.stepEnd();
    return { y1: y, y2: y + 2.4 * F, xe: Math.max(x1, x2), xs: xx, xn: xn };
  }
  /* Additionsmetoden: vänsterleden adderas och högerleden adderas, på
   * EN rad: (x+y)+(x-y)=10+4. Plustecknen som adderar ekvationerna står i
   * blått. Sedan summan på nästa rad. r1, r2, res = [vänster, höger]. */
  function k2addera(T, F, x0, y, r1, r2, res) {
    var par = function (v) { return v.charAt(0) === '-' ? '(' + v + ')' : v; };
    /* EN EKVATION SKRIVS PÅ EN RAD: ryms raden inte före pilzonen skrivs
     * den lite mindre, aldrig uppdelad. */
    var w = T.adv('(' + r1[0] + ')+(' + r2[0] + ')=' + r1[1] + '+' + par(r2[1]));
    var sc = Math.min(1, (V.PAPER_W - 46 - x0) / w);
    var x = T.str('(' + r1[0] + ')', x0, y, null, sc);
    x = T.str('+', x, y, V.BLUE, sc);
    x = T.str('(' + r2[0] + ')=' + r1[1], x, y, null, sc);
    x = T.str('+', x, y, V.BLUE, sc);
    T.str(par(r2[1]), x, y, null, sc);
    T.stepEnd();
    y += 2.6 * F;
    T.str(res[0] + '=' + res[1], x0, y);
    T.stepEnd();
    return y;
  }
  /* Grå rubrik ovanför raden (redovisning: vad som görs). */
  function k2rubrik(T, F, text, x, y) { T.str(text, x, y - 1.5 * F, null, 0.62); }

  /* ----- ma2a-2.4 Exempel 1: lös systemet grafiskt. Uppgiften ber om
   * lösningen grafiskt, så linjerna ritas (med linjal). */
  window.HANDSKRIFT.registrera('ma2a-sysgrafiskt', function (cfg, F) {
    var T = V.mathTools(F), acts = T.acts, padL = T.padL, y;
    var tanke = V.mkTanke(T);
    tanke(20, [[['Varje ekvation är en rät']], [['linje. Där de skär varandra']], [['stämmer båda.']]], 0);
    var S = k2system(T, F, padL, 200, 'y=2x-1', 'y=-x+5');
    /* bubblorna till höger om koordinatsystemet, inte över axlarna */
    var tankeH = function (top, rader) { T.tanke(T.bubble(468, top, 222, rader)); };
    var A = k2axlar(T, F, { ox: 162, oy: 702, u: 54, xmin: -2, xmax: 5, ymin: -2, ymax: 6,
      xs: k2steg(-2, 5, 1), ys: k2steg(-2, 6, 1), xt: [-2, -1, 1, 2, 3, 4, 5], yt: [-2, -1, 1, 2, 3, 4, 5, 6] });
    A.rita();
    T.stepEnd();
    tankeH(A.Y(5), [[['(1) skär y-axeln']], [['i -1 och går 2 steg']], [['upp per steg åt höger.']]]);
    A.dot(0, -1, V.BLUE);
    A.stair(0, -1, 1, 1, '1', '2', { pilar: true, dyOff: [0, -16] });
    T.stepEnd();
    A.linjalKM(2, -1, V.BLUE, -0.5, 3.5);
    T.str('(1)', A.X(3.5) + 8, A.Y(6) + 0.3 * F, V.BLUE, 0.62);
    T.stepEnd();
    tankeH(A.Y(5), [[['(2) skär y-axeln']], [['i 5 och går 1 steg']], [['ned per steg åt höger.']]]);
    A.dot(0, 5);
    A.stair(0, 5, 1, 4, '1', '1', { pilar: true });
    T.stepEnd();
    A.linjalKM(-1, 5, V.INK, -1, 5);
    T.str('(2)', A.X(5) - 4, A.Y(0) - 0.7 * F, null, 0.62);
    T.stepEnd();
    tankeH(A.Y(5), [[['Linjerna skär']], [['varandra i (2, 3).']]]);
    A.dot(2, 3, V.BLUE);
    T.ring(A.X(2) - 12, A.X(2) + 12, A.Y(3) + 8);
    T.stepEnd();
    y = A.Y(-2) + 3.8 * F;
    k2rubrik(T, F, 'Kontrollerar punkten (2, 3) i båda ekvationerna', padL, y);
    T.str('(1): 2·2-1=3', padL, y);
    T.pause(240);
    T.str('(2): -2+5=3', padL + 300, y);
    T.stepEnd();
    y += 2.8 * F;
    svar(T, 'Svar: x=2 och y=3', padL, y);
    return { acts: acts, contentW: 660, lastBase: y + 0.9 * F, padL: padL };
  });

  /* ----- ma2a-2.4 Exempel 2: läs av skärningspunkten. Grafen står i
   * uppgiften och ritas inte av (rita bara av det som behövs). */
  window.HANDSKRIFT.registrera('ma2a-sysavlas', function (cfg, F) {
    var T = V.mathTools(F), acts = T.acts, padL = T.padL, y = 200;
    var tanke = V.mkTanke(T);
    tanke(20, [[['Lösningen är punkten']], [['där linjerna skär']], [['varandra.']]], 0);
    k2rubrik(T, F, 'Läser av i figuren', padL, y);
    T.str('(2, 3)', padL, y);
    T.stepEnd();
    tanke(y, [[['Punkten ska stämma i båda']], [['ekvationerna. Jag kontrollerar.']]]);
    y += 3.2 * F;
    k2rubrik(T, F, 'Kontroll i båda ekvationerna', padL, y);
    T.str('y=x+1:  2+1=3', padL, y);
    T.stepEnd();
    y += 2.4 * F;
    T.str('y=-0,5x+4:  -0,5·2+4=3', padL, y);
    T.stepEnd();
    y += 2.8 * F;
    svar(T, 'Svar: x=2 och y=3', padL, y);
    return { acts: acts, contentW: 620, lastBase: y + 0.9 * F, padL: padL };
  });

  /* ----- ma2a-2.4 Exempel 3: två alternativ, skärningspunkten med
   * GeoGebra (13 varianter). */
  window.HANDSKRIFT.registrera('ma2a-skarning', function (cfg, F) {
    var d = variant(SKARNING, cfg);
    var T = V.mathTools(F), acts = T.acts, padL = T.padL, y = 210;
    var tanke = V.mkTanke(T);
    tanke(20, [[['Alternativen är lika när båda']], [['formlerna ger samma y.']], [['Det är skärningspunkten.']]], 0);
    var S = k2system(T, F, padL, y, 'y=' + d.ka + 'x+' + d.ma, 'y=' + d.kb + 'x+' + d.mb);
    y = S.y2 + 3.4 * F;
    k2rubrik(T, F, 'Skriver in båda i GeoGebra', padL, y);
    T.str('f(x)=' + d.ka + 'x+' + d.ma, padL, y);
    T.pause(240);
    T.str('g(x)=' + d.kb + 'x+' + d.mb, padL, y + 2.2 * F);
    T.stepEnd();
    y += 2.2 * F + 3.2 * F;
    k2rubrik(T, F, 'Skärning(f, g) ger punkten', padL, y);
    T.str('(' + d.xs + ', ' + d.ys + ')', padL, y);
    T.stepEnd();
    tanke(y, [[['Jag kontrollerar att båda']], [['ger samma värde.']]]);
    y += 3.2 * F;
    k2rubrik(T, F, 'Kontroll', padL, y);
    T.str(d.ka + '·' + d.xs + '+' + d.ma + '=' + d.ys, padL, y);
    T.stepEnd();
    y += 2.4 * F;
    T.str(d.kb + '·' + d.xs + '+' + d.mb + '=' + d.ys, padL, y);
    T.stepEnd();
    y += 2.8 * F;
    svar(T, d.psv, padL, y);
    return { acts: acts, contentW: 620, lastBase: y + 0.9 * F, padL: padL };
  });

  /* ----- ma2a-2.5 Exempel 1: y står redan ensamt. */
  window.HANDSKRIFT.registrera('ma2a-subst1', function (cfg, F) {
    var T = V.mathTools(F), acts = T.acts, padL = T.padL, y, xx;
    var tanke = V.mkTanke(T), vagg = !!cfg.vagg, ekvOp = V.mkEkvOp(T, vagg);
    var xw = padL + T.adv('3x+(2x-1)=9') + 0.9 * F;
    tanke(20, [[['Ekvation (1) säger vad y är.']], [['Jag byter ut y i (2) mot 2x-1.']]], 0);
    var S = k2system(T, F, padL, 240, 'y=2x-1', '3x+y=9');
    y = S.y2 + 3.6 * F;
    k2rubrik(T, F, 'Detta i ekvation (2) ger', padL, y);
    xx = T.str('3x+', padL, y);
    xx = T.str('(2x-1)', xx, y, V.BLUE);
    T.str('=9', xx, y);
    T.stepEnd();
    tanke(y, [[['3x och 2x blir 5x.']]]);
    y += 2.6 * F;
    T.str('5x-1=9', padL, y);
    T.stepEnd();
    y = ekvOp(y, '+1', xw, '5x-1=9');
    T.str('5x=10', padL, y);
    T.stepEnd();
    y = ekvOp(y, '/5', xw, '5x=10');
    T.str('x=2', padL, y);
    T.stepEnd();
    y += 3.6 * F;
    k2rubrik(T, F, 'Detta i ekvation (1) ger', padL, y);
    T.str('y=2·2-1=3', padL, y);
    T.stepEnd();
    y += 3.6 * F;
    k2rubrik(T, F, 'Kontroll i ekvation (2)', padL, y);
    T.str('3·2+3=9', padL, y);
    T.stepEnd();
    y += 2.8 * F;
    svar(T, 'Svar: x=2 och y=3', padL, y);
    return { acts: acts, contentW: 620, lastBase: y + 0.9 * F, padL: padL, ekvval: 1 };
  });

  /* ----- ma2a-2.5 Exempel 2: lös först ut y. */
  window.HANDSKRIFT.registrera('ma2a-subst2', function (cfg, F) {
    var T = V.mathTools(F), acts = T.acts, padL = T.padL, y, xx;
    var tanke = V.mkTanke(T), vagg = !!cfg.vagg, ekvOp = V.mkEkvOp(T, vagg);
    var xw = padL + T.adv('2x-(7-x)=5') + 0.9 * F;
    tanke(20, [[['Ingen variabel står ensam. y är']], [['lättast att lösa ut ur (1).']]], 0);
    var S = k2system(T, F, padL, 240, 'x+y=7', '2x-y=5');
    y = S.y2 + 3.6 * F;
    k2rubrik(T, F, 'Löser ut y ur ekvation (1)', padL, y);
    T.str('x+y=7', padL, y);
    T.stepEnd();
    y = ekvOp(y, '-x', xw, 'x+y=7');
    T.str('y=7-x', padL, y);
    T.str('(3)', S.xn, y);
    T.stepEnd();
    y += 3.6 * F;
    k2rubrik(T, F, 'Detta i ekvation (2) ger', padL, y);
    xx = T.str('2x-', padL, y);
    xx = T.str('(7-x)', xx, y, V.BLUE);
    T.str('=5', xx, y);
    T.stepEnd();
    tanke(y, [[['Minus framför parentesen byter']], [['tecken på båda termerna.']]]);
    y += 2.6 * F;
    xx = T.str('2x', padL, y);
    xx = T.str('-7+x', xx, y, V.BLUE);
    T.str('=5', xx, y);
    T.stepEnd();
    y += 2.6 * F;
    T.str('3x-7=5', padL, y);
    T.stepEnd();
    y = ekvOp(y, '+7', xw, '3x-7=5');
    T.str('3x=12', padL, y);
    T.stepEnd();
    y = ekvOp(y, '/3', xw, '3x=12');
    T.str('x=4', padL, y);
    T.stepEnd();
    y += 3.6 * F;
    k2rubrik(T, F, 'Detta i ekvation (3) ger', padL, y);
    T.str('y=7-4=3', padL, y);
    T.stepEnd();
    y += 2.8 * F;
    svar(T, 'Svar: x=4 och y=3', padL, y);
    return { acts: acts, contentW: 620, lastBase: y + 0.9 * F, padL: padL, ekvval: 1 };
  });

  /* ----- ma2a-2.5 Exempel 3: biljetterna. */
  window.HANDSKRIFT.registrera('ma2a-subst3', function (cfg, F) {
    var T = V.mathTools(F), acts = T.acts, padL = T.padL, y, xx;
    var tanke = V.mkTanke(T), vagg = !!cfg.vagg, ekvOp = V.mkEkvOp(T, vagg), multIn = V.mkMultIn(T);
    var xw = padL + T.adv('2(b+60)+3b=520') + 0.9 * F;
    tanke(20, [[['v = vuxenbiljett, b = barnbiljett.']], [['Vuxen kostar 60 kr mer: v=b+60.']]], 0);
    var S = k2system(T, F, padL, 240, 'v=b+60', '2v+3b=520');
    y = S.y2 + 4.6 * F;
    /* rubriken högre upp än vanligt: bågarna från 2 behöver luften */
    T.str('Detta i ekvation (2) ger', padL, y - 2.8 * F, null, 0.62);
    var P = parentes(T, '2', 'b', '+', '60', padL, y);
    T.str('+3b=520', P.x, y);
    T.stepEnd();
    var yArc = y - 0.95 * F;
    y += 2.6 * F;
    xx = multIn(padL, y, yArc, [
      { fran: P.f, till: P.a, skriv: '2b', hojd: 26 },
      { fran: P.f, till: P.b, skriv: '+120', hojd: 42, dx: 4 }
    ]);
    T.str('+3b=520', xx, y);
    T.stepEnd();
    tanke(y, [[['2b och 3b blir 5b.']]]);
    y += 2.6 * F;
    T.str('5b+120=520', padL, y);
    T.stepEnd();
    y = ekvOp(y, '-120', xw, '5b+120=520');
    T.str('5b=400', padL, y);
    T.stepEnd();
    y = ekvOp(y, '/5', xw, '5b=400');
    T.str('b=80', padL, y);
    T.stepEnd();
    y += 3.6 * F;
    k2rubrik(T, F, 'Detta i ekvation (1) ger', padL, y);
    T.str('v=80+60=140', padL, y);
    T.stepEnd();
    y += 3.6 * F;
    k2rubrik(T, F, 'Kontroll i ekvation (2)', padL, y);
    T.str('2·140+3·80=280+240=520', padL, y);
    T.stepEnd();
    y += 2.8 * F;
    k2svarRader(T, ['Svar: En barnbiljett kostar 80 kr', 'och en vuxenbiljett 140 kr.'], padL, y, F);
    y += 2.0 * F;
    return { acts: acts, contentW: 620, lastBase: y + 0.9 * F, padL: padL, ekvval: 1 };
  });

  /* ----- ma2a-2.6 Exempel 1: y försvinner direkt. */
  window.HANDSKRIFT.registrera('ma2a-add1', function (cfg, F) {
    var T = V.mathTools(F), acts = T.acts, padL = T.padL, y;
    var tanke = V.mkTanke(T), vagg = !!cfg.vagg, ekvOp = V.mkEkvOp(T, vagg);
    var xw = padL + T.adv('7+y=10') + 1.6 * F;
    tanke(20, [[['+y och -y tar ut varandra.']], [['Jag adderar ekvationerna.']]], 0);
    var S = k2system(T, F, padL, 240, 'x+y=10', 'x-y=4');
    y = S.y2 + 3.6 * F;
    k2rubrik(T, F, 'Adderar (1) och (2)', padL, y);
    y = k2addera(T, F, padL, y, ['x+y', '10'], ['x-y', '4'], ['2x', '14']);
    y = ekvOp(y, '/2', xw, '2x=14', { x0: padL });
    T.str('x=7', padL, y);
    T.stepEnd();
    y += 3.6 * F;
    k2rubrik(T, F, 'Detta i ekvation (1) ger', padL, y);
    T.str('7+y=10', padL, y);
    T.stepEnd();
    y = ekvOp(y, '-7', xw, '7+y=10');
    T.str('y=3', padL, y);
    T.stepEnd();
    y += 2.8 * F;
    svar(T, 'Svar: x=7 och y=3', padL, y);
    return { acts: acts, contentW: 620, lastBase: y + 0.9 * F, padL: padL, ekvval: 1 };
  });

  /* ----- ma2a-2.6 Exempel 2: multiplicera (2) med 3 först. */
  window.HANDSKRIFT.registrera('ma2a-add2', function (cfg, F) {
    var T = V.mathTools(F), acts = T.acts, padL = T.padL, y, xx;
    var tanke = V.mkTanke(T), vagg = !!cfg.vagg, ekvOp = V.mkEkvOp(T, vagg);
    var xw = padL + T.adv('2x+3y=13') + 1.6 * F;
    tanke(20, [[['Gånger 3 gör -y till -3y,']], [['som tar ut +3y i (1).']]], 0);
    var S = k2system(T, F, padL, 240, '2x+3y=13', '4x-y=5');
    y = ekvOp(S.y2, '·3', xw, function (yb) {
      var x = T.str('3·', padL, yb, V.BLUE);
      x = T.str('(4x-y)=', x, yb);
      x = T.str('3·', x, yb, V.BLUE);
      T.str('5', x, yb);
    }, { dy: 3.0 });
    if (vagg) y = S.y2 + 3.0 * F;
    T.str('12x-3y=15', padL, y);
    T.str('(3)', S.xn, y);
    T.stepEnd();
    y += 3.6 * F;
    k2rubrik(T, F, 'Adderar (1) och (3)', padL, y);
    y = k2addera(T, F, padL, y, ['2x+3y', '13'], ['12x-3y', '15'], ['14x', '28']);
    y = ekvOp(y, '/14', xw, '14x=28');
    T.str('x=2', padL, y);
    T.stepEnd();
    y += 3.6 * F;
    k2rubrik(T, F, 'Detta i ekvation (2) ger', padL, y);
    T.str('4·2-y=5', padL, y);
    T.stepEnd();
    y += 2.6 * F;
    T.str('8-y=5', padL, y);
    T.stepEnd();
    y = ekvOp(y, '+y', xw, '8-y=5');
    T.str('8=5+y', padL, y);
    T.stepEnd();
    y = ekvOp(y, '-5', xw, '8=5+y');
    T.str('3=y', padL, y);
    T.stepEnd();
    y += 2.8 * F;
    svar(T, 'Svar: x=2 och y=3', padL, y);
    return { acts: acts, contentW: 620, lastBase: y + 0.9 * F, padL: padL, ekvval: 1 };
  });

  /* ----- ma2a-2.6 Exempel 3: multiplicera båda ekvationerna. */
  window.HANDSKRIFT.registrera('ma2a-add3', function (cfg, F) {
    var T = V.mathTools(F), acts = T.acts, padL = T.padL, y;
    var tanke = V.mkTanke(T), vagg = !!cfg.vagg, ekvOp = V.mkEkvOp(T, vagg);
    var xw = padL + T.adv('3x+2y=16') + 1.6 * F;
    tanke(20, [[['Jag gör om 2y och 3y till 6y']], [['och -6y. (1) gånger 3, (2) gånger -2.']]], 0);
    var S = k2system(T, F, padL, 240, '3x+2y=16', '2x+3y=14');
    y = ekvOp(S.y1, '·3', xw, function (yb) {
      var x = T.str('3·', padL, yb, V.BLUE);
      x = T.str('(3x+2y)=', x, yb);
      x = T.str('3·', x, yb, V.BLUE);
      T.str('16', x, yb);
    }, { dy: 2.4 + 3.0 });
    if (vagg) y = S.y2 + 3.0 * F;
    T.str('9x+6y=48', padL, y);
    T.str('(3)', S.xn, y);
    T.stepEnd();
    var yR = y;
    y = ekvOp(S.y2, '·(-2)', xw, function (yb) {
      var x = T.str('-2·', padL, yb, V.BLUE);
      x = T.str('(2x+3y)=', x, yb);
      x = T.str('-2·', x, yb, V.BLUE);
      T.str('14', x, yb);
    }, { dy: (yR - S.y2) / F + 2.4 });
    if (vagg) y = yR + 2.4 * F;
    T.str('-4x-6y=-28', padL, y);
    T.str('(4)', S.xn, y);
    T.stepEnd();
    y += 3.6 * F;
    k2rubrik(T, F, 'Adderar (3) och (4)', padL, y);
    y = k2addera(T, F, padL, y, ['9x+6y', '48'], ['-4x-6y', '-28'], ['5x', '20']);
    y = ekvOp(y, '/5', xw, '5x=20');
    T.str('x=4', padL, y);
    T.stepEnd();
    y += 3.6 * F;
    k2rubrik(T, F, 'Detta i ekvation (1) ger', padL, y);
    T.str('3·4+2y=16', padL, y);
    T.stepEnd();
    y += 2.6 * F;
    T.str('12+2y=16', padL, y);
    T.stepEnd();
    y = ekvOp(y, '-12', xw, '12+2y=16');
    T.str('2y=4', padL, y);
    T.stepEnd();
    y = ekvOp(y, '/2', xw, '2y=4');
    T.str('y=2', padL, y);
    T.stepEnd();
    y += 3.6 * F;
    k2rubrik(T, F, 'Kontroll i ekvation (2)', padL, y);
    T.str('2·4+3·2=14', padL, y);
    T.stepEnd();
    y += 2.8 * F;
    svar(T, 'Svar: x=4 och y=2', padL, y);
    return { acts: acts, contentW: 620, lastBase: y + 0.9 * F, padL: padL, ekvval: 1 };
  });

  /* ================= Kapitel 2: tillämpningar av ekvationssystem ================= */

  /* ----- ma2a-2.7 Exempel 1: två sorter, antal och värde (13 varianter).
   * Substitution: y löses ut ur (1) och sätts in i (2). */
  window.HANDSKRIFT.registrera('ma2a-tvasorter', function (cfg, F) {
    var d = variant(TVASORTER, cfg);
    var T = V.mathTools(F), acts = T.acts, padL = T.padL, y, xx;
    var tanke = V.mkTanke(T), vagg = !!cfg.vagg, ekvOp = V.mkEkvOp(T, vagg), multIn = V.mkMultIn(T);
    var rad2 = d.px + 'x+' + d.py + '(' + d.N + '-x)=' + d.T;
    var rad3 = d.px + 'x+' + d.pyN + '-' + d.py + 'x=' + d.T;
    /* väggen räknas ur raderna som får en vägg, inte ur de längre
     * insättningsraderna (VÄGGEN HAMNAR ALDRIG PÅ BLÄCK) */
    var xw = padL + Math.max(T.adv('x+y=' + d.N), T.adv(d.dd + 'x+' + d.pyN + '=' + d.T)) + 0.9 * F;
    tanke(20, [[['Två villkor i texten: antalet']], [['och det sammanlagda värdet.']], [['Det ger två ekvationer.']]], 0);
    y = 238;
    T.str('x: antal ' + d.xn, padL, y, null, 0.62);
    T.str('y: antal ' + d.yn, padL, y + 1.2 * F, null, 0.62);
    T.stepEnd();
    var S = k2system(T, F, padL, y + 3.6 * F, 'x+y=' + d.N, d.px + 'x+' + d.py + 'y=' + d.T);
    y = S.y2 + 3.6 * F;
    k2rubrik(T, F, 'Löser ut y ur ekvation (1)', padL, y);
    T.str('x+y=' + d.N, padL, y);
    T.stepEnd();
    y = ekvOp(y, '-x', xw, 'x+y=' + d.N);
    T.str('y=' + d.N + '-x', padL, y);
    T.str('(3)', S.xn, y);
    T.stepEnd();
    y += 4.6 * F;
    T.str('Detta i ekvation (2) ger', padL, y - 2.8 * F, null, 0.62);
    xx = T.str(d.px + 'x+', padL, y);
    var P = parentes(T, d.py, d.N, '-', 'x', xx, y);
    T.str('=' + d.T, P.x, y);
    T.stepEnd();
    var yArc = y - 0.95 * F;
    y += 2.6 * F;
    xx = T.str(d.px + 'x', padL, y);
    xx = multIn(xx, y, yArc, [
      { fran: P.f, till: P.a, skriv: '+' + d.pyN, hojd: 26 },
      { fran: P.f, till: P.b, skriv: '-' + d.py + 'x', hojd: 42, dx: 4 }
    ]);
    T.str('=' + d.T, xx, y);
    T.stepEnd();
    tanke(y, [[[d.px + 'x minus ' + d.py + 'x blir ' + d.dd + 'x.']]]);
    y += 2.6 * F;
    T.str(d.dd + 'x+' + d.pyN + '=' + d.T, padL, y);
    T.stepEnd();
    y = ekvOp(y, '-' + d.pyN, xw, d.dd + 'x+' + d.pyN + '=' + d.T);
    T.str(d.dd + 'x=' + d.rest, padL, y);
    T.stepEnd();
    y = ekvOp(y, '/' + d.dd, xw, d.dd + 'x=' + d.rest);
    T.str('x=' + d.xs, padL, y);
    T.stepEnd();
    y += 3.6 * F;
    k2rubrik(T, F, 'Detta i ekvation (3) ger', padL, y);
    T.str('y=' + d.N + '-' + d.xs + '=' + d.ys, padL, y);
    T.stepEnd();
    y += 2.8 * F;
    k2svarRader(T, ['Svar: ' + d.xs + ' ' + d.xn, 'och ' + d.ys + ' ' + d.yn], padL, y, F);
    y += 2.0 * F;
    return { acts: acts, contentW: 620, lastBase: y + 0.9 * F, padL: padL, ekvval: 1 };
  });

  /* ----- ma2a-2.7 Exempel 2: fast avgift och pris per km (addition). */
  window.HANDSKRIFT.registrera('ma2a-taxisys', function (cfg, F) {
    var T = V.mathTools(F), acts = T.acts, padL = T.padL, y;
    var tanke = V.mkTanke(T), vagg = !!cfg.vagg, ekvOp = V.mkEkvOp(T, vagg);
    var xw = padL + T.adv('m+25k=590') + 1.6 * F;
    tanke(20, [[['m = fast avgift, k = pris per km.']], [['Resan kostar m+k·antal km.']]], 0);
    var S = k2system(T, F, padL, 240, 'm+10k=290', 'm+25k=590');
    tanke(S.y2, [[['Gånger -1 gör m till -m, så att']], [['m försvinner när jag adderar.']]]);
    y = ekvOp(S.y1, '·(-1)', xw, function (yb) {
      var x = T.str('-1·', padL, yb, V.BLUE);
      x = T.str('(m+10k)=', x, yb);
      x = T.str('-1·', x, yb, V.BLUE);
      T.str('290', x, yb);
    }, { dy: 2.4 + 3.0 });
    if (vagg) y = S.y2 + 3.0 * F;
    T.str('-m-10k=-290', padL, y);
    T.str('(3)', S.xn, y);
    T.stepEnd();
    y += 3.6 * F;
    k2rubrik(T, F, 'Adderar (2) och (3)', padL, y);
    y = k2addera(T, F, padL, y, ['m+25k', '590'], ['-m-10k', '-290'], ['15k', '300']);
    y = ekvOp(y, '/15', xw, '15k=300');
    T.str('k=20', padL, y);
    T.stepEnd();
    y += 3.6 * F;
    k2rubrik(T, F, 'Detta i ekvation (1) ger', padL, y);
    T.str('m+10·20=290', padL, y);
    T.stepEnd();
    y += 2.6 * F;
    T.str('m+200=290', padL, y);
    T.stepEnd();
    y = ekvOp(y, '-200', xw, 'm+200=290');
    T.str('m=90', padL, y);
    T.stepEnd();
    y += 2.8 * F;
    k2svarRader(T, ['Svar: Den fasta avgiften är 90 kr', 'och en kilometer kostar 20 kr.'], padL, y, F);
    y += 2.0 * F;
    return { acts: acts, contentW: 620, lastBase: y + 0.9 * F, padL: padL, ekvval: 1 };
  });

  /* ----- ma2a-2.7 Exempel 3: hagen, omkrets och längd, sedan arean. */
  window.HANDSKRIFT.registrera('ma2a-hage', function (cfg, F) {
    var T = V.mathTools(F), acts = T.acts, padL = T.padL, y, xx;
    var tanke = V.mkTanke(T), vagg = !!cfg.vagg, ekvOp = V.mkEkvOp(T, vagg), multIn = V.mkMultIn(T);
    var xw = padL + T.adv('2(b+20)+2b=140') + 0.9 * F;
    tanke(20, [[['l = längden, b = bredden.']], [['Omkretsen och skillnaden']], [['ger två ekvationer.']]], 0);
    var S = k2system(T, F, padL, 240, '2l+2b=140', 'l=b+20');
    y = S.y2 + 4.6 * F;
    T.str('Detta i ekvation (1) ger', padL, y - 2.8 * F, null, 0.62);
    var P = parentes(T, '2', 'b', '+', '20', padL, y);
    T.str('+2b=140', P.x, y);
    T.stepEnd();
    var yArc = y - 0.95 * F;
    y += 2.6 * F;
    xx = multIn(padL, y, yArc, [
      { fran: P.f, till: P.a, skriv: '2b', hojd: 26 },
      { fran: P.f, till: P.b, skriv: '+40', hojd: 42, dx: 4 }
    ]);
    T.str('+2b=140', xx, y);
    T.stepEnd();
    tanke(y, [[['2b och 2b blir 4b.']]]);
    y += 2.6 * F;
    T.str('4b+40=140', padL, y);
    T.stepEnd();
    y = ekvOp(y, '-40', xw, '4b+40=140');
    T.str('4b=100', padL, y);
    T.stepEnd();
    y = ekvOp(y, '/4', xw, '4b=100');
    T.str('b=25', padL, y);
    T.stepEnd();
    y += 3.6 * F;
    k2rubrik(T, F, 'Detta i ekvation (2) ger', padL, y);
    T.str('l=25+20=45', padL, y);
    T.stepEnd();
    tanke(y, [[['Frågan gäller arean:']], [['längden gånger bredden.']]]);
    y += 3.6 * F;
    k2rubrik(T, F, 'Arean', padL, y);
    T.str('A=45·25=1 125', padL, y);
    T.stepEnd();
    y += 2.8 * F;
    svar(T, 'Svar: Arean är 1 125 m^2', padL, y);
    return { acts: acts, contentW: 620, lastBase: y + 0.9 * F, padL: padL, ekvval: 1 };
  });

  /* ----- ma2a-2.8 Exempel 1: kostnad, intäkt, nollpunkt och vinst
   * (13 varianter). */
  window.HANDSKRIFT.registrera('ma2a-nollpunkt', function (cfg, F) {
    var d = variant(NOLLPUNKT, cfg);
    var T = V.mathTools(F), acts = T.acts, padL = T.padL, y;
    var tanke = V.mkTanke(T), vagg = !!cfg.vagg, ekvOp = V.mkEkvOp(T, vagg);
    var ekvB = d.p + 'x=' + d.F + '+' + d.r + 'x';
    var xw = padL + T.adv(ekvB) + 0.9 * F;
    tanke(20, [[['Kostnad: fast del plus rörlig del.']], [['Intäkt: priset gånger antalet.']]], 0);
    y = 238;
    k2rubrik(T, F, 'a) Kostnad och intäkt', padL, y);
    k2svarRader(T, ['Svar: K=' + d.F + '+' + d.r + 'x', 'och I=' + d.p + 'x'], padL, y, F);
    y += 2.0 * F + 4.4 * F;
    T.str('b) Jämnt upp när intäkten är lika med kostnaden', padL, y - 1.5 * F, null, 0.62);
    T.str(ekvB, padL, y);
    T.stepEnd();
    y = ekvOp(y, '-' + d.r + 'x', xw, ekvB);
    T.str(d.dd + 'x=' + d.F, padL, y);
    T.stepEnd();
    y = ekvOp(y, '/' + d.dd, xw, d.dd + 'x=' + d.F);
    T.str('x=' + d.x0, padL, y);
    T.stepEnd();
    y += 2.8 * F;
    svar(T, 'Svar: Vid ' + d.x0 + ' ' + d.enh, padL, y);
    tanke(y, [[['Först intäkten och kostnaden.']], [['Vinst är intäkt minus kostnad.']]]);
    y += 4.4 * F;
    T.str('c) Intäkt och kostnad när x=' + d.X, padL, y - 1.5 * F, null, 0.62);
    T.str('I=' + d.p + '·' + d.X + '=' + d.pX, padL, y);
    T.stepEnd();
    y += 2.6 * F;
    T.str('K=' + d.F + '+' + d.r + '·' + d.X, padL, y);
    T.stepEnd();
    y += 2.6 * F;
    T.str('=' + d.F + '+' + d.rX + '=' + d.K, padL, y);
    T.stepEnd();
    y += 3.6 * F;
    k2rubrik(T, F, 'Vinsten', padL, y);
    T.str('V=' + d.pX + '-' + d.K + '=' + d.V, padL, y);
    T.stepEnd();
    y += 2.8 * F;
    svar(T, 'Svar: Vinsten blir ' + d.V + ' kr', padL, y);
    return { acts: acts, contentW: 620, lastBase: y + 0.9 * F, padL: padL, ekvval: 1 };
  });

  /* ----- ma2a-2.8 Exempel 2: läs av i grafen. Grafen står i uppgiften
   * och ritas inte av (rita bara av det som behövs). */
  window.HANDSKRIFT.registrera('ma2a-ftggraf', function (cfg, F) {
    var T = V.mathTools(F), acts = T.acts, padL = T.padL, y = 200;
    var tanke = V.mkTanke(T);
    tanke(20, [[['Nollpunkten är där linjerna']], [['för I och K skär varandra.']]], 0);
    T.str('a) Linjerna skär varandra vid', padL, y - 1.5 * F, null, 0.62);
    T.str('x=30', padL, y);
    T.stepEnd();
    y += 2.8 * F;
    svar(T, 'Svar: 30 varor', padL, y);
    tanke(y, [[['Vid x=40 läser jag av båda']], [['linjerna och tar skillnaden.']]]);
    y += 4.4 * F;
    T.str('b) Avläst vid x=40', padL, y - 1.5 * F, null, 0.62);
    T.str('I=2 400 och K=2 000', padL, y);
    T.stepEnd();
    y += 2.6 * F;
    T.str('V=2 400-2 000=400', padL, y);
    T.stepEnd();
    y += 2.8 * F;
    svar(T, 'Svar: 400 kr', padL, y);
    tanke(y, [[['Den fasta kostnaden finns även']], [['när inget säljs, alltså vid x=0.']]]);
    y += 4.4 * F;
    T.str('c) K-linjen skär y-axeln i', padL, y - 1.5 * F, null, 0.62);
    T.str('K=1 200', padL, y);
    T.stepEnd();
    y += 2.8 * F;
    svar(T, 'Svar: 1 200 kr', padL, y);
    return { acts: acts, contentW: 620, lastBase: y + 0.9 * F, padL: padL };
  });

  /* ----- ma2a-2.8 Exempel 3: hur många måste säljas för en viss vinst? */
  window.HANDSKRIFT.registrera('ma2a-vinstkrav', function (cfg, F) {
    var T = V.mathTools(F), acts = T.acts, padL = T.padL, y;
    var tanke = V.mkTanke(T), vagg = !!cfg.vagg, ekvOp = V.mkEkvOp(T, vagg);
    var xw = padL + T.adv('50x-4 000=6 000') + 0.9 * F;
    tanke(20, [[['Vinst är intäkt minus kostnad.']], [['Den ska bli 6 000 kr.']]], 0);
    y = 240;
    k2rubrik(T, F, 'Vinsten när x kassar säljs', padL, y);
    T.str('V=75x-(4 000+25x)', padL, y);
    T.stepEnd();
    y += 2.6 * F;
    T.str('=75x-4 000-25x', padL, y);
    T.stepEnd();
    y += 2.6 * F;
    T.str('=50x-4 000', padL, y);
    T.stepEnd();
    y += 3.6 * F;
    k2rubrik(T, F, 'Vinsten ska vara 6 000 kr', padL, y);
    T.str('50x-4 000=6 000', padL, y);
    T.stepEnd();
    y = ekvOp(y, '+4 000', xw, '50x-4 000=6 000');
    T.str('50x=10 000', padL, y);
    T.stepEnd();
    y = ekvOp(y, '/50', xw, '50x=10 000');
    T.str('x=200', padL, y);
    T.stepEnd();
    y += 2.8 * F;
    svar(T, 'Svar: 200 kassar', padL, y);
    return { acts: acts, contentW: 620, lastBase: y + 0.9 * F, padL: padL, ekvval: 1 };
  });
  /* ================= ma2a kapitel 3: funktioner och parabler ================= */

  /* Ring i en grafs ände: ifylld (punkten hör till grafen) eller tom. */
  function k3ring(T, A, x, y, fylld, col) {
    if (fylld) { A.dot(x, y, col); return; }
    var cx = A.X(x), cy = A.Y(y), r = 5, p = [], i;
    for (i = 0; i <= 24; i++) p.push([cx + r * Math.cos(i * Math.PI / 12), cy + r * Math.sin(i * Math.PI / 12)]);
    T.acts.push({ kind: 'stroke', pts: p, color: col || null });
  }
  /* Streckad linje i blått mellan två punkter i koordinatsystemet. */
  function k3streck(T, A, x0, y0, x1, y1) {
    var p0 = [A.X(x0), A.Y(y0)], p1 = [A.X(x1), A.Y(y1)];
    var L = Math.sqrt(Math.pow(p1[0] - p0[0], 2) + Math.pow(p1[1] - p0[1], 2));
    var n = Math.max(3, Math.round(L / 9)), i;
    for (i = 0; i < n; i += 2) {
      T.acts.push({ kind: 'stroke', color: BLUE, pts: V.humanize([
        [p0[0] + (p1[0] - p0[0]) * i / n, p0[1] + (p1[1] - p0[1]) * i / n],
        [p0[0] + (p1[0] - p0[0]) * (i + 1) / n, p0[1] + (p1[1] - p0[1]) * (i + 1) / n]]) });
    }
  }
  function k3linje(T, p0, p1, col) { T.acts.push({ kind: 'stroke', pts: V.humanize([p0, p1]), color: col || null }); }

  /* ----- ma2a-3.1 Exempel 1: funktionsvärden ur en formel. Båda lägena. */
  window.HANDSKRIFT.registrera('ma2a-fxinsatt', function (cfg, F) {
    var T = V.mathTools(F), acts = T.acts, padL = T.padL, y;
    var tanke = V.mkTanke(T), vagg = !!cfg.vagg, ekvOp = V.mkEkvOp(T, vagg);
    var xw = padL + T.adv('3x-5=10') + 1.8 * F;
    tanke(20, [[['f(4) betyder att jag sätter']], [['in x=4 i stället för x.']]], 0);
    y = 240;
    k2rubrik(T, F, 'a) Sätter in x=4', padL, y);
    T.str('f(4)=3·4-5=12-5=7', padL, y);
    T.stepEnd();
    y += 2.8 * F;
    svar(T, 'Svar: f(4)=7', padL, y);
    tanke(y, [[['Ett negativt tal sätts in']], [['inom parentes.']]]);
    y += 4.4 * F;
    k2rubrik(T, F, 'b) Sätter in x=-2', padL, y);
    T.str('f(-2)=3·(-2)-5=-6-5=-11', padL, y);
    T.stepEnd();
    y += 2.8 * F;
    svar(T, 'Svar: f(-2)=-11', padL, y);
    tanke(y, [[['f(x)=10 betyder att uttrycket']], [['ska vara lika med 10.']]]);
    y += 4.4 * F;
    k2rubrik(T, F, 'c) Uttrycket ska vara 10', padL, y);
    T.str('3x-5=10', padL, y);
    T.stepEnd();
    y = ekvOp(y, '+5', xw, '3x-5=10');
    T.str('3x=15', padL, y);
    T.stepEnd();
    y = ekvOp(y, '/3', xw, '3x=15');
    T.str('x=5', padL, y);
    T.stepEnd();
    y += 2.8 * F;
    svar(T, 'Svar: x=5', padL, y);
    return { acts: acts, contentW: 620, lastBase: y + 0.9 * F, padL: padL, ekvval: 1 };
  });

  /* ----- ma2a-3.1 Exempel 2: läs av i grafen, f(x) = x² − 6x + 5 på
   * 0 ≤ x < 6 (samma graf som uppgiftens figur). Båda lägena. */
  window.HANDSKRIFT.registrera('ma2a-fxgraf', function (cfg, F) {
    var T = V.mathTools(F), acts = T.acts, padL = T.padL, y;
    var tanke = V.mkTanke(T), vagg = !!cfg.vagg, ekvOp = V.mkEkvOp(T, vagg);
    var f = function (x) { return x * x - 6 * x + 5; };
    var A = k2axlar(T, F, { ox: 108, oy: 216, u: 27, xmin: -1, xmax: 7, ymin: -5, ymax: 6, xsc: 1, ysc: 1,
      xs: k2steg(-1, 7, 1), ys: k2steg(-5, 6, 1), xt: [2, 3, 4, 6, 7], yt: [-5, -4, -3, -2, -1, 1, 2, 3, 4, 5, 6] });
    V.forritad(T, function () {
      A.rita();
      A.curve(f, 0, 6);
      k3ring(T, A, 0, 5, true, BLUE);
      k3ring(T, A, 6, 5, false, BLUE);
    });
    var xw = padL + T.adv('a+1=3') + 1.8 * F;
    y = A.oy + 5.5 * 27 + 1.2 * F;
    tanke(y, [[['f(4) är grafens y-värde']], [['där x=4.']]], 0);
    y += 4.4 * F;
    k2rubrik(T, F, 'a) Från x=4 till grafen, sedan till y-axeln', padL, y);
    k3streck(T, A, 4, -0.9, 4, -3);
    k3streck(T, A, 0, -3, 4, -3);
    A.dot(4, -3, BLUE);
    svar(T, 'Svar: f(4)=-3', padL, y);
    tanke(y, [[['Jag går vågrätt från y=-3']], [['och ser var grafen skärs.']]]);
    y += 4.4 * F;
    k2rubrik(T, F, 'b) Linjen y=-3 skär grafen två gånger', padL, y);
    k3streck(T, A, 4, -3, 5.6, -3);
    A.dot(2, -3, BLUE);
    svar(T, 'Svar: x=2 och x=4', padL, y);
    tanke(y, [[['y=-4 nås bara i lägsta punkten,']], [['där x=3. Parentesen ska bli 3.']]]);
    y += 4.4 * F;
    k2rubrik(T, F, 'c) Grafen når y=-4 bara där x=3', padL, y);
    A.dot(3, -4, BLUE);
    T.str('a+1=3', padL, y);
    T.stepEnd();
    y = ekvOp(y, '-1', xw, 'a+1=3');
    T.str('a=2', padL, y);
    T.stepEnd();
    y += 2.8 * F;
    svar(T, 'Svar: a=2', padL, y);
    tanke(y, [[['Ifylld ring vid x=0 är med,']], [['tom ring vid x=6 är inte med.']]]);
    y += 4.4 * F;
    y = k2svarRader(T, ['Svar: Definitionsmängd 0≤x<6,', 'värdemängd -4≤f(x)≤5'], padL, y, F);
    return { acts: acts, contentW: 640, lastBase: y + 0.9 * F, padL: padL, ekvval: 1 };
  });

  /* ----- ma2a-3.1 Exempel 3: definitions- och värdemängd i ett
   * sammanhang (13 programvarianter, tabellen DEFMANGD). */
  window.HANDSKRIFT.registrera('ma2a-defmangd', function (cfg, F) {
    var d = variant(DEFMANGD, cfg);
    var T = V.mathTools(F), acts = T.acts, padL = T.padL, y = 200;
    var tanke = V.mkTanke(T), fv = d.fn + '(' + d.v + ')';
    tanke(20, [[['Jag sätter in ' + d.v + '=' + d.X + ' i formeln.']]], 0);
    k2rubrik(T, F, 'a) Sätter in ' + d.v + '=' + d.X, padL, y);
    T.str(d.fn + '(' + d.X + ')=' + d.F + d.op + d.ar + '·' + d.X, padL, y);
    T.stepEnd();
    y += 2.6 * F;
    T.str('=' + d.F + d.op + d.rX + '=' + d.Y, padL, y);
    T.stepEnd();
    y += 2.8 * F;
    y = k2svarRader(T, ['Svar: ' + d.fn + '(' + d.X + ')=' + d.Y, d.ts], padL, y, F);
    tanke(y, [[[d.tb1]], [[d.tb2]]]);
    y += 4.4 * F;
    k2rubrik(T, F, 'b) Tillåtna värden på ' + d.v, padL, y);
    svar(T, 'Svar: 0≤' + d.v + '≤' + d.max, padL, y);
    tanke(y, [[[d.okar ? 'Värdet ökar när ' + d.v + ' ökar,' : 'Värdet minskar när ' + d.v + ' ökar,']],
      [['så ändpunkterna ger gränserna.']]]);
    y += 4.4 * F;
    k2rubrik(T, F, 'c) Värdena i ändpunkterna', padL, y);
    T.str(d.fn + '(0)=' + d.F, padL, y);
    T.stepEnd();
    y += 2.6 * F;
    T.str(d.fn + '(' + d.max + ')=' + d.F + d.op + d.ar + '·' + d.max + '=' + d.Ymax, padL, y);
    T.stepEnd();
    y += 2.8 * F;
    svar(T, 'Svar: ' + d.lo + '≤' + fv + '≤' + d.hi, padL, y);
    return { acts: acts, contentW: 620, lastBase: y + 0.9 * F, padL: padL };
  });

  /* ----- ma2a-3.2 Exempel 1: läs av i grafen, f(x) = −x² + 6x − 5 på
   * 0 ≤ x ≤ 6 (samma graf som uppgiftens figur). */
  window.HANDSKRIFT.registrera('ma2a-parabelavlas', function (cfg, F) {
    var T = V.mathTools(F), acts = T.acts, padL = T.padL, y, xx;
    var tanke = V.mkTanke(T);
    var f = function (x) { return -x * x + 6 * x - 5; };
    var A = k2axlar(T, F, { ox: 108, oy: 189, u: 27, xmin: -1, xmax: 7, ymin: -6, ymax: 5, xsc: 1, ysc: 1,
      xs: k2steg(-1, 7, 1), ys: k2steg(-6, 5, 1), xt: [2, 4, 6, 7], yt: [-6, -5, -4, -3, -2, -1, 1, 2, 3, 4, 5] });
    V.forritad(T, function () {
      A.rita();
      A.curve(f, 0, 6);
    });
    y = A.oy + 6.5 * 27 + 1.2 * F;
    tanke(y, [[['Nollställena är där grafen']], [['skär x-axeln.']]], 0);
    y += 4.4 * F;
    k2rubrik(T, F, 'a) Grafen skär x-axeln två gånger', padL, y);
    A.dot(1, 0, BLUE);
    A.dot(5, 0, BLUE);
    svar(T, 'Svar: x=1 och x=5', padL, y);
    tanke(y, [[['Symmetrilinjen ligger mitt']], [['emellan nollställena.']]]);
    y += 4.4 * F;
    k3streck(T, A, 3, -6, 3, 4.6);
    xx = T.str('b) x_s=', padL, y);
    xx = T.fracH('1+5', '2', xx, y);
    T.str('=3', xx, y);
    T.stepEnd();
    y += 3.0 * F;
    svar(T, 'Svar: x=3', padL, y);
    tanke(y, [[['Maximipunkten ligger på']], [['symmetrilinjen, där y=4.']]]);
    y += 4.4 * F;
    k2rubrik(T, F, 'c) Högsta punkten', padL, y);
    A.dot(3, 4, BLUE);
    svar(T, 'Svar: (3, 4)', padL, y);
    tanke(y, [[['Det största värdet är']], [['maximipunktens y-värde.']]]);
    y += 4.4 * F;
    k2rubrik(T, F, 'd) Maximipunktens y-värde', padL, y);
    svar(T, 'Svar: 4', padL, y);
    return { acts: acts, contentW: 640, lastBase: y + 0.9 * F, padL: padL };
  });

  /* ----- ma2a-3.2 Exempel 2: nollställen, symmetrilinje och extrempunkt
   * ur formeln f(x) = x² − 6x + 5. */
  window.HANDSKRIFT.registrera('ma2a-parabelalg', function (cfg, F) {
    var T = V.mathTools(F), acts = T.acts, padL = T.padL, y = 200, xx;
    var tanke = V.mkTanke(T);
    tanke(20, [[['Nollställena är där f(x)=0.']]], 0);
    k2rubrik(T, F, 'a) Sätter funktionen lika med noll', padL, y);
    T.str('x^2-6x+5=0', padL, y);
    T.stepEnd();
    y += 4.6 * F;
    y = pqRader(T, F, padL, y, { rubrik: 'pq-formeln med p=-6 och q=5', m: '3', inre: '3^2-5', v: '4', r: '2',
      x1: 'x_1=3+2=5', x2: 'x_2=3-2=1' }, tanke);
    y += 2.8 * F;
    svar(T, 'Svar: x=1 och x=5', padL, y);
    tanke(y, [[['Symmetrilinjen ligger mitt']], [['emellan nollställena.']]]);
    y += 4.4 * F;
    xx = T.str('b) x_s=', padL, y);
    xx = T.fracH('1+5', '2', xx, y);
    T.str('=3', xx, y);
    T.stepEnd();
    y += 3.0 * F;
    svar(T, 'Svar: x=3', padL, y);
    tanke(y, [[['Extrempunkten ligger på']], [['symmetrilinjen: sätt in x=3.']]]);
    y += 4.4 * F;
    k2rubrik(T, F, 'c) Sätter in x=3', padL, y);
    T.str('f(3)=3^2-6·3+5', padL, y);
    T.stepEnd();
    y += 2.6 * F;
    T.str('=9-18+5=-4', padL, y);
    T.stepEnd();
    tanke(y, [[['Talet framför x^2 är positivt,']], [['så parabeln har en minimipunkt.']]]);
    y += 4.4 * F;
    svar(T, 'Svar: Minimipunkten (3, -4)', padL, y);
    return { acts: acts, contentW: 620, lastBase: y + 0.9 * F, padL: padL };
  });

  /* ----- ma2a-3.2 Exempel 3: tre punkter, symmetrin ger svaret. Pennan
   * prickar in punkterna och skissar parabeln y = −0,5(x + 1)(x − 4),
   * den enda som går genom alla tre. */
  window.HANDSKRIFT.registrera('ma2a-trepunkt', function (cfg, F) {
    var T = V.mathTools(F), acts = T.acts, padL = T.padL, y, xx;
    var tanke = V.mkTanke(T);
    tanke(20, [[['Jag prickar in punkterna']], [['i ett koordinatsystem.']]], 0);
    var A = k2axlar(T, F, { ox: 162, oy: 405, u: 54, xmin: -2, xmax: 5, ymin: -1, ymax: 4, xsc: 1, ysc: 1,
      xs: k2steg(-2, 5, 1), ys: k2steg(-1, 4, 1), xt: [-2, -1, 1, 2, 3, 4, 5], yt: [-1, 1, 2, 3, 4] });
    A.rita();
    T.stepEnd();
    A.dot(-1, 0, BLUE); A.tag(-1, 0, '(-1, 0)', -46, -12, BLUE);
    A.dot(0, 2, BLUE); A.tag(0, 2, '(0, 2)', 12, 22, BLUE);
    A.dot(4, 0, BLUE); A.tag(4, 0, '(4, 0)', 6, -12, BLUE);
    T.stepEnd();
    y = A.oy + 1.5 * 54 + 1.2 * F;
    tanke(y, [[['Där x=0 är f(0)=c.']]], 0);
    y += 3.4 * F;
    k2rubrik(T, F, 'a) Punkten (0, 2) ligger på y-axeln', padL, y);
    svar(T, 'Svar: c=2', padL, y);
    tanke(y, [[['(-1, 0) och (4, 0) är nollställen.']], [['Symmetrilinjen ligger mitt emellan.']]]);
    y += 4.4 * F;
    k3streck(T, A, 1.5, -1, 1.5, 3.8);
    xx = T.str('b) x_s=', padL, y);
    xx = T.fracH('-1+4', '2', xx, y);
    T.str('=1,5', xx, y);
    T.stepEnd();
    y += 3.0 * F;
    svar(T, 'Svar: x=1,5', padL, y);
    tanke(y, [[['Grafen går upp till (0, 2) och']], [['ned igen: den har en topp.']]]);
    y += 4.4 * F;
    A.curve(function (x) { return -0.5 * (x + 1) * (x - 4); }, -1.3, 4.3);
    k2rubrik(T, F, 'c) Parabeln har en maximipunkt', padL, y);
    y = k2svarRader(T, ['Svar: a är negativt, eftersom', 'parabeln har en maximipunkt.'], padL, y, F);
    return { acts: acts, contentW: 640, lastBase: y + 0.9 * F, padL: padL };
  });

  /* ----- ma2a-3.3 Exempel 1: största arean mot en vägg (13
   * programvarianter, tabellen MAXHAGE). Båda redovisningslägena. */
  window.HANDSKRIFT.registrera('ma2a-maxhage', function (cfg, F) {
    var d = variant(MAXHAGE, cfg);
    var T = V.mathTools(F), acts = T.acts, padL = T.padL, y, xx;
    var tanke = V.mkTanke(T), vagg = !!cfg.vagg, ekvOp = V.mkEkvOp(T, vagg);
    var e2 = d.L + '-2x=0', xw = padL + T.adv(e2) + 1.8 * F;
    /* skiss: väggen överst med streckning, området under den */
    var w0 = padL + 30, w1 = padL + 330, wy = 70, r0 = padL + 90, r1 = padL + 270, ry = 170, i;
    k3linje(T, [w0, wy], [w1, wy]);
    for (i = w0 + 6; i < w1; i += 16) k3linje(T, [i, wy - 1], [i + 10, wy - 11]);
    T.str(d.kort, (w0 + w1) / 2 - T.adv(d.kort, 0.5) / 2, wy - 18, null, 0.5);
    T.pause(200);
    k3linje(T, [r0, wy], [r0, ry]);
    k3linje(T, [r0, ry], [r1, ry]);
    k3linje(T, [r1, ry], [r1, wy]);
    T.str('x', r0 - 12 - T.adv('x', 0.55), (wy + ry) / 2 + 8, BLUE, 0.55);
    T.str('x', r1 + 12, (wy + ry) / 2 + 8, BLUE, 0.55);
    var lt = d.L + '-2x';
    T.str(lt, (r0 + r1) / 2 - T.adv(lt, 0.55) / 2, ry + 0.9 * F, BLUE, 0.55);
    T.stepEnd();
    y = 270;
    k2rubrik(T, F, 'a) Arean är längd gånger bredd', padL, y);
    svar(T, 'Svar: A(x)=x(' + d.L + '-2x)', padL, y);
    tanke(y, [[['Arean är noll när någon']], [['av faktorerna är noll.']]]);
    y += 4.4 * F;
    k2rubrik(T, F, 'b) Nollställen', padL, y);
    T.str('x=0  eller  ' + e2, padL, y);
    T.stepEnd();
    y += 3.6 * F;
    k2rubrik(T, F, 'Löser den andra ekvationen', padL, y);
    T.str(e2, padL, y);
    T.stepEnd();
    y = ekvOp(y, '+2x', xw, e2);
    T.str(d.L + '=2x', padL, y);
    T.stepEnd();
    y = ekvOp(y, '/2', xw, d.L + '=2x');
    T.str(d.h + '=x', padL, y);
    T.stepEnd();
    tanke(y, [[['Symmetrilinjen ligger mitt']], [['emellan 0 och ' + d.h + '.']]]);
    y += 4.6 * F;
    xx = T.str('x_s=', padL, y);
    xx = T.fracH('0+' + d.h, '2', xx, y);
    T.str('=' + d.q, xx, y);
    T.stepEnd();
    tanke(y, [[['Talet framför x^2 blir -2, så']], [['arean är störst på symmetrilinjen.']]], 1.2);
    y += 5.4 * F;
    T.str('A(' + d.q + ')=' + d.q + '(' + d.L + '-2·' + d.q + ')', padL, y);
    T.stepEnd();
    y += 2.6 * F;
    T.str('=' + d.q + '·' + d.h + '=' + d.A, padL, y);
    T.stepEnd();
    y += 2.8 * F;
    y = k2svarRader(T, ['Svar: ' + d.A + ' m^2, med sidorna', d.q + ' m och ' + d.h + ' m'], padL, y, F);
    return { acts: acts, contentW: 640, lastBase: y + 0.9 * F, padL: padL, ekvval: 1 };
  });

  /* ----- ma2a-3.3 Exempel 2: priset som ger störst intäkt. Båda lägena. */
  window.HANDSKRIFT.registrera('ma2a-maxintakt', function (cfg, F) {
    var T = V.mathTools(F), acts = T.acts, padL = T.padL, y, xx;
    var tanke = V.mkTanke(T), vagg = !!cfg.vagg, ekvOp = V.mkEkvOp(T, vagg);
    var xw = padL + T.adv('200-5x=0') + 1.8 * F;
    tanke(20, [[['Intäkt är pris gånger antal.']], [['Båda ändras när priset höjs.']]], 0);
    y = 240;
    k2rubrik(T, F, 'a) Pris gånger antal', padL, y);
    svar(T, 'Svar: I(x)=(20+x)(200-5x)', padL, y);
    tanke(y, [[['Intäkten är noll när någon']], [['av faktorerna är noll.']]]);
    y += 4.4 * F;
    k2rubrik(T, F, 'b) Första faktorn är noll', padL, y);
    T.str('20+x=0', padL, y);
    T.stepEnd();
    y = ekvOp(y, '-20', xw, '20+x=0');
    T.str('x=-20', padL, y);
    T.stepEnd();
    y += 3.6 * F;
    k2rubrik(T, F, 'Andra faktorn är noll', padL, y);
    T.str('200-5x=0', padL, y);
    T.stepEnd();
    y = ekvOp(y, '+5x', xw, '200-5x=0');
    T.str('200=5x', padL, y);
    T.stepEnd();
    y = ekvOp(y, '/5', xw, '200=5x');
    T.str('40=x', padL, y);
    T.stepEnd();
    tanke(y, [[['Symmetrilinjen ligger mitt']], [['emellan -20 och 40.']]]);
    y += 4.6 * F;
    xx = T.str('x_s=', padL, y);
    xx = T.fracH('-20+40', '2', xx, y);
    T.str('=10', xx, y);
    T.stepEnd();
    y += 3.6 * F;
    k2rubrik(T, F, 'Priset höjs med 10 kr, till 30 kr', padL, y);
    T.str('I(10)=(20+10)(200-5·10)', padL, y);
    T.stepEnd();
    y += 2.6 * F;
    T.str('=30·150=4 500', padL, y);
    T.stepEnd();
    y += 2.8 * F;
    y = k2svarRader(T, ['Svar: Priset 30 kr ger den', 'största intäkten, 4 500 kr.'], padL, y, F);
    return { acts: acts, contentW: 620, lastBase: y + 0.9 * F, padL: padL, ekvval: 1 };
  });

  /* ----- ma2a-3.3 Exempel 3: portalen, en parabel ur bredd och höjd.
   * Pennan lägger in koordinatsystemet med origo vid vänstra foten och
   * ritar bågen y = −0,2x(x − 10). Båda lägena. */
  window.HANDSKRIFT.registrera('ma2a-portal', function (cfg, F) {
    var T = V.mathTools(F), acts = T.acts, padL = T.padL, y;
    var tanke = V.mkTanke(T), vagg = !!cfg.vagg, ekvOp = V.mkEkvOp(T, vagg);
    var g = function (x) { return -0.2 * x * (x - 10); };
    var xw = padL + T.adv('k·5·(5-10)=5') + 1.8 * F;
    var A = k2axlar(T, F, { ox: 81, oy: 216, u: 27, xmin: 0, xmax: 11, ymin: 0, ymax: 5, xsc: 1, ysc: 1,
      xs: k2steg(1, 11, 1), ys: k2steg(1, 5, 1), xt: [2, 4, 6, 8, 10], yt: [1, 2, 3, 4, 5], xu: 'm', yu: 'm' });
    A.rita();
    A.curve(g, 0, 10);
    A.dot(5, 5, BLUE);
    T.stepEnd();
    y = A.oy + 3.6 * F;
    tanke(y - 1.6 * F, [[['Origo vid vänstra foten: bågen skär']], [['x-axeln där x=0 och x=10.']]], 0);
    y += 3.2 * F;
    k2rubrik(T, F, 'a) Nollställen 0 och 10', padL, y);
    T.str('y=k·x(x-10)', padL, y);
    T.stepEnd();
    tanke(y, [[['Mitt på, där x=5, är']], [['höjden 5 m.']]]);
    y += 4.6 * F;
    k2rubrik(T, F, 'Sätter in x=5 och y=5', padL, y);
    T.str('k·5·(5-10)=5', padL, y);
    T.stepEnd();
    y += 2.6 * F;
    T.str('-25k=5', padL, y);
    T.stepEnd();
    y = ekvOp(y, '/(-25)', xw, '-25k=5');
    T.str('k=-0,2', padL, y);
    T.stepEnd();
    y += 2.8 * F;
    svar(T, 'Svar: y=-0,2x(x-10)', padL, y);
    y += 4.0 * F;
    k2rubrik(T, F, 'b) Sätter in x=2', padL, y);
    A.dot(2, g(2), BLUE);
    T.str('y=-0,2·2·(2-10)', padL, y);
    T.stepEnd();
    y += 2.6 * F;
    T.str('=-0,4·(-8)=3,2', padL, y);
    T.stepEnd();
    y += 2.8 * F;
    svar(T, 'Svar: 3,2 m', padL, y);
    tanke(y, [[['Bågen är symmetrisk kring x=5,']], [['så höjden är 3,2 m även i x=8.']]]);
    y += 4.4 * F;
    k3streck(T, A, 2, g(2), 8, g(8));
    A.dot(8, g(8), BLUE);
    k2rubrik(T, F, 'c) Från x=2 till x=8', padL, y);
    T.str('8-2=6', padL, y);
    T.stepEnd();
    y += 2.8 * F;
    svar(T, 'Svar: 6 m', padL, y);
    return { acts: acts, contentW: 640, lastBase: y + 0.9 * F, padL: padL, ekvval: 1 };
  });

  /* ================= ma2a-3.4: digitala verktyg ================= */

  /* ----- ma2a-3.4 Exempel 1: andragradsekvation med Nollställen. */
  window.HANDSKRIFT.registrera('ma2a-ggbnollst', function (cfg, F) {
    var T = V.mathTools(F), acts = T.acts, padL = T.padL, y = 240;
    var tanke = V.mkTanke(T);
    tanke(20, [[['Lösningarna till ekvationen']], [['är funktionens nollställen.']]], 0);
    k2rubrik(T, F, 'Skriver in vänsterledet i GeoGebra', padL, y);
    T.str('f(x)=2x^2-5x-4', padL, y);
    T.stepEnd();
    y += 3.6 * F;
    k2rubrik(T, F, 'Nollställen(f) ger', padL, y);
    T.str('x≈-0,64 och x≈3,14', padL, y);
    T.stepEnd();
    tanke(y, [[['Verktyget avrundar, så']], [['jag skriver ≈.']]]);
    y += 4.4 * F;
    svar(T, 'Svar: x_1≈-0,64 och x_2≈3,14', padL, y);
    return { acts: acts, contentW: 620, lastBase: y + 0.9 * F, padL: padL };
  });

  /* ----- ma2a-3.4 Exempel 2: vinsten och priset (13 varianter). */
  window.HANDSKRIFT.registrera('ma2a-ggbvinst', function (cfg, F) {
    var d = variant(GGBVINST, cfg);
    var T = V.mathTools(F), acts = T.acts, padL = T.padL, y = 240;
    var tanke = V.mkTanke(T);
    tanke(20, [[['Grafen vänder nedåt, så den']], [['har en högsta punkt.']]], 0);
    k2rubrik(T, F, 'a) Skriver in funktionen i GeoGebra', padL, y);
    T.str('V(x)=' + d.V, padL, y);
    T.stepEnd();
    y += 3.6 * F;
    k2rubrik(T, F, 'Extrempunkt(V) ger punkten', padL, y);
    T.str('(' + d.p + ', ' + d.M + ')', padL, y);
    T.stepEnd();
    y += 2.8 * F;
    y = k2svarRader(T, ['Svar: Priset ' + d.p + ' kr ger störst vinst,', d.M + ' kr ' + d.per], padL, y, F);
    tanke(y, [[['Vinst betyder att V(x)>0,']], [['alltså mellan nollställena.']]]);
    y += 4.4 * F;
    k2rubrik(T, F, 'b) Nollställen(V) ger', padL, y);
    T.str('x_1≈' + d.x1 + ' och x_2≈' + d.x2, padL, y);
    T.stepEnd();
    y += 2.8 * F;
    y = k2svarRader(T, ['Svar: Priser mellan cirka ' + d.k1 + ' kr', 'och ' + d.k2 + ' kr ger vinst'], padL, y, F);
    return { acts: acts, contentW: 620, lastBase: y + 0.9 * F, padL: padL };
  });

  /* ----- ma2a-3.4 Exempel 3: en kastad boll med tre kommandon. */
  window.HANDSKRIFT.registrera('ma2a-ggbboll', function (cfg, F) {
    var T = V.mathTools(F), acts = T.acts, padL = T.padL, y = 240;
    var tanke = V.mkTanke(T);
    tanke(20, [[['GeoGebra använder x i']], [['stället för t.']]], 0);
    k2rubrik(T, F, 'Skriver in funktionen i GeoGebra', padL, y);
    T.str('h(x)=-4,9x^2+12x+1,5', padL, y);
    T.stepEnd();
    y += 3.6 * F;
    k2rubrik(T, F, 'a) Högsta punkten: Extrempunkt(h) ger', padL, y);
    T.str('x≈1,22 och h(x)≈8,85', padL, y);
    T.stepEnd();
    y += 2.8 * F;
    svar(T, 'Svar: 8,8 m', padL, y);
    tanke(y, [[['Höjden 6 m: jag skriver in']], [['g(x)=6 och söker skärningen.']]]);
    y += 4.4 * F;
    k2rubrik(T, F, 'b) Skriver in g(x)=6. Skärning(h, g) ger', padL, y);
    T.str('x≈0,46 och x≈1,99', padL, y);
    T.stepEnd();
    y += 2.8 * F;
    svar(T, 'Svar: Efter 0,5 s och efter 2,0 s', padL, y);
    tanke(y, [[['I marken är höjden 0.']]]);
    y += 4.4 * F;
    k2rubrik(T, F, 'c) Höjden är noll: Nollställen(h) ger', padL, y);
    T.str('x≈-0,12 och x≈2,57', padL, y);
    T.stepEnd();
    tanke(y, [[['En negativ tid är före']], [['kastet, så den stryks.']]]);
    y += 4.4 * F;
    svar(T, 'Svar: Efter 2,6 s', padL, y);
    return { acts: acts, contentW: 620, lastBase: y + 0.9 * F, padL: padL };
  });

  /* ================= ma2a-4.1: potenslagarna ================= */

  /* Rad som börjar med en deluppgiftsbokstav: regelnoten över uttrycket. */
  function k4regelRad(T, F, regel, bokstav, rad, x, y) {
    var x0 = T.str(bokstav, x, y);
    var n = regelNot(T, F, regel, x0, y - 1.45 * F);
    T.str(rad, x0, y);
    regelGom(T, n);
    T.stepEnd();
  }

  /* ----- ma2a-4.1 Exempel 1: en lag per deluppgift. */
  window.HANDSKRIFT.registrera('ma2a-potlagar', function (cfg, F) {
    var T = V.mathTools(F), acts = T.acts, padL = T.padL, y = 240, xx, x0, n;
    var tanke = V.mkTanke(T);
    tanke(20, [[['Samma bas: jag räknar']], [['med exponenterna.']]], 0);
    k4regelRad(T, F, 'a^x·a^y=a^(^x^+^y^)', 'a) ', 'x^3·x^5=x^(^3^+^5^)=x^8', padL, y);
    y += 2.8 * F;
    svar(T, 'Svar: x^8', padL, y);
    y += 5.0 * F;
    x0 = T.str('b) ', padL, y);
    n = regelNot(T, F, 'a^x/a^y=a^(^x^-^y^)', x0, y - 2.1 * F);
    xx = T.fracH('y^9', 'y^4', x0, y);
    T.str('=y^(^9^-^4^)=y^5', xx, y);
    regelGom(T, n);
    T.stepEnd();
    y += 3.0 * F;
    svar(T, 'Svar: y^5', padL, y);
    y += 4.4 * F;
    k4regelRad(T, F, '(a^x)^y=a^(^x^·^y^)', 'c) ', '(a^2)^4=a^(^2^·^4^)=a^8', padL, y);
    y += 2.8 * F;
    svar(T, 'Svar: a^8', padL, y);
    tanke(y, [[['Också talet 2 ska upphöjas.']]]);
    y += 4.4 * F;
    k4regelRad(T, F, '(a·b)^x=a^x·b^x', 'd) ', '(2x)^3=2^3·x^3=8x^3', padL, y);
    y += 2.8 * F;
    svar(T, 'Svar: 8x^3', padL, y);
    return { acts: acts, contentW: 620, lastBase: y + 0.9 * F, padL: padL };
  });

  /* ----- ma2a-4.1 Exempel 2: flera lagar, en per rad. */
  window.HANDSKRIFT.registrera('ma2a-potforenkla', function (cfg, F) {
    var T = V.mathTools(F), acts = T.acts, padL = T.padL, y = 250, xx, n;
    var tanke = V.mkTanke(T);
    tanke(20, [[['Jag använder en lag i taget.']]], 0);
    xx = T.fracH('(3x^2)^3·x', '9x^4', padL, y);
    xx = T.str('=', xx, y);
    T.stepEnd();
    n = regelNot(T, F, '(a·b)^x=a^x·b^x', xx, y - 2.1 * F);
    T.fracH('3^3·(x^2)^3·x', '9x^4', xx, y);
    regelGom(T, n);
    T.stepEnd();
    tanke(y + 0.6 * F, [[['3^3=27, och i (x^2)^3']], [['multipliceras exponenterna.']]]);
    y += 5.4 * F;
    xx = T.str('=', padL, y);
    n = regelNot(T, F, '(a^x)^y=a^(^x^·^y^)', xx, y - 2.1 * F);
    T.fracH('27x^6·x', '9x^4', xx, y);
    regelGom(T, n);
    T.stepEnd();
    tanke(y + 0.6 * F, [[['x är x^1, så exponenterna']], [['blir 6+1=7.']]]);
    y += 5.4 * F;
    xx = T.str('=', padL, y);
    n = regelNot(T, F, 'a^x·a^y=a^(^x^+^y^)', xx, y - 2.1 * F);
    T.fracH('27x^7', '9x^4', xx, y);
    regelGom(T, n);
    T.stepEnd();
    tanke(y + 0.6 * F, [[['Talen delas för sig: 27/9=3.']]]);
    y += 5.0 * F;
    xx = T.str('=', padL, y);
    n = regelNot(T, F, 'a^x/a^y=a^(^x^-^y^)', xx, y - 1.45 * F);
    T.str('3x^(^7^-^4^)=3x^3', xx, y);
    regelGom(T, n);
    T.stepEnd();
    y += 2.8 * F;
    svar(T, 'Svar: 3x^3', padL, y);
    return { acts: acts, contentW: 620, lastBase: y + 0.9 * F, padL: padL };
  });

  /* ----- ma2a-4.1 Exempel 3: räkna utan räknare, och en exponent.
   * Båda redovisningslägena. */
  window.HANDSKRIFT.registrera('ma2a-potrakna', function (cfg, F) {
    var T = V.mathTools(F), acts = T.acts, padL = T.padL, y = 250, xx, x0, n;
    var tanke = V.mkTanke(T), vagg = !!cfg.vagg, ekvOp = V.mkEkvOp(T, vagg);
    var xw = padL + T.adv('x+4=10') + 1.8 * F;
    tanke(20, [[['Samma bas: exponenterna']], [['subtraheras.']]], 0);
    x0 = T.str('a) ', padL, y);
    n = regelNot(T, F, 'a^x/a^y=a^(^x^-^y^)', x0, y - 2.1 * F);
    xx = T.fracH('2^1^0', '2^7', x0, y);
    T.str('=2^(^1^0^-^7^)=2^3=8', xx, y);
    regelGom(T, n);
    T.stepEnd();
    y += 3.0 * F;
    svar(T, 'Svar: 8', padL, y);
    tanke(y, [[['Lika exponenter: jag använder']], [['lagen baklänges.']]]);
    y += 4.6 * F;
    k4regelRad(T, F, 'a^x·b^x=(a·b)^x', 'b) ', '5^3·2^3=(5·2)^3=10^3=1 000', padL, y);
    y += 2.8 * F;
    svar(T, 'Svar: 1 000', padL, y);
    y += 4.4 * F;
    k2rubrik(T, F, 'c) Skriver vänsterledet som en potens', padL, y);
    T.str('3^x·3^4=3^1^0', padL, y);
    T.stepEnd();
    y += 2.8 * F;
    n = regelNot(T, F, 'a^x·a^y=a^(^x^+^y^)', padL, y - 1.45 * F);
    T.str('3^(^x^+^4^)=3^1^0', padL, y);
    regelGom(T, n);
    T.stepEnd();
    y += 3.4 * F;
    k2rubrik(T, F, 'Samma bas, så exponenterna är lika', padL, y);
    T.str('x+4=10', padL, y);
    T.stepEnd();
    y = ekvOp(y, '-4', xw, 'x+4=10');
    T.str('x=6', padL, y);
    T.stepEnd();
    y += 2.8 * F;
    svar(T, 'Svar: x=6', padL, y);
    return { acts: acts, contentW: 620, lastBase: y + 0.9 * F, padL: padL, ekvval: 1 };
  });

  /* ================= ma2a-4.2–4.4: potenser och potensekvationer ================= */

  /* ----- ma2a-4.2 Exempel 1: exponenten noll och negativa exponenter. */
  window.HANDSKRIFT.registrera('ma2a-potneg', function (cfg, F) {
    var T = V.mathTools(F), acts = T.acts, padL = T.padL, y = 250, xx, x0, n;
    var tanke = V.mkTanke(T);
    tanke(20, [[['Exponenten noll ger alltid 1.']]], 0);
    k4regelRad(T, F, 'a^0=1', 'a) ', '5^0=1', padL, y);
    y += 2.8 * F;
    svar(T, 'Svar: 1', padL, y);
    tanke(y, [[['En negativ exponent betyder']], [['ett genom potensen.']]]);
    y += 5.0 * F;
    x0 = T.str('b) ', padL, y);
    n = regelNot(T, F, 'a^-^n=1/a^n', x0, y - 2.1 * F);
    xx = T.str('2^-^3=', x0, y);
    xx = T.fracH('1', '2^3', xx, y);
    xx = T.str('=', xx, y);
    T.fracH('1', '8', xx, y);
    regelGom(T, n);
    T.stepEnd();
    y += 3.4 * F;
    svarBrak(T, 'Svar: ', '1', '8', padL, y, F);
    y += 5.0 * F;
    xx = T.str('c) 10^-^2=', padL, y);
    xx = T.fracH('1', '10^2', xx, y);
    xx = T.str('=', xx, y);
    xx = T.fracH('1', '100', xx, y);
    T.str('=0,01', xx, y);
    T.stepEnd();
    y += 3.2 * F;
    svar(T, 'Svar: 0,01', padL, y);
    return { acts: acts, contentW: 620, lastBase: y + 0.9 * F, padL: padL };
  });

  /* ----- ma2a-4.2 Exempel 2: exponenter i bråkform. */
  window.HANDSKRIFT.registrera('ma2a-potrat', function (cfg, F) {
    var T = V.mathTools(F), acts = T.acts, padL = T.padL, y = 250, xx;
    var tanke = V.mkTanke(T);
    tanke(20, [[['Exponenten 1/2 är roten ur.']]], 0);
    xx = T.str('a) 25^1^/^2=', padL, y);
    xx = T.rot('25', xx + 0.15 * F, y);
    T.str('=5', xx, y);
    T.stepEnd();
    y += 2.8 * F;
    svar(T, 'Svar: 5', padL, y);
    tanke(y, [[['Vilket tal upphöjt till 3']], [['blir 8? Jo, 2^3=8.']]]);
    y += 4.6 * F;
    T.str('b) 8^1^/^3=2', padL, y);
    T.stepEnd();
    y += 2.8 * F;
    svar(T, 'Svar: 2', padL, y);
    y += 5.0 * F;
    xx = T.str('c) 8^-^1^/^3=', padL, y);
    xx = T.fracH('1', '8^1^/^3', xx, y);
    xx = T.str('=', xx, y);
    T.fracH('1', '2', xx, y);
    T.stepEnd();
    y += 3.4 * F;
    svarBrak(T, 'Svar: ', '1', '2', padL, y, F);
    tanke(y + 2.0 * F, [[['Först fjärde roten, 2^4=16,']], [['sedan upphöjt till 3.']]]);
    y += 6.4 * F;
    T.str('d) 16^3^/^4=(16^1^/^4)^3=2^3=8', padL, y);
    T.stepEnd();
    y += 2.8 * F;
    svar(T, 'Svar: 8', padL, y);
    return { acts: acts, contentW: 620, lastBase: y + 0.9 * F, padL: padL };
  });

  /* ----- ma2a-4.2 Exempel 3: lagarna med negativa exponenter och bråk. */
  window.HANDSKRIFT.registrera('ma2a-potforenkla2', function (cfg, F) {
    var T = V.mathTools(F), acts = T.acts, padL = T.padL, y = 250, xx, x0, n;
    var tanke = V.mkTanke(T);
    tanke(20, [[['Samma lagar som förut, också']], [['med negativa exponenter.']]], 0);
    k4regelRad(T, F, 'a^x·a^y=a^(^x^+^y^)', 'a) ', 'x^5·x^-^2=x^(^5^+^(^-^2^)^)=x^3', padL, y);
    y += 2.8 * F;
    svar(T, 'Svar: x^3', padL, y);
    y += 4.4 * F;
    k4regelRad(T, F, '(a^x)^y=a^(^x^·^y^)', 'b) ', '(x^1^/^2)^4=x^(^1^/^2^·^4^)=x^2', padL, y);
    y += 2.8 * F;
    svar(T, 'Svar: x^2', padL, y);
    tanke(y, [[['Minus ett negativt tal']], [['blir plus.']]]);
    y += 5.0 * F;
    x0 = T.str('c) ', padL, y);
    n = regelNot(T, F, 'a^x/a^y=a^(^x^-^y^)', x0, y - 2.1 * F);
    xx = T.fracH('a^2', 'a^-^3', x0, y);
    T.str('=a^(^2^-^(^-^3^)^)=a^5', xx, y);
    regelGom(T, n);
    T.stepEnd();
    y += 3.2 * F;
    svar(T, 'Svar: a^5', padL, y);
    return { acts: acts, contentW: 620, lastBase: y + 0.9 * F, padL: padL };
  });

  /* ----- ma2a-4.3 Exempel 1: funktionsvärden. */
  window.HANDSKRIFT.registrera('ma2a-potfvarde', function (cfg, F) {
    var T = V.mathTools(F), acts = T.acts, padL = T.padL, y = 240;
    var tanke = V.mkTanke(T);
    tanke(20, [[['Bara x upphöjs, inte talet 2.']]], 0);
    k2rubrik(T, F, 'a) Sätter in x=3', padL, y);
    T.str('f(3)=2·3^3=2·27=54', padL, y);
    T.stepEnd();
    y += 2.8 * F;
    svar(T, 'Svar: 54', padL, y);
    y += 4.4 * F;
    k2rubrik(T, F, 'b) Sätter in x=0,5', padL, y);
    T.str('f(0,5)=2·0,5^3=2·0,125=0,25', padL, y);
    T.stepEnd();
    y += 2.8 * F;
    svar(T, 'Svar: 0,25', padL, y);
    return { acts: acts, contentW: 620, lastBase: y + 0.9 * F, padL: padL };
  });

  /* ----- ma2a-4.3 Exempel 2: skriv på formen C·x^a. */
  window.HANDSKRIFT.registrera('ma2a-potskrivom', function (cfg, F) {
    var T = V.mathTools(F), acts = T.acts, padL = T.padL, y = 250, xx, n;
    var tanke = V.mkTanke(T);
    tanke(20, [[['Ett genom en potens ger']], [['negativ exponent.']]], 0);
    xx = T.str('a) y=0,5·', padL, y);
    xx = T.fracH('1', 'x', xx, y);
    n = regelNot(T, F, '1/a^n=a^-^n', xx, y - 2.1 * F);
    T.str('=0,5·x^-^1', xx, y);
    regelGom(T, n);
    T.stepEnd();
    y += 3.2 * F;
    svar(T, 'Svar: y=0,5x^-^1', padL, y);
    tanke(y, [[['Roten ur x är x^1^/^2.']]]);
    y += 5.0 * F;
    xx = T.str('b) y=', padL, y);
    xx = T.fracH('4', '√x', xx, y);
    xx = T.str('=', xx, y);
    xx = T.fracH('4', 'x^1^/^2', xx, y);
    T.str('=4x^-^1^/^2', xx, y);
    T.stepEnd();
    y += 3.2 * F;
    svar(T, 'Svar: y=4x^-^1^/^2', padL, y);
    return { acts: acts, contentW: 620, lastBase: y + 0.9 * F, padL: padL };
  });

  /* ----- ma2a-4.3 Exempel 3: bestäm C ur en punkt. Båda lägena. */
  window.HANDSKRIFT.registrera('ma2a-potC', function (cfg, F) {
    var T = V.mathTools(F), acts = T.acts, padL = T.padL, y = 240;
    var tanke = V.mkTanke(T), vagg = !!cfg.vagg, ekvOp = V.mkEkvOp(T, vagg);
    var xw = padL + T.adv('C·3^2=36') + 1.8 * F;
    tanke(20, [[['Punkten ligger på grafen, så']], [['x=3 och y=36 gör formeln sann.']]], 0);
    k2rubrik(T, F, 'a) Sätter in punkten (3, 36)', padL, y);
    T.str('C·3^2=36', padL, y);
    T.stepEnd();
    y += 2.8 * F;
    T.str('9C=36', padL, y);
    T.stepEnd();
    y = ekvOp(y, '/9', xw, '9C=36');
    T.str('C=4', padL, y);
    T.stepEnd();
    y += 2.8 * F;
    svar(T, 'Svar: C=4', padL, y);
    y += 4.4 * F;
    k2rubrik(T, F, 'b) Funktionen är y=4x^2', padL, y);
    T.str('y=4·5^2=4·25=100', padL, y);
    T.stepEnd();
    y += 2.8 * F;
    svar(T, 'Svar: y=100', padL, y);
    return { acts: acts, contentW: 620, lastBase: y + 0.9 * F, padL: padL, ekvval: 1 };
  });

  /* ----- ma2a-4.4 Exempel 1: udda och jämn exponent. */
  window.HANDSKRIFT.registrera('ma2a-potekv1', function (cfg, F) {
    var T = V.mathTools(F), acts = T.acts, padL = T.padL, y = 240;
    var tanke = V.mkTanke(T);
    tanke(20, [[['Jag upphöjer båda led till']], [['ett genom exponenten.']]], 0);
    T.str('a) x^3=125', padL, y);
    T.stepEnd();
    y += 3.4 * F;
    k2rubrik(T, F, 'Upphöjer båda led till 1/3', padL, y);
    T.str('x=125^1^/^3', padL, y);
    T.stepEnd();
    tanke(y, [[['5^3=125']]]);
    y += 4.0 * F;
    T.str('x=5', padL, y);
    T.stepEnd();
    y += 2.8 * F;
    svar(T, 'Svar: x=5', padL, y);
    tanke(y, [[['Jämn exponent: både 3 och -3']], [['upphöjt till 4 blir 81.']]]);
    y += 4.8 * F;
    T.str('b) x^4=81', padL, y);
    T.stepEnd();
    y += 3.4 * F;
    k2rubrik(T, F, 'Upphöjer båda led till 1/4', padL, y);
    T.str('x=±81^1^/^4', padL, y);
    T.stepEnd();
    y += 2.8 * F;
    T.str('x=±3', padL, y);
    T.stepEnd();
    y += 2.8 * F;
    svar(T, 'Svar: x=±3', padL, y);
    return { acts: acts, contentW: 620, lastBase: y + 0.9 * F, padL: padL };
  });

  /* ----- ma2a-4.4 Exempel 2: exakta svar. Båda lägena (c). */
  window.HANDSKRIFT.registrera('ma2a-potekv2', function (cfg, F) {
    var T = V.mathTools(F), acts = T.acts, padL = T.padL, y = 240;
    var tanke = V.mkTanke(T), vagg = !!cfg.vagg, ekvOp = V.mkEkvOp(T, vagg);
    var xw = padL + T.adv('x+1=3') + 1.8 * F;
    tanke(20, [[['21 är ingen femtepotens, så']], [['svaret får stå som en potens.']]], 0);
    T.str('a) x^5=21', padL, y);
    T.stepEnd();
    y += 3.4 * F;
    k2rubrik(T, F, 'Upphöjer båda led till 1/5', padL, y);
    T.str('x=21^1^/^5', padL, y);
    T.stepEnd();
    y += 2.8 * F;
    svar(T, 'Svar: x=21^1^/^5', padL, y);
    y += 4.4 * F;
    T.str('b) x^1^/^2=6', padL, y);
    T.stepEnd();
    y += 3.4 * F;
    k2rubrik(T, F, 'Kvadrerar båda led', padL, y);
    T.str('(x^1^/^2)^2=6^2', padL, y);
    T.stepEnd();
    y += 2.8 * F;
    T.str('x=36', padL, y);
    T.stepEnd();
    y += 2.8 * F;
    svar(T, 'Svar: x=36', padL, y);
    tanke(y, [[['Hela parentesen är basen.']]]);
    y += 4.4 * F;
    T.str('c) (x+1)^3=27', padL, y);
    T.stepEnd();
    y += 3.4 * F;
    k2rubrik(T, F, 'Upphöjer båda led till 1/3, och 3^3=27', padL, y);
    T.str('x+1=3', padL, y);
    T.stepEnd();
    y = ekvOp(y, '-1', xw, 'x+1=3');
    T.str('x=2', padL, y);
    T.stepEnd();
    y += 2.8 * F;
    svar(T, 'Svar: x=2', padL, y);
    return { acts: acts, contentW: 620, lastBase: y + 0.9 * F, padL: padL, ekvval: 1 };
  });

  /* ----- ma2a-4.4 Exempel 3: potensekvation i en tillämpning
   * (13 varianter). Båda lägena när en konstant divideras bort. */
  window.HANDSKRIFT.registrera('ma2a-potmodell', function (cfg, F) {
    var d = variant(POTMODELL, cfg);
    var T = V.mathTools(F), acts = T.acts, padL = T.padL, y = 240;
    var tanke = V.mkTanke(T), vagg = !!cfg.vagg, ekvOp = V.mkEkvOp(T, vagg);
    var pot = d.X + '^' + d.a, rad0 = d.C ? d.C + '·' + pot + '=' + d.v : pot + '=' + d.v;
    var xw = padL + T.adv(rad0) + 1.8 * F;
    tanke(20, [[['Jag sätter in värdet och får']], [['potensen ensam.']]], 0);
    k2rubrik(T, F, 'Sätter in ' + d.Y + '=' + d.v, padL, y);
    T.str(rad0, padL, y);
    T.stepEnd();
    if (d.C) {
      y = ekvOp(y, '/' + d.C, xw, rad0);
      T.str(pot + '=' + d.q, padL, y);
      T.stepEnd();
    }
    y += 2.8 * F;
    if (d.a === 2) {
      y = rotRader(T, F, d.X, d.q, d.r3, padL, y, true);
      tanke(y, [[[d.neg]]]);
      y += 4.4 * F;
    } else {
      T.str(d.X + '=' + d.q + '^1^/^3', padL, y);
      T.stepEnd();
      y += 2.8 * F;
      T.str(d.X + '≈' + d.r3, padL, y);
      T.stepEnd();
      y += 2.8 * F;
    }
    svar(T, 'Svar: ' + d.rs + ' ' + d.enh, padL, y);
    return { acts: acts, contentW: 620, lastBase: y + 0.9 * F, padL: padL, ekvval: d.C ? 1 : 0 };
  });

  /* ================= ma2a-4.5–4.7: exponentialfunktioner och modeller ================= */

  /* Svarsrad som bryts i två rader om den inte ryms före pilzonen. */
  function k5svar(T, F, delar, x, y) {
    var hel = delar.join(' ');
    if (x + T.adv(hel) < 660) { svar(T, hel, x, y); return y; }
    return k2svarRader(T, delar, x, y, F);
  }

  /* ----- ma2a-4.5 Exempel 1: förändringsfaktorer. */
  window.HANDSKRIFT.registrera('ma2a-forfaktor', function (cfg, F) {
    var T = V.mathTools(F), acts = T.acts, padL = T.padL, y = 240;
    var tanke = V.mkTanke(T);
    tanke(20, [[['Det nya värdet är 106 %']], [['av det gamla.']]], 0);
    k2rubrik(T, F, 'a) Ökning med 6 %', padL, y);
    T.str('a=1+0,06=1,06', padL, y);
    T.stepEnd();
    y += 2.8 * F;
    svar(T, 'Svar: 1,06', padL, y);
    y += 4.4 * F;
    k2rubrik(T, F, 'b) Minskning med 15 %, kvar blir 85 %', padL, y);
    T.str('a=1-0,15=0,85', padL, y);
    T.stepEnd();
    y += 2.8 * F;
    svar(T, 'Svar: 0,85', padL, y);
    tanke(y, [[['Jag skriver faktorn som 1 plus']], [['eller minus en decimal.']]]);
    y += 4.8 * F;
    k2rubrik(T, F, 'c) Faktorn är större än 1', padL, y);
    T.str('1,25=1+0,25', padL, y);
    T.stepEnd();
    y += 2.8 * F;
    svar(T, 'Svar: En ökning med 25 %', padL, y);
    y += 4.4 * F;
    k2rubrik(T, F, 'd) Faktorn är mindre än 1', padL, y);
    T.str('0,92=1-0,08', padL, y);
    T.stepEnd();
    y += 2.8 * F;
    svar(T, 'Svar: En minskning med 8 %', padL, y);
    return { acts: acts, contentW: 620, lastBase: y + 0.9 * F, padL: padL };
  });

  /* ----- ma2a-4.5 Exempel 2: modell och värde efter n år (13 varianter). */
  window.HANDSKRIFT.registrera('ma2a-expmodell', function (cfg, F) {
    var d = variant(EXPMODELL, cfg);
    var T = V.mathTools(F), acts = T.acts, padL = T.padL, y = 240;
    var tanke = V.mkTanke(T), modell = 'y=' + d.C + '·' + d.a + '^x', rad = 'y=' + d.C + '·' + d.a + '^' + d.n;
    tanke(20, [[['Värdet ' + d.okn + ' med ' + d.pr + ' % per år,']], [['så jag tar fram förändringsfaktorn.']]], 0);
    k2rubrik(T, F, 'a) Förändringsfaktorn', padL, y);
    T.str('a=' + d.fakt, padL, y);
    T.stepEnd();
    y += 3.6 * F;
    k2rubrik(T, F, 'Startvärdet är ' + d.C, padL, y);
    T.str(modell, padL, y);
    T.stepEnd();
    y += 2.8 * F;
    svar(T, 'Svar: ' + modell, padL, y);
    y += 4.4 * F;
    k2rubrik(T, F, 'b) Sätter in x=' + d.n, padL, y);
    if (padL + T.adv(rad + '≈' + d.raw) < 660) {
      T.str(rad + '≈' + d.raw, padL, y);
      T.stepEnd();
    } else {
      T.str(rad, padL, y);
      T.stepEnd();
      y += 2.8 * F;
      T.str('≈' + d.raw, padL, y);
      T.stepEnd();
    }
    y += 2.8 * F;
    y = k5svar(T, F, ['Svar: Cirka ' + d.ans, d.enh], padL, y);
    return { acts: acts, contentW: 620, lastBase: y + 0.9 * F, padL: padL };
  });

  /* ----- ma2a-4.5 Exempel 3: förändringsfaktor ur två värden. Båda lägena. */
  window.HANDSKRIFT.registrera('ma2a-tigrar', function (cfg, F) {
    var T = V.mathTools(F), acts = T.acts, padL = T.padL, y = 240;
    var tanke = V.mkTanke(T), vagg = !!cfg.vagg, ekvOp = V.mkEkvOp(T, vagg);
    var xw = padL + T.adv('3 200·a^1^2=4 500') + 1.8 * F;
    tanke(20, [[['Från 2010 till 2022 är det 12 år,']], [['så faktorn verkar 12 gånger.']]], 0);
    k2rubrik(T, F, 'a) Tolv år med faktorn a', padL, y);
    T.str('3 200·a^1^2=4 500', padL, y);
    T.stepEnd();
    y = ekvOp(y, '/3 200', xw, '3 200·a^1^2=4 500');
    T.str('a^1^2=1,40625', padL, y);
    T.stepEnd();
    y += 3.6 * F;
    k2rubrik(T, F, 'Upphöjer båda led till 1/12', padL, y);
    T.str('a=1,40625^1^/^1^2', padL, y);
    T.stepEnd();
    y += 2.8 * F;
    T.str('a≈1,0288', padL, y);
    T.stepEnd();
    y += 2.8 * F;
    svar(T, 'Svar: 1,0288', padL, y);
    tanke(y, [[['Jag räknar med det oavrundade']], [['värdet på a i räknaren.']]]);
    y += 4.8 * F;
    k2rubrik(T, F, 'b) Från 2010 till 2030 är det 20 år', padL, y);
    T.str('y=3 200·a^2^0≈5 648', padL, y);
    T.stepEnd();
    y += 2.8 * F;
    svar(T, 'Svar: Cirka 5 600 tigrar', padL, y);
    return { acts: acts, contentW: 620, lastBase: y + 0.9 * F, padL: padL, ekvval: 1 };
  });

  /* ----- ma2a-4.6 Exempel 1: läs av i grafen till y = 2^x (figuren står i uppgiften). */
  window.HANDSKRIFT.registrera('ma2a-exp2x', function (cfg, F) {
    var T = V.mathTools(F), acts = T.acts, padL = T.padL, y = 240, xx;
    var tanke = V.mkTanke(T);
    tanke(20, [[['Jag letar var grafen når höjden']], [['i högerledet och kontrollerar.']]], 0);
    k2rubrik(T, F, 'a) Grafen når y=8 när x=3. Kontroll:', padL, y);
    T.str('2^3=8', padL, y);
    T.stepEnd();
    y += 2.8 * F;
    svar(T, 'Svar: x=3', padL, y);
    y += 4.8 * F;
    k2rubrik(T, F, 'b) Grafen når y=0,5 när x=-1. Kontroll:', padL, y);
    xx = T.str('2^-^1=', padL, y);
    xx = T.fracH('1', '2', xx, y);
    T.str('=0,5', xx, y);
    T.stepEnd();
    y += 3.2 * F;
    svar(T, 'Svar: x=-1', padL, y);
    tanke(y, [[['5 är inte en jämn potens av 2.']], [['Svaret blir ungefärligt.']]]);
    y += 4.8 * F;
    k2rubrik(T, F, 'c) 5 ligger mellan 2^2 och 2^3', padL, y);
    T.str('4<5<8', padL, y);
    T.stepEnd();
    y += 3.6 * F;
    k2rubrik(T, F, 'Grafen når y=5 ungefär när', padL, y);
    T.str('x≈2,3', padL, y);
    T.stepEnd();
    y += 2.8 * F;
    svar(T, 'Svar: x≈2,3', padL, y);
    return { acts: acts, contentW: 620, lastBase: y + 0.9 * F, padL: padL };
  });

  /* ----- ma2a-4.6 Exempel 2: prövning, 1,3^x = 75. */
  window.HANDSKRIFT.registrera('ma2a-expprov', function (cfg, F) {
    var T = V.mathTools(F), acts = T.acts, padL = T.padL, y = 250, i;
    var tanke = V.mkTanke(T);
    var xc = padL + T.adv('1,3^1^6^,^4^5≈74,9') + 2.4 * F;
    var rader = [['1,3^1^6≈66,5', 'för litet'], ['1,3^1^7≈86,5', 'för stort'],
      ['1,3^1^6^,^5≈75,9', 'för stort'], ['1,3^1^6^,^4≈73,9', 'för litet'], ['1,3^1^6^,^4^5≈74,9', 'för litet']];
    tanke(20, [[['Jag prövar heltal först och']], [['ringar sedan in lösningen.']]], 0);
    k2rubrik(T, F, 'Prövar värden på x i 1,3^x', padL, y);
    for (i = 0; i < rader.length; i++) {
      T.str(rader[i][0], padL, y);
      T.str(rader[i][1], xc, y);
      T.stepEnd();
      if (i === 1) tanke(y, [[['Lösningen ligger mellan 16 och 17.']]]);
      y += (i === 1 ? 4.0 : 2.8) * F;
    }
    y += 1.2 * F;
    k2rubrik(T, F, 'Lösningen ligger mellan 16,45 och 16,5', padL, y);
    T.str('x≈16,5', padL, y);
    T.stepEnd();
    y += 2.8 * F;
    svar(T, 'Svar: x≈16,5', padL, y);
    return { acts: acts, contentW: 620, lastBase: y + 0.9 * F, padL: padL };
  });

  /* ----- ma2a-4.6 Exempel 3: när nås gränsen? GeoGebra (13 varianter). */
  window.HANDSKRIFT.registrera('ma2a-expggb', function (cfg, F) {
    var d = variant(EXPGGB, cfg);
    var T = V.mathTools(F), acts = T.acts, padL = T.padL, y = 240;
    var tanke = V.mkTanke(T), vl = d.C + '·' + d.a + '^x';
    tanke(20, [[['Jag tecknar en ekvation och låter']], [['GeoGebra hitta skärningen.']]], 0);
    k2rubrik(T, F, 'Förändringsfaktorn', padL, y);
    T.str('a=' + d.fakt, padL, y);
    T.stepEnd();
    y += 3.6 * F;
    k2rubrik(T, F, 'Ekvationen', padL, y);
    T.str(vl + '=' + d.G, padL, y);
    T.stepEnd();
    y += 3.6 * F;
    k2rubrik(T, F, 'Skriver in vänsterled och högerled i GeoGebra', padL, y);
    T.str('f(x)=' + vl, padL, y);
    T.stepEnd();
    y += 2.8 * F;
    T.str('g(x)=' + d.G, padL, y);
    T.stepEnd();
    y += 3.6 * F;
    k2rubrik(T, F, 'Skärning(f, g) ger', padL, y);
    T.str('x≈' + d.x2, padL, y);
    T.stepEnd();
    y += 2.8 * F;
    svar(T, 'Svar: Efter cirka ' + d.x1 + ' år', padL, y);
    return { acts: acts, contentW: 620, lastBase: y + 0.9 * F, padL: padL };
  });

  /* ----- ma2a-4.7 Exempel 1: skillnader och kvoter i en tabell. */
  window.HANDSKRIFT.registrera('ma2a-modelltabell', function (cfg, F) {
    var T = V.mathTools(F), acts = T.acts, padL = T.padL, y = 240, xx, i;
    var tanke = V.mkTanke(T);
    tanke(20, [[['Jag jämför värden i rad:']], [['samma skillnad eller samma kvot?']]], 0);
    k2rubrik(T, F, 'A: skillnaderna mellan värden i rad', padL, y);
    T.str('8-5=3    11-8=3    14-11=3', padL, y);
    T.stepEnd();
    y += 3.6 * F;
    k2rubrik(T, F, 'Samma skillnad: linjär, k=3 och m=5', padL, y);
    T.str('y=3x+5', padL, y);
    T.stepEnd();
    y += 2.8 * F;
    svar(T, 'Svar: A är linjärt, y=3x+5', padL, y);
    y += 5.0 * F;
    k2rubrik(T, F, 'B: kvoterna mellan värden i rad', padL, y - 0.6 * F);
    xx = padL;
    var kv = [['10', '5'], ['20', '10'], ['40', '20']];
    for (i = 0; i < kv.length; i++) {
      xx = T.fracH(kv[i][0], kv[i][1], xx, y);
      xx = T.str('=2', xx, y) + 1.6 * F;
    }
    T.stepEnd();
    y += 3.8 * F;
    k2rubrik(T, F, 'Samma kvot: exponentiell, a=2 och C=5', padL, y);
    T.str('y=5·2^x', padL, y);
    T.stepEnd();
    y += 2.8 * F;
    svar(T, 'Svar: B är exponentiellt, y=5·2^x', padL, y);
    return { acts: acts, contentW: 620, lastBase: y + 0.9 * F, padL: padL };
  });

  /* ----- ma2a-4.7 Exempel 2: elbilarna, linjär och exponentiell modell. Båda lägena. */
  window.HANDSKRIFT.registrera('ma2a-elbilar', function (cfg, F) {
    var T = V.mathTools(F), acts = T.acts, padL = T.padL, y = 250, xx;
    var tanke = V.mkTanke(T), vagg = !!cfg.vagg, ekvOp = V.mkEkvOp(T, vagg);
    var xw = padL + T.adv('400·a^4=900') + 1.8 * F;
    tanke(20, [[['Linjär: samma antal till varje år.']], [['Exponentiell: samma procent.']]], 0);
    k2rubrik(T, F, 'a) Ökningen är 500 bilar på 4 år', padL, y - 0.6 * F);
    xx = T.str('k=', padL, y);
    xx = T.fracH('500', '4', xx, y);
    T.str('=125', xx, y);
    T.stepEnd();
    y += 3.4 * F;
    svar(T, 'Svar: y=125x+400', padL, y);
    y += 4.4 * F;
    k2rubrik(T, F, 'b) Startvärdet 400 och faktorn a', padL, y);
    T.str('400·a^4=900', padL, y);
    T.stepEnd();
    y = ekvOp(y, '/400', xw, '400·a^4=900');
    T.str('a^4=2,25', padL, y);
    T.stepEnd();
    y += 3.6 * F;
    k2rubrik(T, F, 'Upphöjer båda led till 1/4', padL, y);
    T.str('a=2,25^1^/^4≈1,2247', padL, y);
    T.stepEnd();
    y += 2.8 * F;
    svar(T, 'Svar: y=400·1,2247^x', padL, y);
    tanke(y, [[['Jag räknar med det oavrundade']], [['värdet på a i räknaren.']]]);
    y += 4.8 * F;
    k2rubrik(T, F, 'c) År 2030 är x=10', padL, y);
    T.str('y=125·10+400=1 650', padL, y);
    T.stepEnd();
    y += 2.8 * F;
    T.str('y=400·a^1^0≈3 038', padL, y);
    T.stepEnd();
    y += 2.8 * F;
    y = k2svarRader(T, ['Svar: Linjär 1 650 elbilar,', 'exponentiell cirka 3 000 elbilar'], padL, y, F);
    return { acts: acts, contentW: 620, lastBase: y + 0.9 * F, padL: padL, ekvval: 1 };
  });

  /* ----- ma2a-4.7 Exempel 3: granska modellen för granen. */
  window.HANDSKRIFT.registrera('ma2a-granen', function (cfg, F) {
    var T = V.mathTools(F), acts = T.acts, padL = T.padL, y = 240;
    var tanke = V.mkTanke(T);
    tanke(20, [[['Jag sätter in t och ser om']], [['svaret är rimligt.']]], 0);
    k2rubrik(T, F, 'a) Sätter in t=5', padL, y);
    T.str('h=0,30·1,4^5≈1,61', padL, y);
    T.stepEnd();
    y += 2.8 * F;
    svar(T, 'Svar: Cirka 1,6 m', padL, y);
    y += 4.4 * F;
    k2rubrik(T, F, 'b) Sätter in t=25', padL, y);
    T.str('h=0,30·1,4^2^5≈1 350', padL, y);
    T.stepEnd();
    y += 2.8 * F;
    svar(T, 'Svar: Cirka 1 350 m', padL, y);
    tanke(y, [[['En gran som är 1 350 m hög']], [['finns inte!']]]);
    y += 4.8 * F;
    k2rubrik(T, F, 'c) De högsta granarna är omkring 50 m', padL, y);
    y = k2svarRader(T, ['Svar: Nej, modellen ger en orimlig', 'höjd efter 25 år'], padL, y, F);
    return { acts: acts, contentW: 620, lastBase: y + 0.9 * F, padL: padL };
  });

  /* ================= ma2a-5.1–5.2: lägesmått och spridningsmått ================= */

  /* Skriver värdena i en lista med komma emellan och ringar in värdet med
   * index ring (blått). Returnerar x efter sista värdet. */
  function k6lista(T, F, v, x, y, ring) {
    var i, x0, xx = x, rings = [];
    for (i = 0; i < v.length; i++) {
      var rg = ring && ring.indexOf(i) >= 0;
      if (rg) xx += 0.35 * F;
      x0 = xx;
      xx = T.str(String(v[i]), xx, y);
      if (rg) { rings.push([x0 - 0.1 * F, xx + 0.1 * F, y, F]); xx += 0.35 * F; }
      if (i < v.length - 1) xx = T.str(',', xx, y) + 0.5 * F;
    }
    T.stepEnd();
    if (rings.length) { V.substRings(T.acts, rings); T.stepEnd(); }
    return xx;
  }

  /* ----- ma2a-5.1 Exempel 1: tre lägesmått. */
  window.HANDSKRIFT.registrera('ma2a-lagesmatt', function (cfg, F) {
    var T = V.mathTools(F), acts = T.acts, padL = T.padL, y = 240, xx;
    var tanke = V.mkTanke(T);
    tanke(20, [[['Medelvärdet: summan delat med']], [['antalet värden, som är 7.']]], 0);
    k2rubrik(T, F, 'Medelvärdet: summan delat med antalet', padL, y);
    T.str('4+7+7+8+9+12+16=63', padL, y);
    T.stepEnd();
    y += 3.4 * F;
    xx = T.str('Medelvärdet=', padL, y);
    xx = T.fracH('63', '7', xx, y);
    T.str('=9', xx, y);
    T.stepEnd();
    tanke(y + 0.6 * F, [[['Värdena står i ordning. Det']], [['mittersta av sju är det fjärde.']]]);
    y += 4.6 * F;
    k2rubrik(T, F, 'Medianen: det mittersta värdet', padL, y);
    k6lista(T, F, [4, 7, 7, 8, 9, 12, 16], padL, y, [3]);
    y += 3.6 * F;
    k2rubrik(T, F, 'Typvärdet: 7 förekommer två gånger', padL, y);
    T.str('Typvärdet=7', padL, y);
    T.stepEnd();
    y += 2.8 * F;
    y = k2svarRader(T, ['Svar: Medelvärde 9, median 8', 'och typvärde 7'], padL, y, F);
    return { acts: acts, contentW: 620, lastBase: y + 0.9 * F, padL: padL };
  });

  /* ----- ma2a-5.1 Exempel 2: medelvärde eller median (13 varianter). */
  window.HANDSKRIFT.registrera('ma2a-lagevariant', function (cfg, F) {
    var d = variant(LAGEVARIANT, cfg);
    var T = V.mathTools(F), acts = T.acts, padL = T.padL, y = 250, xx;
    var tanke = V.mkTanke(T);
    tanke(20, [[['Det sista värdet är mycket större']], [['än de andra. Det märks här.']]], 0);
    k2rubrik(T, F, 'a) Summan delat med antalet, 7', padL, y - 0.6 * F);
    xx = T.str('Medelvärdet=', padL, y);
    xx = T.fracH(d.sum, '7', xx, y);
    T.str(d.ung + d.m, xx, y);
    T.stepEnd();
    y += 3.4 * F;
    svar(T, 'Svar: ' + d.cirka + d.m + ' ' + d.enh, padL, y);
    y += 4.4 * F;
    k2rubrik(T, F, 'b) Det fjärde av sju värden i ordning', padL, y);
    T.str('Medianen=' + d.med, padL, y);
    T.stepEnd();
    y += 2.8 * F;
    svar(T, 'Svar: ' + d.med + ' ' + d.enh, padL, y);
    tanke(y, [[['Värdet ' + d.max + ' drar upp medelvärdet.']], [['Medianen påverkas inte.']]]);
    y += 4.8 * F;
    k2rubrik(T, F, 'c) Sex av sju värden är mindre än medelvärdet', padL, y);
    y = k2svarRader(T, ['Svar: Medianen, eftersom det höga', 'värdet drar upp medelvärdet'], padL, y, F);
    return { acts: acts, contentW: 620, lastBase: y + 0.9 * F, padL: padL };
  });

  /* ----- ma2a-5.1 Exempel 3: frekvenstabell. */
  window.HANDSKRIFT.registrera('ma2a-frekvens', function (cfg, F) {
    var T = V.mathTools(F), acts = T.acts, padL = T.padL, y = 240, xx;
    var tanke = V.mkTanke(T);
    tanke(20, [[['Fem matcher med 1 mål ger 5 mål.']], [['Jag multiplicerar och adderar.']]], 0);
    k2rubrik(T, F, 'a) Antalet matcher', padL, y);
    T.str('3+5+6+4+2=20', padL, y);
    T.stepEnd();
    y += 3.6 * F;
    k2rubrik(T, F, 'Antalet mål', padL, y);
    T.str('0·3+1·5+2·6+3·4+4·2=37', padL, y);
    T.stepEnd();
    y += 3.4 * F;
    xx = T.str('Medelvärdet=', padL, y);
    xx = T.fracH('37', '20', xx, y);
    T.str('=1,85', xx, y);
    T.stepEnd();
    y += 3.4 * F;
    svar(T, 'Svar: 1,85 mål per match', padL, y);
    tanke(y, [[['Match 1 till 3 har 0 mål, 4 till 8 har 1']], [['mål och 9 till 14 har 2 mål.']]]);
    y += 4.8 * F;
    k2rubrik(T, F, 'b) Medianen: medel av match 10 och 11', padL, y);
    xx = T.str('Medianen=', padL, y);
    xx = T.fracH('2+2', '2', xx, y);
    T.str('=2', xx, y);
    T.stepEnd();
    y += 3.6 * F;
    k2rubrik(T, F, 'Typvärdet: 2 mål förekommer flest gånger, 6', padL, y);
    T.str('Typvärdet=2', padL, y);
    T.stepEnd();
    y += 2.8 * F;
    y = k2svarRader(T, ['Svar: Medianen är 2 mål', 'och typvärdet 2 mål'], padL, y, F);
    return { acts: acts, contentW: 620, lastBase: y + 0.9 * F, padL: padL };
  });

  /* ----- ma2a-5.2 Exempel 1: kvartiler och spridningsmått. */
  window.HANDSKRIFT.registrera('ma2a-kvartiler', function (cfg, F) {
    var T = V.mathTools(F), acts = T.acts, padL = T.padL, y = 240;
    var tanke = V.mkTanke(T);
    tanke(20, [[['Elva värden: medianen är']], [['det sjätte.']]], 0);
    k2rubrik(T, F, 'Medianen, det sjätte av elva värden', padL, y);
    k6lista(T, F, [3, 5, 6, 8, 9, 10, 12, 13, 15, 18, 22], padL, y, [5]);
    y += 2.8 * F;
    T.str('Medianen=10', padL, y);
    T.stepEnd();
    tanke(y, [[['Medianen räknas inte med']], [['i någon av halvorna.']]]);
    y += 4.8 * F;
    k2rubrik(T, F, 'Nedre halvan: dess median är Q_1', padL, y);
    k6lista(T, F, [3, 5, 6, 8, 9], padL, y, [2]);
    y += 2.8 * F;
    T.str('Q_1=6', padL, y);
    T.stepEnd();
    y += 3.6 * F;
    k2rubrik(T, F, 'Övre halvan: dess median är Q_3', padL, y);
    k6lista(T, F, [12, 13, 15, 18, 22], padL, y, [2]);
    y += 2.8 * F;
    T.str('Q_3=15', padL, y);
    T.stepEnd();
    y += 3.6 * F;
    k2rubrik(T, F, 'Högsta minus lägsta, och Q_3 minus Q_1', padL, y);
    T.str('Variationsbredd=22-3=19', padL, y);
    T.stepEnd();
    y += 2.8 * F;
    T.str('Kvartilavstånd=15-6=9', padL, y);
    T.stepEnd();
    y += 2.8 * F;
    y = k2svarRader(T, ['Svar: Medianen 10, Q_1=6, Q_3=15,', 'variationsbredden 19 och', 'kvartilavståndet 9'], padL, y, F);
    return { acts: acts, contentW: 620, lastBase: y + 0.9 * F, padL: padL };
  });

  /* ----- ma2a-5.2 Exempel 2: jämför två lådagram (figuren står i uppgiften). */
  window.HANDSKRIFT.registrera('ma2a-ladjamfor', function (cfg, F) {
    var T = V.mathTools(F), acts = T.acts, padL = T.padL, y = 240;
    var tanke = V.mkTanke(T);
    tanke(20, [[['Medianen är strecket i lådan.']], [['Lådan går från Q_1 till Q_3.']]], 0);
    k2rubrik(T, F, 'a) Läser av strecket i lådan', padL, y);
    T.str('A: 18     B: 19', padL, y);
    T.stepEnd();
    y += 2.8 * F;
    y = k2svarRader(T, ['Svar: Klass A 18 poäng,', 'klass B 19 poäng'], padL, y, F);
    y += 4.4 * F;
    k2rubrik(T, F, 'b) Kvartilavstånd=Q_3-Q_1', padL, y);
    T.str('A: 22-14=8     B: 26-10=16', padL, y);
    T.stepEnd();
    y += 2.8 * F;
    y = k2svarRader(T, ['Svar: Klass A 8 poäng,', 'klass B 16 poäng'], padL, y, F);
    tanke(y, [[['Jag jämför också variationsbredden.']]]);
    y += 4.4 * F;
    k2rubrik(T, F, 'c) Variationsbredd', padL, y);
    T.str('A: 28-8=20     B: 30-4=26', padL, y);
    T.stepEnd();
    y += 2.8 * F;
    svar(T, 'Svar: I klass B', padL, y);
    tanke(y, [[['14 är nedre kvartilen i A.']], [['Under den ligger 25 %.']]]);
    y += 4.8 * F;
    k2rubrik(T, F, 'd) Andelen med minst 14 poäng', padL, y);
    T.str('100 %-25 %=75 %', padL, y);
    T.stepEnd();
    y += 2.8 * F;
    svar(T, 'Svar: 75 %', padL, y);
    return { acts: acts, contentW: 620, lastBase: y + 0.9 * F, padL: padL };
  });

  /* ----- ma2a-5.2 Exempel 3: percentiler. */
  window.HANDSKRIFT.registrera('ma2a-percentil', function (cfg, F) {
    var T = V.mathTools(F), acts = T.acts, padL = T.padL, y = 240;
    var tanke = V.mkTanke(T);
    tanke(20, [[['Percentilen säger hur stor andel']], [['som ligger lägre.']]], 0);
    k2rubrik(T, F, 'a) Den 75:e percentilen', padL, y);
    y = k2svarRader(T, ['Svar: 75 % av ungdomarna hoppade', 'kortare än Elias'], padL, y, F);
    y += 4.4 * F;
    k2rubrik(T, F, 'b) 10 % av 20 hopp', padL, y);
    T.str('0,10·20=2', padL, y);
    T.stepEnd();
    y += 3.6 * F;
    k2rubrik(T, F, 'De två längsta hoppen', padL, y);
    k6lista(T, F, [402, 418, 441, 452, 470], padL, y, [3, 4]);
    tanke(y, [[['Det näst längsta hoppet är gränsen.']]]);
    y += 4.4 * F;
    svar(T, 'Svar: Minst 452 cm', padL, y);
    return { acts: acts, contentW: 620, lastBase: y + 0.9 * F, padL: padL };
  });

  /* ================= ma2a-5.3–5.4: standardavvikelse och normalfördelning ================= */

  /* Normalfördelningskurva med sina fem skalvärden (mu − 2 sigma … mu + 2 sigma).
   * Returnerar { X, y0 } där X(k) är x för mu + k·sigma. */
  function k7normal(T, F, cx, y0, sx, h, vals) {
    var pts = [], i, k, x;
    function X(kk) { return cx + kk * sx; }
    T.line([X(-3.25), y0], [X(3.25) + 6, y0]);
    T.line([X(3.25) - 3, y0 - 5], [X(3.25) + 7, y0]);
    T.line([X(3.25) - 3, y0 + 5], [X(3.25) + 7, y0]);
    T.pause(140);
    for (i = 0; i <= 240; i++) {
      k = -3.1 + 6.2 * i / 240;
      pts.push([X(k), y0 - h * Math.exp(-k * k / 2)]);
    }
    T.acts.push({ kind: 'stroke', pts: pts, color: V.BLUE });
    T.pause(200);
    for (k = -2; k <= 2; k++) {
      x = X(k);
      T.line([x, y0 - 5], [x, y0 + 5]);
      T.str(vals[k + 2], x - T.adv(vals[k + 2], 0.5) / 2, y0 + 1.1 * F, null, 0.5);
    }
    T.stepEnd();
    return { X: X, y0: y0, h: h };
  }
  /* streckad lodlinje från axeln upp till kurvan vid mu + k·sigma */
  function k7lod(T, G, k, col) {
    var x = G.X(k), y1 = G.y0, y2 = G.y0 - G.h * Math.exp(-k * k / 2), i, n = 7;
    for (i = 0; i < n; i += 2) T.line([x, y1 + (y2 - y1) * i / n], [x, y1 + (y2 - y1) * (i + 1) / n], col || V.BLUE);
    T.pause(120);
  }

  /* ----- ma2a-5.3 Exempel 1: vilken har störst spridning? */
  window.HANDSKRIFT.registrera('ma2a-stdjamfor', function (cfg, F) {
    var T = V.mathTools(F), acts = T.acts, padL = T.padL, y = 240;
    var tanke = V.mkTanke(T);
    tanke(20, [[['Standardavvikelsen visar hur långt']], [['värdena ligger från medelvärdet.']]], 0);
    k2rubrik(T, F, 'Båda ligger symmetriskt kring 50', padL, y);
    T.str('A: 46, 48, 50, 52, 54', padL, y);
    T.stepEnd();
    y += 2.8 * F;
    T.str('B: 30, 40, 50, 60, 70', padL, y);
    T.stepEnd();
    y += 2.8 * F;
    T.str('Medelvärdet=50 för båda', padL, y);
    T.stepEnd();
    y += 3.6 * F;
    k2rubrik(T, F, 'Största avvikelsen från medelvärdet', padL, y);
    T.str('A: 54-50=4', padL, y);
    T.stepEnd();
    y += 2.8 * F;
    T.str('B: 70-50=20', padL, y);
    T.stepEnd();
    tanke(y, [[['Värdena i B ligger mycket']], [['längre från 50.']]]);
    y += 4.4 * F;
    y = k2svarRader(T, ['Svar: B, eftersom värdena avviker', 'mer från medelvärdet'], padL, y, F);
    return { acts: acts, contentW: 620, lastBase: y + 0.9 * F, padL: padL };
  });

  /* ----- ma2a-5.3 Exempel 2: vem är jämnast? GeoGebra (13 varianter). */
  window.HANDSKRIFT.registrera('ma2a-stdvariant', function (cfg, F) {
    var d = variant(STDVARIANT, cfg);
    var T = V.mathTools(F), acts = T.acts, padL = T.padL, y = 240;
    var tanke = V.mkTanke(T);
    tanke(20, [[['Alla åtta värden undersöks,']], [['så jag läser av σ, inte s.']]], 0);
    k2rubrik(T, F, 'a) Kalkylblad och Envariabelanalys i GeoGebra', padL, y);
    T.str('Medelvärdet' + d.mu + d.m + ' ' + d.enh, padL, y);
    T.stepEnd();
    y += 2.8 * F;
    T.str('σ≈' + d.s + ' ' + d.enh, padL, y);
    T.stepEnd();
    y += 2.8 * F;
    y = k2svarRader(T, ['Svar: Medelvärdet ' + (d.mu === '≈' ? 'cirka ' : '') + d.m + ' ' + d.enh, 'och σ cirka ' + d.s + ' ' + d.enh], padL, y, F);
    tanke(y, [[['Minst standardavvikelse betyder']], [['att värdena ligger tätast.']]]);
    y += 4.8 * F;
    k2rubrik(T, F, 'b) Jämför standardavvikelserna', padL, y);
    T.str(d.s + ' ' + d.enh + '  ' + d.cmp + '  ' + d.jv + ' ' + d.enh, padL, y);
    T.stepEnd();
    y += 2.8 * F;
    svar(T, 'Svar: ' + d.svar, padL, y);
    return { acts: acts, contentW: 620, lastBase: y + 0.9 * F, padL: padL };
  });

  /* ----- ma2a-5.3 Exempel 3: stickprov, limporna. */
  window.HANDSKRIFT.registrera('ma2a-stickprov', function (cfg, F) {
    var T = V.mathTools(F), acts = T.acts, padL = T.padL, y = 240;
    var tanke = V.mkTanke(T);
    tanke(20, [[['Bara 6 av 200 limpor vägs.']], [['Det är ett stickprov.']]], 0);
    k2rubrik(T, F, 'Stickprov: standardavvikelsen s', padL, y);
    T.str('498, 505, 492, 510, 501, 496', padL, y);
    T.stepEnd();
    y += 3.6 * F;
    k2rubrik(T, F, 'Envariabelanalys i GeoGebra, läser av s', padL, y);
    T.str('s=6,470...', padL, y);
    T.stepEnd();
    y += 2.8 * F;
    T.str('s≈6,5 g', padL, y);
    T.stepEnd();
    y += 2.8 * F;
    svar(T, 'Svar: Cirka 6,5 g', padL, y);
    return { acts: acts, contentW: 620, lastBase: y + 0.9 * F, padL: padL };
  });

  /* ----- ma2a-5.4 Exempel 1: procentsatserna (13 varianter). */
  window.HANDSKRIFT.registrera('ma2a-normalvariant', function (cfg, F) {
    var d = variant(NORMVARIANT, cfg);
    var T = V.mathTools(F), acts = T.acts, padL = T.padL, y;
    var tanke = V.mkTanke(T), vals = d.v.split('|');
    tanke(20, [[['Medelvärdet under toppen, sedan ett']], [['steg på ' + d.s + ' ' + d.enh + ' i taget åt båda håll.']]], 0);
    var G = k7normal(T, F, padL + 300, 360, 92, 120, vals);
    T.str(d.enh, G.X(3.25) - T.adv(d.enh, 0.5), G.y0 + 2.2 * F, null, 0.5);
    k7lod(T, G, -1);
    k7lod(T, G, 2);
    T.str('34,1 %', G.X(-0.5) - T.adv('34,1 %', 0.42) / 2, G.y0 - 0.45 * G.h, null, 0.42);
    T.str('34,1 %', G.X(0.5) - T.adv('34,1 %', 0.42) / 2, G.y0 - 0.45 * G.h, null, 0.42);
    T.str('13,6 %', G.X(1.5) - T.adv('13,6 %', 0.42) / 2, G.y0 - 0.12 * G.h, null, 0.42);
    T.str('13,6 %', G.X(-1.5) - T.adv('13,6 %', 0.42) / 2, G.y0 - 0.12 * G.h, null, 0.42);
    T.str('2,3 %', G.X(2.55) - T.adv('2,3 %', 0.42) / 2, G.y0 - 0.2 * G.h, null, 0.42);
    T.str('2,3 %', G.X(-2.55) - T.adv('2,3 %', 0.42) / 2, G.y0 - 0.2 * G.h, null, 0.42);
    T.stepEnd();
    y = G.y0 + 5.6 * F;
    k2rubrik(T, F, 'a) Ett steg åt vänster och två åt höger', padL, y);
    T.str('34,1 %+34,1 %+13,6 %=81,8 %', padL, y);
    T.stepEnd();
    y += 2.8 * F;
    svar(T, 'Svar: 81,8 %', padL, y);
    y += 4.4 * F;
    k2rubrik(T, F, 'b) Under ' + vals[1] + ' ' + d.enh + ': ett steg och svansen', padL, y);
    T.str('13,6 %+2,3 %=15,9 %', padL, y);
    T.stepEnd();
    y += 2.8 * F;
    svar(T, 'Svar: 15,9 %', padL, y);
    y += 4.4 * F;
    k2rubrik(T, F, 'c) 15,9 % av ' + d.N + ' ' + d.sak, padL, y);
    T.str('0,159·' + d.N + '=' + d.c + d.ung, padL, y);
    T.stepEnd();
    y += 2.8 * F;
    svar(T, 'Svar: ' + d.cirka + d.cr + ' ' + d.sak, padL, y);
    return { acts: acts, contentW: 620, lastBase: y + 0.9 * F, padL: padL };
  });

  /* ----- ma2a-5.4 Exempel 2: ojämna gränser, mjölkpaketen. */
  window.HANDSKRIFT.registrera('ma2a-normalggb', function (cfg, F) {
    var T = V.mathTools(F), acts = T.acts, padL = T.padL, y = 240;
    var tanke = V.mkTanke(T);
    tanke(20, [[['1 005 ml ligger inte på hela']], [['standardavvikelser. Jag tar kalkylatorn.']]], 0);
    k2rubrik(T, F, 'Sannolikhetskalkylatorn', padL, y);
    T.str('µ=1 012 ml, σ=6 ml', padL, y);
    T.stepEnd();
    y += 3.6 * F;
    k2rubrik(T, F, 'a) Öppet åt vänster: mindre än 1 005 ml', padL, y);
    T.str('P(X≤1 005)=0,1216...', padL, y);
    T.stepEnd();
    y += 2.8 * F;
    svar(T, 'Svar: Cirka 12 %', padL, y);
    tanke(y, [[['95 % mer än gränsen betyder']], [['att 5 % ligger under den.']]]);
    y += 4.8 * F;
    k2rubrik(T, F, 'b) Öppet åt vänster med andelen 0,05', padL, y);
    T.str('P(X≤1 002,13...)=0,05', padL, y);
    T.stepEnd();
    y += 2.8 * F;
    svar(T, 'Svar: Cirka 1 002 ml', padL, y);
    return { acts: acts, contentW: 620, lastBase: y + 0.9 * F, padL: padL };
  });

  /* ----- ma2a-5.4 Exempel 3: två maskiner (kurvorna står i uppgiften). */
  window.HANDSKRIFT.registrera('ma2a-tvakurvor', function (cfg, F) {
    var T = V.mathTools(F), acts = T.acts, padL = T.padL, y = 240;
    var tanke = V.mkTanke(T);
    tanke(20, [[['Toppen visar medelvärdet,']], [['bredden visar spridningen.']]], 0);
    k2rubrik(T, F, 'a) Medelvärdet ligger rakt under toppen', padL, y);
    T.str('A: 250 g     B: 255 g', padL, y);
    T.stepEnd();
    y += 2.8 * F;
    y = k2svarRader(T, ['Svar: Maskin A 250 g', 'och maskin B 255 g'], padL, y, F);
    y += 4.4 * F;
    k2rubrik(T, F, 'b) Bredare kurva: mer utspridda vikter', padL, y - 0.6 * F);
    y = k2svarRader(T, ['Svar: Maskin B, eftersom', 'dess kurva är bredare'], padL, y, F);
    y += 4.4 * F;
    k2rubrik(T, F, 'c) Två standardavvikelser över medelvärdet', padL, y);
    T.str('250+2·3=256', padL, y);
    T.stepEnd();
    tanke(y, [[['Bortom µ+2σ ligger 2,3 %.']]]);
    y += 4.4 * F;
    svar(T, 'Svar: 2,3 %', padL, y);
    return { acts: acts, contentW: 620, lastBase: y + 0.9 * F, padL: padL };
  });

  /* ================= ma2a-5.5 Granska statistik kritiskt ================= */

  /* ----- ma2a-5.5 Exempel 1: avhuggen axel (diagrammen står i uppgiften). */
  window.HANDSKRIFT.registrera('ma2a-avhuggen', function (cfg, F) {
    var T = V.mathTools(F), acts = T.acts, padL = T.padL, y = 240, xx;
    var tanke = V.mkTanke(T);
    tanke(20, [[['Axeln börjar på 490. Bara det']], [['som är över 490 syns.']]], 0);
    k2rubrik(T, F, 'a) Staplarnas höjd över 490', padL, y);
    T.str('500-490=10', padL, y);
    T.stepEnd();
    y += 2.6 * F;
    T.str('520-490=30', padL, y);
    T.stepEnd();
    y += 3.4 * F;
    xx = T.fracH('30', '10', padL, y);
    T.str('=3', xx, y);
    T.stepEnd();
    y += 3.2 * F;
    svar(T, 'Svar: 3 gånger så hög', padL, y);
    tanke(y, [[['Ökningen i procent jämförs']], [['med värdet år 1.']]]);
    y += 4.8 * F;
    k2rubrik(T, F, 'b) Ökningen i antal kunder', padL, y);
    T.str('520-500=20', padL, y);
    T.stepEnd();
    y += 4.4 * F;
    k2rubrik(T, F, 'Ökningen jämfört med värdet år 1', padL, y - 0.6 * F);
    xx = T.fracH('20', '500', padL, y);
    xx = T.str('=', xx, y);
    xx = T.fracH('4', '100', xx, y);
    T.str('=4 %', xx, y);
    T.stepEnd();
    y += 3.2 * F;
    svar(T, 'Svar: 4 %', padL, y);
    y += 4.4 * F;
    k2rubrik(T, F, 'c) Ser ut som 3 gånger så mycket, men är 4 % mer', padL, y);
    y = k2svarRader(T, ['Svar: Axeln börjar på 490, så en', 'liten ökning ser mycket stor ut'], padL, y, F);
    return { acts: acts, contentW: 620, lastBase: y + 0.9 * F, padL: padL };
  });

  /* ----- ma2a-5.5 Exempel 2: rubriken med procent (13 varianter). */
  window.HANDSKRIFT.registrera('ma2a-missvisande', function (cfg, F) {
    var d = variant(PROCENTVARIANT, cfg);
    var T = V.mathTools(F), acts = T.acts, padL = T.padL, y = 250, xx;
    var tanke = V.mkTanke(T);
    tanke(20, [[['Först kontrollerar jag rubriken.']], [['Sedan frågar jag: procent av vad?']]], 0);
    k2rubrik(T, F, 'a) Förändringsfaktorn, nytt delat med gammalt', padL, y - 0.6 * F);
    xx = T.fracH(d.e, d.f, padL, y);
    T.str('=' + d.kv, xx, y);
    T.stepEnd();
    y += 3.2 * F;
    T.str(d.kv + '-1=' + d.ok + '=' + d.p + ' %', padL, y);
    T.stepEnd();
    y += 2.8 * F;
    svar(T, 'Svar: Ökningen är ' + d.p + ' %', padL, y);
    y += 5.2 * F;
    k2rubrik(T, F, 'b) Andelen förra året', padL, y - 0.6 * F);
    xx = T.fracH(d.f, d.n, padL, y);
    T.str('=' + d.a1 + '=' + d.p1 + ' %', xx, y);
    T.stepEnd();
    y += 4.8 * F;
    k2rubrik(T, F, 'Andelen i år', padL, y - 0.6 * F);
    xx = T.fracH(d.e, d.n, padL, y);
    T.str('=' + d.a2 + '=' + d.p2 + ' %', xx, y);
    T.stepEnd();
    y += 3.2 * F;
    y = k2svarRader(T, ['Svar: ' + d.p1 + ' % förra året', 'och ' + d.p2 + ' % i år'], padL, y, F);
    tanke(y, [[['Så få fall kan bero på slumpen.']]]);
    y += 4.8 * F;
    k2rubrik(T, F, 'c) Ökningen i procentenheter', padL, y);
    T.str(d.p2 + '-' + d.p1 + '=' + d.pd, padL, y);
    T.stepEnd();
    y += 2.8 * F;
    y = k2svarRader(T, ['Svar: Ja, rubriken döljer att det', 'bara gäller ' + d.f + ' och ' + d.e + ' av ' + d.n], padL, y, F);
    return { acts: acts, contentW: 620, lastBase: y + 0.9 * F, padL: padL };
  });

  /* ----- ma2a-5.5 Exempel 3: lika snabba i genomsnitt. */
  window.HANDSKRIFT.registrera('ma2a-leverans', function (cfg, F) {
    var T = V.mathTools(F), acts = T.acts, padL = T.padL, y = 240;
    var tanke = V.mkTanke(T);
    tanke(20, [[['Hur många standardavvikelser']], [['över medelvärdet är 6 dagar?']]], 0);
    k2rubrik(T, F, 'a) A: 6 dagar är två standardavvikelser över 5', padL, y);
    T.str('5+2·0,5=6', padL, y);
    T.stepEnd();
    y += 3.6 * F;
    k2rubrik(T, F, 'Över µ+2σ ligger 2,3 %, resten kommer i tid', padL, y);
    T.str('100 %-2,3 %=97,7 %', padL, y);
    T.stepEnd();
    y += 2.8 * F;
    svar(T, 'Svar: 97,7 %', padL, y);
    y += 4.4 * F;
    k2rubrik(T, F, 'b) B: 6 dagar är en standardavvikelse över 5', padL, y);
    T.str('5+1=6', padL, y);
    T.stepEnd();
    y += 3.6 * F;
    k2rubrik(T, F, 'Andelen över µ+σ', padL, y);
    T.str('13,6 %+2,3 %=15,9 %', padL, y);
    T.stepEnd();
    y += 2.8 * F;
    T.str('100 %-15,9 %=84,1 %', padL, y);
    T.stepEnd();
    y += 2.8 * F;
    svar(T, 'Svar: 84,1 %', padL, y);
    y += 4.4 * F;
    k2rubrik(T, F, 'c) Samma medelvärde, men B är oftare sen', padL, y);
    y = k2svarRader(T, ['Svar: Uppgift om spridningen,', 'medelvärdet räcker inte'], padL, y, F);
    return { acts: acts, contentW: 620, lastBase: y + 0.9 * F, padL: padL };
  });

  /* ================= ma2a-6.1 Pythagoras sats ================= */

  /* ----- ma2a-6.1 Exempel 1: hypotenusa och katet. Båda lägena. */
  window.HANDSKRIFT.registrera('ma2a-pythsida', function (cfg, F) {
    var T = V.mathTools(F), acts = T.acts, padL = T.padL, y = 240, xx;
    var tanke = V.mkTanke(T), vagg = !!cfg.vagg, ekvOp = V.mkEkvOp(T, vagg);
    var xw = padL + T.adv('x^2+225=289') + 1.2 * F;
    tanke(20, [[['a) x är mitt emot den räta']], [['vinkeln: x är hypotenusan.']]], 0);
    k2rubrik(T, F, 'a) x är hypotenusan', padL, y);
    T.str('x^2=5^2+7^2', padL, y);
    T.stepEnd();
    y += 2.6 * F;
    T.str('x^2=25+49=74', padL, y);
    T.stepEnd();
    y += 4.0 * F;
    k2rubrik(T, F, 'En längd är positiv', padL, y - 0.2 * F);
    xx = T.str('x=', padL, y);
    T.rot('74', xx + 0.15 * F, y);
    T.stepEnd();
    y += 3.0 * F;
    xx = T.str('Svar: x=', padL, y);
    xx = T.rot('74', xx + 0.15 * F, y);
    xx = T.str(' cm', xx, y);
    T.underline(xx, y);
    T.stepEnd();
    tanke(y, [[['b) Nu är 17 hypotenusan.']], [['Den står ensam i sitt led.']]]);
    y += 4.8 * F;
    k2rubrik(T, F, 'b) x är en katet', padL, y);
    T.str('x^2+15^2=17^2', padL, y);
    T.stepEnd();
    y += 2.6 * F;
    T.str('x^2+225=289', padL, y);
    T.stepEnd();
    y = ekvOp(y, '-225', xw, 'x^2+225=289');
    T.str('x^2=64', padL, y);
    T.stepEnd();
    y += 3.0 * F;
    xx = T.str('x=', padL, y);
    xx = T.rot('64', xx + 0.15 * F, y);
    T.str('=8', xx, y);
    T.stepEnd();
    y += 2.8 * F;
    svar(T, 'Svar: x=8 cm', padL, y);
    return { acts: acts, contentW: 620, lastBase: y + 0.9 * F, padL: padL, ekvval: 1 };
  });

  /* ----- ma2a-6.1 Exempel 2: är hörnet rätt? (13 varianter). */
  window.HANDSKRIFT.registrera('ma2a-horn', function (cfg, F) {
    var d = variant(HORNVARIANT, cfg);
    var T = V.mathTools(F), acts = T.acts, padL = T.padL, y = 240, xx;
    var tanke = V.mkTanke(T);
    tanke(20, [[['Är hörnet rätt stämmer sidorna']], [['i Pythagoras sats. Jag prövar.']]], 0);
    k2rubrik(T, F, 'a) Sidornas kvadrater', padL, y);
    T.str(d.a + '^2+' + d.b + '^2', padL, y);
    T.stepEnd();
    y += 2.6 * F;
    T.str('=' + d.a2 + '+' + d.b2 + '=' + d.s, padL, y);
    T.stepEnd();
    y += 3.6 * F;
    k2rubrik(T, F, 'Den uppmätta diagonalens kvadrat', padL, y);
    T.str(d.m + '^2=' + d.m2, padL, y);
    T.stepEnd();
    y += 2.8 * F;
    T.str(d.s + '≠' + d.m2, padL, y);
    T.stepEnd();
    y += 2.8 * F;
    svar(T, 'Svar: Nej, hörnet är inte rätt', padL, y);
    tanke(y, [[['Är hörnet rätt är diagonalen']], [['hypotenusa.']]]);
    y += 4.8 * F;
    k2rubrik(T, F, 'b) Diagonalen d när hörnet är rätt', padL, y);
    T.str('d^2=' + d.s, padL, y);
    T.stepEnd();
    y += 3.0 * F;
    xx = T.str('d=', padL, y);
    xx = T.rot(d.s, xx + 0.15 * F, y);
    T.str('=' + d.r, xx, y);
    T.stepEnd();
    y += 2.8 * F;
    svar(T, 'Svar: ' + d.r + ' ' + d.enh, padL, y);
    return { acts: acts, contentW: 620, lastBase: y + 0.9 * F, padL: padL };
  });

  /* ----- ma2a-6.1 Exempel 3: kateterna x och x+2, hypotenusan 10. Båda lägena. */
  window.HANDSKRIFT.registrera('ma2a-pythekvation', function (cfg, F) {
    var T = V.mathTools(F), acts = T.acts, padL = T.padL, y = 240;
    var tanke = V.mkTanke(T), vagg = !!cfg.vagg, ekvOp = V.mkEkvOp(T, vagg), samla = V.mkSamla(T);
    var xw = padL + T.adv('2x^2+4x+4=100') + 1.2 * F, x1, x2, x3, yR, xx;
    tanke(20, [[['Kateterna är x och x+2,']], [['hypotenusan är 10.']]], 0);
    k2rubrik(T, F, 'Pythagoras sats', padL, y);
    T.str('x^2+(x+2)^2=10^2', padL, y);
    T.stepEnd();
    y += 3.2 * F;
    var n = regelNot(T, F, KV1, padL, y - 1.45 * F);
    x1 = T.str('x^2', padL, y);
    x2 = T.str('+', x1, y);
    x3 = T.str('x^2', x2, y);
    T.str('+4x+4=100', x3, y);
    regelGom(T, n);
    T.stepEnd();
    yR = y;
    y += 2.8 * F;
    xx = samla(padL, y, [
      { ringar: [[padL, x1, yR], [x2, x3, yR]], skriv: '2x^2' },
      { skriv: '+4x+4=100' }
    ]);
    T.stepEnd();
    y = ekvOp(y, '-100', xw, '2x^2+4x+4=100');
    T.str('2x^2+4x-96=0', padL, y);
    T.stepEnd();
    tanke(y, [[['Framför x^2 ska det stå 1.']], [['Jag dividerar med 2.']]]);
    y = ekvOp(y, '/2', xw, '2x^2+4x-96=0');
    T.str('x^2+2x-48=0', padL, y);
    T.stepEnd();
    y += 4.6 * F;
    y = pqRader(T, F, padL, y, { rubrik: 'Sätter in p=2 och q=-48 i formeln', m: '-1', inre: '1^2+48', v: '49', r: '7',
      x1: 'x_1=-1+7=6', x2: 'x_2=-1-7=-8' }, tanke);
    tanke(y, [[['En längd kan inte vara negativ.']], [['Kontroll: 6^2+8^2=100.']]]);
    y += 4.4 * F;
    k2rubrik(T, F, 'Den andra kateten är x+2', padL, y);
    T.str('6+2=8', padL, y);
    T.stepEnd();
    y += 2.8 * F;
    svar(T, 'Svar: 6 cm och 8 cm', padL, y);
    return { acts: acts, contentW: 620, lastBase: y + 0.9 * F, padL: padL, ekvval: 1 };
  });

  /* ================= ma2a-6.2 Avstånd i koordinatsystem ================= */

  function rotUttryck(T, F, start, inre, padL, y) {
    /* T.rot ritar hela rottecknet i ett drag. Är uttrycket långt buktar
     * kroken ut över likhetstecknet, så här får taket en egen stödpunkt. */
    var x = T.str(start, padL, y) + 0.15 * F, iw = T.adv(inre), tak = y - 1.02 * F;
    T.acts.push({ kind: 'stroke', pts: [
      [x, y - 0.40 * F], [x + 0.09 * F, y - 0.46 * F],
      [x + 0.20 * F, y + 0.06 * F], [x + 0.38 * F, tak]] });
    T.acts.push({ kind: 'stroke', pts: [
      [x + 0.38 * F, tak], [x + 0.42 * F + iw / 2, tak], [x + 0.56 * F + iw, tak]] });
    T.pause(150);
    T.str(inre, x + 0.46 * F, y);
    return x + 0.46 * F + iw + 0.22 * F;
  }

  /* ----- ma2a-6.2 Exempel 1 (koordinatsystemet står i uppgiften). */
  window.HANDSKRIFT.registrera('ma2a-avstand', function (cfg, F) {
    var T = V.mathTools(F), acts = T.acts, padL = T.padL, y = 240, xx;
    var tanke = V.mkTanke(T);
    tanke(20, [[['Punkt 1 är A och punkt 2 är B.']], [['-3 sätts in med parentes.']]], 0);
    k2rubrik(T, F, 'a) Avståndsformeln', padL, y - 0.2 * F);
    rotUttryck(T, F, 'd=', '(x_2-x_1)^2+(y_2-y_1)^2', padL, y);
    T.stepEnd();
    y += 3.0 * F;
    rotUttryck(T, F, 'd=', '(5-(-3))^2+(7-1)^2', padL, y);
    T.stepEnd();
    y += 3.0 * F;
    xx = rotUttryck(T, F, 'd=', '8^2+6^2', padL, y);
    rotUttryck(T, F, '=', '64+36', xx, y);
    T.stepEnd();
    y += 3.0 * F;
    xx = rotUttryck(T, F, 'd=', '100', padL, y);
    T.str('=10', xx, y);
    T.stepEnd();
    y += 2.8 * F;
    svar(T, 'Svar: 10 längdenheter', padL, y);
    tanke(y, [[['Mitt emellan två tal ligger']], [['medelvärdet.']]]);
    y += 5.2 * F;
    k2rubrik(T, F, 'b) Medelvärdet av x-koordinaterna', padL, y - 0.6 * F);
    xx = T.fracH('-3+5', '2', T.str('x_m=', padL, y), y);
    xx = T.fracH('2', '2', T.str('=', xx, y), y);
    T.str('=1', xx, y);
    T.stepEnd();
    y += 4.8 * F;
    k2rubrik(T, F, 'Medelvärdet av y-koordinaterna', padL, y - 0.6 * F);
    xx = T.fracH('1+7', '2', T.str('y_m=', padL, y), y);
    xx = T.fracH('8', '2', T.str('=', xx, y), y);
    T.str('=4', xx, y);
    T.stepEnd();
    y += 3.2 * F;
    svar(T, 'Svar: (1, 4)', padL, y);
    return { acts: acts, contentW: 620, lastBase: y + 0.9 * F, padL: padL };
  });

  /* ----- ma2a-6.2 Exempel 2: avstånd på en ritning (13 varianter). */
  window.HANDSKRIFT.registrera('ma2a-ritning', function (cfg, F) {
    var d = variant(RITNING, cfg);
    var T = V.mathTools(F), acts = T.acts, padL = T.padL, y = 240, xx;
    var tanke = V.mkTanke(T);
    tanke(20, [[['Det raka avståndet är hypotenusan']], [['i en rätvinklig triangel.']]], 0);
    k2rubrik(T, F, 'a) Avståndsformeln', padL, y - 0.2 * F);
    rotUttryck(T, F, 'd=', '(x_2-x_1)^2+(y_2-y_1)^2', padL, y);
    T.stepEnd();
    y += 3.0 * F;
    rotUttryck(T, F, 'd=', '(' + d.x2 + '-' + d.x1 + ')^2+(' + d.y2 + '-' + d.y1 + ')^2', padL, y);
    T.stepEnd();
    y += 3.0 * F;
    xx = rotUttryck(T, F, 'd=', d.dx + '^2+' + d.dy + '^2', padL, y);
    rotUttryck(T, F, '=', d.s, xx, y);
    T.stepEnd();
    y += 2.8 * F;
    T.str('d≈' + d.d, padL, y);
    T.stepEnd();
    y += 2.8 * F;
    svar(T, 'Svar: ' + d.d + ' ' + d.enh, padL, y);
    y += 5.2 * F;
    k2rubrik(T, F, 'b) Medelvärdet av x-koordinaterna', padL, y - 0.6 * F);
    xx = T.fracH(d.x1 + '+' + d.x2, '2', T.str('x_m=', padL, y), y);
    T.str('=' + d.mx, xx, y);
    T.stepEnd();
    y += 4.8 * F;
    k2rubrik(T, F, 'Medelvärdet av y-koordinaterna', padL, y - 0.6 * F);
    xx = T.fracH(d.y1 + '+' + d.y2, '2', T.str('y_m=', padL, y), y);
    T.str('=' + d.my, xx, y);
    T.stepEnd();
    y += 3.2 * F;
    svar(T, 'Svar: ' + d.m, padL, y);
    return { acts: acts, contentW: 620, lastBase: y + 0.9 * F, padL: padL };
  });

  /* ----- ma2a-6.2 Exempel 3: är triangeln rätvinklig? */
  window.HANDSKRIFT.registrera('ma2a-hornkoord', function (cfg, F) {
    var T = V.mathTools(F), acts = T.acts, padL = T.padL, y = 240;
    var tanke = V.mkTanke(T);
    tanke(20, [[['Jag räknar med sidornas']], [['kvadrater och slipper rötterna.']]], 0);
    [['Sidan AB i kvadrat', '(5-1)^2+(4-2)^2', '=16+4=20'],
     ['Sidan BC i kvadrat', '(3-5)^2+(8-4)^2', '=4+16=20'],
     ['Sidan AC i kvadrat', '(3-1)^2+(8-2)^2', '=4+36=40']].forEach(function (r, i) {
      if (i) y += 3.6 * F;
      k2rubrik(T, F, r[0], padL, y);
      T.str(r[1], padL, y);
      T.stepEnd();
      y += 2.4 * F;
      T.str(r[2], padL, y);
      T.stepEnd();
    });
    tanke(y, [[['AC är längst. Är de två andra']], [['tillsammans lika med 40?']]]);
    y += 3.8 * F;
    k2rubrik(T, F, 'Prövar Pythagoras sats', padL, y);
    T.str('20+20=40', padL, y);
    T.stepEnd();
    y += 2.8 * F;
    svar(T, 'Svar: Ja, den räta vinkeln är vid B', padL, y);
    return { acts: acts, contentW: 620, lastBase: y + 0.9 * F, padL: padL };
  });

  /* ================= ma2a-6.3 Geometri som leder till ekvationer ================= */

  /* ----- ma2a-6.3 Exempel 1: bakformen. Båda lägena. */
  window.HANDSKRIFT.registrera('ma2a-bakform', function (cfg, F) {
    var T = V.mathTools(F), acts = T.acts, padL = T.padL, y = 250, xx;
    var tanke = V.mkTanke(T), vagg = !!cfg.vagg, ekvOp = V.mkEkvOp(T, vagg);
    var xw = padL + T.adv('5(x-10)^2=2 000') + 1.2 * F;
    tanke(20, [[['5 cm viks upp på båda sidor.']], [['Bottnen blir 10 cm kortare.']]], 0);
    k2rubrik(T, F, 'Bottnens sida', padL, y);
    T.str('x-5-5=x-10', padL, y);
    T.stepEnd();
    y += 3.8 * F;
    k2rubrik(T, F, 'Volymen är 5 gånger bottnens area', padL, y);
    T.str('5(x-10)^2=2 000', padL, y);
    T.stepEnd();
    y = ekvOp(y, '/5', xw, '5(x-10)^2=2 000');
    T.str('(x-10)^2=400', padL, y);
    T.stepEnd();
    tanke(y, [[['Roten ur båda led ger']], [['två lösningar.']]]);
    y += 3.0 * F;
    y = rotRader(T, F, 'x-10', '400', '20', padL, y);
    y = ekvOp(y, '+10', xw, 'x-10=±20');
    T.str('x=10±20', padL, y);
    T.stepEnd();
    y += 2.8 * F;
    xx = T.str('x_1=30', padL, y);
    T.str('x_2=-10', xx + 1.6 * F, y);
    T.stepEnd();
    tanke(y, [[['En längd kan inte vara negativ.']], [['Kontroll: 20·20·5=2 000.']]]);
    y += 2.8 * F;
    svar(T, 'Svar: 30 cm', padL, y);
    return { acts: acts, contentW: 620, lastBase: y + 0.9 * F, padL: padL, ekvval: 1 };
  });

  /* ----- ma2a-6.3 Exempel 2: cylinderns diameter (13 varianter). Båda lägena. */
  window.HANDSKRIFT.registrera('ma2a-cylinder', function (cfg, F) {
    var d = variant(CYLINDER, cfg);
    var T = V.mathTools(F), acts = T.acts, padL = T.padL, y = 250, xx;
    var tanke = V.mkTanke(T), vagg = !!cfg.vagg, ekvOp = V.mkEkvOp(T, vagg);
    var rad = d.h + 'π·r^2=' + d.V, xw = padL + T.adv(rad) + 1.2 * F;
    tanke(20, [[['Jag löser ut radien först.']], [['Sedan dubblar jag den.']]], 0);
    k2rubrik(T, F, 'Cylinderns volym', padL, y);
    T.str('V=π·r^2·h', padL, y);
    T.stepEnd();
    y += 3.6 * F;
    k2rubrik(T, F, 'Sätter in V=' + d.V + ' och h=' + d.h, padL, y);
    T.str(rad, padL, y);
    T.stepEnd();
    y = ekvOp(y, '/' + d.h + 'π', xw, rad);
    y += 0.9 * F;
    xx = T.fracH(d.V, d.h + 'π', T.str('r^2=', padL, y), y);
    T.str('=' + d.r2, xx, y);
    T.stepEnd();
    y += 3.8 * F;
    k2rubrik(T, F, 'En längd är positiv', padL, y - 0.2 * F);
    xx = rotUttryck(T, F, 'r=', d.r2, padL, y);
    T.str('=' + d.r, xx, y);
    T.stepEnd();
    y += 3.6 * F;
    k2rubrik(T, F, 'Diametern är två radier', padL, y);
    T.str('2·' + d.r + '≈' + d.D, padL, y);
    T.stepEnd();
    y += 2.8 * F;
    svar(T, 'Svar: ' + d.D + ' ' + d.enh, padL, y);
    return { acts: acts, contentW: 620, lastBase: y + 0.9 * F, padL: padL, ekvval: 1 };
  });

  /* ----- ma2a-6.3 Exempel 3: gaveln. Båda lägena. */
  window.HANDSKRIFT.registrera('ma2a-gavel', function (cfg, F) {
    var T = V.mathTools(F), acts = T.acts, padL = T.padL, y = 250, xx;
    var tanke = V.mkTanke(T), vagg = !!cfg.vagg, ekvOp = V.mkEkvOp(T, vagg);
    var xw = padL + T.adv('0,25x^2+3x=40') + 1.2 * F;
    tanke(20, [[['Gaveln är en rektangel och']], [['en triangel.']]], 0);
    k2rubrik(T, F, 'Rektangelns area', padL, y);
    T.str('3·x=3x', padL, y);
    T.stepEnd();
    y += 4.8 * F;
    k2rubrik(T, F, 'Triangelns area', padL, y - 0.6 * F);
    xx = T.fracH('x·0,5x', '2', padL, y);
    T.str('=0,25x^2', xx, y);
    T.stepEnd();
    y += 4.4 * F;
    k2rubrik(T, F, 'Tillsammans är arean 40', padL, y);
    T.str('0,25x^2+3x=40', padL, y);
    T.stepEnd();
    tanke(y, [[['Jag multiplicerar med 4, så']], [['att det står 1 framför x^2.']]]);
    y = ekvOp(y, '·4', xw, function (yb) {
      var q = T.str('(0,25x^2+3x)', padL, yb);
      q = T.str('·4', q, yb, V.BLUE);
      q = T.str('=40', q, yb);
      T.str('·4', q, yb, V.BLUE);
    });
    T.str('x^2+12x=160', padL, y);
    T.stepEnd();
    y = ekvOp(y, '-160', xw, 'x^2+12x=160');
    T.str('x^2+12x-160=0', padL, y);
    T.stepEnd();
    y += 4.6 * F;
    y = pqRader(T, F, padL, y, { rubrik: 'Sätter in p=12 och q=-160 i formeln', m: '-6', inre: '6^2+160', v: '196', r: '14',
      x1: 'x_1=-6+14=8', x2: 'x_2=-6-14=-20', underVarandra: true }, tanke);
    tanke(y, [[['En bredd kan inte vara negativ.']], [['Kontroll: 24+16=40.']]]);
    y += 2.8 * F;
    svar(T, 'Svar: 8 m', padL, y);
    return { acts: acts, contentW: 620, lastBase: y + 0.9 * F, padL: padL, ekvval: 1 };
  });

  /* ================= ma2a-6.4 Matematikens historia ================= */

  /* ----- ma2a-6.4 Exempel 1: lertavlans problem. Båda lägena. */
  window.HANDSKRIFT.registrera('ma2a-lertavla', function (cfg, F) {
    var T = V.mathTools(F), acts = T.acts, padL = T.padL, y = 250;
    var tanke = V.mkTanke(T), vagg = !!cfg.vagg, ekvOp = V.mkEkvOp(T, vagg);
    var xw = padL + T.adv('x^2+x=0,75') + 1.2 * F;
    tanke(20, [[['Sidan är x. Då är arean x^2.']]], 0);
    k2rubrik(T, F, 'Arean plus sidan är 0,75', padL, y);
    T.str('x^2+x=0,75', padL, y);
    T.stepEnd();
    y = ekvOp(y, '-0,75', xw, 'x^2+x=0,75');
    T.str('x^2+x-0,75=0', padL, y);
    T.stepEnd();
    y += 4.6 * F;
    y = pqRader(T, F, padL, y, { rubrik: 'Sätter in p=1 och q=-0,75 i formeln', m: '-0,5', inre: '0,5^2+0,75', v: '1', r: '1',
      x1: 'x_1=-0,5+1=0,5', x2: 'x_2=-0,5-1=-1,5', underVarandra: true }, tanke);
    tanke(y, [[['En sida kan inte vara negativ.']], [['Kontroll: 0,25+0,5=0,75.']]]);
    y += 2.8 * F;
    svar(T, 'Svar: 0,5', padL, y);
    return { acts: acts, contentW: 620, lastBase: y + 0.9 * F, padL: padL, ekvval: 1 };
  });

  /* ----- ma2a-6.4 Exempel 2: kvadratkomplettering. Båda lägena. */
  window.HANDSKRIFT.registrera('ma2a-khwarizmi', function (cfg, F) {
    var T = V.mathTools(F), acts = T.acts, padL = T.padL, y = 250, xx;
    var tanke = V.mkTanke(T), vagg = !!cfg.vagg, ekvOp = V.mkEkvOp(T, vagg);
    var xw = padL + T.adv('x^2+10x=39') + 1.2 * F;
    tanke(20, [[['Hörnet är lika brett och högt']], [['som rektanglarna är breda.']]], 0);
    k2rubrik(T, F, 'a) Hörnet har sidan 5', padL, y);
    T.str('5·5=25', padL, y);
    T.stepEnd();
    y += 2.8 * F;
    svar(T, 'Svar: 25', padL, y);
    y += 4.4 * F;
    k2rubrik(T, F, 'b) Lägger till hörnet i båda led', padL, y);
    T.str('x^2+10x=39', padL, y);
    T.stepEnd();
    y = ekvOp(y, '+25', xw, 'x^2+10x=39');
    T.str('x^2+10x+25=64', padL, y);
    T.stepEnd();
    y += 3.8 * F;
    k2rubrik(T, F, 'Hela kvadraten har sidan x+5', padL, y);
    T.str('(x+5)^2=64', padL, y);
    T.stepEnd();
    y += 3.0 * F;
    y = rotRader(T, F, 'x+5', '64', '8', padL, y);
    y = ekvOp(y, '-5', xw, 'x+5=±8');
    T.str('x=-5±8', padL, y);
    T.stepEnd();
    y += 2.8 * F;
    svar(T, 'Svar: x_1=3, x_2=-13', padL, y);
    y += 4.4 * F;
    k2rubrik(T, F, 'c) En sida kan inte vara negativ', padL, y);
    svar(T, 'Svar: x=-13', padL, y);
    return { acts: acts, contentW: 620, lastBase: y + 0.9 * F, padL: padL, ekvval: 1 };
  });

  /* ----- ma2a-6.4 Exempel 3: diagonalen på lertavlan. */
  window.HANDSKRIFT.registrera('ma2a-diagonal', function (cfg, F) {
    var T = V.mathTools(F), acts = T.acts, padL = T.padL, y = 250, xx;
    var tanke = V.mkTanke(T);
    tanke(20, [[['60^2=3 600 och 60^3=216 000.']]], 0);
    k2rubrik(T, F, 'a) Talet i decimalform', padL, y - 0.6 * F);
    xx = T.fracH('24', '60', T.str('1+', padL, y), y);
    xx = T.fracH('51', '3 600', T.str('+', xx, y), y);
    T.fracH('10', '216 000', T.str('+', xx, y), y);
    T.stepEnd();
    y += 3.2 * F;
    T.str('≈1,414213', padL, y);
    T.stepEnd();
    y += 2.8 * F;
    svar(T, 'Svar: 1,414213', padL, y);
    y += 4.4 * F;
    k2rubrik(T, F, 'b) Gånger kvadratens sida', padL, y);
    T.str('30·1,414213≈42,43', padL, y);
    T.stepEnd();
    y += 2.8 * F;
    svar(T, 'Svar: 42,43', padL, y);
    tanke(y, [[['Diagonalen är hypotenusa, båda']], [['kateterna är 30.']]]);
    y += 4.4 * F;
    k2rubrik(T, F, 'c) Pythagoras sats', padL, y);
    T.str('d^2=30^2+30^2=1 800', padL, y);
    T.stepEnd();
    y += 3.0 * F;
    xx = rotUttryck(T, F, 'd=', '1 800', padL, y);
    T.str('≈42,43', xx, y);
    T.stepEnd();
    y += 2.8 * F;
    svar(T, 'Svar: Samma värde, 42,43', padL, y);
    return { acts: acts, contentW: 620, lastBase: y + 0.9 * F, padL: padL };
  });

})();
