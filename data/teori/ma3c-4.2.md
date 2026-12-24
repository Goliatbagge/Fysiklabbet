---
id: ma3c-4.2
title: Derivatans nollställen
course: Matematik fortsättning nivå 1c
chapter: Kurvor och extremvärden
chapterNumber: 4
section: '4.2'
---

# Derivatans nollställen

I förra avsnittet delade derivatans nollställen in $x$-axeln i intervall där
funktionen växer eller avtar. Nu undersöker vi själva nollställena. Vad händer
med kurvan i en punkt där $f'(x) = 0$?

## Lokala extrempunkter

Ofta vänder kurvan där derivatan är noll. En punkt där den vänder kallas en
**lokal extrempunkt**.

::: figur
<svg viewBox="0 0 300 243.2" width="336" height="272" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="En kurva som stiger till den lokala maximipunkten (1, 4), sjunker till den lokala minimipunkten (3, 2) och sedan stiger igen, högre än 4. Tangenterna i de två punkterna är vågräta."><line x1="81.2" y1="18" x2="81.2" y2="229.2" stroke="rgba(31,37,48,0.13)" stroke-width="1"/><line x1="129.2" y1="18" x2="129.2" y2="229.2" stroke="rgba(31,37,48,0.13)" stroke-width="1"/><line x1="177.2" y1="18" x2="177.2" y2="229.2" stroke="rgba(31,37,48,0.13)" stroke-width="1"/><line x1="225.2" y1="18" x2="225.2" y2="229.2" stroke="rgba(31,37,48,0.13)" stroke-width="1"/><line x1="273.2" y1="18" x2="273.2" y2="229.2" stroke="rgba(31,37,48,0.13)" stroke-width="1"/><line x1="14" y1="184.4" x2="278" y2="184.4" stroke="rgba(31,37,48,0.13)" stroke-width="1"/><line x1="14" y1="152.4" x2="278" y2="152.4" stroke="rgba(31,37,48,0.13)" stroke-width="1"/><line x1="14" y1="120.4" x2="278" y2="120.4" stroke="rgba(31,37,48,0.13)" stroke-width="1"/><line x1="14" y1="88.4" x2="278" y2="88.4" stroke="rgba(31,37,48,0.13)" stroke-width="1"/><line x1="14" y1="56.4" x2="278" y2="56.4" stroke="rgba(31,37,48,0.13)" stroke-width="1"/><line x1="14" y1="24.4" x2="278" y2="24.4" stroke="rgba(31,37,48,0.13)" stroke-width="1"/><line x1="14" y1="216.4" x2="282" y2="216.4" stroke="#1f2530" stroke-width="1.6"/><polygon points="288,216.4 279,211.9 279,220.9" fill="#1f2530"/><line x1="33.2" y1="229.2" x2="33.2" y2="14" stroke="#1f2530" stroke-width="1.6"/><polygon points="33.2,8 28.7,17 37.7,17" fill="#1f2530"/><text x="287" y="207.4" font-size="17" text-anchor="end" fill="#1f2530"><tspan font-style="italic">x</tspan></text><text x="43.2" y="19" font-size="17" text-anchor="start" fill="#1f2530"><tspan font-style="italic">y</tspan></text><text x="81.2" y="235.4" font-size="17" text-anchor="middle" fill="#1f2530">1</text><text x="177.2" y="235.4" font-size="17" text-anchor="middle" fill="#1f2530">3</text><text x="27.2" y="158.4" font-size="17" text-anchor="end" fill="#1f2530">2</text><text x="27.2" y="94.4" font-size="17" text-anchor="end" fill="#1f2530">4</text><polyline points="18.8,204.7 21.3,194.3 23.8,184.6 26.2,175.4 28.7,166.7 31.2,158.6 33.7,151 36.2,143.9 38.6,137.3 41.1,131.2 43.6,125.6 46.1,120.4 48.5,115.6 51,111.3 53.5,107.4 56,104 58.5,100.9 60.9,98.1 63.4,95.8 65.9,93.8 68.4,92.1 70.9,90.8 73.3,89.8 75.8,89 78.3,88.6 80.8,88.4 83.3,88.5 85.7,88.8 88.2,89.4 90.7,90.2 93.2,91.1 95.7,92.3 98.1,93.7 100.6,95.2 103.1,96.9 105.6,98.7 108,100.6 110.5,102.7 113,104.8 115.5,107.1 118,109.4 120.4,111.7 122.9,114.2 125.4,116.6 127.9,119.1 130.4,121.6 132.8,124 135.3,126.5 137.8,128.9 140.3,131.3 142.8,133.6 145.2,135.8 147.7,138 150.2,140.1 152.7,142 155.2,143.8 157.6,145.5 160.1,147 162.6,148.4 165.1,149.6 167.5,150.6 170,151.4 172.5,152 175,152.3 177.5,152.4 179.9,152.2 182.4,151.8 184.9,151.1 187.4,150.1 189.9,148.8 192.3,147.1 194.8,145.1 197.3,142.8 199.8,140.1 202.3,137 204.7,133.6 207.2,129.7 209.7,125.4 212.2,120.7 214.7,115.6 217.1,110 219.6,103.9 222.1,97.3 224.6,90.3 227,82.7 229.5,74.6 232,66 234.5,56.8 237,47.1 239.4,36.8 241.9,25.9 244.4,14.4" fill="none" stroke="#2563c9" stroke-width="2.4" stroke-linejoin="round"/><line x1="54.8" y1="88.4" x2="107.6" y2="88.4" stroke="#c8324a" stroke-width="2"/><line x1="150.8" y1="152.4" x2="203.6" y2="152.4" stroke="#c8324a" stroke-width="2"/><circle cx="81.2" cy="88.4" r="3.6" fill="#c8324a"/><circle cx="177.2" cy="152.4" r="3.6" fill="#c8324a"/><text x="50" y="70.4" font-size="17" text-anchor="start" fill="#c8324a">lokal maximipunkt</text><text x="177.2" y="184" font-size="17" text-anchor="middle" fill="#c8324a">lokal minimipunkt</text></svg>
:::

::: tips "Lokal maximipunkt och lokal minimipunkt"
- Vänder kurvan i en topp är punkten en **lokal maximipunkt**. Funktionsvärdet
  där kallas ett **lokalt maximum**.
- Vänder kurvan i en dal är punkten en **lokal minimipunkt**. Funktionsvärdet
  där kallas ett **lokalt minimum**.

Lokala maximum och minimum har det gemensamma namnet **lokala extremvärden**.
:::

En punkt har alltid två koordinater, medan ett extremvärde är ett enda tal. I
figuren är $(1, 4)$ en lokal maximipunkt och det lokala maximumet är $4$. Den
lokala minimipunkten är $(3, 2)$ och det lokala minimumet är $2$.

Ordet lokal betyder att vi bara jämför med punkter i närheten. Längst till
höger i figuren når kurvan högre än $4$, men det ändrar inte att $(1, 4)$ är en
lokal maximipunkt.

## Terrasspunkter

Derivatan kan vara noll utan att kurvan vänder. Kurvan planar ut så att
tangenten blir vågrät, men fortsätter sedan åt samma håll som förut. En sådan
punkt kallas en **terrasspunkt**. Ett exempel är origo på kurvan $y = x^3$.

Derivatans tecken på var sida om punkten visar vilken sorts punkt det är, det
vill säga vilken **karaktär** punkten har.

::: figur
<svg viewBox="8 0 280 226" width="336" height="271" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="Fyra punkter med vågrät tangent. I en maximipunkt är derivatan positiv före och negativ efter. I en minimipunkt är den negativ före och positiv efter. I en terrasspunkt har den samma tecken på båda sidor, antingen positivt eller negativt."><polyline points="24.6,78.4 26.2,75.5 27.9,72.6 29.5,69.9 31.2,67.3 32.8,64.8 34.5,62.4 36.1,60.1 37.8,57.9 39.4,55.7 41.1,53.7 42.7,51.8 44.4,50 46,48.2 47.7,46.6 49.3,45.1 50.9,43.7 52.6,42.3 54.2,41.1 55.9,40 57.5,38.9 59.2,38 60.8,37.2 62.5,36.4 64.1,35.8 65.8,35.2 67.4,34.8 69.1,34.4 70.7,34.2 72.4,34 74,34 75.6,34 77.3,34.2 78.9,34.4 80.6,34.8 82.2,35.2 83.9,35.8 85.5,36.4 87.2,37.2 88.8,38 90.5,38.9 92.1,40 93.8,41.1 95.4,42.3 97.1,43.7 98.7,45.1 100.3,46.6 102,48.2 103.6,50 105.3,51.8 106.9,53.7 108.6,55.7 110.2,57.9 111.9,60.1 113.5,62.4 115.2,64.8 116.8,67.3 118.5,69.9 120.1,72.6 121.8,75.5 123.4,78.4" fill="none" stroke="#2563c9" stroke-width="2.6" stroke-linejoin="round"/><line x1="49" y1="34" x2="99" y2="34" stroke="#c8324a" stroke-width="2.2"/><circle cx="74" cy="34" r="3.8" fill="#c8324a"/><text x="38" y="101" font-size="17" text-anchor="middle" fill="#1f2530">+</text><text x="74" y="101" font-size="17" text-anchor="middle" fill="#c8324a">0</text><text x="110" y="101" font-size="17" text-anchor="middle" fill="#1f2530">−</text><text x="74" y="17" font-size="16" text-anchor="middle" fill="#1f2530">maximipunkt</text><polyline points="172.6,29.6 174.2,32.5 175.9,35.4 177.5,38.1 179.2,40.7 180.8,43.2 182.5,45.6 184.1,47.9 185.8,50.1 187.4,52.3 189.1,54.3 190.7,56.2 192.4,58 194,59.8 195.7,61.4 197.3,62.9 198.9,64.3 200.6,65.7 202.2,66.9 203.9,68 205.5,69.1 207.2,70 208.8,70.8 210.5,71.6 212.1,72.2 213.8,72.8 215.4,73.2 217.1,73.6 218.7,73.8 220.4,74 222,74 223.6,74 225.3,73.8 226.9,73.6 228.6,73.2 230.2,72.8 231.9,72.2 233.5,71.6 235.2,70.8 236.8,70 238.5,69.1 240.1,68 241.8,66.9 243.4,65.7 245.1,64.3 246.7,62.9 248.3,61.4 250,59.8 251.6,58 253.3,56.2 254.9,54.3 256.6,52.3 258.2,50.1 259.9,47.9 261.5,45.6 263.2,43.2 264.8,40.7 266.5,38.1 268.1,35.4 269.8,32.5 271.4,29.6" fill="none" stroke="#2563c9" stroke-width="2.6" stroke-linejoin="round"/><line x1="197" y1="74" x2="247" y2="74" stroke="#c8324a" stroke-width="2.2"/><circle cx="222" cy="74" r="3.8" fill="#c8324a"/><text x="186" y="101" font-size="17" text-anchor="middle" fill="#1f2530">−</text><text x="222" y="101" font-size="17" text-anchor="middle" fill="#c8324a">0</text><text x="258" y="101" font-size="17" text-anchor="middle" fill="#1f2530">+</text><text x="222" y="17" font-size="16" text-anchor="middle" fill="#1f2530">minimipunkt</text><polyline points="29.2,210.9 30.7,207.7 32.1,204.7 33.6,202 35.1,199.4 36.6,197 38.1,194.8 39.6,192.8 41.1,191 42.6,189.3 44.1,187.7 45.6,186.3 47.1,185.1 48.6,184 50.1,183 51.6,182.1 53.1,181.3 54.6,180.7 56.1,180.1 57.6,179.6 59.1,179.2 60.5,178.9 62,178.6 63.5,178.4 65,178.3 66.5,178.2 68,178.1 69.5,178 71,178 72.5,178 74,178 75.5,178 77,178 78.5,178 80,177.9 81.5,177.8 83,177.7 84.5,177.6 86,177.4 87.5,177.1 88.9,176.8 90.4,176.4 91.9,175.9 93.4,175.3 94.9,174.7 96.4,173.9 97.9,173 99.4,172 100.9,170.9 102.4,169.7 103.9,168.3 105.4,166.7 106.9,165 108.4,163.2 109.9,161.2 111.4,159 112.9,156.6 114.4,154 115.9,151.3 117.3,148.3 118.8,145.1" fill="none" stroke="#2563c9" stroke-width="2.6" stroke-linejoin="round"/><line x1="49" y1="178" x2="99" y2="178" stroke="#c8324a" stroke-width="2.2"/><circle cx="74" cy="178" r="3.8" fill="#c8324a"/><text x="38" y="223" font-size="17" text-anchor="middle" fill="#1f2530">+</text><text x="74" y="223" font-size="17" text-anchor="middle" fill="#c8324a">0</text><text x="110" y="223" font-size="17" text-anchor="middle" fill="#1f2530">+</text><text x="74" y="139" font-size="16" text-anchor="middle" fill="#1f2530">terrasspunkt</text><polyline points="177.2,145.1 178.7,148.3 180.1,151.3 181.6,154 183.1,156.6 184.6,159 186.1,161.2 187.6,163.2 189.1,165 190.6,166.7 192.1,168.3 193.6,169.7 195.1,170.9 196.6,172 198.1,173 199.6,173.9 201.1,174.7 202.6,175.3 204.1,175.9 205.6,176.4 207.1,176.8 208.5,177.1 210,177.4 211.5,177.6 213,177.7 214.5,177.8 216,177.9 217.5,178 219,178 220.5,178 222,178 223.5,178 225,178 226.5,178 228,178.1 229.5,178.2 231,178.3 232.5,178.4 234,178.6 235.5,178.9 236.9,179.2 238.4,179.6 239.9,180.1 241.4,180.7 242.9,181.3 244.4,182.1 245.9,183 247.4,184 248.9,185.1 250.4,186.3 251.9,187.7 253.4,189.3 254.9,191 256.4,192.8 257.9,194.8 259.4,197 260.9,199.4 262.4,202 263.9,204.7 265.3,207.7 266.8,210.9" fill="none" stroke="#2563c9" stroke-width="2.6" stroke-linejoin="round"/><line x1="197" y1="178" x2="247" y2="178" stroke="#c8324a" stroke-width="2.2"/><circle cx="222" cy="178" r="3.8" fill="#c8324a"/><text x="186" y="223" font-size="17" text-anchor="middle" fill="#1f2530">−</text><text x="222" y="223" font-size="17" text-anchor="middle" fill="#c8324a">0</text><text x="258" y="223" font-size="17" text-anchor="middle" fill="#1f2530">−</text><text x="222" y="139" font-size="16" text-anchor="middle" fill="#1f2530">terrasspunkt</text></svg>
:::

::: tips "Punktens karaktär"
Om $f'(a) = 0$ avgör derivatans tecken före och efter $x = a$ punktens
karaktär:

- Från $+$ till $-$ ger en **lokal maximipunkt**.
- Från $-$ till $+$ ger en **lokal minimipunkt**.
- Samma tecken på båda sidor ger en **terrasspunkt**.
:::

Ekvationen $f'(x) = 0$ ger alltså bara de punkter som kan vara
extrempunkter. Vi måste också undersöka derivatans tecken.

## Bestäm extrempunkter och deras karaktär

::: tips "Så gör du"
1. Derivera funktionen och lös ekvationen $f'(x) = 0$. Det ger punkternas
   $x$-koordinater.
2. Sätt in $x$-värdena i den **ursprungliga** funktionen $f(x)$. Det ger
   punkternas $y$-koordinater.
3. Gör en teckentabell och bestäm punkternas karaktär.
:::

::: exempel "Exempel 1 — Extrempunkten till en andragradsfunktion (Grund)"
hjälpmedel: utan
**Bestäm extrempunkten till funktionen $f(x) = 3x^2 - 6x + 2$ och avgör om den
är en maximipunkt eller en minimipunkt.**

::: handskrift
typ: extrempunktandragrad
:::

::: textlosning
Vi deriverar funktionen.

$$
f'(x) = 6x - 6
$$

Sedan löser vi ekvationen $f'(x) = 0$.

$$
\begin{aligned}
6x - 6 &= 0 \\
6x &= 6 \\
x &= 1
\end{aligned}
$$

Vi sätter in $x = 1$ i den ursprungliga funktionen för att få
$y$-koordinaten.

$$
\begin{aligned}
f(1) &= 3 \cdot 1^2 - 6 \cdot 1 + 2 \\
&= 3 - 6 + 2 = -1
\end{aligned}
$$

Till en andragradsfunktion behöver vi ingen teckentabell. Koefficienten framför
$x^2$ är $3$. Den är positiv, så parabeln är glad och extrempunkten är en
minimipunkt.

**Svar:** $(1, -1)$ är en minimipunkt.
:::
:::

::: exempel "Exempel 2 — Extrempunkter med teckentabell (Mellan)"
hjälpmedel: utan
**Bestäm de lokala extrempunkterna till funktionen
$f(x) = x^3 - 6x^2 + 9x + 3$ och avgör deras karaktär.**

::: handskrift
typ: extrempunkterkarak
:::

::: textlosning
Vi deriverar funktionen.

$$
f'(x) = 3x^2 - 12x + 9
$$

Vi sätter derivatan lika med noll och dividerar båda led med $3$, så att
*pq*-formeln går att använda.

$$
\begin{aligned}
3x^2 - 12x + 9 &= 0 \\
x^2 - 4x + 3 &= 0
\end{aligned}
$$

$$
\begin{aligned}
x &= 2 \pm \sqrt{2^2 - 3} \\
x &= 2 \pm \sqrt{1} \\
x &= 2 \pm 1
\end{aligned}
$$

Nollställena är alltså $x_1 = 1$ och $x_2 = 3$. Vi sätter in dem i den
ursprungliga funktionen för att få $y$-koordinaterna.

$$
\begin{aligned}
f(1) &= 1^3 - 6 \cdot 1^2 + 9 \cdot 1 + 3 \\
&= 1 - 6 + 9 + 3 = 7 \\
f(3) &= 3^3 - 6 \cdot 3^2 + 9 \cdot 3 + 3 \\
&= 27 - 54 + 27 + 3 = 3
\end{aligned}
$$

Karaktären bestämmer vi med en teckentabell. Vi beräknar derivatan för ett
$x$-värde i varje intervall, här $0$, $2$ och $4$.

$$
\begin{aligned}
f'(0) &= 3 \cdot 0^2 - 12 \cdot 0 + 9 \\
&= 9 > 0 \\
f'(2) &= 3 \cdot 2^2 - 12 \cdot 2 + 9 \\
&= 12 - 24 + 9 = -3 < 0 \\
f'(4) &= 3 \cdot 4^2 - 12 \cdot 4 + 9 \\
&= 48 - 48 + 9 = 9 > 0
\end{aligned}
$$

| $x$ | | $1$ | | $3$ | |
|:---:|:---:|:---:|:---:|:---:|:---:|
| $f'(x)$ | $+$ | $0$ | $-$ | $0$ | $+$ |
| $f(x)$ | $\nearrow$ | $7$ | $\searrow$ | $3$ | $\nearrow$ |

Vid $x = 1$ går derivatan från plus till minus, så kurvan vänder i en topp.
Vid $x = 3$ går den från minus till plus, så kurvan vänder i en dal.

**Svar:** $(1, 7)$ är en lokal maximipunkt och $(3, 3)$ är en lokal
minimipunkt.
:::
:::

::: exempel "Exempel 3 — Alla nollställen ger inte extrempunkter (Mellan)"
hjälpmedel: utan
**Grafen till funktionen $f(x) = 3x^4 - 4x^3 + 1$ har två punkter där tangenten
är vågrät. Bestäm punkternas koordinater och karaktär.**

::: handskrift
typ: terrasspunktkarak
:::

::: textlosning
Tangenten är vågrät där derivatan är noll. Vi deriverar och bryter ut $12x^2$.

$$
f'(x) = 12x^3 - 12x^2
$$

$$
\begin{aligned}
12x^3 - 12x^2 &= 0 \\
12x^2(x - 1) &= 0
\end{aligned}
$$

Produkten är noll när $x^2 = 0$ eller $x - 1 = 0$, alltså när $x_1 = 0$ och
$x_2 = 1$. Vi beräknar $y$-koordinaterna.

$$
\begin{aligned}
f(0) &= 3 \cdot 0^4 - 4 \cdot 0^3 + 1 = 1 \\
f(1) &= 3 \cdot 1^4 - 4 \cdot 1^3 + 1 = 0
\end{aligned}
$$

Sedan beräknar vi derivatan för ett $x$-värde i varje intervall. Mellan $0$ och
$1$ väljer vi $x = 0{,}5$.

$$
\begin{aligned}
f'(-1) &= 12 \cdot (-1)^3 - 12 \cdot (-1)^2 \\
&= -12 - 12 = -24 < 0 \\
f'(0{,}5) &= 12 \cdot 0{,}5^3 - 12 \cdot 0{,}5^2 \\
&= 1{,}5 - 3 = -1{,}5 < 0 \\
f'(2) &= 12 \cdot 2^3 - 12 \cdot 2^2 \\
&= 96 - 48 = 48 > 0
\end{aligned}
$$

| $x$ | | $0$ | | $1$ | |
|:---:|:---:|:---:|:---:|:---:|:---:|
| $f'(x)$ | $-$ | $0$ | $-$ | $0$ | $+$ |
| $f(x)$ | $\searrow$ | $1$ | $\searrow$ | $0$ | $\nearrow$ |

Vid $x = 0$ är derivatan negativ på båda sidor. Kurvan planar ut men fortsätter
nedåt, så punkten är en terrasspunkt. Vid $x = 1$ går derivatan från minus till
plus, så kurvan vänder i en dal.

**Svar:** $(0, 1)$ är en terrasspunkt och $(1, 0)$ är en lokal minimipunkt.
:::
:::

::: sammanfattning "Sammanfattning"

::: sampunkt "Punkt och värde"
- **Lokal maximipunkt:** kurvan vänder i en topp.
- **Lokal minimipunkt:** kurvan vänder i en dal.
- Punkterna kallas **lokala extrempunkter**.
- Funktionsvärdet där är ett **lokalt extremvärde**: ett maximum eller ett
  minimum.
:::

::: sampunkt "Karaktär där $f'(x) = 0$"
- Från $+$ till $-$: lokal maximipunkt.
- Från $-$ till $+$: lokal minimipunkt.
- Samma tecken på båda sidor: **terrasspunkt**. Kurvan planar ut men vänder
  inte.
:::

::: figur
<svg class="sam-skala" style="--sam-fig-h: 15em" viewBox="8 0 280 226" width="336" height="271" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="Fyra punkter med vågrät tangent. I en maximipunkt är derivatan positiv före och negativ efter. I en minimipunkt är den negativ före och positiv efter. I en terrasspunkt har den samma tecken på båda sidor, antingen positivt eller negativt."><polyline points="24.6,78.4 26.2,75.5 27.9,72.6 29.5,69.9 31.2,67.3 32.8,64.8 34.5,62.4 36.1,60.1 37.8,57.9 39.4,55.7 41.1,53.7 42.7,51.8 44.4,50 46,48.2 47.7,46.6 49.3,45.1 50.9,43.7 52.6,42.3 54.2,41.1 55.9,40 57.5,38.9 59.2,38 60.8,37.2 62.5,36.4 64.1,35.8 65.8,35.2 67.4,34.8 69.1,34.4 70.7,34.2 72.4,34 74,34 75.6,34 77.3,34.2 78.9,34.4 80.6,34.8 82.2,35.2 83.9,35.8 85.5,36.4 87.2,37.2 88.8,38 90.5,38.9 92.1,40 93.8,41.1 95.4,42.3 97.1,43.7 98.7,45.1 100.3,46.6 102,48.2 103.6,50 105.3,51.8 106.9,53.7 108.6,55.7 110.2,57.9 111.9,60.1 113.5,62.4 115.2,64.8 116.8,67.3 118.5,69.9 120.1,72.6 121.8,75.5 123.4,78.4" fill="none" stroke="#2563c9" stroke-width="2.6" stroke-linejoin="round"/><line x1="49" y1="34" x2="99" y2="34" stroke="#c8324a" stroke-width="2.2"/><circle cx="74" cy="34" r="3.8" fill="#c8324a"/><text x="38" y="101" font-size="17" text-anchor="middle" fill="#1f2530">+</text><text x="74" y="101" font-size="17" text-anchor="middle" fill="#c8324a">0</text><text x="110" y="101" font-size="17" text-anchor="middle" fill="#1f2530">−</text><text x="74" y="17" font-size="16" text-anchor="middle" fill="#1f2530">maximipunkt</text><polyline points="172.6,29.6 174.2,32.5 175.9,35.4 177.5,38.1 179.2,40.7 180.8,43.2 182.5,45.6 184.1,47.9 185.8,50.1 187.4,52.3 189.1,54.3 190.7,56.2 192.4,58 194,59.8 195.7,61.4 197.3,62.9 198.9,64.3 200.6,65.7 202.2,66.9 203.9,68 205.5,69.1 207.2,70 208.8,70.8 210.5,71.6 212.1,72.2 213.8,72.8 215.4,73.2 217.1,73.6 218.7,73.8 220.4,74 222,74 223.6,74 225.3,73.8 226.9,73.6 228.6,73.2 230.2,72.8 231.9,72.2 233.5,71.6 235.2,70.8 236.8,70 238.5,69.1 240.1,68 241.8,66.9 243.4,65.7 245.1,64.3 246.7,62.9 248.3,61.4 250,59.8 251.6,58 253.3,56.2 254.9,54.3 256.6,52.3 258.2,50.1 259.9,47.9 261.5,45.6 263.2,43.2 264.8,40.7 266.5,38.1 268.1,35.4 269.8,32.5 271.4,29.6" fill="none" stroke="#2563c9" stroke-width="2.6" stroke-linejoin="round"/><line x1="197" y1="74" x2="247" y2="74" stroke="#c8324a" stroke-width="2.2"/><circle cx="222" cy="74" r="3.8" fill="#c8324a"/><text x="186" y="101" font-size="17" text-anchor="middle" fill="#1f2530">−</text><text x="222" y="101" font-size="17" text-anchor="middle" fill="#c8324a">0</text><text x="258" y="101" font-size="17" text-anchor="middle" fill="#1f2530">+</text><text x="222" y="17" font-size="16" text-anchor="middle" fill="#1f2530">minimipunkt</text><polyline points="29.2,210.9 30.7,207.7 32.1,204.7 33.6,202 35.1,199.4 36.6,197 38.1,194.8 39.6,192.8 41.1,191 42.6,189.3 44.1,187.7 45.6,186.3 47.1,185.1 48.6,184 50.1,183 51.6,182.1 53.1,181.3 54.6,180.7 56.1,180.1 57.6,179.6 59.1,179.2 60.5,178.9 62,178.6 63.5,178.4 65,178.3 66.5,178.2 68,178.1 69.5,178 71,178 72.5,178 74,178 75.5,178 77,178 78.5,178 80,177.9 81.5,177.8 83,177.7 84.5,177.6 86,177.4 87.5,177.1 88.9,176.8 90.4,176.4 91.9,175.9 93.4,175.3 94.9,174.7 96.4,173.9 97.9,173 99.4,172 100.9,170.9 102.4,169.7 103.9,168.3 105.4,166.7 106.9,165 108.4,163.2 109.9,161.2 111.4,159 112.9,156.6 114.4,154 115.9,151.3 117.3,148.3 118.8,145.1" fill="none" stroke="#2563c9" stroke-width="2.6" stroke-linejoin="round"/><line x1="49" y1="178" x2="99" y2="178" stroke="#c8324a" stroke-width="2.2"/><circle cx="74" cy="178" r="3.8" fill="#c8324a"/><text x="38" y="223" font-size="17" text-anchor="middle" fill="#1f2530">+</text><text x="74" y="223" font-size="17" text-anchor="middle" fill="#c8324a">0</text><text x="110" y="223" font-size="17" text-anchor="middle" fill="#1f2530">+</text><text x="74" y="139" font-size="16" text-anchor="middle" fill="#1f2530">terrasspunkt</text><polyline points="177.2,145.1 178.7,148.3 180.1,151.3 181.6,154 183.1,156.6 184.6,159 186.1,161.2 187.6,163.2 189.1,165 190.6,166.7 192.1,168.3 193.6,169.7 195.1,170.9 196.6,172 198.1,173 199.6,173.9 201.1,174.7 202.6,175.3 204.1,175.9 205.6,176.4 207.1,176.8 208.5,177.1 210,177.4 211.5,177.6 213,177.7 214.5,177.8 216,177.9 217.5,178 219,178 220.5,178 222,178 223.5,178 225,178 226.5,178 228,178.1 229.5,178.2 231,178.3 232.5,178.4 234,178.6 235.5,178.9 236.9,179.2 238.4,179.6 239.9,180.1 241.4,180.7 242.9,181.3 244.4,182.1 245.9,183 247.4,184 248.9,185.1 250.4,186.3 251.9,187.7 253.4,189.3 254.9,191 256.4,192.8 257.9,194.8 259.4,197 260.9,199.4 262.4,202 263.9,204.7 265.3,207.7 266.8,210.9" fill="none" stroke="#2563c9" stroke-width="2.6" stroke-linejoin="round"/><line x1="197" y1="178" x2="247" y2="178" stroke="#c8324a" stroke-width="2.2"/><circle cx="222" cy="178" r="3.8" fill="#c8324a"/><text x="186" y="223" font-size="17" text-anchor="middle" fill="#1f2530">−</text><text x="222" y="223" font-size="17" text-anchor="middle" fill="#c8324a">0</text><text x="258" y="223" font-size="17" text-anchor="middle" fill="#1f2530">−</text><text x="222" y="139" font-size="16" text-anchor="middle" fill="#1f2530">terrasspunkt</text></svg>
:::

::: sampunkt "Så gör du"
1. Derivera och lös $f'(x) = 0$. Det ger $x$-koordinaterna.
2. Sätt in dem i $f(x)$. Det ger $y$-koordinaterna.
3. Bestäm karaktären med en teckentabell.
:::

::: sampunkt "Andragradsfunktion"
- Den har en enda extrempunkt.
- Positiv koefficient framför $x^2$: minimipunkt.
- Negativ koefficient framför $x^2$: maximipunkt.
:::

:::
