// Skriver hjälpmedelsmarkeringen i alla matematikuppgifter:
//   data/ovningar.js     hjalpmedel: 'utan' | 'räknare' | 'geogebra' | 'kalkylblad'
//                        (raden direkt efter level:)
//   data/teori/ma*.md    hjälpmedel: utan | räknare | geogebra
//                        (raden direkt efter ::: exempel "…")
//
// Som standard får bara uppgifter UTAN markering ett förslag ur
// kriterier.js, så att en markering som rättats för hand aldrig skrivs
// över. --om klassar om allt (bara för att kalibrera om kriterierna).
// --torr skriver ingenting utan visar bara vad som skulle ändras.
//
//   node .claude/hjalpmedel/stampla.js [--om] [--torr]

'use strict';
const fs = require('fs');
const path = require('path');
const { klassa, TYPER } = require('./kriterier');
const { ROT, lasOvningar, lasExempel, exempelFiler } = require('./las');

const OM = process.argv.includes('--om');
const TORR = process.argv.includes('--torr');

// --karta <fil>: JSON med markeringar som redan är avgjorda någon annanstans
// (till exempel i en annan arbetskatalog), { ovn: {nyckel: typ}, ex: {…} }.
// Nycklarna byggs av kartnyckel() nedan. Det som inte finns i kartan
// klassas som vanligt.
const kIx = process.argv.indexOf('--karta');
const KARTA = kIx > 0 ? JSON.parse(fs.readFileSync(process.argv[kIx + 1], 'utf8')) : { ovn: {}, ex: {} };
function kartnyckelOvn(o) { return o.id + '\u0000' + String(o.uppgift.question).trim(); }
function kartnyckelEx(e, nr) { return e.fil + '\u0000' + e.titel.trim() + '\u0000' + nr; }
function forslagOvn(o) { return KARTA.ovn[kartnyckelOvn(o)] || klassa(o.fraga, o.losning).typ; }

// ── Övningarna ─────────────────────────────────────────────────────────
function stamplaOvningar() {
    const fil = path.join(ROT, 'data', 'ovningar.js');
    let src = fs.readFileSync(fil, 'utf8');
    const nl = /\r\n/.test(src.slice(0, 5000)) ? '\r\n' : '\n';
    const ovn = lasOvningar();
    const perId = {};
    for (const o of ovn) (perId[o.id] = perId[o.id] || []).push(o);

    // Varje avsnitts lista i källan: från "'id': [" till nästa nyckel på
    // samma indrag. Inom listan står varje uppgift med "level: N," på en
    // egen rad, i samma ordning som i arrayen.
    const nyckelRe = /^ {0,4}'([a-z0-9.\-]+)': \[/gm;
    const starter = [];
    let m;
    while ((m = nyckelRe.exec(src))) starter.push({ id: m[1], pos: m.index });
    starter.push({ id: null, pos: src.length });

    const bitar = [];
    let senast = 0, nya = 0, andrade = 0;
    for (let k = 0; k < starter.length - 1; k++) {
        const { id, pos } = starter[k];
        const lista = perId[id];
        if (!lista) continue;
        const slut = starter[k + 1].pos;
        let del = src.slice(pos, slut);
        const levelRe = /^( +)level: *[123],[^\r\n]*\r?\n(?:\1hjalpmedel: *'([^']*)',[^\r\n]*\r?\n)?/gm;
        let i = 0;
        del = del.replace(levelRe, (hel, indrag, gammal) => {
            const o = lista[i++];
            if (!o) return hel;
            let typ = gammal;
            if (!gammal || OM) typ = forslagOvn(o);
            if (!gammal) nya++; else if (typ !== gammal) andrade++;
            const levelRad = hel.split(/\r?\n/)[0];
            return levelRad + nl + indrag + "hjalpmedel: '" + typ + "'," + nl;
        });
        if (i !== lista.length) {
            throw new Error(id + ': hittade ' + i + ' level-rader men listan har ' + lista.length + ' uppgifter');
        }
        bitar.push(src.slice(senast, pos), del);
        senast = slut;
    }
    bitar.push(src.slice(senast));
    const ut = bitar.join('');
    if (!TORR && ut !== src) fs.writeFileSync(fil, ut);
    console.log('Övningar: ' + nya + ' nya markeringar' + (OM ? ', ' + andrade + ' ändrade' : '') + (TORR ? ' (torrkörning)' : ''));
}

// ── Exemplen i teorin ──────────────────────────────────────────────────
function stamplaExempel() {
    let nya = 0, andrade = 0, filer = 0;
    for (const fil of exempelFiler()) {
        const src = fs.readFileSync(fil, 'utf8');
        const nl = /\r\n/.test(src) ? '\r\n' : '\n';
        const rader = src.split(/\r?\n/);
        const ex = lasExempel(fil);
        const sett = {};
        ex.forEach(e => { const t = e.titel.trim(); e.nr = sett[t] = (sett[t] || 0) + 1; });
        // Bakifrån, så att radnumren håller när rader läggs till.
        for (const e of ex.slice().reverse()) {
            const fran = KARTA.ex[kartnyckelEx(e, e.nr)] || klassa(e.fraga, e.losning).typ;
            const typ = (!e.markering || OM) ? fran : e.markering;
            if (!e.markering) { rader.splice(e.rad, 0, 'hjälpmedel: ' + typ); nya++; }
            else if (typ !== e.markering) { rader[e.rad] = 'hjälpmedel: ' + typ; andrade++; }
        }
        const ut = rader.join(nl);
        if (ut !== src) { filer++; if (!TORR) fs.writeFileSync(fil, ut); }
    }
    console.log('Exempel: ' + nya + ' nya markeringar' + (OM ? ', ' + andrade + ' ändrade' : '') + ' i ' + filer + ' filer' + (TORR ? ' (torrkörning)' : ''));
}

// --skriv-karta <fil>: skriver de befintliga markeringarna som en karta
// (för --karta i en annan arbetskatalog) och ändrar ingenting.
const sIx = process.argv.indexOf('--skriv-karta');
if (sIx > 0) {
    const k = { ovn: {}, ex: {} };
    for (const o of lasOvningar()) if (o.uppgift.hjalpmedel) k.ovn[kartnyckelOvn(o)] = o.uppgift.hjalpmedel;
    for (const fil of exempelFiler()) {
        const sett = {};
        for (const e of lasExempel(fil)) {
            const t = e.titel.trim(); const nr = sett[t] = (sett[t] || 0) + 1;
            if (e.markering) k.ex[kartnyckelEx(e, nr)] = e.markering;
        }
    }
    fs.writeFileSync(process.argv[sIx + 1], JSON.stringify(k));
    console.log('Karta: ' + Object.keys(k.ovn).length + ' övningar, ' + Object.keys(k.ex).length + ' exempel');
} else {
    if (!TYPER.includes('räknare')) throw new Error('kriterier.js: oväntade typer');
    stamplaOvningar();
    stamplaExempel();
}
