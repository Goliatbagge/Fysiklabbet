#!/usr/bin/env node
/* gen-ma2a-vt2022.js — figurer till NP Ma 2a VT 2022 (bara 2a-provets EGNA
 * uppgifter; de lånade uppgifternas figurer kommer från ma2c-vt2022-figurer.js
 * och kopieras in av härledningen i data/np/ma2a-vt2022.js).
 *
 * Kör:  node .claude/np-figs/gen-ma2a-vt2022.js
 * Skriver data/np/ma2a-vt2022-figurer.js. Nycklarna börjar med 'a' så att de
 * aldrig krockar med de lånade 'u'-nycklarna. Alla koordinater är beräknade
 * ur funktionerna, kurvorna samplade tätt.
 */
'use strict';
const fs = require('fs'), path = require('path');
const INK = '#0f1620', GRAF = '#3f4a5c', ACC = '#c8324a', BLA = '#1c3d6b';
const RUT = 'rgba(15,22,32,0.14)', YTA = 'rgba(15,22,32,0.13)';
const A = n => Math.round(n * 100) / 100;
const fade = d => ` class="anim-fade" style="animation-delay:${d}s"`;
const it = s => `<tspan font-style="italic">${s}</tspan>`;
function line(x1, y1, x2, y2, o = {}) {
    return `<line x1="${A(x1)}" y1="${A(y1)}" x2="${A(x2)}" y2="${A(y2)}" stroke="${o.c || INK}" stroke-width="${o.w || 1.5}"` +
        (o.dash ? ` stroke-dasharray="${o.dash}"` : '') + (o.anim || '') + '/>';
}
function txt(x, y, s, o = {}) {
    return `<text x="${A(x)}" y="${A(y)}" font-size="${o.size || 13}" text-anchor="${o.anchor || 'middle'}" fill="${o.fill || INK}"${o.anim || ''}>${s}</text>`;
}
function arrow(x1, y1, x2, y2, o = {}) {
    const L = Math.hypot(x2 - x1, y2 - y1), ux = (x2 - x1) / L, uy = (y2 - y1) / L, h = 10, w = 4.2;
    const bx = x2 - ux * h, by = y2 - uy * h;
    return line(x1, y1, bx, by, o) +
        `<polygon points="${A(bx - uy * w)},${A(by + ux * w)} ${A(x2)},${A(y2)} ${A(bx + uy * w)},${A(by - ux * w)}" fill="${o.c || INK}"/>`;
}
const dot = (x, y, o = {}) => `<circle cx="${A(x)}" cy="${A(y)}" r="${o.r || 3.4}" fill="${o.c || INK}"${o.anim || ''}/>`;
function kurva(f, x0, x1, X, Y, o = {}) {
    const n = Math.ceil(Math.abs(X(x1) - X(x0)) / 2.5), p = [];
    for (let i = 0; i <= n; i++) {
        // tätare prickar nära x0, där rotliknande kurvor svänger mest
        const t = o.tat ? (i / n) * (i / n) : i / n, x = x0 + (x1 - x0) * t;
        p.push(`${A(X(x))},${A(Y(f(x)))}`);
    }
    return `<polyline points="${p.join(' ')}" fill="none" stroke="${o.c || BLA}" stroke-width="${o.w || 2}" stroke-linejoin="round"${o.anim || ''}/>`;
}
const svg = (w, h, inner, k) =>
    `<svg viewBox="0 0 ${A(w)} ${A(h)}" width="${Math.round(w * (k || 1.2))}" xmlns="http://www.w3.org/2000/svg">${inner}</svg>`;

/* Koordinatsystem med rutnät. x står ovanför x-axeln vid pilen, y till
 * höger om y-axeln vid pilen. */
function system(o) {
    const ux = o.ux, uy = o.uy || o.ux, vm = o.vm == null ? 30 : o.vm;
    const ox = vm - o.xmin * ux, oy = 34 + o.ymax * uy;
    const X = x => ox + x * ux, Y = y => oy - y * uy;
    const W = X(o.xmax) + 40, H = Y(o.ymin) + (o.ymin < 0 ? 12 : 26);
    const g = [];
    if (o.rutnat) {
        for (let x = Math.ceil(o.xmin); x <= o.xmax; x++) if (x) g.push(line(X(x), Y(o.ymax) - 6, X(x), Y(o.ymin), { c: RUT, w: 1 }));
        for (let y = Math.ceil(o.ymin); y <= o.ymax; y++) if (y) g.push(line(X(o.xmin), Y(y), X(o.xmax) + 8, Y(y), { c: RUT, w: 1 }));
    }
    g.push(arrow(X(o.xmin) - (o.xmin < 0 ? 4 : 0), oy, X(o.xmax) + 34, oy));
    g.push(arrow(ox, Y(o.ymin) + (o.ymin < 0 ? 6 : 0), ox, Y(o.ymax) - 28));
    g.push(txt(X(o.xmax) + 28, oy - 8, it('x'), { size: 15 }));
    g.push(txt(ox + 10, Y(o.ymax) - 18, it('y'), { size: 15, anchor: 'start' }));
    (o.xt || []).forEach(v => { g.push(line(X(v), oy - 3, X(v), oy + 3, { w: 1.1 })); g.push(txt(X(v) + ((o.dx || {})[v] || 0), oy + 17, String(v).replace('-', '−'), { size: 12.5 })); });
    (o.yt || []).forEach(v => { g.push(line(ox - 3, Y(v), ox + 3, Y(v), { w: 1.1 })); g.push(txt(ox - 7, Y(v) + 4.5, String(v).replace('-', '−'), { size: 12.5, anchor: 'end' })); });
    return { g, X, Y, W, H, ox, oy };
}
const FIG = {};

/* ---------- uppgift 1 (lösning): linjen y = −2x + 6 och y = −2x ---------- */
(function () {
    const S = () => system({ ux: 30, xmin: -2, xmax: 5, ymin: -2, ymax: 7, rutnat: true, xt: [1, 2, 3, 4, 5], yt: [1, 2, 3, 4, 5, 6], dx: { 3: -8 } });
    const s = S(), { X, Y } = s;
    const linje = line(X(-0.4), Y(6.8), X(3.9), Y(-1.8), { c: BLA, w: 2 });
    const skar = [dot(X(0), Y(6), { c: ACC, anim: fade(1.1) }), txt(X(0) + 12, Y(6) + 1, '(0, 6)', { anchor: 'start', fill: ACC, size: 14, anim: fade(1.1) }),
        dot(X(3), Y(0), { c: ACC, anim: fade(1.6) }), txt(X(3) + 10, Y(0) - 9, '(3, 0)', { anchor: 'start', fill: ACC, size: 14, anim: fade(1.6) })];
    FIG['a1-skar'] = svg(s.W, s.H, s.g.join('') + linje + skar.join(''), 1.2);
    const par = line(X(-1.5), Y(3), X(0.95), Y(-1.9), { c: ACC, w: 2, anim: fade(1.1) }) +
        txt(X(1.15), Y(-1.65), `${it('y')} = −2${it('x')}`, { anchor: 'start', fill: ACC, size: 14, anim: fade(1.1) });
    FIG['a1-parallell'] = svg(s.W, s.H, s.g.join('') + linje +
        txt(X(1.7) + 8, Y(3), `${it('y')} = −2${it('x')} + 6`, { anchor: 'start', fill: BLA, size: 14 }) + par, 1.2);
})();

/* ---------- uppgift 9 (lösning): parabeln genom (−4, 6) och (7, 6) ----------
 * f(x) = 6(x − 1,5)²/30,25 har ett enda nollställe, x = 1,5. */
(function () {
    const s = system({ ux: 17, uy: 20, xmin: -6, xmax: 9, ymin: -1, ymax: 8, xt: [], yt: [] }), { X, Y } = s;
    const f = x => 6 * (x - 1.5) * (x - 1.5) / 30.25;
    const g = s.g.concat([kurva(f, -4.8, 7.8, X, Y),
        dot(X(-4), Y(6)), dot(X(7), Y(6)),
        txt(X(-4) + 12, Y(6) - 8, '(−4, 6)', { anchor: 'start', size: 14 }),
        txt(X(7) - 12, Y(6) - 8, '(7, 6)', { anchor: 'end', size: 14 }),
        line(X(-4), Y(6), X(7), Y(6), { c: GRAF, w: 1.2, dash: '5 4', anim: fade(1.1) }),
        line(X(1.5), Y(7.4), X(1.5), Y(-0.8), { c: ACC, w: 1.5, dash: '6 4', anim: fade(1.6) }),
        dot(X(1.5), Y(0), { c: ACC, anim: fade(2.1) }),
        txt(X(1.5) + 9, Y(0) + 18, `${it('x')} = 1,5`, { anchor: 'start', fill: ACC, size: 14, anim: fade(2.1) })]);
    FIG['a9-symmetri'] = svg(s.W, s.H, g.join(''), 1.15);
})();

/* ---------- uppgift 10: grafen till f ----------
 * Provets graf går genom (0, 0), (1, 1), (2; 1,5) och (6,5; 3):
 * f(x) = x^(ln 3/ln 6,5). */
(function () {
    const p = Math.log(3) / Math.log(6.5), f = x => Math.pow(x, p);
    const s = system({ ux: 30, xmin: 0, xmax: 9, ymin: 0, ymax: 4, rutnat: true, xt: [1, 2, 3, 4, 5, 6, 7, 8, 9], yt: [1, 2, 3, 4] }), { X, Y } = s;
    const graf = kurva(f, 0, 9.4, X, Y, { tat: true }) +
        txt(X(8.6), Y(2.32), `${it('y')} = ${it('f')}(${it('x')})`, { size: 15, anchor: 'end', fill: BLA });
    const noll = txt(s.ox - 7, s.oy + 17, '0', { size: 12.5, anchor: 'end' });
    FIG['a10'] = svg(s.W, s.H, s.g.join('') + noll + graf, 1.15);
    const avl = line(X(0), Y(3), X(6.5), Y(3), { c: ACC, w: 1.8, dash: '6 4', anim: fade(1.1) }) +
        line(X(6.5), Y(3), X(6.5), Y(0), { c: ACC, w: 1.8, dash: '6 4', anim: fade(1.7) }) +
        dot(X(6.5), Y(3), { c: ACC, anim: fade(1.7) }) +
        txt(X(6.5), Y(0) + 33, '6,5', { fill: ACC, size: 14, anim: fade(2.2) });
    FIG['a10-avlas'] = svg(s.W, s.H + 12, s.g.join('') + noll + graf + avl, 1.15);
})();

/* ---------- uppgift 11: lådagrammet ---------- */
(function () {
    const U = 8, X = v => 24 + v * U, yb = 44, h = 20, ya = 118;
    function bas() {
        const g = [];
        [0, 9, 18, 25, 33].forEach(v => {
            g.push(line(X(v), yb + (v === 0 || v === 33 ? 18 : h), X(v), ya, { c: GRAF, w: 0.8 }));
            g.push(line(X(v), ya - 3, X(v), ya + 3, { w: 1.1 }));
            g.push(txt(X(v), ya + 19, String(v), { size: 13.5 }));
        });
        g.push(arrow(X(0), ya, X(39), ya));
        g.push(txt(X(39), ya + 38, 'Antal poäng', { size: 13.5, anchor: 'end' }));
        g.push(line(X(0), yb - 18, X(0), yb + 18), line(X(33), yb - 18, X(33), yb + 18));
        g.push(line(X(0), yb, X(9), yb), line(X(25), yb, X(33), yb));
        g.push(`<rect x="${A(X(9))}" y="${yb - h}" width="${A(16 * U)}" height="${2 * h}" fill="#d9d4c8" stroke="${INK}" stroke-width="1.5"/>`);
        g.push(line(X(18), yb - h, X(18), yb + h));
        return g.join('');
    }
    const W = X(39) + 20;
    FIG['a11'] = svg(W, 164, bas(), 1.25);
    FIG['a11-storsta'] = svg(W, 164, bas() +
        line(X(33), yb, X(34), yb, { c: ACC, w: 2, anim: fade(1.1) }) +
        line(X(34), yb - 18, X(34), yb + 18, { c: ACC, w: 2, anim: fade(1.1) }) +
        txt(X(34) + 7, yb - 8, '34', { c: ACC, fill: ACC, size: 14, anchor: 'start', anim: fade(1.5) }), 1.25);
})();

/* ---------- uppgift 16: triangeln under linjen y = −1,5x + 12 ----------
 * A(0, 0), B(8, 0), C(2, 9) ger arean 36. Samma figur som i provet. */
(function () {
    const s = system({ ux: 22, xmin: -1, xmax: 9, ymin: -1, ymax: 13, vm: 26 }), { X, Y } = s;
    const bas = s.g.concat([
        `<polygon points="${A(X(0))},${A(Y(0))} ${A(X(8))},${A(Y(0))} ${A(X(2))},${A(Y(9))}" fill="${YTA}"/>`,
        line(X(0), Y(0), X(2), Y(9), { w: 1.2, dash: '5 4' }),
        line(X(-0.9), Y(13.35), X(8.6), Y(-0.9), { c: BLA, w: 1.8 }),
        dot(X(0), Y(0)), dot(X(8), Y(0)), dot(X(2), Y(9)),
        txt(X(0) - 8, Y(0) + 18, it('A'), { size: 15, anchor: 'end' }),
        txt(X(8) - 12, Y(0) + 18, it('B'), { size: 15 }),
        txt(X(2) + 9, Y(9) - 6, it('C'), { size: 15, anchor: 'start' })]).join('');
    // Frågekortet krymper figuren till en låg höjd, så bokstäverna är större där.
    FIG['a16'] = svg(s.W, s.H + 10, bas.replace(/font-size="15"/g, 'font-size="21"'), 1.2);
    const yb = Y(0) + 34;
    const matt = line(X(0), yb - 5, X(0), yb + 5, { c: ACC, w: 1.2, anim: fade(1.1) }) + line(X(8), yb - 5, X(8), yb + 5, { c: ACC, w: 1.2, anim: fade(1.1) }) +
        line(X(0), yb, X(8), yb, { c: ACC, w: 1.2, anim: fade(1.1) }) + txt(X(4), yb + 18, '8', { fill: ACC, size: 15, anim: fade(1.1) });
    FIG['a16-bas'] = svg(s.W, s.H + 32, bas + matt, 1.2);
    const hojd = line(X(2), Y(9), X(2), Y(0), { c: ACC, w: 1.6, dash: '6 4', anim: fade(1.1) }) +
        `<path d="M${A(X(2))} ${A(Y(0) - 9)} h9 v9" fill="none" stroke="${ACC}" stroke-width="1.2"${fade(1.1)}/>` +
        txt(X(2) + 9, Y(4.2), `${it('h')} = 9`, { fill: ACC, size: 15, anchor: 'start', anim: fade(1.5) });
    FIG['a16-hojd'] = svg(s.W, s.H + 32, bas + matt.replace(/ class="anim-fade" style="[^"]*"/g, '') + hojd, 1.2);
})();

/* ---------- uppgift 19 och 23 (lösning): kurvan och den vågräta linjen i ett
 * digitalt verktyg ---------- */
function skarning(o) {
    const ox = o.vm || 40, oy = 226, B = 226, T = 180, W = ox + B + 44, H = 270;
    const X = x => ox + (x - 0) / o.xmax * B, Y = y => oy - y / o.ymax * T;
    const g = [arrow(ox, oy, ox + B + 34, oy), arrow(ox, oy, ox, oy - T - 26),
        txt(ox + B + 28, oy - 8, it(o.xn), { size: 15 }), txt(ox + 10, oy - T - 18, it('y'), { size: 15, anchor: 'start' })];
    o.xt.forEach(v => { g.push(line(X(v), oy - 3, X(v), oy + 3, { w: 1.1 })); g.push(txt(X(v), oy + 17, String(v).replace('.', ','), { size: 12.5 })); });
    o.yt.forEach(v => { g.push(line(ox - 3, Y(v[0]), ox + 3, Y(v[0]), { w: 1.1 })); g.push(txt(ox - 7, Y(v[0]) + 4.5, v[1], { size: 12.5, anchor: 'end' })); });
    g.push(kurva(o.f, 0, o.xslut, X, Y));
    g.push(line(X(0), Y(o.c), X(o.xmax) + 12, Y(o.c), { c: GRAF, w: 1.8 }));
    g.push(txt(X(o.etF[0]), Y(o.etF[1]), o.fn, { size: 14, anchor: 'start', fill: BLA }));
    g.push(txt(X(o.etG), Y(o.c) - 8, o.gn, { size: 14, anchor: 'start', fill: GRAF }));
    g.push(line(X(o.x), Y(o.c), X(o.x), oy, { c: ACC, w: 1.6, dash: '6 4', anim: fade(1.1) }));
    g.push(dot(X(o.x), Y(o.c), { c: ACC, anim: fade(1.1) }));
    g.push(txt(X(o.x) + (o.dx || 0), oy + 35, o.svar, { fill: ACC, size: 14, anim: fade(1.6) }));
    return svg(W, H, g.join(''), 1.2);
}
FIG['a19-skarning'] = skarning({ f: x => Math.pow(7, x / 5), c: 1.3, x: 0.6741, xmax: 2, ymax: 2.4, xslut: 2, xn: 'x',
    xt: [0.5, 1, 1.5, 2], yt: [[1, '1'], [2, '2']], fn: `${it('y')} = 7<tspan font-size="12" dy="-6">${it('x')}/5</tspan>`, gn: `${it('y')} = 1,3`,
    etF: [0.7, 1.95], etG: 1.6, svar: '0,674…' });
(function () {
    const a = Math.pow(2967 / 1411, 1 / 12);
    FIG['a23-skarning'] = skarning({ f: t => 1411 * Math.pow(a, t), c: 5000, x: Math.log(5000 / 1411) / Math.log(a), xmax: 25, ymax: 6800, xslut: 25, xn: 'x',
        xt: [5, 10, 15, 25], yt: [[1411, '1 411'], [5000, '5 000']], fn: `${it('y')} = 1 411 · ${it('a')}<tspan font-size="12" dy="-6">${it('x')}</tspan>`, gn: `${it('y')} = 5 000`,
        etF: [8.5, 1500], etG: 1, svar: '20,4…', vm: 60 });
})();

/* ---------- uppgift 27 (lösning): linjer genom P(6, 11) ----------
 * Q ligger i området upp till vänster, R i området ned till höger. */
(function () {
    const U = 14, ox = 34, oy = 250, X = x => ox + x * U, Y = y => oy - y * U * 0.95;
    const xm = 14, ym = 16;
    const ax = [arrow(ox - 8, oy, X(xm) + 30, oy), arrow(ox, oy + 8, ox, Y(ym) - 12),
        txt(X(xm) + 25, oy - 8, it('x'), { size: 15 }), txt(ox + 10, Y(ym) - 2, it('y'), { size: 15, anchor: 'start' }),
        line(X(6), oy - 3, X(6), oy + 3, { w: 1.1 }), txt(X(6), oy + 18, '6'), line(ox - 3, Y(11), ox + 3, Y(11), { w: 1.1 }), txt(ox - 7, Y(11) + 4.5, '11', { anchor: 'end' })];
    const omr = `<rect x="${A(X(0))}" y="${A(Y(ym) + 4)}" width="${A(6 * U)}" height="${A(Y(11) - Y(ym) - 4)}" fill="rgba(28,61,107,0.10)"/>` +
        `<rect x="${A(X(6))}" y="${A(Y(11))}" width="${A((xm - 6) * U)}" height="${A(oy - Y(11))}" fill="rgba(28,61,107,0.10)"/>` +
        line(X(6), Y(ym) + 4, X(6), oy, { c: GRAF, w: 1.1, dash: '5 4' }) + line(X(0), Y(11), X(xm), Y(11), { c: GRAF, w: 1.1, dash: '5 4' });
    const P = dot(X(6), Y(11)) + txt(X(6) + 9, Y(11) - 9, `${it('P')}(6, 11)`, { anchor: 'start', size: 14 });
    const W = X(xm) + 40, H = oy + 26;
    FIG['a27-omraden'] = svg(W, H, omr + ax.join('') + P +
        txt(X(3), Y(13.2), it('Q'), { size: 17, fill: BLA, anim: fade(1.1) }) +
        txt(X(10), Y(5.5), it('R'), { size: 17, fill: BLA, anim: fade(1.5) }), 1.3);
    const lin = (k, d) => {
        // klipp linjen mot de två områdena
        const xv = k === 0 ? 0 : Math.max(0, 6 - (ym - 0.3 - 11) / -k), xh = k === 0 ? xm : Math.min(xm, 6 + 11 / -k);
        return line(X(xv), Y(11 + k * (xv - 6)), X(xh), Y(11 + k * (xh - 6)), { c: ACC, w: 1.8, anim: fade(d) });
    };
    FIG['a27-linjer'] = svg(W, H, omr + ax.join('') + lin(0, 1.1) + lin(-0.5, 1.6) + lin(-1.4, 2.1) + lin(-5, 2.6) + P, 1.3);
})();

const ut = [
    '// Fysiklabbet — figurer till NP Ma 2a VT 2022, bara provets egna uppgifter',
    '// (genererade, redigera inte för hand; generatorn är',
    '// .claude/np-figs/gen-ma2a-vt2022.js). De lånade uppgifternas figurer kopieras',
    '// in från ma2c-vt2022-figurer.js av härledningen i ma2a-vt2022.js.',
    'window.NP_FIGURER = window.NP_FIGURER || {};',
    "window.NP_FIGURER['ma2a-vt2022'] = Object.assign(window.NP_FIGURER['ma2a-vt2022'] || {}, {",
    ...Object.entries(FIG).map(([k, v]) => `  '${k}': ${JSON.stringify(v)},`),
    '});', '',
];
fs.writeFileSync(path.join(__dirname, '..', '..', 'data', 'np', 'ma2a-vt2022-figurer.js'), ut.join('\n'));
console.log('skrev', Object.keys(FIG).join(', '));
