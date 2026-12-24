#!/usr/bin/env node
// Verifierar att SVARSFÄLTEN i data/ovningar.js passar frågan.
//
//   node .claude/verify-svarsfalt.js
//
// Bakgrund (påpekat 2026-12-03): ma1c-1.6 Avancerad 5 frågade "Bestäm alla
// par av positiva heltal a och b …", men sidan visade bara en ruta för a och
// en för b. Eleven kunde inte svara på frågan som den var ställd, och de två
// rutorna avslöjade dessutom att det bara finns ett par. Samma fel fanns i
// ett tjugotal uppgifter till: "Bestäm alla värden på a" med en enda ruta,
// "Ange alla lösningar" med en ruta per lösning (α₁ och α₂), och "alla
// möjliga värden på p och q" där p och q rättades var för sig, så att
// felaktiga kombinationer räknades som rätt.
//
// Regeln: svarsfälten ska gå att fylla i med exakt det frågan ber om, och
// får aldrig avslöja hur många lösningar det finns.
//   - Flera (eller okänt antal) värden på EN storhet → values: [...]
//     (en ruta från början, eleven lägger själv till fler).
//   - Par, tripler … av värden som hör ihop → tupler: [[…], …] med
//     etiketter: [...] (en rad med en ruta per tal, eleven lägger själv
//     till rader).
//   - Ett intervall eller en olikhet som svar → olikhet: '…'.
//
// FEL (exit 1):
//   - frågan ber om par/tripler eller "alla (möjliga) värden på X och Y",
//     men deluppgiften saknar tupler
//   - frågan ber om alla lösningar/värden ("bestäm alla", "ange samtliga",
//     "för vilka värden", "vilka tal kan") men fältet är ett enda value
//     eller ett answer utan delsvar
//   - flera value-fält i samma deluppgift med etiketter som numrerar
//     lösningar (x₁, x₂, α_1, "första lösningen") — det avslöjar antalet
//   - en tupler-post utan etiketter, eller med tupler av fel längd
//   - en deluppgift (a, b, c …) saknar ruta i delsvar (påpekat 2026-12-15,
//     drygt 60 uppgifter). En deluppgift som besvaras i ord ("Visa att",
//     "Förklara") får { del: 'a' }.
//
//   - svarsmarginalen tol är större än 5 % utan att uppgiften står i
//     STOR_MARGINAL. tol är RELATIV: 0.02 = 2 %, tol: 1 på svaret 120
//     godkänner allt mellan 0 och 240. Felet fanns i drygt 200 svar
//     (upptäckt 2026-12-22), eftersom marginalen skrivits som ett antal
//     enheter. Större marginal än 5 % är bara för svar som läses av ur en
//     graf, bestäms ur mätvärden eller uppskattas.
//
// Frågor som uttryckligen ber om ETT tal ("ange det minsta av dem som
// ditt numeriska svar", "Svara med det största värdet") och intervall
// besvarade med två fält (minsta/största) godkänns. Medvetna undantag
// ligger i UNDANTAG med motivering, och listan ska bara krympa.

const path = require('path');
global.window = {};
require(path.resolve(process.argv[2] || path.join(__dirname, '..', 'data', 'ovningar.js')));
const O = window.OVNINGAR;

// 'avsnitt:uppgiftsnummer' (1-baserat) → varför fältet ändå är rätt
const UNDANTAG = {
    'ma1c-4.3:22': 'c) svaras med gränsen i ett fält märkt "k större än", lösningen är −2 < k < 0',
    'ma3c-4.4:22': 'b) fältet är gränsen, märkt "a ska vara mindre än"; om gränsen själv ingår avgörs i lösningen',
    'ma4-1.3:7': 'samtliga lösningar ges som en serie, fältet har enheten "° + n · 180°"',
    'ma4-1.3:11': 'samtliga lösningar ges som en serie, fältet har enheten "° + n · 60°"',
    'ma4-1.3:10': 'lösningarna ges som ± och serie i fältets etikett och enhet',
    'ma4-1.3:14': 'b) lösningarna ges som ± och serie i fältets etikett och enhet',
    'ma4-1.10:22': 'b) fältet rättar c, lösningsserien besvaras i lösningen',
    'ma4-2.14:19': 'c) fältet är gränsen, märkt "F ska vara mindre än"',
    'ma4-2.14:20': 'fältet rättar ett bestämt värde på c; resten besvaras i ord',
};

// "Bestäm alla värden på a", "Ange samtliga lösningar", "För vilka värden
// på k …", "Vilka tal kan x vara?". Ordet efter alla/samtliga måste vara ett
// som betyder lösningar, så att "summan av alla koefficienterna" och "med
// hjälp av alla mätvärden" inte räknas.
const MANGA = /\b(bestäm|ange|hitta|finn|undersök)\b[^.?]{0,40}\b(alla|samtliga)( möjliga)? (lösningar|lösningarna|värden|heltal|tal|punkter|punkterna|rötter|rötterna|nollställen|asymptoter|positiva|negativa|reella)\b|\bför vilka (värden|heltal|tal|positiva|negativa|reella)\b|\bvilka (värden|heltal|tal) kan\b/i;
// "Bestäm alla par av …", "alla möjliga värden på A, B och C", "alla heltal a och b"
const PAR = /\b(bestäm|ange|hitta|finn)\b[^.?]{0,20}\b(alla|samtliga)\b[^.?]{0,25}\b(par|tripler|trianglar)\b|\b(bestäm|ange|hitta|finn)\b[^.?]{0,10}\b(alla|samtliga) (möjliga )?(värden på (konstanterna |talen )?|heltal )\$[^$]+\$(, \$[^$]+\$)* och \$[^$]+\$/i;
const ETT = /som ditt numeriska svar|ange (det|den) \**(minsta|största|positiva|negativa)|svara med det (största|minsta)/i;
// Etiketter som numrerar lösningar till samma ekvation: x₁ och x₂, α_1 och α_2
const bas = e => (e || '').replace(/\$/g, '').replace(/\\?_\{?\w+\}?|[₀-₉]/g, '').replace(/[=\s]|\\approx/g, '');
const numrerad = ds => ds.length >= 2 && ds.every(d => /_\{?[0-9]\}?|[₁-₉]/.test(d.etikett || ''))
    && new Set(ds.map(d => bas(d.etikett))).size === 1;

// Frågetexten som hör till deluppgiften (del 'a' → texten efter "a)")
function delText(q, del) {
    if (!del) return q;
    const m = q.match(new RegExp('(?:^|<br>|\\n)\\s*' + del + '\\)\\s*([\\s\\S]*?)(?=(?:<br>|\\n)\\s*[a-h]\\)|$)'));
    return m ? m[1] : q;
}

// Deluppgifternas bokstäver i frågan. Formler räknas bort, så att
// "(a + b - c)" inte läses som en deluppgift c).
function bokstaver(q) {
    const s = q.replace(/\$\$[\s\S]*?\$\$|\$[^$]*\$/g, ' § ');
    const re = /(?:^|<br>|&emsp;|\s|\*)([a-h])\)/g;
    const ut = [];
    let m;
    while ((m = re.exec(s))) if (m[1] === 'abcdefgh'[ut.length]) ut.push(m[1]);
    return ut.length > 1 ? ut : [];
}

// Uppgifter där en marginal över 5 % är motiverad: avläsning ur graf,
// bestämning ur mätvärden eller uppskattning. Granskade en och en 2026-12-22.
// Lägg bara till en uppgift där två noggranna elever kan få olika svar.
const MAX_MARGINAL = 0.05;
const STOR_MARGINAL = new Set([
    'fy1-1.2:17', 'fy1-1.2:18', 'fy1-2.3:17', 'fy1-2.3:19', 'fy1-2.5:19',
    'fy1-2.6:15', 'fy1-3.2:21', 'fy1-3.4:18', 'fy1-3.6:23', 'fy1-3.7:19',
    'fy1-4.4:13', 'fy1-4.4:18', 'fy1-4.7:18', 'fy1-5.7:20', 'fy1-6.2:17',
    'fy1-6.4:13', 'fy1-7.6:17', 'fy1-7.3:19', 'fy1-7.4:22', 'fy1-7.8:21',
    'fy1-7.13:22', 'fy1-9.1:23', 'fy1-9.2:18', 'fy1-9.2:22', 'fy1-9.5:15',
    'fy2-1.6:19', 'fy2-1.7:18', 'fy2-1.9:13', 'fy2-1.9:18', 'fy2-2.2:18',
    'fy2-2.2:20', 'fy2-2.4:17', 'fy2-2.6:22', 'fy2-2.10:20', 'fy2-2.12:19',
    'fy2-3.3:19', 'fy2-3.6:16', 'fy2-3.9:18', 'fy2-3.13:18',
    'ma3c-2.2:16', 'ma3c-2.4:11', 'fy2-5.1:18', 'fy2-5.2:19', 'fy2-5.3:18',
    'fy2-5.3:21', 'fy2-5.4:20', 'fy2-5.6:5',
]);

const fel = [];
const anvanda = new Set();
let granskade = 0;
for (const [id, list] of Object.entries(O)) {
    if (!Array.isArray(list)) continue;
    list.forEach((u, i) => {
        if (!u || !u.question || Array.isArray(u.choices)) return;
        if (!u.answer && !u.delsvar) return;
        const nyckel = id + ':' + (i + 1);
        granskade++;
        const q = u.question.replace(/<svg[\s\S]*?<\/svg>/g, ' ');
        const rapport = msg => { if (UNDANTAG[nyckel]) anvanda.add(nyckel); else fel.push(nyckel + '  ' + msg); };

        const utanRuta = bokstaver(q).filter(b => !(u.delsvar || []).some(d => d.del === b));
        if (utanRuta.length) rapport(`deluppgift ${utanRuta.join(', ')} saknar svarsruta — lägg till { del: '${utanRuta[0]}' } i delsvar`);

        // Sidan rättar bara answer.value. Med något annat händer ingenting när
        // eleven trycker på Kontrollera.
        for (const [namn, a] of [['', u.answer], ...Object.entries(u.varianter || {}).map(([p, v]) => [p, v.answer])]) {
            if (a && (a.values || a.tupler || a.olikhet || a.value === undefined)) fel.push(nyckel + (namn ? ' (' + namn + ')' : '') + '  answer saknar value och går inte att kontrollera — lägg listan i delsvar: [{ values: … }]');
        }

        if (!u.delsvar) {
            if (ETT.test(q)) return;
            if (PAR.test(q)) rapport('frågan ber om par/tripler men har bara answer — använd delsvar med tupler');
            else if (MANGA.test(q)) rapport('frågan ber om alla lösningar/värden men har ett enda answer-fält — använd values eller olikhet');
            return;
        }
        // Gruppera delsvar per deluppgift
        const grupper = {};
        u.delsvar.forEach(d => { (grupper[d.del || ''] = grupper[d.del || ''] || []).push(d); });
        for (const [del, ds] of Object.entries(grupper)) {
            const txt = delText(q, del);
            for (const d of ds) {
                if (Array.isArray(d.tupler)) {
                    if (!Array.isArray(d.etiketter) || !d.etiketter.length) rapport(`del ${del || '-'}: tupler utan etiketter`);
                    else if (d.tupler.some(t => !Array.isArray(t) || t.length !== d.etiketter.length)) rapport(`del ${del || '-'}: en tuppel har fel längd mot etiketterna`);
                }
            }
            if (ETT.test(txt)) continue;
            const harTupler = ds.some(d => Array.isArray(d.tupler));
            const harMangd = ds.some(d => Array.isArray(d.values) || d.olikhet || Array.isArray(d.tupler));
            const enkla = ds.filter(d => typeof d.value === 'number');
            // Ett fält som besvaras i ord (med etikett) bär resten av svaret
            const harOrd = ds.some(d => d.etikett && typeof d.value !== 'number' && !Array.isArray(d.values) && !d.olikhet && !Array.isArray(d.tupler));
            const numeriska = enkla.length || ds.some(d => Array.isArray(d.values));
            if (PAR.test(txt) && !harTupler && numeriska) {
                rapport(`del ${del || '-'}: frågan ber om par/tripler men fälten rättas var för sig — använd tupler`);
                continue;
            }
            if (numrerad(enkla) && /\blös|lösning|rötter|rot\b/i.test(txt)) {
                rapport(`del ${del || '-'}: numrerade lösningsfält (${enkla.map(d => d.etikett).join(', ')}) avslöjar antalet — använd values`);
                continue;
            }
            if (MANGA.test(txt) && !harMangd && !harOrd && enkla.length === 1) {
                rapport(`del ${del || '-'}: frågan ber om alla lösningar/värden men fältet "${enkla[0].etikett || ''}" tar ett enda tal — använd values eller olikhet`);
            }
        }
    });
}

// Svarsmarginalerna, även i programvarianterna (se filhuvudet).
const storaKvar = new Set();
for (const id of Object.keys(O)) {
    O[id].forEach((u, i) => {
        const nyckel = id + ':' + (i + 1);
        for (const [namn, q] of [['', u], ...Object.entries(u.varianter || {})]) {
            for (const a of [q.answer, ...(q.delsvar || [])]) {
                if (!a || !(a.tol > MAX_MARGINAL)) continue;
                if (STOR_MARGINAL.has(nyckel)) { storaKvar.add(nyckel); continue; }
                fel.push(`${nyckel}${namn ? ' (' + namn + ')' : ''}  tol ${a.tol} på svaret ${a.values || a.value} är en marginal på ±${Math.round(a.tol * 100)} % — tol är relativ, använd högst ${MAX_MARGINAL}`);
            }
        }
    });
}
for (const k of STOR_MARGINAL) if (!storaKvar.has(k)) fel.push(k + '  står i STOR_MARGINAL men behövs inte längre: ta bort den');

for (const k of Object.keys(UNDANTAG)) {
    const [id, nr] = k.split(':');
    if (!O[id] || !O[id][+nr - 1]) fel.push(k + '  står i UNDANTAG men finns inte');
    else if (!anvanda.has(k)) fel.push(k + '  står i UNDANTAG men behövs inte längre: ta bort raden');
}

if (fel.length) {
    console.log(`FEL: ${fel.length} uppgifter där svarsfälten eller svarsmarginalen är fel\n`);
    fel.forEach(f => console.log('  ' + f));
    console.log('\nSe "Svarsfälten ska passa frågan" i OVNINGAR.md.');
    process.exit(1);
}
console.log(`OK: svarsfälten passar frågan i ${granskade} rättade uppgifter (${Object.keys(UNDANTAG).length} undantag)`);
