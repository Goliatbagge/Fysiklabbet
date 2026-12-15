#!/usr/bin/env node
// Delar upp katalogens innehåll i en fil per avsnitt (infört 2026-12-15).
//
// Katalogen laddade tidigare HELA data/ovningar.js, data/teori/bundle.js och
// data/exittickets.js (28 MB) innan något visades, även för den som bara
// skulle läsa ett avsnitt. Nu hämtar avsnitt-laddare.js i stället
// data/delar/<id>.js för det avsnitt som öppnas.
//
// KÄLLORNA ÄR OFÖRÄNDRADE: redigera data/ovningar.js, data/exittickets.js
// och data/teori/*.md som vanligt. Den här filen skriver:
//   data/delar/<id>.js    AVSNITT_DEL('<id>', { t: teori-md, o: övningar, e: exit tickets })
//   data/delar/index.js   window.AVSNITT_DELAR: det katalogen behöver veta om
//                         avsnitt som INTE är laddade
//
// Kör:  node data/build-delar.js            (görs också av data/teori/build.js)
//       node data/build-delar.js --kolla    skriver inget, fel om något är inaktuellt
// Glöms den bygger .github/workflows/bygg-delar.yml om efter pushen.

const fs = require('fs');
const path = require('path');
const vm = require('vm');

const DATA = __dirname;
const UT = path.join(DATA, 'delar');
const KOLLA = process.argv.includes('--kolla');

const ctx = { console };
ctx.window = ctx;
vm.createContext(ctx);
for (const f of ['ovningar.js', 'teori/bundle.js', 'exittickets.js']) {
    vm.runInContext(fs.readFileSync(path.join(DATA, f), 'utf8').replace(/\r\n?/g, '\n'), ctx, { filename: f });
}
const { TEORI, OVNINGAR, EXITTICKETS } = ctx;

const js = JSON.stringify;

const filer = {};
const rader = [];
const idn = [...new Set([...Object.keys(TEORI), ...Object.keys(OVNINGAR), ...Object.keys(EXITTICKETS)])].sort();
for (const id of idn) {
    if (!/^[a-z0-9]+-\d+\.(\d+|[A-Z])$/.test(id)) throw new Error('Oväntat avsnitts-id: ' + id);
    const del = {};
    const info = {};
    if (TEORI[id] !== undefined) {
        del.t = TEORI[id];
        // s: genomgången har en sammanfattningsruta (kortet Sammanfattningar i K.S)
        if (/^:::\s*sammanfattning\b/m.test(del.t)) info.s = 1;
        // p: scenfiler utöver handskrift.js som genomgångens pennlösningar behöver
        const p = [...new Set([...del.t.matchAll(/^\s*typ:\s*(ma[12]a)-/gm)].map(m => m[1]))].sort();
        if (p.length) info.p = p;
    }
    if (OVNINGAR[id] !== undefined) del.o = OVNINGAR[id];
    if (EXITTICKETS[id] !== undefined) del.e = EXITTICKETS[id];
    filer[id + '.js'] = 'AVSNITT_DEL(' + js(id) + ',{\n' +
        Object.keys(del).map(k => k + ':' + js(del[k])).join(',\n') + '\n});\n';
    rader.push('  ' + js(id) + ': ' + js(info));
}
filer['index.js'] = '/* GENERERAD av data/build-delar.js. Redigera inte. */\n' +
    'window.AVSNITT_DELAR = {\n' + rader.join(',\n') + '\n};\n';

const finns = fs.existsSync(UT) ? fs.readdirSync(UT) : [];
let andrade = 0;
for (const namn in filer) {
    const p = path.join(UT, namn);
    const gammal = finns.includes(namn) ? fs.readFileSync(p, 'utf8').replace(/\r\n/g, '\n') : null;
    if (gammal === filer[namn]) continue;
    andrade++;
    if (KOLLA) { console.log('Inaktuell: data/delar/' + namn); continue; }
    fs.mkdirSync(UT, { recursive: true });
    fs.writeFileSync(p, filer[namn]);
}
for (const namn of finns) {
    if (filer[namn]) continue;
    andrade++;
    if (KOLLA) console.log('Överflödig: data/delar/' + namn);
    else fs.unlinkSync(path.join(UT, namn));
}
if (KOLLA) {
    if (andrade) { console.log('Kör node data/build-delar.js (' + andrade + ' filer).'); process.exit(1); }
    console.log('OK: data/delar/ är i takt med källorna (' + idn.length + ' avsnitt).');
} else {
    console.log('data/delar/: ' + idn.length + ' avsnitt, ' + andrade + ' filer ändrade.');
}
