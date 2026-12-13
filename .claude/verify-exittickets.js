// Validerar data/exittickets.js: syntax, schema, täckning mot katalogen,
// typografi (emoji, Unicode-superscript, borttappade KaTeX-backslash).
const fs = require('fs');

function loadWindowScript(file) {
    const src = fs.readFileSync(file, 'utf8');
    const window = {};
    // katalog.js läser window.KATALOG i sin IIFE — kör i funktion med window.
    new Function('window', 'Date', src)(window, Date);
    return window;
}

const errors = [];
const warnings = [];

let W;
try {
    W = loadWindowScript(require('path').join(__dirname, '..', 'data', 'exittickets.js'));
} catch (e) {
    console.error('SYNTAXFEL i exittickets.js:', e.message);
    process.exit(1);
}
const ET = W.EXITTICKETS || {};

const WK = loadWindowScript(require('path').join(__dirname, '..', 'data', 'katalog.js'));
const sections = [];
for (const subj of Object.values(WK.KATALOG)) {
    for (const [courseName, course] of Object.entries(subj.courses || {})) {
        const code = courseName === 'Fysik nivå 2' ? 'fy2'
                   : courseName === 'Matematik nivå 1b' ? 'ma1b'
                   : courseName === 'Matematik nivå 1c' ? 'ma1c'
                   : courseName === 'Matematik nivå 2b' ? 'ma2b'
                   : courseName === 'Matematik nivå 2c' ? 'ma2c'
                   : courseName === 'Matematik fortsättning nivå 1b' ? 'ma3b'
                   : courseName === 'Matematik fortsättning nivå 1c' ? 'ma3c'
                   : courseName === 'Matematik fortsättning nivå 2' ? 'ma4'
                   : courseName === 'Matematik specialisering' ? 'maspec'
                   : courseName === 'Matematik nivå 1a' ? 'ma1a'
                   : courseName === 'Matematik nivå 2a' ? 'ma2a' : 'fy1';
        for (const ch of Object.values(course.chapters || {})) {
            // Sammanfattningsavsnitt (num 'K.S') har repetitionsspel och
            // enhetskollavsnitt (num 'K.E') har enhetskollsquiz i stället
            // för exit tickets — kräv ingen täckning för dem.
            for (const s of ch.sections || []) {
                const n = String(s.num);
                // En dold kurs under uppbyggnad (Matematik nivå 1a) kräver
                // exit tickets bara för de avsnitt som redan har en genomgång.
                if (course.dold && !fs.existsSync(require('path').join(__dirname, '..', 'data', 'teori', code + '-' + s.num + '.md'))) continue;
                if (!n.endsWith('.S') && !n.endsWith('.E') && !n.endsWith('.A')) sections.push(code + '-' + s.num);
            }
        }
    }
}

// Täckning. Matematik nivå 1b delar innehåll med 1c och nivå 2b med 2c:
// aliasade avsnitt (WK.MA1B_ALIAS/WK.MA2B_ALIAS, b-id → c-id) täcks av
// c-posten och ska INTE ha någon egen post i exittickets.js.
// Kraftmomentet i Fysik nivå 1 delas på samma sätt med nivå 2 (WK.FY1_ALIAS).
const ALIAS = { ...(WK.MA1B_ALIAS || {}), ...(WK.MA2B_ALIAS || {}), ...(WK.MA3B_ALIAS || {}), ...(WK.FY1_ALIAS || {}), ...(WK.MA1A_ALIAS || {}), ...(WK.MA2A_ALIAS || {}) };
for (const id of sections) {
    const cid = ALIAS[id] || id;
    if (!ET[cid] || !Array.isArray(ET[cid]) || ET[cid].length === 0) {
        errors.push(`SAKNAS: ${id} har ingen exit ticket`);
    }
}
for (const id of Object.keys(ET)) {
    if (!sections.includes(id)) warnings.push(`OKÄND: ${id} finns inte i katalogen`);
    if (ALIAS[id]) errors.push(`DUBBLETT: ${id} är aliasat till ${ALIAS[id]} — posten ska ligga där, inte under b-kursens id`);
}

// Regexar
const EMOJI = /[\u{1F000}-\u{1FAFF}\u{2600}-\u{27BF}\u{FE0F}\u{2B00}-\u{2BFF}]/u;
const UNI_SUP = /[⁰¹²³⁴⁵⁶⁷⁸⁹⁻⁺]/;
// KaTeX-kommandon som tappat sin backslash (JS åt upp den):
const LOST_BS = /(?<![\\A-Za-zåäö])(mathrm|mathbb|mathit|mathbf|text|frac|sqrt|cdot|times|approx|propto|leq|geq|neq|Delta|Omega|alpha|beta|gamma|lambda|omega|mu|rho|sigma|theta|varphi|pi\b|sin|cos|tan|log|lg)\s*[{ ]/;

function checkStr(id, qi, field, s) {
    if (typeof s !== 'string' || !s.trim()) {
        errors.push(`${id} f${qi + 1} ${field}: tom/ej sträng`);
        return;
    }
    if (EMOJI.test(s)) errors.push(`${id} f${qi + 1} ${field}: emoji: ${s.match(EMOJI)[0]}`);
    if (UNI_SUP.test(s)) {
        // Unicode-superscript är förbjudet överallt (exponenter ska vara $10^{-3}$)
        warnings.push(`${id} f${qi + 1} ${field}: Unicode-superscript: "${s.match(UNI_SUP)[0]}" i: ${s.slice(0, 60)}`);
    }
    // Kolla borttappade backslashes inuti math-segment
    const mathSegs = s.match(/\$[^$]+\$/g) || [];
    for (const seg of mathSegs) {
        const m = seg.match(LOST_BS);
        if (m) errors.push(`${id} f${qi + 1} ${field}: trolig borttappad backslash före "${m[1]}" i: ${seg.slice(0, 70)}`);
    }
    // Decimalpunkt i siffror (utanför rimliga fall) — varning
    const noMath = s.replace(/\$[^$]+\$/g, '');
    const dp = noMath.match(/\d\.\d/);
    if (dp) warnings.push(`${id} f${qi + 1} ${field}: decimalpunkt? "${dp[0]}" i: ${noMath.slice(0, 60)}`);
}

let totalQ = 0;
const correctDist = {};
const courseDist = {}; // kurskod → { index → antal } för balanskontrollen
for (const [id, list] of Object.entries(ET)) {
    if (!Array.isArray(list)) { errors.push(`${id}: inte en array`); continue; }
    if (list.length < 3) warnings.push(`${id}: bara ${list.length} frågor`);
    if (list.length > 8) warnings.push(`${id}: hela ${list.length} frågor`);
    list.forEach((q, qi) => {
        totalQ++;
        checkStr(id, qi, 'question', q.question);
        if (!Array.isArray(q.choices) || q.choices.length < 3 || q.choices.length > 4) {
            errors.push(`${id} f${qi + 1}: choices ska vara 3–4 st (är ${q.choices && q.choices.length})`);
        } else {
            q.choices.forEach((c, ci) => checkStr(id, qi, `val ${ci}`, c));
        }
        if (!Number.isInteger(q.correct) || q.correct < 0 || q.correct >= (q.choices || []).length) {
            errors.push(`${id} f${qi + 1}: correct=${q.correct} utanför intervallet`);
        } else {
            correctDist[q.correct] = (correctDist[q.correct] || 0) + 1;
            const kurs = id.split('-')[0];
            courseDist[kurs] = courseDist[kurs] || {};
            courseDist[kurs][q.correct] = (courseDist[kurs][q.correct] || 0) + 1;
        }
        if (!Array.isArray(q.why) || q.why.length !== (q.choices || []).length) {
            errors.push(`${id} f${qi + 1}: why har ${q.why && q.why.length} poster, choices ${q.choices && q.choices.length}`);
        } else {
            q.why.forEach((w, wi) => checkStr(id, qi, `why ${wi}`, w));
            // Förklaringar ska inte börja med Rätt!/Fel!
            q.why.forEach((w, wi) => {
                if (/^\s*(Rätt|Fel)[!.]/i.test(w)) warnings.push(`${id} f${qi + 1} why ${wi}: börjar med "Rätt/Fel" — UI:t har redan etikett`);
            });
        }
    });
}

// Balanskontroll: rätt svar får inte klumpa sig på ett index (felet har
// hänt — alla ma2c/ma3c/ma4-frågor hade correct: 0, så rätt svar var alltid
// alternativ A och en elev kunde gissa sig igenom; påpekat av besökare
// 2026-08-18). Slumpvis jämn fördelning ger ~25–33 % per index; över 45 %
// inom en kurs är systematiskt, inte slump.
for (const [kurs, dist] of Object.entries(courseDist)) {
    const n = Object.values(dist).reduce((a, b) => a + b, 0);
    if (n < 20) continue; // för litet underlag för statistik
    for (const [idx, cnt] of Object.entries(dist)) {
        if (cnt / n > 0.45) {
            errors.push(`${kurs}: rätt svar ligger på index ${idx} i ${cnt} av ${n} frågor (${Math.round(100 * cnt / n)} %) — blanda om alternativen så att rätt-index blir jämnt fördelat`);
        }
    }
}
// Samma sak inom ETT avsnitt: en elev som gör en exit ticket ser mönstret
// direkt om alla frågor har rätt svar på samma bokstav (ma4-2.6 hade D på
// alla fem, upptäckt 2026-09-30).
for (const [id, list] of Object.entries(ET)) {
    if (!Array.isArray(list)) continue;
    const idx = list.map(q => q.correct).filter(Number.isInteger);
    if (idx.length >= 4 && new Set(idx).size === 1) {
        errors.push(`${id}: alla ${idx.length} frågor har rätt svar på index ${idx[0]} — blanda om alternativen (och why i samma ordning)`);
    }
}

console.log(`Avsnitt i katalogen: ${sections.length}, med exit ticket: ${Object.keys(ET).filter(id => sections.includes(id)).length}`);
console.log(`Totalt antal frågor: ${totalQ}`);
console.log('Fördelning av rätt-index:', JSON.stringify(correctDist));
console.log('');
if (warnings.length) {
    console.log(`--- VARNINGAR (${warnings.length}) ---`);
    warnings.forEach(w => console.log('  ' + w));
}
if (errors.length) {
    console.log(`--- FEL (${errors.length}) ---`);
    errors.forEach(e => console.log('  ' + e));
    process.exit(1);
}
console.log('OK — inga fel.');
