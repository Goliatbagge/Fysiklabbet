---
id: ma1c-4.4
title: Från graf till ekvation
course: Matematik nivå 1c
chapter: Räta linjer och funktioner
chapterNumber: 4
section: '4.4'
---

# Från graf till ekvation

Hittills har vi ritat räta linjer utifrån ekvationer på formen
$y = kx + m$, där $k$ och $m$ är konstanter (tal). Den formen kallas
**räta linjens ekvation i *k*-form**.

Nu går vi åt andra hållet: vi har en graf och vill hitta linjens ekvation.
Då behöver vi veta var $k$ och $m$ syns i grafen.

## Vad motsvarar *m*-värdet?

Vi börjar med att undersöka vad $m$-värdet motsvarar. Vi ritar upp
graferna till $y = 2x - 1$, $y = 2x$ och $y = 2x + 1$ för att se
skillnaden:

::: figur
<svg viewBox="-13 -27 184 278" width="250" height="377" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="Tre räta linjer som lutar lika mycket: y = 2x − 1, y = 2x och y = 2x + 1. De skär y-axeln vid −1, 0 och 1. Peka eller tryck på en linje så visas dess ekvation och var den skär y-axeln." style="overflow:visible"><style>.q44a-g{cursor:pointer;outline:none}.q44a-g .q44a-l{transition:stroke-width .18s ease}.q44a-g:hover .q44a-l,.q44a-g:focus .q44a-l{stroke-width:3.5}.q44a-lbl,.q44a-hl{opacity:0;transition:opacity .18s ease;pointer-events:none}.q44a-g:hover .q44a-lbl,.q44a-g:focus .q44a-lbl,.q44a-g:hover .q44a-hl,.q44a-g:focus .q44a-hl{opacity:1}svg:has(.q44a-m-1:hover,.q44a-m-1:focus) .q44a-s-1{font-weight:700;fill:#4a7d3a}svg:has(.q44a-m1:hover,.q44a-m1:focus) .q44a-s1{font-weight:700;fill:#c8324a}</style><line x1="0" y1="-6" x2="0" y2="246" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="24" y1="-6" x2="24" y2="246" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="48" y1="-6" x2="48" y2="246" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="72" y1="-6" x2="72" y2="246" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="96" y1="-6" x2="96" y2="246" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="120" y1="-6" x2="120" y2="246" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="144" y1="-6" x2="144" y2="246" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="-6" y1="240" x2="150" y2="240" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="-6" y1="216" x2="150" y2="216" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="-6" y1="192" x2="150" y2="192" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="-6" y1="168" x2="150" y2="168" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="-6" y1="144" x2="150" y2="144" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="-6" y1="120" x2="150" y2="120" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="-6" y1="96" x2="150" y2="96" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="-6" y1="72" x2="150" y2="72" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="-6" y1="48" x2="150" y2="48" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="-6" y1="24" x2="150" y2="24" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="-6" y1="0" x2="150" y2="0" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="-6" y1="144" x2="159" y2="144" stroke="#1f2530" stroke-width="1.6"/><polygon points="168,144 158,139.5 158,148.5" fill="#1f2530"/><line x1="72" y1="246" x2="72" y2="-15" stroke="#1f2530" stroke-width="1.6"/><polygon points="72,-24 67.5,-14 76.5,-14" fill="#1f2530"/><text x="167" y="135" font-size="14" text-anchor="end" fill="#1f2530"><tspan font-style="italic">x</tspan></text><text x="81" y="-13" font-size="14" text-anchor="start" fill="#1f2530"><tspan font-style="italic">y</tspan></text><text x="-2" y="160" font-size="12" text-anchor="middle" fill="#1f2530">−3</text><text x="22" y="160" font-size="12" text-anchor="middle" fill="#1f2530">−2</text><text x="96" y="160" font-size="12" text-anchor="middle" fill="#1f2530">1</text><text x="120" y="160" font-size="12" text-anchor="middle" fill="#1f2530">2</text><text x="144" y="160" font-size="12" text-anchor="middle" fill="#1f2530">3</text><text x="79" y="244.2" font-size="12" text-anchor="start" fill="#1f2530">−4</text><text x="79" y="220.2" font-size="12" text-anchor="start" fill="#1f2530">−3</text><text x="79" y="196.2" font-size="12" text-anchor="start" fill="#1f2530">−2</text><text x="79" y="172.2" font-size="12" text-anchor="start" fill="#1f2530" class="q44a-s-1">−1</text><text x="65" y="124.2" font-size="12" text-anchor="end" fill="#1f2530" class="q44a-s1">1</text><text x="65" y="100.2" font-size="12" text-anchor="end" fill="#1f2530">2</text><text x="65" y="76.2" font-size="12" text-anchor="end" fill="#1f2530">3</text><text x="65" y="52.2" font-size="12" text-anchor="end" fill="#1f2530">4</text><text x="65" y="28.2" font-size="12" text-anchor="end" fill="#1f2530">5</text><text x="65" y="4.2" font-size="12" text-anchor="end" fill="#1f2530">6</text><g class="q44a-g q44a-m-1" tabindex="0"><line x1="33.6" y1="244.8" x2="158.4" y2="-4.8" stroke="transparent" stroke-width="14"/><line x1="33.6" y1="244.8" x2="158.4" y2="-4.8" stroke="#4a7d3a" stroke-width="2" class="q44a-l"/><g class="q44a-hl"><circle cx="72" cy="168" r="4" fill="#4a7d3a"/></g><g class="q44a-lbl"><text x="164" y="-13" font-size="13" text-anchor="end" fill="#4a7d3a"><tspan font-style="italic">y</tspan> = 2<tspan font-style="italic">x</tspan> <tspan font-weight="700">− 1</tspan></text></g></g><g class="q44a-g" tabindex="0"><line x1="21.6" y1="244.8" x2="146.4" y2="-4.8" stroke="transparent" stroke-width="14"/><line x1="21.6" y1="244.8" x2="146.4" y2="-4.8" stroke="#2563c9" stroke-width="2" class="q44a-l"/><g class="q44a-hl"><circle cx="72" cy="144" r="4" fill="#2563c9"/></g><g class="q44a-lbl"><text x="164" y="-13" font-size="13" text-anchor="end" fill="#2563c9"><tspan font-style="italic">y</tspan> = 2<tspan font-style="italic">x</tspan></text></g></g><g class="q44a-g q44a-m1" tabindex="0"><line x1="9.6" y1="244.8" x2="134.4" y2="-4.8" stroke="transparent" stroke-width="14"/><line x1="9.6" y1="244.8" x2="134.4" y2="-4.8" stroke="#c8324a" stroke-width="2" class="q44a-l"/><g class="q44a-hl"><circle cx="72" cy="120" r="4" fill="#c8324a"/></g><g class="q44a-lbl"><text x="164" y="-13" font-size="13" text-anchor="end" fill="#c8324a"><tspan font-style="italic">y</tspan> = 2<tspan font-style="italic">x</tspan> <tspan font-weight="700">+ 1</tspan></text></g></g></svg>

Grön linje: $y = 2x - 1$. Blå linje: $y = 2x$. Röd linje: $y = 2x + 1$. Peka eller tryck på en linje så visas dess ekvation.
:::

Vi ser att linjen
- $y = 2x - 1$ skär *y*-axeln vid $y = -1$
- $y = 2x$ skär *y*-axeln vid $y = 0$
- $y = 2x + 1$ skär *y*-axeln vid $y = 1$

$m$-värdet motsvarar alltså linjens **skärning med *y*-axeln**. Skärningen
med *y*-axeln kallas också ***y*-intercept**. I en linjär modell är $m$
startvärdet, alltså värdet när $x = 0$.

## Vad motsvarar *k*-värdet?

Vi studerar nu vad $k$-värdet motsvarar. Vi ritar upp graferna till
$y = 2x + 1$, $y = 3x + 1$ och $y = -2x + 1$ för att se skillnaden:

::: figur
<svg viewBox="-13 -27 184 278" width="250" height="377" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="Tre räta linjer som alla skär y-axeln i punkten (0, 1) men har olika lutning: 2, 3 och −2. Peka eller tryck på en linje så visas dess ekvation och ett trappsteg som visar lutningen." style="overflow:visible"><style>.q44b-g{cursor:pointer;outline:none}.q44b-g .q44b-l{transition:stroke-width .18s ease}.q44b-g:hover .q44b-l,.q44b-g:focus .q44b-l{stroke-width:3.5}.q44b-lbl,.q44b-hl{opacity:0;transition:opacity .18s ease;pointer-events:none}.q44b-g:hover .q44b-lbl,.q44b-g:focus .q44b-lbl,.q44b-g:hover .q44b-hl,.q44b-g:focus .q44b-hl{opacity:1}</style><line x1="0" y1="-6" x2="0" y2="246" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="24" y1="-6" x2="24" y2="246" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="48" y1="-6" x2="48" y2="246" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="72" y1="-6" x2="72" y2="246" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="96" y1="-6" x2="96" y2="246" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="120" y1="-6" x2="120" y2="246" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="144" y1="-6" x2="144" y2="246" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="-6" y1="240" x2="150" y2="240" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="-6" y1="216" x2="150" y2="216" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="-6" y1="192" x2="150" y2="192" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="-6" y1="168" x2="150" y2="168" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="-6" y1="144" x2="150" y2="144" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="-6" y1="120" x2="150" y2="120" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="-6" y1="96" x2="150" y2="96" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="-6" y1="72" x2="150" y2="72" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="-6" y1="48" x2="150" y2="48" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="-6" y1="24" x2="150" y2="24" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="-6" y1="0" x2="150" y2="0" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="-6" y1="144" x2="159" y2="144" stroke="#1f2530" stroke-width="1.6"/><polygon points="168,144 158,139.5 158,148.5" fill="#1f2530"/><line x1="72" y1="246" x2="72" y2="-15" stroke="#1f2530" stroke-width="1.6"/><polygon points="72,-24 67.5,-14 76.5,-14" fill="#1f2530"/><text x="167" y="135" font-size="14" text-anchor="end" fill="#1f2530"><tspan font-style="italic">x</tspan></text><text x="81" y="-13" font-size="14" text-anchor="start" fill="#1f2530"><tspan font-style="italic">y</tspan></text><text x="-2" y="160" font-size="12" text-anchor="middle" fill="#1f2530">−3</text><text x="22" y="160" font-size="12" text-anchor="middle" fill="#1f2530">−2</text><text x="120" y="160" font-size="12" text-anchor="middle" fill="#1f2530">2</text><text x="144" y="160" font-size="12" text-anchor="middle" fill="#1f2530">3</text><text x="79" y="244.2" font-size="12" text-anchor="start" fill="#1f2530">−4</text><text x="79" y="220.2" font-size="12" text-anchor="start" fill="#1f2530">−3</text><text x="79" y="196.2" font-size="12" text-anchor="start" fill="#1f2530">−2</text><text x="79" y="172.2" font-size="12" text-anchor="start" fill="#1f2530">−1</text><text x="65" y="124.2" font-size="12" text-anchor="end" fill="#1f2530">1</text><text x="65" y="76.2" font-size="12" text-anchor="end" fill="#1f2530">3</text><text x="65" y="52.2" font-size="12" text-anchor="end" fill="#1f2530">4</text><text x="65" y="28.2" font-size="12" text-anchor="end" fill="#1f2530">5</text><text x="65" y="4.2" font-size="12" text-anchor="end" fill="#1f2530">6</text><g class="q44b-g" tabindex="0"><line x1="9.6" y1="244.8" x2="134.4" y2="-4.8" stroke="transparent" stroke-width="14"/><line x1="9.6" y1="244.8" x2="134.4" y2="-4.8" stroke="#4a7d3a" stroke-width="2" class="q44b-l"/><g class="q44b-hl"><line x1="72" y1="120" x2="96" y2="120" stroke="#4a7d3a" stroke-width="1.8" stroke-dasharray="4 3"/><line x1="96" y1="120" x2="96" y2="72" stroke="#4a7d3a" stroke-width="3.4"/><text x="84" y="133" font-size="12" text-anchor="middle" fill="#4a7d3a">1</text><text x="102" y="101" font-size="13" text-anchor="start" fill="#4a7d3a" font-weight="700">2</text></g><g class="q44b-lbl"><text x="164" y="-13" font-size="13" text-anchor="end" fill="#4a7d3a"><tspan font-style="italic">y</tspan> = <tspan font-weight="700">2</tspan><tspan font-style="italic">x</tspan> + 1</text></g></g><g class="q44b-g" tabindex="0"><line x1="30.4" y1="244.8" x2="113.6" y2="-4.8" stroke="transparent" stroke-width="14"/><line x1="30.4" y1="244.8" x2="113.6" y2="-4.8" stroke="#2563c9" stroke-width="2" class="q44b-l"/><g class="q44b-hl"><line x1="72" y1="120" x2="96" y2="120" stroke="#2563c9" stroke-width="1.8" stroke-dasharray="4 3"/><line x1="96" y1="120" x2="96" y2="48" stroke="#2563c9" stroke-width="3.4"/><text x="84" y="133" font-size="12" text-anchor="middle" fill="#2563c9">1</text><text x="102" y="89" font-size="13" text-anchor="start" fill="#2563c9" font-weight="700">3</text></g><g class="q44b-lbl"><text x="164" y="-13" font-size="13" text-anchor="end" fill="#2563c9"><tspan font-style="italic">y</tspan> = <tspan font-weight="700">3</tspan><tspan font-style="italic">x</tspan> + 1</text></g></g><g class="q44b-g" tabindex="0"><line x1="9.6" y1="-4.8" x2="134.4" y2="244.8" stroke="transparent" stroke-width="14"/><line x1="9.6" y1="-4.8" x2="134.4" y2="244.8" stroke="#c8324a" stroke-width="2" class="q44b-l"/><g class="q44b-hl"><line x1="72" y1="120" x2="96" y2="120" stroke="#c8324a" stroke-width="1.8" stroke-dasharray="4 3"/><line x1="96" y1="120" x2="96" y2="168" stroke="#c8324a" stroke-width="3.4"/><text x="86" y="115" font-size="12" text-anchor="middle" fill="#c8324a">1</text><text x="102" y="134.8" font-size="13" text-anchor="start" fill="#c8324a" font-weight="700">−2</text></g><g class="q44b-lbl"><text x="164" y="-13" font-size="13" text-anchor="end" fill="#c8324a"><tspan font-style="italic">y</tspan> = <tspan font-weight="700">−2</tspan><tspan font-style="italic">x</tspan> + 1</text></g></g><circle cx="72" cy="120" r="3.2" fill="#1f2530"/></svg>

Grön linje: $y = 2x + 1$. Blå linje: $y = 3x + 1$. Röd linje:
$y = -2x + 1$. Alla tre skär *y*-axeln i $(0, 1)$. Peka eller tryck på en linje så visas dess ekvation och lutning.
:::

Vi ser att linjen
- $y = 2x + 1$ har lutningen **2** (den går 2 steg *uppåt* för varje steg åt höger)
- $y = 3x + 1$ har lutningen **3** (den går 3 steg *uppåt* för varje steg åt höger)
- $y = -2x + 1$ har lutningen **−2** (den går 2 steg *nedåt* för varje steg åt höger)

$k$-värdet motsvarar alltså linjens **lutning**. Linjens lutning kallas
också **riktningskoefficient**. I en linjär modell är $k$
förändringshastigheten, alltså hur mycket $y$ ändras när $x$ ökar med 1.

::: formel "Räta linjens ekvation (i *k*-form)"
Alla räta linjer (utom lodräta) kan beskrivas med ekvationen

$$
y = kx + m
$$

där $k$ motsvarar linjens lutning och $m$ motsvarar linjens skärning med
*y*-axeln.
:::

Ett positivt $k$-värde gör att linjen lutar uppåt (sett från vänster till
höger) och ett negativt $k$-värde gör att linjen lutar nedåt. Är $k = 0$ är
linjen vågrät. Då försvinner $x$ ur ekvationen: $y = 0 \cdot x + 3$ är
samma sak som $y = 3$.

$k$-värdet kan beräknas med ”trappstegsmetoden” där man ritar ett trappsteg
mellan två valfria punkter på linjen och tänker att man går *åt höger*.
Trappstegets höjd motsvarar då förändringen i *y*-led, vilket skrivs
$\Delta y$, och trappstegets längd motsvarar förändringen i *x*-led, vilket
skrivs $\Delta x$. Den grekiska bokstaven $\Delta$ uttalas ”delta” och
betyder *förändring*. $\Delta y$ läses alltså ”delta *y*” och betyder hur
mycket *y* ändras.

::: formel "Beräkna linjens lutning (*k*-värde)"
$$
k = \frac{\text{trappstegets höjd}}{\text{trappstegets längd}}
= \frac{\text{förändring i } y\text{-led}}{\text{förändring i } x\text{-led}}
= \frac{\Delta y}{\Delta x}
$$

::: figur
<svg viewBox="12 4 240 186" width="305" height="236" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="En rät linje genom två punkter. En streckad vågrät hjälplinje visar förändringen i x-led, Δx, och en streckad lodrät hjälplinje visar förändringen i y-led, Δy."><line x1="30" y1="175" x2="236" y2="175" stroke="#1f2530" stroke-width="1.6"/><polygon points="246,175 236,170.5 236,179.5" fill="#1f2530"/><line x1="30" y1="175" x2="30" y2="20" stroke="#1f2530" stroke-width="1.6"/><polygon points="30,10 25.5,20 34.5,20" fill="#1f2530"/><text x="244" y="168" font-size="15" text-anchor="end" fill="#1f2530" font-style="italic">x</text><text x="38" y="20" font-size="15" text-anchor="start" fill="#1f2530" font-style="italic">y</text><line x1="46" y1="157" x2="226" y2="29.5" stroke="#4a7d3a" stroke-width="2.2"/><line x1="70" y1="140" x2="190" y2="140" stroke="#1f2530" stroke-width="1.4" stroke-dasharray="5 4"/><line x1="190" y1="140" x2="190" y2="55" stroke="#1f2530" stroke-width="1.4" stroke-dasharray="5 4"/><circle cx="70" cy="140" r="3.6" fill="#1f2530"/><circle cx="190" cy="55" r="3.6" fill="#1f2530"/><text x="130" y="159" font-size="15" text-anchor="middle" fill="#1f2530">Δ<tspan font-style="italic">x</tspan></text><text x="198" y="102.5" font-size="15" text-anchor="start" fill="#1f2530">Δ<tspan font-style="italic">y</tspan></text></svg>

Två punkter på linjen. Den streckade vågräta sträckan är förändringen i *x*-led, $\Delta x$, och den lodräta är förändringen i *y*-led, $\Delta y$.
:::
:::

Figurerna ovan visade tre linjer i taget. Undersök i stället själv genom
att dra i $k$ och $m$ nedan. Det streckade trappsteget har längden 1, så
trappstegets höjd är alltid lika med $k$. Startläget visar $y = 2x + 1$
från figurerna ovan. Prova också att sätta $k = 0$.

::: graf
titel: y = kx + m
uttryck: k*x + m
ekvation: y = {k}x + {m}
lutningstriangel: ja
k: 2, -5, 5, 0.5
m: 1, -6, 6, 1
x: -6, 6
y: -6, 6
:::

::: exempel "Exempel 1: Bestäm linjens ekvation (Grund)"
hjälpmedel: utan
**Bestäm ekvationen för linjen nedan.**

::: figur
<svg viewBox="-14 -29 188 272" width="223" height="323" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="En rät linje i ett koordinatsystem. Linjen går bland annat genom punkterna (0, 3) och (1, 5)."><line x1="0" y1="-6" x2="0" y2="237" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="21" y1="-6" x2="21" y2="237" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="42" y1="-6" x2="42" y2="237" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="63" y1="-6" x2="63" y2="237" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="84" y1="-6" x2="84" y2="237" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="105" y1="-6" x2="105" y2="237" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="126" y1="-6" x2="126" y2="237" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="147" y1="-6" x2="147" y2="237" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="-6" y1="231" x2="153" y2="231" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="-6" y1="210" x2="153" y2="210" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="-6" y1="189" x2="153" y2="189" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="-6" y1="168" x2="153" y2="168" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="-6" y1="147" x2="153" y2="147" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="-6" y1="126" x2="153" y2="126" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="-6" y1="105" x2="153" y2="105" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="-6" y1="84" x2="153" y2="84" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="-6" y1="63" x2="153" y2="63" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="-6" y1="42" x2="153" y2="42" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="-6" y1="21" x2="153" y2="21" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="-6" y1="0" x2="153" y2="0" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="-6" y1="168" x2="162" y2="168" stroke="#1f2530" stroke-width="1.6"/><polygon points="171,168 161,163.5 161,172.5" fill="#1f2530"/><line x1="84" y1="237" x2="84" y2="-15" stroke="#1f2530" stroke-width="1.6"/><polygon points="84,-24 79.5,-14 88.5,-14" fill="#1f2530"/><text x="170" y="159" font-size="16" text-anchor="end" fill="#1f2530"><tspan font-style="italic">x</tspan></text><text x="93" y="-13" font-size="16" text-anchor="start" fill="#1f2530"><tspan font-style="italic">y</tspan></text><text x="-2" y="186" font-size="14" text-anchor="middle" fill="#1f2530">−4</text><text x="19" y="186" font-size="14" text-anchor="middle" fill="#1f2530">−3</text><text x="105" y="186" font-size="14" text-anchor="middle" fill="#1f2530">1</text><text x="126" y="186" font-size="14" text-anchor="middle" fill="#1f2530">2</text><text x="147" y="186" font-size="14" text-anchor="middle" fill="#1f2530">3</text><text x="77" y="235.9" font-size="14" text-anchor="end" fill="#1f2530">−3</text><text x="77" y="214.9" font-size="14" text-anchor="end" fill="#1f2530">−2</text><text x="77" y="193.9" font-size="14" text-anchor="end" fill="#1f2530">−1</text><text x="77" y="151.9" font-size="14" text-anchor="end" fill="#1f2530">1</text><text x="77" y="109.9" font-size="14" text-anchor="end" fill="#1f2530">3</text><text x="77" y="88.9" font-size="14" text-anchor="end" fill="#1f2530">4</text><text x="77" y="67.9" font-size="14" text-anchor="end" fill="#1f2530">5</text><text x="77" y="46.9" font-size="14" text-anchor="end" fill="#1f2530">6</text><text x="77" y="25.9" font-size="14" text-anchor="end" fill="#1f2530">7</text><text x="77" y="4.9" font-size="14" text-anchor="end" fill="#1f2530">8</text><line x1="18.9" y1="235.2" x2="138.6" y2="-4.2" stroke="#4a7d3a" stroke-width="2"/></svg>
:::

::: handskrift
typ: linjensekv
:::

::: textlosning
När vi ska bestämma linjens ekvation ska vi ta fram dess $k$- och
$m$-värde och sedan sätta in dem i räta linjens ekvation $y = kx + m$.

$k = 2$ (linjen går upp två steg för varje steg vi går åt höger)

$m = 3$ (linjens skärning med *y*-axeln)

Insättning av $k = 2$ och $m = 3$ i räta linjens ekvation ger
$y = 2x + 3$.

**Svar:** $y = 2x + 3$
:::
:::

::: exempel "Exempel 2: Bestäm lutningen (Grund)"
hjälpmedel: utan
**Bestäm linjens riktningskoefficient.**

::: figur
<svg viewBox="-8 -31 222 194" width="234" height="205" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="En fallande rät linje i ett koordinatsystem. Linjen går bland annat genom punkterna (4, 5) och (9, 2)."><line x1="0" y1="-6" x2="0" y2="136" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="17" y1="-6" x2="17" y2="136" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="34" y1="-6" x2="34" y2="136" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="51" y1="-6" x2="51" y2="136" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="68" y1="-6" x2="68" y2="136" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="85" y1="-6" x2="85" y2="136" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="102" y1="-6" x2="102" y2="136" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="119" y1="-6" x2="119" y2="136" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="136" y1="-6" x2="136" y2="136" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="153" y1="-6" x2="153" y2="136" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="170" y1="-6" x2="170" y2="136" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="187" y1="-6" x2="187" y2="136" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="-6" y1="136" x2="193" y2="136" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="-6" y1="119" x2="193" y2="119" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="-6" y1="102" x2="193" y2="102" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="-6" y1="85" x2="193" y2="85" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="-6" y1="68" x2="193" y2="68" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="-6" y1="51" x2="193" y2="51" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="-6" y1="34" x2="193" y2="34" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="-6" y1="17" x2="193" y2="17" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="-6" y1="0" x2="193" y2="0" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="-6" y1="136" x2="202" y2="136" stroke="#1f2530" stroke-width="1.6"/><polygon points="211,136 201,131.5 201,140.5" fill="#1f2530"/><line x1="17" y1="136" x2="17" y2="-15" stroke="#1f2530" stroke-width="1.6"/><polygon points="17,-24 12.5,-14 21.5,-14" fill="#1f2530"/><text x="210" y="127" font-size="18" text-anchor="end" fill="#1f2530"><tspan font-style="italic">x</tspan></text><text x="26" y="-13" font-size="18" text-anchor="start" fill="#1f2530"><tspan font-style="italic">y</tspan></text><text x="51" y="156" font-size="16" text-anchor="middle" fill="#1f2530">2</text><text x="85" y="156" font-size="16" text-anchor="middle" fill="#1f2530">4</text><text x="119" y="156" font-size="16" text-anchor="middle" fill="#1f2530">6</text><text x="153" y="156" font-size="16" text-anchor="middle" fill="#1f2530">8</text><text x="187" y="156" font-size="16" text-anchor="middle" fill="#1f2530">10</text><text x="10" y="107.6" font-size="16" text-anchor="end" fill="#1f2530">2</text><text x="10" y="73.6" font-size="16" text-anchor="end" fill="#1f2530">4</text><text x="10" y="39.6" font-size="16" text-anchor="end" fill="#1f2530">6</text><line x1="-3.4" y1="-2" x2="193.8" y2="116.3" stroke="#4a7d3a" stroke-width="2"/></svg>
:::

::: handskrift
typ: riktkoeff
:::

::: textlosning
Riktningskoefficienten är detsamma som lutningen eller $k$-värdet. Går vi
bara 1 steg åt höger hamnar vi mellan två rutlinjer, så höjden blir svår att
läsa av. Vi markerar i stället två punkter där linjen går precis genom ett
hörn i rutnätet och ritar ett trappsteg mellan dem:

::: figur
<svg viewBox="-8 -31 222 194" width="234" height="205" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="Samma fallande linje med punkterna (4, 5) och (9, 2) markerade. Ett streckat trappsteg går 5 steg åt höger och sedan 3 steg nedåt."><line x1="0" y1="-6" x2="0" y2="136" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="17" y1="-6" x2="17" y2="136" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="34" y1="-6" x2="34" y2="136" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="51" y1="-6" x2="51" y2="136" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="68" y1="-6" x2="68" y2="136" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="85" y1="-6" x2="85" y2="136" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="102" y1="-6" x2="102" y2="136" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="119" y1="-6" x2="119" y2="136" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="136" y1="-6" x2="136" y2="136" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="153" y1="-6" x2="153" y2="136" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="170" y1="-6" x2="170" y2="136" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="187" y1="-6" x2="187" y2="136" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="-6" y1="136" x2="193" y2="136" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="-6" y1="119" x2="193" y2="119" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="-6" y1="102" x2="193" y2="102" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="-6" y1="85" x2="193" y2="85" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="-6" y1="68" x2="193" y2="68" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="-6" y1="51" x2="193" y2="51" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="-6" y1="34" x2="193" y2="34" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="-6" y1="17" x2="193" y2="17" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="-6" y1="0" x2="193" y2="0" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="-6" y1="136" x2="202" y2="136" stroke="#1f2530" stroke-width="1.6"/><polygon points="211,136 201,131.5 201,140.5" fill="#1f2530"/><line x1="17" y1="136" x2="17" y2="-15" stroke="#1f2530" stroke-width="1.6"/><polygon points="17,-24 12.5,-14 21.5,-14" fill="#1f2530"/><text x="210" y="127" font-size="18" text-anchor="end" fill="#1f2530"><tspan font-style="italic">x</tspan></text><text x="26" y="-13" font-size="18" text-anchor="start" fill="#1f2530"><tspan font-style="italic">y</tspan></text><text x="51" y="156" font-size="16" text-anchor="middle" fill="#1f2530">2</text><text x="85" y="156" font-size="16" text-anchor="middle" fill="#1f2530">4</text><text x="119" y="156" font-size="16" text-anchor="middle" fill="#1f2530">6</text><text x="153" y="156" font-size="16" text-anchor="middle" fill="#1f2530">8</text><text x="187" y="156" font-size="16" text-anchor="middle" fill="#1f2530">10</text><text x="10" y="107.6" font-size="16" text-anchor="end" fill="#1f2530">2</text><text x="10" y="73.6" font-size="16" text-anchor="end" fill="#1f2530">4</text><text x="10" y="39.6" font-size="16" text-anchor="end" fill="#1f2530">6</text><line x1="-3.4" y1="-2" x2="193.8" y2="116.3" stroke="#4a7d3a" stroke-width="2"/><line x1="85" y1="51" x2="170" y2="51" stroke="#1f2530" stroke-width="1.4" stroke-dasharray="4 3"/><line x1="170" y1="51" x2="170" y2="102" stroke="#1f2530" stroke-width="1.4" stroke-dasharray="4 3"/><circle cx="85" cy="51" r="3.4" fill="#2563c9"/><circle cx="170" cy="102" r="3.4" fill="#2563c9"/><text x="79" y="68" font-size="15" text-anchor="end" fill="#2563c9">(4, 5)</text><text x="164" y="120" font-size="15" text-anchor="end" fill="#2563c9">(9, 2)</text><text x="127.5" y="45" font-size="15" text-anchor="middle" fill="#1f2530">5</text><text x="177" y="81" font-size="15" text-anchor="start" fill="#1f2530">−3</text></svg>
:::

Trappsteget går 5 steg åt höger och 3 steg nedåt, så $\Delta x = 5$ och
$\Delta y = -3$:

$$
k = \frac{\Delta y}{\Delta x} = \frac{-3}{5} = -\frac{3}{5}
$$

**Svar:** $k = -\dfrac{3}{5}$
:::
:::

::: exempel "Exempel 3: Laddning av en elbil (Mellan)"
hjälpmedel: utan
**En elbil laddas. Grafen visar hur många kilowattimmar (kWh) $y$ som finns i batteriet $x$ minuter efter att laddningen startade.<br>a) Bestäm linjens ekvation.<br>b) Vad betyder $k$-värdet och $m$-värdet för elbilen?**

::: figur
<svg viewBox="-42 -30 226 213" width="253" height="238" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="En stigande rät linje från punkten (0, 10) till punkten (25, 60). På x-axeln är en ruta 5 minuter och på y-axeln är en ruta 10 kilowattimmar."><line x1="0" y1="-6" x2="0" y2="156" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="26" y1="-6" x2="26" y2="156" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="52" y1="-6" x2="52" y2="156" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="78" y1="-6" x2="78" y2="156" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="104" y1="-6" x2="104" y2="156" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="130" y1="-6" x2="130" y2="156" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="156" y1="-6" x2="156" y2="156" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0" y1="156" x2="162" y2="156" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0" y1="130" x2="162" y2="130" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0" y1="104" x2="162" y2="104" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0" y1="78" x2="162" y2="78" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0" y1="52" x2="162" y2="52" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0" y1="26" x2="162" y2="26" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0" y1="0" x2="162" y2="0" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0" y1="156" x2="171" y2="156" stroke="#1f2530" stroke-width="1.6"/><polygon points="180,156 170,151.5 170,160.5" fill="#1f2530"/><line x1="0" y1="156" x2="0" y2="-15" stroke="#1f2530" stroke-width="1.6"/><polygon points="0,-24 -4.5,-14 4.5,-14" fill="#1f2530"/><text x="179" y="147" font-size="17" text-anchor="end" fill="#1f2530"><tspan font-style="italic">x</tspan></text><text x="9" y="-13" font-size="17" text-anchor="start" fill="#1f2530"><tspan font-style="italic">y</tspan></text><text x="180" y="176" font-size="15" text-anchor="end" fill="#1f2530">min</text><text x="-9" y="-13" font-size="15" text-anchor="end" fill="#1f2530">kWh</text><text x="0" y="175" font-size="15" text-anchor="middle" fill="#1f2530">0</text><text x="26" y="175" font-size="15" text-anchor="middle" fill="#1f2530">5</text><text x="52" y="175" font-size="15" text-anchor="middle" fill="#1f2530">10</text><text x="78" y="175" font-size="15" text-anchor="middle" fill="#1f2530">15</text><text x="104" y="175" font-size="15" text-anchor="middle" fill="#1f2530">20</text><text x="130" y="175" font-size="15" text-anchor="middle" fill="#1f2530">25</text><text x="-7" y="135.3" font-size="15" text-anchor="end" fill="#1f2530">10</text><text x="-7" y="109.3" font-size="15" text-anchor="end" fill="#1f2530">20</text><text x="-7" y="83.3" font-size="15" text-anchor="end" fill="#1f2530">30</text><text x="-7" y="57.3" font-size="15" text-anchor="end" fill="#1f2530">40</text><text x="-7" y="31.3" font-size="15" text-anchor="end" fill="#1f2530">50</text><text x="-7" y="5.3" font-size="15" text-anchor="end" fill="#1f2530">60</text><line x1="0" y1="130" x2="130" y2="0" stroke="#4a7d3a" stroke-width="2"/></svg>
:::

::: handskrift
typ: elbilsladdning
:::

::: textlosning
**a)** Linjen skär *y*-axeln vid 10, så $m = 10$.

För att få $k$-värdet ritar vi ett trappsteg mellan två punkter som är lätta
att läsa av, $(0, 10)$ och $(10, 30)$. Rutorna är olika mycket värda på de två
axlarna: en ruta är 5 minuter i sidled men 10 kWh i höjdled. Därför läser vi
av trappsteget på axlarna i stället för att räkna rutor:

::: figur
<svg viewBox="-42 -30 226 213" width="253" height="238" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="Samma linje med punkterna (0, 10) och (10, 30) markerade. Ett streckat trappsteg går 10 minuter åt höger och 20 kilowattimmar uppåt."><line x1="0" y1="-6" x2="0" y2="156" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="26" y1="-6" x2="26" y2="156" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="52" y1="-6" x2="52" y2="156" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="78" y1="-6" x2="78" y2="156" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="104" y1="-6" x2="104" y2="156" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="130" y1="-6" x2="130" y2="156" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="156" y1="-6" x2="156" y2="156" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0" y1="156" x2="162" y2="156" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0" y1="130" x2="162" y2="130" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0" y1="104" x2="162" y2="104" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0" y1="78" x2="162" y2="78" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0" y1="52" x2="162" y2="52" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0" y1="26" x2="162" y2="26" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0" y1="0" x2="162" y2="0" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0" y1="156" x2="171" y2="156" stroke="#1f2530" stroke-width="1.6"/><polygon points="180,156 170,151.5 170,160.5" fill="#1f2530"/><line x1="0" y1="156" x2="0" y2="-15" stroke="#1f2530" stroke-width="1.6"/><polygon points="0,-24 -4.5,-14 4.5,-14" fill="#1f2530"/><text x="179" y="147" font-size="17" text-anchor="end" fill="#1f2530"><tspan font-style="italic">x</tspan></text><text x="9" y="-13" font-size="17" text-anchor="start" fill="#1f2530"><tspan font-style="italic">y</tspan></text><text x="180" y="176" font-size="15" text-anchor="end" fill="#1f2530">min</text><text x="-9" y="-13" font-size="15" text-anchor="end" fill="#1f2530">kWh</text><text x="0" y="175" font-size="15" text-anchor="middle" fill="#1f2530">0</text><text x="26" y="175" font-size="15" text-anchor="middle" fill="#1f2530">5</text><text x="52" y="175" font-size="15" text-anchor="middle" fill="#1f2530">10</text><text x="78" y="175" font-size="15" text-anchor="middle" fill="#1f2530">15</text><text x="104" y="175" font-size="15" text-anchor="middle" fill="#1f2530">20</text><text x="130" y="175" font-size="15" text-anchor="middle" fill="#1f2530">25</text><text x="-7" y="135.3" font-size="15" text-anchor="end" fill="#1f2530">10</text><text x="-7" y="109.3" font-size="15" text-anchor="end" fill="#1f2530">20</text><text x="-7" y="83.3" font-size="15" text-anchor="end" fill="#1f2530">30</text><text x="-7" y="57.3" font-size="15" text-anchor="end" fill="#1f2530">40</text><text x="-7" y="31.3" font-size="15" text-anchor="end" fill="#1f2530">50</text><text x="-7" y="5.3" font-size="15" text-anchor="end" fill="#1f2530">60</text><line x1="0" y1="130" x2="130" y2="0" stroke="#4a7d3a" stroke-width="2"/><line x1="0" y1="130" x2="52" y2="130" stroke="#1f2530" stroke-width="1.4" stroke-dasharray="4 3"/><line x1="52" y1="130" x2="52" y2="78" stroke="#1f2530" stroke-width="1.4" stroke-dasharray="4 3"/><circle cx="0" cy="130" r="3.4" fill="#2563c9"/><circle cx="52" cy="78" r="3.4" fill="#2563c9"/><text x="61" y="87" font-size="15" text-anchor="start" fill="#2563c9">(10, 30)</text><text x="26" y="146" font-size="15" text-anchor="middle" fill="#1f2530">10 min</text><text x="59" y="112" font-size="15" text-anchor="start" fill="#1f2530">20 kWh</text></svg>
:::

Trappsteget är 10 minuter långt och 20 kWh högt, så $\Delta x = 10$ och
$\Delta y = 20$:

$$
k = \frac{\Delta y}{\Delta x} = \frac{20}{10} = 2
$$

Insättning av $k = 2$ och $m = 10$ i räta linjens ekvation ger
$y = 2x + 10$.

**Svar:** $y = 2x + 10$

**b)** $k$-värdet är förändringen i *y*-led för varje steg i *x*-led, här
antalet kWh per minut. $m$-värdet är startvärdet, alltså energin i batteriet
när $x = 0$.

**Svar:** $k = 2$ betyder att energin i batteriet ökar med 2 kWh varje minut. $m = 10$ betyder att det fanns 10 kWh i batteriet när laddningen startade.
:::
:::

::: sammanfattning "Sammanfattning"

::: sampunkt "Räta linjens ekvation"
- $y = kx + m$
- Alla räta linjer utom de **lodräta** kan skrivas så.
:::

::: sampunkt "*m*-värdet"
- Linjens **skärning med $y$-axeln**.
- $y = 2x - 1$ skär i $-1$, $y = 2x$ i 0 och $y = 2x + 1$ i 1.
- I en linjär modell är $m$ **startvärdet**.
:::

::: sampunkt "*k*-värdet"
- Linjens **lutning**, kallas också **riktningskoefficient**.
- Positivt $k$: linjen lutar uppåt. Negativt $k$: nedåt. $k = 0$: vågrät.
- I en linjär modell är $k$ **förändringshastigheten**.
:::

::: sampunkt "Trappstegsmetoden"
- $k = \dfrac{\Delta y}{\Delta x}$, trappstegets höjd delad med dess längd.
- Rita trappsteget mellan två punkter på linjen och gå alltid **åt
  höger**.
- Går du nedåt är $\Delta y$ negativt.
- Läs av på axlarna. En ruta är inte alltid 1.

::: figur
<svg viewBox="10 0 168 120" width="200" height="143" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="En rät linje i ett koordinatsystem. Linjen skär y-axeln i m, som är markerat med en röd punkt. Mellan två punkter på linjen är ett trappsteg ritat, med längden Δx åt höger och höjden Δy uppåt."><line x1="13.6" y1="98" x2="169.6" y2="98" stroke="#1f2530" stroke-width="1.5" stroke-linecap="butt"/><polygon points="178.6,98 169.6,102 169.6,94" fill="#1f2530"/><line x1="40" y1="113.4" x2="40" y2="12.4" stroke="#1f2530" stroke-width="1.5" stroke-linecap="butt"/><polygon points="40,3.4 44,12.4 36,12.4" fill="#1f2530"/><text x="176.6" y="115" font-size="16" text-anchor="end" fill="#1f2530"><tspan font-style="italic">x</tspan></text><text x="48" y="13.4" font-size="16" fill="#1f2530"><tspan font-style="italic">y</tspan></text><line x1="13.6" y1="89.2" x2="167.6" y2="12.2" stroke="#2563c9" stroke-width="2.2"/><line x1="84" y1="54" x2="128" y2="54" stroke="#1f2530" stroke-width="1.6" stroke-dasharray="5 4"/><line x1="128" y1="54" x2="128" y2="32" stroke="#1f2530" stroke-width="1.6" stroke-dasharray="5 4"/><circle cx="84" cy="54" r="3.2" fill="#1f2530"/><circle cx="128" cy="32" r="3.2" fill="#1f2530"/><text x="106" y="73" font-size="16" text-anchor="middle" fill="#1f2530">Δ<tspan font-style="italic">x</tspan></text><text x="134" y="49" font-size="16" fill="#1f2530">Δ<tspan font-style="italic">y</tspan></text><circle cx="40" cy="76" r="4" fill="#c8324a"/><text x="47" y="93" font-size="16" fill="#c8324a"><tspan font-style="italic">m</tspan></text></svg>
:::
:::

::: sampunkt "Så bestämmer du ekvationen ur en graf"
1. Läs av $m$ där linjen skär $y$-axeln.
2. Räkna ut $k$ med ett trappsteg mellan två tydliga punkter.
3. Sätt in båda i $y = kx + m$.
:::
:::
