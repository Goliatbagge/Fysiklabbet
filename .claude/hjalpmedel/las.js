// Läser alla matematikuppgifter som ska ha en hjälpmedelsmarkering:
// övningarna i data/ovningar.js (avsnitt ma*) och exemplen i
// data/teori/ma*.md. Delas av stampla.js och verify-hjalpmedel.js.

'use strict';
const fs = require('fs');
const path = require('path');

const ROT = path.join(__dirname, '..', '..');
const ARMATTE = id => /^ma/.test(id);

function lasOvningar() {
    global.window = global.window || {};
    const fil = path.join(ROT, 'data', 'ovningar.js');
    delete require.cache[require.resolve(fil)];
    window.I18N = undefined;
    require(fil);
    const ut = [];
    for (const [id, lista] of Object.entries(window.OVNINGAR)) {
        if (!ARMATTE(id) || !Array.isArray(lista)) continue;
        lista.forEach((u, i) => ut.push({
            id, i, uppgift: u,
            fraga: u.question + '\n' + (u.choices || []).join('\n'),
            losning: u.solution || '',
        }));
    }
    return ut;
}

// Exempelblocken i en md-fil, med radnummer för öppningsraden och den
// befintliga hjälpmedelsraden (om den finns).
function lasExempel(fil) {
    const rader = fs.readFileSync(fil, 'utf8').split(/\r?\n/);
    const ut = [];
    for (let i = 0; i < rader.length; i++) {
        if (!/^:::\s*exempel\b/i.test(rader[i])) continue;
        let djup = 1, j = i + 1;
        const inne = [];
        for (; j < rader.length; j++) {
            if (/^:::\s*\S/.test(rader[j])) djup++;
            else if (/^:::\s*$/.test(rader[j])) { djup--; if (djup === 0) break; }
            inne.push(rader[j]);
        }
        const text = inne.join('\n');
        const losStart = text.search(/^:::\s*(handskrift|textlosning)/m);
        const fraga = losStart >= 0 ? text.slice(0, losStart) : text;
        const tl = text.match(/^:::\s*textlosning\s*$([\s\S]*?)^:::\s*$/m);
        const markRad = /^hjälpmedel:\s*(\S+)\s*$/i.exec(rader[i + 1] || '');
        ut.push({
            fil: path.basename(fil), rad: i + 1, titel: rader[i],
            fraga: fraga.replace(/^hjälpmedel:.*$/im, ''),
            losning: tl ? tl[1] : '',
            markering: markRad ? markRad[1].toLowerCase() : null,
        });
        i = j;
    }
    return ut;
}

function exempelFiler() {
    const dir = path.join(ROT, 'data', 'teori');
    return fs.readdirSync(dir).filter(f => /^ma.*\.md$/.test(f)).map(f => path.join(dir, f));
}

module.exports = { ROT, lasOvningar, lasExempel, exempelFiler };
