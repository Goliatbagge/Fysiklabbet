/* jul.js: snön och tomtens släde i katalogens julläge.
 *
 * Laddas av katalog.html först när besökaren slår på julen (JulRemsa), till-
 * sammans med jul.css och data/teori/jul.js (den juliga texten, byggs av
 * data/teori/build.js ur data/teori/jul/*.js).
 *
 *   JUL.pa()   sätter klassen "jul" på body, startar snön och släden
 *   JUL.av()   tar bort alltihop
 *   JUL.slade()  skickar i väg släden direkt (för provning)
 *
 * Allt ritas i ett lager ovanpå sidan som aldrig tar emot klick, så att
 * presentationsläget och simuleringarna fungerar precis som vanligt.
 */
(function () {
    'use strict';
    if (window.JUL) return;

    /* Tid till första turen och mellan turerna, i sekunder. */
    var TURER = { pres: { forst: 5, sedan: 40 }, sida: { forst: 4, sedan: 60 } };
    var TURTID = 7;                       /* sekunder över skärmen */

    /* ── Släden ─────────────────────────────────────────────────────── */
    function ben(x, y, klass, farg) {
        return '<g class="' + klass + '" style="transform-origin:' + x + 'px ' + y + 'px">' +
            '<path d="M' + (x - 5) + ' ' + (y - 6) + ' C' + (x - 4) + ' ' + (y + 8) + ' ' + (x - 1) + ' ' + (y + 14) + ' ' + (x - 3) + ' ' + (y + 30) +
            ' L' + (x + 2) + ' ' + (y + 30) + ' C' + (x + 4) + ' ' + (y + 15) + ' ' + (x + 6) + ' ' + (y + 8) + ' ' + (x + 6) + ' ' + (y - 6) + ' Z" fill="' + farg + '"/>' +
            '<path d="M' + (x - 4) + ' ' + (y + 29) + ' h7 l1.500 6 h-9 Z" fill="#33210f"/></g>';
    }
    function ren(dx, rudolf) {
        var mork = '#7f5229', ljus = '#a87040';
        return '<g transform="translate(' + dx + ' 0)"><g class="jul-ren">' +
            ben(41, 92, 'jul-ben-b', mork) + ben(81, 92, 'jul-ben-a', mork) +
            /* svansen */
            '<path d="M27 70 C18 64 14 68 15 75 C19 79 25 79 30 77 Z" fill="#f3e6d2"/>' +
            /* kroppen, halsen och huvudet i ett stycke */
            '<path d="M27 82 C24 68 36 62 52 63 C66 65 76 62 84 52 C89 45 91 37 94 31 C97 25 104 23 110 26 C117 29 125 35 130 39 C134 43 131 49 125 49 C117 50 111 49 108 51 C106 62 104 76 96 86 C90 94 80 97 70 96 C58 95 49 98 40 98 C32 98 28 91 27 82 Z" fill="' + ljus + '"/>' +
            '<path d="M44 97 C54 97 62 94 72 96 C82 97 91 93 96 86 C88 90 78 89 68 88 C58 88 50 92 44 97 Z" fill="#dcb98f"/>' +
            '<path d="M86 54 C92 60 101 62 107 58 C107 64 106 70 104 75 C96 72 88 66 82 58 Z" fill="#f3e6d2"/>' +
            /* örat, ögat */
            '<path d="M97 30 C90 25 84 26 80 29 C85 35 91 36 97 35 Z" fill="' + mork + '"/>' +
            '<circle cx="111" cy="35" r="2.300" fill="#1c120a"/><circle cx="111.800" cy="34.200" r="0.800" fill="#fff"/>' +
            /* hornen */
            '<path d="M101 25 C98 14 90 12 87 2 M95 14 C89 14 84 12 80 8 M105 25 C106 14 113 11 114 1 M109 13 C114 14 119 12 122 8" fill="none" stroke="#e8cf9f" stroke-width="3.200" stroke-linecap="round"/>' +
            /* mulen */
            (rudolf
                ? '<circle cx="131" cy="42" r="15" fill="url(#jul-glod)"/><circle cx="131" cy="42" r="5.800" fill="#f2281c"/><circle cx="129.200" cy="40" r="1.700" fill="#fff" opacity="0.85"/>'
                : '<ellipse cx="130" cy="42" rx="3.600" ry="3.200" fill="#33210f"/>') +
            /* selen */
            '<path d="M84 52 C88 66 94 78 99 82" fill="none" stroke="#c81e2e" stroke-width="4"/><circle cx="91" cy="69" r="2.800" fill="#f3c64e"/>' +
            '<path d="M58 63 C56 76 57 88 60 96" fill="none" stroke="#c81e2e" stroke-width="4"/>' +
            ben(48, 92, 'jul-ben-a', ljus) + ben(90, 88, 'jul-ben-b', ljus) +
            '</g></g>';
    }
    function sladeSvg() {
        var s = '<svg viewBox="0 -12 640 152" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">' +
            '<defs><radialGradient id="jul-glod"><stop offset="0" stop-color="#ff5b3a" stop-opacity="0.85"/><stop offset="1" stop-color="#ff5b3a" stop-opacity="0"/></radialGradient>' +
            '<linearGradient id="jul-gron" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2f8a55"/><stop offset="1" stop-color="#175232"/></linearGradient></defs>';
        /* tömmarna */
        s += '<path d="M160 70 C220 92 250 76 292 70 M320 72 C370 84 400 76 440 70 M470 72 C510 84 540 76 590 70" fill="none" stroke="#5b2a12" stroke-width="2.200"/>';
        /* säcken */
        s += '<path d="M22 74 C8 48 16 18 42 10 C44 4 52 2 58 7 C82 14 92 46 82 76 Z" fill="#b98548"/><path d="M42 10 C48 15 54 14 58 7" fill="none" stroke="#7d5526" stroke-width="3"/><path d="M34 26 C28 40 28 56 32 70 M64 24 C70 40 72 56 70 70" fill="none" stroke="#96682f" stroke-width="2"/>' +
            '<rect x="56" y="14" width="26" height="24" rx="2" transform="rotate(14 69 26)" fill="#f5f0e4"/><path d="M69 13 L64 38 M57 22 L82 28" stroke="#c81e2e" stroke-width="4"/>' +
            '<rect x="20" y="24" width="20" height="20" rx="2" transform="rotate(-16 30 34)" fill="#3c69b8"/><path d="M27 25 L33 44 M20 38 L40 31" stroke="#f3c64e" stroke-width="3"/>';
        /* tomten */
        s += '<path d="M86 88 C82 58 92 42 110 42 C130 42 140 60 138 90 Z" fill="#d92635"/><path d="M106 44 C104 60 104 74 106 90 h9 C113 74 113 60 115 44 Z" fill="#fff7ee"/>' +
            '<rect x="84" y="72" width="56" height="8" fill="#26190f"/><rect x="105" y="70" width="12" height="12" rx="2" fill="#f3c64e"/><rect x="108.500" y="73.500" width="5" height="5" fill="#26190f"/>' +
            /* armen som håller tömmarna */
            '<path d="M114 54 C126 52 138 60 152 66 L149 76 C136 73 124 72 114 68 Z" fill="#b9172a"/><rect x="146" y="63" width="7" height="14" rx="3" transform="rotate(16 149 70)" fill="#fff7ee"/><circle cx="158" cy="72" r="6" fill="#2b6b45"/>' +
            /* huvudet, skägget, luvan */
            '<circle cx="114" cy="28" r="14" fill="#f2bf9b"/>' +
            '<path d="M100 28 C98 46 106 56 118 55 C131 54 134 42 129 31 C124 36 118 33 113 35 C107 36 103 33 100 28 Z" fill="#fff"/>' +
            '<path d="M111 35 C117 31 123 32 129 34 C124 40 116 40 111 35 Z" fill="#efe9df"/>' +
            '<circle cx="127.500" cy="29.500" r="3.400" fill="#e8937a"/><circle cx="119.500" cy="25" r="1.700" fill="#26190f"/>' +
            '<path d="M99 20 C99 4 112 -6 124 2 C114 0 104 -4 88 6 C82 10 80 16 78 20 C84 16 92 14 99 20 Z" fill="#d92635"/><path d="M99 20 C98 6 110 -4 122 2 C130 7 130 14 129 20 Z" fill="#d92635"/>' +
            '<rect x="95" y="15" width="37" height="9" rx="4.500" fill="#fff"/><circle cx="77" cy="21" r="5.500" fill="#fff"/>';
        /* själva släden */
        s += '<path d="M8 58 C10 52 18 52 20 60 C26 80 40 84 62 84 H140 C150 84 158 78 163 66 C166 58 176 60 174 69 C169 92 160 108 136 108 H50 C24 108 8 88 8 58 Z" fill="url(#jul-gron)"/>' +
            '<path d="M16 66 C22 88 38 94 60 94 H140 C154 94 162 86 168 72" fill="none" stroke="#f3c64e" stroke-width="3"/>' +
            '<path d="M76 101 l3 -4 3 4 -3 4 Z M96 101 l3 -4 3 4 -3 4 Z M116 101 l3 -4 3 4 -3 4 Z" fill="#f3c64e"/>' +
            '<path d="M48 108 V124 M132 108 V124" stroke="#c9962b" stroke-width="5"/>' +
            '<path d="M14 118 C18 126 26 126 36 126 H164 C184 126 192 112 184 102 C178 96 170 102 174 108" fill="none" stroke="#e0ad3c" stroke-width="5.500" stroke-linecap="round"/>';
        s += ren(206, false) + ren(352, false) + ren(498, true);
        return s + '</svg>';
    }

    /* ── Lagret ─────────────────────────────────────────────────────── */
    var lager = null, duk = null, ctx = null, slade = null, slinga = null;
    var flingor = [], gnistor = [], bilder = [];
    var B = 0, H = 0, raf = 0, sist = 0, tid = 0;
    var tur = null, nasta = 0, iPres = false;

    function flingbild(storlek, kristall) {
        var c = document.createElement('canvas'), n = Math.ceil(storlek * 2 + 6);
        c.width = c.height = n;
        var g = c.getContext('2d');
        g.translate(n / 2, n / 2);
        /* en kall blå kant gör att flingan syns även mot det ljusa arket */
        g.shadowColor = 'rgba(88,124,170,0.75)';
        g.shadowBlur = 2.5;
        if (!kristall) {
            g.fillStyle = '#fff';
            g.beginPath(); g.arc(0, 0, storlek * 0.6, 0, 7); g.fill();
        } else {
            g.strokeStyle = '#fff';
            g.lineWidth = Math.max(1.1, storlek * 0.14);
            g.lineCap = 'round';
            for (var i = 0; i < 6; i++) {
                g.rotate(Math.PI / 3);
                g.beginPath();
                g.moveTo(0, 0); g.lineTo(0, -storlek);
                g.moveTo(0, -storlek * 0.5); g.lineTo(storlek * 0.28, -storlek * 0.78);
                g.moveTo(0, -storlek * 0.5); g.lineTo(-storlek * 0.28, -storlek * 0.78);
                g.stroke();
            }
        }
        return c;
    }
    function nyFlinga(y) {
        var djup = Math.random();               /* 0 = långt bort, 1 = nära */
        return {
            x: Math.random() * B, y: y === undefined ? -20 : y,
            v: 26 + 60 * djup, sving: 8 + Math.random() * 22, takt: 0.3 + Math.random() * 0.7,
            fas: Math.random() * 7, rot: Math.random() * 7, snurr: (Math.random() - 0.5) * 0.9,
            bild: bilder[djup < 0.55 ? Math.floor(Math.random() * 3) : 3 + Math.floor(Math.random() * 3)],
            a: 0.55 + 0.4 * djup
        };
    }
    function matt() {
        B = duk.width = window.innerWidth;
        H = duk.height = window.innerHeight;
        var n = Math.round(Math.min(130, Math.max(34, B * H / 10500)));
        while (flingor.length < n) flingor.push(nyFlinga(Math.random() * H));
        flingor.length = n;
    }

    function startaTur() {
        var w = Math.min(iPres ? 560 : 440, B * 0.72);
        var hoger = Math.random() < 0.7;         /* oftast från vänster till höger */
        tur = {
            t: 0, w: w, hoger: hoger,
            y0: H * (0.05 + Math.random() * 0.14), stig: H * (0.03 + Math.random() * 0.06)
        };
        slade.style.width = w + 'px';
        slade.style.display = 'block';
    }
    function ritaTur(dt) {
        tur.t += dt / TURTID;
        if (tur.t >= 1) {
            tur = null;
            slade.style.display = 'none';
            nasta = tid + (iPres ? TURER.pres : TURER.sida).sedan;
            return;
        }
        var t = tur.t, w = tur.w, hb = w * 152 / 640;
        var fram = -w + (B + 2 * w) * t;                      /* slädens bakkant */
        var x = tur.hoger ? fram : B - fram - w;
        var y = tur.y0 + tur.stig * (1 - 4 * t * (1 - t)) + 7 * Math.sin(t * 22);
        var lut = (tur.hoger ? 1 : -1) * (-7 * (1 - 2 * t) * -1 - 3.5 + 1.5 * Math.cos(t * 22));
        slade.style.transform = 'translate(' + x.toFixed(1) + 'px,' + y.toFixed(1) + 'px) rotate(' + lut.toFixed(2) + 'deg)' +
            (tur.hoger ? '' : ' scaleX(-1)');
        /* stjärnstoftet efter medarna */
        for (var i = 0; i < 2; i++) {
            gnistor.push({
                x: tur.hoger ? x + w * 0.04 : x + w * 0.96, y: y + hb * (0.6 + Math.random() * 0.3),
                vx: (tur.hoger ? -1 : 1) * (10 + Math.random() * 50), vy: 8 + Math.random() * 34,
                liv: 1, r: 1.2 + Math.random() * 2.2, f: Math.random() < 0.6 ? '#f5c542' : '#fff3c9'
            });
        }
    }

    function bildruta(nu) {
        raf = requestAnimationFrame(bildruta);
        var dt = Math.min(0.05, (nu - sist) / 1000 || 0);
        sist = nu; tid += dt;
        ctx.clearRect(0, 0, B, H);

        var pres = document.body.classList.contains('lab-pres-active');
        if (pres !== iPres) {
            iPres = pres;
            lager.classList.toggle('i-pres', pres);
            if (!tur) nasta = tid + (pres ? TURER.pres : TURER.sida).forst;
        }
        for (var i = 0; i < flingor.length; i++) {
            var f = flingor[i];
            f.y += f.v * dt; f.rot += f.snurr * dt;
            if (f.y > H + 20) flingor[i] = f = nyFlinga();
            ctx.globalAlpha = f.a;
            ctx.save();
            ctx.translate(f.x + f.sving * Math.sin(tid * f.takt + f.fas), f.y);
            ctx.rotate(f.rot);
            ctx.drawImage(f.bild, -f.bild.width / 2, -f.bild.height / 2);
            ctx.restore();
        }
        if (!tur && tid >= nasta) startaTur();
        if (tur) ritaTur(dt);
        gnistor = gnistor.filter(function (g) { return g.liv > 0; });
        gnistor.forEach(function (g) {
            g.liv -= dt / 1.3; g.x += g.vx * dt; g.y += g.vy * dt;
            ctx.globalAlpha = Math.max(0, g.liv);
            ctx.fillStyle = g.f;
            ctx.beginPath();
            for (var k = 0; k < 8; k++) {
                var r = k % 2 ? g.r * 0.8 : g.r * 2.2, v = k * Math.PI / 4;
                ctx.lineTo(g.x + r * Math.cos(v), g.y + r * Math.sin(v));
            }
            ctx.fill();
        });
        ctx.globalAlpha = 1;
    }

    /* En pennlösning eller simulering i helskärm ligger ovanför allt annat på
     * sidan. Flytta då in lagret i den, så att det snöar där också. */
    function flyttaLager() {
        if (!lager) return;
        var fs = document.fullscreenElement;
        var inne = !!fs && fs !== document.documentElement && fs !== document.body && !/^(VIDEO|IFRAME|CANVAS)$/.test(fs.tagName);
        (inne ? fs : document.body).appendChild(lager);
        lager.classList.toggle('i-ark', inne);
    }

    window.JUL = {
        pa: function () {
            if (lager) return;
            document.body.classList.add('jul');
            lager = document.createElement('div');
            lager.className = 'jul-lager';
            lager.setAttribute('aria-hidden', 'true');
            duk = document.createElement('canvas');
            slade = document.createElement('div');
            slade.className = 'jul-slade';
            slade.innerHTML = sladeSvg();
            slinga = document.createElement('div');
            slinga.className = 'jul-slinga jul-slinga-pres';
            lager.appendChild(duk); lager.appendChild(slade); lager.appendChild(slinga);
            document.body.appendChild(lager);
            ctx = duk.getContext('2d');
            if (!bilder.length) {
                bilder = [flingbild(2.4), flingbild(3.2), flingbild(4.2), flingbild(6.5, true), flingbild(8.5, true), flingbild(11, true)];
            }
            matt();
            window.addEventListener('resize', matt);
            document.addEventListener('fullscreenchange', flyttaLager);
            iPres = false;
            nasta = tid + TURER.sida.forst;
            sist = performance.now();
            raf = requestAnimationFrame(bildruta);
        },
        av: function () {
            document.body.classList.remove('jul');
            if (!lager) return;
            cancelAnimationFrame(raf);
            window.removeEventListener('resize', matt);
            document.removeEventListener('fullscreenchange', flyttaLager);
            lager.remove();
            lager = null; tur = null; gnistor = []; flingor = [];
        },
        slade: function () { if (lager && !tur) startaTur(); }
    };
})();
