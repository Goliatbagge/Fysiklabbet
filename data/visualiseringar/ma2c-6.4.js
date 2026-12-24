/* ma2c-6.4.js — visualisering: "Standardavvikelsen i handen" (hör till
 * ma2c-6.4, Standardavvikelse).
 *
 * Standardavvikelsen bygger på värdenas avvikelser från medelvärdet, och
 * alla värden räknas med. Variationsbredden ser bara på de två yttersta.
 *
 * Formeln är den i data/teori/ma2c-6.4.md (totalundersökning, delar med n):
 *     σ = sqrt( ((x_1-x̄)² + … + (x_n-x̄)²) / n )
 * Stickprovets formel (n - 1) nämns i noten till steg 2.
 *
 * Fyra steg:
 *   1. Dra i punkterna: tallinje 0–20, medelvärde (triangel), band x̄ ± σ
 *      och en kvadrat per punkt med sidan |avvikelse| (i mindre skala).
 *   2. Formeln med de aktuella talen.
 *   3. Flytta ett värde till 20: σ ändras, variationsbredden gör det inte.
 *   4. Två datamängder med samma medelvärde och variationsbredd, olika σ.
 *
 * Kortet har klassen vis-stortext (se vis-smal.js).
 *
 * Ren vanilla-JS + SVG i Laborans-papperstemat (samma mönster som
 * ma2c-6.2.js / ma2c-6.6.js / ma3c-2.3.js).
 * API: window.VISUALISERINGAR['ma2c-6.4'] = { mount(el) -> { destroy() } }.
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
    function fmtDelta(v, decimals) {
        var d = decimals == null ? 2 : decimals;
        var rounded = parseFloat(v.toFixed(d));
        if (rounded === 0) return '0';
        return (rounded > 0 ? '+' : '−') + fmt(Math.abs(rounded), d);
    }
    function clampNum(v, lo, hi) { return Math.max(lo, Math.min(hi, v)); }

    var SVGNS = 'http://www.w3.org/2000/svg';
    function svgEl(name, attrs) {
        var el = document.createElementNS(SVGNS, name);
        if (attrs) for (var k in attrs) el.setAttribute(k, attrs[k]);
        return el;
    }
    function svgText(attrs, str) {
        var t = svgEl('text', attrs);
        t.textContent = str;
        return t;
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
        axis: '#1f2530',
        tick: '#5b6472',
        dot: '#2563c9',         // datapunkter
        mean: '#c8324a',        // medelvärdesmarkör (triangel), accentröd
        bandFill: 'rgba(37,99,201,0.10)',   // x̄ ± σ-bandet, samma familj som dot
        square: '#c8324a',      // avvikelsens kvadrat — samma röd som medelvärdet/summan
        squareFill: 'rgba(200,50,74,0.16)',
        dash: 'rgba(31,37,48,0.35)'
    };

    // ── Statistik ───────────────────────────────────────────────────────
    // σ = kvadratroten ur medelvärdet av de kvadrerade avvikelserna
    // (totalundersökning: delar med n).
    function computeStats(values) {
        var n = values.length, i, sum = 0;
        for (i = 0; i < n; i++) sum += values[i];
        var mean = sum / n;
        var ss = 0;
        for (i = 0; i < n; i++) { var d = values[i] - mean; ss += d * d; }
        var variance = ss / n;
        var sigma = Math.sqrt(variance);
        var sorted = values.slice().sort(function (a, b) { return a - b; });
        return {
            n: n, mean: mean, ss: ss, variance: variance, sigma: sigma,
            min: sorted[0], max: sorted[n - 1], range: sorted[n - 1] - sorted[0],
            sorted: sorted
        };
    }

    // ── Startdata ───────────────────────────────────────────────────────
    // 8 mätvärden 0–20, medelvärde exakt 10. Max ligger redan vid 20, så
    // steg 3:s uppdrag ("dra en mellanpunkt till 20") sväller σ utan att
    // röra variationsbredden (den bestäms redan av 3 och 20).
    var BASE_MAIN = [3, 5, 8, 9, 10, 11, 14, 20];
    // Steg 4: samma medelvärde (10) och samma variationsbredd (0–20), men
    // olika spridning. A är samlad kring mitten med två ytterpunkter,
    // B är jämnt utspridd över hela intervallet (σ verifierat olika:
    // A ≈ 5,05, B ≈ 6,44).
    var DATA_A = [0, 9, 9, 10, 10, 11, 11, 20];
    var DATA_B = [0, 3, 6, 9, 11, 14, 17, 20];

    function mount(el) {
        // ── Tillstånd ───────────────────────────────────────────────────
        var state = { step: 1 };
        var pointsMain = BASE_MAIN.map(function (v, i) { return { id: 'm' + i, value: v }; });
        var pointsA = DATA_A.map(function (v, i) { return { id: 'a' + i, value: v }; });
        var pointsB = DATA_B.map(function (v, i) { return { id: 'b' + i, value: v }; });
        var baseline = null;    // {mean, sigma, range} — satt när steg 3 öppnas
        var dragState = null;   // {key: 'main'|'A'|'B', idx}

        function valuesOf(points) { return points.map(function (p) { return p.value; }); }
        function setBaseline() {
            var st = computeStats(valuesOf(pointsMain));
            baseline = { mean: st.mean, sigma: st.sigma, range: st.range };
        }

        // ── Delad geometri (0–20 mappat likadant i alla scener) ───────────
        var mainCfg = {
            W: 560, H: 252, L: 34, R: 34,
            meanTip: 22, meanBase: 10, bandTop: 28,
            dotBase: 96, dotStep: 10, dotR: 5, hitR: 15,
            axisY: 104, tickLabelY: 126, fontTick: 13,
            sqTop: 140, sqScale: 6
        };
        mainCfg.PW = mainCfg.W - mainCfg.L - mainCfg.R;
        var miniCfg = {
            W: 560, H: 126, L: 34, R: 34,
            meanTip: 20, meanBase: 8, bandTop: 26,
            dotBase: 90, dotStep: 10, dotR: 5, hitR: 15,
            axisY: 98, tickLabelY: 120, fontTick: 13
        };
        miniCfg.PW = miniCfg.W - miniCfg.L - miniCfg.R;

        function X(cfg, v) { return cfg.L + v / 20 * cfg.PW; }
        function xToValue(svg, clientX, cfg) {
            var r = svg.getBoundingClientRect();
            var px = (clientX - r.left) * cfg.W / r.width;
            var v = (px - cfg.L) / cfg.PW * 20;
            return clampNum(Math.round(v / 0.5) * 0.5, 0, 20);
        }
        function levelsOf(points) {
            var groups = {}, levels = {};
            points.forEach(function (p) {
                var key = p.value.toFixed(1);
                if (!groups[key]) groups[key] = 0;
                levels[p.id] = groups[key];
                groups[key]++;
            });
            return levels;
        }

        // ── DOM-skelett ───────────────────────────────────────────────────
        var card = document.createElement('div');
        card.className = 'lab-graf-card lab-vis vis-stortext';

        var title = document.createElement('div');
        title.className = 'lab-graf-title';
        title.textContent = 'Standardavvikelsen i handen';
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

        var svgMain = svgEl('svg', {
            viewBox: '0 0 ' + mainCfg.W + ' ' + mainCfg.H,
            width: mainCfg.W, height: mainCfg.H,
            'font-family': 'DM Sans, system-ui, sans-serif',
            role: 'img',
            'aria-label': 'Tallinje 0 till 20 med åtta dragbara datapunkter. En triangel ' +
                'markerar medelvärdet, ett skuggat band visar medelvärdet plus/minus ' +
                'standardavvikelsen, och under varje punkt finns en kvadrat vars sida ' +
                'visar punktens avstånd till medelvärdet.'
        });
        svgMain.classList.add('lab-graf-svg');
        svgMain.style.cursor = 'default';
        svgMain.style.touchAction = 'pan-y';   // sidan ska gå att rulla
        scene.appendChild(svgMain);

        var legend = document.createElement('div');
        legend.className = 'lab-vis-legend';
        card.appendChild(legend);

        var sumText = document.createElement('div');
        sumText.style.cssText = 'margin:4px 2px 0;font-size:13.5px;color:' + COL.square + ';';
        card.appendChild(sumText);

        var formelA = document.createElement('div');
        formelA.className = 'lab-vis-formel';
        formelA.style.color = COL.axis;
        card.appendChild(formelA);

        var formelSum = document.createElement('div');
        formelSum.className = 'lab-vis-formel';
        formelSum.style.color = COL.square;
        card.appendChild(formelSum);

        var formelB = document.createElement('div');
        formelB.className = 'lab-vis-formel';
        formelB.style.color = COL.square;
        card.appendChild(formelB);

        // Värdetabell: medelvärde, standardavvikelse, variationsbredd
        var statsGrid = document.createElement('div');
        statsGrid.style.cssText = 'display:grid;grid-template-columns:repeat(auto-fit,minmax(max(130px,30%),1fr));' +
            'gap:10px 12px;margin:12px 2px 4px;';
        card.appendChild(statsGrid);
        function statCell(labelHtml) {
            var cell = document.createElement('div');
            cell.style.cssText = 'display:flex;flex-direction:column;gap:2px;';
            var lbl = document.createElement('span');
            lbl.style.cssText = 'font-size:13px;color:' + COL.tick + ';letter-spacing:.02em;';
            lbl.innerHTML = labelHtml;
            var val = document.createElement('span');
            val.style.cssText = 'font-size:19px;font-weight:600;color:' + COL.axis + ';';
            cell.appendChild(lbl); cell.appendChild(val);
            statsGrid.appendChild(cell);
            return val;
        }
        var valMean = statCell('Medelvärde');
        var valSigma = statCell('Standardavvikelse <em>σ</em>');
        var valRange = statCell('Variationsbredd');

        // Δ-panel, endast steg 3
        var deltaPanel = document.createElement('div');
        deltaPanel.style.cssText = 'display:flex;gap:24px;align-items:baseline;flex-wrap:wrap;' +
            'margin:6px 2px 4px;padding:10px 14px;border:1px solid rgba(31,37,48,0.15);' +
            'border-radius:8px;background:rgba(200,50,74,0.045);';
        card.appendChild(deltaPanel);
        function deltaCell(labelHtml, color) {
            var cell = document.createElement('div');
            cell.style.cssText = 'display:flex;flex-direction:column;gap:2px;';
            var lbl = document.createElement('span');
            lbl.style.cssText = 'font-size:13px;color:' + COL.tick + ';';
            lbl.innerHTML = labelHtml;
            var val = document.createElement('span');
            val.style.cssText = 'font-size:20px;font-weight:700;color:' + color + ';';
            cell.appendChild(lbl); cell.appendChild(val);
            deltaPanel.appendChild(cell);
            return val;
        }
        var deltaSigmaVal = deltaCell('<em>σ</em> har ändrats med', COL.square);
        var deltaRangeVal = deltaCell('Variationsbredden har ändrats med', COL.axis);
        var deltaMeanVal = deltaCell('Medelvärdet har ändrats med', COL.dot);

        var note = document.createElement('div');
        note.className = 'lab-vis-note';
        card.appendChild(note);

        // Steg 4: två datamängder A och B
        var titleA = document.createElement('div');
        titleA.textContent = 'Datamängd A';
        titleA.style.cssText = 'font-weight:600;font-size:13px;color:' + COL.axis + ';margin:14px 2px 2px;';
        card.appendChild(titleA);

        var sceneA = document.createElement('div');
        sceneA.className = 'lab-graf-scene lab-vis-scene';
        card.appendChild(sceneA);
        var svgA = svgEl('svg', {
            viewBox: '0 0 ' + miniCfg.W + ' ' + miniCfg.H,
            width: miniCfg.W, height: miniCfg.H,
            'font-family': 'DM Sans, system-ui, sans-serif',
            role: 'img',
            'aria-label': 'Datamängd A: dragbara punkter på en tallinje 0 till 20 med ' +
                'medelvärdesmarkör och band för medelvärdet plus/minus standardavvikelsen.'
        });
        svgA.classList.add('lab-graf-svg');
        svgA.style.cursor = 'default';
        svgA.style.touchAction = 'pan-y';   // sidan ska gå att rulla
        sceneA.appendChild(svgA);

        var summaryA = document.createElement('div');
        summaryA.style.cssText = 'font-size:13.5px;color:' + COL.axis + ';margin:2px 2px 0;';
        card.appendChild(summaryA);

        var titleB = document.createElement('div');
        titleB.textContent = 'Datamängd B';
        titleB.style.cssText = 'font-weight:600;font-size:13px;color:' + COL.axis + ';margin:14px 2px 2px;';
        card.appendChild(titleB);

        var sceneB = document.createElement('div');
        sceneB.className = 'lab-graf-scene lab-vis-scene';
        card.appendChild(sceneB);
        var svgB = svgEl('svg', {
            viewBox: '0 0 ' + miniCfg.W + ' ' + miniCfg.H,
            width: miniCfg.W, height: miniCfg.H,
            'font-family': 'DM Sans, system-ui, sans-serif',
            role: 'img',
            'aria-label': 'Datamängd B: dragbara punkter på en tallinje 0 till 20 med ' +
                'medelvärdesmarkör och band för medelvärdet plus/minus standardavvikelsen.'
        });
        svgB.classList.add('lab-graf-svg');
        svgB.style.cursor = 'default';
        svgB.style.touchAction = 'pan-y';   // sidan ska gå att rulla
        sceneB.appendChild(svgB);

        var summaryB = document.createElement('div');
        summaryB.style.cssText = 'font-size:13.5px;color:' + COL.axis + ';margin:2px 2px 0;';
        card.appendChild(summaryB);

        var matchBox = document.createElement('div');
        matchBox.style.cssText = 'margin:12px 2px 4px;font-size:13.5px;font-weight:600;color:' + COL.axis + ';';
        card.appendChild(matchBox);

        var foot = document.createElement('div');
        foot.className = 'lab-graf-foot';
        card.appendChild(foot);

        el.innerHTML = '';
        el.appendChild(card);

        // ── Steg-knappar ──────────────────────────────────────────────────
        var STEPS = [
            { n: 1, label: '1 · Dra i punkterna' },
            { n: 2, label: '2 · Formeln' },
            { n: 3, label: '3 · Flytta ett värde' },
            { n: 4, label: '4 · Samma bredd, olika spridning' }
        ];
        var INSTR = {
            1: 'Dra i punkterna på tallinjen. Triangeln visar medelvärdet. Kvadraten ' +
               'under en punkt har en sida som motsvarar punktens avvikelse från ' +
               'medelvärdet (ritad i mindre skala). Vad händer med <em>σ</em> när du ' +
               'samlar punkterna, och när du sprider ut dem?',
            2: 'Varje avvikelse från medelvärdet kvadreras och kvadraterna läggs ihop. ' +
               'Summan delas med antalet värden, och till sist dras roten ur. Dra i ' +
               'punkterna och se hur talen i formeln ändras.',
            3: 'Dra en av punkterna i mitten till 20, men låt punkterna vid 3 och 20 ' +
               'vara kvar. Jämför hur <em>σ</em> och variationsbredden ändras.',
            4: 'Datamängderna A och B har samma medelvärde och samma variationsbredd. ' +
               'Jämför standardavvikelserna. Dra sedan i punkterna och se vad som ändras.'
        };
        var NOTE = {
            1: '',
            2: 'Formeln gäller en totalundersökning. Vid ett stickprov delas summan med ' +
               '<em>n</em> − 1 i stället för med <em>n</em>, och standardavvikelsen betecknas <em>s</em>.',
            3: 'Variationsbredden bygger bara på det minsta och det största värdet. ' +
               'Standardavvikelsen bygger på alla värden, så den ändras när ett enda värde flyttas.',
            4: 'I A ligger de flesta värdena nära medelvärdet. I B är de utspridda. ' +
               'Variationsbredden visar inte den skillnaden, men det gör standardavvikelsen.'
        };
        var stepBtns = [];
        STEPS.forEach(function (s) {
            var b = document.createElement('button');
            b.type = 'button';
            b.className = 'lab-vis-step';
            b.textContent = s.label;
            b.addEventListener('click', function () {
                if (s.n === 3 && state.step !== 3) setBaseline();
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
        var legDot = legendItem(COL.dot, 'mätvärde');
        var legMean = legendItem(COL.mean, 'medelvärde');
        var legBand = legendItem('rgba(37,99,201,0.3)', 'högst en standardavvikelse från medelvärdet');
        var legSquare = legendItem(COL.square, 'avvikelse i kvadrat');
        legend.appendChild(legDot);
        legend.appendChild(legMean);
        legend.appendChild(legBand);
        legend.appendChild(legSquare);

        // ── Återställ ─────────────────────────────────────────────────────
        var reset = document.createElement('button');
        reset.type = 'button';
        reset.className = 'lab-graf-reset';
        reset.textContent = 'Återställ';
        reset.addEventListener('click', function () {
            // samma objekt som drag-hanterarna håller i, bara nya värden
            pointsMain.forEach(function (p, i) { p.value = BASE_MAIN[i]; });
            pointsA.forEach(function (p, i) { p.value = DATA_A[i]; });
            pointsB.forEach(function (p, i) { p.value = DATA_B[i]; });
            setBaseline();
            update();
        });
        foot.appendChild(reset);

        // ── Drag: gemensam hantering för alla tre tallinjer ────────────────
        function endDrag() { dragState = null; }
        function bindDragSvg(svg, key, cfg, points) {
            svg.addEventListener('pointermove', function (e) {
                if (!dragState || dragState.key !== key) return;
                var v = xToValue(svg, e.clientX, cfg);
                points[dragState.idx].value = v;
                update();
            });
            svg.addEventListener('pointerup', endDrag);
            svg.addEventListener('pointercancel', endDrag);
        }
        bindDragSvg(svgMain, 'main', mainCfg, pointsMain);
        bindDragSvg(svgA, 'A', miniCfg, pointsA);
        bindDragSvg(svgB, 'B', miniCfg, pointsB);

        // ── Rita en tallinje + medelvärde/band(+ ev. kvadrater) ────────────
        function renderScene(svg, points, cfg, key, showSquares) {
            while (svg.firstChild) svg.removeChild(svg.firstChild);
            var vals = valuesOf(points);
            var st = computeStats(vals);
            var levels = levelsOf(points);
            var axisY = cfg.axisY;

            // Axel med pilspets
            svg.appendChild(svgEl('line', {
                x1: cfg.L, y1: axisY, x2: cfg.L + cfg.PW + 6, y2: axisY,
                stroke: COL.axis, 'stroke-width': 1.5
            }));
            svg.appendChild(svgEl('polygon', {
                points: (cfg.L + cfg.PW + 13) + ',' + axisY + ' ' +
                    (cfg.L + cfg.PW + 4) + ',' + (axisY - 4) + ' ' +
                    (cfg.L + cfg.PW + 4) + ',' + (axisY + 4),
                fill: COL.axis
            }));

            // Ticks 0, 5, 10, 15, 20
            [0, 5, 10, 15, 20].forEach(function (tv) {
                var tx = X(cfg, tv);
                svg.appendChild(svgEl('line', {
                    x1: tx, y1: axisY - 4, x2: tx, y2: axisY + 4, stroke: COL.tick, 'stroke-width': 1
                }));
                svg.appendChild(svgText(
                    { x: tx, y: cfg.tickLabelY, 'font-size': cfg.fontTick, 'text-anchor': 'middle', fill: COL.tick },
                    String(tv)));
            });

            // Band x̄ ± σ (skuggat, bakom allt annat)
            var bx1 = X(cfg, clampNum(st.mean - st.sigma, 0, 20));
            var bx2 = X(cfg, clampNum(st.mean + st.sigma, 0, 20));
            svg.appendChild(svgEl('rect', {
                x: Math.min(bx1, bx2), y: cfg.bandTop, width: Math.max(0, Math.abs(bx2 - bx1)),
                height: axisY - cfg.bandTop, fill: COL.bandFill
            }));

            // Medelvärdesmarkör (triangel) + guidelinje ner till axeln
            var mx = X(cfg, st.mean);
            svg.appendChild(svgEl('line', {
                x1: mx, y1: cfg.meanBase, x2: mx, y2: axisY,
                stroke: COL.dash, 'stroke-width': 1, 'stroke-dasharray': '3 3'
            }));
            svg.appendChild(svgEl('polygon', {
                points: (mx - 6) + ',' + cfg.meanBase + ' ' + (mx + 6) + ',' + cfg.meanBase + ' ' + mx + ',' + cfg.meanTip,
                fill: COL.mean
            }));

            // Kvadraterna: sida = |avvikelse| · skala, under tallinjens tal.
            // Klampas horisontellt inom [L, L+PW] så en stor kvadrat vid en
            // kantpunkt inte spiller ut ur scenen (asymmetrisk växt inåt).
            if (showSquares) {
                points.forEach(function (p) {
                    var dev = p.value - st.mean;
                    if (Math.abs(dev) < 0.2) return;
                    var side = Math.abs(dev) * cfg.sqScale;
                    var cx = X(cfg, p.value);
                    var x0 = cx - side / 2, x1 = cx + side / 2;
                    if (x0 < cfg.L) { x0 = cfg.L; x1 = cfg.L + side; }
                    if (x1 > cfg.L + cfg.PW) { x1 = cfg.L + cfg.PW; x0 = x1 - side; }
                    svg.appendChild(svgEl('rect', {
                        x: x0, y: cfg.sqTop, width: side, height: side,
                        fill: COL.squareFill, stroke: COL.square, 'stroke-width': 1.1, 'stroke-opacity': 0.6
                    }));
                });
            }

            // Punkter (dragbara)
            points.forEach(function (p) {
                var lvl = levels[p.id];
                var cx = X(cfg, p.value);
                var cy = cfg.dotBase - lvl * cfg.dotStep;
                svg.appendChild(svgEl('circle', { cx: cx, cy: cy, r: cfg.dotR, fill: COL.dot }));
                var hit = svgEl('circle', { cx: cx, cy: cy, r: cfg.hitR, fill: 'rgba(0,0,0,0)', 'data-pt': p.id });
                hit.style.cursor = 'grab';
                hit.addEventListener('pointerdown', function (e) {
                    dragState = { key: key, idx: points.indexOf(p) };
                    try { svg.setPointerCapture(e.pointerId); } catch (err) {}
                    e.preventDefault();
                });
                svg.appendChild(hit);
            });

            return st;
        }

        // ── Formler: allmän form + med aktuella tal (steg 2) ───────────────
        function lika(v, d) { return Math.abs(v - parseFloat(v.toFixed(d))) < 1e-9 ? ' = ' : ' \\approx '; }
        function termTex(v, meanV) { return '(' + fmtTex(v, 1) + '-' + fmtTex(meanV, 2) + ')^2'; }
        function updateFormulas(st) {
            var n = st.n;
            katexInto(formelA,
                '\\sigma = \\sqrt{\\dfrac{(x_1-\\bar{x})^2+\\ldots+(x_n-\\bar{x})^2}{n}}');
            katexInto(formelSum, termTex(st.sorted[0], st.mean) + '+\\ldots+' +
                termTex(st.sorted[n - 1], st.mean) +
                (lika(st.mean, 2) === ' = ' ? lika(st.ss, 2) : ' \\approx ') + fmtTex(st.ss, 2));
            katexInto(formelB,
                '\\sigma' + lika(st.ss, 2) + '\\sqrt{\\dfrac{' + fmtTex(st.ss, 2) + '}{' + n + '}}' +
                lika(st.sigma, 2) + fmtTex(st.sigma, 2));
        }

        // ── Visa/dölj per steg + omritning ────────────────────────────────
        function update() {
            stepBtns.forEach(function (b, i) { b.classList.toggle('active', state.step === i + 1); });
            instr.innerHTML = INSTR[state.step];
            note.innerHTML = NOTE[state.step];
            note.style.display = NOTE[state.step] ? '' : 'none';

            var onMain = state.step <= 3;
            scene.style.display = onMain ? '' : 'none';
            legend.style.display = onMain ? '' : 'none';
            sumText.style.display = state.step === 1 || state.step === 3 ? '' : 'none';
            statsGrid.style.display = onMain ? 'grid' : 'none';
            formelA.style.display = state.step === 2 ? '' : 'none';
            formelSum.style.display = formelB.style.display = state.step === 2 ? '' : 'none';
            deltaPanel.style.display = state.step === 3 ? 'flex' : 'none';

            titleA.style.display = titleB.style.display = sceneA.style.display =
                sceneB.style.display = summaryA.style.display = summaryB.style.display =
                matchBox.style.display = state.step === 4 ? '' : 'none';

            if (onMain) {
                var st = renderScene(svgMain, pointsMain, mainCfg, 'main', true);
                valMean.textContent = fmt(st.mean, 2);
                valSigma.textContent = fmt(st.sigma, 2);
                valRange.textContent = fmt(st.range, 1);
                sumText.innerHTML = 'Summan av kvadraterna: <strong>' + fmt(st.ss, 2) + '</strong>';
                if (state.step === 2) updateFormulas(st);
                if (state.step === 3 && baseline) {
                    deltaSigmaVal.textContent = fmtDelta(st.sigma - baseline.sigma, 2);
                    deltaRangeVal.textContent = fmtDelta(st.range - baseline.range, 1);
                    deltaMeanVal.textContent = fmtDelta(st.mean - baseline.mean, 2);
                }
            } else {
                var stA = renderScene(svgA, pointsA, miniCfg, 'A', false);
                var stB = renderScene(svgB, pointsB, miniCfg, 'B', false);
                summaryA.innerHTML = 'medelvärde ' + fmt(stA.mean, 2) + ' &middot; variationsbredd ' +
                    fmt(stA.range, 1) + ' &middot; <em>σ</em> ≈ ' + fmt(stA.sigma, 2);
                summaryB.innerHTML = 'medelvärde ' + fmt(stB.mean, 2) + ' &middot; variationsbredd ' +
                    fmt(stB.range, 1) + ' &middot; <em>σ</em> ≈ ' + fmt(stB.sigma, 2);
                var sameRange = Math.abs(stA.range - stB.range) < 0.05;
                var sameMean = Math.abs(stA.mean - stB.mean) < 0.005;
                var sigmaDiff = Math.abs(stA.sigma - stB.sigma) > 0.1;
                matchBox.innerHTML = (sameRange && sameMean && sigmaDiff)
                    ? 'Samma medelvärde och samma variationsbredd, men olika <em>σ</em>: ' +
                      fmt(stA.sigma, 2) + ' och ' + fmt(stB.sigma, 2)
                    : 'Jämför medelvärdet, variationsbredden och <em>σ</em> för A och B.';
            }
        }

        update();

        return {
            destroy: function () { el.innerHTML = ''; }
        };
    }

    window.VISUALISERINGAR = window.VISUALISERINGAR || {};
    var api = { mount: mount };
    window.VISUALISERINGAR['ma2c-6.4'] = api;
})();
