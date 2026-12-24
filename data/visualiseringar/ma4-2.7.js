/* ma4-2.7.js: visualiseringen "Produktregeln som växande rektangel".
 *
 * Kärninsikt: f(x)·g(x) är arean av en rektangel. När x ökar med Δx växer
 * arean med två remsor (Δf·g och f·Δg) och ett hörn (Δf·Δg). Delar vi med Δx
 * går remsorna mot f'·g och f·g', och hörnet går mot 0.
 * Funktionerna är växande i hela intervallet, så sidorna blir alltid längre.
 * Skalan är fast (ENH och ENY px per enhet), så att man ser remsorna krympa.
 * Kortet har klassen vis-stortext (se vis-smal.js). */
(function () {
    'use strict';
    var W = 320, H = 218, X0 = 46, Y0 = 190, ENH = 64, ENY = 90;
    var COL = { axis: '#1f2530', f: '#3f7d3a', g: '#2563c9', horn: '#c0392b', track: 'rgba(15,22,32,0.22)' };
    var FYLL = { bas: 'rgba(31,37,48,0.07)', f: 'rgba(63,125,58,0.26)', g: 'rgba(37,99,201,0.24)', horn: 'rgba(192,57,43,0.30)' };
    var NS = 'http://www.w3.org/2000/svg';
    var DX = [0.5, 0.2, 0.05, 0.01];
    var XMIN = 1, XMAX = 1.5, XSTART = 1.2;
    var FUNK = [
        { html: '<em>f</em>(<em>x</em>) = <em>x</em>² och <em>g</em>(<em>x</em>) = <em>x</em>', f: function (x) { return x * x; }, g: function (x) { return x; },
          fp: function (x) { return 2 * x; }, gp: function () { return 1; } },
        { html: '<em>f</em>(<em>x</em>) = <em>x</em>² och <em>g</em>(<em>x</em>) = 1 + ln <em>x</em>', f: function (x) { return x * x; }, g: function (x) { return 1 + Math.log(x); },
          fp: function (x) { return 2 * x; }, gp: function (x) { return 1 / x; } }
    ];

    function tal(v) {
        var s = v.toFixed(2);
        if (parseFloat(s) === 0) return '0';
        return s.replace(/\.?0+$/, '').replace('.', ',');
    }
    function lika(v) { return Math.abs(v * 100 - Math.round(v * 100)) < 1e-6 ? ' = ' : ' \\approx '; }
    function tex(v) { return lika(v) + tal(v).replace(',', '{,}'); }

    function mount(el) {
        var s = { f: 0, x: XSTART, dx: 0 };
        function ny(namn, cls, parent) {
            var d = document.createElement(namn);
            if (cls) d.className = cls;
            parent.appendChild(d);
            return d;
        }
        el.innerHTML = '';
        var card = ny('div', 'lab-graf-card lab-vis vis-stortext', el);
        ny('div', 'lab-graf-title', card).textContent = 'Produktregeln som växande rektangel';
        ny('div', 'lab-vis-instr', card).innerHTML = 'Rektangeln har sidorna <em>f</em> och <em>g</em>, så arean är <em>f</em>\u00a0·\u00a0<em>g</em>. När <em>x</em> ökar med Δ<em>x</em> växer arean med två remsor och ett hörn. Gör Δ<em>x</em> mindre och se vad som händer med hörnet.';
        var scen = ny('div', 'lab-graf-scene lab-vis-scene', card);
        function mk(namn, a, text) {
            var e = document.createElementNS(NS, namn);
            for (var k in a) e.setAttribute(k, a[k]);
            if (text != null) e.textContent = text;
            return e;
        }
        var svg = mk('svg', { viewBox: '0 0 ' + W + ' ' + H, width: 480, height: Math.round(480 * H / W),
            'font-family': 'DM Sans, system-ui, sans-serif', role: 'img',
            'aria-label': 'En rektangel med sidorna f och g. När x ökar tillkommer en grön remsa till höger, en blå remsa upptill och ett rött hörn.' });
        svg.classList.add('lab-graf-svg');
        svg.style.cursor = 'default';
        scen.appendChild(svg);
        var fA = ny('div', 'lab-vis-formel', card), fB = ny('div', 'lab-vis-formel', card), fC = ny('div', 'lab-vis-formel', card), fD = ny('div', 'lab-vis-formel', card);
        var note = ny('div', 'lab-vis-note', card);
        var ctr = ny('div', 'lab-graf-controls', card), foot = ny('div', 'lab-graf-foot', card);

        var namn = 'rektangel-' + Math.random().toString(36).slice(2);
        var val = ny('div', 'lab-graf-row', ctr);
        val.style.flexWrap = 'wrap';
        var radio = FUNK.map(function (f, i) {
            var l = ny('label', 'lab-graf-check', val), r = ny('input', '', l);
            r.type = 'radio'; r.name = namn;
            ny('span', '', l).innerHTML = f.html;
            r.addEventListener('change', function () { s.f = i; allt(); });
            return r;
        });
        var rad = ny('div', 'lab-graf-row', ctr), l = ny('label', 'lab-graf-lbl', rad);
        ny('em', '', l).textContent = 'x';
        var sl = ny('input', 'lab-graf-slider', l), fa = ny('input', 'lab-graf-num', rad);
        sl.type = 'range'; fa.type = 'number';
        [sl, fa].forEach(function (q) { q.min = XMIN; q.max = XMAX; q.step = 0.05; q.setAttribute('aria-label', 'Värdet på x'); });
        sl.addEventListener('input', function () { s.x = parseFloat(sl.value); allt(); });
        fa.addEventListener('input', function () {
            var v = parseFloat(fa.value);
            if (isFinite(v)) { s.x = Math.max(XMIN, Math.min(XMAX, v)); allt(true); }
        });
        fa.addEventListener('blur', function () { allt(); });
        var steg = ny('div', 'lab-vis-steps', ctr);
        var knapp = DX.map(function (d, i) {
            var b = ny('button', 'lab-vis-step', steg);
            b.type = 'button';
            b.innerHTML = 'Δ<em>x</em> = ' + String(d).replace('.', ',');
            b.addEventListener('click', function () { s.dx = i; allt(); });
            return b;
        });
        var om = ny('button', 'lab-graf-reset', foot);
        om.type = 'button'; om.textContent = 'Börja om';
        om.addEventListener('click', function () { s = { f: 0, x: XSTART, dx: 0 }; allt(); });

        /* delar: [text, kursiv]; etiketten skrivs bara när den ryms i sitt fält */
        function text(x, y, delar, col, ankare) {
            var t = mk('text', { x: x, y: y, 'font-size': 16, fill: col, 'text-anchor': ankare || 'middle' });
            delar.forEach(function (d) { t.appendChild(mk('tspan', d[1] ? { 'font-style': 'italic' } : {}, d[0])); });
            svg.appendChild(t);
        }
        function falt(x, y, w, h, fyll, delar, col, bredd) {
            svg.appendChild(mk('rect', { x: x, y: y, width: w, height: h, fill: fyll }));
            if (w > bredd + 6 && h > 21) text(x + w / 2, y + h / 2 + 6, delar, col);
        }
        function rita(f, g, df, dg) {
            while (svg.firstChild) svg.removeChild(svg.firstChild);
            var a = f * ENH, b = g * ENY, da = df * ENH, db = dg * ENY, ym = Y0 - b, yt = ym - db;
            falt(X0, ym, a, b, FYLL.bas, [['f', 1], [' · '], ['g', 1]], COL.axis, 30);
            falt(X0 + a, ym, da, b, FYLL.f, [['Δ'], ['f', 1], [' · '], ['g', 1]], COL.f, 42);
            falt(X0, yt, a, db, FYLL.g, [['f', 1], [' · Δ'], ['g', 1]], COL.g, 42);
            falt(X0 + a, yt, da, db, FYLL.horn, [['Δ'], ['f', 1], [' · Δ'], ['g', 1]], COL.horn, 54);
            svg.appendChild(mk('rect', { x: X0, y: yt, width: a + da, height: b + db, fill: 'none', stroke: COL.axis, 'stroke-width': 1 }));
            svg.appendChild(mk('rect', { x: X0, y: ym, width: a, height: b, fill: 'none', stroke: COL.axis, 'stroke-width': 1.8 }));
            text(X0 + a / 2, Y0 + 21, [['f', 1]], COL.axis);
            text(X0 - 12, ym + b / 2 + 6, [['g', 1]], COL.axis, 'end');
            if (da > 24) text(X0 + a + da / 2, Y0 + 21, [['Δ'], ['f', 1]], COL.axis);
            if (db > 14) text(X0 - 12, yt + db / 2 + 6, [['Δ'], ['g', 1]], COL.axis, 'end');
        }
        function kat(d, t) {
            if (window.katex) { try { window.katex.render(t, d, { throwOnError: false }); return; } catch (e) { /* som text */ } }
            d.textContent = t;
        }
        function allt(skriver) {
            var q = FUNK[s.f], dx = DX[s.dx], f = q.f(s.x), g = q.g(s.x), df = q.f(s.x + dx) - f, dg = q.g(s.x + dx) - g;
            var a = df * g / dx, b = f * dg / dx, c = df * dg / dx, A = q.fp(s.x) * g, B = f * q.gp(s.x);
            radio.forEach(function (r, i) { r.checked = i === s.f; });
            knapp.forEach(function (k, i) { k.classList.toggle('active', i === s.dx); });
            sl.value = s.x;
            if (!skriver) fa.value = String(Math.round(s.x * 100) / 100);
            var p = (s.x - XMIN) / (XMAX - XMIN) * 100;
            sl.style.background = 'linear-gradient(to right, ' + COL.axis + ' ' + p + '%, ' + COL.track + ' ' + p + '%)';
            rita(f, g, df, dg);
            fA.style.color = COL.f; fB.style.color = COL.g; fC.style.color = COL.horn; fD.style.color = COL.axis;
            kat(fA, '\\dfrac{\\Delta f\\cdot g}{\\Delta x}' + tex(a) + "\\qquad f'\\cdot g" + tex(A));
            kat(fB, '\\dfrac{f\\cdot \\Delta g}{\\Delta x}' + tex(b) + "\\qquad f\\cdot g'" + tex(B));
            kat(fC, '\\dfrac{\\Delta f\\cdot \\Delta g}{\\Delta x}' + tex(c) + '\\qquad \\text{går mot } 0');
            kat(fD, '\\dfrac{\\Delta y}{\\Delta x}' + tex(a + b + c) + "\\qquad y'" + tex(A + B));
            note.innerHTML = s.dx < 2
                ? 'Varje rad visar hur mycket arean växer, delat med Δ<em>x</em>. Till höger står det värde som raden går mot när Δ<em>x</em> går mot 0.'
                : 'Remsorna är nu smala, men delat med Δ<em>x</em> går de mot <em>f</em>\u00a0′·<em>g</em> och <em>f</em>·<em>g</em>\u00a0′. Hörnet går mot 0. Därför har produktregeln bara två termer.';
        }
        allt();
        return { destroy: function () { el.innerHTML = ''; } };
    }

    window.VISUALISERINGAR = window.VISUALISERINGAR || {};
    window.VISUALISERINGAR['ma4-2.7'] = { mount: mount };
})();
