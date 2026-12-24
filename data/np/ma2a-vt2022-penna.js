/* ma2a-vt2022-penna.js — pennlösningar till Nationellt prov Ma 2a, VT 2022.
 *
 * Bara 2a-provets EGNA uppgifter har scener här (1, 3, 6, 9, 10, 11, 16, 18,
 * 19, 22, 23, 26 och 27). De övriga uppgifterna är desamma som i Ma 2c eller
 * Ma 2b VT 2022 och lånar sina scener därifrån (fältet penna sätts av
 * härledningen i data/np/ma2a-vt2022.js). Rätta alltså en delad uppgift i
 * källprovets fil.
 *
 * 3 a) och b) är samma uppgifter som 2c-provets uppgift 1, och 6 d) är
 * 2c-provets 6 e). Koden för dem är kopierad hit, eftersom de här står
 * på samma ark som egna deluppgifter. Ändras de scenerna ska ändringen
 * göras här också.
 *
 * Uppgift 19 och 23 löses i 2b- och 2c-provet med logaritmer. De ingår inte i
 * Ma 2a, så här löses exponentialekvationerna med skärningspunkten mellan två
 * grafer i GeoGebra (samma sätt som i ma2a-4.6).
 *
 * ⚠️ ALLA REGLER I HANDSKRIFT.JS FILHUVUD GÄLLER, se även huvudet i
 * ma1c-vt2022-penna.js (pilzonen x > 696, inställningsrutan, en tanke per
 * led, vågrätt bråkstreck, båda redovisningslägena i ekvationsscener).
 *
 * Granskning: node .claude/verify-handskrift.js ma2a-vt2022-u1 …
 */
(function () {
  'use strict';
  var HK = window.HANDSKRIFT;
  if (!HK || !HK.registrera) return;
  var V = HK.verktyg;
  var mathTools = V.mathTools, mkTanke = V.mkTanke, mkEkvOp = V.mkEkvOp,
      mkMultIn = V.mkMultIn, forritad = V.forritad, humanize = V.humanize,
      BLUE = V.BLUE;

  function reg(nr, fn) { HK.registrera('ma2a-vt2022-u' + nr, fn); }

  /* liten grå rubrik ovanför en rad, i samma klicksteg som raden */
  function rubrik(T, F, s, yb, lyft) {
    T.str(s, T.padL, yb - (lyft == null ? 1.45 : lyft) * F, null, 0.62);
  }

  /* svarsrad med understrykning, eget klicksteg */
  function svar(T, s, y) {
    var xe = T.str(s, T.padL, y);
    T.underline(xe, y);
    T.stepEnd();
  }

  /* REGELNOT: blå regel som tonar in ovanför raden och bort när raden är
   * klar (se filhuvudet i handskrift.js). */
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

  /* bråk med y-svansar i täljaren: täljaren lyfts lite, annars går svansarna
   * genom bråkstrecket */
  function brakLyft(T, F, taljS, namnS, x, y) {
    var yb = y - 0.34 * F, nw = T.adv(taljS), dw = T.adv(namnS), bw = Math.max(nw, dw) + 0.3 * F;
    T.str(taljS, x + (bw - nw) / 2, yb - 0.42 * F);
    T.pause(130);
    T.line([x, yb], [x + bw, yb]);
    T.pause(130);
    T.str(namnS, x + (bw - dw) / 2, yb + 1.04 * F);
    return x + bw + 1.5;
  }

  /* rakt streck utan handskakning (uppgiftens figur) */
  function rakt(T, p, q, col) { T.acts.push({ kind: 'stroke', pts: [p, q], color: col || null }); }
  /* streckad linje i n delar */
  function streckad(T, p, q, n, col) {
    for (var i = 0; i < n; i += 2) {
      T.acts.push({ kind: 'stroke', color: col || null, pts: humanize([
        [p[0] + (q[0] - p[0]) * i / n, p[1] + (q[1] - p[1]) * i / n],
        [p[0] + (q[0] - p[0]) * (i + 1) / n, p[1] + (q[1] - p[1]) * (i + 1) / n]]) });
    }
  }

  /* Koordinatsystem där x står ovanför x-axeln (mkAxes skriver den under). */
  function axlar(T, F, o) {
    var A = V.mkAxes(T, F, o);
    A.rita = function () {
      var i0 = T.acts.length;
      A.axes();
      var xg = A.X(o.xmax);
      for (var i = i0; i < T.acts.length; i++) {
        var a = T.acts[i];
        if (a.kind !== 'stroke' || a.ax) continue;
        if (a.pts.every(function (p) { return p[1] > A.oy + 8 && p[0] > xg; }))
          a.pts = a.pts.map(function (p) { return [p[0], p[1] - 43]; });
      }
      if (o.xs || o.ys) A.ticks(o.xs, o.ys);
    };
    return A;
  }

  /* ================= DELPROV B ================= */

  /* ---- Uppgift 1: linjen y = −2x + 6 ---- */
  reg(1, function (cfg, F) {
    var T = mathTools(F), padL = T.padL, y;
    var tanke = mkTanke(T), vagg = !!cfg.vagg, ekvOp = mkEkvOp(T, vagg);

    tanke(20, [
      [['På y-axeln är x=0.']]
    ], 0);
    y = 200;
    rubrik(T, F, 'a) Sätter in x=0', y);
    T.str('y=-2·0+6=6', padL, y);
    T.stepEnd();
    y += 2.4 * F;
    svar(T, 'Svar: y=6', y);

    tanke(y, [
      [['På x-axeln är y=0.']]
    ]);
    y += 4.0 * F;
    rubrik(T, F, 'b) Sätter in y=0', y);
    T.str('0=-2x+6', padL, y);
    T.stepEnd();
    var xw = padL + T.adv('0=-2x+6') + 1.6 * F;
    y = ekvOp(y, '+2x', xw, '0=-2x+6');
    T.str('2x=6', padL, y);
    T.stepEnd();
    y = ekvOp(y, '/2', xw, '2x=6');
    T.str('x=3', padL, y);
    T.stepEnd();
    y += 2.4 * F;
    svar(T, 'Svar: x=3', y);

    tanke(y, [
      [['Parallella linjer lutar lika']],
      [['mycket. De har samma k-värde,']],
      [['här -2, men olika m-värden.']]
    ]);
    y += 4.0 * F;
    rubrik(T, F, 'c) Samma k-värde, k=-2. Väljer m=0', y);
    T.str('y=-2x', padL, y);
    T.stepEnd();
    y += 2.4 * F;
    svar(T, 'Svar: Till exempel y=-2x', y);

    return { acts: T.acts, contentW: 600, lastBase: y + 1.4 * F, padL: padL, ekvval: 1 };
  });

  /* ---- Uppgift 3: förenkla ---- */
  reg(3, function (cfg, F) {
    var T = mathTools(F), padL = T.padL, y, xx, n;
    var tanke = mkTanke(T);

    y = 118;
    T.str('a) (x+5)^2-10x', padL, y);
    T.stepEnd();
    tanke(y, [
      [['Första kvadreringsregeln med']],
      [['a=x och b=5. Dubbla produkten']],
      [['blir 2·x·5=10x.']]
    ]);
    y += 3.5 * F;
    n = regelNot(T, F, 'Kvadreringsregeln: (a+b)^2=a^2+2ab+b^2', padL, y - 1.45 * F);
    T.str('=x^2+10x+25-10x', padL, y);
    regelGom(T, n);
    T.stepEnd();
    tanke(y, [
      [['10x och -10x tar ut varandra.']]
    ]);
    y += 2.4 * F;
    T.str('=x^2+25', padL, y);
    T.stepEnd();
    y += 2.3 * F;
    svar(T, 'Svar: x^2+25', y);

    y += 3.0 * F;
    T.str('b) (x+3)(x-3)+9', padL, y);
    T.stepEnd();
    tanke(y, [
      [['Samma termer men olika tecken:']],
      [['konjugatregeln med a=x och b=3.']]
    ]);
    y += 3.5 * F;
    n = regelNot(T, F, 'Konjugatregeln: (a+b)(a-b)=a^2-b^2', padL, y - 1.45 * F);
    T.str('=x^2-9+9', padL, y);
    regelGom(T, n);
    T.stepEnd();
    y += 2.4 * F;
    T.str('=x^2', padL, y);
    T.stepEnd();
    y += 2.3 * F;
    svar(T, 'Svar: x^2', y);

    y += 3.0 * F;
    xx = T.str('c) x^5·x^4', padL, y);
    T.stepEnd();
    tanke(y, [
      [['Samma bas: exponenterna']],
      [['adderas.']]
    ]);
    y += 3.5 * F;
    n = regelNot(T, F, 'a^x·a^y=a^(^x^+^y^)', padL, y - 1.45 * F);
    T.str('=x^5^+^4=x^9', padL, y);
    regelGom(T, n);
    T.stepEnd();
    y += 2.3 * F;
    svar(T, 'Svar: x^9', y);

    return { acts: T.acts, contentW: 600, lastBase: y + 1.4 * F, padL: padL };
  });

  /* ---- Uppgift 6: fyra ekvationer med exakta svar ---- */
  reg(6, function (cfg, F) {
    var T = mathTools(F), padL = T.padL, y, xx, n;
    var tanke = mkTanke(T), vagg = !!cfg.vagg, ekvOp = mkEkvOp(T, vagg);

    /* a) */
    tanke(20, [
      [['5 är udda: en lösning. Jag drar']],
      [['femteroten ur båda led.']]
    ], 0);
    y = 200;
    T.str('a) x^5=21', padL, y);
    T.stepEnd();
    y += 3.8 * F;
    rubrik(T, F, 'Drar femteroten ur båda led', y, 1.7);
    T.rot('21', T.str('x=', padL, y) + 0.15 * F, y, 5);
    T.stepEnd();
    tanke(y, [
      [['Svaret ska vara exakt. Roten kan']],
      [['skrivas som en potens.']]
    ]);
    y += 2.6 * F;
    T.str('x=21^1^/^5', padL, y);
    T.stepEnd();
    y += 2.4 * F;
    svar(T, 'Svar: x=21^1^/^5', y);

    /* b) */
    y += 4.0 * F;
    xx = T.str('b) ', padL, y);
    xx = T.fracH('x^3·x^5', 'x^-^3', xx, y);
    T.str('=2', xx, y);
    T.stepEnd();
    tanke(y, [
      [['Täljaren först: exponenterna']],
      [['adderas, 3+5=8.']]
    ], 1.3);
    y += 4.8 * F;
    n = regelNot(T, F, 'a^x·a^y=a^(^x^+^y^)', padL, y - 2.3 * F);
    xx = T.fracH('x^8', 'x^-^3', padL, y);
    T.str('=2', xx, y);
    regelGom(T, n);
    T.stepEnd();
    tanke(y, [
      [['Nu kvoten: exponenterna']],
      [['subtraheras. 8-(-3)=8+3=11.']]
    ], 1.3);
    y += 4.2 * F;
    n = regelNot(T, F, 'a^x/a^y=a^(^x^-^y^)', padL, y - 1.45 * F);
    T.str('x^1^1=2', padL, y);
    regelGom(T, n);
    T.stepEnd();
    tanke(y, [
      [['11 är också udda: en lösning.']]
    ]);
    y += 3.8 * F;
    rubrik(T, F, 'Drar elfteroten ur båda led', y, 1.7);
    T.rot('2', T.str('x=', padL, y) + 0.15 * F, y, 11);
    T.stepEnd();
    y += 2.6 * F;
    T.str('x=2^1^/^1^1', padL, y);
    T.stepEnd();
    y += 2.4 * F;
    svar(T, 'Svar: x=2^1^/^1^1', y);

    /* c) */
    y += 3.6 * F;
    T.str('c) (2x+6)^1^/^2=2', padL, y);
    T.stepEnd();
    tanke(y, [
      [['Kvadrerar jag blir exponenten']],
      [['2·1/2=1. Då försvinner den.']]
    ]);
    y += 3.6 * F;
    rubrik(T, F, 'Kvadrerar båda led', y);
    T.str('((2x+6)^1^/^2)^2=2^2', padL, y);
    T.stepEnd();
    y += 2.6 * F;
    T.str('2x+6=4', padL, y);
    T.stepEnd();
    var xw = padL + T.adv('2x+6=4') + 1.6 * F;
    y = ekvOp(y, '-6', xw, '2x+6=4');
    T.str('2x=-2', padL, y);
    T.stepEnd();
    y = ekvOp(y, '/2', xw, '2x=-2');
    T.str('x=-1', padL, y);
    T.stepEnd();
    y += 2.4 * F;
    svar(T, 'Svar: x=-1', y);

    /* d) samma ekvation som 6 e) i ma2c-vt2022-penna.js */
    y += 3.6 * F;
    T.str('d) (5987-x)^2-2(5987-x)=0', padL, y);
    T.stepEnd();
    tanke(y, [
      [['Utveckla inte! Parentesen']],
      [['(5987-x) finns i båda termerna,']],
      [['så jag bryter ut den.']]
    ]);
    y += 2.6 * F;
    T.str('(5987-x)(5987-x-2)=0', padL, y);
    T.stepEnd();
    y += 2.3 * F;
    T.str('(5987-x)(5985-x)=0', padL, y);
    T.stepEnd();
    tanke(y, [
      [['Nollproduktmetoden: en produkt']],
      [['är noll precis när någon faktor']],
      [['är noll. Varje faktor sätts']],
      [['lika med noll för sig.']]
    ]);
    y += 2.6 * F;
    T.str('5987-x=0 ⟺ x_1=5987', padL, y);
    T.stepEnd();
    y += 2.3 * F;
    T.str('5985-x=0 ⟺ x_2=5985', padL, y);
    T.stepEnd();
    y += 2.4 * F;
    svar(T, 'Svar: x_1=5987 och x_2=5985', y);

    return { acts: T.acts, contentW: 640, lastBase: y + 1.4 * F, padL: padL, ekvval: 1 };
  });

  /* ---- Uppgift 9: parabeln med ett enda nollställe ----
   * Uppgiften har ingen figur, så pennan skissar grafen. */
  reg(9, function (cfg, F) {
    var T = mathTools(F), padL = T.padL, y, xx;
    var tanke = mkTanke(T);
    var f = function (x) { return 6 * (x - 1.5) * (x - 1.5) / 30.25; };
    var A = axlar(T, F, { ox: 243, oy: 405, u: 27, xmin: -5, xmax: 8, ymin: 0, ymax: 7 });

    tanke(20, [
      [['Ett enda nollställe: grafen']],
      [['nuddar x-axeln precis där den']],
      [['vänder.']]
    ], 0);
    A.rita();
    A.dot(-4, 6); A.tag(-4, 6, '(-4, 6)', 14, -6);
    A.dot(7, 6); A.tag(7, 6, '(7, 6)', -70, -8);
    T.pause(200);
    A.curve(f, -4.5, 7.5);
    T.stepEnd();

    y = A.oy + 1.2 * F;
    tanke(y, [
      [['Punkterna ligger på samma höjd.']],
      [['Symmetrilinjen går mitt emellan']],
      [['dem.']]
    ]);
    streckad(T, [A.X(1.5), A.Y(7)], [A.X(1.5), A.Y(-0.8)], 15, BLUE);
    T.pause(200);
    y += 3.8 * F;
    rubrik(T, F, 'Symmetrilinjen: mitt emellan -4 och 7', y, 2.1);
    xx = T.str('x=', padL, y);
    xx = T.fracH('-4+7', '2', xx, y);
    xx = T.str('=', xx, y);
    xx = T.fracH('3', '2', xx, y);
    T.str('=1,5', xx, y);
    T.stepEnd();

    y += 3.0 * F;
    svar(T, 'Svar: x=1,5', y);
    return { acts: T.acts, contentW: 620, lastBase: y + 1.4 * F, padL: padL };
  });

  /* ---- Uppgift 10: f(a−3)/2 = 1,5 ur grafen ----
   * Grafen är exakt uppgiftens: f(x) = x^(ln 3/ln 6,5), genom (1, 1),
   * (2; 1,5) och (6,5; 3) (se gen-ma2a-vt2022.js). */
  reg(10, function (cfg, F) {
    var T = mathTools(F), padL = T.padL, y, xx;
    var tanke = mkTanke(T), vagg = !!cfg.vagg, ekvOp = mkEkvOp(T, vagg);
    var p = Math.log(3) / Math.log(6.5);
    var A = axlar(T, F, { ox: 81, oy: 486, u: 54, xmin: 0, xmax: 9, ymin: 0, ymax: 4,
      xs: [1, 2, 3, 4, 5, 6, 7, 8, 9], ys: [1, 2, 3, 4] });
    forritad(T, function () {
      A.rita();
      var pts = [], i, x;
      for (i = 0; i <= 150; i++) { x = 9.4 * (i / 150) * (i / 150); pts.push([A.X(x), A.Y(Math.pow(x, p))]); }
      A.curve(pts);
      A.tag(2.4, 2.45, 'y=f(x)', 0, 0, BLUE);
    });

    tanke(20, [
      [['I grafen läser jag av f, inte']],
      [['halva f. Jag gör f(a-3) ensamt.']]
    ], 0);
    y = A.oy + 3.6 * F;
    xx = T.fracH('f(a-3)', '2', padL, y);
    xx = T.str('=1,5', xx, y);
    T.stepEnd();
    if (vagg) {
      T.vaggOp('·2', xx + 1.2 * F, y);
      T.stepEnd();
      y += 2.8 * F;
    } else {
      y += 3.4 * F;
      xx = T.fracH('f(a-3)', '2', padL, y);
      xx = T.str('·2', xx, y, BLUE);
      xx = T.str('=1,5', xx, y);
      T.str('·2', xx, y, BLUE);
      T.stepEnd();
      y += 2.8 * F;
    }
    T.str('f(a-3)=3', padL, y);
    T.stepEnd();

    tanke(y, [
      [['Från 3 på y-axeln går jag']],
      [['vågrätt till grafen och sedan']],
      [['ned till x-axeln.']]
    ]);
    streckad(T, [A.X(0), A.Y(3)], [A.X(6.5), A.Y(3)], 25, BLUE);
    streckad(T, [A.X(6.5), A.Y(3)], [A.X(6.5), A.Y(0)], 13, BLUE);
    A.dot(6.5, 3, BLUE);
    y += 3.4 * F;
    rubrik(T, F, 'Läser av var grafen når höjden 3', y);
    T.str('f(6,5)=3', padL, y);
    T.stepEnd();

    tanke(y, [
      [['Det som står i parenteserna']],
      [['måste vara lika.']]
    ]);
    y += 2.6 * F;
    T.str('a-3=6,5', padL, y);
    T.stepEnd();
    y = ekvOp(y, '+3', padL + T.adv('a-3=6,5') + 1.6 * F, 'a-3=6,5');
    T.str('a=9,5', padL, y);
    T.stepEnd();
    y += 2.4 * F;
    svar(T, 'Svar: a=9,5', y);
    return { acts: T.acts, contentW: 640, lastBase: y + 1.4 * F, padL: padL, ekvval: 1 };
  });

  /* ---- Uppgift 11: vad säger lådagrammet säkert? ----
   * Lådagrammet är uppgiftens: 0, 9, 18, 25, 33 (12 px per poäng). */
  reg(11, function (cfg, F) {
    var T = mathTools(F), padL = T.padL, y;
    var tanke = mkTanke(T);
    var X = function (v) { return 81 + 13.5 * v; }, yl = 216, ya = 297, h = 24;
    forritad(T, function () {
      rakt(T, [X(0), ya], [X(39), ya]);
      rakt(T, [X(39) - 9, ya - 5], [X(39) + 1, ya]);
      rakt(T, [X(39) - 9, ya + 5], [X(39) + 1, ya]);
      [0, 9, 18, 25, 33].forEach(function (v) {
        rakt(T, [X(v), ya - 4], [X(v), ya + 4]);
        var t = String(v);
        T.str(t, X(v) - T.adv(t, 0.5) / 2, ya + 28, null, 0.5);
      });
      T.str('Antal poäng', X(39) - T.adv('Antal poäng', 0.5), ya + 54, null, 0.5);
      rakt(T, [X(0), yl - h], [X(0), yl + h]);
      rakt(T, [X(33), yl - h], [X(33), yl + h]);
      rakt(T, [X(0), yl], [X(9), yl]);
      rakt(T, [X(25), yl], [X(33), yl]);
      rakt(T, [X(9), yl - h], [X(25), yl - h]);
      rakt(T, [X(25), yl - h], [X(25), yl + h]);
      rakt(T, [X(25), yl + h], [X(9), yl + h]);
      rakt(T, [X(9), yl + h], [X(9), yl - h]);
      rakt(T, [X(18), yl - h], [X(18), yl + h]);
    });

    tanke(20, [
      [['Påståendet ska vara säkert.']],
      [['Finns det ett motexempel faller']],
      [['det bort.']]
    ], 0);
    y = ya + 5.2 * F;
    rubrik(T, F, 'A: ingen kan få färre än 0 poäng', y);
    T.str('Minsta värdet är kvar på 0: sant', padL, y);
    T.stepEnd();

    y += 3.6 * F;
    rakt(T, [X(33), yl], [X(34), yl], BLUE);
    rakt(T, [X(34), yl - h], [X(34), yl + h], BLUE);
    T.str('34', X(34) + 8, yl - h + 8, BLUE, 0.6);
    rubrik(T, F, 'B: en av de nya eleverna fick 34 poäng', y);
    T.str('34>33, nytt största värde: sant', padL, y);
    T.stepEnd();

    tanke(y, [
      [['Flera elever kan ha fått just 18']],
      [['poäng. Då kan mitten stå kvar']],
      [['trots några nya resultat.']]
    ]);
    y += 4.2 * F;
    rubrik(T, F, 'C: medianen kan vara 18 även med de nya', y);
    T.str('Inte säkert', padL, y);
    T.stepEnd();

    tanke(y, [
      [['9 är nedre kvartilen: ungefär']],
      [['75 % fick minst 9 poäng. Samma']],
      [['andel kan gälla för de nya.']]
    ]);
    y += 4.2 * F;
    rubrik(T, F, 'D: andelen kan vara lika stor bland de nya', y);
    T.str('Inte säkert', padL, y);
    T.stepEnd();

    y += 2.6 * F;
    svar(T, 'Svar: A och B', y);
    return { acts: T.acts, contentW: 640, lastBase: y + 1.4 * F, padL: padL };
  });

  /* ================= DELPROV C ================= */

  /* ---- Uppgift 16: triangeln ABC med arean 36 ----
   * Figuren är uppgiftens, i skala: A(0, 0), B(8, 0), C(2, 9). */
  reg(16, function (cfg, F) {
    var T = mathTools(F), padL = T.padL, y, xx;
    var tanke = mkTanke(T), vagg = !!cfg.vagg, ekvOp = mkEkvOp(T, vagg);
    var A = axlar(T, F, { ox: 108, oy: 405, u: 27, xmin: 0, xmax: 9, ymin: 0, ymax: 12.5 });
    forritad(T, function () {
      A.rita();
      rakt(T, [A.X(-0.7), A.Y(13.05)], [A.X(8.6), A.Y(-0.9)], BLUE);
      streckad(T, [A.X(0), A.Y(0)], [A.X(2), A.Y(9)], 19);
      A.dot(0, 0); A.dot(8, 0); A.dot(2, 9);
      T.str('A', A.X(0) - 22, A.Y(0) + 22, null, 0.62);
      T.str('B', A.X(8) - 22, A.Y(0) + 24, null, 0.62);
      T.str('C', A.X(2) + 9, A.Y(9) - 4, null, 0.62);
    });

    y = A.oy + 1.3 * F;
    tanke(y, [
      [['B ligger på linjen och på']],
      [['x-axeln. Där är y=0.']]
    ], 0);
    y += 3.8 * F;
    rubrik(T, F, 'Punkten B: sätter in y=0 i y=-1,5x+12', y);
    T.str('0=-1,5x+12', padL, y);
    T.stepEnd();
    var xw = padL + T.adv('9=-1,5x+12') + 1.2 * F;
    y = ekvOp(y, '+1,5x', xw, '0=-1,5x+12');
    T.str('1,5x=12', padL, y);
    T.stepEnd();
    y = ekvOp(y, '/1,5', xw, '1,5x=12');
    T.str('x=8', padL, y);
    T.stepEnd();

    y += 3.4 * F;
    T.str('8', A.X(4) - 6, A.Y(0) + 24, BLUE, 0.62);
    rubrik(T, F, 'Basen AB ligger på x-axeln', y);
    T.str('b=8-0=8', padL, y);
    T.stepEnd();

    tanke(y, [
      [['Arean är känd. Då kan jag räkna']],
      [['ut höjden.']]
    ]);
    streckad(T, [A.X(2), A.Y(8.7)], [A.X(2), A.Y(0)], 17, BLUE);
    T.str('h', A.X(2) + 9, A.Y(3.6), BLUE, 0.62);
    y += 4.4 * F;
    rubrik(T, F, 'Triangelns area är b·h/2', y, 2.1);
    xx = T.fracH('8·h', '2', padL, y);
    T.str('=36', xx, y);
    T.stepEnd();
    y += 2.9 * F;
    T.str('4h=36', padL, y);
    T.stepEnd();
    y = ekvOp(y, '/4', xw, '4h=36');
    T.str('h=9', padL, y);
    T.stepEnd();

    tanke(y, [
      [['Höjden är y-koordinaten för C.']],
      [['C ligger på linjen, så jag']],
      [['sätter in y=9 i ekvationen.']]
    ]);
    y += 4.0 * F;
    rubrik(T, F, 'Punkten C: sätter in y=9 i y=-1,5x+12', y);
    T.str('9=-1,5x+12', padL, y);
    T.stepEnd();
    y = ekvOp(y, '+1,5x', xw, '9=-1,5x+12');
    T.str('1,5x+9=12', padL, y);
    T.stepEnd();
    y = ekvOp(y, '-9', xw, '1,5x+9=12');
    T.str('1,5x=3', padL, y);
    T.stepEnd();
    y = ekvOp(y, '/1,5', xw, '1,5x=3');
    T.str('x=2', padL, y);
    T.stepEnd();

    tanke(y, [
      [['Kontroll: -1,5·2+12=9 och']],
      [['8·9/2=36. Stämmer.']]
    ]);
    y += 2.6 * F;
    svar(T, 'Svar: C har koordinaterna (2, 9)', y);
    return { acts: T.acts, contentW: 640, lastBase: y + 1.4 * F, padL: padL, ekvval: 1 };
  });

  /* ================= DELPROV D ================= */

  /* ---- Uppgift 18: k ur (21, 45) och (74, 157) ----
   * REGEL INSÄTTNING I FORMELN FÖR k: koordinaterna namnges i blått och
   * sätts in på samma rad, ett värde i taget, med ring runt värdet. */
  reg(18, function (cfg, F) {
    var T = mathTools(F), padL = T.padL, y = 200, xx, cols = [];
    var tanke = mkTanke(T), yp = y;
    function koord(t) { var x0 = xx; xx = T.str(t, xx, yp); cols.push([x0, xx]); }
    rubrik(T, F, 'Punkterna', y);
    xx = T.str('(', padL, yp); koord('21'); xx = T.str(', ', xx, yp); koord('45');
    xx = T.str(')  och  (', xx, yp); koord('74'); xx = T.str(', ', xx, yp); koord('157');
    T.str(')', xx, yp);
    T.stepEnd();
    ['x_1', 'y_1', 'x_2', 'y_2'].forEach(function (t, i) {
      var w = T.adv(t, 0.62), c = (cols[i][0] + cols[i][1]) / 2;
      T.str(t, c - w / 2, yp + 1.15 * F, BLUE, 0.62);
    });
    T.stepEnd();

    y += 5.4 * F;
    rubrik(T, F, 'Riktningskoefficient', y, 2.0);
    xx = T.str('k=', padL, y);
    xx = brakLyft(T, F, 'y_2-y_1', 'x_2-x_1', xx, y);
    T.stepEnd();

    xx = T.str('=', xx, y);
    var numS = '157-45', denS = '74-21', ybar = y - 0.34 * F;
    var fw = Math.max(T.adv(numS), T.adv(denS)) + 0.3 * F;
    function sattIn(i, t, x, yb) {
      var st = T.ring(cols[i][0], cols[i][1], yp);
      T.pause(380);
      var xe = T.str(t, x, yb);
      T.pause(200);
      T.fade(st);
      T.pause(160);
      return xe;
    }
    var xn = xx + (fw - T.adv(numS)) / 2, yn = ybar - 0.14 * F;
    xn = sattIn(3, '157-', xn, yn);
    sattIn(1, '45', xn, yn);
    T.line([xx, ybar], [xx + fw, ybar]);
    T.pause(130);
    var xd = xx + (fw - T.adv(denS)) / 2, yd = ybar + 1.04 * F;
    xd = sattIn(2, '74-', xd, yd);
    sattIn(0, '21', xd, yd);
    T.stepEnd();

    y += 3.8 * F;
    xx = T.str('=', padL, y);
    xx = T.fracH('112', '53', xx, y);
    T.str('=2,11...≈2,1', xx, y);
    T.stepEnd();
    tanke(y, [
      [['Rimligt: linjen stiger drygt 2']],
      [['steg för varje steg åt höger.']]
    ], 1.05);
    y += 3.2 * F;
    svar(T, 'Svar: k≈2,1', y);
    return { acts: T.acts, contentW: 620, lastBase: y + 1.4 * F, padL: padL };
  });

  /* ---- Uppgift 19: 7^(x/5) = 1,3 med digitalt verktyg ---- */
  reg(19, function (cfg, F) {
    var T = mathTools(F), padL = T.padL, y;
    var tanke = mkTanke(T);
    tanke(20, [
      [['x står i exponenten. Jag låter']],
      [['GeoGebra hitta punkten där']],
      [['båda led är lika stora.']]
    ], 0);
    y = 200;
    T.str('7^x^/^5=1,3', padL, y);
    T.stepEnd();
    y += 3.4 * F;
    rubrik(T, F, 'Skriver in vänsterled och högerled i GeoGebra', y);
    T.str('f(x)=7^x^/^5', padL, y);
    T.stepEnd();
    y += 2.4 * F;
    T.str('g(x)=1,3', padL, y);
    T.stepEnd();
    y += 3.4 * F;
    rubrik(T, F, 'Skärning(f, g) ger', y);
    T.str('x=0,674...≈0,67', padL, y);
    T.stepEnd();
    tanke(y, [
      [['Kontroll: 7 upphöjt till']],
      [['0,674/5 är ungefär 1,30.']],
      [['Stämmer.']]
    ]);
    y += 2.6 * F;
    svar(T, 'Svar: x≈0,67', y);
    return { acts: T.acts, contentW: 600, lastBase: y + 1.4 * F, padL: padL };
  });

  /* ---- Uppgift 22: Beauforttalet ---- */
  reg(22, function (cfg, F) {
    var T = mathTools(F), padL = T.padL, y, xx, rad = '0,8365·B^1^,^5=35,2';
    var tanke = mkTanke(T), vagg = !!cfg.vagg, ekvOp = mkEkvOp(T, vagg);
    tanke(20, [
      [['Nu är v känt och B söks. Det']],
      [['blir en potensekvation.']]
    ], 0);
    y = 284;
    rubrik(T, F, 'Sätter in v=35,2 i v=0,8365·B^1^,^5', y);
    T.str(rad, padL, y);
    T.stepEnd();
    y = ekvOp(y, '/0,8365', padL + T.adv(rad) + 1.2 * F, rad);
    T.str('B^1^,^5=42,080...', padL, y);
    T.stepEnd();
    tanke(y, [
      [['1,5 gånger 1/1,5 är 1, så då']],
      [['står B ensamt. B är aldrig']],
      [['negativt: en lösning.']]
    ]);
    y += 3.8 * F;
    rubrik(T, F, 'Upphöjer båda led till 1/1,5', y);
    T.str('B=(42,080...)^1^/^1^,^5', padL, y);
    T.stepEnd();
    y += 2.4 * F;
    T.str('B=12,09...≈12', padL, y);
    T.stepEnd();
    tanke(y, [
      [['Kontroll: 0,8365·12^1^,^5 är']],
      [['ungefär 34,8 m/s. Rimligt.']]
    ]);
    y += 2.6 * F;
    svar(T, 'Svar: B=12', y);
    return { acts: T.acts, contentW: 620, lastBase: y + 1.4 * F, padL: padL, ekvval: 1 };
  });

  /* ---- Uppgift 23: tigrarna ----
   * Förändringsfaktorn som i 2c-provets uppgift 22, men ekvationen
   * 1411·a^x = 5000 löses med GeoGebra i stället för med logaritmer. */
  reg(23, function (cfg, F) {
    var T = mathTools(F), padL = T.padL, y, xx;
    var tanke = mkTanke(T), vagg = !!cfg.vagg, ekvOp = mkEkvOp(T, vagg);
    tanke(20, [
      [['Från början av 2006 till början']],
      [['av 2018 är det 12 år, alltså 12']],
      [['multiplikationer med a.']]
    ], 0);
    y = 248;
    rubrik(T, F, 'a=årlig förändringsfaktor', y);
    T.str('1411·a^1^2=2967', padL, y);
    T.stepEnd();
    y = ekvOp(y, '/1411', padL + T.adv('1411·a^1^2=2967') + 1.2 * F, '1411·a^1^2=2967');
    y += 0.5 * F;
    xx = T.str('a^1^2=', padL, y);
    T.fracH('2967', '1411', xx, y);
    T.stepEnd();

    tanke(y, [
      [['a är alltid positiv, så ± behövs']],
      [['inte. Jag behåller många']],
      [['decimaler, annars kan årtalet']],
      [['bli fel.']]
    ], 1.05);
    y += 4.6 * F;
    rubrik(T, F, 'Drar tolfteroten ur båda led', y, 2.2);
    xx = T.str('a=', padL, y);
    xx = T.parenFrac('2967', '1411', null, xx, y);
    xx = T.str('^1^/^1^2', xx, y - 0.62 * F);
    T.str('=1,06389...', xx + 0.06 * F, y);
    T.stepEnd();

    y += 4.2 * F;
    rubrik(T, F, 'x=antal år efter början av 2006', y);
    T.str('1411·1,06389...^x=5000', padL, y);
    T.stepEnd();
    tanke(y, [
      [['x står i exponenten. Jag löser']],
      [['ekvationen med GeoGebra.']]
    ]);
    y += 3.6 * F;
    rubrik(T, F, 'Skriver in vänsterled och högerled i GeoGebra', y);
    T.str('f(x)=1411·1,06389...^x', padL, y);
    T.stepEnd();
    y += 2.4 * F;
    T.str('g(x)=5000', padL, y);
    T.stepEnd();
    y += 3.4 * F;
    rubrik(T, F, 'Skärning(f, g) ger', y);
    T.str('x=20,4...', padL, y);
    T.stepEnd();

    tanke(y, [
      [['Kontroll: 20 år ger ungefär']],
      [['4870 tigrar och 21 år ungefär']],
      [['5181. Antalet 5000 nås alltså']],
      [['under det året.']]
    ]);
    y += 3.8 * F;
    rubrik(T, F, '20,4 år efter början av 2006', y);
    T.str('2006+20,4=2026,4', padL, y);
    T.stepEnd();
    y += 2.4 * F;
    svar(T, 'Svar: År 2026', y);
    return { acts: T.acts, contentW: 640, lastBase: y + 1.4 * F, padL: padL, ekvval: 1 };
  });

  /* ---- Uppgift 26: f(x+3) = −2 ---- */
  reg(26, function (cfg, F) {
    var T = mathTools(F), padL = T.padL, y, xx, n;
    var tanke = mkTanke(T), multIn = mkMultIn(T), vagg = !!cfg.vagg, ekvOp = mkEkvOp(T, vagg);
    tanke(20, [
      [['Varje x i f(x) byts mot hela']],
      [['(x+3).']]
    ], 0);
    y = 266;
    rubrik(T, F, 'Sätter in x+3 i f(x)=x^2-6x+4', y);
    T.str('(x+3)^2-6(x+3)+4=-2', padL, y);
    T.stepEnd();

    y += 3.6 * F;
    n = regelNot(T, F, 'Kvadreringsregeln: (a+b)^2=a^2+2ab+b^2', padL, y - 1.45 * F);
    xx = T.str('x^2+6x+9', padL, y);
    var f0 = xx; xx = T.str('-6', xx, y); var f1 = xx;
    xx = T.str('(', xx, y);
    var t0 = xx; xx = T.str('x', xx, y); var t1 = xx;
    xx = T.str('+', xx, y);
    var u0 = xx; xx = T.str('3', xx, y); var u1 = xx;
    T.str(')+4=-2', xx, y);
    regelGom(T, n);
    T.stepEnd();

    tanke(y, [
      [['-6 multipliceras med båda']],
      [['termerna i parentesen.']]
    ]);
    var yK = y;
    y += 2.8 * F;
    xx = T.str('x^2+6x+9', padL, y);
    xx = multIn(xx, y, yK - 0.95 * F, [
      { fran: [f0, f1], till: [t0, t1], skriv: '-6x', hojd: 24 },
      { fran: [f0, f1], till: [u0, u1], skriv: '-18', hojd: 40, dx: 4 }
    ]);
    T.str('+4=-2', xx, y);
    T.stepEnd();

    tanke(y, [
      [['6x och -6x tar ut varandra.']],
      [['Talen blir 9-18+4=-5.']]
    ]);
    y += 2.6 * F;
    T.str('x^2-5=-2', padL, y);
    T.stepEnd();
    y = ekvOp(y, '+5', padL + T.adv('x^2-5=-2') + 1.6 * F, 'x^2-5=-2');
    T.str('x^2=3', padL, y);
    T.stepEnd();

    tanke(y, [
      [['Både ett positivt och ett']],
      [['negativt tal har kvadraten 3.']]
    ]);
    y += 3.8 * F;
    rubrik(T, F, 'Roten ur båda led', y);
    xx = T.str('x=±', padL, y);
    T.rot('3', xx, y);
    T.stepEnd();
    y += 2.5 * F;
    T.str('x≈±1,73', padL, y);
    T.stepEnd();
    y += 2.4 * F;
    svar(T, 'Svar: x_1≈-1,73 och x_2≈1,73', y);
    return { acts: T.acts, contentW: 640, lastBase: y + 1.4 * F, padL: padL, ekvval: 1 };
  });

  /* ---- Uppgift 27: möjliga riktningskoefficienter ----
   * Uppgiften har ingen figur. Pennan skissar punkten P, områdena där Q
   * och R kan ligga och till sist några möjliga linjer. Skissen är inte
   * skalenlig: bara lägena i förhållande till P spelar roll. */
  reg(27, function (cfg, F) {
    var T = mathTools(F), padL = T.padL, y, xx;
    var tanke = mkTanke(T);
    var A = axlar(T, F, { ox: 108, oy: 405, u: 27, xmin: 0, xmax: 12, ymin: 0, ymax: 8 });
    var px = 5, py = 5;

    A.rita();
    A.dot(px, py);
    A.tag(px, py, 'P(6, 11)', 10, -8);
    T.stepEnd();
    tanke(A.oy + 1.0 * F, [
      [['Q ligger till vänster om P, lika']],
      [['högt eller högre. R ligger till']],
      [['höger, lika högt eller lägre.']]
    ], 0);
    streckad(T, [A.X(px), A.Y(8)], [A.X(px), A.Y(0)], 19);
    streckad(T, [A.X(0), A.Y(py)], [A.X(11), A.Y(py)], 27);
    T.str('Q', A.X(0.7), A.Y(5.35), BLUE, 0.8);
    T.str('R', A.X(9.6), A.Y(3.75), BLUE, 0.8);
    T.stepEnd();

    y = A.oy + 4.6 * F;
    rubrik(T, F, 'Riktningskoefficienten från Q till P', y, 2.35);
    xx = T.str('k=', padL, y);
    brakLyft(T, F, '11-y_Q', '6-x_Q', xx, y);
    T.stepEnd();

    tanke(y, [
      [['x_Q är mindre än 6.']]
    ], 1.05);
    y += 4.2 * F;
    rubrik(T, F, 'Nämnaren är positiv', y);
    T.str('6-x_Q>0', padL, y);
    T.stepEnd();
    tanke(y, [
      [['y_Q är 11 eller större.']]
    ]);
    y += 3.4 * F;
    rubrik(T, F, 'Täljaren är noll eller negativ', y);
    T.str('11-y_Q≤0', padL, y);
    T.stepEnd();
    y += 3.4 * F;
    rubrik(T, F, 'Kvoten är noll eller negativ', y);
    T.str('k≤0', padL, y);
    T.stepEnd();

    tanke(y, [
      [['Men går alla de värdena? Noll']],
      [['först: då är linjen vågrät.']]
    ]);
    y += 3.6 * F;
    A.linjal([A.X(0.2), A.Y(py)], [A.X(11), A.Y(py)], BLUE);
    rubrik(T, F, 'Alla tre punkterna på höjden 11', y);
    T.str('k=0 är möjligt', padL, y);
    T.stepEnd();

    tanke(y, [
      [['En linje som sjunker åt höger']],
      [['ligger över 11 till vänster om P']],
      [['och under 11 till höger om P.']]
    ]);
    y += 3.6 * F;
    A.linjal([A.X(0.5), A.Y(7.25)], [A.X(11), A.Y(2)], BLUE);
    A.linjal([A.X(3.5), A.Y(8)], [A.X(7.5), A.Y(0)], BLUE);
    rubrik(T, F, 'Varje sjunkande linje genom P ger plats för Q och R', y);
    T.str('Alla negativa k är möjliga', padL, y);
    T.stepEnd();

    y += 2.6 * F;
    svar(T, 'Svar: Alla negativa tal och noll, k≤0', y);
    return { acts: T.acts, contentW: 640, lastBase: y + 1.4 * F, padL: padL };
  });

})();
