/* rubrik-passa.js — stora rubriker får aldrig göra sidan bredare än skärmen.

   Ett långt ord i en avsnittsrubrik ("Exponentialfunktioner",
   "Förändringsfaktor") är bredare än en telefonskärm i rubrikens
   teckenstorlek, och eftersom ett ord inte bryts stack det ut och gav sidan
   vågrät skroll (uppmätt 2026-12-05: ma1c-4.11 blev 481 px bred på en 390 px
   skärm).

   Skriptet mäter varje stor rubrik och krymper teckenstorleken, en pixel i
   taget, tills det längsta ordet ryms. En rubrik som redan ryms rörs inte,
   så på bred skärm ser allt ut som förut. Chrome på datorn avstavar inte
   svenska (ingen ordlista), så hyphens: auto räcker inte. Reserven i CSS:en
   (overflow-wrap: break-word på samma rubriker) bryter ordet om skriptet
   inte körs eller om minsta storleken inte räcker.

   Laddas med defer i katalog.html och avsnitt.html. Följer React-vyn via en
   MutationObserver och mäter om vid resize och när teckensnitten laddats. */
(function () {
    'use strict';
    var SEL = '.lab-section-title, .lab-article-title, .lab-course-intro-title, .lab-katalog-title';
    var MIN = 20; // px, minsta teckenstorlek

    function passa(el, tvinga) {
        // Mät bara om när texten eller utrymmet ändrats: observatören ser
        // varje ändring på sidan, också avläsningar som uppdateras hela tiden.
        var nyckel = el.textContent + '|' + (el.parentElement ? el.parentElement.clientWidth : 0);
        if (!tvinga && el._passaNyckel === nyckel) return;
        el._passaNyckel = nyckel;
        if (el.dataset.passad) { el.style.fontSize = ''; delete el.dataset.passad; }
        if (!el.clientWidth) return;
        // Reserven i CSS:en bryter ordet; stäng av den medan vi mäter.
        el.style.overflowWrap = 'normal';
        if (el.scrollWidth > el.clientWidth + 1) {
            var f = parseFloat(getComputedStyle(el).fontSize);
            while (f > MIN && el.scrollWidth > el.clientWidth + 1) {
                f -= 1;
                el.style.fontSize = f + 'px';
            }
            el.dataset.passad = '1';
        }
        el.style.overflowWrap = '';
    }

    var vantar = false, tvinga = false;
    function passaAlla(alla) {
        if (alla === true) tvinga = true;
        if (vantar) return;
        vantar = true;
        requestAnimationFrame(function () {
            var t = tvinga;
            vantar = false; tvinga = false;
            var els = document.querySelectorAll(SEL);
            for (var i = 0; i < els.length; i++) passa(els[i], t);
        });
    }
    function passaOm() { passaAlla(true); }

    function start() {
        passaOm();
        new MutationObserver(function () { passaAlla(); }).observe(document.body, { childList: true, subtree: true, characterData: true });
        window.addEventListener('resize', passaOm);
        if (document.fonts && document.fonts.ready) document.fonts.ready.then(passaOm);
    }
    if (document.body) start();
    else document.addEventListener('DOMContentLoaded', start);
})();
