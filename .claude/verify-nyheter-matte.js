#!/usr/bin/env node
/*
 * verify-nyheter-matte.js — formler i nyhetsartiklarna ska bli formler.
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
 *      med sig resten av stycket in i matteläget).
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
const NYHETER = window.NYHETER || [];

// Fältvägar (arrayindex ersatta med []) som nyheter.html sätter med KaTeX.
const MATTEFALT = new Set([
    'body.p.html',
    'body.fact.items[]',
    'body.image.caption',
    'body.video.caption',
    'larare.fragor[]',
]);

// Ett math-block: $…$ med något annat än blanksteg/siffror direkt efter
// första dollartecknet (så att "5 $" eller "$ 20" i löptext inte räknas).
const MATTE = /\$(?!\s)[^$\n]*?[^\s$]\$/;

const fel = [];
function vag(v, p, id) {
    if (typeof v === 'string') {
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
    console.error(`FEL: ${fel.length} formelproblem i data/nyheter.js\n`);
    for (const f of fel) console.error('  ' + f);
    console.error('\nSkriv om fältet utan formel, eller sätt fältet med KaTeX i nyheter.html');
    console.error('och lägg till det i MATTEFALT i .claude/verify-nyheter-matte.js.');
    process.exit(1);
}
console.log(`OK: ${NYHETER.length} artiklar, alla formler står i fält som sätts med KaTeX.`);
