/* ma4-4.7.js: tre visualiseringar i det komplexa talplanet, i polär form.
 *
 * ma4-4.7 "Vrid och förläng": dra i z och w. Produkten eller kvoten ritas,
 *   och bågen vid origo visar hur visaren för z vrids vinkeln arg w.
 * ma4-4.8 "Potenser i spiral": dra i z och välj n. Alla potenser upp till
 *   zⁿ ritas, var och en vriden lika mycket till.
 * ma4-4.9 "Lösningarna till zⁿ = w": dra i w och välj n. De n lösningarna
 *   är hörnen i en regelbunden n-hörning (för n = 2 en sträcka).
 *
 * Längder och vinklar fäster vid jämna steg, så att räkningen går att följa
 * i huvudet. Samma utseende som ma4-4.6.js. Klassen vis-stortext: vis-smal.js. */
(function () {
    'use strict';
    var NS = 'http://www.w3.org/2000/svg', U = 31, N = 4.4;
    var VB = [-N * U - 12, -N * U - 24, 2 * N * U + 34, 2 * N * U + 36];
    var COL = { ax: '#1f2530', nat: 'rgba(31,37,48,0.13)', z: '#2563c9', w: '#2f6b34', r: '#c0392b' };
    var EM = '<tspan font-style="italic">';
    function it(t) { return EM + t + '</tspan>'; }
    function minus(v) { return String(v).replace('-', '−'); }
    /* heltal skrivs utan decimaler, annars högst två */
    function tal(v) {
        var s = v.toFixed(2);
        if (parseFloat(s) === 0) return '0';
        return s.replace(/\.?0+$/, '').replace('.', '{,}');
    }
    function lika(v) { return Math.abs(v - Math.round(v * 100) / 100) < 1e-9 ? '=' : '\\approx'; }
    function varv(v) { return ((v % 360) + 360) % 360; }
    function polar(r, v) { return (Math.abs(r - 1) < 1e-9 ? '' : tal(r) + '(') + '\\cos ' + tal(v) + '^\\circ + i\\sin ' + tal(v) + '^\\circ' + (Math.abs(r - 1) < 1e-9 ? '' : ')'); }

    var TYP = {
        gang: { titel: 'Vrid och förläng', start: { z: [2, 40], w: [1.5, 80] }, val: [['gang', it('z') + ' · ' + it('w')], ['del', it('z') + ' / ' + it('w')]], lage: 'gang',
            lim: { z: [0.5, 2, 0.5, 10], w: [0.5, 2, 0.5, 10] } },
        potens: { titel: 'Potenser i spiral', start: { z: [1.2, 40] }, val: [2, 3, 4, 5, 6], lage: 4, lim: { z: [0.5, 2, 0.1, 5] } },
        rot: { titel: 'Lösningarna till zⁿ = w', start: { w: [4, 60] }, val: [2, 3, 4, 5, 6], lage: 3, lim: { w: [1, 4, 0.5, 15] } }
    };

    function skapa(namn) {
        var T = TYP[namn];
        return function mount(el) {
            var s, lage, drar = null, knapp = [], satta;
            function borja() { s = {}; for (var k in T.start) s[k] = T.start[k].slice(); lage = T.lage; }
            borja();
            function ny(n, cls, parent) {
                var d = document.createElement(n);
                if (cls) d.className = cls;
                parent.appendChild(d);
                return d;
            }
            el.innerHTML = '';
            var card = ny('div', 'lab-graf-card lab-vis vis-stortext', el);
            ny('div', 'lab-graf-title', card).textContent = T.titel;
            var steg = ny('div', 'lab-vis-steps', card);
            T.val.forEach(function (k) {
                var b = ny('button', 'lab-vis-step', steg), v = Array.isArray(k) ? k[0] : k;
                b.type = 'button';
                b.innerHTML = Array.isArray(k) ? k[1].replace(/<tspan[^>]*>/g, '<em>').replace(/<\/tspan>/g, '</em>') : '<em>n</em> = ' + k;
                b.addEventListener('click', function () { lage = v; allt(); });
                knapp.push([v, b]);
            });
            var instr = ny('div', 'lab-vis-instr', card);
            var scen = ny('div', 'lab-graf-scene lab-vis-scene', card);
            function mk(n, a, html) {
                var e = document.createElementNS(NS, n);
                for (var k in a) e.setAttribute(k, a[k]);
                if (html != null) e.innerHTML = html;
                return e;
            }
            var svg = mk('svg', { viewBox: VB.join(' '), width: 440, height: Math.round(440 * VB[3] / VB[2]),
                'font-family': 'DM Sans, system-ui, sans-serif', role: 'img',
                'aria-label': 'Det komplexa talplanet med visare som går att dra i.' });
            svg.classList.add('lab-graf-svg');
            svg.style.cursor = 'default';
            svg.style.touchAction = 'pan-y';
            scen.appendChild(svg);
            var f = [0, 1, 2].map(function () { return ny('div', 'lab-vis-formel', card); });
            var note = ny('div', 'lab-vis-note', card);
            var foot = ny('div', 'lab-graf-foot', card), om = ny('button', 'lab-graf-reset', foot);
            om.type = 'button';
            om.textContent = 'Börja om';
            om.addEventListener('click', function () { borja(); allt(); });

            function P(r, v) { var t = v * Math.PI / 180; return [r * U * Math.cos(t), -r * U * Math.sin(t)]; }
            function lin(a, b, c, d, col, w, dash) {
                var o = { x1: a, y1: b, x2: c, y2: d, stroke: col, 'stroke-width': w };
                if (dash) o['stroke-dasharray'] = dash;
                svg.appendChild(mk('line', o));
            }
            function pil(x0, y0, x1, y1, col, w) {
                var x = x1 - x0, y = y1 - y0, L = Math.hypot(x, y);
                if (L < 1) return;
                x /= L; y /= L;
                var h = Math.min(11, L), bx = x1 - x * h, by = y1 - y * h;
                lin(x0, y0, bx, by, col, w);
                svg.appendChild(mk('polygon', { fill: col, points: [x1, y1, bx - y * 5, by + x * 5, bx + y * 5, by - x * 5].join(' ') }));
            }
            function visare(r, v, col, w) { var p = P(r, v); pil(0, 0, p[0], p[1], col, w); }
            function text(x, y, html, col, anchor) {
                var t = mk('text', { x: x, y: y, fill: col, 'font-size': 15, 'text-anchor': anchor || 'middle' }, html);
                svg.appendChild(t);
                return t;
            }
            /* Etiketten sätts bortom spetsen. Krockar den med en tidigare
             * etikett provas lägen vid sidan om, och finns ingen plats
             * lämnas den bort. */
            function etikett(r, v, html, col, maste) {
                var br = Math.max(9, html.replace(/<[^>]*>/g, '').length * 8.5), prov = [[14, 0], [18, 14], [18, -14], [30, 0], [16, 28], [16, -28]];
                for (var i = 0; i < prov.length; i++) {
                    var R = r * U + prov[i][0] + br / 5, d = prov[i][1] / Math.max(r, 0.6);
                    var q = P(R / U, v + d), x = q[0], y = q[1];
                    if (Math.abs(y) < 13) y = y <= 0 ? -13 : 13;                    /* fri från Re-axeln */
                    if (Math.abs(x) < br / 2 + 4) x = (x < 0 ? -1 : 1) * (br / 2 + 5); /* fri från Im-axeln */
                    var b = [x - br / 2, y - 9, x + br / 2, y + 9];
                    var ute = b[0] < VB[0] || b[2] > VB[0] + VB[2] || b[1] < VB[1] + 2 || b[3] > VB[1] + VB[3];
                    var krock = satta.some(function (c) { return b[0] < c[2] + 2 && b[2] > c[0] - 2 && b[1] < c[3] && b[3] > c[1]; });
                    if (!ute && !krock || (maste && i === prov.length - 1)) {
                        satta.push(b);
                        text(x, y + 5, html, col);
                        return;
                    }
                }
            }
            /* båge från vinkeln a till b, med pilspets i änden */
            function bage(R, a, b, col, spets) {
                if (Math.abs(b - a) < 6) return;
                var n = Math.ceil(Math.abs(b - a) / 4), d = '', i, q;
                var slut = spets ? b - (b > a ? 1 : -1) * 8 / R * 57.3 : b;
                for (i = 0; i <= n; i++) { q = P(R / U, a + (slut - a) * i / n); d += (i ? 'L' : 'M') + q[0].toFixed(1) + ' ' + q[1].toFixed(1); }
                svg.appendChild(mk('path', { d: d, fill: 'none', stroke: col, 'stroke-width': 1.8 }));
                if (!spets) return;
                var p = P(R / U, b), x = p[0] - q[0], y = p[1] - q[1], L = Math.hypot(x, y);
                x /= L; y /= L;
                svg.appendChild(mk('polygon', { fill: col, points: [p[0], p[1], q[0] - y * 4, q[1] + x * 4, q[0] + y * 4, q[1] - x * 4].join(' ') }));
            }
            function plan() {
                var i, m = N * U;
                satta = [[m - 22, -24, m + 22, -6], [4, -m - 24, 32, -m]];
                while (svg.firstChild) svg.removeChild(svg.firstChild);
                for (i = -4; i <= 4; i++) { lin(i * U, -m, i * U, m, COL.nat, 1); lin(-m, i * U, m, i * U, COL.nat, 1); }
                pil(-m, 0, m + 16, 0, COL.ax, 1.4);
                pil(0, m, 0, -m - 16, COL.ax, 1.4);
                text(m + 18, -9, 'Re', COL.ax, 'end');
                text(9, -m - 7, 'Im', COL.ax, 'start');
            }
            function skala(fria, r) {      /* talen på axlarna, utom där en visare eller etikett ligger */
                [-4, -2, 2, 4].forEach(function (v) {
                    var a = [v * U - 10, 7, v * U + 10, 24], b = [-26, -v * U - 8, -6, -v * U + 9];
                    function fri(q) {
                        return !satta.some(function (c) { return q[0] < c[2] && q[2] > c[0] && q[1] < c[3] && q[3] > c[1]; }) &&
                            !fria.some(function (p) {
                                for (var t = 0.1; t <= 1.001; t += 0.04) if (p[0] * t > q[0] - 1 && p[0] * t < q[2] + 1 && p[1] * t > q[1] && p[1] * t < q[3]) return true;
                                return false;
                            });
                    }
                    lin(v * U, -4, v * U, 4, COL.ax, 1.2);
                    lin(-4, v * U, 4, v * U, COL.ax, 1.2);
                    if (r && Math.abs(Math.abs(v) - r) < 0.75 && Math.abs(v) >= r - 0.2) return;    /* cirkeln går genom talet */
                    if (fri(a)) text(v * U, 20, minus(v), COL.ax);
                    if (fri(b)) text(-8, -v * U + 5, minus(v), COL.ax, 'end');
                });
            }
            function grepp(n, col) {
                var p = P(s[n][0], s[n][1]);
                svg.appendChild(mk('circle', { cx: p[0], cy: p[1], r: 5, fill: col }));
                var h = mk('circle', { cx: p[0], cy: p[1], r: 18, fill: 'transparent', 'data-namn': n });
                h.style.cursor = 'grab';
                h.style.touchAction = 'none';
                svg.appendChild(h);
            }
            svg.addEventListener('pointerdown', function (e) {
                var n = e.target.getAttribute && e.target.getAttribute('data-namn');
                if (!n) return;
                drar = n;
                try { svg.setPointerCapture(e.pointerId); } catch (x) { /* går bra utan */ }
                e.preventDefault();
            });
            svg.addEventListener('pointermove', function (e) {
                if (!drar) return;
                var b = svg.getBoundingClientRect(), L = T.lim[drar];
                var x = VB[0] + (e.clientX - b.left) / b.width * VB[2], y = -(VB[1] + (e.clientY - b.top) / b.height * VB[3]);
                var r = Math.max(L[0], Math.min(L[1], Math.round(Math.hypot(x, y) / U / L[2]) * L[2]));
                var v = varv(Math.round(Math.atan2(y, x) * 180 / Math.PI / L[3]) * L[3]);
                r = Math.round(r * 10) / 10;
                if (r !== s[drar][0] || v !== s[drar][1]) { s[drar] = [r, v]; allt(); }
            });
            function slapp() { drar = null; }
            svg.addEventListener('pointerup', slapp);
            svg.addEventListener('pointercancel', slapp);

            function kat(i, t, col) {
                f[i].style.display = t ? '' : 'none';
                if (!t) return;
                f[i].style.color = col || COL.ax;
                if (window.katex) { try { window.katex.render(t, f[i], { throwOnError: false }); return; } catch (e) { /* som text */ } }
                f[i].textContent = t;
            }
            function samma(v) { return v >= 360 || v < 0 ? ', alltså samma riktning som ' + varv(v) + '°' : ''; }

            function ritaGang() {
                var z = s.z, w = s.w, g = lage === 'gang', r = g ? z[0] * w[0] : z[0] / w[0], v = g ? z[1] + w[1] : z[1] - w[1];
                instr.innerHTML = 'Dra i <em>z</em> och <em>w</em>. Den gröna bågen är argumentet för <em>w</em>. Lika mycket vrids visaren för <em>z</em>, ' + (g ? 'moturs.' : 'medurs.');
                bage(20, 0, z[1], COL.z);
                bage(34, z[1], v, COL.w, 1);
                visare(r, v, COL.r, 2.8);
                visare(w[0], w[1], COL.w, 2.2);
                visare(z[0], z[1], COL.z, 2.2);
                etikett(r, v, it('z') + (g ? ' · ' : '/') + it('w'), COL.r, 1);
                etikett(z[0], z[1], it('z'), COL.z, 1);
                etikett(w[0], w[1], it('w'), COL.w, 1);
                skala([P(r, v), P(z[0], z[1]), P(w[0], w[1])]);
                grepp('w', COL.w);
                grepp('z', COL.z);
                kat(0, 'z = ' + polar(z[0], z[1]), COL.z);
                kat(1, 'w = ' + polar(w[0], w[1]), COL.w);
                kat(2, (g ? 'z \\cdot w ' : '\\dfrac{z}{w} ') + lika(r) + ' ' + polar(r, varv(v)), COL.r);
                var L = tal(r).replace('{,}', ','), a = tal(z[0]).replace('{,}', ','), b = tal(w[0]).replace('{,}', ',');
                note.innerHTML = g
                    ? 'Längden: ' + a + ' · ' + b + ' = ' + L + '. Argumentet: ' + z[1] + '° + ' + w[1] + '° = ' + v + '°' + samma(v) + '.'
                    : 'Längden: ' + a + ' / ' + b + (lika(r) === '=' ? ' = ' : ' ≈ ') + L + '. Argumentet: ' + z[1] + '° − ' + w[1] + '° = ' + minus(v) + '°' + samma(v) + '.';
            }
            function ritaPotens() {
                var n = lage, max = Math.floor(Math.pow(4.2, 1 / n) * 10) / 10, z = s.z, k, p = [], r;
                if (z[0] > max) z[0] = max;
                instr.innerHTML = 'Dra i <em>z</em> och välj <em>n</em>. Varje ny potens vrids lika mycket till, och längden multipliceras med samma tal igen.';
                for (k = n; k >= 1; k--) {
                    r = Math.pow(z[0], k);
                    visare(r, k * z[1], k === 1 ? COL.z : k === n ? COL.r : 'rgba(31,37,48,0.55)', k === 1 || k === n ? 2.6 : 1.8);
                    p.push(P(r, k * z[1]));
                }
                bage(20, 0, Math.min(z[1], 359), COL.z);
                etikett(z[0], z[1], it('z'), COL.z, 1);
                for (k = n; k >= 2; k--) etikett(Math.pow(z[0], k), k * z[1], it('z') + '<tspan font-size="11" dy="-6">' + k + '</tspan>', k === n ? COL.r : COL.ax);
                skala(p);
                grepp('z', COL.z);
                r = Math.pow(z[0], n);
                kat(0, 'z = ' + polar(z[0], z[1]), COL.z);
                kat(1, '|z^' + n + '| = ' + tal(z[0]) + '^' + n + ' ' + lika(r) + ' ' + tal(r), COL.r);
                kat(2, '\\arg(z^' + n + ') = ' + n + ' \\cdot ' + z[1] + '^\\circ = ' + n * z[1] + '^\\circ', COL.r);
                note.innerHTML = (z[0] > 1 ? 'Absolutbeloppet är större än 1, så visarna blir längre och längre.' : z[0] === 1 ? 'Absolutbeloppet är 1, så alla visare är lika långa.' : 'Absolutbeloppet är mindre än 1, så visarna blir kortare och kortare.') +
                    (n * z[1] >= 360 ? ' ' + n * z[1] + '° är samma riktning som ' + varv(n * z[1]) + '°.' : '');
            }
            function ritaRot() {
                var n = lage, w = s.w, r = Math.pow(w[0], 1 / n), v0 = w[1] / n, k, p = [], h = [];
                instr.innerHTML = 'Dra i <em>w</em> och välj <em>n</em>. Lösningarna är blå. Hur långt vrids de när <em>w</em> vrids ett helt varv?';
                svg.appendChild(mk('circle', { cx: 0, cy: 0, r: r * U, fill: 'none', stroke: COL.ax, 'stroke-width': 1.2, 'stroke-dasharray': '4 4' }));
                for (k = 0; k < n; k++) h.push(P(r, v0 + k * 360 / n));
                svg.appendChild(mk('polygon', { points: h.join(' '), fill: 'rgba(37,99,201,0.10)', stroke: COL.z, 'stroke-width': 1.4, 'stroke-linejoin': 'round' }));
                visare(w[0], w[1], COL.w, 2.6);
                p.push(P(w[0], w[1]));
                etikett(w[0], w[1], it('w'), COL.w, 1);
                for (k = 0; k < n; k++) {
                    visare(r, v0 + k * 360 / n, COL.z, 2);
                    p.push(h[k]);
                    etikett(r, v0 + k * 360 / n, it('z') + '<tspan font-size="11" dy="4">' + (k + 1) + '</tspan>', COL.z);
                }
                skala(p, r);
                grepp('w', COL.w);
                kat(0, 'w = ' + polar(w[0], w[1]), COL.w);
                kat(1, 'r = \\sqrt' + (n > 2 ? '[' + n + ']' : '') + '{' + tal(w[0]) + '} ' + lika(r) + ' ' + tal(r), COL.z);
                kat(2, 'v ' + lika(v0) + ' ' + tal(v0) + '^\\circ + k \\cdot ' + tal(360 / n) + '^\\circ', COL.z);
                note.innerHTML = 'Ekvationen <em>z</em><sup>' + n + '</sup> = <em>w</em> har ' + ['två', 'tre', 'fyra', 'fem', 'sex'][n - 2] + ' lösningar. Vinkeln mellan två grannar är 360°/' + n + ' = ' + (360 / n) + '°.';
            }
            function allt() {
                plan();
                knapp.forEach(function (k) { k[1].classList.toggle('active', k[0] === lage); });
                if (namn === 'gang') ritaGang(); else if (namn === 'potens') ritaPotens(); else ritaRot();
            }
            allt();
            return { destroy: function () { el.innerHTML = ''; } };
        };
    }

    window.VISUALISERINGAR = window.VISUALISERINGAR || {};
    window.VISUALISERINGAR['ma4-4.7'] = { mount: skapa('gang') };
    window.VISUALISERINGAR['ma4-4.8'] = { mount: skapa('potens') };
    window.VISUALISERINGAR['ma4-4.9'] = { mount: skapa('rot') };
})();
