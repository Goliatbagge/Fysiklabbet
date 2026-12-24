/* ma4-2.12.js: visualiseringen "Närmare och närmare".
 * Används i ma4-2.12 (vertikala och horisontella asymptoter).
 *
 * Eleven väljer en funktion och ett håll, och går sedan närmare ett steg i
 * taget. Tabellen visar x och f(x), och punkten följer grafen. Tre
 * funktioner: en med båda sorternas asymptot, en med ett hål där nämnaren är
 * 0, och en som skär sin horisontella asymptot.
 * Kortet har klassen vis-stortext (se vis-smal.js). */
(function () {
    'use strict';
    var NS = 'http://www.w3.org/2000/svg';
    var U = 21, X0 = -6, X1 = 8, Y0 = -5, Y1 = 7, L = 10, T = 18;
    var W = (X1 - X0) * U + 26, H = (Y1 - Y0) * U + 24;
    var COL = { axis: '#1f2530', kurva: '#2563c9', asym: '#c8324a', nat: 'rgba(31,37,48,0.10)' };
    var FUNK = [
        { tex: 'f(x) = \\dfrac{1}{x - 2} + 1', f: function (x) { return 1 / (x - 2) + 1; }, a: 2, lodr: 2, vagr: 1,
          slut: ['Funktionen går mot minus oändligheten. Linjen <em>x</em> = 2 är en vertikal asymptot.',
                 'Funktionen går mot oändligheten. Linjen <em>x</em> = 2 är en vertikal asymptot.',
                 'Funktionen går mot 1. Linjen <em>y</em> = 1 är en horisontell asymptot.',
                 'Funktionen går mot 1 även åt det här hållet. Linjen <em>y</em> = 1 är en horisontell asymptot.'] },
        { tex: 'f(x) = \\dfrac{x^2 - 4}{x - 2}', f: function (x) { return x + 2; }, a: 2, hal: [2, 4],
          slut: ['Funktionen går mot 4. Täljaren är också 0 när <em>x</em> = 2, så grafen har ett hål och ingen asymptot.',
                 'Funktionen går mot 4. Täljaren är också 0 när <em>x</em> = 2, så grafen har ett hål och ingen asymptot.',
                 'Funktionen växer utan gräns. Här finns ingen horisontell asymptot.',
                 'Funktionen går mot minus oändligheten. Här finns ingen horisontell asymptot.'] },
        { tex: 'f(x) = \\dfrac{x^2 + 4x + 1}{x^2 + 1}', f: function (x) { return (x * x + 4 * x + 1) / (x * x + 1); }, a: null, vagr: 1,
          slut: ['', '',
                 'Funktionen går mot 1. Linjen <em>y</em> = 1 är en horisontell asymptot, fast grafen skär den i punkten (0, 1).',
                 'Funktionen går mot 1. Linjen <em>y</em> = 1 är en horisontell asymptot, fast grafen skär den i punkten (0, 1).'] }
    ];
    var HALL = [
        { html: '<em>x</em> går mot 2 underifrån', v: [1, 1.9, 1.99, 1.999] },
        { html: '<em>x</em> går mot 2 ovanifrån', v: [3, 2.1, 2.01, 2.001] },
        { html: '<em>x</em> går mot ∞', v: [6, 10, 100, 1000] },
        { html: '<em>x</em> går mot −∞', v: [-4, -10, -100, -1000] }
    ];
    function mk(namn, a, text) {
        var e = document.createElementNS(NS, namn);
        for (var k in a) e.setAttribute(k, a[k]);
        if (text != null) e.textContent = text;
        return e;
    }
    function tal(v) {
        var s = v.toFixed(3);
        if (parseFloat(s) === 0) return '0';
        s = s.replace(/\.?0+$/, '').replace('.', ',').replace('-', '−');
        return s.replace(/(\d)(?=(\d{3})+(,|$))/g, function (m, d, r, c, i) { return s.indexOf(',') >= 0 && i > s.indexOf(',') ? m : d + '\u00a0'; });
    }
    function X(x) { return L + (x - X0) * U; }
    function Y(y) { return T + (Y1 - y) * U; }

    function mount(el) {
        var s = { f: 0, h: 0, n: 1 };
        function ny(namn, cls, parent) {
            var d = document.createElement(namn);
            if (cls) d.className = cls;
            parent.appendChild(d);
            return d;
        }
        el.innerHTML = '';
        var card = ny('div', 'lab-graf-card lab-vis vis-stortext', el);
        ny('div', 'lab-graf-title', card).textContent = 'Närmare och närmare';
        ny('div', 'lab-vis-instr', card).innerHTML = 'Välj en funktion och åt vilket håll <em>x</em> ska gå. Gissa vad som händer med <em>f</em>(<em>x</em>). Tryck sedan på Närmare och se om du hade rätt.';
        var namn = 'asym-' + Math.random().toString(36).slice(2);
        var val = ny('div', 'lab-graf-row', card);
        val.style.cssText = 'flex-wrap:wrap;justify-content:center;gap:10px 20px;margin-bottom:12px';
        var radio = FUNK.map(function (f, i) {
            var l = ny('label', 'lab-graf-check', val), r = ny('input', '', l), t = ny('span', '', l);
            r.type = 'radio'; r.name = namn;
            if (window.katex) { try { window.katex.render(f.tex, t, { throwOnError: false }); } catch (e) { t.textContent = f.tex; } }
            else t.textContent = f.tex;
            r.addEventListener('change', function () { s.f = i; if (f.a === null && s.h < 2) s.h = 2; s.n = 1; allt(); });
            return r;
        });
        var steg = ny('div', 'lab-vis-steps', card);
        var hall = HALL.map(function (h, i) {
            var b = ny('button', 'lab-vis-step', steg);
            b.type = 'button'; b.innerHTML = h.html;
            b.addEventListener('click', function () { s.h = i; s.n = 1; allt(); });
            return b;
        });
        var scen = ny('div', 'lab-graf-scene lab-vis-scene', card);
        var svg = mk('svg', { viewBox: '0 0 ' + W + ' ' + H, width: 420, height: Math.round(420 * H / W),
            'font-family': 'DM Sans, system-ui, sans-serif', role: 'img',
            'aria-label': 'Grafen till den valda funktionen med streckade asymptoter och en punkt som följer grafen.' });
        svg.classList.add('lab-graf-svg');
        svg.style.cursor = 'default';
        scen.appendChild(svg);
        var tab = ny('table', '', card);
        tab.style.cssText = 'margin:12px auto;border-collapse:collapse;font-size:16px';
        var note = ny('div', 'lab-vis-note', card);
        note.setAttribute('aria-live', 'polite');
        var akt = ny('div', 'lab-vis-actions', card), knapp = ny('button', 'lab-btn', akt);
        knapp.type = 'button';
        knapp.addEventListener('click', function () { s.n = s.n < 4 ? s.n + 1 : 1; allt(); });

        function text(x, y, del, col, a) {
            var t = mk('text', { x: x, y: y, 'font-size': 16, fill: col, 'text-anchor': a || 'start' });
            t.appendChild(mk('tspan', { 'font-style': 'italic' }, del[0]));
            if (del[1]) t.appendChild(mk('tspan', {}, del[1]));
            svg.appendChild(t);
        }
        function gren(f, a, b) {
            var d = '', nere = false, n = 3000;
            for (var i = 0; i <= n; i++) {
                var x = a + (b - a) * i / n, y = f(x);
                if (y > Y1 || y < Y0 || !isFinite(y)) { nere = false; continue; }
                d += (nere ? 'L' : 'M') + X(x).toFixed(1) + ' ' + Y(y).toFixed(1);
                nere = true;
            }
            svg.appendChild(mk('path', { d: d, fill: 'none', stroke: COL.kurva, 'stroke-width': 2.4, 'stroke-linejoin': 'round' }));
        }
        function linje(x1, y1, x2, y2, col, w, streck) {
            var a = { x1: x1, y1: y1, x2: x2, y2: y2, stroke: col, 'stroke-width': w };
            if (streck) a['stroke-dasharray'] = '6 5';
            svg.appendChild(mk('line', a));
        }
        function rita(f, x) {
            var i;
            while (svg.firstChild) svg.removeChild(svg.firstChild);
            for (i = X0; i <= X1; i++) linje(X(i), Y(Y0), X(i), Y(Y1), COL.nat, 1);
            for (i = Y0; i <= Y1; i++) linje(X(X0), Y(i), X(X1), Y(i), COL.nat, 1);
            linje(X(X0), Y(0), X(X1) + 4, Y(0), COL.axis, 1.5);
            svg.appendChild(mk('polygon', { points: (X(X1) + 12) + ',' + Y(0) + ' ' + (X(X1) + 4) + ',' + (Y(0) - 4) + ' ' + (X(X1) + 4) + ',' + (Y(0) + 4), fill: COL.axis }));
            linje(X(0), Y(Y0), X(0), Y(Y1) - 4, COL.axis, 1.5);
            svg.appendChild(mk('polygon', { points: X(0) + ',' + (Y(Y1) - 12) + ' ' + (X(0) - 4) + ',' + (Y(Y1) - 4) + ' ' + (X(0) + 4) + ',' + (Y(Y1) - 4), fill: COL.axis }));
            text(X(X1) + 2, Y(0) + 19, ['x'], COL.axis, 'middle');
            text(X(0) + 9, Y(Y1) - 2, ['y'], COL.axis);
            [-4, 5].forEach(function (v) {
                linje(X(v), Y(0) - 4, X(v), Y(0) + 4, COL.axis, 1.5);
                svg.appendChild(mk('text', { x: X(v) - (v < 0 ? 4 : 0), y: Y(0) + 19, 'font-size': 15, 'text-anchor': 'middle', fill: COL.axis }, String(v).replace('-', '−')));
            });
            linje(X(0) - 4, Y(5), X(0) + 4, Y(5), COL.axis, 1.5);
            svg.appendChild(mk('text', { x: X(0) - 8, y: Y(5) + 5, 'font-size': 15, 'text-anchor': 'end', fill: COL.axis }, '5'));
            if (f.lodr != null) { linje(X(f.lodr), Y(Y0), X(f.lodr), Y(Y1), COL.asym, 1.8, 1); text(X(f.lodr) + 7, Y(Y0 + 0.4), ['x', ' = ' + f.lodr], COL.asym); }
            if (f.vagr != null) { linje(X(X0), Y(f.vagr), X(X1), Y(f.vagr), COL.asym, 1.8, 1); text(X(X0) + 2, Y(f.vagr) - 7, ['y', ' = ' + f.vagr], COL.asym); }
            if (f.lodr != null) { gren(f.f, X0, f.lodr - 0.001); gren(f.f, f.lodr + 0.001, X1); } else gren(f.f, X0, X1);
            if (f.hal) svg.appendChild(mk('circle', { cx: X(f.hal[0]), cy: Y(f.hal[1]), r: 5, fill: '#ffffff', stroke: COL.kurva, 'stroke-width': 2 }));
            var y = f.f(x);
            if (x >= X0 && x <= X1 && y >= Y0 && y <= Y1) {
                svg.appendChild(mk('circle', { cx: X(x), cy: Y(y), r: 5, fill: COL.axis }));
                return true;
            }
            return false;
        }
        function allt() {
            var f = FUNK[s.f], h = HALL[s.h];
            radio.forEach(function (r, i) { r.checked = i === s.f; });
            hall.forEach(function (b, i) {
                b.classList.toggle('active', i === s.h);
                b.disabled = f.a === null && i < 2;
                b.style.opacity = b.disabled ? 0.35 : 1;
            });
            var syns = rita(f, h.v[s.n - 1]), r = '<tr><th><em>x</em></th><th><em>f</em>(<em>x</em>)</th></tr>';
            for (var i = 0; i < 4; i++) r += '<tr><td>' + (i < s.n ? tal(h.v[i]) : '&nbsp;') + '</td><td>' + (i < s.n ? rund(f.f(h.v[i])) : '&nbsp;') + '</td></tr>';
            tab.innerHTML = r;
            [].forEach.call(tab.querySelectorAll('th,td'), function (c) { c.style.cssText = 'border:1px solid rgba(31,37,48,0.25);padding:4px 16px;text-align:right;min-width:72px'; });
            knapp.textContent = s.n < 4 ? 'Närmare' : 'Börja om';
            note.innerHTML = s.n === 4 ? f.slut[s.h] : syns ? 'Punkten på grafen visar det senaste värdet.' : 'Punkten ligger nu utanför bilden.';
        }
        function rund(v) {
            var e = Math.abs(v * 1000 - Math.round(v * 1000)) < 1e-6;
            return (e ? '' : '≈ ') + tal(v);
        }
        allt();
        return { destroy: function () { el.innerHTML = ''; } };
    }

    window.VISUALISERINGAR = window.VISUALISERINGAR || {};
    window.VISUALISERINGAR['ma4-2.12'] = { mount: mount };
})();
