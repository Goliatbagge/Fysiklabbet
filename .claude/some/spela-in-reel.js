// Spelar in en kort film (reel) av en simulering eller minisimulering på
// sajten — färdig att ladda upp på Instagram (och Facebook) som rörligt
// inlägg i stället för en stillbild.
//
// Bakgrund (SoMe-rapporterna aug/sep 2026): Instagram visar i praktiken inte
// stillbilder från konton utan följare för någon ny publik; reels är det enda
// format som distribueras till icke-följare. Simuleringarna är färdigt
// reels-material, och det här skriptet gör klippet utan handpåläggning.
//
// Användning (dev-servern på port 8000 måste svara):
//
//   node .claude/some/spela-in-reel.js --url http://localhost:8000/fysik2-magnetror-app.html \
//        --ut .shots/magnetror-reel.mp4 --titel "Magneten i kopparröret" \
//        --klick "Släpp magneterna" --langd 8
//
// Flaggor (--start och --paus räknas i filmens tid, inte i väggklockans):
//   --url     Sidan som spelas in (obligatorisk).
//   --ut      Utfil, .mp4 (obligatorisk). En .webm-råfil läggs bredvid och
//             tas bort när mp4:an är klar.
//   --titel   Rubrik i bandet ovanför scenen (Poppins, bläck på papper).
//             Utelämnas den skrivs sidans <h1> (eller <title> före " — ").
//   --rad2    Valfri andra rad under rubriken (kort: "Dra i reglaget …").
//   --valj    CSS-väljare för det som filmas. Standard `.scene-wrap`
//             (simuleringarna); minisimuleringar i teorin: `.lab-minisim`,
//             och med --block väljs den minisim som ligger i den rutan.
//   --block   Ankare i katalogen (samma som &block= i adressen) — sidan
//             öppnas med ankaret och första `.lab-minisim` INUTI den rutan
//             filmas. Kräver --valj .lab-minisim.
//   --klick   Klicka på en knapp/etikett vars text innehåller strängen,
//             EFTER att inspelningen startat (så att starten syns). Kan
//             upprepas; flera --klick klickas i ordning med --paus emellan.
//   --forklick Samma, men FÖRE inspelningen (förbered scenen: byt läge,
//             kryssa i "Visa spår" …).
//   --paus    Millisekunder mellan klick (standard 400).
//   --start   Millisekunder från inspelningsstart till första --klick
//             (standard 800: en stund stillbild före starten).
//   --langd   Filmens längd i sekunder (standard 8, max 60). Instagram
//             kräver minst 3 s.
//   --format  4:5 (standard, 1080×1350 — fyller flödet) eller 9:16
//             (1080×1920, helskärmsreel).
//   --ljud    "av" ger ett tyst ljudspår (standard: simuleringens ljud).
//   --js      Valfri JavaScript-sträng som körs i sidan före inspelningen
//             (t.ex. sätta ett reglage: "document.querySelector('#fart').value=9200").
//
// Så här görs bilden: sidan laddas i headless Chrome i bred vy (så att
// simuleringen får sin vanliga liggande layout, inte mobil-dockningen),
// scenen lyfts ut som ett fast element överst i en 1080 px bred yta med
// pappersfärg, skalas till full bredd, och ett rubrikband i Poppins läggs
// ovanför. Allt annat på sidan täcks över. Ramen som filmas är exakt
// 1080×1350 (eller 1080×1920). React-händelserna rörs inte: scenen flyttas
// aldrig i DOM:en, bara positioneras med CSS, så knapparna fungerar under
// inspelningen.
//
// Filmen ritas bildruta för bildruta med en STYRD KLOCKA (sedan 2026-11-07).
// Tidigare spelades sidan in i realtid med page.screencast, men headless
// Chrome hinner inte rita en 3D-scen 30 gånger per sekund: elmotorreelen
// hade 121 unika bildrutor av 311 (cirka 12 per sekund) och upplevdes som
// hackig på Instagram. Nu byts sidans klocka ut (requestAnimationFrame,
// performance.now, Date.now, setTimeout/setInterval) innan sidans egna
// skript körs. Medan sidan laddas och ramen byggs går klockan som vanligt;
// när filmen börjar fryses den, och för varje bildruta flyttas tiden fram
// exakt 1/30 s, simuleringen ritar en bild och skriptet tar en skärmdump.
// Simuleringen tror att den går i realtid, och filmen får 30 jämna bilder
// per sekund hur långsam datorn än är (inspelningen tar några minuter).
// Klicken sker på en bestämd bildruta (--start, --paus). Gå inte tillbaka
// till realtidsinspelning.
//
// Kräver puppeteer-core i %TEMP%\pptr-test (samma som verifierarna) och
// ffmpeg (winget Gyan.FFmpeg; sökvägen hittas via PATH eller miljövariabeln
// FFMPEG).
//
// LJUD (sedan 2026-12-27): simuleringarnas egna ljud kommer med i filmen.
// De skapas med Web Audio i koden, så sidans AudioContext byts mot en
// OfflineAudioContext som renderas exakt 1/30 s per bildruta, i takt med den
// styrda klockan. Ljudet hamnar därför på rätt bildruta hur långsam
// inspelningen än är. Ljudet kommer bara om simuleringen själv spelar det:
// använd simuleringens egna knappar (--klick), inte ett testhandtag som
// flyttar tiden förbi slagen. Är simuleringen tyst (eller med --ljud av)
// läggs ett tyst AAC-spår till, eftersom Instagram ibland nekar helt
// ljudlösa filer. Skriptet skriver ut när i filmen ljuden kommer.

const path = require('path');
const fs = require('fs');
const os = require('os');
const { spawn, spawnSync } = require('child_process');

const PPTR = path.join(os.tmpdir(), 'pptr-test', 'node_modules', 'puppeteer-core');
const puppeteer = require(PPTR);
const CHROME = process.env.CHROME || 'C:/Program Files/Google/Chrome/Application/chrome.exe';

function hittaFfmpeg() {
  if (process.env.FFMPEG && fs.existsSync(process.env.FFMPEG)) return process.env.FFMPEG;
  const r = spawnSync(process.platform === 'win32' ? 'where' : 'which', ['ffmpeg'], { encoding: 'utf8' });
  const rad = (r.stdout || '').split(/\r?\n/).map(s => s.trim()).find(Boolean);
  if (rad && fs.existsSync(rad)) return rad;
  throw new Error('ffmpeg hittas inte — installera (winget install Gyan.FFmpeg) eller sätt FFMPEG=<sökväg>.');
}

// --- argument ---------------------------------------------------------
const arg = { klick: [], forklick: [] };
{
  const a = process.argv.slice(2);
  for (let i = 0; i < a.length; i++) {
    const k = a[i];
    if (!k.startsWith('--')) continue;
    const namn = k.slice(2);
    const v = a[i + 1];
    if (namn === 'klick' || namn === 'forklick') { arg[namn].push(v); i++; }
    else { arg[namn] = v; i++; }
  }
}
if (!arg.url || !arg.ut) {
  console.error('Användning: --url <adress> --ut <fil.mp4> [--titel …] [--klick …] [--langd 8]');
  process.exit(2);
}
const LANGD  = Math.min(60, Math.max(3, parseFloat(arg.langd || '8')));
const PAUS   = parseInt(arg.paus || '400', 10);
const START  = parseInt(arg.start || '800', 10);
const VALJ   = arg.valj || '.scene-wrap';
const FORMAT = arg.format === '9:16' ? '9:16' : '4:5';
const W = 1080;
const H = FORMAT === '9:16' ? 1920 : 1350;
const FPS = 30;
const ut = path.resolve(arg.ut);
const ffmpeg = hittaFfmpeg();

// Bred vy: simuleringens vanliga desktop-layout. Höjden = ramens höjd så
// att crop-rutan ryms i viewporten (puppeteer kräver det).
const VIEW_W = 1700;
const VIEW_H = H;

// --- styrd klocka (körs i sidan före dess egna skript) -----------------
// Läge "verklig": allt går som vanligt, men rAF-anropen samlas i en egen kö
// som töms vid varje riktig bildruta. Läge "styrd" (frys()): tiden står
// still tills steg(ms) flyttar fram den; då körs förfallna timers och
// rAF-kön med den nya tiden, inne i en riktig bildruta så att det ritade
// kommer med i nästa skärmdump.
const SR = 48000, SPF = SR / FPS;       // ljudprov per bildruta
const KLOCKA = `(() => {
  const P = performance, pNow = P.now.bind(P), dNow = Date.now;
  const nRaf = window.requestAnimationFrame.bind(window);
  const nST = window.setTimeout.bind(window), nCT = window.clearTimeout.bind(window);
  const nSI = window.setInterval.bind(window), nCI = window.clearInterval.bind(window);
  let styrd = false, t = 0, dBas = 0, pBas = 0;
  let ko = [], nastaId = 1;
  const timers = new Map(); let tId = 1e6;
  P.now = () => styrd ? t : pNow();
  const vNow = () => styrd ? dBas + (t - pBas) : dNow();
  const _D = Date;
  const ND = class extends _D {
    constructor(...a) { if (a.length) super(...a); else super(vNow()); }
    static now() { return vNow(); }
  };
  ND.parse = _D.parse; ND.UTC = _D.UTC;
  window.Date = ND;
  function tom(tid) {
    const k = ko; ko = [];
    for (const [, cb] of k) { try { cb(tid); } catch (e) { console.error(e); } }
  }
  function pump() { if (!styrd) { tom(pNow()); nRaf(pump); } }
  nRaf(pump);
  window.requestAnimationFrame = cb => { const id = nastaId++; ko.push([id, cb]); return id; };
  window.cancelAnimationFrame = id => { ko = ko.filter(x => x[0] !== id); };
  window.setTimeout = (cb, ms, ...a) => {
    if (!styrd) return nST(cb, ms, ...a);
    const id = tId++; timers.set(id, { at: t + (+ms || 0), cb, a }); return id;
  };
  window.setInterval = (cb, ms, ...a) => {
    if (!styrd) return nSI(cb, ms, ...a);
    const iv = Math.max(1, +ms || 0);
    const id = tId++; timers.set(id, { at: t + iv, cb, a, iv }); return id;
  };
  window.clearTimeout = id => { timers.has(id) ? timers.delete(id) : nCT(id); };
  window.clearInterval = id => { timers.has(id) ? timers.delete(id) : nCI(id); };
  function korTimers() {
    for (let varv = 0; varv < 1000; varv++) {
      let id = null, m = null;
      for (const [k, v] of timers) if (v.at <= t && (!m || v.at < m.at)) { id = k; m = v; }
      if (!m) return;
      if (m.iv) m.at += m.iv; else timers.delete(id);
      try { if (typeof m.cb === 'function') m.cb(...m.a); } catch (e) { console.error(e); }
    }
  }
  // WebGL: behåll bilden mellan bildrutorna, annars blir enstaka skärmdumpar svarta.
  const gc = HTMLCanvasElement.prototype.getContext;
  HTMLCanvasElement.prototype.getContext = function (n, a) {
    if (/webgl/.test(n)) a = Object.assign({}, a || {}, { preserveDrawingBuffer: true });
    return gc.call(this, n, a);
  };
  // --- ljudet: en offline-kontext per AudioContext, ett steg per bildruta ---
  const SR = ${SR}, SPF = ${SPF}, MAXS = ${LANGD + 3};
  const ljud = []; let ruta = 0;
  const OAC = window.OfflineAudioContext;
  if (OAC) {
    const p = OAC.prototype;
    class ReelAudio extends OAC {
      constructor() { super(2, SR * MAXS, SR); this._r = { lage: 'running', n: 0, seg: [], klar: null }; ljud.push(this); }
      get state() { return this._r ? this._r.lage : 'running'; }
      get baseLatency() { return 0; }
      get outputLatency() { return 0; }
      resume() { if (this._r.lage !== 'closed') this._r.lage = 'running'; return Promise.resolve(); }
      suspend() { if (this._r.lage !== 'closed') this._r.lage = 'suspended'; return Promise.resolve(); }
      close() { this._r.lage = 'closed'; return Promise.resolve(); }
      async _steg(i) {
        const q = this._r;
        if (q.lage !== 'running') return;
        q.seg.push([i, q.n++]);
        const stopp = p.suspend.call(this, q.n * SPF / SR);
        if (!q.klar) q.klar = p.startRendering.call(this); else p.resume.call(this);
        await stopp;
      }
      async _slut() { const q = this._r; if (!q.klar) return null; p.resume.call(this); return { buf: await q.klar, seg: q.seg }; }
    }
    window.AudioContext = window.webkitAudioContext = ReelAudio;
  }
  window.__reelLjud = async N => {
    const ut = new Float32Array(N * SPF * 2);
    for (const c of ljud) {
      const res = await c._slut(); if (!res) continue;
      const v = res.buf.getChannelData(0), h = res.buf.getChannelData(1);
      for (const [i, n] of res.seg) for (let k = 0; k < SPF; k++) {
        const u = (i * SPF + k) * 2, a = n * SPF + k;
        if (u + 1 < ut.length) { ut[u] += v[a]; ut[u + 1] += h[a]; }
      }
    }
    const b = new Uint8Array(ut.buffer); let str = '';
    for (let i = 0; i < b.length; i += 32768) str += String.fromCharCode.apply(null, b.subarray(i, i + 32768));
    return btoa(str);
  };
  window.__reelKlocka = {
    frys() { pBas = pNow(); dBas = dNow(); t = pBas; styrd = true; },
    steg(ms) {
      return new Promise(res => nRaf(async () => {
        t += ms;
        korTimers();
        tom(t);
        const i = ruta++;
        await Promise.all(ljud.map(c => c._steg(i)));
        nRaf(() => nST(res, 0));
      }));
    },
  };
})();`;

// Lägger simuleringens ljud på den färdiga filmen. Toppen höjs till cirka
// -2 dB (högst 8 gånger), så att det hörs i en telefon.
function laggPaLjud(prov) {
  const x = new Float32Array(prov.buffer.slice(prov.byteOffset, prov.byteOffset + prov.length));
  let topp = 0; for (const v of x) topp = Math.max(topp, Math.abs(v));
  if (topp < 1e-4) { console.log('ljud: simuleringen spelade inget ljud, tyst ljudspår'); return; }
  const niva = [];                             // var ljuden börjar: energin i 20 ms-fönster
  const F = SR / 50 * 2;
  for (let i = 0; i + F <= x.length; i += F) { let e = 0; for (let k = 0; k < F; k++) e += x[i + k] ** 2; niva.push(Math.sqrt(e / F)); }
  const tider = [];
  niva.forEach((e, i) => { const f = i ? niva[i - 1] : 0; if (e > topp * 0.02 && e > f * 1.6) { const t = i / 50; if (!tider.length || t - tider[tider.length - 1] > 0.12) tider.push(t); } });
  const k = Math.min(8, 0.8 / topp);
  const raa = ut + '.f32', tmp = ut + '.ljud.mp4';
  fs.writeFileSync(raa, Buffer.from(x.map(v => v * k).buffer));
  const m = spawnSync(ffmpeg, ['-y', '-loglevel', 'error', '-i', ut, '-f', 'f32le', '-ar', String(SR), '-ac', '2', '-i', raa,
    '-map', '0:v', '-map', '1:a', '-c:v', 'copy', '-af', 'afade=t=out:st=' + (LANGD - 0.5) + ':d=0.5',
    '-c:a', 'aac', '-b:a', '160k', '-shortest', '-movflags', '+faststart', tmp], { encoding: 'utf8' });
  fs.unlinkSync(raa);
  if (m.status !== 0) { console.error('ljudet kunde inte läggas på:\n' + m.stderr); process.exitCode = 6; return; }
  fs.renameSync(tmp, ut);
  console.log('ljud: toppnivå ' + topp.toFixed(3) + ', förstärkt ' + k.toFixed(1) + ' gånger, ljud vid ' + tider.map(t => t.toFixed(2).replace('.', ',') + ' s').join(', '));
}

// --- själva inspelningen ---------------------------------------------
(async () => {
  const browser = await puppeteer.launch({
    executablePath: CHROME, headless: 'new',
    args: [`--window-size=${VIEW_W},${VIEW_H}`, '--autoplay-policy=no-user-gesture-required',
           '--hide-scrollbars', '--font-render-hinting=none',
           // grafikkortet i stället för mjukvarurendering: 3D-scener spelas in många gånger fortare
           '--use-angle=d3d11', '--enable-gpu', '--ignore-gpu-blocklist'],
    defaultViewport: { width: VIEW_W, height: VIEW_H, deviceScaleFactor: 2 },
  });
  const page = await browser.newPage();
  await page.evaluateOnNewDocument(KLOCKA);
  let url = arg.url;
  if (arg.block && !/[?&]block=/.test(url)) url += (url.includes('?') ? '&' : '?') + 'block=' + arg.block;
  await page.goto(url, { waitUntil: 'networkidle2', timeout: 60000 });
  await page.waitForSelector(VALJ, { timeout: 45000 }).catch(() => {});   // sidan byggs först när skripten laddats
  await page.evaluate(() => document.fonts && document.fonts.ready);
  await new Promise(r => setTimeout(r, 2000));

  // Klick på knapp/etikett via text (samma helper som skärmdumpsskripten).
  async function klicka(txt, utanPaus) {
    const ok = await page.evaluate(t => {
      // Knappar i den filmade scenen går först: flera minisimuleringar på
      // samma sida kan ha en knapp med samma text.
      const SEL = 'button, label, a, summary, [role="button"]';
      const kand = [...document.querySelectorAll('[data-reel="1"] :is(' + SEL + ')'), ...document.querySelectorAll(SEL)];
      const b = kand.find(b => (b.textContent || '').trim().toLowerCase().includes(t.toLowerCase()));
      if (!b) return null;
      // Under inspelningen ligger scenen fast i ramen: rulla inte sidan,
      // annars hamnar skärmdumpens klipp på sidans innehåll i stället.
      if (!b.closest('[data-reel="1"]')) b.scrollIntoView({ block: 'center' });
      b.click();
      if (document.querySelector('[data-reel="1"]')) window.scrollTo(0, 0);
      return b.textContent.trim().slice(0, 40);
    }, txt);
    console.log((ok ? 'klickade: ' : 'HITTADE INTE: ') + (ok || txt));
    if (!ok) process.exitCode = 3;
    if (!utanPaus) await new Promise(r => setTimeout(r, PAUS));
  }

  if (arg.js) await page.evaluate(arg.js);
  for (const t of arg.forklick) await klicka(t);

  // Rubrik: --titel, annars h1, annars <title> före " — ".
  const titel = arg.titel || await page.evaluate(() => {
    const h = document.querySelector('h1');
    if (h && h.textContent.trim()) return h.textContent.trim();
    return (document.title || '').split(' — ')[0].trim();
  });

  // Bygg reel-ramen: pappersyta som täcker allt, scenen fast överst,
  // rubrikband i Poppins. Scenen flyttas INTE i DOM:en.
  const info = await page.evaluate(({ VALJ, block, W, H, titel, rad2 }) => {
    let el = null;
    if (block) {
      const ruta = document.querySelector(`[data-block="${block}"],[data-blockkort="${block}"],[data-blocknr="${block}"]`);
      // Ankaret kan sitta PÅ det element som ska filmas (minisimuleringarna
      // får sitt data-block på .lab-minisim själv), inte bara på en ruta runt det.
      el = ruta ? (ruta.matches(VALJ) ? ruta : ruta.querySelector(VALJ)) : null;
    }
    if (!el) el = document.querySelector(VALJ);
    if (!el) return { fel: 'hittar inget element för ' + VALJ };

    const PAPPER = '#f7f2e8', BLACK = '#0f1620';
    const st = document.createElement('style');
    st.textContent = `
      html, body { overflow: hidden !important; background: ${PAPPER} !important; }
      #reel-tack { position: fixed; left: 0; top: 0; width: ${W}px; height: ${H}px;
        background: linear-gradient(180deg, #f7f2e8 0%, #ece3d2 100%); z-index: 99990; }
      #reel-band { position: fixed; left: 0; top: 0; width: ${W}px; z-index: 99995;
        font-family: Poppins, 'Segoe UI', sans-serif; color: ${BLACK}; padding: 54px 60px 0; box-sizing: border-box; }
      #reel-band .t { font-size: 52px; font-weight: 600; line-height: 1.15; letter-spacing: -0.01em; }
      #reel-band .r { font-size: 30px; font-weight: 400; line-height: 1.3; margin-top: 12px; opacity: .85; }
      #reel-fot { position: fixed; left: 0; bottom: 34px; width: ${W}px; text-align: center; z-index: 99995;
        font-family: Poppins, 'Segoe UI', sans-serif; font-size: 28px; font-weight: 500; color: ${BLACK}; opacity: .7; }
      #reel-scen-mal { position: fixed !important; z-index: 99993 !important; margin: 0 !important; }
      #reel-scen-mal .fs-btn, #reel-scen-mal .st-show-btn, #reel-scen-mal .fs-quick,
      #reel-scen-mal .fs-toggle-handle, #reel-scen-mal .fs-controls { display: none !important; }
    `;
    document.head.appendChild(st);
    const tack = document.createElement('div'); tack.id = 'reel-tack';
    const band = document.createElement('div'); band.id = 'reel-band';
    band.innerHTML = `<div class="t"></div>` + (rad2 ? `<div class="r"></div>` : '');
    band.querySelector('.t').textContent = titel;
    if (rad2) band.querySelector('.r').textContent = rad2;
    const fot = document.createElement('div'); fot.id = 'reel-fot'; fot.textContent = 'fysiklabbet.se';
    document.body.append(tack, band, fot);

    const bandH = band.getBoundingClientRect().height + 30;
    const fotH = 34 + fot.getBoundingClientRect().height + 30;
    const r = el.getBoundingClientRect();
    const k = Math.min(W / r.width, (H - bandH - fotH) / r.height);
    const scenH = r.height * k;
    const top = bandH + Math.max(0, (H - bandH - fotH - scenH) / 2);
    el.id = el.id || 'reel-scen';
    el.setAttribute('data-reel', '1');
    // Fast position + skala. Elementets egen bredd/höjd behålls så att
    // canvas- och SVG-scener inte ritas om i annan storlek mitt i klippet.
    el.style.setProperty('position', 'fixed', 'important');
    el.style.setProperty('left', '0px', 'important');
    el.style.setProperty('top', top + 'px', 'important');
    el.style.setProperty('width', r.width + 'px', 'important');
    el.style.setProperty('height', r.height + 'px', 'important');
    el.style.setProperty('transform-origin', '0 0', 'important');
    el.style.setProperty('transform', `scale(${k}) translateX(${((W - r.width * k) / 2) / k}px)`, 'important');
    el.style.setProperty('z-index', '99993', 'important');
    el.style.setProperty('border-radius', '18px', 'important');
    el.style.setProperty('box-shadow', '0 10px 30px rgba(15,22,32,.12)', 'important');
    el.classList.add('reel-scen-mal');
    el.id === 'reel-scen' || (el.dataset.reelId = el.id);
    // Gör dolda knappar-regeln oberoende av id
    st.textContent = st.textContent.replace(/#reel-scen-mal/g, '[data-reel="1"]');
    window.scrollTo(0, 0);
    return { bredd: r.width, hojd: r.height, skala: k, top, bandH };
  }, { VALJ, block: arg.block, W, H, titel, rad2: arg.rad2 });

  if (info.fel) { console.error(info.fel); await browser.close(); process.exit(4); }
  console.log(`scen ${Math.round(info.bredd)}×${Math.round(info.hojd)} → skala ${info.skala.toFixed(3)}, band ${Math.round(info.bandH)} px, ram ${W}×${H}`);
  await new Promise(r => setTimeout(r, 600));

  // Bildruta för bildruta med den styrda klockan (se filhuvudet).
  const N = Math.round(LANGD * FPS);
  const klickVid = new Map();
  arg.klick.forEach((t, j) => {
    const i = Math.round((START + j * PAUS) / 1000 * FPS);
    klickVid.set(i, (klickVid.get(i) || []).concat(t));
  });
  const ff = spawn(ffmpeg, [
    '-y', '-loglevel', 'error',
    '-f', 'image2pipe', '-framerate', String(FPS), '-c:v', 'mjpeg', '-i', '-',
    '-f', 'lavfi', '-i', 'anullsrc=r=44100:cl=stereo',
    '-shortest', '-r', String(FPS),
    '-vf', `scale=${W}:${H}:flags=lanczos,format=yuv420p`,
    '-c:v', 'libx264', '-preset', 'slow', '-crf', '17', '-profile:v', 'high', '-level', '4.1',
    '-c:a', 'aac', '-b:a', '64k', '-movflags', '+faststart', ut,
  ], { stdio: ['pipe', 'ignore', 'pipe'] });
  let fferr = '';
  ff.stderr.on('data', d => { fferr += d; });
  let ffDod = false;
  ff.stdin.on('error', () => {});
  const ffKlar = new Promise(r => ff.on('close', k => { ffDod = true; r(k); }));

  await page.evaluate(() => window.__reelKlocka.frys());
  const t0 = Date.now();
  for (let i = 0; i < N; i++) {
    for (const t of (klickVid.get(i) || [])) await klicka(t, true);
    await page.evaluate(ms => window.__reelKlocka.steg(ms), 1000 / FPS);
    // captureBeyondViewport MÅSTE vara false: annars ändrar puppeteer vyns storlek
    // vid varje bild. Då nollställs canvasen (svarta rutor) och simuleringens loop
    // stannar gång på gång, så att filmen nästan står still.
    const buf = await page.screenshot({ type: 'jpeg', quality: 94, captureBeyondViewport: false, clip: { x: 0, y: 0, width: W, height: H } });
    if (ffDod) break;                          // felet skrivs ut nedan
    if (!ff.stdin.write(buf)) await Promise.race([new Promise(r => ff.stdin.once('drain', r)), ffKlar]);
    if (i % FPS === FPS - 1) process.stdout.write(`\r${i + 1}/${N} bildrutor (${Math.round((Date.now() - t0) / 1000)} s)`);
  }
  process.stdout.write('\n');
  ff.stdin.end();
  const kod = await ffKlar;
  const prov = arg.ljud === 'av' || kod !== 0 ? null
    : Buffer.from(await page.evaluate(n => window.__reelLjud(n), N), 'base64');
  await browser.close();
  if (kod !== 0) { console.error('ffmpeg misslyckades:\n' + fferr); process.exit(5); }

  if (prov) laggPaLjud(prov);

  const probe = spawnSync(path.join(path.dirname(ffmpeg), 'ffprobe'), [
    '-v', 'error', '-select_streams', 'v:0', '-show_entries', 'stream=width,height,r_frame_rate:format=duration',
    '-of', 'default=nw=1', ut,
  ], { encoding: 'utf8' });
  console.log('klar: ' + ut + '\n' + (probe.stdout || '').trim());
})().catch(e => { console.error(e); process.exit(1); });
