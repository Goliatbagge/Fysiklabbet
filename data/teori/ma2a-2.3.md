---
id: ma2a-2.3
title: Bestämma en linjär funktion
course: Matematik nivå 2a
chapter: Räta linjer och ekvationssystem
chapterNumber: 2
section: '2.3'
---

# Bestämma en linjär funktion

I arbetslivet får man sällan formeln färdig. Ofta har man bara två mätningar eller två priser.
Det räcker, för genom två punkter kan man bara dra en enda rät linje. Här lär du dig att ta
fram linjens ekvation ur två punkter. Du lär dig också att anpassa en linje till flera
mätvärden.

## Lutningen ur två punkter

Figuren visar linjen genom punkterna $(2, 3)$ och $(6, 5)$.

::: figur
<svg viewBox="-28 -206 298 228" width="367" height="281" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="En rät linje genom punkterna (2, 3) och (6, 5). Ett trappsteg går från den vänstra punkten 4 steg åt höger och 2 steg uppåt till den högra punkten."><line x1="0" y1="0" x2="0" y2="-180" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="30" y1="0" x2="30" y2="-180" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="60" y1="0" x2="60" y2="-180" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="90" y1="0" x2="90" y2="-180" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="120" y1="0" x2="120" y2="-180" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="150" y1="0" x2="150" y2="-180" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="180" y1="0" x2="180" y2="-180" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="210" y1="0" x2="210" y2="-180" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="240" y1="0" x2="240" y2="-180" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0" y1="0" x2="240" y2="0" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0" y1="-30" x2="240" y2="-30" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0" y1="-60" x2="240" y2="-60" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0" y1="-90" x2="240" y2="-90" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0" y1="-120" x2="240" y2="-120" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0" y1="-150" x2="240" y2="-150" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0" y1="-180" x2="240" y2="-180" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0" y1="0" x2="258" y2="0" stroke="#1f2530" stroke-width="1.6"/><polygon points="267,0 257,-4.5 257,4.5" fill="#1f2530"/><line x1="0" y1="0" x2="0" y2="-192" stroke="#1f2530" stroke-width="1.6"/><polygon points="0,-201 -4.5,-191 4.5,-191" fill="#1f2530"/><text x="266" y="-9" font-size="16" text-anchor="end" fill="#1f2530"><tspan font-style="italic">x</tspan></text><text x="9" y="-190" font-size="16" text-anchor="start" fill="#1f2530"><tspan font-style="italic">y</tspan></text><text x="30" y="17" font-size="14" text-anchor="middle" fill="#1f2530">1</text><text x="60" y="17" font-size="14" text-anchor="middle" fill="#1f2530">2</text><text x="90" y="17" font-size="14" text-anchor="middle" fill="#1f2530">3</text><text x="120" y="17" font-size="14" text-anchor="middle" fill="#1f2530">4</text><text x="150" y="17" font-size="14" text-anchor="middle" fill="#1f2530">5</text><text x="180" y="17" font-size="14" text-anchor="middle" fill="#1f2530">6</text><text x="210" y="17" font-size="14" text-anchor="middle" fill="#1f2530">7</text><text x="240" y="17" font-size="14" text-anchor="middle" fill="#1f2530">8</text><text x="-6" y="-25" font-size="14" text-anchor="end" fill="#1f2530">1</text><text x="-6" y="-55" font-size="14" text-anchor="end" fill="#1f2530">2</text><text x="-6" y="-85" font-size="14" text-anchor="end" fill="#1f2530">3</text><text x="-6" y="-115" font-size="14" text-anchor="end" fill="#1f2530">4</text><text x="-6" y="-145" font-size="14" text-anchor="end" fill="#1f2530">5</text><text x="-6" y="-175" font-size="14" text-anchor="end" fill="#1f2530">6</text><line x1="0" y1="-60" x2="240" y2="-180" stroke="#1f5fa8" stroke-width="2.6"/><line x1="60" y1="-90" x2="180" y2="-90" stroke="#b4530a" stroke-width="2" stroke-dasharray="6 4"/><line x1="180" y1="-90" x2="180" y2="-150" stroke="#b4530a" stroke-width="2" stroke-dasharray="6 4"/><circle cx="60" cy="-90" r="4.6" fill="#1f5fa8"/><circle cx="180" cy="-150" r="4.6" fill="#1f5fa8"/><text x="56" y="-101" font-size="14" text-anchor="end" fill="#1f2530">(2, 3)</text><text x="174" y="-161" font-size="14" text-anchor="end" fill="#1f2530">(6, 5)</text><text x="120" y="-71" font-size="14" text-anchor="middle" fill="#b4530a">6 − 2 = 4</text><text x="188" y="-130" font-size="14" text-anchor="start" fill="#b4530a">5 − 3 = 2</text></svg>
:::

Från den vänstra punkten till den högra ökar $x$ från 2 till 6, alltså med $6 - 2 = 4$.
Samtidigt ökar $y$ från 3 till 5, alltså med $5 - 3 = 2$. Lutningen är ändringen i $y$ delad
med ändringen i $x$:

$$
k = \dfrac{\Delta y}{\Delta x} = \dfrac{5 - 3}{6 - 2} = \dfrac{2}{4} = 0{,}5
$$

I formeln här under kallas punkterna $(x_1, y_1)$ och $(x_2, y_2)$. De små talen är nummer.
$x_1$ läses ”x ett” och betyder *x*-värdet i punkt 1.

::: formel "Lutningen ur två punkter"
Linjen genom punkterna $(x_1, y_1)$ och $(x_2, y_2)$ har lutningen

$$
k = \dfrac{y_2 - y_1}{x_2 - x_1}
$$

- $y_2 - y_1$ är ändringen i $y$.
- $x_2 - x_1$ är ändringen i $x$.
:::

Du väljer själv vilken punkt som är punkt 1. Men du måste börja med samma punkt uppe och nere.
Byter vi plats på punkterna i figuren får vi samma lutning:

$$
k = \dfrac{3 - 5}{2 - 6} = \dfrac{-2}{-4} = 0{,}5
$$

## Från två punkter till en ekvation

När vi vet $k$ är det bara $m$ kvar. Punkterna ligger på linjen, så deras $x$ och $y$ stämmer i
linjens ekvation. Därför kan vi sätta in en av dem och räkna ut $m$.

::: formel "Från två punkter till en ekvation"
**1.** Räkna ut $k$. För $(2, 3)$ och $(6, 5)$ är $k = 0{,}5$.

**2.** Sätt in den ena punkten i $y = kx + m$. Punkten $(2, 3)$ ger

$$
3 = 0{,}5 \cdot 2 + m
$$

**3.** Lös ekvationen. $3 = 1 + m$ ger $m = 2$.

**4.** Skriv ekvationen: $y = 0{,}5x + 2$

**5.** Kontrollera med den andra punkten: $0{,}5 \cdot 6 + 2 = 5$. Det stämmer med $(6, 5)$.
:::

::: exempel "Exempel 1 — En punkt med negativt x-värde (Grund)"
hjälpmedel: utan
**Bestäm ekvationen för den räta linjen genom punkterna $(-2, 1)$ och $(2, 9)$.**

::: handskrift
typ: ma2a-tvapunkt
:::

::: textlosning
Vi låter $(-2, 1)$ vara punkt 1 och $(2, 9)$ vara punkt 2. Det negativa talet sätter vi inom parentes:

$$
k = \dfrac{y_2 - y_1}{x_2 - x_1} = \dfrac{9 - 1}{2 - (-2)} = \dfrac{8}{4} = 2
$$

Vi sätter in punkten $(2, 9)$ i $y = 2x + m$:

$$
9 = 2 \cdot 2 + m
$$

$$
9 = 4 + m
$$

Vi subtraherar 4 i båda led:

$$
9 \mathbin{\mathbf{-}} \mathbf{4} = 4 + m \mathbin{\mathbf{-}} \mathbf{4}
$$

$$
5 = m
$$

Kontroll med den andra punkten: $2 \cdot (-2) + 5 = 1$. Det stämmer med $(-2, 1)$.

**Svar:** $y = 2x + 5$
:::
:::

I nästa exempel är punkterna två mätningar. Något minskar, och därför blir lutningen negativ.

::: exempel "Exempel 2 — Något som tar slut (Mellan)"
hjälpmedel: räknare
::: variant standard
**Moa strömmar film på sin surfplatta. Efter 2 timmar är batteriet laddat till 72 % och efter 5 timmar till 36 %. Laddningen $y$ % efter $x$ timmar är en linjär funktion.<br>a)&nbsp;Skriv en formel för laddningen.<br>b)&nbsp;Efter hur många timmar är batteriet tomt?**

::: handskrift
typ: ma2a-tvapunktfunk
variant: standard
:::

::: textlosning
**a)** Punkterna är $(2, 72)$ och $(5, 36)$. Vi räknar ut $k$:

$$
k = \dfrac{y_2 - y_1}{x_2 - x_1} = \dfrac{36 - 72}{5 - 2} = \dfrac{-36}{3} = -12
$$

Lutningen är negativ, eftersom laddningen minskar. Vi sätter in den första punkten i $y = -12x + m$:

$$
72 = -12 \cdot 2 + m
$$

$$
72 = -24 + m
$$

Vi adderar 24 i båda led:

$$
72 \mathbin{\mathbf{+}} \mathbf{24} = -24 + m \mathbin{\mathbf{+}} \mathbf{24}
$$

$$
96 = m
$$

Kontroll med den andra punkten: $-12 \cdot 5 + 96 = 36$.

**Svar:** $y = -12x + 96$

**b)** Batteriet är tomt när $y = 0$. Vi sätter in $y = 0$ i formeln $y = -12x + 96$:

$$
0 = -12x + 96
$$

Vi adderar $12x$ i båda led:

$$
0 \mathbin{\mathbf{+}} \mathbf{12}\boldsymbol{x} = -12x + 96 \mathbin{\mathbf{+}} \mathbf{12}\boldsymbol{x}
$$

$$
12x = 96
$$

Vi dividerar båda led med 12:

$$
\dfrac{12x}{\mathbf{12}} = \dfrac{96}{\mathbf{12}}
$$

$$
x = 8
$$

**Svar:** Efter 8 timmar
:::
:::

::: variant barn
**Barnen på en förskola målar på papper från en stor rulle. Efter 3 dagar finns 48 m papper kvar och efter 8 dagar 28 m. Längden $y$ m efter $x$ dagar är en linjär funktion.<br>a)&nbsp;Skriv en formel för längden.<br>b)&nbsp;Efter hur många dagar är papperet slut?**

::: handskrift
typ: ma2a-tvapunktfunk
variant: barn
:::

::: textlosning
**a)** Punkterna är $(3, 48)$ och $(8, 28)$. Vi räknar ut $k$:

$$
k = \dfrac{y_2 - y_1}{x_2 - x_1} = \dfrac{28 - 48}{8 - 3} = \dfrac{-20}{5} = -4
$$

Lutningen är negativ, eftersom längden minskar. Vi sätter in den första punkten i $y = -4x + m$:

$$
48 = -4 \cdot 3 + m
$$

$$
48 = -12 + m
$$

Vi adderar 12 i båda led:

$$
48 \mathbin{\mathbf{+}} \mathbf{12} = -12 + m \mathbin{\mathbf{+}} \mathbf{12}
$$

$$
60 = m
$$

Kontroll med den andra punkten: $-4 \cdot 8 + 60 = 28$.

**Svar:** $y = -4x + 60$

**b)** Papperet är slut när $y = 0$. Vi sätter in $y = 0$ i formeln $y = -4x + 60$:

$$
0 = -4x + 60
$$

Vi adderar $4x$ i båda led:

$$
0 \mathbin{\mathbf{+}} \mathbf{4}\boldsymbol{x} = -4x + 60 \mathbin{\mathbf{+}} \mathbf{4}\boldsymbol{x}
$$

$$
4x = 60
$$

Vi dividerar båda led med 4:

$$
\dfrac{4x}{\mathbf{4}} = \dfrac{60}{\mathbf{4}}
$$

$$
x = 15
$$

**Svar:** Efter 15 dagar
:::
:::

::: variant bygg
**En byggfirma tar grus från en hög. Efter 4 dagar finns 99 ton grus kvar och efter 9 dagar 54 ton. Mängden $y$ ton efter $x$ dagar är en linjär funktion.<br>a)&nbsp;Skriv en formel för mängden.<br>b)&nbsp;Efter hur många dagar är gruset slut?**

::: handskrift
typ: ma2a-tvapunktfunk
variant: bygg
:::

::: textlosning
**a)** Punkterna är $(4, 99)$ och $(9, 54)$. Vi räknar ut $k$:

$$
k = \dfrac{y_2 - y_1}{x_2 - x_1} = \dfrac{54 - 99}{9 - 4} = \dfrac{-45}{5} = -9
$$

Lutningen är negativ, eftersom mängden minskar. Vi sätter in den första punkten i $y = -9x + m$:

$$
99 = -9 \cdot 4 + m
$$

$$
99 = -36 + m
$$

Vi adderar 36 i båda led:

$$
99 \mathbin{\mathbf{+}} \mathbf{36} = -36 + m \mathbin{\mathbf{+}} \mathbf{36}
$$

$$
135 = m
$$

Kontroll med den andra punkten: $-9 \cdot 9 + 135 = 54$.

**Svar:** $y = -9x + 135$

**b)** Gruset är slut när $y = 0$. Vi sätter in $y = 0$ i formeln $y = -9x + 135$:

$$
0 = -9x + 135
$$

Vi adderar $9x$ i båda led:

$$
0 \mathbin{\mathbf{+}} \mathbf{9}\boldsymbol{x} = -9x + 135 \mathbin{\mathbf{+}} \mathbf{9}\boldsymbol{x}
$$

$$
9x = 135
$$

Vi dividerar båda led med 9:

$$
\dfrac{9x}{\mathbf{9}} = \dfrac{135}{\mathbf{9}}
$$

$$
x = 15
$$

**Svar:** Efter 15 dagar
:::
:::

::: variant el
**En elektriker drar kabel från en stor trumma. Efter 4 rum finns 400 m kabel kvar och efter 10 rum 250 m. Längden $y$ m efter $x$ rum är en linjär funktion.<br>a)&nbsp;Skriv en formel för längden.<br>b)&nbsp;Efter hur många rum är kabeln slut?**

::: handskrift
typ: ma2a-tvapunktfunk
variant: el
:::

::: textlosning
**a)** Punkterna är $(4, 400)$ och $(10, 250)$. Vi räknar ut $k$:

$$
k = \dfrac{y_2 - y_1}{x_2 - x_1} = \dfrac{250 - 400}{10 - 4} = \dfrac{-150}{6} = -25
$$

Lutningen är negativ, eftersom längden minskar. Vi sätter in den första punkten i $y = -25x + m$:

$$
400 = -25 \cdot 4 + m
$$

$$
400 = -100 + m
$$

Vi adderar 100 i båda led:

$$
400 \mathbin{\mathbf{+}} \mathbf{100} = -100 + m \mathbin{\mathbf{+}} \mathbf{100}
$$

$$
500 = m
$$

Kontroll med den andra punkten: $-25 \cdot 10 + 500 = 250$.

**Svar:** $y = -25x + 500$

**b)** Kabeln är slut när $y = 0$. Vi sätter in $y = 0$ i formeln $y = -25x + 500$:

$$
0 = -25x + 500
$$

Vi adderar $25x$ i båda led:

$$
0 \mathbin{\mathbf{+}} \mathbf{25}\boldsymbol{x} = -25x + 500 \mathbin{\mathbf{+}} \mathbf{25}\boldsymbol{x}
$$

$$
25x = 500
$$

Vi dividerar båda led med 25:

$$
\dfrac{25x}{\mathbf{25}} = \dfrac{500}{\mathbf{25}}
$$

$$
x = 20
$$

**Svar:** Efter 20 rum
:::
:::

::: variant fordon
**En lastbil har en tank med AdBlue, en vätska som renar avgaserna. Efter 2 dagar finns 72 liter kvar och efter 5 dagar 45 liter. Volymen $y$ liter efter $x$ dagar är en linjär funktion.<br>a)&nbsp;Skriv en formel för volymen.<br>b)&nbsp;Efter hur många dagar är tanken tom?**

::: handskrift
typ: ma2a-tvapunktfunk
variant: fordon
:::

::: textlosning
**a)** Punkterna är $(2, 72)$ och $(5, 45)$. Vi räknar ut $k$:

$$
k = \dfrac{y_2 - y_1}{x_2 - x_1} = \dfrac{45 - 72}{5 - 2} = \dfrac{-27}{3} = -9
$$

Lutningen är negativ, eftersom volymen minskar. Vi sätter in den första punkten i $y = -9x + m$:

$$
72 = -9 \cdot 2 + m
$$

$$
72 = -18 + m
$$

Vi adderar 18 i båda led:

$$
72 \mathbin{\mathbf{+}} \mathbf{18} = -18 + m \mathbin{\mathbf{+}} \mathbf{18}
$$

$$
90 = m
$$

Kontroll med den andra punkten: $-9 \cdot 5 + 90 = 45$.

**Svar:** $y = -9x + 90$

**b)** Tanken är tom när $y = 0$. Vi sätter in $y = 0$ i formeln $y = -9x + 90$:

$$
0 = -9x + 90
$$

Vi adderar $9x$ i båda led:

$$
0 \mathbin{\mathbf{+}} \mathbf{9}\boldsymbol{x} = -9x + 90 \mathbin{\mathbf{+}} \mathbf{9}\boldsymbol{x}
$$

$$
9x = 90
$$

Vi dividerar båda led med 9:

$$
\dfrac{9x}{\mathbf{9}} = \dfrac{90}{\mathbf{9}}
$$

$$
x = 10
$$

**Svar:** Efter 10 dagar
:::
:::

::: variant frisor
**En frisör använder folie när hon gör slingor. Efter 5 kunder finns 80 m folie kvar på rullen och efter 12 kunder 52 m. Längden $y$ m efter $x$ kunder är en linjär funktion.<br>a)&nbsp;Skriv en formel för längden.<br>b)&nbsp;Efter hur många kunder är folien slut?**

::: handskrift
typ: ma2a-tvapunktfunk
variant: frisor
:::

::: textlosning
**a)** Punkterna är $(5, 80)$ och $(12, 52)$. Vi räknar ut $k$:

$$
k = \dfrac{y_2 - y_1}{x_2 - x_1} = \dfrac{52 - 80}{12 - 5} = \dfrac{-28}{7} = -4
$$

Lutningen är negativ, eftersom längden minskar. Vi sätter in den första punkten i $y = -4x + m$:

$$
80 = -4 \cdot 5 + m
$$

$$
80 = -20 + m
$$

Vi adderar 20 i båda led:

$$
80 \mathbin{\mathbf{+}} \mathbf{20} = -20 + m \mathbin{\mathbf{+}} \mathbf{20}
$$

$$
100 = m
$$

Kontroll med den andra punkten: $-4 \cdot 12 + 100 = 52$.

**Svar:** $y = -4x + 100$

**b)** Folien är slut när $y = 0$. Vi sätter in $y = 0$ i formeln $y = -4x + 100$:

$$
0 = -4x + 100
$$

Vi adderar $4x$ i båda led:

$$
0 \mathbin{\mathbf{+}} \mathbf{4}\boldsymbol{x} = -4x + 100 \mathbin{\mathbf{+}} \mathbf{4}\boldsymbol{x}
$$

$$
4x = 100
$$

Vi dividerar båda led med 4:

$$
\dfrac{4x}{\mathbf{4}} = \dfrac{100}{\mathbf{4}}
$$

$$
x = 25
$$

**Svar:** Efter 25 kunder
:::
:::

::: variant handel
**En butik säljer ut förra årets vinterjackor. Efter 3 dagar finns 132 jackor kvar och efter 8 dagar 72 jackor. Antalet jackor $y$ efter $x$ dagar är en linjär funktion.<br>a)&nbsp;Skriv en formel för antalet jackor.<br>b)&nbsp;Efter hur många dagar är jackorna slut?**

::: handskrift
typ: ma2a-tvapunktfunk
variant: handel
:::

::: textlosning
**a)** Punkterna är $(3, 132)$ och $(8, 72)$. Vi räknar ut $k$:

$$
k = \dfrac{y_2 - y_1}{x_2 - x_1} = \dfrac{72 - 132}{8 - 3} = \dfrac{-60}{5} = -12
$$

Lutningen är negativ, eftersom antalet minskar. Vi sätter in den första punkten i $y = -12x + m$:

$$
132 = -12 \cdot 3 + m
$$

$$
132 = -36 + m
$$

Vi adderar 36 i båda led:

$$
132 \mathbin{\mathbf{+}} \mathbf{36} = -36 + m \mathbin{\mathbf{+}} \mathbf{36}
$$

$$
168 = m
$$

Kontroll med den andra punkten: $-12 \cdot 8 + 168 = 72$.

**Svar:** $y = -12x + 168$

**b)** Jackorna är slut när $y = 0$. Vi sätter in $y = 0$ i formeln $y = -12x + 168$:

$$
0 = -12x + 168
$$

Vi adderar $12x$ i båda led:

$$
0 \mathbin{\mathbf{+}} \mathbf{12}\boldsymbol{x} = -12x + 168 \mathbin{\mathbf{+}} \mathbf{12}\boldsymbol{x}
$$

$$
12x = 168
$$

Vi dividerar båda led med 12:

$$
\dfrac{12x}{\mathbf{12}} = \dfrac{168}{\mathbf{12}}
$$

$$
x = 14
$$

**Svar:** Efter 14 dagar
:::
:::

::: variant hotell
**Ett hotell tömmer sin pool för att rengöra den. Efter 2 timmar finns 80 m³ vatten kvar och efter 5 timmar 56 m³. Volymen $y$ m³ efter $x$ timmar är en linjär funktion.<br>a)&nbsp;Skriv en formel för volymen.<br>b)&nbsp;Efter hur många timmar är poolen tom?**

::: handskrift
typ: ma2a-tvapunktfunk
variant: hotell
:::

::: textlosning
**a)** Punkterna är $(2, 80)$ och $(5, 56)$. Vi räknar ut $k$:

$$
k = \dfrac{y_2 - y_1}{x_2 - x_1} = \dfrac{56 - 80}{5 - 2} = \dfrac{-24}{3} = -8
$$

Lutningen är negativ, eftersom volymen minskar. Vi sätter in den första punkten i $y = -8x + m$:

$$
80 = -8 \cdot 2 + m
$$

$$
80 = -16 + m
$$

Vi adderar 16 i båda led:

$$
80 \mathbin{\mathbf{+}} \mathbf{16} = -16 + m \mathbin{\mathbf{+}} \mathbf{16}
$$

$$
96 = m
$$

Kontroll med den andra punkten: $-8 \cdot 5 + 96 = 56$.

**Svar:** $y = -8x + 96$

**b)** Poolen är tom när $y = 0$. Vi sätter in $y = 0$ i formeln $y = -8x + 96$:

$$
0 = -8x + 96
$$

Vi adderar $8x$ i båda led:

$$
0 \mathbin{\mathbf{+}} \mathbf{8}\boldsymbol{x} = -8x + 96 \mathbin{\mathbf{+}} \mathbf{8}\boldsymbol{x}
$$

$$
8x = 96
$$

Vi dividerar båda led med 8:

$$
\dfrac{8x}{\mathbf{8}} = \dfrac{96}{\mathbf{8}}
$$

$$
x = 12
$$

**Svar:** Efter 12 timmar
:::
:::

::: variant industri
**En svetsare använder gas från en flaska. Efter 2 timmar är trycket i flaskan 160 bar och efter 7 timmar 60 bar. Trycket $y$ bar efter $x$ timmar är en linjär funktion.<br>a)&nbsp;Skriv en formel för trycket.<br>b)&nbsp;Efter hur många timmar är trycket noll?**

::: handskrift
typ: ma2a-tvapunktfunk
variant: industri
:::

::: textlosning
**a)** Punkterna är $(2, 160)$ och $(7, 60)$. Vi räknar ut $k$:

$$
k = \dfrac{y_2 - y_1}{x_2 - x_1} = \dfrac{60 - 160}{7 - 2} = \dfrac{-100}{5} = -20
$$

Lutningen är negativ, eftersom trycket minskar. Vi sätter in den första punkten i $y = -20x + m$:

$$
160 = -20 \cdot 2 + m
$$

$$
160 = -40 + m
$$

Vi adderar 40 i båda led:

$$
160 \mathbin{\mathbf{+}} \mathbf{40} = -40 + m \mathbin{\mathbf{+}} \mathbf{40}
$$

$$
200 = m
$$

Kontroll med den andra punkten: $-20 \cdot 7 + 200 = 60$.

**Svar:** $y = -20x + 200$

**b)** Vi söker $x$ när $y = 0$. Vi sätter in $y = 0$ i formeln $y = -20x + 200$:

$$
0 = -20x + 200
$$

Vi adderar $20x$ i båda led:

$$
0 \mathbin{\mathbf{+}} \mathbf{20}\boldsymbol{x} = -20x + 200 \mathbin{\mathbf{+}} \mathbf{20}\boldsymbol{x}
$$

$$
20x = 200
$$

Vi dividerar båda led med 20:

$$
\dfrac{20x}{\mathbf{20}} = \dfrac{200}{\mathbf{20}}
$$

$$
x = 10
$$

**Svar:** Efter 10 timmar
:::
:::

::: variant natur
**Ett stall har ett lager med höbalar. Efter 10 dagar finns 135 balar kvar och efter 25 dagar 90 balar. Antalet balar $y$ efter $x$ dagar är en linjär funktion.<br>a)&nbsp;Skriv en formel för antalet balar.<br>b)&nbsp;Efter hur många dagar är höet slut?**

::: handskrift
typ: ma2a-tvapunktfunk
variant: natur
:::

::: textlosning
**a)** Punkterna är $(10, 135)$ och $(25, 90)$. Vi räknar ut $k$:

$$
k = \dfrac{y_2 - y_1}{x_2 - x_1} = \dfrac{90 - 135}{25 - 10} = \dfrac{-45}{15} = -3
$$

Lutningen är negativ, eftersom antalet minskar. Vi sätter in den första punkten i $y = -3x + m$:

$$
135 = -3 \cdot 10 + m
$$

$$
135 = -30 + m
$$

Vi adderar 30 i båda led:

$$
135 \mathbin{\mathbf{+}} \mathbf{30} = -30 + m \mathbin{\mathbf{+}} \mathbf{30}
$$

$$
165 = m
$$

Kontroll med den andra punkten: $-3 \cdot 25 + 165 = 90$.

**Svar:** $y = -3x + 165$

**b)** Höet är slut när $y = 0$. Vi sätter in $y = 0$ i formeln $y = -3x + 165$:

$$
0 = -3x + 165
$$

Vi adderar $3x$ i båda led:

$$
0 \mathbin{\mathbf{+}} \mathbf{3}\boldsymbol{x} = -3x + 165 \mathbin{\mathbf{+}} \mathbf{3}\boldsymbol{x}
$$

$$
3x = 165
$$

Vi dividerar båda led med 3:

$$
\dfrac{3x}{\mathbf{3}} = \dfrac{165}{\mathbf{3}}
$$

$$
x = 55
$$

**Svar:** Efter 55 dagar
:::
:::

::: variant restaurang
**En pizzeria har ett lager med mjöl. Efter 3 dagar finns 325 kg mjöl kvar och efter 8 dagar 200 kg. Mängden $y$ kg efter $x$ dagar är en linjär funktion.<br>a)&nbsp;Skriv en formel för mängden.<br>b)&nbsp;Efter hur många dagar är mjölet slut?**

::: handskrift
typ: ma2a-tvapunktfunk
variant: restaurang
:::

::: textlosning
**a)** Punkterna är $(3, 325)$ och $(8, 200)$. Vi räknar ut $k$:

$$
k = \dfrac{y_2 - y_1}{x_2 - x_1} = \dfrac{200 - 325}{8 - 3} = \dfrac{-125}{5} = -25
$$

Lutningen är negativ, eftersom mängden minskar. Vi sätter in den första punkten i $y = -25x + m$:

$$
325 = -25 \cdot 3 + m
$$

$$
325 = -75 + m
$$

Vi adderar 75 i båda led:

$$
325 \mathbin{\mathbf{+}} \mathbf{75} = -75 + m \mathbin{\mathbf{+}} \mathbf{75}
$$

$$
400 = m
$$

Kontroll med den andra punkten: $-25 \cdot 8 + 400 = 200$.

**Svar:** $y = -25x + 400$

**b)** Mjölet är slut när $y = 0$. Vi sätter in $y = 0$ i formeln $y = -25x + 400$:

$$
0 = -25x + 400
$$

Vi adderar $25x$ i båda led:

$$
0 \mathbin{\mathbf{+}} \mathbf{25}\boldsymbol{x} = -25x + 400 \mathbin{\mathbf{+}} \mathbf{25}\boldsymbol{x}
$$

$$
25x = 400
$$

Vi dividerar båda led med 25:

$$
\dfrac{25x}{\mathbf{25}} = \dfrac{400}{\mathbf{25}}
$$

$$
x = 16
$$

**Svar:** Efter 16 dagar
:::
:::

::: variant vvs
**Ett hus värms med träpellets från ett förråd. Efter 10 dagar finns 2 100 kg pellets kvar och efter 25 dagar 1 650 kg. Mängden $y$ kg efter $x$ dagar är en linjär funktion.<br>a)&nbsp;Skriv en formel för mängden.<br>b)&nbsp;Efter hur många dagar är förrådet tomt?**

::: handskrift
typ: ma2a-tvapunktfunk
variant: vvs
:::

::: textlosning
**a)** Punkterna är $(10, 2\,100)$ och $(25, 1\,650)$. Vi räknar ut $k$:

$$
k = \dfrac{y_2 - y_1}{x_2 - x_1} = \dfrac{1\,650 - 2\,100}{25 - 10} = \dfrac{-450}{15} = -30
$$

Lutningen är negativ, eftersom mängden minskar. Vi sätter in den första punkten i $y = -30x + m$:

$$
2\,100 = -30 \cdot 10 + m
$$

$$
2\,100 = -300 + m
$$

Vi adderar 300 i båda led:

$$
2\,100 \mathbin{\mathbf{+}} \mathbf{300} = -300 + m \mathbin{\mathbf{+}} \mathbf{300}
$$

$$
2\,400 = m
$$

Kontroll med den andra punkten: $-30 \cdot 25 + 2\,400 = 1\,650$.

**Svar:** $y = -30x + 2\,400$

**b)** Förrådet är tomt när $y = 0$. Vi sätter in $y = 0$ i formeln $y = -30x + 2\,400$:

$$
0 = -30x + 2\,400
$$

Vi adderar $30x$ i båda led:

$$
0 \mathbin{\mathbf{+}} \mathbf{30}\boldsymbol{x} = -30x + 2\,400 \mathbin{\mathbf{+}} \mathbf{30}\boldsymbol{x}
$$

$$
30x = 2\,400
$$

Vi dividerar båda led med 30:

$$
\dfrac{30x}{\mathbf{30}} = \dfrac{2\,400}{\mathbf{30}}
$$

$$
x = 80
$$

**Svar:** Efter 80 dagar
:::
:::

::: variant vard
**En avdelning på ett sjukhus har ett lager med handskar. Efter 5 dagar finns 60 kartonger kvar och efter 12 dagar 32 kartonger. Antalet kartonger $y$ efter $x$ dagar är en linjär funktion.<br>a)&nbsp;Skriv en formel för antalet kartonger.<br>b)&nbsp;Efter hur många dagar är handskarna slut?**

::: handskrift
typ: ma2a-tvapunktfunk
variant: vard
:::

::: textlosning
**a)** Punkterna är $(5, 60)$ och $(12, 32)$. Vi räknar ut $k$:

$$
k = \dfrac{y_2 - y_1}{x_2 - x_1} = \dfrac{32 - 60}{12 - 5} = \dfrac{-28}{7} = -4
$$

Lutningen är negativ, eftersom antalet minskar. Vi sätter in den första punkten i $y = -4x + m$:

$$
60 = -4 \cdot 5 + m
$$

$$
60 = -20 + m
$$

Vi adderar 20 i båda led:

$$
60 \mathbin{\mathbf{+}} \mathbf{20} = -20 + m \mathbin{\mathbf{+}} \mathbf{20}
$$

$$
80 = m
$$

Kontroll med den andra punkten: $-4 \cdot 12 + 80 = 32$.

**Svar:** $y = -4x + 80$

**b)** Handskarna är slut när $y = 0$. Vi sätter in $y = 0$ i formeln $y = -4x + 80$:

$$
0 = -4x + 80
$$

Vi adderar $4x$ i båda led:

$$
0 \mathbin{\mathbf{+}} \mathbf{4}\boldsymbol{x} = -4x + 80 \mathbin{\mathbf{+}} \mathbf{4}\boldsymbol{x}
$$

$$
4x = 80
$$

Vi dividerar båda led med 4:

$$
\dfrac{4x}{\mathbf{4}} = \dfrac{80}{\mathbf{4}}
$$

$$
x = 20
$$

**Svar:** Efter 20 dagar
:::
:::
:::

## Anpassa en linje till mätvärden

Mätvärden ligger sällan exakt på en linje. Ligger de nära en linje kan vi ändå beskriva dem med
en formel. Linjen är då en **modell**, alltså en förenklad bild av verkligheten. I nivå 1a
kallades den **trendlinje**, och där var formeln given. Nu ska vi ta fram den själva.

Dra i reglagen tills linjen går så nära alla punkterna som möjligt.

::: graf
titel: y = kx + m
uttryck: k*x + m
ekvation: y = {k}x + {m}
k: 0, -2, 2, 0.1
m: 1, -4, 8, 0.5
x: -1, 7
y: -1, 7
punkter: 1 3; 2 2.5; 3 4; 4 4; 5 4; 6 5.5
:::

En linje som passar bra är $y = 0{,}5x + 2$. Då ligger tre punkter lite över linjen, två
lite under och en på linjen.

::: formel "Anpassa en linje för hand"
**1.** Lägg linjalen så att linjen går nära alla punkterna, med ungefär lika många över som under.

**2.** Läs av två punkter **på linjen**. Välj dem långt från varandra, gärna i hörn i rutnätet.

**3.** Räkna ut $k$ och $m$ som förut.

Det är bara en uppskattning. Två personer kan få lite olika svar.
:::

::: exempel "Exempel 3 — En valp som växer (Avancerad)"
hjälpmedel: räknare
**Diagrammet visar vad en labradorvalp väger. $y$ är vikten i kilogram och $x$ är åldern i veckor.<br>a)&nbsp;Anpassa en rät linje till punkterna och bestäm dess ekvation.<br>b)&nbsp;Hur mycket ökar valpen i vikt varje vecka enligt modellen?<br>c)&nbsp;Uppskatta vad valpen väger när den är 22 veckor.<br>d)&nbsp;Går det att använda modellen när hunden är 2 år, alltså 104 veckor?**

::: figur
<svg viewBox="-32 -276 266 316" width="328" height="389" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="Mätpunkter i ett koordinatsystem med ålder i veckor på den vågräta axeln och vikt i kilogram på den lodräta: 8 och 7,5; 10 och 10; 12 och 11,5; 14 och 14; 16 och 17,5; 18 och 19; 20 och 22,5."><line x1="0" y1="0" x2="0" y2="-238" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="17" y1="0" x2="17" y2="-238" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="34" y1="0" x2="34" y2="-238" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="51" y1="0" x2="51" y2="-238" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="68" y1="0" x2="68" y2="-238" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="85" y1="0" x2="85" y2="-238" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="102" y1="0" x2="102" y2="-238" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="119" y1="0" x2="119" y2="-238" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="136" y1="0" x2="136" y2="-238" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="153" y1="0" x2="153" y2="-238" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="170" y1="0" x2="170" y2="-238" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="187" y1="0" x2="187" y2="-238" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="204" y1="0" x2="204" y2="-238" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0" y1="0" x2="204" y2="0" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0" y1="-17" x2="204" y2="-17" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0" y1="-34" x2="204" y2="-34" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0" y1="-51" x2="204" y2="-51" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0" y1="-68" x2="204" y2="-68" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0" y1="-85" x2="204" y2="-85" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0" y1="-102" x2="204" y2="-102" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0" y1="-119" x2="204" y2="-119" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0" y1="-136" x2="204" y2="-136" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0" y1="-153" x2="204" y2="-153" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0" y1="-170" x2="204" y2="-170" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0" y1="-187" x2="204" y2="-187" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0" y1="-204" x2="204" y2="-204" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0" y1="-221" x2="204" y2="-221" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0" y1="-238" x2="204" y2="-238" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0" y1="0" x2="222" y2="0" stroke="#1f2530" stroke-width="1.6"/><polygon points="231,0 221,-4.5 221,4.5" fill="#1f2530"/><line x1="0" y1="0" x2="0" y2="-262" stroke="#1f2530" stroke-width="1.6"/><polygon points="0,-271 -4.5,-261 4.5,-261" fill="#1f2530"/><text x="230" y="-9" font-size="16" text-anchor="end" fill="#1f2530"><tspan font-style="italic">x</tspan></text><text x="9" y="-260" font-size="16" text-anchor="start" fill="#1f2530"><tspan font-style="italic">y</tspan></text><text x="230" y="34" font-size="15.5" text-anchor="end" fill="#1f2530">veckor</text><text x="-9" y="-260" font-size="15.5" text-anchor="end" fill="#1f2530">kg</text><text x="34" y="17" font-size="15.5" text-anchor="middle" fill="#1f2530">4</text><text x="68" y="17" font-size="15.5" text-anchor="middle" fill="#1f2530">8</text><text x="102" y="17" font-size="15.5" text-anchor="middle" fill="#1f2530">12</text><text x="136" y="17" font-size="15.5" text-anchor="middle" fill="#1f2530">16</text><text x="170" y="17" font-size="15.5" text-anchor="middle" fill="#1f2530">20</text><text x="204" y="17" font-size="15.5" text-anchor="middle" fill="#1f2530">24</text><text x="-6" y="-29" font-size="15.5" text-anchor="end" fill="#1f2530">4</text><text x="-6" y="-63" font-size="15.5" text-anchor="end" fill="#1f2530">8</text><text x="-6" y="-97" font-size="15.5" text-anchor="end" fill="#1f2530">12</text><text x="-6" y="-131" font-size="15.5" text-anchor="end" fill="#1f2530">16</text><text x="-6" y="-165" font-size="15.5" text-anchor="end" fill="#1f2530">20</text><text x="-6" y="-199" font-size="15.5" text-anchor="end" fill="#1f2530">24</text><text x="-6" y="-233" font-size="15.5" text-anchor="end" fill="#1f2530">28</text><circle cx="68" cy="-63.75" r="3.4" fill="#1f2530"/><circle cx="85" cy="-85" r="3.4" fill="#1f2530"/><circle cx="102" cy="-97.75" r="3.4" fill="#1f2530"/><circle cx="119" cy="-119" r="3.4" fill="#1f2530"/><circle cx="136" cy="-148.75" r="3.4" fill="#1f2530"/><circle cx="153" cy="-161.5" r="3.4" fill="#1f2530"/><circle cx="170" cy="-191.25" r="3.4" fill="#1f2530"/></svg>
:::

::: handskrift
typ: ma2a-anpassa
:::

::: textlosning
**a)** Vi drar en linje med linjal, nära alla punkterna. Den går genom $(4, 2)$ och $(20, 22)$. Punkterna ligger långt från varandra och i hörn i rutnätet. Vi räknar ut $k$:

$$
k = \dfrac{y_2 - y_1}{x_2 - x_1} = \dfrac{22 - 2}{20 - 4} = \dfrac{20}{16} = 1{,}25
$$

Vi sätter in punkten $(4, 2)$ i $y = 1{,}25x + m$:

$$
2 = 1{,}25 \cdot 4 + m
$$

$$
2 = 5 + m
$$

Vi subtraherar 5 i båda led:

$$
2 \mathbin{\mathbf{-}} \mathbf{5} = 5 + m \mathbin{\mathbf{-}} \mathbf{5}
$$

$$
-3 = m
$$

**Svar:** Ungefär $y = 1{,}25x - 3$

**b)** Ökningen varje vecka är $k = 1{,}25$.

**Svar:** Cirka 1,25 kg

**c)** Vi sätter in $x = 22$ i formeln $y = 1{,}25x - 3$:

$$
y = 1{,}25 \cdot 22 - 3 = 27{,}5 - 3 = 24{,}5
$$

**Svar:** Cirka 24,5 kg

**d)** Vi sätter in $x = 104$ i formeln $y = 1{,}25x - 3$:

$$
y = 1{,}25 \cdot 104 - 3 = 130 - 3 = 127
$$

En labrador väger inte 127 kg. Hunden slutar att växa när den är vuxen, och då stämmer inte modellen längre.

**Svar:** Nej, modellen gäller bara medan valpen växer
:::
:::

Modellen stämmer inte heller i början. När $x = 0$ ger den vikten $-3$ kg. En modell är säkrast
där det finns mätvärden, här mellan 8 och 20 veckor.

GeoGebra kan räkna ut den linje som passar bäst. Skriv kommandot `RegressionLin` och sedan punkterna
i en lista inom klamrar. Decimaler skrivs med punkt:

`RegressionLin({(8, 7.5),` `(10, 10), (12, 11.5),` `(14, 14), (16, 17.5),` `(18, 19), (20, 22.5)})`

För valpen ger GeoGebra $y = 1{,}23x - 2{,}68$. Det är nästan samma linje som den vi drog för hand.

::: sammanfattning "Sammanfattning"
::: sampunkt "Lutningen ur två punkter"
- $k = \dfrac{y_2 - y_1}{x_2 - x_1}$
- Börja med samma punkt uppe och nere.
- Sätt negativa tal inom parentes: $2 - (-2) = 4$
- När $y$ minskar är $k$ negativt.
:::

::: sampunkt "Från två punkter till en ekvation"
- Räkna ut $k$.
- Sätt in en punkt i $y = kx + m$ och lös ut $m$.
- Skriv ekvationen.
- Kontrollera med den andra punkten.
:::

::: sampunkt "Något som tar slut"
- Två mätningar ger två punkter.
- $m$ är det som fanns från början.
- Det är slut när $y = 0$. Sätt in 0 och lös ekvationen.
:::

::: sampunkt "Anpassa en linje"
- Dra linjen nära alla punkterna. Läs av två punkter **på linjen**.
- I GeoGebra: kommandot `RegressionLin` och en lista med punkter.
- Linjen är en modell. Den är säkrast där det finns mätvärden.
:::
:::
