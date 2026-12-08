---
id: ma1a-6.5
title: 'Linjära funktioner: fast och rörlig kostnad'
course: Matematik nivå 1a
chapter: Funktioner och modeller
chapterNumber: 6
section: '6.5'
---

# Linjära funktioner: fast och rörlig kostnad

När en elektriker kommer hem till dig betalar du först för framkörningen
och sedan för varje timme jobbet tar. Kostnaden har en **fast del**, som
är densamma hur länge jobbet än tar, och en **rörlig del**, som växer med
antalet timmar. Ett sådant samband är en linjär funktion, och grafen är en
rät linje.

## Linjära funktioner

::: formel "Linjär funktion"
$$ y = kx + m $$

- $m$ är **startvärdet**, värdet på $y$ när $x = 0$. Där skär linjen *y*-axeln. I en kostnad är $m$ den fasta delen.
- $k$ talar om hur mycket $y$ ändras när $x$ ökar med 1. I en kostnad är $k$ priset per enhet, den rörliga delen.
- Grafen är en rät linje.
:::

Grafen till $y = 2x + 1$ skär *y*-axeln i 1. För varje steg åt höger går
linjen 2 steg uppåt.

::: figur
<svg viewBox="-22 -33 280 314" width="380" height="426" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="Grafen till y lika med 2 x plus 1. Linjen skär y-axeln i 1 och stiger 2 steg för varje steg åt höger."><line x1="0.0" y1="0.0" x2="0.0" y2="240.0" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="44.0" y1="0.0" x2="44.0" y2="240.0" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="88.0" y1="0.0" x2="88.0" y2="240.0" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="132.0" y1="0.0" x2="132.0" y2="240.0" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="176.0" y1="0.0" x2="176.0" y2="240.0" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="220.0" y1="0.0" x2="220.0" y2="240.0" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0.0" y1="240.0" x2="220.0" y2="240.0" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0.0" y1="220.0" x2="220.0" y2="220.0" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0.0" y1="200.0" x2="220.0" y2="200.0" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0.0" y1="180.0" x2="220.0" y2="180.0" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0.0" y1="160.0" x2="220.0" y2="160.0" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0.0" y1="140.0" x2="220.0" y2="140.0" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0.0" y1="120.0" x2="220.0" y2="120.0" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0.0" y1="100.0" x2="220.0" y2="100.0" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0.0" y1="80.0" x2="220.0" y2="80.0" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0.0" y1="60.0" x2="220.0" y2="60.0" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0.0" y1="40.0" x2="220.0" y2="40.0" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0.0" y1="20.0" x2="220.0" y2="20.0" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0.0" y1="0.0" x2="220.0" y2="0.0" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0.0" y1="240.0" x2="246.4" y2="240.0" stroke="#1f2530" stroke-width="1.6"/><polygon points="254.4,240.0 244.4,235.5 244.4,244.5" fill="#1f2530"/><line x1="0.0" y1="240.0" x2="0.0" y2="-12.0" stroke="#1f2530" stroke-width="1.6"/><polygon points="0.0,-20.0 -4.5,-10.0 4.5,-10.0" fill="#1f2530"/><text x="254.4" y="274.0" font-size="14" text-anchor="end" fill="#1f2530"><tspan font-style="italic">x</tspan></text><text x="9.0" y="-18.0" font-size="14" text-anchor="start" fill="#1f2530"><tspan font-style="italic">y</tspan></text><text x="44.0" y="256.0" font-size="12" text-anchor="middle" fill="#1f2530">1</text><text x="88.0" y="256.0" font-size="12" text-anchor="middle" fill="#1f2530">2</text><text x="132.0" y="256.0" font-size="12" text-anchor="middle" fill="#1f2530">3</text><text x="176.0" y="256.0" font-size="12" text-anchor="middle" fill="#1f2530">4</text><text x="220.0" y="256.0" font-size="12" text-anchor="middle" fill="#1f2530">5</text><text x="-6.0" y="204.0" font-size="12" text-anchor="end" fill="#1f2530">2</text><text x="-6.0" y="164.0" font-size="12" text-anchor="end" fill="#1f2530">4</text><text x="-6.0" y="124.0" font-size="12" text-anchor="end" fill="#1f2530">6</text><text x="-6.0" y="84.0" font-size="12" text-anchor="end" fill="#1f2530">8</text><text x="-6.0" y="44.0" font-size="12" text-anchor="end" fill="#1f2530">10</text><text x="-6.0" y="4.0" font-size="12" text-anchor="end" fill="#1f2530">12</text><path d="M0.0 220.0 L220.0 20.0" fill="none" stroke="#2563c9" stroke-width="2.2" stroke-linejoin="round"/><circle cx="0.0" cy="220.0" r="3.6" fill="#2563c9"/><text x="10.0" y="224.0" font-size="13" text-anchor="start" fill="#1f2530"><tspan font-style="italic">m</tspan> = 1</text></svg>
:::

En proportionalitet $y = kx$ från förra avsnittet är en linjär funktion
där $m = 0$. Därför går den genom origo.

Talet $k$ kallas linjens **lutning**. Är $k$ positivt stiger linjen åt
höger, och är $k$ negativt sjunker den. Dra i reglagen och se vad som
händer.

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

## Lutningen ur två punkter

Känner man två värden kan man räkna ut $k$. Man delar ändringen i $y$ med
ändringen i $x$. Ändring skrivs ofta med den grekiska bokstaven Δ (delta).

::: formel "Lutningen ur två punkter"
$$ k = \dfrac{\Delta y}{\Delta x} $$

där $\Delta y$ är ändringen i $y$ och $\Delta x$ är ändringen i $x$.
:::

När $k$ är känt får man $m$ genom att gå tillbaka till $x = 0$.

::: exempel "Exempel 1 — Från två värden till en formel"
hjälpmedel: räknare
::: variant standard
**Ett gym tar en startavgift när man blir medlem och sedan en avgift per månad. Efter 3 månader har Noah betalat 1 346 kr och efter 8 månader 3 091 kr. Kostnaden $y$ kr efter $x$ månader är en linjär funktion.<br>a) Hur mycket kostar gymmet per månad?<br>b) Hur stor är startavgiften?<br>c) Skriv en formel för $y$.**

::: handskrift
typ: ma1a-tvapunkt
variant: standard
:::

::: textlosning
**a)** Kostnaden ökar lika mycket för varje enhet. Det är $k$, ändringen i $y$ delad med ändringen i $x$:

$$ k = \dfrac{\Delta y}{\Delta x} = \dfrac{3\,091 - 1\,346}{8 - 3} = \dfrac{1\,745}{5} = 349 $$

**Svar:** Månadsavgiften är 349 kr.

**b)** Den fasta delen är $m$, värdet när $x = 0$. Vi går tillbaka från $x = 3$ till $x = 0$. Då minskar $y$ med $3 \cdot 349$:

$$ m = 1\,346 - 3 \cdot 349 = 1\,346 - 1\,047 = 299 $$

**Svar:** Startavgiften är 299 kr.

**c)** En linjär funktion skrivs $y = kx + m$:

$$ y = 349x + 299 $$

**Svar:** $y = 349x + 299$
:::
:::

::: variant barn
**Fritidsgården hyr en minibuss till utflykter. Hyran är en fast avgift plus ett pris per mil. En utflykt på 12 mil kostade 1 340 kr och en på 20 mil kostade 1 900 kr. Kostnaden $y$ kr för $x$ mil är en linjär funktion.<br>a) Hur mycket kostar varje mil?<br>b) Hur stor är den fasta avgiften?<br>c) Skriv en formel för $y$.**

::: handskrift
typ: ma1a-tvapunkt
variant: barn
:::

::: textlosning
**a)** Kostnaden ökar lika mycket för varje enhet. Det är $k$, ändringen i $y$ delad med ändringen i $x$:

$$ k = \dfrac{\Delta y}{\Delta x} = \dfrac{1\,900 - 1\,340}{20 - 12} = \dfrac{560}{8} = 70 $$

**Svar:** Varje mil kostar 70 kr.

**b)** Den fasta delen är $m$, värdet när $x = 0$. Vi går tillbaka från $x = 12$ till $x = 0$. Då minskar $y$ med $12 \cdot 70$:

$$ m = 1\,340 - 12 \cdot 70 = 1\,340 - 840 = 500 $$

**Svar:** Den fasta avgiften är 500 kr.

**c)** En linjär funktion skrivs $y = kx + m$:

$$ y = 70x + 500 $$

**Svar:** $y = 70x + 500$
:::
:::

::: variant bygg
**En byggfirma hyr en minigrävare. Hyran är en fast avgift för transporten plus ett pris per dag. Två dagar kostade 3 900 kr och fem dagar 7 650 kr. Kostnaden $y$ kr för $x$ dagar är en linjär funktion.<br>a) Hur mycket kostar grävaren per dag?<br>b) Hur mycket kostar transporten?<br>c) Skriv en formel för $y$.**

::: handskrift
typ: ma1a-tvapunkt
variant: bygg
:::

::: textlosning
**a)** Kostnaden ökar lika mycket för varje enhet. Det är $k$, ändringen i $y$ delad med ändringen i $x$:

$$ k = \dfrac{\Delta y}{\Delta x} = \dfrac{7\,650 - 3\,900}{5 - 2} = \dfrac{3\,750}{3} = 1\,250 $$

**Svar:** Grävaren kostar 1 250 kr per dag.

**b)** Den fasta delen är $m$, värdet när $x = 0$. Vi går tillbaka från $x = 2$ till $x = 0$. Då minskar $y$ med $2 \cdot 1\,250$:

$$ m = 3\,900 - 2 \cdot 1\,250 = 3\,900 - 2\,500 = 1\,400 $$

**Svar:** Transporten kostar 1 400 kr.

**c)** En linjär funktion skrivs $y = kx + m$:

$$ y = 1\,250x + 1\,400 $$

**Svar:** $y = 1\,250x + 1\,400$
:::
:::

::: variant el
**En elektriker tar en avgift för framkörningen och sedan ett pris per timme. Ett jobb på 2 timmar kostade 1 390 kr och ett jobb på 5 timmar 2 680 kr. Kostnaden $y$ kr för $x$ timmar är en linjär funktion.<br>a) Hur mycket kostar varje timme?<br>b) Hur mycket kostar framkörningen?<br>c) Skriv en formel för $y$.**

::: handskrift
typ: ma1a-tvapunkt
variant: el
:::

::: textlosning
**a)** Kostnaden ökar lika mycket för varje enhet. Det är $k$, ändringen i $y$ delad med ändringen i $x$:

$$ k = \dfrac{\Delta y}{\Delta x} = \dfrac{2\,680 - 1\,390}{5 - 2} = \dfrac{1\,290}{3} = 430 $$

**Svar:** Timpriset är 430 kr.

**b)** Den fasta delen är $m$, värdet när $x = 0$. Vi går tillbaka från $x = 2$ till $x = 0$. Då minskar $y$ med $2 \cdot 430$:

$$ m = 1\,390 - 2 \cdot 430 = 1\,390 - 860 = 530 $$

**Svar:** Framkörningen kostar 530 kr.

**c)** En linjär funktion skrivs $y = kx + m$:

$$ y = 430x + 530 $$

**Svar:** $y = 430x + 530$
:::
:::

::: variant fordon
**Ett åkeri tar ett fast startpris för en transport och sedan ett pris per kilometer. En transport på 80 km kostade 2 600 kr och en på 200 km kostade 4 400 kr. Kostnaden $y$ kr för $x$ km är en linjär funktion.<br>a) Hur mycket kostar varje kilometer?<br>b) Hur stort är startpriset?<br>c) Skriv en formel för $y$.**

::: handskrift
typ: ma1a-tvapunkt
variant: fordon
:::

::: textlosning
**a)** Kostnaden ökar lika mycket för varje enhet. Det är $k$, ändringen i $y$ delad med ändringen i $x$:

$$ k = \dfrac{\Delta y}{\Delta x} = \dfrac{4\,400 - 2\,600}{200 - 80} = \dfrac{1\,800}{120} = 15 $$

**Svar:** Varje kilometer kostar 15 kr.

**b)** Den fasta delen är $m$, värdet när $x = 0$. Vi går tillbaka från $x = 80$ till $x = 0$. Då minskar $y$ med $80 \cdot 15$:

$$ m = 2\,600 - 80 \cdot 15 = 2\,600 - 1\,200 = 1\,400 $$

**Svar:** Startpriset är 1 400 kr.

**c)** En linjär funktion skrivs $y = kx + m$:

$$ y = 15x + 1\,400 $$

**Svar:** $y = 15x + 1\,400$
:::
:::

::: variant frisor
**Mira hyr en stol i en salong. Hon betalar en fast hyra per månad plus en avgift för varje kund, som täcker produkterna. En månad med 120 kunder kostade 10 800 kr och en månad med 150 kunder 12 000 kr. Kostnaden $y$ kr för $x$ kunder är en linjär funktion.<br>a) Hur stor är avgiften för varje kund?<br>b) Hur stor är den fasta hyran?<br>c) Skriv en formel för $y$.**

::: handskrift
typ: ma1a-tvapunkt
variant: frisor
:::

::: textlosning
**a)** Kostnaden ökar lika mycket för varje enhet. Det är $k$, ändringen i $y$ delad med ändringen i $x$:

$$ k = \dfrac{\Delta y}{\Delta x} = \dfrac{12\,000 - 10\,800}{150 - 120} = \dfrac{1\,200}{30} = 40 $$

**Svar:** Avgiften är 40 kr per kund.

**b)** Den fasta delen är $m$, värdet när $x = 0$. Vi går tillbaka från $x = 120$ till $x = 0$. Då minskar $y$ med $120 \cdot 40$:

$$ m = 10\,800 - 120 \cdot 40 = 10\,800 - 4\,800 = 6\,000 $$

**Svar:** Den fasta hyran är 6 000 kr per månad.

**c)** En linjär funktion skrivs $y = kx + m$:

$$ y = 40x + 6\,000 $$

**Svar:** $y = 40x + 6\,000$
:::
:::

::: variant handel
**Ali säljer mobilabonnemang. Han får en fast månadslön plus provision för varje abonnemang han säljer. En månad sålde han 40 abonnemang och fick 25 400 kr. En annan månad sålde han 65 och fick 28 400 kr. Lönen $y$ kr för $x$ sålda abonnemang är en linjär funktion.<br>a) Hur stor är provisionen för varje abonnemang?<br>b) Hur stor är den fasta månadslönen?<br>c) Skriv en formel för $y$.**

::: handskrift
typ: ma1a-tvapunkt
variant: handel
:::

::: textlosning
**a)** Kostnaden ökar lika mycket för varje enhet. Det är $k$, ändringen i $y$ delad med ändringen i $x$:

$$ k = \dfrac{\Delta y}{\Delta x} = \dfrac{28\,400 - 25\,400}{65 - 40} = \dfrac{3\,000}{25} = 120 $$

**Svar:** Provisionen är 120 kr per abonnemang.

**b)** Den fasta delen är $m$, värdet när $x = 0$. Vi går tillbaka från $x = 40$ till $x = 0$. Då minskar $y$ med $40 \cdot 120$:

$$ m = 25\,400 - 40 \cdot 120 = 25\,400 - 4\,800 = 20\,600 $$

**Svar:** Den fasta månadslönen är 20 600 kr.

**c)** En linjär funktion skrivs $y = kx + m$:

$$ y = 120x + 20\,600 $$

**Svar:** $y = 120x + 20\,600$
:::
:::

::: variant hotell
**Ett hotell säljer konferenspaket. Priset är en fast lokalhyra plus ett pris per deltagare för mat och fika. En konferens med 20 deltagare kostade 13 400 kr och en med 35 deltagare 19 400 kr. Kostnaden $y$ kr för $x$ deltagare är en linjär funktion.<br>a) Hur mycket kostar varje deltagare?<br>b) Hur stor är lokalhyran?<br>c) Skriv en formel för $y$.**

::: handskrift
typ: ma1a-tvapunkt
variant: hotell
:::

::: textlosning
**a)** Kostnaden ökar lika mycket för varje enhet. Det är $k$, ändringen i $y$ delad med ändringen i $x$:

$$ k = \dfrac{\Delta y}{\Delta x} = \dfrac{19\,400 - 13\,400}{35 - 20} = \dfrac{6\,000}{15} = 400 $$

**Svar:** Varje deltagare kostar 400 kr.

**b)** Den fasta delen är $m$, värdet när $x = 0$. Vi går tillbaka från $x = 20$ till $x = 0$. Då minskar $y$ med $20 \cdot 400$:

$$ m = 13\,400 - 20 \cdot 400 = 13\,400 - 8\,000 = 5\,400 $$

**Svar:** Lokalhyran är 5 400 kr.

**c)** En linjär funktion skrivs $y = kx + m$:

$$ y = 400x + 5\,400 $$

**Svar:** $y = 400x + 5\,400$
:::
:::

::: variant industri
**En verkstad tillverkar detaljer på beställning. Priset är en fast kostnad för att ställa in maskinen plus ett pris per detalj. En order på 200 detaljer kostade 9 500 kr och en på 500 detaljer 17 000 kr. Kostnaden $y$ kr för $x$ detaljer är en linjär funktion.<br>a) Hur mycket kostar varje detalj?<br>b) Hur stor är kostnaden för att ställa in maskinen?<br>c) Skriv en formel för $y$.**

::: handskrift
typ: ma1a-tvapunkt
variant: industri
:::

::: textlosning
**a)** Kostnaden ökar lika mycket för varje enhet. Det är $k$, ändringen i $y$ delad med ändringen i $x$:

$$ k = \dfrac{\Delta y}{\Delta x} = \dfrac{17\,000 - 9\,500}{500 - 200} = \dfrac{7\,500}{300} = 25 $$

**Svar:** Varje detalj kostar 25 kr.

**b)** Den fasta delen är $m$, värdet när $x = 0$. Vi går tillbaka från $x = 200$ till $x = 0$. Då minskar $y$ med $200 \cdot 25$:

$$ m = 9\,500 - 200 \cdot 25 = 9\,500 - 5\,000 = 4\,500 $$

**Svar:** Inställningen kostar 4 500 kr.

**c)** En linjär funktion skrivs $y = kx + m$:

$$ y = 25x + 4\,500 $$

**Svar:** $y = 25x + 4\,500$
:::
:::

::: variant natur
**Ett skogsföretag gör markberedning inför plantering. Priset är en fast avgift för att flytta maskinen till platsen plus ett pris per hektar. 3 hektar kostade 9 300 kr och 7 hektar kostade 18 500 kr. Kostnaden $y$ kr för $x$ hektar är en linjär funktion.<br>a) Hur mycket kostar varje hektar?<br>b) Hur stor är den fasta avgiften?<br>c) Skriv en formel för $y$.**

::: handskrift
typ: ma1a-tvapunkt
variant: natur
:::

::: textlosning
**a)** Kostnaden ökar lika mycket för varje enhet. Det är $k$, ändringen i $y$ delad med ändringen i $x$:

$$ k = \dfrac{\Delta y}{\Delta x} = \dfrac{18\,500 - 9\,300}{7 - 3} = \dfrac{9\,200}{4} = 2\,300 $$

**Svar:** Varje hektar kostar 2 300 kr.

**b)** Den fasta delen är $m$, värdet när $x = 0$. Vi går tillbaka från $x = 3$ till $x = 0$. Då minskar $y$ med $3 \cdot 2\,300$:

$$ m = 9\,300 - 3 \cdot 2\,300 = 9\,300 - 6\,900 = 2\,400 $$

**Svar:** Den fasta avgiften är 2 400 kr.

**c)** En linjär funktion skrivs $y = kx + m$:

$$ y = 2\,300x + 2\,400 $$

**Svar:** $y = 2\,300x + 2\,400$
:::
:::

::: variant restaurang
**En cateringfirma tar en fast avgift för leverans och dukning plus ett pris per gäst. En fest med 30 gäster kostade 7 950 kr och en med 50 gäster 12 750 kr. Kostnaden $y$ kr för $x$ gäster är en linjär funktion.<br>a) Hur mycket kostar varje gäst?<br>b) Hur stor är den fasta avgiften?<br>c) Skriv en formel för $y$.**

::: handskrift
typ: ma1a-tvapunkt
variant: restaurang
:::

::: textlosning
**a)** Kostnaden ökar lika mycket för varje enhet. Det är $k$, ändringen i $y$ delad med ändringen i $x$:

$$ k = \dfrac{\Delta y}{\Delta x} = \dfrac{12\,750 - 7\,950}{50 - 30} = \dfrac{4\,800}{20} = 240 $$

**Svar:** Varje gäst kostar 240 kr.

**b)** Den fasta delen är $m$, värdet när $x = 0$. Vi går tillbaka från $x = 30$ till $x = 0$. Då minskar $y$ med $30 \cdot 240$:

$$ m = 7\,950 - 30 \cdot 240 = 7\,950 - 7\,200 = 750 $$

**Svar:** Den fasta avgiften är 750 kr.

**c)** En linjär funktion skrivs $y = kx + m$:

$$ y = 240x + 750 $$

**Svar:** $y = 240x + 750$
:::
:::

::: variant vvs
**En rörmokare tar en avgift för framkörningen och sedan ett pris per timme. Ett jobb på 3 timmar kostade 2 140 kr och ett jobb på 6 timmar 3 760 kr. Kostnaden $y$ kr för $x$ timmar är en linjär funktion.<br>a) Hur mycket kostar varje timme?<br>b) Hur mycket kostar framkörningen?<br>c) Skriv en formel för $y$.**

::: handskrift
typ: ma1a-tvapunkt
variant: vvs
:::

::: textlosning
**a)** Kostnaden ökar lika mycket för varje enhet. Det är $k$, ändringen i $y$ delad med ändringen i $x$:

$$ k = \dfrac{\Delta y}{\Delta x} = \dfrac{3\,760 - 2\,140}{6 - 3} = \dfrac{1\,620}{3} = 540 $$

**Svar:** Timpriset är 540 kr.

**b)** Den fasta delen är $m$, värdet när $x = 0$. Vi går tillbaka från $x = 3$ till $x = 0$. Då minskar $y$ med $3 \cdot 540$:

$$ m = 2\,140 - 3 \cdot 540 = 2\,140 - 1\,620 = 520 $$

**Svar:** Framkörningen kostar 520 kr.

**c)** En linjär funktion skrivs $y = kx + m$:

$$ y = 540x + 520 $$

**Svar:** $y = 540x + 520$
:::
:::

::: variant vard
**En kommun tar ut en avgift för hemtjänst: en fast månadsavgift för trygghetslarmet plus en avgift per timme hemtjänst. En månad med 4 timmar kostade 1 200 kr och en månad med 10 timmar 2 400 kr. Avgiften $y$ kr för $x$ timmar är en linjär funktion.<br>a) Hur stor är avgiften per timme?<br>b) Hur stor är avgiften för trygghetslarmet?<br>c) Skriv en formel för $y$.**

::: handskrift
typ: ma1a-tvapunkt
variant: vard
:::

::: textlosning
**a)** Kostnaden ökar lika mycket för varje enhet. Det är $k$, ändringen i $y$ delad med ändringen i $x$:

$$ k = \dfrac{\Delta y}{\Delta x} = \dfrac{2\,400 - 1\,200}{10 - 4} = \dfrac{1\,200}{6} = 200 $$

**Svar:** Avgiften är 200 kr per timme.

**b)** Den fasta delen är $m$, värdet när $x = 0$. Vi går tillbaka från $x = 4$ till $x = 0$. Då minskar $y$ med $4 \cdot 200$:

$$ m = 1\,200 - 4 \cdot 200 = 1\,200 - 800 = 400 $$

**Svar:** Trygghetslarmet kostar 400 kr per månad.

**c)** En linjär funktion skrivs $y = kx + m$:

$$ y = 200x + 400 $$

**Svar:** $y = 200x + 400$
:::
:::
:::

## Läsa av k och m i en graf

::: exempel "Exempel 2 — Läs av linjen"
hjälpmedel: utan
**Grafen visar en rät linje.<br>a)&nbsp;Bestäm $m$&emsp;&emsp;b)&nbsp;Bestäm $k$<br>c) Skriv linjens ekvation.**

::: figur
<svg viewBox="-16 -39 211 290" width="286" height="394" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="En rät linje som börjar i 6 på y-axeln och sjunker till x-axeln vid x lika med 3. Linjen går genom punkterna 1 och 4 samt 2 och 2."><line x1="0.0" y1="0.0" x2="0.0" y2="210.0" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="40.0" y1="0.0" x2="40.0" y2="210.0" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="80.0" y1="0.0" x2="80.0" y2="210.0" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="120.0" y1="0.0" x2="120.0" y2="210.0" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="160.0" y1="0.0" x2="160.0" y2="210.0" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0.0" y1="210.0" x2="160.0" y2="210.0" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0.0" y1="180.0" x2="160.0" y2="180.0" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0.0" y1="150.0" x2="160.0" y2="150.0" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0.0" y1="120.0" x2="160.0" y2="120.0" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0.0" y1="90.0" x2="160.0" y2="90.0" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0.0" y1="60.0" x2="160.0" y2="60.0" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0.0" y1="30.0" x2="160.0" y2="30.0" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0.0" y1="0.0" x2="160.0" y2="0.0" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0.0" y1="210.0" x2="184.0" y2="210.0" stroke="#1f2530" stroke-width="1.6"/><polygon points="192.0,210.0 182.0,205.5 182.0,214.5" fill="#1f2530"/><line x1="0.0" y1="210.0" x2="0.0" y2="-18.0" stroke="#1f2530" stroke-width="1.6"/><polygon points="0.0,-26.0 -4.5,-16.0 4.5,-16.0" fill="#1f2530"/><text x="192.0" y="244.0" font-size="14" text-anchor="end" fill="#1f2530"><tspan font-style="italic">x</tspan></text><text x="9.0" y="-24.0" font-size="14" text-anchor="start" fill="#1f2530"><tspan font-style="italic">y</tspan></text><text x="40.0" y="226.0" font-size="12" text-anchor="middle" fill="#1f2530">1</text><text x="80.0" y="226.0" font-size="12" text-anchor="middle" fill="#1f2530">2</text><text x="120.0" y="226.0" font-size="12" text-anchor="middle" fill="#1f2530">3</text><text x="160.0" y="226.0" font-size="12" text-anchor="middle" fill="#1f2530">4</text><text x="-6.0" y="184.0" font-size="12" text-anchor="end" fill="#1f2530">1</text><text x="-6.0" y="154.0" font-size="12" text-anchor="end" fill="#1f2530">2</text><text x="-6.0" y="124.0" font-size="12" text-anchor="end" fill="#1f2530">3</text><text x="-6.0" y="94.0" font-size="12" text-anchor="end" fill="#1f2530">4</text><text x="-6.0" y="64.0" font-size="12" text-anchor="end" fill="#1f2530">5</text><text x="-6.0" y="34.0" font-size="12" text-anchor="end" fill="#1f2530">6</text><text x="-6.0" y="4.0" font-size="12" text-anchor="end" fill="#1f2530">7</text><path d="M0.0 30.0 L120.0 210.0" fill="none" stroke="#2563c9" stroke-width="2.2" stroke-linejoin="round"/></svg>
:::

::: handskrift
typ: ma1a-kmgraf
:::

::: textlosning
**a)** $m$ är där linjen skär *y*-axeln. Det sker vid $y = 6$.

**Svar:** $m = 6$

**b)** Vi går ett steg åt höger från $(0, 6)$. Då går linjen 2 steg nedåt, till $(1, 4)$:

$$ k = \dfrac{\Delta y}{\Delta x} = \dfrac{-2}{1} = -2 $$

**Svar:** $k = -2$

**c)** Vi sätter in $k$ och $m$ i $y = kx + m$:

$$ y = -2x + 6 $$

**Svar:** $y = -2x + 6$
:::
:::

## När något minskar

En linjär funktion kan också beskriva något som minskar lika mycket hela
tiden, som diesel i en tank eller vätska i ett dropp. Då är $k$ negativt.

::: exempel "Exempel 3 — När tar det slut?"
hjälpmedel: räknare
::: variant standard
**Moa laddar sitt busskort med 640 kr. Varje resa kostar 32 kr.<br>a) Skriv en formel för beloppet $y$ kr som finns kvar på kortet efter $x$ resor.<br>b) Hur mycket finns kvar efter 12 resor?<br>c) Efter hur många resor är kortet tomt?**

::: handskrift
typ: ma1a-tarslut
variant: standard
:::

::: textlosning
**a)** Startvärdet är 640, och för varje resa minskar det med 32. Då är $m = 640$ och $k = -32$:

$$ y = 640 - 32x $$

**Svar:** $y = 640 - 32x$

**b)** Vi sätter in $x = 12$:

$$ y = 640 - 32 \cdot 12 = 640 - 384 = 256 $$

**Svar:** Det finns 256 kr kvar.

**c)** Det tar slut när hela startmängden är förbrukad. Vi delar startmängden med det som går åt per resa:

$$ \dfrac{640}{32} = 20 $$

**Svar:** Kortet är tomt efter 20 resor.
:::
:::

::: variant barn
**Fritids har 4 800 kr i materialbudget för terminen. Varje vecka går det åt material för 300 kr.<br>a) Skriv en formel för pengarna $y$ kr som finns kvar efter $x$ veckor.<br>b) Hur mycket pengar finns kvar efter 10 veckor?<br>c) Efter hur många veckor är pengarna slut?**

::: handskrift
typ: ma1a-tarslut
variant: barn
:::

::: textlosning
**a)** Startvärdet är 4 800, och för varje vecka minskar det med 300. Då är $m = 4\,800$ och $k = -300$:

$$ y = 4\,800 - 300x $$

**Svar:** $y = 4\,800 - 300x$

**b)** Vi sätter in $x = 10$:

$$ y = 4\,800 - 300 \cdot 10 = 4\,800 - 3\,000 = 1\,800 $$

**Svar:** Det finns 1 800 kr kvar.

**c)** Det tar slut när hela startmängden är förbrukad. Vi delar startmängden med det som går åt per vecka:

$$ \dfrac{4\,800}{300} = 16 $$

**Svar:** Pengarna är slut efter 16 veckor.
:::
:::

::: variant bygg
**Dieseltanken på en byggarbetsplats rymmer 900 liter. Hjullastaren drar 12 liter diesel per timme.<br>a) Skriv en formel för mängden diesel $y$ liter som finns kvar efter $x$ timmar.<br>b) Hur mycket diesel finns kvar efter 40 timmar?<br>c) Efter hur många timmar är tanken tom?**

::: handskrift
typ: ma1a-tarslut
variant: bygg
:::

::: textlosning
**a)** Startvärdet är 900, och för varje timme minskar det med 12. Då är $m = 900$ och $k = -12$:

$$ y = 900 - 12x $$

**Svar:** $y = 900 - 12x$

**b)** Vi sätter in $x = 40$:

$$ y = 900 - 12 \cdot 40 = 900 - 480 = 420 $$

**Svar:** Det finns 420 liter kvar.

**c)** Det tar slut när hela startmängden är förbrukad. Vi delar startmängden med det som går åt per timme:

$$ \dfrac{900}{12} = 75 $$

**Svar:** Tanken är tom efter 75 timmar.
:::
:::

::: variant el
**Batteriet i en elbil innehåller 60 kWh när det är fulladdat. Bilen använder 0,15 kWh per kilometer.<br>a) Skriv en formel för energin $y$ kWh som finns kvar efter $x$ km.<br>b) Hur mycket energi finns kvar efter 200 km?<br>c) Hur långt kan bilen köra innan batteriet är tomt?**

::: handskrift
typ: ma1a-tarslut
variant: el
:::

::: textlosning
**a)** Startvärdet är 60, och för varje km minskar det med 0,15. Då är $m = 60$ och $k = -0{,}15$:

$$ y = 60 - 0{,}15x $$

**Svar:** $y = 60 - 0{,}15x$

**b)** Vi sätter in $x = 200$:

$$ y = 60 - 0{,}15 \cdot 200 = 60 - 30 = 30 $$

**Svar:** Det finns 30 kWh kvar.

**c)** Det tar slut när hela startmängden är förbrukad. Vi delar startmängden med det som går åt per km:

$$ \dfrac{60}{0{,}15} = 400 $$

**Svar:** Bilen kan köra 400 km.
:::
:::

::: variant fordon
**Tanken på en lastbil rymmer 600 liter diesel. Lastbilen drar 0,3 liter per kilometer.<br>a) Skriv en formel för mängden diesel $y$ liter som finns kvar efter $x$ km.<br>b) Hur mycket diesel finns kvar efter 800 km?<br>c) Hur långt kan lastbilen köra på en full tank?**

::: handskrift
typ: ma1a-tarslut
variant: fordon
:::

::: textlosning
**a)** Startvärdet är 600, och för varje km minskar det med 0,3. Då är $m = 600$ och $k = -0{,}3$:

$$ y = 600 - 0{,}3x $$

**Svar:** $y = 600 - 0{,}3x$

**b)** Vi sätter in $x = 800$:

$$ y = 600 - 0{,}3 \cdot 800 = 600 - 240 = 360 $$

**Svar:** Det finns 360 liter kvar.

**c)** Det tar slut när hela startmängden är förbrukad. Vi delar startmängden med det som går åt per km:

$$ \dfrac{600}{0{,}3} = 2\,000 $$

**Svar:** Lastbilen kan köra 2 000 km.
:::
:::

::: variant frisor
**Salongen har en flaska med 1 000 ml schampo. Varje hårtvätt går åt 25 ml.<br>a) Skriv en formel för mängden schampo $y$ ml som finns kvar efter $x$ tvättar.<br>b) Hur mycket schampo finns kvar efter 16 tvättar?<br>c) Hur många tvättar räcker flaskan till?**

::: handskrift
typ: ma1a-tarslut
variant: frisor
:::

::: textlosning
**a)** Startvärdet är 1 000, och för varje tvätt minskar det med 25. Då är $m = 1\,000$ och $k = -25$:

$$ y = 1\,000 - 25x $$

**Svar:** $y = 1\,000 - 25x$

**b)** Vi sätter in $x = 16$:

$$ y = 1\,000 - 25 \cdot 16 = 1\,000 - 400 = 600 $$

**Svar:** Det finns 600 ml kvar.

**c)** Det tar slut när hela startmängden är förbrukad. Vi delar startmängden med det som går åt per tvätt:

$$ \dfrac{1\,000}{25} = 40 $$

**Svar:** Flaskan räcker till 40 tvättar.
:::
:::

::: variant handel
**Butiken har 480 förpackningar av en vara i lager. Varje dag säljs 24 förpackningar.<br>a) Skriv en formel för antalet förpackningar $y$ som finns kvar efter $x$ dagar.<br>b) Hur många förpackningar finns kvar efter 8 dagar?<br>c) Efter hur många dagar är lagret slut?**

::: handskrift
typ: ma1a-tarslut
variant: handel
:::

::: textlosning
**a)** Startvärdet är 480, och för varje dag minskar det med 24. Då är $m = 480$ och $k = -24$:

$$ y = 480 - 24x $$

**Svar:** $y = 480 - 24x$

**b)** Vi sätter in $x = 8$:

$$ y = 480 - 24 \cdot 8 = 480 - 192 = 288 $$

**Svar:** Det finns 288 förpackningar kvar.

**c)** Det tar slut när hela startmängden är förbrukad. Vi delar startmängden med det som går åt per dag:

$$ \dfrac{480}{24} = 20 $$

**Svar:** Lagret är slut efter 20 dagar.
:::
:::

::: variant hotell
**Hotellet har 1 200 flaskor vatten till rummens minibarer. Varje dag går det åt 60 flaskor.<br>a) Skriv en formel för antalet flaskor $y$ som finns kvar efter $x$ dagar.<br>b) Hur många flaskor finns kvar efter 7 dagar?<br>c) Efter hur många dagar är flaskorna slut?**

::: handskrift
typ: ma1a-tarslut
variant: hotell
:::

::: textlosning
**a)** Startvärdet är 1 200, och för varje dag minskar det med 60. Då är $m = 1\,200$ och $k = -60$:

$$ y = 1\,200 - 60x $$

**Svar:** $y = 1\,200 - 60x$

**b)** Vi sätter in $x = 7$:

$$ y = 1\,200 - 60 \cdot 7 = 1\,200 - 420 = 780 $$

**Svar:** Det finns 780 flaskor kvar.

**c)** Det tar slut när hela startmängden är förbrukad. Vi delar startmängden med det som går åt per dag:

$$ \dfrac{1\,200}{60} = 20 $$

**Svar:** Flaskorna är slut efter 20 dagar.
:::
:::

::: variant industri
**En plåtrulle i en pressmaskin väger 1 500 kg. Maskinen förbrukar 60 kg plåt per timme.<br>a) Skriv en formel för plåten $y$ kg som finns kvar efter $x$ timmar.<br>b) Hur mycket plåt finns kvar efter 10 timmar?<br>c) Efter hur många timmar är rullen slut?**

::: handskrift
typ: ma1a-tarslut
variant: industri
:::

::: textlosning
**a)** Startvärdet är 1 500, och för varje timme minskar det med 60. Då är $m = 1\,500$ och $k = -60$:

$$ y = 1\,500 - 60x $$

**Svar:** $y = 1\,500 - 60x$

**b)** Vi sätter in $x = 10$:

$$ y = 1\,500 - 60 \cdot 10 = 1\,500 - 600 = 900 $$

**Svar:** Det finns 900 kg kvar.

**c)** Det tar slut när hela startmängden är förbrukad. Vi delar startmängden med det som går åt per timme:

$$ \dfrac{1\,500}{60} = 25 $$

**Svar:** Rullen är slut efter 25 timmar.
:::
:::

::: variant natur
**En silo innehåller 18 ton foder. Djuren på gården äter 0,6 ton per dag.<br>a) Skriv en formel för fodret $y$ ton som finns kvar efter $x$ dagar.<br>b) Hur mycket foder finns kvar efter 12 dagar?<br>c) Efter hur många dagar är silon tom?**

::: handskrift
typ: ma1a-tarslut
variant: natur
:::

::: textlosning
**a)** Startvärdet är 18, och för varje dag minskar det med 0,6. Då är $m = 18$ och $k = -0{,}6$:

$$ y = 18 - 0{,}6x $$

**Svar:** $y = 18 - 0{,}6x$

**b)** Vi sätter in $x = 12$:

$$ y = 18 - 0{,}6 \cdot 12 = 18 - 7{,}2 = 10{,}8 $$

**Svar:** Det finns 10,8 ton kvar.

**c)** Det tar slut när hela startmängden är förbrukad. Vi delar startmängden med det som går åt per dag:

$$ \dfrac{18}{0{,}6} = 30 $$

**Svar:** Silon är tom efter 30 dagar.
:::
:::

::: variant restaurang
**Köket har en säck med 25 kg ris. Varje dag går det åt 1,25 kg.<br>a) Skriv en formel för riset $y$ kg som finns kvar efter $x$ dagar.<br>b) Hur mycket ris finns kvar efter 8 dagar?<br>c) Efter hur många dagar är säcken tom?**

::: handskrift
typ: ma1a-tarslut
variant: restaurang
:::

::: textlosning
**a)** Startvärdet är 25, och för varje dag minskar det med 1,25. Då är $m = 25$ och $k = -1{,}25$:

$$ y = 25 - 1{,}25x $$

**Svar:** $y = 25 - 1{,}25x$

**b)** Vi sätter in $x = 8$:

$$ y = 25 - 1{,}25 \cdot 8 = 25 - 10 = 15 $$

**Svar:** Det finns 15 kg kvar.

**c)** Det tar slut när hela startmängden är förbrukad. Vi delar startmängden med det som går åt per dag:

$$ \dfrac{25}{1{,}25} = 20 $$

**Svar:** Säcken är tom efter 20 dagar.
:::
:::

::: variant vvs
**Oljetanken till en villas panna innehåller 3 000 liter. Under vintern går det åt 20 liter olja per dygn.<br>a) Skriv en formel för oljan $y$ liter som finns kvar efter $x$ dygn.<br>b) Hur mycket olja finns kvar efter 60 dygn?<br>c) Efter hur många dygn är tanken tom?**

::: handskrift
typ: ma1a-tarslut
variant: vvs
:::

::: textlosning
**a)** Startvärdet är 3 000, och för varje dygn minskar det med 20. Då är $m = 3\,000$ och $k = -20$:

$$ y = 3\,000 - 20x $$

**Svar:** $y = 3\,000 - 20x$

**b)** Vi sätter in $x = 60$:

$$ y = 3\,000 - 20 \cdot 60 = 3\,000 - 1\,200 = 1\,800 $$

**Svar:** Det finns 1 800 liter kvar.

**c)** Det tar slut när hela startmängden är förbrukad. Vi delar startmängden med det som går åt per dygn:

$$ \dfrac{3\,000}{20} = 150 $$

**Svar:** Tanken är tom efter 150 dygn.
:::
:::

::: variant vard
**En patient får ett dropp med 1 000 ml vätska. Droppet går med 125 ml per timme.<br>a) Skriv en formel för vätskan $y$ ml som finns kvar efter $x$ timmar.<br>b) Hur mycket vätska finns kvar efter 3 timmar?<br>c) Efter hur många timmar är droppet slut?**

::: handskrift
typ: ma1a-tarslut
variant: vard
:::

::: textlosning
**a)** Startvärdet är 1 000, och för varje timme minskar det med 125. Då är $m = 1\,000$ och $k = -125$:

$$ y = 1\,000 - 125x $$

**Svar:** $y = 1\,000 - 125x$

**b)** Vi sätter in $x = 3$:

$$ y = 1\,000 - 125 \cdot 3 = 1\,000 - 375 = 625 $$

**Svar:** Det finns 625 ml kvar.

**c)** Det tar slut när hela startmängden är förbrukad. Vi delar startmängden med det som går åt per timme:

$$ \dfrac{1\,000}{125} = 8 $$

**Svar:** Droppet är slut efter 8 timmar.
:::
:::
:::

::: sammanfattning "Sammanfattning"
::: sampunkt "Linjär funktion"
- $y = kx + m$
- Grafen är en rät linje.
- $y = kx$ är specialfallet $m = 0$.
:::

::: sampunkt "Talet m"
- Startvärdet, $y$ när $x = 0$.
- Där linjen skär *y*-axeln.
- I en kostnad: den fasta delen.
:::

::: sampunkt "Talet k"
- Ändringen i $y$ när $x$ ökar med 1.
- I en kostnad: priset per enhet.
- Positivt $k$: stiger. Negativt $k$: sjunker.
:::

::: sampunkt "Ur två punkter"
- $k = \dfrac{\Delta y}{\Delta x}$
- Gå tillbaka till $x = 0$ för att få $m$.
:::
:::
