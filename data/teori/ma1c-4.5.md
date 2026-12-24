---
id: ma1c-4.5
title: Räta linjens ekvation
course: Matematik nivå 1c
chapter: Räta linjer och funktioner
chapterNumber: 4
section: '4.5'
---

# Räta linjens ekvation

Vi känner redan räta linjens ekvation i *k*-form. **R**äta **l**injens
**e**kvation förkortas ibland RLE.

::: formel "Räta linjens ekvation (i *k*-form)"
$$
y = kx + m
$$
:::

$k$-värdet motsvarar linjens lutning, och den beräknas med ett trappsteg:

$$
k = \frac{\text{trappstegets höjd}}{\text{trappstegets längd}}
= \frac{\text{förändring i } y\text{-led}}{\text{förändring i } x\text{-led}}
= \frac{\Delta y}{\Delta x} \quad (1)
$$

Undersök själv: i grafen nedan har trappsteget längden $\Delta x = 1$, så
trappstegets höjd är precis $\Delta y = k$. Dra i reglagen och se hur
trappsteget följer linjens lutning.

::: graf
titel: y = kx + m
uttryck: k*x + m
ekvation: y = {k}x + {m}
lutningstriangel: ja
k: 0.5, -4, 4, 0.5
m: 2, -5, 5, 1
x: -6, 6
y: -6, 6
:::

Vi kan också beräkna $k$-värdet utan att rita linjen, om vi känner två
punkter på den, $(x_1, y_1)$ och $(x_2, y_2)$. Förändringen i *y*-led $\Delta y$ fås av differensen mellan två
*y*-koordinater, det vill säga

$$
\Delta y = y_2 - y_1
$$

På motsvarande sätt gäller

$$
\Delta x = x_2 - x_1
$$

Insättning av dessa i (1), $k = \dfrac{\Delta y}{\Delta x}$, ger formeln
för riktningskoefficienten.

::: formel "Riktningskoefficient"
$$
k = \frac{y_2 - y_1}{x_2 - x_1}
$$
:::

Vilken av punkterna som får vara nummer 1 spelar ingen roll. Men punkterna
måste komma i **samma ordning** i täljaren och i nämnaren, annars får $k$
fel tecken.

Har punkterna samma *x*-koordinat blir nämnaren 0. Då är linjen lodrät och
saknar riktningskoefficient.

::: exempel "Exempel 1: *k*-värdet ur två punkter (Grund)"
hjälpmedel: utan
**Beräkna riktningskoefficienten för linjen som går genom punkterna
$(-6, -1)$ och $(2, 3)$.**

::: handskrift
typ: tvapunkter
:::

::: textlosning
Vi ställer upp formeln för riktningskoefficienten:

$$
k = \frac{y_2 - y_1}{x_2 - x_1}
$$

Den första punkten är $(x_1, y_1) = (-6, -1)$ och den andra är
$(x_2, y_2) = (2, 3)$. Insättning i formeln ovan ger

$$
k = \frac{3 - (-1)}{2 - (-6)} = \frac{3 + 1}{2 + 6} = \frac{4}{8} = \frac{1}{2}
$$

**Svar:** $k = \dfrac{1}{2}$ eller 0,5
:::
:::

## Enpunktsform

Känner vi riktningskoefficienten $k$ och en punkt $(x_1, y_1)$ på linjen
kan vi skriva linjens ekvation direkt, utan att först räkna ut $m$. Den
formen kallas **enpunktsform**.

::: formel "Räta linjens ekvation på enpunktsform"
$$
y - y_1 = k(x - x_1)
$$

där $k$ är linjens riktningskoefficient och $(x_1, y_1)$ är en punkt på
linjen.

::: härledning "Härledning: enpunktsform"
Låt $(x, y)$ vara en punkt på linjen, vilken som helst. Riktningskoefficienten
mellan den och den kända punkten $(x_1, y_1)$ är

$$
k = \frac{y - y_1}{x - x_1}
$$

Vi multiplicerar båda led med $(x - x_1)$:

$$
k(x - x_1) = y - y_1
$$

Byter vi plats på leden får vi enpunktsformen, $y - y_1 = k(x - x_1)$.
:::
:::

Enpunktsformen är bra när uppgiften ger en punkt och lutningen. Vi sätter
bara in tre tal och har ekvationen klar, utan att lösa någon ekvation för att
få $m$. Behöver vi linjen på *k*-form, $y = kx + m$, löser
vi ut $y$ ur enpunktsformen.

::: exempel "Exempel 2: Bestäm ekvationen ur punkt och lutning (Mellan)"
hjälpmedel: utan
**En rät linje går genom punkten $(4, -3)$ och har riktningskoefficienten 2.<br>a) Bestäm linjens ekvation på *k*-form.<br>b) Skriv linjens ekvation på enpunktsform.**

::: handskrift
typ: punktlutning
:::

::: textlosning
**a)** Vi ställer upp räta linjens ekvation:

$$
y = kx + m
$$

Vi sätter in $k = 2$, vilket ger

$$
y = 2x + m
$$

För att ta reda på $m$-värdet sätter vi in en valfri punkt som ligger på
linjen, i detta fall $(4, -3)$. Vi sätter in $x = 4$ och $y = -3$ i formeln
ovan och löser ut $m$:

$$
-3 = 2 \cdot 4 + m
$$

$$
-3 = 8 + m
$$

Subtraherar 8 från båda led:

$$
-3 - 8 = 8 + m - 8
$$

$$
-11 = m
$$

Insättning av $k = 2$ och $m = -11$ i RLE ger $y = 2x - 11$.

**Svar:** $y = 2x - 11$

**b)** Vi ställer upp enpunktsformen:

$$
y - y_1 = k(x - x_1)
$$

Punkten är $(x_1, y_1) = (4, -3)$ och $k = 2$. Insättning i
$y - y_1 = k(x - x_1)$ ger

$$
y - (-3) = 2(x - 4)
$$

Minus framför ett negativt tal blir plus:

$$
y + 3 = 2(x - 4)
$$

**Svar:** $y + 3 = 2(x - 4)$
:::
:::

## Ekvationen ur två punkter

Ofta vet vi bara två punkter på linjen, till exempel två mätvärden i en
linjär modell. Då räknar vi först ut $k$ med formeln för
riktningskoefficienten. Sedan sätter vi in **en** av punkterna för att få
$m$. Den **andra** punkten sparar vi till en kontroll.

::: exempel "Exempel 3: Bestäm ekvationen ur två punkter (Mellan)"
hjälpmedel: utan
**En rät linje går genom punkterna $(-1, 5)$ och $(3, -7)$. Bestäm linjens ekvation på *k*-form.**

::: handskrift
typ: ekvtvapunkter
:::

::: textlosning
Vi kallar punkterna $(x_1, y_1) = (-1, 5)$ och $(x_2, y_2) = (3, -7)$ och
beräknar riktningskoefficienten:

$$
k = \frac{y_2 - y_1}{x_2 - x_1} = \frac{-7 - 5}{3 - (-1)} = \frac{-12}{4} = -3
$$

Med $k = -3$ blir räta linjens ekvation

$$
y = -3x + m
$$

Punkten $(-1, 5)$ ligger på linjen, så vi sätter in $x = -1$ och $y = 5$:

$$
5 = -3 \cdot (-1) + m
$$

$$
5 = 3 + m
$$

Subtraherar 3 från båda led:

$$
5 - 3 = 3 + m - 3
$$

$$
2 = m
$$

Linjens ekvation är alltså $y = -3x + 2$.

**Kontroll:** Den andra punkten är $(3, -7)$. Med $x = 3$ blir

$$
y = -3 \cdot 3 + 2 = -9 + 2 = -7
$$

vilket stämmer.

**Svar:** $y = -3x + 2$
:::
:::

::: exempel "Exempel 4: Bestäm *a* ur *k*-värdet (Avancerad)"
hjälpmedel: utan
**En rät linje går genom punkterna $(a, 2)$ och $(4, 3a)$ och har
riktningskoefficienten 2. Bestäm $a$.**

::: handskrift
typ: avariabel
:::

::: textlosning
Koordinaterna innehåller den okända variabeln $a$, men vi gör precis som
förut. Vi kallar punkterna $(x_1, y_1) = (a, 2)$ och
$(x_2, y_2) = (4, 3a)$ och sätter in koordinaterna i formeln för
riktningskoefficienten:

$$
k = \frac{y_2 - y_1}{x_2 - x_1} = \frac{3a - 2}{4 - a}
$$

Riktningskoefficienten ska vara 2, så $k = 2$ ger

$$
2 = \frac{3a - 2}{4 - a}
$$

Nämnaren får inte vara 0, så $a$ kan inte vara 4. Vi multiplicerar båda
led med $(4 - a)$:

$$
2 \cdot (4 - a) = \frac{3a - 2}{4 - a} \cdot (4 - a)
$$

$$
2(4 - a) = 3a - 2
$$

$$
8 - 2a = 3a - 2
$$

Adderar $2a$ till båda led:

$$
8 - 2a + 2a = 3a - 2 + 2a
$$

$$
8 = 5a - 2
$$

Adderar 2 till båda led:

$$
8 + 2 = 5a - 2 + 2
$$

$$
10 = 5a
$$

Dividerar båda led med 5:

$$
\frac{10}{5} = \frac{5a}{5}
$$

$$
2 = a
$$

**Kontroll:** Med $a = 2$ blir punkterna $(2, 2)$ och $(4, 6)$, och

$$
k = \frac{6 - 2}{4 - 2} = \frac{4}{2} = 2
$$

vilket stämmer.

**Svar:** $a = 2$
:::
:::

::: sammanfattning "Sammanfattning"

::: sampunkt "Räta linjens ekvation (RLE)"
- $y = kx + m$
- $k$ är lutningen, $m$ är skärningen med *y*-axeln.
:::

::: sampunkt "*k* ur två punkter"
- $k = \dfrac{y_2 - y_1}{x_2 - x_1}$
- Kommer av $\dfrac{\Delta y}{\Delta x}$ med
  $\Delta y = y_2 - y_1$ och $\Delta x = x_2 - x_1$.
- **Samma ordning i täljare och nämnare.**
- Samma *x*-koordinat: lodrät linje, inget $k$.

::: figur
<svg viewBox="4 8 242 110" width="307" height="139" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="Två punkter på en rät linje, (x₁, y₁) och (x₂, y₂). Ett streckat trappsteg mellan dem visar Δx = x₂ − x₁ i sidled och Δy = y₂ − y₁ i höjdled."><line x1="24" y1="95" x2="172" y2="21" stroke="#2563c9" stroke-width="2.2"/><line x1="30" y1="92" x2="150" y2="92" stroke="#1f2530" stroke-width="1.6" stroke-dasharray="5 4"/><line x1="150" y1="92" x2="150" y2="32" stroke="#1f2530" stroke-width="1.6" stroke-dasharray="5 4"/><circle cx="30" cy="92" r="3.6" fill="#1f2530"/><circle cx="150" cy="32" r="3.6" fill="#1f2530"/><text x="30" y="112" font-size="15" text-anchor="middle" fill="#1f2530">(<tspan font-style="italic">x</tspan>₁, <tspan font-style="italic">y</tspan>₁)</text><text x="144" y="24" font-size="15" text-anchor="end" fill="#1f2530">(<tspan font-style="italic">x</tspan>₂, <tspan font-style="italic">y</tspan>₂)</text><text x="112" y="112" font-size="15" text-anchor="middle" fill="#1f2530">Δ<tspan font-style="italic">x</tspan> = <tspan font-style="italic">x</tspan>₂ − <tspan font-style="italic">x</tspan>₁</text><text x="158" y="67" font-size="15" fill="#1f2530">Δ<tspan font-style="italic">y</tspan> = <tspan font-style="italic">y</tspan>₂ − <tspan font-style="italic">y</tspan>₁</text></svg>
:::
:::

::: sampunkt "Ekvation ur punkt och lutning"
1. Sätt in $k$ i $y = kx + m$.
2. Sätt in punktens koordinater.
3. Lös ut $m$.
- Punkten $(4, -3)$ med $k = 2$ ger
  $-3 = 2 \cdot 4 + m$, alltså $m = -11$.
:::

::: sampunkt "Ekvation ur två punkter"
1. Räkna ut $k$ med formeln.
2. Sätt in en av punkterna och lös ut $m$.
3. Kontrollera med den **andra** punkten.
:::

::: sampunkt "Enpunktsform"
- $y - y_1 = k(x - x_1)$
- Punkt och lutning ger ekvationen direkt, utan att $m$ räknas ut.
- Punkten $(4, -3)$ med $k = 2$ ger $y + 3 = 2(x - 4)$.
:::
:::
