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
})();
