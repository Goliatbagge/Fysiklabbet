/* ma4-4.6.js: två visualiseringar i det komplexa talplanet.
 *
 * ma4-4.5 "Räkna med visare": dra i z och w. Välj summa, differens eller
 *   konjugat. Summan ritas genom att w flyttas till spetsen på z, och
 *   differensen är pilen från w till z, flyttad till origo.
 * ma4-4.6 "Visarens längd och vinkel": dra i z. Absolutbeloppet och
 *   argumentet visas, och dessutom räknarens vinkel, som pekar åt motsatt
 *   håll när realdelen är negativ.
 *
 * Talen fäster vid heltalspunkter, så att räkningen går att följa i huvudet.
 * Kortet har klassen vis-stortext (se vis-smal.js). */
(function () {
    'use strict';
    var NS = 'http://www.w3.org/2000/svg', U = 23, N = 6, S = 2 * N * U;
    var VB = [-N * U - 12, -N * U - 22, S + 34, S + 32];
    var COL = { ax: '#1f2530', nat: 'rgba(31,37,48,0.13)', z: '#2563c9', w: '#2f6b34', r: '#c0392b' };
    var I = '<em>i</em>';

    function minus(v) { return String(v).replace('-', '−'); }
    function rakna(v, d) {
        var s = v.toFixed(d);
        if (parseFloat(s) === 0) return '0';
        return s.replace('.', '{,}');
    }
    /* talet a + bi som KaTeX: 3 - 2i, -i, 4, 0 */
    function tex(a, b) {
        if (!b) return String(a);
        var im = (Math.abs(b) === 1 ? '' : Math.abs(b)) + 'i';
        if (!a) return (b < 0 ? '-' : '') + im;
        return a + (b < 0 ? ' - ' : ' + ') + im;
    }
    function par(a, b) { return '(' + tex(a, b) + ')'; }

    function skapa(polar) {
        return function mount(el) {
            var start = polar ? { z: [-3, 2] } : { z: [3, 1], w: [1, 3] };
            var s, lage = 'summa';
            function borja() { s = { z: start.z.slice(), w: start.w ? start.w.slice() : null }; }
            borja();
            function ny(namn, cls, parent) {
                var d = document.createElement(namn);
                if (cls) d.className = cls;
                parent.appendChild(d);
                return d;
            }
            el.innerHTML = '';
            var card = ny('div', 'lab-graf-card lab-vis vis-stortext', el);
            ny('div', 'lab-graf-title', card).textContent = polar ? 'Visarens längd och vinkel' : 'Räkna med visare';
            var steg = polar ? null : ny('div', 'lab-vis-steps', card);
            var instr = ny('div', 'lab-vis-instr', card);
            var knapp = [];
            if (steg) {
                [['summa', '<em>z</em> + <em>w</em>'], ['differens', '<em>z</em> − <em>w</em>'], ['konjugat', 'Konjugatet']].forEach(function (k) {
                    var b = ny('button', 'lab-vis-step', steg);
                    b.type = 'button';
                    b.innerHTML = k[1];
                    b.addEventListener('click', function () { lage = k[0]; allt(); });
                    knapp.push([k[0], b]);
                });
            }
            var scen = ny('div', 'lab-graf-scene lab-vis-scene', card);
            function mk(namn, a, html) {
                var e = document.createElementNS(NS, namn);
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

            function lin(a, b, c, d, col, w, dash) {
                var o = { x1: a * U, y1: -b * U, x2: c * U, y2: -d * U, stroke: col, 'stroke-width': w };
                if (dash) o['stroke-dasharray'] = dash;
                svg.appendChild(mk('line', o));
            }
            function pil(a, b, c, d, col, w, dash) {
                var x = (c - a) * U, y = -(d - b) * U, L = Math.hypot(x, y);
                if (L < 1) return;
                x /= L; y /= L;
                var h = Math.min(11, L), px = c * U, py = -d * U, bx = px - x * h, by = py - y * h;
                lin(a, b, bx / U, -by / U, col, w, dash);
                svg.appendChild(mk('polygon', { fill: col, points: [px, py, bx - y * 5, by + x * 5, bx + y * 5, by - x * 5].join(' ') }));
            }
            function text(x, y, html, col, anchor) {
                svg.appendChild(mk('text', { x: x, y: y, fill: col, 'font-size': 15, 'text-anchor': anchor || 'middle' }, html));
            }
            var EM = '<tspan font-style="italic">';
            function it(t) { return EM + t + '</tspan>'; }
            /* etiketten sätts bortom spetsen, i visarens riktning */
            function etikett(a, b, html, col, sido) {
                var L = Math.hypot(a, b) || 1, ux = a / L, uy = -b / L;
                var x = a * U + ux * 13, y = -b * U + uy * 15 + 5;
                /* bredvid axlarna, aldrig på dem */
                if (!b) y -= 15;
                /* sido: en annan visare fortsätter åt samma håll, så etiketten
                 * flyttas ut vinkelrätt från linjen */
                if (sido) { x = a * U + uy * (15 + html.replace(/<[^>]*>/g, '').length * 4) * (ux < 0 ? 1 : -1); y = -b * U + Math.abs(ux) * 19 + 5; }
                var ank = sido ? 'middle' : ux > 0.3 ? 'start' : ux < -0.3 ? 'end' : 'middle';
                if (!a) { x = 12; ank = 'start'; }
                var in1 = Math.abs(uy) > 0.35 ? (uy < 0 ? 52 : -46) : -14;
                /* ryms inte etiketten bortom spetsen läggs den bredvid linjen */
                var br = html.replace(/<[^>]*>/g, '').length * 8;
                if (ank === 'start' && x + br > N * U + 18) { x = N * U + 18 - br; y += in1; }
                if (ank === 'end' && x - br < -N * U - 8) { x = br - N * U - 8; y += in1; }
                text(x, Math.max(-N * U + 10, Math.min(N * U + 6, y)), html, col, ank);
            }
            function bage(R, grad, col) {
                var t = grad * Math.PI / 180;
                svg.appendChild(mk('path', { fill: 'none', stroke: col, 'stroke-width': 1.8,
                    d: 'M ' + R + ' 0A' + R + ' ' + R + ' 0 0 ' + (grad > 0 ? 0 : 1) + ' ' + (R * Math.cos(t)).toFixed(1) + ' ' + (-R * Math.sin(t)).toFixed(1) }));
            }
            function plan() {
                var i;
                while (svg.firstChild) svg.removeChild(svg.firstChild);
                for (i = -N; i <= N; i++) { lin(i, -N, i, N, COL.nat, 1); lin(-N, i, N, i, COL.nat, 1); }
                pil(-N, 0, N + 0.6, 0, COL.ax, 1.4);
                pil(0, -N, 0, N + 0.6, COL.ax, 1.4);
                text((N + 0.6) * U + 2, -9, 'Re', COL.ax, 'end');
                text(9, -(N + 0.6) * U + 9, 'Im', COL.ax, 'start');
                [-4, -2, 2, 4].forEach(function (v) {
                    lin(v, -0.13, v, 0.13, COL.ax, 1.2);
                    lin(-0.13, v, 0.13, v, COL.ax, 1.2);
                    text(v * U, 19, minus(v), COL.ax);
                    text(-8, -v * U + 5, minus(v), COL.ax, 'end');
                });
            }
            function grepp(namn, col) {
                var p = s[namn];
                svg.appendChild(mk('circle', { cx: p[0] * U, cy: -p[1] * U, r: 5, fill: col }));
                var h = mk('circle', { cx: p[0] * U, cy: -p[1] * U, r: 18, fill: 'transparent', 'data-namn': namn });
                h.style.cursor = 'grab';
                h.style.touchAction = 'none';
                svg.appendChild(h);
            }
            var drar = null;
            svg.addEventListener('pointerdown', function (e) {
                var n = e.target.getAttribute && e.target.getAttribute('data-namn');
                if (!n) return;
                drar = n;
                try { svg.setPointerCapture(e.pointerId); } catch (x) { /* går bra utan */ }
                e.preventDefault();
            });
            svg.addEventListener('pointermove', function (e) {
                if (!drar) return;
                var b = svg.getBoundingClientRect();
                var x = Math.round((VB[0] + (e.clientX - b.left) / b.width * VB[2]) / U);
                var y = Math.round(-(VB[1] + (e.clientY - b.top) / b.height * VB[3]) / U);
                var g = polar ? 5 : 3;
                x = Math.max(-g, Math.min(g, x)); y = Math.max(-g, Math.min(g, y));
                if ((x || y) && (x !== s[drar][0] || y !== s[drar][1])) { s[drar] = [x, y]; allt(); }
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
            function rita45() {
                var z = s.z, w = s.w, a, b;
                if (lage === 'konjugat') {
                    instr.innerHTML = 'Dra i <em>z</em>. Konjugatet är spegelbilden i Re-axeln.';
                    lin(z[0], z[1], z[0], -z[1], COL.ax, 1.2, '4 4');
                    pil(0, 0, z[0], -z[1], COL.r, 2.4);
                    pil(0, 0, z[0], z[1], COL.z, 2.4);
                    if (z[1]) etikett(z[0], -z[1], EM + 'z̄</tspan>', COL.r);
                    etikett(z[0], z[1], it('z'), COL.z);
                    grepp('z', COL.z);
                    kat(0, 'z = ' + tex(z[0], z[1]), COL.z);
                    kat(1, '\\bar{z} = ' + tex(z[0], -z[1]), COL.r);
                    kat(2, '');
                    note.innerHTML = z[1] ? 'Realdelen är densamma. Imaginärdelen byter tecken.' : 'Talet är reellt och ligger på Re-axeln. Då är det sin egen spegelbild.';
                    return;
                }
                var plus = lage === 'summa';
                a = plus ? z[0] + w[0] : z[0] - w[0];
                b = plus ? z[1] + w[1] : z[1] - w[1];
                instr.innerHTML = plus
                    ? 'Dra i <em>z</em> och <em>w</em>. Den streckade visaren är <em>w</em>, flyttad till spetsen på <em>z</em>.'
                    : 'Dra i <em>z</em> och <em>w</em>. Den streckade pilen går från <em>w</em> till <em>z</em>. Flyttad till origo är den visaren för <em>z</em> − <em>w</em>.';
                pil(0, 0, z[0], z[1], COL.z, 2.2);
                pil(0, 0, w[0], w[1], COL.w, 2.2);
                if (plus) pil(z[0], z[1], a, b, COL.w, 2, '5 4');
                else pil(w[0], w[1], z[0], z[1], COL.r, 2, '5 4');
                pil(0, 0, a, b, COL.r, 2.6);
                var bortom = function (p) {
                    return a * p[1] === b * p[0] && a * p[0] + b * p[1] > 0 && a * a + b * b > p[0] * p[0] + p[1] * p[1];
                };
                var lika = z[0] === w[0] && z[1] === w[1];
                if (a || b) etikett(a, b, it('z') + (plus ? ' + ' : ' − ') + it('w'), COL.r);
                if (!(a === z[0] && b === z[1])) etikett(z[0], z[1], lika ? it('z') + ' = ' + it('w') : it('z'), COL.z, bortom(z));
                if (!lika && !(a === w[0] && b === w[1])) etikett(w[0], w[1], it('w'), COL.w, bortom(w));
                grepp('w', COL.w);
                grepp('z', COL.z);
                kat(0, 'z = ' + tex(z[0], z[1]) + '\\qquad w = ' + tex(w[0], w[1]));
                kat(1, (plus ? 'z + w = ' : 'z - w = ') + tex(a, b), COL.r);
                kat(2, '');
                note.innerHTML = plus ? 'Realdelarna adderas för sig och imaginärdelarna för sig.'
                    : 'Realdelarna subtraheras för sig och imaginärdelarna för sig.';
            }
            function rita46() {
                var a = s.z[0], b = s.z[1], r2 = a * a + b * b, r = Math.sqrt(r2);
                var v = Math.atan2(b, a) * 180 / Math.PI, rv = a ? Math.atan(b / a) * 180 / Math.PI : null;
                var fel = a < 0, h = r2 === Math.round(r) * Math.round(r);
                if (fel && v < 0) v += 360;
                instr.innerHTML = 'Dra i <em>z</em>. När realdelen är negativ visar den röda streckade pilen åt vilket håll räknarens vinkel pekar.';
                if (a && (b > 0 || b < -1)) lin(a, b, a, b < 0 ? -1.1 : 0, COL.ax, 1.2, '4 4'); /* fri från axelns tal */
                if (fel) {
                    pil(0, 0, -a, -b, COL.r, 2, '5 4');
                    if (Math.abs(rv) > 1) bage(40, rv, COL.r);
                }
                if (Math.abs(v) > 1) {
                    if (v > 180) {
                        var t = v * Math.PI / 180;
                        svg.appendChild(mk('path', { fill: 'none', stroke: COL.z, 'stroke-width': 1.8,
                            d: 'M 26 0A26 26 0 1 0 ' + (26 * Math.cos(t)).toFixed(1) + ' ' + (-26 * Math.sin(t)).toFixed(1) }));
                    } else if (v === 180) {
                        svg.appendChild(mk('path', { fill: 'none', stroke: COL.z, 'stroke-width': 1.8, d: 'M 26 0A26 26 0 0 0 -26 0' }));
                    } else bage(26, v, COL.z);
                }
                pil(0, 0, a, b, COL.z, 2.6);
                etikett(a, b, it('z'), COL.z);
                grepp('z', COL.z);
                kat(0, 'z = ' + tex(a, b) + '\\qquad |z| = ' + (h ? Math.round(r) : '\\sqrt{' + r2 + '} \\approx ' + rakna(r, 2)), COL.z);
                var kvad = a > 0 ? (b > 0 ? 'första' : 'fjärde') : (b > 0 ? 'andra' : 'tredje');
                var hel = function (x) { return Math.abs(x - Math.round(x)) < 1e-9; };
                var g = function (x) { return (hel(x) ? '= ' + Math.round(x) : '\\approx ' + rakna(x, 1)) + '^\\circ'; };
                if (!a) {
                    kat(1, '');
                    kat(2, '\\arg z ' + g(v), COL.z);
                    note.innerHTML = 'Realdelen är 0, så kvoten <em>b</em>/<em>a</em> finns inte. Läs av vinkeln i figuren.';
                    return;
                }
                kat(1, '\\tan^{-1}\\left(\\dfrac{' + b + '}{' + a + '}\\right) ' + g(rv), fel ? COL.r : COL.ax);
                kat(2, '\\arg z ' + (fel ? g(rv) + ' + 180^\\circ ' : '') + (hel(v) ? '= ' + Math.round(v) : (fel ? '= ' : '\\approx ') + rakna(v, 1)) + '^\\circ', COL.z);
                note.innerHTML = !b ? (fel ? 'Talet är reellt och negativt. Visaren pekar rakt åt vänster.' : 'Talet är reellt och positivt. Visaren pekar rakt åt höger.')
                    : 'Talet ligger i ' + kvad + ' kvadranten. ' + (fel ? 'Realdelen är negativ, så vi lägger till ett halvt varv.' : 'Realdelen är positiv, så räknarens vinkel stämmer.');
            }
            function allt() {
                plan();
                knapp.forEach(function (k) { k[1].classList.toggle('active', k[0] === lage); });
                if (polar) rita46(); else rita45();
            }
            allt();
            return { destroy: function () { el.innerHTML = ''; } };
        };
    }

    window.VISUALISERINGAR = window.VISUALISERINGAR || {};
    window.VISUALISERINGAR['ma4-4.5'] = { mount: skapa(false) };
    window.VISUALISERINGAR['ma4-4.6'] = { mount: skapa(true) };
})();
