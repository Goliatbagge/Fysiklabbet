#!/usr/bin/env node
/* verify-varianter.js — granskar programvarianterna i Matematik nivå 1a
 * (se .claude/ma1a/PLAN.md, avsnitt 2, och data/program-1a.js).
 *
 *   node .claude/verify-varianter.js
 *
 * TEORIN (data/teori/ma1a-*.md), för varje ::: exempel med ::: variant:
 *   - grundvarianten `standard` och alla tolv program finns, och inga
 *     okända variant-id
 *   - varje variant har en frågestam, en ::: textlosning och en
 *     ::: handskrift vars `variant:` är variantens eget id och vars `typ:`
 *     är densamma i alla varianter (en parametriserad scen per exempel)
 *   - varje variant slutar med "**Svar:**" (eller är en ritningsuppgift)
 *   - ingen variant är en ordagrann kopia av grundvarianten
 *   - inget ::: variant-block ligger utanför ett ::: exempel
 *
 * ÖVNINGARNA (data/ovningar.js, avsnitt ma1a-*), för varje övning med
 * `varianter`:
 *   - alla tolv program finns, inga okända nycklar, ingen `standard`
 *     (toppnivån ÄR grundvarianten)
 *   - en variant byter inte level eller hjalpmedel (samma svårighet)
 *   - varje variant har en egen question, och en egen solution när
 *     question är egen (annars stämmer lösningen inte med frågan)
 *   - har grundvarianten ett facit (answer/delsvar) och varianten egen
 *     fråga, ska varianten ha eget facit
 *   - byter varianten choices ska den också ange correct, och
 *     "Svar: Alternativ X" i lösningen stämmer med correct
 *
 * Exit tickets får inga varianter (de förhör begreppen): fel om ett
 * `varianter`-fält finns där. */
'use strict';
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..');

global.window = {};
require(path.join(ROOT, 'data', 'program-1a.js'));
const P = window.MA1A_PROGRAM;
const PROGRAM = P.PROGRAM.map((p) => p.id);
const STANDARD = P.STANDARD;

const fel = [];
let antalEx = 0, antalOv = 0;

/* ---------- teorin ---------- */
const teoriDir = path.join(ROOT, 'data', 'teori');
for (const f of fs.readdirSync(teoriDir).filter((n) => /^ma[12]a-.*\.md$/.test(n)).sort()) {
  const rader = fs.readFileSync(path.join(teoriDir, f), 'utf8').replace(/\r\n/g, '\n').split('\n');
  /* stack över öppna block: { typ, titel, rad } */
  const stack = [];
  let ex = null;   /* aktuellt exempel med varianter: { titel, varianter: {id: [rader]} } */
  let aktiv = null; /* { id, djup, rader } */
  const avsluta = () => {
    if (!ex) return;
    const ids = Object.keys(ex.varianter);
    if (ids.length) {
      antalEx++;
      const var_ = f + ' "' + ex.titel + '"';
      for (const p of [STANDARD].concat(PROGRAM)) {
        if (!ex.varianter[p]) fel.push(var_ + ': varianten ' + p + ' saknas');
      }
      for (const id of ids) {
        if (id !== STANDARD && !PROGRAM.includes(id)) fel.push(var_ + ': okänt variant-id ' + id);
      }
      const typer = new Set();
      for (const id of ids) {
        const txt = ex.varianter[id].join('\n');
        const vv = var_ + ' {' + id + '}';
        if (!/\S/.test(txt.replace(/^:::.*$/gm, ''))) { fel.push(vv + ': tom variant'); continue; }
        const forsta = ex.varianter[id].find((r) => r.trim());
        if (!forsta || /^:::/.test(forsta)) fel.push(vv + ': varianten börjar inte med en frågestam');
        if (!/^:::\s*textlosning\s*$/m.test(txt)) fel.push(vv + ': ::: textlosning saknas');
        const hk = txt.match(/^:::\s*handskrift\s*\n([\s\S]*?)^:::\s*$/m);
        if (!hk) fel.push(vv + ': ::: handskrift saknas (pennlösning till varje exempel)');
        else {
          const typ = (hk[1].match(/^\s*typ:\s*(\S+)/m) || [])[1];
          const vari = (hk[1].match(/^\s*variant:\s*(\S+)/m) || [])[1];
          if (typ) typer.add(typ);
          if (vari !== id) fel.push(vv + ': handskrift har variant: ' + (vari || '(saknas)') + ', ska vara ' + id);
        }
        if (!/\*\*Svar:\*\*/.test(txt) && !/\b(Rita|Skissa|Skugga|Konstruera)\b/.test(forsta || '')) {
          fel.push(vv + ': **Svar:** saknas');
        }
        if (id !== STANDARD && ex.varianter[STANDARD] &&
            ex.varianter[STANDARD].join('\n').replace(/variant:\s*\S+/, '') === txt.replace(/variant:\s*\S+/, '')) {
          fel.push(vv + ': ordagrann kopia av grundvarianten');
        }
      }
      if (typer.size > 1) fel.push(var_ + ': olika pennscener i varianterna (' + [...typer].join(', ') + '); en parametriserad scen per exempel');
    }
    ex = null;
  };
  rader.forEach((r, i) => {
    const oppna = r.match(/^:::\s*(\S+)(?:\s+(.*))?$/);
    const stang = /^:::\s*$/.test(r);
    if (aktiv) {
      if (stang) {
        aktiv.djup--;
        if (aktiv.djup === 0) { ex.varianter[aktiv.id] = aktiv.rader; aktiv = null; stack.pop(); return; }
      } else if (oppna) aktiv.djup++;
      aktiv.rader.push(r);
      return;
    }
    if (oppna && oppna[1] === 'variant') {
      const id = (oppna[2] || '').trim();
      if (!ex) fel.push(f + ':' + (i + 1) + ': ::: variant utanför ett ::: exempel');
      else if (ex.varianter[id]) fel.push(f + ':' + (i + 1) + ': varianten ' + id + ' finns två gånger');
      if (ex) aktiv = { id, djup: 1, rader: [] };
      stack.push({ typ: 'variant' });
      return;
    }
    if (oppna) {
      stack.push({ typ: oppna[1] });
      if (oppna[1] === 'exempel') ex = { titel: (oppna[2] || '').replace(/^"|"$/g, ''), varianter: {} };
      return;
    }
    if (stang) {
      const top = stack.pop();
      if (top && top.typ === 'exempel') avsluta();
    }
  });
}

/* ---------- övningarna ---------- */
require(path.join(ROOT, 'data', 'ovningar.js'));
for (const [id, lista] of Object.entries(window.OVNINGAR || {})) {
  if (!Array.isArray(lista)) continue;
  lista.forEach((u, i) => {
    if (!u || !u.varianter) return;
    const var_ = 'övningar ' + id + ' uppgift ' + (i + 1);
    if (!/^ma[12]a-/.test(id)) { fel.push(var_ + ': varianter finns bara i Matematik nivå 1a och 2a'); return; }
    antalOv++;
    for (const p of PROGRAM) if (!u.varianter[p]) fel.push(var_ + ': varianten ' + p + ' saknas');
    for (const [p, v] of Object.entries(u.varianter)) {
      const vv = var_ + ' {' + p + '}';
      if (p === STANDARD) { fel.push(vv + ': toppnivån är grundvarianten, ingen egen standard-variant'); continue; }
      if (!PROGRAM.includes(p)) { fel.push(vv + ': okänt program'); continue; }
      if (!v || typeof v !== 'object') { fel.push(vv + ': tom variant'); continue; }
      for (const k of ['level', 'hjalpmedel']) {
        if (k in v && v[k] !== u[k]) fel.push(vv + ': byter ' + k + ' (' + u[k] + ' → ' + v[k] + '); varianterna ska ha samma nivå och hjälpmedel');
      }
      if (typeof v.question !== 'string' || !v.question.trim()) fel.push(vv + ': egen question saknas');
      else if (v.question === u.question) fel.push(vv + ': question är densamma som grundvariantens');
      if (typeof v.question === 'string' && !('solution' in v)) fel.push(vv + ': egen fråga men ingen egen solution');
      if ((u.answer || u.delsvar) && typeof v.question === 'string' && !('answer' in v) && !('delsvar' in v)) {
        fel.push(vv + ': egen fråga men inget eget facit (answer/delsvar)');
      }
      if ('choices' in v && !('correct' in v)) fel.push(vv + ': byter choices men anger inte correct');
      const m = Object.assign({}, u, v);
      if (Array.isArray(m.choices) && typeof m.correct === 'number' && typeof m.solution === 'string') {
        const a = m.solution.match(/\*\*Svar:\*\*\s*Alternativ\s+([A-H])\b/);
        if (a && a[1].charCodeAt(0) - 65 !== m.correct) fel.push(vv + ': "Svar: Alternativ ' + a[1] + '" stämmer inte med correct');
      }
    }
  });
}

/* ---------- exit tickets ---------- */
require(path.join(ROOT, 'data', 'exittickets.js'));
for (const [id, lista] of Object.entries(window.EXITTICKETS || {})) {
  (lista || []).forEach((t, i) => {
    if (t && t.varianter) fel.push('exit ticket ' + id + ' fråga ' + (i + 1) + ': exit tickets får inga programvarianter');
  });
}

for (const f of fel) console.log('\x1b[31mFEL\x1b[0m  ' + f);
console.log('\n' + antalEx + ' exempel och ' + antalOv + ' övningar med programvarianter granskade, ' + fel.length + ' fel');
process.exit(fel.length ? 1 : 0);
