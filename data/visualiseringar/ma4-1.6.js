/* ma4-1.6.js: visualiseringen "Spegla och vrid i enhetscirkeln".
 *
 * Kärninsikt: när punkten för v speglas eller vrids är koordinaterna samma
 * två längder. De byter tecken, plats eller båda delarna. cos v är blå och
 * sin v är grön, och färgen följer med till den nya punkten.
 * Kortet har klassen vis-stortext (se vis-smal.js). */
(function () {
    'use strict';
    var W = 370, H = 300, CX = 185, CY = 150, R = 96;
    var COL = { axis: '#1f2530', cos: '#2563c9', sin: '#2f6b34', ny: '#c8324a', hjalp: '#8a8f98' };
    var NS = 'http://www.w3.org/2000/svg';
    function rad(d) { return d * Math.PI / 180; }
    function fmt(v) {
        var s = v.toFixed(2);
        return parseFloat(s) === 0 ? '0' : s.replace('.', ',').replace('-', '−');
    }
    /* w: nya vinkeln, byt: koordinaterna byter plats, axel: spegellinjens vinkel */
    var LAGEN = [
        { t: '−<em>v</em>', e: ['−', 'v', ''], x: '-v', w: function (v) { return -v; }, axel: 0,
          s: '-\\sin v', c: '\\cos v', n: 'Spegelbild i <em>x</em>-axeln. <em>y</em>-koordinaten byter tecken.' },
        { t: '180° − <em>v</em>', e: ['180° − ', 'v', ''], x: '180^\\circ - v', w: function (v) { return 180 - v; }, axel: 90,
          s: '\\sin v', c: '-\\cos v', n: 'Spegelbild i <em>y</em>-axeln. <em>x</em>-koordinaten byter tecken.' },
        { t: '<em>v</em> + 180°', e: ['', 'v', ' + 180°'], x: 'v + 180^\\circ', w: function (v) { return v + 180; }, vrid: 180,
          s: '-\\sin v', c: '-\\cos v', n: 'Ett halvt varv. Båda koordinaterna byter tecken.' },
        { t: '90° − <em>v</em>', e: ['90° − ', 'v', ''], x: '90^\\circ - v', w: function (v) { return 90 - v; }, axel: 45, byt: true,
          s: '\\cos v', c: '\\sin v', n: 'Spegelbild i linjen <em>y</em> = <em>x</em>. Koordinaterna byter plats.' },
        { t: '<em>v</em> + 90°', e: ['', 'v', ' + 90°'], x: 'v + 90^\\circ', w: function (v) { return v + 90; }, vrid: 90, byt: true,
          s: '\\cos v', c: '-\\sin v', n: 'Ett kvarts varv. Koordinaterna byter plats, och den nya <em>x</em>-koordinaten får ett minustecken.' }
    ];

    function mount(el) {
        var state = { v: 25, i: 1 };
        function div(cls, parent) {
            var d = document.createElement('div');
            d.className = cls;
            parent.appendChild(d);
            return d;
        }
        el.innerHTML = '';
        var card = div('lab-graf-card lab-vis vis-stortext', el);
        div('lab-graf-title', card).textContent = 'Spegla och vrid i enhetscirkeln';
        var stegRad = div('lab-vis-steps', card), instr = div('lab-vis-instr', card);
        instr.innerHTML = 'Välj ett samband och dra den svarta punkten. Den blå sträckan hör till cos&nbsp;<em>v</em> och den gröna till sin&nbsp;<em>v</em>. Var hamnar de hos den röda punkten?';
        var scen = div('lab-graf-scene lab-vis-scene', card);
        function mk(namn, a, text) {
            var e = document.createElementNS(NS, namn);
            for (var k in a) e.setAttribute(k, a[k]);
            if (text != null) e.textContent = text;
            return e;
        }
        var svg = mk('svg', { viewBox: '0 0 ' + W + ' ' + H, width: 480, height: Math.round(480 * H / W),
            'font-family': 'DM Sans, system-ui, sans-serif', role: 'img',
            'aria-label': 'Enhetscirkeln med en punkt som går att dra. En röd punkt visar var den valda vinkeln hamnar.' });
        svg.classList.add('lab-graf-svg');
        svg.style.cursor = 'default';
        svg.style.touchAction = 'none';
        scen.appendChild(svg);
        var fA = div('lab-vis-formel', card), fB = div('lab-vis-formel', card), note = div('lab-vis-note', card);
        var foot = div('lab-graf-foot', card);
        var knappar = LAGEN.map(function (K, i) {
            var b = document.createElement('button');
            b.type = 'button'; b.className = 'lab-vis-step';
            b.innerHTML = K.t;
            b.addEventListener('click', function () { state.i = i; allt(); });
            stegRad.appendChild(b);
            return b;
        });
        var om = document.createElement('button');
        om.type = 'button'; om.className = 'lab-graf-reset'; om.textContent = 'Börja om';
        om.addEventListener('click', function () { state.v = 25; state.i = 1; allt(); });
        foot.appendChild(om);

        var drar = false;
        svg.addEventListener('pointermove', function (e) {
            if (!drar) return;
            var b = svg.getBoundingClientRect();
            var w = Math.atan2(CY - (e.clientY - b.top) * H / b.height, (e.clientX - b.left) * W / b.width - CX) * 180 / Math.PI;
            state.v = (Math.round(w) + 360) % 360;
            allt();
        });
        function slapp() { drar = false; }
        svg.addEventListener('pointerup', slapp);
        svg.addEventListener('pointercancel', slapp);

        function linje(x1, y1, x2, y2, col, w, dash) {
            var a = { x1: x1, y1: y1, x2: x2, y2: y2, stroke: col, 'stroke-width': w };
            if (dash) a['stroke-dasharray'] = dash;
            svg.appendChild(mk('line', a));
        }
        function pil(x, y, dx, dy) {
            svg.appendChild(mk('polygon', { fill: COL.axis, points: (x + 9 * dx) + ',' + (y + 9 * dy) + ' ' +
                (x + 4.5 * dy) + ',' + (y + 4.5 * dx) + ' ' + (x - 4.5 * dy) + ',' + (y - 4.5 * dx) }));
        }
        function pa(d, r) { return [CX + r * Math.cos(rad(d)), CY - r * Math.sin(rad(d))]; }
        function bage(a, b, r, col) {
            var n = Math.max(2, Math.ceil(Math.abs(b - a) / 4)), s = '', j, q;
            for (j = 0; j <= n; j++) { q = pa(a + (b - a) * j / n, r); s += (j ? 'L' : 'M') + q[0].toFixed(1) + ' ' + q[1].toFixed(1); }
            svg.appendChild(mk('path', { d: s, fill: 'none', stroke: col, 'stroke-width': 1.6 }));
        }
        /* etikett utanför cirkeln vid vinkeln d */
        function etikett(d, delar, col) {
            var q = pa(d, R + 13), c = Math.cos(rad(d)), s = Math.sin(rad(d)), x = q[0], y = q[1] + 5 - 7 * s, ank = c < 0 ? 'end' : 'start';
            if (Math.abs(s) < 0.17) y = CY + (s >= 0 ? -13 : 24);
            if (Math.abs(c) < 0.17) { x = CX + (c < 0 ? -11 : 11); y = CY + (s > 0 ? -R - 7 : R + 19); }
            var e = mk('text', { x: x.toFixed(1), y: y.toFixed(1), 'font-size': 16, fill: col, 'text-anchor': ank });
            e.appendChild(document.createTextNode(delar[0]));
            e.appendChild(mk('tspan', { 'font-style': 'italic' }, delar[1]));
            e.appendChild(document.createTextNode(delar[2]));
            svg.appendChild(e);
        }

        function rita() {
            while (svg.firstChild) svg.removeChild(svg.firstChild);
            var K = LAGEN[state.i], v = state.v, w = K.w(v), p = pa(v, R), q = pa(w, R), z;
            linje(CX - R - 24, CY, CX + R + 32, CY, COL.axis, 1.3); pil(CX + R + 32, CY, 1, 0);
            linje(CX, CY + R + 24, CX, CY - R - 34, COL.axis, 1.3); pil(CX, CY - R - 34, 0, -1);
            [['x', CX + R + 46, CY + 6], ['y', CX - 13, CY - R - 32]].forEach(function (a) {
                svg.appendChild(mk('text', { x: a[1], y: a[2], 'font-size': 16, fill: COL.axis, 'text-anchor': 'middle', 'font-style': 'italic' }, a[0]));
            });
            svg.appendChild(mk('circle', { cx: CX, cy: CY, r: R, fill: 'none', stroke: COL.axis, 'stroke-width': 1.3 }));
            if (K.axel === 45) { z = pa(45, R + 14); linje(2 * CX - z[0], 2 * CY - z[1], z[0], z[1], COL.hjalp, 1.6, '6 4'); }
            if (K.axel !== undefined) linje(p[0], p[1], q[0], q[1], COL.hjalp, 1.4, '3 4');
            linje(CX, CY, p[0], p[1], COL.axis, 1.5);
            linje(CX, CY, q[0], q[1], COL.ny, 1.5);
            /* den nya punktens koordinater ritas först, så att v ligger överst */
            linje(CX, CY, q[0], CY, K.byt ? COL.sin : COL.cos, 4);
            linje(q[0], CY, q[0], q[1], K.byt ? COL.cos : COL.sin, 4);
            linje(CX, CY, p[0], CY, COL.cos, 4);
            linje(p[0], CY, p[0], p[1], COL.sin, 4);
            if (K.vrid) bage(v, w, 24, COL.ny);
            var d = ((w - v) % 360 + 540) % 360 - 180, a1 = v, a2 = w;
            if (Math.abs(d) < 26) { var m = v + d / 2, t = d < 0 ? -13 : 13; a1 = m - t; a2 = m + t; }
            etikett(a1, ['', 'v', ''], COL.axis);
            etikett(a2, K.e, COL.ny);
            svg.appendChild(mk('circle', { cx: q[0], cy: q[1], r: 6, fill: COL.ny }));
            svg.appendChild(mk('circle', { cx: p[0], cy: p[1], r: 6.5, fill: COL.axis }));
            var g = mk('circle', { cx: p[0], cy: p[1], r: 24, fill: 'rgba(0,0,0,0)' });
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
        function punkt(d) { return '(' + fmt(Math.cos(rad(d))) + '; ' + fmt(Math.sin(rad(d))) + ')'; }
        function allt() {
            var K = LAGEN[state.i], w = K.w(state.v);
            knappar.forEach(function (b, i) { b.classList.toggle('active', i === state.i); });
            kat(fA, '\\cos(' + K.x + ') = ' + K.c);
            kat(fB, '\\sin(' + K.x + ') = ' + K.s);
            note.innerHTML = K.n + '<br><span class="var-compound">' + state.v + '° ger ungefär ' + punkt(state.v) + '</span><br><span class="var-compound">' +
                String(w).replace('-', '−') + '° ger ungefär ' + punkt(w) + '</span>';
            rita();
        }
        allt();
        return { destroy: function () { el.innerHTML = ''; } };
    }

    window.VISUALISERINGAR = window.VISUALISERINGAR || {};
    window.VISUALISERINGAR['ma4-1.6'] = { mount: mount };
})();
