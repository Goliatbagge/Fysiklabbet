---
id: ma3c-4.3
title: Största och minsta värde i ett intervall samt kurvkonstruktion
course: Matematik fortsättning nivå 1c
chapter: Kurvor och extremvärden
chapterNumber: 4
section: '4.3'
---

# Största och minsta värde i ett intervall samt kurvkonstruktion

Nu använder vi derivatans nollställen till två saker: att bestämma en
funktions största och minsta värde i ett intervall och att skissa grafen för
hand.

## Största och minsta värde i ett intervall

Ett intervall där båda ändpunkterna är med, till exempel $a \leq x \leq b$,
kallas ett **slutet intervall**. Figuren visar en funktion i ett slutet
intervall.

::: figur
<svg viewBox="0 0 300 242.8" width="336" height="272" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="En kurva i intervallet från a till b, med båda ändpunkterna markerade. Kurvan stiger till en topp, sjunker till en dal och stiger sedan till ändpunkten b. Det största värdet finns i ändpunkten b och det minsta värdet i dalen."><line x1="14" y1="216.4" x2="282" y2="216.4" stroke="#1f2530" stroke-width="1.6"/><polygon points="288,216.4 279,211.9 279,220.9" fill="#1f2530"/><line x1="33.2" y1="238.8" x2="33.2" y2="14" stroke="#1f2530" stroke-width="1.6"/><polygon points="33.2,8 28.7,17 37.7,17" fill="#1f2530"/><text x="287" y="207.4" font-size="17" text-anchor="end" fill="#1f2530"><tspan font-style="italic">x</tspan></text><text x="43.2" y="19" font-size="17" text-anchor="start" fill="#1f2530"><tspan font-style="italic">y</tspan></text><line x1="52.4" y1="216.4" x2="52.4" y2="109.1" stroke="#1f2530" stroke-width="1.1" stroke-dasharray="4 4"/><line x1="239.6" y1="216.4" x2="239.6" y2="36.1" stroke="#1f2530" stroke-width="1.1" stroke-dasharray="4 4"/><polyline points="52.4,109.1 54.9,105.4 57.4,102.2 59.9,99.3 62.4,96.7 64.9,94.6 67.4,92.8 69.9,91.3 72.4,90.1 74.9,89.3 77.4,88.7 79.9,88.4 82.4,88.4 84.8,88.7 87.3,89.2 89.8,89.9 92.3,90.8 94.8,91.9 97.3,93.2 99.8,94.7 102.3,96.3 104.8,98.1 107.3,100 109.8,102.1 112.3,104.2 114.8,106.4 117.3,108.7 119.8,111.1 122.3,113.5 124.8,116 127.3,118.5 129.8,121 132.3,123.5 134.8,125.9 137.3,128.4 139.8,130.8 142.3,133.1 144.8,135.4 147.2,137.6 149.7,139.7 152.2,141.7 154.7,143.5 157.2,145.2 159.7,146.8 162.2,148.2 164.7,149.4 167.2,150.5 169.7,151.3 172.2,151.9 174.7,152.3 177.2,152.4 179.7,152.3 182.2,151.9 184.7,151.2 187.2,150.2 189.7,148.9 192.2,147.2 194.7,145.3 197.2,142.9 199.7,140.2 202.2,137.2 204.7,133.7 207.2,129.8 209.6,125.5 212.1,120.8 214.6,115.6 217.1,110 219.6,103.8 222.1,97.2 224.6,90.1 227.1,82.5 229.6,74.3 232.1,65.6 234.6,56.4 237.1,46.5 239.6,36.1" fill="none" stroke="#2563c9" stroke-width="2.4" stroke-linejoin="round"/><circle cx="52.4" cy="109.1" r="3.6" fill="#1f2530"/><circle cx="239.6" cy="36.1" r="3.6" fill="#c8324a"/><circle cx="81.2" cy="88.4" r="3.6" fill="#1f2530"/><circle cx="177.2" cy="152.4" r="3.6" fill="#c8324a"/><text x="52.4" y="240" font-size="17" text-anchor="middle" fill="#1f2530"><tspan font-style="italic">a</tspan></text><text x="239.6" y="240" font-size="17" text-anchor="middle" fill="#1f2530"><tspan font-style="italic">b</tspan></text><text x="230" y="43.2" font-size="17" text-anchor="end" fill="#c8324a">största värdet</text><text x="177.2" y="180.8" font-size="17" text-anchor="middle" fill="#c8324a">minsta värdet</text></svg>
:::

Det största värdet finns här i en ändpunkt, trots att derivatan inte är noll
där. Kurvan har också en lokal maximipunkt, men den når inte lika högt. Det
minsta värdet finns i den lokala minimipunkten.

Funktionerna här har en derivata i varje punkt, alltså inga hörn eller hopp.
Då kan det största eller minsta värdet inne i intervallet bara finnas där
derivatan är noll. Därför räcker det att jämföra funktionsvärdena i
ändpunkterna och i derivatans nollställen.

::: tips "Så gör du i ett slutet intervall"
1. Beräkna funktionsvärdet i intervallets båda ändpunkter.
2. Lös ekvationen $f'(x) = 0$ och beräkna funktionsvärdet i de nollställen som
   ligger i intervallet.
3. Jämför värdena. Det största och det minsta av dem är funktionens största
   och minsta värde i intervallet.
:::

Vi behöver alltså ingen teckentabell här, eftersom vi jämför
funktionsvärdena direkt.

::: exempel "Exempel 1 — Största och minsta värde i ett intervall (Mellan)"
hjälpmedel: utan
**Funktionen $f(x) = x^3 - 3x$ är definierad i intervallet $-2 \leq x \leq 3$.
Bestäm funktionens största och minsta värde.**

::: handskrift
typ: storstaminsta
:::

::: textlosning
Vi beräknar först funktionsvärdena i ändpunkterna.

$$
\begin{aligned}
f(-2) &= (-2)^3 - 3 \cdot (-2) \\
&= -8 + 6 = -2 \\
f(3) &= 3^3 - 3 \cdot 3 \\
&= 27 - 9 = 18
\end{aligned}
$$

Sedan deriverar vi och söker derivatans nollställen.

$$
f'(x) = 3x^2 - 3
$$

$$
\begin{aligned}
3x^2 - 3 &= 0 \\
3x^2 &= 3 \\
x^2 &= 1 \\
x &= \pm\sqrt{1} \\
x &= \pm 1
\end{aligned}
$$

Både $x_1 = -1$ och $x_2 = 1$ ligger i intervallet. Vi beräknar
funktionsvärdena.

$$
\begin{aligned}
f(-1) &= (-1)^3 - 3 \cdot (-1) \\
&= -1 + 3 = 2 \\
f(1) &= 1^3 - 3 \cdot 1 \\
&= 1 - 3 = -2
\end{aligned}
$$

De fyra värdena är $-2$, $18$, $2$ och $-2$. Det största är $18$, i
ändpunkten $x = 3$. Det minsta är $-2$, både i ändpunkten $x = -2$ och i
punkten där $x = 1$.

**Svar:** Största värdet är $18$ och minsta värdet är $-2$.
:::
:::

::: tips "När det inte finns några ändpunkter"
Är funktionen definierad för till exempel alla $x > 0$ finns inga ändpunkter
att pröva. Gör då en teckentabell. Avtar funktionen hela vägen fram till en
minimipunkt och växer hela vägen efter den, är funktionsvärdet i
minimipunkten också funktionens minsta värde.
:::

## Kurvkonstruktion

Att skissa en graf med hjälp av derivatan kallas **kurvkonstruktion**.
Punkterna där derivatan är noll och teckentabellen visar tillsammans grafens
form, så vi behöver bara räkna ut några få punkter till.

::: tips "Så skissar du en graf"
1. Bestäm punkterna där $f'(x) = 0$ och deras karaktär med en teckentabell.
2. Beräkna någon punkt till på var sida, till exempel där grafen skär axlarna.
   Är intervallet slutet tar du med ändpunkterna.
3. Pricka in punkterna och dra en jämn kurva genom dem. Tangenten ska vara
   vågrät där derivatan är noll.
:::

::: exempel "Exempel 2 — Skissa grafen med hjälp av derivatan (Mellan)"
hjälpmedel: utan
**Skissa grafen till funktionen $f(x) = 3x^2 - x^3$ med hjälp av derivatan.**

::: handskrift
typ: kurvskiss
:::

::: textlosning
Vi deriverar och söker derivatans nollställen.

$$
f'(x) = 6x - 3x^2
$$

$$
\begin{aligned}
6x - 3x^2 &= 0 \\
3x(2 - x) &= 0
\end{aligned}
$$

Nollproduktmetoden ger $x_1 = 0$ och $x_2 = 2$. Vi beräknar
$y$-koordinaterna.

$$
\begin{aligned}
f(0) &= 3 \cdot 0^2 - 0^3 = 0 \\
f(2) &= 3 \cdot 2^2 - 2^3 = 12 - 8 = 4
\end{aligned}
$$

Derivatan för ett $x$-värde i varje intervall ger teckentabellen.

$$
\begin{aligned}
f'(-1) &= 6 \cdot (-1) - 3 \cdot (-1)^2 \\
&= -6 - 3 = -9 < 0 \\
f'(1) &= 6 \cdot 1 - 3 \cdot 1^2 \\
&= 6 - 3 = 3 > 0 \\
f'(3) &= 6 \cdot 3 - 3 \cdot 3^2 \\
&= 18 - 27 = -9 < 0
\end{aligned}
$$

| $x$ | | $0$ | | $2$ | |
|:---:|:---:|:---:|:---:|:---:|:---:|
| $f'(x)$ | $-$ | $0$ | $+$ | $0$ | $-$ |
| $f(x)$ | $\searrow$ | $0$ | $\nearrow$ | $4$ | $\searrow$ |

Tabellen visar att $(0, 0)$ är en lokal minimipunkt och $(2, 4)$ en lokal
maximipunkt. Vi beräknar en punkt till på var sida.

$$
\begin{aligned}
f(-1) &= 3 \cdot (-1)^2 - (-1)^3 \\
&= 3 + 1 = 4 \\
f(3) &= 3 \cdot 3^2 - 3^3 \\
&= 27 - 27 = 0
\end{aligned}
$$

Nu prickar vi in de fyra punkterna och drar en jämn kurva genom dem.

::: figur
<svg viewBox="0 0 288 246.4" width="331" height="283" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="Grafen till f(x) = 3x² − x³. Den sjunker genom punkten (minus 1, 4) till minimipunkten i origo, stiger till maximipunkten (2, 4) och sjunker sedan genom punkten (3, 0)."><line x1="14" y1="18" x2="14" y2="242.4" stroke="rgba(31,37,48,0.13)" stroke-width="1"/><line x1="56" y1="18" x2="56" y2="242.4" stroke="rgba(31,37,48,0.13)" stroke-width="1"/><line x1="140" y1="18" x2="140" y2="242.4" stroke="rgba(31,37,48,0.13)" stroke-width="1"/><line x1="182" y1="18" x2="182" y2="242.4" stroke="rgba(31,37,48,0.13)" stroke-width="1"/><line x1="224" y1="18" x2="224" y2="242.4" stroke="rgba(31,37,48,0.13)" stroke-width="1"/><line x1="266" y1="18" x2="266" y2="242.4" stroke="rgba(31,37,48,0.13)" stroke-width="1"/><line x1="14" y1="222" x2="266" y2="222" stroke="rgba(31,37,48,0.13)" stroke-width="1"/><line x1="14" y1="154" x2="266" y2="154" stroke="rgba(31,37,48,0.13)" stroke-width="1"/><line x1="14" y1="120" x2="266" y2="120" stroke="rgba(31,37,48,0.13)" stroke-width="1"/><line x1="14" y1="86" x2="266" y2="86" stroke="rgba(31,37,48,0.13)" stroke-width="1"/><line x1="14" y1="52" x2="266" y2="52" stroke="rgba(31,37,48,0.13)" stroke-width="1"/><line x1="14" y1="18" x2="266" y2="18" stroke="rgba(31,37,48,0.13)" stroke-width="1"/><line x1="14" y1="188" x2="270" y2="188" stroke="#1f2530" stroke-width="1.6"/><polygon points="276,188 267,183.5 267,192.5" fill="#1f2530"/><line x1="98" y1="242.4" x2="98" y2="14" stroke="#1f2530" stroke-width="1.6"/><polygon points="98,8 93.5,17 102.5,17" fill="#1f2530"/><text x="275" y="179" font-size="17" text-anchor="end" fill="#1f2530"><tspan font-style="italic">x</tspan></text><text x="108" y="19" font-size="17" text-anchor="start" fill="#1f2530"><tspan font-style="italic">y</tspan></text><text x="140" y="207" font-size="17" text-anchor="middle" fill="#1f2530">1</text><text x="182" y="207" font-size="17" text-anchor="middle" fill="#1f2530">2</text><text x="92" y="58" font-size="17" text-anchor="end" fill="#1f2530">4</text><polyline points="52.6,26.2 55.1,45.4 57.6,63.2 60,79.6 62.5,94.7 65,108.4 67.4,120.9 69.9,132.2 72.4,142.3 74.8,151.3 77.3,159.2 79.8,166 82.3,171.9 84.7,176.7 87.2,180.7 89.7,183.7 92.1,185.9 94.6,187.3 97.1,187.9 99.5,187.9 102,187.1 104.5,185.7 106.9,183.7 109.4,181.2 111.9,178.1 114.3,174.6 116.8,170.6 119.3,166.3 121.7,161.6 124.2,156.6 126.7,151.3 129.1,145.8 131.6,140.1 134.1,134.3 136.5,128.4 139,122.4 141.5,116.4 143.9,110.5 146.4,104.6 148.9,98.8 151.3,93.1 153.8,87.7 156.3,82.5 158.7,77.5 161.2,72.9 163.7,68.6 166.1,64.7 168.6,61.3 171.1,58.3 173.5,55.9 176,54 178.5,52.7 181,52.1 183.4,52.1 185.9,52.9 188.4,54.5 190.8,56.8 193.3,60 195.8,64.1 198.2,69.2 200.7,75.2 203.2,82.2 205.6,90.3 208.1,99.5 210.6,109.9 213,121.4 215.5,134.1 218,148.1 220.4,163.4 222.9,180.1 225.4,198.2 227.8,217.6 230.3,238.6" fill="none" stroke="#2563c9" stroke-width="2.4" stroke-linejoin="round"/><circle cx="98" cy="188" r="3.6" fill="#c8324a"/><circle cx="182" cy="52" r="3.6" fill="#c8324a"/><circle cx="56" cy="52" r="3.6" fill="#1f2530"/><circle cx="224" cy="188" r="3.6" fill="#1f2530"/><text x="56" y="215.1" font-size="17" text-anchor="middle" fill="#1f2530">−1</text><text x="212.2" y="215.1" font-size="17" text-anchor="middle" fill="#1f2530">3</text></svg>
:::
:::
:::

::: sammanfattning "Sammanfattning"

::: sampunkt "Slutet intervall"
- I ett **slutet intervall**, $a \leq x \leq b$, är båda ändpunkterna med.
- Största och minsta värdet finns i en **ändpunkt** eller där $f'(x) = 0$.
:::

::: sampunkt "Största och minsta värde"
1. Beräkna $f(x)$ i ändpunkterna.
2. Beräkna $f(x)$ i derivatans nollställen i intervallet.
3. Jämför värdena.
:::

::: figur
<svg class="sam-skala" style="--sam-fig-h: 15em" viewBox="0 0 300 242.8" width="336" height="272" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="En kurva i intervallet från a till b, med båda ändpunkterna markerade. Kurvan stiger till en topp, sjunker till en dal och stiger sedan till ändpunkten b. Det största värdet finns i ändpunkten b och det minsta värdet i dalen."><line x1="14" y1="216.4" x2="282" y2="216.4" stroke="#1f2530" stroke-width="1.6"/><polygon points="288,216.4 279,211.9 279,220.9" fill="#1f2530"/><line x1="33.2" y1="238.8" x2="33.2" y2="14" stroke="#1f2530" stroke-width="1.6"/><polygon points="33.2,8 28.7,17 37.7,17" fill="#1f2530"/><text x="287" y="207.4" font-size="17" text-anchor="end" fill="#1f2530"><tspan font-style="italic">x</tspan></text><text x="43.2" y="19" font-size="17" text-anchor="start" fill="#1f2530"><tspan font-style="italic">y</tspan></text><line x1="52.4" y1="216.4" x2="52.4" y2="109.1" stroke="#1f2530" stroke-width="1.1" stroke-dasharray="4 4"/><line x1="239.6" y1="216.4" x2="239.6" y2="36.1" stroke="#1f2530" stroke-width="1.1" stroke-dasharray="4 4"/><polyline points="52.4,109.1 54.9,105.4 57.4,102.2 59.9,99.3 62.4,96.7 64.9,94.6 67.4,92.8 69.9,91.3 72.4,90.1 74.9,89.3 77.4,88.7 79.9,88.4 82.4,88.4 84.8,88.7 87.3,89.2 89.8,89.9 92.3,90.8 94.8,91.9 97.3,93.2 99.8,94.7 102.3,96.3 104.8,98.1 107.3,100 109.8,102.1 112.3,104.2 114.8,106.4 117.3,108.7 119.8,111.1 122.3,113.5 124.8,116 127.3,118.5 129.8,121 132.3,123.5 134.8,125.9 137.3,128.4 139.8,130.8 142.3,133.1 144.8,135.4 147.2,137.6 149.7,139.7 152.2,141.7 154.7,143.5 157.2,145.2 159.7,146.8 162.2,148.2 164.7,149.4 167.2,150.5 169.7,151.3 172.2,151.9 174.7,152.3 177.2,152.4 179.7,152.3 182.2,151.9 184.7,151.2 187.2,150.2 189.7,148.9 192.2,147.2 194.7,145.3 197.2,142.9 199.7,140.2 202.2,137.2 204.7,133.7 207.2,129.8 209.6,125.5 212.1,120.8 214.6,115.6 217.1,110 219.6,103.8 222.1,97.2 224.6,90.1 227.1,82.5 229.6,74.3 232.1,65.6 234.6,56.4 237.1,46.5 239.6,36.1" fill="none" stroke="#2563c9" stroke-width="2.4" stroke-linejoin="round"/><circle cx="52.4" cy="109.1" r="3.6" fill="#1f2530"/><circle cx="239.6" cy="36.1" r="3.6" fill="#c8324a"/><circle cx="81.2" cy="88.4" r="3.6" fill="#1f2530"/><circle cx="177.2" cy="152.4" r="3.6" fill="#c8324a"/><text x="52.4" y="240" font-size="17" text-anchor="middle" fill="#1f2530"><tspan font-style="italic">a</tspan></text><text x="239.6" y="240" font-size="17" text-anchor="middle" fill="#1f2530"><tspan font-style="italic">b</tspan></text><text x="230" y="43.2" font-size="17" text-anchor="end" fill="#c8324a">största värdet</text><text x="177.2" y="180.8" font-size="17" text-anchor="middle" fill="#c8324a">minsta värdet</text></svg>
:::

::: sampunkt "Kurvkonstruktion"
1. Bestäm punkterna där $f'(x) = 0$ och deras karaktär.
2. Beräkna någon punkt till på var sida, eller ändpunkterna.
3. Dra en jämn kurva genom punkterna.
:::

::: sampunkt "Utan ändpunkter"
- Gör en teckentabell.
- Avtar funktionen fram till minimipunkten och växer hela vägen efter den, finns
  minsta värdet där.
:::

:::
