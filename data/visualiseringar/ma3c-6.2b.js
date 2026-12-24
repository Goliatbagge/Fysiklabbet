/* ma3c-6.2b.js: visualiseringen "Punkten på enhetscirkeln". Hör till
 * ma3c-6.2 och ma4-1.2 (definitionen av sinus och cosinus på enhetscirkeln).
 *
 * Kärninsikt: cos v och sin v är punktens x- och y-koordinat, för vilken
 * vinkel som helst. Tre steg:
 *   1. Koordinaterna: dra punkten runt cirkeln, se koordinaterna och tecknen.
 *   2. Vinkeln −v: spegelbilden i x-axeln, cos lika och sin med bytt tecken.
 *   3. Hela varv: vrid punkten flera varv åt båda hållen, samma punkt igen.
 *
 * Bara grader: radianer och sinuskurvan kommer först i ma4 (ma4-1.5.js, ma4-1.10.js).
 * Kortet har klassen vis-stortext (se vis-smal.js). */
(function () {
    'use strict';
    var W = 370, H = 322, CX = 185, CY = 161, R = 110;
    var COL = { axis: '#1f2530', cos: '#2563c9', sin: '#3f7030', neg: '#c8324a',
                track: 'rgba(15,22,32,0.22)' };
    var NS = 'http://www.w3.org/2000/svg';

    function fmt(v) {
        var s = v.toFixed(2);
        if (parseFloat(s) === 0) return '0';
        return s.replace(/\.?0+$/, '').replace('.', ',').replace('-', '−');
    }
    function tex(v) { return fmt(v).replace(',', '{,}').replace('−', '-'); }
    function eq(v) { return Math.abs(v - Math.round(v * 100) / 100) < 1e-9 ? '=' : '\\approx'; }
    function rad(d) { return d * Math.PI / 180; }
    function clamp(v, a, b) { return Math.max(a, Math.min(b, v)); }
    function mod360(d) { return ((d % 360) + 360) % 360; }

    function mount(el) {
        var state = { step: 1, v: 40 };
        var LAGEN = {
            1: { min: 0, max: 360, start: 40,
                 instr: 'Dra punkten runt cirkeln. Den blå sträckan är <span class="var-compound"><em>x</em>-koordinaten</span>, cos&nbsp;<em>v</em>. ' +
                        'Den gröna är <span class="var-compound"><em>y</em>-koordinaten</span>, sin&nbsp;<em>v</em>. När blir de negativa?' },
            2: { min: 0, max: 180, start: 40,
                 instr: 'Vinkeln −<em>v</em> vrids lika mycket, men medurs. Dra i punkten och jämför de två punkternas koordinater.' },
            3: { min: -360, max: 720, start: 430,
                 instr: 'Vrid punkten mer än ett varv, eller åt andra hållet. Vilka vinklar ger samma punkt?' }
        };

        function div(cls, parent) {
            var d = document.createElement('div');
            d.className = cls;
            parent.appendChild(d);
            return d;
        }
        el.innerHTML = '';
        var card = div('lab-graf-card lab-vis vis-stortext', el);
        div('lab-graf-title', card).textContent = 'Punkten på enhetscirkeln';
        var stegRad = div('lab-vis-steps', card), instr = div('lab-vis-instr', card);
        var scen = div('lab-graf-scene lab-vis-scene', card);
        function mk(namn, a, text) {
            var e = document.createElementNS(NS, namn);
            for (var k in a) e.setAttribute(k, a[k]);
            if (text != null) e.textContent = text;
            return e;
        }
        var svg = mk('svg', { viewBox: '0 0 ' + W + ' ' + H, width: 480, height: Math.round(480 * H / W),
            'font-family': 'DM Sans, system-ui, sans-serif', role: 'img',
            'aria-label': 'Enhetscirkeln med en punkt som går att dra. Punktens x-koordinat är cosinus för vinkeln och y-koordinaten är sinus för vinkeln.' });
        svg.classList.add('lab-graf-svg');
        svg.style.cursor = 'default';
        svg.style.touchAction = 'none';
        scen.appendChild(svg);
        var fA = div('lab-vis-formel', card), fB = div('lab-vis-formel', card), note = div('lab-vis-note', card);
        var ctr = div('lab-graf-controls', card), foot = div('lab-graf-foot', card);

        var knappar = ['1 · Koordinaterna', '2 · Vinkeln −v', '3 · Hela varv'].map(function (t, i) {
            var b = document.createElement('button');
            b.type = 'button'; b.className = 'lab-vis-step';
            if (i === 1) b.innerHTML = '2 · Vinkeln −<em>v</em>'; else b.textContent = t;
            b.addEventListener('click', function () { tillSteg(i + 1); });
            stegRad.appendChild(b);
            return b;
        });

        /* ---- glidare och sifferfält ---- */
        var rad1 = div('lab-graf-row', ctr), lbl = document.createElement('label');
        lbl.className = 'lab-graf-lbl';
        var namn = document.createElement('em'); namn.textContent = 'v'; lbl.appendChild(namn);
        var sl = document.createElement('input'), falt = document.createElement('input');
        sl.type = 'range'; sl.className = 'lab-graf-slider'; sl.step = 1;
        falt.type = 'number'; falt.className = 'lab-graf-num'; falt.step = 1;
        [sl, falt].forEach(function (x) { x.setAttribute('aria-label', 'Vinkeln v i grader'); });
        lbl.appendChild(sl); rad1.appendChild(lbl); rad1.appendChild(falt);
        function satt(v, fran) {
            if (!isFinite(v)) return;
            var L = LAGEN[state.step];
            state.v = clamp(Math.round(v), L.min, L.max);
            if (fran !== 'sl') sl.value = state.v;
            if (fran !== 'falt') falt.value = String(state.v);
            var p = (state.v - L.min) / (L.max - L.min) * 100;
            sl.style.background = 'linear-gradient(to right, ' + COL.cos + ' ' + p + '%, ' + COL.track + ' ' + p + '%)';
            rita(); formler();
        }
        sl.addEventListener('input', function () { satt(parseFloat(sl.value), 'sl'); });
        falt.addEventListener('input', function () { satt(parseFloat(falt.value), 'falt'); });
        falt.addEventListener('blur', function () { falt.value = String(state.v); });
        var om = document.createElement('button');
        om.type = 'button'; om.className = 'lab-graf-reset'; om.textContent = 'Börja om';
        om.addEventListener('click', function () { tillSteg(1); });
        foot.appendChild(om);
        function tillSteg(n) {
            state.step = n;
            var L = LAGEN[n];
            sl.min = falt.min = L.min; sl.max = falt.max = L.max;
            instr.innerHTML = L.instr;
            knappar.forEach(function (b, i) { b.classList.toggle('active', i + 1 === n); });
            satt(L.start);
        }

        /* ---- dra i punkten: vinkeln ändras med så mycket som pekaren vrids,
         * så att det går att vrida flera varv i steg 3 ---- */
        var drar = null;
        function pekVinkel(e) {
            var r = svg.getBoundingClientRect();
            return Math.atan2(CY - (e.clientY - r.top) * H / r.height,
                              (e.clientX - r.left) * W / r.width - CX) * 180 / Math.PI;
        }
        svg.addEventListener('pointermove', function (e) {
            if (!drar) return;
            var a = pekVinkel(e), d = mod360(a - drar.a + 180) - 180, L = LAGEN[state.step];
            drar.a = a;
            drar.v = drar.v + d;
            if (state.step === 1) drar.v = mod360(drar.v);
            else drar.v = clamp(drar.v, L.min, L.max);
            satt(drar.v);
        });
        function slapp() { drar = null; }
        svg.addEventListener('pointerup', slapp);
        svg.addEventListener('pointercancel', slapp);

        /* ---- scenen ---- */
        function linje(x1, y1, x2, y2, col, w, extra) {
            var a = { x1: x1, y1: y1, x2: x2, y2: y2, stroke: col, 'stroke-width': w };
            for (var k in extra || {}) a[k] = extra[k];
            svg.appendChild(mk('line', a));
        }
        function text(x, y, delar, col, ank) {
            var t = mk('text', { x: x.toFixed(1), y: y.toFixed(1), 'font-size': 16, fill: col, 'text-anchor': ank || 'middle' });
            delar.forEach(function (d) {
                t.appendChild(mk('tspan', d.charAt(0) === '*' ? { 'font-style': 'italic' } : {}, d.replace(/^\*/, '')));
            });
            svg.appendChild(t);
        }
        function pa(d, r) { return [CX + r * Math.cos(rad(d)), CY - r * Math.sin(rad(d))]; }
        function bage(d0, d1, r0, r1, col) {
            var n = Math.max(2, Math.ceil(Math.abs(d1 - d0) / 4)), s = '', i, q;
            for (i = 0; i <= n; i++) {
                q = pa(d0 + (d1 - d0) * i / n, r0 + (r1 - r0) * i / n);
                s += (i ? 'L' : 'M') + q[0].toFixed(1) + ' ' + q[1].toFixed(1);
            }
            svg.appendChild(mk('path', { d: s, fill: 'none', stroke: col, 'stroke-width': 1.6 }));
        }
        /* pilspets i bågens ände, längs tangenten */
        function spets(d, r, hall, col) {
            var p = pa(d, r), t = rad(d), ux = -Math.sin(t) * hall, uy = -Math.cos(t) * hall;
            svg.appendChild(mk('polygon', { fill: col, points: [
                [p[0] + ux * 4, p[1] + uy * 4],
                [p[0] - ux * 5 - uy * 4, p[1] - uy * 5 + ux * 4],
                [p[0] - ux * 5 + uy * 4, p[1] - uy * 5 - ux * 4]
            ].map(function (q) { return q[0].toFixed(1) + ',' + q[1].toFixed(1); }).join(' ') }));
        }
        /* vinkelns namn i bågen, längre ut när vinkeln är liten */
        function vinkelNamn(d, delar, col, bredd) {
            var m = Math.abs(d);
            if (m < 14) return;
            var r = Math.max(46, (bredd + 8) / (2 * Math.sin(rad(Math.min(m, 180) / 2))));
            var b = m / 2;
            if (Math.abs(b - 90) < 20) b = b < 90 ? 70 : 110;
            if (b > 160) b = 160;
            var q = pa(d < 0 ? -b : b, Math.min(r, 84));
            text(q[0], q[1] + 5, delar, col);
        }
        function sinus(d, delar, col, bredd) {
            var c = Math.cos(rad(d)), s = Math.sin(rad(d)), fx = CX + R * c;
            if (Math.abs(s) * R < 3) return;
            linje(fx, CY, fx, CY - R * s, col, 3.2);
            if (Math.abs(s) * R < 38) return;
            var sida = c >= 0 ? 1 : -1, ym = CY - R * s / 2;
            var kant = CX + sida * R * Math.sqrt(1 - s * s / 4);
            var x = Math.abs(kant - fx) > bredd + 14 ? fx + sida * 7 : kant + sida * 8;
            text(x, ym + 5, delar, col, sida > 0 ? 'start' : 'end');
        }

        function rita() {
            while (svg.firstChild) svg.removeChild(svg.firstChild);
            var v = state.v, c = Math.cos(rad(v)), s = Math.sin(rad(v)), P = pa(v, R);
            svg.appendChild(mk('circle', { cx: CX, cy: CY, r: R, fill: 'none', stroke: COL.axis, 'stroke-width': 1.5 }));
            linje(CX - R - 26, CY, CX + R + 32, CY, COL.axis, 1.4);
            linje(CX, CY + R + 26, CX, CY - R - 32, COL.axis, 1.4);
            svg.appendChild(mk('polygon', { fill: COL.axis, points: (CX + R + 41) + ',' + CY + ' ' + (CX + R + 32) + ',' + (CY - 4.5) + ' ' + (CX + R + 32) + ',' + (CY + 4.5) }));
            svg.appendChild(mk('polygon', { fill: COL.axis, points: CX + ',' + (CY - R - 41) + ' ' + (CX - 4.5) + ',' + (CY - R - 32) + ' ' + (CX + 4.5) + ',' + (CY - R - 32) }));
            text(CX + R + 53, CY + 5, ['*x'], COL.axis);
            text(CX - 14, CY - R - 30, ['*y'], COL.axis);

            linje(CX, CY, P[0], P[1], COL.axis, 1.8);
            if (state.step < 3) {
                if (Math.abs(c) * R > 3) linje(CX, CY, CX + R * c, CY, COL.cos, 3.2);
                if (state.step === 1 && Math.abs(c) * R > 54)
                    text(CX + R * c / 2, s >= 0 ? CY + 20 : CY - 9, ['cos ', '*v'], COL.cos);
                if (state.step === 2) {
                    var Q = pa(-v, R);
                    linje(CX, CY, Q[0], Q[1], COL.axis, 1.8);
                    sinus(-v, ['sin(−', '*v', ')'], COL.neg, 58);
                    if (v > 3) { bage(0, -v, 28, 28, COL.neg); vinkelNamn(-v, ['−', '*v'], COL.neg, 18); }
                    svg.appendChild(mk('circle', { cx: Q[0], cy: Q[1], r: 5, fill: COL.neg }));
                }
                sinus(v, ['sin ', '*v'], COL.sin, 38);
                if (v > 3) { bage(0, v, 28, 28, COL.axis); vinkelNamn(v, ['*v'], COL.axis, 9); }
            } else if (Math.abs(v) > 8) {
                var r1 = 26 + Math.abs(v) / 360 * 11;
                bage(0, v - (v > 0 ? 6 : -6), 26, r1, COL.neg);
                spets(v - (v > 0 ? 6 : -6), r1, v > 0 ? 1 : -1, COL.neg);
            }
            svg.appendChild(mk('circle', { cx: P[0], cy: P[1], r: 6, fill: COL.axis }));
            var grepp = mk('circle', { cx: P[0], cy: P[1], r: 20, fill: 'rgba(0,0,0,0)' });
            grepp.style.cursor = 'grab';
            grepp.addEventListener('pointerdown', function (e) {
                drar = { a: pekVinkel(e), v: state.v };
                try { svg.setPointerCapture(e.pointerId); } catch (err) { /* äldre webbläsare */ }
                e.preventDefault();
            });
            svg.appendChild(grepp);
        }

        /* ---- formlerna under scenen ---- */
        function kat(d, t) {
            if (window.katex) { try { window.katex.render(t, d, { throwOnError: false }); return; } catch (e) { /* som text */ } }
            d.textContent = t;
        }
        function farg(col, t) { return '\\textcolor{' + col + '}{' + t + '}'; }
        var KV = ['första', 'andra', 'tredje', 'fjärde'];
        function formler() {
            var v = state.v, c = Math.cos(rad(v)), s = Math.sin(rad(v)), w = mod360(v);
            if (state.step === 1) {
                kat(fA, farg(COL.cos, '\\cos ' + v + '^\\circ ' + eq(c) + ' ' + tex(c)) + '\\qquad ' +
                        farg(COL.sin, '\\sin ' + v + '^\\circ ' + eq(s) + ' ' + tex(s)));
                fB.style.display = 'none';
                note.innerHTML = w % 90 === 0 ? 'Punkten ligger på en av axlarna, så en av koordinaterna är 0.' :
                    'Punkten ligger i ' + KV[Math.floor(w / 90)] + ' kvadranten: cos&nbsp;<em>v</em> är ' + (c > 0 ? 'positivt' : 'negativt') +
                    ' och sin&nbsp;<em>v</em> är ' + (s > 0 ? 'positivt' : 'negativt') + '.';
            } else if (state.step === 2) {
                kat(fA, farg(COL.cos, '\\cos(-' + v + '^\\circ) = \\cos ' + v + '^\\circ ' + eq(c) + ' ' + tex(c)));
                fB.style.display = '';
                kat(fB, farg(COL.sin, '\\sin ' + v + '^\\circ ' + eq(s) + ' ' + tex(s)) + '\\qquad ' +
                        farg(COL.neg, '\\sin(-' + v + '^\\circ) ' + eq(s) + ' ' + tex(-s)));
                note.innerHTML = 'Punkterna är varandras spegelbilder i <span class="var-compound"><em>x</em>-axeln</span>.';
            } else {
                var n = (v - w) / 360;
                kat(fA, 'v = ' + v + '^\\circ' + (n === 0 ? '' : ' = ' + w + '^\\circ ' + (n > 0 ? '+ ' : '- ') +
                        (Math.abs(n) > 1 ? Math.abs(n) + ' \\cdot ' : '') + '360^\\circ'));
                fB.style.display = '';
                kat(fB, farg(COL.cos, '\\cos v ' + eq(c) + ' ' + tex(c)) + '\\qquad ' + farg(COL.sin, '\\sin v ' + eq(s) + ' ' + tex(s)));
                note.innerHTML = n === 0 ? 'Vrid vidare förbi 360°, eller åt andra hållet förbi 0°.' : 'Samma punkt som ' + w + '°.';
            }
        }

        tillSteg(1);
        return { destroy: function () { el.innerHTML = ''; } };
    }

    window.VISUALISERINGAR = window.VISUALISERINGAR || {};
    window.VISUALISERINGAR['ma3c-6.2'] = window.VISUALISERINGAR['ma4-1.2'] = { mount: mount };
})();
