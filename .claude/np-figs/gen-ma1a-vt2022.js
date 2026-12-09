#!/usr/bin/env node
/* gen-ma1a-vt2022.js — figurer till NP Ma 1a VT 2022 (bara 1a-provets EGNA
 * uppgifter; de lånade uppgifternas figurer kommer från ma1c-vt2022-figurer.js
 * och kopieras in av härledningen i data/np/ma1a-vt2022.js).
 *
 * Kör:  node .claude/np-figs/gen-ma1a-vt2022.js
 * Skriver data/np/ma1a-vt2022-figurer.js. Nycklarna börjar med 'a' så att de
 * aldrig krockar med de lånade 'u'-nycklarna.
 */
const fs = require('fs'), path = require('path');
const INK = '#0f1620', GRAF = '#3f4a5c', ACC = '#c8324a', BLA = '#1c3d6b';
const TRA = '#e3bd7a', TRA_K = '#8a5a22';
const f = n => Math.round(n * 100) / 100;
const fade = (d, s) => `class="anim-fade" style="animation-delay:${d}s"`;

/* ---------- uppgift 9: staketet ----------
 * Ett staket på 3 m: 4 stående och 3 liggande brädor, alla 1 m långa.
 * 1 m = 100 px. De liggande brädorna ligger ovanpå de stående, som i
 * provets bild. */
const M = 100, X0 = 30, YT = 30, BB = 12;           // BB = brädans bredd
const ST = [0, 1, 2, 3].map(i => X0 + i * M);     // stående brädornas mitt
function stående(x, extra) {
    return `<rect x="${f(x - BB / 2)}" y="${YT}" width="${BB}" height="${M}" rx="1.5" fill="${TRA}" stroke="${TRA_K}" stroke-width="1.2"${extra || ''}/>`;
}
function liggande(i, extra) {
    // brädan går från mitten av en stående bräda till mitten av nästa
    return `<rect x="${f(ST[i])}" y="${YT - BB}" width="${M}" height="${BB}" rx="1.5" fill="${TRA}" stroke="${TRA_K}" stroke-width="1.2"${extra || ''}/>`;
}
function staket(extra, hojd) {
    const o = [];
    ST.forEach(x => o.push(stående(x)));
    [0, 1, 2].forEach(i => o.push(liggande(i)));
    // spikarna i skarvarna
    ST.forEach(x => o.push(`<circle cx="${f(x)}" cy="${YT - BB / 2}" r="1.6" fill="${TRA_K}"/>`));
    if (extra) o.push(extra);
    const W = ST[3] + 46, H = hojd || (YT + M + 8);
    return `<svg viewBox="0 0 ${W} ${H}" width="${Math.round(W * 1.5)}" xmlns="http://www.w3.org/2000/svg">${o.join('')}</svg>`;
}

/* Lösningssteg 1: brädorna räknas, stående under och liggande ovanför. */
function rakna() {
    const o = [];
    let d = 1.1;
    ST.forEach((x, i) => {
        o.push(`<text ${fade(d)} x="${f(x)}" y="${YT + M + 18}" font-size="14" text-anchor="middle" fill="${BLA}">${i + 1}</text>`);
        d += 0.35;
    });
    [0, 1, 2].forEach(i => {
        o.push(`<text ${fade(d)} x="${f(ST[i] + M / 2)}" y="${YT - BB - 6}" font-size="14" text-anchor="middle" fill="${ACC}">${i + 1}</text>`);
        d += 0.35;
    });
    o.push(`<text ${fade(d)} x="${f(ST[3] + 14)}" y="${YT + M + 18}" font-size="12.5" text-anchor="start" fill="${BLA}">stående</text>`);
    o.push(`<text ${fade(d)} x="${f(ST[2] + M / 2 + 58)}" y="${YT - BB - 6}" font-size="12.5" text-anchor="start" fill="${ACC}">liggande</text>`);
    return o.join('');
}
function staketRakna() {
    const o = [];
    ST.forEach(x => o.push(stående(x)));
    [0, 1, 2].forEach(i => o.push(liggande(i)));
    ST.forEach(x => o.push(`<circle cx="${f(x)}" cy="${YT - BB / 2}" r="1.6" fill="${TRA_K}"/>`));
    o.push(rakna());
    const top = -2, W = ST[3] + 76, H = YT + M + 26;
    return `<svg viewBox="0 ${top} ${W} ${H - top}" width="${Math.round(W * 1.4)}" xmlns="http://www.w3.org/2000/svg">${o.join('')}</svg>`;
}

/* Lösningssteg 2: varje meter är en liggande bräda plus den stående brädan
 * i slutet. Den första stående brädan hör inte till någon meter. */
function staketMeter() {
    const o = [];
    ST.forEach(x => o.push(stående(x)));
    [0, 1, 2].forEach(i => o.push(liggande(i)));
    ST.forEach(x => o.push(`<circle cx="${f(x)}" cy="${YT - BB / 2}" r="1.6" fill="${TRA_K}"/>`));
    let d = 1.1;
    // den första brädan
    o.push(`<rect ${fade(d)} x="${f(ST[0] - BB / 2 - 4)}" y="${YT - 4}" width="${BB + 8}" height="${M + 8}" rx="4" fill="none" stroke="${GRAF}" stroke-width="1.4" stroke-dasharray="4 3"/>`);
    o.push(`<text ${fade(d)} x="${f(ST[0])}" y="${YT + M + 22}" font-size="12.5" text-anchor="middle" fill="${GRAF}">+1</text>`);
    d += 0.7;
    // varje meter: liggande bräda och stående bräda i slutet
    [0, 1, 2].forEach(i => {
        const x1 = ST[i] + BB / 2 + 6, x2 = ST[i + 1] + BB / 2 + 4;
        o.push(`<path ${fade(d)} d="M${f(x1)} ${YT - BB - 4} L${f(x2)} ${YT - BB - 4} L${f(x2)} ${YT + M + 4} L${f(x2 - BB - 8)} ${YT + M + 4} L${f(x2 - BB - 8)} ${YT + 4} L${f(x1)} ${YT + 4} Z" fill="rgba(28,61,107,0.07)" stroke="${BLA}" stroke-width="1.4" stroke-linejoin="round"/>`);
        o.push(`<text ${fade(d)} x="${f((ST[i] + ST[i + 1]) / 2)}" y="${YT + M / 2 + 5}" font-size="13" text-anchor="middle" fill="${BLA}">2 brädor</text>`);
        d += 0.6;
    });
    const top = YT - BB - 8, W = ST[3] + 30, H = YT + M + 30;
    return `<svg viewBox="0 ${top} ${W} ${H - top}" width="${Math.round(W * 1.4)}" xmlns="http://www.w3.org/2000/svg">${o.join('')}</svg>`;
}

/* ---------- uppgift 21: A4 och A5 ----------
 * A4 med bredden 1 och höjden √2. 1 längdenhet = 140 px. */
const U = 140, AX = 52, AY = 12, AW = U, AH = U * Math.SQRT2;
function rot2(x, y, anchor, extra) {
    // "√2" med rotmärkets tak över tvåan
    return `<text x="${f(x)}" y="${f(y)}" font-size="15" text-anchor="${anchor}" fill="${INK}"${extra || ''}>√<tspan text-decoration="overline">2</tspan></text>`;
}
function a4(extra) {
    const o = [];
    o.push(`<rect x="${AX}" y="${AY}" width="${AW}" height="${f(AH)}" fill="#fbf8f1" stroke="${INK}" stroke-width="1.6"/>`);
    o.push(`<text x="${f(AX + AW / 2)}" y="${f(AY + AH + 20)}" font-size="15" text-anchor="middle" fill="${INK}">1</text>`);
    if (!extra) {
        o.push(rot2(AX - 8, AY + AH / 2 + 5, 'end'));
        o.push(`<text x="${f(AX + AW / 2)}" y="${f(AY + AH / 2 + 6)}" font-size="16" text-anchor="middle" fill="${GRAF}">A4</text>`);
    } else o.push(extra);
    const W = AX + AW + 96, H = AY + AH + 30;
    return `<svg viewBox="0 0 ${f(W)} ${f(H)}" width="${Math.round(W * 1.3)}" xmlns="http://www.w3.org/2000/svg">${o.join('')}</svg>`;
}
/* Lösningssteg 2: snittet tvärs över, och den nedre halvans mått. */
function a5() {
    const o = [], ym = AY + AH / 2;
    o.push(`<line pathLength="1" class="anim-draw" style="animation-delay:1.1s;animation-duration:0.7s" x1="${AX}" y1="${f(ym)}" x2="${AX + AW}" y2="${f(ym)}" stroke="${ACC}" stroke-width="1.8"/>`);
    o.push(`<text ${fade(1.9)} x="${f(AX + AW / 2)}" y="${f(AY + AH / 4 + 6)}" font-size="15" text-anchor="middle" fill="${GRAF}">A5</text>`);
    o.push(`<text ${fade(1.9)} x="${f(AX + AW / 2)}" y="${f(AY + 3 * AH / 4 + 6)}" font-size="15" text-anchor="middle" fill="${GRAF}">A5</text>`);
    // den nedre halvans höjd: √2/2, som bråk till höger om papperet
    const xb = AX + AW + 14, yc = AY + 3 * AH / 4;
    o.push(`<g ${fade(2.5)}>` +
        `<line x1="${xb - 6}" y1="${f(ym + 2)}" x2="${xb - 6}" y2="${f(AY + AH - 2)}" stroke="${BLA}" stroke-width="1.2"/>` +
        `<line x1="${xb - 10}" y1="${f(ym + 2)}" x2="${xb - 2}" y2="${f(ym + 2)}" stroke="${BLA}" stroke-width="1.2"/>` +
        `<line x1="${xb - 10}" y1="${f(AY + AH - 2)}" x2="${xb - 2}" y2="${f(AY + AH - 2)}" stroke="${BLA}" stroke-width="1.2"/>` +
        `<text x="${xb + 18}" y="${f(yc - 5)}" font-size="15" text-anchor="middle" fill="${BLA}">√<tspan text-decoration="overline">2</tspan></text>` +
        `<line x1="${xb + 5}" y1="${f(yc + 1)}" x2="${xb + 31}" y2="${f(yc + 1)}" stroke="${BLA}" stroke-width="1.2"/>` +
        `<text x="${xb + 18}" y="${f(yc + 17)}" font-size="15" text-anchor="middle" fill="${BLA}">2</text></g>`);
    return a4(o.join(''));
}

const FIG = {
    'a9': staket(),
    'a9-rakna': staketRakna(),
    'a9-meter': staketMeter(),
    'a21-a4': a4(),
    'a21-a5': a5(),
};

const ut = [
    '// Fysiklabbet — figurer till NP Ma 1a VT 2022, bara provets egna uppgifter',
    '// (genererade — redigera inte för hand; generatorn är',
    '// .claude/np-figs/gen-ma1a-vt2022.js). De lånade uppgifternas figurer kopieras',
    '// in från ma1c-vt2022-figurer.js av härledningen i ma1a-vt2022.js.',
    'window.NP_FIGURER = window.NP_FIGURER || {};',
    "window.NP_FIGURER['ma1a-vt2022'] = Object.assign(window.NP_FIGURER['ma1a-vt2022'] || {}, {",
    ...Object.entries(FIG).map(([k, v]) => `  '${k}': ${JSON.stringify(v)},`),
    '});',
    '',
];
fs.writeFileSync(path.join(__dirname, '..', '..', 'data', 'np', 'ma1a-vt2022-figurer.js'), ut.join('\n'));
console.log('skrev', Object.keys(FIG).join(', '));
