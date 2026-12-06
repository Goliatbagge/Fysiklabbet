/* Matematik nivå 1a: pennlösningarnas scener (se .claude/ma1a/PLAN.md).
 *
 * Varje tillämpningsexempel i 1a finns i en variant per yrkesprogram
 * (data/program-1a.js). Pennscenen är EN parametriserad layoutfunktion per
 * exempel: md-filen skriver
 *
 *     ::: handskrift
 *     typ: ma1a-procentokning
 *     variant: bygg
 *     :::
 *
 * och funktionen hämtar variantens tal och ord ur sin egen tabell. Bara
 * tal, enheter och enstaka ord skiljer sig mellan varianterna; uppställningen
 * och antalet klicksteg är desamma. Talen ska vara IDENTISKA med
 * textlösningen i md-filen (de genereras ur samma tabell, se kommentaren vid
 * varje scen).
 *
 * Alla regler i handskrift.js filhuvud gäller. Filen laddas efter
 * handskrift.js i katalog.html och avsnitt.html, och
 * .claude/verify-handskrift.js granskar varje variant för sig. */
(function () {
  if (!window.HANDSKRIFT || !window.HANDSKRIFT.registrera) return;
  var V = window.HANDSKRIFT.verktyg;

  /* Hämta variantens rad, med grundvarianten som reserv. */
  function variant(tabell, cfg) {
    return tabell[(cfg && cfg.variant) || 'standard'] || tabell.standard;
  }

  /* ---------------- scen: ökning med förändringsfaktor (ma1a-4.3 ex 1) ---
   * Gamla värdet ökar med p %. Förändringsfaktorn räknas fram i procentform
   * och skrivs om i decimalform, sedan gånger det gamla värdet.
   * Tabellen är genererad tillsammans med textlösningarna (samma tal). */
  var OKNING = {
    standard: { g: '6 400', p: 5, ff: '1,05', ny: '6 720', enh: 'kr' },
    barn: { g: '4 800', p: 15, ff: '1,15', ny: '5 520', enh: 'kr' },
    bygg: { g: '3 600', p: 12, ff: '1,12', ny: '4 032', enh: 'kr' },
    el: { g: '650', p: 8, ff: '1,08', ny: '702', enh: 'kr' },
    fordon: { g: '900', p: 10, ff: '1,10', ny: '990', enh: 'kr' },
    frisor: { g: '520', p: 5, ff: '1,05', ny: '546', enh: 'kr' },
    handel: { g: '1 250', p: 8, ff: '1,08', ny: '1 350', enh: 'kr' },
    hotell: { g: '1 400', p: 25, ff: '1,25', ny: '1 750', enh: 'kr' },
    industri: { g: '1 200', p: 15, ff: '1,15', ny: '1 380', enh: 'detaljer' },
    natur: { g: '30', p: 10, ff: '1,10', ny: '33', enh: 'liter' },
    restaurang: { g: '125', p: 8, ff: '1,08', ny: '135', enh: 'kr' },
    vvs: { g: '2 400', p: 5, ff: '1,05', ny: '2 520', enh: 'm^3' },
    vard: { g: '160', p: 4, ff: '1,04', ny: '166,40', enh: 'kr' }
  };

  /* ------- scener: ökning och minskning med förändringsfaktor -----------
   * ma1a-4.3 exempel 1 (ökning) och exempel 2 (minskning). Gamla värdet
   * ändras med p %. Förändringsfaktorn räknas fram i procentform och
   * skrivs om i decimalform, sedan gånger det gamla värdet. Samma
   * uppställning och samma antal klicksteg för båda, så de delar en
   * layoutfunktion. Tabellerna är genererade tillsammans med
   * textlösningarna (samma tal). */
  var MINSKNING = {
    standard: { g: '180 000', p: 15, ff: '0,85', ny: '153 000', enh: 'kr' },
    barn: { g: '160', p: 25, ff: '0,75', ny: '120', enh: 'kr' },
    bygg: { g: '32 000', p: 20, ff: '0,80', ny: '25 600', enh: 'kr' },
    el: { g: '18 000', p: 35, ff: '0,65', ny: '11 700', enh: 'kWh' },
    fordon: { g: '3,2', p: 10, ff: '0,90', ny: '2,88', enh: 'liter per mil' },
    frisor: { g: '1 800', p: 20, ff: '0,80', ny: '1 440', enh: 'kr' },
    handel: { g: '2 400', p: 35, ff: '0,65', ny: '1 560', enh: 'kr' },
    hotell: { g: '4 800', p: 30, ff: '0,70', ny: '3 360', enh: 'kr' },
    industri: { g: '250', p: 40, ff: '0,60', ny: '150', enh: 'detaljer' },
    natur: { g: '8 000', p: 25, ff: '0,75', ny: '6 000', enh: 'kg' },
    restaurang: { g: '160', p: 15, ff: '0,85', ny: '136', enh: 'bullar' },
    vvs: { g: '240', p: 15, ff: '0,85', ny: '204', enh: 'MWh' },
    vard: { g: '95', p: 8, ff: '0,92', ny: '87,4', enh: 'kg' }
  };

  function ffScen(tabell, okning) {
    return function (cfg, F) {
      var d = variant(tabell, cfg);
      var T = V.mathTools(F), acts = T.acts, padL = T.padL, y, xx, xe;
      var tanke = V.mkTanke(T);
      var ord = okning
        ? { en: 'En ökning', gor: 'läggs till', op: '+', ny: 100 + d.p, har: 'ökat', jmf: 'större' }
        : { en: 'En minskning', gor: 'dras bort från', op: '-', ny: 100 - d.p, har: 'minskat', jmf: 'mindre' };

      tanke(20, [
        [['Det vi har från början är']],
        [['100 %. ' + ord.en + ' med ' + d.p + ' %']],
        [[ord.gor + ' de 100 %.']]
      ], 0);
      /* Raden under y=150, så att decimalformen kan stå kvar på samma rad
       * utan att nå in i inställningsrutans hörn på mobil. */
      y = 180;
      T.str('Förändringsfaktor', padL, y - 1.6 * F, null, 0.62);
      xx = T.str('100 %' + ord.op + d.p + ' %=' + ord.ny + ' %', padL, y);
      T.stepEnd();

      tanke(y, [
        [['Faktorn ska användas i en']],
        [['multiplikation, så den']],
        [['skrivs i decimalform.']]
      ], 1.05);
      T.str('=' + d.ff, xx, y);
      T.stepEnd();

      tanke(y, [
        [['Nya värdet är faktorn gånger']],
        [['det gamla värdet ' + d.g + ' ' + d.enh + '.']]
      ]);
      y += 3.6 * F;
      T.str('Nya värdet', padL, y - 1.6 * F, null, 0.62);
      xx = T.str(d.ff + '·' + d.g, padL, y);
      T.stepEnd();

      T.str('=' + d.ny, xx, y);
      T.stepEnd();

      tanke(y, [
        [['Rimligt: värdet har ' + ord.har + ',']],
        [['så svaret ska vara ' + ord.jmf]],
        [['än ' + d.g + ' ' + d.enh + '.']]
      ]);
      y += 2.4 * F;
      xe = T.str('Svar: ' + d.ny + ' ' + d.enh, padL, y);
      T.underline(xe, y);
      T.stepEnd();

      return { acts: acts, contentW: 620, lastBase: y + 0.9 * F, padL: padL };
    };
  }

  window.HANDSKRIFT.registrera('ma1a-procentokning', ffScen(OKNING, true));
  window.HANDSKRIFT.registrera('ma1a-procentminskning', ffScen(MINSKNING, false));

  /* ------- scen: från förändringsfaktor till procent (ma1a-4.3 ex 3) -----
   * Ingen programvariant (ren räknefärdighet). Varje deluppgift: faktorn i
   * procentform, jämförelse med 100 %, svar. */
  window.HANDSKRIFT.registrera('ma1a-faktortillprocent', function (cfg, F) {
    var T = V.mathTools(F), acts = T.acts, padL = T.padL, y, xe;
    var tanke = V.mkTanke(T);
    var DELAR = [
      { bokstav: 'a)', rad1: '1,12=112 %', rad2: '112 %-100 %=12 %', svar: 'Svar: Ökning med 12 %',
        t1: [[['Skriv faktorn i procentform.']], [['Jämför sedan med de 100 %']], [['vi hade från början.']]],
        t2: [[['112 % är mer än 100 %,']], [['så värdet har ökat.']]] },
      { bokstav: 'b)', rad1: '0,94=94 %', rad2: '100 %-94 %=6 %', svar: 'Svar: Minskning med 6 %',
        t1: null,
        t2: [[['94 % är mindre än 100 %,']], [['så värdet har minskat.']]] },
      { bokstav: 'c)', rad1: '1,3=1,30=130 %', rad2: '130 %-100 %=30 %', svar: 'Svar: Ökning med 30 %',
        t1: [[['1,3 är samma tal som 1,30.']], [['Det är 130 %, inte 103 %.']]],
        t2: null }
    ];
    /* Bokstaven står på en egen rad; räkneraderna under den börjar på
     * padL, som alla rader i en kedja. */
    y = 170;
    DELAR.forEach(function (d, i) {
      if (d.t1) tanke(i === 0 ? 20 : y - 3.6 * F, d.t1, i === 0 ? 0 : undefined);
      T.str(d.bokstav, padL, y);
      y += 2.2 * F;
      T.str(d.rad1, padL, y);
      T.stepEnd();

      if (d.t2) tanke(y, d.t2);
      y += 2.6 * F;
      T.str(d.rad2, padL, y);
      T.stepEnd();

      y += 2.4 * F;
      xe = T.str(d.svar, padL, y);
      T.underline(xe, y);
      T.stepEnd();
      y += 3.6 * F;
    });

    return { acts: acts, contentW: 620, lastBase: y - 2.7 * F, padL: padL };
  });

  /* ======================================================================
   * ma1a-4.1 Procent: delen, det hela och andelen
   * Tabellerna är genererade tillsammans med textlösningarna (samma tal).
   * ==================================================================== */
  var DELEN = {
    standard: { h: '28', p: '25', pd: '0,25', d: '7', enh: 'elever' },
    barn: { h: '24 000', p: '35', pd: '0,35', d: '8 400', enh: 'kr' },
    bygg: { h: '24', p: '15', pd: '0,15', d: '3,6', enh: 'm^2' },
    el: { h: '9 600', p: '30', pd: '0,30', d: '2 880', enh: 'kWh' },
    fordon: { h: '8', p: '40', pd: '0,40', d: '3,2', enh: 'liter' },
    frisor: { h: '4 800', p: '45', pd: '0,45', d: '2 160', enh: 'kr' },
    handel: { h: '240 000', p: '1,5', pd: '0,015', d: '3 600', enh: 'kr' },
    hotell: { h: '120', p: '85', pd: '0,85', d: '102', enh: 'rum' },
    industri: { h: '2 500', p: '4', pd: '0,04', d: '100', enh: 'detaljer' },
    natur: { h: '60', p: '35', pd: '0,35', d: '21', enh: 'hektar' },
    restaurang: { h: '2', p: '65', pd: '0,65', d: '1,3', enh: 'kg' },
    vvs: { h: '22 000', p: '20', pd: '0,20', d: '4 400', enh: 'kWh' },
    vard: { h: '1 800', p: '30', pd: '0,30', d: '540', enh: 'kcal' }
  };

  var ANDELEN = {
    standard: { a: '18', b: '24', f: '0,75', pr: '75' },
    barn: { a: '8', b: '32', f: '0,25', pr: '25' },
    bygg: { a: '18', b: '45', f: '0,40', pr: '40' },
    el: { a: '26', b: '40', f: '0,65', pr: '65' },
    fordon: { a: '21', b: '60', f: '0,35', pr: '35' },
    frisor: { a: '7', b: '10', f: '0,70', pr: '70' },
    handel: { a: '45', b: '250', f: '0,18', pr: '18' },
    hotell: { a: '68', b: '80', f: '0,85', pr: '85' },
    industri: { a: '30', b: '1 200', f: '0,025', pr: '2,5' },
    natur: { a: '138', b: '150', f: '0,92', pr: '92' },
    restaurang: { a: '21', b: '140', f: '0,15', pr: '15' },
    vvs: { a: '16', b: '64', f: '0,25', pr: '25' },
    vard: { a: '23', b: '25', f: '0,92', pr: '92' }
  };

  var HELA = {
    standard: { d: '3 900', p: '15', pd: '0,15', h: '26 000', enh: 'kr' },
    barn: { d: '4 200', p: '35', pd: '0,35', h: '12 000', enh: 'kr' },
    bygg: { d: '9 000', p: '30', pd: '0,30', h: '30 000', enh: 'kr' },
    el: { d: '48', p: '80', pd: '0,80', h: '60', enh: 'kWh' },
    fordon: { d: '15', p: '25', pd: '0,25', h: '60', enh: 'liter' },
    frisor: { d: '12 800', p: '40', pd: '0,40', h: '32 000', enh: 'kr' },
    handel: { d: '84 000', p: '70', pd: '0,70', h: '120 000', enh: 'kr' },
    hotell: { d: '102', p: '85', pd: '0,85', h: '120', enh: 'rum' },
    industri: { d: '720', p: '90', pd: '0,90', h: '800', enh: 'detaljer' },
    natur: { d: '4 600', p: '92', pd: '0,92', h: '5 000', enh: 'frön' },
    restaurang: { d: '40', p: '2', pd: '0,02', h: '2 000', enh: 'g' },
    vvs: { d: '450', p: '75', pd: '0,75', h: '600', enh: 'liter' },
    vard: { d: '600', p: '40', pd: '0,40', h: '1 500', enh: 'ml' }
  };

  /* Etikett ovanför en rad med bråk: lite högre än över en vanlig rad. */
  function etikett(T, text, x, y, F) { T.str(text, x, y - 2.2 * F, null, 0.62); }

  /* -------- scen: delen (ma1a-4.1 ex 1): p % i decimalform, sedan
   * delen = andelen · det hela. */
  window.HANDSKRIFT.registrera('ma1a-delen', function (cfg, F) {
    var d = variant(DELEN, cfg);
    var T = V.mathTools(F), acts = T.acts, padL = T.padL, y, xx, xe;
    var tanke = V.mkTanke(T);
    tanke(20, [
      [['Det är DELEN som söks.']],
      [['Först skriver jag andelen']],
      [['i decimalform.']]
    ], 0);
    y = 185;
    etikett(T, 'Andelen i decimalform', padL, y, F);
    xx = T.str(d.p + ' %=', padL, y);
    xx = T.fracH(d.p, '100', xx, y);
    T.stepEnd();
    T.str('=' + d.pd, xx, y);
    T.stepEnd();

    tanke(y, [
      [['Delen är andelen gånger']],
      [['det hela.']]
    ], 1.05);
    y += 3.8 * F;
    T.str('Delen', padL, y - 1.6 * F, null, 0.62);
    xx = T.str('delen=' + d.pd + '·' + d.h, padL, y);
    T.stepEnd();
    T.str('=' + d.d, xx, y);
    T.stepEnd();

    tanke(y, [
      [['Rimligt: delen är mindre']],
      [['än det hela.']]
    ]);
    y += 2.4 * F;
    xe = T.str('Svar: ' + d.d + ' ' + d.enh, padL, y);
    T.underline(xe, y);
    T.stepEnd();
    return { acts: acts, contentW: 620, lastBase: y + 0.9 * F, padL: padL };
  });

  /* -------- scen: andelen (ma1a-4.1 ex 2): delen delat med det hela,
   * sedan decimalform till procentform. */
  window.HANDSKRIFT.registrera('ma1a-andelen', function (cfg, F) {
    var d = variant(ANDELEN, cfg);
    var T = V.mathTools(F), acts = T.acts, padL = T.padL, y, xx, xe;
    var tanke = V.mkTanke(T);
    tanke(20, [
      [['Det är ANDELEN som söks.']],
      [['Den är delen delat med']],
      [['det hela.']]
    ], 0);
    y = 190;
    etikett(T, 'Andelen', padL, y, F);
    xx = T.str('andelen=', padL, y);
    xx = T.fracH(d.a, d.b, xx, y);
    T.stepEnd();
    T.str('=' + d.f, xx, y);
    T.stepEnd();

    tanke(y, [
      [['I procentform multiplicerar']],
      [['jag decimalformen med 100.']]
    ], 1.05);
    y += 3.4 * F;
    T.str(d.f + '=' + d.pr + ' %', padL, y);
    T.stepEnd();

    y += 2.4 * F;
    xe = T.str('Svar: ' + d.pr + ' %', padL, y);
    T.underline(xe, y);
    T.stepEnd();
    return { acts: acts, contentW: 620, lastBase: y + 0.9 * F, padL: padL };
  });

  /* -------- scen: det hela (ma1a-4.1 ex 3): p % i decimalform, sedan
   * det hela = delen / andelen och en kontroll. */
  window.HANDSKRIFT.registrera('ma1a-hela', function (cfg, F) {
    var d = variant(HELA, cfg);
    var T = V.mathTools(F), acts = T.acts, padL = T.padL, y, xx, xe;
    var tanke = V.mkTanke(T);
    tanke(20, [
      [['Det är DET HELA som söks.']],
      [['Först skriver jag andelen']],
      [['i decimalform.']]
    ], 0);
    y = 185;
    etikett(T, 'Andelen i decimalform', padL, y, F);
    xx = T.str(d.p + ' %=', padL, y);
    xx = T.fracH(d.p, '100', xx, y);
    T.stepEnd();
    T.str('=' + d.pd, xx, y);
    T.stepEnd();

    tanke(y, [
      [['Det hela är delen delat']],
      [['med andelen.']]
    ], 1.05);
    y += 4.0 * F;
    etikett(T, 'Det hela', padL, y, F);
    xx = T.str('det hela=', padL, y);
    xx = T.fracH(d.d, d.pd, xx, y);
    T.stepEnd();
    T.str('=' + d.h, xx, y);
    T.stepEnd();

    tanke(y, [
      [['Kontroll: ' + d.pd + ' gånger ' + d.h]],
      [['ska bli ' + d.d + '. Det stämmer.']]
    ], 1.05);
    y += 2.6 * F;
    xe = T.str('Svar: ' + d.h + ' ' + d.enh, padL, y);
    T.underline(xe, y);
    T.stepEnd();
    return { acts: acts, contentW: 620, lastBase: y + 0.9 * F, padL: padL };
  });

  /* -------- scen: procent i huvudet (ma1a-4.1 ex 4). Ingen variant. */
  window.HANDSKRIFT.registrera('ma1a-procenthuvud', function (cfg, F) {
    var T = V.mathTools(F), acts = T.acts, padL = T.padL, y, xx, xe;
    var tanke = V.mkTanke(T);
    var DELAR = [
      { bokstav: 'a)', brak: ['340 kr', '10'], rest: '=34 kr', svar: 'Svar: 34 kr',
        t: [[['10 % är en tiondel, så jag']], [['delar med 10.']]] },
      { bokstav: 'b)', brak: ['34 kr', '2'], rest: '=17 kr', svar: 'Svar: 17 kr',
        t: [[['5 % är hälften av 10 %, så']], [['jag delar svaret i a) med 2.']]] },
      { bokstav: 'c)', brak: null, rest: '3·34 kr=102 kr', svar: 'Svar: 102 kr',
        t: [[['30 % är tre gånger så']], [['mycket som 10 %.']]] }
    ];
    y = 170;
    DELAR.forEach(function (d, i) {
      tanke(i === 0 ? 20 : y - 3.6 * F, d.t, i === 0 ? 0 : undefined);
      T.str(d.bokstav, padL, y);
      y += d.brak ? 3.0 * F : 2.2 * F;
      xx = padL;
      if (d.brak) xx = T.fracH(d.brak[0], d.brak[1], xx, y);
      T.str(d.rest, xx, y);
      T.stepEnd();

      y += d.brak ? 2.8 * F : 2.4 * F;
      xe = T.str(d.svar, padL, y);
      T.underline(xe, y);
      T.stepEnd();
      y += 3.6 * F;
    });
    return { acts: acts, contentW: 620, lastBase: y - 2.7 * F, padL: padL };
  });

  /* ======================================================================
   * ma1a-4.2 Promille, ppm och procentenheter
   * ==================================================================== */
  var PROMILLE = {
    standard: { a: '96', b: '32 000', f: '0,003', pm: '3' },
    barn: { a: '4', b: '800', f: '0,005', pm: '5' },
    bygg: { a: '0,27', b: '18', f: '0,015', pm: '15' },
    el: { a: '7', b: '2 000', f: '0,0035', pm: '3,5' },
    fordon: { a: '9', b: '6 000', f: '0,0015', pm: '1,5' },
    frisor: { a: '5', b: '2 500', f: '0,002', pm: '2' },
    handel: { a: '40', b: '16 000', f: '0,0025', pm: '2,5' },
    hotell: { a: '18', b: '6 000', f: '0,003', pm: '3' },
    industri: { a: '54', b: '12 000', f: '0,0045', pm: '4,5' },
    natur: { a: '30', b: '7 500', f: '0,004', pm: '4' },
    restaurang: { a: '36', b: '2 000', f: '0,018', pm: '18' },
    vvs: { a: '0,12', b: '12', f: '0,01', pm: '10' },
    vard: { a: '2', b: '4 000', f: '0,0005', pm: '0,5' }
  };

  var PROCENTENHETER = {
    standard: { a: '2', b: '3', hi: '3', lo: '2', d: '1', ord: 'procentenhet', f: '0,50', pr: '50', upp: true },
    barn: { a: '60', b: '75', hi: '75', lo: '60', d: '15', ord: 'procentenheter', f: '0,25', pr: '25', upp: true },
    bygg: { a: '40', b: '50', hi: '50', lo: '40', d: '10', ord: 'procentenheter', f: '0,25', pr: '25', upp: true },
    el: { a: '10', b: '15', hi: '15', lo: '10', d: '5', ord: 'procentenheter', f: '0,50', pr: '50', upp: true },
    fordon: { a: '20', b: '30', hi: '30', lo: '20', d: '10', ord: 'procentenheter', f: '0,50', pr: '50', upp: true },
    frisor: { a: '50', b: '70', hi: '70', lo: '50', d: '20', ord: 'procentenheter', f: '0,40', pr: '40', upp: true },
    handel: { a: '8', b: '6', hi: '8', lo: '6', d: '2', ord: 'procentenheter', f: '0,25', pr: '25', upp: false },
    hotell: { a: '60', b: '72', hi: '72', lo: '60', d: '12', ord: 'procentenheter', f: '0,20', pr: '20', upp: true },
    industri: { a: '5', b: '4', hi: '5', lo: '4', d: '1', ord: 'procentenhet', f: '0,20', pr: '20', upp: false },
    natur: { a: '20', b: '25', hi: '25', lo: '20', d: '5', ord: 'procentenheter', f: '0,25', pr: '25', upp: true },
    restaurang: { a: '25', b: '30', hi: '30', lo: '25', d: '5', ord: 'procentenheter', f: '0,20', pr: '20', upp: true },
    vvs: { a: '80', b: '60', hi: '80', lo: '60', d: '20', ord: 'procentenheter', f: '0,25', pr: '25', upp: false },
    vard: { a: '40', b: '50', hi: '50', lo: '40', d: '10', ord: 'procentenheter', f: '0,25', pr: '25', upp: true }
  };

  /* -------- scen: andelen i promille (ma1a-4.2 ex 1). */
  window.HANDSKRIFT.registrera('ma1a-promille', function (cfg, F) {
    var d = variant(PROMILLE, cfg);
    var T = V.mathTools(F), acts = T.acts, padL = T.padL, y, xx, xe;
    var tanke = V.mkTanke(T);
    tanke(20, [
      [['Andelen är delen delat']],
      [['med det hela.']]
    ], 0);
    y = 185;
    etikett(T, 'Andelen', padL, y, F);
    xx = T.str('andelen=', padL, y);
    xx = T.fracH(d.a, d.b, xx, y);
    T.stepEnd();
    T.str('=' + d.f, xx, y);
    T.stepEnd();

    tanke(y, [
      [['Promille betyder tusendelar,']],
      [['så jag multiplicerar']],
      [['decimalformen med 1 000.']]
    ], 1.05);
    y += 3.4 * F;
    xx = T.str(d.f + '=' + d.f + '·1 000 ‰', padL, y);
    T.stepEnd();
    T.str('=' + d.pm + ' ‰', xx, y);
    T.stepEnd();

    y += 2.4 * F;
    xe = T.str('Svar: ' + d.pm + ' ‰', padL, y);
    T.underline(xe, y);
    T.stepEnd();
    return { acts: acts, contentW: 620, lastBase: y + 0.9 * F, padL: padL };
  });

  /* -------- scen: fluorid i tandkräm (ma1a-4.2 ex 2). Ingen variant. */
  window.HANDSKRIFT.registrera('ma1a-ppm', function (cfg, F) {
    var T = V.mathTools(F), acts = T.acts, padL = T.padL, y, xx, xe;
    var tanke = V.mkTanke(T);
    tanke(20, [
      [['Det är DELEN som söks. ppm']],
      [['betyder miljondelar, så jag']],
      [['delar med en miljon.']]
    ], 0);
    y = 190;
    etikett(T, 'Andelen i decimalform', padL, y, F);
    xx = T.str('1 450 ppm=', padL, y);
    xx = T.fracH('1 450', '1 000 000', xx, y);
    T.stepEnd();
    T.str('=0,00145', xx, y);
    T.stepEnd();

    tanke(y, [
      [['Delen är andelen gånger']],
      [['det hela, 100 g.']]
    ], 1.05);
    y += 3.6 * F;
    T.str('Delen', padL, y - 1.6 * F, null, 0.62);
    xx = T.str('delen=0,00145·100 g', padL, y);
    T.stepEnd();
    T.str('=0,145 g', xx, y);
    T.stepEnd();

    tanke(y, [
      [['Ett gram är 1 000 milligram.']]
    ]);
    y += 2.6 * F;
    T.str('0,145 g=145 mg', padL, y);
    T.stepEnd();

    y += 2.4 * F;
    xe = T.str('Svar: 145 mg', padL, y);
    T.underline(xe, y);
    T.stepEnd();
    return { acts: acts, contentW: 620, lastBase: y + 0.9 * F, padL: padL };
  });

  /* -------- scen: procentenheter eller procent (ma1a-4.2 ex 3).
   * a) skillnaden i procentenheter, b) förändringen delat med det gamla
   * värdet. */
  window.HANDSKRIFT.registrera('ma1a-procentenheter', function (cfg, F) {
    var d = variant(PROCENTENHETER, cfg);
    var T = V.mathTools(F), acts = T.acts, padL = T.padL, y, xx, xe;
    var tanke = V.mkTanke(T);
    tanke(20, [
      [['Skillnaden mellan två']],
      [['procenttal mäts i']],
      [['procentenheter.']]
    ], 0);
    y = 180;
    T.str('a)', padL, y);
    y += 2.2 * F;
    T.str(d.hi + ' %-' + d.lo + ' %=' + d.d + ' ' + d.ord, padL, y);
    T.stepEnd();
    y += 2.4 * F;
    xe = T.str('Svar: ' + d.d + ' ' + d.ord, padL, y);
    T.underline(xe, y);
    T.stepEnd();

    tanke(y, [
      [['I procent jämför jag']],
      [['förändringen med det gamla']],
      [['värdet, ' + d.a + ' %.']]
    ]);
    y += 3.6 * F;
    T.str('b)', padL, y);
    y += 3.0 * F;
    xx = T.fracH(d.d, d.a, padL, y);
    T.str('=' + d.f + '=' + d.pr + ' %', xx, y);
    T.stepEnd();
    y += 2.8 * F;
    xe = T.str('Svar: ' + (d.upp ? 'Ökning' : 'Minskning') + ' med ' + d.pr + ' %', padL, y);
    T.underline(xe, y);
    T.stepEnd();
    return { acts: acts, contentW: 620, lastBase: y + 0.9 * F, padL: padL };
  });
})();
