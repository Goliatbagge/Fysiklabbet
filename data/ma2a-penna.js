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
  /* Exempel 4: Y = m + kX, lös ut X och sätt in. Tabellen är genererad
   * tillsammans med textlösningarna (samma tal). */
  var FORMEL = {
    standard: { Y: 'K', X: 'n', ms: '250', ks: '90', ys: '1 330', ds: '1 080', xs: '12', psv: 'Svar: 12 besök' },
    barn: { Y: 'K', X: 'n', ms: '600', ks: '45', ys: '1 680', ds: '1 080', xs: '24', psv: 'Svar: 24 barn' },
    bygg: { Y: 'K', X: 'd', ms: '1 500', ks: '120', ys: '2 940', ds: '1 440', xs: '12', psv: 'Svar: 12 dygn' },
    el: { Y: 'm', X: 'l', ms: '14', ks: '2', ys: '164', ds: '150', xs: '75', psv: 'Svar: 75 m' },
    fordon: { Y: 'm', X: 'n', ms: '9 500', ks: '750', ys: '21 500', ds: '12 000', xs: '16', psv: 'Svar: 16 pallar' },
    frisor: { Y: 'K', X: 'n', ms: '2 500', ks: '60', ys: '7 900', ds: '5 400', xs: '90', psv: 'Svar: 90 kunder' },
    handel: { Y: 'K', X: 'n', ms: '450', ks: '35', ys: '3 250', ds: '2 800', xs: '80', psv: 'Svar: 80 paket' },
    hotell: { Y: 'K', X: 'n', ms: '4 200', ks: '85', ys: '7 600', ds: '3 400', xs: '40', psv: 'Svar: 40 gäster' },
    industri: { Y: 'T', X: 't', ms: '20', ks: '15', ys: '500', ds: '480', xs: '32', psv: 'Svar: 32 minuter' },
    natur: { Y: 'K', X: 'm', ms: '600', ks: '2 800', ys: '14 600', ds: '14 000', xs: '5', psv: 'Svar: 5 ton' },
    restaurang: { Y: 'K', X: 'n', ms: '750', ks: '2', ys: '3 150', ds: '2 400', xs: '1 200', psv: 'Svar: 1 200 koppar' },
    vvs: { Y: 'V', X: 't', ms: '40', ks: '12', ys: '340', ds: '300', xs: '25', psv: 'Svar: 25 minuter' },
    vard: { Y: 'K', X: 'n', ms: '500', ks: '250', ys: '3 500', ds: '3 000', xs: '12', psv: 'Svar: 12 månader' }
  };
  /* ===== slut ma2a-1.1 ===== */
  /* ===== ma2a-1.5 ===== */
  /* Exempel 4: n·X² = A. Rektangel med bredden x och längden n·x, i
   * el-varianten P = R·I². Tabellen är genererad tillsammans med
   * textlösningarna (samma tal). */
  var KVADRAT = {
    standard: { X: 'x', n: '2', A: '50', q: '25', r: '5', u: 'm' },
    barn: { X: 'x', n: '2', A: '72', q: '36', r: '6', u: 'm' },
    bygg: { X: 'x', n: '2', A: '32', q: '16', r: '4', u: 'm' },
    el: { X: 'I', n: '5', A: '45', q: '9', r: '3', u: 'A', el: 1 },
    fordon: { X: 'x', n: '3', A: '48', q: '16', r: '4', u: 'm' },
    frisor: { X: 'x', n: '2', A: '5 000', q: '2 500', r: '50', u: 'cm', hog: 1 },
    handel: { X: 'x', n: '2', A: '128', q: '64', r: '8', u: 'm' },
    hotell: { X: 'x', n: '2', A: '98', q: '49', r: '7', u: 'm' },
    industri: { X: 'x', n: '3', A: '300', q: '100', r: '10', u: 'cm' },
    natur: { X: 'x', n: '3', A: '30 000', q: '10 000', r: '100', u: 'm' },
    restaurang: { X: 'x', n: '4', A: '64', q: '16', r: '4', u: 'm' },
    vvs: { X: 'x', n: '2', A: '18', q: '9', r: '3', u: 'm' },
    vard: { X: 'x', n: '3', A: '27', q: '9', r: '3', u: 'm' }
  };
  /* ===== slut ma2a-1.5 ===== */
  /* ===== ma2a-1.8 ===== */
  /* Exempel 2: x(S − x) = A, där S är halva omkretsen o. Tabellen är
   * genererad tillsammans med textlösningarna (samma tal). */
  var OMKRETS = {
    standard: { o: '20', S: '10', A: '24', h: '5', v: '1', r: '1', l: '6', b: '4', sak: 'Lotten', t: '' },
    barn: { o: '36', S: '18', A: '80', h: '9', v: '1', r: '1', l: '10', b: '8', sak: 'Banan', t: '' },
    bygg: { o: '28', S: '14', A: '48', h: '7', v: '1', r: '1', l: '8', b: '6', sak: 'Plattan', t: '' },
    el: { o: '16', S: '8', A: '15', h: '4', v: '1', r: '1', l: '5', b: '3', sak: 'Rummet', t: 't' },
    fordon: { o: '100', S: '50', A: '600', h: '25', v: '25', r: '5', l: '30', b: '20', sak: 'Planen', t: '' },
    frisor: { o: '24', S: '12', A: '35', h: '6', v: '1', r: '1', l: '7', b: '5', sak: 'Salongen', t: '' },
    handel: { o: '20', S: '10', A: '21', h: '5', v: '4', r: '2', l: '7', b: '3', sak: 'Kampanjytan', t: '' },
    hotell: { o: '28', S: '14', A: '45', h: '7', v: '4', r: '2', l: '9', b: '5', sak: 'Mattan', t: '' },
    industri: { o: '24', S: '12', A: '32', h: '6', v: '4', r: '2', l: '8', b: '4', sak: 'Området', t: 't' },
    natur: { o: '200', S: '100', A: '2 400', h: '50', v: '100', r: '10', l: '60', b: '40', sak: 'Planteringen', t: '' },
    restaurang: { o: '32', S: '16', A: '63', h: '8', v: '1', r: '1', l: '9', b: '7', sak: 'Kryddträdgården', t: '' },
    vvs: { o: '12', S: '6', A: '8', h: '3', v: '1', r: '1', l: '4', b: '2', sak: 'Badrummet', t: 't' },
    vard: { o: '40', S: '20', A: '96', h: '10', v: '4', r: '2', l: '12', b: '8', sak: 'Trädgården', t: '' }
  };
  /* ===== slut ma2a-1.8 ===== */
  /* ===== ma2a-2.1 ===== */
  /* Exempel 1: tabell (x = 0, 5, 10, 15) → y = kx + m och värdet för
   * x = X. Tabellen är genererad tillsammans med textlösningarna. */
  var LINTAB = {
    standard: { ms: '150', ks: '60', y1s: '450', dys: '300', Xs: '40', kXs: '2 400', yXs: '2 550' },
    barn: { ms: '400', ks: '50', y1s: '650', dys: '250', Xs: '30', kXs: '1 500', yXs: '1 900' },
    bygg: { ms: '900', ks: '200', y1s: '1 900', dys: '1 000', Xs: '30', kXs: '6 000', yXs: '6 900' },
    el: { ms: '700', ks: '60', y1s: '1 000', dys: '300', Xs: '40', kXs: '2 400', yXs: '3 100' },
    fordon: { ms: '800', ks: '40', y1s: '1 000', dys: '200', Xs: '60', kXs: '2 400', yXs: '3 200' },
    frisor: { ms: '350', ks: '90', y1s: '800', dys: '450', Xs: '40', kXs: '3 600', yXs: '3 950' },
    handel: { ms: '250', ks: '80', y1s: '650', dys: '400', Xs: '30', kXs: '2 400', yXs: '2 650' },
    hotell: { ms: '300', ks: '30', y1s: '450', dys: '150', Xs: '80', kXs: '2 400', yXs: '2 700' },
    industri: { ms: '600', ks: '70', y1s: '950', dys: '350', Xs: '40', kXs: '2 800', yXs: '3 400' },
    natur: { ms: '900', ks: '150', y1s: '1 650', dys: '750', Xs: '20', kXs: '3 000', yXs: '3 900' },
    restaurang: { ms: '400', ks: '20', y1s: '500', dys: '100', Xs: '70', kXs: '1 400', yXs: '1 800' },
    vvs: { ms: '650', ks: '70', y1s: '1 000', dys: '350', Xs: '40', kXs: '2 800', yXs: '3 450' },
    vard: { ms: '200', ks: '90', y1s: '650', dys: '450', Xs: '30', kXs: '2 700', yXs: '2 900' }
  };
  /* ===== slut ma2a-2.1 ===== */
  /* ===== ma2a-2.3 ===== */
  /* Exempel 2: två värden → k ur två punkter, m ur en punkt, värdet för X. */
  var TVAPUNKT = {
    standard: { x1: '2', y1: '72', x2: '5', y2: '36', dy: '-36', dx: '3', cs: '12', cx1: '24', ms: '96', Xs: '8', psv: 'Svar: Efter 8 timmar' },
    barn: { x1: '3', y1: '48', x2: '8', y2: '28', dy: '-20', dx: '5', cs: '4', cx1: '12', ms: '60', Xs: '15', psv: 'Svar: Efter 15 dagar' },
    bygg: { x1: '4', y1: '99', x2: '9', y2: '54', dy: '-45', dx: '5', cs: '9', cx1: '36', ms: '135', Xs: '15', psv: 'Svar: Efter 15 dagar' },
    el: { x1: '4', y1: '400', x2: '10', y2: '250', dy: '-150', dx: '6', cs: '25', cx1: '100', ms: '500', Xs: '20', psv: 'Svar: Efter 20 rum' },
    fordon: { x1: '2', y1: '72', x2: '5', y2: '45', dy: '-27', dx: '3', cs: '9', cx1: '18', ms: '90', Xs: '10', psv: 'Svar: Efter 10 dagar' },
    frisor: { x1: '5', y1: '80', x2: '12', y2: '52', dy: '-28', dx: '7', cs: '4', cx1: '20', ms: '100', Xs: '25', psv: 'Svar: Efter 25 kunder' },
    handel: { x1: '3', y1: '132', x2: '8', y2: '72', dy: '-60', dx: '5', cs: '12', cx1: '36', ms: '168', Xs: '14', psv: 'Svar: Efter 14 dagar' },
    hotell: { x1: '2', y1: '80', x2: '5', y2: '56', dy: '-24', dx: '3', cs: '8', cx1: '16', ms: '96', Xs: '12', psv: 'Svar: Efter 12 timmar' },
    industri: { x1: '2', y1: '160', x2: '7', y2: '60', dy: '-100', dx: '5', cs: '20', cx1: '40', ms: '200', Xs: '10', psv: 'Svar: Efter 10 timmar' },
    natur: { x1: '10', y1: '135', x2: '25', y2: '90', dy: '-45', dx: '15', cs: '3', cx1: '30', ms: '165', Xs: '55', psv: 'Svar: Efter 55 dagar' },
    restaurang: { x1: '3', y1: '325', x2: '8', y2: '200', dy: '-125', dx: '5', cs: '25', cx1: '75', ms: '400', Xs: '16', psv: 'Svar: Efter 16 dagar' },
    vvs: { x1: '10', y1: '2 100', x2: '25', y2: '1 650', dy: '-450', dx: '15', cs: '30', cx1: '300', ms: '2 400', Xs: '80', psv: 'Svar: Efter 80 dagar' },
    vard: { x1: '5', y1: '60', x2: '12', y2: '32', dy: '-28', dx: '7', cs: '4', cx1: '20', ms: '80', Xs: '20', psv: 'Svar: Efter 20 dagar' }
  };
  /* ===== slut ma2a-2.3 ===== */
  /* ===== ma2a-2.4 ===== */
  /* Exempel 3: två alternativ, skärningspunkten med GeoGebra. */
  var SKARNING = {
    standard: { e1: 'y=-250x+5 400', e2: 'y=350x+1 200', f: 'f(x)=-250x+5400', g: 'g(x)=350x+1200', xs: '7', ys: '3 650', c1: '-250·7+5 400', c2: '350·7+1 200', psv: 'Svar: Efter 7 veckor, 3 650 kr' },
    barn: { e1: 'y=-4x+96', e2: 'y=4x+40', f: 'f(x)=-4x+96', g: 'g(x)=4x+40', xs: '7', ys: '68', c1: '-4·7+96', c2: '4·7+40', psv: 'Svar: Efter 7 år, 68 barn' },
    bygg: { e1: 'y=-12x+160', e2: 'y=8x+40', f: 'f(x)=-12x+160', g: 'g(x)=8x+40', xs: '6', ys: '88', c1: '-12·6+160', c2: '8·6+40', psv: 'Svar: Efter 6 dagar, 88 ton' },
    el: { e1: 'y=-6x+80', e2: 'y=8x+10', f: 'f(x)=-6x+80', g: 'g(x)=8x+10', xs: '5', ys: '50', c1: '-6·5+80', c2: '8·5+10', psv: 'Svar: Efter 5 timmar, 50 kWh' },
    fordon: { e1: 'y=-90x+550', e2: 'y=80x+40', f: 'f(x)=-90x+550', g: 'g(x)=80x+40', xs: '3', ys: '280', c1: '-90·3+550', c2: '80·3+40', psv: 'Svar: Efter 3 timmar, 280 km' },
    frisor: { e1: 'y=-12x+180', e2: 'y=16x+40', f: 'f(x)=-12x+180', g: 'g(x)=16x+40', xs: '5', ys: '120', c1: '-12·5+180', c2: '16·5+40', psv: 'Svar: Efter 5 månader, 120 av varje' },
    handel: { e1: 'y=-15x+420', e2: 'y=20x+140', f: 'f(x)=-15x+420', g: 'g(x)=20x+140', xs: '8', ys: '300', c1: '-15·8+420', c2: '20·8+140', psv: 'Svar: Efter 8 månader, 300 tusen kr' },
    hotell: { e1: 'y=-10x+310', e2: 'y=20x+130', f: 'f(x)=-10x+310', g: 'g(x)=20x+130', xs: '6', ys: '250', c1: '-10·6+310', c2: '20·6+130', psv: 'Svar: Efter 6 månader, 250 av varje' },
    industri: { e1: 'y=-30x+860', e2: 'y=40x+20', f: 'f(x)=-30x+860', g: 'g(x)=40x+20', xs: '12', ys: '500', c1: '-30·12+860', c2: '40·12+20', psv: 'Svar: Efter 12 minuter, 500 °C' },
    natur: { e1: 'y=-4x+90', e2: 'y=3x+20', f: 'f(x)=-4x+90', g: 'g(x)=3x+20', xs: '10', ys: '50', c1: '-4·10+90', c2: '3·10+20', psv: 'Svar: Efter 10 dygn, 50 cm' },
    restaurang: { e1: 'y=-4x+150', e2: 'y=6x+60', f: 'f(x)=-4x+150', g: 'g(x)=6x+60', xs: '9', ys: '114', c1: '-4·9+150', c2: '6·9+60', psv: 'Svar: Efter 9 veckor, 114 av varje' },
    vvs: { e1: 'y=-2x+75', e2: 'y=8x+25', f: 'f(x)=-2x+75', g: 'g(x)=8x+25', xs: '5', ys: '65', c1: '-2·5+75', c2: '8·5+25', psv: 'Svar: Efter 5 timmar, 65 °C' },
    vard: { e1: 'y=-5x+140', e2: 'y=10x+35', f: 'f(x)=-5x+140', g: 'g(x)=10x+35', xs: '7', ys: '105', c1: '-5·7+140', c2: '10·7+35', psv: 'Svar: Efter 7 månader, 105 av varje' }
  };
  /* ===== slut ma2a-2.4 ===== */
  /* ===== ma2a-2.7 ===== */
  /* Exempel 1: två sorter, antal och värde. */
  var TVASORTER = {
    standard: { N: '40', T: '2 480', px: '90', py: '50', dd: '40', pyN: '2 000', rest: '480', xs: '12', ys: '28', xn: 'vuxenbiljetter', yn: 'barnbiljetter' },
    barn: { N: '20', T: '1 200', px: '90', py: '40', dd: '50', pyN: '800', rest: '400', xs: '8', ys: '12', xn: 'pussel', yn: 'kritaskar' },
    bygg: { N: '30', T: '2 220', px: '90', py: '60', dd: '30', pyN: '1 800', rest: '420', xs: '14', ys: '16', xn: 'trallbrädor', yn: 'reglar' },
    el: { N: '30', T: '2 100', px: '90', py: '40', dd: '50', pyN: '1 200', rest: '900', xs: '18', ys: '12', xn: 'vägguttag', yn: 'kopplingsdosor' },
    fordon: { N: '30', T: '2 130', px: '90', py: '60', dd: '30', pyN: '1 800', rest: '330', xs: '11', ys: '19', xn: 'oljefilter', yn: 'tändstift' },
    frisor: { N: '40', T: '2 840', px: '80', py: '60', dd: '20', pyN: '2 400', rest: '440', xs: '22', ys: '18', xn: 'flaskor schampo', yn: 'flaskor balsam' },
    handel: { N: '30', T: '2 190', px: '90', py: '60', dd: '30', pyN: '1 800', rest: '390', xs: '13', ys: '17', xn: 'paraplyer', yn: 'tygväskor' },
    hotell: { N: '50', T: '2 800', px: '90', py: '40', dd: '50', pyN: '2 000', rest: '800', xs: '16', ys: '34', xn: 'badlakan', yn: 'handdukar' },
    industri: { N: '40', T: '2 680', px: '90', py: '50', dd: '40', pyN: '2 000', rest: '680', xs: '17', ys: '23', xn: 'kullager', yn: 'packningar' },
    natur: { N: '40', T: '2 420', px: '80', py: '50', dd: '30', pyN: '2 000', rest: '420', xs: '14', ys: '26', xn: 'buskar', yn: 'blommor' },
    restaurang: { N: '50', T: '3 570', px: '90', py: '60', dd: '30', pyN: '3 000', rest: '570', xs: '19', ys: '31', xn: 'pajbitar', yn: 'glassar' },
    vvs: { N: '30', T: '1 800', px: '90', py: '40', dd: '50', pyN: '1 200', rest: '600', xs: '12', ys: '18', xn: 'kranar', yn: 'rördelar' },
    vard: { N: '50', T: '3 130', px: '80', py: '50', dd: '30', pyN: '2 500', rest: '630', xs: '21', ys: '29', xn: 'askar handskar', yn: 'askar munskydd' }
  };
  /* ===== slut ma2a-2.7 ===== */
  /* ===== ma2a-2.8 ===== */
  /* Exempel 1: kostnad, intäkt, nollpunkt och vinst. */
  var NOLLPUNKT = {
    standard: { F: '2 400', r: '30', p: '90', X: '60', dd: '60', x0: '40', I0: '3 600', pX: '5 400', rX: '1 800', K: '4 200', V: '1 200', enh: 'skal' },
    barn: { F: '3 000', r: '50', p: '150', X: '50', dd: '100', x0: '30', I0: '4 500', pX: '7 500', rX: '2 500', K: '5 500', V: '2 000', enh: 'barn' },
    bygg: { F: '6 000', r: '50', p: '250', X: '50', dd: '200', x0: '30', I0: '7 500', pX: '12 500', rX: '2 500', K: '8 500', V: '4 000', enh: 'holkar' },
    el: { F: '20 000', r: '200', p: '1 200', X: '30', dd: '1 000', x0: '20', I0: '24 000', pX: '36 000', rX: '6 000', K: '26 000', V: '10 000', enh: 'hus' },
    fordon: { F: '12 000', r: '50', p: '350', X: '60', dd: '300', x0: '40', I0: '14 000', pX: '21 000', rX: '3 000', K: '15 000', V: '6 000', enh: 'bilar' },
    frisor: { F: '12 000', r: '50', p: '450', X: '50', dd: '400', x0: '30', I0: '13 500', pX: '22 500', rX: '2 500', K: '14 500', V: '8 000', enh: 'kunder' },
    handel: { F: '1 200', r: '10', p: '30', X: '80', dd: '20', x0: '60', I0: '1 800', pX: '2 400', rX: '800', K: '2 000', V: '400', enh: 'glassar' },
    hotell: { F: '6 000', r: '100', p: '400', X: '30', dd: '300', x0: '20', I0: '8 000', pX: '12 000', rX: '3 000', K: '9 000', V: '3 000', enh: 'deltagare' },
    industri: { F: '4 000', r: '40', p: '120', X: '70', dd: '80', x0: '50', I0: '6 000', pX: '8 400', rX: '2 800', K: '6 800', V: '1 600', enh: 'konsoler' },
    natur: { F: '3 000', r: '10', p: '70', X: '70', dd: '60', x0: '50', I0: '3 500', pX: '4 900', rX: '700', K: '3 700', V: '1 200', enh: 'burkar' },
    restaurang: { F: '2 100', r: '30', p: '100', X: '50', dd: '70', x0: '30', I0: '3 000', pX: '5 000', rX: '1 500', K: '3 600', V: '1 400', enh: 'portioner' },
    vvs: { F: '15 000', r: '100', p: '600', X: '50', dd: '500', x0: '30', I0: '18 000', pX: '30 000', rX: '5 000', K: '20 000', V: '10 000', enh: 'pumpar' },
    vard: { F: '8 000', r: '50', p: '450', X: '40', dd: '400', x0: '20', I0: '9 000', pX: '18 000', rX: '2 000', K: '10 000', V: '8 000', enh: 'behandlingar' }
  };
  /* ===== slut ma2a-2.8 ===== */
  /* ===== ma2a-3.1 ===== */
  /* Exempel 3: definitions- och värdemängd i ett sammanhang. */
  var DEFMANGD = {
    standard: { n: 'S', v: 't', F: '45', a: '3', X: '5', aX: '15', Y: '30', max: '15', ts: 'Snön är 30 cm djup.', sak: 'Snödjupet', slut: 'snön är borta' },
    barn: { n: 'S', v: 't', F: '600', a: '50', X: '4', aX: '200', Y: '400', max: '12', ts: '400 ml såpvatten finns kvar.', sak: 'Mängden såpvatten', slut: 'maskinen är tom' },
    bygg: { n: 'D', v: 't', F: '48', a: '4', X: '5', aX: '20', Y: '28', max: '12', ts: '28 liter diesel finns kvar.', sak: 'Mängden diesel', slut: 'tanken är tom' },
    el: { n: 'E', v: 't', F: '72', a: '8', X: '4', aX: '32', Y: '40', max: '9', ts: '40 Wh finns kvar i batteriet.', sak: 'Energin', slut: 'batteriet är tomt' },
    fordon: { n: 'E', v: 't', F: '60', a: '2', X: '12', aX: '24', Y: '36', max: '30', ts: '36 kWh finns kvar i batteriet.', sak: 'Energin', slut: 'batteriet är tomt' },
    frisor: { n: 'V', v: 't', F: '750', a: '25', X: '10', aX: '250', Y: '500', max: '30', ts: '500 ml vatten finns kvar.', sak: 'Mängden vatten', slut: 'apparaten är tom' },
    handel: { n: 'L', v: 't', F: '80', a: '5', X: '6', aX: '30', Y: '50', max: '16', ts: '50 m papper finns kvar.', sak: 'Längden', slut: 'rullen är slut' },
    hotell: { n: 'V', v: 't', F: '120', a: '10', X: '7', aX: '70', Y: '50', max: '12', ts: '50 m^3 vatten finns kvar.', sak: 'Mängden vatten', slut: 'poolen är tom' },
    industri: { n: 'L', v: 't', F: '300', a: '20', X: '4', aX: '80', Y: '220', max: '15', ts: '220 m plåt finns kvar.', sak: 'Längden', slut: 'rullen är slut' },
    natur: { n: 'U', v: 'x', F: '900', a: '180', X: '2', aX: '360', Y: '540', max: '5', ts: '540 kg utsäde finns kvar.', sak: 'Mängden utsäde', slut: 'maskinen är tom' },
    restaurang: { n: 'G', v: 't', F: '20', a: '2', X: '4', aX: '8', Y: '12', max: '10', ts: '12 kg gasol finns kvar.', sak: 'Mängden gasol', slut: 'gasolen är slut' },
    vvs: { n: 'V', v: 't', F: '200', a: '8', X: '10', aX: '80', Y: '120', max: '25', ts: '120 liter vatten finns kvar.', sak: 'Mängden vatten', slut: 'systemet är tomt' },
    vard: { n: 'S', v: 't', F: '400', a: '4', X: '30', aX: '120', Y: '280', max: '100', ts: '280 liter syrgas finns kvar.', sak: 'Mängden syrgas', slut: 'flaskan är tom' }
  };
  /* ===== slut ma2a-3.1 ===== */
  /* ===== ma2a-3.3 ===== */
  /* Exempel 1: största arean mot en vägg. */
  var MAXHAGE = {
    standard: { L: '24', h: '12', q: '6', A: '72', a0: '70', m0: '5', m1: '7', kort: 'Husvägg', rest: 'nätet' },
    barn: { L: '32', h: '16', q: '8', A: '128', a0: '126', m0: '7', m1: '9', kort: 'Förskolans vägg', rest: 'staketet' },
    bygg: { L: '40', h: '20', q: '10', A: '200', a0: '198', m0: '9', m1: '11', kort: 'Husvägg', rest: 'stängslet' },
    el: { L: '20', h: '10', q: '5', A: '50', a0: '48', m0: '4', m1: '6', kort: 'Stationens vägg', rest: 'stängslet' },
    fordon: { L: '80', h: '40', q: '20', A: '800', a0: '798', m0: '19', m1: '21', kort: 'Verkstadens vägg', rest: 'stängslet' },
    frisor: { L: '20', h: '10', q: '5', A: '50', a0: '48', m0: '4', m1: '6', kort: 'Salongens vägg', rest: 'spaljén' },
    handel: { L: '28', h: '14', q: '7', A: '98', a0: '96', m0: '6', m1: '8', kort: 'Butikens fasad', rest: 'repet' },
    hotell: { L: '36', h: '18', q: '9', A: '162', a0: '160', m0: '8', m1: '10', kort: 'Hotellets fasad', rest: 'räcket' },
    industri: { L: '80', h: '40', q: '20', A: '800', a0: '798', m0: '19', m1: '21', kort: 'Fabrikens vägg', rest: 'stängslet' },
    natur: { L: '120', h: '60', q: '30', A: '1 800', a0: '1 798', m0: '29', m1: '31', kort: 'Ladugårdens vägg', rest: 'stängslet' },
    restaurang: { L: '32', h: '16', q: '8', A: '128', a0: '126', m0: '7', m1: '9', kort: 'Restaurangens vägg', rest: 'staketet' },
    vvs: { L: '40', h: '20', q: '10', A: '200', a0: '198', m0: '9', m1: '11', kort: 'Husgrund', rest: 'stängslet' },
    vard: { L: '36', h: '18', q: '9', A: '162', a0: '160', m0: '8', m1: '10', kort: 'Husvägg', rest: 'staketet' }
  };
  /* ===== slut ma2a-3.3 ===== */
  /* ===== ma2a-3.4 ===== */
  /* Exempel 2: vinsten och priset med GeoGebra. */
  var GGBVINST = {
    standard: { V: '-2x^2+180x-2730', p: '45', M: '1 320', x1: '19,31', x2: '70,69', l: '20', h: '70', m: '19', vm: '-32', vl: '70', per: 'per dag' },
    barn: { V: '-x^2+240x-10950', p: '120', M: '3 450', x1: '61,26', x2: '178,74', l: '62', h: '178', m: '61', vm: '-31', vl: '86', per: 'per vecka' },
    bygg: { V: '-x^2+500x-37300', p: '250', M: '25 200', x1: '91,25', x2: '408,75', l: '92', h: '408', m: '91', vm: '-81', vl: '236', per: 'per månad' },
    el: { V: '-x^2+800x-110000', p: '400', M: '50 000', x1: '176,39', x2: '623,61', l: '177', h: '623', m: '176', vm: '-176', vl: '271', per: 'per månad' },
    fordon: { V: '-x^2+300x-14450', p: '150', M: '8 050', x1: '60,28', x2: '239,72', l: '61', h: '239', m: '60', vm: '-50', vl: '129', per: 'per vecka' },
    frisor: { V: '-x^2+600x-59800', p: '300', M: '30 200', x1: '126,22', x2: '473,78', l: '127', h: '473', m: '126', vm: '-76', vl: '271', per: 'per månad' },
    handel: { V: '-2x^2+440x-18400', p: '110', M: '5 800', x1: '56,15', x2: '163,85', l: '57', h: '163', m: '56', vm: '-32', vl: '182', per: 'per månad' },
    hotell: { V: '-x^2+200x-6800', p: '100', M: '3 200', x1: '43,43', x2: '156,57', l: '44', h: '156', m: '43', vm: '-49', vl: '64', per: 'per vecka' },
    industri: { V: '-10x^2+1800x-66000', p: '90', M: '15 000', x1: '51,27', x2: '128,73', l: '52', h: '128', m: '51', vm: '-210', vl: '560', per: 'per vecka' },
    natur: { V: '-x^2+700x-82200', p: '350', M: '40 300', x1: '149,25', x2: '550,75', l: '150', h: '550', m: '149', vm: '-101', vl: '300', per: 'per säsong' },
    restaurang: { V: '-5x^2+1200x-58100', p: '120', M: '13 900', x1: '67,27', x2: '172,73', l: '68', h: '172', m: '67', vm: '-145', vl: '380', per: 'per vecka' },
    vvs: { V: '-x^2+1000x-190100', p: '500', M: '59 900', x1: '255,26', x2: '744,74', l: '256', h: '744', m: '255', vm: '-125', vl: '364', per: 'per månad' },
    vard: { V: '-x^2+760x-100400', p: '380', M: '44 000', x1: '170,24', x2: '589,76', l: '171', h: '589', m: '170', vm: '-100', vl: '319', per: 'per månad' }
  };
  /* ===== slut ma2a-3.4 ===== */
  /* ===== ma2a-4.4 ===== */
  /* Exempel 5: potensekvation ur en formel. */
  var POTMODELL = {
    standard: { Y: 'V', X: 'r', C: '4,2·', d: '4,2', v: '42', q: '10', raw: '2,154', r: '2,2', enh: 'dm' },
    barn: { Y: 'V', X: 'x', C: '2', d: '2', v: '180', q: '90', raw: '4,481', r: '4,5', enh: 'dm' },
    bygg: { Y: 'V', X: 'x', C: '1,5', d: '1,5', v: '300', q: '200', raw: '5,848', r: '5,8', enh: 'dm' },
    el: { Y: 'P', X: 'v', C: '0,8·', d: '0,8', v: '1 000', q: '1 250', raw: '10,772', r: '10,8', enh: 'm/s' },
    fordon: { Y: 'P', X: 'v', C: '0,4·', d: '0,4', v: '10 000', q: '25 000', raw: '29,240', r: '29,2', enh: 'm/s' },
    frisor: { Y: 'V', X: 'd', C: '0,8·', d: '0,8', v: '60', q: '75', raw: '4,217', r: '4,2', enh: 'cm' },
    handel: { Y: 'V', X: 'x', C: '0,5', d: '0,5', v: '20', q: '40', raw: '3,419', r: '3,4', enh: 'dm' },
    hotell: { Y: 'V', X: 'd', C: '0,8·', d: '0,8', v: '40', q: '50', raw: '3,684', r: '3,7', enh: 'dm' },
    industri: { Y: 'm', X: 'd', C: '4,1·', d: '4,1', v: '246', q: '60', raw: '3,914', r: '3,9', enh: 'cm' },
    natur: { Y: 'm', X: 'L', C: '0,01·', d: '0,01', v: '5 000', q: '500 000', raw: '79,370', r: '79,4', enh: 'cm' },
    restaurang: { Y: 'm', X: 'd', C: '0,5·', d: '0,5', v: '15', q: '30', raw: '3,107', r: '3,1', enh: 'cm' },
    vvs: { Y: 'V', X: 'd', C: '1,6·', d: '1,6', v: '480', q: '300', raw: '6,694', r: '6,7', enh: 'dm' },
    vard: { Y: 'V', X: 'd', C: '0,5·', d: '0,5', v: '300', q: '600', raw: '8,434', r: '8,4', enh: 'cm' }
  };
  /* ===== slut ma2a-4.4 ===== */
  /* ===== ma2a-4.5 ===== */
  /* ===== ma2a-4.5 och 4.6 ===== */
  /* 4.5 Exempel 2: modell och värde efter n år. */
  var EXPMODELL = {
    standard: { C: '1 800 000', fakt: '100 %+4 %=1,04', a: '1,04', n: 6, raw: '2 277 574', ans: '2 280 000', enh: 'kr', okn: 'ökar', pr: '4' },
    barn: { C: '2 400', fakt: '100 %-2 %=0,98', a: '0,98', n: 5, raw: '2 169,4', ans: '2 169', enh: 'barn', okn: 'minskar', pr: '2' },
    bygg: { C: '950 000', fakt: '100 %-12 %=0,88', a: '0,88', n: 4, raw: '569 711', ans: '570 000', enh: 'kr', okn: 'minskar', pr: '12' },
    el: { C: '850', fakt: '100 %+18 %=1,18', a: '1,18', n: 5, raw: '1 944,6', ans: '1 945', enh: 'anläggningar', okn: 'ökar', pr: '18' },
    fordon: { C: '320 000', fakt: '100 %-15 %=0,85', a: '0,85', n: 3, raw: '196 520', ans: '197 000', enh: 'kr', okn: 'minskar', pr: '15' },
    frisor: { C: '450', fakt: '100 %+6 %=1,06', a: '1,06', n: 4, raw: '568,1', ans: '568', enh: 'kunder', okn: 'ökar', pr: '6' },
    handel: { C: '4,2', fakt: '100 %+5 %=1,05', a: '1,05', n: 3, raw: '4,862', ans: '4,86', enh: 'miljoner kr', okn: 'ökar', pr: '5' },
    hotell: { C: '12 000', fakt: '100 %+8 %=1,08', a: '1,08', n: 5, raw: '17 632', ans: '17 600', enh: 'övernattningar', okn: 'ökar', pr: '8' },
    industri: { C: '2 400 000', fakt: '100 %-10 %=0,9', a: '0,9', n: 5, raw: '1 417 176', ans: '1 417 000', enh: 'kr', okn: 'minskar', pr: '10' },
    natur: { C: '6 000', fakt: '100 %-7 %=0,93', a: '0,93', n: 6, raw: '3 882', ans: '3 880', enh: 'abborrar', okn: 'minskar', pr: '7' },
    restaurang: { C: '115', fakt: '100 %+3 %=1,03', a: '1,03', n: 5, raw: '133,3', ans: '133', enh: 'kr', okn: 'ökar', pr: '3' },
    vvs: { C: '240', fakt: '100 %+15 %=1,15', a: '1,15', n: 4, raw: '419,8', ans: '420', enh: 'värmepumpar', okn: 'ökar', pr: '15' },
    vard: { C: '3 200', fakt: '100 %+4 %=1,04', a: '1,04', n: 8, raw: '4 379,4', ans: '4 379', enh: 'personer', okn: 'ökar', pr: '4' }
  };
  /* 4.6 Exempel 3: när nås gränsen? */
  var EXPGGB = {
    standard: { C: '2 500', gC: '2500', a: '1,12', gA: '1.12', G: '4 500', gG: '4500', okn: true, pr: '12', fakt: '100 %+12 %=1,12', x2: '5,19', x1: '5,2', kon: '4 507', t: 'månader' },
    barn: { C: '300', gC: '300', a: '0,94', gA: '0.94', G: '180', gG: '180', okn: false, pr: '6', fakt: '100 %-6 %=0,94', x2: '8,26', x1: '8,3', kon: '180', t: 'månader' },
    bygg: { C: '28', gC: '28', a: '1,06', gA: '1.06', G: '40', gG: '40', okn: true, pr: '6', fakt: '100 %+6 %=1,06', x2: '6,12', x1: '6,1', kon: '40,0', t: 'år' },
    el: { C: '4 000', gC: '4000', a: '0,985', gA: '0.985', G: '3 200', gG: '3200', okn: false, pr: '1,5', fakt: '100 %-1,5 %=0,985', x2: '14,76', x1: '14,8', kon: '3 198', t: 'år' },
    fordon: { C: '75', gC: '75', a: '0,975', gA: '0.975', G: '60', gG: '60', okn: false, pr: '2,5', fakt: '100 %-2,5 %=0,975', x2: '8,81', x1: '8,8', kon: '60,0', t: 'år' },
    frisor: { C: '450', gC: '450', a: '1,05', gA: '1.05', G: '600', gG: '600', okn: true, pr: '5', fakt: '100 %+5 %=1,05', x2: '5,90', x1: '5,9', kon: '600', t: 'år' },
    handel: { C: '900', gC: '900', a: '1,03', gA: '1.03', G: '1 500', gG: '1500', okn: true, pr: '3', fakt: '100 %+3 %=1,03', x2: '17,28', x1: '17,3', kon: '1 501', t: 'månader' },
    hotell: { C: '2 400', gC: '2400', a: '0,95', gA: '0.95', G: '1 800', gG: '1800', okn: false, pr: '5', fakt: '100 %-5 %=0,95', x2: '5,61', x1: '5,6', kon: '1 801', t: 'år' },
    industri: { C: '1 200', gC: '1200', a: '0,92', gA: '0.92', G: '500', gG: '500', okn: false, pr: '8', fakt: '100 %-8 %=0,92', x2: '10,50', x1: '10,5', kon: '500', t: 'månader' },
    natur: { C: '400', gC: '400', a: '1,15', gA: '1.15', G: '900', gG: '900', okn: true, pr: '15', fakt: '100 %+15 %=1,15', x2: '5,80', x1: '5,8', kon: '900', t: 'år' },
    restaurang: { C: '90', gC: '90', a: '0,96', gA: '0.96', G: '50', gG: '50', okn: false, pr: '4', fakt: '100 %-4 %=0,96', x2: '14,40', x1: '14,4', kon: '50,0', t: 'veckor' },
    vvs: { C: '180 000', gC: '180000', a: '0,94', gA: '0.94', G: '130 000', gG: '130000', okn: false, pr: '6', fakt: '100 %-6 %=0,94', x2: '5,26', x1: '5,3', kon: '129 700', t: 'år' },
    vard: { C: '1 500', gC: '1500', a: '0,93', gA: '0.93', G: '1 000', gG: '1000', okn: false, pr: '7', fakt: '100 %-7 %=0,93', x2: '5,59', x1: '5,6', kon: '999', t: 'år' }
  };
  /* ===== slut ma2a-4.5 ===== */
  /* ===== ma2a-5.1 ===== */
  /* Exempel 1: med och utan extremvärde. */
  /* Exempel 1: med och utan extremvärde. */
  /* Exempel 1: med och utan extremvärde. */
  /* Exempel 1: med och utan extremvärde. */
  /* Exempel 1: med och utan extremvärde. */
  /* Exempel 1: med och utan extremvärde. */
  /* Exempel 1: med och utan extremvärde. */
  /* Exempel 2: medelvärde eller median? */
  var LAGEVARIANT = {
    standard: { v: ['1 400', '1 800', '2 100', '2 200', '2 500', '14 000'], S6: '24 000', m6: '4 000', med6: '2 150', E: '14 000', S5: '10 000', m5: '2 000', med5: '2 100', enh: 'kr' },
    barn: { v: ['12', '14', '15', '17', '17', '57'], S6: '132', m6: '22', med6: '16', E: '57', S5: '75', m5: '15', med5: '15', enh: 'besökare' },
    bygg: { v: ['12', '13', '15', '17', '18', '45'], S6: '120', m6: '20', med6: '16', E: '45', S5: '75', m5: '15', med5: '15', enh: 'dagar' },
    el: { v: ['160', '180', '210', '220', '230', '1 100'], S6: '2 100', m6: '350', med6: '215', E: '1 100', S5: '1 000', m5: '200', med5: '210', enh: 'kWh' },
    fordon: { v: ['1 800', '2 100', '2 500', '2 700', '3 400', '17 500'], S6: '30 000', m6: '5 000', med6: '2 600', E: '17 500', S5: '12 500', m5: '2 500', med5: '2 500', enh: 'kr' },
    frisor: { v: ['380', '420', '460', '480', '510', '1 350'], S6: '3 600', m6: '600', med6: '470', E: '1 350', S5: '2 250', m5: '450', med5: '460', enh: 'kr' },
    handel: { v: ['11', '12', '15', '17', '20', '63'], S6: '138', m6: '23', med6: '16', E: '63', S5: '75', m5: '15', med5: '15', enh: 'jackor' },
    hotell: { v: ['950', '1 050', '1 200', '1 300', '1 500', '4 800'], S6: '10 800', m6: '1 800', med6: '1 250', E: '4 800', S5: '6 000', m5: '1 200', med5: '1 200', enh: 'kr' },
    industri: { v: ['14', '18', '22', '26', '30', '130'], S6: '240', m6: '40', med6: '24', E: '130', S5: '110', m5: '22', med5: '22', enh: 'min' },
    natur: { v: ['17', '20', '24', '28', '31', '90'], S6: '210', m6: '35', med6: '26', E: '90', S5: '120', m5: '24', med5: '24', enh: 'fåglar' },
    restaurang: { v: ['38', '42', '46', '50', '54', '124'], S6: '354', m6: '59', med6: '48', E: '124', S5: '230', m5: '46', med5: '46', enh: 'gäster' },
    vvs: { v: ['260', '290', '330', '350', '370', '1 400'], S6: '3 000', m6: '500', med6: '340', E: '1 400', S5: '1 600', m5: '320', med5: '330', enh: 'liter' },
    vard: { v: ['25', '30', '35', '45', '55', '230'], S6: '420', m6: '70', med6: '40', E: '230', S5: '190', m5: '38', med5: '35', enh: 'min' }
  };
  /* ===== slut ma2a-5.1 ===== */
  /* ===== ma2a-5.2 ===== */
  /* Exempel 2: jämför två lådagram. */
  var LADJAMFOR = {
    standard: { A: ['24', '26', '28', '30', '34'], B: ['20', '24', '30', '34', '38'], kA: '4', kB: '10', vA: '10', vB: '18', enh: 'minuter', cs: 'Linje B' },
    barn: { A: ['12', '13', '14', '15', '17'], B: ['10', '12', '15', '17', '19'], kA: '2', kB: '5', vA: '5', vB: '9', enh: 'år', cs: 'På gård B' },
    bygg: { A: ['3', '4', '5', '6', '8'], B: ['1', '3', '6', '8', '10'], kA: '2', kB: '5', vA: '5', vB: '9', enh: 'dagar', cs: 'Leverantör B' },
    el: { A: ['6', '7', '8', '9', '11'], B: ['4', '6', '9', '11', '13'], kA: '2', kB: '5', vA: '5', vB: '9', enh: 'år', cs: 'Tillverkare B' },
    fordon: { A: ['26', '28', '30', '32', '36'], B: ['22', '26', '32', '36', '40'], kA: '4', kB: '10', vA: '10', vB: '18', enh: 'meter', cs: 'Däck B' },
    frisor: { A: ['10', '15', '20', '25', '35'], B: ['0', '10', '25', '35', '45'], kA: '10', kB: '25', vA: '25', vB: '45', enh: 'minuter', cs: 'På salong B' },
    handel: { A: ['25', '30', '35', '40', '50'], B: ['15', '25', '40', '50', '60'], kA: '10', kB: '25', vA: '25', vB: '45', enh: 'år', cs: 'I butik B' },
    hotell: { A: ['3', '4', '5', '6', '8'], B: ['1', '3', '6', '8', '10'], kA: '2', kB: '5', vA: '5', vB: '9', enh: 'nätter', cs: 'På hotell B' },
    industri: { A: ['44', '46', '48', '50', '54'], B: ['40', '44', '50', '54', '58'], kA: '4', kB: '10', vA: '10', vB: '18', enh: 'sekunder', cs: 'I maskin B' },
    natur: { A: ['18', '22', '26', '30', '38'], B: ['10', '18', '30', '38', '46'], kA: '8', kB: '20', vA: '20', vB: '36', enh: 'cm', cs: 'Sort B' },
    restaurang: { A: ['11', '14', '17', '20', '26'], B: ['5', '11', '20', '26', '32'], kA: '6', kB: '15', vA: '15', vB: '27', enh: 'minuter', cs: 'På restaurang B' },
    vvs: { A: ['4', '6', '8', '10', '14'], B: ['0', '4', '10', '14', '18'], kA: '4', kB: '10', vA: '10', vB: '18', enh: 'dagar', cs: 'I område B' },
    vard: { A: ['15', '20', '25', '30', '40'], B: ['5', '15', '30', '40', '50'], kA: '10', kB: '25', vA: '25', vB: '45', enh: 'minuter', cs: 'På vårdcentral B' }
  };
  /* ===== slut ma2a-5.2 ===== */
  /* ===== ma2a-5.3 ===== */
  /* ===== ma2a-5.3–5.4 ===== */
  /* 5.3 Exempel 2: vem är jämnast? */
  var STDVARIANT = {
    standard: { m: '23', sx: '4,472...', s: '4,5', enh: 'poäng', cmp: '4,5 < 6,8', svar: 'I den första gruppen' },
    barn: { m: '55', sx: '9,354...', s: '9,4', enh: 'min', cmp: '5,5 < 9,4', svar: 'På den andra avdelningen' },
    bygg: { m: '2 400', sx: '2,828...', s: '2,8', enh: 'mm', cmp: '1,2 < 2,8', svar: 'Reglarna från kapsågen' },
    el: { m: '231', sx: '2,121...', s: '2,1', enh: 'V', cmp: '2,1 < 3,5', svar: 'I det första huset' },
    fordon: { m: '30', sx: '1,870...', s: '1,9', enh: 'l/100 km', cmp: '1,9 < 3,4', svar: 'Den första föraren' },
    frisor: { m: '31', sx: '3,240...', s: '3,2', enh: 'min', cmp: '3,2 < 4,6', svar: 'Den första frisören' },
    handel: { m: '43', sx: '4,716...', s: '4,7', enh: 'kunder', cmp: '4,7 < 8,5', svar: 'I den första butiken' },
    hotell: { m: '26', sx: '2,915...', s: '2,9', enh: 'min', cmp: '1,8 < 2,9', svar: 'Kollegan' },
    industri: { m: '120', sx: '1,870...', s: '1,9', enh: 'g', cmp: '0,8 < 1,9', svar: 'Den andra maskinen' },
    natur: { m: '30', sx: '2,915...', s: '2,9', enh: 'kg', cmp: '2,9 < 4,7', svar: 'På den första gården' },
    restaurang: { m: '251', sx: '6,670...', s: '6,7', enh: 'g', cmp: '3,5 < 6,7', svar: 'Den andra kocken' },
    vvs: { m: '53', sx: '1,870...', s: '1,9', enh: '°C', cmp: '0,9 < 1,9', svar: 'I det andra huset' },
    vard: { m: '21', sx: '3,937...', s: '3,9', enh: 'min', cmp: '3,9 < 6,2', svar: 'Den första sjuksköterskan' }
  };
  /* 5.4 Exempel 1: procentsatserna */
  var NORMVARIANT = {
    standard: { v: '154|160|166|172|178', s: '6', enh: 'cm', N: '400', c: '63,6', ung: ' ≈ 64', cr: '64', sak: 'kvinnor' },
    barn: { v: '2 500|3 000|3 500|4 000|4 500', s: '500', enh: 'g', N: '600', c: '95,4', ung: ' ≈ 95', cr: '95', sak: 'barn' },
    bygg: { v: '2 992|2 996|3 000|3 004|3 008', s: '4', enh: 'mm', N: '200', c: '31,8', ung: ' ≈ 32', cr: '32', sak: 'reglar' },
    el: { v: '210|225|240|255|270', s: '15', enh: 'min', N: '300', c: '47,7', ung: ' ≈ 48', cr: '48', sak: 'batterier' },
    fordon: { v: '3 500|4 000|4 500|5 000|5 500', s: '500', enh: 'mil', N: '400', c: '63,6', ung: ' ≈ 64', cr: '64', sak: 'däck' },
    frisor: { v: '70|80|90|100|110', s: '10', enh: 'min', N: '200', c: '31,8', ung: ' ≈ 32', cr: '32', sak: 'färgningar' },
    handel: { v: '260|290|320|350|380', s: '30', enh: 'kunder', N: '300', c: '47,7', ung: ' ≈ 48', cr: '48', sak: 'dagar' },
    hotell: { v: '140|160|180|200|220', s: '20', enh: 'gäster', N: '300', c: '47,7', ung: ' ≈ 48', cr: '48', sak: 'dagar' },
    industri: { v: '490|495|500|505|510', s: '5', enh: 'g', N: '1 000', c: '159', ung: '', cr: '159', sak: 'påsar' },
    natur: { v: '1 000|1 200|1 400|1 600|1 800', s: '200', enh: 'g', N: '400', c: '63,6', ung: ' ≈ 64', cr: '64', sak: 'smågrisar' },
    restaurang: { v: '138|144|150|156|162', s: '6', enh: 'g', N: '200', c: '31,8', ung: ' ≈ 32', cr: '32', sak: 'hamburgare' },
    vvs: { v: '54|56|58|60|62', s: '2', enh: '°C', N: '300', c: '47,7', ung: ' ≈ 48', cr: '48', sak: 'mätningar' },
    vard: { v: '100|110|120|130|140', s: '10', enh: 'mmHg', N: '600', c: '95,4', ung: ' ≈ 95', cr: '95', sak: 'personer' }
  };
  /* ===== slut ma2a-5.3 ===== */
  /* ===== ma2a-5.5 ===== */
  /* ===== ma2a-5.5 och 6.1 ===== */
  /* 5.5 Exempel 2: rubriken med procent */
  var PROCENTVARIANT = {
    standard: { f: '2', e: '4', n: '500', av: 'elever', kv: '2', kp: '200', p: '100', a1: '0,004', a2: '0,008', p1: '0,4', p2: '0,8', pd: '0,4' },
    barn: { f: '4', e: '6', n: '800', av: 'barn', kv: '1,5', kp: '150', p: '50', a1: '0,005', a2: '0,0075', p1: '0,5', p2: '0,75', pd: '0,25' },
    bygg: { f: '2', e: '3', n: '400', av: 'byggarbetare', kv: '1,5', kp: '150', p: '50', a1: '0,005', a2: '0,0075', p1: '0,5', p2: '0,75', pd: '0,25' },
    el: { f: '4', e: '5', n: '1 000', av: 'elektriker', kv: '1,25', kp: '125', p: '25', a1: '0,004', a2: '0,005', p1: '0,4', p2: '0,5', pd: '0,1' },
    fordon: { f: '5', e: '8', n: '500', av: 'lastbilar', kv: '1,6', kp: '160', p: '60', a1: '0,01', a2: '0,016', p1: '1', p2: '1,6', pd: '0,6' },
    frisor: { f: '2', e: '4', n: '400', av: 'kunder', kv: '2', kp: '200', p: '100', a1: '0,005', a2: '0,01', p1: '0,5', p2: '1', pd: '0,5' },
    handel: { f: '10', e: '15', n: '2 000', av: 'kunder', kv: '1,5', kp: '150', p: '50', a1: '0,005', a2: '0,0075', p1: '0,5', p2: '0,75', pd: '0,25' },
    hotell: { f: '5', e: '9', n: '1 000', av: 'gäster', kv: '1,8', kp: '180', p: '80', a1: '0,005', a2: '0,009', p1: '0,5', p2: '0,9', pd: '0,4' },
    industri: { f: '10', e: '14', n: '5 000', av: 'delar', kv: '1,4', kp: '140', p: '40', a1: '0,002', a2: '0,0028', p1: '0,2', p2: '0,28', pd: '0,08' },
    natur: { f: '2', e: '3', n: '250', av: 'kor', kv: '1,5', kp: '150', p: '50', a1: '0,008', a2: '0,012', p1: '0,8', p2: '1,2', pd: '0,4' },
    restaurang: { f: '2', e: '6', n: '4 000', av: 'gäster', kv: '3', kp: '300', p: '200', a1: '0,0005', a2: '0,0015', p1: '0,05', p2: '0,15', pd: '0,1' },
    vvs: { f: '4', e: '7', n: '1 000', av: 'lägenheter', kv: '1,75', kp: '175', p: '75', a1: '0,004', a2: '0,007', p1: '0,4', p2: '0,7', pd: '0,3' },
    vard: { f: '3', e: '6', n: '500', av: 'patienter', kv: '2', kp: '200', p: '100', a1: '0,006', a2: '0,012', p1: '0,6', p2: '1,2', pd: '0,6' }
  };
  /* 6.1 Exempel 2: är hörnet rätt? */
  var HORNVARIANT = {
    standard: { a: '4', b: '3', a2: '16', b2: '9', s: '25', m: '5,1', m2: '26,01', r: '5', enh: 'm' },
    barn: { a: '2,4', b: '1,8', a2: '5,76', b2: '3,24', s: '9', m: '3,05', m2: '9,3025', r: '3', enh: 'm' },
    bygg: { a: '3,2', b: '2,4', a2: '10,24', b2: '5,76', s: '16', m: '4,05', m2: '16,4025', r: '4', enh: 'm' },
    el: { a: '4,8', b: '3,6', a2: '23,04', b2: '12,96', s: '36', m: '6,1', m2: '37,21', r: '6', enh: 'm' },
    fordon: { a: '2,1', b: '2', a2: '4,41', b2: '4', s: '8,41', m: '2,95', m2: '8,7025', r: '2,9', enh: 'm' },
    frisor: { a: '160', b: '120', a2: '25 600', b2: '14 400', s: '40 000', m: '203', m2: '41 209', r: '200', enh: 'cm' },
    handel: { a: '2,4', b: '1', a2: '5,76', b2: '1', s: '6,76', m: '2,65', m2: '7,0225', r: '2,6', enh: 'm' },
    hotell: { a: '6', b: '4,5', a2: '36', b2: '20,25', s: '56,25', m: '7,6', m2: '57,76', r: '7,5', enh: 'm' },
    industri: { a: '150', b: '80', a2: '22 500', b2: '6 400', s: '28 900', m: '172', m2: '29 584', r: '170', enh: 'cm' },
    natur: { a: '12', b: '5', a2: '144', b2: '25', s: '169', m: '13,1', m2: '171,61', r: '13', enh: 'm' },
    restaurang: { a: '210', b: '72', a2: '44 100', b2: '5 184', s: '49 284', m: '224', m2: '50 176', r: '222', enh: 'cm' },
    vvs: { a: '120', b: '64', a2: '14 400', b2: '4 096', s: '18 496', m: '139', m2: '19 321', r: '136', enh: 'cm' },
    vard: { a: '2', b: '1,5', a2: '4', b2: '2,25', s: '6,25', m: '2,55', m2: '6,5025', r: '2,5', enh: 'm' }
  };
  /* ===== slut ma2a-5.5 ===== */
  /* ===== ma2a-6.2 ===== */
  /* 6.2 Exempel 2: avstånd och mittpunkt på en ritning */
  var RITNING = {
    standard: { x1: '1', y1: '2', x2: '8', y2: '6', n1: 'Damm', n2: 'Äppelträd', dx: '7', dy: '4', kv: '49+16', s: '65', d: '8,1', mx: '4,5', my: '4', m: '(4,5; 4)', enh: 'm' },
    barn: { x1: '2', y1: '2', x2: '10', y2: '5', n1: 'Sandlåda', n2: 'Rutschkana', dx: '8', dy: '3', kv: '64+9', s: '73', d: '8,5', mx: '6', my: '3,5', m: '(6; 3,5)', enh: 'm' },
    bygg: { x1: '1', y1: '2', x2: '9', y2: '7', n1: 'Hörn 1', n2: 'Hörn 2', dx: '8', dy: '5', kv: '64+25', s: '89', d: '9,4', mx: '5', my: '4,5', m: '(5; 4,5)', enh: 'm' },
    el: { x1: '1', y1: '3', x2: '10', y2: '7', n1: 'Elcentral', n2: 'Lampa', dx: '9', dy: '4', kv: '81+16', s: '97', d: '9,8', mx: '5,5', my: '5', m: '(5,5; 5)', enh: 'm' },
    fordon: { x1: '3', y1: '2', x2: '12', y2: '8', n1: 'Station 1', n2: 'Station 2', dx: '9', dy: '6', kv: '81+36', s: '117', d: '10,8', mx: '7,5', my: '5', m: '(7,5; 5)', enh: 'km' },
    frisor: { x1: '1', y1: '2', x2: '6', y2: '6', n1: 'Kassa', n2: 'Schampo', dx: '5', dy: '4', kv: '25+16', s: '41', d: '6,4', mx: '3,5', my: '4', m: '(3,5; 4)', enh: 'm' },
    handel: { x1: '2', y1: '2', x2: '8', y2: '5', n1: 'Ingång', n2: 'Kassa', dx: '6', dy: '3', kv: '36+9', s: '45', d: '6,7', mx: '5', my: '3,5', m: '(5; 3,5)', enh: 'm' },
    hotell: { x1: '2', y1: '2', x2: '12', y2: '7', n1: 'Reception', n2: 'Hiss', dx: '10', dy: '5', kv: '100+25', s: '125', d: '11,2', mx: '7', my: '4,5', m: '(7; 4,5)', enh: 'm' },
    industri: { x1: '3', y1: '2', x2: '9', y2: '7', n1: 'Hål 1', n2: 'Hål 2', dx: '6', dy: '5', kv: '36+25', s: '61', d: '7,8', mx: '6', my: '4,5', m: '(6; 4,5)', enh: 'cm' },
    natur: { x1: '2', y1: '2', x2: '9', y2: '8', n1: 'Stolpe 1', n2: 'Stolpe 2', dx: '7', dy: '6', kv: '49+36', s: '85', d: '9,2', mx: '5,5', my: '5', m: '(5,5; 5)', enh: 'm' },
    restaurang: { x1: '1', y1: '2', x2: '6', y2: '4', n1: 'Kylskåp', n2: 'Spis', dx: '5', dy: '2', kv: '25+4', s: '29', d: '5,4', mx: '3,5', my: '3', m: '(3,5; 3)', enh: 'm' },
    vvs: { x1: '2', y1: '2', x2: '6', y2: '9', n1: 'Vattenmätare', n2: 'Beredare', dx: '4', dy: '7', kv: '16+49', s: '65', d: '8,1', mx: '4', my: '5,5', m: '(4; 5,5)', enh: 'm' },
    vard: { x1: '1', y1: '2', x2: '9', y2: '9', n1: 'Stol', n2: 'Kon', dx: '8', dy: '7', kv: '64+49', s: '113', d: '10,6', mx: '5', my: '5,5', m: '(5; 5,5)', enh: 'm' }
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
   * Ingen variant. Båge från faktorn till varje term, sedan ringas de
   * likadana termerna in och slås ihop (mkSamla). */
  window.HANDSKRIFT.registrera('ma2a-forenkla', function (cfg, F) {
    var T = V.mathTools(F), acts = T.acts, padL = T.padL, y = 60, xx;
    var tanke = V.mkTanke(T), multIn = V.mkMultIn(T), samla = V.mkSamla(T);
    function sv(s) { y += 2.4 * F; svar(T, s, padL, y); }
    /* ihop: vilken produkt (0 eller 1) som slås ihop med termen efter
     * parentesen; den andra skrivs som den är, i sin ordning. */
    function del(faktor, t1, op, t2, sist, prod1, prod2, ihop, sammanslagen, svarText, andra) {
      var P = parentes(T, faktor, t1, op, t2, padL, y), x0, x1;
      T.str(sist, P.x, y);
      T.stepEnd();
      var yArc = y - 0.95 * F;
      y += 2.8 * F;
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
      sv('Svar: ' + svarText);
    }
    T.str('a)', padL, y);
    tanke(y, [[['3 multipliceras med VARJE']], [['term i parentesen.']]]);
    y += 4.6 * F;
    del('3', '2x', '+', '5', '-4x', '6x', '+15', 0, '2x', '2x+15', [
      [['6x och -4x är likadana']],
      [['termer: 6x-4x=2x.']]
    ]);
    tanke(y, [[['x gånger x blir x^2, och']], [['x gånger 5 blir 5x.']]]);
    y += 4.4 * F;
    T.str('b)', padL, y);
    y += 3.0 * F;
    del('x', 'x', '+', '5', '-3x', 'x^2', '+5x', 1, '+2x', 'x^2+2x', [
      [['5x och -3x slås ihop. x^2 är']],
      [['inte likadan som x.']]
    ]);
    return { acts: acts, contentW: 620, lastBase: y + 0.9 * F, padL: padL };
  });

  /* -------- ekvationer i flera steg (ma2a-1.1 ex 2). Ingen variant.
   * a) parentes och x i båda led, b) bråk. Båda redovisningslägena. */
  window.HANDSKRIFT.registrera('ma2a-ekvflera', function (cfg, F) {
    var T = V.mathTools(F), acts = T.acts, padL = T.padL, y = 60, xx;
    var tanke = V.mkTanke(T), vagg = !!cfg.vagg, ekvOp = V.mkEkvOp(T, vagg), multIn = V.mkMultIn(T);
    function rad(s, dy) { y += (dy || 2.3) * F; T.str(s, padL, y); T.stepEnd(); }
    function sv(s) { y += 2.4 * F; svar(T, s, padL, y); }
    var xwA = padL + T.adv('4x-12=x+9') + 0.9 * F;
    var xwB = padL + T.adv('2x+1=9') + 1.6 * F;
    var brakVopt = { h0: 1.25, h1: 1.15 };
    T.str('a)', padL, y);
    tanke(y, [[['Först multiplicerar jag in 4.']], [['Sedan samlar jag x i ena ledet.']]]);
    y += 6.0 * F;
    var Q = parentes(T, '4', 'x', '-', '3', padL, y);
    T.str('=x+9', Q.x, y);
    T.stepEnd();
    var yArc = y - 0.95 * F;
    y += 2.6 * F;
    xx = multIn(padL, y, yArc, [
      { fran: Q.f, till: Q.a, skriv: '4x', hojd: 26 },
      { fran: Q.f, till: Q.b, skriv: '-12', hojd: 42, dx: 4 }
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
    sv('Svar: x=7');

    tanke(y, [[['Först tar jag bort termen 1.']], [['Sedan multiplicerar jag med 3.']]]);
    y += 4.4 * F;
    T.str('b)', padL, y);
    y += 2.9 * F;
    xx = T.fracH('2x', '3', padL, y);
    T.str('+1=9', xx, y);
    T.stepEnd();
    y = ekvOp(y, '-1', xwB, function (yb) {
      var q = T.fracH('2x', '3', padL, yb);
      q = T.str('+1', q, yb);
      q = T.str('-1', q, yb, BLUE);
      q = T.str('=9', q, yb);
      T.str('-1', q, yb, BLUE);
    }, { dy: 3.2, dyRes: 3.0, dyVagg: 3.0, vopt: brakVopt });
    xx = T.fracH('2x', '3', padL, y);
    T.str('=8', xx, y);
    T.stepEnd();
    y = ekvOp(y, '·3', xwB, function (yb) {
      var q = T.fracH('2x', '3', padL, yb);
      q = T.str('·3', q, yb, BLUE);
      q = T.str('=8', q, yb);
      T.str('·3', q, yb, BLUE);
    }, { dy: 3.2, dyRes: 2.6, dyVagg: 2.6, vopt: brakVopt });
    T.str('2x=24', padL, y);
    T.stepEnd();
    y = ekvOp(y, '/2', xwB, '2x=24');
    T.str('x=12', padL, y);
    T.stepEnd();
    sv('Svar: x=12');
    return { acts: acts, contentW: 620, lastBase: y + 0.9 * F, padL: padL, ekvval: 1 };
  });

  /* -------- ekvationer med bråk (ma2a-1.1 ex 3). Ingen variant. a) två
   * bråk: varje term gånger 10, b) x i nämnaren. Båda lägena. */
  window.HANDSKRIFT.registrera('ma2a-ekvbrak', function (cfg, F) {
    var T = V.mathTools(F), acts = T.acts, padL = T.padL, y = 60, xx;
    var tanke = V.mkTanke(T), vagg = !!cfg.vagg, ekvOp = V.mkEkvOp(T, vagg);
    function rad(s, dy) { y += (dy || 2.3) * F; T.str(s, padL, y); T.stepEnd(); }
    function sv(s) { y += 2.4 * F; svar(T, s, padL, y); }
    var xwA = padL + T.adv('xx+x=14') + 1.6 * F, xwB = padL + T.adv('20=4x') + 1.4 * F;
    var brakVopt = { h0: 1.25, h1: 1.15 };
    T.str('a)', padL, y);
    tanke(y, [[['Jag multiplicerar med 10, för']], [['10 går att dela med 2 och 5.']]]);
    y += 6.2 * F;
    xx = T.fracH('x', '2', padL, y);
    xx = T.str('+', xx, y);
    xx = T.fracH('x', '5', xx, y);
    T.str('=14', xx, y);
    T.stepEnd();
    y = ekvOp(y, '·10', xwA, function (yb) {
      var q = T.fracH('x', '2', padL, yb);
      q = T.str('·10', q, yb, BLUE);
      q = T.str('+', q, yb);
      q = T.fracH('x', '5', q, yb);
      q = T.str('·10', q, yb, BLUE);
      q = T.str('=14', q, yb);
      T.str('·10', q, yb, BLUE);
    }, { dy: 3.2, dyRes: 2.6, dyVagg: 2.6, vopt: brakVopt });
    T.str('5x+2x=140', padL, y);
    T.stepEnd();
    rad('7x=140');
    y = ekvOp(y, '/7', xwA, '7x=140');
    T.str('x=20', padL, y);
    T.stepEnd();
    sv('Svar: x=20');
    tanke(y, [[['x står i nämnaren. Jag']], [['multiplicerar med x.']]]);
    y += 4.4 * F;
    T.str('b)', padL, y);
    y += 2.9 * F;
    xx = T.fracH('20', 'x', padL, y);
    T.str('=4', xx, y);
    T.stepEnd();
    y = ekvOp(y, '·x', xwB, function (yb) {
      var q = T.fracH('20', 'x', padL, yb);
      q = T.str('·x', q, yb, BLUE);
      q = T.str('=4', q, yb);
      T.str('·x', q, yb, BLUE);
    }, { dy: 3.2, dyRes: 2.6, dyVagg: 2.6, vopt: brakVopt });
    T.str('20=4x', padL, y);
    T.stepEnd();
    y = ekvOp(y, '/4', xwB, '20=4x');
    T.str('5=x', padL, y);
    T.stepEnd();
    sv('Svar: x=5');
    return { acts: acts, contentW: 620, lastBase: y + 0.9 * F, padL: padL, ekvval: 1 };
  });

  /* -------- formel med fast del: lös ut och sätt in (ma2a-1.1 ex 4).
   * 13 varianter (tabellen FORMEL). Först bort med den fasta delen,
   * sedan talet framför variabeln, sedan insättning. */
  window.HANDSKRIFT.registrera('ma2a-formellosut', function (cfg, F) {
    var d = variant(FORMEL, cfg);
    var T = V.mathTools(F), acts = T.acts, padL = T.padL, y = 60, xx;
    var tanke = V.mkTanke(T), vagg = !!cfg.vagg, ekvOp = V.mkEkvOp(T, vagg);
    function sv(s) { y += 2.4 * F; svar(T, s, padL, y); }
    var formel = d.Y + '=' + d.ms + '+' + d.ks + d.X;
    var rad2 = d.Y + '-' + d.ms + '=' + d.ks + d.X;
    var xw = padL + T.adv(formel) + 0.9 * F;
    T.str('a)', padL, y);
    tanke(y, [
      [['Först tar jag bort ' + d.ms + ', sedan']],
      [['dividerar jag med ' + d.ks + '.']]
    ]);
    y += 6.5 * F;
    T.str(formel, padL, y);
    T.stepEnd();
    y = ekvOp(y, '-' + d.ms, xw, formel);
    T.str(rad2, padL, y);
    T.stepEnd();
    y = ekvOp(y, '/' + d.ks, xw, rad2, { dyVagg: 2.9 });
    xx = T.fracH(d.Y + '-' + d.ms, d.ks, padL, y);
    T.str('=' + d.X, xx, y);
    T.stepEnd();
    y += 3.2 * F;
    svarBrak(T, 'Svar: ' + d.X + '=', d.Y + '-' + d.ms, d.ks, padL, y, F);

    tanke(y + 1.3 * F, [
      [['Jag sätter in ' + d.Y + '=' + d.ys + '. Täljaren']],
      [['räknas ut först.']]
    ]);
    y += 5.0 * F;
    T.str('b)', padL, y);
    y += 2.9 * F;
    xx = T.str(d.X + '=', padL, y);
    T.fracH(d.ys + '-' + d.ms, d.ks, xx, y);
    T.stepEnd();
    y += 3.2 * F;
    xx = T.str(d.X + '=', padL, y);
    T.fracH(d.ds, d.ks, xx, y);
    T.stepEnd();
    y += 2.8 * F;
    T.str(d.X + '=' + d.xs, padL, y);
    T.stepEnd();
    sv(d.psv);
    return { acts: acts, contentW: 620, lastBase: y + 0.9 * F, padL: padL, ekvval: 1 };
  });

  /* -------- formel med parentes: trapetsens höjd (ma2a-1.1 ex 5). Ingen
   * variant. Uppgiftens figur ritas inte av. Båda lägena. */
  window.HANDSKRIFT.registrera('ma2a-trapets', function (cfg, F) {
    var T = V.mathTools(F), acts = T.acts, padL = T.padL, y = 60, xx;
    var tanke = V.mkTanke(T), vagg = !!cfg.vagg, ekvOp = V.mkEkvOp(T, vagg);
    function sv(s) { y += 2.4 * F; svar(T, s, padL, y); }
    var xw = padL + T.adv('2A=h(a+b)') + 0.9 * F, brakVopt = { h0: 1.25, h1: 1.15 };
    T.str('a)', padL, y);
    tanke(y, [[['Först multiplicerar jag med 2.']], [['Parentesen är ett enda tal.']]]);
    y += 6.2 * F;
    xx = T.str('A=', padL, y);
    T.fracH('h(a+b)', '2', xx, y);
    T.stepEnd();
    y = ekvOp(y, '·2', xw, function (yb) {
      var q = T.str('A', padL, yb);
      q = T.str('·2', q, yb, BLUE);
      q = T.str('=', q, yb);
      q = T.fracH('h(a+b)', '2', q, yb);
      T.str('·2', q, yb, BLUE);
    }, { dy: 3.2, dyRes: 2.6, dyVagg: 2.6, vopt: brakVopt });
    T.str('2A=h(a+b)', padL, y);
    T.stepEnd();
    y = ekvOp(y, '/(a+b)', xw, function (yb) {
      var q = T.fracH('2A', 'a+b', padL, yb, null, BLUE);
      q = T.str('=', q, yb);
      T.fracH('h(a+b)', 'a+b', q, yb, null, BLUE);
    }, { dy: 3.0, dyRes: 3.0, dyVagg: 2.9 });
    xx = T.fracH('2A', 'a+b', padL, y);
    T.str('=h', xx, y);
    T.stepEnd();
    y += 3.2 * F;
    svarBrak(T, 'Svar: h=', '2A', 'a+b', padL, y, F);
    tanke(y + 1.3 * F, [[['Jag sätter in A=30, a=4']], [['och b=8 i formeln.']]]);
    y += 5.0 * F;
    T.str('b)', padL, y);
    y += 2.9 * F;
    xx = T.str('h=', padL, y);
    xx = T.fracH('2·30', '4+8', xx, y);
    T.stepEnd();
    y += 3.2 * F;
    xx = T.str('h=', padL, y);
    T.fracH('60', '12', xx, y);
    T.stepEnd();
    y += 2.8 * F;
    T.str('h=5', padL, y);
    T.stepEnd();
    sv('Svar: Höjden är 5 cm');
    return { acts: acts, contentW: 620, lastBase: y + 0.9 * F, padL: padL, ekvval: 1 };
  });

  /* ================= ma2a-1.2 Kvadreringsreglerna ================= */

  /* Exempel 1: två parenteser, varje term gånger varje term. Bågarna från
   * första termen ovanför raden, från andra termen underifrån. x-termerna
   * ringas in innan de slås ihop. */
  window.HANDSKRIFT.registrera('ma2a-tvaparenteser', function (cfg, F) {
    var T = V.mathTools(F), acts = T.acts, padL = T.padL, y = 60, xx;
    var tanke = V.mkTanke(T), multIn = V.mkMultIn(T), samla = V.mkSamla(T);
    [
      { b: 'a)', t: ['x', '+', '2', 'x', '+', '6'], m: ['x·x', '+x·6', '+2·x', '+2·6'],
        r: ['x^2', '+6x', '+2x', '+12'], s: '+8x', sv: 'x^2+8x+12',
        t0: [[['Varje term i den första parentesen']], [['gånger varje term i den andra.']]],
        t1: [[['Jag räknar ut produkterna.']]],
        t2: [[['6x och 2x är likadana termer:']], [['6x+2x=8x']]] },
      { b: 'b)', t: ['x', '+', '5', 'x', '-', '3'], m: ['x·x', '+x·(-3)', '+5·x', '+5·(-3)'],
        r: ['x^2', '-3x', '+5x', '-15'], s: '+2x', sv: 'x^2+2x-15',
        t0: [[['Minustecknet hör till 3. Jag']], [['multiplicerar alltså med −3.']]],
        t1: [[['Plus gånger minus blir minus.']]],
        t2: [[['−3x och 5x är likadana termer:']], [['−3x+5x=2x']]] }
    ].forEach(function (d, i) {
      if (i) y += 3.4 * F;
      T.str(d.b, padL, y);
      y += (i ? 2.8 : 3.8) * F;
      var P = [], x = T.str('(', padL, y);
      d.t.forEach(function (s, k) {
        var x0 = x; x = T.str(s, x, y); P.push([x0, x]);
        if (k === 2) x = T.str(')(', x, y);
      });
      T.str(')', x, y);
      T.stepEnd();
      tanke(y, d.t0);
      var yArc = y - 0.95 * F;
      /* I b) börjar bågen till -3 mitt på minustecknet och trean. */
      var sista = d.t[4] === '-' ? [P[4][0], P[5][1]] : P[5];
      y += 3.1 * F;
      xx = T.str('=', padL, y);
      multIn(xx, y, yArc, [
        { fran: P[0], till: P[3], skriv: d.m[0], hojd: 26 },
        { fran: P[0], till: sista, skriv: d.m[1], hojd: 46, dx: 3 },
        { fran: P[2], till: P[3], skriv: d.m[2], hojd: 20, under: true },
        { fran: P[2], till: sista, skriv: d.m[3], hojd: 36, dx: 3, under: true }
      ]);
      T.stepEnd();
      tanke(y, d.t1);
      y += 2.4 * F;
      var t = [];
      xx = T.str('=', padL, y);
      d.r.forEach(function (s) { var x0 = xx; xx = T.str(s, xx, y); t.push([x0, xx, y]); });
      T.stepEnd();
      tanke(y, d.t2);
      y += 2.4 * F;
      samla(padL, y, [
        { skriv: '=x^2' }, { ringar: [t[1], t[2]], skriv: d.s }, { skriv: d.r[3] }
      ]);
      T.stepEnd();
      y += 2.4 * F;
      svar(T, 'Svar: ' + d.sv, padL, y);
    });
    return { acts: acts, contentW: 620, lastBase: y + 0.9 * F, padL: padL };
  });

  /* Utveckla med regeln (ex 2, och ex 1 i 1.3 med konjugatregeln). Bokstaven
   * på egen rad.
   * delar: [{ bokstav, uttryck, regel, insatt, tanke1, tanke2, resultat }] */
  function utvecklaScen(cfg, F, delar) {
    var T = V.mathTools(F), acts = T.acts, padL = T.padL, y = 60;
    var tanke = V.mkTanke(T);
    delar.forEach(function (d, i) {
      if (i) y += 3.4 * F;
      T.str(d.bokstav + ')', padL, y);
      y += (i ? 1.9 : 3.8) * F;
      T.str(d.uttryck, padL, y);
      T.stepEnd();
      tanke(y, d.tanke1);
      y += 3.0 * F;
      medRegel(T, F, d.regel, '=' + d.insatt, padL, y);
      tanke(y, d.tanke2);
      y += 2.4 * F;
      T.str('=' + d.resultat, padL, y);
      T.stepEnd();
      y += 2.4 * F;
      svar(T, 'Svar: ' + d.resultat, padL, y);
    });
    return { acts: acts, contentW: 620, lastBase: y + 0.9 * F, padL: padL };
  }

  window.HANDSKRIFT.registrera('ma2a-kvadrering', function (cfg, F) {
    return utvecklaScen(cfg, F, [
      { bokstav: 'a', uttryck: '(x+5)^2', regel: KV1, insatt: 'x^2+2·x·5+5^2', resultat: 'x^2+10x+25',
        tanke1: [[['Plus i parentesen: första']], [['regeln med a=x och b=5']]],
        tanke2: [[['2·x·5=10x och 5^2=25']]] },
      { bokstav: 'b', uttryck: '(x-8)^2', regel: KV2, insatt: 'x^2-2·x·8+8^2', resultat: 'x^2-16x+64',
        tanke1: [[['Minus i parentesen: andra']], [['regeln med a=x och b=8']]],
        tanke2: [[['Bara mittentermen får']], [['minustecken.']]] },
      { bokstav: 'c', uttryck: '(3x+2)^2', regel: KV1, insatt: '(3x)^2+2·3x·2+2^2', resultat: '9x^2+12x+4',
        tanke1: [[['Första regeln med']], [['a=3x och b=2']]],
        tanke2: [[['Hela 3x kvadreras:']], [['(3x)^2=3x·3x=9x^2']]] }
    ]);
  });

  /* Rad i delar: skriver delarna och returnerar varje dels [x0, x1, y].
   * delar: [text, färg] */
  function radDelar(T, delar, x, y) {
    return delar.map(function (p) {
      var x0 = x; x = T.str(p[0], x, y, p[1] || null); return [x0, x, y];
    });
  }

  /* Exempel 3: förenkla. Teckenbytet skrivs i blått, termer som tar ut
   * varandra och likadana termer ringas in. */
  window.HANDSKRIFT.registrera('ma2a-kvadforenkla', function (cfg, F) {
    var T = V.mathTools(F), acts = T.acts, padL = T.padL, y = 60, xx, t;
    var tanke = V.mkTanke(T), samla = V.mkSamla(T);
    T.str('a)', padL, y);
    y += 3.8 * F;
    T.str('(x-9)^2+18x', padL, y);
    T.stepEnd();
    tanke(y, [[['Jag utvecklar kvadraten']], [['med a=x och b=9']]]);
    y += 3.0 * F;
    var n = regelNot(T, F, KV2, padL, y - 1.45 * F);
    t = radDelar(T, [['='], ['x^2'], ['-18x'], ['+81'], ['+18x']], padL, y);
    regelGom(T, n);
    T.stepEnd();
    tanke(y, [[['−18x och 18x blir 0 tillsammans.']], [['De tar ut varandra.']]]);
    y += 2.4 * F;
    xx = T.str('=', padL, y);
    samla(xx, y, [{ skriv: 'x^2' }, { ringar: [t[2], t[4]], skriv: '' }, { skriv: '+81' }]);
    T.stepEnd();
    y += 2.4 * F;
    svar(T, 'Svar: x^2+81', padL, y);

    y += 3.4 * F;
    T.str('b)', padL, y);
    y += 1.9 * F;
    T.str('(x+4)^2-(x-1)^2', padL, y);
    T.stepEnd();
    tanke(y, [[['Jag börjar med den']], [['första kvadraten.']]]);
    y += 3.0 * F;
    xx = medRegel(T, F, KV1, '=x^2+8x+16', padL, y);
    tanke(y, [[['Minustecknet gäller hela den andra']], [['kvadraten. Den får en parentes.']]]);
    medRegel2(T, F, KV2, '-(x^2-2x+1)', xx, padL, y);
    tanke(y, [[['Alla termer i parentesen']], [['byter tecken.']]]);
    y += 2.4 * F;
    t = radDelar(T, [['='], ['x^2'], ['+8x'], ['+16'], ['-x^2', BLUE], ['+2x', BLUE], ['-1', BLUE]], padL, y);
    T.stepEnd();
    tanke(y, [[['x^2 och −x^2 tar ut varandra.']], [['Sedan slår jag ihop resten.']]]);
    y += 2.4 * F;
    xx = T.str('=', padL, y);
    samla(xx, y, [
      { ringar: [t[1], t[4]], skriv: '' },
      { ringar: [t[2], t[5]], skriv: '10x' },
      { ringar: [t[3], t[6]], skriv: '+15' }
    ]);
    T.stepEnd();
    y += 2.4 * F;
    svar(T, 'Svar: 10x+15', padL, y);
    return { acts: acts, contentW: 620, lastBase: y + 0.9 * F, padL: padL };
  });

  /* Fortsättning på en påbörjad rad: noten börjar vid xNot, texten vid x. */
  function medRegel2(T, F, regel, rad, x, xNot, y) {
    var n = regelNot(T, F, regel, xNot, y - 1.45 * F);
    var xe = T.str(rad, x, y);
    regelGom(T, n);
    T.stepEnd();
    return xe;
  }

  /* Exempel 4: (x+3)^2 = x^2+33. Båda redovisningslägena. */
  window.HANDSKRIFT.registrera('ma2a-kvadekv', function (cfg, F) {
    var T = V.mathTools(F), acts = T.acts, padL = T.padL, y;
    var tanke = V.mkTanke(T), vagg = !!cfg.vagg, ekvOp = V.mkEkvOp(T, vagg);
    var xw = padL + T.adv('x^2+6x+9=x^2+33') + 0.9 * F;
    y = 250;
    T.str('(x+3)^2=x^2+33', padL, y);
    T.stepEnd();
    tanke(y, [[['Först utvecklar jag']], [['kvadraten.']]]);
    y += 3.0 * F;
    medRegel(T, F, KV1, 'x^2+6x+9=x^2+33', padL, y);
    tanke(y, [[['x^2 finns i båda led. Jag']], [['subtraherar x^2 i båda led.']]]);
    y = ekvOp(y, '-x^2', xw, 'x^2+6x+9=x^2+33');
    T.str('6x+9=33', padL, y);
    T.stepEnd();
    tanke(y, [[['Jag tar bort 9.']]]);
    y = ekvOp(y, '-9', xw, '6x+9=33');
    T.str('6x=24', padL, y);
    T.stepEnd();
    tanke(y, [[['x är multiplicerat med 6.']], [['Jag dividerar med 6.']]]);
    y = ekvOp(y, '/6', xw, '6x=24');
    T.str('x=4', padL, y);
    T.stepEnd();
    kontroll(T, F, tanke, y, 'VL=(4+3)^2=7^2=49', 'HL=4^2+33=16+33=49');
    y += 5.8 * F;
    svar(T, 'Svar: x=4', padL, y);
    return { acts: acts, contentW: 620, lastBase: y + 0.9 * F, padL: padL, ekvval: 1 };
  });

  /* Kontroll i den ursprungliga ekvationen, 2,1·F och 3,7·F under y. */
  function kontroll(T, F, tanke, y, vl, hl) {
    tanke(y, [[['Jag kontrollerar i den']], [['ursprungliga ekvationen.']]]);
    T.str(vl, T.padL, y + 2.1 * F);
    T.pause(300);
    T.str(hl, T.padL, y + 3.8 * F);
    T.stepEnd();
  }

  /* ================= ma2a-1.3 Konjugatregeln ================= */

  window.HANDSKRIFT.registrera('ma2a-konjugat', function (cfg, F) {
    return utvecklaScen(cfg, F, [
      { bokstav: 'a', uttryck: '(x+6)(x-6)', regel: KONJ, insatt: 'x^2-6^2', resultat: 'x^2-36',
        tanke1: [[['Samma termer, olika tecken:']], [['konjugatregeln med a=x och b=6']]],
        tanke2: [[['6^2=6·6=36']]] },
      { bokstav: 'b', uttryck: '(2x-7)(2x+7)', regel: KONJ, insatt: '(2x)^2-7^2', resultat: '4x^2-49',
        tanke1: [[['Minus står först nu, men det']], [['spelar ingen roll. a=2x och b=7']]],
        tanke2: [[['Hela 2x kvadreras:']], [['(2x)^2=2x·2x=4x^2']]] }
    ]);
  });

  /* Exempel 2: 52·48 i huvudet. */
  window.HANDSKRIFT.registrera('ma2a-konjugatrakna', function (cfg, F) {
    var T = V.mathTools(F), acts = T.acts, padL = T.padL, y = 130;
    var tanke = V.mkTanke(T);
    T.str('52·48', padL, y);
    T.stepEnd();
    tanke(y, [[['Mitt emellan 48 och 52 ligger 50.']], [['Båda talen ligger 2 från 50.']]]);
    y += 2.4 * F;
    T.str('=(50+2)(50-2)', padL, y);
    T.stepEnd();
    tanke(y, [[['Samma termer, olika tecken:']], [['a=50 och b=2']]]);
    y += 3.0 * F;
    medRegel(T, F, KONJ, '=50^2-2^2', padL, y);
    y += 2.4 * F;
    T.str('=2 500-4', padL, y);
    T.stepEnd();
    y += 2.4 * F;
    T.str('=2 496', padL, y);
    T.stepEnd();
    y += 2.4 * F;
    svar(T, 'Svar: 2 496', padL, y);
    return { acts: acts, contentW: 620, lastBase: y + 0.9 * F, padL: padL };
  });

  /* Exempel 3: (x+2)^2-(x+7)(x-7). En regel per klicksteg. */
  window.HANDSKRIFT.registrera('ma2a-konjugatforenkla', function (cfg, F) {
    var T = V.mathTools(F), acts = T.acts, padL = T.padL, y = 185, xx, t;
    var tanke = V.mkTanke(T), samla = V.mkSamla(T);
    T.str('(x+2)^2-(x+7)(x-7)', padL, y);
    T.stepEnd();
    tanke(y, [[['Först en kvadrat:']], [['första kvadreringsregeln.']]]);
    y += 3.0 * F;
    xx = medRegel(T, F, KV1, '=x^2+4x+4', padL, y);
    tanke(y, [[['Sedan samma termer med olika']], [['tecken. Minus framför: parentes.']]]);
    medRegel2(T, F, KONJ, '-(x^2-49)', xx, padL, y);
    tanke(y, [[['Båda termerna i parentesen']], [['byter tecken.']]]);
    y += 2.4 * F;
    t = radDelar(T, [['='], ['x^2'], ['+4x'], ['+4'], ['-x^2', BLUE], ['+49', BLUE]], padL, y);
    T.stepEnd();
    tanke(y, [[['x^2 och −x^2 tar ut varandra.']], [['Sedan slår jag ihop talen.']]]);
    y += 2.4 * F;
    xx = T.str('=', padL, y);
    samla(xx, y, [
      { ringar: [t[1], t[4]], skriv: '' },
      { skriv: '4x' },
      { ringar: [t[3], t[5]], skriv: '+53' }
    ]);
    T.stepEnd();
    y += 2.4 * F;
    svar(T, 'Svar: 4x+53', padL, y);
    return { acts: acts, contentW: 620, lastBase: y + 0.9 * F, padL: padL };
  });

  /* Exempel 4: (x+4)(x-4) = x(x-2). Vänsterledet med konjugatregeln,
   * högerledet med bågar från x. Båda redovisningslägena. */
  window.HANDSKRIFT.registrera('ma2a-konjugatekv', function (cfg, F) {
    var T = V.mathTools(F), acts = T.acts, padL = T.padL, y, xx;
    var tanke = V.mkTanke(T), vagg = !!cfg.vagg, ekvOp = V.mkEkvOp(T, vagg), multIn = V.mkMultIn(T);
    var xw = padL + T.adv('x^2-16=x^2-2x') + 0.9 * F;
    y = 250;
    T.str('(x+4)(x-4)=x(x-2)', padL, y);
    T.stepEnd();
    tanke(y, [[['Vänsterledet: samma termer,']], [['olika tecken.']]]);
    y += 3.0 * F;
    xx = medRegel(T, F, KONJ, 'x^2-16=', padL, y, true);
    var P = parentes(T, 'x', 'x', '-', '2', xx, y);
    T.stepEnd();
    var yArc = y - 0.95 * F;
    tanke(y, [[['Högerledet: jag multiplicerar']], [['in x i parentesen.']]]);
    y += 2.4 * F;
    xx = T.str('x^2-16=', padL, y);
    multIn(xx, y, yArc, [
      { fran: P.f, till: P.a, skriv: 'x^2', hojd: 26 },
      { fran: P.f, till: P.b, skriv: '-2x', hojd: 42, dx: 4 }
    ]);
    T.stepEnd();
    tanke(y, [[['x^2 finns i båda led. Jag']], [['subtraherar x^2 i båda led.']]]);
    y = ekvOp(y, '-x^2', xw, 'x^2-16=x^2-2x');
    T.str('-16=-2x', padL, y);
    T.stepEnd();
    tanke(y, [[['Jag adderar 2x, så att']], [['x-termen blir positiv.']]]);
    y = ekvOp(y, '+2x', xw, '-16=-2x');
    T.str('2x-16=0', padL, y);
    T.stepEnd();
    tanke(y, [[['Jag tar bort −16 genom']], [['att addera 16.']]]);
    y = ekvOp(y, '+16', xw, '2x-16=0');
    T.str('2x=16', padL, y);
    T.stepEnd();
    y = ekvOp(y, '/2', xw, '2x=16');
    T.str('x=8', padL, y);
    T.stepEnd();
    kontroll(T, F, tanke, y, 'VL=(8+4)(8-4)=12·4=48', 'HL=8(8-2)=8·6=48');
    y += 5.8 * F;
    svar(T, 'Svar: x=8', padL, y);
    return { acts: acts, contentW: 620, lastBase: y + 0.9 * F, padL: padL, ekvval: 1 };
  });

  /* ================= ma2a-1.4 Faktorisering ================= */

  /* Exempel 1: bryt ut. Faktorn och den öppnande parentesen, sedan
   * termerna en i taget och den stängande parentesen med sista termen
   * (PARENTESEN STÄNGS SIST). */
  window.HANDSKRIFT.registrera('ma2a-brytaut', function (cfg, F) {
    var T = V.mathTools(F), acts = T.acts, padL = T.padL, y = 60, xx;
    var tanke = V.mkTanke(T);
    function del(bokstav, uttryck, faktor, t1, t2, kontroll, tankar) {
      T.str(bokstav + ')', padL, y);
      y += 1.9 * F;
      T.str(uttryck, padL, y);
      T.stepEnd();
      tanke(y, tankar[0]);
      y += 2.4 * F;
      xx = T.str('=' + faktor + '(', padL, y);
      T.stepEnd();
      tanke(y, tankar[1]);
      xx = T.str(t1, xx, y);
      T.stepEnd();
      tanke(y, tankar[2]);
      T.str(t2 + ')', xx, y);
      T.stepEnd();
      y += 3.6 * F;
      T.str('Kontroll: multiplicerar in', padL, y - 1.5 * F, null, 0.62);
      T.str(kontroll, padL, y);
      T.stepEnd();
      y += 2.4 * F;
      svar(T, 'Svar: ' + faktor + '(' + t1 + t2 + ')', padL, y);
    }
    del('a', '20x-12', '4', '5x', '-3', '4(5x-3)=20x-12', [
      [[['20 och 12 går att dela med 2,']], [['men också med 4. Jag tar']], [['det största talet, 4.']]],
      [[['4 gånger vad blir 20x?']], [['Jo, 5x.']]],
      [[['4 gånger vad blir 12? Jo, 3.']], [['Minustecknet följer med.']]]
    ]);
    y += 3.4 * F;
    del('b', '10x^2+15x', '5x', '2x', '+3', '5x(2x+3)=10x^2+15x', [
      [[['10 och 15 går att dela med 5,']], [['och båda termerna innehåller']], [['x. Jag bryter ut 5x.']]],
      [[['5x gånger vad blir 10x^2?']], [['Jo, 2x.']]],
      [[['5x gånger vad blir 15x?']], [['Jo, 3.']]]
    ]);
    return { acts: acts, contentW: 620, lastBase: y + 0.9 * F, padL: padL };
  });

  var KONJB = 'Konjugatregeln: a^2-b^2=(a+b)(a-b)';
  var KV1B = 'Första kvadreringsregeln: a^2+2ab+b^2=(a+b)^2';
  var KV2B = 'Andra kvadreringsregeln: a^2-2ab+b^2=(a-b)^2';

  /* Exempel 2: konjugatregeln baklänges. */
  window.HANDSKRIFT.registrera('ma2a-faktkonjugat', function (cfg, F) {
    var T = V.mathTools(F), acts = T.acts, padL = T.padL, y = 60;
    var tanke = V.mkTanke(T);
    function del(bokstav, uttryck, kvadrater, svarText, tankar) {
      T.str(bokstav + ')', padL, y);
      y += 1.9 * F;
      T.str(uttryck, padL, y);
      T.stepEnd();
      tanke(y, tankar[0]);
      y += 2.4 * F;
      T.str('=' + kvadrater, padL, y);
      T.stepEnd();
      tanke(y, tankar[1]);
      y += 3.0 * F;
      medRegel(T, F, KONJB, '=' + svarText, padL, y);
      y += 2.4 * F;
      svar(T, 'Svar: ' + svarText, padL, y);
    }
    del('a', 'x^2-64', 'x^2-8^2', '(x+8)(x-8)', [
      [[['64 är 8 gånger 8, så det är']], [['en kvadrat minus en kvadrat.']]],
      [[['Konjugatregeln baklänges']], [['med a=x och b=8.']]]
    ]);
    y += 3.4 * F;
    del('b', '4x^2-9', '(2x)^2-3^2', '(2x+3)(2x-3)', [
      [[['2x gånger 2x är 4x^2,']], [['och 3 gånger 3 är 9.']]],
      [[['Konjugatregeln baklänges']], [['med a=2x och b=3.']]]
    ]);
    return { acts: acts, contentW: 620, lastBase: y + 0.9 * F, padL: padL };
  });

  /* Exempel 3: är det en kvadrat? Den dubbla produkten jämförs med
   * mittentermen, och de ringas in (JÄMFÖRELSE MED RINGAR). */
  window.HANDSKRIFT.registrera('ma2a-faktkvadrat', function (cfg, F) {
    var T = V.mathTools(F), acts = T.acts, padL = T.padL, y = 60;
    var tanke = V.mkTanke(T);
    function del(bokstav, fore, mitten, efter, tankar, prod, dubbla) {
      var x0, x1, p0, p1, yu, r;
      T.str(bokstav + ')', padL, y);
      y += 1.9 * F;
      yu = y;
      x0 = T.str(fore, padL, y);
      x1 = T.str(mitten, x0, y);
      T.str(efter, x1, y);
      T.stepEnd();
      tanke(y, tankar[0]);
      y += 3.9 * F;
      T.str('Räknar ut den dubbla produkten', padL, y - 1.6 * F, null, 0.62);
      p0 = T.str(prod + '=', padL, y);
      p1 = T.str(dubbla, p0, y);
      T.stepEnd();
      tanke(y, tankar[1]);
      r = [T.ring(x0 + 0.1 * F, x1, yu), T.ring(p0, p1, y)];
      T.stepEnd();
      r.forEach(function (st) { T.fade(st); });
    }
    del('a', 'x^2', '-12x', '+36', [
      [[['x^2 är en kvadrat, och 36']], [['är 6 gånger 6. Då är a=x']], [['och b=6.']]],
      [[['Stämmer det med']], [['mittentermen? Ja, 12x.']]]
    ], '2·x·6', '12x');
    tanke(y, [[['Mittentermen har minus, så']], [['det blir minus i parentesen.']]]);
    y += 3.2 * F;
    medRegel(T, F, KV2B, 'x^2-12x+36=(x-6)^2', padL, y);
    y += 2.4 * F;
    svar(T, 'Svar: (x-6)^2', padL, y);
    y += 3.4 * F;
    del('b', 'x^2', '+10x', '+16', [
      [[['16 är 4 gånger 4, så här']], [['är a=x och b=4.']]],
      [[['Stämmer det med']], [['mittentermen? Nej, den är']], [['10x. Ingen regel passar.']]]
    ], '2·x·4', '8x');
    y += 2.4 * F;
    T.str('Mittentermen är 10x, inte 8x', padL, y);
    T.stepEnd();
    y += 2.4 * F;
    T.str('Svar: Uttrycket går inte att skriva', padL, y);
    y += 1.9 * F;
    var xe = T.str('som en kvadrat', padL, y);
    T.underline(xe, y);
    T.stepEnd();
    return { acts: acts, contentW: 620, lastBase: y + 0.9 * F, padL: padL };
  });

  /* Exempel 4: bryt ut först, använd sedan en regel. */
  window.HANDSKRIFT.registrera('ma2a-fakttvasteg', function (cfg, F) {
    var T = V.mathTools(F), acts = T.acts, padL = T.padL, y = 60, xx;
    var tanke = V.mkTanke(T);
    function del(bokstav, uttryck, faktor, termer, regel, svarText, tankar) {
      T.str(bokstav + ')', padL, y);
      y += 1.9 * F;
      T.str(uttryck, padL, y);
      T.stepEnd();
      tanke(y, tankar[0]);
      y += 2.4 * F;
      xx = T.str('=' + faktor + '(', padL, y);
      T.stepEnd();
      termer.forEach(function (s, i) {
        tanke(y, tankar[1 + i]);
        xx = T.str(s + (i === termer.length - 1 ? ')' : ''), xx, y);
        T.stepEnd();
      });
      tanke(y, tankar[1 + termer.length]);
      y += 3.0 * F;
      medRegel(T, F, regel, '=' + svarText, padL, y);
      y += 2.4 * F;
      svar(T, 'Svar: ' + svarText, padL, y);
    }
    del('a', '3x^2-75', '3', ['x^2', '-25'], KONJB, '3(x+5)(x-5)', [
      [[['Ingen regel passar direkt.']], [['Men 3 går att bryta ut.']]],
      [[['3 gånger vad blir 3x^2?']], [['Jo, x^2.']]],
      [[['3 gånger vad blir 75?']], [['Jo, 25.']]],
      [[['25 är 5 gånger 5. Nu passar']], [['konjugatregeln på parentesen.']], [['3 står kvar framför.']]]
    ]);
    y += 3.4 * F;
    del('b', '2x^2+16x+32', '2', ['x^2', '+8x', '+16'], KV1B, '2(x+4)^2', [
      [[['Alla tre termerna går att']], [['dela med 2. Jag bryter ut 2.']]],
      [[['2 gånger vad blir 2x^2?']], [['Jo, x^2.']]],
      [[['2 gånger vad blir 16x?']], [['Jo, 8x.']]],
      [[['2 gånger vad blir 32?']], [['Jo, 16.']]],
      [[['16 är 4 gånger 4, och']], [['2·x·4=8x stämmer med']], [['mittentermen.']]]
    ]);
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

  /* Exempel 1: a) x²=81, b) x²−11=25. */
  window.HANDSKRIFT.registrera('ma2a-xkvadrat', function (cfg, F) {
    var T = V.mathTools(F), acts = T.acts, padL = T.padL, y = 60;
    var tanke = V.mkTanke(T), vagg = !!cfg.vagg, ekvOp = V.mkEkvOp(T, vagg);
    var xw = padL + T.adv('x^2-11=25') + 0.9 * F;
    T.str('a)', padL, y);
    y += 1.9 * F;
    T.str('x^2=81', padL, y);
    T.stepEnd();
    tanke(y, [[['x^2 står ensamt. Jag drar']], [['roten ur båda led och skriver']], [['± framför rottecknet.']]]);
    y += 2.6 * F;
    y = rotRader(T, F, 'x', '81', '9', padL, y);
    y += 2.4 * F;
    svar(T, 'Svar: x=±9', padL, y);

    y += 3.4 * F;
    T.str('b)', padL, y);
    y += 1.9 * F;
    T.str('x^2-11=25', padL, y);
    T.stepEnd();
    tanke(y, [[['Först ska x^2 stå ensamt.']], [['Jag adderar 11 i båda led.']]]);
    y = ekvOp(y, '+11', xw, 'x^2-11=25');
    T.str('x^2=36', padL, y);
    T.stepEnd();
    tanke(y, [[['Nu drar jag roten ur båda led.']]]);
    y += 2.6 * F;
    y = rotRader(T, F, 'x', '36', '6', padL, y);
    y += 2.4 * F;
    svar(T, 'Svar: x=±6', padL, y);
    return { acts: acts, contentW: 620, lastBase: y + 0.9 * F, padL: padL, ekvval: 1 };
  });

  /* Exempel 2: a) 3x²−12=0, b) 2x²+11=3 (saknar lösning). */
  window.HANDSKRIFT.registrera('ma2a-xkvadratensam', function (cfg, F) {
    var T = V.mathTools(F), acts = T.acts, padL = T.padL, y = 60, xe;
    var tanke = V.mkTanke(T), vagg = !!cfg.vagg, ekvOp = V.mkEkvOp(T, vagg);
    var xw = padL + T.adv('2x^2+11=3') + 0.9 * F;
    T.str('a)', padL, y);
    y += 1.9 * F;
    T.str('3x^2-12=0', padL, y);
    T.stepEnd();
    tanke(y, [[['Jag tar bort −12 genom']], [['att addera 12 i båda led.']]]);
    y = ekvOp(y, '+12', xw, '3x^2-12=0');
    T.str('3x^2=12', padL, y);
    T.stepEnd();
    tanke(y, [[['3 multipliceras med x^2. Jag']], [['dividerar båda led med 3.']]]);
    y = ekvOp(y, '/3', xw, '3x^2=12');
    T.str('x^2=4', padL, y);
    T.stepEnd();
    tanke(y, [[['x^2 står ensamt. Nu drar']], [['jag roten ur båda led.']]]);
    y += 2.6 * F;
    y = rotRader(T, F, 'x', '4', '2', padL, y);
    y += 2.4 * F;
    svar(T, 'Svar: x=±2', padL, y);

    y += 3.4 * F;
    T.str('b)', padL, y);
    y += 1.9 * F;
    T.str('2x^2+11=3', padL, y);
    T.stepEnd();
    tanke(y, [[['Jag subtraherar 11']], [['i båda led.']]]);
    y = ekvOp(y, '-11', xw, '2x^2+11=3');
    T.str('2x^2=-8', padL, y);
    T.stepEnd();
    tanke(y, [[['Jag dividerar båda led med 2.']]]);
    y = ekvOp(y, '/2', xw, '2x^2=-8');
    T.str('x^2=-4', padL, y);
    T.stepEnd();
    tanke(y, [[['Ett tal gånger sig självt']], [['blir aldrig negativt.']]]);
    y += 2.6 * F;
    svar(T, 'Svar: Ekvationen saknar lösning', padL, y);
    return { acts: acts, contentW: 620, lastBase: y + 0.9 * F, padL: padL, ekvval: 1 };
  });

  /* Exempel 3: x²+5=35 med räknare. */
  window.HANDSKRIFT.registrera('ma2a-xkvadratrot', function (cfg, F) {
    var T = V.mathTools(F), acts = T.acts, padL = T.padL, y = 60;
    var tanke = V.mkTanke(T), vagg = !!cfg.vagg, ekvOp = V.mkEkvOp(T, vagg);
    var xw = padL + T.adv('x^2+5=35') + 0.9 * F, xx;
    T.str('x^2+5=35', padL, y);
    T.stepEnd();
    tanke(y, [[['Först ska x^2 stå ensamt.']], [['Jag subtraherar 5 i båda led.']]]);
    y = ekvOp(y, '-5', xw, 'x^2+5=35');
    T.str('x^2=30', padL, y);
    T.stepEnd();
    tanke(y, [[['Jag drar roten ur båda led.']]]);
    y += 2.6 * F;
    xx = T.str('x=±', padL, y);
    T.rot('30', xx + 0.15 * F, y);
    T.stepEnd();
    tanke(y, [[['Räknaren visar 5,477... Den']], [['tredje decimalen är 7, så']], [['jag avrundar uppåt.']]]);
    y += 2.6 * F;
    T.str('x≈±5,48', padL, y);
    T.stepEnd();
    y += 2.4 * F;
    svar(T, 'Svar: x≈±5,48', padL, y);
    return { acts: acts, contentW: 620, lastBase: y + 0.9 * F, padL: padL, ekvval: 1 };
  });

  /* Exempel 4: n·X²=A med 13 varianter (tabellen KVADRAT). */
  window.HANDSKRIFT.registrera('ma2a-kvadratyta', function (cfg, F) {
    var d = variant(KVADRAT, cfg);
    var T = V.mathTools(F), acts = T.acts, padL = T.padL, y;
    var tanke = V.mkTanke(T), vagg = !!cfg.vagg, ekvOp = V.mkEkvOp(T, vagg);
    var rad = d.n + (d.el ? '·' : '') + d.X + '^2=' + d.A;
    var xw = padL + T.adv(rad) + 0.9 * F;
    y = 60 + 1.6 * F;
    if (d.el) {
      T.str('R·I^2=P', padL, y);
      T.stepEnd();
      tanke(y, [[['Jag sätter in R=' + d.n]], [['och P=' + d.A + '.']]]);
    } else {
      T.str('Bredden är x och ' + (d.hog ? 'höjden' : 'längden') + ' ' + d.n + 'x', padL, y - 1.6 * F, null, 0.62);
      T.str('x·' + d.n + 'x=' + d.A, padL, y);
      T.stepEnd();
      tanke(y, [[['x gånger ' + d.n + 'x är ' + d.n + 'x^2.']]]);
    }
    y += 2.4 * F;
    T.str(rad, padL, y);
    T.stepEnd();
    tanke(y, [[['Jag dividerar båda led']], [['med ' + d.n + '.']]]);
    y = ekvOp(y, '/' + d.n, xw, rad);
    T.str(d.X + '^2=' + d.q, padL, y);
    T.stepEnd();
    tanke(y, [[['Jag drar roten ur båda led.']]]);
    y += 2.6 * F;
    y = rotRader(T, F, d.X, d.q, d.r, padL, y);
    tanke(y, d.el ? [[['Vi frågar hur stor strömmen']], [['är. Då passar bara 3.']]]
                  : [[['En bredd kan inte vara']], [['negativ. Bara ' + d.r + ' passar.']]]);
    y += 2.4 * F;
    svar(T, 'Svar: ' + d.r + ' ' + d.u, padL, y);
    return { acts: acts, contentW: 620, lastBase: y + 0.9 * F, padL: padL, ekvval: 1 };
  });

  /* Exempel 5: (x−3)²=25. */
  window.HANDSKRIFT.registrera('ma2a-xparentes', function (cfg, F) {
    var T = V.mathTools(F), acts = T.acts, padL = T.padL, y = 60;
    var tanke = V.mkTanke(T), vagg = !!cfg.vagg, ekvOp = V.mkEkvOp(T, vagg);
    var xw = padL + T.adv('x-3=-5') + 0.9 * F;
    T.str('(x-3)^2=25', padL, y);
    T.stepEnd();
    tanke(y, [[['Hela parentesen är i kvadrat']], [['och står ensam. Jag drar']], [['roten ur båda led.']]]);
    y += 2.6 * F;
    y = rotRader(T, F, 'x-3', '25', '5', padL, y);
    tanke(y, [[['±5 ger två ekvationer, en']], [['med 5 och en med −5.']]]);
    y += 3.8 * F;
    T.str('Första ekvationen, med plus', padL, y - 1.6 * F, null, 0.62);
    T.str('x-3=5', padL, y);
    T.stepEnd();
    y = ekvOp(y, '+3', xw, 'x-3=5');
    T.str('x_1=8', padL, y);
    T.stepEnd();
    y += 4.0 * F;
    T.str('Andra ekvationen, med minus', padL, y - 1.6 * F, null, 0.62);
    T.str('x-3=-5', padL, y);
    T.stepEnd();
    y = ekvOp(y, '+3', xw, 'x-3=-5');
    T.str('x_2=-2', padL, y);
    T.stepEnd();
    y += 2.8 * F;
    svar(T, 'Svar: x_1=8 och x_2=-2', padL, y);
    return { acts: acts, contentW: 620, lastBase: y + 0.9 * F, padL: padL, ekvval: 1 };
  });

  /* ================= ma2a-1.6 Nollproduktmetoden ================= */

  /* Faktorerna löses i var sin kolumn: "f1=0  eller  f2=0" och varje
   * ekvation rakt under. I läget Väggen flyttas högerkolumnen (NP_X2V), så
   * att väggen ryms i vänsterkolumnen. np = { T, F, x2, op } */
  var NP_X2 = 330, NP_X2V = 365;
  function npKolumner(T, F, vagg) {
    return { T: T, F: F, x2: T.padL + (vagg ? NP_X2V : NP_X2), op: V.mkEkvOp(T, vagg) };
  }
  function npEller(np, v1, v2, y) {
    var T = np.T;
    T.str(v1, T.padL, y);
    T.pause(200);
    T.str('eller', np.x2 - 3.2 * np.F, y, null, 0.62);
    T.pause(200);
    T.str(v2, np.x2, y);
    T.stepEnd();
  }
  function npLos(np, l1, l2, y) {
    np.T.str(l1, np.T.padL, y);
    np.T.pause(260);
    np.T.str(l2, np.x2, y);
    np.T.stepEnd();
  }
  /* operation på ekvationen i kolumn 1 eller 2, returnerar nästa rads y */
  function npOp(np, kol, y, op, ekv, opt) {
    var o = { x0: kol === 2 ? np.x2 : np.T.padL }, k;
    for (k in opt || {}) o[k] = opt[k];
    return np.op(y, op, o.x0 + np.T.adv(ekv) + 0.7 * np.F, ekv, o);
  }
  /* "a)" ensam på raden, uttrycket under */
  function npBokstav(T, F, b, y) { T.str(b, T.padL, y); T.stepEnd(); return y + 1.9 * F; }

  window.HANDSKRIFT.registrera('ma2a-nollprod', function (cfg, F) {
    var T = V.mathTools(F), acts = T.acts, padL = T.padL, y, y2;
    var tanke = V.mkTanke(T), vagg = !!cfg.vagg, np = npKolumner(T, F, vagg);
    y = npBokstav(T, F, 'a)', 100);
    T.str('(x-3)(x+5)=0', padL, y);
    T.stepEnd();
    tanke(y, [[['Produkten är 0, så någon av']], [['parenteserna måste vara 0.']]]);
    y += 3.2 * F;
    npEller(np, 'x-3=0', 'x+5=0', y);
    y2 = npOp(np, 1, y, '+3', 'x-3=0');
    npOp(np, 2, y, '-5', 'x+5=0');
    y = y2;
    npLos(np, 'x_1=3', 'x_2=-5', y);
    tanke(y, [[['Kontroll: 0 · 8 = 0 och']], [['−8 · 0 = 0. Båda stämmer.']]]);
    y += 2.6 * F;
    svar(T, 'Svar: x_1=3 och x_2=-5', padL, y);

    y = npBokstav(T, F, 'b)', y + 3.4 * F);
    T.str('x(2x-7)=0', padL, y);
    T.stepEnd();
    tanke(y, [[['De två faktorerna är '], ['x', 1], [' och']], [['2'], ['x', 1], [' − 7. Någon av dem är 0.']]]);
    y += 2.8 * F;
    npEller(np, 'x=0', '2x-7=0', y);
    y = npOp(np, 2, y, '+7', '2x-7=0');
    T.str('2x=7', np.x2, y);
    T.stepEnd();
    y = npOp(np, 2, y, '/2', '2x=7', { dyVagg: 2.4 });
    npLos(np, 'x_1=0', 'x_2=3,5', y);
    y += 2.6 * F;
    svar(T, 'Svar: x_1=0 och x_2=3,5', padL, y);
    return { acts: acts, contentW: 660, lastBase: y + 0.9 * F, padL: padL, ekvval: 1 };
  });

  /* Ex 2: x²−6x=0. x bryts ut (parentesen stängs sist). */
  window.HANDSKRIFT.registrera('ma2a-nollprodbryt', function (cfg, F) {
    var T = V.mathTools(F), acts = T.acts, padL = T.padL, y = 110, xx;
    var tanke = V.mkTanke(T), vagg = !!cfg.vagg, np = npKolumner(T, F, vagg);
    T.str('x^2-6x=0', padL, y);
    T.stepEnd();
    tanke(y, [[['Det står redan 0 i högerledet.']], [['Båda termerna innehåller '], ['x', 1], [',']], [['så jag bryter ut '], ['x', 1], ['.']]]);
    y += 2.6 * F;
    xx = T.str('x(', padL, y);
    T.stepEnd();
    xx = T.str('x', xx, y);
    T.stepEnd();
    T.str('-6)=0', xx, y);
    T.stepEnd();
    tanke(y, [[['Nu är vänsterledet en produkt.']], [['Någon av faktorerna är 0.']]]);
    y += 2.8 * F;
    npEller(np, 'x=0', 'x-6=0', y);
    y = npOp(np, 2, y, '+6', 'x-6=0');
    npLos(np, 'x_1=0', 'x_2=6', y);
    tanke(y, [[['Kontroll: 0² − 6 · 0 = 0 och']], [['6² − 6 · 6 = 36 − 36 = 0.']]]);
    y += 2.6 * F;
    svar(T, 'Svar: x_1=0 och x_2=6', padL, y);
    return { acts: acts, contentW: 660, lastBase: y + 0.9 * F, padL: padL, ekvval: 1 };
  });

  /* Ex 3: 3x²=12x. Allt till ett led, bryt ut 3x. */
  window.HANDSKRIFT.registrera('ma2a-nollprodekv', function (cfg, F) {
    var T = V.mathTools(F), acts = T.acts, padL = T.padL, y = 180, xx;
    var tanke = V.mkTanke(T), vagg = !!cfg.vagg, ekvOp = V.mkEkvOp(T, vagg);
    var np = npKolumner(T, F, vagg);
    T.str('3x^2=12x', padL, y);
    T.stepEnd();
    tanke(y, [[['Jag dividerar inte med '], ['x', 1], ['. Då']], [['försvinner lösningen '], ['x', 1], [' = 0.']], [['Jag samlar allt i ett led.']]]);
    y = ekvOp(y, '-12x', padL + T.adv('3x^2=12x') + 0.9 * F, '3x^2=12x');
    T.str('3x^2-12x=0', padL, y);
    T.stepEnd();
    tanke(y, [[['Båda termerna går att dela']], [['med 3'], ['x', 1], ['. Jag bryter ut 3'], ['x', 1], ['.']]]);
    y += 2.6 * F;
    xx = T.str('3x(', padL, y);
    T.stepEnd();
    xx = T.str('x', xx, y);
    T.stepEnd();
    T.str('-4)=0', xx, y);
    T.stepEnd();
    y += 2.8 * F;
    npEller(np, '3x=0', 'x-4=0', y);
    tanke(y, [[['3'], ['x', 1], [' är 0 bara när '], ['x', 1], [' är 0.']]]);
    y = npOp(np, 2, y, '+4', 'x-4=0');
    npLos(np, 'x_1=0', 'x_2=4', y);
    tanke(y, [[['Kontroll av '], ['x', 1], [' = 4:']], [['3 · 4² = 48 och 12 · 4 = 48.']]]);
    y += 2.6 * F;
    svar(T, 'Svar: x_1=0 och x_2=4', padL, y);
    return { acts: acts, contentW: 660, lastBase: y + 0.9 * F, padL: padL, ekvval: 1 };
  });

  /* Ex 4: x²+12x+36=0. Kvadreringsregeln baklänges, en enda lösning. */
  window.HANDSKRIFT.registrera('ma2a-nollprodkvadrat', function (cfg, F) {
    var T = V.mathTools(F), acts = T.acts, padL = T.padL, y = 170;
    var tanke = V.mkTanke(T), vagg = !!cfg.vagg, ekvOp = V.mkEkvOp(T, vagg);
    T.str('x^2+12x+36=0', padL, y);
    T.stepEnd();
    tanke(y, [[['36 = 6² och 12'], ['x', 1], [' = 2 · '], ['x', 1], [' · 6.']], [['Då passar första kvadrerings-']], [['regeln baklänges.']]]);
    y += 4.2 * F;
    medRegel(T, F, KV1B, '(x+6)^2=0', padL, y);
    y += 2.5 * F;
    T.str('(x+6)(x+6)=0', padL, y);
    T.stepEnd();
    tanke(y, [[['Båda faktorerna är '], ['x', 1], [' + 6.']], [['Då blir det bara en ekvation.']]]);
    y += 2.5 * F;
    T.str('x+6=0', padL, y);
    T.stepEnd();
    y = ekvOp(y, '-6', padL + T.adv('x+6=0') + 0.9 * F, 'x+6=0');
    T.str('x=-6', padL, y);
    T.stepEnd();
    tanke(y, [[['Kontroll: (−6)² + 12 · (−6) + 36']], [['= 36 − 72 + 36 = 0.']]]);
    y += 2.6 * F;
    svar(T, 'Svar: x=-6', padL, y);
    return { acts: acts, contentW: 660, lastBase: y + 0.9 * F, padL: padL, ekvval: 1 };
  });

  /* Ex 5: (x−5)²=3(x−5). Parentesen är en gemensam faktor. */
  window.HANDSKRIFT.registrera('ma2a-nollprodparentes', function (cfg, F) {
    var T = V.mathTools(F), acts = T.acts, padL = T.padL, y = 250, xx, y2;
    var tanke = V.mkTanke(T), vagg = !!cfg.vagg, ekvOp = V.mkEkvOp(T, vagg);
    var np = npKolumner(T, F, vagg);
    T.str('(x-5)^2=3(x-5)', padL, y);
    T.stepEnd();
    tanke(y, [[['Jag dividerar inte med ('], ['x', 1], [' − 5),']], [['för den kan vara 0. Jag samlar']], [['allt i ett led.']]]);
    y = ekvOp(y, '-3(x-5)', padL + T.adv('(x-5)^2=3(x-5)') + 0.9 * F, '(x-5)^2=3(x-5)');
    T.str('(x-5)^2-3(x-5)=0', padL, y);
    T.stepEnd();
    y += 2.5 * F;
    var a0 = padL, a1, b0, b1;
    a1 = T.str('(x-5)', a0, y);
    xx = T.str('(x-5)-3', a1, y);
    b0 = xx;
    b1 = T.str('(x-5)', b0, y);
    T.str('=0', b1, y);
    T.stepEnd();
    tanke(y, [[['Båda termerna innehåller']], [['('], ['x', 1], [' − 5). Jag bryter ut den.']]]);
    var ringar = V.substRings(acts, [[a0, a1, y, F], [b0, b1, y, F]]);
    y += 2.6 * F;
    xx = T.str('(x-5)(', padL, y);
    V.fadeRings(acts, ringar);
    T.stepEnd();
    xx = T.str('x-5', xx, y);
    T.stepEnd();
    T.str('-3)=0', xx, y);
    T.stepEnd();
    y += 2.5 * F;
    T.str('(x-5)(x-8)=0', padL, y);
    T.stepEnd();
    y += 2.8 * F;
    npEller(np, 'x-5=0', 'x-8=0', y);
    y2 = npOp(np, 1, y, '+5', 'x-5=0');
    npOp(np, 2, y, '+8', 'x-8=0');
    y = y2;
    npLos(np, 'x_1=5', 'x_2=8', y);
    tanke(y, [[['Kontroll: '], ['x', 1], [' = 5 ger 0 = 0, och']], [['x', 1], [' = 8 ger 3² = 9 och 3 · 3 = 9.']]]);
    y += 2.6 * F;
    svar(T, 'Svar: x_1=5 och x_2=8', padL, y);
    return { acts: acts, contentW: 660, lastBase: y + 0.9 * F, padL: padL, ekvval: 1 };
  });

  /* ================= ma2a-1.7 pq-formeln ================= */

  /* pq-formeln redovisad rad för rad i 1.7: formeln, p och q avlästa,
   * full insättning (p och q ringas in och skrivs in), talet under
   * rottecknet, roten och de två lösningarna. Från 1.8 används den kortare
   * pqRader nedan. */
  function pqPlusMinus(T, F, x, y) { return T.str('±', x + 0.12 * F, y) + 0.28 * F; }
  /* bråket p/2: täljaren lyfts när den har en nedstapel */
  function pqBrak(T, F, num, x, y) {
    var w = T.fracW(num, '2'), ys = y - 0.34 * F;
    T.str(num, x + (w - T.adv(num)) / 2, ys - (num === 'p' ? 0.40 : 0.14) * F);
    T.pause(130);
    T.acts.push({ kind: 'stroke', pts: V.humanize([[x, ys], [x + w, ys]]) });
    T.pause(130);
    T.str('2', x + (w - T.adv('2')) / 2, ys + 1.04 * F);
    return x + w + 1.5;
  }
  /* x = −p/2 ± √((p/2)² − q) med p och q som text */
  function pqHel(T, F, p, q, y, X) {
    var x = T.str((X || 'x') + '=-', T.padL, y), rest = '-' + q, cw, xs, xx;
    x = pqPlusMinus(T, F, pqBrak(T, F, p, x, y), y);
    cw = T.parenFracW(p, '2', '2') + T.adv(rest) + 0.2 * F;
    xs = V.rootSign(T.acts, x, y, cw, F, { yTop: y - 1.98 * F, yBot: y + 1.12 * F }) + 0.2 * F;
    T.acts.push({ kind: 'stroke', pts: T.parenPts(xs + 0.04 * F, y, false) });
    T.pause(130);
    xx = pqBrak(T, F, p, xs + 0.27 * F, y);
    T.pause(130);
    T.acts.push({ kind: 'stroke', pts: T.parenPts(xx + 0.21 * F, y, true) });
    T.pause(150);
    xx = T.str('2', xx + 0.27 * F, y - 1.24 * F, null, 0.62) + 0.10 * F;
    T.str(rest, xx, y);
  }
  /* x = m ± √(inre) */
  function pqRot(T, F, m, inre, y, X) {
    T.rot(inre, pqPlusMinus(T, F, T.str((X || 'x') + '=' + m, T.padL, y), y), y);
    T.stepEnd();
  }
  /* o: { p, q, m, inre, v, r, tanke1, tanke2, X }. X = variabeln när den
   * inte heter x. y = ekvationens rad.
   * Returnerar y för raden x = m ± r (eller x = m ± √v när r saknas). */
  function pqSteg(T, F, y, o, tanke) {
    var padL = T.padL, x, p0, p1, q0, q1, ringar;
    y += 4.7 * F;
    T.str('pq-formeln', padL, y - 2.35 * F, null, 0.62);
    pqHel(T, F, 'p', 'q', y, o.X);
    T.stepEnd();
    if (o.tanke1) tanke(y, o.tanke1, 1.2);
    y += 3.4 * F;
    x = T.str('p=', padL, y);
    p0 = x; x = p1 = T.str(o.p, x, y);
    x = T.str('och', x + 0.45 * F, y) + 0.45 * F;
    x = T.str('q=', x, y);
    q0 = x; q1 = T.str(o.q, x, y);
    T.stepEnd();
    ringar = V.substRings(T.acts, [[p0, p1, y, F], [q0, q1, y, F]]);
    y += 3.5 * F;
    pqHel(T, F, o.p, o.q.charAt(0) === '-' ? '(' + o.q + ')' : o.q, y, o.X);
    V.fadeRings(T.acts, ringar);
    T.stepEnd();
    if (o.tanke2) tanke(y, o.tanke2, 1.2);
    y += 3.7 * F;
    pqRot(T, F, o.m, o.inre, y, o.X);
    y += 2.4 * F;
    pqRot(T, F, o.m, o.v, y, o.X);
    if (o.r) {
      y += 2.4 * F;
      T.str(o.r, pqPlusMinus(T, F, T.str((o.X || 'x') + '=' + o.m, padL, y), y), y);
      T.stepEnd();
    }
    return y;
  }
  /* de två lösningarna, var sin rad och var sitt klicksteg */
  function pqTva(T, F, y, x1, x2) {
    y += 2.6 * F;
    T.str(x1, T.padL, y);
    T.stepEnd();
    y += 2.4 * F;
    T.str(x2, T.padL, y);
    T.stepEnd();
    return y;
  }
  var PLUSMINUS = [[['En uträkning med plus och']], [['en med minus.']]];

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
    var T = V.mathTools(F), padL = T.padL, y = 140;
    var tanke = V.mkTanke(T);
    T.str('x^2+2x-15=0', padL, y);
    T.stepEnd();
    y = pqSteg(T, F, y, { p: '2', q: '-15', m: '-1', inre: '1+15', v: '16', r: '4',
      tanke1: [[['Ekvationen är på normalform.']], [['p', 1], [' är talet framför '], ['x', 1], [' och '], ['q', 1]], [['är talet utan '], ['x', 1], ['.']]],
      tanke2: [[['Hälften av 2 är 1, och 1² = 1.']], [['Minus (−15) blir plus 15.']]] }, tanke);
    tanke(y, PLUSMINUS);
    y = pqTva(T, F, y, 'x_1=-1+4=3', 'x_2=-1-4=-5');
    tanke(y, [[['Kontroll: 3² + 2 · 3 − 15 = 0 och']], [['(−5)² + 2 · (−5) − 15 = 0.']]]);
    y += 2.8 * F;
    svar(T, 'Svar: x_1=3 och x_2=-5', padL, y);
    return { acts: T.acts, contentW: 620, lastBase: y + 0.9 * F, padL: padL };
  });

  /* Ex 2: dividera med 2 först (båda redovisningslägena). */
  window.HANDSKRIFT.registrera('ma2a-pq2', function (cfg, F) {
    var T = V.mathTools(F), padL = T.padL, y = 180;
    var tanke = V.mkTanke(T), vagg = !!cfg.vagg, ekvOp = V.mkEkvOp(T, vagg);
    T.str('2x^2-8x-10=0', padL, y);
    T.stepEnd();
    tanke(y, [[['Framför '], ['x', 1], ['² står 2. Formeln kräver']], [['att det är 1, så jag dividerar']], [['båda led med 2.']]]);
    y = ekvOp(y, '/2', padL + T.adv('2x^2-8x-10=0') + 0.9 * F, '2x^2-8x-10=0');
    T.str('x^2-4x-5=0', padL, y);
    T.stepEnd();
    y = pqSteg(T, F, y, { p: '-4', q: '-5', m: '2', inre: '4+5', v: '9', r: '3',
      tanke1: [[['Tecknen följer med när jag']], [['läser av '], ['p', 1], [' och '], ['q', 1], ['.']]],
      tanke2: [[['Hälften av −4 är −2.']], [['−(−2) = 2 och (−2)² = 4.']]] }, tanke);
    tanke(y, PLUSMINUS);
    y = pqTva(T, F, y, 'x_1=2+3=5', 'x_2=2-3=-1');
    tanke(y, [[['Kontroll: 2 · 5² − 8 · 5 − 10 = 0 och']], [['2 · (−1)² − 8 · (−1) − 10 = 0.']]]);
    y += 2.8 * F;
    svar(T, 'Svar: x_1=5 och x_2=-1', padL, y);
    return { acts: T.acts, contentW: 620, lastBase: y + 0.9 * F, padL: padL, ekvval: 1 };
  });

  /* Ex 3: x(x−4)=2x−5. Multiplicera in, samla termerna, sedan formeln. */
  window.HANDSKRIFT.registrera('ma2a-pqsamla', function (cfg, F) {
    var T = V.mathTools(F), padL = T.padL, y = 160, pr, x;
    var tanke = V.mkTanke(T), vagg = !!cfg.vagg, ekvOp = V.mkEkvOp(T, vagg), multIn = V.mkMultIn(T);
    var xw = padL + T.adv('x^2-4x=2x-5') + 0.9 * F;
    pr = parentes(T, 'x', 'x', '-', '4', padL, y);
    T.str('=2x-5', pr.x, y);
    T.stepEnd();
    y += 2.5 * F;
    x = multIn(padL, y, y - 2.5 * F - 0.95 * F, [
      { fran: pr.f, till: pr.a, skriv: 'x^2', hojd: 22 },
      { fran: pr.f, till: pr.b, skriv: '-4x', hojd: 34 }
    ]);
    T.str('=2x-5', x, y);
    T.stepEnd();
    tanke(y, [[['Jag samlar alla termer i']], [['vänsterledet, en i taget.']]]);
    y = ekvOp(y, '-2x', xw, 'x^2-4x=2x-5');
    T.str('x^2-6x=-5', padL, y);
    T.stepEnd();
    y = ekvOp(y, '+5', xw, 'x^2-6x=-5');
    T.str('x^2-6x+5=0', padL, y);
    T.stepEnd();
    y = pqSteg(T, F, y, { p: '-6', q: '5', m: '3', inre: '9-5', v: '4', r: '2',
      tanke2: [[['Hälften av −6 är −3.']], [['−(−3) = 3 och (−3)² = 9.']]] }, tanke);
    y = pqTva(T, F, y, 'x_1=3+2=5', 'x_2=3-2=1');
    tanke(y, [[['Kontroll: '], ['x', 1], [' = 5 ger 5 = 5 och']], [['x', 1], [' = 1 ger −3 = −3.']]]);
    y += 2.8 * F;
    svar(T, 'Svar: x_1=5 och x_2=1', padL, y);
    return { acts: T.acts, contentW: 660, lastBase: y + 0.9 * F, padL: padL, ekvval: 1 };
  });

  /* Ex 4: en lösning och ingen lösning. */
  window.HANDSKRIFT.registrera('ma2a-pqantal', function (cfg, F) {
    var T = V.mathTools(F), padL = T.padL, y;
    var tanke = V.mkTanke(T);
    y = npBokstav(T, F, 'a)', 100);
    T.str('x^2+8x+16=0', padL, y);
    T.stepEnd();
    y = pqSteg(T, F, y, { p: '8', q: '16', m: '-4', inre: '16-16', v: '0', r: '0' }, tanke);
    tanke(y, [[['Det blir −4 både med plus och']], [['med minus. Då finns det bara']], [['en lösning.']]]);
    y += 2.6 * F;
    svar(T, 'Svar: x=-4', padL, y);
    y = npBokstav(T, F, 'b)', y + 3.4 * F);
    T.str('x^2+6x+13=0', padL, y);
    T.stepEnd();
    y = pqSteg(T, F, y, { p: '6', q: '13', m: '-3', inre: '9-13', v: '-4' }, tanke);
    tanke(y, [[['Talet under rottecknet är']], [['negativt. Det går inte att dra']], [['roten ur ett negativt tal.']]]);
    y += 2.6 * F;
    svar(T, 'Svar: Ekvationen saknar lösning', padL, y);
    return { acts: T.acts, contentW: 620, lastBase: y + 0.9 * F, padL: padL };
  });

  /* Ex 5: roten blir inget heltal, svar med två decimaler. */
  window.HANDSKRIFT.registrera('ma2a-pq3', function (cfg, F) {
    var T = V.mathTools(F), padL = T.padL, y = 140, x;
    var tanke = V.mkTanke(T);
    T.str('x^2-3x-2=0', padL, y);
    T.stepEnd();
    y = pqSteg(T, F, y, { p: '-3', q: '-2', m: '1,5', inre: '2,25+2', v: '4,25',
      tanke2: [[['Hälften av −3 är −1,5.']], [['−(−1,5) = 1,5 och (−1,5)² = 2,25.']]] }, tanke);
    tanke(y, [[['Roten ur 4,25 är inget heltal.']], [['Jag slår in hela uträkningen']], [['på räknaren.']]]);
    y += 2.7 * F;
    x = T.str('x_1=1,5+', padL, y);
    T.str('≈3,56', T.rot('4,25', x + 0.1 * F, y) + 0.1 * F, y);
    T.stepEnd();
    y += 2.6 * F;
    x = T.str('x_2=1,5-', padL, y);
    T.str('≈-0,56', T.rot('4,25', x + 0.1 * F, y) + 0.1 * F, y);
    T.stepEnd();
    y += 2.7 * F;
    svar(T, 'Svar: x_1≈3,56 och x_2≈-0,56', padL, y);
    return { acts: T.acts, contentW: 620, lastBase: y + 0.9 * F, padL: padL };
  });

  /* ================= ma2a-1.8 Problemlösning ================= */

  /* Hela insättningen i pq-formeln (pqSteg) och de två lösningarna.
   * o: som i pqSteg, och x1 och x2. */
  function pqLos(T, F, y, o, tanke) {
    var X = o.X || 'x';
    y = pqSteg(T, F, y, o, tanke);
    return pqTva(T, F, y, X + '_1=' + o.m + '+' + o.r + '=' + o.x1, X + '_2=' + o.m + '-' + o.r + '=' + o.x2);
  }

  /* Skiss av en rektangel med bredden till vänster, längden under och
   * arean inuti. yT = överkanten. */
  function rektSkiss(T, yT, vl, bl, inne) {
    var x0 = 100, x1 = 290, y1 = yT + 100;
    [[x0, yT, x1, yT], [x1, yT, x1, y1], [x1, y1, x0, y1], [x0, y1, x0, yT]].forEach(function (p) {
      T.line([p[0], p[1]], [p[2], p[3]]);
    });
    T.str(vl, x0 - 14 - T.adv(vl) * 0.8, yT + 58, null, 0.8);
    T.str(bl, (x0 + x1) / 2 - T.adv(bl) * 0.4, y1 + 26, null, 0.8);
    T.str(inne, (x0 + x1) / 2 - T.adv(inne) * 0.35, yT + 58, null, 0.7);
    T.stepEnd();
  }

  /* Ex 1: x(x+4)=60, en negativ lösning som inte passar. */
  window.HANDSKRIFT.registrera('ma2a-rektangelarea', function (cfg, F) {
    var T = V.mathTools(F), acts = T.acts, padL = T.padL, y, xx;
    var tanke = V.mkTanke(T), vagg = !!cfg.vagg, ekvOp = V.mkEkvOp(T, vagg), multIn = V.mkMultIn(T);
    tanke(30, [[['Jag kallar bredden '], ['x', 1], ['. Då är']], [['längden 4 cm mer.']]], 0);
    rektSkiss(T, 40, 'x', 'x+4', '60 cm^2');
    tanke(184, [[['Arean är bredden gånger']], [['längden, och den ska bli 60.']]]);
    y = 252;
    var P = parentes(T, 'x', 'x', '+', '4', padL, y);
    T.str('=60', P.x, y);
    T.stepEnd();
    var yArc = y - 0.95 * F;
    y += 2.6 * F;
    xx = multIn(padL, y, yArc, [
      { fran: P.f, till: P.a, skriv: 'x^2', hojd: 26 },
      { fran: P.f, till: P.b, skriv: '+4x', hojd: 42, dx: 4 }
    ]);
    T.str('=60', xx, y);
    T.stepEnd();
    tanke(y, [[['Ena ledet ska vara 0 innan']], [['jag använder '], ['pq', 1], ['-formeln.']]]);
    y = ekvOp(y, '-60', padL + T.adv('x^2+4x=60') + 0.9 * F, 'x^2+4x=60');
    T.str('x^2+4x-60=0', padL, y);
    T.stepEnd();
    y = pqLos(T, F, y, { p: '4', q: '-60', m: '-2', inre: '4+60', v: '64', r: '8', x1: '6', x2: '-10',
      tanke2: [[['Hälften av 4 är 2, och 2² = 4.']], [['Minus (−60) blir plus 60.']]] }, tanke);
    tanke(y, [[['En bredd kan inte vara negativ,']], [['så bara '], ['x', 1], [' = 6 passar.']]]);
    y += 2.6 * F;
    T.str('Längden: 6+4=10', padL, y);
    T.stepEnd();
    tanke(y, [[['Kontroll: 6 · 10 = 60.']], [['Det stämmer med texten.']]]);
    y += 2.6 * F;
    svar(T, 'Svar: 6 cm bred och 10 cm lång', padL, y);
    return { acts: acts, contentW: 660, lastBase: y + 0.9 * F, padL: padL, ekvval: 1 };
  });

  /* Ex 2: x(S−x)=A. Två positiva lösningar som ger samma rektangel. */
  window.HANDSKRIFT.registrera('ma2a-omkrets', function (cfg, F) {
    var d = variant(OMKRETS, cfg);
    var h2 = String(Math.pow(parseFloat(d.h.replace(',', '.')), 2)).replace('.', ',').replace(/^(\d)(\d{3})$/, '$1 $2');
    var T = V.mathTools(F), acts = T.acts, padL = T.padL, y, xx;
    var tanke = V.mkTanke(T), vagg = !!cfg.vagg, ekvOp = V.mkEkvOp(T, vagg), multIn = V.mkMultIn(T);
    var r1 = d.S + 'x-x^2=' + d.A, r2 = d.S + 'x=x^2+' + d.A, xw = padL + T.adv(r1) + 0.9 * F;
    y = 70;
    tanke(y - 40, [[['Runt om är det två bredder']], [['och två längder. En av varje']], [['är hälften.']]], 0);
    xx = T.str('Bredd+längd: ', padL, y, null, 0.62);
    xx = T.fracH(d.o, '2', xx, y);
    T.str('=' + d.S, xx, y);
    T.stepEnd();
    tanke(y + 0.6 * F, [[['Är bredden '], ['x', 1], [' är längden']], [['resten, ' + d.S + ' − '], ['x', 1], ['.']]]);
    rektSkiss(T, 130, 'x', d.S + '-x', d.A + ' m^2');
    y = 352;
    var P = parentes(T, 'x', d.S, '-', 'x', padL, y);
    T.str('=' + d.A, P.x, y);
    T.stepEnd();
    var yArc = y - 0.95 * F;
    y += 2.6 * F;
    xx = multIn(padL, y, yArc, [
      { fran: P.f, till: P.a, skriv: d.S + 'x', hojd: 26 },
      { fran: P.f, till: P.b, skriv: '-x^2', hojd: 42, dx: 4 }
    ]);
    T.str('=' + d.A, xx, y);
    T.stepEnd();
    tanke(y, [[['Det står minus framför '], ['x', 1], ['².']], [['Jag samlar allt i högerledet,']], [['så blir det plus.']]]);
    y = ekvOp(y, '+x^2', xw, r1);
    T.str(r2, padL, y);
    T.stepEnd();
    y = ekvOp(y, '-' + d.S + 'x', xw, r2);
    T.str('0=x^2-' + d.S + 'x+' + d.A, padL, y);
    T.stepEnd();
    y += 2.4 * F;
    T.str('x^2-' + d.S + 'x+' + d.A + '=0', padL, y);
    T.stepEnd();
    y = pqLos(T, F, y, { p: '-' + d.S, q: d.A, m: d.h, inre: h2 + '-' + d.A, v: d.v, r: d.r, x1: d.l, x2: d.b,
      tanke2: [[['Hälften av −' + d.S + ' är −' + d.h + '.']], [['−(−' + d.h + ') = ' + d.h + ' och (−' + d.h + ')² = ' + h2 + '.']]] }, tanke);
    tanke(y, [[['Båda är positiva. Den ena är']], [['bredden och den andra längden.']], [['Bredden är den kortare sidan.']]]);
    y += 2.6 * F;
    T.str('Bredd ' + d.b + ', längd ' + d.S + '-' + d.b + '=' + d.l, padL, y);
    T.stepEnd();
    tanke(y, [[['Kontroll: ' + d.b + ' · ' + d.l + ' = ' + d.A + ' och']], [['2 · ' + d.b + ' + 2 · ' + d.l + ' = ' + d.o + '.']]]);
    y += 2.6 * F;
    svar(T, 'Svar: ' + d.b + (d.t ? ' m brett och ' : ' m bred och ') + d.l + ' m lång' + d.t, padL, y);
    return { acts: acts, contentW: 660, lastBase: y + 0.9 * F, padL: padL, ekvval: 1 };
  });

  /* Ex 3: 15=20t−5t². Båda lösningarna passar. */
  window.HANDSKRIFT.registrera('ma2a-bollhojd', function (cfg, F) {
    var T = V.mathTools(F), acts = T.acts, padL = T.padL, y = 170;
    var tanke = V.mkTanke(T), vagg = !!cfg.vagg, ekvOp = V.mkEkvOp(T, vagg);
    var r1 = '15=20t-5t^2', r2 = '5t^2+15=20t', r3 = '5t^2-20t+15=0', xw = padL + T.adv(r3) + 0.9 * F;
    T.str('h=20t-5t^2', padL, y);
    T.stepEnd();
    tanke(y, [[['Höjden ska vara 15 m, så jag']], [['sätter in 15 i stället för '], ['h', 1], [' .']]]);
    y += 2.5 * F;
    T.str(r1, padL, y);
    T.stepEnd();
    tanke(y, [[['Det står −5 framför '], ['t', 1], ['². Jag']], [['samlar allt i vänsterledet,']], [['så blir det plus.']]]);
    y = ekvOp(y, '+5t^2', xw, r1);
    T.str(r2, padL, y);
    T.stepEnd();
    y = ekvOp(y, '-20t', xw, r2);
    T.str(r3, padL, y);
    T.stepEnd();
    tanke(y, [[['Framför '], ['t', 1], ['² står 5. Jag dividerar']], [['varje term med 5.']]]);
    y = ekvOp(y, '/5', xw, r3);
    T.str('t^2-4t+3=0', padL, y);
    T.stepEnd();
    y = pqLos(T, F, y, { X: 't', p: '-4', q: '3', m: '2', inre: '4-3', v: '1', r: '1', x1: '3', x2: '1',
      tanke2: [[['Hälften av −4 är −2.']], [['−(−2) = 2 och (−2)² = 4.']]] }, tanke);
    tanke(y, [[['Båda passar: bollen är 15 m upp']], [['först på väg upp och sedan']], [['på väg ned.']]]);
    y += 2.6 * F;
    T.str('Kontroll, 1 s: 20·1-5·1^2=15', padL, y);
    T.stepEnd();
    y += 2.4 * F;
    T.str('Kontroll, 3 s: 20·3-5·3^2=15', padL, y);
    T.stepEnd();
    y += 2.6 * F;
    svar(T, 'Svar: Efter 1 s och efter 3 s', padL, y);
    return { acts: acts, contentW: 660, lastBase: y + 0.9 * F, padL: padL, ekvval: 1 };
  });

  /* Ex 4: gång runt en bassäng, (8+2x)(12+2x)=192. Bågarna från andra
   * termen ritas underifrån. Figuren står i uppgiften. */
  window.HANDSKRIFT.registrera('ma2a-gang', function (cfg, F) {
    var T = V.mathTools(F), acts = T.acts, padL = T.padL, y, xx;
    var tanke = V.mkTanke(T), vagg = !!cfg.vagg, ekvOp = V.mkEkvOp(T, vagg), multIn = V.mkMultIn(T), samla = V.mkSamla(T);
    var xw = padL + T.adv('4x^2+40x+96=192') + 0.9 * F;
    y = 60;
    T.str('Hela bredden: ', padL, y);
    T.stepEnd();
    tanke(y, [[['Gången är '], ['x', 1], [' m bred och finns på']], [['båda sidor. Det blir 2'], ['x', 1], [' extra.']]]);
    T.str('8+2x', padL + T.adv('Hela bredden: '), y);
    T.stepEnd();
    y += 2.4 * F;
    T.str('Hela längden: 12+2x', padL, y);
    T.stepEnd();
    y = 250;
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
    tanke(y, [[['Framför '], ['x', 1], ['² står 4. Jag dividerar']], [['varje term med 4.']]]);
    y = ekvOp(y, '/4', xw, '4x^2+40x-96=0');
    T.str('x^2+10x-24=0', padL, y);
    T.stepEnd();
    y = pqLos(T, F, y, { p: '10', q: '-24', m: '-5', inre: '25+24', v: '49', r: '7', x1: '2', x2: '-12',
      tanke2: [[['Hälften av 10 är 5, och 5² = 25.']], [['Minus (−24) blir plus 24.']]] }, tanke);
    tanke(y, [[['En bredd kan inte vara negativ,']], [['så bara '], ['x', 1], [' = 2 passar.']]]);
    y += 2.6 * F;
    T.str('Kontroll: 12·16=192', padL, y);
    T.stepEnd();
    y += 2.6 * F;
    svar(T, 'Svar: Gången är 2 m bred', padL, y);
    return { acts: acts, contentW: 660, lastBase: y + 0.9 * F, padL: padL, ekvval: 1 };
  });

  /* ================= ma2a-1.9 Mönster och generella resonemang ================= */

  /* Slutsats i ett bevis: understruken rad utan "Svar:". */
  function slutsats(T, text, y) {
    var xe = T.str(text, T.padL, y);
    T.underline(xe, y);
    T.stepEnd();
  }

  /* Ex 1: plattmönster. Figuren står redan i uppgiften och ritas inte av. */
  window.HANDSKRIFT.registrera('ma2a-monster', function (cfg, F) {
    var T = V.mathTools(F), acts = T.acts, padL = T.padL, y = 60;
    var tanke = V.mkTanke(T);
    T.str('a)', padL, y);
    T.stepEnd();
    tanke(y, [[['Figur 3 har 3 · 3 blå plattor']], [['och två rader med 3 beige.']], [['Figur 10 är byggd likadant.']]]);
    y = 180;
    T.str('Figur 10: 10·10+2·10', padL, y);
    T.stepEnd();
    y += 2.4 * F;
    T.str('=100+20=120', padL, y);
    T.stepEnd();
    y += 2.6 * F;
    svar(T, 'Svar: 120 plattor', padL, y);

    y += 3.4 * F;
    T.str('b)', padL, y);
    T.stepEnd();
    tanke(y, [[['Jag byter ut 10 mot '], ['n', 1], ['. Kvadraten']], [['har '], ['n', 1], [' · '], ['n', 1], [' plattor och raderna '], ['n', 1], [' var.']]]);
    y += 2.3 * F;
    T.str('Figur n: n·n+2·n', padL, y);
    T.stepEnd();
    y += 2.4 * F;
    T.str('=n^2+2n', padL, y);
    T.stepEnd();
    tanke(y, [[['Jag kontrollerar med figur 2.']], [['Den har 4 blå och 4 beige.']]]);
    y += 2.6 * F;
    T.str('Kontroll: 2^2+2·2=4+4=8', padL, y);
    T.stepEnd();
    y += 2.6 * F;
    svar(T, 'Svar: n^2+2n plattor', padL, y);
    return { acts: acts, contentW: 660, lastBase: y + 0.9 * F, padL: padL };
  });

  /* Ex 2: n²+2n=80, figurens nummer är okänt. */
  window.HANDSKRIFT.registrera('ma2a-monsternr', function (cfg, F) {
    var T = V.mathTools(F), acts = T.acts, padL = T.padL, y = 170;
    var tanke = V.mkTanke(T), vagg = !!cfg.vagg, ekvOp = V.mkEkvOp(T, vagg);
    tanke(20, [[['Figur '], ['n', 1], [' har '], ['n', 1], ['² + 2'], ['n', 1], [' plattor.']], [['Det ska vara 80.']]], 0);
    T.str('n^2+2n=80', padL, y);
    T.stepEnd();
    y = ekvOp(y, '-80', padL + T.adv('n^2+2n=80') + 0.9 * F, 'n^2+2n=80');
    T.str('n^2+2n-80=0', padL, y);
    T.stepEnd();
    y = pqLos(T, F, y, { X: 'n', p: '2', q: '-80', m: '-1', inre: '1+80', v: '81', r: '9', x1: '8', x2: '-10',
      tanke2: [[['Hälften av 2 är 1, och 1² = 1.']], [['Minus (−80) blir plus 80.']]] }, tanke);
    tanke(y, [[['En figur kan inte ha nummer −10,']], [['så bara '], ['n', 1], [' = 8 passar.']]]);
    y += 2.6 * F;
    T.str('Kontroll: 8^2+2·8=64+16=80', padL, y);
    T.stepEnd();
    y += 2.6 * F;
    svar(T, 'Svar: Figur 8', padL, y);
    return { acts: acts, contentW: 660, lastBase: y + 0.9 * F, padL: padL, ekvval: 1 };
  });

  /* Ex 3: summan av två udda tal i följd. Bevis, ingen svarsrad. */
  window.HANDSKRIFT.registrera('ma2a-uddafoljd', function (cfg, F) {
    var T = V.mathTools(F), acts = T.acts, padL = T.padL, y = 170, xx;
    var tanke = V.mkTanke(T), samla = V.mkSamla(T);
    tanke(20, [[['Ett udda tal är ett jämnt tal']], [['plus 1, alltså 2'], ['n', 1], [' + 1.']]], 0);
    T.str('Första talet: 2n+1', padL, y);
    T.stepEnd();
    tanke(y, [[['Nästa udda tal är 2 större.']]]);
    y += 2.4 * F;
    T.str('Nästa tal: 2n+1+2=2n+3', padL, y);
    T.stepEnd();
    y += 2.8 * F;
    var a = [], yRad;
    xx = T.str('(', padL, y);
    a[0] = xx; xx = T.str('2n', xx, y); a[1] = xx;
    xx = T.str('+', xx, y);
    a[2] = xx; xx = T.str('1', xx, y); a[3] = xx;
    xx = T.str(')+(', xx, y);
    a[4] = xx; xx = T.str('2n', xx, y); a[5] = xx;
    xx = T.str('+', xx, y);
    a[6] = xx; xx = T.str('3', xx, y); a[7] = xx;
    T.str(')', xx, y);
    T.stepEnd();
    yRad = y;
    y += 2.6 * F;
    xx = T.str('=', padL, y);
    samla(xx, y, [
      { ringar: [[a[0], a[1], yRad], [a[4], a[5], yRad]], skriv: '4n' },
      { ringar: [[a[2], a[3], yRad], [a[6], a[7], yRad]], skriv: '+4' }
    ]);
    T.stepEnd();
    tanke(y, [[['Det ska synas att summan är']], [['delbar med 4. Jag bryter ut 4.']]]);
    y += 2.6 * F;
    xx = T.str('=4(', padL, y);
    T.stepEnd();
    xx = T.str('n', xx, y);
    T.stepEnd();
    T.str('+1)', xx, y);
    T.stepEnd();
    tanke(y, [[['n', 1], [' + 1 är ett heltal. Summan är']], [['alltså 4 gånger ett heltal.']]]);
    y += 2.8 * F;
    slutsats(T, 'Summan är alltid delbar med 4.', y);
    return { acts: acts, contentW: 660, lastBase: y + 0.9 * F, padL: padL };
  });

  /* Ex 4: (n+1)^2 − n^2 = 2n+1, och 51^2 − 50^2. */
  window.HANDSKRIFT.registrera('ma2a-uddatal', function (cfg, F) {
    var T = V.mathTools(F), acts = T.acts, padL = T.padL, y = 60, xx, a0, a1, b0, b1, yRad;
    var tanke = V.mkTanke(T), samla = V.mkSamla(T);
    T.str('a)', padL, y);
    T.stepEnd();
    y += 2.3 * F;
    T.str('(n+1)^2-n^2', padL, y);
    T.stepEnd();
    tanke(y, [[['Jag utvecklar kvadraten med']], [['första kvadreringsregeln.']]]);
    y += 4.2 * F;
    var not = regelNot(T, F, KV1, padL, y - 1.45 * F);
    xx = T.str('=', padL, y);
    a0 = xx; xx = T.str('n^2', xx, y); a1 = xx;
    xx = T.str('+2n+1', xx, y);
    b0 = xx; xx = T.str('-n^2', xx, y); b1 = xx;
    regelGom(T, not);
    T.stepEnd();
    yRad = y;
    y += 2.6 * F;
    xx = T.str('=', padL, y);
    samla(xx, y, [{ ringar: [[a0, a1, yRad], [b0, b1, yRad]], skriv: '2n+1' }]);
    T.stepEnd();
    tanke(y, [[['2'], ['n', 1], [' är jämnt, och ett jämnt tal']], [['plus 1 är udda.']]]);
    y += 2.8 * F;
    slutsats(T, 'Skillnaden är alltid udda.', y);

    y += 3.4 * F;
    T.str('b)', padL, y);
    T.stepEnd();
    y += 2.3 * F;
    T.str('51^2-50^2', padL, y);
    T.stepEnd();
    tanke(y, [[['Här är '], ['n', 1], [' = 50. Jag använder']], [['2'], ['n', 1], [' + 1 från a).']]]);
    y += 2.6 * F;
    T.str('=2·50+1=101', padL, y);
    T.stepEnd();
    y += 2.6 * F;
    svar(T, 'Svar: 101', padL, y);
    return { acts: acts, contentW: 660, lastBase: y + 0.9 * F, padL: padL };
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
    T.str('Räknar ut lutningen k', padL, y - 2.0 * F, null, 0.62);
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

  /* ----- ma2a-2.1 Exempel 1: tabell → formel (13 varianter). I tabellen
   * ökar x med 5 varje gång. Tabellen står i uppgiften och ritas inte av. */
  window.HANDSKRIFT.registrera('ma2a-tabellformel', function (cfg, F) {
    var d = variant(LINTAB, cfg);
    var T = V.mathTools(F), acts = T.acts, padL = T.padL, y = 60, xx;
    var tanke = V.mkTanke(T);
    T.str('a)', padL, y);
    tanke(y, [[['I tabellen är y=' + d.ms + ' när x=0.']], [['Det är startvärdet m.']]]);
    y += 6.6 * F;
    T.str('Startvärdet', padL, y - 1.4 * F, null, 0.62);
    T.str('m=' + d.ms, padL, y);
    T.stepEnd();
    tanke(y, [[['x ökar med 5 varje gång, så jag']], [['delar ändringen i y med 5.']]]);
    y += 6.6 * F;
    T.str('Ändringen i y delad med ändringen i x', padL, y - 1.9 * F, null, 0.62);
    xx = T.str('k=', padL, y);
    xx = T.fracH(d.y1s + '-' + d.ms, '5-0', xx, y);
    xx = T.str('=', xx, y);
    xx = T.fracH(d.dys, '5', xx, y);
    T.str('=' + d.ks, xx, y);
    T.stepEnd();
    y += 3.0 * F;
    svar(T, 'Svar: y=' + d.ks + 'x+' + d.ms, padL, y);
    y += 3.6 * F;
    T.str('b)', padL, y);
    y += 3.4 * F;
    T.str('Sätter in x=' + d.Xs + ' i y=' + d.ks + 'x+' + d.ms, padL, y - 1.4 * F, null, 0.62);
    T.str('y=' + d.ks + '·' + d.Xs + '+' + d.ms, padL, y);
    T.stepEnd();
    y += 2.3 * F;
    T.str('y=' + d.kXs + '+' + d.ms + '=' + d.yXs, padL, y);
    T.stepEnd();
    y += 2.4 * F;
    svar(T, 'Svar: ' + d.yXs + ' kr', padL, y);
    return { acts: acts, contentW: 620, lastBase: y + 0.9 * F, padL: padL };
  });

  /* ----- ma2a-2.1 Exempel 2: grafen y = 4x + 200 (given), där en ruta är
   * 10 affischer i x-led och 50 kr i y-led. */
  window.HANDSKRIFT.registrera('ma2a-affischgraf', function (cfg, F) {
    var T = V.mathTools(F), acts = T.acts, padL = T.padL, y, xx;
    var tanke = V.mkTanke(T);
    var A = k2axlar(T, F, { ox: 108, oy: 486, u: 27, xmin: 0, xmax: 100, ymin: 0, ymax: 600, xsc: 10, ysc: 50,
      xs: k2steg(10, 100, 10), ys: k2steg(50, 600, 50), xt: [20, 40, 60, 80, 100], yt: [100, 200, 300, 400, 500, 600], xu: 'st', yu: 'kr' });
    V.forritad(T, function () {
      T.str('a)', padL, 60);
      A.rita();
      A.rule([A.X(0), A.Y(200)], [A.X(100), A.Y(600)], V.BLUE);
    });
    y = A.oy;
    tanke(y + 0.9 * F, [[['Linjen skär y-axeln i 200.']], [['Det är den fasta kostnaden.']]]);
    y += 7.4 * F;
    A.dot(0, 200);
    T.str('Startvärdet, där linjen skär y-axeln', padL, y - 1.4 * F, null, 0.62);
    T.str('m=200', padL, y);
    T.stepEnd();
    tanke(y, [[['Jag räknar med talen på axlarna,']], [['inte med antalet rutor.']]]);
    A.dot(50, 400);
    A.stair(0, 200, 50, 400, '50', '200', { pilar: true });
    T.stepEnd();
    y += 6.6 * F;
    T.str('Ändringen i y delad med ändringen i x', padL, y - 1.9 * F, null, 0.62);
    xx = T.str('k=', padL, y);
    xx = T.fracH('400-200', '50-0', xx, y);
    xx = T.str('=', xx, y);
    xx = T.fracH('200', '50', xx, y);
    T.str('=4', xx, y);
    T.stepEnd();
    y += 3.0 * F;
    y = k2svarRader(T, ['Svar: Den fasta kostnaden är 200 kr', 'och varje affisch kostar 4 kr'], padL, y, F);
    y += 3.6 * F;
    T.str('b)', padL, y);
    y += 3.4 * F;
    T.str('Sätter in k=4 och m=200 i y=kx+m', padL, y - 1.4 * F, null, 0.62);
    svar(T, 'Svar: y=4x+200', padL, y);
    y += 3.6 * F;
    T.str('c)', padL, y);
    y += 3.4 * F;
    T.str('Sätter in x=150 i y=4x+200', padL, y - 1.4 * F, null, 0.62);
    T.str('y=4·150+200', padL, y);
    T.stepEnd();
    y += 2.3 * F;
    T.str('y=600+200=800', padL, y);
    T.stepEnd();
    y += 2.4 * F;
    svar(T, 'Svar: 800 kr', padL, y);
    return { acts: acts, contentW: 660, lastBase: y + 0.9 * F, padL: padL };
  });

  /* ----- ma2a-2.1 Exempel 3: två flyttfirmor. Båda redovisningslägena. */
  window.HANDSKRIFT.registrera('ma2a-erbjudanden', function (cfg, F) {
    var T = V.mathTools(F), acts = T.acts, padL = T.padL, y = 60;
    var tanke = V.mkTanke(T), vagg = !!cfg.vagg, ekvOp = V.mkEkvOp(T, vagg);
    var xw = padL + T.adv('600x+900=750x+300') + 0.9 * F;
    T.str('a)', padL, y);
    tanke(y, [[['Startavgiften är m och']], [['priset per timme är k.']]]);
    y += 6.4 * F;
    y = k2svarRader(T, ['Svar: Firma A: y=600x+900', 'Firma B: y=750x+300'], padL, y, F);
    y += 3.6 * F;
    T.str('b)', padL, y);
    y += 3.4 * F;
    T.str('Kostnaderna är lika stora när högerleden är lika', padL, y - 1.4 * F, null, 0.62);
    T.str('600x+900=750x+300', padL, y);
    T.stepEnd();
    y = ekvOp(y, '-600x', xw, '600x+900=750x+300');
    T.str('900=150x+300', padL, y);
    T.stepEnd();
    y = ekvOp(y, '-300', xw, '900=150x+300');
    T.str('600=150x', padL, y);
    T.stepEnd();
    y = ekvOp(y, '/150', xw, '600=150x');
    T.str('4=x', padL, y);
    T.stepEnd();
    y += 3.4 * F;
    T.str('Kontroll', padL, y - 1.4 * F, null, 0.62);
    T.str('A: 600·4+900=3 300', padL, y);
    y += 2.1 * F;
    T.str('B: 750·4+300=3 300', padL, y);
    T.stepEnd();
    y += 2.4 * F;
    svar(T, 'Svar: 4 timmar', padL, y);
    tanke(y, [[['A har lägst pris per timme.']], [['A borde vara billigast här.']]]);
    y += 6.0 * F;
    T.str('c)', padL, y);
    y += 3.4 * F;
    T.str('Sätter in x=6 i båda formlerna', padL, y - 1.4 * F, null, 0.62);
    T.str('A: y=600·6+900=4 500', padL, y);
    T.stepEnd();
    y += 2.3 * F;
    T.str('B: y=750·6+300=4 800', padL, y);
    T.stepEnd();
    y += 2.4 * F;
    svar(T, 'Svar: Firma A är billigast', padL, y);
    return { acts: acts, contentW: 620, lastBase: y + 0.9 * F, padL: padL, ekvval: 1 };
  });

  /* ----- ma2a-2.2 Exempel 1: läs av två linjer (givna), A: y = -0,5x + 3
   * och B: y = 2x - 3. */
  window.HANDSKRIFT.registrera('ma2a-linjegraf', function (cfg, F) {
    var T = V.mathTools(F), acts = T.acts, padL = T.padL, y, xx;
    var tanke = V.mkTanke(T);
    var A = k2axlar(T, F, { ox: 108, oy: 405, u: 54, xmin: -1, xmax: 6, ymin: -3, ymax: 5,
      xs: k2steg(-1, 6, 1), ys: k2steg(-3, 5, 1), xt: [1, 2, 3, 4, 5, 6], yt: [-3, -2, -1, 1, 2, 3, 4, 5] });
    V.forritad(T, function () {
      T.str('a)', padL, 60);
      A.rita();
      A.rule([A.X(-1), A.Y(3.5)], [A.X(6), A.Y(0)], V.BLUE);
      A.rule([A.X(0), A.Y(-3)], [A.X(4), A.Y(5)], '#b8480f');
      T.str('A', A.X(5), A.Y(0.5) - 14, V.BLUE, 0.62);
      T.str('B', A.X(4) - 40, A.Y(5) + 12, '#b8480f', 0.62);
    });
    y = A.Y(-3) + 0.9 * F;
    tanke(y, [[['A går nedåt åt höger,']], [['så k ska vara negativt.']]]);
    y += 7.4 * F;
    A.dot(0, 3);
    T.str('Linje A skär y-axeln i 3', padL, y - 1.4 * F, null, 0.62);
    T.str('m=3', padL, y);
    T.stepEnd();
    A.dot(2, 2);
    A.stair(0, 3, 2, 2, '2', '-1', { pilar: true, dyOff: [-8, -8] });
    T.stepEnd();
    y += 4.4 * F;
    T.str('2 steg åt höger och 1 steg nedåt', padL, y - 1.9 * F, null, 0.62);
    xx = T.str('k=', padL, y);
    xx = T.fracH('-1', '2', xx, y);
    T.str('=-0,5', xx, y);
    T.stepEnd();
    y += 3.0 * F;
    svar(T, 'Svar: y=-0,5x+3', padL, y);
    y += 3.6 * F;
    T.str('b)', padL, y);
    y += 3.4 * F;
    A.dot(0, -3);
    T.str('Linje B skär y-axeln i -3', padL, y - 1.4 * F, null, 0.62);
    T.str('m=-3', padL, y);
    T.stepEnd();
    A.dot(1, -1);
    A.stair(0, -3, 1, -1, '1', '2', { pilar: true });
    T.stepEnd();
    y += 4.4 * F;
    T.str('1 steg åt höger och 2 steg uppåt', padL, y - 1.9 * F, null, 0.62);
    xx = T.str('k=', padL, y);
    xx = T.fracH('2', '1', xx, y);
    T.str('=2', xx, y);
    T.stepEnd();
    y += 3.0 * F;
    svar(T, 'Svar: y=2x-3', padL, y);
    return { acts: acts, contentW: 660, lastBase: y + 0.9 * F, padL: padL };
  });

  /* ----- ma2a-2.2 Exempel 2: ligger punkten på linjen y = 3x - 2? c) är en
   * ekvation, båda redovisningslägena. */
  window.HANDSKRIFT.registrera('ma2a-punktlinje', function (cfg, F) {
    var T = V.mathTools(F), acts = T.acts, padL = T.padL, y = 60;
    var tanke = V.mkTanke(T), vagg = !!cfg.vagg, ekvOp = V.mkEkvOp(T, vagg);
    var xw = padL + T.adv('10=3a-2') + 0.9 * F;
    T.str('a)', padL, y);
    tanke(y, [[['Jag sätter in punktens x.']], [['Får jag punktens y?']]]);
    y += 6.4 * F;
    T.str('Sätter in x=2 i y=3x-2', padL, y - 1.4 * F, null, 0.62);
    T.str('y=3·2-2=6-2=4', padL, y);
    T.stepEnd();
    y += 3.4 * F;
    T.str('Punkten (2, 4) har också y=4', padL, y - 1.4 * F, null, 0.62);
    svar(T, 'Svar: Ja', padL, y);
    y += 3.6 * F;
    T.str('b)', padL, y);
    y += 3.4 * F;
    T.str('Sätter in x=-1 i y=3x-2', padL, y - 1.4 * F, null, 0.62);
    T.str('y=3·(-1)-2=-3-2=-5', padL, y);
    T.stepEnd();
    y += 3.4 * F;
    T.str('Punkten (-1, -4) har y=-4', padL, y - 1.4 * F, null, 0.62);
    svar(T, 'Svar: Nej', padL, y);
    tanke(y, [[['Nu är y känt, men inte x.']], [['Det blir en ekvation.']]]);
    y += 6.0 * F;
    T.str('c)', padL, y);
    y += 3.4 * F;
    T.str('Sätter in x=a och y=10 i y=3x-2', padL, y - 1.4 * F, null, 0.62);
    T.str('10=3a-2', padL, y);
    T.stepEnd();
    y = ekvOp(y, '+2', xw, '10=3a-2');
    T.str('12=3a', padL, y);
    T.stepEnd();
    y = ekvOp(y, '/3', xw, '12=3a');
    T.str('4=a', padL, y);
    T.stepEnd();
    y += 2.4 * F;
    svar(T, 'Svar: a=4', padL, y);
    return { acts: acts, contentW: 620, lastBase: y + 0.9 * F, padL: padL, ekvval: 1 };
  });

  /* ----- ma2a-2.2 Exempel 3: var y = 4x + 8 skär axlarna. */
  window.HANDSKRIFT.registrera('ma2a-skaraxlar', function (cfg, F) {
    var T = V.mathTools(F), acts = T.acts, padL = T.padL, y = 60;
    var tanke = V.mkTanke(T), vagg = !!cfg.vagg, ekvOp = V.mkEkvOp(T, vagg);
    var xw = padL + T.adv('0=4x+8') + 0.9 * F;
    T.str('a)', padL, y);
    tanke(y, [[['Alla punkter på y-axeln']], [['har x=0.']]]);
    y += 6.4 * F;
    T.str('Sätter in x=0 i y=4x+8', padL, y - 1.4 * F, null, 0.62);
    T.str('y=4·0+8=8', padL, y);
    T.stepEnd();
    y += 2.4 * F;
    svar(T, 'Svar: I punkten (0, 8)', padL, y);
    tanke(y, [[['Alla punkter på x-axeln']], [['har y=0.']]]);
    y += 6.0 * F;
    T.str('b)', padL, y);
    y += 3.4 * F;
    T.str('Sätter in y=0 i y=4x+8', padL, y - 1.4 * F, null, 0.62);
    T.str('0=4x+8', padL, y);
    T.stepEnd();
    y = ekvOp(y, '-8', xw, '0=4x+8');
    T.str('-8=4x', padL, y);
    T.stepEnd();
    y = ekvOp(y, '/4', xw, '-8=4x');
    T.str('-2=x', padL, y);
    T.stepEnd();
    y += 2.4 * F;
    svar(T, 'Svar: I punkten (-2, 0)', padL, y);
    return { acts: acts, contentW: 620, lastBase: y + 0.9 * F, padL: padL, ekvval: 1 };
  });

  /* ----- ma2a-2.2 Exempel 4: lös ut y ur 6x + 2y = 10. */
  window.HANDSKRIFT.registrera('ma2a-kform', function (cfg, F) {
    var T = V.mathTools(F), acts = T.acts, padL = T.padL, y = 60;
    var tanke = V.mkTanke(T), vagg = !!cfg.vagg, ekvOp = V.mkEkvOp(T, vagg);
    var xw = padL + T.adv('6x+2y=10') + 0.9 * F;
    tanke(y - 0.6 * F, [[['När y står ensamt kan']], [['jag läsa av k.']]], 0);
    y = 270;
    T.str('Löser ut y', padL, y - 1.4 * F, null, 0.62);
    T.str('6x+2y=10', padL, y);
    T.stepEnd();
    y = ekvOp(y, '-6x', xw, '6x+2y=10');
    T.str('2y=10-6x', padL, y);
    T.stepEnd();
    tanke(y, [[['Båda termerna i högerledet']], [['ska divideras med 2.']]]);
    y += vagg ? 0 : 2.6 * F;
    y = ekvOp(y, '/2', xw, function (yb) {
      var q = T.fracH('2y', '2', padL, yb, null, BLUE);
      q = T.str('=', q, yb);
      q = T.fracH('10', '2', q, yb, null, BLUE);
      q = T.str('-', q, yb);
      T.fracH('6x', '2', q, yb, null, BLUE);
    }, { dy: 3.2, dyRes: 2.7, dyVagg: 5.2 });
    T.str('y=5-3x', padL, y);
    T.stepEnd();
    y += 3.4 * F;
    T.str('Samma ekvation, med x-termen först', padL, y - 1.4 * F, null, 0.62);
    T.str('y=-3x+5', padL, y);
    T.stepEnd();
    y += 2.4 * F;
    svar(T, 'Svar: Lutningen är -3', padL, y);
    return { acts: acts, contentW: 620, lastBase: y + 0.9 * F, padL: padL, ekvval: 1 };
  });

  /* ----- ma2a-2.2 Exempel 5: parallell linje genom (3, 4). */
  window.HANDSKRIFT.registrera('ma2a-parallell', function (cfg, F) {
    var T = V.mathTools(F), acts = T.acts, padL = T.padL, y;
    var tanke = V.mkTanke(T), vagg = !!cfg.vagg, ekvOp = V.mkEkvOp(T, vagg);
    var xw = padL + T.adv('4=2·3+m') + 0.9 * F;
    tanke(20, [[['Parallella linjer har samma k.']], [['Då är k=2, men m är okänt.']]], 0);
    y = 270;
    T.str('Samma lutning som y=2x+5', padL, y - 1.4 * F, null, 0.62);
    T.str('y=2x+m', padL, y);
    T.stepEnd();
    y += 3.6 * F;
    T.str('Sätter in x=3 och y=4 i y=2x+m', padL, y - 1.4 * F, null, 0.62);
    T.str('4=2·3+m', padL, y);
    T.stepEnd();
    y += 2.3 * F;
    T.str('4=6+m', padL, y);
    T.stepEnd();
    y = ekvOp(y, '-6', xw, '4=6+m');
    T.str('-2=m', padL, y);
    T.stepEnd();
    y += 3.4 * F;
    T.str('Kontroll: x=3 ska ge y=4', padL, y - 1.4 * F, null, 0.62);
    T.str('y=2·3-2=4', padL, y);
    T.stepEnd();
    y += 2.4 * F;
    svar(T, 'Svar: y=2x-2', padL, y);
    return { acts: acts, contentW: 620, lastBase: y + 0.9 * F, padL: padL, ekvval: 1 };
  });

  /* ----- ma2a-2.3 Exempel 1: linjen genom (−2, 1) och (2, 9). */
  window.HANDSKRIFT.registrera('ma2a-tvapunkt', function (cfg, F) {
    var T = V.mathTools(F), acts = T.acts, padL = T.padL, y;
    var tanke = V.mkTanke(T), vagg = !!cfg.vagg, ekvOp = V.mkEkvOp(T, vagg);
    var xw = padL + T.adv('9=2·2+m') + 0.9 * F;
    tanke(20, [[['Jag skriver x_1, y_1, x_2 och y_2']], [['under punkterna. Då blandar']], [['jag inte ihop talen.']]], 0);
    y = 270;
    y = kInsatt(T, F, padL, y, { x1: '-2', y1: '1', x2: '2', y2: '9', dy: '8', dx: '4', ks: '2',
      tanke: [[['Negativa tal sätter jag']], [['inom parentes.']]] }, tanke);
    y += 4.4 * F;
    T.str('Sätter in punkten (2, 9) i y=2x+m', padL, y - 1.5 * F, null, 0.62);
    T.str('9=2·2+m', padL, y);
    T.stepEnd();
    y += 2.4 * F;
    T.str('9=4+m', padL, y);
    T.stepEnd();
    y = ekvOp(y, '-4', xw, '9=4+m');
    T.str('5=m', padL, y);
    T.stepEnd();
    y += 3.6 * F;
    T.str('Kontrollerar med den andra punkten, (-2, 1)', padL, y - 1.5 * F, null, 0.62);
    T.str('2·(-2)+5=1', padL, y);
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
    var r1 = d.y1 + '=-' + d.cs + '·' + d.x1 + '+m', r2 = d.y1 + '=-' + d.cx1 + '+m';
    var r3 = '0=-' + d.cs + 'x+' + d.ms, r4 = d.cs + 'x=' + d.ms;
    var xw = padL + T.adv(r1) + 0.9 * F, xwB = padL + T.adv(r3) + 0.9 * F;
    T.str('a)', padL, 60);
    tanke(60, [[['De två mätningarna ger två']], [['punkter på linjen.']]]);
    y = 290;
    y = kInsatt(T, F, padL, y, { x1: d.x1, y1: d.y1, x2: d.x2, y2: d.y2, dy: d.dy, dx: d.dx, ks: '-' + d.cs }, tanke);
    tanke(y + 0.9 * F, [[['y minskar, så det stämmer']], [['att k är negativt.']]]);
    y += 7.6 * F;
    T.str('Sätter in (' + d.x1 + ', ' + d.y1 + ') i y=-' + d.cs + 'x+m', padL, y - 1.5 * F, null, 0.62);
    T.str(r1, padL, y);
    T.stepEnd();
    y += 2.4 * F;
    T.str(r2, padL, y);
    T.stepEnd();
    y = ekvOp(y, '+' + d.cx1, xw, r2);
    T.str(d.ms + '=m', padL, y);
    T.stepEnd();
    y += 3.6 * F;
    T.str('Kontrollerar med (' + d.x2 + ', ' + d.y2 + ')', padL, y - 1.5 * F, null, 0.62);
    T.str('-' + d.cs + '·' + d.x2 + '+' + d.ms + '=' + d.y2, padL, y);
    T.stepEnd();
    y += 2.6 * F;
    svar(T, 'Svar: y=-' + d.cs + 'x+' + d.ms, padL, y);
    y += 3.0 * F;
    T.str('b)', padL, y);
    tanke(y, [[['Det är slut när y är 0.']], [['Jag sätter in 0 i formeln.']]]);
    y += 6.4 * F;
    T.str(r3, padL, y);
    T.stepEnd();
    y = ekvOp(y, '+' + d.cs + 'x', xwB, r3);
    T.str(r4, padL, y);
    T.stepEnd();
    y = ekvOp(y, '/' + d.cs, xwB, r4);
    T.str('x=' + d.Xs, padL, y);
    T.stepEnd();
    y += 2.6 * F;
    svar(T, d.psv, padL, y);
    return { acts: acts, contentW: 620, lastBase: y + 0.9 * F, padL: padL, ekvval: 1 };
  });

  /* ----- ma2a-2.3 Exempel 3: anpassa en linje till mätpunkterna (givna). */
  window.HANDSKRIFT.registrera('ma2a-anpassa', function (cfg, F) {
    var T = V.mathTools(F), acts = T.acts, padL = T.padL, y, xx;
    var tanke = V.mkTanke(T), vagg = !!cfg.vagg, ekvOp = V.mkEkvOp(T, vagg);
    var P = [[8, 7.5], [10, 10], [12, 11.5], [14, 14], [16, 17.5], [18, 19], [20, 22.5]];
    var xw = padL + T.adv('2=1,25·4+m') + 0.9 * F;
    T.str('a)', padL, 60);
    /* uppgiftens figur: samma punkter, 2 veckor och 2 kg per ruta */
    var A = k2axlar(T, F, { ox: 108, oy: 621, u: 27, xmin: 0, xmax: 24, ymin: 0, ymax: 28, xsc: 2, ysc: 2,
      xs: k2steg(2, 24, 2), ys: k2steg(2, 28, 2), xt: [4, 8, 12, 16, 20, 24], yt: [4, 8, 12, 16, 20, 24, 28], xu: 'veckor', yu: 'kg' });
    V.forritad(T, function () {
      A.rita();
      P.forEach(function (p) { A.dot(p[0], p[1]); });
    });
    tanke(60, [[['Jag lägger linjalen så att linjen']], [['går nära alla punkterna.']]]);
    A.linjal([A.X(3), A.Y(0.75)], [A.X(24), A.Y(27)], V.BLUE);
    T.stepEnd();
    tanke(A.oy + 1.4 * F, [[['Jag läser av två punkter på']], [['linjen, långt från varandra.']]]);
    A.dot(4, 2, V.BLUE);
    T.ring(A.X(4) - 9, A.X(4) + 9, A.Y(2) + 7);
    A.dot(20, 22, V.BLUE);
    T.ring(A.X(20) - 9, A.X(20) + 9, A.Y(22) + 7);
    T.stepEnd();
    y = A.oy + 8.6 * F;
    y = kInsatt(T, F, padL, y, { x1: '4', y1: '2', x2: '20', y2: '22', dy: '20', dx: '16', ks: '1,25' }, tanke);
    y += 4.4 * F;
    k2rubrik(T, F, 'Sätter in punkten (4, 2) i y=1,25x+m', padL, y);
    T.str('2=1,25·4+m', padL, y);
    T.stepEnd();
    y += 2.4 * F;
    T.str('2=5+m', padL, y);
    T.stepEnd();
    y = ekvOp(y, '-5', xw, '2=5+m');
    T.str('-3=m', padL, y);
    T.stepEnd();
    y += 2.6 * F;
    svar(T, 'Svar: Ungefär y=1,25x-3', padL, y);
    y += 3.0 * F;
    T.str('b)', padL, y);
    tanke(y, [[['k är ökningen när x ökar med 1,']], [['alltså ökningen på en vecka.']]]);
    y += 6.2 * F;
    svar(T, 'Svar: Cirka 1,25 kg', padL, y);
    y += 3.0 * F;
    T.str('c)', padL, y);
    y += 3.4 * F;
    k2rubrik(T, F, 'Sätter in x=22 i y=1,25x-3', padL, y);
    T.str('y=1,25·22-3', padL, y);
    T.stepEnd();
    y += 2.4 * F;
    T.str('y=27,5-3', padL, y);
    T.stepEnd();
    y += 2.4 * F;
    T.str('y=24,5', padL, y);
    T.stepEnd();
    y += 2.6 * F;
    svar(T, 'Svar: Cirka 24,5 kg', padL, y);
    y += 3.0 * F;
    T.str('d)', padL, y);
    y += 3.4 * F;
    k2rubrik(T, F, 'Sätter in x=104 i y=1,25x-3', padL, y);
    T.str('y=1,25·104-3', padL, y);
    T.stepEnd();
    y += 2.4 * F;
    T.str('y=130-3', padL, y);
    T.stepEnd();
    y += 2.4 * F;
    T.str('y=127', padL, y);
    T.stepEnd();
    tanke(y, [[['En labrador väger inte 127 kg.']], [['Hunden slutar att växa.']]]);
    y += 6.2 * F;
    y = k2svarRader(T, ['Svar: Nej, modellen gäller bara', 'medan valpen växer'], padL, y, F);
    return { acts: acts, contentW: 660, lastBase: y + 0.9 * F, padL: padL, ekvval: 1 };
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

  /* Systemet som svar: "Svar:" och klammern på samma rad. */
  function k2svarSystem(T, F, x, y, e1, e2) {
    var xx = T.str('Svar: ', x, y + 1.2 * F);
    xx = k2klammer(T, F, xx, y - 1.0 * F, y + 3.1 * F);
    T.str(e1, xx, y);
    T.pause(240);
    var xe = T.str(e2, xx, y + 2.4 * F);
    T.underline(xe, y + 3.0 * F);
    T.stepEnd();
    return y + 3.0 * F;
  }

  /* ----- ma2a-2.4 Exempel 3: hur många lösningar? Ekvation (2) i b)
   * divideras med 2 först. Båda lägena. */
  window.HANDSKRIFT.registrera('ma2a-antallosn', function (cfg, F) {
    var T = V.mathTools(F), acts = T.acts, padL = T.padL, y, S;
    var tanke = V.mkTanke(T), vagg = !!cfg.vagg, ekvOp = V.mkEkvOp(T, vagg);
    T.str('a)', padL, 60);
    tanke(60, [[['Jag jämför k och m i de']], [['två ekvationerna.']]]);
    S = k2system(T, F, padL, 260, 'y=3x+1', 'y=3x-2');
    y = S.y2 + 2.8 * F;
    T.str('Samma k, olika m: parallella linjer', padL, y, null, 0.8);
    T.stepEnd();
    y += 2.4 * F;
    svar(T, 'Svar: Ingen lösning', padL, y);
    y += 3.0 * F;
    T.str('b)', padL, y);
    tanke(y, [[['I (2) står det 2y. Jag skriver']], [['om den till y=kx+m först.']]]);
    S = k2system(T, F, padL, y + 6.6 * F, 'y=2x+4', '2y=4x+8');
    y = S.y2 + 3.6 * F;
    k2rubrik(T, F, 'Skriver om ekvation (2)', padL, y);
    T.str('2y=4x+8', padL, y);
    T.stepEnd();
    y = ekvOp(y, '/2', padL + T.adv('2y=4x+8') + 0.9 * F, '2y=4x+8');
    T.str('y=2x+4', padL, y);
    T.stepEnd();
    y += 2.4 * F;
    T.str('Samma k, samma m: samma linje', padL, y, null, 0.8);
    T.stepEnd();
    y += 2.4 * F;
    svar(T, 'Svar: Oändligt många lösningar', padL, y);
    y += 3.0 * F;
    T.str('c)', padL, y);
    S = k2system(T, F, padL, y + 3.0 * F, 'y=2x+4', 'y=-2x+4');
    y = S.y2 + 2.8 * F;
    T.str('Olika k: linjerna skär varandra', padL, y, null, 0.8);
    T.stepEnd();
    y += 2.4 * F;
    svar(T, 'Svar: En lösning', padL, y);
    return { acts: acts, contentW: 640, lastBase: y + 0.9 * F, padL: padL, ekvval: 1 };
  });

  /* ----- ma2a-2.4 Exempel 2: läs av skärningspunkten. Grafen står i
   * uppgiften och ritas inte av (rita bara av det som behövs). */
  window.HANDSKRIFT.registrera('ma2a-sysavlas', function (cfg, F) {
    var T = V.mathTools(F), acts = T.acts, padL = T.padL, y = 60, xx;
    var tanke = V.mkTanke(T);
    T.str('a)', padL, y);
    tanke(y, [[['Jag läser av m där linjen']], [['skär y-axeln. Sedan räknar jag']], [['steg i rutnätet för att få k.']]]);
    y = 290;
    k2rubrik(T, F, 'Linje A: skär y-axeln i 4, 1 steg åt höger och 1 upp', padL, y);
    T.str('y=x+4', padL, y);
    T.stepEnd();
    y += 3.8 * F;
    k2rubrik(T, F, 'Linje B: skär y-axeln i 1, 2 steg åt höger och 1 ned', padL, y);
    xx = T.str('k=', padL, y + 0.4 * F);
    xx = T.fracH('-1', '2', xx, y + 0.4 * F);
    T.str('=-0,5', xx, y + 0.4 * F);
    T.stepEnd();
    y += 3.0 * F;
    T.str('y=-0,5x+1', padL, y);
    T.stepEnd();
    y += 3.0 * F;
    y = k2svarSystem(T, F, padL, y, 'y=x+4', 'y=-0,5x+1');
    y += 3.0 * F;
    T.str('b)', padL, y);
    tanke(y, [[['Lösningen är punkten där']], [['linjerna skär varandra.']]]);
    y += 7.4 * F;
    k2rubrik(T, F, 'Läser av skärningspunkten i figuren', padL, y);
    T.str('(-2, 2)', padL, y);
    T.stepEnd();
    y += 3.8 * F;
    k2rubrik(T, F, 'Kontrollerar i båda ekvationerna', padL, y);
    T.str('-2+4=2', padL, y);
    T.stepEnd();
    y += 2.4 * F;
    T.str('-0,5·(-2)+1=1+1=2', padL, y);
    T.stepEnd();
    y += 2.8 * F;
    svar(T, 'Svar: x=-2 och y=2', padL, y);
    return { acts: acts, contentW: 640, lastBase: y + 0.9 * F, padL: padL };
  });

  /* ----- ma2a-2.4 Exempel 3: två alternativ, skärningspunkten med
   * GeoGebra (13 varianter). */
  window.HANDSKRIFT.registrera('ma2a-skarning', function (cfg, F) {
    var d = variant(SKARNING, cfg);
    var T = V.mathTools(F), acts = T.acts, padL = T.padL, y = 60;
    var tanke = V.mkTanke(T);
    T.str('a)', padL, y);
    tanke(y, [[['Det första minskar, så där är']], [['k negativt. Det andra ökar.']]]);
    y = k2svarSystem(T, F, padL, 240, d.e1, d.e2);
    y += 3.0 * F;
    T.str('b)', padL, y);
    tanke(y, [[['De är lika när formlerna ger']], [['samma y. Det är linjernas']], [['skärningspunkt.']]]);
    y += 8.4 * F;
    k2rubrik(T, F, 'Skriver in i GeoGebra', padL, y);
    T.str(d.f, padL, y);
    T.pause(240);
    T.str(d.g, padL, y + 2.2 * F);
    T.pause(240);
    T.str('Skärning(f, g)', padL, y + 4.4 * F);
    T.stepEnd();
    y += 8.2 * F;
    k2rubrik(T, F, 'GeoGebra ger punkten', padL, y);
    T.str('(' + d.xs + ', ' + d.ys + ')', padL, y);
    T.stepEnd();
    y += 3.8 * F;
    k2rubrik(T, F, 'Kontrollerar i båda formlerna', padL, y);
    T.str(d.c1 + '=' + d.ys, padL, y);
    T.stepEnd();
    y += 2.4 * F;
    T.str(d.c2 + '=' + d.ys, padL, y);
    T.stepEnd();
    y += 2.8 * F;
    svar(T, d.psv, padL, y);
    return { acts: acts, contentW: 640, lastBase: y + 0.9 * F, padL: padL };
  });

  /* ================= ma2a-2.5 och 2.6: ekvationssystem algebraiskt =====
   * Hjälpare för de två avsnitten. En rad i systemet kan delas i bitar
   * (['y=', '2x-5']), så att pennan kan ringa in uttrycket och variabeln
   * som det ersätter. */
  function s2system(T, F, x, y, r1, r2) {
    var xx = k2klammer(T, F, x, y - 1.0 * F, y + 3.1 * F), ut = { d: [], y1: y, y2: y + 2.4 * F, xn: K2_NR };
    [r1, r2].forEach(function (r, i) {
      var a = xx, yb = y + i * 2.4 * F, box = [];
      r.forEach(function (t) { var b = T.str(t, a, yb); box.push([a, b, yb, F]); a = b; });
      T.str('(' + (i + 1) + ')', K2_NR, yb);
      if (!i) T.pause(240);
      ut.d.push(box);
    });
    T.stepEnd();
    return ut;
  }
  /* Tankebubblans rader: variablerna kursiva och riktigt minustecken. */
  function s2t() {
    return [].map.call(arguments, function (rad) {
      var ut = [], i = 0;
      rad.replace(/-/g, '−').replace(/(^|[^a-zåäöA-ZÅÄÖ])([xypd])(?![a-zåäö])/g, function (m, fore, v, pos, hel) {
        var p = pos + fore.length;
        if (p > i) ut.push([hel.slice(i, p)]);
        ut.push([v, 1]);
        i = p + 1;
        return m;
      });
      var hel = rad.replace(/-/g, '−');
      if (i < hel.length) ut.push([hel.slice(i)]);
      return ut;
    });
  }
  /* Skriv en rad i bitar, returnera bitarnas lägen. */
  function s2rad(T, F, x, y, delar, bla) {
    return delar.map(function (t, i) {
      var a = x; x = T.str(t, x, y, bla === i ? V.BLUE : null); return [a, x, y, F];
    });
  }
  /* Ekvationerna under varandra med plus och streck, som när man adderar
   * tal. Termerna som tar ut varandra (nr ring) ringas in. */
  function s2addera(T, F, y, r1, r2, summa, ring) {
    var x0 = T.padL, kol = x0 + 1.5 * F, xMax = 0, g = [];
    var vl = function (r) { return r.slice(0, -1); };
    var bredd = function (r) { return vl(r).reduce(function (n, t) { return n + T.adv(t); }, 0); };
    var xEq = kol + Math.max(bredd(r1), bredd(r2), bredd(summa));
    var rad = function (r, yb) {
      var bx = s2rad(T, F, xEq - bredd(r), yb, vl(r));
      xMax = Math.max(xMax, T.str('=' + r[r.length - 1], xEq, yb));
      return bx;
    };
    g.push(rad(r1, y));
    T.pause(240);
    T.str('+', x0, y + 2.2 * F, V.BLUE);
    g.push(rad(r2, y + 2.2 * F));
    T.pause(240);
    T.acts.push({ kind: 'stroke', pts: V.humanize([[x0 - 2, y + 3.0 * F], [xMax + 0.3 * F, y + 3.0 * F]]) });
    T.stepEnd();
    var rr = V.substRings(T.acts, [g[0][ring], g[1][ring]]);
    rad(summa, y + 4.4 * F);
    V.fadeRings(T.acts, rr);
    T.stepEnd();
    return { y: y + 4.4 * F, x1: xMax };
  }
  /* Multiplicera en hel ekvation: rubrik, ekvationen, operationen i det
   * valda redovisningsläget och den nya ekvationen med sitt nummer. */
  function s2ganger(T, F, ekvOp, y, rub, faktor, ekv, res, nr, xw) {
    var padL = T.padL, neg = faktor.charAt(0) === '-', d = ekv.split('=');
    k2rubrik(T, F, rub, padL, y);
    T.str(ekv, padL, y);
    T.stepEnd();
    y = ekvOp(y, neg ? '·(' + faktor + ')' : '·' + faktor, xw, function (yb) {
      var x = T.str(faktor + '·', padL, yb, V.BLUE);
      x = T.str('(' + d[0] + ')=', x, yb);
      x = T.str(faktor + '·', x, yb, V.BLUE);
      T.str(d[1], x, yb);
    });
    var xe = T.str(res, padL, y);
    T.str(nr, Math.max(K2_NR, xe + 0.9 * F), y);
    T.stepEnd();
    return y;
  }
  /* Lös färdigt: [[operation, ny rad], …] från raden rad på höjden y. */
  function s2los(T, ekvOp, y, xw, rad, steg) {
    steg.forEach(function (s) {
      y = ekvOp(y, s[0], xw, rad);
      T.str(s[1], T.padL, y);
      T.stepEnd();
      rad = s[1];
    });
    return y;
  }
  function s2rubrad(T, F, y, rub, rader) {
    k2rubrik(T, F, rub, T.padL, y);
    rader.forEach(function (r, i) { if (i) y += 2.4 * F; T.str(r, T.padL, y); T.stepEnd(); });
    return y;
  }
  function s2slut(T, F, y) {
    return { acts: T.acts, contentW: 620, lastBase: y + 0.9 * F, padL: T.padL, ekvval: 1 };
  }

  /* ----- ma2a-2.5 Exempel 1: y står redan ensamt. */
  window.HANDSKRIFT.registrera('ma2a-subst1', function (cfg, F) {
    var T = V.mathTools(F), acts = T.acts, padL = T.padL, y, r, b, c;
    var tanke = V.mkTanke(T), samla = V.mkSamla(T), ekvOp = V.mkEkvOp(T, !!cfg.vagg);
    var xw = padL + T.adv('3x+(2x-5)=10') + 0.9 * F;
    tanke(20, s2t('I ekvation (1) står y ensamt.', 'Jag byter ut y i (2) mot 2x - 5.'), 0);
    var S = s2system(T, F, padL, 240, ['y=', '2x-5'], ['3x+', 'y', '=10']);
    y = S.y2 + 3.8 * F;
    r = V.substRings(acts, [S.d[0][1], S.d[1][1]]);
    k2rubrik(T, F, 'Detta i ekvation (2) ger', padL, y);
    b = s2rad(T, F, padL, y, ['3x', '+(', '2x', '-5', ')=10']);
    V.fadeRings(acts, r);
    T.stepEnd();
    y += 2.6 * F;
    samla(padL, y, [{ ringar: [b[0], b[2]].map(function (q) { return [q[0], q[1], q[2]]; }), skriv: '5x' }, { skriv: '-5=10' }]);
    T.stepEnd();
    y = s2los(T, ekvOp, y, xw, '5x-5=10', [['+5', '5x=15'], ['/5', 'x=3']]);
    tanke(y, s2t('Nu saknas y. Jag sätter in', 'x = 3 i ekvation (1).'));
    y = s2rubrad(T, F, y + 3.8 * F, 'Detta i ekvation (1) ger', ['y=2·3-5=6-5=1']);
    y = s2rubrad(T, F, y + 3.6 * F, 'Kontroll i ekvation (2)', ['3·3+1=10']);
    y += 2.8 * F;
    svar(T, 'Svar: x=3 och y=1', padL, y);
    return s2slut(T, F, y);
  });

  /* ----- ma2a-2.5 Exempel 2: y står ensamt i båda ekvationerna. */
  window.HANDSKRIFT.registrera('ma2a-substlika', function (cfg, F) {
    var T = V.mathTools(F), acts = T.acts, padL = T.padL, y, r;
    var tanke = V.mkTanke(T), ekvOp = V.mkEkvOp(T, !!cfg.vagg);
    var xw = padL + T.adv('3x-4=x+1') + 1.6 * F;
    tanke(20, s2t('Båda uttrycken är lika med y.', 'Då är de lika med varandra.'), 0);
    var S = s2system(T, F, padL, 240, ['y=', '3x-4'], ['y', '=x+1']);
    y = S.y2 + 3.8 * F;
    r = V.substRings(acts, [S.d[0][1], S.d[1][0]]);
    k2rubrik(T, F, 'Ekvation (1) i ekvation (2) ger', padL, y);
    T.str('3x-4=x+1', padL, y);
    V.fadeRings(acts, r);
    T.stepEnd();
    y = s2los(T, ekvOp, y, xw, '3x-4=x+1', [['-x', '2x-4=1'], ['+4', '2x=5'], ['/2', 'x=2,5']]);
    y = s2rubrad(T, F, y + 3.6 * F, 'Detta i ekvation (2) ger', ['y=2,5+1=3,5']);
    y = s2rubrad(T, F, y + 3.6 * F, 'Kontroll i ekvation (1)', ['3·2,5-4=7,5-4=3,5']);
    y += 2.8 * F;
    svar(T, 'Svar: x=2,5 och y=3,5', padL, y);
    return s2slut(T, F, y);
  });

  /* ----- ma2a-2.5 Exempel 3: lös först ut y. */
  window.HANDSKRIFT.registrera('ma2a-subst2', function (cfg, F) {
    var T = V.mathTools(F), acts = T.acts, padL = T.padL, y, r, a, b, c;
    var tanke = V.mkTanke(T), samla = V.mkSamla(T), ekvOp = V.mkEkvOp(T, !!cfg.vagg);
    var xw = padL + T.adv('2x-(7-x)=5') + 0.9 * F;
    tanke(20, s2t('Ingen variabel står ensam. I (1)', 'är y lätt att lösa ut.'), 0);
    var S = s2system(T, F, padL, 240, ['x+y=7'], ['2x-', 'y', '=5']);
    y = s2rubrad(T, F, S.y2 + 3.8 * F, 'Löser ut y ur ekvation (1)', ['x+y=7']);
    y = ekvOp(y, '-x', xw, 'x+y=7');
    a = s2rad(T, F, padL, y, ['y=', '7-x']);
    T.str('(3)', K2_NR, y);
    T.stepEnd();
    tanke(y, s2t('Uttrycket kom från (1). Därför', 'sätter jag in det i (2).'));
    y += 3.8 * F;
    r = V.substRings(acts, [a[1], S.d[1][1]]);
    k2rubrik(T, F, 'Detta i ekvation (2) ger', padL, y);
    T.str('2x-(7-x)=5', padL, y);
    V.fadeRings(acts, r);
    T.stepEnd();
    tanke(y, s2t('Minustecknet framför parentesen:', 'båda termerna byter tecken.'));
    y += 2.6 * F;
    b = s2rad(T, F, padL, y, ['2x', '-7', '+x', '=5']);
    T.stepEnd();
    y += 2.6 * F;
    samla(padL, y, [{ ringar: [[b[0][0], b[0][1], b[0][2]], [b[2][0], b[2][1], b[2][2]]], skriv: '3x' }, { skriv: '-7=5' }]);
    T.stepEnd();
    y = s2los(T, ekvOp, y, xw, '3x-7=5', [['+7', '3x=12'], ['/3', 'x=4']]);
    y = s2rubrad(T, F, y + 3.6 * F, 'Detta i ekvation (3) ger', ['y=7-4=3']);
    y = s2rubrad(T, F, y + 3.6 * F, 'Kontroll i ekvation (1)', ['4+3=7']);
    y = s2rubrad(T, F, y + 3.6 * F, 'Kontroll i ekvation (2)', ['2·4-3=5']);
    y += 2.8 * F;
    svar(T, 'Svar: x=4 och y=3', padL, y);
    return s2slut(T, F, y);
  });

  /* ----- ma2a-2.5 Exempel 4: pizza och dryck. */
  window.HANDSKRIFT.registrera('ma2a-subst3', function (cfg, F) {
    var T = V.mathTools(F), acts = T.acts, padL = T.padL, y, r, xx, x2;
    var tanke = V.mkTanke(T), samla = V.mkSamla(T), multIn = V.mkMultIn(T), ekvOp = V.mkEkvOp(T, !!cfg.vagg);
    var xw = padL + T.adv('2(d+80)+5d=370') + 0.7 * F;
    tanke(20, s2t('p = en pizza, d = en dryck.', 'Pizzan kostar 80 kr mer.'), 0);
    var S = s2system(T, F, padL, 240, ['p=', 'd+80'], ['2', 'p', '+5d=370']);
    y = S.y2 + 4.8 * F;
    r = V.substRings(acts, [S.d[0][1], S.d[1][1]]);
    /* rubriken högre upp än vanligt: bågarna från 2 behöver luften */
    T.str('Detta i ekvation (2) ger', padL, y - 2.8 * F, null, 0.62);
    var P = parentes(T, '2', 'd', '+', '80', padL, y);
    T.str('+5d=370', P.x, y);
    V.fadeRings(acts, r);
    T.stepEnd();
    var yArc = y - 0.95 * F, d1 = { fran: P.f, till: P.a, skriv: '2d', hojd: 26 };
    y += 2.6 * F;
    xx = multIn(padL, y, yArc, [d1, { fran: P.f, till: P.b, skriv: '+160', hojd: 42, dx: 4 }]);
    x2 = T.str('+5d', xx, y);
    T.str('=370', x2, y);
    T.stepEnd();
    var yr = y;
    y += 2.6 * F;
    samla(padL, y, [{ ringar: [[d1.x0, d1.x1, yr], [xx, x2, yr]], skriv: '7d' }, { skriv: '+160=370' }]);
    T.stepEnd();
    y = s2los(T, ekvOp, y, xw, '7d+160=370', [['-160', '7d=210'], ['/7', 'd=30']]);
    y = s2rubrad(T, F, y + 3.6 * F, 'Detta i ekvation (1) ger', ['p=30+80=110']);
    y = s2rubrad(T, F, y + 3.6 * F, 'Kontroll i ekvation (2)', ['2·110+5·30=220+150=370']);
    y += 2.8 * F;
    y = k2svarRader(T, ['Svar: En dryck kostar 30 kr', 'och en pizza 110 kr.'], padL, y, F);
    return s2slut(T, F, y);
  });

  /* ----- ma2a-2.6 Exempel 1: y försvinner direkt. */
  window.HANDSKRIFT.registrera('ma2a-add1', function (cfg, F) {
    var T = V.mathTools(F), padL = T.padL, y, b;
    var tanke = V.mkTanke(T), ekvOp = V.mkEkvOp(T, !!cfg.vagg);
    var xw = padL + T.adv('3x+2y=19') + 2.4 * F;
    tanke(20, s2t('+2y och -2y tar ut varandra.', 'Jag adderar ekvationerna.'), 0);
    var S = s2system(T, F, padL, 240, ['3x+2y=19'], ['x-2y=1']);
    y = S.y2 + 3.8 * F;
    k2rubrik(T, F, 'Adderar (1) och (2)', padL, y);
    b = s2addera(T, F, y, ['3x', '+2y', '19'], ['x', '-2y', '1'], ['4x', '20'], 1);
    y = s2los(T, ekvOp, b.y, Math.max(xw, b.x1 + 0.6 * F), '4x=20', [['/4', 'x=5']]);
    tanke(y, s2t('Nu saknas y. Jag sätter in', 'x = 5 i ekvation (1).'));
    y = s2rubrad(T, F, y + 3.8 * F, 'Detta i ekvation (1) ger', ['3·5+2y=19', '15+2y=19']);
    y = s2los(T, ekvOp, y, xw, '15+2y=19', [['-15', '2y=4'], ['/2', 'y=2']]);
    y = s2rubrad(T, F, y + 3.6 * F, 'Kontroll i ekvation (2)', ['5-2·2=5-4=1']);
    y += 2.8 * F;
    svar(T, 'Svar: x=5 och y=2', padL, y);
    return s2slut(T, F, y);
  });

  /* ----- ma2a-2.6 Exempel 2: multiplicera (2) med 3 först. */
  window.HANDSKRIFT.registrera('ma2a-add2', function (cfg, F) {
    var T = V.mathTools(F), padL = T.padL, y, b;
    var tanke = V.mkTanke(T), ekvOp = V.mkEkvOp(T, !!cfg.vagg);
    var xw = padL + T.adv('2x+3y=18') + 2.4 * F;
    tanke(20, s2t('Gånger 3 blir -y till -3y,', 'som tar ut +3y i (1).'), 0);
    var S = s2system(T, F, padL, 240, ['2x+3y=18'], ['3x-y=5']);
    y = s2ganger(T, F, ekvOp, S.y2 + 3.8 * F, 'Multiplicerar ekvation (2) med 3', '3', '3x-y=5', '9x-3y=15', '(3)', xw);
    y += 3.8 * F;
    k2rubrik(T, F, 'Adderar (1) och (3)', padL, y);
    b = s2addera(T, F, y, ['2x', '+3y', '18'], ['9x', '-3y', '15'], ['11x', '33'], 1);
    y = s2los(T, ekvOp, b.y, Math.max(xw, b.x1 + 0.6 * F), '11x=33', [['/11', 'x=3']]);
    y = s2rubrad(T, F, y + 3.6 * F, 'Detta i ekvation (2) ger', ['3·3-y=5', '9-y=5']);
    y = s2los(T, ekvOp, y, xw, '9-y=5', [['+y', '9=5+y'], ['-5', '4=y']]);
    y = s2rubrad(T, F, y + 3.6 * F, 'Kontroll i ekvation (1)', ['2·3+3·4=6+12=18']);
    y += 2.8 * F;
    svar(T, 'Svar: x=3 och y=4', padL, y);
    return s2slut(T, F, y);
  });

  /* ----- ma2a-2.6 Exempel 3: samma tecken, multiplicera med -1. */
  window.HANDSKRIFT.registrera('ma2a-addsamma', function (cfg, F) {
    var T = V.mathTools(F), padL = T.padL, y, b;
    var tanke = V.mkTanke(T), ekvOp = V.mkEkvOp(T, !!cfg.vagg);
    var xw = padL + T.adv('-3x-2y=-16') + 1.8 * F;
    tanke(20, s2t('Det står +2y i båda. Gånger -1', 'blir +2y i (2) till -2y.'), 0);
    var S = s2system(T, F, padL, 240, ['5x+2y=24'], ['3x+2y=16']);
    y = s2ganger(T, F, ekvOp, S.y2 + 3.8 * F, 'Multiplicerar ekvation (2) med -1', '-1', '3x+2y=16', '-3x-2y=-16', '(3)', xw);
    y += 3.8 * F;
    k2rubrik(T, F, 'Adderar (1) och (3)', padL, y);
    b = s2addera(T, F, y, ['5x', '+2y', '24'], ['-3x', '-2y', '-16'], ['2x', '8'], 1);
    y = s2los(T, ekvOp, b.y, Math.max(xw, b.x1 + 0.6 * F), '2x=8', [['/2', 'x=4']]);
    y = s2rubrad(T, F, y + 3.6 * F, 'Detta i ekvation (2) ger', ['3·4+2y=16', '12+2y=16']);
    y = s2los(T, ekvOp, y, xw, '12+2y=16', [['-12', '2y=4'], ['/2', 'y=2']]);
    y = s2rubrad(T, F, y + 3.6 * F, 'Kontroll i ekvation (1)', ['5·4+2·2=20+4=24']);
    y += 2.8 * F;
    svar(T, 'Svar: x=4 och y=2', padL, y);
    return s2slut(T, F, y);
  });

  /* ----- ma2a-2.6 Exempel 4: multiplicera båda ekvationerna. */
  window.HANDSKRIFT.registrera('ma2a-add3', function (cfg, F) {
    var T = V.mathTools(F), padL = T.padL, y, b;
    var tanke = V.mkTanke(T), ekvOp = V.mkEkvOp(T, !!cfg.vagg);
    var xw = padL + T.adv('-8x-10y=-66') + 1.4 * F;
    tanke(20, s2t('2y och 5y kan båda bli 10y.', '(1) gånger 5 och (2) gånger -2.'), 0);
    var S = s2system(T, F, padL, 240, ['3x+2y=16'], ['4x+5y=33']);
    y = s2ganger(T, F, ekvOp, S.y2 + 3.8 * F, 'Multiplicerar ekvation (1) med 5', '5', '3x+2y=16', '15x+10y=80', '(3)', xw);
    y = s2ganger(T, F, ekvOp, y + 3.6 * F, 'Multiplicerar ekvation (2) med -2', '-2', '4x+5y=33', '-8x-10y=-66', '(4)', xw);
    y += 3.8 * F;
    k2rubrik(T, F, 'Adderar (3) och (4)', padL, y);
    b = s2addera(T, F, y, ['15x', '+10y', '80'], ['-8x', '-10y', '-66'], ['7x', '14'], 1);
    y = s2los(T, ekvOp, b.y, Math.max(xw, b.x1 + 0.6 * F), '7x=14', [['/7', 'x=2']]);
    y = s2rubrad(T, F, y + 3.6 * F, 'Detta i ekvation (1) ger', ['3·2+2y=16', '6+2y=16']);
    y = s2los(T, ekvOp, y, xw, '6+2y=16', [['-6', '2y=10'], ['/2', 'y=5']]);
    y = s2rubrad(T, F, y + 3.6 * F, 'Kontroll i ekvation (2)', ['4·2+5·5=8+25=33']);
    y += 2.8 * F;
    svar(T, 'Svar: x=2 och y=5', padL, y);
    return s2slut(T, F, y);
  });

  /* ----- ma2a-2.7 Exempel 1: två sorter, antal och pris (13 varianter).
   * Substitution: y löses ut ur (1) och sätts in i (2). */
  window.HANDSKRIFT.registrera('ma2a-tvasorter', function (cfg, F) {
    var d = variant(TVASORTER, cfg);
    var T = V.mathTools(F), acts = T.acts, padL = T.padL, y, xx, r, a, b;
    var tanke = V.mkTanke(T), ekvOp = V.mkEkvOp(T, !!cfg.vagg), multIn = V.mkMultIn(T), samla = V.mkSamla(T);
    /* väggen räknas ur raderna som får en vägg, inte ur de längre
     * insättningsraderna (VÄGGEN HAMNAR ALDRIG PÅ BLÄCK) */
    var xw = padL + Math.max(T.adv('x+y=' + d.N), T.adv(d.dd + 'x+' + d.pyN + '=' + d.T)) + 0.9 * F;
    tanke(20, s2t('Texten säger två saker: hur många', 'det är och vad de kostar.', 'Det blir två ekvationer.'), 0);
    y = 238;
    T.str('x = antalet ' + d.xn, padL, y, null, 0.62);
    T.str('y = antalet ' + d.yn, padL, y + 1.2 * F, null, 0.62);
    T.stepEnd();
    var S = s2system(T, F, padL, y + 3.8 * F, ['x+y=' + d.N], [d.px + 'x+' + d.py, 'y', '=' + d.T]);
    y = s2rubrad(T, F, S.y2 + 3.8 * F, 'Löser ut y ur ekvation (1)', ['x+y=' + d.N]);
    y = ekvOp(y, '-x', xw, 'x+y=' + d.N);
    a = s2rad(T, F, padL, y, ['y=', d.N + '-x']);
    T.str('(3)', K2_NR, y);
    T.stepEnd();
    y += 4.8 * F;
    r = V.substRings(acts, [a[1], S.d[1][1]]);
    T.str('Detta i ekvation (2) ger', padL, y - 2.8 * F, null, 0.62);
    xx = T.str(d.px + 'x+', padL, y);
    var P = parentes(T, d.py, d.N, '-', 'x', xx, y);
    T.str('=' + d.T, P.x, y);
    V.fadeRings(acts, r);
    T.stepEnd();
    var yArc = y - 0.95 * F, yb;
    y += 2.6 * F;
    b = [padL, T.str(d.px + 'x', padL, y), y];
    xx = multIn(b[1], y, yArc, [
      { fran: P.f, till: P.a, skriv: '+' + d.pyN, hojd: 26 },
      { fran: P.f, till: P.b, skriv: '-' + d.py + 'x', hojd: 42, dx: 4 }
    ]);
    T.str('=' + d.T, xx, y);
    T.stepEnd();
    yb = b[1] + T.adv('+' + d.pyN);
    y += 2.6 * F;
    samla(padL, y, [{ ringar: [b, [yb, yb + T.adv('-' + d.py + 'x'), b[2]]], skriv: d.dd + 'x' }, { skriv: '+' + d.pyN + '=' + d.T }]);
    T.stepEnd();
    y = s2los(T, ekvOp, y, xw, d.dd + 'x+' + d.pyN + '=' + d.T, [['-' + d.pyN, d.dd + 'x=' + d.rest], ['/' + d.dd, 'x=' + d.xs]]);
    y = s2rubrad(T, F, y + 3.8 * F, 'Detta i ekvation (3) ger', ['y=' + d.N + '-' + d.xs + '=' + d.ys]);
    y = s2rubrad(T, F, y + 3.6 * F, 'Kontroll i båda ekvationerna', [d.xs + '+' + d.ys + '=' + d.N, d.px + '·' + d.xs + '+' + d.py + '·' + d.ys + '=' + d.T]);
    y += 2.8 * F;
    y = k2svarRader(T, ['Svar: ' + d.xs + ' ' + d.xn, 'och ' + d.ys + ' ' + d.yn], padL, y, F);
    return s2slut(T, F, y);
  });

  /* ----- ma2a-2.7 Exempel 2: två fakturor, två timpriser (addition). */
  window.HANDSKRIFT.registrera('ma2a-fakturor', function (cfg, F) {
    var T = V.mathTools(F), acts = T.acts, padL = T.padL, y, r;
    var tanke = V.mkTanke(T), ekvOp = V.mkEkvOp(T, !!cfg.vagg);
    var xw = padL + T.adv('2x+400=1 700') + 0.9 * F;
    tanke(20, s2t('Varje faktura ger en ekvation.', 'Båda handlar om kronor.'), 0);
    y = 238;
    T.str('x = priset för en timme med montören', padL, y, null, 0.62);
    T.str('y = priset för en timme med lärlingen', padL, y + 1.2 * F, null, 0.62);
    T.stepEnd();
    var S = s2system(T, F, padL, y + 3.8 * F, ['2x+y=1 700'], ['6x+5y=5 900']);
    tanke(S.y2, s2t('Gånger -3 gör 2x till -6x. Då', 'försvinner x när jag adderar.'));
    y = s2ganger(T, F, ekvOp, S.y2 + 6.8 * F, 'Multiplicerar ekvation (1) med -3', '-3', '2x+y=1 700', '-6x-3y=-5 100', '(3)', xw);
    y += 3.8 * F;
    k2rubrik(T, F, 'Adderar ekvation (2) och (3)', padL, y);
    r = s2addera(T, F, y, ['6x', '+5y', '5 900'], ['-6x', '-3y', '-5 100'], ['2y', '800'], 0);
    y = s2los(T, ekvOp, r.y, r.x1 + 0.6 * F, '2y=800', [['/2', 'y=400']]);
    y = s2rubrad(T, F, y + 3.8 * F, 'Detta i ekvation (1) ger', ['2x+400=1 700']);
    y = s2los(T, ekvOp, y, xw, '2x+400=1 700', [['-400', '2x=1 300'], ['/2', 'x=650']]);
    y = s2rubrad(T, F, y + 3.6 * F, 'Kontroll i båda ekvationerna', ['2·650+400=1 700', '6·650+5·400=5 900']);
    y += 2.8 * F;
    y = k2svarRader(T, ['Svar: Montör: 650 kr per timme', 'Lärling: 400 kr per timme'], padL, y, F);
    return s2slut(T, F, y);
  });

  /* ----- ma2a-2.7 Exempel 3: kaffeblandningen, vikt och kostnad (addition).
   * Figuren står i uppgiften och ritas inte av. */
  window.HANDSKRIFT.registrera('ma2a-blandning', function (cfg, F) {
    var T = V.mathTools(F), acts = T.acts, padL = T.padL, y, r;
    var tanke = V.mkTanke(T), ekvOp = V.mkEkvOp(T, !!cfg.vagg);
    var xw = padL + T.adv('x+y=20') + 0.9 * F;
    tanke(20, s2t('En ekvation för vikten och en för', 'kostnaden. Jag räknar först ut vad', 'hela blandningen kostar.'), 0);
    y = 238;
    T.str('x = antalet kg av sort A', padL, y, null, 0.62);
    T.str('y = antalet kg av sort B', padL, y + 1.2 * F, null, 0.62);
    T.stepEnd();
    y = s2rubrad(T, F, y + 4.4 * F, 'Hela blandningen kostar', ['20·140=2 800']);
    var S = s2system(T, F, padL, y + 3.0 * F, ['x+y=20'], ['120x+170y=2 800']);
    tanke(S.y2, s2t('Gånger -120 ger -120x, som', 'tar ut 120x i ekvation (2).'));
    y = s2ganger(T, F, ekvOp, S.y2 + 6.8 * F, 'Multiplicerar ekvation (1) med -120', '-120', 'x+y=20', '-120x-120y=-2 400', '(3)', xw);
    y += 3.8 * F;
    k2rubrik(T, F, 'Adderar ekvation (2) och (3)', padL, y);
    r = s2addera(T, F, y, ['120x', '+170y', '2 800'], ['-120x', '-120y', '-2 400'], ['50y', '400'], 0);
    y = s2los(T, ekvOp, r.y, r.x1 + 0.6 * F, '50y=400', [['/50', 'y=8']]);
    y = s2rubrad(T, F, y + 3.8 * F, 'Detta i ekvation (1) ger', ['x+8=20']);
    y = s2los(T, ekvOp, y, xw, 'x+8=20', [['-8', 'x=12']]);
    y = s2rubrad(T, F, y + 3.6 * F, 'Kontroll i båda ekvationerna', ['12+8=20', '120·12+170·8=2 800']);
    y += 2.8 * F;
    y = k2svarRader(T, ['Svar: 12 kg av sort A', 'och 8 kg av sort B'], padL, y, F);
    return s2slut(T, F, y);
  });

  /* ----- ma2a-2.8 Exempel 2: kostnad, intäkt, nollpunkt och vinst
   * (13 varianter). Båda lägena. */
  window.HANDSKRIFT.registrera('ma2a-nollpunkt', function (cfg, F) {
    var d = variant(NOLLPUNKT, cfg);
    var T = V.mathTools(F), acts = T.acts, padL = T.padL, y;
    var tanke = V.mkTanke(T), ekvOp = V.mkEkvOp(T, !!cfg.vagg);
    var ekvB = d.p + 'x=' + d.F + '+' + d.r + 'x';
    var xw = padL + T.adv(ekvB) + 0.9 * F;
    T.str('a)', padL, 60);
    tanke(60, [[['Kostnaden har en fast och en']], [['rörlig del. Intäkten är priset']], [['gånger antalet.']]]);
    y = 290;
    y = s2rubrad(T, F, y, 'Total kostnad', ['K=' + d.F + '+' + d.r + 'x']);
    y = s2rubrad(T, F, y + 3.4 * F, 'Intäkt', ['I=' + d.p + 'x']);
    y += 2.8 * F;
    y = k2svarRader(T, ['Svar: K=' + d.F + '+' + d.r + 'x', 'och I=' + d.p + 'x'], padL, y, F);
    y += 3.0 * F;
    T.str('b)', padL, y);
    y = s2rubrad(T, F, y + 3.0 * F, 'I nollpunkten är I=K', [ekvB]);
    y = s2los(T, ekvOp, y, xw, ekvB, [['-' + d.r + 'x', d.dd + 'x=' + d.F], ['/' + d.dd, 'x=' + d.x0]]);
    y = s2rubrad(T, F, y + 3.6 * F, 'Kontrollerar att I och K är lika stora', ['I=' + d.p + '·' + d.x0 + '=' + d.I0, 'K=' + d.F + '+' + d.r + '·' + d.x0 + '=' + d.I0]);
    y += 2.8 * F;
    svar(T, 'Svar: ' + d.x0 + ' ' + d.enh, padL, y);
    y += 3.0 * F;
    T.str('c)', padL, y);
    tanke(y, [[['Vinst är intäkt minus kostnad.']], [['Först räknar jag ut båda.']]]);
    y = s2rubrad(T, F, y + 7.4 * F, 'Intäkt när x=' + d.X, ['I=' + d.p + '·' + d.X + '=' + d.pX]);
    y = s2rubrad(T, F, y + 3.6 * F, 'Total kostnad när x=' + d.X, ['K=' + d.F + '+' + d.r + '·' + d.X, 'K=' + d.F + '+' + d.rX + '=' + d.K]);
    y = s2rubrad(T, F, y + 3.6 * F, 'Vinst', ['V=I-K', 'V=' + d.pX + '-' + d.K + '=' + d.V]);
    y += 2.8 * F;
    svar(T, 'Svar: ' + d.V + ' kr', padL, y);
    return s2slut(T, F, y);
  });

  /* ----- ma2a-2.8 Exempel 1: läs av i grafen. Grafen står i uppgiften
   * och ritas inte av (rita bara av det som behövs). */
  window.HANDSKRIFT.registrera('ma2a-ftggraf', function (cfg, F) {
    var T = V.mathTools(F), acts = T.acts, padL = T.padL, y;
    var tanke = V.mkTanke(T);
    T.str('a)', padL, 60);
    tanke(60, s2t('Den fasta kostnaden finns även', 'när inget säljs, alltså när x = 0.'));
    y = s2rubrad(T, F, 270, 'K skär y-axeln i', ['800']);
    y += 2.8 * F;
    svar(T, 'Svar: 800 kr', padL, y);
    y += 3.0 * F;
    T.str('b)', padL, y);
    y = s2rubrad(T, F, y + 3.0 * F, 'Linjerna skär varandra i nollpunkten', ['x=40']);
    y += 2.8 * F;
    svar(T, 'Svar: 40 skålar', padL, y);
    y += 3.0 * F;
    T.str('c)', padL, y);
    tanke(y, [[['Jag läser av båda linjerna och']], [['räknar ut skillnaden.']]]);
    y = s2rubrad(T, F, y + 7.4 * F, 'Läser av när x=60', ['I=2 400', 'K=2 000']);
    y = s2rubrad(T, F, y + 3.6 * F, 'Vinst', ['V=I-K', 'V=2 400-2 000=400']);
    y += 2.8 * F;
    svar(T, 'Svar: 400 kr', padL, y);
    return { acts: acts, contentW: 620, lastBase: y + 0.9 * F, padL: padL };
  });

  /* ----- ma2a-2.8 Exempel 3: hur många måste säljas för en viss vinst? */
  window.HANDSKRIFT.registrera('ma2a-vinstkrav', function (cfg, F) {
    var T = V.mathTools(F), acts = T.acts, padL = T.padL, y;
    var tanke = V.mkTanke(T), ekvOp = V.mkEkvOp(T, !!cfg.vagg);
    var xw = padL + T.adv('50x-4 000=6 000') + 0.9 * F;
    tanke(20, [[['Hela kostnaden ska dras bort,']], [['så den står i en parentes.']]], 0);
    y = 238;
    T.str('x = antalet kassar per månad', padL, y, null, 0.62);
    T.stepEnd();
    y = s2rubrad(T, F, y + 3.4 * F, 'Vinst: intäkt minus kostnad', ['V=75x-(4 000+25x)']);
    y = s2rubrad(T, F, y + 3.6 * F, 'Tar bort parentesen, tecknen i den ändras', ['V=75x-4 000-25x', 'V=50x-4 000']);
    y = s2rubrad(T, F, y + 3.6 * F, 'Vinsten ska vara 6 000 kr', ['50x-4 000=6 000']);
    y = s2los(T, ekvOp, y, xw, '50x-4 000=6 000', [['+4 000', '50x=10 000'], ['/50', 'x=200']]);
    y = s2rubrad(T, F, y + 3.6 * F, 'Kontrollerar vinsten', ['I=75·200=15 000', 'K=4 000+25·200=9 000', 'V=15 000-9 000=6 000']);
    y += 2.8 * F;
    svar(T, 'Svar: 200 kassar', padL, y);
    return s2slut(T, F, y);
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

  /* ----- ma2a-3.1 Exempel 1: f(x) = x² − 5x, insättning och f(x) = 0 med
   * nollproduktmetoden. Båda lägena. */
  window.HANDSKRIFT.registrera('ma2a-fxinsatt', function (cfg, F) {
    var T = V.mathTools(F), acts = T.acts, padL = T.padL, y = 60, xx;
    var tanke = V.mkTanke(T), vagg = !!cfg.vagg, np = npKolumner(T, F, vagg);
    y = npBokstav(T, F, 'a)', y);
    tanke(y - 1.2 * F, [[['f', 1], ['(4) betyder att jag sätter']], [['in 4 i stället för '], ['x', 1], ['.']]]);
    y += 4.4 * F;
    T.str('Sätter in x=4 i f(x)=x^2-5x', padL, y - 1.5 * F, null, 0.62);
    T.str('f(4)=4^2-5·4=16-20=-4', padL, y);
    T.stepEnd();
    y += 2.6 * F;
    svar(T, 'Svar: f(4)=-4', padL, y);
    y = npBokstav(T, F, 'b)', y + 3.4 * F);
    tanke(y - 1.2 * F, [[['−1 är negativt, så jag']], [['skriver det inom parentes.']]]);
    y += 4.4 * F;
    T.str('Sätter in x=-1 i f(x)=x^2-5x', padL, y - 1.5 * F, null, 0.62);
    T.str('f(-1)=(-1)^2-5·(-1)=1+5=6', padL, y);
    T.stepEnd();
    y += 2.6 * F;
    svar(T, 'Svar: f(-1)=6', padL, y);
    y = npBokstav(T, F, 'c)', y + 3.4 * F);
    y += 1.0 * F;
    T.str('Uttrycket x^2-5x ska vara 0', padL, y - 1.5 * F, null, 0.62);
    T.str('x^2-5x=0', padL, y);
    T.stepEnd();
    tanke(y, [[['Båda termerna innehåller '], ['x', 1], [',']], [['så jag bryter ut '], ['x', 1], ['.']]]);
    y += 2.6 * F;
    xx = T.str('x(', padL, y);
    T.stepEnd();
    xx = T.str('x', xx, y);
    T.stepEnd();
    T.str('-5)=0', xx, y);
    T.stepEnd();
    tanke(y, [[['Produkten är 0, så någon']], [['av faktorerna är 0.']]]);
    y += 2.8 * F;
    npEller(np, 'x=0', 'x-5=0', y);
    y = npOp(np, 2, y, '+5', 'x-5=0');
    npLos(np, 'x_1=0', 'x_2=5', y);
    tanke(y, [[['Kontroll: 0² − 5 · 0 = 0 och']], [['5² − 5 · 5 = 25 − 25 = 0.']]]);
    y += 2.6 * F;
    svar(T, 'Svar: x_1=0 och x_2=5', padL, y);
    return { acts: acts, contentW: 660, lastBase: y + 0.9 * F, padL: padL, ekvval: 1 };
  });

  /* ----- ma2a-3.1 Exempel 2: f(x) = 5x − 2, sätt in a + 1. Båda lägena. */
  window.HANDSKRIFT.registrera('ma2a-fxuttryck', function (cfg, F) {
    var T = V.mathTools(F), acts = T.acts, padL = T.padL, y = 60, xx, pr;
    var tanke = V.mkTanke(T), vagg = !!cfg.vagg, ekvOp = V.mkEkvOp(T, vagg), multIn = V.mkMultIn(T);
    var xw = padL + T.adv('5a+3=18') + 0.9 * F;
    y = npBokstav(T, F, 'a)', y);
    tanke(y - 1.2 * F, [[['Hela '], ['a', 1], [' + 1 ska in i stället']], [['för '], ['x', 1], ['. Jag sätter parentes.']]]);
    y += 4.4 * F;
    T.str('Sätter in a+1 i f(x)=5x-2', padL, y - 2.35 * F, null, 0.62);
    xx = T.str('f(a+1)=', padL, y);
    pr = parentes(T, '5', 'a', '+', '1', xx, y);
    T.str('-2', pr.x, y);
    T.stepEnd();
    y += 2.5 * F;
    xx = T.str('f(a+1)=', padL, y);
    xx = multIn(xx, y, y - 2.5 * F - 0.95 * F, [
      { fran: pr.f, till: pr.a, skriv: '5a', hojd: 22 },
      { fran: pr.f, till: pr.b, skriv: '+5', hojd: 34 }
    ]);
    T.str('-2', xx, y);
    T.stepEnd();
    y += 2.4 * F;
    T.str('f(a+1)=5a+3', padL, y);
    T.stepEnd();
    y += 2.6 * F;
    svar(T, 'Svar: f(a+1)=5a+3', padL, y);
    y = npBokstav(T, F, 'b)', y + 3.4 * F);
    y += 1.0 * F;
    T.str('f(a+1)=5a+3 ska vara 18', padL, y - 1.5 * F, null, 0.62);
    T.str('5a+3=18', padL, y);
    T.stepEnd();
    y = ekvOp(y, '-3', xw, '5a+3=18');
    T.str('5a=15', padL, y);
    T.stepEnd();
    y = ekvOp(y, '/5', xw, '5a=15');
    T.str('a=3', padL, y);
    T.stepEnd();
    tanke(y, [[['Kontroll: '], ['a', 1], [' + 1 = 4 och']], [['f', 1], ['(4) = 5 · 4 − 2 = 18.']]]);
    y += 2.6 * F;
    svar(T, 'Svar: a=3', padL, y);
    return { acts: acts, contentW: 640, lastBase: y + 0.9 * F, padL: padL, ekvval: 1 };
  });

  /* ----- ma2a-3.1 Exempel 3: läs av i grafen. Uppgiftens figur är
   * f(x) = x² − 4x + 1 på 0 ≤ x < 5: ifylld ring i (0, 1), lägsta punkt
   * (2, −3), tom ring i (5, 6). */
  window.HANDSKRIFT.registrera('ma2a-fxgraf', function (cfg, F) {
    var T = V.mathTools(F), acts = T.acts, padL = T.padL, y;
    var tanke = V.mkTanke(T), vagg = !!cfg.vagg, ekvOp = V.mkEkvOp(T, vagg);
    var f = function (x) { return x * x - 4 * x + 1; };
    var A = k2axlar(T, F, { ox: 108, oy: 351, u: 27, xmin: -1, xmax: 6, ymin: -4, ymax: 7,
      xs: k2steg(-1, 6, 1), ys: k2steg(-4, 7, 1), xt: [1, 2, 3, 4, 5, 6], yt: [-4, -3, -2, -1, 1, 2, 3, 4, 5, 6, 7] });
    V.forritad(T, function () {
      T.str('a)', padL, 60);
      A.rita();
      A.curve(f, 0, 4.97);
      k3ring(T, A, 0, 1, true, BLUE);
      k3ring(T, A, 5, 6, false, BLUE);
    });
    var xw = padL + T.adv('a-1=2') + 0.9 * F;
    y = A.Y(-4) + 0.9 * F;
    tanke(y, [[['f', 1], ['(4) är värdet på '], ['y', 1]], [['där '], ['x', 1], [' = 4.']]]);
    k3streck(T, A, 4, 0, 4, 1);
    k3streck(T, A, 4, 1, 0, 1);
    A.dot(4, 1, BLUE);
    T.stepEnd();
    y += 6.4 * F;
    T.str('Från x=4 till grafen och sedan till y-axeln', padL, y - 1.5 * F, null, 0.62);
    svar(T, 'Svar: f(4)=1', padL, y);
    y = npBokstav(T, F, 'b)', y + 3.4 * F);
    tanke(y - 1.2 * F, [[['Jag går vågrätt från −2 på']], [['y', 1], ['-axeln. Var möter jag grafen?']]]);
    k3streck(T, A, 0, -2, 3, -2);
    A.dot(1, -2, BLUE);
    A.dot(3, -2, BLUE);
    T.stepEnd();
    y += 4.4 * F;
    T.str('Grafen har y=-2 på två ställen', padL, y - 1.5 * F, null, 0.62);
    svar(T, 'Svar: x_1=1 och x_2=3', padL, y);
    y = npBokstav(T, F, 'c)', y + 3.4 * F);
    tanke(y - 1.2 * F, [[['Åt sidan går grafen från 0 till 5.']], [['Ringen vid 0 är ifylld. Ringen']], [['vid 5 är tom, så 5 är inte med.']]]);
    y += 4.4 * F;
    T.str('Svar: Definitionsmängden är 0≤x<5', padL, y);
    T.stepEnd();
    tanke(y, [[['Lägst når grafen −3, i sin']], [['lägsta punkt. Högst är den tomma']], [['ringen, så 6 är inte med.']]]);
    A.dot(2, -3, BLUE);
    y += 2.4 * F;
    svar(T, 'och värdemängden är -3≤f(x)<6', padL, y);
    y = npBokstav(T, F, 'd)', y + 3.4 * F);
    tanke(y - 1.2 * F, [[['Grafen har '], ['y', 1], [' = −3 bara där '], ['x', 1], [' = 2.']], [['Då ska parentesen vara 2.']]]);
    y += 4.4 * F;
    T.str('Grafen har y=-3 där x=2', padL, y - 1.5 * F, null, 0.62);
    T.str('a-1=2', padL, y);
    T.stepEnd();
    y = ekvOp(y, '+1', xw, 'a-1=2');
    T.str('a=3', padL, y);
    T.stepEnd();
    y += 2.6 * F;
    svar(T, 'Svar: a=3', padL, y);
    return { acts: acts, contentW: 640, lastBase: y + 0.9 * F, padL: padL, ekvval: 1 };
  });

  /* ----- ma2a-3.1 Exempel 4: något som tar slut, definitions- och
   * värdemängd (13 programvarianter, tabellen DEFMANGD). Båda lägena. */
  window.HANDSKRIFT.registrera('ma2a-defmangd', function (cfg, F) {
    var d = variant(DEFMANGD, cfg);
    var T = V.mathTools(F), acts = T.acts, padL = T.padL, y = 185;
    var tanke = V.mkTanke(T), vagg = !!cfg.vagg, ekvOp = V.mkEkvOp(T, vagg);
    var fv = d.n + '(' + d.v + ')', hl = d.F + '-' + d.a + d.v, av = d.a + d.v;
    var xw = padL + T.adv('0=' + hl) + 0.9 * F;
    y = npBokstav(T, F, 'a)', y);
    y += 1.0 * F;
    T.str('Sätter in ' + d.v + '=' + d.X + ' i ' + fv + '=' + hl, padL, y - 1.5 * F, null, 0.62);
    T.str(d.n + '(' + d.X + ')=' + d.F + '-' + d.a + '·' + d.X, padL, y);
    T.stepEnd();
    y += 2.4 * F;
    T.str(d.n + '(' + d.X + ')=' + d.F + '-' + d.aX + '=' + d.Y, padL, y);
    T.stepEnd();
    y += 2.8 * F;
    y = k2svarRader(T, ['Svar: ' + d.n + '(' + d.X + ')=' + d.Y, d.ts], padL, y, F);
    y = npBokstav(T, F, 'b)', y + 3.4 * F);
    tanke(y - 1.2 * F, [[[d.v, 1], [' är minst 0. Formeln gäller']], [['tills ' + d.slut + ',']], [['alltså tills värdet är 0.']]]);
    y += 4.8 * F;
    T.str('När är ' + fv + '=0?', padL, y - 1.5 * F, null, 0.62);
    T.str('0=' + hl, padL, y);
    T.stepEnd();
    y = ekvOp(y, '+' + av, xw, '0=' + hl);
    T.str(av + '=' + d.F, padL, y);
    T.stepEnd();
    y = ekvOp(y, '/' + d.a, xw, av + '=' + d.F);
    T.str(d.v + '=' + d.max, padL, y);
    T.stepEnd();
    y += 2.8 * F;
    svar(T, 'Svar: 0≤' + d.v + '≤' + d.max, padL, y);
    y = npBokstav(T, F, 'c)', y + 3.4 * F);
    tanke(y - 1.2 * F, [[[d.sak + ' är']], [['störst från början och minskar']], [['sedan ned till 0.']]]);
    y += 4.8 * F;
    T.str('Värdet i början och i slutet', padL, y - 1.5 * F, null, 0.62);
    T.str(d.n + '(0)=' + d.F, padL, y);
    T.stepEnd();
    y += 2.4 * F;
    T.str(d.n + '(' + d.max + ')=0', padL, y);
    T.stepEnd();
    y += 2.8 * F;
    svar(T, 'Svar: 0≤' + fv + '≤' + d.F, padL, y);
    return { acts: acts, contentW: 640, lastBase: y + 0.9 * F, padL: padL, ekvval: 1 };
  });

  /* ----- ma2a-3.2 Exempel 1: läs av i grafen, f(x) = −x² + 2x + 3 på
   * −2 ≤ x ≤ 4 (samma graf som uppgiftens figur). */
  window.HANDSKRIFT.registrera('ma2a-parabelavlas', function (cfg, F) {
    var T = V.mathTools(F), acts = T.acts, padL = T.padL, y;
    var tanke = V.mkTanke(T);
    var f = function (x) { return -x * x + 2 * x + 3; };
    var A = k2axlar(T, F, { ox: 162, oy: 405, u: 54, xmin: -2, xmax: 5, ymin: -5, ymax: 5,
      xs: k2steg(-2, 5, 1), ys: k2steg(-5, 5, 1), xt: [-2, 1, 2, 4], yt: [-5, -4, -3, -2, 1, 3, 4, 5] });
    V.forritad(T, function () {
      T.str('a)', padL, 60);
      A.rita();
      A.curve(f, -2, 4);
      /* −1 och 3 läses av: talen står innanför kurvan, som i figuren */
      T.str('-1', A.X(-1) + 5, A.oy + 0.83 * F, null, 0.45);
      T.str('3', A.X(3) - 14, A.oy + 0.83 * F, null, 0.45);
    });
    y = A.Y(-5) + 1.4 * F;
    tanke(y, [[['Nollställena är där grafen']], [['skär '], ['x', 1], ['-axeln.']]]);
    A.dot(-1, 0, BLUE);
    A.dot(3, 0, BLUE);
    T.stepEnd();
    y += 6.0 * F;
    k2rubrik(T, F, 'Grafen skär x-axeln på två ställen', padL, y);
    svar(T, 'Svar: x_1=-1 och x_2=3', padL, y);
    y = npBokstav(T, F, 'b)', y + 3.4 * F);
    tanke(y - 1.2 * F, [[['Mitt emellan −1 och 3 ligger 1.']], [['Det är 2 steg åt varje håll.']]]);
    k3streck(T, A, 1, 0, 1, 5);
    k3streck(T, A, 1, -0.7, 1, -5);
    T.stepEnd();
    y += 4.4 * F;
    k2rubrik(T, F, 'Mitt emellan nollställena', padL, y);
    svar(T, 'Svar: x=1', padL, y);
    y = npBokstav(T, F, 'c)', y + 3.4 * F);
    tanke(y - 1.2 * F, [[['Maximipunkten ligger på']], [['symmetrilinjen. Där är '], ['y', 1], [' = 4.']]]);
    A.dot(1, 4, BLUE);
    T.stepEnd();
    y += 4.4 * F;
    k2rubrik(T, F, 'Grafens högsta punkt', padL, y);
    svar(T, 'Svar: (1, 4)', padL, y);
    y = npBokstav(T, F, 'd)', y + 3.4 * F);
    tanke(y - 1.2 * F, [[['Det största värdet är']], [['maximipunktens '], ['y', 1], ['-värde. Alla andra']], [['värden är mindre.']]]);
    y += 4.4 * F;
    k2svarRader(T, ['Svar: Det största värdet är 4', 'och värdemängden är f(x)≤4.'], padL, y, F);
    y += 2.0 * F;
    return { acts: acts, contentW: 640, lastBase: y + 0.9 * F, padL: padL };
  });


  /* Symmetrilinjen ur nollställena: formeln, insättningen och talet, en rad
   * per steg. Returnerar y för sista raden. */
  function k3xs(T, F, y, talj, summa, xs, v) {
    var padL = T.padL, xx, s;
    v = v || 'x';
    s = v + '_1+' + v + '_2';
    y += 1.0 * F;
    xx = T.str(v + '_s=', padL, y);
    /* täljaren lyfts, så att indexen går fria från bråkstrecket */
    var w = T.fracW(s, '2'), ys = y - 0.34 * F;
    T.str(s, xx + (w - T.adv(s)) / 2, ys - 0.36 * F);
    T.acts.push({ kind: 'stroke', pts: V.humanize([[xx, ys], [xx + w, ys]]) });
    T.str('2', xx + (w - T.adv('2')) / 2, ys + 1.04 * F);
    T.stepEnd();
    y += 3.4 * F;
    xx = T.str(v + '_s=', padL, y);
    T.fracH(talj, '2', xx, y);
    T.stepEnd();
    y += 3.4 * F;
    xx = T.str(v + '_s=', padL, y);
    xx = T.fracH(summa, '2', xx, y);
    T.str('=' + xs, xx, y);
    T.stepEnd();
    return y;
  }

  /* ----- ma2a-3.2 Exempel 2: nollställen, symmetrilinje och extrempunkt
   * ur formeln f(x) = x² + 4x − 12. */
  window.HANDSKRIFT.registrera('ma2a-parabelalg', function (cfg, F) {
    var T = V.mathTools(F), acts = T.acts, padL = T.padL, y;
    var tanke = V.mkTanke(T);
    y = npBokstav(T, F, 'a)', 60);
    tanke(y - 1.2 * F, [[['Nollställena är där '], ['f', 1], ['('], ['x', 1], [') = 0.']]]);
    y += 4.4 * F;
    T.str('x^2+4x-12=0', padL, y);
    T.stepEnd();
    y = pqLos(T, F, y, { p: '4', q: '-12', m: '-2', inre: '4+12', v: '16', r: '4', x1: '2', x2: '-6',
      tanke2: [[['Hälften av 4 är 2, och 2² = 4.']], [['Minus (−12) blir plus 12.']]] }, tanke);
    y += 2.8 * F;
    svar(T, 'Svar: x_1=2 och x_2=-6', padL, y);
    y = npBokstav(T, F, 'b)', y + 3.4 * F);
    tanke(y - 1.2 * F, [[['Symmetrilinjen ligger mitt']], [['emellan nollställena.']]]);
    y = k3xs(T, F, y + 4.0 * F, '2+(-6)', '-4', '-2');
    y += 3.2 * F;
    svar(T, 'Svar: x=-2', padL, y);
    y = npBokstav(T, F, 'c)', y + 3.4 * F);
    tanke(y - 1.2 * F, [[['Extrempunkten ligger på']], [['symmetrilinjen, där '], ['x', 1], [' = −2.']]]);
    y += 4.6 * F;
    k2rubrik(T, F, 'Sätter in x=-2 i f(x)=x^2+4x-12', padL, y);
    T.str('f(-2)=(-2)^2+4·(-2)-12', padL, y);
    T.stepEnd();
    y += 2.6 * F;
    T.str('f(-2)=4-8-12=-16', padL, y);
    T.stepEnd();
    tanke(y, [[['Talet framför '], ['x', 1], ['² är positivt.']], [['Parabeln öppnar sig uppåt, så']], [['punkten är en minimipunkt.']]]);
    y += 4.4 * F;
    svar(T, 'Svar: Minimipunkten (-2, -16)', padL, y);
    return { acts: acts, contentW: 620, lastBase: y + 0.9 * F, padL: padL };
  });

  /* ----- ma2a-3.2 Exempel 3: största värdet för f(x) = −2x² − 4x + 6.
   * Ekvationen divideras med −2, men x_s sätts in i den ursprungliga
   * funktionen. Båda redovisningslägena. */
  window.HANDSKRIFT.registrera('ma2a-parabelstorst', function (cfg, F) {
    var T = V.mathTools(F), acts = T.acts, padL = T.padL, y = 250;
    var tanke = V.mkTanke(T), vagg = !!cfg.vagg, ekvOp = V.mkEkvOp(T, vagg);
    var ekv = '-2x^2-4x+6=0';
    tanke(30, [[['Talet framför '], ['x', 1], ['² är negativt. Då']], [['har parabeln en maximipunkt.']]], 0);
    k2rubrik(T, F, 'Söker nollställena', padL, y);
    T.str(ekv, padL, y);
    T.stepEnd();
    y = ekvOp(y, '/(-2)', padL + T.adv(ekv) + 0.9 * F, ekv);
    T.str('x^2+2x-3=0', padL, y);
    T.stepEnd();
    y = pqLos(T, F, y, { p: '2', q: '-3', m: '-1', inre: '1+3', v: '4', r: '2', x1: '1', x2: '-3',
      tanke1: [[['Alla termer bytte tecken när']], [['jag dividerade med −2.']]],
      tanke2: [[['Hälften av 2 är 1, och 1² = 1.']], [['Minus (−3) blir plus 3.']]] }, tanke);
    tanke(y, [[['Symmetrilinjen ligger mitt']], [['emellan nollställena.']]]);
    y = k3xs(T, F, y + 4.4 * F, '1+(-3)', '-2', '-1');
    tanke(y + 0.8 * F, [[['Nu använder jag den ursprungliga']], [['funktionen, inte den dividerade']], [['ekvationen.']]]);
    y += 6.4 * F;
    k2rubrik(T, F, 'Sätter in x=-1 i f(x)=-2x^2-4x+6', padL, y);
    T.str('f(-1)=-2·(-1)^2-4·(-1)+6', padL, y);
    T.stepEnd();
    y += 2.6 * F;
    T.str('f(-1)=-2+4+6=8', padL, y);
    T.stepEnd();
    y += 2.8 * F;
    svar(T, 'Svar: Det största värdet är 8.', padL, y);
    return { acts: acts, contentW: 640, lastBase: y + 0.9 * F, padL: padL, ekvval: 1 };
  });

  /* ----- ma2a-3.2 Exempel 4: f(x) = x² − 2x + 5 saknar nollställen.
   * Symmetrilinjen är talet före ± i pq-formeln. */
  window.HANDSKRIFT.registrera('ma2a-parabelutan', function (cfg, F) {
    var T = V.mathTools(F), acts = T.acts, padL = T.padL, y, xx;
    var tanke = V.mkTanke(T);
    y = npBokstav(T, F, 'a)', 60);
    tanke(y - 1.2 * F, [[['Jag försöker lösa '], ['f', 1], ['('], ['x', 1], [') = 0.']]]);
    y += 4.4 * F;
    T.str('x^2-2x+5=0', padL, y);
    T.stepEnd();
    y = pqSteg(T, F, y, { p: '-2', q: '5', m: '1', inre: '1-5', v: '-4',
      tanke2: [[['Hälften av −2 är −1.']], [['−(−1) = 1 och (−1)² = 1.']]] }, tanke);
    y += 2.8 * F;
    T.str('Talet under rottecknet är negativt', padL, y, null, 0.75);
    T.stepEnd();
    y += 2.2 * F;
    svar(T, 'Funktionen saknar nollställen.', padL, y);
    y = npBokstav(T, F, 'b)', y + 3.4 * F);
    tanke(y - 1.2 * F, [[['Symmetrilinjen är talet före ±']], [['i '], ['pq', 1], ['-formeln.']]]);
    y += 5.0 * F;
    xx = T.str('x_s=-', padL, y);
    pqBrak(T, F, 'p', xx, y);
    T.stepEnd();
    y += 3.4 * F;
    xx = T.str('x_s=-', padL, y);
    xx = T.fracH('-2', '2', xx, y);
    T.str('=1', xx, y);
    T.stepEnd();
    y += 4.2 * F;
    k2rubrik(T, F, 'Sätter in x=1 i f(x)=x^2-2x+5', padL, y);
    T.str('f(1)=1^2-2·1+5', padL, y);
    T.stepEnd();
    y += 2.6 * F;
    T.str('f(1)=1-2+5=4', padL, y);
    T.stepEnd();
    y += 2.8 * F;
    svar(T, 'Svar: Minimipunkten är (1, 4).', padL, y);
    y = npBokstav(T, F, 'c)', y + 3.4 * F);
    tanke(y - 1.2 * F, [[['Det minsta värdet är 4. Parabeln']], [['öppnar sig uppåt, så alla andra']], [['värden är större.']]]);
    y += 4.4 * F;
    svar(T, 'Svar: f(x)≥4', padL, y);
    return { acts: acts, contentW: 620, lastBase: y + 0.9 * F, padL: padL };
  });

  /* ----- ma2a-3.2 Exempel 5: tre punkter, symmetrin ger svaret. Pennan
   * prickar in punkterna. Kurvan f(x) = −0,5(x + 1)(x − 4) i d) är den
   * enda andragradsfunktion som går genom alla tre. */
  window.HANDSKRIFT.registrera('ma2a-trepunkt', function (cfg, F) {
    var T = V.mathTools(F), acts = T.acts, padL = T.padL, y;
    var tanke = V.mkTanke(T);
    tanke(20, [[['Jag prickar in punkterna']], [['i ett koordinatsystem.']]], 0);
    var A = k2axlar(T, F, { ox: 162, oy: 405, u: 54, xmin: -2, xmax: 5, ymin: -1, ymax: 4,
      xs: k2steg(-2, 5, 1), ys: k2steg(-1, 4, 1), xt: [-2, -1, 1, 2, 3, 4, 5], yt: [-1, 1, 2, 3, 4] });
    A.rita();
    T.stepEnd();
    A.dot(-1, 0, BLUE); A.tag(-1, 0, '(-1, 0)', -76, -14, BLUE);
    A.dot(0, 2, BLUE); A.tag(0, 2, '(0, 2)', 14, 24, BLUE);
    A.dot(4, 0, BLUE); A.tag(4, 0, '(4, 0)', 8, -14, BLUE);
    T.stepEnd();
    y = npBokstav(T, F, 'a)', A.oy + 1.5 * 54 + 1.6 * F);
    tanke(y - 1.2 * F, [[['Grafen skär '], ['y', 1], ['-axeln där '], ['y', 1], [' = '], ['c', 1], ['.']]]);
    y += 4.4 * F;
    k2rubrik(T, F, 'Punkten (0, 2) ligger på y-axeln', padL, y);
    svar(T, 'Svar: c=2', padL, y);
    y = npBokstav(T, F, 'b)', y + 3.4 * F);
    tanke(y - 1.2 * F, [[['(−1, 0) och (4, 0) är nollställen.']], [['Symmetrilinjen ligger mitt emellan.']]]);
    y = k3xs(T, F, y + 4.0 * F, '-1+4', '3', '1,5');
    k3streck(T, A, 1.5, -1, 1.5, 4);
    T.stepEnd();
    y += 3.2 * F;
    svar(T, 'Svar: x=1,5', padL, y);
    y = npBokstav(T, F, 'c)', y + 3.4 * F);
    tanke(y - 1.2 * F, [[['Från (0, 2) är det 1,5 steg till']], [['symmetrilinjen. Jag går lika långt']], [['på andra sidan.']]]);
    k3streck(T, A, 0, 2, 3, 2);
    A.dot(3, 2, BLUE);
    T.stepEnd();
    y += 4.4 * F;
    k2rubrik(T, F, 'Lika långt på andra sidan', padL, y);
    T.str('1,5+1,5=3', padL, y);
    T.stepEnd();
    y += 2.6 * F;
    svar(T, 'Svar: (3, 2)', padL, y);
    y = npBokstav(T, F, 'd)', y + 3.4 * F);
    tanke(y - 1.2 * F, [[['Grafen går upp till (0, 2) och']], [['(3, 2) och sedan ned igen.']]]);
    A.curve(function (x) { return -0.5 * (x + 1) * (x - 4); }, -1.3, 4.3);
    T.stepEnd();
    y += 4.4 * F;
    k2svarRader(T, ['Svar: Talet a är negativt, eftersom', 'parabeln öppnar sig nedåt.'], padL, y, F);
    y += 2.0 * F;
    return { acts: acts, contentW: 640, lastBase: y + 0.9 * F, padL: padL };
  });

  /* ----- ma2a-3.3 Exempel 1: största arean mot en vägg (13
   * programvarianter, tabellen MAXHAGE). Båda redovisningslägena. */
  window.HANDSKRIFT.registrera('ma2a-maxhage', function (cfg, F) {
    var d = variant(MAXHAGE, cfg);
    var T = V.mathTools(F), acts = T.acts, padL = T.padL, y, xx;
    var tanke = V.mkTanke(T), vagg = !!cfg.vagg, np = npKolumner(T, F, vagg);
    np.x2 = padL + 250; /* x=0 kräver ingen räkning, så kolumn 1 är smal */
    var e2 = d.L + '-2x=0', lt = d.L + '-2x';
    /* uppgiftens figur: väggen överst, två sidor x */
    var w0 = padL + 30, w1 = padL + 330, wy = 130, r0 = padL + 90, r1 = padL + 270, ry = 230, i;
    V.forritad(T, function () {
      k3linje(T, [w0, wy], [w1, wy]);
      for (i = w0 + 6; i < w1; i += 16) k3linje(T, [i, wy - 1], [i + 10, wy - 11]);
      T.str(d.kort, (w0 + w1) / 2 - T.adv(d.kort, 0.6) / 2, wy - 24, null, 0.6);
      k3linje(T, [r0, wy], [r0, ry]);
      k3linje(T, [r0, ry], [r1, ry]);
      k3linje(T, [r1, ry], [r1, wy]);
      T.str('x', r0 - 12 - T.adv('x', 0.8), (wy + ry) / 2 + 8, null, 0.8);
      T.str('x', r1 + 12, (wy + ry) / 2 + 8, null, 0.8);
    });
    T.str('a)', padL, 60);
    T.stepEnd();
    y = ry + 1.0 * F;
    T.str(lt, (r0 + r1) / 2 - T.adv(lt, 0.8) / 2, y, BLUE, 0.8);
    T.stepEnd();
    tanke(y, [[['Två sidor är '], ['x', 1], [' m. Den tredje']], [['får resten av ' + d.rest + '.']]]);
    y += 7.4 * F;
    k2rubrik(T, F, 'Arean är längden gånger bredden', padL, y);
    svar(T, 'Svar: A(x)=x(' + lt + ')', padL, y);
    y = npBokstav(T, F, 'b)', y + 3.0 * F) + 1.7 * F;
    k2rubrik(T, F, 'Bestämmer nollställena', padL, y);
    T.str('x(' + lt + ')=0', padL, y);
    T.stepEnd();
    y += 2.6 * F;
    npEller(np, 'x=0', e2, y);
    y = npOp(np, 2, y, '+2x', e2);
    T.str(d.L + '=2x', np.x2, y);
    T.stepEnd();
    y = npOp(np, 2, y, '/2', d.L + '=2x');
    npLos(np, 'x_1=0', 'x_2=' + d.h, y);
    tanke(y, [[['Symmetrilinjen ligger mitt']], [['emellan 0 och ' + d.h + '.']]]);
    y = k3xs(T, F, y + 2.0 * F, '0+' + d.h, d.h, d.q);
    tanke(y + 0.6 * F, [[['Inne i '], ['A', 1], ['('], ['x', 1], [') finns −2'], ['x', 1], ['². Minus']], [['betyder att parabeln har en']], [['maximipunkt.']]]);
    y += 4.4 * F;
    k2rubrik(T, F, 'Sätter in x=' + d.q + ' i A(x)=x(' + lt + ')', padL, y);
    T.str('A(' + d.q + ')=' + d.q + '·(' + d.L + '-2·' + d.q + ')', padL, y);
    T.stepEnd();
    y += 2.4 * F;
    T.str('=' + d.q + '·' + d.h + '=' + d.A, padL, y);
    T.stepEnd();
    tanke(y, [[['Kontroll: '], ['x', 1], [' = ' + d.m0 + ' och '], ['x', 1], [' = ' + d.m1 + ' ger']], [['arean ' + d.a0 + '. Det är mindre.']]]);
    y += 2.8 * F;
    y = k2svarRader(T, ['Svar: Högst ' + d.A + ' m^2. Då är', 'sidorna ' + d.q + ' m och ' + d.h + ' m.'], padL, y, F);
    return { acts: acts, contentW: 660, lastBase: y + 0.9 * F, padL: padL, ekvval: 1 };
  });

  /* ----- ma2a-3.3 Exempel 2: ett minsta värde, två punkter på samma höjd
   * i stället för nollställen. Båda lägena. */
  /* ----- ma2a-3.3 Exempel 2: ett minsta värde, två punkter på samma höjd
   * i stället för nollställen. Båda lägena. */
  /* ----- ma2a-3.3 Exempel 2: ett minsta värde, två punkter på samma höjd
   * i stället för nollställen. Båda lägena. */
  /* ----- ma2a-3.3 Exempel 2: ett minsta värde, två punkter på samma höjd
   * i stället för nollställen. Båda lägena. */
  /* ----- ma2a-3.3 Exempel 2: ett minsta värde, två punkter på samma höjd
   * i stället för nollställen. Båda lägena. */
  /* ----- ma2a-3.3 Exempel 2: ett minsta värde, två punkter på samma höjd
   * i stället för nollställen. Båda lägena. */
  /* ----- ma2a-3.3 Exempel 2: ett minsta värde, två punkter på samma höjd
   * i stället för nollställen. Båda lägena. */
  window.HANDSKRIFT.registrera('ma2a-mintemp', function (cfg, F) {
    var T = V.mathTools(F), acts = T.acts, padL = T.padL, y, xx;
    var tanke = V.mkTanke(T), vagg = !!cfg.vagg, ekvOp = V.mkEkvOp(T, vagg), np = npKolumner(T, F, vagg);
    var e1 = '0,5t^2-4t+10=10', e2 = '0,5t-4=0';
    np.x2 = padL + 250;
    T.str('a)', padL, 60);
    T.stepEnd();
    tanke(60, [[['Vid midnatt är '], ['t', 1], [' = 0.']]]);
    y = 260;
    k2rubrik(T, F, 'Vid midnatt', padL, y);
    T.str('T(0)=0,5·0^2-4·0+10=10', padL, y);
    T.stepEnd();
    y += 3.6 * F;
    k2rubrik(T, F, 'När är temperaturen 10 grader igen?', padL, y);
    T.str(e1, padL, y);
    T.stepEnd();
    y = ekvOp(y, '-10', padL + T.adv(e1) + 0.9 * F, e1);
    T.str('0,5t^2-4t=0', padL, y);
    T.stepEnd();
    tanke(y, [[['Båda termerna innehåller '], ['t', 1], [',']], [['så jag bryter ut '], ['t', 1], ['.']]]);
    y += 2.4 * F;
    T.str('t(0,5t-4)=0', padL, y);
    T.stepEnd();
    y += 2.6 * F;
    npEller(np, 't=0', e2, y);
    y = npOp(np, 2, y, '+4', e2);
    T.str('0,5t=4', np.x2, y);
    T.stepEnd();
    y = npOp(np, 2, y, '/0,5', '0,5t=4');
    npLos(np, 't_1=0', 't_2=8', y);
    y += 2.6 * F;
    y = k2svarRader(T, ['Svar: 10 °C vid midnatt och', 'igen klockan 8'], padL, y, F);
    y = npBokstav(T, F, 'b)', y + 3.0 * F);
    tanke(y - 1.6 * F, [[['Klockan 0 och klockan 8 är det']], [['lika varmt. Symmetrilinjen']], [['ligger mitt emellan.']]]);
    y = k3xs(T, F, y + 4.4 * F, '0+8', '8', '4', 't');
    tanke(y + 0.6 * F, [[['0,5 framför '], ['t', 1], ['² är positivt. Då har']], [['parabeln en minimipunkt.']]]);
    y += 4.4 * F;
    k2rubrik(T, F, 'Sätter in t=4 i T(t)=0,5t^2-4t+10', padL, y);
    T.str('T(4)=0,5·4^2-4·4+10', padL, y);
    T.stepEnd();
    y += 2.4 * F;
    T.str('=8-16+10=2', padL, y);
    T.stepEnd();
    y += 2.8 * F;
    svar(T, 'Svar: Klockan 4, då är det 2 °C', padL, y);
    return { acts: acts, contentW: 660, lastBase: y + 0.9 * F, padL: padL, ekvval: 1 };
  });

  /* ----- ma2a-3.3 Exempel 2: priset som ger störst intäkt. Båda lägena. */
  window.HANDSKRIFT.registrera('ma2a-maxintakt', function (cfg, F) {
    var T = V.mathTools(F), acts = T.acts, padL = T.padL, y, xx;
    var tanke = V.mkTanke(T), vagg = !!cfg.vagg, ekvOp = V.mkEkvOp(T, vagg), np = npKolumner(T, F, vagg);
    T.str('a)', padL, 60);
    T.stepEnd();
    tanke(60, [[['Intäkten är priset gånger']], [['antalet. Båda ändras när']], [['priset höjs.']]]);
    y = 290;
    T.str('Priset: 20+x', padL, y);
    T.stepEnd();
    y += 2.2 * F;
    T.str('Antalet: 200-5x', padL, y);
    T.stepEnd();
    y += 2.8 * F;
    svar(T, 'Svar: I(x)=(20+x)(200-5x)', padL, y);
    y = npBokstav(T, F, 'b)', y + 3.0 * F) + 1.7 * F;
    k2rubrik(T, F, 'Bestämmer nollställena', padL, y);
    T.str('(20+x)(200-5x)=0', padL, y);
    T.stepEnd();
    y += 2.6 * F;
    npEller(np, '20+x=0', '200-5x=0', y);
    y += 3.6 * F;
    k2rubrik(T, F, 'Löser den första ekvationen', padL, y);
    T.str('20+x=0', padL, y);
    T.stepEnd();
    y = ekvOp(y, '-20', padL + T.adv('20+x=0') + 0.9 * F, '20+x=0');
    T.str('x_1=-20', padL, y);
    T.stepEnd();
    y += 3.6 * F;
    k2rubrik(T, F, 'Löser den andra ekvationen', padL, y);
    T.str('200-5x=0', padL, y);
    T.stepEnd();
    y = ekvOp(y, '+5x', padL + T.adv('200-5x=0') + 0.9 * F, '200-5x=0');
    T.str('200=5x', padL, y);
    T.stepEnd();
    y = ekvOp(y, '/5', padL + T.adv('200-5x=0') + 0.9 * F, '200=5x');
    T.str('40=x_2', padL, y);
    T.stepEnd();
    tanke(y, [[['−20 är inget rimligt pris, men']], [['jag behöver det för att hitta']], [['symmetrilinjen.']]]);
    y = k3xs(T, F, y + 2.0 * F, '-20+40', '20', '10');
    tanke(y + 0.6 * F, [[['x', 1], [' · (−5'], ['x', 1], [') = −5'], ['x', 1], ['². Minus']], [['betyder att parabeln har en']], [['maximipunkt.']]]);
    y += 4.4 * F;
    k2rubrik(T, F, 'Sätter in x=10 i I(x)=(20+x)(200-5x)', padL, y);
    T.str('I(10)=(20+10)(200-5·10)', padL, y);
    T.stepEnd();
    y += 2.4 * F;
    T.str('=30·150=4 500', padL, y);
    T.stepEnd();
    y += 2.4 * F;
    T.str('Priset: 20+10=30', padL, y);
    T.stepEnd();
    tanke(y, [[['Kontroll: 29 · 155 = 4 495 och']], [['31 · 145 = 4 495. Mindre.']]]);
    y += 2.8 * F;
    y = k2svarRader(T, ['Svar: Priset 30 kr ger störst', 'intäkt, 4 500 kr per dag.'], padL, y, F);
    return { acts: acts, contentW: 660, lastBase: y + 0.9 * F, padL: padL, ekvval: 1 };
  });

  /* ----- ma2a-3.3 Exempel 3: portalen, en parabel ur bredd och höjd.
   * Pennan lägger in koordinatsystemet med origo vid vänstra foten och
   * ritar bågen y = −0,2x(x − 10). Båda lägena. */
  window.HANDSKRIFT.registrera('ma2a-portal', function (cfg, F) {
    var T = V.mathTools(F), acts = T.acts, padL = T.padL, y;
    var tanke = V.mkTanke(T), vagg = !!cfg.vagg, ekvOp = V.mkEkvOp(T, vagg);
    var g = function (x) { return -0.2 * x * (x - 10); };
    T.str('a)', padL, 60);
    T.stepEnd();
    var A = k2axlar(T, F, { ox: 81, oy: 432, u: 27, xmin: 0, xmax: 11, ymin: 0, ymax: 6, xsc: 1, ysc: 1,
      xs: k2steg(1, 11, 1), ys: k2steg(1, 6, 1), xt: [2, 4, 6, 8, 10], yt: [1, 2, 3, 4, 5, 6], xu: 'm', yu: 'm' });
    A.rita();
    A.curve(g, 0, 10);
    A.dot(5, 5, BLUE);
    T.stepEnd();
    y = A.oy + 1.2 * F;
    tanke(y, [[['Origo ligger i vänstra foten.']], [['Nollställena är 0 och 10.']]]);
    y += 6.6 * F;
    k2rubrik(T, F, 'Nollställena 0 och 10 ger', padL, y);
    T.str('y=k·x(x-10)', padL, y);
    T.stepEnd();
    tanke(y, [[['Mitt på är '], ['x', 1], [' = 5 och']], [['höjden 5 m.']]]);
    y += 3.6 * F;
    k2rubrik(T, F, 'Sätter in x=5 och y=5', padL, y);
    T.str('5=k·5·(5-10)', padL, y);
    T.stepEnd();
    y += 2.4 * F;
    T.str('5=-25k', padL, y);
    T.stepEnd();
    y = ekvOp(y, '/(-25)', padL + T.adv('5=-25k') + 0.9 * F, '5=-25k');
    T.str('-0,2=k', padL, y);
    T.stepEnd();
    y += 2.8 * F;
    svar(T, 'Svar: y=-0,2x(x-10)', padL, y);
    y = npBokstav(T, F, 'b)', y + 3.0 * F) + 1.7 * F;
    k2rubrik(T, F, 'Sätter in x=2 i y=-0,2x(x-10)', padL, y);
    T.str('y=-0,2·2·(2-10)', padL, y);
    T.stepEnd();
    y += 2.4 * F;
    T.str('=-0,4·(-8)=3,2', padL, y);
    T.stepEnd();
    y += 2.8 * F;
    svar(T, 'Svar: 3,2 m', padL, y);
    y = npBokstav(T, F, 'c)', y + 3.0 * F);
    tanke(y - 1.9 * F, [[['Portalen är symmetrisk. Höjden']], [['är 3,2 m också 2 m från den']], [['högra kanten.']]]);
    y += 5.2 * F;
    k2rubrik(T, F, 'Lika högt vid x=2 och x=10-2=8', padL, y);
    T.str('8-2=6', padL, y);
    T.stepEnd();
    y += 2.8 * F;
    svar(T, 'Svar: 6 m', padL, y);
    return { acts: acts, contentW: 640, lastBase: y + 0.9 * F, padL: padL, ekvval: 1 };
  });

  /* ================= ma2a-3.4: digitala verktyg ================= */

  /* Det som matas in i GeoGebra: en rad per inmatning, i ett klicksteg.
   * Returnerar y för sista raden. */
  function ggbIn(T, F, x, y, rader) {
    k2rubrik(T, F, 'Skriver in i GeoGebra', x, y);
    rader.forEach(function (r, i) {
      if (i) { y += 2.2 * F; T.pause(240); }
      T.str(r, x, y);
    });
    T.stepEnd();
    return y;
  }
  /* Det GeoGebra svarar med. */
  function ggbUt(T, F, x, y, vad, rader) {
    y += 3.8 * F;
    k2rubrik(T, F, 'GeoGebra ger ' + vad, x, y);
    rader.forEach(function (r, i) { if (i) y += 2.2 * F; T.str(r, x, y); });
    T.stepEnd();
    return y;
  }

  /* ----- ma2a-3.4 Exempel 1: andragradsekvation med Rot och Skärning. */
  window.HANDSKRIFT.registrera('ma2a-ggbnollst', function (cfg, F) {
    var T = V.mathTools(F), acts = T.acts, padL = T.padL, y = 60;
    var tanke = V.mkTanke(T);
    T.str('a)', padL, y);
    T.stepEnd();
    tanke(y, [[['Jag kallar vänsterledet för '], ['f', 1], ['('], ['x', 1], [').']], [['Lösningarna är nollställena.']]]);
    y += 7.0 * F;
    y = ggbIn(T, F, padL, y, ['f(x)=0.5x^2-3x+1.2', 'Rot(f)']);
    y = ggbUt(T, F, padL, y, 'punkterna', ['(0,43; 0) och (5,57; 0)']);
    tanke(y, [[['Lösningarna är punkternas']], [['x', 1], ['-värden.']]]);
    y += 5.6 * F;
    svar(T, 'Svar: x_1≈0,43 och x_2≈5,57', padL, y);
    y += 3.0 * F;
    T.str('b)', padL, y);
    T.stepEnd();
    tanke(y, [[['Högerledet 4 får bli en egen']], [['funktion, '], ['g', 1], ['.']]]);
    y += 7.0 * F;
    y = ggbIn(T, F, padL, y, ['g(x)=4', 'Skärning(f, g)']);
    y = ggbUt(T, F, padL, y, 'punkterna', ['(-0,82; 4) och (6,82; 4)']);
    y += 2.8 * F;
    svar(T, 'Svar: x_1≈-0,82 och x_2≈6,82', padL, y);
    return { acts: acts, contentW: 640, lastBase: y + 0.9 * F, padL: padL };
  });

  /* ----- ma2a-3.4 Exempel 2: vinsten och priset (13 varianter). */
  window.HANDSKRIFT.registrera('ma2a-ggbvinst', function (cfg, F) {
    var d = variant(GGBVINST, cfg);
    var T = V.mathTools(F), acts = T.acts, padL = T.padL, y = 60, i, pts = [], s;
    var tanke = V.mkTanke(T);
    T.str('a)', padL, y);
    T.stepEnd();
    tanke(y, [[['Det är minus framför '], ['x', 1], ['². Då har']], [['parabeln en maximipunkt.']]]);
    y += 7.0 * F;
    y = ggbIn(T, F, padL, y, ['V(x)=' + d.V, 'Extrempunkt(V)']);
    y = ggbUt(T, F, padL, y, 'punkten', ['(' + d.p + '; ' + d.M + ')']);
    y += 2.8 * F;
    y = k2svarRader(T, ['Svar: Priset ' + d.p + ' kr ger störst vinst,', d.M + ' kr ' + d.per + '.'], padL, y, F);
    y += 3.0 * F;
    T.str('b)', padL, y);
    T.stepEnd();
    tanke(y, [[['I nollställena är vinsten 0 kr.']]]);
    y += 6.2 * F;
    y = ggbIn(T, F, padL, y, ['Rot(V)']);
    y = ggbUt(T, F, padL, y, 'punkterna', ['(' + d.x1 + '; 0) och (' + d.x2 + '; 0)']);
    /* skiss: parabeln ligger ovanför x-axeln mellan nollställena */
    var x0 = padL + 30, a0 = x0 + 90, a1 = x0 + 330, yA = y + 6.0 * F, topp = 105;
    k3linje(T, [x0, yA], [x0 + 460, yA]);
    k3linje(T, [x0 + 460, yA], [x0 + 449, yA - 6]);
    k3linje(T, [x0 + 460, yA], [x0 + 449, yA + 6]);
    for (i = 0; i <= 60; i++) { s = -1.24 + 2.48 * i / 60; pts.push([(a0 + a1) / 2 + s * (a1 - a0) / 2, yA - topp * (1 - s * s)]); }
    acts.push({ kind: 'stroke', pts: pts, color: BLUE });
    T.str('x', x0 + 468, yA - 8, null, 0.7);
    T.str(d.x1, a0 - T.adv(d.x1, 0.55) - 14, yA - 10, null, 0.55);
    T.str(d.x2, a1 + 14, yA - 10, null, 0.55);
    T.str('vinst', (a0 + a1) / 2 - T.adv('vinst', 0.7) / 2, yA - 34, BLUE, 0.7);
    T.stepEnd();
    y = yA + 2.0 * F;
    tanke(y, [[['Mellan nollställena är det']], [['vinst. Priset ska vara']], [['ett helt tal där.']]]);
    y += 8.2 * F;
    k2rubrik(T, F, 'Kontrollerar i GeoGebra', padL, y);
    T.str('V(' + d.m + ')=' + d.vm, padL, y);
    T.stepEnd();
    y += 2.3 * F;
    T.str('V(' + d.l + ')=' + d.vl, padL, y);
    T.stepEnd();
    y += 2.8 * F;
    svar(T, 'Svar: Lägst ' + d.l + ' kr, högst ' + d.h + ' kr', padL, y);
    return { acts: acts, contentW: 640, lastBase: y + 0.9 * F, padL: padL };
  });

  /* ----- ma2a-3.4 Exempel 3: kulstötning med tre kommandon. */
  window.HANDSKRIFT.registrera('ma2a-ggbkula', function (cfg, F) {
    var T = V.mathTools(F), acts = T.acts, padL = T.padL, y = 60;
    var tanke = V.mkTanke(T);
    T.str('a)', padL, y);
    T.stepEnd();
    tanke(y, [[['Kulan är högst i']], [['maximipunkten.']]]);
    y += 7.0 * F;
    y = ggbIn(T, F, padL, y, ['h(x)=-0.06x^2+0.8x+2', 'Extrempunkt(h)']);
    y = ggbUt(T, F, padL, y, 'punkten', ['(6,67; 4,67)']);
    y += 2.8 * F;
    svar(T, 'Svar: 4,7 m', padL, y);
    y += 3.0 * F;
    T.str('b)', padL, y);
    T.stepEnd();
    tanke(y, [[['Kulan landar där höjden är 0.']]]);
    y += 6.2 * F;
    y = ggbIn(T, F, padL, y, ['Rot(h)']);
    y = ggbUt(T, F, padL, y, 'punkterna', ['(-2,15; 0) och (15,49; 0)']);
    tanke(y, [[['Kulan flyger framåt. Avståndet']], [['kan inte vara negativt.']]]);
    y += 5.6 * F;
    svar(T, 'Svar: 15,5 m', padL, y);
    y += 3.0 * F;
    T.str('c)', padL, y);
    T.stepEnd();
    tanke(y, [[['Höjden ska vara 4 m.']]]);
    y += 6.2 * F;
    y = ggbIn(T, F, padL, y, ['g(x)=4', 'Skärning(h, g)']);
    y = ggbUt(T, F, padL, y, 'punkterna', ['(3,33; 4) och (10; 4)']);
    y += 2.8 * F;
    svar(T, 'Svar: 3,3 m och 10,0 m', padL, y);
    return { acts: acts, contentW: 640, lastBase: y + 0.9 * F, padL: padL };
  });

  /* ----- ma2a-3.4 Exempel 4: hopp i skidbacken, skillnaden mellan två
   * funktioner. */
  /* ----- ma2a-3.4 Exempel 4: hopp i skidbacken, skillnaden mellan två
   * funktioner. */
  /* ----- ma2a-3.4 Exempel 4: hopp i skidbacken, skillnaden mellan två
   * funktioner. */
  /* ----- ma2a-3.4 Exempel 4: hopp i skidbacken, skillnaden mellan två
   * funktioner. */
  window.HANDSKRIFT.registrera('ma2a-ggbhopp', function (cfg, F) {
    var T = V.mathTools(F), acts = T.acts, padL = T.padL, y = 60;
    var tanke = V.mkTanke(T);
    T.str('a)', padL, y);
    T.stepEnd();
    tanke(y, [[['Åkaren landar där de två']], [['graferna möts.']]]);
    y += 7.0 * F;
    y = ggbIn(T, F, padL, y, ['h(x)=-0.035x^2+0.2x+20', 'g(x)=-0.5x+18', 'Skärning(h, g)']);
    y = ggbUt(T, F, padL, y, 'punkterna', ['(-2,54; 19,27) och (22,54; 6,73)']);
    tanke(y, [[['Åkaren hoppar framåt, så']], [['avståndet är positivt.']]]);
    y += 5.6 * F;
    svar(T, 'Svar: 22,5 m', padL, y);
    y += 3.0 * F;
    T.str('b)', padL, y);
    T.stepEnd();
    tanke(y, [[['Höjden över backen är åkarens']], [['höjd minus backens höjd.']]]);
    y += 7.0 * F;
    y = ggbIn(T, F, padL, y, ['d(x)=h(x)-g(x)', 'Extrempunkt(d)']);
    y = ggbUt(T, F, padL, y, 'punkten', ['(10; 5,5)']);
    y += 3.8 * F;
    k2rubrik(T, F, 'Kontrollerar vid x=10', padL, y);
    T.str('h(10)-g(10)=18,5-13=5,5', padL, y);
    T.stepEnd();
    y += 2.8 * F;
    svar(T, 'Svar: 5,5 m', padL, y);
    return { acts: acts, contentW: 640, lastBase: y + 0.9 * F, padL: padL };
  });

  /* ================= ma2a-4.1: potenslagarna ================= */

  /* Deluppgift där en lag används: bokstaven, uttrycket, tanken, raden med
   * lagen (regelnoten ovanför) och svaret. d.brak = [täljare, nämnare] i
   * stället för d.uttryck. Returnerar svarsradens y. */
  function k4Lag(T, F, tanke, d, y) {
    var padL = T.padL, dyn = d.brak ? 1.05 : undefined;
    y = npBokstav(T, F, d.bokstav + ')', y);
    if (d.brak) { y += 0.9 * F; T.fracH(d.brak[0], d.brak[1], padL, y); }
    else T.str(d.uttryck, padL, y);
    T.stepEnd();
    tanke(y, d.tanke, dyn);
    y += (d.brak ? 3.9 : 3.0) * F;
    medRegel(T, F, d.regel, d.rad, padL, y);
    (d.fler || []).forEach(function (r) {
      y += 2.2 * F;
      T.str(r, padL, y);
      T.stepEnd();
    });
    y += 2.4 * F;
    svar(T, 'Svar: ' + d.svar, padL, y);
    return y;
  }
  var LAG_MULT = 'a^x·a^y=a^(^x^+^y^)', LAG_DIV = 'a^x/a^y=a^(^x^-^y^)';
  var LAG_POT = '(a^x)^y=a^(^x^·^y^)', LAG_PROD = '(a·b)^x=a^x·b^x';

  /* ----- ma2a-4.1 Exempel 1: en lag per deluppgift. */
  window.HANDSKRIFT.registrera('ma2a-potlagar', function (cfg, F) {
    var T = V.mathTools(F), y = 60, tanke = V.mkTanke(T);
    [
      { bokstav: 'a', uttryck: 'x^3·x^5', regel: LAG_MULT, rad: '=x^(^3^+^5^)=x^8', svar: 'x^8',
        tanke: [[['Samma bas och multiplikation:']], [['3 + 5 faktorer '], ['x', 1], ['.']]] },
      { bokstav: 'b', brak: ['a^9', 'a^4'], regel: LAG_DIV, rad: '=a^(^9^-^4^)=a^5', svar: 'a^5',
        tanke: [[['Samma bas och division:']], [['4 av de 9 faktorerna tas ut.']]] },
      { bokstav: 'c', uttryck: '(b^2)^4', regel: LAG_POT, rad: '=b^(^2^·^4^)=b^8', svar: 'b^8',
        tanke: [[['Fyra grupper med']], [['två faktorer i varje.']]] },
      { bokstav: 'd', uttryck: '(2x)^3', regel: LAG_PROD, rad: '=2^3·x^3=8x^3', svar: '8x^3',
        tanke: [[['Både 2 och '], ['x', 1], [' ska']], [['upphöjas till 3.']]] }
    ].forEach(function (d, i) { y = k4Lag(T, F, tanke, d, i ? y + 3.4 * F : y); });
    return { acts: T.acts, contentW: 620, lastBase: y + 0.9 * F, padL: T.padL };
  });

  /* ----- ma2a-4.1 Exempel 2: räkna i huvudet. */
  window.HANDSKRIFT.registrera('ma2a-potrakna', function (cfg, F) {
    var T = V.mathTools(F), y = 60, tanke = V.mkTanke(T);
    [
      { bokstav: 'a', brak: ['2^1^0', '2^7'], regel: LAG_DIV, rad: '=2^(^1^0^-^7^)', fler: ['=2^3=8'], svar: '8',
        tanke: [[['Samma bas: jag tar']], [['exponenterna först.']]] },
      { bokstav: 'b', uttryck: '5^3·2^3', regel: 'a^x·b^x=(a·b)^x', rad: '=(5·2)^3', fler: ['=10^3=1 000'], svar: '1 000',
        tanke: [[['Olika baser men samma exponent:']], [['jag multiplicerar baserna först.']]] }
    ].forEach(function (d, i) { y = k4Lag(T, F, tanke, d, i ? y + 3.4 * F : y); });
    return { acts: T.acts, contentW: 620, lastBase: y + 0.9 * F, padL: T.padL };
  });

  /* ----- ma2a-4.1 Exempel 3: flera lagar, en per rad. */
  window.HANDSKRIFT.registrera('ma2a-potforenkla', function (cfg, F) {
    var T = V.mathTools(F), acts = T.acts, padL = T.padL, y = 90, xx, n;
    var tanke = V.mkTanke(T);
    T.fracH('(3x^2)^3·x', '9x^4', padL, y);
    T.stepEnd();
    tanke(y, [[['Jag börjar med parentesen. Både']], [['3 och '], ['x', 1], ['² ska upphöjas till 3.']]], 1.05);
    y += 4.8 * F;
    xx = T.str('=', padL, y);
    n = regelNot(T, F, LAG_PROD, xx, y - 2.3 * F);
    T.fracH('3^3·(x^2)^3·x', '9x^4', xx, y);
    regelGom(T, n);
    T.stepEnd();
    tanke(y, [[['3³ = 3 · 3 · 3 = 27']]], 1.05);
    y += 4.8 * F;
    xx = T.str('=', padL, y);
    n = regelNot(T, F, LAG_POT, xx, y - 2.3 * F);
    T.fracH('27x^6·x', '9x^4', xx, y);
    regelGom(T, n);
    T.stepEnd();
    tanke(y, [[['Ett ensamt '], ['x', 1], [' är '], ['x', 1], ['¹.']]], 1.05);
    y += 4.8 * F;
    xx = T.str('=', padL, y);
    n = regelNot(T, F, LAG_MULT, xx, y - 2.3 * F);
    T.fracH('27x^7', '9x^4', xx, y);
    regelGom(T, n);
    T.stepEnd();
    tanke(y, [[['Talen för sig: 27/9 = 3.']], [['Potenserna för sig.']]], 1.05);
    y += 4.0 * F;
    medRegel(T, F, LAG_DIV, '=3x^(^7^-^4^)=3x^3', padL, y);
    y += 2.4 * F;
    svar(T, 'Svar: 3x^3', padL, y);
    return { acts: acts, contentW: 620, lastBase: y + 0.9 * F, padL: padL };
  });

  /* ----- ma2a-4.1 Exempel 4: samma bas i båda leden, så exponenterna är
   * lika. Exponenterna ringas in innan de sätts lika. Båda
   * redovisningslägena. */
  window.HANDSKRIFT.registrera('ma2a-potsammabas', function (cfg, F) {
    var T = V.mathTools(F), acts = T.acts, padL = T.padL, y;
    var tanke = V.mkTanke(T), vagg = !!cfg.vagg, ekvOp = V.mkEkvOp(T, vagg);
    var xw = padL + T.adv('x+4=10') + 1.8 * F;
    /* potensen bas^vl = bas^hl; returnerar exponenternas ringar */
    function lika(bas, vl, hl, regel, y) {
      var n = regelNot(T, F, regel, padL, y - 1.45 * F);
      var x0 = T.str(bas, padL, y), x1 = T.str(vl, x0, y);
      var x2 = T.str('=' + bas, x1, y), x3 = T.str(hl, x2, y);
      regelGom(T, n);
      T.stepEnd();
      return function () {
        var r = [T.ring(x0, x1, y - 0.42 * F), T.ring(x2, x3, y - 0.42 * F)];
        T.stepEnd();
        r.forEach(function (o) { T.fade(o); });
      };
    }
    y = npBokstav(T, F, 'a)', 120);
    T.str('3^x·3^4=3^1^0', padL, y);
    T.stepEnd();
    tanke(y, [[['Jag skriver vänsterledet']], [['som en enda potens.']]]);
    y += 3.0 * F;
    var ringa = lika('3', '^(^x^+^4^)', '^1^0', LAG_MULT, y);
    tanke(y, [[['Samma bas i båda led.']], [['Då är exponenterna lika.']]]);
    ringa();
    y += 2.4 * F;
    T.str('x+4=10', padL, y);
    T.stepEnd();
    y = ekvOp(y, '-4', xw, 'x+4=10');
    T.str('x=6', padL, y);
    T.stepEnd();
    tanke(y, [[['Kontroll: 6 + 4 = 10. Stämmer.']]]);
    y += 2.4 * F;
    svar(T, 'Svar: x=6', padL, y);

    y = npBokstav(T, F, 'b)', y + 3.4 * F);
    T.str('4^x=2^1^0', padL, y);
    T.stepEnd();
    tanke(y, [[['Olika baser, men 4 = 2².']]]);
    y += 2.4 * F;
    T.str('(2^2)^x=2^1^0', padL, y);
    T.stepEnd();
    y += 3.0 * F;
    ringa = lika('2', '^2^x', '^1^0', LAG_POT, y);
    tanke(y, [[['Nu är basen 2 i båda led.']]]);
    ringa();
    y += 2.4 * F;
    T.str('2x=10', padL, y);
    T.stepEnd();
    y = ekvOp(y, '/2', xw, '2x=10');
    T.str('x=5', padL, y);
    T.stepEnd();
    tanke(y, [[['Kontroll: 4⁵ = 1 024']], [['och 2¹⁰ = 1 024. Stämmer.']]]);
    y += 2.4 * F;
    svar(T, 'Svar: x=5', padL, y);
    return { acts: acts, contentW: 620, lastBase: y + 0.9 * F, padL: padL, ekvval: 1 };
  });

  /* ================= ma2a-4.2–4.4: potenser och potensekvationer ================= */

  /* ----- ma2a-4.2 Exempel 1: exponenten noll och negativa exponenter. */
  window.HANDSKRIFT.registrera('ma2a-potneg', function (cfg, F) {
    var T = V.mathTools(F), acts = T.acts, padL = T.padL, y, xx, n;
    var tanke = V.mkTanke(T), NEG = 'a^-^n=1/a^n';
    y = npBokstav(T, F, 'a)', 60);
    T.str('7^0', padL, y);
    T.stepEnd();
    tanke(y, [[['Exponenten 0 ger alltid 1.']]]);
    y += 3.0 * F;
    medRegel(T, F, 'a^0=1', '=1', padL, y);
    y += 2.4 * F;
    svar(T, 'Svar: 1', padL, y);

    y = npBokstav(T, F, 'b)', y + 3.4 * F);
    T.str('4^-^2', padL, y);
    T.stepEnd();
    tanke(y, [[['Minus i exponenten betyder']], [['1 delat med potensen.']]]);
    y += 3.8 * F;
    xx = T.str('=', padL, y);
    n = regelNot(T, F, NEG, xx, y - 2.1 * F);
    T.fracH('1', '4^2', xx, y);
    regelGom(T, n);
    T.stepEnd();
    y += 3.2 * F;
    xx = T.str('=', padL, y);
    T.fracH('1', '16', xx, y);
    T.stepEnd();
    y += 3.4 * F;
    svarBrak(T, 'Svar: ', '1', '16', padL, y, F);

    y = npBokstav(T, F, 'c)', y + 4.4 * F);
    T.str('5^-^1', padL, y);
    T.stepEnd();
    y += 3.8 * F;
    xx = T.str('=', padL, y);
    n = regelNot(T, F, NEG, xx, y - 2.1 * F);
    xx = T.fracH('1', '5^1', xx, y);
    regelGom(T, n);
    xx = T.str('=', xx, y);
    T.fracH('1', '5', xx, y);
    T.stepEnd();
    y += 3.0 * F;
    T.str('=0,2', padL, y);
    T.stepEnd();
    y += 2.4 * F;
    svar(T, 'Svar: 0,2', padL, y);
    return { acts: acts, contentW: 620, lastBase: y + 0.9 * F, padL: padL };
  });

  /* ----- ma2a-4.2 Exempel 2: exponenten 1/n som rot. */
  window.HANDSKRIFT.registrera('ma2a-potrat', function (cfg, F) {
    var T = V.mathTools(F), padL = T.padL, y = 60, tanke = V.mkTanke(T);
    [
      { b: 'a)', u: '49^1^/^2', regel: 'a^1^/^2=√a', rad: '49', idx: null, r: '7',
        t1: [[['Nämnaren är 2: kvadratroten.']]], t2: [[['7 · 7 = 49']]] },
      { b: 'b)', u: '27^1^/^3', regel: null, rad: '27', idx: 3, r: '3',
        t1: [[['Nämnaren är 3: tredjeroten.']]], t2: [[['3 · 3 · 3 = 27']]] }
    ].forEach(function (d, i) {
      y = npBokstav(T, F, d.b, i ? y + 3.4 * F : y);
      T.str(d.u, padL, y);
      T.stepEnd();
      tanke(y, d.t1);
      y += 2.8 * F;
      var xx = T.str('=', padL, y);
      T.rot(d.rad, xx + 0.1 * F, y, d.idx);
      T.stepEnd();
      tanke(y, d.t2);
      y += 2.4 * F;
      T.str('=' + d.r, padL, y);
      T.stepEnd();
      y += 2.4 * F;
      svar(T, 'Svar: ' + d.r, padL, y);
    });
    return { acts: T.acts, contentW: 620, lastBase: y + 0.9 * F, padL: padL };
  });

  /* Bråk med ett rottecken i nämnaren: tal (annars 1) över rot(idx, rad). */
  function brakRot(T, F, idx, rad, x, y, tal) {
    tal = tal || '1';
    var w = T.rotW(rad, idx) + 0.3 * F, ybar = y - 0.34 * F;
    T.str(tal, x + (w - T.adv(tal)) / 2, ybar - 0.14 * F);
    T.pause(130);
    T.line([x, ybar], [x + w, ybar]);
    T.pause(130);
    T.rot(rad, x + 0.15 * F, ybar + 1.32 * F, idx);
    return x + w + 1.5;
  }

  /* ----- ma2a-4.2 Exempel 3: minus och bråk, och en täljare som inte är 1.
   * En omskrivning per rad. */
  window.HANDSKRIFT.registrera('ma2a-potratneg', function (cfg, F) {
    var T = V.mathTools(F), acts = T.acts, padL = T.padL, y, xx, n;
    var tanke = V.mkTanke(T);
    y = npBokstav(T, F, 'a)', 60);
    T.str('8^-^1^/^3', padL, y);
    T.stepEnd();
    tanke(y, [[['Jag börjar med minustecknet:']], [['1 delat med potensen.']]]);
    y += 3.8 * F;
    xx = T.str('=', padL, y);
    n = regelNot(T, F, 'a^-^n=1/a^n', xx, y - 2.1 * F);
    T.fracH('1', '8^1^/^3', xx, y);
    regelGom(T, n);
    T.stepEnd();
    tanke(y, [[['Exponenten 1/3 är tredjeroten.']]], 1.05);
    y += 3.6 * F;
    xx = T.str('=', padL, y);
    brakRot(T, F, 3, '8', xx, y);
    T.stepEnd();
    tanke(y, [[['2 · 2 · 2 = 8']]], 1.15);
    y += 3.4 * F;
    xx = T.str('=', padL, y);
    T.fracH('1', '2', xx, y);
    T.stepEnd();
    y += 3.4 * F;
    svarBrak(T, 'Svar: ', '1', '2', padL, y, F);

    y = npBokstav(T, F, 'b)', y + 4.4 * F);
    T.str('81^3^/^4', padL, y);
    T.stepEnd();
    tanke(y, [[['Nämnaren 4: fjärderoten.']], [['Täljaren 3: sedan upphöjt till 3.']]]);
    y += 3.0 * F;
    xx = T.str('=(', padL, y);
    xx = T.rot('81', xx, y, 4);
    T.str(')^3', xx, y);
    T.stepEnd();
    tanke(y, [[['3 · 3 · 3 · 3 = 81']]]);
    y += 2.4 * F;
    T.str('=3^3', padL, y);
    T.stepEnd();
    y += 2.2 * F;
    T.str('=27', padL, y);
    T.stepEnd();
    y += 2.4 * F;
    svar(T, 'Svar: 27', padL, y);
    return { acts: acts, contentW: 620, lastBase: y + 0.9 * F, padL: padL };
  });

  /* ----- ma2a-4.2 Exempel 4: lagarna med negativa exponenter och bråk. */
  window.HANDSKRIFT.registrera('ma2a-potforenkla2', function (cfg, F) {
    var T = V.mathTools(F), y = 60, tanke = V.mkTanke(T);
    [
      { bokstav: 'a', uttryck: 'x^5·x^-^2', regel: LAG_MULT, rad: '=x^(^5^+^(^-^2^)^)=x^3', svar: 'x^3',
        tanke: [[['Samma lag som förut:']], [['exponenterna adderas.']]] },
      { bokstav: 'b', uttryck: '(x^1^/^2)^4', regel: LAG_POT, rad: '=x^(^(^1^/^2^)^·^4^)=x^2', svar: 'x^2',
        tanke: [[['Hälften av 4 är 2.']]] },
      { bokstav: 'c', brak: ['a^2', 'a^-^3'], regel: LAG_DIV, rad: '=a^(^2^-^(^-^3^)^)', fler: ['=a^(^2^+^3^)=a^5'], svar: 'a^5',
        tanke: [[['Exponenterna subtraheras.']], [['−3 behöver en parentes.']]] }
    ].forEach(function (d, i) { y = k4Lag(T, F, tanke, d, i ? y + 3.4 * F : y); });
    return { acts: T.acts, contentW: 620, lastBase: y + 0.9 * F, padL: T.padL };
  });

  /* ----- ma2a-4.2 Exempel 5: bråk och rötter skrivna som potenser. */
  window.HANDSKRIFT.registrera('ma2a-potskriv', function (cfg, F) {
    var T = V.mathTools(F), acts = T.acts, padL = T.padL, y, xx, n;
    var tanke = V.mkTanke(T);
    y = npBokstav(T, F, 'a)', 60) + 0.9 * F;
    brakRot(T, F, null, 'x', padL, y);
    T.stepEnd();
    tanke(y, [[['Först skriver jag roten']], [['som en potens.']]], 1.15);
    y += 4.4 * F;
    xx = T.str('=', padL, y);
    n = regelNot(T, F, '√a=a^1^/^2', xx, y - 2.1 * F);
    T.fracH('1', 'x^1^/^2', xx, y);
    regelGom(T, n);
    T.stepEnd();
    tanke(y, [[['1 delat med en potens']], [['ger minus i exponenten.']]], 1.05);
    y += 3.9 * F;
    medRegel(T, F, '1/a^n=a^-^n', '=x^-^1^/^2', padL, y);
    y += 2.4 * F;
    svar(T, 'Svar: x^-^1^/^2', padL, y);

    y = npBokstav(T, F, 'b)', y + 3.4 * F) + 0.2 * F;
    xx = T.str('x^2·', padL, y);
    T.rot('x', xx + 0.1 * F, y);
    T.stepEnd();
    tanke(y, [[['Med roten som potens får båda']], [['faktorerna basen '], ['x', 1], ['.']]]);
    y += 3.0 * F;
    medRegel(T, F, '√a=a^1^/^2', '=x^2·x^1^/^2', padL, y);
    tanke(y, [[['2 + 1/2 = 4/2 + 1/2 = 5/2']]]);
    y += 3.0 * F;
    medRegel(T, F, LAG_MULT, '=x^(^2^+^1^/^2^)=x^5^/^2', padL, y);
    y += 2.4 * F;
    svar(T, 'Svar: x^5^/^2', padL, y);
    return { acts: acts, contentW: 620, lastBase: y + 0.9 * F, padL: padL };
  });

  /* ===== ma2a-4.3 ===== */
  /* Exempel 5: Y = C·X^n, och X dubbelt så stort. Tabellen är genererad
   * tillsammans med textlösningarna (samma tal). */
  var POTDUBBEL = {
    standard: { Y: 'm', X: 'L', C: '0,012', n: '3', x: '30', y: '324', g: '8', u: 'g', s: 'så mycket' },
    barn: { Y: 'm', X: 's', C: '25', n: '3', x: '4', y: '1 600', g: '8', u: 'g', s: 'så mycket' },
    bygg: { Y: 'm', X: 's', C: '72', n: '2', x: '3', y: '648', g: '4', u: 'kg', s: 'så mycket' },
    el: { Y: 'P', X: 'I', C: '0,5', n: '2', x: '12', y: '72', g: '4', u: 'W', s: 'så stor' },
    fordon: { Y: 's', X: 'v', C: '0,006', n: '2', x: '50', y: '15', g: '4', u: 'm', s: 'så lång' },
    frisor: { Y: 'm', X: 'd', C: '0,1', n: '2', x: '6', y: '3,6', g: '4', u: 'kg', s: 'så mycket' },
    handel: { Y: 'A', X: 's', C: '6', n: '2', x: '15', y: '1 350', g: '4', u: 'cm^2', s: 'så stor' },
    hotell: { Y: 'm', X: 'd', C: '0,2', n: '2', x: '3', y: '1,8', g: '4', u: 'kg', s: 'så mycket' },
    industri: { Y: 'm', X: 's', C: '7,8', n: '3', x: '5', y: '975', g: '8', u: 'g', s: 'så mycket' },
    natur: { Y: 'm', X: 'd', C: '0,35', n: '2', x: '30', y: '315', g: '4', u: 'kg', s: 'så mycket' },
    restaurang: { Y: 'm', X: 'd', C: '0,3', n: '2', x: '20', y: '120', g: '4', u: 'g', s: 'så mycket' },
    vvs: { Y: 'V', X: 'd', C: '0,8', n: '2', x: '5', y: '20', g: '4', u: 'liter', s: 'så mycket' },
    vard: { Y: 'V', X: 's', C: '0,9', n: '2', x: '10', y: '90', g: '4', u: 'ml', s: 'så mycket' }
  };
  /* ===== slut ma2a-4.3 ===== */

  /* ----- ma2a-4.3 Exempel 1: funktionsvärden. */
  window.HANDSKRIFT.registrera('ma2a-potfvarde', function (cfg, F) {
    var T = V.mathTools(F), acts = T.acts, padL = T.padL, y, xx, n;
    var tanke = V.mkTanke(T);
    y = npBokstav(T, F, 'a)', 60);
    T.str('f(x)=2x^3', padL, y);
    T.stepEnd();
    tanke(y, s2t('Jag byter ut x mot 3.', 'Bara 3 upphöjs, inte 2.'));
    y += 2.8 * F;
    T.str('f(3)=2·3^3', padL, y);
    T.stepEnd();
    y += 2.4 * F;
    T.str('f(3)=2·27=54', padL, y);
    T.stepEnd();
    y += 2.4 * F;
    svar(T, 'Svar: 54', padL, y);

    y = npBokstav(T, F, 'b)', y + 3.4 * F);
    T.str('g(x)=5x^1^/^2', padL, y);
    T.stepEnd();
    y += 2.8 * F;
    T.str('g(9)=5·9^1^/^2', padL, y);
    T.stepEnd();
    tanke(y, [[['Exponenten 1/2 är kvadratroten.']]]);
    y += 3.0 * F;
    n = regelNot(T, F, 'a^1^/^2=√a', padL, y - 1.6 * F);
    xx = T.str('g(9)=5·', padL, y);
    T.rot('9', xx + 0.1 * F, y);
    regelGom(T, n);
    T.stepEnd();
    y += 2.4 * F;
    T.str('g(9)=5·3=15', padL, y);
    T.stepEnd();
    y += 2.4 * F;
    svar(T, 'Svar: 15', padL, y);

    y = npBokstav(T, F, 'c)', y + 3.4 * F);
    T.str('h(x)=12x^-^2', padL, y);
    T.stepEnd();
    y += 2.8 * F;
    T.str('h(2)=12·2^-^2', padL, y);
    T.stepEnd();
    tanke(y, [[['Minus i exponenten: 1 delat']], [['med potensen.']]]);
    y += 3.8 * F;
    xx = T.str('h(2)=12·', padL, y);
    n = regelNot(T, F, 'a^-^n=1/a^n', xx, y - 2.1 * F);
    T.fracH('1', '2^2', xx, y);
    regelGom(T, n);
    T.stepEnd();
    y += 3.4 * F;
    xx = T.str('h(2)=', padL, y);
    xx = T.fracH('12', '4', xx, y);
    T.str('=3', xx, y);
    T.stepEnd();
    y += 3.0 * F;
    svar(T, 'Svar: 3', padL, y);
    return { acts: acts, contentW: 620, lastBase: y + 0.9 * F, padL: padL };
  });

  /* ----- ma2a-4.3 Exempel 2: para ihop med rätt graf. Graferna står i
   * uppgiften och ritas inte av (rita bara av det som behövs). */
  window.HANDSKRIFT.registrera('ma2a-potpara', function (cfg, F) {
    var T = V.mathTools(F), padL = T.padL, y = 60, tanke = V.mkTanke(T);
    [
      ['a)', 'y=0,25x^2', ['Exponenten 2 är större än 1:', 'grafen stiger allt brantare.'], 'x=4', ['y=0,25·4^2=4'], 'B går genom (4, 4)', 'Svar: Graf B'],
      ['b)', 'y=6x^-^1', ['Exponenten är negativ:', 'grafen sjunker.'], 'x=2', ['y=6·2^-^1='], 'C går genom (2, 3)', 'Svar: Graf C'],
      ['c)', 'y=3x^1^/^2', ['Exponenten är mellan 0 och 1:', 'stiger, men allt flackare.'], 'x=4', ['y=3·√4=6'], 'A går genom (4, 6)', 'Svar: Graf A']
    ].forEach(function (d, i) {
      y = npBokstav(T, F, d[0], i ? y + 3.4 * F : y);
      T.str(d[1], padL, y);
      T.stepEnd();
      tanke(y, d[2].map(function (r) { return [[r]]; }));
      y = s2rubrad(T, F, y + 3.6 * F, 'Kontrollerar med ' + d[3], []);
      var xx;
      if (i === 1) {
        y += 0.7 * F;
        xx = T.str(d[4][0], padL, y);
        xx = T.fracH('6', '2', xx, y);
        T.str('=3', xx, y);
        y += 0.7 * F;
      } else if (i === 2) {
        xx = T.str('y=3·', padL, y);
        xx = T.rot('4', xx + 0.1 * F, y);
        T.str('=3·2=6', xx, y);
      } else T.str(d[4][0], padL, y);
      T.stepEnd();
      y += 1.9 * F;
      T.str(d[5], padL, y, null, 0.62);
      T.stepEnd();
      y += 2.4 * F;
      svar(T, d[6], padL, y);
    });
    return { acts: T.acts, contentW: 620, lastBase: y + 0.9 * F, padL: padL };
  });

  /* ----- ma2a-4.3 Exempel 3: skriv på formen C·x^a. */
  window.HANDSKRIFT.registrera('ma2a-potskrivom', function (cfg, F) {
    var T = V.mathTools(F), acts = T.acts, padL = T.padL, y, xx, n;
    var tanke = V.mkTanke(T);
    y = npBokstav(T, F, 'a)', 60) + 0.9 * F;
    xx = T.str('y=', padL, y);
    T.fracH('x^2', '5', xx, y);
    T.stepEnd();
    tanke(y, [[['Dela med 5 är samma sak']], [['som gånger 1/5.']]], 1.05);
    y += 3.6 * F;
    xx = T.str('y=', padL, y);
    xx = T.fracH('1', '5', xx, y);
    T.str('·x^2', xx, y);
    T.stepEnd();
    y += 3.2 * F;
    T.str('y=0,2x^2', padL, y);
    T.stepEnd();
    y += 2.4 * F;
    svar(T, 'Svar: y=0,2x^2', padL, y);

    y = npBokstav(T, F, 'b)', y + 3.4 * F) + 0.9 * F;
    xx = T.str('y=', padL, y);
    brakRot(T, F, null, 'x', xx, y, '4');
    T.stepEnd();
    tanke(y, [[['Först skriver jag roten']], [['som en potens.']]], 1.15);
    y += 4.4 * F;
    xx = T.str('y=', padL, y);
    n = regelNot(T, F, '√a=a^1^/^2', xx, y - 2.1 * F);
    T.fracH('4', 'x^1^/^2', xx, y);
    regelGom(T, n);
    T.stepEnd();
    tanke(y, [[['1 delat med en potens ger']], [['minus i exponenten. 4 står kvar.']]], 1.05);
    y += 3.9 * F;
    medRegel(T, F, '1/a^n=a^-^n', 'y=4x^-^1^/^2', padL, y);
    y += 2.4 * F;
    svar(T, 'Svar: y=4x^-^1^/^2', padL, y);
    return { acts: acts, contentW: 620, lastBase: y + 0.9 * F, padL: padL };
  });

  /* ----- ma2a-4.3 Exempel 4: läs av punkten P (grafen y = 1,5x^2 är given)
   * och bestäm C. Båda lägena. */
  window.HANDSKRIFT.registrera('ma2a-potC', function (cfg, F) {
    var T = V.mathTools(F), acts = T.acts, padL = T.padL, y;
    var tanke = V.mkTanke(T), ekvOp = V.mkEkvOp(T, !!cfg.vagg);
    var xw = padL + T.adv('6=4C') + 1.8 * F;
    /* uppgiftens figur: x 0 till 3, y 0 till 14 med 2 per ruta */
    var A = k2axlar(T, F, { ox: 108, oy: 567, u: 54, xmin: 0, xmax: 3, ymin: 0, ymax: 14, ysc: 2,
      xs: k2steg(1, 3, 1), ys: k2steg(2, 14, 2), xt: [1, 2, 3], yt: k2steg(2, 14, 2) });
    V.forritad(T, function () {
      T.str('a)', padL, 60);
      A.rita();
      A.curve(function (x) { return 1.5 * x * x; }, 0, 3);
      A.dot(2, 6);
      T.str('P', A.X(2) + 10, A.Y(6) + 22, null, 0.62);
    });
    A.guides(2, 6);
    T.str('P är punkten (2, 6)', A.X(3) + 1.2 * F, A.Y(6) - 6, V.BLUE, 0.62);
    T.stepEnd();
    y = A.oy + 3.6 * F;
    tanke(y - 1.6 * F, s2t('P ligger på grafen. Då stämmer', 'formeln med x = 2 och y = 6.'));
    y = s2rubrad(T, F, y + 5.6 * F, 'Sätter in x=2 och y=6 i y=C·x^2', ['6=C·2^2', '6=4C']);
    y = ekvOp(y, '/4', xw, '6=4C');
    T.str('1,5=C', padL, y);
    T.stepEnd();
    y += 2.6 * F;
    svar(T, 'Svar: C=1,5', padL, y);
    y = npBokstav(T, F, 'b)', y + 3.2 * F);
    y = s2rubrad(T, F, y + 1.4 * F, 'Sätter in x=6 i y=1,5x^2', ['y=1,5·6^2', 'y=1,5·36=54']);
    y += 2.6 * F;
    svar(T, 'Svar: y=54', padL, y);
    return s2slut(T, F, y);
  });

  /* ----- ma2a-4.3 Exempel 5: räkna med formeln, och byt X mot 2X
   * (13 varianter). */
  window.HANDSKRIFT.registrera('ma2a-potdubbel', function (cfg, F) {
    var d = variant(POTDUBBEL, cfg);
    var T = V.mathTools(F), acts = T.acts, padL = T.padL, y;
    var tanke = V.mkTanke(T), fy = d.Y + '=' + d.C + '·';
    y = npBokstav(T, F, 'a)', 60);
    y = s2rubrad(T, F, y + 1.4 * F, 'Sätter in ' + d.X + '=' + d.x + ' i ' + fy + d.X + '^' + d.n,
      [fy + d.x + '^' + d.n, d.Y + '=' + d.y]);
    y += 2.6 * F;
    svar(T, 'Svar: ' + d.y + ' ' + d.u, padL, y);

    y = npBokstav(T, F, 'b)', y + 3.4 * F);
    tanke(y - 1.2 * F, [[['Dubbelt så stort: jag byter']], [[d.X, 1], [' mot 2'], [d.X, 1], [' i formeln.']]]);
    y = s2rubrad(T, F, y + 4.6 * F, 'Byter ' + d.X + ' mot 2' + d.X, [fy + '(2' + d.X + ')^' + d.n]);
    y += 3.2 * F;
    medRegel(T, F, LAG_PROD, fy + '2^' + d.n + '·' + d.X + '^' + d.n, padL, y);
    y += 2.4 * F;
    T.str(d.Y + '=' + d.g + '·' + d.C + '·' + d.X + '^' + d.n, padL, y);
    T.stepEnd();
    tanke(y, [[['Det är den första formeln']], [['gånger ' + d.g + '.']]]);
    y += 2.6 * F;
    svar(T, 'Svar: ' + d.g + ' gånger ' + d.s, padL, y);
    return { acts: acts, contentW: 620, lastBase: y + 0.9 * F, padL: padL };
  });

  /* ----- ma2a-4.3 Exempel 6: bestäm C och a ur två punkter. Exponenterna
   * ringas in innan de sätts lika. Båda lägena. */
  window.HANDSKRIFT.registrera('ma2a-potCa', function (cfg, F) {
    var T = V.mathTools(F), acts = T.acts, padL = T.padL, y, x0, x1, x2, x3, r;
    var tanke = V.mkTanke(T), ekvOp = V.mkEkvOp(T, !!cfg.vagg);
    var xw = padL + T.adv('108=4·3^a') + 1.2 * F;
    tanke(20, [[['Punkten med '], ['x', 1], [' = 1 är enklast,']], [['för 1 upphöjt till '], ['a', 1], [' är 1.']]], 0);
    y = s2rubrad(T, F, 230, 'Sätter in x=1 och y=4 i y=C·x^a', ['4=C·1^a', '4=C']);
    y = s2rubrad(T, F, y + 3.8 * F, 'Sätter in x=3 och y=108 i y=4·x^a', ['108=4·3^a']);
    y = ekvOp(y, '/4', xw, '108=4·3^a');
    T.str('27=3^a', padL, y);
    T.stepEnd();
    tanke(y, [[['27 = 3 · 3 · 3, alltså 3³.']]]);
    y += 2.8 * F;
    x0 = T.str('3', padL, y); x1 = T.str('^3', x0, y);
    x2 = T.str('=3', x1, y); x3 = T.str('^a', x2, y);
    T.stepEnd();
    tanke(y, [[['Samma bas i båda led.']], [['Då är exponenterna lika.']]]);
    r = [T.ring(x0, x1, y - 0.42 * F), T.ring(x2, x3, y - 0.42 * F)];
    T.stepEnd();
    r.forEach(function (o) { T.fade(o); });
    y += 2.4 * F;
    T.str('3=a', padL, y);
    T.stepEnd();
    y = s2rubrad(T, F, y + 3.6 * F, 'Kontrollerar punkten (3, 108)', ['4·3^3=4·27=108']);
    y += 2.6 * F;
    svar(T, 'Svar: C=4 och a=3', padL, y);
    return s2slut(T, F, y);
  });

  /* n:te roten ur båda led, en rad: X = (±) rot. */
  function rotNRad(T, F, vl, pm, idx, rad, y) {
    var xx = T.str(vl + '=' + (pm ? '±' : ''), T.padL, y);
    T.rot(rad, xx + 0.15 * F, y, idx);
    T.stepEnd();
  }

  /* ----- ma2a-4.4 Exempel 1: udda och jämn exponent. */
  window.HANDSKRIFT.registrera('ma2a-potekv1', function (cfg, F) {
    var T = V.mathTools(F), padL = T.padL, y, tanke = V.mkTanke(T);
    y = npBokstav(T, F, 'a)', 60);
    T.str('x^5=32', padL, y);
    T.stepEnd();
    tanke(y, [[['5 är udda: en lösning. Jag drar']], [['femteroten ur båda led.']]]);
    y += 2.9 * F;
    rotNRad(T, F, 'x', 0, 5, '32', y);
    tanke(y, [[['2 · 2 · 2 · 2 · 2 = 32']]]);
    y += 2.5 * F;
    T.str('x=2', padL, y);
    T.stepEnd();
    y += 2.4 * F;
    svar(T, 'Svar: x=2', padL, y);

    y = npBokstav(T, F, 'b)', y + 3.4 * F);
    T.str('x^4=81', padL, y);
    T.stepEnd();
    tanke(y, [[['4 är jämn: två lösningar. Jag']], [['skriver ± framför rottecknet.']]]);
    y += 2.9 * F;
    rotNRad(T, F, 'x', 1, 4, '81', y);
    tanke(y, [[['3 · 3 · 3 · 3 = 81']]]);
    y += 2.5 * F;
    T.str('x=±3', padL, y);
    T.stepEnd();
    y += 2.4 * F;
    svar(T, 'Svar: x=±3', padL, y);
    return { acts: T.acts, contentW: 620, lastBase: y + 0.9 * F, padL: padL };
  });

  /* ----- ma2a-4.4 Exempel 2: exakta svar. Båda lägena. */
  window.HANDSKRIFT.registrera('ma2a-potekv2', function (cfg, F) {
    var T = V.mathTools(F), padL = T.padL, y, xx, xe;
    var tanke = V.mkTanke(T), vagg = !!cfg.vagg, ekvOp = V.mkEkvOp(T, vagg);
    var xw = padL + T.adv('x^5-4=17') + 0.9 * F;
    function rotSvar(pm, idx, rad, yb) {
      xx = T.str('Svar: x=' + (pm ? '±' : ''), padL, yb);
      xe = T.rot(rad, xx + 0.15 * F, yb, idx);
      T.underline(xe, yb);
      T.stepEnd();
    }
    y = npBokstav(T, F, 'a)', 60);
    T.str('x^5-4=17', padL, y);
    T.stepEnd();
    tanke(y, [[['Först ska potensen stå ensam.']], [['Jag adderar 4 i båda led.']]]);
    y = ekvOp(y, '+4', xw, 'x^5-4=17');
    T.str('x^5=21', padL, y);
    T.stepEnd();
    tanke(y, [[['5 är udda: en lösning. Jag drar']], [['femteroten ur båda led.']]]);
    y += 2.9 * F;
    rotNRad(T, F, 'x', 0, 5, '21', y);
    tanke(y, [[['Inget heltal upphöjt till 5']], [['blir 21. Roten får stå kvar.']]]);
    y += 2.9 * F;
    rotSvar(0, 5, '21', y);

    y = npBokstav(T, F, 'b)', y + 3.4 * F);
    T.str('2x^4=20', padL, y);
    T.stepEnd();
    tanke(y, [[['2 multipliceras med potensen.']], [['Jag dividerar båda led med 2.']]]);
    y = ekvOp(y, '/2', xw, '2x^4=20');
    T.str('x^4=10', padL, y);
    T.stepEnd();
    tanke(y, [[['4 är jämn: två lösningar.']]]);
    y += 2.9 * F;
    rotNRad(T, F, 'x', 1, 4, '10', y);
    y += 2.9 * F;
    rotSvar(1, 4, '10', y);
    return { acts: T.acts, contentW: 620, lastBase: y + 0.9 * F, padL: padL, ekvval: 1 };
  });

  /* ----- ma2a-4.4 Exempel 3: 2(x+1)^4=32. Båda lägena. */
  window.HANDSKRIFT.registrera('ma2a-potparentes', function (cfg, F) {
    var T = V.mathTools(F), padL = T.padL, y = 60;
    var tanke = V.mkTanke(T), vagg = !!cfg.vagg, ekvOp = V.mkEkvOp(T, vagg);
    var xw = padL + T.adv('2(x+1)^4=32') + 0.9 * F;
    T.str('2(x+1)^4=32', padL, y);
    T.stepEnd();
    tanke(y, [[['Parentesen är basen. Först']], [['dividerar jag båda led med 2.']]]);
    y = ekvOp(y, '/2', xw, '2(x+1)^4=32');
    T.str('(x+1)^4=16', padL, y);
    T.stepEnd();
    tanke(y, [[['4 är jämn, så jag skriver']], [['± framför fjärderoten.']]]);
    y += 2.9 * F;
    rotNRad(T, F, 'x+1', 1, 4, '16', y);
    tanke(y, [[['2 · 2 · 2 · 2 = 16']]]);
    y += 2.5 * F;
    T.str('x+1=±2', padL, y);
    T.stepEnd();
    tanke(y, [[['±2 ger två ekvationer, en']], [['med 2 och en med −2.']]]);
    y += 3.8 * F;
    T.str('Första ekvationen, med plus', padL, y - 1.6 * F, null, 0.62);
    T.str('x+1=2', padL, y);
    T.stepEnd();
    y = ekvOp(y, '-1', xw, 'x+1=2');
    T.str('x_1=1', padL, y);
    T.stepEnd();
    y += 4.0 * F;
    T.str('Andra ekvationen, med minus', padL, y - 1.6 * F, null, 0.62);
    T.str('x+1=-2', padL, y);
    T.stepEnd();
    y = ekvOp(y, '-1', xw, 'x+1=-2');
    T.str('x_2=-3', padL, y);
    T.stepEnd();
    y += 2.8 * F;
    svar(T, 'Svar: x_1=1 och x_2=-3', padL, y);
    return { acts: T.acts, contentW: 620, lastBase: y + 0.9 * F, padL: padL, ekvval: 1 };
  });

  /* ----- ma2a-4.4 Exempel 4: exponent i bråkform. */
  window.HANDSKRIFT.registrera('ma2a-potbrak', function (cfg, F) {
    var T = V.mathTools(F), padL = T.padL, y, xx, tanke = V.mkTanke(T);
    /* (x^e)^u = h^u, där upphöjningen till u skrivs i blått i båda led */
    function upphoj(e, h, u, yb) {
      xx = T.str('(x' + e + ')', padL, yb);
      xx = T.str(u, xx, yb, BLUE);
      xx = T.str('=' + h, xx, yb);
      T.str(u, xx, yb, BLUE);
      T.stepEnd();
    }
    y = npBokstav(T, F, 'a)', 60);
    T.str('x^1^/^2=6', padL, y);
    T.stepEnd();
    tanke(y, [[['1/2 · 2 = 1. Jag upphöjer']], [['båda led till 2.']]]);
    y += 2.8 * F;
    upphoj('^1^/^2', '6', '^2', y);
    y += 2.4 * F;
    T.str('x=36', padL, y);
    T.stepEnd();
    y += 2.4 * F;
    svar(T, 'Svar: x=36', padL, y);

    y = npBokstav(T, F, 'b)', y + 3.4 * F);
    T.str('x^3^/^2=8', padL, y);
    T.stepEnd();
    tanke(y, [[['Jag vänder på bråket och']], [['upphöjer båda led till 2/3.']]]);
    y += 2.8 * F;
    upphoj('^3^/^2', '8', '^2^/^3', y);
    tanke(y, [[['3/2 · 2/3 = 1, så']], [['bara '], ['x', 1], [' blir kvar.']]]);
    y += 2.6 * F;
    T.str('x=8^2^/^3', padL, y);
    T.stepEnd();
    tanke(y, [[['Nämnaren 3: tredjeroten.']], [['Täljaren 2: sedan i kvadrat.']]]);
    y += 2.9 * F;
    xx = T.str('x=(', padL, y);
    xx = T.rot('8', xx, y, 3);
    T.str(')^2', xx, y);
    T.stepEnd();
    y += 2.4 * F;
    T.str('x=2^2', padL, y);
    T.stepEnd();
    y += 2.3 * F;
    T.str('x=4', padL, y);
    T.stepEnd();
    y += 2.4 * F;
    svar(T, 'Svar: x=4', padL, y);
    return { acts: T.acts, contentW: 620, lastBase: y + 0.9 * F, padL: padL };
  });

  /* ----- ma2a-4.4 Exempel 5: C·X^3=v ur en formel (13 varianter). */
  window.HANDSKRIFT.registrera('ma2a-potmodell', function (cfg, F) {
    var d = variant(POTMODELL, cfg);
    var T = V.mathTools(F), padL = T.padL, y = 172, vl = d.C + d.X + '^3', rad = vl + '=' + d.v;
    var tanke = V.mkTanke(T), vagg = !!cfg.vagg, ekvOp = V.mkEkvOp(T, vagg);
    var xw = padL + T.adv(rad) + 0.9 * F;
    T.str(d.Y + '=' + vl, padL, y);
    T.stepEnd();
    tanke(y, [[['Jag sätter in ' + d.v + ' i formeln.']]]);
    y += 2.6 * F;
    T.str(rad, padL, y);
    T.stepEnd();
    tanke(y, [[['Potensen ska stå ensam. Jag']], [['dividerar båda led med ' + d.d + '.']]]);
    y = ekvOp(y, '/' + d.d, xw, rad);
    T.str(d.X + '^3=' + d.q, padL, y);
    T.stepEnd();
    tanke(y, [[['3 är udda: en lösning. Jag drar']], [['tredjeroten ur båda led.']]]);
    y += 2.9 * F;
    rotNRad(T, F, d.X, 0, 3, d.q, y);
    tanke(y, [[['Räknaren visar ' + d.raw + '...']], [['Jag avrundar till en decimal.']]]);
    y += 2.6 * F;
    T.str(d.X + '≈' + d.r, padL, y);
    T.stepEnd();
    y += 2.4 * F;
    svar(T, 'Svar: Cirka ' + d.r + ' ' + d.enh, padL, y);
    return { acts: T.acts, contentW: 620, lastBase: y + 0.9 * F, padL: padL, ekvval: 1 };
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
    var T = V.mathTools(F), padL = T.padL, y = 125, tanke = V.mkTanke(T);
    [
      { b: 'a)', t: [[['Jag börjar med 100 % och']], [['lägger till ökningen.']]], r: '100 %+4,5 %=104,5 %', s: 'Svar: 1,045' },
      { b: 'b)', t: [[['Jag börjar med 100 % och']], [['drar bort minskningen.']]], r: '100 %-15 %=85 %', s: 'Svar: 0,85' },
      { b: 'c)', t: [[['1,8 är 180 %. Det är']], [['mer än 100 %.']]], r: '180 %-100 %=80 %', s: 'Svar: Värdet ökar med 80 %' },
      { b: 'd)', t: [[['0,92 är 92 %. Det är']], [['mindre än 100 %.']]], r: '100 %-92 %=8 %', s: 'Svar: Värdet minskar med 8 %' }
    ].forEach(function (d, i) {
      T.str(d.b, padL, y);
      T.stepEnd();
      tanke(y, d.t);
      y += 2.2 * F;
      T.str(d.r, padL, y);
      T.stepEnd();
      y += 2.4 * F;
      svar(T, d.s, padL, y);
      if (i < 3) y += 3.4 * F;
    });
    return { acts: T.acts, contentW: 620, lastBase: y + 0.9 * F, padL: padL };
  });

  /* ----- ma2a-4.5 Exempel 2: formel och värde efter n år (13 varianter). */
  window.HANDSKRIFT.registrera('ma2a-expmodell', function (cfg, F) {
    var d = variant(EXPMODELL, cfg);
    var T = V.mathTools(F), padL = T.padL, y = 125, tanke = V.mkTanke(T);
    var modell = 'y=' + d.C + '·' + d.a + '^x';
    T.str('a)', padL, y);
    T.stepEnd();
    tanke(y, [[[d.okn === 'ökar' ? 'En ökning med ' + d.pr + ' %:' : 'En minskning med ' + d.pr + ' %:']], [[d.okn === 'ökar' ? 'jag lägger till ' + d.pr + ' %.' : 'jag drar bort ' + d.pr + ' %.']]]);
    y += 2.2 * F;
    T.str('a=' + d.fakt, padL, y);
    T.stepEnd();
    tanke(y, [[['Startvärdet är ' + d.C + '.']]]);
    y += 2.8 * F;
    T.str(modell, padL, y);
    T.stepEnd();
    y += 2.4 * F;
    svar(T, 'Svar: ' + modell, padL, y);

    y = npBokstav(T, F, 'b)', y + 3.4 * F);
    T.str(modell, padL, y);
    T.stepEnd();
    tanke(y, [[['Det har gått ' + d.n + ' år. Jag']], [['skriver ' + d.n + ' i exponenten.']]]);
    y += 2.8 * F;
    T.str('y=' + d.C + '·' + d.a + '^' + d.n, padL, y);
    T.stepEnd();
    y += 2.4 * F;
    T.str('y≈' + d.raw, padL, y);
    T.stepEnd();
    y += 2.4 * F;
    y = k5svar(T, F, ['Svar: Cirka ' + d.ans, d.enh], padL, y);
    return { acts: T.acts, contentW: 620, lastBase: y + 0.9 * F, padL: padL };
  });

  /* ----- ma2a-4.5 Exempel 3: C och a ur en graf (grafen står i uppgiften).
   * Båda lägena. */
  window.HANDSKRIFT.registrera('ma2a-expgraf', function (cfg, F) {
    var T = V.mathTools(F), padL = T.padL, y = 60, xx;
    var tanke = V.mkTanke(T), vagg = !!cfg.vagg, ekvOp = V.mkEkvOp(T, vagg);
    var xw = padL + T.adv('3·a^2=12') + 0.9 * F;
    T.str('y=C·a^x', padL, y);
    T.stepEnd();
    tanke(y, [[['Grafen skär y-axeln i 3.']], [['Det är startvärdet.']]]);
    y += 2.4 * F;
    T.str('C=3', padL, y);
    T.stepEnd();
    tanke(y, [[['Grafen går också genom']], [['punkten (2, 12).']]]);
    y += 2.8 * F;
    T.str('3·a^2=12', padL, y);
    T.stepEnd();
    tanke(y, [[['Potensen ska stå ensam. Jag']], [['dividerar båda led med 3.']]]);
    y = ekvOp(y, '/3', xw, '3·a^2=12');
    T.str('a^2=4', padL, y);
    T.stepEnd();
    tanke(y, [[['Jag drar roten ur båda led.']]]);
    y += 2.8 * F;
    y = rotRader(T, F, 'a', '4', '2', padL, y);
    tanke(y, [[['En förändringsfaktor är']], [['positiv. Bara 2 passar.']]]);
    y += 2.6 * F;
    T.str('a=2', padL, y);
    T.stepEnd();
    y += 2.6 * F;
    T.str('y=3·2^x', padL, y);
    T.stepEnd();
    y += 2.4 * F;
    svar(T, 'Svar: y=3·2^x', padL, y);
    return { acts: T.acts, contentW: 620, lastBase: y + 0.9 * F, padL: padL, ekvval: 1 };
  });

  /* ----- ma2a-4.5 Exempel 4: förändringsfaktorn ur två värden. Båda lägena. */
  window.HANDSKRIFT.registrera('ma2a-tvavarden', function (cfg, F) {
    var T = V.mathTools(F), padL = T.padL, y;
    var tanke = V.mkTanke(T), vagg = !!cfg.vagg, ekvOp = V.mkEkvOp(T, vagg);
    var rad = '12 000·a^8=18 000', xw = padL + T.adv(rad) + 0.9 * F;
    y = npBokstav(T, F, 'a)', 182);
    tanke(y - 2.2 * F, [[['Startvärdet är 12 000. Från']], [['2014 till 2022 är det 8 år.']]]);
    T.str(rad, padL, y);
    T.stepEnd();
    tanke(y, [[['Potensen ska stå ensam. Jag']], [['dividerar båda led med 12 000.']]]);
    y = ekvOp(y, '/12 000', xw, rad);
    T.str('a^8=1,5', padL, y);
    T.stepEnd();
    tanke(y, [[['Jag drar åttonderoten ur båda']], [['led. En förändringsfaktor']], [['är alltid positiv.']]]);
    y += 2.9 * F;
    rotNRad(T, F, 'a', 0, 8, '1,5', y);
    tanke(y, [[['Jag skriver roten som en potens']], [['på räknaren, med parentes']], [['runt exponenten 1/8.']]]);
    y += 2.6 * F;
    T.str('a≈1,052', padL, y);
    T.stepEnd();
    y += 2.6 * F;
    T.str('105,2 %-100 %=5,2 %', padL, y);
    T.stepEnd();
    y += 2.4 * F;
    svar(T, 'Svar: Cirka 5,2 % per år', padL, y);

    y = npBokstav(T, F, 'b)', y + 3.4 * F);
    T.str('2030-2014=16', padL, y);
    T.stepEnd();
    tanke(y, [[['Efter 16 år är exponenten 16.']], [['Jag räknar med det oavrundade']], [['värdet på förändringsfaktorn.']]]);
    y += 2.6 * F;
    T.str('y=12 000·a^1^6', padL, y);
    T.stepEnd();
    y += 2.4 * F;
    T.str('y≈27 000', padL, y);
    T.stepEnd();
    y += 2.4 * F;
    svar(T, 'Svar: Cirka 27 000 kr', padL, y);
    return { acts: T.acts, contentW: 620, lastBase: y + 0.9 * F, padL: padL, ekvval: 1 };
  });

  /* ----- ma2a-4.6 Exempel 1: läs av i grafen till y = 2^x (figuren står i uppgiften). */
  window.HANDSKRIFT.registrera('ma2a-exp2x', function (cfg, F) {
    var T = V.mathTools(F), padL = T.padL, y, xx, tanke = V.mkTanke(T);
    var f = function (x) { return Math.pow(2, x); };
    /* uppgiftens graf: y = 2^x för x från -2 till 3 */
    var A = k2axlar(T, F, { ox: 189, oy: 351, u: 27, xmin: -4, xmax: 6, ymin: 0, ymax: 8, xsc: 1, ysc: 1,
      xs: [-4, -2, 2, 4, 6], ys: k2steg(1, 8, 1), xt: [], yt: k2steg(1, 8, 1) });
    /* 2 rutor per enhet på x-axeln, 1 ruta per enhet på y-axeln */
    V.forritad(T, function () {
      A.rita();
      [-2, -1, 1, 2, 3].forEach(function (v) {
        var s = (v < 0 ? '-' : '') + Math.abs(v);
        T.str(s, A.X(2 * v) - T.adv(s, 0.45) / 2, A.oy + 0.83 * F, null, 0.45);
      });
      A.curve(function (r) { return f(r / 2); }, -4, 6);
    });
    y = npBokstav(T, F, 'a)', A.oy + 2.6 * F) - 1.9 * F;
    tanke(y, [[['Jag går från 4 på y-axeln']], [['till grafen och ned.']]]);
    A.guides(4, 4);
    y += 2.6 * F;
    T.str('x=2', padL, y);
    T.stepEnd();
    y += 2.6 * F;
    k2rubrik(T, F, 'Kontroll', padL, y);
    T.str('2^2=4', padL, y);
    T.stepEnd();
    y += 2.4 * F;
    svar(T, 'Svar: x=2', padL, y);

    y = npBokstav(T, F, 'b)', y + 3.2 * F) - 1.9 * F;
    tanke(y, [[['Höjden 0,5 har grafen']], [['till vänster om y-axeln.']]]);
    A.guides(-2, 0.5);
    y += 2.6 * F;
    T.str('x=-1', padL, y);
    T.stepEnd();
    y += 3.2 * F;
    k2rubrik(T, F, 'Kontroll', padL, y - 0.6 * F);
    xx = T.str('2^-^1=', padL, y);
    xx = T.fracH('1', '2', xx, y);
    T.str('=0,5', xx, y);
    T.stepEnd();
    y += 2.8 * F;
    svar(T, 'Svar: x=-1', padL, y);

    y = npBokstav(T, F, 'c)', y + 3.2 * F) - 1.9 * F;
    tanke(y, [[['2² = 4 och 2³ = 8. Svaret ska']], [['ligga mellan 2 och 3.']]]);
    A.guides(2 * Math.log(5) / Math.LN2, 5);
    y += 2.6 * F;
    T.str('x≈2,3', padL, y);
    T.stepEnd();
    y += 2.4 * F;
    svar(T, 'Svar: x≈2,3', padL, y);
    return { acts: T.acts, contentW: 620, lastBase: y + 0.9 * F, padL: padL };
  });

  /* ----- ma2a-4.6 Exempel 2: prövning, 1,3^x = 75. */
  window.HANDSKRIFT.registrera('ma2a-expprov', function (cfg, F) {
    var T = V.mathTools(F), padL = T.padL, y = 190, tanke = V.mkTanke(T);
    var xc = padL + T.adv('1,3^1^6^,^4^5≈74,9') + 1.6 * F;
    function rad(vl, kom) { T.str(vl, padL, y); T.str(kom, xc, y, BLUE); T.stepEnd(); }
    k2rubrik(T, F, 'Provar med heltal', padL, y);
    rad('1,3^1^0≈13,8', 'för litet');
    y += 2.2 * F;
    rad('1,3^2^0≈190,0', 'för stort');
    tanke(y, [[['75 är närmare 13,8 än 190. Jag']], [['provar ett tal mellan 10 och 20.']]]);
    y += 2.4 * F;
    rad('1,3^1^6≈66,5', 'för litet');
    y += 2.2 * F;
    rad('1,3^1^7≈86,5', 'för stort');
    tanke(y, [[['Lösningen ligger mellan']], [['16 och 17.']]]);
    y += 3.4 * F;
    k2rubrik(T, F, 'Provar med en decimal', padL, y);
    rad('1,3^1^6^,^4≈73,9', 'för litet');
    y += 2.2 * F;
    rad('1,3^1^6^,^5≈75,9', 'för stort');
    tanke(y, [[['16,4 eller 16,5? Jag provar']], [['mitt emellan.']]]);
    y += 2.4 * F;
    rad('1,3^1^6^,^4^5≈74,9', 'för litet');
    tanke(y, [[['Lösningen är större än 16,45.']], [['Då avrundar jag till 16,5.']]]);
    y += 2.6 * F;
    svar(T, 'Svar: x≈16,5', padL, y);
    return { acts: T.acts, contentW: 620, lastBase: y + 0.9 * F, padL: padL };
  });

  /* ----- ma2a-4.6 Exempel 3: när nås gränsen? GeoGebra (13 varianter). */
  window.HANDSKRIFT.registrera('ma2a-expggb', function (cfg, F) {
    var d = variant(EXPGGB, cfg);
    var T = V.mathTools(F), padL = T.padL, y = 125, tanke = V.mkTanke(T);
    var ekv = d.C + '·' + d.a + '^x=' + d.G;
    T.str('a)', padL, y);
    T.stepEnd();
    tanke(y, [[[(d.okn ? 'En ökning med ' : 'En minskning med ') + d.pr + ' %:']], [[d.okn ? 'jag lägger till ' + d.pr + ' %.' : 'jag drar bort ' + d.pr + ' %.']]]);
    y += 2.2 * F;
    T.str('a=' + d.fakt, padL, y);
    T.stepEnd();
    tanke(y, [[['Startvärdet är ' + d.C + '. Jag söker när']], [['värdet är ' + d.G + '.']]]);
    y += 2.8 * F;
    svar(T, 'Svar: ' + ekv, padL, y);

    y = npBokstav(T, F, 'b)', y + 3.4 * F) - 1.9 * F;
    tanke(y, [[['Vänsterledet blir en funktion']], [['och högerledet en annan.']]]);
    y += 7.0 * F;
    y = ggbIn(T, F, padL, y, ['f(x)=' + d.gC + '*' + d.gA + '^x', 'g(x)=' + d.gG, 'Skärning(f, g)']);
    y = ggbUt(T, F, padL, y, 'punkten', ['(' + d.x2 + '; ' + d.G + ')']);
    tanke(y, [[['Punktens '], ['x', 1], ['-koordinat är']], [['lösningen.']]]);
    y += 6.4 * F;
    k2rubrik(T, F, 'Kontroll', padL, y);
    T.str(d.C + '·' + d.a + d.x1.split('').map(function (c) { return '^' + c; }).join('') + '≈' + d.kon, padL, y);
    T.stepEnd();
    y += 2.8 * F;
    svar(T, 'Svar: Efter cirka ' + d.x1 + ' ' + d.t, padL, y);
    return { acts: T.acts, contentW: 640, lastBase: y + 0.9 * F, padL: padL };
  });

  /* ----- ma2a-4.6 Exempel 4: koffein, hälften kvar. Båda lägena. */
  window.HANDSKRIFT.registrera('ma2a-koffein', function (cfg, F) {
    var T = V.mathTools(F), padL = T.padL, y;
    var tanke = V.mkTanke(T), vagg = !!cfg.vagg, ekvOp = V.mkEkvOp(T, vagg);
    var rad = '100·0,87^x=50', xw = padL + T.adv(rad) + 0.9 * F;
    T.str('a)', padL, 60);
    T.stepEnd();
    tanke(60, [[['En minskning med 13 %:']], [['jag drar bort 13 %.']]]);
    y = 60 + 6.4 * F;
    T.str('a=100 %-13 %=0,87', padL, y);
    T.stepEnd();
    tanke(y, [[['Hälften av 100 mg är 50 mg.']]]);
    y += 2.6 * F;
    T.str(rad, padL, y);
    T.stepEnd();
    y = ekvOp(y, '/100', xw, rad);
    T.str('0,87^x=0,5', padL, y);
    T.stepEnd();
    y += 3.6 * F;
    y = ggbIn(T, F, padL, y, ['f(x)=0.87^x', 'g(x)=0.5', 'Skärning(f, g)']);
    y = ggbUt(T, F, padL, y, 'punkten', ['(4,98; 0,5)']);
    y += 2.8 * F;
    svar(T, 'Svar: Efter cirka 5,0 timmar', padL, y);

    y = npBokstav(T, F, 'b)', y + 3.4 * F) - 1.9 * F;
    tanke(y, [[['Hälften av 40 mg är 20 mg.']]]);
    y += 2.4 * F;
    T.str('40·0,87^x=20', padL, y);
    T.stepEnd();
    y = ekvOp(y, '/40', xw, '40·0,87^x=20');
    T.str('0,87^x=0,5', padL, y);
    T.stepEnd();
    y += 3.0 * F;
    k2rubrik(T, F, 'Samma ekvation som i a)', padL, y);
    T.str('Det tar lika lång tid.', padL, y);
    T.stepEnd();
    return { acts: T.acts, contentW: 640, lastBase: y + 0.9 * F, padL: padL, ekvval: 1 };
  });

  /* ----- ma2a-4.7 Exempel 1: linjär, exponentiell eller potensmodell. 13 varianter. */
  var TREMOD = {
    standard: { k: '25', m: '60', at: '25 kr till för varje kilometer', per: 'varje år', fakt: '100 %+3 %=1,03', C: '5 000', a: '1,03', cp: 'Arean är x²', pot: '20x^2' },
    barn: { k: '5', m: '40', at: '5 böcker till varje månad', per: 'varje år', fakt: '100 %+4 %=1,04', C: '90', a: '1,04', cp: 'Bottenarean är x²', pot: '0,3x^2' },
    bygg: { k: '600', m: '800', at: '600 kr till för varje dag', per: 'varje år', fakt: '100 %+5 %=1,05', C: '90', a: '1,05', cp: 'Arean är x²', pot: '0,1x^2' },
    el: { k: '650', m: '500', at: '650 kr till för varje timme', per: 'varje år', fakt: '100 %+6 %=1,06', C: '4 000', a: '1,06', cp: 'Strömmen i kvadrat är x²', pot: '2x^2' },
    fordon: { k: '80', m: '150', at: '80 kr till för varje timme', per: 'varje år', fakt: '100 %-12 %=0,88', C: '90 000', a: '0,88', cp: 'Hastigheten i kvadrat är x²', pot: '0,005x^2' },
    frisor: { k: '20', m: '24 000', at: '20 kr till för varje produkt', per: 'varje år', fakt: '100 %+3 %=1,03', C: '12 000', a: '1,03', cp: 'Arean är x²', pot: '900x^2' },
    handel: { k: '40', m: '300', at: '40 kr till för varje paket', per: 'varje månad', fakt: '100 %+6 %=1,06', C: '800', a: '1,06', cp: 'Arean är x²', pot: '700x^2' },
    hotell: { k: '250', m: '2 000', at: '250 kr till för varje deltagare', per: 'varje år', fakt: '100 %+4 %=1,04', C: '1 100', a: '1,04', cp: 'Arean är x²', pot: '120x^2' },
    industri: { k: '12', m: '1 500', at: '12 kr till för varje detalj', per: 'varje år', fakt: '100 %-5 %=0,95', C: '600', a: '0,95', cp: 'Volymen är x³', pot: '7,8x^3' },
    natur: { k: '0,5', m: '2', at: '0,5 m³ till varje timme', per: 'varje år', fakt: '100 %+4 %=1,04', C: '5 000', a: '1,04', cp: 'Arean är x²', pot: '0,8x^2' },
    restaurang: { k: '140', m: '500', at: '140 kr till för varje person', per: 'varje månad', fakt: '100 %+10 %=1,1', C: '2 000', a: '1,1', cp: 'Arean är x²', pot: '35x^2' },
    vvs: { k: '700', m: '600', at: '700 kr till för varje timme', per: 'varje år', fakt: '100 %+7 %=1,07', C: '120', a: '1,07', cp: 'Volymen är x³', pot: '1 000x^3' },
    vard: { k: '-120', m: '1 000', at: '120 ml mindre varje timme', per: 'varje timme', fakt: '100 %-15 %=0,85', C: '80', a: '0,85', cp: 'Längden i kvadrat är x²', pot: '22x^2' }
  };

  window.HANDSKRIFT.registrera('ma2a-tremodeller', function (cfg, F) {
    var d = variant(TREMOD, cfg);
    var T = V.mathTools(F), padL = T.padL, y = 125, tanke = V.mkTanke(T);
    T.str('a)', padL, y);
    T.stepEnd();
    tanke(y, [[['Ändringen är lika stor varje gång:']], [[d.at + '.']]]);
    y += 2.2 * F;
    T.str('k=' + d.k + '   m=' + d.m, padL, y);
    T.stepEnd();
    y += 2.6 * F;
    y = k5svar(T, F, ['Svar: Linjär,', 'y=' + d.k + 'x+' + d.m], padL, y);

    y = npBokstav(T, F, 'b)', y + 3.4 * F) - 1.9 * F;
    tanke(y, [[['Samma procent ' + d.per + '.']], [['Då är modellen exponentiell.']]]);
    y += 2.2 * F;
    T.str('a=' + d.fakt, padL, y);
    T.stepEnd();
    y += 2.6 * F;
    y = k5svar(T, F, ['Svar: Exponentiell,', 'y=' + d.C + '·' + d.a + '^x'], padL, y);

    y = npBokstav(T, F, 'c)', y + 3.4 * F) - 1.9 * F;
    tanke(y, [[[d.cp + '.']], [['x', 1], [' står i basen: potensmodell.']]]);
    y += 2.4 * F;
    y = k5svar(T, F, ['Svar: Potensmodell,', 'y=' + d.pot], padL, y);
    return { acts: T.acts, contentW: 640, lastBase: y + 0.9 * F, padL: padL };
  });

  /* ----- ma2a-4.7 Exempel 2: skillnader och kvoter i en tabell. */
  window.HANDSKRIFT.registrera('ma2a-modelltabell', function (cfg, F) {
    var T = V.mathTools(F), padL = T.padL, y = 125, xx, tanke = V.mkTanke(T);
    T.str('a)', padL, y);
    T.stepEnd();
    tanke(y, [[['Jag börjar med skillnaden:']], [['varje värde minus värdet före.']]]);
    y += 3.0 * F;
    k2rubrik(T, F, 'Skillnaden', padL, y);
    ['260-200=60', '319-260=59', '381-319=62'].forEach(function (r, i) {
      if (i) y += 2.0 * F;
      T.str(r, padL, y);
      T.stepEnd();
    });
    tanke(y, [[['Ungefär 60 varje gång:']], [['linjär modell.']]]);
    y += 2.4 * F;
    T.str('k=60   m=200', padL, y);
    T.stepEnd();
    y += 2.6 * F;
    svar(T, 'Svar: Linjär, y=60x+200', padL, y);

    y = npBokstav(T, F, 'b)', y + 3.4 * F) - 1.9 * F;
    y += 3.0 * F;
    k2rubrik(T, F, 'Skillnaden', padL, y);
    ['260-200=60', '339-260=79'].forEach(function (r, i) {
      if (i) y += 2.0 * F;
      T.str(r, padL, y);
      T.stepEnd();
    });
    tanke(y, [[['Inte lika. Jag räknar kvoten:']], [['varje värde delat med värdet före.']]]);
    y += 4.0 * F;
    k2rubrik(T, F, 'Kvoten', padL, y - 0.6 * F);
    [['260', '200', '=1,3'], ['339', '260', '≈1,30'], ['440', '339', '≈1,30']].forEach(function (r, i) {
      if (i) y += 3.1 * F;
      xx = T.fracH(r[0], r[1], padL, y);
      T.str(r[2], xx + 0.2 * F, y);
      T.stepEnd();
    });
    y += 1.0 * F;
    tanke(y, [[['Ungefär 1,3 varje gång:']], [['exponentiell modell.']]]);
    y += 2.6 * F;
    T.str('C=200   a=1,3', padL, y);
    T.stepEnd();
    y += 2.6 * F;
    svar(T, 'Svar: Exponentiell, y=200·1,3^x', padL, y);
    return { acts: T.acts, contentW: 640, lastBase: y + 0.9 * F, padL: padL };
  });

  /* ----- ma2a-4.7 Exempel 3: granska modellen för granen. */
  window.HANDSKRIFT.registrera('ma2a-granen', function (cfg, F) {
    var T = V.mathTools(F), padL = T.padL, y = 125, tanke = V.mkTanke(T);
    T.str('a)', padL, y);
    T.stepEnd();
    y += 3.0 * F;
    k2rubrik(T, F, 'Sätter in t=5', padL, y);
    T.str('h=0,30·1,4^5', padL, y);
    T.stepEnd();
    y += 2.2 * F;
    T.str('h≈1,6', padL, y);
    T.stepEnd();
    y += 2.6 * F;
    svar(T, 'Svar: Cirka 1,6 m', padL, y);

    y = npBokstav(T, F, 'b)', y + 3.4 * F) - 1.9 * F;
    y += 3.0 * F;
    k2rubrik(T, F, 'Sätter in t=25', padL, y);
    T.str('h=0,30·1,4^2^5', padL, y);
    T.stepEnd();
    y += 2.2 * F;
    T.str('h≈1 350', padL, y);
    T.stepEnd();
    y += 2.6 * F;
    svar(T, 'Svar: Cirka 1 350 m', padL, y);

    y = npBokstav(T, F, 'c)', y + 3.4 * F) - 1.9 * F;
    tanke(y, [[['De högsta granarna i Sverige']], [['är ungefär 50 m.']]]);
    y += 2.4 * F;
    y = k2svarRader(T, ['Svar: Nej, höjden är orimlig.', 'Granen kan inte växa med', '40 % per år hela tiden.'], padL, y, F);
    return { acts: T.acts, contentW: 620, lastBase: y + 0.9 * F, padL: padL };
  });

  /* ----- ma2a-4.7 Exempel 4: elbilarna, linjär och exponentiell modell. Båda lägena. */
  window.HANDSKRIFT.registrera('ma2a-elbilar', function (cfg, F) {
    var T = V.mathTools(F), padL = T.padL, y = 60, xx;
    var tanke = V.mkTanke(T), vagg = !!cfg.vagg, ekvOp = V.mkEkvOp(T, vagg);
    var rad = '400·a^4=900', xw = padL + T.adv(rad) + 0.9 * F;
    T.str('a)', padL, y);
    T.stepEnd();
    tanke(y, [[['Antalet ökar med']], [['900 − 400 = 500 på 4 år.']]]);
    y += 6.6 * F;
    xx = T.str('k=', padL, y);
    xx = T.fracH('500', '4', xx, y);
    T.str('=125', xx, y);
    T.stepEnd();
    y += 2.8 * F;
    svar(T, 'Svar: y=125x+400', padL, y);

    y = npBokstav(T, F, 'b)', y + 3.4 * F) - 1.9 * F;
    tanke(y, [[['Startvärdet är 400. År 2024 är']], [['x', 1], [' = 4 och '], ['y', 1], [' = 900.']]]);
    y += 2.4 * F;
    T.str(rad, padL, y);
    T.stepEnd();
    y = ekvOp(y, '/400', xw, rad);
    T.str('a^4=2,25', padL, y);
    T.stepEnd();
    y += 3.8 * F;
    k2rubrik(T, F, 'Drar fjärderoten ur båda led', padL, y - 0.3 * F);
    rotNRad(T, F, 'a', false, '4', '2,25', y);
    y += 2.4 * F;
    T.str('a≈1,225', padL, y);
    T.stepEnd();
    y += 2.6 * F;
    svar(T, 'Svar: y=400·1,225^x', padL, y);

    y = npBokstav(T, F, 'c)', y + 3.4 * F) - 1.9 * F;
    y += 3.0 * F;
    k2rubrik(T, F, 'Linjär modell, x=10', padL, y);
    T.str('y=125·10+400=1 650', padL, y);
    T.stepEnd();
    tanke(y, [[['Nu räknar jag med det']], [['oavrundade värdet på '], ['a', 1], ['.']]]);
    y += 3.6 * F;
    k2rubrik(T, F, 'Exponentiell modell, x=10', padL, y);
    T.str('y=400·a^1^0', padL, y);
    T.stepEnd();
    y += 2.2 * F;
    T.str('y≈3 038', padL, y);
    T.stepEnd();
    y += 2.8 * F;
    y = k2svarRader(T, ['Svar: Linjär: cirka 1 700 elbilar.', 'Exponentiell: cirka 3 000 elbilar.'], padL, y, F);
    return { acts: T.acts, contentW: 620, lastBase: y + 0.9 * F, padL: padL, ekvval: 1 };
  });

  /* ================= ma2a-5.1–5.2: lägesmått och spridningsmått ================= */

  /* Skriver värdena i en lista med komma emellan och ringar in värdet med
   * index ring (blått). Returnerar x efter sista värdet. */
  function k6lista(T, F, v, x, y, ring, sc) {
    sc = sc || 1;
    var i, x0, xx = x, rings = [];
    for (i = 0; i < v.length; i++) {
      var rg = ring && ring.indexOf(i) >= 0;
      if (rg) xx += 0.35 * F;
      x0 = xx;
      xx = T.str(String(v[i]), xx, y, null, sc);
      if (rg) { rings.push([x0 - 0.1 * F, xx + 0.1 * F, y, F]); xx += 0.35 * F; }
      if (i < v.length - 1) xx = T.str(',', xx, y, null, sc) + 0.5 * F * sc;
    }
    T.stepEnd();
    if (rings.length) { V.substRings(T.acts, rings); T.stepEnd(); }
    return xx;
  }

  /* ----- ma2a-5.1 Exempel 1: med och utan extremvärde (13 varianter). */
  window.HANDSKRIFT.registrera('ma2a-lagevariant', function (cfg, F) {
    var d = variant(LAGEVARIANT, cfg);
    var T = V.mathTools(F), acts = T.acts, padL = T.padL, y = 60, xx;
    var tanke = V.mkTanke(T), sc = d.v[5].length > 4 ? 0.7 : 1;
    y = npBokstav(T, F, 'a)', y);
    tanke(y - 1.2 * F, [[['Medelvärdet är summan']], [['dividerad med antalet, 6.']]]);
    y += 4.8 * F;
    k2rubrik(T, F, 'Summan av de sex värdena är ' + d.S6, padL, y - 0.7 * F);
    xx = T.str('Medelvärdet=', padL, y);
    xx = T.fracH(d.S6, '6', xx, y);
    T.str('=' + d.m6, xx, y);
    T.stepEnd();
    tanke(y + 0.6 * F, [[['Medianen: jag skriver värdena']], [['i ordning. Två står i mitten.']]]);
    y += 5.4 * F;
    k2rubrik(T, F, 'Värdena i storleksordning', padL, y);
    k6lista(T, F, d.v, padL, y, [2, 3], sc);
    y += 3.0 * F;
    xx = T.str('Medianen=', padL, y);
    xx = T.fracH(d.v[2] + '+' + d.v[3], '2', xx, y);
    T.str('=' + d.med6, xx, y);
    T.stepEnd();
    y += 3.2 * F;
    y = k2svarRader(T, ['Svar: Medelvärdet ' + d.m6 + ' ' + d.enh, 'och medianen ' + d.med6 + ' ' + d.enh], padL, y, F);
    y = npBokstav(T, F, 'b)', y + 3.4 * F);
    tanke(y - 1.2 * F, [[['Extremvärdet ' + d.E + ' tas bort.']], [['Nu är det fem värden kvar.']]]);
    y += 4.8 * F;
    k2rubrik(T, F, 'Summan utan extremvärdet', padL, y);
    T.str(d.S6 + '-' + d.E + '=' + d.S5, padL, y);
    T.stepEnd();
    y += 3.0 * F;
    xx = T.str('Medelvärdet=', padL, y);
    xx = T.fracH(d.S5, '5', xx, y);
    T.str('=' + d.m5, xx, y);
    T.stepEnd();
    y += 4.0 * F;
    k2rubrik(T, F, 'Medianen är nu det mittersta värdet', padL, y);
    k6lista(T, F, d.v.slice(0, 5), padL, y, [2], sc);
    y += 2.8 * F;
    y = k2svarRader(T, ['Svar: Medelvärdet ' + d.m5 + ' ' + d.enh, 'och medianen ' + d.med5 + ' ' + d.enh], padL, y, F);
    y = npBokstav(T, F, 'c)', y + 3.4 * F);
    tanke(y - 1.2 * F, [[['Hur mycket ändrades måtten när']], [['ett enda värde togs bort?']]]);
    y += 4.8 * F;
    k2rubrik(T, F, 'Medelvärdet ändras mycket', padL, y);
    T.str('Från ' + d.m6 + ' till ' + d.m5, padL, y);
    T.stepEnd();
    y += 3.6 * F;
    k2rubrik(T, F, 'Medianen ändras lite', padL, y);
    T.str('Från ' + d.med6 + ' till ' + d.med5, padL, y);
    T.stepEnd();
    y += 2.8 * F;
    y = k2svarRader(T, ['Svar: Medianen, eftersom ett', 'extremvärde drar upp medelvärdet'], padL, y, F);
    return { acts: acts, contentW: 620, lastBase: y + 0.9 * F, padL: padL };
  });

  /* ----- ma2a-5.1 Exempel 2: läsa av och räkna med ett histogram. Figuren
   * står i uppgiften och ska bara avläsas, så den ritas inte av. */
  window.HANDSKRIFT.registrera('ma2a-histogram', function (cfg, F) {
    var T = V.mathTools(F), acts = T.acts, padL = T.padL, y = 60, xx;
    var tanke = V.mkTanke(T);
    y = npBokstav(T, F, 'a)', y);
    tanke(y - 1.2 * F, [[['Minst 4 timmar är de två']], [['staplarna till höger.']]]);
    y += 4.8 * F;
    k2rubrik(T, F, 'Adderar höjden på de två staplarna', padL, y);
    T.str('6+3=9', padL, y);
    T.stepEnd();
    y += 2.8 * F;
    svar(T, 'Svar: 9 personer', padL, y);
    y = npBokstav(T, F, 'b)', y + 3.4 * F);
    tanke(y - 1.2 * F, [[['Jag räknar som om alla i en']], [['klass har klassmittens tid.']]]);
    y += 4.8 * F;
    k2rubrik(T, F, 'Klassmitt', padL, y);
    k2rubrik(T, F, 'Antal', padL + 170, y);
    [['1', '3'], ['3', '8'], ['5', '6'], ['7', '3']].forEach(function (r, i) {
      if (i) y += 1.9 * F;
      T.str(r[0], padL, y);
      T.str(r[1], padL + 170, y);
      T.stepEnd();
    });
    tanke(y, [[['3 personer med 1 timme var']], [['ger 3 · 1 timmar, och så vidare.']]]);
    y += 4.8 * F;
    k2rubrik(T, F, 'Summan av alla tider', padL, y);
    T.str('3·1+8·3+6·5+3·7', padL, y);
    T.stepEnd();
    y += 2.4 * F;
    T.str('=3+24+30+21=78', padL, y);
    T.stepEnd();
    y += 3.6 * F;
    y += 0.7 * F;
    k2rubrik(T, F, 'Dividerar med antalet personer, 20', padL, y - 0.7 * F);
    xx = T.str('Medelvärdet=', padL, y);
    xx = T.fracH('78', '20', xx, y);
    T.str('=3,9', xx, y);
    T.stepEnd();
    y += 3.2 * F;
    svar(T, 'Svar: Cirka 3,9 timmar', padL, y);
    y = npBokstav(T, F, 'c)', y + 3.4 * F);
    tanke(y - 1.2 * F, [[['Med 20 värden ligger medianen']], [['mellan det 10:e och det 11:e.']]]);
    y += 4.8 * F;
    k2rubrik(T, F, 'Antalet värden i den första klassen', padL, y);
    T.str('3', padL, y);
    T.stepEnd();
    y += 3.6 * F;
    k2rubrik(T, F, 'Antalet värden i de två första klasserna', padL, y);
    T.str('3+8=11', padL, y);
    T.stepEnd();
    tanke(y, [[['Värde 4 till 11 ligger i den andra']], [['klassen, alltså även 10 och 11.']]]);
    y += 4.0 * F;
    svar(T, 'Svar: I klassen 2≤x<4', padL, y);
    return { acts: acts, contentW: 620, lastBase: y + 0.9 * F, padL: padL };
  });

  /* ----- ma2a-5.1 Exempel 3: från lägesmått till värden. Fem rutor i
   * storleksordning fylls i en i taget. */
  window.HANDSKRIFT.registrera('ma2a-baklanges', function (cfg, F) {
    var T = V.mathTools(F), acts = T.acts, padL = T.padL, y = 285, i;
    var tanke = V.mkTanke(T), w = 3.2 * F, yr = y;
    var ruta = function (n, s, col) { T.str(s, padL + n * w + (w - T.adv(s)) / 2, yr, col); };
    tanke(20, [[['Jag ritar en ruta för varje']], [['resultat, i storleksordning.']]], 0);
    k2rubrik(T, F, 'De fem resultaten, det minsta först', padL, y - 0.5 * F);
    T.line([padL, y - 1.25 * F], [padL + 5 * w, y - 1.25 * F]);
    T.line([padL, y + 0.55 * F], [padL + 5 * w, y + 0.55 * F]);
    for (i = 0; i <= 5; i++) T.line([padL + i * w, y - 1.25 * F], [padL + i * w, y + 0.55 * F]);
    T.stepEnd();
    tanke(y + 0.4 * F, [[['Medianen 115 står i mitten.']], [['Det bästa resultatet står sist.']]]);
    ruta(2, '115');
    T.stepEnd();
    ruta(4, '142');
    T.stepEnd();
    tanke(y + 0.4 * F, [[['Typvärdet 108 finns minst två']], [['gånger. 108 är mindre än 115,']], [['så de står i ruta 1 och 2.']]]);
    ruta(0, '108');
    ruta(1, '108');
    T.stepEnd();
    y += 7.0 * F;
    k2rubrik(T, F, 'Medelvärdet ger summan av alla fem', padL, y);
    T.str('5·120=600', padL, y);
    T.stepEnd();
    y += 3.6 * F;
    k2rubrik(T, F, 'Summan av de fyra som är kända', padL, y);
    T.str('108+108+115+142=473', padL, y);
    T.stepEnd();
    y += 3.6 * F;
    k2rubrik(T, F, 'Det fjärde resultatet', padL, y);
    T.str('600-473=127', padL, y);
    T.stepEnd();
    ruta(3, '127', V.BLUE);
    T.stepEnd();
    tanke(y, [[['127 ligger mellan 115 och 142,']], [['så ordningen stämmer.']]]);
    y += 4.6 * F;
    y = k2svarRader(T, ['Svar: 108, 108, 115, 127', 'och 142 poäng'], padL, y, F);
    return { acts: acts, contentW: 620, lastBase: y + 0.9 * F, padL: padL };
  });

  /* ----- ma2a-5.2 Exempel 1: kvartiler för ett udda och ett jämnt antal. */
  window.HANDSKRIFT.registrera('ma2a-kvartiler', function (cfg, F) {
    var T = V.mathTools(F), acts = T.acts, padL = T.padL, y = 60, xx;
    var tanke = V.mkTanke(T);
    var brakrad = function (pre, num, sv2) {
      xx = T.str(pre, padL, y); xx = T.fracH(num, '2', xx, y); T.str('=' + sv2, xx, y); T.stepEnd();
    };
    y = npBokstav(T, F, 'a)', y);
    tanke(y - 1.2 * F, [[['Först i storleksordning.']], [['Sju värden: det fjärde är mitten.']]]);
    y += 4.8 * F;
    k2rubrik(T, F, 'Medianen är 8', padL, y);
    k6lista(T, F, [2, 4, 5, 8, 9, 13, 14], padL, y, [3]);
    tanke(y, [[['Medianen 8 räknas inte med']], [['i någon av halvorna.']]]);
    y += 4.8 * F;
    k2rubrik(T, F, 'Nedre halvan', padL, y);
    xx = k6lista(T, F, [2, 4, 5], padL, y, [1]);
    T.str('Q_1=4', padL + 270, y);
    T.stepEnd();
    y += 3.6 * F;
    k2rubrik(T, F, 'Övre halvan', padL, y);
    k6lista(T, F, [9, 13, 14], padL, y, [1]);
    T.str('Q_3=13', padL + 270, y);
    T.stepEnd();
    y += 3.6 * F;
    k2rubrik(T, F, 'Kvartilavståndet', padL, y);
    T.str('Q_3-Q_1=13-4=9', padL, y);
    T.stepEnd();
    y += 2.8 * F;
    y = k2svarRader(T, ['Svar: Medianen är 8, Q_1=4, Q_3=13', 'och kvartilavståndet 9'], padL, y, F);
    y = npBokstav(T, F, 'b)', y + 3.4 * F);
    tanke(y - 1.2 * F, [[['Åtta värden: medianen ligger']], [['mellan det fjärde och femte.']]]);
    y += 4.8 * F;
    k2rubrik(T, F, 'Värdena i storleksordning', padL, y);
    k6lista(T, F, [3, 5, 7, 8, 10, 13, 15, 20], padL, y, [3, 4]);
    y += 3.0 * F;
    brakrad('Medianen=', '8+10', '9');
    tanke(y + 0.6 * F, [[['Halvorna har fyra värden var.']], [['Två värden står i mitten.']]]);
    y += 5.4 * F;
    k2rubrik(T, F, 'Nedre halvan', padL, y);
    k6lista(T, F, [3, 5, 7, 8], padL, y, [1, 2]);
    y += 3.0 * F;
    brakrad('Q_1=', '5+7', '6');
    y += 4.2 * F;
    k2rubrik(T, F, 'Övre halvan', padL, y);
    k6lista(T, F, [10, 13, 15, 20], padL, y, [1, 2]);
    y += 3.0 * F;
    brakrad('Q_3=', '13+15', '14');
    y += 4.2 * F;
    k2rubrik(T, F, 'Kvartilavståndet', padL, y);
    T.str('Q_3-Q_1=14-6=8', padL, y);
    T.stepEnd();
    y += 2.8 * F;
    y = k2svarRader(T, ['Svar: Medianen är 9, Q_1=6, Q_3=14', 'och kvartilavståndet 8'], padL, y, F);
    return { acts: acts, contentW: 620, lastBase: y + 0.9 * F, padL: padL };
  });

  /* ----- ma2a-5.2 Exempel 2: jämför två lådagram (13 varianter). Figuren
   * står i uppgiften och ska bara avläsas, så den ritas inte av. */
  window.HANDSKRIFT.registrera('ma2a-ladjamfor', function (cfg, F) {
    var d = variant(LADJAMFOR, cfg);
    var T = V.mathTools(F), acts = T.acts, padL = T.padL, y = 60;
    var tanke = V.mkTanke(T);
    var par = function (a, b) {
      T.str('A: ' + a, padL, y); T.stepEnd(); y += 2.2 * F; T.str('B: ' + b, padL, y); T.stepEnd();
    };
    y = npBokstav(T, F, 'a)', y);
    tanke(y - 1.2 * F, [[['Medianen är strecket']], [['inne i lådan.']]]);
    y += 4.8 * F;
    k2rubrik(T, F, 'Läser av medianen', padL, y);
    par(d.A[2], d.B[2]);
    y += 2.8 * F;
    y = k2svarRader(T, ['Svar: ' + d.A[2] + ' ' + d.enh + ' för A', 'och ' + d.B[2] + ' ' + d.enh + ' för B'], padL, y, F);
    y = npBokstav(T, F, 'b)', y + 3.4 * F);
    tanke(y - 1.2 * F, [[['Lådan börjar vid nedre kvartilen']], [['och slutar vid den övre.']]]);
    y += 4.8 * F;
    k2rubrik(T, F, 'Kvartilavståndet är Q_3-Q_1', padL, y);
    par(d.A[3] + '-' + d.A[1] + '=' + d.kA, d.B[3] + '-' + d.B[1] + '=' + d.kB);
    y += 2.8 * F;
    y = k2svarRader(T, ['Svar: ' + d.kA + ' ' + d.enh + ' för A', 'och ' + d.kB + ' ' + d.enh + ' för B'], padL, y, F);
    y = npBokstav(T, F, 'c)', y + 3.4 * F);
    tanke(y - 1.2 * F, [[['Kvartilavståndet är störst för B.']], [['Jag jämför variationsbredden också.']]]);
    y += 4.8 * F;
    k2rubrik(T, F, 'Största värdet minus minsta värdet', padL, y);
    par(d.A[4] + '-' + d.A[0] + '=' + d.vA, d.B[4] + '-' + d.B[0] + '=' + d.vB);
    y += 2.8 * F;
    y = k2svarRader(T, ['Svar: ' + d.cs + ', eftersom', 'båda måtten är störst där'], padL, y, F);
    y = npBokstav(T, F, 'd)', y + 3.4 * F);
    tanke(y - 1.2 * F, [[[d.B[1] + ' är nedre kvartilen för B. Till']], [['höger om den ligger tre delar.']]]);
    y += 4.8 * F;
    k2rubrik(T, F, 'Varje del innehåller ungefär 25 %', padL, y);
    T.str('3·25 %=75 %', padL, y);
    T.stepEnd();
    y += 2.8 * F;
    svar(T, 'Svar: Ungefär 75 %', padL, y);
    return { acts: acts, contentW: 620, lastBase: y + 0.9 * F, padL: padL };
  });

  /* ----- ma2a-5.2 Exempel 3: percentiler. */
  window.HANDSKRIFT.registrera('ma2a-percentil', function (cfg, F) {
    var T = V.mathTools(F), acts = T.acts, padL = T.padL, y = 60;
    var tanke = V.mkTanke(T);
    y = npBokstav(T, F, 'a)', y);
    tanke(y - 1.2 * F, [[['Percentilen säger hur många']], [['procent som är mindre.']]]);
    y += 4.4 * F;
    y = k2svarRader(T, ['Svar: 75 % av hoppen är kortare', 'än Elias hopp'], padL, y, F);
    y = npBokstav(T, F, 'b)', y + 3.4 * F);
    tanke(y - 1.2 * F, [[['Hur många hopp är']], [['10 % av 20 hopp?']]]);
    y += 4.8 * F;
    k2rubrik(T, F, 'Antalet hopp', padL, y);
    T.str('0,10·20=2', padL, y);
    T.stepEnd();
    y += 3.8 * F;
    k2rubrik(T, F, 'De två längsta hoppen (cm)', padL, y);
    T.str('452 och 470', padL, y);
    T.stepEnd();
    tanke(y, [[['Det kortaste av de två']], [['är gränsen.']]]);
    y += 4.4 * F;
    svar(T, 'Svar: 452 cm', padL, y);
    return { acts: acts, contentW: 620, lastBase: y + 0.9 * F, padL: padL };
  });

  /* ----- ma2a-5.2 Exempel 4: medelvärde, median och variationsbredd ger
   * den lättaste och den tyngsta hunden. Båda lägena. */
  window.HANDSKRIFT.registrera('ma2a-hundar', function (cfg, F) {
    var T = V.mathTools(F), padL = T.padL, y = 240;
    var tanke = V.mkTanke(T), ekvOp = V.mkEkvOp(T, !!cfg.vagg);
    var xw = padL + T.adv('x+(x+20)=52') + 0.9 * F;
    tanke(20, [[['Medelvärdet ger summan']], [['av alla fyra vikterna.']]], 0);
    y = s2rubrad(T, F, y, 'Alla fyra hundarna (kg)', ['4·24=96']);
    tanke(y, [[['Medianen är medelvärdet av']], [['de två mittersta.']]]);
    y = s2rubrad(T, F, y + 4.8 * F, 'De två mittersta', ['2·22=44']);
    y = s2rubrad(T, F, y + 3.6 * F, 'Den lättaste och den tyngsta', ['96-44=52']);
    tanke(y, [[['Den tyngsta väger 20 kg mer']], [['än den lättaste.']]]);
    y += 4.4 * F;
    T.str('x = den lättaste hundens vikt i kg', padL, y, null, 0.62);
    T.stepEnd();
    y += 2.4 * F;
    T.str('x+(x+20)=52', padL, y);
    T.stepEnd();
    y += 2.4 * F;
    T.str('2x+20=52', padL, y);
    T.stepEnd();
    y = s2los(T, ekvOp, y, xw, '2x+20=52', [['-20', '2x=32'], ['/2', 'x=16']]);
    y = s2rubrad(T, F, y + 3.6 * F, 'Den tyngsta hunden', ['16+20=36']);
    y = s2rubrad(T, F, y + 3.6 * F, 'Kontrollerar summan', ['16+44+36=96']);
    y += 2.8 * F;
    y = k2svarRader(T, ['Svar: Den lättaste väger 16 kg', 'och den tyngsta 36 kg'], padL, y, F);
    return s2slut(T, F, y);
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

  /* ----- ma2a-5.3 Exempel 1: ordna efter standardavvikelse utan att beräkna. */
  window.HANDSKRIFT.registrera('ma2a-stdjamfor', function (cfg, F) {
    var T = V.mathTools(F), acts = T.acts, padL = T.padL, y = 190;
    var tanke = V.mkTanke(T);
    var mangd = function (namn, lista, m, avst) {
      k2rubrik(T, F, namn, padL, y);
      k6lista(T, F, lista, padL, y);
      y += 2.2 * F;
      T.str('Medelvärde: ' + m, padL, y);
      T.stepEnd();
      y += 2.2 * F;
      T.str(avst, padL, y);
      T.stepEnd();
    };
    tanke(20, [[['Hur långt från medelvärdet']], [['ligger värdena?']]], 0);
    mangd('Datamängd A', [98, 99, 100, 101, 102], '100', 'Högst 102-100=2 från medelvärdet');
    y += 4.4 * F;
    mangd('Datamängd B', [10, 20, 30, 40, 50], '30', 'Högst 50-30=20 från medelvärdet');
    y += 4.4 * F;
    mangd('Datamängd C', [7, 7, 7, 7, 7], '7', 'Alla lika: standardavvikelsen är 0');
    tanke(y, [[['Värdena i A är störst,']], [['men de ligger tätt.']]]);
    y += 4.4 * F;
    svar(T, 'Svar: C, A, B', padL, y);
    return { acts: acts, contentW: 620, lastBase: y + 0.9 * F, padL: padL };
  });

  /* ----- ma2a-5.3 Exempel 2: jämna resultat, GeoGebra (13 varianter). */
  window.HANDSKRIFT.registrera('ma2a-stdvariant', function (cfg, F) {
    var d = variant(STDVARIANT, cfg);
    var T = V.mathTools(F), acts = T.acts, padL = T.padL, y = 60;
    var tanke = V.mkTanke(T);
    y = npBokstav(T, F, 'a)', y);
    tanke(y - 1.2 * F, [[['Jag kontrollerar n först,']], [['så att alla värden är med.']]]);
    y += 4.8 * F;
    k2rubrik(T, F, 'Envariabelanalys i GeoGebra', padL, y);
    T.str('n=8', padL, y);
    T.stepEnd();
    y += 2.4 * F;
    T.str('Medel=' + d.m, padL, y);
    T.stepEnd();
    tanke(y, [[['Frågan gäller just de här']], [['värdena. Då är det σ, inte s.']]]);
    y += 4.8 * F;
    k2rubrik(T, F, 'Hela gruppen är med: läser av σ', padL, y);
    T.str('σ=' + d.sx + ' ≈ ' + d.s, padL, y);
    T.stepEnd();
    y += 2.8 * F;
    y = k2svarRader(T, ['Svar: Medelvärdet ' + d.m + ' ' + d.enh, 'och standardavvikelsen ' + d.s + ' ' + d.enh], padL, y, F);
    y = npBokstav(T, F, 'b)', y + 3.4 * F);
    tanke(y - 1.2 * F, [[['Minst standardavvikelse:']], [['värdena ligger tätast.']]]);
    y += 4.8 * F;
    k2rubrik(T, F, 'Jämför standardavvikelserna', padL, y);
    T.str(d.cmp, padL, y);
    T.stepEnd();
    y += 2.8 * F;
    y = k2svarRader(T, ['Svar: ' + d.svar + ',', 'minst standardavvikelse'], padL, y, F);
    return { acts: acts, contentW: 620, lastBase: y + 0.9 * F, padL: padL };
  });

  /* ----- ma2a-5.3 Exempel 3: stickprov, limporna. */
  window.HANDSKRIFT.registrera('ma2a-stickprov', function (cfg, F) {
    var T = V.mathTools(F), acts = T.acts, padL = T.padL, y = 60;
    var tanke = V.mkTanke(T);
    y = npBokstav(T, F, 'a)', y);
    tanke(y - 1.2 * F, [[['Vägs alla limpor']], [['eller bara några?']]]);
    y += 4.8 * F;
    T.str('6 av 200 limpor vägs: stickprov', padL, y);
    T.stepEnd();
    y += 2.8 * F;
    y = k2svarRader(T, ['Svar: s, eftersom bara en del', 'av limporna undersöks'], padL, y, F);
    y = npBokstav(T, F, 'b)', y + 3.4 * F);
    tanke(y - 1.2 * F, [[['Jag kontrollerar n först,']], [['så att alla värden är med.']]]);
    y += 4.8 * F;
    k2rubrik(T, F, 'Envariabelanalys i GeoGebra', padL, y);
    T.str('n=6', padL, y);
    T.stepEnd();
    y += 2.4 * F;
    T.str('s=6,470... ≈ 6,5', padL, y);
    T.stepEnd();
    y += 2.8 * F;
    svar(T, 'Svar: 6,5 g', padL, y);
    return { acts: acts, contentW: 620, lastBase: y + 0.9 * F, padL: padL };
  });

  /* ----- ma2a-5.3 Exempel 4: alla får mer, eller bara den som tjänar mest. */
  window.HANDSKRIFT.registrera('ma2a-lonehojning', function (cfg, F) {
    var T = V.mathTools(F), acts = T.acts, padL = T.padL, y = 60, xx;
    var tanke = V.mkTanke(T);
    y = npBokstav(T, F, 'a)', y);
    y += 2.4 * F;
    k2rubrik(T, F, 'Lönerna före', padL, y);
    k6lista(T, F, [150, 155, 160, 165, 170], padL, y);
    y += 3.6 * F;
    k2rubrik(T, F, 'Alla får 8 kr mer', padL, y);
    k6lista(T, F, [158, 163, 168, 173, 178], padL, y);
    y += 3.6 * F;
    k2rubrik(T, F, 'Medelvärdet ökar också med 8 kr', padL, y);
    T.str('160+8=168', padL, y);
    T.stepEnd();
    tanke(y, [[['Ligger lönerna längre från']], [['medelvärdet än förut?']]]);
    y += 4.8 * F;
    k2rubrik(T, F, 'Lägsta lönen, avstånd till medelvärdet', padL, y);
    T.str('Före: 160-150=10', padL, y);
    T.stepEnd();
    y += 2.2 * F;
    T.str('Efter: 168-158=10', padL, y);
    T.stepEnd();
    y += 2.8 * F;
    y = k2svarRader(T, ['Svar: Medelvärdet ökar och', 'standardavvikelsen är oförändrad'], padL, y, F);
    y = npBokstav(T, F, 'b)', y + 3.4 * F);
    y += 2.4 * F;
    k2rubrik(T, F, 'Bara den högsta lönen ökar, 170+30=200', padL, y);
    k6lista(T, F, [150, 155, 160, 165, 200], padL, y);
    y += 4.4 * F;
    k2rubrik(T, F, 'Medelvärdet efter höjningen', padL, y - 0.7 * F);
    xx = T.fracH('150+155+160+165+200', '5', padL, y);
    T.str('=166', xx, y);
    T.stepEnd();
    tanke(y + 0.6 * F, [[['Nu jämför jag avståndet']], [['för den högsta lönen.']]]);
    y += 5.4 * F;
    k2rubrik(T, F, 'Högsta lönen, avstånd till medelvärdet', padL, y);
    T.str('Före: 170-160=10', padL, y);
    T.stepEnd();
    y += 2.2 * F;
    T.str('Efter: 200-166=34', padL, y);
    T.stepEnd();
    y += 2.8 * F;
    y = k2svarRader(T, ['Svar: Medelvärdet ökar och', 'standardavvikelsen ökar'], padL, y, F);
    return { acts: acts, contentW: 620, lastBase: y + 0.9 * F, padL: padL };
  });

  /* ----- ma2a-5.4 Exempel 1: procentsatserna (13 varianter). */
  window.HANDSKRIFT.registrera('ma2a-normalvariant', function (cfg, F) {
    var d = variant(NORMVARIANT, cfg);
    var T = V.mathTools(F), acts = T.acts, padL = T.padL, y;
    var tanke = V.mkTanke(T), vals = d.v.split('|');
    var pro = function (s, k, dy) { T.str(s, G.X(k) - T.adv(s, 0.42) / 2, G.y0 - dy * G.h, null, 0.42); };
    y = npBokstav(T, F, 'a)', 60);
    tanke(y - 1.2 * F, [[['Medelvärdet under toppen. Sedan']], [['ett steg på ' + d.s + ' ' + d.enh + ' i taget.']]]);
    var G = k7normal(T, F, padL + 300, 400, 92, 120, vals);
    T.str(d.enh, G.X(3.25) - T.adv(d.enh, 0.5), G.y0 + 2.2 * F, null, 0.5);
    [-2, -1, 0, 1, 2].forEach(function (k) { k7lod(T, G, k); });
    pro('34,1 %', -0.5, 0.35);
    pro('34,1 %', 0.5, 0.35);
    pro('13,6 %', -1.5, 0.1);
    pro('13,6 %', 1.5, 0.1);
    pro('2,3 %', -2.55, 0.2);
    pro('2,3 %', 2.55, 0.2);
    T.stepEnd();
    y = G.y0 + 5.2 * F;
    k2rubrik(T, F, 'Mellan ' + vals[1] + ' och ' + vals[4] + ': tre delar', padL, y);
    T.str('34,1 %+34,1 %+13,6 %=81,8 %', padL, y);
    T.stepEnd();
    y += 2.8 * F;
    svar(T, 'Svar: 81,8 %', padL, y);
    y = npBokstav(T, F, 'b)', y + 3.4 * F);
    y += 2.4 * F;
    k2rubrik(T, F, 'Under ' + vals[1] + ': två delar', padL, y);
    T.str('13,6 %+2,3 %=15,9 %', padL, y);
    T.stepEnd();
    y += 2.8 * F;
    svar(T, 'Svar: 15,9 %', padL, y);
    y = npBokstav(T, F, 'c)', y + 3.4 * F);
    tanke(y - 1.2 * F, [[['Andelen från b) i decimalform']], [['är 0,159.']]]);
    y += 4.8 * F;
    k2rubrik(T, F, '15,9 % av ' + d.N, padL, y);
    T.str('0,159·' + d.N + '=' + d.c + d.ung, padL, y);
    T.stepEnd();
    y += 2.8 * F;
    svar(T, 'Svar: Ungefär ' + d.cr + ' ' + d.sak, padL, y);
    return { acts: acts, contentW: 620, lastBase: y + 0.9 * F, padL: padL };
  });

  /* ----- ma2a-5.4 Exempel 2: två maskiner (kurvorna står i uppgiften). */
  window.HANDSKRIFT.registrera('ma2a-tvakurvor', function (cfg, F) {
    var T = V.mathTools(F), acts = T.acts, padL = T.padL, y = 60;
    var tanke = V.mkTanke(T);
    y = npBokstav(T, F, 'a)', y);
    y += 2.4 * F;
    k2rubrik(T, F, 'Läser av rakt under toppen', padL, y);
    T.str('A: 250 g', padL, y);
    T.stepEnd();
    y += 2.2 * F;
    T.str('B: 255 g', padL, y);
    T.stepEnd();
    y += 2.8 * F;
    y = k2svarRader(T, ['Svar: 250 g för maskin A', 'och 255 g för maskin B'], padL, y, F);
    y = npBokstav(T, F, 'b)', y + 3.4 * F);
    tanke(y - 1.2 * F, [[['Vilken kurva är bredast?']], [['Där är vikterna mest utspridda.']]]);
    y += 4.4 * F;
    y = k2svarRader(T, ['Svar: Maskin B, eftersom', 'kurvan är bredare'], padL, y, F);
    y = npBokstav(T, F, 'c)', y + 3.4 * F);
    y += 2.4 * F;
    k2rubrik(T, F, 'Går en standardavvikelse i taget från 250', padL, y);
    T.str('250+3=253', padL, y);
    T.stepEnd();
    y += 2.2 * F;
    T.str('253+3=256', padL, y);
    T.stepEnd();
    tanke(y, [[['Två standardavvikelser. Där']], [['bortom ligger 2,3 %.']]]);
    y += 4.4 * F;
    svar(T, 'Svar: 2,3 %', padL, y);
    return { acts: acts, contentW: 620, lastBase: y + 0.9 * F, padL: padL };
  });

  /* ----- ma2a-5.4 Exempel 3: andra gränser i GeoGebra, mjölkpaketen. */
  window.HANDSKRIFT.registrera('ma2a-normalggb', function (cfg, F) {
    var T = V.mathTools(F), acts = T.acts, padL = T.padL, y = 60;
    var tanke = V.mkTanke(T);
    y = npBokstav(T, F, 'a)', y);
    tanke(y - 1.2 * F, [[['1 012−6=1 006. Gränsen 1 005 ligger']], [['inte på en hel standardavvikelse.']]]);
    y += 4.8 * F;
    k2rubrik(T, F, 'I GeoGebra (GG), öppet åt vänster', padL, y);
    T.str('µ=1 012 och σ=6 i GG', padL, y);
    y += 2.2 * F;
    T.str('med intervallet x≤1 005', padL, y);
    T.stepEnd();
    y += 2.2 * F;
    T.str('ger 0,1217 ≈ 12 %', padL, y);
    T.stepEnd();
    tanke(y, [[['Rimligt: under 1 006 ml']], [['ligger 15,9 %.']]]);
    y += 4.4 * F;
    svar(T, 'Svar: 12 %', padL, y);
    y = npBokstav(T, F, 'b)', y + 3.4 * F);
    tanke(y - 1.2 * F, [[['Nu vet jag andelen, 5 %,']], [['och söker gränsen.']]]);
    y += 4.8 * F;
    k2rubrik(T, F, 'I GeoGebra (GG), öppet åt vänster', padL, y);
    T.str('µ=1 012 och σ=6 i GG', padL, y);
    y += 2.2 * F;
    T.str('med andelen 0,05 under gränsen', padL, y);
    T.stepEnd();
    y += 2.2 * F;
    T.str('ger gränsen 1 002,13... ≈ 1 002', padL, y);
    T.stepEnd();
    y += 2.8 * F;
    svar(T, 'Svar: 1 002 ml', padL, y);
    return { acts: acts, contentW: 620, lastBase: y + 0.9 * F, padL: padL };
  });

  /* ----- ma2a-5.4 Exempel 4: medelvärdet ur en gräns och en andel. */
  window.HANDSKRIFT.registrera('ma2a-normalbak', function (cfg, F) {
    var T = V.mathTools(F), acts = T.acts, padL = T.padL, y;
    var tanke = V.mkTanke(T);
    tanke(20, [[['Var på kurvan ligger']], [['de minsta 2,3 procenten?']]], 0);
    var G = k7normal(T, F, padL + 300, 330, 92, 120, ['500', '', '?', '', '']);
    T.str('g', G.X(3.25) - T.adv('g', 0.5), G.y0 + 2.2 * F, null, 0.5);
    k7lod(T, G, -2);
    k7lod(T, G, 0);
    T.str('2,3 %', G.X(-2.55) - T.adv('2,3 %', 0.42) / 2, G.y0 - 0.2 * G.h, null, 0.42);
    T.stepEnd();
    y = G.y0 + 5.2 * F;
    k2rubrik(T, F, '500 g ligger två standardavvikelser under medelvärdet', padL, y);
    T.str('500+2·4=508', padL, y);
    T.stepEnd();
    y += 3.6 * F;
    k2rubrik(T, F, 'Kontroll', padL, y);
    T.str('508-4-4=500', padL, y);
    T.stepEnd();
    y += 2.8 * F;
    svar(T, 'Svar: 508 g', padL, y);
    return { acts: acts, contentW: 620, lastBase: y + 0.9 * F, padL: padL };
  });

  /* ================= ma2a-5.5 Granska statistik kritiskt ================= */

  /* ----- ma2a-5.5 Exempel 1: vald tidsperiod (diagrammen står i uppgiften
   * och ska bara avläsas, så de ritas inte av). */
  window.HANDSKRIFT.registrera('ma2a-tidsperiod', function (cfg, F) {
    var T = V.mathTools(F), acts = T.acts, padL = T.padL, y = 60, xx;
    var tanke = V.mkTanke(T);
    var del = function (rub1, rad1, rub2, num, den, sv1) {
      y += 4.8 * F;
      k2rubrik(T, F, rub1, padL, y);
      T.str(rad1, padL, y);
      T.stepEnd();
      y += 4.4 * F;
      k2rubrik(T, F, rub2, padL, y - 0.6 * F);
      xx = T.fracH(num, den, padL, y);
      T.str(sv1, xx, y);
      T.stepEnd();
    };
    y = npBokstav(T, F, 'a)', y);
    tanke(y - 1.2 * F, [[['Diagram A visar 400 år 2022']], [['och 500 år 2025.']]]);
    del('Ökningen från 2022 till 2025', '500-400=100', 'Jämför med antalet år 2022', '100', '400', '=0,25=25 %');
    y += 3.2 * F;
    svar(T, 'Svar: 25 %', padL, y);
    y = npBokstav(T, F, 'b)', y + 3.4 * F);
    tanke(y - 1.2 * F, [[['Diagram B visar 1 000 år 2019.']], [['Nu jämför jag med det antalet.']]]);
    del('Minskningen från 2019 till 2025', '1 000-500=500', 'Jämför med antalet år 2019', '500', '1 000', '=0,5=50 %');
    y += 3.2 * F;
    svar(T, 'Svar: 50 %', padL, y);
    y = npBokstav(T, F, 'c)', y + 3.4 * F);
    tanke(y - 1.2 * F, [[['Vad syns i diagram B']], [['men inte i diagram A?']]]);
    y += 4.8 * F;
    y = k2svarRader(T, ['Svar: Åren före 2022 visas inte,', 'och axeln börjar inte på 0'], padL, y, F);
    return { acts: acts, contentW: 620, lastBase: y + 0.9 * F, padL: padL };
  });

  /* ----- ma2a-5.5 Exempel 2: rubriken med procent (13 varianter). */
  window.HANDSKRIFT.registrera('ma2a-missvisande', function (cfg, F) {
    var d = variant(PROCENTVARIANT, cfg);
    var T = V.mathTools(F), acts = T.acts, padL = T.padL, y = 60, xx;
    var tanke = V.mkTanke(T);
    y = npBokstav(T, F, 'a)', y);
    tanke(y - 1.2 * F, [[['Jag jämför årets antal']], [['med förra årets.']]]);
    y += 5.2 * F;
    k2rubrik(T, F, 'Årets antal dividerat med förra årets', padL, y - 0.6 * F);
    xx = T.fracH(d.e, d.f, padL, y);
    T.str('=' + d.kv + '=' + d.kp + ' %', xx, y);
    T.stepEnd();
    y += 4.2 * F;
    k2rubrik(T, F, 'Ökningen', padL, y);
    T.str(d.kp + ' %-100 %=' + d.p + ' %', padL, y);
    T.stepEnd();
    y += 2.8 * F;
    svar(T, 'Svar: Ökningen är ' + d.p + ' %', padL, y);
    y = npBokstav(T, F, 'b)', y + 3.4 * F);
    tanke(y - 1.2 * F, [[['Nu jämför jag antalet']], [['med alla ' + d.n + '.']]]);
    y += 5.2 * F;
    k2rubrik(T, F, 'Andelen förra året', padL, y - 0.6 * F);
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
    y = npBokstav(T, F, 'c)', y + 3.4 * F);
    tanke(y - 1.2 * F, [[['Hur mycket har andelen ökat?']]]);
    y += 4.8 * F;
    k2rubrik(T, F, 'Ökningen i procentenheter', padL, y);
    T.str(d.p2 + '-' + d.p1 + '=' + d.pd, padL, y);
    T.stepEnd();
    tanke(y, [[['Det är lite. När antalen är små']], [['kan ökningen bero på slumpen.']]]);
    y += 4.4 * F;
    y = k2svarRader(T, ['Svar: Ja, rubriken säger inte att', 'det bara gäller ' + d.f + ' och ' + d.e, 'av ' + d.n + ' ' + d.av], padL, y, F);
    return { acts: acts, contentW: 620, lastBase: y + 0.9 * F, padL: padL };
  });

  /* ----- ma2a-5.5 Exempel 3: lika snabba i genomsnitt (kurvorna står i
   * uppgiften). */
  window.HANDSKRIFT.registrera('ma2a-leverans', function (cfg, F) {
    var T = V.mathTools(F), acts = T.acts, padL = T.padL, y = 60;
    var tanke = V.mkTanke(T);
    var rad = function (dy, rub, s) { y += dy * F; if (rub) k2rubrik(T, F, rub, padL, y); T.str(s, padL, y); T.stepEnd(); };
    y = npBokstav(T, F, 'a)', y);
    tanke(y - 1.2 * F, [[['Hur många standardavvikelser']], [['över medelvärdet är 6 dagar?']]]);
    rad(4.8, 'Två standardavvikelser över 5', '5+2·0,5=6');
    tanke(y, [[['Över '], ['µ+2σ', 1], [' ligger 2,3 %.']], [['De kommer för sent.']]]);
    rad(4.8, 'Resten kommer inom 6 dagar', '100 %-2,3 %=97,7 %');
    y += 2.8 * F;
    svar(T, 'Svar: 97,7 %', padL, y);
    y = npBokstav(T, F, 'b)', y + 3.4 * F);
    tanke(y - 1.2 * F, [[['För B är standardavvikelsen']], [['1 dag.']]]);
    rad(4.8, 'En standardavvikelse över 5', '5+1=6');
    rad(3.6, 'Andelen över µ+σ', '13,6 %+2,3 %=15,9 %');
    rad(3.6, 'Resten kommer inom 6 dagar', '100 %-15,9 %=84,1 %');
    y += 2.8 * F;
    svar(T, 'Svar: 84,1 %', padL, y);
    y = npBokstav(T, F, 'c)', y + 3.4 * F);
    tanke(y - 1.2 * F, [[['Medelvärdet är lika stort,']], [['men B är oftare sen.']]]);
    y += 4.8 * F;
    y = k2svarRader(T, ['Svar: Det står inget om', 'spridningen'], padL, y, F);
    return { acts: acts, contentW: 620, lastBase: y + 0.9 * F, padL: padL };
  });

  /* ================= ma2a-6.1 Pythagoras sats ================= */

  /* ----- ma2a-6.1 Exempel 1: katet (jämn rot) och hypotenusa (exakt svar). */
  window.HANDSKRIFT.registrera('ma2a-pythsida', function (cfg, F) {
    var T = V.mathTools(F), acts = T.acts, padL = T.padL, y = 60, xx;
    var tanke = V.mkTanke(T), vagg = !!cfg.vagg, ekvOp = V.mkEkvOp(T, vagg);
    var xw = padL + T.adv('x^2+144=225') + 0.9 * F;
    T.str('a)', padL, y);
    T.stepEnd();
    tanke(200, [[['15 cm är mitt emot den räta']], [['vinkeln, så 15 är hypotenusan.']], [['x', 1], [' är en katet.']]]);
    y += 3.8 * F;
    k2rubrik(T, F, 'Pythagoras sats', padL, y);
    T.str('x^2+12^2=15^2', padL, y);
    T.stepEnd();
    y += 2.4 * F;
    T.str('x^2+144=225', padL, y);
    T.stepEnd();
    tanke(y, [[['x', 1], ['² ska stå ensamt. Jag']], [['subtraherar 144 i båda led.']]]);
    y = ekvOp(y, '-144', xw, 'x^2+144=225');
    T.str('x^2=81', padL, y);
    T.stepEnd();
    tanke(y, [[['Jag drar roten ur båda led.']]]);
    y += 2.6 * F;
    y = rotRader(T, F, 'x', '81', '9', padL, y);
    tanke(y, [[['En längd kan inte vara']], [['negativ. Bara 9 passar.']]]);
    y += 2.6 * F;
    svar(T, 'Svar: x=9 cm', padL, y);

    y += 3.4 * F;
    T.str('b)', padL, y);
    T.stepEnd();
    tanke(y, [[['Nu är '], ['x', 1], [' mitt emot den räta']], [['vinkeln. '], ['x', 1], [' är hypotenusan.']]]);
    y += 3.0 * F;
    k2rubrik(T, F, 'Pythagoras sats', padL, y);
    T.str('x^2=5^2+7^2', padL, y);
    T.stepEnd();
    y += 2.4 * F;
    T.str('x^2=25+49', padL, y);
    T.stepEnd();
    y += 2.4 * F;
    T.str('x^2=74', padL, y);
    T.stepEnd();
    y += 2.8 * F;
    xx = T.str('x=±', padL, y);
    T.rot('74', xx + 0.15 * F, y);
    T.stepEnd();
    tanke(y, [[['Roten ur 74 är inget heltal.']], [['Svaret ska vara exakt, så']], [['rottecknet får stå kvar.']]]);
    y += 2.8 * F;
    xx = T.str('Svar: x=', padL, y);
    xx = T.rot('74', xx + 0.15 * F, y);
    xx = T.str(' cm', xx, y);
    T.underline(xx, y);
    T.stepEnd();
    return { acts: acts, contentW: 620, lastBase: y + 0.9 * F, padL: padL, ekvval: 1 };
  });

  /* ----- ma2a-6.1 Exempel 2: är hörnet rätt? (13 varianter). */
  window.HANDSKRIFT.registrera('ma2a-horn', function (cfg, F) {
    var d = variant(HORNVARIANT, cfg);
    var T = V.mathTools(F), acts = T.acts, padL = T.padL, y = 60;
    var tanke = V.mkTanke(T);
    T.str('a)', padL, y);
    T.stepEnd();
    tanke(185, [[['Jag jämför sidornas kvadrater.']], [['Diagonalen är den längsta sidan.']]]);
    y += 4.3 * F;
    k2rubrik(T, F, 'De två kortaste sidorna', padL, y);
    T.str(d.a + '^2+' + d.b + '^2=' + d.a2 + '+' + d.b2, padL, y);
    T.stepEnd();
    y += 2.4 * F;
    T.str(d.a + '^2+' + d.b + '^2=' + d.s, padL, y);
    T.stepEnd();
    y += 4.3 * F;
    k2rubrik(T, F, 'Den längsta sidan, diagonalen', padL, y);
    T.str(d.m + '^2=' + d.m2, padL, y);
    T.stepEnd();
    y += 2.6 * F;
    T.str(d.m2 + '>' + d.s, padL, y);
    T.stepEnd();
    tanke(y, [[['Diagonalen är för lång för en']], [['rät vinkel. Då har hörnet']], [['öppnat sig för mycket.']]]);
    y += 2.6 * F;
    svar(T, 'Svar: Större än 90°', padL, y);

    y += 3.4 * F;
    T.str('b)', padL, y);
    T.stepEnd();
    tanke(y, [[['Är hörnet rätt är diagonalen '], ['d', 1]], [['hypotenusa. Summan av']], [['kvadraterna har jag redan.']]]);
    y += 3.0 * F;
    k2rubrik(T, F, 'Pythagoras sats', padL, y);
    T.str('d^2=' + d.a + '^2+' + d.b + '^2', padL, y);
    T.stepEnd();
    y += 2.4 * F;
    T.str('d^2=' + d.s, padL, y);
    T.stepEnd();
    tanke(y, [[['Jag drar roten ur båda led.']]]);
    y += 2.8 * F;
    y = rotRader(T, F, 'd', d.s, d.r, padL, y);
    tanke(y, [[['En längd kan inte vara']], [['negativ. Bara ' + d.r + ' passar.']]]);
    y += 2.6 * F;
    svar(T, 'Svar: ' + d.r + ' ' + d.enh, padL, y);
    return { acts: acts, contentW: 620, lastBase: y + 0.9 * F, padL: padL };
  });

  /* ----- ma2a-6.1 Exempel 3: kateterna x och x+4, hypotenusan 20. Båda lägena. */
  window.HANDSKRIFT.registrera('ma2a-pythekvation', function (cfg, F) {
    var T = V.mathTools(F), acts = T.acts, padL = T.padL, y = 190;
    var tanke = V.mkTanke(T), vagg = !!cfg.vagg, ekvOp = V.mkEkvOp(T, vagg), samla = V.mkSamla(T);
    var xw = padL + T.adv('2x^2+8x+16=400') + 0.9 * F, x1, x2, x3, yR, n;
    tanke(30, [[['Den kortaste kateten är '], ['x', 1], ['.']], [['Den andra är 4 cm längre.']]], 0);
    k2rubrik(T, F, 'Pythagoras sats', padL, y);
    T.str('x^2+(x+4)^2=20^2', padL, y);
    T.stepEnd();
    y += 3.4 * F;
    n = regelNot(T, F, KV1, padL, y - 1.45 * F);
    x1 = T.str('x^2', padL, y);
    x2 = T.str('+', x1, y);
    x3 = T.str('x^2', x2, y);
    T.str('+8x+16=400', x3, y);
    regelGom(T, n);
    T.stepEnd();
    yR = y;
    y += 2.6 * F;
    samla(padL, y, [
      { ringar: [[padL, x1, yR], [x2, x3, yR]], skriv: '2x^2' },
      { skriv: '+8x+16=400' }
    ]);
    T.stepEnd();
    tanke(y, [[['Ena ledet ska vara 0 innan']], [['jag använder '], ['pq', 1], ['-formeln.']]]);
    y = ekvOp(y, '-400', xw, '2x^2+8x+16=400');
    T.str('2x^2+8x-384=0', padL, y);
    T.stepEnd();
    tanke(y, [[['Framför '], ['x', 1], ['² ska det stå 1. Jag']], [['dividerar båda led med 2.']]]);
    y = ekvOp(y, '/2', xw, '2x^2+8x-384=0');
    T.str('x^2+4x-192=0', padL, y);
    T.stepEnd();
    y = pqLos(T, F, y, { p: '4', q: '-192', m: '-2', inre: '4+192', v: '196', r: '14', x1: '12', x2: '-16',
      tanke2: [[['Hälften av 4 är 2, och 2² = 4.']], [['Minus (−192) blir plus 192.']]] }, tanke);
    tanke(y, [[['En längd kan inte vara negativ,']], [['så bara '], ['x', 1], [' = 12 passar.']]]);
    y += 2.6 * F;
    T.str('Den andra kateten: 12+4=16', padL, y);
    T.stepEnd();
    tanke(y, [[['Kontroll: 12² + 16² = 400,']], [['och 20² = 400.']]]);
    y += 2.6 * F;
    svar(T, 'Svar: 12 cm och 16 cm', padL, y);
    return { acts: acts, contentW: 660, lastBase: y + 0.9 * F, padL: padL, ekvval: 1 };
  });

  /* ----- ma2a-6.1 Exempel 4: x²+5²=(x+1)², x² försvinner. Båda lägena. */
  window.HANDSKRIFT.registrera('ma2a-pythrep', function (cfg, F) {
    var T = V.mathTools(F), acts = T.acts, padL = T.padL, y = 220;
    var tanke = V.mkTanke(T), vagg = !!cfg.vagg, ekvOp = V.mkEkvOp(T, vagg);
    var xw = padL + T.adv('x^2+25=x^2+2x+1') + 0.9 * F, n;
    tanke(30, [[['Stången är '], ['x', 1], [' m och repet '], ['x', 1], [' + 1 m.']], [['Repet är mitt emot den räta']], [['vinkeln och är hypotenusan.']]], 0);
    k2rubrik(T, F, 'Pythagoras sats', padL, y);
    T.str('x^2+5^2=(x+1)^2', padL, y);
    T.stepEnd();
    y += 3.4 * F;
    n = regelNot(T, F, KV1, padL, y - 1.45 * F);
    T.str('x^2+25=x^2+2x+1', padL, y);
    regelGom(T, n);
    T.stepEnd();
    tanke(y, [[['x', 1], ['² finns i båda led. Jag']], [['subtraherar '], ['x', 1], ['² i båda led.']]]);
    y = ekvOp(y, '-x^2', xw, 'x^2+25=x^2+2x+1');
    T.str('25=2x+1', padL, y);
    T.stepEnd();
    y = ekvOp(y, '-1', xw, '25=2x+1');
    T.str('24=2x', padL, y);
    T.stepEnd();
    y = ekvOp(y, '/2', xw, '24=2x');
    T.str('12=x', padL, y);
    T.stepEnd();
    tanke(y, [[['Kontroll: repet är 13 m.']], [['12² + 5² = 169 och 13² = 169.']]]);
    y += 2.6 * F;
    svar(T, 'Svar: Flaggstången är 12 m hög', padL, y);
    return { acts: acts, contentW: 640, lastBase: y + 0.9 * F, padL: padL, ekvval: 1 };
  });

  /* ================= ma2a-6.2 Avstånd i koordinatsystem ================= */

  function rotUttryck(T, F, start, inre, padL, y) {
    /* T.rot ritar hela rottecknet i ett drag. Är uttrycket långt buktar
     * kroken ut över likhetstecknet, så här får taket en egen stödpunkt. */
    var x = T.str(start, padL, y) + 0.15 * F, iw = T.adv(inre), tak = y - (inre.indexOf('^') < 0 ? 1.02 : 1.24) * F;
    T.acts.push({ kind: 'stroke', pts: [
      [x, y - 0.40 * F], [x + 0.09 * F, y - 0.46 * F],
      [x + 0.20 * F, y + 0.06 * F], [x + 0.38 * F, tak]] });
    T.acts.push({ kind: 'stroke', pts: [
      [x + 0.38 * F, tak], [x + 0.42 * F + iw / 2, tak], [x + 0.56 * F + iw, tak]] });
    T.pause(150);
    T.str(inre, x + 0.46 * F, y);
    return x + 0.46 * F + iw + 0.22 * F;
  }

  /* ----- Hjälpare för 6.2: insättning i avståndsformeln och i
   * mittpunktsformeln. avsPunkter skriver punkterna på en rad med x_1, y_1,
   * x_2, y_2 i blått under. Värdena ringas in när de sätts in, ett i taget
   * (REGEL INSÄTTNING). p = { x1, y1, x2, y2 } som text. */
  var AVSF = '(x_2-x_1)^2+(y_2-y_1)^2';
  function avsRak(T, a, b, col) {
    T.acts.push({ kind: 'stroke', pts: [a, [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2], b], color: col || null });
  }
  function avsPar(v) { return v.charAt(0) === '-' ? '(' + v + ')' : v; }
  function avsPunkter(T, F, y, p) {
    var padL = T.padL, xx, cols = [];
    k2rubrik(T, F, 'Punkterna', padL, y);
    function koord(t) { var x0 = xx; xx = T.str(t, xx, y); cols.push([x0, xx, y, F]); }
    xx = T.str('(', padL, y); koord(p.x1); xx = T.str(', ', xx, y); koord(p.y1);
    xx = T.str(')  och  (', xx, y); koord(p.x2); xx = T.str(', ', xx, y); koord(p.y2);
    T.str(')', xx, y);
    T.stepEnd();
    ['x_1', 'y_1', 'x_2', 'y_2'].forEach(function (t, i) {
      T.str(t, (cols[i][0] + cols[i][1]) / 2 - T.adv(t, 0.62) / 2, y + 1.15 * F, V.BLUE, 0.62);
    });
    T.stepEnd();
    return cols;
  }
  function avsRing(T, box, skriv, x, y) {
    var st = V.substRings(T.acts, [box]), xe = T.str(skriv, x, y);
    V.fadeRings(T.acts, st);
    return xe;
  }
  /* d=√((x2-x1)²+(y2-y1)²) med värdena insatta ett i taget */
  function avsInsatt(T, F, y, p, cols) {
    var delar = [['(', null], [p.x2 + '-', 2], [avsPar(p.x1), 0], [')^2+(', null], [p.y2 + '-', 3], [avsPar(p.y1), 1], [')^2', null]];
    var iw = delar.reduce(function (n, q) { return n + T.adv(q[0]); }, 0), tak = y - 1.24 * F;
    var x = T.str('d=', T.padL, y) + 0.15 * F;
    T.acts.push({ kind: 'stroke', pts: [
      [x, y - 0.40 * F], [x + 0.09 * F, y - 0.46 * F], [x + 0.20 * F, y + 0.06 * F], [x + 0.38 * F, tak]] });
    T.acts.push({ kind: 'stroke', pts: [
      [x + 0.38 * F, tak], [x + 0.42 * F + iw / 2, tak], [x + 0.56 * F + iw, tak]] });
    T.pause(150);
    x += 0.46 * F;
    delar.forEach(function (q) { x = q[1] === null ? T.str(q[0], x, y) : avsRing(T, cols[q[1]], q[0], x, y); });
    T.stepEnd();
  }
  /* x_m=(x_1+x_2)/2 = insatt = svar, tre klick på samma rad */
  function avsMitt(T, F, y, v, a, b, cols, i, slut) {
    var tl = v + '_1+' + v + '_2', w = T.fracW(tl, '2'), x0 = T.str(v + '_m=', T.padL, y), ys = y - 0.34 * F, xx, st;
    /* indexen och y:ets stapel ska gå fria från bråkstrecket */
    T.str(tl, x0 + (w - T.adv(tl)) / 2, ys - 0.42 * F);
    T.pause(130);
    T.acts.push({ kind: 'stroke', pts: V.humanize([[x0, ys], [x0 + w, ys]]) });
    T.pause(130);
    T.str('2', x0 + (w - T.adv('2')) / 2, ys + 1.04 * F);
    xx = x0 + w + 1.5;
    T.stepEnd();
    st = V.substRings(T.acts, [cols[i], cols[i + 2]]);
    xx = T.fracH(a + '+' + b, '2', T.str('=', xx, y), y);
    V.fadeRings(T.acts, st);
    T.stepEnd();
    slut.forEach(function (s, j) {
      xx = T.str('=', xx, y);
      xx = Array.isArray(s) ? T.fracH(s[0], s[1], xx, y) : T.str(s, xx, y);
      if (j === slut.length - 1) T.stepEnd();
    });
  }
  /* Rätvinkliga triangeln mellan två punkter: streckade blå kateter med
   * sina längder och sträckan själv. */
  function avsTriangel(T, F, A, x1, y1, x2, y2, dx, dy) {
    k3streck(T, A, x1, y1, x2, y1);
    T.str(dx, A.X(x1) + 0.68 * (A.X(x2) - A.X(x1)), A.Y(y1) - 8, V.BLUE, 0.62);
    T.pause(200);
    k3streck(T, A, x2, y1, x2, y2);
    T.str(dy, A.X(x2) + 8, (A.Y(y1) + A.Y(y2)) / 2 + 6, V.BLUE, 0.62);
    T.pause(200);
    avsRak(T, [A.X(x1), A.Y(y1)], [A.X(x2), A.Y(y2)], V.BLUE);
    T.stepEnd();
  }

  /* ----- ma2a-6.2 Exempel 1 (koordinatsystemet står i uppgiften). */
  window.HANDSKRIFT.registrera('ma2a-avstand', function (cfg, F) {
    var T = V.mathTools(F), acts = T.acts, padL = T.padL, y, cols;
    var tanke = V.mkTanke(T), p = { x1: '-3', y1: '1', x2: '5', y2: '7' };
    var A = k2axlar(T, F, { ox: 189, oy: 351, u: 27, xmin: -4, xmax: 6, ymin: 0, ymax: 8,
      xs: [-4, -3, -2, -1, 1, 2, 3, 4, 5, 6], ys: k2steg(1, 8, 1), xt: [-4, -3, -2, -1, 1, 2, 3, 4, 5, 6], yt: k2steg(1, 8, 1) });
    V.forritad(T, function () {
      T.str('a)', padL, 60);
      A.rita();
      A.dot(-3, 1); A.dot(5, 7);
      T.str('A', A.X(-3) - 7, A.Y(1) - 10, null, 0.62);
      T.str('B', A.X(5) - 7, A.Y(7) - 10, null, 0.62);
    });
    y = A.oy + 3.2 * F;
    tanke(y, [[['Sträckan är hypotenusa i en']], [['rätvinklig triangel.']]], 0);
    avsTriangel(T, F, A, -3, 1, 5, 7, '8', '6');
    y += 3.2 * F;
    cols = avsPunkter(T, F, y, p);
    y += 5.0 * F;
    k2rubrik(T, F, 'Avståndsformeln', padL, y - 0.2 * F);
    rotUttryck(T, F, 'd=', AVSF, padL, y);
    T.stepEnd();
    tanke(y, [[['Det negativa talet −3 skriver']], [['jag inom parentes.']]]);
    y += 3.0 * F;
    avsInsatt(T, F, y, p, cols);
    tanke(y, [[['5 − (−3) = 5 + 3 = 8. Det']], [['stämmer med figuren.']]]);
    y += 2.8 * F;
    rotUttryck(T, F, 'd=', '8^2+6^2', padL, y);
    T.stepEnd();
    y += 2.8 * F;
    rotUttryck(T, F, 'd=', '64+36', padL, y);
    T.stepEnd();
    y += 2.8 * F;
    rotUttryck(T, F, 'd=', '100', padL, y);
    T.stepEnd();
    y += 2.4 * F;
    T.str('d=10', padL, y);
    T.stepEnd();
    y += 2.6 * F;
    svar(T, 'Svar: 10 l.e.', padL, y);
    y = npBokstav(T, F, 'b)', y + 3.2 * F);
    tanke(y - 0.6 * F, [[['Mitt emellan två tal ligger']], [['deras medelvärde.']]]);
    y += 5.0 * F;
    cols = avsPunkter(T, F, y, p);
    y += 5.2 * F;
    k2rubrik(T, F, 'Medelvärdet av x-koordinaterna', padL, y - 0.6 * F);
    avsMitt(T, F, y, 'x', '-3', '5', cols, 0, [['2', '2'], '1']);
    y += 4.8 * F;
    k2rubrik(T, F, 'Medelvärdet av y-koordinaterna', padL, y - 0.6 * F);
    avsMitt(T, F, y, 'y', '1', '7', cols, 1, [['8', '2'], '4']);
    y += 3.2 * F;
    svar(T, 'Svar: (1, 4)', padL, y);
    return { acts: acts, contentW: 620, lastBase: y + 0.9 * F, padL: padL };
  });

  /* ----- ma2a-6.2 Exempel 2: avstånd på en ritning (13 varianter). Samma
   * koordinatsystem som i uppgiftens figur. */
  window.HANDSKRIFT.registrera('ma2a-ritning', function (cfg, F) {
    var d = variant(RITNING, cfg), n = {};
    ['x1', 'y1', 'x2', 'y2'].forEach(function (k) { n[k] = +d[k]; });
    var T = V.mathTools(F), acts = T.acts, padL = T.padL, y, cols, tanke = V.mkTanke(T);
    var xm = Math.max(n.x2 + 1, 7), ym = n.y2 + 1;
    var A = k2axlar(T, F, { ox: 108, oy: 108 + 27 * (ym + (n.x2 > 9 ? 2 : 1)), u: 27, xmin: 0, xmax: xm, ymin: 0, ymax: ym,
      xs: k2steg(1, xm, 1), ys: k2steg(1, ym, 1), xt: k2steg(1, xm, 1), yt: k2steg(1, ym, 1), xu: d.enh, yu: d.enh });
    V.forritad(T, function () {
      T.str('a)', padL, 60);
      A.rita();
      A.dot(n.x1, n.y1); A.dot(n.x2, n.y2);
      T.str(d.n1, A.X(n.x1) - 6, A.Y(n.y1) + 20, null, 0.5);
      T.str(d.n2, A.X(n.x2) - T.adv(d.n2, 0.5) / 2, A.Y(n.y2) - 10, null, 0.5);
    });
    y = A.oy + 3.4 * F;
    tanke(y, [[['Sträckan är hypotenusa i en']], [['rätvinklig triangel.']]], 0);
    avsTriangel(T, F, A, n.x1, n.y1, n.x2, n.y2, d.dx, d.dy);
    y += 3.2 * F;
    cols = avsPunkter(T, F, y, d);
    y += 5.0 * F;
    k2rubrik(T, F, 'Avståndsformeln', padL, y - 0.2 * F);
    rotUttryck(T, F, 'd=', AVSF, padL, y);
    T.stepEnd();
    y += 3.0 * F;
    avsInsatt(T, F, y, d, cols);
    y += 2.8 * F;
    rotUttryck(T, F, 'd=', d.dx + '^2+' + d.dy + '^2', padL, y);
    T.stepEnd();
    y += 2.8 * F;
    rotUttryck(T, F, 'd=', d.kv, padL, y);
    T.stepEnd();
    y += 2.8 * F;
    rotUttryck(T, F, 'd=', d.s, padL, y);
    T.stepEnd();
    y += 2.4 * F;
    T.str('d≈' + d.d, padL, y);
    T.stepEnd();
    y += 2.6 * F;
    svar(T, 'Svar: ' + d.d + ' ' + d.enh, padL, y);
    y = npBokstav(T, F, 'b)', y + 3.2 * F);
    tanke(y - 0.6 * F, [[['Mitt emellan två tal ligger']], [['deras medelvärde.']]]);
    y += 5.0 * F;
    cols = avsPunkter(T, F, y, d);
    y += 5.2 * F;
    k2rubrik(T, F, 'Medelvärdet av x-koordinaterna', padL, y - 0.6 * F);
    avsMitt(T, F, y, 'x', d.x1, d.x2, cols, 0, [d.mx]);
    y += 4.8 * F;
    k2rubrik(T, F, 'Medelvärdet av y-koordinaterna', padL, y - 0.6 * F);
    avsMitt(T, F, y, 'y', d.y1, d.y2, cols, 1, [d.my]);
    y += 3.2 * F;
    svar(T, 'Svar: ' + d.m, padL, y);
    return { acts: acts, contentW: 620, lastBase: y + 0.9 * F, padL: padL };
  });

  /* ----- ma2a-6.2 Exempel 3: är triangeln rätvinklig? */
  window.HANDSKRIFT.registrera('ma2a-hornkoord', function (cfg, F) {
    var T = V.mathTools(F), acts = T.acts, padL = T.padL, y;
    var tanke = V.mkTanke(T);
    var A = k2axlar(T, F, { ox: 108, oy: 351, u: 27, xmin: 0, xmax: 6, ymin: 0, ymax: 9,
      xs: k2steg(1, 6, 1), ys: k2steg(1, 9, 1), xt: k2steg(1, 6, 1), yt: k2steg(1, 9, 1) });
    V.forritad(T, function () {
      A.rita();
      [[1, 2, 5, 4], [5, 4, 3, 8], [1, 2, 3, 8]].forEach(function (q) {
        avsRak(T, [A.X(q[0]), A.Y(q[1])], [A.X(q[2]), A.Y(q[3])]);
      });
      T.str('A', A.X(1) - 7, A.Y(2) + 22, null, 0.62);
      T.str('B', A.X(5) + 9, A.Y(4) + 6, null, 0.62);
      T.str('C', A.X(3) - 7, A.Y(8) - 9, null, 0.62);
    });
    y = A.oy + 3.6 * F;
    tanke(y, [[['Pythagoras sats handlar om']], [['sidornas kvadrater. Jag']], [['behöver inte dra roten ur.']]], 0);
    y += 5.0 * F;
    k2rubrik(T, F, 'Avståndet i kvadrat', padL, y);
    T.str('d^2=' + AVSF, padL, y);
    T.stepEnd();
    [['Från A till B', 'AB^2=(5-1)^2+(4-2)^2', 'AB^2=4^2+2^2', 'AB^2=16+4=20'],
     ['Från B till C', 'BC^2=(3-5)^2+(8-4)^2', 'BC^2=(-2)^2+4^2', 'BC^2=4+16=20'],
     ['Från A till C', 'AC^2=(3-1)^2+(8-2)^2', 'AC^2=2^2+6^2', 'AC^2=4+36=40']].forEach(function (r) {
      y += 3.8 * F;
      k2rubrik(T, F, r[0], padL, y);
      T.str(r[1], padL, y);
      T.stepEnd();
      y += 2.4 * F;
      T.str(r[2], padL, y);
      T.stepEnd();
      y += 2.4 * F;
      T.str(r[3], padL, y);
      T.stepEnd();
    });
    tanke(y, [[['AC är längst. Är de två andra']], [['tillsammans lika med 40?']]]);
    y += 4.2 * F;
    k2rubrik(T, F, 'De två kortare sidornas kvadrater', padL, y);
    T.str('AB^2+BC^2=20+20=40', padL, y);
    T.stepEnd();
    tanke(y, [[['Ja. Den räta vinkeln ligger']], [['mitt emot AC, alltså vid B.']]]);
    y += 2.8 * F;
    svar(T, 'Svar: Ja, den räta vinkeln är vid B', padL, y);
    return { acts: acts, contentW: 620, lastBase: y + 0.9 * F, padL: padL };
  });

  /* ----- ma2a-6.2 Exempel 4: en okänd koordinat. Båda lägena. */
  window.HANDSKRIFT.registrera('ma2a-okandkoord', function (cfg, F) {
    var T = V.mathTools(F), acts = T.acts, padL = T.padL, y = 240;
    var tanke = V.mkTanke(T), ekvOp = V.mkEkvOp(T, !!cfg.vagg);
    var xw = padL + T.adv('25=(x-1)^2+9') + 1.0 * F;
    tanke(20, [[['Jag känner avståndet. Då är']], [['det enklast att räkna med']], [['avståndet i kvadrat.']]], 0);
    k2rubrik(T, F, 'Avståndet i kvadrat', padL, y);
    T.str('d^2=' + AVSF, padL, y);
    T.stepEnd();
    y = s2rubrad(T, F, y + 3.8 * F, 'Sätter in d=5, A=(1, 2) och P=(x, 5)', ['5^2=(x-1)^2+(5-2)^2', '25=(x-1)^2+9']);
    y = ekvOp(y, '-9', xw, '25=(x-1)^2+9');
    T.str('16=(x-1)^2', padL, y);
    T.stepEnd();
    tanke(y, [[['Parentesen står ensam. Jag']], [['drar roten ur båda led.']]]);
    y += 2.8 * F;
    y = rotRader(T, F, 'x-1', '16', '4', padL, y);
    tanke(y, [[['±4 ger två ekvationer, en']], [['med 4 och en med −4.']]]);
    y += 3.8 * F;
    k2rubrik(T, F, 'Första ekvationen, med plus', padL, y);
    T.str('x-1=4', padL, y);
    T.stepEnd();
    y = ekvOp(y, '+1', xw, 'x-1=4');
    T.str('x_1=5', padL, y);
    T.stepEnd();
    y += 3.8 * F;
    k2rubrik(T, F, 'Andra ekvationen, med minus', padL, y);
    T.str('x-1=-4', padL, y);
    T.stepEnd();
    y = ekvOp(y, '+1', xw, 'x-1=-4');
    T.str('x_2=-3', padL, y);
    T.stepEnd();
    tanke(y, [[['En koordinat får vara negativ,']], [['så båda lösningarna passar.']]]);
    y += 2.8 * F;
    svar(T, 'Svar: x_1=5 och x_2=-3', padL, y);
    return s2slut(T, F, y);
  });

  /* ================= ma2a-6.3 Geometri som leder till ekvationer ================= */

  /* ----- ma2a-6.3 Exempel 1: asken, 2x^2·4=200. Båda lägena. */
  window.HANDSKRIFT.registrera('ma2a-ask', function (cfg, F) {
    var T = V.mathTools(F), acts = T.acts, padL = T.padL, y = 245;
    var tanke = V.mkTanke(T), ekvOp = V.mkEkvOp(T, !!cfg.vagg);
    var xw = padL + T.adv('2x^2·4=200') + 1.0 * F;
    tanke(20, [[['Jag kallar bredden '], ['x', 1], ['.']], [['Då är längden 2'], ['x', 1], ['.']]], 0);
    k2rubrik(T, F, 'Basytans area', padL, y);
    T.str('x·2x=2x^2', padL, y);
    T.stepEnd();
    y = s2rubrad(T, F, y + 3.8 * F, 'Volymen är basytans area gånger höjden', ['2x^2·4=200', '8x^2=200']);
    y = ekvOp(y, '/8', xw, '8x^2=200');
    T.str('x^2=25', padL, y);
    T.stepEnd();
    tanke(y, [[['Jag drar roten ur båda led.']]]);
    y += 2.8 * F;
    y = rotRader(T, F, 'x', '25', '5', padL, y);
    tanke(y, [[['En bredd kan inte vara']], [['negativ. Bara 5 passar.']], [['Kontroll: 5 · 10 · 4 = 200.']]]);
    y += 2.8 * F;
    svar(T, 'Svar: 5 cm', padL, y);
    return s2slut(T, F, y);
  });

  /* ----- ma2a-6.3 Exempel 2: cylinderns diameter (13 varianter). Båda lägena. */
  window.HANDSKRIFT.registrera('ma2a-cylinder', function (cfg, F) {
    var d = variant(CYLINDER, cfg);
    var T = V.mathTools(F), acts = T.acts, padL = T.padL, y = 245;
    var tanke = V.mkTanke(T), ekvOp = V.mkEkvOp(T, !!cfg.vagg);
    var rad = 'π·r^2·' + d.h + '=' + d.V, namn = 'π·' + d.h, xw = padL + T.adv(rad) + 1.0 * F;
    tanke(20, [[['Jag räknar ut radien först.']], [['Diametern är två radier.']]], 0);
    k2rubrik(T, F, 'Cylinderns volym', padL, y);
    T.str('V=π·r^2·h', padL, y);
    T.stepEnd();
    y = s2rubrad(T, F, y + 3.8 * F, 'Sätter in h=' + d.h + ' och V=' + d.V, [rad]);
    y = ekvOp(y, cfg.vagg ? '/(' + namn + ')' : '/' + namn, xw, rad);
    y += 1.0 * F;
    T.fracH(d.V, namn, T.str('r^2=', padL, y), y);
    T.stepEnd();
    y += 3.0 * F;
    T.str('r^2=' + d.r2, padL, y);
    T.stepEnd();
    tanke(y, [[['Jag drar roten ur båda led.']]]);
    y += 2.9 * F;
    rotUttryck(T, F, 'r=±', d.r2, padL, y);
    T.stepEnd();
    tanke(y, [[['En radie kan inte vara']], [['negativ. Jag väljer den']], [['positiva lösningen.']]]);
    y += 2.5 * F;
    T.str('r=' + d.r, padL, y);
    T.stepEnd();
    y = s2rubrad(T, F, y + 3.8 * F, 'Diametern är två radier', ['2·' + d.r + '≈' + d.D]);
    y += 2.8 * F;
    svar(T, 'Svar: ' + d.D + ' ' + d.enh, padL, y);
    return s2slut(T, F, y);
  });

  /* ----- ma2a-6.3 Exempel 3: klotets radie, tredjeroten. Båda lägena. */
  window.HANDSKRIFT.registrera('ma2a-klot', function (cfg, F) {
    var T = V.mathTools(F), acts = T.acts, padL = T.padL, y = 255, xx;
    var tanke = V.mkTanke(T), ekvOp = V.mkEkvOp(T, !!cfg.vagg);
    var xw = padL + T.adv('4·π·r^3=900') + 1.4 * F;
    tanke(20, [[['Volymen är känd. Radien ska']], [['stå ensam till sist.']]], 0);
    k2rubrik(T, F, 'Klotets volym', padL, y - 0.8 * F);
    T.fracH('4·π·r^3', '3', T.str('V=', padL, y), y);
    T.stepEnd();
    y += 5.2 * F;
    k2rubrik(T, F, 'Sätter in V=300', padL, y - 0.8 * F);
    xx = T.fracH('4·π·r^3', '3', padL, y);
    T.str('=300', xx, y);
    T.stepEnd();
    y = ekvOp(y, '·3', xw, function (yb) {
      var q = T.fracH('4·π·r^3', '3', padL, yb + 0.7 * F);
      q = T.str('·3', q, yb + 0.7 * F, V.BLUE);
      q = T.str('=300', q, yb + 0.7 * F);
      T.str('·3', q, yb + 0.7 * F, V.BLUE);
    });
    y += 0.9 * F;
    T.str('4·π·r^3=900', padL, y);
    T.stepEnd();
    y = ekvOp(y, cfg.vagg ? '/(4·π)' : '/4·π', xw, '4·π·r^3=900');
    y += 1.0 * F;
    T.fracH('900', '4·π', T.str('r^3=', padL, y), y);
    T.stepEnd();
    y += 3.0 * F;
    T.str('r^3=71,61...', padL, y);
    T.stepEnd();
    tanke(y, [[['3 är udda: en lösning. Jag drar']], [['tredjeroten ur båda led.']]]);
    y += 2.9 * F;
    T.rot('71,61...', T.str('r=', padL, y) + 0.15 * F, y, '3');
    T.stepEnd();
    y += 2.5 * F;
    T.str('r=4,152...≈4,2', padL, y);
    T.stepEnd();
    y += 2.8 * F;
    svar(T, 'Svar: 4,2 cm', padL, y);
    return s2slut(T, F, y);
  });

  /* ----- ma2a-6.3 Exempel 4: gaveln. Båda lägena. */
  window.HANDSKRIFT.registrera('ma2a-gavel', function (cfg, F) {
    var T = V.mathTools(F), acts = T.acts, padL = T.padL, y = 245, xx;
    var tanke = V.mkTanke(T), vagg = !!cfg.vagg, ekvOp = V.mkEkvOp(T, vagg);
    var xw = padL + T.adv('0,25x^2+3x=40') + 1.2 * F;
    tanke(20, [[['Gaveln är en rektangel och']], [['en triangel. Jag tar en i taget.']]], 0);
    k2rubrik(T, F, 'Rektangelns area', padL, y);
    T.str('x·3=3x', padL, y);
    T.stepEnd();
    y += 4.8 * F;
    k2rubrik(T, F, 'Triangelns area', padL, y - 0.8 * F);
    xx = T.fracH('x·0,5x', '2', padL, y);
    xx = T.str('=', xx, y);
    xx = T.fracH('0,5x^2', '2', xx, y);
    T.str('=0,25x^2', xx, y);
    T.stepEnd();
    y += 4.4 * F;
    k2rubrik(T, F, 'Tillsammans är arean 40', padL, y);
    T.str('0,25x^2+3x=40', padL, y);
    T.stepEnd();
    tanke(y, [[['0,25 · 4 = 1. Jag multiplicerar']], [['båda led med 4.']]]);
    y = ekvOp(y, '·4', xw, function (yb) {
      var q = T.str('4·', padL, yb, V.BLUE);
      q = T.str('(0,25x^2+3x)=', q, yb);
      q = T.str('4·', q, yb, V.BLUE);
      T.str('40', q, yb);
    });
    T.str('x^2+12x=160', padL, y);
    T.stepEnd();
    y = ekvOp(y, '-160', xw, 'x^2+12x=160');
    T.str('x^2+12x-160=0', padL, y);
    T.stepEnd();
    y = pqLos(T, F, y, { p: '12', q: '-160', m: '-6', inre: '36+160', v: '196', r: '14', x1: '8', x2: '-20' }, tanke);
    tanke(y, [[['En bredd kan inte vara negativ.']], [['Kontroll: 24 + 16 = 40.']]]);
    y += 2.8 * F;
    svar(T, 'Svar: 8 m', padL, y);
    return s2slut(T, F, y);
  });

  /* ================= ma2a-6.4 Matematikens historia ================= */

  /* ----- ma2a-6.4 Exempel 1: lertavlans problem. Båda lägena. */
  window.HANDSKRIFT.registrera('ma2a-lertavla', function (cfg, F) {
    var T = V.mathTools(F), acts = T.acts, padL = T.padL, y = 250;
    var tanke = V.mkTanke(T), vagg = !!cfg.vagg, ekvOp = V.mkEkvOp(T, vagg);
    var xw = padL + T.adv('x^2+x=0,75') + 1.2 * F;
    tanke(20, [[['Sidan är '], ['x', 1], ['. Då är arean '], ['x', 1], ['².']]], 0);
    k2rubrik(T, F, 'Arean plus sidan är 0,75', padL, y);
    T.str('x^2+x=0,75', padL, y);
    T.stepEnd();
    y = ekvOp(y, '-0,75', xw, 'x^2+x=0,75');
    T.str('x^2+x-0,75=0', padL, y);
    T.stepEnd();
    y = pqSteg(T, F, y, { p: '1', q: '-0,75', m: '-0,5', inre: '0,25+0,75', v: '1', r: '1',
      tanke2: [[['Hälften av 1 är 0,5, och 0,5² = 0,25.']], [['Minus (−0,75) blir plus 0,75.']]] }, tanke);
    y = pqTva(T, F, y, 'x_1=-0,5+1=0,5', 'x_2=-0,5-1=-1,5');
    tanke(y, [[['En sida kan inte vara negativ.']], [['Kontroll: 0,25 + 0,5 = 0,75.']]]);
    y += 2.8 * F;
    svar(T, 'Svar: 0,5', padL, y);
    return { acts: acts, contentW: 620, lastBase: y + 0.9 * F, padL: padL, ekvval: 1 };
  });

  /* ----- ma2a-6.4 Exempel 2: al-Khwarizmis kvadrat. Båda lägena. */
  window.HANDSKRIFT.registrera('ma2a-khwarizmi', function (cfg, F) {
    var T = V.mathTools(F), acts = T.acts, padL = T.padL, y = 60;
    var tanke = V.mkTanke(T), vagg = !!cfg.vagg, ekvOp = V.mkEkvOp(T, vagg);
    var xw = padL + T.adv('x^2+10x=39') + 1.2 * F;
    y = npBokstav(T, F, 'a)', y);
    tanke(y - 1.2 * F, [[['Hörnet är lika brett och högt']], [['som rektanglarna är breda.']]]);
    y += 4.8 * F;
    k2rubrik(T, F, 'Hörnet är en kvadrat med sidan 5', padL, y);
    T.str('5·5=25', padL, y);
    T.stepEnd();
    y += 2.8 * F;
    svar(T, 'Svar: 25', padL, y);
    y = npBokstav(T, F, 'b)', y + 3.4 * F);
    y += 1.6 * F;
    k2rubrik(T, F, 'Lägger till hörnet i båda led', padL, y);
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
    y = pqTva(T, F, y, 'x_1=-5+8=3', 'x_2=-5-8=-13');
    tanke(y, [[['Kontroll: 9 + 30 = 39 och']], [['169 − 130 = 39.']]]);
    y += 2.8 * F;
    svar(T, 'Svar: x_1=3 och x_2=-13', padL, y);
    y = npBokstav(T, F, 'c)', y + 3.4 * F);
    tanke(y - 1.2 * F, [[['I figuren är '], ['x', 1], [' en sida.']], [['Den kan inte vara negativ.']]]);
    y += 4.4 * F;
    svar(T, 'Svar: x=-13', padL, y);
    return { acts: acts, contentW: 620, lastBase: y + 0.9 * F, padL: padL, ekvval: 1 };
  });

  /* ----- ma2a-6.4 Exempel 3: diagonalen på lertavlan. */
  window.HANDSKRIFT.registrera('ma2a-diagonal', function (cfg, F) {
    var T = V.mathTools(F), acts = T.acts, padL = T.padL, y = 60, xx;
    var tanke = V.mkTanke(T);
    y = npBokstav(T, F, 'a)', y);
    tanke(y - 1.2 * F, [[['60² = 3 600 och']], [['60³ = 216 000.']]]);
    y += 5.2 * F;
    k2rubrik(T, F, 'Talet i decimalform', padL, y - 0.6 * F);
    xx = T.fracH('24', '60', T.str('1+', padL, y), y);
    xx = T.fracH('51', '3 600', T.str('+', xx, y), y);
    T.fracH('10', '216 000', T.str('+', xx, y), y);
    T.stepEnd();
    y += 3.2 * F;
    T.str('≈1,414213', padL, y);
    T.stepEnd();
    y += 2.8 * F;
    svar(T, 'Svar: 1,414213', padL, y);
    y = npBokstav(T, F, 'b)', y + 3.4 * F);
    y += 1.6 * F;
    k2rubrik(T, F, 'Multiplicerar med sidan', padL, y);
    T.str('30·1,414213≈42,43', padL, y);
    T.stepEnd();
    y += 2.8 * F;
    svar(T, 'Svar: 42,43', padL, y);
    y = npBokstav(T, F, 'c)', y + 3.4 * F);
    tanke(y - 1.2 * F, [[['Diagonalen är hypotenusa.']], [['Båda kateterna är 30.']]]);
    y += 4.8 * F;
    k2rubrik(T, F, 'Pythagoras sats', padL, y);
    T.str('d^2=30^2+30^2', padL, y);
    T.stepEnd();
    y += 2.6 * F;
    T.str('d^2=1 800', padL, y);
    T.stepEnd();
    y += 2.8 * F;
    y = rotRader(T, F, 'd', '1 800', '42,43', padL, y, true);
    tanke(y, [[['En längd kan inte vara negativ.']]]);
    y += 4.0 * F;
    y = k2svarRader(T, ['Svar: Diagonalen är också', 'ungefär 42,43'], padL, y, F);
    y = npBokstav(T, F, 'd)', y + 3.4 * F);
    tanke(y - 1.2 * F, [[['Talet är diagonalen i en']], [['kvadrat med sidan 1.']]]);
    y += 4.8 * F;
    k2rubrik(T, F, 'Pythagoras sats med sidan 1', padL, y);
    T.str('d^2=1^2+1^2=2', padL, y);
    T.stepEnd();
    y += 2.8 * F;
    y = rotRader(T, F, 'd', '2', '1,414214', padL, y, true);
    y += 2.8 * F;
    xx = T.str('Svar: ', padL, y);
    xx = T.rot('2', xx + 0.15 * F, y);
    T.underline(xx, y);
    T.stepEnd();
    return { acts: acts, contentW: 620, lastBase: y + 0.9 * F, padL: padL };
  });

})();
