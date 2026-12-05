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

  window.HANDSKRIFT.registrera('ma1a-procentokning', function (cfg, F) {
    var d = variant(OKNING, cfg);
    var T = V.mathTools(F), acts = T.acts, padL = T.padL, y, xx, xe;
    var tanke = V.mkTanke(T);

    tanke(20, [
      [['Det vi har från början är']],
      [['100 %. En ökning med ' + d.p + ' %']],
      [['läggs till de 100 %.']]
    ], 0);
    /* Raden under y=150, så att decimalformen kan stå kvar på samma rad
     * utan att nå in i inställningsrutans hörn på mobil. */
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
      [['Rimligt: värdet har ökat,']],
      [['så svaret ska vara större']],
      [['än ' + d.g + ' ' + d.enh + '.']]
    ]);
    y += 2.4 * F;
    xe = T.str('Svar: ' + d.ny + ' ' + d.enh, padL, y);
    T.underline(xe, y);
    T.stepEnd();

    return { acts: acts, contentW: 620, lastBase: y + 0.9 * F, padL: padL };
  });
})();
