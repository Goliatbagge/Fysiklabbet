/*
 * sidhuvud.js — menyknappen i sidhuvudet på smal skärm (≤ 600 px).
 *
 * På en telefon tog huvudmenyn tre rader. Skriptet lägger en knapp "Meny"
 * i varje .lab-header och fäller ut menyn som ett ark under sidhuvudet
 * (CSS:en står i styles-laborans.css, avsnittet "Menyknappen"). Menyns
 * innehåll är oförändrat: det är samma <nav class="lab-nav"> som på bred
 * skärm, bara visad på ett annat sätt.
 *
 * Tillstånden sitter på <html> (har-menyknapp, meny-oppen), inte på
 * .lab-header. Startsidan ritar sidhuvudet med React och skriver om dess
 * className när man skrollar; en klass vi själva satt där skulle då
 * försvinna. Utan skriptet syns menyn som förut, eftersom den döljs först
 * när har-menyknapp finns.
 *
 * Sidhuvuden som React ritar efter att skriptet körts hittas med en
 * MutationObserver, som släpper så snart knappen är på plats.
 */
(function () {
    'use strict';
    var html = document.documentElement;
    var knapp = null;

    function stang() {
        if (!html.classList.contains('meny-oppen')) return;
        html.classList.remove('meny-oppen');
        if (knapp) {
            knapp.setAttribute('aria-expanded', 'false');
            knapp.querySelector('.lab-meny-text').textContent = 'Meny';
        }
    }

    function forbered() {
        var h = document.querySelector('.lab-header');
        if (!h || h.querySelector('.lab-meny-knapp')) return !!h;
        var inner = h.querySelector('.lab-header-inner');
        var nav = h.querySelector('.lab-nav');
        if (!inner || !nav) return false;
        if (!nav.id) nav.id = 'lab-huvudmeny';
        knapp = document.createElement('button');
        knapp.type = 'button';
        knapp.className = 'lab-meny-knapp';
        knapp.setAttribute('aria-expanded', 'false');
        knapp.setAttribute('aria-controls', nav.id);
        knapp.innerHTML = '<span class="lab-meny-ikon" aria-hidden="true"><i></i><i></i></span>' +
            '<span class="lab-meny-text">Meny</span>';
        knapp.addEventListener('click', function (e) {
            e.stopPropagation();
            var oppen = html.classList.toggle('meny-oppen');
            knapp.setAttribute('aria-expanded', oppen ? 'true' : 'false');
            knapp.querySelector('.lab-meny-text').textContent = oppen ? 'Stäng' : 'Meny';
        });
        inner.insertBefore(knapp, nav);
        // En länk i arket stänger det (även länkar till samma sida, som
        // katalog.html#fy2, där ingen omladdning sker).
        nav.addEventListener('click', function (e) {
            if (e.target.closest && e.target.closest('a[href]')) stang();
        });
        html.classList.add('har-menyknapp');
        return true;
    }

    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') stang(); });
    document.addEventListener('click', function (e) {
        if (!html.classList.contains('meny-oppen')) return;
        if (e.target.closest && e.target.closest('.lab-header')) return;
        stang();
    });
    window.addEventListener('resize', function () { if (window.innerWidth > 600) stang(); });

    function start() {
        if (forbered()) return;
        var mo = new MutationObserver(function () { if (forbered()) mo.disconnect(); });
        mo.observe(document.body, { childList: true, subtree: true });
        setTimeout(function () { mo.disconnect(); }, 15000);
    }
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start);
    else start();
})();
