/* ma4-1.8.js: visualiseringen "Höjden sin(u + v) i två delar".
 *
 * Kärninsikt: punkten P ligger på avståndet 1 från O i riktningen u + v, så
 * dess höjd är sin(u + v). Trianglarna i figuren delar höjden i två delar,
 * sin u cos v och cos u sin v. Figuren gäller spetsiga vinklar; beviset för
 * alla vinklar står i genomgången.
 * Kortet har klassen vis-stortext (se vis-smal.js). */
(function () {
    'use strict';
    var W = 370, H = 292, OX = 40, OY = 262, S = 230, MIN = 20, MAX = 45;
    var COL = { axis: '#1f2530', del1: '#2563c9', del2: '#c8324a', hjalp: '#8a8f98', track: 'rgba(15,22,32,0.22)' };
    var NS = 'http://www.w3.org/2000/svg';

    function rad(g) { return g * Math.PI / 180; }
    function tex(x) { return x.toFixed(2).replace('.', '{,}'); }
    function txt(x) { return x.toFixed(2).replace('.', ','); }

    function mount(el) {
        var state = { u: 35, v: 30 };
        function div(cls, parent) {
            var d = document.createElement('div');
            d.className = cls;
            parent.appendChild(d);
            return d;
        }
        el.innerHTML = '';
        var card = div('lab-graf-card lab-vis vis-stortext', el);
        div('lab-graf-title', card).innerHTML = 'Höjden sin(<em>u</em> + <em>v</em>) i två delar';
        var instr = div('lab-vis-instr', card);
        instr.innerHTML = 'Sträckan <em>OP</em> har längden 1 och vinkeln <em>u</em> + <em>v</em>. Punkten <em>P</em> ligger därför på höjden sin(<em>u</em> + <em>v</em>). Ändra vinklarna och se hur höjden byggs av två delar.';
        var scen = div('lab-graf-scene lab-vis-scene', card);
        function mk(namn, a, text) {
            var e = document.createElementNS(NS, namn);
            for (var k in a) e.setAttribute(k, a[k]);
            if (text != null) e.textContent = text;
            return e;
        }
        var svg = mk('svg', { viewBox: '0 0 ' + W + ' ' + H, width: 480, height: Math.round(480 * H / W),
            'font-family': 'DM Sans, system-ui, sans-serif', role: 'img',
            'aria-label': 'Två rätvinkliga trianglar på varandra. Den nedre har vinkeln u och hypotenusan cos v. Den övre har kateten sin v. Höjden till punkten P är summan av sin u cos v och cos u sin v.' });
        svg.classList.add('lab-graf-svg');
        svg.style.cursor = 'default';
        scen.appendChild(svg);
        var fA = div('lab-vis-formel', card), fB = div('lab-vis-formel', card), note = div('lab-vis-note', card);
        var ctr = div('lab-graf-controls', card), foot = div('lab-graf-foot', card);

        var reglage = ['u', 'v'].map(function (n) {
            var rad1 = div('lab-graf-row', ctr), l = document.createElement('label');
            l.className = 'lab-graf-lbl';
            var em = document.createElement('em'); em.textContent = n; l.appendChild(em);
            var sl = document.createElement('input'), f = document.createElement('input');
            sl.type = 'range'; sl.className = 'lab-graf-slider';
            f.type = 'number'; f.className = 'lab-graf-num';
            [sl, f].forEach(function (x) { x.min = MIN; x.max = MAX; x.step = 1; x.setAttribute('aria-label', 'Vinkeln ' + n + ' i grader'); });
            l.appendChild(sl); rad1.appendChild(l); rad1.appendChild(f);
            sl.addEventListener('input', function () { state[n] = parseFloat(sl.value); allt(); });
            f.addEventListener('input', function () {
                var x = parseFloat(f.value);
                if (isFinite(x)) { state[n] = Math.max(MIN, Math.min(MAX, Math.round(x))); allt(f); }
            });
            f.addEventListener('blur', function () { allt(); });
            return { n: n, sl: sl, f: f };
        });
        var om = document.createElement('button');
        om.type = 'button'; om.className = 'lab-graf-reset'; om.textContent = 'Börja om';
        om.addEventListener('click', function () { state.u = 35; state.v = 30; allt(); });
        foot.appendChild(om);

        function linje(a, b, col, w, streck) {
            var o = { x1: a[0].toFixed(1), y1: a[1].toFixed(1), x2: b[0].toFixed(1), y2: b[1].toFixed(1), stroke: col, 'stroke-width': w };
            if (streck) o['stroke-dasharray'] = '5 4';
            svg.appendChild(mk('line', o));
        }
        /* delar: [text, kursiv?] så att bara variablerna blir kursiva */
        function text(x, y, delar, col, ank) {
            var t = mk('text', { x: x.toFixed(1), y: y.toFixed(1), 'font-size': 16, fill: col, 'text-anchor': ank || 'middle' });
            delar.forEach(function (d) { t.appendChild(mk('tspan', d[1] ? { 'font-style': 'italic' } : {}, d[0])); });
            svg.appendChild(t);
        }
        /* båge kring c från riktningen a till b (grader, moturs) */
        function bage(c, a, b, r, col) {
            function q(g) { return (c[0] + r * Math.cos(rad(g))).toFixed(1) + ' ' + (c[1] - r * Math.sin(rad(g))).toFixed(1); }
            svg.appendChild(mk('path', { d: 'M' + q(a) + ' A' + r + ' ' + r + ' 0 0 0 ' + q(b), fill: 'none', stroke: col, 'stroke-width': 1.5 }));
        }
        /* rät vinkel i c mellan riktningarna a och a + 90 */
        function rat(c, a) {
            var s = 10, x = [Math.cos(rad(a)) * s, -Math.sin(rad(a)) * s], y = [x[1], -x[0]];
            svg.appendChild(mk('path', { d: 'M' + (c[0] + x[0]).toFixed(1) + ' ' + (c[1] + x[1]).toFixed(1) + ' l' + y[0].toFixed(1) + ' ' + y[1].toFixed(1) + ' l' + (-x[0]).toFixed(1) + ' ' + (-x[1]).toFixed(1), fill: 'none', stroke: COL.axis, 'stroke-width': 1.2 }));
        }

        function rita() {
            while (svg.firstChild) svg.removeChild(svg.firstChild);
            var u = state.u, v = state.v, su = Math.sin(rad(u)), cu = Math.cos(rad(u)), sv = Math.sin(rad(v)), cv = Math.cos(rad(v));
            var O = [OX, OY], A = [OX + S * cv * cu, OY - S * cv * su], F = [A[0], OY];
            var P = [A[0] - S * sv * su, A[1] - S * sv * cu], T = [A[0], P[1]];
            linje([OX - 14, OY], [A[0] + 24, OY], COL.axis, 1.3);
            linje(P, T, COL.hjalp, 1.5, true);
            rat(F, 90); rat(A, u + 90);
            bage(O, 0, u, 40, COL.axis); bage(O, u, u + v, 60, COL.axis); bage(A, 90, 90 + u, 28, COL.axis);
            linje(O, A, COL.axis, 1.8); linje(A, P, COL.axis, 1.8); linje(O, P, COL.axis, 1.8);
            linje(F, A, COL.del1, 5); linje(A, T, COL.del2, 5);
            function i(c, g, r) { return [c[0] + r * Math.cos(rad(g)), c[1] - r * Math.sin(rad(g)) + 5]; }
            var q = i(O, u / 2, 54); text(q[0], q[1], [['u', 1]], COL.axis);
            q = i(O, u + v / 2, 75); text(q[0], q[1], [['v', 1]], COL.axis);
            q = i(A, 90 + u / 2, Math.min(50, S * sv * cu - 14)); text(q[0], q[1], [['u', 1]], COL.axis);
            text((O[0] + P[0]) / 2 - 13 * Math.sin(rad(u + v)), (O[1] + P[1]) / 2 - 13 * Math.cos(rad(u + v)) + 5, [['1']], COL.axis);
            /* under sträckan OA, till vänster om den lodräta sidan */
            var dx = A[0] - O[0], lx = Math.min(0.72 * dx, dx - 32);
            text(O[0] + lx, O[1] - (lx - 22) * su / cu + 17, [['cos '], ['v', 1]], COL.axis);
            var d = 20 * cu + 8 * su + 6;
            text((A[0] + P[0]) / 2 - d * cu, (A[1] + P[1]) / 2 + d * su + 5, [['sin '], ['v', 1]], COL.axis);
            text(A[0] + 10, (A[1] + OY) / 2 + 5, [['sin '], ['u', 1], [' cos '], ['v', 1]], COL.del1, 'start');
            text(A[0] + 10, (A[1] + T[1]) / 2 + 5, [['cos '], ['u', 1], [' sin '], ['v', 1]], COL.del2, 'start');
            svg.appendChild(mk('circle', { cx: P[0], cy: P[1], r: 4.5, fill: COL.axis }));
            text(P[0], P[1] - 10, [['P', 1]], COL.axis);
            text(O[0] - 8, O[1] + 20, [['O', 1]], COL.axis);
        }
        function kat(d, t) {
            if (window.katex) { try { window.katex.render(t, d, { throwOnError: false }); return; } catch (e) { /* som text */ } }
            d.textContent = t;
        }
        function allt(utom) {
            var u = state.u, v = state.v, a = Math.sin(rad(u)) * Math.cos(rad(v)), b = Math.cos(rad(u)) * Math.sin(rad(v));
            reglage.forEach(function (r) {
                r.sl.value = state[r.n];
                if (utom !== r.f) r.f.value = String(state[r.n]);
                var p = (state[r.n] - MIN) / (MAX - MIN) * 100;
                r.sl.style.background = 'linear-gradient(to right, ' + COL.axis + ' ' + p + '%, ' + COL.track + ' ' + p + '%)';
            });
            rita();
            kat(fA, '\\sin(u + v) = \\textcolor{' + COL.del1 + '}{\\sin u\\cos v} + \\textcolor{' + COL.del2 + '}{\\cos u\\sin v}');
            kat(fB, '\\sin ' + (u + v) + '^\\circ ' + (u + v === 90 ? '=' : '\\approx') + ' \\textcolor{' + COL.del1 + '}{' + tex(a) + '} + \\textcolor{' + COL.del2 + '}{' + tex(b) + '}');
            note.innerHTML = 'Höjden är sin ' + (u + v) + '° ' + (u + v === 90 ? '= 1' : '≈ ' + txt(Math.sin(rad(u + v)))) + '. Summan sin ' + u + '° + sin ' + v + '° är något annat, ungefär ' + txt(Math.sin(rad(u)) + Math.sin(rad(v))) + '.';
        }
        allt();
        return { destroy: function () { el.innerHTML = ''; } };
    }

    window.VISUALISERINGAR = window.VISUALISERINGAR || {};
    window.VISUALISERINGAR['ma4-1.8'] = { mount: mount };
})();
