// Verifierar rättningen av matematikövningarnas sifferfält.
//
//   node .claude/verify-tolerans.js            kontroll + antal per kurs
//   node .claude/verify-tolerans.js --lista    skriver också ut varje exakt svar
//   node .claude/verify-tolerans.js ma1c-4.1   bara de avsnitt som anges
//
// Regeln om exakta svar bor i exakta-svar.js och står i OVNINGAR.md
// ("Exakta svar rättas utan marginal"). Skriptet kör sidornas egen
// rättningskod, hämtad ur katalog.html och slumpa-uppgifter.js, och ger fel när
//   1. facit inte godkänns, på någon av sidorna
//   2. inget av svarsradens tal godkänns
//   3. ett exakt svar godkänns med ±1 i facits sista siffra
//   4. de två sidorna dömer olika
//   5. ett rätt svar underkänns för skrivsättets skull ("x = 5", "1 1/2", "25 %",
//      "1 000", vanligt eller äkta minustecken …), se skrivsatt()
//   6. fysiken har fått exakta svar eller tappat sin marginal
// Programvarianterna i 1a och 2a prövas var för sig.
'use strict';
const fs = require('fs');
const path = require('path');
const rot = path.join(__dirname, '..');
global.window = {};
require(path.join(rot, 'data/ovningar.js'));
require(path.join(rot, 'exakta-svar.js'));
const OVN = window.OVNINGAR, E = window.EXAKTA_SVAR;

const args = process.argv.slice(2);
const lista = args.includes('--lista');
const valda = args.filter(a => !a.startsWith('--'));

// Hämtar en namngiven funktion ur en källfil: från "function namn(" till
// raden med samma indrag som stänger den.
function funktion(kalla, namn, fil) {
    const m = kalla.match(new RegExp('^([ \\t]*)function ' + namn + '\\([\\s\\S]*?^\\1\\}', 'm'));
    if (!m) { console.error('FEL: hittar inte function ' + namn + ' i ' + fil); process.exit(1); }
    return m[0];
}
function rattare(fil, namn) {
    const kalla = fs.readFileSync(path.join(rot, fil), 'utf8').replace(/\r\n/g, '\n');
    const kod = namn.map(n => funktion(kalla, n, fil)).join('\n');
    return new Function('EXAKTA_SVAR', kod + '\nreturn { ' + namn.join(', ') + ' };')(E);
}
const K = rattare('katalog.html', ['parseAnswerParts', 'roundSig', 'checkAnswer', 'tolkaLosningar',
    'checkDelsvarMangd', 'tolkaVillkor', 'tolkaVillkorLista', 'checkOlikhet', 'checkTupler']);
const S = rattare('slumpa-uppgifter.js', ['parseAnswerParts', 'roundSig', 'checkAnswer', 'checkDelsvarMangd']);

const text = v => {
    const s = String(v);
    const e = s.match(/^(-?[\d.]+)e([+-]?\d+)$/);
    return (e ? e[1] + '·10^' + Number(e[2]) : s).replace('.', ',').replace(/^-/, '−');
};
const text2 = s => s.replace(/(\d)\.(\d)/g, '$1,$2');
// Facit med ±1 i sista siffran, utan flyttalsbrus
function granne(v, n) {
    const m = String(v).match(/^(-?[\d.]+)(e[+-]?\d+)?$/);
    const dec = (m[1].split('.')[1] || '').length;
    return Number((parseFloat(m[1]) + n * Math.pow(10, -dec)).toFixed(dec) + (m[2] || ''));
}

// Olika sätt att skriva samma tal. ensam: rutan har ett enda tal som svar
function skrivsatt(v, d, ensam) {
    const m = v < 0 ? '−' : '', a = Math.abs(v), t = text(a), ut = [];
    if (v < 0) ut.push('-' + t, '– ' + t, '(−' + t + ')', '− ' + t);
    ut.push(t.length && m + t.replace(',', '.'), 'x = ' + m + t, 'x=' + m + t, 'x₂ = ' + m + t);
    if (ensam) ut.push('f(3) = ' + m + t, "f'(2) = " + m + t, 'k ≈ ' + m + t);
    if (Number.isInteger(a) && a >= 1000 && a < 1e12) for (const s of [' ', '\u00a0'])
        ut.push(m + String(a).replace(/\B(?=(\d{3})+$)/g, s));
    for (const n of [2, 3, 4, 5, 6, 8, 10, 100]) {
        const z = Math.round(a * n);
        if (Math.abs(z / n - a) > 1e-12 * a || z >= 1000 || Number.isInteger(a)) continue;
        ut.push(m + z + '/' + n, m + z + ' / ' + n);
        if (z < n) continue;
        const h = Math.floor(z / n), r = z % n;
        ut.push(m + h + ' ' + r + '/' + n, 'x = ' + m + h + ' ' + r + '/' + n);
        const b = { '1/2': '½', '1/4': '¼', '3/4': '¾' }[r + '/' + n];
        if (b) ut.push(m + h + b, m + h + ' ' + b);
    }
    if (ensam && v > 0 && v < 1 && !/%|procent/i.test((d.unit || '') + (d.etikett || ''))) {
        const p = text(Number((v * 100).toPrecision(12)));
        ut.push(p + ' %', p + '%', p + '\u00a0%', p + ' procent');
    }
    if (ensam && v >= 1000 && /^10*$/.test(String(v))) ut.push('10^' + (String(v).length - 1), '10³'.replace('³', [...String(String(v).length - 1)].map(c => '⁰¹²³⁴⁵⁶⁷⁸⁹'[c]).join('')));
    return ut;
}
let provade = 0;

const fel = [];
const antal = {};
let fy = 0;

function prova(id, d, u) {
    const kurs = id.split('-')[0];
    const namn = id + (d.del ? ' ' + d.del : '') + (d.etikett ? ' (' + d.etikett + ')' : '');
    const larm = t => fel.push(namn + ': ' + t);
    const exakt = d.exakt === true;
    if (typeof d.value === 'number') {
        const dom = t => {
            const k = K.checkAnswer(t, d), s = S.checkAnswer(t, d);
            if (k !== s) larm('sidorna dömer olika för "' + t + '": katalogen ' + k + ', Slumpa uppgifter ' + s);
            return k;
        };
        const f = text(d.value);
        if (dom(f) !== 'correct') larm('facit ' + f + ' ger ' + dom(f));
        if (dom(f + ' ' + (d.unit || '')) !== 'correct') larm('facit med enhet, "' + f + ' ' + d.unit + '", underkänns');
        // Ett svar med π eller rottecken har inget färdigt tal i svarsraden
        const svarsrad = E.svarsrad(u.solution || '', d.del || '');
        const rad = /\\pi|\\sqrt|\\ln|\\lg/.test(svarsrad) ? [] : E.talI(svarsrad).filter(v => v !== 0);
        const nara = rad.filter(v => Math.abs(Math.abs(v) - Math.abs(d.value)) <= Math.abs(d.value) * 0.05);
        if (nara.length && !nara.some(v => dom(text(Number(v.toPrecision(12)))) === 'correct'
            || (d.ignoreSign || Math.sign(v) !== Math.sign(d.value)) && dom(text(Number((-v).toPrecision(12)))) === 'correct'))
            larm('svarsradens värde ' + nara.map(text).join(' / ') + ' underkänns, facit ' + f);
        for (const t of skrivsatt(d.value, d, true)) { provade++; if (dom(t) !== 'correct') larm('"' + t + '" ger ' + dom(t) + ', facit ' + f); }
        if (exakt) for (const n of [-1, 1]) {
            const g = granne(d.value, n);
            // Facit för ett rottecken har så många decimaler att grannen är samma tal i praktiken
            if (Math.abs(g - d.value) <= 1e-10 * Math.abs(d.value)) continue;
            if (/^kr\b/.test(d.unit || '') && !Number.isInteger(d.value) && Number.isInteger(g)) continue;   // avrundat till hela kronor
            if (dom(text(g)) === 'correct') larm('exakt svar ' + f + ' men ' + text(g) + ' godkänns');
        }
    } else if (Array.isArray(d.values)) {
        const ihop = d.values.map(text);
        if (K.checkDelsvarMangd(ihop, d).r !== 'correct') larm('lösningarna ' + ihop.join(' och ') + ' underkänns (katalogen)');
        if (S.checkDelsvarMangd(ihop.join(' och '), d) !== 'correct') larm('lösningarna ' + ihop.join(' och ') + ' underkänns (Slumpa uppgifter)');
        const flera = [ihop.join(' och '), ihop.join('; '), ihop.map((t, i) => 'x' + '₁₂₃₄₅₆₇₈'[i] + ' = ' + t).join(', ')];
        d.values.forEach((v, i) => skrivsatt(v, d, false).forEach(t => { const c = ihop.slice(); c[i] = t; flera.push(c.join(' och ')); }));
        if (d.values.length === 2 && d.values[0] === -d.values[1]) skrivsatt(Math.abs(d.values[0]), d, false).filter(t => !/=/.test(t)).forEach(t => flera.push('±' + t, 'x = ± ' + t));
        for (const t of flera) {
            provade++;
            const k = K.checkDelsvarMangd([t], d).r, s = S.checkDelsvarMangd(t, d);
            if (k !== 'correct' || s !== 'correct') larm('"' + t + '" ger ' + k + ' (katalogen) och ' + s + ' (Slumpa uppgifter)');
        }
        if (exakt) d.values.forEach((v, i) => [-1, 1].forEach(n => {
            const g = granne(v, n);
            if (d.values.includes(g)) return;
            const f = ihop.slice(); f[i] = text(g);
            if (K.checkDelsvarMangd(f, d).r === 'correct' || S.checkDelsvarMangd(f.join(' och '), d) === 'correct')
                larm('exakta lösningar ' + ihop.join(' och ') + ' men ' + f.join(' och ') + ' godkänns');
        }));
    } else if (Array.isArray(d.tupler)) {
        const platt = [].concat(...d.tupler);
        if (K.checkTupler(platt.map(text), d).r !== 'correct') larm('paren ' + JSON.stringify(d.tupler) + ' underkänns');
        platt.forEach((v, i) => skrivsatt(v, d, false).forEach(t => {
            const c = platt.map(text); c[i] = t; provade++;
            if (K.checkTupler(c, d).r !== 'correct') larm('"' + c.join(' ; ') + '" underkänns, facit ' + JSON.stringify(d.tupler));
        }));
        if (exakt) platt.forEach((v, i) => {
            const f = platt.slice(); f[i] = granne(v, 1);
            if (d.tupler.some(t => t.every((x, c) => x === f[Math.floor(i / t.length) * t.length + c]))) return;
            if (K.checkTupler(f.map(text), d).r === 'correct') larm('exakta par ' + JSON.stringify(d.tupler) + ' men ' + JSON.stringify(f) + ' godkänns');
        });
    } else if (d.olikhet) {
        const f = d.olikhet.replace(/(\d)\.(\d)/g, '$1,$2');
        if (K.checkOlikhet([f], d).r !== 'correct') larm('olikheten ' + f + ' underkänns');
        const o = [f.replace(/-/g, '−'), f.replace(/</g, ' < ').replace(/< +=/g, '<='), f.replace(/<=/g, '≤').replace(/>=/g, '≥')];
        const dubbel = f.match(/^\s*(\S+)\s*(<=?)\s*(\w+)\s*(<=?)\s*(\S+)\s*$/);
        if (dubbel) o.push(dubbel[3] + ' ' + dubbel[2].replace('<', '>') + ' ' + dubbel[1] + ' och ' + dubbel[3] + ' ' + dubbel[4] + ' ' + dubbel[5],
            dubbel[5] + ' ' + dubbel[4].replace('<', '>') + ' ' + dubbel[3] + ' ' + dubbel[2].replace('<', '>') + ' ' + dubbel[1]);
        d.olikhet.replace(/-?\d+(?:\.\d+)?/g, (t, plats) => skrivsatt(Number(t), d, false).filter(x => !/=|\(/.test(x))
            .forEach(x => o.push(text2(d.olikhet.slice(0, plats)) + x + text2(d.olikhet.slice(plats + t.length)))));
        for (const t of o) { provade++; if (K.checkOlikhet([t], d).r !== 'correct') larm('"' + t + '" ger ' + K.checkOlikhet([t], d).r + ', facit ' + f); }
        if (exakt) {
            const fler = d.olikhet.replace(/-?\d+(?:\.\d+)?/, t => String(granne(Number(t), 1)));
            if (K.checkOlikhet([fler], d).r === 'correct') larm('exakt olikhet ' + f + ' men ' + fler + ' godkänns');
        }
    } else return null;
    if (lista && exakt) console.log(namn + ': ' + E.facit(d).map(text).join(' ; ') + ' ' + (d.unit || ''));
    const a = antal[kurs] = antal[kurs] || { uppgifter: 0, exakta: 0, svarExakt: 0, svarTolerant: 0 };
    a[exakt ? 'svarExakt' : 'svarTolerant']++;
    return exakt;
}

for (const id in OVN) {
    if (valda.length && !valda.includes(id)) continue;
    OVN[id].forEach((u, i) => {
        const former = [['', u]].concat(Object.keys(u.varianter || {}).map(n => [n, Object.assign({}, u, u.varianter[n])]));
        for (const [n, q] of former) {
            if (Array.isArray(q.choices)) continue;
            const namn = id + ':' + (i + 1) + (n ? '/' + n : '');
            if (/^fy/.test(id)) {
                for (const d of (q.delsvar && q.delsvar.length ? q.delsvar : q.answer ? [q.answer] : [])) {
                    if ('exakt' in d) fel.push(namn + ': fysiken ska inte ha exakt i data');
                    if (typeof d.value !== 'number' || d.value === 0) continue;
                    fy++;
                    const t = typeof d.tol === 'number' ? d.tol : 0.02;
                    const v = text(Number((d.value * (1 + t * 0.9)).toPrecision(8)));
                    if (K.checkAnswer(v, d) !== 'correct' || S.checkAnswer(v, d) !== 'correct') fel.push(namn + ': fysikens marginal gäller inte, ' + v + ' underkänns');
                }
                continue;
            }
            const k = E.klassa(q);
            const svar = k.delsvar && k.delsvar.length ? k.delsvar : k.answer ? [k.answer] : [];
            const domar = svar.map(d => prova(namn, d, q)).filter(x => x !== null);
            if (!domar.length || n) continue;
            const a = antal[id.split('-')[0]];
            a.uppgifter++;
            if (domar.every(Boolean)) a.exakta++;
            else if (domar.some(Boolean)) a.delvis = (a.delvis || 0) + 1;
        }
    });
}

console.log('Kurs     uppgifter  alla svar exakta  delvis exakta  |  svarsfält exakta  med marginal (programvarianter medräknade)');
for (const k in antal) {
    const a = antal[k];
    console.log(k.padEnd(9) + String(a.uppgifter).padStart(9) + String(a.exakta).padStart(18) + String(a.delvis || 0).padStart(15)
        + '  |' + String(a.svarExakt).padStart(18) + String(a.svarTolerant).padStart(14));
}
console.log('Fysik: ' + fy + ' svar rättas med marginal som förut');
if (fel.length) {
    console.error('\n' + fel.length + ' fel:');
    for (const f of fel) console.error('  ' + f);
    process.exit(1);
}
console.log(provade + ' skrivsätt av rätta svar prövade');
console.log('OK: rättningen håller för varje uppgift');
