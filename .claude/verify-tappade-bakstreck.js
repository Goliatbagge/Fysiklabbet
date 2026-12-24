#!/usr/bin/env node
/* KaTeX-kommandon som tappat sitt bakstreck ("pm sqrt{25}", "15 cdot 20") visas
 * som rå text för eleven. Det händer när innehåll genereras med ett skript där
 * bakstrecken halveras på vägen. Fanns i alla programvarianter av ma2a-1.8 och
 * i ma2a-1.1, övning 14 (2026-12-24). Hittar också kommandon där \f, \t, \b
 * och \v blivit styrtecken.
 *
 *   node .claude/verify-tappade-bakstreck.js            hela sajten
 *   node .claude/verify-tappade-bakstreck.js <rot>      en annan arbetskopia */
const fs = require('fs'), path = require('path'), vm = require('vm');
const ROT = path.resolve(process.argv[2] || path.join(__dirname, '..'));
const KMD = 'pm|sqrt|dfrac|tfrac|frac|cdot|approx|mathrm|mathbf|boldsymbol|quad|qquad|leq|geq|neq|Rightarrow|Leftrightarrow|overline|underline|begin|phantom|circ|infty|alpha|beta|Delta|lambda|text';
const TAPPAT = new RegExp('(^|[^\\\\a-zA-ZåäöÅÄÖ])(' + KMD + ')(?![a-zA-ZåäöÅÄÖ])');
const STYR = /[\f\v\x08]|\t(?:ext|imes|heta|frac)|(?:^|[^a-zA-Z\\])(?:rac|egin|oldsymbol|dfra)\{/;
let fel = 0, formler = 0;
const granska = (s, var_) => {
  // Text inuti \text{} och \mathrm{} är vanliga ord
  for (const m of s.matchAll(/\$\$([\s\S]+?)\$\$|\$([^$\n]+?)\$/g)) {
    formler++;
    const f = (m[1] || m[2]).replace(/\\(?:text|mathrm|textbf|operatorname)\s*\{[^{}]*\}/g, '');
    const t = f.match(TAPPAT) || f.match(STYR);
    if (t) { fel++; if (fel <= 60) console.log('FEL', var_, '|', f.trim().replace(/\s+/g, ' ').slice(0, 90)); }
  }
};
const td = path.join(ROT, 'data', 'teori');
for (const f of fs.readdirSync(td).filter(f => f.endsWith('.md'))) {
  granska(fs.readFileSync(path.join(td, f), 'utf8').replace(/<svg[\s\S]*?<\/svg>/g, ''), f);
}
const ga = (v, stig) => {
  if (typeof v === 'string') granska(v.replace(/<svg[\s\S]*?<\/svg>/g, ''), stig);
  else if (Array.isArray(v)) v.forEach((x, i) => ga(x, stig + '[' + (i + 1) + ']'));
  else if (v && typeof v === 'object') for (const k of Object.keys(v)) ga(v[k], stig + '.' + k);
};
const filer = ['data/ovningar.js', 'data/exittickets.js', 'data/nyheter.js'];
const np = path.join(ROT, 'data', 'np');
for (const f of fs.readdirSync(np)) if (f.endsWith('.js') && !/penna|index/.test(f)) filer.push('data/np/' + f);
const w = { console: { log() {}, warn() {}, error() {} } }; w.window = w; vm.createContext(w);
for (const f of filer) {
  const fore = new Set(Object.keys(w));
  try { vm.runInContext(fs.readFileSync(path.join(ROT, f), 'utf8'), w); }
  catch (e) { fel++; console.log('FEL', f, 'gick inte att läsa:', e.message.slice(0, 80)); continue; }
  for (const k of Object.keys(w)) if (!fore.has(k)) ga(w[k], f + ' ' + k);
}
if (w.NP_PROV) ga(w.NP_PROV, 'NP');
console.log(fel ? '\n' + fel + ' formler med tappat bakstreck av ' + formler : 'OK: ' + formler + ' formler, inga tappade bakstreck');
process.exit(fel ? 1 : 0);
