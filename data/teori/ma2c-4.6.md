---
id: ma2c-4.6
title: Koordinatgeometri
course: Matematik nivå 2c
chapter: Geometri
chapterNumber: 4
section: '4.6'
---

# Koordinatgeometri

I ett koordinatsystem beskrivs varje punkt med två tal. Därför går det
att räkna på geometriska figurer utan att mäta i dem. Det kallas
**koordinatgeometri**.

Längder i ett koordinatsystem anges i **längdenheter**, som förkortas
l.e. En längdenhet är avståndet mellan 0 och 1 på axlarna.

## Avståndet mellan två punkter

Hur långt är det mellan punkterna $(-4, 2)$ och $(5, 7)$? Vi ritar en
vågrät och en lodrät sträcka, så att avståndet $d$ blir hypotenusa i en
rätvinklig triangel som i figuren nedan.

::: figur
<svg viewBox="4 0 212 172" width="307" height="249" xmlns="http://www.w3.org/2000/svg" role="img" font-family="Poppins, system-ui, sans-serif" aria-label="Ett koordinatsystem med punkterna minus 4, 2 och 5, 7. En vågrät sträcka med längden 9 och en lodrät sträcka med längden 5 bildar tillsammans med avståndet d en rätvinklig triangel, där d är hypotenusan."><line x1="10" y1="150" x2="10" y2="14" stroke="rgba(31,37,48,0.13)" stroke-width="1"/><line x1="27" y1="150" x2="27" y2="14" stroke="rgba(31,37,48,0.13)" stroke-width="1"/><line x1="44" y1="150" x2="44" y2="14" stroke="rgba(31,37,48,0.13)" stroke-width="1"/><line x1="61" y1="150" x2="61" y2="14" stroke="rgba(31,37,48,0.13)" stroke-width="1"/><line x1="78" y1="150" x2="78" y2="14" stroke="rgba(31,37,48,0.13)" stroke-width="1"/><line x1="95" y1="150" x2="95" y2="14" stroke="rgba(31,37,48,0.13)" stroke-width="1"/><line x1="112" y1="150" x2="112" y2="14" stroke="rgba(31,37,48,0.13)" stroke-width="1"/><line x1="129" y1="150" x2="129" y2="14" stroke="rgba(31,37,48,0.13)" stroke-width="1"/><line x1="146" y1="150" x2="146" y2="14" stroke="rgba(31,37,48,0.13)" stroke-width="1"/><line x1="163" y1="150" x2="163" y2="14" stroke="rgba(31,37,48,0.13)" stroke-width="1"/><line x1="180" y1="150" x2="180" y2="14" stroke="rgba(31,37,48,0.13)" stroke-width="1"/><line x1="197" y1="150" x2="197" y2="14" stroke="rgba(31,37,48,0.13)" stroke-width="1"/><line x1="10" y1="150" x2="197" y2="150" stroke="rgba(31,37,48,0.13)" stroke-width="1"/><line x1="10" y1="133" x2="197" y2="133" stroke="rgba(31,37,48,0.13)" stroke-width="1"/><line x1="10" y1="116" x2="197" y2="116" stroke="rgba(31,37,48,0.13)" stroke-width="1"/><line x1="10" y1="99" x2="197" y2="99" stroke="rgba(31,37,48,0.13)" stroke-width="1"/><line x1="10" y1="82" x2="197" y2="82" stroke="rgba(31,37,48,0.13)" stroke-width="1"/><line x1="10" y1="65" x2="197" y2="65" stroke="rgba(31,37,48,0.13)" stroke-width="1"/><line x1="10" y1="48" x2="197" y2="48" stroke="rgba(31,37,48,0.13)" stroke-width="1"/><line x1="10" y1="31" x2="197" y2="31" stroke="rgba(31,37,48,0.13)" stroke-width="1"/><line x1="10" y1="14" x2="197" y2="14" stroke="rgba(31,37,48,0.13)" stroke-width="1"/><line x1="10" y1="150" x2="203" y2="150" stroke="#1f2530" stroke-width="1.4"/><polygon points="211,150 202,146 202,154" fill="#1f2530"/><line x1="95" y1="150" x2="95" y2="8" stroke="#1f2530" stroke-width="1.4"/><polygon points="95,0 91,9 99,9" fill="#1f2530"/><text x="211" y="167" font-size="13" text-anchor="end" fill="#1f2530"><tspan font-style="italic">x</tspan></text><text x="103" y="8" font-size="13" text-anchor="start" fill="#1f2530"><tspan font-style="italic">y</tspan></text><line x1="27" y1="116" x2="180" y2="116" stroke="#1f2530" stroke-width="1.6" stroke-dasharray="5 4"/><line x1="180" y1="116" x2="180" y2="31" stroke="#1f2530" stroke-width="1.6" stroke-dasharray="5 4"/><path d="M 171,116 L 171,107 L 180,107" fill="none" stroke="#1f2530" stroke-width="1.1"/><line x1="27" y1="116" x2="180" y2="31" stroke="#2563c9" stroke-width="2.2"/><circle cx="27" cy="116" r="3.2" fill="#1f2530"/><circle cx="180" cy="31" r="3.2" fill="#1f2530"/><text x="27" y="133" font-size="13" text-anchor="middle" fill="#1f2530">(−4, 2)</text><text x="182" y="22" font-size="13" text-anchor="middle" fill="#1f2530">(5, 7)</text><text x="129" y="131" font-size="13" text-anchor="middle" fill="#1f2530">9</text><text x="186" y="77.5" font-size="13" text-anchor="start" fill="#1f2530">5</text><text x="118.8" y="58" font-size="13" text-anchor="end" fill="#2563c9"><tspan font-style="italic">d</tspan></text></svg>
:::

Den vågräta kateten går från $x = -4$ till $x = 5$. Den lodräta kateten
går från $y = 2$ till $y = 7$. Kateternas längder är

$$
5 - (-4) = 9 \quad \text{och} \quad 7 - 2 = 5
$$

Pythagoras sats ger

$$
d^2 = 9^2 + 5^2 = 81 + 25 = 106
$$

Ett avstånd är aldrig negativt, så vi använder bara den positiva roten.

$$
d = \sqrt{106} \approx 10{,}3
$$

Avståndet är ungefär 10,3 l.e. Samma metod fungerar för alla punkter och
ger **avståndsformeln**.

::: formel "Avståndsformeln"
Avståndet $d$ mellan punkterna $(x_1, y_1)$ och $(x_2, y_2)$ är

$$
d = \sqrt{(x_2 - x_1)^2 + (y_2 - y_1)^2}
$$

::: härledning "Härledning — Avståndsformeln"
Vi gör på samma sätt som ovan, men med bokstäver i stället för tal.

::: figur
<svg viewBox="2 6 184 108" width="267" height="157" xmlns="http://www.w3.org/2000/svg" role="img" font-family="Poppins, system-ui, sans-serif" aria-label="Punkterna x 1, y 1 och x 2, y 2 förbundna med sträckan d. Den är hypotenusa i en rätvinklig triangel med kateterna x 2 minus x 1 och y 2 minus y 1."><line x1="28" y1="90" x2="130" y2="90" stroke="#1f2530" stroke-width="1.5" stroke-dasharray="5 4"/><line x1="130" y1="90" x2="130" y2="28" stroke="#1f2530" stroke-width="1.5" stroke-dasharray="5 4"/><path d="M 121,90 L 121,81 L 130,81" fill="none" stroke="#1f2530" stroke-width="1.1"/><line x1="28" y1="90" x2="130" y2="28" stroke="#2563c9" stroke-width="2.2"/><circle cx="28" cy="90" r="3.2" fill="#1f2530"/><circle cx="130" cy="28" r="3.2" fill="#1f2530"/><text x="28" y="108" font-size="13" text-anchor="middle" fill="#1f2530">(<tspan font-style="italic">x</tspan>₁, <tspan font-style="italic">y</tspan>₁)</text><text x="130" y="18" font-size="13" text-anchor="middle" fill="#1f2530">(<tspan font-style="italic">x</tspan>₂, <tspan font-style="italic">y</tspan>₂)</text><text x="94" y="108" font-size="13" text-anchor="middle" fill="#1f2530"><tspan font-style="italic">x</tspan>₂ − <tspan font-style="italic">x</tspan>₁</text><text x="137" y="63" font-size="13" text-anchor="start" fill="#1f2530"><tspan font-style="italic">y</tspan>₂ − <tspan font-style="italic">y</tspan>₁</text><text x="73" y="51" font-size="13" text-anchor="end" fill="#2563c9"><tspan font-style="italic">d</tspan></text></svg>
:::

Kateternas längder är $x_2 - x_1$ och $y_2 - y_1$. Pythagoras sats ger

$$
d^2 = (x_2 - x_1)^2 + (y_2 - y_1)^2
$$

Avståndet är inte negativt, så

$$
d = \sqrt{(x_2 - x_1)^2 + (y_2 - y_1)^2}
$$

Ligger punkt 2 till vänster om punkt 1 blir $x_2 - x_1$ negativt. Det
gör ingenting, eftersom skillnaden kvadreras. Till exempel är
$(-9)^2 = 9^2$. Samma sak gäller $y_2 - y_1$.
:::
:::

Det spelar alltså ingen roll vilken av punkterna vi kallar nummer 1. Vi
får samma avstånd ändå.

## Punkten mitt emellan två punkter

Punkten som ligger mitt på sträckan mellan två punkter kallas
sträckans **mittpunkt**. I figuren nedan är $M$ mittpunkt på sträckan
mellan $(1, 1)$ och $(7, 5)$.

::: figur
<svg viewBox="8 2 210 168" width="305" height="244" xmlns="http://www.w3.org/2000/svg" role="img" font-family="Poppins, system-ui, sans-serif" aria-label="Punkterna 1, 1 och 7, 5 i ett koordinatsystem. Mitt på sträckan mellan dem ligger punkten M i 4, 3. Streckade linjer visar att 4 ligger mitt emellan 1 och 7 på x-axeln och att 3 ligger mitt emellan 1 och 5 på y-axeln."><line x1="30" y1="148" x2="30" y2="22" stroke="rgba(31,37,48,0.13)" stroke-width="1"/><line x1="51" y1="148" x2="51" y2="22" stroke="rgba(31,37,48,0.13)" stroke-width="1"/><line x1="72" y1="148" x2="72" y2="22" stroke="rgba(31,37,48,0.13)" stroke-width="1"/><line x1="93" y1="148" x2="93" y2="22" stroke="rgba(31,37,48,0.13)" stroke-width="1"/><line x1="114" y1="148" x2="114" y2="22" stroke="rgba(31,37,48,0.13)" stroke-width="1"/><line x1="135" y1="148" x2="135" y2="22" stroke="rgba(31,37,48,0.13)" stroke-width="1"/><line x1="156" y1="148" x2="156" y2="22" stroke="rgba(31,37,48,0.13)" stroke-width="1"/><line x1="177" y1="148" x2="177" y2="22" stroke="rgba(31,37,48,0.13)" stroke-width="1"/><line x1="198" y1="148" x2="198" y2="22" stroke="rgba(31,37,48,0.13)" stroke-width="1"/><line x1="30" y1="148" x2="198" y2="148" stroke="rgba(31,37,48,0.13)" stroke-width="1"/><line x1="30" y1="127" x2="198" y2="127" stroke="rgba(31,37,48,0.13)" stroke-width="1"/><line x1="30" y1="106" x2="198" y2="106" stroke="rgba(31,37,48,0.13)" stroke-width="1"/><line x1="30" y1="85" x2="198" y2="85" stroke="rgba(31,37,48,0.13)" stroke-width="1"/><line x1="30" y1="64" x2="198" y2="64" stroke="rgba(31,37,48,0.13)" stroke-width="1"/><line x1="30" y1="43" x2="198" y2="43" stroke="rgba(31,37,48,0.13)" stroke-width="1"/><line x1="30" y1="22" x2="198" y2="22" stroke="rgba(31,37,48,0.13)" stroke-width="1"/><line x1="30" y1="148" x2="204" y2="148" stroke="#1f2530" stroke-width="1.4"/><polygon points="212,148 203,144 203,152" fill="#1f2530"/><line x1="30" y1="148" x2="30" y2="16" stroke="#1f2530" stroke-width="1.4"/><polygon points="30,8 26,17 34,17" fill="#1f2530"/><text x="212" y="165" font-size="13" text-anchor="end" fill="#1f2530"><tspan font-style="italic">x</tspan></text><text x="38" y="16" font-size="13" text-anchor="start" fill="#1f2530"><tspan font-style="italic">y</tspan></text><line x1="51" y1="145" x2="51" y2="151" stroke="#1f2530" stroke-width="1.4"/><text x="51" y="165" font-size="13" text-anchor="middle" fill="#1f2530">1</text><line x1="114" y1="145" x2="114" y2="151" stroke="#1f2530" stroke-width="1.4"/><text x="114" y="165" font-size="13" text-anchor="middle" fill="#1f2530">4</text><line x1="177" y1="145" x2="177" y2="151" stroke="#1f2530" stroke-width="1.4"/><text x="177" y="165" font-size="13" text-anchor="middle" fill="#1f2530">7</text><line x1="27" y1="127" x2="33" y2="127" stroke="#1f2530" stroke-width="1.4"/><text x="23" y="131.5" font-size="13" text-anchor="end" fill="#1f2530">1</text><line x1="27" y1="85" x2="33" y2="85" stroke="#1f2530" stroke-width="1.4"/><text x="23" y="89.5" font-size="13" text-anchor="end" fill="#1f2530">3</text><line x1="27" y1="43" x2="33" y2="43" stroke="#1f2530" stroke-width="1.4"/><text x="23" y="47.5" font-size="13" text-anchor="end" fill="#1f2530">5</text><line x1="51" y1="127" x2="51" y2="148" stroke="#1f2530" stroke-width="1.2" stroke-dasharray="4 4"/><line x1="51" y1="127" x2="30" y2="127" stroke="#1f2530" stroke-width="1.2" stroke-dasharray="4 4"/><line x1="114" y1="85" x2="114" y2="148" stroke="#1f2530" stroke-width="1.2" stroke-dasharray="4 4"/><line x1="114" y1="85" x2="30" y2="85" stroke="#1f2530" stroke-width="1.2" stroke-dasharray="4 4"/><line x1="177" y1="43" x2="177" y2="148" stroke="#1f2530" stroke-width="1.2" stroke-dasharray="4 4"/><line x1="177" y1="43" x2="30" y2="43" stroke="#1f2530" stroke-width="1.2" stroke-dasharray="4 4"/><line x1="51" y1="127" x2="177" y2="43" stroke="#2563c9" stroke-width="2.2"/><circle cx="51" cy="127" r="3.2" fill="#1f2530"/><circle cx="177" cy="43" r="3.2" fill="#1f2530"/><circle cx="114" cy="85" r="3.2" fill="#c8324a"/><text x="111" y="76" font-size="13" text-anchor="end" fill="#c8324a"><tspan font-style="italic">M</tspan></text><text x="58" y="141" font-size="13" text-anchor="start" fill="#1f2530">(1, 1)</text><text x="177" y="34" font-size="13" text-anchor="middle" fill="#1f2530">(7, 5)</text></svg>
:::

När vi har gått halva sträckan har vi också kommit halvvägs i sidled och
halvvägs i höjdled. Mitt emellan två tal ligger talens **medelvärde**, så
mittpunktens koordinater är

$$
\frac{1 + 7}{2} = 4 \quad \text{och} \quad \frac{1 + 5}{2} = 3
$$

Mittpunkten är $M = (4, 3)$. Med bokstäver får vi **mittpunktsformeln**.

::: formel "Mittpunktsformeln"
Mittpunkten $(x_m, y_m)$ på sträckan mellan punkterna $(x_1, y_1)$ och
$(x_2, y_2)$ har koordinaterna

$$
x_m = \frac{x_1 + x_2}{2} \qquad y_m = \frac{y_1 + y_2}{2}
$$

::: härledning "Härledning — Varför blir det medelvärdet?"
Vi börjar i $x_1$. Hela vägen till $x_2$ är $x_2 - x_1$, och vi går
hälften av den.

$$
x_m = x_1 + \frac{x_2 - x_1}{2}
$$

Vi skriver $x_1$ som $\dfrac{2x_1}{2}$ och lägger ihop bråken.

$$
x_m = \frac{2x_1}{2} + \frac{x_2 - x_1}{2}
$$

$$
x_m = \frac{2x_1 + x_2 - x_1}{2}
$$

$$
x_m = \frac{x_1 + x_2}{2}
$$

På samma sätt får vi $y_m = \dfrac{y_1 + y_2}{2}$.
:::
:::

::: exempel "Exempel 1 — Avstånd och mittpunkt (Grund)"
hjälpmedel: räknare
**Vi har punkterna $(-3, -5)$ och $(7, -1)$. Bestäm<br>a) avståndet mellan punkterna&emsp;&emsp;b) mittpunkten mellan dem.**

::: handskrift
typ: avstandmitt
:::

::: textlosning
**a)** Vi låter $(-3, -5)$ vara punkt 1 och $(7, -1)$ vara punkt 2. Då är
$x_1 = -3$, $y_1 = -5$, $x_2 = 7$ och $y_2 = -1$. Avståndsformeln är

$$
d = \sqrt{(x_2 - x_1)^2 + (y_2 - y_1)^2}
$$

Vi sätter in värdena, med parentes runt de negativa talen som
subtraheras.

$$
d = \sqrt{(7 - (-3))^2 + (-1 - (-5))^2} = \sqrt{10^2 + 4^2} = \sqrt{100 + 16} = \sqrt{116} \approx 10{,}8
$$

Den vågräta kateten är 10, så avståndet ska vara lite större än 10. Det
stämmer.

**Svar:** $\sqrt{116}$ l.e. $\approx$ 10,8 l.e.

**b)** Mittpunktens koordinater är medelvärdena av punkternas
koordinater.

$$
x_m = \frac{x_1 + x_2}{2} = \frac{-3 + 7}{2} = \frac{4}{2} = 2
$$

$$
y_m = \frac{y_1 + y_2}{2} = \frac{-5 + (-1)}{2} = \frac{-6}{2} = -3
$$

**Svar:** $(2, -3)$
:::
:::

::: exempel "Exempel 2 — En cirkel med känd diameter (Mellan)"
hjälpmedel: utan
**Sträckan $AB$ är en diameter i cirkeln, och $A = (-2, 1)$ och $B = (4, 9)$.<br>a) Bestäm cirkelns medelpunkt.<br>b) Bestäm cirkelns radie.<br>c) Avgör om punkten $(5, 2)$ ligger på cirkeln.**

::: figur
<svg viewBox="8 2 192 202" width="278" height="293" xmlns="http://www.w3.org/2000/svg" role="img" font-family="Poppins, system-ui, sans-serif" aria-label="En cirkel i ett koordinatsystem. Diametern går från punkten A i minus 2, 1 till punkten B i 4, 9."><line x1="14" y1="184" x2="14" y2="24" stroke="rgba(31,37,48,0.13)" stroke-width="1"/><line x1="30" y1="184" x2="30" y2="24" stroke="rgba(31,37,48,0.13)" stroke-width="1"/><line x1="46" y1="184" x2="46" y2="24" stroke="rgba(31,37,48,0.13)" stroke-width="1"/><line x1="62" y1="184" x2="62" y2="24" stroke="rgba(31,37,48,0.13)" stroke-width="1"/><line x1="78" y1="184" x2="78" y2="24" stroke="rgba(31,37,48,0.13)" stroke-width="1"/><line x1="94" y1="184" x2="94" y2="24" stroke="rgba(31,37,48,0.13)" stroke-width="1"/><line x1="110" y1="184" x2="110" y2="24" stroke="rgba(31,37,48,0.13)" stroke-width="1"/><line x1="126" y1="184" x2="126" y2="24" stroke="rgba(31,37,48,0.13)" stroke-width="1"/><line x1="142" y1="184" x2="142" y2="24" stroke="rgba(31,37,48,0.13)" stroke-width="1"/><line x1="158" y1="184" x2="158" y2="24" stroke="rgba(31,37,48,0.13)" stroke-width="1"/><line x1="174" y1="184" x2="174" y2="24" stroke="rgba(31,37,48,0.13)" stroke-width="1"/><line x1="14" y1="184" x2="174" y2="184" stroke="rgba(31,37,48,0.13)" stroke-width="1"/><line x1="14" y1="168" x2="174" y2="168" stroke="rgba(31,37,48,0.13)" stroke-width="1"/><line x1="14" y1="152" x2="174" y2="152" stroke="rgba(31,37,48,0.13)" stroke-width="1"/><line x1="14" y1="136" x2="174" y2="136" stroke="rgba(31,37,48,0.13)" stroke-width="1"/><line x1="14" y1="120" x2="174" y2="120" stroke="rgba(31,37,48,0.13)" stroke-width="1"/><line x1="14" y1="104" x2="174" y2="104" stroke="rgba(31,37,48,0.13)" stroke-width="1"/><line x1="14" y1="88" x2="174" y2="88" stroke="rgba(31,37,48,0.13)" stroke-width="1"/><line x1="14" y1="72" x2="174" y2="72" stroke="rgba(31,37,48,0.13)" stroke-width="1"/><line x1="14" y1="56" x2="174" y2="56" stroke="rgba(31,37,48,0.13)" stroke-width="1"/><line x1="14" y1="40" x2="174" y2="40" stroke="rgba(31,37,48,0.13)" stroke-width="1"/><line x1="14" y1="24" x2="174" y2="24" stroke="rgba(31,37,48,0.13)" stroke-width="1"/><line x1="14" y1="184" x2="180" y2="184" stroke="#1f2530" stroke-width="1.4"/><polygon points="188,184 179,180 179,188" fill="#1f2530"/><line x1="78" y1="184" x2="78" y2="18" stroke="#1f2530" stroke-width="1.4"/><polygon points="78,10 74,19 82,19" fill="#1f2530"/><text x="188" y="201" font-size="13" text-anchor="end" fill="#1f2530"><tspan font-style="italic">x</tspan></text><text x="86" y="18" font-size="13" text-anchor="start" fill="#1f2530"><tspan font-style="italic">y</tspan></text><line x1="94" y1="181" x2="94" y2="187" stroke="#1f2530" stroke-width="1.4"/><text x="94" y="201" font-size="13" text-anchor="middle" fill="#1f2530">1</text><line x1="75" y1="168" x2="81" y2="168" stroke="#1f2530" stroke-width="1.4"/><text x="71" y="172.5" font-size="13" text-anchor="end" fill="#1f2530">1</text><circle cx="94" cy="104" r="80" fill="none" stroke="#1f2530" stroke-width="1.8"/><line x1="46" y1="168" x2="142" y2="40" stroke="#1f2530" stroke-width="1.8"/><circle cx="46" cy="168" r="3.2" fill="#1f2530"/><circle cx="142" cy="40" r="3.2" fill="#1f2530"/><text x="39" y="179" font-size="13" text-anchor="end" fill="#1f2530"><tspan font-style="italic">A</tspan></text><text x="148" y="36" font-size="13" text-anchor="start" fill="#1f2530"><tspan font-style="italic">B</tspan></text></svg>
:::

::: handskrift
typ: diametercirkel
:::

::: textlosning
**a)** En diameter går genom cirkelns medelpunkt. Medelpunkten $M$ ligger
därför mitt på $AB$. Med $A$ som punkt 1 och $B$ som punkt 2 ger
mittpunktsformeln

$$
x_m = \frac{x_1 + x_2}{2} = \frac{-2 + 4}{2} = \frac{2}{2} = 1
$$

$$
y_m = \frac{y_1 + y_2}{2} = \frac{1 + 9}{2} = \frac{10}{2} = 5
$$

**Svar:** $(1, 5)$

**b)** Radien är avståndet från medelpunkten till en punkt på cirkeln. Vi
väljer punkten $A$ och använder avståndsformeln med $M = (1, 5)$ som
punkt 1 och $A = (-2, 1)$ som punkt 2.

$$
r = \sqrt{(x_2 - x_1)^2 + (y_2 - y_1)^2}
$$

$$
r = \sqrt{(-2 - 1)^2 + (1 - 5)^2} = \sqrt{(-3)^2 + (-4)^2} = \sqrt{9 + 16} = \sqrt{25} = 5
$$

**Svar:** 5 l.e.

**c)** Alla punkter på cirkeln ligger på avståndet 5 l.e. från
medelpunkten. Vi beräknar avståndet $d$ från $M = (1, 5)$ till $(5, 2)$.

$$
d = \sqrt{(x_2 - x_1)^2 + (y_2 - y_1)^2}
$$

$$
d = \sqrt{(5 - 1)^2 + (2 - 5)^2} = \sqrt{4^2 + (-3)^2} = \sqrt{16 + 9} = \sqrt{25} = 5
$$

Avståndet är lika stort som radien.

**Svar:** Ja, punkten ligger på cirkeln.
:::
:::

::: sammanfattning "Sammanfattning"

::: sampunkt "Avståndsformeln"
$$
d = \sqrt{(x_2 - x_1)^2 + (y_2 - y_1)^2}
$$

- Det är **Pythagoras sats**. Kateterna är skillnaderna i $x$-led och
  $y$-led.

::: figur
<svg viewBox="2 6 184 108" width="239" height="140" style="--sam-fig-h: 9.5em" xmlns="http://www.w3.org/2000/svg" role="img" font-family="Poppins, system-ui, sans-serif" aria-label="Punkterna x 1, y 1 och x 2, y 2 förbundna med sträckan d. Den är hypotenusa i en rätvinklig triangel med kateterna x 2 minus x 1 och y 2 minus y 1."><line x1="28" y1="90" x2="130" y2="90" stroke="#1f2530" stroke-width="1.5" stroke-dasharray="5 4"/><line x1="130" y1="90" x2="130" y2="28" stroke="#1f2530" stroke-width="1.5" stroke-dasharray="5 4"/><path d="M 121,90 L 121,81 L 130,81" fill="none" stroke="#1f2530" stroke-width="1.1"/><line x1="28" y1="90" x2="130" y2="28" stroke="#2563c9" stroke-width="2.2"/><circle cx="28" cy="90" r="3.2" fill="#1f2530"/><circle cx="130" cy="28" r="3.2" fill="#1f2530"/><text x="28" y="108" font-size="13" text-anchor="middle" fill="#1f2530">(<tspan font-style="italic">x</tspan>₁, <tspan font-style="italic">y</tspan>₁)</text><text x="130" y="18" font-size="13" text-anchor="middle" fill="#1f2530">(<tspan font-style="italic">x</tspan>₂, <tspan font-style="italic">y</tspan>₂)</text><text x="94" y="108" font-size="13" text-anchor="middle" fill="#1f2530"><tspan font-style="italic">x</tspan>₂ − <tspan font-style="italic">x</tspan>₁</text><text x="137" y="63" font-size="13" text-anchor="start" fill="#1f2530"><tspan font-style="italic">y</tspan>₂ − <tspan font-style="italic">y</tspan>₁</text><text x="73" y="51" font-size="13" text-anchor="end" fill="#2563c9"><tspan font-style="italic">d</tspan></text></svg>
:::
:::

::: sampunkt "Mittpunktsformeln"
- $x_m = \dfrac{x_1 + x_2}{2}$ och $y_m = \dfrac{y_1 + y_2}{2}$
- Mittpunktens koordinater är **medelvärdena** av punkternas
  koordinater.
- Svaret är en punkt, till exempel $(2, -3)$.
:::

::: sampunkt "Räkna med negativa koordinater"
- Skriv **parentes** runt ett negativt tal som subtraheras:
  $7 - (-3) = 10$.
- En negativ skillnad blir positiv när den kvadreras:
  $(-3)^2 = 9$.
:::

::: sampunkt "Bra att veta"
- Avstånd anges i **längdenheter**, l.e.
- Det spelar ingen roll vilken punkt som är nummer 1.
- En cirkels radie är avståndet från medelpunkten till en punkt på
  cirkeln.
:::
:::
