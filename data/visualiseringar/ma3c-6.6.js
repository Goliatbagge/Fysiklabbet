/* ma3c-6.6.js: visualiseringen "Sinussatsen".
 *
 * Läge 1, Lika kvoter: eleven drar i hörnen och ser att sidan delad med
 * sinus för den motstående vinkeln ger samma värde för alla tre sidorna.
 * Läge 2, En eller två trianglar: vinkeln B och sidan a = 10 cm ligger fast.
 * Sidan b går från C ned mot linjen och når den i ingen, en eller två punkter
 * (samma figur som i genomgången, exempel 2 och 3).
 * Kortet har klassen vis-stortext (se vis-smal.js). */
(function () {
    'use strict';
    var W = 370, H = 250, COL = { ink: '#1f2530', a: '#2563c9', b: '#c8324a', c: '#2d6a34', svag: '#8a8f98' };
    var SIDA = 10, U = 16, B0 = [32, 206];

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
        var lage = 1, horn, tva;
        function borja() { horn = { A: [140, 46], B: [40, 206], C: [318, 206] }; tva = { v: 40, b: 7 }; }
        borja();
        el.innerHTML = '';
        var card = div('lab-graf-card lab-vis vis-stortext', el);
        div('lab-graf-title', card).textContent = 'Sinussatsen';
        var steg = div('lab-vis-steps', card), instr = div('lab-vis-instr', card);
        var svg = skapaScen(card, W, H, 'Triangeln ABC. Punkterna med stor prick går att dra.');
        var f = [div('lab-vis-formel', card), div('lab-vis-formel', card), div('lab-vis-formel', card)];
        var note = div('lab-vis-note', card), ctr = div('lab-graf-controls', card), foot = div('lab-graf-foot', card);
        var flik = ['Lika kvoter', 'En eller två trianglar'].map(function (t, i) {
            return knapp(steg, t, function () { lage = i + 1; allt(); }, 'lab-vis-step');
        });
        var rader = [
            glidare(ctr, { namn: 'B', min: 30, max: 60, steg: 1, col: COL.ink, aria: 'Vinkeln B i grader',
                las: function () { return tva.v; }, satt: function (v, fr) { tva.v = v; allt(fr); } }),
            glidare(ctr, { namn: 'b', min: 4, max: 12, steg: 0.5, col: COL.b, aria: 'Sidan b i centimeter',
                las: function () { return tva.b; }, satt: function (v, fr) { tva.b = v; allt(fr); } })
        ];
        knapp(foot, 'Börja om', function () { borja(); allt(); }, 'lab-graf-reset');

        /* ---- läge 1 ---- */
        function matt(h) {
            function l(p, q) { return Math.hypot(p[0] - q[0], p[1] - q[1]) / 25; }
            var a = l(h.B, h.C), b = l(h.A, h.C), c = l(h.A, h.B);
            function v(x, y, z) { return Math.acos(clamp((y * y + z * z - x * x) / (2 * y * z), -1, 1)) * 180 / Math.PI; }
            return { a: a, b: b, c: c, A: v(a, b, c), B: v(b, a, c), C: v(c, a, b) };
        }
        function flytta(namn) {
            return function (x, y) {
                var ny = { A: horn.A, B: horn.B, C: horn.C };
                ny[namn] = [clamp(x, 28, W - 28), clamp(y, 30, H - 34)];
                var m = matt(ny);
                if (Math.min(m.A, m.B, m.C) < 20 || Math.min(m.a, m.b, m.c) < 2.4) return;
                horn = ny; allt();
            };
        }
        function rita1() {
            var A = horn.A, B = horn.B, C = horn.C, M = [(A[0] + B[0] + C[0]) / 3, (A[1] + B[1] + C[1]) / 3], m = matt(horn);
            linje(svg, B, C, COL.a, 3); linje(svg, A, C, COL.b, 3); linje(svg, A, B, COL.c, 3);
            bage(svg, A, B, C, 22, COL.a, 2.2); bage(svg, B, A, C, 24, COL.b, 2.2); bage(svg, C, A, B, 26, COL.c, 2.2);
            sidnamn(svg, B, C, A, ['*a'], COL.a, 12); sidnamn(svg, A, C, B, ['*b'], COL.b, 12); sidnamn(svg, A, B, C, ['*c'], COL.c, 12);
            [['A', COL.a], ['B', COL.b], ['C', COL.c]].forEach(function (h) {
                svg.grepp(horn[h[0]], flytta(h[0]), h[1]);
                hornnamn(svg, horn[h[0]], M, ['*' + h[0]], h[1]);
            });
            [['a', 'A'], ['b', 'B'], ['c', 'C']].forEach(function (p, i) {
                var k = m[p[0]] / Math.sin(rad(m[p[1]]));
                kat(f[i], farg(COL[p[0]], '\\dfrac{' + p[0] + '}{\\sin ' + p[1] + '}') + ' = \\dfrac{' + tex(m[p[0]], 1) + '\\ \\mathrm{cm}}{\\sin ' + tex(m[p[1]], 1) + '^\\circ} \\approx ' + tex(k, 1) + '\\ \\mathrm{cm}');
            });
            note.innerHTML = 'Kvoten är densamma för alla tre sidorna. Den längsta sidan ligger mitt emot den största vinkeln.';
        }

        /* ---- läge 2 ---- */
        function langdB(x, y) {
            var C = hornC();
            tva.b = clamp(Math.round(Math.hypot(x - C[0], y - C[1]) / U * 2) / 2, 4, 12);
            allt();
        }
        function hornC() { return [B0[0] + SIDA * U * Math.cos(rad(tva.v)), B0[1] - SIDA * U * Math.sin(rad(tva.v))]; }
        function rita2() {
            var C = hornC(), h = SIDA * Math.sin(rad(tva.v)), b = tva.b, r = b * U, y = B0[1];
            var rat = Math.abs(b - h) < 1e-9, ingen = !rat && b < h, d = ingen || rat ? 0 : Math.sqrt(b * b - h * h) * U;
            var A1 = [C[0] + d, y], A2 = [C[0] - d, y], tvaTri = !ingen && !rat && b < SIDA;
            linje(svg, B0, [W - 6, y], COL.ink, 1.8);
            /* bågen som b:s ände följer */
            var u = ingen || rat ? 24 : Math.acos(d / r) * 180 / Math.PI, fr = ingen || rat ? 270 - u : 180 + u - 8, ti = 540 - fr;
            function pb(g) { return (C[0] + r * Math.cos(rad(g))).toFixed(1) + ' ' + (C[1] - r * Math.sin(rad(g))).toFixed(1); }
            /* ryms inte hela bågen ritas bara en bit vid varje ände */
            (C[1] + r < H - 3 ? [[fr, ti]] : tvaTri ? [[fr, fr + 16], [ti - 16, ti]] : [[ti - 16, ti]]).forEach(function (g) {
                svg.appendChild(mk('path', { d: 'M' + pb(g[0]) + ' A' + r + ' ' + r + ' 0 0 0 ' + pb(g[1]), fill: 'none', stroke: COL.svag, 'stroke-width': 1.5, 'stroke-dasharray': '5 4' }));
            });
            linje(svg, B0, C, COL.a, 3);
            bage(svg, B0, [W, y], C, 26, COL.ink, 1.6);
            var ner = [C[0], C[1] + r];
            if (ingen) linje(svg, C, ner, COL.b, 3);
            else {
                if (tvaTri) linje(svg, C, A2, COL.b, 3);
                linje(svg, C, A1, COL.b, 3);
            }
            if (rat) bage(svg, A1, C, B0, 20, COL.ink, 1.6);
            text(svg, 20, y + 20, ['*B'], COL.ink);
            text(svg, C[0], C[1] - 10, ['*C'], COL.ink);
            sidnamn(svg, B0, C, [W, y], ['*a'], COL.a, 10);
            var N = ingen ? ner : A1;
            text(svg, (C[0] + N[0]) / 2 + 11, (C[1] + N[1]) / 2 + 2, ['*b'], COL.b, 'start');
            if (ingen) svg.grepp(ner, langdB, COL.b);
            else {
                svg.grepp(A1, langdB, COL.b);
                text(svg, A1[0] + (d < 14 && tvaTri ? 12 : 0), y + 28, tvaTri ? ['*A', '₁'] : ['*A'], COL.ink);
                if (tvaTri) { svg.grepp(A2, langdB, COL.b); text(svg, A2[0] - (d < 14 ? 12 : 0), y + 28, ['*A', '₂'], COL.ink); }
            }
            var s = SIDA * Math.sin(rad(tva.v)) / b;
            kat(f[0], '\\sin A = \\dfrac{' + farg(COL.a, '10') + ' \\cdot \\sin ' + tva.v + '^\\circ}{' + farg(COL.b, tex(b, 1)) + '} ' + (Math.abs(s - Math.round(s * 1000) / 1000) < 1e-9 ? '=' : '\\approx') + ' ' + tex(s, 3));
            f[1].style.display = f[2].style.display = ingen ? 'none' : '';
            if (ingen) { note.innerHTML = 'Sidan <em>b</em> når inte ned till linjen. Sinusvärdet är större än 1, så det finns ingen triangel.'; return; }
            var v1 = rat ? 90 : Math.asin(Math.min(1, s)) * 180 / Math.PI, v2 = 180 - v1;
            if (Math.abs(v1 - Math.round(v1)) < 1e-6) { v1 = Math.round(v1); v2 = 180 - v1; }
            kat(f[1], (rat ? 'A' : 'A_1') + ' ' + eq(v1) + ' ' + tex(v1, 1) + '^\\circ');
            f[2].style.display = rat ? 'none' : '';
            kat(f[2], 'A_2 = 180^\\circ - A_1 ' + eq(v2) + ' ' + tex(v2, 1) + '^\\circ');
            var sum = tva.v + v2, st = tal(sum, 1).replace('.', ',') + '°';
            if (rat) note.innerHTML = 'Sidan <em>b</em> når precis ned till linjen. Det finns en triangel, och den är rätvinklig.';
            else if (tvaTri) note.innerHTML = 'Båda vinklarna går bra. <em>B</em> och <em>A</em>₂ är tillsammans ' + st + ', som är mindre än 180°. Det finns två trianglar.';
            else note.innerHTML = '<em>B</em> och <em>A</em>₂ är tillsammans ' + st + '. Då blir det inget kvar till vinkeln <em>C</em>, så det finns bara en triangel.';
        }

        function allt(fran) {
            flik.forEach(function (b, i) { b.classList.toggle('active', lage === i + 1); });
            while (svg.firstChild) svg.removeChild(svg.firstChild);
            ctr.style.display = lage === 2 ? '' : 'none';
            var topp = lage === 2 ? 38 : 0;
            svg.setAttribute('viewBox', '0 ' + topp + ' ' + W + ' ' + (H - topp));
            svg.setAttribute('height', Math.round(480 * (H - topp) / W));
            f[1].style.display = f[2].style.display = '';
            instr.innerHTML = lage === 1
                ? 'Dra i hörnen och ändra triangeln. Vad händer med de tre kvoterna?'
                : 'Vinkeln <em>B</em> och sidan <em>a</em> = 10 cm ligger fast. Dra i änden av sidan <em>b</em>. När finns det två trianglar, en triangel och ingen alls?';
            if (lage === 1) rita1(); else { rader.forEach(function (r) { r(fran); }); rita2(); }
        }
        allt();
        return { destroy: function () { el.innerHTML = ''; } };
    }

    window.VISUALISERINGAR = window.VISUALISERINGAR || {};
    window.VISUALISERINGAR['ma3c-6.6'] = { mount: mount };
})();
