/* ma3c-6.3b.js: visualiseringen "Ekvationens lösningar i enhetscirkeln".
 * Hör till ma3c-6.3 (sinus och cosinus) och ma3c-6.4 (tangens, med sinus
 * och cosinus att jämföra med).
 *
 * Kärninsikt: värdet a bestämmer en linje, och linjen skär cirkeln i två
 * punkter. Symmetrin mellan punkterna ger den andra lösningen:
 *   sin v = a: vågrät linje, spegling i y-axeln, 180° − v₁
 *   cos v = a: lodrät linje, spegling i x-axeln, 360° − v₁
 *   tan v = a: linje genom origo med lutningen a, ett halvt varv, v₁ + 180°
 *
 * Bara grader och intervallet 0° till 360°: sinuskurvan och lösningsformlerna
 * med n kommer först i ma4 (ma4-1.3.js).
 * Kortet har klassen vis-stortext (se vis-smal.js). */
(function () {
    'use strict';
    var W = 370, H = 304, CX = 185, CY = 152, R = 100;
    var COL = { axis: '#1f2530', linje: '#c8324a', andra: '#2563c9', track: 'rgba(15,22,32,0.22)' };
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
    function eq(v) { return Math.abs(v - Math.round(v * 10) / 10) < 1e-7 ? '=' : '\\approx'; }

    var LAGEN = {
        sin: { knapp: 'sin&nbsp;<em>v</em> = <em>a</em>', min: -1.5, max: 1.5, start: 0.5,
               instr: 'Dra den vågräta linjen uppåt och nedåt. Lösningarna är vinklarna till punkterna där den skär cirkeln. ' +
                      'Vad händer när <em>a</em> är negativt? Och när <em>a</em> är större än 1?' },
        cos: { knapp: 'cos&nbsp;<em>v</em> = <em>a</em>', min: -1.5, max: 1.5, start: 0.5,
               instr: 'Dra den lodräta linjen åt sidorna. Hur ligger de två punkterna i förhållande till varandra?' },
        tan: { knapp: 'tan&nbsp;<em>v</em> = <em>a</em>', min: -5, max: 5, start: 2,
               instr: 'Dra i linjen genom origo. Lutningen är <em>a</em>, alltså tangensvärdet. ' +
                      'Hur långt är det mellan de två lösningarna?' }
    };

    function bygg(ordning) { return function mount(el) {
        var state = { typ: ordning[0], a: 0 };
        function div(cls, parent) {
            var d = document.createElement('div');
            d.className = cls;
            parent.appendChild(d);
            return d;
        }
        el.innerHTML = '';
        var card = div('lab-graf-card lab-vis vis-stortext', el);
        div('lab-graf-title', card).textContent = 'Ekvationens lösningar i enhetscirkeln';
        var stegRad = div('lab-vis-steps', card), instr = div('lab-vis-instr', card);
        var scen = div('lab-graf-scene lab-vis-scene', card);
        function mk(namn, a, text) {
            var e = document.createElementNS(NS, namn);
            for (var k in a) e.setAttribute(k, a[k]);
            if (text != null) e.textContent = text;
            return e;
        }
        var svg = mk('svg', { viewBox: '0 0 ' + W + ' ' + H, width: 480, height: Math.round(480 * H / W),
            'font-family': 'DM Sans, system-ui, sans-serif', role: 'img',
            'aria-label': 'Enhetscirkeln med en linje som går att dra. Vinklarna till punkterna där linjen skär cirkeln är ekvationens lösningar.' });
        svg.classList.add('lab-graf-svg');
        svg.style.cursor = 'default';
        svg.style.touchAction = 'none';
        scen.appendChild(svg);
        var fA = div('lab-vis-formel', card), fB = div('lab-vis-formel', card), note = div('lab-vis-note', card);
        var ctr = div('lab-graf-controls', card), foot = div('lab-graf-foot', card);

        var knappar = ordning.map(function (t) {
            var b = document.createElement('button');
            b.type = 'button'; b.className = 'lab-vis-step';
            b.innerHTML = LAGEN[t].knapp;
            b.addEventListener('click', function () { tillTyp(t); });
            stegRad.appendChild(b);
            return b;
        });

        /* ---- glidare och sifferfält ---- */
        var rad1 = div('lab-graf-row', ctr), lbl = document.createElement('label');
        lbl.className = 'lab-graf-lbl';
        var namn = document.createElement('em'); namn.textContent = 'a'; lbl.appendChild(namn);
        var sl = document.createElement('input'), falt = document.createElement('input');
        sl.type = 'range'; sl.className = 'lab-graf-slider'; sl.step = 0.05;
        falt.type = 'number'; falt.className = 'lab-graf-num'; falt.step = 0.05;
        [sl, falt].forEach(function (x) { x.setAttribute('aria-label', 'Värdet a'); });
        lbl.appendChild(sl); rad1.appendChild(lbl); rad1.appendChild(falt);
        function satt(a, fran) {
            if (!isFinite(a)) return;
            var L = LAGEN[state.typ];
            state.a = Math.round(clamp(a, L.min, L.max) * (fran === 'falt' ? 1000 : 20)) / (fran === 'falt' ? 1000 : 20);
            if (fran !== 'sl') sl.value = state.a;
            if (fran !== 'falt') falt.value = String(state.a);
            var p = (state.a - L.min) / (L.max - L.min) * 100;
            sl.style.background = 'linear-gradient(to right, ' + COL.linje + ' ' + p + '%, ' + COL.track + ' ' + p + '%)';
            rita(); formler();
        }
        sl.addEventListener('input', function () { satt(parseFloat(sl.value), 'sl'); });
        falt.addEventListener('input', function () { satt(parseFloat(falt.value), 'falt'); });
        falt.addEventListener('blur', function () { falt.value = String(state.a); });
        var om = document.createElement('button');
        om.type = 'button'; om.className = 'lab-graf-reset'; om.textContent = 'Börja om';
        om.addEventListener('click', function () { tillTyp(ordning[0]); });
        foot.appendChild(om);
        function tillTyp(t) {
            state.typ = t;
            var L = LAGEN[t];
            sl.min = falt.min = L.min; sl.max = falt.max = L.max;
            instr.innerHTML = L.instr;
            knappar.forEach(function (b, i) { b.classList.toggle('active', ordning[i] === t); });
            satt(L.start);
        }

        /* ---- lösningarna: räknarens v1 och den andra, v2 ---- */
        function losning() {
            var a = state.a, g = 180 / Math.PI;
            if (state.typ === 'tan') { var t = Math.atan(a) * g; return { v1: t, v2: t + 180 }; }
            if (Math.abs(a) > 1) return null;
            if (state.typ === 'sin') { var s = Math.asin(a) * g; return { v1: s, v2: 180 - s }; }
            var c = Math.acos(a) * g;
            return { v1: c, v2: 360 - c };
        }

        /* ---- dra i linjen ---- */
        var drar = false;
        function flytta(e) {
            var r = svg.getBoundingClientRect();
            var x = ((e.clientX - r.left) * W / r.width - CX) / R, y = (CY - (e.clientY - r.top) * H / r.height) / R;
            if (state.typ === 'sin') satt(y);
            else if (state.typ === 'cos') satt(x);
            else if (Math.abs(x) > 0.02) satt(y / x);
        }
        svg.addEventListener('pointermove', function (e) { if (drar) flytta(e); });
        function slapp() { drar = false; }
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
        function text(x, y, delar, col, ank) {
            var t = mk('text', { x: x.toFixed(1), y: y.toFixed(1), 'font-size': 16, fill: col, 'text-anchor': ank || 'middle' });
            delar.forEach(function (d) {
                t.appendChild(mk('tspan', d.charAt(0) === '*' ? { 'font-style': 'italic' } : {}, d.replace(/^\*/, '')));
            });
            svg.appendChild(t);
        }
        function pa(d, r) { return [CX + r * Math.cos(rad(d)), CY - r * Math.sin(rad(d))]; }
        function bage(d, r, col) {
            if (Math.abs(d) < 2) return;
            var n = Math.max(2, Math.ceil(Math.abs(d) / 4)), s = '', i, q;
            for (i = 0; i <= n; i++) {
                q = pa(d * i / n, r);
                s += (i ? 'L' : 'M') + q[0].toFixed(1) + ' ' + q[1].toFixed(1);
            }
            svg.appendChild(mk('path', { d: s, fill: 'none', stroke: col, 'stroke-width': 1.7 }));
        }
        function punkt(d, col, index) {
            var p = pa(d, R), c = Math.cos(rad(d)), s = Math.sin(rad(d));
            var hoger = c > 1e-6 || (Math.abs(c) <= 1e-6 && s > 0);
            svg.appendChild(mk('circle', { cx: p[0], cy: p[1], r: 5, fill: col }));
            /* namnet utanför cirkeln, aldrig på axlarna eller på linjen */
            var x = p[0] + (hoger ? 9 : -9), y = p[1] + (s >= -1e-6 ? -9 : 21);
            if (state.typ === 'tan') {
                /* linjen fortsätter utanför cirkeln: vrid namnet bort från den,
                   mot kvadrantens mitt där det också går fritt från axlarna */
                var u = Math.atan(state.a) / Math.PI * 180, m = u >= 0 ? 45 : -45;
                var z = pa(d + (Math.abs(u) < 45 ? 1 : -1) * (m > 0 ? 11 : -11), R + 17);
                text(z[0], z[1] + 5, ['*v', index], col, 'middle');
                return;
            }
            text(x, y, ['*v', index], col, hoger ? 'start' : 'end');
        }

        function rita() {
            while (svg.firstChild) svg.removeChild(svg.firstChild);
            var a = state.a, L = losning(), k = 1.24;
            svg.appendChild(mk('circle', { cx: CX, cy: CY, r: R, fill: 'none', stroke: COL.axis, 'stroke-width': 1.5 }));
            linje(CX - R - 48, CY, CX + R + 60, CY, COL.axis, 1.4);
            linje(CX, CY + R + 46, CX, CY - R - 38, COL.axis, 1.4);
            svg.appendChild(mk('polygon', { fill: COL.axis, points: (CX + R + 69) + ',' + CY + ' ' + (CX + R + 60) + ',' + (CY - 4.5) + ' ' + (CX + R + 60) + ',' + (CY + 4.5) }));
            svg.appendChild(mk('polygon', { fill: COL.axis, points: CX + ',' + (CY - R - 47) + ' ' + (CX - 4.5) + ',' + (CY - R - 38) + ' ' + (CX + 4.5) + ',' + (CY - R - 38) }));
            text(CX + R + 66, CY + 20, ['*x'], COL.axis);
            text(CX - 13, CY - R - 34, ['*y'], COL.axis);

            var p, q;
            if (state.typ === 'sin') { p = [CX - 142, CY - R * a]; q = [CX + 142, CY - R * a]; }
            else if (state.typ === 'cos') { p = [CX + R * a, CY - 142]; q = [CX + R * a, CY + 142]; }
            else { p = pa(L.v2, R * k); q = pa(L.v1, R * k); }
            linje(p[0], p[1], q[0], q[1], COL.linje, 2, state.typ === 'tan' ? {} : { 'stroke-dasharray': '6 4' });
            if (L) {
                var en = state.typ !== 'tan' && Math.abs(a) === 1;
                if (state.typ !== 'tan') {
                    var P = pa(L.v1, R), Q = pa(L.v2, R);
                    linje(CX, CY, P[0], P[1], COL.axis, 1.8);
                    if (!en) linje(CX, CY, Q[0], Q[1], COL.andra, 1.8);
                }
                bage(L.v1, 38, COL.axis);
                if (!en) { bage(L.v2, 22, COL.andra); punkt(L.v2, COL.andra, '₂'); }
                punkt(L.v1, COL.axis, '₁');
            }
            var grepp = linje(p[0], p[1], q[0], q[1], 'rgba(0,0,0,0)', 34);
            grepp.style.cursor = 'grab';
            grepp.addEventListener('pointerdown', function (e) {
                drar = true;
                try { svg.setPointerCapture(e.pointerId); } catch (err) { /* äldre webbläsare */ }
                e.preventDefault();
            });
        }

        /* ---- formlerna under scenen ---- */
        function kat(d, t) {
            d.style.display = t ? '' : 'none';
            if (window.katex) { try { window.katex.render(t, d, { throwOnError: false }); return; } catch (e) { /* som text */ } }
            d.textContent = t;
        }
        function gr(v) { return tex(v, 1) + '^\\circ'; }
        function bla(t) { return '\\textcolor{' + COL.andra + '}{' + t + '}'; }
        function formler() {
            var a = state.a, t = state.typ, L = losning(), A = tex(a, 3);
            if (!L) {
                kat(fA, '\\' + t + ' v = ' + A); kat(fB, '');
                note.innerHTML = 'Linjen ligger utanför cirkeln, så ekvationen saknar lösning.';
                return;
            }
            var v1 = L.v1, v2 = L.v2, e = eq(v1);
            kat(fA, 'v_1 = \\' + t + '^{-1}(' + A + ') ' + e + ' ' + gr(v1));
            kat(fB, bla('v_2 = ' + (t === 'sin' ? '180^\\circ - v_1' : t === 'cos' ? '360^\\circ - v_1' : 'v_1 + 180^\\circ') + ' ' + e + ' ' + gr(v2)));
            var par = t === 'tan' ? 'Det skiljer ett halvt varv, 180°, mellan punkterna. De ligger på samma linje.' :
                'Punkterna är spegelbilder i <span class="var-compound"><em>' + (t === 'sin' ? 'y' : 'x') + '</em>-axeln</span>.';
            if (t === 'cos' && a === -1) par = 'Linjen nuddar cirkeln i en enda punkt. Ekvationen har en lösning, 180°.';
            else if (t === 'cos' && a === 1) par = 'Linjen nuddar cirkeln i en enda punkt, men både 0° och 360° ligger i intervallet.';
            else if (t === 'sin' && Math.abs(a) === 1) {
                kat(fB, '');
                par = 'Linjen nuddar cirkeln i en enda punkt. Ekvationen har en lösning, ' + (a > 0 ? '90°.' : '−90° + 360° = 270°.');
            } else if (a === 0 && t !== 'cos') par = 'Här ligger 0°, 180° och 360° alla i intervallet.';
            else if (v1 < 0) par = 'Räknarens vinkel <em>v</em>₁ är negativ. ' + (t === 'tan' ? 'Lägg till 180° två gånger' : 'Lägg till 360°') + ': <span class="var-compound">' +
                    fmt(v1, 1) + (t === 'tan' ? '° + 2 · 180° ' : '° + 360° ') + (e === '=' ? '=' : '≈') + ' ' + fmt(v1 + 360, 1) + '°.</span> ' + (t === 'tan' ? par : '');
            note.innerHTML = par;
        }

        tillTyp(ordning[0]);
        return { destroy: function () { el.innerHTML = ''; } };
    }; }

    window.VISUALISERINGAR = window.VISUALISERINGAR || {};
    window.VISUALISERINGAR['ma3c-6.3'] = { mount: bygg(['sin', 'cos']) };
    window.VISUALISERINGAR['ma3c-6.4'] = { mount: bygg(['tan', 'sin', 'cos']) };
})();
