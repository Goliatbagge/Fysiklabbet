/* ma4-1.10.js: visualiseringen "Från enhetscirkeln till grafen".
 *
 * Kärninsikt: sinuskurvans höjd vid vinkeln x är y-koordinaten för punkten på
 * enhetscirkeln, och cosinuskurvans höjd är punktens x-koordinat. Vinkeln går
 * till 720 grader, så att det syns att andra varvet ger samma värden igen.
 * Punkten dras runt cirkeln (vinkeln räknas vidare över ett helt varv) eller
 * längs grafen. Kortet har klassen vis-stortext (se vis-smal.js). */
(function () {
    'use strict';
    var W = 370, H = 196, CX = 74, CY = 98, R = 60, GX = 164, PX = 172 / 720, MAX = 720;
    var COL = { axis: '#1f2530', sin: '#2563c9', cos: '#c8324a', svag: 'rgba(31,37,48,0.2)', track: 'rgba(15,22,32,0.22)' };
    var NS = 'http://www.w3.org/2000/svg';
    var LAGEN = [
        { id: 'sin', knapp: 'sin&nbsp;<em>x</em>', instr: 'Dra punkten runt cirkeln. Den blå sträckan är lika lång i cirkeln och i grafen. Vad händer efter 360°?' },
        { id: 'cos', knapp: 'cos&nbsp;<em>x</em>', instr: 'Dra punkten runt cirkeln. Den röda sträckan är punktens <span class="var-compound"><em>x</em>-koordinat</span>. I grafen ritas den på höjden.' },
        { id: 'bada', knapp: 'Båda', instr: 'Jämför kurvorna. Vid vilka vinklar är sinus och cosinus lika stora? Hur långt är det mellan topparna?' }
    ];
    function rad(d) { return d * Math.PI / 180; }
    function clamp(v, a, b) { return Math.max(a, Math.min(b, v)); }
    function fmt(v, d) {
        var s = v.toFixed(d);
        if (parseFloat(s) === 0) return '0';
        if (s.indexOf('.') > 0) s = s.replace(/\.?0+$/, '');
        return s.replace('.', ',').replace('-', '−');
    }
    function tex(v) { return fmt(v, 2).replace(',', '{,}').replace('−', '-'); }

    function mount(el) {
        var state = { x: 40, typ: 'sin', rad: false }, anim = null;
        function div(cls, parent) { var d = document.createElement('div'); d.className = cls; parent.appendChild(d); return d; }
        el.innerHTML = '';
        var card = div('lab-graf-card lab-vis vis-stortext', el);
        div('lab-graf-title', card).textContent = 'Från enhetscirkeln till grafen';
        var stegRad = div('lab-vis-steps', card), instr = div('lab-vis-instr', card);
        var scen = div('lab-graf-scene lab-vis-scene', card);
        function mk(namn, a, text) {
            var e = document.createElementNS(NS, namn);
            for (var k in a) e.setAttribute(k, a[k]);
            if (text != null) e.textContent = text;
            return e;
        }
        var svg = mk('svg', { viewBox: '0 0 ' + W + ' ' + H, width: 600, height: Math.round(600 * H / W),
            'font-family': 'DM Sans, system-ui, sans-serif', role: 'img',
            'aria-label': 'Enhetscirkeln till vänster med en punkt som går att dra. Till höger ritas grafen till sinus eller cosinus fram till samma vinkel.' });
        svg.classList.add('lab-graf-svg');
        svg.style.cursor = 'default';
        svg.style.touchAction = 'none';
        scen.appendChild(svg);
        var fA = div('lab-vis-formel', card), fB = div('lab-vis-formel', card), note = div('lab-vis-note', card);
        var akt = div('lab-vis-actions', card), ctr = div('lab-graf-controls', card), foot = div('lab-graf-foot', card);

        var knappar = LAGEN.map(function (l) {
            var b = document.createElement('button');
            b.type = 'button'; b.className = 'lab-vis-step'; b.innerHTML = l.knapp;
            b.addEventListener('click', function () { state.typ = l.id; uppdatera(); });
            stegRad.appendChild(b);
            return b;
        });
        var spela = document.createElement('button');
        spela.type = 'button'; spela.className = 'lab-btn';
        spela.addEventListener('click', function () { if (anim) stopp(); else starta(); });
        akt.appendChild(spela);
        var lab = document.createElement('label'), cb = document.createElement('input'), cbt = document.createElement('span');
        lab.className = 'lab-graf-check'; cb.type = 'checkbox'; cbt.textContent = 'Visa radianer';
        cb.addEventListener('change', function () { state.rad = cb.checked; uppdatera(); });
        lab.appendChild(cb); lab.appendChild(cbt); akt.appendChild(lab);

        /* ---- glidare och sifferfält, alltid i grader ---- */
        var rad1 = div('lab-graf-row', ctr), lbl = document.createElement('label');
        lbl.className = 'lab-graf-lbl';
        var namn = document.createElement('em'); namn.textContent = 'x'; lbl.appendChild(namn);
        var sl = document.createElement('input'), falt = document.createElement('input');
        sl.type = 'range'; sl.className = 'lab-graf-slider';
        falt.type = 'number'; falt.className = 'lab-graf-num';
        [sl, falt].forEach(function (i) { i.min = 0; i.max = MAX; i.step = 1; i.setAttribute('aria-label', 'Vinkeln x i grader'); });
        lbl.appendChild(sl); rad1.appendChild(lbl); rad1.appendChild(falt);
        function satt(v, fran) {
            if (!isFinite(v)) return;
            state.x = clamp(Math.round(v), 0, MAX);
            uppdatera(fran);
        }
        sl.addEventListener('input', function () { stopp(); satt(parseFloat(sl.value)); });
        falt.addEventListener('input', function () { stopp(); satt(parseFloat(String(falt.value).replace(',', '.')), 'falt'); });
        falt.addEventListener('blur', function () { falt.value = String(state.x); });
        var om = document.createElement('button');
        om.type = 'button'; om.className = 'lab-graf-reset'; om.textContent = 'Börja om';
        om.addEventListener('click', function () { stopp(); state.x = 40; state.typ = 'sin'; state.rad = cb.checked = false; uppdatera(); });
        foot.appendChild(om);

        function starta() {
            var t0 = null, x0 = state.x >= MAX ? 0 : state.x;
            function steg(t) {
                if (!el.isConnected) { anim = null; return; }
                if (t0 === null) t0 = t;
                var v = x0 + (t - t0) * 0.09;
                if (v >= MAX) { anim = null; satt(MAX); return; }
                anim = requestAnimationFrame(steg);
                state.x = v; uppdatera();
            }
            anim = requestAnimationFrame(steg);
            uppdatera();
        }
        function stopp() { if (anim) { cancelAnimationFrame(anim); anim = null; state.x = Math.round(state.x); uppdatera(); } }

        /* ---- dra i cirkeln eller i grafen ---- */
        var drar = null;
        function flytta(e) {
            var r = svg.getBoundingClientRect(), x = (e.clientX - r.left) * W / r.width, y = (e.clientY - r.top) * H / r.height;
            if (drar === 'graf') { satt((x - GX) / PX); return; }
            var v = Math.atan2(CY - y, x - CX) * 180 / Math.PI, d = (v - state.x) % 360;
            if (d > 180) d -= 360; else if (d < -180) d += 360;
            satt(state.x + d);
        }
        svg.addEventListener('pointerdown', function (e) {
            var r = svg.getBoundingClientRect(), x = (e.clientX - r.left) * W / r.width;
            stopp();
            drar = x < CX + R + 16 ? 'cirkel' : 'graf';
            try { svg.setPointerCapture(e.pointerId); } catch (err) { /* äldre webbläsare */ }
            flytta(e); e.preventDefault();
        });
        svg.addEventListener('pointermove', function (e) { if (drar) flytta(e); });
        function slapp() { drar = null; }
        svg.addEventListener('pointerup', slapp);
        svg.addEventListener('pointercancel', slapp);

        /* ---- scenen ---- */
        function linje(x1, y1, x2, y2, col, w, extra) {
            var a = { x1: x1, y1: y1, x2: x2, y2: y2, stroke: col, 'stroke-width': w };
            for (var k in extra || {}) a[k] = extra[k];
            svg.appendChild(mk('line', a));
        }
        function pil(p) { svg.appendChild(mk('polygon', { points: p, fill: COL.axis })); }
        function text(x, y, t, col, ank, kursiv) {
            var a = { x: x, y: y, 'font-size': 15, fill: col, 'text-anchor': ank || 'middle' };
            if (kursiv) a['font-style'] = 'italic';
            svg.appendChild(mk('text', a, t));
        }
        function prick(x, y, col, r) { svg.appendChild(mk('circle', { cx: x, cy: y, r: r || 5, fill: col })); }
        function kurva(f, a, b, col, w) {
            if (b - a < 0.5) return;
            var n = Math.ceil((b - a) / 4), d = '', i, v;
            for (i = 0; i <= n; i++) {
                v = a + (b - a) * i / n;
                d += (i ? 'L' : 'M') + (GX + v * PX).toFixed(2) + ' ' + (CY - R * f(rad(v))).toFixed(2);
            }
            svg.appendChild(mk('path', { d: d, fill: 'none', stroke: col, 'stroke-width': w, 'stroke-linejoin': 'round' }));
        }
        function rita() {
            while (svg.firstChild) svg.removeChild(svg.firstChild);
            var x = state.x, s = Math.sin(rad(x)), c = Math.cos(rad(x)), px = CX + R * c, py = CY - R * s, gx = GX + x * PX;
            var visaS = state.typ !== 'cos', visaC = state.typ !== 'sin', i, d, n;
            svg.appendChild(mk('circle', { cx: CX, cy: CY, r: R, fill: 'none', stroke: COL.axis, 'stroke-width': 1.5 }));
            linje(CX - R - 10, CY, CX + R + 10, CY, COL.axis, 1.3);
            linje(CX, CY + R + 10, CX, CY - R - 10, COL.axis, 1.3);
            linje(GX, CY, W - 14, CY, COL.axis, 1.3); pil((W - 5) + ',' + CY + ' ' + (W - 14) + ',' + (CY - 4.5) + ' ' + (W - 14) + ',' + (CY + 4.5));
            linje(GX, CY + R + 12, GX, 20, COL.axis, 1.3); pil(GX + ',11 ' + (GX - 4.5) + ',20 ' + (GX + 4.5) + ',20');
            text(W - 9, CY - 10, 'x', COL.axis, 'middle', true);
            text(GX + 13, 22, 'y', COL.axis, 'middle', true);
            /* vinklarna står under grafen, där kurvan aldrig går */
            for (i = 1; i <= 4; i++) {
                linje(GX + 180 * i * PX, CY - 4, GX + 180 * i * PX, CY + 4, COL.axis, 1.3);
                linje(GX + 180 * i * PX, CY + 4, GX + 180 * i * PX, CY + R + 10, COL.svag, 1, { 'stroke-dasharray': '3 3' });
                text(GX + 180 * i * PX, CY + R + 26, state.rad ? (i === 1 ? '' : i) + 'π' : 180 * i + '°', COL.axis);
            }
            if (visaS) { kurva(Math.sin, 0, MAX, COL.svag, 1.6); kurva(Math.sin, 0, x, COL.sin, 2.6); }
            if (visaC) { kurva(Math.cos, 0, MAX, COL.svag, 1.6); kurva(Math.cos, 0, x, COL.cos, 2.6); }
            /* vinkelbågen, högst ett varv */
            var v = x > 360 ? x - 360 : x;
            n = Math.max(2, Math.ceil(v / 4)); d = '';
            for (i = 0; i <= n; i++) d += (i ? 'L' : 'M') + (CX + 17 * Math.cos(rad(v * i / n))).toFixed(1) + ' ' + (CY - 17 * Math.sin(rad(v * i / n))).toFixed(1);
            if (v > 2) svg.appendChild(mk('path', { d: d, fill: 'none', stroke: COL.axis, 'stroke-width': 1.4 }));
            linje(CX, CY, px, py, COL.axis, 1.8);
            if (visaS) {
                linje(px, CY, px, py, COL.sin, 3.2);
                linje(gx, CY, gx, py, COL.sin, 3.2);
                if (state.typ === 'sin') linje(px, py, gx, py, COL.axis, 1.2, { 'stroke-dasharray': '4 4' });
                prick(gx, py, COL.sin, 4.5);
            }
            if (visaC) {
                linje(CX, CY, px, CY, COL.cos, 3.2);
                linje(gx + (visaS ? 3 : 0), CY, gx + (visaS ? 3 : 0), CY - R * c, COL.cos, 3.2);
                prick(gx, CY - R * c, COL.cos, 4.5);
            }
            prick(px, py, COL.axis, 6.5);
        }

        /* ---- formlerna under scenen ---- */
        function kat(d, t) {
            d.style.display = t ? '' : 'none';
            if (window.katex) { try { window.katex.render(t, d, { throwOnError: false }); return; } catch (e) { /* som text */ } }
            d.textContent = t;
        }
        function rell(v) { return Math.abs(v - Math.round(v * 100) / 100) < 1e-9 ? '=' : '\\approx'; }
        function radTex(g) {
            if (!g) return '0';
            function sgd(a, b) { return b ? sgd(b, a % b) : a; }
            var k = sgd(g, 180), t = g / k, m = 180 / k;
            if (m > 12) return tex(rad(g));
            return m === 1 ? (t === 1 ? '' : t) + '\\pi' : '\\dfrac{' + (t === 1 ? '' : t) + '\\pi}{' + m + '}';
        }
        function formler() {
            var g = Math.round(state.x), arg = state.rad ? radTex(g) : g + '^\\circ', s = Math.sin(rad(g)), c = Math.cos(rad(g));
            function f(namn, v, col) { return '\\textcolor{' + col + '}{\\' + namn + ' ' + arg + ' ' + rell(v) + ' ' + tex(v) + '}'; }
            kat(fA, state.typ === 'cos' ? f('cos', c, COL.cos) : f('sin', s, COL.sin));
            kat(fB, state.typ === 'bada' ? f('cos', c, COL.cos) : '');
            var t;
            if (g === 720) t = 'Två hela varv. Kurvan har upprepats två gånger.';
            else if (g > 360) t = 'Vinkeln är ett helt varv plus ' + (g - 360) + '°. Punkten är på samma ställe som vid ' + (g - 360) + '°, så värdena är desamma.';
            else if (g === 360) t = 'Ett helt varv. Härifrån upprepas kurvan. Perioden är 360°, eller 2π i radianer.';
            else if (state.typ === 'sin') t = s > 1e-9 ? 'Punkten ligger ovanför <span class="var-compound"><em>x</em>-axeln</span>, så sinus är positivt.' : s < -1e-9 ? 'Punkten ligger under <span class="var-compound"><em>x</em>-axeln</span>, så sinus är negativt.' : 'Punkten ligger på <span class="var-compound"><em>x</em>-axeln</span>, så sinus är 0.';
            else if (state.typ === 'cos') t = c > 1e-9 ? 'Punkten ligger till höger om <span class="var-compound"><em>y</em>-axeln</span>, så cosinus är positivt.' : c < -1e-9 ? 'Punkten ligger till vänster om <span class="var-compound"><em>y</em>-axeln</span>, så cosinus är negativt.' : 'Punkten ligger på <span class="var-compound"><em>y</em>-axeln</span>, så cosinus är 0.';
            else t = 'Cosinuskurvan är sinuskurvan förskjuten 90° åt vänster.';
            note.innerHTML = t;
        }
        function uppdatera(fran) {
            LAGEN.forEach(function (l, i) {
                knappar[i].classList.toggle('active', l.id === state.typ);
                if (l.id === state.typ && instr.innerHTML !== l.instr) instr.innerHTML = l.instr;
            });
            spela.textContent = anim ? 'Pausa' : 'Rita kurvan';
            sl.value = Math.round(state.x);
            if (fran !== 'falt') falt.value = String(Math.round(state.x));
            var p = state.x / MAX * 100;
            sl.style.background = 'linear-gradient(to right, ' + COL.sin + ' ' + p + '%, ' + COL.track + ' ' + p + '%)';
            rita(); formler();
        }
        uppdatera();
        return { destroy: function () { stopp(); el.innerHTML = ''; } };
    }
    window.VISUALISERINGAR = window.VISUALISERINGAR || {};
    window.VISUALISERINGAR['ma4-1.10'] = { mount: mount };
})();
