/* avsnitt-laddare.js: hämtar katalogens innehåll ett avsnitt i taget.
 *
 * Används av katalog.html. Teori, övningar och exit tickets ligger uppdelade
 * i data/delar/<id>.js (byggs av data/build-delar.js ur de vanliga källorna).
 * Laddaren fyller window.TEORI, window.OVNINGAR och window.EXITTICKETS med de
 * avsnitt som hämtats, under både ägarens id och alias (ma1b-4.6 läser
 * ma1c-4.8, se *_ALIAS i data/katalog.js), med vald programvariant.
 *
 *   AVSNITT.klart(idn)   true om alla avsnitten i listan är laddade
 *   AVSNITT.ladda(idn)   Promise, klar när de är laddade; avvisas vid nätfel
 *   AVSNITT.finns(id)    avsnittet har innehåll (även om det inte är laddat)
 *   AVSNITT.harSammanfattning(id)
 *
 * Måste laddas EFTER data/katalog.js, data/program-1a.js och handskrift.js.
 *
 * På engelska laddas de hela filerna som förr: översättningarna läggs ovanpå
 * hela datamängder (I18N.overlay) och är inte uppdelade.
 */
(function () {
    var v = '?v=' + (window.__CB || Date.now());
    var TEORI = window.TEORI = window.TEORI || {};
    var OVNINGAR = window.OVNINGAR = window.OVNINGAR || {};
    var EXIT = window.EXITTICKETS = window.EXITTICKETS || {};
    var ALLT = !!(window.I18N && window.I18N.en);   // hela filerna
    var alias = Object.assign({}, window.MA1B_ALIAS, window.MA2B_ALIAS, window.MA3B_ALIAS,
        window.FY1_ALIAS, window.MA1A_ALIAS, window.MA2A_ALIAS);
    var tillAlias = {};
    Object.keys(alias).forEach(function (a) { (tillAlias[alias[a]] = tillAlias[alias[a]] || []).push(a); });

    function skriv(src) { document.write('<scr' + 'ipt src="' + src + v + '"></scr' + 'ipt>'); }
    function index() { return window.AVSNITT_DELAR || {}; }
    // Egna filer går före alias, precis som när allt laddades på en gång.
    function kalla(id) { return index()[id] || !alias[id] ? id : alias[id]; }

    var laddat = {};    // käll-id → true
    var pagar = {};     // käll-id eller skriptadress → Promise

    function satt(id, del) {
        var P = window.MA1A_PROGRAM;
        var t = {}, o = {};
        if (del.t !== undefined) { t[id] = del.t; if (P) P.tillampaTeori(t); TEORI[id] = t[id]; }
        if (del.o !== undefined) { o[id] = del.o; if (P) P.tillampaOvningar(o); OVNINGAR[id] = o[id]; }
        if (del.e !== undefined) EXIT[id] = del.e;
    }
    // Anropas av data/delar/<id>.js.
    window.AVSNITT_DEL = function (id, del) {
        satt(id, del);
        (tillAlias[id] || []).forEach(function (a) { if (!index()[a]) satt(a, del); });
        laddat[id] = true;
    };

    function skript(src) {
        if (!pagar[src]) {
            pagar[src] = new Promise(function (resolve, reject) {
                var s = document.createElement('script');
                s.src = src + v;
                s.onload = function () { resolve(); };
                s.onerror = function () {
                    delete pagar[src];      // ett nytt försök ska få hämta igen
                    s.remove();
                    reject(new Error('Kunde inte hämta ' + src));
                };
                document.head.appendChild(s);
            });
        }
        return pagar[src];
    }
    function pennfiler(id) { return (index()[id].p || []).map(function (k) { return 'data/' + k + '-penna.js'; }); }

    window.AVSNITT = {
        finns: function (id) { return ALLT ? !!(TEORI[id] || OVNINGAR[id] || EXIT[id]) : !!index()[kalla(id)]; },
        harSammanfattning: function (id) {
            if (ALLT) return /^:::\s*sammanfattning\b/m.test(TEORI[id] || '');
            return !!(index()[kalla(id)] || {}).s;
        },
        klart: function (idn) {
            return ALLT || idn.every(function (id) {
                var k = kalla(id);
                return !index()[k] || (laddat[k] && pennfiler(k).every(function (f) { return pagar[f] && pagar[f].klar; }));
            });
        },
        ladda: function (idn) {
            if (ALLT) return Promise.resolve();
            return Promise.all(idn.map(kalla).filter(function (k) { return index()[k]; }).map(function (k) {
                return Promise.all([laddat[k] ? null : skript('data/delar/' + k + '.js')]
                    .concat(pennfiler(k).map(function (f) {
                        var p = skript(f);
                        return p.then(function () { p.klar = true; });
                    })));
            }));
        }
    };

    if (ALLT) {
        ['data/teori/bundle.js', 'data/ovningar.js', 'data/exittickets.js',
         'data/ma1a-penna.js', 'data/ma2a-penna.js'].forEach(skriv);
        // De stora filerna byter ut objekten och körs efter den här filen.
        // Alias och programvarianter läggs på när de är klara.
        window.AVSNITT.allt = function () {
            TEORI = window.TEORI; OVNINGAR = window.OVNINGAR; EXIT = window.EXITTICKETS;
            Object.keys(alias).forEach(function (a) {
                [TEORI, OVNINGAR, EXIT].forEach(function (G) {
                    if (G[a] === undefined && G[alias[a]] !== undefined) G[a] = G[alias[a]];
                });
            });
            if (window.MA1A_PROGRAM) {
                window.MA1A_PROGRAM.tillampaTeori(TEORI);
                window.MA1A_PROGRAM.tillampaOvningar(OVNINGAR);
            }
        };
        return;
    }

    skriv('data/delar/index.js');
    // Avsnittet i adressen börjar hämtas direkt, medan resten av sidan läses in.
    try {
        var adress = (location.hash || '').replace(/^#/, '') || new URLSearchParams(location.search).get('id') || '';
        var m = adress.match(/^([a-z0-9]+-\d+\.(?:\d+|S|A))(?::|$)/);
        if (m) {
            var l = document.createElement('link');
            l.rel = 'preload'; l.as = 'script';
            l.href = 'data/delar/' + (alias[m[1]] || m[1]) + '.js' + v;
            document.head.appendChild(l);
        }
    } catch (e) { /* förhämtningen är bara en tidsvinst */ }
})();
