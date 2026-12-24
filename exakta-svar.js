// Exakta svar i matematikövningarna (infört 2026-12-23).
//
// Sidorna rättar ett tal med en marginal, 2 % som standard. Det passar
// fysikens mätvärden, men i matematiken är många svar exakta, och då
// godkändes 57° när svaret är 56° och 2 640 när svaret är 2 601. Den här
// filen avgör vilka matematiksvar som är exakta. Den används av både
// katalog.html och slumpa-uppgifter.js. Fysiken rättas inte härifrån.
//
//   EXAKTA_SVAR.klassa(uppgift)  uppgiften med exakt: true/false på varje
//                                svar (answer och varje post i delsvar)
//   EXAKTA_SVAR.dom(p, e, tol, enhet)
//                                'correct', 'avrundat', 'nara' eller 'wrong'
//                                för elevens tal p = { value, sig }
//   EXAKTA_SVAR.forbered(text, svar)
//                                blandad form, procent med mera i elevens text
//   EXAKTA_SVAR.lika(a, b)       samma tal, bortsett från datorns avrundning
//
// Ett svar är exakt bara när ALLT detta stämmer (annars är marginalen kvar):
//   - facit är ett ändligt decimaltal (0,333 för 1/3 är det inte)
//   - talet står i svarsraden, som decimaltal, bråk eller blandad form
//   - varken frågan, svarsraden eller lösningen fram till svaret har ≈ eller
//     ord som cirka, ungefär, avrunda, uppskatta och läs av, och
//     uträkningen har inget avhugget decimaltal (31,62…)
//   - frågan handlar inte om normalfördelning (tabellvärdena är avrundade)
//     och har ingen ritad graf som talen kan vara avlästa ur
// Undantag åt andra hållet: ett årtal, "Avrunda talet …" och minsta eller
// största antal ("hur många måste minst …") är exakta trots ≈ i lösningen.
// Varje deluppgift bedöms för sig, men ett ≈ i en tidigare deluppgift gör
// även de senare toleranta, eftersom de kan bygga på det avrundade värdet.
//
// Styrning per svar i data/ovningar.js: exakt: true eller exakt: false i
// answer eller i en post i delsvar går före regeln.
// Kontroll: node .claude/verify-tolerans.js. Regeln står i OVNINGAR.md.
(function (rot) {
    'use strict';

    const UNGEFAR = new RegExp('≈|\\\\approx|\\\\simeq|(?:^|[^a-zåäö])(?:cirka|circa|ca|ungefär|ungefärlig[a-zåäö]*|omkring|drygt|knappt|nästan|' +
        'avrund[a-zåäö]*|uppskatt[a-zåäö]*|överslag[a-zåäö]*|avläs[a-zåäö]*|läs(?:er|a)? av|närmevärde[a-zåäö]*|mätosäkerhet[a-zåäö]*|' +
        'approximat[a-z]*|about|roughly|nearly|almost|round(?:ed|ing)?|estimat[a-z]*|read off)(?![a-zåäö])', 'i');

    // Ett avhugget decimaltal i uträkningen (31,62…), men inte "2, 5, 8, …"
    const AVHUGGET = /\d\s*(?:\\l?dots|…|\.\.\.)/;
    // "Svara med en decimal", "två värdesiffror", "i hela kronor"
    const PRECISION = /(?:^|[^a-zåäö])(?:en|ett|två|tre|fyra|one|two|three|four) (?:decimal|värdesiffr|gällande|significant)|värdesiffr|(?:svara|ange|anges|svaret) (?:i|med|till) hel[at]/i;

    // En ritad graf eller ett diagram i frågan: talen kan vara avlästa.
    // Träddiagram har talen utskrivna.
    const GRAF = /(?:^|[^a-zåäö])(?:graf(?:en|er|erna)?|kurvan|(?!träd)[a-zåäö]*diagram(?:met|men)?|graphs?|chart)(?![a-zåäö])/i;

    const utanFigur = s => (s || '').replace(/<svg[\s\S]*?<\/svg>/g, ' ');

    // Delar en text i stycken per deluppgift: { '': stammen, a: '…', b: '…' }.
    // Bokstäverna måste komma i ordning, så att "(a + b)" inte räknas.
    function delar(text) {
        const ut = { '': '' };
        const re = /(^|\n|<br\s*\/?>|&emsp;|\u2003|\*\*\s*|[.,;:?]\s+)(\**\s*)([a-h])\)/g;
        let nu = '', fran = 0, m;
        while ((m = re.exec(text))) {
            const start = m.index + m[1].length;
            const nasta = nu === '' ? 'a' : String.fromCharCode(nu.charCodeAt(0) + 1);
            if (m[3] !== nasta) continue;
            ut[nu] = (ut[nu] || '') + text.slice(fran, start);
            nu = m[3];
            fran = start;
        }
        ut[nu] = (ut[nu] || '') + text.slice(fran);
        return ut;
    }

    // Text efter den sista deluppgiften gäller alla deluppgifter ("Svara med
    // en decimal."): det som står på en egen rad, och när deluppgifterna står
    // bredvid varandra också meningarna efter den sista.
    function gemensamt(fraga) {
        const f = delar(utanFigur(fraga));
        const bokst = Object.keys(f).filter(Boolean).sort();
        if (!bokst.length) return '';
        const sista = f[bokst[bokst.length - 1]];
        const m = sista.match(/<br\s*\/?>|\n/);
        let ut = m ? sista.slice(m.index) : '';
        if (bokst.length > 1 && !/(?:<br\s*\/?>|\n)\s*\**\s*$/.test(f[bokst[bokst.length - 2]])) {
            const p = sista.match(/[.?!]\**\s+/);
            if (p) ut += ' ' + sista.slice(p.index);
        }
        return ut;
    }

    // Svarsraden: från "**Svar:**" till nästa tomrad.
    const SVAR = /\*\*(?:Svar|Answer)[^*\n]*:?\*\*:?[\s\S]*?(?=\n\s*\n|$)/g;

    // Texten i svarsraden som hör till deluppgiften del
    function svarsrad(losning, del) {
        const rader = losning.match(SVAR) || [];
        if (!del) return rader.join(' \n ');
        for (const r of rader) {
            const d = delar(r.replace(/^\*\*(?:Svar|Answer)[^*\n]*:?\*\*:?\s*/, '\n'));
            if (d[del]) return d[del];
        }
        const egen = (delar(losning)[del] || '').match(SVAR);
        return egen ? egen.join(' \n ') : '';
    }

    // Rimlighetsbedömningar, kontroller och det som står efter den sista
    // svarsraden hör inte till uträkningen: "Rimligt? Ungefär halva …".
    function utanSlutkommentar(losning) {
        const sista = losning.search(/\*\*(?:Svar|Answer)[^*\n]*:?\*\*(?![\s\S]*\*\*(?:Svar|Answer))/);
        const s = sista < 0 ? losning : losning.slice(0, sista);
        return s.replace(/(^|\n|[.!?$]\s+)\**(?:Rimlig|Orimlig|Kontroll|Överslag|Reasonable|Check)[\s\S]*?(?=\*\*(?:Svar|Answer)|\n\s*\**[a-h]\)|$)/g, '$1');
    }

    // Alla tal i en text: decimaltal, bråk (\dfrac{3}{4}, 3/4) och blandad form.
    function talI(text) {
        let s = utanFigur(text)
            .replace(/\{,\}/g, '.').replace(/(\d),(\d)/g, '$1.$2')
            .replace(/[−–]/g, '-')
            .replace(/\\(?:text|mathrm|mathbf|boldsymbol)\{([^{}]*)\}/g, '$1')
            .replace(/\\[,;:! ]|~|&nbsp;|&thinsp;|&#8239;/g, ' ')
            .replace(/[\u00a0\u2009\u202f]/g, ' ')
            .replace(/(\d) (?=\d{3}(?!\d))/g, '$1');
        const ut = [];
        const T = '(\\d+(?:\\.\\d+)?)';
        s = s.replace(new RegExp('(-?)\\s*(\\d+)?\\s*\\\\[dt]?frac\\{\\s*(-?)' + T + '\\s*\\}\\{\\s*(-?)' + T + '\\s*\\}', 'g'),
            (hel, t0, h, t1, a, t2, b) => {
                const br = parseFloat(a) / parseFloat(b);
                const v = (h ? parseFloat(h) : 0) + br;
                ut.push((t0 ? -1 : 1) * (t1 ? -1 : 1) * (t2 ? -1 : 1) * v, br);
                return ' ';
            });
        s = s.replace(new RegExp('(-?)' + T + '\\s*(?:\\\\cdot|·)\\s*10\\^\\{?\\s*(-?\\d+)\\s*\\}?', 'g'),
            (hel, t, a, n) => { ut.push((t ? -1 : 1) * parseFloat(a) * Math.pow(10, parseInt(n, 10))); return ' '; });
        s = s.replace(new RegExp('(-?)' + T + '\\^(?:\\{\\s*(-?\\d+)\\s*\\}|(\\d))', 'g'),
            (hel, t, a, n, n1) => { ut.push((t ? -1 : 1) * Math.pow(parseFloat(a), parseInt(n || n1, 10)), parseFloat(a)); return ' '; });
        s = s.replace(new RegExp('(-?)' + T + '\\s*/\\s*' + T, 'g'),
            (hel, t, a, b) => { ut.push((t ? -1 : 1) * parseFloat(a) / parseFloat(b), parseFloat(a), parseFloat(b)); return ' '; });
        s.replace(new RegExp('(-?)\\s*' + T + '(\\s*(?:miljoner|miljarder)\\b)?', 'g'), (hel, t, a, stort) => {
            const v = (t ? -1 : 1) * parseFloat(a);
            ut.push(v);
            if (stort) ut.push(v * (/miljoner/.test(stort) ? 1e6 : 1e9));
            return '';
        });
        return ut;
    }

    function lika(a, b) {
        return a === b || isFinite(a) && isFinite(b) && Math.abs(a - b) <= 1e-11 * Math.max(Math.abs(a), Math.abs(b), 1e-3);
    }

    // Ett decimaltal som tar slut, med högst sju gällande siffror
    const andligt = v => typeof v === 'number' && isFinite(v) && lika(v, Number(v.toPrecision(7)));

    // Antal siffror i ett tal, utan nollor i början och slutet
    const siffror = v => String(Math.abs(v)).replace(/e.*$/, '').replace('.', '').replace(/^0+|0+$/g, '').length;

    // Facits alla tal i en svarspost
    function facit(d) {
        if (typeof d.value === 'number') return [d.value];
        if (Array.isArray(d.values)) return d.values;
        if (Array.isArray(d.tupler)) return [].concat(...d.tupler);
        if (d.olikhet) return talI(d.olikhet);
        return null;
    }

    const arArtal = v => Number.isInteger(v) && v >= 1800 && v <= 2300;

    // "Hur många timmar måste Leo minst arbeta?" ger ett exakt heltal även
    // när uträkningen har ett avrundat mellanled (118,2… ger 119 timmar).
    // Felmarginaler undantas: där beror antalet på avrundningen av 1,96.
    function minstaAntal(u, fraga, tal) {
        return tal.length === 1 && Number.isInteger(tal[0]) && tal[0] < 1000
            && /hur många/i.test(fraga) && /(?:^|[^a-zåäö])(?:minst|högst|som mest|för att få)(?![a-zåäö])/i.test(fraga)
            && !/felmarginal|konfidens|bakterie/i.test(u.question);
    }

    // null när svaret är exakt, annars skälet till att marginalen är kvar
    function skal(u, d) {
        if (typeof d.exakt === 'boolean') return d.exakt ? null : 'exakt: false';
        const tal = facit(d);
        if (!tal || !tal.length) return 'inget tal';
        if (!tal.every(andligt)) return 'facit är inget kort decimaltal';
        const f = delar(utanFigur(u.question));
        // Bokstaven räknas bara när frågan verkligen har deluppgifter
        const del = d.del && f[d.del] ? d.del : '';
        const fraga = del ? f[''] + ' ' + (f[del] || '') + ' ' + gemensamt(u.question) : utanFigur(u.question);
        // Ett årtal: 2027 är inte nästan 2028
        if (tal.every(v => arArtal(v)) && !d.unit && /(?:vilket|det) år(?![a-zåäö])|vilka år|what year|which year/i.test(fraga)) return null;
        // "Avrunda talet 4 096,53 till tiondelar": själva avrundningen är uppgiften
        if (/^[\s*]*Avrunda (?:talen |talet )?(?:till [a-zåäö ]+)?(?:<br>|[\s$*])*\d/i.test(f[''] || '')) return null;
        if (/normalfördel|normally distributed/i.test(u.question)) return 'normalfördelning';
        if (UNGEFAR.test(fraga) || PRECISION.test(fraga)) return 'frågan';
        if (/<svg/.test(u.question) && GRAF.test(fraga)) return 'graf i frågan';
        const losning = utanFigur(u.solution);
        const rad = svarsrad(losning, del);
        if (!rad) return 'ingen svarsrad';
        if (UNGEFAR.test(rad)) return 'svarsraden';
        const l = delar(utanSlutkommentar(losning));
        for (const b in l) {
            if (del && b > del) continue;
            const text = l[b].replace(del ? SVAR : /^$/, ' ');
            if (UNGEFAR.test(text) || AVHUGGET.test(text)) return minstaAntal(u, fraga, tal) ? null : 'lösningen';
        }
        const isvar = talI(rad);
        if (!tal.every(v => isvar.some(x => lika(x, v) || (d.ignoreSign && lika(Math.abs(x), Math.abs(v)))
            || (typeof d.value !== 'number' && lika(Math.abs(x), Math.abs(v)))))) return 'talet står inte i svarsraden';
        return null;
    }

    const markt = new WeakMap();
    function klassa(u) {
        if (!u || Array.isArray(u.choices) || (!u.answer && !u.delsvar)) return u;
        if (markt.has(u)) return markt.get(u);
        const ut = Object.assign({}, u);
        const satt = d => {
            const tal = facit(d);
            if (!tal) return d;
            const e = skal(u, d) === null;
            const ny = Object.assign({}, d, { exakt: e });
            // Facit med minst fyra siffror (21 854,54 kr) får halva marginalen
            if (!e && d.tol === undefined && !d.olikhet && tal.some(v => siffror(v) >= 4)) ny.tol = 0.01;
            return ny;
        };
        if (u.answer) ut.answer = satt(u.answer);
        if (Array.isArray(u.delsvar)) ut.delsvar = u.delsvar.map(satt);
        markt.set(u, ut);
        return ut;
    }

    // Domen för ett exakt svar. 'avrundat': rätt avrundat till minst två
    // gällande siffror. 'nara': så nära att den gamla marginalen hade
    // godkänt det. Kronor får avrundas till hela kronor.
    function dom(p, e, tol, enhet) {
        if (lika(p.value, e)) return 'correct';
        const d = Math.abs(p.value - e);
        if (/^kr\b/.test(enhet || '') && Math.abs(e) >= 10 && Number.isInteger(p.value) && d <= 0.5 + 1e-9) return 'correct';
        if (p.sig >= 2 && lika(p.value, Number((e * (1 + 1e-10)).toPrecision(p.sig)))) return 'avrundat';
        if (!enhet && arArtal(e) && Number.isInteger(p.value)) return d <= 2 ? 'nara' : 'wrong';
        if (d <= Math.abs(e) * Math.min(Math.max(tol || 0.02, 0.02), 0.05)) return 'nara';
        return 'wrong';
    }

    // Skrivsätt som matematiken godtar, omgjorda till en form som sidornas
    // tolkning klarar:
    //   "x = 5", "x₁ = 5", "f'(3) = 5"   beteckningen tas bort (annars lästes trean)
    //   "1 1/2", "−1 1/2", "1½"          blandad form blir ett bråk
    //   "3 / 2", "− 3", "±1/2"           mellanslag och ± i en ruta för flera lösningar
    //   "10^3", "10³"                    en ensam tiopotens
    //   "25 %" när facit är 0,25         andel eller sannolikhet utan enhet
    //   "x > 0 och x < 5"                dubbel olikhet
    //   "1 000 och 2 000"                tusental i en ruta för flera lösningar
    const TECKENBRAK = { '½': '1/2', '¼': '1/4', '¾': '3/4', '⅓': '1/3', '⅔': '2/3' };
    function forbered(text, d) {
        const flera = Array.isArray(d.values);
        const nara = v => (facit(d) || []).some(e => Math.abs(v - e) <= Math.abs(e) * 0.05);
        let s = text.replace(/(^|[=≈;,(]|och|eller)(\s*[-−–])\s+(?=[\d½¼¾⅓⅔])/gi, '$1$2')
            .replace(/[A-Za-zÅÄÖåäöΑ-ω∠][\w₀-₉'’]*(?:\([^()]*\))?\s*[=≈](?![<>])\s*/g, ' ')
            .replace(/(\d)\s*([½¼¾⅓⅔])/g, (hel, h, b) => h + ' ' + TECKENBRAK[b])
            .replace(/[½¼¾⅓⅔]/g, b => TECKENBRAK[b])
            .replace(/(\d)\s*\/\s*([-−–]?\d)/g, '$1/$2');
        // I en ruta för flera lösningar kan "2 1/2" också vara 2 och 1/2
        s = s.replace(/(^|[^\d.,])(\d+)\s+(\d{1,2})\/(\d{1,3})(?![\d.,])/g, (hel, f, h, a, b) => {
            const taljare = Number(h) * Number(b) + Number(a), v = taljare / Number(b);
            return Number(a) < Number(b) && (!flera || nara(v) || nara(-v)) ? f + taljare + '/' + b : hel;
        });
        if (flera) s = s.replace(/±\s*(\d+\/\d+)/g, '$1 och -$1').replace(/[A-Za-z]+[²³]/g, ' ');
        s = s.replace(/^\s*([-−–]?)\s*10\s*(\^\s*[({]?\s*[-−–+]?\s*\d+\s*[)}]?|[⁻⁺]?[⁰¹²³⁴⁵⁶⁷⁸⁹]+)\s*(?=$|[^\d\s])/, '$11·10$2 ');
        if (flera) s = s.replace(/\d{1,3}(?:[\s\u00a0]\d{3})+(?![\d.,])/g, t => {
            const ihop = t.replace(/\s/g, '');
            return nara(Number(ihop)) || nara(-Number(ihop)) ? ihop : t;
        });
        // "x > 0 och x < 5" är samma sak som 0 < x < 5
        if (d.olikhet) s = s.replace(/^\s*([a-z]\w*)\s*([<>≤≥]=?|=[<>])\s*([^<>≤≥=]+?)\s+(?:och|and)\s+\1\s*([<>≤≥]=?|=[<>])\s*([^<>≤≥=]+?)\s*$/i,
            (hel, x, t1, a, t2, b) => {
                const ner = t => /[<≤]/.test(t), vand = t => t.replace(/[<>≤≥]/, c => ({ '<': '>', '>': '<', '≤': '≥', '≥': '≤' })[c]);
                return ner(t1) === ner(t2) ? hel : a + ' ' + vand(t1) + ' ' + x + ' ' + t2 + ' ' + b;
            });
        const m = s.match(/^\s*(\d+(?:[.,]\d+)?)\s*(?:%|procent)\s*$/i);
        if (m && typeof d.value === 'number' && !/%|procent/i.test((d.unit || '') + (d.etikett || ''))) {
            const v = Number((parseFloat(m[1].replace(',', '.')) / 100).toPrecision(12));
            if (nara(v)) s = String(v);
        }
        return s;
    }

    rot.EXAKTA_SVAR = { klassa, dom, forbered, lika, skal, facit, talI, svarsrad, delar };
})(typeof window !== 'undefined' ? window : globalThis);
