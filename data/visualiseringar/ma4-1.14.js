/* ma4-1.14.js: visualisering "Två kurvor blir en", till ma4-1.14 (grafen
 * till y = a sin x + b cos x).
 *
 * Till vänster punkten (a, b) i ett koordinatsystem, till höger graferna till
 * a sin x, b cos x och summan. Sträckans längd är amplituden c och dess
 * vinkel mot den positiva x-axeln är v, i samma kvadrant som punkten.
 *
 * Tre steg: 1 summan av två kurvor, 2 punkten (a, b) ger c och v, 3 sträckan
 * vrids ett varv med samma längd: kurvan flyttas i sidled men amplituden är
 * densamma. Vinklar i grader, startvärden a = 3 och b = 4 som i genomgången.
 *
 * API: window.VISUALISERINGAR['<id>'] = { mount(el) → { destroy() } }.
 */
(function () {
    'use strict';

    // ── Sifferformatering (svensk: komma, exakt/avrundat noll → "0") ──────
    function fmt(v, decimals) {
        if (!isFinite(v)) return '–';
        var d = decimals == null ? 2 : decimals;
        var s = v.toFixed(d);
        if (parseFloat(s) === 0) return '0';
        if (s.indexOf('.') >= 0) s = s.replace(/0+$/, '').replace(/\.$/, '');
        return s.replace('.', ',');
    }
    // Avrundade värden behåller sina decimaler (0,70), exakta skrivs kort (0,5).
    function fmtTex(v, decimals) {
        if (chooseEq(v, decimals) === '=') return fmt(v, decimals).replace(',', '{,}');
        return v.toFixed(decimals).replace('.', '{,}');
    }
    function fmtDisp(v, decimals) { return fmt(v, decimals).replace('-', '−'); }
    function clampNum(v, lo, hi) { return Math.max(lo, Math.min(hi, v)); }
    // '=' om värdet är exakt (till given decimal), annars '\approx'.
    function chooseEq(value, decimals) {
        var scale = Math.pow(10, decimals);
        var rounded = Math.round(value * scale) / scale;
        return Math.abs(value - rounded) < 1e-6 ? '=' : '\\approx';
    }

    var SVGNS = 'http://www.w3.org/2000/svg';
    function svgEl(name, attrs) {
        var el = document.createElementNS(SVGNS, name);
        if (attrs) for (var k in attrs) el.setAttribute(k, attrs[k]);
        return el;
    }
    // Text med kursiva variabler: delar märkta med * i arrayen blir italic.
    function svgVarText(attrs, parts) {
        var el = svgEl('text', attrs);
        for (var i = 0; i < parts.length; i++) {
            var p = parts[i];
            var italic = p.charAt(0) === '*';
            var t = svgEl('tspan', italic ? { 'font-style': 'italic' } : {});
            t.textContent = italic ? p.slice(1) : p;
            el.appendChild(t);
        }
        return el;
    }
    function katexInto(div, tex) {
        if (window.katex) {
            try { window.katex.render(tex, div, { throwOnError: false, displayMode: false }); return; }
            catch (e) { /* fall igenom */ }
        }
        div.textContent = tex.replace(/\{,\}/g, ',');
    }

    // ── Färger (samma som i genomgångens figur) ─────────────────────────
    var COL = {
        grid: '#d8cfbd', axis: '#1f2530', dash: '#5b6472',
        track: 'rgba(15,22,32,0.22)',
        sin: '#2f6b34', cos: '#a8690a', sum: '#2563c9'
    };
    var MAX = 5, RAD = Math.PI / 180;

    function mount(el) {
        var state = { a: 3, b: 4, step: 1, showC: false };

        function langd() { return Math.hypot(state.a, state.b); }
        // v mellan −90° och 270°: tan⁻¹(b/a), plus 180° när a < 0
        function vinkel() {
            if (Math.abs(state.a) < 1e-9) return state.b >= 0 ? 90 : -90;
            return Math.atan(state.b / state.a) / RAD + (state.a < 0 ? 180 : 0);
        }

        // ── DOM-skelett ───────────────────────────────────────────────────
        function ny(tag, cls, till) {
            var d = document.createElement(tag);
            if (cls) d.className = cls;
            if (till) till.appendChild(d);
            return d;
        }
        var card = ny('div', 'lab-graf-card lab-vis vis-stortext');
        ny('div', 'lab-graf-title', card).textContent = 'Två kurvor blir en';
        var stepsRow = ny('div', 'lab-vis-steps', card);
        var instr = ny('div', 'lab-vis-instr', card);
        var rad = ny('div', '', card);
        rad.style.cssText = 'display:flex;flex-wrap:wrap;gap:12px;justify-content:center;align-items:center;';

        var W1 = 270, H1 = 240, U = 16, OX = 130, OY = 122;
        var W2 = 340, H2 = 262, GX0 = 34, GX1 = 300, GY = 124, GU = 15;
        function X1(v) { return OX + v * U; }
        function Y1(v) { return OY - v * U; }
        function X2(g) { return GX0 + (GX1 - GX0) * g / 360; }
        function Y2(v) { return GY - v * GU; }

        function scen(w, h, bas, skala, aria) {
            var d = ny('div', 'lab-graf-scene lab-vis-scene', rad);
            d.style.cssText = 'flex:' + bas + ';margin:0;';
            var s = svgEl('svg', { viewBox: '0 0 ' + w + ' ' + h, width: w * skala, height: h * skala,
                'font-family': 'DM Sans, system-ui, sans-serif', role: 'img', 'aria-label': aria });
            s.classList.add('lab-graf-svg');
            s.style.cursor = 'default';
            d.appendChild(s);
            return s;
        }
        var svg1 = scen(W1, H1, '1 1 200px', 1.15,
            'Ett koordinatsystem med punkten (a, b), som går att dra. Sträckan från origo till punkten har längden c och bildar vinkeln v med den positiva x-axeln.');
        var svg2 = scen(W2, H2, '1.4 1 260px', 1.3,
            'Graferna till a sin x och b cos x och deras summa mellan 0° och 360°. Summan är alltid en sinuskurva.');

        var legend = ny('div', 'lab-vis-legend', card);
        var formelA = ny('div', 'lab-vis-formel', card);
        var formelB = ny('div', 'lab-vis-formel', card);
        var formelC = ny('div', 'lab-vis-formel', card);
        var note = ny('div', 'lab-vis-note', card);
        var actions = ny('div', 'lab-vis-actions', card);
        var controls = ny('div', 'lab-graf-controls', card);
        var foot = ny('div', 'lab-graf-foot', card);
        el.innerHTML = '';
        el.appendChild(card);

        // ── Steg ──────────────────────────────────────────────────────────
        var STEPS = ['1 · Summan', '2 · Punkten (a, b)', '3 · Vrid sträckan'];
        var INSTR = [
            'Dra punkten (<em>a</em>, <em>b</em>) eller reglagen. Den blå kurvan är summan av den gröna och den bruna. Kan den bli något annat än en sinuskurva?',
            'Sträckans längd är amplituden <em>c</em>, och dess vinkel mot den positiva <em>x</em>-axeln är <em>v</em>. Dra punkten till andra kvadranter och se vad som händer med <em>v</em>.',
            'Vrid sträckan ett varv utan att ändra längden. Kurvan flyttas i <em>x</em>-led, men amplituden är densamma.'
        ];
        var stepBtns = STEPS.map(function (t, i) {
            var b = ny('button', 'lab-vis-step', stepsRow);
            b.type = 'button';
            b.textContent = t;
            b.addEventListener('click', function () { stopp(); state.step = i + 1; update(); });
            return b;
        });

        function legendItem(color, html, dashed) {
            var span = ny('span', '', legend), sw = ny('span', 'swatch', span);
            sw.style.borderTopColor = color;
            if (dashed) sw.style.borderTopStyle = 'dashed';
            ny('span', '', span).innerHTML = html;
            return span;
        }
        legendItem(COL.sin, '<em>a</em> sin <em>x</em>');
        legendItem(COL.cos, '<em>b</em> cos <em>x</em>');
        legendItem(COL.sum, 'summan');
        var legC = legendItem(COL.axis, '<em>c</em> sin(<em>x</em> + <em>v</em>)', true);

        var cLabel = ny('label', 'lab-graf-check', actions);
        var cCb = ny('input', '', cLabel);
        cCb.type = 'checkbox';
        cCb.addEventListener('change', function () { state.showC = cCb.checked; update(); });
        ny('span', '', cLabel).innerHTML = 'Rita <em>c</em> sin(<em>x</em> + <em>v</em>)';
        var playBtn = ny('button', 'lab-btn', actions);
        playBtn.type = 'button';
        playBtn.addEventListener('click', function () { if (animId != null) { stopp(); update(); } else vrid(); });

        // ── Reglage ───────────────────────────────────────────────────────
        function makeRow(name) {
            var row = ny('div', 'lab-graf-row', controls), lbl = ny('label', 'lab-graf-lbl', row);
            ny('em', '', lbl).textContent = name;
            var slider = ny('input', 'lab-graf-slider', lbl), field = ny('input', 'lab-graf-num', row);
            slider.type = 'range';
            field.type = 'number';
            [slider, field].forEach(function (i) {
                i.min = -MAX; i.max = MAX; i.step = 1;
                i.setAttribute('aria-label', 'Värdet på ' + name);
            });
            slider.step = 'any';
            function sync(utom) {
                var pct = clampNum((state[name] + MAX) / (2 * MAX) * 100, 0, 100);
                if (utom !== slider) slider.value = state[name];
                if (utom !== field) field.value = fmt(state[name], 1).replace(',', '.');
                slider.style.background = 'linear-gradient(to right, ' + COL.sum + ' 0%, ' + COL.sum + ' ' + pct +
                    '%, ' + COL.track + ' ' + pct + '%, ' + COL.track + ' 100%)';
            }
            [slider, field].forEach(function (i) {
                i.addEventListener('input', function () {
                    var v = parseFloat(String(i.value).replace(',', '.'));
                    if (!isFinite(v)) return;
                    stopp();
                    state[name] = clampNum(Math.round(v), -MAX, MAX);
                    sync(i);
                    update();
                });
            });
            slider.addEventListener('change', function () { sync(); });
            field.addEventListener('blur', function () { sync(); });
            sync();
            return sync;
        }
        var syncA = makeRow('a'), syncB = makeRow('b');
        function syncAlla() { syncA(); syncB(); }

        var reset = ny('button', 'lab-graf-reset', foot);
        reset.type = 'button';
        reset.textContent = 'Återställ';
        reset.addEventListener('click', function () {
            stopp();
            state.a = 3; state.b = 4; state.step = 1; state.showC = cCb.checked = false;
            syncAlla();
            update();
        });

        // ── Vrid sträckan ett varv med samma längd (steg 3) ───────────────
        var animId = null, start = null;
        function stopp() {
            if (animId == null) return;
            cancelAnimationFrame(animId);
            animId = null;
            state.a = start[0]; state.b = start[1];
            syncAlla();
        }
        function vrid() {
            var c = langd(), v0 = Math.atan2(state.b, state.a), t0 = null;
            if (c < 0.5) return;
            start = [state.a, state.b];
            function ruta(ts) {
                if (t0 == null) t0 = ts;
                var p = (ts - t0) / 7000;
                if (p >= 1) { stopp(); update(); return; }
                state.a = c * Math.cos(v0 + p * 2 * Math.PI);
                state.b = c * Math.sin(v0 + p * 2 * Math.PI);
                syncAlla();
                animId = requestAnimationFrame(ruta);
                update();
            }
            animId = requestAnimationFrame(ruta);
            update();
        }

        // ── Dra punkten ───────────────────────────────────────────────────
        var drar = false;
        function flytta(e) {
            var r = svg1.getBoundingClientRect();
            state.a = clampNum(Math.round(((e.clientX - r.left) * W1 / r.width - OX) / U), -MAX, MAX);
            state.b = clampNum(Math.round((OY - (e.clientY - r.top) * H1 / r.height) / U), -MAX, MAX);
            syncAlla();
            update();
        }
        svg1.addEventListener('pointermove', function (e) { if (drar) flytta(e); });
        ['pointerup', 'pointercancel'].forEach(function (n) {
            svg1.addEventListener(n, function () { drar = false; });
        });

        // ── Ritning ───────────────────────────────────────────────────────
        function linje(s, x1, y1, x2, y2, col, w, dash) {
            var a = { x1: x1, y1: y1, x2: x2, y2: y2, stroke: col, 'stroke-width': w };
            if (dash) a['stroke-dasharray'] = dash;
            s.appendChild(svgEl('line', a));
        }
        function spets(s, x, y, dx, dy) {
            s.appendChild(svgEl('polygon', { fill: COL.axis, points: x + ',' + y + ' ' +
                (x - 9 * dx - 4 * dy) + ',' + (y - 9 * dy + 4 * dx) + ' ' + (x - 9 * dx + 4 * dy) + ',' + (y - 9 * dy - 4 * dx) }));
        }
        function text(s, x, y, parts, anchor, col) {
            s.appendChild(svgVarText({ x: x, y: y, 'font-size': 15, 'text-anchor': anchor || 'middle', fill: col || COL.axis }, parts));
        }
        function drawPunkt() {
            while (svg1.firstChild) svg1.removeChild(svg1.firstChild);
            var a = state.a, b = state.b, c = langd(), v = vinkel(), i;
            for (i = -MAX; i <= MAX; i++) {
                linje(svg1, X1(i), Y1(-MAX), X1(i), Y1(MAX), COL.grid, 1);
                linje(svg1, X1(-MAX), Y1(i), X1(MAX), Y1(i), COL.grid, 1);
            }
            linje(svg1, X1(-MAX) - 8, OY, X1(MAX) + 32, OY, COL.axis, 1.4);
            spets(svg1, X1(MAX) + 40, OY, 1, 0);
            linje(svg1, OX, Y1(-MAX) + 8, OX, 14, COL.axis, 1.4);
            spets(svg1, OX, 6, 0, -1);
            text(svg1, X1(MAX) + 36, OY - 9, ['*x']);
            var yv = a >= 0 && a < 2.6 && b > 3;
            text(svg1, OX + (yv ? -10 : 10), 16, ['*y'], yv ? 'end' : 'start');
            if (a && b) {
                linje(svg1, X1(a), Y1(b), X1(a), OY, COL.dash, 1.2, '4 3');
                linje(svg1, X1(a), Y1(b), OX, Y1(b), COL.dash, 1.2, '4 3');
            }
            linje(svg1, OX, OY, X1(a), Y1(b), COL.sum, 2.6);
            if (state.step >= 2 && c > 0.5) {
                var n = 40, d = '';
                for (i = 0; i <= n; i++) {
                    var g = v * i / n * RAD;
                    d += (i ? 'L' : 'M') + (OX + 22 * Math.cos(g)).toFixed(1) + ' ' + (OY - 22 * Math.sin(g)).toFixed(1);
                }
                svg1.appendChild(svgEl('path', { d: d, fill: 'none', stroke: COL.axis, 'stroke-width': 1.5 }));
                if (Math.abs(v) > 24 && (Math.abs(v) > 60 || c > 3.5)) {
                    var h = (v > 100 ? 45 : v / 2) * RAD;
                    text(svg1, OX + 35 * Math.cos(h), OY - 35 * Math.sin(h) + 5, ['*v']);
                }
                if (c > 2.5) {
                    // etiketten c får inte hamna på axeln eller den streckade linjen
                    var sida = v > 0 ? 1 : -1, r = v * RAD, m = Math.min(Math.abs(a), Math.abs(b));
                    var motStreck = a < 0 && b > 0 ? m === Math.abs(a) : m === Math.abs(b);
                    var av = m > 0.2 && (m < 1.6 || (m < 2.6 && motStreck)) ? 24 : 13;
                    text(svg1, OX + U * a * 0.6 - sida * av * Math.sin(r), OY - U * b * 0.6 - sida * av * Math.cos(r) + 5, ['*c'], 'middle', COL.sum);
                }
            }
            var ner = b < 0, nara = Math.abs(a) < 1.6;
            if (animId == null) text(svg1, X1(a) + (nara ? (a >= 0 ? 8 : -8) : 0), Y1(b) + (ner ? 21 : -10),
                ['(' + fmtDisp(a, 1) + ', ' + fmtDisp(b, 1) + ')'], nara ? (a >= 0 ? 'start' : 'end') : 'middle');
            svg1.appendChild(svgEl('circle', { cx: X1(a), cy: Y1(b), r: 5, fill: COL.sum }));
            var hit = svgEl('circle', { cx: X1(a), cy: Y1(b), r: 22, fill: 'rgba(0,0,0,0)' });
            hit.style.cursor = 'grab';
            hit.style.touchAction = 'none';
            hit.addEventListener('pointerdown', function (e) {
                stopp();
                drar = true;
                try { svg1.setPointerCapture(e.pointerId); } catch (err) { /* no-op */ }
                e.preventDefault();
            });
            svg1.appendChild(hit);
        }
        function kurva(f, col, w, dash) {
            var d = '', i;
            for (i = 0; i <= 180; i++) d += (i ? 'L' : 'M') + X2(2 * i).toFixed(1) + ' ' + Y2(f(2 * i * RAD)).toFixed(1);
            var a = { d: d, fill: 'none', stroke: col, 'stroke-width': w, 'stroke-linejoin': 'round' };
            if (dash) a['stroke-dasharray'] = dash;
            svg2.appendChild(svgEl('path', a));
        }
        function drawGraf() {
            while (svg2.firstChild) svg2.removeChild(svg2.firstChild);
            var a = state.a, b = state.b, c = langd(), v = vinkel() * RAD, bott = Y2(-7.3);
            [90, 180, 270, 360].forEach(function (g) {
                linje(svg2, X2(g), Y2(7.3), X2(g), bott, COL.grid, 1);
                text(svg2, X2(g), bott + 19, [g + '°']);
            });
            [5, -5].forEach(function (y) {
                linje(svg2, GX0 - 4, Y2(y), GX0 + 4, Y2(y), COL.axis, 1.4);
                text(svg2, GX0 - 8, Y2(y) + 5, [fmtDisp(y, 0)], 'end');
            });
            if (state.step >= 2 && c > 0.5) {
                [c, -c].forEach(function (y) {
                    linje(svg2, GX0, Y2(y), GX1 + 6, Y2(y), COL.dash, 1.3, '5 4');
                    text(svg2, GX1 + 11, Y2(y) + 5, y > 0 ? ['*c'] : ['−', '*c'], 'start', COL.sum);
                });
            }
            linje(svg2, GX0, GY, GX1 + 24, GY, COL.axis, 1.4);
            spets(svg2, GX1 + 32, GY, 1, 0);
            linje(svg2, GX0, bott, GX0, 12, COL.axis, 1.4);
            spets(svg2, GX0, 4, 0, -1);
            text(svg2, GX1 + 27, GY - 9, ['*x']);
            text(svg2, GX0 + 10, 17, ['*y'], 'start');
            kurva(function (x) { return a * Math.sin(x); }, COL.sin, 1.8);
            kurva(function (x) { return b * Math.cos(x); }, COL.cos, 1.8);
            kurva(function (x) { return a * Math.sin(x) + b * Math.cos(x); }, COL.sum, 3);
            if (state.step >= 2 && state.showC) kurva(function (x) { return c * Math.sin(x + v); }, COL.axis, 2, '7 6');
        }

        // ── Formler ───────────────────────────────────────────────────────
        function led(v, tex, forst) {
            if (!parseFloat(v.toFixed(1))) return '';
            var m = fmtTex(Math.abs(v), 1);
            return (v < 0 ? (forst ? '-' : ' - ') : (forst ? '' : ' + ')) + (m === '1' ? '' : m) + tex;
        }
        function kv(v) { return v < 0 ? '(' + fmtTex(v, 1) + ')^2' : fmtTex(v, 1) + '^2'; }
        function updateFormler() {
            var a = state.a, b = state.b, c = langd(), v = vinkel(), kvad = a * a + b * b;
            var forsta = led(a, '\\sin x', true);
            katexInto(formelA, 'y = ' + ((forsta + led(b, '\\cos x', !forsta)) || '0'));
            var visa = state.step >= 2 && c > 0.5;
            formelB.style.display = formelC.style.display = visa ? '' : 'none';
            note.style.display = visa && state.step === 2 && a < 0 ? '' : 'none';
            if (!visa) return;
            if (animId != null) {
                katexInto(formelB, 'c ' + chooseEq(c, 2) + ' ' + fmtTex(c, 2));
            } else {
                katexInto(formelB, 'c = \\sqrt{' + kv(a) + ' + ' + kv(b) + '} = \\sqrt{' + fmtTex(kvad, 0) + '} ' +
                    chooseEq(c, 2) + ' ' + fmtTex(c, 2));
            }
            katexInto(formelC, 'v ' + chooseEq(v, 1) + ' ' + fmtTex(v, 1) + '^\\circ');
            if (a < 0) {
                katexInto(note, '\\tan^{-1}\\left(\\dfrac{' + fmtTex(b, 1) + '}{' + fmtTex(a, 1) + '}\\right) ' +
                    chooseEq(v - 180, 1) + ' ' + fmtTex(v - 180, 1) + '^\\circ');
                note.insertAdjacentHTML('afterbegin', 'Räknaren ger ');
                note.insertAdjacentHTML('beforeend', '. Men <em>a</em> är negativ, så vi adderar 180°.');
            }
        }

        function update() {
            stepBtns.forEach(function (b, i) { b.classList.toggle('active', state.step === i + 1); });
            instr.innerHTML = INSTR[state.step - 1];
            actions.style.display = state.step >= 2 ? '' : 'none';
            playBtn.style.display = state.step === 3 ? '' : 'none';
            playBtn.textContent = animId != null ? 'Stoppa' : 'Vrid ett varv';
            legC.style.display = state.step >= 2 && state.showC ? '' : 'none';
            drawPunkt();
            drawGraf();
            updateFormler();
        }
        update();

        return { destroy: function () { if (animId != null) cancelAnimationFrame(animId); el.innerHTML = ''; } };
    }

    window.VISUALISERINGAR = window.VISUALISERINGAR || {};
    window.VISUALISERINGAR['ma4-1.14'] = { mount: mount };
})();
