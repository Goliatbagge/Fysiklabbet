---
id: ma1c-4.2
title: Proportionalitet
course: Matematik nivå 1c
chapter: Räta linjer och funktioner
chapterNumber: 4
section: '4.2'
---

# Proportionalitet

När du köper lösviktsgodis betalar du ett visst pris per kilo. Köper du dubbelt
så mycket godis får du betala dubbelt så mycket. Så här blir det med kilopriset
90 kr:

| Vikt $x$ (kg) | Pris $y$ (kr) | Kvoten $\dfrac{y}{x}$ |
| --- | --- | --- |
| 1 | 90 | $\dfrac{90}{1} = 90$ |
| 2 | 180 | $\dfrac{180}{2} = 90$ |
| 3 | 270 | $\dfrac{270}{3} = 90$ |

Kvoten är densamma på varje rad. Ett samband där kvoten $\dfrac{y}{x}$ är konstant
kallas **proportionalitet**, och vi säger att priset är *proportionellt mot*
vikten. Kvoten betecknas $k$ och kallas **proportionalitets&shy;konstant**. Här är
den kilopriset, 90 kr/kg. En kvot kallas också ett *förhållande*, så ibland
står det att förhållandet mellan variablerna är konstant.

Multipliceras båda led i $k = \dfrac{y}{x}$ med $x$ får vi en formel för $y$:

::: formel "Proportionalitet som formel"
$$
y = kx
$$

- *y* = den storhet som är proportionell mot *x*
- *k* = proportionalitets&shy;konstant
:::

Köper du 0 kg godis betalar du 0 kr. En proportionalitet är alltså en linjär
modell där startvärdet är 0, och därför går grafen genom origo.

::: formel "Proportionalitet som graf"
Grafen till en proportionalitet är alltid en **rät linje som går genom origo**.
:::

Dra i reglaget för $k$ och se hur grafen ändras. Ju större det positiva talet $k$ är, desto
brantare stiger linjen. Är $k$ negativt lutar den nedåt. Den går alltid genom origo.

::: graf
titel: y = kx
uttryck: k*x
ekvation: y = {k}x
lutningstriangel: ja
k: 2, -4, 4, 0.5
x: -6, 6
y: -6, 6
:::

::: exempel "Exempel 1: Tanka mopeden (Grund)"
hjälpmedel: utan
**Fabian tankar sin moped med bensin som kostar 20 kr per liter. Visa sambandet
mellan kostnaden $y$ kr och mängden bensin $x$ liter med en<br>a) formel, och
ange proportionalitets&shy;konstanten&emsp;&emsp;b) värdetabell&emsp;&emsp;c) graf.**

::: handskrift
typ: tankamoped
:::

::: textlosning
**a)** Varje liter kostar 20 kr, så $x$ liter kostar $20 \cdot x = 20x$ kr. Det
finns ingen fast avgift. Startvärdet är alltså 0, och formeln får ingen
konstantterm.

**Svar:** $y = 20x$, med proportionalitets&shy;konstanten 20

**b)** Vi väljer några värden på $x$ och räknar ut kostnaden $y$ med formeln:

| $x$ (liter) | Beräkning | $y$ (kr) |
| --- | --- | --- |
| 0 | $20 \cdot 0$ | 0 |
| 5 | $20 \cdot 5$ | 100 |
| 10 | $20 \cdot 10$ | 200 |
| 15 | $20 \cdot 15$ | 300 |
| 20 | $20 \cdot 20$ | 400 |

**c)** Varje rad i värdetabellen är en punkt: $(0, 0)$, $(5, 100)$, $(10, 200)$,
$(15, 300)$ och $(20, 400)$. Vi prickar in punkterna i ett koordinatsystem:

::: figur
<svg viewBox="-35 -21 201.1 225.6" width="239" height="268" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="Ett koordinatsystem med x i liter och y i kronor. Punkterna 0 komma 0, 5 komma 100, 10 komma 200, 15 komma 300 och 20 komma 400 är inprickade."><line x1="0" y1="0" x2="0" y2="180.6" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="27" y1="0" x2="27" y2="180.6" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="54" y1="0" x2="54" y2="180.6" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="81" y1="0" x2="81" y2="180.6" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="108" y1="0" x2="108" y2="180.6" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0" y1="180.6" x2="116.1" y2="180.6" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0" y1="138.6" x2="116.1" y2="138.6" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0" y1="96.6" x2="116.1" y2="96.6" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0" y1="54.6" x2="116.1" y2="54.6" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0" y1="12.6" x2="116.1" y2="12.6" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0" y1="180.6" x2="154.1" y2="180.6" stroke="#1f2530" stroke-width="1.6"/><polygon points="163.1,180.6 153.1,176.1 153.1,185.1" fill="#1f2530"/><line x1="0" y1="180.6" x2="0" y2="-8" stroke="#1f2530" stroke-width="1.6"/><polygon points="0,-17 -4.5,-7 4.5,-7" fill="#1f2530"/><text x="161.1" y="171.6" font-size="16" text-anchor="end" fill="#1f2530"><tspan font-style="italic">x</tspan></text><text x="163.1" y="198.6" font-size="14" text-anchor="end" fill="#1f2530">liter</text><text x="9" y="-6" font-size="16" fill="#1f2530"><tspan font-style="italic">y</tspan></text><text x="-9" y="-6" font-size="14" text-anchor="end" fill="#1f2530">kr</text><text x="27" y="198.6" font-size="14" text-anchor="middle" fill="#1f2530">5</text><text x="54" y="198.6" font-size="14" text-anchor="middle" fill="#1f2530">10</text><text x="81" y="198.6" font-size="14" text-anchor="middle" fill="#1f2530">15</text><text x="108" y="198.6" font-size="14" text-anchor="middle" fill="#1f2530">20</text><text x="-6" y="143.26666666666665" font-size="14" text-anchor="end" fill="#1f2530">100</text><text x="-6" y="101.26666666666667" font-size="14" text-anchor="end" fill="#1f2530">200</text><text x="-6" y="59.266666666666666" font-size="14" text-anchor="end" fill="#1f2530">300</text><text x="-6" y="17.266666666666666" font-size="14" text-anchor="end" fill="#1f2530">400</text><circle cx="0" cy="180.6" r="3.6" fill="#1f2530"/><circle cx="27" cy="138.6" r="3.6" fill="#1f2530"/><circle cx="54" cy="96.6" r="3.6" fill="#1f2530"/><circle cx="81" cy="54.6" r="3.6" fill="#1f2530"/><circle cx="108" cy="12.6" r="3.6" fill="#1f2530"/></svg>
:::

Punkterna ligger på en rät linje. Vi drar linjen med linjal och får grafen:

::: figur
<svg viewBox="-35 -21 201.1 225.6" width="239" height="268" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="Samma koordinatsystem med en rät linje från origo genom punkterna: grafen till y lika med 20 x."><line x1="0" y1="0" x2="0" y2="180.6" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="27" y1="0" x2="27" y2="180.6" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="54" y1="0" x2="54" y2="180.6" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="81" y1="0" x2="81" y2="180.6" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="108" y1="0" x2="108" y2="180.6" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0" y1="180.6" x2="116.1" y2="180.6" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0" y1="138.6" x2="116.1" y2="138.6" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0" y1="96.6" x2="116.1" y2="96.6" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0" y1="54.6" x2="116.1" y2="54.6" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0" y1="12.6" x2="116.1" y2="12.6" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0" y1="180.6" x2="154.1" y2="180.6" stroke="#1f2530" stroke-width="1.6"/><polygon points="163.1,180.6 153.1,176.1 153.1,185.1" fill="#1f2530"/><line x1="0" y1="180.6" x2="0" y2="-8" stroke="#1f2530" stroke-width="1.6"/><polygon points="0,-17 -4.5,-7 4.5,-7" fill="#1f2530"/><text x="161.1" y="171.6" font-size="16" text-anchor="end" fill="#1f2530"><tspan font-style="italic">x</tspan></text><text x="163.1" y="198.6" font-size="14" text-anchor="end" fill="#1f2530">liter</text><text x="9" y="-6" font-size="16" fill="#1f2530"><tspan font-style="italic">y</tspan></text><text x="-9" y="-6" font-size="14" text-anchor="end" fill="#1f2530">kr</text><text x="27" y="198.6" font-size="14" text-anchor="middle" fill="#1f2530">5</text><text x="54" y="198.6" font-size="14" text-anchor="middle" fill="#1f2530">10</text><text x="81" y="198.6" font-size="14" text-anchor="middle" fill="#1f2530">15</text><text x="108" y="198.6" font-size="14" text-anchor="middle" fill="#1f2530">20</text><text x="-6" y="143.26666666666665" font-size="14" text-anchor="end" fill="#1f2530">100</text><text x="-6" y="101.26666666666667" font-size="14" text-anchor="end" fill="#1f2530">200</text><text x="-6" y="59.266666666666666" font-size="14" text-anchor="end" fill="#1f2530">300</text><text x="-6" y="17.266666666666666" font-size="14" text-anchor="end" fill="#1f2530">400</text><line x1="0" y1="180.6" x2="113.4" y2="4.2" stroke="#2563c9" stroke-width="2" /><circle cx="0" cy="180.6" r="3.6" fill="#1f2530"/><circle cx="27" cy="138.6" r="3.6" fill="#1f2530"/><circle cx="54" cy="96.6" r="3.6" fill="#1f2530"/><circle cx="81" cy="54.6" r="3.6" fill="#1f2530"/><circle cx="108" cy="12.6" r="3.6" fill="#1f2530"/></svg>

Grafen till $y = 20x$ är en rät linje genom origo.
:::
:::
:::

## Avgöra om ett samband är en proportionalitet

- **Graf:** den ska vara en rät linje, och den ska gå genom origo. Båda kraven
  måste vara uppfyllda.
- **Värdetabell:** beräkna kvoten $\dfrac{y}{x}$ för varje värdepar. Är alla kvoter
  lika är sambandet en proportionalitet, och kvoten är $k$.
- **Formel:** den ska kunna skrivas $y = kx$, utan konstantterm.

::: exempel "Exempel 2: Vilka grafer visar proportionalitet? (Grund)"
hjälpmedel: utan
**Vilken eller vilka av graferna nedan visar en proportionalitet?**

::: figur
<svg viewBox="4 0 238 134" width="262" height="148" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="Tre grafer. Graf A är en rät linje genom origo. Graf B är en rät linje som skär y-axeln ovanför origo. Graf C är en böjd kurva genom origo."><text x="42" y="14" font-size="18" font-weight="600" text-anchor="middle" fill="#1f2530">A</text><line x1="12" y1="112" x2="69" y2="112" stroke="#1f2530" stroke-width="1.5"/><polygon points="77,112 68,108 68,116" fill="#1f2530"/><line x1="12" y1="112" x2="12" y2="36" stroke="#1f2530" stroke-width="1.5"/><polygon points="12,28 8,37 16,37" fill="#1f2530"/><text x="76" y="129" font-size="16" font-style="italic" text-anchor="end" fill="#1f2530">x</text><text x="20" y="38" font-size="16" font-style="italic" fill="#1f2530">y</text><line x1="12" y1="112" x2="64" y2="50" stroke="#2563c9" stroke-width="2"/><text x="122" y="14" font-size="18" font-weight="600" text-anchor="middle" fill="#1f2530">B</text><line x1="92" y1="112" x2="149" y2="112" stroke="#1f2530" stroke-width="1.5"/><polygon points="157,112 148,108 148,116" fill="#1f2530"/><line x1="92" y1="112" x2="92" y2="36" stroke="#1f2530" stroke-width="1.5"/><polygon points="92,28 88,37 96,37" fill="#1f2530"/><text x="156" y="129" font-size="16" font-style="italic" text-anchor="end" fill="#1f2530">x</text><text x="100" y="38" font-size="16" font-style="italic" fill="#1f2530">y</text><line x1="92" y1="88" x2="146" y2="54" stroke="#2563c9" stroke-width="2"/><text x="202" y="14" font-size="18" font-weight="600" text-anchor="middle" fill="#1f2530">C</text><line x1="172" y1="112" x2="229" y2="112" stroke="#1f2530" stroke-width="1.5"/><polygon points="237,112 228,108 228,116" fill="#1f2530"/><line x1="172" y1="112" x2="172" y2="36" stroke="#1f2530" stroke-width="1.5"/><polygon points="172,28 168,37 176,37" fill="#1f2530"/><text x="236" y="129" font-size="16" font-style="italic" text-anchor="end" fill="#1f2530">x</text><text x="180" y="38" font-size="16" font-style="italic" fill="#1f2530">y</text><path d="M172 112.0 L174 112.0 L176 111.9 L178 111.7 L180 111.3 L182 110.8 L184 110.2 L186 109.3 L188 108.3 L190 107.1 L192 105.7 L194 104.1 L196 102.3 L198 100.3 L200 98.0 L202 95.4 L204 92.7 L206 89.6 L208 86.3 L210 82.8 L212 79.0 L214 74.9 L216 70.5 L218 65.8 L220 60.8 L222 55.6 L224 50.0" fill="none" stroke="#2563c9" stroke-width="2"/></svg>
:::

::: handskrift
typ: proportionalitet
:::

::: textlosning
Grafen till en proportionalitet är en rät linje *och* går genom origo.

Graf A uppfyller båda kraven. Graf B är en rät linje, men den går inte genom
origo. Graf C går genom origo, men den är ingen rät linje.

**Svar:** A
:::
:::

::: exempel "Exempel 3: Nötter i lösvikt (Mellan)"
hjälpmedel: utan
**Tabellen visar priset i kronor för nötter i lösvikt i två butiker.**

| Vikt $x$ (hg) | 2 | 5 | 8 |
| --- | --- | --- | --- |
| Pris i butik A (kr) | 28 | 70 | 112 |
| Pris i butik B (kr) | 30 | 60 | 90 |

**a) I vilken av butikerna är priset proportionellt mot vikten?<br>b) Skriv en formel för priset $y$ kr i den butiken.<br>c) Hur många hektogram nötter får man för 210 kr i den butiken?**

::: handskrift
typ: notter
:::

::: textlosning
**a)** Vi beräknar kvoten $\dfrac{y}{x}$ för varje värdepar. I butik A är den

$$
\frac{28}{2} = 14 \qquad \frac{70}{5} = 14 \qquad \frac{112}{8} = 14
$$

Alla kvoter är lika. I butik B är de två första kvoterna

$$
\frac{30}{2} = 15 \qquad \frac{60}{5} = 12
$$

De är olika, så vi behöver inte räkna ut fler. Priset i butik B ökar visserligen
lika mycket för varje hektogram, men det räcker inte. Där ingår också en fast
avgift, till exempel för en burk.

**Svar:** I butik A

**b)** Kvoten 14 är proportionalitets&shy;konstanten. Den är priset i kronor per
hektogram.

**Svar:** $y = 14x$

**c)** Priset ska vara 210 kr. Vi sätter in $y = 210$ i formeln:

$$
\begin{aligned}
14x &= 210 \\
\frac{14x}{\boldsymbol{14}} &= \frac{210}{\boldsymbol{14}} \\
x &= 15
\end{aligned}
$$

Rimligt? 8 hg kostar 112 kr, och både 210 kr och 15 hg är nästan dubbelt så
mycket.

**Svar:** 15 hg
:::
:::

::: sammanfattning "Sammanfattning"

::: sampunkt "Proportionalitet"
- Kvoten $\dfrac{y}{x}$ är **konstant**.
- Vi säger att $y$ är **proportionell mot** $x$.
- Dubbelt så stort $x$ ger dubbelt så stort $y$.
- En linjär modell där startvärdet är **0**.
:::

::: sampunkt "Formeln"
- $y = kx$
- $k$ kallas **proportionalitets&shy;konstant**.
- Ett värdepar räcker: $k = \dfrac{y}{x}$, där $x \neq 0$.
- Vid lösviktsgodis är $k$ **kilopriset**.
:::

::: sampunkt "Grafen"
- **En rät linje som går genom origo.**
- Större positivt $k$ ger brantare linje. Negativt $k$ ger en linje som lutar nedåt.

::: figur
<svg viewBox="8 -2 180 136" width="200" height="151" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="Grafen till en proportionalitet y lika med k x: en rät linje som börjar i origo och stiger uppåt åt höger."><g stroke="rgba(31,37,48,0.15)" stroke-width="1"><line x1="46" y1="20" x2="46" y2="110"/><line x1="72" y1="20" x2="72" y2="110"/><line x1="98" y1="20" x2="98" y2="110"/><line x1="124" y1="20" x2="124" y2="110"/><line x1="150" y1="20" x2="150" y2="110"/><line x1="20" y1="84" x2="170" y2="84"/><line x1="20" y1="58" x2="170" y2="58"/><line x1="20" y1="32" x2="170" y2="32"/></g><line x1="20" y1="110" x2="174" y2="110" stroke="#1f2530" stroke-width="1.6"/><polygon points="182,110 172,105.5 172,114.5" fill="#1f2530"/><line x1="20" y1="110" x2="20" y2="14" stroke="#1f2530" stroke-width="1.6"/><polygon points="20,6 15.5,16 24.5,16" fill="#1f2530"/><text x="180" y="127" font-size="17" text-anchor="end" fill="#1f2530"><tspan font-style="italic">x</tspan></text><text x="28" y="14" font-size="17" fill="#1f2530"><tspan font-style="italic">y</tspan></text><line x1="20" y1="110" x2="160" y2="23" stroke="#2563c9" stroke-width="2.4"/><circle cx="20" cy="110" r="3.6" fill="#2563c9"/><text x="16" y="128" font-size="16" text-anchor="start" fill="#1f2530">origo</text><text x="88" y="46" font-size="17" text-anchor="end" fill="#2563c9"><tspan font-style="italic">y</tspan> = <tspan font-style="italic">kx</tspan></text></svg>
:::
:::

::: sampunkt "Så avgör du"
- **Tabell:** alla kvoter $\dfrac{y}{x}$ ska vara lika.
- **Graf:** rät linje genom origo.
- **Formel:** $y = kx$, utan konstantterm.
- Finns en fast avgift är sambandet linjärt, men ingen proportionalitet.
:::
:::
