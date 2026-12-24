/* ma4-1.5.js: visualiseringen "Bågen mätt i radier" (radianer).
 *
 * Kärninsikt: vinkeln i radianer är antalet radier som får plats längs
 * bågen, v = b/r. Bågen ritas i radielånga bitar, och under cirkeln ligger
 * den uträtad på en skala som är graderad i radier. Ändras r växer cirkeln
 * och bågen, men vinkeln är densamma.
 * Sinuskurvan visas inte: den kommer först i ma4-1.10.
 * Kortet har klassen vis-stortext (se vis-smal.js). */
(function () {
    'use strict';
    var W = 370, H = 318, CX = 185, CY = 118, LX = 22, LY = 268, E = 50;
    var COL = { axis: '#1f2530', bage: '#2563c9', bage2: '#c8324a', track: 'rgba(15,22,32,0.22)' };
    var NS = 'http://www.w3.org/2000/svg', TAU = 2 * Math.PI;

    function clamp(v, a, b) { return Math.max(a, Math.min(b, v)); }
    function fmt(v, d) {
        var s = v.toFixed(d);
        return parseFloat(s) === 0 ? '0' : s.replace('.', ',');
    }
    function tex(v, d) { return fmt(v, d).replace(',', '{,}'); }

    var KNAPPAR = [
        { t: '1 rad', v: 1, x: '1' },
        { t: '<em>π</em>/2 rad', v: Math.PI / 2, x: '\\dfrac{\\pi}{2}' },
        { t: '<em>π</em> rad', v: Math.PI, x: '\\pi' },
        { t: '2<em>π</em> rad', v: TAU, x: '2\\pi' }
    ];

    function mount(el) {
        var state = { v: 1, r: 4 };
        function div(cls, parent) {
            var d = document.createElement('div');
            d.className = cls;
            parent.appendChild(d);
            return d;
        }
        el.innerHTML = '';
        var card = div('lab-graf-card lab-vis vis-stortext', el);
        div('lab-graf-title', card).textContent = 'Bågen mätt i radier';
        var stegRad = div('lab-vis-steps', card), instr = div('lab-vis-instr', card);
        instr.innerHTML = 'Dra punkten runt cirkeln. Varje färgad bit av bågen är lika lång som radien. Ändra sedan <em>r</em>. Vad händer med vinkeln?';
        var scen = div('lab-graf-scene lab-vis-scene', card);
        function mk(namn, a, text) {
            var e = document.createElementNS(NS, namn);
            for (var k in a) e.setAttribute(k, a[k]);
            if (text != null) e.textContent = text;
            return e;
        }
        var svg = mk('svg', { viewBox: '0 0 ' + W + ' ' + H, width: 480, height: Math.round(480 * H / W),
            'font-family': 'DM Sans, system-ui, sans-serif', role: 'img',
            'aria-label': 'En cirkel där en punkt går att dra längs randen. Bågen är delad i bitar som är lika långa som radien. Under cirkeln ligger bågen uträtad på en skala i radier.' });
        svg.classList.add('lab-graf-svg');
        svg.style.cursor = 'default';
        svg.style.touchAction = 'none';
        scen.appendChild(svg);
        var fA = div('lab-vis-formel', card), fB = div('lab-vis-formel', card), note = div('lab-vis-note', card);
        var ctr = div('lab-graf-controls', card), foot = div('lab-graf-foot', card);

        var knappar = KNAPPAR.map(function (K) {
            var b = document.createElement('button');
            b.type = 'button'; b.className = 'lab-vis-step';
            b.innerHTML = K.t;
            b.addEventListener('click', function () { state.v = K.v; allt(); });
            stegRad.appendChild(b);
            return b;
        });

        var r1 = div('lab-graf-row', ctr), l = document.createElement('label');
        l.className = 'lab-graf-lbl';
        var em = document.createElement('em'); em.textContent = 'r'; l.appendChild(em);
        var sl = document.createElement('input'), f = document.createElement('input');
        sl.type = 'range'; sl.className = 'lab-graf-slider';
        f.type = 'number'; f.className = 'lab-graf-num';
        [sl, f].forEach(function (x) { x.min = 2; x.max = 5; x.step = 0.5; x.setAttribute('aria-label', 'Värdet r'); });
        l.appendChild(sl); r1.appendChild(l); r1.appendChild(f);
        sl.addEventListener('input', function () { state.r = parseFloat(sl.value); allt(); });
        f.addEventListener('input', function () { var v = parseFloat(f.value); if (isFinite(v)) { state.r = clamp(v, 2, 5); allt(f); } });
        f.addEventListener('blur', function () { allt(); });
        var om = document.createElement('button');
        om.type = 'button'; om.className = 'lab-graf-reset'; om.textContent = 'Börja om';
        om.addEventListener('click', function () { state.v = 1; state.r = 4; allt(); });
        foot.appendChild(om);

        /* ---- dra punkten: vinkeln följer med åt båda håll, 0 till ett varv ---- */
        var drar = false;
        svg.addEventListener('pointermove', function (e) {
            if (!drar) return;
            var b = svg.getBoundingClientRect();
            var w = Math.atan2(CY - (e.clientY - b.top) * H / b.height, (e.clientX - b.left) * W / b.width - CX);
            var d = (w - state.v) % TAU;
            if (d > Math.PI) d -= TAU;
            if (d < -Math.PI) d += TAU;
            state.v = clamp(Math.round((state.v + d) * 100) / 100, 0, TAU);
            allt();
        });
        function slapp() { drar = false; }
        svg.addEventListener('pointerup', slapp);
        svg.addEventListener('pointercancel', slapp);

        function linje(x1, y1, x2, y2, col, w) {
            svg.appendChild(mk('line', { x1: x1, y1: y1, x2: x2, y2: y2, stroke: col, 'stroke-width': w }));
        }
        function text(x, y, s, col, ank, kursiv) {
            var a = { x: x.toFixed(1), y: y.toFixed(1), 'font-size': 16, fill: col, 'text-anchor': ank || 'middle' };
            if (kursiv) a['font-style'] = 'italic';
            svg.appendChild(mk('text', a, s));
        }
        function pa(v, R) { return [CX + R * Math.cos(v), CY - R * Math.sin(v)]; }
        function bage(v0, v1, R, col, w) {
            var n = Math.max(2, Math.ceil((v1 - v0) / 0.05)), s = '', i, q;
            for (i = 0; i <= n; i++) { q = pa(v0 + (v1 - v0) * i / n, R); s += (i ? 'L' : 'M') + q[0].toFixed(1) + ' ' + q[1].toFixed(1); }
            svg.appendChild(mk('path', { d: s, fill: 'none', stroke: col, 'stroke-width': w }));
        }

        function rita() {
            while (svg.firstChild) svg.removeChild(svg.firstChild);
            var v = state.v, R = state.r * 20, i, q;
            svg.appendChild(mk('circle', { cx: CX, cy: CY, r: R, fill: 'none', stroke: COL.axis, 'stroke-width': 1.3 }));
            linje(CX, CY, CX + R, CY, COL.axis, 1.8);
            q = pa(v, R);
            linje(CX, CY, q[0], q[1], COL.axis, 1.8);
            if (v > 0.12) bage(0, v, 17, COL.axis, 1.6);
            text(CX + R * 0.62, CY + 18, 'r', COL.axis, 'middle', true);
            /* bågen i radielånga bitar, och samma bitar uträtade under */
            for (i = 0; i < v - 1e-9; i++) {
                var t = Math.min(i + 1, v), c = i % 2 ? COL.bage2 : COL.bage;
                bage(i, t, R, c, 4.5);
                linje(LX + i * E, LY, LX + t * E, LY, c, 5.5);
            }
            linje(LX, LY + 9, LX + TAU * E + 8, LY + 9, COL.axis, 1.3);
            for (i = 0; i <= 6; i++) {
                linje(LX + i * E, LY + 5, LX + i * E, LY + 14, COL.axis, 1.3);
                text(LX + i * E, LY + 31, String(i), COL.axis);
            }
            text(LX, LY - 14, 'Bågen uträtad, mätt i radier', COL.axis, 'start');
            var p = mk('circle', { cx: q[0], cy: q[1], r: 6.5, fill: COL.axis });
            svg.appendChild(p);
            var g = mk('circle', { cx: q[0], cy: q[1], r: 24, fill: 'rgba(0,0,0,0)' });
            g.style.cursor = 'grab';
            g.addEventListener('pointerdown', function (e) {
                drar = true;
                try { svg.setPointerCapture(e.pointerId); } catch (err) { /* äldre webbläsare */ }
                e.preventDefault();
            });
            svg.appendChild(g);
        }

        function kat(d, t) {
            if (window.katex) { try { window.katex.render(t, d, { throwOnError: false }); return; } catch (e) { /* som text */ } }
            d.textContent = t;
        }
        function formler() {
            var v = state.v, K = KNAPPAR.filter(function (k) { return Math.abs(k.v - v) < 1e-9; })[0];
            var g = v * 180 / Math.PI, b = v * state.r, hel = Math.abs(g - Math.round(g)) < 1e-9;
            kat(fA, 'v = \\dfrac{b}{r} = \\dfrac{' + tex(b, 2) + '\\ \\mathrm{cm}}{' + tex(state.r, 1) + '\\ \\mathrm{cm}} ' + (K && K.v === 1 ? '=' : '\\approx') + ' ' + tex(v, 2) + '\\ \\text{rad}');
            kat(fB, (K ? K.x : tex(v, 2)) + '\\ \\text{rad} ' + (hel ? '=' : '\\approx') + ' ' + tex(g, hel ? 0 : 1) + '^\\circ');
            note.innerHTML = K && K.v === 1 ? 'Bågen är precis lika lång som radien. Då är vinkeln 1 radian.' :
                K && K.v === TAU ? 'Ett helt varv är 2<em>π</em> radier, alltså drygt sex radier.' :
                K && K.v === Math.PI ? 'Ett halvt varv är <em>π</em> radier, alltså drygt tre radier.' :
                'Bågen är ' + fmt(v, 2) + ' radier lång.';
        }
        function allt(utom) {
            knappar.forEach(function (b, i) { b.classList.toggle('active', Math.abs(KNAPPAR[i].v - state.v) < 1e-9); });
            sl.value = state.r;
            if (utom !== f) f.value = String(state.r);
            var p = (state.r - 2) / 3 * 100;
            sl.style.background = 'linear-gradient(to right, ' + COL.axis + ' ' + p + '%, ' + COL.track + ' ' + p + '%)';
            rita(); formler();
        }
        allt();
        return { destroy: function () { el.innerHTML = ''; } };
    }

    window.VISUALISERINGAR = window.VISUALISERINGAR || {};
    window.VISUALISERINGAR['ma4-1.5'] = { mount: mount };
})();
