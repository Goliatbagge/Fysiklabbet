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
  /* ======================================================================
   * ma1a-4.4 Moms, rabatt och påslag
   * Tabellerna är genererade tillsammans med textlösningarna (samma tal).
   * ==================================================================== */
  var MOMSPA = {
    standard: { x: '4 800', m: 25, ff: '1,25', y: '6 000' },
    barn: { x: '3 200', m: 25, ff: '1,25', y: '4 000' },
    bygg: { x: '48 000', m: 25, ff: '1,25', y: '60 000' },
    el: { x: '12 800', m: 25, ff: '1,25', y: '16 000' },
    fordon: { x: '960', m: 25, ff: '1,25', y: '1 200' },
    frisor: { x: '1 360', m: 25, ff: '1,25', y: '1 700' },
    handel: { x: '1 120', m: 25, ff: '1,25', y: '1 400' },
    hotell: { x: '1 250', m: 12, ff: '1,12', y: '1 400' },
    industri: { x: '18 400', m: 25, ff: '1,25', y: '23 000' },
    natur: { x: '280', m: 25, ff: '1,25', y: '350' },
    restaurang: { x: '250', m: 12, ff: '1,12', y: '280' },
    vvs: { x: '9 600', m: 25, ff: '1,25', y: '12 000' },
    vard: { x: '2 000', m: 25, ff: '1,25', y: '2 500' }
  };

  var MOMSBORT = {
    standard: { y: '2 500', m: 25, ff: '1,25', x: '2 000', mk: '500' },
    barn: { y: '1 875', m: 25, ff: '1,25', x: '1 500', mk: '375' },
    bygg: { y: '35 000', m: 25, ff: '1,25', x: '28 000', mk: '7 000' },
    el: { y: '6 250', m: 25, ff: '1,25', x: '5 000', mk: '1 250' },
    fordon: { y: '4 500', m: 25, ff: '1,25', x: '3 600', mk: '900' },
    frisor: { y: '625', m: 25, ff: '1,25', x: '500', mk: '125' },
    handel: { y: '43 750', m: 25, ff: '1,25', x: '35 000', mk: '8 750' },
    hotell: { y: '1 680', m: 12, ff: '1,12', x: '1 500', mk: '180' },
    industri: { y: '8 750', m: 25, ff: '1,25', x: '7 000', mk: '1 750' },
    natur: { y: '1 000', m: 25, ff: '1,25', x: '800', mk: '200' },
    restaurang: { y: '1 344', m: 12, ff: '1,12', x: '1 200', mk: '144' },
    vvs: { y: '75 000', m: 25, ff: '1,25', x: '60 000', mk: '15 000' },
    vard: { y: '3 750', m: 25, ff: '1,25', x: '3 000', mk: '750' }
  };

  var PASLAG = {
    standard: { x: '120', p: 75, ff: '1,75', y: '210' },
    barn: { x: '8', p: 50, ff: '1,50', y: '12' },
    bygg: { x: '18 000', p: 15, ff: '1,15', y: '20 700' },
    el: { x: '4 400', p: 20, ff: '1,20', y: '5 280' },
    fordon: { x: '640', p: 40, ff: '1,40', y: '896' },
    frisor: { x: '96', p: 75, ff: '1,75', y: '168' },
    handel: { x: '480', p: 120, ff: '2,20', y: '1 056' },
    hotell: { x: '14', p: 150, ff: '2,50', y: '35' },
    industri: { x: '85', p: 30, ff: '1,30', y: '110,50' },
    natur: { x: '60', p: 40, ff: '1,40', y: '84' },
    restaurang: { x: '28', p: 250, ff: '3,50', y: '98' },
    vvs: { x: '1 200', p: 25, ff: '1,25', y: '1 500' },
    vard: { x: '35', p: 60, ff: '1,60', y: '56' }
  };

  /* Förändringsfaktor i procentform → decimalform, sedan faktorn gånger
   * ett värde. Delas av moms (ex 1) och påslag (ex 4); bara rubriker och
   * tankar skiljer sig. o: { start, rubrik, ny, gammalt, rimligt } */
  function faktorGanger(tabell, o) {
    return function (cfg, F) {
      var d = variant(tabell, cfg);
      var T = V.mathTools(F), acts = T.acts, padL = T.padL, y, xx, xe;
      var tanke = V.mkTanke(T);
      tanke(20, o.start(d), 0);
      y = 180;
      T.str('Förändringsfaktor', padL, y - 1.6 * F, null, 0.62);
      xx = T.str('100 %+' + d.p + ' %=' + (100 + d.p) + ' %', padL, y);
      T.stepEnd();
      tanke(y, [
        [['Faktorn ska användas i en']],
        [['multiplikation, så den']],
        [['skrivs i decimalform.']]
      ], 1.05);
      T.str('=' + d.ff, xx, y);
      T.stepEnd();

      tanke(y, o.ganger(d));
      y += 3.6 * F;
      T.str(o.rubrik, padL, y - 1.6 * F, null, 0.62);
      xx = T.str(d.ff + '·' + d.x, padL, y);
      T.stepEnd();
      T.str('=' + d.y, xx, y);
      T.stepEnd();

      tanke(y, o.rimligt(d));
      y += 2.4 * F;
      xe = T.str('Svar: ' + d.y + ' kr', padL, y);
      T.underline(xe, y);
      T.stepEnd();
      return { acts: acts, contentW: 620, lastBase: y + 0.9 * F, padL: padL };
    };
  }
  function medP(tab, nyckel) {
    var ut = {};
    Object.keys(tab).forEach(function (k) {
      var r = tab[k], c = {};
      Object.keys(r).forEach(function (n) { c[n] = r[n]; });
      c.p = r[nyckel];
      ut[k] = c;
    });
    return ut;
  }

  /* -------- scen: priset med moms (ma1a-4.4 ex 1). */
  window.HANDSKRIFT.registrera('ma1a-momspa', faktorGanger(medP(MOMSPA, 'm'), {
    start: function (d) {
      return [[['Momsen läggs på priset']], [['utan moms, som är 100 %.']], [['Momsen är ' + d.p + ' %.']]];
    },
    rubrik: 'Priset med moms',
    ganger: function (d) {
      return [[['Priset med moms är faktorn']], [['gånger priset utan moms.']]];
    },
    rimligt: function (d) {
      return [[['Rimligt: priset med moms']], [['ska vara större än']], [[d.x + ' kr.']]];
    }
  }));

  /* -------- scen: priset efter påslag (ma1a-4.4 ex 4). */
  window.HANDSKRIFT.registrera('ma1a-paslag', faktorGanger(PASLAG, {
    start: function (d) {
      return [[['Påslaget räknas på']], [['inköpspriset, som är 100 %.']], [['Påslaget är ' + d.p + ' %.']]];
    },
    rubrik: 'Priset efter påslaget',
    ganger: function (d) {
      return [[['Priset är faktorn gånger']], [['inköpspriset.']]];
    },
    rimligt: function (d) {
      return [[['Rimligt: priset ska vara']], [['större än inköpspriset.']]];
    }
  }));

  /* -------- scen: priset utan moms och momsen (ma1a-4.4 ex 2).
   * a) dela med förändringsfaktorn, b) skillnaden. */
  window.HANDSKRIFT.registrera('ma1a-momsbort', function (cfg, F) {
    var d = variant(MOMSBORT, cfg);
    var T = V.mathTools(F), acts = T.acts, padL = T.padL, y, xx, xe;
    var tanke = V.mkTanke(T);
    tanke(20, [
      [['Priset med moms är ' + d.ff]],
      [['gånger priset utan moms.']],
      [['Då delar jag med ' + d.ff + '.']]
    ], 0);
    y = 175;
    T.str('a)', padL, y);
    y += 3.2 * F;
    etikett(T, 'Priset utan moms', padL, y, F);
    xx = T.str('utan moms=', padL, y);
    xx = T.fracH(d.y, d.ff, xx, y);
    T.stepEnd();
    T.str('=' + d.x, xx, y);
    T.stepEnd();
    y += 2.8 * F;
    xe = T.str('Svar: ' + d.x + ' kr', padL, y);
    T.underline(xe, y);
    T.stepEnd();

    tanke(y, [
      [['Momsen är skillnaden mellan']],
      [['priset med och utan moms.']]
    ]);
    y += 3.6 * F;
    T.str('b)', padL, y);
    y += 2.2 * F;
    T.str('momsen=' + d.y + '-' + d.x + '=' + d.mk, padL, y);
    T.stepEnd();

    tanke(y, [
      [['Kontroll: ' + d.m + ' % av ' + d.x + ' kr']],
      [['är ' + d.mk + ' kr. Det stämmer.']]
    ]);
    y += 2.4 * F;
    xe = T.str('Svar: ' + d.mk + ' kr', padL, y);
    T.underline(xe, y);
    T.stepEnd();
    return { acts: acts, contentW: 620, lastBase: y + 0.9 * F, padL: padL };
  });

  /* -------- scen: momsen är 20 % av priset med moms (ma1a-4.4 ex 3).
   * Ingen variant. */
  window.HANDSKRIFT.registrera('ma1a-moms20', function (cfg, F) {
    var T = V.mathTools(F), acts = T.acts, padL = T.padL, y, xx, xe;
    var tanke = V.mkTanke(T);
    tanke(20, [
      [['25 % moms ger förändrings-']],
      [['faktorn 1,25.']]
    ], 0);
    y = 170;
    T.str('a)', padL, y);
    y += 2.2 * F;
    T.str('1,25·80=100', padL, y);
    T.stepEnd();
    y += 2.4 * F;
    xe = T.str('Svar: 100 kr', padL, y);
    T.underline(xe, y);
    T.stepEnd();

    tanke(y, [
      [['Momsen är skillnaden mellan']],
      [['priset med och utan moms.']]
    ]);
    y += 3.6 * F;
    T.str('b)', padL, y);
    y += 2.2 * F;
    T.str('momsen=100-80=20', padL, y);
    T.stepEnd();

    tanke(y, [
      [['Momsen räknas på 80 kr, men']],
      [['här jämför jag den med priset']],
      [['med moms, 100 kr.']]
    ]);
    y += 3.4 * F;
    etikett(T, 'Andelen', padL, y, F);
    xx = T.str('andelen=', padL, y);
    xx = T.fracH('20', '100', xx, y);
    T.str('=0,20=20 %', xx, y);
    T.stepEnd();

    y += 2.8 * F;
    xe = T.str('Svar: 20 %', padL, y);
    T.underline(xe, y);
    T.stepEnd();
    return { acts: acts, contentW: 620, lastBase: y + 0.9 * F, padL: padL };
  });

  /* ======================================================================
   * ma1a-4.5 Förändringar i flera steg och tillbaka till ursprunget
   * Tabellerna är genererade tillsammans med textlösningarna (samma tal).
   * ==================================================================== */
  var TVASTEG = {
    standard: { g: '500', u: 'kr', r1: '100 %-20 %=80 %=0,80', r2: '100 %-10 %=90 %=0,90', f1: '0,80', f2: '0,90', f: '0,72', fp: '72', ny: '360', tot: '28', upp: false },
    barn: { g: '1 500', u: 'kr', r1: '100 %+10 %=110 %=1,10', r2: '100 %+5 %=105 %=1,05', f1: '1,10', f2: '1,05', f: '1,155', fp: '115,5', ny: '1 732,50', tot: '15,5', upp: true },
    bygg: { g: '12 000', u: 'kr', r1: '100 %+25 %=125 %=1,25', r2: '100 %-10 %=90 %=0,90', f1: '1,25', f2: '0,90', f: '1,125', fp: '112,5', ny: '13 500', tot: '12,5', upp: true },
    el: { g: '150', u: 'öre', r1: '100 %+30 %=130 %=1,30', r2: '100 %-20 %=80 %=0,80', f1: '1,30', f2: '0,80', f: '1,04', fp: '104', ny: '156', tot: '4', upp: true },
    fordon: { g: '600 000', u: 'kr', r1: '100 %-15 %=85 %=0,85', r2: '100 %-10 %=90 %=0,90', f1: '0,85', f2: '0,90', f: '0,765', fp: '76,5', ny: '459 000', tot: '23,5', upp: false },
    frisor: { g: '600', u: 'kr', r1: '100 %+5 %=105 %=1,05', r2: '100 %+4 %=104 %=1,04', f1: '1,05', f2: '1,04', f: '1,092', fp: '109,2', ny: '655,20', tot: '9,2', upp: true },
    handel: { g: '2 000', u: 'kr', r1: '100 %-30 %=70 %=0,70', r2: '100 %-20 %=80 %=0,80', f1: '0,70', f2: '0,80', f: '0,56', fp: '56', ny: '1 120', tot: '44', upp: false },
    hotell: { g: '1 200', u: 'kr', r1: '100 %+40 %=140 %=1,40', r2: '100 %-25 %=75 %=0,75', f1: '1,40', f2: '0,75', f: '1,05', fp: '105', ny: '1 260', tot: '5', upp: true },
    industri: { g: '2 000', u: 'detaljer', r1: '100 %+20 %=120 %=1,20', r2: '100 %-15 %=85 %=0,85', f1: '1,20', f2: '0,85', f: '1,02', fp: '102', ny: '2 040', tot: '2', upp: true },
    natur: { g: '4 000', u: 'm^3', r1: '100 %+4 %=104 %=1,04', r2: '100 %-25 %=75 %=0,75', f1: '1,04', f2: '0,75', f: '0,78', fp: '78', ny: '3 120', tot: '22', upp: false },
    restaurang: { g: '240', u: 'kr', r1: '100 %+25 %=125 %=1,25', r2: '100 %+10 %=110 %=1,10', f1: '1,25', f2: '1,10', f: '1,375', fp: '137,5', ny: '330', tot: '37,5', upp: true },
    vvs: { g: '20 000', u: 'kWh', r1: '100 %-20 %=80 %=0,80', r2: '100 %-50 %=50 %=0,50', f1: '0,80', f2: '0,50', f: '0,4', fp: '40', ny: '8 000', tot: '60', upp: false },
    vard: { g: '80', u: 'mg', r1: '100 %-25 %=75 %=0,75', r2: '100 %-50 %=50 %=0,50', f1: '0,75', f2: '0,50', f: '0,375', fp: '37,5', ny: '30', tot: '62,5', upp: false }
  };

  var URSPRUNG = {
    standard: { y: '3 240', u: 'kr', r: '100 %+8 %=108 %=1,08', f: '1,08', g: '3 000' },
    barn: { y: '28 600', u: 'kr', r: '100 %+4 %=104 %=1,04', f: '1,04', g: '27 500' },
    bygg: { y: '4 600', u: 'kr', r: '100 %+15 %=115 %=1,15', f: '1,15', g: '4 000' },
    el: { y: '1 840', u: 'kr', r: '100 %-20 %=80 %=0,80', f: '0,80', g: '2 300' },
    fordon: { y: '168 000', u: 'kr', r: '100 %-30 %=70 %=0,70', f: '0,70', g: '240 000' },
    frisor: { y: '1 590', u: 'kr', r: '100 %+6 %=106 %=1,06', f: '1,06', g: '1 500' },
    handel: { y: '840', u: 'kr', r: '100 %-30 %=70 %=0,70', f: '0,70', g: '1 200' },
    hotell: { y: '975', u: 'kr', r: '100 %-25 %=75 %=0,75', f: '0,75', g: '1 300' },
    industri: { y: '560', u: 'detaljer', r: '100 %+12 %=112 %=1,12', f: '1,12', g: '500' },
    natur: { y: '7 200', u: 'kg', r: '100 %-10 %=90 %=0,90', f: '0,90', g: '8 000' },
    restaurang: { y: '112', u: 'kr', r: '100 %+12 %=112 %=1,12', f: '1,12', g: '100' },
    vvs: { y: '15 000', u: 'kr', r: '100 %+25 %=125 %=1,25', f: '1,25', g: '12 000' },
    vard: { y: '30 900', u: 'kr', r: '100 %+3 %=103 %=1,03', f: '1,03', g: '30 000' }
  };

  function medEnhet(tal, u) { return tal + (u ? ' ' + u : ''); }

  /* -------- scen: två förändringar efter varandra (ma1a-4.5 ex 1).
   * a) faktorerna, total faktor, nya värdet. b) total förändring. */
  window.HANDSKRIFT.registrera('ma1a-tvasteg', function (cfg, F) {
    var d = variant(TVASTEG, cfg);
    var T = V.mathTools(F), acts = T.acts, padL = T.padL, y, xx, xe;
    var tanke = V.mkTanke(T);
    tanke(20, [
      [['Varje förändring får sin']],
      [['egen förändringsfaktor.']]
    ], 0);
    y = 175;
    T.str('a)', padL, y);
    y += 3.0 * F;
    T.str('Förändringsfaktorer', padL, y - 1.6 * F, null, 0.62);
    T.str(d.r1, padL, y);
    T.stepEnd();
    y += 2.4 * F;
    T.str(d.r2, padL, y);
    T.stepEnd();

    tanke(y, [
      [['Den andra förändringen räknas']],
      [['på det nya värdet, så jag']],
      [['multiplicerar med båda.']]
    ], 1.05);
    y += 3.6 * F;
    T.str('Total förändringsfaktor', padL, y - 1.6 * F, null, 0.62);
    T.str(d.f1 + '·' + d.f2 + '=' + d.f, padL, y);
    T.stepEnd();
    y += 2.6 * F;
    xx = T.str(d.f + '·' + d.g, padL, y);
    T.stepEnd();
    T.str('=' + d.ny, xx, y);
    T.stepEnd();
    y += 2.4 * F;
    xe = T.str('Svar: ' + medEnhet(d.ny, d.u), padL, y);
    T.underline(xe, y);
    T.stepEnd();

    tanke(y, [
      [['Den totala faktorn ' + d.f + ' är ' + d.fp + ' %.']],
      [['Jag jämför med de 100 % jag']],
      [['hade från början.']]
    ]);
    y += 3.6 * F;
    T.str('b)', padL, y);
    y += 2.2 * F;
    T.str(d.upp ? d.fp + ' %-100 %=' + d.tot + ' %' : '100 %-' + d.fp + ' %=' + d.tot + ' %', padL, y);
    T.stepEnd();
    y += 2.4 * F;
    xe = T.str('Svar: ' + (d.upp ? 'Ökning' : 'Minskning') + ' med ' + d.tot + ' %', padL, y);
    T.underline(xe, y);
    T.stepEnd();
    return { acts: acts, contentW: 620, lastBase: y + 0.9 * F, padL: padL };
  });

  /* -------- scen: värdet före förändringen (ma1a-4.5 ex 2). */
  window.HANDSKRIFT.registrera('ma1a-ursprung', function (cfg, F) {
    var d = variant(URSPRUNG, cfg);
    var T = V.mathTools(F), acts = T.acts, padL = T.padL, y, xx, xe;
    var tanke = V.mkTanke(T);
    tanke(20, [
      [['Det gamla värdet gånger']],
      [['förändringsfaktorn är det']],
      [['nya värdet.']]
    ], 0);
    y = 180;
    T.str('Förändringsfaktor', padL, y - 1.6 * F, null, 0.62);
    T.str(d.r, padL, y);
    T.stepEnd();

    tanke(y, [
      [['Jag räknar baklänges och']],
      [['delar det nya värdet']],
      [['med ' + d.f + '.']]
    ], 1.05);
    y += 4.0 * F;
    etikett(T, 'Gamla värdet', padL, y, F);
    xx = T.str('gamla värdet=', padL, y);
    xx = T.fracH(d.y, d.f, xx, y);
    T.stepEnd();
    T.str('=' + d.g, xx, y);
    T.stepEnd();

    tanke(y, [
      [['Kontroll: ' + d.f + ' gånger ' + d.g]],
      [['blir ' + d.y + '. Det stämmer.']]
    ], 1.05);
    y += 2.8 * F;
    xe = T.str('Svar: ' + medEnhet(d.g, d.u), padL, y);
    T.underline(xe, y);
    T.stepEnd();
    return { acts: acts, contentW: 620, lastBase: y + 0.9 * F, padL: padL };
  });

  /* -------- scen: upp och ned igen (ma1a-4.5 ex 3). Ingen variant. */
  window.HANDSKRIFT.registrera('ma1a-uppned', function (cfg, F) {
    var T = V.mathTools(F), acts = T.acts, padL = T.padL, y, xx, xe;
    var tanke = V.mkTanke(T);
    tanke(20, [
      [['Höjningen har faktorn 1,20']],
      [['och sänkningen 0,80. Jag']],
      [['multiplicerar dem.']]
    ], 0);
    y = 175;
    T.str('a)', padL, y);
    y += 2.2 * F;
    T.str('1,20·0,80=0,96=96 %', padL, y);
    T.stepEnd();

    tanke(y, [
      [['96 % är mindre än 100 %.']],
      [['Priset har blivit 4 % lägre.']]
    ]);
    y += 2.4 * F;
    xe = T.str('Svar: Nej, 4 % lägre', padL, y);
    T.underline(xe, y);
    T.stepEnd();

    tanke(y, [
      [['Vilken faktor gör 0,80 till 1?']],
      [['Jag delar 1 med 0,80.']]
    ]);
    y += 3.6 * F;
    T.str('b)', padL, y);
    y += 3.0 * F;
    xx = T.fracH('1', '0,80', padL, y);
    xx = T.str('=', xx, y);
    xx = T.fracH('10', '8', xx, y);
    T.stepEnd();
    T.str('=1,25=125 %', xx, y);
    T.stepEnd();
    y += 2.8 * F;
    xe = T.str('Svar: Med 25 %', padL, y);
    T.underline(xe, y);
    T.stepEnd();
    return { acts: acts, contentW: 620, lastBase: y + 0.9 * F, padL: padL };
  });

  /* ======================================================================
   * ma1a-4.6 Index och KPI (KPI: SCB, 1980 = 100)
   * Tabellerna är genererade tillsammans med textlösningarna (samma tal).
   * ==================================================================== */
  var INDEX = {
    standard: { x: '80', y: '128', a0: '2020', a1: '2025', f: '1,6', I: '160', okn: '60' },
    barn: { x: '1 500', y: '1 800', a0: '2020', a1: '2025', f: '1,2', I: '120', okn: '20' },
    bygg: { x: '8 000', y: '12 400', a0: '2020', a1: '2023', f: '1,55', I: '155', okn: '55' },
    el: { x: '2 000', y: '2 700', a0: '2020', a1: '2024', f: '1,35', I: '135', okn: '35' },
    fordon: { x: '15', y: '21', a0: '2020', a1: '2023', f: '1,4', I: '140', okn: '40' },
    frisor: { x: '400', y: '500', a0: '2018', a1: '2025', f: '1,25', I: '125', okn: '25' },
    handel: { x: '50', y: '70', a0: '2020', a1: '2024', f: '1,4', I: '140', okn: '40' },
    hotell: { x: '1 200', y: '1 500', a0: '2019', a1: '2024', f: '1,25', I: '125', okn: '25' },
    industri: { x: '9 000', y: '13 500', a0: '2020', a1: '2022', f: '1,5', I: '150', okn: '50' },
    natur: { x: '3 500', y: '8 400', a0: '2020', a1: '2022', f: '2,4', I: '240', okn: '140' },
    restaurang: { x: '90', y: '117', a0: '2020', a1: '2024', f: '1,3', I: '130', okn: '30' },
    vvs: { x: '60', y: '84', a0: '2020', a1: '2024', f: '1,4', I: '140', okn: '40' },
    vard: { x: '50', y: '90', a0: '2019', a1: '2021', f: '1,8', I: '180', okn: '80' }
  };

  var REALLON = {
    standard: { namn: 'Amir', x: '25 000', y: '32 000', beh: '33 348', mer: false },
    barn: { namn: 'Sara', x: '22 500', y: '29 500', beh: '30 013', mer: false },
    bygg: { namn: 'Jonas', x: '29 000', y: '39 500', beh: '38 683', mer: true },
    el: { namn: 'Fatima', x: '30 000', y: '41 000', beh: '40 017', mer: true },
    fordon: { namn: 'Erik', x: '27 000', y: '35 500', beh: '36 016', mer: false },
    frisor: { namn: 'Leo', x: '22 000', y: '30 000', beh: '29 346', mer: true },
    handel: { namn: 'Maja', x: '24 000', y: '31 500', beh: '32 014', mer: false },
    hotell: { namn: 'Ali', x: '24 500', y: '32 500', beh: '32 681', mer: false },
    industri: { namn: 'Hanna', x: '28 000', y: '38 000', beh: '37 349', mer: true },
    natur: { namn: 'Oskar', x: '24 000', y: '32 500', beh: '32 014', mer: true },
    restaurang: { namn: 'Linnea', x: '25 000', y: '33 000', beh: '33 348', mer: false },
    vvs: { namn: 'Kevin', x: '30 000', y: '41 500', beh: '40 017', mer: true },
    vard: { namn: 'Amina', x: '25 500', y: '34 500', beh: '34 015', mer: true }
  };

  /* -------- scen: prisindex (ma1a-4.6 ex 1). */
  window.HANDSKRIFT.registrera('ma1a-index', function (cfg, F) {
    var d = variant(INDEX, cfg);
    var T = V.mathTools(F), acts = T.acts, padL = T.padL, y, xx, xe;
    var tanke = V.mkTanke(T);
    tanke(20, [
      [['Basåret ' + d.a0 + ' har index 100.']],
      [['Jag delar priset år ' + d.a1 + ' med']],
      [['priset ' + d.a0 + ' och tar gånger 100.']]
    ], 0);
    y = 190;
    etikett(T, 'Indextal', padL, y, F);
    xx = T.str('index=', padL, y);
    xx = T.fracH(d.y, d.x, xx, y);
    xx = T.str('·100', xx, y);
    T.stepEnd();
    y += 3.0 * F;
    T.str('=' + d.f + '·100=' + d.I, padL, y);
    T.stepEnd();

    tanke(y, [
      [['Priset år ' + d.a1 + ' är ' + d.I + ' % av']],
      [['priset år ' + d.a0 + ', alltså ' + d.okn + ' %']],
      [['högre.']]
    ], 1.05);
    y += 2.8 * F;
    xe = T.str('Svar: Indextalet är ' + d.I, padL, y);
    T.underline(xe, y);
    T.stepEnd();
    return { acts: acts, contentW: 620, lastBase: y + 0.9 * F, padL: padL };
  });

  /* -------- scen: lönen och priserna (ma1a-4.6 ex 2). KPI 2015 och 2025. */
  window.HANDSKRIFT.registrera('ma1a-reallon', function (cfg, F) {
    var d = variant(REALLON, cfg);
    var T = V.mathTools(F), acts = T.acts, padL = T.padL, y, xx, xe;
    var tanke = V.mkTanke(T);
    tanke(20, [
      [['Priserna har ökat lika']],
      [['mycket som KPI. Lönen måste']],
      [['öka med samma faktor.']]
    ], 0);
    y = 175;
    T.str('a)', padL, y);
    y += 3.2 * F;
    etikett(T, 'Lönen som behövs år 2025', padL, y, F);
    xx = T.str(d.x + '·', padL, y);
    xx = T.fracH('417,98', '313,35', xx, y);
    T.stepEnd();
    T.str('≈' + d.beh, xx, y);
    T.stepEnd();
    y += 2.8 * F;
    xe = T.str('Svar: Cirka ' + d.beh + ' kr', padL, y);
    T.underline(xe, y);
    T.stepEnd();

    tanke(y, [
      [['Lönen blev ' + d.y + ' kr. Det är']],
      [[(d.mer ? 'mer' : 'mindre') + ' än ' + d.beh + ' kr.']]
    ]);
    y += 3.6 * F;
    T.str('b)', padL, y);
    y += 2.2 * F;
    T.str(d.y + (d.mer ? '>' : '<') + d.beh, padL, y);
    T.stepEnd();
    y += 2.4 * F;
    xe = T.str('Svar: Lönen har ökat ' + (d.mer ? 'mer' : 'mindre'), padL, y);
    T.underline(xe, y);
    y += 2.0 * F;
    T.str('än priserna.', padL, y);
    T.stepEnd();
    return { acts: acts, contentW: 620, lastBase: y + 0.9 * F, padL: padL };
  });

  /* -------- scen: inflationen ett år (ma1a-4.6 ex 3). Ingen variant. */
  window.HANDSKRIFT.registrera('ma1a-inflation', function (cfg, F) {
    var T = V.mathTools(F), acts = T.acts, padL = T.padL, y, xx, xe;
    var tanke = V.mkTanke(T);
    tanke(20, [
      [['Förändringsfaktorn är KPI']],
      [['år 2023 delat med KPI']],
      [['år 2022.']]
    ], 0);
    y = 190;
    etikett(T, 'Förändringsfaktor', padL, y, F);
    xx = T.fracH('403,70', '371,91', padL, y);
    T.stepEnd();
    T.str('≈1,085=108,5 %', xx, y);
    T.stepEnd();

    tanke(y, [
      [['Jämför med de 100 % priserna']],
      [['var året innan.']]
    ], 1.05);
    y += 3.0 * F;
    T.str('108,5 %-100 %=8,5 %', padL, y);
    T.stepEnd();
    y += 2.4 * F;
    xe = T.str('Svar: Cirka 8,5 %', padL, y);
    T.underline(xe, y);
    T.stepEnd();
    return { acts: acts, contentW: 620, lastBase: y + 0.9 * F, padL: padL };
  });


  /* ======================================================================
   * ma1a-5.1 Lön, skatt och budget, ma1a-5.2 Sparande och ränta på ränta,
   * ma1a-5.3 Lån, ränta och amortering.
   * Tabellerna är genererade tillsammans med textlösningarna (samma tal).
   * ==================================================================== */
  var LON = {
    standard: { t: '145', h: '160', b: '23 200', s: 30, sk: 70, f: '0,70', n: '16 240' },
    barn: { t: '150', h: '96', b: '14 400', s: 30, sk: 70, f: '0,70', n: '10 080' },
    bygg: { t: '172', h: '165', b: '28 380', s: 30, sk: 70, f: '0,70', n: '19 866' },
    el: { t: '160', h: '168', b: '26 880', s: 30, sk: 70, f: '0,70', n: '18 816' },
    fordon: { t: '185', h: '160', b: '29 600', s: 31, sk: 69, f: '0,69', n: '20 424' },
    frisor: { t: '155', h: '140', b: '21 700', s: 30, sk: 70, f: '0,70', n: '15 190' },
    handel: { t: '160', h: '80', b: '12 800', s: 30, sk: 70, f: '0,70', n: '8 960' },
    hotell: { t: '158', h: '150', b: '23 700', s: 30, sk: 70, f: '0,70', n: '16 590' },
    industri: { t: '178', h: '160', b: '28 480', s: 30, sk: 70, f: '0,70', n: '19 936' },
    natur: { t: '152', h: '170', b: '25 840', s: 30, sk: 70, f: '0,70', n: '18 088' },
    restaurang: { t: '165', h: '150', b: '24 750', s: 30, sk: 70, f: '0,70', n: '17 325' },
    vvs: { t: '168', h: '155', b: '26 040', s: 30, sk: 70, f: '0,70', n: '18 228' },
    vard: { t: '170', h: '128', b: '21 760', s: 30, sk: 70, f: '0,70', n: '15 232' }
  };

  var TILLAGG = {
    standard: { rub: 'OB-tillägg', a: '45', b: '18', x: '810', m: '27 000', y: '27 810', lon: 'Månadslön' },
    barn: { rub: 'OB-tillägg', a: '26', b: '24', x: '624', m: '27 500', y: '28 124', lon: 'Månadslön' },
    bygg: { rub: 'Övertid', a: '310', b: '10', x: '3 100', m: '34 000', y: '37 100', lon: 'Månadslön' },
    el: { rub: 'Beredskap', a: '55', b: '40', x: '2 200', m: '33 000', y: '35 200', lon: 'Månadslön' },
    fordon: { rub: 'OB-tillägg', a: '40', b: '22', x: '880', m: '31 000', y: '31 880', lon: 'Månadslön' },
    frisor: { rub: 'Provision', a: '0,10', b: '15 000', x: '1 500', m: '24 000', y: '25 500', lon: 'Grundlön' },
    handel: { rub: 'OB-tillägg', a: '164', b: '16', x: '2 624', m: '27 000', y: '29 624', lon: 'Månadslön' },
    hotell: { rub: 'OB-tillägg', a: '52', b: '40', x: '2 080', m: '26 500', y: '28 580', lon: 'Månadslön' },
    industri: { rub: 'Skifttillägg', a: '32', b: '80', x: '2 560', m: '30 000', y: '32 560', lon: 'Månadslön' },
    natur: { rub: 'Helgtillägg', a: '60', b: '16', x: '960', m: '27 000', y: '27 960', lon: 'Månadslön' },
    restaurang: { rub: 'OB-tillägg', a: '28', b: '30', x: '840', m: '27 500', y: '28 340', lon: 'Månadslön' },
    vvs: { rub: 'Beredskap', a: '45', b: '48', x: '2 160', m: '30 000', y: '32 160', lon: 'Månadslön' },
    vard: { rub: 'OB-tillägg', a: '62', b: '24', x: '1 488', m: '29 000', y: '30 488', lon: 'Månadslön' }
  };

  var SPARANDE = {
    standard: { k: '20 000', p: '3', pp: '103', f: '1,03', n: 5, v1: '20 600', vn: '23 185,48', fond: 0 },
    barn: { k: '12 000', p: '2,5', pp: '102,5', f: '1,025', n: 4, v1: '12 300', vn: '13 245,75', fond: 0 },
    bygg: { k: '30 000', p: '3', pp: '103', f: '1,03', n: 5, v1: '30 900', vn: '34 778,22', fond: 0 },
    el: { k: '25 000', p: '4', pp: '104', f: '1,04', n: 6, v1: '26 000', vn: '31 632,98', fond: 1 },
    fordon: { k: '35 000', p: '3', pp: '103', f: '1,03', n: 3, v1: '36 050', vn: '38 245,45', fond: 0 },
    frisor: { k: '40 000', p: '6', pp: '106', f: '1,06', n: 8, v1: '42 400', vn: '63 753,92', fond: 1 },
    handel: { k: '15 000', p: '2,5', pp: '102,5', f: '1,025', n: 4, v1: '15 375', vn: '16 557,19', fond: 0 },
    hotell: { k: '18 000', p: '3', pp: '103', f: '1,03', n: 3, v1: '18 540', vn: '19 669,09', fond: 0 },
    industri: { k: '50 000', p: '7', pp: '107', f: '1,07', n: 10, v1: '53 500', vn: '98 357,57', fond: 1 },
    natur: { k: '40 000', p: '3', pp: '103', f: '1,03', n: 5, v1: '41 200', vn: '46 370,96', fond: 0 },
    restaurang: { k: '60 000', p: '5', pp: '105', f: '1,05', n: 6, v1: '63 000', vn: '80 405,74', fond: 1 },
    vvs: { k: '25 000', p: '2,5', pp: '102,5', f: '1,025', n: 4, v1: '25 625', vn: '27 595,32', fond: 0 },
    vard: { k: '20 000', p: '3', pp: '103', f: '1,03', n: 3, v1: '20 600', vn: '21 854,54', fond: 0 }
  };

  var SPARMAL = {
    standard: { x: '50 000', f: '1,03', n: 4, ins: '44 424', namn: 'Wilma' },
    barn: { x: '30 000', f: '1,025', n: 3, ins: '27 858', namn: 'Hugo' },
    bygg: { x: '80 000', f: '1,03', n: 5, ins: '69 009', namn: 'Elsa' },
    el: { x: '120 000', f: '1,04', n: 6, ins: '94 838', namn: 'Ahmed' },
    fordon: { x: '45 000', f: '1,03', n: 2, ins: '42 417', namn: 'Linnea' },
    frisor: { x: '150 000', f: '1,06', n: 8, ins: '94 112', namn: 'Theo' },
    handel: { x: '40 000', f: '1,025', n: 4, ins: '36 238', namn: 'Moa' },
    hotell: { x: '25 000', f: '1,03', n: 3, ins: '22 879', namn: 'Erik' },
    industri: { x: '100 000', f: '1,07', n: 10, ins: '50 835', namn: 'Selma' },
    natur: { x: '90 000', f: '1,03', n: 5, ins: '77 635', namn: 'Hampus' },
    restaurang: { x: '200 000', f: '1,05', n: 6, ins: '149 243', namn: 'Ebba' },
    vvs: { x: '60 000', f: '1,025', n: 4, ins: '54 357', namn: 'Ali' },
    vard: { x: '30 000', f: '1,03', n: 3, ins: '27 454', namn: 'Julia' }
  };

  var LAN = {
    standard: { l: '120 000', n: 5, man: 60, a: '2 000', p: '6', r: '0,06', ra: '7 200', rm: '600', tot: '2 600' },
    barn: { l: '60 000', n: 5, man: 60, a: '1 000', p: '7,2', r: '0,072', ra: '4 320', rm: '360', tot: '1 360' },
    bygg: { l: '240 000', n: 5, man: 60, a: '4 000', p: '6', r: '0,06', ra: '14 400', rm: '1 200', tot: '5 200' },
    el: { l: '180 000', n: 5, man: 60, a: '3 000', p: '5', r: '0,05', ra: '9 000', rm: '750', tot: '3 750' },
    fordon: { l: '960 000', n: 8, man: 96, a: '10 000', p: '6', r: '0,06', ra: '57 600', rm: '4 800', tot: '14 800' },
    frisor: { l: '150 000', n: 5, man: 60, a: '2 500', p: '8', r: '0,08', ra: '12 000', rm: '1 000', tot: '3 500' },
    handel: { l: '72 000', n: 3, man: 36, a: '2 000', p: '7,5', r: '0,075', ra: '5 400', rm: '450', tot: '2 450' },
    hotell: { l: '360 000', n: 10, man: 120, a: '3 000', p: '5', r: '0,05', ra: '18 000', rm: '1 500', tot: '4 500' },
    industri: { l: '1 200 000', n: 10, man: 120, a: '10 000', p: '6', r: '0,06', ra: '72 000', rm: '6 000', tot: '16 000' },
    natur: { l: '720 000', n: 10, man: 120, a: '6 000', p: '6', r: '0,06', ra: '43 200', rm: '3 600', tot: '9 600' },
    restaurang: { l: '300 000', n: 5, man: 60, a: '5 000', p: '7,2', r: '0,072', ra: '21 600', rm: '1 800', tot: '6 800' },
    vvs: { l: '240 000', n: 5, man: 60, a: '4 000', p: '7,5', r: '0,075', ra: '18 000', rm: '1 500', tot: '5 500' },
    vard: { l: '90 000', n: 5, man: 60, a: '1 500', p: '8', r: '0,08', ra: '7 200', rm: '600', tot: '2 100' }
  };

  var LANSENARE = {
    standard: { l: '150 000', am: '2 500', k: 2, man: 24, s: '60 000', sk: '90 000', r: '0,06', ra: '5 400', rm: '450', tot: '2 950' },
    barn: { l: '80 000', am: '1 500', k: 2, man: 24, s: '36 000', sk: '44 000', r: '0,072', ra: '3 168', rm: '264', tot: '1 764' },
    bygg: { l: '300 000', am: '5 000', k: 3, man: 36, s: '180 000', sk: '120 000', r: '0,06', ra: '7 200', rm: '600', tot: '5 600' },
    el: { l: '200 000', am: '4 000', k: 2, man: 24, s: '96 000', sk: '104 000', r: '0,054', ra: '5 616', rm: '468', tot: '4 468' },
    fordon: { l: '1 440 000', am: '15 000', k: 4, man: 48, s: '720 000', sk: '720 000', r: '0,06', ra: '43 200', rm: '3 600', tot: '18 600' },
    frisor: { l: '120 000', am: '2 000', k: 2, man: 24, s: '48 000', sk: '72 000', r: '0,075', ra: '5 400', rm: '450', tot: '2 450' },
    handel: { l: '96 000', am: '2 000', k: 2, man: 24, s: '48 000', sk: '48 000', r: '0,06', ra: '2 880', rm: '240', tot: '2 240' },
    hotell: { l: '480 000', am: '4 000', k: 5, man: 60, s: '240 000', sk: '240 000', r: '0,05', ra: '12 000', rm: '1 000', tot: '5 000' },
    industri: { l: '1 800 000', am: '15 000', k: 5, man: 60, s: '900 000', sk: '900 000', r: '0,06', ra: '54 000', rm: '4 500', tot: '19 500' },
    natur: { l: '900 000', am: '7 500', k: 4, man: 48, s: '360 000', sk: '540 000', r: '0,06', ra: '32 400', rm: '2 700', tot: '10 200' },
    restaurang: { l: '360 000', am: '6 000', k: 3, man: 36, s: '216 000', sk: '144 000', r: '0,072', ra: '10 368', rm: '864', tot: '6 864' },
    vvs: { l: '270 000', am: '4 500', k: 3, man: 36, s: '162 000', sk: '108 000', r: '0,06', ra: '6 480', rm: '540', tot: '5 040' },
    vard: { l: '100 000', am: '2 000', k: 2, man: 24, s: '48 000', sk: '52 000', r: '0,078', ra: '4 056', rm: '338', tot: '2 338' }
  };

  function rubrik(T, text, x, y, F) { T.str(text, x, y - 1.6 * F, null, 0.62); }
  /* Exponent med flera siffror: pennan läser '^' som upphöjt för ETT tecken. */
  function upph(n) { return String(n).split('').map(function (c) { return '^' + c; }).join(''); }
  function svar(T, text, x, y) { var xe = T.str(text, x, y); T.underline(xe, y); T.stepEnd(); }

  /* -------- scen: från timlön till nettolön (ma1a-5.1 ex 1). */
  window.HANDSKRIFT.registrera('ma1a-lon', function (cfg, F) {
    var d = variant(LON, cfg);
    var T = V.mathTools(F), acts = T.acts, padL = T.padL, y, xx;
    var tanke = V.mkTanke(T);
    tanke(20, [
      [['Bruttolönen är timlönen']],
      [['gånger antalet timmar.']]
    ], 0);
    y = 175;
    T.str('a)', padL, y);
    y += 3.0 * F;
    rubrik(T, 'Bruttolön', padL, y, F);
    xx = T.str(d.t + '·' + d.h, padL, y);
    T.stepEnd();
    T.str('=' + d.b, xx, y);
    T.stepEnd();
    y += 2.4 * F;
    svar(T, 'Svar: ' + d.b + ' kr', padL, y);

    tanke(y, [
      [['Skatten dras från brutto-']],
      [['lönen. Kvar blir ' + d.sk + ' % av den.']]
    ]);
    y += 3.6 * F;
    T.str('b)', padL, y);
    y += 3.0 * F;
    rubrik(T, 'Förändringsfaktor', padL, y, F);
    T.str('100 %-' + d.s + ' %=' + d.sk + ' %=' + d.f, padL, y);
    T.stepEnd();
    y += 3.6 * F;
    rubrik(T, 'Nettolön', padL, y, F);
    xx = T.str(d.f + '·' + d.b, padL, y);
    T.stepEnd();
    T.str('=' + d.n, xx, y);
    T.stepEnd();
    tanke(y, [
      [['Rimligt: nettolönen ska']],
      [['vara mindre än bruttolönen.']]
    ]);
    y += 2.4 * F;
    svar(T, 'Svar: ' + d.n + ' kr', padL, y);
    return { acts: acts, contentW: 620, lastBase: y + 0.9 * F, padL: padL };
  });

  /* -------- scen: lön med tillägg (ma1a-5.1 ex 2). */
  window.HANDSKRIFT.registrera('ma1a-tillagg', function (cfg, F) {
    var d = variant(TILLAGG, cfg);
    var T = V.mathTools(F), acts = T.acts, padL = T.padL, y, xx;
    var tanke = V.mkTanke(T);
    tanke(20, [
      [['Först räknar jag ut tillägget.']],
      [['Sedan lägger jag det till']],
      [[d.lon.toLowerCase() + 'en.']]
    ], 0);
    y = 185;
    rubrik(T, d.rub, padL, y, F);
    xx = T.str(d.a + '·' + d.b, padL, y);
    T.stepEnd();
    T.str('=' + d.x, xx, y);
    T.stepEnd();

    tanke(y, [
      [['Bruttolönen är ' + d.lon.toLowerCase() + 'en']],
      [['plus tillägget.']]
    ], 1.05);
    y += 3.6 * F;
    rubrik(T, 'Bruttolön', padL, y, F);
    xx = T.str(d.m + '+' + d.x, padL, y);
    T.stepEnd();
    T.str('=' + d.y, xx, y);
    T.stepEnd();
    y += 2.4 * F;
    svar(T, 'Svar: ' + d.y + ' kr', padL, y);
    return { acts: acts, contentW: 620, lastBase: y + 0.9 * F, padL: padL };
  });

  /* -------- scen: en budget som går ihop (ma1a-5.1 ex 3). Ingen variant. */
  window.HANDSKRIFT.registrera('ma1a-budget', function (cfg, F) {
    var T = V.mathTools(F), acts = T.acts, padL = T.padL, y, xx, xe;
    var tanke = V.mkTanke(T);
    tanke(20, [
      [['Jag lägger först ihop']],
      [['alla utgifterna.']]
    ], 0);
    y = 175;
    T.str('a)', padL, y);
    y += 3.0 * F;
    rubrik(T, 'Utgifter', padL, y, F);
    T.str('6 800+3 200+550+250', padL, y);
    T.stepEnd();
    y += 2.4 * F;
    xx = T.str('+150+650+2 000', padL, y);
    T.stepEnd();
    T.str('=13 600', xx, y);
    T.stepEnd();

    tanke(y, [
      [['Kvar blir nettolönen']],
      [['minus utgifterna.']]
    ], 1.05);
    y += 3.6 * F;
    rubrik(T, 'Kvar', padL, y, F);
    T.str('19 600-13 600=6 000', padL, y);
    T.stepEnd();
    y += 2.4 * F;
    svar(T, 'Svar: 6 000 kr', padL, y);

    tanke(y, [
      [['10 % av 19 600 kr är 1 960 kr.']],
      [['20 % är dubbelt så mycket.']]
    ]);
    y += 3.6 * F;
    T.str('b)', padL, y);
    y += 2.2 * F;
    T.str('2·1 960=3 920', padL, y);
    T.stepEnd();
    tanke(y, [
      [['3 920 kr är mindre än']],
      [['6 000 kr, så det räcker.']]
    ]);
    y += 2.4 * F;
    xe = T.str('Svar: Ja. Hon kan spara 3 920 kr', padL, y);
    T.underline(xe, y);
    y += 2.0 * F;
    T.str('och har ändå 2 080 kr kvar.', padL, y);
    T.stepEnd();
    return { acts: acts, contentW: 620, lastBase: y + 0.9 * F, padL: padL };
  });

  /* -------- scen: pengarna växer (ma1a-5.2 ex 1). */
  window.HANDSKRIFT.registrera('ma1a-sparande', function (cfg, F) {
    var d = variant(SPARANDE, cfg);
    var T = V.mathTools(F), acts = T.acts, padL = T.padL, y, xx;
    var tanke = V.mkTanke(T);
    tanke(20, [
      [[d.fond ? 'Fonden växer med ' + d.p + ' % per år.' : 'Räntan är ' + d.p + ' % per år.']],
      [['Pengarna ökar med ' + d.p + ' %.']]
    ], 0);
    y = 175;
    T.str('a)', padL, y);
    y += 3.0 * F;
    rubrik(T, 'Förändringsfaktor', padL, y, F);
    T.str('100 %+' + d.p + ' %=' + d.pp + ' %=' + d.f, padL, y);
    T.stepEnd();
    y += 3.6 * F;
    rubrik(T, 'Efter ett år', padL, y, F);
    xx = T.str(d.f + '·' + d.k, padL, y);
    T.stepEnd();
    T.str('=' + d.v1, xx, y);
    T.stepEnd();
    y += 2.4 * F;
    svar(T, 'Svar: ' + d.v1 + ' kr', padL, y);

    tanke(y, [
      [['Varje år multipliceras']],
      [['beloppet med ' + d.f + '.']],
      [['På ' + d.n + ' år blir det ' + d.n + ' gånger.']]
    ]);
    y += 3.6 * F;
    T.str('b)', padL, y);
    y += 3.0 * F;
    rubrik(T, 'Efter ' + d.n + ' år', padL, y, F);
    xx = T.str(d.f + upph(d.n) + '·' + d.k, padL, y);
    T.stepEnd();
    T.str('≈' + d.vn, xx, y);
    T.stepEnd();
    y += 2.4 * F;
    svar(T, 'Svar: ' + d.vn + ' kr', padL, y);
    return { acts: acts, contentW: 620, lastBase: y + 0.9 * F, padL: padL };
  });

  /* -------- scen: ta ut räntan eller låta den stå kvar (ma1a-5.2 ex 2).
   * Ingen variant. */
  window.HANDSKRIFT.registrera('ma1a-rantaparanta', function (cfg, F) {
    var T = V.mathTools(F), acts = T.acts, padL = T.padL, y, xx;
    var tanke = V.mkTanke(T);
    tanke(20, [
      [['När räntan tas ut finns det']],
      [['alltid 10 000 kr på kontot.']],
      [['Räntan blir lika stor varje år.']]
    ], 0);
    y = 180;
    T.str('a)', padL, y);
    y += 3.0 * F;
    rubrik(T, 'Ränta per år', padL, y, F);
    T.str('0,05·10 000=500', padL, y);
    T.stepEnd();
    y += 3.4 * F;
    rubrik(T, 'Ränta på 10 år', padL, y, F);
    T.str('10·500=5 000', padL, y);
    T.stepEnd();
    y += 2.4 * F;
    svar(T, 'Svar: 5 000 kr', padL, y);

    tanke(y, [
      [['Nu ger räntan själv ränta.']],
      [['Beloppet multipliceras med']],
      [['1,05 varje år.']]
    ]);
    y += 3.6 * F;
    T.str('b)', padL, y);
    y += 3.0 * F;
    rubrik(T, 'Efter 10 år', padL, y, F);
    xx = T.str('1,05' + upph(10) + '·10 000', padL, y);
    T.stepEnd();
    T.str('≈16 288,95', xx, y);
    T.stepEnd();
    y += 2.4 * F;
    svar(T, 'Svar: 16 288,95 kr', padL, y);
    return { acts: acts, contentW: 620, lastBase: y + 0.9 * F, padL: padL };
  });

  /* -------- scen: spara till ett mål (ma1a-5.2 ex 3). Baklänges: dela
   * målet med förändringsfaktorn upphöjd till antalet år. */
  window.HANDSKRIFT.registrera('ma1a-sparmal', function (cfg, F) {
    var d = variant(SPARMAL, cfg);
    var T = V.mathTools(F), acts = T.acts, padL = T.padL, y, xx;
    var tanke = V.mkTanke(T);
    tanke(20, [
      [['Insättningen multipliceras']],
      [['med ' + d.f + ' en gång per år,']],
      [['alltså ' + d.n + ' gånger.']]
    ], 0);
    y = 190;
    T.str('insättningen·' + d.f + upph(d.n) + '=' + d.x, padL, y);
    T.stepEnd();

    tanke(y, [
      [['Jag räknar baklänges och']],
      [['delar med faktorn']],
      [['upphöjd till ' + d.n + '.']]
    ], 1.05);
    y += 5.0 * F;
    etikett(T, 'Insättningen i dag', padL, y, F);
    xx = T.str('insättningen=', padL, y);
    xx = T.fracH(d.x, d.f + upph(d.n), xx, y);
    T.stepEnd();
    T.str('≈' + d.ins, xx, y);
    T.stepEnd();
    y += 3.0 * F;
    svar(T, 'Svar: ' + d.ins + ' kr', padL, y);
    return { acts: acts, contentW: 620, lastBase: y + 0.9 * F, padL: padL };
  });

  /* -------- scen: den första månaden av ett lån (ma1a-5.3 ex 1). */
  window.HANDSKRIFT.registrera('ma1a-lan', function (cfg, F) {
    var d = variant(LAN, cfg);
    var T = V.mathTools(F), acts = T.acts, padL = T.padL, y, xx;
    var tanke = V.mkTanke(T);
    tanke(20, [
      [[d.n + ' år är ' + d.man + ' månader.']],
      [['Lånet delas lika på dem.']]
    ], 0);
    y = 180;
    T.str('a)', padL, y);
    y += 3.6 * F;
    etikett(T, 'Amortering per månad', padL, y, F);
    xx = T.fracH(d.l, String(d.man), padL, y);
    T.stepEnd();
    T.str('=' + d.a, xx, y);
    T.stepEnd();
    y += 3.0 * F;
    svar(T, 'Svar: ' + d.a + ' kr', padL, y);

    tanke(y, [
      [['Räntan för ett år är']],
      [[d.p + ' % av skulden.']]
    ]);
    y += 3.6 * F;
    T.str('b)', padL, y);
    y += 3.0 * F;
    rubrik(T, 'Ränta per år', padL, y, F);
    T.str(d.r + '·' + d.l + '=' + d.ra, padL, y);
    T.stepEnd();
    y += 4.0 * F;
    etikett(T, 'Ränta per månad', padL, y, F);
    xx = T.fracH(d.ra, '12', padL, y);
    T.stepEnd();
    T.str('=' + d.rm, xx, y);
    T.stepEnd();
    y += 3.0 * F;
    svar(T, 'Svar: ' + d.rm + ' kr', padL, y);

    tanke(y, [
      [['Månadskostnaden är']],
      [['amorteringen plus räntan.']]
    ]);
    y += 3.6 * F;
    T.str('c)', padL, y);
    y += 2.2 * F;
    T.str(d.a + '+' + d.rm + '=' + d.tot, padL, y);
    T.stepEnd();
    y += 2.4 * F;
    svar(T, 'Svar: ' + d.tot + ' kr', padL, y);
    return { acts: acts, contentW: 620, lastBase: y + 0.9 * F, padL: padL };
  });

  /* -------- scen: några år senare (ma1a-5.3 ex 2). */
  window.HANDSKRIFT.registrera('ma1a-lansenare', function (cfg, F) {
    var d = variant(LANSENARE, cfg);
    var T = V.mathTools(F), acts = T.acts, padL = T.padL, y, xx;
    var tanke = V.mkTanke(T);
    tanke(20, [
      [[d.k + ' år är ' + d.man + ' månader, och']],
      [['varje månad har ' + d.am + ' kr']],
      [['amorterats.']]
    ], 0);
    y = 185;
    T.str('a)', padL, y);
    y += 3.0 * F;
    rubrik(T, 'Amorterat', padL, y, F);
    T.str(d.man + '·' + d.am + '=' + d.s, padL, y);
    T.stepEnd();
    y += 3.4 * F;
    rubrik(T, 'Skulden', padL, y, F);
    T.str(d.l + '-' + d.s + '=' + d.sk, padL, y);
    T.stepEnd();
    y += 2.4 * F;
    svar(T, 'Svar: ' + d.sk + ' kr', padL, y);

    tanke(y, [
      [['Räntan räknas på skulden']],
      [['som är kvar.']]
    ]);
    y += 3.6 * F;
    T.str('b)', padL, y);
    y += 3.0 * F;
    rubrik(T, 'Ränta per år', padL, y, F);
    T.str(d.r + '·' + d.sk + '=' + d.ra, padL, y);
    T.stepEnd();
    y += 4.0 * F;
    etikett(T, 'Ränta per månad', padL, y, F);
    xx = T.fracH(d.ra, '12', padL, y);
    T.stepEnd();
    T.str('=' + d.rm, xx, y);
    T.stepEnd();
    y += 3.6 * F;
    rubrik(T, 'Månadskostnad', padL, y, F);
    T.str(d.am + '+' + d.rm + '=' + d.tot, padL, y);
    T.stepEnd();
    y += 2.4 * F;
    svar(T, 'Svar: ' + d.tot + ' kr', padL, y);
    return { acts: acts, contentW: 620, lastBase: y + 0.9 * F, padL: padL };
  });

  /* -------- scen: räntan höjs (ma1a-5.3 ex 3). Ingen variant. */
  window.HANDSKRIFT.registrera('ma1a-rantahojning', function (cfg, F) {
    var T = V.mathTools(F), acts = T.acts, padL = T.padL, y, xx;
    var tanke = V.mkTanke(T);
    tanke(20, [
      [['1 % av 1 200 000 kr']],
      [['är 12 000 kr.']]
    ], 0);
    y = 175;
    T.str('a)', padL, y);
    y += 3.0 * F;
    rubrik(T, 'Ränta per år', padL, y, F);
    T.str('4·12 000=48 000', padL, y);
    T.stepEnd();
    y += 4.0 * F;
    etikett(T, 'Ränta per månad', padL, y, F);
    xx = T.fracH('48 000', '12', padL, y);
    T.stepEnd();
    T.str('=4 000', xx, y);
    T.stepEnd();
    y += 3.0 * F;
    svar(T, 'Svar: 4 000 kr', padL, y);

    tanke(y, [
      [['Varje procentenhet kostar']],
      [['12 000 kr per år.']]
    ]);
    y += 3.6 * F;
    T.str('b)', padL, y);
    y += 3.6 * F;
    etikett(T, 'Mer per månad', padL, y, F);
    xx = T.fracH('12 000', '12', padL, y);
    T.stepEnd();
    T.str('=1 000', xx, y);
    T.stepEnd();
    y += 3.0 * F;
    svar(T, 'Svar: 1 000 kr mer per månad', padL, y);
    return { acts: acts, contentW: 620, lastBase: y + 0.9 * F, padL: padL };
  });

  /* ===== ma1a-5.4 och 5.5 (etapp 4b) ===== */
  /* Tabellerna för ma1a-5.4 är genererade tillsammans med textlösningarna (samma tal). */

  var LANFORMLER = {
    standard: { Ls: '90 000', n: 3, man: 36, as: '2 500', ac: '2500', r: '0,072', s2s: '87 500', c3s: '525', d3s: '3 025' },
    barn: { Ls: '48 000', n: 4, man: 48, as: '1 000', ac: '1000', r: '0,075', s2s: '47 000', c3s: '293,75', d3s: '1 293,75' },
    bygg: { Ls: '180 000', n: 5, man: 60, as: '3 000', ac: '3000', r: '0,06', s2s: '177 000', c3s: '885', d3s: '3 885' },
    el: { Ls: '144 000', n: 4, man: 48, as: '3 000', ac: '3000', r: '0,06', s2s: '141 000', c3s: '705', d3s: '3 705' },
    fordon: { Ls: '720 000', n: 6, man: 72, as: '10 000', ac: '10000', r: '0,06', s2s: '710 000', c3s: '3 550', d3s: '13 550' },
    frisor: { Ls: '60 000', n: 2, man: 24, as: '2 500', ac: '2500', r: '0,072', s2s: '57 500', c3s: '345', d3s: '2 845' },
    handel: { Ls: '72 000', n: 3, man: 36, as: '2 000', ac: '2000', r: '0,06', s2s: '70 000', c3s: '350', d3s: '2 350' },
    hotell: { Ls: '240 000', n: 5, man: 60, as: '4 000', ac: '4000', r: '0,06', s2s: '236 000', c3s: '1 180', d3s: '5 180' },
    industri: { Ls: '960 000', n: 8, man: 96, as: '10 000', ac: '10000', r: '0,06', s2s: '950 000', c3s: '4 750', d3s: '14 750' },
    natur: { Ls: '600 000', n: 10, man: 120, as: '5 000', ac: '5000', r: '0,06', s2s: '595 000', c3s: '2 975', d3s: '7 975' },
    restaurang: { Ls: '300 000', n: 5, man: 60, as: '5 000', ac: '5000', r: '0,072', s2s: '295 000', c3s: '1 770', d3s: '6 770' },
    vvs: { Ls: '216 000', n: 6, man: 72, as: '3 000', ac: '3000', r: '0,06', s2s: '213 000', c3s: '1 065', d3s: '4 065' },
    vard: { Ls: '60 000', n: 5, man: 60, as: '1 000', ac: '1000', r: '0,078', s2s: '59 000', c3s: '383,50', d3s: '1 383,50' }
  };

  var SPARPLAN = {
    standard: { p: 3, fs: '1,03', fc: '1,03', Ks: '10 000', Ss: '6 000', Sc: '6000', b3s: '16 300', b4s: '22 789' },
    barn: { p: 2.5, fs: '1,025', fc: '1,025', Ks: '12 000', Ss: '5 000', Sc: '5000', b3s: '17 300', b4s: '22 732,50' },
    bygg: { p: 3, fs: '1,03', fc: '1,03', Ks: '30 000', Ss: '12 000', Sc: '12000', b3s: '42 900', b4s: '56 187' },
    el: { p: 4, fs: '1,04', fc: '1,04', Ks: '25 000', Ss: '10 000', Sc: '10000', b3s: '36 000', b4s: '47 440' },
    fordon: { p: 3, fs: '1,03', fc: '1,03', Ks: '20 000', Ss: '8 000', Sc: '8000', b3s: '28 600', b4s: '37 458' },
    frisor: { p: 6, fs: '1,06', fc: '1,06', Ks: '40 000', Ss: '12 000', Sc: '12000', b3s: '54 400', b4s: '69 664' },
    handel: { p: 3, fs: '1,03', fc: '1,03', Ks: '15 000', Ss: '9 000', Sc: '9000', b3s: '24 450', b4s: '34 183,50' },
    hotell: { p: 2, fs: '1,02', fc: '1,02', Ks: '8 000', Ss: '6 000', Sc: '6000', b3s: '14 160', b4s: '20 443,20' },
    industri: { p: 5, fs: '1,05', fc: '1,05', Ks: '20 000', Ss: '12 000', Sc: '12000', b3s: '33 000', b4s: '46 650' },
    natur: { p: 3, fs: '1,03', fc: '1,03', Ks: '50 000', Ss: '20 000', Sc: '20000', b3s: '71 500', b4s: '93 645' },
    restaurang: { p: 4, fs: '1,04', fc: '1,04', Ks: '30 000', Ss: '15 000', Sc: '15000', b3s: '46 200', b4s: '63 048' },
    vvs: { p: 3, fs: '1,03', fc: '1,03', Ks: '15 000', Ss: '10 000', Sc: '10000', b3s: '25 450', b4s: '36 213,50' },
    vard: { p: 2.5, fs: '1,025', fc: '1,025', Ks: '10 000', Ss: '6 000', Sc: '6000', b3s: '16 250', b4s: '22 656,25' }
  };

  /* Tabellerna för ma1a-5.5 är genererade tillsammans med textlösningarna (samma tal). */

  var AVBETALNING = {
    standard: { n: 24, Ms: '375', A: 29, dels: '9 000', avis: '696', Us: '295', tots: '9 991', Ps: '8 990', kreds: '1 001', kvots: '0,11', pct: 11 },
    barn: { n: 12, Ms: '649', A: 39, dels: '7 788', avis: '468', Us: '195', tots: '8 451', Ps: '7 495', kreds: '956', kvots: '0,13', pct: 13 },
    bygg: { n: 24, Ms: '449', A: 35, dels: '10 776', avis: '840', Us: '395', tots: '12 011', Ps: '9 995', kreds: '2 016', kvots: '0,20', pct: 20 },
    el: { n: 12, Ms: '539', A: 29, dels: '6 468', avis: '348', Us: '195', tots: '7 011', Ps: '5 990', kreds: '1 021', kvots: '0,17', pct: 17 },
    fordon: { n: 36, Ms: '489', A: 39, dels: '17 604', avis: '1 404', Us: '495', tots: '19 503', Ps: '14 900', kreds: '4 603', kvots: '0,31', pct: 31 },
    frisor: { n: 12, Ms: '579', A: 29, dels: '6 948', avis: '348', Us: '195', tots: '7 491', Ps: '6 490', kreds: '1 001', kvots: '0,15', pct: 15 },
    handel: { n: 36, Ms: '399', A: 35, dels: '14 364', avis: '1 260', Us: '295', tots: '15 919', Ps: '11 995', kreds: '3 924', kvots: '0,33', pct: 33 },
    hotell: { n: 18, Ms: '529', A: 29, dels: '9 522', avis: '522', Us: '295', tots: '10 339', Ps: '8 490', kreds: '1 849', kvots: '0,22', pct: 22 },
    industri: { n: 24, Ms: '379', A: 29, dels: '9 096', avis: '696', Us: '395', tots: '10 187', Ps: '7 990', kreds: '2 197', kvots: '0,27', pct: 27 },
    natur: { n: 24, Ms: '449', A: 35, dels: '10 776', avis: '840', Us: '295', tots: '11 911', Ps: '9 490', kreds: '2 421', kvots: '0,26', pct: 26 },
    restaurang: { n: 12, Ms: '459', A: 29, dels: '5 508', avis: '348', Us: '195', tots: '6 051', Ps: '4 995', kreds: '1 056', kvots: '0,21', pct: 21 },
    vvs: { n: 24, Ms: '349', A: 35, dels: '8 376', avis: '840', Us: '295', tots: '9 511', Ps: '7 495', kreds: '2 016', kvots: '0,27', pct: 27 },
    vard: { n: 36, Ms: '699', A: 39, dels: '25 164', avis: '1 404', Us: '495', tots: '27 063', Ps: '19 990', kreds: '7 073', kvots: '0,35', pct: 35 }
  };

  var TVALAN = {
    standard: { Ls: '50 000', rAd: '0,065', rBd: '0,08', rAs: '3 250', Us: '695', Av: 45, av12s: '540', avgs: '1 235', kAs: '4 485', kBs: '4 000' },
    barn: { Ls: '30 000', rAd: '0,07', rBd: '0,085', rAs: '2 100', Us: '495', Av: 39, av12s: '468', avgs: '963', kAs: '3 063', kBs: '2 550' },
    bygg: { Ls: '200 000', rAd: '0,055', rBd: '0,065', rAs: '11 000', Us: '1 995', Av: 65, av12s: '780', avgs: '2 775', kAs: '13 775', kBs: '13 000' },
    el: { Ls: '120 000', rAd: '0,059', rBd: '0,069', rAs: '7 080', Us: '1 495', Av: 55, av12s: '660', avgs: '2 155', kAs: '9 235', kBs: '8 280' },
    fordon: { Ls: '400 000', rAd: '0,055', rBd: '0,062', rAs: '22 000', Us: '2 995', Av: 65, av12s: '780', avgs: '3 775', kAs: '25 775', kBs: '24 800' },
    frisor: { Ls: '80 000', rAd: '0,06', rBd: '0,075', rAs: '4 800', Us: '995', Av: 45, av12s: '540', avgs: '1 535', kAs: '6 335', kBs: '6 000' },
    handel: { Ls: '60 000', rAd: '0,06', rBd: '0,075', rAs: '3 600', Us: '795', Av: 45, av12s: '540', avgs: '1 335', kAs: '4 935', kBs: '4 500' },
    hotell: { Ls: '150 000', rAd: '0,055', rBd: '0,065', rAs: '8 250', Us: '1 495', Av: 55, av12s: '660', avgs: '2 155', kAs: '10 405', kBs: '9 750' },
    industri: { Ls: '500 000', rAd: '0,05', rBd: '0,059', rAs: '25 000', Us: '4 995', Av: 65, av12s: '780', avgs: '5 775', kAs: '30 775', kBs: '29 500' },
    natur: { Ls: '300 000', rAd: '0,055', rBd: '0,062', rAs: '16 500', Us: '2 495', Av: 65, av12s: '780', avgs: '3 275', kAs: '19 775', kBs: '18 600' },
    restaurang: { Ls: '100 000', rAd: '0,06', rBd: '0,075', rAs: '6 000', Us: '1 495', Av: 55, av12s: '660', avgs: '2 155', kAs: '8 155', kBs: '7 500' },
    vvs: { Ls: '150 000', rAd: '0,059', rBd: '0,069', rAs: '8 850', Us: '1 495', Av: 55, av12s: '660', avgs: '2 155', kAs: '11 005', kBs: '10 350' },
    vard: { Ls: '40 000', rAd: '0,065', rBd: '0,079', rAs: '2 600', Us: '595', Av: 39, av12s: '468', avgs: '1 063', kAs: '3 663', kBs: '3 160' }
  };

  function prc(p) { return String(p).replace('.', ','); }
  /* Svar på två rader: den andra raden börjar vid vänsterkanten (regel 3s). */
  function svar2(T, rad1, rad2, x, y, F) {
    var xe = T.str(rad1, x, y);
    T.underline(xe, y);
    T.str(rad2, x, y + 2.0 * F);
    T.stepEnd();
    return y + 2.0 * F;
  }

  /* -------- scen: formlerna i lånetabellen (ma1a-5.4 ex 1). */
  window.HANDSKRIFT.registrera('ma1a-lanformler', function (cfg, F) {
    var d = variant(LANFORMLER, cfg);
    var T = V.mathTools(F), acts = T.acts, padL = T.padL, y, xx;
    var tanke = V.mkTanke(T);
    tanke(20, [
      [[d.n + ' år är ' + d.man + ' månader.']],
      [['Skulden minskar varje månad']],
      [['med lånet delat på dem.']]
    ], 0);
    y = 180;
    T.str('a)', padL, y);
    y += 3.6 * F;
    etikett(T, 'Amortering per månad', padL, y, F);
    xx = T.fracH(d.Ls, String(d.man), padL, y);
    T.stepEnd();
    T.str('=' + d.as, xx, y);
    T.stepEnd();
    y += 3.0 * F;
    svar(T, 'Svar: =B2-' + d.ac, padL, y);

    tanke(y, [
      [['Räntan för en månad är skulden']],
      [['gånger räntesatsen, delat med 12.']]
    ]);
    y += 3.6 * F;
    T.str('b)', padL, y);
    y += 3.0 * F;
    rubrik(T, 'Ränta i C2', padL, y, F);
    T.str('=B2*' + d.r + '/12', padL, y);
    T.stepEnd();
    tanke(y, [
      [['Månadskostnaden är räntan']],
      [['plus amorteringen.']]
    ]);
    y += 3.4 * F;
    rubrik(T, 'Månadskostnad i D2', padL, y, F);
    T.str('=C2+' + d.ac, padL, y);
    T.stepEnd();
    y += 2.4 * F;
    y = svar2(T, 'Svar: C2: =B2*' + d.r + '/12', 'D2: =C2+' + d.ac, padL, y, F);

    tanke(y, [
      [['D3 är den andra månaden. Då']],
      [['har lånet amorterats en gång.']]
    ]);
    y += 3.6 * F;
    T.str('c)', padL, y);
    y += 3.0 * F;
    rubrik(T, 'Skulden månad 2', padL, y, F);
    T.str(d.Ls + '-' + d.as + '=' + d.s2s, padL, y);
    T.stepEnd();
    y += 4.0 * F;
    etikett(T, 'Ränta månad 2', padL, y, F);
    xx = T.fracH(d.r + '·' + d.s2s, '12', padL, y);
    T.stepEnd();
    T.str('=' + d.c3s, xx, y);
    T.stepEnd();
    y += 3.6 * F;
    rubrik(T, 'Månadskostnad i D3', padL, y, F);
    T.str(d.c3s + '+' + d.as + '=' + d.d3s, padL, y);
    T.stepEnd();
    y += 2.4 * F;
    svar(T, 'Svar: ' + d.d3s + ' kr', padL, y);
    return { acts: acts, contentW: 620, lastBase: y + 0.9 * F, padL: padL };
  });

  /* -------- scen: en sparplan (ma1a-5.4 ex 2). */
  window.HANDSKRIFT.registrera('ma1a-sparplan', function (cfg, F) {
    var d = variant(SPARPLAN, cfg);
    var T = V.mathTools(F), acts = T.acts, padL = T.padL, y;
    var tanke = V.mkTanke(T);
    tanke(20, [
      [['Beloppet växer med ' + prc(d.p) + ' %, så det']],
      [['multipliceras med ' + d.fs + '. Sedan']],
      [['läggs ' + d.Ss + ' kr till.']]
    ], 0);
    y = 180;
    T.str('a)', padL, y);
    y += 2.4 * F;
    svar(T, 'Svar: =B2*' + d.fc + '+' + d.Sc, padL, y);

    tanke(y, [
      [['När formeln kopieras nedåt']],
      [['ökar radnumret med ett.']]
    ]);
    y += 3.6 * F;
    T.str('b)', padL, y);
    y += 2.4 * F;
    svar(T, 'Svar: =B5*' + d.fc + '+' + d.Sc, padL, y);

    tanke(y, [
      [['Efter 2 år står beloppet i B4.']],
      [['Jag räknar rad för rad.']]
    ]);
    y += 3.6 * F;
    T.str('c)', padL, y);
    y += 3.0 * F;
    rubrik(T, 'B3', padL, y, F);
    T.str(d.fs + '·' + d.Ks + '+' + d.Ss + '=' + d.b3s, padL, y);
    T.stepEnd();
    y += 3.4 * F;
    rubrik(T, 'B4', padL, y, F);
    T.str(d.fs + '·' + d.b3s + '+' + d.Ss + '=' + d.b4s, padL, y);
    T.stepEnd();
    y += 2.4 * F;
    svar(T, 'Svar: ' + d.b4s + ' kr', padL, y);
    return { acts: acts, contentW: 620, lastBase: y + 0.9 * F, padL: padL };
  });

  /* -------- scen: räntesatsen i en egen cell (ma1a-5.4 ex 3). Ingen variant. */
  window.HANDSKRIFT.registrera('ma1a-lascell', function (cfg, F) {
    var T = V.mathTools(F), acts = T.acts, padL = T.padL, y, xx;
    var tanke = V.mkTanke(T);
    tanke(20, [
      [['När formeln kopieras en rad']],
      [['nedåt ökar alla radnummer']],
      [['med ett.']]
    ], 0);
    y = 185;
    T.str('a)', padL, y);
    y += 3.0 * F;
    rubrik(T, 'Formeln i C3', padL, y, F);
    T.str('=B3*D3/12', padL, y);
    T.stepEnd();
    tanke(y, [
      [['D3 är tom, och en tom']],
      [['cell räknas som 0.']]
    ]);
    y += 2.4 * F;
    y = svar2(T, 'Svar: =B3*D3/12. Cell D3 är tom,', 'så räntan blir 0.', padL, y, F);

    tanke(y, [
      [['Räntesatsen i D2 ska låsas']],
      [['med dollartecken.']]
    ]);
    y += 3.6 * F;
    T.str('b)', padL, y);
    y += 2.4 * F;
    svar(T, 'Svar: =B2*$D$2/12', padL, y);

    tanke(y, [
      [['Skulden i B3 är 49 000 kr.']],
      [['1 % av den är 490 kr.']]
    ]);
    y += 3.6 * F;
    T.str('c)', padL, y);
    y += 3.0 * F;
    rubrik(T, 'Ränta per år', padL, y, F);
    T.str('6·490=2 940', padL, y);
    T.stepEnd();
    y += 4.0 * F;
    etikett(T, 'Ränta per månad', padL, y, F);
    xx = T.fracH('2 940', '12', padL, y);
    T.stepEnd();
    T.str('=245', xx, y);
    T.stepEnd();
    y += 3.0 * F;
    svar(T, 'Svar: 245 kr', padL, y);
    return { acts: acts, contentW: 620, lastBase: y + 0.9 * F, padL: padL };
  });

  /* -------- scen: dela upp betalningen (ma1a-5.5 ex 1). */
  window.HANDSKRIFT.registrera('ma1a-avbetalning', function (cfg, F) {
    var d = variant(AVBETALNING, cfg);
    var T = V.mathTools(F), acts = T.acts, padL = T.padL, y, xx;
    var tanke = V.mkTanke(T);
    tanke(20, [
      [['Jag lägger ihop allt som']],
      [['betalas: månadsbeloppen,']],
      [['aviavgifterna och uppläggningen.']]
    ], 0);
    y = 185;
    T.str('a)', padL, y);
    y += 3.0 * F;
    rubrik(T, 'Månadsbetalningar', padL, y, F);
    T.str(d.n + '·' + d.Ms + '=' + d.dels, padL, y);
    T.stepEnd();
    y += 3.4 * F;
    rubrik(T, 'Aviavgifter', padL, y, F);
    T.str(d.n + '·' + d.A + '=' + d.avis, padL, y);
    T.stepEnd();
    y += 3.4 * F;
    rubrik(T, 'Totalt', padL, y, F);
    T.str(d.dels + '+' + d.avis + '+' + d.Us + '=' + d.tots, padL, y);
    T.stepEnd();
    y += 2.4 * F;
    svar(T, 'Svar: ' + d.tots + ' kr', padL, y);

    tanke(y, [
      [['Kreditkostnaden är det som']],
      [['betalas totalt minus']],
      [['kontantpriset.']]
    ]);
    y += 3.6 * F;
    T.str('b)', padL, y);
    y += 3.0 * F;
    rubrik(T, 'Dyrare', padL, y, F);
    T.str(d.tots + '-' + d.Ps + '=' + d.kreds, padL, y);
    T.stepEnd();
    y += 4.0 * F;
    etikett(T, 'I procent av kontantpriset', padL, y, F);
    xx = T.fracH(d.kreds, d.Ps, padL, y);
    T.stepEnd();
    T.str('≈' + d.kvots + '=' + d.pct + ' %', xx, y);
    T.stepEnd();
    y += 3.0 * F;
    y = svar2(T, 'Svar: ' + d.kreds + ' kr dyrare,', 'cirka ' + d.pct + ' %', padL, y, F);
    return { acts: acts, contentW: 620, lastBase: y + 0.9 * F, padL: padL };
  });

  /* -------- scen: ett sms-lån som lånas om (ma1a-5.5 ex 2). Ingen variant. */
  window.HANDSKRIFT.registrera('ma1a-smslan', function (cfg, F) {
    var T = V.mathTools(F), acts = T.acts, padL = T.padL, y, xx;
    var tanke = V.mkTanke(T);
    tanke(20, [
      [['Lånet kostar det som betalas']],
      [['tillbaka minus det som lånades.']]
    ], 0);
    y = 175;
    T.str('a)', padL, y);
    y += 3.0 * F;
    rubrik(T, 'Kostnad', padL, y, F);
    T.str('4 600-4 000=600', padL, y);
    T.stepEnd();
    y += 4.0 * F;
    etikett(T, 'I procent av lånet', padL, y, F);
    xx = T.fracH('600', '4 000', padL, y);
    T.stepEnd();
    T.str('=0,15=15 %', xx, y);
    T.stepEnd();
    y += 3.0 * F;
    y = svar2(T, 'Svar: 600 kr, alltså 15 %', 'av lånet', padL, y, F);

    tanke(y, [
      [['Skulden växer med 15 % varje']],
      [['månad: faktorn 1,15, tolv']],
      [['gånger på ett år.']]
    ]);
    y += 3.6 * F;
    T.str('b)', padL, y);
    y += 3.0 * F;
    rubrik(T, 'Skulden efter ett år', padL, y, F);
    xx = T.str('1,15' + upph(12) + '·4 000', padL, y);
    T.stepEnd();
    T.str('≈21 401', xx, y);
    T.stepEnd();
    y += 2.4 * F;
    svar(T, 'Svar: Cirka 21 401 kr', padL, y);

    tanke(y, [
      [['Skulden har multiplicerats']],
      [['med 1,15' + upph(12) + '.']]
    ]);
    y += 3.6 * F;
    T.str('c)', padL, y);
    y += 3.0 * F;
    rubrik(T, 'Förändringsfaktor', padL, y, F);
    T.str('1,15' + upph(12) + '≈5,35=535 %', padL, y);
    T.stepEnd();
    y += 3.4 * F;
    rubrik(T, 'Ökning', padL, y, F);
    T.str('535 %-100 %=435 %', padL, y);
    T.stepEnd();
    y += 2.4 * F;
    svar(T, 'Svar: Med cirka 435 %', padL, y);
    return { acts: acts, contentW: 620, lastBase: y + 0.9 * F, padL: padL };
  });

  /* -------- scen: två lån att välja mellan (ma1a-5.5 ex 3). */
  window.HANDSKRIFT.registrera('ma1a-tvalan', function (cfg, F) {
    var d = variant(TVALAN, cfg);
    var T = V.mathTools(F), acts = T.acts, padL = T.padL, y;
    var tanke = V.mkTanke(T);
    tanke(20, [
      [['Hos bank A betalar man']],
      [['både ränta och avgifter.']]
    ], 0);
    y = 175;
    T.str('a)', padL, y);
    y += 3.0 * F;
    rubrik(T, 'Ränta', padL, y, F);
    T.str(d.rAd + '·' + d.Ls + '=' + d.rAs, padL, y);
    T.stepEnd();
    y += 3.4 * F;
    rubrik(T, 'Avgifter', padL, y, F);
    T.str(d.Us + '+12·' + d.Av + '=' + d.avgs, padL, y);
    T.stepEnd();
    y += 3.4 * F;
    rubrik(T, 'Totalt', padL, y, F);
    T.str(d.rAs + '+' + d.avgs + '=' + d.kAs, padL, y);
    T.stepEnd();
    y += 2.4 * F;
    svar(T, 'Svar: ' + d.kAs + ' kr', padL, y);

    tanke(y, [
      [['Hos bank B finns bara räntan.']]
    ]);
    y += 3.6 * F;
    T.str('b)', padL, y);
    y += 3.0 * F;
    rubrik(T, 'Ränta', padL, y, F);
    T.str(d.rBd + '·' + d.Ls + '=' + d.kBs, padL, y);
    T.stepEnd();
    y += 2.4 * F;
    svar(T, 'Svar: ' + d.kBs + ' kr', padL, y);

    tanke(y, [
      [['A har lägst ränta, men ' + d.kBs + ' kr']],
      [['är mindre än ' + d.kAs + ' kr.']]
    ]);
    y += 3.6 * F;
    T.str('c)', padL, y);
    y += 2.4 * F;
    y = svar2(T, 'Svar: Bank A har lägst ränta,', 'men bank B är billigast.', padL, y, F);
    return { acts: acts, contentW: 620, lastBase: y + 0.9 * F, padL: padL };
  });

  /* ===== slut etapp 4b ===== */
  /* ===== ma1a-1.1 till 1.4 (etapp 5) ===== */
  /* Tabellerna för ma1a-1.1 är genererade tillsammans med textlösningarna (samma tal). */

  var PERSTYCK = {
    standard: { ns: '100', Ps: '32', as: '0,32', steg: 'två steg' },
    barn: { ns: '1 000', Ps: '450', as: '0,45', steg: 'tre steg' },
    bygg: { ns: '1 000', Ps: '380', as: '0,38', steg: 'tre steg' },
    el: { ns: '100', Ps: '245', as: '2,45', steg: 'två steg' },
    fordon: { ns: '100', Ps: '129', as: '1,29', steg: 'två steg' },
    frisor: { ns: '1 000', Ps: '240', as: '0,24', steg: 'tre steg' },
    handel: { ns: '1 000', Ps: '1 350', as: '1,35', steg: 'tre steg' },
    hotell: { ns: '100', Ps: '295', as: '2,95', steg: 'två steg' },
    industri: { ns: '1 000', Ps: '190', as: '0,19', steg: 'tre steg' },
    natur: { ns: '1 000', Ps: '4 500', as: '4,50', steg: 'tre steg' },
    restaurang: { ns: '100', Ps: '245', as: '2,45', steg: 'två steg' },
    vvs: { ns: '100', Ps: '349', as: '3,49', steg: 'två steg' },
    vard: { ns: '100', Ps: '89', as: '0,89', steg: 'två steg' }
  };

  var DECGANGER = {
    standard: { ns: '4', xs: '3,2', xi: 32, pis: '128', rl: '12,8', rs: '12,8', dord: 'en decimal', enh: 'km', ff: 0, rim: 'mellan 12 och 16.' },
    barn: { ns: '14', xs: '1,5', xi: 15, pis: '210', rl: '21,0', rs: '21', dord: 'en decimal', enh: 'm', ff: 0, rim: 'mellan 14 och 28.' },
    bygg: { ns: '12', xs: '2,4', xi: 24, pis: '288', rl: '28,8', rs: '28,8', dord: 'en decimal', enh: 'm', ff: 0, rim: 'mellan 24 och 36.' },
    el: { ns: '8', xs: '3,5', xi: 35, pis: '280', rl: '28,0', rs: '28', dord: 'en decimal', enh: 'm', ff: 0, rim: 'mellan 24 och 32.' },
    fordon: { ns: '6', xs: '4,3', xi: 43, pis: '258', rl: '25,8', rs: '25,8', dord: 'en decimal', enh: 'liter', ff: 0, rim: 'mellan 24 och 30.' },
    frisor: { ns: '7', xs: '1,2', xi: 12, pis: '84', rl: '8,4', rs: '8,4', dord: 'en decimal', enh: 'dl', ff: 0, rim: 'mellan 7 och 14.' },
    handel: { ns: '80', xs: '2,5', xi: 25, pis: '2 000', rl: '200,0', rs: '200', dord: 'en decimal', enh: 'kr', ff: 1, rim: 'mellan 160 och 240.' },
    hotell: { ns: '40', xs: '0,3', xi: 3, pis: '120', rl: '12,0', rs: '12', dord: 'en decimal', enh: 'kg', ff: 0, rim: 'mindre än 40.' },
    industri: { ns: '9', xs: '0,35', xi: 35, pis: '315', rl: '3,15', rs: '3,15', dord: 'två decimaler', enh: 'm', ff: 0, rim: 'mindre än 9.' },
    natur: { ns: '18', xs: '2,5', xi: 25, pis: '450', rl: '45,0', rs: '45', dord: 'en decimal', enh: 'kg', ff: 0, rim: 'mellan 36 och 54.' },
    restaurang: { ns: '24', xs: '3,5', xi: 35, pis: '840', rl: '84,0', rs: '84', dord: 'en decimal', enh: 'dl', ff: 0, rim: 'mellan 72 och 96.' },
    vvs: { ns: '6', xs: '5,5', xi: 55, pis: '330', rl: '33,0', rs: '33', dord: 'en decimal', enh: 'm', ff: 0, rim: 'mellan 30 och 36.' },
    vard: { ns: '12', xs: '2,5', xi: 25, pis: '300', rl: '30,0', rs: '30', dord: 'en decimal', enh: 'ml', ff: 0, rim: 'mellan 24 och 36.' }
  };

  /* Tabellerna för ma1a-1.3 är genererade tillsammans med textlösningarna (samma tal). */

  var OVERSLAG = {
    standard: { ns: '12', ps: '198', nRs: '12', pRs: '200', Rs: '2 400', ex: '2 376', tn: '', tp: '198 är nära 200' },
    barn: { ns: '29', ps: '48', nRs: '30', pRs: '50', Rs: '1 500', ex: '1 392', tn: '29 är nära 30', tp: '48 är nära 50' },
    bygg: { ns: '19', ps: '395', nRs: '20', pRs: '400', Rs: '8 000', ex: '7 505', tn: '19 är nära 20', tp: '395 är nära 400' },
    el: { ns: '48', ps: '11,90', nRs: '50', pRs: '12', Rs: '600', ex: '571,20', tn: '48 är nära 50', tp: '11,90 är nära 12' },
    fordon: { ns: '38', ps: '20,85', nRs: '40', pRs: '20', Rs: '800', ex: '792,30', tn: '38 är nära 40', tp: '20,85 är nära 20' },
    frisor: { ns: '11', ps: '189', nRs: '10', pRs: '200', Rs: '2 000', ex: '2 079', tn: '11 är nära 10', tp: '189 är nära 200' },
    handel: { ns: '32', ps: '495', nRs: '30', pRs: '500', Rs: '15 000', ex: '15 840', tn: '32 är nära 30', tp: '495 är nära 500' },
    hotell: { ns: '58', ps: '145', nRs: '60', pRs: '150', Rs: '9 000', ex: '8 410', tn: '58 är nära 60', tp: '145 är nära 150' },
    industri: { ns: '21', ps: '590', nRs: '20', pRs: '600', Rs: '12 000', ex: '12 390', tn: '21 är nära 20', tp: '590 är nära 600' },
    natur: { ns: '19', ps: '315', nRs: '20', pRs: '300', Rs: '6 000', ex: '5 985', tn: '19 är nära 20', tp: '315 är nära 300' },
    restaurang: { ns: '42', ps: '9,90', nRs: '40', pRs: '10', Rs: '400', ex: '415,80', tn: '42 är nära 40', tp: '9,90 är nära 10' },
    vvs: { ns: '23', ps: '48', nRs: '20', pRs: '50', Rs: '1 000', ex: '1 104', tn: '23 är nära 20', tp: '48 är nära 50' },
    vard: { ns: '48', ps: '79', nRs: '50', pRs: '80', Rs: '4 000', ex: '3 792', tn: '48 är nära 50', tp: '79 är nära 80' }
  };

  var RIMLIGHET = {
    standard: { xs: '2,4', ps: '129', xRs: '2', pRs: '130', ovs: '260', ts: '3 096', rs: '309,60', xis: '24', enh: 'kr' },
    barn: { xs: '6,5', ps: '95', xRs: '7', pRs: '100', ovs: '700', ts: '6 175', rs: '617,50', xis: '65', enh: 'kr' },
    bygg: { xs: '7,5', ps: '289', xRs: '8', pRs: '300', ovs: '2 400', ts: '21 675', rs: '2 167,50', xis: '75', enh: 'kr' },
    el: { xs: '4,5', ps: '595', xRs: '5', pRs: '600', ovs: '3 000', ts: '26 775', rs: '2 677,50', xis: '45', enh: 'kr' },
    fordon: { xs: '4,3', ps: '145', xRs: '4', pRs: '150', ovs: '600', ts: '6 235', rs: '623,50', xis: '43', enh: 'kr' },
    frisor: { xs: '3,6', ps: '185', xRs: '4', pRs: '200', ovs: '800', ts: '6 660', rs: '666', xis: '36', enh: 'kr' },
    handel: { xs: '1,8', ps: '99', xRs: '2', pRs: '100', ovs: '200', ts: '1 782', rs: '178,20', xis: '18', enh: 'kr' },
    hotell: { xs: '2,4', ps: '249', xRs: '2', pRs: '250', ovs: '500', ts: '5 976', rs: '597,60', xis: '24', enh: 'kr' },
    industri: { xs: '3,2', ps: '118', xRs: '3', pRs: '120', ovs: '360', ts: '3 776', rs: '377,60', xis: '32', enh: 'kr' },
    natur: { xs: '8,5', ps: '3,20', xRs: '9', pRs: '3', ovs: '27', ts: '272', rs: '27,20', xis: '85', enh: 'kr' },
    restaurang: { xs: '4,5', ps: '189', xRs: '5', pRs: '200', ovs: '1 000', ts: '8 505', rs: '850,50', xis: '45', enh: 'kr' },
    vvs: { xs: '7,2', ps: '56', xRs: '7', pRs: '60', ovs: '420', ts: '4 032', rs: '403,20', xis: '72', enh: 'kr' },
    vard: { xs: '2,5', ps: '12', xRs: '3', pRs: '10', ovs: '30', ts: '300', rs: '30', xis: '25', enh: 'ml' }
  };

  /* Tabellerna för ma1a-1.4 är genererade tillsammans med textlösningarna (samma tal). */

  var BRAKDELAV = {
    standard: { a: 3, b: 4, Hs: '360', ens: '90', svs: '270', u: 'platser', us: 'platser', del: 'fjärdedel' },
    barn: { a: 3, b: 4, Hs: '28', ens: '7', svs: '21', u: 'barn', us: 'barn', del: 'fjärdedel' },
    bygg: { a: 2, b: 3, Hs: '360', ens: '120', svs: '240', u: 'plattor', us: 'plattor', del: 'tredjedel' },
    el: { a: 2, b: 5, Hs: '50', ens: '10', svs: '20', u: 'm', us: 'm', del: 'femtedel' },
    fordon: { a: 3, b: 4, Hs: '60', ens: '15', svs: '45', u: 'liter', us: 'liter', del: 'fjärdedel' },
    frisor: { a: 2, b: 3, Hs: '60', ens: '20', svs: '40', u: 'ml', us: 'ml', del: 'tredjedel' },
    handel: { a: 5, b: 8, Hs: '240', ens: '30', svs: '150', u: 'jackor', us: 'jackor', del: 'åttondel' },
    hotell: { a: 3, b: 4, Hs: '120', ens: '30', svs: '90', u: 'rum', us: 'rum', del: 'fjärdedel' },
    industri: { a: 7, b: 8, Hs: '8', ens: '1', svs: '7', u: 'h', us: 'timmar', del: 'åttondel' },
    natur: { a: 2, b: 3, Hs: '36', ens: '12', svs: '24', u: 'ha', us: 'hektar', del: 'tredjedel' },
    restaurang: { a: 3, b: 4, Hs: '600', ens: '150', svs: '450', u: 'g', us: 'g', del: 'fjärdedel' },
    vvs: { a: 2, b: 5, Hs: '1 500', ens: '300', svs: '600', u: 'liter', us: 'liter', del: 'femtedel' },
    vard: { a: 3, b: 5, Hs: '500', ens: '100', svs: '300', u: 'ml', us: 'ml', del: 'femtedel' }
  };

  var BRAKTID = {
    standard: { a1: 3, b1: 4, a2: 1, b2: 2, N: 4, t1: 3, t2: 2, S: 5, helt: 1, rest: 1, min: 15, delar: 'fjärdedelar' },
    barn: { a1: 3, b1: 4, a2: 1, b2: 3, N: 12, t1: 9, t2: 4, S: 13, helt: 1, rest: 1, min: 5, delar: 'tolftedelar' },
    bygg: { a1: 2, b1: 3, a2: 1, b2: 2, N: 6, t1: 4, t2: 3, S: 7, helt: 1, rest: 1, min: 10, delar: 'sjättedelar' },
    el: { a1: 3, b1: 4, a2: 1, b2: 3, N: 12, t1: 9, t2: 4, S: 13, helt: 1, rest: 1, min: 5, delar: 'tolftedelar' },
    fordon: { a1: 1, b1: 2, a2: 3, b2: 4, N: 4, t1: 2, t2: 3, S: 5, helt: 1, rest: 1, min: 15, delar: 'fjärdedelar' },
    frisor: { a1: 3, b1: 4, a2: 2, b2: 3, N: 12, t1: 9, t2: 8, S: 17, helt: 1, rest: 5, min: 25, delar: 'tolftedelar' },
    handel: { a1: 5, b1: 6, a2: 1, b2: 4, N: 12, t1: 10, t2: 3, S: 13, helt: 1, rest: 1, min: 5, delar: 'tolftedelar' },
    hotell: { a1: 1, b1: 2, a2: 2, b2: 3, N: 6, t1: 3, t2: 4, S: 7, helt: 1, rest: 1, min: 10, delar: 'sjättedelar' },
    industri: { a1: 3, b1: 4, a2: 2, b2: 3, N: 12, t1: 9, t2: 8, S: 17, helt: 1, rest: 5, min: 25, delar: 'tolftedelar' },
    natur: { a1: 3, b1: 4, a2: 1, b2: 2, N: 4, t1: 3, t2: 2, S: 5, helt: 1, rest: 1, min: 15, delar: 'fjärdedelar' },
    restaurang: { a1: 3, b1: 4, a2: 1, b2: 3, N: 12, t1: 9, t2: 4, S: 13, helt: 1, rest: 1, min: 5, delar: 'tolftedelar' },
    vvs: { a1: 5, b1: 6, a2: 1, b2: 3, N: 6, t1: 5, t2: 2, S: 7, helt: 1, rest: 1, min: 10, delar: 'sjättedelar' },
    vard: { a1: 2, b1: 3, a2: 1, b2: 2, N: 6, t1: 4, t2: 3, S: 7, helt: 1, rest: 1, min: 10, delar: 'sjättedelar' }
  };


  /* Hjälpare för kapitel 1 (samma som i kapitel 5, egna namn så att de
   * inte krockar med funktionerna längre ned i filen). */
  function k1rubrik(T, text, x, y, F) { T.str(text, x, y - 1.6 * F, null, 0.62); }
  function k1svar(T, text, x, y) { var xe = T.str(text, x, y); T.underline(xe, y); T.stepEnd(); }
  function k1ny(T, tanke, y, rader, dyn) { tanke(y, rader, dyn); }

  /* -------- scen: siffrans värde och storleksordning (ma1a-1.1 ex 1). */
  window.HANDSKRIFT.registrera('ma1a-position', function (cfg, F) {
    var T = V.mathTools(F), acts = T.acts, padL = T.padL, y, xx;
    var tanke = V.mkTanke(T);
    tanke(20, [
      [['Siffran 6 står på andra']],
      [['platsen efter decimal-']],
      [['tecknet: hundradelsplatsen.']]
    ], 0);
    y = 180;
    T.str('a)', padL, y);
    y += 3.0 * F;
    k1rubrik(T, 'Hundradelar', padL, y, F);
    xx = T.str('6 hundradelar=', padL, y);
    xx = T.fracH('6', '100', xx, y);
    T.stepEnd();
    T.str('=0,06', xx, y);
    T.stepEnd();
    y += 2.8 * F;
    k1svar(T, 'Svar: 0,06', padL, y);

    tanke(y, [
      [['Jag lägger till nollor så att']],
      [['alla tal får tre decimaler.']],
      [['Det ändrar inte värdet.']]
    ]);
    y += 3.6 * F;
    T.str('b)', padL, y);
    y += 2.4 * F;
    T.str('0,5=0,500', padL, y);
    y += 2.2 * F;
    T.str('0,45=0,450', padL, y);
    y += 2.2 * F;
    T.str('0,405', padL, y);
    T.stepEnd();

    tanke(y, [
      [['Nu jämför jag tusendelarna:']],
      [['405 är minst och 500 störst.']]
    ]);
    y += 2.6 * F;
    T.str('0,405<0,45<0,5', padL, y);
    T.stepEnd();
    y += 2.4 * F;
    k1svar(T, 'Svar: 0,405<0,45<0,5', padL, y);
    return { acts: acts, contentW: 620, lastBase: y + 0.9 * F, padL: padL };
  });

  /* -------- scen: pris per styck (ma1a-1.1 ex 2). */
  window.HANDSKRIFT.registrera('ma1a-perstyck', function (cfg, F) {
    var d = variant(PERSTYCK, cfg);
    var T = V.mathTools(F), acts = T.acts, padL = T.padL, y, xx;
    var tanke = V.mkTanke(T);
    tanke(20, [
      [['Priset för en är hela']],
      [['priset delat med antalet.']]
    ], 0);
    y = 190;
    k1rubrik(T, 'Pris per styck', padL, y - 0.8 * F, F);
    xx = T.fracH(d.Ps + ' kr', d.ns, padL, y);
    T.stepEnd();

    tanke(y, [
      [['Delat med ' + d.ns + ': flytta']],
      [['decimaltecknet ' + d.steg]],
      [['åt vänster.']]
    ], 1.05);
    T.str('=' + d.as + ' kr', xx, y);
    T.stepEnd();
    y += 2.8 * F;
    k1svar(T, 'Svar: ' + d.as + ' kr', padL, y);
    return { acts: acts, contentW: 620, lastBase: y + 0.9 * F, padL: padL };
  });

  /* -------- scen: multiplicera ett tal i decimalform (ma1a-1.1 ex 3). */
  window.HANDSKRIFT.registrera('ma1a-decimalganger', function (cfg, F) {
    var d = variant(DECGANGER, cfg);
    var T = V.mathTools(F), acts = T.acts, padL = T.padL, y, xx;
    var tanke = V.mkTanke(T);
    var e = d.enh;
    tanke(20, [
      [['Jag räknar först som om']],
      [['decimaltecknet inte fanns.']]
    ], 0);
    y = 180;
    k1rubrik(T, 'Utan decimaltecken', padL, y, F);
    T.str(d.ns + '·' + d.xi + '=' + d.pis, padL, y);
    T.stepEnd();

    tanke(y, [
      [[d.xs + ' har ' + d.dord + ', så']],
      [['svaret ska också ha']],
      [[d.dord + '.']]
    ], 1.05);
    y += 3.6 * F;
    k1rubrik(T, 'Med decimaltecken', padL, y, F);
    xx = T.str(d.ff ? d.ns + ' kr·' + d.xs : d.ns + '·' + d.xs + ' ' + e, padL, y);
    xx = T.str('=' + d.rl + ' ' + e, xx, y);
    if (d.rl !== d.rs) T.str('=' + d.rs + ' ' + e, xx, y);
    T.stepEnd();

    tanke(y, [
      [['Rimligt: svaret ska vara']],
      [[d.rim]]
    ]);
    y += 2.6 * F;
    k1svar(T, 'Svar: ' + d.rs + ' ' + e, padL, y);
    return { acts: acts, contentW: 620, lastBase: y + 0.9 * F, padL: padL };
  });

  /* -------- scen: temperaturen under ett dygn (ma1a-1.2 ex 1). Ingen variant. */
  window.HANDSKRIFT.registrera('ma1a-temperatur', function (cfg, F) {
    var T = V.mathTools(F), acts = T.acts, padL = T.padL, y;
    var tanke = V.mkTanke(T);
    tanke(20, [
      [['Temperaturen stiger med 12']],
      [['grader: jag adderar 12.']]
    ], 0);
    y = 180;
    T.str('a)', padL, y);
    y += 2.4 * F;
    T.str('−7+12=5', padL, y);
    T.stepEnd();
    y += 2.4 * F;
    k1svar(T, 'Svar: 5 °C', padL, y);

    tanke(y, [
      [['Sedan sjunker den 9 grader.']],
      [['5 steg ned till 0, och 4 till.']]
    ]);
    y += 3.6 * F;
    T.str('b)', padL, y);
    y += 2.4 * F;
    T.str('5−9=−4', padL, y);
    T.stepEnd();
    y += 2.4 * F;
    k1svar(T, 'Svar: −4 °C', padL, y);
    return { acts: acts, contentW: 620, lastBase: y + 0.9 * F, padL: padL };
  });

  /* -------- scen: räkna med negativa tal (ma1a-1.2 ex 2). Ingen variant. */
  window.HANDSKRIFT.registrera('ma1a-negativa', function (cfg, F) {
    var T = V.mathTools(F), acts = T.acts, padL = T.padL, y, xx;
    var tanke = V.mkTanke(T);
    tanke(20, [
      [['Två minustecken i rad:']],
      [['att dra bort ett negativt']],
      [['tal är att addera.']]
    ], 0);
    y = 180;
    T.str('a)', padL, y);
    y += 2.4 * F;
    T.str('4−(−6)=4+6=10', padL, y);
    T.stepEnd();
    y += 2.4 * F;
    k1svar(T, 'Svar: 10', padL, y);

    tanke(y, [
      [['Olika tecken ger ett']],
      [['negativt svar.']]
    ]);
    y += 3.6 * F;
    T.str('b)', padL, y);
    y += 2.4 * F;
    T.str('(−3)·5=−15', padL, y);
    T.stepEnd();
    y += 2.4 * F;
    k1svar(T, 'Svar: −15', padL, y);

    tanke(y, [
      [['Lika tecken ger ett']],
      [['positivt svar.']]
    ]);
    y += 3.6 * F;
    T.str('c)', padL, y);
    y += 3.0 * F;
    xx = T.fracH('−24', '−6', padL, y);
    T.str('=4', xx, y);
    T.stepEnd();
    y += 2.8 * F;
    k1svar(T, 'Svar: 4', padL, y);
    return { acts: acts, contentW: 620, lastBase: y + 0.9 * F, padL: padL };
  });

  /* -------- scen: prioriteringsregler (ma1a-1.2 ex 3). Ingen variant. */
  window.HANDSKRIFT.registrera('ma1a-prioritering', function (cfg, F) {
    var T = V.mathTools(F), acts = T.acts, padL = T.padL, y, xx;
    var tanke = V.mkTanke(T);
    tanke(20, [
      [['Multiplikation före']],
      [['addition.']]
    ], 0);
    y = 180;
    T.str('a)', padL, y);
    y += 2.4 * F;
    T.str('8+4·3=8+12=20', padL, y);
    T.stepEnd();
    y += 2.4 * F;
    k1svar(T, 'Svar: 20', padL, y);

    tanke(y, [
      [['Parentesen först.']]
    ]);
    y += 3.6 * F;
    T.str('b)', padL, y);
    y += 2.4 * F;
    T.str('(8+4)·3=12·3=36', padL, y);
    T.stepEnd();
    y += 2.4 * F;
    k1svar(T, 'Svar: 36', padL, y);

    tanke(y, [
      [['Potensen först, sedan']],
      [['gånger och sist minus.']]
    ]);
    y += 3.6 * F;
    T.str('c)', padL, y);
    y += 2.4 * F;
    T.str('20−2·3^2=20−2·9=20−18=2', padL, y);
    T.stepEnd();
    y += 2.4 * F;
    k1svar(T, 'Svar: 2', padL, y);

    tanke(y, [
      [['Nämnaren först, som om']],
      [['den stod i en parentes.']]
    ]);
    y += 3.6 * F;
    T.str('d)', padL, y);
    y += 3.0 * F;
    xx = T.fracH('18', '4−7', padL, y);
    xx = T.str('+2=', xx, y);
    xx = T.fracH('18', '−3', xx, y);
    T.str('+2=−6+2=−4', xx, y);
    T.stepEnd();
    y += 2.8 * F;
    k1svar(T, 'Svar: −4', padL, y);
    return { acts: acts, contentW: 620, lastBase: y + 0.9 * F, padL: padL };
  });

  /* -------- scen: avrunda 4,738 (ma1a-1.3 ex 1). Ingen variant. */
  window.HANDSKRIFT.registrera('ma1a-avrunda', function (cfg, F) {
    var T = V.mathTools(F), acts = T.acts, padL = T.padL, y;
    var tanke = V.mkTanke(T);
    tanke(20, [
      [['Nästa siffra efter heltalet']],
      [['är 7. Det är 5 eller mer,']],
      [['så jag avrundar uppåt.']]
    ], 0);
    y = 180;
    T.str('a)', padL, y);
    y += 2.4 * F;
    T.str('4,738≈5', padL, y);
    T.stepEnd();
    y += 2.4 * F;
    k1svar(T, 'Svar: 5', padL, y);

    tanke(y, [
      [['Efter första decimalen 7']],
      [['kommer 3: avrunda nedåt.']]
    ]);
    y += 3.6 * F;
    T.str('b)', padL, y);
    y += 2.4 * F;
    T.str('4,738≈4,7', padL, y);
    T.stepEnd();
    y += 2.4 * F;
    k1svar(T, 'Svar: 4,7', padL, y);

    tanke(y, [
      [['Efter andra decimalen 3']],
      [['kommer 8: avrunda uppåt.']]
    ]);
    y += 3.6 * F;
    T.str('c)', padL, y);
    y += 2.4 * F;
    T.str('4,738≈4,74', padL, y);
    T.stepEnd();
    y += 2.4 * F;
    k1svar(T, 'Svar: 4,74', padL, y);
    return { acts: acts, contentW: 620, lastBase: y + 0.9 * F, padL: padL };
  });

  /* -------- scen: överslag av en produkt (ma1a-1.3 ex 2). */
  window.HANDSKRIFT.registrera('ma1a-overslag', function (cfg, F) {
    var d = variant(OVERSLAG, cfg);
    var T = V.mathTools(F), acts = T.acts, padL = T.padL, y, xx;
    var tanke = V.mkTanke(T);
    var rad = d.tn ? [[[d.tn + ' och']], [[d.tp + '.']]] : [[[d.tp + '.']]];
    tanke(20, [[['Jag avrundar till tal som']], [['är lätta att räkna med:']]].concat(rad), 0);
    y = 200;
    k1rubrik(T, 'Överslag', padL, y, F);
    xx = T.str(d.ns + '·' + d.ps + '≈' + d.nRs + '·' + d.pRs, padL, y);
    T.stepEnd();
    T.str('=' + d.Rs, xx, y);
    T.stepEnd();

    tanke(y, [
      [['Räknaren ger ' + d.ex + ' kr, så']],
      [['överslaget hamnar nära.']]
    ]);
    y += 2.6 * F;
    k1svar(T, 'Svar: Ungefär ' + d.Rs + ' kr', padL, y);
    return { acts: acts, contentW: 620, lastBase: y + 0.9 * F, padL: padL };
  });

  /* -------- scen: är svaret rimligt? (ma1a-1.3 ex 3). */
  window.HANDSKRIFT.registrera('ma1a-rimlighet', function (cfg, F) {
    var d = variant(RIMLIGHET, cfg);
    var T = V.mathTools(F), acts = T.acts, padL = T.padL, y, xx;
    var tanke = V.mkTanke(T);
    tanke(20, [
      [['Jag avrundar till tal som']],
      [['är lätta att räkna med.']]
    ], 0);
    y = 180;
    T.str('a)', padL, y);
    y += 3.0 * F;
    k1rubrik(T, 'Överslag', padL, y, F);
    xx = T.str(d.xs + '·' + d.ps + '≈' + d.xRs + '·' + d.pRs, padL, y);
    T.str('=' + d.ovs, xx, y);
    T.stepEnd();
    y += 2.4 * F;
    k1svar(T, 'Svar: Ungefär ' + d.ovs + ' ' + d.enh, padL, y);

    tanke(y, [
      [[d.ts + ' ' + d.enh + ' är ungefär tio']],
      [['gånger för mycket. ' + d.xis + ' har']],
      [['slagits in i stället för ' + d.xs + '.']]
    ]);
    y += 3.6 * F;
    T.str('b)', padL, y);
    y += 3.0 * F;
    k1rubrik(T, 'Rätt uträkning', padL, y, F);
    T.str(d.xs + '·' + d.ps + '=' + d.rs + ' ' + d.enh, padL, y);
    T.stepEnd();
    y += 2.4 * F;
    xx = T.str('Svar: Nej, det rätta svaret', padL, y);
    T.underline(xx, y);
    y += 2.0 * F;
    T.str('är ' + d.rs + ' ' + d.enh + '.', padL, y);
    T.stepEnd();
    return { acts: acts, contentW: 620, lastBase: y + 0.9 * F, padL: padL };
  });

  /* -------- scen: förkorta, decimalform, blandad form (ma1a-1.4 ex 1). */
  window.HANDSKRIFT.registrera('ma1a-brak3', function (cfg, F) {
    var T = V.mathTools(F), acts = T.acts, padL = T.padL, y, xx;
    var tanke = V.mkTanke(T);
    tanke(20, [
      [['12 och 16 är båda delbara']],
      [['med 4. Jag delar täljare']],
      [['och nämnare med 4.']]
    ], 0);
    y = 180;
    T.str('a)', padL, y);
    y += 3.0 * F;
    xx = T.fracH('12', '16', padL, y);
    xx = T.str('=', xx, y);
    T.fracH('3', '4', xx, y);
    T.stepEnd();
    y += 2.8 * F;
    xx = T.str('Svar: ', padL, y);
    xx = T.fracH('3', '4', xx, y);
    T.underline(xx, y + 0.9 * F);
    T.stepEnd();

    tanke(y + 1.2 * F, [
      [['Jag förlänger med 25 så']],
      [['att nämnaren blir 100.']]
    ]);
    y += 4.0 * F;
    T.str('b)', padL, y);
    y += 3.0 * F;
    xx = T.fracH('3', '4', padL, y);
    xx = T.str('=', xx, y);
    xx = T.fracH('75', '100', xx, y);
    T.str('=0,75', xx, y);
    T.stepEnd();
    y += 2.8 * F;
    k1svar(T, 'Svar: 0,75', padL, y);

    tanke(y, [
      [['Fyra fjärdedelar är en hel.']]
    ]);
    y += 3.6 * F;
    T.str('c)', padL, y);
    y += 3.0 * F;
    xx = T.fracH('7', '4', padL, y);
    xx = T.str('=', xx, y);
    xx = T.fracH('4', '4', xx, y);
    xx = T.str('+', xx, y);
    xx = T.fracH('3', '4', xx, y);
    xx = T.str('=1', xx, y);
    T.fracH('3', '4', xx, y);
    T.stepEnd();
    y += 2.8 * F;
    xx = T.str('Svar: 1', padL, y);
    xx = T.fracH('3', '4', xx, y);
    T.underline(xx, y + 0.9 * F);
    T.stepEnd();
    return { acts: acts, contentW: 620, lastBase: y + 1.9 * F, padL: padL };
  });

  /* -------- scen: bråkdel av en mängd (ma1a-1.4 ex 2). */
  window.HANDSKRIFT.registrera('ma1a-bradelav', function (cfg, F) {
    var d = variant(BRAKDELAV, cfg);
    var T = V.mathTools(F), acts = T.acts, padL = T.padL, y, xx;
    var tanke = V.mkTanke(T);
    tanke(20, [
      [['Först en ' + d.del + ': jag delar']],
      [['det hela i ' + d.b + ' lika delar.']]
    ], 0);
    y = 190;
    k1rubrik(T, 'En ' + d.del, padL, y - 0.8 * F, F);
    xx = T.fracH(d.Hs + ' ' + d.u, String(d.b), padL, y);
    T.str('=' + d.ens + ' ' + d.u, xx, y);
    T.stepEnd();

    tanke(y, [
      [['Jag vill ha ' + d.a + ' sådana delar.']]
    ], 1.05);
    y += 3.6 * F;
    k1rubrik(T, d.a + ' delar', padL, y, F);
    T.str(d.a + '·' + d.ens + ' ' + d.u + '=' + d.svs + ' ' + d.u, padL, y);
    T.stepEnd();
    y += 2.4 * F;
    k1svar(T, 'Svar: ' + d.svs + ' ' + d.us, padL, y);
    return { acts: acts, contentW: 620, lastBase: y + 0.9 * F, padL: padL };
  });

  /* -------- scen: två tider i bråkdelar av en timme (ma1a-1.4 ex 3). */
  window.HANDSKRIFT.registrera('ma1a-bradtid', function (cfg, F) {
    var d = variant(BRAKTID, cfg);
    var T = V.mathTools(F), acts = T.acts, padL = T.padL, y, xx;
    var tanke = V.mkTanke(T);
    tanke(20, [
      [['Bråken måste ha samma']],
      [['nämnare. Jag förlänger till']],
      [[d.delar + '.']]
    ], 0);
    y = 190;
    xx = T.fracH(String(d.a1), String(d.b1), padL, y);
    xx = T.str('+', xx, y);
    xx = T.fracH(String(d.a2), String(d.b2), xx, y);
    xx = T.str('=', xx, y);
    xx = T.fracH(String(d.t1), String(d.N), xx, y);
    xx = T.str('+', xx, y);
    xx = T.fracH(String(d.t2), String(d.N), xx, y);
    T.stepEnd();
    xx = T.str('=', xx, y);
    T.fracH(String(d.S), String(d.N), xx, y);
    T.stepEnd();

    tanke(y, [
      [['Det är mer än en hel timme.']],
      [['Jag skriver det i blandad form.']]
    ], 1.05);
    y += 3.8 * F;
    xx = T.fracH(String(d.S), String(d.N), padL, y);
    xx = T.str('=' + d.helt, xx, y);
    T.fracH(String(d.rest), String(d.N), xx, y);
    T.stepEnd();

    tanke(y + 1.2 * F, [
      [['En timme är 60 minuter.']]
    ]);
    y += 3.8 * F;
    k1rubrik(T, 'Resten i minuter', padL, y - 0.8 * F, F);
    xx = T.fracH(String(d.rest), String(d.N), padL, y);
    xx = T.mul(xx, y);
    T.str('60 min=' + d.min + ' min', xx, y);
    T.stepEnd();
    y += 2.8 * F;
    k1svar(T, 'Svar: ' + d.helt + ' h ' + d.min + ' min', padL, y);
    return { acts: acts, contentW: 620, lastBase: y + 0.9 * F, padL: padL };
  });

  /* ===== slut etapp 5 ===== */
  /* ===== ma1a-1.5 till 1.7 (etapp 6) ===== */
  /* Tabellerna för ma1a-1.5 är genererade tillsammans med textlösningarna (samma tal). */

  var DELAUPP = {
    standard: { a: 1, b: 4, n: 5, Ts: '2', es: '0,4', xs: '0,4', ys: '1,6', u: 'liter', A: 'koncentrat', B: 'vatten' },
    barn: { a: 1, b: 5, n: 6, Ts: '6', es: '1', xs: '1', ys: '5', u: 'liter', A: 'koncentrat', B: 'vatten' },
    bygg: { a: 1, b: 4, n: 5, Ts: '30', es: '6', xs: '6', ys: '24', u: 'liter', A: 'cement', B: 'sand' },
    el: { a: 2, b: 1, n: 3, Ts: '300', es: '100', xs: '200', ys: '100', u: 'ml', A: 'bas', B: 'härdare' },
    fordon: { a: 2, b: 3, n: 5, Ts: '8', es: '1,6', xs: '3,2', ys: '4,8', u: 'liter', A: 'glykol', B: 'vatten' },
    frisor: { a: 1, b: 2, n: 3, Ts: '90', es: '30', xs: '30', ys: '60', u: 'ml', A: 'färg', B: 'oxidant' },
    handel: { a: 3, b: 1, n: 4, Ts: '4', es: '1', xs: '3', ys: '1', u: 'kg', A: 'mörkrostat', B: 'ljusrostat' },
    hotell: { a: 1, b: 3, n: 4, Ts: '12', es: '3', xs: '3', ys: '9', u: 'liter', A: 'koncentrat', B: 'vatten' },
    industri: { a: 1, b: 19, n: 20, Ts: '200', es: '10', xs: '10', ys: '190', u: 'liter', A: 'koncentrat', B: 'vatten' },
    natur: { a: 2, b: 3, n: 5, Ts: '50', es: '10', xs: '20', ys: '30', u: 'kg', A: 'havre', B: 'korn' },
    restaurang: { a: 3, b: 1, n: 4, Ts: '2', es: '0,5', xs: '1,5', ys: '0,5', u: 'liter', A: 'olja', B: 'vinäger' },
    vvs: { a: 1, b: 3, n: 4, Ts: '400', es: '100', xs: '100', ys: '300', u: 'liter', A: 'koncentrat', B: 'vatten' },
    vard: { a: 1, b: 49, n: 50, Ts: '5', es: '0,1', xs: '0,1', ys: '4,9', u: 'liter', A: 'koncentrat', B: 'vatten' }
  };

  var ENDEL = {
    standard: { a: 1, as: '1', bs: '2,5', ms: '2', es: '2', xs: '5', u: 'dl', A: 'mjöl', B: 'mjölk' },
    barn: { a: 2, as: '2', bs: '1', ms: '6', es: '3', xs: '3', u: 'dl', A: 'mjöl', B: 'salt' },
    bygg: { a: 4, as: '4', bs: '1', ms: '20', es: '5', xs: '5', u: 'kg', A: 'fixpulver', B: 'vatten' },
    el: { a: 2, as: '2', bs: '1', ms: '150', es: '75', xs: '75', u: 'ml', A: 'bas', B: 'härdare' },
    fordon: { a: 1, as: '1', bs: '2', ms: '1,5', es: '1,5', xs: '3', u: 'liter', A: 'koncentrat', B: 'vatten' },
    frisor: { a: 1, as: '1', bs: '1,5', ms: '40', es: '40', xs: '60', u: 'ml', A: 'färg', B: 'oxidant' },
    handel: { a: 2, as: '2', bs: '3', ms: '0,8', es: '0,4', xs: '1,2', u: 'liter', A: 'kaffe', B: 'mjölk' },
    hotell: { a: 1, as: '1', bs: '2', ms: '15', es: '15', xs: '30', u: 'dl', A: 'havregryn', B: 'vatten' },
    industri: { a: 1, as: '1', bs: '19', ms: '8', es: '8', xs: '152', u: 'liter', A: 'koncentrat', B: 'vatten' },
    natur: { a: 50, as: '50', bs: '1', ms: '5', es: '0,1', xs: '0,1', u: 'liter', A: 'bensin', B: 'olja' },
    restaurang: { a: 5, as: '5', bs: '3', ms: '1 500', es: '300', xs: '900', u: 'g', A: 'mjöl', B: 'vatten' },
    vvs: { a: 2, as: '2', bs: '3', ms: '6', es: '3', xs: '9', u: 'liter', A: 'glykol', B: 'vatten' },
    vard: { a: 1, as: '1', bs: '49', ms: '20', es: '20', xs: '980', u: 'ml', A: 'koncentrat', B: 'vatten' }
  };

  /* Tabellen för ma1a-1.7 är genererad tillsammans med textlösningarna (samma tal). */

  var PREFIX = {
    standard: { vs: '1 500', u1: 'mA', u2: 'A', dir: 'del', fs: '1 000', xs: '1,5', stor: 'A', liten: 'mA' },
    barn: { vs: '2,5', u1: 'kg', u2: 'g', dir: 'ggr', fs: '1 000', xs: '2 500', stor: 'kg', liten: 'g' },
    bygg: { vs: '0,2', u1: 'mm', u2: 'µm', dir: 'ggr', fs: '1 000', xs: '200', stor: 'mm', liten: 'µm' },
    el: { vs: '2,4', u1: 'kW', u2: 'W', dir: 'ggr', fs: '1 000', xs: '2 400', stor: 'kW', liten: 'W' },
    fordon: { vs: '220', u1: 'kPa', u2: 'Pa', dir: 'ggr', fs: '1 000', xs: '220 000', stor: 'kPa', liten: 'Pa' },
    frisor: { vs: '0,07', u1: 'mm', u2: 'µm', dir: 'ggr', fs: '1 000', xs: '70', stor: 'mm', liten: 'µm' },
    handel: { vs: '750', u1: 'ml', u2: 'l', dir: 'del', fs: '1 000', xs: '0,75', stor: 'l', liten: 'ml' },
    hotell: { vs: '48', u1: 'MWh', u2: 'kWh', dir: 'ggr', fs: '1 000', xs: '48 000', stor: 'MWh', liten: 'kWh' },
    industri: { vs: '0,02', u1: 'mm', u2: 'µm', dir: 'ggr', fs: '1 000', xs: '20', stor: 'mm', liten: 'µm' },
    natur: { vs: '8', u1: 'kV', u2: 'V', dir: 'ggr', fs: '1 000', xs: '8 000', stor: 'kV', liten: 'V' },
    restaurang: { vs: '0,5', u1: 'g', u2: 'mg', dir: 'ggr', fs: '1 000', xs: '500', stor: 'g', liten: 'mg' },
    vvs: { vs: '6 500', u1: 'W', u2: 'kW', dir: 'del', fs: '1 000', xs: '6,5', stor: 'kW', liten: 'W' },
    vard: { vs: '0,5', u1: 'mg', u2: 'µg', dir: 'ggr', fs: '1 000', xs: '500', stor: 'mg', liten: 'µg' }
  };


  function cap(s) { return s.charAt(0).toUpperCase() + s.slice(1); }

  /* -------- scen: förkorta och läsa ett förhållande (ma1a-1.5 ex 1). Ingen variant. */
  window.HANDSKRIFT.registrera('ma1a-forhallande', function (cfg, F) {
    var T = V.mathTools(F), acts = T.acts, padL = T.padL, y, xx;
    var tanke = V.mkTanke(T);
    tanke(20, [
      [['12 och 8 är båda delbara']],
      [['med 4. Jag delar båda']],
      [['talen med 4.']]
    ], 0);
    y = 180;
    T.str('a)', padL, y);
    y += 2.4 * F;
    T.str('12:8=3:2', padL, y);
    T.stepEnd();
    y += 2.4 * F;
    k1svar(T, 'Svar: 3:2', padL, y);

    tanke(y, [
      [['1 del koncentrat och 4 delar']],
      [['vatten. Hur många delar är']],
      [['det sammanlagt?']]
    ]);
    y += 3.6 * F;
    T.str('b)', padL, y);
    y += 3.2 * F;
    k1rubrik(T, 'Antal delar', padL, y, F);
    T.str('1+4=5', padL, y);
    T.stepEnd();
    y += 3.6 * F;
    k1rubrik(T, 'Koncentratets andel', padL, y - 0.8 * F, F);
    xx = T.fracH('1', '5', padL, y);
    T.str('=0,2=20 %', xx, y);
    T.stepEnd();
    y += 2.8 * F;
    xx = T.str('Svar: ', padL, y);
    xx = T.fracH('1', '5', xx, y);
    xx = T.str(', alltså 20 %', xx, y);
    T.underline(xx, y + 0.9 * F);
    T.stepEnd();
    return { acts: acts, contentW: 620, lastBase: y + 1.9 * F, padL: padL };
  });

  /* -------- scen: dela upp en blandning i förhållandet a : b (ma1a-1.5 ex 2). */
  window.HANDSKRIFT.registrera('ma1a-delaupp', function (cfg, F) {
    var d = variant(DELAUPP, cfg);
    var T = V.mathTools(F), acts = T.acts, padL = T.padL, y, xx;
    var tanke = V.mkTanke(T);
    tanke(20, [
      [['Först räknar jag ihop']],
      [['delarna i förhållandet.']]
    ], 0);
    y = 180;
    k1rubrik(T, 'Antal delar', padL, y, F);
    T.str(d.a + '+' + d.b + '=' + d.n, padL, y);
    T.stepEnd();

    tanke(y, [
      [['En del är hela mängden']],
      [['delat med ' + d.n + '.']]
    ]);
    y += 4.0 * F;
    k1rubrik(T, 'En del', padL, y - 0.8 * F, F);
    xx = T.fracH(d.Ts + ' ' + d.u, String(d.n), padL, y);
    T.str('=' + d.es + ' ' + d.u, xx, y);
    T.stepEnd();

    y += 3.8 * F;
    k1rubrik(T, cap(d.A) + ', ' + d.a + (d.a === 1 ? ' del' : ' delar'), padL, y, F);
    T.str(d.a + '·' + d.es + ' ' + d.u + '=' + d.xs + ' ' + d.u, padL, y);
    T.stepEnd();
    y += 3.6 * F;
    k1rubrik(T, cap(d.B) + ', ' + d.b + (d.b === 1 ? ' del' : ' delar'), padL, y, F);
    T.str(d.b + '·' + d.es + ' ' + d.u + '=' + d.ys + ' ' + d.u, padL, y);
    T.stepEnd();

    tanke(y, [
      [['Kontroll: ' + d.xs + '+' + d.ys + '=' + d.Ts + '.']],
      [['Det är hela mängden.']]
    ]);
    y += 2.6 * F;
    xx = T.str('Svar: ' + d.xs + ' ' + d.u + ' ' + d.A + ' och', padL, y);
    T.underline(xx, y);
    y += 2.0 * F;
    xx = T.str(d.ys + ' ' + d.u + ' ' + d.B, padL, y);
    T.underline(xx, y);
    T.stepEnd();
    return { acts: acts, contentW: 620, lastBase: y + 0.9 * F, padL: padL };
  });

  /* -------- scen: den ena delen är känd (ma1a-1.5 ex 3). */
  window.HANDSKRIFT.registrera('ma1a-endel', function (cfg, F) {
    var d = variant(ENDEL, cfg);
    var T = V.mathTools(F), acts = T.acts, padL = T.padL, y, xx;
    var tanke = V.mkTanke(T);
    if (d.a === 1) {
      tanke(20, [
        [[cap(d.A) + ' är 1 del, så']],
        [['en del är ' + d.ms + ' ' + d.u + '.']]
      ], 0);
      y = 180;
      k1rubrik(T, 'En del', padL, y, F);
      T.str(d.ms + ' ' + d.u, padL, y);
      T.stepEnd();
    } else {
      tanke(20, [
        [[cap(d.A) + ' är ' + d.as + ' delar. En del']],
        [['är ' + d.ms + ' ' + d.u + ' delat med ' + d.as + '.']]
      ], 0);
      y = 190;
      k1rubrik(T, 'En del', padL, y - 0.8 * F, F);
      xx = T.fracH(d.ms + ' ' + d.u, d.as, padL, y);
      T.str('=' + d.es + ' ' + d.u, xx, y);
      T.stepEnd();
    }

    tanke(y, [
      [[cap(d.B) + ' är ' + d.bs + (d.bs === '1' ? ' del.' : ' delar.')]]
    ], 1.05);
    y += 3.8 * F;
    k1rubrik(T, cap(d.B), padL, y, F);
    T.str(d.bs + '·' + d.es + ' ' + d.u + '=' + d.xs + ' ' + d.u, padL, y);
    T.stepEnd();
    y += 2.6 * F;
    k1svar(T, 'Svar: ' + d.xs + ' ' + d.u + ' ' + d.B, padL, y);
    return { acts: acts, contentW: 620, lastBase: y + 0.9 * F, padL: padL };
  });

  /* -------- scen: beräkna potenser (ma1a-1.6 ex 1). Ingen variant. */
  window.HANDSKRIFT.registrera('ma1a-potenser', function (cfg, F) {
    var T = V.mathTools(F), acts = T.acts, padL = T.padL, y;
    var tanke = V.mkTanke(T);
    tanke(20, [
      [['Exponenten 4: basen 3']],
      [['står fyra gånger.']]
    ], 0);
    y = 180;
    T.str('a)', padL, y);
    y += 2.4 * F;
    T.str('3^4=3·3·3·3=81', padL, y);
    T.stepEnd();
    y += 2.4 * F;
    k1svar(T, 'Svar: 81', padL, y);

    tanke(y, [
      [['Två minus ger plus, det']],
      [['tredje ger minus igen.']]
    ]);
    y += 3.6 * F;
    T.str('b)', padL, y);
    y += 2.4 * F;
    T.str('(−2)^3=(−2)·(−2)·(−2)=−8', padL, y);
    T.stepEnd();
    y += 2.4 * F;
    k1svar(T, 'Svar: −8', padL, y);

    tanke(y, [
      [['Potensen räknas före']],
      [['multiplikationen.']]
    ]);
    y += 3.6 * F;
    T.str('c)', padL, y);
    y += 2.4 * F;
    T.str('5·2^3=5·8=40', padL, y);
    T.stepEnd();
    y += 2.4 * F;
    k1svar(T, 'Svar: 40', padL, y);
    return { acts: acts, contentW: 620, lastBase: y + 0.9 * F, padL: padL };
  });

  /* -------- scen: tiopotenser (ma1a-1.6 ex 2). Ingen variant. */
  window.HANDSKRIFT.registrera('ma1a-tiopotenser', function (cfg, F) {
    var T = V.mathTools(F), acts = T.acts, padL = T.padL, y;
    var tanke = V.mkTanke(T);
    tanke(20, [
      [['Exponenten 5 är antalet']],
      [['nollor efter ettan.']]
    ], 0);
    y = 180;
    T.str('a)', padL, y);
    y += 2.4 * F;
    T.str('10^5=100 000', padL, y);
    T.stepEnd();
    y += 2.4 * F;
    k1svar(T, 'Svar: 100 000', padL, y);

    tanke(y, [
      [['0,001 är en tusendel. Ettan']],
      [['står tre steg efter decimal-']],
      [['tecknet: exponenten −3.']]
    ]);
    y += 3.6 * F;
    T.str('b)', padL, y);
    y += 2.4 * F;
    T.str('0,001=10^−^3', padL, y);
    T.stepEnd();
    y += 2.4 * F;
    k1svar(T, 'Svar: 10^−^3', padL, y);

    tanke(y, [
      [['Gånger tiopotensen med']],
      [['exponenten 3: decimaltecknet']],
      [['tre steg åt höger.']]
    ]);
    y += 3.6 * F;
    T.str('c)', padL, y);
    y += 2.4 * F;
    T.str('4,2·10^3=4 200', padL, y);
    T.stepEnd();
    y += 2.4 * F;
    k1svar(T, 'Svar: 4 200', padL, y);
    return { acts: acts, contentW: 620, lastBase: y + 0.9 * F, padL: padL };
  });

  /* -------- scen: volymen av en kubformad tank (ma1a-1.6 ex 3). Ingen variant. */
  window.HANDSKRIFT.registrera('ma1a-tank', function (cfg, F) {
    var T = V.mathTools(F), acts = T.acts, padL = T.padL, y;
    var tanke = V.mkTanke(T);
    tanke(20, [
      [['Volymen är sidan upphöjd']],
      [['till tre. På räknaren:']],
      [['1,5 ^ 3.']]
    ], 0);
    y = 180;
    T.str('a)', padL, y);
    y += 2.4 * F;
    T.str('1,5^3=1,5·1,5·1,5=3,375', padL, y);
    T.stepEnd();
    y += 2.4 * F;
    k1svar(T, 'Svar: 3,375 m^3', padL, y);

    tanke(y, [
      [['Varje kubikmeter är 1 000']],
      [['liter. Decimaltecknet tre']],
      [['steg åt höger.']]
    ]);
    y += 3.6 * F;
    T.str('b)', padL, y);
    y += 2.4 * F;
    T.str('3,375·10^3=3 375', padL, y);
    T.stepEnd();
    y += 2.4 * F;
    k1svar(T, 'Svar: 3 375 liter', padL, y);
    return { acts: acts, contentW: 620, lastBase: y + 0.9 * F, padL: padL };
  });

  /* -------- scen: byta prefix (ma1a-1.7 ex 1). */
  window.HANDSKRIFT.registrera('ma1a-prefix', function (cfg, F) {
    var d = variant(PREFIX, cfg);
    var T = V.mathTools(F), acts = T.acts, padL = T.padL, y, xx;
    var tanke = V.mkTanke(T);
    tanke(20, [
      [['Prefixen ger sambandet']],
      [['mellan enheterna.']]
    ], 0);
    y = 180;
    k1rubrik(T, 'Samband', padL, y, F);
    T.str('1 ' + d.stor + '=' + d.fs + ' ' + d.liten, padL, y);
    T.stepEnd();

    if (d.dir === 'ggr') {
      tanke(y, [
        [[d.u2 + ' är en mindre enhet. Mät-']],
        [['talet blir större: jag multi-']],
        [['plicerar med ' + d.fs + '.']]
      ]);
      y += 3.6 * F;
      k1rubrik(T, 'Byt till ' + d.u2, padL, y, F);
      T.str(d.vs + ' ' + d.u1 + '=' + d.vs + '·' + d.fs + ' ' + d.u2, padL, y);
      y += 2.4 * F;
      T.str('=' + d.xs + ' ' + d.u2, padL, y);
      T.stepEnd();
      y += 2.6 * F;
    } else {
      tanke(y, [
        [[d.u2 + ' är en större enhet. Mät-']],
        [['talet blir mindre: jag delar']],
        [['med ' + d.fs + '.']]
      ]);
      y += 4.2 * F;
      k1rubrik(T, 'Byt till ' + d.u2, padL, y - 0.8 * F, F);
      xx = T.str(d.vs + ' ' + d.u1 + '=', padL, y);
      xx = T.fracH(d.vs, d.fs, xx, y);
      T.str(' ' + d.u2 + '=' + d.xs + ' ' + d.u2, xx, y);
      T.stepEnd();
      y += 2.8 * F;
    }
    k1svar(T, 'Svar: ' + d.xs + ' ' + d.u2, padL, y);
    return { acts: acts, contentW: 620, lastBase: y + 0.9 * F, padL: padL };
  });

  /* -------- scen: grundpotensform (ma1a-1.7 ex 2). Ingen variant. */
  window.HANDSKRIFT.registrera('ma1a-grundpotens', function (cfg, F) {
    var T = V.mathTools(F), acts = T.acts, padL = T.padL, y;
    var tanke = V.mkTanke(T);
    tanke(20, [
      [['Decimaltecknet sju steg']],
      [['åt vänster, så att 4,5']],
      [['blir kvar.']]
    ], 0);
    y = 180;
    T.str('a)', padL, y);
    y += 2.4 * F;
    T.str('45 000 000=4,5·10^7', padL, y);
    T.stepEnd();
    y += 2.4 * F;
    k1svar(T, 'Svar: 4,5·10^7', padL, y);

    tanke(y, [
      [['Fyra steg åt höger. Talet']],
      [['är litet, så exponenten']],
      [['är negativ.']]
    ]);
    y += 3.6 * F;
    T.str('b)', padL, y);
    y += 2.4 * F;
    T.str('0,00032=3,2·10^−^4', padL, y);
    T.stepEnd();
    y += 2.4 * F;
    k1svar(T, 'Svar: 3,2·10^−^4', padL, y);

    tanke(y, [
      [['Exponenten 5: decimal-']],
      [['tecknet fem steg åt höger.']]
    ]);
    y += 3.6 * F;
    T.str('c)', padL, y);
    y += 2.4 * F;
    T.str('2,7·10^5=270 000', padL, y);
    T.stepEnd();
    y += 2.4 * F;
    k1svar(T, 'Svar: 270 000', padL, y);
    return { acts: acts, contentW: 620, lastBase: y + 0.9 * F, padL: padL };
  });

  /* -------- scen: Sveriges elanvändning (ma1a-1.7 ex 3). Ingen variant. */
  window.HANDSKRIFT.registrera('ma1a-elanvandning', function (cfg, F) {
    var T = V.mathTools(F), acts = T.acts, padL = T.padL, y, xx;
    var tanke = V.mkTanke(T);
    tanke(20, [
      [['Tera är en biljon och kilo']],
      [['tusen, så 1 TWh är en']],
      [['miljard kWh.']]
    ], 0);
    y = 180;
    T.str('a)', padL, y);
    y += 2.4 * F;
    xx = T.str('130 TWh=130·10^9 kWh', padL, y);
    T.stepEnd();
    y += 2.4 * F;
    T.str('=1,3·10^1^1 kWh', padL, y);
    T.stepEnd();
    y += 2.4 * F;
    k1svar(T, 'Svar: 1,3·10^1^1 kWh', padL, y);

    tanke(y, [
      [['Elen delat med antalet']],
      [['invånare. Talen slås in']],
      [['med EE på räknaren.']]
    ]);
    y += 4.4 * F;
    T.str('b)', padL, y - 0.6 * F);
    y += 2.4 * F;
    xx = T.fracH('1,3·10^1^1', '1,06·10^7', padL, y);
    T.str('≈12 264', xx, y);
    T.stepEnd();

    tanke(y, [
      [['Elen är bara angiven med']],
      [['två värdesiffror.']]
    ], 1.05);
    y += 3.4 * F;
    xx = T.str('Svar: Cirka 12 000 kWh', padL, y);
    T.underline(xx, y);
    y += 2.0 * F;
    xx = T.str('per invånare', padL, y);
    T.underline(xx, y);
    T.stepEnd();
    return { acts: acts, contentW: 620, lastBase: y + 0.9 * F, padL: padL };
  });

  /* ===== slut etapp 6 ===== */
  /* ===== ma1a-2.1 till 2.3 (etapp 7a) ===== */
  /* Tabellerna för ma1a-2.1 är genererade tillsammans med textlösningarna (samma tal). */

  var TIDRAPPORT = {
    standard: { ks: '07.00', ke: '15.45', rast: 30, bh: 8, bm: 45, nh: 8, nm: 15, mdecs: '0,25', decs: '8,25' },
    barn: { ks: '06.30', ke: '15.15', rast: 30, bh: 8, bm: 45, nh: 8, nm: 15, mdecs: '0,25', decs: '8,25' },
    bygg: { ks: '07.00', ke: '16.00', rast: 45, bh: 9, bm: 0, nh: 8, nm: 15, mdecs: '0,25', decs: '8,25' },
    el: { ks: '07.30', ke: '16.12', rast: 30, bh: 8, bm: 42, nh: 8, nm: 12, mdecs: '0,2', decs: '8,2' },
    fordon: { ks: '06.00', ke: '14.57', rast: 45, bh: 8, bm: 57, nh: 8, nm: 12, mdecs: '0,2', decs: '8,2' },
    frisor: { ks: '09.30', ke: '18.15', rast: 30, bh: 8, bm: 45, nh: 8, nm: 15, mdecs: '0,25', decs: '8,25' },
    handel: { ks: '12.00', ke: '20.15', rast: 30, bh: 8, bm: 15, nh: 7, nm: 45, mdecs: '0,75', decs: '7,75' },
    hotell: { ks: '06.15', ke: '15.00', rast: 30, bh: 8, bm: 45, nh: 8, nm: 15, mdecs: '0,25', decs: '8,25' },
    industri: { ks: '06.00', ke: '14.54', rast: 30, bh: 8, bm: 54, nh: 8, nm: 24, mdecs: '0,4', decs: '8,4' },
    natur: { ks: '05.30', ke: '13.18', rast: 30, bh: 7, bm: 48, nh: 7, nm: 18, mdecs: '0,3', decs: '7,3' },
    restaurang: { ks: '10.00', ke: '19.21', rast: 45, bh: 9, bm: 21, nh: 8, nm: 36, mdecs: '0,6', decs: '8,6' },
    vvs: { ks: '07.00', ke: '15.54', rast: 30, bh: 8, bm: 54, nh: 8, nm: 24, mdecs: '0,4', decs: '8,4' },
    vard: { ks: '13.30', ke: '22.06', rast: 30, bh: 8, bm: 36, nh: 8, nm: 6, mdecs: '0,1', decs: '8,1' }
  };

  var SUMMAMATT = {
    standard: { v0: '1,8', u0: 'kg', v1: '450', u1: 'g', v2: '1 250', u2: 'g', o0: '1,8', o1: '0,45', o2: '1,25', u: 'kg', Ss: '3,5' },
    barn: { v0: '1,2', u0: 'km', v1: '650', u1: 'm', v2: '1 350', u2: 'm', o0: '1,2', o1: '0,65', o2: '1,35', u: 'km', Ss: '3,2' },
    bygg: { v0: '2,4', u0: 'm', v1: '85', u1: 'cm', v2: '650', u2: 'mm', o0: '2,4', o1: '0,85', o2: '0,65', u: 'm', Ss: '3,9' },
    el: { v0: '12', u0: 'm', v1: '350', u1: 'cm', v2: '1 500', u2: 'mm', o0: '12', o1: '3,5', o2: '1,5', u: 'm', Ss: '17' },
    fordon: { v0: '1,2', u0: 'ton', v1: '350', u1: 'kg', v2: '450', u2: 'kg', o0: '1 200', o1: '350', o2: '450', u: 'kg', Ss: '2 000' },
    frisor: { v0: '2,4', u0: 'kg', v1: '1 800', u1: 'g', v2: '0,8', u2: 'kg', o0: '2,4', o1: '1,8', o2: '0,8', u: 'kg', Ss: '5' },
    handel: { v0: '1,6', u0: 'kg', v1: '850', u1: 'g', v2: '2 050', u2: 'g', o0: '1,6', o1: '0,85', o2: '2,05', u: 'kg', Ss: '4,5' },
    hotell: { v0: '2,8', u0: 'km', v1: '1 400', u1: 'm', v2: '800', u2: 'm', o0: '2,8', o1: '1,4', o2: '0,8', u: 'km', Ss: '5' },
    industri: { v0: '1,25', u0: 'm', v1: '480', u1: 'mm', v2: '72', u2: 'cm', o0: '1,25', o1: '0,48', o2: '0,72', u: 'm', Ss: '2,45' },
    natur: { v0: '120', u0: 'm', v1: '0,35', u1: 'km', v2: '80', u2: 'm', o0: '120', o1: '350', o2: '80', u: 'm', Ss: '550' },
    restaurang: { v0: '1,5', u0: 'kg', v1: '600', u1: 'g', v2: '400', u2: 'g', o0: '1,5', o1: '0,6', o2: '0,4', u: 'kg', Ss: '2,5' },
    vvs: { v0: '3,2', u0: 'm', v1: '145', u1: 'cm', v2: '850', u2: 'mm', o0: '3,2', o1: '1,45', o2: '0,85', u: 'm', Ss: '5,5' },
    vard: { v0: '250', u0: 'm', v1: '0,4', u1: 'km', v2: '150', u2: 'm', o0: '250', o1: '400', o2: '150', u: 'm', Ss: '800' }
  };

  /* Tabellen för ma1a-2.2 är genererad tillsammans med textlösningarna (samma tal). */

  var RATBLOCK = {
    standard: { lu: 'dm', d0: '8', d1: '3,5', d2s: '4', dds: '8·3,5·4', Vs: '112' },
    barn: { lu: 'dm', d0: '15', d1: '12', d2s: '2,5', dds: '15·12·2,5', Vs: '450' },
    bygg: { lu: 'dm', d0: '6', d1: '6', d2s: '2', dds: '6·6·2', Vs: '72' },
    el: { lu: 'dm', d0: '5', d1: '4,5', d2s: '12', dds: '5·4,5·12', Vs: '270' },
    fordon: { lu: 'm', d0: '3', d1: '1,7', d2s: '1,4', dds: '3·1,7·1,4', Vs: '7,14' },
    frisor: { lu: 'dm', d0: '5,5', d1: '3,5', d2s: '2', dds: '5,5·3,5·2', Vs: '38,5' },
    handel: { lu: 'dm', d0: '15', d1: '6', d2s: '7', dds: '15·6·7', Vs: '630' },
    hotell: { lu: 'm', d0: '2', d1: '2', d2s: '0,9', dds: '2·2·0,9', Vs: '3,6' },
    industri: { lu: 'dm', d0: '8', d1: '5', d2s: '4', dds: '8·5·4', Vs: '160' },
    natur: { lu: 'dm', d0: '12', d1: '4', d2s: '3', dds: '12·4·3', Vs: '144' },
    restaurang: { lu: 'dm', d0: '6', d1: '4', d2s: '1,5', dds: '6·4·1,5', Vs: '36' },
    vvs: { lu: 'dm', d0: '15', d1: '6', d2s: '3,5', dds: '15·6·3,5', Vs: '315' },
    vard: { lu: 'dm', d0: '4', d1: '4', d2s: '5', dds: '4·4·5', Vs: '80' }
  };

  /* Tabellerna för ma1a-2.3 är genererade tillsammans med textlösningarna (samma tal). */

  var JAMFOR = {
    standard: { na: '500 g', nb: '450 g', pa: '59,90', pb: '52,90', ma: '0,5', mb: '0,45', oma: 1, omb: 1, bu: 'kg', ja: '119,80', jb: '117,56', eqa: '=', eqb: '≈', svar: 'b' },
    barn: { na: '1,5 l', nb: '0,95 l', pa: '29,90', pb: '21,50', ma: '1,5', mb: '0,95', oma: 0, omb: 0, bu: 'l', ja: '19,93', jb: '22,63', eqa: '≈', eqb: '≈', svar: 'a' },
    bygg: { na: '10 l', nb: '3 l', pa: '489', pb: '159', ma: '10', mb: '3', oma: 0, omb: 0, bu: 'l', ja: '48,90', jb: '53,00', eqa: '=', eqb: '=', svar: 'a' },
    el: { na: '50 m', nb: '100 m', pa: '649', pb: '1 199', ma: '50', mb: '100', oma: 0, omb: 0, bu: 'm', ja: '12,98', jb: '11,99', eqa: '=', eqb: '=', svar: 'b' },
    fordon: { na: '5 l', nb: '1 l', pa: '449', pb: '99', ma: '5', mb: '1', oma: 0, omb: 0, bu: 'l', ja: '89,80', jb: '99,00', eqa: '=', eqb: '=', svar: 'a' },
    frisor: { na: '1 000 ml', nb: '250 ml', pa: '289', pb: '89', ma: '1', mb: '0,25', oma: 1, omb: 1, bu: 'l', ja: '289,00', jb: '356,00', eqa: '=', eqb: '=', svar: 'a' },
    handel: { na: '450 g', nb: '1,1 kg', pa: '52,90', pb: '119', ma: '0,45', mb: '1,1', oma: 1, omb: 0, bu: 'kg', ja: '117,56', jb: '108,18', eqa: '≈', eqb: '≈', svar: 'b' },
    hotell: { na: '5 l', nb: '500 ml', pa: '395', pb: '49', ma: '5', mb: '0,5', oma: 0, omb: 1, bu: 'l', ja: '79,00', jb: '98,00', eqa: '=', eqb: '=', svar: 'a' },
    industri: { na: '20 l', nb: '5 l', pa: '1 290', pb: '389', ma: '20', mb: '5', oma: 0, omb: 0, bu: 'l', ja: '64,50', jb: '77,80', eqa: '=', eqb: '=', svar: 'a' },
    natur: { na: '20 kg', nb: '15 kg', pa: '229', pb: '189', ma: '20', mb: '15', oma: 0, omb: 0, bu: 'kg', ja: '11,45', jb: '12,60', eqa: '=', eqb: '=', svar: 'a' },
    restaurang: { na: '10 l', nb: '1 l', pa: '249', pb: '32,90', ma: '10', mb: '1', oma: 0, omb: 0, bu: 'l', ja: '24,90', jb: '32,90', eqa: '=', eqb: '=', svar: 'a' },
    vvs: { na: '50 m', nb: '25 m', pa: '899', pb: '499', ma: '50', mb: '25', oma: 0, omb: 0, bu: 'm', ja: '17,98', jb: '19,96', eqa: '=', eqb: '=', svar: 'a' },
    vard: { na: '600 ml', nb: '5 l', pa: '79', pb: '449', ma: '0,6', mb: '5', oma: 1, omb: 0, bu: 'l', ja: '131,67', jb: '89,80', eqa: '≈', eqb: '=', svar: 'b' }
  };

  var RESTID = {
    standard: { s: 135, v: 90, ts: '1,5', h: 1, ds: '0,5', mins: '30' },
    barn: { s: 6, v: 12, ts: '0,5', h: 0, ds: '0,5', mins: '30' },
    bygg: { s: 126, v: 70, ts: '1,8', h: 1, ds: '0,8', mins: '48' },
    el: { s: 91, v: 70, ts: '1,3', h: 1, ds: '0,3', mins: '18' },
    fordon: { s: 340, v: 80, ts: '4,25', h: 4, ds: '0,25', mins: '15' },
    frisor: { s: 36, v: 48, ts: '0,75', h: 0, ds: '0,75', mins: '45' },
    handel: { s: 42, v: 60, ts: '0,7', h: 0, ds: '0,7', mins: '42' },
    hotell: { s: 66, v: 88, ts: '0,75', h: 0, ds: '0,75', mins: '45' },
    industri: { s: 245, v: 70, ts: '3,5', h: 3, ds: '0,5', mins: '30' },
    natur: { s: 18, v: 24, ts: '0,75', h: 0, ds: '0,75', mins: '45' },
    restaurang: { s: 27, v: 54, ts: '0,5', h: 0, ds: '0,5', mins: '30' },
    vvs: { s: 39, v: 60, ts: '0,65', h: 0, ds: '0,65', mins: '39' },
    vard: { s: 4, v: 16, ts: '0,25', h: 0, ds: '0,25', mins: '15' }
  };


  /* -------- scen: byta enhet för längd, massa och tid (ma1a-2.1 ex 1). Ingen variant. */
  window.HANDSKRIFT.registrera('ma1a-bytenhet', function (cfg, F) {
    var T = V.mathTools(F), acts = T.acts, padL = T.padL, y, xx;
    var tanke = V.mkTanke(T);
    tanke(20, [
      [['En meter är 100 cm. Centimeter']],
      [['är mindre, så jag multiplicerar.']]
    ], 0);
    y = 180;
    T.str('a)', padL, y);
    y += 2.4 * F;
    T.str('3,4·100 cm=340 cm', padL, y);
    T.stepEnd();
    y += 2.4 * F;
    k1svar(T, 'Svar: 340 cm', padL, y);

    tanke(y, [
      [['Ett kilogram är 1 000 gram.']],
      [['Kilogram är större, så jag delar.']]
    ]);
    y += 3.6 * F;
    T.str('b)', padL, y);
    y += 3.0 * F;
    xx = T.fracH('450', '1 000', padL, y);
    T.str(' kg=0,45 kg', xx, y);
    T.stepEnd();
    y += 3.0 * F;
    k1svar(T, 'Svar: 0,45 kg', padL, y);

    tanke(y, [
      [['2 hela timmar och 0,25 timme.']],
      [['Decimaldelen gånger 60 ger']],
      [['minuterna.']]
    ]);
    y += 3.6 * F;
    T.str('c)', padL, y);
    y += 2.4 * F;
    T.str('0,25·60 min=15 min', padL, y);
    T.stepEnd();
    y += 2.4 * F;
    k1svar(T, 'Svar: 2 h 15 min', padL, y);
    return { acts: acts, contentW: 620, lastBase: y + 0.9 * F, padL: padL };
  });

  /* -------- scen: arbetstiden i decimalform (ma1a-2.1 ex 2). */
  window.HANDSKRIFT.registrera('ma1a-tidrapport', function (cfg, F) {
    var d = variant(TIDRAPPORT, cfg);
    var T = V.mathTools(F), acts = T.acts, padL = T.padL, y, xx;
    var tanke = V.mkTanke(T);
    var brutto = d.bh + ' h' + (d.bm ? ' ' + d.bm + ' min' : '');
    tanke(20, [
      [['Först tiden från ' + d.ks + ' till ' + d.ke + '.']]
    ], 0);
    y = 170;
    k1rubrik(T, 'Från ' + d.ks + ' till ' + d.ke, padL, y, F);
    T.str(brutto, padL, y);
    T.stepEnd();

    y += 3.4 * F;
    k1rubrik(T, 'Rasten räknas bort', padL, y, F);
    T.str(brutto + '−' + d.rast + ' min=' + d.nh + ' h ' + d.nm + ' min', padL, y);
    T.stepEnd();

    tanke(y, [
      [['En timme är 60 minuter, så']],
      [['minuterna delas med 60.']]
    ]);
    y += 4.2 * F;
    k1rubrik(T, 'Minuterna i timmar', padL, y - 0.8 * F, F);
    xx = T.str(d.nm + ' min=', padL, y);
    xx = T.fracH(String(d.nm), '60', xx, y);
    T.str(' h=' + d.mdecs + ' h', xx, y);
    T.stepEnd();

    y += 3.6 * F;
    k1rubrik(T, 'Arbetstiden', padL, y, F);
    T.str(d.nh + '+' + d.mdecs + '=' + d.decs + ' h', padL, y);
    T.stepEnd();
    y += 2.6 * F;
    k1svar(T, 'Svar: ' + d.decs + ' timmar', padL, y);
    return { acts: acts, contentW: 620, lastBase: y + 0.9 * F, padL: padL };
  });

  /* -------- scen: addera mått i olika enheter (ma1a-2.1 ex 3). */
  window.HANDSKRIFT.registrera('ma1a-summamatt', function (cfg, F) {
    var d = variant(SUMMAMATT, cfg);
    var T = V.mathTools(F), acts = T.acts, padL = T.padL, y;
    var tanke = V.mkTanke(T);
    tanke(20, [
      [['Måtten kan bara adderas när']],
      [['de står i samma enhet. Jag']],
      [['skriver alla i ' + d.u + '.']]
    ], 0);
    y = 190;
    var forsta = true;
    [0, 1, 2].forEach(function (i) {
      if (d['u' + i] === d.u) return;
      if (!forsta) y += 2.6 * F;
      T.str(d['v' + i] + ' ' + d['u' + i] + '=' + d['o' + i] + ' ' + d.u, padL, y);
      T.stepEnd();
      forsta = false;
    });
    y += 3.6 * F;
    k1rubrik(T, 'Sammanlagt', padL, y, F);
    T.str(d.o0 + '+' + d.o1 + '+' + d.o2 + '=' + d.Ss, padL, y);
    T.stepEnd();
    y += 2.6 * F;
    k1svar(T, 'Svar: ' + d.Ss + ' ' + d.u, padL, y);
    return { acts: acts, contentW: 620, lastBase: y + 0.9 * F, padL: padL };
  });

  /* -------- scen: byta enhet för area och volym (ma1a-2.2 ex 1). Ingen variant. */
  window.HANDSKRIFT.registrera('ma1a-areavolym', function (cfg, F) {
    var T = V.mathTools(F), acts = T.acts, padL = T.padL, y, xx;
    var tanke = V.mkTanke(T);
    tanke(20, [
      [['Mellan två areaenheter']],
      [['är steget 100.']]
    ], 0);
    y = 170;
    T.str('a)', padL, y);
    y += 2.4 * F;
    T.str('3·100 dm^2=300 dm^2', padL, y);
    T.stepEnd();
    y += 2.4 * F;
    k1svar(T, 'Svar: 300 dm^2', padL, y);

    tanke(y, [
      [['En kubikmeter är 1 000 liter.']]
    ], 1.05);
    y += 3.6 * F;
    T.str('b)', padL, y);
    y += 2.4 * F;
    T.str('2,5·1 000 liter=2 500 liter', padL, y);
    T.stepEnd();
    y += 2.4 * F;
    k1svar(T, 'Svar: 2 500 liter', padL, y);

    tanke(y, [
      [['En deciliter är 100 ml. Deciliter']],
      [['är större, så jag delar.']]
    ]);
    y += 3.6 * F;
    T.str('c)', padL, y);
    y += 3.0 * F;
    xx = T.fracH('350', '100', padL, y);
    T.str(' dl=3,5 dl', xx, y);
    T.stepEnd();
    y += 3.0 * F;
    k1svar(T, 'Svar: 3,5 dl', padL, y);
    return { acts: acts, contentW: 620, lastBase: y + 0.9 * F, padL: padL };
  });

  /* -------- scen: volymen av ett rätblock i liter eller kubikmeter (ma1a-2.2 ex 2). */
  window.HANDSKRIFT.registrera('ma1a-ratblock', function (cfg, F) {
    var d = variant(RATBLOCK, cfg);
    var T = V.mathTools(F), acts = T.acts, padL = T.padL, y;
    var tanke = V.mkTanke(T);
    if (d.lu === 'm') {
      tanke(20, [
        [['Måtten är i meter, så volymen']],
        [['blir i kubikmeter.']]
      ], 0);
      y = 170;
      k1rubrik(T, 'Volymen', padL, y, F);
      T.str(d.dds + ' m^3=' + d.Vs + ' m^3', padL, y);
      T.stepEnd();
      y += 2.6 * F;
      k1svar(T, 'Svar: ' + d.Vs + ' m^3', padL, y);
    } else {
      tanke(20, [
        [['En kubikdecimeter är en liter.']],
        [['Därför skriver jag måtten i dm.']]
      ], 0);
      y = 170;
      k1rubrik(T, 'Måtten i decimeter', padL, y, F);
      T.str(d.d0 + ' dm, ' + d.d1 + ' dm, ' + d.d2s + ' dm', padL, y);
      T.stepEnd();
      y += 3.4 * F;
      k1rubrik(T, 'Volymen', padL, y, F);
      T.str(d.dds + ' dm^3=' + d.Vs + ' dm^3', padL, y);
      T.stepEnd();
      y += 3.4 * F;
      k1rubrik(T, 'En kubikdecimeter är en liter', padL, y, F);
      T.str(d.Vs + ' dm^3=' + d.Vs + ' liter', padL, y);
      T.stepEnd();
      y += 2.6 * F;
      k1svar(T, 'Svar: ' + d.Vs + ' liter', padL, y);
    }
    return { acts: acts, contentW: 620, lastBase: y + 0.9 * F, padL: padL };
  });

  /* -------- scen: ett fält i hektar (ma1a-2.2 ex 3). Ingen variant. */
  window.HANDSKRIFT.registrera('ma1a-hektar', function (cfg, F) {
    var T = V.mathTools(F), acts = T.acts, padL = T.padL, y, xx;
    var tanke = V.mkTanke(T);
    tanke(20, [
      [['Arean är längden gånger bredden.']]
    ], 0);
    y = 180;
    k1rubrik(T, 'Arean', padL, y, F);
    T.str('250 m·180 m=45 000 m^2', padL, y);
    T.stepEnd();
    tanke(y, [
      [['En hektar är 10 000 kvadratmeter,']],
      [['så jag delar med 10 000.']]
    ]);
    y += 4.2 * F;
    k1rubrik(T, 'I hektar', padL, y - 0.8 * F, F);
    xx = T.fracH('45 000', '10 000', padL, y);
    T.str(' ha=4,5 ha', xx, y);
    T.stepEnd();
    y += 3.0 * F;
    k1svar(T, 'Svar: 4,5 ha', padL, y);
    return { acts: acts, contentW: 620, lastBase: y + 0.9 * F, padL: padL };
  });

  /* -------- scen: km/h och m/s (ma1a-2.3 ex 1). Ingen variant. */
  window.HANDSKRIFT.registrera('ma1a-hastighet', function (cfg, F) {
    var T = V.mathTools(F), acts = T.acts, padL = T.padL, y, xx;
    var tanke = V.mkTanke(T);
    tanke(20, [
      [['Från km/h till m/s delar']],
      [['jag med 3,6.']]
    ], 0);
    y = 170;
    T.str('a)', padL, y);
    y += 3.0 * F;
    xx = T.fracH('90', '3,6', padL, y);
    T.str(' m/s=25 m/s', xx, y);
    T.stepEnd();
    y += 3.0 * F;
    k1svar(T, 'Svar: 25 m/s', padL, y);

    tanke(y, [
      [['Från m/s till km/h multiplicerar']],
      [['jag med 3,6.']]
    ]);
    y += 3.6 * F;
    T.str('b)', padL, y);
    y += 2.4 * F;
    T.str('15·3,6 km/h=54 km/h', padL, y);
    T.stepEnd();
    y += 2.4 * F;
    k1svar(T, 'Svar: 54 km/h', padL, y);
    return { acts: acts, contentW: 620, lastBase: y + 0.9 * F, padL: padL };
  });

  /* -------- scen: jämförpris för två förpackningar (ma1a-2.3 ex 2). */
  window.HANDSKRIFT.registrera('ma1a-jamforpris', function (cfg, F) {
    var d = variant(JAMFOR, cfg);
    var T = V.mathTools(F), acts = T.acts, padL = T.padL, y, xx;
    var tanke = V.mkTanke(T);
    var NAMN = { kg: 'kilogram', l: 'liter', m: 'meter' };
    tanke(20, [
      [['Jämförpriset är priset delat']],
      [['med mängden i ' + NAMN[d.bu] + '.']]
    ], 0);
    y = 180;
    function rad(n, om, m, p, eq, j) {
      k1rubrik(T, 'Förpackningen med ' + n, padL, y, F);
      if (om) {
        T.str(n + '=' + m + ' ' + d.bu, padL, y);
        T.stepEnd();
        y += 3.2 * F;
      } else y += 0.6 * F;
      xx = T.fracH(p + ' kr', m + ' ' + d.bu, padL, y);
      T.str(eq + j + ' kr/' + d.bu, xx, y);
      T.stepEnd();
    }
    rad(d.na, d.oma, d.ma, d.pa, d.eqa, d.ja);
    y += 4.2 * F;
    rad(d.nb, d.omb, d.mb, d.pb, d.eqb, d.jb);

    tanke(y, [
      [['Lägst jämförpris är billigast.']]
    ], 1.05);
    y += 3.2 * F;
    xx = T.str('Svar: Förpackningen med ' + (d.svar === 'a' ? d.na : d.nb) + ',', padL, y);
    T.underline(xx, y);
    y += 2.0 * F;
    xx = T.str((d.svar === 'a' ? d.ja : d.jb) + ' kr/' + d.bu, padL, y);
    T.underline(xx, y);
    T.stepEnd();
    return { acts: acts, contentW: 620, lastBase: y + 0.9 * F, padL: padL };
  });

  /* -------- scen: restid i timmar och minuter (ma1a-2.3 ex 3). */
  window.HANDSKRIFT.registrera('ma1a-restid', function (cfg, F) {
    var d = variant(RESTID, cfg);
    var T = V.mathTools(F), acts = T.acts, padL = T.padL, y, xx;
    var tanke = V.mkTanke(T);
    tanke(20, [
      [['Tiden är sträckan delat']],
      [['med hastigheten.']]
    ], 0);
    y = 180;
    k1rubrik(T, 'Tiden', padL, y - 0.8 * F, F);
    xx = T.str('t=', padL, y);
    xx = T.fracH(d.s + ' km', d.v + ' km/h', xx, y);
    T.str('=' + d.ts + ' h', xx, y);
    T.stepEnd();
    if (d.h === 0) {
      tanke(y + 1.4 * F, [
        [['Mindre än en timme. Jag gör']],
        [['om till minuter.']]
      ]);
      y += 5.2 * F;
      k1rubrik(T, 'I minuter', padL, y, F);
      T.str(d.ts + '·60 min=' + d.mins + ' min', padL, y);
      T.stepEnd();
      y += 2.6 * F;
      k1svar(T, 'Svar: ' + d.mins + ' minuter', padL, y);
    } else {
      tanke(y + 1.4 * F, [
        [[d.h + (d.h === 1 ? ' hel timme' : ' hela timmar') + ' och ' + d.ds + ' h.']],
        [['Decimaldelen gånger 60 ger']],
        [['minuterna.']]
      ]);
      y += 5.2 * F;
      k1rubrik(T, 'Decimaldelen i minuter', padL, y, F);
      T.str(d.ds + '·60 min=' + d.mins + ' min', padL, y);
      T.stepEnd();
      y += 2.6 * F;
      k1svar(T, 'Svar: ' + d.h + ' h ' + d.mins + ' min', padL, y);
    }
    return { acts: acts, contentW: 620, lastBase: y + 0.9 * F, padL: padL };
  });

  /* -------- scen: bensinförbrukning och kostnad (ma1a-2.3 ex 4). Ingen variant. */
  window.HANDSKRIFT.registrera('ma1a-forbrukning', function (cfg, F) {
    var T = V.mathTools(F), acts = T.acts, padL = T.padL, y;
    var tanke = V.mkTanke(T);
    tanke(20, [
      [['Förbrukningen är per mil.']],
      [['En mil är 10 km.']]
    ], 0);
    y = 180;
    T.str('a)', padL, y);
    y += 3.2 * F;
    k1rubrik(T, 'Sträckan i mil', padL, y, F);
    T.str('240 km=24 mil', padL, y);
    T.stepEnd();
    y += 3.4 * F;
    k1rubrik(T, 'Bensinen som går åt', padL, y, F);
    T.str('24·0,58 liter=13,92 liter', padL, y);
    T.stepEnd();
    y += 2.6 * F;
    k1svar(T, 'Svar: 13,92 liter', padL, y);

    tanke(y, [
      [['Priset per liter gånger']],
      [['antalet liter.']]
    ]);
    y += 3.6 * F;
    T.str('b)', padL, y);
    y += 3.2 * F;
    k1rubrik(T, 'Kostnaden', padL, y, F);
    T.str('13,92·17,90 kr≈249,17 kr', padL, y);
    T.stepEnd();
    y += 2.6 * F;
    k1svar(T, 'Svar: Cirka 249 kr', padL, y);
    return { acts: acts, contentW: 620, lastBase: y + 0.9 * F, padL: padL };
  });

  /* ===== slut etapp 7a ===== */
  /* ===== ma1a-2.4 till 2.6 (etapp 7b) ===== */
  /* Tabellen för ma1a-2.4 är genererad tillsammans med textlösningarna (samma tal). */
  var TOLERANS = {
    standard: { n: '92', t: '4', m: '97', u: '°C', los: '88', his: '96', lage: 'over', svar: 'Nej, för högt' },
    barn: { n: '30', t: '2', m: '29,5', u: '°C', los: '28', his: '32', lage: 'inom', svar: 'Ja, inom toleransen' },
    bygg: { n: '1 190', t: '5', m: '1 193', u: 'mm', los: '1 185', his: '1 195', lage: 'inom', svar: 'Ja, inom toleransen' },
    el: { n: '230', t: '23', m: '238', u: 'V', los: '207', his: '253', lage: 'inom', svar: 'Ja, inom toleransen' },
    fordon: { n: '2,5', t: '0,1', m: '2,3', u: 'bar', los: '2,4', his: '2,6', lage: 'under', svar: 'Nej, för lågt' },
    frisor: { n: '185', t: '5', m: '192', u: '°C', los: '180', his: '190', lage: 'over', svar: 'Nej, för högt' },
    handel: { n: '4', t: '2', m: '6,5', u: '°C', los: '2', his: '6', lage: 'over', svar: 'Nej, för högt' },
    hotell: { n: '28', t: '1', m: '27,5', u: '°C', los: '27', his: '29', lage: 'inom', svar: 'Ja, inom toleransen' },
    industri: { n: '25,00', t: '0,05', m: '24,93', u: 'mm', los: '24,95', his: '25,05', lage: 'under', svar: 'Nej, för lågt' },
    natur: { n: '37,5', t: '0,3', m: '37,7', u: '°C', los: '37,2', his: '37,8', lage: 'inom', svar: 'Ja, inom toleransen' },
    restaurang: { n: '500', t: '15', m: '482', u: 'g', los: '485', his: '515', lage: 'under', svar: 'Nej, för lågt' },
    vvs: { n: '1 250', t: '2', m: '1 247', u: 'mm', los: '1 248', his: '1 252', lage: 'under', svar: 'Nej, för lågt' },
    vard: { n: '5', t: '3', m: '8,5', u: '°C', los: '2', his: '8', lage: 'over', svar: 'Nej, för högt' }
  };

  /* Tabellen för ma1a-2.5 är genererad tillsammans med textlösningarna (samma tal). */
  var TUMREGEL = {
    standard: { ns: '14', as: '100', ae: 'g', fps: '500', bs: '1 400', ks: '2,8', ex: 0, eq: '=', antal: 3, fn: 'paket', fs: 'paket', per: 'person' },
    barn: { ns: '22', as: '0,3', ae: 'liter', fps: '1,5', bs: '6,6', ks: '4,4', ex: 0, eq: '=', antal: 5, fn: 'flaskor', fs: 'flaska', per: 'barn' },
    bygg: { ns: '7,5', as: '4', ae: 'kg', fps: '20', bs: '30', ks: '1,5', ex: 0, eq: '=', antal: 2, fn: 'säckar', fs: 'säck', per: 'kvadratmeter' },
    el: { ns: '48', as: '10', ae: 'W', fps: '36', bs: '480', ks: '13,33', ex: 0, eq: '≈', antal: 14, fn: 'armaturer', fs: 'armatur', per: 'kvadratmeter' },
    fordon: { ns: '6', as: '4,8', ae: 'liter', fps: '5', bs: '28,8', ks: '5,76', ex: 0, eq: '=', antal: 6, fn: 'dunkar', fs: 'dunk', per: 'bil' },
    frisor: { ns: '7', as: '60', ae: 'g', fps: '100', bs: '420', ks: '4,2', ex: 0, eq: '=', antal: 5, fn: 'tuber', fs: 'tub', per: 'färgning' },
    handel: { ns: '40', as: '0,6', ae: 'm', fps: '10', bs: '24', ks: '2,4', ex: 0, eq: '=', antal: 3, fn: 'rullar', fs: 'rulle', per: 'paket' },
    hotell: { ns: '86', as: '1,5', ae: 'ägg', fps: '30', bs: '129', ks: '4,3', ex: 0, eq: '=', antal: 5, fn: 'kartonger', fs: 'kartong', per: 'gäst' },
    industri: { ns: '23', as: '8', ae: 'bultar', fps: '50', bs: '184', ks: '3,68', ex: 0, eq: '=', antal: 4, fn: 'lådor', fs: 'låda', per: 'fläns' },
    natur: { ns: '16,5', as: '2', ae: 'kg', fps: '15', bs: '33', ks: '2,2', ex: 0, eq: '=', antal: 3, fn: 'balar', fs: 'bal', per: '100 kg kroppsvikt' },
    restaurang: { ns: '46', as: '0,15', ae: 'kg', fps: '2', bs: '6,9', ks: '3,45', ex: 0, eq: '=', antal: 4, fn: 'förpackningar', fs: 'förpackning', per: 'portion' },
    vvs: { ns: '34', as: '2', ae: 'clips', fps: '25', bs: '68', ks: '2,72', ex: 0, eq: '=', antal: 3, fn: 'påsar', fs: 'påse', per: 'meter' },
    vard: { ns: '72', as: '30', ae: 'ml', fps: '200', bs: '2 160', ks: '10,8', ex: 0, eq: '=', antal: 11, fn: 'glas', fs: 'glas', per: 'kilogram' }
  };

  /* -------- scen: mellan vilka värden ligger ett avrundat mått (ma1a-2.4 ex 1). Ingen variant. */
  window.HANDSKRIFT.registrera('ma1a-avrundat', function (cfg, F) {
    var T = V.mathTools(F), acts = T.acts, padL = T.padL, y;
    var tanke = V.mkTanke(T);
    tanke(20, [
      [['2,4 har en decimal. En halv']],
      [['tiondel är 0,05 åt varje håll.']]
    ], 0);
    y = 170;
    T.str('a)', padL, y);
    y += 3.6 * F;
    k1rubrik(T, 'Minst', padL, y, F);
    T.str('2,4-0,05=2,35', padL, y);
    T.stepEnd();
    y += 3.4 * F;
    k1rubrik(T, 'Högst', padL, y, F);
    T.str('2,4+0,05=2,45', padL, y);
    T.stepEnd();
    y += 2.6 * F;
    k1svar(T, 'Svar: Mellan 2,35 m och 2,45 m', padL, y);

    tanke(y, [
      [['1,25 har två decimaler. En halv']],
      [['hundradel är 0,005.']]
    ]);
    y += 3.6 * F;
    T.str('b)', padL, y);
    y += 3.6 * F;
    k1rubrik(T, 'Minst', padL, y, F);
    T.str('1,25-0,005=1,245', padL, y);
    T.stepEnd();
    y += 3.4 * F;
    k1rubrik(T, 'Högst', padL, y, F);
    T.str('1,25+0,005=1,255', padL, y);
    T.stepEnd();
    y += 2.6 * F;
    k1svar(T, 'Svar: Mellan 1,245 kg och 1,255 kg', padL, y);
    return { acts: acts, contentW: 620, lastBase: y + 0.9 * F, padL: padL };
  });

  /* -------- scen: inom toleransen? (ma1a-2.4 ex 2). Lägsta och högsta
   * tillåtna värde räknas ut, sedan jämförs mätvärdet med gränserna. */
  window.HANDSKRIFT.registrera('ma1a-tolerans', function (cfg, F) {
    var d = variant(TOLERANS, cfg);
    var T = V.mathTools(F), acts = T.acts, padL = T.padL, y;
    var tanke = V.mkTanke(T);
    tanke(20, [
      [['Lägsta värdet är ' + d.n + ' minus ' + d.t + ',']],
      [['och högsta är ' + d.n + ' plus ' + d.t + '.']]
    ], 0);
    y = 180;
    k1rubrik(T, 'Lägsta tillåtna värde', padL, y, F);
    T.str(d.n + '-' + d.t + '=' + d.los + ' ' + d.u, padL, y);
    T.stepEnd();
    y += 3.6 * F;
    k1rubrik(T, 'Högsta tillåtna värde', padL, y, F);
    T.str(d.n + '+' + d.t + '=' + d.his + ' ' + d.u, padL, y);
    T.stepEnd();
    var ord = {
      inom: [[['' + d.m + ' ligger mellan']], [['gränserna.']]],
      under: [[['' + d.m + ' är mindre än det']], [['lägsta tillåtna värdet.']]],
      over: [[['' + d.m + ' är större än det']], [['högsta tillåtna värdet.']]]
    }[d.lage];
    tanke(y, ord);
    y += 4.4 * F;
    k1rubrik(T, 'Jämför mätvärdet', padL, y, F);
    T.str(d.lage === 'inom' ? d.los + '≤' + d.m + '≤' + d.his : (d.lage === 'under' ? d.m + '<' + d.los : d.m + '>' + d.his), padL, y);
    T.stepEnd();
    y += 2.6 * F;
    k1svar(T, 'Svar: ' + d.svar, padL, y);
    return { acts: acts, contentW: 620, lastBase: y + 0.9 * F, padL: padL };
  });

  /* -------- scen: två mått med osäkerhet läggs ihop (ma1a-2.4 ex 3). Ingen variant. */
  window.HANDSKRIFT.registrera('ma1a-matsumma', function (cfg, F) {
    var T = V.mathTools(F), acts = T.acts, padL = T.padL, y;
    var tanke = V.mkTanke(T);
    tanke(20, [
      [['Först lägger jag ihop längderna.']]
    ], 0);
    y = 170;
    k1rubrik(T, 'Längden', padL, y, F);
    T.str('1 243+876=2 119 mm', padL, y);
    T.stepEnd();
    tanke(y, [
      [['Båda måtten kan vara fel åt']],
      [['samma håll, så osäkerheterna']],
      [['läggs också ihop.']]
    ]);
    y += 4.4 * F;
    k1rubrik(T, 'Osäkerheten', padL, y, F);
    T.str('1+1=2 mm', padL, y);
    T.stepEnd();
    y += 3.6 * F;
    k1rubrik(T, 'Minst', padL, y, F);
    T.str('2 119-2=2 117 mm', padL, y);
    T.stepEnd();
    y += 3.4 * F;
    k1rubrik(T, 'Högst', padL, y, F);
    T.str('2 119+2=2 121 mm', padL, y);
    T.stepEnd();
    y += 2.6 * F;
    k1svar(T, 'Svar: Mellan 2 117 mm och 2 121 mm', padL, y);
    return { acts: acts, contentW: 620, lastBase: y + 0.9 * F, padL: padL };
  });

  /* -------- scen: tumregel, behov och antal förpackningar (ma1a-2.5 ex 1). */
  window.HANDSKRIFT.registrera('ma1a-tumregel', function (cfg, F) {
    var d = variant(TUMREGEL, cfg);
    var T = V.mathTools(F), acts = T.acts, padL = T.padL, y, xx;
    var tanke = V.mkTanke(T);
    tanke(20, [
      [['Behovet är antalet gånger']],
      [['åtgången per ' + d.per + '.']]
    ], 0);
    y = 180;
    k1rubrik(T, 'Hela behovet', padL, y, F);
    T.str(d.ns + '·' + d.as + ' ' + d.ae + '=' + d.bs + ' ' + d.ae, padL, y);
    T.stepEnd();
    tanke(y, [
      [['Jag delar behovet med ' + d.fps + ' ' + d.ae + '.']]
    ]);
    y += 4.4 * F;
    k1rubrik(T, 'Antal ' + d.fn, padL, y - 0.8 * F, F);
    xx = T.fracH(d.bs, d.fps, padL, y);
    T.str(d.eq + d.ks, xx, y);
    T.stepEnd();
    if (!d.ex) {
      tanke(y + 0.6 * F, [
        [[d.ks + ' ' + d.fn + ' räcker inte.']],
        [['Jag avrundar uppåt.']]
      ]);
    }
    y += 3.6 * F;
    k1svar(T, 'Svar: ' + d.antal + ' ' + (d.antal === 1 ? d.fs : d.fn), padL, y);
    return { acts: acts, contentW: 620, lastBase: y + 0.9 * F, padL: padL };
  });

  /* -------- scen: läsa av en frakttabell (ma1a-2.5 ex 2). Ingen variant. */
  window.HANDSKRIFT.registrera('ma1a-frakttabell', function (cfg, F) {
    var T = V.mathTools(F), acts = T.acts, padL = T.padL, y;
    var tanke = V.mkTanke(T);
    tanke(20, [
      [['Jag letar upp raden för']],
      [['varje paket i tabellen.']]
    ], 0);
    y = 170;
    T.str('0,8 kg: 79 kr', padL, y);
    T.stepEnd();
    tanke(y, [
      [['3,0 kg är precis 3 kg, och det']],
      [['är högst 3 kg.']]
    ]);
    y += 3.6 * F;
    T.str('3,0 kg: 109 kr', padL, y);
    T.stepEnd();
    y += 2.6 * F;
    T.str('4,1 kg: 139 kr', padL, y);
    T.stepEnd();
    y += 3.6 * F;
    k1rubrik(T, 'Sammanlagt', padL, y, F);
    T.str('79+109+139=327 kr', padL, y);
    T.stepEnd();
    y += 2.6 * F;
    k1svar(T, 'Svar: 327 kr', padL, y);
    return { acts: acts, contentW: 620, lastBase: y + 0.9 * F, padL: padL };
  });

  /* -------- scen: stegen och tumregeln 1:4 (ma1a-2.5 ex 3). Ingen variant. */
  window.HANDSKRIFT.registrera('ma1a-stege', function (cfg, F) {
    var T = V.mathTools(F), acts = T.acts, padL = T.padL, y, xx;
    var tanke = V.mkTanke(T);
    tanke(20, [
      [['En fjärdedel av höjden:']],
      [['jag delar med 4.']]
    ], 0);
    y = 170;
    T.str('a)', padL, y);
    y += 3.0 * F;
    xx = T.fracH('6,0', '4', padL, y);
    T.str(' m=1,5 m', xx, y);
    T.stepEnd();
    y += 3.0 * F;
    k1svar(T, 'Svar: 1,5 m', padL, y);

    tanke(y, [
      [['Foten står längre ut än den ska.']],
      [['Då lutar stegen för mycket.']]
    ]);
    y += 3.6 * F;
    T.str('b)', padL, y);
    y += 2.4 * F;
    T.str('2,0 m>1,5 m', padL, y);
    T.stepEnd();
    y += 2.6 * F;
    k1svar(T, 'Svar: För flackt', padL, y);
    return { acts: acts, contentW: 620, lastBase: y + 0.9 * F, padL: padL };
  });

  /* -------- scen: tum och centimeter (ma1a-2.6 ex 1). Ingen variant. */
  window.HANDSKRIFT.registrera('ma1a-tum', function (cfg, F) {
    var T = V.mathTools(F), acts = T.acts, padL = T.padL, y, xx;
    var tanke = V.mkTanke(T);
    tanke(20, [
      [['Varje tum är 2,54 cm, så jag']],
      [['multiplicerar med 2,54.']]
    ], 0);
    y = 170;
    T.str('a)', padL, y);
    y += 2.4 * F;
    T.str('55·2,54 cm=139,7 cm', padL, y);
    T.stepEnd();
    y += 2.6 * F;
    k1svar(T, 'Svar: 139,7 cm', padL, y);

    tanke(y, [
      [['Hur många gånger 2,54 cm']],
      [['ryms i 60,96 cm? Jag delar.']]
    ]);
    y += 3.6 * F;
    T.str('b)', padL, y);
    y += 3.0 * F;
    xx = T.fracH('60,96', '2,54', padL, y);
    T.str('=24', xx, y);
    T.stepEnd();
    y += 3.0 * F;
    k1svar(T, 'Svar: 24 tum', padL, y);
    return { acts: acts, contentW: 620, lastBase: y + 0.9 * F, padL: padL };
  });

  /* -------- scen: rummet i alnar (ma1a-2.6 ex 2). Ingen variant. */
  window.HANDSKRIFT.registrera('ma1a-aln', function (cfg, F) {
    var T = V.mathTools(F), acts = T.acts, padL = T.padL, y;
    var tanke = V.mkTanke(T);
    tanke(20, [
      [['Först gör jag om alnarna']],
      [['till meter.']]
    ], 0);
    y = 170;
    k1rubrik(T, 'Längden', padL, y, F);
    T.str('8·0,594 m=4,752 m', padL, y);
    T.stepEnd();
    y += 3.4 * F;
    k1rubrik(T, 'Bredden', padL, y, F);
    T.str('6·0,594 m=3,564 m', padL, y);
    T.stepEnd();
    tanke(y, [
      [['Arean är längden gånger']],
      [['bredden.']]
    ]);
    y += 4.4 * F;
    k1rubrik(T, 'Arean', padL, y, F);
    T.str('4,752·3,564 m^2≈16,9 m^2', padL, y);
    T.stepEnd();
    y += 2.6 * F;
    k1svar(T, 'Svar: Cirka 16,9 m^2', padL, y);
    return { acts: acts, contentW: 620, lastBase: y + 0.9 * F, padL: padL };
  });

  /* -------- scen: romerska siffror (ma1a-2.6 ex 3). Ingen variant. */
  window.HANDSKRIFT.registrera('ma1a-romerska', function (cfg, F) {
    var T = V.mathTools(F), acts = T.acts, padL = T.padL, y;
    var tanke = V.mkTanke(T);
    tanke(20, [
      [['X står före L, så XL är']],
      [['50 minus 10.']]
    ], 0);
    y = 170;
    T.str('a)', padL, y);
    y += 2.4 * F;
    T.str('XL=50-10=40', padL, y);
    T.stepEnd();
    y += 2.6 * F;
    T.str('XLVII=40+7=47', padL, y);
    T.stepEnd();
    y += 2.6 * F;
    k1svar(T, 'Svar: 47', padL, y);

    tanke(y, [
      [['Jag delar upp talet: M, DCCC,']],
      [['LXXX och IX.']]
    ]);
    y += 3.6 * F;
    T.str('b)', padL, y);
    y += 2.4 * F;
    T.str('M=1 000   DCCC=800', padL, y);
    T.stepEnd();
    y += 2.6 * F;
    T.str('LXXX=80   IX=10-1=9', padL, y);
    T.stepEnd();
    y += 3.4 * F;
    k1rubrik(T, 'Sammanlagt', padL, y, F);
    T.str('1 000+800+80+9=1 889', padL, y);
    T.stepEnd();
    y += 2.6 * F;
    k1svar(T, 'Svar: 1 889', padL, y);
    return { acts: acts, contentW: 620, lastBase: y + 0.9 * F, padL: padL };
  });

  /* ===== slut etapp 7b ===== */
  /* ===== ma1a-3.1 till 3.4 (etapp 8) ===== */
  /* Tabellen för ma1a-3.1 är genererad tillsammans med textlösningarna (samma tal). */
  var FORMEL = {
    standard: { fs: 'K=49+13·s', Y: 'K', X: 's', as: '49', bs: '13', xs: '12', ps: '156', ys: '205', ue: 'kr' },
    barn: { fs: 'K=1 200+18·s', Y: 'K', X: 's', as: '1 200', bs: '18', xs: '85', ps: '1 530', ys: '2 730', ue: 'kr' },
    bygg: { fs: 'K=650+450·t', Y: 'K', X: 't', as: '650', bs: '450', xs: '6', ps: '2 700', ys: '3 350', ue: 'kr' },
    el: { fs: 'K=495+640·t', Y: 'K', X: 't', as: '495', bs: '640', xs: '3,5', ps: '2 240', ys: '2 735', ue: 'kr' },
    fordon: { fs: 'K=250+1 050·t', Y: 'K', X: 't', as: '250', bs: '1 050', xs: '2,5', ps: '2 625', ys: '2 875', ue: 'kr' },
    frisor: { fs: 'K=795+2·m', Y: 'K', X: 'm', as: '795', bs: '2', xs: '60', ps: '120', ys: '915', ue: 'kr' },
    handel: { fs: 'L=18 000+0,05·F', Y: 'L', X: 'F', as: '18 000', bs: '0,05', xs: '120 000', ps: '6 000', ys: '24 000', ue: 'kr' },
    hotell: { fs: 'K=2 500+395·n', Y: 'K', X: 'n', as: '2 500', bs: '395', xs: '24', ps: '9 480', ys: '11 980', ue: 'kr' },
    industri: { fs: 'T=45+0,8·n', Y: 'T', X: 'n', as: '45', bs: '0,8', xs: '150', ps: '120', ys: '165', ue: 'minuter' },
    natur: { fs: 'K=800+950·t', Y: 'K', X: 't', as: '800', bs: '950', xs: '4', ps: '3 800', ys: '4 600', ue: 'kr' },
    restaurang: { fs: 'K=1 500+185·n', Y: 'K', X: 'n', as: '1 500', bs: '185', xs: '40', ps: '7 400', ys: '8 900', ue: 'kr' },
    vvs: { fs: 'K=595+720·t', Y: 'K', X: 't', as: '595', bs: '720', xs: '3', ps: '2 160', ys: '2 755', ue: 'kr' },
    vard: { fs: 'V=1 500+20·x', Y: 'V', X: 'x', as: '1 500', bs: '20', xs: '15', ps: '300', ys: '1 800', ue: 'ml' }
  };

  /* -------- scen: sätta in i en formel Y = a + b · X (ma1a-3.1 ex 1).
   * Insättningen, sedan multiplikationen och sist additionen, en rad var. */
  window.HANDSKRIFT.registrera('ma1a-formel', function (cfg, F) {
    var d = variant(FORMEL, cfg);
    var T = V.mathTools(F), acts = T.acts, padL = T.padL, y;
    var tanke = V.mkTanke(T);
    tanke(20, [
      [['Jag byter ut ' + d.X + ' mot ' + d.xs + '.']],
      [['Tecknet · skrivs ut.']]
    ], 0);
    y = 180;
    k1rubrik(T, 'Sätter in ' + d.X + '=' + d.xs + ' i formeln', padL, y, F);
    T.str(d.Y + '=' + d.as + '+' + d.bs + '·' + d.xs, padL, y);
    T.stepEnd();
    tanke(y, [
      [['Multiplikationen räknas']],
      [['före additionen.']]
    ]);
    y += 2.6 * F;
    T.str('=' + d.as + '+' + d.ps, padL, y);
    T.stepEnd();
    y += 2.4 * F;
    T.str('=' + d.ys, padL, y);
    T.stepEnd();
    y += 2.6 * F;
    k1svar(T, 'Svar: ' + d.ys + ' ' + d.ue, padL, y);
    return { acts: acts, contentW: 620, lastBase: y + 0.9 * F, padL: padL };
  });

  /* -------- scen: Celsius till Fahrenheit (ma1a-3.1 ex 2). Ingen variant. */
  window.HANDSKRIFT.registrera('ma1a-fahrenheit', function (cfg, F) {
    var T = V.mathTools(F), acts = T.acts, padL = T.padL, y;
    var tanke = V.mkTanke(T);
    tanke(20, [
      [['Jag sätter in C=25.']],
      [['Multiplikationen först.']]
    ], 0);
    y = 170;
    T.str('a)', padL, y);
    y += 2.6 * F;
    T.str('F=1,8·25+32', padL, y);
    T.stepEnd();
    y += 2.4 * F;
    T.str('=45+32', padL, y);
    T.stepEnd();
    y += 2.4 * F;
    T.str('=77', padL, y);
    T.stepEnd();
    y += 2.6 * F;
    k1svar(T, 'Svar: 77 °F', padL, y);

    tanke(y, [
      [['Ett negativt tal sätts in']],
      [['inom parentes.']]
    ]);
    y += 3.6 * F;
    T.str('b)', padL, y);
    y += 2.6 * F;
    T.str('F=1,8·(-10)+32', padL, y);
    T.stepEnd();
    tanke(y, [
      [['Positivt gånger negativt']],
      [['blir negativt.']]
    ]);
    y += 2.4 * F;
    T.str('=-18+32', padL, y);
    T.stepEnd();
    y += 2.4 * F;
    T.str('=14', padL, y);
    T.stepEnd();
    y += 2.6 * F;
    k1svar(T, 'Svar: 14 °F', padL, y);
    return { acts: acts, contentW: 620, lastBase: y + 0.9 * F, padL: padL };
  });

  /* -------- scen: hyrbilen, två variabler (ma1a-3.1 ex 3). Ingen variant. */
  window.HANDSKRIFT.registrera('ma1a-hyrbil', function (cfg, F) {
    var T = V.mathTools(F), acts = T.acts, padL = T.padL, y;
    var tanke = V.mkTanke(T);
    tanke(20, [
      [['Jag sätter in d=3 och']],
      [['s=240 på en gång.']]
    ], 0);
    y = 170;
    k1rubrik(T, 'Sätter in båda värdena', padL, y, F);
    T.str('K=450·3+2,5·240', padL, y);
    T.stepEnd();
    tanke(y, [
      [['Båda multiplikationerna']],
      [['räknas före additionen.']]
    ]);
    y += 2.6 * F;
    T.str('=1 350+600', padL, y);
    T.stepEnd();
    y += 2.4 * F;
    T.str('=1 950', padL, y);
    T.stepEnd();
    y += 2.6 * F;
    k1svar(T, 'Svar: 1 950 kr', padL, y);
    return { acts: acts, contentW: 620, lastBase: y + 0.9 * F, padL: padL };
  });

  /* -------- scen: teckna ett uttryck och sätta in (ma1a-3.2 ex 1). Ingen variant. */
  window.HANDSKRIFT.registrera('ma1a-teckna', function (cfg, F) {
    var T = V.mathTools(F), acts = T.acts, padL = T.padL, y;
    var tanke = V.mkTanke(T);
    tanke(20, [
      [['Tre biljetter kostar 3·x.']],
      [['Popcornen kostar 45 kr till.']]
    ], 0);
    y = 170;
    T.str('a)', padL, y);
    y += 3.4 * F;
    k1rubrik(T, 'Tre biljetter och popcorn', padL, y, F);
    T.str('3·x+45=3x+45', padL, y);
    T.stepEnd();
    y += 2.6 * F;
    k1svar(T, 'Svar: 3x+45', padL, y);

    tanke(y, [
      [['Jag sätter in x=120.']],
      [['Multiplikationen först.']]
    ]);
    y += 3.6 * F;
    T.str('b)', padL, y);
    y += 3.4 * F;
    k1rubrik(T, 'Sätter in x=120', padL, y, F);
    T.str('3·120+45', padL, y);
    T.stepEnd();
    y += 2.4 * F;
    T.str('=360+45', padL, y);
    T.stepEnd();
    y += 2.4 * F;
    T.str('=405', padL, y);
    T.stepEnd();
    y += 2.6 * F;
    k1svar(T, 'Svar: 405 kr', padL, y);
    return { acts: acts, contentW: 620, lastBase: y + 0.9 * F, padL: padL };
  });

  /* Skriver en rad term för term och sparar varje terms x-intervall. */
  function k3termer(T, termer, x, y) {
    var pos = [];
    termer.forEach(function (t) { var x0 = x; x = T.str(t, x, y); pos.push([x0, x, y]); });
    return { pos: pos, x: x };
  }

  /* -------- scen: förenkla genom att samla termer (ma1a-3.2 ex 2). Ingen variant.
   * Likadana termer ringas in innan den hopslagna termen skrivs (mkSamla). */
  window.HANDSKRIFT.registrera('ma1a-forenkla', function (cfg, F) {
    var T = V.mathTools(F), acts = T.acts, padL = T.padL, y, xx;
    var tanke = V.mkTanke(T), samla = V.mkSamla(T);
    y = 92;
    xx = T.str('a) ', padL, y);
    var A = k3termer(T, ['4x', '+7', '+2x', '-3'], xx, y);
    T.stepEnd();
    tanke(y, [
      [['x-termerna slås ihop för sig']],
      [['och talen för sig.']]
    ]);
    y += 2.6 * F;
    xx = T.str('=', padL, y);
    samla(xx, y, [
      { ringar: [A.pos[0], A.pos[2]], skriv: '6x' },
      { ringar: [A.pos[1], A.pos[3]], skriv: '+4' }
    ]);
    T.stepEnd();
    y += 2.6 * F;
    k1svar(T, 'Svar: 6x+4', padL, y);

    tanke(y, [
      [['Ensamt a betyder 1a. Tecknet']],
      [['framför en term hör till den.']]
    ]);
    y += 3.6 * F;
    xx = T.str('b) ', padL, y);
    var B = k3termer(T, ['5a', '-2b', '+a', '+6b'], xx, y);
    T.stepEnd();
    y += 2.6 * F;
    xx = T.str('=', padL, y);
    samla(xx, y, [
      { ringar: [B.pos[0], B.pos[2]], skriv: '6a' },
      { ringar: [B.pos[1], B.pos[3]], skriv: '+4b' }
    ]);
    T.stepEnd();
    y += 2.6 * F;
    k1svar(T, 'Svar: 6a+4b', padL, y);
    return { acts: acts, contentW: 620, lastBase: y + 0.9 * F, padL: padL };
  });

  /* -------- scen: omkretsen av rektangeln som uttryck (ma1a-3.2 ex 3). Ingen variant. */
  window.HANDSKRIFT.registrera('ma1a-omkretsuttryck', function (cfg, F) {
    var T = V.mathTools(F), acts = T.acts, padL = T.padL, y, xx;
    var tanke = V.mkTanke(T), samla = V.mkSamla(T);
    tanke(20, [
      [['Längden är x+3. Omkretsen är']],
      [['två bredder och två längder.']]
    ], 0);
    y = 170;
    T.str('a)', padL, y);
    y += 3.4 * F;
    k1rubrik(T, 'Lägger ihop alla fyra sidorna', padL, y, F);
    var A = k3termer(T, ['x', '+x', '+3', '+x', '+x', '+3'], padL, y);
    T.stepEnd();
    y += 2.6 * F;
    xx = T.str('=', padL, y);
    samla(xx, y, [
      { ringar: [A.pos[0], A.pos[1], A.pos[3], A.pos[4]], skriv: '4x' },
      { ringar: [A.pos[2], A.pos[5]], skriv: '+6' }
    ]);
    T.stepEnd();
    y += 2.6 * F;
    k1svar(T, 'Svar: 4x+6', padL, y);

    tanke(y, [
      [['Jag sätter in x=5 i det']],
      [['förenklade uttrycket.']]
    ]);
    y += 3.6 * F;
    T.str('b)', padL, y);
    y += 3.4 * F;
    k1rubrik(T, 'Sätter in x=5', padL, y, F);
    T.str('4·5+6', padL, y);
    T.stepEnd();
    y += 2.4 * F;
    T.str('=20+6', padL, y);
    T.stepEnd();
    y += 2.4 * F;
    T.str('=26', padL, y);
    T.stepEnd();
    y += 2.6 * F;
    k1svar(T, 'Svar: 26 cm', padL, y);
    return { acts: acts, contentW: 620, lastBase: y + 0.9 * F, padL: padL };
  });

  /* Skriver faktor(term1 op term2) och sparar x-intervallen. */
  function k3parentes(T, faktor, t1, op, t2, x, y) {
    var f0 = x; x = T.str(faktor, x, y); var f1 = x;
    x = T.str('(', x, y);
    var a0 = x; x = T.str(t1, x, y); var a1 = x;
    x = T.str(op, x, y);
    var b0 = x; x = T.str(t2, x, y); var b1 = x;
    x = T.str(')', x, y);
    return { f: [f0, f1], a: [a0, a1], b: [b0, b1], x: x };
  }

  /* -------- scen: multiplicera in (ma1a-3.3 ex 1). Ingen variant.
   * Båge från faktorn till varje term, produkten skrivs direkt efter bågen. */
  window.HANDSKRIFT.registrera('ma1a-multin', function (cfg, F) {
    var T = V.mathTools(F), acts = T.acts, padL = T.padL, y, xx;
    var tanke = V.mkTanke(T), multIn = V.mkMultIn(T);
    y = 92;
    xx = T.str('a) ', padL, y);
    var P = k3parentes(T, '3', 'x', '+', '4', xx, y);
    T.stepEnd();
    tanke(y, [
      [['3 multipliceras med VARJE']],
      [['term i parentesen.']]
    ]);
    var yArc = y - 0.95 * F;
    y += 2.6 * F;
    xx = T.str('=', padL, y);
    multIn(xx, y, yArc, [
      { fran: P.f, till: P.a, skriv: '3·x', hojd: 26 },
      { fran: P.f, till: P.b, skriv: '+3·4', hojd: 42, dx: 4 }
    ]);
    T.stepEnd();
    y += 2.4 * F;
    T.str('=3x+12', padL, y);
    T.stepEnd();
    y += 2.6 * F;
    k1svar(T, 'Svar: 3x+12', padL, y);

    tanke(y, [
      [['Nu är faktorn -2. Minus']],
      [['gånger minus blir plus.']]
    ]);
    y += 3.6 * F;
    xx = T.str('b) ', padL, y);
    var Q = k3parentes(T, '-2', 'x', '-', '5', xx, y);
    T.stepEnd();
    yArc = y - 0.95 * F;
    y += 2.6 * F;
    xx = T.str('=', padL, y);
    multIn(xx, y, yArc, [
      { fran: Q.f, till: Q.a, skriv: '-2·x', hojd: 26 },
      { fran: Q.f, till: Q.b, skriv: '-2·(-5)', hojd: 42, dx: 4 }
    ]);
    T.stepEnd();
    y += 2.4 * F;
    T.str('=-2x+10', padL, y);
    T.stepEnd();
    y += 2.6 * F;
    k1svar(T, 'Svar: -2x+10', padL, y);
    return { acts: acts, contentW: 620, lastBase: y + 0.9 * F, padL: padL };
  });

  /* -------- scen: förenkla med parentes (ma1a-3.3 ex 2). Ingen variant.
   * Först multipliceras faktorn in, sedan ringas x-termerna in och slås ihop. */
  window.HANDSKRIFT.registrera('ma1a-parentesforenkla', function (cfg, F) {
    var T = V.mathTools(F), acts = T.acts, padL = T.padL, y, xx;
    var tanke = V.mkTanke(T), multIn = V.mkMultIn(T), samla = V.mkSamla(T);
    function del(bokstav, faktor, t1, op, t2, sist, prod1, prod2, xter, konst, svar, ytop, forsta) {
      var y = ytop, xx, x0, x1;
      xx = T.str(bokstav + ') ', padL, y);
      var P = k3parentes(T, faktor, t1, op, t2, xx, y);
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
      tanke(y, [
        [['Nu slår jag ihop']],
        [['x-termerna.']]
      ]);
      var yRad = y;
      y += 2.6 * F;
      xx = T.str('=', padL, y);
      samla(xx, y, [
        { ringar: [[delar[0].x0, delar[0].x1, yRad], [x0, x1, yRad]], skriv: xter },
        { skriv: konst }
      ]);
      T.stepEnd();
      y += 2.6 * F;
      k1svar(T, 'Svar: ' + svar, padL, y);
      return y;
    }
    y = del('a', '5', 'x', '+', '2', '+3x', '5x', '+10', '8x', '+10', '8x+10', 92, [
      [['Först multiplicerar jag in 5']],
      [['i parentesen.']]
    ]);
    y = del('b', '2', '3x', '-', '1', '-4x', '6x', '-2', '2x', '-2', '2x-2', y + 3.6 * F, [
      [['Samma sak här: först 2 gånger']],
      [['varje term i parentesen.']]
    ]);
    return { acts: acts, contentW: 620, lastBase: y + 0.9 * F, padL: padL };
  });

  /* -------- scen: bryta ut en faktor (ma1a-3.3 ex 3). Ingen variant.
   * "=3(" skrivs först, sedan termerna en i taget, och parentesen stängs
   * med den sista termen (REGEL PARENTESEN STÄNGS SIST). */
  window.HANDSKRIFT.registrera('ma1a-faktorisera', function (cfg, F) {
    var T = V.mathTools(F), acts = T.acts, padL = T.padL, y, xx;
    var tanke = V.mkTanke(T);
    function del(rad, faktor, t1, t2, svar, ytop, ord) {
      var y = ytop, xx;
      T.str(rad, padL, y);
      T.stepEnd();
      tanke(y, ord[0]);
      y += 2.6 * F;
      xx = T.str('=' + faktor + '(', padL, y);
      T.stepEnd();
      tanke(y, ord[1]);
      xx = T.str(t1, xx, y);
      T.stepEnd();
      tanke(y, ord[2]);
      T.str(t2 + ')', xx, y);
      T.stepEnd();
      y += 2.6 * F;
      k1svar(T, 'Svar: ' + svar, padL, y);
      return y;
    }
    y = del('a) 6x+15', '3', '2x', '+5', '3(2x+5)', 92, [
      [[['6 och 15 är båda delbara']], [['med 3. Jag bryter ut 3.']]],
      [[['3 gånger vad blir 6x?']], [['Jo, 2x.']]],
      [[['3 gånger vad blir 15? Jo, 5.']], [['Nu stänger jag parentesen.']]]
    ]);
    y = del('b) 8x-12', '4', '2x', '-3', '4(2x-3)', y + 3.6 * F, [
      [[['8 och 12 är båda delbara']], [['med 4. Jag bryter ut 4.']]],
      [[['4 gånger vad blir 8x?']], [['Jo, 2x.']]],
      [[['4 gånger vad blir -12?']], [['Jo, -3. Parentesen stängs.']]]
    ]);
    return { acts: acts, contentW: 620, lastBase: y + 0.9 * F, padL: padL };
  });

  /* -------- ekvationsscener (ma1a-3.4). Båda redovisningslägena
   * (EKVATIONSREDOVISNING i handskrift.js): mkEkvOp ger samma antal
   * klicksteg i Båda led och Väggen. Ingen variant. */
  window.HANDSKRIFT.registrera('ma1a-ekvadd', function (cfg, F) {
    var T = V.mathTools(F), acts = T.acts, padL = T.padL, y;
    var tanke = V.mkTanke(T), vagg = !!cfg.vagg, ekvOp = V.mkEkvOp(T, vagg);
    var xwA = padL + T.adv('a) x+7=15') + 0.9 * F;
    var xwB = padL + T.adv('b) x-4=9') + 0.9 * F;
    y = 92;
    T.str('a) x+7=15', padL, y);
    T.stepEnd();
    tanke(y, [
      [['7 adderas till x. Det motsatta']],
      [['är att subtrahera 7 i båda led.']]
    ]);
    y = ekvOp(y, '-7', xwA, 'x+7=15');
    T.str('x=8', padL, y);
    T.stepEnd();
    y += 2.4 * F;
    k1svar(T, 'Svar: x=8', padL, y);

    tanke(y, [
      [['4 subtraheras från x. Jag']],
      [['adderar 4 i båda led.']]
    ]);
    y += 3.6 * F;
    T.str('b) x-4=9', padL, y);
    T.stepEnd();
    y = ekvOp(y, '+4', xwB, 'x-4=9');
    T.str('x=13', padL, y);
    T.stepEnd();
    y += 2.4 * F;
    k1svar(T, 'Svar: x=13', padL, y);
    return { acts: acts, contentW: 620, lastBase: y + 0.9 * F, padL: padL, ekvval: 1 };
  });

  window.HANDSKRIFT.registrera('ma1a-ekvmult', function (cfg, F) {
    var T = V.mathTools(F), acts = T.acts, padL = T.padL, y, xx;
    var tanke = V.mkTanke(T), vagg = !!cfg.vagg, ekvOp = V.mkEkvOp(T, vagg), BLUE = V.BLUE;
    var xwA = padL + T.adv('a) 4x=28') + 0.9 * F;
    var xwB = padL + T.adv('b) ') + T.fracW('x', '3') + T.adv('=5') + 0.9 * F;
    y = 92;
    T.str('a) 4x=28', padL, y);
    T.stepEnd();
    tanke(y, [
      [['4x betyder 4·x. Det motsatta']],
      [['är att dividera båda led med 4.']]
    ]);
    y = ekvOp(y, '/4', xwA, '4x=28');
    T.str('x=7', padL, y);
    T.stepEnd();
    y += 2.4 * F;
    k1svar(T, 'Svar: x=7', padL, y);

    tanke(y, [
      [['x divideras med 3. Jag']],
      [['multiplicerar båda led med 3.']]
    ]);
    y += 4.2 * F;
    xx = T.str('b) ', padL, y);
    xx = T.fracH('x', '3', xx, y);
    T.str('=5', xx, y);
    T.stepEnd();
    y = ekvOp(y, '·3', xwB, function (yy) {
      var x2 = T.fracH('x', '3', padL, yy);
      x2 = T.str('·3', x2, yy, BLUE);
      x2 = T.str('=5', x2, yy);
      T.str('·3', x2, yy, BLUE);
    }, { dy: 3.2, dyRes: 3.0, dyVagg: 2.9, vopt: { h0: 1.25, h1: 1.15 } });
    T.str('x=15', padL, y);
    T.stepEnd();
    y += 2.4 * F;
    k1svar(T, 'Svar: x=15', padL, y);
    return { acts: acts, contentW: 620, lastBase: y + 0.9 * F, padL: padL, ekvval: 1 };
  });

  window.HANDSKRIFT.registrera('ma1a-ekvtva', function (cfg, F) {
    var T = V.mathTools(F), acts = T.acts, padL = T.padL, y;
    var tanke = V.mkTanke(T), vagg = !!cfg.vagg, ekvOp = V.mkEkvOp(T, vagg);
    var xw = padL + T.adv('4x+7=35') + 0.9 * F;
    y = 92;
    T.str('4x+7=35', padL, y);
    T.stepEnd();
    tanke(y, [
      [['Först tar jag bort termen 7:']],
      [['subtraherar 7 i båda led.']]
    ]);
    y = ekvOp(y, '-7', xw, '4x+7=35');
    T.str('4x=28', padL, y);
    T.stepEnd();
    tanke(y, [
      [['Sedan faktorn 4: jag']],
      [['dividerar båda led med 4.']]
    ]);
    y = ekvOp(y, '/4', xw, '4x=28');
    T.str('x=7', padL, y);
    T.stepEnd();
    tanke(y, [
      [['Jag kontrollerar genom att']],
      [['sätta in x=7 i ekvationen.']]
    ]);
    y += 3.6 * F;
    k1rubrik(T, 'Kontroll', padL, y, F);
    T.str('VL=4·7+7=28+7=35', padL, y);
    T.stepEnd();
    y += 2.4 * F;
    T.str('HL=35', padL, y);
    T.stepEnd();
    y += 2.6 * F;
    k1svar(T, 'Svar: x=7', padL, y);
    return { acts: acts, contentW: 620, lastBase: y + 0.9 * F, padL: padL, ekvval: 1 };
  });

  /* ===== slut etapp 8 ===== */
  /* ===== ma1a-3.5 till 3.8 (etapp 9) ===== */
  /* Tabellerna för ma1a-3.6 är genererade tillsammans med textlösningarna (samma tal). */
  var FAKTURA = {
    standard: { as: '59', ns: '4', nx: '4x', Ys: '2 135', Rs: '2 076', xs: '519', rub: 'Låt x vara priset för en biljett', psv: 'Svar: 519 kr' },
    barn: { as: '3 600', ns: '12', nx: '12x', Ys: '9 600', Rs: '6 000', xs: '500', rub: 'Låt x vara kostnaden per ungdom', psv: 'Svar: 500 kr per ungdom' },
    bygg: { as: '4 800', ns: '9', nx: '9x', Ys: '11 280', Rs: '6 480', xs: '720', rub: 'Låt x vara timpriset', psv: 'Svar: 720 kr per timme' },
    el: { as: '495', ns: '3', nx: '3x', Ys: '2 415', Rs: '1 920', xs: '640', rub: 'Låt x vara timpriset', psv: 'Svar: 640 kr per timme' },
    fordon: { as: '2 350', ns: '2,5', nx: '2,5x', Ys: '4 975', Rs: '2 625', xs: '1 050', rub: 'Låt x vara timpriset', psv: 'Svar: 1 050 kr per timme' },
    frisor: { as: '690', ns: '60', nx: '60x', Ys: '870', Rs: '180', xs: '3', rub: 'Låt x vara priset per gram', psv: 'Svar: 3 kr per gram' },
    handel: { as: '18 000', ns: '40', nx: '40x', Ys: '21 200', Rs: '3 200', xs: '80', rub: 'Låt x vara provisionen', psv: 'Svar: 80 kr per abonnemang' },
    hotell: { as: '2 500', ns: '24', nx: '24x', Ys: '11 980', Rs: '9 480', xs: '395', rub: 'Låt x vara priset per deltagare', psv: 'Svar: 395 kr per deltagare' },
    industri: { as: '45', ns: '150', nx: '150x', Ys: '165', Rs: '120', xs: '0,8', rub: 'Låt x vara cykeltiden', psv: 'Svar: 0,8 min' },
    natur: { as: '1 200', ns: '30', nx: '30x', Ys: '13 200', Rs: '12 000', xs: '400', rub: 'Låt x vara priset för en bal', psv: 'Svar: 400 kr' },
    restaurang: { as: '1 500', ns: '40', nx: '40x', Ys: '8 900', Rs: '7 400', xs: '185', rub: 'Låt x vara priset per gäst', psv: 'Svar: 185 kr per gäst' },
    vvs: { as: '595', ns: '3,5', nx: '3,5x', Ys: '3 115', Rs: '2 520', xs: '720', rub: 'Låt x vara timpriset', psv: 'Svar: 720 kr per timme' },
    vard: { as: '800', ns: '8', nx: '8x', Ys: '2 000', Rs: '1 200', xs: '150', rub: 'Låt x vara dropp per timme i ml', psv: 'Svar: 150 ml per timme' }
  };
  var ERBJUDANDE = {
    standard: { a1s: '495', b1x: '299x', a2s: '95', b2x: '379x', dbx: '80x', dbs: '80', das: '400', xs: '5', nA: 'Gym A', nB: 'Gym B', enh: 'månader', psv: 'Svar: Efter 5 månader' },
    barn: { a1s: '1 200', b1x: '18x', a2s: '600', b2x: '22x', dbx: '4x', dbs: '4', das: '600', xs: '150', nA: 'Firma A', nB: 'Firma B', enh: 'kilometer', psv: 'Svar: Vid 150 km' },
    bygg: { a1s: '900', b1x: '1 100x', a2s: '300', b2x: '1 250x', dbx: '150x', dbs: '150', das: '600', xs: '4', nA: 'Firma A', nB: 'Firma B', enh: 'dygn', psv: 'Svar: Efter 4 dygn' },
    el: { a1s: '59', b1x: '1,2x', a2s: '29', b2x: '1,25x', dbx: '0,05x', dbs: '0,05', das: '30', xs: '600', nA: 'Avtal A', nB: 'Avtal B', enh: 'kWh', psv: 'Svar: Vid 600 kWh' },
    fordon: { a1s: '500', b1x: '4x', a2s: '200', b2x: '6x', dbx: '2x', dbs: '2', das: '300', xs: '150', nA: 'Firma A', nB: 'Firma B', enh: 'kilometer', psv: 'Svar: Vid 150 km' },
    frisor: { a1s: '199', b1x: '2,5x', a2s: '99', b2x: '3x', dbx: '0,5x', dbs: '0,5', das: '100', xs: '200', nA: 'Terminal A', nB: 'Terminal B', enh: 'kortköp', psv: 'Svar: Vid 200 kortköp' },
    handel: { a1s: '150', b1x: '8x', a2s: '90', b2x: '10x', dbx: '2x', dbs: '2', das: '60', xs: '30', nA: 'Fraktbolag A', nB: 'Fraktbolag B', enh: 'kilogram', psv: 'Svar: Vid 30 kg' },
    hotell: { a1s: '4 000', b1x: '350x', a2s: '1 500', b2x: '450x', dbx: '100x', dbs: '100', das: '2 500', xs: '25', nA: 'Lokal A', nB: 'Lokal B', enh: 'deltagare', psv: 'Svar: Vid 25 deltagare' },
    industri: { a1s: '60', b1x: '0,5x', a2s: '15', b2x: '0,8x', dbx: '0,3x', dbs: '0,3', das: '45', xs: '150', nA: 'Maskin A', nB: 'Maskin B', enh: 'detaljer', psv: 'Svar: Vid 150 detaljer' },
    natur: { a1s: '1 200', b1x: '850x', a2s: '400', b2x: '1 050x', dbx: '200x', dbs: '200', das: '800', xs: '4', nA: 'Maskinstation A', nB: 'Maskinstation B', enh: 'timmar', psv: 'Svar: Efter 4 timmar' },
    restaurang: { a1s: '400', b1x: '12x', a2s: '100', b2x: '18x', dbx: '6x', dbs: '6', das: '300', xs: '50', nA: 'Firma A', nB: 'Firma B', enh: 'kuvert', psv: 'Svar: Vid 50 kuvert' },
    vvs: { a1s: '500', b1x: '150x', a2s: '200', b2x: '200x', dbx: '50x', dbs: '50', das: '300', xs: '6', nA: 'Firma A', nB: 'Firma B', enh: 'dygn', psv: 'Svar: Efter 6 dygn' },
    vard: { a1s: '2 000', b1x: '750x', a2s: '500', b2x: '850x', dbx: '100x', dbs: '100', das: '1 500', xs: '15', nA: 'Bemanningsföretag A', nB: 'Bemanningsföretag B', enh: 'timmar', psv: 'Svar: Efter 15 timmar' }
  };

  /* Tabellerna för ma1a-3.7 och 3.8 är genererade tillsammans med textlösningarna (samma tal). */
  var LOSUT = {
    standard: { Y: 's', B: 'v', X: 't', ys: '240', bs: '80', xs: '3', psv: 'Svar: 3 timmar' },
    barn: { Y: 'm', B: 'a', X: 'n', ys: '6', bs: '0,15', xs: '40', psv: 'Svar: 40 barn' },
    bygg: { Y: 'A', B: 'l', X: 'b', ys: '18', bs: '6', xs: '3', psv: 'Svar: 3 m' },
    el: { Y: 'P', B: 'U', X: 'I', ys: '2 300', bs: '230', xs: '10', psv: 'Svar: 10 A' },
    fordon: { Y: 'V', B: 'f', X: 's', ys: '54', bs: '0,6', xs: '90', psv: 'Svar: 90 mil' },
    frisor: { Y: 'I', B: 'p', X: 'n', ys: '12 600', bs: '450', xs: '28', psv: 'Svar: 28 klippningar' },
    handel: { Y: 'P', B: 'p', X: 'F', ys: '6 000', bs: '0,04', xs: '150 000', psv: 'Svar: 150 000 kr' },
    hotell: { Y: 'I', B: 'p', X: 'n', ys: '84 000', bs: '1 200', xs: '70', psv: 'Svar: 70 rum' },
    industri: { Y: 'T', B: 'c', X: 'n', ys: '480', bs: '0,8', xs: '600', psv: 'Svar: 600 detaljer' },
    natur: { Y: 'm', B: 'u', X: 'A', ys: '1 260', bs: '180', xs: '7', psv: 'Svar: 7 ha' },
    restaurang: { Y: 'm', B: 'a', X: 'n', ys: '14', bs: '0,35', xs: '40', psv: 'Svar: 40 bröd' },
    vvs: { Y: 'V', B: 'q', X: 't', ys: '180', bs: '0,2', xs: '900', psv: 'Svar: 900 sekunder' },
    vard: { Y: 'V', B: 'q', X: 't', ys: '1 000', bs: '125', xs: '8', psv: 'Svar: 8 timmar' }
  };
  var PRISLISTA = {
    standard: { as: '49', bs: '13', X: 's', v1: '62', v2: '75', v3: '88', v4: '101', Ns: '15', pp: '195', ys: '244', enhOrd: 'kilometer' },
    barn: { as: '300', bs: '250', X: 'n', v1: '550', v2: '800', v3: '1 050', v4: '1 300', Ns: '6', pp: '1 500', ys: '1 800', enhOrd: 'natt' },
    bygg: { as: '650', bs: '450', X: 't', v1: '1 100', v2: '1 550', v3: '2 000', v4: '2 450', Ns: '8', pp: '3 600', ys: '4 250', enhOrd: 'timme' },
    el: { as: '495', bs: '640', X: 't', v1: '1 135', v2: '1 775', v3: '2 415', v4: '3 055', Ns: '6', pp: '3 840', ys: '4 335', enhOrd: 'timme' },
    fordon: { as: '250', bs: '1 050', X: 't', v1: '1 300', v2: '2 350', v3: '3 400', v4: '4 450', Ns: '5', pp: '5 250', ys: '5 500', enhOrd: 'timme' },
    frisor: { as: '1 500', bs: '300', X: 'd', v1: '1 800', v2: '2 100', v3: '2 400', v4: '2 700', Ns: '16', pp: '4 800', ys: '6 300', enhOrd: 'dag' },
    handel: { as: '395', bs: '150', X: 'n', v1: '545', v2: '695', v3: '845', v4: '995', Ns: '9', pp: '1 350', ys: '1 745', enhOrd: 'kolli' },
    hotell: { as: '300', bs: '1 200', X: 'n', v1: '1 500', v2: '2 700', v3: '3 900', v4: '5 100', Ns: '7', pp: '8 400', ys: '8 700', enhOrd: 'natt' },
    industri: { as: '400', bs: '65', X: 'n', v1: '465', v2: '530', v3: '595', v4: '660', Ns: '20', pp: '1 300', ys: '1 700', enhOrd: 'plåt' },
    natur: { as: '800', bs: '950', X: 't', v1: '1 750', v2: '2 700', v3: '3 650', v4: '4 600', Ns: '7', pp: '6 650', ys: '7 450', enhOrd: 'timme' },
    restaurang: { as: '2 000', bs: '500', X: 't', v1: '2 500', v2: '3 000', v3: '3 500', v4: '4 000', Ns: '9', pp: '4 500', ys: '6 500', enhOrd: 'timme' },
    vvs: { as: '595', bs: '720', X: 't', v1: '1 315', v2: '2 035', v3: '2 755', v4: '3 475', Ns: '5', pp: '3 600', ys: '4 195', enhOrd: 'timme' },
    vard: { as: '200', bs: '335', X: 't', v1: '535', v2: '870', v3: '1 205', v4: '1 540', Ns: '6', pp: '2 010', ys: '2 210', enhOrd: 'timme' }
  };

  /* Svarsrad som slutar med ett bråk: strecket dras under nämnaren. */
  function k3svarBrak(T, pre, num, den, x, y, F) {
    var xe = T.str(pre, x, y);
    xe = T.fracH(num, den, xe, y);
    T.underline(xe, y + 1.35 * F);
    T.stepEnd();
  }

  /* -------- ekvationer med variabler i båda led och parenteser (ma1a-3.5).
   * Båda redovisningslägena via mkEkvOp. Ingen variant. */
  window.HANDSKRIFT.registrera('ma1a-ekvbada', function (cfg, F) {
    var T = V.mathTools(F), acts = T.acts, padL = T.padL, y;
    var tanke = V.mkTanke(T), vagg = !!cfg.vagg, ekvOp = V.mkEkvOp(T, vagg);
    var xw = padL + T.adv('5x+3=2x+15') + 0.9 * F;
    tanke(20, [
      [['x står i båda led. Den minsta']],
      [['x-termen är 2x: jag tar bort den.']]
    ], 0);
    y = 250;
    T.str('5x+3=2x+15', padL, y);
    T.stepEnd();
    y = ekvOp(y, '-2x', xw, '5x+3=2x+15');
    T.str('3x+3=15', padL, y);
    T.stepEnd();
    tanke(y, [
      [['Nu är det två steg som förut:']],
      [['först termen 3, sedan faktorn 3.']]
    ]);
    y = ekvOp(y, '-3', xw, '3x+3=15');
    T.str('3x=12', padL, y);
    T.stepEnd();
    y = ekvOp(y, '/3', xw, '3x=12');
    T.str('x=4', padL, y);
    T.stepEnd();
    y += 2.6 * F;
    k1svar(T, 'Svar: x=4', padL, y);
    return { acts: acts, contentW: 620, lastBase: y + 0.9 * F, padL: padL, ekvval: 1 };
  });

  window.HANDSKRIFT.registrera('ma1a-ekvparentes', function (cfg, F) {
    var T = V.mathTools(F), acts = T.acts, padL = T.padL, y, xx;
    var tanke = V.mkTanke(T), vagg = !!cfg.vagg, ekvOp = V.mkEkvOp(T, vagg), multIn = V.mkMultIn(T);
    var xwA = padL + T.adv('a) 3(x+4)=27') + 0.9 * F;
    var xwB = padL + T.adv('4x-8=2x+6') + 0.9 * F;
    tanke(20, [
      [['Först multiplicerar jag in 3']],
      [['i parentesen.']]
    ], 0);
    y = 200;
    xx = T.str('a) ', padL, y);
    var P = k3parentes(T, '3', 'x', '+', '4', xx, y);
    T.str('=27', P.x, y);
    T.stepEnd();
    var yArc = y - 0.95 * F;
    y += 2.6 * F;
    xx = multIn(padL, y, yArc, [
      { fran: P.f, till: P.a, skriv: '3x', hojd: 26 },
      { fran: P.f, till: P.b, skriv: '+12', hojd: 42, dx: 4 }
    ]);
    T.str('=27', xx, y);
    T.stepEnd();
    y = ekvOp(y, '-12', xwA, '3x+12=27');
    T.str('3x=15', padL, y);
    T.stepEnd();
    y = ekvOp(y, '/3', xwA, '3x=15');
    T.str('x=5', padL, y);
    T.stepEnd();
    y += 2.4 * F;
    k1svar(T, 'Svar: x=5', padL, y);

    tanke(y, [
      [['Parentesen först. Sedan står x']],
      [['i båda led: jag tar bort 2x.']]
    ]);
    y += 3.6 * F;
    xx = T.str('b) ', padL, y);
    var Q = k3parentes(T, '4', 'x', '-', '2', xx, y);
    T.str('=2x+6', Q.x, y);
    T.stepEnd();
    yArc = y - 0.95 * F;
    y += 2.6 * F;
    xx = multIn(padL, y, yArc, [
      { fran: Q.f, till: Q.a, skriv: '4x', hojd: 26 },
      { fran: Q.f, till: Q.b, skriv: '-8', hojd: 42, dx: 4 }
    ]);
    T.str('=2x+6', xx, y);
    T.stepEnd();
    y = ekvOp(y, '-2x', xwB, '4x-8=2x+6');
    T.str('2x-8=6', padL, y);
    T.stepEnd();
    y = ekvOp(y, '+8', xwB, '2x-8=6');
    T.str('2x=14', padL, y);
    T.stepEnd();
    y = ekvOp(y, '/2', xwB, '2x=14');
    T.str('x=7', padL, y);
    T.stepEnd();
    y += 2.4 * F;
    k1svar(T, 'Svar: x=7', padL, y);
    return { acts: acts, contentW: 620, lastBase: y + 0.9 * F, padL: padL, ekvval: 1 };
  });

  window.HANDSKRIFT.registrera('ma1a-ekvminus', function (cfg, F) {
    var T = V.mathTools(F), acts = T.acts, padL = T.padL, y, xx;
    var tanke = V.mkTanke(T), vagg = !!cfg.vagg, ekvOp = V.mkEkvOp(T, vagg), samla = V.mkSamla(T);
    var xw = padL + T.adv('20-(x+3)=2x+2') + 0.9 * F;
    tanke(20, [
      [['Minus framför parentesen: båda']],
      [['termerna byter tecken.']]
    ], 0);
    y = 170;
    T.str('20-(x+3)=2x+2', padL, y);
    T.stepEnd();
    y += 2.6 * F;
    var A = k3termer(T, ['20', '-x', '-3'], padL, y);
    T.str('=2x+2', A.x, y);
    T.stepEnd();
    tanke(y, [
      [['Jag slår ihop talen']],
      [['i vänsterledet: 20-3=17.']]
    ]);
    var yRad = y;
    y += 2.6 * F;
    xx = samla(padL, y, [
      { ringar: [A.pos[0], A.pos[2]], skriv: '17' },
      { skriv: '-x' }
    ]);
    T.str('=2x+2', xx, y);
    T.stepEnd();
    tanke(y, [
      [['Jag adderar x i båda led, så']],
      [['att x bara står i högerledet.']]
    ]);
    y = ekvOp(y, '+x', xw, '17-x=2x+2');
    T.str('17=3x+2', padL, y);
    T.stepEnd();
    y = ekvOp(y, '-2', xw, '17=3x+2');
    T.str('15=3x', padL, y);
    T.stepEnd();
    y = ekvOp(y, '/3', xw, '15=3x');
    T.str('5=x', padL, y);
    T.stepEnd();
    y += 2.6 * F;
    k1svar(T, 'Svar: x=5', padL, y);
    return { acts: acts, contentW: 620, lastBase: y + 0.9 * F, padL: padL, ekvval: 1 };
  });

  /* -------- problemlösning (ma1a-3.6). Exempel 1 och 2 har 13 varianter. */
  window.HANDSKRIFT.registrera('ma1a-faktura', function (cfg, F) {
    var d = variant(FAKTURA, cfg);
    var T = V.mathTools(F), acts = T.acts, padL = T.padL, y;
    var tanke = V.mkTanke(T), vagg = !!cfg.vagg, ekvOp = V.mkEkvOp(T, vagg);
    var ekv = d.as + '+' + d.nx + '=' + d.Ys;
    var xw = padL + T.adv(ekv) + 0.9 * F;
    tanke(20, [
      [['Först bestämmer jag vad']],
      [['x står för.']]
    ], 0);
    y = 250;
    k1rubrik(T, d.rub, padL, y, F);
    T.str(ekv, padL, y);
    T.stepEnd();
    tanke(y, [
      [['Först tar jag bort termen ' + d.as + ',']],
      [['sedan faktorn ' + d.ns + '.']]
    ]);
    y = ekvOp(y, '-' + d.as, xw, ekv);
    T.str(d.nx + '=' + d.Rs, padL, y);
    T.stepEnd();
    y = ekvOp(y, '/' + d.ns, xw, d.nx + '=' + d.Rs);
    T.str('x=' + d.xs, padL, y);
    T.stepEnd();
    y += 2.6 * F;
    k1svar(T, d.psv, padL, y);
    return { acts: acts, contentW: 620, lastBase: y + 0.9 * F, padL: padL, ekvval: 1 };
  });

  window.HANDSKRIFT.registrera('ma1a-erbjudande', function (cfg, F) {
    var d = variant(ERBJUDANDE, cfg);
    var T = V.mathTools(F), acts = T.acts, padL = T.padL, y;
    var tanke = V.mkTanke(T), vagg = !!cfg.vagg, ekvOp = V.mkEkvOp(T, vagg);
    var ekv = d.a2s + '+' + d.b2x + '=' + d.a1s + '+' + d.b1x;
    var xw = padL + T.adv(ekv) + 0.9 * F;
    tanke(20, [
      [['x är antalet ' + d.enh + '.']],
      [['Jag tecknar båda alternativen.']]
    ], 0);
    y = 250;
    k1rubrik(T, 'Låt x vara antalet ' + d.enh, padL, y, F);
    T.str('A: ' + d.a1s + '+' + d.b1x, padL, y);
    T.stepEnd();
    y += 2.4 * F;
    T.str('B: ' + d.a2s + '+' + d.b2x, padL, y);
    T.stepEnd();
    tanke(y, [
      [['De är lika när uttrycken']],
      [['är lika. Det ger ekvationen.']]
    ]);
    y += 3.6 * F;
    k1rubrik(T, 'Lika mycket när', padL, y, F);
    /* Med fyrsiffriga tal blir raden lång: den skrivs då lite mindre, så
     * att operationen ryms före pilzonen i båda redovisningslägena. */
    var sc = Math.min(1, 420 / T.adv(ekv));
    T.str(ekv, padL, y, null, sc);
    T.stepEnd();
    xw = padL + T.adv(ekv) * sc + 0.9 * F;
    tanke(y, [
      [['Jag tar bort den minsta']],
      [['x-termen, ' + d.b1x + ', i båda led.']]
    ]);
    var op1 = '-' + d.b1x, led = ekv.split('=');
    var sc2 = Math.min(1, 620 / T.adv(led[0] + op1 + '=' + led[1] + op1));
    y = ekvOp(y, op1, xw, function (yy) {
      var x2 = T.str(led[0], padL, yy, null, sc2);
      x2 = T.str(op1, x2, yy, V.BLUE, sc2);
      x2 = T.str('=' + led[1], x2, yy, null, sc2);
      T.str(op1, x2, yy, V.BLUE, sc2);
    });
    T.str(d.a2s + '+' + d.dbx + '=' + d.a1s, padL, y);
    T.stepEnd();
    y = ekvOp(y, '-' + d.a2s, xw, d.a2s + '+' + d.dbx + '=' + d.a1s);
    T.str(d.dbx + '=' + d.das, padL, y);
    T.stepEnd();
    y = ekvOp(y, '/' + d.dbs, xw, d.dbx + '=' + d.das);
    T.str('x=' + d.xs, padL, y);
    T.stepEnd();
    y += 2.6 * F;
    k1svar(T, d.psv, padL, y);
    return { acts: acts, contentW: 620, lastBase: y + 0.9 * F, padL: padL, ekvval: 1 };
  });

  window.HANDSKRIFT.registrera('ma1a-hagen', function (cfg, F) {
    var T = V.mathTools(F), acts = T.acts, padL = T.padL, y, xx;
    var tanke = V.mkTanke(T), vagg = !!cfg.vagg, ekvOp = V.mkEkvOp(T, vagg), multIn = V.mkMultIn(T), samla = V.mkSamla(T);
    var xw = padL + T.adv('2x+2x+16=64') + 0.9 * F;
    tanke(20, [
      [['Bredden är x, längden x+8.']],
      [['Två bredder och två längder.']]
    ], 0);
    y = 180;
    k1rubrik(T, 'Låt x vara bredden i meter', padL, y, F);
    xx = T.str('2x+', padL, y);
    var P = k3parentes(T, '2', 'x', '+', '8', xx, y);
    T.str('=64', P.x, y);
    T.stepEnd();
    tanke(y, [
      [['Jag multiplicerar in 2']],
      [['i parentesen.']]
    ]);
    var yArc = y - 0.95 * F;
    var yRad = y;
    y += 2.6 * F;
    var x0 = padL;
    xx = T.str('2x', padL, y);
    var x1 = xx;
    xx = T.str('+', xx, y);
    var delar = [
      { fran: P.f, till: P.a, skriv: '2x', hojd: 26 },
      { fran: P.f, till: P.b, skriv: '+16', hojd: 42, dx: 4 }
    ];
    xx = multIn(xx, y, yArc, delar);
    T.str('=64', xx, y);
    T.stepEnd();
    tanke(y, [
      [['Nu slår jag ihop']],
      [['x-termerna.']]
    ]);
    var yR2 = y;
    y += 2.6 * F;
    xx = samla(padL, y, [
      { ringar: [[x0, x1, yR2], [delar[0].x0, delar[0].x1, yR2]], skriv: '4x' },
      { skriv: '+16' }
    ]);
    T.str('=64', xx, y);
    T.stepEnd();
    y = ekvOp(y, '-16', xw, '4x+16=64');
    T.str('4x=48', padL, y);
    T.stepEnd();
    y = ekvOp(y, '/4', xw, '4x=48');
    T.str('x=12', padL, y);
    T.stepEnd();
    tanke(y, [
      [['Bredden är 12 m. Längden']],
      [['är 8 m mer.']]
    ]);
    y += 3.6 * F;
    k1rubrik(T, 'Längden', padL, y, F);
    T.str('12+8=20', padL, y);
    T.stepEnd();
    y += 2.6 * F;
    k1svar(T, 'Svar: 12 m bred och 20 m lång', padL, y);
    return { acts: acts, contentW: 620, lastBase: y + 0.9 * F, padL: padL, ekvval: 1 };
  });

  /* -------- lösa ut en variabel (ma1a-3.7). Exempel 2 har 13 varianter. */
  function k3losut(T, F, ekvOp, tanke, Y, B, X, pre, y, ord) {
    var padL = T.padL, xx;
    var rad = Y + '=' + B + '·' + X;
    var xw = padL + T.adv(pre + rad) + 0.9 * F;
    xx = T.str(pre, padL, y);
    T.str(rad, xx, y);
    T.stepEnd();
    tanke(y, ord);
    y = ekvOp(y, '/' + B, xw, rad);
    xx = T.fracH(Y, B, padL, y);
    T.str('=' + X, xx, y);
    T.stepEnd();
    tanke(y, [
      [['Jag vänder på likheten, så']],
      [['att ' + X + ' står till vänster.']]
    ]);
    y += 3.2 * F;
    xx = T.str(X + '=', padL, y);
    T.fracH(Y, B, xx, y);
    T.stepEnd();
    y += 3.0 * F;
    k3svarBrak(T, 'Svar: ' + X + '=', Y, B, padL, y, F);
    return y;
  }

  window.HANDSKRIFT.registrera('ma1a-losut', function (cfg, F) {
    var T = V.mathTools(F), acts = T.acts, padL = T.padL, y;
    var tanke = V.mkTanke(T), vagg = !!cfg.vagg, ekvOp = V.mkEkvOp(T, vagg);
    y = 92;
    y = k3losut(T, F, ekvOp, tanke, 's', 'v', 't', 'a) ', y, [
      [['t multipliceras med v. Jag']],
      [['dividerar båda led med v.']]
    ]);
    y += 4.0 * F;
    y = k3losut(T, F, ekvOp, tanke, 'A', 'l', 'b', 'b) ', y, [
      [['b multipliceras med l. Jag']],
      [['dividerar båda led med l.']]
    ]);
    return { acts: acts, contentW: 620, lastBase: y + 1.6 * F, padL: padL, ekvval: 1 };
  });

  window.HANDSKRIFT.registrera('ma1a-losutins', function (cfg, F) {
    var d = variant(LOSUT, cfg);
    var T = V.mathTools(F), acts = T.acts, padL = T.padL, y, xx;
    var tanke = V.mkTanke(T), vagg = !!cfg.vagg, ekvOp = V.mkEkvOp(T, vagg);
    y = 92;
    y = k3losut(T, F, ekvOp, tanke, d.Y, d.B, d.X, 'a) ', y, [
      [[d.X + ' multipliceras med ' + d.B + '. Jag']],
      [['dividerar båda led med ' + d.B + '.']]
    ]);
    tanke(y + 1.3 * F, [
      [['Nu sätter jag in ' + d.Y + '=' + d.ys]],
      [['och ' + d.B + '=' + d.bs + '.']]
    ]);
    y += 4.4 * F;
    xx = T.str('b) ' + d.X + '=', padL, y);
    xx = T.fracH(d.ys, d.bs, xx, y);
    T.str('=' + d.xs, xx, y);
    T.stepEnd();
    y += 3.0 * F;
    k1svar(T, d.psv, padL, y);
    return { acts: acts, contentW: 620, lastBase: y + 0.9 * F, padL: padL, ekvval: 1 };
  });

  window.HANDSKRIFT.registrera('ma1a-celsius', function (cfg, F) {
    var T = V.mathTools(F), acts = T.acts, padL = T.padL, y, xx;
    var tanke = V.mkTanke(T), vagg = !!cfg.vagg, ekvOp = V.mkEkvOp(T, vagg);
    var xw = padL + T.adv('a) F=1,8·C+32') + 0.9 * F;
    tanke(20, [
      [['Först tar jag bort termen 32,']],
      [['sedan faktorn 1,8.']]
    ], 0);
    y = 250;
    T.str('a) F=1,8·C+32', padL, y);
    T.stepEnd();
    y = ekvOp(y, '-32', xw, 'F=1,8·C+32');
    T.str('F-32=1,8·C', padL, y);
    T.stepEnd();
    y = ekvOp(y, '/1,8', xw, 'F-32=1,8·C');
    xx = T.fracH('F-32', '1,8', padL, y);
    T.str('=C', xx, y);
    T.stepEnd();
    y += 3.2 * F;
    xx = T.str('C=', padL, y);
    T.fracH('F-32', '1,8', xx, y);
    T.stepEnd();
    y += 3.0 * F;
    k3svarBrak(T, 'Svar: C=', 'F-32', '1,8', padL, y, F);

    tanke(y + 1.3 * F, [
      [['Jag sätter in F=50. Täljaren']],
      [['räknas först.']]
    ]);
    y += 4.4 * F;
    xx = T.str('b) C=', padL, y);
    xx = T.fracH('50-32', '1,8', xx, y);
    xx = T.str('=', xx, y);
    xx = T.fracH('18', '1,8', xx, y);
    T.str('=10', xx, y);
    T.stepEnd();
    y += 3.0 * F;
    k1svar(T, 'Svar: 10 °C', padL, y);
    return { acts: acts, contentW: 620, lastBase: y + 0.9 * F, padL: padL, ekvval: 1 };
  });

  /* -------- mönster (ma1a-3.8). Exempel 2 har 13 varianter. */
  function k3tabell(T, F, rubrik1, rubrik2, v1, v2, y) {
    // Kolumnbredder mäts ur innehållet, så att inga värden krockar.
    var padL = T.padL, luft = 1.3 * F;
    var x0 = padL + Math.max(T.adv(rubrik1), T.adv(rubrik2)) + luft;
    var xs = [], x = x0;
    v1.forEach(function (s, i) {
      xs.push(x);
      x += Math.max(T.adv(s), T.adv(v2[i])) + luft;
    });
    T.str(rubrik1, padL, y);
    v1.forEach(function (s, i) { T.str(s, xs[i], y); });
    T.stepEnd();
    y += 2.4 * F;
    T.str(rubrik2, padL, y);
    v2.forEach(function (s, i) { T.str(s, xs[i], y); });
    T.stepEnd();
    return y;
  }

  window.HANDSKRIFT.registrera('ma1a-stickor', function (cfg, F) {
    var T = V.mathTools(F), acts = T.acts, padL = T.padL, y;
    var tanke = V.mkTanke(T);
    tanke(20, [
      [['Jag räknar stickorna i']],
      [['varje figur.']]
    ], 0);
    y = 170;
    T.str('a)', padL, y);
    y += 2.6 * F;
    y = k3tabell(T, F, 'Figur', 'Stickor', ['1', '2', '3'], ['4', '7', '10'], y);
    tanke(y, [
      [['Varje ny ruta behöver 3 nya']],
      [['stickor: 3n. För figur 1 fattas 1.']]
    ]);
    y += 2.8 * F;
    T.str('Stickor=3n+1', padL, y);
    T.stepEnd();
    y += 3.2 * F;
    k1rubrik(T, 'Kontroll med figur 3', padL, y, F);
    T.str('3·3+1=10', padL, y);
    T.stepEnd();
    y += 2.6 * F;
    k1svar(T, 'Svar: 3n+1', padL, y);

    tanke(y, [
      [['Jag sätter in n=20.']]
    ]);
    y += 3.6 * F;
    T.str('b) 3·20+1', padL, y);
    T.stepEnd();
    y += 2.4 * F;
    T.str('=60+1', padL, y);
    T.stepEnd();
    y += 2.4 * F;
    T.str('=61', padL, y);
    T.stepEnd();
    y += 2.6 * F;
    k1svar(T, 'Svar: 61 stickor', padL, y);
    return { acts: acts, contentW: 620, lastBase: y + 0.9 * F, padL: padL };
  });

  window.HANDSKRIFT.registrera('ma1a-prislista', function (cfg, F) {
    var d = variant(PRISLISTA, cfg);
    var T = V.mathTools(F), acts = T.acts, padL = T.padL, y;
    var tanke = V.mkTanke(T);
    tanke(20, [
      [['Hur mycket ökar priset']],
      [['för varje ' + d.enhOrd + '?']]
    ], 0);
    y = 200;
    y = k3tabell(T, F, d.X, 'K', ['1', '2', '3', '4'], [d.v1, d.v2, d.v3, d.v4], y);
    y += 3.4 * F;
    k1rubrik(T, 'Ökningen per ' + d.enhOrd, padL, y, F);
    T.str(d.v2 + '-' + d.v1 + '=' + d.bs, padL, y);
    T.stepEnd();
    tanke(y, [
      [['Den fasta delen är första']],
      [['priset minus ökningen.']]
    ]);
    y += 3.4 * F;
    k1rubrik(T, 'Fasta delen', padL, y, F);
    T.str(d.v1 + '-' + d.bs + '=' + d.as, padL, y);
    T.stepEnd();
    y += 3.4 * F;
    k1rubrik(T, 'Formeln', padL, y, F);
    T.str('K=' + d.as + '+' + d.bs + '·' + d.X, padL, y);
    T.stepEnd();
    tanke(y, [
      [['Jag sätter in ' + d.X + '=' + d.Ns + '.']],
      [['Multiplikationen först.']]
    ]);
    y += 3.4 * F;
    k1rubrik(T, 'Sätter in ' + d.X + '=' + d.Ns, padL, y, F);
    T.str('K=' + d.as + '+' + d.bs + '·' + d.Ns, padL, y);
    T.stepEnd();
    y += 2.4 * F;
    T.str('=' + d.as + '+' + d.pp, padL, y);
    T.stepEnd();
    y += 2.4 * F;
    T.str('=' + d.ys, padL, y);
    T.stepEnd();
    y += 2.6 * F;
    k1svar(T, 'Svar: K=' + d.as + '+' + d.bs + '·' + d.X + ', ' + d.ys + ' kr', padL, y);
    return { acts: acts, contentW: 620, lastBase: y + 0.9 * F, padL: padL };
  });

  window.HANDSKRIFT.registrera('ma1a-tretal', function (cfg, F) {
    var T = V.mathTools(F), acts = T.acts, padL = T.padL, y, xx;
    var tanke = V.mkTanke(T), samla = V.mkSamla(T);
    tanke(20, [
      [['Det första talet är n.']],
      [['De andra är n+1 och n+2.']]
    ], 0);
    y = 170;
    var A = k3termer(T, ['n', '+(n', '+1)', '+(n', '+2)'], padL, y);
    T.stepEnd();
    tanke(y, [
      [['Jag slår ihop n-termerna']],
      [['och talen för sig.']]
    ]);
    y += 2.6 * F;
    xx = T.str('=', padL, y);
    samla(xx, y, [
      { ringar: [A.pos[0], [A.pos[1][0] + T.adv('+('), A.pos[1][1], A.pos[1][2]], [A.pos[3][0] + T.adv('+('), A.pos[3][1], A.pos[3][2]]], skriv: '3n' },
      { ringar: [[A.pos[2][0], A.pos[2][1] - T.adv(')'), A.pos[2][2]], [A.pos[4][0], A.pos[4][1] - T.adv(')'), A.pos[4][2]]], skriv: '+3' }
    ]);
    T.stepEnd();
    tanke(y, [
      [['3n och 3 är båda delbara']],
      [['med 3. Jag bryter ut 3.']]
    ]);
    y += 2.6 * F;
    xx = T.str('=3(', padL, y);
    T.stepEnd();
    xx = T.str('n', xx, y);
    T.stepEnd();
    T.str('+1)', xx, y);
    T.stepEnd();
    tanke(y, [
      [['Summan är 3 gånger ett heltal,']],
      [['alltså alltid delbar med 3.']]
    ]);
    T.stepEnd();
    return { acts: acts, contentW: 620, lastBase: y + 0.9 * F, padL: padL };
  });

  /* ===== slut etapp 9 ===== */
  /* ===== ma1a-6.1 till 6.4 (etapp 10) ===== */
  /* Tabellerna för ma1a-6.1 och 6.2 är genererade tillsammans med textlösningarna (samma tal). */
  var AVLAS = {
    "standard":{"pts":[[0,0],[20,6],[30,6],[50,14]],"xmax":50,"xstep":5,"xl":10,"ymax":16,"ystep":1,"yl":2,"xv":"t","yv":"s","xu":"min","yu":"km","a":[10,3],"b":[40,10],"c":[20,30],"ra":"s=3 km","rb":"t=40 min","sa":"Svar: 3 km","sb":"Svar: 40 min","sc":"Svar: Hon står still"},
    "barn":{"pts":[[0,0],[2,8],[3,8],[5,14]],"xmax":5,"xstep":0.5,"xl":1,"ymax":16,"ystep":1,"yl":2,"xv":"t","yv":"s","xu":"h","yu":"km","a":[1,4],"b":[4,11],"c":[2,3],"ra":"s=4 km","rb":"t=4 h","sa":"Svar: 4 km","sb":"Svar: 4 h","sc":"Svar: Gruppen rastar"},
    "bygg":{"pts":[[0,0],[2,24],[2.5,24],[4,42]],"xmax":4,"xstep":0.5,"xl":1,"ymax":42,"ystep":6,"yl":6,"xv":"t","yv":"V","xu":"h","yu":"m^3","a":[1,12],"b":[3,30],"c":[2,2.5],"ra":"V=12 m^3","rb":"t=3 h","sa":"Svar: 12 m^3","sb":"Svar: 3 h","sc":"Svar: Ingen betong pumpas"},
    "el":{"pts":[[0,0],[2,20],[4,20],[6,40]],"xmax":6,"xstep":0.5,"xl":1,"ymax":40,"ystep":5,"yl":10,"xv":"t","yv":"E","xu":"h","yu":"kWh","a":[1,10],"b":[5,30],"c":[2,4],"ra":"E=10 kWh","rb":"t=5 h","sa":"Svar: 10 kWh","sb":"Svar: 5 h","sc":"Svar: Laddningen är pausad"},
    "fordon":{"pts":[[0,0],[4,320],[5,320],[7,480]],"xmax":7,"xstep":0.5,"xl":1,"ymax":480,"ystep":40,"yl":80,"xv":"t","yv":"s","xu":"h","yu":"km","a":[2,160],"b":[6,400],"c":[4,5],"ra":"s=160 km","rb":"t=6 h","sa":"Svar: 160 km","sb":"Svar: 6 h","sc":"Svar: Chauffören tar rast"},
    "frisor":{"pts":[[0,0],[3,4500],[4,4500],[6,9000]],"xmax":6,"xstep":0.5,"xl":1,"ymax":9000,"ystep":750,"yl":1500,"xv":"t","yv":"K","xu":"h","yu":"kr","a":[2,3000],"b":[5,6750],"c":[3,4],"ra":"K=3 000 kr","rb":"t=5 h","sa":"Svar: 3 000 kr","sb":"Svar: 5 h","sc":"Svar: Salongen har lunchstängt"},
    "handel":{"pts":[[0,120],[3,60],[4,60],[6,0]],"xmax":6,"xstep":0.5,"xl":1,"ymax":120,"ystep":10,"yl":20,"xv":"t","yv":"n","xu":"dygn","yu":"st","a":[2,80],"b":[5,30],"c":[3,4],"ra":"n=80 st","rb":"t=5 dygn","sa":"Svar: 80 st","sb":"Svar: 5 dygn","sc":"Svar: Inga varor säljs"},
    "hotell":{"pts":[[0,0],[2,16],[2.5,16],[4,28]],"xmax":4,"xstep":0.5,"xl":1,"ymax":28,"ystep":2,"yl":4,"xv":"t","yv":"r","xu":"h","yu":"rum","a":[1,8],"b":[3.5,24],"c":[2,2.5],"ra":"r=8 rum","rb":"t=3,5 h","sa":"Svar: 8 rum","sb":"Svar: 3,5 h","sc":"Svar: Teamet har rast"},
    "industri":{"pts":[[0,0],[2,240],[2.5,240],[4,420]],"xmax":4,"xstep":0.5,"xl":1,"ymax":420,"ystep":30,"yl":60,"xv":"t","yv":"n","xu":"h","yu":"st","a":[1,120],"b":[3.5,360],"c":[2,2.5],"ra":"n=120 st","rb":"t=3,5 h","sa":"Svar: 120 st","sb":"Svar: 3,5 h","sc":"Svar: Maskinen står still"},
    "natur":{"pts":[[0,0],[3,6],[4,6],[6,12]],"xmax":6,"xstep":0.5,"xl":1,"ymax":12,"ystep":1,"yl":2,"xv":"t","yv":"A","xu":"h","yu":"ha","a":[1,2],"b":[5,9],"c":[3,4],"ra":"A=2 ha","rb":"t=5 h","sa":"Svar: 2 ha","sb":"Svar: 5 h","sc":"Svar: Ingenting plöjs"},
    "restaurang":{"pts":[[0,20],[10,220],[40,220]],"xmax":40,"xstep":2,"xl":10,"ymax":240,"ystep":20,"yl":40,"xv":"t","yv":"T","xu":"min","yu":"°C","a":[4,100],"b":[8,180],"c":[10,40],"ra":"T=100 °C","rb":"t=8 min","sa":"Svar: 100 °C","sb":"Svar: 8 min","sc":"Svar: Temperaturen är konstant"},
    "vvs":{"pts":[[0,10],[2.5,60],[4,60]],"xmax":4,"xstep":0.5,"xl":1,"ymax":60,"ystep":5,"yl":10,"xv":"t","yv":"T","xu":"h","yu":"°C","a":[1,30],"b":[2,50],"c":[2.5,4],"ra":"T=30 °C","rb":"t=2 h","sa":"Svar: 30 °C","sb":"Svar: 2 h","sc":"Svar: Temperaturen är konstant"},
    "vard":{"pts":[[0,0],[2,200],[3,200],[5,600]],"xmax":5,"xstep":0.5,"xl":1,"ymax":600,"ystep":50,"yl":100,"xv":"t","yv":"V","xu":"h","yu":"ml","a":[1,100],"b":[4,400],"c":[2,3],"ra":"V=100 ml","rb":"t=4 h","sa":"Svar: 100 ml","sb":"Svar: 4 h","sc":"Svar: Droppet är stängt"}
  };
  var FUNKTION = {
    "standard":{"a":50,"b":20,"xs":[0,1,2,3,4],"ys":[50,70,90,110,130],"ystep":10,"yl":20,"ymax":140,"xstepT":0.5,"xu":"h","yu":"kr","f":"y=50+20x"},
    "barn":{"a":600,"b":40,"xs":[0,5,10,15,20],"ys":[600,800,1000,1200,1400],"ystep":100,"yl":200,"ymax":1500,"xstepT":2.5,"xu":"barn","yu":"kr","f":"y=600+40x"},
    "bygg":{"a":1500,"b":300,"xs":[0,1,2,3,4],"ys":[1500,1800,2100,2400,2700],"ystep":300,"yl":600,"ymax":3000,"xstepT":0.5,"xu":"dygn","yu":"kr","f":"y=1 500+300x"},
    "el":{"a":600,"b":600,"xs":[0,1,2,3,4],"ys":[600,1200,1800,2400,3000],"ystep":300,"yl":600,"ymax":3300,"xstepT":0.5,"xu":"h","yu":"kr","f":"y=600+600x"},
    "fordon":{"a":200,"b":3,"xs":[0,50,100,150,200],"ys":[200,350,500,650,800],"ystep":50,"yl":100,"ymax":850,"xstepT":25,"xu":"km","yu":"kr","f":"y=200+3x"},
    "frisor":{"a":600,"b":3,"xs":[0,20,40,60,80],"ys":[600,660,720,780,840],"ystep":60,"yl":120,"ymax":900,"xstepT":10,"xu":"g","yu":"kr","f":"y=600+3x"},
    "handel":{"a":100,"b":10,"xs":[0,5,10,15,20],"ys":[100,150,200,250,300],"ystep":25,"yl":50,"ymax":325,"xstepT":2.5,"xu":"kg","yu":"kr","f":"y=100+10x"},
    "hotell":{"a":2000,"b":300,"xs":[0,10,20,30,40],"ys":[2000,5000,8000,11000,14000],"ystep":1000,"yl":2000,"ymax":15000,"xstepT":5,"xu":"st","yu":"kr","f":"y=2 000+300x"},
    "industri":{"a":30,"b":2,"xs":[0,10,20,30,40],"ys":[30,50,70,90,110],"ystep":10,"yl":20,"ymax":120,"xstepT":5,"xu":"st","yu":"min","f":"y=30+2x"},
    "natur":{"a":400,"b":800,"xs":[0,1,2,3,4],"ys":[400,1200,2000,2800,3600],"ystep":400,"yl":800,"ymax":4000,"xstepT":0.5,"xu":"h","yu":"kr","f":"y=400+800x"},
    "restaurang":{"a":1000,"b":150,"xs":[0,10,20,30,40],"ys":[1000,2500,4000,5500,7000],"ystep":500,"yl":1000,"ymax":7500,"xstepT":5,"xu":"st","yu":"kr","f":"y=1 000+150x"},
    "vvs":{"a":500,"b":750,"xs":[0,1,2,3,4],"ys":[500,1250,2000,2750,3500],"ystep":250,"yl":500,"ymax":3750,"xstepT":0.5,"xu":"h","yu":"kr","f":"y=500+750x"},
    "vard":{"a":250,"b":100,"xs":[0,1,2,3,4],"ys":[250,350,450,550,650],"ystep":50,"yl":100,"ymax":700,"xstepT":0.5,"xu":"h","yu":"ml","f":"y=250+100x"}
  };

  /* Tabellerna för ma1a-6.3 och 6.4 är genererade tillsammans med textlösningarna (samma tal). */
  var GRAFISK = {
    "standard":{"F":"B","xv":"t","xu":"h","yu":"","h":8,"s":2,"K":10,"xl":2,"yl":20,"xmax":16,"ymax":180,"xa":2,"ya":70,"yb":120,"xb1":4,"xb2":12,"ra":"B(2)=70","rb":"t=4 eller t=12"},
    "barn":{"F":"G","xv":"t","xu":"h","yu":"","h":4,"s":1,"K":2,"xl":1,"yl":4,"xmax":8,"ymax":36,"xa":1,"ya":14,"yb":24,"xb1":2,"xb2":6,"ra":"G(1)=14","rb":"t=2 eller t=6"},
    "bygg":{"F":"A","xv":"v","xu":"veckor","yu":"","h":12,"s":3,"K":3,"xl":6,"yl":6,"xmax":24,"ymax":54,"xa":3,"ya":21,"yb":36,"xb1":6,"xb2":18,"ra":"A(3)=21","rb":"v=6 eller v=18"},
    "el":{"F":"P","xv":"t","xu":"h","yu":"kW","h":8,"s":2,"K":0.5,"xl":2,"yl":1,"xmax":16,"ymax":9,"xa":2,"ya":3.5,"yb":6,"xb1":4,"xb2":12,"ra":"P(2)=3,5","rb":"t=4 eller t=12"},
    "fordon":{"F":"D","xv":"v","xu":"veckor","yu":"","h":4,"s":1,"K":5,"xl":1,"yl":10,"xmax":8,"ymax":90,"xa":1,"ya":35,"yb":60,"xb1":2,"xb2":6,"ra":"D(1)=35","rb":"v=2 eller v=6"},
    "frisor":{"F":"K","xv":"t","xu":"h","yu":"","h":4,"s":1,"K":1,"xl":1,"yl":2,"xmax":8,"ymax":18,"xa":1,"ya":7,"yb":12,"xb1":2,"xb2":6,"ra":"K(1)=7","rb":"t=2 eller t=6"},
    "handel":{"F":"G","xv":"v","xu":"veckor","yu":"","h":8,"s":2,"K":25,"xl":2,"yl":50,"xmax":16,"ymax":450,"xa":2,"ya":175,"yb":300,"xb1":4,"xb2":12,"ra":"G(2)=175","rb":"v=4 eller v=12"},
    "hotell":{"F":"C","xv":"v","xu":"veckor","yu":"","h":8,"s":2,"K":15,"xl":2,"yl":30,"xmax":16,"ymax":270,"xa":2,"ya":105,"yb":180,"xb1":4,"xb2":12,"ra":"C(2)=105","rb":"v=4 eller v=12"},
    "industri":{"F":"η","xv":"q","xu":"l/s","yu":"%","h":8,"s":2,"K":5,"xl":2,"yl":10,"xmax":16,"ymax":90,"xa":2,"ya":35,"yb":60,"xb1":4,"xb2":12,"ra":"η(2)=35","rb":"q=4 eller q=12"},
    "natur":{"F":"T","xv":"v","xu":"veckor","yu":"kg","h":12,"s":3,"K":5,"xl":6,"yl":10,"xmax":24,"ymax":90,"xa":3,"ya":35,"yb":60,"xb1":6,"xb2":18,"ra":"T(3)=35","rb":"v=6 eller v=18"},
    "restaurang":{"F":"G","xv":"t","xu":"h","yu":"","h":2,"s":0.5,"K":5,"xl":1,"yl":10,"xmax":4,"ymax":90,"xa":0.5,"ya":35,"yb":60,"xb1":1,"xb2":3,"ra":"G(0,5)=35","rb":"t=1 eller t=3"},
    "vvs":{"F":"V","xv":"t","xu":"h","yu":"l","h":4,"s":1,"K":50,"xl":1,"yl":100,"xmax":8,"ymax":900,"xa":1,"ya":350,"yb":600,"xb1":2,"xb2":6,"ra":"V(1)=350","rb":"t=2 eller t=6"},
    "vard":{"F":"C","xv":"t","xu":"h","yu":"mg/l","h":4,"s":1,"K":0.5,"xl":1,"yl":1,"xmax":8,"ymax":9,"xa":1,"ya":3.5,"yb":6,"xb1":2,"xb2":6,"ra":"C(1)=3,5","rb":"t=2 eller t=6"}
  };
  var PROPORTION = {
    "standard":{"x1":"250","y1":"37,5","k":"0,15","x3":"400","y3":"60","ku":"kr/g","sv":"Svar: 60 kr","kbet":"Godiset kostar 0,15 kr per gram."},
    "barn":{"x1":"8","y1":"360","k":"45","x3":"22","y3":"990","ku":"kr/barn","sv":"Svar: 990 kr","kbet":"Entrén kostar 45 kr per barn."},
    "bygg":{"x1":"12","y1":"18","k":"1,5","x3":"30","y3":"45","ku":"kg/m^2","sv":"Svar: 45 kg","kbet":"Det går åt 1,5 kg fix per kvadratmeter."},
    "el":{"x1":"3","y1":"6","k":"2","x3":"7,5","y3":"15","ku":"kWh/h","sv":"Svar: 15 kWh","kbet":"Fläkten använder 2 kWh per timme, alltså effekten 2 kW."},
    "fordon":{"x1":"300","y1":"105","k":"0,35","x3":"840","y3":"294","ku":"l/km","sv":"Svar: 294 l","kbet":"Lastbilen drar 0,35 liter per kilometer."},
    "frisor":{"x1":"40","y1":"60","k":"1,5","x3":"70","y3":"105","ku":"","sv":"Svar: 105 ml","kbet":"Det ska vara 1,5 ml oxidant för varje ml färg."},
    "handel":{"x1":"0,4","y1":"76","k":"190","x3":"1,3","y3":"247","ku":"kr/kg","sv":"Svar: 247 kr","kbet":"Osten kostar 190 kr per kilogram."},
    "hotell":{"x1":"150","y1":"1 740","k":"11,6","x3":"400","y3":"4 640","ku":"kr/euro","sv":"Svar: 4 640 kr","kbet":"En euro kostar 11,60 kr."},
    "industri":{"x1":"2,5","y1":"330","k":"132","x3":"7,5","y3":"990","ku":"st/h","sv":"Svar: 990 st","kbet":"Maskinen tillverkar 132 detaljer per timme."},
    "natur":{"x1":"3","y1":"540","k":"180","x3":"8,5","y3":"1 530","ku":"kg/ha","sv":"Svar: 1 530 kg","kbet":"Det går åt 180 kg utsäde per hektar."},
    "restaurang":{"x1":"12","y1":"1,8","k":"0,15","x3":"70","y3":"10,5","ku":"kg/portion","sv":"Svar: 10,5 kg","kbet":"Det går åt 0,15 kg potatis per portion."},
    "vvs":{"x1":"3","y1":"36","k":"12","x3":"8,5","y3":"102","ku":"l/min","sv":"Svar: 102 l","kbet":"Kranen ger 12 liter per minut."},
    "vard":{"x1":"12","y1":"180","k":"15","x3":"18","y3":"270","ku":"mg/kg","sv":"Svar: 270 mg","kbet":"Barnet ska få 15 mg per kilogram kroppsvikt."}
  };

  /* ======== Kapitel 6: koordinatsystem och funktioner (ma1a-6.1 till 6.4).
   * Graferna ritas med mkAxes på papperets rutnät (27 px per ruta, ett
   * skalsteg per ruta). En graf som är GIVEN i uppgiften står färdig från
   * början (forritad), en graf som eleven ska rita dras med pennan. */

  /* Rutor uppifrån: grafens överkant hålls under y = 189, så att pilspetsen
   * och axelnamnet går fria från inställningsrutans mobilzon. */
  function k6oy(ny) { return Math.ceil((189 + ny * 27) / 27) * 27; }
  function k6steg(a, b, s) {
    var v = [], i;
    for (i = a; i <= b + 1e-9; i += s) v.push(Math.round(i * 1e6) / 1e6);
    return v;
  }
  /* Axelnamnens enheter: x-enheten under pilspetsen, y-namnets fortsättning
   * till höger om y-axelns beteckning. */
  function k6namn(T, F, A, o) {
    var x1 = A.X(o.xmax) + 0.85 * A.u, y0 = A.Y(o.ymax) - 0.85 * A.u;
    if (o.xn) T.str(o.xn, x1 + 4 - T.adv(o.xn, 0.45), A.oy + 30 + 0.62 * F, null, 0.45);
    if (o.yn) T.str(o.yn, A.ox + 11 + T.adv(o.ylab, 0.6), y0 + 6, null, 0.6);
  }
  function k6axlar(T, F, o) {
    var A = V.mkAxes(T, F, { ox: o.ox || 108, oy: o.oy, u: 27, xsc: o.xsc, ysc: o.ysc,
      xmin: o.xmin || 0, xmax: o.xmax, ymin: o.ymin || 0, ymax: o.ymax, xlab: o.xlab, ylab: o.ylab });
    A.rita = function () {
      A.axes();
      A.ticks(k6steg(o.xsc, o.xmax, o.xsc), k6steg(o.ysc, o.ymax, o.ysc), o.xt, o.yt);
      k6namn(T, F, A, o);
    };
    return A;
  }
  function k6ring(T, A, x0, x1, yv) {
    var cx = (A.X(x0) + A.X(x1)) / 2, rx = (A.X(x1) - A.X(x0)) / 2 + 12;
    T.acts.push({ kind: 'stroke', pts: V.ringPts(cx, A.Y(yv), rx, 12), color: V.BLUE });
  }
  /* Svar över flera rader: varje rad börjar vid vänsterkanten (padL),
   * sista raden stryks under. */
  function k6svarRader(T, rader, x, y, F) {
    var xe;
    rader.forEach(function (r, i) {
      if (i) y += 2.0 * F;
      xe = T.str(r, x, y);
    });
    T.underline(xe, y);
    T.stepEnd();
    return y;
  }

  /* -------- koordinater (ma1a-6.1 ex 1). Ingen variant. Figuren är given. */
  window.HANDSKRIFT.registrera('ma1a-koordinater', function (cfg, F) {
    var T = V.mathTools(F), acts = T.acts, padL = T.padL, y;
    var tanke = V.mkTanke(T);
    var P = [['A', 4, 3], ['B', -3, 2], ['C', -2, -3], ['D', 0, -4]];
    var A = V.mkAxes(T, F, { ox: 189, oy: 324, u: 27, xmin: -5, xmax: 5, ymin: -5, ymax: 5 });
    V.forritad(T, function () {
      A.axes();
      /* B:s och C:s hjälplinjer går genom skaltalen 2 och −2: de knuffas undan */
      A.ticks(V.heltal(-5, 5), V.heltal(-5, 5), [-4, -2, 2, 4], [-4, -2, 2, 4], { x: { '-2': -13 }, y: { 2: [0, -11] } });
      P.forEach(function (p) { A.dot(p[1], p[2]); A.tag(p[1], p[2], p[0], 7, -7); });
    });
    tanke(A.Y(-5) + 30, [
      [['Från origo går jag först i']],
      [['x-led och sedan i y-led.']]
    ], 0);
    y = 230;
    P.forEach(function (p) {
      A.guides(p[1], p[2]);
      T.pause(150);
      T.str(p[0] + ' (' + V.tusen(p[1]) + ', ' + V.tusen(p[2]) + ')', 420, y);
      T.stepEnd();
      y += 2.4 * F;
    });
    y = A.Y(-5) + 2.6 * F;
    y = k6svarRader(T, ['Svar: A (4, 3), B (-3, 2),', 'C (-2, -3) och D (0, -4)'], padL, y, F);
    return { acts: acts, contentW: 660, lastBase: y + 0.9 * F, padL: padL };
  });

  /* -------- läs av en graf (ma1a-6.1 ex 2). 13 varianter, figuren given. */
  window.HANDSKRIFT.registrera('ma1a-avlasgraf', function (cfg, F) {
    var d = variant(AVLAS, cfg);
    var T = V.mathTools(F), acts = T.acts, padL = T.padL, y, xx;
    var tanke = V.mkTanke(T);
    var ny = Math.round(d.ymax / d.ystep);
    var A = k6axlar(T, F, { oy: k6oy(ny), xsc: d.xstep, ysc: d.ystep, xmax: d.xmax, ymax: d.ymax,
      xlab: d.xv, ylab: d.yv, xt: k6steg(d.xl, d.xmax, d.xl), yt: k6steg(d.yl, d.ymax, d.yl),
      xn: '(' + d.xu + ')', yn: ' (' + d.yu + ')' });
    V.forritad(T, function () {
      A.rita();
      /* styckvis rät graf: varje del dras rak, utan avrundade hörn */
      for (var i = 0; i + 1 < d.pts.length; i++)
        A.rule([A.X(d.pts[i][0]), A.Y(d.pts[i][1])], [A.X(d.pts[i + 1][0]), A.Y(d.pts[i + 1][1])], V.BLUE);
    });
    var gb = A.oy + 1.9 * F;
    tanke(gb, [
      [['a) Från ' + d.xv + '=' + V.tusen(d.a[0]) + ' går jag rakt']],
      [['upp till grafen och sedan']],
      [['vågrätt in till ' + d.yv + '-axeln.']]
    ], 0);
    A.guides(d.a[0], d.a[1]);
    T.pause(200);
    y = gb + 2.0 * F;
    xx = T.str('a) ', padL, y);
    T.str(d.ra, xx, y);
    T.stepEnd();
    y += 2.2 * F;
    k1svar(T, d.sa, padL, y);

    tanke(y, [
      [['b) Nu är ' + d.yv + '=' + V.tusen(d.b[1]) + ' känt. Jag går']],
      [['vågrätt in till grafen och']],
      [['sedan rakt ned.']]
    ]);
    A.guides(d.b[0], d.b[1]);
    T.pause(200);
    y += 3.0 * F;
    xx = T.str('b) ', padL, y);
    T.str(d.rb, xx, y);
    T.stepEnd();
    y += 2.2 * F;
    k1svar(T, d.sb, padL, y);

    var niva = d.pts.filter(function (p) { return p[0] === d.c[0]; })[0][1];
    tanke(y, [
      [['c) Här är grafen vågrät:']],
      [[d.yv + ' ändras inte fast tiden går.']]
    ]);
    k6ring(T, A, d.c[0], d.c[1], niva);
    T.pause(200);
    y += 3.0 * F;
    T.str('c) Grafen är vågrät', padL, y);
    T.stepEnd();
    y += 2.2 * F;
    k1svar(T, d.sc, padL, y);
    return { acts: acts, contentW: 660, lastBase: y + 0.9 * F, padL: padL };
  });

  /* -------- välj graf (ma1a-6.1 ex 3). Graferna står i uppgiften och
   * ritas inte av (rita bara av det som behövs). */
  window.HANDSKRIFT.registrera('ma1a-valjgraf', function (cfg, F) {
    var T = V.mathTools(F), acts = T.acts, padL = T.padL, y;
    var tanke = V.mkTanke(T);
    tanke(20, [
      [['När Sara står still ändras']],
      [['inte sträckan.']]
    ], 0);
    y = 200;
    k1rubrik(T, 'Står still: s ändras inte', padL, y, F);
    T.str('Vågrät del: B eller C', padL, y);
    T.stepEnd();
    tanke(y, [
      [['Fortare betyder att sträckan']],
      [['ökar snabbare: brantare graf.']]
    ]);
    y += 3.6 * F;
    k1rubrik(T, 'Fortare sist: brantare sist', padL, y, F);
    T.str('B är brantare sist', padL, y);
    T.stepEnd();
    y += 2.6 * F;
    k1svar(T, 'Svar: Graf B', padL, y);
    return { acts: acts, contentW: 620, lastBase: y + 0.9 * F, padL: padL };
  });

  /* -------- formel, tabell och graf (ma1a-6.2 ex 1). 13 varianter.
   * Grafen ska ritas: axlar, punkter och linjen med linjal. */
  window.HANDSKRIFT.registrera('ma1a-funktion', function (cfg, F) {
    var d = variant(FUNKTION, cfg);
    var T = V.mathTools(F), acts = T.acts, padL = T.padL, y, xx;
    var tanke = V.mkTanke(T);
    tanke(20, [
      [['Grundavgiften betalas en gång.']],
      [['Det andra beloppet för varje']],
      [['enhet: gånger x.']]
    ], 0);
    y = 200;
    xx = T.str('a) ', padL, y);
    T.str(d.f, xx, y);
    T.stepEnd();
    y += 2.2 * F;
    k1svar(T, 'Svar: ' + d.f, padL, y);

    tanke(y, [
      [['b) Jag väljer några x och']],
      [['räknar ut y med formeln.']]
    ]);
    y += 3.2 * F;
    T.str('b) y=' + V.tusen(d.a) + '+' + V.tusen(d.b) + '·' + V.tusen(d.xs[1]) + '=' + V.tusen(d.ys[1]), padL, y);
    T.stepEnd();
    y += 2.8 * F;
    y = k6tabell(T, F, 'x', 'y', d.xs.map(V.tusen), d.ys.map(V.tusen), y);

    tanke(y, [
      [['Nu prickar jag in punkterna']],
      [['och drar en linje genom dem.']]
    ]);
    var xmax = d.xs[4] + d.xstepT, ny = Math.round(d.ymax / d.ystep);
    var oy = Math.ceil((y + 2.6 * F + ny * 27) / 27) * 27;
    var A = k6axlar(T, F, { oy: oy, xsc: d.xstepT, ysc: d.ystep, xmax: xmax, ymax: d.ymax,
      xlab: 'x', ylab: 'y', xt: d.xs.slice(1), yt: k6steg(d.yl, d.ymax, d.yl),
      xn: '(' + d.xu + ')', yn: ' (' + d.yu + ')' });
    A.rita();
    T.stepEnd();
    d.xs.forEach(function (x, i) { A.dot(x, d.ys[i], V.BLUE); T.pause(120); });
    T.stepEnd();
    A.linjal([A.X(0), A.Y(d.a)], [A.X(d.xs[4]), A.Y(d.ys[4])], V.BLUE);
    T.stepEnd();
    return { acts: acts, contentW: 660, lastBase: A.oy + 2.4 * F, padL: padL };
  });

  /* Värdetabell med mätta kolumner, i något mindre skrift (0,8) så att fem
   * fyrsiffriga värden ryms före pilzonen. */
  function k6tabell(T, F, r1, r2, v1, v2, y) {
    var padL = T.padL, sc = 0.8, luft = 0.9 * F;
    var x0 = padL + Math.max(T.adv(r1, sc), T.adv(r2, sc)) + luft;
    var xs = [], x = x0;
    v1.forEach(function (s, i) { xs.push(x); x += Math.max(T.adv(s, sc), T.adv(v2[i], sc)) + luft; });
    T.str(r1, padL, y, null, sc);
    v1.forEach(function (s, i) { T.str(s, xs[i], y, null, sc); });
    T.stepEnd();
    y += 2.0 * F;
    T.str(r2, padL, y, null, sc);
    v2.forEach(function (s, i) { T.str(s, xs[i], y, null, sc); });
    T.stepEnd();
    return y;
  }

  /* -------- är y en funktion av x? (ma1a-6.2 ex 2). Ingen variant. */
  window.HANDSKRIFT.registrera('ma1a-arfunktion', function (cfg, F) {
    var T = V.mathTools(F), acts = T.acts, padL = T.padL, y;
    var tanke = V.mkTanke(T);
    tanke(20, [
      [['Samma x får bara ge ett y.']],
      [['Jag letar efter ett x som']],
      [['står två gånger.']]
    ], 0);
    y = 200;
    k1rubrik(T, 'Samma x ska ge ett enda y', padL, y, F);
    T.str('a) x=2 ger y=5 och y=7', padL, y);
    T.stepEnd();
    y += 2.4 * F;
    k1svar(T, 'Svar: Nej, y är inte en funktion av x', padL, y);
    tanke(y, [
      [['Här står varje x en gång.']],
      [['Samma y två gånger går bra.']]
    ]);
    y += 3.6 * F;
    T.str('b) Varje x ger ett enda y', padL, y);
    T.stepEnd();
    y += 2.4 * F;
    k1svar(T, 'Svar: Ja, y är en funktion av x', padL, y);
    return { acts: acts, contentW: 620, lastBase: y + 0.9 * F, padL: padL };
  });

  /* -------- temperaturen under en dag (ma1a-6.2 ex 3). Ingen variant.
   * a) Grafen ritas, b) är en beskrivning med ord. */
  window.HANDSKRIFT.registrera('ma1a-temptabell', function (cfg, F) {
    var T = V.mathTools(F), acts = T.acts, padL = T.padL, y;
    var tanke = V.mkTanke(T);
    var P = [[6, 4], [9, 10], [12, 16], [15, 14], [18, 8]];
    tanke(20, [
      [['a) Klockslaget på den vågräta']],
      [['axeln, temperaturen på den']],
      [['lodräta.']]
    ], 0);
    var A = k6axlar(T, F, { oy: k6oy(9), xsc: 1.5, ysc: 2, xmax: 18, ymax: 18,
      xlab: ' ', ylab: 'T', xt: k6steg(3, 18, 3), yt: k6steg(2, 18, 2), xn: 'Klockan', yn: ' (°C)' });
    A.rita();
    T.stepEnd();
    P.forEach(function (p) { A.dot(p[0], p[1], V.BLUE); T.pause(120); });
    T.stepEnd();
    for (var i = 0; i < 4; i++) A.linjal([A.X(P[i][0]), A.Y(P[i][1])], [A.X(P[i + 1][0]), A.Y(P[i + 1][1])], V.BLUE);
    T.stepEnd();
    y = A.oy + 1.9 * F;
    tanke(y, [
      [['b) Grafen stiger till klockan 12']],
      [['och sjunker sedan.']]
    ], 0);
    y += 2.6 * F;
    k1rubrik(T, 'b) Beskriver grafen med ord', padL, y, F);
    y = k6svarRader(T, ['Svar: Temperaturen stiger från 4 °C', 'klockan 6 till 16 °C klockan 12.',
      'Sedan sjunker den till 8 °C', 'klockan 18.'], padL, y, F);
    return { acts: acts, contentW: 660, lastBase: y + 0.9 * F, padL: padL };
  });

  /* -------- funktionsvärden (ma1a-6.3 ex 1). Båda redovisningslägena i c. */
  window.HANDSKRIFT.registrera('ma1a-funkvarde', function (cfg, F) {
    var T = V.mathTools(F), acts = T.acts, padL = T.padL, y;
    var tanke = V.mkTanke(T), vagg = !!cfg.vagg, ekvOp = V.mkEkvOp(T, vagg);
    tanke(20, [
      [['f(2) betyder: sätt in 2']],
      [['i stället för x.']]
    ], 0);
    y = 250;
    T.str('a) f(2)=4·2-3=8-3=5', padL, y);
    T.stepEnd();
    y += 2.2 * F;
    k1svar(T, 'Svar: f(2)=5', padL, y);
    tanke(y, [
      [['Negativt tal: parentes runt.']]
    ]);
    y += 3.0 * F;
    T.str('b) f(-1)=4·(-1)-3=-4-3=-7', padL, y);
    T.stepEnd();
    y += 2.2 * F;
    k1svar(T, 'Svar: f(-1)=-7', padL, y);
    tanke(y, [
      [['c) Nu är funktionsvärdet känt']],
      [['och x söks: en ekvation.']]
    ]);
    y += 3.6 * F;
    k1rubrik(T, 'c) f(x)=9 betyder att', padL, y, F);
    var xw = padL + T.adv('4x-3=9') + 0.9 * F;
    T.str('4x-3=9', padL, y);
    T.stepEnd();
    y = ekvOp(y, '+3', xw, '4x-3=9');
    T.str('4x=12', padL, y);
    T.stepEnd();
    y = ekvOp(y, '/4', xw, '4x=12');
    T.str('x=3', padL, y);
    T.stepEnd();
    y += 2.4 * F;
    k1svar(T, 'Svar: x=3', padL, y);
    return { acts: acts, contentW: 620, lastBase: y + 0.9 * F, padL: padL, ekvval: 1 };
  });

  /* -------- grafisk lösning (ma1a-6.3 ex 2). 13 varianter, figuren given.
   * f = K·(16 − ((x − h)/s)²), samma funktion som uppgiftens figur. */
  window.HANDSKRIFT.registrera('ma1a-grafisk', function (cfg, F) {
    var d = variant(GRAFISK, cfg);
    var T = V.mathTools(F), acts = T.acts, padL = T.padL, y, xx;
    var tanke = V.mkTanke(T);
    var fn = function (x) { var t = (x - d.h) / d.s; return d.K * (16 - t * t); };
    var A = k6axlar(T, F, { oy: k6oy(18), xsc: d.s / 2, ysc: d.K, xmax: d.xmax, ymax: d.ymax,
      xlab: d.xv, ylab: d.F, xt: k6steg(d.xl, d.xmax, d.xl), yt: k6steg(d.yl, d.ymax - d.K, d.yl),
      xn: '(' + d.xu + ')', yn: '(' + d.xv + ')' + (d.yu ? ' (' + d.yu + ')' : '') });
    V.forritad(T, function () {
      A.rita();
      A.curve(fn, 0, d.xmax, V.BLUE);
    });
    var gb = A.oy + 1.9 * F;
    tanke(gb, [
      [['a) ' + d.F + '(' + V.tusen(d.xa) + ') är grafens höjd']],
      [['där ' + d.xv + '=' + V.tusen(d.xa) + '.']]
    ], 0);
    A.guides(d.xa, d.ya);
    T.pause(200);
    y = gb + 2.0 * F;
    xx = T.str('a) ', padL, y);
    T.str(d.ra, xx, y);
    T.stepEnd();
    y += 2.2 * F;
    k1svar(T, 'Svar: ' + d.ra, padL, y);
    tanke(y, [
      [['b) Från ' + V.tusen(d.yb) + ' vågrätt in.']],
      [['Linjen träffar grafen två gånger.']]
    ]);
    A.guides(d.xb2, d.yb);
    A.guides(d.xb1, d.yb);
    A.dot(d.xb1, d.yb, V.BLUE);
    A.dot(d.xb2, d.yb, V.BLUE);
    T.pause(200);
    y += 3.0 * F;
    xx = T.str('b) ', padL, y);
    T.str(d.rb, xx, y);
    T.stepEnd();
    y += 2.2 * F;
    k1svar(T, 'Svar: ' + d.rb, padL, y);
    return { acts: acts, contentW: 660, lastBase: y + 0.9 * F, padL: padL };
  });

  /* -------- kostnaden för en lokal (ma1a-6.3 ex 3). Båda redovisningslägena. */
  window.HANDSKRIFT.registrera('ma1a-lokalkost', function (cfg, F) {
    var T = V.mathTools(F), acts = T.acts, padL = T.padL, y;
    var tanke = V.mkTanke(T), vagg = !!cfg.vagg, ekvOp = V.mkEkvOp(T, vagg);
    tanke(20, [
      [['K(40): sätt in 40 i stället']],
      [['för x.']]
    ], 0);
    y = 250;
    T.str('a) K(40)=1 200+85·40', padL, y);
    T.stepEnd();
    y += 2.4 * F;
    T.str('K(40)=1 200+3 400=4 600', padL, y);
    T.stepEnd();
    y += 2.2 * F;
    k1svar(T, 'Svar: 4 600 kr för 40 gäster', padL, y);
    tanke(y, [
      [['Talet i parentesen är antalet']],
      [['gäster, värdet är kostnaden.']]
    ]);
    y += 3.4 * F;
    k1rubrik(T, 'b) Talet i parentesen är antalet gäster', padL, y, F);
    k1svar(T, 'Svar: 20 gäster kostar 2 900 kr', padL, y);
    tanke(y, [
      [['c) Nu är kostnaden känd och']],
      [['x söks: en ekvation.']]
    ]);
    y += 3.6 * F;
    k1rubrik(T, 'c) K(x)=5 450 betyder att', padL, y, F);
    var xw = padL + T.adv('1 200+85x=5 450') + 0.9 * F;
    T.str('1 200+85x=5 450', padL, y);
    T.stepEnd();
    y = ekvOp(y, '-1 200', xw, '1 200+85x=5 450');
    T.str('85x=4 250', padL, y);
    T.stepEnd();
    y = ekvOp(y, '/85', xw, '85x=4 250');
    T.str('x=50', padL, y);
    T.stepEnd();
    y += 2.4 * F;
    k1svar(T, 'Svar: 50 gäster', padL, y);
    return { acts: acts, contentW: 620, lastBase: y + 0.9 * F, padL: padL, ekvval: 1 };
  });

  /* -------- är det proportionellt? (ma1a-6.4 ex 1). Ingen variant. */
  function k6kvoter(T, par, x, y) {
    par.forEach(function (p, i) {
      x = T.fracH(p[0], p[1], x, y);
      x = T.str('=' + p[2], x, y);
      if (i < par.length - 1) x += 0.9 * T.F;
    });
    T.stepEnd();
  }
  window.HANDSKRIFT.registrera('ma1a-arprop', function (cfg, F) {
    var T = V.mathTools(F), acts = T.acts, padL = T.padL, y, xx;
    var tanke = V.mkTanke(T);
    T.F = F;
    tanke(20, [
      [['Jag räknar kvoten y/x för']],
      [['varje par. Samma kvot varje']],
      [['gång: proportionellt.']]
    ], 0);
    y = 220;
    xx = T.str('a) ', padL, y);
    k6kvoter(T, [['6', '2', '3'], ['12', '4', '3'], ['18', '6', '3'], ['24', '8', '3']], xx, y);
    y += 2.6 * F;
    T.str('Kvoten är alltid 3: y=3x', padL, y);
    T.stepEnd();
    y += 2.4 * F;
    k1svar(T, 'Svar: Ja, y är proportionell mot x', padL, y);
    tanke(y, [
      [['Redan de två första kvoterna']],
      [['skiljer sig åt.']]
    ]);
    y += 3.8 * F;
    xx = T.str('b) ', padL, y);
    k6kvoter(T, [['5', '1', '5'], ['8', '2', '4']], xx, y);
    y += 2.6 * F;
    T.str('Kvoterna är olika', padL, y);
    T.stepEnd();
    y += 2.4 * F;
    y = k6svarRader(T, ['Svar: Nej, y är inte proportionell', 'mot x'], padL, y, F);
    return { acts: acts, contentW: 620, lastBase: y + 0.9 * F, padL: padL };
  });

  /* -------- från ett par till en formel (ma1a-6.4 ex 2). 13 varianter. */
  window.HANDSKRIFT.registrera('ma1a-prop', function (cfg, F) {
    var d = variant(PROPORTION, cfg);
    var T = V.mathTools(F), acts = T.acts, padL = T.padL, y, xx;
    var tanke = V.mkTanke(T);
    tanke(20, [
      [['a) k är kvoten y/x för']],
      [['det kända paret.']]
    ], 0);
    y = 210;
    xx = T.str('a) k=', padL, y);
    xx = T.fracH(d.y1, d.x1, xx, y);
    T.str('=' + d.k, xx, y);
    T.stepEnd();
    y += 2.6 * F;
    k1svar(T, 'Svar: k=' + d.k + (d.ku ? ' ' + d.ku : ''), padL, y);
    tanke(y, [
      [['b) En proportionalitet']],
      [['skrivs y=k·x.']]
    ]);
    y += 3.0 * F;
    T.str('b) y=' + d.k + 'x', padL, y);
    T.stepEnd();
    y += 2.2 * F;
    k1svar(T, 'Svar: y=' + d.k + 'x', padL, y);
    tanke(y, [
      [['c) Jag sätter in x=' + d.x3 + '.']]
    ]);
    y += 3.0 * F;
    T.str('c) y=' + d.k + '·' + d.x3 + '=' + d.y3, padL, y);
    T.stepEnd();
    y += 2.2 * F;
    k1svar(T, d.sv, padL, y);
    return { acts: acts, contentW: 620, lastBase: y + 0.9 * F, padL: padL };
  });

  /* -------- läs av proportionaliteten (ma1a-6.4 ex 3). Ingen variant.
   * Grafen (y = 25x för 0 ≤ x ≤ 8) står i uppgiften och är given. */
  window.HANDSKRIFT.registrera('ma1a-propgraf', function (cfg, F) {
    var T = V.mathTools(F), acts = T.acts, padL = T.padL, y, xx;
    var tanke = V.mkTanke(T);
    var A = k6axlar(T, F, { oy: k6oy(8), xsc: 1, ysc: 25, xmax: 8, ymax: 200,
      xlab: 'x', ylab: 'y', xt: k6steg(1, 8, 1), yt: k6steg(50, 200, 50), xn: '(kg)', yn: ' (kr)' });
    V.forritad(T, function () {
      A.rita();
      A.rule([A.X(0), A.Y(0)], [A.X(8), A.Y(200)], V.BLUE);
    });
    var gb = A.oy + 1.9 * F;
    tanke(gb, [
      [['a) Linjen är rät och börjar']],
      [['i origo.']]
    ], 0);
    T.acts.push({ kind: 'stroke', pts: V.ringPts(A.X(0), A.Y(0), 12, 12), color: V.BLUE });
    T.pause(200);
    y = gb + 2.6 * F;
    k1rubrik(T, 'a) Rät linje som börjar i origo', padL, y, F);
    y = k6svarRader(T, ['Svar: Grafen är en rät linje som', 'går genom origo'], padL, y, F);
    tanke(y, [
      [['b) Linjen går genom ett hörn']],
      [['i rutnätet vid x=4, y=100.']]
    ]);
    A.guides(4, 100);
    A.dot(4, 100, V.BLUE);
    T.pause(200);
    y += 3.4 * F;
    xx = T.str('b) k=', padL, y);
    xx = T.fracH('100', '4', xx, y);
    T.str('=25', xx, y);
    T.stepEnd();
    y += 2.6 * F;
    k1svar(T, 'Svar: k=25 kr/kg och y=25x', padL, y);
    tanke(y, [
      [['c) Jag sätter in x=7.']]
    ]);
    y += 3.0 * F;
    T.str('c) y=25·7=175', padL, y);
    T.stepEnd();
    y += 2.2 * F;
    k1svar(T, 'Svar: 175 kr', padL, y);
    return { acts: acts, contentW: 660, lastBase: y + 0.9 * F, padL: padL };
  });

  /* ===== slut etapp 10 ===== */
  /* ===== ma1a-6.5 till 6.7 (etapp 11) ===== */
  /* Tabellerna för ma1a-6.5 är genererade tillsammans med textlösningarna (samma tal). */
  var TVAPUNKT = {
    "standard":{"x1":"3","y1":"1 346","x2":"8","y2":"3 091","dx":"5","dy":"1 745","k":"349","prod":"1 047","m":"299","sa":"Svar: 349 kr per månad","sb":"Svar: 299 kr","f":"y=349x+299"},
    "barn":{"x1":"12","y1":"1 340","x2":"20","y2":"1 900","dx":"8","dy":"560","k":"70","prod":"840","m":"500","sa":"Svar: 70 kr per mil","sb":"Svar: 500 kr","f":"y=70x+500"},
    "bygg":{"x1":"2","y1":"3 900","x2":"5","y2":"7 650","dx":"3","dy":"3 750","k":"1 250","prod":"2 500","m":"1 400","sa":"Svar: 1 250 kr per dag","sb":"Svar: 1 400 kr","f":"y=1 250x+1 400"},
    "el":{"x1":"2","y1":"1 390","x2":"5","y2":"2 680","dx":"3","dy":"1 290","k":"430","prod":"860","m":"530","sa":"Svar: 430 kr per timme","sb":"Svar: 530 kr","f":"y=430x+530"},
    "fordon":{"x1":"80","y1":"2 600","x2":"200","y2":"4 400","dx":"120","dy":"1 800","k":"15","prod":"1 200","m":"1 400","sa":"Svar: 15 kr per km","sb":"Svar: 1 400 kr","f":"y=15x+1 400"},
    "frisor":{"x1":"120","y1":"10 800","x2":"150","y2":"12 000","dx":"30","dy":"1 200","k":"40","prod":"4 800","m":"6 000","sa":"Svar: 40 kr per kund","sb":"Svar: 6 000 kr","f":"y=40x+6 000"},
    "handel":{"x1":"40","y1":"25 400","x2":"65","y2":"28 400","dx":"25","dy":"3 000","k":"120","prod":"4 800","m":"20 600","sa":"Svar: 120 kr per abonnemang","sb":"Svar: 20 600 kr","f":"y=120x+20 600"},
    "hotell":{"x1":"20","y1":"13 400","x2":"35","y2":"19 400","dx":"15","dy":"6 000","k":"400","prod":"8 000","m":"5 400","sa":"Svar: 400 kr per deltagare","sb":"Svar: 5 400 kr","f":"y=400x+5 400"},
    "industri":{"x1":"200","y1":"9 500","x2":"500","y2":"17 000","dx":"300","dy":"7 500","k":"25","prod":"5 000","m":"4 500","sa":"Svar: 25 kr per detalj","sb":"Svar: 4 500 kr","f":"y=25x+4 500"},
    "natur":{"x1":"3","y1":"9 300","x2":"7","y2":"18 500","dx":"4","dy":"9 200","k":"2 300","prod":"6 900","m":"2 400","sa":"Svar: 2 300 kr per hektar","sb":"Svar: 2 400 kr","f":"y=2 300x+2 400"},
    "restaurang":{"x1":"30","y1":"7 950","x2":"50","y2":"12 750","dx":"20","dy":"4 800","k":"240","prod":"7 200","m":"750","sa":"Svar: 240 kr per gäst","sb":"Svar: 750 kr","f":"y=240x+750"},
    "vvs":{"x1":"3","y1":"2 140","x2":"6","y2":"3 760","dx":"3","dy":"1 620","k":"540","prod":"1 620","m":"520","sa":"Svar: 540 kr per timme","sb":"Svar: 520 kr","f":"y=540x+520"},
    "vard":{"x1":"4","y1":"1 200","x2":"10","y2":"2 400","dx":"6","dy":"1 200","k":"200","prod":"800","m":"400","sa":"Svar: 200 kr per timme","sb":"Svar: 400 kr","f":"y=200x+400"}
  };
  var TARSLUT = {
    "standard":{"m":"640","k":"32","xb":"12","prod":"384","yb":"256","n":"20","per":"resa","f":"y=640-32x","sb":"Svar: 256 kr kvar","sc":"Svar: Efter 20 resor"},
    "barn":{"m":"4 800","k":"300","xb":"10","prod":"3 000","yb":"1 800","n":"16","per":"vecka","f":"y=4 800-300x","sb":"Svar: 1 800 kr kvar","sc":"Svar: Efter 16 veckor"},
    "bygg":{"m":"900","k":"12","xb":"40","prod":"480","yb":"420","n":"75","per":"timme","f":"y=900-12x","sb":"Svar: 420 liter kvar","sc":"Svar: Efter 75 timmar"},
    "el":{"m":"60","k":"0,15","xb":"200","prod":"30","yb":"30","n":"400","per":"km","f":"y=60-0,15x","sb":"Svar: 30 kWh kvar","sc":"Svar: 400 km"},
    "fordon":{"m":"600","k":"0,3","xb":"800","prod":"240","yb":"360","n":"2 000","per":"km","f":"y=600-0,3x","sb":"Svar: 360 liter kvar","sc":"Svar: 2 000 km"},
    "frisor":{"m":"1 000","k":"25","xb":"16","prod":"400","yb":"600","n":"40","per":"tvätt","f":"y=1 000-25x","sb":"Svar: 600 ml kvar","sc":"Svar: 40 tvättar"},
    "handel":{"m":"480","k":"24","xb":"8","prod":"192","yb":"288","n":"20","per":"dag","f":"y=480-24x","sb":"Svar: 288 st kvar","sc":"Svar: Efter 20 dagar"},
    "hotell":{"m":"1 200","k":"60","xb":"7","prod":"420","yb":"780","n":"20","per":"dag","f":"y=1 200-60x","sb":"Svar: 780 st kvar","sc":"Svar: Efter 20 dagar"},
    "industri":{"m":"1 500","k":"60","xb":"10","prod":"600","yb":"900","n":"25","per":"timme","f":"y=1 500-60x","sb":"Svar: 900 kg kvar","sc":"Svar: Efter 25 timmar"},
    "natur":{"m":"18","k":"0,6","xb":"12","prod":"7,2","yb":"10,8","n":"30","per":"dag","f":"y=18-0,6x","sb":"Svar: 10,8 ton kvar","sc":"Svar: Efter 30 dagar"},
    "restaurang":{"m":"25","k":"1,25","xb":"8","prod":"10","yb":"15","n":"20","per":"dag","f":"y=25-1,25x","sb":"Svar: 15 kg kvar","sc":"Svar: Efter 20 dagar"},
    "vvs":{"m":"3 000","k":"20","xb":"60","prod":"1 200","yb":"1 800","n":"150","per":"dygn","f":"y=3 000-20x","sb":"Svar: 1 800 liter kvar","sc":"Svar: Efter 150 dygn"},
    "vard":{"m":"1 000","k":"125","xb":"3","prod":"375","yb":"625","n":"8","per":"timme","f":"y=1 000-125x","sb":"Svar: 625 ml kvar","sc":"Svar: Efter 8 timmar"}
  };

  /* Tabellerna för ma1a-6.6 och 6.7 är genererade tillsammans med textlösningarna (samma tal). */
  var EXPMODELL = {
    "standard":{"C":"24 000","a":"1,02","aRad":"a=1+0,02=1,02","n":5,"vb":"26 498","eqb":"≈","x1":11,"v1":"29 841","e1":"≈","x2":12,"v2":"30 438","e2":"≈","sb":"Svar: Cirka 26 498 invånare","sc":"Svar: Efter 12 år","okar":1,"G":"30 000"},
    "barn":{"C":"350 000","a":"0,88","aRad":"a=1-0,12=0,88","n":3,"vb":"238 515","eqb":"≈","x1":4,"v1":"209 893","e1":"≈","x2":5,"v2":"184 706","e2":"≈","sb":"Svar: Cirka 238 515 kr","sc":"Svar: Efter 5 år","okar":0,"G":"200 000"},
    "bygg":{"C":"3 000 000","a":"1,05","aRad":"a=1+0,05=1,05","n":4,"vb":"3 646 519","eqb":"≈","x1":5,"v1":"3 828 845","e1":"≈","x2":6,"v2":"4 020 287","e2":"≈","sb":"Svar: Cirka 3 646 519 kr","sc":"Svar: Efter 6 år","okar":1,"G":"4 000 000"},
    "el":{"C":"75","a":"0,98","aRad":"a=1-0,02=0,98","n":5,"vb":"67,8","eqb":"≈","x1":11,"v1":"60,1","e1":"≈","x2":12,"v2":"58,9","e2":"≈","sb":"Svar: Cirka 67,8 kWh","sc":"Svar: Efter 12 år","okar":0,"G":"60"},
    "fordon":{"C":"180 000","a":"0,86","aRad":"a=1-0,14=0,86","n":2,"vb":"133 128","eqb":"=","x1":3,"v1":"114 490","e1":"≈","x2":4,"v2":"98 461","e2":"≈","sb":"Svar: Cirka 133 128 kr","sc":"Svar: Efter 4 år","okar":0,"G":"100 000"},
    "frisor":{"C":"80 000","a":"0,7","aRad":"a=1-0,30=0,7","n":3,"vb":"27 440","eqb":"=","x1":5,"v1":"13 446","e1":"≈","x2":6,"v2":"9 412","e2":"≈","sb":"Svar: 27 440 kr","sc":"Svar: Efter 6 år","okar":0,"G":"10 000"},
    "handel":{"C":"40 000","a":"1,1","aRad":"a=1+0,10=1,1","n":6,"vb":"70 862","eqb":"≈","x1":9,"v1":"94 318","e1":"≈","x2":10,"v2":"103 750","e2":"≈","sb":"Svar: Cirka 70 862 kr","sc":"Svar: Efter 10 månader","okar":1,"G":"100 000"},
    "hotell":{"C":"200","a":"1,15","aRad":"a=1+0,15=1,15","n":4,"vb":"350","eqb":"≈","x1":7,"v1":"532","e1":"≈","x2":8,"v2":"612","e2":"≈","sb":"Svar: Cirka 350 bokningar","sc":"Svar: Efter 8 månader","okar":1,"G":"600"},
    "industri":{"C":"2 000 000","a":"0,75","aRad":"a=1-0,25=0,75","n":3,"vb":"843 750","eqb":"=","x1":4,"v1":"632 813","e1":"≈","x2":5,"v2":"474 609","e2":"≈","sb":"Svar: 843 750 kr","sc":"Svar: Efter 5 år","okar":0,"G":"500 000"},
    "natur":{"C":"120","a":"1,3","aRad":"a=1+0,30=1,3","n":3,"vb":"264","eqb":"≈","x1":5,"v1":"446","e1":"≈","x2":6,"v2":"579","e2":"≈","sb":"Svar: Cirka 264 vildsvin","sc":"Svar: Efter 6 år","okar":1,"G":"500"},
    "restaurang":{"C":"200","a":"2","aRad":"a=2","n":5,"vb":"6 400","eqb":"=","x1":8,"v1":"51 200","e1":"=","x2":9,"v2":"102 400","e2":"=","sb":"Svar: 6 400 bakterier","sc":"Svar: Efter 9 timmar","okar":1,"G":"100 000"},
    "vvs":{"C":"20 000","a":"1,06","aRad":"a=1+0,06=1,06","n":4,"vb":"25 250","eqb":"≈","x1":6,"v1":"28 370","e1":"≈","x2":7,"v2":"30 073","e2":"≈","sb":"Svar: Cirka 25 250 kr","sc":"Svar: Efter 7 år","okar":1,"G":"30 000"},
    "vard":{"C":"40","a":"0,8","aRad":"a=1-0,20=0,8","n":3,"vb":"20,5","eqb":"≈","x1":6,"v1":"10,5","e1":"≈","x2":7,"v2":"8,4","e2":"≈","sb":"Svar: Cirka 20,5 mg/l","sc":"Svar: Efter 7 timmar","okar":0,"G":"10"}
  };
  var MODELLER = {
    "standard":{"C":"26 000","d":"700","a":"1,025","n1":4,"n2":10,"A1":"28 800","A2":"33 000","B1":"28 699","B2":"33 282","sb":"Svar: Jobb A","sc":"Svar: Jobb B"},
    "barn":{"C":"27 500","d":"750","a":"1,025","n1":4,"n2":10,"A1":"30 500","A2":"35 000","B1":"30 355","B2":"35 202","sb":"Svar: Jobb A","sc":"Svar: Jobb B"},
    "bygg":{"C":"31 000","d":"850","a":"1,025","n1":4,"n2":10,"A1":"34 400","A2":"39 500","B1":"34 218","B2":"39 683","sb":"Svar: Jobb A","sc":"Svar: Jobb B"},
    "el":{"C":"40","d":"6","a":"1,12","n1":3,"n2":8,"A1":"58","A2":"88","B1":"56","B2":"99","sb":"Svar: Prognos A","sc":"Svar: Prognos B"},
    "fordon":{"C":"30 000","d":"800","a":"1,025","n1":4,"n2":10,"A1":"33 200","A2":"38 000","B1":"33 114","B2":"38 403","sb":"Svar: Jobb A","sc":"Svar: Jobb B"},
    "frisor":{"C":"120","d":"15","a":"1,1","n1":2,"n2":6,"A1":"150","A2":"210","B1":"145","B2":"213","sb":"Svar: Prognos A","sc":"Svar: Prognos B"},
    "handel":{"C":"50 000","d":"6 000","a":"1,1","n1":3,"n2":8,"A1":"68 000","A2":"98 000","B1":"66 550","B2":"107 179","sb":"Svar: Prognos A","sc":"Svar: Prognos B"},
    "hotell":{"C":"8 000","d":"650","a":"1,07","n1":3,"n2":8,"A1":"9 950","A2":"13 200","B1":"9 800","B2":"13 745","sb":"Svar: Prognos A","sc":"Svar: Prognos B"},
    "industri":{"C":"400","d":"30","a":"1,07","n1":2,"n2":6,"A1":"460","A2":"580","B1":"458","B2":"600","sb":"Svar: Prognos A","sc":"Svar: Prognos B"},
    "natur":{"C":"150","d":"45","a":"1,2","n1":2,"n2":6,"A1":"240","A2":"420","B1":"216","B2":"448","sb":"Svar: Prognos A","sc":"Svar: Prognos B"},
    "restaurang":{"C":"27 000","d":"750","a":"1,025","n1":4,"n2":10,"A1":"30 000","A2":"34 500","B1":"29 803","B2":"34 562","sb":"Svar: Jobb A","sc":"Svar: Jobb B"},
    "vvs":{"C":"20 000","d":"900","a":"1,04","n1":3,"n2":10,"A1":"22 700","A2":"29 000","B1":"22 497","B2":"29 605","sb":"Svar: Prognos A","sc":"Svar: Prognos B"},
    "vard":{"C":"28 500","d":"750","a":"1,025","n1":4,"n2":10,"A1":"31 500","A2":"36 000","B1":"31 459","B2":"36 482","sb":"Svar: Jobb A","sc":"Svar: Jobb B"}
  };

  /* ======== Kapitel 6: linjära funktioner, exponentialfunktioner och
   * modeller (ma1a-6.5 till 6.7). Samma hjälpare som för 6.1–6.4. */

  /* -------- två värden → k, m och formel (ma1a-6.5 ex 1). 13 varianter. */
  window.HANDSKRIFT.registrera('ma1a-tvapunkt', function (cfg, F) {
    var d = variant(TVAPUNKT, cfg);
    var T = V.mathTools(F), acts = T.acts, padL = T.padL, y, xx;
    var tanke = V.mkTanke(T);
    tanke(20, [
      [['a) k är ändringen i y delad']],
      [['med ändringen i x.']]
    ], 0);
    y = 230;
    xx = T.str('a) k=', padL, y);
    T.fracH(d.y2 + '-' + d.y1, d.x2 + '-' + d.x1, xx, y);
    T.stepEnd();
    y += 3.0 * F;
    xx = T.str('=', padL, y);
    xx = T.fracH(d.dy, d.dx, xx, y);
    T.str('=' + d.k, xx, y);
    T.stepEnd();
    y += 2.8 * F;
    k1svar(T, d.sa, padL, y);
    tanke(y, [
      [['b) Från x=' + d.x1 + ' tillbaka till x=0']],
      [['minskar y med ' + d.x1 + '·' + d.k + '.']]
    ]);
    y += 3.6 * F;
    T.str('b) m=' + d.y1 + '-' + d.x1 + '·' + d.k, padL, y);
    T.stepEnd();
    y += 2.4 * F;
    T.str('m=' + d.y1 + '-' + d.prod + '=' + d.m, padL, y);
    T.stepEnd();
    y += 2.2 * F;
    k1svar(T, d.sb, padL, y);
    tanke(y, [
      [['c) Jag sätter in k och m']],
      [['i y=kx+m.']]
    ]);
    y += 3.6 * F;
    T.str('c) ' + d.f, padL, y);
    T.stepEnd();
    y += 2.2 * F;
    k1svar(T, 'Svar: ' + d.f, padL, y);
    return { acts: acts, contentW: 620, lastBase: y + 0.9 * F, padL: padL };
  });

  /* -------- läs av k och m (ma1a-6.5 ex 2). Ingen variant. Grafen
   * y = −2x + 6 för 0 ≤ x ≤ 3 står i uppgiften och är given. */
  window.HANDSKRIFT.registrera('ma1a-kmgraf', function (cfg, F) {
    var T = V.mathTools(F), acts = T.acts, padL = T.padL, y;
    var tanke = V.mkTanke(T);
    var A = k6axlar(T, F, { oy: k6oy(14), xsc: 0.5, ysc: 0.5, xmax: 4, ymax: 7,
      xlab: 'x', ylab: 'y', xt: k6steg(1, 4, 1), yt: k6steg(1, 7, 1) });
    V.forritad(T, function () {
      A.rita();
      A.rule([A.X(0), A.Y(6)], [A.X(3), A.Y(0)], V.BLUE);
    });
    var gb = A.oy + 1.9 * F;
    tanke(gb, [
      [['a) m är där linjen skär']],
      [['y-axeln.']]
    ], 0);
    T.acts.push({ kind: 'stroke', pts: V.ringPts(A.X(0), A.Y(6), 12, 12), color: V.BLUE });
    T.pause(200);
    y = gb + 2.6 * F;
    T.str('a) m=6', padL, y);
    T.stepEnd();
    y += 2.2 * F;
    k1svar(T, 'Svar: m=6', padL, y);
    tanke(y, [
      [['b) Ett steg åt höger: linjen']],
      [['går 2 steg nedåt.']]
    ]);
    A.stair(0, 6, 1, 4, '1', '-2', { pilar: true });
    T.pause(200);
    y += 3.4 * F;
    T.str('b) k=-2', padL, y);
    T.stepEnd();
    y += 2.2 * F;
    k1svar(T, 'Svar: k=-2', padL, y);
    tanke(y, [
      [['c) k och m i y=kx+m.']]
    ]);
    y += 3.0 * F;
    T.str('c) y=-2x+6', padL, y);
    T.stepEnd();
    y += 2.2 * F;
    k1svar(T, 'Svar: y=-2x+6', padL, y);
    return { acts: acts, contentW: 660, lastBase: y + 0.9 * F, padL: padL };
  });

  /* -------- när tar det slut? (ma1a-6.5 ex 3). 13 varianter. */
  window.HANDSKRIFT.registrera('ma1a-tarslut', function (cfg, F) {
    var d = variant(TARSLUT, cfg);
    var T = V.mathTools(F), acts = T.acts, padL = T.padL, y, xx;
    var tanke = V.mkTanke(T);
    tanke(20, [
      [['a) Startvärdet minskar lika']],
      [['mycket för varje ' + d.per + ': k är']],
      [['negativt.']]
    ], 0);
    y = 230;
    T.str('a) ' + d.f, padL, y);
    T.stepEnd();
    y += 2.2 * F;
    k1svar(T, 'Svar: ' + d.f, padL, y);
    tanke(y, [
      [['b) Jag sätter in x=' + d.xb + '.']]
    ]);
    y += 3.0 * F;
    T.str('b) y=' + d.m + '-' + d.k + '·' + d.xb, padL, y);
    T.stepEnd();
    y += 2.4 * F;
    T.str('y=' + d.m + '-' + d.prod + '=' + d.yb, padL, y);
    T.stepEnd();
    y += 2.2 * F;
    k1svar(T, d.sb, padL, y);
    tanke(y, [
      [['c) Slut när hela startvärdet']],
      [['är förbrukat.']]
    ]);
    y += 3.6 * F;
    xx = T.str('c) ', padL, y);
    xx = T.fracH(d.m, d.k, xx, y);
    T.str('=' + d.n, xx, y);
    T.stepEnd();
    y += 2.6 * F;
    k1svar(T, d.sc, padL, y);
    return { acts: acts, contentW: 620, lastBase: y + 0.9 * F, padL: padL };
  });

  /* -------- skriv en exponentialfunktion (ma1a-6.6 ex 1). Ingen variant. */
  window.HANDSKRIFT.registrera('ma1a-expformel', function (cfg, F) {
    var T = V.mathTools(F), acts = T.acts, padL = T.padL, y;
    var tanke = V.mkTanke(T);
    tanke(20, [
      [['a) Ökning med 5 %: jag lägger']],
      [['till 0,05 till 1.']]
    ], 0);
    y = 230;
    T.str('a) a=1+0,05=1,05', padL, y);
    T.stepEnd();
    y += 2.4 * F;
    T.str('y=2 000·1,05^x', padL, y);
    T.stepEnd();
    y += 2.2 * F;
    k1svar(T, 'Svar: y=2 000·1,05^x', padL, y);
    tanke(y, [
      [['b) Minskning med 20 %: jag']],
      [['drar 0,20 från 1.']]
    ]);
    y += 3.6 * F;
    T.str('b) a=1-0,20=0,80', padL, y);
    T.stepEnd();
    y += 2.4 * F;
    T.str('y=800·0,8^x', padL, y);
    T.stepEnd();
    y += 2.2 * F;
    k1svar(T, 'Svar: y=800·0,8^x', padL, y);
    return { acts: acts, contentW: 620, lastBase: y + 0.9 * F, padL: padL };
  });

  /* -------- exponentiell modell (ma1a-6.6 ex 2). 13 varianter. */
  window.HANDSKRIFT.registrera('ma1a-expmodell', function (cfg, F) {
    var d = variant(EXPMODELL, cfg);
    var T = V.mathTools(F), acts = T.acts, padL = T.padL, y;
    var tanke = V.mkTanke(T);
    tanke(20, [
      [['a) y=C·a^x: startvärdet C och']],
      [['förändringsfaktorn a.']]
    ], 0);
    y = 230;
    T.str('a) ' + d.aRad, padL, y);
    T.stepEnd();
    y += 2.4 * F;
    T.str('y=' + d.C + '·' + d.a + '^x', padL, y);
    T.stepEnd();
    y += 2.2 * F;
    k1svar(T, 'Svar: y=' + d.C + '·' + d.a + '^x', padL, y);
    tanke(y, [
      [['b) Jag sätter in x=' + d.n + '.']]
    ]);
    y += 3.0 * F;
    T.str('b) y=' + d.C + '·' + d.a + upph(d.n), padL, y);
    T.stepEnd();
    y += 2.2 * F;
    T.str(d.eqb + d.vb, padL, y);
    T.stepEnd();
    y += 2.2 * F;
    k1svar(T, d.sb, padL, y);
    tanke(y, [
      [['c) Jag prövar olika x med']],
      [['räknaren.']]
    ]);
    y += 3.6 * F;
    T.str('c) ' + d.C + '·' + d.a + upph(d.x1) + d.e1 + d.v1, padL, y);
    T.stepEnd();
    y += 2.4 * F;
    T.str(d.C + '·' + d.a + upph(d.x2) + d.e2 + d.v2, padL, y);
    T.stepEnd();
    tanke(y, [
      [[(d.okar ? 'Över ' : 'Under ') + d.G + ' först efter']],
      [['x=' + d.x2 + '.']]
    ]);
    y += 3.4 * F;
    k1svar(T, d.sc, padL, y);
    return { acts: acts, contentW: 620, lastBase: y + 0.9 * F, padL: padL };
  });

  /* -------- ökar eller minskar? (ma1a-6.6 ex 3). Ingen variant. */
  window.HANDSKRIFT.registrera('ma1a-expavlas', function (cfg, F) {
    var T = V.mathTools(F), acts = T.acts, padL = T.padL, y;
    var tanke = V.mkTanke(T);
    tanke(20, [
      [['Faktorn i procentform: under']],
      [['100 % minskar, över ökar.']]
    ], 0);
    y = 230;
    [['a) 0,93=93 %', '100 %-93 %=7 %', 'Svar: Minskar med 7 %'],
     ['b) 1,35=135 %', '135 %-100 %=35 %', 'Svar: Ökar med 35 %'],
     ['c) 1,004=100,4 %', '100,4 %-100 %=0,4 %', 'Svar: Ökar med 0,4 %']].forEach(function (r, i) {
      if (i) y += 3.0 * F;
      T.str(r[0], padL, y);
      T.stepEnd();
      y += 2.4 * F;
      T.str(r[1], padL, y);
      T.stepEnd();
      y += 2.2 * F;
      k1svar(T, r[2], padL, y);
    });
    return { acts: acts, contentW: 620, lastBase: y + 0.9 * F, padL: padL };
  });

  /* -------- linjär eller exponentiell? (ma1a-6.7 ex 1). Ingen variant. */
  window.HANDSKRIFT.registrera('ma1a-linexp', function (cfg, F) {
    var T = V.mathTools(F), acts = T.acts, padL = T.padL, y, xx;
    var tanke = V.mkTanke(T);
    T.F = F;
    tanke(20, [
      [['Lika skillnad: linjär.']],
      [['Lika kvot: exponentiell.']]
    ], 0);
    y = 230;
    k1rubrik(T, 'A: skillnaderna', padL, y, F);
    ['230-200=30', '260-230=30', '290-260=30'].forEach(function (s, i) {
      y += 2.2 * F;
      T.str(s, padL, y);
    });
    T.stepEnd();
    y += 2.4 * F;
    k1svar(T, 'Svar: Linjär, y=30x+200', padL, y);
    tanke(y, [
      [['B: skillnaderna 40 och 48']],
      [['är olika. Jag räknar kvoten.']]
    ]);
    y += 3.8 * F;
    k1rubrik(T, 'B: kvoterna', padL, y, F);
    y += 2.6 * F;
    k6kvoter(T, [['240', '200', '1,2'], ['288', '240', '1,2'], ['345,6', '288', '1,2']], padL, y);
    y += 2.6 * F;
    k1svar(T, 'Svar: Exponentiell, y=200·1,2^x', padL, y);
    return { acts: acts, contentW: 620, lastBase: y + 0.9 * F, padL: padL };
  });

  /* -------- lika mycket eller samma procent? (ma1a-6.7 ex 2). 13 varianter. */
  window.HANDSKRIFT.registrera('ma1a-modeller', function (cfg, F) {
    var d = variant(MODELLER, cfg);
    var T = V.mathTools(F), acts = T.acts, padL = T.padL, y;
    var tanke = V.mkTanke(T);
    tanke(20, [
      [['A ökar lika mycket: linjär.']],
      [['B ökar med samma procent:']],
      [['exponentiell.']]
    ], 0);
    y = 250;
    k1rubrik(T, 'a) A linjär, B exponentiell', padL, y, F);
    y = k6svarRader(T, ['Svar: A: y=' + d.d + 'x+' + d.C, 'B: y=' + d.C + '·' + d.a + '^x'], padL, y, F);
    tanke(y, [
      [['b) Jag sätter in x=' + d.n1 + ' i']],
      [['båda formlerna.']]
    ]);
    y += 3.6 * F;
    T.str('b) A: ' + d.d + '·' + d.n1 + '+' + d.C + '=' + d.A1, padL, y);
    T.stepEnd();
    y += 2.4 * F;
    T.str('B: ' + d.C + '·' + d.a + upph(d.n1) + '≈' + d.B1, padL, y);
    T.stepEnd();
    y += 2.2 * F;
    k1svar(T, d.sb, padL, y);
    tanke(y, [
      [['c) Nu x=' + d.n2 + '.']]
    ]);
    y += 3.0 * F;
    T.str('c) A: ' + d.d + '·' + d.n2 + '+' + d.C + '=' + d.A2, padL, y);
    T.stepEnd();
    y += 2.4 * F;
    T.str('B: ' + d.C + '·' + d.a + upph(d.n2) + '≈' + d.B2, padL, y);
    T.stepEnd();
    tanke(y, [
      [['Procenten räknas på allt']],
      [['större värden: B går förbi.']]
    ]);
    y += 3.4 * F;
    k1svar(T, d.sc, padL, y);
    return { acts: acts, contentW: 620, lastBase: y + 0.9 * F, padL: padL };
  });

  /* -------- två sätt att minska utsläppen (ma1a-6.7 ex 3). Ingen variant. */
  window.HANDSKRIFT.registrera('ma1a-utslapp', function (cfg, F) {
    var T = V.mathTools(F), acts = T.acts, padL = T.padL, y;
    var tanke = V.mkTanke(T);
    tanke(20, [
      [['A: minus 35 varje år, linjär.']],
      [['B: minus 7 %, a=1-0,07=0,93.']]
    ], 0);
    y = 250;
    k1rubrik(T, 'a) A linjär, B exponentiell', padL, y, F);
    y = k6svarRader(T, ['Svar: A: y=800-35x', 'B: y=800·0,93^x'], padL, y, F);
    tanke(y, [
      [['b) Jag sätter in x=10.']]
    ]);
    y += 3.0 * F;
    T.str('b) A: y=800-35·10=450', padL, y);
    T.stepEnd();
    y += 2.4 * F;
    T.str('B: y=800·0,93^1^0≈387', padL, y);
    T.stepEnd();
    tanke(y, [
      [['Målet är högst 400 ton.']],
      [['Bara B klarar det.']]
    ]);
    y += 3.4 * F;
    k1svar(T, 'Svar: Förslag B når målet', padL, y);
    tanke(y, [
      [['c) Varje år gånger 0,93: det']],
      [['blir mindre men aldrig 0.']]
    ]);
    y += 3.6 * F;
    T.str('c) 800·0,93·0,93·0,93...>0', padL, y);
    T.stepEnd();
    y += 2.4 * F;
    y = k6svarRader(T, ['Svar: Nej. Utsläppen minskar hela', 'tiden men blir aldrig exakt noll'], padL, y, F);
    return { acts: acts, contentW: 620, lastBase: y + 0.9 * F, padL: padL };
  });

  /* ===== slut etapp 11 ===== */
  /* ===== ma1a-7.1 till 7.4 (etapp 12) ===== */
  /* Tabellen för ma1a-7.1 är genererad tillsammans med textlösningarna (samma tal). */
  var LYTA = {
    "standard":{"a":"6","bd":"3","ac":"3,5","dd":"2","A1":"18","A2":"7","A":"25","rate":"320","val":"8 000","eq":"=","valr":"8 000","pu":"kr","sb":"Svar: 8 000 kr"},
    "barn":{"a":"9","bd":"4","ac":"5","dd":"2","A1":"36","A2":"10","A":"46","rate":"350","val":"16 100","eq":"=","valr":"16 100","pu":"kr","sb":"Svar: 16 100 kr"},
    "bygg":{"a":"7,2","bd":"3","ac":"4,2","dd":"2","A1":"21,6","A2":"8,4","A":"30","rate":"249","val":"7 470","eq":"=","valr":"7 470","pu":"kr","sb":"Svar: 7 470 kr"},
    "el":{"a":"3","bd":"1,5","ac":"1,8","dd":"0,9","A1":"4,5","A2":"1,62","A":"6,12","rate":"100","val":"612","eq":"=","valr":"612","pu":"W","sb":"Svar: 612 W"},
    "fordon":{"a":"12","bd":"7","ac":"8","dd":"3","A1":"84","A2":"24","A":"108","rate":"0,4","val":"43,2","eq":"=","valr":"43,2","pu":"liter","sb":"Svar: 43,2 liter"},
    "frisor":{"a":"8","bd":"3,5","ac":"5","dd":"2,5","A1":"28","A2":"12,5","A":"40,5","rate":"280","val":"11 340","eq":"=","valr":"11 340","pu":"kr","sb":"Svar: 11 340 kr"},
    "handel":{"a":"20","bd":"10","ac":"12","dd":"5","A1":"200","A2":"60","A":"260","rate":"1 800","val":"468 000","eq":"=","valr":"468 000","pu":"kr","sb":"Svar: 468 000 kr"},
    "hotell":{"a":"10","bd":"5","ac":"6","dd":"3","A1":"50","A2":"18","A":"68","rate":"450","val":"30 600","eq":"=","valr":"30 600","pu":"kr","sb":"Svar: 30 600 kr"},
    "industri":{"a":"1,2","bd":"0,5","ac":"0,7","dd":"0,3","A1":"0,6","A2":"0,21","A":"0,81","rate":"15,7","val":"12,717","eq":"≈","valr":"12,7","pu":"kg","sb":"Svar: Cirka 12,7 kg"},
    "natur":{"a":"12","bd":"5","ac":"7","dd":"4","A1":"60","A2":"28","A":"88","rate":"0,2","val":"17,6","eq":"=","valr":"17,6","pu":"kg","sb":"Svar: 17,6 kg"},
    "restaurang":{"a":"12","bd":"4","ac":"7","dd":"2","A1":"48","A2":"14","A":"62","rate":"150","val":"9 300","eq":"=","valr":"9 300","pu":"kr","sb":"Svar: 9 300 kr"},
    "vvs":{"a":"8","bd":"4","ac":"5","dd":"2","A1":"32","A2":"10","A":"42","rate":"5","val":"210","eq":"=","valr":"210","pu":"m","sb":"Svar: 210 m"},
    "vard":{"a":"9","bd":"4","ac":"5","dd":"3","A1":"36","A2":"15","A":"51","rate":"0,5","val":"25,5","eq":"=","valr":"25,5","pu":"min","sb":"Svar: 25,5 min"}
  };

  /* Tabellen för ma1a-7.2 är genererad tillsammans med textlösningarna (samma tal). */
  var CYLINDER = {
    "standard":{"rr":"3","hh":"9","e":"dm","V":"254,5","sv":"Svar: Cirka 250 liter"},
    "barn":{"rr":"12","hh":"3","e":"dm","V":"1 357,2","sv":"Svar: Cirka 1 400 liter"},
    "bygg":{"rr":"1,5","hh":"12","e":"dm","V":"84,8","sv":"Svar: Cirka 85 liter"},
    "el":{"rr":"2,5","hh":"15","e":"dm","V":"294,5","sv":"Svar: Cirka 290 liter"},
    "fordon":{"rr":"3","hh":"12","e":"dm","V":"339,3","sv":"Svar: Cirka 340 liter"},
    "frisor":{"rr":"3,5","hh":"2,6","e":"cm","V":"100,1","sv":"Svar: Cirka 100 ml"},
    "handel":{"rr":"3,7","hh":"10","e":"cm","V":"430,1","sv":"Svar: Cirka 430 ml"},
    "hotell":{"rr":"10","hh":"8","e":"dm","V":"2 513,3","sv":"Svar: Cirka 2 500 liter"},
    "industri":{"rr":"0,4","hh":"4","e":"dm","V":"2","sv":"Svar: Cirka 2,0 liter"},
    "natur":{"rr":"5","hh":"16","e":"dm","V":"1 256,6","sv":"Svar: Cirka 1 300 liter"},
    "restaurang":{"rr":"2","hh":"3","e":"dm","V":"37,7","sv":"Svar: Cirka 38 liter"},
    "vvs":{"rr":"0,1","hh":"250","e":"dm","V":"7,9","sv":"Svar: Cirka 7,9 liter"},
    "vard":{"rr":"0,7","hh":"5,2","e":"dm","V":"8","sv":"Svar: Cirka 8,0 liter"}
  };

  /* Tabellen för ma1a-7.3 är genererad tillsammans med textlösningarna (samma tal). */
  var DELAVARV = {
    "standard":{"n":"12","st":"30","k":"4","b":"120"},
    "barn":{"n":"6","st":"60","k":"2","b":"120"},
    "bygg":{"n":"8","st":"45","k":"3","b":"135"},
    "el":{"n":"3","st":"120","k":"2","b":"240"},
    "fordon":{"n":"5","st":"72","k":"2","b":"144"},
    "frisor":{"n":"12","st":"30","k":"3","b":"90"},
    "handel":{"n":"10","st":"36","k":"3","b":"108"},
    "hotell":{"n":"8","st":"45","k":"3","b":"135"},
    "industri":{"n":"6","st":"60","k":"2","b":"120"},
    "natur":{"n":"8","st":"45","k":"3","b":"135"},
    "restaurang":{"n":"12","st":"30","k":"5","b":"150"},
    "vvs":{"n":"8","st":"45","k":"4","b":"180"},
    "vard":{"n":"12","st":"30","k":"3","b":"90"}
  };

  /* Tabellen för ma1a-7.4 är genererad tillsammans med textlösningarna (samma tal). */
  var SKALA = {
    "standard":{"N":"100","a":"5,2","acm":"520","aut":"5,2","ua":"m","L2":"2,4","u2":"m","L2cm":"240","bcm":"2,4"},
    "barn":{"N":"200","a":"1,5","acm":"300","aut":"3","ua":"m","L2":"36","u2":"m","L2cm":"3 600","bcm":"18"},
    "bygg":{"N":"50","a":"9,2","acm":"460","aut":"4,6","ua":"m","L2":"0,9","u2":"m","L2cm":"90","bcm":"1,8"},
    "el":{"N":"50","a":"13","acm":"650","aut":"6,5","ua":"m","L2":"4","u2":"m","L2cm":"400","bcm":"8"},
    "fordon":{"N":"20","a":"12,5","acm":"250","aut":"2,5","ua":"m","L2":"1,5","u2":"m","L2cm":"150","bcm":"7,5"},
    "frisor":{"N":"50","a":"14","acm":"700","aut":"7","ua":"m","L2":"1,2","u2":"m","L2cm":"120","bcm":"2,4"},
    "handel":{"N":"100","a":"3,5","acm":"350","aut":"3,5","ua":"m","L2":"1,8","u2":"m","L2cm":"180","bcm":"1,8"},
    "hotell":{"N":"10 000","a":"4,5","acm":"45 000","aut":"450","ua":"m","L2":"1,2","u2":"km","L2cm":"120 000","bcm":"12"},
    "industri":{"N":"5","a":"12","acm":"60","aut":"60","ua":"cm","L2":"35","u2":"cm","L2cm":"35","bcm":"7"},
    "natur":{"N":"50 000","a":"3,2","acm":"160 000","aut":"1,6","ua":"km","L2":"2,5","u2":"km","L2cm":"250 000","bcm":"5"},
    "restaurang":{"N":"50","a":"6,4","acm":"320","aut":"3,2","ua":"m","L2":"1,6","u2":"m","L2cm":"160","bcm":"3,2"},
    "vvs":{"N":"50","a":"11","acm":"550","aut":"5,5","ua":"m","L2":"2,5","u2":"m","L2cm":"250","bcm":"5"},
    "vard":{"N":"100","a":"24","acm":"2 400","aut":"24","ua":"m","L2":"4,5","u2":"m","L2cm":"450","bcm":"4,5"}
  };

  /* ======== Kapitel 7: geometri (ma1a-7.1 till 7.4). Uppgifternas figurer
   * står redan i uppgiften och ritas inte av (regel 3m). */
  function k7rad(T, s, padL, y) { T.str(s, padL, y); T.stepEnd(); }

  /* -------- rektangel och triangel (ma1a-7.1 ex 1). Ingen variant. */
  window.HANDSKRIFT.registrera('ma1a-rekttri', function (cfg, F) {
    var T = V.mathTools(F), acts = T.acts, padL = T.padL, y, xx;
    var tanke = V.mkTanke(T);
    tanke(20, [[['a) Omkretsen är alla fyra']], [['sidorna tillsammans.']]], 0);
    y = 230;
    k7rad(T, 'a) 8+5+8+5=26', padL, y);
    y += 2.2 * F;
    k1svar(T, 'Svar: 26 cm', padL, y);
    tanke(y, [[['b) Basen gånger höjden.']]]);
    y += 3.0 * F;
    k7rad(T, 'b) A=8·5=40', padL, y);
    y += 2.2 * F;
    k1svar(T, 'Svar: 40 cm^2', padL, y);
    tanke(y, [[['c) En triangel är en halv']], [['rektangel.']]]);
    y += 3.8 * F;
    xx = T.str('c) A=', padL, y);
    xx = T.fracH('8·5', '2', xx, y);
    xx = T.str('=', xx, y);
    xx = T.fracH('40', '2', xx, y);
    T.str('=20', xx, y);
    T.stepEnd();
    y += 2.8 * F;
    k1svar(T, 'Svar: 20 cm^2', padL, y);
    return { acts: acts, contentW: 620, lastBase: y + 0.9 * F, padL: padL };
  });

  /* -------- L-formad yta (ma1a-7.1 ex 2). 13 varianter. */
  window.HANDSKRIFT.registrera('ma1a-lyta', function (cfg, F) {
    var d = variant(LYTA, cfg);
    var T = V.mathTools(F), acts = T.acts, padL = T.padL, y;
    var tanke = V.mkTanke(T);
    tanke(20, [[['a) Jag delar ytan i två']], [['rektanglar med ett vågrätt streck.']]], 0);
    y = 230;
    T.str('a) A_1=' + d.a + '·' + d.bd + '=' + d.A1 + ' m^2', padL, y);
    T.stepEnd();
    y += 2.4 * F;
    T.str('A_2=' + d.ac + '·' + d.dd + '=' + d.A2 + ' m^2', padL, y);
    T.stepEnd();
    y += 2.4 * F;
    T.str('A=' + d.A1 + '+' + d.A2 + '=' + d.A + ' m^2', padL, y);
    T.stepEnd();
    y += 2.2 * F;
    k1svar(T, 'Svar: ' + d.A + ' m^2', padL, y);
    tanke(y, [[['b) Arean gånger det som går']], [['åt per kvadratmeter.']]]);
    y += 3.6 * F;
    T.str('b) ' + d.A + '·' + d.rate + '=' + d.val + (d.eq === '≈' ? '≈' + d.valr : ''), padL, y);
    T.stepEnd();
    y += 2.2 * F;
    k1svar(T, d.sb, padL, y);
    return { acts: acts, contentW: 620, lastBase: y + 0.9 * F, padL: padL };
  });

  /* -------- rund rabatt (ma1a-7.1 ex 3). Ingen variant. */
  window.HANDSKRIFT.registrera('ma1a-rabatt', function (cfg, F) {
    var T = V.mathTools(F), acts = T.acts, padL = T.padL, y;
    var tanke = V.mkTanke(T);
    tanke(20, [[['a) Plåtkanten går runt hela']], [['rabatten: omkretsen.']]], 0);
    y = 230;
    k7rad(T, 'a) O=π·3,0≈9,42', padL, y);
    tanke(y, [[['Två värdesiffror i svaret.']]]);
    y += 3.0 * F;
    k1svar(T, 'Svar: Cirka 9,4 m', padL, y);
    tanke(y, [[['b) Radien är halva']], [['diametern, 1,5 m.']]]);
    y += 3.6 * F;
    k7rad(T, 'b) A=π·1,5^2=π·2,25≈7,07', padL, y);
    y += 2.2 * F;
    k1svar(T, 'Svar: Cirka 7,1 m^2', padL, y);
    return { acts: acts, contentW: 620, lastBase: y + 0.9 * F, padL: padL };
  });

  /* -------- cylinderns volym (ma1a-7.2 ex 1). 13 varianter. */
  window.HANDSKRIFT.registrera('ma1a-cylinder', function (cfg, F) {
    var d = variant(CYLINDER, cfg);
    var T = V.mathTools(F), acts = T.acts, padL = T.padL, y;
    var tanke = V.mkTanke(T);
    tanke(20, d.e === 'dm'
      ? [[['1 dm^3 är 1 liter. Jag skriver']], [['måtten i decimeter.']]]
      : [[['1 cm^3 är 1 ml. Måtten är']], [['redan i centimeter.']]], 0);
    y = 230;
    T.str('r=' + d.rr + ' ' + d.e, padL, y);
    y += 2.2 * F;
    T.str('h=' + d.hh + ' ' + d.e, padL, y);
    T.stepEnd();
    y += 2.6 * F;
    k7rad(T, 'V=π·r^2·h', padL, y);
    y += 2.4 * F;
    k7rad(T, 'V=π·' + d.rr + '^2·' + d.hh + '≈' + d.V + ' ' + d.e + '^3', padL, y);
    tanke(y, [[['Två värdesiffror i svaret.']]]);
    y += 3.0 * F;
    k1svar(T, d.sv, padL, y);
    return { acts: acts, contentW: 620, lastBase: y + 0.9 * F, padL: padL };
  });

  /* -------- kon och klot (ma1a-7.2 ex 2). Ingen variant. */
  window.HANDSKRIFT.registrera('ma1a-konklot', function (cfg, F) {
    var T = V.mathTools(F), acts = T.acts, padL = T.padL, y, xx;
    var tanke = V.mkTanke(T);
    tanke(20, [[['a) Radien är halva']], [['diametern, 2,0 m.']]], 0);
    y = 240;
    xx = T.str('a) V=', padL, y);
    xx = T.fracH('π·2,0^2·1,5', '3', xx, y);
    T.str('≈6,28', xx, y);
    T.stepEnd();
    y += 2.8 * F;
    k1svar(T, 'Svar: Cirka 6,3 m^3', padL, y);
    tanke(y, [[['b) Jag räknar i decimeter för']], [['att få liter: r=1,1 dm.']]]);
    y += 4.2 * F;
    xx = T.str('b) V=', padL, y);
    xx = T.fracH('4·π·1,1^3', '3', xx, y);
    T.str('≈5,58', xx, y);
    T.stepEnd();
    y += 2.8 * F;
    k1svar(T, 'Svar: Cirka 5,6 liter', padL, y);
    return { acts: acts, contentW: 620, lastBase: y + 0.9 * F, padL: padL };
  });

  /* -------- måla en låda (ma1a-7.2 ex 3). Ingen variant. */
  window.HANDSKRIFT.registrera('ma1a-lada', function (cfg, F) {
    var T = V.mathTools(F), acts = T.acts, padL = T.padL, y;
    var tanke = V.mkTanke(T);
    tanke(20, [[['a) Ett rätblock har sex ytor,']], [['men lådan har inget lock.']]], 0);
    y = 230;
    k7rad(T, 'a) 6-1=5', padL, y);
    y += 2.2 * F;
    k1svar(T, 'Svar: 5 ytor', padL, y);
    tanke(y, [[['b) Botten, två långsidor']], [['och två kortsidor.']]]);
    y += 3.6 * F;
    T.str('b) Botten: 60·40=2 400', padL, y);
    T.stepEnd();
    y += 2.4 * F;
    T.str('Långsidor: 2·60·30=3 600', padL, y);
    T.stepEnd();
    y += 2.4 * F;
    T.str('Kortsidor: 2·40·30=2 400', padL, y);
    T.stepEnd();
    y += 2.4 * F;
    k7rad(T, '2 400+3 600+2 400=8 400', padL, y);
    y += 2.2 * F;
    k1svar(T, 'Svar: 8 400 cm^2', padL, y);
    return { acts: acts, contentW: 620, lastBase: y + 0.9 * F, padL: padL };
  });

  /* -------- två linjer korsar (ma1a-7.3 ex 1). Ingen variant. */
  window.HANDSKRIFT.registrera('ma1a-korsning', function (cfg, F) {
    var T = V.mathTools(F), acts = T.acts, padL = T.padL, y;
    var tanke = V.mkTanke(T);
    tanke(20, [[['a) α och 65° är sidovinklar.']], [['Tillsammans är de 180°.']]], 0);
    y = 230;
    k7rad(T, 'a) α=180°-65°=115°', padL, y);
    y += 2.2 * F;
    k1svar(T, 'Svar: α=115°', padL, y);
    tanke(y, [[['b) β ligger mitt emot 65°.']], [['Vertikalvinklar är lika stora.']]]);
    y += 3.6 * F;
    k7rad(T, 'b) β=65°', padL, y);
    y += 2.2 * F;
    k1svar(T, 'Svar: β=65°', padL, y);
    return { acts: acts, contentW: 620, lastBase: y + 0.9 * F, padL: padL };
  });

  /* -------- vinkelsumma (ma1a-7.3 ex 2). Ingen variant. */
  window.HANDSKRIFT.registrera('ma1a-vinkelsumma', function (cfg, F) {
    var T = V.mathTools(F), acts = T.acts, padL = T.padL, y;
    var tanke = V.mkTanke(T);
    tanke(20, [[['a) Vinklarna i en triangel']], [['är tillsammans 180°.']]], 0);
    y = 230;
    k7rad(T, 'a) α=180°-50°-75°=55°', padL, y);
    y += 2.2 * F;
    k1svar(T, 'Svar: α=55°', padL, y);
    tanke(y, [[['b) I en fyrhörning 360°. De räta']], [['vinklarna är 90° var.']]]);
    y += 3.6 * F;
    T.str('b) β=360°-90°-90°-110°', padL, y);
    T.stepEnd();
    y += 2.4 * F;
    k7rad(T, 'β=70°', padL, y);
    y += 2.2 * F;
    k1svar(T, 'Svar: β=70°', padL, y);
    return { acts: acts, contentW: 620, lastBase: y + 0.9 * F, padL: padL };
  });

  /* -------- ett varv delas lika (ma1a-7.3 ex 3). 13 varianter. */
  window.HANDSKRIFT.registrera('ma1a-delavarv', function (cfg, F) {
    var d = variant(DELAVARV, cfg);
    var T = V.mathTools(F), acts = T.acts, padL = T.padL, y, xx;
    var tanke = V.mkTanke(T);
    tanke(20, [[['a) Ett varv är 360°. Det är']], [['delat i ' + d.n + ' lika delar.']]], 0);
    y = 240;
    xx = T.str('a) α=', padL, y);
    xx = T.fracH('360°', d.n, xx, y);
    T.str('=' + d.st + '°', xx, y);
    T.stepEnd();
    y += 2.8 * F;
    k1svar(T, 'Svar: ' + d.st + '°', padL, y);
    tanke(y, [[['b) ' + d.k + ' steg på ' + d.st + '° var.']]]);
    y += 3.0 * F;
    k7rad(T, 'b) ' + d.k + '·' + d.st + '°=' + d.b + '°', padL, y);
    y += 2.2 * F;
    k1svar(T, 'Svar: ' + d.b + '°', padL, y);
    return { acts: acts, contentW: 620, lastBase: y + 0.9 * F, padL: padL };
  });

  /* -------- ritning i skala (ma1a-7.4 ex 1). 13 varianter. */
  window.HANDSKRIFT.registrera('ma1a-skala', function (cfg, F) {
    var d = variant(SKALA, cfg);
    var T = V.mathTools(F), acts = T.acts, padL = T.padL, y, xx;
    var tanke = V.mkTanke(T);
    tanke(20, [[['a) 1 cm på bilden är']], [[d.N + ' cm i verkligheten.']]], 0);
    y = 230;
    k7rad(T, 'a) ' + d.a + '·' + d.N + '=' + d.acm + ' cm', padL, y);
    if (d.ua !== 'cm') {
      y += 2.4 * F;
      k7rad(T, d.acm + ' cm=' + d.aut + ' ' + d.ua, padL, y);
    }
    y += 2.2 * F;
    k1svar(T, 'Svar: ' + d.aut + ' ' + d.ua, padL, y);
    tanke(y, [[['b) Till bilden: dela med ' + d.N + '.']], [['Först längden i cm.']]]);
    y += 3.6 * F;
    var forst = 'b) ';
    if (d.u2 !== 'cm') {
      k7rad(T, 'b) ' + d.L2 + ' ' + d.u2 + '=' + d.L2cm + ' cm', padL, y);
      y += 2.8 * F;
      forst = '';
    } else {
      y += 0.4 * F;
    }
    xx = T.str(forst, padL, y);
    xx = T.fracH(d.L2cm, d.N, forst ? xx : padL, y);
    T.str('=' + d.bcm + ' cm', xx, y);
    T.stepEnd();
    y += 2.8 * F;
    k1svar(T, 'Svar: ' + d.bcm + ' cm', padL, y);
    return { acts: acts, contentW: 620, lastBase: y + 0.9 * F, padL: padL };
  });

  /* -------- skuggan och trädet (ma1a-7.4 ex 2). Ingen variant. */
  window.HANDSKRIFT.registrera('ma1a-skugga', function (cfg, F) {
    var T = V.mathTools(F), acts = T.acts, padL = T.padL, y, xx;
    var tanke = V.mkTanke(T);
    tanke(20, [[['Samma solvinkel: trianglarna']], [['är likformiga.']]], 0);
    y = 240;
    xx = T.fracH('12', '1,5', padL, y);
    T.str('=8', xx, y);
    T.stepEnd();
    tanke(y + 0.6 * F, [[['Skuggan är 8 gånger så lång,']], [['då är trädet 8 gånger så högt.']]]);
    y += 4.0 * F;
    k7rad(T, 'h=8·2,0=16', padL, y);
    y += 2.2 * F;
    k1svar(T, 'Svar: 16 m', padL, y);
    return { acts: acts, contentW: 620, lastBase: y + 0.9 * F, padL: padL };
  });

  /* -------- förstoringen (ma1a-7.4 ex 3). Ingen variant. */
  window.HANDSKRIFT.registrera('ma1a-forstoring', function (cfg, F) {
    var T = V.mathTools(F), acts = T.acts, padL = T.padL, y, xx;
    var tanke = V.mkTanke(T);
    tanke(20, [[['a) Hur många gånger längre']], [['blir varje sida?']]], 0);
    y = 240;
    xx = T.str('a) ', padL, y);
    xx = T.fracH('20', '10', xx, y);
    xx = T.str('=2', xx, y) + 1.4 * F;
    xx = T.fracH('30', '15', xx, y);
    T.str('=2', xx, y);
    T.stepEnd();
    y += 2.8 * F;
    k1svar(T, 'Svar: Längdskalan är 2:1', padL, y);
    tanke(y, [[['b) Areaskalan är längdskalan']], [['i kvadrat.']]]);
    y += 3.6 * F;
    k7rad(T, 'b) 2^2=4', padL, y);
    y += 2.4 * F;
    k7rad(T, '10·15=150  20·30=600', padL, y);
    y += 3.0 * F;
    xx = T.fracH('600', '150', padL, y);
    T.str('=4', xx, y);
    T.stepEnd();
    y += 2.8 * F;
    k1svar(T, 'Svar: 4 gånger större', padL, y);
    return { acts: acts, contentW: 620, lastBase: y + 0.9 * F, padL: padL };
  });

  /* ===== slut etapp 12 ===== */
  /* ===== ma1a-7.5 till 7.7 (etapp 13) ===== */
  /* Tabellen för ma1a-7.5 är genererad tillsammans med textlösningarna (samma tal). */
  var PYTHJOBB = {
    "standard":{"bok":"a","rad1":"a^2=c^2−b^2","k1":"4,0","k2":"1,2","op":"−","kv1":"16","kv2":"1,44","kvad":"14,56","eq":"≈","raw":"3,816","sv":"Svar: Cirka 3,8 m"},
    "barn":{"bok":"c","rad1":"c^2=a^2+b^2","k1":"1,5","k2":"2,0","op":"+","kv1":"2,25","kv2":"4","kvad":"6,25","eq":"=","raw":"2,5","sv":"Svar: 2,5 m"},
    "bygg":{"bok":"c","rad1":"c^2=a^2+b^2","k1":"6,0","k2":"8,0","op":"+","kv1":"36","kv2":"64","kvad":"100","eq":"=","raw":"10","sv":"Svar: 10 m"},
    "el":{"bok":"c","rad1":"c^2=a^2+b^2","k1":"5,0","k2":"3,0","op":"+","kv1":"25","kv2":"9","kvad":"34","eq":"≈","raw":"5,831","sv":"Svar: Cirka 5,8 m"},
    "fordon":{"bok":"b","rad1":"b^2=c^2−a^2","k1":"3,0","k2":"1,1","op":"−","kv1":"9","kv2":"1,21","kvad":"7,79","eq":"≈","raw":"2,791","sv":"Svar: Cirka 2,8 m"},
    "frisor":{"bok":"c","rad1":"c^2=a^2+b^2","k1":"80","k2":"60","op":"+","kv1":"6 400","kv2":"3 600","kvad":"10 000","eq":"=","raw":"100","sv":"Svar: 100 cm"},
    "handel":{"bok":"c","rad1":"c^2=a^2+b^2","k1":"68","k2":"120","op":"+","kv1":"4 624","kv2":"14 400","kvad":"19 024","eq":"≈","raw":"137,928","sv":"Svar: Cirka 140 cm"},
    "hotell":{"bok":"c","rad1":"c^2=a^2+b^2","k1":"6,5","k2":"4,0","op":"+","kv1":"42,25","kv2":"16","kvad":"58,25","eq":"≈","raw":"7,632","sv":"Svar: Cirka 7,6 m"},
    "industri":{"bok":"c","rad1":"c^2=a^2+b^2","k1":"1,25","k2":"2,5","op":"+","kv1":"1,5625","kv2":"6,25","kvad":"7,8125","eq":"≈","raw":"2,795","sv":"Svar: Cirka 2,8 m"},
    "natur":{"bok":"c","rad1":"c^2=a^2+b^2","k1":"300","k2":"400","op":"+","kv1":"90 000","kv2":"160 000","kvad":"250 000","eq":"=","raw":"500","sv":"Svar: 500 m"},
    "restaurang":{"bok":"c","rad1":"c^2=a^2+b^2","k1":"1,0","k2":"2,4","op":"+","kv1":"1","kv2":"5,76","kvad":"6,76","eq":"=","raw":"2,6","sv":"Svar: 2,6 m"},
    "vvs":{"bok":"c","rad1":"c^2=a^2+b^2","k1":"2,4","k2":"1,8","op":"+","kv1":"5,76","kv2":"3,24","kvad":"9","eq":"=","raw":"3","sv":"Svar: 3,0 m"},
    "vard":{"bok":"c","rad1":"c^2=a^2+b^2","k1":"3,6","k2":"4,2","op":"+","kv1":"12,96","kv2":"17,64","kvad":"30,6","eq":"≈","raw":"5,532","sv":"Svar: Cirka 5,5 m"}
  };

  /* Tabellen för ma1a-7.6 är genererad tillsammans med textlösningarna (samma tal). */
  var LUTNING = {
    "standard":{"h":"0,40","l":"5,0","raw":"4,574","svar":"4,6","tanke":"4,6° är mindre än 4,8°.","svb":"Svar: Ja"},
    "barn":{"h":"2,5","l":"12","raw":"11,77","svar":"12","tanke":"12° är mindre än 15°.","svb":"Svar: Ja"},
    "bygg":{"h":"2,8","l":"4,0","raw":"34,99","svar":"35","tanke":"35° är mer än 14°.","svb":"Svar: Ja"},
    "el":{"h":"0,60","l":"1,0","raw":"30,96","svar":"31","tanke":"31° är mer än 30°.","svb":"Svar: Ja"},
    "fordon":{"h":"1,1","l":"2,8","raw":"21,45","svar":"21","tanke":"21° är mer än 15°.","svb":"Svar: Nej"},
    "frisor":{"h":"0,12","l":"1,6","raw":"4,289","svar":"4,3","tanke":"4,3° är mindre än 4,8°.","svb":"Svar: Ja"},
    "handel":{"h":"3,5","l":"25","raw":"7,97","svar":"8,0","tanke":"8,0° är mindre än 12°.","svb":"Svar: Ja"},
    "hotell":{"h":"18","l":"28","raw":"32,74","svar":"33","tanke":"33° är mindre än 35°.","svb":"Svar: Ja"},
    "industri":{"h":"1,2","l":"4,0","raw":"16,7","svar":"17","tanke":"17° är mindre än 18°.","svb":"Svar: Ja"},
    "natur":{"h":"9,0","l":"80","raw":"6,419","svar":"6,4","tanke":"6,4° är mer än 5°.","svb":"Svar: Nej"},
    "restaurang":{"h":"0,50","l":"3,0","raw":"9,462","svar":"9,5","tanke":"9,5° är mer än 8°.","svb":"Svar: Nej"},
    "vvs":{"h":"0,30","l":"15","raw":"1,146","svar":"1,1","tanke":"1,1° är mer än 0,6°.","svb":"Svar: Ja"},
    "vard":{"h":"0,35","l":"3,5","raw":"5,711","svar":"5,7","tanke":"5,7° är mer än 4,8°.","svb":"Svar: Nej"}
  };

  /* Tabellen för ma1a-7.7 är genererad tillsammans med textlösningarna (samma tal). */
  var KOMPOSANT = {
    "standard":{"F":"60","a":"40","fx":"45,96","fy":"38,57","ex":"≈","ey":"≈","sx":"Svar: Cirka 46 N","sy":"Svar: Cirka 39 N"},
    "barn":{"F":"80","a":"30","fx":"69,28","fy":"40","ex":"≈","ey":"=","sx":"Svar: Cirka 69 N","sy":"Svar: 40 N"},
    "bygg":{"F":"200","a":"35","fx":"163,8","fy":"114,7","ex":"≈","ey":"≈","sx":"Svar: Cirka 160 N","sy":"Svar: Cirka 110 N"},
    "el":{"F":"150","a":"20","fx":"141","fy":"51,3","ex":"≈","ey":"≈","sx":"Svar: Cirka 140 N","sy":"Svar: Cirka 51 N"},
    "fordon":{"F":"900","a":"15","fx":"869,3","fy":"232,9","ex":"≈","ey":"≈","sx":"Svar: Cirka 870 N","sy":"Svar: Cirka 230 N"},
    "frisor":{"F":"45","a":"35","fx":"36,86","fy":"25,81","ex":"≈","ey":"≈","sx":"Svar: Cirka 37 N","sy":"Svar: Cirka 26 N"},
    "handel":{"F":"300","a":"30","fx":"259,8","fy":"150","ex":"≈","ey":"=","sx":"Svar: Cirka 260 N","sy":"Svar: 150 N"},
    "hotell":{"F":"90","a":"40","fx":"68,94","fy":"57,85","ex":"≈","ey":"≈","sx":"Svar: Cirka 69 N","sy":"Svar: Cirka 58 N"},
    "industri":{"F":"1 200","a":"25","fx":"1 087,6","fy":"507,1","ex":"≈","ey":"≈","sx":"Svar: Cirka 1 100 N","sy":"Svar: Cirka 510 N"},
    "natur":{"F":"1 500","a":"20","fx":"1 409,5","fy":"513","ex":"≈","ey":"≈","sx":"Svar: Cirka 1 400 N","sy":"Svar: Cirka 510 N"},
    "restaurang":{"F":"70","a":"30","fx":"60,62","fy":"35","ex":"≈","ey":"=","sx":"Svar: Cirka 61 N","sy":"Svar: 35 N"},
    "vvs":{"F":"180","a":"40","fx":"137,9","fy":"115,7","ex":"≈","ey":"≈","sx":"Svar: Cirka 140 N","sy":"Svar: Cirka 120 N"},
    "vard":{"F":"50","a":"25","fx":"45,32","fy":"21,13","ex":"≈","ey":"≈","sx":"Svar: Cirka 45 N","sy":"Svar: Cirka 21 N"}
  };

  /* ======== Kapitel 7, del 2 (ma1a-7.5 till 7.7). Uppgifternas figurer
   * står redan i uppgiften och ritas inte av (regel 3m). */
  function k7b(T, s, padL, y) { T.str(s, padL, y); T.stepEnd(); }

  /* -------- två okända sidor (ma1a-7.5 ex 1). Ingen variant. */
  window.HANDSKRIFT.registrera('ma1a-pythsida', function (cfg, F) {
    var T = V.mathTools(F), acts = T.acts, padL = T.padL, y, xx;
    var tanke = V.mkTanke(T);
    tanke(20, [[['a) x ligger mitt emot den räta']], [['vinkeln: x är hypotenusan.']]], 0);
    y = 230;
    k7b(T, 'a) x^2=6^2+8^2', padL, y);
    y += 2.4 * F;
    k7b(T, 'x^2=36+64=100', padL, y);
    tanke(y, [[['En längd är positiv.']]]);
    y += 3.4 * F;
    xx = T.str('x=', padL, y);
    xx = T.rot('100', xx + 0.15 * F, y);
    T.str('=10', xx, y);
    T.stepEnd();
    y += 2.4 * F;
    k1svar(T, 'Svar: x=10 cm', padL, y);
    tanke(y, [[['b) x är en katet. Dra bort']], [['katetens kvadrat från 13^2.']]]);
    y += 3.8 * F;
    k7b(T, 'b) x^2=13^2−5^2', padL, y);
    y += 2.4 * F;
    k7b(T, 'x^2=169−25=144', padL, y);
    y += 2.6 * F;
    xx = T.str('x=', padL, y);
    xx = T.rot('144', xx + 0.15 * F, y);
    T.str('=12', xx, y);
    T.stepEnd();
    y += 2.4 * F;
    k1svar(T, 'Svar: x=12 cm', padL, y);
    return { acts: acts, contentW: 620, lastBase: y + 0.9 * F, padL: padL };
  });

  /* -------- Pythagoras i yrket (ma1a-7.5 ex 2). 13 varianter. */
  window.HANDSKRIFT.registrera('ma1a-pythjobb', function (cfg, F) {
    var d = variant(PYTHJOBB, cfg);
    var T = V.mathTools(F), acts = T.acts, padL = T.padL, y, xx;
    var tanke = V.mkTanke(T);
    tanke(20, d.bok === 'c'
      ? [[['Den sneda sidan är hypotenusan.']], [['Kvadraterna läggs ihop.']]]
      : [[['Den sökta sidan är en katet.']], [['Dra bort från hypotenusans kvadrat.']]], 0);
    y = 230;
    k7b(T, d.rad1, padL, y);
    y += 2.4 * F;
    k7b(T, d.bok + '^2=' + d.k1 + '^2' + d.op + d.k2 + '^2', padL, y);
    y += 2.4 * F;
    k7b(T, d.bok + '^2=' + d.kv1 + d.op + d.kv2, padL, y);
    y += 2.4 * F;
    k7b(T, d.bok + '^2=' + d.kvad, padL, y);
    tanke(y, [[['Roten ur. En längd är positiv.']]]);
    y += 3.4 * F;
    xx = T.str(d.bok + '=', padL, y);
    xx = T.rot(d.kvad, xx + 0.15 * F, y);
    T.str(d.eq + d.raw, xx, y);
    T.stepEnd();
    y += 2.4 * F;
    k1svar(T, d.sv, padL, y);
    return { acts: acts, contentW: 620, lastBase: y + 0.9 * F, padL: padL };
  });

  /* -------- är triangeln rätvinklig? (ma1a-7.5 ex 3). Ingen variant. */
  window.HANDSKRIFT.registrera('ma1a-rattvinkel', function (cfg, F) {
    var T = V.mathTools(F), acts = T.acts, padL = T.padL, y;
    var tanke = V.mkTanke(T);
    tanke(20, [[['Jämför de två kortaste sidornas']], [['kvadrater med den längstas.']]], 0);
    y = 230;
    k7b(T, 'a) 9^2+12^2=81+144=225', padL, y);
    y += 2.4 * F;
    k7b(T, '15^2=225', padL, y);
    tanke(y, [[['Lika: vinkeln är rät.']]]);
    y += 3.2 * F;
    k1svar(T, 'Svar: Ja, rätvinklig', padL, y);
    y += 3.0 * F;
    k7b(T, 'b) 7^2+9^2=49+81=130', padL, y);
    y += 2.4 * F;
    k7b(T, '11^2=121', padL, y);
    tanke(y, [[['130 och 121 är inte lika.']]]);
    y += 3.2 * F;
    k1svar(T, 'Svar: Nej, inte rätvinklig', padL, y);
    return { acts: acts, contentW: 620, lastBase: y + 0.9 * F, padL: padL };
  });

  /* -------- en sida och en vinkel (ma1a-7.6 ex 1). Ingen variant. */
  window.HANDSKRIFT.registrera('ma1a-trigsida', function (cfg, F) {
    var T = V.mathTools(F), acts = T.acts, padL = T.padL, y, xx;
    var tanke = V.mkTanke(T);
    tanke(20, [[['a) x är motstående katet, 8,0 cm']], [['närliggande: tangens.']]], 0);
    y = 230;
    k7b(T, 'a) x=8,0·tan 35°≈5,602', padL, y);
    y += 2.2 * F;
    k1svar(T, 'Svar: Cirka 5,6 cm', padL, y);
    tanke(y, [[['b) Motstående katet och']], [['hypotenusa: sinus.']]]);
    y += 4.2 * F;
    xx = T.str('b) sin α=', padL, y);
    xx = T.fracH('3,0', '5,0', xx, y);
    T.str('=0,6', xx, y);
    T.stepEnd();
    y += 3.0 * F;
    k7b(T, 'α=sin^−^1(0,6)≈36,87°', padL, y);
    y += 2.2 * F;
    k1svar(T, 'Svar: Cirka 37°', padL, y);
    return { acts: acts, contentW: 620, lastBase: y + 0.9 * F, padL: padL };
  });

  /* -------- lutningen (ma1a-7.6 ex 2). 13 varianter. */
  window.HANDSKRIFT.registrera('ma1a-lutning', function (cfg, F) {
    var d = variant(LUTNING, cfg);
    var T = V.mathTools(F), acts = T.acts, padL = T.padL, y, xx;
    var tanke = V.mkTanke(T);
    tanke(20, [[['a) Höjd och vågrät längd:']], [['motstående och närliggande katet.']]], 0);
    y = 240;
    xx = T.str('a) tan α=', padL, y);
    T.fracH(d.h, d.l, xx, y);
    T.stepEnd();
    y += 3.8 * F;
    xx = T.str('α=tan^−^1(', padL, y);
    xx = T.fracH(d.h, d.l, xx, y);
    T.str(')≈' + d.raw + '°', xx, y);
    T.stepEnd();
    y += 2.8 * F;
    k1svar(T, 'Svar: Cirka ' + d.svar + '°', padL, y);
    tanke(y, [[['b) ' + d.tanke]]]);
    y += 3.2 * F;
    k1svar(T, d.svb, padL, y);
    return { acts: acts, contentW: 620, lastBase: y + 0.9 * F, padL: padL };
  });

  /* -------- stegen mot väggen (ma1a-7.6 ex 3). Ingen variant. */
  window.HANDSKRIFT.registrera('ma1a-stegcos', function (cfg, F) {
    var T = V.mathTools(F), acts = T.acts, padL = T.padL, y;
    var tanke = V.mkTanke(T);
    tanke(20, [[['Stegen är hypotenusan. Avståndet']], [['till väggen är närliggande katet.']]], 0);
    y = 230;
    k7b(T, 'a) 5,0·cos 70°≈1,710', padL, y);
    y += 2.2 * F;
    k1svar(T, 'Svar: Cirka 1,7 m', padL, y);
    tanke(y, [[['b) Höjden är motstående katet.']]]);
    y += 3.2 * F;
    k7b(T, 'b) 5,0·sin 70°≈4,698', padL, y);
    y += 2.2 * F;
    k1svar(T, 'Svar: Cirka 4,7 m', padL, y);
    return { acts: acts, contentW: 620, lastBase: y + 0.9 * F, padL: padL };
  });

  /* -------- två som drar (ma1a-7.7 ex 1). Ingen variant. */
  window.HANDSKRIFT.registrera('ma1a-krafter', function (cfg, F) {
    var T = V.mathTools(F), acts = T.acts, padL = T.padL, y;
    var tanke = V.mkTanke(T);
    tanke(20, [[['a) Samma håll: lägg ihop.']]], 0);
    y = 210;
    k7b(T, 'a) F_R=300+200=500 N', padL, y);
    y += 2.2 * F;
    k1svar(T, 'Svar: 500 N', padL, y);
    tanke(y, [[['b) Motsatt håll: dra den mindre']], [['från den större.']]]);
    y += 3.6 * F;
    k7b(T, 'b) F_R=300−200=100 N', padL, y);
    y += 2.2 * F;
    k1svar(T, 'Svar: 100 N åt höger', padL, y);
    return { acts: acts, contentW: 620, lastBase: y + 0.9 * F, padL: padL };
  });

  /* -------- komposanter (ma1a-7.7 ex 2). 13 varianter. */
  window.HANDSKRIFT.registrera('ma1a-komposant', function (cfg, F) {
    var d = variant(KOMPOSANT, cfg);
    var T = V.mathTools(F), acts = T.acts, padL = T.padL, y;
    var tanke = V.mkTanke(T);
    tanke(20, [[['a) Kraften är hypotenusan. F_x är']], [['närliggande katet: cosinus.']]], 0);
    y = 230;
    k7b(T, 'a) F_x=F·cos α', padL, y);
    y += 2.4 * F;
    k7b(T, 'F_x=' + d.F + '·cos ' + d.a + '°' + d.ex + d.fx + ' N', padL, y);
    y += 2.2 * F;
    k1svar(T, d.sx, padL, y);
    tanke(y, [[['b) F_y är motstående katet: sinus.']]]);
    y += 3.2 * F;
    k7b(T, 'b) F_y=F·sin α', padL, y);
    y += 2.4 * F;
    k7b(T, 'F_y=' + d.F + '·sin ' + d.a + '°' + d.ey + d.fy + ' N', padL, y);
    y += 2.2 * F;
    k1svar(T, d.sy, padL, y);
    return { acts: acts, contentW: 620, lastBase: y + 0.9 * F, padL: padL };
  });

  /* -------- två rep i rät vinkel (ma1a-7.7 ex 3). Ingen variant. */
  window.HANDSKRIFT.registrera('ma1a-resultant', function (cfg, F) {
    var T = V.mathTools(F), acts = T.acts, padL = T.padL, y, xx;
    var tanke = V.mkTanke(T);
    tanke(20, [[['a) Krafterna är kateter och F_R']], [['är hypotenusan.']]], 0);
    y = 230;
    k7b(T, 'a) F_R^2=300^2+400^2', padL, y);
    y += 2.4 * F;
    k7b(T, 'F_R^2=90 000+160 000=250 000', padL, y);
    y += 2.6 * F;
    xx = T.str('F_R=', padL, y);
    xx = T.rot('250 000', xx + 0.15 * F, y);
    T.str('=500', xx, y);
    T.stepEnd();
    y += 2.4 * F;
    k1svar(T, 'Svar: 500 N', padL, y);
    tanke(y, [[['b) 400 N är motstående och 300 N']], [['närliggande katet: tangens.']]]);
    y += 4.4 * F;
    xx = T.str('b) α=tan^−^1(', padL, y);
    xx = T.fracH('400', '300', xx, y);
    T.str(')≈53,13°', xx, y);
    T.stepEnd();
    y += 2.8 * F;
    k1svar(T, 'Svar: Cirka 53°', padL, y);
    return { acts: acts, contentW: 620, lastBase: y + 0.9 * F, padL: padL };
  });

  /* ===== slut etapp 13 ===== */
  /* ===== ma1a-8.1 till 8.3 (etapp 14a) ===== */
  /* Tabellen för ma1a-8.1 är genererad tillsammans med textlösningarna (samma tal). */
  var RELFREK = {
    "standard":{"ev":"försenad","k":"30","n":"200","P":"0,15","pr":"15","N":"20","b":"3","enh":"resor"},
    "barn":{"ev":"inställd","k":"18","n":"120","P":"0,15","pr":"15","N":"40","b":"6","enh":"utflykter"},
    "bygg":{"ev":"trasig","k":"24","n":"800","P":"0,03","pr":"3","N":"1 200","b":"36","enh":"plattor"},
    "el":{"ev":"sönder","k":"8","n":"400","P":"0,02","pr":"2","N":"250","b":"5","enh":"drivdon"},
    "fordon":{"ev":"anmärkning","k":"60","n":"300","P":"0,2","pr":"20","N":"45","b":"9","enh":"bilar"},
    "frisor":{"ev":"uteblir","k":"20","n":"400","P":"0,05","pr":"5","N":"60","b":"3","enh":"bokningar"},
    "handel":{"ev":"retur","k":"48","n":"600","P":"0,08","pr":"8","N":"250","b":"20","enh":"par"},
    "hotell":{"ev":"uteblir","k":"40","n":"500","P":"0,08","pr":"8","N":"150","b":"12","enh":"gäster"},
    "industri":{"ev":"fel","k":"36","n":"1 200","P":"0,03","pr":"3","N":"5 000","b":"150","enh":"detaljer"},
    "natur":{"ev":"gror","k":"340","n":"400","P":"0,85","pr":"85","N":"2 000","b":"1 700","enh":"plantor"},
    "restaurang":{"ev":"uteblir","k":"15","n":"250","P":"0,06","pr":"6","N":"50","b":"3","enh":"bokningar"},
    "vvs":{"ev":"läcker","k":"6","n":"200","P":"0,03","pr":"3","N":"300","b":"9","enh":"kopplingar"},
    "vard":{"ev":"illamående","k":"45","n":"300","P":"0,15","pr":"15","N":"40","b":"6","enh":"patienter"}
  };

  /* Tabellen för ma1a-8.2 är genererad tillsammans med textlösningarna (samma tal). */
  var TRADJOBB = {
    "standard":{"ja":"grönt","nej":"rött","p":"0,6","p1":"0,4","q":"0,5","q1":"0,5","A":"0,3","Ap":"30","B":"0,2","Bp":"20"},
    "barn":{"ja":"uppehåll","nej":"regn","p":"0,7","p1":"0,3","q":"0,6","q1":"0,4","A":"0,42","Ap":"42","B":"0,12","Bp":"12"},
    "bygg":{"ja":"torrt","nej":"regn","p":"0,7","p1":"0,3","q":"0,7","q1":"0,3","A":"0,49","Ap":"49","B":"0,09","Bp":"9"},
    "el":{"ja":"fungerar","nej":"fel","p":"0,95","p1":"0,05","q":"0,98","q1":"0,02","A":"0,931","Ap":"93,1","B":"0,001","Bp":"0,1"},
    "fordon":{"ja":"i tid","nej":"sen","p":"0,9","p1":"0,1","q":"0,85","q1":"0,15","A":"0,765","Ap":"76,5","B":"0,015","Bp":"1,5"},
    "frisor":{"ja":"kommer","nej":"uteblir","p":"0,95","p1":"0,05","q":"0,95","q1":"0,05","A":"0,9025","Ap":"90,25","B":"0,0025","Bp":"0,25"},
    "handel":{"ja":"i tid","nej":"sen","p":"0,9","p1":"0,1","q":"0,8","q1":"0,2","A":"0,72","Ap":"72","B":"0,02","Bp":"2"},
    "hotell":{"ja":"i tid","nej":"sen","p":"0,8","p1":"0,2","q":"0,95","q1":"0,05","A":"0,76","Ap":"76","B":"0,01","Bp":"1"},
    "industri":{"ja":"i drift","nej":"stopp","p":"0,95","p1":"0,05","q":"0,9","q1":"0,1","A":"0,855","Ap":"85,5","B":"0,005","Bp":"0,5"},
    "natur":{"ja":"gror","nej":"gror ej","p":"0,8","p1":"0,2","q":"0,8","q1":"0,2","A":"0,64","Ap":"64","B":"0,04","Bp":"4"},
    "restaurang":{"ja":"i tid","nej":"sen","p":"0,95","p1":"0,05","q":"0,8","q1":"0,2","A":"0,76","Ap":"76","B":"0,01","Bp":"1"},
    "vvs":{"ja":"fungerar","nej":"fel","p":"0,9","p1":"0,1","q":"0,99","q1":"0,01","A":"0,891","Ap":"89,1","B":"0,001","Bp":"0,1"},
    "vard":{"ja":"rätt","nej":"fel","p":"0,9","p1":"0,1","q":"0,9","q1":"0,1","A":"0,81","Ap":"81","B":"0,01","Bp":"1"}
  };

  /* Tabellen för ma1a-8.3 är genererad tillsammans med textlösningarna (samma tal). */
  var MINSTEN = {
    "standard":{"ingT":"ingen vinst","minT":"minst en vinst","p":"0,2","q":"0,8","n":"^3","eq":"=","ingR":"0,512","minR":"0,488","svar":"Svar: Cirka 49 %"},
    "barn":{"ingT":"ingen glömmer","minT":"minst en glömmer","p":"0,1","q":"0,9","n":"^1^2","eq":"≈","ingR":"0,2824","minR":"0,7176","svar":"Svar: Cirka 72 %"},
    "bygg":{"ingT":"inget regn","minT":"minst en regndag","p":"0,3","q":"0,7","n":"^3","eq":"=","ingR":"0,343","minR":"0,657","svar":"Svar: Cirka 66 %"},
    "el":{"ingT":"inget startar","minT":"minst ett startar","p":"0,9","q":"0,1","n":"^2","eq":"=","ingR":"0,01","minR":"0,99","svar":"Svar: 99 %"},
    "fordon":{"ingT":"ingen punktering","minT":"minst en punktering","p":"0,01","q":"0,99","n":"^4","eq":"≈","ingR":"0,9606","minR":"0,0394","svar":"Svar: Cirka 3,9 %"},
    "frisor":{"ingT":"ingen avbokning","minT":"minst en avbokning","p":"0,1","q":"0,9","n":"^6","eq":"≈","ingR":"0,5314","minR":"0,4686","svar":"Svar: Cirka 47 %"},
    "handel":{"ingT":"ingen retur","minT":"minst en retur","p":"0,02","q":"0,98","n":"^3^0","eq":"≈","ingR":"0,5455","minR":"0,4545","svar":"Svar: Cirka 45 %"},
    "hotell":{"ingT":"ingen uteblir","minT":"minst en uteblir","p":"0,05","q":"0,95","n":"^2^0","eq":"≈","ingR":"0,3585","minR":"0,6415","svar":"Svar: Cirka 64 %"},
    "industri":{"ingT":"inget fel","minT":"minst ett fel","p":"0,02","q":"0,98","n":"^1^0","eq":"≈","ingR":"0,8171","minR":"0,1829","svar":"Svar: Cirka 18 %"},
    "natur":{"ingT":"inget gror","minT":"minst ett gror","p":"0,8","q":"0,2","n":"^3","eq":"=","ingR":"0,008","minR":"0,992","svar":"Svar: 99,2 %"},
    "restaurang":{"ingT":"ingen uteblir","minT":"minst en uteblir","p":"0,1","q":"0,9","n":"^8","eq":"≈","ingR":"0,4305","minR":"0,5695","svar":"Svar: Cirka 57 %"},
    "vvs":{"ingT":"ingen fungerar","minT":"minst en fungerar","p":"0,95","q":"0,05","n":"^2","eq":"=","ingR":"0,0025","minR":"0,9975","svar":"Svar: Cirka 99,8 %"},
    "vard":{"ingT":"inget fel","minT":"minst ett fel","p":"0,05","q":"0,95","n":"^4","eq":"≈","ingR":"0,8145","minR":"0,1855","svar":"Svar: Cirka 19 %"}
  };

  /* ======== Kapitel 8, del 1 (ma1a-8.1 till 8.3). Uppgifternas figurer
   * står redan i uppgiften och ritas inte av (regel 3m). Träddiagram som
   * lösningen själv bygger ritas av pennan. */

  /* En rad som inte ryms krymps i stället för att brytas. */
  function k8rad(T, s, x, y) {
    var w = T.adv(s), sc = Math.min(1, 630 / w);
    return T.str(s, x, y, null, sc < 1 ? sc : undefined);
  }
  function k8steg(T, s, x, y) { k8rad(T, s, x, y); T.stepEnd(); }

  /* Svarsrad med bråk: 'Svar: ' + bråk + resten. */
  function k8svarBrak(T, t, n, rest, x, y) {
    var xe = T.str('Svar: ', x, y);
    xe = T.fracH(t, n, xe, y);
    xe = T.str(rest, xe, y);
    T.underline(xe, y + 0.7 * T.s * 100);
    T.stepEnd();
  }

  /* Litet bråk eller decimaltal på en gren, i blått. Etiketten läggs
   * vinkelrätt ut från grenen (uppåt för en gren som går uppåt, nedåt
   * annars), så att den aldrig hamnar på linjen. */
  function k8etikett(T, e, a, b) {
    var acts = T.acts, F = T.s * 100;
    var dx = b[0] - a[0], dy = b[1] - a[1], L0 = Math.sqrt(dx * dx + dy * dy);
    var nx = dy / L0, ny = -dx / L0;
    if (dy > 0) { nx = -nx; ny = -ny; }
    var brak = typeof e !== 'string';
    var hw = brak ? Math.max(T.adv(e[0], 0.5), T.adv(e[1], 0.5)) / 2 + 0.1 * F : T.adv(e, 0.5) / 2;
    var hh = brak ? 0.62 * F : 0.24 * F;
    var dist = hw * Math.abs(nx) + hh * Math.abs(ny) + 0.16 * F;
    var xc = (a[0] + b[0]) / 2 + nx * dist, yc = (a[1] + b[1]) / 2 + ny * dist;
    if (!brak) { T.str(e, xc - T.adv(e, 0.5) / 2, yc + 0.2 * F, V.BLUE, 0.5); return; }
    var yb = yc - 0.1 * F;
    var nw = T.adv(e[0], 0.5), dw = T.adv(e[1], 0.5), w = Math.max(nw, dw) + 0.14 * F;
    T.str(e[0], xc - nw / 2, yb - 0.20 * F, V.BLUE, 0.5);
    acts.push({ kind: 'stroke', color: V.BLUE, pts: V.humanize([[xc - w / 2, yb], [xc + w / 2, yb]]) });
    T.str(e[1], xc - dw / 2, yb + 0.64 * F, V.BLUE, 0.5);
  }

  /* Träddiagram i två steg, ritat gren för gren. g1 = två etiketter,
   * g2 = fyra (övre-övre, övre-undre, undre-övre, undre-undre), n1 och n2
   * nodnamn. Returnerar slutnodernas lägen. */
  function k8trad(T, x0, ymid, g1, g2, n1, n2) {
    var F = T.s * 100, d1 = 84, d2 = 42, xa = x0 + 132;
    var ys = [ymid - d1, ymid + d1];
    var ye = [ys[0] - d2, ys[0] + d2, ys[1] - d2, ys[1] + d2];
    var nb = Math.max(T.adv(n1[0], 0.62), T.adv(n1[1], 0.62));
    var xs = xa - 14 + nb + 10, xb = xs + 128;
    [0, 1].forEach(function (i) {
      T.line([x0, ymid], [xa - 22, ys[i]]);
      k8etikett(T, g1[i], [x0, ymid], [xa - 22, ys[i]]);
      T.pause(140);
    });
    T.str(n1[0], xa - 14, ys[0] + 0.20 * F, null, 0.62);
    T.str(n1[1], xa - 14, ys[1] + 0.20 * F, null, 0.62);
    T.pause(160);
    [0, 1, 2, 3].forEach(function (j) {
      var yp = ys[j >> 1];
      T.line([xs, yp], [xb - 12, ye[j]]);
      k8etikett(T, g2[j], [xs, yp], [xb - 12, ye[j]]);
      T.pause(120);
    });
    for (var j = 0; j < 4; j++) T.str(n2[j], xb - 6, ye[j] + 0.20 * F, null, 0.62);
    return { x: xb, slut: ye, bottom: ye[3] };
  }

  /* -------- tärning och godispåse (ma1a-8.1 ex 1). Ingen variant. */
  window.HANDSKRIFT.registrera('ma1a-tarning', function (cfg, F) {
    var T = V.mathTools(F), acts = T.acts, padL = T.padL, y, xx;
    var tanke = V.mkTanke(T);
    tanke(20, [[['a) Gynnsamma utfall: 5 och 6.']], [['Möjliga utfall: 6.']]], 0);
    y = 240;
    xx = T.str('a) P(minst 5)=', padL, y);
    xx = T.fracH('2', '6', xx, y);
    xx = T.str('=', xx, y);
    xx = T.fracH('1', '3', xx, y);
    T.str('≈0,33', xx, y);
    T.stepEnd();
    y += 3.2 * F;
    k8svarBrak(T, '1', '3', ', cirka 33 %', padL, y);
    tanke(y + 0.7 * F, [[['b) 5 röda av 5+3+2=10']], [['karameller.']]]);
    y += 5.1 * F;
    xx = T.str('b) P(röd)=', padL, y);
    xx = T.fracH('5', '10', xx, y);
    T.str('=0,5=50 %', xx, y);
    T.stepEnd();
    y += 3.0 * F;
    k1svar(T, 'Svar: 0,5, alltså 50 %', padL, y);
    return { acts: acts, contentW: 620, lastBase: y + 0.9 * F, padL: padL };
  });

  /* -------- sannolikhet ur erfarenhet (ma1a-8.1 ex 2). 13 varianter. */
  window.HANDSKRIFT.registrera('ma1a-relfrek', function (cfg, F) {
    var d = variant(RELFREK, cfg);
    var T = V.mathTools(F), acts = T.acts, padL = T.padL, y, xx;
    var tanke = V.mkTanke(T);
    tanke(20, [[['a) Hur stor andel av gångerna']], [['hände det?']]], 0);
    y = 240;
    xx = T.str('a) P(' + d.ev + ')=', padL, y);
    xx = T.fracH(d.k, d.n, xx, y);
    T.str('=' + d.P + '=' + d.pr + ' %', xx, y);
    T.stepEnd();
    y += 3.0 * F;
    k1svar(T, 'Svar: ' + d.P + ', alltså ' + d.pr + ' %', padL, y);
    tanke(y, [[['b) Sannolikheten gånger']], [['antalet.']]]);
    y += 4.0 * F;
    k8steg(T, 'b) ' + d.P + '·' + d.N + '=' + d.b, padL, y);
    y += 2.4 * F;
    k1svar(T, 'Svar: Cirka ' + d.b + ' ' + d.enh, padL, y);
    return { acts: acts, contentW: 620, lastBase: y + 0.9 * F, padL: padL };
  });

  /* -------- summan av två tärningar (ma1a-8.1 ex 3). Ingen variant. */
  window.HANDSKRIFT.registrera('ma1a-tvatarn', function (cfg, F) {
    var T = V.mathTools(F), acts = T.acts, padL = T.padL, y, xx;
    var tanke = V.mkTanke(T);
    tanke(20, [[['a) Summan 7 står i 6 av']], [['de 36 rutorna.']]], 0);
    y = 240;
    xx = T.str('a) P(summan 7)=', padL, y);
    xx = T.fracH('6', '36', xx, y);
    xx = T.str('=', xx, y);
    xx = T.fracH('1', '6', xx, y);
    T.str('≈0,17', xx, y);
    T.stepEnd();
    y += 3.2 * F;
    k8svarBrak(T, '1', '6', ', cirka 17 %', padL, y);
    tanke(y + 0.7 * F, [[['b) 1 och 3, 2 och 2, 3 och 1:']], [['3 rutor.']]]);
    y += 5.1 * F;
    xx = T.str('b) P(summan 4)=', padL, y);
    xx = T.fracH('3', '36', xx, y);
    xx = T.str('=', xx, y);
    xx = T.fracH('1', '12', xx, y);
    T.str('≈0,083', xx, y);
    T.stepEnd();
    y += 3.2 * F;
    k8svarBrak(T, '1', '12', ', cirka 8 %', padL, y);
    return { acts: acts, contentW: 620, lastBase: y + 0.9 * F, padL: padL };
  });

  /* -------- två slantar i ett träddiagram (ma1a-8.2 ex 1). Ingen variant. */
  window.HANDSKRIFT.registrera('ma1a-tvamynt', function (cfg, F) {
    var T = V.mathTools(F), acts = T.acts, padL = T.padL, y, xx;
    var tanke = V.mkTanke(T);
    var h = ['1', '2'];
    tanke(20, [[['Ett träddiagram: varje gren']], [['har sannolikheten en halv.']]], 0);
    var A = k8trad(T, padL + 20, 370, [h, h], [h, h, h, h], ['krona', 'klave'], ['krona', 'klave', 'krona', 'klave']);
    T.stepEnd();
    tanke(A.bottom + 24, [[['a) Översta vägen. Längs en']], [['väg multipliceras talen.']]], 0);
    y = A.bottom + 4.6 * F;
    xx = T.str('a) P(två krona)=', padL, y);
    xx = T.fracH('1', '2', xx, y);
    xx = T.mul(xx, y);
    xx = T.fracH('1', '2', xx, y);
    xx = T.str('=', xx, y);
    xx = T.fracH('1', '4', xx, y);
    T.str('=0,25', xx, y);
    T.stepEnd();
    y += 3.2 * F;
    k8svarBrak(T, '1', '4', ', alltså 25 %', padL, y);
    tanke(y + 0.7 * F, [[['b) Två vägar ger en av varje.']], [['Vägarna adderas.']]]);
    y += 5.1 * F;
    xx = T.str('b) P(en av varje)=', padL, y);
    xx = T.fracH('1', '4', xx, y);
    xx = T.str('+', xx, y);
    T.fracH('1', '4', xx, y);
    T.stepEnd();
    y += 3.4 * F;
    xx = T.str('=', padL, y);
    xx = T.fracH('2', '4', xx, y);
    xx = T.str('=', xx, y);
    xx = T.fracH('1', '2', xx, y);
    T.str('=0,5', xx, y);
    T.stepEnd();
    y += 3.2 * F;
    k8svarBrak(T, '1', '2', ', alltså 50 %', padL, y);
    return { acts: acts, contentW: 620, lastBase: y + 0.9 * F, padL: padL };
  });

  /* -------- två oberoende steg i arbetet (ma1a-8.2 ex 2). 13 varianter. */
  window.HANDSKRIFT.registrera('ma1a-tradjobb', function (cfg, F) {
    var d = variant(TRADJOBB, cfg);
    var T = V.mathTools(F), acts = T.acts, padL = T.padL, y;
    var tanke = V.mkTanke(T);
    tanke(20, [[['Grenarna från samma punkt']], [['blir tillsammans 1.']]], 0);
    var A = k8trad(T, padL + 20, 370, [d.p, d.p1], [d.q, d.q1, d.q, d.q1], [d.ja, d.nej], [d.ja, d.nej, d.ja, d.nej]);
    T.stepEnd();
    tanke(A.bottom + 24, [[['a) Översta vägen.']], [['Multiplicera längs vägen.']]], 0);
    y = A.bottom + 4.6 * F;
    k8steg(T, 'a) ' + d.p + '·' + d.q + '=' + d.A + '=' + d.Ap + ' %', padL, y);
    y += 2.4 * F;
    k1svar(T, 'Svar: ' + d.A + ', alltså ' + d.Ap + ' %', padL, y);
    tanke(y, [[['b) Nedersta vägen.']]]);
    y += 3.4 * F;
    k8steg(T, 'b) ' + d.p1 + '·' + d.q1 + '=' + d.B + '=' + d.Bp + ' %', padL, y);
    y += 2.4 * F;
    k1svar(T, 'Svar: ' + d.B + ', alltså ' + d.Bp + ' %', padL, y);
    return { acts: acts, contentW: 620, lastBase: y + 0.9 * F, padL: padL };
  });

  /* -------- utan att lägga tillbaka (ma1a-8.2 ex 3). Ingen variant. */
  window.HANDSKRIFT.registrera('ma1a-batterier', function (cfg, F) {
    var T = V.mathTools(F), acts = T.acts, padL = T.padL, y, xx;
    var tanke = V.mkTanke(T);
    tanke(20, [[['Efter första draget finns 9 kvar.']], [['Talen i andra steget ändras.']]], 0);
    var A = k8trad(T, padL + 20, 370, [['3', '10'], ['7', '10']], [['2', '9'], ['7', '9'], ['3', '9'], ['6', '9']],
      ['urladdat', 'fungerar'], ['urladdat', 'fungerar', 'urladdat', 'fungerar']);
    T.stepEnd();
    tanke(A.bottom + 24, [[['a) Översta vägen.']]], 0);
    y = A.bottom + 3.8 * F;
    xx = T.str('a) ', padL, y);
    xx = T.fracH('3', '10', xx, y);
    xx = T.mul(xx, y);
    xx = T.fracH('2', '9', xx, y);
    xx = T.str('=', xx, y);
    xx = T.fracH('6', '90', xx, y);
    xx = T.str('=', xx, y);
    xx = T.fracH('1', '15', xx, y);
    T.str('≈0,067', xx, y);
    T.stepEnd();
    y += 3.2 * F;
    k8svarBrak(T, '1', '15', ', cirka 7 %', padL, y);
    tanke(y + 0.7 * F, [[['b) Nedersta vägen.']]]);
    y += 4.5 * F;
    xx = T.str('b) ', padL, y);
    xx = T.fracH('7', '10', xx, y);
    xx = T.mul(xx, y);
    xx = T.fracH('6', '9', xx, y);
    xx = T.str('=', xx, y);
    xx = T.fracH('42', '90', xx, y);
    xx = T.str('=', xx, y);
    xx = T.fracH('7', '15', xx, y);
    T.str('≈0,47', xx, y);
    T.stepEnd();
    y += 3.2 * F;
    k8svarBrak(T, '7', '15', ', cirka 47 %', padL, y);
    return { acts: acts, contentW: 620, lastBase: y + 0.9 * F, padL: padL };
  });

  /* -------- vänd på frågan (ma1a-8.3 ex 1). Ingen variant. */
  window.HANDSKRIFT.registrera('ma1a-komplement', function (cfg, F) {
    var T = V.mathTools(F), acts = T.acts, padL = T.padL, y, xx;
    var tanke = V.mkTanke(T);
    tanke(20, [[['a) Inte regn är komplementet']], [['till regn.']]], 0);
    y = 240;
    k8steg(T, 'a) P(inte regn)=1-0,35=0,65', padL, y);
    y += 2.4 * F;
    k1svar(T, 'Svar: 0,65, alltså 65 %', padL, y);
    tanke(y, [[['b) Minst en sexa är komplementet']], [['till ingen sexa.']]]);
    y += 4.4 * F;
    xx = T.str('b) P(ingen sexa)=', padL, y);
    xx = T.fracH('5', '6', xx, y);
    xx = T.mul(xx, y);
    xx = T.fracH('5', '6', xx, y);
    xx = T.str('=', xx, y);
    T.fracH('25', '36', xx, y);
    T.stepEnd();
    y += 3.4 * F;
    xx = T.str('P(minst en sexa)=1-', padL, y);
    T.fracH('25', '36', xx, y);
    T.stepEnd();
    y += 3.4 * F;
    xx = T.str('=', padL, y);
    xx = T.fracH('11', '36', xx, y);
    T.str('≈0,31', xx, y);
    T.stepEnd();
    y += 3.2 * F;
    k8svarBrak(T, '11', '36', ', cirka 31 %', padL, y);
    return { acts: acts, contentW: 620, lastBase: y + 0.9 * F, padL: padL };
  });

  /* -------- minst en gång (ma1a-8.3 ex 2). 13 varianter. */
  window.HANDSKRIFT.registrera('ma1a-minsten', function (cfg, F) {
    var d = variant(MINSTEN, cfg);
    var T = V.mathTools(F), acts = T.acts, padL = T.padL, y;
    var tanke = V.mkTanke(T);
    tanke(20, [[['Minst en är komplementet till']], [['ingen. Varje gång: 1-' + d.p + '=' + d.q + '.']]], 0);
    y = 240;
    k8steg(T, 'P(' + d.ingT + ')=' + d.q + d.n + d.eq + d.ingR, padL, y);
    y += 2.6 * F;
    k8steg(T, 'P(' + d.minT + ')=1-' + d.ingR + '=' + d.minR, padL, y);
    y += 2.4 * F;
    k1svar(T, d.svar, padL, y);
    return { acts: acts, contentW: 620, lastBase: y + 0.9 * F, padL: padL };
  });

  /* -------- lotteriet (ma1a-8.3 ex 3). Ingen variant. */
  window.HANDSKRIFT.registrera('ma1a-lotteri', function (cfg, F) {
    var T = V.mathTools(F), acts = T.acts, padL = T.padL, y, xx;
    var tanke = V.mkTanke(T);
    tanke(20, [[['a) 1+5+20=26 vinstlotter']], [['av 1 000.']]], 0);
    y = 240;
    xx = T.str('a) P(vinst)=', padL, y);
    xx = T.fracH('26', '1 000', xx, y);
    T.str('=0,026=2,6 %', xx, y);
    T.stepEnd();
    y += 3.0 * F;
    k1svar(T, 'Svar: 0,026, alltså 2,6 %', padL, y);
    tanke(y, [[['b) Vinsterna delat med vad']], [['lotterna kostar.']]]);
    y += 4.0 * F;
    k8steg(T, 'b) 2 000+5·500+20·100=6 500', padL, y);
    y += 2.4 * F;
    k8steg(T, '1 000·10=10 000', padL, y);
    y += 2.8 * F;
    xx = T.fracH('6 500', '10 000', padL, y);
    T.str('=0,65=65 %', xx, y);
    T.stepEnd();
    y += 3.0 * F;
    k1svar(T, 'Svar: 65 %', padL, y);
    return { acts: acts, contentW: 620, lastBase: y + 0.9 * F, padL: padL };
  });

  /* ===== slut etapp 14a ===== */
  /* ===== ma1a-8.4 till 8.S (etapp 14b) ===== */
  /* Tabellen för ma1a-8.4 är genererad tillsammans med textlösningarna (samma tal). */
  var AVVIK = {
    "standard":{"vals":"24+22+55+26+23","sum":"150","mv":"30","sorted":["22","23","24","26","55"],"med":"24","enh":"min","ut":"55","upp":"upp"},
    "barn":{"vals":"46+48+44+47+15","sum":"200","mv":"40","sorted":["15","44","46","47","48"],"med":"46","enh":"barn","ut":"15","upp":"ner"},
    "bygg":{"vals":"32+30+34+31+8","sum":"135","mv":"27","sorted":["8","30","31","32","34"],"med":"31","enh":"m²","ut":"8","upp":"ner"},
    "el":{"vals":"110+95+105+100+240","sum":"650","mv":"130","sorted":["95","100","105","110","240"],"med":"105","enh":"min","ut":"240","upp":"upp"},
    "fordon":{"vals":"22+25+20+23+60","sum":"150","mv":"30","sorted":["20","22","23","25","60"],"med":"23","enh":"min","ut":"60","upp":"upp"},
    "frisor":{"vals":"30+28+32+30+55","sum":"175","mv":"35","sorted":["28","30","30","32","55"],"med":"30","enh":"min","ut":"55","upp":"upp"},
    "handel":{"vals":"42+38+45+40+110","sum":"275","mv":"55","sorted":["38","40","42","45","110"],"med":"42","enh":"tusen kr","ut":"110","upp":"upp"},
    "hotell":{"vals":"85+90+88+92+195","sum":"550","mv":"110","sorted":["85","88","90","92","195"],"med":"90","enh":"gäster","ut":"195","upp":"upp"},
    "industri":{"vals":"42+44+41+43+95","sum":"265","mv":"53","sorted":["41","42","43","44","95"],"med":"43","enh":"s","ut":"95","upp":"upp"},
    "natur":{"vals":"33+30+35+32+10","sum":"140","mv":"28","sorted":["10","30","32","33","35"],"med":"32","enh":"liter","ut":"10","upp":"ner"},
    "restaurang":{"vals":"85+92+88+90+35","sum":"390","mv":"78","sorted":["35","85","88","90","92"],"med":"88","enh":"luncher","ut":"35","upp":"ner"},
    "vvs":{"vals":"45+50+40+55+160","sum":"350","mv":"70","sorted":["40","45","50","55","160"],"med":"50","enh":"min","ut":"160","upp":"upp"},
    "vard":{"vals":"20+25+22+23+60","sum":"150","mv":"30","sorted":["20","22","23","25","60"],"med":"23","enh":"min","ut":"60","upp":"upp"}
  };

  /* Tabellen för ma1a-8.5 är genererad tillsammans med textlösningarna (samma tal). */
  var FELMARG = {
    "standard":{"k":"140","n":"400","a":"0,35","p":"35","inner":"5,6875","f":"4,6743...","fr":"4,7","lo":"30,3","hi":"39,7"},
    "barn":{"k":"300","n":"400","a":"0,75","p":"75","inner":"4,6875","f":"4,2435...","fr":"4,2","lo":"70,8","hi":"79,2"},
    "bygg":{"k":"500","n":"625","a":"0,8","p":"80","inner":"2,56","f":"3,136","fr":"3,1","lo":"76,9","hi":"83,1"},
    "el":{"k":"280","n":"400","a":"0,7","p":"70","inner":"5,25","f":"4,4909...","fr":"4,5","lo":"65,5","hi":"74,5"},
    "fordon":{"k":"320","n":"400","a":"0,8","p":"80","inner":"4","f":"3,92","fr":"3,9","lo":"76,1","hi":"83,9"},
    "frisor":{"k":"340","n":"400","a":"0,85","p":"85","inner":"3,1875","f":"3,4993...","fr":"3,5","lo":"81,5","hi":"88,5"},
    "handel":{"k":"1 625","n":"2 500","a":"0,65","p":"65","inner":"0,91","f":"1,8697...","fr":"1,9","lo":"63,1","hi":"66,9"},
    "hotell":{"k":"700","n":"1 000","a":"0,7","p":"70","inner":"2,1","f":"2,8403...","fr":"2,8","lo":"67,2","hi":"72,8"},
    "industri":{"k":"20","n":"400","a":"0,05","p":"5","inner":"1,1875","f":"2,1359...","fr":"2,1","lo":"2,9","hi":"7,1"},
    "natur":{"k":"96","n":"400","a":"0,24","p":"24","inner":"4,56","f":"4,1854...","fr":"4,2","lo":"19,8","hi":"28,2"},
    "restaurang":{"k":"410","n":"500","a":"0,82","p":"82","inner":"2,952","f":"3,3676...","fr":"3,4","lo":"78,6","hi":"85,4"},
    "vvs":{"k":"48","n":"400","a":"0,12","p":"12","inner":"2,64","f":"3,1846...","fr":"3,2","lo":"8,8","hi":"15,2"},
    "vard":{"k":"425","n":"500","a":"0,85","p":"85","inner":"2,55","f":"3,1299...","fr":"3,1","lo":"81,9","hi":"88,1"}
  };

  /* Tabellen för ma1a-8.6 är genererad tillsammans med textlösningarna (samma tal). */
  var TREND = {
    "standard":{"sort":"positiv","lut":"uppåt","km":"y=8·x-75","ins":"y=8·25-75=125","yp":"125","yE":"glassar","xp":"25","o1":"Ja. När det är varmt vill fler","o2":"äta något kallt."},
    "barn":{"sort":"positiv","lut":"uppåt","km":"y=3·x-1","ins":"y=3·5-1=14","yp":"14","yE":"minuter","xp":"5","o1":"Ja. Äldre barn har lättare","o2":"att koncentrera sig länge."},
    "bygg":{"sort":"negativ","lut":"nedåt","km":"y=-0,4·x+9","ins":"y=-0,4·10+9=5","yp":"5","yE":"dygn","xp":"10","o1":"Ja. Betongen härdar","o2":"snabbare när det är varmt."},
    "el":{"sort":"negativ","lut":"nedåt","km":"y=-2·x+41","ins":"y=-2·(-8)+41=57","yp":"57","yE":"kWh","xp":"−8","o1":"Ja. När det är kallt måste","o2":"pumpen ge mer värme."},
    "fordon":{"sort":"positiv","lut":"uppåt","km":"y=0,05·x+1,5","ins":"y=0,05·86+1,5=5,8","yp":"5,8","yE":"liter per 100 km","xp":"86","o1":"Ja. Luftmotståndet blir","o2":"större ju fortare bilen kör."},
    "frisor":{"sort":"positiv","lut":"uppåt","km":"y=1,5·x+45","ins":"y=1,5·34+45=96","yp":"96","yE":"minuter","xp":"34","o1":"Ja. Mer hår tar längre tid","o2":"att färga."},
    "handel":{"sort":"positiv","lut":"uppåt","km":"y=0,12·x+4","ins":"y=0,12·800+4=100","yp":"100","yE":"tusen kr","xp":"800","o1":"Ja. Fler besökare betyder","o2":"fler som handlar."},
    "hotell":{"sort":"negativ","lut":"nedåt","km":"y=-0,06·x+146","ins":"y=-0,06·1 150+146=77","yp":"77","yE":"%","xp":"1 150","o1":"Ja. Ett högre pris gör att","o2":"färre gäster bokar."},
    "industri":{"sort":"negativ","lut":"nedåt","km":"y=-0,36·x+114","ins":"y=-0,36·210+114=38,4","yp":"38,4","yE":"minuter","xp":"210","o1":"Ja. Högre hastighet ger mer","o2":"värme och slitage på verktyget."},
    "natur":{"sort":"positiv","lut":"uppåt","km":"y=0,036·x+2,8","ins":"y=0,036·75+2,8=5,5","yp":"5,5","yE":"ton per hektar","xp":"75","o1":"Ja. Kväve är näring som","o2":"växterna behöver för att växa."},
    "restaurang":{"sort":"negativ","lut":"nedåt","km":"y=-2·x+70","ins":"y=-2·8+70=54","yp":"54","yE":"portioner","xp":"8","o1":"Ja. När det är kallt","o2":"vill fler äta något varmt."},
    "vvs":{"sort":"negativ","lut":"nedåt","km":"y=-0,2·x+5","ins":"y=-0,2·(-8)+5=6,6","yp":"6,6","yE":"MWh","xp":"−8","o1":"Ja. När det är kallt","o2":"går det åt mer värme."},
    "vard":{"sort":"positiv","lut":"uppåt","km":"y=1,5·x","ins":"y=1,5·7=10,5","yp":"10,5","yE":"%","xp":"7","o1":"Ja. Muskler som inte används","o2":"blir svagare."}
  };

  /* ======== Kapitel 8, del 2 (ma1a-8.4 till 8.6). Uppgifternas diagram
   * står redan i uppgiften och ritas inte av (regel 3m). Resonemang
   * skrivs som korta rader, en tanke per klicksteg. */

  /* Talrad där ett av talen (index mitt) stryks under i blått. */
  function k9radMitt(T, tal, mitt, x, y) {
    var xx = x, F = T.s * 100;
    for (var i = 0; i < tal.length; i++) {
      var s = tal[i] + (i < tal.length - 1 ? ', ' : '');
      var x0 = xx;
      xx = T.str(s, xx, y);
      if (i === mitt) {
        var x1 = x0 + T.adv(tal[i]);
        T.acts.push({ kind: 'stroke', color: V.BLUE, pts: V.humanize([[x0, y + 0.22 * F], [x1, y + 0.22 * F]]) });
      }
    }
    T.stepEnd();
  }
  /* Rot över ett bråk (samma mått som rotFrac i handskrift.js). */
  function k9rotFrac(T, numS, denS, x0, yb) {
    var F = T.s * 100, w = T.fracW(numS, denS), top = yb - 1.76 * F;
    T.acts.push({ kind: 'stroke', pts: [
      [x0, yb - 0.50 * F], [x0 + 0.10 * F, yb - 0.62 * F],
      [x0 + 0.23 * F, yb + 0.42 * F], [x0 + 0.46 * F, top],
      [x0 + 0.56 * F + w + 0.12 * F, top]] });
    T.pause(160);
    T.fracH(numS, denS, x0 + 0.56 * F, yb);
    return x0 + 0.56 * F + w + 0.18 * F;
  }
  var k9enh = function (e) { return e === 'm²' ? 'm^2' : e; };

  /* -------- lägesmått (ma1a-8.4 ex 1). Ingen variant. */
  window.HANDSKRIFT.registrera('ma1a-lagesmatt', function (cfg, F) {
    var T = V.mathTools(F), acts = T.acts, padL = T.padL, y, xx;
    var tanke = V.mkTanke(T);
    tanke(20, [[['a) Summan av målen delat']], [['med antalet matcher, 9.']]], 0);
    y = 240;
    k8steg(T, 'a) 3+1+0+4+1+2+1+6+0=18', padL, y);
    y += 2.8 * F;
    xx = T.fracH('18', '9', padL, y);
    T.str('=2', xx, y);
    T.stepEnd();
    y += 3.0 * F;
    k1svar(T, 'Svar: 2 mål', padL, y);
    tanke(y, [[['b) Sortera. Det mittersta av']], [['nio värden är det femte.']]]);
    y += 4.0 * F;
    k9radMitt(T, ['0', '0', '1', '1', '1', '2', '3', '4', '6'], 4, padL, y);
    y += 2.4 * F;
    k1svar(T, 'Svar: 1 mål', padL, y);
    tanke(y, [[['c) Vilket värde förekommer']], [['flest gånger?']]]);
    y += 4.0 * F;
    k8steg(T, 'c) 1 förekommer tre gånger', padL, y);
    y += 2.4 * F;
    k1svar(T, 'Svar: 1 mål', padL, y);
    return { acts: acts, contentW: 620, lastBase: y + 0.9 * F, padL: padL };
  });

  /* -------- ett avvikande värde (ma1a-8.4 ex 2). 13 varianter. */
  window.HANDSKRIFT.registrera('ma1a-avvikande', function (cfg, F) {
    var d = variant(AVVIK, cfg);
    var T = V.mathTools(F), acts = T.acts, padL = T.padL, y, xx;
    var tanke = V.mkTanke(T), enh = k9enh(d.enh);
    tanke(20, [[['a) Summan delat med']], [['antalet värden, 5.']]], 0);
    y = 240;
    k8steg(T, 'a) ' + d.vals + '=' + d.sum, padL, y);
    y += 2.8 * F;
    xx = T.fracH(d.sum, '5', padL, y);
    T.str('=' + d.mv, xx, y);
    T.stepEnd();
    y += 3.0 * F;
    k1svar(T, 'Svar: ' + d.mv + ' ' + enh, padL, y);
    tanke(y, [[['b) Sortera. Medianen är']], [['det mittersta värdet.']]]);
    y += 4.0 * F;
    k9radMitt(T, d.sorted, 2, padL, y);
    y += 2.4 * F;
    k1svar(T, 'Svar: ' + d.med + ' ' + enh, padL, y);
    tanke(y, [[['c) ' + d.ut + ' drar ' + d.upp + ' medelvärdet.']], [['Medianen påverkas inte.']]]);
    y += 4.0 * F;
    k1svar(T, 'Svar: Medianen, ' + d.med + ' ' + enh, padL, y);
    return { acts: acts, contentW: 620, lastBase: y + 0.9 * F, padL: padL };
  });

  /* -------- avhuggen axel (ma1a-8.4 ex 3). Ingen variant. */
  window.HANDSKRIFT.registrera('ma1a-avhuggen', function (cfg, F) {
    var T = V.mathTools(F), acts = T.acts, padL = T.padL, y, xx;
    var tanke = V.mkTanke(T);
    tanke(20, [[['a) I diagram A syns bara']], [['delen ovanför 11 800.']]], 0);
    y = 240;
    k8steg(T, 'a) 12 000-11 800=200', padL, y);
    y += 2.4 * F;
    k8steg(T, '12 600-11 800=800', padL, y);
    y += 2.8 * F;
    xx = T.fracH('800', '200', padL, y);
    T.str('=4', xx, y);
    T.stepEnd();
    y += 3.0 * F;
    k1svar(T, 'Svar: 4 gånger så hög', padL, y);
    tanke(y, [[['b) Ökningen jämförs med']], [['antalet år 2024.']]]);
    y += 4.0 * F;
    k8steg(T, 'b) 12 600-12 000=600', padL, y);
    y += 2.8 * F;
    xx = T.fracH('600', '12 000', padL, y);
    T.str('=0,05=5 %', xx, y);
    T.stepEnd();
    y += 3.0 * F;
    k1svar(T, 'Svar: 5 %', padL, y);
    return { acts: acts, contentW: 620, lastBase: y + 0.9 * F, padL: padL };
  });

  /* -------- granska en undersökning (ma1a-8.5 ex 1). Ingen variant. */
  window.HANDSKRIFT.registrera('ma1a-felkallor', function (cfg, F) {
    var T = V.mathTools(F), acts = T.acts, padL = T.padL, y;
    var tanke = V.mkTanke(T);
    tanke(20, [[['a) Vilka ska undersökningen']], [['säga något om?']]], 0);
    y = 240;
    k1svar(T, 'Svar: Kommunens invånare', padL, y);
    tanke(y, [[['b) Vilka tillfrågas, och']], [['hur är frågan ställd?']]]);
    y += 4.0 * F;
    k8steg(T, '1. Urvalsfel: de vid gymmet', padL, y);
    y += 2.2 * F;
    k8steg(T, 'tränar oftare än andra.', padL, y);
    y += 2.8 * F;
    k8steg(T, '2. Ledande fråga: Du tränar väl', padL, y);
    y += 2.2 * F;
    k8steg(T, 'styr svaret mot ja.', padL, y);
    y += 2.8 * F;
    k1svar(T, 'Svar: Urvalsfel och en ledande fråga', padL, y);
    return { acts: acts, contentW: 620, lastBase: y + 0.9 * F, padL: padL };
  });

  /* -------- andel, felmarginal och intervall (ma1a-8.5 ex 2). 13 varianter. */
  window.HANDSKRIFT.registrera('ma1a-felmarg', function (cfg, F) {
    var d = variant(FELMARG, cfg);
    var T = V.mathTools(F), acts = T.acts, padL = T.padL, y, xx;
    var tanke = V.mkTanke(T);
    tanke(20, [[['a) Antalet delat med']], [['hela stickprovet.']]], 0);
    y = 240;
    xx = T.str('a) ', padL, y);
    xx = T.fracH(d.k, d.n, xx, y);
    T.str('=' + d.a + '=' + d.p + ' %', xx, y);
    T.stepEnd();
    y += 3.0 * F;
    k1svar(T, 'Svar: ' + d.p + ' %', padL, y);
    tanke(y, [[['b) Formeln behöver andelen p']], [['i procent och antalet n.']]]);
    y += 4.6 * F;
    xx = T.str('b) f=1,96·', padL, y);
    k9rotFrac(T, 'p(100-p)', 'n', xx, y);
    T.stepEnd();
    y += 3.2 * F;
    k8steg(T, 'p=' + d.p + ' och n=' + d.n, padL, y);
    y += 3.4 * F;
    xx = T.str('f=1,96·', padL, y);
    k9rotFrac(T, d.p + '(100-' + d.p + ')', d.n, xx, y);
    T.stepEnd();
    tanke(y, [[['Räkna ut det som står under']], [['rottecknet först.']]], 1.3);
    y += 4.4 * F;
    xx = T.str('f=1,96·', padL, y);
    xx = T.rot(d.inner, xx, y);
    T.str('=' + d.f, xx, y);
    T.stepEnd();
    y += 2.6 * F;
    k8steg(T, '≈' + d.fr, padL, y);
    y += 2.4 * F;
    k1svar(T, 'Svar: ' + d.fr + ' procentenheter', padL, y);
    tanke(y, [[['c) Resultatet plus och minus']], [['felmarginalen.']]]);
    y += 4.0 * F;
    k8steg(T, 'c) ' + d.p + '-' + d.fr + '=' + d.lo, padL, y);
    y += 2.4 * F;
    k8steg(T, d.p + '+' + d.fr + '=' + d.hi, padL, y);
    y += 2.6 * F;
    k1svar(T, 'Svar: Mellan ' + d.lo + ' % och ' + d.hi + ' %', padL, y);
    return { acts: acts, contentW: 620, lastBase: y + 0.9 * F, padL: padL };
  });

  /* -------- signifikans (ma1a-8.5 ex 3). Ingen variant. */
  window.HANDSKRIFT.registrera('ma1a-signifikans', function (cfg, F) {
    var T = V.mathTools(F), acts = T.acts, padL = T.padL, y;
    var tanke = V.mkTanke(T);
    tanke(20, [[['a) Hur stor är ökningen?']], [['Jämför med felmarginalen.']]], 0);
    y = 240;
    k8steg(T, 'a) 36-32=4 procentenheter', padL, y);
    y += 2.4 * F;
    k8steg(T, '4 är större än 2,9', padL, y);
    y += 2.4 * F;
    k1svar(T, 'Svar: Ja, större än felmarginalen', padL, y);
    tanke(y, [[['b) Samma jämförelse']], [['med 34 %.']]]);
    y += 4.0 * F;
    k8steg(T, 'b) 34-32=2 procentenheter', padL, y);
    y += 2.4 * F;
    k8steg(T, '2 är mindre än 2,9', padL, y);
    tanke(y, [[['Då kan ökningen bero på']], [['slumpen i urvalet.']]]);
    y += 4.0 * F;
    k1svar(T, 'Svar: Nej, mindre än felmarginalen', padL, y);
    return { acts: acts, contentW: 620, lastBase: y + 0.9 * F, padL: padL };
  });

  /* -------- glass och drunkning (ma1a-8.6 ex 1). Ingen variant. */
  window.HANDSKRIFT.registrera('ma1a-skensamband', function (cfg, F) {
    var T = V.mathTools(F), acts = T.acts, padL = T.padL, y;
    var tanke = V.mkTanke(T);
    tanke(20, [[['a) Punkterna ligger tätt längs']], [['en linje som lutar uppåt.']]], 0);
    y = 240;
    k1svar(T, 'Svar: Stark positiv korrelation', padL, y);
    tanke(y, [[['b) Vad får både glassen och']], [['badandet att öka?']]]);
    y += 4.0 * F;
    k8steg(T, 'Varmt väder ger mer glass.', padL, y);
    y += 2.4 * F;
    k8steg(T, 'Varmt väder ger fler som badar,', padL, y);
    y += 2.2 * F;
    k8steg(T, 'och fler som badar ger fler olyckor.', padL, y);
    y += 2.8 * F;
    k1svar(T, 'Svar: Nej, det är ett skensamband', padL, y);
    return { acts: acts, contentW: 620, lastBase: y + 0.9 * F, padL: padL };
  });

  /* -------- trendlinje och orsak (ma1a-8.6 ex 2). 13 varianter. */
  window.HANDSKRIFT.registrera('ma1a-trendlinje', function (cfg, F) {
    var d = variant(TREND, cfg);
    var T = V.mathTools(F), acts = T.acts, padL = T.padL, y;
    var tanke = V.mkTanke(T);
    tanke(20, [[['a) Punkterna ligger tätt längs']], [['en linje som lutar ' + d.lut + '.']]], 0);
    y = 240;
    k1svar(T, 'Svar: Stark ' + d.sort + ' korrelation', padL, y);
    tanke(y, [[['b) Sätt in x=' + d.xp + ' i']], [['trendlinjens formel.']]]);
    y += 4.0 * F;
    k8steg(T, 'b) ' + d.km, padL, y);
    y += 2.4 * F;
    k8steg(T, d.ins, padL, y);
    y += 2.4 * F;
    k1svar(T, 'Svar: Cirka ' + d.yp + ' ' + d.yE, padL, y);
    tanke(y, [[['c) Kan det ena påverka']], [['det andra?']]]);
    y += 4.0 * F;
    k8steg(T, 'c) ' + d.o1, padL, y);
    y += 2.2 * F;
    k8steg(T, d.o2, padL, y);
    y += 2.8 * F;
    k1svar(T, 'Svar: Ja, det är troligt', padL, y);
    return { acts: acts, contentW: 620, lastBase: y + 0.9 * F, padL: padL };
  });

  /* -------- brandmännen (ma1a-8.6 ex 3). Ingen variant. */
  window.HANDSKRIFT.registrera('ma1a-brandman', function (cfg, F) {
    var T = V.mathTools(F), acts = T.acts, padL = T.padL, y;
    var tanke = V.mkTanke(T);
    tanke(20, [[['a) Fler brandmän hör ihop']], [['med större skador.']]], 0);
    y = 240;
    k1svar(T, 'Svar: Positiv korrelation', padL, y);
    tanke(y, [[['b) Vad avgör både antalet']], [['brandmän och skadorna?']]]);
    y += 4.0 * F;
    k8steg(T, 'En stor brand ger stora skador.', padL, y);
    y += 2.4 * F;
    k8steg(T, 'Till en stor brand skickas', padL, y);
    y += 2.2 * F;
    k8steg(T, 'många brandmän.', padL, y);
    y += 2.8 * F;
    k1svar(T, 'Svar: Nej, brandens storlek styr båda', padL, y);
    return { acts: acts, contentW: 620, lastBase: y + 0.9 * F, padL: padL };
  });

  /* ===== slut etapp 14b ===== */
})();
