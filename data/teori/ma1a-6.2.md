---
id: ma1a-6.2
title: 'Vad är en funktion? Ord, formel, tabell och graf'
course: Matematik nivå 1a
chapter: Funktioner och modeller
chapterNumber: 6
section: '6.2'
---

# Vad är en funktion? Ord, formel, tabell och graf

Kostnaden för en taxiresa beror på hur långt man åker. Tiden för en order
beror på hur många detaljer den har. Sådana samband, där en storhet beror
på en annan, kallas **funktioner**.

## Funktion

::: formel "Funktion"
- $y$ är en **funktion** av $x$ om varje värde på $x$ ger **exakt ett** värde på $y$.
- $x$ är den **oberoende variabeln**: den man väljer.
- $y$ är den **beroende variabeln**: den som beror på $x$.
:::

Två olika $x$ får gärna ge samma $y$. Det som inte får hända är att samma
$x$ ger två olika $y$.

## Fyra sätt att beskriva en funktion

En funktion kan beskrivas med ord, med en formel, med en tabell och med en
graf. Alla fyra säger samma sak, men på olika sätt.

- **Med ord:** En taxi tar 40 kr i startavgift och 10 kr per kilometer.
- **Med en formel:** $y = 40 + 10x$, där $y$ är priset i kronor och $x$ antalet kilometer.
- **Med en tabell:** man sätter in några värden på $x$ i formeln.

| $x$ (km) | $0$ | $1$ | $2$ | $3$ | $4$ |
|---|---|---|---|---|---|
| $y$ (kr) | $40$ | $50$ | $60$ | $70$ | $80$ |

- **Med en graf:** man prickar in punkterna från tabellen i ett koordinatsystem.

::: figur
<svg viewBox="-29 -33 264 274" width="358" height="372" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="Grafen till y lika med 40 plus 10 x, en rät linje som börjar i 40 på y-axeln."><line x1="0.0" y1="0.0" x2="0.0" y2="200.0" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="40.0" y1="0.0" x2="40.0" y2="200.0" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="80.0" y1="0.0" x2="80.0" y2="200.0" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="120.0" y1="0.0" x2="120.0" y2="200.0" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="160.0" y1="0.0" x2="160.0" y2="200.0" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="200.0" y1="0.0" x2="200.0" y2="200.0" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0.0" y1="200.0" x2="200.0" y2="200.0" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0.0" y1="180.0" x2="200.0" y2="180.0" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0.0" y1="160.0" x2="200.0" y2="160.0" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0.0" y1="140.0" x2="200.0" y2="140.0" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0.0" y1="120.0" x2="200.0" y2="120.0" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0.0" y1="100.0" x2="200.0" y2="100.0" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0.0" y1="80.0" x2="200.0" y2="80.0" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0.0" y1="60.0" x2="200.0" y2="60.0" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0.0" y1="40.0" x2="200.0" y2="40.0" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0.0" y1="20.0" x2="200.0" y2="20.0" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0.0" y1="0.0" x2="200.0" y2="0.0" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0.0" y1="200.0" x2="224.0" y2="200.0" stroke="#1f2530" stroke-width="1.6"/><polygon points="232.0,200.0 222.0,195.5 222.0,204.5" fill="#1f2530"/><line x1="0.0" y1="200.0" x2="0.0" y2="-12.0" stroke="#1f2530" stroke-width="1.6"/><polygon points="0.0,-20.0 -4.5,-10.0 4.5,-10.0" fill="#1f2530"/><text x="232.0" y="234.0" font-size="14" text-anchor="end" fill="#1f2530"><tspan font-style="italic">x</tspan> (km)</text><text x="9.0" y="-18.0" font-size="14" text-anchor="start" fill="#1f2530"><tspan font-style="italic">y</tspan> (kr)</text><text x="40.0" y="216.0" font-size="12" text-anchor="middle" fill="#1f2530">1</text><text x="80.0" y="216.0" font-size="12" text-anchor="middle" fill="#1f2530">2</text><text x="120.0" y="216.0" font-size="12" text-anchor="middle" fill="#1f2530">3</text><text x="160.0" y="216.0" font-size="12" text-anchor="middle" fill="#1f2530">4</text><text x="200.0" y="216.0" font-size="12" text-anchor="middle" fill="#1f2530">5</text><text x="-6.0" y="164.0" font-size="12" text-anchor="end" fill="#1f2530">20</text><text x="-6.0" y="124.0" font-size="12" text-anchor="end" fill="#1f2530">40</text><text x="-6.0" y="84.0" font-size="12" text-anchor="end" fill="#1f2530">60</text><text x="-6.0" y="44.0" font-size="12" text-anchor="end" fill="#1f2530">80</text><text x="-6.0" y="4.0" font-size="12" text-anchor="end" fill="#1f2530">100</text><path d="M0.0 120.0 L200.0 20.0" fill="none" stroke="#2563c9" stroke-width="2.2" stroke-linejoin="round"/><circle cx="0.0" cy="120.0" r="3.6" fill="#2563c9"/><circle cx="40.0" cy="100.0" r="3.6" fill="#2563c9"/><circle cx="80.0" cy="80.0" r="3.6" fill="#2563c9"/><circle cx="120.0" cy="60.0" r="3.6" fill="#2563c9"/><circle cx="160.0" cy="40.0" r="3.6" fill="#2563c9"/></svg>
:::

Formeln är bäst för att räkna ut ett exakt värde. Tabellen ger en snabb
överblick, och grafen visar hur funktionen förändras.

::: exempel "Exempel 1 — Formel, tabell och graf"
hjälpmedel: utan
::: variant standard
**Att hyra en cykel kostar 50 kr i grundavgift och 20 kr per timme.<br>a) Skriv en formel för kostnaden i kronor, $y$, när $x$ är antalet timmar.<br>b) Rita grafen med hjälp av en värdetabell.**

::: handskrift
typ: ma1a-funktion
variant: standard
:::

::: textlosning
**a)** 50 betalas en gång, och 20 för varje enhet. Med $x$ som antalet timmar och $y$ som kostnaden i kronor blir formeln

$$ y = 50 + 20x $$

**Svar:** $y = 50 + 20x$

**b)** Vi sätter in några värden på $x$ i formeln. När $x = 1$ blir

$$ y = 50 + 20 \cdot 1 = 70 $$

och på samma sätt för de andra värdena:

| $x$ | $0$ | $1$ | $2$ | $3$ | $4$ |
|---|---|---|---|---|---|
| $y$ | $50$ | $70$ | $90$ | $110$ | $130$ |

Vi prickar in punkterna och drar en linje genom dem.

::: figur
<svg viewBox="-29 -34 367 375" width="498" height="509" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="Grafen till y lika med 50 plus 20 x, en rät linje genom de fem punkterna i tabellen."><line x1="0.0" y1="0.0" x2="0.0" y2="300.0" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="34.0" y1="0.0" x2="34.0" y2="300.0" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="68.0" y1="0.0" x2="68.0" y2="300.0" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="102.0" y1="0.0" x2="102.0" y2="300.0" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="136.0" y1="0.0" x2="136.0" y2="300.0" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="170.0" y1="0.0" x2="170.0" y2="300.0" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="204.0" y1="0.0" x2="204.0" y2="300.0" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="238.0" y1="0.0" x2="238.0" y2="300.0" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="272.0" y1="0.0" x2="272.0" y2="300.0" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="306.0" y1="0.0" x2="306.0" y2="300.0" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0.0" y1="300.0" x2="306.0" y2="300.0" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0.0" y1="278.6" x2="306.0" y2="278.6" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0.0" y1="257.1" x2="306.0" y2="257.1" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0.0" y1="235.7" x2="306.0" y2="235.7" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0.0" y1="214.3" x2="306.0" y2="214.3" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0.0" y1="192.9" x2="306.0" y2="192.9" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0.0" y1="171.4" x2="306.0" y2="171.4" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0.0" y1="150.0" x2="306.0" y2="150.0" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0.0" y1="128.6" x2="306.0" y2="128.6" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0.0" y1="107.1" x2="306.0" y2="107.1" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0.0" y1="85.7" x2="306.0" y2="85.7" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0.0" y1="64.3" x2="306.0" y2="64.3" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0.0" y1="42.9" x2="306.0" y2="42.9" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0.0" y1="21.4" x2="306.0" y2="21.4" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0.0" y1="0.0" x2="306.0" y2="0.0" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0.0" y1="300.0" x2="326.4" y2="300.0" stroke="#1f2530" stroke-width="1.6"/><polygon points="334.4,300.0 324.4,295.5 324.4,304.5" fill="#1f2530"/><line x1="0.0" y1="300.0" x2="0.0" y2="-12.9" stroke="#1f2530" stroke-width="1.6"/><polygon points="0.0,-20.9 -4.5,-10.9 4.5,-10.9" fill="#1f2530"/><text x="334.4" y="334.0" font-size="14" text-anchor="end" fill="#1f2530"><tspan font-style="italic">x</tspan> (h)</text><text x="9.0" y="-18.9" font-size="14" text-anchor="start" fill="#1f2530"><tspan font-style="italic">y</tspan> (kr)</text><text x="68.0" y="316.0" font-size="12" text-anchor="middle" fill="#1f2530">1</text><text x="136.0" y="316.0" font-size="12" text-anchor="middle" fill="#1f2530">2</text><text x="204.0" y="316.0" font-size="12" text-anchor="middle" fill="#1f2530">3</text><text x="272.0" y="316.0" font-size="12" text-anchor="middle" fill="#1f2530">4</text><text x="-6.0" y="261.1" font-size="12" text-anchor="end" fill="#1f2530">20</text><text x="-6.0" y="218.3" font-size="12" text-anchor="end" fill="#1f2530">40</text><text x="-6.0" y="175.4" font-size="12" text-anchor="end" fill="#1f2530">60</text><text x="-6.0" y="132.6" font-size="12" text-anchor="end" fill="#1f2530">80</text><text x="-6.0" y="89.7" font-size="12" text-anchor="end" fill="#1f2530">100</text><text x="-6.0" y="46.9" font-size="12" text-anchor="end" fill="#1f2530">120</text><text x="-6.0" y="4.0" font-size="12" text-anchor="end" fill="#1f2530">140</text><path d="M0.0 192.9 L272.0 21.4" fill="none" stroke="#2563c9" stroke-width="2.2" stroke-linejoin="round"/><circle cx="0.0" cy="192.9" r="3.6" fill="#2563c9"/><circle cx="68.0" cy="150.0" r="3.6" fill="#2563c9"/><circle cx="136.0" cy="107.1" r="3.6" fill="#2563c9"/><circle cx="204.0" cy="64.3" r="3.6" fill="#2563c9"/><circle cx="272.0" cy="21.4" r="3.6" fill="#2563c9"/></svg>
:::
:::
:::

::: variant barn
**En utflykt till ett badhus kostar 600 kr för bussen och 40 kr i entré per barn.<br>a) Skriv en formel för kostnaden i kronor, $y$, när $x$ är antalet barn.<br>b) Rita grafen med hjälp av en värdetabell.**

::: handskrift
typ: ma1a-funktion
variant: barn
:::

::: textlosning
**a)** 600 betalas en gång, och 40 för varje enhet. Med $x$ som antalet barn och $y$ som kostnaden i kronor blir formeln

$$ y = 600 + 40x $$

**Svar:** $y = 600 + 40x$

**b)** Vi sätter in några värden på $x$ i formeln. När $x = 5$ blir

$$ y = 600 + 40 \cdot 5 = 800 $$

och på samma sätt för de andra värdena:

| $x$ | $0$ | $5$ | $10$ | $15$ | $20$ |
|---|---|---|---|---|---|
| $y$ | $600$ | $800$ | $1\,000$ | $1\,200$ | $1\,400$ |

Vi prickar in punkterna och drar en linje genom dem.

::: figur
<svg viewBox="-35 -33 373 374" width="506" height="508" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="Grafen till y lika med 600 plus 40 x, en rät linje genom de fem punkterna i tabellen."><line x1="0.0" y1="0.0" x2="0.0" y2="300.0" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="34.0" y1="0.0" x2="34.0" y2="300.0" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="68.0" y1="0.0" x2="68.0" y2="300.0" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="102.0" y1="0.0" x2="102.0" y2="300.0" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="136.0" y1="0.0" x2="136.0" y2="300.0" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="170.0" y1="0.0" x2="170.0" y2="300.0" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="204.0" y1="0.0" x2="204.0" y2="300.0" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="238.0" y1="0.0" x2="238.0" y2="300.0" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="272.0" y1="0.0" x2="272.0" y2="300.0" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="306.0" y1="0.0" x2="306.0" y2="300.0" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0.0" y1="300.0" x2="306.0" y2="300.0" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0.0" y1="280.0" x2="306.0" y2="280.0" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0.0" y1="260.0" x2="306.0" y2="260.0" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0.0" y1="240.0" x2="306.0" y2="240.0" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0.0" y1="220.0" x2="306.0" y2="220.0" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0.0" y1="200.0" x2="306.0" y2="200.0" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0.0" y1="180.0" x2="306.0" y2="180.0" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0.0" y1="160.0" x2="306.0" y2="160.0" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0.0" y1="140.0" x2="306.0" y2="140.0" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0.0" y1="120.0" x2="306.0" y2="120.0" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0.0" y1="100.0" x2="306.0" y2="100.0" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0.0" y1="80.0" x2="306.0" y2="80.0" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0.0" y1="60.0" x2="306.0" y2="60.0" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0.0" y1="40.0" x2="306.0" y2="40.0" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0.0" y1="20.0" x2="306.0" y2="20.0" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0.0" y1="0.0" x2="306.0" y2="0.0" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0.0" y1="300.0" x2="326.4" y2="300.0" stroke="#1f2530" stroke-width="1.6"/><polygon points="334.4,300.0 324.4,295.5 324.4,304.5" fill="#1f2530"/><line x1="0.0" y1="300.0" x2="0.0" y2="-12.0" stroke="#1f2530" stroke-width="1.6"/><polygon points="0.0,-20.0 -4.5,-10.0 4.5,-10.0" fill="#1f2530"/><text x="334.4" y="334.0" font-size="14" text-anchor="end" fill="#1f2530"><tspan font-style="italic">x</tspan> (barn)</text><text x="9.0" y="-18.0" font-size="14" text-anchor="start" fill="#1f2530"><tspan font-style="italic">y</tspan> (kr)</text><text x="68.0" y="316.0" font-size="12" text-anchor="middle" fill="#1f2530">5</text><text x="136.0" y="316.0" font-size="12" text-anchor="middle" fill="#1f2530">10</text><text x="204.0" y="316.0" font-size="12" text-anchor="middle" fill="#1f2530">15</text><text x="272.0" y="316.0" font-size="12" text-anchor="middle" fill="#1f2530">20</text><text x="-6.0" y="264.0" font-size="12" text-anchor="end" fill="#1f2530">200</text><text x="-6.0" y="224.0" font-size="12" text-anchor="end" fill="#1f2530">400</text><text x="-6.0" y="184.0" font-size="12" text-anchor="end" fill="#1f2530">600</text><text x="-6.0" y="144.0" font-size="12" text-anchor="end" fill="#1f2530">800</text><text x="-6.0" y="104.0" font-size="12" text-anchor="end" fill="#1f2530">1000</text><text x="-6.0" y="64.0" font-size="12" text-anchor="end" fill="#1f2530">1200</text><text x="-6.0" y="24.0" font-size="12" text-anchor="end" fill="#1f2530">1400</text><path d="M0.0 180.0 L272.0 20.0" fill="none" stroke="#2563c9" stroke-width="2.2" stroke-linejoin="round"/><circle cx="0.0" cy="180.0" r="3.6" fill="#2563c9"/><circle cx="68.0" cy="140.0" r="3.6" fill="#2563c9"/><circle cx="136.0" cy="100.0" r="3.6" fill="#2563c9"/><circle cx="204.0" cy="60.0" r="3.6" fill="#2563c9"/><circle cx="272.0" cy="20.0" r="3.6" fill="#2563c9"/></svg>
:::
:::
:::

::: variant bygg
**Att hyra en byggställning kostar 1 500 kr för frakt och montering och 300 kr per dygn.<br>a) Skriv en formel för kostnaden i kronor, $y$, när $x$ är antalet dygn.<br>b) Rita grafen med hjälp av en värdetabell.**

::: handskrift
typ: ma1a-funktion
variant: bygg
:::

::: textlosning
**a)** 1 500 betalas en gång, och 300 för varje enhet. Med $x$ som antalet dygn och $y$ som kostnaden i kronor blir formeln

$$ y = 1\,500 + 300x $$

**Svar:** $y = 1\,500 + 300x$

**b)** Vi sätter in några värden på $x$ i formeln. När $x = 1$ blir

$$ y = 1\,500 + 300 \cdot 1 = 1\,800 $$

och på samma sätt för de andra värdena:

| $x$ | $0$ | $1$ | $2$ | $3$ | $4$ |
|---|---|---|---|---|---|
| $y$ | $1\,500$ | $1\,800$ | $2\,100$ | $2\,400$ | $2\,700$ |

Vi prickar in punkterna och drar en linje genom dem.

::: figur
<svg viewBox="-35 -35 373 296" width="506" height="402" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="Grafen till y lika med 1500 plus 300 x, en rät linje genom de fem punkterna i tabellen."><line x1="0.0" y1="0.0" x2="0.0" y2="220.0" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="34.0" y1="0.0" x2="34.0" y2="220.0" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="68.0" y1="0.0" x2="68.0" y2="220.0" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="102.0" y1="0.0" x2="102.0" y2="220.0" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="136.0" y1="0.0" x2="136.0" y2="220.0" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="170.0" y1="0.0" x2="170.0" y2="220.0" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="204.0" y1="0.0" x2="204.0" y2="220.0" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="238.0" y1="0.0" x2="238.0" y2="220.0" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="272.0" y1="0.0" x2="272.0" y2="220.0" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="306.0" y1="0.0" x2="306.0" y2="220.0" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0.0" y1="220.0" x2="306.0" y2="220.0" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0.0" y1="198.0" x2="306.0" y2="198.0" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0.0" y1="176.0" x2="306.0" y2="176.0" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0.0" y1="154.0" x2="306.0" y2="154.0" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0.0" y1="132.0" x2="306.0" y2="132.0" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0.0" y1="110.0" x2="306.0" y2="110.0" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0.0" y1="88.0" x2="306.0" y2="88.0" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0.0" y1="66.0" x2="306.0" y2="66.0" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0.0" y1="44.0" x2="306.0" y2="44.0" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0.0" y1="22.0" x2="306.0" y2="22.0" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0.0" y1="0.0" x2="306.0" y2="0.0" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0.0" y1="220.0" x2="326.4" y2="220.0" stroke="#1f2530" stroke-width="1.6"/><polygon points="334.4,220.0 324.4,215.5 324.4,224.5" fill="#1f2530"/><line x1="0.0" y1="220.0" x2="0.0" y2="-13.2" stroke="#1f2530" stroke-width="1.6"/><polygon points="0.0,-21.2 -4.5,-11.2 4.5,-11.2" fill="#1f2530"/><text x="334.4" y="254.0" font-size="14" text-anchor="end" fill="#1f2530"><tspan font-style="italic">x</tspan> (dygn)</text><text x="9.0" y="-19.2" font-size="14" text-anchor="start" fill="#1f2530"><tspan font-style="italic">y</tspan> (kr)</text><text x="68.0" y="236.0" font-size="12" text-anchor="middle" fill="#1f2530">1</text><text x="136.0" y="236.0" font-size="12" text-anchor="middle" fill="#1f2530">2</text><text x="204.0" y="236.0" font-size="12" text-anchor="middle" fill="#1f2530">3</text><text x="272.0" y="236.0" font-size="12" text-anchor="middle" fill="#1f2530">4</text><text x="-6.0" y="180.0" font-size="12" text-anchor="end" fill="#1f2530">600</text><text x="-6.0" y="136.0" font-size="12" text-anchor="end" fill="#1f2530">1200</text><text x="-6.0" y="92.0" font-size="12" text-anchor="end" fill="#1f2530">1800</text><text x="-6.0" y="48.0" font-size="12" text-anchor="end" fill="#1f2530">2400</text><text x="-6.0" y="4.0" font-size="12" text-anchor="end" fill="#1f2530">3000</text><path d="M0.0 110.0 L272.0 22.0" fill="none" stroke="#2563c9" stroke-width="2.2" stroke-linejoin="round"/><circle cx="0.0" cy="110.0" r="3.6" fill="#2563c9"/><circle cx="68.0" cy="88.0" r="3.6" fill="#2563c9"/><circle cx="136.0" cy="66.0" r="3.6" fill="#2563c9"/><circle cx="204.0" cy="44.0" r="3.6" fill="#2563c9"/><circle cx="272.0" cy="22.0" r="3.6" fill="#2563c9"/></svg>
:::
:::
:::

::: variant el
**En elektriker tar 600 kr i framkörningsavgift och 600 kr per timme.<br>a) Skriv en formel för kostnaden i kronor, $y$, när $x$ är antalet timmar.<br>b) Rita grafen med hjälp av en värdetabell.**

::: handskrift
typ: ma1a-funktion
variant: el
:::

::: textlosning
**a)** 600 betalas en gång, och 600 för varje enhet. Med $x$ som antalet timmar och $y$ som kostnaden i kronor blir formeln

$$ y = 600 + 600x $$

**Svar:** $y = 600 + 600x$

**b)** Vi sätter in några värden på $x$ i formeln. När $x = 1$ blir

$$ y = 600 + 600 \cdot 1 = 1\,200 $$

och på samma sätt för de andra värdena:

| $x$ | $0$ | $1$ | $2$ | $3$ | $4$ |
|---|---|---|---|---|---|
| $y$ | $600$ | $1\,200$ | $1\,800$ | $2\,400$ | $3\,000$ |

Vi prickar in punkterna och drar en linje genom dem.

::: figur
<svg viewBox="-35 -35 373 318" width="506" height="432" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="Grafen till y lika med 600 plus 600 x, en rät linje genom de fem punkterna i tabellen."><line x1="0.0" y1="0.0" x2="0.0" y2="242.0" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="34.0" y1="0.0" x2="34.0" y2="242.0" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="68.0" y1="0.0" x2="68.0" y2="242.0" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="102.0" y1="0.0" x2="102.0" y2="242.0" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="136.0" y1="0.0" x2="136.0" y2="242.0" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="170.0" y1="0.0" x2="170.0" y2="242.0" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="204.0" y1="0.0" x2="204.0" y2="242.0" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="238.0" y1="0.0" x2="238.0" y2="242.0" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="272.0" y1="0.0" x2="272.0" y2="242.0" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="306.0" y1="0.0" x2="306.0" y2="242.0" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0.0" y1="242.0" x2="306.0" y2="242.0" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0.0" y1="220.0" x2="306.0" y2="220.0" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0.0" y1="198.0" x2="306.0" y2="198.0" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0.0" y1="176.0" x2="306.0" y2="176.0" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0.0" y1="154.0" x2="306.0" y2="154.0" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0.0" y1="132.0" x2="306.0" y2="132.0" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0.0" y1="110.0" x2="306.0" y2="110.0" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0.0" y1="88.0" x2="306.0" y2="88.0" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0.0" y1="66.0" x2="306.0" y2="66.0" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0.0" y1="44.0" x2="306.0" y2="44.0" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0.0" y1="22.0" x2="306.0" y2="22.0" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0.0" y1="0.0" x2="306.0" y2="0.0" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0.0" y1="242.0" x2="326.4" y2="242.0" stroke="#1f2530" stroke-width="1.6"/><polygon points="334.4,242.0 324.4,237.5 324.4,246.5" fill="#1f2530"/><line x1="0.0" y1="242.0" x2="0.0" y2="-13.2" stroke="#1f2530" stroke-width="1.6"/><polygon points="0.0,-21.2 -4.5,-11.2 4.5,-11.2" fill="#1f2530"/><text x="334.4" y="276.0" font-size="14" text-anchor="end" fill="#1f2530"><tspan font-style="italic">x</tspan> (h)</text><text x="9.0" y="-19.2" font-size="14" text-anchor="start" fill="#1f2530"><tspan font-style="italic">y</tspan> (kr)</text><text x="68.0" y="258.0" font-size="12" text-anchor="middle" fill="#1f2530">1</text><text x="136.0" y="258.0" font-size="12" text-anchor="middle" fill="#1f2530">2</text><text x="204.0" y="258.0" font-size="12" text-anchor="middle" fill="#1f2530">3</text><text x="272.0" y="258.0" font-size="12" text-anchor="middle" fill="#1f2530">4</text><text x="-6.0" y="202.0" font-size="12" text-anchor="end" fill="#1f2530">600</text><text x="-6.0" y="158.0" font-size="12" text-anchor="end" fill="#1f2530">1200</text><text x="-6.0" y="114.0" font-size="12" text-anchor="end" fill="#1f2530">1800</text><text x="-6.0" y="70.0" font-size="12" text-anchor="end" fill="#1f2530">2400</text><text x="-6.0" y="26.0" font-size="12" text-anchor="end" fill="#1f2530">3000</text><path d="M0.0 198.0 L272.0 22.0" fill="none" stroke="#2563c9" stroke-width="2.2" stroke-linejoin="round"/><circle cx="0.0" cy="198.0" r="3.6" fill="#2563c9"/><circle cx="68.0" cy="154.0" r="3.6" fill="#2563c9"/><circle cx="136.0" cy="110.0" r="3.6" fill="#2563c9"/><circle cx="204.0" cy="66.0" r="3.6" fill="#2563c9"/><circle cx="272.0" cy="22.0" r="3.6" fill="#2563c9"/></svg>
:::
:::
:::

::: variant fordon
**Att hyra ett släp kostar 200 kr plus 3 kr per kilometer.<br>a) Skriv en formel för kostnaden i kronor, $y$, när $x$ är antalet kilometer.<br>b) Rita grafen med hjälp av en värdetabell.**

::: handskrift
typ: ma1a-funktion
variant: fordon
:::

::: textlosning
**a)** 200 betalas en gång, och 3 för varje enhet. Med $x$ som antalet kilometer och $y$ som kostnaden i kronor blir formeln

$$ y = 200 + 3x $$

**Svar:** $y = 200 + 3x$

**b)** Vi sätter in några värden på $x$ i formeln. När $x = 50$ blir

$$ y = 200 + 3 \cdot 50 = 350 $$

och på samma sätt för de andra värdena:

| $x$ | $0$ | $50$ | $100$ | $150$ | $200$ |
|---|---|---|---|---|---|
| $y$ | $200$ | $350$ | $500$ | $650$ | $800$ |

Vi prickar in punkterna och drar en linje genom dem.

::: figur
<svg viewBox="-29 -32 367 373" width="498" height="506" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="Grafen till y lika med 200 plus 3 x, en rät linje genom de fem punkterna i tabellen."><line x1="0.0" y1="0.0" x2="0.0" y2="300.0" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="34.0" y1="0.0" x2="34.0" y2="300.0" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="68.0" y1="0.0" x2="68.0" y2="300.0" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="102.0" y1="0.0" x2="102.0" y2="300.0" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="136.0" y1="0.0" x2="136.0" y2="300.0" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="170.0" y1="0.0" x2="170.0" y2="300.0" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="204.0" y1="0.0" x2="204.0" y2="300.0" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="238.0" y1="0.0" x2="238.0" y2="300.0" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="272.0" y1="0.0" x2="272.0" y2="300.0" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="306.0" y1="0.0" x2="306.0" y2="300.0" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0.0" y1="300.0" x2="306.0" y2="300.0" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0.0" y1="282.4" x2="306.0" y2="282.4" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0.0" y1="264.7" x2="306.0" y2="264.7" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0.0" y1="247.1" x2="306.0" y2="247.1" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0.0" y1="229.4" x2="306.0" y2="229.4" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0.0" y1="211.8" x2="306.0" y2="211.8" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0.0" y1="194.1" x2="306.0" y2="194.1" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0.0" y1="176.5" x2="306.0" y2="176.5" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0.0" y1="158.8" x2="306.0" y2="158.8" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0.0" y1="141.2" x2="306.0" y2="141.2" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0.0" y1="123.5" x2="306.0" y2="123.5" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0.0" y1="105.9" x2="306.0" y2="105.9" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0.0" y1="88.2" x2="306.0" y2="88.2" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0.0" y1="70.6" x2="306.0" y2="70.6" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0.0" y1="52.9" x2="306.0" y2="52.9" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0.0" y1="35.3" x2="306.0" y2="35.3" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0.0" y1="17.6" x2="306.0" y2="17.6" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0.0" y1="0.0" x2="306.0" y2="0.0" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0.0" y1="300.0" x2="326.4" y2="300.0" stroke="#1f2530" stroke-width="1.6"/><polygon points="334.4,300.0 324.4,295.5 324.4,304.5" fill="#1f2530"/><line x1="0.0" y1="300.0" x2="0.0" y2="-10.6" stroke="#1f2530" stroke-width="1.6"/><polygon points="0.0,-18.6 -4.5,-8.6 4.5,-8.6" fill="#1f2530"/><text x="334.4" y="334.0" font-size="14" text-anchor="end" fill="#1f2530"><tspan font-style="italic">x</tspan> (km)</text><text x="9.0" y="-16.6" font-size="14" text-anchor="start" fill="#1f2530"><tspan font-style="italic">y</tspan> (kr)</text><text x="68.0" y="316.0" font-size="12" text-anchor="middle" fill="#1f2530">50</text><text x="136.0" y="316.0" font-size="12" text-anchor="middle" fill="#1f2530">100</text><text x="204.0" y="316.0" font-size="12" text-anchor="middle" fill="#1f2530">150</text><text x="272.0" y="316.0" font-size="12" text-anchor="middle" fill="#1f2530">200</text><text x="-6.0" y="268.7" font-size="12" text-anchor="end" fill="#1f2530">100</text><text x="-6.0" y="233.4" font-size="12" text-anchor="end" fill="#1f2530">200</text><text x="-6.0" y="198.1" font-size="12" text-anchor="end" fill="#1f2530">300</text><text x="-6.0" y="162.8" font-size="12" text-anchor="end" fill="#1f2530">400</text><text x="-6.0" y="127.5" font-size="12" text-anchor="end" fill="#1f2530">500</text><text x="-6.0" y="92.2" font-size="12" text-anchor="end" fill="#1f2530">600</text><text x="-6.0" y="56.9" font-size="12" text-anchor="end" fill="#1f2530">700</text><text x="-6.0" y="21.6" font-size="12" text-anchor="end" fill="#1f2530">800</text><path d="M0.0 229.4 L272.0 17.6" fill="none" stroke="#2563c9" stroke-width="2.2" stroke-linejoin="round"/><circle cx="0.0" cy="229.4" r="3.6" fill="#2563c9"/><circle cx="68.0" cy="176.5" r="3.6" fill="#2563c9"/><circle cx="136.0" cy="123.5" r="3.6" fill="#2563c9"/><circle cx="204.0" cy="70.6" r="3.6" fill="#2563c9"/><circle cx="272.0" cy="17.6" r="3.6" fill="#2563c9"/></svg>
:::
:::
:::

::: variant frisor
**En färgning kostar 600 kr i grundpris och 3 kr per gram färg.<br>a) Skriv en formel för priset i kronor, $y$, när $x$ är antalet gram färg.<br>b) Rita grafen med hjälp av en värdetabell.**

::: handskrift
typ: ma1a-funktion
variant: frisor
:::

::: textlosning
**a)** 600 betalas en gång, och 3 för varje enhet. Med $x$ som antalet gram färg och $y$ som priset i kronor blir formeln

$$ y = 600 + 3x $$

**Svar:** $y = 600 + 3x$

**b)** Vi sätter in några värden på $x$ i formeln. När $x = 20$ blir

$$ y = 600 + 3 \cdot 20 = 660 $$

och på samma sätt för de andra värdena:

| $x$ | $0$ | $20$ | $40$ | $60$ | $80$ |
|---|---|---|---|---|---|
| $y$ | $600$ | $660$ | $720$ | $780$ | $840$ |

Vi prickar in punkterna och drar en linje genom dem.

::: figur
<svg viewBox="-29 -33 367 374" width="498" height="508" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="Grafen till y lika med 600 plus 3 x, en rät linje genom de fem punkterna i tabellen."><line x1="0.0" y1="0.0" x2="0.0" y2="300.0" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="34.0" y1="0.0" x2="34.0" y2="300.0" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="68.0" y1="0.0" x2="68.0" y2="300.0" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="102.0" y1="0.0" x2="102.0" y2="300.0" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="136.0" y1="0.0" x2="136.0" y2="300.0" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="170.0" y1="0.0" x2="170.0" y2="300.0" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="204.0" y1="0.0" x2="204.0" y2="300.0" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="238.0" y1="0.0" x2="238.0" y2="300.0" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="272.0" y1="0.0" x2="272.0" y2="300.0" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="306.0" y1="0.0" x2="306.0" y2="300.0" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0.0" y1="300.0" x2="306.0" y2="300.0" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0.0" y1="280.0" x2="306.0" y2="280.0" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0.0" y1="260.0" x2="306.0" y2="260.0" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0.0" y1="240.0" x2="306.0" y2="240.0" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0.0" y1="220.0" x2="306.0" y2="220.0" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0.0" y1="200.0" x2="306.0" y2="200.0" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0.0" y1="180.0" x2="306.0" y2="180.0" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0.0" y1="160.0" x2="306.0" y2="160.0" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0.0" y1="140.0" x2="306.0" y2="140.0" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0.0" y1="120.0" x2="306.0" y2="120.0" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0.0" y1="100.0" x2="306.0" y2="100.0" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0.0" y1="80.0" x2="306.0" y2="80.0" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0.0" y1="60.0" x2="306.0" y2="60.0" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0.0" y1="40.0" x2="306.0" y2="40.0" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0.0" y1="20.0" x2="306.0" y2="20.0" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0.0" y1="0.0" x2="306.0" y2="0.0" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0.0" y1="300.0" x2="326.4" y2="300.0" stroke="#1f2530" stroke-width="1.6"/><polygon points="334.4,300.0 324.4,295.5 324.4,304.5" fill="#1f2530"/><line x1="0.0" y1="300.0" x2="0.0" y2="-12.0" stroke="#1f2530" stroke-width="1.6"/><polygon points="0.0,-20.0 -4.5,-10.0 4.5,-10.0" fill="#1f2530"/><text x="334.4" y="334.0" font-size="14" text-anchor="end" fill="#1f2530"><tspan font-style="italic">x</tspan> (g)</text><text x="9.0" y="-18.0" font-size="14" text-anchor="start" fill="#1f2530"><tspan font-style="italic">y</tspan> (kr)</text><text x="68.0" y="316.0" font-size="12" text-anchor="middle" fill="#1f2530">20</text><text x="136.0" y="316.0" font-size="12" text-anchor="middle" fill="#1f2530">40</text><text x="204.0" y="316.0" font-size="12" text-anchor="middle" fill="#1f2530">60</text><text x="272.0" y="316.0" font-size="12" text-anchor="middle" fill="#1f2530">80</text><text x="-6.0" y="264.0" font-size="12" text-anchor="end" fill="#1f2530">120</text><text x="-6.0" y="224.0" font-size="12" text-anchor="end" fill="#1f2530">240</text><text x="-6.0" y="184.0" font-size="12" text-anchor="end" fill="#1f2530">360</text><text x="-6.0" y="144.0" font-size="12" text-anchor="end" fill="#1f2530">480</text><text x="-6.0" y="104.0" font-size="12" text-anchor="end" fill="#1f2530">600</text><text x="-6.0" y="64.0" font-size="12" text-anchor="end" fill="#1f2530">720</text><text x="-6.0" y="24.0" font-size="12" text-anchor="end" fill="#1f2530">840</text><path d="M0.0 100.0 L272.0 20.0" fill="none" stroke="#2563c9" stroke-width="2.2" stroke-linejoin="round"/><circle cx="0.0" cy="100.0" r="3.6" fill="#2563c9"/><circle cx="68.0" cy="80.0" r="3.6" fill="#2563c9"/><circle cx="136.0" cy="60.0" r="3.6" fill="#2563c9"/><circle cx="204.0" cy="40.0" r="3.6" fill="#2563c9"/><circle cx="272.0" cy="20.0" r="3.6" fill="#2563c9"/></svg>
:::
:::
:::

::: variant handel
**En webbutik tar 100 kr per paket i frakt och 10 kr per kilogram.<br>a) Skriv en formel för fraktkostnaden i kronor, $y$, när $x$ är paketets vikt i kilogram.<br>b) Rita grafen med hjälp av en värdetabell.**

::: handskrift
typ: ma1a-funktion
variant: handel
:::

::: textlosning
**a)** 100 betalas en gång, och 10 för varje enhet. Med $x$ som paketets vikt i kilogram och $y$ som fraktkostnaden i kronor blir formeln

$$ y = 100 + 10x $$

**Svar:** $y = 100 + 10x$

**b)** Vi sätter in några värden på $x$ i formeln. När $x = 5$ blir

$$ y = 100 + 10 \cdot 5 = 150 $$

och på samma sätt för de andra värdena:

| $x$ | $0$ | $5$ | $10$ | $15$ | $20$ |
|---|---|---|---|---|---|
| $y$ | $100$ | $150$ | $200$ | $250$ | $300$ |

Vi prickar in punkterna och drar en linje genom dem.

::: figur
<svg viewBox="-29 -35 367 362" width="498" height="491" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="Grafen till y lika med 100 plus 10 x, en rät linje genom de fem punkterna i tabellen."><line x1="0.0" y1="0.0" x2="0.0" y2="286.0" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="34.0" y1="0.0" x2="34.0" y2="286.0" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="68.0" y1="0.0" x2="68.0" y2="286.0" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="102.0" y1="0.0" x2="102.0" y2="286.0" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="136.0" y1="0.0" x2="136.0" y2="286.0" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="170.0" y1="0.0" x2="170.0" y2="286.0" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="204.0" y1="0.0" x2="204.0" y2="286.0" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="238.0" y1="0.0" x2="238.0" y2="286.0" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="272.0" y1="0.0" x2="272.0" y2="286.0" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="306.0" y1="0.0" x2="306.0" y2="286.0" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0.0" y1="286.0" x2="306.0" y2="286.0" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0.0" y1="264.0" x2="306.0" y2="264.0" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0.0" y1="242.0" x2="306.0" y2="242.0" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0.0" y1="220.0" x2="306.0" y2="220.0" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0.0" y1="198.0" x2="306.0" y2="198.0" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0.0" y1="176.0" x2="306.0" y2="176.0" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0.0" y1="154.0" x2="306.0" y2="154.0" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0.0" y1="132.0" x2="306.0" y2="132.0" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0.0" y1="110.0" x2="306.0" y2="110.0" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0.0" y1="88.0" x2="306.0" y2="88.0" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0.0" y1="66.0" x2="306.0" y2="66.0" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0.0" y1="44.0" x2="306.0" y2="44.0" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0.0" y1="22.0" x2="306.0" y2="22.0" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0.0" y1="0.0" x2="306.0" y2="0.0" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0.0" y1="286.0" x2="326.4" y2="286.0" stroke="#1f2530" stroke-width="1.6"/><polygon points="334.4,286.0 324.4,281.5 324.4,290.5" fill="#1f2530"/><line x1="0.0" y1="286.0" x2="0.0" y2="-13.2" stroke="#1f2530" stroke-width="1.6"/><polygon points="0.0,-21.2 -4.5,-11.2 4.5,-11.2" fill="#1f2530"/><text x="334.4" y="320.0" font-size="14" text-anchor="end" fill="#1f2530"><tspan font-style="italic">x</tspan> (kg)</text><text x="9.0" y="-19.2" font-size="14" text-anchor="start" fill="#1f2530"><tspan font-style="italic">y</tspan> (kr)</text><text x="68.0" y="302.0" font-size="12" text-anchor="middle" fill="#1f2530">5</text><text x="136.0" y="302.0" font-size="12" text-anchor="middle" fill="#1f2530">10</text><text x="204.0" y="302.0" font-size="12" text-anchor="middle" fill="#1f2530">15</text><text x="272.0" y="302.0" font-size="12" text-anchor="middle" fill="#1f2530">20</text><text x="-6.0" y="246.0" font-size="12" text-anchor="end" fill="#1f2530">50</text><text x="-6.0" y="202.0" font-size="12" text-anchor="end" fill="#1f2530">100</text><text x="-6.0" y="158.0" font-size="12" text-anchor="end" fill="#1f2530">150</text><text x="-6.0" y="114.0" font-size="12" text-anchor="end" fill="#1f2530">200</text><text x="-6.0" y="70.0" font-size="12" text-anchor="end" fill="#1f2530">250</text><text x="-6.0" y="26.0" font-size="12" text-anchor="end" fill="#1f2530">300</text><path d="M0.0 198.0 L272.0 22.0" fill="none" stroke="#2563c9" stroke-width="2.2" stroke-linejoin="round"/><circle cx="0.0" cy="198.0" r="3.6" fill="#2563c9"/><circle cx="68.0" cy="154.0" r="3.6" fill="#2563c9"/><circle cx="136.0" cy="110.0" r="3.6" fill="#2563c9"/><circle cx="204.0" cy="66.0" r="3.6" fill="#2563c9"/><circle cx="272.0" cy="22.0" r="3.6" fill="#2563c9"/></svg>
:::
:::
:::

::: variant hotell
**En konferens på ett hotell kostar 2 000 kr i lokalhyra och 300 kr per deltagare.<br>a) Skriv en formel för kostnaden i kronor, $y$, när $x$ är antalet deltagare.<br>b) Rita grafen med hjälp av en värdetabell.**

::: handskrift
typ: ma1a-funktion
variant: hotell
:::

::: textlosning
**a)** 2 000 betalas en gång, och 300 för varje enhet. Med $x$ som antalet deltagare och $y$ som kostnaden i kronor blir formeln

$$ y = 2\,000 + 300x $$

**Svar:** $y = 2\,000 + 300x$

**b)** Vi sätter in några värden på $x$ i formeln. När $x = 10$ blir

$$ y = 2\,000 + 300 \cdot 10 = 5\,000 $$

och på samma sätt för de andra värdena:

| $x$ | $0$ | $10$ | $20$ | $30$ | $40$ |
|---|---|---|---|---|---|
| $y$ | $2\,000$ | $5\,000$ | $8\,000$ | $11\,000$ | $14\,000$ |

Vi prickar in punkterna och drar en linje genom dem.

::: figur
<svg viewBox="-45 -33 383 374" width="520" height="508" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="Grafen till y lika med 2000 plus 300 x, en rät linje genom de fem punkterna i tabellen."><line x1="0.0" y1="0.0" x2="0.0" y2="300.0" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="34.0" y1="0.0" x2="34.0" y2="300.0" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="68.0" y1="0.0" x2="68.0" y2="300.0" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="102.0" y1="0.0" x2="102.0" y2="300.0" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="136.0" y1="0.0" x2="136.0" y2="300.0" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="170.0" y1="0.0" x2="170.0" y2="300.0" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="204.0" y1="0.0" x2="204.0" y2="300.0" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="238.0" y1="0.0" x2="238.0" y2="300.0" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="272.0" y1="0.0" x2="272.0" y2="300.0" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="306.0" y1="0.0" x2="306.0" y2="300.0" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0.0" y1="300.0" x2="306.0" y2="300.0" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0.0" y1="280.0" x2="306.0" y2="280.0" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0.0" y1="260.0" x2="306.0" y2="260.0" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0.0" y1="240.0" x2="306.0" y2="240.0" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0.0" y1="220.0" x2="306.0" y2="220.0" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0.0" y1="200.0" x2="306.0" y2="200.0" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0.0" y1="180.0" x2="306.0" y2="180.0" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0.0" y1="160.0" x2="306.0" y2="160.0" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0.0" y1="140.0" x2="306.0" y2="140.0" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0.0" y1="120.0" x2="306.0" y2="120.0" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0.0" y1="100.0" x2="306.0" y2="100.0" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0.0" y1="80.0" x2="306.0" y2="80.0" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0.0" y1="60.0" x2="306.0" y2="60.0" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0.0" y1="40.0" x2="306.0" y2="40.0" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0.0" y1="20.0" x2="306.0" y2="20.0" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0.0" y1="0.0" x2="306.0" y2="0.0" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0.0" y1="300.0" x2="326.4" y2="300.0" stroke="#1f2530" stroke-width="1.6"/><polygon points="334.4,300.0 324.4,295.5 324.4,304.5" fill="#1f2530"/><line x1="0.0" y1="300.0" x2="0.0" y2="-12.0" stroke="#1f2530" stroke-width="1.6"/><polygon points="0.0,-20.0 -4.5,-10.0 4.5,-10.0" fill="#1f2530"/><text x="334.4" y="334.0" font-size="14" text-anchor="end" fill="#1f2530"><tspan font-style="italic">x</tspan> (st)</text><text x="9.0" y="-18.0" font-size="14" text-anchor="start" fill="#1f2530"><tspan font-style="italic">y</tspan> (kr)</text><text x="68.0" y="316.0" font-size="12" text-anchor="middle" fill="#1f2530">10</text><text x="136.0" y="316.0" font-size="12" text-anchor="middle" fill="#1f2530">20</text><text x="204.0" y="316.0" font-size="12" text-anchor="middle" fill="#1f2530">30</text><text x="272.0" y="316.0" font-size="12" text-anchor="middle" fill="#1f2530">40</text><text x="-6.0" y="264.0" font-size="12" text-anchor="end" fill="#1f2530">2000</text><text x="-6.0" y="224.0" font-size="12" text-anchor="end" fill="#1f2530">4000</text><text x="-6.0" y="184.0" font-size="12" text-anchor="end" fill="#1f2530">6000</text><text x="-6.0" y="144.0" font-size="12" text-anchor="end" fill="#1f2530">8000</text><text x="-6.0" y="104.0" font-size="12" text-anchor="end" fill="#1f2530">10 000</text><text x="-6.0" y="64.0" font-size="12" text-anchor="end" fill="#1f2530">12 000</text><text x="-6.0" y="24.0" font-size="12" text-anchor="end" fill="#1f2530">14 000</text><path d="M0.0 260.0 L272.0 20.0" fill="none" stroke="#2563c9" stroke-width="2.2" stroke-linejoin="round"/><circle cx="0.0" cy="260.0" r="3.6" fill="#2563c9"/><circle cx="68.0" cy="200.0" r="3.6" fill="#2563c9"/><circle cx="136.0" cy="140.0" r="3.6" fill="#2563c9"/><circle cx="204.0" cy="80.0" r="3.6" fill="#2563c9"/><circle cx="272.0" cy="20.0" r="3.6" fill="#2563c9"/></svg>
:::
:::
:::

::: variant industri
**En order i en maskin har 30 minuters ställtid, och varje detalj tar 2 minuter.<br>a) Skriv en formel för tiden i minuter, $y$, när $x$ är antalet detaljer.<br>b) Rita grafen med hjälp av en värdetabell.**

::: handskrift
typ: ma1a-funktion
variant: industri
:::

::: textlosning
**a)** 30 betalas en gång, och 2 för varje enhet. Med $x$ som antalet detaljer och $y$ som tiden i minuter blir formeln

$$ y = 30 + 2x $$

**Svar:** $y = 30 + 2x$

**b)** Vi sätter in några värden på $x$ i formeln. När $x = 10$ blir

$$ y = 30 + 2 \cdot 10 = 50 $$

och på samma sätt för de andra värdena:

| $x$ | $0$ | $10$ | $20$ | $30$ | $40$ |
|---|---|---|---|---|---|
| $y$ | $30$ | $50$ | $70$ | $90$ | $110$ |

Vi prickar in punkterna och drar en linje genom dem.

::: figur
<svg viewBox="-29 -35 367 340" width="498" height="461" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="Grafen till y lika med 30 plus 2 x, en rät linje genom de fem punkterna i tabellen."><line x1="0.0" y1="0.0" x2="0.0" y2="264.0" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="34.0" y1="0.0" x2="34.0" y2="264.0" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="68.0" y1="0.0" x2="68.0" y2="264.0" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="102.0" y1="0.0" x2="102.0" y2="264.0" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="136.0" y1="0.0" x2="136.0" y2="264.0" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="170.0" y1="0.0" x2="170.0" y2="264.0" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="204.0" y1="0.0" x2="204.0" y2="264.0" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="238.0" y1="0.0" x2="238.0" y2="264.0" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="272.0" y1="0.0" x2="272.0" y2="264.0" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="306.0" y1="0.0" x2="306.0" y2="264.0" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0.0" y1="264.0" x2="306.0" y2="264.0" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0.0" y1="242.0" x2="306.0" y2="242.0" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0.0" y1="220.0" x2="306.0" y2="220.0" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0.0" y1="198.0" x2="306.0" y2="198.0" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0.0" y1="176.0" x2="306.0" y2="176.0" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0.0" y1="154.0" x2="306.0" y2="154.0" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0.0" y1="132.0" x2="306.0" y2="132.0" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0.0" y1="110.0" x2="306.0" y2="110.0" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0.0" y1="88.0" x2="306.0" y2="88.0" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0.0" y1="66.0" x2="306.0" y2="66.0" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0.0" y1="44.0" x2="306.0" y2="44.0" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0.0" y1="22.0" x2="306.0" y2="22.0" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0.0" y1="0.0" x2="306.0" y2="0.0" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0.0" y1="264.0" x2="326.4" y2="264.0" stroke="#1f2530" stroke-width="1.6"/><polygon points="334.4,264.0 324.4,259.5 324.4,268.5" fill="#1f2530"/><line x1="0.0" y1="264.0" x2="0.0" y2="-13.2" stroke="#1f2530" stroke-width="1.6"/><polygon points="0.0,-21.2 -4.5,-11.2 4.5,-11.2" fill="#1f2530"/><text x="334.4" y="298.0" font-size="14" text-anchor="end" fill="#1f2530"><tspan font-style="italic">x</tspan> (st)</text><text x="9.0" y="-19.2" font-size="14" text-anchor="start" fill="#1f2530"><tspan font-style="italic">y</tspan> (min)</text><text x="68.0" y="280.0" font-size="12" text-anchor="middle" fill="#1f2530">10</text><text x="136.0" y="280.0" font-size="12" text-anchor="middle" fill="#1f2530">20</text><text x="204.0" y="280.0" font-size="12" text-anchor="middle" fill="#1f2530">30</text><text x="272.0" y="280.0" font-size="12" text-anchor="middle" fill="#1f2530">40</text><text x="-6.0" y="224.0" font-size="12" text-anchor="end" fill="#1f2530">20</text><text x="-6.0" y="180.0" font-size="12" text-anchor="end" fill="#1f2530">40</text><text x="-6.0" y="136.0" font-size="12" text-anchor="end" fill="#1f2530">60</text><text x="-6.0" y="92.0" font-size="12" text-anchor="end" fill="#1f2530">80</text><text x="-6.0" y="48.0" font-size="12" text-anchor="end" fill="#1f2530">100</text><text x="-6.0" y="4.0" font-size="12" text-anchor="end" fill="#1f2530">120</text><path d="M0.0 198.0 L272.0 22.0" fill="none" stroke="#2563c9" stroke-width="2.2" stroke-linejoin="round"/><circle cx="0.0" cy="198.0" r="3.6" fill="#2563c9"/><circle cx="68.0" cy="154.0" r="3.6" fill="#2563c9"/><circle cx="136.0" cy="110.0" r="3.6" fill="#2563c9"/><circle cx="204.0" cy="66.0" r="3.6" fill="#2563c9"/><circle cx="272.0" cy="22.0" r="3.6" fill="#2563c9"/></svg>
:::
:::
:::

::: variant natur
**Att hyra en traktor med förare kostar 400 kr för framkörningen och 800 kr per timme.<br>a) Skriv en formel för kostnaden i kronor, $y$, när $x$ är antalet timmar.<br>b) Rita grafen med hjälp av en värdetabell.**

::: handskrift
typ: ma1a-funktion
variant: natur
:::

::: textlosning
**a)** 400 betalas en gång, och 800 för varje enhet. Med $x$ som antalet timmar och $y$ som kostnaden i kronor blir formeln

$$ y = 400 + 800x $$

**Svar:** $y = 400 + 800x$

**b)** Vi sätter in några värden på $x$ i formeln. När $x = 1$ blir

$$ y = 400 + 800 \cdot 1 = 1\,200 $$

och på samma sätt för de andra värdena:

| $x$ | $0$ | $1$ | $2$ | $3$ | $4$ |
|---|---|---|---|---|---|
| $y$ | $400$ | $1\,200$ | $2\,000$ | $2\,800$ | $3\,600$ |

Vi prickar in punkterna och drar en linje genom dem.

::: figur
<svg viewBox="-35 -35 373 296" width="506" height="402" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="Grafen till y lika med 400 plus 800 x, en rät linje genom de fem punkterna i tabellen."><line x1="0.0" y1="0.0" x2="0.0" y2="220.0" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="34.0" y1="0.0" x2="34.0" y2="220.0" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="68.0" y1="0.0" x2="68.0" y2="220.0" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="102.0" y1="0.0" x2="102.0" y2="220.0" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="136.0" y1="0.0" x2="136.0" y2="220.0" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="170.0" y1="0.0" x2="170.0" y2="220.0" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="204.0" y1="0.0" x2="204.0" y2="220.0" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="238.0" y1="0.0" x2="238.0" y2="220.0" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="272.0" y1="0.0" x2="272.0" y2="220.0" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="306.0" y1="0.0" x2="306.0" y2="220.0" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0.0" y1="220.0" x2="306.0" y2="220.0" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0.0" y1="198.0" x2="306.0" y2="198.0" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0.0" y1="176.0" x2="306.0" y2="176.0" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0.0" y1="154.0" x2="306.0" y2="154.0" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0.0" y1="132.0" x2="306.0" y2="132.0" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0.0" y1="110.0" x2="306.0" y2="110.0" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0.0" y1="88.0" x2="306.0" y2="88.0" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0.0" y1="66.0" x2="306.0" y2="66.0" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0.0" y1="44.0" x2="306.0" y2="44.0" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0.0" y1="22.0" x2="306.0" y2="22.0" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0.0" y1="0.0" x2="306.0" y2="0.0" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0.0" y1="220.0" x2="326.4" y2="220.0" stroke="#1f2530" stroke-width="1.6"/><polygon points="334.4,220.0 324.4,215.5 324.4,224.5" fill="#1f2530"/><line x1="0.0" y1="220.0" x2="0.0" y2="-13.2" stroke="#1f2530" stroke-width="1.6"/><polygon points="0.0,-21.2 -4.5,-11.2 4.5,-11.2" fill="#1f2530"/><text x="334.4" y="254.0" font-size="14" text-anchor="end" fill="#1f2530"><tspan font-style="italic">x</tspan> (h)</text><text x="9.0" y="-19.2" font-size="14" text-anchor="start" fill="#1f2530"><tspan font-style="italic">y</tspan> (kr)</text><text x="68.0" y="236.0" font-size="12" text-anchor="middle" fill="#1f2530">1</text><text x="136.0" y="236.0" font-size="12" text-anchor="middle" fill="#1f2530">2</text><text x="204.0" y="236.0" font-size="12" text-anchor="middle" fill="#1f2530">3</text><text x="272.0" y="236.0" font-size="12" text-anchor="middle" fill="#1f2530">4</text><text x="-6.0" y="180.0" font-size="12" text-anchor="end" fill="#1f2530">800</text><text x="-6.0" y="136.0" font-size="12" text-anchor="end" fill="#1f2530">1600</text><text x="-6.0" y="92.0" font-size="12" text-anchor="end" fill="#1f2530">2400</text><text x="-6.0" y="48.0" font-size="12" text-anchor="end" fill="#1f2530">3200</text><text x="-6.0" y="4.0" font-size="12" text-anchor="end" fill="#1f2530">4000</text><path d="M0.0 198.0 L272.0 22.0" fill="none" stroke="#2563c9" stroke-width="2.2" stroke-linejoin="round"/><circle cx="0.0" cy="198.0" r="3.6" fill="#2563c9"/><circle cx="68.0" cy="154.0" r="3.6" fill="#2563c9"/><circle cx="136.0" cy="110.0" r="3.6" fill="#2563c9"/><circle cx="204.0" cy="66.0" r="3.6" fill="#2563c9"/><circle cx="272.0" cy="22.0" r="3.6" fill="#2563c9"/></svg>
:::
:::
:::

::: variant restaurang
**En cateringfirma tar 1 000 kr för leverans och 150 kr per gäst.<br>a) Skriv en formel för kostnaden i kronor, $y$, när $x$ är antalet gäster.<br>b) Rita grafen med hjälp av en värdetabell.**

::: handskrift
typ: ma1a-funktion
variant: restaurang
:::

::: textlosning
**a)** 1 000 betalas en gång, och 150 för varje enhet. Med $x$ som antalet gäster och $y$ som kostnaden i kronor blir formeln

$$ y = 1\,000 + 150x $$

**Svar:** $y = 1\,000 + 150x$

**b)** Vi sätter in några värden på $x$ i formeln. När $x = 10$ blir

$$ y = 1\,000 + 150 \cdot 10 = 2\,500 $$

och på samma sätt för de andra värdena:

| $x$ | $0$ | $10$ | $20$ | $30$ | $40$ |
|---|---|---|---|---|---|
| $y$ | $1\,000$ | $2\,500$ | $4\,000$ | $5\,500$ | $7\,000$ |

Vi prickar in punkterna och drar en linje genom dem.

::: figur
<svg viewBox="-35 -33 373 374" width="506" height="508" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="Grafen till y lika med 1000 plus 150 x, en rät linje genom de fem punkterna i tabellen."><line x1="0.0" y1="0.0" x2="0.0" y2="300.0" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="34.0" y1="0.0" x2="34.0" y2="300.0" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="68.0" y1="0.0" x2="68.0" y2="300.0" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="102.0" y1="0.0" x2="102.0" y2="300.0" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="136.0" y1="0.0" x2="136.0" y2="300.0" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="170.0" y1="0.0" x2="170.0" y2="300.0" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="204.0" y1="0.0" x2="204.0" y2="300.0" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="238.0" y1="0.0" x2="238.0" y2="300.0" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="272.0" y1="0.0" x2="272.0" y2="300.0" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="306.0" y1="0.0" x2="306.0" y2="300.0" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0.0" y1="300.0" x2="306.0" y2="300.0" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0.0" y1="280.0" x2="306.0" y2="280.0" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0.0" y1="260.0" x2="306.0" y2="260.0" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0.0" y1="240.0" x2="306.0" y2="240.0" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0.0" y1="220.0" x2="306.0" y2="220.0" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0.0" y1="200.0" x2="306.0" y2="200.0" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0.0" y1="180.0" x2="306.0" y2="180.0" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0.0" y1="160.0" x2="306.0" y2="160.0" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0.0" y1="140.0" x2="306.0" y2="140.0" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0.0" y1="120.0" x2="306.0" y2="120.0" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0.0" y1="100.0" x2="306.0" y2="100.0" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0.0" y1="80.0" x2="306.0" y2="80.0" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0.0" y1="60.0" x2="306.0" y2="60.0" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0.0" y1="40.0" x2="306.0" y2="40.0" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0.0" y1="20.0" x2="306.0" y2="20.0" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0.0" y1="0.0" x2="306.0" y2="0.0" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0.0" y1="300.0" x2="326.4" y2="300.0" stroke="#1f2530" stroke-width="1.6"/><polygon points="334.4,300.0 324.4,295.5 324.4,304.5" fill="#1f2530"/><line x1="0.0" y1="300.0" x2="0.0" y2="-12.0" stroke="#1f2530" stroke-width="1.6"/><polygon points="0.0,-20.0 -4.5,-10.0 4.5,-10.0" fill="#1f2530"/><text x="334.4" y="334.0" font-size="14" text-anchor="end" fill="#1f2530"><tspan font-style="italic">x</tspan> (st)</text><text x="9.0" y="-18.0" font-size="14" text-anchor="start" fill="#1f2530"><tspan font-style="italic">y</tspan> (kr)</text><text x="68.0" y="316.0" font-size="12" text-anchor="middle" fill="#1f2530">10</text><text x="136.0" y="316.0" font-size="12" text-anchor="middle" fill="#1f2530">20</text><text x="204.0" y="316.0" font-size="12" text-anchor="middle" fill="#1f2530">30</text><text x="272.0" y="316.0" font-size="12" text-anchor="middle" fill="#1f2530">40</text><text x="-6.0" y="264.0" font-size="12" text-anchor="end" fill="#1f2530">1000</text><text x="-6.0" y="224.0" font-size="12" text-anchor="end" fill="#1f2530">2000</text><text x="-6.0" y="184.0" font-size="12" text-anchor="end" fill="#1f2530">3000</text><text x="-6.0" y="144.0" font-size="12" text-anchor="end" fill="#1f2530">4000</text><text x="-6.0" y="104.0" font-size="12" text-anchor="end" fill="#1f2530">5000</text><text x="-6.0" y="64.0" font-size="12" text-anchor="end" fill="#1f2530">6000</text><text x="-6.0" y="24.0" font-size="12" text-anchor="end" fill="#1f2530">7000</text><path d="M0.0 260.0 L272.0 20.0" fill="none" stroke="#2563c9" stroke-width="2.2" stroke-linejoin="round"/><circle cx="0.0" cy="260.0" r="3.6" fill="#2563c9"/><circle cx="68.0" cy="200.0" r="3.6" fill="#2563c9"/><circle cx="136.0" cy="140.0" r="3.6" fill="#2563c9"/><circle cx="204.0" cy="80.0" r="3.6" fill="#2563c9"/><circle cx="272.0" cy="20.0" r="3.6" fill="#2563c9"/></svg>
:::
:::
:::

::: variant vvs
**En rörmokare tar 500 kr i framkörningsavgift och 750 kr per timme.<br>a) Skriv en formel för kostnaden i kronor, $y$, när $x$ är antalet timmar.<br>b) Rita grafen med hjälp av en värdetabell.**

::: handskrift
typ: ma1a-funktion
variant: vvs
:::

::: textlosning
**a)** 500 betalas en gång, och 750 för varje enhet. Med $x$ som antalet timmar och $y$ som kostnaden i kronor blir formeln

$$ y = 500 + 750x $$

**Svar:** $y = 500 + 750x$

**b)** Vi sätter in några värden på $x$ i formeln. När $x = 1$ blir

$$ y = 500 + 750 \cdot 1 = 1\,250 $$

och på samma sätt för de andra värdena:

| $x$ | $0$ | $1$ | $2$ | $3$ | $4$ |
|---|---|---|---|---|---|
| $y$ | $500$ | $1\,250$ | $2\,000$ | $2\,750$ | $3\,500$ |

Vi prickar in punkterna och drar en linje genom dem.

::: figur
<svg viewBox="-35 -33 373 374" width="506" height="508" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="Grafen till y lika med 500 plus 750 x, en rät linje genom de fem punkterna i tabellen."><line x1="0.0" y1="0.0" x2="0.0" y2="300.0" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="34.0" y1="0.0" x2="34.0" y2="300.0" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="68.0" y1="0.0" x2="68.0" y2="300.0" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="102.0" y1="0.0" x2="102.0" y2="300.0" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="136.0" y1="0.0" x2="136.0" y2="300.0" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="170.0" y1="0.0" x2="170.0" y2="300.0" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="204.0" y1="0.0" x2="204.0" y2="300.0" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="238.0" y1="0.0" x2="238.0" y2="300.0" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="272.0" y1="0.0" x2="272.0" y2="300.0" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="306.0" y1="0.0" x2="306.0" y2="300.0" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0.0" y1="300.0" x2="306.0" y2="300.0" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0.0" y1="280.0" x2="306.0" y2="280.0" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0.0" y1="260.0" x2="306.0" y2="260.0" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0.0" y1="240.0" x2="306.0" y2="240.0" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0.0" y1="220.0" x2="306.0" y2="220.0" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0.0" y1="200.0" x2="306.0" y2="200.0" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0.0" y1="180.0" x2="306.0" y2="180.0" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0.0" y1="160.0" x2="306.0" y2="160.0" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0.0" y1="140.0" x2="306.0" y2="140.0" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0.0" y1="120.0" x2="306.0" y2="120.0" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0.0" y1="100.0" x2="306.0" y2="100.0" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0.0" y1="80.0" x2="306.0" y2="80.0" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0.0" y1="60.0" x2="306.0" y2="60.0" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0.0" y1="40.0" x2="306.0" y2="40.0" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0.0" y1="20.0" x2="306.0" y2="20.0" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0.0" y1="0.0" x2="306.0" y2="0.0" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0.0" y1="300.0" x2="326.4" y2="300.0" stroke="#1f2530" stroke-width="1.6"/><polygon points="334.4,300.0 324.4,295.5 324.4,304.5" fill="#1f2530"/><line x1="0.0" y1="300.0" x2="0.0" y2="-12.0" stroke="#1f2530" stroke-width="1.6"/><polygon points="0.0,-20.0 -4.5,-10.0 4.5,-10.0" fill="#1f2530"/><text x="334.4" y="334.0" font-size="14" text-anchor="end" fill="#1f2530"><tspan font-style="italic">x</tspan> (h)</text><text x="9.0" y="-18.0" font-size="14" text-anchor="start" fill="#1f2530"><tspan font-style="italic">y</tspan> (kr)</text><text x="68.0" y="316.0" font-size="12" text-anchor="middle" fill="#1f2530">1</text><text x="136.0" y="316.0" font-size="12" text-anchor="middle" fill="#1f2530">2</text><text x="204.0" y="316.0" font-size="12" text-anchor="middle" fill="#1f2530">3</text><text x="272.0" y="316.0" font-size="12" text-anchor="middle" fill="#1f2530">4</text><text x="-6.0" y="264.0" font-size="12" text-anchor="end" fill="#1f2530">500</text><text x="-6.0" y="224.0" font-size="12" text-anchor="end" fill="#1f2530">1000</text><text x="-6.0" y="184.0" font-size="12" text-anchor="end" fill="#1f2530">1500</text><text x="-6.0" y="144.0" font-size="12" text-anchor="end" fill="#1f2530">2000</text><text x="-6.0" y="104.0" font-size="12" text-anchor="end" fill="#1f2530">2500</text><text x="-6.0" y="64.0" font-size="12" text-anchor="end" fill="#1f2530">3000</text><text x="-6.0" y="24.0" font-size="12" text-anchor="end" fill="#1f2530">3500</text><path d="M0.0 260.0 L272.0 20.0" fill="none" stroke="#2563c9" stroke-width="2.2" stroke-linejoin="round"/><circle cx="0.0" cy="260.0" r="3.6" fill="#2563c9"/><circle cx="68.0" cy="200.0" r="3.6" fill="#2563c9"/><circle cx="136.0" cy="140.0" r="3.6" fill="#2563c9"/><circle cx="204.0" cy="80.0" r="3.6" fill="#2563c9"/><circle cx="272.0" cy="20.0" r="3.6" fill="#2563c9"/></svg>
:::
:::
:::

::: variant vard
**En patient har fått 250 ml vätska. Nu får hon dropp med 100 ml per timme.<br>a) Skriv en formel för den vätska hon har fått i ml, $y$, när $x$ är antalet timmar från nu.<br>b) Rita grafen med hjälp av en värdetabell.**

::: handskrift
typ: ma1a-funktion
variant: vard
:::

::: textlosning
**a)** 250 betalas en gång, och 100 för varje enhet. Med $x$ som antalet timmar från nu och $y$ som den vätska hon har fått i ml blir formeln

$$ y = 250 + 100x $$

**Svar:** $y = 250 + 100x$

**b)** Vi sätter in några värden på $x$ i formeln. När $x = 1$ blir

$$ y = 250 + 100 \cdot 1 = 350 $$

och på samma sätt för de andra värdena:

| $x$ | $0$ | $1$ | $2$ | $3$ | $4$ |
|---|---|---|---|---|---|
| $y$ | $250$ | $350$ | $450$ | $550$ | $650$ |

Vi prickar in punkterna och drar en linje genom dem.

::: figur
<svg viewBox="-29 -34 367 375" width="498" height="509" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="Grafen till y lika med 250 plus 100 x, en rät linje genom de fem punkterna i tabellen."><line x1="0.0" y1="0.0" x2="0.0" y2="300.0" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="34.0" y1="0.0" x2="34.0" y2="300.0" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="68.0" y1="0.0" x2="68.0" y2="300.0" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="102.0" y1="0.0" x2="102.0" y2="300.0" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="136.0" y1="0.0" x2="136.0" y2="300.0" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="170.0" y1="0.0" x2="170.0" y2="300.0" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="204.0" y1="0.0" x2="204.0" y2="300.0" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="238.0" y1="0.0" x2="238.0" y2="300.0" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="272.0" y1="0.0" x2="272.0" y2="300.0" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="306.0" y1="0.0" x2="306.0" y2="300.0" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0.0" y1="300.0" x2="306.0" y2="300.0" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0.0" y1="278.6" x2="306.0" y2="278.6" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0.0" y1="257.1" x2="306.0" y2="257.1" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0.0" y1="235.7" x2="306.0" y2="235.7" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0.0" y1="214.3" x2="306.0" y2="214.3" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0.0" y1="192.9" x2="306.0" y2="192.9" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0.0" y1="171.4" x2="306.0" y2="171.4" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0.0" y1="150.0" x2="306.0" y2="150.0" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0.0" y1="128.6" x2="306.0" y2="128.6" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0.0" y1="107.1" x2="306.0" y2="107.1" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0.0" y1="85.7" x2="306.0" y2="85.7" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0.0" y1="64.3" x2="306.0" y2="64.3" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0.0" y1="42.9" x2="306.0" y2="42.9" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0.0" y1="21.4" x2="306.0" y2="21.4" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0.0" y1="0.0" x2="306.0" y2="0.0" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0.0" y1="300.0" x2="326.4" y2="300.0" stroke="#1f2530" stroke-width="1.6"/><polygon points="334.4,300.0 324.4,295.5 324.4,304.5" fill="#1f2530"/><line x1="0.0" y1="300.0" x2="0.0" y2="-12.9" stroke="#1f2530" stroke-width="1.6"/><polygon points="0.0,-20.9 -4.5,-10.9 4.5,-10.9" fill="#1f2530"/><text x="334.4" y="334.0" font-size="14" text-anchor="end" fill="#1f2530"><tspan font-style="italic">x</tspan> (h)</text><text x="9.0" y="-18.9" font-size="14" text-anchor="start" fill="#1f2530"><tspan font-style="italic">y</tspan> (ml)</text><text x="68.0" y="316.0" font-size="12" text-anchor="middle" fill="#1f2530">1</text><text x="136.0" y="316.0" font-size="12" text-anchor="middle" fill="#1f2530">2</text><text x="204.0" y="316.0" font-size="12" text-anchor="middle" fill="#1f2530">3</text><text x="272.0" y="316.0" font-size="12" text-anchor="middle" fill="#1f2530">4</text><text x="-6.0" y="261.1" font-size="12" text-anchor="end" fill="#1f2530">100</text><text x="-6.0" y="218.3" font-size="12" text-anchor="end" fill="#1f2530">200</text><text x="-6.0" y="175.4" font-size="12" text-anchor="end" fill="#1f2530">300</text><text x="-6.0" y="132.6" font-size="12" text-anchor="end" fill="#1f2530">400</text><text x="-6.0" y="89.7" font-size="12" text-anchor="end" fill="#1f2530">500</text><text x="-6.0" y="46.9" font-size="12" text-anchor="end" fill="#1f2530">600</text><text x="-6.0" y="4.0" font-size="12" text-anchor="end" fill="#1f2530">700</text><path d="M0.0 192.9 L272.0 21.4" fill="none" stroke="#2563c9" stroke-width="2.2" stroke-linejoin="round"/><circle cx="0.0" cy="192.9" r="3.6" fill="#2563c9"/><circle cx="68.0" cy="150.0" r="3.6" fill="#2563c9"/><circle cx="136.0" cy="107.1" r="3.6" fill="#2563c9"/><circle cx="204.0" cy="64.3" r="3.6" fill="#2563c9"/><circle cx="272.0" cy="21.4" r="3.6" fill="#2563c9"/></svg>
:::
:::
:::
:::

## Är det en funktion?

::: exempel "Exempel 2 — Är y en funktion av x?"
hjälpmedel: utan
**Avgör om $y$ är en funktion av $x$ i tabell a och i tabell b.**

**Tabell a**

| $x$ | $1$ | $2$ | $2$ | $3$ |
|---|---|---|---|---|
| $y$ | $4$ | $5$ | $7$ | $8$ |

**Tabell b**

| $x$ | $1$ | $2$ | $3$ | $4$ |
|---|---|---|---|---|
| $y$ | $5$ | $5$ | $6$ | $6$ |

::: handskrift
typ: ma1a-arfunktion
:::

::: textlosning
**a)** När $x = 2$ står det två olika värden på $y$, både 5 och 7. Samma $x$ ger alltså två olika $y$.

**Svar:** Nej, $y$ är inte en funktion av $x$.

**b)** Varje $x$ står bara en gång och ger ett enda $y$. Att $x = 1$ och $x = 2$ ger samma $y$ gör ingenting.

**Svar:** Ja, $y$ är en funktion av $x$.
:::
:::

## Från tabell till graf

En funktion behöver inte vara en rät linje. Mätvärden prickas in och binds
ihop, och sedan kan man beskriva med ord vad grafen visar.

::: exempel "Exempel 3 — Temperaturen under en dag"
hjälpmedel: utan
**Tabellen visar temperaturen $T$ °C vid olika klockslag en vårdag.<br>a) Rita grafen.<br>b) Beskriv med ord hur temperaturen ändras under dagen.**

| Klockan | $6$ | $9$ | $12$ | $15$ | $18$ |
|---|---|---|---|---|---|
| $T$ (°C) | $4$ | $10$ | $16$ | $14$ | $8$ |

::: handskrift
typ: ma1a-temptabell
:::

::: textlosning
**a)** Klockslaget sätts på den vågräta axeln och temperaturen på den lodräta. Vi prickar in de fem punkterna och binder ihop dem med raka linjer.

::: figur
<svg viewBox="-22 -33 361 254" width="490" height="345" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="Temperaturen T mot klockslaget: punkterna klockan 6 och 4 grader, 9 och 10, 12 och 16, 15 och 14 samt 18 och 8, förbundna med raka linjer."><line x1="0.0" y1="0.0" x2="0.0" y2="180.0" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="26.0" y1="0.0" x2="26.0" y2="180.0" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="52.0" y1="0.0" x2="52.0" y2="180.0" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="78.0" y1="0.0" x2="78.0" y2="180.0" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="104.0" y1="0.0" x2="104.0" y2="180.0" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="130.0" y1="0.0" x2="130.0" y2="180.0" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="156.0" y1="0.0" x2="156.0" y2="180.0" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="182.0" y1="0.0" x2="182.0" y2="180.0" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="208.0" y1="0.0" x2="208.0" y2="180.0" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="234.0" y1="0.0" x2="234.0" y2="180.0" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="260.0" y1="0.0" x2="260.0" y2="180.0" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="286.0" y1="0.0" x2="286.0" y2="180.0" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="312.0" y1="0.0" x2="312.0" y2="180.0" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0.0" y1="180.0" x2="312.0" y2="180.0" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0.0" y1="160.0" x2="312.0" y2="160.0" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0.0" y1="140.0" x2="312.0" y2="140.0" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0.0" y1="120.0" x2="312.0" y2="120.0" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0.0" y1="100.0" x2="312.0" y2="100.0" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0.0" y1="80.0" x2="312.0" y2="80.0" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0.0" y1="60.0" x2="312.0" y2="60.0" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0.0" y1="40.0" x2="312.0" y2="40.0" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0.0" y1="20.0" x2="312.0" y2="20.0" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0.0" y1="0.0" x2="312.0" y2="0.0" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0.0" y1="180.0" x2="327.6" y2="180.0" stroke="#1f2530" stroke-width="1.6"/><polygon points="335.6,180.0 325.6,175.5 325.6,184.5" fill="#1f2530"/><line x1="0.0" y1="180.0" x2="0.0" y2="-12.0" stroke="#1f2530" stroke-width="1.6"/><polygon points="0.0,-20.0 -4.5,-10.0 4.5,-10.0" fill="#1f2530"/><text x="335.6" y="214.0" font-size="14" text-anchor="end" fill="#1f2530">Klockan</text><text x="9.0" y="-18.0" font-size="14" text-anchor="start" fill="#1f2530"><tspan font-style="italic">T</tspan> (°C)</text><text x="52.0" y="196.0" font-size="12" text-anchor="middle" fill="#1f2530">3</text><text x="104.0" y="196.0" font-size="12" text-anchor="middle" fill="#1f2530">6</text><text x="156.0" y="196.0" font-size="12" text-anchor="middle" fill="#1f2530">9</text><text x="208.0" y="196.0" font-size="12" text-anchor="middle" fill="#1f2530">12</text><text x="260.0" y="196.0" font-size="12" text-anchor="middle" fill="#1f2530">15</text><text x="312.0" y="196.0" font-size="12" text-anchor="middle" fill="#1f2530">18</text><text x="-6.0" y="164.0" font-size="12" text-anchor="end" fill="#1f2530">2</text><text x="-6.0" y="144.0" font-size="12" text-anchor="end" fill="#1f2530">4</text><text x="-6.0" y="124.0" font-size="12" text-anchor="end" fill="#1f2530">6</text><text x="-6.0" y="104.0" font-size="12" text-anchor="end" fill="#1f2530">8</text><text x="-6.0" y="84.0" font-size="12" text-anchor="end" fill="#1f2530">10</text><text x="-6.0" y="64.0" font-size="12" text-anchor="end" fill="#1f2530">12</text><text x="-6.0" y="44.0" font-size="12" text-anchor="end" fill="#1f2530">14</text><text x="-6.0" y="24.0" font-size="12" text-anchor="end" fill="#1f2530">16</text><text x="-6.0" y="4.0" font-size="12" text-anchor="end" fill="#1f2530">18</text><path d="M104.0 140.0 L156.0 80.0 L208.0 20.0 L260.0 40.0 L312.0 100.0" fill="none" stroke="#2563c9" stroke-width="2.2" stroke-linejoin="round"/><circle cx="104.0" cy="140.0" r="3.6" fill="#2563c9"/><circle cx="156.0" cy="80.0" r="3.6" fill="#2563c9"/><circle cx="208.0" cy="20.0" r="3.6" fill="#2563c9"/><circle cx="260.0" cy="40.0" r="3.6" fill="#2563c9"/><circle cx="312.0" cy="100.0" r="3.6" fill="#2563c9"/></svg>
:::

**b)** Grafen stiger fram till klockan 12 och sjunker sedan.

**Svar:** Temperaturen stiger från 4 °C klockan 6 till 16 °C klockan 12. Sedan sjunker den till 8 °C klockan 18.
:::
:::

::: sammanfattning "Sammanfattning"
::: sampunkt "Funktion"
- Varje $x$ ger exakt ett $y$.
- $x$ är oberoende, $y$ är beroende.
- Olika $x$ får ge samma $y$.
:::

::: sampunkt "Med ord och formel"
- Ord: 40 kr i startavgift och 10 kr per km.
- Formel: $y = 40 + 10x$.
:::

::: sampunkt "Med tabell"
- Sätt in några värden på $x$ i formeln.
- $x = 2$ ger $y = 40 + 10 \cdot 2 = 60$.
:::

::: sampunkt "Med graf"
- Pricka in punkterna från tabellen.
- Dra en linje genom dem.
- Grafen visar hur funktionen förändras.
:::
:::
