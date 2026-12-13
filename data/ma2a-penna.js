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
})();
