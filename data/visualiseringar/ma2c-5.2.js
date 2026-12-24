/* ma2c-5.2.js, visualisering: "Logaritmen som exponent".
 * Hör till ma2c-5.2 (tiologaritmer), ma2c-5.3 (exponentialekvationer och
 * tiologaritmer) och ma2c-5.6 (logaritmer med andra baser). Varje avsnitt
 * visar bara de steg som hör dit (AVSNITT längst ned):
 *   5.2: Dra och läs av, Speglingen
 *   5.3: de två stegen ovan och Lös en ekvation (startar där)
 *   5.6: Dra och läs av, Speglingen och Andra baser (startar där)
 *
 * lg y svarar på frågan "vad ska 10 upphöjas till för att det ska bli y?".
 * Punkten P = (x; 10^x) dras längs den blå kurvan. Q har bytt plats på de
 * två talen, (10^x; x), och ligger på den gröna logaritmkurvan. P och Q är
 * spegelbilder i linjen y = x.
 *
 * Ren vanilla-JS + SVG. Kortet har klassen vis-stortext (se vis-smal.js).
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
    function fmtTex(v, decimals) { return fmt(v, decimals).replace(',', '{,}'); }
    // Fast antal decimaler (ingen trimning) — för koordinatpar/avläsningar
    // som ska hålla ett konsekvent antal decimaler medan man drar.
    function fmtFix(v, decimals) {
        var d = decimals == null ? 2 : decimals;
        var s = v.toFixed(d);
        if (parseFloat(s) === 0) return '0';
        return s.replace('.', ',');
    }
    function fmtFixTex(v, decimals) { return fmtFix(v, decimals).replace(',', '{,}'); }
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
    function katexInto(div, tex) {
        if (window.katex) {
            try { window.katex.render(tex, div, { throwOnError: false, displayMode: false }); return; }
            catch (e) { /* fall igenom */ }
        }
        div.textContent = tex.replace(/\{,\}/g, ',');
    }

    // ── Färger ──────────────────────────────────────────────────────────
    var COL = {
        grid: 'rgba(31,37,48,0.08)',
        axis: '#1f2530',
        tick: '#5b6472',
        curve: '#2563c9',    // exponentialkurvan a^x — blå
        log: '#4a7d3a',      // logaritmkurvan/spegelpunkten — grön
        accent: '#c8324a',   // mållinje / "utanför fönstret"-notis — röd
        dash: 'rgba(31,37,48,0.45)',
        track: 'rgba(15,22,32,0.22)'
    };

    // ── Bas-hjälpare (10 → "lg", annars log_a) ─────────────────────────────
    function logBase(x, a) { return a === 10 ? Math.log10(x) : Math.log(x) / Math.log(a); }
    function powBase(x, a) { return Math.pow(a, x); }
    function baseNumTex(a) { return fmt(a, 0); }
    function baseNumHtml(a) { return fmt(a, 0); }
    function baseApplyTex(a, argTex) {
        return a === 10 ? ('\\lg ' + argTex) : ('\\log_{' + baseNumTex(a) + '} ' + argTex);
    }
    function baseApplyHtml(a) {
        return a === 10 ? 'lg' : ('log<sub>' + baseNumHtml(a) + '</sub>');
    }
    function powExprTex(a, xTex) { return baseNumTex(a) + '^{' + xTex + '}'; }

    var uid = 0;

    function mount(el, avsnitt) {
        // ── Tillstånd ─────────────────────────────────────────────────────
        var X0_MIN = -1.3, X0_STEP = 0.05;
        var Y_VISIBLE_MAX = 10.2;
        function xMaxFor(a) { return logBase(Y_VISIBLE_MAX, a); }

        var state = { step: avsnitt.start, a: 10, x0: 0.7, showLog: false, visaSvar: false, trail: [] };

        // ── Geometri: kvadratiskt fönster så y = x verkligen blir diagonal ──
        var W = 400, H = 400, L = 14, R = 22, T = 24, B = 12;
        var PW = W - L - R, PH = H - T - B;                 // 364 × 364
        var XMIN = -1.5, XMAX = 10.5, YMIN = -1.5, YMAX = 10.5;
        function X(x) { return L + (x - XMIN) / (XMAX - XMIN) * PW; }
        function Y(y) { return T + (YMAX - y) / (YMAX - YMIN) * PH; }

        // ── DOM-skelett ───────────────────────────────────────────────────
        var card = document.createElement('div');
        card.className = 'lab-graf-card lab-vis vis-stortext';

        var title = document.createElement('div');
        title.className = 'lab-graf-title';
        title.textContent = 'Logaritmen som exponent';
        card.appendChild(title);

        var stepsRow = document.createElement('div');
        stepsRow.className = 'lab-vis-steps';
        card.appendChild(stepsRow);

        var instr = document.createElement('div');
        instr.className = 'lab-vis-instr';
        card.appendChild(instr);

        var baseRow = document.createElement('div');
        baseRow.className = 'lab-vis-steps';
        baseRow.style.marginTop = '-4px';
        card.appendChild(baseRow);

        var scene = document.createElement('div');
        scene.className = 'lab-graf-scene lab-vis-scene';
        card.appendChild(scene);

        var svg = svgEl('svg', {
            viewBox: '0 0 ' + W + ' ' + H,
            width: W, height: H,
            'font-family': 'DM Sans, system-ui, sans-serif',
            role: 'img',
            'aria-label': 'Koordinatsystem med kurvan y = 10 upphöjt till x (blå) och linjen y = x (streckad). ' +
                'Punkten P går att dra längs kurvan. Spegelpunkten Q är grön och ligger på andra sidan linjen.'
        });
        svg.classList.add('lab-graf-svg');
        svg.style.cursor = 'default';
        scene.appendChild(svg);

        var legend = document.createElement('div');
        legend.className = 'lab-vis-legend';
        card.appendChild(legend);

        var formelExp = document.createElement('div');
        formelExp.className = 'lab-vis-formel';
        formelExp.style.color = COL.curve;
        card.appendChild(formelExp);

        var formelLog = document.createElement('div');
        formelLog.className = 'lab-vis-formel';
        formelLog.style.color = COL.log;
        card.appendChild(formelLog);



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

        // ── Steg-knappar ──────────────────────────────────────────────────
        var ALLA_STEG = [
            { n: 1, label: 'Dra och läs av' },
            { n: 2, label: 'Speglingen' },
            { n: 3, label: 'Lös en ekvation' },
            { n: 4, label: 'Andra baser' }
        ];
        var STEPS = ALLA_STEG.filter(function (s) { return avsnitt.steg.indexOf(s.n) >= 0; });
        var INSTR = {
            1: 'Vad ska 10 upphöjas till för att det ska bli 2? Dra punkten <em>P</em> längs den blå ' +
               'kurvan tills <span style="white-space:nowrap"><em>y</em>-värdet</span> är 2 och läs av <span style="white-space:nowrap"><em>x</em>-värdet</span>. Det är lg 2.',
            2: 'Punkten <em>Q</em> har samma två tal som <em>P</em>, men i omvänd ordning. Dra <em>P</em> ' +
               'och se vilken kurva <em>Q</em> följer. Kryssa sedan i rutan och jämför.',
            3: 'Lös ekvationen 10<sup><em>x</em></sup> = 5. Dra <em>P</em> till den röda linjen ' +
               '<span style="white-space:nowrap"><em>y</em> = 5</span> och läs av <span style="white-space:nowrap"><em>x</em>-värdet</span>.',
            4: 'Välj en bas <em>a</em> och dra <em>P</em>. Kurvorna <span style="white-space:nowrap"><em>y</em> = <em>a</em><sup><em>x</em></sup></span> ' +
               'och <span style="white-space:nowrap"><em>y</em> = log<sub><em>a</em></sub> <em>x</em></span> är spegelbilder för alla tre baserna.'
        };
        var stepBtns = [];
        STEPS.forEach(function (s) {
            var b = document.createElement('button');
            b.type = 'button';
            b.className = 'lab-vis-step';
            b.textContent = (stepBtns.length + 1) + ' · ' + s.label;
            b.addEventListener('click', function () {
                state.step = s.n;
                if (s.n !== 4 && state.a !== 10) setBase(10);
                update();
            });
            stepsRow.appendChild(b);
            stepBtns.push(b);
        });

        // ── Basväljare (steg 4) ──────────────────────────────────────────
        var BASES = [2, 3, 10];
        var baseBtns = [];
        BASES.forEach(function (av) {
            var b = document.createElement('button');
            b.type = 'button';
            b.className = 'lab-vis-step';
            b.innerHTML = '<em>a</em> = ' + baseNumHtml(av);
            b.addEventListener('click', function () { setBase(av); });
            baseRow.appendChild(b);
            baseBtns.push({ a: av, el: b });
        });

        // ── Legend (dynamisk text efter aktuell bas) ────────────────────────
        function legendItem(color, html) {
            var span = document.createElement('span');
            var sw = document.createElement('span');
            sw.className = 'swatch';
            sw.style.borderTopColor = color;
            span.appendChild(sw);
            var txt = document.createElement('span');
            txt.innerHTML = html;
            span.appendChild(txt);
            return { el: span, txt: txt };
        }
        var legExp = legendItem(COL.curve, '');
        var legLog = legendItem(COL.log, '');
        var legDiag = legendItem(COL.dash, '<em>y</em> = <em>x</em>');
        legend.appendChild(legExp.el);
        legend.appendChild(legLog.el);
        legend.appendChild(legDiag.el);
        function updateLegend() {
            legExp.txt.innerHTML = '<em>y</em> = ' + baseNumHtml(state.a) + '<sup><em>x</em></sup>';
            legLog.txt.innerHTML = '<em>y</em> = ' + baseApplyHtml(state.a) + ' <em>x</em>';
        }

        // ── Svarsknapp (steg 1: lg 2) ──────────────────────────────────────
        var revealBtn = document.createElement('button');
        revealBtn.type = 'button';
        revealBtn.className = 'lab-btn';
        revealBtn.textContent = 'Visa svaret';
        revealBtn.addEventListener('click', function () {
            state.visaSvar = !state.visaSvar;
            update();
        });
        actions.appendChild(revealBtn);

        // ── Kryssruta (steg 2: hela logaritmkurvan) ─────────────────────────
        var logLabel = document.createElement('label');
        logLabel.className = 'lab-graf-check';
        var logCb = document.createElement('input');
        logCb.type = 'checkbox';
        logCb.addEventListener('change', function () {
            state.showLog = logCb.checked;
            update();
        });
        logLabel.appendChild(logCb);
        var logTxt = document.createElement('span');
        logTxt.innerHTML = 'Visa hela logaritmkurvan';
        logLabel.appendChild(logTxt);
        actions.appendChild(logLabel);

        // ── Glidare: x (exponenten) ─────────────────────────────────────────
        var rowX0 = (function () {
            var row = document.createElement('div');
            row.className = 'lab-graf-row';
            var lbl = document.createElement('label');
            lbl.className = 'lab-graf-lbl';
            var em = document.createElement('em');
            em.textContent = 'x';
            lbl.appendChild(em);
            var slider = document.createElement('input');
            slider.type = 'range';
            slider.className = 'lab-graf-slider';
            slider.step = X0_STEP;
            slider.setAttribute('aria-label', 'Exponenten x');
            var field = document.createElement('input');
            field.type = 'number';
            field.className = 'lab-graf-num';
            field.step = X0_STEP;
            field.setAttribute('inputmode', 'decimal');
            field.setAttribute('aria-label', 'Exponenten x');
            var curMin = X0_MIN, curMax = xMaxFor(10);
            function paint() {
                var pct = clampNum((state.x0 - curMin) / (curMax - curMin) * 100, 0, 100);
                slider.style.background = 'linear-gradient(to right, ' + COL.curve + ' 0%, ' +
                    COL.curve + ' ' + pct + '%, ' + COL.track + ' ' + pct + '%, ' + COL.track + ' 100%)';
            }
            function apply(v, from) {
                if (!isFinite(v)) return;
                setX0(clampNum(v, curMin, curMax));
                if (from !== 'slider') slider.value = state.x0;
                if (from !== 'field') field.value = fmt(state.x0, 2).replace(',', '.');
                paint();
                update();
            }
            slider.addEventListener('input', function () { apply(parseFloat(slider.value), 'slider'); });
            field.addEventListener('input', function () { apply(parseFloat(String(field.value).replace(',', '.')), 'field'); });
            field.addEventListener('blur', function () {
                field.value = fmt(state.x0, 2).replace(',', '.');
            });
            lbl.appendChild(slider);
            row.appendChild(lbl);
            row.appendChild(field);
            controls.appendChild(row);
            return {
                setRange: function (min, max) {
                    curMin = min; curMax = max;
                    slider.min = min; slider.max = max;
                    field.min = min; field.max = max;
                },
                sync: function () {
                    slider.value = state.x0;
                    field.value = fmt(state.x0, 2).replace(',', '.');
                    paint();
                }
            };
        })();
        rowX0.setRange(X0_MIN, xMaxFor(10));
        rowX0.sync();

        // ── Bas- och x0-hantering ─────────────────────────────────────────
        var lastTrailX0 = null;
        function pushTrail() {
            if (lastTrailX0 != null && Math.abs(state.x0 - lastTrailX0) < 0.06) return;
            lastTrailX0 = state.x0;
            state.trail.push(state.x0);
            if (state.trail.length > 260) state.trail.shift();
        }
        function setX0(v) {
            state.x0 = Math.round(v / X0_STEP) * X0_STEP;
            pushTrail();
        }
        function setBase(av) {
            state.a = av;
            var newMax = xMaxFor(av);
            state.x0 = clampNum(state.x0, X0_MIN, newMax);
            rowX0.setRange(X0_MIN, newMax);
            rowX0.sync();
            state.trail = [];
            lastTrailX0 = null;
            update();
        }

        // ── Återställ ─────────────────────────────────────────────────────
        var reset = document.createElement('button');
        reset.type = 'button';
        reset.className = 'lab-graf-reset';
        reset.textContent = 'Återställ';
        reset.addEventListener('click', function () {
            state.step = avsnitt.start; state.a = 10; state.x0 = 0.7;
            state.showLog = false; state.visaSvar = false;
            state.trail = []; lastTrailX0 = null;
            logCb.checked = false;
            rowX0.setRange(X0_MIN, xMaxFor(10));
            rowX0.sync();
            update();
        });
        foot.appendChild(reset);

        // ── Dragning av punkten på kurvan ────────────────────────────────
        function toWorldX(clientX) {
            var r = svg.getBoundingClientRect();
            var px = (clientX - r.left) * W / r.width;
            return XMIN + (px - L) / PW * (XMAX - XMIN);
        }
        var dragging = false;
        svg.addEventListener('pointermove', function (e) {
            if (!dragging) return;
            var xw = toWorldX(e.clientX);
            setX0(clampNum(xw, X0_MIN, xMaxFor(state.a)));
            rowX0.sync();
            update();
        });
        function endDrag() { dragging = false; }
        svg.addEventListener('pointerup', endDrag);
        svg.addEventListener('pointercancel', endDrag);

        // ── Kurvbana (klippt via pad, riktig klippning sker med clipPath) ──
        function pathFor(fn, xFrom, xTo, N) {
            var d = '', down = false;
            for (var i = 0; i <= N; i++) {
                var xv = xFrom + (xTo - xFrom) * i / N;
                var yv = fn(xv);
                if (isFinite(yv) && yv <= YMAX + 2 && yv >= YMIN - 2) {
                    d += (down ? 'L' : 'M') + X(xv).toFixed(1) + ' ' + Y(yv).toFixed(1) + ' ';
                    down = true;
                } else down = false;
            }
            return d;
        }

        // ── Rita scenen ───────────────────────────────────────────────────
        var clipId = 'lab-vis-clip-' + (uid++);
        function drawScene() {
            while (svg.firstChild) svg.removeChild(svg.firstChild);
            var a = state.a, x0 = state.x0, y0 = powBase(x0, a);
            var axisY = Y(0), axisX = X(0);
            var i;

            // Rutnät
            for (i = -1; i <= 10; i++) {
                svg.appendChild(svgEl('line', { x1: X(i), y1: T, x2: X(i), y2: T + PH, stroke: COL.grid, 'stroke-width': 1 }));
                svg.appendChild(svgEl('line', { x1: L, y1: Y(i), x2: L + PW, y2: Y(i), stroke: COL.grid, 'stroke-width': 1 }));
            }

            // Axlar med pilspetsar
            svg.appendChild(svgEl('line', { x1: L, y1: axisY, x2: L + PW + 6, y2: axisY, stroke: COL.axis, 'stroke-width': 1.6 }));
            svg.appendChild(svgEl('polygon', { points: (L + PW + 14) + ',' + axisY + ' ' + (L + PW + 4) + ',' + (axisY - 4.5) + ' ' + (L + PW + 4) + ',' + (axisY + 4.5), fill: COL.axis }));
            svg.appendChild(svgEl('line', { x1: axisX, y1: T + PH, x2: axisX, y2: T + 6, stroke: COL.axis, 'stroke-width': 1.6 }));
            svg.appendChild(svgEl('polygon', { points: axisX + ',' + (T - 4) + ' ' + (axisX - 4.5) + ',' + (T + 6) + ' ' + (axisX + 4.5) + ',' + (T + 6), fill: COL.axis }));
            svg.appendChild(svgVarText({ x: W - 5, y: axisY - 10, 'font-size': 16, 'text-anchor': 'end', fill: COL.axis }, ['*x']));
            svg.appendChild(svgVarText({ x: axisX - 12, y: T - 6, 'font-size': 16, 'text-anchor': 'end', fill: COL.axis }, ['*y']));

            // Skalvärden: jämna tal, så att de får plats i läsbar storlek
            for (i = 2; i <= 10; i += 2) {
                svg.appendChild(svgVarText(
                    { x: X(i), y: axisY + 19, 'font-size': 15, 'text-anchor': 'middle', fill: COL.tick },
                    [String(i)]));
                svg.appendChild(svgVarText(
                    { x: axisX - 7, y: Y(i) + 5, 'font-size': 15, 'text-anchor': 'end', fill: COL.tick },
                    [String(i)]));
            }

            // Klippram — allt datarelaterat innanför plotytan
            var defs = svgEl('defs');
            var cp = svgEl('clipPath', { id: clipId });
            cp.appendChild(svgEl('rect', { x: L, y: T, width: PW, height: PH }));
            defs.appendChild(cp);
            svg.appendChild(defs);
            var g = svgEl('g', { 'clip-path': 'url(#' + clipId + ')' });
            svg.appendChild(g);

            // Spegellinjen y = x (går exakt hörn till hörn — inget klipp behövs)
            g.appendChild(svgEl('line', {
                x1: X(XMIN), y1: Y(XMIN), x2: X(XMAX), y2: Y(XMAX),
                stroke: COL.dash, 'stroke-width': 1.4, 'stroke-dasharray': '7 5'
            }));
            g.appendChild(svgVarText(
                { x: X(8) - 9, y: Y(8) - 5, 'font-size': 15, 'text-anchor': 'end', fill: COL.tick },
                ['*y', ' = ', '*x']));

            // Exponentialkurvan a^x (blå)
            g.appendChild(svgEl('path', {
                d: pathFor(function (x) { return powBase(x, a); }, XMIN, XMAX, 320),
                fill: 'none', stroke: COL.curve, 'stroke-width': 2.4,
                'stroke-linejoin': 'round', 'stroke-linecap': 'round'
            }));

            // Logaritmkurvan log_a x (grön) — hela kurvan, steg 2+ (kryssruta)
            if (state.showLog) {
                g.appendChild(svgEl('path', {
                    d: pathFor(function (x) { return logBase(x, a); }, 0.005, XMAX, 320),
                    fill: 'none', stroke: COL.log, 'stroke-width': 2.4,
                    'stroke-linejoin': 'round', 'stroke-linecap': 'round'
                }));
            }

            // Spår av tidigare punkter (spegelpunkternas bana: logaritmkurvan
            // växer fram när man drar)
            state.trail.forEach(function (xt) {
                var yt = powBase(xt, a);
                g.appendChild(svgEl('circle', { cx: X(yt), cy: Y(xt), r: 2.4, fill: 'rgba(74,125,58,0.45)' }));
            });

            // Specialpunkter (endast steg 2, endast bas 10): (0,1)↔(1,0) och
            // (1,10)↔(10,1) — lg 1 = 0 och lg 10 = 1.
            if (state.step === 2 && a === 10) {
                g.appendChild(svgEl('circle', { cx: X(0), cy: Y(1), r: 3.6, fill: COL.curve }));
                g.appendChild(svgEl('circle', { cx: X(1), cy: Y(0), r: 3.6, fill: COL.log }));
                g.appendChild(svgEl('circle', { cx: X(1), cy: Y(10), r: 3.6, fill: COL.curve }));
                g.appendChild(svgEl('circle', { cx: X(10), cy: Y(1), r: 3.6, fill: COL.log }));
            }

            // Steg 3: mållinjen y = 5
            if (state.step === 3 && a === 10) {
                g.appendChild(svgEl('line', {
                    x1: L, y1: Y(5), x2: L + PW, y2: Y(5),
                    stroke: COL.accent, 'stroke-width': 1.6, 'stroke-dasharray': '6 4'
                }));
                g.appendChild(svgVarText(
                    { x: L + PW - 4, y: Y(5) - 8, 'font-size': 15, 'text-anchor': 'end', fill: COL.accent },
                    ['*y', ' = 5']));
            }

            // Droppa hjälplinjer till axlarna för aktuell punkt (svaga)
            var Px = X(x0), Py = Y(y0), Qx = X(y0), Qy = Y(x0);
            g.appendChild(svgEl('line', { x1: Px, y1: Py, x2: Px, y2: axisY, stroke: COL.dash, 'stroke-width': 1, 'stroke-dasharray': '3 3', opacity: 0.5 }));
            g.appendChild(svgEl('line', { x1: Px, y1: Py, x2: axisX, y2: Py, stroke: COL.dash, 'stroke-width': 1, 'stroke-dasharray': '3 3', opacity: 0.5 }));
            g.appendChild(svgEl('line', { x1: Qx, y1: Qy, x2: Qx, y2: axisY, stroke: COL.dash, 'stroke-width': 1, 'stroke-dasharray': '3 3', opacity: 0.5 }));
            g.appendChild(svgEl('line', { x1: Qx, y1: Qy, x2: axisX, y2: Qy, stroke: COL.dash, 'stroke-width': 1, 'stroke-dasharray': '3 3', opacity: 0.5 }));

            // Punkten P (på a^x, dragbar) och spegelpunkten Q (på log_a x)
            // P får sin bokstav till höger om den branta kurvan, Q ovanför den
            // flacka. Vid små x byter de sida så att de inte hamnar på axlarna.
            // Nära (1; 0) står Q under axeln, så att linjen y = x går fri.
            var hog = x0 > -0.12, naraEtt = hog && y0 < 1.5;
            var vidMal = state.step === 3 && Math.abs(y0 - 5) < 0.7;
            g.appendChild(svgEl('circle', { cx: Qx, cy: Qy, r: 5.4, fill: COL.log }));
            g.appendChild(svgVarText(
                { x: naraEtt ? Qx + 5 : (hog ? Qx - 4 : Qx + 11), y: naraEtt ? Qy + 20 : (hog ? Qy - 10 : Qy + 8), 'font-size': 16, 'text-anchor': 'start', fill: COL.log },
                ['*Q']));
            g.appendChild(svgEl('circle', { cx: Px, cy: Py, r: 5.4, fill: COL.curve }));
            g.appendChild(svgVarText(
                { x: hog ? Px + 10 : Px + 3, y: hog ? Py + (vidMal ? 24 : 7) : Py - 10, 'font-size': 16, 'text-anchor': hog ? 'start' : 'end', fill: COL.curve },
                ['*P']));

            var hitP = svgEl('circle', { cx: Px, cy: Py, r: 24, fill: 'rgba(0,0,0,0)' });
            hitP.style.cursor = 'grab';
            hitP.style.touchAction = 'none';
            hitP.addEventListener('pointerdown', function (e) {
                dragging = true;
                try { svg.setPointerCapture(e.pointerId); } catch (err) {}
                e.preventDefault();
            });
            svg.appendChild(hitP);
        }

        // ── Formler och texter ────────────────────────────────────────────
        function updateFormulas() {
            var a = state.a, x0 = state.x0, y0 = powBase(x0, a);
            // Exakta värden skrivs med likhetstecken: 10^1 = 10
            var exakt = Math.abs(y0 - Math.round(y0 * 100) / 100) < 1e-9;
            var rel = exakt ? ' = ' : ' \\approx ';
            var xT = exakt ? fmtTex(x0, 2) : fmtFixTex(x0, 2), yT = exakt ? fmtTex(y0, 2) : fmtFixTex(y0, 2);
            katexInto(formelExp, 'P: \\ ' + powExprTex(a, xT) + rel + yT);
            katexInto(formelLog, 'Q: \\ ' + baseApplyTex(a, yT) + rel + xT);

            if (state.step === 1) {
                note.innerHTML = state.visaSvar
                    ? 'lg 2 ≈ 0,30, eftersom 10<sup>0,30</sup> ≈ 2.'
                    : '';
            } else if (state.step === 2) {
                note.innerHTML = state.showLog
                    ? 'Den gröna kurvan är <em>y</em> = lg <em>x</em>. Kurvan <em>y</em> = 10<sup><em>x</em></sup> går genom ' +
                      '(0; 1) och (1; 10). Den gröna går genom (1; 0) och (10; 1), eftersom lg 1 = 0 och lg 10 = 1.'
                    : '';
            } else if (state.step === 3) {
                note.innerHTML = (Math.abs(y0 - 5) < 0.1
                    ? 'Lösningen är <span style="white-space:nowrap"><em>x</em> = lg 5 ≈ 0,70</span>. '
                    : '') +
                    'Ekvationen 10<sup><em>x</em></sup> = 53 går inte att lösa i den här bilden, eftersom 53 ligger långt ovanför. ' +
                    'Med logaritmer går det ändå: <span style="white-space:nowrap"><em>x</em> = lg 53 ≈ 1,72</span>.';
            } else if (state.step === 4) {
                note.innerHTML = 'Den gröna kurvan går genom (1; 0) för alla baser, eftersom <em>a</em><sup>0</sup> = 1. ' +
                    'Logaritmen med basen 10 skrivs lg.';
            }
        }

        // ── Visa/dölj per steg + omritning ────────────────────────────────
        function update() {
            stepBtns.forEach(function (b, i) { b.classList.toggle('active', state.step === STEPS[i].n); });
            baseBtns.forEach(function (o) { o.el.classList.toggle('active', o.a === state.a); });
            instr.innerHTML = INSTR[state.step];
            updateLegend();

            baseRow.style.display = state.step === 4 ? '' : 'none';
            revealBtn.style.display = state.step === 1 ? '' : 'none';
            revealBtn.textContent = state.visaSvar ? 'Dölj svaret' : 'Visa svaret';
            logLabel.style.display = (state.step === 2 || state.step === 4) ? '' : 'none';
            actions.style.display = state.step === 3 ? 'none' : '';


            drawScene();
            updateFormulas();
        }

        update();

        return {
            destroy: function () {
                el.innerHTML = '';
            }
        };
    }

    window.VISUALISERINGAR = window.VISUALISERINGAR || {};
    // Vilka steg som visas i vilket avsnitt, och vilket det startar på
    var AVSNITT = {
        'ma2c-5.2': { steg: [1, 2], start: 1 },
        'ma2c-5.3': { steg: [1, 2, 3], start: 3 },
        'ma2c-5.6': { steg: [1, 2, 4], start: 4 }
    };
    Object.keys(AVSNITT).forEach(function (id) {
        window.VISUALISERINGAR[id] = { mount: function (el) { return mount(el, AVSNITT[id]); } };
    });
})();
