/* ma3c-6.8.js: visualiseringen "Vilken sats passar?".
 *
 * Eleven ser en triangel där de kända måtten är markerade och det sökta har
 * ett frågetecken, och väljer sats. Återkopplingen säger vilka mått som
 * avgör valet. Trianglarna är ritade i skala efter sina mått.
 * Kortet har klassen vis-stortext (se vis-smal.js). */
(function () {
    'use strict';
    var W = 370, H = 236, COL = { ink: '#1f2530', kand: '#2563c9', sokt: '#c8324a' };
    /* v = vinklarna i B och C, bas = sidan a i cm. visa: etiketter på sidor
     * och vinklar ('?' är det sökta). rad: 0 area, 1 sinus, 2 cosinus. */
    var FALL = [
        { bas: 9, B: 48, C: 62, visa: { b: '?', a: '9 cm', A: '70°', B: '48°' }, rad: 1,
          fr: 'Bestäm sidan.', ok: 'En sida och dess motstående vinkel är kända, och en vinkel till.' },
        { bas: 9, B: 40, C: 57.53, visa: { a: '9 cm', c: '7,7 cm', B: '40°', b: '?' }, rad: 2,
          fr: 'Bestäm sidan.', ok: 'Två sidor och vinkeln mellan dem är kända. Ingen sida har en känd motstående vinkel.' },
        { bas: 10, B: 35, C: 42.7, visa: { a: '10 cm', b: '5,9 cm', C: '43°', T: '?' }, rad: 0,
          fr: 'Bestäm arean.', ok: 'Två sidor och vinkeln mellan dem är kända, och det är arean som söks.' },
        { bas: 9, B: 41.75, C: 61.04, visa: { a: '9 cm', b: '6,1 cm', c: '8,1 cm', B: '?' }, rad: 2,
          fr: 'Bestäm vinkeln.', ok: 'Alla tre sidorna är kända, men ingen vinkel.' },
        { bas: 8, B: 40, C: 105.15, visa: { a: '8 cm', b: '9 cm', B: '40°', A: '?' }, rad: 1,
          fr: 'Bestäm vinkeln.', ok: 'Två sidor och vinkeln mitt emot den ena är kända. Pröva både den spetsiga och den trubbiga vinkeln.' }
    ];
    var NAMN = ['Areasatsen', 'Sinussatsen', 'Cosinussatsen'];
    /* varför ett annat val inte går */
    var FEL = [
        'Areasatsen handlar om arean. Här är arean varken känd eller sökt.',
        'Sinussatsen kräver att en sida och dess motstående vinkel är kända. Något sådant par finns inte här.',
        'Cosinussatsen kräver att alla tre sidorna är kända, eller två sidor och vinkeln mellan dem.'
    ];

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
        var n = 0, val = null;
        el.innerHTML = '';
        var card = div('lab-graf-card lab-vis vis-stortext', el);
        div('lab-graf-title', card).textContent = 'Vilken sats passar?';
        var instr = div('lab-vis-instr', card);
        var svg = skapaScen(card, W, H, 'En triangel där de kända måtten är blå och det sökta är märkt med ett rött frågetecken.');
        var akt = div('lab-vis-actions', card), note = div('lab-vis-note', card), foot = div('lab-graf-foot', card);
        var knappar = NAMN.map(function (t, i) { return knapp(akt, t, function () { val = i; allt(); }); });
        var nasta = knapp(foot, 'Nästa triangel', function () { n = (n + 1) % FALL.length; val = null; allt(); }, 'lab-graf-reset');

        function rita(q) {
            while (svg.firstChild) svg.removeChild(svg.firstChild);
            var vA = 180 - q.B - q.C, k = 270 / q.bas, c = 270 * Math.sin(rad(q.C)) / Math.sin(rad(vA));
            if (c * Math.sin(rad(q.B)) > 170) { k *= 170 / (c * Math.sin(rad(q.B))); }
            var a = q.bas * k; c = a * Math.sin(rad(q.C)) / Math.sin(rad(vA));
            var x0 = (W - a) / 2, B = [x0, 204], C = [x0 + a, 204], A = [x0 + c * Math.cos(rad(q.B)), 204 - c * Math.sin(rad(q.B))];
            var P = { A: A, B: B, C: C }, MOT = { a: ['B', 'C', 'A'], b: ['A', 'C', 'B'], c: ['A', 'B', 'C'] };
            function col(m) { return q.visa[m] === '?' ? COL.sokt : q.visa[m] ? COL.kand : COL.ink; }
            if (q.visa.T) {
                svg.appendChild(mk('polygon', { points: [A, B, C].map(function (p) { return p.join(','); }).join(' '), fill: 'rgba(200,50,74,0.10)' }));
                text(svg, (A[0] + B[0] + C[0]) / 3, (A[1] + B[1] + C[1]) / 3 + 10, ['Area ?'], COL.sokt);
            }
            ['a', 'b', 'c'].forEach(function (m) {
                var h = MOT[m];
                linje(svg, P[h[0]], P[h[1]], col(m), q.visa[m] ? 3 : 1.8);
                if (q.visa[m]) sidnamn(svg, P[h[0]], P[h[1]], P[h[2]], [q.visa[m]], col(m), 14);
            });
            [['A', 'B', 'C'], ['B', 'C', 'A'], ['C', 'B', 'A']].forEach(function (h) {
                if (!q.visa[h[0]]) return;
                var p = P[h[0]], u = P[h[1]], w = P[h[2]];
                bage(svg, p, u, w, 26, col(h[0]), 2);
                var a1 = Math.atan2(u[1] - p[1], u[0] - p[0]), a2 = Math.atan2(w[1] - p[1], w[0] - p[0]);
                var x = Math.cos(a1) + Math.cos(a2), y = Math.sin(a1) + Math.sin(a2), l = Math.hypot(x, y);
                text(svg, p[0] + x / l * 46, p[1] + y / l * 46 + 5, [q.visa[h[0]]], col(h[0]));
            });
        }
        function allt() {
            var q = FALL[n];
            instr.innerHTML = '<strong>Triangel ' + (n + 1) + ' av ' + FALL.length + '.</strong> ' + q.fr + ' Vilken sats börjar du med?';
            rita(q);
            knappar.forEach(function (b, i) { b.classList.toggle('active', val === i); b.setAttribute('aria-pressed', String(val === i)); });
            note.style.display = val == null ? 'none' : '';
            if (val === q.rad) note.innerHTML = '<strong>Ja, ' + NAMN[val].toLowerCase() + '.</strong> ' + q.ok;
            else if (val != null) note.innerHTML = '<strong>Inte här.</strong> ' + (q.visa.T ? 'Den satsen ger en sida eller en vinkel. Här söks arean.' : FEL[val]);
            nasta.textContent = n === FALL.length - 1 ? 'Börja om' : 'Nästa triangel';
        }
        allt();
        return { destroy: function () { el.innerHTML = ''; } };
    }

    window.VISUALISERINGAR = window.VISUALISERINGAR || {};
    window.VISUALISERINGAR['ma3c-6.8'] = { mount: mount };
})();
