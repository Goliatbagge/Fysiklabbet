/* ma4-2.3.js: visualiseringen "Två förstoringar efter varandra".
 * Används i ma4-2.3 och ma4-2.4.
 *
 * Kärninsikt: derivatan säger hur många gånger större ändringen blir. När x
 * ändras med Δx ändras z med Δz, och då ändras y med Δy. Staplarna mäts i
 * antal Δx, så att längderna är kvoterna Δz/Δx och Δy/Δx. När Δx minskar går
 * de mot dz/dx och dy/dx = dy/dz · dz/dx.
 * Kortet har klassen vis-stortext (se vis-smal.js). */
(function () {
    'use strict';
    var W = 320, H = 232, X0 = 14, ENH = 20.5, RADER = [52, 128, 204], HOJD = 20;
    var COL = { axis: '#1f2530', inre: '#3f7d3a', yttre: '#2563c9', track: 'rgba(15,22,32,0.22)', nat: 'rgba(31,37,48,0.16)' };
    var NS = 'http://www.w3.org/2000/svg';
    var DX = [0.5, 0.1, 0.01, 0.001];
    /* z, y: funktionerna; zp, yp: deras derivator */
    var FUNK = [
        { html: '<em>y</em> = 3<em>z</em> och <em>z</em> = 2<em>x</em>', x: 0.5, z: function (x) { return 2 * x; }, y: function (z) { return 3 * z; },
          zp: function () { return 2; }, yp: function () { return 3; } },
        { html: '<em>y</em> = <em>z</em>² och <em>z</em> = <em>x</em>² + 1', x: 1, z: function (x) { return x * x + 1; }, y: function (z) { return z * z; },
          zp: function (x) { return 2 * x; }, yp: function (z) { return 2 * z; } },
        { html: '<em>y</em> = <em>e</em><sup><em>z</em></sup> och <em>z</em> = <em>x</em>²', x: 1, z: function (x) { return x * x; }, y: function (z) { return Math.exp(z); },
          zp: function (x) { return 2 * x; }, yp: function (z) { return Math.exp(z); } }
    ];

    function tal(v) {
        var s = v.toFixed(2);
        if (parseFloat(s) === 0) return '0';
        return s.replace(/\.?0+$/, '').replace('.', ',');
    }
    function lika(v) { return Math.abs(v * 100 - Math.round(v * 100)) < 1e-6 ? ' = ' : ' \\approx '; }
    function tex(v) { return tal(v).replace(',', '{,}'); }

    function mount(el) {
        var s = { f: 0, x: FUNK[0].x, dx: 0 };
        function ny(namn, cls, parent) {
            var d = document.createElement(namn);
            if (cls) d.className = cls;
            parent.appendChild(d);
            return d;
        }
        el.innerHTML = '';
        var card = ny('div', 'lab-graf-card lab-vis vis-stortext', el);
        ny('div', 'lab-graf-title', card).textContent = 'Två förstoringar efter varandra';
        ny('div', 'lab-vis-instr', card).innerHTML = 'När <em>x</em> ändras med Δ<em>x</em> ändras <em>z</em> med Δ<em>z</em>, och då ändras <em>y</em> med Δ<em>y</em>. Staplarna visar hur många gånger så stora ändringarna är som Δ<em>x</em>. Gör Δ<em>x</em> mindre och jämför med derivatorna.';
        var scen = ny('div', 'lab-graf-scene lab-vis-scene', card);
        function mk(namn, a, text) {
            var e = document.createElementNS(NS, namn);
            for (var k in a) e.setAttribute(k, a[k]);
            if (text != null) e.textContent = text;
            return e;
        }
        var svg = mk('svg', { viewBox: '0 0 ' + W + ' ' + H, width: 480, height: Math.round(480 * H / W),
            'font-family': 'DM Sans, system-ui, sans-serif', role: 'img',
            'aria-label': 'Tre staplar under varandra: ändringen i x, ändringen i z och ändringen i y, mätta i antal delta x.' });
        svg.classList.add('lab-graf-svg');
        svg.style.cursor = 'default';
        scen.appendChild(svg);
        var fA = ny('div', 'lab-vis-formel', card), fB = ny('div', 'lab-vis-formel', card), fC = ny('div', 'lab-vis-formel', card);
        var note = ny('div', 'lab-vis-note', card);
        var ctr = ny('div', 'lab-graf-controls', card), foot = ny('div', 'lab-graf-foot', card);

        var namn = 'kedja-' + Math.random().toString(36).slice(2);
        var val = ny('div', 'lab-graf-row', ctr);
        val.style.flexWrap = 'wrap';
        var radio = FUNK.map(function (f, i) {
            var l = ny('label', 'lab-graf-check', val), r = ny('input', '', l);
            r.type = 'radio'; r.name = namn;
            ny('span', '', l).innerHTML = f.html;
            r.addEventListener('change', function () { s.f = i; s.x = f.x; allt(); });
            return r;
        });
        var rad = ny('div', 'lab-graf-row', ctr), l = ny('label', 'lab-graf-lbl', rad);
        ny('em', '', l).textContent = 'x';
        var sl = ny('input', 'lab-graf-slider', l), fa = ny('input', 'lab-graf-num', rad);
        sl.type = 'range'; fa.type = 'number';
        [sl, fa].forEach(function (q) { q.min = 0.1; q.max = 1; q.step = 0.1; q.setAttribute('aria-label', 'Värdet på x'); });
        sl.addEventListener('input', function () { s.x = parseFloat(sl.value); allt(); });
        fa.addEventListener('input', function () {
            var v = parseFloat(fa.value);
            if (isFinite(v)) { s.x = Math.max(0.1, Math.min(1, v)); allt(true); }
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
        om.addEventListener('click', function () { s = { f: 0, x: FUNK[0].x, dx: 0 }; allt(); });

        function text(x, y, delar, col) {
            var t = mk('text', { x: x, y: y, 'font-size': 16, fill: col });
            delar.forEach(function (d) { t.appendChild(mk('tspan', d[1] ? { 'font-style': 'italic' } : {}, d[0])); });
            svg.appendChild(t);
        }
        function rita(kz, ky, gz, gy) {
            while (svg.firstChild) svg.removeChild(svg.firstChild);
            [['x', 1, COL.axis, 1], ['z', kz, COL.inre, gz], ['y', ky, COL.yttre, gy]].forEach(function (r, i) {
                var y = RADER[i];
                for (var n = 0; n * ENH + X0 <= W - 10; n++) svg.appendChild(mk('line', { x1: X0 + n * ENH, y1: y - HOJD - 4, x2: X0 + n * ENH, y2: y + 4, stroke: COL.nat, 'stroke-width': 1 }));
                svg.appendChild(mk('rect', { x: X0, y: y - HOJD, width: (r[1] * ENH).toFixed(1), height: HOJD, fill: r[2], 'fill-opacity': 0.75 }));
                /* derivatans värde som ett streck genom stapeln */
                if (i) svg.appendChild(mk('line', { x1: X0 + r[3] * ENH, y1: y - HOJD - 7, x2: X0 + r[3] * ENH, y2: y + 7, stroke: '#c0392b', 'stroke-width': 2.5 }));
                text(X0, y - HOJD - 11, i ? [['Δ'], [r[0], 1], [' är ' + tal(r[1]) + ' gånger Δ'], ['x', 1]] : [['Δ'], ['x', 1]], r[2]);
            });
        }
        function kat(d, t) {
            if (window.katex) { try { window.katex.render(t, d, { throwOnError: false }); return; } catch (e) { /* som text */ } }
            d.textContent = t;
        }
        function allt(skriver) {
            var f = FUNK[s.f], dx = DX[s.dx], z = f.z(s.x), dz = f.z(s.x + dx) - z, dy = f.y(z + dz) - f.y(z);
            var a = dz / dx, b = dy / dz, c = dy / dx, gz = f.zp(s.x), gy = f.yp(z);
            radio.forEach(function (r, i) { r.checked = i === s.f; });
            knapp.forEach(function (k, i) { k.classList.toggle('active', i === s.dx); });
            sl.value = s.x;
            if (!skriver) fa.value = String(Math.round(s.x * 100) / 100);
            var p = (s.x - 0.1) / 0.9 * 100;
            sl.style.background = 'linear-gradient(to right, ' + COL.axis + ' ' + p + '%, ' + COL.track + ' ' + p + '%)';
            rita(a, c, gz, gz * gy);
            fA.style.color = COL.inre; fB.style.color = COL.yttre; fC.style.color = COL.axis;
            kat(fA, '\\dfrac{\\Delta z}{\\Delta x}' + lika(a) + tex(a) + '\\qquad \\dfrac{dz}{dx}' + lika(gz) + tex(gz));
            kat(fB, '\\dfrac{\\Delta y}{\\Delta z}' + lika(b) + tex(b) + '\\qquad \\dfrac{dy}{dz}' + lika(gy) + tex(gy));
            kat(fC, '\\dfrac{\\Delta y}{\\Delta x}' + lika(c) + tex(c) + '\\qquad \\dfrac{dy}{dx}' + lika(gz * gy) + tex(gz * gy));
            note.innerHTML = 'De röda strecken i staplarna visar derivatorna <em>dz</em>/<em>dx</em> och <em>dy</em>/<em>dx</em>. I den nedersta raden är derivatan produkten av de två ovanför. ' +
                (s.f ? 'Ju mindre Δ<em>x</em> är, desto närmare strecken slutar staplarna.' : 'Båda funktionerna är räta linjer, så här spelar det ingen roll hur stort Δ<em>x</em> är.');
        }
        allt();
        return { destroy: function () { el.innerHTML = ''; } };
    }

    window.VISUALISERINGAR = window.VISUALISERINGAR || {};
    window.VISUALISERINGAR['ma4-2.3'] = window.VISUALISERINGAR['ma4-2.4'] = { mount: mount };
})();
