/* ma4-2.13.js: visualiseringen "Zooma ut".
 * Används i ma4-2.13 (sneda asymptoter) och ma4-2.14 (kurvritning).
 *
 * Zoomar man ut liknar grafen allt mer en rät linje: den sneda asymptoten.
 * Omskrivningen f(x) = kx + m + R(x) visar varför. Skillnaden mellan
 * f(x) och linjen är R(x), och den räknas ut för ett x vid bildens kant.
 * Kortet har klassen vis-stortext (se vis-smal.js). */
(function () {
    'use strict';
    var NS = 'http://www.w3.org/2000/svg', W = 320, H = 320, M = 14, R = (W - 2 * M) / 2;
    var COL = { axis: '#1f2530', kurva: '#2563c9', asym: '#c8324a', nat: 'rgba(31,37,48,0.10)' };
    var FUNK = [
        { tex: 'f(x) = \\dfrac{x^2 + 1}{x}', om: 'f(x) = x + \\dfrac{1}{x}', k: 1, m: 0, r: 1, linje: ['y', ' = ', 'x'] },
        { tex: 'f(x) = \\dfrac{2x^2 - 4x + 3}{x}', om: 'f(x) = 2x - 4 + \\dfrac{3}{x}', k: 2, m: -4, r: 3, linje: ['y', ' = 2', 'x', ' − 4'] }
    ];
    var ZOOM = [1, 2, 5, 10, 20, 50], X0 = 8;
    function mk(namn, a, text) {
        var e = document.createElementNS(NS, namn);
        for (var k in a) e.setAttribute(k, a[k]);
        if (text != null) e.textContent = text;
        return e;
    }
    function tal(v, d) {
        var s = v.toFixed(d);
        if (parseFloat(s) === 0) return '0';
        if (s.indexOf('.') >= 0) s = s.replace(/\.?0+$/, '');
        return s.replace('.', ',').replace('-', '−');
    }
    function mount(el) {
        var s = { f: 0, z: 0, visa: false };
        function ny(namn, cls, parent) {
            var d = document.createElement(namn);
            if (cls) d.className = cls;
            parent.appendChild(d);
            return d;
        }
        function kat(d, t) {
            if (window.katex) { try { window.katex.render(t, d, { throwOnError: false }); return; } catch (e) { /* som text */ } }
            d.textContent = t;
        }
        el.innerHTML = '';
        var card = ny('div', 'lab-graf-card lab-vis vis-stortext', el);
        ny('div', 'lab-graf-title', card).textContent = 'Zooma ut';
        ny('div', 'lab-vis-instr', card).innerHTML = 'Zooma ut med knapparna. Vilken linje liknar grafen allt mer? Tryck sedan på Visa linjen.';
        var namn = 'sned-' + Math.random().toString(36).slice(2);
        var val = ny('div', 'lab-graf-row', card);
        val.style.cssText = 'flex-wrap:wrap;justify-content:center;gap:10px 20px;margin-bottom:12px';
        var radio = FUNK.map(function (f, i) {
            var l = ny('label', 'lab-graf-check', val), r = ny('input', '', l);
            r.type = 'radio'; r.name = namn;
            kat(ny('span', '', l), f.tex);
            r.addEventListener('change', function () { s = { f: i, z: 0, visa: false }; allt(); });
            return r;
        });
        var steg = ny('div', 'lab-vis-steps', card);
        var knapp = ZOOM.map(function (z, i) {
            var b = ny('button', 'lab-vis-step', steg);
            b.type = 'button'; b.textContent = i ? z + ' gånger' : 'Från början';
            b.addEventListener('click', function () { s.z = i; allt(); });
            return b;
        });
        var scen = ny('div', 'lab-graf-scene lab-vis-scene', card);
        var svg = mk('svg', { viewBox: '0 0 ' + W + ' ' + H, width: 420, height: 420,
            'font-family': 'DM Sans, system-ui, sans-serif', role: 'img',
            'aria-label': 'Grafen till den valda funktionen. När bilden zoomas ut liknar grafen allt mer en rät linje.' });
        svg.classList.add('lab-graf-svg');
        svg.style.cursor = 'default';
        scen.appendChild(svg);
        var formel = ny('div', 'lab-vis-formel', card), note = ny('div', 'lab-vis-note', card);
        note.setAttribute('aria-live', 'polite');
        var akt = ny('div', 'lab-vis-actions', card), visa = ny('button', 'lab-btn', akt);
        visa.type = 'button';
        visa.addEventListener('click', function () { s.visa = !s.visa; allt(); });

        function rita(f) {
            /* samma bredd i x-led och y-led ger för brant bild; y-axeln är k + 1 gånger så lång */
            var xm = X0 * ZOOM[s.z], ym = xm * (f.k + 0.5), d, i, sida;
            function X(x) { return W / 2 + x / xm * R; }
            function Y(y) { return H / 2 - y / ym * R; }
            function linje(a, b, c, e, col, w, streck) {
                var q = { x1: a.toFixed(1), y1: b.toFixed(1), x2: c.toFixed(1), y2: e.toFixed(1), stroke: col, 'stroke-width': w };
                if (streck) q['stroke-dasharray'] = '6 5';
                svg.appendChild(mk('line', q));
            }
            function text(x, y, t, a, kurs, col) { svg.appendChild(mk('text', { x: x, y: y, 'font-size': 16, 'text-anchor': a, fill: col || COL.axis, 'font-style': kurs ? 'italic' : 'normal' }, t)); }
            while (svg.firstChild) svg.removeChild(svg.firstChild);
            for (i = -4; i <= 4; i++) {
                linje(X(i * xm / 4), M, X(i * xm / 4), H - M, COL.nat, 1);
                linje(M, Y(i * ym / 4), W - M, Y(i * ym / 4), COL.nat, 1);
            }
            linje(M, H / 2, W - 10, H / 2, COL.axis, 1.5);
            svg.appendChild(mk('polygon', { points: (W - 2) + ',' + H / 2 + ' ' + (W - 10) + ',' + (H / 2 - 4) + ' ' + (W - 10) + ',' + (H / 2 + 4), fill: COL.axis }));
            linje(W / 2, H - M, W / 2, 10, COL.axis, 1.5);
            svg.appendChild(mk('polygon', { points: W / 2 + ',2 ' + (W / 2 - 4) + ',10 ' + (W / 2 + 4) + ',10', fill: COL.axis }));
            text(W - 8, H / 2 + 19, 'x', 'middle', 1);
            text(W / 2 - 9, 15, 'y', 'end', 1);
            [-1, 1].forEach(function (v) {
                linje(X(v * xm / 2), H / 2 - 4, X(v * xm / 2), H / 2 + 4, COL.axis, 1.5);
                text(X(v * xm / 2), H / 2 + (v > 0 ? 20 : -10), tal(v * xm / 2, 0), 'middle');
                linje(W / 2 - 4, Y(v * ym / 2), W / 2 + 4, Y(v * ym / 2), COL.axis, 1.5);
                text(W / 2 + (v > 0 ? -9 : 9), Y(v * ym / 2) + 5, tal(v * ym / 2, 0), v > 0 ? 'end' : 'start');
            });
            for (sida = -1; sida <= 1; sida += 2) {
                d = '';
                for (i = 0; i <= 600; i++) {
                    var x = sida * xm * Math.pow(0.0005, 1 - i / 600), y = f.k * x + f.m + f.r / x;
                    if (Math.abs(y) > ym) { if (d && i > 300) break; continue; }
                    d += (d ? 'L' : 'M') + X(x).toFixed(1) + ' ' + Y(y).toFixed(1);
                }
                svg.appendChild(mk('path', { d: d, fill: 'none', stroke: COL.kurva, 'stroke-width': 2.4, 'stroke-linejoin': 'round' }));
            }
            if (s.visa) {
                var a = Math.max(-xm, (-ym - f.m) / f.k), b = Math.min(xm, (ym - f.m) / f.k);
                linje(X(a), Y(f.k * a + f.m), X(b), Y(f.k * b + f.m), COL.asym, 2, 1);
                var t = mk('text', { x: W - M, y: H - 40, 'font-size': 16, 'text-anchor': 'end', fill: COL.asym });
                f.linje.forEach(function (p) { t.appendChild(mk('tspan', /^[xy]$/.test(p) ? { 'font-style': 'italic' } : {}, p)); });
                svg.appendChild(t);
            }
        }
        function allt() {
            var f = FUNK[s.f], x = X0 * ZOOM[s.z], l = f.k * x + f.m, y = l + f.r / x;
            radio.forEach(function (r, i) { r.checked = i === s.f; });
            knapp.forEach(function (b, i) { b.classList.toggle('active', i === s.z); });
            rita(f);
            visa.textContent = s.visa ? 'Dölj linjen' : 'Visa linjen';
            formel.style.display = s.visa ? '' : 'none';
            kat(formel, f.om);
            var exakt = Math.abs(y * 1e4 - Math.round(y * 1e4)) < 1e-6;
            note.innerHTML = s.visa
                ? 'När <em>x</em> = ' + x + ' är <em>f</em>(<em>x</em>) ' + (exakt ? '=' : '≈') + ' ' + tal(y, 4) + '. På linjen är <em>y</em> = ' + tal(l, 0) + '. Skillnaden är ' + f.r + '/' + x + ' ' + (exakt ? '=' : '≈') + ' ' + tal(f.r / x, 4) + '. Den blir mindre ju längre ut du går.'
                : 'Nära <em>y</em>-axeln böjer grafen av. Den vertikala asymptoten är <em>x</em> = 0.';
        }
        allt();
        return { destroy: function () { el.innerHTML = ''; } };
    }

    window.VISUALISERINGAR = window.VISUALISERINGAR || {};
    window.VISUALISERINGAR['ma4-2.13'] = window.VISUALISERINGAR['ma4-2.14'] = { mount: mount };
})();
