// Granskar talmanusen (manus.json) till lösningsfilmerna, Labbfolket och
// genomgångsfilmerna: decimaler ska läsas siffra för siffra ("komma fyra tre",
// aldrig "komma fyrtiotre"). Användning: node .claude/verify-rostmanus.js [mapp …] [--ratta]
// Utan mapp granskas .shots/np-video, .shots/genomgang-video och .claude/video/filmer.
const fs = require('fs'), path = require('path');
const ARG = process.argv.slice(2).filter(a => !a.startsWith('--')), RATTA = process.argv.includes('--ratta');
const ROTAR = ARG.length ? ARG : ['.shots/np-video', '.shots/genomgang-video', '.claude/video/filmer'].map(p => require('path').join(__dirname, '..', p));
const SIFF = { noll: 0, ett: 1, en: 1, två: 2, tre: 3, fyra: 4, fem: 5, sex: 6, sju: 7, åtta: 8, nio: 9 };
const ORD = ['noll', 'ett', 'två', 'tre', 'fyra', 'fem', 'sex', 'sju', 'åtta', 'nio'];
const TONAR = { tio: 10, elva: 11, tolv: 12, tretton: 13, fjorton: 14, femton: 15, sexton: 16, sjutton: 17, arton: 18, nitton: 19 };
const TIOTAL = { tjugo: 20, trettio: 30, fyrtio: 40, femtio: 50, sextio: 60, sjuttio: 70, åttio: 80, nittio: 90 };
function ordTillTal(w) {            // ett ord < 100 → tal, annars null
  if (w in SIFF) return null;
  if (w in TONAR) return TONAR[w];
  for (const [t, v] of Object.entries(TIOTAL)) {
    if (w === t) return v;
    if (w.startsWith(t)) { const r = w.slice(t.length); if (r in SIFF && r !== 'en') return v + SIFF[r]; }
  }
  return null;
}
const re = /komma((?:\s+(?:noll|ett|en|två|tre|fyra|fem|sex|sju|åtta|nio))*)\s+([a-zåäö]+)/gi;
let n = 0; const filmer = new Set();
for (const ROT of ROTAR) for (const d of (fs.existsSync(ROT) ? fs.readdirSync(ROT) : [])) {
  const f = path.join(ROT, d, 'manus.json'); if (!fs.existsSync(f)) continue;
  const txt = fs.readFileSync(f, 'utf8').replace(/^﻿/, '');
  const m = JSON.parse(txt); let andrad = false;
  for (const s of m.segment || []) {
    const t = s.tal || '';
    if (/\d[,.]\d/.test(t)) console.log('SIFFROR', d, s.id, t);
    const ny = t.replace(re, (hel, fore, w) => {
      const v = ordTillTal(w.toLowerCase());
      if (v === null) return hel;
      n++; filmer.add(d);
      const siffror = String(v).split('').map(c => ORD[+c]).join(' ');
      const ers = 'komma' + fore + ' ' + siffror;
      console.log(d, s.id, '|', hel, '→', ers);
      return ers;
    });
    if (ny !== t) { s.tal = ny; andrad = true; }
  }
  if (RATTA && andrad) fs.writeFileSync(f, JSON.stringify(m, null, 1) + '\n', 'utf8');
}
console.log(n ? 'FEL: ' + n + ' decimaltal läses som tal (' + [...filmer].join(' ') + ')' + (RATTA ? ', omskrivna.' : '. Kör med --ratta.') : 'OK: alla decimaler läses siffra för siffra.');
process.exitCode = n && !RATTA ? 1 : 0;
