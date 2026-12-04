/* prefixtabell.js — knapparna "Visa endast tiopotenser med prefix" och
   "Som i formelbladet" under prefixtabellen (ma1c-1.9, infört 2026-12-04).

   Teorin visar prefixen som en STÅENDE tabell med en rad per tiopotens från
   10^12 till 10^-12, även de som saknar prefix (tomma rader, ljusare text).
   Knappen gör om den till formelbladets LIGGANDE tabell (Beteckning, Namn och
   Tiopotens som rader, ett prefix per kolumn) i två animerade steg:

     1. De tomma raderna krymper och tonas bort, raderna med prefix glider ihop.
     2. Tabellen "läggs ned": varje cell flyger från sin plats i den stående
        tabellen till sin plats i den liggande, en kolumn i taget, medan
        rutans höjd krymper (FLIP-animering).

   Knappen "Visa endast tiopotenser med prefix" gör bara steg 1, så att
   tabellen står kvar men utan de tomma raderna. Övergångarna tillbaka gör
   samma steg baklänges. Tabellen känns igen på rubrikraden
   Beteckning | Namn | Tiopotens; md-filen innehåller en vanlig
   markdown-tabell och behöver ingen egen blocktyp. En rad vars Beteckning är
   tom räknas som en tiopotens utan prefix.

   mountAll(root) anropas efter KaTeX och buildFormelLayouts i katalog.html
   (teorivyn och presentationsläget) och avsnitt.html. */
(function () {
    'use strict';

    var DUR_TOM = 520;    // ms, de tomma raderna krymper
    var DUR_LAGG = 950;   // ms, en cells flygtur
    var STEG = 42;        // ms, fördröjning per kolumn i den liggande tabellen
    var PAUS = 180;       // ms, andrum mellan de två stegen
    var EASE = 'cubic-bezier(0.65, 0, 0.35, 1)';
    // Rutans höjd: krymper den, väntar den in cellerna (ease-in), så att
    // knappen under tabellen inte glider upp mitt bland de flygande
    // cellerna; växer den, gör den det direkt (ease-out).
    var EASE_KRYMP = 'cubic-bezier(0.7, 0, 0.84, 0)';
    var EASE_VAX = 'cubic-bezier(0.16, 1, 0.3, 1)';

    var CSS = [
        '.pf-tom td { color: var(--lab-ink-muted, #5c6560); transition: padding ' + DUR_TOM + 'ms ' + EASE + '; }',
        '.pf-tom .pf-in { overflow: hidden; transition: max-height ' + DUR_TOM + 'ms ' + EASE + ', opacity ' + Math.round(DUR_TOM * 0.7) + 'ms ease; }',
        'tr.pf-krymp td { padding-top: 0 !important; padding-bottom: 0 !important; }',
        'tr.pf-krymp .pf-in { max-height: 0 !important; opacity: 0; }',
        '.pf-ligg-wrap .pf-ligg { min-width: 0 !important; }',
        '.pf-ligg th, .pf-ligg td { white-space: nowrap; padding: 0.45em 0.6em !important; }',
        '.pf-ligg th[scope="row"] { text-align: left; }',
        '.pf-flyg { overflow: visible !important; }',
        '.pf-flyger { position: relative; z-index: 2; background: var(--lab-bg-panel, #fff);',
        '  box-shadow: 0 3px 10px rgba(18, 22, 20, 0.16); }',
        '.pf-knapprad { margin: 10px 0 -2px; display: flex; flex-wrap: wrap; gap: 8px; }',
        '.pf-knapp { font-size: 0.85em; }',
        '@media (prefers-reduced-motion: reduce) { .pf-tom td, .pf-tom .pf-in { transition: none; } }'
    ].join('\n');

    function laggInCss() {
        if (document.getElementById('prefixtabell-css')) return;
        var s = document.createElement('style');
        s.id = 'prefixtabell-css';
        s.textContent = CSS;
        document.head.appendChild(s);
    }

    function medRorelse() {
        return !(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
    }

    function arPrefixTabell(t) {
        if (!t.tHead || !t.tBodies[0]) return false;
        var ths = t.tHead.querySelectorAll('th');
        if (ths.length !== 3) return false;
        var namn = [];
        for (var i = 0; i < 3; i++) namn.push(ths[i].textContent.trim());
        return namn.join('|') === 'Beteckning|Namn|Tiopotens';
    }

    /* Steg 1 framåt: de tomma raderna krymper bort. */
    function krymp(tomma, klar) {
        if (!tomma.length) { klar(); return; }
        if (!medRorelse()) {
            tomma.forEach(function (tr) { tr.classList.add('pf-krymp'); tr.hidden = true; });
            klar();
            return;
        }
        tomma.forEach(function (tr) {
            [].forEach.call(tr.querySelectorAll('.pf-in'), function (d) {
                d.style.maxHeight = d.scrollHeight + 'px';
            });
        });
        void tomma[0].offsetHeight;
        tomma.forEach(function (tr) { tr.classList.add('pf-krymp'); });
        setTimeout(function () {
            tomma.forEach(function (tr) { tr.hidden = true; });
            klar();
        }, DUR_TOM + 30);
    }

    /* Steg 2 bakåt: de tomma raderna växer fram igen. */
    function vax(tomma, klar) {
        if (!tomma.length) { klar(); return; }
        tomma.forEach(function (tr) { tr.hidden = false; });
        if (!medRorelse()) {
            tomma.forEach(function (tr) { tr.classList.remove('pf-krymp'); });
            klar();
            return;
        }
        tomma.forEach(function (tr) {
            [].forEach.call(tr.querySelectorAll('.pf-in'), function (d) {
                d.style.maxHeight = d.scrollHeight + 'px';
            });
        });
        void tomma[0].offsetHeight;
        tomma.forEach(function (tr) { tr.classList.remove('pf-krymp'); });
        setTimeout(function () {
            tomma.forEach(function (tr) {
                [].forEach.call(tr.querySelectorAll('.pf-in'), function (d) { d.style.maxHeight = ''; });
            });
            klar();
        }, DUR_TOM + 30);
    }

    /* Byt från en tabell till den andra och låt varje cell flyga från sin
       gamla plats till sin nya. par[i] = [stående cell, liggande cell,
       kolumn i den liggande tabellen]. */
    function vand(franWrap, tillWrap, par, framat, klar) {
        if (!medRorelse()) {
            franWrap.hidden = true;
            tillWrap.hidden = false;
            klar();
            return;
        }
        var franCeller = par.map(function (p) { return framat ? p[0] : p[1]; });
        var tillCeller = par.map(function (p) { return framat ? p[1] : p[0]; });
        var gamla = franCeller.map(function (c) { return c.getBoundingClientRect(); });
        var hFran = franWrap.offsetHeight;

        franWrap.hidden = true;
        tillWrap.hidden = false;
        tillWrap.scrollLeft = 0;
        if (tillWrap.passa) tillWrap.passa();
        var hTill = tillWrap.offsetHeight;
        var nya = tillCeller.map(function (c) { return c.getBoundingClientRect(); });

        tillWrap.classList.add('pf-flyg');
        tillWrap.style.height = hFran + 'px';
        var maxForsening = 0;
        tillCeller.forEach(function (c, i) {
            var dx = gamla[i].left - nya[i].left;
            var dy = gamla[i].top - nya[i].top;
            c.style.transition = 'none';
            c.style.transform = 'translate(' + dx + 'px, ' + dy + 'px)';
            c.classList.add('pf-flyger');
        });
        void tillWrap.offsetHeight;

        tillWrap.style.transition = 'height ' + (DUR_LAGG + STEG * 6) + 'ms ' + (hTill < hFran ? EASE_KRYMP : EASE_VAX);
        tillWrap.style.height = hTill + 'px';
        tillCeller.forEach(function (c, i) {
            var forsening = par[i][2] * STEG;
            if (forsening > maxForsening) maxForsening = forsening;
            c.style.transition = 'transform ' + DUR_LAGG + 'ms ' + EASE + ' ' + forsening + 'ms';
            c.style.transform = '';
        });

        setTimeout(function () {
            tillCeller.forEach(function (c) {
                c.style.transition = '';
                c.style.transform = '';
                c.classList.remove('pf-flyger');
            });
            tillWrap.classList.remove('pf-flyg');
            tillWrap.style.transition = '';
            tillWrap.style.height = '';
            klar();
        }, DUR_LAGG + maxForsening + 40);
    }

    function mount(t) {
        if (t.getAttribute('data-pf')) return;
        t.setAttribute('data-pf', '1');

        var lodWrap = t.closest('.lab-tabell');
        if (!lodWrap) {
            lodWrap = document.createElement('div');
            lodWrap.className = 'lab-tabell';
            t.parentNode.insertBefore(lodWrap, t);
            lodWrap.appendChild(t);
        }

        var tomma = [], fulla = [];
        [].forEach.call(t.tBodies[0].rows, function (tr) {
            if (tr.cells[0].textContent.trim() === '') {
                tr.classList.add('pf-tom');
                [].forEach.call(tr.cells, function (td) {
                    var d = document.createElement('div');
                    d.className = 'pf-in';
                    while (td.firstChild) d.appendChild(td.firstChild);
                    td.appendChild(d);
                });
                tomma.push(tr);
            } else {
                fulla.push(tr);
            }
        });

        // Den liggande tabellen, som i formelbladet.
        var ligg = document.createElement('table');
        ligg.className = 'pf-ligg';
        var kropp = document.createElement('tbody');
        ligg.appendChild(kropp);
        var huvud = t.tHead.rows[0].cells;
        var par = [];
        for (var k = 0; k < 3; k++) {
            var rad = document.createElement('tr');
            var th = document.createElement('th');
            th.setAttribute('scope', 'row');
            th.innerHTML = huvud[k].innerHTML;
            rad.appendChild(th);
            par.push([huvud[k], th, 0]);
            fulla.forEach(function (tr, j) {
                var td = document.createElement('td');
                td.innerHTML = tr.cells[k].innerHTML;
                rad.appendChild(td);
                par.push([tr.cells[k], td, j + 1]);
            });
            kropp.appendChild(rad);
        }
        var liggWrap = document.createElement('div');
        liggWrap.className = 'lab-tabell pf-ligg-wrap';
        liggWrap.hidden = true;
        liggWrap.appendChild(ligg);
        lodWrap.parentNode.insertBefore(liggWrap, lodWrap.nextSibling);

        // Formelbladets tabell ska ligga på EN rad utan skroll: krymp
        // texten tills den ryms, men aldrig under 72 %. Smalare än så
        // (en telefon) skrollar den i sidled som andra tabeller.
        liggWrap.passa = function () {
            if (liggWrap.hidden) return;
            ligg.style.fontSize = '';
            var bas = parseFloat(getComputedStyle(ligg).fontSize);
            var fri = liggWrap.clientWidth;
            var behov = ligg.scrollWidth;
            if (behov > fri + 1) {
                ligg.style.fontSize = Math.max(bas * 0.72, bas * fri / behov * 0.99) + 'px';
            }
        };
        window.addEventListener('resize', function () { liggWrap.passa(); });

        // Tre lägen: 'alla' (stående med en rad per tiopotens), 'prefix'
        // (stående, bara raderna med prefix) och 'ligg' (formelbladet). Två
        // knappar visar alltid de två lägen som INTE visas just nu.
        var TEXT = {
            alla: 'Visa alla tiopotenser',
            prefix: 'Visa endast tiopotenser med prefix',
            ligg: 'Som i formelbladet'
        };
        var VAL = {
            alla: ['prefix', 'ligg'],
            prefix: ['alla', 'ligg'],
            ligg: ['prefix', 'alla']
        };
        var knapprad = document.createElement('div');
        knapprad.className = 'pf-knapprad';
        var knappar = [0, 1].map(function () {
            var k = document.createElement('button');
            k.type = 'button';
            k.className = 'lab-btn pf-knapp';
            // Texten i ett eget spann: knappen är en flexbox, och när bionisk
            // läsning delar orden i spann försvinner mellanrummen mellan dem.
            k.appendChild(document.createElement('span'));
            knapprad.appendChild(k);
            return k;
        });
        // Knapparna står OVANFÖR tabellen, så att de syns utan att man
        // behöver skrolla förbi 25 rader (användarkrav 2026-12-04).
        lodWrap.parentNode.insertBefore(knapprad, lodWrap);

        var lage = 'alla', upptagen = false;
        function visaKnappar() {
            VAL[lage].forEach(function (mal, i) {
                knappar[i].firstChild.textContent = TEXT[mal];
                knappar[i].setAttribute('data-mal', mal);
                knappar[i].disabled = false;
            });
        }
        visaKnappar();

        // Varje övergång byggs av stegen krymp/väx (de tomma raderna) och
        // vänd (stående <-> liggande), i den ordning som gör rörelsen begriplig.
        function ga(mal) {
            if (upptagen || mal === lage) return;
            upptagen = true;
            knappar.forEach(function (k) { k.disabled = true; });
            var paus = medRorelse() ? PAUS : 0;
            function klar() { lage = mal; upptagen = false; visaKnappar(); }
            function sedan(f) { return function () { setTimeout(f, paus); }; }
            var tillLigg = function (cb) { vand(lodWrap, liggWrap, par, true, cb); };
            var franLigg = function (cb) { vand(liggWrap, lodWrap, par, false, cb); };
            if (lage === 'alla' && mal === 'prefix') krymp(tomma, klar);
            else if (lage === 'prefix' && mal === 'alla') vax(tomma, klar);
            else if (lage === 'alla' && mal === 'ligg') krymp(tomma, sedan(function () { tillLigg(klar); }));
            else if (lage === 'prefix' && mal === 'ligg') tillLigg(klar);
            else if (lage === 'ligg' && mal === 'prefix') franLigg(klar);
            else franLigg(sedan(function () { vax(tomma, klar); }));
        }
        knappar.forEach(function (k) {
            k.addEventListener('click', function () { ga(k.getAttribute('data-mal')); });
        });
    }

    function mountAll(root) {
        if (!root) return;
        laggInCss();
        [].forEach.call(root.querySelectorAll('table'), function (t) {
            if (arPrefixTabell(t)) mount(t);
        });
    }

    window.PREFIXTABELL = { mountAll: mountAll };
})();
