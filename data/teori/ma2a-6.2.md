---
id: ma2a-6.2
title: Avstånd i koordinatsystem
course: Matematik nivå 2a
chapter: Geometri och matematikens historia
chapterNumber: 6
section: '6.2'
---

# Avstånd i koordinatsystem

Ritningar, kartor och maskiner som styrs av en dator använder koordinatsystem. När vi vet var två
punkter ligger kan vi räkna ut hur långt det är mellan dem, utan att mäta.

## Vågrätt, lodrätt och snett

Vi räknar avstånd i **längdenheter**, som förkortas l.e. En längdenhet är lika lång som steget
från 0 till 1 på axlarna. I figuren är det en ruta.

::: figur
<svg viewBox="-20 -199 248 225" width="295" height="267" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="Ett koordinatsystem med punkterna A i (1, 1), B i (5, 1) och C i (5, 4). Sträckan AB är vågrät och 4 lång. Sträckan BC är lodrät och 3 lång. Sträckan AC är sned och kallas d."><polygon points="34,-34 170,-34 170,-136" fill="#e4edfa"/><line x1="0" y1="0" x2="0" y2="-170" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="34" y1="0" x2="34" y2="-170" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="68" y1="0" x2="68" y2="-170" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="102" y1="0" x2="102" y2="-170" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="136" y1="0" x2="136" y2="-170" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="170" y1="0" x2="170" y2="-170" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="204" y1="0" x2="204" y2="-170" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="0" y1="0" x2="204" y2="0" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="0" y1="-34" x2="204" y2="-34" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="0" y1="-68" x2="204" y2="-68" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="0" y1="-102" x2="204" y2="-102" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="0" y1="-136" x2="204" y2="-136" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="0" y1="-170" x2="204" y2="-170" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="0" y1="0" x2="216" y2="0" stroke="#1f2530" stroke-width="1.6"/><polygon points="224,0 214,-4.5 214,4.5" fill="#1f2530"/><line x1="0" y1="0" x2="0" y2="-182" stroke="#1f2530" stroke-width="1.6"/><polygon points="0,-190 -4.5,-180 4.5,-180" fill="#1f2530"/><text x="224" y="-9" font-size="16" text-anchor="end" fill="#1f2530"><tspan font-style="italic">x</tspan></text><text x="9" y="-183" font-size="16" text-anchor="start" fill="#1f2530"><tspan font-style="italic">y</tspan></text><text x="34" y="18" font-size="16" text-anchor="middle" fill="#1f2530">1</text><text x="68" y="18" font-size="16" text-anchor="middle" fill="#1f2530">2</text><text x="102" y="18" font-size="16" text-anchor="middle" fill="#1f2530">3</text><text x="136" y="18" font-size="16" text-anchor="middle" fill="#1f2530">4</text><text x="170" y="18" font-size="16" text-anchor="middle" fill="#1f2530">5</text><text x="204" y="18" font-size="16" text-anchor="middle" fill="#1f2530">6</text><text x="-7" y="-29.5" font-size="16" text-anchor="end" fill="#1f2530">1</text><text x="-7" y="-63.5" font-size="16" text-anchor="end" fill="#1f2530">2</text><text x="-7" y="-97.5" font-size="16" text-anchor="end" fill="#1f2530">3</text><text x="-7" y="-131.5" font-size="16" text-anchor="end" fill="#1f2530">4</text><text x="-7" y="-165.5" font-size="16" text-anchor="end" fill="#1f2530">5</text><line x1="34" y1="-34" x2="170" y2="-136" stroke="#2563c9" stroke-width="2.4"/><text x="90.1" y="-93.5" font-size="16" text-anchor="end" fill="#2563c9" font-weight="600"><tspan font-style="italic">d</tspan></text><line x1="34" y1="-34" x2="170" y2="-34" stroke="#b3261e" stroke-width="2" stroke-dasharray="5 4"/><line x1="170" y1="-34" x2="170" y2="-136" stroke="#b3261e" stroke-width="2" stroke-dasharray="5 4"/><text x="102" y="-18" font-size="16" text-anchor="middle" fill="#b3261e">4</text><text x="177" y="-80" font-size="16" text-anchor="start" fill="#b3261e">3</text><circle cx="34" cy="-34" r="4" fill="#1f2530"/><text x="28" y="-43" font-size="16" text-anchor="end" fill="#1f2530">A</text><circle cx="170" cy="-34" r="4" fill="#1f2530"/><text x="179" y="-18" font-size="16" text-anchor="start" fill="#1f2530">B</text><circle cx="170" cy="-136" r="4" fill="#1f2530"/><text x="174" y="-146" font-size="16" text-anchor="start" fill="#1f2530">C</text></svg>
:::

- **Från $A$ till $B$** är det vågrätt. Vi tar skillnaden mellan *x*-koordinaterna: $5 - 1 = 4$ l.e.
- **Från $B$ till $C$** är det lodrätt. Vi tar skillnaden mellan *y*-koordinaterna: $4 - 1 = 3$ l.e.
- **Från $A$ till $C$** är det snett. Men sträckan $d$ är hypotenusa i en rätvinklig triangel med
  kateterna 4 och 3. Pythagoras sats ger

$$
d^2 = 4^2 + 3^2 = 16 + 9 = 25
$$

Vi drar roten ur båda led:

$$
d = \pm\sqrt{25}
$$

$$
d = \pm 5
$$

Ett avstånd kan inte vara negativt, så bara $d = 5$ passar.

Avståndet mellan $A$ och $C$ är 5 l.e.

## Avståndsformeln

Vi kan räkna på samma sätt med vilka två punkter som helst. Då får vi en formel.

::: formel "Avståndsformeln"
Avståndet $d$ mellan punkterna $(x_1, y_1)$ och $(x_2, y_2)$ är

$$
d = \sqrt{(x_2 - x_1)^2 + (y_2 - y_1)^2}
$$

::: härledning "Härledning — Varför formeln gäller"
Vi ritar en rätvinklig triangel där $d$ är hypotenusa.

::: figur
<svg viewBox="-3 -167 222 170" width="264" height="202" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="En rätvinklig triangel i ett koordinatsystem. Hypotenusan d går från punkten x1, y1 till punkten x2, y2. Den vågräta kateten är x2 minus x1 och den lodräta är y2 minus y1."><polygon points="46,-23 161,-23 161,-115" fill="#e4edfa"/><line x1="0" y1="0" x2="0" y2="-138" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="23" y1="0" x2="23" y2="-138" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="46" y1="0" x2="46" y2="-138" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="69" y1="0" x2="69" y2="-138" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="92" y1="0" x2="92" y2="-138" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="115" y1="0" x2="115" y2="-138" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="138" y1="0" x2="138" y2="-138" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="161" y1="0" x2="161" y2="-138" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="184" y1="0" x2="184" y2="-138" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="0" y1="0" x2="184" y2="0" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="0" y1="-23" x2="184" y2="-23" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="0" y1="-46" x2="184" y2="-46" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="0" y1="-69" x2="184" y2="-69" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="0" y1="-92" x2="184" y2="-92" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="0" y1="-115" x2="184" y2="-115" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="0" y1="-138" x2="184" y2="-138" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="0" y1="0" x2="196" y2="0" stroke="#1f2530" stroke-width="1.6"/><polygon points="204,0 194,-4.5 194,4.5" fill="#1f2530"/><line x1="0" y1="0" x2="0" y2="-150" stroke="#1f2530" stroke-width="1.6"/><polygon points="0,-158 -4.5,-148 4.5,-148" fill="#1f2530"/><text x="204" y="-9" font-size="16" text-anchor="end" fill="#1f2530"><tspan font-style="italic">x</tspan></text><text x="9" y="-151" font-size="16" text-anchor="start" fill="#1f2530"><tspan font-style="italic">y</tspan></text><line x1="46" y1="-23" x2="161" y2="-115" stroke="#2563c9" stroke-width="2.4"/><text x="94.3" y="-71.3" font-size="16" text-anchor="end" fill="#2563c9" font-weight="600"><tspan font-style="italic">d</tspan></text><line x1="46" y1="-23" x2="161" y2="-23" stroke="#b3261e" stroke-width="2" stroke-dasharray="5 4"/><line x1="161" y1="-23" x2="161" y2="-115" stroke="#b3261e" stroke-width="2" stroke-dasharray="5 4"/><text x="103.5" y="-7" font-size="16" text-anchor="middle" fill="#b3261e"><tspan font-style="italic">x</tspan>₂ − <tspan font-style="italic">x</tspan>₁</text><text x="168" y="-64" font-size="16" text-anchor="start" fill="#b3261e"><tspan font-style="italic">y</tspan>₂ − <tspan font-style="italic">y</tspan>₁</text><circle cx="46" cy="-23" r="4" fill="#1f2530"/><text x="32" y="-35" font-size="16" text-anchor="middle" fill="#1f2530">(<tspan font-style="italic">x</tspan>₁, <tspan font-style="italic">y</tspan>₁)</text><circle cx="161" cy="-115" r="4" fill="#1f2530"/><text x="161" y="-126" font-size="16" text-anchor="middle" fill="#1f2530">(<tspan font-style="italic">x</tspan>₂, <tspan font-style="italic">y</tspan>₂)</text></svg>
:::

Den vågräta kateten är skillnaden mellan *x*-koordinaterna, $x_2 - x_1$. Den lodräta kateten är
skillnaden mellan *y*-koordinaterna, $y_2 - y_1$. Pythagoras sats ger

$$
d^2 = (x_2 - x_1)^2 + (y_2 - y_1)^2
$$

Vi drar roten ur båda led och får två lösningar, en positiv och en negativ. Ett avstånd kan inte vara
negativt, så bara den positiva passar:

$$
d = \sqrt{(x_2 - x_1)^2 + (y_2 - y_1)^2}
$$
:::
:::

Du väljer själv vilken punkt som är $(x_1, y_1)$. Byter punkterna plats byter skillnaderna tecken,
men kvadraterna blir desamma: $4^2 = 16$ och $(-4)^2 = 16$.

## Mittpunkten

Mitt emellan 1 och 5 ligger talet 3. Det är medelvärdet av 1 och 5:

$$
\dfrac{1 + 5}{2} = \dfrac{6}{2} = 3
$$

Mittpunkten på en sträcka hittar vi genom att göra så med *x*-koordinaterna och *y*-koordinaterna
var för sig. Här är sträckan från $A = (1, 1)$ till $C = (5, 4)$ igen:

::: figur
<svg viewBox="-20 -199 248 225" width="295" height="267" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="Sträckan från A i (1, 1) till C i (5, 4). Mittpunkten M ligger mitt på sträckan. Streckade linjer visar att M har x-koordinaten 3 och y-koordinaten 2,5."><line x1="0" y1="0" x2="0" y2="-170" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="34" y1="0" x2="34" y2="-170" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="68" y1="0" x2="68" y2="-170" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="102" y1="0" x2="102" y2="-170" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="136" y1="0" x2="136" y2="-170" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="170" y1="0" x2="170" y2="-170" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="204" y1="0" x2="204" y2="-170" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="0" y1="0" x2="204" y2="0" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="0" y1="-34" x2="204" y2="-34" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="0" y1="-68" x2="204" y2="-68" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="0" y1="-102" x2="204" y2="-102" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="0" y1="-136" x2="204" y2="-136" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="0" y1="-170" x2="204" y2="-170" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="0" y1="0" x2="216" y2="0" stroke="#1f2530" stroke-width="1.6"/><polygon points="224,0 214,-4.5 214,4.5" fill="#1f2530"/><line x1="0" y1="0" x2="0" y2="-182" stroke="#1f2530" stroke-width="1.6"/><polygon points="0,-190 -4.5,-180 4.5,-180" fill="#1f2530"/><text x="224" y="-9" font-size="16" text-anchor="end" fill="#1f2530"><tspan font-style="italic">x</tspan></text><text x="9" y="-183" font-size="16" text-anchor="start" fill="#1f2530"><tspan font-style="italic">y</tspan></text><text x="34" y="18" font-size="16" text-anchor="middle" fill="#1f2530">1</text><text x="68" y="18" font-size="16" text-anchor="middle" fill="#1f2530">2</text><text x="102" y="18" font-size="16" text-anchor="middle" fill="#1f2530">3</text><text x="136" y="18" font-size="16" text-anchor="middle" fill="#1f2530">4</text><text x="170" y="18" font-size="16" text-anchor="middle" fill="#1f2530">5</text><text x="204" y="18" font-size="16" text-anchor="middle" fill="#1f2530">6</text><text x="-7" y="-29.5" font-size="16" text-anchor="end" fill="#1f2530">1</text><text x="-7" y="-63.5" font-size="16" text-anchor="end" fill="#1f2530">2</text><text x="-7" y="-97.5" font-size="16" text-anchor="end" fill="#1f2530">3</text><text x="-7" y="-131.5" font-size="16" text-anchor="end" fill="#1f2530">4</text><text x="-7" y="-165.5" font-size="16" text-anchor="end" fill="#1f2530">5</text><line x1="102" y1="0" x2="102" y2="-85" stroke="#1f2530" stroke-width="1.2" stroke-dasharray="4 4"/><line x1="0" y1="-85" x2="102" y2="-85" stroke="#1f2530" stroke-width="1.2" stroke-dasharray="4 4"/><line x1="34" y1="-34" x2="170" y2="-136" stroke="#2563c9" stroke-width="2.4"/><circle cx="34" cy="-34" r="4" fill="#1f2530"/><text x="28" y="-43" font-size="16" text-anchor="end" fill="#1f2530">A</text><circle cx="170" cy="-136" r="4" fill="#1f2530"/><text x="174" y="-146" font-size="16" text-anchor="start" fill="#1f2530">C</text><circle cx="102" cy="-85" r="4" fill="#b3261e"/><text x="110" y="-67" font-size="16" text-anchor="start" fill="#1f2530">M</text></svg>
:::

*x*-koordinaten är 3. *y*-koordinaten är $\dfrac{1 + 4}{2} = 2{,}5$. Mittpunkten är
$M = (3;\ 2{,}5)$. När en koordinat har decimalkomma skriver vi semikolon mellan talen, så att det
syns var det ena talet slutar.

::: formel "Mittpunktsformeln"
Mittpunkten på sträckan mellan $(x_1, y_1)$ och $(x_2, y_2)$ har koordinaterna

$$
x_\mathrm{m} = \dfrac{x_1 + x_2}{2}
$$

$$
y_\mathrm{m} = \dfrac{y_1 + y_2}{2}
$$
:::

Blanda inte ihop formlerna: för **avståndet** tar vi skillnader, för **mittpunkten** tar vi medelvärden.

::: tips "När mittpunkten är känd"
Det är lika långt från mittpunkten till båda ändpunkterna. Säg att $A = (1, 2)$ och att
mittpunkten är $M = (4, 3)$. Från $A$ till $M$ går vi 3 steg åt höger och 1 steg uppåt. Vi går
lika mycket till från $M$, och då kommer vi till den andra ändpunkten:
$(4 + 3, 3 + 1) = (7, 4)$.
:::

::: exempel "Exempel 1 — Avstånd och mittpunkt (Grund)"
hjälpmedel: utan
**Punkterna $A = (-3, 1)$ och $B = (5, 7)$ är markerade i koordinatsystemet. Bestäm<br>a) avståndet mellan $A$ och $B$&emsp;&emsp;b) mittpunkten på sträckan $AB$.**

::: figur
<svg viewBox="-106 -213 268 239" width="318" height="284" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="Ett koordinatsystem med punkten A i (−3, 1) och punkten B i (5, 7)."><line x1="-92" y1="0" x2="-92" y2="-184" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="-69" y1="0" x2="-69" y2="-184" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="-46" y1="0" x2="-46" y2="-184" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="-23" y1="0" x2="-23" y2="-184" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="0" y1="0" x2="0" y2="-184" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="23" y1="0" x2="23" y2="-184" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="46" y1="0" x2="46" y2="-184" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="69" y1="0" x2="69" y2="-184" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="92" y1="0" x2="92" y2="-184" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="115" y1="0" x2="115" y2="-184" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="138" y1="0" x2="138" y2="-184" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="-92" y1="0" x2="138" y2="0" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="-92" y1="-23" x2="138" y2="-23" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="-92" y1="-46" x2="138" y2="-46" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="-92" y1="-69" x2="138" y2="-69" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="-92" y1="-92" x2="138" y2="-92" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="-92" y1="-115" x2="138" y2="-115" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="-92" y1="-138" x2="138" y2="-138" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="-92" y1="-161" x2="138" y2="-161" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="-92" y1="-184" x2="138" y2="-184" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="-100" y1="0" x2="150" y2="0" stroke="#1f2530" stroke-width="1.6"/><polygon points="158,0 148,-4.5 148,4.5" fill="#1f2530"/><line x1="0" y1="0" x2="0" y2="-196" stroke="#1f2530" stroke-width="1.6"/><polygon points="0,-204 -4.5,-194 4.5,-194" fill="#1f2530"/><text x="158" y="-9" font-size="16" text-anchor="end" fill="#1f2530"><tspan font-style="italic">x</tspan></text><text x="9" y="-197" font-size="16" text-anchor="start" fill="#1f2530"><tspan font-style="italic">y</tspan></text><text x="-92" y="18" font-size="16" text-anchor="middle" fill="#1f2530">−4</text><text x="-46" y="18" font-size="16" text-anchor="middle" fill="#1f2530">−2</text><text x="46" y="18" font-size="16" text-anchor="middle" fill="#1f2530">2</text><text x="92" y="18" font-size="16" text-anchor="middle" fill="#1f2530">4</text><text x="138" y="18" font-size="16" text-anchor="middle" fill="#1f2530">6</text><text x="-7" y="-18.5" font-size="16" text-anchor="end" fill="#1f2530">1</text><text x="-7" y="-41.5" font-size="16" text-anchor="end" fill="#1f2530">2</text><text x="-7" y="-64.5" font-size="16" text-anchor="end" fill="#1f2530">3</text><text x="-7" y="-87.5" font-size="16" text-anchor="end" fill="#1f2530">4</text><text x="-7" y="-110.5" font-size="16" text-anchor="end" fill="#1f2530">5</text><text x="-7" y="-133.5" font-size="16" text-anchor="end" fill="#1f2530">6</text><text x="-7" y="-156.5" font-size="16" text-anchor="end" fill="#1f2530">7</text><text x="-7" y="-179.5" font-size="16" text-anchor="end" fill="#1f2530">8</text><circle cx="-69" cy="-23" r="4" fill="#1f2530"/><text x="-69" y="-33" font-size="16" text-anchor="middle" fill="#1f2530">A</text><circle cx="115" cy="-161" r="4" fill="#1f2530"/><text x="115" y="-171" font-size="16" text-anchor="middle" fill="#1f2530">B</text></svg>
:::

::: handskrift
typ: ma2a-avstand
:::

::: textlosning
**a)** Vi använder avståndsformeln

$$
d = \sqrt{(x_2 - x_1)^2 + (y_2 - y_1)^2}
$$

med $(x_1, y_1) = (-3, 1)$ och $(x_2, y_2) = (5, 7)$. Det negativa talet $-3$ sätter vi inom parentes:

$$
d = \sqrt{(5 - (-3))^2 + (7 - 1)^2}
$$

Att subtrahera $-3$ är samma sak som att addera 3, så $5 - (-3) = 5 + 3 = 8$:

$$
d = \sqrt{8^2 + 6^2}
$$

$$
d = \sqrt{64 + 36} = \sqrt{100}
$$

$$
d = 10
$$

Kontroll i figuren: från $A$ till $B$ är det 8 rutor åt höger och 6 rutor uppåt.

**Svar:** 10 l.e.

**b)** Mittpunktens *x*-koordinat är medelvärdet av punkternas *x*-koordinater:

$$
x_\mathrm{m} = \dfrac{x_1 + x_2}{2} = \dfrac{-3 + 5}{2} = \dfrac{2}{2} = 1
$$

Vi gör likadant med *y*-koordinaterna:

$$
y_\mathrm{m} = \dfrac{y_1 + y_2}{2} = \dfrac{1 + 7}{2} = \dfrac{8}{2} = 4
$$

**Svar:** $(1, 4)$
:::
:::

::: exempel "Exempel 2 — Avstånd på en ritning (Mellan)"
hjälpmedel: räknare
::: variant standard
**På en ritning av en trädgård är en ruta 1 m i verkligheten. En damm finns i $(1, 2)$ och ett äppelträd i $(8, 6)$.<br>a) Hur långt är det mellan dammen och äppelträdet? Svara med en decimal.<br>b) En bänk ska stå mitt emellan. Bestäm bänkens koordinater.**

::: figur
<svg viewBox="-27 -197 267 240" width="317" height="285" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="Ett koordinatsystem där en ruta är 1 m. Damm finns i punkten (1, 2) och äppelträd i punkten (8, 6)."><line x1="0" y1="0" x2="0" y2="-168" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="24" y1="0" x2="24" y2="-168" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="48" y1="0" x2="48" y2="-168" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="72" y1="0" x2="72" y2="-168" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="96" y1="0" x2="96" y2="-168" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="120" y1="0" x2="120" y2="-168" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="144" y1="0" x2="144" y2="-168" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="168" y1="0" x2="168" y2="-168" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="192" y1="0" x2="192" y2="-168" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="216" y1="0" x2="216" y2="-168" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="0" y1="0" x2="216" y2="0" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="0" y1="-24" x2="216" y2="-24" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="0" y1="-48" x2="216" y2="-48" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="0" y1="-72" x2="216" y2="-72" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="0" y1="-96" x2="216" y2="-96" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="0" y1="-120" x2="216" y2="-120" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="0" y1="-144" x2="216" y2="-144" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="0" y1="-168" x2="216" y2="-168" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="0" y1="0" x2="228" y2="0" stroke="#1f2530" stroke-width="1.6"/><polygon points="236,0 226,-4.5 226,4.5" fill="#1f2530"/><line x1="0" y1="0" x2="0" y2="-180" stroke="#1f2530" stroke-width="1.6"/><polygon points="0,-188 -4.5,-178 4.5,-178" fill="#1f2530"/><text x="236" y="-9" font-size="16" text-anchor="end" fill="#1f2530"><tspan font-style="italic">x</tspan></text><text x="236" y="35" font-size="16" text-anchor="end" fill="#1f2530">m</text><text x="9" y="-181" font-size="16" text-anchor="start" fill="#1f2530"><tspan font-style="italic">y</tspan></text><text x="-9" y="-181" font-size="16" text-anchor="end" fill="#1f2530">m</text><text x="48" y="18" font-size="16" text-anchor="middle" fill="#1f2530">2</text><text x="96" y="18" font-size="16" text-anchor="middle" fill="#1f2530">4</text><text x="144" y="18" font-size="16" text-anchor="middle" fill="#1f2530">6</text><text x="192" y="18" font-size="16" text-anchor="middle" fill="#1f2530">8</text><text x="-7" y="-19.5" font-size="16" text-anchor="end" fill="#1f2530">1</text><text x="-7" y="-43.5" font-size="16" text-anchor="end" fill="#1f2530">2</text><text x="-7" y="-67.5" font-size="16" text-anchor="end" fill="#1f2530">3</text><text x="-7" y="-91.5" font-size="16" text-anchor="end" fill="#1f2530">4</text><text x="-7" y="-115.5" font-size="16" text-anchor="end" fill="#1f2530">5</text><text x="-7" y="-139.5" font-size="16" text-anchor="end" fill="#1f2530">6</text><text x="-7" y="-163.5" font-size="16" text-anchor="end" fill="#1f2530">7</text><circle cx="24" cy="-48" r="4" fill="#1f2530"/><text x="18" y="-28" font-size="16" text-anchor="start" fill="#1f2530">Damm</text><circle cx="192" cy="-144" r="4" fill="#1f2530"/><text x="192" y="-154" font-size="16" text-anchor="middle" fill="#1f2530">Äppelträd</text></svg>
:::

::: handskrift
typ: ma2a-ritning
variant: standard
:::

::: textlosning
**a)** Vi använder avståndsformeln

$$
d = \sqrt{(x_2 - x_1)^2 + (y_2 - y_1)^2}
$$

med $(x_1, y_1) = (1, 2)$ och $(x_2, y_2) = (8, 6)$:

$$
d = \sqrt{(8 - 1)^2 + (6 - 2)^2}
$$

$$
d = \sqrt{7^2 + 4^2}
$$

$$
d = \sqrt{49 + 16} = \sqrt{65}
$$

$$
d \approx 8{,}1
$$

En ruta är 1 m, så avståndet är ungefär 8,1 m.

**Svar:** 8,1 m

**b)** Mittpunktens *x*-koordinat är medelvärdet av punkternas *x*-koordinater:

$$
x_\mathrm{m} = \dfrac{x_1 + x_2}{2} = \dfrac{1 + 8}{2} = 4{,}5
$$

Vi gör likadant med *y*-koordinaterna:

$$
y_\mathrm{m} = \dfrac{y_1 + y_2}{2} = \dfrac{2 + 6}{2} = 4
$$

**Svar:** $(4{,}5;\ 4)$
:::
:::

::: variant barn
**På en ritning av förskolans gård är en ruta 1 m i verkligheten. Sandlådan finns i $(2, 2)$ och rutschkanan i $(10, 5)$.<br>a) Hur långt är det mellan sandlådan och rutschkanan? Svara med en decimal.<br>b) En bänk ska stå mitt emellan. Bestäm bänkens koordinater.**

::: figur
<svg viewBox="-27 -149 272 192" width="323" height="228" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="Ett koordinatsystem där en ruta är 1 m. Sandlåda finns i punkten (2, 2) och rutschkana i punkten (10, 5)."><line x1="0" y1="0" x2="0" y2="-120" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="20" y1="0" x2="20" y2="-120" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="40" y1="0" x2="40" y2="-120" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="60" y1="0" x2="60" y2="-120" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="80" y1="0" x2="80" y2="-120" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="100" y1="0" x2="100" y2="-120" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="120" y1="0" x2="120" y2="-120" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="140" y1="0" x2="140" y2="-120" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="160" y1="0" x2="160" y2="-120" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="180" y1="0" x2="180" y2="-120" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="200" y1="0" x2="200" y2="-120" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="220" y1="0" x2="220" y2="-120" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="0" y1="0" x2="220" y2="0" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="0" y1="-20" x2="220" y2="-20" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="0" y1="-40" x2="220" y2="-40" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="0" y1="-60" x2="220" y2="-60" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="0" y1="-80" x2="220" y2="-80" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="0" y1="-100" x2="220" y2="-100" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="0" y1="-120" x2="220" y2="-120" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="0" y1="0" x2="232" y2="0" stroke="#1f2530" stroke-width="1.6"/><polygon points="240,0 230,-4.5 230,4.5" fill="#1f2530"/><line x1="0" y1="0" x2="0" y2="-132" stroke="#1f2530" stroke-width="1.6"/><polygon points="0,-140 -4.5,-130 4.5,-130" fill="#1f2530"/><text x="240" y="-9" font-size="16" text-anchor="end" fill="#1f2530"><tspan font-style="italic">x</tspan></text><text x="240" y="35" font-size="16" text-anchor="end" fill="#1f2530">m</text><text x="9" y="-133" font-size="16" text-anchor="start" fill="#1f2530"><tspan font-style="italic">y</tspan></text><text x="-9" y="-133" font-size="16" text-anchor="end" fill="#1f2530">m</text><text x="40" y="18" font-size="16" text-anchor="middle" fill="#1f2530">2</text><text x="80" y="18" font-size="16" text-anchor="middle" fill="#1f2530">4</text><text x="120" y="18" font-size="16" text-anchor="middle" fill="#1f2530">6</text><text x="160" y="18" font-size="16" text-anchor="middle" fill="#1f2530">8</text><text x="200" y="18" font-size="16" text-anchor="middle" fill="#1f2530">10</text><text x="-7" y="-15.5" font-size="16" text-anchor="end" fill="#1f2530">1</text><text x="-7" y="-35.5" font-size="16" text-anchor="end" fill="#1f2530">2</text><text x="-7" y="-55.5" font-size="16" text-anchor="end" fill="#1f2530">3</text><text x="-7" y="-75.5" font-size="16" text-anchor="end" fill="#1f2530">4</text><text x="-7" y="-95.5" font-size="16" text-anchor="end" fill="#1f2530">5</text><text x="-7" y="-115.5" font-size="16" text-anchor="end" fill="#1f2530">6</text><circle cx="40" cy="-40" r="4" fill="#1f2530"/><text x="34" y="-20" font-size="16" text-anchor="start" fill="#1f2530">Sandlåda</text><circle cx="200" cy="-100" r="4" fill="#1f2530"/><text x="200" y="-110" font-size="16" text-anchor="middle" fill="#1f2530">Rutschkana</text></svg>
:::

::: handskrift
typ: ma2a-ritning
variant: barn
:::

::: textlosning
**a)** Vi använder avståndsformeln

$$
d = \sqrt{(x_2 - x_1)^2 + (y_2 - y_1)^2}
$$

med $(x_1, y_1) = (2, 2)$ och $(x_2, y_2) = (10, 5)$:

$$
d = \sqrt{(10 - 2)^2 + (5 - 2)^2}
$$

$$
d = \sqrt{8^2 + 3^2}
$$

$$
d = \sqrt{64 + 9} = \sqrt{73}
$$

$$
d \approx 8{,}5
$$

En ruta är 1 m, så avståndet är ungefär 8,5 m.

**Svar:** 8,5 m

**b)** Mittpunktens *x*-koordinat är medelvärdet av punkternas *x*-koordinater:

$$
x_\mathrm{m} = \dfrac{x_1 + x_2}{2} = \dfrac{2 + 10}{2} = 6
$$

Vi gör likadant med *y*-koordinaterna:

$$
y_\mathrm{m} = \dfrac{y_1 + y_2}{2} = \dfrac{2 + 5}{2} = 3{,}5
$$

**Svar:** $(6;\ 3{,}5)$
:::
:::

::: variant bygg
**På ritningen till en garagegrund är en ruta 1 m i verkligheten. Två motstående hörn finns i $(1, 2)$ och $(9, 7)$.<br>a) Hur långt är det mellan hörnen? Svara med en decimal.<br>b) En golvbrunn ska ligga mitt emellan hörnen. Bestäm golvbrunnens koordinater.**

::: figur
<svg viewBox="-27 -205 271 248" width="322" height="295" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="Ett koordinatsystem där en ruta är 1 m. Hörn 1 finns i punkten (1, 2) och hörn 2 i punkten (9, 7)."><line x1="0" y1="0" x2="0" y2="-176" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="22" y1="0" x2="22" y2="-176" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="44" y1="0" x2="44" y2="-176" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="66" y1="0" x2="66" y2="-176" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="88" y1="0" x2="88" y2="-176" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="110" y1="0" x2="110" y2="-176" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="132" y1="0" x2="132" y2="-176" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="154" y1="0" x2="154" y2="-176" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="176" y1="0" x2="176" y2="-176" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="198" y1="0" x2="198" y2="-176" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="220" y1="0" x2="220" y2="-176" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="0" y1="0" x2="220" y2="0" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="0" y1="-22" x2="220" y2="-22" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="0" y1="-44" x2="220" y2="-44" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="0" y1="-66" x2="220" y2="-66" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="0" y1="-88" x2="220" y2="-88" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="0" y1="-110" x2="220" y2="-110" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="0" y1="-132" x2="220" y2="-132" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="0" y1="-154" x2="220" y2="-154" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="0" y1="-176" x2="220" y2="-176" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="0" y1="0" x2="232" y2="0" stroke="#1f2530" stroke-width="1.6"/><polygon points="240,0 230,-4.5 230,4.5" fill="#1f2530"/><line x1="0" y1="0" x2="0" y2="-188" stroke="#1f2530" stroke-width="1.6"/><polygon points="0,-196 -4.5,-186 4.5,-186" fill="#1f2530"/><text x="240" y="-9" font-size="16" text-anchor="end" fill="#1f2530"><tspan font-style="italic">x</tspan></text><text x="240" y="35" font-size="16" text-anchor="end" fill="#1f2530">m</text><text x="9" y="-189" font-size="16" text-anchor="start" fill="#1f2530"><tspan font-style="italic">y</tspan></text><text x="-9" y="-189" font-size="16" text-anchor="end" fill="#1f2530">m</text><text x="44" y="18" font-size="16" text-anchor="middle" fill="#1f2530">2</text><text x="88" y="18" font-size="16" text-anchor="middle" fill="#1f2530">4</text><text x="132" y="18" font-size="16" text-anchor="middle" fill="#1f2530">6</text><text x="176" y="18" font-size="16" text-anchor="middle" fill="#1f2530">8</text><text x="220" y="18" font-size="16" text-anchor="middle" fill="#1f2530">10</text><text x="-7" y="-17.5" font-size="16" text-anchor="end" fill="#1f2530">1</text><text x="-7" y="-39.5" font-size="16" text-anchor="end" fill="#1f2530">2</text><text x="-7" y="-61.5" font-size="16" text-anchor="end" fill="#1f2530">3</text><text x="-7" y="-83.5" font-size="16" text-anchor="end" fill="#1f2530">4</text><text x="-7" y="-105.5" font-size="16" text-anchor="end" fill="#1f2530">5</text><text x="-7" y="-127.5" font-size="16" text-anchor="end" fill="#1f2530">6</text><text x="-7" y="-149.5" font-size="16" text-anchor="end" fill="#1f2530">7</text><text x="-7" y="-171.5" font-size="16" text-anchor="end" fill="#1f2530">8</text><circle cx="22" cy="-44" r="4" fill="#1f2530"/><text x="16" y="-24" font-size="16" text-anchor="start" fill="#1f2530">Hörn 1</text><circle cx="198" cy="-154" r="4" fill="#1f2530"/><text x="198" y="-164" font-size="16" text-anchor="middle" fill="#1f2530">Hörn 2</text></svg>
:::

::: handskrift
typ: ma2a-ritning
variant: bygg
:::

::: textlosning
**a)** Vi använder avståndsformeln

$$
d = \sqrt{(x_2 - x_1)^2 + (y_2 - y_1)^2}
$$

med $(x_1, y_1) = (1, 2)$ och $(x_2, y_2) = (9, 7)$:

$$
d = \sqrt{(9 - 1)^2 + (7 - 2)^2}
$$

$$
d = \sqrt{8^2 + 5^2}
$$

$$
d = \sqrt{64 + 25} = \sqrt{89}
$$

$$
d \approx 9{,}4
$$

En ruta är 1 m, så avståndet är ungefär 9,4 m.

**Svar:** 9,4 m

**b)** Mittpunktens *x*-koordinat är medelvärdet av punkternas *x*-koordinater:

$$
x_\mathrm{m} = \dfrac{x_1 + x_2}{2} = \dfrac{1 + 9}{2} = 5
$$

Vi gör likadant med *y*-koordinaterna:

$$
y_\mathrm{m} = \dfrac{y_1 + y_2}{2} = \dfrac{2 + 7}{2} = 4{,}5
$$

**Svar:** $(5;\ 4{,}5)$
:::
:::

::: variant el
**På en elritning är en ruta 1 m i verkligheten. Elcentralen finns i $(1, 3)$ och en lampa i $(10, 7)$.<br>a) Hur långt är det mellan elcentralen och lampan? Svara med en decimal.<br>b) En kopplingsdosa ska sitta mitt emellan. Bestäm kopplingsdosans koordinater.**

::: figur
<svg viewBox="-27 -189 271 232" width="322" height="276" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="Ett koordinatsystem där en ruta är 1 m. Elcentral finns i punkten (1, 3) och lampa i punkten (10, 7)."><line x1="0" y1="0" x2="0" y2="-160" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="20" y1="0" x2="20" y2="-160" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="40" y1="0" x2="40" y2="-160" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="60" y1="0" x2="60" y2="-160" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="80" y1="0" x2="80" y2="-160" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="100" y1="0" x2="100" y2="-160" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="120" y1="0" x2="120" y2="-160" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="140" y1="0" x2="140" y2="-160" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="160" y1="0" x2="160" y2="-160" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="180" y1="0" x2="180" y2="-160" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="200" y1="0" x2="200" y2="-160" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="220" y1="0" x2="220" y2="-160" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="0" y1="0" x2="220" y2="0" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="0" y1="-20" x2="220" y2="-20" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="0" y1="-40" x2="220" y2="-40" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="0" y1="-60" x2="220" y2="-60" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="0" y1="-80" x2="220" y2="-80" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="0" y1="-100" x2="220" y2="-100" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="0" y1="-120" x2="220" y2="-120" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="0" y1="-140" x2="220" y2="-140" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="0" y1="-160" x2="220" y2="-160" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="0" y1="0" x2="232" y2="0" stroke="#1f2530" stroke-width="1.6"/><polygon points="240,0 230,-4.5 230,4.5" fill="#1f2530"/><line x1="0" y1="0" x2="0" y2="-172" stroke="#1f2530" stroke-width="1.6"/><polygon points="0,-180 -4.5,-170 4.5,-170" fill="#1f2530"/><text x="240" y="-9" font-size="16" text-anchor="end" fill="#1f2530"><tspan font-style="italic">x</tspan></text><text x="240" y="35" font-size="16" text-anchor="end" fill="#1f2530">m</text><text x="9" y="-173" font-size="16" text-anchor="start" fill="#1f2530"><tspan font-style="italic">y</tspan></text><text x="-9" y="-173" font-size="16" text-anchor="end" fill="#1f2530">m</text><text x="40" y="18" font-size="16" text-anchor="middle" fill="#1f2530">2</text><text x="80" y="18" font-size="16" text-anchor="middle" fill="#1f2530">4</text><text x="120" y="18" font-size="16" text-anchor="middle" fill="#1f2530">6</text><text x="160" y="18" font-size="16" text-anchor="middle" fill="#1f2530">8</text><text x="200" y="18" font-size="16" text-anchor="middle" fill="#1f2530">10</text><text x="-7" y="-15.5" font-size="16" text-anchor="end" fill="#1f2530">1</text><text x="-7" y="-35.5" font-size="16" text-anchor="end" fill="#1f2530">2</text><text x="-7" y="-55.5" font-size="16" text-anchor="end" fill="#1f2530">3</text><text x="-7" y="-75.5" font-size="16" text-anchor="end" fill="#1f2530">4</text><text x="-7" y="-95.5" font-size="16" text-anchor="end" fill="#1f2530">5</text><text x="-7" y="-115.5" font-size="16" text-anchor="end" fill="#1f2530">6</text><text x="-7" y="-135.5" font-size="16" text-anchor="end" fill="#1f2530">7</text><text x="-7" y="-155.5" font-size="16" text-anchor="end" fill="#1f2530">8</text><circle cx="20" cy="-60" r="4" fill="#1f2530"/><text x="14" y="-40" font-size="16" text-anchor="start" fill="#1f2530">Elcentral</text><circle cx="200" cy="-140" r="4" fill="#1f2530"/><text x="200" y="-150" font-size="16" text-anchor="middle" fill="#1f2530">Lampa</text></svg>
:::

::: handskrift
typ: ma2a-ritning
variant: el
:::

::: textlosning
**a)** Vi använder avståndsformeln

$$
d = \sqrt{(x_2 - x_1)^2 + (y_2 - y_1)^2}
$$

med $(x_1, y_1) = (1, 3)$ och $(x_2, y_2) = (10, 7)$:

$$
d = \sqrt{(10 - 1)^2 + (7 - 3)^2}
$$

$$
d = \sqrt{9^2 + 4^2}
$$

$$
d = \sqrt{81 + 16} = \sqrt{97}
$$

$$
d \approx 9{,}8
$$

En ruta är 1 m, så avståndet är ungefär 9,8 m.

**Svar:** 9,8 m

**b)** Mittpunktens *x*-koordinat är medelvärdet av punkternas *x*-koordinater:

$$
x_\mathrm{m} = \dfrac{x_1 + x_2}{2} = \dfrac{1 + 10}{2} = 5{,}5
$$

Vi gör likadant med *y*-koordinaterna:

$$
y_\mathrm{m} = \dfrac{y_1 + y_2}{2} = \dfrac{3 + 7}{2} = 5
$$

**Svar:** $(5{,}5;\ 5)$
:::
:::

::: variant fordon
**På en karta är en ruta 1 km i verkligheten. En bärgningsfirma har en station i $(3, 2)$ och en i $(12, 8)$.<br>a) Hur långt är det mellan stationerna? Svara med en decimal.<br>b) En bärgningsbil ska stå mitt emellan stationerna. Bestäm bilens koordinater.**

::: figur
<svg viewBox="-35 -182 280 225" width="333" height="267" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="Ett koordinatsystem där en ruta är 1 km. Station 1 finns i punkten (3, 2) och station 2 i punkten (12, 8)."><line x1="0" y1="0" x2="0" y2="-153" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="17" y1="0" x2="17" y2="-153" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="34" y1="0" x2="34" y2="-153" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="51" y1="0" x2="51" y2="-153" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="68" y1="0" x2="68" y2="-153" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="85" y1="0" x2="85" y2="-153" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="102" y1="0" x2="102" y2="-153" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="119" y1="0" x2="119" y2="-153" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="136" y1="0" x2="136" y2="-153" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="153" y1="0" x2="153" y2="-153" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="170" y1="0" x2="170" y2="-153" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="187" y1="0" x2="187" y2="-153" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="204" y1="0" x2="204" y2="-153" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="221" y1="0" x2="221" y2="-153" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="0" y1="0" x2="221" y2="0" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="0" y1="-17" x2="221" y2="-17" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="0" y1="-34" x2="221" y2="-34" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="0" y1="-51" x2="221" y2="-51" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="0" y1="-68" x2="221" y2="-68" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="0" y1="-85" x2="221" y2="-85" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="0" y1="-102" x2="221" y2="-102" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="0" y1="-119" x2="221" y2="-119" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="0" y1="-136" x2="221" y2="-136" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="0" y1="-153" x2="221" y2="-153" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="0" y1="0" x2="233" y2="0" stroke="#1f2530" stroke-width="1.6"/><polygon points="241,0 231,-4.5 231,4.5" fill="#1f2530"/><line x1="0" y1="0" x2="0" y2="-165" stroke="#1f2530" stroke-width="1.6"/><polygon points="0,-173 -4.5,-163 4.5,-163" fill="#1f2530"/><text x="241" y="-9" font-size="16" text-anchor="end" fill="#1f2530"><tspan font-style="italic">x</tspan></text><text x="241" y="35" font-size="16" text-anchor="end" fill="#1f2530">km</text><text x="9" y="-166" font-size="16" text-anchor="start" fill="#1f2530"><tspan font-style="italic">y</tspan></text><text x="-9" y="-166" font-size="16" text-anchor="end" fill="#1f2530">km</text><text x="34" y="18" font-size="16" text-anchor="middle" fill="#1f2530">2</text><text x="68" y="18" font-size="16" text-anchor="middle" fill="#1f2530">4</text><text x="102" y="18" font-size="16" text-anchor="middle" fill="#1f2530">6</text><text x="136" y="18" font-size="16" text-anchor="middle" fill="#1f2530">8</text><text x="170" y="18" font-size="16" text-anchor="middle" fill="#1f2530">10</text><text x="204" y="18" font-size="16" text-anchor="middle" fill="#1f2530">12</text><text x="-7" y="-29.5" font-size="16" text-anchor="end" fill="#1f2530">2</text><text x="-7" y="-63.5" font-size="16" text-anchor="end" fill="#1f2530">4</text><text x="-7" y="-97.5" font-size="16" text-anchor="end" fill="#1f2530">6</text><text x="-7" y="-131.5" font-size="16" text-anchor="end" fill="#1f2530">8</text><circle cx="51" cy="-34" r="4" fill="#1f2530"/><text x="45" y="-14" font-size="16" text-anchor="start" fill="#1f2530">Station 1</text><circle cx="204" cy="-136" r="4" fill="#1f2530"/><text x="204" y="-146" font-size="16" text-anchor="middle" fill="#1f2530">Station 2</text></svg>
:::

::: handskrift
typ: ma2a-ritning
variant: fordon
:::

::: textlosning
**a)** Vi använder avståndsformeln

$$
d = \sqrt{(x_2 - x_1)^2 + (y_2 - y_1)^2}
$$

med $(x_1, y_1) = (3, 2)$ och $(x_2, y_2) = (12, 8)$:

$$
d = \sqrt{(12 - 3)^2 + (8 - 2)^2}
$$

$$
d = \sqrt{9^2 + 6^2}
$$

$$
d = \sqrt{81 + 36} = \sqrt{117}
$$

$$
d \approx 10{,}8
$$

En ruta är 1 km, så avståndet är ungefär 10,8 km.

**Svar:** 10,8 km

**b)** Mittpunktens *x*-koordinat är medelvärdet av punkternas *x*-koordinater:

$$
x_\mathrm{m} = \dfrac{x_1 + x_2}{2} = \dfrac{3 + 12}{2} = 7{,}5
$$

Vi gör likadant med *y*-koordinaterna:

$$
y_\mathrm{m} = \dfrac{y_1 + y_2}{2} = \dfrac{2 + 8}{2} = 5
$$

**Svar:** $(7{,}5;\ 5)$
:::
:::

::: variant frisor
**På en planritning av en salong är en ruta 1 m i verkligheten. Kassan finns i $(1, 2)$ och schamponeringen i $(6, 6)$.<br>a) Hur långt är det mellan kassan och schamponeringen? Svara med en decimal.<br>b) En lampa ska hänga mitt emellan. Bestäm lampans koordinater.**

::: figur
<svg viewBox="-27 -211 233 254" width="277" height="302" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="Ett koordinatsystem där en ruta är 1 m. Kassa finns i punkten (1, 2) och schampo i punkten (6, 6)."><line x1="0" y1="0" x2="0" y2="-182" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="26" y1="0" x2="26" y2="-182" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="52" y1="0" x2="52" y2="-182" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="78" y1="0" x2="78" y2="-182" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="104" y1="0" x2="104" y2="-182" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="130" y1="0" x2="130" y2="-182" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="156" y1="0" x2="156" y2="-182" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="182" y1="0" x2="182" y2="-182" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="0" y1="0" x2="182" y2="0" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="0" y1="-26" x2="182" y2="-26" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="0" y1="-52" x2="182" y2="-52" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="0" y1="-78" x2="182" y2="-78" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="0" y1="-104" x2="182" y2="-104" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="0" y1="-130" x2="182" y2="-130" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="0" y1="-156" x2="182" y2="-156" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="0" y1="-182" x2="182" y2="-182" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="0" y1="0" x2="194" y2="0" stroke="#1f2530" stroke-width="1.6"/><polygon points="202,0 192,-4.5 192,4.5" fill="#1f2530"/><line x1="0" y1="0" x2="0" y2="-194" stroke="#1f2530" stroke-width="1.6"/><polygon points="0,-202 -4.5,-192 4.5,-192" fill="#1f2530"/><text x="202" y="-9" font-size="16" text-anchor="end" fill="#1f2530"><tspan font-style="italic">x</tspan></text><text x="202" y="35" font-size="16" text-anchor="end" fill="#1f2530">m</text><text x="9" y="-195" font-size="16" text-anchor="start" fill="#1f2530"><tspan font-style="italic">y</tspan></text><text x="-9" y="-195" font-size="16" text-anchor="end" fill="#1f2530">m</text><text x="26" y="18" font-size="16" text-anchor="middle" fill="#1f2530">1</text><text x="52" y="18" font-size="16" text-anchor="middle" fill="#1f2530">2</text><text x="78" y="18" font-size="16" text-anchor="middle" fill="#1f2530">3</text><text x="104" y="18" font-size="16" text-anchor="middle" fill="#1f2530">4</text><text x="130" y="18" font-size="16" text-anchor="middle" fill="#1f2530">5</text><text x="156" y="18" font-size="16" text-anchor="middle" fill="#1f2530">6</text><text x="182" y="18" font-size="16" text-anchor="middle" fill="#1f2530">7</text><text x="-7" y="-21.5" font-size="16" text-anchor="end" fill="#1f2530">1</text><text x="-7" y="-47.5" font-size="16" text-anchor="end" fill="#1f2530">2</text><text x="-7" y="-73.5" font-size="16" text-anchor="end" fill="#1f2530">3</text><text x="-7" y="-99.5" font-size="16" text-anchor="end" fill="#1f2530">4</text><text x="-7" y="-125.5" font-size="16" text-anchor="end" fill="#1f2530">5</text><text x="-7" y="-151.5" font-size="16" text-anchor="end" fill="#1f2530">6</text><text x="-7" y="-177.5" font-size="16" text-anchor="end" fill="#1f2530">7</text><circle cx="26" cy="-52" r="4" fill="#1f2530"/><text x="20" y="-32" font-size="16" text-anchor="start" fill="#1f2530">Kassa</text><circle cx="156" cy="-156" r="4" fill="#1f2530"/><text x="156" y="-166" font-size="16" text-anchor="middle" fill="#1f2530">Schampo</text></svg>
:::

::: handskrift
typ: ma2a-ritning
variant: frisor
:::

::: textlosning
**a)** Vi använder avståndsformeln

$$
d = \sqrt{(x_2 - x_1)^2 + (y_2 - y_1)^2}
$$

med $(x_1, y_1) = (1, 2)$ och $(x_2, y_2) = (6, 6)$:

$$
d = \sqrt{(6 - 1)^2 + (6 - 2)^2}
$$

$$
d = \sqrt{5^2 + 4^2}
$$

$$
d = \sqrt{25 + 16} = \sqrt{41}
$$

$$
d \approx 6{,}4
$$

En ruta är 1 m, så avståndet är ungefär 6,4 m.

**Svar:** 6,4 m

**b)** Mittpunktens *x*-koordinat är medelvärdet av punkternas *x*-koordinater:

$$
x_\mathrm{m} = \dfrac{x_1 + x_2}{2} = \dfrac{1 + 6}{2} = 3{,}5
$$

Vi gör likadant med *y*-koordinaterna:

$$
y_\mathrm{m} = \dfrac{y_1 + y_2}{2} = \dfrac{2 + 6}{2} = 4
$$

**Svar:** $(3{,}5;\ 4)$
:::
:::

::: variant handel
**På en planritning av en butik är en ruta 1 m i verkligheten. Ingången finns i $(2, 2)$ och kassan i $(8, 5)$.<br>a) Hur långt är det mellan ingången och kassan? Svara med en decimal.<br>b) Ett kampanjbord ska stå mitt emellan. Bestäm bordets koordinater.**

::: figur
<svg viewBox="-27 -173 267 216" width="317" height="257" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="Ett koordinatsystem där en ruta är 1 m. Ingång finns i punkten (2, 2) och kassa i punkten (8, 5)."><line x1="0" y1="0" x2="0" y2="-144" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="24" y1="0" x2="24" y2="-144" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="48" y1="0" x2="48" y2="-144" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="72" y1="0" x2="72" y2="-144" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="96" y1="0" x2="96" y2="-144" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="120" y1="0" x2="120" y2="-144" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="144" y1="0" x2="144" y2="-144" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="168" y1="0" x2="168" y2="-144" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="192" y1="0" x2="192" y2="-144" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="216" y1="0" x2="216" y2="-144" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="0" y1="0" x2="216" y2="0" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="0" y1="-24" x2="216" y2="-24" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="0" y1="-48" x2="216" y2="-48" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="0" y1="-72" x2="216" y2="-72" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="0" y1="-96" x2="216" y2="-96" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="0" y1="-120" x2="216" y2="-120" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="0" y1="-144" x2="216" y2="-144" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="0" y1="0" x2="228" y2="0" stroke="#1f2530" stroke-width="1.6"/><polygon points="236,0 226,-4.5 226,4.5" fill="#1f2530"/><line x1="0" y1="0" x2="0" y2="-156" stroke="#1f2530" stroke-width="1.6"/><polygon points="0,-164 -4.5,-154 4.5,-154" fill="#1f2530"/><text x="236" y="-9" font-size="16" text-anchor="end" fill="#1f2530"><tspan font-style="italic">x</tspan></text><text x="236" y="35" font-size="16" text-anchor="end" fill="#1f2530">m</text><text x="9" y="-157" font-size="16" text-anchor="start" fill="#1f2530"><tspan font-style="italic">y</tspan></text><text x="-9" y="-157" font-size="16" text-anchor="end" fill="#1f2530">m</text><text x="48" y="18" font-size="16" text-anchor="middle" fill="#1f2530">2</text><text x="96" y="18" font-size="16" text-anchor="middle" fill="#1f2530">4</text><text x="144" y="18" font-size="16" text-anchor="middle" fill="#1f2530">6</text><text x="192" y="18" font-size="16" text-anchor="middle" fill="#1f2530">8</text><text x="-7" y="-19.5" font-size="16" text-anchor="end" fill="#1f2530">1</text><text x="-7" y="-43.5" font-size="16" text-anchor="end" fill="#1f2530">2</text><text x="-7" y="-67.5" font-size="16" text-anchor="end" fill="#1f2530">3</text><text x="-7" y="-91.5" font-size="16" text-anchor="end" fill="#1f2530">4</text><text x="-7" y="-115.5" font-size="16" text-anchor="end" fill="#1f2530">5</text><text x="-7" y="-139.5" font-size="16" text-anchor="end" fill="#1f2530">6</text><circle cx="48" cy="-48" r="4" fill="#1f2530"/><text x="42" y="-28" font-size="16" text-anchor="start" fill="#1f2530">Ingång</text><circle cx="192" cy="-120" r="4" fill="#1f2530"/><text x="192" y="-130" font-size="16" text-anchor="middle" fill="#1f2530">Kassa</text></svg>
:::

::: handskrift
typ: ma2a-ritning
variant: handel
:::

::: textlosning
**a)** Vi använder avståndsformeln

$$
d = \sqrt{(x_2 - x_1)^2 + (y_2 - y_1)^2}
$$

med $(x_1, y_1) = (2, 2)$ och $(x_2, y_2) = (8, 5)$:

$$
d = \sqrt{(8 - 2)^2 + (5 - 2)^2}
$$

$$
d = \sqrt{6^2 + 3^2}
$$

$$
d = \sqrt{36 + 9} = \sqrt{45}
$$

$$
d \approx 6{,}7
$$

En ruta är 1 m, så avståndet är ungefär 6,7 m.

**Svar:** 6,7 m

**b)** Mittpunktens *x*-koordinat är medelvärdet av punkternas *x*-koordinater:

$$
x_\mathrm{m} = \dfrac{x_1 + x_2}{2} = \dfrac{2 + 8}{2} = 5
$$

Vi gör likadant med *y*-koordinaterna:

$$
y_\mathrm{m} = \dfrac{y_1 + y_2}{2} = \dfrac{2 + 5}{2} = 3{,}5
$$

**Svar:** $(5;\ 3{,}5)$
:::
:::

::: variant hotell
**På en planritning av en hotellobby är en ruta 1 m i verkligheten. Receptionen finns i $(2, 2)$ och hissen i $(12, 7)$.<br>a) Hur långt är det mellan receptionen och hissen? Svara med en decimal.<br>b) En skylt ska stå mitt emellan. Bestäm skyltens koordinater.**

::: figur
<svg viewBox="-27 -165 272 208" width="323" height="247" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="Ett koordinatsystem där en ruta är 1 m. Reception finns i punkten (2, 2) och hiss i punkten (12, 7)."><line x1="0" y1="0" x2="0" y2="-136" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="17" y1="0" x2="17" y2="-136" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="34" y1="0" x2="34" y2="-136" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="51" y1="0" x2="51" y2="-136" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="68" y1="0" x2="68" y2="-136" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="85" y1="0" x2="85" y2="-136" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="102" y1="0" x2="102" y2="-136" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="119" y1="0" x2="119" y2="-136" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="136" y1="0" x2="136" y2="-136" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="153" y1="0" x2="153" y2="-136" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="170" y1="0" x2="170" y2="-136" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="187" y1="0" x2="187" y2="-136" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="204" y1="0" x2="204" y2="-136" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="221" y1="0" x2="221" y2="-136" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="0" y1="0" x2="221" y2="0" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="0" y1="-17" x2="221" y2="-17" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="0" y1="-34" x2="221" y2="-34" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="0" y1="-51" x2="221" y2="-51" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="0" y1="-68" x2="221" y2="-68" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="0" y1="-85" x2="221" y2="-85" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="0" y1="-102" x2="221" y2="-102" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="0" y1="-119" x2="221" y2="-119" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="0" y1="-136" x2="221" y2="-136" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="0" y1="0" x2="233" y2="0" stroke="#1f2530" stroke-width="1.6"/><polygon points="241,0 231,-4.5 231,4.5" fill="#1f2530"/><line x1="0" y1="0" x2="0" y2="-148" stroke="#1f2530" stroke-width="1.6"/><polygon points="0,-156 -4.5,-146 4.5,-146" fill="#1f2530"/><text x="241" y="-9" font-size="16" text-anchor="end" fill="#1f2530"><tspan font-style="italic">x</tspan></text><text x="241" y="35" font-size="16" text-anchor="end" fill="#1f2530">m</text><text x="9" y="-149" font-size="16" text-anchor="start" fill="#1f2530"><tspan font-style="italic">y</tspan></text><text x="-9" y="-149" font-size="16" text-anchor="end" fill="#1f2530">m</text><text x="34" y="18" font-size="16" text-anchor="middle" fill="#1f2530">2</text><text x="68" y="18" font-size="16" text-anchor="middle" fill="#1f2530">4</text><text x="102" y="18" font-size="16" text-anchor="middle" fill="#1f2530">6</text><text x="136" y="18" font-size="16" text-anchor="middle" fill="#1f2530">8</text><text x="170" y="18" font-size="16" text-anchor="middle" fill="#1f2530">10</text><text x="204" y="18" font-size="16" text-anchor="middle" fill="#1f2530">12</text><text x="-7" y="-12.5" font-size="16" text-anchor="end" fill="#1f2530">1</text><text x="-7" y="-29.5" font-size="16" text-anchor="end" fill="#1f2530">2</text><text x="-7" y="-46.5" font-size="16" text-anchor="end" fill="#1f2530">3</text><text x="-7" y="-63.5" font-size="16" text-anchor="end" fill="#1f2530">4</text><text x="-7" y="-80.5" font-size="16" text-anchor="end" fill="#1f2530">5</text><text x="-7" y="-97.5" font-size="16" text-anchor="end" fill="#1f2530">6</text><text x="-7" y="-114.5" font-size="16" text-anchor="end" fill="#1f2530">7</text><text x="-7" y="-131.5" font-size="16" text-anchor="end" fill="#1f2530">8</text><circle cx="34" cy="-34" r="4" fill="#1f2530"/><text x="28" y="-14" font-size="16" text-anchor="start" fill="#1f2530">Reception</text><circle cx="204" cy="-119" r="4" fill="#1f2530"/><text x="204" y="-129" font-size="16" text-anchor="middle" fill="#1f2530">Hiss</text></svg>
:::

::: handskrift
typ: ma2a-ritning
variant: hotell
:::

::: textlosning
**a)** Vi använder avståndsformeln

$$
d = \sqrt{(x_2 - x_1)^2 + (y_2 - y_1)^2}
$$

med $(x_1, y_1) = (2, 2)$ och $(x_2, y_2) = (12, 7)$:

$$
d = \sqrt{(12 - 2)^2 + (7 - 2)^2}
$$

$$
d = \sqrt{10^2 + 5^2}
$$

$$
d = \sqrt{100 + 25} = \sqrt{125}
$$

$$
d \approx 11{,}2
$$

En ruta är 1 m, så avståndet är ungefär 11,2 m.

**Svar:** 11,2 m

**b)** Mittpunktens *x*-koordinat är medelvärdet av punkternas *x*-koordinater:

$$
x_\mathrm{m} = \dfrac{x_1 + x_2}{2} = \dfrac{2 + 12}{2} = 7
$$

Vi gör likadant med *y*-koordinaterna:

$$
y_\mathrm{m} = \dfrac{y_1 + y_2}{2} = \dfrac{2 + 7}{2} = 4{,}5
$$

**Svar:** $(7;\ 4{,}5)$
:::
:::

::: variant industri
**En fräsmaskin borrar hål i en plåt. I maskinens koordinatsystem är en ruta 1 cm. Två hål finns i $(3, 2)$ och $(9, 7)$.<br>a) Hur långt är det mellan hålens medelpunkter? Svara med en decimal.<br>b) Ett tredje hål ska borras mitt emellan. Bestäm hålets koordinater.**

::: figur
<svg viewBox="-35 -205 279 248" width="331" height="295" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="Ett koordinatsystem där en ruta är 1 cm. Hål 1 finns i punkten (3, 2) och hål 2 i punkten (9, 7)."><line x1="0" y1="0" x2="0" y2="-176" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="22" y1="0" x2="22" y2="-176" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="44" y1="0" x2="44" y2="-176" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="66" y1="0" x2="66" y2="-176" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="88" y1="0" x2="88" y2="-176" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="110" y1="0" x2="110" y2="-176" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="132" y1="0" x2="132" y2="-176" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="154" y1="0" x2="154" y2="-176" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="176" y1="0" x2="176" y2="-176" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="198" y1="0" x2="198" y2="-176" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="220" y1="0" x2="220" y2="-176" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="0" y1="0" x2="220" y2="0" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="0" y1="-22" x2="220" y2="-22" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="0" y1="-44" x2="220" y2="-44" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="0" y1="-66" x2="220" y2="-66" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="0" y1="-88" x2="220" y2="-88" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="0" y1="-110" x2="220" y2="-110" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="0" y1="-132" x2="220" y2="-132" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="0" y1="-154" x2="220" y2="-154" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="0" y1="-176" x2="220" y2="-176" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="0" y1="0" x2="232" y2="0" stroke="#1f2530" stroke-width="1.6"/><polygon points="240,0 230,-4.5 230,4.5" fill="#1f2530"/><line x1="0" y1="0" x2="0" y2="-188" stroke="#1f2530" stroke-width="1.6"/><polygon points="0,-196 -4.5,-186 4.5,-186" fill="#1f2530"/><text x="240" y="-9" font-size="16" text-anchor="end" fill="#1f2530"><tspan font-style="italic">x</tspan></text><text x="240" y="35" font-size="16" text-anchor="end" fill="#1f2530">cm</text><text x="9" y="-189" font-size="16" text-anchor="start" fill="#1f2530"><tspan font-style="italic">y</tspan></text><text x="-9" y="-189" font-size="16" text-anchor="end" fill="#1f2530">cm</text><text x="44" y="18" font-size="16" text-anchor="middle" fill="#1f2530">2</text><text x="88" y="18" font-size="16" text-anchor="middle" fill="#1f2530">4</text><text x="132" y="18" font-size="16" text-anchor="middle" fill="#1f2530">6</text><text x="176" y="18" font-size="16" text-anchor="middle" fill="#1f2530">8</text><text x="220" y="18" font-size="16" text-anchor="middle" fill="#1f2530">10</text><text x="-7" y="-17.5" font-size="16" text-anchor="end" fill="#1f2530">1</text><text x="-7" y="-39.5" font-size="16" text-anchor="end" fill="#1f2530">2</text><text x="-7" y="-61.5" font-size="16" text-anchor="end" fill="#1f2530">3</text><text x="-7" y="-83.5" font-size="16" text-anchor="end" fill="#1f2530">4</text><text x="-7" y="-105.5" font-size="16" text-anchor="end" fill="#1f2530">5</text><text x="-7" y="-127.5" font-size="16" text-anchor="end" fill="#1f2530">6</text><text x="-7" y="-149.5" font-size="16" text-anchor="end" fill="#1f2530">7</text><text x="-7" y="-171.5" font-size="16" text-anchor="end" fill="#1f2530">8</text><circle cx="66" cy="-44" r="4" fill="#1f2530"/><text x="60" y="-24" font-size="16" text-anchor="start" fill="#1f2530">Hål 1</text><circle cx="198" cy="-154" r="4" fill="#1f2530"/><text x="198" y="-164" font-size="16" text-anchor="middle" fill="#1f2530">Hål 2</text></svg>
:::

::: handskrift
typ: ma2a-ritning
variant: industri
:::

::: textlosning
**a)** Vi använder avståndsformeln

$$
d = \sqrt{(x_2 - x_1)^2 + (y_2 - y_1)^2}
$$

med $(x_1, y_1) = (3, 2)$ och $(x_2, y_2) = (9, 7)$:

$$
d = \sqrt{(9 - 3)^2 + (7 - 2)^2}
$$

$$
d = \sqrt{6^2 + 5^2}
$$

$$
d = \sqrt{36 + 25} = \sqrt{61}
$$

$$
d \approx 7{,}8
$$

En ruta är 1 cm, så avståndet är ungefär 7,8 cm.

**Svar:** 7,8 cm

**b)** Mittpunktens *x*-koordinat är medelvärdet av punkternas *x*-koordinater:

$$
x_\mathrm{m} = \dfrac{x_1 + x_2}{2} = \dfrac{3 + 9}{2} = 6
$$

Vi gör likadant med *y*-koordinaterna:

$$
y_\mathrm{m} = \dfrac{y_1 + y_2}{2} = \dfrac{2 + 7}{2} = 4{,}5
$$

**Svar:** $(6;\ 4{,}5)$
:::
:::

::: variant natur
**På en karta över en hage är en ruta 1 m i verkligheten. Två stolpar i stängslet finns i $(2, 2)$ och $(9, 8)$.<br>a) Hur långt är det mellan stolparna? Svara med en decimal.<br>b) En ny stolpe ska slås ned mitt emellan. Bestäm den nya stolpens koordinater.**

::: figur
<svg viewBox="-27 -227 271 270" width="322" height="321" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="Ett koordinatsystem där en ruta är 1 m. Stolpe 1 finns i punkten (2, 2) och stolpe 2 i punkten (9, 8)."><line x1="0" y1="0" x2="0" y2="-198" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="22" y1="0" x2="22" y2="-198" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="44" y1="0" x2="44" y2="-198" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="66" y1="0" x2="66" y2="-198" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="88" y1="0" x2="88" y2="-198" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="110" y1="0" x2="110" y2="-198" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="132" y1="0" x2="132" y2="-198" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="154" y1="0" x2="154" y2="-198" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="176" y1="0" x2="176" y2="-198" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="198" y1="0" x2="198" y2="-198" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="220" y1="0" x2="220" y2="-198" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="0" y1="0" x2="220" y2="0" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="0" y1="-22" x2="220" y2="-22" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="0" y1="-44" x2="220" y2="-44" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="0" y1="-66" x2="220" y2="-66" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="0" y1="-88" x2="220" y2="-88" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="0" y1="-110" x2="220" y2="-110" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="0" y1="-132" x2="220" y2="-132" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="0" y1="-154" x2="220" y2="-154" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="0" y1="-176" x2="220" y2="-176" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="0" y1="-198" x2="220" y2="-198" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="0" y1="0" x2="232" y2="0" stroke="#1f2530" stroke-width="1.6"/><polygon points="240,0 230,-4.5 230,4.5" fill="#1f2530"/><line x1="0" y1="0" x2="0" y2="-210" stroke="#1f2530" stroke-width="1.6"/><polygon points="0,-218 -4.5,-208 4.5,-208" fill="#1f2530"/><text x="240" y="-9" font-size="16" text-anchor="end" fill="#1f2530"><tspan font-style="italic">x</tspan></text><text x="240" y="35" font-size="16" text-anchor="end" fill="#1f2530">m</text><text x="9" y="-211" font-size="16" text-anchor="start" fill="#1f2530"><tspan font-style="italic">y</tspan></text><text x="-9" y="-211" font-size="16" text-anchor="end" fill="#1f2530">m</text><text x="44" y="18" font-size="16" text-anchor="middle" fill="#1f2530">2</text><text x="88" y="18" font-size="16" text-anchor="middle" fill="#1f2530">4</text><text x="132" y="18" font-size="16" text-anchor="middle" fill="#1f2530">6</text><text x="176" y="18" font-size="16" text-anchor="middle" fill="#1f2530">8</text><text x="220" y="18" font-size="16" text-anchor="middle" fill="#1f2530">10</text><text x="-7" y="-39.5" font-size="16" text-anchor="end" fill="#1f2530">2</text><text x="-7" y="-83.5" font-size="16" text-anchor="end" fill="#1f2530">4</text><text x="-7" y="-127.5" font-size="16" text-anchor="end" fill="#1f2530">6</text><text x="-7" y="-171.5" font-size="16" text-anchor="end" fill="#1f2530">8</text><circle cx="44" cy="-44" r="4" fill="#1f2530"/><text x="38" y="-24" font-size="16" text-anchor="start" fill="#1f2530">Stolpe 1</text><circle cx="198" cy="-176" r="4" fill="#1f2530"/><text x="198" y="-186" font-size="16" text-anchor="middle" fill="#1f2530">Stolpe 2</text></svg>
:::

::: handskrift
typ: ma2a-ritning
variant: natur
:::

::: textlosning
**a)** Vi använder avståndsformeln

$$
d = \sqrt{(x_2 - x_1)^2 + (y_2 - y_1)^2}
$$

med $(x_1, y_1) = (2, 2)$ och $(x_2, y_2) = (9, 8)$:

$$
d = \sqrt{(9 - 2)^2 + (8 - 2)^2}
$$

$$
d = \sqrt{7^2 + 6^2}
$$

$$
d = \sqrt{49 + 36} = \sqrt{85}
$$

$$
d \approx 9{,}2
$$

En ruta är 1 m, så avståndet är ungefär 9,2 m.

**Svar:** 9,2 m

**b)** Mittpunktens *x*-koordinat är medelvärdet av punkternas *x*-koordinater:

$$
x_\mathrm{m} = \dfrac{x_1 + x_2}{2} = \dfrac{2 + 9}{2} = 5{,}5
$$

Vi gör likadant med *y*-koordinaterna:

$$
y_\mathrm{m} = \dfrac{y_1 + y_2}{2} = \dfrac{2 + 8}{2} = 5
$$

**Svar:** $(5{,}5;\ 5)$
:::
:::

::: variant restaurang
**På en planritning av ett kök är en ruta 1 m i verkligheten. Kylskåpet finns i $(1, 2)$ och spisen i $(6, 4)$.<br>a) Hur långt är det mellan kylskåpet och spisen? Svara med en decimal.<br>b) Ett arbetsbord ska stå mitt emellan. Bestäm bordets koordinater.**

::: figur
<svg viewBox="-27 -159 233 202" width="277" height="240" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="Ett koordinatsystem där en ruta är 1 m. Kylskåp finns i punkten (1, 2) och spis i punkten (6, 4)."><line x1="0" y1="0" x2="0" y2="-130" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="26" y1="0" x2="26" y2="-130" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="52" y1="0" x2="52" y2="-130" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="78" y1="0" x2="78" y2="-130" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="104" y1="0" x2="104" y2="-130" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="130" y1="0" x2="130" y2="-130" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="156" y1="0" x2="156" y2="-130" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="182" y1="0" x2="182" y2="-130" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="0" y1="0" x2="182" y2="0" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="0" y1="-26" x2="182" y2="-26" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="0" y1="-52" x2="182" y2="-52" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="0" y1="-78" x2="182" y2="-78" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="0" y1="-104" x2="182" y2="-104" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="0" y1="-130" x2="182" y2="-130" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="0" y1="0" x2="194" y2="0" stroke="#1f2530" stroke-width="1.6"/><polygon points="202,0 192,-4.5 192,4.5" fill="#1f2530"/><line x1="0" y1="0" x2="0" y2="-142" stroke="#1f2530" stroke-width="1.6"/><polygon points="0,-150 -4.5,-140 4.5,-140" fill="#1f2530"/><text x="202" y="-9" font-size="16" text-anchor="end" fill="#1f2530"><tspan font-style="italic">x</tspan></text><text x="202" y="35" font-size="16" text-anchor="end" fill="#1f2530">m</text><text x="9" y="-143" font-size="16" text-anchor="start" fill="#1f2530"><tspan font-style="italic">y</tspan></text><text x="-9" y="-143" font-size="16" text-anchor="end" fill="#1f2530">m</text><text x="26" y="18" font-size="16" text-anchor="middle" fill="#1f2530">1</text><text x="52" y="18" font-size="16" text-anchor="middle" fill="#1f2530">2</text><text x="78" y="18" font-size="16" text-anchor="middle" fill="#1f2530">3</text><text x="104" y="18" font-size="16" text-anchor="middle" fill="#1f2530">4</text><text x="130" y="18" font-size="16" text-anchor="middle" fill="#1f2530">5</text><text x="156" y="18" font-size="16" text-anchor="middle" fill="#1f2530">6</text><text x="182" y="18" font-size="16" text-anchor="middle" fill="#1f2530">7</text><text x="-7" y="-21.5" font-size="16" text-anchor="end" fill="#1f2530">1</text><text x="-7" y="-47.5" font-size="16" text-anchor="end" fill="#1f2530">2</text><text x="-7" y="-73.5" font-size="16" text-anchor="end" fill="#1f2530">3</text><text x="-7" y="-99.5" font-size="16" text-anchor="end" fill="#1f2530">4</text><text x="-7" y="-125.5" font-size="16" text-anchor="end" fill="#1f2530">5</text><circle cx="26" cy="-52" r="4" fill="#1f2530"/><text x="20" y="-32" font-size="16" text-anchor="start" fill="#1f2530">Kylskåp</text><circle cx="156" cy="-104" r="4" fill="#1f2530"/><text x="156" y="-114" font-size="16" text-anchor="middle" fill="#1f2530">Spis</text></svg>
:::

::: handskrift
typ: ma2a-ritning
variant: restaurang
:::

::: textlosning
**a)** Vi använder avståndsformeln

$$
d = \sqrt{(x_2 - x_1)^2 + (y_2 - y_1)^2}
$$

med $(x_1, y_1) = (1, 2)$ och $(x_2, y_2) = (6, 4)$:

$$
d = \sqrt{(6 - 1)^2 + (4 - 2)^2}
$$

$$
d = \sqrt{5^2 + 2^2}
$$

$$
d = \sqrt{25 + 4} = \sqrt{29}
$$

$$
d \approx 5{,}4
$$

En ruta är 1 m, så avståndet är ungefär 5,4 m.

**Svar:** 5,4 m

**b)** Mittpunktens *x*-koordinat är medelvärdet av punkternas *x*-koordinater:

$$
x_\mathrm{m} = \dfrac{x_1 + x_2}{2} = \dfrac{1 + 6}{2} = 3{,}5
$$

Vi gör likadant med *y*-koordinaterna:

$$
y_\mathrm{m} = \dfrac{y_1 + y_2}{2} = \dfrac{2 + 4}{2} = 3
$$

**Svar:** $(3{,}5;\ 3)$
:::
:::

::: variant vvs
**På en rörritning är en ruta 1 m i verkligheten. Vattenmätaren finns i $(2, 2)$ och varmvattenberedaren i $(6, 9)$.<br>a) Hur långt är det mellan vattenmätaren och beredaren? Svara med en decimal.<br>b) En ventil ska sitta mitt emellan. Bestäm ventilens koordinater.**

::: figur
<svg viewBox="-29 -289 235 332" width="279" height="394" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="Ett koordinatsystem där en ruta är 1 m. Vattenmätare finns i punkten (2, 2) och beredare i punkten (6, 9)."><line x1="0" y1="0" x2="0" y2="-260" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="26" y1="0" x2="26" y2="-260" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="52" y1="0" x2="52" y2="-260" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="78" y1="0" x2="78" y2="-260" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="104" y1="0" x2="104" y2="-260" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="130" y1="0" x2="130" y2="-260" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="156" y1="0" x2="156" y2="-260" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="182" y1="0" x2="182" y2="-260" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="0" y1="0" x2="182" y2="0" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="0" y1="-26" x2="182" y2="-26" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="0" y1="-52" x2="182" y2="-52" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="0" y1="-78" x2="182" y2="-78" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="0" y1="-104" x2="182" y2="-104" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="0" y1="-130" x2="182" y2="-130" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="0" y1="-156" x2="182" y2="-156" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="0" y1="-182" x2="182" y2="-182" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="0" y1="-208" x2="182" y2="-208" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="0" y1="-234" x2="182" y2="-234" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="0" y1="-260" x2="182" y2="-260" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="0" y1="0" x2="194" y2="0" stroke="#1f2530" stroke-width="1.6"/><polygon points="202,0 192,-4.5 192,4.5" fill="#1f2530"/><line x1="0" y1="0" x2="0" y2="-272" stroke="#1f2530" stroke-width="1.6"/><polygon points="0,-280 -4.5,-270 4.5,-270" fill="#1f2530"/><text x="202" y="-9" font-size="16" text-anchor="end" fill="#1f2530"><tspan font-style="italic">x</tspan></text><text x="202" y="35" font-size="16" text-anchor="end" fill="#1f2530">m</text><text x="9" y="-273" font-size="16" text-anchor="start" fill="#1f2530"><tspan font-style="italic">y</tspan></text><text x="-9" y="-273" font-size="16" text-anchor="end" fill="#1f2530">m</text><text x="26" y="18" font-size="16" text-anchor="middle" fill="#1f2530">1</text><text x="52" y="18" font-size="16" text-anchor="middle" fill="#1f2530">2</text><text x="78" y="18" font-size="16" text-anchor="middle" fill="#1f2530">3</text><text x="104" y="18" font-size="16" text-anchor="middle" fill="#1f2530">4</text><text x="130" y="18" font-size="16" text-anchor="middle" fill="#1f2530">5</text><text x="156" y="18" font-size="16" text-anchor="middle" fill="#1f2530">6</text><text x="182" y="18" font-size="16" text-anchor="middle" fill="#1f2530">7</text><text x="-7" y="-47.5" font-size="16" text-anchor="end" fill="#1f2530">2</text><text x="-7" y="-99.5" font-size="16" text-anchor="end" fill="#1f2530">4</text><text x="-7" y="-151.5" font-size="16" text-anchor="end" fill="#1f2530">6</text><text x="-7" y="-203.5" font-size="16" text-anchor="end" fill="#1f2530">8</text><text x="-7" y="-255.5" font-size="16" text-anchor="end" fill="#1f2530">10</text><circle cx="52" cy="-52" r="4" fill="#1f2530"/><text x="46" y="-32" font-size="16" text-anchor="start" fill="#1f2530">Vattenmätare</text><circle cx="156" cy="-234" r="4" fill="#1f2530"/><text x="156" y="-244" font-size="16" text-anchor="middle" fill="#1f2530">Beredare</text></svg>
:::

::: handskrift
typ: ma2a-ritning
variant: vvs
:::

::: textlosning
**a)** Vi använder avståndsformeln

$$
d = \sqrt{(x_2 - x_1)^2 + (y_2 - y_1)^2}
$$

med $(x_1, y_1) = (2, 2)$ och $(x_2, y_2) = (6, 9)$:

$$
d = \sqrt{(6 - 2)^2 + (9 - 2)^2}
$$

$$
d = \sqrt{4^2 + 7^2}
$$

$$
d = \sqrt{16 + 49} = \sqrt{65}
$$

$$
d \approx 8{,}1
$$

En ruta är 1 m, så avståndet är ungefär 8,1 m.

**Svar:** 8,1 m

**b)** Mittpunktens *x*-koordinat är medelvärdet av punkternas *x*-koordinater:

$$
x_\mathrm{m} = \dfrac{x_1 + x_2}{2} = \dfrac{2 + 6}{2} = 4
$$

Vi gör likadant med *y*-koordinaterna:

$$
y_\mathrm{m} = \dfrac{y_1 + y_2}{2} = \dfrac{2 + 9}{2} = 5{,}5
$$

**Svar:** $(4;\ 5{,}5)$
:::
:::

::: variant vard
**En patient tränar på att gå i en gymnastiksal. På ritningen är en ruta 1 m i verkligheten. En stol står i $(1, 2)$ och en kon i $(9, 9)$.<br>a) Hur långt är det mellan stolen och konen? Svara med en decimal.<br>b) En extra stol för vila ska stå mitt emellan. Bestäm den stolens koordinater.**

::: figur
<svg viewBox="-29 -249 273 292" width="324" height="347" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="Ett koordinatsystem där en ruta är 1 m. Stol finns i punkten (1, 2) och kon i punkten (9, 9)."><line x1="0" y1="0" x2="0" y2="-220" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="22" y1="0" x2="22" y2="-220" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="44" y1="0" x2="44" y2="-220" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="66" y1="0" x2="66" y2="-220" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="88" y1="0" x2="88" y2="-220" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="110" y1="0" x2="110" y2="-220" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="132" y1="0" x2="132" y2="-220" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="154" y1="0" x2="154" y2="-220" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="176" y1="0" x2="176" y2="-220" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="198" y1="0" x2="198" y2="-220" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="220" y1="0" x2="220" y2="-220" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="0" y1="0" x2="220" y2="0" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="0" y1="-22" x2="220" y2="-22" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="0" y1="-44" x2="220" y2="-44" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="0" y1="-66" x2="220" y2="-66" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="0" y1="-88" x2="220" y2="-88" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="0" y1="-110" x2="220" y2="-110" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="0" y1="-132" x2="220" y2="-132" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="0" y1="-154" x2="220" y2="-154" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="0" y1="-176" x2="220" y2="-176" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="0" y1="-198" x2="220" y2="-198" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="0" y1="-220" x2="220" y2="-220" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="0" y1="0" x2="232" y2="0" stroke="#1f2530" stroke-width="1.6"/><polygon points="240,0 230,-4.5 230,4.5" fill="#1f2530"/><line x1="0" y1="0" x2="0" y2="-232" stroke="#1f2530" stroke-width="1.6"/><polygon points="0,-240 -4.5,-230 4.5,-230" fill="#1f2530"/><text x="240" y="-9" font-size="16" text-anchor="end" fill="#1f2530"><tspan font-style="italic">x</tspan></text><text x="240" y="35" font-size="16" text-anchor="end" fill="#1f2530">m</text><text x="9" y="-233" font-size="16" text-anchor="start" fill="#1f2530"><tspan font-style="italic">y</tspan></text><text x="-9" y="-233" font-size="16" text-anchor="end" fill="#1f2530">m</text><text x="44" y="18" font-size="16" text-anchor="middle" fill="#1f2530">2</text><text x="88" y="18" font-size="16" text-anchor="middle" fill="#1f2530">4</text><text x="132" y="18" font-size="16" text-anchor="middle" fill="#1f2530">6</text><text x="176" y="18" font-size="16" text-anchor="middle" fill="#1f2530">8</text><text x="220" y="18" font-size="16" text-anchor="middle" fill="#1f2530">10</text><text x="-7" y="-39.5" font-size="16" text-anchor="end" fill="#1f2530">2</text><text x="-7" y="-83.5" font-size="16" text-anchor="end" fill="#1f2530">4</text><text x="-7" y="-127.5" font-size="16" text-anchor="end" fill="#1f2530">6</text><text x="-7" y="-171.5" font-size="16" text-anchor="end" fill="#1f2530">8</text><text x="-7" y="-215.5" font-size="16" text-anchor="end" fill="#1f2530">10</text><circle cx="22" cy="-44" r="4" fill="#1f2530"/><text x="16" y="-24" font-size="16" text-anchor="start" fill="#1f2530">Stol</text><circle cx="198" cy="-198" r="4" fill="#1f2530"/><text x="198" y="-208" font-size="16" text-anchor="middle" fill="#1f2530">Kon</text></svg>
:::

::: handskrift
typ: ma2a-ritning
variant: vard
:::

::: textlosning
**a)** Vi använder avståndsformeln

$$
d = \sqrt{(x_2 - x_1)^2 + (y_2 - y_1)^2}
$$

med $(x_1, y_1) = (1, 2)$ och $(x_2, y_2) = (9, 9)$:

$$
d = \sqrt{(9 - 1)^2 + (9 - 2)^2}
$$

$$
d = \sqrt{8^2 + 7^2}
$$

$$
d = \sqrt{64 + 49} = \sqrt{113}
$$

$$
d \approx 10{,}6
$$

En ruta är 1 m, så avståndet är ungefär 10,6 m.

**Svar:** 10,6 m

**b)** Mittpunktens *x*-koordinat är medelvärdet av punkternas *x*-koordinater:

$$
x_\mathrm{m} = \dfrac{x_1 + x_2}{2} = \dfrac{1 + 9}{2} = 5
$$

Vi gör likadant med *y*-koordinaterna:

$$
y_\mathrm{m} = \dfrac{y_1 + y_2}{2} = \dfrac{2 + 9}{2} = 5{,}5
$$

**Svar:** $(5;\ 5{,}5)$
:::
:::
:::

## Avståndet i kvadrat

Ibland räcker det att räkna ut $d^2$, avståndet i kvadrat. Då slipper vi dra roten ur:

$$
d^2 = (x_2 - x_1)^2 + (y_2 - y_1)^2
$$

Det passar bra när vi ska undersöka om en triangel är rätvinklig, eftersom Pythagoras sats handlar
om sidornas kvadrater. Det passar också när avståndet är känt och en koordinat är okänd.

::: exempel "Exempel 3 — Är triangeln rätvinklig? (Mellan)"
hjälpmedel: utan
**En triangel har hörnen $A = (1, 2)$, $B = (5, 4)$ och $C = (3, 8)$. Undersök om triangeln är rätvinklig.**

::: figur
<svg viewBox="-20 -263 200 289" width="238" height="343" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="En triangel i ett koordinatsystem med hörnen A i (1, 2), B i (5, 4) och C i (3, 8)."><polygon points="26,-52 130,-104 78,-208" fill="#e4edfa"/><line x1="0" y1="0" x2="0" y2="-234" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="26" y1="0" x2="26" y2="-234" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="52" y1="0" x2="52" y2="-234" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="78" y1="0" x2="78" y2="-234" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="104" y1="0" x2="104" y2="-234" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="130" y1="0" x2="130" y2="-234" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="156" y1="0" x2="156" y2="-234" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="0" y1="0" x2="156" y2="0" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="0" y1="-26" x2="156" y2="-26" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="0" y1="-52" x2="156" y2="-52" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="0" y1="-78" x2="156" y2="-78" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="0" y1="-104" x2="156" y2="-104" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="0" y1="-130" x2="156" y2="-130" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="0" y1="-156" x2="156" y2="-156" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="0" y1="-182" x2="156" y2="-182" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="0" y1="-208" x2="156" y2="-208" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="0" y1="-234" x2="156" y2="-234" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="0" y1="0" x2="168" y2="0" stroke="#1f2530" stroke-width="1.6"/><polygon points="176,0 166,-4.5 166,4.5" fill="#1f2530"/><line x1="0" y1="0" x2="0" y2="-246" stroke="#1f2530" stroke-width="1.6"/><polygon points="0,-254 -4.5,-244 4.5,-244" fill="#1f2530"/><text x="176" y="-9" font-size="16" text-anchor="end" fill="#1f2530"><tspan font-style="italic">x</tspan></text><text x="9" y="-247" font-size="16" text-anchor="start" fill="#1f2530"><tspan font-style="italic">y</tspan></text><text x="26" y="18" font-size="16" text-anchor="middle" fill="#1f2530">1</text><text x="52" y="18" font-size="16" text-anchor="middle" fill="#1f2530">2</text><text x="78" y="18" font-size="16" text-anchor="middle" fill="#1f2530">3</text><text x="104" y="18" font-size="16" text-anchor="middle" fill="#1f2530">4</text><text x="130" y="18" font-size="16" text-anchor="middle" fill="#1f2530">5</text><text x="156" y="18" font-size="16" text-anchor="middle" fill="#1f2530">6</text><text x="-7" y="-21.5" font-size="16" text-anchor="end" fill="#1f2530">1</text><text x="-7" y="-47.5" font-size="16" text-anchor="end" fill="#1f2530">2</text><text x="-7" y="-73.5" font-size="16" text-anchor="end" fill="#1f2530">3</text><text x="-7" y="-99.5" font-size="16" text-anchor="end" fill="#1f2530">4</text><text x="-7" y="-125.5" font-size="16" text-anchor="end" fill="#1f2530">5</text><text x="-7" y="-151.5" font-size="16" text-anchor="end" fill="#1f2530">6</text><text x="-7" y="-177.5" font-size="16" text-anchor="end" fill="#1f2530">7</text><text x="-7" y="-203.5" font-size="16" text-anchor="end" fill="#1f2530">8</text><text x="-7" y="-229.5" font-size="16" text-anchor="end" fill="#1f2530">9</text><line x1="26" y1="-52" x2="130" y2="-104" stroke="#2563c9" stroke-width="2.4"/><line x1="78" y1="-208" x2="130" y2="-104" stroke="#2563c9" stroke-width="2.4"/><line x1="26" y1="-52" x2="78" y2="-208" stroke="#2563c9" stroke-width="2.4"/><circle cx="26" cy="-52" r="4" fill="#1f2530"/><text x="26" y="-32" font-size="16" text-anchor="middle" fill="#1f2530">A</text><circle cx="130" cy="-104" r="4" fill="#1f2530"/><text x="139" y="-99" font-size="16" text-anchor="start" fill="#1f2530">B</text><circle cx="78" cy="-208" r="4" fill="#1f2530"/><text x="78" y="-218" font-size="16" text-anchor="middle" fill="#1f2530">C</text></svg>
:::

::: handskrift
typ: ma2a-hornkoord
:::

::: textlosning
Vi räknar ut varje sida i kvadrat med $d^2 = (x_2 - x_1)^2 + (y_2 - y_1)^2$.

Sidan $AB$, från $(1, 2)$ till $(5, 4)$:

$$
AB^2 = (5 - 1)^2 + (4 - 2)^2
$$

$$
AB^2 = 4^2 + 2^2 = 16 + 4 = 20
$$

Sidan $BC$, från $(5, 4)$ till $(3, 8)$:

$$
BC^2 = (3 - 5)^2 + (8 - 4)^2
$$

$$
BC^2 = (-2)^2 + 4^2 = 4 + 16 = 20
$$

Sidan $AC$, från $(1, 2)$ till $(3, 8)$:

$$
AC^2 = (3 - 1)^2 + (8 - 2)^2
$$

$$
AC^2 = 2^2 + 6^2 = 4 + 36 = 40
$$

$AC$ är den längsta sidan. Vi undersöker om de två andra sidornas kvadrater tillsammans blir 40:

$$
AB^2 + BC^2 = 20 + 20 = 40
$$

Det är lika mycket som $AC^2$. Pythagoras sats stämmer, så vinkeln mitt emot $AC$ är rät. Det är vinkeln vid $B$.

**Svar:** Ja, triangeln är rätvinklig. Den räta vinkeln är vid $B$.
:::
:::

::: exempel "Exempel 4 — En okänd koordinat (Avancerad)"
hjälpmedel: utan
**Punkten $P = (x, 5)$ ligger på avståndet 5 l.e. från punkten $A = (1, 2)$. Bestäm alla värden som $x$ kan ha.**

::: handskrift
typ: ma2a-okandkoord
:::

::: textlosning
Avståndet är känt, $d = 5$. Vi sätter in punkterna i $d^2 = (x_2 - x_1)^2 + (y_2 - y_1)^2$:

$$
5^2 = (x - 1)^2 + (5 - 2)^2
$$

$$
25 = (x - 1)^2 + 9
$$

Parentesen ska stå ensam. Vi subtraherar 9 i båda led:

$$
25 \mathbin{\mathbf{-}} \mathbf{9} = (x - 1)^2 + 9 \mathbin{\mathbf{-}} \mathbf{9}
$$

$$
16 = (x - 1)^2
$$

Vi byter plats på leden och drar roten ur båda led:

$$
x - 1 = \pm\sqrt{16}
$$

$$
x - 1 = \pm 4
$$

Det är två ekvationer. I båda adderar vi 1 i båda led. Den första är

$$
x - 1 = 4
$$

$$
x - 1 \mathbin{\mathbf{+}} \mathbf{1} = 4 \mathbin{\mathbf{+}} \mathbf{1}
$$

$$
x_1 = 5
$$

Den andra är

$$
x - 1 = -4
$$

$$
x - 1 \mathbin{\mathbf{+}} \mathbf{1} = -4 \mathbin{\mathbf{+}} \mathbf{1}
$$

$$
x_2 = -3
$$

Här passar båda lösningarna, för en koordinat får vara negativ. $P$ kan ligga till höger eller till vänster om $A$:

::: figur
<svg viewBox="-106 -167 268 193" width="318" height="229" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="Punkten A i (1, 2) och de två punkterna (5, 5) och (−3, 5). Avståndet från A är 5 till båda."><line x1="-92" y1="0" x2="-92" y2="-138" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="-69" y1="0" x2="-69" y2="-138" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="-46" y1="0" x2="-46" y2="-138" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="-23" y1="0" x2="-23" y2="-138" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="0" y1="0" x2="0" y2="-138" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="23" y1="0" x2="23" y2="-138" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="46" y1="0" x2="46" y2="-138" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="69" y1="0" x2="69" y2="-138" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="92" y1="0" x2="92" y2="-138" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="115" y1="0" x2="115" y2="-138" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="138" y1="0" x2="138" y2="-138" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="-92" y1="0" x2="138" y2="0" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="-92" y1="-23" x2="138" y2="-23" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="-92" y1="-46" x2="138" y2="-46" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="-92" y1="-69" x2="138" y2="-69" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="-92" y1="-92" x2="138" y2="-92" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="-92" y1="-115" x2="138" y2="-115" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="-92" y1="-138" x2="138" y2="-138" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="-100" y1="0" x2="150" y2="0" stroke="#1f2530" stroke-width="1.6"/><polygon points="158,0 148,-4.5 148,4.5" fill="#1f2530"/><line x1="0" y1="0" x2="0" y2="-150" stroke="#1f2530" stroke-width="1.6"/><polygon points="0,-158 -4.5,-148 4.5,-148" fill="#1f2530"/><text x="158" y="-9" font-size="16" text-anchor="end" fill="#1f2530"><tspan font-style="italic">x</tspan></text><text x="9" y="-151" font-size="16" text-anchor="start" fill="#1f2530"><tspan font-style="italic">y</tspan></text><text x="-92" y="18" font-size="16" text-anchor="middle" fill="#1f2530">−4</text><text x="-46" y="18" font-size="16" text-anchor="middle" fill="#1f2530">−2</text><text x="46" y="18" font-size="16" text-anchor="middle" fill="#1f2530">2</text><text x="92" y="18" font-size="16" text-anchor="middle" fill="#1f2530">4</text><text x="138" y="18" font-size="16" text-anchor="middle" fill="#1f2530">6</text><text x="-7" y="-18.5" font-size="16" text-anchor="end" fill="#1f2530">1</text><text x="-7" y="-41.5" font-size="16" text-anchor="end" fill="#1f2530">2</text><text x="-7" y="-87.5" font-size="16" text-anchor="end" fill="#1f2530">4</text><text x="-7" y="-110.5" font-size="16" text-anchor="end" fill="#1f2530">5</text><text x="-7" y="-133.5" font-size="16" text-anchor="end" fill="#1f2530">6</text><line x1="23" y1="-46" x2="115" y2="-115" stroke="#2563c9" stroke-width="2.4"/><text x="77" y="-72.5" font-size="16" text-anchor="start" fill="#2563c9" font-weight="600">5</text><line x1="-69" y1="-115" x2="23" y2="-46" stroke="#2563c9" stroke-width="2.4"/><text x="-31.1" y="-72.5" font-size="16" text-anchor="end" fill="#2563c9" font-weight="600">5</text><circle cx="23" cy="-46" r="4" fill="#1f2530"/><text x="23" y="-26" font-size="16" text-anchor="middle" fill="#1f2530">A</text><circle cx="115" cy="-115" r="4" fill="#1f2530"/><text x="115" y="-125" font-size="16" text-anchor="middle" fill="#1f2530">(5, 5)</text><circle cx="-69" cy="-115" r="4" fill="#1f2530"/><text x="-69" y="-125" font-size="16" text-anchor="middle" fill="#1f2530">(−3, 5)</text></svg>
:::

**Svar:** $x_1 = 5$ och $x_2 = -3$
:::
:::

::: sammanfattning "Sammanfattning"
::: sampunkt "Avståndsformeln"
- $d = \sqrt{(x_2 - x_1)^2 + (y_2 - y_1)^2}$
- Det är Pythagoras sats. Skillnaderna är kateterna.
- Vilken punkt som är först spelar ingen roll.
:::

::: sampunkt "Mittpunktsformeln"
- $x_\mathrm{m} = \dfrac{x_1 + x_2}{2}$
- $y_\mathrm{m} = \dfrac{y_1 + y_2}{2}$
- Medelvärdet av koordinaterna.
:::

::: sampunkt "Negativa koordinater"
- Sätt negativa tal inom parentes.
- $5 - (-3) = 5 + 3 = 8$
- $(-2)^2 = 4$
:::

::: sampunkt "Avståndet i kvadrat"
- Rätvinklig triangel: de två minsta kvadraterna blir tillsammans den största.
- Okänd koordinat: sätt in avståndet och lös ekvationen. Den kan ha två lösningar.
:::
:::
