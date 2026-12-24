#!/usr/bin/env node
/* verify-handskrift.js — maskinell granskning av pennlösningarna
 * (::: handskrift-scenerna i handskrift.js).
 *
 * Kör:  node .claude/verify-handskrift.js [scennamn ...]
 * Utan argument granskas ALLA scener som är inlänkade från data/teori/*.md.
 *
 * Skriptet laddar handskrift.js med en minimal window/document-stubb och
 * bygger varje scens aktlista via HANDSKRIFT.scen(typ) — ingen webbläsare
 * behövs, eftersom layoutfunktionerna bara räknar koordinater.
 *
 * Kontrollerna motsvarar reglerna i handskrift.js filhuvud:
 *
 *   1. ARKBREDD — allt bläck ska ligga innanför papperets kant
 *      (0 … PAPER_W) med lite marginal. Ett streck som sticker ut till
 *      höger klipps bort på skärmen.
 *   2. MOBILZONEN — arkets övre högra hörn är reserverat för
 *      inställningsrutan och helskärmsknappen. Rutan är HTML och behåller
 *      sin pixelstorlek när arket krymper, så på mobil täcker den
 *      x > PAPER_W−310, y < 150. Där får inget bläck ligga.
 *   2b. PILZONEN — stega-pilarna ligger som smala band i arkets vänster-
 *      och högerkant (26 px-knapp + 2 px kant) och FÖLJER SKROLLEN i
 *      höjdled, så hela kantremsan är förbjuden yta oavsett y. Vänster
 *      band klaras av padL=30 (underlinjer når x≈27); höger band kräver
 *      att inget bläck når förbi PAPER_W−NAVZON (x > 700 döljs bakom
 *      framåtknappen — "27 700" blev "27 70", påpekat 2026-08-14).
 *   3. BUBBLOR SKYMMER INGET — en tankebubbla (moln + bulor) får aldrig
 *      ligga över bläck som redan är skrivet när den visas. Skriptet
 *      går igenom akterna i ordning, håller reda på vad som ritats och
 *      jämför varje bubblas rektangel (plus bulornas 25 px) mot det.
 *   4. BUBBLOR INNANFÖR ARKET — och aldrig i mobilzonen (samma hörn).
 *   5. PAPPERSHÖJDEN — lastBase ska rymma allt ritat bläck.
 *   6. FLERTECKENSINDEX — "v_tot" blir v med index t följt av "ot".
 *      Källkodsgranskning; skriv "v_t_o_t".
 *   7. TECKEN UTAN GLYF — en bokstav som saknas i GLYPHS ritas inte alls
 *      men tar plats ("FÖRSTÄRKS" blev "FÖRST RKS").
 *   8. RADERNA BÖRJAR VID padL — en ny rad som börjar en bit in utan
 *      bläck till vänster om sig är ett indrag (se indragnaRader).
 *
 * Bubblornas höjd räknas som i buildBubble(): rader·24 + 18.
 *
 * OBS: kontrollen ERSÄTTER INTE skärmdumpsgranskningen. Etiketter som
 * ligger ovanpå linjer och figurdelar syns bara i en renderad bild.
 */
'use strict';

const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '..');
const BUMP = 25;          /* molnbulornas utstick utanför rektangeln */
const LINE_H = 24, PAD_H = 18;
const ZON_X = 310, ZON_Y = 150;   /* inställningsrutans mobilzon */
const NAVZON = 34;        /* stega-pilarnas band vid höger arkkant.
                             Knappen är 26 px + 2 px kant i CSS-pixlar;
                             i en smal spalt (ark renderat ~600 px brett)
                             motsvarar det ~34 viewBox-enheter. Samma
                             gräns som motorns radbrytningsvillkor
                             (PAPER_W−34) i handskrift.js. */
const NAVZON_V = 24;      /* vänster gräns: padL=30 minus underlinjens
                             och jittrets utstick (~27) med marginal */
const MARGINAL = 2;       /* tillåten överskjutning i px (pennbredd) */

/* Scener som fanns FÖRE den här kontrollen skrevs (2026-08-09) och som
 * granskades för hand i skärmdump enligt reglerna som gällde då. De
 * bryter mot någon av kontrollerna nedan — nästan alltid med bara några
 * pixlar in i mobilzonen — och rapporteras som VARNINGAR i stället för
 * fel, så att skriptet kan användas som grind för nytt material utan att
 * kräva en omgranskning av allt gammalt på en gång. Ta bort en scen ur
 * listan när den städats; lägg ALDRIG till en ny scen här.
 * OBS: pennskriften jittras med Math.random(), så en scen som ligger
 * precis på gränsen kan slå om mellan körningar. Får du "städad" på en
 * scen: kör om ett par gånger innan du tar bort den ur listan. */
const TIDIGARE_GRANSKADE = new Set([
  'brada', 'dampning', 'decimaler', 'faktorisera', 'fjader',
  'fjaderenergi', 'grundpotens', 'harmonisk', 'karusell', 'kasthojd',
  'lpskiva', 'mgn', 'olikanamnare', 'olikhet', 'periodfjader',
  'potensforenkla', 'prefix', 'prioritering', 'samnamnare', 'sekundpendel',
  'skiftnyckel', 'trebrak',
]);

/* ---------- ladda handskrift.js med en minimal DOM-stubb ---------- */
function loadHandskrift() {
  const noop = () => {};
  const win = {
    addEventListener: noop,
    requestAnimationFrame: noop,
    matchMedia: () => ({ matches: false, addEventListener: noop }),
  };
  const doc = {
    addEventListener: noop,
    getElementById: () => null,
    createElement: () => ({ setAttribute: noop, appendChild: noop, style: {} }),
    createElementNS: () => ({ setAttribute: noop, appendChild: noop, style: {} }),
    head: { appendChild: noop },
  };
  /* EN=1: granska den ENGELSKA layouten — samma scener med strängarna ur
   * data/en/handskrift/*.js (som i webbläsaren via i18n.js), eftersom en
   * engelsk rad kan vara längre än den svenska. */
  if (process.env.EN) {
    const dict = {};
    const norm = (s) => String(s).replace(/\s+/g, ' ').trim();
    win.I18N = {
      en: true, lang: 'en',
      add: (o) => { for (const k in o) dict[norm(k)] = o[k]; },
      t: (s) => (dict[norm(s)] != null ? dict[norm(s)] : s),
      tal: (s) => String(s).replace(/(\d),(\d)/g, '$1.$2'),
      overlay() {}, addHtml() {},
    };
    const enDir = path.join(ROOT, 'data', 'en', 'handskrift');
    if (fs.existsSync(enDir)) {
      for (const f of fs.readdirSync(enDir).filter(n => n.endsWith('.js'))) {
        // eslint-disable-next-line no-new-func
        new Function('I18N', fs.readFileSync(path.join(enDir, f), 'utf8'))(win.I18N);
      }
    }
  }
  /* RADERNA BÖRJAR VID padL: varje verktygslåda som mathTools() lämnar ut
   * får sina skrivfunktioner inkopplade i radstartRegister (se
   * radstartKroka nedan) — så syns VAR scenkoden lade varje sträng. */
  const src = fs.readFileSync(path.join(ROOT, 'handskrift.js'), 'utf8')
    .replace('function mathTools(F) {',
             'function mathTools(F) { return window.__kroka(mathTools0(F)); }\n' +
             '  function mathTools0(F) {');
  win.__kroka = radstartKroka;
  // eslint-disable-next-line no-new-func
  new Function('window', 'document', 'requestAnimationFrame', src)(
    win, doc, noop);
  if (!win.HANDSKRIFT) throw new Error('handskrift.js exporterade inget');
  /* Scenfiler i egna filer (pennlösningarna till de nationella proven)
   * registrerar sig med HANDSKRIFT.registrera() — ladda dem också, annars
   * granskas de aldrig. */
  for (const f of pennaFiler()) {
    // eslint-disable-next-line no-new-func
    new Function('window', 'document', 'requestAnimationFrame',
                 fs.readFileSync(f, 'utf8'))(win, doc, noop);
  }
  return win.HANDSKRIFT;
}

/* RADERNA BÖRJAR VID padL (REGEL ALLA RADER BÖRJAR VID VÄNSTERKANTEN i
 * handskrift.js, användarkrav 2026-10-19). Scenkodens anrop av T.str,
 * T.fracH, T.fracOp och T.fracSeg registreras med x, baslinje, skala och
 * vilka akter anropet ritade. Anrop INIFRÅN verktygslådan (bråkets täljare,
 * nämnare …) går till de lokala funktionerna och syns inte här. */
const XARG = { str: [1, 2, 4], fracH: [2, 3], fracOp: [3, 4], fracSeg: [2, 3] };
let radstartRegister = null;
function radstartKroka(T) {
  for (const fn of Object.keys(XARG)) {
    const f = T[fn];
    if (typeof f !== 'function') continue;
    const [ix, iy, isc] = XARG[fn];
    T[fn] = function () {
      const i0 = T.acts.length;
      const r = f.apply(this, arguments);
      if (radstartRegister) {
        radstartRegister.push({ fn, t: fn === 'str' ? String(arguments[0]) : '',
          x: arguments[ix], y: arguments[iy],
          sc: isc != null && arguments[isc] != null ? arguments[isc] : 1,
          acts: T.acts, i0, i1: T.acts.length, padL: T.padL });
      }
      return r;
    };
  }
  return T;
}
/* en ny rad som börjar en bit in från padL utan att något bläck står till
 * vänster om den på samma höjd. Etiketter som "a)" eller "x:" före raden,
 * en figur bredvid och en kolumn till höger har bläck till vänster och
 * släpps igenom; likaså små etiketter (skala < 0,85) och rader längre in än
 * padL + 160 (kolumner, figurtext). En integral med undre gräns skrivs på
 * padL + 12: gränsen hänger ut till vänster om tecknet. */
/* indrag med en verklig funktion, per scen: de exakta strängarna som får
 * börja en bit in. Lägg bara till något här när indraget BEHÖVS. */
const RADINDRAG_UNDANTAG = {
  /* uppställd addition: plustecknet står i en egen kolumn vid padL och
   * båda ekvationerna och summan står under varandra till höger om det */
  additionsmetoden: ['-2x', '2x'],
  'ma1a-decimaladd': ['3,40', '6,20'],
  multbadasystem: ['10x', '17y'],
  'ma2a-add1': ['3x', '4x'],
  'ma2a-add2': ['2x', '11x'],
  'ma2a-addsamma': ['5x', '2x'],
  'ma2a-add3': ['15x', '7x'],
  multiplicerasystem: ['10x', '12x'],
  summadifferens: ['x', '2x'],
  /* blåringen kring 4·4 sticker ut till vänster om texten; vid padL
   * hamnade den i vänsterpilens band (kommentaren i layoutPotensskriv) */
  potensskriv: ['4·4=16', '4·4'],
  /* polynomdivision i trappa: minustecknet framför en produkt som dras
   * bort står i sin kolumn under dividenden (se CLAUDE.md, "Polynomdivision") */
  polynomdivision: ['-'],
  allarotter: ['-'],
  sneddivision: ['-'],
  'ma4-vt2018-u17': ['-'],
  'ma4-vt2022-u14': ['-'],
};
function indragnaRader(reg, FSIZE) {
  const ut = [];
  const box = (acts, i0, i1) => {
    const b = nyBox();
    for (let i = i0; i < i1; i++) {
      const a = acts[i];
      if (a.kind === 'stroke' && a.pts && !a.vagg) bboxAvPunkter(a.pts, b);
    }
    return b;
  };
  for (const r of reg) {
    if (typeof r.x !== 'number' || r.sc < 0.85) continue;
    const d = r.x - r.padL;
    if (d <= 12 || d > 160) continue;
    if (/^∫_/.test(r.t)) continue;
    const egen = box(r.acts, r.i0, r.i1);
    if (!isFinite(egen.x0)) continue;
    /* en täljare eller nämnare som skrivs för sig ("Δs" över "Δt" efter
     * "v=") står en halv radhöjd ovanför eller nedanför det som står till
     * vänster om den (en stor täljare ännu mer) — räkna det som samma rad */
    const tat = { x0: egen.x0, x1: egen.x1, y0: egen.y0, y1: egen.y1 };
    egen.y0 -= 0.7 * FSIZE; egen.y1 += 0.7 * FSIZE;
    const h = egen.y1 - egen.y0;
    let vanster = false;
    for (let i = 0; i < r.acts.length && !vanster; i++) {
      if (i >= r.i0 && i < r.i1) continue;
      const b = box(r.acts, i, i + 1);
      if (!isFinite(b.x0) || b.x0 > egen.x0 - 2) continue;   /* börjar till vänster */
      /* ett bråkstreck som börjar till vänster och löper under (eller
       * över) strängen: strängen är täljare/nämnare i ett stort bråk */
      if (b.y1 - b.y0 < 0.3 * FSIZE && b.x1 > (tat.x0 + tat.x1) / 2 &&
          Math.min(Math.abs(b.y0 - tat.y1), Math.abs(tat.y0 - b.y1)) < 1.6 * FSIZE) {
        vanster = true;
        break;
      }
      /* samma höjd: strecket ligger mitt för raden (ett likhetstecken är
       * bara ett par px högt) eller överlappar den till stor del */
      const mitt = (b.y0 + b.y1) / 2;
      const ov = Math.min(b.y1, egen.y1) - Math.max(b.y0, egen.y0);
      if ((mitt > egen.y0 && mitt < egen.y1) ||
          ov > 0.4 * Math.min(h, b.y1 - b.y0)) vanster = true;
    }
    if (!vanster) {
      ut.push('raden börjar på padL + ' + d.toFixed(0) + ' i stället för padL: ' +
              (r.t || r.fn + '(…)').slice(0, 40) + ' (y=' + Number(r.y).toFixed(0) + ')');
    }
  }
  return ut;
}

/* data/np/<prov>-penna.js — en fil per nationellt prov — och
 * data/ovningar-penna/<avsnitt>.js — övningarnas pennlösningar, en fil per
 * teoriavsnitt (scennamn ov-<avsnitt>-u<nr>, se Ovning i katalog.html) */
function pennaFiler() {
  const ut = [];
  const dir = path.join(ROOT, 'data', 'np');
  if (fs.existsSync(dir)) {
    ut.push(...fs.readdirSync(dir).filter(n => n.endsWith('-penna.js')).sort()
      .map(n => path.join(dir, n)));
  }
  /* Matematik nivå 1a: parametriserade scener med programvarianter */
  const ma1a = path.join(ROOT, 'data', 'ma1a-penna.js');
  if (fs.existsSync(ma1a)) ut.push(ma1a);
  /* Matematik nivå 2a: samma upplägg */
  const ma2a = path.join(ROOT, 'data', 'ma2a-penna.js');
  if (fs.existsSync(ma2a)) ut.push(ma2a);
  const ovDir = path.join(ROOT, 'data', 'ovningar-penna');
  if (fs.existsSync(ovDir)) {
    ut.push(...fs.readdirSync(ovDir).filter(n => n.endsWith('.js')).sort()
      .map(n => path.join(ovDir, n)));
  }
  return ut;
}

/* ---------- vilka scener används i teorin? ---------- */
const SCENVARIANTER = new Map();   /* typ → Set av variant-id (ma1a) */
function scenerITeorin() {
  const dir = path.join(ROOT, 'data', 'teori');
  const ut = new Map();
  for (const f of fs.readdirSync(dir).filter(n => n.endsWith('.md'))) {
    const txt = fs.readFileSync(path.join(dir, f), 'utf8');
    const re = /^:::\s*handskrift\s*$([\s\S]*?)^:::\s*$/gm;
    let m;
    while ((m = re.exec(txt))) {
      const typ = (m[1].match(/^\s*typ:\s*(\S+)\s*$/m) || [])[1];
      if (typ) ut.set(typ, (ut.get(typ) || []).concat(f));
      /* programvarianter (Matematik nivå 1a): samma scen granskas en gång
       * per variant, eftersom talen och orden skiljer sig */
      const vari = (m[1].match(/^\s*variant:\s*(\S+)\s*$/m) || [])[1];
      if (typ && vari) {
        if (!SCENVARIANTER.has(typ)) SCENVARIANTER.set(typ, new Set());
        SCENVARIANTER.get(typ).add(vari);
      }
    }
  }
  return ut;
}

/* ---------- geometri ---------- */
function bboxAvPunkter(pts, box) {
  for (const p of pts) {
    if (!isFinite(p[0]) || !isFinite(p[1])) { box.trasig = true; continue; }
    if (p[0] < box.x0) box.x0 = p[0];
    if (p[0] > box.x1) box.x1 = p[0];
    if (p[1] < box.y0) box.y0 = p[1];
    if (p[1] > box.y1) box.y1 = p[1];
  }
}
function nyBox() {
  return { x0: Infinity, y0: Infinity, x1: -Infinity, y1: -Infinity };
}
function overlappar(a, b) {
  return a.x0 < b.x1 && b.x0 < a.x1 && a.y0 < b.y1 && b.y0 < a.y1;
}
/* första punkten på en polylinje som hamnar i mobilzonen (samplat var
 * ~3:e px längs varje segment), eller null */
function zonPunkt(pts, zonX, zonY) {
  for (let i = 0; i + 1 < pts.length; i++) {
    const a = pts[i], b = pts[i + 1];
    const n = Math.max(1, Math.ceil(Math.hypot(b[0] - a[0], b[1] - a[1]) / 3));
    for (let k = 0; k <= n; k++) {
      const x = a[0] + (b[0] - a[0]) * k / n;
      const y = a[1] + (b[1] - a[1]) * k / n;
      if (x > zonX + MARGINAL && y < zonY - MARGINAL) return [x, y];
    }
  }
  if (pts.length === 1 && pts[0][0] > zonX + MARGINAL &&
      pts[0][1] < zonY - MARGINAL) return pts[0];
  return null;
}

/* minsta avstånd mellan två polylinjer (segment mot segment) */
const INTEGRAL_LUFT = 1.5;   /* px; under detta nuddar bläcket ∫-tecknet */
function segAvstand(p, q, r, s) {
  const d = (a, b, c) => {
    const vx = c[0] - b[0], vy = c[1] - b[1], L2 = vx * vx + vy * vy;
    let t = L2 ? ((a[0] - b[0]) * vx + (a[1] - b[1]) * vy) / L2 : 0;
    t = Math.max(0, Math.min(1, t));
    return Math.hypot(a[0] - b[0] - t * vx, a[1] - b[1] - t * vy);
  };
  const kors = (a, b, c, e) => {
    const o = (u, v, w) => (v[0] - u[0]) * (w[1] - u[1]) - (v[1] - u[1]) * (w[0] - u[0]);
    return o(a, b, c) * o(a, b, e) < 0 && o(c, e, a) * o(c, e, b) < 0;
  };
  if (kors(p, q, r, s)) return 0;
  return Math.min(d(p, r, s), d(q, r, s), d(r, p, q), d(s, p, q));
}
function linjeAvstand(A, B) {
  let m = Infinity;
  if (A.length === 1) A = [A[0], A[0]];
  for (let i = 0; i + 1 < A.length; i++)
    for (let j = 0; j + 1 < B.length; j++)
      m = Math.min(m, segAvstand(A[i], A[i + 1], B[j], B[j + 1]));
  return m;
}

function granska(HK, typ, cfg) {
  const fel = [];
  const varn = [];
  let L;
  radstartRegister = [];
  try {
    L = HK.scen(typ, undefined, cfg);
  } catch (e) {
    radstartRegister = null;
    return { fel: ['scenen kraschade: ' + e.message], varn: [] };
  }
  const radstarter = radstartRegister;
  radstartRegister = null;
  if (!L) return { fel: ['scenen finns inte i registret'], varn: [] };
  const undantag = RADINDRAG_UNDANTAG[typ] || [];
  fel.push(...indragnaRader(radstarter, HK.FSIZE)
    .filter(f => !undantag.some(t => f.includes(': ' + t + ' (y='))));

  const W = HK.PAPER_W;
  const zonX = W - ZON_X;
  /* ekvval-scener har en HÖGRE inställningsruta (tankar + "Ekvationer")
   * — zonen sträcker sig då ned till y=210 (se OBS i handskrift.js) */
  const zonY = L.ekvval ? 210 : ZON_Y;
  const total = nyBox();
  /* bläck som ritats FÖRE varje tidpunkt — byggs upp medan vi går */
  const hittills = nyBox();

  /* VÄGGEN PÅ BLÄCK (REGEL: VÄGGEN HAMNAR ALDRIG PÅ BLÄCK i handskrift.js):
   * väggstrecket (vagg: 1) får inte korsa något annat streck som redan
   * står på arket. vaggOp() flyttar väggen själv; den här kontrollen
   * fångar väggar som byggs förbi den. Felet hände 2026-10-17: "/20"
   * skrevs rakt över "60" i ma3b-2.2 exempel 3. */
  {
    const fore = [];
    for (let i = 0; i < L.acts.length; i++) {
      const a = L.acts[i];
      if (a.kind !== 'stroke' || !a.pts || !a.pts.length) continue;
      if (a.vagg) {
        /* strecket + operationen som skrivs i blått direkt efter det */
        const wb = nyBox(); bboxAvPunkter(a.pts, wb);
        for (let j = i + 1; j < L.acts.length; j++) {
          const b = L.acts[j];
          if (b.kind === 'pause') continue;
          if (b.kind !== 'stroke' || b.vagg || b.color !== a.color) break;
          bboxAvPunkter(b.pts, wb);
        }
        wb.x0 -= 2; wb.x1 += 2;
        for (const b of fore) {
          if (overlappar(wb, b)) {
            fel.push('väggen korsar redan skrivet bläck vid x=' +
                     ((wb.x0 + wb.x1) / 2).toFixed(0) + ', y=' + wb.y1.toFixed(0));
            break;
          }
        }
        continue;
      }
      const bb = nyBox(); bboxAvPunkter(a.pts, bb);
      fore.push(bb);
    }
  }

  /* UNDERSTRYKNINGEN UNDER BRÅKET (REGEL i handskrift.js, användarkrav
   * 2026-11-26): inget bläck får korsa svarets understrykning. En
   * understrykning på baslinjen gick rakt igenom nämnaren i ett bråk
   * ("3" i −1/3 · e, fy1-9.6 exempel 4b). underlinePts() märker
   * punkterna med understrykning: true. Ringar får korsa. */
  {
    const korsar = (pts, r) => {
      for (let i = 0; i + 1 < pts.length; i++) {
        const [x0, y0] = pts[i], [x1, y1] = pts[i + 1];
        let t0 = 0, t1 = 1;
        const dx = x1 - x0, dy = y1 - y0;
        const p = [-dx, dx, -dy, dy];
        const q = [x0 - r.x0, r.x1 - x0, y0 - r.y0, r.y1 - y0];
        let ok = true;
        for (let k = 0; k < 4 && ok; k++) {
          if (p[k] === 0) { if (q[k] < 0) ok = false; continue; }
          const t = q[k] / p[k];
          if (p[k] < 0) { if (t > t1) ok = false; else if (t > t0) t0 = t; }
          else { if (t < t0) ok = false; else if (t < t1) t1 = t; }
        }
        if (ok) return [x0 + dx * t0, y0 + dy * t0];
      }
      return null;
    };
    const uls = L.acts.filter(a => a.kind === 'stroke' && a.pts &&
                                   a.pts.understrykning);
    for (const u of uls) {
      const r = nyBox(); bboxAvPunkter(u.pts, r);
      /* bara bläck som når understrykningens mittlinje räknas: en
       * bokstavsfot på baslinjen kan nudda överkanten med 1 px */
      r.x0 += 2; r.x1 -= 2;
      const uTop = r.y0, uBot = r.y1;
      const ym = (r.y0 + r.y1) / 2; r.y0 = ym - 0.5; r.y1 = ym + 0.5;
      for (const a of L.acts) {
        if (a === u || a.kind !== 'stroke' || a.ring || !a.pts ||
            a.pts.understrykning || a.pts.length < 2) continue;
        const ab = nyBox(); bboxAvPunkter(a.pts, ab);
        if (ab.x1 < r.x0 || ab.x0 > r.x1 || ab.y1 < r.y0 || ab.y0 > r.y1) continue;
        /* strecket ska gå IGENOM understrykningen, inte bara nudda den, och
         * en systemklammer som spänner över flera rader räknas inte */
        if (ab.y0 > uTop - 1 || ab.y1 < uBot + 1) continue;
        if (ab.y1 - ab.y0 > 70) continue;
        const pt = korsar(a.pts, r);
        if (pt) {
          fel.push('bläck korsar svarets understrykning vid x=' +
                   pt[0].toFixed(0) + ', y=' + pt[1].toFixed(0) +
                   ' (strecket ' + ab.x0.toFixed(0) + '–' + ab.x1.toFixed(0) + ' × ' + ab.y0.toFixed(0) + '–' + ab.y1.toFixed(0) + ', understrykningen y ' + r.y0.toFixed(0) + '–' + r.y1.toFixed(0) + ')' +
                   ': lägg understrykningen under bråket (y + 0.95 * F)');
          break;
        }
      }
    }
  }

  /* INTEGRALGRÄNSERNA BREDVID TECKNET (REGEL i handskrift.js,
   * användarkrav 2026-11-17): inget annat bläck får nudda ∫-tecknet.
   * Gränserna hamnade förut på krokarna ("1" och "4" i ma4-3.2 exempel 1)
   * och tecknet blev svårläst. ∫-strecken märks med integral: 1 av
   * placeGlyph. Ringar (blå inringningar) får korsa tecknet. */
  {
    const ints = L.acts.filter(a => a.kind === 'stroke' && a.integral &&
                                    a.pts && a.pts.length > 1);
    for (const s of ints) {
      const bb = nyBox(); bboxAvPunkter(s.pts, bb);
      let min = Infinity;
      for (const a of L.acts) {
        if (a.kind !== 'stroke' || a.integral || a.ring || !a.pts) continue;
        const ab = nyBox(); bboxAvPunkter(a.pts, ab);
        if (ab.x1 < bb.x0 - 4 || ab.x0 > bb.x1 + 4 ||
            ab.y1 < bb.y0 - 4 || ab.y0 > bb.y1 + 4) continue;
        min = Math.min(min, linjeAvstand(a.pts, s.pts));
      }
      if (min < INTEGRAL_LUFT) {
        fel.push('bläck nuddar integraltecknet vid x=' +
                 ((bb.x0 + bb.x1) / 2).toFixed(0) + ', y=' + bb.y1.toFixed(0) +
                 ' (avstånd ' + min.toFixed(1) + ' px): gränserna ska stå ' +
                 'till höger om krokarna');
      }
    }
  }

  for (const a of L.acts) {
    if (a.kind === 'stroke') {
      bboxAvPunkter(a.pts, total);
      bboxAvPunkter(a.pts, hittills);
      /* mobilzonen: sampla LÄNGS strecket. En bbox räcker inte — en lång
       * sned linje kan ha ett hörn i zonens x-intervall och ett annat i
       * dess y-intervall utan att någon punkt på linjen ligger i zonen. */
      const p = zonPunkt(a.pts, zonX, zonY);
      if (p) {
        fel.push('bläck i inställningsrutans mobilzon (x>' + zonX +
                 ', y<' + zonY + '): [' +
                 p[0].toFixed(0) + ',' + p[1].toFixed(0) + ']');
      }
      /* pilzonen (2b): kantbanden är förbjudna oavsett y — pilarna
       * följer skrollen och kan hamna på vilken rad som helst */
      for (const pt of a.pts) {
        if (pt[0] > W - NAVZON + MARGINAL) {
          fel.push('bläck i högerpilens zon (x>' + (W - NAVZON) + '): [' +
                   pt[0].toFixed(0) + ',' + pt[1].toFixed(0) + ']');
          break;
        }
        if (pt[0] < NAVZON_V - MARGINAL) {
          fel.push('bläck i vänsterpilens zon (x<' + NAVZON_V + '): [' +
                   pt[0].toFixed(0) + ',' + pt[1].toFixed(0) + ']');
          break;
        }
      }
    } else if (a.kind === 'show' && a.obj && a.obj.pop) {
      /* regelnot i pennglyfer: tillfälligt bläck — ska ligga innanför
       * arket och utanför mobil- och pilzonerna, men räknas inte som
       * kvarstående bläck (den tonar bort) */
      for (const st of a.obj.strokes) {
        const p = zonPunkt(st.pts, zonX, zonY);
        if (p) {
          fel.push('regelnot i inställningsrutans mobilzon: [' +
                   p[0].toFixed(0) + ',' + p[1].toFixed(0) + ']');
          break;
        }
        const ut = st.pts.find(pt => pt[0] > W - NAVZON + MARGINAL || pt[0] < NAVZON_V - MARGINAL);
        if (ut) { fel.push('regelnot i pilzonen: x=' + ut[0].toFixed(0)); break; }
      }
    } else if (a.kind === 'show' && a.obj && a.obj.bubble) {
      const o = a.obj;
      const h = o.lines.length * LINE_H + PAD_H;
      const b = { x0: o.x - BUMP, y0: o.y - BUMP,
                  x1: o.x + o.w + BUMP, y1: o.y + h + BUMP };
      if (b.x0 < -BUMP || b.x1 > W) {
        varn.push('bubbla utanför arket i sidled: x ' +
                  b.x0.toFixed(0) + '–' + b.x1.toFixed(0));
      }
      if (b.x1 > zonX && b.y0 < zonY) {
        fel.push('bubbla i inställningsrutans mobilzon: x ' +
                 b.x0.toFixed(0) + '–' + b.x1.toFixed(0) + ', y ' +
                 b.y0.toFixed(0) + '–' + b.y1.toFixed(0));
      }
      if (isFinite(hittills.x0) && overlappar(b, hittills)) {
        /* grov bbox-träff — kolla streck för streck om något FAKTISKT
         * ligger i bubblans ruta */
        const traff = [];
        for (const p of L.acts) {
          if (p === a) break;
          if (p.kind !== 'stroke') continue;
          const s = nyBox();
          bboxAvPunkter(p.pts, s);
          if (overlappar(b, s)) traff.push(s);
        }
        if (traff.length) {
          const s = traff[0];
          fel.push('bubbla (' + o.lines.map(l => l.map(g => g[0]).join(''))
                     .join(' ').slice(0, 42) + '…) ligger över ' +
                   traff.length + ' redan ritade streck, t.ex. ' +
                   `[${s.x0.toFixed(0)},${s.y0.toFixed(0)}]–` +
                   `[${s.x1.toFixed(0)},${s.y1.toFixed(0)}]`);
        }
      }
    }
  }

  if (total.trasig) fel.push('scenen innehåller NaN-koordinater');
  if (total.x1 > W - MARGINAL) {
    fel.push('bläck utanför papperets högerkant: x=' + total.x1.toFixed(0) +
             ' (arket är ' + W + ' brett)');
  }
  if (total.x0 < MARGINAL) {
    fel.push('bläck utanför papperets vänsterkant: x=' + total.x0.toFixed(0));
  }
  if (total.y0 < MARGINAL) {
    fel.push('bläck utanför papperets överkant: y=' + total.y0.toFixed(0));
  }
  if (total.y1 > L.lastBase + 10) {
    varn.push('bläck (y=' + total.y1.toFixed(0) + ') når under lastBase=' +
              L.lastBase.toFixed(0) + ' — höj lastBase');
  }
  return {
    fel, varn, ekvval: !!L.ekvval,
    info: 'bläck x ' + total.x0.toFixed(0) + '–' + total.x1.toFixed(0) +
          ', y ' + total.y0.toFixed(0) + '–' + total.y1.toFixed(0) +
          ', ark ' + W + '×' + Math.round(L.lastBase + 40) +
          ', ' + L.acts.length + ' akter',
  };
}

/* ---------- huvudprogram ---------- */
const HK = loadHandskrift();
const anvanda = scenerITeorin();
/* NP-scenerna hittas i registret: de heter <provId>-u<nr> och kommer ur
 * en penna-fil, inte ur ett teoriavsnitt. */
const npScener = HK.typer().filter(t => /^[a-z0-9]+-[a-z]{2}\d{4}-u\d+$/.test(t))
  .sort((a, b) => {
    const na = +a.split('-u')[1], nb = +b.split('-u')[1];
    return a.replace(/-u\d+$/, '').localeCompare(b.replace(/-u\d+$/, '')) || na - nb;
  });
/* Övningarnas scener heter ov-<avsnitt>-u<nr> */
const ovScener = HK.typer().filter(t => /^ov-.+-u\d+$/.test(t))
  .sort((a, b) => {
    const na = +a.split('-u').pop(), nb = +b.split('-u').pop();
    return a.replace(/-u\d+$/, '').localeCompare(b.replace(/-u\d+$/, '')) || na - nb;
  });
const valda = process.argv.slice(2).length
  ? process.argv.slice(2)
  : [...anvanda.keys()].sort().concat(npScener, ovScener);

let felTot = 0, varnTot = 0, gamlaTot = 0;
for (const typ of valda) {
  const var_ = anvanda.get(typ);
  const varifran = var_ ? ' (' + [...new Set(var_)].join(', ') + ')' : '';
  const gammal = TIDIGARE_GRANSKADE.has(typ);
  /* scener med två ekvationsredovisningslägen (ekvval) granskas i BÅDA:
   * "Båda led" (standard) och "Väggen" (cfg.vagg) — strecken skiljer sig */
  const varianter = [];
  const progVar = SCENVARIANTER.has(typ) ? [...SCENVARIANTER.get(typ)] : [null];
  for (const pv of progVar) {
    const bas = pv ? { variant: pv } : undefined;
    const namn0 = pv ? typ + ' {' + pv + '}' : typ;
    const r0 = granska(HK, typ, bas);
    varianter.push([namn0, r0]);
    if (r0.ekvval) varianter.push([namn0 + ' [väggen]', granska(HK, typ, Object.assign({ vagg: true }, bas))]);
  }
  for (const [namn, r] of varianter) {
    if (r.fel.length && gammal) {
      gamlaTot++;
      console.log('gml  ' + namn + varifran + '  ' + r.fel.length +
                  ' avvikelse(r), granskad för hand tidigare');
    } else if (r.fel.length) {
      felTot += r.fel.length;
      console.log('\n\x1b[31mFEL\x1b[0m  ' + namn + varifran);
      r.fel.forEach(f => console.log('      - ' + f));
    } else {
      console.log('ok   ' + namn + varifran + '  ' + (r.info || ''));
      if (gammal && namn === typ) {
        console.log('      ! städad — ta bort ur TIDIGARE_GRANSKADE');
      }
    }
    r.varn.forEach(v => { varnTot++; console.log('      ! ' + v); });
  }
}

/* EKVVAL — en scen som stödjer båda redovisningslägena MÅSTE ha exakt
 * samma antal klicksteg i båda (positionen bevaras via stegindex när
 * användaren växlar läge, se EKVATIONSREDOVISNING i handskrift.js).
 * Steggränserna är akterna av typen 'lineEnd'. */
{
  const olika = [];
  for (const typ of valda) {
    let a, b;
    try {
      a = HK.scen(typ);
      if (!a || !a.ekvval) continue;
      b = HK.scen(typ, undefined, { vagg: true });
    } catch (e) { continue; }
    const n = L => L.acts.filter(k => k.kind === 'lineEnd').length;
    if (n(a) !== n(b)) olika.push(typ + ': ' + n(a) + ' mot ' + n(b));
  }
  if (olika.length) {
    felTot += olika.length;
    console.log('\n\x1b[31mFEL\x1b[0m  olika antal klicksteg i de två ' +
                'ekvationsredovisningarna:');
    olika.forEach(r => console.log('      - ' + r));
  }
}

/* FLERTECKENSINDEX — placeString tar bara ETT tecken efter '_' och '^'.
 * "v_tot" skrivs alltså som v med index t, följt av vanliga bokstäver
 * "ot" — ett fel som bara syns i skärmdump. Ett index med flera tecken
 * måste skrivas med ett understreck per tecken: "v_t_o_t". Kontrollen är
 * en KÄLLKODSGRANSKNING (aktlistan minns inte längre vilken sträng den
 * kom ur), och tittar bara på strängar som skickas till pennan. */
{
  const src = [path.join(ROOT, 'handskrift.js'), ...pennaFiler()]
    .map(f => fs.readFileSync(f, 'utf8')).join('\n');
  const rader = src.split('\n');
  const pennStr = /(?:T\.str|T\.lbl|placeString|frac:\s*\[|valueBracket)/;
  const flerteckens = [];
  rader.forEach((rad, i) => {
    if (!pennStr.test(rad) && !/^\s*'/.test(rad) && !/^\s*\[/.test(rad)) return;
    if (/^\s*(\/\*|\*)/.test(rad)) return;               /* kommentar */
    for (const m of rad.matchAll(/'([^']*)'/g)) {
      const t = m[1];
      /* indextecknet måste vara en BOKSTAV för att träffa — "x^2y" är
         x upphöjt till 2 gånger y och helt i sin ordning, medan "v_tot"
         nästan alltid är ett tänkt flerteckensindex */
      const bad = t.match(/[_^][a-zA-ZåäöÅÄÖ][a-zA-ZåäöÅÄÖ]/);
      if (bad) {
        flerteckens.push((i + 1) + ': ' + t.slice(0, 56));
      }
    }
  });
  if (flerteckens.length) {
    felTot += flerteckens.length;
    console.log('\n\x1b[31mFEL\x1b[0m  index/exponent med flera tecken utan ' +
                'eget understreck (skriv v_t_o_t, inte v_tot):');
    flerteckens.slice(0, 12).forEach(r => console.log('      - rad ' + r));
    if (flerteckens.length > 12) {
      console.log('      … och ' + (flerteckens.length - 12) + ' till');
    }
  }
}

/* LOGARITMERA BÅDA LED I TVÅ RADER (användarkrav 2026-09-20): en rad
 * "x·lg 8=lg 15" (eller "k·ln e=ln 1,05") ska föregås av raden där båda
 * led logaritmerades, "lg 8^x=lg 15", inom de närmaste raderna i källan.
 * Basen 10-metoden ("10^x·lg 2=10^lg 37") räknas också som förberedelse.
 * Källkodsgranskning av strängarna som skickas till pennan. */
{
  const src = [path.join(ROOT, 'handskrift.js'), ...pennaFiler()]
    .map(f => fs.readFileSync(f, 'utf8')).join('\n');
  const rader = src.split('\n');
  const hopp = [];
  rader.forEach((rad, i) => {
    if (/^\s*(\/\*|\*|\/\/)/.test(rad)) return;               /* kommentar */
    const m = rad.match(/T\.str\('([0-9]*[a-z]·l[gn] [^']*=l[gn][ (][^']*)'/);
    if (!m) return;
    let ok = false;
    for (let k = Math.max(0, i - 14); k < i; k++) {
      if (/T\.str\('l[gn] [^']*\^[^']*=l[gn][ (]/.test(rader[k])) ok = true;   /* lg 8^x=lg 15 */
      if (/T\.str\('10\^/.test(rader[k])) ok = true;                      /* basen 10 */
    }
    if (!ok) hopp.push((i + 1) + ': ' + m[1].slice(0, 50));
  });
  if (hopp.length) {
    felTot += hopp.length;
    console.log('\n\x1b[31mFEL\x1b[0m  exponenten flyttad ned utan raden där båda led ' +
                'logaritmeras (skriv "lg 8^x=lg 15" som eget steg först):');
    hopp.slice(0, 12).forEach(r => console.log('      - rad ' + r));
  }
}

/* ROTEN UR BÅDA LED SOM EGEN RAD (användarkrav 2026-09-20): "x=±3" ska
 * föregås av raden "x=±√9" (T.rot) inom de närmaste raderna i källan.
 * SVAR MED STOR BOKSTAV (användarkrav 2026-09-20): 'Svar: ' följt av ett
 * ord (två bokstäver eller fler) ska börja med stor bokstav. */
{
  const src = [path.join(ROOT, 'handskrift.js'), ...pennaFiler()]
    .map(f => fs.readFileSync(f, 'utf8')).join('\n');
  const rader = src.split('\n');
  const rot = [], liten = [];
  rader.forEach((rad, i) => {
    if (/^\s*(\/\*|\*|\/\/)/.test(rad)) return;               /* kommentar */
    /* bara kvadratrotsfallet: en rad "…^2=tal" strax före och ingen rotrad */
    if (/T\.str\('[a-z](?:_[0-9])?=±[0-9]/.test(rad)) {
      let ok = false, kvadrat = false;
      for (let k = Math.max(0, i - 8); k < i; k++) {
        if (/T\.rot\(/.test(rader[k])) ok = true;
        if (/T\.str\('[^']*\^2=[-−0-9][^']*'/.test(rader[k])) kvadrat = true;
      }
      if (kvadrat && !ok) rot.push((i + 1) + ': ' + rad.trim().slice(0, 60));
    }
    if (/'Svar: (?!(?:sin|cos|tan|lg|ln)\b)[a-zåäö][a-zåäö]/.test(rad)) liten.push((i + 1) + ': ' + rad.trim().slice(0, 60));
  });
  if (rot.length) {
    felTot += rot.length;
    console.log('\n\x1b[31mFEL\x1b[0m  x=±3 utan raden x=±√9 före (dra roten som egen rad):');
    rot.slice(0, 12).forEach(r => console.log('      - rad ' + r));
  }
  if (liten.length) {
    felTot += liten.length;
    console.log('\n\x1b[31mFEL\x1b[0m  svarsrad med liten bokstav (skriv "Svar: Till exempel …"):');
    liten.slice(0, 12).forEach(r => console.log('      - rad ' + r));
  }
}

/* ROTTECKNET ÖVER HELA UTTRYCKET (användarkrav 2026-11-16): '√(' i en
 * sträng till pennan ger ett rottecken framför en parentes, som på en
 * räknare. Rita roten med T.rot, {rot: '…'} i valueBracket eller
 * rootSign(). T.fracH (mathTools) ritar '√(…)' i täljare och nämnare med
 * strecket över hela radikanden, så där är skrivsättet tillåtet. */
{
  const src = [path.join(ROOT, 'handskrift.js'), ...pennaFiler()]
    .map(f => fs.readFileSync(f, 'utf8')).join('\n');
  const rader = src.split('\n');
  const fel = [];
  rader.forEach((rad, i) => {
    if (/^\s*(\/\*|\*|\/\/)/.test(rad)) return;              /* kommentar */
    if (/\[\['/.test(rad)) return;                              /* tankebubbla */
    if (!/'[^'\n]*√\(/.test(rad)) return;
    if (/T\.fracH\(/.test(rad)) return;                         /* ritas med rotstreck */
    if (rad.includes("indexOf('√('")) return;                  /* motorn själv */
    fel.push((i + 1) + ': ' + rad.trim().slice(0, 70));
  });
  if (fel.length) {
    felTot += fel.length;
    console.log('\n\x1b[31mFEL\x1b[0m  rottecken framför en parentes ("√(…)"); ' +
                'rita strecket över hela uttrycket med T.rot, {rot} eller rootSign():');
    fel.slice(0, 12).forEach(r => console.log('      - rad ' + r));
  }
}

/* SVARSRAD UTAN DELUPPGIFTSBOKSTAV (användarkrav 2026-09-20): svaret till
 * en deluppgift skrivs "Svar: nollställen", aldrig "Svar a: nollställen".
 * Raden står redan under sin deluppgift. Källkodsgranskning av strängarna
 * som skickas till pennan. */
{
  const src = [path.join(ROOT, 'handskrift.js'), ...pennaFiler()]
    .map(f => fs.readFileSync(f, 'utf8')).join('\n');
  const rader = src.split('\n');
  const bokstav = [];
  rader.forEach((rad, i) => {
    if (/^\s*(\/\*|\*|\/\/)/.test(rad)) return;               /* kommentar */
    if (/'Svar [a-f][:)]/.test(rad)) bokstav.push((i + 1) + ': ' + rad.trim().slice(0, 60));
  });
  if (bokstav.length) {
    felTot += bokstav.length;
    console.log('\n\x1b[31mFEL\x1b[0m  svarsrad med deluppgiftsbokstav ' +
                '(skriv "Svar: …", inte "Svar a: …"):');
    bokstav.slice(0, 12).forEach(r => console.log('      - rad ' + r));
    if (bokstav.length > 12) console.log('      … och ' + (bokstav.length - 12) + ' till');
  }
}

/* SVARETS ANDRA RAD BÖRJAR VID VÄNSTERKANTEN (användarkrav 2026-10-17):
 * räcker inte svaret till en rad fortsätter det på nästa rad vid padL,
 * precis som "Svar:", aldrig indraget (felet hände i ma3b-2.2: "som
 * kostar 22 000 kr" stod på padL + 30). Källkodsgranskning: en T.str()
 * inom de närmaste raderna efter en 'Svar:'-sträng, före stepEnd, ska
 * skrivas på padL. */
{
  const filer = [path.join(ROOT, 'handskrift.js'), ...pennaFiler()];
  const indrag = [];
  for (const f of filer) {
    const rader = fs.readFileSync(f, 'utf8').split(/\r?\n/);
    rader.forEach((rad, i) => {
      if (/^\s*(\/\*|\*|\/\/)/.test(rad) || !/['"]Svar:/.test(rad)) return;
      let nyRad = false;
      for (let k = i + 1; k < Math.min(rader.length, i + 6); k++) {
        if (/stepEnd|return \{/.test(rader[k])) break;
        if (/\by\s*\+=/.test(rader[k])) nyRad = true;            /* raden under */
        /* ett x som är padL + något eller ett fast tal är ett indrag; ett
         * x ur en tidigare sträng (xe, xe2) fortsätter samma rad */
        if (nyRad && /T\.str\(\s*['"][^'"]*['"],\s*(padL\s*\+|X[0-9A-Z]*\s*[,+]|[0-9])/.test(rader[k])) {
          indrag.push(path.basename(f) + ':' + (k + 1) + ': ' + rader[k].trim().slice(0, 70));
        }
      }
    });
  }
  if (indrag.length) {
    felTot += indrag.length;
    console.log('\n\x1b[31mFEL\x1b[0m  svarets andra rad är indragen ' +
                '(skriv den på padL, som "Svar:"):');
    indrag.slice(0, 12).forEach(r => console.log('      - ' + r));
  }
}

/* EKVATIONSOPERATIONEN SKRIVS ALLTID UT (se REGEL i handskrift.js
 * filhuvud, 2026-09-07). Två genvägar som bara syns i uppspelningen:
 *   a) ett väggsteg på en rad — `if (vagg) T.vaggOp(…)` följt av
 *      resultatraden — ger i läget Båda led ingen operationsrad alls;
 *      eleven ser bara att termen försvann. Skriv y = ekvOp(…) i stället.
 *      MGN-undantaget (väggen på ekvationsraden när nästa rad skriver
 *      faktorn in i varje täljare) markeras med kommentaren
 *      "MGN-undantaget" på samma rad och släpps igenom.
 *   b) en T.ring() strax före en ekvationsoperation — ringar är för
 *      hopslagning och insättning, aldrig för "subtrahera 12x² från
 *      båda led" (12x² ringades in i båda led i parentesekv). */
{
  const src = [path.join(ROOT, 'handskrift.js'), ...pennaFiler()]
    .map(f => fs.readFileSync(f, 'utf8')).join('\n');
  const rader = src.split('\n');
  const genvag = [], ringOp = [];
  rader.forEach((rad, i) => {
    if (/^\s*(\/\*|\*|\/\/)/.test(rad)) return;               /* kommentar */
    if (/if \(vagg\)\s*T\.vaggOp\(/.test(rad) && !/MGN-undantaget/.test(rad)) {
      genvag.push((i + 1) + ': ' + rad.trim().slice(0, 60));
    }
    if (/\b(ekvOp|T\.vaggOp)\(/.test(rad)) {
      for (let k = Math.max(0, i - 6); k < i; k++) {
        if (/T\.ring\(/.test(rader[k])) {
          ringOp.push((k + 1) + ': ' + rader[k].trim().slice(0, 60));
          break;
        }
      }
    }
  });
  if (genvag.length) {
    felTot += genvag.length;
    console.log('\n\x1b[31mFEL\x1b[0m  väggsteg utan båda led-rad (skriv ' +
                'y = ekvOp(y, op, xw, ekvation), se REGEL ' +
                'EKVATIONSOPERATIONEN SKRIVS ALLTID UT):');
    genvag.forEach(r => console.log('      - rad ' + r));
  }
  if (ringOp.length) {
    felTot += ringOp.length;
    console.log('\n\x1b[31mFEL\x1b[0m  inringning strax före en ' +
                'ekvationsoperation (ringar är för hopslagning, inte för ' +
                'operationer på båda led):');
    ringOp.forEach(r => console.log('      - rad ' + r));
  }
}

/* DEN OBEKANTA I NÄMNAREN (se REGEL i handskrift.js filhuvud, användar-
 * krav 2026-12-18). Står den sökta storheten ensam i en nämnare
 * (sin 41° = 6,1/a, E = h·c/λ) får lösningsraden "a = …" inte komma
 * direkt: först en rad där båda led multiplicerats med storheten
 * (a·sin 41° = 6,1), sedan divisionen. Kontrollen letar efter ett bråk
 * med en ensam bokstavsstorhet i nämnaren och en senare rad i samma
 * scen som börjar med den storheten och =, utan att storheten står
 * multiplicerad (·a eller a·) någonstans däremellan. En rad som inte är
 * en sådan omskrivning (räkning framåt, korsvis multiplikation, en
 * enhetsräkning) märks med kommentaren "NÄMNAR-undantaget". */
{
  const filer = [path.join(ROOT, 'handskrift.js'), ...pennaFiler()];
  const VAR = "[A-Za-zα-ωΔ](?:[_₀-₉a-zA-Z]{0,4})?";
  const reFrac = new RegExp("frac[A-Za-z]*\\(\\s*'([^']*)'\\s*,\\s*'(" + VAR + ")'");
  const esc = s => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const hopp = [];
  for (const f of filer) {
    const rader = fs.readFileSync(f, 'utf8').split('\n');
    for (let i = 0; i < rader.length; i++) {
      if (/^\s*(\/\*|\*|\/\/)/.test(rader[i])) continue;
      const m = rader[i].match(reFrac);
      if (!m || /^(sin|cos|tan|lg|ln)/.test(m[2])) continue;
      const v = esc(m[2]);
      const losRe = new RegExp("str\\(\\s*'(?:\\s*⟺\\s*)?" + v + "\\s*=");
      const multRe = new RegExp("·\\s*" + v + "(?![A-Za-z_])|(?:^|[^A-Za-z_])" + v + "\\s*·");
      for (let j = i + 1; j < Math.min(rader.length, i + 45); j++) {
        if (/function layout|registrera\(|reg\(\d/.test(rader[j])) break;
        if (!losRe.test(rader[j])) continue;
        if (!/NÄMNAR-undantaget/.test(rader[j]) &&
            !multRe.test(rader.slice(i, j).join('\n'))) {
          hopp.push(path.relative(ROOT, f) + ':' + (j + 1) + ': ' + rader[j].trim().slice(0, 60));
        }
        break;
      }
    }
  }
  if (hopp.length) {
    felTot += hopp.length;
    console.log('\n\x1b[31mFEL\x1b[0m  storheten löses ur nämnaren i ett hopp ' +
                '(skriv först raden där båda led multiplicerats med den, ' +
                'se REGEL DEN OBEKANTA I NÄMNAREN):');
    hopp.forEach(r => console.log('      - ' + r));
  }
}

/* TECKEN UTAN GLYF — en bokstav som saknas i GLYPHS ritas inte alls men
 * tar plats, så ordet får ett tomrum mitt i ("FÖRST RKS"). Det syns bara
 * i skärmdump, därför räknas missarna medan scenerna byggs. */
const saknade = HK.saknadeGlyfer();
const saknadeTecken = Object.keys(saknade);
if (saknadeTecken.length) {
  felTot += saknadeTecken.length;
  console.log('\n\x1b[31mFEL\x1b[0m  tecken som saknar glyf i GLYPHS:');
  saknadeTecken.forEach(ch => console.log('      - ' + JSON.stringify(ch) +
    ' (U+' + ch.codePointAt(0).toString(16).toUpperCase().padStart(4, '0') +
    ') skrivs ' + saknade[ch] + ' gånger'));
}

/* scener som saknas i registret men används i teorin */
for (const [typ, filer] of anvanda) {
  if (!HK.typer().includes(typ)) {
    felTot++;
    console.log('\n\x1b[31mFEL\x1b[0m  ' + typ +
                ' används i ' + filer.join(', ') + ' men finns inte i SCENES');
  }
}

console.log('\n' + valda.length + ' scener granskade, ' + felTot + ' fel, ' +
            varnTot + ' varningar, ' + gamlaTot +
            ' tidigare handgranskade med avvikelser');
process.exit(felTot ? 1 : 0);
