/* ma2c-4.10.js: visualisering "Hur många trianglar?". Hör till ma2c-4.10
 * (Kongruens).
 *
 * Kärninsikt: två sidor (AB och BC) och en vinkel (vid A) som inte ligger
 * mellan dem bestämmer inte triangeln. Sidan BC kan svänga kring B, och hörnet
 * C ska ligga på den vågräta strålen från A. Bågen träffar strålen i 0, 1
 * eller 2 punkter. Därför är sida, sida, vinkel inget kongruensvillkor.
 *
 * Två steg:
 *   1. Pröva själv: dra i B (vinkeln) och C (längden BC), eller i glidarna.
 *   2. Jämför trianglarna: de två trianglarna bredvid varandra.
 *
 * Bara begrepp från avsnittet används. Sinus och sinussatsen kommer först i
 * Matematik fortsättning 1c, och eleverna i 2b har inte läst trigonometri.
 *
 * Vanilla-JS + SVG. API: window.VISUALISERINGAR['ma2c-4.10'] = { mount }.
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
    var COL = { ink: '#1f2530', dash: 'rgba(31,37,48,0.42)', circle: '#6b4fa0', green: '#2f8f4e', blue: '#2563c9', bad: '#b23b3b' };

    // ── Geometrihjälp: generisk vinkelbåge (skärmvinklar, se CLAUDE.md) ──
    function normDelta(d) {
        while (d > Math.PI) d -= 2 * Math.PI;
        while (d <= -Math.PI) d += 2 * Math.PI;
        return d;
    }
    function arcPath(cx, cy, r, a1, a2) {
        var x1 = cx + r * Math.cos(a1), y1 = cy + r * Math.sin(a1);
        var x2 = cx + r * Math.cos(a2), y2 = cy + r * Math.sin(a2);
        var delta = normDelta(a2 - a1);
        var sweep = delta > 0 ? 1 : 0;
        return 'M ' + x1.toFixed(2) + ' ' + y1.toFixed(2) +
            ' A ' + r + ' ' + r + ' 0 0 ' + sweep + ' ' + x2.toFixed(2) + ' ' + y2.toFixed(2);
    }
    function perpLabel(p1, p2, dist, sign, t) {
        if (t == null) t = 0.5;
        var dx = p2.x - p1.x, dy = p2.y - p1.y, len = Math.hypot(dx, dy) || 1;
        var nx = -dy / len * sign, ny = dx / len * sign;
        var bx = p1.x + dx * t, by = p1.y + dy * t;
        return { x: bx + nx * dist, y: by + ny * dist };
    }
    function tickMarks(container, p1, p2, count, color) {
        var dx = p2.x - p1.x, dy = p2.y - p1.y, len = Math.hypot(dx, dy) || 1;
        var ux = dx / len, uy = dy / len, nx = -uy, ny = ux;
        var spacing = 5, mx = (p1.x + p2.x) / 2, my = (p1.y + p2.y) / 2;
        for (var i = 0; i < count; i++) {
            var t = (i - (count - 1) / 2) * spacing;
            var cx = mx + ux * t, cy = my + uy * t;
            container.appendChild(svgEl('line', {
                x1: (cx - nx * 4.5).toFixed(1), y1: (cy - ny * 4.5).toFixed(1),
                x2: (cx + nx * 4.5).toFixed(1), y2: (cy + ny * 4.5).toFixed(1),
                stroke: color, 'stroke-width': 1.4
            }));
        }
    }
    function mount(el) {
        var AB = 5, V_MIN = 25, V_MAX = 75, L_MIN = 1.5, L_MAX = 7;
        var START = { v: 40, a: 4 };
        var state = { v: START.v, a: START.a, step: 1 };

        // Hörnen C på strålen: avstånden AC, det längsta sist
        function rotter(a, v) {
            var h = AB * Math.sin(v * Math.PI / 180), bx = AB * Math.cos(v * Math.PI / 180);
            var d2 = a * a - h * h;
            if (Math.abs(a - h) < 0.04) return { h: h, bx: bx, x: [bx], rat: true };
            if (d2 < 0) return { h: h, bx: bx, x: [] };
            var d = Math.sqrt(d2), x = [];
            if (bx - d > 0.02) x.push(bx - d);
            x.push(bx + d);
            return { h: h, bx: bx, x: x };
        }

        // ── DOM ───────────────────────────────────────────────────────────
        function div(klass, foralder) {
            var d = document.createElement('div');
            d.className = klass;
            foralder.appendChild(d);
            return d;
        }
        var card = document.createElement('div');
        card.className = 'lab-graf-card lab-vis vis-stortext';
        div('lab-graf-title', card).textContent = 'Hur många trianglar?';
        var stepsRow = div('lab-vis-steps', card);
        var instr = div('lab-vis-instr', card);
        var scene = div('lab-graf-scene lab-vis-scene', card);
        var W = 460, H = 270;
        var svg = svgEl('svg', {
            viewBox: '0 0 ' + W + ' ' + H, width: W, height: H,
            'font-family': 'DM Sans, system-ui, sans-serif', role: 'img'
        });
        svg.classList.add('lab-graf-svg');
        scene.appendChild(svg);
        var counter = div('lab-vis-formel', card);
        counter.style.cssText = 'font-size:19px;font-weight:600;margin-top:10px;';
        var note = div('lab-vis-note', card);
        var actions = div('lab-vis-actions', card);
        var controls = div('lab-graf-controls', card);
        var foot = div('lab-graf-foot', card);
        el.innerHTML = '';
        el.appendChild(card);

        var stepBtns = ['1 · Pröva själv', '2 · Jämför trianglarna'].map(function (txt, i) {
            var b = document.createElement('button');
            b.type = 'button';
            b.className = 'lab-vis-step';
            b.textContent = txt;
            b.addEventListener('click', function () { state.step = i + 1; update(); });
            stepsRow.appendChild(b);
            return b;
        });

        [['Ingen triangel', function (h) { return h * 0.7; }],
         ['En triangel', function () { return 6; }],
         ['Två trianglar', function (h) { return h + 0.4 * (AB - h); }]].forEach(function (p) {
            var b = document.createElement('button');
            b.type = 'button';
            b.className = 'lab-btn';
            b.textContent = p[0];
            b.addEventListener('click', function () {
                state.a = clampNum(Math.round(p[1](AB * Math.sin(state.v * Math.PI / 180)) * 10) / 10, L_MIN, L_MAX);
                rowLen.sync();
                update();
            });
            actions.appendChild(b);
        });

        function makeRow(name, min, max, step, get, set) {
            var row = document.createElement('div');
            row.className = 'lab-graf-row';
            var lbl = document.createElement('label');
            lbl.className = 'lab-graf-lbl';
            var em = document.createElement('em');
            em.textContent = name;
            em.style.whiteSpace = 'nowrap';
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
                slider.style.background = 'linear-gradient(to right, ' + COL.circle + ' 0%, ' +
                    COL.circle + ' ' + pct + '%, rgba(15,22,32,0.22) ' + pct + '%, rgba(15,22,32,0.22) 100%)';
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
            field.addEventListener('blur', function () { field.value = fmt(get(), decimals).replace(',', '.'); });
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
        var rowA = makeRow('Vinkeln A', V_MIN, V_MAX, 1,
            function () { return state.v; }, function (v) { state.v = Math.round(v); });
        var rowLen = makeRow('BC', L_MIN, L_MAX, 0.1,
            function () { return state.a; }, function (v) { state.a = Math.round(v * 10) / 10; });

        var reset = document.createElement('button');
        reset.type = 'button';
        reset.className = 'lab-graf-reset';
        reset.textContent = 'Återställ';
        reset.addEventListener('click', function () {
            state.v = START.v; state.a = START.a;
            rowA.sync(); rowLen.sync(); update();
        });
        foot.appendChild(reset);

        // ── Drag: B ändrar vinkeln, C ändrar längden BC ───────────────────
        var X0 = 44, Y0 = 226, SK = 33;
        function X(x) { return X0 + x * SK; }
        function Y(y) { return Y0 - y * SK; }
        var dragging = null;
        svg.addEventListener('pointermove', function (e) {
            if (!dragging) return;
            var r = svg.getBoundingClientRect();
            var x = ((e.clientX - r.left) * W / r.width - X0) / SK;
            var y = (Y0 - (e.clientY - r.top) * H / r.height) / SK;
            if (dragging === 'B') {
                state.v = Math.round(clampNum(Math.atan2(y, x) * 180 / Math.PI, V_MIN, V_MAX));
                rowA.sync();
            } else {
                var g = rotter(state.a, state.v);
                state.a = Math.round(clampNum(Math.hypot(x - g.bx, y - g.h), L_MIN, L_MAX) * 10) / 10;
                rowLen.sync();
            }
            update();
        });
        function slut() { dragging = null; }
        svg.addEventListener('pointerup', slut);
        svg.addEventListener('pointercancel', slut);
        function grepp(P, vad) {
            var c = svgEl('circle', { cx: P.x, cy: P.y, r: 20, fill: 'rgba(0,0,0,0)' });
            c.style.cursor = 'grab';
            c.style.touchAction = 'none';
            c.addEventListener('pointerdown', function (e) {
                dragging = vad;
                try { svg.setPointerCapture(e.pointerId); } catch (err) {}
                e.preventDefault();
            });
            svg.appendChild(c);
        }

        function linje(p, q, farg, bredd, streckad) {
            var a = { x1: p.x, y1: p.y, x2: q.x, y2: q.y, stroke: farg, 'stroke-width': bredd, 'stroke-linecap': 'round' };
            if (streckad) a['stroke-dasharray'] = streckad;
            svg.appendChild(svgEl('line', a));
        }
        function text(x, y, anc, farg, delar) {
            svg.appendChild(svgVarText({ x: x, y: y, 'font-size': 15, 'text-anchor': anc, fill: farg }, delar));
        }
        function vinkel(A, v, r) {
            svg.appendChild(svgEl('path', { d: arcPath(A.x, A.y, r, 0, -v * Math.PI / 180), fill: 'none', stroke: COL.ink, 'stroke-width': 1.4 }));
        }
        function punkt(P, farg) { svg.appendChild(svgEl('circle', { cx: P.x, cy: P.y, r: 4.5, fill: farg })); }
        function farg(g, i) { return g.x.length === 2 && i === 0 ? COL.green : COL.blue; }

        function ritaSteg1(g) {
            var A = { x: X(0), y: Y(0) }, B = { x: X(g.bx), y: Y(g.h) }, r = state.a * SK;
            linje(A, { x: W - 14, y: A.y }, COL.ink, 1.6);
            svg.appendChild(svgEl('path', {
                d: arcPath(B.x, B.y, r, 0.3, Math.PI - 0.3), fill: 'none',
                stroke: COL.circle, 'stroke-width': 1.6, 'stroke-dasharray': '5 4'
            }));
            g.x.slice().reverse().forEach(function (x, k) {
                var i = g.x.length - 1 - k;
                svg.appendChild(svgEl('polygon', {
                    points: [A, B, { x: X(x), y: Y(0) }].map(function (p) { return p.x + ',' + p.y; }).join(' '),
                    fill: farg(g, i), 'fill-opacity': 0.13
                }));
            });
            linje(A, B, COL.ink, 2.2);
            vinkel(A, state.v, 26);
            g.x.forEach(function (x, i) { linje(B, { x: X(x), y: Y(0) }, farg(g, i), 2.6); });
            if (!g.x.length) linje(B, { x: B.x, y: B.y + r }, COL.bad, 2.6);
            g.x.forEach(function (x, i) {
                var C = { x: X(x), y: Y(0) };
                punkt(C, farg(g, i));
                text(C.x, C.y + 24, 'middle', farg(g, i), g.x.length === 2 ? [i ? 'C₂' : 'C₁'] : ['C']);
            });
            punkt(A, COL.ink); punkt(B, COL.ink);
            text(A.x - 12, A.y + 20, 'middle', COL.ink, ['A']);
            text(B.x, B.y - 13, 'middle', COL.ink, ['B']);
            text(W - 12, 24, 'end', COL.ink, ['*AB', ' = 5 cm']);
            text(W - 12, 46, 'end', COL.circle, ['*BC', ' = ' + fmt(state.a, 1) + ' cm']);
            text(W - 12, 68, 'end', COL.ink, ['Vinkeln vid ', '*A', ' = ' + state.v + '°']);
            grepp(B, 'B');
            if (g.x.length) g.x.forEach(function (x) { grepp({ x: X(x), y: Y(0) }, 'C'); });
            else grepp({ x: B.x, y: B.y + r }, 'C');
            svg.setAttribute('aria-label', 'Sidan AB är 5 centimeter, sidan BC ' + fmt(state.a, 1) +
                ' centimeter och vinkeln vid A ' + state.v + ' grader. Antal möjliga trianglar: ' + g.x.length + '.');
        }
        function ritaSteg2(g) {
            // samma skala i båda; den smala triangeln till vänster
            var x1 = Math.max(g.x[0], g.bx), x2 = Math.max(g.x[1], g.bx);
            var sk = Math.min(30, (W - 100) / (x1 + x2), (W - 240) / x2, 165 / g.h), y0 = 200;
            [0, 1].forEach(function (i) {
                var ox = i ? 30 + Math.max(x1 * sk + 50, 170) : 30, f = farg(g, i);
                var A = { x: ox, y: y0 }, B = { x: ox + g.bx * sk, y: y0 - g.h * sk }, C = { x: ox + g.x[i] * sk, y: y0 };
                svg.appendChild(svgEl('polygon', {
                    points: [A, B, C].map(function (p) { return p.x + ',' + p.y; }).join(' '),
                    fill: f, 'fill-opacity': 0.13, stroke: f, 'stroke-width': 2.2, 'stroke-linejoin': 'round'
                }));
                tickMarks(svg, A, B, 1, COL.ink);
                tickMarks(svg, B, C, 2, COL.ink);
                vinkel(A, state.v, 24);
                text(A.x - 10, A.y + 18, 'middle', COL.ink, ['A']);
                text(B.x, B.y - 10, 'middle', COL.ink, ['B']);
                text(C.x + 6, C.y + 20, 'middle', f, [i ? 'C₂' : 'C₁']);
                text(ox + (i ? g.x[1] * sk / 2 : 0), y0 + 46, i ? 'middle' : 'start', f, [i ? '*AC₂' : '*AC₁', ' ≈ ' + fmt(g.x[i], 1) + ' cm']);
            });
            svg.setAttribute('aria-label', 'De två trianglarna bredvid varandra. Sidorna AB och BC och vinkeln vid A är lika, men sidan AC är olika lång.');
        }

        function update() {
            var g = rotter(state.a, state.v), n = g.x.length, s2 = state.step === 2;
            while (svg.firstChild) svg.removeChild(svg.firstChild);
            stepBtns.forEach(function (b, i) { b.classList.toggle('active', state.step === i + 1); });
            instr.innerHTML = s2
                ? 'Här står trianglarna från första steget bredvid varandra. Vilka delar är lika, och vilka är olika?'
                : 'Sidorna <em>AB</em> och <em>BC</em> och vinkeln vid <em>A</em> är givna. Hörnet <em>C</em> ska ligga på ' +
                  'den vågräta linjen. Dra i <em>B</em> och <em>C</em> eller i glidarna. Hur många olika trianglar kan du få?';
            if (s2 && n < 2) {
                svg.style.display = 'none';
                counter.textContent = n ? 'Måtten ger bara en triangel' : 'Måtten ger ingen triangel';
                note.innerHTML = 'Tryck på Två trianglar för att få två att jämföra.';
            } else {
                svg.style.display = '';
                if (s2) ritaSteg2(g); else ritaSteg1(g);
                counter.textContent = s2 ? 'Inte kongruenta' : 'Antal trianglar: ' + n;
                if (s2) {
                    note.innerHTML = 'Två sidor och en vinkel är lika, men sidan <em>AC</em> är olika lång. Vinkeln vid ' +
                        '<em>A</em> ligger inte mellan <em>AB</em> och <em>BC</em>. Därför är sida, sida, vinkel inget kongruensvillkor.';
                } else if (!n) {
                    note.innerHTML = 'Sidan <em>BC</em> är för kort. Den når inte ned till linjen, som ligger ungefär ' +
                        fmt(g.h, 1) + ' cm från <em>B</em>.';
                } else if (g.rat) {
                    note.innerHTML = 'Sidan <em>BC</em> når precis ned till linjen. Det finns bara en triangel, och den är rätvinklig.';
                } else if (n === 2) {
                    note.innerHTML = 'Sidan <em>BC</em> når linjen på två ställen. Samma två sidor och samma vinkel ger två olika trianglar.';
                } else {
                    note.innerHTML = 'Sidan <em>BC</em> är minst lika lång som <em>AB</em>. Då når den linjen på bara ett ställe till höger om <em>A</em>.';
                }
            }
            counter.style.color = n === 0 ? COL.bad : n === 2 ? COL.circle : COL.blue;
        }
        update();
        return { destroy: function () { el.innerHTML = ''; } };
    }

    window.VISUALISERINGAR = window.VISUALISERINGAR || {};
    window.VISUALISERINGAR['ma2c-4.10'] = { mount: mount };
})();
