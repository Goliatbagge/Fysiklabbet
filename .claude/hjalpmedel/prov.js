// Provkörning: fördelning per kurs och slumpvisa stickprov per typ.
const { klassa } = require('./kriterier');
const { lasOvningar, lasExempel, exempelFiler } = require('./las');
const typ = process.argv[2], n = +(process.argv[3] || 0);
const alla = [];
for (const o of lasOvningar()) alla.push({ k: o.id + '#' + (o.i + 1), f: o.fraga, l: o.losning, r: klassa(o.fraga, o.losning) });
for (const f of exempelFiler()) for (const e of lasExempel(f)) alla.push({ k: e.fil + ':' + e.rad, f: e.fraga, l: e.losning, r: klassa(e.fraga, e.losning) });
const per = {};
for (const a of alla) { const c = a.k.split('-')[0]; per[c] = per[c] || { utan: 0, raknare: 0, geogebra: 0 }; per[c][a.r.typ]++; }
console.log(alla.length, per);
if (typ) {
  const val = alla.filter(a => a.r.typ === typ).sort(() => Math.random() - 0.5).slice(0, n);
  for (const a of val) console.log('\n=== ' + a.k + ' [' + a.r.skal + ']\nF: ' + a.f.replace(/\s+/g, ' ').slice(0, 260) + '\nL: ' + a.l.replace(/\s+/g, ' ').slice(0, 300));
}
