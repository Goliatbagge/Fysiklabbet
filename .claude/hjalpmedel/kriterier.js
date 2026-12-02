// Hjälpmedelskriterier för matematikuppgifterna: Utan räknare, Med räknare
// Med GeoGebra eller Med kalkylblad. Kriterierna är framtagna ur mönstren i de nationella
// proven i matematik (data/np/ma*.js och PDF:erna i NP/): delprov B och C
// skrivs utan digitala verktyg, delprov D med. Se KRITERIER.md i samma mapp
// för resonemanget bakom varje regel.
//
// klassa(fraga, losning) → { typ: 'utan' | 'räknare' | 'geogebra' | 'kalkylblad', skal }
// Används av stampla.js (förslag till nya uppgifter) och av verifieraren
// verify-hjalpmedel.js. Den slutliga markeringen står i uppgiften själv
// (hjalpmedel: i data/ovningar.js, hjälpmedel: i ::: exempel), och den
// får alltid ändras för hand när klassaren har fel.

'use strict';

const TYPER = ['utan', 'räknare', 'geogebra', 'kalkylblad'];

// ── Kalkylblad ─────────────────────────────────────────────────────────
// Uppgiften löses genom att en formel skrivs i en cell och dras nedåt
// (sparande och lån år för år i Ma 1b/1c). Att TOLKA en formel som redan
// står i uppgiften ("Vilken årsränta har kontot?") är ingen
// kalkylbladsuppgift, och GeoGebras kalkylblad räknas som GeoGebra
// (GeoGebra-regeln prövas först).
const KALKYLBLAD = [
    /(använd|använder) (ett |en )?kalkyl(blad|ark|program)\b[^.]{0,20}(och )?beräkna/i,
    /i ett kalkyl(blad|ark) med [^.]{0,30}\bi [A-Z]\d/i,
    /i ett kalkyl(blad|ark) skrivs/i,
    /öppnar ett kalkyl(blad|ark)/i,
];
const FORMEL_I_CELL = /`=\$?[A-Z]+\$?\d/;

// ── Kunskapsfråga om verktyget ─────────────────────────────────────────
// "Hur skrivs talet 7,5 när det matas in i GeoGebra?", "Vilket kommando
// faktoriserar ett polynom?", "Vad betyder Q1 i statistiktabellen?": frågan
// handlar om verktyget eller metoden men löses utan något hjälpmedel, så
// den är Utan räknare. Ber uppgiften om en beräkning gäller inte regeln.
const VERKTYGSORD = /geogebra|grafritande|digital[at]? (verktyg|hjälpmedel)|symbolhanterande|kommando|\bCAS\b/i;
const VERKTYGSFRAGA = /(^|[.!?]\s|\n)\s*(Vad|Vilket|Vilken|Vilka|Hur|Varför)\b[^?]*?(kommando|verktyg|inmatning|matas in|skrivas in|skrivs in|statistiktabell|sannolikhetskalkylator|intervalltyp|tar (man|du) [^?]*reda på|måste du göra|ger lösningen|korrekt sätt|är (förklaringen|skillnaden)|betyder)[^?]*\?/i;
const BERAKNING = /\b(Beräkna|Bestäm|Lös ekvationen|Avrunda|Svara med)\b/;
function verktygsfraga(f) {
    return VERKTYGSORD.test(f) && VERKTYGSFRAGA.test(f) && !BERAKNING.test(f);
}

// Bort med figurer och HTML, så att koordinater i en SVG inte räknas som
// decimaltal i uträkningen.
function tvatta(s) {
    return String(s || '')
        .replace(/\$\{[^}]*\}/g, ' ')
        .replace(/<svg[\s\S]*?<\/svg>/gi, ' ')
        .replace(/<[^>]+>/g, ' ')
        .replace(/\\\\/g, '\\')
        // Verktyget nämnt i förbigående räknas inte: en parentes i
        // lösningen ("Geogebras kommando … ger samma sak") eller en figur
        // som är "ritad i GeoGebra".
        .replace(/\([^()]*(geogebra|digital|räknare)[^()]*\)/gi, ' ')
        .replace(/(ritat|ritad|ritade|gjort|gjord|framtagen|framtaget)[^.]{0,60}? (i|med) (geogebra|ett digitalt (verktyg|hjälpmedel)|grafritande\w*( \w+)?)/gi, ' ');
}

// ── Regel 1: GeoGebra (grafritande digitalt verktyg) ───────────────────
// NP delprov D: uppgifter som uttryckligen kräver ett digitalt verktyg,
// ekvationer som inte går att lösa algebraiskt på kursens nivå, regression,
// numerisk derivata och integraler, skärningar mellan kurvor av olika slag.
const GEOGEBRA = [
    /(använd|använder|med|i|på|via)( gärna| hjälp av)? (ett |en |ditt |något )?(digital[at]? verktyg|grafritande|geogebra|symbolhanterande)/i,
    /(skriv|skriver|definiera|definierar|matar) [^.]{0,40}(in )?i geogebra/i,
    /\bReg(Lin|Exp|Pot)\b|\bN?Lös\(|\bSkärning\(|\bIntegral(Mellan)?\(|\bExtrempunkt\(|\bNollställe\(|\bLösningar\(|Envariabelanalys|Tvåvariabelanalys|sannolikhetskalkylator/i,
    /(gör|använd|med hjälp av|genom|med) [^.]{0,25}regression|regressionsanalys för att|anpassa(r|s)? (en|ett|den|modellen|en rät linje|en linje|en kurva|en funktion)[^.]{0,40}(till|efter) (punkterna|mätvärdena|värdena|data)/i,
    /(lös|löser|lösa|bestäm|bestämmer)[^.]{0,60}grafiskt|grafisk lösning/i,
    /numerisk(t|a)? (derivat|deriver|integr|lös)/i,
    /(geogebra|verktyget|hjälpmedlet) (ger|visar|räknar)/i,
    /(med|använd|använder) (ett |en |ditt )?(digital[at]? hjälpmedel|cas)\b|cas-läge|standardläge/i,
    /\bvi (ritar|definierar|skriver in) [^.]{0,60}( i (geogebra|ett grafritande|samma koordinatsystem och använder)|och (använder|tar fram)[^.]{0,30}(verktyget|skärning|extrempunkt|nollställe))/i,
    /verktyget (\*|"|”)?(extrempunkt|skärning|nollställe|maximum|minimum|lös|integral)/i,
];

// ── Regel 2: Utan räknare, uttryckligt ─────────────────────────────────
// NP delprov B och C: "svara exakt", "exakta värdet", "algebraisk metod",
// "utan räknare"/"utan digitala verktyg".
const UTAN_FORBUD = /utan (räknare|miniräknare|digitala|hjälpmedel|grafräknare)|huvudräkning/i;
const UTAN_UTTRYCKLIGT = [
    /\bexakt(a|)\b[^.]{0,30}(värde|svar|form|lösning)|svara exakt|ange exakt|exakt svar|bestäm exakt|beräkna exakt|\bexakt\s*(\.|\?|\*|$)/im,
    /med algebraisk metod|algebraiskt\b(?! eller)/i,
    // Avläsning ur en given figur, graf eller tabell (NP delprov B).
    /med hjälp av (tabellen|figuren|grafen|enhetscirkeln)|använd (figuren|grafen|tabellen|enhetscirkeln)|ringa in/i,
];

// ── Regel 3: Med räknare ──────────────────────────────────────────────
// NP delprov D: verklighetsnära sammanhang med mätvärden, procent och
// förändringsfaktorer som upphöjs, trigonometri med vinklar som inte är
// standardvinklar, logaritmer och rötter med decimalsvar, avrundning.
const RAKNARE_UTTRYCKLIGT = [
    /(med|använd|på) (räknare|miniräknaren|räknaren)/i,
    // "Ange i decimalform" räknas INTE: i NP står den i delprov B
    // (ppm och promille i decimalform), och 3/8 = 0,375 räknas för hand.
    /\b(en|två|tre|fyra) decimal(er)?\b|värdesiffr|avrunda/i,
];

// Standardvinklar och "snälla" värden som en elev har utantill.
const STANDARDVINKLAR = new Set([0, 30, 45, 60, 90, 120, 135, 150, 180, 210, 225, 240, 270, 300, 315, 330, 360, 390, 420, 450, 540, 720]);

function trigIckeStandard(t) {
    // sin 42°, \cos 37{,}5^\circ, tan(68°) …
    // Räknas bara när värdet faktiskt räknas ut: sin 20° = cos 70° eller
    // ett bevis med cos 40° klaras utan räknare (NP Ma 1c VT22 u9, Ma 4 VT22 u18).
    const re = /\\?(sin|cos|tan)\s*\(?\s*([0-9]+(?:\{,\}[0-9]+|,[0-9]+)?)\s*(?:\^\s*\{?\\circ\}?|°|\\degree)\)?([^$]{0,50})/g;
    let m;
    while ((m = re.exec(t))) {
        const v = parseFloat(m[2].replace('{,}', '.').replace(',', '.'));
        if (!STANDARDVINKLAR.has(v) && /(\\approx|≈|=)\s*-?[0-9]+\{,\}[0-9]/.test(m[3])) return true;
    }
    // Vinkeln räknas ut ur en kvot med inversen
    if (/(sin|cos|tan)\s*\^\s*\{?\s*-\s*1\s*\}?|\\arc(sin|cos|tan)/.test(t) &&
        /(\\approx|≈|=)\s*-?[0-9]+(\{,\}[0-9]+)?\s*(\^\s*\{?\\circ|°)/.test(t)) return true;
    // arcsin/sin^{-1} som ger en vinkel i decimalform
    if (/(\\arc(sin|cos|tan)|(sin|cos|tan)\s*\^\s*\{?\s*-\s*1\s*\}?)[^$]{0,60}\\approx/.test(t)) return true;
    return false;
}

// Ett ≈ följt av ett tal, eller en uträkning som ger många decimaler.
// Ett ensamt ≈ (5/6 ≈ 83 %) räcker inte: det måste finnas tal med flera
// gällande siffror i uppgiften också, annars är kvoten huvudräkning.
function harNumeriskApprox(t, stok) {
    if (stok >= 2 && /(\\approx|≈)\s*-?\s*[0-9]/.test(t)) return true;
    // 1,035^8, 0,92^{12}: förändringsfaktor med decimaler upphöjd
    if (/[0-9]\{?,\}?[0-9]{2,}\s*\^\s*\{?\s*-?[0-9]{1,3}\b/.test(t) &&
        !/\^\s*\{?\s*[0-9]\s*\}?\s*=\s*[0-9]+\{?,\}?[0-9]{0,2}\b/.test(t)) return true;
    // \lg 7, \ln 3 som räknas ut till decimaltal
    if (/\\(lg|ln|log)\s*\(?\s*[0-9]+(\{,\}[0-9]+)?\s*\)?\s*(=|\\approx)\s*-?[0-9]+\{,\}[0-9]{2,}/.test(t)) return true;
    // e^{0,4·3} = 3,32…
    if (/e\s*\^\s*\{[^}]*\}\s*(=|\\approx)\s*[0-9]+\{,\}[0-9]{2,}/.test(t)) return true;
    // \sqrt{17} = 4,12…
    if (/\\sqrt\{[0-9]+(\{,\}[0-9]+)?\}\s*(=|\\approx)\s*[0-9]+\{,\}[0-9]{2,}/.test(t)) return true;
    return false;
}

// Mått på hur "stökiga" talen är: tal med många gällande siffror och
// decimaler i insättningar och svar (mätvärden, belopp, procentsatser).
function stokighet(t) {
    let n = 0;
    const re = /(?<![a-zA-Z_\\])([0-9]+)\{,\}([0-9]+)/g;
    let m;
    while ((m = re.exec(t))) {
        const sig = (m[1].replace(/^0+/, '') + m[2]).replace(/^0+/, '').length;
        if (sig >= 4 || m[2].length >= 3) n += 2;
        else if (sig >= 3) n += 1;
    }
    // Stora tal med tusentalsavgränsare i en multiplikation/division
    // med minst tre gällande siffror (32 997, 145 000, men inte 1 200).
    const stora = (t.match(/[0-9]+(\\,| )[0-9]{3}/g) || [])
        .filter(s => s.replace(/\D/g, '').replace(/0+$/, '').length >= 3).length;
    return n + Math.floor(stora / 2);
}

// Uppgiften är ett resonemang eller ett bevis utan numerisk beräkning.
function arResonemang(fraga) {
    return /^(\s|\*)*(visa att|bevisa|förklara|motivera|härled|undersök om|avgör om|resonera|ge ett exempel)/i.test(fraga);
}

function klassa(fraga, losning) {
    const f = tvatta(fraga);
    const l = tvatta(losning);
    const allt = f + '\n' + l;

    // 1. Uttryckligt i frågan går före allt annat. Ett decimalsvar går
    // före "exakt" ("svara exakt och med två decimaler" kräver räknare).
    if (UTAN_FORBUD.test(f)) return { typ: 'utan', skal: 'uttryckligt utan i frågan' };
    if (verktygsfraga(f)) return { typ: 'utan', skal: 'kunskapsfråga om verktyget' };
    if (GEOGEBRA.some(r => r.test(f))) return { typ: 'geogebra', skal: 'frågan kräver grafritande verktyg' };
    // 2. Lösningen använder ett grafritande verktyg (går före ett begärt
    // decimalsvar: "svara med tre decimaler" efter NLös är GeoGebra).
    if (GEOGEBRA.some(r => r.test(l))) return { typ: 'geogebra', skal: 'lösningen använder grafritande verktyg' };
    if (KALKYLBLAD.some(r => r.test(allt)) && !FORMEL_I_CELL.test(f)) return { typ: 'kalkylblad', skal: 'löses med formler i ett kalkylblad' };
    if (RAKNARE_UTTRYCKLIGT.some(r => r.test(f))) return { typ: 'räknare', skal: 'frågan kräver avrundat decimalsvar' };
    if (UTAN_UTTRYCKLIGT.some(r => r.test(f))) return { typ: 'utan', skal: 'exakt svar eller algebraisk metod' };

    // 3. Lösningen räknar fram ett närmevärde.
    if (trigIckeStandard(allt)) return { typ: 'räknare', skal: 'trigonometri med icke-standardvinkel' };
    if (harNumeriskApprox(l, stokighet(allt))) return { typ: 'räknare', skal: 'närmevärde i lösningen' };
    if (/(med|på) (räknaren|räknare|miniräknaren)|räknaren (ger|visar)/i.test(l) &&
        !/utan räknare/i.test(l)) return { typ: 'räknare', skal: 'lösningen hänvisar till räknaren' };
    if (stokighet(allt) >= 5 && !arResonemang(f)) return { typ: 'räknare', skal: 'många tal med flera gällande siffror' };

    // 4. Annars: exakta tal, algebra, avläsning, resonemang.
    return { typ: 'utan', skal: 'exakta tal och algebra' };
}

module.exports = { klassa, TYPER, tvatta, verktygsfraga };
