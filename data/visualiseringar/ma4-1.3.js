/* ma4-1.3.js: visualiseringen "Alla lösningar på tallinjen".
 * Hör till ma4-1.3 (alla lösningar med periodterm) och ma4-1.4 (lösningar i
 * ett intervall, med en koefficient k framför x).
 *
 * Kärninsikt: enhetscirkeln visar två punkter (sinus, cosinus) eller två
 * motstående punkter (tangens), men varje punkt hör till oändligt många
 * vinklar. På tallinjen syns de som prickar med lika långa mellanrum.
 *   ma4-1.3: välj n och se vilka lösningar det ger.
 *   ma4-1.4: ändra k och dra i intervallets ändar. Fyllda prickar ligger i
 *            intervallet, tomma ligger utanför.
 * Bara grader: radianer införs i ma4-1.5. Sinuskurvan visas inte, eftersom
 * den kommer först i ma4-1.10.
 * Kortet har klassen vis-stortext (se vis-smal.js). */
(function () {
    'use strict';
    var W = 370, H = 342, CX = 185, CY = 122, R = 84, LY = 276, LX = 24, LW = 312;
    var COL = { axis: '#1f2530', linje: '#c8324a', andra: '#2563c9', band: 'rgba(47,107,52,0.16)', kant: '#2f6b34', track: 'rgba(15,22,32,0.22)' };
    var NS = 'http://www.w3.org/2000/svg';

    function rad(d) { return d * Math.PI / 180; }
    function clamp(v, a, b) { return Math.max(a, Math.min(b, v)); }
    function fmt(v, d) {
        var s = v.toFixed(d);
        if (parseFloat(s) === 0) return '0';
        if (s.indexOf('.') > 0) s = s.replace(/\.?0+$/, '');
        return s.replace('.', ',').replace('-', '−');
    }
    function tex(v, d) { return fmt(v, d).replace(',', '{,}').replace('−', '-'); }
    function hel(v) { return Math.abs(v - Math.round(v * 10) / 10) < 1e-7; }

    function bygg(id) { return function mount(el) {
        var INT = id === 'ma4-1.4', X0 = INT ? -450 : -550, X1 = INT ? 630 : 640;
        function px(x) { return LX + (x - X0) / (X1 - X0) * LW; }
        var ordning = INT ? ['sin', 'cos'] : ['sin', 'cos', 'tan'];
        var state = { typ: 'sin', a: 0.5, n: 0, k: INT ? 3 : 1, fran: 180, till: 450 };
        function div(cls, parent) {
            var d = document.createElement('div');
            d.className = cls;
            parent.appendChild(d);
            return d;
        }
        el.innerHTML = '';
        var card = div('lab-graf-card lab-vis vis-stortext', el);
        div('lab-graf-title', card).textContent = INT ? 'Lösningar i ett intervall' : 'Alla lösningar på tallinjen';
        var stegRad = div('lab-vis-steps', card), instr = div('lab-vis-instr', card);
        instr.innerHTML = INT ?
            'Dra i de gröna strecken för att ändra intervallet. Ändra sedan <em>k</em>. Vad händer med avståndet mellan prickarna?' :
            'Varje prick på tallinjen är en lösning. Dra den röda linjen i cirkeln och välj <em>n</em>. Hur långt är det mellan två prickar med samma färg?';
        var scen = div('lab-graf-scene lab-vis-scene', card);
        function mk(namn, a, text) {
            var e = document.createElementNS(NS, namn);
            for (var k in a) e.setAttribute(k, a[k]);
            if (text != null) e.textContent = text;
            return e;
        }
        var svg = mk('svg', { viewBox: '0 0 ' + W + ' ' + H, width: 480, height: Math.round(480 * H / W),
            'font-family': 'DM Sans, system-ui, sans-serif', role: 'img',
            'aria-label': 'Enhetscirkeln med en linje som går att dra. Under cirkeln finns en tallinje i grader där ekvationens lösningar är markerade med prickar.' });
        svg.classList.add('lab-graf-svg');
        svg.style.cursor = 'default';
        svg.style.touchAction = 'none';
        scen.appendChild(svg);
        var fA = div('lab-vis-formel', card), fB = div('lab-vis-formel', card), note = div('lab-vis-note', card);
        var ctr = div('lab-graf-controls', card), foot = div('lab-graf-foot', card);

        var knappar = ordning.map(function (t) {
            var b = document.createElement('button');
            b.type = 'button'; b.className = 'lab-vis-step';
            b.innerHTML = INT ? t + '(<em>kx</em>) = <em>a</em>' : t + '&nbsp;<em>x</em> = <em>a</em>';
            b.addEventListener('click', function () { state.typ = t; if (t !== 'tan') state.a = clamp(state.a, -1.2, 1.2); allt(); });
            stegRad.appendChild(b);
            return b;
        });

        /* ---- glidare med sifferfält ---- */
        function reglage(nyckel, min, max, steg) {
            var r = div('lab-graf-row', ctr), l = document.createElement('label');
            l.className = 'lab-graf-lbl';
            var e = document.createElement('em'); e.textContent = nyckel; l.appendChild(e);
            var s = document.createElement('input'), f = document.createElement('input');
            s.type = 'range'; s.className = 'lab-graf-slider';
            f.type = 'number'; f.className = 'lab-graf-num';
            [s, f].forEach(function (x) { x.min = min; x.max = max; x.step = steg; x.setAttribute('aria-label', 'Värdet ' + nyckel); });
            l.appendChild(s); r.appendChild(l); r.appendChild(f);
            s.addEventListener('input', function () { state[nyckel] = parseFloat(s.value); allt(); });
            f.addEventListener('input', function () {
                var v = parseFloat(f.value);
                if (!isFinite(v)) return;
                state[nyckel] = clamp(steg === 1 ? Math.round(v) : v, min, max);
                allt(f);
            });
            f.addEventListener('blur', function () { allt(); });
            return function (utom) {
                var v = state[nyckel], p = clamp((v - min) / (max - min) * 100, 0, 100);
                s.value = v;
                if (utom !== f) f.value = String(Math.round(v * 1000) / 1000);
                s.style.background = 'linear-gradient(to right, ' + COL.linje + ' ' + p + '%, ' + COL.track + ' ' + p + '%)';
            };
        }
        /* ---- hela varv väljs med knappar ---- */
        function varvknappar() {
            var r = div('lab-vis-steps', ctr);
            var K = [-1, 0, 1].map(function (n) {
                var b = document.createElement('button');
                b.type = 'button'; b.className = 'lab-vis-step';
                b.innerHTML = '<em>n</em> = ' + (n < 0 ? '−1' : n);
                b.addEventListener('click', function () { state.n = n; allt(); });
                r.appendChild(b);
                return b;
            });
            return function () { K.forEach(function (b, i) { b.classList.toggle('active', i - 1 === state.n); }); };
        }
        var synk = [reglage('a', -1.2, 1.2, 0.05), INT ? reglage('k', 1, 4, 1) : varvknappar()];
        var om = document.createElement('button');
        om.type = 'button'; om.className = 'lab-graf-reset'; om.textContent = 'Börja om';
        om.addEventListener('click', function () {
            state.typ = 'sin'; state.a = 0.5; state.n = 0; state.k = INT ? 3 : 1; state.fran = 180; state.till = 450;
            allt();
        });
        foot.appendChild(om);

        /* ---- lösningarna: startvinklar (för kx) och period ---- */
        function start() {
            var a = state.a, g = 180 / Math.PI;
            if (state.typ === 'tan') return [Math.atan(a) * g];
            if (Math.abs(a) > 1) return [];
            if (state.typ === 'sin') { var s = Math.asin(a) * g; return Math.abs(a) === 1 ? [s] : [s, 180 - s]; }
            var c = Math.acos(a) * g;
            return Math.abs(a) === 1 ? [c] : [c, -c];
        }
        function period() { return (state.typ === 'tan' ? 180 : 360) / state.k; }
        function iIntervall(x) { return x > state.fran - 1e-6 && x < state.till - 1e-6; }

        /* ---- dra ---- */
        var drar = null;
        function flytta(e) {
            var r = svg.getBoundingClientRect(), X = (e.clientX - r.left) * W / r.width, Y = (e.clientY - r.top) * H / r.height;
            if (drar === 'linje') {
                var x = (X - CX) / R, y = (CY - Y) / R, a;
                if (state.typ === 'sin') a = y; else if (state.typ === 'cos') a = x;
                else { if (Math.abs(x) < 0.02) return; a = y / x; }
                state.a = Math.round(clamp(a, -1.2, 1.2) * 20) / 20;
            } else {
                var v = Math.round((X0 + (X - LX) / LW * (X1 - X0)) / 30) * 30;
                if (drar === 'fran') state.fran = clamp(v, X0, state.till - 90);
                else state.till = clamp(v, state.fran + 90, X1);
            }
            allt();
        }
        svg.addEventListener('pointermove', function (e) { if (drar) flytta(e); });
        function slapp() { drar = null; }
        svg.addEventListener('pointerup', slapp);
        svg.addEventListener('pointercancel', slapp);

        /* ---- scenen ---- */
        function linje(x1, y1, x2, y2, col, w, extra) {
            var a = { x1: x1, y1: y1, x2: x2, y2: y2, stroke: col, 'stroke-width': w };
            for (var k in extra || {}) a[k] = extra[k];
            var l = mk('line', a);
            svg.appendChild(l);
            return l;
        }
        function text(x, y, s, col, ank, kursiv) {
            var a = { x: x.toFixed(1), y: y.toFixed(1), 'font-size': 16, fill: col, 'text-anchor': ank || 'middle' };
            if (kursiv) a['font-style'] = 'italic';
            svg.appendChild(mk('text', a, s));
        }
        function pil(x, y, dx, dy) {
            svg.appendChild(mk('polygon', { fill: COL.axis, points: (x + 9 * dx) + ',' + (y + 9 * dy) + ' ' +
                (x + 4.5 * dy) + ',' + (y + 4.5 * dx) + ' ' + (x - 4.5 * dy) + ',' + (y - 4.5 * dx) }));
        }
        function pa(d, r) { return [CX + r * Math.cos(rad(d)), CY - r * Math.sin(rad(d))]; }
        function prick(x, y, r, col, tom) {
            svg.appendChild(mk('circle', { cx: x, cy: y, r: r, fill: tom ? '#f7f2e8' : col, stroke: col, 'stroke-width': 1.8 }));
        }
        function grepp(l, vad) {
            l.style.cursor = vad === 'linje' ? 'grab' : 'ew-resize';
            l.addEventListener('pointerdown', function (e) {
                drar = vad;
                try { svg.setPointerCapture(e.pointerId); } catch (err) { /* äldre webbläsare */ }
                e.preventDefault();
            });
        }

        /* v₁ och v₂ (samma beteckningar som i Matematik 3c), båda mätta från
         * den positiva x-axeln */
        function vinklar(t, S) {
            if (!S.length) return;
            var V = [S[0]];
            if (t === 'tan') V.push(S[0] + 180);
            else if (S.length > 1) V.push(t === 'sin' ? S[1] : 360 - S[0]);
            V.forEach(function (v, i) {
                var f = i ? COL.andra : COL.axis, z = pa(v, R), x, y, r = i ? 34 : 21, n = Math.max(2, Math.ceil(Math.abs(v) / 4)), s = '', j, w;
                for (j = 0; j <= n; j++) { w = pa(v * j / n, r); s += (j ? 'L' : 'M') + w[0].toFixed(1) + ' ' + w[1].toFixed(1); }
                svg.appendChild(mk('path', { d: s, fill: 'none', stroke: f, 'stroke-width': 1.6 }));
                if (t === 'tan') { w = pa(v + 13, R + 17); x = w[0]; y = w[1] + 5; }
                else if (t === 'sin') { x = z[0] + (i ? -18 : 18); y = z[1] + (state.a < 0 ? 20 : -8); }
                else { x = z[0] + (state.a < 0 ? -16 : 16); y = z[1] + (i ? 18 : -8); }
                var e = mk('text', { x: x.toFixed(1), y: y.toFixed(1), 'font-size': 16, fill: f, 'text-anchor': 'middle' });
                e.appendChild(mk('tspan', { 'font-style': 'italic' }, 'v'));
                e.appendChild(document.createTextNode(i ? '₂' : '₁'));
                svg.appendChild(e);
            });
        }

        function rita() {
            while (svg.firstChild) svg.removeChild(svg.firstChild);
            var a = state.a, S = start(), P = period(), t = state.typ, F = [COL.axis, COL.andra];
            /* cirkeln */
            svg.appendChild(mk('circle', { cx: CX, cy: CY, r: R, fill: 'none', stroke: COL.axis, 'stroke-width': 1.5 }));
            linje(CX - R - 40, CY, CX + R + 42, CY, COL.axis, 1.4); pil(CX + R + 42, CY, 1, 0);
            linje(CX, CY + R + 24, CX, CY - R - 22, COL.axis, 1.4); pil(CX, CY - R - 22, 0, -1);
            text(CX + R + 46, CY + 20, 'x', COL.axis, 'middle', true); text(CX - 13, CY - R - 18, 'y', COL.axis, 'middle', true);
            var p, q;
            if (t === 'sin') { p = [CX - 122, CY - R * a]; q = [CX + 122, CY - R * a]; }
            else if (t === 'cos') { p = [CX + R * a, CY - 112]; q = [CX + R * a, CY + 102]; }
            else { p = pa(S[0] + 180, R * 1.22); q = pa(S[0], R * 1.22); }
            linje(p[0], p[1], q[0], q[1], COL.linje, 2, { 'stroke-dasharray': '6 4' });
            (t === 'tan' ? [S[0], S[0] + 180] : S).forEach(function (d, i) {
                var z = pa(d, R), f = t === 'tan' && INT ? COL.axis : F[i];
                if (t !== 'tan') linje(CX, CY, z[0], z[1], f, 1.8);
                prick(z[0], z[1], 5, f);
            });
            if (!INT) vinklar(t, S);
            grepp(linje(p[0], p[1], q[0], q[1], 'rgba(0,0,0,0)', 34), 'linje');

            /* tallinjen */
            if (INT) svg.appendChild(mk('rect', { x: px(state.fran), y: LY - 24, width: px(state.till) - px(state.fran), height: 48, fill: COL.band }));
            linje(LX - 14, LY, LX + LW + 14, LY, COL.axis, 1.4); pil(LX + LW + 14, LY, 1, 0);
            text(LX + LW + 18, LY - 14, 'x', COL.axis, 'middle', true);
            [-360, 0, 360].forEach(function (v) {
                linje(px(v), LY - 6, px(v), LY + 6, COL.axis, 1.4);
                text(px(v), LY + 60, fmt(v, 0) + '°', COL.axis);
                linje(px(v), LY + 32, px(v), LY + 45, COL.axis, 0.8, { 'stroke-dasharray': '2 3' });
            });
            S.forEach(function (d, i) {
                for (var n = -12; n <= 12; n++) {
                    var x = d / state.k + n * P;
                    if (x < X0 - 1e-6 || x > X1 + 1e-6) continue;
                    prick(px(x), LY, !INT && n === state.n ? 6.5 : 4.5, F[i], INT ? !iIntervall(x) : n !== state.n);
                    if (!INT && n === state.n) text(clamp(px(x), 32, W - 40), i ? LY + 26 : LY - 13, fmt(x, 1) + '°', F[i]);
                }
            });
            if (INT) [['fran', state.fran], ['till', state.till]].forEach(function (g) {
                var x = px(g[1]);
                linje(x, LY - 26, x, LY + 26, COL.kant, 2.6);
                text(x, LY - 32, fmt(g[1], 0) + '°', COL.kant);
                grepp(linje(x, LY - 40, x, LY + 34, 'rgba(0,0,0,0)', 30), g[0]);
            });
        }

        /* ---- formlerna under scenen ---- */
        function kat(d, t) {
            d.style.display = t ? '' : 'none';
            if (window.katex) { try { window.katex.render(t, d, { throwOnError: false }); return; } catch (e) { /* som text */ } }
            d.textContent = t;
        }
        function formler() {
            var S = start(), P = period(), k = state.k, n = state.n;
            if (!S.length) {
                kat(fA, '\\' + state.typ + (k > 1 ? ' ' + k : '') + (INT ? 'x' : ' x') + ' = ' + tex(state.a, 3)); kat(fB, '');
                note.innerHTML = 'Linjen ligger utanför cirkeln, så ekvationen saknar lösning.';
                return;
            }
            [fA, fB].forEach(function (f, i) {
                if (S[i] === undefined) { kat(f, ''); return; }
                var x = S[i] / k, t = 'x ' + (hel(x) ? '=' : '\\approx') + ' ' + tex(x, 1) + '^\\circ + n \\cdot ' + tex(P, 0) + '^\\circ';
                kat(f, i ? '\\textcolor{' + COL.andra + '}{' + t + '}' : t);
            });
            if (!INT) {
                var X = S.map(function (d) { return '<em>x</em>&nbsp;' + (hel(d) ? '=' : '≈') + '&nbsp;' + fmt(d + n * P, 1) + '°'; });
                note.innerHTML = '<span class="var-compound"><em>n</em> = ' + (n < 0 ? '−1' : n) + '</span> ger ' + X.join(' och ') + '. ' +
                    (state.typ === 'tan' ? 'Det är 180° mellan prickarna, så ett uttryck räcker för både <em>v</em>₁ och <em>v</em>₂.' :
                    S.length === 1 ? 'Linjen nuddar cirkeln i en enda punkt. Då räcker det med ett uttryck.' :
                    state.typ === 'cos' ? 'Punkten för <span class="var-compound"><em>v</em>₂ = 360° − <em>v</em>₁</span> är också punkten för −<em>v</em>₁.' :
                    'Det är 360° mellan två prickar med samma färg, alltså ett helt varv.');
                return;
            }
            var L = [];
            S.forEach(function (d) { for (var m = -12; m <= 12; m++) if (iIntervall(d / k + m * P)) L.push(d / k + m * P); });
            L.sort(function (u, v) { return u - v; });
            note.innerHTML = 'Intervallet är <span class="var-compound">' + fmt(state.fran, 0) + '° ≤ <em>x</em> &lt; ' + fmt(state.till, 0) + '°.</span> ' +
                (L.length ? (L.length === 1 ? 'Där finns en lösning: ' : 'Där finns ' + L.length + ' lösningar: ') + L.map(function (x) { return fmt(x, 1) + '°'; }).join(', ').replace(/, ([^ ]+)$/, ' och $1') + '.' : 'Där finns ingen lösning.');
        }

        function allt(utom) {
            knappar.forEach(function (b, i) { b.classList.toggle('active', ordning[i] === state.typ); });
            synk.forEach(function (s) { s(utom); });
            rita(); formler();
        }
        allt();
        return { destroy: function () { el.innerHTML = ''; } };
    }; }

    window.VISUALISERINGAR = window.VISUALISERINGAR || {};
    window.VISUALISERINGAR['ma4-1.3'] = { mount: bygg('ma4-1.3') };
    window.VISUALISERINGAR['ma4-1.4'] = { mount: bygg('ma4-1.4') };
})();
