/* ma2c-3.1.js — visualisering: "Samma parabel på tre sätt".
 *
 * Kärninsikt: faktorform, symmetrilinje/extrempunkt och allmän form är
 * SAMMA parabel — bara olika skrivsätt som avslöjar olika hemligheter
 * (nollställen, extrempunkt, y-skärning). Fyra draghandtag ("klädnader"):
 * de två nollställena x1/x2 (faktorform), extrempunkten (symmetrilinje)
 * och y-skärningen (allmän form). En a-glidare styr öppning/bredd.
 *
 * Beteckningar speglar teorigenomgångarna exakt:
 *   ma2c-3.1.md — allmän form y = ax² + bx + c, nollställen, symmetrilinje
 *                 x_s, extrempunkt, maximi-/minimipunkt ("glad/sur mun").
 *   ma2c-3.2.md — symmetrilinje = medelvärdet av nollställena,
 *                 extrempunkt via insättning av x_s i funktionen.
 *   ma2c-3.3.md — faktorform f(x) = k(x-x1)(x-x2).
 * Startläget är ma2c-3.1 Exempel 1: g(x) = -x²-2x+3 (nollställen -3 och 1,
 * extrempunkt (-1, 4), en maximipunkt, symmetrilinje x_s = -1).
 *
 * Internt tillstånd är alltid (a, b, c) — allmän form. Varje handtags drag
 * räknar om (a,b,c) så att just DEN egenskapen får det nya värdet medan
 * övriga hålls så konstanta som möjligt (se kommentarer vid varje
 * draghanterare). Härifrån härleds nollställen, symmetrilinje/extrempunkt
 * och faktorform varje uppdatering.
 *
 * Specialfall: nollställena kan smälta ihop till en dubbelrot (D ≈ 0) eller
 * saknas helt (D < 0) — då göms nollställe-handtagen och faktorformen visar
 * ett förklarande meddelande i stället för en ekvation.
 *
 * Ren vanilla-JS + SVG i Laborans-papperstemat (samma mönster som
 * ma3c-2.3.js och ma2c-2.1.js). API: window.VISUALISERINGAR['ma2c-3.1'] =
 * { mount }, registrerad även för ma2c-3.2 och ma2c-3.3.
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
        return s.replace('.', ',').replace('-', '−');
    }
    function fmtTex(v, decimals) { return fmt(v, decimals).replace(',', '{,}').replace('−', '-'); }
    function clampNum(v, lo, hi) { return Math.max(lo, Math.min(hi, v)); }
    function snap(v) { return Math.round(v / 0.25) * 0.25; }
    function isIntish(v) { return Math.abs(v - Math.round(v)) < 1e-6; }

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
    // Text med kursiv variabel + upprätt sifferindex (x_s) — baseline-shift.
    function svgSubText(attrs, italicMain, sub) {
        var el = svgEl('text', attrs);
        var t1 = svgEl('tspan', { 'font-style': 'italic' });
        t1.textContent = italicMain;
        el.appendChild(t1);
        var t2 = svgEl('tspan', { 'baseline-shift': '-4', 'font-size': 10 });
        t2.textContent = sub;
        el.appendChild(t2);
        return el;
    }
    function katexInto(div, tex) {
        if (window.katex) {
            try { window.katex.render(tex, div, { throwOnError: false, displayMode: false }); return; }
            catch (e) { /* fall igenom */ }
        }
        div.textContent = tex.replace(/\{,\}/g, ',');
    }

    // ── Färger ──────────────────────────────────────────────────────────
    var COL = {
        ink: '#1f2530',
        inkSoft: '#5b6472',
        grid: 'rgba(31,37,48,0.08)',
        axis: '#1f2530',
        tick: '#5b6472',
        dash: 'rgba(31,37,48,0.45)',
        track: 'rgba(15,22,32,0.22)',
        curve: '#2563c9',      // parabeln — blå som teorifigurernas kurva
        factor: '#3f8f5c',     // nollställen / faktorform — grön
        vertex: '#c8324a',     // extrempunkt / symmetrilinje — röd
        general: '#c1622c'     // y-skärning / allmän form — amber
    };
    var X_CLAMP = 7.5, Y_CLAMP = 9.25;
    var A_MIN = -3, A_MAX = 3, A_STEP = 0.25;

    function clampA(v) {
        if (Math.abs(v) < 0.25) return v < 0 ? -0.25 : 0.25;
        return Math.round(v / A_STEP) * A_STEP;
    }

    // ── Formeltext-hjälpare ────────────────────────────────────────────
    function coefTex(v) {
        var m = Math.abs(v);
        var mt = Math.abs(m - 1) < 1e-9 ? '' : fmtTex(m, 2);
        return (v < 0 ? '-' : '') + mt;
    }
    function termTex(coef, suffix, isFirst) {
        if (Math.abs(coef) < 1e-9) return '';
        var m = Math.abs(coef);
        var mt = (Math.abs(m - 1) < 1e-9 && suffix !== '') ? '' : fmtTex(m, 2);
        var body = mt + suffix;
        if (isFirst) return (coef < 0 ? '-' : '') + (body || '0');
        return (coef < 0 ? ' - ' : ' + ') + (body || '0');
    }
    function polyTex(a, b, c) {
        var s = termTex(a, 'x^2', true) + termTex(b, 'x', false) + termTex(c, '', false);
        return s || '0';
    }
    function factorTermTex(r) {
        if (Math.abs(r) < 1e-9) return '(x)';
        return r > 0 ? '(x-' + fmtTex(r, 2) + ')' : '(x+' + fmtTex(-r, 2) + ')';
    }
    function pairTex(x, y) {
        var sep = (isIntish(x) && isIntish(y)) ? ',\\ ' : ';\\ ';
        return '(' + fmtTex(x, 2) + sep + fmtTex(y, 2) + ')';
    }

    var uid = 0;

    function mount(el) {
        // ── Tillstånd: (a, b, c) är enda sanningskällan ────────────────
        // Startläge: ma2c-3.1 Exempel 1, g(x) = -x²-2x+3.
        var state = { a: -1, b: -2, c: 3, step: 1, active: 'factor' };

        function f(x) { return state.a * x * x + state.b * x + state.c; }
        function hOf() { return -state.b / (2 * state.a); }
        function kOf(h) { var hh = h == null ? hOf() : h; return state.a * hh * hh + state.b * hh + state.c; }
        function deriveRoots() {
            var a = state.a, b = state.b, c = state.c;
            var D = b * b - 4 * a * c;
            if (D < -1e-6) return { hasRoots: false, D: D };
            var sq = Math.sqrt(Math.max(D, 0));
            var r1 = (-b - sq) / (2 * a), r2 = (-b + sq) / (2 * a);
            var x1 = Math.min(r1, r2), x2 = Math.max(r1, r2);
            return { hasRoots: true, D: D, x1: x1, x2: x2, isDouble: Math.abs(x2 - x1) < 0.02 };
        }

        // ── Geometri ─────────────────────────────────────────────────
        var W = 560, H = 430, L = 48, R = 18, T = 20, B = 40;
        var PW = W - L - R, PH = H - T - B;
        var XMIN = -8, XMAX = 8, YMIN = -10, YMAX = 10;
        function X(x) { return L + (x - XMIN) / (XMAX - XMIN) * PW; }
        function Y(y) { return T + (YMAX - y) / (YMAX - YMIN) * PH; }
        var axisX = X(0), axisY = Y(0);

        // ── DOM-skelett ───────────────────────────────────────────────
        var card = document.createElement('div');
        card.className = 'lab-graf-card lab-vis vis-stortext';

        var title = document.createElement('div');
        title.className = 'lab-graf-title';
        title.textContent = 'Samma parabel på tre sätt';
        card.appendChild(title);

        var stepsRow = document.createElement('div');
        stepsRow.className = 'lab-vis-steps';
        card.appendChild(stepsRow);

        var instr = document.createElement('div');
        instr.className = 'lab-vis-instr';
        card.appendChild(instr);

        var scene = document.createElement('div');
        scene.className = 'lab-graf-scene lab-vis-scene';
        card.appendChild(scene);

        var svg = svgEl('svg', {
            viewBox: '0 0 ' + W + ' ' + H,
            width: W, height: H,
            'font-family': 'DM Sans, system-ui, sans-serif',
            role: 'img',
            'aria-label': 'Interaktiv graf: en parabel med fyra punkter som går att dra i: de två ' +
                'nollställena, extrempunkten och skärningen med y-axeln. Faktorformen, ' +
                'symmetrilinjen, extrempunkten och den allmänna formen ändras när parabeln ändras.'
        });
        svg.classList.add('lab-graf-svg');
        svg.style.cursor = 'default';
        svg.style.userSelect = 'none';
        scene.appendChild(svg);

        var legend = document.createElement('div');
        legend.className = 'lab-vis-legend';
        card.appendChild(legend);

        var formelFactor = document.createElement('div');
        formelFactor.className = 'lab-vis-formel';
        formelFactor.style.transition = 'opacity 0.2s';
        card.appendChild(formelFactor);

        var formelVertex = document.createElement('div');
        formelVertex.className = 'lab-vis-formel';
        formelVertex.style.transition = 'opacity 0.2s';
        card.appendChild(formelVertex);

        var formelGeneral = document.createElement('div');
        formelGeneral.className = 'lab-vis-formel';
        formelGeneral.style.transition = 'opacity 0.2s';
        card.appendChild(formelGeneral);

        var note = document.createElement('div');
        note.className = 'lab-vis-note';
        card.appendChild(note);

        var actions = document.createElement('div');
        actions.className = 'lab-vis-actions';
        card.appendChild(actions);

        var controls = document.createElement('div');
        controls.className = 'lab-graf-controls';
        card.appendChild(controls);

        var foot = document.createElement('div');
        foot.className = 'lab-graf-foot';
        card.appendChild(foot);

        el.innerHTML = '';
        el.appendChild(card);

        // ── Steg-knappar ──────────────────────────────────────────────
        var STEPS = [
            { n: 1, label: '1 · Nollställena', active: 'factor' },
            { n: 2, label: '2 · Extrempunkten', active: 'vertex' },
            { n: 3, label: '3 · Allmän form', active: 'general' }
        ];
        var INSTR = {
            1: 'Dra i de gröna punkterna på <span class="var-compound"><em>x</em>-axeln.</span> De är parabelns nollställen, ' +
               '<em>x</em>₁ och <em>x</em>₂. Det gröna uttrycket är funktionen i faktorform, och där syns ' +
               'nollställena. Hur flyttar sig symmetrilinjen när du drar i den ena punkten?',
            2: 'Dra i den röda punkten. Den är parabelns extrempunkt. Den streckade ' +
               'lodräta linjen är symmetrilinjen. Den går alltid genom extrempunkten, mitt ' +
               'emellan nollställena.',
            3: 'Dra i den orange punkten, där parabeln skär <span class="var-compound"><em>y</em>-axeln.</span> Vilken konstant i ' +
               'uttrycket ändras? Ändra sedan <em>a</em> med reglaget längst ned. Hur ser ' +
               'parabeln ut när <em>a</em> är positivt, och hur ser den ut när <em>a</em> är negativt?'
        };
        var stepBtns = [];
        STEPS.forEach(function (s) {
            var b = document.createElement('button');
            b.type = 'button';
            b.className = 'lab-vis-step';
            b.textContent = s.label;
            b.addEventListener('click', function () {
                state.step = s.n; state.active = s.active; update();
            });
            stepsRow.appendChild(b);
            stepBtns.push(b);
        });

        // ── Legend ────────────────────────────────────────────────────
        function legendItem(color, html) {
            var span = document.createElement('span');
            var sw = document.createElement('span');
            sw.className = 'swatch';
            sw.style.borderTopColor = color;
            span.appendChild(sw);
            var txt = document.createElement('span');
            txt.innerHTML = html;
            span.appendChild(txt);
            return span;
        }
        legend.appendChild(legendItem(COL.curve, 'parabeln'));
        legend.appendChild(legendItem(COL.factor, 'nollställen (<em>x</em>₁, <em>x</em>₂)'));
        legend.appendChild(legendItem(COL.vertex, 'extrempunkt och symmetrilinje'));
        legend.appendChild(legendItem(COL.general, 'skärning med <span class="var-compound"><em>y</em>-axeln</span> (<em>c</em>)'));

        // ── Exempelknappar ────────────────────────────────────────────
        var exDouble = document.createElement('button');
        exDouble.type = 'button';
        exDouble.className = 'lab-btn';
        exDouble.textContent = 'Exempel: ett nollställe';
        exDouble.addEventListener('click', function () {
            state.a = 1; state.b = -4; state.c = 4; state.active = 'factor';
            syncAll();
        });
        actions.appendChild(exDouble);

        var exNoRoots = document.createElement('button');
        exNoRoots.type = 'button';
        exNoRoots.className = 'lab-btn';
        exNoRoots.textContent = 'Exempel: inga nollställen';
        exNoRoots.addEventListener('click', function () {
            state.a = 1; state.b = 0; state.c = 4; state.active = 'factor';
            syncAll();
        });
        actions.appendChild(exNoRoots);

        // ── a-glidare (öppning/bredd) ─────────────────────────────────
        function makeRow(name, min, max, step, get, set) {
            var row = document.createElement('div');
            row.className = 'lab-graf-row';
            var lbl = document.createElement('label');
            lbl.className = 'lab-graf-lbl';
            var em = document.createElement('em');
            em.textContent = name;
            lbl.appendChild(em);
            var slider = document.createElement('input');
            slider.type = 'range';
            slider.className = 'lab-graf-slider';
            slider.min = min; slider.max = max; slider.step = step; slider.value = get();
            slider.setAttribute('aria-label', 'Värdet på ' + name);
            var field = document.createElement('input');
            field.type = 'number';
            field.className = 'lab-graf-num';
            field.style.width = '88px';
            field.min = min; field.max = max; field.step = step; field.value = get();
            field.setAttribute('inputmode', 'decimal');
            field.setAttribute('aria-label', 'Värdet på ' + name);
            var decimals = step < 1 ? 2 : 0;
            function paint() {
                var pct = clampNum((get() - min) / (max - min) * 100, 0, 100);
                slider.style.background = 'linear-gradient(to right, ' + COL.general + ' 0%, ' +
                    COL.general + ' ' + pct + '%, ' + COL.track + ' ' + pct + '%, ' + COL.track + ' 100%)';
            }
            function apply(v, from) {
                if (!isFinite(v)) return;
                set(clampNum(v, min, max));
                if (from !== 'slider') slider.value = get();
                if (from !== 'field') field.value = fmt(get(), decimals).replace(',', '.').replace('−', '-');
                paint();
                update();
            }
            slider.addEventListener('input', function () { apply(parseFloat(slider.value), 'slider'); });
            field.addEventListener('input', function () { apply(parseFloat(String(field.value).replace(',', '.')), 'field'); });
            field.addEventListener('blur', function () {
                field.value = fmt(get(), decimals).replace(',', '.').replace('−', '-');
            });
            paint();
            lbl.appendChild(slider);
            row.appendChild(lbl);
            row.appendChild(field);
            controls.appendChild(row);
            return {
                sync: function () {
                    slider.value = get();
                    field.value = fmt(get(), decimals).replace(',', '.').replace('−', '-');
                    paint();
                }
            };
        }
        // a-glidaren håller extrempunkten (h, k) fast och räknar om b, c —
        // parabeln blir brantare/flackare (eller byter max/min) utan att
        // extrempunkten flyttar sig.
        var rowA = makeRow('a', A_MIN, A_MAX, A_STEP,
            function () { return state.a; },
            function (v) {
                var h = hOf(), k = kOf(h);
                var newA = clampA(v);
                state.a = newA;
                state.b = -2 * newA * h;
                state.c = newA * h * h + k;
                state.active = 'general';
            });

        function syncAll() { rowA.sync(); update(); }

        // ── Återställ ─────────────────────────────────────────────────
        var reset = document.createElement('button');
        reset.type = 'button';
        reset.className = 'lab-graf-reset';
        reset.textContent = 'Återställ';
        reset.addEventListener('click', function () {
            state.a = -1; state.b = -2; state.c = 3; state.step = 1; state.active = 'factor';
            syncAll();
        });
        foot.appendChild(reset);

        // ── Dragning ──────────────────────────────────────────────────
        var dragging = null;    // null | 'root' | 'vertex' | 'yint'
        var dragFrozen = 0;     // den låsta nollstället vid rot-drag
        function toWorldX(clientX) {
            var r = svg.getBoundingClientRect();
            var px = (clientX - r.left) * W / r.width;
            return XMIN + (px - L) / PW * (XMAX - XMIN);
        }
        function toWorldY(clientY) {
            var r = svg.getBoundingClientRect();
            var py = (clientY - r.top) * H / r.height;
            return YMAX - (py - T) / PH * (YMAX - YMIN);
        }
        svg.addEventListener('pointermove', function (e) {
            if (!dragging) return;
            if (dragging === 'root') {
                var newRoot = clampNum(snap(toWorldX(e.clientX)), -X_CLAMP, X_CLAMP);
                state.b = -state.a * (newRoot + dragFrozen);
                state.c = state.a * newRoot * dragFrozen;
                state.active = 'factor';
            } else if (dragging === 'vertex') {
                var newH = clampNum(snap(toWorldX(e.clientX)), -X_CLAMP, X_CLAMP);
                var newK = clampNum(snap(toWorldY(e.clientY)), -Y_CLAMP, Y_CLAMP);
                state.b = -2 * state.a * newH;
                state.c = state.a * newH * newH + newK;
                state.active = 'vertex';
            } else if (dragging === 'yint') {
                var newC = clampNum(snap(toWorldY(e.clientY)), -Y_CLAMP, Y_CLAMP);
                state.c = newC;
                state.active = 'general';
            }
            update();
        });
        function endDrag() { dragging = null; }
        svg.addEventListener('pointerup', endDrag);
        svg.addEventListener('pointercancel', endDrag);

        function makeHandle(parent, cx, cy, color, mode, frozen) {
            parent.appendChild(svgEl('circle', { cx: cx, cy: cy, r: 5, fill: color }));
            var hit = svgEl('circle', { cx: cx, cy: cy, r: 16, fill: 'rgba(0,0,0,0)' });
            hit.style.cursor = 'grab';
            hit.addEventListener('pointerdown', function (e) {
                dragging = mode;
                if (frozen != null) dragFrozen = frozen;
                try { svg.setPointerCapture(e.pointerId); } catch (err) {}
                e.preventDefault();
            });
            parent.appendChild(hit);
        }

        // ── Rita scenen ───────────────────────────────────────────────
        var clipId = 'lab-vis-clip-' + (uid++);
        function drawScene(geo) {
            while (svg.firstChild) svg.removeChild(svg.firstChild);
            var a = state.a, b = state.b, c = state.c;
            var h = hOf(), k = kOf(h);
            var i;

            // Rutnät (varje heltal)
            for (i = XMIN; i <= XMAX; i++) {
                svg.appendChild(svgEl('line', { x1: X(i), y1: T, x2: X(i), y2: T + PH, stroke: COL.grid, 'stroke-width': 1 }));
            }
            for (i = YMIN; i <= YMAX; i++) {
                svg.appendChild(svgEl('line', { x1: L, y1: Y(i), x2: L + PW, y2: Y(i), stroke: COL.grid, 'stroke-width': 1 }));
            }

            // Axlar med pilspetsar
            svg.appendChild(svgEl('line', { x1: X(XMIN), y1: axisY, x2: X(XMAX) + 6, y2: axisY, stroke: COL.axis, 'stroke-width': 1.6 }));
            svg.appendChild(svgEl('polygon', { points: (X(XMAX) + 14) + ',' + axisY + ' ' + (X(XMAX) + 4) + ',' + (axisY - 4.5) + ' ' + (X(XMAX) + 4) + ',' + (axisY + 4.5), fill: COL.axis }));
            svg.appendChild(svgEl('line', { x1: axisX, y1: Y(YMIN), x2: axisX, y2: T + 6, stroke: COL.axis, 'stroke-width': 1.6 }));
            svg.appendChild(svgEl('polygon', { points: axisX + ',' + (T - 4) + ' ' + (axisX - 4.5) + ',' + (T + 6) + ' ' + (axisX + 4.5) + ',' + (T + 6), fill: COL.axis }));
            svg.appendChild(svgVarText({ x: W - 4, y: axisY + 17, 'font-size': 14.5, 'text-anchor': 'end', fill: COL.axis }, ['*x']));
            svg.appendChild(svgVarText({ x: axisX + 10, y: T + 4, 'font-size': 14.5, 'text-anchor': 'start', fill: COL.axis }, ['*y']));

            // Tick-etiketter (varannan enhet, aldrig ytterst vid pilarna,
            // och alltid utom en dynamisk handtagsposition)
            var skipX = [0, h];
            if (geo.hasRoots) { skipX.push(geo.x1, geo.x2); }
            var skipY = [0, k, c];
            function nearAny(v, arr, avst) {
                for (var j = 0; j < arr.length; j++) if (Math.abs(v - arr[j]) < avst) return true;
                return false;
            }
            for (i = -6; i <= 6; i += 2) {
                if (i === 0 || nearAny(i, skipX, 1.3)) continue;
                svg.appendChild(svgVarText(
                    { x: X(i), y: axisY + 16, 'font-size': 13, 'text-anchor': 'middle', fill: COL.tick, 'data-skala': 'x' },
                    [fmt(i, 0)]));
            }
            // Skalan på y-axeln byter sida när symmetrilinjen går strax till
            // vänster om axeln, och ett tal som grafen går genom göms
            var ySida = h < -0.1 && h > -2 ? 1 : -1;
            for (i = -8; i <= 8; i += 2) {
                if (i === 0 || nearAny(i, skipY, 0.9)) continue;
                if (Math.abs(f(ySida * 0.3) - i) < 0.9 || Math.abs(f(ySida * 0.6) - i) < 0.9 ||
                    Math.abs(f(ySida * 0.9) - i) < 0.9) continue;
                svg.appendChild(svgVarText(
                    { x: axisX + ySida * 8, y: Y(i) + 4.5, 'font-size': 13, 'text-anchor': ySida > 0 ? 'start' : 'end', fill: COL.tick, 'data-skala': 'y' },
                    [fmt(i, 0)]));
            }

            // Symmetrilinjen — alltid synlig, streckad, lodrät genom vertex
            svg.appendChild(svgEl('line', {
                x1: X(h), y1: T, x2: X(h), y2: T + PH,
                stroke: COL.vertex, 'stroke-width': 1.4, 'stroke-dasharray': '6 5', opacity: 0.75
            }));
            // Sidoval för etiketter nära symmetrilinjen: flytta åt den sida
            // som har MEST fri yta innan nästa hinder (y-axeln om den är
            // närmast, annars viewBox-kanten) — annars riskerar en etikett
            // nära x = 0 att hamna ovanpå y-axeln (den är alltid mitt i
            // fönstret, så "mot mitten" är samma sak som "mot axeln").
            function pickDir(px) {
                if (px < 0) return ((px - XMIN) > -px) ? -1 : 1;
                if (px > 0) return ((XMAX - px) > px) ? 1 : -1;
                return 1;
            }
            // Nära y-axeln står x_s i underkanten, fri från axelns y
            var symDir = pickDir(h);
            svg.appendChild(svgSubText(
                { x: X(h) + symDir * 9, y: Math.abs(h) < 1.2 ? T + PH - 6 : T + 15, 'font-size': 14, 'text-anchor': symDir > 0 ? 'start' : 'end', fill: COL.vertex },
                'x', 's'));

            // Klippram + parabeln (kan lämna fönstret vertikalt)
            var defs = svgEl('defs');
            var cp = svgEl('clipPath', { id: clipId });
            cp.appendChild(svgEl('rect', { x: L, y: T, width: PW, height: PH }));
            defs.appendChild(cp);
            svg.appendChild(defs);
            var g = svgEl('g', { 'clip-path': 'url(#' + clipId + ')' });
            svg.appendChild(g);
            var d = '', N = 240;
            for (i = 0; i <= N; i++) {
                var xv = XMIN + (XMAX - XMIN) * i / N;
                var yv = a * xv * xv + b * xv + c;
                d += (i === 0 ? 'M' : 'L') + X(xv).toFixed(1) + ' ' + Y(yv).toFixed(1) + ' ';
            }
            g.appendChild(svgEl('path', {
                d: d, fill: 'none', stroke: COL.curve, 'stroke-width': 2.4,
                'stroke-linejoin': 'round', 'stroke-linecap': 'round'
            }));

            // Nollställen (om de finns och ligger inom synligt intervall)
            // Nollställets tal står utanför parabeln, på den sida av x-axeln
            // där grafen inte går. Skulle det hamna på y-axeln byter det plats.
            function rotText(r, ut) {
                var under = a > 0;
                if (ut !== 0 && r * ut < 0 && Math.abs(r) < 2) { ut = -ut; under = !under; }
                svg.appendChild(svgVarText(
                    { x: X(r) + ut * 6, y: under ? axisY + 18 : axisY - 8, 'font-size': 14,
                      'text-anchor': ut < 0 ? 'end' : ut > 0 ? 'start' : 'middle', fill: COL.factor },
                    [fmt(r, 2)]));
            }
            if (geo.hasRoots) {
                var showX1 = Math.abs(geo.x1) <= X_CLAMP + 0.1;
                var showX2 = Math.abs(geo.x2) <= X_CLAMP + 0.1;
                if (geo.isDouble) {
                    if (showX1) {
                        makeHandle(svg, X(geo.x1), axisY, COL.factor, 'root', geo.x2);
                        rotText(geo.x1, geo.x1 < 0 ? -1 : 1);
                    }
                } else {
                    if (showX1) {
                        makeHandle(svg, X(geo.x1), axisY, COL.factor, 'root', geo.x2);
                        rotText(geo.x1, -1);
                    }
                    if (showX2) {
                        makeHandle(svg, X(geo.x2), axisY, COL.factor, 'root', geo.x1);
                        rotText(geo.x2, 1);
                    }
                }
            }

            // y-skärningen ritas FÖRE extrempunkten så att extrempunktens
            // handtag hamnar överst (mer kapabelt — fritt 2D-drag) i det
            // specialfall då de råkar sammanfalla (se nedan).
            var vertexOnAxis = Math.abs(h) < 0.05;   // vertex = y-skärning när b = 0
            makeHandle(svg, axisX, Y(c), COL.general, 'yint', null);
            if (!vertexOnAxis) {
                svg.appendChild(svgEl('text', {
                    x: axisX + 11, y: Y(c) + 4 + (a < 0 ? -5 : 5),
                    'font-size': 14, 'text-anchor': 'start', fill: COL.general
                })).textContent = '(0' + (isIntish(c) ? ', ' : '; ') + fmt(c, 2) + ')';
            }

            // Extrempunkten — vågrätt: sidan med mest fri yta (pickDir,
            // samma logik som symmetrilinje-etiketten ovan, se kommentar).
            // Lodrätt: eftersom hela kurvan ligger på ena sidan om k (aldrig
            // över en maximipunkt, aldrig under en minimipunkt) räcker en
            // liten marginal för att alltid vara fri från kurvan. Etiketten
            // hoppas över vid en dubbelrot (den sammanfaller då med
            // nollställe-etiketten "x (dubbelrot)") och vid en y-skärning
            // som sammanfaller med extrempunkten (etiketten "(0, c)" ovan
            // hoppades då redan över, så den här visas i stället).
            makeHandle(svg, X(h), Y(k), COL.vertex, 'vertex', null);
            if (!geo.isDouble) {
                var vertDir = pickDir(h);
                var vertDy = a < 0 ? -13 : 21;
                svg.appendChild(svgEl('text', {
                    x: X(h) + vertDir * 9, y: Y(k) + vertDy,
                    'font-size': 14, 'text-anchor': vertDir > 0 ? 'start' : 'end', fill: COL.vertex
                })).textContent = '(' + fmt(h, 2) + (isIntish(h) && isIntish(k) ? ', ' : '; ') + fmt(k, 2) + ')';
            }
        }

        // ── Formler och texter ────────────────────────────────────────
        function setActiveStyle(div, key) {
            var active = state.active === key;
            div.style.opacity = active ? '1' : '0.6';
        }
        function updateFormulas(geo) {
            var a = state.a, h = hOf(), k = kOf(h);

            formelFactor.style.color = COL.factor;
            setActiveStyle(formelFactor, 'factor');
            if (!geo.hasRoots) {
                formelFactor.innerHTML = 'Nollställen och faktorform saknas.';
            } else if (geo.isDouble) {
                katexInto(formelFactor, 'f(x) = k(x-x_1)^2 = ' + coefTex(a) + factorTermTex(geo.x1) + '^{2}');
            } else {
                katexInto(formelFactor, 'f(x) = k(x-x_1)(x-x_2) = ' + coefTex(a) + factorTermTex(geo.x1) + factorTermTex(geo.x2));
            }

            formelVertex.style.color = COL.vertex;
            setActiveStyle(formelVertex, 'vertex');
            katexInto(formelVertex,
                'x_s = ' + fmtTex(h, 2) + '\\qquad \\text{' + (a < 0 ? 'maximipunkt' : 'minimipunkt') + ' } ' + pairTex(h, k));

            formelGeneral.style.color = COL.general;
            setActiveStyle(formelGeneral, 'general');
            katexInto(formelGeneral, 'f(x) = ax^2+bx+c = ' + polyTex(state.a, state.b, state.c));

            // Note: symmetrilinjens samband med nollställena / dubbelrot / saknas
            if (geo.isDouble) {
                note.innerHTML = 'Funktionen har bara ett nollställe, ' +
                    '<span style="white-space:nowrap"><em>x</em> = ' + fmt(geo.x1, 2) +
                    '</span>. Där nuddar extrempunkten <span class="var-compound"><em>x</em>-axeln.</span>';
            } else if (geo.hasRoots) {
                note.innerHTML = 'Symmetrilinjen ligger mitt emellan nollställena: ' +
                    '<span style="white-space:nowrap"><em>x</em><sub>s</sub> = ' + fmt(h, 2) + '</span>.';
            } else {
                note.innerHTML = 'Symmetrilinjen kan bestämmas även utan nollställen: ' +
                    '<span style="white-space:nowrap"><em>x</em><sub>s</sub> = ' + fmt(h, 2) + '</span>.';
            }
        }

        // ── Master-uppdatering ──────────────────────────────────────────
        function update() {
            stepBtns.forEach(function (btn, i) { btn.classList.toggle('active', state.step === i + 1); });
            instr.innerHTML = INSTR[state.step];
            var geo = deriveRoots();
            drawScene(geo);
            updateFormulas(geo);
        }

        update();

        return {
            destroy: function () {
                el.innerHTML = '';
            }
        };
    }

    window.VISUALISERINGAR = window.VISUALISERINGAR || {};
    var api = { mount: mount };
    window.VISUALISERINGAR['ma2c-3.1'] = api;
    window.VISUALISERINGAR['ma2c-3.2'] = api;
    window.VISUALISERINGAR['ma2c-3.3'] = api;
})();
