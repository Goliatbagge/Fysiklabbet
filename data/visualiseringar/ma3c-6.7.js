/* ma3c-6.7.js: visualiseringen "Cosinussatsen och Pythagoras sats".
 *
 * Kärninsikt: är vinkeln C rät är c² = a² + b² (Pythagoras sats). Är den
 * spetsig är c² mindre, är den trubbig är c² större, och skillnaden är
 * termen 2ab cos C. Eleven drar hörnet A och jämför två staplar.
 * C ligger i origo, sidan a = CB är vågrät och b = CA. Fast skala.
 * Kortet har klassen vis-stortext (se vis-smal.js). */
(function () {
    'use strict';
    var W = 370, H = 326, CX = 178, CY = 196, U = 20, MIN = 20, MAX = 160;
    var COL = { ink: '#1f2530', a: '#2563c9', b: '#7a3fb0', c: '#c8324a', yta: '#5f7f9f' };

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
    function farg(col, t) { return '\\textcolor{' + col + '}{' + t + '}'; }
    function kat(d, t) {
        if (window.katex) { try { window.katex.render(t, d, { throwOnError: false }); return; } catch (e) { /* som text */ } }
        d.textContent = t;
    }
    function mk(namn, a, text) {
        var e = document.createElementNS(NS, namn);
        for (var k in a) e.setAttribute(k, a[k]);
        if (text != null) e.textContent = text;
        return e;
    }
    function div(cls, parent) {
        var d = document.createElement('div');
        d.className = cls;
        parent.appendChild(d);
        return d;
    }
    function knapp(parent, text, fn, cls) {
        var b = document.createElement('button');
        b.type = 'button'; b.className = cls || 'lab-btn'; b.innerHTML = text;
        b.addEventListener('click', fn);
        parent.appendChild(b);
        return b;
    }
    /* vinkelbåge i hörnet P, från riktningen mot Q till riktningen mot R */
    function bage(svg, P, Q, R, r, col, w) {
        var a = Math.atan2(P[1] - Q[1], Q[0] - P[0]), b = Math.atan2(P[1] - R[1], R[0] - P[0]), d = b - a;
        while (d > Math.PI) d -= 2 * Math.PI;
        while (d < -Math.PI) d += 2 * Math.PI;
        if (Math.abs(Math.abs(d) - Math.PI / 2) < 1e-6) {
            var s = r * 0.62, p = [P[0] + s * Math.cos(a), P[1] - s * Math.sin(a)], q = [P[0] + s * Math.cos(b), P[1] - s * Math.sin(b)];
            svg.appendChild(mk('path', { d: 'M' + p.join(' ') + ' L' + (p[0] + q[0] - P[0]) + ' ' + (p[1] + q[1] - P[1]) + ' L' + q.join(' '), fill: 'none', stroke: col, 'stroke-width': w || 1.6 }));
            return;
        }
        svg.appendChild(mk('path', { d: 'M' + (P[0] + r * Math.cos(a)).toFixed(1) + ' ' + (P[1] - r * Math.sin(a)).toFixed(1) + ' A' + r + ' ' + r + ' 0 0 ' + (d > 0 ? 0 : 1) + ' ' + (P[0] + r * Math.cos(b)).toFixed(1) + ' ' + (P[1] - r * Math.sin(b)).toFixed(1), fill: 'none', stroke: col, 'stroke-width': w || 1.6 }));
    }
    function linje(svg, p, q, col, w, streck) {
        var a = { x1: p[0], y1: p[1], x2: q[0], y2: q[1], stroke: col, 'stroke-width': w, 'stroke-linecap': 'round' };
        if (streck) { a['stroke-dasharray'] = streck; a['stroke-linecap'] = 'butt'; }
        svg.appendChild(mk('line', a));
    }
    /* delar som börjar med * blir kursiva */
    function text(svg, x, y, delar, col, ank) {
        var t = mk('text', { x: x.toFixed(1), y: y.toFixed(1), 'font-size': 16, fill: col, 'text-anchor': ank || 'middle' });
        delar.forEach(function (d) {
            t.appendChild(mk('tspan', d.charAt(0) === '*' ? { 'font-style': 'italic' } : {}, d.replace(/^\*/, '')));
        });
        svg.appendChild(t);
    }
    /* sidans namn, utanför triangeln (R är det tredje hörnet) */
    function sidnamn(svg, P, Q, R, delar, col, avst) {
        var m = [(P[0] + Q[0]) / 2, (P[1] + Q[1]) / 2], n = [P[1] - Q[1], Q[0] - P[0]], l = Math.hypot(n[0], n[1]);
        n = [n[0] / l, n[1] / l];
        if ((R[0] - m[0]) * n[0] + (R[1] - m[1]) * n[1] > 0) n = [-n[0], -n[1]];
        text(svg, m[0] + n[0] * avst, m[1] + n[1] * avst + 5, delar, col, n[0] > 0.5 ? 'start' : n[0] < -0.5 ? 'end' : 'middle');
    }
    /* namnet på hörnet P, bort från triangelns mitt M */
    function hornnamn(svg, P, M, delar, col) {
        var l = Math.hypot(P[0] - M[0], P[1] - M[1]);
        text(svg, P[0] + (P[0] - M[0]) / l * 18, P[1] + (P[1] - M[1]) / l * 18 + 5, delar, col);
    }
    function glidare(ctr, o) {
        var rd = div('lab-graf-row', ctr), lbl = document.createElement('label');
        lbl.className = 'lab-graf-lbl';
        var em = document.createElement('em'); em.textContent = o.namn; em.style.color = o.col; lbl.appendChild(em);
        var sl = document.createElement('input'), falt = document.createElement('input');
        sl.type = 'range'; sl.className = 'lab-graf-slider';
        falt.type = 'number'; falt.className = 'lab-graf-num';
        [sl, falt].forEach(function (x) { x.min = o.min; x.max = o.max; x.step = o.steg; x.setAttribute('aria-label', o.aria); });
        lbl.appendChild(sl); rd.appendChild(lbl); rd.appendChild(falt);
        function satt(v, fran) {
            if (!isFinite(v)) return;
            o.satt(clamp(Math.round(v / o.steg) * o.steg, o.min, o.max), fran);
        }
        sl.addEventListener('input', function () { satt(parseFloat(sl.value)); });
        falt.addEventListener('input', function () { satt(parseFloat(falt.value), falt); });
        falt.addEventListener('blur', function () { falt.value = String(o.las()); });
        return function (fran) {
            sl.value = o.las();
            if (fran !== falt) falt.value = String(o.las());
            var p = (o.las() - o.min) / (o.max - o.min) * 100;
            sl.style.background = 'linear-gradient(to right, ' + o.col + ' ' + p + '%, rgba(15,22,32,0.22) ' + p + '%)';
        };
    }
    /* scen med dragbara punkter: grepp(P, fn) kallar fn(x, y) under draget */
    function skapaScen(parent, W, H, aria) {
        var scen = div('lab-graf-scene lab-vis-scene', parent), dra = null;
        var svg = mk('svg', { viewBox: '0 0 ' + W + ' ' + H, width: 480, height: Math.round(480 * H / W),
            'font-family': 'DM Sans, system-ui, sans-serif', role: 'img', 'aria-label': aria });
        svg.classList.add('lab-graf-svg');
        svg.style.cursor = 'default';
        svg.style.touchAction = 'none';
        scen.appendChild(svg);
        svg.addEventListener('pointermove', function (e) {
            if (!dra) return;
            var r = svg.getBoundingClientRect(), v = svg.viewBox.baseVal;
            dra(v.x + (e.clientX - r.left) * v.width / r.width, v.y + (e.clientY - r.top) * v.height / r.height);
        });
        function slapp() { dra = null; }
        svg.addEventListener('pointerup', slapp);
        svg.addEventListener('pointercancel', slapp);
        svg.grepp = function (P, fn, col) {
            svg.appendChild(mk('circle', { cx: P[0], cy: P[1], r: 7, fill: col }));
            var g = mk('circle', { cx: P[0], cy: P[1], r: 24, fill: 'rgba(0,0,0,0)' });
            g.style.cursor = 'grab';
            g.addEventListener('pointerdown', function (e) {
                dra = fn;
                try { svg.setPointerCapture(e.pointerId); } catch (err) { /* äldre webbläsare */ }
                e.preventDefault();
            });
            svg.appendChild(g);
        };
        return svg;
    }

    function mount(el) {
        var s;
        function borja() { s = { a: 8, b: 6, C: 60 }; }
        borja();
        el.innerHTML = '';
        var card = div('lab-graf-card lab-vis vis-stortext', el);
        div('lab-graf-title', card).textContent = 'Cosinussatsen och Pythagoras sats';
        div('lab-vis-instr', card).innerHTML = 'Dra i hörnet <em>A</em> och ändra vinkeln <em>C</em>. När är <em>c</em>² lika med <em>a</em>² + <em>b</em>²?';
        var svg = skapaScen(card, W, H, 'Triangeln ABC med vinkeln C mellan sidorna a och b. Hörnet A går att dra. Under triangeln visar två staplar värdena av a² + b² och c².');
        var fA = div('lab-vis-formel', card), fB = div('lab-vis-formel', card), fC = div('lab-vis-formel', card), note = div('lab-vis-note', card);
        var akt = div('lab-vis-actions', card), ctr = div('lab-graf-controls', card), foot = div('lab-graf-foot', card);
        var ratKnapp = knapp(akt, 'Gör vinkeln rät', function () { s.C = 90; allt(); });
        function rad1(n, min, max, col, aria) {
            return glidare(ctr, { namn: n, min: min, max: max, steg: 1, col: col, aria: aria,
                las: function () { return s[n]; }, satt: function (v, fr) { s[n] = v; allt(fr); } });
        }
        var rader = [rad1('C', MIN, MAX, COL.ink, 'Vinkeln C i grader'), rad1('a', 4, 8, COL.a, 'Sidan a i centimeter'), rad1('b', 4, 8, COL.b, 'Sidan b i centimeter')];
        knapp(foot, 'Börja om', function () { borja(); allt(); }, 'lab-graf-reset');

        function rita() {
            while (svg.firstChild) svg.removeChild(svg.firstChild);
            var C = [CX, CY], B = [CX + s.a * U, CY], A = [CX + s.b * U * Math.cos(rad(s.C)), CY - s.b * U * Math.sin(rad(s.C))];
            linje(svg, C, B, COL.a, 3); linje(svg, C, A, COL.b, 3); linje(svg, A, B, COL.c, 3);
            bage(svg, C, B, A, 22, COL.ink, 1.6);
            text(svg, CX, CY + 24, ['*C', ' = ' + s.C + '°'], COL.ink);
            text(svg, B[0] + 8, CY + 24, ['*B'], COL.ink);
            text(svg, A[0] + (s.C > 90 ? -6 : 6), A[1] - 13, ['*A'], COL.ink);
            text(svg, CX + s.a * U * 0.7, CY + 24, ['*a'], COL.a);
            sidnamn(svg, C, A, B, ['*b'], COL.b, 12);
            sidnamn(svg, A, B, C, ['*c'], COL.c, 12);
            svg.grepp(A, function (x, y) {
                s.C = clamp(Math.round(Math.atan2(Math.max(CY - y, 0), x - CX) * 180 / Math.PI), MIN, MAX);
                allt();
            }, COL.ink);
            /* staplarna: största värdet är 8² + 8² + 128 · cos 20° ≈ 248 */
            var sum = s.a * s.a + s.b * s.b, c2 = cKvadrat(), k = 280 / 250;
            [[sum, 250, COL.yta, ['*a', '² + ', '*b', '²']], [c2, 288, COL.c, ['*c', '²']]].forEach(function (r) {
                text(svg, 66, r[1] + 17, r[3], COL.ink, 'end');
                svg.appendChild(mk('rect', { x: 74, y: r[1], width: Math.max(2, r[0] * k), height: 24, fill: r[2], opacity: 0.85 }));
            });
            linje(svg, [74 + sum * k, 244], [74 + sum * k, 318], COL.ink, 1.4, '4 3');
        }
        function cKvadrat() { return s.a * s.a + s.b * s.b - (s.C === 90 ? 0 : 2 * s.a * s.b * Math.cos(rad(s.C))); }
        function snygg(v) { return Math.abs(v - Math.round(v)) < 1e-6 ? Math.round(v) : v; }
        function formler() {
            var sum = s.a * s.a + s.b * s.b, t = snygg(s.C === 90 ? 0 : 2 * s.a * s.b * Math.cos(rad(s.C))), c2 = snygg(cKvadrat());
            kat(fA, farg(COL.a, 'a^2') + ' + ' + farg(COL.b, 'b^2') + ' = ' + sum);
            kat(fB, '2ab\\cos C ' + eq(t) + ' ' + tex(t, 1).replace('-', '{-}'));
            kat(fC, farg(COL.c, 'c^2') + ' = a^2 + b^2 - 2ab\\cos C ' + eq(c2) + ' ' + tex(c2, 1));
            ratKnapp.style.display = s.C === 90 ? 'none' : '';
            if (s.C === 90) note.innerHTML = 'Vinkeln är rät och cos 90° = 0. Kvar blir <em>c</em>² = <em>a</em>² + <em>b</em>², alltså Pythagoras sats.';
            else if (s.C < 90) note.innerHTML = 'Vinkeln är spetsig och cos&nbsp;<em>C</em> är positivt. Då är <em>c</em>² mindre än <em>a</em>² + <em>b</em>².';
            else note.innerHTML = 'Vinkeln är trubbig och cos&nbsp;<em>C</em> är negativt. Då är <em>c</em>² större än <em>a</em>² + <em>b</em>².';
        }
        function allt(fran) { rader.forEach(function (r) { r(fran); }); rita(); formler(); }
        allt();
        return { destroy: function () { el.innerHTML = ''; } };
    }

    window.VISUALISERINGAR = window.VISUALISERINGAR || {};
    window.VISUALISERINGAR['ma3c-6.7'] = { mount: mount };
})();
