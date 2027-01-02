#!/usr/bin/env node
/*
 * verify-nyheter-matte.js — formler i nyhetsartiklarna ska bli formler,
 * och HTML-kod ska aldrig synas som text.
 *
 * nyheter.html sätter $…$ med KaTeX bara i vissa fält. Står en formel i ett
 * fält som renderas som ren text syns rå LaTeX på sajten ("$p = 2{,}7 \cdot
 * 10^{-19}$"), och ingenting ser trasigt ut i källan. Felet hände 2026-12-01:
 * lärarrutans diskussionsfrågor (larare.fragor) gick inte genom KaTeX, och
 * sex artiklar visade rå LaTeX.
 *
 * Skriptet går igenom varje strängfält i varje artikel i data/nyheter.js och
 * ger fel när
 *   1. ett fält som INTE sätts med KaTeX innehåller ett math-block ($…$), och
 *   2. ett mattefält har ett udda antal $ (en formel som aldrig stängs drar
 *      med sig resten av stycket in i matteläget), och
 *   3. ett fält som visas som REN TEXT innehåller en HTML-entitet (&nbsp;)
 *      eller en tagg (<em>). Den syns då bokstavligt på sajten. Felet hände
 *      2027-01-02: "de 1,5&nbsp;MeV" i en lärarfråga, och samma fel låg i
 *      ett tiotal artiklar till. Skriv literalt hårt mellanslag (U+00A0).
 *
 * ALLA artiklar granskas, även de som väntar på sitt datum (NYHETER_ALL):
 * morgondagens artikel ska stoppas innan den syns. data/build-nyheter-og.js
 * kör skriptet först och vägrar bygga om det ger fel.
 *
 * MATTEFALT måste hållas i takt med nyheter.html: renderMath() körs på
 * artikelkroppen (p-blockens html, faktarutans items, bildtexternas caption)
 * och på lärarrutans frågor (LararRuta). Lägger du till KaTeX för ett nytt
 * fält i nyheter.html: lägg till det här. Fält som går ut i og:description,
 * RSS och delningssidor (title, deck, research.citation) får ALDRIG ha matte.
 *
 * Kör: node .claude/verify-nyheter-matte.js   (KÖR FÖRE COMMIT vid nyheter)
 */
'use strict';
const path = require('path');

const ROT = path.join(__dirname, '..');
global.window = {};
require(path.join(ROT, 'data', 'nyheter.js'));
const NYHETER = window.NYHETER_ALL;
if (!Array.isArray(NYHETER) || !NYHETER.length) {
    console.error('FEL: kunde inte läsa window.NYHETER_ALL ur data/nyheter.js');
    process.exit(1);
}

// Fält som nyheter.html skriver ut som HTML. Alla andra fält är ren text.
// larare.fragor är ren text MED formler och står därför inte här.
const HTMLFALT = new Set([
    'body.p.html',
    'body.quote.html',
    'body.fact.items[]',
    'body.image.caption',
    'body.video.caption',
    'body.fact.video.caption',
]);
const HTMLKOD = /&(?:#\d+|#x[\da-f]+|[a-z][a-z0-9]*);|<\/?[a-z][^>]*>/i;

// Fältvägar (arrayindex ersatta med []) som nyheter.html sätter med KaTeX.
const MATTEFALT = new Set([
    'body.p.html',
    'body.fact.items[]',
    'body.image.caption',
    'body.video.caption',
    'body.fact.video.caption',
    'larare.fragor[]',
]);

// Ett math-block: $…$ med något annat än blanksteg/siffror direkt efter
// första dollartecknet (så att "5 $" eller "$ 20" i löptext inte räknas).
const MATTE = /\$(?!\s)[^$\n]*?[^\s$]\$/;

const fel = [];
function vag(v, p, id) {
    if (typeof v === 'string') {
        const kod = HTMLFALT.has(p) ? null : v.match(HTMLKOD);
        if (kod) {
            const i = Math.max(0, kod.index - 40);
            fel.push(`${id}  ${p}: HTML-koden ${kod[0]} syns som text på sajten: …${v.slice(i, kod.index + 40)}…`);
        }
        const s = v.replace(/\\\$/g, '');
        if (MATTEFALT.has(p)) {
            const n = (s.match(/\$/g) || []).length;
            if (n % 2) fel.push(`${id}  ${p}: udda antal $ (${n}), en formel stängs aldrig: ${v.slice(0, 90)}…`);
        } else if (MATTE.test(s)) {
            fel.push(`${id}  ${p}: formel i ett fält som visas som REN TEXT (ingen KaTeX): ${v.slice(0, 90)}…`);
        }
    } else if (Array.isArray(v)) {
        v.forEach(x => vag(x, p + '[]', id));
    } else if (v && typeof v === 'object') {
        for (const k of Object.keys(v)) vag(v[k], p ? p + '.' + k : k, id);
    }
}

for (const a of NYHETER) {
    for (const k of Object.keys(a)) {
        if (k === 'body' && Array.isArray(a.body)) {
            for (const b of a.body) {
                for (const f of Object.keys(b)) if (f !== 'type') vag(b[f], `body.${b.type}.${f}`, a.id);
            }
        } else {
            vag(a[k], k, a.id);
        }
    }
}

if (fel.length) {
    console.error(`FEL: ${fel.length} problem i data/nyheter.js\n`);
    for (const f of fel) console.error('  ' + f);
    console.error('\nHTML-kod i ett textfält: skriv literalt hårt mellanslag (U+00A0) och inga taggar.');
    console.error('Formel i ett textfält: skriv om fältet utan formel, eller sätt fältet med KaTeX i nyheter.html');
    console.error('och lägg till det i MATTEFALT i .claude/verify-nyheter-matte.js.');
    process.exit(1);
}
console.log(`OK: ${NYHETER.length} artiklar, alla formler står i fält som sätts med KaTeX, och ingen HTML-kod syns som text.`);
