---
id: ma1c-5.2
title: Felmarginal och signifikans
course: Matematik nivå 1c
chapter: Statistik och sannolikhetslära
chapterNumber: 5
section: '5.2'
---

# Felmarginal och signifikans

I en stickprovsundersökning lottas det fram vilka som får svara. Görs samma
undersökning en gång till blir det andra personer, och då blir resultatet lite
annorlunda. Resultatet är alltså osäkert, även om undersökningen är väl gjord.

**Felmarginalen** talar om hur stor den osäkerheten är. Den anges i
procentenheter. Man brukar välja felmarginalen så att resultatet i 95 % av
alla sådana undersökningar hamnar högst så långt från det verkliga värdet.

Resultatet plus och minus felmarginalen ger ett intervall som kallas
**konfidensintervall**.

::: formel "Felmarginal"
Felmarginalen med 95 % säkerhet är

$$
f = 1{,}96 \cdot \sqrt{\frac{p(100 - p)}{n}}
$$

- $f$ = felmarginal i procentenheter
- $p$ = andel i procent som gett ett visst svar
- $n$ = stickprovets storlek, alltså antalet som har svarat
:::

Formeln gäller när stickprovet är slumpmässigt valt och inte för litet. Den
tar bara hänsyn till slumpen i urvalet. Mätfel, urvalsfel och bortfall syns
inte i felmarginalen.

## Vad påverkar felmarginalen?

- **Stickprovets storlek.** Ett större stickprov ger mindre felmarginal,
  eftersom $n$ står i nämnaren. Men $n$ står under ett rottecken, så
  stickprovet måste bli *fyra* gånger så stort för att felmarginalen ska
  halveras.
- **Andelen.** Produkten $p(100 - p)$ är störst när $p = 50\ \%$. Då är också
  felmarginalen störst.
- **Befolkningens storlek finns inte med i formeln.** Tusen slumpvis valda
  personer ger samma felmarginal i en stad som i hela Sverige.

Figuren nedan visar hur felmarginalen minskar när stickprovet blir större.

::: figur
<svg viewBox="0 0 240 208" width="302" height="262" xmlns="http://www.w3.org/2000/svg" font-family="'DM Sans', 'Segoe UI', sans-serif" fill="#0f1620" role="img" aria-label="Felmarginalen f i procentenheter som funktion av stickprovets storlek n när p är 50 procent. Kurvan faller först brant och planar sedan ut. Den går genom 9,8 vid n = 100, 4,9 vid n = 400 och 2,45 vid n = 1 600.">
<line x1="28" y1="156.8" x2="220" y2="156.8" stroke="#d3d2c8" stroke-width="1"/><text x="23" y="161.3" font-size="13" text-anchor="end">2</text>
<line x1="28" y1="129.6" x2="220" y2="129.6" stroke="#d3d2c8" stroke-width="1"/><text x="23" y="134.1" font-size="13" text-anchor="end">4</text>
<line x1="28" y1="102.4" x2="220" y2="102.4" stroke="#d3d2c8" stroke-width="1"/><text x="23" y="106.9" font-size="13" text-anchor="end">6</text>
<line x1="28" y1="75.2" x2="220" y2="75.2" stroke="#d3d2c8" stroke-width="1"/><text x="23" y="79.7" font-size="13" text-anchor="end">8</text>
<line x1="28" y1="48.0" x2="220" y2="48.0" stroke="#d3d2c8" stroke-width="1"/><text x="23" y="52.5" font-size="13" text-anchor="end">10</text>
<line x1="70.4" y1="30" x2="70.4" y2="184" stroke="#d3d2c8" stroke-width="1"/><text x="70.4" y="201" font-size="13" text-anchor="middle">400</text>
<line x1="112.8" y1="30" x2="112.8" y2="184" stroke="#d3d2c8" stroke-width="1"/><text x="112.8" y="201" font-size="13" text-anchor="middle">800</text>
<line x1="155.2" y1="30" x2="155.2" y2="184" stroke="#d3d2c8" stroke-width="1"/><text x="155.2" y="201" font-size="13" text-anchor="middle">1 200</text>
<line x1="197.6" y1="30" x2="197.6" y2="184" stroke="#d3d2c8" stroke-width="1"/><text x="197.6" y="201" font-size="13" text-anchor="middle">1 600</text>
<path d="M35.6,26.9 L36.3,33.1 L36.9,38.6 L37.5,43.5 L38.2,48.0 L38.8,52.0 L39.4,55.8 L40.1,59.2 L40.7,62.3 L41.4,65.3 L42.0,68.0 L42.6,70.5 L43.3,72.9 L43.9,75.2 L44.5,77.3 L45.2,79.3 L45.8,81.2 L46.4,83.0 L47.1,84.7 L47.7,86.3 L48.4,87.8 L49.0,89.3 L49.6,90.7 L51.2,93.9 L52.8,96.9 L54.4,99.5 L56.0,102.0 L57.6,104.2 L59.2,106.3 L60.8,108.2 L62.3,110.0 L63.9,111.6 L65.5,113.2 L67.1,114.6 L68.7,116.0 L70.3,117.3 L71.9,118.5 L73.5,119.7 L75.1,120.7 L76.7,121.8 L78.2,122.8 L79.8,123.7 L81.4,124.6 L83.0,125.5 L84.6,126.3 L86.2,127.1 L87.8,127.9 L89.4,128.6 L91.0,129.3 L92.6,130.0 L96.8,131.7 L101.0,133.2 L105.3,134.6 L109.5,135.9 L113.8,137.1 L118.0,138.3 L122.2,139.3 L126.5,140.3 L130.7,141.2 L135.0,142.0 L139.2,142.8 L143.4,143.6 L147.7,144.3 L151.9,145.0 L156.2,145.7 L160.4,146.3 L164.6,146.9 L168.9,147.4 L173.1,148.0 L177.4,148.5 L181.6,149.0 L185.8,149.5 L190.1,149.9 L194.3,150.4 L198.6,150.8 L202.8,151.2 L207.0,151.6 L211.3,151.9 L215.5,152.3" fill="none" stroke="#2a5ca8" stroke-width="2.4"/>
<line x1="28" y1="184" x2="226" y2="184" stroke="#0f1620" stroke-width="1.8"/><polygon points="235,184 225,179.5 225,188.5"/>
<line x1="28" y1="184" x2="28" y2="19" stroke="#0f1620" stroke-width="1.8"/><polygon points="28,10 23.5,20 32.5,20"/>
<text x="37" y="19" font-size="15" font-style="italic">f</text><text x="229" y="175" font-size="15" text-anchor="middle" font-style="italic">n</text>
<circle cx="38.6" cy="50.7" r="4.2" fill="#c8324a"/><text x="47.6" y="51.7" font-size="14" font-weight="600" fill="#a82238">9,8</text>
<circle cx="70.4" cy="117.4" r="4.2" fill="#c8324a"/><text x="77.4" y="110.4" font-size="14" font-weight="600" fill="#a82238">4,9</text>
<circle cx="197.6" cy="150.7" r="4.2" fill="#c8324a"/><text x="184.6" y="140.7" font-size="14" font-weight="600" fill="#a82238">2,45</text>
</svg>

Felmarginalen *f* i procentenheter när *p* = 50 %. Punkterna visar
*n* = 100, 400 och 1 600.
:::

## Är förändringen signifikant?

Mellan två undersökningar ändras resultatet nästan alltid lite, bara för att
andra personer har svarat. En förändring är **signifikant**, eller
**statistiskt säkerställd**, om den är så stor att den knappast kan förklaras
av slumpen i urvalet.

Vi använder en tumregel: förändringen är statistiskt säkerställd om den är
större än felmarginalen. Då ligger det nya resultatet utanför det gamla
konfidensintervallet. Tumregeln är förenklad, eftersom även den nya
undersökningen har en felmarginal.

::: exempel "Exempel 1 — Favoritämnet (Mellan)"
hjälpmedel: räknare
**I en undersökning fick 100 slumpvis valda elever på
naturvetenskapsprogrammet svara på vilket ämne som är deras favoritämne. 60 av
dem svarade matematik.<br>
a) Beräkna felmarginalen.<br>
b) Beräkna konfidensintervallet.<br>
c) Undersökningen upprepades efter tre år. Då svarade 52 av 100 elever
matematik. Är förändringen statistiskt säkerställd?**

::: handskrift
typ: felmarginal
:::

::: textlosning
**a)** Vi ställer upp formeln för felmarginal:

$$
f = 1{,}96 \cdot \sqrt{\frac{p(100 - p)}{n}}
$$

$$
\left[\begin{array}{l}
p = \dfrac{60}{100} = 0{,}6 = 60\ \% \\[8pt]
n = 100
\end{array}\right]
$$

Insättning av värdena ovan i formeln för felmarginal ger

$$
f = 1{,}96 \cdot \sqrt{\frac{60(100 - 60)}{100}} = 1{,}96 \cdot \sqrt{24} = 9{,}601\ldots \approx 9{,}6
$$

Felmarginalen räknas i procentenheter, eftersom $p$ sattes in i procent.

**Svar:** 9,6 procentenheter

**b)** Konfidensintervallet fås genom att ta resultatet ± felmarginalen,
det vill säga 60 % plus och minus 9,6 procentenheter:

$$
\left[\begin{array}{l}
\text{Undre gräns} = 60 - 9{,}6 = 50{,}4\ \% \\
\text{Övre gräns} = 60 + 9{,}6 = 69{,}6\ \%
\end{array}\right]
$$

Intervallet är beräknat med en metod som fångar den verkliga andelen i 95 %
av alla undersökningar. Därför säger vi att andelen med 95 % säkerhet ligger
mellan dessa värden.

**Svar:** Mellan 50,4 % och 69,6 %

**c)** Den nya andelen är

$$
\frac{52}{100} = 0{,}52 = 52\ \%
$$

Minskningen är $60 - 52 = 8$ procentenheter, och det är mindre än
felmarginalen 9,6 procentenheter. Det nya resultatet ligger alltså kvar inom
det gamla konfidensintervallet, mellan 50,4 % och 69,6 %. Minskningen kan bero
på slumpen i urvalet.

**Svar:** Nej, förändringen är inte statistiskt säkerställd.
:::
:::

::: sammanfattning "Sammanfattning"

::: sampunkt "Felmarginal"
- Hur **osäkert** resultatet är på grund av slumpen i urvalet.
- Anges i **procentenheter** och gäller oftast med 95 % säkerhet.
- Mätfel, urvalsfel och bortfall räknas inte med.
:::

::: sampunkt "Formeln"
- $f = 1{,}96 \cdot \sqrt{\dfrac{p(100 - p)}{n}}$
- $p$ är andelen i **procent**, $n$ är antalet som har svarat.
- **Fyra gånger** så stort stickprov ger **hälften** så stor felmarginal.
- Störst felmarginal vid $p = 50\ \%$. Befolkningens storlek ingår inte.
:::

::: sampunkt "Konfidensintervall"
- Resultatet **plus och minus** felmarginalen.
- 60 % med felmarginalen 9,6 procentenheter ger intervallet 50,4 % till 69,6 %.

::: figur
<svg class="dia-bred" viewBox="10 16 268 56" width="330" height="69" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="En tallinje där intervallet från 50,4 procent till 69,6 procent är markerat, med resultatet 60 procent i mitten och felmarginalen 9,6 procentenheter åt vardera hållet."><line x1="14" y1="40" x2="263" y2="40" stroke="#1f2530" stroke-width="1.4" stroke-linecap="butt"/><polygon points="272,40 263,44 263,36" fill="#1f2530"/><line x1="63.2" y1="40" x2="216.8" y2="40" stroke="#2563c9" stroke-width="4"/><line x1="63.2" y1="31" x2="63.2" y2="49" stroke="#2563c9" stroke-width="2.2"/><line x1="216.8" y1="31" x2="216.8" y2="49" stroke="#2563c9" stroke-width="2.2"/><circle cx="140" cy="40" r="4.2" fill="#2563c9"/><text x="63.2" y="66" font-size="16" text-anchor="middle" fill="#1f2530">50,4 %</text><text x="140" y="66" font-size="16" text-anchor="middle" fill="#1f2530">60 %</text><text x="216.8" y="66" font-size="16" text-anchor="middle" fill="#1f2530">69,6 %</text><text x="101.6" y="30" font-size="16" text-anchor="middle" fill="#2563c9">−9,6</text><text x="178.4" y="30" font-size="16" text-anchor="middle" fill="#2563c9">+9,6</text></svg><svg class="dia-smal" viewBox="10 16 268 56" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="En tallinje där intervallet från 50,4 procent till 69,6 procent är markerat, med resultatet 60 procent i mitten och felmarginalen 9,6 procentenheter åt vardera hållet." style="max-width:400px;width:100%;height:auto;display:none"><line x1="14" y1="40" x2="263" y2="40" stroke="#1f2530" stroke-width="1.4" stroke-linecap="butt"/><polygon points="272,40 263,44 263,36" fill="#1f2530"/><line x1="63.2" y1="40" x2="216.8" y2="40" stroke="#2563c9" stroke-width="4"/><line x1="63.2" y1="31" x2="63.2" y2="49" stroke="#2563c9" stroke-width="2.2"/><line x1="216.8" y1="31" x2="216.8" y2="49" stroke="#2563c9" stroke-width="2.2"/><circle cx="140" cy="40" r="4.2" fill="#2563c9"/><text x="63.2" y="67" font-size="18.7" text-anchor="middle" fill="#1f2530">50,4 %</text><text x="140" y="67" font-size="18.7" text-anchor="middle" fill="#1f2530">60 %</text><text x="216.8" y="67" font-size="18.7" text-anchor="middle" fill="#1f2530">69,6 %</text><text x="101.6" y="31" font-size="18.7" text-anchor="middle" fill="#2563c9">−9,6</text><text x="178.4" y="31" font-size="18.7" text-anchor="middle" fill="#2563c9">+9,6</text></svg>
:::
:::

::: sampunkt "Signifikans"
- En förändring är **signifikant** (**statistiskt säkerställd**) om den är för
  stor för att förklaras av slumpen i urvalet.
- Tumregel: förändringen ska vara **större än felmarginalen**.
- Ligger den nya andelen **inom** det gamla konfidensintervallet går det
  inte att säga att något har ändrats.
:::
:::
