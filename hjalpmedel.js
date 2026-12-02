// Hjälpmedelsmarkering för matematikuppgifterna: små ikoner högst upp vid
// varje övning och varje exempel i genomgångarna.
//
//   utan      Utan räknare   en överkryssad räknare
//   räknare   Med räknare    en räknare
//   geogebra  Med GeoGebra   en datorskärm med GeoGebras ellips och punkter
//   kalkylblad Med kalkylblad ett rutnät med kolumn- och radhuvud och en markerad cell
//
// Markeringen står i uppgiften själv: hjalpmedel: '…' i data/ovningar.js och
// raden "hjälpmedel: …" direkt efter ::: exempel i data/teori/ma*.md.
// Kriterierna för vilken markering en uppgift får står i
// .claude/hjalpmedel/KRITERIER.md, och verify-hjalpmedel.js kräver att
// varje matematikuppgift har en.
//
// window.HJALPMEDEL.html(typ)  → HTML-sträng (span med SVG), '' om typen är okänd
// window.HJALPMEDEL.normalisera(s) → 'utan' | 'räknare' | 'geogebra' | 'kalkylblad' | null
// CSS: .hjalpmedel-ikon i styles-laborans.css.
(function () {
    'use strict';

    var RAKNARE =
        '<rect x="5" y="2.5" width="14" height="19" rx="2.2"/>' +
        '<rect x="7.6" y="5.1" width="8.8" height="3.6" rx="0.7"/>' +
        '<g fill="currentColor" stroke="none">' +
        '<circle cx="8.9" cy="12.3" r="1"/><circle cx="12" cy="12.3" r="1"/><circle cx="15.1" cy="12.3" r="1"/>' +
        '<circle cx="8.9" cy="15.5" r="1"/><circle cx="12" cy="15.5" r="1"/><circle cx="15.1" cy="15.5" r="1"/>' +
        '<circle cx="8.9" cy="18.7" r="1"/><circle cx="12" cy="18.7" r="1"/><circle cx="15.1" cy="18.7" r="1"/>' +
        '</g>';

    var IKONER = {
        'utan': {
            etikett: 'Utan räknare',
            svg: RAKNARE + '<line class="hm-kryss" x1="3" y1="21.5" x2="21" y2="2.5"/>',
        },
        'räknare': {
            etikett: 'Med räknare',
            svg: RAKNARE,
        },
        'geogebra': {
            etikett: 'Med GeoGebra',
            svg:
                '<rect x="1.8" y="2.6" width="20.4" height="14.2" rx="1.6"/>' +
                '<path d="M12 16.8v3.6M8.2 20.9h7.6"/>' +
                '<ellipse cx="12" cy="9.6" rx="5.4" ry="3.3" transform="rotate(-18 12 9.6)"/>' +
                '<g class="hm-punkt">' +
                '<circle cx="6.91" cy="9.79" r="1.15"/><circle cx="10.28" cy="6.72" r="1.15"/>' +
                '<circle cx="15.94" cy="6.59" r="1.15"/><circle cx="17.09" cy="9.41" r="1.15"/>' +
                '<circle cx="10.32" cy="13.15" r="1.15"/>' +
                '</g>',
        },
        'kalkylblad': {
            etikett: 'Med kalkylblad',
            svg:
                '<rect class="hm-huvud" x="2.5" y="3.5" width="19" height="4.2" rx="0"/>' +
                '<rect class="hm-huvud" x="2.5" y="3.5" width="4.6" height="17" rx="0"/>' +
                '<rect class="hm-cell" x="11.85" y="11.85" width="4.75" height="4.3"/>' +
                '<rect x="2.5" y="3.5" width="19" height="17" rx="1.6"/>' +
                '<path d="M2.5 7.7h19M2.5 11.85h19M2.5 16.15h19M7.1 3.5v17M11.85 3.5v17M16.6 3.5v17" stroke-width="1.1"/>',
        },
    };

    function normalisera(s) {
        var t = String(s || '').trim().toLowerCase();
        if (t === 'raknare' || t === 'med räknare' || t === 'räknare') return 'räknare';
        if (t === 'utan' || t === 'utan räknare') return 'utan';
        if (t === 'geogebra' || t === 'med geogebra') return 'geogebra';
        if (t === 'kalkylblad' || t === 'med kalkylblad') return 'kalkylblad';
        return null;
    }

    function t(s) { return (window.I18N && window.I18N.t) ? window.I18N.t(s) : s; }

    function html(typ) {
        var ik = IKONER[normalisera(typ)];
        if (!ik) return '';
        var namn = t(ik.etikett);
        return '<span class="hjalpmedel-ikon hm-' + normalisera(typ).replace('ä', 'a') + '" role="img"' +
            ' aria-label="' + namn + '" title="' + namn + '">' +
            '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor"' +
            ' stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
            ik.svg + '</svg></span>';
    }

    window.HJALPMEDEL = { html: html, normalisera: normalisera, IKONER: IKONER };
})();
