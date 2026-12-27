// Uppgiftsbanken: ett id per övning, och vilka kurser, avsnitt och nivåer
// den hör till. Används av verktyget Slumpa uppgifter
// (slumpa-uppgifter.html) och av .claude/verify-uppgiftsbank.js.
//
// Övningarna själva ligger kvar i data/ovningar.js, ordnade per avsnitt.
// Banken räknas fram ur den filen och katalogen varje gång sidan laddas,
// så en ny övning hamnar i slumparen av sig själv, utan att något id
// behöver skrivas för hand.
//
// ── Id ──────────────────────────────────────────────────────────────
//
//   <källavsnitt>-<nivå><nummer>      till exempel  ma1c-4.8-m3
//
//   källavsnitt  avsnittet där övningen står i data/ovningar.js
//   nivå         g = Grund, m = Mellan, a = Avancerad
//   nummer       ordningsnummer bland avsnittets övningar på samma nivå,
//                i källordning (1, 2, 3 …)
//
//   ma1c-4.8-m3 är alltså den tredje övningen på nivån Mellan i ma1c-4.8.
//   Nya övningar läggs sist i avsnittets lista, så befintliga id:n står
//   kvar. Tas en övning bort, eller läggs en in mitt i listan, flyttar
//   numren efter den på samma nivå ett steg.
//
// ── Kurser ──────────────────────────────────────────────────────────
//
//   En övning kan höra till flera kurser. De härledda kurserna (Ma 1b,
//   Ma 2b, Ma 3b) och de delade kraftmomentsavsnitten i Fysik nivå 1 läser
//   sina övningar ur källkursen via aliaskartorna i data/katalog.js
//   (MA1A_ALIAS, MA2A_ALIAS, MA1B_ALIAS, MA2B_ALIAS, MA3B_ALIAS, FY1_ALIAS). Posten
//   kurser listar varje plats där övningen visas:
//
//     { id: 'ma1c-4.8-m3', avsnitt: 'ma1c-4.8', niva: 2, nr: 3,
//       kurser: [ { kurs: 'ma1b', avsnitt: 'ma1b-4.6' },
//                 { kurs: 'ma1c', avsnitt: 'ma1c-4.8' } ],
//       uppgift: <posten i data/ovningar.js> }
//
//   Avsnitt med avancerade exempel (K.A) och kapitelsammanfattningar (K.S)
//   har inga egna övningar och syns därför inte i banken.

(function (root) {
    'use strict';

    const NIVA_BOKSTAV = { 1: 'g', 2: 'm', 3: 'a' };
    const NIVA_NAMN = { 1: 'Grund', 2: 'Mellan', 3: 'Avancerad' };

    // Samma kurskoder som courseCode() i katalog.html.
    const KURSKOD = {
        'Fysik nivå 1': 'fy1',
        'Fysik nivå 2': 'fy2',
        'Matematik nivå 1a': 'ma1a',
        'Matematik nivå 2a': 'ma2a',
        'Matematik nivå 1b': 'ma1b',
        'Matematik nivå 1c': 'ma1c',
        'Matematik nivå 2b': 'ma2b',
        'Matematik nivå 2c': 'ma2c',
        'Matematik fortsättning nivå 1b': 'ma3b',
        'Matematik fortsättning nivå 1c': 'ma3c',
        'Matematik fortsättning nivå 2': 'ma4',
    };

    function uppgiftsId(avsnitt, niva, nr) {
        return avsnitt + '-' + NIVA_BOKSTAV[niva] + nr;
    }

    // Läser ett id: 'ma1c-4.8-m3' → { avsnitt: 'ma1c-4.8', niva: 2, nr: 3 }
    function lasId(id) {
        const m = /^([a-z0-9]+-\d+\.[0-9A-Z]+)-([gma])(\d+)$/.exec(String(id));
        if (!m) return null;
        return { avsnitt: m[1], niva: { g: 1, m: 2, a: 3 }[m[2]], nr: Number(m[3]) };
    }

    // Bygger banken. Utan argument läses globalerna från data/ovningar.js
    // och data/katalog.js (i webbläsaren), men allt kan skickas in (Node).
    function bygg(opt) {
        opt = opt || {};
        const OV = opt.ovningar || root.OVNINGAR || {};
        const KF = opt.katalogFlat || root.KATALOG_FLAT || [];
        const ALIAS = opt.alias || Object.assign({}, root.MA1A_ALIAS, root.MA2A_ALIAS, root.MA1B_ALIAS, root.MA2B_ALIAS,
            root.MA3B_ALIAS, root.FY1_ALIAS);

        // 1. Id per övning, avsnitt för avsnitt i källfilen.
        const uppgifter = [];
        const perId = {};
        const perAvsnitt = {};
        for (const avsnitt of Object.keys(OV)) {
            const lista = OV[avsnitt];
            if (!Array.isArray(lista)) continue;
            const raknare = { 1: 0, 2: 0, 3: 0 };
            perAvsnitt[avsnitt] = [];
            lista.forEach((u, index) => {
                const niva = u && NIVA_BOKSTAV[u.level] ? u.level : null;
                if (!niva) return;
                raknare[niva]++;
                const post = {
                    id: uppgiftsId(avsnitt, niva, raknare[niva]),
                    avsnitt, niva, nr: raknare[niva], index,
                    kurser: [],
                    uppgift: u,
                };
                uppgifter.push(post);
                perId[post.id] = post;
                perAvsnitt[avsnitt].push(post);
            });
        }

        // 2. Kurser, kapitel och avsnitt ur katalogen. Ett avsnitt hämtar
        //    sina övningar ur sitt eget id eller, för härledda och delade
        //    avsnitt, ur aliaskartans källa.
        const kurser = [];
        for (const s of KF) {
            const kod = KURSKOD[s.course];
            if (!kod) continue;
            const id = kod + '-' + s.num;
            const kalla = perAvsnitt[id] ? id : (ALIAS[id] && perAvsnitt[ALIAS[id]] ? ALIAS[id] : null);
            if (!kalla || !perAvsnitt[kalla].length) continue;
            let kurs = kurser.find(k => k.kod === kod);
            if (!kurs) { kurs = { kod, namn: s.course, amne: kod.slice(0, 2), kapitel: [] }; kurser.push(kurs); }
            const nr = String(s.chapterNumber);
            let kap = kurs.kapitel.find(k => k.nr === nr);
            if (!kap) { kap = { nr, namn: s.chapter, avsnitt: [] }; kurs.kapitel.push(kap); }
            const avsnittspost = { id, num: String(s.visas || s.num), titel: s.title, kalla, uppgifter: perAvsnitt[kalla] };
            kap.avsnitt.push(avsnittspost);
            for (const u of perAvsnitt[kalla]) {
                if (!u.kurser.some(k => k.avsnitt === id)) {
                    u.kurser.push({ kurs: kod, avsnitt: id, num: avsnittspost.num, titel: s.title, kapitel: nr });
                }
            }
        }
        const avsnittsNr = (a) => { const n = Number(String(a.num).split('.')[1]); return isNaN(n) ? 999 : n; };
        for (const kurs of kurser) {
            kurs.kapitel.sort((a, b) => Number(a.nr) - Number(b.nr));
            for (const kap of kurs.kapitel) kap.avsnitt.sort((a, b) => avsnittsNr(a) - avsnittsNr(b));
        }

        return { uppgifter, perId, perAvsnitt, kurser };
    }

    root.UPPGIFTSBANK = { bygg, uppgiftsId, lasId, KURSKOD, NIVA_NAMN, NIVA_BOKSTAV };
    if (typeof module !== 'undefined' && module.exports) module.exports = root.UPPGIFTSBANK;
})(typeof window !== 'undefined' ? window : globalThis);
