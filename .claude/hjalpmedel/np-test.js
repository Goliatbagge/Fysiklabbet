// Kalibrering mot de nationella proven: klassar varje NP-uppgift i
// data/np/ma*.js och jämför med delprovet. En uppgift i delprov B/C (utan
// digitala verktyg) som klassas som räknare eller GeoGebra är ett fel i
// kriterierna. Delprov D får innehålla uppgifter som klaras utan räknare.
const fs = require('fs'), path = require('path');
const { klassa } = require('./kriterier');
const dir = path.join(__dirname, '..', '..', 'data', 'np');
global.window = {};
for (const f of fs.readdirSync(dir).filter(f => /^ma.*\d\.js$/.test(f))) require(path.join(dir, f));
const t = {}, fel = [];
for (const p of Object.values(window.NP_PROV)) for (const u of p.uppgifter) {
    if (!u.fraga) continue;
    const hm = p.delprov[u.del].hjalpmedelKort.startsWith('Utan') ? 'utan' : 'med';
    const los = (u.steg || []).map(s => typeof s === 'string' ? s : Object.values(s).join(' ')).join('\n');
    const r = klassa(u.fraga, los);
    t[hm + '→' + r.typ] = (t[hm + '→' + r.typ] || 0) + 1;
    if (hm === 'utan' && r.typ !== 'utan') fel.push(p.id + ' u' + u.nr + ' (' + r.skal + ')');
}
console.log(t);
const n = (t['utan→utan'] || 0) + fel.length;
console.log('Delprov utan digitala verktyg: ' + (t['utan→utan'] || 0) + ' av ' + n + ' rätt (' + Math.round(100 * (t['utan→utan'] || 0) / n) + ' %)');
if (fel.length) console.log(fel.join('\n'));
