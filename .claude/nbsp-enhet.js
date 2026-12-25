// Gemensam regel för hårt mellanslag mellan mätetal och enhet. Används av
// .claude/verify-nbsp-enhet.js (granskning och lagning av data/*.js och
// HTML-sidorna) och av data/teori/build.js (teorins md-filer, vid bygget).
//
// Ett vanligt mellanslag mellan "10" och "meter" låter webbläsaren bryta
// raden där, så att talet står sist på en rad och enheten först på nästa
// (påpekat 2026-11-12, Exempel 1 i fy2-2.13). Mellanslaget ska vara U+00A0.

// Enhetslistan bor i radbrytning.js i roten, som sidorna själva laddar.
const { ENHETER } = require('../radbrytning.js');
const esc = s => s.replace(/[.*+?^${}()|[\]\\/]/g, '\\$&');
const ALT = [...new Set(ENHETER)].sort((a, b) => b.length - a.length).map(esc).join('|');
const SLUT = '(?![\\p{L}\\p{N}_²³])';  // enheten får inte fortsätta som ett ord ("5 mars", "3 grupper")

// "2 500 meter": tusentalsgruppernas mellanslag framför en enhet
const GRUPP_RE = new RegExp('(?<![\\d,.])(\\d{1,3})((?: \\d{3})+)(?=[ \\u00a0](?:' + ALT + ')' + SLUT + ')', 'gu');
// tal (eventuellt en tiopotens "10<sup>27</sup>") + ETT vanligt mellanslag + enhet
const UNIT_RE = new RegExp('(\\d(?:</sup>)?) (' + ALT + ')' + SLUT, 'gu');

// Träffar som oftast INTE är mått: en bokstav efter ett nummer på en uppgift,
// ett alternativ, en lampa eller en punkt ("uppgift 3 C", "alternativ 2 A").
function arFalskTraff(text, idx, enhet, matchLen) {
  const efter = text.slice(idx + matchLen, idx + matchLen + 1);
  if (/^[A-Z]$/.test(enhet) && /^[)\]]/.test(efter)) return true;
  // talet är slutet på ett namn i kod (i2 % 2, x1 m): ingen mätning
  const start = text.slice(0, idx + 1).search(/[\d,]+$/);
  if (start > 0 && /[A-Za-z_]/.test(text[start - 1])) return true;
  const fore = text.slice(Math.max(0, idx - 30), idx + 1);
  return /(uppgift|uppgifterna|fråga|frågorna|kapitel|avsnitt|nivå|alternativ|alternativen|punkt|punkterna|sida|figur|exempel|nr|nummer|steg|lampa|lamporna|rad|kolumn|grupp|version|del|bild)\s*[\d,]+$/i.test(fore);
}

// Delar av en rad som aldrig ska röras: inline-matte, attributvärden
// (banornas "10 L 20" och "26 s 6" är inga enheter) och webbadresser.
const SKYDD = [
  /\$\$[\s\S]*?\$\$/g,
  /\$[^$\n]*?\$/g,
  /\b(?:d|points|viewBox|transform|style|class|className|href|src|id|data-[\w-]+|font-family|stroke-dasharray|x|y|x1|x2|y1|y2|cx|cy|r|rx|ry|width|height|offset|values|keyTimes|keySplines|from|to|by|dur|begin|path|gradientTransform|preserveAspectRatio)\s*=\s*(?:"[^"]*"|'[^']*'|\{[^}\n]*\})/g,
  // samma attribut som nycklar i JS-objekt: el('path', { d: 'M 0 40 C 2 8 …' })
  /\b(?:d|points|viewBox|transform|path|dasharray|strokeDasharray)\s*:\s*(?:"[^"]*"|'[^']*'|`[^`]*`)/g,
  // JSX-banor: d={`M ${x} ${y} c -6 -10 6 -16 0 -26 s 6 …`}
  /\b(?:d|points|transform|viewBox)\s*=\s*\{\s*`[^`]*`\s*\}/g,
  // SVG-banor som bara är strängar i koden: 'M 0 -15 A 15 15 0 1 1 0 15 …'
  // (månfasernas ikoner försvann när "15 A" lästes som femton ampere)
  /["'`]M ?-?[\d.$][^"'`\n]*["'`]/g,
  /https?:\/\/\S+/g,
];

function laga(text) {
  const skydd = [];
  for (const re of SKYDD) {
    re.lastIndex = 0; let m;
    while ((m = re.exec(text))) skydd.push([m.index, m.index + m[0].length]);
  }
  const iSkydd = i => skydd.some(([a, b]) => i >= a && i < b);
  const traffar = [];
  text = text.replace(GRUPP_RE, (hel, forsta, grupper, idx) => {
    if (iSkydd(idx + forsta.length)) return hel;
    traffar.push(idx);
    return forsta + grupper.replace(/ /g, ' ');
  });
  const ut = text.replace(UNIT_RE, (hel, tal, enhet, idx) => {
    const mellan = idx + tal.length;
    if (iSkydd(mellan)) return hel;
    if (arFalskTraff(text, idx, enhet, hel.length)) return hel;
    traffar.push(mellan);
    return tal + ' ' + enhet;
  });
  return { ut, traffar };
}

module.exports = { UNIT_RE, GRUPP_RE, laga, ENHETER };
