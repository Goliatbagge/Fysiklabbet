---
id: ma3c-4.5
title: Andraderivatan och lokala extrempunkter
course: Matematik fortsättning nivå 1c
chapter: Kurvor och extremvärden
chapterNumber: 4
section: '4.5'
---

# Andraderivatan och lokala extrempunkter

Lösningarna till ekvationen $f'(x) = 0$ visar var grafen har vågrät tangent. Men är
det en maximipunkt eller en minimipunkt? Hittills har vi använt en teckentabell
för att avgöra det. Ofta går det snabbare med **andraderivatan**.

Vid en maximipunkt böjer sig kurvan nedåt, som en sur mun, och vid en minimipunkt
böjer den sig uppåt, som en glad mun.

::: figur
<svg viewBox="38 8 224 172" width="297" height="228" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="En kurva med en maximipunkt och en minimipunkt. I maximipunkten är tangenten vågrät och andraderivatan negativ. I minimipunkten är tangenten vågrät och andraderivatan positiv."><polyline points="43.4,156.1 45.9,144.5 48.4,133.7 50.8,123.6 53.3,114.1 55.8,105.3 58.3,97.1 60.8,89.6 63.2,82.6 65.7,76.3 68.2,70.5 70.7,65.3 73.1,60.7 75.6,56.5 78.1,52.9 80.6,49.7 83.1,47.1 85.5,44.8 88,43.1 90.5,41.7 93,40.7 95.5,40.2 97.9,40 100.4,40.2 102.9,40.7 105.4,41.5 107.9,42.6 110.3,44 112.8,45.7 115.3,47.7 117.8,49.8 120.3,52.2 122.7,54.8 125.2,57.6 127.7,60.6 130.2,63.7 132.6,66.9 135.1,70.3 137.6,73.8 140.1,77.3 142.6,80.9 145,84.6 147.5,88.3 150,92" fill="none" stroke="#2563c9" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/><polyline points="150,92 152.5,95.7 155,99.4 157.4,103.1 159.9,106.7 162.4,110.2 164.9,113.7 167.4,117.1 169.8,120.3 172.3,123.4 174.8,126.4 177.3,129.2 179.7,131.8 182.2,134.2 184.7,136.3 187.2,138.3 189.7,140 192.1,141.4 194.6,142.5 197.1,143.3 199.6,143.8 202.1,144 204.5,143.8 207,143.3 209.5,142.3 212,140.9 214.5,139.2 216.9,136.9 219.4,134.3 221.9,131.1 224.4,127.5 226.9,123.3 229.3,118.7 231.8,113.5 234.3,107.7 236.8,101.4 239.2,94.4 241.7,86.9 244.2,78.7 246.7,69.9 249.2,60.4 251.6,50.3 254.1,39.5 256.6,27.9" fill="none" stroke="#c8324a" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/><line x1="62" y1="40" x2="134" y2="40" stroke="#1f2530" stroke-width="1.8"/><line x1="166" y1="144" x2="238" y2="144" stroke="#1f2530" stroke-width="1.8"/><circle cx="98" cy="40" r="4" fill="#1f2530"/><circle cx="202" cy="144" r="4" fill="#1f2530"/><text x="98" y="24" text-anchor="middle" font-size="15" fill="#1f2530">Maximipunkt</text><text x="100" y="122" text-anchor="middle" font-size="15" fill="#2563c9"><tspan font-style="italic">f</tspan> ″(<tspan font-style="italic">a</tspan>) &lt; 0</text><text x="202" y="170" text-anchor="middle" font-size="15" fill="#1f2530">Minimipunkt</text><text x="201" y="74" text-anchor="middle" font-size="15" fill="#c8324a"><tspan font-style="italic">f</tspan> ″(<tspan font-style="italic">a</tspan>) &gt; 0</text></svg>
:::

Har kurvan en vågrät tangent där $x = a$ räcker det alltså att ta reda på om
$f''(a)$ är positiv eller negativ.

::: tips "Karaktären ur andraderivatan"
Om $f'(a) = 0$ gäller:

- $f''(a) < 0$: grafen har en lokal **maximipunkt** där $x = a$.
- $f''(a) > 0$: grafen har en lokal **minimipunkt** där $x = a$.
- $f''(a) = 0$: andraderivatan ger inget besked. Gör en teckentabell för
  $f'(x)$.
:::

::: tips "Så gör du"
1. Derivera och lös ekvationen $f'(x) = 0$.
2. Derivera en gång till och sätt in varje lösning i $f''(x)$. Tecknet ger
   karaktären.
3. Sätt in lösningarna i funktionen $f(x)$ för att få $y$-koordinaterna.
:::

::: exempel "Exempel 1 — Maximipunkt eller minimipunkt? (Mellan)"
hjälpmedel: utan
**Funktionen $f(x) = \dfrac{x^3}{3} - 9x$ är given. Bestäm koordinaterna för grafens
lokala extrempunkter och avgör deras karaktär med hjälp av andraderivatan.**

::: handskrift
typ: andraderivatametoden
:::

::: textlosning
Vi deriverar funktionen.

$$
f'(x) = \frac{3x^2}{3} - 9 = x^2 - 9
$$

Sedan söker vi derivatans nollställen.

$$
\begin{aligned}
x^2 - 9 &= 0 \\
x^2 &= 9 \\
x &= \pm\sqrt{9} \\
x &= \pm 3
\end{aligned}
$$

Vi deriverar en gång till och sätter in $x = -3$ och $x = 3$ i andraderivatan.

$$
\begin{aligned}
f''(x) &= 2x \\
f''(-3) &= 2 \cdot (-3) = -6 < 0 \\
f''(3) &= 2 \cdot 3 = 6 > 0
\end{aligned}
$$

Där $x = -3$ är andraderivatan negativ, så där finns en maximipunkt. Där $x = 3$ är
den positiv, så där finns en minimipunkt.

Vi får $y$-koordinaterna genom att sätta in $x$-värdena i funktionen
$f(x) = \dfrac{x^3}{3} - 9x$.

$$
\begin{aligned}
f(-3) &= \frac{(-3)^3}{3} - 9 \cdot (-3) \\
&= -9 + 27 = 18 \\
f(3) &= \frac{3^3}{3} - 9 \cdot 3 \\
&= 9 - 27 = -18
\end{aligned}
$$

**Svar:** $(-3, 18)$ är en lokal maximipunkt och $(3, -18)$ är en lokal
minimipunkt.
:::
:::

## När andraderivatan är noll

Är både $f'(a) = 0$ och $f''(a) = 0$ kan punkten vara en terrasspunkt, en
minimipunkt eller en maximipunkt. De tre graferna i figuren har alla $f'(0) = 0$
och $f''(0) = 0$, men de ser olika ut kring origo.

::: figur
<svg class="dia-bred" viewBox="4 0 412 172" width="512" height="214" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="Graferna till y lika med x upphöjt till 3, x upphöjt till 4 och minus x upphöjt till 4. I origo har den första en terrasspunkt, den andra en minimipunkt och den tredje en maximipunkt."><line x1="14" y1="68" x2="122" y2="68" stroke="#1f2530" stroke-width="1.5"/><polygon points="130,68 121,63.5 121,72.5" fill="#1f2530"/><line x1="70" y1="124" x2="70" y2="14" stroke="#1f2530" stroke-width="1.5"/><polygon points="70,6 65.5,15 74.5,15" fill="#1f2530"/><polyline points="26,121.2 28.4,112.9 30.9,105.4 33.3,98.8 35.8,93 38.2,88.1 40.7,83.8 43.1,80.2 45.6,77.1 48,74.7 50.4,72.7 52.9,71.1 55.3,70 57.8,69.1 60.2,68.6 62.7,68.2 65.1,68.1 67.6,68 70,68 72.4,68 74.9,67.9 77.3,67.8 79.8,67.4 82.2,66.9 84.7,66 87.1,64.9 89.6,63.3 92,61.3 94.4,58.9 96.9,55.8 99.3,52.2 101.8,47.9 104.2,43 106.7,37.2 109.1,30.6 111.6,23.1 114,14.8" fill="none" stroke="#2563c9" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/><circle cx="70" cy="68" r="4" fill="#1f2530"/><text x="126" y="86" text-anchor="middle" font-size="16" fill="#1f2530"><tspan font-style="italic">x</tspan></text><text x="82" y="16" text-anchor="middle" font-size="16" fill="#1f2530"><tspan font-style="italic">y</tspan></text><text x="70" y="146" text-anchor="middle" font-size="16" fill="#2563c9"><tspan font-style="italic">y</tspan> = <tspan font-style="italic">x</tspan><tspan dy="-6" font-size="11">3</tspan></text><text x="70" y="166" text-anchor="middle" font-size="15" fill="#1f2530">terrasspunkt</text><line x1="150" y1="68" x2="258" y2="68" stroke="#1f2530" stroke-width="1.5"/><polygon points="266,68 257,63.5 257,72.5" fill="#1f2530"/><line x1="206" y1="124" x2="206" y2="14" stroke="#1f2530" stroke-width="1.5"/><polygon points="206,6 201.5,15 210.5,15" fill="#1f2530"/><polyline points="162,9.4 164.4,21.4 166.9,31.4 169.3,39.8 171.8,46.6 174.2,52.1 176.7,56.4 179.1,59.8 181.6,62.4 184,64.3 186.4,65.7 188.9,66.7 191.3,67.3 193.8,67.7 196.2,67.9 198.7,68 201.1,68 203.6,68 206,68 208.4,68 210.9,68 213.3,68 215.8,67.9 218.2,67.7 220.7,67.3 223.1,66.7 225.6,65.7 228,64.3 230.4,62.4 232.9,59.8 235.3,56.4 237.8,52.1 240.2,46.6 242.7,39.8 245.1,31.4 247.6,21.4 250,9.4" fill="none" stroke="#2563c9" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/><circle cx="206" cy="68" r="4" fill="#1f2530"/><text x="262" y="86" text-anchor="middle" font-size="16" fill="#1f2530"><tspan font-style="italic">x</tspan></text><text x="218" y="16" text-anchor="middle" font-size="16" fill="#1f2530"><tspan font-style="italic">y</tspan></text><text x="206" y="146" text-anchor="middle" font-size="16" fill="#2563c9"><tspan font-style="italic">y</tspan> = <tspan font-style="italic">x</tspan><tspan dy="-6" font-size="11">4</tspan></text><text x="206" y="166" text-anchor="middle" font-size="15" fill="#1f2530">minimipunkt</text><line x1="288" y1="68" x2="396" y2="68" stroke="#1f2530" stroke-width="1.5"/><polygon points="404,68 395,63.5 395,72.5" fill="#1f2530"/><line x1="344" y1="124" x2="344" y2="14" stroke="#1f2530" stroke-width="1.5"/><polygon points="344,6 339.5,15 348.5,15" fill="#1f2530"/><polyline points="300,126.6 302.4,114.6 304.9,104.6 307.3,96.2 309.8,89.4 312.2,83.9 314.7,79.6 317.1,76.2 319.6,73.6 322,71.7 324.4,70.3 326.9,69.3 329.3,68.7 331.8,68.3 334.2,68.1 336.7,68 339.1,68 341.6,68 344,68 346.4,68 348.9,68 351.3,68 353.8,68.1 356.2,68.3 358.7,68.7 361.1,69.3 363.6,70.3 366,71.7 368.4,73.6 370.9,76.2 373.3,79.6 375.8,83.9 378.2,89.4 380.7,96.2 383.1,104.6 385.6,114.6 388,126.6" fill="none" stroke="#2563c9" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/><circle cx="344" cy="68" r="4" fill="#1f2530"/><text x="400" y="86" text-anchor="middle" font-size="16" fill="#1f2530"><tspan font-style="italic">x</tspan></text><text x="356" y="16" text-anchor="middle" font-size="16" fill="#1f2530"><tspan font-style="italic">y</tspan></text><text x="344" y="146" text-anchor="middle" font-size="16" fill="#2563c9"><tspan font-style="italic">y</tspan> = −<tspan font-style="italic">x</tspan><tspan dy="-6" font-size="11">4</tspan></text><text x="344" y="166" text-anchor="middle" font-size="15" fill="#1f2530">maximipunkt</text></svg><svg class="dia-smal" style="display:none" viewBox="4 0 288 344" width="346" height="413" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="Graferna till y lika med x upphöjt till 3, x upphöjt till 4 och minus x upphöjt till 4. I origo har den första en terrasspunkt, den andra en minimipunkt och den tredje en maximipunkt."><line x1="16" y1="68" x2="124" y2="68" stroke="#1f2530" stroke-width="1.5"/><polygon points="132,68 123,63.5 123,72.5" fill="#1f2530"/><line x1="72" y1="124" x2="72" y2="14" stroke="#1f2530" stroke-width="1.5"/><polygon points="72,6 67.5,15 76.5,15" fill="#1f2530"/><polyline points="28,121.2 30.4,112.9 32.9,105.4 35.3,98.8 37.8,93 40.2,88.1 42.7,83.8 45.1,80.2 47.6,77.1 50,74.7 52.4,72.7 54.9,71.1 57.3,70 59.8,69.1 62.2,68.6 64.7,68.2 67.1,68.1 69.6,68 72,68 74.4,68 76.9,67.9 79.3,67.8 81.8,67.4 84.2,66.9 86.7,66 89.1,64.9 91.6,63.3 94,61.3 96.4,58.9 98.9,55.8 101.3,52.2 103.8,47.9 106.2,43 108.7,37.2 111.1,30.6 113.6,23.1 116,14.8" fill="none" stroke="#2563c9" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/><circle cx="72" cy="68" r="4" fill="#1f2530"/><text x="128" y="86" text-anchor="middle" font-size="16" fill="#1f2530"><tspan font-style="italic">x</tspan></text><text x="84" y="16" text-anchor="middle" font-size="16" fill="#1f2530"><tspan font-style="italic">y</tspan></text><text x="72" y="146" text-anchor="middle" font-size="16" fill="#2563c9"><tspan font-style="italic">y</tspan> = <tspan font-style="italic">x</tspan><tspan dy="-6" font-size="11">3</tspan></text><text x="72" y="166" text-anchor="middle" font-size="15" fill="#1f2530">terrasspunkt</text><line x1="166" y1="68" x2="274" y2="68" stroke="#1f2530" stroke-width="1.5"/><polygon points="282,68 273,63.5 273,72.5" fill="#1f2530"/><line x1="222" y1="124" x2="222" y2="14" stroke="#1f2530" stroke-width="1.5"/><polygon points="222,6 217.5,15 226.5,15" fill="#1f2530"/><polyline points="178,9.4 180.4,21.4 182.9,31.4 185.3,39.8 187.8,46.6 190.2,52.1 192.7,56.4 195.1,59.8 197.6,62.4 200,64.3 202.4,65.7 204.9,66.7 207.3,67.3 209.8,67.7 212.2,67.9 214.7,68 217.1,68 219.6,68 222,68 224.4,68 226.9,68 229.3,68 231.8,67.9 234.2,67.7 236.7,67.3 239.1,66.7 241.6,65.7 244,64.3 246.4,62.4 248.9,59.8 251.3,56.4 253.8,52.1 256.2,46.6 258.7,39.8 261.1,31.4 263.6,21.4 266,9.4" fill="none" stroke="#2563c9" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/><circle cx="222" cy="68" r="4" fill="#1f2530"/><text x="278" y="86" text-anchor="middle" font-size="16" fill="#1f2530"><tspan font-style="italic">x</tspan></text><text x="234" y="16" text-anchor="middle" font-size="16" fill="#1f2530"><tspan font-style="italic">y</tspan></text><text x="222" y="146" text-anchor="middle" font-size="16" fill="#2563c9"><tspan font-style="italic">y</tspan> = <tspan font-style="italic">x</tspan><tspan dy="-6" font-size="11">4</tspan></text><text x="222" y="166" text-anchor="middle" font-size="15" fill="#1f2530">minimipunkt</text><line x1="91" y1="240" x2="199" y2="240" stroke="#1f2530" stroke-width="1.5"/><polygon points="207,240 198,235.5 198,244.5" fill="#1f2530"/><line x1="147" y1="296" x2="147" y2="186" stroke="#1f2530" stroke-width="1.5"/><polygon points="147,178 142.5,187 151.5,187" fill="#1f2530"/><polyline points="103,298.6 105.4,286.6 107.9,276.6 110.3,268.2 112.8,261.4 115.2,255.9 117.7,251.6 120.1,248.2 122.6,245.6 125,243.7 127.4,242.3 129.9,241.3 132.3,240.7 134.8,240.3 137.2,240.1 139.7,240 142.1,240 144.6,240 147,240 149.4,240 151.9,240 154.3,240 156.8,240.1 159.2,240.3 161.7,240.7 164.1,241.3 166.6,242.3 169,243.7 171.4,245.6 173.9,248.2 176.3,251.6 178.8,255.9 181.2,261.4 183.7,268.2 186.1,276.6 188.6,286.6 191,298.6" fill="none" stroke="#2563c9" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/><circle cx="147" cy="240" r="4" fill="#1f2530"/><text x="203" y="258" text-anchor="middle" font-size="16" fill="#1f2530"><tspan font-style="italic">x</tspan></text><text x="159" y="188" text-anchor="middle" font-size="16" fill="#1f2530"><tspan font-style="italic">y</tspan></text><text x="147" y="318" text-anchor="middle" font-size="16" fill="#2563c9"><tspan font-style="italic">y</tspan> = −<tspan font-style="italic">x</tspan><tspan dy="-6" font-size="11">4</tspan></text><text x="147" y="338" text-anchor="middle" font-size="15" fill="#1f2530">maximipunkt</text></svg>
:::

Då behövs en teckentabell. Tecknen på $f'(x)$ på de två sidorna om punkten avgör
vilken sorts punkt det är.

::: exempel "Exempel 2 — När andraderivatan inte räcker (Mellan)"
hjälpmedel: utan
**Funktionen $f(x) = 3x^4 - 8x^3$ är given. Bestäm koordinaterna för de punkter på
grafen där tangenten är vågrät, och avgör vilken karaktär de har.**

::: handskrift
typ: andraderivatannoll
:::

::: textlosning
Vi deriverar funktionen och söker derivatans nollställen.

$$
\begin{aligned}
f'(x) &= 12x^3 - 24x^2 \\
12x^3 - 24x^2 &= 0 \\
12x^2(x - 2) &= 0
\end{aligned}
$$

Produkten är noll när någon av faktorerna är noll, alltså när $x = 0$ eller
$x = 2$. Vi sätter in dem i andraderivatan.

$$
\begin{aligned}
f''(x) &= 36x^2 - 48x \\
f''(0) &= 36 \cdot 0^2 - 48 \cdot 0 = 0 \\
f''(2) &= 36 \cdot 2^2 - 48 \cdot 2 \\
&= 144 - 96 = 48 > 0
\end{aligned}
$$

Där $x = 2$ finns en minimipunkt. För $x = 0$ ger andraderivatan inget besked, så vi
beräknar derivatan $f'(x) = 12x^3 - 24x^2$ för ett $x$-värde på varje sida om 0.

$$
\begin{aligned}
f'(-1) &= 12 \cdot (-1)^3 - 24 \cdot (-1)^2 \\
&= -12 - 24 = -36 < 0 \\
f'(1) &= 12 \cdot 1^3 - 24 \cdot 1^2 \\
&= 12 - 24 = -12 < 0
\end{aligned}
$$

| $x$ | | $0$ | |
|:---:|:---:|:---:|:---:|
| $f'(x)$ | $-$ | $0$ | $-$ |
| $f(x)$ | $\searrow$ | | $\searrow$ |

Derivatan byter inte tecken, så där $x = 0$ finns en terrasspunkt. Till sist
beräknar vi $y$-koordinaterna med $f(x) = 3x^4 - 8x^3$.

$$
\begin{aligned}
f(0) &= 3 \cdot 0^4 - 8 \cdot 0^3 = 0 \\
f(2) &= 3 \cdot 2^4 - 8 \cdot 2^3 \\
&= 48 - 64 = -16
\end{aligned}
$$

**Svar:** $(0, 0)$ är en terrasspunkt och $(2, -16)$ är en lokal minimipunkt.
:::
:::

::: sammanfattning "Sammanfattning"

::: sampunkt "Karaktären ur andraderivatan"
Om $f'(a) = 0$ gäller:
- $f''(a) < 0$: lokal **maximipunkt**, toppen på en sur mun.
- $f''(a) > 0$: lokal **minimipunkt**, botten på en glad mun.
- $f''(a) = 0$: inget besked. Gör en teckentabell för $f'(x)$.
:::

::: sampunkt "Så gör du"
1. Derivera och lös $f'(x) = 0$.
2. Sätt in lösningarna i $f''(x)$. Tecknet ger karaktären.
3. Sätt in lösningarna i $f(x)$ för att få $y$-koordinaterna.
:::

::: figur
<svg viewBox="38 8 224 112" width="291" height="146" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="En kurva med en maximipunkt, där andraderivatan är negativ, och en minimipunkt, där andraderivatan är positiv."><polyline points="43.4,99 45.9,92.3 48.4,86.1 50.8,80.2 53.3,74.7 55.8,69.7 58.3,65 60.8,60.6 63.2,56.6 65.7,52.9 68.2,49.6 70.7,46.6 73.1,43.9 75.6,41.5 78.1,39.4 80.6,37.6 83.1,36.1 85.5,34.8 88,33.8 90.5,33 93,32.4 95.5,32.1 97.9,32 100.4,32.1 102.9,32.4 105.4,32.9 107.9,33.5 110.3,34.3 112.8,35.3 115.3,36.4 117.8,37.7 120.3,39.1 122.7,40.6 125.2,42.2 127.7,43.9 130.2,45.7 132.6,47.5 135.1,49.5 137.6,51.5 140.1,53.5 142.6,55.6 145,57.7 147.5,59.9 150,62" fill="none" stroke="#2563c9" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/><polyline points="150,62 152.5,64.1 155,66.3 157.4,68.4 159.9,70.5 162.4,72.5 164.9,74.5 167.4,76.5 169.8,78.3 172.3,80.1 174.8,81.8 177.3,83.4 179.7,84.9 182.2,86.3 184.7,87.6 187.2,88.7 189.7,89.7 192.1,90.5 194.6,91.1 197.1,91.6 199.6,91.9 202.1,92 204.5,91.9 207,91.6 209.5,91 212,90.2 214.5,89.2 216.9,87.9 219.4,86.4 221.9,84.6 224.4,82.5 226.9,80.1 229.3,77.4 231.8,74.4 234.3,71.1 236.8,67.4 239.2,63.4 241.7,59 244.2,54.3 246.7,49.3 249.2,43.8 251.6,37.9 254.1,31.7 256.6,25" fill="none" stroke="#c8324a" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/><circle cx="98" cy="32" r="4" fill="#1f2530"/><circle cx="202" cy="92" r="4" fill="#1f2530"/><text x="98" y="24" text-anchor="middle" font-size="15" fill="#1f2530">max</text><text x="98" y="60" text-anchor="middle" font-size="15" fill="#2563c9"><tspan font-style="italic">f</tspan> ″ &lt; 0</text><text x="202" y="112" text-anchor="middle" font-size="15" fill="#1f2530">min</text><text x="202" y="74" text-anchor="middle" font-size="15" fill="#c8324a"><tspan font-style="italic">f</tspan> ″ &gt; 0</text></svg>
:::

::: sampunkt "När andraderivatan är noll"
- Punkten kan vara en terrasspunkt ($y = x^3$), en minimipunkt ($y = x^4$) eller en
  maximipunkt ($y = -x^4$).
- Tecknen på $f'(x)$ på varje sida om punkten avgör.
:::

::: sampunkt "Exempel"
- $f(x) = \dfrac{x^3}{3} - 9x$ ger $f'(x) = x^2 - 9$ och $x = \pm 3$.
- $f''(x) = 2x$ ger $f''(-3) = -6 < 0$ och $f''(3) = 6 > 0$.
- $(-3, 18)$ är en maximipunkt och $(3, -18)$ en minimipunkt.
:::

:::
