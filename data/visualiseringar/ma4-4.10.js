/* ma4-4.10.js: "Eulers formel i talplanet".
 *
 * Läge 1, e^(iv): dra punkten runt enhetscirkeln. Cosinus och sinus läses av
 *   på axlarna. Den röda pilen är derivatan i · e^(iv): lika lång som visaren
 *   och vriden 90°. Den går längs cirkeln och ändrar därför inte avståndet
 *   till origo.
 * Läge 2, e^(a+bi): glidare för a och b. Realdelen a bestämmer längden e^a
 *   och imaginärdelen b vinkeln.
 *
 * Vinklar i radianer, i steg om π/12. Exakta värden där de finns.
 * Samma utseende som ma4-4.7.js. Klassen vis-stortext: vis-smal.js. */
(function () {
    'use strict';
    var NS = 'http://www.w3.org/2000/svg', M = 136;
    var VB = [-M - 12, -M - 24, 2 * M + 34, 2 * M + 36];
    var COL = { ax: '#1f2530', nat: 'rgba(31,37,48,0.13)', z: '#2563c9', r: '#c0392b' };
    var EM = '<tspan font-style="italic">';
    function minus(v) { return String(v).replace('-', '−'); }
    function tal(v) {
        var t = v.toFixed(2);
        if (parseFloat(t) === 0) return '0';
        return t.replace(/\.?0+$/, '').replace('.', '{,}');
    }
    function rad(n) { return n * Math.PI / 12; }
    /* n · π/12 som förkortat bråk, i KaTeX eller i vanlig text */
    function pi(n, text) {
        if (!n) return '0';
        var a = Math.abs(n), d = 12, x = a, y = d, t;
        while (y) { t = x % y; x = y; y = t; }
        a /= x; d /= x;
        var tl = (a === 1 ? '' : a) + (text ? 'π' : '\\pi');
        return (n < 0 ? (text ? '−' : '-') : '') + (d === 1 ? tl : text ? tl + '/' + d : '\\dfrac{' + tl + '}{' + d + '}');
    }
    /* exakt värde för cosinus (sinus är cosinus för v − π/2), annars null */
    function exakt(n) {
        n = ((n % 24) + 24) % 24;
        if (n > 12) n = 24 - n;
        var h = { 0: '1', 2: '\\dfrac{\\sqrt{3}}{2}', 3: '\\dfrac{\\sqrt{2}}{2}', 4: '\\dfrac{1}{2}', 6: '0' };
        return n in h ? h[n] : (12 - n) in h ? '-' + h[12 - n] : null;
    }
    function plusI(b) {      /* "+ b i" med rätt tecken */
        var neg = b.charAt(0) === '-';
        b = neg ? b.slice(1) : b;
        return (neg ? ' - ' : ' + ') + (b === '1' ? '' : b + '\\,') + 'i';
    }
    function rekt(n) {
        var c = exakt(n), s = exakt(n - 6), t;
        t = c !== null ? '= ' : '\\approx ';
        if (c === null) { c = tal(Math.cos(rad(n))); s = tal(Math.sin(rad(n))); }
        if (s === '0') return t + c;
        if (c === '0') return t + plusI(s).replace(/^ \+ /, '').replace(/^ - /, '-');
        return t + c + plusI(s);
    }

    function mount(el) {
        var lage, v, a, b, drar = false;
        function borja() { lage = 1; v = 4; a = 1; b = 4; }
        borja();
        function ny(n, cls, parent) {
            var d = document.createElement(n);
            if (cls) d.className = cls;
            parent.appendChild(d);
            return d;
        }
        el.innerHTML = '';
        var card = ny('div', 'lab-graf-card lab-vis vis-stortext', el);
        ny('div', 'lab-graf-title', card).textContent = 'Eulers formel i talplanet';
        var steg = ny('div', 'lab-vis-steps', card);
        var knapp = [[1, 'iv'], [2, 'a+bi']].map(function (k) {
            var x = ny('button', 'lab-vis-step', steg);
            x.type = 'button';
            x.innerHTML = '<em>e</em><sup><em>' + k[1].replace('+', '</em> + <em>') + '</em></sup>';
            x.addEventListener('click', function () { lage = k[0]; allt(); });
            return x;
        });
        var instr = ny('div', 'lab-vis-instr', card);
        var scen = ny('div', 'lab-graf-scene lab-vis-scene', card);
        function mk(n, a, html) {
            var e = document.createElementNS(NS, n);
            for (var k in a) e.setAttribute(k, a[k]);
            if (html != null) e.innerHTML = html;
            return e;
        }
        var svg = mk('svg', { viewBox: VB.join(' '), width: 440, height: Math.round(440 * VB[3] / VB[2]),
            'font-family': 'DM Sans, system-ui, sans-serif', role: 'img',
            'aria-label': 'Det komplexa talplanet med visaren för e upphöjt till ett komplext tal.' });
        svg.classList.add('lab-graf-svg');
        svg.style.cursor = 'default';
        svg.style.touchAction = 'pan-y';
        scen.appendChild(svg);
        var f = [0, 1, 2].map(function () { return ny('div', 'lab-vis-formel', card); });
        var note = ny('div', 'lab-vis-note', card);
        var regl = ny('div', 'lab-graf-controls', card);
        function glid(namn, min, max, steg, satt) {
            var r = ny('label', 'lab-graf-row', regl), i;
            ny('span', 'lab-graf-param', r).innerHTML = '<em>' + namn + '</em>';
            i = ny('input', 'lab-graf-slider', r);
            i.type = 'range'; i.min = min; i.max = max; i.step = steg;
            i.addEventListener('input', function () { satt(parseFloat(i.value)); allt(); });
            var ut = ny('span', 'lab-graf-param', r);
            ut.style.minWidth = '4em';
            ut.style.fontStyle = 'normal';
            return function (x, t) { i.value = x; ut.textContent = t; i.setAttribute('aria-label', namn); i.setAttribute('aria-valuetext', t); r.style.display = lage === 2 ? '' : 'none'; };
        }
        var ga = glid('a', -1, 1.25, 0.25, function (x) { a = x; });
        var gb = glid('b', -24, 24, 1, function (x) { b = x; });
        var foot = ny('div', 'lab-graf-foot', card), om = ny('button', 'lab-graf-reset', foot);
        om.type = 'button';
        om.textContent = 'Börja om';
        om.addEventListener('click', function () { borja(); allt(); });

        function lin(a, b, c, d, col, w, dash) {
            var o = { x1: a, y1: b, x2: c, y2: d, stroke: col, 'stroke-width': w };
            if (dash) o['stroke-dasharray'] = dash;
            svg.appendChild(mk('line', o));
        }
        function pil(x0, y0, x1, y1, col, w) {
            var x = x1 - x0, y = y1 - y0, L = Math.hypot(x, y);
            if (L < 1) return;
            x /= L; y /= L;
            var h = Math.min(11, L), bx = x1 - x * h, by = y1 - y * h;
            lin(x0, y0, bx, by, col, w);
            svg.appendChild(mk('polygon', { fill: col, points: [x1, y1, bx - y * 5, by + x * 5, bx + y * 5, by - x * 5].join(' ') }));
        }
        function text(x, y, html, col, anchor) {
            svg.appendChild(mk('text', { x: x, y: y, fill: col, 'font-size': 15, 'text-anchor': anchor || 'middle' }, html));
        }
        function upp(s) { return '<tspan font-size="12.5" dy="-6">' + s + '</tspan>'; }
        function kat(i, t, col) {
            f[i].style.display = t ? '' : 'none';
            if (!t) return;
            f[i].style.color = col || COL.ax;
            if (window.katex) { try { window.katex.render(t, f[i], { throwOnError: false }); return; } catch (e) { /* som text */ } }
            f[i].textContent = t;
        }
        function plan(U, N) {
            var i, k = N * U;
            while (svg.firstChild) svg.removeChild(svg.firstChild);
            for (i = -Math.floor(N); i <= N; i++) { lin(i * U, -k, i * U, k, COL.nat, 1); lin(-k, i * U, k, i * U, COL.nat, 1); }
            pil(-k, 0, k + 16, 0, COL.ax, 1.4);
            pil(0, k, 0, -k - 16, COL.ax, 1.4);
            text(k + 18, -9, 'Re', COL.ax, 'end');
            text(9, -k - 7, 'Im', COL.ax, 'start');
        }
        function bage(R, n, col) {
            if (!n) return;
            var i, d = '', t, m = 60;
            for (i = 0; i <= m; i++) { t = rad(n) * i / m; d += (i ? 'L' : 'M') + (R * Math.cos(t)).toFixed(1) + ' ' + (-R * Math.sin(t)).toFixed(1); }
            svg.appendChild(mk('path', { d: d, fill: 'none', stroke: col, 'stroke-width': 1.6 }));
        }
        function cirkel(R) { svg.appendChild(mk('circle', { cx: 0, cy: 0, r: R, fill: 'none', stroke: COL.ax, 'stroke-width': 1.2, 'stroke-dasharray': '4 4' })); }

        function ritaCirkel() {
            var U = 85, c = Math.cos(rad(v)), s = Math.sin(rad(v)), x = c * U, y = -s * U;
            plan(U, 1.6);
            instr.innerHTML = 'Dra i den blå punkten. Den röda pilen är derivatan. Åt vilket håll pekar den jämfört med visaren?';
            cirkel(U);
            lin(x, 0, x, y, COL.z, 1.3, '4 4');
            lin(0, y, x, y, COL.z, 1.3, '4 4');
            bage(22, v, COL.ax);
            pil(0, 0, x, y, COL.z, 2.6);
            pil(x, y, x - s * U, y - c * U, COL.r, 2.6);
            if (v > 1 && v < 23) text(U + 5, 19, '1', COL.ax, 'start');
            if (v !== 12 && v !== 13) text(-U - 5, 19, '−1', COL.ax, 'end');
            /* etiketterna utanför cirkeln, på var sin sida om punkten */
            var ex = x + 15 * c + 9 * s, ey = y - 15 * s + 9 * c;
            if (Math.abs(ey) < 14) ey = 16;
            if (Math.abs(ex) < 14) ex = 16;
            text(ex, ey + 5, EM + 'e</tspan>' + upp(EM + 'iv</tspan>'), COL.z);
            svg.appendChild(mk('circle', { cx: x, cy: y, r: 5, fill: COL.z }));
            var h = mk('circle', { cx: x, cy: y, r: 20, fill: 'transparent', 'data-namn': 'v' });
            h.style.cursor = 'grab';
            h.style.touchAction = 'none';
            svg.appendChild(h);
            kat(0, 'v = ' + pi(v), COL.ax);
            kat(1, 'e^{iv} ' + rekt(v), COL.z);
            kat(2, 'i \\cdot e^{iv} ' + rekt(v + 6), COL.r);
            note.innerHTML = v === 12
                ? 'Ett halvt varv: visaren pekar mot −1. Det är Eulers identitet.'
                : 'Derivatan är <em>i</em> gånger talet självt. Den är vriden 90° och pekar längs cirkeln. Därför blir avståndet till origo alltid 1.';
        }
        function ritaTal() {
            var U = 34, r = Math.exp(a), x = r * U * Math.cos(rad(b)), y = -r * U * Math.sin(rad(b));
            plan(U, 4);
            instr.innerHTML = 'Ändra <em>a</em> och <em>b</em>. Vad gör <em>a</em> med visaren? Vad gör <em>b</em>?';
            cirkel(r * U);
            bage(Math.min(20, r * U * 0.7), b % 24 || b, COL.ax);
            pil(0, 0, x, y, COL.z, 2.8);
            [-2, 2].forEach(function (k) {
                lin(k * U, -4, k * U, 4, COL.ax, 1.2);
                lin(-4, k * U, 4, k * U, COL.ax, 1.2);
                if (Math.abs(r - 2) < 0.4) return;
                if (!(Math.abs(y - 13) < 14 && Math.abs(x - k * U) < 26) && !(b % 24 === 0 || b % 12 === 0)) text(k * U, 20, minus(k), COL.ax);
                if (b % 12 !== 6 && b % 12 !== -6) text(-8, -k * U + 5, minus(k), COL.ax, 'end');
            });
            kat(0, 'z = ' + tal(a) + (b === 0 ? '' : (b < 0 ? ' - ' : ' + ') + (Math.abs(b) === 12 ? '\\pi i' : pi(Math.abs(b)) + '\\,i')), COL.ax);
            kat(1, '|e^z| = e^{' + tal(a) + '} ' + (a === 0 ? '= 1' : '\\approx ' + tal(r)), COL.z);
            kat(2, '\\arg(e^z) = ' + pi(b), COL.z);
            ga(a, minus(a).replace('.', ','));
            gb(b, pi(b, 1));
            note.innerHTML = Math.abs(b) > 12
                ? 'Lägg till eller dra ifrån 2π. Visaren hamnar på samma ställe, så olika <em>z</em> kan ge samma tal.'
                : a === 0 ? 'När <em>a</em> = 0 är längden <em>e</em><sup>0</sup> = 1. Talet ligger på enhetscirkeln.'
                    : 'Realdelen <em>a</em> bestämmer längden. Imaginärdelen <em>b</em> bestämmer riktningen.';
        }
        svg.addEventListener('pointerdown', function (e) {
            if (!(e.target.getAttribute && e.target.getAttribute('data-namn'))) return;
            drar = true;
            try { svg.setPointerCapture(e.pointerId); } catch (x) { /* går bra utan */ }
            e.preventDefault();
        });
        svg.addEventListener('pointermove', function (e) {
            if (!drar) return;
            var q = svg.getBoundingClientRect();
            var x = VB[0] + (e.clientX - q.left) / q.width * VB[2], y = -(VB[1] + (e.clientY - q.top) / q.height * VB[3]);
            var n = (Math.round(Math.atan2(y, x) * 12 / Math.PI) + 24) % 24;
            if (n !== v) { v = n; allt(); }
        });
        function slapp() { drar = false; }
        svg.addEventListener('pointerup', slapp);
        svg.addEventListener('pointercancel', slapp);

        function allt() {
            knapp.forEach(function (k, i) { k.classList.toggle('active', i + 1 === lage); });
            regl.style.display = lage === 2 ? '' : 'none';
            if (lage === 1) ritaCirkel(); else ritaTal();
        }
        allt();
        return { destroy: function () { el.innerHTML = ''; } };
    }

    window.VISUALISERINGAR = window.VISUALISERINGAR || {};
    window.VISUALISERINGAR['ma4-4.10'] = { mount: mount };
})();
