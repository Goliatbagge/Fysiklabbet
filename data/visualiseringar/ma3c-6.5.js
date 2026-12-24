/* ma3c-6.5.js: visualiseringen "Vinkeln, höjden och arean".
 *
 * Kärninsikt: areasatsen är basen gånger höjden delat med två, där höjden är
 * h = b · sin C. Eleven drar hörnet A och ser höjden och arean ändras. Arean
 * är störst när C är rät, och vinklarna C och 180° − C ger samma höjd och
 * samma area (det är därför exempel 2 i genomgången har två svar).
 *
 * C ligger i origo, sidan a = CB är vågrät bas och b = CA. Skalan är fast, så
 * att längderna går att jämföra. Bara grader, inga sinuskurvor (de kommer i ma4).
 * Kortet har klassen vis-stortext (se vis-smal.js). */
(function () {
    'use strict';
    var W = 370, H = 252, CX = 185, CY = 206, U = 20;
    var MIN = 10, MAX = 170;
    var COL = { ink: '#1f2530', a: '#2563c9', b: '#7a3fb0', h: '#c8324a', andra: '#8a8f98', track: 'rgba(15,22,32,0.22)' };
    var NS = 'http://www.w3.org/2000/svg';

    function rad(d) { return d * Math.PI / 180; }
    function clamp(v, a, b) { return Math.max(a, Math.min(b, v)); }
    function tal(v, d) {
        var s = v.toFixed(d);
        if (parseFloat(s) === 0) return '0';
        if (s.indexOf('.') > 0) s = s.replace(/\.?0+$/, '');
        return s;
    }
    function tex(v, d) { return tal(v, d).replace('.', '{,}'); }
    function eq(v) { return Math.abs(v - Math.round(v * 10) / 10) < 1e-7 ? '=' : '\\approx'; }

    function mount(el) {
        var state = { a: 8, b: 6, C: 50, andra: false };
        function div(cls, parent) {
            var d = document.createElement('div');
            d.className = cls;
            parent.appendChild(d);
            return d;
        }
        el.innerHTML = '';
        var card = div('lab-graf-card lab-vis vis-stortext', el);
        div('lab-graf-title', card).textContent = 'Vinkeln, höjden och arean';
        div('lab-vis-instr', card).innerHTML = 'Dra i hörnet <em>A</em>. Sidorna <em>a</em> och <em>b</em> ändras inte, ' +
            'bara vinkeln mellan dem. Vilken vinkel ger störst area?';
        var scen = div('lab-graf-scene lab-vis-scene', card);
        function mk(namn, a, text) {
            var e = document.createElementNS(NS, namn);
            for (var k in a) e.setAttribute(k, a[k]);
            if (text != null) e.textContent = text;
            return e;
        }
        var svg = mk('svg', { viewBox: '0 0 ' + W + ' ' + H, width: 480, height: Math.round(480 * H / W),
            'font-family': 'DM Sans, system-ui, sans-serif', role: 'img',
            'aria-label': 'Triangeln ABC med sidan a som vågrät bas och sidan b från hörnet C till hörnet A. Hörnet A går att dra. Höjden från A till basen är streckad.' });
        svg.classList.add('lab-graf-svg');
        svg.style.cursor = 'default';
        svg.style.touchAction = 'none';
        scen.appendChild(svg);
        var fA = div('lab-vis-formel', card), fB = div('lab-vis-formel', card), note = div('lab-vis-note', card);
        var akt = div('lab-vis-actions', card), ctr = div('lab-graf-controls', card), foot = div('lab-graf-foot', card);

        var spegel = document.createElement('button');
        spegel.type = 'button'; spegel.className = 'lab-btn';
        spegel.addEventListener('click', function () { state.andra = !state.andra; allt(); });
        akt.appendChild(spegel);

        /* ---- glidare och sifferfält ---- */
        var rader = [];
        function glidare(nyckel, min, max, col) {
            var rd = div('lab-graf-row', ctr), lbl = document.createElement('label');
            lbl.className = 'lab-graf-lbl';
            var em = document.createElement('em'); em.textContent = nyckel; em.style.color = col; lbl.appendChild(em);
            var sl = document.createElement('input'), falt = document.createElement('input');
            sl.type = 'range'; sl.className = 'lab-graf-slider';
            falt.type = 'number'; falt.className = 'lab-graf-num';
            [sl, falt].forEach(function (x) {
                x.min = min; x.max = max; x.step = 1;
                x.setAttribute('aria-label', nyckel === 'C' ? 'Vinkeln C i grader' : 'Sidan ' + nyckel + ' i centimeter');
            });
            lbl.appendChild(sl); rd.appendChild(lbl); rd.appendChild(falt);
            function satt(v, fran) {
                if (!isFinite(v)) return;
                state[nyckel] = clamp(Math.round(v), min, max);
                allt(fran);
            }
            sl.addEventListener('input', function () { satt(parseFloat(sl.value)); });
            falt.addEventListener('input', function () { satt(parseFloat(falt.value), falt); });
            falt.addEventListener('blur', function () { falt.value = String(state[nyckel]); });
            rader.push(function (fran) {
                sl.value = state[nyckel];
                if (fran !== falt) falt.value = String(state[nyckel]);
                var p = (state[nyckel] - min) / (max - min) * 100;
                sl.style.background = 'linear-gradient(to right, ' + col + ' ' + p + '%, ' + COL.track + ' ' + p + '%)';
            });
        }
        glidare('C', MIN, MAX, COL.ink);
        glidare('a', 4, 8, COL.a);
        glidare('b', 4, 8, COL.b);
        var om = document.createElement('button');
        om.type = 'button'; om.className = 'lab-graf-reset'; om.textContent = 'Börja om';
        om.addEventListener('click', function () { state = { a: 8, b: 6, C: 50, andra: false }; allt(); });
        foot.appendChild(om);

        /* ---- dra i hörnet A ---- */
        var drar = false;
        svg.addEventListener('pointermove', function (e) {
            if (!drar) return;
            var r = svg.getBoundingClientRect();
            var x = (e.clientX - r.left) * W / r.width - CX, y = CY - (e.clientY - r.top) * H / r.height;
            state.C = clamp(Math.round(Math.atan2(Math.max(y, 0), x) * 180 / Math.PI), MIN, MAX);
            allt();
        });
        function slapp() { drar = false; }
        svg.addEventListener('pointerup', slapp);
        svg.addEventListener('pointercancel', slapp);

        /* ---- scenen ---- */
        function linje(p, q, col, w, streck) {
            var a = { x1: p[0], y1: p[1], x2: q[0], y2: q[1], stroke: col, 'stroke-width': w, 'stroke-linecap': 'round' };
            if (streck) { a['stroke-dasharray'] = streck; a['stroke-linecap'] = 'butt'; }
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

        function rita() {
            while (svg.firstChild) svg.removeChild(svg.firstChild);
            var v = state.C, bl = state.b * U, O = [CX, CY], B = [CX + state.a * U, CY], A = pa(v, bl), P = [A[0], CY];
            var trubbig = v > 90, rat = v === 90, hojd = CY - A[1];
            svg.appendChild(mk('polygon', { points: [O, B, A].map(function (p) { return p.join(','); }).join(' '), fill: 'rgba(37,99,201,0.08)' }));
            if (state.andra && !rat) {
                var Q = pa(180 - v, bl);
                linje(A, Q, COL.andra, 1.2, '2 4');
                linje(O, Q, COL.andra, 1.6, '5 4');
                linje(Q, B, COL.andra, 1.6, '5 4');
                svg.appendChild(mk('circle', { cx: Q[0], cy: Q[1], r: 4, fill: COL.andra }));
            }
            if (P[0] < CX) linje(P, O, COL.ink, 1.2, '4 4');
            if (P[0] > B[0]) linje(B, P, COL.ink, 1.2, '4 4');
            if (!rat) {
                linje(A, P, COL.h, 2, '6 4');
                if (hojd > 16 && Math.abs(P[0] - CX) > 12) {
                    var s = trubbig || P[0] < B[0] - 12 ? 9 : -9;
                    svg.appendChild(mk('path', { d: 'M' + (P[0] + s) + ' ' + CY + ' v-9h' + (-s), fill: 'none', stroke: COL.ink, 'stroke-width': 1.2 }));
                }
            }
            linje(A, B, COL.ink, 2);
            linje(O, B, COL.a, 3);
            linje(O, A, COL.b, 3);
            /* vinkeln vid C, från basen till sidan b */
            if (rat) svg.appendChild(mk('path', { d: 'M' + (CX + 13) + ' ' + CY + ' v-13h-13', fill: 'none', stroke: COL.ink, 'stroke-width': 1.5 }));
            else {
                var p1 = pa(0, 20), p2 = pa(v, 20);
                svg.appendChild(mk('path', { d: 'M' + p1[0] + ' ' + p1[1] + ' A20 20 0 0 0 ' + p2[0].toFixed(1) + ' ' + p2[1].toFixed(1), fill: 'none', stroke: COL.ink, 'stroke-width': 1.5 }));
            }
            text(CX, CY + 24, ['*C', ' = ' + v + '°'], COL.ink);
            text(B[0] + 8, CY + 24, ['*B'], COL.ink);
            text(A[0] + (trubbig ? -4 : 4), A[1] - 12, ['*A'], COL.ink);
            text(CX + state.a * U * 0.68, CY + 24, ['*a'], COL.a);
            /* namnen b och h skrivs bara när de får plats utan att nudda en linje */
            if (v >= 40 && v <= 140) {
                var m = pa(v, bl * (trubbig ? 0.36 : 0.55)), n = rad(trubbig ? v - 90 : v + 90);
                text(m[0] + 14 * Math.cos(n), m[1] - 14 * Math.sin(n) + 5, ['*b'], COL.b);
            }
            if (!rat && hojd > 44) text(P[0] + (trubbig ? -9 : 9), CY - hojd * 0.42, ['*h'], COL.h, trubbig ? 'end' : 'start');
            var grepp = mk('circle', { cx: A[0], cy: A[1], r: 24, fill: 'rgba(0,0,0,0)' });
            svg.appendChild(mk('circle', { cx: A[0], cy: A[1], r: 7, fill: COL.ink }));
            grepp.style.cursor = 'grab';
            grepp.addEventListener('pointerdown', function (e) {
                drar = true;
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
        function formler() {
            var v = state.C, h = state.b * Math.sin(rad(v)), T = state.a * h / 2;
            if (v === 90 || v === 30 || v === 150) { h = Math.round(h * 100) / 100; T = Math.round(T * 100) / 100; }
            kat(fA, farg(COL.h, 'h') + ' = ' + farg(COL.b, 'b') + '\\sin C ' + eq(h) + ' ' + tex(h, 1) + '\\ \\mathrm{cm}');
            kat(fB, 'T = \\dfrac{' + farg(COL.a, 'a') + farg(COL.b, 'b') + '\\sin C}{2} ' + eq(T) + ' ' + tex(T, 1) + '\\ \\mathrm{cm}^2');
            spegel.style.display = v === 90 ? 'none' : '';
            spegel.textContent = state.andra ? 'Dölj den andra triangeln' : 'Visa triangeln med vinkeln ' + (180 - v) + '°';
            if (v === 90) note.innerHTML = 'Vinkeln är rät. Då är höjden lika lång som sidan <em>b</em>, och arean är så stor som den kan bli.';
            else if (state.andra) note.innerHTML = 'Vinklarna ' + v + '° och ' + (180 - v) + '° ger samma höjd. Därför har trianglarna samma area.';
            else if (v > 90) note.innerHTML = 'Vinkeln är trubbig. Höjden hamnar utanför triangeln, men formeln är densamma.';
            else note.innerHTML = 'Höjden är kortare än <em>b</em>, eftersom sin&nbsp;<em>C</em>&nbsp;&lt;&nbsp;1.';
        }
        function allt(fran) {
            rader.forEach(function (f) { f(fran); });
            rita(); formler();
        }
        allt();
        return { destroy: function () { el.innerHTML = ''; } };
    }

    window.VISUALISERINGAR = window.VISUALISERINGAR || {};
    window.VISUALISERINGAR['ma3c-6.5'] = { mount: mount };
})();
