/* ma2c-2.8.js: visualiseringen "Rotekvationens falska rot".
 * Hör till ma2c-2.8 (Rotekvationer).
 *
 * Ekvationen är genomgångens Exempel 2 och 3, x + 2√x − 8 = 0, omskriven
 * till 2√x = 8 − x. Kvadreringen ger x² − 20x + 64 = 0 med rötterna 4 och
 * 16, där 16 är en falsk rot.
 *
 *   1. Originalet: VL = 2√x (blå) och HL = 8 − x (grön), dragbar markör med
 *      avläsning. Kryssrutan visar den enda skärningspunkten.
 *   2. Kvadrera:   algebran, och VL² = 4x mot HL² = (8 − x)² i ett andra
 *      koordinatsystem. Nu finns två skärningspunkter.
 *   3. Prövningen: x = 4 och x = 16 sätts in i den ursprungliga ekvationen.
 *      I grafen syns att leden är 8 och −8 för x = 16.
 *
 * Scenerna är 420 breda, så att texten blir läsbar på mobilen. Talen under
 * x-axeln är märkta med data-skala (se vis-smal.js).
 *
 * Ren vanilla-JS + SVG i Laborans-papperstemat (samma mönster som ma3c-2.3).
 * API: window.VISUALISERINGAR['ma2c-2.8'] = { mount(el) → { destroy() } }.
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
    function fmtTex(v, decimals) { return fmt(v, decimals).replace(',', '{,}'); }
    function fmtDisp(v, decimals) { return fmt(v, decimals).replace('-', '−'); }
    function clampNum(v, lo, hi) { return Math.max(lo, Math.min(hi, v)); }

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
    function katexInto(div, tex, display) {
        if (window.katex) {
            try { window.katex.render(tex, div, { throwOnError: false, displayMode: !!display }); return; }
            catch (e) { /* fall igenom */ }
        }
        div.textContent = tex.replace(/\{,\}/g, ',');
    }

    // ── Färger ─────────────────────────────────────────────────────────
    var COL = {
        grid: 'rgba(31,37,48,0.08)',
        axis: '#1f2530',
        tick: '#5b6472',
        curve: '#2563c9',   // VL = 2√x, blå
        line: '#4a7d3a',    // HL = 8 − x, grön
        false: '#c8324a',   // falsk rot, röd
        dash: 'rgba(31,37,48,0.45)',
        track: 'rgba(15,22,32,0.22)'
    };

    var uid = 0;

    function mount(el) {
        // ── Tillstånd ─────────────────────────────────────────────────────
        var X_STEP = 0.1, X_LO = 0, X_HI = 18;
        var state = { step: 1, x: 10, showIntersections: false };
        var animId = null;

        function fVL(x) { return x >= 0 ? 2 * Math.sqrt(x) : NaN; }
        function fHL(x) { return 8 - x; }
        function fVL2(x) { return x >= 0 ? 4 * x : NaN; }
        function fHL2(x) { return (8 - x) * (8 - x); }
        var ROOT_TRUE = 4, ROOT_FALSE = 16;

        // ── Geometri: panel 1 (originalet) ─────────────────────────────────
        var W = 420, H = 336, L = 16, R = 18, T = 14, B = 14;
        var PW = W - L - R, PH = H - T - B;
        var XMIN = -1, XMAX = X_HI, YMIN = -11, YMAX = 11.5;
        function X(x) { return L + (x - XMIN) / (XMAX - XMIN) * PW; }
        function Y(y) { return T + (YMAX - y) / (YMAX - YMIN) * PH; }

        // ── Geometri: panel 2 (kvadrerat), samma x-axel ─────────────────────
        var H2 = 250, T2 = 14, B2 = 30;
        var PH2 = H2 - T2 - B2;
        var Y2MIN = 0, Y2MAX = 104;
        function Y2(y) { return T2 + (Y2MAX - y) / (Y2MAX - Y2MIN) * PH2; }

        // ── DOM-skelett ───────────────────────────────────────────────────
        var card = document.createElement('div');
        card.className = 'lab-graf-card lab-vis vis-stortext';

        var title = document.createElement('div');
        title.className = 'lab-graf-title';
        title.textContent = 'Rotekvationens falska rot';
        card.appendChild(title);

        var stepsRow = document.createElement('div');
        stepsRow.className = 'lab-vis-steps';
        card.appendChild(stepsRow);

        var instr = document.createElement('div');
        instr.className = 'lab-vis-instr';
        card.appendChild(instr);

        var eqLine = document.createElement('div');
        eqLine.className = 'lab-vis-formel';
        eqLine.style.fontSize = '15px';
        eqLine.style.color = 'var(--lab-ink)';
        card.appendChild(eqLine);
        katexInto(eqLine,
            '2\\sqrt{x} = 8-x', true);

        var scene = document.createElement('div');
        scene.className = 'lab-graf-scene lab-vis-scene';
        card.appendChild(scene);

        var svg = svgEl('svg', {
            viewBox: '0 0 ' + W + ' ' + H,
            width: W, height: H,
            'font-family': 'DM Sans, system-ui, sans-serif',
            role: 'img',
            'aria-label': 'Interaktiv graf: den blå kurvan VL = 2 roten ur x möter ' +
                'den gröna linjen HL = 8 minus x. Dra i markören för att flytta x ' +
                'och läsa av båda leden.'
        });
        svg.classList.add('lab-graf-svg');
        svg.style.cursor = 'default';
        scene.appendChild(svg);

        var legend = document.createElement('div');
        legend.className = 'lab-vis-legend';
        card.appendChild(legend);

        var formelVL = document.createElement('div');
        formelVL.className = 'lab-vis-formel';
        formelVL.style.color = COL.curve;
        card.appendChild(formelVL);

        var formelHL = document.createElement('div');
        formelHL.className = 'lab-vis-formel';
        formelHL.style.color = COL.line;
        card.appendChild(formelHL);

        var note = document.createElement('div');
        note.className = 'lab-vis-note';
        card.appendChild(note);

        var actions = document.createElement('div');
        actions.className = 'lab-vis-actions';
        card.appendChild(actions);

        var algebraWrap = document.createElement('div');
        algebraWrap.style.cssText = 'margin-top:4px; display:grid; gap:8px;';
        var algebraLines = [
            '(2\\sqrt{x})^2 = (8-x)^2',
            '4x = 64-16x+x^2',
            'x^2-20x+64=0',
            'x = 10 \\pm \\sqrt{10^2-64}',
            'x = 10 \\pm 6',
            '\\textcolor{#4a7d3a}{x_1 = 4} \\qquad \\textcolor{#c8324a}{x_2 = 16}'
        ];
        algebraLines.forEach(function (tex) {
            var d = document.createElement('div');
            d.className = 'lab-vis-formel';
            algebraWrap.appendChild(d);
            katexInto(d, tex, false);
        });

        var scene2Label = document.createElement('div');
        scene2Label.className = 'lab-vis-instr';
        scene2Label.style.marginTop = '10px';
        scene2Label.style.marginBottom = '4px';
        scene2Label.innerHTML = 'De kvadrerade leden:';
        card.appendChild(scene2Label);

        var scene2 = document.createElement('div');
        scene2.className = 'lab-graf-scene lab-vis-scene';
        card.appendChild(scene2);

        var svg2 = svgEl('svg', {
            viewBox: '0 0 ' + W + ' ' + H2,
            width: W, height: H2,
            'font-family': 'DM Sans, system-ui, sans-serif',
            role: 'img',
            'aria-label': 'Koordinatsystem med de kvadrerade leden: linjen VL i ' +
                'kvadrat lika med 4x möter parabeln HL i kvadrat lika med ' +
                'åtta minus x i kvadrat i två punkter, x lika med 4 och x lika med 16.'
        });
        svg2.classList.add('lab-graf-svg');
        svg2.style.cursor = 'default';
        scene2.appendChild(svg2);
        card.appendChild(algebraWrap);

        var provningWrap = document.createElement('div');
        provningWrap.style.cssText = 'display:flex; flex-wrap:wrap; gap:14px; margin-top:14px;';
        card.appendChild(provningWrap);

        function makeProvningCard(xVal, correct) {
            var c = document.createElement('div');
            c.style.cssText = 'flex:1 1 220px; border:1px solid rgba(31,37,48,0.18); ' +
                'border-left:4px solid ' + (correct ? COL.line : COL.false) + '; ' +
                'border-radius:8px; padding:12px 14px; background:' +
                (correct ? 'rgba(74,125,58,0.07)' : 'rgba(200,50,74,0.07)') + ';';
            var h = document.createElement('div');
            h.style.cssText = 'font-family:var(--lab-font-display); font-size:15px; ' +
                'margin-bottom:6px; color:var(--lab-ink); text-align:center;';
            h.innerHTML = 'Kontroll av <em style="font-style:italic">x</em> = ' + xVal;
            c.appendChild(h);
            var vlDiv = document.createElement('div');
            vlDiv.className = 'lab-vis-formel';
            vlDiv.style.fontSize = '14.5px';
            c.appendChild(vlDiv);
            var concl = document.createElement('div');
            concl.style.cssText = 'text-align:center; font-size:13.5px; font-weight:600; ' +
                'margin-top:6px; color:' + (correct ? COL.line : COL.false) + ';';
            concl.textContent = correct ? 'Det stämmer.' : 'Det stämmer inte. Falsk rot.';
            c.appendChild(concl);
            provningWrap.appendChild(c);
            return vlDiv;
        }
        var cardTrueVL = makeProvningCard(ROOT_TRUE, true);
        katexInto(cardTrueVL,
            '\\mathrm{VL} = 4+2\\sqrt{4}-8 = 0 = \\mathrm{HL}', true);
        var cardFalseVL = makeProvningCard(ROOT_FALSE, false);
        katexInto(cardFalseVL,
            '\\mathrm{VL} = 16+2\\sqrt{16}-8 = 16 \\neq \\mathrm{HL}', true);

        var controls = document.createElement('div');
        controls.className = 'lab-graf-controls';
        card.appendChild(controls);

        var foot = document.createElement('div');
        foot.className = 'lab-graf-foot';
        card.appendChild(foot);

        el.innerHTML = '';
        el.appendChild(card);

        // ── Steg-knappar ──────────────────────────────────────────────────
        var STEPS = [
            { n: 1, label: '1 · Originalet' },
            { n: 2, label: '2 · Kvadrera' },
            { n: 3, label: '3 · Prövningen' }
        ];
        var INSTR = {
            1: 'Vänstra ledet är den blå grafen och högra ledet den gröna. ' +
               'Dra i markören och jämför leden. För hur många värden på <em>x</em> är de lika?',
            2: 'Vi kvadrerar båda led. I det nedre koordinatsystemet står graferna till ' +
               'VL² och HL². De har två skärningspunkter i stället för en.',
            3: 'Vi sätter in båda rötterna i den ursprungliga ekvationen, ' +
               '<em>x</em> + 2√<em>x</em> − 8 = 0.'
        };
        var stepBtns = [];
        STEPS.forEach(function (s) {
            var b = document.createElement('button');
            b.type = 'button';
            b.className = 'lab-vis-step';
            b.textContent = s.label;
            b.addEventListener('click', function () {
                state.step = s.n;
                update();
            });
            stepsRow.appendChild(b);
            stepBtns.push(b);
        });

        // ── Legend ────────────────────────────────────────────────────────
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
        var legVL = legendItem(COL.curve, 'VL = 2√<em>x</em>');
        var legHL = legendItem(COL.line, 'HL = 8 − <em>x</em>');
        legend.appendChild(legVL);
        legend.appendChild(legHL);

        // ── Knappar/val i actions-raden ───────────────────────────────────
        var checkLabel = document.createElement('label');
        checkLabel.className = 'lab-graf-check';
        var checkCb = document.createElement('input');
        checkCb.type = 'checkbox';
        checkCb.addEventListener('change', function () {
            state.showIntersections = checkCb.checked;
            update();
        });
        checkLabel.appendChild(checkCb);
        var checkTxt = document.createElement('span');
        checkTxt.innerHTML = 'Visa skärningspunkten';
        checkLabel.appendChild(checkTxt);
        actions.appendChild(checkLabel);

        // ── Glidare (x) ───────────────────────────────────────────────────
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
            field.min = min; field.max = max; field.step = step; field.value = get();
            field.setAttribute('inputmode', 'decimal');
            field.setAttribute('aria-label', 'Värdet på ' + name);
            var decimals = step < 0.05 ? 2 : step < 1 ? 1 : 0;
            function paint() {
                var pct = clampNum((get() - min) / (max - min) * 100, 0, 100);
                slider.style.background = 'linear-gradient(to right, ' + COL.tick + ' 0%, ' +
                    COL.tick + ' ' + pct + '%, ' + COL.track + ' ' + pct + '%, ' + COL.track + ' 100%)';
            }
            function apply(v, from) {
                if (!isFinite(v)) return;
                set(clampNum(v, min, max));
                if (from !== 'slider') slider.value = get();
                if (from !== 'field') field.value = fmt(get(), decimals).replace(',', '.');
                paint();
                update();
            }
            slider.addEventListener('input', function () { apply(parseFloat(slider.value), 'slider'); });
            field.addEventListener('input', function () { apply(parseFloat(String(field.value).replace(',', '.')), 'field'); });
            field.addEventListener('blur', function () {
                field.value = fmt(get(), decimals).replace(',', '.');
            });
            paint();
            lbl.appendChild(slider);
            row.appendChild(lbl);
            row.appendChild(field);
            controls.appendChild(row);
            return {
                sync: function () {
                    slider.value = get();
                    field.value = fmt(get(), decimals).replace(',', '.');
                    paint();
                }
            };
        }
        var rowX = makeRow('x', X_LO, X_HI, X_STEP,
            function () { return state.x; },
            function (v) { state.x = Math.round(v / X_STEP) * X_STEP; });

        // ── Återställ ─────────────────────────────────────────────────────
        var reset = document.createElement('button');
        reset.type = 'button';
        reset.className = 'lab-graf-reset';
        reset.textContent = 'Återställ';
        reset.addEventListener('click', function () {
            state.step = 1; state.x = 10; state.showIntersections = false;
            checkCb.checked = false;
            rowX.sync();
            update();
        });
        foot.appendChild(reset);

        // ── Dragmarkör i panel 1 ──────────────────────────────────────────
        function toWorldX(clientX) {
            var r = svg.getBoundingClientRect();
            var px = (clientX - r.left) * W / r.width;
            return XMIN + (px - L) / PW * (XMAX - XMIN);
        }
        var dragging = false;
        function dragTo(clientX) {
            var xw = toWorldX(clientX);
            state.x = clampNum(Math.round(xw / X_STEP) * X_STEP, X_LO, X_HI);
            rowX.sync();
            update();
        }
        svg.addEventListener('pointerdown', function (e) {
            if (state.step !== 1) return;
            dragging = true;
            try { svg.setPointerCapture(e.pointerId); } catch (err) {}
            dragTo(e.clientX);
            e.preventDefault();
        });
        svg.addEventListener('pointermove', function (e) {
            if (!dragging) return;
            dragTo(e.clientX);
        });
        function endDrag() { dragging = false; }
        svg.addEventListener('pointerup', endDrag);
        svg.addEventListener('pointercancel', endDrag);

        // ── Rita panel 1 (originalet) ───────────────────────────────────────
        var clipId = 'lab-vis-clip-' + (uid++);
        function drawMain() {
            while (svg.firstChild) svg.removeChild(svg.firstChild);
            var x = state.x;
            var axisY = Y(0), axisX = X(0);
            var i;

            // Rutnät
            for (i = 0; i <= 18; i += 2) {
                svg.appendChild(svgEl('line', { x1: X(i), y1: T, x2: X(i), y2: T + PH, stroke: COL.grid, 'stroke-width': 1 }));
            }
            for (i = -10; i <= 10; i += 5) {
                if (i === 0) continue;
                svg.appendChild(svgEl('line', { x1: L, y1: Y(i), x2: L + PW, y2: Y(i), stroke: COL.grid, 'stroke-width': 1 }));
            }

            // Axlar med pilspetsar
            svg.appendChild(svgEl('line', { x1: L, y1: axisY, x2: L + PW + 6, y2: axisY, stroke: COL.axis, 'stroke-width': 1.6 }));
            svg.appendChild(svgEl('polygon', { points: (L + PW + 14) + ',' + axisY + ' ' + (L + PW + 4) + ',' + (axisY - 4.5) + ' ' + (L + PW + 4) + ',' + (axisY + 4.5), fill: COL.axis }));
            svg.appendChild(svgEl('line', { x1: axisX, y1: T + PH, x2: axisX, y2: 20, stroke: COL.axis, 'stroke-width': 1.6 }));
            svg.appendChild(svgEl('polygon', { points: axisX + ',10 ' + (axisX - 4.5) + ',20 ' + (axisX + 4.5) + ',20', fill: COL.axis }));
            svg.appendChild(svgVarText({ x: W - 4, y: axisY - 9, 'font-size': 16, 'text-anchor': 'end', fill: COL.axis }, ['*x']));
            svg.appendChild(svgVarText({ x: axisX + 10, y: 19, 'font-size': 16, 'text-anchor': 'start', fill: COL.axis }, ['*y']));

            // Talen på axlarna. Vid markören står värdet på x i stället
            var drag = state.step === 1, hoger = x > 14.5;
            for (i = 4; i <= 16; i += 4) {
                if (drag && (hoger ? i > x - 3.6 && i < x + 0.9 : i > x - 0.9 && i < x + 3.6)) continue;
                if (state.step === 3 && i === ROOT_FALSE) continue;
                svg.appendChild(svgVarText(
                    { x: X(i), y: axisY + 18, 'font-size': 15, 'text-anchor': 'middle', fill: COL.tick, 'data-skala': 'x1' },
                    [String(i)]));
            }
            for (i = -10; i <= 10; i += 5) {
                if (i === 0) continue;
                if (drag && x < 0.6 && Math.abs(i - fHL(x)) < 2.2) continue;
                svg.appendChild(svgVarText(
                    { x: axisX - 6, y: Y(i) + 5.4, 'font-size': 15, 'text-anchor': 'end', fill: COL.tick },
                    [fmtDisp(i, 0)]));
            }

            // Klippram
            var defs = svgEl('defs');
            var cp = svgEl('clipPath', { id: clipId });
            cp.appendChild(svgEl('rect', { x: L, y: T, width: PW, height: PH }));
            defs.appendChild(cp);
            svg.appendChild(defs);
            var g = svgEl('g', { 'clip-path': 'url(#' + clipId + ')' });
            svg.appendChild(g);

            // HL = 8 − x (grön, hela fönstret)
            g.appendChild(svgEl('line', {
                x1: X(XMIN), y1: Y(fHL(XMIN)), x2: X(XMAX), y2: Y(fHL(XMAX)),
                stroke: COL.line, 'stroke-width': 2.2
            }));

            // VL = 2√x (blå, bara x ≥ 0)
            var d = '', N = 220, xi;
            for (i = 0; i <= N; i++) {
                xi = 0 + (XMAX - 0) * i / N;
                var yv = fVL(xi);
                d += (i === 0 ? 'M' : 'L') + X(xi).toFixed(1) + ' ' + Y(yv).toFixed(1) + ' ';
            }
            g.appendChild(svgEl('path', {
                d: d, fill: 'none', stroke: COL.curve, 'stroke-width': 2.4,
                'stroke-linejoin': 'round', 'stroke-linecap': 'round'
            }));

            // Grafernas namn i fri yta
            svg.appendChild(svgVarText(
                { x: X(5.8), y: Y(8.4), 'font-size': 16, 'text-anchor': 'start', fill: COL.curve },
                ['VL = 2√', '*x']));
            svg.appendChild(svgVarText(
                { x: X(6), y: Y(-7), 'font-size': 16, 'text-anchor': 'start', fill: COL.line },
                ['HL = 8 − ', '*x']));

            // Skärningspunkten x = 4
            if (state.showIntersections || state.step > 1) {
                g.appendChild(svgEl('circle', { cx: X(ROOT_TRUE), cy: Y(fVL(ROOT_TRUE)), r: 5.5, fill: COL.axis }));
                svg.appendChild(svgVarText(
                    { x: X(5), y: Y(5.75), 'font-size': 16, 'text-anchor': 'start', fill: COL.axis },
                    ['*x', ' = 4']));
            }

            // Den falska roten x = 16: leden är 8 och −8
            if (state.step === 3) {
                var fx = X(ROOT_FALSE), fyVL = Y(fVL(ROOT_FALSE)), fyHL = Y(fHL(ROOT_FALSE));
                g.appendChild(svgEl('line', { x1: fx, y1: fyVL, x2: fx, y2: fyHL, stroke: COL.false, 'stroke-width': 1.6, 'stroke-dasharray': '5 4' }));
                g.appendChild(svgEl('circle', { cx: fx, cy: fyVL, r: 5.5, fill: COL.curve }));
                g.appendChild(svgEl('circle', { cx: fx, cy: fyHL, r: 5.5, fill: COL.line }));
                svg.appendChild(svgVarText(
                    { x: fx - 7, y: axisY + 18, 'font-size': 16, 'text-anchor': 'end', fill: COL.false },
                    ['*x', ' = 16']));
                svg.appendChild(svgVarText(
                    { x: fx - 7, y: Y(5.1), 'font-size': 16, 'text-anchor': 'end', fill: COL.curve },
                    ['VL = 8']));
                svg.appendChild(svgVarText(
                    { x: fx - 12, y: Y(-9.9), 'font-size': 16, 'text-anchor': 'end', fill: COL.line },
                    ['HL = −8']));
            }

            if (!drag) return;

            // Dragmarkör vid x
            var mx = X(x);
            svg.appendChild(svgEl('line', { x1: mx, y1: T, x2: mx, y2: T + PH, stroke: COL.dash, 'stroke-width': 1.2, 'stroke-dasharray': '5 4' }));
            var yVLpix = x >= 0 ? Y(fVL(x)) : null;
            var yHLpix = Y(fHL(x));
            if (yVLpix != null) {
                svg.appendChild(svgEl('circle', { cx: mx, cy: yVLpix, r: 4.5, fill: COL.curve }));
            }
            svg.appendChild(svgEl('circle', { cx: mx, cy: yHLpix, r: 4.5, fill: COL.line }));
            // Värdet på x bredvid markören, under axeln
            svg.appendChild(svgVarText(
                { x: hoger ? mx - 6 : mx + 6, y: axisY + 18, 'font-size': 16, 'text-anchor': hoger ? 'end' : 'start', fill: COL.axis, 'data-skala': 'x1', 'data-forst': '' },
                ['*x', ' = ' + fmtDisp(x, 1)]));

            // Handtag: hänger 14 px ovanför den högst belägna av VL-/HL-
            // punkten (i stället för ett fast tak-läge) så det aldrig
            // kolliderar med y-axelns topp-etiketter när x ligger nära
            // vänsterkanten (där VL är odefinierad och HL är litet).
            var handleY = clampNum(Math.min(yVLpix != null ? yVLpix : yHLpix, yHLpix) - 14, T + 8, T + PH - 8);
            var handle = svgEl('circle', { cx: mx, cy: handleY, r: 6, fill: COL.axis });
            svg.appendChild(handle);
            var hit = svgEl('circle', { cx: mx, cy: handleY, r: 16, fill: 'rgba(0,0,0,0)' });
            hit.style.cursor = 'grab';
            svg.appendChild(hit);
        }

        // ── Rita panel 2 (kvadrerat) ────────────────────────────────────────
        var clipId2 = 'lab-vis-clip-' + (uid++);
        function drawSquared() {
            while (svg2.firstChild) svg2.removeChild(svg2.firstChild);
            var axisY = Y2(0), axisX = X(0);
            var i;

            for (i = 0; i <= 18; i += 2) {
                svg2.appendChild(svgEl('line', { x1: X(i), y1: T2, x2: X(i), y2: T2 + PH2, stroke: COL.grid, 'stroke-width': 1 }));
            }
            for (i = 0; i <= 100; i += 20) {
                svg2.appendChild(svgEl('line', { x1: L, y1: Y2(i), x2: L + PW, y2: Y2(i), stroke: COL.grid, 'stroke-width': 1 }));
            }

            svg2.appendChild(svgEl('line', { x1: L, y1: axisY, x2: L + PW + 6, y2: axisY, stroke: COL.axis, 'stroke-width': 1.6 }));
            svg2.appendChild(svgEl('polygon', { points: (L + PW + 14) + ',' + axisY + ' ' + (L + PW + 4) + ',' + (axisY - 4.5) + ' ' + (L + PW + 4) + ',' + (axisY + 4.5), fill: COL.axis }));
            svg2.appendChild(svgEl('line', { x1: axisX, y1: T2 + PH2, x2: axisX, y2: 16, stroke: COL.axis, 'stroke-width': 1.6 }));
            svg2.appendChild(svgEl('polygon', { points: axisX + ',6 ' + (axisX - 4.5) + ',16 ' + (axisX + 4.5) + ',16', fill: COL.axis }));
            svg2.appendChild(svgVarText({ x: W - 4, y: axisY - 9, 'font-size': 16, 'text-anchor': 'end', fill: COL.axis }, ['*x']));
            svg2.appendChild(svgVarText({ x: axisX + 10, y: 17, 'font-size': 16, 'text-anchor': 'start', fill: COL.axis }, ['*y']));

            for (i = 4; i <= 16; i += 4) {
                svg2.appendChild(svgVarText(
                    { x: X(i), y: axisY + 18, 'font-size': 15, 'text-anchor': 'middle', fill: COL.tick, 'data-skala': 'x2' },
                    [String(i)]));
            }
            for (i = 20; i <= 80; i += 20) {
                svg2.appendChild(svgVarText(
                    { x: axisX - 6, y: Y2(i) + 5.4, 'font-size': 15, 'text-anchor': 'end', fill: COL.tick },
                    [String(i)]));
            }

            var defs = svgEl('defs');
            var cp = svgEl('clipPath', { id: clipId2 });
            cp.appendChild(svgEl('rect', { x: L, y: T2, width: PW, height: PH2 }));
            defs.appendChild(cp);
            svg2.appendChild(defs);
            var g = svgEl('g', { 'clip-path': 'url(#' + clipId2 + ')' });
            svg2.appendChild(g);

            // HL² = (8 − x)², grön parabel
            var d2 = '', N = 220, xi, i2;
            for (i2 = 0; i2 <= N; i2++) {
                xi = 0 + (XMAX - 0) * i2 / N;
                d2 += (i2 === 0 ? 'M' : 'L') + X(xi).toFixed(1) + ' ' + Y2(fHL2(xi)).toFixed(1) + ' ';
            }
            g.appendChild(svgEl('path', {
                d: d2, fill: 'none', stroke: COL.line, 'stroke-width': 2.4,
                'stroke-linejoin': 'round', 'stroke-linecap': 'round'
            }));

            // VL² = 4x, blå linje
            g.appendChild(svgEl('line', {
                x1: X(0), y1: Y2(fVL2(0)), x2: X(18), y2: Y2(fVL2(18)),
                stroke: COL.curve, 'stroke-width': 2.2
            }));

            svg2.appendChild(svgVarText(
                { x: X(11.6), y: Y2(54), 'font-size': 16, 'text-anchor': 'end', fill: COL.curve },
                ['VL² = 4', '*x']));
            svg2.appendChild(svgVarText(
                { x: X(1.2), y: Y2(69), 'font-size': 16, 'text-anchor': 'start', fill: COL.line },
                ['HL² = (8 − ', '*x', ')²']));

            // Skärning 1: x = 4, som i originalet
            g.appendChild(svgEl('circle', { cx: X(ROOT_TRUE), cy: Y2(fVL2(ROOT_TRUE)), r: 5.5, fill: COL.axis }));
            svg2.appendChild(svgVarText(
                { x: X(0.35), y: Y2(18), 'font-size': 16, 'text-anchor': 'start', fill: COL.axis },
                ['*x', ' = 4']));

            // Skärning 2: falsk rot (röd, pulserande ring)
            var t2x = X(ROOT_FALSE), t2y = Y2(fVL2(ROOT_FALSE));
            g.appendChild(svgEl('circle', { cx: t2x, cy: t2y, r: 5, fill: COL.false }));
            var ring = svgEl('circle', { cx: t2x, cy: t2y, r: 6, fill: 'none', stroke: COL.false, 'stroke-width': 2.2, opacity: 0.85 });
            var animR = svgEl('animate', { attributeName: 'r', values: '6;14;6', dur: '1.6s', repeatCount: 'indefinite' });
            var animO = svgEl('animate', { attributeName: 'opacity', values: '0.85;0.05;0.85', dur: '1.6s', repeatCount: 'indefinite' });
            ring.appendChild(animR);
            ring.appendChild(animO);
            g.appendChild(ring);
            svg2.appendChild(svgVarText(
                { x: t2x - 12, y: Y2(76), 'font-size': 16, 'text-anchor': 'end', fill: COL.false },
                ['*x', ' = 16, falsk rot']));
        }

        // ── Formler och texter ────────────────────────────────────────────
        function updateFormulas() {
            var x = state.x;
            var xT = fmtTex(x, 1);
            if (state.step === 1) {
                katexInto(formelVL, '\\mathrm{VL} = 2\\sqrt{x} = 2\\sqrt{' + xT + '} ' + (Number.isInteger(+fVL(x).toFixed(9)) ? '= ' : '\\approx ') + fmtTex(fVL(x), 2));
                katexInto(formelHL, '\\mathrm{HL} = 8-x = 8-' + xT + ' = ' + fmtTex(fHL(x), 2));
            } else {
                formelVL.textContent = '';
                formelHL.textContent = '';
            }

            if (state.step === 1) {
                note.innerHTML = state.showIntersections
                    ? 'Graferna har en enda skärningspunkt. Ekvationen har lösningen <em>x</em> = 4.'
                    : '';
            } else if (state.step === 2) {
                note.innerHTML = '';
            } else {
                note.innerHTML = 'För <em>x</em> = 16 är leden 8 och −8. De är olika, men de har samma ' +
                    'kvadrat, 64. Därför är <em>x</em> = 16 en rot till den kvadrerade ekvationen men ' +
                    'inte till den ursprungliga.';
            }
        }

        // ── Visa/dölj per steg + omritning ────────────────────────────────
        function update() {
            stepBtns.forEach(function (b, i) {
                b.classList.toggle('active', state.step === i + 1);
            });
            instr.innerHTML = INSTR[state.step];

            checkLabel.style.display = state.step === 1 ? '' : 'none';
            formelVL.style.display = state.step === 1 ? '' : 'none';
            formelHL.style.display = state.step === 1 ? '' : 'none';
            actions.style.display = state.step === 1 ? '' : 'none';
            controls.style.display = state.step === 1 ? '' : 'none';

            var showSquaredStuff = state.step === 2;
            algebraWrap.style.display = showSquaredStuff ? 'grid' : 'none';
            scene2Label.style.display = showSquaredStuff ? '' : 'none';
            scene2.style.display = showSquaredStuff ? '' : 'none';

            provningWrap.style.display = state.step === 3 ? '' : 'none';

            drawMain();
            if (showSquaredStuff) drawSquared();
            updateFormulas();
        }

        update();

        return {
            destroy: function () {
                if (animId != null) { cancelAnimationFrame(animId); animId = null; }
                el.innerHTML = '';
            }
        };
    }

    window.VISUALISERINGAR = window.VISUALISERINGAR || {};
    var api = { mount: mount };
    window.VISUALISERINGAR['ma2c-2.8'] = api;
})();
