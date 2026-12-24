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
    standard: { g: '6 400', p: 5, ff: '1,05', ny: '6 720', a: '320', b: 10, bv: '640', enh: 'kr' },
    barn: { g: '4 800', p: 15, ff: '1,15', ny: '5 520', a: '720', b: 10, bv: '480', enh: 'kr' },
    bygg: { g: '3 600', p: 12, ff: '1,12', ny: '4 032', a: '432', b: 1, bv: '36', enh: 'kr' },
    el: { g: '650', p: 8, ff: '1,08', ny: '702', a: '52', b: 1, bv: '6,5', enh: 'kr' },
    fordon: { g: '900', p: 10, ff: '1,10', ny: '990', a: '90', b: 10, bv: '90', enh: 'kr' },
    frisor: { g: '520', p: 5, ff: '1,05', ny: '546', a: '26', b: 10, bv: '52', enh: 'kr' },
    handel: { g: '1 250', p: 8, ff: '1,08', ny: '1 350', a: '100', b: 1, bv: '12,5', enh: 'kr' },
    hotell: { g: '1 400', p: 25, ff: '1,25', ny: '1 750', a: '350', b: 10, bv: '140', enh: 'kr' },
    industri: { g: '1 200', p: 15, ff: '1,15', ny: '1 380', a: '180', b: 10, bv: '120', enh: 'detaljer' },
    natur: { g: '30', p: 10, ff: '1,10', ny: '33', a: '3', b: 10, bv: '3', enh: 'liter' },
    restaurang: { g: '125', p: 8, ff: '1,08', ny: '135', a: '10', b: 1, bv: '1,25', enh: 'kr' },
    vvs: { g: '2 400', p: 5, ff: '1,05', ny: '2 520', a: '120', b: 10, bv: '240', enh: 'm^3' },
    vard: { g: '24 000', p: 4, ff: '1,04', ny: '24 960', a: '960', b: 1, bv: '240', enh: 'kr' }
  };

  /* ------- scener: ökning och minskning med förändringsfaktor -----------
   * ma1a-4.3 exempel 1 (ökning) och exempel 2 (minskning). Gamla värdet
   * ändras med p %. Förändringsfaktorn räknas fram i procentform och
   * skrivs om i decimalform, sedan gånger det gamla värdet. Samma
   * uppställning och samma antal klicksteg för båda, så de delar en
   * layoutfunktion. Tabellerna är genererade tillsammans med
   * textlösningarna (samma tal). */
  var MINSKNING = {
    standard: { g: '180 000', p: 15, ff: '0,85', ny: '153 000', a: '27 000', b: 10, bv: '18 000', enh: 'kr' },
    barn: { g: '160', p: 25, ff: '0,75', ny: '120', a: '40', b: 10, bv: '16', enh: 'kr' },
    bygg: { g: '32 000', p: 20, ff: '0,80', ny: '25 600', a: '6 400', b: 10, bv: '3 200', enh: 'kr' },
    el: { g: '18 000', p: 35, ff: '0,65', ny: '11 700', a: '6 300', b: 10, bv: '1 800', enh: 'kWh' },
    fordon: { g: '1 200', p: 10, ff: '0,90', ny: '1 080', a: '120', b: 10, bv: '120', enh: 'liter' },
    frisor: { g: '1 800', p: 20, ff: '0,80', ny: '1 440', a: '360', b: 10, bv: '180', enh: 'kr' },
    handel: { g: '2 400', p: 35, ff: '0,65', ny: '1 560', a: '840', b: 10, bv: '240', enh: 'kr' },
    hotell: { g: '4 800', p: 30, ff: '0,70', ny: '3 360', a: '1 440', b: 10, bv: '480', enh: 'kr' },
    industri: { g: '250', p: 40, ff: '0,60', ny: '150', a: '100', b: 10, bv: '25', enh: 'detaljer' },
    natur: { g: '8 000', p: 25, ff: '0,75', ny: '6 000', a: '2 000', b: 10, bv: '800', enh: 'kg' },
    restaurang: { g: '160', p: 15, ff: '0,85', ny: '136', a: '24', b: 10, bv: '16', enh: 'bullar' },
    vvs: { g: '240', p: 15, ff: '0,85', ny: '204', a: '36', b: 10, bv: '24', enh: 'MWh' },
    vard: { g: '75', p: 8, ff: '0,92', ny: '69', a: '6', b: 1, bv: '0,75', enh: 'kg' }
  };

  /* Kontrollen i tankebubblan: räkna ändringen via 10 % eller 1 % (d.b). */
  function kontroll(d, op, ny) {
    var slut = d.g + op + d.a + ' = ' + ny + '.';
    if (String(d.b) === String(d.p)) return [[['Kontroll: ' + d.p + ' % är ' + d.a + ',']], [['och ' + slut]]];
    return [[['Kontroll: ' + d.b + ' % är ' + d.bv + '.']], [[d.p + ' % är då ' + d.a + ', och']], [[slut]]];
  }

  function ffScen(tabell, okning) {
    return function (cfg, F) {
      var d = variant(tabell, cfg);
      var T = V.mathTools(F), acts = T.acts, padL = T.padL, y, xx, xe;
      var tanke = V.mkTanke(T);
      var ord = okning
        ? { en: 'En ökning', gor: 'läggs till', op: '+', ny: 100 + d.p, tk: ' + ' }
        : { en: 'En minskning', gor: 'dras bort från', op: '-', ny: 100 - d.p, tk: ' − ' };

      tanke(20, [
        [['Det gamla värdet är 100 %.']],
        [[ord.en + ' med ' + d.p + ' %']],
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

      tanke(y, kontroll(d, ord.tk, d.ny));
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

  /* ------- scen: förändringen i procent ur två värden (ma1a-4.3 ex 4) ----
   * Nya värdet delat med det gamla, procentform, resten upp till 100 %. */
  var TVAVARDEN = {
    standard: { g: '1 500', n: '1 200', f: '0,80', h: '80', p: '20', a: '300', b: 10, bv: '150' },
    barn: { g: '5 000', n: '4 400', f: '0,88', h: '88', p: '12', a: '600', b: 1, bv: '50' },
    bygg: { g: '50', n: '42', f: '0,84', h: '84', p: '16', a: '8', b: 1, bv: '0,5' },
    el: { g: '750', n: '300', f: '0,40', h: '40', p: '60', a: '450', b: 10, bv: '75' },
    fordon: { g: '400', n: '352', f: '0,88', h: '88', p: '12', a: '48', b: 1, bv: '4' },
    frisor: { g: '120', n: '90', f: '0,75', h: '75', p: '25', a: '30', b: 10, bv: '12' },
    handel: { g: '800', n: '560', f: '0,70', h: '70', p: '30', a: '240', b: 10, bv: '80' },
    hotell: { g: '250', n: '200', f: '0,80', h: '80', p: '20', a: '50', b: 10, bv: '25' },
    industri: { g: '250', n: '210', f: '0,84', h: '84', p: '16', a: '40', b: 1, bv: '2,5' },
    natur: { g: '800', n: '480', f: '0,60', h: '60', p: '40', a: '320', b: 10, bv: '80' },
    restaurang: { g: '2 000', n: '1 500', f: '0,75', h: '75', p: '25', a: '500', b: 10, bv: '200' },
    vvs: { g: '15', n: '9', f: '0,60', h: '60', p: '40', a: '6', b: 10, bv: '1,5' },
    vard: { g: '25', n: '18', f: '0,72', h: '72', p: '28', a: '7', b: 1, bv: '0,25' }
  };

  window.HANDSKRIFT.registrera('ma1a-tvavarden', function (cfg, F) {
    var d = variant(TVAVARDEN, cfg);
    var T = V.mathTools(F), acts = T.acts, padL = T.padL, y, xx, xe;
    var tanke = V.mkTanke(T);
    tanke(20, [
      [['Jag jämför med det gamla']],
      [['värdet, ' + d.g + '. Det ska']],
      [['stå i nämnaren.']]
    ], 0);
    y = 190;
    etikett(T, 'Nya värdet delat med det gamla', padL, y, F);
    xx = T.str('faktorn=', padL, y);
    xx = T.fracH(d.n, d.g, xx, y);
    T.stepEnd();
    T.str('=' + d.f, xx, y);
    T.stepEnd();

    tanke(y, [
      [['I procentform ser jag hur']],
      [['mycket som är kvar.']]
    ], 1.9);
    y += 4.4 * F;
    T.str(d.f + '=' + d.h + ' %', padL, y);
    T.stepEnd();

    tanke(y, [
      [['Det gamla värdet var 100 %.']],
      [['Resten är minskningen.']]
    ]);
    y += 3.4 * F;
    T.str('Minskningen', padL, y - 1.6 * F, null, 0.62);
    T.str('100 %-' + d.h + ' %=' + d.p + ' %', padL, y);
    T.stepEnd();

    tanke(y, kontroll(d, ' − ', d.n));
    y += 2.4 * F;
    xe = T.str('Svar: ' + d.p + ' %', padL, y);
    T.underline(xe, y);
    T.stepEnd();
    return { acts: acts, contentW: 620, lastBase: y + 0.9 * F, padL: padL };
  });

  /* ======================================================================
   * ma1a-4.1 Procent: delen, det hela och andelen
   * Tabellerna är genererade tillsammans med textlösningarna (samma tal).
   * ==================================================================== */
  var DELEN = {
    standard: { h: '1 200', p: '65', pd: '0,65', d: '780', enh: 'biljetter', lo: '60', hi: '70', dl: '720', dh: '840' },
    barn: { h: '24 000', p: '35', pd: '0,35', d: '8 400', enh: 'kr', lo: '30', hi: '40', dl: '7 200', dh: '9 600' },
    bygg: { h: '24', p: '15', pd: '0,15', d: '3,6', enh: 'm^2', lo: '10', hi: '20', dl: '2,4', dh: '4,8' },
    el: { h: '9 600', p: '45', pd: '0,45', d: '4 320', enh: 'kWh', lo: '40', hi: '50', dl: '3 840', dh: '4 800' },
    fordon: { h: '8', p: '45', pd: '0,45', d: '3,6', enh: 'liter', lo: '40', hi: '50', dl: '3,2', dh: '4' },
    frisor: { h: '4 800', p: '45', pd: '0,45', d: '2 160', enh: 'kr', lo: '40', hi: '50', dl: '1 920', dh: '2 400' },
    handel: { h: '80 000', p: '15', pd: '0,15', d: '12 000', enh: 'kr', lo: '10', hi: '20', dl: '8 000', dh: '16 000' },
    hotell: { h: '340', p: '85', pd: '0,85', d: '289', enh: 'gäster', lo: '80', hi: '90', dl: '272', dh: '306' },
    industri: { h: '2 400', p: '75', pd: '0,75', d: '1 800', enh: 'varv/min', lo: '70', hi: '80', dl: '1 680', dh: '1 920' },
    natur: { h: '1 400', p: '35', pd: '0,35', d: '490', enh: 'träd', lo: '30', hi: '40', dl: '420', dh: '560' },
    restaurang: { h: '240', p: '35', pd: '0,35', d: '84', enh: 'portioner', lo: '30', hi: '40', dl: '72', dh: '96' },
    vvs: { h: '22 000', p: '25', pd: '0,25', d: '5 500', enh: 'kWh', lo: '20', hi: '30', dl: '4 400', dh: '6 600' },
    vard: { h: '1 800', p: '35', pd: '0,35', d: '630', enh: 'kcal', lo: '30', hi: '40', dl: '540', dh: '720' }
  };

  var ANDELEN = {
    standard: { a: '18', b: '24', f: '0,75', pr: '75', halv: '12', mer: true },
    barn: { a: '8', b: '32', f: '0,25', pr: '25', halv: '16', mer: false },
    bygg: { a: '18', b: '40', f: '0,45', pr: '45', halv: '20', mer: false },
    el: { a: '26', b: '40', f: '0,65', pr: '65', halv: '20', mer: true },
    fordon: { a: '3', b: '12', f: '0,25', pr: '25', halv: '6', mer: false },
    frisor: { a: '6', b: '8', f: '0,75', pr: '75', halv: '4', mer: true },
    handel: { a: '45', b: '250', f: '0,18', pr: '18', halv: '125', mer: false },
    hotell: { a: '68', b: '80', f: '0,85', pr: '85', halv: '40', mer: true },
    industri: { a: '12', b: '80', f: '0,15', pr: '15', halv: '40', mer: false },
    natur: { a: '129', b: '150', f: '0,86', pr: '86', halv: '75', mer: true },
    restaurang: { a: '13', b: '20', f: '0,65', pr: '65', halv: '10', mer: true },
    vvs: { a: '16', b: '64', f: '0,25', pr: '25', halv: '32', mer: false },
    vard: { a: '23', b: '25', f: '0,92', pr: '92', halv: '12,5', mer: true }
  };

  var HELA = {
    standard: { d: '3 900', p: '15', pd: '0,15', h: '26 000', enh: 'kr' },
    barn: { d: '4 200', p: '35', pd: '0,35', h: '12 000', enh: 'kr' },
    bygg: { d: '9 000', p: '30', pd: '0,30', h: '30 000', enh: 'kr' },
    el: { d: '48', p: '80', pd: '0,80', h: '60', enh: 'kWh' },
    fordon: { d: '15', p: '25', pd: '0,25', h: '60', enh: 'liter' },
    frisor: { d: '9 000', p: '15', pd: '0,15', h: '60 000', enh: 'kr' },
    handel: { d: '84 000', p: '70', pd: '0,70', h: '120 000', enh: 'kr' },
    hotell: { d: '4 500', p: '15', pd: '0,15', h: '30 000', enh: 'kr' },
    industri: { d: '720', p: '90', pd: '0,90', h: '800', enh: 'detaljer' },
    natur: { d: '4 600', p: '92', pd: '0,92', h: '5 000', enh: 'frön' },
    restaurang: { d: '1 800', p: '75', pd: '0,75', h: '2 400', enh: 'g' },
    vvs: { d: '450', p: '75', pd: '0,75', h: '600', enh: 'liter' },
    vard: { d: '600', p: '40', pd: '0,40', h: '1 500', enh: 'ml' }
  };

  /* Etikett ovanför en rad med bråk: lite högre än över en vanlig rad. */
  function etikett(T, text, x, y, F) { T.str(text, x, y - 2.2 * F, null, 0.62); }

  /* -------- scen: delen (ma1a-4.1 ex 2): p % i decimalform, sedan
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
      [['Kontroll: ' + d.lo + ' % är ' + d.dl]],
      [['och ' + d.hi + ' % är ' + d.dh + '. Svaret']],
      [['ligger mitt emellan.']]
    ]);
    y += 2.4 * F;
    xe = T.str('Svar: ' + d.d + ' ' + d.enh, padL, y);
    T.underline(xe, y);
    T.stepEnd();
    return { acts: acts, contentW: 620, lastBase: y + 0.9 * F, padL: padL };
  });

  /* -------- scen: andelen (ma1a-4.1 ex 3): delen delat med det hela,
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

    tanke(y, [
      [['Kontroll: hälften av ' + d.b + ' är ' + d.halv + '.']],
      [['Delen är ' + (d.mer ? 'större' : 'mindre') + ', så andelen']],
      [['ska vara ' + (d.mer ? 'över' : 'under') + ' 50 %.']]
    ]);
    y += 2.4 * F;
    xe = T.str('Svar: ' + d.pr + ' %', padL, y);
    T.underline(xe, y);
    T.stepEnd();
    return { acts: acts, contentW: 620, lastBase: y + 0.9 * F, padL: padL };
  });

  /* -------- scen: det hela (ma1a-4.1 ex 4): p % i decimalform, sedan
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

  /* -------- scen: procent i huvudet (ma1a-4.1 ex 1). Ingen variant. */
  window.HANDSKRIFT.registrera('ma1a-procenthuvud', function (cfg, F) {
    var T = V.mathTools(F), acts = T.acts, padL = T.padL, y, xx, xe;
    var tanke = V.mkTanke(T);
    /* rader: [täljare, nämnare, resten] för ett bråk, annars en sträng */
    var DELAR = [
      { bokstav: 'a)', rader: [['600 kr', '10', '=60 kr']], svar: 'Svar: 60 kr',
        t: [[[['10 % är en tiondel, så jag']], [['delar med 10.']]]] },
      { bokstav: 'b)', rader: [['60 kr', '2', '=30 kr']], svar: 'Svar: 30 kr',
        t: [[[['5 % är hälften av 10 %, så']], [['jag delar svaret i a) med 2.']]]] },
      { bokstav: 'c)', rader: ['3·60 kr=180 kr'], svar: 'Svar: 180 kr',
        t: [[[['30 % är tre gånger så']], [['mycket som 10 %.']]]] },
      { bokstav: 'd)', rader: [['600 kr', '100', '=6 kr'], '3·6 kr=18 kr'], svar: 'Svar: 18 kr',
        t: [[[['Jag börjar med 1 %. Det är']], [['en hundradel.']]], [[['3 % är tre gånger så']], [['mycket som 1 %.']]]] }
    ];
    y = 170;
    DELAR.forEach(function (d, i) {
      tanke(i === 0 ? 20 : y - 3.6 * F, d.t[0], i === 0 ? 0 : undefined);
      T.str(d.bokstav, padL, y);
      d.rader.forEach(function (r, j) {
        var brak = typeof r !== 'string';
        if (j) tanke(y, d.t[j], 1.05);
        y += brak ? 3.0 * F : (j ? 3.2 * F : 2.2 * F);
        xx = padL;
        if (brak) { xx = T.fracH(r[0], r[1], xx, y); r = r[2]; }
        T.str(r, xx, y);
        T.stepEnd();
      });
      y += typeof d.rader[d.rader.length - 1] !== 'string' ? 2.8 * F : 2.4 * F;
      xe = T.str(d.svar, padL, y);
      T.underline(xe, y);
      T.stepEnd();
      y += 3.6 * F;
    });
    return { acts: acts, contentW: 620, lastBase: y - 2.7 * F, padL: padL };
  });

  /* -------- scen: müslin, det hela är en summa (ma1a-4.1 ex 5). Ingen variant. */
  window.HANDSKRIFT.registrera('ma1a-musli', function (cfg, F) {
    var T = V.mathTools(F), acts = T.acts, padL = T.padL, y, xx, xe;
    var tanke = V.mkTanke(T);
    tanke(20, [
      [['Vikterna måste ha samma']],
      [['enhet. Jag väljer gram.']]
    ], 0);
    y = 180;
    k1rubrik(T, 'Samma enhet', padL, y, F);
    T.str('1,7 kg=1 700 g', padL, y);
    T.stepEnd();
    tanke(y, [
      [['Det hela är all müsli:']],
      [['havregryn och russin.']]
    ]);
    y += 3.4 * F;
    k1rubrik(T, 'Det hela', padL, y, F);
    T.str('1 700 g+300 g=2 000 g', padL, y);
    T.stepEnd();
    tanke(y, [
      [['Delen är russinen, 300 g.']]
    ]);
    y += 4.4 * F;
    etikett(T, 'Andelen russin', padL, y, F);
    xx = T.str('andelen=', padL, y);
    xx = T.fracH('300', '2 000', xx, y);
    T.stepEnd();
    T.str('=0,15', xx, y);
    T.stepEnd();
    y += 3.4 * F;
    T.str('0,15=15 %', padL, y);
    T.stepEnd();
    tanke(y, [
      [['Kontroll: 10 % av 2 000 är']],
      [['200 och 5 % är 100. Det']],
      [['blir 300 tillsammans.']]
    ]);
    y += 2.4 * F;
    xe = T.str('Svar: 15 %', padL, y);
    T.underline(xe, y);
    T.stepEnd();
    return { acts: acts, contentW: 620, lastBase: y + 0.9 * F, padL: padL };
  });

  /* ======================================================================
   * ma1a-4.2 Promille, ppm och procentenheter
   * ==================================================================== */
  var PROMILLE = {
    standard: { a: '24', b: '8 000', f: '0,003', pm: '3', en: '8', lut: false },
    barn: { a: '18', b: '6 000', f: '0,003', pm: '3', en: '6', lut: false },
    bygg: { a: '0,1', b: '20', f: '0,005', pm: '5', en: '0,02', lut: true },
    el: { a: '8', b: '2 000', f: '0,004', pm: '4', en: '2', lut: false },
    fordon: { a: '12', b: '6 000', f: '0,002', pm: '2', en: '6', lut: false },
    frisor: { a: '5', b: '2 500', f: '0,002', pm: '2', en: '2,5', lut: false },
    handel: { a: '48', b: '16 000', f: '0,003', pm: '3', en: '16', lut: false },
    hotell: { a: '18', b: '6 000', f: '0,003', pm: '3', en: '6', lut: false },
    industri: { a: '48', b: '12 000', f: '0,004', pm: '4', en: '12', lut: false },
    natur: { a: '30', b: '7 500', f: '0,004', pm: '4', en: '7,5', lut: false },
    restaurang: { a: '16', b: '2 000', f: '0,008', pm: '8', en: '2', lut: false },
    vvs: { a: '0,09', b: '15', f: '0,006', pm: '6', en: '0,015', lut: true },
    vard: { a: '8', b: '4 000', f: '0,002', pm: '2', en: '4', lut: false }
  };

  var PROCENTENHETER = {
    standard: { a: '50', b: '60', hi: '60', lo: '50', d: '10', ord: 'procentenheter', f: '0,20', pr: '20', upp: true },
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
    tanke(20, d.lut ? [
      [['Lutningen är höjdskillnaden']],
      [['delad med längden.']]
    ] : [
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
    xx = T.str(d.f + '·1 000 ‰', padL, y);
    T.stepEnd();
    T.str('=' + d.pm + ' ‰', xx, y);
    T.stepEnd();

    tanke(y, [
      [['Kontroll: 1 ‰ av ' + d.b + ' är ' + d.en + ',']],
      [['och ' + d.pm + '·' + d.en + '=' + d.a + '.']]
    ]);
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

    tanke(y, [
      [['Kontroll: det är 1 450 mg']],
      [['per kg, och 100 g är en']],
      [['tiondel av ett kilogram.']]
    ]);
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
    standard: { x: '4 800', m: 25, ff: '1,25', y: '6 000', a: '1 200', b: 10, bv: '480' },
    barn: { x: '3 200', m: 25, ff: '1,25', y: '4 000', a: '800', b: 10, bv: '320' },
    bygg: { x: '48 000', m: 25, ff: '1,25', y: '60 000', a: '12 000', b: 10, bv: '4 800' },
    el: { x: '12 800', m: 25, ff: '1,25', y: '16 000', a: '3 200', b: 10, bv: '1 280' },
    fordon: { x: '960', m: 25, ff: '1,25', y: '1 200', a: '240', b: 10, bv: '96' },
    frisor: { x: '1 360', m: 25, ff: '1,25', y: '1 700', a: '340', b: 10, bv: '136' },
    handel: { x: '1 120', m: 25, ff: '1,25', y: '1 400', a: '280', b: 10, bv: '112' },
    hotell: { x: '1 250', m: 12, ff: '1,12', y: '1 400', a: '150', b: 1, bv: '12,5' },
    industri: { x: '18 400', m: 25, ff: '1,25', y: '23 000', a: '4 600', b: 10, bv: '1 840' },
    natur: { x: '280', m: 25, ff: '1,25', y: '350', a: '70', b: 10, bv: '28' },
    restaurang: { x: '250', m: 12, ff: '1,12', y: '280', a: '30', b: 1, bv: '2,5' },
    vvs: { x: '9 600', m: 25, ff: '1,25', y: '12 000', a: '2 400', b: 10, bv: '960' },
    vard: { x: '2 000', m: 25, ff: '1,25', y: '2 500', a: '500', b: 10, bv: '200' }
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
    standard: { x: '120', p: 75, ff: '1,75', y: '210', a: '90', b: 10, bv: '12', vad: 'inköpspriset' },
    barn: { x: '8', p: 50, ff: '1,50', y: '12', a: '4', b: 10, bv: '0,8', vad: 'inköpspriset' },
    bygg: { x: '18 000', p: 15, ff: '1,15', y: '20 700', a: '2 700', b: 10, bv: '1 800', vad: 'inköpspriset' },
    el: { x: '4 400', p: 20, ff: '1,20', y: '5 280', a: '880', b: 10, bv: '440', vad: 'inköpspriset' },
    fordon: { x: '640', p: 40, ff: '1,40', y: '896', a: '256', b: 10, bv: '64', vad: 'inköpspriset' },
    frisor: { x: '96', p: 75, ff: '1,75', y: '168', a: '72', b: 10, bv: '9,6', vad: 'inköpspriset' },
    handel: { x: '480', p: 120, ff: '2,20', y: '1 056', a: '576', b: 10, bv: '48', vad: 'inköpspriset' },
    hotell: { x: '14', p: 150, ff: '2,50', y: '35', a: '21', b: 10, bv: '1,4', vad: 'inköpspriset' },
    industri: { x: '80', p: 30, ff: '1,30', y: '104', a: '24', b: 10, bv: '8', vad: 'kostnaden' },
    natur: { x: '60', p: 40, ff: '1,40', y: '84', a: '24', b: 10, bv: '6', vad: 'inköpspriset' },
    restaurang: { x: '28', p: 250, ff: '3,50', y: '98', a: '70', b: 10, bv: '2,8', vad: 'råvarukostnaden' },
    vvs: { x: '1 200', p: 25, ff: '1,25', y: '1 500', a: '300', b: 10, bv: '120', vad: 'inköpspriset' },
    vard: { x: '35', p: 60, ff: '1,60', y: '56', a: '21', b: 10, bv: '3,5', vad: 'inköpspriset' }
  };

  /* Förändringsfaktor i procentform → decimalform, sedan faktorn gånger
   * ett värde. Delas av moms (ex 1) och påslag (ex 4); bara rubriker och
   * tankar skiljer sig. o: { start, rubrik, ganger } */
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

      tanke(y, kontroll({ g: d.x, p: d.p, a: d.a, b: d.b, bv: d.bv }, ' + ', d.y));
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
      return [[['Momsen räknas på priset']], [['utan moms, som är 100 %.']], [['Momsen är ' + d.p + ' %.']]];
    },
    rubrik: 'Priset med moms',
    ganger: function (d) {
      return [[['Priset med moms är faktorn']], [['gånger priset utan moms.']]];
    }
  }));

  /* -------- scen: priset efter påslag (ma1a-4.4 ex 4). */
  window.HANDSKRIFT.registrera('ma1a-paslag', faktorGanger(PASLAG, {
    start: function (d) {
      return [[['Påslaget räknas på']], [[d.vad + ', som är 100 %.']], [['Påslaget är ' + d.p + ' %.']]];
    },
    rubrik: 'Priset efter påslaget',
    ganger: function (d) {
      return [[['Priset är faktorn gånger']], [[d.vad + '.']]];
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
      [['är också ' + d.mk + ' kr.']]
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
      [['Momsen räknas på 80 kr, som']],
      [['är 100 %. Faktorn är 1,25.']]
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
      [['Nu är priset med moms det']],
      [['hela. 100 kr ska stå i']],
      [['nämnaren.']]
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

  /* -------- scen: inköpspris → påslag → moms (ma1a-4.4 ex 5). */
  var BUTIKSPRIS = {
    standard: { x: '120', p: 60, m: 25, f1: '1,60', f2: '1,25', u: '192', y: '240', a: '72', b: '48', vad: 'inköpspriset' },
    barn: { x: '80', p: 50, m: 25, f1: '1,50', f2: '1,25', u: '120', y: '150', a: '40', b: '30', vad: 'inköpspriset' },
    bygg: { x: '1 500', p: 20, m: 25, f1: '1,20', f2: '1,25', u: '1 800', y: '2 250', a: '300', b: '450', vad: 'inköpspriset' },
    el: { x: '400', p: 30, m: 25, f1: '1,30', f2: '1,25', u: '520', y: '650', a: '120', b: '130', vad: 'inköpspriset' },
    fordon: { x: '2 400', p: 25, m: 25, f1: '1,25', f2: '1,25', u: '3 000', y: '3 750', a: '600', b: '750', vad: 'inköpspriset' },
    frisor: { x: '80', p: 70, m: 25, f1: '1,70', f2: '1,25', u: '136', y: '170', a: '56', b: '34', vad: 'inköpspriset' },
    handel: { x: '320', p: 125, m: 25, f1: '2,25', f2: '1,25', u: '720', y: '900', a: '400', b: '180', vad: 'inköpspriset' },
    hotell: { x: '240', p: 50, m: 25, f1: '1,50', f2: '1,25', u: '360', y: '450', a: '120', b: '90', vad: 'inköpspriset' },
    industri: { x: '800', p: 35, m: 25, f1: '1,35', f2: '1,25', u: '1 080', y: '1 350', a: '280', b: '270', vad: 'kostnaden' },
    natur: { x: '40', p: 80, m: 25, f1: '1,80', f2: '1,25', u: '72', y: '90', a: '32', b: '18', vad: 'inköpspriset' },
    restaurang: { x: '60', p: 150, m: 12, f1: '2,50', f2: '1,12', u: '150', y: '168', a: '90', b: '18', vad: 'råvarukostnaden' },
    vvs: { x: '600', p: 20, m: 25, f1: '1,20', f2: '1,25', u: '720', y: '900', a: '120', b: '180', vad: 'inköpspriset' },
    vard: { x: '90', p: 60, m: 25, f1: '1,60', f2: '1,25', u: '144', y: '180', a: '54', b: '36', vad: 'inköpspriset' }
  };

  window.HANDSKRIFT.registrera('ma1a-butikspris', function (cfg, F) {
    var d = variant(BUTIKSPRIS, cfg);
    var T = V.mathTools(F), acts = T.acts, padL = T.padL, y, xx, xe;
    var tanke = V.mkTanke(T);
    tanke(20, [
      [['Först påslaget. Det räknas']],
      [['på ' + d.vad + ',']],
      [[d.x + ' kr.']]
    ], 0);
    y = 180;
    T.str('Påslaget', padL, y - 1.6 * F, null, 0.62);
    T.str('100 %+' + d.p + ' %=' + (100 + d.p) + ' %=' + d.f1, padL, y);
    T.stepEnd();
    y += 2.2 * F;
    xx = T.str(d.f1 + '·' + d.x, padL, y);
    T.stepEnd();
    T.str('=' + d.u, xx, y);
    T.stepEnd();

    tanke(y, [
      [['Sedan momsen. Den räknas på']],
      [['priset efter påslaget,']],
      [[d.u + ' kr.']]
    ]);
    y += 3.6 * F;
    T.str('Momsen', padL, y - 1.6 * F, null, 0.62);
    T.str('100 %+' + d.m + ' %=' + (100 + d.m) + ' %=' + d.f2, padL, y);
    T.stepEnd();
    y += 2.2 * F;
    xx = T.str(d.f2 + '·' + d.u, padL, y);
    T.stepEnd();
    T.str('=' + d.y, xx, y);
    T.stepEnd();

    tanke(y, [
      [['Kontroll: påslaget är ' + d.a + ' och']],
      [['momsen ' + d.b + '. Tillsammans']],
      [[d.x + ' + ' + d.a + ' + ' + d.b + ' = ' + d.y + '.']]
    ]);
    y += 2.4 * F;
    xe = T.str('Svar: ' + d.y + ' kr', padL, y);
    T.underline(xe, y);
    T.stepEnd();
    return { acts: acts, contentW: 620, lastBase: y + 0.9 * F, padL: padL };
  });

  /* ======================================================================
   * ma1a-4.5 Förändringar i flera steg och tillbaka till ursprunget
   * Tabellerna är genererade tillsammans med textlösningarna (samma tal).
   * ==================================================================== */
  var TVASTEG = {
    standard: { g: '500', u: 'kr', r1: '100 %-20 %=80 %=0,80', r2: '100 %-10 %=90 %=0,90', f1: '0,80', f2: '0,90', f: '0,72', fp: '72', mel: '400', ny: '360', tot: '28', upp: false },
    barn: { g: '20 000', u: 'kr', r1: '100 %+20 %=120 %=1,20', r2: '100 %-10 %=90 %=0,90', f1: '1,20', f2: '0,90', f: '1,08', fp: '108', mel: '24 000', ny: '21 600', tot: '8', upp: true },
    bygg: { g: '12 000', u: 'kr', r1: '100 %+30 %=130 %=1,30', r2: '100 %-10 %=90 %=0,90', f1: '1,30', f2: '0,90', f: '1,17', fp: '117', mel: '15 600', ny: '14 040', tot: '17', upp: true },
    el: { g: '150', u: 'öre', r1: '100 %+30 %=130 %=1,30', r2: '100 %-20 %=80 %=0,80', f1: '1,30', f2: '0,80', f: '1,04', fp: '104', mel: '195', ny: '156', tot: '4', upp: true },
    fordon: { g: '600 000', u: 'kr', r1: '100 %-20 %=80 %=0,80', r2: '100 %-15 %=85 %=0,85', f1: '0,80', f2: '0,85', f: '0,68', fp: '68', mel: '480 000', ny: '408 000', tot: '32', upp: false },
    frisor: { g: '8 000', u: 'kr', r1: '100 %+20 %=120 %=1,20', r2: '100 %-5 %=95 %=0,95', f1: '1,20', f2: '0,95', f: '1,14', fp: '114', mel: '9 600', ny: '9 120', tot: '14', upp: true },
    handel: { g: '2 000', u: 'kr', r1: '100 %-30 %=70 %=0,70', r2: '100 %-20 %=80 %=0,80', f1: '0,70', f2: '0,80', f: '0,56', fp: '56', mel: '1 400', ny: '1 120', tot: '44', upp: false },
    hotell: { g: '1 200', u: 'kr', r1: '100 %+40 %=140 %=1,40', r2: '100 %-25 %=75 %=0,75', f1: '1,40', f2: '0,75', f: '1,05', fp: '105', mel: '1 680', ny: '1 260', tot: '5', upp: true },
    industri: { g: '2 000', u: 'detaljer', r1: '100 %+20 %=120 %=1,20', r2: '100 %-15 %=85 %=0,85', f1: '1,20', f2: '0,85', f: '1,02', fp: '102', mel: '2 400', ny: '2 040', tot: '2', upp: true },
    natur: { g: '4 000', u: 'm^3', r1: '100 %+4 %=104 %=1,04', r2: '100 %-25 %=75 %=0,75', f1: '1,04', f2: '0,75', f: '0,78', fp: '78', mel: '4 160', ny: '3 120', tot: '22', upp: false },
    restaurang: { g: '200', u: 'kr', r1: '100 %+20 %=120 %=1,20', r2: '100 %+10 %=110 %=1,10', f1: '1,20', f2: '1,10', f: '1,32', fp: '132', mel: '240', ny: '264', tot: '32', upp: true },
    vvs: { g: '20 000', u: 'kWh', r1: '100 %-15 %=85 %=0,85', r2: '100 %-60 %=40 %=0,40', f1: '0,85', f2: '0,40', f: '0,34', fp: '34', mel: '17 000', ny: '6 800', tot: '66', upp: false },
    vard: { g: '5 000', u: 'par', r1: '100 %+60 %=160 %=1,60', r2: '100 %-30 %=70 %=0,70', f1: '1,60', f2: '0,70', f: '1,12', fp: '112', mel: '8 000', ny: '5 600', tot: '12', upp: true }
  };

  var UPPREPAD = {
    standard: { g: '24 000', u: 'kr', r: '100 %-15 %=85 %=0,85', f: '0,85', n: 4, ord: 'fyra', ny: '12 528', jmf: 'mindre' },
    barn: { g: '18 000', u: 'kr', r: '100 %+4 %=104 %=1,04', f: '1,04', n: 3, ord: 'tre', ny: '20 248', jmf: 'större' },
    bygg: { g: '2 100', u: 'kr', r: '100 %+5 %=105 %=1,05', f: '1,05', n: 4, ord: 'fyra', ny: '2 553', jmf: 'större' },
    el: { g: '14 000', u: 'kr', r: '100 %+6 %=106 %=1,06', f: '1,06', n: 3, ord: 'tre', ny: '16 674', jmf: 'större' },
    fordon: { g: '1 100', u: 'kr', r: '100 %+4 %=104 %=1,04', f: '1,04', n: 4, ord: 'fyra', ny: '1 287', jmf: 'större' },
    frisor: { g: '14 000', u: 'kr', r: '100 %+3 %=103 %=1,03', f: '1,03', n: 5, ord: 'fem', ny: '16 230', jmf: 'större' },
    handel: { g: '2 500', u: 'beställningar', r: '100 %+8 %=108 %=1,08', f: '1,08', n: 4, ord: 'fyra', ny: '3 401', jmf: 'större' },
    hotell: { g: '1 300', u: 'kr', r: '100 %+4 %=104 %=1,04', f: '1,04', n: 3, ord: 'tre', ny: '1 462', jmf: 'större' },
    industri: { g: '850 000', u: 'kr', r: '100 %-15 %=85 %=0,85', f: '0,85', n: 3, ord: 'tre', ny: '522 006', jmf: 'mindre' },
    natur: { g: '950 000', u: 'kr', r: '100 %-12 %=88 %=0,88', f: '0,88', n: 4, ord: 'fyra', ny: '569 711', jmf: 'mindre' },
    restaurang: { g: '60', u: 'kg', r: '100 %-10 %=90 %=0,90', f: '0,90', n: 5, ord: 'fem', ny: '35', jmf: 'mindre' },
    vvs: { g: '180 000', u: 'kr', r: '100 %+6 %=106 %=1,06', f: '1,06', n: 3, ord: 'tre', ny: '214 383', jmf: 'större' },
    vard: { g: '1 200', u: 'personer', r: '100 %+3 %=103 %=1,03', f: '1,03', n: 5, ord: 'fem', ny: '1 391', jmf: 'större' }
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
    industri: { y: '560', u: 'pallar', r: '100 %+12 %=112 %=1,12', f: '1,12', g: '500' },
    natur: { y: '31 500', u: 'kg', r: '100 %-10 %=90 %=0,90', f: '0,90', g: '35 000' },
    restaurang: { y: '138', u: 'kr', r: '100 %+15 %=115 %=1,15', f: '1,15', g: '120' },
    vvs: { y: '9 720', u: 'kr', r: '100 %+8 %=108 %=1,08', f: '1,08', g: '9 000' },
    vard: { y: '31 930', u: 'kr', r: '100 %+3 %=103 %=1,03', f: '1,03', g: '31 000' }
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
      [['på det nya värdet, ' + medEnhet(d.mel, d.u.replace('^3', '³')) + '.']],
      [['Jag multiplicerar faktorerna.']]
    ], 1.05);
    y += 3.6 * F;
    T.str('Total förändringsfaktor', padL, y - 1.6 * F, null, 0.62);
    T.str(d.f1 + '·' + d.f2 + '=' + d.f, padL, y);
    T.stepEnd();
    y += 3.6 * F;
    T.str('Värdet efter båda', padL, y - 1.6 * F, null, 0.62);
    xx = T.str(d.f + '·' + d.g, padL, y);
    T.stepEnd();
    T.str('=' + d.ny, xx, y);
    T.stepEnd();

    tanke(y, [
      [['Kontroll i två steg:']],
      [[d.f1 + ' · ' + d.g + ' = ' + d.mel]],
      [[d.f2 + ' · ' + d.mel + ' = ' + d.ny]]
    ]);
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

  /* -------- scen: samma förändring flera gånger (ma1a-4.5 ex 2). */
  window.HANDSKRIFT.registrera('ma1a-upprepad', function (cfg, F) {
    var d = variant(UPPREPAD, cfg);
    var T = V.mathTools(F), acts = T.acts, padL = T.padL, y, xx, xe;
    var tanke = V.mkTanke(T);
    tanke(20, [
      [['Först förändringsfaktorn']],
      [['för en enda förändring.']]
    ], 0);
    y = 180;
    T.str('Förändringsfaktor', padL, y - 1.6 * F, null, 0.62);
    T.str(d.r, padL, y);
    T.stepEnd();

    tanke(y, [
      [['Procenten räknas varje gång']],
      [['på det nya värdet. Faktorn ska']],
      [['vara med ' + d.ord + ' gånger.']]
    ], 1.05);
    y += 3.8 * F;
    T.str('Nya värdet', padL, y - 1.8 * F, null, 0.62);
    xx = T.str(d.f + '^' + d.n + '·' + d.g, padL, y);
    T.stepEnd();
    T.str('≈' + d.ny, xx, y);
    T.stepEnd();

    tanke(y, [
      [['Rimligt: svaret ska vara']],
      [[d.jmf + ' än ' + medEnhet(d.g, d.u) + '.']]
    ], 1.05);
    y += 2.6 * F;
    xe = T.str('Svar: Cirka ' + medEnhet(d.ny, d.u), padL, y);
    T.underline(xe, y);
    T.stepEnd();
    return { acts: acts, contentW: 620, lastBase: y + 0.9 * F, padL: padL };
  });

  /* -------- scen: värdet före förändringen (ma1a-4.5 ex 3). */
  window.HANDSKRIFT.registrera('ma1a-ursprung', function (cfg, F) {
    var d = variant(URSPRUNG, cfg);
    var T = V.mathTools(F), acts = T.acts, padL = T.padL, y, xx, xe;
    var tanke = V.mkTanke(T);
    tanke(20, [
      [['Procenten räknas på det']],
      [['gamla värdet, och det är']],
      [['det jag söker.']]
    ], 0);
    y = 180;
    T.str('Förändringsfaktor', padL, y - 1.6 * F, null, 0.62);
    T.str(d.r, padL, y);
    T.stepEnd();

    tanke(y, [
      [['Gamla värdet gånger ' + d.f]],
      [['är ' + medEnhet(d.y, d.u) + '. Jag går']],
      [['tillbaka genom att dela.']]
    ], 1.05);
    y += 4.0 * F;
    etikett(T, 'Delar med förändringsfaktorn', padL, y, F);
    xx = T.str('gamla värdet=', padL, y);
    xx = T.fracH(d.y, d.f, xx, y);
    T.stepEnd();
    T.str('=' + d.g, xx, y);
    T.stepEnd();

    tanke(y, [
      [['Kontroll:']],
      [[d.f + ' · ' + d.g + ' = ' + d.y]]
    ], 1.05);
    y += 2.8 * F;
    xe = T.str('Svar: ' + medEnhet(d.g, d.u), padL, y);
    T.underline(xe, y);
    T.stepEnd();
    return { acts: acts, contentW: 620, lastBase: y + 0.9 * F, padL: padL };
  });

  /* -------- scen: upp och ned igen (ma1a-4.5 ex 4). Ingen variant. */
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
    y += 3.0 * F;
    T.str('Total förändringsfaktor', padL, y - 1.6 * F, null, 0.62);
    T.str('1,20·0,80=0,96=96 %', padL, y);
    T.stepEnd();
    y += 2.4 * F;
    T.str('100 %-96 %=4 %', padL, y);
    T.stepEnd();

    tanke(y, [
      [['Sänkningen räknas på ett']],
      [['högre pris än höjningen.']]
    ]);
    y += 2.4 * F;
    xe = T.str('Svar: Minskning med 4 %', padL, y);
    T.underline(xe, y);
    T.stepEnd();

    tanke(y, [
      [['Säg att priset är 100 kr från']],
      [['början. Då är det 80 kr efter']],
      [['sänkningen. Från 80 till 100?']]
    ]);
    y += 3.6 * F;
    T.str('b)', padL, y);
    y += 4.4 * F;
    etikett(T, 'Nya värdet delat med det gamla', padL, y, F);
    xx = T.fracH('100', '80', padL, y);
    xx = T.str('=', xx, y);
    xx = T.fracH('10', '8', xx, y);
    T.stepEnd();
    T.str('=1,25=125 %', xx, y);
    T.stepEnd();
    y += 2.8 * F;
    T.str('125 %-100 %=25 %', padL, y);
    T.stepEnd();

    tanke(y, [
      [['Kontroll: 25 % av 80 kr är']],
      [['20 kr, och 80 + 20 = 100.']]
    ]);
    y += 2.4 * F;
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
    barn: { x: '80', y: '100', a0: '2020', a1: '2025', f: '1,25', I: '125', okn: '25' },
    bygg: { x: '8 000', y: '12 400', a0: '2020', a1: '2023', f: '1,55', I: '155', okn: '55' },
    el: { x: '2 000', y: '2 700', a0: '2020', a1: '2024', f: '1,35', I: '135', okn: '35' },
    fordon: { x: '15', y: '21', a0: '2020', a1: '2023', f: '1,4', I: '140', okn: '40' },
    frisor: { x: '400', y: '500', a0: '2018', a1: '2025', f: '1,25', I: '125', okn: '25' },
    handel: { x: '50', y: '70', a0: '2020', a1: '2024', f: '1,4', I: '140', okn: '40' },
    hotell: { x: '1 200', y: '1 500', a0: '2019', a1: '2024', f: '1,25', I: '125', okn: '25' },
    industri: { x: '9 000', y: '13 500', a0: '2020', a1: '2022', f: '1,5', I: '150', okn: '50' },
    natur: { x: '2 500', y: '4 000', a0: '2020', a1: '2024', f: '1,6', I: '160', okn: '60' },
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
      [['Procenten räknas på basåret:']],
      [['priset är ' + d.I + ' % av priset år']],
      [[d.a0 + ', alltså ' + d.okn + ' % högre.']]
    ], 1.05);
    y += 2.8 * F;
    xe = T.str('Svar: Indextalet är ' + d.I, padL, y);
    T.underline(xe, y);
    T.stepEnd();
    return { acts: acts, contentW: 620, lastBase: y + 0.9 * F, padL: padL };
  });

  /* -------- scen: lönen och priserna (ma1a-4.6 ex 3). KPI 2015 och 2025. */
  window.HANDSKRIFT.registrera('ma1a-reallon', function (cfg, F) {
    var d = variant(REALLON, cfg);
    var T = V.mathTools(F), acts = T.acts, padL = T.padL, y, xx, xe;
    var tanke = V.mkTanke(T);
    tanke(20, [
      [['Priserna har ökat lika']],
      [['mycket som KPI. Lönen måste']],
      [['öka med samma faktor, räknat']],
      [['på lönen år 2015.']]
    ], 0);
    y = 190;
    T.str('a)', padL, y);
    y += 3.8 * F;
    etikett(T, 'Lönen som behövs år 2025', padL, y, F);
    xx = T.fracH('417,98', '313,35', padL, y);
    xx = T.str('·' + d.x, xx, y);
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
    xe = T.str('Svar: ' + (d.mer ? 'Mer' : 'Mindre') + ' än priserna', padL, y);
    T.underline(xe, y);
    T.stepEnd();
    return { acts: acts, contentW: 620, lastBase: y + 0.9 * F, padL: padL };
  });

  /* -------- scen: inflationen ett år (ma1a-4.6 ex 2). Ingen variant. */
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
      [['Procenten räknas på priserna']],
      [['år 2022. De är 100 %.']]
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
    standard: { t: '145', h: '160', b: '23 200', sk: '4 640', n: '18 560' },
    barn: { t: '150', h: '96', b: '14 400', sk: '2 880', n: '11 520' },
    bygg: { t: '172', h: '165', b: '28 380', sk: '5 676', n: '22 704' },
    el: { t: '160', h: '168', b: '26 880', sk: '5 376', n: '21 504' },
    fordon: { t: '185', h: '160', b: '29 600', sk: '5 920', n: '23 680' },
    frisor: { t: '155', h: '140', b: '21 700', sk: '4 340', n: '17 360' },
    handel: { t: '160', h: '95', b: '15 200', sk: '3 040', n: '12 160' },
    hotell: { t: '158', h: '150', b: '23 700', sk: '4 740', n: '18 960' },
    industri: { t: '178', h: '160', b: '28 480', sk: '5 696', n: '22 784' },
    natur: { t: '152', h: '170', b: '25 840', sk: '5 168', n: '20 672' },
    restaurang: { t: '168', h: '150', b: '25 200', sk: '5 040', n: '20 160' },
    vvs: { t: '165', h: '155', b: '25 575', sk: '5 115', n: '20 460' },
    vard: { t: '170', h: '128', b: '21 760', sk: '4 352', n: '17 408' }
  };

  var TILLAGG = {
    standard: { rub: 'OB-tillägg', namn: 'OB-tillägget', a: '45', b: '18', x: '810', m: '27 000', y: '27 810' },
    barn: { rub: 'OB-tillägg', namn: 'OB-tillägget', a: '26', b: '24', x: '624', m: '27 500', y: '28 124' },
    bygg: { rub: 'Övertid', namn: 'övertidsersättningen', a: '310', b: '12', x: '3 720', m: '34 000', y: '37 720' },
    el: { rub: 'Beredskap', namn: 'beredskapsersättningen', a: '55', b: '46', x: '2 530', m: '33 000', y: '35 530' },
    fordon: { rub: 'OB-tillägg', namn: 'OB-tillägget', a: '42', b: '22', x: '924', m: '31 000', y: '31 924' },
    frisor: { rub: 'Provision', namn: 'provisionen', a: '25', b: '64', x: '1 600', m: '26 000', y: '27 600' },
    handel: { rub: 'OB-tillägg', namn: 'OB-tillägget', a: '164', b: '16', x: '2 624', m: '27 000', y: '29 624' },
    hotell: { rub: 'OB-tillägg', namn: 'OB-tillägget', a: '52', b: '36', x: '1 872', m: '26 500', y: '28 372' },
    industri: { rub: 'Skifttillägg', namn: 'skifttillägget', a: '32', b: '76', x: '2 432', m: '30 000', y: '32 432' },
    natur: { rub: 'Helgtillägg', namn: 'helgtillägget', a: '65', b: '16', x: '1 040', m: '27 000', y: '28 040' },
    restaurang: { rub: 'OB-tillägg', namn: 'OB-tillägget', a: '28', b: '34', x: '952', m: '28 500', y: '29 452' },
    vvs: { rub: 'Beredskap', namn: 'beredskapsersättningen', a: '45', b: '48', x: '2 160', m: '30 000', y: '32 160' },
    vard: { rub: 'OB-tillägg', namn: 'OB-tillägget', a: '68', b: '24', x: '1 632', m: '29 000', y: '30 632' }
  };

  var SPARANDE = {
    standard: { k: '20 000', p: '3', pp: '103', f: '1,03', n: 5, v1: '20 600', vn: '23 185', fond: 0 },
    barn: { k: '12 000', p: '2', pp: '102', f: '1,02', n: 4, v1: '12 240', vn: '12 989', fond: 0 },
    bygg: { k: '30 000', p: '3', pp: '103', f: '1,03', n: 5, v1: '30 900', vn: '34 778', fond: 0 },
    el: { k: '25 000', p: '4', pp: '104', f: '1,04', n: 6, v1: '26 000', vn: '31 633', fond: 1 },
    fordon: { k: '35 000', p: '2', pp: '102', f: '1,02', n: 3, v1: '35 700', vn: '37 142', fond: 0 },
    frisor: { k: '40 000', p: '6', pp: '106', f: '1,06', n: 8, v1: '42 400', vn: '63 754', fond: 1 },
    handel: { k: '15 000', p: '3', pp: '103', f: '1,03', n: 4, v1: '15 450', vn: '16 883', fond: 0 },
    hotell: { k: '18 000', p: '2', pp: '102', f: '1,02', n: 3, v1: '18 360', vn: '19 102', fond: 0 },
    industri: { k: '50 000', p: '7', pp: '107', f: '1,07', n: 10, v1: '53 500', vn: '98 358', fond: 1 },
    natur: { k: '40 000', p: '3', pp: '103', f: '1,03', n: 5, v1: '41 200', vn: '46 371', fond: 0 },
    restaurang: { k: '60 000', p: '5', pp: '105', f: '1,05', n: 6, v1: '63 000', vn: '80 406', fond: 1 },
    vvs: { k: '25 000', p: '2', pp: '102', f: '1,02', n: 4, v1: '25 500', vn: '27 061', fond: 0 },
    vard: { k: '22 000', p: '3', pp: '103', f: '1,03', n: 3, v1: '22 660', vn: '24 040', fond: 0 }
  };

  var SPARMAL = {
    standard: { x: '50 000', f: '1,03', n: 4, ins: '44 424' },
    barn: { x: '30 000', f: '1,02', n: 3, ins: '28 270' },
    bygg: { x: '80 000', f: '1,03', n: 5, ins: '69 009' },
    el: { x: '120 000', f: '1,04', n: 6, ins: '94 838' },
    fordon: { x: '46 000', f: '1,02', n: 3, ins: '43 347' },
    frisor: { x: '150 000', f: '1,06', n: 8, ins: '94 112' },
    handel: { x: '40 000', f: '1,03', n: 4, ins: '35 539' },
    hotell: { x: '25 000', f: '1,02', n: 3, ins: '23 558' },
    industri: { x: '100 000', f: '1,07', n: 10, ins: '50 835' },
    natur: { x: '90 000', f: '1,03', n: 5, ins: '77 635' },
    restaurang: { x: '200 000', f: '1,05', n: 6, ins: '149 243' },
    vvs: { x: '60 000', f: '1,02', n: 4, ins: '55 431' },
    vard: { x: '36 000', f: '1,03', n: 3, ins: '32 945' }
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
    fordon: { l: '1 440 000', am: '15 000', k: 5, man: 60, s: '900 000', sk: '540 000', r: '0,06', ra: '32 400', rm: '2 700', tot: '17 700' },
    frisor: { l: '120 000', am: '2 000', k: 2, man: 24, s: '48 000', sk: '72 000', r: '0,075', ra: '5 400', rm: '450', tot: '2 450' },
    handel: { l: '108 000', am: '2 000', k: 2, man: 24, s: '48 000', sk: '60 000', r: '0,06', ra: '3 600', rm: '300', tot: '2 300' },
    hotell: { l: '480 000', am: '4 000', k: 4, man: 48, s: '192 000', sk: '288 000', r: '0,05', ra: '14 400', rm: '1 200', tot: '5 200' },
    industri: { l: '1 800 000', am: '15 000', k: 4, man: 48, s: '720 000', sk: '1 080 000', r: '0,06', ra: '64 800', rm: '5 400', tot: '20 400' },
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
      [['Skatten är 20 %, så 80 %']],
      [['av bruttolönen blir kvar.']]
    ]);
    y += 3.6 * F;
    T.str('b)', padL, y);
    y += 3.0 * F;
    rubrik(T, 'Kvar efter skatten', padL, y, F);
    T.str('100 %-20 %=80 %=0,80', padL, y);
    T.stepEnd();
    y += 3.6 * F;
    rubrik(T, 'Nettolön', padL, y, F);
    xx = T.str('0,80·' + d.b, padL, y);
    T.stepEnd();
    T.str('=' + d.n, xx, y);
    T.stepEnd();
    tanke(y, [
      [['Kontroll: skatten är']],
      [['0,20·' + d.b + '=' + d.sk + '.']],
      [[d.n + '+' + d.sk + '=' + d.b]]
    ]);
    y += 2.4 * F;
    svar(T, 'Svar: ' + d.n + ' kr', padL, y);
    return { acts: acts, contentW: 620, lastBase: y + 0.9 * F, padL: padL };
  });

  /* -------- scen: från nettolön till bruttolön och antal timmar
   * (ma1a-5.1 ex 2). Ingen variant. */
  window.HANDSKRIFT.registrera('ma1a-nettobrutto', function (cfg, F) {
    var T = V.mathTools(F), acts = T.acts, padL = T.padL, y, xx;
    var tanke = V.mkTanke(T);
    tanke(20, [
      [['Skatten är 20 %, så 80 %']],
      [['av bruttolönen blir kvar.']],
      [['Det ska vara 22 000 kr.']]
    ], 0);
    y = 190;
    T.str('a)', padL, y);
    y += 3.0 * F;
    rubrik(T, 'Kvar efter skatten', padL, y, F);
    T.str('100 %-20 %=80 %=0,80', padL, y);
    T.stepEnd();
    y += 2.4 * F;
    T.str('0,80·bruttolönen=22 000', padL, y);
    T.stepEnd();
    tanke(y, [
      [['Jag räknar baklänges']],
      [['och delar med 0,80.']]
    ], 1.05);
    y += 4.6 * F;
    etikett(T, 'Bruttolön', padL, y, F);
    xx = T.str('bruttolönen=', padL, y);
    xx = T.fracH('22 000', '0,80', xx, y);
    T.stepEnd();
    T.str('=27 500', xx, y);
    T.stepEnd();
    tanke(y, [
      [['Kontroll: 0,80 gånger']],
      [['27 500 är 22 000.']]
    ], 1.05);
    y += 2.8 * F;
    svar(T, 'Svar: 27 500 kr', padL, y);

    tanke(y, [
      [['Varje timme ger 165 kr']],
      [['före skatt.']]
    ]);
    y += 3.6 * F;
    T.str('b)', padL, y);
    y += 3.8 * F;
    etikett(T, 'Antal timmar', padL, y, F);
    xx = T.fracH('27 500', '165', padL, y);
    T.stepEnd();
    T.str('≈166,7', xx, y);
    T.stepEnd();
    tanke(y, [
      [['166 timmar räcker inte.']],
      [['Jag avrundar uppåt.']]
    ], 1.05);
    y += 2.8 * F;
    svar(T, 'Svar: 167 timmar', padL, y);
    return { acts: acts, contentW: 620, lastBase: y + 0.9 * F, padL: padL };
  });

  /* -------- scen: lön med tillägg (ma1a-5.1 ex 3). */
  window.HANDSKRIFT.registrera('ma1a-tillagg', function (cfg, F) {
    var d = variant(TILLAGG, cfg);
    var T = V.mathTools(F), acts = T.acts, padL = T.padL, y, xx;
    var tanke = V.mkTanke(T);
    tanke(20, [
      [['Först räknar jag ut']],
      [[d.namn + '.']]
    ], 0);
    y = 185;
    rubrik(T, d.rub, padL, y, F);
    xx = T.str(d.a + '·' + d.b, padL, y);
    T.stepEnd();
    T.str('=' + d.x, xx, y);
    T.stepEnd();

    tanke(y, [
      [['Tillägget läggs till']],
      [['månadslönen.']]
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

  /* -------- scen: en budget som går ihop (ma1a-5.1 ex 4). Ingen variant. */
  window.HANDSKRIFT.registrera('ma1a-budget', function (cfg, F) {
    var T = V.mathTools(F), acts = T.acts, padL = T.padL, y, xx, xe;
    var tanke = V.mkTanke(T);
    tanke(20, [
      [['Jag lägger ihop utgifterna:']],
      [['först de stora,']],
      [['sedan de små.']]
    ], 0);
    y = 175;
    T.str('a)', padL, y);
    y += 3.0 * F;
    rubrik(T, 'Utgifter', padL, y, F);
    xx = T.str('6 800+3 200+2 000', padL, y);
    T.stepEnd();
    T.str('=12 000', xx, y);
    T.stepEnd();
    y += 2.2 * F;
    xx = T.str('650+550+250+150', padL, y);
    T.stepEnd();
    T.str('=1 600', xx, y);
    T.stepEnd();
    y += 2.2 * F;
    T.str('12 000+1 600=13 600', padL, y);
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
    T.str('≈16 289', xx, y);
    T.stepEnd();
    tanke(y, [
      [['Räntan är det som']],
      [['har tillkommit.']]
    ], 1.05);
    y += 3.6 * F;
    rubrik(T, 'Ränta på 10 år', padL, y, F);
    T.str('16 289-10 000=6 289', padL, y);
    T.stepEnd();
    y += 2.4 * F;
    svar(T, 'Svar: 6 289 kr', padL, y);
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
    T.str(d.f + upph(d.n) + '·insättningen=' + d.x, padL, y);
    T.stepEnd();

    tanke(y, [
      [['Jag räknar baklänges och']],
      [['delar med ' + d.f + ' upphöjt']],
      [['till ' + d.n + '.']]
    ], 1.05);
    y += 5.0 * F;
    etikett(T, 'Insättningen i dag', padL, y, F);
    xx = T.str('insättningen=', padL, y);
    xx = T.fracH(d.x, d.f + upph(d.n), xx, y);
    T.stepEnd();
    T.str('≈' + d.ins, xx, y);
    T.stepEnd();
    tanke(y, [
      [['Kontroll: insättningen är']],
      [['mindre än ' + d.x + ' kr, för']],
      [['pengarna växer i ' + d.n + ' år.']]
    ], 1.05);
    y += 3.0 * F;
    svar(T, 'Svar: ' + d.ins + ' kr', padL, y);
    return { acts: acts, contentW: 620, lastBase: y + 0.9 * F, padL: padL };
  });

  /* -------- scen: hur många år (ma1a-5.2 ex 4). Prövning, ingen variant. */
  window.HANDSKRIFT.registrera('ma1a-antalar', function (cfg, F) {
    var T = V.mathTools(F), acts = T.acts, padL = T.padL, y, xx;
    var tanke = V.mkTanke(T);
    tanke(20, [
      [['En fördubbling till 40 000 kr']],
      [['tar ungefär 72/5, alltså 14 år.']],
      [['Jag prövar med 7 år.']]
    ], 0);
    y = 190;
    rubrik(T, 'Efter 7 år', padL, y, F);
    xx = T.str('1,05' + upph(7) + '·20 000', padL, y);
    T.stepEnd();
    T.str('≈28 142', xx, y);
    T.stepEnd();
    tanke(y, [
      [['Det räcker inte.']],
      [['Jag prövar med fler år.']]
    ], 1.05);
    y += 3.6 * F;
    rubrik(T, 'Efter 8 år', padL, y, F);
    xx = T.str('1,05' + upph(8) + '·20 000', padL, y);
    T.stepEnd();
    T.str('≈29 549', xx, y);
    T.stepEnd();
    y += 3.6 * F;
    rubrik(T, 'Efter 9 år', padL, y, F);
    xx = T.str('1,05' + upph(9) + '·20 000', padL, y);
    T.stepEnd();
    T.str('≈31 027', xx, y);
    T.stepEnd();
    tanke(y, [
      [['Efter 8 år fattas det lite,']],
      [['men efter 9 år räcker det.']]
    ], 1.05);
    y += 2.8 * F;
    svar(T, 'Svar: 9 år', padL, y);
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
    standard: { Ls: '108 000', n: 3, man: 36, as: '3 000', ac: '3000', r: '0,08', s2s: '105 000', c3s: '700', d3s: '3 700' },
    barn: { Ls: '48 000', n: 4, man: 48, as: '1 000', ac: '1000', r: '0,06', s2s: '47 000', c3s: '235', d3s: '1 235' },
    bygg: { Ls: '180 000', n: 5, man: 60, as: '3 000', ac: '3000', r: '0,08', s2s: '177 000', c3s: '1 180', d3s: '4 180' },
    el: { Ls: '144 000', n: 4, man: 48, as: '3 000', ac: '3000', r: '0,08', s2s: '141 000', c3s: '940', d3s: '3 940' },
    fordon: { Ls: '720 000', n: 6, man: 72, as: '10 000', ac: '10000', r: '0,06', s2s: '710 000', c3s: '3 550', d3s: '13 550' },
    frisor: { Ls: '48 000', n: 2, man: 24, as: '2 000', ac: '2000', r: '0,06', s2s: '46 000', c3s: '230', d3s: '2 230' },
    handel: { Ls: '72 000', n: 3, man: 36, as: '2 000', ac: '2000', r: '0,06', s2s: '70 000', c3s: '350', d3s: '2 350' },
    hotell: { Ls: '240 000', n: 5, man: 60, as: '4 000', ac: '4000', r: '0,06', s2s: '236 000', c3s: '1 180', d3s: '5 180' },
    industri: { Ls: '960 000', n: 8, man: 96, as: '10 000', ac: '10000', r: '0,06', s2s: '950 000', c3s: '4 750', d3s: '14 750' },
    natur: { Ls: '600 000', n: 10, man: 120, as: '5 000', ac: '5000', r: '0,06', s2s: '595 000', c3s: '2 975', d3s: '7 975' },
    restaurang: { Ls: '300 000', n: 5, man: 60, as: '5 000', ac: '5000', r: '0,06', s2s: '295 000', c3s: '1 475', d3s: '6 475' },
    vvs: { Ls: '216 000', n: 6, man: 72, as: '3 000', ac: '3000', r: '0,06', s2s: '213 000', c3s: '1 065', d3s: '4 065' },
    vard: { Ls: '60 000', n: 5, man: 60, as: '1 000', ac: '1000', r: '0,06', s2s: '59 000', c3s: '295', d3s: '1 295' }
  };

  var SPARPLAN = {
    standard: { p: 3, fond: 0, hs: '103', fs: '1,03', fc: '1,03', Ks: '10 000', Ss: '6 000', Sc: '6000', b3s: '16 300', b4s: '22 789' },
    barn: { p: 2, fond: 0, hs: '102', fs: '1,02', fc: '1,02', Ks: '12 000', Ss: '5 000', Sc: '5000', b3s: '17 240', b4s: '22 584,80' },
    bygg: { p: 3, fond: 0, hs: '103', fs: '1,03', fc: '1,03', Ks: '30 000', Ss: '12 000', Sc: '12000', b3s: '42 900', b4s: '56 187' },
    el: { p: 4, fond: 1, hs: '104', fs: '1,04', fc: '1,04', Ks: '25 000', Ss: '10 000', Sc: '10000', b3s: '36 000', b4s: '47 440' },
    fordon: { p: 3, fond: 0, hs: '103', fs: '1,03', fc: '1,03', Ks: '20 000', Ss: '8 000', Sc: '8000', b3s: '28 600', b4s: '37 458' },
    frisor: { p: 6, fond: 1, hs: '106', fs: '1,06', fc: '1,06', Ks: '40 000', Ss: '12 000', Sc: '12000', b3s: '54 400', b4s: '69 664' },
    handel: { p: 3, fond: 0, hs: '103', fs: '1,03', fc: '1,03', Ks: '15 000', Ss: '9 000', Sc: '9000', b3s: '24 450', b4s: '34 183,50' },
    hotell: { p: 2, fond: 0, hs: '102', fs: '1,02', fc: '1,02', Ks: '8 000', Ss: '6 000', Sc: '6000', b3s: '14 160', b4s: '20 443,20' },
    industri: { p: 5, fond: 1, hs: '105', fs: '1,05', fc: '1,05', Ks: '20 000', Ss: '12 000', Sc: '12000', b3s: '33 000', b4s: '46 650' },
    natur: { p: 3, fond: 0, hs: '103', fs: '1,03', fc: '1,03', Ks: '50 000', Ss: '20 000', Sc: '20000', b3s: '71 500', b4s: '93 645' },
    restaurang: { p: 4, fond: 1, hs: '104', fs: '1,04', fc: '1,04', Ks: '30 000', Ss: '15 000', Sc: '15000', b3s: '46 200', b4s: '63 048' },
    vvs: { p: 3, fond: 0, hs: '103', fs: '1,03', fc: '1,03', Ks: '15 000', Ss: '10 000', Sc: '10000', b3s: '25 450', b4s: '36 213,50' },
    vard: { p: 2, fond: 0, hs: '102', fs: '1,02', fc: '1,02', Ks: '10 000', Ss: '6 000', Sc: '6000', b3s: '16 200', b4s: '22 524' }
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
    standard: { Ls: '50 000', rAd: '0,065', rBd: '0,08', rAs: '3 250', Us: '495', Av: 45, avgs: '1 035', kAs: '4 285', kBs: '4 000', effd: '0,086', effs: '8,6', rBs: '8' },
    barn: { Ls: '30 000', rAd: '0,065', rBd: '0,08', rAs: '1 950', Us: '495', Av: 39, avgs: '963', kAs: '2 913', kBs: '2 400', effd: '0,097', effs: '9,7', rBs: '8' },
    bygg: { Ls: '200 000', rAd: '0,055', rBd: '0,06', rAs: '11 000', Us: '1 995', Av: 65, avgs: '2 775', kAs: '13 775', kBs: '12 000', effd: '0,069', effs: '6,9', rBs: '6' },
    el: { Ls: '120 000', rAd: '0,055', rBd: '0,07', rAs: '6 600', Us: '1 495', Av: 55, avgs: '2 155', kAs: '8 755', kBs: '8 400', effd: '0,073', effs: '7,3', rBs: '7' },
    fordon: { Ls: '400 000', rAd: '0,055', rBd: '0,06', rAs: '22 000', Us: '2 995', Av: 65, avgs: '3 775', kAs: '25 775', kBs: '24 000', effd: '0,064', effs: '6,4', rBs: '6' },
    frisor: { Ls: '80 000', rAd: '0,065', rBd: '0,08', rAs: '5 200', Us: '995', Av: 45, avgs: '1 535', kAs: '6 735', kBs: '6 400', effd: '0,084', effs: '8,4', rBs: '8' },
    handel: { Ls: '60 000', rAd: '0,065', rBd: '0,08', rAs: '3 900', Us: '795', Av: 45, avgs: '1 335', kAs: '5 235', kBs: '4 800', effd: '0,087', effs: '8,7', rBs: '8' },
    hotell: { Ls: '150 000', rAd: '0,055', rBd: '0,06', rAs: '8 250', Us: '1 495', Av: 55, avgs: '2 155', kAs: '10 405', kBs: '9 000', effd: '0,069', effs: '6,9', rBs: '6' },
    industri: { Ls: '500 000', rAd: '0,055', rBd: '0,06', rAs: '27 500', Us: '4 995', Av: 65, avgs: '5 775', kAs: '33 275', kBs: '30 000', effd: '0,067', effs: '6,7', rBs: '6' },
    natur: { Ls: '300 000', rAd: '0,055', rBd: '0,06', rAs: '16 500', Us: '2 495', Av: 65, avgs: '3 275', kAs: '19 775', kBs: '18 000', effd: '0,066', effs: '6,6', rBs: '6' },
    restaurang: { Ls: '100 000', rAd: '0,065', rBd: '0,08', rAs: '6 500', Us: '1 495', Av: 55, avgs: '2 155', kAs: '8 655', kBs: '8 000', effd: '0,087', effs: '8,7', rBs: '8' },
    vvs: { Ls: '150 000', rAd: '0,055', rBd: '0,06', rAs: '8 250', Us: '1 495', Av: 55, avgs: '2 155', kAs: '10 405', kBs: '9 000', effd: '0,069', effs: '6,9', rBs: '6' },
    vard: { Ls: '40 000', rAd: '0,065', rBd: '0,08', rAs: '2 600', Us: '495', Av: 39, avgs: '963', kAs: '3 563', kBs: '3 200', effd: '0,089', effs: '8,9', rBs: '8' }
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

  /* -------- scen: formlerna i lånetabellen (ma1a-5.4 ex 2). */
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

  /* -------- scen: en sparplan (ma1a-5.4 ex 1). */
  window.HANDSKRIFT.registrera('ma1a-sparplan', function (cfg, F) {
    var d = variant(SPARPLAN, cfg);
    var T = V.mathTools(F), acts = T.acts, padL = T.padL, y;
    var tanke = V.mkTanke(T);
    tanke(20, [
      [[(d.fond ? 'Fonden växer med ' : 'Räntan är ') + prc(d.p) + ' % varje år.']],
      [['Sedan läggs ' + d.Ss + ' kr till.']]
    ], 0);
    y = 180;
    T.str('a)', padL, y);
    y += 3.0 * F;
    rubrik(T, 'Förändringsfaktor', padL, y, F);
    T.str('100 % + ' + prc(d.p) + ' % = ' + d.hs + ' % = ' + d.fs, padL, y);
    T.stepEnd();
    y += 2.4 * F;
    svar(T, 'Svar: =B2*' + d.fc + '+' + d.Sc, padL, y);

    tanke(y, [
      [['Formeln hämtar alltid värdet i']],
      [['cellen ovanför. Ovanför B6']],
      [['ligger B5.']]
    ]);
    y += 3.6 * F;
    T.str('b)', padL, y);
    y += 2.4 * F;
    svar(T, 'Svar: =B5*' + d.fc + '+' + d.Sc, padL, y);

    tanke(y, [
      [['År 2 står på rad 4, i B4.']],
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
      [['aviavgifterna och']],
      [['uppläggningsavgiften.']]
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
    rubrik(T, 'Kreditkostnad', padL, y, F);
    T.str(d.tots + '-' + d.Ps + '=' + d.kreds, padL, y);
    T.stepEnd();
    y += 4.0 * F;
    etikett(T, 'I procent av kontantpriset', padL, y, F);
    xx = T.fracH(d.kreds, d.Ps, padL, y);
    T.stepEnd();
    T.str('≈' + d.kvots + '=' + d.pct + ' %', xx, y);
    T.stepEnd();
    y += 3.0 * F;
    y = svar2(T, 'Svar: ' + d.kreds + ' kr, cirka ' + d.pct + ' %', 'av kontantpriset', padL, y, F);
    return { acts: acts, contentW: 620, lastBase: y + 0.9 * F, padL: padL };
  });

  /* -------- scen: ett sms-lån som lånas om (ma1a-5.5 ex 2). Ingen variant. */
  window.HANDSKRIFT.registrera('ma1a-smslan', function (cfg, F) {
    var T = V.mathTools(F), acts = T.acts, padL = T.padL, y, xx;
    var tanke = V.mkTanke(T);
    tanke(20, [
      [['Lånet kostar avgiften']],
      [['och räntan för en månad.']]
    ], 0);
    y = 175;
    T.str('a)', padL, y);
    y += 3.0 * F;
    rubrik(T, 'Ränta', padL, y, F);
    T.str('0,015·4 000=60', padL, y);
    T.stepEnd();
    y += 3.4 * F;
    rubrik(T, 'Kostnad', padL, y, F);
    T.str('540+60=600', padL, y);
    T.stepEnd();
    y += 4.0 * F;
    etikett(T, 'I procent av lånet', padL, y, F);
    xx = T.fracH('600', '4 000', padL, y);
    T.stepEnd();
    T.str('=0,15=15 %', xx, y);
    T.stepEnd();
    y += 3.0 * F;
    svar(T, 'Svar: 600 kr, alltså 15 %', padL, y);

    tanke(y, [
      [['På ett år blir det 12 lån.']],
      [['De 4 000 kronorna är']],
      [['fortfarande inte betalda.']]
    ]);
    y += 3.6 * F;
    T.str('b)', padL, y);
    y += 3.0 * F;
    rubrik(T, 'Kostnad för 12 lån', padL, y, F);
    T.str('12·600=7 200', padL, y);
    T.stepEnd();
    y += 2.4 * F;
    svar(T, 'Svar: 7 200 kr', padL, y);

    tanke(y, [
      [['15 % mer varje månad: gånger 1,15.']],
      [['På ett år blir det 12 gånger.']]
    ]);
    y += 3.6 * F;
    T.str('c)', padL, y);
    y += 3.0 * F;
    rubrik(T, 'Förändringsfaktor för ett år', padL, y, F);
    T.str('1,15^1^2≈5,35=535 %', padL, y);
    T.stepEnd();
    y += 3.4 * F;
    rubrik(T, 'Ökning', padL, y, F);
    T.str('535 %-100 %=435 %', padL, y);
    T.stepEnd();
    y += 2.4 * F;
    svar(T, 'Svar: Cirka 435 %', padL, y);
    return { acts: acts, contentW: 620, lastBase: y + 0.9 * F, padL: padL };
  });

  /* -------- scen: två lån att välja mellan (ma1a-5.5 ex 3). */
  window.HANDSKRIFT.registrera('ma1a-tvalan', function (cfg, F) {
    var d = variant(TVALAN, cfg);
    var T = V.mathTools(F), acts = T.acts, padL = T.padL, y, xx;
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
      [['Allt betalas efter ett år.']],
      [['Då är den effektiva räntan']],
      [['kostnaden delat med lånet.']]
    ]);
    y += 3.6 * F;
    T.str('c)', padL, y);
    y += 4.0 * F;
    etikett(T, 'Effektiv ränta', padL, y, F);
    xx = T.fracH(d.kAs, d.Ls, padL, y);
    T.stepEnd();
    T.str('≈' + d.effd + '=' + d.effs + ' %', xx, y);
    T.stepEnd();
    y += 3.0 * F;
    svar(T, 'Svar: Cirka ' + d.effs + ' %', padL, y);

    tanke(y, [
      [['B har inga avgifter, så där är']],
      [['den effektiva räntan ' + d.rBs + ' %.']]
    ]);
    y += 3.6 * F;
    T.str('d)', padL, y);
    y += 2.4 * F;
    T.str('A: ' + d.kAs + ' kr', padL, y);
    y += 2.0 * F;
    T.str('B: ' + d.kBs + ' kr', padL, y);
    T.stepEnd();
    y += 2.4 * F;
    y = svar2(T, 'Svar: A har lägst nominell ränta,', 'men B är billigast.', padL, y, F);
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
    standard: { ns: '4', xs: '3,2', xi: 32, pis: '128', rs: '12,8', enh: 'km', lo: 3 },
    barn: { ns: '7', xs: '1,5', xi: 15, pis: '105', rs: '10,5', enh: 'm', lo: 1 },
    bygg: { ns: '8', xs: '2,4', xi: 24, pis: '192', rs: '19,2', enh: 'm', lo: 2 },
    el: { ns: '7', xs: '3,5', xi: 35, pis: '245', rs: '24,5', enh: 'm', lo: 3 },
    fordon: { ns: '6', xs: '4,3', xi: 43, pis: '258', rs: '25,8', enh: 'liter', lo: 4 },
    frisor: { ns: '7', xs: '1,2', xi: 12, pis: '84', rs: '8,4', enh: 'dl', lo: 1 },
    handel: { ns: '6', xs: '2,3', xi: 23, pis: '138', rs: '13,8', enh: 'm', lo: 2 },
    hotell: { ns: '7', xs: '1,6', xi: 16, pis: '112', rs: '11,2', enh: 'm', lo: 1 },
    industri: { ns: '4', xs: '1,3', xi: 13, pis: '52', rs: '5,2', enh: 'm', lo: 1 },
    natur: { ns: '9', xs: '1,5', xi: 15, pis: '135', rs: '13,5', enh: 'kg', lo: 1 },
    restaurang: { ns: '9', xs: '3,5', xi: 35, pis: '315', rs: '31,5', enh: 'dl', lo: 3 },
    vvs: { ns: '7', xs: '5,5', xi: 55, pis: '385', rs: '38,5', enh: 'm', lo: 5 },
    vard: { ns: '7', xs: '2,5', xi: 25, pis: '175', rs: '17,5', enh: 'ml', lo: 2 }
  };

  /* Tabellerna för ma1a-1.3 är genererade tillsammans med textlösningarna (samma tal). */

  var OVERSLAG = {
    standard: { ns: '19', ps: '148', nRs: '20', pRs: '150', Rs: '3 000', ex: '2 812', tn: '19 är nära 20', tp: '148 är nära 150', upp: 1 },
    barn: { ns: '29', ps: '48', nRs: '30', pRs: '50', Rs: '1 500', ex: '1 392', tn: '29 är nära 30', tp: '48 är nära 50', upp: 1 },
    bygg: { ns: '19', ps: '395', nRs: '20', pRs: '400', Rs: '8 000', ex: '7 505', tn: '19 är nära 20', tp: '395 är nära 400', upp: 1 },
    el: { ns: '48', ps: '11,90', nRs: '50', pRs: '12', Rs: '600', ex: '571,20', tn: '48 är nära 50', tp: '11,90 är nära 12', upp: 1 },
    fordon: { ns: '38', ps: '20,85', nRs: '40', pRs: '20', Rs: '800', ex: '792,30', tn: '38 är nära 40', tp: '20,85 är nära 20', upp: 0 },
    frisor: { ns: '11', ps: '189', nRs: '10', pRs: '200', Rs: '2 000', ex: '2 079', tn: '11 är nära 10', tp: '189 är nära 200', upp: 0 },
    handel: { ns: '32', ps: '495', nRs: '30', pRs: '500', Rs: '15 000', ex: '15 840', tn: '32 är nära 30', tp: '495 är nära 500', upp: 0 },
    hotell: { ns: '58', ps: '145', nRs: '60', pRs: '150', Rs: '9 000', ex: '8 410', tn: '58 är nära 60', tp: '145 är nära 150', upp: 1 },
    industri: { ns: '21', ps: '590', nRs: '20', pRs: '600', Rs: '12 000', ex: '12 390', tn: '21 är nära 20', tp: '590 är nära 600', upp: 0 },
    natur: { ns: '19', ps: '315', nRs: '20', pRs: '300', Rs: '6 000', ex: '5 985', tn: '19 är nära 20', tp: '315 är nära 300', upp: 0 },
    restaurang: { ns: '42', ps: '9,90', nRs: '40', pRs: '10', Rs: '400', ex: '415,80', tn: '42 är nära 40', tp: '9,90 är nära 10', upp: 0 },
    vvs: { ns: '23', ps: '48', nRs: '20', pRs: '50', Rs: '1 000', ex: '1 104', tn: '23 är nära 20', tp: '48 är nära 50', upp: 0 },
    vard: { ns: '48', ps: '79', nRs: '50', pRs: '80', Rs: '4 000', ex: '3 792', tn: '48 är nära 50', tp: '79 är nära 80', upp: 1 }
  };

  var RIMLIGHET = {
    standard: { xs: '2,4', ps: '129', xRs: '2', pRs: '130', ovs: '260', ts: '3 096', rs: '309,60', xis: '24', enh: 'kr' },
    barn: { xs: '2,8', ps: '29', xRs: '3', pRs: '30', ovs: '90', ts: '812', rs: '81,20', xis: '28', enh: 'kr' },
    bygg: { xs: '7,8', ps: '289', xRs: '8', pRs: '300', ovs: '2 400', ts: '22 542', rs: '2 254,20', xis: '78', enh: 'kr' },
    el: { xs: '4,5', ps: '595', xRs: '5', pRs: '600', ovs: '3 000', ts: '26 775', rs: '2 677,50', xis: '45', enh: 'kr' },
    fordon: { xs: '4,3', ps: '145', xRs: '4', pRs: '150', ovs: '600', ts: '6 235', rs: '623,50', xis: '43', enh: 'kr' },
    frisor: { xs: '3,5', ps: '595', xRs: '4', pRs: '600', ovs: '2 400', ts: '20 825', rs: '2 082,50', xis: '35', enh: 'kr' },
    handel: { xs: '1,8', ps: '99', xRs: '2', pRs: '100', ovs: '200', ts: '1 782', rs: '178,20', xis: '18', enh: 'kr' },
    hotell: { xs: '2,8', ps: '249', xRs: '3', pRs: '250', ovs: '750', ts: '6 972', rs: '697,20', xis: '28', enh: 'kr' },
    industri: { xs: '3,2', ps: '118', xRs: '3', pRs: '120', ovs: '360', ts: '3 776', rs: '377,60', xis: '32', enh: 'kr' },
    natur: { xs: '2,6', ps: '495', xRs: '3', pRs: '500', ovs: '1 500', ts: '12 870', rs: '1 287', xis: '26', enh: 'kr' },
    restaurang: { xs: '4,8', ps: '189', xRs: '5', pRs: '200', ovs: '1 000', ts: '9 072', rs: '907,20', xis: '48', enh: 'kr' },
    vvs: { xs: '7,2', ps: '56', xRs: '7', pRs: '60', ovs: '420', ts: '4 032', rs: '403,20', xis: '72', enh: 'kr' },
    vard: { xs: '2,2', ps: '19', xRs: '2', pRs: '20', ovs: '40', ts: '418', rs: '41,8', xis: '22', enh: 'ml' }
  };

  /* Tabellerna för ma1a-1.4 är genererade tillsammans med textlösningarna (samma tal). */

  var BRAKDELAV = {
    standard: { a: 3, b: 4, Hs: '360', ens: '90', svs: '270', u: 'platser', us: 'platser', del: 'fjärdedel' },
    barn: { a: 3, b: 4, Hs: '28', ens: '7', svs: '21', u: 'barn', us: 'barn', del: 'fjärdedel' },
    bygg: { a: 2, b: 3, Hs: '360', ens: '120', svs: '240', u: 'plattor', us: 'plattor', del: 'tredjedel' },
    el: { a: 3, b: 5, Hs: '40', ens: '8', svs: '24', u: 'uttag', us: 'uttag', del: 'femtedel' },
    fordon: { a: 3, b: 4, Hs: '48', ens: '12', svs: '36', u: 'liter', us: 'liter', del: 'fjärdedel' },
    frisor: { a: 2, b: 3, Hs: '60', ens: '20', svs: '40', u: 'ml', us: 'ml', del: 'tredjedel' },
    handel: { a: 3, b: 4, Hs: '240', ens: '60', svs: '180', u: 'jackor', us: 'jackor', del: 'fjärdedel' },
    hotell: { a: 3, b: 4, Hs: '120', ens: '30', svs: '90', u: 'rum', us: 'rum', del: 'fjärdedel' },
    industri: { a: 5, b: 8, Hs: '240', ens: '30', svs: '150', u: 'detaljer', us: 'detaljer', del: 'åttondel' },
    natur: { a: 2, b: 3, Hs: '36', ens: '12', svs: '24', u: 'ha', us: 'hektar', del: 'tredjedel' },
    restaurang: { a: 3, b: 4, Hs: '600', ens: '150', svs: '450', u: 'g', us: 'g', del: 'fjärdedel' },
    vvs: { a: 2, b: 5, Hs: '1 500', ens: '300', svs: '600', u: 'liter', us: 'liter', del: 'femtedel' },
    vard: { a: 3, b: 5, Hs: '500', ens: '100', svs: '300', u: 'ml', us: 'ml', del: 'femtedel' }
  };

  var BRAKTID = {
    standard: { a1: 3, b1: 4, a2: 1, b2: 3, N: 12, k1: 3, k2: 4, t1: 9, t2: 4, S: 13, rest: 1, min: 5, m1: 45, m2: 20, delar: 'tolftedelar' },
    barn: { a1: 3, b1: 4, a2: 1, b2: 3, N: 12, k1: 3, k2: 4, t1: 9, t2: 4, S: 13, rest: 1, min: 5, m1: 45, m2: 20, delar: 'tolftedelar' },
    bygg: { a1: 2, b1: 3, a2: 1, b2: 2, N: 6, k1: 2, k2: 3, t1: 4, t2: 3, S: 7, rest: 1, min: 10, m1: 40, m2: 30, delar: 'sjättedelar' },
    el: { a1: 3, b1: 4, a2: 1, b2: 3, N: 12, k1: 3, k2: 4, t1: 9, t2: 4, S: 13, rest: 1, min: 5, m1: 45, m2: 20, delar: 'tolftedelar' },
    fordon: { a1: 3, b1: 4, a2: 1, b2: 3, N: 12, k1: 3, k2: 4, t1: 9, t2: 4, S: 13, rest: 1, min: 5, m1: 45, m2: 20, delar: 'tolftedelar' },
    frisor: { a1: 3, b1: 4, a2: 2, b2: 3, N: 12, k1: 3, k2: 4, t1: 9, t2: 8, S: 17, rest: 5, min: 25, m1: 45, m2: 40, delar: 'tolftedelar' },
    handel: { a1: 2, b1: 3, a2: 3, b2: 4, N: 12, k1: 4, k2: 3, t1: 8, t2: 9, S: 17, rest: 5, min: 25, m1: 40, m2: 45, delar: 'tolftedelar' },
    hotell: { a1: 1, b1: 2, a2: 2, b2: 3, N: 6, k1: 3, k2: 2, t1: 3, t2: 4, S: 7, rest: 1, min: 10, m1: 30, m2: 40, delar: 'sjättedelar' },
    industri: { a1: 3, b1: 4, a2: 1, b2: 3, N: 12, k1: 3, k2: 4, t1: 9, t2: 4, S: 13, rest: 1, min: 5, m1: 45, m2: 20, delar: 'tolftedelar' },
    natur: { a1: 3, b1: 4, a2: 1, b2: 3, N: 12, k1: 3, k2: 4, t1: 9, t2: 4, S: 13, rest: 1, min: 5, m1: 45, m2: 20, delar: 'tolftedelar' },
    restaurang: { a1: 3, b1: 4, a2: 2, b2: 3, N: 12, k1: 3, k2: 4, t1: 9, t2: 8, S: 17, rest: 5, min: 25, m1: 45, m2: 40, delar: 'tolftedelar' },
    vvs: { a1: 2, b1: 3, a2: 1, b2: 2, N: 6, k1: 2, k2: 3, t1: 4, t2: 3, S: 7, rest: 1, min: 10, m1: 40, m2: 30, delar: 'sjättedelar' },
    vard: { a1: 2, b1: 3, a2: 1, b2: 2, N: 6, k1: 2, k2: 3, t1: 4, t2: 3, S: 7, rest: 1, min: 10, m1: 40, m2: 30, delar: 'sjättedelar' }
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

  /* -------- scen: addera och subtrahera i decimalform (ma1a-1.1 ex 2). */
  window.HANDSKRIFT.registrera('ma1a-decimaladd', function (cfg, F) {
    var T = V.mathTools(F), acts = T.acts, padL = T.padL, y;
    var tanke = V.mkTanke(T);
    function upp(yb, tal1, tecken, tal2, svar) {
      var x0 = padL + 1.3 * F, w = Math.max(T.adv(tal1), T.adv(tal2));
      T.str(tal1, x0 + w - T.adv(tal1), yb);
      T.pause(240);
      T.str(tecken, padL, yb + 2 * F);
      T.str(tal2, x0 + w - T.adv(tal2), yb + 2 * F);
      acts.push({ kind: 'stroke', pts: V.humanize([[padL - 2, yb + 2.7 * F], [x0 + w + 6, yb + 2.7 * F]]) });
      T.stepEnd();
      T.str(svar, x0 + w - T.adv(svar), yb + 4.2 * F);
      T.stepEnd();
      return yb + 4.2 * F;
    }
    tanke(20, [
      [['Jag skriver 3,4 som 3,40.']],
      [['Då har båda talen två']],
      [['decimaler.']]
    ], 0);
    y = 180;
    T.str('a)', padL, y);
    y = upp(y + 2.4 * F, '3,40', '+', '1,75', '5,15');
    y += 2.6 * F;
    k1svar(T, 'Svar: 5,15', padL, y);

    tanke(y, [
      [['Jag skriver 6,2 som 6,20.']],
      [['Decimaltecknen ska stå']],
      [['rakt under varandra.']]
    ]);
    y += 3.6 * F;
    T.str('b)', padL, y);
    y = upp(y + 2.4 * F, '6,20', '−', '0,85', '5,35');
    tanke(y, [
      [['Kontroll: 5,35+0,85=6,20.']]
    ]);
    y += 2.6 * F;
    k1svar(T, 'Svar: 5,35', padL, y);
    return { acts: acts, contentW: 620, lastBase: y + 0.9 * F, padL: padL };
  });

  /* -------- scen: dela med ett tal i decimalform (ma1a-1.1 ex 5). */
  window.HANDSKRIFT.registrera('ma1a-decimaldela', function (cfg, F) {
    var T = V.mathTools(F), acts = T.acts, padL = T.padL, y, xx;
    var tanke = V.mkTanke(T);
    tanke(20, [
      [['0,4 har en decimal.']],
      [['Jag multiplicerar täljare']],
      [['och nämnare med 10.']]
    ], 0);
    y = 180;
    T.str('a)', padL, y);
    y += 3.0 * F;
    xx = T.fracH('3,6', '0,4', padL, y);
    xx = T.str('=', xx, y);
    xx = T.fracH('3,6·10', '0,4·10', xx, y);
    T.stepEnd();
    xx = T.str('=', xx, y);
    xx = T.fracH('36', '4', xx, y);
    T.str('=9', xx, y);
    T.stepEnd();
    y += 2.8 * F;
    k1svar(T, 'Svar: 9', padL, y);

    tanke(y, [
      [['0,05 har två decimaler.']],
      [['Därför multiplicerar jag']],
      [['med 100.']]
    ]);
    y += 3.6 * F;
    T.str('b)', padL, y);
    y += 3.0 * F;
    xx = T.fracH('7', '0,05', padL, y);
    xx = T.str('=', xx, y);
    xx = T.fracH('7·100', '0,05·100', xx, y);
    T.stepEnd();
    xx = T.str('=', xx, y);
    xx = T.fracH('700', '5', xx, y);
    T.str('=140', xx, y);
    T.stepEnd();
    y += 2.8 * F;
    k1svar(T, 'Svar: 140', padL, y);
    return { acts: acts, contentW: 620, lastBase: y + 0.9 * F, padL: padL };
  });

  /* -------- scen: pris per styck (ma1a-1.1 ex 3). */
  window.HANDSKRIFT.registrera('ma1a-perstyck', function (cfg, F) {
    var d = variant(PERSTYCK, cfg);
    var T = V.mathTools(F), acts = T.acts, padL = T.padL, y, xx;
    var tanke = V.mkTanke(T);
    tanke(20, [
      [['Priset per styck är hela']],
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

  /* -------- scen: multiplicera ett tal i decimalform (ma1a-1.1 ex 4). */
  window.HANDSKRIFT.registrera('ma1a-decimalganger', function (cfg, F) {
    var d = variant(DECGANGER, cfg);
    var T = V.mathTools(F), acts = T.acts, padL = T.padL, y, xx;
    var tanke = V.mkTanke(T);
    var e = d.enh, n = +d.ns;
    tanke(20, [
      [['Jag räknar först som om']],
      [['decimaltecknet inte fanns.']]
    ], 0);
    y = 180;
    k1rubrik(T, 'Utan decimaltecken', padL, y, F);
    T.str(d.ns + '·' + d.xi + '=' + d.pis, padL, y);
    T.stepEnd();

    tanke(y, [
      [[d.xs + ' har en decimal, så']],
      [['svaret ska också ha']],
      [['en decimal.']]
    ], 1.05);
    y += 3.6 * F;
    k1rubrik(T, 'Med decimaltecken', padL, y, F);
    xx = T.str(d.ns + '·' + d.xs + ' ' + e, padL, y);
    T.str('=' + d.rs + ' ' + e, xx, y);
    T.stepEnd();

    tanke(y, [
      [['Kontroll: svaret ska ligga']],
      [['mellan ' + d.ns + '·' + d.lo + '=' + n * d.lo + ' och ' + d.ns + '·' + (d.lo + 1) + '=' + n * (d.lo + 1) + '.']]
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

  /* -------- scen: två tecken intill varandra (ma1a-1.2 ex 2). Ingen variant. */
  window.HANDSKRIFT.registrera('ma1a-tvatecken', function (cfg, F) {
    var T = V.mathTools(F), acts = T.acts, padL = T.padL, y = 180, xx;
    var tanke = V.mkTanke(T);
    function del(bokstav, uttryck, omskrivet, svar) {
      T.str(bokstav, padL, y);
      y += 2.4 * F;
      xx = T.str(uttryck, padL, y);
      if (omskrivet) { T.stepEnd(); xx = T.str('=' + omskrivet, xx, y); }
      T.str('=' + svar, xx, y);
      T.stepEnd();
      y += 2.4 * F;
      k1svar(T, 'Svar: ' + svar, padL, y);
    }
    tanke(20, [
      [['Minus och minus står']],
      [['intill varandra. Det']],
      [['blir plus.']]
    ], 0);
    del('a)', '4−(−6)', '4+6', '10');
    tanke(y, [
      [['Plus och minus intill']],
      [['varandra blir minus.']]
    ]);
    y += 3.6 * F;
    del('b)', '3+(−8)', '3−8', '−5');
    tanke(y, [
      [['Tecknen står inte intill']],
      [['varandra. Jag går 3 steg']],
      [['åt vänster från −4.']]
    ]);
    y += 3.6 * F;
    del('c)', '−4−3', '', '−7');
    return { acts: acts, contentW: 620, lastBase: y + 0.9 * F, padL: padL };
  });

  /* -------- scen: gånger och delat med negativa tal (ma1a-1.2 ex 3). Ingen variant. */
  window.HANDSKRIFT.registrera('ma1a-negativa', function (cfg, F) {
    var T = V.mathTools(F), acts = T.acts, padL = T.padL, y, xx;
    var tanke = V.mkTanke(T);
    tanke(20, [
      [['Olika tecken ger ett']],
      [['negativt svar.']]
    ], 0);
    y = 180;
    T.str('a)', padL, y);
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
    T.str('b)', padL, y);
    y += 3.0 * F;
    xx = T.fracH('−24', '−6', padL, y);
    T.str('=4', xx, y);
    T.stepEnd();
    y += 2.8 * F;
    k1svar(T, 'Svar: 4', padL, y);
    return { acts: acts, contentW: 620, lastBase: y + 0.9 * F, padL: padL };
  });

  /* -------- scen: prioriteringsregler (ma1a-1.2 ex 4). Ingen variant. */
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
  window.HANDSKRIFT.registrera('ma1a-avrundanollor', function (cfg, F) {
    var T = V.mathTools(F), acts = T.acts, padL = T.padL, y;
    var tanke = V.mkTanke(T);
    tanke(20, [
      [['Efter tusentalen 8 kommer']],
      [['6: avrunda uppåt. Tre']],
      [['siffror blir nollor.']]
    ], 0);
    y = 180;
    T.str('a)', padL, y);
    y += 2.4 * F;
    T.str('48 627≈49 000', padL, y);
    T.stepEnd();
    y += 2.4 * F;
    k1svar(T, 'Svar: 49 000', padL, y);

    tanke(y, [
      [['Efter hundratalen 6 kommer']],
      [['2: avrunda nedåt. Två']],
      [['siffror blir nollor.']]
    ]);
    y += 3.6 * F;
    T.str('b)', padL, y);
    y += 2.4 * F;
    T.str('48 627≈48 600', padL, y);
    T.stepEnd();
    y += 2.4 * F;
    k1svar(T, 'Svar: 48 600', padL, y);

    tanke(y, [
      [['Efter 9 kommer 6: avrunda']],
      [['uppåt. 9 tiondelar blir 10,']],
      [['och det är en hel.']]
    ]);
    y += 3.6 * F;
    T.str('c)', padL, y);
    y += 2.4 * F;
    T.str('3,96≈4,0', padL, y);
    T.stepEnd();
    y += 2.4 * F;
    k1svar(T, 'Svar: 4,0', padL, y);
    return { acts: acts, contentW: 620, lastBase: y + 0.9 * F, padL: padL };
  });
  window.HANDSKRIFT.registrera('ma1a-overslag', function (cfg, F) {
    var d = variant(OVERSLAG, cfg);
    var T = V.mathTools(F), acts = T.acts, padL = T.padL, y, xx;
    var tanke = V.mkTanke(T);
    var rad = [[[d.tn + ' och']], [[d.tp + '.']]];
    tanke(20, [[['Jag avrundar till tal som']], [['är lätta att räkna med:']]].concat(rad), 0);
    y = 200;
    k1rubrik(T, 'Överslag', padL, y, F);
    xx = T.str(d.ns + '·' + d.ps + '≈' + d.nRs + '·' + d.pRs, padL, y);
    T.stepEnd();
    T.str('=' + d.Rs, xx, y);
    T.stepEnd();

    tanke(y, [
      [['Räknaren ger ' + d.ex + ' kr.']]
    ].concat(d.upp
      ? [[['Lite mindre, för jag']], [['avrundade båda uppåt.']]]
      : [[['Det ligger nära.']]]));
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
      [['gånger för mycket. Det står']],
      [['nog ' + d.xis + ' i stället för ' + d.xs + '.']]
    ]);
    y += 3.6 * F;
    T.str('b)', padL, y);
    y += 3.0 * F;
    k1rubrik(T, 'Rätt uträkning', padL, y, F);
    T.str(d.xs + '·' + d.ps + '=' + d.rs + ' ' + d.enh, padL, y);
    T.stepEnd();
    y += 2.4 * F;
    k1svar(T, 'Svar: Nej, rätt svar är ' + d.rs + ' ' + d.enh, padL, y);
    return { acts: acts, contentW: 620, lastBase: y + 0.9 * F, padL: padL };
  });

  /* -------- scen: förkorta, decimalform, blandad form (ma1a-1.4 ex 1). */
  window.HANDSKRIFT.registrera('ma1a-brak3', function (cfg, F) {
    var T = V.mathTools(F), acts = T.acts, padL = T.padL, y, xx;
    var tanke = V.mkTanke(T);
    tanke(20, [
      [['12 och 16 går båda att']],
      [['dela med 4. Jag förkortar']],
      [['med 4.']]
    ], 0);
    y = 180;
    T.str('a)', padL, y);
    y += 3.0 * F;
    xx = T.fracH('12', '16', padL, y);
    xx = T.str('=', xx, y);
    xx = T.fracOp('12', '16', '/4', xx, y);
    T.stepEnd();
    xx = T.str('=', xx, y);
    T.fracH('3', '4', xx, y);
    T.stepEnd();
    y += 2.8 * F;
    xx = T.str('Svar: ', padL, y);
    xx = T.fracH('3', '4', xx, y);
    T.underline(xx, y + 0.95 * F);
    T.stepEnd();

    tanke(y + 1.2 * F, [
      [['Jag förlänger med 5 så']],
      [['att nämnaren blir 100.']]
    ]);
    y += 4.0 * F;
    T.str('b)', padL, y);
    y += 3.0 * F;
    xx = T.fracH('7', '20', padL, y);
    xx = T.str('=', xx, y);
    xx = T.fracOp('7', '20', '·5', xx, y);
    T.stepEnd();
    xx = T.str('=', xx, y);
    xx = T.fracH('35', '100', xx, y);
    T.str('=0,35', xx, y);
    T.stepEnd();
    y += 2.8 * F;
    k1svar(T, 'Svar: 0,35', padL, y);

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
    T.underline(xx, y + 0.95 * F);
    T.stepEnd();
    return { acts: acts, contentW: 620, lastBase: y + 1.9 * F, padL: padL };
  });

  /* -------- scen: addera och subtrahera bråk (ma1a-1.4 ex 3). Ingen variant. */
  window.HANDSKRIFT.registrera('ma1a-brakaddsub', function (cfg, F) {
    var T = V.mathTools(F), acts = T.acts, padL = T.padL, y, xx;
    var tanke = V.mkTanke(T);
    tanke(20, [
      [['2 går jämnt upp i 10.']],
      [['Jag förlänger en halv']],
      [['med 5.']]
    ], 0);
    y = 180;
    T.str('a)', padL, y);
    y += 3.0 * F;
    xx = T.fracH('1', '2', padL, y);
    xx = T.str('+', xx, y);
    xx = T.fracH('3', '10', xx, y);
    xx = T.str('=', xx, y);
    xx = T.fracOp('1', '2', '·5', xx, y);
    xx = T.str('+', xx, y);
    T.fracH('3', '10', xx, y);
    T.stepEnd();
    y += 3.0 * F;
    xx = T.str('=', padL, y);
    xx = T.fracH('5', '10', xx, y);
    xx = T.str('+', xx, y);
    xx = T.fracH('3', '10', xx, y);
    xx = T.str('=', xx, y);
    T.fracH('8', '10', xx, y);
    T.stepEnd();

    tanke(y + 1.04 * F, [
      [['8 och 10 går båda att']],
      [['dela med 2.']]
    ]);
    y += 4.2 * F;
    xx = T.fracH('8', '10', padL, y);
    xx = T.str('=', xx, y);
    xx = T.fracOp('8', '10', '/2', xx, y);
    xx = T.str('=', xx, y);
    T.fracH('4', '5', xx, y);
    T.stepEnd();
    y += 2.8 * F;
    xx = T.str('Svar: ', padL, y);
    xx = T.fracH('4', '5', xx, y);
    T.underline(xx, y + 0.95 * F);
    T.stepEnd();

    tanke(y + 1.2 * F, [
      [['4 och 3 går båda jämnt']],
      [['upp i 12.']]
    ]);
    y += 4.0 * F;
    T.str('b)', padL, y);
    y += 3.0 * F;
    xx = T.fracH('3', '4', padL, y);
    xx = T.str('-', xx, y);
    xx = T.fracH('2', '3', xx, y);
    xx = T.str('=', xx, y);
    xx = T.fracOp('3', '4', '·3', xx, y);
    xx = T.str('-', xx, y);
    T.fracOp('2', '3', '·4', xx, y);
    T.stepEnd();
    y += 3.0 * F;
    xx = T.str('=', padL, y);
    xx = T.fracH('9', '12', xx, y);
    xx = T.str('-', xx, y);
    xx = T.fracH('8', '12', xx, y);
    xx = T.str('=', xx, y);
    T.fracH('1', '12', xx, y);
    T.stepEnd();
    y += 2.8 * F;
    xx = T.str('Svar: ', padL, y);
    xx = T.fracH('1', '12', xx, y);
    T.underline(xx, y + 0.95 * F);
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
      [['nämnare. Jag gör om']],
      [['båda till ' + d.delar + '.']]
    ], 0);
    y = 190;
    xx = T.fracH(String(d.a1), String(d.b1), padL, y);
    xx = T.str('+', xx, y);
    xx = T.fracH(String(d.a2), String(d.b2), xx, y);
    xx = T.str('=', xx, y);
    xx = T.fracOp(String(d.a1), String(d.b1), '·' + d.k1, xx, y);
    xx = T.str('+', xx, y);
    T.fracOp(String(d.a2), String(d.b2), '·' + d.k2, xx, y);
    T.stepEnd();
    y += 3.0 * F;
    xx = T.str('=', padL, y);
    xx = T.fracH(String(d.t1), String(d.N), xx, y);
    xx = T.str('+', xx, y);
    xx = T.fracH(String(d.t2), String(d.N), xx, y);
    xx = T.str('=', xx, y);
    T.fracH(String(d.S), String(d.N), xx, y);
    T.stepEnd();

    tanke(y + 1.04 * F, [
      [['Det är mer än en hel timme.']],
      [['Jag skriver det i blandad']],
      [['form.']]
    ]);
    y += 4.2 * F;
    xx = T.fracH(String(d.S), String(d.N), padL, y);
    xx = T.str('=', xx, y);
    xx = T.fracH(String(d.N), String(d.N), xx, y);
    xx = T.str('+', xx, y);
    xx = T.fracH(String(d.rest), String(d.N), xx, y);
    xx = T.str('=1', xx, y);
    T.fracH(String(d.rest), String(d.N), xx, y);
    T.stepEnd();

    tanke(y + 1.2 * F, [
      [['En timme är 60 minuter.']]
    ]);
    y += 4.4 * F;
    k1rubrik(T, 'Resten i minuter', padL, y - 0.8 * F, F);
    xx = T.fracH('60 min', String(d.N), padL, y);
    if (d.rest > 1) xx = T.str('·' + d.rest, xx, y);
    T.str('=' + d.min + ' min', xx, y);
    T.stepEnd();

    tanke(y + 1.04 * F, [
      [['Kontroll: ' + d.m1 + ' min + ' + d.m2 + ' min']],
      [['= ' + (60 + d.min) + ' min. Det stämmer.']]
    ]);
    y += 3.6 * F;
    k1svar(T, 'Svar: 1 h ' + d.min + ' min', padL, y);
    return { acts: acts, contentW: 620, lastBase: y + 0.9 * F, padL: padL };
  });

  /* ===== slut etapp 5 ===== */
  /* ===== ma1a-1.5 till 1.7 (etapp 6) ===== */
  /* Tabellerna för ma1a-1.5 är genererade tillsammans med textlösningarna (samma tal). */

  var DELAUPP = {
    standard: { a: 1, b: 4, n: 5, Ts: '2', es: '0,4', xs: '0,4', ys: '1,6', u: 'liter', A: 'koncentrat', B: 'vatten' },
    barn: { a: 1, b: 5, n: 6, Ts: '12', es: '2', xs: '2', ys: '10', u: 'liter', A: 'koncentrat', B: 'vatten' },
    bygg: { a: 1, b: 4, n: 5, Ts: '30', es: '6', xs: '6', ys: '24', u: 'liter', A: 'cement', B: 'sand' },
    el: { a: 1, b: 5, n: 6, Ts: '60', es: '10', xs: '10', ys: '50', u: 'liter', A: 'cement', B: 'grus' },
    fordon: { a: 2, b: 3, n: 5, Ts: '8', es: '1,6', xs: '3,2', ys: '4,8', u: 'liter', A: 'glykol', B: 'vatten' },
    frisor: { a: 1, b: 2, n: 3, Ts: '90', es: '30', xs: '30', ys: '60', u: 'ml', A: 'färg', B: 'oxidant' },
    handel: { a: 3, b: 1, n: 4, Ts: '8', es: '2', xs: '6', ys: '2', u: 'kg', A: 'mörkrostat', B: 'ljusrostat' },
    hotell: { a: 1, b: 4, n: 5, Ts: '15', es: '3', xs: '3', ys: '12', u: 'liter', A: 'koncentrat', B: 'vatten' },
    industri: { a: 1, b: 19, n: 20, Ts: '200', es: '10', xs: '10', ys: '190', u: 'liter', A: 'koncentrat', B: 'vatten' },
    natur: { a: 2, b: 3, n: 5, Ts: '50', es: '10', xs: '20', ys: '30', u: 'kg', A: 'havre', B: 'korn' },
    restaurang: { a: 3, b: 1, n: 4, Ts: '2', es: '0,5', xs: '1,5', ys: '0,5', u: 'liter', A: 'olja', B: 'vinäger' },
    vvs: { a: 1, b: 3, n: 4, Ts: '400', es: '100', xs: '100', ys: '300', u: 'liter', A: 'koncentrat', B: 'vatten' },
    vard: { a: 1, b: 49, n: 50, Ts: '5', es: '0,1', xs: '0,1', ys: '4,9', u: 'liter', A: 'koncentrat', B: 'vatten' }
  };

  var ENDEL = {
    standard: { a: 2, b: 5, ms: '4', es: '2', xs: '10', u: 'dl', A: 'mjöl', B: 'mjölk' },
    barn: { a: 3, b: 2, ms: '9', es: '3', xs: '6', u: 'dl', A: 'yoghurt', B: 'bär' },
    bygg: { a: 2, b: 3, ms: '40', es: '20', xs: '60', u: 'liter', A: 'sand', B: 'sten' },
    el: { a: 5, b: 2, ms: '150', es: '30', xs: '60', u: 'ml', A: 'bas', B: 'härdare' },
    fordon: { a: 2, b: 3, ms: '4', es: '2', xs: '6', u: 'liter', A: 'koncentrat', B: 'vatten' },
    frisor: { a: 2, b: 3, ms: '40', es: '20', xs: '60', u: 'ml', A: 'färg', B: 'oxidant' },
    handel: { a: 2, b: 3, ms: '0,8', es: '0,4', xs: '1,2', u: 'liter', A: 'kaffe', B: 'mjölk' },
    hotell: { a: 5, b: 2, ms: '15', es: '3', xs: '6', u: 'dl', A: 'havregryn', B: 'nötter' },
    industri: { a: 3, b: 2, ms: '12', es: '4', xs: '8', u: 'kg', A: 'koppar', B: 'zink' },
    natur: { a: 5, b: 2, ms: '20', es: '4', xs: '8', u: 'liter', A: 'torv', B: 'sand' },
    restaurang: { a: 5, b: 3, ms: '1 500', es: '300', xs: '900', u: 'g', A: 'mjöl', B: 'vatten' },
    vvs: { a: 2, b: 3, ms: '6', es: '3', xs: '9', u: 'liter', A: 'glykol', B: 'vatten' },
    vard: { a: 3, b: 2, ms: '6', es: '2', xs: '4', u: 'dl', A: 'mjölk', B: 'grädde' }
  };

  /* Tabellen för ma1a-1.7 är genererad tillsammans med textlösningarna (samma tal). */

  var PREFIX = {
    standard: { stor: 'A', liten: 'mA', sn: 'ampere', ln: 'milliampere', a: '1,5', ax: '1 500', b: '250', bx: '0,25' },
    barn: { stor: 'kg', liten: 'g', sn: 'kilogram', ln: 'gram', a: '2,5', ax: '2 500', b: '650', bx: '0,65' },
    bygg: { stor: 'm', liten: 'mm', sn: 'meter', ln: 'millimeter', a: '2,4', ax: '2 400', b: '450', bx: '0,45' },
    el: { stor: 'kW', liten: 'W', sn: 'kilowatt', ln: 'watt', a: '1,2', ax: '1 200', b: '850', bx: '0,85' },
    fordon: { stor: 'kW', liten: 'W', sn: 'kilowatt', ln: 'watt', a: '1,4', ax: '1 400', b: '550', bx: '0,55' },
    frisor: { stor: 'l', liten: 'ml', sn: 'liter', ln: 'milliliter', a: '2,5', ax: '2 500', b: '750', bx: '0,75' },
    handel: { stor: 'kg', liten: 'g', sn: 'kilogram', ln: 'gram', a: '1,2', ax: '1 200', b: '450', bx: '0,45' },
    hotell: { stor: 'MWh', liten: 'kWh', sn: 'megawattimmar', ln: 'kilowattimmar', a: '7,5', ax: '7 500', b: '450', bx: '0,45' },
    industri: { stor: 'mm', liten: 'µm', sn: 'millimeter', ln: 'mikrometer', a: '1,5', ax: '1 500', b: '120', bx: '0,12' },
    natur: { stor: 'kg', liten: 'g', sn: 'kilogram', ln: 'gram', a: '1,5', ax: '1 500', b: '150', bx: '0,15' },
    restaurang: { stor: 'kg', liten: 'g', sn: 'kilogram', ln: 'gram', a: '4,5', ax: '4 500', b: '850', bx: '0,85' },
    vvs: { stor: 'kW', liten: 'W', sn: 'kilowatt', ln: 'watt', a: '6,5', ax: '6 500', b: '750', bx: '0,75' },
    vard: { stor: 'g', liten: 'mg', sn: 'gram', ln: 'milligram', a: '1,6', ax: '1 600', b: '250', bx: '0,25' }
  };


  function cap(s) { return s.charAt(0).toUpperCase() + s.slice(1); }

  /* -------- scen: förkorta och läsa ett förhållande (ma1a-1.5 ex 1). Ingen variant. */
  window.HANDSKRIFT.registrera('ma1a-forhallande', function (cfg, F) {
    var T = V.mathTools(F), acts = T.acts, padL = T.padL, y, xx;
    var tanke = V.mkTanke(T);
    tanke(20, [
      [['12 och 8 går båda att']],
      [['dela med 4. Jag delar']],
      [['båda talen med 4.']]
    ], 0);
    y = 180;
    T.str('a)', padL, y);
    y += 3.0 * F;
    xx = T.str('12:8=', padL, y);
    xx = T.fracH('12', '4', xx, y);
    xx = T.str(':', xx + 0.25 * F, y) + 0.25 * F;
    xx = T.fracH('8', '4', xx, y);
    T.str('=3:2', xx, y);
    T.stepEnd();
    y += 2.8 * F;
    k1svar(T, 'Svar: 3:2', padL, y);

    tanke(y, [
      [['1 del koncentrat och 7 delar']],
      [['vatten. Hur många delar är']],
      [['det sammanlagt?']]
    ]);
    y += 3.6 * F;
    T.str('b)', padL, y);
    y += 3.2 * F;
    k1rubrik(T, 'Antal delar', padL, y, F);
    T.str('1+7=8', padL, y);
    T.stepEnd();

    tanke(y, [
      [['Koncentratet är 1 av de']],
      [['8 delarna.']]
    ]);
    y += 3.2 * F;
    xx = T.str('Svar: ', padL, y);
    xx = T.fracH('1', '8', xx, y);
    T.underline(xx, y + 0.95 * F);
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
    tanke(20, [
      [[cap(d.A) + ' är ' + d.a + ' delar. En del']],
      [['är ' + d.ms + ' ' + d.u + ' delat med ' + d.a + '.']]
    ], 0);
    y = 190;
    k1rubrik(T, 'En del', padL, y - 0.8 * F, F);
    xx = T.fracH(d.ms + ' ' + d.u, String(d.a), padL, y);
    T.str('=' + d.es + ' ' + d.u, xx, y);
    T.stepEnd();

    tanke(y, [
      [[cap(d.B) + ' är ' + d.b + ' delar.']]
    ], 1.05);
    y += 3.8 * F;
    k1rubrik(T, cap(d.B) + ', ' + d.b + ' delar', padL, y, F);
    T.str(d.b + '·' + d.es + ' ' + d.u + '=' + d.xs + ' ' + d.u, padL, y);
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
      [['Två negativa tal ger ett']],
      [['positivt tal. Gånger −2 igen']],
      [['blir svaret negativt.']]
    ]);
    y += 3.6 * F;
    T.str('b)', padL, y);
    y += 2.4 * F;
    T.str('(−2)^3=(−2)·(−2)·(−2)', padL, y);
    T.stepEnd();
    y += 2.4 * F;
    T.str('=4·(−2)=−8', padL, y);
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
      [['Talet är mindre än 1:']],
      [['negativ exponent. Tre']],
      [['decimaler ger −3.']]
    ]);
    y += 3.6 * F;
    T.str('b)', padL, y);
    y += 2.4 * F;
    T.str('0,001=10^−^3', padL, y);
    T.stepEnd();
    y += 2.4 * F;
    k1svar(T, 'Svar: 10^−^3', padL, y);

    tanke(y, [
      [['Exponenten är 3: decimal-']],
      [['tecknet tre steg åt höger.']]
    ]);
    y += 3.6 * F;
    T.str('c)', padL, y);
    y += 2.4 * F;
    T.str('7,5·10^3=7 500', padL, y);
    T.stepEnd();
    y += 2.4 * F;
    k1svar(T, 'Svar: 7 500', padL, y);

    tanke(y, [
      [['Exponenten är −2: decimal-']],
      [['tecknet två steg åt vänster.']]
    ]);
    y += 3.6 * F;
    T.str('d)', padL, y);
    y += 2.4 * F;
    T.str('7,5·10^−^2=0,075', padL, y);
    T.stepEnd();
    y += 2.4 * F;
    k1svar(T, 'Svar: 0,075', padL, y);
    return { acts: acts, contentW: 620, lastBase: y + 0.9 * F, padL: padL };
  });

  /* -------- scen: volymen av en kubformad tank (ma1a-1.6 ex 3). Ingen variant. */
  window.HANDSKRIFT.registrera('ma1a-tank', function (cfg, F) {
    var T = V.mathTools(F), acts = T.acts, padL = T.padL, y;
    var tanke = V.mkTanke(T);
    tanke(20, [
      [['Volymen är kanten upphöjd']],
      [['till tre. På räknaren slår']],
      [['jag in 1,5 ^ 3.']]
    ], 0);
    y = 180;
    T.str('a)', padL, y);
    y += 2.4 * F;
    T.str('1,5·1,5·1,5=1,5^3=3,375', padL, y);
    T.stepEnd();
    y += 2.4 * F;
    k1svar(T, 'Svar: 3,375 m^3', padL, y);

    tanke(y, [
      [['Varje kubikmeter är 1 000']],
      [['liter: decimaltecknet tre']],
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
    var Ln = d.ln.charAt(0).toUpperCase() + d.ln.slice(1), Sn = d.sn.charAt(0).toUpperCase() + d.sn.slice(1);
    tanke(20, [
      [[Ln + ' är en']],
      [['mindre enhet. Då blir']],
      [['talet större: gånger 1 000.']]
    ], 0);
    y = 180;
    T.str('a)', padL, y);
    y += 2.4 * F;
    T.str('1 ' + d.stor + '=1 000 ' + d.liten, padL, y);
    T.stepEnd();
    y += 2.4 * F;
    T.str(d.a + ' ' + d.stor + '=' + d.a + '·1 000 ' + d.liten, padL, y);
    T.stepEnd();
    y += 2.4 * F;
    T.str('=' + d.ax + ' ' + d.liten, padL, y);
    T.stepEnd();
    y += 2.4 * F;
    k1svar(T, 'Svar: ' + d.ax + ' ' + d.liten, padL, y);

    tanke(y, [
      [[Sn + ' är en']],
      [['större enhet. Då blir']],
      [['talet mindre: delat med 1 000.']]
    ]);
    y += 3.6 * F;
    T.str('b)', padL, y);
    y += 2.8 * F;
    xx = T.str(d.b + ' ' + d.liten + '=', padL, y);
    xx = T.fracH(d.b, '1 000', xx, y);
    T.str(' ' + d.stor + '=' + d.bx + ' ' + d.stor, xx, y);
    T.stepEnd();
    y += 2.8 * F;
    k1svar(T, 'Svar: ' + d.bx + ' ' + d.stor, padL, y);
    return { acts: acts, contentW: 620, lastBase: y + 0.9 * F, padL: padL };
  });

  /* -------- scen: grundpotensform (ma1a-1.7 ex 2). Ingen variant. */
  window.HANDSKRIFT.registrera('ma1a-grundpotens', function (cfg, F) {
    var T = V.mathTools(F), acts = T.acts, padL = T.padL, y;
    var tanke = V.mkTanke(T);
    tanke(20, [
      [['Flytta decimaltecknet sju']],
      [['steg åt vänster. Då står']],
      [['det 4,5 först.']]
    ], 0);
    y = 180;
    T.str('a)', padL, y);
    y += 2.4 * F;
    T.str('45 000 000=4,5·10^7', padL, y);
    T.stepEnd();
    y += 2.4 * F;
    k1svar(T, 'Svar: 4,5·10^7', padL, y);

    tanke(y, [
      [['Fyra steg åt höger. Talet är']],
      [['mindre än 1, så exponenten']],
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
      [['Exponenten är 5: decimal-']],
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
      [['Exponenten är 7: decimal-']],
      [['tecknet sju steg åt höger.']]
    ], 0);
    y = 180;
    T.str('a)', padL, y);
    y += 2.4 * F;
    T.str('1,06·10^7=10 600 000', padL, y);
    T.stepEnd();
    y += 2.4 * F;
    k1svar(T, 'Svar: 10 600 000 invånare', padL, y);

    tanke(y, [
      [['Elen delat med antalet']],
      [['invånare. Jag slår in']],
      [['1,3 EE 11 / 1,06 EE 7.']]
    ]);
    y += 3.6 * F;
    T.str('b)', padL, y);
    y += 3.0 * F;
    xx = T.fracH('1,3·10^1^1', '1,06·10^7', padL, y);
    T.str('≈12 264', xx, y);
    T.stepEnd();

    tanke(y, [
      [['Talen är ungefärliga, så']],
      [['jag avrundar till tusental.']]
    ], 1.05);
    y += 3.4 * F;
    xx = T.str('Svar: Ungefär 12 000 kWh', padL, y);
    T.underline(xx, y);
    y += 2.0 * F;
    k1svar(T, 'per invånare', padL, y);
    return { acts: acts, contentW: 620, lastBase: y + 0.9 * F, padL: padL };
  });

  /* ===== slut etapp 6 ===== */
  /* ===== ma1a-2.1 till 2.3 (etapp 7a) ===== */
  /* Tabellerna för ma1a-2.1 är genererade tillsammans med textlösningarna (samma tal). */

  var TIDRAPPORT = {
    standard: { ks: '07.00', ke: '15.48', mitt: '15.00', rast: 30, bh: 8, bm: 48, nm: 18, tio: 3, mdecs: '0,3', decs: '8,3' },
    barn: { ks: '06.30', ke: '15.06', mitt: '14.30', rast: 30, bh: 8, bm: 36, nm: 6, tio: 1, mdecs: '0,1', decs: '8,1' },
    bygg: { ks: '07.00', ke: '15.54', mitt: '15.00', rast: 30, bh: 8, bm: 54, nm: 24, tio: 4, mdecs: '0,4', decs: '8,4' },
    el: { ks: '07.30', ke: '16.12', mitt: '15.30', rast: 30, bh: 8, bm: 42, nm: 12, tio: 2, mdecs: '0,2', decs: '8,2' },
    fordon: { ks: '06.00', ke: '14.57', mitt: '14.00', rast: 45, bh: 8, bm: 57, nm: 12, tio: 2, mdecs: '0,2', decs: '8,2' },
    frisor: { ks: '09.30', ke: '18.18', mitt: '17.30', rast: 30, bh: 8, bm: 48, nm: 18, tio: 3, mdecs: '0,3', decs: '8,3' },
    handel: { ks: '12.00', ke: '20.36', mitt: '20.00', rast: 30, bh: 8, bm: 36, nm: 6, tio: 1, mdecs: '0,1', decs: '8,1' },
    hotell: { ks: '06.30', ke: '15.24', mitt: '14.30', rast: 30, bh: 8, bm: 54, nm: 24, tio: 4, mdecs: '0,4', decs: '8,4' },
    industri: { ks: '06.00', ke: '14.54', mitt: '14.00', rast: 30, bh: 8, bm: 54, nm: 24, tio: 4, mdecs: '0,4', decs: '8,4' },
    natur: { ks: '05.30', ke: '14.18', mitt: '13.30', rast: 30, bh: 8, bm: 48, nm: 18, tio: 3, mdecs: '0,3', decs: '8,3' },
    restaurang: { ks: '10.00', ke: '18.51', mitt: '18.00', rast: 45, bh: 8, bm: 51, nm: 6, tio: 1, mdecs: '0,1', decs: '8,1' },
    vvs: { ks: '07.00', ke: '15.42', mitt: '15.00', rast: 30, bh: 8, bm: 42, nm: 12, tio: 2, mdecs: '0,2', decs: '8,2' },
    vard: { ks: '13.30', ke: '22.06', mitt: '21.30', rast: 30, bh: 8, bm: 36, nm: 6, tio: 1, mdecs: '0,1', decs: '8,1' }
  };

  var SUMMAMATT = {
    standard: { b: [['1 450', 'g', '1 000', '1,45'], ['2 250', 'g', '1 000', '2,25']], o: ['1,8', '1,45', '2,25'], u: 'kg', Ss: '5,5' },
    barn: { b: [['650', 'm', '1 000', '0,65'], ['1 350', 'm', '1 000', '1,35']], o: ['1,2', '0,65', '1,35'], u: 'km', Ss: '3,2' },
    bygg: { b: [['85', 'cm', '100', '0,85'], ['650', 'mm', '1 000', '0,65']], o: ['2,4', '0,85', '0,65'], u: 'm', Ss: '3,9' },
    el: { b: [['145', 'cm', '100', '1,45'], ['750', 'mm', '1 000', '0,75']], o: ['3,2', '1,45', '0,75'], u: 'm', Ss: '5,4' },
    fordon: { b: [['350', 'kg', '1 000', '0,35'], ['850', 'kg', '1 000', '0,85']], o: ['1,2', '0,35', '0,85'], u: 'ton', Ss: '2,4' },
    frisor: { b: [['1 850', 'g', '1 000', '1,85'], ['750', 'g', '1 000', '0,75']], o: ['2,4', '1,85', '0,75'], u: 'kg', Ss: '5' },
    handel: { b: [['850', 'g', '1 000', '0,85'], ['2 050', 'g', '1 000', '2,05']], o: ['1,6', '0,85', '2,05'], u: 'kg', Ss: '4,5' },
    hotell: { b: [['1 450', 'm', '1 000', '1,45'], ['850', 'm', '1 000', '0,85']], o: ['2,8', '1,45', '0,85'], u: 'km', Ss: '5,1' },
    industri: { b: [['480', 'mm', '1 000', '0,48'], ['72', 'cm', '100', '0,72']], o: ['1,4', '0,48', '0,72'], u: 'm', Ss: '2,6' },
    natur: { b: [['650', 'g', '1 000', '0,65'], ['150', 'g', '1 000', '0,15']], o: ['1,8', '0,65', '0,15'], u: 'kg', Ss: '2,6' },
    restaurang: { b: [['650', 'g', '1 000', '0,65'], ['450', 'g', '1 000', '0,45']], o: ['1,5', '0,65', '0,45'], u: 'kg', Ss: '2,6' },
    vvs: { b: [['145', 'cm', '100', '1,45'], ['850', 'mm', '1 000', '0,85']], o: ['3,2', '1,45', '0,85'], u: 'm', Ss: '5,5' },
    vard: { b: [['250', 'm', '1 000', '0,25'], ['350', 'm', '1 000', '0,35']], o: ['0,4', '0,25', '0,35'], u: 'km', Ss: '1' }
  };

  /* Tabellen för ma1a-2.2 är genererad tillsammans med textlösningarna (samma tal). */

  var RATBLOCK = {
    standard: { cm: ['80', '35', '40'], dm: ['8', '3,5', '4'], Vs: '112' },
    barn: { cm: ['150', '120', '25'], dm: ['15', '12', '2,5'], Vs: '450' },
    bygg: { cm: ['40', '40', '75'], dm: ['4', '4', '7,5'], Vs: '120' },
    el: { cm: ['500', '30', '15'], dm: ['50', '3', '1,5'], Vs: '225' },
    fordon: { cm: ['120', '60', '55'], dm: ['12', '6', '5,5'], Vs: '396' },
    frisor: { cm: ['50', '35', '20'], dm: ['5', '3,5', '2'], Vs: '35' },
    handel: { cm: ['150', '60', '75'], dm: ['15', '6', '7,5'], Vs: '675' },
    hotell: { cm: ['60', '35', '40'], dm: ['6', '3,5', '4'], Vs: '84' },
    industri: { cm: ['80', '50', '45'], dm: ['8', '5', '4,5'], Vs: '180' },
    natur: { cm: ['120', '40', '35'], dm: ['12', '4', '3,5'], Vs: '168' },
    restaurang: { cm: ['60', '40', '15'], dm: ['6', '4', '1,5'], Vs: '36' },
    vvs: { cm: ['150', '60', '35'], dm: ['15', '6', '3,5'], Vs: '315' },
    vard: { cm: ['40', '45', '60'], dm: ['4', '4,5', '6'], Vs: '108' }
  };

  /* Tabellerna för ma1a-2.3 är genererade tillsammans med textlösningarna (samma tal). */

  var JAMFOR = {
    standard: { na: '750 g', nb: '1,5 kg', ta: '750', del: '1 000', pa: '39,90', pb: '89,90', ma: '0,75', mb: '1,5', bu: 'kg', ja: '53,20', jb: '59,93', eqa: '=', eqb: '≈', svar: 'a' },
    barn: { na: '95 cl', nb: '1,5 liter', ta: '95', del: '100', pa: '21,50', pb: '29,90', ma: '0,95', mb: '1,5', bu: 'liter', ja: '22,63', jb: '19,93', eqa: '≈', eqb: '≈', svar: 'b' },
    bygg: { na: '750 ml', nb: '5 liter', ta: '750', del: '1 000', pa: '99', pb: '495', ma: '0,75', mb: '5', bu: 'liter', ja: '132,00', jb: '99,00', eqa: '=', eqb: '=', svar: 'b' },
    el: { na: '500 ml', nb: '5 liter', ta: '500', del: '1 000', pa: '79', pb: '545', ma: '0,5', mb: '5', bu: 'liter', ja: '158,00', jb: '109,00', eqa: '=', eqb: '=', svar: 'b' },
    fordon: { na: '500 ml', nb: '5 liter', ta: '500', del: '1 000', pa: '59', pb: '395', ma: '0,5', mb: '5', bu: 'liter', ja: '118,00', jb: '79,00', eqa: '=', eqb: '=', svar: 'b' },
    frisor: { na: '250 ml', nb: '1,5 liter', ta: '250', del: '1 000', pa: '89', pb: '399', ma: '0,25', mb: '1,5', bu: 'liter', ja: '356,00', jb: '266,00', eqa: '=', eqb: '=', svar: 'b' },
    handel: { na: '450 g', nb: '1,1 kg', ta: '450', del: '1 000', pa: '44,90', pb: '119', ma: '0,45', mb: '1,1', bu: 'kg', ja: '99,78', jb: '108,18', eqa: '≈', eqb: '≈', svar: 'a' },
    hotell: { na: '500 ml', nb: '5 liter', ta: '500', del: '1 000', pa: '49', pb: '395', ma: '0,5', mb: '5', bu: 'liter', ja: '98,00', jb: '79,00', eqa: '=', eqb: '=', svar: 'b' },
    industri: { na: '500 ml', nb: '5 liter', ta: '500', del: '1 000', pa: '129', pb: '749', ma: '0,5', mb: '5', bu: 'liter', ja: '258,00', jb: '149,80', eqa: '=', eqb: '=', svar: 'b' },
    natur: { na: '800 g', nb: '12 kg', ta: '800', del: '1 000', pa: '89', pb: '749', ma: '0,8', mb: '12', bu: 'kg', ja: '111,25', jb: '62,42', eqa: '=', eqb: '≈', svar: 'b' },
    restaurang: { na: '750 ml', nb: '10 liter', ta: '750', del: '1 000', pa: '32,90', pb: '329', ma: '0,75', mb: '10', bu: 'liter', ja: '43,87', jb: '32,90', eqa: '≈', eqb: '=', svar: 'b' },
    vvs: { na: '750 ml', nb: '5 liter', ta: '750', del: '1 000', pa: '89', pb: '399', ma: '0,75', mb: '5', bu: 'liter', ja: '118,67', jb: '79,80', eqa: '≈', eqb: '=', svar: 'b' },
    vard: { na: '600 ml', nb: '5 liter', ta: '600', del: '1 000', pa: '79', pb: '449', ma: '0,6', mb: '5', bu: 'liter', ja: '131,67', jb: '89,80', eqa: '≈', eqb: '=', svar: 'b' }
  };

  var RESTID = {
    standard: { s: 135, v: 90, s1: '13,5', v1: '9', ts: '1,5', ds: '0,5', mins: '30' },
    barn: { s: 84, v: 70, s1: '8,4', v1: '7', ts: '1,2', ds: '0,2', mins: '12' },
    bygg: { s: 126, v: 70, s1: '12,6', v1: '7', ts: '1,8', ds: '0,8', mins: '48' },
    el: { s: 91, v: 70, s1: '9,1', v1: '7', ts: '1,3', ds: '0,3', mins: '18' },
    fordon: { s: 112, v: 80, s1: '11,2', v1: '8', ts: '1,4', ds: '0,4', mins: '24' },
    frisor: { s: 144, v: 90, s1: '14,4', v1: '9', ts: '1,6', ds: '0,6', mins: '36' },
    handel: { s: 102, v: 60, s1: '10,2', v1: '6', ts: '1,7', ds: '0,7', mins: '42' },
    hotell: { s: 96, v: 80, s1: '9,6', v1: '8', ts: '1,2', ds: '0,2', mins: '12' },
    industri: { s: 119, v: 70, s1: '11,9', v1: '7', ts: '1,7', ds: '0,7', mins: '42' },
    natur: { s: 128, v: 80, s1: '12,8', v1: '8', ts: '1,6', ds: '0,6', mins: '36' },
    restaurang: { s: 78, v: 60, s1: '7,8', v1: '6', ts: '1,3', ds: '0,3', mins: '18' },
    vvs: { s: 108, v: 60, s1: '10,8', v1: '6', ts: '1,8', ds: '0,8', mins: '48' },
    vard: { s: 126, v: 90, s1: '12,6', v1: '9', ts: '1,4', ds: '0,4', mins: '24' }
  };


  /* -------- scen: byta enhet för längd och massa (ma1a-2.1 ex 1). Ingen variant. */
  window.HANDSKRIFT.registrera('ma1a-bytenhet', function (cfg, F) {
    var T = V.mathTools(F), acts = T.acts, padL = T.padL, y, xx;
    var tanke = V.mkTanke(T);
    tanke(20, [
      [['En meter är 100 cm.']],
      [['Enheten blir mindre, så']],
      [['mätetalet ska bli större.']]
    ], 0);
    y = 180;
    T.str('a)', padL, y);
    y += 2.4 * F;
    xx = T.str('3,4 m=3,4·100 cm', padL, y);
    T.stepEnd();
    T.str('=340 cm', xx, y);
    T.stepEnd();
    y += 2.4 * F;
    k1svar(T, 'Svar: 340 cm', padL, y);

    tanke(y, [
      [['Ett kilogram är 1 000 gram.']],
      [['Enheten blir större, så']],
      [['mätetalet ska bli mindre.']]
    ]);
    y += 3.6 * F;
    T.str('b)', padL, y);
    y += 3.0 * F;
    xx = T.str('450 g=', padL, y);
    xx = T.fracH('450', '1 000', xx, y);
    xx = T.str(' kg', xx, y);
    T.stepEnd();
    T.str('=0,45 kg', xx, y);
    T.stepEnd();
    y += 3.0 * F;
    k1svar(T, 'Svar: 0,45 kg', padL, y);
    return { acts: acts, contentW: 620, lastBase: y + 0.9 * F, padL: padL };
  });

  /* -------- scen: timmar, minuter och sekunder (ma1a-2.1 ex 3). Ingen variant. */
  window.HANDSKRIFT.registrera('ma1a-tidbyte', function (cfg, F) {
    var T = V.mathTools(F), acts = T.acts, padL = T.padL, y, xx;
    var tanke = V.mkTanke(T);
    tanke(20, [
      [['2 hela timmar och 0,25 timme.']],
      [['0,25 timme görs om till']],
      [['minuter: gånger 60.']]
    ], 0);
    y = 180;
    T.str('a)', padL, y);
    y += 2.4 * F;
    xx = T.str('0,25 h=0,25·60 min', padL, y);
    T.stepEnd();
    T.str('=15 min', xx, y);
    T.stepEnd();
    y += 2.4 * F;
    k1svar(T, 'Svar: 2 h 15 min', padL, y);

    tanke(y, [
      [['En minut är 60 sekunder.']],
      [['De 10 sekunderna läggs']],
      [['till efteråt.']]
    ]);
    y += 3.6 * F;
    T.str('b)', padL, y);
    y += 2.4 * F;
    T.str('4·60 s+10 s', padL, y);
    T.stepEnd();
    y += 2.2 * F;
    xx = T.str('=240 s+10 s', padL, y);
    T.str('=250 s', xx, y);
    T.stepEnd();
    y += 2.4 * F;
    k1svar(T, 'Svar: 250 s', padL, y);
    return { acts: acts, contentW: 620, lastBase: y + 0.9 * F, padL: padL };
  });

  /* -------- scen: arbetstiden i decimalform (ma1a-2.1 ex 4). */
  window.HANDSKRIFT.registrera('ma1a-tidrapport', function (cfg, F) {
    var d = variant(TIDRAPPORT, cfg);
    var T = V.mathTools(F), acts = T.acts, padL = T.padL, y, xx;
    var tanke = V.mkTanke(T);
    var brutto = d.bh + ' h ' + d.bm + ' min';
    tanke(20, [
      [['Från ' + d.ks + ' till ' + d.mitt + ' är']],
      [['det ' + d.bh + ' timmar, och sedan']],
      [[d.bm + ' minuter till ' + d.ke + '.']]
    ], 0);
    y = 190;
    k1rubrik(T, 'Från ' + d.ks + ' till ' + d.ke, padL, y, F);
    T.str(brutto, padL, y);
    T.stepEnd();

    y += 3.4 * F;
    k1rubrik(T, 'Rasten räknas bort', padL, y, F);
    T.str(brutto + ' − ' + d.rast + ' min=' + d.bh + ' h ' + d.nm + ' min', padL, y);
    T.stepEnd();

    tanke(y, [
      [['En timme är 60 minuter, så']],
      [['minuterna delas med 60.']],
      [['Bråket förkortas med 6.']]
    ]);
    y += 4.2 * F;
    k1rubrik(T, 'Minuterna i timmar', padL, y - 0.8 * F, F);
    xx = T.str(d.nm + ' min=', padL, y);
    xx = T.fracH(String(d.nm), '60', xx, y);
    xx = T.str(' h', xx, y);
    T.stepEnd();
    xx = T.str('=', xx, y);
    xx = T.fracH(String(d.tio), '10', xx, y);
    T.str(' h=' + d.mdecs + ' h', xx, y);
    T.stepEnd();

    y += 4.0 * F;
    k1rubrik(T, 'Arbetstiden', padL, y, F);
    T.str(d.bh + ' h+' + d.mdecs + ' h=' + d.decs + ' h', padL, y);
    T.stepEnd();
    y += 2.6 * F;
    k1svar(T, 'Svar: ' + d.decs + ' timmar', padL, y);
    return { acts: acts, contentW: 620, lastBase: y + 0.9 * F, padL: padL };
  });

  /* -------- scen: addera mått i olika enheter (ma1a-2.1 ex 2). */
  window.HANDSKRIFT.registrera('ma1a-summamatt', function (cfg, F) {
    var d = variant(SUMMAMATT, cfg);
    var T = V.mathTools(F), acts = T.acts, padL = T.padL, y, xx;
    var tanke = V.mkTanke(T);
    tanke(20, [
      [['Måtten kan adderas först när']],
      [['de står i samma enhet. Jag']],
      [['skriver alla i ' + d.u + '.']]
    ], 0);
    y = 195;
    d.b.forEach(function (r, i) {
      if (i) y += 3.2 * F;
      xx = T.str(r[0] + ' ' + r[1] + '=', padL, y);
      xx = T.fracH(r[0], r[2], xx, y);
      T.str(' ' + d.u + '=' + r[3] + ' ' + d.u, xx, y);
      T.stepEnd();
    });
    y += 4.0 * F;
    k1rubrik(T, 'Sammanlagt, i ' + d.u, padL, y, F);
    T.str(d.o.join('+') + '=' + d.Ss, padL, y);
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
      [['är steget 100. Mindre']],
      [['enhet: jag multiplicerar.']]
    ], 0);
    y = 180;
    T.str('a)', padL, y);
    y += 2.4 * F;
    xx = T.str('3 m^2=3·100 dm^2', padL, y);
    T.stepEnd();
    T.str('=300 dm^2', xx, y);
    T.stepEnd();
    y += 2.4 * F;
    k1svar(T, 'Svar: 300 dm^2', padL, y);

    tanke(y, [
      [['Nu blir enheten större,']],
      [['så jag dividerar med 100.']]
    ]);
    y += 3.6 * F;
    T.str('b)', padL, y);
    y += 3.0 * F;
    xx = T.str('4 500 cm^2=', padL, y);
    xx = T.fracH('4 500', '100', xx, y);
    xx = T.str(' dm^2', xx, y);
    T.stepEnd();
    T.str('=45 dm^2', xx, y);
    T.stepEnd();
    y += 3.0 * F;
    k1svar(T, 'Svar: 45 dm^2', padL, y);

    tanke(y, [
      [['En kubikmeter är 1 000 liter.']]
    ], 1.05);
    y += 3.6 * F;
    T.str('c)', padL, y);
    y += 2.4 * F;
    T.str('2,5 m^3=2,5·1 000 liter', padL, y);
    T.stepEnd();
    y += 2.2 * F;
    T.str('=2 500 liter', padL, y);
    T.stepEnd();
    y += 2.4 * F;
    k1svar(T, 'Svar: 2 500 liter', padL, y);

    tanke(y, [
      [['En deciliter är 100 ml. Enheten']],
      [['blir större, så jag dividerar.']]
    ]);
    y += 3.6 * F;
    T.str('d)', padL, y);
    y += 3.0 * F;
    xx = T.str('350 ml=', padL, y);
    xx = T.fracH('350', '100', xx, y);
    xx = T.str(' dl', xx, y);
    T.stepEnd();
    T.str('=3,5 dl', xx, y);
    T.stepEnd();
    y += 3.0 * F;
    k1svar(T, 'Svar: 3,5 dl', padL, y);
    return { acts: acts, contentW: 620, lastBase: y + 0.9 * F, padL: padL };
  });

  /* -------- scen: volymen av ett rätblock i liter (ma1a-2.2 ex 2). */
  window.HANDSKRIFT.registrera('ma1a-ratblock', function (cfg, F) {
    var d = variant(RATBLOCK, cfg);
    var T = V.mathTools(F), acts = T.acts, padL = T.padL, y;
    var tanke = V.mkTanke(T);
    tanke(20, [
      [['En kubikdecimeter är en liter.']],
      [['Därför skriver jag måtten i dm.']]
    ], 0);
    y = 180;
    k1rubrik(T, 'Måtten i decimeter', padL, y, F);
    d.cm.forEach(function (c, i) {
      if (i) y += 2.0 * F;
      T.str(c + ' cm=' + d.dm[i] + ' dm', padL, y);
      T.stepEnd();
    });
    y += 3.4 * F;
    k1rubrik(T, 'Volymen: längd gånger bredd gånger höjd', padL, y, F);
    T.str(d.dm.join('·') + ' dm^3=' + d.Vs + ' dm^3', padL, y);
    T.stepEnd();
    y += 3.4 * F;
    k1rubrik(T, 'En kubikdecimeter är en liter', padL, y, F);
    T.str(d.Vs + ' dm^3=' + d.Vs + ' liter', padL, y);
    T.stepEnd();
    y += 2.6 * F;
    k1svar(T, 'Svar: ' + d.Vs + ' liter', padL, y);
    return { acts: acts, contentW: 620, lastBase: y + 0.9 * F, padL: padL };
  });

  /* -------- scen: rätblock med mått i olika enheter (ma1a-2.2 ex 3). Ingen variant. */
  window.HANDSKRIFT.registrera('ma1a-blandadematt', function (cfg, F) {
    var T = V.mathTools(F), acts = T.acts, padL = T.padL, y, xx;
    var tanke = V.mkTanke(T);
    tanke(20, [
      [['Svaret ska vara i kubikmeter,']],
      [['så alla mått ska stå i meter.']]
    ], 0);
    y = 190;
    k1rubrik(T, 'Tjockleken i meter', padL, y - 0.8 * F, F);
    xx = T.str('10 cm=', padL, y);
    xx = T.fracH('10', '100', xx, y);
    xx = T.str(' m', xx, y);
    T.stepEnd();
    T.str('=0,1 m', xx, y);
    T.stepEnd();
    y += 4.0 * F;
    k1rubrik(T, 'Volymen: längd gånger bredd gånger höjd', padL, y, F);
    T.str('6·1,5·0,1 m^3', padL, y);
    T.stepEnd();
    y += 2.2 * F;
    xx = T.str('=9·0,1 m^3', padL, y);
    T.stepEnd();
    T.str('=0,9 m^3', xx, y);
    T.stepEnd();
    y += 2.6 * F;
    k1svar(T, 'Svar: 0,9 m^3', padL, y);
    return { acts: acts, contentW: 620, lastBase: y + 0.9 * F, padL: padL };
  });

  /* -------- scen: ett fält i hektar (ma1a-2.2 ex 4). Ingen variant. */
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
      [['En hektar är 10 000 kvadratmeter.']],
      [['Enheten blir större, så jag']],
      [['dividerar med 10 000.']]
    ]);
    y += 4.2 * F;
    k1rubrik(T, 'I hektar', padL, y - 0.8 * F, F);
    xx = T.str('45 000 m^2=', padL, y);
    xx = T.fracH('45 000', '10 000', xx, y);
    T.str(' ha=4,5 ha', xx, y);
    T.stepEnd();
    y += 3.0 * F;
    k1svar(T, 'Svar: 4,5 ha', padL, y);
    return { acts: acts, contentW: 620, lastBase: y + 0.9 * F, padL: padL };
  });

  /* -------- scener: pumpen (ma1a-2.3 ex 1) och bussens medelhastighet (ex 3). Inga varianter. */
  window.HANDSKRIFT.registrera('ma1a-pump', function (cfg, F) {
    var T = V.mathTools(F), acts = T.acts, padL = T.padL, y, xx;
    var tanke = V.mkTanke(T);
    tanke(20, [
      [['Liter per minut är liter']],
      [['delat med minuter.']]
    ], 0);
    y = 170;
    T.str('a)', padL, y);
    y += 3.0 * F;
    xx = T.fracH('300 liter', '12 min', padL, y);
    T.str('=25 liter/min', xx, y);
    T.stepEnd();
    y += 3.0 * F;
    k1svar(T, 'Svar: 25 liter/min', padL, y);

    tanke(y, [
      [['Pumpen ger 25 liter varje']],
      [['minut. Hur många gånger']],
      [['går 25 i 450?']]
    ]);
    y += 3.6 * F;
    T.str('b)', padL, y);
    y += 3.0 * F;
    xx = T.fracH('450', '25', padL, y);
    T.str('=18', xx, y);
    T.stepEnd();
    y += 3.0 * F;
    k1svar(T, 'Svar: 18 minuter', padL, y);
    return { acts: acts, contentW: 620, lastBase: y + 0.9 * F, padL: padL };
  });

  window.HANDSKRIFT.registrera('ma1a-medelhastighet', function (cfg, F) {
    var T = V.mathTools(F), acts = T.acts, padL = T.padL, y, xx;
    var tanke = V.mkTanke(T);
    tanke(20, [
      [['Först räknar jag ut hur']],
      [['långt det blir på 1 minut.']]
    ], 0);
    y = 170;
    T.str('a)', padL, y);
    y += 4.0 * F;
    k1rubrik(T, 'Sträckan på 1 minut', padL, y - 0.8 * F, F);
    xx = T.fracH('15', '20', padL, y);
    T.str(' km=0,75 km', xx, y);
    T.stepEnd();
    tanke(y + 1.0 * F, [
      [['En timme är 60 minuter.']]
    ]);
    y += 4.8 * F;
    k1rubrik(T, 'Sträckan på 60 minuter', padL, y, F);
    T.str('60·0,75 km=45 km', padL, y);
    T.stepEnd();
    y += 2.6 * F;
    k1svar(T, 'Svar: 45 km/h', padL, y);

    tanke(y, [
      [['Tiden ska vara i timmar.']],
      [['30 min är en halv timme.']]
    ]);
    y += 3.6 * F;
    T.str('b)', padL, y);
    y += 3.6 * F;
    k1rubrik(T, 'Tiden i timmar', padL, y, F);
    T.str('1 h 30 min=1,5 h', padL, y);
    T.stepEnd();
    y += 3.6 * F;
    k1rubrik(T, 'Medelhastigheten gånger tiden', padL, y, F);
    T.str('45·1,5 km=67,5 km', padL, y);
    T.stepEnd();
    y += 2.6 * F;
    k1svar(T, 'Svar: 67,5 km', padL, y);
    return { acts: acts, contentW: 620, lastBase: y + 0.9 * F, padL: padL };
  });

  /* -------- scen: km/h och m/s (ma1a-2.3 ex 5). Ingen variant. */
  window.HANDSKRIFT.registrera('ma1a-hastighet', function (cfg, F) {
    var T = V.mathTools(F), acts = T.acts, padL = T.padL, y, xx;
    var tanke = V.mkTanke(T);
    tanke(20, [
      [['Från km/h till m/s delar']],
      [['jag med 3,6. Sedan gånger']],
      [['10 uppe och nere.']]
    ], 0);
    y = 170;
    T.str('a)', padL, y);
    y += 3.0 * F;
    xx = T.fracH('90', '3,6', padL, y);
    xx = T.str(' m/s=', xx, y);
    xx = T.fracH('900', '36', xx, y);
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
    var T = V.mathTools(F), acts = T.acts, padL = T.padL, y, xx;
    var tanke = V.mkTanke(T);
    var d = variant(JAMFOR, cfg);
    tanke(20, [
      [['Jämförpriset är priset per']],
      [[(d.bu === 'kg' ? 'kilogram' : 'liter') + '. Först skriver jag']],
      [['båda mängderna i ' + d.bu + '.']]
    ], 0);
    y = 190;
    k1rubrik(T, d.na + ' i ' + (d.bu === 'kg' ? 'kilogram' : 'liter'), padL, y - 0.8 * F, F);
    xx = T.fracH(d.ta, d.del, padL, y);
    T.str(' ' + d.bu + '=' + d.ma + ' ' + d.bu, xx, y);
    T.stepEnd();
    y += 4.6 * F;
    k1rubrik(T, 'Förpackningen med ' + d.na, padL, y - 0.8 * F, F);
    xx = T.fracH(d.pa + ' kr', d.ma + ' ' + d.bu, padL, y);
    T.str(d.eqa + d.ja + ' kr/' + d.bu, xx, y);
    T.stepEnd();
    y += 4.6 * F;
    k1rubrik(T, 'Förpackningen med ' + d.nb, padL, y - 0.8 * F, F);
    xx = T.fracH(d.pb + ' kr', d.mb + ' ' + d.bu, padL, y);
    T.str(d.eqb + d.jb + ' kr/' + d.bu, xx, y);
    T.stepEnd();

    tanke(y + 1.0 * F, [
      [['Lägst jämförpris är billigast.']]
    ], 1.05);
    y += 4.2 * F;
    T.str('Svar: Förpackningen med ' + (d.svar === 'a' ? d.na : d.nb) + ',', padL, y);
    y += 2.0 * F;
    xx = T.str('som kostar ' + ((d.svar === 'a' ? d.eqa : d.eqb) === '=' ? '' : 'cirka ') + (d.svar === 'a' ? d.ja : d.jb) + ' kr/' + d.bu, padL, y);
    T.underline(xx, y);
    T.stepEnd();
    return { acts: acts, contentW: 620, lastBase: y + 0.9 * F, padL: padL };
  });

  /* -------- scen: restid i timmar och minuter (ma1a-2.3 ex 4). */
  window.HANDSKRIFT.registrera('ma1a-restid', function (cfg, F) {
    var T = V.mathTools(F), acts = T.acts, padL = T.padL, y, xx;
    var tanke = V.mkTanke(T);
    var d = variant(RESTID, cfg);
    tanke(20, [
      [['Tiden är sträckan delat med']],
      [['medelhastigheten. Båda talen']],
      [['går att dela med 10.']]
    ], 0);
    y = 190;
    k1rubrik(T, 'Tiden', padL, y - 0.8 * F, F);
    xx = T.fracH(d.s + ' km', d.v + ' km/h', padL, y);
    xx = T.str('=', xx, y);
    xx = T.fracH(d.s1, d.v1, xx, y);
    T.str(' h=' + d.ts + ' h', xx, y);
    T.stepEnd();
    tanke(y + 1.0 * F, [
      [['1 hel timme och ' + d.ds + ' h.']],
      [['Decimaldelen gånger 60 ger']],
      [['minuterna.']]
    ]);
    y += 5.0 * F;
    k1rubrik(T, 'Decimaldelen i minuter', padL, y, F);
    T.str(d.ds + '·60 min=' + d.mins + ' min', padL, y);
    T.stepEnd();
    y += 2.6 * F;
    k1svar(T, 'Svar: 1 h ' + d.mins + ' min', padL, y);
    return { acts: acts, contentW: 620, lastBase: y + 0.9 * F, padL: padL };
  });

  /* -------- scen: bensinförbrukning och kostnad (ma1a-2.3 ex 6). Ingen variant. */
  window.HANDSKRIFT.registrera('ma1a-forbrukning', function (cfg, F) {
    var T = V.mathTools(F), acts = T.acts, padL = T.padL, y, xx;
    var tanke = V.mkTanke(T);
    tanke(20, [
      [['100 km är 10 mil.']]
    ], 0);
    y = 170;
    T.str('a)', padL, y);
    y += 4.0 * F;
    k1rubrik(T, 'Liter per mil', padL, y - 0.8 * F, F);
    xx = T.fracH('5,8', '10', padL, y);
    T.str('=0,58', xx, y);
    T.stepEnd();
    y += 3.0 * F;
    k1svar(T, 'Svar: 0,58 liter per mil', padL, y);

    tanke(y, [
      [['Förbrukningen är per mil, så']],
      [['jag skriver sträckan i mil.']]
    ]);
    y += 3.6 * F;
    T.str('b)', padL, y);
    y += 3.6 * F;
    k1rubrik(T, 'Sträckan i mil', padL, y, F);
    T.str('240 km=24 mil', padL, y);
    T.stepEnd();
    y += 3.6 * F;
    k1rubrik(T, 'Bensinen som går åt', padL, y, F);
    T.str('24·0,58 liter=13,92 liter', padL, y);
    T.stepEnd();
    y += 2.6 * F;
    k1svar(T, 'Svar: 13,92 liter', padL, y);

    tanke(y, [
      [['Antalet liter gånger']],
      [['priset per liter.']]
    ]);
    y += 3.6 * F;
    T.str('c)', padL, y);
    y += 3.6 * F;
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
    standard: { n: '94', t: '2', m: '97', u: '°C', los: '92', his: '96', lage: 'over', svar: 'Nej, för högt' },
    barn: { n: '33', t: '1', m: '31', u: '°C', los: '32', his: '34', lage: 'under', svar: 'Nej, för lågt' },
    bygg: { n: '1 190', t: '5', m: '1 193', u: 'mm', los: '1 185', his: '1 195', lage: 'inom', svar: 'Ja, inom toleransen' },
    el: { n: '230', t: '23', m: '238', u: 'V', los: '207', his: '253', lage: 'inom', svar: 'Ja, inom toleransen' },
    fordon: { n: '250', t: '10', m: '230', u: 'kPa', los: '240', his: '260', lage: 'under', svar: 'Nej, för lågt' },
    frisor: { n: '185', t: '5', m: '192', u: '°C', los: '180', his: '190', lage: 'over', svar: 'Nej, för högt' },
    handel: { n: '4', t: '2', m: '7', u: '°C', los: '2', his: '6', lage: 'over', svar: 'Nej, för högt' },
    hotell: { n: '28', t: '2', m: '27', u: '°C', los: '26', his: '30', lage: 'inom', svar: 'Ja, inom toleransen' },
    industri: { n: '350', t: '1', m: '348', u: 'mm', los: '349', his: '351', lage: 'under', svar: 'Nej, för kort' },
    natur: { n: '32', t: '2', m: '33', u: '°C', los: '30', his: '34', lage: 'inom', svar: 'Ja, inom toleransen' },
    restaurang: { n: '500', t: '15', m: '482', u: 'g', los: '485', his: '515', lage: 'under', svar: 'Nej, för lätt' },
    vvs: { n: '55', t: '5', m: '48', u: '°C', los: '50', his: '60', lage: 'under', svar: 'Nej, för lågt' },
    vard: { n: '5', t: '3', m: '9', u: '°C', los: '2', his: '8', lage: 'over', svar: 'Nej, för högt' }
  };

  /* Tabellen för ma1a-2.5 är genererad tillsammans med textlösningarna (samma tal). */
  var TUMREGEL = {
    standard: { ns: '14', as: '100', ae: 'g', fps: '500', bs: '1 400', ks: '2,8', antal: 3, fn: 'paket', per: 'person' },
    barn: { ns: '22', as: '0,3', ae: 'liter', fps: '1,5', bs: '6,6', ks: '4,4', antal: 5, fn: 'flaskor', per: 'barn' },
    bygg: { ns: '7,5', as: '4', ae: 'kg', fps: '20', bs: '30', ks: '1,5', antal: 2, fn: 'säckar', per: 'kvadratmeter' },
    el: { ns: '48', as: '3', ae: 'klammer', fps: '100', bs: '144', ks: '1,44', antal: 2, fn: 'askar', per: 'meter' },
    fordon: { ns: '16', as: '4,5', ae: 'liter', fps: '20', bs: '72', ks: '3,6', antal: 4, fn: 'dunkar', per: 'bil' },
    frisor: { ns: '7', as: '60', ae: 'g', fps: '100', bs: '420', ks: '4,2', antal: 5, fn: 'tuber', per: 'färgning' },
    handel: { ns: '40', as: '0,6', ae: 'm', fps: '10', bs: '24', ks: '2,4', antal: 3, fn: 'rullar', per: 'paket' },
    hotell: { ns: '86', as: '1,5', ae: 'ägg', fps: '30', bs: '129', ks: '4,3', antal: 5, fn: 'kartonger', per: 'gäst' },
    industri: { ns: '36', as: '20', ae: 'm', fps: '300', bs: '720', ks: '2,4', antal: 3, fn: 'rullar', per: 'pall' },
    natur: { ns: '9', as: '10', ae: 'kg', fps: '12', bs: '90', ks: '7,5', antal: 8, fn: 'balar', per: 'häst' },
    restaurang: { ns: '46', as: '0,15', ae: 'kg', fps: '2', bs: '6,9', ks: '3,45', antal: 4, fn: 'förpackningar', per: 'portion' },
    vvs: { ns: '34', as: '2', ae: 'klammer', fps: '25', bs: '68', ks: '2,72', antal: 3, fn: 'påsar', per: 'meter' },
    vard: { ns: '72', as: '30', ae: 'ml', fps: '200', bs: '2 160', ks: '10,8', antal: 11, fn: 'glas', per: 'kilogram' }
  };

  /* -------- scen: mellan vilka värden ligger ett avrundat mått (ma1a-2.4 ex 2). Ingen variant. */
  window.HANDSKRIFT.registrera('ma1a-avrundat', function (cfg, F) {
    var T = V.mathTools(F), acts = T.acts, padL = T.padL, y;
    var tanke = V.mkTanke(T);
    tanke(20, [
      [['5,3 har en decimal. Ett steg']],
      [['är 0,1. Ett halvt steg är 0,05.']]
    ], 0);
    y = 170;
    T.str('a)', padL, y);
    y += 3.6 * F;
    k1rubrik(T, 'Minst', padL, y, F);
    T.str('5,3-0,05=5,25', padL, y);
    T.stepEnd();
    y += 3.4 * F;
    k1rubrik(T, 'Högst', padL, y, F);
    T.str('5,3+0,05=5,35', padL, y);
    T.stepEnd();
    y += 2.6 * F;
    k1svar(T, 'Svar: Mellan 5,25 m och 5,35 m', padL, y);

    tanke(y, [
      [['1,25 har två decimaler.']],
      [['Ett steg är 0,01, och ett']],
      [['halvt steg är 0,005.']]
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

  /* -------- scen: inom toleransen? (ma1a-2.4 ex 3). Lägsta och högsta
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

  /* -------- scen: två mått med osäkerhet läggs ihop (ma1a-2.4 ex 4). Ingen variant. */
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
      [['Det går åt ' + d.as + ' ' + d.ae]],
      [['per ' + d.per + '.']]
    ], 0);
    y = 180;
    k1rubrik(T, 'Hela behovet', padL, y, F);
    T.str(d.ns + '·' + d.as + ' ' + d.ae + '=' + d.bs + ' ' + d.ae, padL, y);
    T.stepEnd();
    tanke(y, [
      [['Jag delar behovet med']],
      [[d.fps + ' ' + d.ae + '.']]
    ]);
    y += 4.4 * F;
    k1rubrik(T, 'Antal ' + d.fn, padL, y - 0.8 * F, F);
    xx = T.fracH(d.bs, d.fps, padL, y);
    T.str('=' + d.ks, xx, y);
    T.stepEnd();
    tanke(y + 0.6 * F, [
      [[(d.antal - 1) + ' ' + d.fn + ' räcker inte.']],
      [['Jag avrundar uppåt.']]
    ]);
    y += 3.6 * F;
    k1svar(T, 'Svar: ' + d.antal + ' ' + d.fn, padL, y);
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
      [['Stegen lutar för mycket.']]
    ]);
    y += 3.6 * F;
    T.str('b)', padL, y);
    y += 2.4 * F;
    T.str('2,0 m>1,5 m', padL, y);
    T.stepEnd();
    y += 2.6 * F;
    k1svar(T, 'Svar: För flack', padL, y);
    return { acts: acts, contentW: 620, lastBase: y + 0.9 * F, padL: padL };
  });

  /* -------- scen: blanda enligt etiketten (ma1a-2.5 ex 4). Ingen variant. */
  window.HANDSKRIFT.registrera('ma1a-etikett', function (cfg, F) {
    var T = V.mathTools(F), acts = T.acts, padL = T.padL, y, xx;
    var tanke = V.mkTanke(T);
    tanke(20, [
      [['Kakel: 50 ml till 5 liter.']],
      [['Hur mycket till 1 liter?']]
    ], 0);
    y = 170;
    T.str('a)', padL, y);
    y += 3.9 * F;
    k1rubrik(T, 'Till 1 liter vatten', padL, y - 0.8 * F, F);
    xx = T.fracH('50', '5', padL, y);
    T.str(' ml=10 ml', xx, y);
    T.stepEnd();
    y += 3.6 * F;
    k1rubrik(T, 'Till 8 liter vatten', padL, y, F);
    T.str('8·10 ml=80 ml', padL, y);
    T.stepEnd();
    y += 2.6 * F;
    k1svar(T, 'Svar: 80 ml', padL, y);

    tanke(y, [
      [['1 liter är 1 000 ml, och varje']],
      [['hink behöver 80 ml.']]
    ]);
    y += 3.6 * F;
    T.str('b)', padL, y);
    y += 3.0 * F;
    xx = T.fracH('1 000', '80', padL, y);
    xx = T.str('=', xx, y);
    xx = T.fracH('100', '8', xx, y);
    T.str('=12,5', xx, y);
    T.stepEnd();
    tanke(y + 0.6 * F, [
      [['Den sista hinken blir inte hel.']],
      [['Jag avrundar nedåt.']]
    ]);
    y += 3.6 * F;
    k1svar(T, 'Svar: 12 hinkar', padL, y);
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
      [['Jag delar upp talet i hundratal,']],
      [['tiotal och ental.']]
    ]);
    y += 3.6 * F;
    T.str('b)', padL, y);
    y += 2.4 * F;
    T.str('294=200+90+4', padL, y);
    T.stepEnd();
    y += 2.6 * F;
    T.str('200=CC', padL, y);
    T.stepEnd();
    y += 2.4 * F;
    T.str('90=100-10=XC', padL, y);
    T.stepEnd();
    y += 2.4 * F;
    T.str('4=5-1=IV', padL, y);
    T.stepEnd();
    y += 2.6 * F;
    k1svar(T, 'Svar: CCXCIV', padL, y);
    return { acts: acts, contentW: 620, lastBase: y + 0.9 * F, padL: padL };
  });

  /* ===== slut etapp 7b ===== */
  /* ===== ma1a-3.1 till 3.4 (etapp 8) ===== */
  /* Skriver en rad term för term och sparar varje terms x-intervall. */
  function k3termer(T, termer, x, y) {
    var pos = [];
    termer.forEach(function (t) { var x0 = x; x = T.str(t, x, y); pos.push([x0, x, y]); });
    return { pos: pos, x: x };
  }

  /* Tabellen för ma1a-3.1 är genererad tillsammans med textlösningarna (samma tal). */
  var FORMEL = {
    standard: { Y: 'K', X: 's', as: '49', bs: '13', xs: '12', ps: '156', ys: '205', ue: 'kr' },
    barn: { Y: 'K', X: 's', as: '1 800', bs: '30', xs: '85', ps: '2 550', ys: '4 350', ue: 'kr' },
    bygg: { Y: 'K', X: 't', as: '1 200', bs: '850', xs: '6', ps: '5 100', ys: '6 300', ue: 'kr' },
    el: { Y: 'K', X: 't', as: '495', bs: '640', xs: '4', ps: '2 560', ys: '3 055', ue: 'kr' },
    fordon: { Y: 'K', X: 't', as: '250', bs: '1 050', xs: '3', ps: '3 150', ys: '3 400', ue: 'kr' },
    frisor: { Y: 'K', X: 'm', as: '795', bs: '2', xs: '60', ps: '120', ys: '915', ue: 'kr' },
    handel: { Y: 'L', X: 'n', as: '1 150', bs: '45', xs: '14', ps: '630', ys: '1 780', ue: 'kr' },
    hotell: { Y: 'K', X: 'n', as: '2 500', bs: '395', xs: '24', ps: '9 480', ys: '11 980', ue: 'kr' },
    industri: { Y: 'T', X: 'n', as: '45', bs: '3', xs: '65', ps: '195', ys: '240', ue: 'minuter' },
    natur: { Y: 'K', X: 't', as: '800', bs: '950', xs: '4', ps: '3 800', ys: '4 600', ue: 'kr' },
    restaurang: { Y: 'K', X: 'n', as: '1 500', bs: '185', xs: '40', ps: '7 400', ys: '8 900', ue: 'kr' },
    vvs: { Y: 'K', X: 't', as: '595', bs: '720', xs: '3', ps: '2 160', ys: '2 755', ue: 'kr' },
    vard: { Y: 'V', X: 'x', as: '1 500', bs: '20', xs: '15', ps: '300', ys: '1 800', ue: 'ml' }
  };

  /* -------- scen: sätta in i en formel Y = a + b · X (ma1a-3.1 ex 1).
   * Insättningen, sedan multiplikationen och sist additionen, en rad var. */
  window.HANDSKRIFT.registrera('ma1a-formel', function (cfg, F) {
    var d = variant(FORMEL, cfg);
    var T = V.mathTools(F), acts = T.acts, padL = T.padL, y;
    var tanke = V.mkTanke(T), samla = V.mkSamla(T);
    y = 180;
    k1rubrik(T, 'Formeln', padL, y, F);
    var A = k3termer(T, [d.Y + '=' + d.as + '+' + d.bs + '·', d.X], padL, y);
    T.stepEnd();
    tanke(y, [
      [['Jag byter ut ' + d.X + ' mot ' + d.xs + '.']],
      [['Tecknet · skrivs ut.']]
    ]);
    y += 2.4 * F;
    samla(T.str(d.Y + '=' + d.as + '+' + d.bs + '·', padL, y), y, [{ ringar: [A.pos[1]], skriv: d.xs }]);
    T.stepEnd();
    tanke(y, [
      [['Multiplikationen räknas']],
      [['före additionen.']]
    ]);
    y += 2.4 * F;
    T.str(d.Y + '=' + d.as + '+' + d.ps, padL, y);
    T.stepEnd();
    y += 2.4 * F;
    T.str(d.Y + '=' + d.ys, padL, y);
    T.stepEnd();
    y += 2.6 * F;
    k1svar(T, 'Svar: ' + d.ys + ' ' + d.ue, padL, y);
    return { acts: acts, contentW: 620, lastBase: y + 0.9 * F, padL: padL };
  });

  /* -------- scen: Celsius till Fahrenheit (ma1a-3.1 ex 2). Ingen variant. */
  window.HANDSKRIFT.registrera('ma1a-fahrenheit', function (cfg, F) {
    var T = V.mathTools(F), acts = T.acts, padL = T.padL, y;
    var tanke = V.mkTanke(T), samla = V.mkSamla(T);
    y = 92;
    T.str('a)', padL, y);
    y += 2.8 * F;
    var A = k3termer(T, ['F=1,8·', 'C', '+32'], padL, y);
    T.stepEnd();
    tanke(y, [
      [['Jag byter ut C mot 25.']],
      [['Multiplikationen först.']]
    ]);
    y += 2.4 * F;
    T.str('+32', samla(T.str('F=1,8·', padL, y), y, [{ ringar: [A.pos[1]], skriv: '25' }]), y);
    T.stepEnd();
    y += 2.4 * F;
    T.str('F=45+32', padL, y);
    T.stepEnd();
    y += 2.4 * F;
    T.str('F=77', padL, y);
    T.stepEnd();
    y += 2.6 * F;
    k1svar(T, 'Svar: 77 °F', padL, y);

    y += 3.0 * F;
    T.str('b)', padL, y);
    y += 2.4 * F;
    var B = k3termer(T, ['F=1,8·', 'C', '+32'], padL, y);
    T.stepEnd();
    tanke(y, [
      [['Ett negativt tal sätts in']],
      [['inom parentes.']]
    ]);
    y += 2.4 * F;
    T.str('+32', samla(T.str('F=1,8·', padL, y), y, [{ ringar: [B.pos[1]], skriv: '(-10)' }]), y);
    T.stepEnd();
    tanke(y, [
      [['Olika tecken ger ett']],
      [['negativt svar.']]
    ]);
    y += 2.4 * F;
    T.str('F=-18+32', padL, y);
    T.stepEnd();
    y += 2.4 * F;
    T.str('F=14', padL, y);
    T.stepEnd();
    y += 2.6 * F;
    k1svar(T, 'Svar: 14 °F', padL, y);
    return { acts: acts, contentW: 620, lastBase: y + 0.9 * F, padL: padL };
  });

  /* -------- scen: hyrbilen, två variabler (ma1a-3.1 ex 3). Ingen variant. */
  window.HANDSKRIFT.registrera('ma1a-hyrbil', function (cfg, F) {
    var T = V.mathTools(F), acts = T.acts, padL = T.padL, y, xx;
    var tanke = V.mkTanke(T), samla = V.mkSamla(T);
    y = 180;
    k1rubrik(T, 'Formeln', padL, y, F);
    var A = k3termer(T, ['K=450·', 'd', '+2,5·', 's'], padL, y);
    T.stepEnd();
    tanke(y, [
      [['Jag byter ut d mot 3']],
      [['och s mot 240.']]
    ]);
    y += 2.4 * F;
    xx = samla(T.str('K=450·', padL, y), y, [{ ringar: [A.pos[1]], skriv: '3' }]);
    samla(T.str('+2,5·', xx, y), y, [{ ringar: [A.pos[3]], skriv: '240' }]);
    T.stepEnd();
    tanke(y, [
      [['Båda multiplikationerna']],
      [['räknas före additionen.']]
    ]);
    y += 2.4 * F;
    T.str('K=1 350+600', padL, y);
    T.stepEnd();
    y += 2.4 * F;
    T.str('K=1 950', padL, y);
    T.stepEnd();
    y += 2.6 * F;
    k1svar(T, 'Svar: 1 950 kr', padL, y);
    return { acts: acts, contentW: 620, lastBase: y + 0.9 * F, padL: padL };
  });

  /* -------- scen: formel med bråkstreck och formel med potens (ma1a-3.1 ex 4). Ingen variant. */
  window.HANDSKRIFT.registrera('ma1a-formelbrak', function (cfg, F) {
    var T = V.mathTools(F), acts = T.acts, padL = T.padL, y;
    var tanke = V.mkTanke(T), samla = V.mkSamla(T);
    y = 92;
    T.str('a)', padL, y);
    y += 3.2 * F;
    T.fracH('(a+b)·h', '2', T.str('A=', padL, y), y);
    T.stepEnd();
    tanke(y + 0.8 * F, [
      [['Jag byter ut a mot 30,']],
      [['b mot 20 och h mot 18.']]
    ]);
    y += 3.6 * F;
    T.fracH('(30+20)·18', '2', T.str('A=', padL, y), y);
    T.stepEnd();
    tanke(y + 0.8 * F, [
      [['Parentesen först, sedan']],
      [['resten av täljaren.']]
    ]);
    y += 3.6 * F;
    T.fracH('50·18', '2', T.str('A=', padL, y), y);
    T.stepEnd();
    y += 3.4 * F;
    T.fracH('900', '2', T.str('A=', padL, y), y);
    T.stepEnd();
    y += 3.0 * F;
    T.str('A=450', padL, y);
    T.stepEnd();
    y += 2.6 * F;
    k1svar(T, 'Svar: 450 m^2', padL, y);

    y += 3.0 * F;
    T.str('b)', padL, y);
    y += 2.4 * F;
    var B = k3termer(T, ['n=4·', 's', '^2'], padL, y);
    T.stepEnd();
    tanke(y, [
      [['Jag byter ut s mot 5.']]
    ]);
    y += 2.6 * F;
    T.str('^2', samla(T.str('n=4·', padL, y), y, [{ ringar: [B.pos[1]], skriv: '5' }]), y);
    T.stepEnd();
    tanke(y, [
      [['Potensen räknas före']],
      [['multiplikationen: 5·5=25.']]
    ]);
    y += 2.4 * F;
    T.str('n=4·25', padL, y);
    T.stepEnd();
    y += 2.4 * F;
    T.str('n=100', padL, y);
    T.stepEnd();
    y += 2.6 * F;
    k1svar(T, 'Svar: 100 plattor', padL, y);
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
    var T = V.mathTools(F), acts = T.acts, padL = T.padL, y;
    var tanke = V.mkTanke(T), multIn = V.mkMultIn(T);
    function del(bokstav, faktor, t1, op, t2, prod1, prod2, svar, ytop, ord) {
      var y = ytop, xx = T.str(bokstav + ') ', padL, y);
      var P = k3parentes(T, faktor, t1, op, t2, xx, y);
      T.stepEnd();
      tanke(y, ord);
      var yArc = y - 0.95 * F;
      y += 2.6 * F;
      xx = T.str('=', padL, y);
      multIn(xx, y, yArc, [
        { fran: P.f, till: P.a, skriv: prod1, hojd: 26 },
        { fran: P.f, till: P.b, skriv: prod2, hojd: 42, dx: 4 }
      ]);
      T.stepEnd();
      y += 2.4 * F;
      T.str('=' + svar, padL, y);
      T.stepEnd();
      y += 2.6 * F;
      k1svar(T, 'Svar: ' + svar, padL, y);
      return y;
    }
    y = del('a', '4', 'x', '+', '6', '4·x', '+4·6', '4x+24', 92, [
      [['4 multipliceras med VARJE']],
      [['term i parentesen.']]
    ]);
    y = del('b', '2', '3x', '-', '5', '2·3x', '-2·5', '6x-10', y + 3.6 * F, [
      [['2 gånger varje term.']],
      [['2 gånger ', 0], ['3', 0], ['x', 1], [' är ', 0], ['6', 0], ['x', 1], ['.', 0]]
    ]);
    return { acts: acts, contentW: 620, lastBase: y + 0.9 * F, padL: padL };
  });

  /* -------- scen: minus framför parentesen (ma1a-3.3 ex 2). Ingen variant. */
  window.HANDSKRIFT.registrera('ma1a-minusparentes', function (cfg, F) {
    var T = V.mathTools(F), acts = T.acts, padL = T.padL, y, xx, P, yArc, d, yRad, x0, x1;
    var tanke = V.mkTanke(T), multIn = V.mkMultIn(T), samla = V.mkSamla(T);
    y = 92;
    xx = T.str('a) ', padL, y);
    P = k3parentes(T, '-2', 'x', '-', '5', xx, y);
    T.stepEnd();
    tanke(y, [
      [['Minustecknet hör till 2.']],
      [['Jag multiplicerar in −2.']]
    ]);
    yArc = y - 0.95 * F;
    y += 2.6 * F;
    xx = T.str('=', padL, y);
    multIn(xx, y, yArc, [
      { fran: P.f, till: P.a, skriv: '-2·x', hojd: 26 },
      { fran: P.f, till: P.b, skriv: '-2·(-5)', hojd: 42, dx: 4 }
    ]);
    T.stepEnd();
    tanke(y, [
      [['Lika tecken ger ett']],
      [['positivt svar.']]
    ]);
    y += 2.4 * F;
    T.str('=-2x+10', padL, y);
    T.stepEnd();
    y += 2.6 * F;
    k1svar(T, 'Svar: -2x+10', padL, y);

    y += 3.6 * F;
    xx = T.str('b) 9', padL, y);
    P = k3parentes(T, '-', 'x', '+', '2', xx, y);
    T.stepEnd();
    tanke(y, [
      [['Minustecknet gäller båda']],
      [['termerna i parentesen.']]
    ]);
    yArc = y - 0.95 * F;
    y += 2.6 * F;
    xx = T.str('=', padL, y);
    x0 = xx; xx = T.str('9', xx, y); x1 = xx;
    d = [
      { fran: P.f, till: P.a, skriv: '-x', hojd: 26 },
      { fran: P.f, till: P.b, skriv: '-2', hojd: 42, dx: 4 }
    ];
    multIn(xx, y, yArc, d);
    T.stepEnd();
    tanke(y, [
      [['Nu slår jag ihop talen.']]
    ]);
    yRad = y;
    y += 2.6 * F;
    xx = T.str('=', padL, y);
    samla(xx, y, [
      { ringar: [[x0, x1, yRad], [d[1].x0, d[1].x1, yRad]], skriv: '7' },
      { skriv: '-x' }
    ]);
    T.stepEnd();
    y += 2.6 * F;
    k1svar(T, 'Svar: 7-x', padL, y);
    return { acts: acts, contentW: 620, lastBase: y + 0.9 * F, padL: padL };
  });

  /* -------- scen: förenkla med parentes (ma1a-3.3 ex 3). Ingen variant.
   * Först multipliceras faktorerna in, sedan ringas likadana termer in
   * och slås ihop. */
  window.HANDSKRIFT.registrera('ma1a-parentesforenkla', function (cfg, F) {
    var T = V.mathTools(F), acts = T.acts, padL = T.padL, y, xx, x0, x1, P, Q, d, e, yArc, yRad;
    var tanke = V.mkTanke(T), multIn = V.mkMultIn(T), samla = V.mkSamla(T);
    y = 92;
    xx = T.str('a) ', padL, y);
    P = k3parentes(T, '5', 'x', '+', '2', xx, y);
    T.str('+3x', P.x, y);
    T.stepEnd();
    tanke(y, [
      [['Först multiplicerar jag in 5']],
      [['i parentesen.']]
    ]);
    yArc = y - 0.95 * F;
    y += 2.6 * F;
    xx = T.str('=', padL, y);
    d = [
      { fran: P.f, till: P.a, skriv: '5x', hojd: 26 },
      { fran: P.f, till: P.b, skriv: '+10', hojd: 42, dx: 4 }
    ];
    xx = multIn(xx, y, yArc, d);
    x0 = xx; x1 = T.str('+3x', xx, y);
    T.stepEnd();
    tanke(y, [
      [['Nu slår jag ihop']],
      [['x', 1], ['-termerna.', 0]]
    ]);
    yRad = y;
    y += 2.6 * F;
    xx = T.str('=', padL, y);
    samla(xx, y, [
      { ringar: [[d[0].x0, d[0].x1, yRad], [x0, x1, yRad]], skriv: '8x' },
      { skriv: '+10' }
    ]);
    T.stepEnd();
    y += 2.6 * F;
    k1svar(T, 'Svar: 8x+10', padL, y);

    y += 3.6 * F;
    xx = T.str('b) ', padL, y);
    P = k3parentes(T, '6', 'x', '+', '1', xx, y);
    Q = k3parentes(T, '-2', 'x', '+', '4', P.x, y);
    T.stepEnd();
    tanke(y, [
      [['Den första parentesen: 6']],
      [['gånger varje term.']]
    ]);
    yArc = y - 0.95 * F;
    yRad = y + 2.6 * F;
    xx = T.str('=', padL, yRad);
    d = [
      { fran: P.f, till: P.a, skriv: '6x', hojd: 26 },
      { fran: P.f, till: P.b, skriv: '+6', hojd: 42, dx: 4 }
    ];
    xx = multIn(xx, yRad, yArc, d);
    T.stepEnd();
    tanke(yRad, [
      [['Den andra parentesen: −2']],
      [['gånger varje term.']]
    ]);
    e = [
      { fran: Q.f, till: Q.a, skriv: '-2x', hojd: 26 },
      { fran: Q.f, till: Q.b, skriv: '-8', hojd: 42, dx: 4 }
    ];
    multIn(xx, yRad, yArc, e);
    T.stepEnd();
    tanke(yRad, [
      [['x', 1], ['-termerna för sig och', 0]],
      [['talen för sig.']]
    ]);
    y = yRad + 2.6 * F;
    xx = T.str('=', padL, y);
    samla(xx, y, [
      { ringar: [[d[0].x0, d[0].x1, yRad], [e[0].x0, e[0].x1, yRad]], skriv: '4x' },
      { ringar: [[d[1].x0, d[1].x1, yRad], [e[1].x0, e[1].x1, yRad]], skriv: '-2' }
    ]);
    T.stepEnd();
    y += 2.6 * F;
    k1svar(T, 'Svar: 4x-2', padL, y);
    return { acts: acts, contentW: 620, lastBase: y + 0.9 * F, padL: padL };
  });

  /* -------- scen: bryta ut en faktor (ma1a-3.3 ex 4). Ingen variant.
   * "=3(" skrivs först, sedan termerna en i taget, och parentesen stängs
   * med den sista termen (REGEL PARENTESEN STÄNGS SIST). */
  window.HANDSKRIFT.registrera('ma1a-faktorisera', function (cfg, F) {
    var T = V.mathTools(F), acts = T.acts, padL = T.padL, y;
    var tanke = V.mkTanke(T);
    function del(rad, faktor, t1, t2, kontroll, svar, ytop, ord) {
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
      y += 3.8 * F;
      k1rubrik(T, 'Kontroll: multiplicerar in', padL, y, F);
      T.str(kontroll, padL, y);
      T.stepEnd();
      y += 2.6 * F;
      k1svar(T, 'Svar: ' + svar, padL, y);
      return y;
    }
    y = del('a) 6x+15', '3', '2x', '+5', '3(2x+5)=6x+15', '3(2x+5)', 92, [
      [[['6 och 15 går båda att dela']], [['med 3. Jag bryter ut 3.']]],
      [[['3 gånger vad blir ', 0], ['6', 0], ['x', 1], ['?', 0]], [['Jo, ', 0], ['2', 0], ['x', 1], ['.', 0]]],
      [[['3 gånger vad blir 15? Jo, 5.']], [['Nu stänger jag parentesen.']]]
    ]);
    y = del('b) 8x-12', '4', '2x', '-3', '4(2x-3)=8x-12', '4(2x-3)', y + 3.6 * F, [
      [[['8 och 12 går att dela med 2,']], [['men också med 4. Jag tar']], [['det största talet, 4.']]],
      [[['4 gånger vad blir ', 0], ['8', 0], ['x', 1], ['?', 0]], [['Jo, ', 0], ['2', 0], ['x', 1], ['.', 0]]],
      [[['4 gånger vad blir 12? Jo, 3.']], [['Minustecknet följer med.']]]
    ]);
    y = del('c) x^2+7x', 'x', 'x', '+7', 'x(x+7)=x^2+7x', 'x(x+7)', y + 3.6 * F, [
      [[['Båda termerna innehåller ', 0], ['x', 1], ['.', 0]], [['Jag bryter ut ', 0], ['x', 1], ['.', 0]]],
      [[['x', 1], [' gånger vad blir ', 0], ['x', 1], ['²', 0], ['?', 0]], [['Jo, ', 0], ['x', 1], ['.', 0]]],
      [[['x', 1], [' gånger vad blir ', 0], ['7', 0], ['x', 1], ['?', 0]], [['Jo, 7.']]]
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
      [['7 adderas till ', 0], ['x', 1], ['. Det motsatta', 0]],
      [['är att subtrahera 7 i båda led.']]
    ]);
    y = ekvOp(y, '-7', xwA, 'x+7=15');
    T.str('x=8', padL, y);
    T.stepEnd();
    y += 2.4 * F;
    k1svar(T, 'Svar: x=8', padL, y);

    y += 3.6 * F;
    T.str('b) x-4=9', padL, y);
    T.stepEnd();
    tanke(y, [
      [['4 subtraheras från ', 0], ['x', 1], ['. Jag', 0]],
      [['adderar 4 i båda led.']]
    ]);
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
      [['4', 0], ['x', 1], [' betyder 4 · ', 0], ['x', 1], ['. Det motsatta', 0]],
      [['är att dividera båda led med 4.']]
    ]);
    y = ekvOp(y, '/4', xwA, '4x=28');
    T.str('x=7', padL, y);
    T.stepEnd();
    y += 2.4 * F;
    k1svar(T, 'Svar: x=7', padL, y);

    y += 4.2 * F;
    xx = T.str('b) ', padL, y);
    xx = T.fracH('x', '3', xx, y);
    T.str('=5', xx, y);
    T.stepEnd();
    tanke(y, [
      [['x', 1], [' delas med 3. Jag', 0]],
      [['multiplicerar båda led med 3.']]
    ], 1.05);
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
    var xw = padL + T.adv('49+13s=309') + 0.9 * F;
    // Raderna före ekvationen håller operationen fri från inställningsrutan.
    y = 92;
    T.str('Antal km: s', padL, y);
    T.stepEnd();
    y += 2.5 * F;
    T.str('Priset i kr: 49+13s', padL, y);
    T.stepEnd();
    y += 2.9 * F;
    T.str('49+13s=309', padL, y);
    T.stepEnd();
    tanke(y, [
      [['Först tar jag bort startavgiften:']],
      [['subtraherar 49 i båda led.']]
    ]);
    y = ekvOp(y, '-49', xw, '49+13s=309');
    T.str('13s=260', padL, y);
    T.stepEnd();
    tanke(y, [
      [['Kilometrarna kostar 260 kr. Jag']],
      [['dividerar båda led med 13.']]
    ]);
    y = ekvOp(y, '/13', xw, '13s=260');
    T.str('s=20', padL, y);
    T.stepEnd();
    tanke(y, [
      [['Jag kontrollerar genom att byta']],
      [['ut ', 0], ['s', 1], [' mot 20 i ekvationen.', 0]]
    ]);
    y += 3.6 * F;
    k1rubrik(T, 'Kontroll', padL, y, F);
    T.str('VL=49+13·20=49+260=309', padL, y);
    T.stepEnd();
    y += 2.4 * F;
    T.str('HL=309', padL, y);
    T.stepEnd();
    y += 2.6 * F;
    k1svar(T, 'Svar: s=20. Resan var 20 km.', padL, y);
    return { acts: acts, contentW: 620, lastBase: y + 0.9 * F, padL: padL, ekvval: 1 };
  });

  /* -------- scen: bråk och negativa tal (ma1a-3.4 ex 4). Ingen variant. */
  window.HANDSKRIFT.registrera('ma1a-ekvsvar', function (cfg, F) {
    var T = V.mathTools(F), acts = T.acts, padL = T.padL, y, xx;
    var tanke = V.mkTanke(T), vagg = !!cfg.vagg, ekvOp = V.mkEkvOp(T, vagg), BLUE = V.BLUE;
    var br = { dy: 3.2, dyRes: 3.0, dyVagg: 2.9, vopt: { h0: 1.25, h1: 1.15 } };
    var xwA = padL + T.adv('a) ') + T.fracW('x', '6') + T.adv('-3=2') + 0.9 * F;
    var xwB = padL + T.adv('b) 10-3x=4') + 0.9 * F;
    y = 110;
    xx = T.str('a) ', padL, y);
    xx = T.fracH('x', '6', xx, y);
    T.str('-3=2', xx, y);
    T.stepEnd();
    tanke(y, [
      [['Först tar jag bort termen utan']],
      [['x', 1], [': adderar 3 i båda led.', 0]]
    ], 1.05);
    y = ekvOp(y, '+3', xwA, function (yy) {
      var x2 = T.fracH('x', '6', padL, yy);
      x2 = T.str('-3', x2, yy);
      x2 = T.str('+3', x2, yy, BLUE);
      x2 = T.str('=2', x2, yy);
      T.str('+3', x2, yy, BLUE);
    }, br);
    xx = T.fracH('x', '6', padL, y);
    T.str('=5', xx, y);
    T.stepEnd();
    tanke(y, [
      [['x', 1], [' delas med 6. Jag', 0]],
      [['multiplicerar båda led med 6.']]
    ], 1.05);
    y = ekvOp(y, '·6', xwA, function (yy) {
      var x2 = T.fracH('x', '6', padL, yy);
      x2 = T.str('·6', x2, yy, BLUE);
      x2 = T.str('=5', x2, yy);
      T.str('·6', x2, yy, BLUE);
    }, br);
    T.str('x=30', padL, y);
    T.stepEnd();
    y += 2.4 * F;
    k1svar(T, 'Svar: x=30', padL, y);

    y += 3.8 * F;
    T.str('b) 10-3x=4', padL, y);
    T.stepEnd();
    tanke(y, [
      [['Termen 10 är positiv. Jag']],
      [['subtraherar 10 i båda led.']]
    ]);
    y = ekvOp(y, '-10', xwB, '10-3x=4');
    T.str('-3x=-6', padL, y);
    T.stepEnd();
    tanke(y, [
      [['Minustecknet hör till 3. Jag']],
      [['dividerar med −3, inte med 3.']]
    ]);
    if (vagg) {
      T.vaggOp('/(-3)', xwB, y);
      T.stepEnd();
      y += 2.1 * F;
    } else {
      y = ekvOp(y, '/-3', xwB, '-3x=-6');
    }
    T.str('x=2', padL, y);
    T.stepEnd();
    y += 2.4 * F;
    k1svar(T, 'Svar: x=2', padL, y);
    return { acts: acts, contentW: 620, lastBase: y + 0.9 * F, padL: padL, ekvval: 1 };
  });

  /* ===== slut etapp 8 ===== */
  /* ===== ma1a-3.5 till 3.8 (etapp 9) ===== */
  /* Tabellerna för ma1a-3.6 är genererade tillsammans med textlösningarna (samma tal). */
  var FAKTURA = {
    standard: { as: '59', ns: '4', nx: '4x', Ys: '2 135', Rs: '2 076', xs: '519', rub: 'Låt x vara priset för en biljett', psv: 'Svar: En biljett kostar 519 kr' },
    barn: { as: '120', ns: '12', nx: '12x', Ys: '4 080', Rs: '3 960', xs: '330', rub: 'Låt x vara priset för ett regnställ', psv: 'Svar: Ett regnställ kostar 330 kr' },
    bygg: { as: '4 800', ns: '9', nx: '9x', Ys: '10 920', Rs: '6 120', xs: '680', rub: 'Låt x vara priset för en timme', psv: 'Svar: Arbetet kostar 680 kr per timme' },
    el: { as: '3 200', ns: '8', nx: '8x', Ys: '7 600', Rs: '4 400', xs: '550', rub: 'Låt x vara priset för en lampa', psv: 'Svar: En lampa kostar 550 kr' },
    fordon: { as: '240', ns: '6', nx: '6x', Ys: '7 440', Rs: '7 200', xs: '1 200', rub: 'Låt x vara priset för ett batteri', psv: 'Svar: Ett batteri kostar 1 200 kr' },
    frisor: { as: '95', ns: '24', nx: '24x', Ys: '1 775', Rs: '1 680', xs: '70', rub: 'Låt x vara priset för en flaska', psv: 'Svar: En flaska kostar 70 kr' },
    handel: { as: '1 000', ns: '25', nx: '25x', Ys: '7 250', Rs: '6 250', xs: '250', rub: 'Låt x vara priset för en tröja', psv: 'Svar: En tröja kostar 250 kr' },
    hotell: { as: '1 900', ns: '8', nx: '8x', Ys: '12 300', Rs: '10 400', xs: '1 300', rub: 'Låt x vara priset för ett rum', psv: 'Svar: Ett hotellrum kostar 1 300 kr' },
    industri: { as: '25', ns: '20', nx: '20x', Ys: '385', Rs: '360', xs: '18', rub: 'Låt x vara vikten av en del i kg', psv: 'Svar: En maskindel väger 18 kg' },
    natur: { as: '1 200', ns: '30', nx: '30x', Ys: '13 200', Rs: '12 000', xs: '400', rub: 'Låt x vara priset för en bal', psv: 'Svar: En bal kostar 400 kr' },
    restaurang: { as: '150', ns: '15', nx: '15x', Ys: '3 600', Rs: '3 450', xs: '230', rub: 'Låt x vara priset för ett kilogram', psv: 'Svar: Laxen kostar 230 kr per kg' },
    vvs: { as: '5 400', ns: '6', nx: '6x', Ys: '16 800', Rs: '11 400', xs: '1 900', rub: 'Låt x vara priset för ett element', psv: 'Svar: Ett element kostar 1 900 kr' },
    vard: { as: '800', ns: '6', nx: '6x', Ys: '1 700', Rs: '900', xs: '150', rub: 'Låt x vara mängden i ett glas i ml', psv: 'Svar: Det ska vara 150 ml i varje glas' }
  };
  var ERBJUDANDE = {
    standard: { a1s: '495', b1s: '299', b1x: '299x', a2s: '95', b2s: '379', b2x: '379x', dbx: '80x', dbs: '80', das: '400', xs: '5', Ts: '1 990', lika: 'Lika mycket när', enh: 'månader', psv: 'Svar: Efter 5 månader' },
    barn: { a1s: '800', b1s: '150', b1x: '150x', a2s: '300', b2s: '200', b2x: '200x', dbx: '50x', dbs: '50', das: '500', xs: '10', Ts: '2 300', lika: 'Lika mycket när', enh: 'kanoter', psv: 'Svar: Vid 10 kanoter' },
    bygg: { a1s: '2 400', b1s: '350', b1x: '350x', a2s: '1 200', b2s: '500', b2x: '500x', dbx: '150x', dbs: '150', das: '1 200', xs: '8', Ts: '5 200', lika: 'Lika mycket när', enh: 'veckor', psv: 'Svar: Efter 8 veckor' },
    el: { a1s: '250', b1s: '12', b1x: '12x', a2s: '50', b2s: '16', b2x: '16x', dbx: '4x', dbs: '4', das: '200', xs: '50', Ts: '850', lika: 'Lika mycket när', enh: 'meter', psv: 'Svar: Vid 50 meter' },
    fordon: { a1s: '500', b1s: '4', b1x: '4x', a2s: '200', b2s: '6', b2x: '6x', dbx: '2x', dbs: '2', das: '300', xs: '150', Ts: '1 100', lika: 'Lika mycket när', enh: 'kilometer', psv: 'Svar: Vid 150 kilometer' },
    frisor: { a1s: '300', b1s: '2', b1x: '2x', a2s: '100', b2s: '4', b2x: '4x', dbx: '2x', dbs: '2', das: '200', xs: '100', Ts: '500', lika: 'Lika mycket när', enh: 'kortköp', psv: 'Svar: Vid 100 kortköp' },
    handel: { a1s: '600', b1s: '4', b1x: '4x', a2s: '200', b2s: '9', b2x: '9x', dbx: '5x', dbs: '5', das: '400', xs: '80', Ts: '920', lika: 'Lika mycket när', enh: 'affischer', psv: 'Svar: Vid 80 affischer' },
    hotell: { a1s: '450', b1s: '12', b1x: '12x', a2s: '150', b2s: '18', b2x: '18x', dbx: '6x', dbs: '6', das: '300', xs: '50', Ts: '1 050', lika: 'Lika mycket när', enh: 'kilogram', psv: 'Svar: Vid 50 kilogram' },
    industri: { a1s: '900', b1s: '20', b1x: '20x', a2s: '300', b2s: '50', b2x: '50x', dbx: '30x', dbs: '30', das: '600', xs: '20', Ts: '1 300', lika: 'Lika mycket när', enh: 'detaljer', psv: 'Svar: Vid 20 detaljer' },
    natur: { a1s: '600', b1s: '5', b1x: '5x', a2s: '200', b2s: '7', b2x: '7x', dbx: '2x', dbs: '2', das: '400', xs: '200', Ts: '1 600', lika: 'Lika mycket när', enh: 'plantor', psv: 'Svar: Vid 200 plantor' },
    restaurang: { a1s: '400', b1s: '12', b1x: '12x', a2s: '100', b2s: '18', b2x: '18x', dbx: '6x', dbs: '6', das: '300', xs: '50', Ts: '1 000', lika: 'Lika mycket när', enh: 'gäster', psv: 'Svar: Vid 50 gäster' },
    vvs: { a1s: '500', b1s: '150', b1x: '150x', a2s: '200', b2s: '200', b2x: '200x', dbx: '50x', dbs: '50', das: '300', xs: '6', Ts: '1 400', lika: 'Lika mycket när', enh: 'dygn', psv: 'Svar: Efter 6 dygn' },
    vard: { a1s: '300', b1s: '45', b1x: '45x', a2s: '60', b2s: '57', b2x: '57x', dbx: '12x', dbs: '12', das: '240', xs: '20', Ts: '1 200', lika: 'Lika mycket när', enh: 'förpackningar', psv: 'Svar: Vid 20 förpackningar' }
  };

  /* Tabellerna för ma1a-3.7 och 3.8 är genererade tillsammans med textlösningarna (samma tal). */
  var LOSUT = {
    standard: { Y: 'L', B: 'p', X: 't', ys: '5 400', bs: '120', xs: '45', psv: 'Svar: 45 timmar' },
    barn: { Y: 'm', B: 'a', X: 'n', ys: '6', bs: '0,15', xs: '40', psv: 'Svar: 40 barn' },
    bygg: { Y: 'A', B: 'l', X: 'b', ys: '18', bs: '6', xs: '3', psv: 'Svar: 3 m' },
    el: { Y: 'P', B: 'U', X: 'I', ys: '2 300', bs: '230', xs: '10', psv: 'Svar: 10 A' },
    fordon: { Y: 'V', B: 'f', X: 's', ys: '54', bs: '0,6', xs: '90', psv: 'Svar: 90 mil' },
    frisor: { Y: 'I', B: 'p', X: 'n', ys: '12 600', bs: '450', xs: '28', psv: 'Svar: 28 klippningar' },
    handel: { Y: 'm', B: 'k', X: 'n', ys: '600', bs: '12,5', xs: '48', psv: 'Svar: 48 kartonger' },
    hotell: { Y: 'I', B: 'p', X: 'n', ys: '84 000', bs: '1 200', xs: '70', psv: 'Svar: 70 rum' },
    industri: { Y: 'T', B: 'c', X: 'n', ys: '480', bs: '0,8', xs: '600', psv: 'Svar: 600 detaljer' },
    natur: { Y: 'm', B: 'u', X: 'A', ys: '1 260', bs: '180', xs: '7', psv: 'Svar: 7 hektar' },
    restaurang: { Y: 'm', B: 'a', X: 'n', ys: '14', bs: '0,35', xs: '40', psv: 'Svar: 40 bröd' },
    vvs: { Y: 'V', B: 'q', X: 't', ys: '180', bs: '12', xs: '15', psv: 'Svar: 15 minuter' },
    vard: { Y: 'V', B: 'q', X: 't', ys: '1 000', bs: '125', xs: '8', psv: 'Svar: 8 timmar' }
  };
  var PRISLISTA = {
    standard: { as: '300', bs: '400', X: 'n', v1: '700', v2: '1 100', v4: '1 900', k4: '1 600', Ns: '7', pp: '2 800', ys: '3 100', enhOrd: 'månad' },
    barn: { as: '300', bs: '250', X: 'n', v1: '550', v2: '800', v4: '1 300', k4: '1 000', Ns: '6', pp: '1 500', ys: '1 800', enhOrd: 'natt' },
    bygg: { as: '200', bs: '350', X: 'd', v1: '550', v2: '900', v4: '1 600', k4: '1 400', Ns: '8', pp: '2 800', ys: '3 000', enhOrd: 'dag' },
    el: { as: '400', bs: '650', X: 'd', v1: '1 050', v2: '1 700', v4: '3 000', k4: '2 600', Ns: '6', pp: '3 900', ys: '4 300', enhOrd: 'dag' },
    fordon: { as: '200', bs: '350', X: 'd', v1: '550', v2: '900', v4: '1 600', k4: '1 400', Ns: '9', pp: '3 150', ys: '3 350', enhOrd: 'dag' },
    frisor: { as: '1 500', bs: '300', X: 'd', v1: '1 800', v2: '2 100', v4: '2 700', k4: '1 200', Ns: '16', pp: '4 800', ys: '6 300', enhOrd: 'dag' },
    handel: { as: '395', bs: '150', X: 'n', v1: '545', v2: '695', v4: '995', k4: '600', Ns: '9', pp: '1 350', ys: '1 745', enhOrd: 'paket' },
    hotell: { as: '300', bs: '1 200', X: 'n', v1: '1 500', v2: '2 700', v4: '5 100', k4: '4 800', Ns: '7', pp: '8 400', ys: '8 700', enhOrd: 'natt' },
    industri: { as: '400', bs: '65', X: 'n', v1: '465', v2: '530', v4: '660', k4: '260', Ns: '20', pp: '1 300', ys: '1 700', enhOrd: 'plåt' },
    natur: { as: '900', bs: '1 500', X: 'n', v1: '2 400', v2: '3 900', v4: '6 900', k4: '6 000', Ns: '6', pp: '9 000', ys: '9 900', enhOrd: 'träd' },
    restaurang: { as: '2 000', bs: '500', X: 't', v1: '2 500', v2: '3 000', v4: '4 000', k4: '2 000', Ns: '9', pp: '4 500', ys: '6 500', enhOrd: 'timme' },
    vvs: { as: '1 500', bs: '450', X: 'd', v1: '1 950', v2: '2 400', v4: '3 300', k4: '1 800', Ns: '8', pp: '3 600', ys: '5 100', enhOrd: 'dygn' },
    vard: { as: '200', bs: '335', X: 't', v1: '535', v2: '870', v4: '1 540', k4: '1 340', Ns: '6', pp: '2 010', ys: '2 210', enhOrd: 'timme' }
  };

  /* Bråk vars täljare har en nedstapel (j, p, q): täljaren lyfts så att
   * stapeln inte går genom bråkstrecket. Annars som T.fracH. */
  function k3frac(T, F, num, den, x, y, bla) {
    if (!/[jpqy]/.test(num)) return T.fracH(num, den, x, y, null, bla ? V.BLUE : null);
    var nw = T.adv(num), dw = T.adv(den), w = Math.max(nw, dw) + 0.3 * F, yb = y - 0.34 * F;
    T.str(num, x + (w - nw) / 2, yb - 0.42 * F);
    T.pause(130);
    T.acts.push({ kind: 'stroke', color: bla ? V.BLUE : null, pts: V.humanize([[x, yb], [x + w, yb]]) });
    T.pause(130);
    T.str(den, x + (w - dw) / 2, yb + 1.04 * F, bla ? V.BLUE : null);
    return x + w + 1.5;
  }

  /* Svarsrad som slutar med ett bråk: strecket dras under nämnaren. */
  function k3svarBrak(T, pre, num, den, x, y, F) {
    var xe = T.str(pre, x, y);
    xe = k3frac(T, F, num, den, xe, y);
    T.underline(xe, y + (/[jpqy]/.test(den) ? 1.2 : 0.95) * F);
    T.stepEnd();
  }

  /* -------- ekvationer med variabler i båda led och parenteser (ma1a-3.5).
   * Båda redovisningslägena via mkEkvOp. Ingen variant. */
  window.HANDSKRIFT.registrera('ma1a-ekvbada', function (cfg, F) {
    var T = V.mathTools(F), acts = T.acts, padL = T.padL, y;
    var tanke = V.mkTanke(T), vagg = !!cfg.vagg, ekvOp = V.mkEkvOp(T, vagg);
    var xw = padL + T.adv('5x+3=2x+15') + 0.9 * F;
    tanke(20, [
      [['x', 1], [' finns i båda leden. Jag tar', 0]],
      [['bort den minsta ', 0], ['x', 1], ['-termen, 2', 0], ['x', 1], ['.', 0]]
    ], 0);
    y = 250;
    T.str('5x+3=2x+15', padL, y);
    T.stepEnd();
    y = ekvOp(y, '-2x', xw, '5x+3=2x+15');
    T.str('3x+3=15', padL, y);
    T.stepEnd();
    tanke(y, [
      [['Nu är det två steg kvar:']],
      [['först +3, sedan 3 framför ', 0], ['x', 1], ['.', 0]]
    ]);
    y = ekvOp(y, '-3', xw, '3x+3=15');
    T.str('3x=12', padL, y);
    T.stepEnd();
    y = ekvOp(y, '/3', xw, '3x=12');
    T.str('x=4', padL, y);
    T.stepEnd();
    tanke(y, [
      [['Jag byter ut ', 0], ['x', 1], [' mot 4', 0]],
      [['på båda sidor.']]
    ]);
    y += 3.6 * F;
    k1rubrik(T, 'Kontroll', padL, y, F);
    T.str('VL=5·4+3=20+3=23', padL, y);
    T.stepEnd();
    y += 2.4 * F;
    T.str('HL=2·4+15=8+15=23', padL, y);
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
      [['Parentesen först. Sedan']],
      [['tar jag bort 2', 0], ['x', 1], [' i båda led.', 0]]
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
    tanke(y, [
      [['Jag byter ut ', 0], ['x', 1], [' mot 7', 0]],
      [['på båda sidor.']]
    ]);
    y += 3.6 * F;
    k1rubrik(T, 'Kontroll', padL, y, F);
    T.str('VL=4(7-2)=4·5=20', padL, y);
    T.stepEnd();
    y += 2.4 * F;
    T.str('HL=2·7+6=14+6=20', padL, y);
    T.stepEnd();
    y += 2.6 * F;
    k1svar(T, 'Svar: x=7', padL, y);
    return { acts: acts, contentW: 620, lastBase: y + 0.9 * F, padL: padL, ekvval: 1 };
  });

  window.HANDSKRIFT.registrera('ma1a-ekvminus', function (cfg, F) {
    var T = V.mathTools(F), acts = T.acts, padL = T.padL, y, xx;
    var tanke = V.mkTanke(T), vagg = !!cfg.vagg, ekvOp = V.mkEkvOp(T, vagg), samla = V.mkSamla(T);
    var xw = padL + T.adv('20-(x+3)=2x+2') + 0.9 * F;
    tanke(20, [
      [['Minus framför parentesen:']],
      [['båda termerna byter tecken.']]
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
      [['-', 0], ['x', 1], [' ska bort. Jag adderar ', 0], ['x', 1]],
      [['i båda led.']]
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
    tanke(y, [
      [['Jag byter ut ', 0], ['x', 1], [' mot 5', 0]],
      [['på båda sidor.']]
    ]);
    y += 3.6 * F;
    k1rubrik(T, 'Kontroll', padL, y, F);
    T.str('VL=20-(5+3)=20-8=12', padL, y);
    T.stepEnd();
    y += 2.4 * F;
    T.str('HL=2·5+2=10+2=12', padL, y);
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
      [['x', 1], [' står för.', 0]]
    ], 0);
    y = 250;
    k1rubrik(T, d.rub, padL, y, F);
    T.str(ekv, padL, y);
    T.stepEnd();
    tanke(y, [
      [['Först tar jag bort ' + d.as + ',']],
      [['sedan ' + d.ns + ' framför ', 0], ['x', 1], ['.', 0]]
    ]);
    y = ekvOp(y, '-' + d.as, xw, ekv);
    T.str(d.nx + '=' + d.Rs, padL, y);
    T.stepEnd();
    y = ekvOp(y, '/' + d.ns, xw, d.nx + '=' + d.Rs);
    T.str('x=' + d.xs, padL, y);
    T.stepEnd();
    tanke(y, [
      [['Jag byter ut ', 0], ['x', 1], [' mot ' + d.xs, 0]],
      [['i ekvationen.']]
    ]);
    y += 3.6 * F;
    k1rubrik(T, 'Kontroll', padL, y, F);
    var vl = 'VL=' + d.as + '+' + d.ns + '·' + d.xs + '=' + d.as + '+' + d.Rs + '=' + d.Ys;
    T.str(vl, padL, y, null, Math.min(1, 600 / T.adv(vl)));
    T.stepEnd();
    y += 2.4 * F;
    T.str('HL=' + d.Ys, padL, y);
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
      [['x', 1], [' är antalet ' + d.enh + '.', 0]],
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
      [['Jag sätter uttrycken lika']],
      [['med varandra.']]
    ]);
    y += 3.6 * F;
    k1rubrik(T, d.lika, padL, y, F);
    /* Med fyrsiffriga tal blir raden lång: den skrivs då lite mindre, så
     * att operationen ryms före pilzonen i båda redovisningslägena. */
    var sc = Math.min(1, 420 / T.adv(ekv));
    T.str(ekv, padL, y, null, sc);
    T.stepEnd();
    xw = padL + T.adv(ekv) * sc + 0.9 * F;
    tanke(y, [
      [['Jag tar bort den minsta']],
      [['x', 1], ['-termen, ' + d.b1s, 0], ['x', 1], [', i båda led.', 0]]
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
    tanke(y, [
      [['Jag byter ut ', 0], ['x', 1], [' mot ' + d.xs, 0]],
      [['i båda uttrycken.']]
    ]);
    y += 3.6 * F;
    k1rubrik(T, 'Kontroll', padL, y, F);
    T.str('A: ' + d.a1s + '+' + d.b1s + '·' + d.xs + '=' + d.Ts, padL, y);
    T.stepEnd();
    y += 2.4 * F;
    T.str('B: ' + d.a2s + '+' + d.b2s + '·' + d.xs + '=' + d.Ts, padL, y);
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
      [['Bredden är ', 0], ['x', 1], [', längden ', 0], ['x', 1], ['+8.', 0]],
      [['Två bredder och två längder.']]
    ], 0);
    y = 240;
    /* rubriken högre upp än vanligt, så att bågarna går fria */
    k1rubrik(T, 'Låt x vara bredden i meter', padL, y - 1.4 * F, F);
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
      [['x', 1], ['-termerna.', 0]]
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
    tanke(y, [
      [['Jag kontrollerar att det']],
      [['blir 64 m stängsel.']]
    ]);
    y += 3.6 * F;
    k1rubrik(T, 'Kontroll', padL, y, F);
    T.str('2·12+2·20=24+40=64', padL, y);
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
    y = ekvOp(y, '/' + B, xw, function (yy) {
      var x2 = k3frac(T, F, Y, B, padL, yy, true);
      x2 = T.str('=', x2, yy);
      k3frac(T, F, B + '·' + X, B, x2, yy, true);
    }, { dy: 3.1, dyRes: 3.2, dyVagg: 3.0 });
    xx = k3frac(T, F, Y, B, padL, y);
    T.str('=' + X, xx, y);
    T.stepEnd();
    tanke(y, [
      [['Jag skriver formeln med']],
      [[X + ' till vänster.']]
    ], 1.05);
    y += 3.6 * F;
    k3svarBrak(T, 'Svar: ' + X + '=', Y, B, padL, y, F);
    return y;
  }

  window.HANDSKRIFT.registrera('ma1a-losut', function (cfg, F) {
    var T = V.mathTools(F), acts = T.acts, padL = T.padL, y, xx;
    var tanke = V.mkTanke(T), vagg = !!cfg.vagg, ekvOp = V.mkEkvOp(T, vagg);
    y = 92;
    y = k3losut(T, F, ekvOp, tanke, 'V', 'B', 'h', 'a) ', y, [
      [['h multipliceras med B. Jag']],
      [['dividerar båda led med B.']]
    ]);
    y += 4.0 * F;
    xx = T.str('b) ', padL, y);
    T.str('r=p-50', xx, y);
    T.stepEnd();
    tanke(y, [
      [['50 subtraheras från p. Jag']],
      [['adderar 50 i båda led.']]
    ]);
    y = ekvOp(y, '+50', padL + T.adv('b) r=p-50') + 0.9 * F, 'r=p-50');
    T.str('r+50=p', padL, y);
    T.stepEnd();
    y += 2.4 * F;
    k1svar(T, 'Svar: p=r+50', padL, y);
    y += 4.0 * F;
    xx = T.str('c) v=', padL, y);
    xx = T.fracH('s', 't', xx, y);
    T.stepEnd();
    tanke(y, [
      [['s divideras med t. Jag']],
      [['multiplicerar båda led med t.']]
    ], 1.05);
    y = ekvOp(y, '·t', xx + 0.9 * F, function (yy) {
      var x2 = T.str('v', padL, yy);
      x2 = T.str('·t', x2, yy, V.BLUE);
      x2 = T.str('=', x2, yy);
      x2 = T.fracH('s', 't', x2, yy);
      T.str('·t', x2, yy, V.BLUE);
    }, { dy: 3.2, dyRes: 3.0, dyVagg: 2.9, vopt: { h0: 1.25, h1: 1.15 } });
    T.str('v·t=s', padL, y);
    T.stepEnd();
    y += 2.4 * F;
    k1svar(T, 'Svar: s=v·t', padL, y);
    return { acts: acts, contentW: 620, lastBase: y + 0.9 * F, padL: padL, ekvval: 1 };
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
    y += 4.6 * F;
    xx = T.str('b) ' + d.X + '=', padL, y);
    xx = k3frac(T, F, d.Y, d.B, xx, y);
    xx = T.str('=', xx, y);
    xx = T.fracH(d.ys, d.bs, xx, y);
    T.str('=' + d.xs, xx, y);
    T.stepEnd();
    y += 4.0 * F;
    k1rubrik(T, 'Kontroll', padL, y, F);
    T.str(d.bs + '·' + d.xs + '=' + d.ys, padL, y);
    T.stepEnd();
    y += 2.6 * F;
    k1svar(T, d.psv, padL, y);
    return { acts: acts, contentW: 620, lastBase: y + 0.9 * F, padL: padL, ekvval: 1 };
  });

  window.HANDSKRIFT.registrera('ma1a-celsius', function (cfg, F) {
    var T = V.mathTools(F), acts = T.acts, padL = T.padL, y, xx;
    var tanke = V.mkTanke(T), vagg = !!cfg.vagg, ekvOp = V.mkEkvOp(T, vagg);
    var xw = padL + T.adv('a) F=1,8·C+32') + 0.9 * F;
    tanke(20, [
      [['Först tar jag bort termen 32,']],
      [['sedan talet framför C.']]
    ], 0);
    y = 250;
    T.str('a) F=1,8·C+32', padL, y);
    T.stepEnd();
    y = ekvOp(y, '-32', xw, 'F=1,8·C+32');
    T.str('F-32=1,8·C', padL, y);
    T.stepEnd();
    tanke(y, [
      [['Hela vänsterledet F-32']],
      [['ska divideras med 1,8.']]
    ]);
    y = ekvOp(y, '/1,8', xw, 'F-32=1,8·C', { dyVagg: 3.0 });
    xx = T.fracH('F-32', '1,8', padL, y);
    T.str('=C', xx, y);
    T.stepEnd();
    y += 3.2 * F;
    k3svarBrak(T, 'Svar: C=', 'F-32', '1,8', padL, y, F);

    tanke(y + 1.3 * F, [
      [['Jag sätter in F=50. Täljaren']],
      [['räknas ut först.']]
    ]);
    y += 4.6 * F;
    xx = T.str('b) C=', padL, y);
    xx = T.fracH('50-32', '1,8', xx, y);
    T.stepEnd();
    xx = T.str('=', xx, y);
    xx = T.fracH('18', '1,8', xx, y);
    T.str('=10', xx, y);
    T.stepEnd();
    y += 4.0 * F;
    k1rubrik(T, 'Kontroll', padL, y, F);
    T.str('1,8·10+32=18+32=50', padL, y);
    T.stepEnd();
    y += 2.6 * F;
    k1svar(T, 'Svar: 10 °C', padL, y);
    return { acts: acts, contentW: 620, lastBase: y + 0.9 * F, padL: padL, ekvval: 1 };
  });

  window.HANDSKRIFT.registrera('ma1a-losutnamnare', function (cfg, F) {
    var T = V.mathTools(F), acts = T.acts, padL = T.padL, y, xx;
    var tanke = V.mkTanke(T), vagg = !!cfg.vagg, ekvOp = V.mkEkvOp(T, vagg);
    y = 92;
    xx = T.str('a) j=', padL, y);
    xx = k3frac(T, F, 'p', 'm', xx, y);
    T.stepEnd();
    var xw = xx + 0.9 * F;
    tanke(y, [
      [['m står i nämnaren. Först']],
      [['multiplicerar jag med m.']]
    ], 1.05);
    y = ekvOp(y, '·m', xw, function (yy) {
      var x2 = T.str('j', padL, yy);
      x2 = T.str('·m', x2, yy, V.BLUE);
      x2 = T.str('=', x2, yy);
      x2 = k3frac(T, F, 'p', 'm', x2, yy);
      T.str('·m', x2, yy, V.BLUE);
    }, { dy: 3.4, dyRes: 3.0, dyVagg: 2.9, vopt: { h0: 1.25, h1: 1.15 } });
    T.str('j·m=p', padL, y);
    T.stepEnd();
    tanke(y, [
      [['Nu multipliceras m med j. Jag']],
      [['dividerar båda led med j.']]
    ]);
    y = ekvOp(y, '/j', xw, function (yy) {
      var x2 = k3frac(T, F, 'j·m', 'j', padL, yy, true);
      x2 = T.str('=', x2, yy);
      k3frac(T, F, 'p', 'j', x2, yy, true);
    }, { dy: 3.1, dyRes: 3.3, dyVagg: 3.1 });
    xx = T.str('m=', padL, y);
    k3frac(T, F, 'p', 'j', xx, y);
    T.stepEnd();
    y += 3.6 * F;
    k3svarBrak(T, 'Svar: m=', 'p', 'j', padL, y, F);
    tanke(y + 1.3 * F, [
      [['Jag sätter in p=84 och j=120.']],
      [['Biten ska väga under 1 kg.']]
    ]);
    y += 4.6 * F;
    xx = T.str('b) m=', padL, y);
    xx = T.fracH('84', '120', xx, y);
    T.str('=0,7', xx, y);
    T.stepEnd();
    y += 4.0 * F;
    k1rubrik(T, 'Kontroll', padL, y, F);
    T.str('120·0,7=84', padL, y);
    T.stepEnd();
    y += 2.6 * F;
    k1svar(T, 'Svar: 0,7 kg', padL, y);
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
    y += 2.4 * F;
    y = k3tabell(T, F, 'Figur', 'Stickor', ['1', '2', '3'], ['4', '7', '10'], y);
    tanke(y, [
      [['Varje ny ruta behöver 3 nya']],
      [['stickor: 3 framför n.']]
    ]);
    y += 3.4 * F;
    k1rubrik(T, '3n för figur 1', padL, y, F);
    T.str('3·1=3', padL, y);
    T.stepEnd();
    tanke(y, [
      [['Figur 1 har 4 stickor. Jag']],
      [['lägger till 1.']]
    ]);
    y += 3.4 * F;
    k1rubrik(T, 'Antal stickor i figur n', padL, y, F);
    T.str('3n+1', padL, y);
    T.stepEnd();
    y += 3.4 * F;
    k1rubrik(T, 'Kontroll med figur 3', padL, y, F);
    T.str('3·3+1=9+1=10', padL, y);
    T.stepEnd();
    y += 2.6 * F;
    k1svar(T, 'Svar: 3n+1 stickor', padL, y);

    tanke(y, [
      [['Jag sätter in n=20']],
      [['i formeln 3n+1.']]
    ]);
    y += 3.6 * F;
    T.str('b) 3·20+1=60+1=61', padL, y);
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
    k1rubrik(T, 'Ökningen per ' + d.enhOrd, padL + T.adv('a) '), y, F);
    T.str('a) ' + d.v2 + '-' + d.v1 + '=' + d.bs, padL, y);
    T.stepEnd();
    tanke(y, [
      [['Den fasta delen är det första']],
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
    y += 3.4 * F;
    k1rubrik(T, 'Kontroll med ' + d.X + '=4', padL, y, F);
    T.str(d.as + '+' + d.bs + '·4', padL, y);
    T.stepEnd();
    y += 2.2 * F;
    T.str('=' + d.as + '+' + d.k4 + '=' + d.v4, padL, y);
    T.stepEnd();
    y += 2.6 * F;
    k1svar(T, 'Svar: K=' + d.as + '+' + d.bs + '·' + d.X, padL, y);
    tanke(y, [
      [['Jag sätter in ' + d.X + '=' + d.Ns + ' i formeln.']],
      [['Multiplikationen först.']]
    ]);
    y += 3.6 * F;
    T.str('b) K=' + d.as + '+' + d.bs + '·' + d.Ns, padL, y);
    T.stepEnd();
    y += 2.4 * F;
    T.str('K=' + d.as + '+' + d.pp + '=' + d.ys, padL, y);
    T.stepEnd();
    y += 2.6 * F;
    k1svar(T, 'Svar: ' + d.ys + ' kr', padL, y);
    return { acts: acts, contentW: 620, lastBase: y + 0.9 * F, padL: padL };
  });

  window.HANDSKRIFT.registrera('ma1a-ljuset', function (cfg, F) {
    var T = V.mathTools(F), acts = T.acts, padL = T.padL, y;
    var tanke = V.mkTanke(T), vagg = !!cfg.vagg, ekvOp = V.mkEkvOp(T, vagg);
    var xw = padL + T.adv('b) 4=25-3·t') + 0.9 * F;
    tanke(20, [
      [['Hur mycket kortare blir']],
      [['ljuset varje timme?']]
    ], 0);
    y = 240;
    k1rubrik(T, 'Ändringen per timme', padL + T.adv('a) '), y, F);
    T.str('a) 19-22=-3', padL, y);
    T.stepEnd();
    tanke(y, [
      [['En timme tidigare var det']],
      [['3 cm längre än 22 cm.']]
    ]);
    y += 3.4 * F;
    k1rubrik(T, 'Längden från början', padL, y, F);
    T.str('22+3=25', padL, y);
    T.stepEnd();
    y += 3.4 * F;
    k1rubrik(T, 'Formeln', padL, y, F);
    T.str('L=25-3·t', padL, y);
    T.stepEnd();
    y += 3.4 * F;
    k1rubrik(T, 'Kontroll med t=3', padL, y, F);
    T.str('25-3·3=25-9=16', padL, y);
    T.stepEnd();
    y += 2.6 * F;
    k1svar(T, 'Svar: L=25-3·t', padL, y);
    tanke(y, [
      [['Längden ska vara 4 cm. Jag']],
      [['sätter in L=4 och löser.']]
    ]);
    y += 3.6 * F;
    T.str('b) 4=25-3·t', padL, y);
    T.stepEnd();
    y = ekvOp(y, '-25', xw, '4=25-3·t');
    T.str('-21=-3·t', padL, y);
    T.stepEnd();
    tanke(y, [
      [['Talet framför t är -3. Jag']],
      [['dividerar båda led med -3.']]
    ]);
    y = ekvOp(y, '/(-3)', xw, function (yy) {
      var x2 = T.fracH('-21', '-3', padL, yy, null, V.BLUE);
      x2 = T.str('=', x2, yy);
      T.fracH('-3·t', '-3', x2, yy, null, V.BLUE);
    }, { dy: 3.0, dyRes: 2.9 });
    T.str('7=t', padL, y);
    T.stepEnd();
    y += 3.4 * F;
    k1rubrik(T, 'Kontroll', padL, y, F);
    T.str('25-3·7=25-21=4', padL, y);
    T.stepEnd();
    y += 2.6 * F;
    k1svar(T, 'Svar: Efter 7 timmar', padL, y);
    return { acts: acts, contentW: 620, lastBase: y + 0.9 * F, padL: padL, ekvval: 1 };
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
      [['3n och 3 går att dela']],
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
      [['3 gånger ett heltal går']],
      [['alltid att dela med 3.']]
    ]);
    y += 3.4 * F;
    T.str('Går alltid att dela med 3', padL, y);
    T.stepEnd();
    return { acts: acts, contentW: 620, lastBase: y + 0.9 * F, padL: padL };
  });

  /* ===== slut etapp 9 ===== */
  /* ===== ma1a-6.1 till 6.4 (etapp 10) ===== */
  /* Tabellerna för ma1a-6.1 och 6.2 är genererade tillsammans med textlösningarna (samma tal). */
  var AVLAS = {
    standard: { pts: [[0, 0], [15, 3], [20, 3], [30, 7]], xmax: 30, xstep: 5, xl: 5, ymax: 7, ystep: 1, yl: 1, xv: 't', yv: 's', xu: 'min', yu: 'km', a: [10, 2], b: [25, 5], c: [15, 20], ra: 's=2 km', rb: 't=25 min', sa: 'Svar: 2 km', sb: 'Svar: Efter 25 minuter', sc: 'Svar: Hon står still' },
    barn: { pts: [[0, 0], [2, 8], [3, 8], [6, 14]], xmax: 6, xstep: 1, xl: 1, ymax: 14, ystep: 2, yl: 2, xv: 't', yv: 's', xu: 'h', yu: 'km', a: [1, 4], b: [5, 12], c: [2, 3], ra: 's=4 km', rb: 't=5 h', sa: 'Svar: 4 km', sb: 'Svar: Efter 5 timmar', sc: 'Svar: Gruppen står still' },
    bygg: { pts: [[0, 0], [2, 24], [3, 24], [6, 42]], xmax: 6, xstep: 1, xl: 1, ymax: 42, ystep: 6, yl: 6, xv: 't', yv: 'V', xu: 'h', yu: 'm^3', a: [1, 12], b: [5, 36], c: [2, 3], ra: 'V=12 m^3', rb: 't=5 h', sa: 'Svar: 12 m^3', sb: 'Svar: Efter 5 timmar', sc: 'Svar: Ingen betong pumpas in' },
    el: { pts: [[0, 0], [2, 20], [4, 20], [7, 50]], xmax: 7, xstep: 1, xl: 1, ymax: 50, ystep: 10, yl: 10, xv: 't', yv: 'E', xu: 'h', yu: 'kWh', a: [1, 10], b: [6, 40], c: [2, 4], ra: 'E=10 kWh', rb: 't=6 h', sa: 'Svar: 10 kWh', sb: 'Svar: Efter 6 timmar', sc: 'Svar: Laddningen är pausad' },
    fordon: { pts: [[0, 0], [4, 320], [5, 320], [8, 560]], xmax: 8, xstep: 1, xl: 1, ymax: 560, ystep: 80, yl: 80, xv: 't', yv: 's', xu: 'h', yu: 'km', a: [2, 160], b: [6, 400], c: [4, 5], ra: 's=160 km', rb: 't=6 h', sa: 'Svar: 160 km', sb: 'Svar: Efter 6 timmar', sc: 'Svar: Lastbilen står still' },
    frisor: { pts: [[0, 0], [3, 3000], [4, 3000], [6, 7000]], xmax: 6, xstep: 1, xl: 1, ymax: 7000, ystep: 1000, yl: 1000, xv: 't', yv: 'K', xu: 'h', yu: 'kr', a: [2, 2000], b: [5, 5000], c: [3, 4], ra: 'K=2 000 kr', rb: 't=5 h', sa: 'Svar: 2 000 kr', sb: 'Svar: Efter 5 timmar', sc: 'Svar: Ingen kund betalar' },
    handel: { pts: [[0, 0], [3, 30], [4, 30], [6, 70]], xmax: 6, xstep: 1, xl: 1, ymax: 70, ystep: 10, yl: 10, xv: 't', yv: 'n', xu: 'h', yu: 'st', a: [2, 20], b: [5, 50], c: [3, 4], ra: 'n=20 st', rb: 't=5 h', sa: 'Svar: 20 st', sb: 'Svar: Efter 5 timmar', sc: 'Svar: Inga varor säljs' },
    hotell: { pts: [[0, 0], [3, 24], [4, 24], [6, 40]], xmax: 6, xstep: 1, xl: 1, ymax: 40, ystep: 8, yl: 8, xv: 't', yv: 'n', xu: 'h', yu: 'st', a: [2, 16], b: [5, 32], c: [3, 4], ra: 'n=16 st', rb: 't=5 h', sa: 'Svar: 16 rum', sb: 'Svar: Efter 5 timmar', sc: 'Svar: Inga rum städas' },
    industri: { pts: [[0, 0], [2, 2000], [3, 2000], [6, 5000]], xmax: 6, xstep: 1, xl: 1, ymax: 5000, ystep: 1000, yl: 1000, xv: 't', yv: 'n', xu: 'h', yu: 'st', a: [1, 1000], b: [5, 4000], c: [2, 3], ra: 'n=1 000 st', rb: 't=5 h', sa: 'Svar: 1 000 st', sb: 'Svar: Efter 5 timmar', sc: 'Svar: Inga skruvar tillverkas' },
    natur: { pts: [[0, 0], [4, 8], [5, 8], [8, 14]], xmax: 8, xstep: 1, xl: 1, ymax: 14, ystep: 2, yl: 2, xv: 't', yv: 'A', xu: 'h', yu: 'ha', a: [2, 4], b: [6, 10], c: [4, 5], ra: 'A=4 ha', rb: 't=6 h', sa: 'Svar: 4 ha', sb: 'Svar: Efter 6 timmar', sc: 'Svar: Ingenting plöjs' },
    restaurang: { pts: [[0, 0], [2, 200], [3, 200], [6, 350]], xmax: 6, xstep: 1, xl: 1, ymax: 350, ystep: 50, yl: 50, xv: 't', yv: 'n', xu: 'h', yu: 'st', a: [1, 100], b: [5, 300], c: [2, 3], ra: 'n=100 st', rb: 't=5 h', sa: 'Svar: 100 st', sb: 'Svar: Efter 5 timmar', sc: 'Svar: Inga bullar blir klara' },
    vvs: { pts: [[0, 0], [15, 60], [20, 60], [30, 140]], xmax: 30, xstep: 5, xl: 5, ymax: 140, ystep: 20, yl: 20, xv: 't', yv: 'V', xu: 'min', yu: 'liter', a: [10, 40], b: [25, 100], c: [15, 20], ra: 'V=40 liter', rb: 't=25 min', sa: 'Svar: 40 liter', sb: 'Svar: Efter 25 minuter', sc: 'Svar: Inget vatten fylls på' },
    vard: { pts: [[0, 0], [2, 200], [3, 200], [5, 600]], xmax: 5, xstep: 1, xl: 1, ymax: 600, ystep: 100, yl: 100, xv: 't', yv: 'V', xu: 'h', yu: 'ml', a: [1, 100], b: [4, 400], c: [2, 3], ra: 'V=100 ml', rb: 't=4 h', sa: 'Svar: 100 ml', sb: 'Svar: Efter 4 timmar', sc: 'Svar: Patienten får ingen vätska' }
  };
  var FUNKTION = {
    standard: { a: 50, b: 20, xs: [0, 1, 2, 3, 4], ys: [50, 70, 90, 110, 130], xstepT: 0.5, ystep: 10, ymax: 140, yl: 20, xu: 'min', yu: 'l', per: 'minut', f: 'y=50+20x' },
    barn: { a: 400, b: 200, xs: [0, 1, 2, 3, 4], ys: [400, 600, 800, 1000, 1200], xstepT: 0.5, ystep: 100, ymax: 1300, yl: 200, xu: 'veckor', yu: 'kr', per: 'vecka', f: 'y=400+200x' },
    bygg: { a: 40, b: 20, xs: [0, 1, 2, 3, 4], ys: [40, 60, 80, 100, 120], xstepT: 0.5, ystep: 10, ymax: 130, yl: 20, xu: 'h', yu: 'cm', per: 'timme', f: 'y=40+20x' },
    el: { a: 4, b: 2, xs: [0, 1, 2, 3, 4], ys: [4, 6, 8, 10, 12], xstepT: 0.5, ystep: 1, ymax: 13, yl: 2, xu: 'h', yu: 'kWh', per: 'timme', f: 'y=4+2x' },
    fordon: { a: 160, b: 80, xs: [0, 1, 2, 3, 4], ys: [160, 240, 320, 400, 480], xstepT: 0.5, ystep: 40, ymax: 520, yl: 80, xu: 'h', yu: 'km', per: 'timme', f: 'y=160+80x' },
    frisor: { a: 300, b: 50, xs: [0, 1, 2, 3, 4], ys: [300, 350, 400, 450, 500], xstepT: 0.5, ystep: 50, ymax: 550, yl: 100, xu: 'veckor', yu: 'st', per: 'vecka', f: 'y=300+50x' },
    handel: { a: 60, b: 20, xs: [0, 1, 2, 3, 4], ys: [60, 80, 100, 120, 140], xstepT: 0.5, ystep: 20, ymax: 160, yl: 20, xu: 'h', yu: 'st', per: 'timme', f: 'y=60+20x' },
    hotell: { a: 40, b: 10, xs: [0, 1, 2, 3, 4], ys: [40, 50, 60, 70, 80], xstepT: 0.5, ystep: 10, ymax: 90, yl: 10, xu: 'dagar', yu: 'st', per: 'dag', f: 'y=40+10x' },
    industri: { a: 200, b: 100, xs: [0, 1, 2, 3, 4], ys: [200, 300, 400, 500, 600], xstepT: 0.5, ystep: 50, ymax: 650, yl: 100, xu: 'h', yu: '°C', per: 'timme', f: 'y=200+100x' },
    natur: { a: 6, b: 3, xs: [0, 1, 2, 3, 4], ys: [6, 9, 12, 15, 18], xstepT: 0.5, ystep: 3, ymax: 21, yl: 3, xu: 'h', yu: 'm^3', per: 'timme', f: 'y=6+3x' },
    restaurang: { a: 30, b: 15, xs: [0, 1, 2, 3, 4], ys: [30, 45, 60, 75, 90], xstepT: 0.5, ystep: 15, ymax: 105, yl: 15, xu: 'h', yu: 'st', per: 'timme', f: 'y=30+15x' },
    vvs: { a: 100, b: 50, xs: [0, 1, 2, 3, 4], ys: [100, 150, 200, 250, 300], xstepT: 0.5, ystep: 50, ymax: 350, yl: 50, xu: 'h', yu: 'm', per: 'timme', f: 'y=100+50x' },
    vard: { a: 300, b: 100, xs: [0, 1, 2, 3, 4], ys: [300, 400, 500, 600, 700], xstepT: 0.5, ystep: 100, ymax: 800, yl: 100, xu: 'h', yu: 'ml', per: 'timme', f: 'y=300+100x' }
  };

  /* Tabellerna för ma1a-6.3 och 6.4 är genererade tillsammans med textlösningarna (samma tal). */
  var GRAFISK = {
    standard: { F: 'h', xv: 't', xu: 's', yu: 'm', s: 1, K: 5, xa: 1, ya: 25, yb: 40, x1: 2, x2: 4, sa: ['Svar: h(1)=25.', 'Efter 1 sekund är bollen', '25 m över marken.'], sb: ['Svar: t_1=2 och t_2=4.', 'Bollen är 40 m över marken', 'efter 2 sekunder och 4 sekunder.'] },
    barn: { F: 'G', xv: 't', xu: 'h', yu: 'st', s: 1, K: 5, xa: 1, ya: 25, yb: 40, x1: 2, x2: 4, sa: ['Svar: G(1)=25.', 'Klockan 16 är det 25 ungdomar', 'på fritidsgården.'], sb: ['Svar: t_1=2 och t_2=4.', 'Klockan 17 och klockan 19 är det', '40 ungdomar på fritidsgården.'] },
    bygg: { F: 'A', xv: 't', xu: 'månader', yu: 'st', s: 2, K: 4, xa: 2, ya: 20, yb: 32, x1: 4, x2: 8, sa: ['Svar: A(2)=20.', 'Efter 2 månader arbetar', '20 personer på bygget.'], sb: ['Svar: t_1=4 och t_2=8.', 'Efter 4 månader och efter 8 månader', 'arbetar 32 personer på bygget.'] },
    el: { F: 'P', xv: 't', xu: 'h', yu: 'kW', s: 2, K: 1, xa: 2, ya: 5, yb: 8, x1: 4, x2: 8, sa: ['Svar: P(2)=5.', 'Klockan 8 ger solcellerna', 'effekten 5 kW.'], sb: ['Svar: t_1=4 och t_2=8.', 'Klockan 10 och klockan 14 ger', 'solcellerna effekten 8 kW.'] },
    fordon: { F: 'D', xv: 't', xu: 'veckor', yu: 'st', s: 1, K: 4, xa: 1, ya: 20, yb: 32, x1: 2, x2: 4, sa: ['Svar: D(1)=20.', 'Efter 1 vecka gör verkstaden', '20 däckbyten per dag.'], sb: ['Svar: t_1=2 och t_2=4.', 'Efter 2 veckor och efter 4 veckor', 'gör verkstaden 32 däckbyten', 'per dag.'] },
    frisor: { F: 'K', xv: 't', xu: 'h', yu: 'st', s: 1, K: 1, xa: 1, ya: 5, yb: 8, x1: 2, x2: 4, sa: ['Svar: K(1)=5.', 'Klockan 11 är det 5 kunder', 'i salongen.'], sb: ['Svar: t_1=2 och t_2=4.', 'Klockan 12 och klockan 14 är det', '8 kunder i salongen.'] },
    handel: { F: 'S', xv: 't', xu: 'veckor', yu: 'st', s: 3, K: 20, xa: 3, ya: 100, yb: 160, x1: 6, x2: 12, sa: ['Svar: S(3)=100.', 'Efter 3 veckor säljs', '100 säckar per vecka.'], sb: ['Svar: t_1=6 och t_2=12.', 'Efter 6 veckor och efter 12 veckor', 'säljs 160 säckar per vecka.'] },
    hotell: { F: 'C', xv: 't', xu: 'veckor', yu: 'st', s: 2, K: 20, xa: 2, ya: 100, yb: 160, x1: 4, x2: 8, sa: ['Svar: C(2)=100.', 'Efter 2 veckor bor', '100 gäster på campingen.'], sb: ['Svar: t_1=4 och t_2=8.', 'Efter 4 veckor och efter 8 veckor', 'bor 160 gäster på campingen.'] },
    industri: { F: 'h', xv: 't', xu: 's', yu: 'cm', s: 1, K: 10, xa: 1, ya: 50, yb: 80, x1: 2, x2: 4, sa: ['Svar: h(1)=50.', 'Efter 1 sekund är detaljen', '50 cm över banden.'], sb: ['Svar: t_1=2 och t_2=4.', 'Efter 2 sekunder och 4 sekunder', 'är detaljen 80 cm över banden.'] },
    natur: { F: 'G', xv: 't', xu: 'veckor', yu: 'kg', s: 4, K: 10, xa: 4, ya: 50, yb: 80, x1: 8, x2: 16, sa: ['Svar: G(4)=50.', 'Efter 4 veckor växer det 50 kg gräs', 'per hektar och dygn.'], sb: ['Svar: t_1=8 och t_2=16.', 'Efter 8 veckor och efter 16 veckor', 'växer det 80 kg gräs per hektar', 'och dygn.'] },
    restaurang: { F: 'G', xv: 't', xu: 'h', yu: 'st', s: 1, K: 10, xa: 1, ya: 50, yb: 80, x1: 2, x2: 4, sa: ['Svar: G(1)=50.', 'Klockan 18 är det 50 gäster', 'på restaurangen.'], sb: ['Svar: t_1=2 och t_2=4.', 'Klockan 19 och klockan 21 är det', '80 gäster på restaurangen.'] },
    vvs: { F: 'V', xv: 't', xu: 'h', yu: 'l', s: 1, K: 100, xa: 1, ya: 500, yb: 800, x1: 2, x2: 4, sa: ['Svar: V(1)=500.', 'Klockan 17 används 500 liter', 'varmvatten per timme.'], sb: ['Svar: t_1=2 och t_2=4.', 'Klockan 18 och klockan 20 används', '800 liter varmvatten per timme.'] },
    vard: { F: 'C', xv: 't', xu: 'h', yu: 'mg/l', s: 1, K: 1, xa: 1, ya: 5, yb: 8, x1: 2, x2: 4, sa: ['Svar: C(1)=5.', 'Efter 1 timme finns det', '5 mg/l läkemedel i blodet.'], sb: ['Svar: t_1=2 och t_2=4.', 'Efter 2 timmar och efter 4 timmar', 'finns det 8 mg/l läkemedel i blodet.'] }
  };
  var PROPORTION = {
    standard: { x1: '250', y1: '37,5', k: '0,15', x3: '400', y3: '60', y4: '45', x4: '300', ku: 'kr/g', sc: 'Svar: 60 kr', sd: 'Svar: 300 g' },
    barn: { x1: '8', y1: '360', k: '45', x3: '22', y3: '990', y4: '675', x4: '15', ku: 'kr/barn', sc: 'Svar: 990 kr', sd: 'Svar: 15 barn' },
    bygg: { x1: '12', y1: '30', k: '2,5', x3: '18', y3: '45', y4: '75', x4: '30', ku: 'kg/m^2', sc: 'Svar: 45 kg', sd: 'Svar: 30 m^2' },
    el: { x1: '2,5', y1: '7,5', k: '3', x3: '8', y3: '24', y4: '18', x4: '6', ku: 'kWh/h', sc: 'Svar: 24 kWh', sd: 'Svar: 6 timmar' },
    fordon: { x1: '300', y1: '105', k: '0,35', x3: '840', y3: '294', y4: '175', x4: '500', ku: 'l/km', sc: 'Svar: 294 l', sd: 'Svar: 500 km' },
    frisor: { x1: '5', y1: '6', k: '1,2', x3: '8', y3: '9,6', y4: '18', x4: '15', ku: 'cm/månad', sc: 'Svar: 9,6 cm', sd: 'Svar: 15 månader' },
    handel: { x1: '0,4', y1: '76', k: '190', x3: '1,3', y3: '247', y4: '57', x4: '0,3', ku: 'kr/kg', sc: 'Svar: 247 kr', sd: 'Svar: 0,3 kg' },
    hotell: { x1: '150', y1: '1 710', k: '11,4', x3: '400', y3: '4 560', y4: '2 280', x4: '200', ku: 'kr/euro', sc: 'Svar: 4 560 kr', sd: 'Svar: 200 euro' },
    industri: { x1: '2,5', y1: '330', k: '132', x3: '7,5', y3: '990', y4: '528', x4: '4', ku: 'st/h', sc: 'Svar: 990 st', sd: 'Svar: 4 timmar' },
    natur: { x1: '3', y1: '540', k: '180', x3: '8,5', y3: '1 530', y4: '1 260', x4: '7', ku: 'kg/ha', sc: 'Svar: 1 530 kg', sd: 'Svar: 7 hektar' },
    restaurang: { x1: '12', y1: '2,4', k: '0,2', x3: '70', y3: '14', y4: '9', x4: '45', ku: 'kg/portion', sc: 'Svar: 14 kg', sd: 'Svar: 45 portioner' },
    vvs: { x1: '2,5', y1: '30', k: '12', x3: '8', y3: '96', y4: '150', x4: '12,5', ku: 'l/min', sc: 'Svar: 96 l', sd: 'Svar: 12,5 minuter' },
    vard: { x1: '12', y1: '180', k: '15', x3: '18', y3: '270', y4: '225', x4: '15', ku: 'mg/kg', sc: 'Svar: 270 mg', sd: 'Svar: 15 kg' }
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
      xmin: o.xmin || 0, xmax: o.xmax, ymin: o.ymin || 0, ymax: o.ymax, xlab: o.xlab, ylab: o.ylab,
      xenh: o.xenh, yenh: o.yenh });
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
    var A = V.mkAxes(T, F, { ox: 189, oy: 324, u: 27, xmin: -5, xmax: 5, ymin: -5, ymax: 5, xenh: ' ' });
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
    y = k6svarRader(T, ['Svar: A (4, 3), B (−3, 2),', 'C (−2, −3) och D (0, −4)'], padL, y, F);
    return { acts: acts, contentW: 660, lastBase: y + 0.9 * F, padL: padL };
  });

  /* -------- läs av en graf (ma1a-6.1 ex 2). 13 varianter, figuren given. */
  window.HANDSKRIFT.registrera('ma1a-avlasgraf', function (cfg, F) {
    var d = variant(AVLAS, cfg);
    var T = V.mathTools(F), acts = T.acts, padL = T.padL, y;
    var tanke = V.mkTanke(T);
    var ny = Math.round(d.ymax / d.ystep);
    var A = k6axlar(T, F, { oy: k6oy(ny), xsc: d.xstep, ysc: d.ystep, xmax: d.xmax, ymax: d.ymax,
      xlab: d.xv, ylab: d.yv, xt: k6steg(d.xl, d.xmax, d.xl), yt: k6steg(d.yl, d.ymax, d.yl),
      xenh: d.xu, yenh: d.yu });
    V.forritad(T, function () {
      A.rita();
      /* styckvis rät graf: varje del dras rak, utan avrundade hörn */
      for (var i = 0; i + 1 < d.pts.length; i++)
        A.rule([A.X(d.pts[i][0]), A.Y(d.pts[i][1])], [A.X(d.pts[i + 1][0]), A.Y(d.pts[i + 1][1])], V.BLUE);
    });
    var gb = A.oy + 1.9 * F;
    tanke(gb, [
      [['Från ' + d.xv + '=' + V.tusen(d.a[0]) + ' går jag rakt']],
      [['upp till grafen och sedan']],
      [['vågrätt in till ' + d.yv + '-axeln.']]
    ], 0);
    A.guides(d.a[0], d.a[1]);
    T.pause(200);
    y = gb + 2.0 * F;
    T.str('a)', padL, y);
    y += 2.2 * F;
    T.str(d.ra, padL, y);
    T.stepEnd();
    y += 2.2 * F;
    k1svar(T, d.sa, padL, y);

    tanke(y, [
      [['Nu är ' + d.yv + '=' + V.tusen(d.b[1]) + ' känt. Jag går']],
      [['vågrätt in till grafen och']],
      [['sedan rakt ned.']]
    ]);
    A.guides(d.b[0], d.b[1]);
    T.pause(200);
    y += 3.0 * F;
    T.str('b)', padL, y);
    y += 2.2 * F;
    T.str(d.rb, padL, y);
    T.stepEnd();
    y += 2.2 * F;
    k1svar(T, d.sb, padL, y);

    var niva = d.pts.filter(function (p) { return p[0] === d.c[0]; })[0][1];
    tanke(y, [
      [['Här är grafen vågrät:']],
      [[d.yv + ' ändras inte fast tiden går.']]
    ]);
    k6ring(T, A, d.c[0], d.c[1], niva);
    T.pause(200);
    y += 3.0 * F;
    T.str('c)', padL, y);
    y += 2.2 * F;
    T.str('Grafen är vågrät', padL, y);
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
    k1rubrik(T, 'Fortare sist än först: brantare sist', padL, y, F);
    T.str('B är brantare sist, C är flackare', padL, y);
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
      [['Startvärdet är ' + V.tusen(d.a) + '.']],
      [['Varje ' + d.per + ' ökar y med ' + V.tusen(d.b) + ',']],
      [['alltså ' + V.tusen(d.b) + ' gånger x.']]
    ], 0);
    y = 200;
    xx = T.str('a) ', padL, y);
    T.str(d.f, xx, y);
    T.stepEnd();
    y += 2.2 * F;
    k1svar(T, 'Svar: ' + d.f, padL, y);

    tanke(y, [
      [['b) Jag sätter in x från 0 till 4']],
      [['i formeln, ett i taget.']]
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
      xenh: d.xu, yenh: d.yu });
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
      xlab: 'klockslag', ylab: 'T', xt: k6steg(3, 18, 3), yt: k6steg(2, 18, 2), yenh: '°C' });
    T.str('a)', padL, 130);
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
   * f = K·(x/s)·(6 − x/s), samma funktion som uppgiftens figur. */
  window.HANDSKRIFT.registrera('ma1a-grafisk', function (cfg, F) {
    var d = variant(GRAFISK, cfg);
    var T = V.mathTools(F), acts = T.acts, padL = T.padL, y;
    var tanke = V.mkTanke(T);
    var fn = function (x) { return d.K * (x / d.s) * (6 - x / d.s); };
    T.str('a)', padL, 130);
    T.stepEnd();
    var A = k6axlar(T, F, { oy: k6oy(10), xsc: d.s / 2, ysc: d.K, xmax: 6 * d.s, ymax: 10 * d.K,
      xlab: d.xv, ylab: d.F + '(' + d.xv + ')', xt: k6steg(d.s, 6 * d.s, d.s), yt: k6steg(d.K, 10 * d.K, d.K),
      xenh: d.xu, yenh: d.yu });
    V.forritad(T, function () {
      A.rita();
      A.curve(fn, 0, 6 * d.s, V.BLUE);
    });
    var gb = A.oy + 1.9 * F;
    tanke(gb, [
      [['a) ' + d.F + '(' + d.xa + ') är grafens höjd']],
      [['när ' + d.xv + '=' + d.xa + '.']]
    ], 0);
    A.guides(d.xa, d.ya);
    A.dot(d.xa, d.ya, V.BLUE);
    T.stepEnd();
    y = k6svarRader(T, d.sa, padL, gb + 2.0 * F, F);
    tanke(y, [
      [['b) Från ' + V.tusen(d.yb) + ' vågrätt in mot grafen.']],
      [['Linjen träffar grafen två gånger.']]
    ]);
    A.guides(d.x2, d.yb);
    A.guides(d.x1, d.yb);
    /* den vågräta linjen är redan ritad: bara den lodräta behövs här */
    acts.splice(acts.length - 4, 4);
    A.dot(d.x1, d.yb, V.BLUE);
    A.dot(d.x2, d.yb, V.BLUE);
    T.stepEnd();
    y += 3.4 * F;
    T.str('b)', padL, y);
    y = k6svarRader(T, d.sb, padL, y + 2.0 * F, F);
    return { acts: acts, contentW: 660, lastBase: y + 0.9 * F, padL: padL };
  });

  /* -------- tröjor med tryck (ma1a-6.3 ex 3). Båda redovisningslägena. */
  window.HANDSKRIFT.registrera('ma1a-lokalkost', function (cfg, F) {
    var T = V.mathTools(F), acts = T.acts, padL = T.padL, y;
    var tanke = V.mkTanke(T), vagg = !!cfg.vagg, ekvOp = V.mkEkvOp(T, vagg);
    tanke(20, [
      [['K(40): sätt in 40 i stället']],
      [['för x.']]
    ], 0);
    y = 250;
    T.str('a) K(40)=600+85·40', padL, y);
    T.stepEnd();
    y += 2.4 * F;
    T.str('K(40)=600+3 400=4 000', padL, y);
    T.stepEnd();
    y += 2.2 * F;
    y = k6svarRader(T, ['Svar: K(40)=4 000.', 'Det kostar 4 000 kr', 'att beställa 40 tröjor.'], padL, y, F);
    tanke(y, [
      [['20 är antalet tröjor, och']],
      [['2 300 är kostnaden i kronor.']]
    ]);
    y += 3.4 * F;
    T.str('b) K(20)=2 300', padL, y);
    T.stepEnd();
    y += 2.2 * F;
    y = k6svarRader(T, ['Svar: Det kostar 2 300 kr', 'att beställa 20 tröjor.'], padL, y, F);
    tanke(y, [
      [['c) Nu är kostnaden känd och']],
      [['x söks: en ekvation.']]
    ]);
    y += 3.6 * F;
    k1rubrik(T, 'c) K(x)=4 850 betyder att', padL, y, F);
    var xw = padL + T.adv('600+85x=4 850') + 0.9 * F;
    T.str('600+85x=4 850', padL, y);
    T.stepEnd();
    y = ekvOp(y, '-600', xw, '600+85x=4 850');
    T.str('85x=4 250', padL, y);
    T.stepEnd();
    y = ekvOp(y, '/85', xw, '85x=4 250');
    T.str('x=50', padL, y);
    T.stepEnd();
    y += 2.4 * F;
    y = k6svarRader(T, ['Svar: x=50. För 4 850 kr', 'får klassen 50 tröjor.'], padL, y, F);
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
      [['Jag delar y med x i varje']],
      [['kolumn. Blir det samma tal']],
      [['varje gång?']]
    ], 0);
    y = 230;
    k1rubrik(T, 'y delat med x', padL + T.adv('a) '), y - 0.5 * F, F);
    xx = T.str('a) ', padL, y);
    k6kvoter(T, [['8', '2', '4'], ['16', '4', '4'], ['24', '6', '4'], ['32', '8', '4']], xx, y);
    y += 2.6 * F;
    T.str('Samma tal varje gång: k=4', padL, y);
    T.stepEnd();
    y += 2.4 * F;
    k1svar(T, 'Svar: Ja, y=4x', padL, y);
    tanke(y, [
      [['Jag börjar med de två']],
      [['första kolumnerna.']]
    ]);
    y += 4.0 * F;
    k1rubrik(T, 'y delat med x', padL + T.adv('b) '), y - 0.5 * F, F);
    xx = T.str('b) ', padL, y);
    k6kvoter(T, [['8', '2', '4'], ['14', '4', '3,5']], xx, y);
    y += 2.6 * F;
    T.str('Olika tal', padL, y);
    T.stepEnd();
    y += 2.4 * F;
    y = k6svarRader(T, ['Svar: Nej, y är inte proportionell', 'mot x'], padL, y, F);
    return { acts: acts, contentW: 620, lastBase: y + 0.9 * F, padL: padL };
  });

  /* -------- från ett par till en formel (ma1a-6.4 ex 2). 13 varianter. */
  window.HANDSKRIFT.registrera('ma1a-prop', function (cfg, F) {
    var d = variant(PROPORTION, cfg);
    var T = V.mathTools(F), acts = T.acts, padL = T.padL, y, xx;
    var tanke = V.mkTanke(T), vagg = !!cfg.vagg, ekvOp = V.mkEkvOp(T, vagg);
    var ekv = 'd) ' + d.y4 + '=' + d.k + 'x';
    tanke(20, [
      [['Jag delar y med x för']],
      [['det kända paret.']]
    ], 0);
    y = 240;
    k1rubrik(T, 'y delat med x', padL + T.adv('a) '), y - 0.5 * F, F);
    xx = T.str('a) k=', padL, y);
    xx = T.fracH(d.y1, d.x1, xx, y);
    T.str('=' + d.k, xx, y);
    T.stepEnd();
    y += 2.6 * F;
    k1svar(T, 'Svar: k=' + d.k + ' ' + d.ku, padL, y);
    tanke(y, [
      [['En proportionalitet']],
      [['skrivs y=k·x.']]
    ]);
    y += 3.0 * F;
    T.str('b) y=' + d.k + 'x', padL, y);
    T.stepEnd();
    y += 2.2 * F;
    k1svar(T, 'Svar: y=' + d.k + 'x', padL, y);
    tanke(y, [
      [['x är känt. Jag sätter in']],
      [['x=' + d.x3 + ' i formeln y=' + d.k + 'x.']]
    ]);
    y += 3.0 * F;
    T.str('c) y=' + d.k + '·' + d.x3 + '=' + d.y3, padL, y);
    T.stepEnd();
    y += 2.2 * F;
    k1svar(T, d.sc, padL, y);
    tanke(y, [
      [['Nu är y känt. Jag sätter in']],
      [['y=' + d.y4 + ' och löser ekvationen.']]
    ]);
    y += 3.4 * F;
    T.str(ekv, padL, y);
    T.stepEnd();
    y = ekvOp(y, '/' + d.k, padL + T.adv(ekv) + 0.9 * F, function (yy) {
      var x2 = T.fracH(d.y4, d.k, padL, yy, null, V.BLUE);
      x2 = T.str('=', x2, yy);
      T.fracH(d.k + 'x', d.k, x2, yy, null, V.BLUE);
    }, { dy: 3.0, dyRes: 2.9 });
    T.str(d.x4 + '=x', padL, y);
    T.stepEnd();
    y += 3.2 * F;
    k1rubrik(T, 'Kontroll', padL, y, F);
    T.str(d.k + '·' + d.x4 + '=' + d.y4, padL, y);
    T.stepEnd();
    y += 2.4 * F;
    k1svar(T, d.sd, padL, y);
    return { acts: acts, contentW: 620, lastBase: y + 0.9 * F, padL: padL, ekvval: 1 };
  });

  /* -------- läs av proportionaliteten (ma1a-6.4 ex 3). Ingen variant.
   * Grafen (y = 25x för 0 ≤ x ≤ 8) står i uppgiften och är given. */
  window.HANDSKRIFT.registrera('ma1a-propgraf', function (cfg, F) {
    var T = V.mathTools(F), acts = T.acts, padL = T.padL, y, xx;
    var tanke = V.mkTanke(T);
    var A = k6axlar(T, F, { oy: k6oy(8), xsc: 1, ysc: 25, xmax: 8, ymax: 200,
      xlab: 'x', ylab: 'y', xt: k6steg(1, 7, 1), yt: k6steg(50, 200, 50), xenh: 'kg', yenh: 'kr' });
    V.forritad(T, function () {
      A.rita();
      A.rule([A.X(0), A.Y(0)], [A.X(8), A.Y(200)], V.BLUE);
    });
    var gb = A.oy + 1.9 * F;
    tanke(gb, [
      [['Är linjen rät? Går den']],
      [['genom origo?']]
    ], 0);
    T.acts.push({ kind: 'stroke', pts: V.ringPts(A.X(0), A.Y(0), 12, 12), color: V.BLUE });
    T.pause(200);
    y = gb + 2.6 * F;
    T.str('a) Rät linje, 0 kg kostar 0 kr', padL, y);
    T.stepEnd();
    y += 2.2 * F;
    k1svar(T, 'Svar: En rät linje genom origo', padL, y);
    tanke(y, [
      [['Linjen går genom ett hörn']],
      [['i rutnätet: x=4 och y=100.']]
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
      [['12 kg finns inte i grafen.']],
      [['Jag räknar med formeln y=25x.']]
    ]);
    y += 3.0 * F;
    T.str('c) y=25·12=300', padL, y);
    T.stepEnd();
    y += 2.2 * F;
    k1svar(T, 'Svar: 300 kr', padL, y);
    return { acts: acts, contentW: 660, lastBase: y + 0.9 * F, padL: padL };
  });

  /* ===== slut etapp 10 ===== */
  /* ===== ma1a-6.5 till 6.7 (etapp 11) ===== */
  /* Tabellerna för ma1a-6.5 är genererade tillsammans med textlösningarna (samma tal). */
  var TVAPUNKT = {
    standard: { x1: '200', y1: '440', x2: '500', y2: '950', dx: '300', dy: '510', k: '1,7', p: '340', m: '100', f: 'y=1,7x+100', sa: 'Svar: 1,70 kr/kWh', sb: 'Svar: 100 kr' },
    barn: { x1: '12', y1: '1 620', x2: '20', y2: '2 260', dx: '8', dy: '640', k: '80', p: '960', m: '660', f: 'y=80x+660', sa: 'Svar: 80 kr per barn', sb: 'Svar: 660 kr' },
    bygg: { x1: '3', y1: '11 400', x2: '8', y2: '18 900', dx: '5', dy: '7 500', k: '1 500', p: '4 500', m: '6 900', f: 'y=1 500x+6 900', sa: 'Svar: 1 500 kr per vecka', sb: 'Svar: 6 900 kr' },
    el: { x1: '10', y1: '78 000', x2: '16', y2: '102 000', dx: '6', dy: '24 000', k: '4 000', p: '40 000', m: '38 000', f: 'y=4 000x+38 000', sa: 'Svar: 4 000 kr per panel', sb: 'Svar: 38 000 kr' },
    fordon: { x1: '8', y1: '6 900', x2: '15', y2: '11 800', dx: '7', dy: '4 900', k: '700', p: '5 600', m: '1 300', f: 'y=700x+1 300', sa: 'Svar: 700 kr per lektion', sb: 'Svar: 1 300 kr' },
    frisor: { x1: '3', y1: '4 050', x2: '7', y2: '8 250', dx: '4', dy: '4 200', k: '1 050', p: '3 150', m: '900', f: 'y=1 050x+900', sa: 'Svar: 1 050 kr per uppsättning', sb: 'Svar: 900 kr' },
    handel: { x1: '100', y1: '3 900', x2: '250', y2: '7 650', dx: '150', dy: '3 750', k: '25', p: '2 500', m: '1 400', f: 'y=25x+1 400', sa: 'Svar: 25 kr per kasse', sb: 'Svar: 1 400 kr' },
    hotell: { x1: '40', y1: '5 300', x2: '90', y2: '10 800', dx: '50', dy: '5 500', k: '110', p: '4 400', m: '900', f: 'y=110x+900', sa: 'Svar: 110 kr per bokning', sb: 'Svar: 900 kr' },
    industri: { x1: '8', y1: '2 640', x2: '20', y2: '5 040', dx: '12', dy: '2 400', k: '200', p: '1 600', m: '1 040', f: 'y=200x+1 040', sa: 'Svar: 200 kr/m^2', sb: 'Svar: 1 040 kr' },
    natur: { x1: '30', y1: '3 200', x2: '80', y2: '7 200', dx: '50', dy: '4 000', k: '80', p: '2 400', m: '800', f: 'y=80x+800', sa: 'Svar: 80 kr per bal', sb: 'Svar: 800 kr' },
    restaurang: { x1: '60', y1: '1 500', x2: '100', y2: '2 100', dx: '40', dy: '600', k: '15', p: '900', m: '600', f: 'y=15x+600', sa: 'Svar: 15 kr per portion', sb: 'Svar: 600 kr' },
    vvs: { x1: '120', y1: '41 000', x2: '180', y2: '59 000', dx: '60', dy: '18 000', k: '300', p: '36 000', m: '5 000', f: 'y=300x+5 000', sa: 'Svar: 300 kr/m', sb: 'Svar: 5 000 kr' },
    vard: { x1: '12', y1: '980', x2: '20', y2: '1 500', dx: '8', dy: '520', k: '65', p: '780', m: '200', f: 'y=65x+200', sa: 'Svar: 65 kr per matlåda', sb: 'Svar: 200 kr' }
  };
  var TARSLUT = {
    standard: { m: '640', k: '32', xb: '12', p: '384', yb: '256', n: '20', per: 'resa', sb: 'Svar: 256 kr', sc: 'Svar: Efter 20 resor' },
    barn: { m: '4 800', k: '300', xb: '6', p: '1 800', yb: '3 000', n: '16', per: 'vecka', sb: 'Svar: 3 000 kr', sc: 'Svar: Efter 16 veckor' },
    bygg: { m: '900', k: '12', xb: '55', p: '660', yb: '240', n: '75', per: 'timme', sb: 'Svar: 240 liter', sc: 'Svar: Efter 75 timmar' },
    el: { m: '60', k: '0,15', xb: '320', p: '48', yb: '12', n: '400', per: 'kilometer', sb: 'Svar: 12 kWh', sc: 'Svar: 400 km' },
    fordon: { m: '200', k: '2,5', xb: '30', p: '75', yb: '125', n: '80', per: 'bil', sb: 'Svar: 125 liter', sc: 'Svar: Efter 80 bilar' },
    frisor: { m: '1 000', k: '25', xb: '30', p: '750', yb: '250', n: '40', per: 'kund', sb: 'Svar: 250 ml', sc: 'Svar: Efter 40 kunder' },
    handel: { m: '480', k: '24', xb: '15', p: '360', yb: '120', n: '20', per: 'dag', sb: 'Svar: 120 förpackningar', sc: 'Svar: Efter 20 dagar' },
    hotell: { m: '1 200', k: '60', xb: '12', p: '720', yb: '480', n: '20', per: 'dag', sb: 'Svar: 480 flaskor', sc: 'Svar: Efter 20 dagar' },
    industri: { m: '1 500', k: '60', xb: '18', p: '1 080', yb: '420', n: '25', per: 'timme', sb: 'Svar: 420 kg', sc: 'Svar: Efter 25 timmar' },
    natur: { m: '18', k: '0,6', xb: '25', p: '15', yb: '3', n: '30', per: 'dag', sb: 'Svar: 3 ton', sc: 'Svar: Efter 30 dagar' },
    restaurang: { m: '25', k: '1,25', xb: '14', p: '17,5', yb: '7,5', n: '20', per: 'dag', sb: 'Svar: 7,5 kg', sc: 'Svar: Efter 20 dagar' },
    vvs: { m: '3 000', k: '20', xb: '110', p: '2 200', yb: '800', n: '150', per: 'dygn', sb: 'Svar: 800 liter', sc: 'Svar: Efter 150 dygn' },
    vard: { m: '1 000', k: '125', xb: '5', p: '625', yb: '375', n: '8', per: 'timme', sb: 'Svar: 375 ml', sc: 'Svar: Efter 8 timmar' }
  };

  /* Tabellerna för ma1a-6.6 och 6.7 är genererade tillsammans med textlösningarna (samma tal). */
  var EXPMODELL = {
    standard: { C: '8 400', a: '0,7', aRad: 'a=100 %-30 %=70 %=0,7', vb: '2 881', eqb: '≈', x1: 4, v1: '2 017', e1: '≈', x2: 5, v2: '1 412', e2: '≈', G: '2 000', t: 'år', o1: 'större än', o2: 'mindre än', sb: 'Svar: Cirka 2 881 kr', sc: 'Svar: Efter 5 år' },
    barn: { C: '3 200', a: '0,96', aRad: 'a=100 %-4 %=96 %=0,96', vb: '2 831', eqb: '≈', x1: 5, v1: '2 609', e1: '≈', x2: 6, v2: '2 505', e2: '≈', G: '2 600', t: 'år', o1: 'större än', o2: 'mindre än', sb: 'Svar: Cirka 2 831 barn', sc: 'Svar: Efter 6 år' },
    bygg: { C: '60', a: '0,88', aRad: 'a=100 %-12 %=88 %=0,88', vb: '40,9', eqb: '≈', x1: 5, v1: '31,7', e1: '≈', x2: 6, v2: '27,9', e2: '≈', G: '30', t: 'år', o1: 'större än', o2: 'mindre än', sb: 'Svar: Cirka 40,9 ton', sc: 'Svar: Efter 6 år' },
    el: { C: '75', a: '0,98', aRad: 'a=100 %-2 %=98 %=0,98', vb: '70,6', eqb: '≈', x1: 7, v1: '65,1', e1: '≈', x2: 8, v2: '63,8', e2: '≈', G: '65', t: 'år', o1: 'större än', o2: 'mindre än', sb: 'Svar: Cirka 70,6 kWh', sc: 'Svar: Efter 8 år' },
    fordon: { C: '120', a: '1,25', aRad: 'a=100 %+25 %=125 %=1,25', vb: '234', eqb: '≈', x1: 5, v1: '366', e1: '≈', x2: 6, v2: '458', e2: '≈', G: '400', t: 'år', o1: 'mindre än', o2: 'större än', sb: 'Svar: Cirka 234 elbilar', sc: 'Svar: Efter 6 år' },
    frisor: { C: '150', a: '1,12', aRad: 'a=100 %+12 %=112 %=1,12', vb: '211', eqb: '≈', x1: 6, v1: '296', e1: '≈', x2: 7, v2: '332', e2: '≈', G: '300', t: 'månader', o1: 'mindre än', o2: 'större än', sb: 'Svar: Cirka 211 bokningar', sc: 'Svar: Efter 7 månader' },
    handel: { C: '40 000', a: '1,09', aRad: 'a=100 %+9 %=109 %=1,09', vb: '51 801', eqb: '≈', x1: 6, v1: '67 084', e1: '≈', x2: 7, v2: '73 122', e2: '≈', G: '70 000', t: 'månader', o1: 'mindre än', o2: 'större än', sb: 'Svar: Cirka 51 801 kr', sc: 'Svar: Efter 7 månader' },
    hotell: { C: '200', a: '1,08', aRad: 'a=100 %+8 %=108 %=1,08', vb: '252', eqb: '≈', x1: 7, v1: '343', e1: '≈', x2: 8, v2: '370', e2: '≈', G: '350', t: 'månader', o1: 'mindre än', o2: 'större än', sb: 'Svar: Cirka 252 bokningar', sc: 'Svar: Efter 8 månader' },
    industri: { C: '120', a: '0,9', aRad: 'a=100 %-10 %=90 %=0,9', vb: '87,5', eqb: '≈', x1: 5, v1: '70,9', e1: '≈', x2: 6, v2: '63,8', e2: '≈', G: '70', t: 'år', o1: 'längre än', o2: 'kortare än', sb: 'Svar: Cirka 87,5 timmar', sc: 'Svar: Efter 6 år' },
    natur: { C: '120', a: '1,3', aRad: 'a=100 %+30 %=130 %=1,3', vb: '264', eqb: '≈', x1: 5, v1: '446', e1: '≈', x2: 6, v2: '579', e2: '≈', G: '500', t: 'år', o1: 'mindre än', o2: 'större än', sb: 'Svar: Cirka 264 vildsvin', sc: 'Svar: Efter 6 år' },
    restaurang: { C: '250', a: '1,1', aRad: 'a=100 %+10 %=110 %=1,1', vb: '333', eqb: '≈', x1: 7, v1: '487', e1: '≈', x2: 8, v2: '536', e2: '≈', G: '500', t: 'månader', o1: 'mindre än', o2: 'större än', sb: 'Svar: Cirka 333 beställningar', sc: 'Svar: Efter 8 månader' },
    vvs: { C: '80 000', a: '0,94', aRad: 'a=100 %-6 %=94 %=0,94', vb: '66 447', eqb: '≈', x1: 4, v1: '62 460', e1: '≈', x2: 5, v2: '58 712', e2: '≈', G: '60 000', t: 'år', o1: 'större än', o2: 'mindre än', sb: 'Svar: Cirka 66 447 m^3', sc: 'Svar: Efter 5 år' },
    vard: { C: '600', a: '1,07', aRad: 'a=100 %+7 %=107 %=1,07', vb: '735', eqb: '≈', x1: 7, v1: '963', e1: '≈', x2: 8, v2: '1 031', e2: '≈', G: '1 000', t: 'månader', o1: 'mindre än', o2: 'större än', sb: 'Svar: Cirka 735 videobesök', sc: 'Svar: Efter 8 månader' }
  };
  var MODELLER = {
    standard: { C: '30 000', d: '1 000', a: '1,03', aRad: 'a=100 %+3 %=103 %=1,03', A1: '33 000', B1: '32 782', e1: '≈', A2: '40 000', B2: '40 317', e2: '≈', sb: 'Svar: Jobb A', sc: 'Svar: Jobb B' },
    barn: { C: '80', d: '8', a: '1,08', aRad: 'a=100 %+8 %=108 %=1,08', A1: '104', B1: '101', e1: '≈', A2: '160', B2: '173', e2: '≈', sb: 'Svar: Prognos A', sc: 'Svar: Prognos B' },
    bygg: { C: '400', d: '22', a: '1,05', aRad: 'a=100 %+5 %=105 %=1,05', A1: '466', B1: '463', e1: '≈', A2: '620', B2: '652', e2: '≈', sb: 'Svar: Prognos A', sc: 'Svar: Prognos B' },
    el: { C: '400', d: '60', a: '1,12', aRad: 'a=100 %+12 %=112 %=1,12', A1: '580', B1: '562', e1: '≈', A2: '1 000', B2: '1 242', e2: '≈', sb: 'Svar: Prognos A', sc: 'Svar: Prognos B' },
    fordon: { C: '900', d: '60', a: '1,06', aRad: 'a=100 %+6 %=106 %=1,06', A1: '1 080', B1: '1 072', e1: '≈', A2: '1 500', B2: '1 612', e2: '≈', sb: 'Svar: Prognos A', sc: 'Svar: Prognos B' },
    frisor: { C: '200 000', d: '14 000', a: '1,06', aRad: 'a=100 %+6 %=106 %=1,06', A1: '242 000', B1: '238 203', e1: '≈', A2: '340 000', B2: '358 170', e2: '≈', sb: 'Svar: Prognos A', sc: 'Svar: Prognos B' },
    handel: { C: '5 000', d: '600', a: '1,1', aRad: 'a=100 %+10 %=110 %=1,1', A1: '6 800', B1: '6 655', e1: '=', A2: '11 000', B2: '12 969', e2: '≈', sb: 'Svar: Prognos A', sc: 'Svar: Prognos B' },
    hotell: { C: '8 000', d: '640', a: '1,07', aRad: 'a=100 %+7 %=107 %=1,07', A1: '9 920', B1: '9 800', e1: '≈', A2: '14 400', B2: '15 737', e2: '≈', sb: 'Svar: Prognos A', sc: 'Svar: Prognos B' },
    industri: { C: '3 000', d: '450', a: '1,12', aRad: 'a=100 %+12 %=112 %=1,12', A1: '4 350', B1: '4 215', e1: '≈', A2: '7 500', B2: '9 318', e2: '≈', sb: 'Svar: Prognos A', sc: 'Svar: Prognos B' },
    natur: { C: '200', d: '25', a: '1,1', aRad: 'a=100 %+10 %=110 %=1,1', A1: '275', B1: '266', e1: '≈', A2: '450', B2: '519', e2: '≈', sb: 'Svar: Prognos A', sc: 'Svar: Prognos B' },
    restaurang: { C: '1 500', d: '90', a: '1,05', aRad: 'a=100 %+5 %=105 %=1,05', A1: '1 770', B1: '1 736', e1: '≈', A2: '2 400', B2: '2 443', e2: '≈', sb: 'Svar: Prognos A', sc: 'Svar: Prognos B' },
    vvs: { C: '250', d: '20', a: '1,07', aRad: 'a=100 %+7 %=107 %=1,07', A1: '310', B1: '306', e1: '≈', A2: '450', B2: '492', e2: '≈', sb: 'Svar: Prognos A', sc: 'Svar: Prognos B' },
    vard: { C: '160', d: '18', a: '1,09', aRad: 'a=100 %+9 %=109 %=1,09', A1: '214', B1: '207', e1: '≈', A2: '340', B2: '379', e2: '≈', sb: 'Svar: Prognos A', sc: 'Svar: Prognos B' }
  };

  /* ======== Kapitel 6: linjära funktioner, exponentialfunktioner och
   * modeller (ma1a-6.5 till 6.7). Samma hjälpare som för 6.1–6.4. */

  /* -------- två värden → k, m och formel (ma1a-6.5 ex 1). 13 varianter. */
  window.HANDSKRIFT.registrera('ma1a-tvapunkt', function (cfg, F) {
    var d = variant(TVAPUNKT, cfg);
    var T = V.mathTools(F), acts = T.acts, padL = T.padL, y, xx;
    var tanke = V.mkTanke(T), vagg = !!cfg.vagg, ekvOp = V.mkEkvOp(T, vagg);
    var ekv = d.y1 + '=' + d.p + '+m';
    tanke(20, [
      [['Jag söker k: ändringen i y']],
      [['delat med ändringen i x.']]
    ], 0);
    y = 290;
    k1rubrik(T, 'Ändringen i y delat med ändringen i x', padL + T.adv('a) '), y - 0.5 * F, F);
    xx = T.str('a) k=', padL, y);
    T.fracH(d.y2 + '-' + d.y1, d.x2 + '-' + d.x1, xx, y);
    T.stepEnd();
    y += 3.0 * F;
    xx = T.str('k=', padL, y);
    xx = T.fracH(d.dy, d.dx, xx, y);
    T.str('=' + d.k, xx, y);
    T.stepEnd();
    y += 2.8 * F;
    k1svar(T, d.sa, padL, y);
    tanke(y, [
      [['Nu söker jag m. Jag sätter in']],
      [['x=' + d.x1 + ' och y=' + d.y1]],
      [['i y=' + d.k + 'x+m.']]
    ]);
    y += 3.6 * F;
    T.str('b) ' + d.y1 + '=' + d.k + '·' + d.x1 + '+m', padL, y);
    T.stepEnd();
    y += 2.4 * F;
    T.str(ekv, padL, y);
    T.stepEnd();
    y = ekvOp(y, '-' + d.p, padL + T.adv(ekv) + 0.9 * F, ekv);
    T.str(d.m + '=m', padL, y);
    T.stepEnd();
    y += 2.4 * F;
    k1svar(T, d.sb, padL, y);
    tanke(y, [
      [['Jag sätter in k och m']],
      [['i y=kx+m.']]
    ]);
    y += 3.6 * F;
    T.str('c) ' + d.f, padL, y);
    T.stepEnd();
    y += 2.2 * F;
    k1svar(T, 'Svar: ' + d.f, padL, y);
    return { acts: acts, contentW: 620, lastBase: y + 0.9 * F, padL: padL, ekvval: 1 };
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
      [['m är där linjen skär']],
      [['y-axeln.']]
    ], 0);
    var ring = { kind: 'stroke', pts: V.ringPts(A.X(0), A.Y(6), 12, 12), color: V.BLUE };
    T.acts.push(ring);
    T.pause(200);
    y = gb + 2.6 * F;
    T.str('a) m=6', padL, y);
    T.stepEnd();
    y += 2.2 * F;
    k1svar(T, 'Svar: m=6', padL, y);
    tanke(y, [
      [['Trappsteget går 1 steg åt höger']],
      [['och 2 steg nedåt.']]
    ]);
    T.acts.push({ kind: 'fade', ref: ring });
    A.stair(0, 6, 1, 4, '1', '-2', { pilar: true });
    T.pause(200);
    y += 3.4 * F;
    var xk = T.str('b) k=', padL, y);
    xk = T.fracH('-2', '1', xk, y);
    T.str('=-2', xk, y);
    T.stepEnd();
    y += 2.6 * F;
    k1svar(T, 'Svar: k=-2', padL, y);
    tanke(y, [
      [['Jag sätter in k och m']],
      [['i y=kx+m.']]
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
    var T = V.mathTools(F), acts = T.acts, padL = T.padL, y;
    var tanke = V.mkTanke(T), vagg = !!cfg.vagg, ekvOp = V.mkEkvOp(T, vagg);
    var f = 'y=' + d.m + '-' + d.k + 'x', e1 = '0=' + d.m + '-' + d.k + 'x', e2 = d.k + 'x=' + d.m;
    var xw = padL + T.adv('c) ' + e1) + 0.9 * F;
    tanke(20, [
      [['Startvärdet är ' + d.m + '. För']],
      [['varje ' + d.per + ' minskar y']],
      [['med ' + d.k + '.']]
    ], 0);
    y = 240;
    T.str('a) ' + f, padL, y);
    T.stepEnd();
    y += 2.2 * F;
    k1svar(T, 'Svar: ' + f, padL, y);
    tanke(y, [
      [['Jag sätter in x=' + d.xb]],
      [['i formeln.']]
    ]);
    y += 3.0 * F;
    T.str('b) y=' + d.m + '-' + d.k + '·' + d.xb, padL, y);
    T.stepEnd();
    y += 2.4 * F;
    T.str('y=' + d.m + '-' + d.p + '=' + d.yb, padL, y);
    T.stepEnd();
    y += 2.2 * F;
    k1svar(T, d.sb, padL, y);
    tanke(y, [
      [['När det är slut är y=0. Jag']],
      [['sätter in det och löser']],
      [['ekvationen.']]
    ]);
    y += 3.6 * F;
    T.str('c) ' + e1, padL, y);
    T.stepEnd();
    y = ekvOp(y, '+' + d.k + 'x', xw, e1);
    T.str(e2, padL, y);
    T.stepEnd();
    y = ekvOp(y, '/' + d.k, xw, function (yy) {
      var x2 = T.fracH(d.k + 'x', d.k, padL, yy, null, V.BLUE);
      x2 = T.str('=', x2, yy);
      T.fracH(d.m, d.k, x2, yy, null, V.BLUE);
    }, { dy: 3.0, dyRes: 2.9 });
    T.str('x=' + d.n, padL, y);
    T.stepEnd();
    y += 3.2 * F;
    k1rubrik(T, 'Kontroll', padL, y, F);
    T.str(d.k + '·' + d.n + '=' + d.m, padL, y);
    T.stepEnd();
    y += 2.4 * F;
    k1svar(T, d.sc, padL, y);
    return { acts: acts, contentW: 620, lastBase: y + 0.9 * F, padL: padL, ekvval: 1 };
  });

  /* -------- skriv en exponentialfunktion (ma1a-6.6 ex 1). Ingen variant. */
  window.HANDSKRIFT.registrera('ma1a-expformel', function (cfg, F) {
    var T = V.mathTools(F), acts = T.acts, padL = T.padL, y;
    var tanke = V.mkTanke(T);
    tanke(20, [
      [['a) Från början har jag alltid']],
      [['100 %. En ökning läggs till.']]
    ], 0);
    y = 200;
    [['a)', 'a=100 %+5 %=105 %=1,05', 'C=2 000', 'Svar: y=2 000·1,05^x'],
     ['b)', 'a=100 %-20 %=80 %=0,8', 'C=800', 'Svar: y=800·0,8^x']].forEach(function (r, i) {
      if (i) {
        tanke(y, [
          [['b) En minskning dras bort']],
          [['från 100 %.']]
        ]);
        y += 3.4 * F;
      }
      T.str(r[0], padL, y);
      y += 2.2 * F;
      T.str(r[1], padL, y);
      T.stepEnd();
      y += 2.2 * F;
      T.str(r[2], padL, y);
      T.stepEnd();
      y += 2.4 * F;
      k1svar(T, r[3], padL, y);
    });
    return { acts: acts, contentW: 620, lastBase: y + 0.9 * F, padL: padL };
  });

  /* -------- exponentiell modell (ma1a-6.6 ex 2). 13 varianter. */
  window.HANDSKRIFT.registrera('ma1a-expmodell', function (cfg, F) {
    var d = variant(EXPMODELL, cfg);
    var T = V.mathTools(F), acts = T.acts, padL = T.padL, y;
    var tanke = V.mkTanke(T);
    tanke(20, [
      [['a) Formeln är y=C·a^x. Jag']],
      [['behöver startvärdet C och']],
      [['förändringsfaktorn a.']]
    ], 0);
    y = 220;
    T.str('a)', padL, y);
    y += 2.2 * F;
    T.str('C=' + d.C, padL, y);
    T.stepEnd();
    y += 2.2 * F;
    T.str(d.aRad, padL, y);
    T.stepEnd();
    y += 2.4 * F;
    k1svar(T, 'Svar: y=' + d.C + '·' + d.a + '^x', padL, y);
    tanke(y, [
      [['b) Jag sätter in x=3.']]
    ]);
    y += 3.0 * F;
    T.str('b)', padL, y);
    y += 2.4 * F;
    T.str('y=' + d.C + '·' + d.a + '^3' + d.eqb + d.vb, padL, y);
    T.stepEnd();
    y += 2.2 * F;
    k1svar(T, d.sb, padL, y);
    tanke(y, [
      [['c) Jag prövar olika x tills']],
      [['jag har kommit förbi ' + d.G + '.']]
    ]);
    y += 3.6 * F;
    T.str('c)', padL, y);
    y += 2.4 * F;
    T.str('x=' + d.x1 + ': ' + d.C + '·' + d.a + upph(d.x1) + d.e1 + d.v1, padL, y);
    T.stepEnd();
    tanke(y, [
      [['Fortfarande ' + d.o1 + ' ' + d.G + ',']],
      [['så jag tar nästa x.']]
    ]);
    y += 3.6 * F;
    T.str('x=' + d.x2 + ': ' + d.C + '·' + d.a + upph(d.x2) + d.e2 + d.v2, padL, y);
    T.stepEnd();
    tanke(y, [
      [['Nu är det ' + d.o2 + ' ' + d.G + '.']]
    ]);
    y += 3.0 * F;
    k1svar(T, d.sc, padL, y);
    return { acts: acts, contentW: 620, lastBase: y + 0.9 * F, padL: padL };
  });

  /* -------- ökar eller minskar? (ma1a-6.6 ex 3). Ingen variant. */
  window.HANDSKRIFT.registrera('ma1a-expavlas', function (cfg, F) {
    var T = V.mathTools(F), acts = T.acts, padL = T.padL, y;
    var tanke = V.mkTanke(T);
    tanke(20, [
      [['Jag skriver förändringsfaktorn']],
      [['i procent och jämför med']],
      [['100 %.']]
    ], 0);
    y = 220;
    [['a)', '0,93=93 %', '100 %-93 %=7 %', 'Svar: y minskar med 7 %'],
     ['b)', '1,35=135 %', '135 %-100 %=35 %', 'Svar: y ökar med 35 %'],
     ['c)', '1,004=100,4 %', '100,4 %-100 %=0,4 %', 'Svar: y ökar med 0,4 %']].forEach(function (r, i) {
      if (i) y += 2.8 * F;
      T.str(r[0], padL, y);
      y += 2.2 * F;
      T.str(r[1], padL, y);
      T.stepEnd();
      if (i === 0) {
        tanke(y, [[['Mindre än 100 %: y minskar.']]]);
        y += 0.8 * F;
      }
      if (i === 1) {
        tanke(y, [[['Mer än 100 %: y ökar.']]]);
        y += 0.8 * F;
      }
      y += 2.2 * F;
      T.str(r[2], padL, y);
      T.stepEnd();
      y += 2.2 * F;
      k1svar(T, r[3], padL, y);
    });
    return { acts: acts, contentW: 620, lastBase: y + 0.9 * F, padL: padL };
  });

  /* -------- linjär eller exponentiell? (ma1a-6.7 ex 1). Ingen variant. */
  window.HANDSKRIFT.registrera('ma1a-linexp', function (cfg, F) {
    var T = V.mathTools(F), acts = T.acts, padL = T.padL, y;
    var tanke = V.mkTanke(T);
    tanke(20, [
      [['a) Först räknar jag skillnaden:']],
      [['varje värde minus värdet före.']]
    ], 0);
    y = 200;
    T.str('a)', padL, y);
    ['600-500=100', '700-600=100', '800-700=100'].forEach(function (s) {
      y += 2.0 * F;
      T.str(s, padL, y);
      T.stepEnd();
    });
    tanke(y, [
      [['Samma skillnad varje gång:']],
      [['linjär med k=100.']]
    ]);
    y += 3.6 * F;
    k1svar(T, 'Svar: Linjär, y=100x+500', padL, y);
    y += 3.0 * F;
    T.str('b)', padL, y);
    ['600-500=100', '720-600=120'].forEach(function (s) {
      y += 2.0 * F;
      T.str(s, padL, y);
      T.stepEnd();
    });
    tanke(y, [
      [['Olika skillnad. Nu delar jag']],
      [['varje värde med värdet före.']]
    ]);
    y += 4.4 * F;
    var xx = padL;
    [['600', '500'], ['720', '600'], ['864', '720']].forEach(function (p) {
      xx = T.fracH(p[0], p[1], xx, y);
      xx = T.str('=1,2', xx, y) + 0.9 * F;
      T.stepEnd();
    });
    y += 0.8 * F;
    tanke(y, [
      [['Samma tal varje gång:']],
      [['exponentiell med a=1,2.']]
    ]);
    y += 3.6 * F;
    y = k6svarRader(T, ['Svar: Exponentiell,', 'y=500·1,2^x'], padL, y, F);
    return { acts: acts, contentW: 620, lastBase: y + 0.9 * F, padL: padL };
  });

  /* -------- lika mycket eller samma procent? (ma1a-6.7 ex 2). 13 varianter. */
  window.HANDSKRIFT.registrera('ma1a-modeller', function (cfg, F) {
    var d = variant(MODELLER, cfg);
    var T = V.mathTools(F), acts = T.acts, padL = T.padL, y;
    var tanke = V.mkTanke(T);
    tanke(20, [
      [['a) A ökar lika mycket varje år:']],
      [['linjär. B ökar med samma']],
      [['procent: exponentiell.']]
    ], 0);
    y = 220;
    T.str('a)', padL, y);
    y += 2.2 * F;
    T.str('A: k=' + d.d + ' och m=' + d.C, padL, y);
    T.stepEnd();
    y += 2.2 * F;
    T.str('B: C=' + d.C, padL, y);
    T.stepEnd();
    y += 2.2 * F;
    T.str(d.aRad, padL, y);
    T.stepEnd();
    y += 2.4 * F;
    y = k6svarRader(T, ['Svar: A: y=' + d.d + 'x+' + d.C, 'B: y=' + d.C + '·' + d.a + '^x'], padL, y, F);
    tanke(y, [
      [['b) Jag sätter in x=3 i båda']],
      [['formlerna.']]
    ]);
    y += 3.6 * F;
    T.str('b)', padL, y);
    y += 2.2 * F;
    T.str('A: ' + d.d + '·3+' + d.C + '=' + d.A1, padL, y);
    T.stepEnd();
    y += 2.4 * F;
    T.str('B: ' + d.C + '·' + d.a + '^3' + d.e1 + d.B1, padL, y);
    T.stepEnd();
    y += 2.2 * F;
    k1svar(T, d.sb, padL, y);
    tanke(y, [
      [['c) Nu sätter jag in x=10.']]
    ]);
    y += 3.0 * F;
    T.str('c)', padL, y);
    y += 2.2 * F;
    T.str('A: ' + d.d + '·10+' + d.C + '=' + d.A2, padL, y);
    T.stepEnd();
    y += 2.4 * F;
    T.str('B: ' + d.C + '·' + d.a + upph(10) + d.e2 + d.B2, padL, y);
    T.stepEnd();
    tanke(y, [
      [['Procenten räknas på ett allt']],
      [['större värde: B går förbi A.']]
    ]);
    y += 3.6 * F;
    k1svar(T, d.sc, padL, y);
    return { acts: acts, contentW: 620, lastBase: y + 0.9 * F, padL: padL };
  });

  /* -------- två sätt att minska utsläppen (ma1a-6.7 ex 3). Ingen variant. */
  window.HANDSKRIFT.registrera('ma1a-utslapp', function (cfg, F) {
    var T = V.mathTools(F), acts = T.acts, padL = T.padL, y;
    var tanke = V.mkTanke(T);
    tanke(20, [
      [['a) A minskar lika mycket']],
      [['varje år: linjär, och k är']],
      [['negativt.']]
    ], 0);
    y = 220;
    T.str('a)', padL, y);
    y += 2.2 * F;
    T.str('A: k=-35 och m=800', padL, y);
    T.stepEnd();
    y += 2.2 * F;
    T.str('B: C=800', padL, y);
    T.stepEnd();
    y += 2.2 * F;
    T.str('a=100 %-7 %=93 %=0,93', padL, y);
    T.stepEnd();
    y += 2.4 * F;
    y = k6svarRader(T, ['Svar: A: y=800-35x', 'B: y=800·0,93^x'], padL, y, F);
    tanke(y, [
      [['b) Jag sätter in x=10 i båda']],
      [['formlerna.']]
    ]);
    y += 3.6 * F;
    T.str('b)', padL, y);
    y += 2.2 * F;
    T.str('A: 800-35·10=800-350=450', padL, y);
    T.stepEnd();
    y += 2.4 * F;
    T.str('B: 800·0,93' + upph(10) + '≈387', padL, y);
    T.stepEnd();
    tanke(y, [
      [['Målet är högst 400 ton.']],
      [['450 är för mycket.']]
    ]);
    y += 3.6 * F;
    k1svar(T, 'Svar: Bara förslag B', padL, y);
    tanke(y, [
      [['c) Varje år är 93 % kvar.']],
      [['93 % av något är aldrig noll.']]
    ]);
    y += 3.6 * F;
    T.str('c)', padL, y);
    y += 2.2 * F;
    y = k6svarRader(T, ['Svar: Nej, det finns alltid 93 %', 'kvar av utsläppen året före'], padL, y, F);
    return { acts: acts, contentW: 620, lastBase: y + 0.9 * F, padL: padL };
  });

  /* ===== slut etapp 11 ===== */
  /* ===== ma1a-7.1 till 7.4 (etapp 12) ===== */
  /* Tabellen för ma1a-7.1 är genererad tillsammans med textlösningarna (samma tal). */
  var LYTA = {
    standard: { a: '6', bd: '3', ac: '3,5', dd: '2', H: '5', A1: '18', A2: '7', A: '25', hel: '30', hb: '2,5', hal: '5', rate: '320', val: '8 000', w: 'priset per kvadratmeter', sb: 'Svar: Trallen kostar 8 000 kr' },
    barn: { a: '9', bd: '4', ac: '4,5', dd: '2', H: '6', A1: '36', A2: '9', A: '45', hel: '54', hb: '4,5', hal: '9', rate: '350', val: '15 750', w: 'priset per kvadratmeter', sb: 'Svar: Konstgräset kostar 15 750 kr' },
    bygg: { a: '7', bd: '3', ac: '4,5', dd: '2', H: '5', A1: '21', A2: '9', A: '30', hel: '35', hb: '2,5', hal: '5', rate: '249', val: '7 470', w: 'priset per kvadratmeter', sb: 'Svar: Laminatet kostar 7 470 kr' },
    el: { a: '3', bd: '2', ac: '1,5', dd: '1', H: '3', A1: '6', A2: '1,5', A: '7,5', hel: '9', hb: '1,5', hal: '1,5', rate: '100', val: '750', w: 'effekten per kvadratmeter', sb: 'Svar: Effekten är 750 W' },
    fordon: { a: '12', bd: '7', ac: '7,5', dd: '4', H: '11', A1: '84', A2: '30', A: '114', hel: '132', hb: '4,5', hal: '18', rate: '0,4', val: '45,6', w: 'mängden färg per kvadratmeter', sb: 'Svar: Det går åt 45,6 liter färg' },
    frisor: { a: '8', bd: '3', ac: '4,5', dd: '2', H: '5', A1: '24', A2: '9', A: '33', hel: '40', hb: '3,5', hal: '7', rate: '280', val: '9 240', w: 'priset per kvadratmeter', sb: 'Svar: Vinylgolvet kostar 9 240 kr' },
    handel: { a: '20', bd: '10', ac: '12,5', dd: '4', H: '14', A1: '200', A2: '50', A: '250', hel: '280', hb: '7,5', hal: '30', rate: '1 800', val: '450 000', w: 'hyran per kvadratmeter', sb: 'Svar: Hyran är 450 000 kr för ett år' },
    hotell: { a: '10', bd: '5', ac: '6,5', dd: '4', H: '9', A1: '50', A2: '26', A: '76', hel: '90', hb: '3,5', hal: '14', rate: '450', val: '34 200', w: 'priset per kvadratmeter', sb: 'Svar: Mattan kostar 34 200 kr' },
    industri: { a: '2', bd: '1', ac: '0,5', dd: '1', H: '2', A1: '2', A2: '0,5', A: '2,5', hel: '4', hb: '1,5', hal: '1,5', rate: '15,7', val: '39,25', w: 'vikten per kvadratmeter', sb: 'Svar: Detaljen väger 39,25 kg' },
    natur: { a: '12', bd: '5', ac: '7,5', dd: '4', H: '9', A1: '60', A2: '30', A: '90', hel: '108', hb: '4,5', hal: '18', rate: '0,2', val: '18', w: 'mängden kalk per kvadratmeter', sb: 'Svar: Det behövs 18 kg kalk' },
    restaurang: { a: '12', bd: '4', ac: '6,5', dd: '2', H: '6', A1: '48', A2: '13', A: '61', hel: '72', hb: '5,5', hal: '11', rate: '150', val: '9 150', w: 'hyran per kvadratmeter', sb: 'Svar: Hyran är 9 150 kr för en månad' },
    vvs: { a: '8', bd: '4', ac: '5,5', dd: '2', H: '6', A1: '32', A2: '11', A: '43', hel: '48', hb: '2,5', hal: '5', rate: '6', val: '258', w: 'längden rör per kvadratmeter', sb: 'Svar: Det går åt 258 m rör' },
    vard: { a: '9', bd: '5', ac: '5,5', dd: '2', H: '7', A1: '45', A2: '11', A: '56', hel: '63', hb: '3,5', hal: '7', rate: '0,5', val: '28', w: 'tiden per kvadratmeter', sb: 'Svar: Det tar 28 min' }
  };

  /* Tabellen för ma1a-7.2 är genererad tillsammans med textlösningarna (samma tal). */
  var CYLINDER = {
    standard: { d: '60', dd: '6', r: '3', h: '90', hd: '9', hn: 'Höjden', V: '254,47', sv: 'Svar: Cirka 254 liter' },
    barn: { d: '140', dd: '14', r: '7', h: '20', hd: '2', hn: 'Vattendjupet', V: '307,88', sv: 'Svar: Cirka 308 liter' },
    bygg: { d: '40', dd: '4', r: '2', h: '120', hd: '12', hn: 'Höjden', V: '150,80', sv: 'Svar: Cirka 151 liter' },
    el: { d: '40', dd: '4', r: '2', h: '140', hd: '14', hn: 'Höjden', V: '175,93', sv: 'Svar: Cirka 176 liter' },
    fordon: { d: '60', dd: '6', r: '3', h: '80', hd: '8', hn: 'Höjden', V: '226,19', sv: 'Svar: Cirka 226 liter' },
    frisor: { d: '40', dd: '4', r: '2', h: '20', hd: '2', hn: 'Vattendjupet', V: '25,13', sv: 'Svar: Cirka 25 liter' },
    handel: { d: '40', dd: '4', r: '2', h: '50', hd: '5', hn: 'Höjden', V: '62,83', sv: 'Svar: Cirka 63 liter' },
    hotell: { d: '160', dd: '16', r: '8', h: '70', hd: '7', hn: 'Vattendjupet', V: '1 407,43', sv: 'Svar: Cirka 1 407 liter' },
    industri: { d: '100', dd: '10', r: '5', h: '120', hd: '12', hn: 'Höjden', V: '942,48', sv: 'Svar: Cirka 942 liter' },
    natur: { d: '120', dd: '12', r: '6', h: '50', hd: '5', hn: 'Vattendjupet', V: '565,49', sv: 'Svar: Cirka 565 liter' },
    restaurang: { d: '40', dd: '4', r: '2', h: '40', hd: '4', hn: 'Höjden', V: '50,27', sv: 'Svar: Cirka 50 liter' },
    vvs: { d: '80', dd: '8', r: '4', h: '150', hd: '15', hn: 'Höjden', V: '753,98', sv: 'Svar: Cirka 754 liter' },
    vard: { d: '40', dd: '4', r: '2', h: '70', hd: '7', hn: 'Höjden', V: '87,96', sv: 'Svar: Cirka 88 liter' }
  };

  /* Tabellen för ma1a-7.3 är genererad tillsammans med textlösningarna (samma tal). */
  var DELAVARV = {
    standard: { n: '12', st: '30', k: '4', b: '120', c: 'Från 12 till 4 är det 4 steg.' },
    barn: { n: '6', st: '60', k: '2', b: '120', c: 'Från säte 1 till säte 3 är det 2 steg.' },
    bygg: { n: '12', st: '30', k: '4', b: '120', c: 'Trappsteg 1 till 4 är 4 trappsteg.' },
    el: { n: '9', st: '40', k: '3', b: '120', c: 'Från lampa 1 till lampa 4 är det 3 steg.' },
    fordon: { n: '5', st: '72', k: '2', b: '144', c: 'Från bult 1 till bult 3 är det 2 steg.' },
    frisor: { n: '18', st: '20', k: '4', b: '80', c: 'Från rad 1 till rad 5 är det 4 steg.' },
    handel: { n: '10', st: '36', k: '4', b: '144', c: 'Rabatten täcker 4 fält.' },
    hotell: { n: '10', st: '36', k: '3', b: '108', c: 'Från stol 1 till stol 4 är det 3 steg.' },
    industri: { n: '20', st: '18', k: '4', b: '72', c: 'Hjulet vrids 4 steg.' },
    natur: { n: '8', st: '45', k: '3', b: '135', c: 'Från N till SO är det 3 steg.' },
    restaurang: { n: '12', st: '30', k: '5', b: '150', c: 'Gästen köper 5 bitar.' },
    vvs: { n: '8', st: '45', k: '3', b: '135', c: 'Från hål 1 till hål 4 är det 3 steg.' },
    vard: { n: '12', st: '30', k: '5', b: '150', c: 'Från plats 1 till plats 6 är det 5 steg.' }
  };

  /* Tabellen för ma1a-7.4 är genererad tillsammans med textlösningarna (samma tal). */
  var RITNING = {
    standard: { x: '6,4', xc: '320', xm: '3,2', sa: 'Svar: Köket är 3,2 m långt.', m: '2,3', mc: '230', y: '4,6', sb: 'Svar: 4,6 cm på ritningen' },
    barn: { x: '9,6', xc: '480', xm: '4,8', sa: 'Svar: Lekrummet är 4,8 m långt.', m: '1,8', mc: '180', y: '3,6', sb: 'Svar: 3,6 cm på ritningen' },
    bygg: { x: '11,2', xc: '560', xm: '5,6', sa: 'Svar: Garaget är 5,6 m långt.', m: '1,4', mc: '140', y: '2,8', sb: 'Svar: 2,8 cm på ritningen' },
    el: { x: '7,2', xc: '360', xm: '3,6', sa: 'Svar: Hallen är 3,6 m lång.', m: '2,6', mc: '260', y: '5,2', sb: 'Svar: 5,2 cm på ritningen' },
    fordon: { x: '12,4', xc: '620', xm: '6,2', sa: 'Svar: Serviceplatsen är 6,2 m lång.', m: '2,2', mc: '220', y: '4,4', sb: 'Svar: 4,4 cm på ritningen' },
    frisor: { x: '8,6', xc: '430', xm: '4,3', sa: 'Svar: Väggen är 4,3 m lång.', m: '1,7', mc: '170', y: '3,4', sb: 'Svar: 3,4 cm på ritningen' },
    handel: { x: '10,4', xc: '520', xm: '5,2', sa: 'Svar: Hyllan är 5,2 m lång.', m: '2,8', mc: '280', y: '5,6', sb: 'Svar: 5,6 cm på ritningen' },
    hotell: { x: '12,6', xc: '630', xm: '6,3', sa: 'Svar: Rummet är 6,3 m långt.', m: '2,1', mc: '210', y: '4,2', sb: 'Svar: 4,2 cm på ritningen' },
    industri: { x: '8,4', xc: '420', xm: '4,2', sa: 'Svar: Fräsmaskinen är 4,2 m lång.', m: '2,4', mc: '240', y: '4,8', sb: 'Svar: 4,8 cm på ritningen' },
    natur: { x: '13,6', xc: '680', xm: '6,8', sa: 'Svar: Stallgången är 6,8 m lång.', m: '3,1', mc: '310', y: '6,2', sb: 'Svar: 6,2 cm på ritningen' },
    restaurang: { x: '10,6', xc: '530', xm: '5,3', sa: 'Svar: Köket är 5,3 m långt.', m: '1,9', mc: '190', y: '3,8', sb: 'Svar: 3,8 cm på ritningen' },
    vvs: { x: '6,6', xc: '330', xm: '3,3', sa: 'Svar: Pannrummet är 3,3 m långt.', m: '1,6', mc: '160', y: '3,2', sb: 'Svar: 3,2 cm på ritningen' },
    vard: { x: '9,2', xc: '460', xm: '4,6', sa: 'Svar: Rummet är 4,6 m långt.', m: '2,2', mc: '220', y: '4,4', sb: 'Svar: 4,4 cm på ritningen' }
  };

  /* ======== Kapitel 7: geometri (ma1a-7.1 till 7.4). Uppgifternas figurer
   * står redan i uppgiften och ritas inte av (regel 3m). */
  function k7rad(T, s, padL, y) { T.str(s, padL, y); T.stepEnd(); }

  /* -------- rektangel och triangel (ma1a-7.1 ex 1). Ingen variant. */
  window.HANDSKRIFT.registrera('ma1a-rekttri', function (cfg, F) {
    var T = V.mathTools(F), acts = T.acts, padL = T.padL, y, xx;
    var tanke = V.mkTanke(T);
    tanke(20, [
      [['Omkretsen är alla fyra']],
      [['sidorna tillsammans.']]
    ], 0);
    y = 180;
    T.str('a)', padL, y);
    y += 2.2 * F;
    k7rad(T, '8+5+8+5=26', padL, y);
    y += 2.4 * F;
    k1svar(T, 'Svar: 26 cm', padL, y);
    tanke(y, [
      [['Arean är basen gånger']],
      [['höjden.']]
    ]);
    y += 3.4 * F;
    T.str('b)', padL, y);
    y += 2.2 * F;
    k7rad(T, 'A=8·5=40', padL, y);
    y += 2.4 * F;
    k1svar(T, 'Svar: 40 cm^2', padL, y);
    tanke(y, [
      [['Triangelns area är basen']],
      [['gånger höjden delat med 2.']]
    ]);
    y += 3.4 * F;
    T.str('c)', padL, y);
    y += 2.8 * F;
    xx = T.str('A=', padL, y);
    xx = T.fracH('8·5', '2', xx, y);
    T.stepEnd();
    xx = T.str('=', xx, y);
    xx = T.fracH('40', '2', xx, y);
    T.str('=20', xx, y);
    T.stepEnd();
    tanke(y, [
      [['Triangeln ska vara hälften av']],
      [['rektangeln. 20 är hälften av 40.']]
    ], 1.05);
    y += 3.4 * F;
    k1svar(T, 'Svar: 20 cm^2', padL, y);
    return { acts: acts, contentW: 620, lastBase: y + 0.9 * F, padL: padL };
  });

  /* -------- arean är känd, höjden söks (ma1a-7.1 ex 2). Ingen variant.
   * Båda redovisningslägena via mkEkvOp. */
  window.HANDSKRIFT.registrera('ma1a-kandarea', function (cfg, F) {
    var T = V.mathTools(F), acts = T.acts, padL = T.padL, y, xx;
    var tanke = V.mkTanke(T), vagg = !!cfg.vagg, ekvOp = V.mkEkvOp(T, vagg), BLUE = V.BLUE;
    var xwA = padL + T.adv('9·h=45') + 0.9 * F;
    var xwB = padL + T.fracW('12·h', '2') + T.adv('=36') + 0.9 * F;
    y = 60;
    T.str('a)', padL, y);
    y += 2.2 * F;
    k7rad(T, '9·h=45', padL, y);
    tanke(y, [
      [['Basen gånger höjden är arean.']],
      [['Jag dividerar båda led med 9.']]
    ]);
    y = ekvOp(y, '/9', xwA, '9·h=45');
    k7rad(T, 'h=5', padL, y);
    y += 2.4 * F;
    k1svar(T, 'Svar: 5 cm', padL, y);

    tanke(y, [
      [['För triangeln ska basen gånger']],
      [['höjden också delas med 2.']]
    ]);
    y += 3.4 * F;
    T.str('b)', padL, y);
    y += 2.8 * F;
    xx = T.fracH('12·h', '2', padL, y);
    T.str('=36', xx, y);
    T.stepEnd();
    tanke(y, [
      [['Först tar jag bort 2 i nämnaren:']],
      [['jag multiplicerar båda led med 2.']]
    ], 1.05);
    y = ekvOp(y, '·2', xwB, function (yy) {
      var x2 = T.fracH('12·h', '2', padL, yy);
      x2 = T.str('·2', x2, yy, BLUE);
      x2 = T.str('=36', x2, yy);
      T.str('·2', x2, yy, BLUE);
    }, { dy: 3.2, dyRes: 3.0, dyVagg: 2.9, vopt: { h0: 1.25, h1: 1.15 } });
    k7rad(T, '12·h=72', padL, y);
    y = ekvOp(y, '/12', xwB, '12·h=72');
    k7rad(T, 'h=6', padL, y);
    y += 2.4 * F;
    k1svar(T, 'Svar: 6 cm', padL, y);
    return { acts: acts, contentW: 620, lastBase: y + 0.9 * F, padL: padL, ekvval: 1 };
  });

  /* -------- L-formad yta (ma1a-7.1 ex 3). 13 varianter. */
  window.HANDSKRIFT.registrera('ma1a-lyta', function (cfg, F) {
    var d = variant(LYTA, cfg);
    var T = V.mathTools(F), acts = T.acts, padL = T.padL, y, sc = 0.72;
    var tanke = V.mkTanke(T);
    function tal(s) { return parseFloat(s.replace(',', '.')); }
    /* Uppgiftens figur i skala: står färdig, pennan drar bara delningen. */
    var a = tal(d.a), H = tal(d.H), dd = tal(d.dd), ac = tal(d.ac);
    var s = Math.min(230 / a, 175 / H), x0 = 120, y0 = 95;
    var X = function (m) { return x0 + m * s; }, Y = function (m) { return y0 + m * s; };
    function mitt(t, x, yy, col) { T.str(t, x - T.adv(t, sc) / 2, yy, col, sc); }
    V.forritad(T, function () {
      T.str('a)', padL, 50);
      var P = [[X(0), Y(H)], [X(a), Y(H)], [X(a), Y(dd)], [X(ac), Y(dd)], [X(ac), Y(0)], [X(0), Y(0)], [X(0), Y(H)]];
      for (var i = 0; i + 1 < P.length; i++) T.line(P[i], P[i + 1]);
      mitt(d.a + ' m', X(a / 2), Y(H) + 0.95 * F);
      mitt(d.ac + ' m', X(ac / 2), Y(0) - 0.35 * F);
      T.str(d.H + ' m', X(0) - 0.35 * F - T.adv(d.H + ' m', sc), Y(H / 2) + 0.25 * F, null, sc);
      T.str(d.bd + ' m', X(a) + 0.3 * F, Y((dd + H) / 2) + 0.25 * F, null, sc);
    });
    y = Y(H) + 1.2 * F;
    tanke(y, [
      [['Jag delar ytan i två rektanglar']],
      [['med ett vågrätt streck.']]
    ]);
    V.linjalStreck(acts, [X(0), Y(dd)], [X(ac), Y(dd)], V.BLUE);
    mitt('A_1', X(a / 2), Y((dd + H) / 2) + 0.25 * F, V.BLUE);
    mitt('A_2', X(ac / 2), Y(dd / 2) + 0.25 * F, V.BLUE);
    T.stepEnd();
    y += 2.4 * F;
    k1rubrik(T, 'Nedre rektangeln', padL, y + 0.4 * F, F);
    y += 0.4 * F;
    k7rad(T, 'A_1=' + d.a + '·' + d.bd + '=' + d.A1, padL, y);
    tanke(y, [
      [['Den övre är ' + d.ac + ' m lång.']],
      [['Höjden är ' + d.H + ' m minus ' + d.bd + ' m.']]
    ]);
    y += 3.2 * F;
    k1rubrik(T, 'Övre rektangelns höjd', padL, y, F);
    k7rad(T, d.H + '-' + d.bd + '=' + d.dd, padL, y);
    y += 3.2 * F;
    k1rubrik(T, 'Övre rektangeln', padL, y, F);
    k7rad(T, 'A_2=' + d.ac + '·' + d.dd + '=' + d.A2, padL, y);
    y += 3.2 * F;
    k1rubrik(T, 'Lägger ihop delarna', padL, y, F);
    k7rad(T, 'A=' + d.A1 + '+' + d.A2 + '=' + d.A, padL, y);
    tanke(y, [
      [['Kontroll: ' + d.a + ' · ' + d.H + ' = ' + d.hel + '.']],
      [['Hörnet som saknas är']],
      [[d.hb + ' · ' + d.dd + ' = ' + d.hal + '. Och']],
      [[d.hel + ' − ' + d.hal + ' = ' + d.A + '.']]
    ]);
    y += 2.4 * F;
    k1svar(T, 'Svar: ' + d.A + ' m^2', padL, y);
    tanke(y, [
      [['Nu ska arean multipliceras']],
      [['med ' + d.w + '.']]
    ]);
    y += 3.4 * F;
    T.str('b)', padL, y);
    y += 2.2 * F;
    k7rad(T, d.A + '·' + d.rate + '=' + d.val, padL, y);
    y += 2.4 * F;
    k1svar(T, d.sb, padL, y);
    return { acts: acts, contentW: 620, lastBase: y + 0.9 * F, padL: padL };
  });

  /* -------- rund rabatt (ma1a-7.1 ex 4). Ingen variant. */
  window.HANDSKRIFT.registrera('ma1a-rabatt', function (cfg, F) {
    var T = V.mathTools(F), acts = T.acts, padL = T.padL, y, xx;
    var tanke = V.mkTanke(T);
    tanke(20, [
      [['Plåtkanten går runt hela']],
      [['rabatten: jag söker omkretsen.']]
    ], 0);
    y = 180;
    T.str('a)', padL, y);
    y += 2.2 * F;
    k7rad(T, 'O=π·d', padL, y);
    y += 2.4 * F;
    k7rad(T, 'O=π·3≈9,42', padL, y);
    y += 2.4 * F;
    k1svar(T, 'Svar: Cirka 9,4 m', padL, y);
    tanke(y, [
      [['I formeln för arean behövs']],
      [['radien. Den är hälften av']],
      [['diametern.']]
    ]);
    y += 3.4 * F;
    T.str('b)', padL, y);
    y += 2.8 * F;
    xx = T.str('r=', padL, y);
    xx = T.fracH('3', '2', xx, y);
    T.str('=1,5', xx, y);
    T.stepEnd();
    y += 3.0 * F;
    k7rad(T, 'A=π·r^2', padL, y);
    y += 2.4 * F;
    k7rad(T, 'A=π·1,5^2≈7,07', padL, y);
    y += 2.4 * F;
    k1svar(T, 'Svar: Cirka 7,1 m^2', padL, y);
    return { acts: acts, contentW: 620, lastBase: y + 0.9 * F, padL: padL };
  });

  /* -------- fönster med rund överkant (ma1a-7.1 ex 5). Ingen variant. */
  window.HANDSKRIFT.registrera('ma1a-fonster', function (cfg, F) {
    var T = V.mathTools(F), acts = T.acts, padL = T.padL, y, xx;
    var tanke = V.mkTanke(T);
    tanke(20, [
      [['Jag räknar ut rektangeln och']],
      [['halvcirkeln för sig.']]
    ], 0);
    y = 180;
    T.str('a)', padL, y);
    y += 3.2 * F;
    k1rubrik(T, 'Rektangeln', padL, y, F);
    k7rad(T, 'A_1=1,2·1,5=1,8', padL, y);
    tanke(y, [
      [['Diametern är 1,2 m, så radien']],
      [['är 0,6 m. En halvcirkel är en']],
      [['cirkel delad med 2.']]
    ]);
    y += 4.0 * F;
    k1rubrik(T, 'Halvcirkeln', padL, y - 0.8 * F, F);
    xx = T.str('A_2=', padL, y);
    xx = T.fracH('π·0,6^2', '2', xx, y);
    T.str('≈0,565', xx, y);
    T.stepEnd();
    y += 4.0 * F;
    k1rubrik(T, 'Lägger ihop delarna', padL, y, F);
    k7rad(T, 'A=1,8+0,565=2,365', padL, y);
    y += 2.4 * F;
    k1svar(T, 'Svar: Cirka 2,4 m^2', padL, y);
    tanke(y, [
      [['Listen följer den böjda kanten']],
      [['och tre raka sidor. Strecket']],
      [['inne i fönstret räknas inte.']]
    ]);
    y += 3.4 * F;
    T.str('b)', padL, y);
    y += 4.0 * F;
    k1rubrik(T, 'Böjda kanten, halva omkretsen', padL, y - 0.8 * F, F);
    xx = T.fracH('π·1,2', '2', padL, y);
    T.str('≈1,885', xx, y);
    T.stepEnd();
    y += 4.0 * F;
    k1rubrik(T, 'Lägger till de raka sidorna', padL, y, F);
    k7rad(T, '1,885+1,5+1,5+1,2=6,085', padL, y);
    y += 2.4 * F;
    k1svar(T, 'Svar: Cirka 6,1 m', padL, y);
    return { acts: acts, contentW: 620, lastBase: y + 0.9 * F, padL: padL };
  });

  /* -------- cylinderns volym (ma1a-7.2 ex 1). 13 varianter. */
  window.HANDSKRIFT.registrera('ma1a-cylinder', function (cfg, F) {
    var T = V.mathTools(F), acts = T.acts, padL = T.padL, y, xx;
    var tanke = V.mkTanke(T);
    var d = variant(CYLINDER, cfg);
    tanke(20, [
      [['1 dm^3 är 1 liter. Därför skriver']],
      [['jag måtten i decimeter.']]
    ], 0);
    y = 200;
    k1rubrik(T, 'Diametern', padL, y, F);
    k7rad(T, 'd=' + d.d + ' cm=' + d.dd + ' dm', padL, y);
    y += 3.2 * F;
    k1rubrik(T, d.hn, padL, y, F);
    k7rad(T, 'h=' + d.h + ' cm=' + d.hd + ' dm', padL, y);
    tanke(y, [
      [['I formeln behövs radien. Den är']],
      [['hälften av diametern.']]
    ], 1.05);
    y += 4.0 * F;
    k1rubrik(T, 'Radien i dm', padL, y - 0.7 * F, F);
    xx = T.str('r=', padL, y);
    xx = T.fracH(d.dd, '2', xx, y);
    T.str('=' + d.r, xx, y);
    T.stepEnd();
    y += 4.0 * F;
    k1rubrik(T, 'Volymen', padL, y, F);
    k7rad(T, 'V=π·r^2·h', padL, y);
    y += 2.4 * F;
    k7rad(T, 'V=π·' + d.r + '^2·' + d.hd + '≈' + d.V, padL, y);
    y += 2.4 * F;
    k1svar(T, d.sv, padL, y);
    return { acts: acts, contentW: 620, lastBase: y + 0.9 * F, padL: padL };
  });

  /* -------- volymen är känd, höjden söks (ma1a-7.2 ex 2). Ingen variant.
   * Båda redovisningslägena via mkEkvOp. */
  window.HANDSKRIFT.registrera('ma1a-kandvolym', function (cfg, F) {
    var T = V.mathTools(F), acts = T.acts, padL = T.padL, y, xx;
    var tanke = V.mkTanke(T), vagg = !!cfg.vagg, ekvOp = V.mkEkvOp(T, vagg), BLUE = V.BLUE;
    var xw = padL + T.adv('π·4·h=90') + 0.9 * F;
    y = 60;
    T.str('a)', padL, y);
    y += 2.2 * F;
    k7rad(T, '5·4·h=60', padL, y);
    tanke(y, [
      [['60 liter är 60 dm^3. Längden']],
      [['gånger bredden är 5·4=20.']]
    ]);
    y += 3.0 * F;
    k7rad(T, '20·h=60', padL, y);
    y = ekvOp(y, '/20', xw, '20·h=60');
    k7rad(T, 'h=3', padL, y);
    y += 2.4 * F;
    k1svar(T, 'Svar: 3 dm', padL, y);
    tanke(y, [
      [['Cylinderns volym är π·r^2·h.']],
      [['Jag sätter in r=2 och V=90.']]
    ]);
    y += 3.4 * F;
    T.str('b)', padL, y);
    y += 2.2 * F;
    k7rad(T, 'π·2^2·h=90', padL, y);
    y += 2.3 * F;
    k7rad(T, 'π·4·h=90', padL, y);
    y = ekvOp(y, '/(π·4)', xw, function (yy) {
      var x2 = T.fracH('π·4·h', 'π·4', padL, yy, null, BLUE);
      x2 = T.str('=', x2, yy);
      T.fracH('90', 'π·4', x2, yy, null, BLUE);
    }, { dy: 3.0, dyRes: 3.6, dyVagg: 3.0 });
    xx = T.str('h=', padL, y);
    xx = T.fracH('90', 'π·4', xx, y);
    T.str('≈7,16', xx, y);
    T.stepEnd();
    tanke(y, [
      [['På räknaren sätter jag parentes']],
      [['runt nämnaren: 90/(π·4).']]
    ], 1.05);
    y += 3.2 * F;
    k1svar(T, 'Svar: Cirka 7,2 dm', padL, y);
    return { acts: acts, contentW: 620, lastBase: y + 0.9 * F, padL: padL, ekvval: 1 };
  });

  /* -------- kon och klot (ma1a-7.2 ex 3). Ingen variant. */
  window.HANDSKRIFT.registrera('ma1a-konklot', function (cfg, F) {
    var T = V.mathTools(F), acts = T.acts, padL = T.padL, y, xx;
    var tanke = V.mkTanke(T);
    tanke(20, [
      [['Sandhögen är 4 m bred.']],
      [['Radien är hälften: 2 m.']]
    ], 0);
    y = 180;
    T.str('a)', padL, y);
    y += 2.8 * F;
    xx = T.str('V=', padL, y);
    xx = T.fracH('π·r^2·h', '3', xx, y);
    T.stepEnd();
    y += 3.6 * F;
    xx = T.str('V=', padL, y);
    xx = T.fracH('π·2^2·1,5', '3', xx, y);
    T.str('≈6,28', xx, y);
    T.stepEnd();
    y += 3.0 * F;
    k1svar(T, 'Svar: Cirka 6,3 m^3', padL, y);
    tanke(y, [
      [['Svaret ska vara i liter. Då räknar']],
      [['jag i decimeter: 11 cm=1,1 dm.']]
    ]);
    y += 3.4 * F;
    T.str('b)', padL, y);
    y += 2.8 * F;
    xx = T.str('V=', padL, y);
    xx = T.fracH('4·π·r^3', '3', xx, y);
    T.stepEnd();
    y += 3.6 * F;
    xx = T.str('V=', padL, y);
    xx = T.fracH('4·π·1,1^3', '3', xx, y);
    T.str('≈5,58', xx, y);
    T.stepEnd();
    y += 3.0 * F;
    k1svar(T, 'Svar: Cirka 5,6 liter', padL, y);
    return { acts: acts, contentW: 620, lastBase: y + 0.9 * F, padL: padL };
  });

  /* -------- måla en låda (ma1a-7.2 ex 4). Ingen variant. */
  window.HANDSKRIFT.registrera('ma1a-lada', function (cfg, F) {
    var T = V.mathTools(F), acts = T.acts, padL = T.padL, y, xx;
    var tanke = V.mkTanke(T);
    tanke(20, [
      [['Ett rätblock har sex ytor, men']],
      [['lådan har inget lock.']]
    ], 0);
    y = 180;
    T.str('a)', padL, y);
    k7rad(T, '6-1=5', padL, y += 2.2 * F);
    y += 2.4 * F;
    k1svar(T, 'Svar: 5 ytor', padL, y);
    tanke(y, [
      [['Jag räknar ut botten, två']],
      [['långsidor och två kortsidor.']]
    ]);
    y += 3.4 * F;
    T.str('b)', padL, y);
    y += 3.2 * F;
    k1rubrik(T, 'Botten', padL, y, F);
    k7rad(T, '60·40=2 400', padL, y);
    y += 3.2 * F;
    k1rubrik(T, 'Två långsidor', padL, y, F);
    k7rad(T, '2·60·30=3 600', padL, y);
    y += 3.2 * F;
    k1rubrik(T, 'Två kortsidor', padL, y, F);
    k7rad(T, '2·40·30=2 400', padL, y);
    y += 3.2 * F;
    k1rubrik(T, 'Lägger ihop ytorna', padL, y, F);
    k7rad(T, '2 400+3 600+2 400=8 400', padL, y);
    y += 2.4 * F;
    k1svar(T, 'Svar: 8 400 cm^2', padL, y);
    return { acts: acts, contentW: 620, lastBase: y + 0.9 * F, padL: padL };
  });

  /* -------- etiketten på burken (ma1a-7.2 ex 5). Ingen variant. */
  window.HANDSKRIFT.registrera('ma1a-mantel', function (cfg, F) {
    var T = V.mathTools(F), acts = T.acts, padL = T.padL, y, xx;
    var tanke = V.mkTanke(T);
    tanke(20, [
      [['Etiketten går ett varv runt']],
      [['burken: jag söker omkretsen.']]
    ], 0);
    y = 180;
    T.str('a)', padL, y);
    y += 2.2 * F;
    k7rad(T, 'O=π·d', padL, y);
    y += 2.4 * F;
    k7rad(T, 'O=π·10≈31,42', padL, y);
    y += 2.4 * F;
    k1svar(T, 'Svar: Cirka 31,4 cm', padL, y);
    tanke(y, [
      [['Utplattad är etiketten en']],
      [['rektangel: omkretsen']],
      [['gånger höjden.']]
    ]);
    y += 3.4 * F;
    T.str('b)', padL, y);
    y += 2.2 * F;
    k7rad(T, 'A=π·d·h', padL, y);
    y += 2.4 * F;
    k7rad(T, 'A=π·10·12≈376,99', padL, y);
    y += 2.4 * F;
    k1svar(T, 'Svar: Cirka 377 cm^2', padL, y);
    return { acts: acts, contentW: 620, lastBase: y + 0.9 * F, padL: padL };
  });

  window.HANDSKRIFT.registrera('ma1a-gradskiva', function (cfg, F) {
    var T = V.mathTools(F), acts = T.acts, padL = T.padL, y, xx;
    var tanke = V.mkTanke(T);
    tanke(20, [
      [['Vinkeln är större än en rät']],
      [['vinkel men mindre än en rak.']]
    ], 0);
    y = 180;
    T.str('a)', padL, y);
    y += 2.4 * F;
    k1svar(T, 'Svar: Trubbig', padL, y);
    tanke(y, [
      [['Benet åt höger pekar mot 0 på den']],
      [['inre skalan. Den följer jag till']],
      [['ett långt streck efter 120.']]
    ]);
    y += 3.4 * F;
    T.str('b)', padL, y);
    y += 2.4 * F;
    k7rad(T, '120°+10°=130°', padL, y);
    y += 2.4 * F;
    k1svar(T, 'Svar: 130°', padL, y);
    return { acts: acts, contentW: 620, lastBase: y + 0.9 * F, padL: padL };
  });

  /* -------- två linjer korsar (ma1a-7.3 ex 1 och 2). Ingen variant. */
  window.HANDSKRIFT.registrera('ma1a-korsning', function (cfg, F) {
    var T = V.mathTools(F), acts = T.acts, padL = T.padL, y, xx;
    var tanke = V.mkTanke(T);
    tanke(20, [
      [['α och 65° är sidovinklar.']],
      [['Tillsammans är de 180°.']]
    ], 0);
    y = 180;
    T.str('a)', padL, y);
    y += 2.4 * F;
    k7rad(T, 'α=180°-65°=115°', padL, y);
    y += 2.4 * F;
    k1svar(T, 'Svar: α=115°', padL, y);
    tanke(y, [
      [['β ligger mitt emot 65°. De är']],
      [['vertikalvinklar och lika stora.']]
    ]);
    y += 3.4 * F;
    T.str('b)', padL, y);
    y += 2.4 * F;
    k1svar(T, 'Svar: β=65°', padL, y);
    return { acts: acts, contentW: 620, lastBase: y + 0.9 * F, padL: padL };
  });

  /* -------- vinkelsumma (ma1a-7.3 ex 3). Ingen variant. */
  window.HANDSKRIFT.registrera('ma1a-vinkelsumma', function (cfg, F) {
    var T = V.mathTools(F), acts = T.acts, padL = T.padL, y, xx;
    var tanke = V.mkTanke(T);
    tanke(20, [
      [['Vinklarna i en triangel är']],
      [['tillsammans 180°.']]
    ], 0);
    y = 180;
    T.str('a)', padL, y);
    y += 2.4 * F;
    k7rad(T, 'α=180°-50°-75°=55°', padL, y);
    y += 2.4 * F;
    k1svar(T, 'Svar: α=55°', padL, y);
    tanke(y, [
      [['I en fyrhörning är vinklarna']],
      [['tillsammans 360°. De två räta']],
      [['vinklarna är 90° var.']]
    ]);
    y += 3.4 * F;
    T.str('b)', padL, y);
    y += 2.4 * F;
    k7rad(T, 'β=360°-90°-90°-110°=70°', padL, y);
    y += 2.4 * F;
    k1svar(T, 'Svar: β=70°', padL, y);
    return { acts: acts, contentW: 620, lastBase: y + 0.9 * F, padL: padL };
  });

  window.HANDSKRIFT.registrera('ma1a-likbent', function (cfg, F) {
    var T = V.mathTools(F), acts = T.acts, padL = T.padL, y, xx;
    var tanke = V.mkTanke(T);
    tanke(20, [
      [['Triangeln är likbent: båda']],
      [['vinklarna längst ned är 72°.']]
    ], 0);
    y = 180;
    T.str('a)', padL, y);
    y += 2.4 * F;
    k7rad(T, 'α=180°-72°-72°=36°', padL, y);
    y += 2.4 * F;
    k1svar(T, 'Svar: α=36°', padL, y);
    tanke(y, [
      [['Först räknar jag ut vad de två']],
      [['lika vinklarna är tillsammans.']]
    ]);
    y += 3.4 * F;
    T.str('b)', padL, y);
    y += 3.0 * F;
    k1rubrik(T, 'Båda vinklarna tillsammans', padL, y, F);
    k7rad(T, '180°-120°=60°', padL, y);
    y += 4.0 * F;
    k1rubrik(T, 'En av vinklarna', padL, y - 0.7 * F, F);
    xx = T.str('β=', padL, y);
    xx = T.fracH('60°', '2', xx, y);
    T.str('=30°', xx, y);
    T.stepEnd();
    y += 0.6 * F;
    y += 2.4 * F;
    k1svar(T, 'Svar: β=30°', padL, y);
    return { acts: acts, contentW: 620, lastBase: y + 0.9 * F, padL: padL };
  });

  /* -------- likbent triangel och ett varv i lika delar (ma1a-7.3 ex 4 och 5). 13 varianter. */
  window.HANDSKRIFT.registrera('ma1a-delavarv', function (cfg, F) {
    var T = V.mathTools(F), acts = T.acts, padL = T.padL, y, xx;
    var tanke = V.mkTanke(T);
    var d = variant(DELAVARV, cfg);
    tanke(20, [
      [['Ett helt varv är 360°.']],
      [['Det är ' + d.n + ' lika delar.']]
    ], 0);
    y = 180;
    T.str('a)', padL, y);
    y += 2.8 * F;
    xx = T.str('α=', padL, y);
    xx = T.fracH('360°', d.n, xx, y);
    T.str('=' + d.st + '°', xx, y);
    T.stepEnd();
    y += 0.6 * F;
    y += 2.4 * F;
    k1svar(T, 'Svar: α=' + d.st + '°', padL, y);
    tanke(y, [
      [[d.c]],
      [['Varje del är ' + d.st + '°.']]
    ]);
    y += 3.4 * F;
    T.str('b)', padL, y);
    y += 2.4 * F;
    k7rad(T, 'β=' + d.k + '·' + d.st + '°=' + d.b + '°', padL, y);
    y += 2.4 * F;
    k1svar(T, 'Svar: β=' + d.b + '°', padL, y);
    return { acts: acts, contentW: 620, lastBase: y + 0.9 * F, padL: padL };
  });

  /* -------- läsa av en skala (ma1a-2.4). Ingen variant. */
  window.HANDSKRIFT.registrera('ma1a-skala', function (cfg, F) {
    var T = V.mathTools(F), acts = T.acts, padL = T.padL, y, xx;
    var tanke = V.mkTanke(T);
    function del(bokst, a, b, n, u, steg, v) {
      T.str(bokst, padL, y);
      y += 4.0 * F;
      k1rubrik(T, 'Ett steg', padL, y - 0.8 * F, F);
      xx = T.fracH(b + '-' + a, n, padL, y);
      T.str(' ' + u + '=' + steg + ' ' + u, xx, y);
      T.stepEnd();
      y += 4.4 * F;
      k1rubrik(T, '3 steg över ' + a, padL, y, F);
      T.str(a + '+3·' + steg + '=' + v, padL, y);
      T.stepEnd();
      y += 2.6 * F;
      k1svar(T, 'Svar: ' + v + ' ' + u, padL, y);
    }
    tanke(20, [
      [['Mellan 20 och 30 är det 5']],
      [['steg. Hur mycket är ett']],
      [['steg värt?']]
    ], 0);
    y = 180;
    del('a)', '20', '30', '5', '°C', '2', '26');
    tanke(y, [
      [['Mellan 400 och 600 är det']],
      [['4 steg.']]
    ]);
    y += 3.6 * F;
    del('b)', '400', '600', '4', 'ml', '50', '550');
    return { acts: acts, contentW: 620, lastBase: y + 0.9 * F, padL: padL };
  });

  /* -------- ritning i skala 1:50 (ma1a-7.4 ex 1). 13 varianter. */
  window.HANDSKRIFT.registrera('ma1a-ritning', function (cfg, F) {
    var d = variant(RITNING, cfg);
    var T = V.mathTools(F), acts = T.acts, padL = T.padL, y = 60;
    var tanke = V.mkTanke(T);
    function rad(s, dy) { y += dy * F; T.str(s, padL, y); T.stepEnd(); }
    function brak(a, b, res, dy) { y += dy * F; var x2 = T.fracH(a, b, padL, y); T.str('=' + res, x2, y); T.stepEnd(); }
    function del(b, dy) { y += dy * F; T.str(b, padL, y); }
    function svar(s, dy) { y += (dy || 2.3) * F; k1svar(T, s, padL, y); }
    T.str('a)', padL, y);
    rad(d.x + ' cm·50=' + d.xc + ' cm', 2.4);
    tanke(y, [[['100 cm är 1 m.']], [['Jag dividerar med 100.']]]);
    rad(d.xc + ' cm=' + d.xm + ' m', 3.0);
    svar(d.sa);
    tanke(y, [[['Först gör jag om till cm. Sedan']], [['dividerar jag, för ritningen']], [['är mindre än verkligheten.']]]);
    del('b)', 3.4);
    rad(d.m + ' m=' + d.mc + ' cm', 2.4);
    brak(d.mc + ' cm', '50', d.y + ' cm', 3.2);
    svar(d.sb, 2.8);
    return { acts: acts, contentW: 620, lastBase: y + 0.9 * F, padL: padL };
  });

  /* -------- kartan i skala 1:10 000 (ma1a-7.4 ex 2). Ingen variant. */
  window.HANDSKRIFT.registrera('ma1a-karta', function (cfg, F) {
    var T = V.mathTools(F), acts = T.acts, padL = T.padL, y = 60;
    var tanke = V.mkTanke(T);
    function rad(s, dy) { y += dy * F; T.str(s, padL, y); T.stepEnd(); }
    function brak(a, b, res, dy) { y += dy * F; var x2 = T.fracH(a, b, padL, y); T.str('=' + res, x2, y); T.stepEnd(); }
    function del(b, dy) { y += dy * F; T.str(b, padL, y); }
    function svar(s, dy) { y += (dy || 2.3) * F; k1svar(T, s, padL, y); }
    T.str('a)', padL, y);
    tanke(y, [[['1 cm på kartan är 10 000 cm']], [['i verkligheten. Jag gör om']], [['till meter.']]]);
    brak('10 000', '100', '100', 3.2);
    svar('Svar: 100 m', 2.8);
    tanke(y, [[['Varje cm är 100 m.']]]);
    del('b)', 3.2);
    rad('14·100 m=1 400 m', 2.4);
    rad('1 400 m=1,4 km', 2.3);
    svar('Svar: Stigen är 1,4 km lång.');
    tanke(y, [[['Hur många gånger ryms']], [['100 m i 900 m?']]]);
    del('c)', 3.2);
    brak('900', '100', '9', 3.0);
    svar('Svar: Det är 9 cm på kartan.', 2.8);
    return { acts: acts, contentW: 620, lastBase: y + 0.9 * F, padL: padL };
  });

  /* -------- bestäm skalan (ma1a-7.4 ex 3). Ingen variant. */
  window.HANDSKRIFT.registrera('ma1a-vilkenskala', function (cfg, F) {
    var T = V.mathTools(F), acts = T.acts, padL = T.padL, y = 60;
    var tanke = V.mkTanke(T);
    function rad(s, dy) { y += dy * F; T.str(s, padL, y); T.stepEnd(); }
    function brak(a, b, res, dy) { y += dy * F; var x2 = T.fracH(a, b, padL, y); T.str('=' + res, x2, y); T.stepEnd(); }
    function del(b, dy) { y += dy * F; T.str(b, padL, y); }
    function svar(s, dy) { y += (dy || 2.3) * F; k1svar(T, s, padL, y); }
    T.str('a)', padL, y);
    tanke(y, [[['Samma enhet först.']]]);
    rad('1,6 m=160 cm', 2.6);
    brak('160', '8', '20', 3.2);
    tanke(y, [[['Ritningen är mindre:']], [['1 ska stå först.']]], 1.05);
    svar('Svar: Skalan är 1 : 20.', 3.6);
    del('b)', 3.2);
    rad('4 cm=40 mm', 2.4);
    brak('40', '8', '5', 3.2);
    tanke(y, [[['Ritningen är större:']], [['1 ska stå sist.']]], 1.05);
    svar('Svar: Skalan är 5 : 1.', 3.6);
    return { acts: acts, contentW: 620, lastBase: y + 0.9 * F, padL: padL };
  });

  /* -------- två likformiga trianglar (ma1a-7.4 ex 4). Ingen variant. */
  window.HANDSKRIFT.registrera('ma1a-likformiga', function (cfg, F) {
    var T = V.mathTools(F), acts = T.acts, padL = T.padL, y = 60;
    var tanke = V.mkTanke(T);
    function rad(s, dy) { y += dy * F; T.str(s, padL, y); T.stepEnd(); }
    function brak(a, b, res, dy) { y += dy * F; var x2 = T.fracH(a, b, padL, y); T.str('=' + res, x2, y); T.stepEnd(); }
    function del(b, dy) { y += dy * F; T.str(b, padL, y); }
    function svar(s, dy) { y += (dy || 2.3) * F; k1svar(T, s, padL, y); }
    T.str('a)', padL, y);
    tanke(y, [[['Sidorna 5 cm och 15 cm hör']], [['ihop. Hur många gånger så']], [['lång är den längre?']]]);
    brak('15', '5', '3', 3.2);
    tanke(y, [[['x är i den stora triangeln']], [['och hör ihop med 7 cm.']]], 1.05);
    rad('x=7·3=21', 3.6);
    svar('Svar: x=21 cm');
    tanke(y, [[['y är i den lilla triangeln.']], [['Då dividerar jag med 3.']]]);
    del('b)', 3.2);
    y += 3.0 * F;
    var xx = T.str('y=', padL, y);
    xx = T.fracH('12', '3', xx, y);
    T.str('=4', xx, y);
    T.stepEnd();
    svar('Svar: y=4 cm', 2.8);
    return { acts: acts, contentW: 620, lastBase: y + 0.9 * F, padL: padL };
  });

  /* -------- skuggan och trädet (ma1a-7.4 ex 5). Ingen variant. */
  window.HANDSKRIFT.registrera('ma1a-skugga', function (cfg, F) {
    var T = V.mathTools(F), acts = T.acts, padL = T.padL, y = 60;
    var tanke = V.mkTanke(T);
    function rad(s, dy) { y += dy * F; T.str(s, padL, y); T.stepEnd(); }
    function brak(a, b, res, dy) { y += dy * F; var x2 = T.fracH(a, b, padL, y); T.str('=' + res, x2, y); T.stepEnd(); }
    function svar(s, dy) { y += (dy || 2.3) * F; k1svar(T, s, padL, y); }
    tanke(20, [[['Solen lyser med samma vinkel:']], [['trianglarna är likformiga.']], [['Skuggorna hör ihop.']]], 0);
    brak('12', '1,5', '8', 5.2);
    tanke(y, [[['Skuggan är 8 gånger så lång.']], [['Då är trädet 8 gånger så högt.']]], 1.05);
    rad('h=2,0·8=16', 3.6);
    svar('Svar: Trädet är 16 m högt.');
    return { acts: acts, contentW: 620, lastBase: y + 0.9 * F, padL: padL };
  });

  /* -------- åkern på kartan (ma1a-7.4 ex 6). Ingen variant. */
  window.HANDSKRIFT.registrera('ma1a-akern', function (cfg, F) {
    var T = V.mathTools(F), acts = T.acts, padL = T.padL, y = 60;
    var tanke = V.mkTanke(T);
    function rad(s, dy) { y += dy * F; T.str(s, padL, y); T.stepEnd(); }
    function brak(a, b, res, dy) { y += dy * F; var x2 = T.fracH(a, b, padL, y); T.str('=' + res, x2, y); T.stepEnd(); }
    function svar(s, dy) { y += (dy || 2.3) * F; k1svar(T, s, padL, y); }
    tanke(20, [[['1 cm på kartan är 20 000 cm']], [['i verkligheten. Jag gör om']], [['till meter.']]], 0);
    brak('20 000', '100', '200', 5.2);
    tanke(y, [[['En ruta är en kvadrat']], [['med sidan 200 m.']]], 1.05);
    rad('200 m·200 m=40 000 m^2', 3.6);
    tanke(y, [[['1 hektar är 10 000 m^2.']]]);
    rad('40 000 m^2=4 hektar', 3.0);
    tanke(y, [[['Åkern är 5 rutor.']]]);
    rad('5·4=20', 3.0);
    svar('Svar: Åkern är 20 hektar.');
    return { acts: acts, contentW: 620, lastBase: y + 0.9 * F, padL: padL };
  });

  /* ===== slut etapp 12 ===== */
  /* ===== ma1a-7.5 till 7.7 (etapp 13) ===== */
  /* Tabellen för ma1a-7.5 är genererad tillsammans med textlösningarna (samma tal). */
  var PYTHJOBB = {
    standard: { a: '5,6', b: '4,3', a2: '31,36', b2: '18,49', sum: '49,85', rot: '7,060', sv: 'Svar: Cirka 7,1 m' },
    barn: { a: '2,3', b: '1,4', a2: '5,29', b2: '1,96', sum: '7,25', rot: '2,693', sv: 'Svar: Cirka 2,7 m' },
    bygg: { a: '8,5', b: '6,2', a2: '72,25', b2: '38,44', sum: '110,69', rot: '10,521', sv: 'Svar: Cirka 10,5 m' },
    el: { a: '3,2', b: '6,5', a2: '10,24', b2: '42,25', sum: '52,49', rot: '7,245', sv: 'Svar: Cirka 7,2 m' },
    fordon: { a: '3,1', b: '1,6', a2: '9,61', b2: '2,56', sum: '12,17', rot: '3,489', sv: 'Svar: Cirka 3,5 m' },
    frisor: { a: '0,9', b: '2,1', a2: '0,81', b2: '4,41', sum: '5,22', rot: '2,285', sv: 'Svar: Cirka 2,3 m' },
    handel: { a: '3,5', b: '2,1', a2: '12,25', b2: '4,41', sum: '16,66', rot: '4,082', sv: 'Svar: Cirka 4,1 m' },
    hotell: { a: '3,8', b: '6,4', a2: '14,44', b2: '40,96', sum: '55,4', rot: '7,443', sv: 'Svar: Cirka 7,4 m' },
    industri: { a: '2,5', b: '1,2', a2: '6,25', b2: '1,44', sum: '7,69', rot: '2,773', sv: 'Svar: Cirka 2,8 m' },
    natur: { a: '3,6', b: '1,2', a2: '12,96', b2: '1,44', sum: '14,4', rot: '3,795', sv: 'Svar: Cirka 3,8 m' },
    restaurang: { a: '0,8', b: '1,9', a2: '0,64', b2: '3,61', sum: '4,25', rot: '2,062', sv: 'Svar: Cirka 2,1 m' },
    vvs: { a: '1,7', b: '2,3', a2: '2,89', b2: '5,29', sum: '8,18', rot: '2,860', sv: 'Svar: Cirka 2,9 m' },
    vard: { a: '1,4', b: '1,1', a2: '1,96', b2: '1,21', sum: '3,17', rot: '1,780', sv: 'Svar: Cirka 1,8 m' }
  };

  /* Tabellen för ma1a-7.6 är genererad tillsammans med textlösningarna (samma tal). */
  var LUTNING = {
    standard: { h: '0,6', l: '1,4', raw: '23,20', svar: '23,2', g: '25', jm: 'mindre', svb: 'Svar: Ja, kravet är uppfyllt' },
    barn: { h: '2,6', l: '9,5', raw: '15,31', svar: '15,3', g: '18', jm: 'mindre', svb: 'Svar: Ja, kravet är uppfyllt' },
    bygg: { h: '1,6', l: '4,2', raw: '20,85', svar: '20,9', g: '14', jm: 'mer', svb: 'Svar: Ja, kravet är uppfyllt' },
    el: { h: '4,8', l: '6,5', raw: '36,44', svar: '36,4', g: '30', jm: 'mer', svb: 'Svar: Ja, kravet är uppfyllt' },
    fordon: { h: '2,6', l: '16', raw: '9,23', svar: '9,2', g: '8', jm: 'mer', svb: 'Svar: Nej, kravet är inte uppfyllt' },
    frisor: { h: '12', l: '35', raw: '18,92', svar: '18,9', g: '20', jm: 'mindre', svb: 'Svar: Ja, kravet är uppfyllt' },
    handel: { h: '25', l: '60', raw: '22,62', svar: '22,6', g: '25', jm: 'mindre', svb: 'Svar: Ja, kravet är uppfyllt' },
    hotell: { h: '2,8', l: '4,6', raw: '31,33', svar: '31,3', g: '35', jm: 'mindre', svb: 'Svar: Ja, kravet är uppfyllt' },
    industri: { h: '1,3', l: '2,4', raw: '28,44', svar: '28,4', g: '25', jm: 'mer', svb: 'Svar: Ja, kravet är uppfyllt' },
    natur: { h: '3,5', l: '11', raw: '17,65', svar: '17,7', g: '15', jm: 'mer', svb: 'Svar: Nej, kravet är inte uppfyllt' },
    restaurang: { h: '9', l: '50', raw: '10,20', svar: '10,2', g: '12', jm: 'mindre', svb: 'Svar: Nej, kravet är inte uppfyllt' },
    vvs: { h: '1,3', l: '1,6', raw: '39,09', svar: '39,1', g: '35', jm: 'mer', svb: 'Svar: Ja, kravet är uppfyllt' },
    vard: { h: '18', l: '62', raw: '16,19', svar: '16,2', g: '15', jm: 'mer', svb: 'Svar: Ja, kravet är uppfyllt' }
  };

  /* Tabellen för ma1a-7.7 är genererad tillsammans med textlösningarna (samma tal). */
  var KOMPOSANT = {
    standard: { F: '60', a: '40', fx: '46,0', sx: '46', fy: '38,6', sy: '39' },
    barn: { F: '80', a: '35', fx: '65,5', sx: '66', fy: '45,9', sy: '46' },
    bygg: { F: '200', a: '35', fx: '163,8', sx: '164', fy: '114,7', sy: '115' },
    el: { F: '150', a: '20', fx: '141,0', sx: '141', fy: '51,3', sy: '51' },
    fordon: { F: '900', a: '15', fx: '869,3', sx: '869', fy: '232,9', sy: '233' },
    frisor: { F: '45', a: '35', fx: '36,9', sx: '37', fy: '25,8', sy: '26' },
    handel: { F: '300', a: '35', fx: '245,7', sx: '246', fy: '172,1', sy: '172' },
    hotell: { F: '90', a: '40', fx: '68,9', sx: '69', fy: '57,9', sy: '58' },
    industri: { F: '1 200', a: '25', fx: '1 087,6', sx: '1 088', fy: '507,1', sy: '507' },
    natur: { F: '1 500', a: '20', fx: '1 409,5', sx: '1 410', fy: '513,0', sy: '513' },
    restaurang: { F: '70', a: '35', fx: '57,3', sx: '57', fy: '40,2', sy: '40' },
    vvs: { F: '180', a: '40', fx: '137,9', sx: '138', fy: '115,7', sy: '116' },
    vard: { F: '50', a: '25', fx: '45,3', sx: '45', fy: '21,1', sy: '21' }
  };

  /* ======== Kapitel 7, del 2 (ma1a-7.5 till 7.7). Uppgifternas figurer
   * står redan i uppgiften och ritas inte av (regel 3m). */
  function k7b(T, s, padL, y) { T.str(s, padL, y); T.stepEnd(); }

  /* -------- hypotenusa och katet (ma1a-7.5 ex 1). Ingen variant. */
  window.HANDSKRIFT.registrera('ma1a-pythsida', function (cfg, F) {
    var T = V.mathTools(F), acts = T.acts, padL = T.padL, y = 60;
    var tanke = V.mkTanke(T), ekvOp = V.mkEkvOp(T, !!cfg.vagg);
    function rad(s, dy) { y += (dy || 2.3) * F; T.str(s, padL, y); T.stepEnd(); }
    function roten(bok, tal, res, dy) { y += (dy || 2.6) * F; var x2 = T.str(bok + '=', padL, y); x2 = T.rot(tal, x2 + 0.15 * F, y); if (res) T.str(res, x2, y); T.stepEnd(); }
    function minus(ekv, op) { rad(ekv); y = ekvOp(y, op, padL + T.adv(ekv) + 0.9 * F, ekv) - 2.3 * F; }
    function svar(s) { y += 2.4 * F; k1svar(T, s, padL, y); }
    T.str('a)', padL, y);
    tanke(y, [[['x ligger mitt emot den räta']], [['vinkeln: x är hypotenusan.']]]);
    rad('8^2+6^2=x^2', 2.8);
    rad('64+36=x^2');
    rad('100=x^2');
    tanke(y, [[['Jag drar roten ur båda led.']]]);
    roten('x', '100', '', 3.2);
    rad('x=10');
    svar('Svar: x=10 cm');
    tanke(y, [[['Nu är 13 cm hypotenusan,']], [['och x är en katet.']]]);
    y += 3.4 * F;
    T.str('b)', padL, y);
    rad('x^2+5^2=13^2', 2.4);
    minus('x^2+25=169', '-25');
    rad('x^2=144');
    roten('x', '144', '');
    rad('x=12');
    svar('Svar: x=12 cm');
    return { acts: acts, contentW: 620, lastBase: y + 0.9 * F, padL: padL, ekvval: 1 };
  });

  /* -------- den sneda sidan (ma1a-7.5 ex 2). 13 varianter. */
  window.HANDSKRIFT.registrera('ma1a-pythjobb', function (cfg, F) {
    var d = variant(PYTHJOBB, cfg);
    var T = V.mathTools(F), acts = T.acts, padL = T.padL, y = 60;
    var tanke = V.mkTanke(T);
    function rad(s, dy) { y += (dy || 2.3) * F; T.str(s, padL, y); T.stepEnd(); }
    function roten(bok, tal, res, dy) { y += (dy || 2.6) * F; var x2 = T.str(bok + '=', padL, y); x2 = T.rot(tal, x2 + 0.15 * F, y); if (res) T.str(res, x2, y); T.stepEnd(); }
    function svar(s) { y += 2.4 * F; k1svar(T, s, padL, y); }
    tanke(20, [[['Sidan mitt emot den räta']], [['vinkeln är hypotenusan c.']], [['Kateterna är kända.']]], 0);
    rad('c^2=' + d.a + '^2+' + d.b + '^2', 5.2);
    rad('c^2=' + d.a2 + '+' + d.b2);
    rad('c^2=' + d.sum);
    tanke(y, [[['Jag drar roten ur båda led.']]]);
    roten('c', d.sum, '≈' + d.rot, 3.4);
    svar(d.sv);
    return { acts: acts, contentW: 620, lastBase: y + 0.9 * F, padL: padL };
  });

  /* -------- stegen mot väggen (ma1a-7.5 ex 3). Ingen variant. */
  window.HANDSKRIFT.registrera('ma1a-pythstege', function (cfg, F) {
    var T = V.mathTools(F), acts = T.acts, padL = T.padL, y = 60;
    var tanke = V.mkTanke(T), ekvOp = V.mkEkvOp(T, !!cfg.vagg);
    function rad(s, dy) { y += (dy || 2.3) * F; T.str(s, padL, y); T.stepEnd(); }
    function roten(bok, tal, res, dy) { y += (dy || 2.6) * F; var x2 = T.str(bok + '=', padL, y); x2 = T.rot(tal, x2 + 0.15 * F, y); if (res) T.str(res, x2, y); T.stepEnd(); }
    function minus(ekv, op) { rad(ekv); y = ekvOp(y, op, padL + T.adv(ekv) + 0.9 * F, ekv) - 2.3 * F; }
    function svar(s) { y += 2.4 * F; k1svar(T, s, padL, y); }
    tanke(20, [[['Stegen är hypotenusan.']], [['Höjden h är en katet.']]], 0);
    rad('h^2+1,0^2=4,0^2', 5.2);
    minus('h^2+1=16', '-1');
    rad('h^2=15');
    tanke(y, [[['Jag drar roten ur båda led.']]]);
    roten('h', '15', '≈3,873', 3.2);
    svar('Svar: Stegen når cirka 3,9 m upp.');
    return { acts: acts, contentW: 620, lastBase: y + 0.9 * F, padL: padL, ekvval: 1 };
  });

  /* -------- tältets höjd (ma1a-7.5 ex 4). Ingen variant. */
  window.HANDSKRIFT.registrera('ma1a-pythtalt', function (cfg, F) {
    var T = V.mathTools(F), acts = T.acts, padL = T.padL, y = 60;
    var tanke = V.mkTanke(T), ekvOp = V.mkEkvOp(T, !!cfg.vagg);
    function rad(s, dy) { y += (dy || 2.3) * F; T.str(s, padL, y); T.stepEnd(); }
    function roten(bok, tal, res, dy) { y += (dy || 2.6) * F; var x2 = T.str(bok + '=', padL, y); x2 = T.rot(tal, x2 + 0.15 * F, y); if (res) T.str(res, x2, y); T.stepEnd(); }
    function minus(ekv, op) { rad(ekv); y = ekvOp(y, op, padL + T.adv(ekv) + 0.9 * F, ekv) - 2.3 * F; }
    function svar(s) { y += 2.4 * F; k1svar(T, s, padL, y); }
    tanke(20, [[['Höjden delar tältet i två']], [['rätvinkliga trianglar. En']], [['katet är halva bredden.']]], 0);
    y += 5.4 * F;
    var xx = T.fracH('2,4', '2', padL, y);
    T.str('=1,2', xx, y);
    T.stepEnd();
    tanke(y, [[['2,0 m är hypotenusan.']], [['Höjden h är en katet.']]], 1.05);
    rad('h^2+1,2^2=2,0^2', 3.8);
    minus('h^2+1,44=4', '-1,44');
    rad('h^2=2,56');
    roten('h', '2,56', '');
    rad('h=1,6');
    svar('Svar: Tältet är 1,6 m högt.');
    return { acts: acts, contentW: 620, lastBase: y + 0.9 * F, padL: padL, ekvval: 1 };
  });

  /* -------- är triangeln rätvinklig? (ma1a-7.5 ex 5). Ingen variant. */
  window.HANDSKRIFT.registrera('ma1a-rattvinkel', function (cfg, F) {
    var T = V.mathTools(F), acts = T.acts, padL = T.padL, y = 60;
    var tanke = V.mkTanke(T);
    function rad(s, dy) { y += (dy || 2.3) * F; T.str(s, padL, y); T.stepEnd(); }
    function svar(s) { y += 2.4 * F; k1svar(T, s, padL, y); }
    T.str('a)', padL, y);
    tanke(y, [[['Först de två kortaste sidorna,']], [['sedan den längsta.']]]);
    rad('8^2+15^2=64+225=289', 4.0);
    rad('17^2=289');
    tanke(y, [[['Lika: vinkeln är rät.']]]);
    svar('Svar: Ja, triangeln är rätvinklig.');
    y += 3.2 * F;
    T.str('b)', padL, y);
    rad('7^2+9^2=49+81=130', 2.4);
    rad('11^2=121');
    tanke(y, [[['130 och 121 är inte lika.']]]);
    svar('Svar: Nej, triangeln är inte rätvinklig.');
    return { acts: acts, contentW: 620, lastBase: y + 0.9 * F, padL: padL };
  });

  /* -------- en sida och en vinkel (ma1a-7.6 ex 1). Ingen variant. */
  window.HANDSKRIFT.registrera('ma1a-trigsida', function (cfg, F) {
    var T = V.mathTools(F), acts = T.acts, padL = T.padL, y, xx;
    var tanke = V.mkTanke(T), vagg = !!cfg.vagg, ekvOp = V.mkEkvOp(T, vagg), BLUE = V.BLUE;
    tanke(20, [
      [['8 cm är närliggande katet och']],
      [['x är motstående: tangens.']]
    ], 0);
    y = 180;
    T.str('a)', padL, y);
    y += 2.8 * F;
    xx = T.str('tan 35°=', padL, y);
    T.fracH('x', '8', xx, y);
    T.stepEnd();
    tanke(y, [
      [['Jag multiplicerar båda led']],
      [['med 8.']]
    ], 1.05);
    y = ekvOp(y, '·8', padL + T.adv('tan 35°=') + T.fracW('x', '8') + 0.9 * F, function (yy) {
      var x2 = T.str('tan 35°', padL, yy);
      x2 = T.str('·8', x2, yy, BLUE);
      x2 = T.str('=', x2, yy);
      x2 = T.fracH('x', '8', x2, yy);
      T.str('·8', x2, yy, BLUE);
    }, { dy: 3.2, dyRes: 3.0, dyVagg: 2.9, vopt: { h0: 1.25, h1: 1.15 } });
    k7rad(T, '8·tan 35°=x', padL, y);
    y += 2.2 * F;
    k7rad(T, 'x≈5,60', padL, y);
    y += 2.4 * F;
    k1svar(T, 'Svar: Cirka 5,6 cm', padL, y);
    tanke(y, [
      [['12 cm är hypotenusan och x är']],
      [['närliggande katet: cosinus.']]
    ]);
    y += 3.4 * F;
    T.str('b)', padL, y);
    y += 2.8 * F;
    xx = T.str('cos 40°=', padL, y);
    T.fracH('x', '12', xx, y);
    T.stepEnd();
    y = ekvOp(y, '·12', padL + T.adv('cos 40°=') + T.fracW('x', '12') + 0.9 * F, function (yy) {
      var x2 = T.str('cos 40°', padL, yy);
      x2 = T.str('·12', x2, yy, BLUE);
      x2 = T.str('=', x2, yy);
      x2 = T.fracH('x', '12', x2, yy);
      T.str('·12', x2, yy, BLUE);
    }, { dy: 3.2, dyRes: 3.0, dyVagg: 2.9, vopt: { h0: 1.25, h1: 1.15 } });
    k7rad(T, '12·cos 40°=x', padL, y);
    y += 2.2 * F;
    k7rad(T, 'x≈9,19', padL, y);
    tanke(y, [
      [['Hypotenusan är längst. 9,19 är']],
      [['mindre än 12, så det stämmer.']]
    ]);
    y += 2.4 * F;
    k1svar(T, 'Svar: Cirka 9,2 cm', padL, y);
    return { acts: acts, contentW: 620, lastBase: y + 0.9 * F, padL: padL, ekvval: 1 };
  });

  /* -------- x i nämnaren (ma1a-7.6 ex 2). Ingen variant.
   * Båda redovisningslägena via mkEkvOp. */
  window.HANDSKRIFT.registrera('ma1a-trignamnare', function (cfg, F) {
    var T = V.mathTools(F), acts = T.acts, padL = T.padL, y, xx;
    var tanke = V.mkTanke(T), vagg = !!cfg.vagg, ekvOp = V.mkEkvOp(T, vagg), BLUE = V.BLUE;
    var xw = padL + T.adv('x·sin 70°=6') + 0.9 * F;
    tanke(20, [
      [['Väggen är hypotenusan och 6 m är']],
      [['motstående katet: sinus.']]
    ], 0);
    y = 240;
    xx = T.str('sin 70°=', padL, y);
    T.fracH('6', 'x', xx, y);
    T.stepEnd();
    tanke(y, [
      [['x står i nämnaren. Jag']],
      [['multiplicerar båda led med x.']]
    ], 1.05);
    y = ekvOp(y, '·x', xw, function (yy) {
      var x2 = T.str('sin 70°', padL, yy);
      x2 = T.str('·x', x2, yy, BLUE);
      x2 = T.str('=', x2, yy);
      x2 = T.fracH('6', 'x', x2, yy);
      T.str('·x', x2, yy, BLUE);
    }, { dy: 3.2, dyRes: 3.0, dyVagg: 2.9, vopt: { h0: 1.25, h1: 1.15 } });
    k7rad(T, 'x·sin 70°=6', padL, y);
    tanke(y, [
      [['Nu dividerar jag båda led']],
      [['med sin 70°.']]
    ]);
    y = ekvOp(y, '/sin 70°', xw, 'x·sin 70°=6', { dyVagg: 2.9 });
    xx = T.str('x=', padL, y);
    xx = T.fracH('6', 'sin 70°', xx, y);
    T.str('≈6,39', xx, y);
    T.stepEnd();
    tanke(y, [
      [['Hypotenusan ska vara längre']],
      [['än 6 m. Det stämmer.']]
    ], 1.05);
    y += 3.2 * F;
    k1svar(T, 'Svar: Cirka 6,4 m', padL, y);
    return { acts: acts, contentW: 620, lastBase: y + 0.9 * F, padL: padL, ekvval: 1 };
  });

  /* -------- vinkel ur två sidor (ma1a-7.6 ex 3). Ingen variant. */
  window.HANDSKRIFT.registrera('ma1a-trigvinkel', function (cfg, F) {
    var T = V.mathTools(F), acts = T.acts, padL = T.padL, y, xx;
    var tanke = V.mkTanke(T);
    tanke(20, [
      [['3 cm är motstående katet och']],
      [['5 cm är hypotenusan: sinus.']]
    ], 0);
    y = 200;
    xx = T.str('sin α=', padL, y);
    T.fracH('3', '5', xx, y);
    T.stepEnd();
    y += 3.8 * F;
    xx = T.str('α=sin^−^1', padL, y);
    xx = T.parenFrac('3', '5', null, xx + 0.14 * F, y);
    T.str('≈36,87°', xx, y);
    T.stepEnd();
    y += 3.0 * F;
    k1svar(T, 'Svar: Cirka 36,9°', padL, y);
    return { acts: acts, contentW: 620, lastBase: y + 0.9 * F, padL: padL };
  });

  /* -------- lutningen (ma1a-7.6 ex 4). 13 varianter. */
  window.HANDSKRIFT.registrera('ma1a-lutning', function (cfg, F) {
    var d = variant(LUTNING, cfg);
    var T = V.mathTools(F), acts = T.acts, padL = T.padL, y, xx;
    var tanke = V.mkTanke(T);
    tanke(20, [
      [['Höjden är motstående katet och']],
      [['längden närliggande: tangens.']]
    ], 0);
    y = 180;
    T.str('a)', padL, y);
    y += 2.8 * F;
    xx = T.str('tan α=', padL, y);
    T.fracH(d.h, d.l, xx, y);
    T.stepEnd();
    y += 3.8 * F;
    xx = T.str('α=tan^−^1', padL, y);
    xx = T.parenFrac(d.h, d.l, null, xx + 0.14 * F, y);
    T.str('≈' + d.raw + '°', xx, y);
    T.stepEnd();
    y += 3.0 * F;
    k1svar(T, 'Svar: Cirka ' + d.svar + '°', padL, y);
    tanke(y, [
      [['Jag jämför med kravet, ' + d.g + '°.']]
    ]);
    y += 3.4 * F;
    T.str('b)', padL, y);
    y += 2.2 * F;
    k7rad(T, d.svar + '° är ' + d.jm + ' än ' + d.g + '°', padL, y);
    y += 2.4 * F;
    k1svar(T, d.svb, padL, y);
    return { acts: acts, contentW: 620, lastBase: y + 0.9 * F, padL: padL };
  });

  /* -------- två som drar (ma1a-7.7 ex 1). Ingen variant. */
  window.HANDSKRIFT.registrera('ma1a-krafter', function (cfg, F) {
    var T = V.mathTools(F), acts = T.acts, padL = T.padL, y, xx;
    var tanke = V.mkTanke(T);
    tanke(20, [
      [['De drar åt samma håll.']],
      [['Jag lägger ihop krafterna.']]
    ], 0);
    y = 180;
    T.str('a)', padL, y);
    y += 2.2 * F;
    k7rad(T, 'F_R=300+200=500', padL, y);
    y += 2.4 * F;
    k1svar(T, 'Svar: 500 N åt höger', padL, y);
    tanke(y, [
      [['De drar åt motsatt håll. Jag drar']],
      [['bort den mindre från den större.']]
    ]);
    y += 3.4 * F;
    T.str('b)', padL, y);
    y += 2.2 * F;
    k7rad(T, 'F_R=300-200=100', padL, y);
    tanke(y, [
      [['Den större kraften, 300 N,']],
      [['drar åt höger.']]
    ]);
    y += 2.4 * F;
    k1svar(T, 'Svar: 100 N åt höger', padL, y);
    return { acts: acts, contentW: 620, lastBase: y + 0.9 * F, padL: padL };
  });

  /* -------- komposanter (ma1a-7.7 ex 3). 13 varianter. */
  window.HANDSKRIFT.registrera('ma1a-komposant', function (cfg, F) {
    var d = variant(KOMPOSANT, cfg);
    var T = V.mathTools(F), acts = T.acts, padL = T.padL, y, xx;
    var tanke = V.mkTanke(T);
    tanke(20, [
      [['Kraften är hypotenusan och F_x']],
      [['är närliggande katet: cosinus.']]
    ], 0);
    y = 180;
    T.str('a)', padL, y);
    y += 2.2 * F;
    k7rad(T, 'F_x=F·cos α', padL, y);
    y += 2.2 * F;
    k7rad(T, 'F_x=' + d.F + '·cos ' + d.a + '°≈' + d.fx, padL, y);
    y += 2.4 * F;
    k1svar(T, 'Svar: Cirka ' + d.sx + ' N', padL, y);
    tanke(y, [
      [['F_y är lika lång som motstående']],
      [['katet: sinus.']]
    ]);
    y += 3.4 * F;
    T.str('b)', padL, y);
    y += 2.2 * F;
    k7rad(T, 'F_y=F·sin α', padL, y);
    y += 2.2 * F;
    k7rad(T, 'F_y=' + d.F + '·sin ' + d.a + '°≈' + d.fy, padL, y);
    y += 2.4 * F;
    k1svar(T, 'Svar: Cirka ' + d.sy + ' N', padL, y);
    return { acts: acts, contentW: 620, lastBase: y + 0.9 * F, padL: padL };
  });

  /* -------- två rep i rät vinkel (ma1a-7.7 ex 2). Ingen variant. */
  window.HANDSKRIFT.registrera('ma1a-resultant', function (cfg, F) {
    var T = V.mathTools(F), acts = T.acts, padL = T.padL, y, xx;
    var tanke = V.mkTanke(T);
    tanke(20, [
      [['Krafterna är kateter och F_R är']],
      [['hypotenusan: Pythagoras sats.']]
    ], 0);
    y = 180;
    T.str('a)', padL, y);
    y += 2.2 * F;
    k7rad(T, 'F_R^2=300^2+400^2', padL, y);
    y += 2.2 * F;
    k7rad(T, 'F_R^2=90 000+160 000', padL, y);
    y += 2.2 * F;
    k7rad(T, 'F_R^2=250 000', padL, y);
    tanke(y, [
      [['Jag drar roten ur båda led.']]
    ]);
    y += 2.4 * F;
    xx = T.str('F_R=', padL, y);
    xx = T.rot('250 000', xx + 0.15 * F, y);
    T.str('=500', xx, y);
    T.stepEnd();
    tanke(y, [
      [['Större än varje kraft men mindre']],
      [['än summan 700 N. Det är rimligt.']]
    ]);
    y += 2.4 * F;
    k1svar(T, 'Svar: 500 N', padL, y);
    tanke(y, [
      [['300 N är närliggande katet och']],
      [['400 N motstående: tangens.']]
    ]);
    y += 3.4 * F;
    T.str('b)', padL, y);
    y += 2.8 * F;
    xx = T.str('tan α=', padL, y);
    T.fracH('400', '300', xx, y);
    T.stepEnd();
    y += 3.8 * F;
    xx = T.str('α=tan^−^1', padL, y);
    xx = T.parenFrac('400', '300', null, xx + 0.14 * F, y);
    T.str('≈53,13°', xx, y);
    T.stepEnd();
    y += 3.0 * F;
    k1svar(T, 'Svar: Cirka 53,1°', padL, y);
    return { acts: acts, contentW: 620, lastBase: y + 0.9 * F, padL: padL };
  });

  /* ===== slut etapp 13 ===== */
  /* ===== ma1a-8.1 till 8.3 (etapp 14a) ===== */
  /* Tabellen för ma1a-8.1 är genererad tillsammans med textlösningarna (samma tal). */
  var RELFREK = {
    standard: { rub: 'Andelen försenade resor', k: '30', n: '200', P: '0,15', pr: '15', N: '20', b: '3', enh: 'resor' },
    barn: { rub: 'Andelen inställda utflykter', k: '18', n: '120', P: '0,15', pr: '15', N: '40', b: '6', enh: 'utflykter' },
    bygg: { rub: 'Andelen trasiga plattor', k: '24', n: '800', P: '0,03', pr: '3', N: '1 200', b: '36', enh: 'plattor' },
    el: { rub: 'Andelen trasiga lampor', k: '8', n: '400', P: '0,02', pr: '2', N: '250', b: '5', enh: 'lampor' },
    fordon: { rub: 'Andelen bilar med nya belägg', k: '60', n: '300', P: '0,2', pr: '20', N: '45', b: '9', enh: 'bilar' },
    frisor: { rub: 'Andelen missade tider', k: '20', n: '400', P: '0,05', pr: '5', N: '60', b: '3', enh: 'tider' },
    handel: { rub: 'Andelen återlämnade par', k: '48', n: '600', P: '0,08', pr: '8', N: '250', b: '20', enh: 'par' },
    hotell: { rub: 'Andelen glutenfria frukostar', k: '40', n: '500', P: '0,08', pr: '8', N: '150', b: '12', enh: 'gäster' },
    industri: { rub: 'Andelen felaktiga detaljer', k: '36', n: '1 200', P: '0,03', pr: '3', N: '5 000', b: '150', enh: 'detaljer' },
    natur: { rub: 'Andelen frön som grodde', k: '340', n: '400', P: '0,85', pr: '85', N: '2 000', b: '1 700', enh: 'frön' },
    restaurang: { rub: 'Andelen vegetariska luncher', k: '40', n: '250', P: '0,16', pr: '16', N: '150', b: '24', enh: 'gäster' },
    vvs: { rub: 'Andelen jobb med droppande kran', k: '30', n: '200', P: '0,15', pr: '15', N: '40', b: '6', enh: 'jobb' },
    vard: { rub: 'Andelen illamående patienter', k: '45', n: '300', P: '0,15', pr: '15', N: '40', b: '6', enh: 'patienter' }
  };

  /* Tabellen för ma1a-8.2 är genererad tillsammans med textlösningarna (samma tal). */
  var TRADJOBB = {
    standard: { p: '0,6', q: '0,7', p1: '0,4', q1: '0,3', A: '0,42', Ap: '42', B: '0,12', Bp: '12', ja: 'grönt', nej: 'rött', s1: 'ljus 1', s2: 'ljus 2', at: 'två gröna', bt: 'två röda' },
    barn: { p: '0,8', q: '0,6', p1: '0,2', q1: '0,4', A: '0,48', Ap: '48', B: '0,08', Bp: '8', ja: 'uppehåll', nej: 'regn', s1: 'torsdag', s2: 'fredag', at: 'två dagar uppehåll', bt: 'två dagar regn' },
    bygg: { p: '0,9', q: '0,7', p1: '0,1', q1: '0,3', A: '0,63', Ap: '63', B: '0,03', Bp: '3', ja: 'i tid', nej: 'sen', s1: 'armering', s2: 'betong', at: 'båda i tid', bt: 'båda sena' },
    el: { p: '0,9', q: '0,8', p1: '0,1', q1: '0,2', A: '0,72', Ap: '72', B: '0,02', Bp: '2', ja: 'hel', nej: 'trasig', s1: 'sensor', s2: 'siren', at: 'båda hela', bt: 'båda trasiga' },
    fordon: { p: '0,9', q: '0,6', p1: '0,1', q1: '0,4', A: '0,54', Ap: '54', B: '0,04', Bp: '4', ja: 'i tid', nej: 'sen', s1: 'bil 1', s2: 'bil 2', at: 'båda i tid', bt: 'båda sena' },
    frisor: { p: '0,9', q: '0,7', p1: '0,1', q1: '0,3', A: '0,63', Ap: '63', B: '0,03', Bp: '3', ja: 'i tid', nej: 'sen', s1: 'hårfärg', s2: 'schampo', at: 'båda i tid', bt: 'båda sena' },
    handel: { p: '0,8', q: '0,7', p1: '0,2', q1: '0,3', A: '0,56', Ap: '56', B: '0,06', Bp: '6', ja: 'i tid', nej: 'sen', s1: 'vara 1', s2: 'vara 2', at: 'båda i tid', bt: 'båda sena' },
    hotell: { p: '0,8', q: '0,9', p1: '0,2', q1: '0,1', A: '0,72', Ap: '72', B: '0,02', Bp: '2', ja: 'i tid', nej: 'sen', s1: 'flyg', s2: 'buss', at: 'båda i tid', bt: 'båda sena' },
    industri: { p: '0,8', q: '0,9', p1: '0,2', q1: '0,1', A: '0,72', Ap: '72', B: '0,02', Bp: '2', ja: 'i drift', nej: 'stopp', s1: 'maskin 1', s2: 'maskin 2', at: 'båda i drift', bt: 'båda stopp' },
    natur: { p: '0,7', q: '0,8', p1: '0,3', q1: '0,2', A: '0,56', Ap: '56', B: '0,06', Bp: '6', ja: 'torrt', nej: 'regn', s1: 'dag 1', s2: 'dag 2', at: 'två torra dagar', bt: 'två dagar regn' },
    restaurang: { p: '0,9', q: '0,8', p1: '0,1', q1: '0,2', A: '0,72', Ap: '72', B: '0,02', Bp: '2', ja: 'i tid', nej: 'sen', s1: 'fisk', s2: 'grönsaker', at: 'båda i tid', bt: 'båda sena' },
    vvs: { p: '0,4', q: '0,7', p1: '0,6', q1: '0,3', A: '0,28', Ap: '28', B: '0,18', Bp: '18', ja: 'får', nej: 'får inte', s1: 'jobb 1', s2: 'jobb 2', at: 'båda jobben', bt: 'inget jobb' },
    vard: { p: '0,6', q: '0,7', p1: '0,4', q1: '0,3', A: '0,42', Ap: '42', B: '0,12', Bp: '12', ja: 'kan', nej: 'kan inte', s1: 'Ali', s2: 'Sara', at: 'båda kan', bt: 'ingen kan' }
  };

  /* Tabellen för ma1a-8.3 är genererad tillsammans med textlösningarna (samma tal). */
  var MINSTEN = {
    standard: { p: '0,05', q: '0,95', n: '^2^0', I: '0,3584...', M: '0,6415...', svar: '64', ing: 'inget föremål', min: 'minst ett' },
    barn: { p: '0,1', q: '0,9', n: '^1^2', I: '0,2824...', M: '0,7175...', svar: '72', ing: 'inget barn', min: 'minst ett' },
    bygg: { p: '0,05', q: '0,95', n: '^1^0', I: '0,5987...', M: '0,4012...', svar: '40', ing: 'ingen skadad', min: 'minst en' },
    el: { p: '0,05', q: '0,95', n: '^8', I: '0,6634...', M: '0,3365...', svar: '34', ing: 'inget trasigt', min: 'minst ett' },
    fordon: { p: '0,1', q: '0,9', n: '^6', I: '0,5314...', M: '0,4685...', svar: '47', ing: 'inget stopp', min: 'minst ett' },
    frisor: { p: '0,3', q: '0,7', n: '^4', I: '0,2400...', M: '0,7599...', svar: '76', ing: 'ingen bokar', min: 'minst en' },
    handel: { p: '0,05', q: '0,95', n: '^1^2', I: '0,5403...', M: '0,4596...', svar: '46', ing: 'ingen', min: 'minst en' },
    hotell: { p: '0,2', q: '0,8', n: '^6', I: '0,2621...', M: '0,7378...', svar: '74', ing: 'ingen', min: 'minst en' },
    industri: { p: '0,1', q: '0,9', n: '^5', I: '0,5904...', M: '0,4095...', svar: '41', ing: 'inget stopp', min: 'minst ett' },
    natur: { p: '0,15', q: '0,85', n: '^6', I: '0,3771...', M: '0,6228...', svar: '62', ing: 'ingen dör', min: 'minst en' },
    restaurang: { p: '0,2', q: '0,8', n: '^8', I: '0,1677...', M: '0,8322...', svar: '83', ing: 'ingen', min: 'minst en' },
    vvs: { p: '0,1', q: '0,9', n: '^7', I: '0,4782...', M: '0,5217...', svar: '52', ing: 'ingen läcker', min: 'minst en' },
    vard: { p: '0,05', q: '0,95', n: '^1^4', I: '0,4876...', M: '0,5123...', svar: '51', ing: 'inget tas om', min: 'minst ett' }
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
   * nodnamn, rub = rubriker över stegen. slut = bokstäver i blått vid
   * vägarnas slut (vilken deluppgift vägen hör till). */
  function k8trad(T, x0, ymid, g1, g2, n1, n2, rub) {
    var F = T.s * 100, d1 = 84, d2 = 42, xa = x0 + 140;
    var ys = [ymid - d1, ymid + d1];
    var ye = [ys[0] - d2, ys[0] + d2, ys[1] - d2, ys[1] + d2];
    var nb = Math.max(T.adv(n1[0], 0.62), T.adv(n1[1], 0.62));
    var nb2 = Math.max(T.adv(n2[0], 0.62), T.adv(n2[1], 0.62));
    var xb = xa + nb + 6 + 136;
    if (rub) {
      var yr = ye[0] - (typeof g2[0] === 'string' ? 1.0 : 1.35) * F;
      T.str(rub[0], xa - 14 + nb / 2 - T.adv(rub[0], 0.55) / 2, yr, null, 0.55);
      T.str(rub[1], xb - 6 + nb2 / 2 - T.adv(rub[1], 0.55) / 2, yr, null, 0.55);
      T.pause(160);
    }
    [0, 1].forEach(function (i) {
      T.line([x0, ymid], [xa - 22, ys[i]]);
      k8etikett(T, g1[i], [x0, ymid], [xa - 22, ys[i]]);
      T.pause(140);
    });
    T.str(n1[0], xa - 14, ys[0] + 0.20 * F, null, 0.62);
    T.str(n1[1], xa - 14, ys[1] + 0.20 * F, null, 0.62);
    T.pause(160);
    for (var j = 0; j < 4; j++) {
      var yp = ys[j >> 1], xs = xa - 6 + T.adv(n1[j >> 1], 0.62);
      T.line([xs, yp], [xb - 12, ye[j]]);
      k8etikett(T, g2[j], [xs, yp], [xb - 12, ye[j]]);
      T.str(n2[j], xb - 6, ye[j] + 0.20 * F, null, 0.62);
      T.pause(120);
    }
    return { bottom: ye[3], marke: function (j, b) { T.str(b, xb + 14 + nb2, ye[j] + 0.20 * F, V.BLUE, 0.62); } };
  }

  /* -------- tärning och godispåse (ma1a-8.1 ex 1). Ingen variant. */
  window.HANDSKRIFT.registrera('ma1a-tarning', function (cfg, F) {
    var T = V.mathTools(F), acts = T.acts, padL = T.padL, y, xx;
    var tanke = V.mkTanke(T);
    tanke(20, [[['a) Minst 5 är 5 eller 6.']], [['Det är 2 av 6 utfall.']]], 0);
    y = 190;
    T.str('a)', padL, y);
    y += 2.8 * F;
    xx = T.str('P(minst 5)=', padL, y);
    xx = T.fracH('2', '6', xx, y);
    xx = T.str('=', xx, y);
    xx = T.fracH('1', '3', xx, y);
    T.str('≈0,33', xx, y);
    T.stepEnd();
    y += 3.2 * F;
    k8svarBrak(T, '1', '3', ', cirka 33 %', padL, y);
    tanke(y + 0.7 * F, [[['b) Först räknar jag alla']], [['karameller.']]]);
    y += 4.4 * F;
    T.str('b)', padL, y);
    y += 2.2 * F;
    k8steg(T, '5+3+2=10', padL, y);
    y += 2.8 * F;
    xx = T.str('P(röd)=', padL, y);
    xx = T.fracH('5', '10', xx, y);
    T.str('=0,5=50 %', xx, y);
    T.stepEnd();
    y += 3.0 * F;
    k1svar(T, 'Svar: 50 %', padL, y);
    return { acts: acts, contentW: 620, lastBase: y + 0.9 * F, padL: padL };
  });

  /* -------- sannolikhet ur erfarenhet (ma1a-8.1 ex 2). 13 varianter. */
  window.HANDSKRIFT.registrera('ma1a-relfrek', function (cfg, F) {
    var d = variant(RELFREK, cfg);
    var T = V.mathTools(F), acts = T.acts, padL = T.padL, y, xx;
    var tanke = V.mkTanke(T);
    tanke(20, [[['a) Hur stor andel av gångerna']], [['hände det?']]], 0);
    y = 190;
    T.str('a)', padL, y);
    y += 3.8 * F;
    k1rubrik(T, d.rub, padL, y - 0.55 * F, F);
    xx = T.fracH(d.k, d.n, padL, y);
    T.str('=' + d.P + '=' + d.pr + ' %', xx, y);
    T.stepEnd();
    y += 3.0 * F;
    k1svar(T, 'Svar: Cirka ' + d.pr + ' %', padL, y);
    tanke(y, [[['b) Sannolikheten gånger']], [['antalet.']]]);
    y += 3.6 * F;
    T.str('b)', padL, y);
    y += 2.2 * F;
    k8steg(T, d.P + '·' + d.N + '=' + d.b, padL, y);
    y += 2.4 * F;
    k1svar(T, 'Svar: Cirka ' + d.b + ' ' + d.enh, padL, y);
    return { acts: acts, contentW: 620, lastBase: y + 0.9 * F, padL: padL };
  });

  /* -------- summan av två tärningar (ma1a-8.1 ex 3). Ingen variant. */
  window.HANDSKRIFT.registrera('ma1a-tvatarn', function (cfg, F) {
    var T = V.mathTools(F), acts = T.acts, padL = T.padL, y, xx;
    var tanke = V.mkTanke(T);
    tanke(20, [[['a) Summan 7 står i 6 av']], [['de 36 rutorna.']]], 0);
    y = 190;
    T.str('a)', padL, y);
    y += 2.8 * F;
    xx = T.str('P(summan 7)=', padL, y);
    xx = T.fracH('6', '36', xx, y);
    xx = T.str('=', xx, y);
    xx = T.fracH('1', '6', xx, y);
    T.str('≈0,17', xx, y);
    T.stepEnd();
    y += 3.2 * F;
    k8svarBrak(T, '1', '6', ', cirka 17 %', padL, y);
    tanke(y + 0.7 * F, [[['b) 1 och 3, 2 och 2, 3 och 1:']], [['3 rutor.']]]);
    y += 4.4 * F;
    T.str('b)', padL, y);
    y += 2.8 * F;
    xx = T.str('P(summan 4)=', padL, y);
    xx = T.fracH('3', '36', xx, y);
    xx = T.str('=', xx, y);
    xx = T.fracH('1', '12', xx, y);
    T.str('≈0,08', xx, y);
    T.stepEnd();
    y += 3.2 * F;
    k8svarBrak(T, '1', '12', ', cirka 8 %', padL, y);
    return { acts: acts, contentW: 620, lastBase: y + 0.9 * F, padL: padL };
  });

  /* -------- två slantar i ett träddiagram (ma1a-8.2 ex 1). Ingen variant. */
  window.HANDSKRIFT.registrera('ma1a-gissa', function (cfg, F) {
    var T = V.mathTools(F), acts = T.acts, padL = T.padL, y, xx;
    var tanke = V.mkTanke(T);
    var r = ['1', '5'], f = ['4', '5'];
    tanke(20, [[['Ett av fem svar är rätt.']], [['Fyra av fem är fel.']]], 0);
    var A = k8trad(T, padL + 20, 390, [r, f], [r, f, r, f], ['rätt', 'fel'], ['rätt', 'fel', 'rätt', 'fel'], ['fråga 1', 'fråga 2']);
    T.stepEnd();
    tanke(A.bottom + 24, [[['a) Rätt och rätt är en väg.']], [['Längs en väg multiplicerar jag.']]], 0);
    A.marke(0, 'a)');
    y = A.bottom + 4.4 * F;
    T.str('a)', padL, y);
    y += 2.8 * F;
    xx = T.str('P(båda rätt)=', padL, y);
    xx = T.fracH('1', '5', xx, y);
    xx = T.mul(xx, y);
    xx = T.fracH('1', '5', xx, y);
    xx = T.str('=', xx, y);
    xx = T.fracH('1', '25', xx, y);
    T.str('=4 %', xx, y);
    T.stepEnd();
    y += 3.0 * F;
    k1svar(T, 'Svar: 4 %', padL, y);
    tanke(y, [[['b) Rätt och fel, eller fel och']], [['rätt. Två vägar passar, så jag']], [['adderar dem.']]]);
    A.marke(1, 'b)');
    A.marke(2, 'b)');
    y += 4.2 * F;
    T.str('b)', padL, y);
    y += 2.8 * F;
    xx = T.str('Varje väg: ', padL, y);
    xx = T.fracH('1', '5', xx, y);
    xx = T.mul(xx, y);
    xx = T.fracH('4', '5', xx, y);
    xx = T.str('=', xx, y);
    xx = T.fracH('4', '25', xx, y);
    T.stepEnd();
    y += 3.4 * F;
    xx = T.str('P(ett rätt)=', padL, y);
    xx = T.fracH('4', '25', xx, y);
    xx = T.str('+', xx, y);
    xx = T.fracH('4', '25', xx, y);
    xx = T.str('=', xx, y);
    xx = T.fracH('8', '25', xx, y);
    T.str('=32 %', xx, y);
    T.stepEnd();
    y += 3.0 * F;
    k1svar(T, 'Svar: 32 %', padL, y);
    return { acts: acts, contentW: 620, lastBase: y + 0.9 * F, padL: padL };
  });

  /* -------- två oberoende steg i arbetet (ma1a-8.2 ex 2). 13 varianter. */
  window.HANDSKRIFT.registrera('ma1a-tradjobb', function (cfg, F) {
    var T = V.mathTools(F), acts = T.acts, padL = T.padL, y;
    var tanke = V.mkTanke(T);
    var d = variant(TRADJOBB, cfg);
    tanke(20, [[['Grenarna från samma punkt']], [['blir tillsammans 1:']], [['1-' + d.p + '=' + d.p1 + ' och 1-' + d.q + '=' + d.q1 + '.']]], 0);
    var A = k8trad(T, padL + 20, 390, [d.p, d.p1], [d.q, d.q1, d.q, d.q1], [d.ja, d.nej], [d.ja, d.nej, d.ja, d.nej], [d.s1, d.s2]);
    T.stepEnd();
    tanke(A.bottom + 24, [[['a) Det är den översta vägen.']], [['Jag multiplicerar längs den.']]], 0);
    A.marke(0, 'a)');
    y = A.bottom + 4.4 * F;
    T.str('a)', padL, y);
    y += 2.4 * F;
    k8steg(T, 'P(' + d.at + ')=' + d.p + '·' + d.q + '=' + d.A, padL, y);
    y += 2.4 * F;
    k1svar(T, 'Svar: ' + d.Ap + ' %', padL, y);
    tanke(y, [[['b) Nu är det den nedersta vägen.']]]);
    A.marke(3, 'b)');
    y += 3.2 * F;
    T.str('b)', padL, y);
    y += 2.4 * F;
    k8steg(T, 'P(' + d.bt + ')=' + d.p1 + '·' + d.q1 + '=' + d.B, padL, y);
    y += 2.4 * F;
    k1svar(T, 'Svar: ' + d.Bp + ' %', padL, y);
    return { acts: acts, contentW: 620, lastBase: y + 0.9 * F, padL: padL };
  });

  /* -------- utan att lägga tillbaka (ma1a-8.2 ex 3). Ingen variant. */
  window.HANDSKRIFT.registrera('ma1a-batterier', function (cfg, F) {
    var T = V.mathTools(F), acts = T.acts, padL = T.padL, y, xx;
    var tanke = V.mkTanke(T);
    tanke(20, [[['Jag lägger inte tillbaka, så']], [['bara 4 batterier finns kvar']], [['i andra steget.']]], 0);
    var A = k8trad(T, padL + 20, 390, [['2', '5'], ['3', '5']], [['1', '4'], ['3', '4'], ['2', '4'], ['2', '4']],
      ['slut', 'helt'], ['slut', 'helt', 'slut', 'helt'], ['batteri 1', 'batteri 2']);
    T.stepEnd();
    tanke(A.bottom + 24, [[['a) Båda slut är den översta']], [['vägen.']]], 0);
    A.marke(0, 'a)');
    y = A.bottom + 4.4 * F;
    T.str('a)', padL, y);
    y += 2.8 * F;
    xx = T.str('P(båda slut)=', padL, y);
    xx = T.fracH('2', '5', xx, y);
    xx = T.mul(xx, y);
    xx = T.fracH('1', '4', xx, y);
    xx = T.str('=', xx, y);
    xx = T.fracH('2', '20', xx, y);
    T.str('=10 %', xx, y);
    T.stepEnd();
    y += 3.0 * F;
    k1svar(T, 'Svar: 10 %', padL, y);
    tanke(y, [[['b) Två vägar passar. Jag räknar']], [['ut dem var för sig först.']]]);
    A.marke(1, 'b)');
    A.marke(2, 'b)');
    y += 4.0 * F;
    T.str('b)', padL, y);
    y += 2.8 * F;
    xx = T.str('P(slut och sedan helt)=', padL, y);
    xx = T.fracH('2', '5', xx, y);
    xx = T.mul(xx, y);
    xx = T.fracH('3', '4', xx, y);
    xx = T.str('=', xx, y);
    xx = T.fracH('6', '20', xx, y);
    T.stepEnd();
    y += 3.4 * F;
    xx = T.str('P(helt och sedan slut)=', padL, y);
    xx = T.fracH('3', '5', xx, y);
    xx = T.mul(xx, y);
    xx = T.fracH('2', '4', xx, y);
    xx = T.str('=', xx, y);
    xx = T.fracH('6', '20', xx, y);
    T.stepEnd();
    y += 3.4 * F;
    xx = T.str('P(ett av varje)=', padL, y);
    xx = T.fracH('6', '20', xx, y);
    xx = T.str('+', xx, y);
    xx = T.fracH('6', '20', xx, y);
    T.stepEnd();
    y += 3.2 * F;
    xx = T.str('=', padL, y);
    xx = T.fracH('12', '20', xx, y);
    T.str('=60 %', xx, y);
    T.stepEnd();
    y += 3.0 * F;
    k1svar(T, 'Svar: 60 %', padL, y);
    return { acts: acts, contentW: 620, lastBase: y + 0.9 * F, padL: padL };
  });

  /* -------- vänd på frågan (ma1a-8.3 ex 1). Ingen variant. */
  window.HANDSKRIFT.registrera('ma1a-komplement', function (cfg, F) {
    var T = V.mathTools(F), acts = T.acts, padL = T.padL, y, xx;
    var tanke = V.mkTanke(T);
    tanke(20, [[['a) I tid och inte i tid är']], [['tillsammans 1.']]], 0);
    y = 190;
    T.str('a)', padL, y);
    y += 2.4 * F;
    k8steg(T, 'P(inte i tid)=1-0,92=0,08', padL, y);
    y += 2.4 * F;
    k1svar(T, 'Svar: 8 %', padL, y);
    tanke(y, [[['b) Sexa har sannolikheten en']], [['sjättedel. 1 är sex sjättedelar.']]]);
    y += 3.6 * F;
    T.str('b)', padL, y);
    y += 2.8 * F;
    xx = T.str('P(inte sexa)=', padL, y);
    xx = T.fracH('6', '6', xx, y);
    xx = T.str('-', xx, y);
    xx = T.fracH('1', '6', xx, y);
    xx = T.str('=', xx, y);
    xx = T.fracH('5', '6', xx, y);
    T.str('≈0,83', xx, y);
    T.stepEnd();
    y += 3.2 * F;
    k8svarBrak(T, '5', '6', ', cirka 83 %', padL, y);
    return { acts: acts, contentW: 620, lastBase: y + 0.9 * F, padL: padL };
  });

  /* -------- minst en gång (ma1a-8.3 ex 2). 13 varianter. */
  window.HANDSKRIFT.registrera('ma1a-minsten', function (cfg, F) {
    var T = V.mathTools(F), acts = T.acts, padL = T.padL, y;
    var tanke = V.mkTanke(T);
    var d = variant(MINSTEN, cfg);
    tanke(20, [[['Motsatsen till minst en är ingen.']], [['Först sannolikheten att det']], [['inte händer en gång.']]], 0);
    y = 220;
    k8steg(T, '1-' + d.p + '=' + d.q, padL, y);
    y += 2.6 * F;
    k8steg(T, 'P(' + d.ing + ')=' + d.q + d.n + '=' + d.I, padL, y);
    tanke(y + 0.4 * F, [[['Nu drar jag bort det från 1.']], [['Jag avrundar först i svaret.']]]);
    y += 3.6 * F;
    k8steg(T, 'P(' + d.min + ')=1-' + d.I + '=' + d.M, padL, y);
    y += 2.4 * F;
    k1svar(T, 'Svar: Cirka ' + d.svar + ' %', padL, y);
    return { acts: acts, contentW: 620, lastBase: y + 0.9 * F, padL: padL };
  });

  /* -------- lotteriet (ma1a-8.3 ex 3). Ingen variant. */
  window.HANDSKRIFT.registrera('ma1a-lotteri', function (cfg, F) {
    var T = V.mathTools(F), acts = T.acts, padL = T.padL, y, xx;
    var tanke = V.mkTanke(T);
    tanke(20, [[['a) Hur många lotter ger vinst?']], [['Jag delar med alla lotter.']]], 0);
    y = 190;
    T.str('a)', padL, y);
    y += 2.4 * F;
    k8steg(T, '1+5+20=26', padL, y);
    y += 2.8 * F;
    xx = T.str('P(vinst)=', padL, y);
    xx = T.fracH('26', '1 000', xx, y);
    T.str('=0,026', xx, y);
    T.stepEnd();
    y += 3.0 * F;
    k1svar(T, 'Svar: 2,6 %', padL, y);
    tanke(y, [[['b) Först alla vinster, sedan vad']], [['alla lotter kostar.']]]);
    y += 3.6 * F;
    T.str('b)', padL, y);
    y += 2.4 * F;
    k8steg(T, '2 000+5·500+20·100=6 500', padL, y);
    y += 2.4 * F;
    k8steg(T, '1 000·10=10 000', padL, y);
    y += 2.8 * F;
    xx = T.fracH('6 500', '10 000', padL, y);
    T.str('=0,65', xx, y);
    T.stepEnd();
    y += 3.0 * F;
    k1svar(T, 'Svar: 65 %', padL, y);
    tanke(y, [[['c) Vad får man tillbaka per lott']], [['i genomsnitt?']]]);
    y += 3.6 * F;
    T.str('c)', padL, y);
    y += 2.8 * F;
    xx = T.fracH('6 500', '1 000', padL, y);
    T.str('=6,50 kr', xx, y);
    T.stepEnd();
    y += 3.0 * F;
    k8steg(T, '10-6,50=3,50 kr', padL, y);
    y += 2.4 * F;
    k1svar(T, 'Svar: 3,50 kr', padL, y);
    return { acts: acts, contentW: 620, lastBase: y + 0.9 * F, padL: padL };
  });

  window.HANDSKRIFT.registrera('ma1a-risk', function (cfg, F) {
    var T = V.mathTools(F), acts = T.acts, padL = T.padL, y, xx;
    var tanke = V.mkTanke(T);
    tanke(20, [[['a) Grupperna är olika stora,']], [['så jag räknar ut andelen.']]], 0);
    y = 190;
    T.str('a)', padL, y);
    y += 2.8 * F;
    xx = T.str('A: ', padL, y);
    xx = T.fracH('60', '2 000', xx, y);
    T.str('=0,03=3 %', xx, y);
    T.stepEnd();
    y += 3.2 * F;
    xx = T.str('B: ', padL, y);
    xx = T.fracH('30', '1 500', xx, y);
    T.str('=0,02=2 %', xx, y);
    T.stepEnd();
    y += 3.0 * F;
    k1svar(T, 'Svar: 3 % för A och 2 % för B', padL, y);
    tanke(y, [[['b) Den större risken delat med']], [['den mindre.']]]);
    y += 3.6 * F;
    T.str('b)', padL, y);
    y += 2.8 * F;
    xx = T.fracH('0,03', '0,02', padL, y);
    T.str('=1,5', xx, y);
    T.stepEnd();
    y += 3.0 * F;
    k1svar(T, 'Svar: 1,5 gånger så stor', padL, y);
    return { acts: acts, contentW: 620, lastBase: y + 0.9 * F, padL: padL };
  });

  /* ===== slut etapp 14a ===== */
  /* ===== ma1a-8.4 till 8.S (etapp 14b) ===== */
  /* Tabellen för ma1a-8.4 är genererad tillsammans med textlösningarna (samma tal). */
  var AVVIK = {
    standard: { vals: '24+22+55+26+23', sum: '150', mv: '30', sorted: ['22', '23', '24', '26', '55'], med: '24', enh: 'min', ut: '55', upp: 'upp' },
    barn: { vals: '46+48+44+47+15', sum: '200', mv: '40', sorted: ['15', '44', '46', '47', '48'], med: '46', enh: 'barn', ut: '15', upp: 'ner' },
    bygg: { vals: '32+30+34+31+8', sum: '135', mv: '27', sorted: ['8', '30', '31', '32', '34'], med: '31', enh: 'm²', ut: '8', upp: 'ner' },
    el: { vals: '110+95+105+100+240', sum: '650', mv: '130', sorted: ['95', '100', '105', '110', '240'], med: '105', enh: 'min', ut: '240', upp: 'upp' },
    fordon: { vals: '18+21+20+19+47', sum: '125', mv: '25', sorted: ['18', '19', '20', '21', '47'], med: '20', enh: 'min', ut: '47', upp: 'upp' },
    frisor: { vals: '30+28+33+31+53', sum: '175', mv: '35', sorted: ['28', '30', '31', '33', '53'], med: '31', enh: 'min', ut: '53', upp: 'upp' },
    handel: { vals: '42+38+45+40+110', sum: '275', mv: '55', sorted: ['38', '40', '42', '45', '110'], med: '42', enh: 'tusen kr', ut: '110', upp: 'upp' },
    hotell: { vals: '85+90+88+92+195', sum: '550', mv: '110', sorted: ['85', '88', '90', '92', '195'], med: '90', enh: 'gäster', ut: '195', upp: 'upp' },
    industri: { vals: '42+44+41+43+95', sum: '265', mv: '53', sorted: ['41', '42', '43', '44', '95'], med: '43', enh: 's', ut: '95', upp: 'upp' },
    natur: { vals: '33+30+35+32+10', sum: '140', mv: '28', sorted: ['10', '30', '32', '33', '35'], med: '32', enh: 'liter', ut: '10', upp: 'ner' },
    restaurang: { vals: '85+92+88+90+35', sum: '390', mv: '78', sorted: ['35', '85', '88', '90', '92'], med: '88', enh: 'luncher', ut: '35', upp: 'ner' },
    vvs: { vals: '45+50+40+55+160', sum: '350', mv: '70', sorted: ['40', '45', '50', '55', '160'], med: '50', enh: 'min', ut: '160', upp: 'upp' },
    vard: { vals: '25+30+26+29+60', sum: '170', mv: '34', sorted: ['25', '26', '29', '30', '60'], med: '29', enh: 'min', ut: '60', upp: 'upp' }
  };

  /* Tabellen för ma1a-8.5 är genererad tillsammans med textlösningarna (samma tal). */
  var FELMARG = {
    standard: { rub: 'Andelen som svarade ja', k: '140', n: '400', a: '0,35', p: '35', inner: '5,6875', f: '4,6743...', fr: '4,7', lo: '30,3', hi: '39,7' },
    barn: { rub: 'Andelen nöjda föräldrar', k: '300', n: '400', a: '0,75', p: '75', inner: '4,6875', f: '4,2435...', fr: '4,2', lo: '70,8', hi: '79,2' },
    bygg: { rub: 'Andelen nöjda hyresgäster', k: '500', n: '625', a: '0,8', p: '80', inner: '2,56', f: '3,136', fr: '3,1', lo: '76,9', hi: '83,1' },
    el: { rub: 'Andelen som tyckte det', k: '280', n: '400', a: '0,7', p: '70', inner: '5,25', f: '4,4909...', fr: '4,5', lo: '65,5', hi: '74,5' },
    fordon: { rub: 'Andelen som skulle rekommendera', k: '320', n: '400', a: '0,8', p: '80', inner: '4', f: '3,92', fr: '3,9', lo: '76,1', hi: '83,9' },
    frisor: { rub: 'Andelen som ville boka igen', k: '340', n: '400', a: '0,85', p: '85', inner: '3,1875', f: '3,4992...', fr: '3,5', lo: '81,5', hi: '88,5' },
    handel: { rub: 'Andelen som hittade allt', k: '1 625', n: '2 500', a: '0,65', p: '65', inner: '0,91', f: '1,8697...', fr: '1,9', lo: '63,1', hi: '66,9' },
    hotell: { rub: 'Andelen som tyckte det', k: '700', n: '1 000', a: '0,7', p: '70', inner: '2,1', f: '2,8403...', fr: '2,8', lo: '67,2', hi: '72,8' },
    industri: { rub: 'Andelen felaktiga detaljer', k: '20', n: '400', a: '0,05', p: '5', inner: '1,1875', f: '2,1358...', fr: '2,1', lo: '2,9', hi: '7,1' },
    natur: { rub: 'Andelen angripna granar', k: '96', n: '400', a: '0,24', p: '24', inner: '4,56', f: '4,1854...', fr: '4,2', lo: '19,8', hi: '28,2' },
    restaurang: { rub: 'Andelen som trodde det', k: '410', n: '500', a: '0,82', p: '82', inner: '2,952', f: '3,3675...', fr: '3,4', lo: '78,6', hi: '85,4' },
    vvs: { rub: 'Andelen med toalett som rann', k: '48', n: '400', a: '0,12', p: '12', inner: '2,64', f: '3,1846...', fr: '3,2', lo: '8,8', hi: '15,2' },
    vard: { rub: 'Andelen som tyckte det', k: '425', n: '500', a: '0,85', p: '85', inner: '2,55', f: '3,1298...', fr: '3,1', lo: '81,9', hi: '88,1' }
  };

  /* Tabellen för ma1a-8.6 är genererad tillsammans med textlösningarna (samma tal). */
  var TREND = {
    standard: { lut: 'uppåt', sort: 'positiv', x: '4', fk: 'y=3x+2', ins: 'y=3·4+2', mel: 'y=12+2', y: '14', enh: 'minuter', mv: '1 km till 8 km', ut: '30 km' },
    barn: { lut: 'uppåt', sort: 'positiv', x: '6', fk: 'y=6x+79', ins: 'y=6·6+79', mel: 'y=36+79', y: '115', enh: 'cm', mv: '3 år till 9 år', ut: '25 år' },
    bygg: { lut: 'uppåt', sort: 'positiv', x: '20', fk: 'y=12x+60', ins: 'y=12·20+60', mel: 'y=240+60', y: '300', enh: 'minuter', mv: '10 m^2 till 40 m^2', ut: '800 m^2' },
    el: { lut: 'uppåt', sort: 'positiv', x: '8', fk: 'y=4x+3', ins: 'y=4·8+3', mel: 'y=32+3', y: '35', enh: 'kWh', mv: '1 h till 11 h', ut: '20 h' },
    fordon: { lut: 'nedåt', sort: 'negativ', x: '3', fk: 'y=12-2x', ins: 'y=12-2·3', mel: 'y=12-6', y: '6', enh: 'mm', mv: '0,5 till 4 tusen mil', ut: '8 tusen mil' },
    frisor: { lut: 'uppåt', sort: 'positiv', x: '25', fk: 'y=2x+30', ins: 'y=2·25+30', mel: 'y=50+30', y: '80', enh: 'g', mv: '10 cm till 45 cm', ut: '110 cm' },
    handel: { lut: 'nedåt', sort: 'negativ', x: '50', fk: 'y=190-2x', ins: 'y=190-2·50', mel: 'y=190-100', y: '90', enh: 'flaskor', mv: '20 kr till 80 kr', ut: '120 kr' },
    hotell: { lut: 'uppåt', sort: 'positiv', x: '50', fk: 'y=4x+10', ins: 'y=4·50+10', mel: 'y=200+10', y: '210', enh: 'kg', mv: '20 till 90 gäster', ut: '600 gäster' },
    industri: { lut: 'uppåt', sort: 'positiv', x: '60', fk: 'y=2x+40', ins: 'y=2·60+40', mel: 'y=120+40', y: '160', enh: 'minuter', mv: '10 till 80 detaljer', ut: '5 000 st' },
    natur: { lut: 'uppåt', sort: 'positiv', x: '4', fk: 'y=25x+40', ins: 'y=25·4+40', mel: 'y=100+40', y: '140', enh: 'kg', mv: '1 till 8 månader', ut: '60 månader' },
    restaurang: { lut: 'nedåt', sort: 'negativ', x: '10', fk: 'y=70-2x', ins: 'y=70-2·10', mel: 'y=70-20', y: '50', enh: 'portioner', mv: '2 °C till 19 °C', ut: '40 °C' },
    vvs: { lut: 'nedåt', sort: 'negativ', x: '6', fk: 'y=90-5x', ins: 'y=90-5·6', mel: 'y=90-30', y: '60', enh: 'kWh', mv: '1 °C till 12 °C', ut: '25 °C' },
    vard: { lut: 'uppåt', sort: 'positiv', x: '4', fk: 'y=50x+20', ins: 'y=50·4+20', mel: 'y=200+20', y: '220', enh: 'm', mv: 'dag 1 till dag 7', ut: 'dag 200' }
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
  /* Rot över ett bråk. */
  function k9rotFrac(T, numS, denS, x0, yb) { return V.rotFrac(T, T.s * 100, numS, denS, x0, yb); }
  var k9enh = function (e) { return e === 'm²' ? 'm^2' : e; };

  /* -------- lägesmått (ma1a-8.4 ex 1). Ingen variant. */
  window.HANDSKRIFT.registrera('ma1a-lagesmatt', function (cfg, F) {
    var T = V.mathTools(F), acts = T.acts, padL = T.padL, y, xx;
    var tanke = V.mkTanke(T);
    tanke(20, [[['a) Summan av målen delat']], [['med antalet matcher, 9.']]], 0);
    y = 190;
    T.str('a)', padL, y);
    y += 2.2 * F;
    k8steg(T, '3+1+0+4+1+2+1+6+0=18', padL, y);
    y += 2.8 * F;
    xx = T.fracH('18', '9', padL, y);
    T.str('=2', xx, y);
    T.stepEnd();
    y += 3.0 * F;
    k1svar(T, 'Svar: 2 mål', padL, y);
    tanke(y, [[['b) Storleksordning. Det mittersta']], [['av nio värden är det femte.']]]);
    y += 3.6 * F;
    T.str('b)', padL, y);
    y += 2.2 * F;
    k9radMitt(T, ['0', '0', '1', '1', '1', '2', '3', '4', '6'], 4, padL, y);
    y += 2.4 * F;
    k1svar(T, 'Svar: 1 mål', padL, y);
    tanke(y, [[['c) Vilket värde finns']], [['flest gånger?']]]);
    y += 3.6 * F;
    T.str('c)', padL, y);
    y += 2.2 * F;
    k8steg(T, '1 finns tre gånger', padL, y);
    y += 2.4 * F;
    k1svar(T, 'Svar: 1 mål', padL, y);
    return { acts: acts, contentW: 620, lastBase: y + 0.9 * F, padL: padL };
  });

  /* -------- ett avvikande värde (ma1a-8.4 ex 2). 13 varianter. */
  window.HANDSKRIFT.registrera('ma1a-avvikande', function (cfg, F) {
    var d = variant(AVVIK, cfg), enh = k9enh(d.enh);
    var T = V.mathTools(F), acts = T.acts, padL = T.padL, y, xx;
    var tanke = V.mkTanke(T);
    tanke(20, [[['a) Summan delat med']], [['antalet värden, 5.']]], 0);
    y = 190;
    T.str('a)', padL, y);
    y += 2.2 * F;
    k8steg(T, d.vals + '=' + d.sum, padL, y);
    y += 2.8 * F;
    xx = T.fracH(d.sum, '5', padL, y);
    T.str('=' + d.mv, xx, y);
    T.stepEnd();
    y += 3.0 * F;
    k1svar(T, 'Svar: ' + d.mv + ' ' + enh, padL, y);
    tanke(y, [[['b) Storleksordning först. Medianen']], [['är det mittersta värdet.']]]);
    y += 3.6 * F;
    T.str('b)', padL, y);
    y += 2.2 * F;
    k9radMitt(T, d.sorted, 2, padL, y);
    y += 2.4 * F;
    k1svar(T, 'Svar: ' + d.med + ' ' + enh, padL, y);
    tanke(y, [[['c) Vilket av värdena ligger']], [['långt från de andra?']]]);
    y += 3.6 * F;
    T.str('c)', padL, y);
    y += 2.2 * F;
    k8steg(T, d.ut + ' drar ' + d.upp + ' medelvärdet.', padL, y);
    y += 2.4 * F;
    k8steg(T, 'Medianen påverkas inte.', padL, y);
    y += 2.4 * F;
    k1svar(T, 'Svar: Medianen, ' + d.med + ' ' + enh, padL, y);
    return { acts: acts, contentW: 620, lastBase: y + 0.9 * F, padL: padL };
  });

  /* -------- avhuggen axel (ma1a-8.4 ex 3). Ingen variant. */
  window.HANDSKRIFT.registrera('ma1a-avhuggen', function (cfg, F) {
    var T = V.mathTools(F), acts = T.acts, padL = T.padL, y, xx;
    var tanke = V.mkTanke(T);
    tanke(20, [[['a) I diagram A syns bara']], [['delen ovanför 11 800.']]], 0);
    y = 190;
    T.str('a)', padL, y);
    y += 2.2 * F;
    k8steg(T, '2024: 12 000-11 800=200', padL, y);
    y += 2.4 * F;
    k8steg(T, '2025: 12 600-11 800=800', padL, y);
    y += 2.8 * F;
    xx = T.fracH('800', '200', padL, y);
    T.str('=4', xx, y);
    T.stepEnd();
    y += 3.0 * F;
    k1svar(T, 'Svar: 4 gånger så hög', padL, y);
    tanke(y, [[['b) Ökningen delat med']], [['antalet från början.']]]);
    y += 3.6 * F;
    T.str('b)', padL, y);
    y += 2.2 * F;
    k8steg(T, '12 600-12 000=600', padL, y);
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
    tanke(20, [[['a) Vilka vill skolan veta']], [['något om?']]], 0);
    y = 190;
    T.str('a)', padL, y);
    y += 2.4 * F;
    k1svar(T, 'Svar: Skolans elever', padL, y);
    tanke(y, [[['b) Vilka får frågan, och']], [['hur är den ställd?']]]);
    y += 3.6 * F;
    T.str('b)', padL, y);
    y += 2.2 * F;
    k8rad(T, 'De som inte tycker om maten', padL, y);
    y += 2.2 * F;
    k8steg(T, 'kanske inte äter i matsalen.', padL, y);
    y += 2.8 * F;
    k8rad(T, 'Frågan är ledande. Den', padL, y);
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
    y = 190;
    T.str('a)', padL, y);
    y += 3.8 * F;
    k1rubrik(T, d.rub, padL, y - 0.55 * F, F);
    xx = T.fracH(d.k, d.n, padL, y);
    T.str('=' + d.a + '=' + d.p + ' %', xx, y);
    T.stepEnd();
    y += 3.0 * F;
    k1svar(T, 'Svar: ' + d.p + ' %', padL, y);
    tanke(y, [[['b) Formeln behöver andelen p']], [['i procent och antalet n.']]]);
    y += 3.6 * F;
    T.str('b)', padL, y);
    y += 3.4 * F;
    xx = T.str('f=1,96· ', padL, y);
    k9rotFrac(T, 'p(100-p)', 'n', xx, y);
    T.stepEnd();
    y += 3.2 * F;
    k8steg(T, 'p=' + d.p + ' och n=' + d.n, padL, y);
    y += 3.4 * F;
    xx = T.str('f=1,96· ', padL, y);
    k9rotFrac(T, d.p + '(100-' + d.p + ')', d.n, xx, y);
    T.stepEnd();
    tanke(y, [[['Räkna ut det som står under']], [['rottecknet först.']]], 1.3);
    y += 4.4 * F;
    xx = T.str('f=1,96· ', padL, y);
    xx = T.rot(d.inner, xx, y);
    T.str('=' + d.f, xx, y);
    T.stepEnd();
    if (d.f !== d.fr) {
      y += 2.6 * F;
      k8steg(T, 'f≈' + d.fr, padL, y);
    }
    y += 2.4 * F;
    k1svar(T, 'Svar: ' + d.fr + ' procentenheter', padL, y);
    tanke(y, [[['c) Andelen minus och plus']], [['felmarginalen.']]]);
    y += 3.6 * F;
    T.str('c)', padL, y);
    y += 2.2 * F;
    k8steg(T, d.p + '-' + d.fr + '=' + d.lo, padL, y);
    y += 2.4 * F;
    k8steg(T, d.p + '+' + d.fr + '=' + d.hi, padL, y);
    y += 2.4 * F;
    k1svar(T, 'Svar: Från ' + d.lo + ' % till ' + d.hi + ' %', padL, y);
    return { acts: acts, contentW: 620, lastBase: y + 0.9 * F, padL: padL };
  });

  /* -------- signifikans (ma1a-8.5 ex 3). Ingen variant. */
  window.HANDSKRIFT.registrera('ma1a-signifikans', function (cfg, F) {
    var T = V.mathTools(F), acts = T.acts, padL = T.padL, y;
    var tanke = V.mkTanke(T);
    tanke(20, [[['a) Hur stor är ökningen?']], [['Jämför med felmarginalen.']]], 0);
    y = 190;
    T.str('a)', padL, y);
    y += 2.2 * F;
    k8steg(T, '36-32=4', padL, y);
    y += 2.4 * F;
    k8steg(T, '4 är större än 2,9', padL, y);
    y += 2.4 * F;
    k1svar(T, 'Svar: Ja, större än felmarginalen', padL, y);
    tanke(y, [[['b) Samma jämförelse']], [['med 34 %.']]]);
    y += 3.6 * F;
    T.str('b)', padL, y);
    y += 2.2 * F;
    k8steg(T, '34-32=2', padL, y);
    y += 2.4 * F;
    k8steg(T, '2 är mindre än 2,9', padL, y);
    y += 2.4 * F;
    k1svar(T, 'Svar: Nej, mindre än felmarginalen', padL, y);
    return { acts: acts, contentW: 620, lastBase: y + 0.9 * F, padL: padL };
  });

  /* -------- positiv, negativ eller ingen (ma1a-8.6 ex 1). Ingen variant. */
  window.HANDSKRIFT.registrera('ma1a-korrelation', function (cfg, F) {
    var T = V.mathTools(F), acts = T.acts, padL = T.padL, y = 60;
    var tanke = V.mkTanke(T);
    function rad(s, dy) { y += (dy || 2.3) * F; T.str(s, padL, y); T.stepEnd(); }
    function svar(s) { y += 2.4 * F; k1svar(T, s, padL, y); }
    function del(b) { y += 3.2 * F; T.str(b, padL, y); }
    T.str('a)', padL, y);
    tanke(y, [[['Arean ökar. Vad händer']], [['med tiden?']]]);
    rad('Större hus: längre tid att städa', 4.0);
    svar('Svar: Positiv korrelation');
    tanke(y, [[['Temperaturen ökar. Vad']], [['händer med elen?']]]);
    y += 1.0 * F;
    del('b)');
    rad('Varmare ute: mindre el');
    svar('Svar: Negativ korrelation');
    tanke(y, [[['Påverkar siffran hur lång']], [['någon är? Nej.']]]);
    y += 1.0 * F;
    del('c)');
    rad('Siffran säger inget om längden');
    svar('Svar: Ingen korrelation');
    return { acts: acts, contentW: 620, lastBase: y + 0.9 * F, padL: padL };
  });

  /* -------- uppskatta med trendlinjen (ma1a-8.6 ex 2). 13 varianter. */
  window.HANDSKRIFT.registrera('ma1a-trendlinje', function (cfg, F) {
    var d = variant(TREND, cfg);
    var T = V.mathTools(F), acts = T.acts, padL = T.padL, y = 60;
    var tanke = V.mkTanke(T);
    function rad(s, dy) { y += (dy || 2.3) * F; T.str(s, padL, y); T.stepEnd(); }
    function svar(s) { y += 2.4 * F; k1svar(T, s, padL, y); }
    function del(b) { y += 3.2 * F; T.str(b, padL, y); }
    T.str('a)', padL, y);
    tanke(y, [[['Punkterna ligger nära en rät']], [['linje som lutar ' + d.lut + '.']]]);
    y += 1.6 * F;
    svar('Svar: Stark ' + d.sort + ' korrelation');
    tanke(y, [[['Jag sätter in x=' + d.x + ' i']], [['trendlinjens formel.']]]);
    y += 1.0 * F;
    del('b)');
    rad(d.fk);
    rad(d.ins);
    rad(d.mel);
    rad('y=' + d.y);
    svar('Svar: Cirka ' + d.y + ' ' + d.enh);
    tanke(y, [[['Var finns det mätvärden?']]]);
    del('c)');
    rad('Mätt: ' + d.mv);
    svar('Svar: Nej, ' + d.ut + ' ligger utanför');
    return { acts: acts, contentW: 620, lastBase: y + 0.9 * F, padL: padL };
  });

  /* -------- vad är orsaken (ma1a-8.6 ex 3). Ingen variant. */
  window.HANDSKRIFT.registrera('ma1a-orsak', function (cfg, F) {
    var T = V.mathTools(F), acts = T.acts, padL = T.padL, y = 60;
    var tanke = V.mkTanke(T);
    function rad(s, dy) { y += (dy || 2.3) * F; T.str(s, padL, y); T.stepEnd(); }
    function svar(s) { y += 2.4 * F; k1svar(T, s, padL, y); }
    function del(b) { y += 3.2 * F; T.str(b, padL, y); }
    T.str('a)', padL, y);
    tanke(y, [[['Påverkar den ena saken']], [['den andra direkt? Ja.']]]);
    rad('Längre sträcka ger mer bränsle', 4.0);
    svar('Svar: Ett orsakssamband');
    tanke(y, [[['Vad avgör både antalet']], [['brandmän och skadorna?']]]);
    y += 1.0 * F;
    del('b)');
    rad('Stor brand ger stora skador');
    rad('Stor brand ger många brandmän');
    svar('Svar: Ett skensamband');
    tanke(y, [[['Vad kom först, olyckorna']], [['eller kamerorna?']]]);
    y += 1.0 * F;
    del('c)');
    rad('Hög risk för olyckor ger kameror');
    svar('Svar: Orsaken går åt andra hållet');
    return { acts: acts, contentW: 620, lastBase: y + 0.9 * F, padL: padL };
  });

  /* ===== slut etapp 14b ===== */
})();
