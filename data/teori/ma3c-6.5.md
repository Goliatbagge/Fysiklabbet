---
id: ma3c-6.5
title: Areasatsen
course: Matematik fortsättning nivå 1c
chapter: Trigonometri och triangelsatserna
chapterNumber: 6
section: '6.5'
---

# Areasatsen

Arean av en triangel är basen gånger höjden delat med två. Ofta vet vi inte hur
hög triangeln är. Med sinus kan vi ändå beräkna arean, om vi känner till två
sidor och vinkeln mellan dem.

## Den mellanliggande vinkeln

I triangeln $ABC$ ligger sidan $a$ mitt emot hörnet $A$, sidan $b$ mitt emot
$B$ och sidan $c$ mitt emot $C$.

::: figur
<svg viewBox="10 2 254 176" width="297" height="206" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="Triangeln ABC. Sidorna a och b, som möts i hörnet C, är blå, och vinkeln C mellan dem är markerad. Sidan c ligger mitt emot hörnet C."><polygon points="36,150 236,150 128.3,31.8" fill="none" stroke="#1f2530" stroke-width="1.8" stroke-linejoin="round"/><line x1="36" y1="150" x2="236" y2="150" stroke="#2563c9" stroke-width="3"/><line x1="36" y1="150" x2="128.3" y2="31.8" stroke="#2563c9" stroke-width="3"/><path d="M70,150 A34,34 0 0 0 56.9,123.2" fill="none" stroke="#2563c9" stroke-width="2"/><text x="24" y="166" font-size="17" text-anchor="middle" fill="#1f2530"><tspan font-style="italic">C</tspan></text><text x="248" y="166" font-size="17" text-anchor="middle" fill="#1f2530"><tspan font-style="italic">B</tspan></text><text x="128.3" y="22.8" font-size="17" text-anchor="middle" fill="#1f2530"><tspan font-style="italic">A</tspan></text><text x="136" y="170" font-size="17" text-anchor="middle" fill="#2563c9"><tspan font-style="italic">a</tspan></text><text x="72" y="84" font-size="17" text-anchor="end" fill="#2563c9"><tspan font-style="italic">b</tspan></text><text x="192" y="84" font-size="17" text-anchor="start" fill="#1f2530"><tspan font-style="italic">c</tspan></text></svg>
:::

Sidorna $a$ och $b$ möts i hörnet $C$. Vinkeln $C$ kallas därför den
**mellanliggande vinkeln** till sidorna $a$ och $b$. På samma sätt är $B$
mellanliggande vinkel till $a$ och $c$, och $A$ till $b$ och $c$.

::: formel "Areasatsen"
Arean $T$ av triangeln $ABC$ är

$$
T = \frac{ab\sin C}{2} = \frac{ac\sin B}{2} = \frac{bc\sin A}{2}
$$

::: härledning "Bevis — Areasatsen"
Vi visar formeln med vinkeln $A$ och börjar med fallet att $A$ är spetsig. Vi
drar höjden $h$ från hörnet $C$ till punkten $P$ på sidan $AB$.

::: figur
<svg viewBox="10 6 254 180" width="297" height="211" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="Triangeln ABC där vinkeln A är spetsig. Höjden h går från hörnet C rakt ned till punkten P på sidan AB. Sidan b går från A till C, sidan a från B till C och sidan c från A till B."><polygon points="36,156 236,156 115.5,28.8" fill="none" stroke="#1f2530" stroke-width="1.8" stroke-linejoin="round"/><line x1="115.5" y1="28.8" x2="115.5" y2="156" stroke="#2563c9" stroke-width="1.8" stroke-dasharray="5 4"/><path d="M126.48788963498073,156 V145 H115.48788963498073" fill="none" stroke="#1f2530" stroke-width="1.2"/><path d="M62,156 A26,26 0 0 0 49.8,134" fill="none" stroke="#1f2530" stroke-width="1.4"/><text x="24" y="172" font-size="17" text-anchor="middle" fill="#1f2530"><tspan font-style="italic">A</tspan></text><text x="248" y="172" font-size="17" text-anchor="middle" fill="#1f2530"><tspan font-style="italic">B</tspan></text><text x="115.5" y="19.8" font-size="17" text-anchor="middle" fill="#1f2530"><tspan font-style="italic">C</tspan></text><text x="115.5" y="175" font-size="17" text-anchor="middle" fill="#1f2530"><tspan font-style="italic">P</tspan></text><text x="66" y="92" font-size="17" text-anchor="end" fill="#1f2530"><tspan font-style="italic">b</tspan></text><text x="186" y="86" font-size="17" text-anchor="start" fill="#1f2530"><tspan font-style="italic">a</tspan></text><text x="170" y="175" font-size="17" text-anchor="middle" fill="#1f2530"><tspan font-style="italic">c</tspan></text><text x="122.5" y="104" font-size="17" text-anchor="start" fill="#2563c9"><tspan font-style="italic">h</tspan></text></svg>
:::

I den rätvinkliga triangeln $APC$ är $h$ motstående katet till vinkeln $A$, och
$b$ är hypotenusan. Det ger

$$
\sin A = \frac{h}{b}
$$

$$
b \cdot \sin A = h
$$

Triangelns area är basen $c$ gånger höjden $h$ delat med två. Vi sätter in
$h = b\sin A$ och får

$$
T = \frac{c \cdot h}{2} = \frac{c \cdot b\sin A}{2} = \frac{bc\sin A}{2}
$$

Är vinkeln $A$ trubbig hamnar $P$ utanför triangeln.

::: figur
<svg viewBox="6 12 262 174" width="307" height="204" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="Triangeln ABC där vinkeln A är trubbig. Höjden h går från hörnet C rakt ned till punkten P, som ligger på sidan AB:s förlängning utanför triangeln. Vinkeln mellan förlängningen och sidan b är 180 grader minus A."><polygon points="104,156 244,156 29.8,37.3" fill="none" stroke="#1f2530" stroke-width="1.8" stroke-linejoin="round"/><line x1="29.8" y1="156" x2="104" y2="156" stroke="#1f2530" stroke-width="1.4" stroke-dasharray="5 4"/><line x1="29.8" y1="37.3" x2="29.8" y2="156" stroke="#2563c9" stroke-width="1.8" stroke-dasharray="5 4"/><path d="M40.81130300735133,156 V145 H29.811303007351327" fill="none" stroke="#1f2530" stroke-width="1.2"/><path d="M124,156 A20,20 0 0 0 93.4,139" fill="none" stroke="#1f2530" stroke-width="1.4"/><text x="106" y="175" font-size="17" text-anchor="middle" fill="#1f2530"><tspan font-style="italic">A</tspan></text><text x="256" y="172" font-size="17" text-anchor="middle" fill="#1f2530"><tspan font-style="italic">B</tspan></text><text x="29.8" y="28.3" font-size="17" text-anchor="middle" fill="#1f2530"><tspan font-style="italic">C</tspan></text><text x="27.8" y="175" font-size="17" text-anchor="middle" fill="#1f2530"><tspan font-style="italic">P</tspan></text><text x="76" y="84" font-size="17" text-anchor="start" fill="#1f2530"><tspan font-style="italic">b</tspan></text><text x="180" y="92" font-size="17" text-anchor="start" fill="#1f2530"><tspan font-style="italic">a</tspan></text><text x="178" y="175" font-size="17" text-anchor="middle" fill="#1f2530"><tspan font-style="italic">c</tspan></text><text x="21.8" y="104" font-size="17" text-anchor="end" fill="#2563c9"><tspan font-style="italic">h</tspan></text></svg>
:::

Då är vinkeln vid $A$ i den rätvinkliga triangeln $180^\circ - A$, och höjden är
$h = b\sin(180^\circ - A)$. Vi vet från enhetscirkeln att
$\sin(180^\circ - A) = \sin A$. Höjden är alltså $h = b\sin A$ också här, och
arean blir densamma. Om $A = 90^\circ$ är $\sin A = 1$, och då är höjden $b$.

De två andra formlerna visas på samma sätt, med höjden från ett annat hörn. Därmed är
satsen bevisad.
:::
:::

::: exempel "Exempel 1 — Beräkna arean av en triangel (Grund)"
hjälpmedel: räknare
**Beräkna triangelns area. Avrunda till en decimal.**

::: figur
<svg viewBox="10 0 218 222" width="255" height="260" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="Triangeln ABC. Vinkeln A är 80 grader, sidan AC är 11 centimeter och sidan AB är 8 centimeter."><polygon points="74,196 202,196 104.6,22.7" fill="none" stroke="#1f2530" stroke-width="1.8" stroke-linejoin="round"/><path d="M100,196 A26,26 0 0 0 78.5,170.4" fill="none" stroke="#1f2530" stroke-width="1.4"/><text x="117" y="176" font-size="17" text-anchor="middle" fill="#1f2530">80°</text><text x="138" y="217" font-size="17" text-anchor="middle" fill="#1f2530">8 cm</text><text x="80" y="116" font-size="17" text-anchor="end" fill="#1f2530">11 cm</text><text x="62" y="212" font-size="17" text-anchor="middle" fill="#1f2530"><tspan font-style="italic">A</tspan></text><text x="214" y="212" font-size="17" text-anchor="middle" fill="#1f2530"><tspan font-style="italic">B</tspan></text><text x="104.6" y="15.7" font-size="17" text-anchor="middle" fill="#1f2530"><tspan font-style="italic">C</tspan></text></svg>
:::

::: handskrift
typ: areasatsen
:::

::: textlosning
Vinkeln $A = 80^\circ$ ligger mellan de två kända sidorna, $b = 11\ \mathrm{cm}$
och $c = 8\ \mathrm{cm}$. Areasatsen ger

$$
T = \frac{bc\sin A}{2} = \frac{11 \cdot 8 \cdot \sin 80^\circ}{2} = 43{,}331\ldots \approx 43{,}3
$$

Rimligt: med en rät vinkel hade arean blivit
$\dfrac{11 \cdot 8}{2} = 44\ \mathrm{cm}^2$, och $80^\circ$ är nästan rät.

**Svar:** Cirka $43{,}3\ \mathrm{cm}^2$
:::
:::

::: exempel "Exempel 2 — Bestäm vinkeln mellan två sidor (Mellan)"
hjälpmedel: räknare
**En triangel har arean $15\ \mathrm{cm}^2$. Två av sidorna är
$6{,}0\ \mathrm{cm}$ och $8{,}0\ \mathrm{cm}$. Bestäm vinkeln mellan dem.
Avrunda till hela grader.**

::: handskrift
typ: areasatsvinkel
:::

::: textlosning
Vi kallar sidorna $a$ och $b$ och vinkeln mellan dem $C$. Areasatsen ger

$$
T = \frac{ab\sin C}{2}
$$

$$
15 = \frac{6{,}0 \cdot 8{,}0 \cdot \sin C}{2}
$$

$$
15 = 24\sin C
$$

$$
\frac{15}{\boldsymbol{24}} = \frac{24\sin C}{\boldsymbol{24}}
$$

$$
0{,}625 = \sin C
$$

Räknaren ger den spetsiga vinkeln.

$$
C_1 = \sin^{-1}(0{,}625) = 38{,}682\ldots^\circ \approx 39^\circ
$$

En trubbig vinkel kan ha samma sinusvärde.

$$
C_2 = 180^\circ - 38{,}682\ldots^\circ = 141{,}317\ldots^\circ \approx 141^\circ
$$

En vinkel i en triangel är mellan $0^\circ$ och $180^\circ$. Det stämmer för
båda, så det finns två trianglar som passar.

::: figur
<svg viewBox="4 8 216 206" width="270" height="258" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="Två trianglar som båda har sidorna 6,0 och 8,0 centimeter och samma höjd. I den övre är vinkeln mellan sidorna 39 grader, i den undre är den 141 grader."><polygon points="88,84 200,84 153.6,31.5" fill="none" stroke="#1f2530" stroke-width="1.8" stroke-linejoin="round"/><polygon points="88,186 200,186 22.4,133.5" fill="none" stroke="#1f2530" stroke-width="1.8" stroke-linejoin="round"/><path d="M112,84 A24,24 0 0 0 106.7,69" fill="none" stroke="#1f2530" stroke-width="1.4"/><path d="M102,186 A14,14 0 0 0 77.1,177.3" fill="none" stroke="#1f2530" stroke-width="1.4"/><text x="131" y="79" font-size="15" text-anchor="middle" fill="#1f2530">39°</text><text x="118" y="182" font-size="15" text-anchor="middle" fill="#1f2530">141°</text><text x="144" y="103" font-size="15" text-anchor="middle" fill="#1f2530">8,0 cm</text><text x="112" y="50" font-size="15" text-anchor="end" fill="#1f2530">6,0 cm</text><text x="144" y="205" font-size="15" text-anchor="middle" fill="#1f2530">8,0 cm</text><text x="48" y="180" font-size="15" text-anchor="end" fill="#1f2530">6,0 cm</text></svg>
:::

Trianglarna har samma bas och samma höjd. Därför har de också samma area.

**Svar:** Vinkeln är cirka $39^\circ$ eller cirka $141^\circ$
:::
:::

::: sammanfattning "Sammanfattning"

::: sampunkt "Areasatsen"
- $T = \dfrac{ab\sin C}{2} = \dfrac{ac\sin B}{2} = \dfrac{bc\sin A}{2}$
- Använd den när **två sidor och vinkeln mellan dem** är kända.
- Höjden behöver inte vara känd.
:::

::: sampunkt "Mellanliggande vinkel"
- Vinkeln där de två sidorna möts.
- Vinkeln $C$ ligger mellan sidorna $a$ och $b$.

::: figur
<svg viewBox="4 2 176 114" width="238" height="154" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="Triangeln ABC. Sidorna a och b möts i hörnet C, och vinkeln mellan dem är markerad."><polygon points="24,96 164,96 88.3,19.4" fill="none" stroke="#1f2530" stroke-width="1.8" stroke-linejoin="round"/><line x1="24" y1="96" x2="164" y2="96" stroke="#2563c9" stroke-width="2.6"/><line x1="24" y1="96" x2="88.3" y2="19.4" stroke="#2563c9" stroke-width="2.6"/><path d="M48,96 A24,24 0 0 0 39.4,77.6" fill="none" stroke="#2563c9" stroke-width="1.8"/><text x="14" y="110" font-size="15" text-anchor="middle" fill="#1f2530"><tspan font-style="italic">C</tspan></text><text x="173" y="110" font-size="15" text-anchor="middle" fill="#1f2530"><tspan font-style="italic">B</tspan></text><text x="88.3" y="13.4" font-size="15" text-anchor="middle" fill="#1f2530"><tspan font-style="italic">A</tspan></text><text x="96" y="112" font-size="15" text-anchor="middle" fill="#2563c9"><tspan font-style="italic">a</tspan></text><text x="49" y="56" font-size="15" text-anchor="end" fill="#2563c9"><tspan font-style="italic">b</tspan></text></svg>
:::
:::

::: sampunkt "Varför satsen gäller"
- Höjden mot sidan $c$ är $h = b\sin A$.
- Den sätts in i $T = \dfrac{c \cdot h}{2}$.
- Det gäller också när $A$ är trubbig, eftersom $\sin(180^\circ - A) = \sin A$.
:::

::: sampunkt "Bestämma vinkeln"
- Sätt in arean och de två sidorna och lös ut $\sin C$.
- Räknaren ger den spetsiga vinkeln $C_1$.
- Den trubbiga vinkeln $C_2 = 180^\circ - C_1$ ger **samma area**. Svara med båda.
:::

:::
