---
id: ma2a-4.3
title: Potensfunktioner
course: Matematik nivå 2a
chapter: Potenser och exponentialekvationer
chapterNumber: 4
section: '4.3'
---

# Potensfunktioner

En låda som är en kub med kanten 1 dm rymmer 1 liter. Görs kanten dubbelt så lång rymmer
lådan inte 2 liter, utan 8 liter.

::: figur
<svg viewBox="-6 39 392 202" width="431" height="222" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="Tre kuber med kanterna 1, 2 och 3 decimeter. De rymmer 1, 8 och 27 liter."><polygon points="14,190 48,190 48,156 14,156" fill="#c9dcf5" stroke="#1f2530" stroke-width="1.6" stroke-linejoin="round"/><polygon points="14,156 48,156 65,141.7 31,141.7" fill="#e4eefb" stroke="#1f2530" stroke-width="1.6" stroke-linejoin="round"/><polygon points="48,190 65,175.7 65,141.7 48,156" fill="#9fbfe8" stroke="#1f2530" stroke-width="1.6" stroke-linejoin="round"/><text x="31" y="210" font-size="18" text-anchor="middle" fill="#1f2530">1 dm</text><text x="31" y="233" font-size="18" font-weight="600" text-anchor="middle" fill="#2563c9">1 liter</text><polygon points="99,190 167,190 167,122 99,122" fill="#c9dcf5" stroke="#1f2530" stroke-width="1.6" stroke-linejoin="round"/><polygon points="99,122 167,122 201,93.4 133,93.4" fill="#e4eefb" stroke="#1f2530" stroke-width="1.6" stroke-linejoin="round"/><polygon points="167,190 201,161.4 201,93.4 167,122" fill="#9fbfe8" stroke="#1f2530" stroke-width="1.6" stroke-linejoin="round"/><path d="M133,190 L133,122 M99,156 L167,156 M133,122 L167,93.4 M116,107.7 L184,107.7 M167,156 L201,127.4 M184,175.7 L184,107.7" fill="none" stroke="#1f2530" stroke-width="0.8" stroke-opacity="0.55"/><text x="133" y="210" font-size="18" text-anchor="middle" fill="#1f2530">2 dm</text><text x="133" y="233" font-size="18" font-weight="600" text-anchor="middle" fill="#2563c9">8 liter</text><polygon points="227,190 329,190 329,88 227,88" fill="#c9dcf5" stroke="#1f2530" stroke-width="1.6" stroke-linejoin="round"/><polygon points="227,88 329,88 380,45.2 278,45.2" fill="#e4eefb" stroke="#1f2530" stroke-width="1.6" stroke-linejoin="round"/><polygon points="329,190 380,147.2 380,45.2 329,88" fill="#9fbfe8" stroke="#1f2530" stroke-width="1.6" stroke-linejoin="round"/><path d="M261,190 L261,88 M227,156 L329,156 M261,88 L312,45.2 M244,73.7 L346,73.7 M329,156 L380,113.2 M346,175.7 L346,73.7 M295,190 L295,88 M227,122 L329,122 M295,88 L346,45.2 M261,59.4 L363,59.4 M329,122 L380,79.2 M363,161.4 L363,59.4" fill="none" stroke="#1f2530" stroke-width="0.8" stroke-opacity="0.55"/><text x="278" y="210" font-size="18" text-anchor="middle" fill="#1f2530">3 dm</text><text x="278" y="233" font-size="18" font-weight="600" text-anchor="middle" fill="#2563c9">27 liter</text></svg>
:::

Med kanten $x$ dm rymmer lådan $y = x^3$ liter. Det är ett exempel på en **potensfunktion**.

## Vad är en potensfunktion?

I en potensfunktion står $x$ i basen, och exponenten är ett bestämt tal.

::: formel "Potensfunktion"
$$
y = C \cdot x^a
$$

- $y$ = funktionens värde
- $C$ = talet framför potensen
- $x$ = variabeln
- $a$ = exponenten
:::

I $y = x^3$ är $C = 1$ och $a = 3$. I $y = 4x^{1/2}$ är $C = 4$ och $a = \dfrac{1}{2}$.

Titta på var $x$ står, så ser du vilken sorts funktion det är:

| Uttryck | Var står $x$? | Sort |
| --- | --- | --- |
| $5x^3$ | i basen | potensfunktion |
| $5 \cdot 3^x$ | i exponenten | exponentialfunktion |
| $5x + 3$ | inte i en potens | linjär funktion |

När du räknar ut ett värde upphöjer du först $x$. Sedan multiplicerar du med $C$.

::: exempel "Exempel 1 — Räkna ut värden (Grund)"
hjälpmedel: utan
**Här är tre potensfunktioner: $f(x) = 2x^3$, $g(x) = 5x^{1/2}$ och $h(x) = 12x^{-2}$. Beräkna<br>a)&nbsp;$f(3)$&emsp;&emsp;b)&nbsp;$g(9)$&emsp;&emsp;c)&nbsp;$h(2)$**

::: handskrift
typ: ma2a-potfvarde
:::

::: textlosning
**a)** Vi sätter in $x = 3$. Bara 3 ska upphöjas, inte 2:

$$
f(3) = 2 \cdot 3^3
$$

$$
f(3) = 2 \cdot 27 = 54
$$

**Svar:** 54

**b)** Vi sätter in $x = 9$. Exponenten $1/2$ betyder kvadratroten:

$$
g(9) = 5 \cdot 9^{1/2}
$$

$$
g(9) = 5 \cdot \sqrt{9}
$$

$$
g(9) = 5 \cdot 3 = 15
$$

**Svar:** 15

**c)** Vi sätter in $x = 2$. Minus i exponenten betyder 1 delat med potensen:

$$
h(2) = 12 \cdot 2^{-2}
$$

$$
h(2) = 12 \cdot \dfrac{1}{2^2}
$$

$$
h(2) = \dfrac{12}{4} = 3
$$

**Svar:** 3
:::
:::

## Grafen till en potensfunktion

Exponenten $a$ bestämmer hur grafen ser ut. Här är fyra grafer där $C$ och $x$ är positiva.

::: rutnat
::: figur
<svg viewBox="-19 -190 205 215" width="260" height="272" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="Grafen till y = 0,5 gånger x i kvadrat. Den börjar i origo och stiger allt brantare."><line x1="0" y1="0" x2="0" y2="-162" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="27" y1="0" x2="27" y2="-162" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="54" y1="0" x2="54" y2="-162" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="81" y1="0" x2="81" y2="-162" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="108" y1="0" x2="108" y2="-162" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="135" y1="0" x2="135" y2="-162" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="162" y1="0" x2="162" y2="-162" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="0" y1="0" x2="162" y2="0" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="0" y1="-27" x2="162" y2="-27" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="0" y1="-54" x2="162" y2="-54" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="0" y1="-81" x2="162" y2="-81" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="0" y1="-108" x2="162" y2="-108" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="0" y1="-135" x2="162" y2="-135" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="0" y1="-162" x2="162" y2="-162" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="0" y1="0" x2="174" y2="0" stroke="#1f2530" stroke-width="1.6"/><polygon points="182,0 172,-4.5 172,4.5" fill="#1f2530"/><line x1="0" y1="0" x2="0" y2="-174" stroke="#1f2530" stroke-width="1.6"/><polygon points="0,-182 -4.5,-172 4.5,-172" fill="#1f2530"/><text x="182" y="-9" font-size="15" text-anchor="end" fill="#1f2530"><tspan font-style="italic">x</tspan></text><text x="9" y="-175" font-size="15" text-anchor="start" fill="#1f2530"><tspan font-style="italic">y</tspan></text><text x="27" y="18" font-size="14" text-anchor="middle" fill="#1f2530">1</text><text x="54" y="18" font-size="14" text-anchor="middle" fill="#1f2530">2</text><text x="81" y="18" font-size="14" text-anchor="middle" fill="#1f2530">3</text><text x="108" y="18" font-size="14" text-anchor="middle" fill="#1f2530">4</text><text x="135" y="18" font-size="14" text-anchor="middle" fill="#1f2530">5</text><text x="162" y="18" font-size="14" text-anchor="middle" fill="#1f2530">6</text><text x="-7" y="-22.5" font-size="14" text-anchor="end" fill="#1f2530">1</text><text x="-7" y="-49.5" font-size="14" text-anchor="end" fill="#1f2530">2</text><text x="-7" y="-76.5" font-size="14" text-anchor="end" fill="#1f2530">3</text><text x="-7" y="-103.5" font-size="14" text-anchor="end" fill="#1f2530">4</text><text x="-7" y="-130.5" font-size="14" text-anchor="end" fill="#1f2530">5</text><text x="-7" y="-157.5" font-size="14" text-anchor="end" fill="#1f2530">6</text><path d="M0,0 L1.99,-0.07 L3.98,-0.29 L5.97,-0.66 L7.96,-1.17 L9.95,-1.83 L11.94,-2.64 L13.93,-3.59 L15.92,-4.69 L17.91,-5.94 L19.9,-7.33 L21.89,-8.87 L23.88,-10.56 L25.87,-12.39 L27.86,-14.37 L29.85,-16.5 L31.84,-18.77 L33.83,-21.19 L35.82,-23.76 L37.81,-26.47 L39.8,-29.33 L41.79,-32.34 L43.78,-35.49 L45.77,-38.79 L47.76,-42.24 L49.75,-45.84 L51.74,-49.58 L53.73,-53.46 L55.72,-57.5 L57.71,-61.68 L59.7,-66 L61.69,-70.48 L63.68,-75.1 L65.67,-79.86 L67.66,-84.78 L69.65,-89.84 L71.64,-95.04 L73.63,-100.4 L75.62,-105.9 L77.61,-111.54 L79.6,-117.34 L81.59,-123.28 L83.58,-129.37 L85.57,-135.6 L87.56,-141.98 L89.55,-148.51 L91.54,-155.18 L93.53,-162" fill="none" stroke="#2563c9" stroke-width="2.4" stroke-linejoin="round"/><circle cx="27" cy="-13.5" r="4" fill="#2563c9"/><circle cx="54" cy="-54" r="4" fill="#2563c9"/></svg>

$y = 0{,}5x^2$. Exponenten är större än 1. Grafen stiger allt brantare.
:::

::: figur
<svg viewBox="-19 -190 205 215" width="260" height="272" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="Grafen till y = 1,5 gånger x. Den är en rät linje genom origo."><line x1="0" y1="0" x2="0" y2="-162" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="27" y1="0" x2="27" y2="-162" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="54" y1="0" x2="54" y2="-162" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="81" y1="0" x2="81" y2="-162" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="108" y1="0" x2="108" y2="-162" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="135" y1="0" x2="135" y2="-162" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="162" y1="0" x2="162" y2="-162" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="0" y1="0" x2="162" y2="0" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="0" y1="-27" x2="162" y2="-27" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="0" y1="-54" x2="162" y2="-54" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="0" y1="-81" x2="162" y2="-81" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="0" y1="-108" x2="162" y2="-108" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="0" y1="-135" x2="162" y2="-135" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="0" y1="-162" x2="162" y2="-162" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="0" y1="0" x2="174" y2="0" stroke="#1f2530" stroke-width="1.6"/><polygon points="182,0 172,-4.5 172,4.5" fill="#1f2530"/><line x1="0" y1="0" x2="0" y2="-174" stroke="#1f2530" stroke-width="1.6"/><polygon points="0,-182 -4.5,-172 4.5,-172" fill="#1f2530"/><text x="182" y="-9" font-size="15" text-anchor="end" fill="#1f2530"><tspan font-style="italic">x</tspan></text><text x="9" y="-175" font-size="15" text-anchor="start" fill="#1f2530"><tspan font-style="italic">y</tspan></text><text x="27" y="18" font-size="14" text-anchor="middle" fill="#1f2530">1</text><text x="54" y="18" font-size="14" text-anchor="middle" fill="#1f2530">2</text><text x="81" y="18" font-size="14" text-anchor="middle" fill="#1f2530">3</text><text x="108" y="18" font-size="14" text-anchor="middle" fill="#1f2530">4</text><text x="135" y="18" font-size="14" text-anchor="middle" fill="#1f2530">5</text><text x="162" y="18" font-size="14" text-anchor="middle" fill="#1f2530">6</text><text x="-7" y="-22.5" font-size="14" text-anchor="end" fill="#1f2530">1</text><text x="-7" y="-49.5" font-size="14" text-anchor="end" fill="#1f2530">2</text><text x="-7" y="-76.5" font-size="14" text-anchor="end" fill="#1f2530">3</text><text x="-7" y="-103.5" font-size="14" text-anchor="end" fill="#1f2530">4</text><text x="-7" y="-130.5" font-size="14" text-anchor="end" fill="#1f2530">5</text><text x="-7" y="-157.5" font-size="14" text-anchor="end" fill="#1f2530">6</text><path d="M0,0 L2,-3 L4,-6 L6,-9 L8,-12 L10,-15 L12,-18 L14,-21 L16,-24 L18,-27 L20,-30 L22,-33 L24,-36 L26,-39 L28,-42 L30,-45 L32,-48 L34,-51 L36,-54 L38,-57 L40,-60 L42,-63 L44,-66 L46,-69 L48,-72 L50,-75 L52,-78 L54,-81 L56,-84 L58,-87 L60,-90 L62,-93 L64,-96 L66,-99 L68,-102 L70,-105 L72,-108 L74,-111 L76,-114 L78,-117 L80,-120 L82,-123 L84,-126 L86,-129 L88,-132 L90,-135 L92,-138 L94,-141 L96,-144 L98,-147 L100,-150 L102,-153 L104,-156 L106,-159 L108,-162" fill="none" stroke="#2563c9" stroke-width="2.4" stroke-linejoin="round"/><circle cx="54" cy="-81" r="4" fill="#2563c9"/></svg>

$y = 1{,}5x^1 = 1{,}5x$. Exponenten är 1. Grafen är en rät linje genom origo.
:::

::: figur
<svg viewBox="-19 -190 205 215" width="260" height="272" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="Grafen till y = 2 gånger x upphöjt till en halv. Den börjar i origo och stiger, men blir allt flackare."><line x1="0" y1="0" x2="0" y2="-162" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="27" y1="0" x2="27" y2="-162" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="54" y1="0" x2="54" y2="-162" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="81" y1="0" x2="81" y2="-162" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="108" y1="0" x2="108" y2="-162" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="135" y1="0" x2="135" y2="-162" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="162" y1="0" x2="162" y2="-162" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="0" y1="0" x2="162" y2="0" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="0" y1="-27" x2="162" y2="-27" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="0" y1="-54" x2="162" y2="-54" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="0" y1="-81" x2="162" y2="-81" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="0" y1="-108" x2="162" y2="-108" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="0" y1="-135" x2="162" y2="-135" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="0" y1="-162" x2="162" y2="-162" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="0" y1="0" x2="174" y2="0" stroke="#1f2530" stroke-width="1.6"/><polygon points="182,0 172,-4.5 172,4.5" fill="#1f2530"/><line x1="0" y1="0" x2="0" y2="-174" stroke="#1f2530" stroke-width="1.6"/><polygon points="0,-182 -4.5,-172 4.5,-172" fill="#1f2530"/><text x="182" y="-9" font-size="15" text-anchor="end" fill="#1f2530"><tspan font-style="italic">x</tspan></text><text x="9" y="-175" font-size="15" text-anchor="start" fill="#1f2530"><tspan font-style="italic">y</tspan></text><text x="27" y="18" font-size="14" text-anchor="middle" fill="#1f2530">1</text><text x="54" y="18" font-size="14" text-anchor="middle" fill="#1f2530">2</text><text x="81" y="18" font-size="14" text-anchor="middle" fill="#1f2530">3</text><text x="108" y="18" font-size="14" text-anchor="middle" fill="#1f2530">4</text><text x="135" y="18" font-size="14" text-anchor="middle" fill="#1f2530">5</text><text x="162" y="18" font-size="14" text-anchor="middle" fill="#1f2530">6</text><text x="-7" y="-22.5" font-size="14" text-anchor="end" fill="#1f2530">1</text><text x="-7" y="-49.5" font-size="14" text-anchor="end" fill="#1f2530">2</text><text x="-7" y="-76.5" font-size="14" text-anchor="end" fill="#1f2530">3</text><text x="-7" y="-103.5" font-size="14" text-anchor="end" fill="#1f2530">4</text><text x="-7" y="-130.5" font-size="14" text-anchor="end" fill="#1f2530">5</text><text x="-7" y="-157.5" font-size="14" text-anchor="end" fill="#1f2530">6</text><path d="M0,0 L0.02,-1.63 L0.1,-3.27 L0.22,-4.9 L0.4,-6.53 L0.62,-8.16 L0.89,-9.8 L1.21,-11.43 L1.58,-13.06 L2,-14.7 L2.47,-16.33 L2.99,-17.96 L3.56,-19.6 L4.17,-21.23 L4.84,-22.86 L5.56,-24.49 L6.32,-26.13 L7.14,-27.76 L8,-29.39 L8.91,-31.03 L9.88,-32.66 L10.89,-34.29 L11.95,-35.93 L13.06,-37.56 L14.22,-39.19 L15.43,-40.82 L16.69,-42.46 L18,-44.09 L19.36,-45.72 L20.77,-47.36 L22.22,-48.99 L23.73,-50.62 L25.28,-52.26 L26.89,-53.89 L28.54,-55.52 L30.25,-57.15 L32,-58.79 L33.8,-60.42 L35.65,-62.05 L37.56,-63.69 L39.51,-65.32 L41.51,-66.95 L43.56,-68.59 L45.65,-70.22 L47.8,-71.85 L50,-73.48 L52.25,-75.12 L54.54,-76.75 L56.89,-78.38 L59.28,-80.02 L61.73,-81.65 L64.22,-83.28 L66.77,-84.92 L69.36,-86.55 L72,-88.18 L74.69,-89.81 L77.43,-91.45 L80.22,-93.08 L83.06,-94.71 L85.95,-96.35 L88.89,-97.98 L91.88,-99.61 L94.91,-101.25 L98,-102.88 L101.14,-104.51 L104.32,-106.14 L107.56,-107.78 L110.84,-109.41 L114.17,-111.04 L117.56,-112.68 L120.99,-114.31 L124.47,-115.94 L128,-117.58 L131.58,-119.21 L135.21,-120.84 L138.89,-122.47 L142.62,-124.11 L146.4,-125.74 L150.22,-127.37 L154.1,-129.01 L158.02,-130.64 L162,-132.27" fill="none" stroke="#2563c9" stroke-width="2.4" stroke-linejoin="round"/><circle cx="27" cy="-54" r="4" fill="#2563c9"/><circle cx="108" cy="-108" r="4" fill="#2563c9"/></svg>

$y = 2x^{1/2}$. Exponenten är mellan 0 och 1. Grafen stiger, men blir allt flackare.
:::

::: figur
<svg viewBox="-19 -190 205 215" width="260" height="272" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="Grafen till y = 4 gånger x upphöjt till minus 1. Den kommer brant uppifrån, sjunker och närmar sig x-axeln."><line x1="0" y1="0" x2="0" y2="-162" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="27" y1="0" x2="27" y2="-162" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="54" y1="0" x2="54" y2="-162" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="81" y1="0" x2="81" y2="-162" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="108" y1="0" x2="108" y2="-162" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="135" y1="0" x2="135" y2="-162" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="162" y1="0" x2="162" y2="-162" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="0" y1="0" x2="162" y2="0" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="0" y1="-27" x2="162" y2="-27" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="0" y1="-54" x2="162" y2="-54" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="0" y1="-81" x2="162" y2="-81" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="0" y1="-108" x2="162" y2="-108" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="0" y1="-135" x2="162" y2="-135" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="0" y1="-162" x2="162" y2="-162" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="0" y1="0" x2="174" y2="0" stroke="#1f2530" stroke-width="1.6"/><polygon points="182,0 172,-4.5 172,4.5" fill="#1f2530"/><line x1="0" y1="0" x2="0" y2="-174" stroke="#1f2530" stroke-width="1.6"/><polygon points="0,-182 -4.5,-172 4.5,-172" fill="#1f2530"/><text x="182" y="-9" font-size="15" text-anchor="end" fill="#1f2530"><tspan font-style="italic">x</tspan></text><text x="9" y="-175" font-size="15" text-anchor="start" fill="#1f2530"><tspan font-style="italic">y</tspan></text><text x="27" y="18" font-size="14" text-anchor="middle" fill="#1f2530">1</text><text x="54" y="18" font-size="14" text-anchor="middle" fill="#1f2530">2</text><text x="81" y="18" font-size="14" text-anchor="middle" fill="#1f2530">3</text><text x="108" y="18" font-size="14" text-anchor="middle" fill="#1f2530">4</text><text x="135" y="18" font-size="14" text-anchor="middle" fill="#1f2530">5</text><text x="162" y="18" font-size="14" text-anchor="middle" fill="#1f2530">6</text><text x="-7" y="-22.5" font-size="14" text-anchor="end" fill="#1f2530">1</text><text x="-7" y="-49.5" font-size="14" text-anchor="end" fill="#1f2530">2</text><text x="-7" y="-76.5" font-size="14" text-anchor="end" fill="#1f2530">3</text><text x="-7" y="-103.5" font-size="14" text-anchor="end" fill="#1f2530">4</text><text x="-7" y="-130.5" font-size="14" text-anchor="end" fill="#1f2530">5</text><text x="-7" y="-157.5" font-size="14" text-anchor="end" fill="#1f2530">6</text><path d="M18,-162 L20,-145.8 L22,-132.55 L24,-121.5 L26,-112.15 L28,-104.14 L30,-97.2 L32,-91.13 L34,-85.76 L36,-81 L38,-76.74 L40,-72.9 L42,-69.43 L44,-66.27 L46,-63.39 L48,-60.75 L50,-58.32 L52,-56.08 L54,-54 L56,-52.07 L58,-50.28 L60,-48.6 L62,-47.03 L64,-45.56 L66,-44.18 L68,-42.88 L70,-41.66 L72,-40.5 L74,-39.41 L76,-38.37 L78,-37.38 L80,-36.45 L82,-35.56 L84,-34.71 L86,-33.91 L88,-33.14 L90,-32.4 L92,-31.7 L94,-31.02 L96,-30.38 L98,-29.76 L100,-29.16 L102,-28.59 L104,-28.04 L106,-27.51 L108,-27 L110,-26.51 L112,-26.04 L114,-25.58 L116,-25.14 L118,-24.71 L120,-24.3 L122,-23.9 L124,-23.52 L126,-23.14 L128,-22.78 L130,-22.43 L132,-22.09 L134,-21.76 L136,-21.44 L138,-21.13 L140,-20.83 L142,-20.54 L144,-20.25 L146,-19.97 L148,-19.7 L150,-19.44 L152,-19.18 L154,-18.94 L156,-18.69 L158,-18.46 L160,-18.22 L162,-18" fill="none" stroke="#2563c9" stroke-width="2.4" stroke-linejoin="round"/><circle cx="27" cy="-108" r="4" fill="#2563c9"/><circle cx="54" cy="-54" r="4" fill="#2563c9"/><circle cx="108" cy="-27" r="4" fill="#2563c9"/></svg>

$y = 4x^{-1}$. Exponenten är negativ. Grafen sjunker och närmar sig *x*-axeln.
:::
:::

::: formel "Så ser grafen ut när $C$ och $x$ är positiva"
- **$a$ är större än 1:** grafen stiger allt brantare.
- **$a$ är 1:** grafen är en rät linje genom origo.
- **$a$ är mellan 0 och 1:** grafen stiger, men blir allt flackare.
- **$a$ är negativ:** grafen sjunker och närmar sig *x*-axeln.

När $x = 1$ är $y = C$, eftersom 1 upphöjt till vad som helst är 1. Grafen går alltså alltid genom
punkten $(1, C)$.
:::

Varför bara positiva $x$? Potensfunktioner beskriver ofta mått, och en längd kan inte vara
negativ. Dessutom går roten ur ett negativt tal inte att räkna ut, och det går inte att dela
med 0. I till exempel $y = x^2$ får $x$ ändå vara vilket tal som helst. Du känner igen grafen
från kapitel 3.

Dra i glidarna. Gissa först vad som ska hända.

- Vad händer med grafen när $a$ går från 2 till 3?
- Vad händer när $a$ går från 1 till 0,5?
- Vad händer när $a$ blir negativt?
- Vad gör $C$ med grafen?

::: graf
titel: y = C \cdot x^a
uttryck: C*x^a
ekvation: y = {C} \cdot x^{{a}}
C: 1, 0.5, 3, 0.5
a: 2, -2, 3, 0.5
x: 0, 6
y: 0, 6
domän: 0,
:::

::: förklaring "Förklaring — Det här händer med grafen"
- **Från $a = 2$ till $a = 3$:** grafen blir brantare till höger om $x = 1$ och ligger lägre
  mellan 0 och 1.
- **Från $a = 1$ till $a = 0{,}5$:** linjen blir en kurva som är brant i början och sedan allt flackare.
- **När $a$ är negativt:** grafen sjunker i stället för att stiga.
- **$C$:** alla värden multipliceras med $C$. Ett större $C$ ger en högre graf.
:::

::: exempel "Exempel 2 — Para ihop med rätt graf (Grund)"
hjälpmedel: utan
**Vilken graf hör till funktionen?<br>a)&nbsp;$y = 0{,}25x^2$&emsp;&emsp;b)&nbsp;$y = 6x^{-1}$&emsp;&emsp;c)&nbsp;$y = 3x^{1/2}$**

::: figur
<svg viewBox="-19 -300 247 325" width="313" height="412" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="Tre grafer i samma koordinatsystem. A stiger men blir allt flackare och går genom 1, 3 och 4, 6. B stiger allt brantare och går genom 2, 1 och 4, 4. C sjunker och går genom 1, 6 och 2, 3."><line x1="0" y1="0" x2="0" y2="-272" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="34" y1="0" x2="34" y2="-272" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="68" y1="0" x2="68" y2="-272" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="102" y1="0" x2="102" y2="-272" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="136" y1="0" x2="136" y2="-272" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="170" y1="0" x2="170" y2="-272" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="204" y1="0" x2="204" y2="-272" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="0" y1="0" x2="204" y2="0" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="0" y1="-34" x2="204" y2="-34" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="0" y1="-68" x2="204" y2="-68" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="0" y1="-102" x2="204" y2="-102" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="0" y1="-136" x2="204" y2="-136" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="0" y1="-170" x2="204" y2="-170" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="0" y1="-204" x2="204" y2="-204" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="0" y1="-238" x2="204" y2="-238" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="0" y1="-272" x2="204" y2="-272" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="0" y1="0" x2="216" y2="0" stroke="#1f2530" stroke-width="1.6"/><polygon points="224,0 214,-4.5 214,4.5" fill="#1f2530"/><line x1="0" y1="0" x2="0" y2="-284" stroke="#1f2530" stroke-width="1.6"/><polygon points="0,-292 -4.5,-282 4.5,-282" fill="#1f2530"/><text x="224" y="-9" font-size="15" text-anchor="end" fill="#1f2530"><tspan font-style="italic">x</tspan></text><text x="9" y="-285" font-size="15" text-anchor="start" fill="#1f2530"><tspan font-style="italic">y</tspan></text><text x="34" y="18" font-size="14" text-anchor="middle" fill="#1f2530">1</text><text x="68" y="18" font-size="14" text-anchor="middle" fill="#1f2530">2</text><text x="102" y="18" font-size="14" text-anchor="middle" fill="#1f2530">3</text><text x="136" y="18" font-size="14" text-anchor="middle" fill="#1f2530">4</text><text x="170" y="18" font-size="14" text-anchor="middle" fill="#1f2530">5</text><text x="204" y="18" font-size="14" text-anchor="middle" fill="#1f2530">6</text><text x="-7" y="-29.5" font-size="14" text-anchor="end" fill="#1f2530">1</text><text x="-7" y="-63.5" font-size="14" text-anchor="end" fill="#1f2530">2</text><text x="-7" y="-97.5" font-size="14" text-anchor="end" fill="#1f2530">3</text><text x="-7" y="-131.5" font-size="14" text-anchor="end" fill="#1f2530">4</text><text x="-7" y="-165.5" font-size="14" text-anchor="end" fill="#1f2530">5</text><text x="-7" y="-199.5" font-size="14" text-anchor="end" fill="#1f2530">6</text><text x="-7" y="-233.5" font-size="14" text-anchor="end" fill="#1f2530">7</text><text x="-7" y="-267.5" font-size="14" text-anchor="end" fill="#1f2530">8</text><path d="M0,0 L0.02,-2.45 L0.08,-4.9 L0.18,-7.35 L0.31,-9.8 L0.49,-12.25 L0.71,-14.7 L0.96,-17.15 L1.25,-19.6 L1.59,-22.05 L1.96,-24.49 L2.37,-26.94 L2.82,-29.39 L3.31,-31.84 L3.84,-34.29 L4.41,-36.74 L5.02,-39.19 L5.67,-41.64 L6.35,-44.09 L7.08,-46.54 L7.84,-48.99 L8.65,-51.44 L9.49,-53.89 L10.37,-56.34 L11.29,-58.79 L12.25,-61.24 L13.25,-63.69 L14.29,-66.14 L15.37,-68.59 L16.49,-71.04 L17.65,-73.48 L18.84,-75.93 L20.08,-78.38 L21.35,-80.83 L22.67,-83.28 L24.02,-85.73 L25.41,-88.18 L26.84,-90.63 L28.31,-93.08 L29.82,-95.53 L31.37,-97.98 L32.96,-100.43 L34.59,-102.88 L36.25,-105.33 L37.96,-107.78 L39.71,-110.23 L41.49,-112.68 L43.31,-115.13 L45.18,-117.58 L47.08,-120.02 L49.02,-122.47 L51,-124.92 L53.02,-127.37 L55.08,-129.82 L57.18,-132.27 L59.31,-134.72 L61.49,-137.17 L63.71,-139.62 L65.96,-142.07 L68.25,-144.52 L70.59,-146.97 L72.96,-149.42 L75.37,-151.87 L77.82,-154.32 L80.31,-156.77 L82.84,-159.22 L85.41,-161.67 L88.02,-164.12 L90.67,-166.57 L93.35,-169.01 L96.08,-171.46 L98.84,-173.91 L101.65,-176.36 L104.49,-178.81 L107.37,-181.26 L110.29,-183.71 L113.25,-186.16 L116.25,-188.61 L119.29,-191.06 L122.37,-193.51 L125.49,-195.96 L128.65,-198.41 L131.84,-200.86 L135.08,-203.31 L138.35,-205.76 L141.67,-208.21 L145.02,-210.66 L148.41,-213.11 L151.84,-215.56 L155.31,-218 L158.82,-220.45 L162.37,-222.9 L165.96,-225.35 L169.59,-227.8 L173.25,-230.25 L176.96,-232.7 L180.71,-235.15 L184.49,-237.6 L188.31,-240.05 L192.18,-242.5 L196.08,-244.95 L200.02,-247.4 L204,-249.85" fill="none" stroke="#2563c9" stroke-width="2.4" stroke-linejoin="round"/><text x="208.1" y="-244.8" font-size="15" text-anchor="start" fill="#2563c9" font-weight="600">A</text><path d="M0,0 L1.98,-0.03 L3.97,-0.12 L5.95,-0.26 L7.93,-0.46 L9.91,-0.72 L11.9,-1.04 L13.88,-1.42 L15.86,-1.85 L17.85,-2.34 L19.83,-2.89 L21.81,-3.5 L23.79,-4.16 L25.78,-4.89 L27.76,-5.67 L29.74,-6.5 L31.73,-7.4 L33.71,-8.35 L35.69,-9.37 L37.67,-10.44 L39.66,-11.56 L41.64,-12.75 L43.62,-13.99 L45.6,-15.29 L47.59,-16.65 L49.57,-18.07 L51.55,-19.54 L53.54,-21.07 L55.52,-22.66 L57.5,-24.31 L59.48,-26.02 L61.47,-27.78 L63.45,-29.6 L65.43,-31.48 L67.42,-33.42 L69.4,-35.41 L71.38,-37.47 L73.36,-39.58 L75.35,-41.74 L77.33,-43.97 L79.31,-46.25 L81.3,-48.6 L83.28,-50.99 L85.26,-53.45 L87.24,-55.97 L89.23,-58.54 L91.21,-61.17 L93.19,-63.86 L95.18,-66.61 L97.16,-69.41 L99.14,-72.27 L101.12,-75.19 L103.11,-78.17 L105.09,-81.2 L107.07,-84.3 L109.05,-87.45 L111.04,-90.66 L113.02,-93.92 L115,-97.25 L116.99,-100.63 L118.97,-104.07 L120.95,-107.57 L122.93,-111.12 L124.92,-114.74 L126.9,-118.41 L128.88,-122.14 L130.87,-125.93 L132.85,-129.77 L134.83,-133.67 L136.81,-137.63 L138.8,-141.65 L140.78,-145.73 L142.76,-149.86 L144.75,-154.05 L146.73,-158.3 L148.71,-162.61 L150.69,-166.98 L152.68,-171.4 L154.66,-175.88 L156.64,-180.42 L158.63,-185.01 L160.61,-189.67 L162.59,-194.38 L164.57,-199.15 L166.56,-203.98 L168.54,-208.86 L170.52,-213.81 L172.5,-218.81 L174.49,-223.87 L176.47,-228.98 L178.45,-234.16 L180.44,-239.39 L182.42,-244.68 L184.4,-250.03 L186.38,-255.44 L188.37,-260.9 L190.35,-266.42 L192.33,-272" fill="none" stroke="#b3261e" stroke-width="2.4" stroke-linejoin="round"/><text x="194.5" y="-273.7" font-size="15" text-anchor="start" fill="#b3261e" font-weight="600">B</text><path d="M25.5,-272 L27.48,-252.37 L29.47,-235.38 L31.45,-220.54 L33.43,-207.46 L35.42,-195.84 L37.4,-185.45 L39.38,-176.12 L41.37,-167.67 L43.35,-160 L45.33,-153 L47.32,-146.59 L49.3,-140.69 L51.28,-135.25 L53.27,-130.21 L55.25,-125.54 L57.23,-121.19 L59.22,-117.13 L61.2,-113.33 L63.18,-109.78 L65.17,-106.43 L67.15,-103.29 L69.13,-100.33 L71.12,-97.53 L73.1,-94.88 L75.08,-92.38 L77.07,-90 L79.05,-87.74 L81.03,-85.59 L83.02,-83.55 L85,-81.6 L86.98,-79.74 L88.97,-77.96 L90.95,-76.26 L92.93,-74.63 L94.92,-73.07 L96.9,-71.58 L98.88,-70.14 L100.87,-68.76 L102.85,-67.44 L104.83,-66.16 L106.82,-64.93 L108.8,-63.75 L110.78,-62.61 L112.77,-61.51 L114.75,-60.44 L116.73,-59.42 L118.72,-58.42 L120.7,-57.46 L122.68,-56.54 L124.67,-55.64 L126.65,-54.77 L128.63,-53.92 L130.62,-53.1 L132.6,-52.31 L134.58,-51.54 L136.57,-50.79 L138.55,-50.06 L140.53,-49.35 L142.52,-48.67 L144.5,-48 L146.48,-47.35 L148.47,-46.72 L150.45,-46.1 L152.43,-45.5 L154.42,-44.92 L156.4,-44.35 L158.38,-43.79 L160.37,-43.25 L162.35,-42.72 L164.33,-42.21 L166.32,-41.7 L168.3,-41.21 L170.28,-40.73 L172.27,-40.26 L174.25,-39.8 L176.23,-39.36 L178.22,-38.92 L180.2,-38.49 L182.18,-38.07 L184.17,-37.66 L186.15,-37.26 L188.13,-36.87 L190.12,-36.48 L192.1,-36.11 L194.08,-35.74 L196.07,-35.38 L198.05,-35.02 L200.03,-34.67 L202.02,-34.33 L204,-34" fill="none" stroke="#1f7a4d" stroke-width="2.4" stroke-linejoin="round"/><text x="208.1" y="-29.9" font-size="15" text-anchor="start" fill="#1f7a4d" font-weight="600">C</text></svg>
:::

::: handskrift
typ: ma2a-potpara
:::

::: textlosning
**a)** Exponenten 2 är större än 1, så grafen stiger allt brantare. Det gör graf B.

Kontroll med $x = 4$: $0{,}25 \cdot 4^2 = 0{,}25 \cdot 16 = 4$. Graf B går genom $(4, 4)$.

**Svar:** Graf B

**b)** Exponenten $-1$ är negativ, så grafen sjunker. Det gör graf C.

Kontroll med $x = 2$: $6 \cdot 2^{-1} = \dfrac{6}{2} = 3$. Graf C går genom $(2, 3)$.

**Svar:** Graf C

**c)** Exponenten $1/2$ är mellan 0 och 1, så grafen stiger men blir allt flackare. Det gör graf A.

Kontroll med $x = 4$: $3 \cdot \sqrt{4} = 3 \cdot 2 = 6$. Graf A går genom $(4, 6)$.

**Svar:** Graf A
:::
:::

## Skriv om med $C$ och $a$

Ibland är en potensfunktion skriven med ett bråk eller en rot. Skriv om den som i förra
avsnittet, så ser du $C$ och $a$.

::: exempel "Exempel 3 — Skriv om en funktion (Mellan)"
hjälpmedel: utan
**Skriv på formen $y = C \cdot x^a$.<br>a)&nbsp;$y = \dfrac{x^2}{5}$&emsp;&emsp;b)&nbsp;$y = \dfrac{4}{\sqrt{x}}$**

::: handskrift
typ: ma2a-potskrivom
:::

::: textlosning
**a)** Att dela med 5 är samma sak som att multiplicera med $\dfrac{1}{5}$:

$$
y = \dfrac{1}{5} \cdot x^2
$$

$$
y = 0{,}2x^2
$$

**Svar:** $y = 0{,}2x^2$

**b)** Vi skriver först roten som en potens:

$$
y = \dfrac{4}{x^{1/2}}
$$

1 delat med en potens ger en negativ exponent. Talet 4 står kvar:

$$
y = 4x^{-1/2}
$$

**Svar:** $y = 4x^{-1/2}$
:::
:::

## Bestäm $C$ med en punkt på grafen

Ligger en punkt på grafen stämmer funktionen när du sätter in punktens $x$ och $y$. Då kan du
räkna ut $C$.

::: exempel "Exempel 4 — Läs av en punkt (Mellan)"
hjälpmedel: utan
**Figuren visar grafen till $y = C \cdot x^2$.<br>a)&nbsp;Bestäm $C$ med hjälp av punkten P.&emsp;&emsp;b)&nbsp;Beräkna $y$ när $x = 6$.**

::: figur
<svg viewBox="-27 -252 213 277" width="270" height="351" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="Grafen till y = C gånger x i kvadrat. Den går genom punkten P, som ligger i ett hörn i rutnätet."><line x1="0" y1="0" x2="0" y2="-224" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="54" y1="0" x2="54" y2="-224" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="108" y1="0" x2="108" y2="-224" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="162" y1="0" x2="162" y2="-224" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="0" y1="0" x2="162" y2="0" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="0" y1="-32" x2="162" y2="-32" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="0" y1="-64" x2="162" y2="-64" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="0" y1="-96" x2="162" y2="-96" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="0" y1="-128" x2="162" y2="-128" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="0" y1="-160" x2="162" y2="-160" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="0" y1="-192" x2="162" y2="-192" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="0" y1="-224" x2="162" y2="-224" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="0" y1="0" x2="174" y2="0" stroke="#1f2530" stroke-width="1.6"/><polygon points="182,0 172,-4.5 172,4.5" fill="#1f2530"/><line x1="0" y1="0" x2="0" y2="-236" stroke="#1f2530" stroke-width="1.6"/><polygon points="0,-244 -4.5,-234 4.5,-234" fill="#1f2530"/><text x="182" y="-9" font-size="15" text-anchor="end" fill="#1f2530"><tspan font-style="italic">x</tspan></text><text x="9" y="-237" font-size="15" text-anchor="start" fill="#1f2530"><tspan font-style="italic">y</tspan></text><text x="54" y="18" font-size="14" text-anchor="middle" fill="#1f2530">1</text><text x="108" y="18" font-size="14" text-anchor="middle" fill="#1f2530">2</text><text x="162" y="18" font-size="14" text-anchor="middle" fill="#1f2530">3</text><text x="-7" y="-27.5" font-size="14" text-anchor="end" fill="#1f2530">2</text><text x="-7" y="-59.5" font-size="14" text-anchor="end" fill="#1f2530">4</text><text x="-7" y="-91.5" font-size="14" text-anchor="end" fill="#1f2530">6</text><text x="-7" y="-123.5" font-size="14" text-anchor="end" fill="#1f2530">8</text><text x="-7" y="-155.5" font-size="14" text-anchor="end" fill="#1f2530">10</text><text x="-7" y="-187.5" font-size="14" text-anchor="end" fill="#1f2530">12</text><text x="-7" y="-219.5" font-size="14" text-anchor="end" fill="#1f2530">14</text><path d="M0,0 L2,-0.03 L4,-0.13 L6,-0.3 L8,-0.53 L10,-0.82 L12,-1.19 L14,-1.61 L16,-2.11 L18,-2.67 L20,-3.29 L22,-3.98 L24,-4.74 L26,-5.56 L28,-6.45 L30,-7.41 L32,-8.43 L34,-9.51 L36,-10.67 L38,-11.88 L40,-13.17 L42,-14.52 L44,-15.93 L46,-17.42 L48,-18.96 L50,-20.58 L52,-22.26 L54,-24 L56,-25.81 L58,-27.69 L60,-29.63 L62,-31.64 L64,-33.71 L66,-35.85 L68,-38.06 L70,-40.33 L72,-42.67 L74,-45.07 L76,-47.54 L78,-50.07 L80,-52.67 L82,-55.34 L84,-58.07 L86,-60.87 L88,-63.74 L90,-66.67 L92,-69.66 L94,-72.72 L96,-75.85 L98,-79.05 L100,-82.3 L102,-85.63 L104,-89.02 L106,-92.48 L108,-96 L110,-99.59 L112,-103.24 L114,-106.96 L116,-110.75 L118,-114.6 L120,-118.52 L122,-122.5 L124,-126.55 L126,-130.67 L128,-134.85 L130,-139.09 L132,-143.41 L134,-147.79 L136,-152.23 L138,-156.74 L140,-161.32 L142,-165.96 L144,-170.67 L146,-175.44 L148,-180.28 L150,-185.19 L152,-190.16 L154,-195.19 L156,-200.3 L158,-205.47 L160,-210.7 L162,-216" fill="none" stroke="#2563c9" stroke-width="2.4" stroke-linejoin="round"/><circle cx="108" cy="-96" r="4" fill="#1f2530"/><text x="117" y="-82" font-size="14" text-anchor="start" fill="#1f2530">P</text></svg>
:::

::: handskrift
typ: ma2a-potC
:::

::: textlosning
**a)** Punkten P är $(2, 6)$. Vi sätter in $x = 2$ och $y = 6$ i $y = C \cdot x^2$:

$$
6 = C \cdot 2^2
$$

$$
6 = 4C
$$

Vi dividerar båda led med 4:

$$
\dfrac{6}{\mathbf{4}} = \dfrac{4C}{\mathbf{4}}
$$

$$
1{,}5 = C
$$

**Svar:** $C = 1{,}5$

**b)** Nu vet vi att $y = 1{,}5x^2$. Vi sätter in $x = 6$:

$$
y = 1{,}5 \cdot 6^2
$$

$$
y = 1{,}5 \cdot 36 = 54
$$

**Svar:** $y = 54$
:::
:::

## Vad händer när $x$ blir dubbelt så stort?

Lådan i början av avsnittet rymde 8 gånger så mycket när kanten blev dubbelt så lång. Det beror
på exponenten: $2^3 = 8$. Det gäller vilken kant man än börjar med.

::: exempel "Exempel 5 — Dubbelt så stort (Mellan)"
hjälpmedel: räknare
::: variant standard
**Massan $m$ gram hos en fisk kan uppskattas med formeln $m = 0{,}012 \cdot L^3$, där $L$ cm är fiskens längd.<br>a) Hur mycket väger en fisk som är 30 cm lång?<br>b) Hur många gånger så mycket väger en fisk som är dubbelt så lång?**

::: handskrift
typ: ma2a-potdubbel
variant: standard
:::

::: textlosning
**a)** Vi sätter in $L = 30$ i formeln:

$$
m = 0{,}012 \cdot 30^3
$$

$$
m = 324
$$

**Svar:** 324 g

**b)** Vi byter ut $L$ mot $2L$, som är dubbelt så stort:

$$
m = 0{,}012 \cdot (2L)^3
$$

Både 2 och $L$ ska upphöjas till 3:

$$
m = 0{,}012 \cdot 2^3 \cdot L^3
$$

Vi räknar ut $2^3 = 8$ och skriver det först:

$$
m = 8 \cdot 0{,}012 \cdot L^3
$$

Det är den första formeln gånger 8.

**Svar:** 8 gånger så mycket
:::
:::

::: variant barn
**En förskola köper mjuka byggkuber av skumplast. Massan $m$ gram hos en kub är $m = 25 \cdot s^3$, där $s$ dm är kubens kant.<br>a) Hur mycket väger en kub med kanten 4 dm?<br>b) Hur många gånger så mycket väger en kub med dubbelt så lång kant?**

::: handskrift
typ: ma2a-potdubbel
variant: barn
:::

::: textlosning
**a)** Vi sätter in $s = 4$ i formeln:

$$
m = 25 \cdot 4^3
$$

$$
m = 1\,600
$$

**Svar:** 1 600 g

**b)** Vi byter ut $s$ mot $2s$, som är dubbelt så stort:

$$
m = 25 \cdot (2s)^3
$$

Både 2 och $s$ ska upphöjas till 3:

$$
m = 25 \cdot 2^3 \cdot s^3
$$

Vi räknar ut $2^3 = 8$ och skriver det först:

$$
m = 8 \cdot 25 \cdot s^3
$$

Det är den första formeln gånger 8.

**Svar:** 8 gånger så mycket
:::
:::

::: variant bygg
**En kvadratisk betongpelare är 3 m hög. Massan $m$ kg är $m = 72 \cdot s^2$, där $s$ dm är pelarens bredd.<br>a) Hur mycket väger en pelare som är 3 dm bred?<br>b) Hur många gånger så mycket väger en pelare som är dubbelt så bred och lika hög?**

::: handskrift
typ: ma2a-potdubbel
variant: bygg
:::

::: textlosning
**a)** Vi sätter in $s = 3$ i formeln:

$$
m = 72 \cdot 3^2
$$

$$
m = 648
$$

**Svar:** 648 kg

**b)** Vi byter ut $s$ mot $2s$, som är dubbelt så stort:

$$
m = 72 \cdot (2s)^2
$$

Både 2 och $s$ ska upphöjas till 2:

$$
m = 72 \cdot 2^2 \cdot s^2
$$

Vi räknar ut $2^2 = 4$ och skriver det först:

$$
m = 4 \cdot 72 \cdot s^2
$$

Det är den första formeln gånger 4.

**Svar:** 4 gånger så mycket
:::
:::

::: variant el
**En förlängningssladd har resistansen 0,5 ohm. Värmeeffekten $P$ watt i sladden är $P = 0{,}5 \cdot I^2$, där $I$ ampere är strömmen.<br>a) Hur stor är värmeeffekten när strömmen är 12 A?<br>b) Hur många gånger så stor blir värmeeffekten när strömmen är dubbelt så stor?**

::: handskrift
typ: ma2a-potdubbel
variant: el
:::

::: textlosning
**a)** Vi sätter in $I = 12$ i formeln:

$$
P = 0{,}5 \cdot 12^2
$$

$$
P = 72
$$

**Svar:** 72 W

**b)** Vi byter ut $I$ mot $2I$, som är dubbelt så stort:

$$
P = 0{,}5 \cdot (2I)^2
$$

Både 2 och $I$ ska upphöjas till 2:

$$
P = 0{,}5 \cdot 2^2 \cdot I^2
$$

Vi räknar ut $2^2 = 4$ och skriver det först:

$$
P = 4 \cdot 0{,}5 \cdot I^2
$$

Det är den första formeln gånger 4.

**Svar:** 4 gånger så stor
:::
:::

::: variant fordon
**En bils bromssträcka på torr asfalt är ungefär $s = 0{,}006 \cdot v^2$ meter, där $v$ km/h är farten.<br>a) Hur lång är bromssträckan när farten är 50 km/h?<br>b) Hur många gånger så lång blir bromssträckan när farten är dubbelt så hög?**

::: handskrift
typ: ma2a-potdubbel
variant: fordon
:::

::: textlosning
**a)** Vi sätter in $v = 50$ i formeln:

$$
s = 0{,}006 \cdot 50^2
$$

$$
s = 15
$$

**Svar:** 15 m

**b)** Vi byter ut $v$ mot $2v$, som är dubbelt så stort:

$$
s = 0{,}006 \cdot (2v)^2
$$

Både 2 och $v$ ska upphöjas till 2:

$$
s = 0{,}006 \cdot 2^2 \cdot v^2
$$

Vi räknar ut $2^2 = 4$ och skriver det först:

$$
s = 4 \cdot 0{,}006 \cdot v^2
$$

Det är den första formeln gånger 4.

**Svar:** 4 gånger så lång
:::
:::

::: variant frisor
**En salong ska köpa runda speglar. Massan $m$ kg hos en spegel är ungefär $m = 0{,}1 \cdot d^2$, där $d$ dm är diametern.<br>a) Hur mycket väger en spegel med diametern 6 dm?<br>b) Hur många gånger så mycket väger en spegel med dubbelt så stor diameter?**

::: handskrift
typ: ma2a-potdubbel
variant: frisor
:::

::: textlosning
**a)** Vi sätter in $d = 6$ i formeln:

$$
m = 0{,}1 \cdot 6^2
$$

$$
m = 3{,}6
$$

**Svar:** 3,6 kg

**b)** Vi byter ut $d$ mot $2d$, som är dubbelt så stort:

$$
m = 0{,}1 \cdot (2d)^2
$$

Både 2 och $d$ ska upphöjas till 2:

$$
m = 0{,}1 \cdot 2^2 \cdot d^2
$$

Vi räknar ut $2^2 = 4$ och skriver det först:

$$
m = 4 \cdot 0{,}1 \cdot d^2
$$

Det är den första formeln gånger 4.

**Svar:** 4 gånger så mycket
:::
:::

::: variant handel
**En butik slår in presenter i askar som är kuber. Askens sidor har tillsammans arean $A = 6 \cdot s^2$ cm², där $s$ cm är askens kant.<br>a) Hur stor är arean när kanten är 15 cm?<br>b) Hur många gånger så stor blir arean när kanten är dubbelt så lång?**

::: handskrift
typ: ma2a-potdubbel
variant: handel
:::

::: textlosning
**a)** Vi sätter in $s = 15$ i formeln:

$$
A = 6 \cdot 15^2
$$

$$
A = 1\,350
$$

**Svar:** 1 350 cm²

**b)** Vi byter ut $s$ mot $2s$, som är dubbelt så stort:

$$
A = 6 \cdot (2s)^2
$$

Både 2 och $s$ ska upphöjas till 2:

$$
A = 6 \cdot 2^2 \cdot s^2
$$

Vi räknar ut $2^2 = 4$ och skriver det först:

$$
A = 4 \cdot 6 \cdot s^2
$$

Det är den första formeln gånger 4.

**Svar:** 4 gånger så stor
:::
:::

::: variant hotell
**Ett hotell skickar runda dukar till tvätt. Massan $m$ kg hos en duk är ungefär $m = 0{,}2 \cdot d^2$, där $d$ m är diametern.<br>a) Hur mycket väger en duk med diametern 3 m?<br>b) Hur många gånger så mycket väger en duk med dubbelt så stor diameter?**

::: handskrift
typ: ma2a-potdubbel
variant: hotell
:::

::: textlosning
**a)** Vi sätter in $d = 3$ i formeln:

$$
m = 0{,}2 \cdot 3^2
$$

$$
m = 1{,}8
$$

**Svar:** 1,8 kg

**b)** Vi byter ut $d$ mot $2d$, som är dubbelt så stort:

$$
m = 0{,}2 \cdot (2d)^2
$$

Både 2 och $d$ ska upphöjas till 2:

$$
m = 0{,}2 \cdot 2^2 \cdot d^2
$$

Vi räknar ut $2^2 = 4$ och skriver det först:

$$
m = 4 \cdot 0{,}2 \cdot d^2
$$

Det är den första formeln gånger 4.

**Svar:** 4 gånger så mycket
:::
:::

::: variant industri
**En verkstad sågar till kuber av stål. Massan $m$ gram hos en kub är $m = 7{,}8 \cdot s^3$, där $s$ cm är kubens kant.<br>a) Hur mycket väger en kub med kanten 5 cm?<br>b) Hur många gånger så mycket väger en kub med dubbelt så lång kant?**

::: handskrift
typ: ma2a-potdubbel
variant: industri
:::

::: textlosning
**a)** Vi sätter in $s = 5$ i formeln:

$$
m = 7{,}8 \cdot 5^3
$$

$$
m = 975
$$

**Svar:** 975 g

**b)** Vi byter ut $s$ mot $2s$, som är dubbelt så stort:

$$
m = 7{,}8 \cdot (2s)^3
$$

Både 2 och $s$ ska upphöjas till 3:

$$
m = 7{,}8 \cdot 2^3 \cdot s^3
$$

Vi räknar ut $2^3 = 8$ och skriver det först:

$$
m = 8 \cdot 7{,}8 \cdot s^3
$$

Det är den första formeln gånger 8.

**Svar:** 8 gånger så mycket
:::
:::

::: variant natur
**En nyfälld granstock är 5 m lång. Massan $m$ kg är ungefär $m = 0{,}35 \cdot d^2$, där $d$ cm är stockens diameter.<br>a) Hur mycket väger en stock med diametern 30 cm?<br>b) Hur många gånger så mycket väger en lika lång stock med dubbelt så stor diameter?**

::: handskrift
typ: ma2a-potdubbel
variant: natur
:::

::: textlosning
**a)** Vi sätter in $d = 30$ i formeln:

$$
m = 0{,}35 \cdot 30^2
$$

$$
m = 315
$$

**Svar:** 315 kg

**b)** Vi byter ut $d$ mot $2d$, som är dubbelt så stort:

$$
m = 0{,}35 \cdot (2d)^2
$$

Både 2 och $d$ ska upphöjas till 2:

$$
m = 0{,}35 \cdot 2^2 \cdot d^2
$$

Vi räknar ut $2^2 = 4$ och skriver det först:

$$
m = 4 \cdot 0{,}35 \cdot d^2
$$

Det är den första formeln gånger 4.

**Svar:** 4 gånger så mycket
:::
:::

::: variant restaurang
**En pizzeria gör pizzor i olika storlekar men med lika tjock botten. Degen till en pizza väger $m = 0{,}3 \cdot d^2$ gram, där $d$ cm är diametern.<br>a) Hur mycket väger degen till en barnpizza med diametern 20 cm?<br>b) Hur många gånger så mycket väger degen till en pizza med dubbelt så stor diameter?**

::: handskrift
typ: ma2a-potdubbel
variant: restaurang
:::

::: textlosning
**a)** Vi sätter in $d = 20$ i formeln:

$$
m = 0{,}3 \cdot 20^2
$$

$$
m = 120
$$

**Svar:** 120 g

**b)** Vi byter ut $d$ mot $2d$, som är dubbelt så stort:

$$
m = 0{,}3 \cdot (2d)^2
$$

Både 2 och $d$ ska upphöjas till 2:

$$
m = 0{,}3 \cdot 2^2 \cdot d^2
$$

Vi räknar ut $2^2 = 4$ och skriver det först:

$$
m = 4 \cdot 0{,}3 \cdot d^2
$$

Det är den första formeln gånger 4.

**Svar:** 4 gånger så mycket
:::
:::

::: variant vvs
**Ett rör är 10 m långt. Det rymmer ungefär $V = 0{,}8 \cdot d^2$ liter vatten, där $d$ cm är rörets inre diameter.<br>a) Hur mycket vatten rymmer röret när diametern är 5 cm?<br>b) Hur många gånger så mycket vatten rymmer ett lika långt rör med dubbelt så stor diameter?**

::: handskrift
typ: ma2a-potdubbel
variant: vvs
:::

::: textlosning
**a)** Vi sätter in $d = 5$ i formeln:

$$
V = 0{,}8 \cdot 5^2
$$

$$
V = 20
$$

**Svar:** 20 liter

**b)** Vi byter ut $d$ mot $2d$, som är dubbelt så stort:

$$
V = 0{,}8 \cdot (2d)^2
$$

Både 2 och $d$ ska upphöjas till 2:

$$
V = 0{,}8 \cdot 2^2 \cdot d^2
$$

Vi räknar ut $2^2 = 4$ och skriver det först:

$$
V = 4 \cdot 0{,}8 \cdot d^2
$$

Det är den första formeln gånger 4.

**Svar:** 4 gånger så mycket
:::
:::

::: variant vard
**Ett kvadratiskt skumförband kan suga upp ungefär $V = 0{,}9 \cdot s^2$ ml vätska, där $s$ cm är förbandets sida.<br>a) Hur mycket vätska kan ett förband med sidan 10 cm suga upp?<br>b) Hur många gånger så mycket vätska kan ett förband med dubbelt så lång sida suga upp?**

::: handskrift
typ: ma2a-potdubbel
variant: vard
:::

::: textlosning
**a)** Vi sätter in $s = 10$ i formeln:

$$
V = 0{,}9 \cdot 10^2
$$

$$
V = 90
$$

**Svar:** 90 ml

**b)** Vi byter ut $s$ mot $2s$, som är dubbelt så stort:

$$
V = 0{,}9 \cdot (2s)^2
$$

Både 2 och $s$ ska upphöjas till 2:

$$
V = 0{,}9 \cdot 2^2 \cdot s^2
$$

Vi räknar ut $2^2 = 4$ och skriver det först:

$$
V = 4 \cdot 0{,}9 \cdot s^2
$$

Det är den första formeln gånger 4.

**Svar:** 4 gånger så mycket
:::
:::
:::

::: tips "Titta på exponenten"
- När $x$ blir dubbelt så stort multipliceras $y$ med $2^a$.
- När $x$ blir tre gånger så stort multipliceras $y$ med $3^a$.

Talet $C$ spelar ingen roll.
:::

## När både $C$ och $a$ är okända

Då behövs två punkter. Är den ena punkten där $x = 1$ ger den $C$ direkt.

::: exempel "Exempel 6 — Bestäm $C$ och $a$ (Avancerad)"
hjälpmedel: utan
**Grafen till $y = C \cdot x^a$ går genom punkterna $(1, 4)$ och $(3, 108)$. Bestäm $C$ och $a$.**

::: handskrift
typ: ma2a-potCa
:::

::: textlosning
Vi sätter in $x = 1$ och $y = 4$. Talet 1 upphöjt till $a$ är 1:

$$
4 = C \cdot 1^a
$$

$$
4 = C
$$

Nu vet vi att $y = 4 \cdot x^a$. Vi sätter in $x = 3$ och $y = 108$:

$$
108 = 4 \cdot 3^a
$$

Vi dividerar båda led med 4:

$$
\dfrac{108}{\mathbf{4}} = \dfrac{4 \cdot 3^a}{\mathbf{4}}
$$

$$
27 = 3^a
$$

Vi skriver 27 som en potens med basen 3:

$$
3^3 = 3^a
$$

Basen är 3 i båda leden, så exponenterna är lika. Alltså är $a = 3$.

Kontroll: $4 \cdot 3^3 = 4 \cdot 27 = 108$.

**Svar:** $C = 4$ och $a = 3$
:::
:::

::: sammanfattning "Sammanfattning"
::: sampunkt "Potensfunktion"
- $y = C \cdot x^a$
- $x$ står i basen, $a$ är ett bestämt tal.
- Upphöj först $x$. Multiplicera sedan med $C$.
:::

::: sampunkt "Grafen för positiva *x*"
- $a$ större än 1: stiger allt brantare.
- $a = 1$: rät linje genom origo.
- $a$ mellan 0 och 1: stiger, allt flackare.
- $a$ negativ: sjunker mot *x*-axeln.
- Går genom $(1, C)$.
:::

::: sampunkt "Bestäm konstanterna"
- Sätt in punktens $x$ och $y$ i formeln.
- Punkten där $x = 1$ ger $C$ direkt.
- $a$: samma bas i båda led.
:::

::: sampunkt "Skriv om och jämför"
- $\dfrac{4}{\sqrt{x}} = 4x^{-1/2}$
- Dubbelt så stort $x$: multiplicera $y$ med $2^a$.
:::
:::
