/* Dispositionen av sammanfattnings-sliden (::: sammanfattning) när den har
 * en animering eller figur direkt i rutan. Delas av katalog.html
 * (fitSammanfattning, presentationsläget) och sammanfattningar.html
 * (anpassa, bildspelet).
 *
 * Bakgrund (påpekat 2026-12-02, "Plan matematisk pendel" i fy2-2.5): en
 * animering eller figur direkt i sammanfattningen lades alltid som en remsa
 * över hela bredden. En smal scen lämnade då stora tomma ytor på var sida om
 * sig, och korten över och under trycktes ihop till liten text som var svår
 * att läsa även på projektor. Två lägen finns därför utöver remsan:
 *
 *  SIDA  (placering: sida i ::: minisim, minisim.js sätter .ms-sida och
 *        ritar en hög variant av scenen; här sätts .sam-sida): animeringen står i en egen smal,
 *        hög kolumn till höger, över alla kortrader. Korten prövas i två
 *        kolumnantal och det som ger störst text vinner.
 *  RUTA  (prövas automatiskt för en enkel animering eller en figur när det
 *        finns minst fyra kort): korten ligger tre i bredd, och scenen tar
 *        de två vänstra kolumnerna bredvid de kort som blir kvar. Det fyller
 *        luckan som annars blir i nedersta raden (fem kort = 3 + 2) och ger
 *        scenen plats att växa. Läget används BARA om texten blir minst en
 *        halv pixel större än med remsan, eller lika stor när remsan lämnar
 *        en tom plats i sista raden; en bred scen som redan fyller sin remsa
 *        behåller den alltså.
 *
 * I båda lägena växer scenens höjd (--sam-media-h, i em, så att den följer
 * storleksanpassningen) tills den fyller sin yta, men aldrig mer än att
 * etiketterna i den förblir rimliga i förhållande till brödtexten.
 * CSS:en ligger i styles-laborans.css intill de övriga sammanfattningsreglerna.
 */
(function () {
    'use strict';

    // Ledig höjd i en ruta som rutnätet sträckt ut: rutans höjd minus dess
    // innehåll (barn i flödet), padding och kant.
    function fri(box) {
        var kids = Array.prototype.filter.call(box.children, function (k) {
            var r = k.getBoundingClientRect();
            return (r.height > 0 || r.width > 0) && getComputedStyle(k).position !== 'absolute';
        });
        if (!kids.length) return 0;
        var top = Infinity, bot = -Infinity;
        kids.forEach(function (k) {
            var r = k.getBoundingClientRect();
            top = Math.min(top, r.top); bot = Math.max(bot, r.bottom);
        });
        var cs = getComputedStyle(box);
        return box.getBoundingClientRect().height - (bot - top) -
            parseFloat(cs.paddingTop) - parseFloat(cs.paddingBottom) -
            parseFloat(cs.borderTopWidth) - parseFloat(cs.borderBottomWidth) - 2;
    }

    // Låt scenen växa (--sam-media-h på rutan) tills den fyller sin yta.
    // h börjar på h0 em, och scenen blir aldrig högre än hMax em eller
    // bredare än bMax() px. Teckenstorleken räknas om efter varje steg.
    function vax(el, holder, scen, h0, hMax, bMax, maxH, storlek) {
        var h = h0;
        el.style.setProperty('--sam-media-h', h + 'em');
        var size = storlek(el, maxH);
        for (var i = 0; i < 8; i++) {
            var r = scen.getBoundingClientRect();
            if (!r.height) break;
            var aspekt = r.width / r.height;
            var nyPx = Math.min(r.height + Math.max(0, fri(holder)), bMax() / aspekt);
            var nyH = Math.min(hMax, Math.floor(nyPx / size * 10) / 10);
            if (nyH <= h + 0.2) break;
            h = nyH;
            el.style.setProperty('--sam-media-h', h + 'em');
            size = storlek(el, maxH);
        }
        return { h: h, size: size };
    }

    // Första kortraden: rad 2 när rutans rubrik ("Sammanfattning") syns som
    // egen rad, annars rad 1 (bildspelet i sammanfattningar.html döljer den).
    function forstaRad(el) {
        var t = el.querySelector(':scope > .lab-block-title');
        return t && t.getBoundingClientRect().height > 0 ? 2 : 1;
    }

    function sida(el, media, kort, maxH, storlek) {
        var scen = media.querySelector('.ms-sa-scen'), holder = media.querySelector('.ms-sa');
        if (!scen || !holder) return storlek(el, maxH);
        // Scenernas etiketter är ritade i 16–17 enheter. Scenen blir aldrig så
        // liten att de blir mindre än brödtexten och inte heller så stor att de
        // blir mer än 20 % större.
        var vbH = (scen.viewBox && scen.viewBox.baseVal && scen.viewBox.baseVal.height) || 200;
        var hMin = vbH / 16, hMax = 1.2 * vbH / 16;
        var bMax = function () { return el.clientWidth * 0.4; };
        media.classList.add('sam-sida');
        function satt(c) {
            el.style.gridTemplateColumns = 'repeat(' + c + ', minmax(0, 1fr)) auto';
            media.style.gridRow = forstaRad(el) + ' / span ' + Math.ceil(kort / c);
        }
        var bast = null;
        (kort <= 3 ? [1, 2] : [2, 3]).forEach(function (c) {
            el.style.fontSize = '';
            satt(c);
            var r = vax(el, holder, scen, hMin, hMax, bMax, maxH, storlek);
            r.c = c;
            if (!bast || r.size > bast.size || (r.size === bast.size && r.h > bast.h)) bast = r;
        });
        satt(bast.c);
        el.style.fontSize = bast.size + 'px';
        el.style.setProperty('--sam-media-h', bast.h + 'em');
        return storlek(el, maxH);
    }

    // Kandidat för RUTA: exakt en animering (en panel) eller figur direkt i rutan.
    function rutaMedia(el) {
        var m = Array.prototype.filter.call(el.children, function (c) {
            return (c.classList.contains('lab-minisim') && !c.classList.contains('ms-sida') &&
                    c.querySelector(':scope > .ms-sa-en')) ||
                   (c.classList.contains('lab-block-figur') && c.querySelector('svg'));
        });
        return m.length === 1 ? m[0] : null;
    }

    function rensa(el) {
        el.style.removeProperty('--sam-media-h');
        Array.prototype.forEach.call(el.children, function (c) {
            if (c.classList.contains('sam-ruta') || c.classList.contains('sam-sida')) {
                c.style.gridRow = '';
                c.style.gridColumn = '';
                c.classList.remove('sam-ruta', 'sam-sida');
            }
        });
    }

    // Huvudingången. Kolumnerna för remsan (standardläget) ska redan vara
    // satta på el. storlek(el, maxH) krymper/växer teckenstorleken så att
    // rutan fyller maxH och returnerar den. Returnerar vald teckenstorlek.
    function anpassa(el, kort, maxH, storlek) {
        var sidaMedia = kort ? el.querySelector(':scope > .lab-minisim.ms-sida') : null;
        if (sidaMedia) return sida(el, sidaMedia, kort, maxH, storlek);

        var stdKol = el.style.gridTemplateColumns;
        var s0 = storlek(el, maxH);
        var media = kort >= 4 ? rutaMedia(el) : null;
        if (!media) return s0;

        var arFigur = media.classList.contains('lab-block-figur');
        var scen = arFigur ? media.querySelector('svg') : media.querySelector('.ms-sa-scen');
        var holder = arFigur ? media : media.querySelector('.ms-sa');
        if (!scen || !holder) return s0;
        // Scenen ska aldrig bli mindre än i remsan.
        var h0 = Math.floor(scen.getBoundingClientRect().height / s0 * 10) / 10;
        if (!h0) return s0;

        el.style.fontSize = '';
        el.style.gridTemplateColumns = 'repeat(3, minmax(0, 1fr))';
        media.classList.add('sam-ruta');
        media.style.gridColumn = '1 / span 2';
        media.style.gridRow = (forstaRad(el) + 1) + ' / span ' + (kort - 3);
        var bMax = function () { return holder.clientWidth * 0.96; };
        var r = vax(el, holder, scen, h0, h0 * 2.2, bMax, maxH, storlek);
        // Lämnar remsans uppställning en tom plats i sista raden (fem kort i
        // tre kolumner) räcker det att texten blir lika stor.
        var kol = parseInt((/repeat\((\d+)/.exec(stdKol) || [])[1], 10) || 3;
        var lucka = kort % kol !== 0;
        if (r.size >= s0 + 0.5 || (lucka && r.size >= s0)) return storlek(el, maxH);

        // Remsan var lika bra: tillbaka till den.
        rensa(el);
        el.style.gridTemplateColumns = stdKol;
        el.style.fontSize = s0 + 'px';
        return storlek(el, maxH);
    }

    window.SAM_DISPOSITION = { anpassa: anpassa, rensa: rensa };
})();
