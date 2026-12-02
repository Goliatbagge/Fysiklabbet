// Verifierar hjälpmedelsmarkeringen i matematiken (KÖR FÖRE COMMIT vid nya
// eller ändrade matematikövningar och exempel!).
//
//   - Varje övning i data/ovningar.js under ett ma*-avsnitt har
//     hjalpmedel: 'utan' | 'räknare' | 'geogebra' | 'kalkylblad'.
//   - Varje ::: exempel i data/teori/ma*.md har raden
//     "hjälpmedel: utan|räknare|geogebra|kalkylblad" direkt efter öppningsraden.
//   - Ingen markering säger emot frågan: står det "utan räknare" i frågan
//     ska markeringen vara utan, och kräver frågan GeoGebra eller ett
//     digitalt verktyg får den inte vara utan.
//
// Saknas markeringar: kör  node .claude/hjalpmedel/stampla.js  (ger förslag
// ur kriterierna i .claude/hjalpmedel/KRITERIER.md) och granska förslagen.
//
//   node .claude/verify-hjalpmedel.js              fel och sammanställning
//   node .claude/verify-hjalpmedel.js --avvikelser  även uppgifter där
//                                                   markeringen skiljer sig
//                                                   från kriteriernas förslag

'use strict';
const path = require('path');
const { klassa, TYPER, tvatta, verktygsfraga } = require('./hjalpmedel/kriterier');
const { lasOvningar, lasExempel, exempelFiler } = require('./hjalpmedel/las');

const AVV = process.argv.includes('--avvikelser');
const fel = [];
const avvikelser = [];
const antal = { utan: 0, 'räknare': 0, geogebra: 0, kalkylblad: 0 };

function motsager(typ, fraga) {
    const f = tvatta(fraga);   // "grafen är ritad med ett digitalt hjälpmedel" räknas inte
    if (/utan (räknare|miniräknare|digitala verktyg|digitalt verktyg|hjälpmedel)/i.test(f) && typ !== 'utan')
        return 'frågan säger "utan räknare" men markeringen är ' + typ;
    // En kunskapsfråga OM verktyget ("Hur skrivs 7,5 i GeoGebra?") löses
    // utan hjälpmedel och säger alltså inte emot markeringen utan.
    if (/(använd|med) (ett |en )?(digital[at]? (verktyg|hjälpmedel)|grafritande|geogebra)/i.test(f) && typ === 'utan' &&
        !verktygsfraga(f))
        return 'frågan kräver ett digitalt verktyg men markeringen är utan';
    return null;
}

for (const o of lasOvningar()) {
    const namn = o.id + ' uppgift ' + (o.i + 1);
    const typ = o.uppgift.hjalpmedel;
    if (!typ) { fel.push(namn + ': saknar hjalpmedel'); continue; }
    if (!TYPER.includes(typ)) { fel.push(namn + ": okänt värde hjalpmedel: '" + typ + "'"); continue; }
    antal[typ]++;
    const m = motsager(typ, o.fraga);
    if (m) fel.push(namn + ': ' + m);
    if (AVV) { const k = klassa(o.fraga, o.losning); if (k.typ !== typ) avvikelser.push(namn + ': ' + typ + ' (kriterierna: ' + k.typ + ', ' + k.skal + ')'); }
}

for (const fil of exempelFiler()) {
    for (const e of lasExempel(fil)) {
        const namn = e.fil + ':' + e.rad;
        if (!e.markering) { fel.push(namn + ': exemplet saknar raden "hjälpmedel: …" direkt efter ::: exempel'); continue; }
        if (!TYPER.includes(e.markering)) { fel.push(namn + ': okänt värde "hjälpmedel: ' + e.markering + '"'); continue; }
        antal[e.markering]++;
        const m = motsager(e.markering, e.fraga);
        if (m) fel.push(namn + ': ' + m);
        if (AVV) { const k = klassa(e.fraga, e.losning); if (k.typ !== e.markering) avvikelser.push(namn + ': ' + e.markering + ' (kriterierna: ' + k.typ + ', ' + k.skal + ')'); }
    }
}

console.log('Hjälpmedel: ' + antal.utan + ' utan räknare, ' + antal['räknare'] + ' med räknare, ' + antal.geogebra + ' med GeoGebra, ' + antal.kalkylblad + ' med kalkylblad');
if (AVV) {
    console.log('\nAvvikelser från kriteriernas förslag (' + avvikelser.length + '), handrättade markeringar är väntade här:');
    for (const a of avvikelser) console.log('  ' + a);
}
if (fel.length) {
    console.log('\n' + fel.length + ' fel:');
    for (const f of fel.slice(0, 60)) console.log('  ' + f);
    if (fel.length > 60) console.log('  … och ' + (fel.length - 60) + ' till');
    console.log('\nSaknas markeringar: node .claude/hjalpmedel/stampla.js');
    process.exit(1);
}
console.log('OK');
