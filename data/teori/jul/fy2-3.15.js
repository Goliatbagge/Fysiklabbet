// Julversionen av fy2-3.15 (Cirkelbana i magnetfält). Samma upplägg som
// fy2-3.4.js: en lista med byten [gammal text, ny text] som data/teori/build.js
// lägger på data/teori/fy2-3.15.md.

const { r1, svg, slump, gran } = require('./fy2-3.4.js').verktyg;

// ── Julkransen bredvid protonen i fältet ────────────────────────────────
function krans(faltet) {
    const inne = faltet.replace(/^<svg[^>]*>/, '').replace(/<\/svg>$/, '');
    const cx = 300, cy = 72, R = 42;
    const s = slump(7);
    let ut = `<g>${inne}</g><circle cx="${cx}" cy="${cy}" r="${R}" fill="none" stroke="#235c34" stroke-width="13"/>`;
    const farg = ['#2f7a45', '#3f9457', '#1f5a33', '#57a866'];
    for (let i = 0; i < 150; i++) {
        const a = (i / 150) * 2 * Math.PI, b = R - 8 + s() * 16;
        const x = cx + b * Math.cos(a), y = cy + b * Math.sin(a);
        const v = a + Math.PI / 2 + (s() - 0.5) * 2.2, l = 8 + s() * 5;
        ut += `<line x1="${r1(x - l / 2 * Math.cos(v))}" y1="${r1(y - l / 2 * Math.sin(v))}" x2="${r1(x + l / 2 * Math.cos(v))}" y2="${r1(y + l / 2 * Math.sin(v))}" stroke="${farg[i % 4]}" stroke-width="2.2" stroke-linecap="round"/>`;
    }
    [20, 62, 125, 165, 200, 238, 305, 340].forEach((g, i) => {
        const a = g * Math.PI / 180, x = cx + R * Math.cos(a), y = cy + R * Math.sin(a);
        ut += `<circle cx="${r1(x)}" cy="${r1(y)}" r="4.6" fill="${i % 2 ? '#e0a92e' : '#cf2233'}"/><circle cx="${r1(x - 1.4)}" cy="${r1(y - 1.5)}" r="1.3" fill="#fff" opacity="0.85"/>`;
    });
    // Rosetten
    ut += `<path d="M${cx} 116 C290 130 284 136 278 146 L288 143 L292 151 C296 138 300 128 ${cx} 118 C302 130 306 138 309 151 L313 143 L322 146 C316 136 310 130 ${cx} 116 Z" fill="#a81422"/>` +
          `<path d="M${cx} 116 C288 100 272 102 271 114 C271 127 288 128 ${cx} 116 Z M${cx} 116 C312 100 328 102 329 114 C329 127 312 128 ${cx} 116 Z" fill="#cf2233"/>` +
          `<path d="M295 115 C287 109 280 109 278 114 M305 115 C313 109 320 109 322 114" fill="none" stroke="#8e0f1b" stroke-width="1.6" stroke-linecap="round"/><rect x="294" y="110" width="12" height="12" rx="4" fill="#e23b48"/>`;
    return svg('0 0 352 156', 440, 195, 'Till vänster ett magnetfält ut ur papperet, markerat med röda prickar. En proton, en cirkel med plustecken, rör sig åt höger med hastigheten v. Till höger en rund julkrans med kulor och röd rosett.', ut);
}

// ── Den lysande julkulan ────────────────────────────────────────────────
function julkula() {
    const cx = 130, cy = 134, R = 84, r = 42, bx = 130, by = 140;
    const s = slump(19);
    let ut = '<defs><radialGradient id="jk-glas" cx="0.36" cy="0.3" r="0.85"><stop offset="0" stop-color="#34507c"/><stop offset="0.6" stop-color="#172a4c"/><stop offset="1" stop-color="#0c1830"/></radialGradient></defs>';
    // Granris
    ut += '<path d="M8 26 C70 14 150 20 256 12" fill="none" stroke="#5a3b28" stroke-width="4.5" stroke-linecap="round"/>';
    for (let i = 0; i < 92; i++) {
        const t = i / 91, x = 10 + 244 * t, y = 25 - 10 * t - 4 * Math.sin(t * 3.1);
        const ned = i % 2 ? 1 : -1, l = 11 + s() * 5;
        const xs = x + l * 0.65, ys = y + ned * l * 0.8;
        ut += `<line x1="${r1(x)}" y1="${r1(y)}" x2="${r1(xs)}" y2="${r1(Math.max(3, ys))}" stroke="${['#2f7a45', '#1f5a33', '#469a5d'][i % 3]}" stroke-width="2.3" stroke-linecap="round"/>`;
    }
    ut += '<path d="M130 20 C124 28 124 34 130 40" fill="none" stroke="#c9962b" stroke-width="2"/>' +
          '<rect x="117" y="40" width="26" height="14" rx="3" fill="#e0b040" stroke="#a87718" stroke-width="1.2"/><path d="M123 41 V53 M130 41 V53 M137 41 V53" stroke="#a87718" stroke-width="1.2"/>' +
          `<circle cx="${cx}" cy="${cy}" r="${R}" fill="url(#jk-glas)" stroke="#0c1830" stroke-width="1.5"/>`;
    // Den lysande banan
    ut += `<circle cx="${bx}" cy="${by}" r="${r}" fill="none" stroke="#52e6c4" stroke-width="13" opacity="0.16"/><circle cx="${bx}" cy="${by}" r="${r}" fill="none" stroke="#6ff0d0" stroke-width="6.5" opacity="0.4"/><circle cx="${bx}" cy="${by}" r="${r}" fill="none" stroke="#e0fff6" stroke-width="2.2"/>`;
    ut += `<circle cx="${bx}" cy="${by}" r="2.4" fill="#fff"/><line x1="${bx}" y1="${by}" x2="${r1(bx + r * 0.7071)}" y2="${r1(by - r * 0.7071)}" stroke="#fff" stroke-width="1.5"/>` +
          `<text x="${bx + 5}" y="${by - 16}" font-size="16" fill="#fff"><tspan font-style="italic">r</tspan></text>`;
    ut += `<circle cx="${bx}" cy="${by + r}" r="8.5" fill="#f7f2e8" stroke="#2563c9" stroke-width="1.8"/><line x1="${bx - 4.3}" y1="${by + r}" x2="${bx + 4.3}" y2="${by + r}" stroke="#2563c9" stroke-width="1.8"/>`;
    // Glasets reflexer
    ut += '<path d="M66 116 C72 92 86 76 106 68" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity="0.5"/><path d="M63 130 C63 127 63.500 125 64 123" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity="0.5"/><path d="M196 166 C188 184 174 196 158 203" fill="none" stroke="#fff" stroke-width="2.4" stroke-linecap="round" opacity="0.25"/>';
    return svg('2 2 262 220', 286, 240, 'En stor julkula av glas som hänger i en grankvist. Inne i kulan lyser elektronens bana som en ljusgrön cirkel med radien r, och elektronen är ritad som en cirkel med minustecken på banan.', ut);
}

// ── Polkagrisstången: skruvlinjen runt fältlinjen ───────────────────────
function polkagris() {
    const x0 = 70, x1 = 410, cy = 62, R = 30, P = 68;      // P = stigning
    let ut = `<defs><clipPath id="jp-stang"><rect x="${x0}" y="${cy - R}" width="${x1 - x0}" height="${2 * R}" rx="9"/></clipPath>` +
        '<linearGradient id="jp-skugga" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5a1010" stop-opacity="0.16"/><stop offset="0.3" stop-color="#fff" stop-opacity="0.45"/><stop offset="0.6" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#5a1010" stop-opacity="0.3"/></linearGradient></defs>';
    ut += `<line x1="14" y1="${cy}" x2="466" y2="${cy}" stroke="#1f2530" stroke-width="1.8"/><polygon points="440,${cy - 5} 450,${cy} 440,${cy + 5}" fill="#1f2530"/><polygon points="38,${cy - 5} 48,${cy} 38,${cy + 5}" fill="#1f2530"/>` +
          `<text x="452" y="${cy - 12}" font-size="14" fill="#1f2530"><tspan font-style="italic">B</tspan></text>`;
    ut += `<rect x="${x0}" y="${cy - R}" width="${x1 - x0}" height="${2 * R}" rx="9" fill="#fffaf6"/><g clip-path="url(#jp-stang)">`;
    // Framsidan av en skruvlinje: x = P·v/(2π), y = −R·cos v, v från 0 till π
    const band = (start, bredd, farg) => {
        const a = [], b = [];
        for (let i = 0; i <= 24; i++) {
            const v = Math.PI * i / 24, y = cy - R * Math.cos(v), x = start + P * v / (2 * Math.PI);
            a.push(r1(x) + ' ' + r1(y)); b.unshift(r1(x + bredd) + ' ' + r1(y));
        }
        return `<path d="M ${a.join(' L ')} L ${b.join(' L ')} Z" fill="${farg}"/>`;
    };
    for (let x = x0 - P; x < x1 + P; x += P) ut += band(x, 25, '#cf2233') + band(x + 33, 5, '#e2707a');
    ut += `</g><rect x="${x0}" y="${cy - R}" width="${x1 - x0}" height="${2 * R}" rx="9" fill="url(#jp-skugga)" stroke="#b98d88" stroke-width="1.2"/>`;
    // Laddningen mitt på ett rött band (v = π/2)
    const px = x0 + 2 * P + P / 4 + 12.5;
    ut += `<circle cx="${px}" cy="${cy}" r="10" fill="#f7f2e8" stroke="#2563c9" stroke-width="2"/><path d="M${px - 5} ${cy} H${px + 5} M${px} ${cy - 5} V${cy + 5}" stroke="#2563c9" stroke-width="2"/>`;
    return svg('8 24 466 76', 640, 104, 'En rak polkagrisstång ligger längs en fältlinje B som pekar åt höger. Den röda randen går runt stången som en skruvlinje, och en positiv laddning följer randen.', ut);
}

module.exports = function (md) {
    const figurerI = (rubrik) => {
        const i = md.indexOf(rubrik);
        if (i < 0) throw new Error('Hittar inte ' + rubrik);
        return md.slice(i).match(/<svg[\s\S]*?<\/svg>/)[0];
    };
    const fig1 = figurerI('::: exempel "Exempel 1');

    return [
        // Cirkelbanan
        ['Sambandet visar ändå vad som avgör hur stor cirkeln blir. En snabb och\n' +
         'tung partikel får en stor cirkel, eftersom den är svår att böja av.',
         'Sambandet visar ändå vad som avgör hur stor cirkeln blir. En snabb och\n' +
         'tung partikel får en stor cirkel, eftersom den är svår att böja av. Samma\n' +
         'sak gäller tomtens släde: full av paket och i hög fart behöver den en stor\n' +
         'sväng.'],

        // Exempel 1
        ['::: exempel "Exempel 1: Protonens bana (Grund)"\n' +
         '**En proton rör sig åt höger med farten $3{,}0 \\cdot 10^{6}\\ \\mathrm{m/s}$ i ett\n' +
         'magnetfält som är riktat ut ur papperet. Flödestätheten är 0,25 T.<br>',
         '::: exempel "Exempel 1: Protonens julkrans (Grund)"\n' +
         '**Nissarna har byggt en partikelaccelerator i verkstaden. De vill att en\n' +
         'proton ska gå runt i en cirkel, lika rund som en julkrans. Protonen rör sig\n' +
         'åt höger med farten $3{,}0 \\cdot 10^{6}\\ \\mathrm{m/s}$ i ett magnetfält som är\n' +
         'riktat ut ur papperet. Flödestätheten är 0,25 T.<br>'],
        [fig1, krans(fig1)],
        ['typ: protonbana\n', 'typ: protonbana\njul: ja\n'],
        ['= 0{,}1253\\ \\mathrm{m} \\approx 0{,}13\\ \\mathrm{m}\n$$\n\n',
         '= 0{,}1253\\ \\mathrm{m} \\approx 0{,}13\\ \\mathrm{m}\n$$\n\n' +
         'Cirkeln blir ungefär lika stor som en liten julkrans.\n\n'],

        // Exempel 2
        ['::: exempel "Exempel 2: Elektronen accelereras först (Mellan)"\n' +
         '**En elektron accelereras från vila genom spänningen 0,50 kV. Sedan kommer\n' +
         'den in vinkelrätt i ett homogent magnetfält med flödestätheten 1,5 mT.<br>a) Hur stor fart har elektronen?<br>b) Bestäm radien i elektronens bana.**\n',
         '::: exempel "Exempel 2: Den lysande julkulan (Mellan)"\n' +
         '**Nissarna gör en julkula som lyser som norrsken. Kulan är av glas och\n' +
         'innehåller lite gas, som lyser där elektronerna rör sig. En elektron\n' +
         'accelereras från vila genom spänningen 0,50 kV. Sedan kommer den in\n' +
         'vinkelrätt i ett homogent magnetfält med flödestätheten 1,5 mT.<br>a) Hur stor fart har elektronen?<br>b) Bestäm radien i elektronens bana.**\n\n' +
         '::: figur\n' + julkula() + '\n:::\n'],
        ['typ: elektronbana\n', 'typ: elektronbana\njul: ja\n'],
        ['= 0{,}0503\\ \\mathrm{m} \\approx 5{,}0\\ \\mathrm{cm}\n$$\n\n',
         '= 0{,}0503\\ \\mathrm{m} \\approx 5{,}0\\ \\mathrm{cm}\n$$\n\n' +
         'Cirkeln har alltså diametern 10 cm och ryms i en stor julkula.\n\n'],

        // Skruvlinjen
        ['framåt med konstant fart. Banan blir en **skruvlinje** runt fältlinjerna.\n',
         'framåt med konstant fart. Banan blir en **skruvlinje** runt fältlinjerna.\n' +
         'Den har samma form som den röda randen på en polkagrisstång.\n\n' +
         '::: figur\n' + polkagris() + '\n\n' +
         'Laddningen följer den röda randen: runt, runt och samtidigt framåt längs\nfältlinjen.\n:::\n\n' +
         '::: kuriosa "Norrskenet över tomtens verkstad"\n' +
         'Norrsken uppstår när elektroner från rymden följer jordens fältlinjer i\n' +
         'skruvlinjer ned mot atmosfären. Ungefär 10 mil ovanför marken krockar de\n' +
         'med syre och kväve i luften, och då börjar gasen lysa. Det gröna ljuset\n' +
         'kommer från syre. Jordens fältlinjer går ned mot marken i trakterna kring\n' +
         'de magnetiska polerna, och därför syns norrsken oftast långt norrut.\n' +
         'Tomten har alltså valt en bra plats för sin verkstad.\n:::\n'],

        // Sammanfattningen
        ['::: sammanfattning "Sammanfattning"',
         '::: sammanfattning "Sammanfattning: fyra paket att ta med på jullovet"'],
        ['- $v_\\parallel$ är konstant och för laddningen framåt.\n:::\n:::',
         '- $v_\\parallel$ är konstant och för laddningen framåt.\n:::\n\n' +
         '::: sampunkt "God jul!"\n::: figur\n' + gran() + '\n:::\n\nHa ett riktigt skönt jullov!\n:::\n:::'],
    ];
};
