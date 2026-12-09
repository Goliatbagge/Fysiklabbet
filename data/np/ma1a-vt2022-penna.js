/* ma1a-vt2022-penna.js — pennlösningar till Nationellt prov Ma 1a, VT 2022.
 *
 * Bara 1a-provets EGNA uppgifter har scener här (1, 2, 4, 9, 10, 13, 15,
 * 18, 19, 21, 23, 24, 27 och 30). De övriga uppgifterna är desamma som i
 * Ma 1c eller Ma 1b VT 2022 och lånar sina scener därifrån (fältet penna
 * sätts av härledningen i data/np/ma1a-vt2022.js). Koch-snöflingan (17) och
 * Alis odling (20) saknar 1c-provets sista deluppgift; deras scener
 * registreras sist i ma1c-vt2022-penna.js. Rätta alltså en delad uppgift i
 * källprovets fil.
 *
 * 18 b) och 23 b) är samma uppgifter som 1c-provets uppgift 20 och
 * 1b-provets uppgift 24. Koden för dem är kopierad hit, eftersom de här står
 * efter en egen a) på samma ark. Ändras de scenerna ska ändringen göras här
 * också.
 *
 * ⚠️ ALLA REGLER I HANDSKRIFT.JS FILHUVUD GÄLLER, se även huvudet i
 * ma1c-vt2022-penna.js (pilzonen x > 696, inställningsrutan, en tanke per
 * led, vågrätt bråkstreck, båda redovisningslägena i ekvationsscener).
 *
 * Granskning: node .claude/verify-handskrift.js ma1a-vt2022-u1 …
 */
(function () {
  'use strict';
  var HK = window.HANDSKRIFT;
  if (!HK || !HK.registrera) return;
  var V = HK.verktyg;
  var mathTools = V.mathTools, mkTanke = V.mkTanke, mkEkvOp = V.mkEkvOp,
      mkMultIn = V.mkMultIn, mkSamla = V.mkSamla, tusen = V.tusen, BLUE = V.BLUE;

  function reg(nr, fn) { HK.registrera('ma1a-vt2022-u' + nr, fn); }

  /* liten grå rubrik ovanför en rad, i samma klicksteg som raden */
  function rubrik(T, F, s, yb) { T.str(s, T.padL, yb - 1.45 * F, null, 0.62); }

  /* skriver termerna i tur och ordning och sparar varje terms x-intervall
   * (för ringar och bågar) */
  function termer(T, lista, x, y) {
    var pos = [];
    lista.forEach(function (t) { var x0 = x; x = T.str(t, x, y); pos.push([x0, x, y]); });
    return { pos: pos, x: x };
  }

  /* svarsrad med understrykning, eget klicksteg */
  function svar(T, s, y) {
    var xe = T.str(s, T.padL, y);
    T.underline(xe, y);
    T.stepEnd();
  }

  /* BRÅK MED ROT I TÄLJAREN: täljaren är en lista med delar, där en del
   * { rot: '2' } ritas som rottecken med T.rot och en sträng skrivs som
   * vanligt. Samma mått som fracH (bråkstrecket 0,34·F över baslinjen,
   * täljaren 0,14·F över strecket, nämnaren 1,04·F under). */
  function rotW(T, s) { var F = T.s * 100; return 0.46 * F + T.adv(s) + 0.16 * F; }
  function rotBrak(T, delar, denS, x0, yb) {
    var F = T.s * 100, ybar = yb - 0.34 * F;
    var nw = delar.reduce(function (a, d) { return a + (d.rot ? rotW(T, d.rot) : T.adv(d)); }, 0);
    var dw = T.adv(denS), w = Math.max(nw, dw) + 0.3 * F, x = x0 + (w - nw) / 2;
    delar.forEach(function (d) {
      x = d.rot ? T.rot(d.rot, x, ybar - 0.14 * F) : T.str(d, x, ybar - 0.14 * F);
    });
    T.pause(130);
    T.line([x0, ybar], [x0 + w, ybar]);
    T.pause(130);
    T.str(denS, x0 + (w - dw) / 2, ybar + 1.04 * F);
    return x0 + w + 1.5;
  }

  /* ================= DELPROV B ================= */

  /* ---- Uppgift 1: åtta kaffemått i deciliter ---- */
  reg(1, function (cfg, F) {
    var T = mathTools(F), padL = T.padL, y, xx;
    var tanke = mkTanke(T);

    y = 200;
    rubrik(T, F, 'Kaffemått: matsked och tesked', y);
    T.str('15+5=20 ml', padL, y);
    T.stepEnd();

    tanke(y, [
      [['Åtta kaffemått är åtta gånger']],
      [['så mycket.']]
    ]);
    y += 3.1 * F;
    rubrik(T, F, 'Åtta kaffemått', y);
    T.str('8·20=160 ml', padL, y);
    T.stepEnd();

    tanke(y, [
      [['En deciliter är 100 ml, så jag']],
      [['delar med 100.']]
    ]);
    y += 3.7 * F;
    xx = T.fracH('160', '100', padL, y);
    T.str('=1,6 dl', xx, y);
    T.stepEnd();

    y += 3.0 * F;
    svar(T, 'Svar: 1,6 dl', y);

    return { acts: T.acts, contentW: 560, lastBase: y + 1.4 * F, padL: padL };
  });

  /* ---- Uppgift 2: förenkla x+3+2(3x+4) ----
   * Tvåan multipliceras in med en blå båge till varje term (mkMultIn), och
   * likadana termer ringas in innan de slås ihop (mkSamla). */
  reg(2, function (cfg, F) {
    var T = mathTools(F), padL = T.padL, y, xx;
    var tanke = mkTanke(T), multIn = mkMultIn(T), samla = mkSamla(T);

    y = 200;
    var A = termer(T, ['x', '+3', '+'], padL, y);
    var f0 = A.x; xx = T.str('2', A.x, y); var f1 = xx;
    xx = T.str('(', xx, y);
    var t0 = xx; xx = T.str('3x', xx, y); var t1 = xx;
    var u0 = xx; xx = T.str('+4', xx, y); var u1 = xx;
    T.str(')', xx, y);
    var yK = y;
    T.stepEnd();

    tanke(y, [
      [['Tvåan framför parentesen']],
      [['multipliceras med båda']],
      [['termerna i parentesen.']]
    ]);
    y += 3.2 * F;
    xx = T.str('=', padL, y);
    var B = termer(T, ['x', '+3'], xx, y);
    var D = [
      { fran: [f0, f1], till: [t0, t1], skriv: '+6x', hojd: 26 },
      { fran: [f0, f1], till: [u0, u1], skriv: '+8', hojd: 44, dx: 4 }
    ];
    multIn(B.x, y, yK - 0.95 * F, D);
    T.stepEnd();

    tanke(y, [
      [['x-termerna slås ihop för sig']],
      [['och talen för sig.']]
    ]);
    y += 2.6 * F;
    xx = T.str('=', padL, y);
    samla(xx, y, [
      { ringar: [B.pos[0], [D[0].x0, D[0].x1, y - 2.6 * F]], skriv: '7x' },
      { ringar: [B.pos[1], [D[1].x0, D[1].x1, y - 2.6 * F]], skriv: '+11' }
    ]);
    T.stepEnd();

    y += 2.6 * F;
    svar(T, 'Svar: 7x+11', y);

    return { acts: T.acts, contentW: 560, lastBase: y + 1.4 * F, padL: padL };
  });

  /* ---- Uppgift 4: hyrbilens kostnad ---- */
  reg(4, function (cfg, F) {
    var T = mathTools(F), padL = T.padL, y;
    var tanke = mkTanke(T);

    y = 176;
    rubrik(T, F, 'Fast del: betalas en gång', y);
    T.str('Startavgift 500 kr', padL, y);
    T.stepEnd();

    tanke(y, [
      [['Varje mil kostar 35 kr. För x']],
      [['mil blir det 35 gånger x.']]
    ]);
    y += 3.1 * F;
    rubrik(T, F, 'Rörlig del: växer med antalet mil', y);
    T.str('35·x=35x kr', padL, y);
    T.stepEnd();

    tanke(y, [
      [['Totalen är den fasta delen plus']],
      [['den rörliga.']]
    ]);
    y += 2.6 * F;
    T.str('y=500+35x', padL, y);
    T.stepEnd();

    tanke(y, [
      [['Kontroll: 10 mil ska kosta']],
      [['500 kr plus 350 kr.']]
    ]);
    y += 2.6 * F;
    T.str('x=10: y=500+35·10=850', padL, y);
    T.stepEnd();

    y += 2.6 * F;
    svar(T, 'Svar: y=500+35x', y);

    return { acts: T.acts, contentW: 560, lastBase: y + 1.4 * F, padL: padL };
  });

  /* ---- Uppgift 9: staketet ----
   * Bilden står i uppgiften och ritas inte av (REGEL RITA BARA AV DET SOM
   * BEHÖVS): pennan räknar brädorna och ser vad varje meter kräver. */
  reg(9, function (cfg, F) {
    var T = mathTools(F), padL = T.padL, y;
    var tanke = mkTanke(T);

    y = 176;
    rubrik(T, F, 'Räknar brädorna i bilden, 3 m', y);
    T.str('4 stående+3 liggande=7 brädor', padL, y);
    T.stepEnd();

    tanke(y, [
      [['Görs staketet en meter längre']],
      [['behövs en liggande bräda och en']],
      [['stående bräda i slutet.']]
    ]);
    y += 3.1 * F;
    rubrik(T, F, 'Varje meter', y);
    T.str('1 liggande+1 stående=2 brädor', padL, y);
    T.stepEnd();

    tanke(y, [
      [['x meter ger 2x brädor. Till det']],
      [['kommer den första stående']],
      [['brädan längst till vänster.']]
    ], 1.05);
    y += 3.1 * F;
    T.str('y=2x+1', padL, y);
    T.stepEnd();

    tanke(y, [
      [['Kontroll med staketet i bilden.']]
    ]);
    y += 2.6 * F;
    T.str('x=3: y=2·3+1=7', padL, y);
    T.stepEnd();

    y += 2.6 * F;
    svar(T, 'Svar: y=2x+1', y);

    return { acts: T.acts, contentW: 600, lastBase: y + 1.4 * F, padL: padL };
  });

  /* ---- Uppgift 10: linjär eller exponentiell modell ---- */
  reg(10, function (cfg, F) {
    var T = mathTools(F), padL = T.padL, y;
    var tanke = mkTanke(T);

    tanke(20, [
      [['Linjär: lika mycket varje gång.']],
      [['Exponentiell: samma procent']],
      [['eller faktor varje gång.']]
    ], 0);
    y = 190;
    rubrik(T, F, '1. Bakterierna', y);
    T.str('·2 varje timme: exponentiell', padL, y);
    T.stepEnd();

    y += 3.1 * F;
    rubrik(T, F, '2. Lastbilen', y);
    T.str('Lika mycket per skopa: linjär', padL, y);
    T.stepEnd();

    y += 3.1 * F;
    rubrik(T, F, '3. Hinken', y);
    T.str('-2 cl varje minut: linjär', padL, y);
    T.stepEnd();

    tanke(y, [
      [['5 % av en större deg är mer än']],
      [['5 % av en mindre deg.']]
    ]);
    y += 3.1 * F;
    rubrik(T, F, '4. Degen', y);
    T.str('+5 % var tionde minut: exponentiell', padL, y);
    T.stepEnd();

    y += 2.6 * F;
    T.str('Svar: 1. Exponentiell  2. Linjär', padL, y);
    y += 1.9 * F;
    var xe = T.str('3. Linjär  4. Exponentiell', padL, y);
    T.underline(xe, y);
    T.stepEnd();

    return { acts: T.acts, contentW: 600, lastBase: y + 1.4 * F, padL: padL };
  });

  /* ---- Uppgift 13: n+0,2n=r ---- */
  reg(13, function (cfg, F) {
    var T = mathTools(F), padL = T.padL, y;
    var tanke = mkTanke(T);

    y = 176;
    T.str('n+0,2n=r', padL, y);
    T.stepEnd();

    tanke(y, [
      [['n är detsamma som 1·n. Då kan']],
      [['n-termerna läggas ihop.']]
    ]);
    y += 2.6 * F;
    T.str('1n+0,2n=r', padL, y);
    T.stepEnd();

    y += 2.4 * F;
    T.str('1,2n=r', padL, y);
    T.stepEnd();

    tanke(y, [
      [['Robins vikt är Nilos vikt gånger']],
      [['1,2. Faktorn 1,2 betyder 20 %']],
      [['mer, räknat från Nilos vikt.']]
    ]);
    y += 3.1 * F;
    rubrik(T, F, 'F: Robin väger 1,2 gånger så mycket', y);
    T.str('r=1,2n', padL, y);
    T.stepEnd();

    y += 3.1 * F;
    rubrik(T, F, 'D: Robin väger 20 % mer än Nilo', y);
    T.str('1,2=1+0,2=100 %+20 %', padL, y);
    T.stepEnd();

    tanke(y, [
      [['Skillnaden i kilo är 0,2n. Den']],
      [['är inte alltid 0,2 kg, så B och E']],
      [['stämmer inte.']]
    ]);
    y += 2.6 * F;
    svar(T, 'Svar: D och F', y);

    return { acts: T.acts, contentW: 600, lastBase: y + 1.4 * F, padL: padL };
  });

  /* ---- Uppgift 15: 20 mg gluten per kg i procent ---- */
  reg(15, function (cfg, F) {
    var T = mathTools(F), padL = T.padL, y, xx;
    var tanke = mkTanke(T);

    y = 176;
    T.str('Högst 20 mg gluten per kg', padL, y);
    T.stepEnd();

    tanke(y, [
      [['Delen och det hela måste stå i']],
      [['samma enhet. Jag gör om kilo']],
      [['till milligram.']]
    ]);
    y += 2.6 * F;
    T.str('1 kg=' + tusen(1000) + ' g=' + tusen(1000000) + ' mg', padL, y);
    T.stepEnd();

    tanke(y, [
      [['Andelen är delen delat med']],
      [['det hela.']]
    ]);
    y += 3.7 * F;
    xx = T.fracH('20', tusen(1000000), padL, y);
    T.str('=0,00002', xx, y);
    T.stepEnd();

    tanke(y, [
      [['Procent är hundradelar:']],
      [['decimaltecknet flyttas två steg']],
      [['åt höger.']]
    ], 1.05);
    y += 3.3 * F;
    T.str('0,00002=0,002 %', padL, y);
    T.stepEnd();

    y += 2.6 * F;
    svar(T, 'Svar: 0,002 %', y);

    return { acts: T.acts, contentW: 560, lastBase: y + 1.4 * F, padL: padL };
  });

  /* ================= DELPROV C ================= */

  /* ---- Uppgift 18: två ekvationer med parenteser ----
   * a) −4 multipliceras in med blå bågar, talen ringas in och slås ihop,
   *    sedan två ekvationsoperationer i det valda redovisningsläget.
   * b) Samma ekvation som uppgift 20 i Ma 1c VT 2022; koden är kopierad
   *    från ma1c-vt2022-penna.js (u20), med "b)" först på raden.
   * Båda redovisningslägena, samma antal klicksteg. */
  reg(18, function (cfg, F) {
    var T = mathTools(F), padL = T.padL, y, xx;
    var tanke = mkTanke(T), multIn = mkMultIn(T), samla = mkSamla(T);
    var vagg = !!cfg.vagg, ekvOp = mkEkvOp(T, vagg);
    var xwA = padL + T.adv('a) 15-4x-8=10x') + 0.9 * F;

    /* ---- a) ---- */
    y = 250;
    xx = T.str('a) ', padL, y);
    var a15 = [xx]; xx = T.str('15', xx, y); a15.push(xx);
    var f0 = xx; xx = T.str('-4', xx, y); var f1 = xx;
    xx = T.str('(', xx, y);
    var t0 = xx; xx = T.str('x', xx, y); var t1 = xx;
    var u0 = xx; xx = T.str('+2', xx, y); var u1 = xx;
    T.str(')=10x', xx, y);
    var yK = y;
    T.stepEnd();

    tanke(y, [
      [['Minustecknet hör till fyran.']],
      [['Både x och 2 multipliceras med']],
      [['-4.']]
    ]);
    y += 3.2 * F;
    var r15 = [padL]; xx = T.str('15', padL, y); r15.push(xx, y);
    var D = [
      { fran: [f0, f1], till: [t0, t1], skriv: '-4x', hojd: 26 },
      { fran: [f0, f1], till: [u0, u1], skriv: '-8', hojd: 44, dx: 4 }
    ];
    xx = multIn(xx, y, yK - 0.95 * F, D);
    T.str('=10x', xx, y);
    T.stepEnd();

    tanke(y, [
      [['Talen 15 och -8 slås ihop.']]
    ]);
    y += 2.6 * F;
    xx = samla(padL, y, [
      { ringar: [r15, [D[1].x0, D[1].x1, y - 2.6 * F]], skriv: '7' },
      { skriv: '-4x' }
    ]);
    T.str('=10x', xx, y);
    T.stepEnd();

    tanke(y, [
      [['Jag samlar x i högerledet:']],
      [['addera 4x till båda led.']]
    ]);
    y = ekvOp(y, '+4x', xwA, '7-4x=10x');
    T.str('7=14x', padL, y);
    T.stepEnd();

    tanke(y, [
      [['x multipliceras med 14, så jag']],
      [['dividerar båda led med 14.']]
    ]);
    y = ekvOp(y, '/14', xwA, '7=14x', { vopt: { h0: 1.25, h1: 1.15 } });
    T.str('0,5=x', padL, y);
    T.stepEnd();

    tanke(y, [
      [['Kontroll: VL blir 15-4·2,5=5']],
      [['och HL blir 10·0,5=5. Stämmer.']]
    ]);
    y += 2.5 * F;
    svar(T, 'Svar: x=0,5', y);

    /* ---- b) (kopia av ma1c-vt2022-u20) ---- */
    var xwB = Math.max(padL + T.adv('2x^2+x-15=2x^2-9'),
                       padL + T.adv('x-15=-9')) + 0.9 * F;
    y += 4.6 * F;
    xx = T.str('b) (', padL, y);
    var a1 = xx; xx = T.str('2x', xx, y); var a1b = xx;
    var a2 = xx; xx = T.str('-5', xx, y); var a2b = xx;
    xx = T.str(')(', xx, y);
    var b1 = xx; xx = T.str('x', xx, y); var b1b = xx;
    var b2 = xx; xx = T.str('+3', xx, y); var b2b = xx;
    T.str(')=2x^2-9', xx, y);
    yK = y;
    T.stepEnd();

    tanke(y, [
      [['Varje term i den första']],
      [['parentesen multipliceras med']],
      [['varje term i den andra.']],
      [['Fyra produkter alltså.']]
    ]);
    y += 3.2 * F;
    xx = T.str('=', padL, y);
    xx = multIn(xx, y, yK - 0.95 * F, [
      { fran: [a1, a1b], till: [b1, b1b], skriv: '2x^2', hojd: 26 },
      { fran: [a1, a1b], till: [b2, b2b], skriv: '+6x', hojd: 46, dx: 4 },
      { fran: [a2, a2b], till: [b1, b1b], skriv: '-5x', hojd: 26, dx: 4 },
      { fran: [a2, a2b], till: [b2, b2b], skriv: '-15', hojd: 46, dx: 6 }
    ]);
    T.stepEnd();

    tanke(y, [
      [['6x-5x=x. Nu står hela']],
      [['ekvationen utvecklad.']]
    ]);
    y += 2.5 * F;
    T.str('2x^2+x-15=2x^2-9', padL, y);
    T.stepEnd();

    tanke(y, [
      [['2x^2 finns i BÅDA led. Jag']],
      [['subtraherar bort det, och då']],
      [['försvinner andragradstermen']],
      [['helt.']]
    ]);
    y = ekvOp(y, '-2x^2', xwB, '2x^2+x-15=2x^2-9');
    T.str('x-15=-9', padL, y);
    T.stepEnd();

    tanke(y, [
      [['Sist adderar jag 15 till']],
      [['båda led.']]
    ]);
    y = ekvOp(y, '+15', xwB, 'x-15=-9');
    T.str('x=6', padL, y);
    T.stepEnd();

    tanke(y, [
      [['Kontroll: VL blir 7·9=63 och']],
      [['HL blir 72-9=63. Stämmer.']]
    ]);
    y += 2.5 * F;
    svar(T, 'Svar: x=6', y);

    return { acts: T.acts, contentW: 600, lastBase: y + 1.4 * F, padL: padL,
             ekvval: 1 };
  });

  /* ---- Uppgift 19: vad har Louise räknat ut? ---- */
  reg(19, function (cfg, F) {
    var T = mathTools(F), padL = T.padL, y, xx;
    var tanke = mkTanke(T);

    y = 176;
    rubrik(T, F, 'Tio bad utan rabattkort', y);
    T.str('10·59=590 kr', padL, y);
    T.stepEnd();

    tanke(y, [
      [['Rabattkortet för tio bad kostar']],
      [['399 kr. Skillnaden är vad hon']],
      [['sparar på tio bad.']]
    ]);
    y += 3.1 * F;
    rubrik(T, F, 'Tio bad blir så mycket billigare med kortet', y);
    T.str('590-399=191 kr', padL, y);
    T.stepEnd();

    tanke(y, [
      [['Besparingen gäller tio bad.']],
      [['Delat med 10 blir det']],
      [['besparingen för ett bad.']]
    ]);
    y += 3.9 * F;
    rubrik(T, F, 'Besparingen per bad', y - 0.5 * F);
    xx = T.fracH('191', '10', padL, y);
    T.str('=19,1 kr', xx, y);
    T.stepEnd();

    y += 3.0 * F;
    T.str('Svar: Hur mycket billigare ett bad', padL, y);
    y += 1.9 * F;
    T.str('blir med rabattkortet än när man', padL, y);
    y += 1.9 * F;
    var xe = T.str('betalar för ett bad i taget: 19,10 kr.', padL, y);
    T.underline(xe, y);
    T.stepEnd();

    return { acts: T.acts, contentW: 600, lastBase: y + 1.4 * F, padL: padL };
  });

  /* ---- Uppgift 21: A4 och A5 ----
   * Pennan ritar papperet (bredd 1, höjd √2 i skala), drar snittet och
   * skriver A5-papperets mått. Sedan förhållandet, där båda delarna
   * multipliceras med √2. */
  reg(21, function (cfg, F) {
    var T = mathTools(F), padL = T.padL, y, xx;
    var tanke = mkTanke(T);
    var U = 120, X = padL + 70, Y = 176, W = U, H = U * Math.SQRT2;

    /* papperet: bredd 1, höjd √2 */
    T.line([X, Y], [X + W, Y]); T.pause(100);
    T.line([X + W, Y], [X + W, Y + H]); T.pause(100);
    T.line([X + W, Y + H], [X, Y + H]); T.pause(100);
    T.line([X, Y + H], [X, Y]); T.pause(160);
    T.str('1', X + W / 2 - T.adv('1') / 2, Y + H + 1.05 * F, BLUE);
    T.rot('2', X - 2.0 * F, Y + H / 2 + 0.35 * F);
    T.str('A4', X + W / 2 - T.adv('A4', 0.62) / 2, Y + H / 4 + 0.2 * F, null, 0.62);
    T.stepEnd();

    tanke(Y + H + 1.2 * F, [
      [['A5 är halva A4: snittet går']],
      [['tvärs över, så höjden delas']],
      [['i två lika delar.']]
    ]);
    /* snittet och den nedre halvans höjd √2/2 */
    T.line([X - 6, Y + H / 2], [X + W + 6, Y + H / 2], BLUE);
    T.pause(160);
    T.str('A5', X + W / 2 - T.adv('A5', 0.62) / 2, Y + 3 * H / 4 + 0.2 * F, BLUE, 0.62);
    rotBrak(T, [{ rot: '2' }], '2', X + W + 0.6 * F, Y + 3 * H / 4 + 0.35 * F);
    T.stepEnd();

    y = Y + H + 6.4 * F;
    rubrik(T, F, 'A5: bredd delat med höjd', y - 1.0 * F);
    xx = rotBrak(T, [{ rot: '2' }], '2', padL, y);
    T.str(':1', xx, y);
    T.stepEnd();

    tanke(y, [
      [['Ett förhållande ändras inte om']],
      [['båda delarna multipliceras med']],
      [['samma tal. Jag väljer roten ur']],
      [['2, eftersom √2·√2=2.']]
    ], 1.05);
    y += 3.6 * F;
    xx = T.str('=', padL, y);
    xx = rotBrak(T, [{ rot: '2' }, '·', { rot: '2' }], '2', xx, y);
    xx = T.str(':1·', xx, y);
    xx = T.rot('2', xx + 0.12 * F, y);
    T.stepEnd();

    y += 3.4 * F;
    xx = T.str('=', padL, y);
    xx = T.fracH('2', '2', xx, y);
    xx = T.str(':', xx, y);
    xx = T.rot('2', xx + 0.12 * F, y);
    xx = T.str('=1:', xx, y);
    T.rot('2', xx + 0.12 * F, y);
    T.stepEnd();

    tanke(y, [
      [['Samma förhållande som för A4.']]
    ], 1.05);
    y += 3.0 * F;
    xx = T.str('Svar: A5 har också 1:', padL, y);
    xx = T.rot('2', xx + 0.12 * F, y);
    T.underline(xx, y);
    T.stepEnd();

    return { acts: T.acts, contentW: 600, lastBase: y + 1.4 * F, padL: padL };
  });

  /* ================= DELPROV D ================= */

  /* ---- Uppgift 23: vindtabellen ----
   * a) avläsning i kolumnen för −15 °C.
   * b) Samma uppgift som uppgift 24 i Ma 1b VT 2022; koden är kopierad från
   *    ma1b-vt2022-penna.js (u24). */
  reg(23, function (cfg, F) {
    var T = mathTools(F), padL = T.padL, y, i;
    var tanke = mkTanke(T);

    /* ---- a) ---- */
    y = 210;
    rubrik(T, F, 'Kolumnen för faktisk temperatur -15 °C', y);
    T.str('a) 5 m/s: -24 °C   15 m/s: -29 °C', padL, y);
    T.stepEnd();

    tanke(y, [
      [['Temperaturen sjunker. Skillnaden']],
      [['är det högre värdet minus det']],
      [['lägre.']]
    ]);
    y += 2.6 * F;
    T.str('-24-(-29)=-24+29=5 °C', padL, y);
    T.stepEnd();

    y += 2.6 * F;
    svar(T, 'Svar: 5 °C kallare', y);

    /* ---- b) (kopia av ma1b-vt2022-u24) ---- */
    var kol = [padL + 5.4 * F, padL + 8.2 * F, padL + 11.0 * F, padL + 13.8 * F, padL + 16.6 * F];
    var vind = ['2', '5', '10', '15', '20'], temp = ['-2', '-5', '-7', '-8', '-9'];
    y += 4.6 * F;
    rubrik(T, F, 'b) Kolumnen för faktisk temperatur 0 °C', y);
    T.str('m/s', padL, y);
    for (i = 0; i < 5; i++) T.str(vind[i], kol[i] - T.adv(vind[i]), y);
    y += 1.9 * F;
    T.str('°C', padL, y);
    for (i = 0; i < 5; i++) T.str(temp[i], kol[i] - T.adv(temp[i]), y);
    T.stepEnd();

    tanke(y, [
      [['Ett linjärt samband ändras lika']],
      [['mycket varje gång vinden ökar']],
      [['lika mycket. Jag jämför steg']],
      [['på 5 m/s.']]
    ]);
    y += 3.1 * F;
    rubrik(T, F, 'Från 5 till 10 m/s', y);
    T.str('-7-(-5)=-2 °C', padL, y);
    T.stepEnd();

    y += 3.1 * F;
    rubrik(T, F, 'Från 10 till 15 m/s', y);
    T.str('-8-(-7)=-1 °C', padL, y);
    T.stepEnd();

    tanke(y, [
      [['Samma ökning av vinden ger olika']],
      [['stor sänkning. Grafen kan inte']],
      [['vara en rät linje.']]
    ]);
    y += 2.6 * F;
    T.str('Svar: Nej. När vinden ökar 5 m/s', padL, y);
    y += 1.9 * F;
    T.str('sjunker temperaturen 2 °C ena', padL, y);
    y += 1.9 * F;
    var xe = T.str('gången men 1 °C andra gången.', padL, y);
    T.underline(xe, y);
    T.stepEnd();

    return { acts: T.acts, contentW: 600, lastBase: y + 1.4 * F, padL: padL };
  });

  /* ---- Uppgift 24: två löner ---- */
  reg(24, function (cfg, F) {
    var T = mathTools(F), padL = T.padL, y, xx;
    var tanke = mkTanke(T);

    /* ---- a) ---- */
    tanke(20, [
      [['Grundlönen betalas alla 12']],
      [['månader, tillägget bara de 5']],
      [['månaderna på uppdrag.']]
    ], 0);
    y = 190;
    rubrik(T, F, 'a) Företag A', y);
    T.str('12·' + tusen(35000) + '+5·' + tusen(10000), padL, y);
    y += 2.1 * F;
    T.str('=' + tusen(420000) + '+' + tusen(50000) + '=' + tusen(470000) + ' kr', padL, y);
    T.stepEnd();

    y += 3.1 * F;
    rubrik(T, F, 'Företag B', y);
    T.str('12·' + tusen(40000) + '+5·' + tusen(3000), padL, y);
    y += 2.1 * F;
    T.str('=' + tusen(480000) + '+' + tusen(15000) + '=' + tusen(495000) + ' kr', padL, y);
    T.stepEnd();

    y += 2.6 * F;
    svar(T, 'Svar: A ' + tusen(470000) + ' kr, B ' + tusen(495000) + ' kr', y);

    /* ---- b) ---- */
    tanke(y, [
      [['Utan uppdrag tjänar han mer hos']],
      [['B. Hur stort är försprånget?']]
    ], 1.4);
    y += 4.6 * F;
    rubrik(T, F, 'b) B:s försprång utan uppdrag', y);
    T.str(tusen(480000) + '-' + tusen(420000) + '=' + tusen(60000) + ' kr', padL, y);
    T.stepEnd();

    tanke(y, [
      [['Varje månad på uppdrag ger']],
      [['10 000 kr hos A men 3 000 kr']],
      [['hos B. A knappar in skillnaden.']]
    ]);
    y += 3.1 * F;
    rubrik(T, F, 'A knappar in per månad på uppdrag', y);
    T.str(tusen(10000) + '-' + tusen(3000) + '=' + tusen(7000) + ' kr', padL, y);
    T.stepEnd();

    tanke(y, [
      [['Hur många månader tar det att']],
      [['knappa in 60 000 kr?']]
    ]);
    y += 3.9 * F;
    rubrik(T, F, 'Månader tills lönerna är lika', y - 0.5 * F);
    xx = T.fracH(tusen(60000), tusen(7000), padL, y);
    T.str('≈8,6', xx, y);
    T.stepEnd();

    tanke(y, [
      [['Det måste vara hela månader.']],
      [['Jag prövar 8 och 9.']]
    ], 1.05);
    y += 3.9 * F;
    rubrik(T, F, '8 månader: B är högre', y);
    T.str('A ' + tusen(500000) + ' kr   B ' + tusen(504000) + ' kr', padL, y);
    T.stepEnd();

    y += 3.1 * F;
    rubrik(T, F, '9 månader: A är högre', y);
    T.str('A ' + tusen(510000) + ' kr   B ' + tusen(507000) + ' kr', padL, y);
    T.stepEnd();

    y += 2.6 * F;
    svar(T, 'Svar: Minst 9 månader', y);

    return { acts: T.acts, contentW: 600, lastBase: y + 1.4 * F, padL: padL };
  });

  /* ---- Uppgift 27: middagen utan serviceavgift ----
   * Båda redovisningslägena, samma antal klicksteg. */
  reg(27, function (cfg, F) {
    var T = mathTools(F), padL = T.padL, y;
    var tanke = mkTanke(T), vagg = !!cfg.vagg, ekvOp = mkEkvOp(T, vagg);
    var xw = padL + T.adv('1,12x=800') + 0.9 * F;

    tanke(20, [
      [['Med 12 % avgift betalar de 112 %']],
      [['av priset utan avgift, alltså']],
      [['priset gånger 1,12.']]
    ], 0);
    y = 250;
    rubrik(T, F, 'Priset utan avgift: x kr', y);
    T.str('1,12x=800', padL, y);
    T.stepEnd();

    tanke(y, [
      [['x multipliceras med 1,12, så']],
      [['jag dividerar båda led med 1,12.']]
    ]);
    y = ekvOp(y, '/1,12', xw, '1,12x=800', { vopt: { h0: 1.25, h1: 1.15 } });
    T.str('x=714,28...', padL, y);
    T.stepEnd();

    tanke(y, [
      [['Kontroll: 714,28·1,12 ger 800.']],
      [['Jag avrundar till hela kronor.']]
    ]);
    y += 2.6 * F;
    svar(T, 'Svar: Cirka 714 kr', y);

    return { acts: T.acts, contentW: 560, lastBase: y + 1.4 * F, padL: padL,
             ekvval: 1 };
  });

  /* ---- Uppgift 30: saltvattenlösningen ----
   * Båda redovisningslägena, samma antal klicksteg. */
  reg(30, function (cfg, F) {
    var T = mathTools(F), padL = T.padL, y;
    var tanke = mkTanke(T), vagg = !!cfg.vagg, ekvOp = mkEkvOp(T, vagg);
    var xw = padL + T.adv('0,08x=36') + 0.9 * F;

    tanke(20, [
      [['När vatten tillsätts ändras inte']],
      [['mängden salt. Saltet är nyckeln.']]
    ], 0);
    y = 250;
    rubrik(T, F, 'Mängden salt', y);
    T.str('0,12·300=36 g', padL, y);
    T.stepEnd();

    tanke(y, [
      [['36 g ska vara 8 % av den nya']],
      [['lösningen. Den väger x gram.']]
    ]);
    y += 3.1 * F;
    T.str('0,08x=36', padL, y);
    T.stepEnd();

    tanke(y, [
      [['Jag dividerar båda led med']],
      [['0,08.']]
    ]);
    y = ekvOp(y, '/0,08', xw, '0,08x=36', { vopt: { h0: 1.25, h1: 1.15 } });
    T.str('x=450 g', padL, y);
    T.stepEnd();

    tanke(y, [
      [['Lösningen vägde 300 g från']],
      [['början. Resten är vatten som']],
      [['tillsätts.']]
    ]);
    y += 2.6 * F;
    T.str('450-300=150 g', padL, y);
    T.stepEnd();

    tanke(y, [
      [['Kontroll: 36 av 450 är 8 %.']]
    ]);
    y += 2.6 * F;
    svar(T, 'Svar: 150 g vatten', y);

    return { acts: T.acts, contentW: 560, lastBase: y + 1.4 * F, padL: padL,
             ekvval: 1 };
  });
})();
