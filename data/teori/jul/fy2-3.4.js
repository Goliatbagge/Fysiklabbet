// Julversionen av fy2-3.4 (Laddade partiklar i magnetfält).
//
// Filen är en lista med byten [gammal text, ny text] som data/teori/build.js
// lägger på data/teori/fy2-3.4.md. Allt som inte byts följer med från den
// vanliga genomgången, så fysiken kan inte glida isär. Hittas en gammal text
// inte längre (genomgången har skrivits om) stannar bygget med ett fel.
// Resultatet hamnar i data/teori/jul.js, som katalogen hämtar när julen slås på.

const FONT = 'xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif"';
const r1 = (x) => Math.round(x * 10) / 10;
const svg = (vb, w, h, label, inne) =>
    `<svg viewBox="${vb}" width="${w}" height="${h}" ${FONT} role="img" aria-label="${label}">${inne}</svg>`;

// Deterministisk slump, så att bygget ger samma fil varje gång.
function slump(fro) {
    let s = fro;
    return () => (s = (s * 16807) % 2147483647) / 2147483647;
}

// ── Norrsken över tomtens verkstad ──────────────────────────────────────
function norrsken() {
    const s = slump(41);
    let ut = '<defs>' +
        '<linearGradient id="jn-himmel" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0b1733"/><stop offset="0.7" stop-color="#1d3a5f"/><stop offset="1" stop-color="#35597c"/></linearGradient>' +
        '<linearGradient id="jn-gron" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#b48be0" stop-opacity="0"/><stop offset="0.35" stop-color="#6fe0b0" stop-opacity="0.45"/><stop offset="1" stop-color="#7dffb0" stop-opacity="0.9"/></linearGradient>' +
        '<radialGradient id="jn-ljus"><stop offset="0" stop-color="#ffd87a" stop-opacity="0.75"/><stop offset="1" stop-color="#ffd87a" stop-opacity="0"/></radialGradient>' +
        '<filter id="jn-mjuk" x="-5%" y="-10%" width="110%" height="120%"><feGaussianBlur stdDeviation="2.2 1.6"/></filter>' +
        '<clipPath id="jn-ram"><rect x="0" y="0" width="600" height="270" rx="8"/></clipPath></defs>' +
        '<g clip-path="url(#jn-ram)"><rect width="600" height="270" fill="url(#jn-himmel)"/>';
    for (let i = 0; i < 70; i++) {
        ut += `<circle cx="${r1(s() * 600)}" cy="${r1(s() * 170)}" r="${r1(0.5 + s() * 0.9)}" fill="#fff" opacity="${r1(0.35 + s() * 0.6)}"/>`;
    }
    // Norrskenets draperier: smala lodräta strålar längs en vågig underkant.
    const drap = (bas, amp, hojd, fas, op) => {
        let d = '';
        for (let x = -10; x < 610; x += 5) {
            const y = bas + amp * Math.sin(x / 78 + fas) + amp * 0.45 * Math.sin(x / 31 + fas * 2);
            const h = hojd * (0.72 + 0.28 * Math.sin(x / 13 + fas) * Math.sin(x / 47));
            d += `<rect x="${x}" y="${r1(y - h)}" width="5.6" height="${r1(h)}" fill="url(#jn-gron)"/>`;
        }
        return `<g opacity="${op}" filter="url(#jn-mjuk)">${d}</g>`;
    };
    ut += drap(96, 15, 84, 0.6, 0.6) + drap(140, 18, 100, 2.5, 0.85);
    // Fjällen
    ut += '<path d="M0 205 C40 190 70 168 110 160 C150 172 175 190 215 186 C265 178 300 150 345 144 C390 152 420 180 465 182 C510 178 550 160 600 156 V270 H0 Z" fill="#24456a"/>' +
          '<path d="M110 160 C150 172 175 190 215 186 C190 194 160 190 142 180 C128 184 118 174 110 160 Z M345 144 C390 152 420 180 465 182 C430 192 408 180 392 172 C372 176 356 160 345 144 Z" fill="#8fb2cf" opacity="0.6"/>';
    ut += '<path d="M0 222 C90 206 170 214 260 210 C360 204 470 212 600 202 V270 H0 Z" fill="#dfeaf5"/>';
    const gran = (x, y, k, f) => {
        let g = `<rect x="${r1(x - 3 * k)}" y="${r1(y - 8 * k)}" width="${r1(6 * k)}" height="${r1(9 * k)}" fill="#5a3b28"/>`;
        [[26, 34, 0], [21, 30, 17], [15, 26, 33]].forEach(([b, h, u]) => {
            const y0 = y - (7 + u) * k;
            g += `<path d="M${r1(x - b * k)} ${r1(y0)} Q${r1(x - b * 0.35 * k)} ${r1(y0 - h * 0.45 * k)} ${x} ${r1(y0 - h * k)} Q${r1(x + b * 0.35 * k)} ${r1(y0 - h * 0.45 * k)} ${r1(x + b * k)} ${r1(y0)} Q${x} ${r1(y0 + 5 * k)} ${r1(x - b * k)} ${r1(y0)} Z" fill="${f}"/>` +
                 `<path d="M${x} ${r1(y0 - h * k)} Q${r1(x + b * 0.35 * k)} ${r1(y0 - h * 0.45 * k)} ${r1(x + b * k)} ${r1(y0)} Q${r1(x + b * 0.4 * k)} ${r1(y0 - h * 0.1 * k)} ${x} ${r1(y0 - h * k)} Z" fill="#eef5fb" opacity="0.85"/>`;
        });
        return g;
    };
    ut += gran(62, 230, 1.15, '#1c4a3a') + gran(112, 224, 0.8, '#23584a') + gran(520, 226, 1.25, '#1c4a3a') + gran(572, 232, 0.9, '#23584a') + gran(448, 218, 0.65, '#23584a');
    // Verkstaden: timmerstuga med snötak, skorsten, upplysta fönster
    ut += '<ellipse cx="300" cy="222" rx="120" ry="34" fill="url(#jn-ljus)"/>' +
          '<rect x="346" y="142" width="18" height="34" fill="#7c3a2c"/><rect x="343" y="137" width="24" height="8" rx="3" fill="#f5faff"/>' +
          '<path d="M355 132 C348 122 364 116 356 106 C350 97 366 92 360 82" fill="none" stroke="#dbe7f2" stroke-width="6" stroke-linecap="round" opacity="0.45"/>' +
          '<rect x="232" y="180" width="140" height="48" fill="#8b2a22"/>';
    for (let y = 188; y < 228; y += 8) ut += `<line x1="232" y1="${y}" x2="372" y2="${y}" stroke="#6b1d17" stroke-width="1.2"/>`;
    ut += '<path d="M232 182 L302 138 L372 182 Z" fill="#8b2a22"/>' +
          '<path d="M217 188 L302 132 L387 188 Q391 178 384 173 L308 124 Q302 120 296 124 L220 173 Q213 178 217 188 Z" fill="#f5faff"/>' +
          '<rect x="288" y="193" width="28" height="35" rx="2" fill="#2f5d43"/><circle cx="311" cy="211" r="1.8" fill="#f0c95a"/>' +
          '<circle cx="302" cy="203" r="5.5" fill="none" stroke="#7fbf6a" stroke-width="3"/><circle cx="302" cy="208.5" r="1.8" fill="#e23b3b"/>';
    [246, 332].forEach((x) => {
        ut += `<rect x="${x}" y="191" width="26" height="22" fill="#ffd873" stroke="#f5faff" stroke-width="2.4"/><path d="M${x + 13} 191 V213 M${x} 202 H${x + 26}" stroke="#f5faff" stroke-width="1.8"/>`;
    });
    ut += '<circle cx="302" cy="162" r="8" fill="#ffd873" stroke="#f5faff" stroke-width="2.2"/>';
    ['#e23b3b', '#ffd35a', '#5fc27a', '#6fb5ff'].forEach((f, i) => {
        [0, 4].forEach((o) => { const t = (i + o + 0.5) / 8; ut += `<circle cx="${r1(224 + 156 * t)}" cy="${r1(188 - 54 * (1 - Math.abs(2 * t - 1)) + 2)}" r="2.6" fill="${f}"/>`; });
    });
    ut += '<path d="M0 240 C120 226 240 234 330 232 C430 230 520 236 600 226 V270 H0 Z" fill="#f5faff"/>' +
          '<path d="M292 233 C286 244 262 252 240 270 H292 C300 254 312 244 314 232 Z" fill="#d3e2f0"/></g>';
    return svg('0 0 600 270', 660, 297, 'Vinternatt. Ett grönt norrsken lyser på himlen över tomtens verkstad, en röd stuga med snö på taket, lysande fönster och granar runt om.', ut);
}

// ── Rudolfs mule, med förstoring av neonlampan ──────────────────────────
// faltet är uppgiftens ursprungliga figur (kryssfältet med elektronen).
function rudolf(faltet) {
    const inne = faltet.replace(/^<svg[^>]*>/, '').replace(/<\/svg>$/, '');
    let ut = '<defs><radialGradient id="jr-glod"><stop offset="0" stop-color="#ff5a3c" stop-opacity="0.6"/><stop offset="1" stop-color="#ff5a3c" stop-opacity="0"/></radialGradient>' +
        '<radialGradient id="jr-mule" cx="0.38" cy="0.32" r="0.8"><stop offset="0" stop-color="#ffb199"/><stop offset="0.35" stop-color="#f03a28"/><stop offset="1" stop-color="#b3140f"/></radialGradient></defs>';
    // Hornen
    ut += '<g fill="none" stroke="#7a5230" stroke-width="5.5" stroke-linecap="round" stroke-linejoin="round">' +
          '<path d="M62 62 C54 46 40 42 32 22 M47 43 C38 44 28 42 20 36 M38 33 C40 26 42 20 41 13"/>' +
          '<path d="M92 60 C96 44 110 40 116 20 M103 43 C112 45 122 42 130 36 M111 32 C108 26 106 20 107 12"/></g>';
    // Halsen, öronen, huvudet
    ut += '<path d="M44 104 C38 128 32 142 26 158 H108 C108 140 108 128 112 116 Z" fill="#9a6a41"/>' +
          '<path d="M30 142 C54 154 84 154 109 141 L108 154 C84 164 52 164 27 154 Z" fill="#c8202f"/>' +
          '<circle cx="50" cy="160" r="6.5" fill="#f0c04a" stroke="#a87718" stroke-width="1.2"/><circle cx="84" cy="161" r="6.5" fill="#f0c04a" stroke="#a87718" stroke-width="1.2"/>' +
          '<path d="M52 72 C36 60 20 62 12 72 C22 84 38 86 52 82 Z" fill="#9a6a41"/><path d="M46 74 C36 67 26 67 20 72 C28 79 38 80 46 78 Z" fill="#e0b48d"/>' +
          '<path d="M102 70 C116 58 132 60 140 70 C130 81 116 84 102 80 Z" fill="#9a6a41"/><path d="M108 72 C117 65 127 65 133 70 C125 77 116 78 108 76 Z" fill="#e0b48d"/>' +
          '<path d="M46 78 C46 56 62 50 77 50 C94 50 107 58 107 78 C107 92 112 100 112 112 C112 128 98 134 82 134 C64 134 50 128 48 112 C47 100 46 92 46 78 Z" fill="#b07d50"/>' +
          '<path d="M54 112 C56 100 68 95 82 95 C98 95 108 101 109 113 C109 125 97 131 82 131 C66 131 54 124 54 112 Z" fill="#d9ad82"/>' +
          '<path d="M70 52 C74 44 80 46 79 40 C84 45 88 46 88 53 Z" fill="#7a5230"/>';
    // Ögonen
    ut += '<ellipse cx="64" cy="80" rx="6" ry="7.6" fill="#1f2530"/><circle cx="66.2" cy="77" r="2.1" fill="#fff"/><ellipse cx="94" cy="80" rx="6" ry="7.6" fill="#1f2530"/><circle cx="96.2" cy="77" r="2.1" fill="#fff"/>' +
          '<path d="M56 69 Q63 64 70 68 M88 68 Q95 64 102 69" fill="none" stroke="#7a5230" stroke-width="2.4" stroke-linecap="round"/>' +
          '<path d="M70 119 Q82 128 95 119" fill="none" stroke="#6a4020" stroke-width="2.6" stroke-linecap="round"/>';
    // Mulen
    ut += '<circle cx="82" cy="102" r="30" fill="url(#jr-glod)"/><circle cx="82" cy="102" r="12.5" fill="url(#jr-mule)"/><ellipse cx="77.5" cy="97" rx="3.6" ry="2.6" fill="#fff" opacity="0.8"/>';
    // Förstoringen: från mulen till rutan med fältet
    ut += '<line x1="95" y1="101" x2="172" y2="3" stroke="#8a8172" stroke-width="1.2" stroke-dasharray="4 3"/><line x1="94" y1="106" x2="172" y2="171" stroke="#8a8172" stroke-width="1.2" stroke-dasharray="4 3"/>' +
          '<rect x="172" y="3" width="166" height="168" rx="10" fill="#fdeae4" stroke="#c98d7c" stroke-width="1.4"/>' +
          `<g transform="translate(158 2)">${inne}</g>`;
    return svg('4 0 342 174', 445, 226, 'Renen Rudolf med en lysande röd mule. Streckade linjer leder till en förstoring av det inre av lampan i mulen. Där visar röda kryss att magnetfältet B är riktat in i papperet, och en elektron, en cirkel med minustecken, rör sig nedåt med hastigheten v.', ut);
}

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

// ── Julgranen i sammanfattningens sista kort ─────────────────────────────
function gran() {
    let ut = '<rect x="91" y="150" width="18" height="20" fill="#6a4226"/><path d="M78 166 H122 L117 182 H83 Z" fill="#cf2233"/>';
    [[150, 62, 58], [114, 50, 52], [78, 37, 46]].forEach(([y, b, h]) => {
        ut += `<path d="M${100 - b} ${y} Q${100 - b * 0.4} ${y - h * 0.4} 100 ${y - h} Q${100 + b * 0.4} ${y - h * 0.4} ${100 + b} ${y} Q100 ${y + 12} ${100 - b} ${y} Z" fill="#23703f"/>` +
              `<path d="M100 ${y - h} Q${100 + b * 0.4} ${y - h * 0.4} ${100 + b} ${y} Q${100 + b * 0.55} ${y + 5} 100 ${y + 6} Z" fill="#1a5731"/>`;
    });
    ut += '<path d="M72 66 Q98 82 127 64 M58 102 Q98 122 141 99 M46 138 Q98 160 154 135" fill="none" stroke="#f3c64e" stroke-width="3" stroke-linecap="round"/>';
    [[86, 56, 0], [112, 62, 1], [78, 92, 2], [104, 96, 0], [126, 88, 3], [62, 130, 1], [92, 134, 3], [118, 128, 2], [138, 126, 0]].forEach(([x, y, f]) => {
        ut += `<circle cx="${x}" cy="${y}" r="5" fill="${['#e23b48', '#ffd35a', '#6fb5ff', '#fff3e2'][f]}"/><circle cx="${x - 1.5}" cy="${y - 1.6}" r="1.4" fill="#fff" opacity="0.85"/>`;
    });
    let d = '';
    for (let i = 0; i < 10; i++) {
        const v = -Math.PI / 2 + i * Math.PI / 5, r = i % 2 ? 5.6 : 13;
        d += (i ? 'L' : 'M') + r1(100 + r * Math.cos(v)) + ' ' + r1(28 + r * Math.sin(v)) + ' ';
    }
    ut += `<path d="${d}Z" fill="#ffd35a" stroke="#c9962b" stroke-width="1.2" stroke-linejoin="round"/>`;
    return svg('30 11 140 173', 190, 235, 'En julgran med kulor, glitter och en stjärna i toppen.', ut);
}

module.exports = function (md) {
    const figurerI = (rubrik) => {
        const i = md.indexOf(rubrik);
        if (i < 0) throw new Error('Hittar inte ' + rubrik);
        return md.slice(i).match(/<svg[\s\S]*?<\/svg>/)[0];
    };
    const fig1 = figurerI('::: exempel "Exempel 1');
    const fig2 = figurerI('::: exempel "Exempel 2');

    return [
        // Inledningen
        ['# Laddade partiklar i magnetfält\n\n',
         '# Laddade partiklar i magnetfält\n\n' +
         'Det är natten före julafton, och norrskenet lyser över tomtens verkstad.\n' +
         'Ljuset börjar med laddade partiklar från rymden som styrs av jordens\n' +
         'magnetfält. Vad är det för kraft som styr dem?\n\n' +
         '::: figur\n' + norrsken() + '\n:::\n\n'],

        // Högerhandsregeln
        ['Kraftens riktning bestäms med **högerhandsregeln**. Om man håller upp',
         'Dags att ta av högervanten! Kraftens riktning bestäms med **högerhandsregeln**. Om man håller upp'],

        // Exempel 1
        ['::: exempel "Exempel 1 — Magnetisk kraft på en elektron (Grund)"\n' +
         '**Bestäm den magnetiska kraftens storlek och riktning på elektronen i\n' +
         'figuren. Elektronen rör sig med hastigheten 2,4 Mm/s och den magnetiska\n' +
         'flödestätheten är 0,080 T.**',
         '::: exempel "Exempel 1 — Rudolfs röda mule (Grund)"\n' +
         '**Rudolfs mule har slocknat, så nissarna har satt dit en röd neonlampa.\n' +
         'I lampan rör sig elektroner. En nisse håller en stark magnet nära mulen.\n' +
         'Figuren visar en av elektronerna i lampan. Den har hastigheten 2,4 Mm/s,\n' +
         'och den magnetiska flödestätheten är 0,080 T. Bestäm den magnetiska\n' +
         'kraftens storlek och riktning på elektronen.**'],
        [fig1, rudolf(fig1)],
        ['typ: kraftelektron\n', 'typ: kraftelektron\njul: ja\n'],

        // Skruvlinjen
        ['böjs runt i en cirkel. Tillsammans blir banan en **skruvlinje** runt\nfältlinjerna.\n',
         'böjs runt i en cirkel. Tillsammans blir banan en **skruvlinje** runt\n' +
         'fältlinjerna. Den har samma form som den röda randen på en polkagrisstång.\n\n' +
         '::: figur\n' + polkagris() + '\n\n' +
         'Laddningen följer den röda randen: runt, runt och samtidigt framåt längs\nfältlinjen.\n:::\n\n' +
         '::: kuriosa "Norrskenet över tomtens verkstad"\n' +
         'Norrsken uppstår när elektroner från rymden följer jordens fältlinjer i\n' +
         'skruvlinjer ned mot atmosfären. Ungefär 10 mil ovanför marken krockar de\n' +
         'med syre och kväve i luften, och då börjar gasen lysa. Det gröna ljuset\n' +
         'kommer från syre. Jordens fältlinjer går ned mot marken i trakterna kring\n' +
         'de magnetiska polerna, och därför syns norrsken oftast långt norrut.\n' +
         'Tomten har alltså valt en bra plats för sin verkstad.\n:::\n'],

        // Cirkelbanan
        ['Sambandet visar ändå vad som avgör hur stor cirkeln blir. En snabb och\n' +
         'tung partikel får en stor cirkel, eftersom den är svår att böja av.',
         'Sambandet visar ändå vad som avgör hur stor cirkeln blir. En snabb och\n' +
         'tung partikel får en stor cirkel, eftersom den är svår att böja av. Samma\n' +
         'sak gäller tomtens släde: full av paket och i hög fart behöver den en stor\n' +
         'sväng.'],

        // Exempel 2
        ['::: exempel "Exempel 2 — Protonens bana (Grund)"\n' +
         '**En proton rör sig åt höger med farten $3{,}0 \\cdot 10^{6}\\ \\mathrm{m/s}$ i ett\n' +
         'magnetfält som är riktat ut ur papperet. Flödestätheten är 0,25 T.<br>',
         '::: exempel "Exempel 2 — Protonens julkrans (Grund)"\n' +
         '**Nissarna har byggt en partikelaccelerator i verkstaden. De vill att en\n' +
         'proton ska gå runt i en cirkel, lika rund som en julkrans. Protonen rör sig\n' +
         'åt höger med farten $3{,}0 \\cdot 10^{6}\\ \\mathrm{m/s}$ i ett magnetfält som är\n' +
         'riktat ut ur papperet. Flödestätheten är 0,25 T.<br>'],
        [fig2, krans(fig2)],
        ['typ: protonbana\n', 'typ: protonbana\njul: ja\n'],
        ['= 0{,}1253\\ \\mathrm{m} \\approx 0{,}13\\ \\mathrm{m}\n$$\n\n',
         '= 0{,}1253\\ \\mathrm{m} \\approx 0{,}13\\ \\mathrm{m}\n$$\n\n' +
         'Cirkeln blir ungefär lika stor som en liten julkrans.\n\n'],

        // Exempel 3
        ['::: exempel "Exempel 3 — Elektronen accelereras först (Mellan)"\n' +
         '**En elektron accelereras från vila genom spänningen 0,50 kV. Sedan kommer\n' +
         'den in vinkelrätt i ett homogent magnetfält med flödestätheten 1,5 mT.<br>a) Hur stor fart har elektronen?<br>b) Bestäm radien i elektronens bana.**\n',
         '::: exempel "Exempel 3 — Den lysande julkulan (Mellan)"\n' +
         '**Nissarna gör en julkula som lyser som norrsken. Kulan är av glas och\n' +
         'innehåller lite gas, som lyser där elektronerna rör sig. En elektron\n' +
         'accelereras från vila genom spänningen 0,50 kV. Sedan kommer den in\n' +
         'vinkelrätt i ett homogent magnetfält med flödestätheten 1,5 mT.<br>a) Hur stor fart har elektronen?<br>b) Bestäm radien i elektronens bana.**\n\n' +
         '::: figur\n' + julkula() + '\n:::\n'],
        ['typ: elektronbana\n', 'typ: elektronbana\njul: ja\n'],
        ['= 0{,}0503\\ \\mathrm{m} \\approx 5{,}0\\ \\mathrm{cm}\n$$\n\n',
         '= 0{,}0503\\ \\mathrm{m} \\approx 5{,}0\\ \\mathrm{cm}\n$$\n\n' +
         'Cirkeln har alltså diametern 10 cm och ryms i en stor julkula.\n\n'],

        // Sammanfattningen
        ['::: sammanfattning "Sammanfattning"',
         '::: sammanfattning "Sammanfattning: fem paket att ta med på jullovet"'],
        ['stor cirkel. Varvets tid beror inte på farten.\n:::\n:::',
         'stor cirkel. Varvets tid beror inte på farten.\n:::\n\n' +
         '::: sampunkt "God jul!"\n::: figur\n' + gran() + '\n:::\n\nHa ett riktigt skönt jullov!\n:::\n:::'],
    ];
};
