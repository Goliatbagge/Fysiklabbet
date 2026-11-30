// Verifierar uppgiftsbanken (data/uppgiftsbank.js) som verktyget
// Slumpa uppgifter (slumpa-uppgifter.html) slumpar ur.
//
//   node .claude/verify-uppgiftsbank.js
//
// Fel:     två övningar med samma id, ett id som inte går att läsa
//          tillbaka (lasId), en övning utan giltig nivå (level 1–3).
// Varning: övningar som inte hör till någon kurs i katalogen och därför
//          aldrig kan slumpas fram (avsnittet saknas i data/katalog.js,
//          eller kursen är dold).

const path = require('path');
const ROT = path.join(__dirname, '..');
global.window = globalThis;
require(path.join(ROT, 'data/katalog.js'));
require(path.join(ROT, 'data/ovningar.js'));
const UB = require(path.join(ROT, 'data/uppgiftsbank.js'));

const bank = UB.bygg();
let fel = 0;

const sett = new Set();
for (const u of bank.uppgifter) {
    if (sett.has(u.id)) { console.log('FEL  dubblett: ' + u.id); fel++; }
    sett.add(u.id);
    const l = UB.lasId(u.id);
    if (!l || l.avsnitt !== u.avsnitt || l.niva !== u.niva || l.nr !== u.nr) {
        console.log('FEL  id går inte att läsa tillbaka: ' + u.id); fel++;
    }
}
let antalOv = 0;
for (const [avsnitt, lista] of Object.entries(window.OVNINGAR)) {
    lista.forEach((u, i) => {
        antalOv++;
        if (![1, 2, 3].includes(u && u.level)) {
            console.log('FEL  ' + avsnitt + ' övning ' + (i + 1) + ' saknar giltig nivå (level 1, 2 eller 3)'); fel++;
        }
    });
}

const forlorade = {};
for (const u of bank.uppgifter) if (!u.kurser.length) forlorade[u.avsnitt] = (forlorade[u.avsnitt] || 0) + 1;
for (const [a, n] of Object.entries(forlorade)) {
    console.log('VARNING  ' + a + ': ' + n + ' övningar hör inte till någon kurs i katalogen och kan inte slumpas fram');
}

console.log('\n' + bank.uppgifter.length + ' av ' + antalOv + ' övningar har id, i ' + bank.kurser.length + ' kurser.');
for (const k of bank.kurser) {
    const per = { 1: 0, 2: 0, 3: 0 };
    const ids = new Set();
    for (const kap of k.kapitel) for (const a of kap.avsnitt) for (const u of a.uppgifter) {
        if (!ids.has(u.id)) { ids.add(u.id); per[u.niva]++; }
    }
    console.log('  ' + k.kod.padEnd(5) + String(ids.size).padStart(5) + '  (Grund ' + per[1] + ', Mellan ' + per[2] + ', Avancerad ' + per[3] + ')');
}
if (fel) { console.log('\n' + fel + ' fel.'); process.exit(1); }
console.log('\nUppgiftsbanken OK.');
