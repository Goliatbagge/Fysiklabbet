---
id: ma2a-2.3
title: Bestämma en linjär funktion
course: Matematik nivå 2a
chapter: Räta linjer och ekvationssystem
chapterNumber: 2
section: '2.3'
---

# Bestämma en linjär funktion

Ofta vet man inte formeln från början. Man har två mätningar, två priser
eller två punkter i ett diagram, och vill ta reda på funktionen. Två punkter
räcker, eftersom det bara går en rät linje genom två punkter.

::: formel "Riktningskoefficient ur två punkter"
Linjen genom punkterna $(x_1, y_1)$ och $(x_2, y_2)$ har riktningskoefficienten

$$
k = \dfrac{y_2 - y_1}{x_2 - x_1}
$$

- $y_2 - y_1$ = hur mycket $y$ ändras
- $x_2 - x_1$ = hur mycket $x$ ändras
:::

När $k$ är känt får man $m$ genom att sätta in en av punkterna i
$y = kx + m$ och lösa ekvationen.

::: exempel "Exempel 1 — Linjen genom två punkter"
hjälpmedel: utan
**Bestäm ekvationen för den räta linjen genom punkterna $(-2, 1)$ och $(2, 9)$.**

::: handskrift
typ: ma2a-tvapunkt
:::

::: textlosning
Vi kallar $(-2, 1)$ punkt 1 och $(2, 9)$ punkt 2:

$$
k = \dfrac{y_2 - y_1}{x_2 - x_1} = \dfrac{9 - 1}{2 - (-2)} = \dfrac{8}{4} = 2
$$

Vi sätter in punkt 2 i $y = 2x + m$:

$$
9 = 2 \cdot 2 + m
$$

$$
9 = 4 + m
$$

Vi subtraherar 4 i båda led:

$$
m = 5
$$

**Svar:** $y = 2x + 5$
:::
:::

::: exempel "Exempel 2 — En funktion ur två värden"
hjälpmedel: räknare
::: variant standard
**Ett gym tar en startavgift och en avgift per månad. Kostnaden $y$ kr är en linjär funktion av antalet månader $x$. För 4 månader blir kostnaden 1 400 kr och för 10 månader blir den 3 200 kr.<br>a)&nbsp;Bestäm funktionen.<br>b)&nbsp;Hur stor blir kostnaden för 12 månader?**

::: handskrift
typ: ma2a-tvapunktfunk
variant: standard
:::

::: textlosning
**a)** Punkterna är $(4, 1\,400)$ och $(10, 3\,200)$. Riktningskoefficienten är

$$ k = \dfrac{y_2 - y_1}{x_2 - x_1} = \dfrac{3\,200 - 1\,400}{10 - 4} = \dfrac{1\,800}{6} = 300 $$

Vi sätter in den första punkten i $y = 300x + m$:

$$ 1\,400 = 300 \cdot 4 + m $$

$$ 1\,400 = 1\,200 + m $$

Vi subtraherar 1 200 i båda led:

$$ m = 200 $$

**Svar:** $y = 300x + 200$

**b)** Vi sätter in $x = 12$:

$$ y = 300 \cdot 12 + 200 = 3\,800 $$

**Svar:** Kostnaden blir 3 800 kr.
:::
:::

::: variant barn
**En simskola tar en anmälningsavgift och ett pris per lektion. Kostnaden $y$ kr är en linjär funktion av antalet lektioner $x$. För 5 lektioner blir kostnaden 700 kr och för 12 lektioner blir den 1 540 kr.<br>a)&nbsp;Bestäm funktionen.<br>b)&nbsp;Hur stor blir kostnaden för 20 lektioner?**

::: handskrift
typ: ma2a-tvapunktfunk
variant: barn
:::

::: textlosning
**a)** Punkterna är $(5, 700)$ och $(12, 1\,540)$. Riktningskoefficienten är

$$ k = \dfrac{y_2 - y_1}{x_2 - x_1} = \dfrac{1\,540 - 700}{12 - 5} = \dfrac{840}{7} = 120 $$

Vi sätter in den första punkten i $y = 120x + m$:

$$ 700 = 120 \cdot 5 + m $$

$$ 700 = 600 + m $$

Vi subtraherar 600 i båda led:

$$ m = 100 $$

**Svar:** $y = 120x + 100$

**b)** Vi sätter in $x = 20$:

$$ y = 120 \cdot 20 + 100 = 2\,500 $$

**Svar:** Kostnaden blir 2 500 kr.
:::
:::

::: variant bygg
**En hyrfirma tar en grundavgift för en minigrävare och ett pris per timme. Kostnaden $y$ kr är en linjär funktion av antalet timmar $x$. För 3 timmar blir kostnaden 1 700 kr och för 7 timmar blir den 3 300 kr.<br>a)&nbsp;Bestäm funktionen.<br>b)&nbsp;Hur stor blir kostnaden för 10 timmar?**

::: handskrift
typ: ma2a-tvapunktfunk
variant: bygg
:::

::: textlosning
**a)** Punkterna är $(3, 1\,700)$ och $(7, 3\,300)$. Riktningskoefficienten är

$$ k = \dfrac{y_2 - y_1}{x_2 - x_1} = \dfrac{3\,300 - 1\,700}{7 - 3} = \dfrac{1\,600}{4} = 400 $$

Vi sätter in den första punkten i $y = 400x + m$:

$$ 1\,700 = 400 \cdot 3 + m $$

$$ 1\,700 = 1\,200 + m $$

Vi subtraherar 1 200 i båda led:

$$ m = 500 $$

**Svar:** $y = 400x + 500$

**b)** Vi sätter in $x = 10$:

$$ y = 400 \cdot 10 + 500 = 4\,500 $$

**Svar:** Kostnaden blir 4 500 kr.
:::
:::

::: variant el
**En elektriker tar en framkörningsavgift och ett pris per timme. Kostnaden $y$ kr är en linjär funktion av antalet timmar $x$. För 2 timmar blir kostnaden 1 800 kr och för 6 timmar blir den 4 600 kr.<br>a)&nbsp;Bestäm funktionen.<br>b)&nbsp;Hur stor blir kostnaden för 9 timmar?**

::: handskrift
typ: ma2a-tvapunktfunk
variant: el
:::

::: textlosning
**a)** Punkterna är $(2, 1\,800)$ och $(6, 4\,600)$. Riktningskoefficienten är

$$ k = \dfrac{y_2 - y_1}{x_2 - x_1} = \dfrac{4\,600 - 1\,800}{6 - 2} = \dfrac{2\,800}{4} = 700 $$

Vi sätter in den första punkten i $y = 700x + m$:

$$ 1\,800 = 700 \cdot 2 + m $$

$$ 1\,800 = 1\,400 + m $$

Vi subtraherar 1 400 i båda led:

$$ m = 400 $$

**Svar:** $y = 700x + 400$

**b)** Vi sätter in $x = 9$:

$$ y = 700 \cdot 9 + 400 = 6\,700 $$

**Svar:** Kostnaden blir 6 700 kr.
:::
:::

::: variant fordon
**En firma hyr ut en släpvagn för en fast avgift och ett pris per mil. Kostnaden $y$ kr är en linjär funktion av antalet mil $x$. För 8 mil blir kostnaden 400 kr och för 20 mil blir den 700 kr.<br>a)&nbsp;Bestäm funktionen.<br>b)&nbsp;Hur stor blir kostnaden för 30 mil?**

::: handskrift
typ: ma2a-tvapunktfunk
variant: fordon
:::

::: textlosning
**a)** Punkterna är $(8, 400)$ och $(20, 700)$. Riktningskoefficienten är

$$ k = \dfrac{y_2 - y_1}{x_2 - x_1} = \dfrac{700 - 400}{20 - 8} = \dfrac{300}{12} = 25 $$

Vi sätter in den första punkten i $y = 25x + m$:

$$ 400 = 25 \cdot 8 + m $$

$$ 400 = 200 + m $$

Vi subtraherar 200 i båda led:

$$ m = 200 $$

**Svar:** $y = 25x + 200$

**b)** Vi sätter in $x = 30$:

$$ y = 25 \cdot 30 + 200 = 950 $$

**Svar:** Kostnaden blir 950 kr.
:::
:::

::: variant frisor
**En salong hyr ut en arbetsstol för en fast avgift i månaden och ett pris per kund. Kostnaden $y$ kr är en linjär funktion av antalet kunder $x$. För 50 kunder blir kostnaden 3 500 kr och för 150 kunder blir den 7 500 kr.<br>a)&nbsp;Bestäm funktionen.<br>b)&nbsp;Hur stor blir kostnaden för 200 kunder?**

::: handskrift
typ: ma2a-tvapunktfunk
variant: frisor
:::

::: textlosning
**a)** Punkterna är $(50, 3\,500)$ och $(150, 7\,500)$. Riktningskoefficienten är

$$ k = \dfrac{y_2 - y_1}{x_2 - x_1} = \dfrac{7\,500 - 3\,500}{150 - 50} = \dfrac{4\,000}{100} = 40 $$

Vi sätter in den första punkten i $y = 40x + m$:

$$ 3\,500 = 40 \cdot 50 + m $$

$$ 3\,500 = 2\,000 + m $$

Vi subtraherar 2 000 i båda led:

$$ m = 1\,500 $$

**Svar:** $y = 40x + 1\,500$

**b)** Vi sätter in $x = 200$:

$$ y = 40 \cdot 200 + 1\,500 = 9\,500 $$

**Svar:** Kostnaden blir 9 500 kr.
:::
:::

::: variant handel
**En butik betalar en fast månadskostnad för en kortterminal och en avgift per köp. Kostnaden $y$ kr är en linjär funktion av antalet köp $x$. För 200 köp blir kostnaden 900 kr och för 600 köp blir den 2 100 kr.<br>a)&nbsp;Bestäm funktionen.<br>b)&nbsp;Hur stor blir kostnaden för 1 000 köp?**

::: handskrift
typ: ma2a-tvapunktfunk
variant: handel
:::

::: textlosning
**a)** Punkterna är $(200, 900)$ och $(600, 2\,100)$. Riktningskoefficienten är

$$ k = \dfrac{y_2 - y_1}{x_2 - x_1} = \dfrac{2\,100 - 900}{600 - 200} = \dfrac{1\,200}{400} = 3 $$

Vi sätter in den första punkten i $y = 3x + m$:

$$ 900 = 3 \cdot 200 + m $$

$$ 900 = 600 + m $$

Vi subtraherar 600 i båda led:

$$ m = 300 $$

**Svar:** $y = 3x + 300$

**b)** Vi sätter in $x = 1\,000$:

$$ y = 3 \cdot 1\,000 + 300 = 3\,300 $$

**Svar:** Kostnaden blir 3 300 kr.
:::
:::

::: variant hotell
**Ett hotell tar ett pris för konferenslokalen och ett pris per deltagare. Kostnaden $y$ kr är en linjär funktion av antalet deltagare $x$. För 10 deltagare blir kostnaden 6 500 kr och för 30 deltagare blir den 14 500 kr.<br>a)&nbsp;Bestäm funktionen.<br>b)&nbsp;Hur stor blir kostnaden för 50 deltagare?**

::: handskrift
typ: ma2a-tvapunktfunk
variant: hotell
:::

::: textlosning
**a)** Punkterna är $(10, 6\,500)$ och $(30, 14\,500)$. Riktningskoefficienten är

$$ k = \dfrac{y_2 - y_1}{x_2 - x_1} = \dfrac{14\,500 - 6\,500}{30 - 10} = \dfrac{8\,000}{20} = 400 $$

Vi sätter in den första punkten i $y = 400x + m$:

$$ 6\,500 = 400 \cdot 10 + m $$

$$ 6\,500 = 4\,000 + m $$

Vi subtraherar 4 000 i båda led:

$$ m = 2\,500 $$

**Svar:** $y = 400x + 2\,500$

**b)** Vi sätter in $x = 50$:

$$ y = 400 \cdot 50 + 2\,500 = 22\,500 $$

**Svar:** Kostnaden blir 22 500 kr.
:::
:::

::: variant industri
**Det tar en fast tid att ställa in en maskin, och sedan lika lång tid för varje detalj. Tiden $y$ min är en linjär funktion av antalet detaljer $x$. För 40 detaljer blir tiden 140 min och för 100 detaljer blir den 320 min.<br>a)&nbsp;Bestäm funktionen.<br>b)&nbsp;Hur stor blir tiden för 200 detaljer?**

::: handskrift
typ: ma2a-tvapunktfunk
variant: industri
:::

::: textlosning
**a)** Punkterna är $(40, 140)$ och $(100, 320)$. Riktningskoefficienten är

$$ k = \dfrac{y_2 - y_1}{x_2 - x_1} = \dfrac{320 - 140}{100 - 40} = \dfrac{180}{60} = 3 $$

Vi sätter in den första punkten i $y = 3x + m$:

$$ 140 = 3 \cdot 40 + m $$

$$ 140 = 120 + m $$

Vi subtraherar 120 i båda led:

$$ m = 20 $$

**Svar:** $y = 3x + 20$

**b)** Vi sätter in $x = 200$:

$$ y = 3 \cdot 200 + 20 = 620 $$

**Svar:** Tiden blir 620 min.
:::
:::

::: variant natur
**En lantbrukare hyr en traktor för en fast avgift och ett pris per timme. Kostnaden $y$ kr är en linjär funktion av antalet timmar $x$. För 4 timmar blir kostnaden 2 400 kr och för 10 timmar blir den 5 100 kr.<br>a)&nbsp;Bestäm funktionen.<br>b)&nbsp;Hur stor blir kostnaden för 12 timmar?**

::: handskrift
typ: ma2a-tvapunktfunk
variant: natur
:::

::: textlosning
**a)** Punkterna är $(4, 2\,400)$ och $(10, 5\,100)$. Riktningskoefficienten är

$$ k = \dfrac{y_2 - y_1}{x_2 - x_1} = \dfrac{5\,100 - 2\,400}{10 - 4} = \dfrac{2\,700}{6} = 450 $$

Vi sätter in den första punkten i $y = 450x + m$:

$$ 2\,400 = 450 \cdot 4 + m $$

$$ 2\,400 = 1\,800 + m $$

Vi subtraherar 1 800 i båda led:

$$ m = 600 $$

**Svar:** $y = 450x + 600$

**b)** Vi sätter in $x = 12$:

$$ y = 450 \cdot 12 + 600 = 6\,000 $$

**Svar:** Kostnaden blir 6 000 kr.
:::
:::

::: variant restaurang
**En cateringfirma tar en fast avgift för leveransen och ett pris per portion. Kostnaden $y$ kr är en linjär funktion av antalet portioner $x$. För 20 portioner blir kostnaden 2 100 kr och för 50 portioner blir den 4 650 kr.<br>a)&nbsp;Bestäm funktionen.<br>b)&nbsp;Hur stor blir kostnaden för 80 portioner?**

::: handskrift
typ: ma2a-tvapunktfunk
variant: restaurang
:::

::: textlosning
**a)** Punkterna är $(20, 2\,100)$ och $(50, 4\,650)$. Riktningskoefficienten är

$$ k = \dfrac{y_2 - y_1}{x_2 - x_1} = \dfrac{4\,650 - 2\,100}{50 - 20} = \dfrac{2\,550}{30} = 85 $$

Vi sätter in den första punkten i $y = 85x + m$:

$$ 2\,100 = 85 \cdot 20 + m $$

$$ 2\,100 = 1\,700 + m $$

Vi subtraherar 1 700 i båda led:

$$ m = 400 $$

**Svar:** $y = 85x + 400$

**b)** Vi sätter in $x = 80$:

$$ y = 85 \cdot 80 + 400 = 7\,200 $$

**Svar:** Kostnaden blir 7 200 kr.
:::
:::

::: variant vvs
**En rörmokare tar en framkörningsavgift och ett pris per timme. Kostnaden $y$ kr är en linjär funktion av antalet timmar $x$. För 2 timmar blir kostnaden 1 450 kr och för 5 timmar blir den 3 100 kr.<br>a)&nbsp;Bestäm funktionen.<br>b)&nbsp;Hur stor blir kostnaden för 8 timmar?**

::: handskrift
typ: ma2a-tvapunktfunk
variant: vvs
:::

::: textlosning
**a)** Punkterna är $(2, 1\,450)$ och $(5, 3\,100)$. Riktningskoefficienten är

$$ k = \dfrac{y_2 - y_1}{x_2 - x_1} = \dfrac{3\,100 - 1\,450}{5 - 2} = \dfrac{1\,650}{3} = 550 $$

Vi sätter in den första punkten i $y = 550x + m$:

$$ 1\,450 = 550 \cdot 2 + m $$

$$ 1\,450 = 1\,100 + m $$

Vi subtraherar 1 100 i båda led:

$$ m = 350 $$

**Svar:** $y = 550x + 350$

**b)** Vi sätter in $x = 8$:

$$ y = 550 \cdot 8 + 350 = 4\,750 $$

**Svar:** Kostnaden blir 4 750 kr.
:::
:::

::: variant vard
**En hemtjänst tar en fast avgift i månaden och ett pris per timme. Kostnaden $y$ kr är en linjär funktion av antalet timmar $x$. För 10 timmar blir kostnaden 1 300 kr och för 25 timmar blir den 2 950 kr.<br>a)&nbsp;Bestäm funktionen.<br>b)&nbsp;Hur stor blir kostnaden för 40 timmar?**

::: handskrift
typ: ma2a-tvapunktfunk
variant: vard
:::

::: textlosning
**a)** Punkterna är $(10, 1\,300)$ och $(25, 2\,950)$. Riktningskoefficienten är

$$ k = \dfrac{y_2 - y_1}{x_2 - x_1} = \dfrac{2\,950 - 1\,300}{25 - 10} = \dfrac{1\,650}{15} = 110 $$

Vi sätter in den första punkten i $y = 110x + m$:

$$ 1\,300 = 110 \cdot 10 + m $$

$$ 1\,300 = 1\,100 + m $$

Vi subtraherar 1 100 i båda led:

$$ m = 200 $$

**Svar:** $y = 110x + 200$

**b)** Vi sätter in $x = 40$:

$$ y = 110 \cdot 40 + 200 = 4\,600 $$

**Svar:** Kostnaden blir 4 600 kr.
:::
:::
:::

## Anpassa en linje till mätvärden

Riktiga mätvärden ligger sällan exakt på en linje. Man kan ändå beskriva dem
med en linjär **modell**: en rät linje som går så nära punkterna som
möjligt, med ungefär lika många punkter på var sida. För hand drar man linjen
med linjal och läser av två punkter på den. Med ett digitalt verktyg kan
man låta programmet räkna fram linjen, i GeoGebra med kommandot
RegLin, där man skriver in punkterna som en lista.

::: exempel "Exempel 3 — En planta som växer"
hjälpmedel: räknare
**En planta mäts varje vecka. Diagrammet visar höjden $y$ cm efter $x$ veckor.<br>a)&nbsp;Anpassa en rät linje till punkterna och bestäm dess ekvation.<br>b)&nbsp;Använd modellen för att uppskatta plantans höjd efter 9 veckor.**

::: figur
<svg viewBox="-28 -27 295 363" width="400" height="493" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="Sex mätpunkter i ett koordinatsystem med x i veckor och y i centimeter: 1 och 6, 2 och 9, 3 och 9, 4 och 13, 5 och 15, 6 och 16."><line x1="0" y1="0" x2="0" y2="300" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="30" y1="0" x2="30" y2="300" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="60" y1="0" x2="60" y2="300" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="90" y1="0" x2="90" y2="300" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="120" y1="0" x2="120" y2="300" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="150" y1="0" x2="150" y2="300" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="180" y1="0" x2="180" y2="300" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="210" y1="0" x2="210" y2="300" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="240" y1="0" x2="240" y2="300" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0" y1="300" x2="240" y2="300" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0" y1="270" x2="240" y2="270" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0" y1="240" x2="240" y2="240" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0" y1="210" x2="240" y2="210" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0" y1="180" x2="240" y2="180" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0" y1="150" x2="240" y2="150" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0" y1="120" x2="240" y2="120" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0" y1="90" x2="240" y2="90" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0" y1="60" x2="240" y2="60" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0" y1="30" x2="240" y2="30" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0" y1="0" x2="240" y2="0" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0" y1="300" x2="256" y2="300" stroke="#1f2530" stroke-width="1.6"/><polygon points="264,300 254,295.5 254,304.5" fill="#1f2530"/><line x1="0" y1="300" x2="0" y2="-10" stroke="#1f2530" stroke-width="1.6"/><polygon points="0,-18 -4.5,-8 4.5,-8" fill="#1f2530"/><text x="264" y="292" font-size="14" text-anchor="end" fill="#1f2530"><tspan font-style="italic">x</tspan></text><text x="264" y="330" font-size="12" text-anchor="end" fill="#1f2530">veckor</text><text x="9" y="-12" font-size="14" text-anchor="start" fill="#1f2530"><tspan font-style="italic">y</tspan></text><text x="-9" y="-12" font-size="12" text-anchor="end" fill="#1f2530">cm</text><text x="30" y="316" font-size="12" text-anchor="middle" fill="#1f2530">1</text><text x="60" y="316" font-size="12" text-anchor="middle" fill="#1f2530">2</text><text x="90" y="316" font-size="12" text-anchor="middle" fill="#1f2530">3</text><text x="120" y="316" font-size="12" text-anchor="middle" fill="#1f2530">4</text><text x="150" y="316" font-size="12" text-anchor="middle" fill="#1f2530">5</text><text x="180" y="316" font-size="12" text-anchor="middle" fill="#1f2530">6</text><text x="210" y="316" font-size="12" text-anchor="middle" fill="#1f2530">7</text><text x="240" y="316" font-size="12" text-anchor="middle" fill="#1f2530">8</text><text x="-6" y="244" font-size="12" text-anchor="end" fill="#1f2530">4</text><text x="-6" y="184" font-size="12" text-anchor="end" fill="#1f2530">8</text><text x="-6" y="124" font-size="12" text-anchor="end" fill="#1f2530">12</text><text x="-6" y="64" font-size="12" text-anchor="end" fill="#1f2530">16</text><text x="-6" y="4" font-size="12" text-anchor="end" fill="#1f2530">20</text><circle cx="30" cy="210" r="3.4" fill="#1f2530"/><circle cx="60" cy="165" r="3.4" fill="#1f2530"/><circle cx="90" cy="165" r="3.4" fill="#1f2530"/><circle cx="120" cy="105" r="3.4" fill="#1f2530"/><circle cx="150" cy="75" r="3.4" fill="#1f2530"/><circle cx="180" cy="60" r="3.4" fill="#1f2530"/></svg>
:::

::: handskrift
typ: ma2a-anpassa
:::

::: textlosning
**a)** Vi drar en linje med linjal så att punkterna ligger så nära den som möjligt, ungefär lika många över som under. Linjen går genom $(0, 4)$ och $(6, 16)$:

$$
k = \dfrac{16 - 4}{6 - 0} = \dfrac{12}{6} = 2
$$

Linjen skär $y$-axeln i 4, så $m = 4$.

**Svar:** $y = 2x + 4$ (ungefär)

**b)** Vi sätter in $x = 9$:

$$
y = 2 \cdot 9 + 4 = 22
$$

Modellen bygger på att plantan fortsätter att växa lika fort, så svaret är en uppskattning.

**Svar:** Cirka 22 cm
:::
:::

::: sammanfattning "Sammanfattning"
::: sampunkt "Två punkter"
- $k = \dfrac{y_2 - y_1}{x_2 - x_1}$
- Negativa tal inom parentes.
:::

::: sampunkt "Bestäm m"
- Sätt in en punkt i $y = kx + m$.
- Lös ut $m$.
:::

::: sampunkt "I arbetslivet"
- Två värden ger två punkter.
- $m$ = fast del, $k$ = pris per enhet.
:::

::: sampunkt "Modell"
- Linje nära punkterna, lika många på var sida.
- Digitalt: kommandot RegLin i GeoGebra.
- Svaret är en uppskattning.
:::
:::
