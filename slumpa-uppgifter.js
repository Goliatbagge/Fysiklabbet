// Slumpa uppgifter (slumpa-uppgifter.html), 2026-11-30.
//
// Väljer slumpvis övningar ur data/ovningar.js efter kurs, kapitel och
// svårighetsgrad. Uppgiftsbanken (data/uppgiftsbank.js) ger varje övning
// ett id (ma1c-4.8-m3) och säger vilka kurser och avsnitt den hör till,
// så de härledda kurserna (Ma 1b, Ma 2b, Ma 3b) och de delade
// kraftmomentsavsnitten i Fysik nivå 1 får sina övningar av sig själva.
//
// Sidans delar:
//   1. Rendering: en avskalad kopia av katalogens markdown-pipeline
//      (protectMath → superscript → deluppgifter → marked → restoreMath →
//      KaTeX). Håll i takt med katalog.html när den ändras.
//   2. Rättning: checkAnswer och delsvar, kopierade från katalog.html.
//      Olikhetssvar och pennlösningar finns bara i avsnittet; kortet
//      länkar dit.
//   3. Valet: kurs → kapitel → svårighetsgrad, och slumpningen (alltid en uppgift).
//
// Adressen speglar valet och, när uppgifter slumpats, exakt vilka:
//   ?amne=matematik&kurs=ma1c&kap=4,5&niva=g,m&u=ma1c-4.2-g1,…
// En delad länk visar alltså samma uppgifter i samma ordning. Senaste
// valet sparas dessutom i localStorage (slumpaUppgifter.v1) som en
// bekvämlighet; adressen vinner alltid.

(function () {
    'use strict';

    const BANK = window.UPPGIFTSBANK.bygg();
    const NIVA_NAMN = window.UPPGIFTSBANK.NIVA_NAMN;
    const NIVA_BOKSTAV = window.UPPGIFTSBANK.NIVA_BOKSTAV;
    const BOKSTAV_NIVA = { g: 1, m: 2, a: 3 };
    const AMNEN = [{ kod: 'ma', namn: 'Matematik', param: 'matematik' }, { kod: 'fy', namn: 'Fysik', param: 'fysik' }];
    const KURS_ORDNING = ['ma1a', 'ma1b', 'ma1c', 'ma2a', 'ma2b', 'ma2c', 'ma3b', 'ma3c', 'ma4', 'fy1', 'fy2'];
    // Kursnamnen som i Ämne-menyn. De gamla beteckningarna (Ma 3b, Fysik 1)
    // används inte längre på sajten.
    const KORT = {
        fy1: 'Fysik nivå 1', fy2: 'Fysik nivå 2',
        ma1a: 'Matematik nivå 1a', ma1b: 'Matematik nivå 1b', ma1c: 'Matematik nivå 1c', ma2a: 'Matematik nivå 2a', ma2b: 'Matematik nivå 2b', ma2c: 'Matematik nivå 2c',
        ma3b: 'Matematik – fortsättning 1b', ma3c: 'Matematik – fortsättning 1c', ma4: 'Matematik – fortsättning 2',
    };
    const KURSNAMN_KORT = {
        fy1: 'Nivå 1', fy2: 'Nivå 2',
        ma1a: 'Nivå 1a', ma1b: 'Nivå 1b', ma1c: 'Nivå 1c', ma2a: 'Nivå 2a', ma2b: 'Nivå 2b', ma2c: 'Nivå 2c',
        ma3b: 'Fortsättning 1b', ma3c: 'Fortsättning 1c', ma4: 'Fortsättning 2',
    };
    BANK.kurser.sort((a, b) => KURS_ORDNING.indexOf(a.kod) - KURS_ORDNING.indexOf(b.kod));

    // ── 1. Rendering ────────────────────────────────────────────────

    function protectMath(md) {
        const tokens = [];
        md = md.replace(/\$\$([\s\S]+?)\$\$/g, (m) => { tokens.push(m); return '@@LABMATH' + (tokens.length - 1) + '@@'; });
        md = md.replace(/\$([^\n$]+?)\$/g, (m) => { tokens.push(m); return '@@LABMATH' + (tokens.length - 1) + '@@'; });
        return { md, tokens };
    }
    function restoreMath(html, tokens) {
        // Deluppgiftens bokstav hålls ihop med sin formel ("f) $3x^2 = …$").
        html = html.split(/(<[^>]*>)/).map(seg => seg.charAt(0) === '<' ? seg : seg
            .replace(/(^|[\s>;])([a-h])\)(?:&nbsp;| |[ \t])*(@@LABMATH\d+@@)/g,
                '$1<span class="delupp-bokstav">$2)&nbsp;$3</span>')
            .replace(/(^|[\s>;])([a-h])\)(?:&nbsp;| |[ \t])(?=[0-9A-Za-zÅÄÖåäöÉé])/g,
                '$1$2)&nbsp;')
            // Parentes + formel och formel + bindestreck + efterled limmas ihop
            // mot platshållarna, aldrig mot den återställda texten: ett mönster
            // som letar "$…$" vet inte vilka dollartecken som öppnar och vilka
            // som stänger. I ma1c-1.9-a2 parade det ihop slutet på $\dfrac{1}{x}$
            // med början på $-n-1$, och frågan visades som rå KaTeX-kod (samma
            // fel som rättades i katalog.html 2026-11-05).
            .replace(/\(( *)(@@LABMATH(\d+)@@)/g, (m, sp, ph, i) =>
                tokens[+i].startsWith('$$') ? m : '<span class="math-paren">(' + sp + ph + '</span>')
            .replace(/(@@LABMATH(\d+)@@)-([a-zA-Zåäöé]+)/g, (m, ph, i, w) =>
                tokens[+i].startsWith('$$') ? m : '<span class="var-compound">' + ph + '-' + w + '</span>')).join('');
        // Tal + enhet hålls ihop, och luckan mellan deluppgifter ger inget
        // indrag efter en radbrytning (radbrytning.js, delas av sidorna).
        html = window.RADBRYTNING.hallIhop(html, tokens);
        html = html.replace(/@@LABMATH(\d+)@@/g, (_, i) => tokens[+i]);
        const attrs = [];
        html = html.replace(/\b(data-tip|title|aria-label)="[^"]*"/g, (m) => {
            attrs.push(m);
            return '@@RMATTR' + (attrs.length - 1) + '@@';
        });
        html = html.replace(/(<em>[^<]{1,8}<\/em>)-([a-zA-Zåäöé]+)/g,
            '<span class="var-compound">$1-$2</span>');
        html = html.replace(
            /(<em>[^<]{1,3}<\/em>[₀-₉ₓᵧ]*)([  ](?:=|≈|&lt;|&gt;|≤|≥|≠|∝)[  ])(−?(?:<em>[^<]{1,3}<\/em>[₀-₉ₓᵧ]*|\d[\d,.]*(?: [^\s<]{1,8}){0,3}))/g,
            '<span class="var-compound">$1$2$3</span>');
        html = html.replace(/@@RMATTR(\d+)@@/g, (_, i) => attrs[+i]);
        return html;
    }
    const SUP_MAP = {
        '⁻': '-', '⁺': '+', '⁰': '0', '¹': '1', '²': '2', '³': '3', '⁴': '4',
        '⁵': '5', '⁶': '6', '⁷': '7', '⁸': '8', '⁹': '9', '⁽': '(', '⁾': ')', 'ⁿ': 'n',
    };
    function preprocessSuperscripts(md) {
        const tokens = [];
        md = md.replace(/<svg[\s\S]*?<\/svg>/g, (m) => { tokens.push(m); return '@@ATTR' + (tokens.length - 1) + '@@'; });
        md = md.replace(/\b(data-tip|title|aria-label)="([^"]*)"/g, (m) => { tokens.push(m); return '@@ATTR' + (tokens.length - 1) + '@@'; });
        md = md.replace(/[⁻⁺⁰¹²³⁴-⁹⁽⁾ⁿ]+/g, (run) => {
            let ascii = '';
            for (const ch of run) ascii += (SUP_MAP[ch] || ch);
            return '<sup>' + ascii + '</sup>';
        });
        return md.replace(/@@ATTR(\d+)@@/g, (_, i) => tokens[+i]);
    }
    function preprocessSubproblems(md) {
        const lines = md.split('\n');
        const isSub = (l) => /^\*\*[a-h]\)\s+.+\*\*\s*$/i.test(l);
        const out = [];
        let i = 0;
        while (i < lines.length) {
            if (isSub(lines[i])) {
                const group = [];
                let j = i;
                while (j < lines.length && isSub(lines[j])) group.push(lines[j++]);
                if (group.length >= 2) {
                    out.push('<div class="lab-deluppgifter">', '');
                    for (const g of group) out.push(g, '');
                    out.push('</div>', '');
                    i = j;
                    continue;
                }
            }
            out.push(lines[i++]);
        }
        return out.join('\n');
    }
    marked.setOptions({ gfm: true, breaks: false });
    marked.use({
        renderer: {
            table(header, body) {
                return '<div class="lab-tabell"><table>\n<thead>\n' + header +
                    '</thead>\n' + (body ? '<tbody>' + body + '</tbody>' : '') + '</table></div>\n';
            },
        },
    });
    function mdHtml(source) {
        if (!source) return '';
        const { md, tokens } = protectMath(source);
        return restoreMath(marked.parse(preprocessSubproblems(preprocessSuperscripts(md))), tokens);
    }
    function renderaMatte(el) {
        if (!window.renderMathInElement) return;
        renderMathInElement(el, {
            delimiters: [
                { left: '$$', right: '$$', display: true },
                { left: '$', right: '$', display: false },
            ],
            throwOnError: false,
        });
    }
    function mdBlock(source, klass) {
        return '<div class="' + (klass || 'lab-article-body lab-article-body-inline') + ' no-i18n">' + mdHtml(source) + '</div>';
    }
    function inlineMatte(text) {
        return String(text).split(/(\$[^$]+\$)/).map(del => {
            if (/^\$[^$]+\$$/.test(del) && window.katex) {
                try { return window.katex.renderToString(del.slice(1, -1), { throwOnError: false }); } catch (e) {}
            }
            return esc(del);
        }).join('');
    }
    function esc(s) {
        return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
    }
    function emTitel(s) { return esc(s).replace(/\*([^*]+)\*/g, '<em>$1</em>'); }

    // ── 2. Rättning (kopia av katalog.html) ─────────────────────────

    function extractAnswer(solution) {
        if (!solution) return '';
        const rader = [];
        const re = /\*\*(?:Svar|Answer)(?:\s*\(?([a-h])\))?:\*\*[\s\S]*?(?=\n\n|$)/g;
        let m;
        while ((m = re.exec(solution))) {
            let del = m[1] || null;
            const iRaden = !!del;
            if (!del) {
                const delar = solution.slice(0, m.index).match(/(?:^|\n)\*\*([a-h])\)/g);
                del = delar ? delar[delar.length - 1].match(/([a-h])\)/)[1] : null;
            }
            rader.push({ del, rest: m[0].replace(/^\*\*(?:Svar|Answer)[^*]*:\*\*\s*/, '').trim(), iRaden });
        }
        if (!rader.length) return '';
        const svar = (solution.match(/\*\*(Svar|Answer)/) || [])[1] + ':';
        const antalDelar = new Set((solution.match(/(?:^|\n)\*\*[a-h]\)/g) || []).map(x => x.trim())).size;
        if (rader.length === 1 && !rader[0].iRaden && antalDelar < 2) return '**' + svar + '** ' + rader[0].rest;
        return rader.map(r => (!r.del || /^\s*\**\s*[a-h]\)/.test(r.rest))
            ? '**' + svar + '** ' + r.rest
            : '**' + r.del + ')** ' + r.rest).join('\n\n');
    }
    function parseAnswerParts(input) {
        if (typeof input !== 'string') return null;
        let s = input.trim();
        if (!s) return null;
        const supMap = { '⁻': '-', '⁺': '+', '⁰': '0', '¹': '1', '²': '2', '³': '3', '⁴': '4', '⁵': '5', '⁶': '6', '⁷': '7', '⁸': '8', '⁹': '9' };
        s = s.replace(/[⁻⁺⁰¹²³⁴⁵⁶⁷⁸⁹]/g, ch => supMap[ch] || ch);
        s = s.replace(/[−–—]/g, '-');
        s = s.replace(/,/g, '.').replace(/(\d)\s+(\d)/g, '$1$2');
        s = s.replace(/\s*[·⋅*x×]\s*10\s*\^?\s*[({]?\s*([+-]?\d+)\s*[)}]?/g, 'e$1');
        const TAL = '-?\\s*\\d+(?:\\.\\d+)?(?:e[+-]?\\d+)?';
        const parTal = new RegExp('\\(\\s*(' + TAL + '(?:\\s*\\/\\s*' + TAL + ')?)\\s*\\)', 'gi');
        for (let n = 0; n < 3 && parTal.test(s); n++) {
            parTal.lastIndex = 0;
            s = s.replace(parTal, '$1');
        }
        s = s.replace(/-\s*-\s*/g, '').replace(/-\s+(?=\d)/g, '-');
        const fr = s.match(/(-?)(\d+(?:\.\d+)?)\s*\/\s*(-?)(\d+(?:\.\d+)?)(?![\d.e])/i);
        if (fr && parseFloat(fr[4]) !== 0) {
            return { value: (fr[1] ? -1 : 1) * (fr[3] ? -1 : 1) * parseFloat(fr[2]) / parseFloat(fr[4]), sig: 0 };
        }
        const m = s.match(/(-?)(\d+(?:\.\d+)?)(?:e([+-]?\d+))?/i);
        if (!m) return null;
        let digits = m[2].replace('.', '').replace(/^0+/, '');
        if (!m[2].includes('.')) digits = digits.replace(/0+$/, '');
        return { value: parseFloat(m[0]), sig: Math.max(digits.length, 1) };
    }
    function roundSig(x, n) {
        if (x === 0) return 0;
        return Number((x * (1 + 1e-10)).toPrecision(n));
    }
    function checkAnswer(input, expected) {
        if (!expected || typeof expected.value !== 'number') return null;
        // exakt: true/false finns bara på matematikens svar (exakta-svar.js)
        const text = typeof expected.exakt === 'boolean' ? EXAKTA_SVAR.forbered(input, expected) : input;
        const p = parseAnswerParts(text);
        if (!p) return 'unparseable';
        if (expected.ignoreSign) {
            const utanTecken = text.replace(/^(\s*\(?)\s*[-−–]\s*/, '$1');
            return checkAnswer(utanTecken, Object.assign({}, expected, { value: Math.abs(expected.value), ignoreSign: false }));
        }
        if (expected.exakt) return EXAKTA_SVAR.dom(p, expected.value, expected.tol, expected.unit);
        const tol = typeof expected.tol === 'number' ? expected.tol : 0.02;
        const abs = Math.abs(expected.value);
        const margin = abs > 0 ? abs * tol : Math.max(tol, 0.001);
        if (Math.abs(p.value - expected.value) <= margin) return 'correct';
        if (p.sig >= 2 && abs > 0) {
            const target = roundSig(expected.value, p.sig);
            if (Math.abs(p.value - target) <= Math.abs(target) * 1e-9) return 'correct';
        }
        return 'wrong';
    }
    function svarsradVardesiffror(solution, value, tol) {
        if (!solution || typeof value !== 'number' || !isFinite(value) || value === 0) return null;
        const block = (solution.match(/\*\*(?:Svar|Answer)[^*\n]*:\*\*[\s\S]*?(?=\n\n|$)/g) || []).join(' ');
        if (!block) return null;
        const s = block
            .replace(/\{,\}/g, ',')
            .replace(/\\+(?:cdot|times)/g, '·')
            .replace(/<sup>\s*([^<]*?)\s*<\/sup>/g, '^{$1}')
            .replace(/\\+[,;: !]|~|&nbsp;|&thinsp;|&#8239;/g, ' ')
            .replace(/[   ]/g, ' ')
            .replace(/[−–]/g, '-')
            .replace(/(\d) (?=\d{3}(?!\d))/g, '$1');
        const re = /-?\d+(?:[.,]\d+)?(?:\s*[·⋅*×]\s*10\s*(?:\^\s*\{?\s*[-+]?\d+\s*\}?|[⁻⁺⁰¹²³⁴⁵⁶⁷⁸⁹]+))?/g;
        const marg = Math.abs(value) * Math.max(typeof tol === 'number' ? tol : 0.02, 0.02);
        let bast = null, m;
        while ((m = re.exec(s))) {
            const p = parseAnswerParts(m[0]);
            if (!p || !p.sig) continue;
            if (Math.abs(Math.abs(p.value) - Math.abs(value)) > marg) continue;
            const mant = m[0].match(/\d+(?:[.,]\d+)?/)[0];
            const sig = /[.,]/.test(mant) ? p.sig : Math.max(mant.replace(/^0+/, '').length, 1);
            bast = bast === null ? sig : Math.max(bast, sig);
        }
        return bast;
    }
    function forMangaVardesiffror(input, expected, solution) {
        const p = parseAnswerParts(input);
        if (!p || !p.sig) return false;
        const tillatna = svarsradVardesiffror(solution, expected.value, expected.tol);
        return tillatna !== null && p.sig > tillatna;
    }
    function checkDelsvarMangd(input, d) {
        if (!input || !input.trim()) return 'unparseable';
        const s = (typeof d.exakt === 'boolean' ? EXAKTA_SVAR.forbered(input, d) : input).replace(/[−–—]/g, '-')
            .replace(/±\s*(\d+(?:[.,]\d+)?)/g, '$1 och -$1')
            .replace(/[a-zA-Zåäö₀-₉]+\s*=/g, ' ');
        const tokens = s.split(/\s*(?:\boch\b|\beller\b|\band\b|\bor\b|;|,\s+|\s{1,})\s*/i)
            .map(t => parseAnswerParts(t)).filter(Boolean).map(p => p.value);
        if (!tokens.length) return 'unparseable';
        const kvar = d.values.slice();
        const nara = (v, e) => Math.abs(v - e) <= Math.max(Math.abs(e) * (d.tol || 0.02), 0.001);
        let nastan = false;
        for (const v of tokens) {
            let i = kvar.findIndex(e => d.exakt ? EXAKTA_SVAR.lika(v, e) : nara(v, e));
            if (i < 0 && d.exakt) {
                i = kvar.findIndex(e => nara(v, e));
                nastan = true;
            }
            if (i < 0) return 'wrong';
            kvar.splice(i, 1);
        }
        if (nastan) return 'nara';
        return kvar.length ? 'wrong' : 'correct';
    }
    function checkDelsvar(input, d) {
        if (Array.isArray(d.values)) return checkDelsvarMangd(input, d);
        if (typeof d.value !== 'number') return null;
        return checkAnswer(input, d);
    }
    function utanSvarsinstruktion(q) {
        return q.replace(/(?<!\*)\*(?!\*)((?:[^*\n]|\*\*[^*\n]+\*\*)+)\*(?!\*)/g, (hel, inre) => {
            inre = inre.replace(/\s+och ange [^.]*som ditt (?:numeriska )?svar/, '');
            if (!/(^|\.\s+)Ange\b/.test(inre)) return '*' + inre + '*';
            const kvar = inre.split(/(?<=\.)\s+(?=[A-ZÅÄÖ])/).filter(m => !/^\s*Ange\b/.test(m)).join(' ').trim();
            return kvar ? '*' + kvar + '*' : '';
        }).replace(/\n{3,}/g, '\n\n').replace(/(\n|<br>)+\s*$/, '');
    }
    const ordDel = (d) => typeof d.value !== 'number' && !Array.isArray(d.values);

    const BESKED = {
        correct: '<span class="lab-ovning-feedback is-correct">✓ Rätt!</span>',
        wrong: '<span class="lab-ovning-feedback is-wrong">✗ Inte riktigt, försök igen</span>',
        unparseable: '<span class="lab-ovning-feedback is-wrong">Kunde inte tolka svaret som ett tal</span>',
        avrundat: '<span class="lab-ovning-feedback is-varning">Nästan. Det ser ut som ett avrundat värde, men här ska svaret vara exakt. Skriv alla siffror.</span>',
        nara: '<span class="lab-ovning-feedback is-wrong">✗ Nära, men inte rätt. Här ska svaret vara exakt, så kontrollera uträkningen.</span>',
        ord: '<span class="lab-ovning-feedback is-ord">Jämför med svaret under Visa svar</span>',
        vardesiffror: '<span class="lab-ovning-feedback is-varning">✓ Rätt räknat, men kontrollera antalet ' +
            '<a href="katalog.html?id=fy1-1.2&amp;block=obs-2-vardesiffror" target="_blank" rel="noopener" class="lab-ovning-feedback-lank">värdesiffror</a>. ' +
            'Svaret ska inte ha fler värdesiffror än det minst noggranna givna värdet.</span>',
    };

    // ── 3. Valet och slumpningen ────────────────────────────────────

    const $ = (id) => document.getElementById(id);
    const kursAv = (kod) => BANK.kurser.find(k => k.kod === kod);

    const state = { amne: 'ma', kurs: null, kap: [], nivaer: [1, 2, 3] };
    let visade = [];          // uppgiftsposter i visningsordning
    let kortNr = 0;           // unikt nummer per kort (radioknapparnas namn)

    // Uppgifterna i valda kapitel på valda nivåer, utan dubbletter (samma
    // övning kan i teorin nås från två avsnitt i en kurs).
    function urval(kap, nivaer) {
        const kurs = kursAv(state.kurs);
        if (!kurs) return [];
        const sett = new Set();
        const ut = [];
        for (const k of kurs.kapitel) {
            if (!kap.includes(k.nr)) continue;
            for (const a of k.avsnitt) for (const u of a.uppgifter) {
                if (!nivaer.includes(u.niva) || sett.has(u.id)) continue;
                sett.add(u.id);
                ut.push(u);
            }
        }
        return ut;
    }

    function ritaAmnen() {
        $('amnen').innerHTML = AMNEN.filter(a => BANK.kurser.some(k => k.amne === a.kod)).map(a =>
            '<button type="button" class="su-chip' + (a.kod === state.amne ? ' is-on' : '') +
            '" data-amne="' + a.kod + '" aria-pressed="' + (a.kod === state.amne) + '">' + a.namn + '</button>').join('');
    }
    // Valet går i steg (önskemål 2026-11-30): Ämne, sedan Spår (bara
    // matematiken: b-spåret eller c-spåret), sedan Nivå. I nivåsteget står
    // spårets nivå 1 och 2 på en rad och fortsättningskurserna på raden
    // under, som på sidan Nationella prov. Fysiken har inga spår, så där
    // göms spårsteget och stegen numreras om.
    const SPAR = {
        ma: [
            { kod: 'a', namn: 'a-spåret', rader: [['ma1a', 'ma2a']] },
            { kod: 'b', namn: 'b-spåret', rader: [['ma1b', 'ma2b'], ['ma3b']] },
            { kod: 'c', namn: 'c-spåret', rader: [['ma1c', 'ma2c'], ['ma3c', 'ma4']] },
        ],
    };
    // Spåren med de kurser som finns i banken.
    function sparFor(amne) {
        const kurser = BANK.kurser.filter(k => k.amne === amne);
        return (SPAR[amne] || []).map(sp => Object.assign({}, sp, {
            rader: sp.rader.map(rad => rad.map(kod => kurser.find(k => k.kod === kod)).filter(Boolean)).filter(rad => rad.length),
        })).filter(sp => sp.rader.length);
    }
    function sparMedKurs(kod) {
        return sparFor(state.amne).find(sp => sp.rader.some(rad => rad.some(k => k.kod === kod))) || null;
    }
    function kursKnapp(k) {
        return '<button type="button" class="su-chip' + (k.kod === state.kurs ? ' is-on' : '') +
            '" data-kurs="' + k.kod + '" aria-pressed="' + (k.kod === state.kurs) + '" title="' + esc(k.namn) + '">' +
            esc(KURSNAMN_KORT[k.kod] || k.namn) + '</button>';
    }
    function ritaSpar() {
        const spar = sparFor(state.amne);
        $('sparSteg').hidden = !spar.length;
        const aktivt = sparMedKurs(state.kurs);
        $('spar').innerHTML = spar.map(sp =>
            '<button type="button" class="su-chip' + (aktivt && aktivt.kod === sp.kod ? ' is-on' : '') +
            '" data-spar="' + sp.kod + '" aria-pressed="' + !!(aktivt && aktivt.kod === sp.kod) + '">' + sp.namn + '</button>').join('');
        // Stegnumren följer de steg som syns.
        let n = 0;
        document.querySelectorAll('.su-val .su-steg').forEach(sec => {
            const nr = sec.querySelector('.su-steg-nr');
            if (nr && !sec.hidden) nr.textContent = ++n;
        });
    }
    function ritaKurser() {
        const kurser = BANK.kurser.filter(k => k.amne === state.amne);
        const spar = sparFor(state.amne);
        if (!spar.length) {
            $('kurser').innerHTML = '<div class="su-kursrad">' + kurser.map(kursKnapp).join('') + '</div>';
            return;
        }
        const sp = sparMedKurs(state.kurs) || spar[0];
        $('kurser').innerHTML = sp.rader.map(rad => '<div class="su-kursrad">' + rad.map(kursKnapp).join('') + '</div>').join('');
    }
    function ritaKapitel() {
        const kurs = kursAv(state.kurs);
        $('kapitel').innerHTML = kurs ? kurs.kapitel.map(k => {
            const n = urvalKapitel(k).length;
            return '<li><label class="' + (n ? '' : 'is-tom') + '"><input type="checkbox" value="' + esc(k.nr) + '"' +
                (state.kap.includes(k.nr) ? ' checked' : '') + '>' +
                '<span class="su-nr">' + esc(k.nr) + '</span><span>' + emTitel(k.namn) + '</span>' +
                '<span class="su-antal">' + n + '</span></label></li>';
        }).join('') : '';
    }
    function urvalKapitel(k) {
        let n = [];
        for (const a of k.avsnitt) for (const u of a.uppgifter) if (state.nivaer.includes(u.niva)) n.push(u.id);
        return [...new Set(n)];
    }
    function ritaNivaer() {
        const per = { 1: 0, 2: 0, 3: 0 };
        for (const u of urval(state.kap, [1, 2, 3])) per[u.niva]++;
        $('nivaer').innerHTML = [1, 2, 3].map(n =>
            '<li class="su-niva-' + n + '"><label class="' + (per[n] || !state.kap.length ? '' : 'is-tom') + '"><input type="checkbox" value="' + n + '"' +
            (state.nivaer.includes(n) ? ' checked' : '') + '><span>' + NIVA_NAMN[n] + '</span>' +
            '<span class="su-antal">' + (state.kap.length ? per[n] : '') + '</span></label></li>').join('');
    }
    function ritaSumma() {
        const n = urval(state.kap, state.nivaer).length;
        let text;
        if (!state.kap.length) text = 'Kryssa i minst ett kapitel.';
        else if (!state.nivaer.length) text = 'Kryssa i minst en svårighetsgrad.';
        else text = n === 1 ? '1 uppgift att slumpa ur' : n + ' uppgifter att slumpa ur';
        $('summa').textContent = text;
        $('slumpa').disabled = !n;
    }
    function ritaVal() {
        ritaAmnen(); ritaSpar(); ritaKurser(); ritaKapitel(); ritaNivaer(); ritaSumma();
    }

    function blanda(arr) {
        const a = arr.slice();
        for (let i = a.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [a[i], a[j]] = [a[j], a[i]];
        }
        return a;
    }
    function slumpa() {
        const pool = urval(state.kap, state.nivaer);
        if (!pool.length) return;
        visade = blanda(pool).slice(0, 1);
        ritaUppgifter(true);
        spara();
        const forsta = $('uppgifter').querySelector('.su-kort');
        if (forsta && window.innerWidth < 900) forsta.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
    function bytUt(i) {
        const pool = urval(state.kap, state.nivaer);
        const visadeId = new Set(visade.map(u => u.id));
        // Byt helst till en uppgift på samma nivå, annars vilken som helst.
        let kandidater = pool.filter(u => !visadeId.has(u.id) && u.niva === visade[i].niva);
        if (!kandidater.length) kandidater = pool.filter(u => !visadeId.has(u.id));
        if (!kandidater.length) return false;
        visade[i] = kandidater[Math.floor(Math.random() * kandidater.length)];
        const gammal = $('uppgifter').children[i];
        const nytt = byggKort(visade[i], i);
        gammal.replaceWith(nytt);
        nytt.classList.add('is-ny');
        spara();
        return true;
    }

    // Var i den valda kursen uppgiften står (Ma 1b visar 1b:s numrering).
    function platsI(u) {
        return u.kurser.find(k => k.kurs === state.kurs) || u.kurser[0];
    }

    function byggKort(u, i) {
        // Matematikens svar får exakt: true/false, fysiken rättas som förut
        const q = /^fy/.test(u.avsnitt) || !window.EXAKTA_SVAR ? u.uppgift : EXAKTA_SVAR.klassa(u.uppgift);
        const plats = platsI(u);
        const isMC = Array.isArray(q.choices) && typeof q.correct === 'number';
        const delar = !isMC && Array.isArray(q.delsvar) && q.delsvar.length ? q.delsvar : null;
        const fraga = delar ? utanSvarsinstruktion(q.question) : q.question;
        const fysik = /^fy/.test(u.avsnitt);
        const nr = ++kortNr;
        const el = document.createElement('article');
        el.className = 'lab-ovning lab-ovning-level-' + u.niva + ' su-kort';
        el.id = 'u-' + u.id;
        const lank = 'katalog.html?id=' + encodeURIComponent(plats.avsnitt) + ':ovningar';

        let svarsdel = '';
        if (delar) {
            svarsdel = '<div class="lab-ovning-answer-row"><div class="lab-ovning-input-col lab-ovning-delar">' +
                '<div class="lab-ovning-fx-bar"><span class="lab-ovning-answer-label">Dina svar</span></div>' +
                delar.map((d, j) => {
                    const forst = j === 0 || delar[j - 1].del !== d.del;
                    const ord = ordDel(d) || d.olikhet;
                    return '<div class="lab-ovning-del' + (forst ? ' is-forst' : '') + '">' +
                        '<span class="lab-ovning-del-bokstav"' + (forst ? '' : ' aria-hidden="true"') + '>' + (forst && d.del ? esc(d.del) + ')' : '') + '</span>' +
                        '<div class="lab-ovning-del-falt">' +
                        (d.etikett ? '<span class="lab-ovning-del-etikett">' + inlineMatte(d.etikett) + '</span>' : '') +
                        '<div class="lab-ovning-input-wrap"><input type="text" data-del="' + j + '" class="lab-ovning-answer-input' + (ord ? ' is-ord' : '') + '"' +
                        (ord ? ' placeholder="Skriv ditt svar"' : '') +
                        (!ord && d.unit ? ' style="padding-right:' + (24 + d.unit.length * 8) + 'px"' : '') +
                        ' aria-label="Svar på ' + esc(d.del || '') + '">' +
                        (!ord && d.unit ? '<span class="lab-ovning-unit">' + esc(d.unit) + '</span>' : '') + '</div>' +
                        '<span class="su-besked" data-besked="' + j + '"></span></div></div>';
                }).join('') + '</div></div>';
        } else if (isMC) {
            svarsdel = '<div class="lab-ovning-choices">' + q.choices.map((c, j) =>
                '<label class="lab-ovning-choice"><input type="radio" name="su-val-' + nr + '" value="' + j + '">' +
                '<span class="lab-ovning-choice-marker">' + String.fromCharCode(65 + j) + '</span>' +
                mdBlock(c, 'lab-ovning-choice-text') + '</label>').join('') +
                '<span class="su-besked" data-besked="mc"></span></div>';
        } else if (q.answer) {
            svarsdel = '<div class="lab-ovning-answer-row"><div class="lab-ovning-input-col">' +
                '<div class="lab-ovning-fx-bar"><span class="lab-ovning-answer-label">Ditt svar</span></div>' +
                '<div class="lab-ovning-input-wrap"><input type="text" class="lab-ovning-answer-input" data-svar="1" aria-label="Ditt svar">' +
                (q.answer.unit ? '<span class="lab-ovning-unit">' + esc(q.answer.unit) + '</span>' : '') + '</div></div>' +
                '<span class="su-besked" data-besked="svar"></span></div>';
        } else {
            // Öppen fråga utan automaträttning: rutan visas ändå, som i katalogen.
            svarsdel = '<div class="lab-ovning-answer-row"><div class="lab-ovning-input-col">' +
                '<div class="lab-ovning-fx-bar"><span class="lab-ovning-answer-label">Ditt svar</span></div>' +
                '<div class="lab-ovning-input-wrap"><input type="text" class="lab-ovning-answer-input is-ord" aria-label="Ditt svar"></div></div></div>';
        }
        const rattas = delar ? delar.some(d => typeof d.value === 'number' || Array.isArray(d.values)) : (isMC || !!q.answer);

        el.innerHTML =
            '<div class="lab-ovning-head"><span class="lab-mono-label">' + NIVA_NAMN[u.niva] + '</span>' +
            '<span class="lab-mono-label">Uppgift <span class="su-plats">' + (i + 1) + '</span> / <span class="su-totalt">' + visade.length + '</span></span></div>' +
            '<div class="su-kalla"><span>' + esc(KORT[plats.kurs] || plats.kurs) + ' · ' + esc(plats.num) + ' ' + emTitel(plats.titel) + '</span>' +
            '<a href="' + lank + '" target="_blank" rel="noopener">Öppna avsnittet</a>' +
            '<span class="su-id" title="Uppgiftens id">' + esc(u.id) + '</span></div>' +
            mdBlock(fraga, 'lab-article-body lab-article-body-inline lab-ovning-question') +
            svarsdel +
            '<div class="lab-ovning-buttons">' +
            (rattas ? '<button type="button" class="lab-btn lab-btn-primary" data-g="kontrollera">Kontrollera</button>' : '') +
            '<button type="button" class="lab-btn lab-btn-quiet" data-g="svar">Visa svar</button>' +
            '<button type="button" class="lab-btn lab-btn-quiet" data-g="losning">Visa lösningsförslag</button>' +
            '<button type="button" class="lab-btn lab-btn-quiet" data-g="byt" title="Byt ut mot en annan uppgift ur samma urval">Byt uppgift</button>' +
            '</div>' +
            '<div class="lab-ovning-answer-only" hidden></div>' +
            '<div class="lab-ovning-solution" hidden></div>';
        el._u = u;
        el._q = q;
        el._fysik = fysik;
        el._delar = delar;
        el._isMC = isMC;
        renderaMatte(el);
        return el;
    }

    function kontrollera(el) {
        const q = el._q;
        if (el._delar) {
            const resultat = [];
            el._delar.forEach((d, j) => {
                const input = el.querySelector('input[data-del="' + j + '"]');
                const ut = el.querySelector('[data-besked="' + j + '"]');
                const v = input.value;
                let r;
                if (ordDel(d) || d.olikhet) r = 'ord';
                else if (!v.trim()) r = null;
                else {
                    r = checkDelsvar(v, d);
                    if (r === 'correct' && el._fysik && typeof d.value === 'number' && forMangaVardesiffror(v, d, q.solution)) r = 'vardesiffror';
                }
                markera(input, r);
                ut.innerHTML = r ? BESKED[r] : '';
                resultat.push(r);
            });
            const raknade = resultat.filter(r => r !== 'ord');
            if (resultat.some(r => r && r !== 'unparseable')) raknaGjord(el, raknade.length > 0 && raknade.every(r => r === 'correct' || r === 'vardesiffror'));
            return;
        }
        if (el._isMC) {
            const vald = el.querySelector('input[type="radio"]:checked');
            if (!vald) return;
            const j = Number(vald.value);
            el.querySelectorAll('.lab-ovning-choice').forEach((c, k) => {
                c.classList.toggle('is-selected', k === j);
                c.classList.toggle('is-correct', k === j && j === q.correct);
                c.classList.toggle('is-wrong', k === j && j !== q.correct);
                c.classList.toggle('is-reveal', k !== j && k === q.correct && j !== q.correct);
            });
            raknaGjord(el, j === q.correct);
            el.querySelector('[data-besked="mc"]').innerHTML = j === q.correct ? BESKED.correct
                : '<span class="lab-ovning-feedback is-wrong">✗ Inte riktigt, rätt alternativ är markerat</span>';
            return;
        }
        const input = el.querySelector('input[data-svar]');
        if (!input) return;   // öppen fråga: inget facit att rätta mot
        let r = checkAnswer(input.value, q.answer);
        if (r === 'correct' && el._fysik && forMangaVardesiffror(input.value, q.answer, q.solution)) r = 'vardesiffror';
        markera(input, r);
        el.querySelector('[data-besked="svar"]').innerHTML = r ? BESKED[r] : '';
        if (r && r !== 'unparseable') raknaGjord(el, r === 'correct' || r === 'vardesiffror');
    }

    // ── Räknaren: uppgifter gjorda under besöket ────────────────────
    // En klapp på axeln (önskemål från en elev, 2026-12-04). En uppgift
    // räknas som gjord när eleven kontrollerat ett svar (rätt eller fel), eller när eleven öppnat
    // svaret eller lösningsförslaget för att jämföra. Varje uppgift räknas
    // en gång, och "rätt vid kontroll" räknar de uppgifter som någon gång
    // kontrollerats som rätt. Räkningen ligger i sessionStorage: den följer fliken genom
    // omladdningar och nollställs när fliken stängs.
    const RAKNARE_NYCKEL = 'slumpaUppgifter.besok';
    let besok = { gjorda: [], ratt: [] };
    try {
        const s = JSON.parse(sessionStorage.getItem(RAKNARE_NYCKEL) || 'null');
        if (s && Array.isArray(s.gjorda) && Array.isArray(s.ratt)) besok = s;
    } catch (e) {}
    let beromTimer = null;
    const BERÖM = ['Bra jobbat!', 'Snyggt!', 'Starkt!', 'Du är på gång!', 'Fint arbete!', 'Imponerande!'];
    function ritaRaknare(firande) {
        const ruta = $('raknare');
        const n = besok.gjorda.length;
        ruta.hidden = n === 0;
        if (!n) return;
        const r = besok.ratt.length;
        $('raknareTal').textContent = n;
        $('raknareText').textContent = (n === 1 ? 'uppgift gjord' : 'uppgifter gjorda') + ' under besöket';
        $('raknareRatt').textContent = r ? (r === n ? 'alla rätt vid kontroll' : r + ' rätt vid kontroll') : '';
        const beröm = $('raknareBerom');
        if (firande) {
            beröm.textContent = BERÖM[Math.floor(n / 5 - 1) % BERÖM.length] + ' ' + n + ' uppgifter.';
            beröm.hidden = false;
            ruta.classList.remove('is-firar');
            void ruta.offsetWidth;
            ruta.classList.add('is-firar');
            clearTimeout(beromTimer);
            beromTimer = setTimeout(() => { beröm.hidden = true; }, 6000);
        }
    }
    function raknaGjord(el, ratt) {
        const id = el._u.id;
        let ny = false;
        if (!besok.gjorda.includes(id)) { besok.gjorda.push(id); ny = true; }
        if (ratt && !besok.ratt.includes(id)) besok.ratt.push(id);
        try { sessionStorage.setItem(RAKNARE_NYCKEL, JSON.stringify(besok)); } catch (e) {}
        ritaRaknare(ny && besok.gjorda.length % 5 === 0);
        if (ny) {
            const tal = $('raknareTal');
            tal.classList.remove('is-ny');
            void tal.offsetWidth;
            tal.classList.add('is-ny');
        }
    }
    function markera(input, r) {
        input.classList.toggle('is-correct', r === 'correct');
        input.classList.toggle('is-wrong', r === 'wrong' || r === 'nara');
        input.classList.toggle('is-varning', r === 'vardesiffror' || r === 'avrundat');
    }

    function vaxla(el, vad) {
        const q = el._u.uppgift;
        const svarRuta = el.querySelector('.lab-ovning-answer-only');
        const losRuta = el.querySelector('.lab-ovning-solution');
        const svarKnapp = el.querySelector('[data-g="svar"]');
        const losKnapp = el.querySelector('[data-g="losning"]');
        raknaGjord(el, false);
        if (vad === 'svar') {
            if (!svarRuta.dataset.klar) {
                const svar = extractAnswer(q.solution) || (el._isMC
                    ? '**Svar:** Alternativ ' + String.fromCharCode(65 + q.correct) + ', ' + q.choices[q.correct] : '');
                svarRuta.innerHTML = svar ? mdBlock(svar) : '<p>Svaret står i lösningsförslaget.</p>';
                renderaMatte(svarRuta);
                svarRuta.dataset.klar = '1';
            }
            svarRuta.hidden = !svarRuta.hidden || !losRuta.hidden;
            svarKnapp.textContent = svarRuta.hidden ? 'Visa svar' : 'Dölj svar';
        } else {
            if (!losRuta.dataset.klar) {
                const plats = platsI(el._u);
                losRuta.innerHTML = '<div class="lab-mono-label" style="margin-bottom:8px">Lösningsförslag</div>' +
                    mdBlock(q.solution) +
                    (q.penna ? '<p class="su-penna">Lösningen finns också som pennlösning, steg för steg, i ' +
                        '<a href="katalog.html?id=' + encodeURIComponent(plats.avsnitt) + ':ovningar" target="_blank" rel="noopener">avsnittets övningar</a>.</p>' : '');
                renderaMatte(losRuta);
                losRuta.dataset.klar = '1';
            }
            losRuta.hidden = !losRuta.hidden;
            losKnapp.textContent = losRuta.hidden ? 'Visa lösningsförslag' : 'Dölj lösningsförslag';
            if (!losRuta.hidden) { svarRuta.hidden = true; svarKnapp.textContent = 'Visa svar'; }
        }
    }

    function ritaUppgifter(ny) {
        const ut = $('uppgifter');
        ut.innerHTML = '';
        if (!visade.length) {
            ut.innerHTML = '<p class="su-tom">Välj kurs, kapitel och svårighetsgrad och tryck på Slumpa uppgifter.</p>';
            $('resultatHuvud').hidden = true;
            return;
        }
        visade.forEach((u, i) => {
            const k = byggKort(u, i);
            if (ny) k.classList.add('is-ny');
            ut.appendChild(k);
        });
        $('resultatHuvud').hidden = false;
        const kurs = kursAv(state.kurs);
        $('resultatRubrik').textContent = (kurs ? (KORT[kurs.kod] || kurs.namn) + ', ' : '') +
            (visade.length === 1 ? '1 uppgift' : visade.length + ' uppgifter');
    }

    // ── Adressen och det sparade valet ──────────────────────────────

    function adress(medUppgifter) {
        const p = new URLSearchParams();
        p.set('amne', AMNEN.find(a => a.kod === state.amne).param);
        if (state.kurs) p.set('kurs', state.kurs);
        if (state.kap.length) p.set('kap', state.kap.join(','));
        p.set('niva', state.nivaer.map(n => NIVA_BOKSTAV[n]).join(','));
        if (medUppgifter && visade.length) p.set('u', visade.map(u => u.id).join(','));
        return location.pathname + '?' + p.toString().replace(/%2C/g, ',');
    }
    function spara() {
        history.replaceState(null, '', adress(true));
        try { localStorage.setItem('slumpaUppgifter.v1', JSON.stringify(state)); } catch (e) {}
    }

    function lasStart() {
        const p = new URLSearchParams(location.search);
        let sparat = null;
        try { sparat = JSON.parse(localStorage.getItem('slumpaUppgifter.v1') || 'null'); } catch (e) {}
        const amneParam = AMNEN.find(a => a.param === p.get('amne'));
        const kursParam = kursAv(p.get('kurs'));
        if (kursParam) {
            state.amne = kursParam.amne;
            state.kurs = kursParam.kod;
        } else if (amneParam) {
            state.amne = amneParam.kod;
            if (sparat && kursAv(sparat.kurs) && kursAv(sparat.kurs).amne === state.amne) Object.assign(state, sparat, { amne: state.amne });
        } else if (sparat && kursAv(sparat.kurs)) {
            Object.assign(state, sparat);
        }
        if (!kursAv(state.kurs) || kursAv(state.kurs).amne !== state.amne) {
            const forsta = BANK.kurser.find(k => k.amne === state.amne);
            state.kurs = forsta ? forsta.kod : null;
            state.kap = [];
        }
        const kurs = kursAv(state.kurs);
        const finns = kurs ? kurs.kapitel.map(k => k.nr) : [];
        if (p.has('kap')) state.kap = p.get('kap').split(',').map(s => s.trim()).filter(s => finns.includes(s));
        state.kap = (state.kap || []).filter(s => finns.includes(s));
        if (p.has('niva')) {
            const n = p.get('niva').split(',').map(s => BOKSTAV_NIVA[s.trim()]).filter(Boolean);
            if (n.length) state.nivaer = n;
        }
        if (!Array.isArray(state.nivaer) || !state.nivaer.length) state.nivaer = [1, 2, 3];
        // Delad länk med uppgifter: visa exakt dem, i samma ordning.
        if (p.has('u')) {
            visade = p.get('u').split(',').map(id => BANK.perId[id.trim()]).filter(Boolean);
            if (visade.length && !p.has('kap')) {
                // Länk utan kapitel: kryssa i kapitlen uppgifterna kommer från.
                state.kap = [...new Set(visade.map(u => platsI(u)).filter(pl => pl.kurs === state.kurs).map(pl => pl.kapitel))];
            }
        }
    }

    // ── Händelser ───────────────────────────────────────────────────

    $('amnen').addEventListener('click', (e) => {
        const b = e.target.closest('[data-amne]');
        if (!b || b.dataset.amne === state.amne) return;
        state.amne = b.dataset.amne;
        const forsta = BANK.kurser.find(k => k.amne === state.amne);
        state.kurs = forsta ? forsta.kod : null;
        state.kap = [];
        ritaVal();
        history.replaceState(null, '', adress(false));
    });
    $('spar').addEventListener('click', (e) => {
        const b = e.target.closest('[data-spar]');
        if (!b) return;
        const sp = sparFor(state.amne).find(s => s.kod === b.dataset.spar);
        const nu = sparMedKurs(state.kurs);
        if (!sp || (nu && nu.kod === sp.kod)) return;
        state.kurs = sp.rader[0][0].kod;
        state.kap = [];
        ritaVal();
        history.replaceState(null, '', adress(false));
    });
    $('kurser').addEventListener('click', (e) => {
        const b = e.target.closest('[data-kurs]');
        if (!b || b.dataset.kurs === state.kurs) return;
        state.kurs = b.dataset.kurs;
        state.kap = [];
        ritaVal();
        history.replaceState(null, '', adress(false));
    });
    $('kapitel').addEventListener('change', () => {
        state.kap = [...$('kapitel').querySelectorAll('input:checked')].map(i => i.value);
        ritaNivaer(); ritaSumma();
    });
    $('kapAlla').onclick = () => { state.kap = kursAv(state.kurs).kapitel.map(k => k.nr); ritaKapitel(); ritaNivaer(); ritaSumma(); };
    $('kapInga').onclick = () => { state.kap = []; ritaKapitel(); ritaNivaer(); ritaSumma(); };
    $('nivaer').addEventListener('change', () => {
        state.nivaer = [...$('nivaer').querySelectorAll('input:checked')].map(i => Number(i.value));
        ritaKapitel(); ritaSumma();
    });
    $('slumpa').onclick = slumpa;
    $('slumpaNya').onclick = slumpa;
    $('skrivUt').onclick = () => window.print();
    $('kopiera').onclick = () => {
        const url = location.origin + adress(true);
        const klar = () => {
            const b = $('kopiera');
            b.textContent = 'Länken är kopierad';
            setTimeout(() => { b.textContent = 'Kopiera länk'; }, 2200);
        };
        if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(url).then(klar, () => prompt('Kopiera länken:', url));
        else prompt('Kopiera länken:', url);
    };

    $('uppgifter').addEventListener('click', (e) => {
        const b = e.target.closest('[data-g]');
        if (!b) return;
        const el = b.closest('.su-kort');
        const g = b.dataset.g;
        if (g === 'kontrollera') kontrollera(el);
        else if (g === 'svar' || g === 'losning') vaxla(el, g);
        else if (g === 'byt') {
            const i = [...$('uppgifter').children].indexOf(el);
            if (!bytUt(i)) {
                b.textContent = 'Inga fler uppgifter i urvalet';
                b.disabled = true;
            }
        }
    });
    $('uppgifter').addEventListener('change', (e) => {
        const r = e.target.closest('input[type="radio"]');
        if (!r) return;
        const el = r.closest('.su-kort');
        el.querySelectorAll('.lab-ovning-choice').forEach((c, k) => {
            c.classList.toggle('is-selected', k === Number(r.value));
            c.classList.remove('is-correct', 'is-wrong', 'is-reveal');
        });
        el.querySelector('[data-besked="mc"]').innerHTML = '';
    });
    $('uppgifter').addEventListener('keydown', (e) => {
        if (e.key !== 'Enter' || e.target.tagName !== 'INPUT') return;
        e.preventDefault();
        kontrollera(e.target.closest('.su-kort'));
    });
    $('uppgifter').addEventListener('input', (e) => {
        if (e.target.tagName !== 'INPUT' || e.target.type === 'radio') return;
        markera(e.target, null);
        const falt = e.target.closest('.lab-ovning-del-falt, .lab-ovning-answer-row');
        const b = falt && falt.querySelector('.su-besked');
        if (b) b.innerHTML = '';
    });

    $('raknareAterstall').onclick = () => {
        if (!confirm('Vill du nollställa räknaren?')) return;
        besok = { gjorda: [], ratt: [] };
        try { sessionStorage.removeItem(RAKNARE_NYCKEL); } catch (e) {}
        clearTimeout(beromTimer);
        $('raknareBerom').hidden = true;
        ritaRaknare(false);
    };

    lasStart();
    ritaVal();
    ritaRaknare(false);
    if (visade.length) ritaUppgifter(false);
})();
