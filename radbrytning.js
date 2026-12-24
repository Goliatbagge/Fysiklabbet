/* Radbrytningar i renderad markdown: det som hör ihop hålls ihop.
 *
 * Delas av katalog.html, avsnitt.html, np.html, sammanfattningar.html och
 * slumpa-uppgifter.js, som anropar RADBRYTNING.hallIhop(html, tokens) i sin
 * restoreMath(), efter marked och INNAN formlerna sätts tillbaka
 * (platshållarna @@LABMATH<n>@@ står alltså kvar i texten).
 *
 * 1. Tal + enhet ("10 meter", "2 500 kr", "5 %", "3 år") får hårt mellanslag,
 *    också i tusentalsgrupperna framför. Är mätetalet en formel ("$x$ km")
 *    räcker inte det: KaTeX ger en inline-ruta, och runt den får raden brytas
 *    ändå. Formeln och enheten läggs då i en nowrap-span (.math-paren).
 * 2. Luckan mellan deluppgifter på samma rad (&emsp;&emsp;) blir ett vanligt
 *    mellanslag med extra bredd (.delupp-lucka). Ett emsp försvinner inte vid
 *    en radbrytning, så "d)" hamnade indraget på nästa rad.
 *
 * Text i svg, kod och taggar rörs aldrig. Enhetslistan används också av
 * .claude/nbsp-enhet.js (verifieraren och teorins bygge): lägg till en enhet
 * här, så gäller den överallt. Inga lookbehind-mönster i den här filen: de
 * ger syntaxfel i äldre Safari, och då dör hela sidan. */
(function (rot) {
  'use strict';

  var ENHETER = [
    // längd, area, volym
    'm', 'cm', 'mm', 'km', 'dm', 'nm', 'μm', 'µm', 'pm', 'fm', 'm²', 'cm²', 'mm²', 'km²', 'dm²', 'm³', 'cm³', 'dm³', 'mm³',
    'meter', 'metern', 'kilometer', 'centimeter', 'millimeter', 'decimeter', 'nanometer', 'mikrometer',
    'mil', 'ljusår', 'AE', 'liter', 'litern', 'dl', 'ml', 'cl', 'kvadratmeter', 'kubikmeter',
    // tid
    's', 'ms', 'μs', 'µs', 'ns', 'min', 'h', 'sekund', 'sekunder', 'sekunden', 'sekunderna', 'minut', 'minuter', 'minuterna',
    'timme', 'timmar', 'timmen', 'timmarna', 'dygn', 'dygnet',
    // massa
    'kg', 'g', 'mg', 'μg', 'µg', 'ton', 'gram', 'kilogram', 'u',
    // mekanik och energi
    'N', 'kN', 'MN', 'mN', 'Nm', 'J', 'kJ', 'MJ', 'GJ', 'TJ', 'W', 'kW', 'MW', 'GW', 'TW', 'mW', 'kWh', 'MWh', 'GWh', 'TWh', 'Wh',
    'Pa', 'kPa', 'hPa', 'MPa', 'GPa', 'bar', 'mbar', 'newton', 'joule', 'watt', 'pascal', 'kilowattimmar', 'kilowattimme',
    'm/s', 'm/s²', 'km/h', 'km/s', 'cm/s', 'mm/s', 'N/kg', 'N/m', 'kg/m³', 'g/cm³', 'kg/dm³', 'g/dm³', 'kg·m/s', 'Ns', 'N·s',
    'rad/s', 'varv/s', 'varv/min', 'Hz', 'kHz', 'MHz', 'GHz', 'hertz',
    // värme
    '°C', '°F', 'K', 'grader', 'J/(kg·K)', 'J/kg', 'kJ/kg', 'J/K',
    // el och magnetism
    'V', 'kV', 'mV', 'MV', 'A', 'mA', 'kA', 'μA', 'µA', 'Ω', 'kΩ', 'MΩ', 'C', 'mC', 'μC', 'µC', 'nC', 'μF', 'µF', 'nF', 'pF', 'mF',
    'T', 'mT', 'μT', 'µT', 'nT', 'Wb', 'Ah', 'mAh', 'volt', 'ampere', 'ohm', 'coulomb', 'tesla', 'V/m', 'N/C', 'Ωm', 'Ω·m',
    // atom- och kärnfysik, strålning, ljud
    'eV', 'keV', 'MeV', 'GeV', 'TeV', 'Bq', 'kBq', 'MBq', 'Gy', 'mGy', 'Sv', 'mSv', 'μSv', 'µSv', 'dB', 'lux', 'lumen',
    // vinkel, pengar, procent
    '°', 'rad', 'kr', 'kronor', 'procent', 'procentenheter', 'öre', '%', '‰',
    // längre tider och stora tal
    'år', 'års', 'månad', 'månader', 'månaders', 'vecka', 'veckor', 'veckors', 'dag', 'dagar', 'dagars',
    'timmars', 'minuters', 'sekunders', 'kvartal', 'miljon', 'miljoner', 'miljard', 'miljarder',
    'hektar', 'tum', 'knop', 'varv', 'st', 'poäng', 'kilo', 'hekto', 'deciliter', 'centiliter', 'milliliter',
    'kvadratcentimeter', 'kubikcentimeter', 'kubikdecimeter', 'kvadratkilometer', 'kilojoule', 'kilowatt', 'megawatt',
    'areaenheter', 'areaenhet', 'längdenheter', 'volymenheter', 'mol', 'N·m', 'kr/kg', 'kr/h', 'kr/st', 'kr/år', 'kr/mil', 'kr/liter', 'l/mil', 'liter/mil',
  ];
  // Bara i renderad text, inte i verifieraren: engelskan och 'l' (banornas 'l 4 5').
  var BARA_RENDERAT = [
    'l',
    'metre', 'metres', 'kilometre', 'kilometres', 'centimetre', 'centimetres', 'millimetres', 'litre', 'litres',
    'second', 'seconds', 'minute', 'minutes', 'hour', 'hours', 'day', 'days', 'week', 'weeks', 'month', 'months',
    'year', 'years', 'degrees', 'grams', 'kilograms', 'tonnes', 'joules', 'watts', 'newtons', 'volts', 'amperes',
    'million', 'billion', 'percent', 'points',
  ];

  function alternativ(lista) {
    var unika = lista.filter(function (e, i) { return lista.indexOf(e) === i; });
    return unika.sort(function (a, b) { return b.length - a.length; })
      .map(function (s) { return s.replace(/[.*+?^${}()|[\]\\/]/g, '\\$&'); }).join('|');
  }
  // Enheten får inte fortsätta som ett ord ("3 mål", "3 grupper", "5 års-").
  var SLUT = '(?![\\p{L}\\p{N}_²³])';
  var ENHET = '(?:' + alternativ(ENHETER.concat(BARA_RENDERAT)) + ')' + SLUT;
  var LUFT = '(?:[ \\t\\n\\u00a0]|&nbsp;)+';
  var NBSP = '\u00a0';

  var GRUPP = new RegExp('(^|[^\\d,.])(\\d{1,3}(?: \\d{3})+)(?=' + LUFT + ENHET + ')', 'gu');
  var TAL = new RegExp('(\\d)' + LUFT + '(?=' + ENHET + ')', 'gu');
  // Texten efter en tagg: "10<sup>27</sup> kg", "**5** km"
  var FORST = new RegExp('^' + LUFT + '(?=' + ENHET + ')', 'u');
  // Formel + enhet, med resten av en sammansatt enhet ("kg/m" före <sup>)
  var ENHET_HEL = '(' + ENHET + '(?:/\\p{L}+)?)';
  var FORMEL = new RegExp('@@LABMATH(\\d+)@@' + LUFT + ENHET_HEL, 'gu');
  var FORST_HEL = new RegExp('^' + LUFT + ENHET_HEL, 'u');
  var LUCKA = /(?:[ \t\n]*(?:&emsp;|\u2003))+[ \t\n]*/g;

  function hallIhop(html, tokens) {
    var delar = html.split(/(<[^>]*>)/);   // jämna index är text, udda är taggar
    var skydd = 0, m;
    function inline(i) { return tokens[i] && tokens[i].slice(0, 2) !== '$$'; }
    for (var k = 0; k < delar.length; k++) {
      var s = delar[k];
      if (k % 2) {
        if ((m = /^<(\/?)(?:svg|code|pre|script|style)\b/i.exec(s)) && !/\/>$/.test(s)) {
          skydd = Math.max(0, skydd + (m[1] ? -1 : 1));
        }
        continue;
      }
      if (skydd || !s) continue;
      if (k > 1 && /^<\/(?:sup|strong|em|b)>$/.test(delar[k - 1]) && /\d$/.test(delar[k - 2])) {
        s = s.replace(FORST, NBSP);
      }
      // "a) $x$ km" och "($x$ km)": formeln ligger redan i en nowrap-span
      // tillsammans med det som står före, och enheten flyttas in i den.
      if (k > 1 && delar[k - 1] === '</span>' &&
          (m = /@@LABMATH(\d+)@@$/.exec(delar[k - 2])) && inline(+m[1])) {
        s = s.replace(FORST_HEL, function (hel, enhet) {
          delar[k - 2] += NBSP + enhet;
          return '';
        });
      }
      if (/\d/.test(s)) {
        s = s.replace(GRUPP, function (hel, fore, tal) { return fore + tal.replace(/ /g, NBSP); })
          .replace(TAL, '$1' + NBSP)
          .replace(FORMEL, function (hel, i, enhet) {
            return inline(+i) ? '<span class="math-paren">@@LABMATH' + i + '@@' + NBSP + enhet + '</span>' : hel;
          });
      }
      delar[k] = s.replace(LUCKA, '<span class="delupp-lucka"> </span>');
    }
    return delar.join('');
  }

  var ut = { hallIhop: hallIhop, ENHETER: ENHETER };
  if (typeof module !== 'undefined' && module.exports) module.exports = ut;
  else rot.RADBRYTNING = ut;
})(this);
