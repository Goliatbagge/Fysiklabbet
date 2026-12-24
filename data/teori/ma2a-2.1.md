---
id: ma2a-2.1
title: Linjära samband i arbetslivet
course: Matematik nivå 2a
chapter: Räta linjer och ekvationssystem
chapterNumber: 2
section: '2.1'
---

# Linjära samband i arbetslivet

Vilken av två firmor är billigast? Det beror ofta på hur mycket man köper. I det här
avsnittet repeterar vi fasta och rörliga kostnader från nivå 1a. Sedan lär du dig tre nya
saker: att använda en tabell där $x$ ökar med mer än 1, att läsa av en graf där axlarna har
olika skala och att jämföra två erbjudanden.

## Fast del och rörlig del

En glasmästare tar 500 kr för att komma ut till kunden och 400 kr per timme. De 500 kronorna
är den **fasta** delen, som är lika stor hur lång tid jobbet än tar. Den **rörliga** delen är
400 kr gånger antalet timmar. För $x$ timmar är kostnaden $y$ kr, där

$$
y = 400x + 500
$$

Ett sådant samband kallas **linjärt**, eftersom grafen är en rät linje.

::: formel "Linjärt samband"
$$
y = kx + m
$$

- $k$ är **lutningen**, alltså ändringen i $y$ när $x$ ökar med 1. I en kostnad är det priset för en timme, en meter eller en sak.
- $m$ är **startvärdet**, alltså $y$ när $x = 0$. I en kostnad är det den fasta delen.
:::

När något minskar är $k$ negativt. En tank med 1 000 liter vatten töms med 50 liter per
minut. Efter $x$ minuter finns det $y = 1\,000 - 50x$ liter kvar.

## Från tabell till formel

I tabellen ökar $x$ med 2 varje gång, och $y$ ökar med 30 varje gång:

::: figur
<svg viewBox="0 -2 280 146" width="333" height="174" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="En värdetabell. x är 0, 2, 4 och 6 och ökar med 2 varje gång. y är 50, 80, 110 och 140 och ökar med 30 varje gång."><rect x="4" y="34" width="272" height="72" fill="#fffdf8" stroke="#1f2530" stroke-width="1.4"/><line x1="4" y1="70" x2="276" y2="70" stroke="#1f2530" stroke-width="1"/><line x1="38" y1="34" x2="38" y2="106" stroke="#1f2530" stroke-width="1"/><text x="21" y="57" font-size="16" text-anchor="middle" fill="#1f2530"><tspan font-style="italic">x</tspan></text><text x="21" y="93" font-size="16" text-anchor="middle" fill="#1f2530"><tspan font-style="italic">y</tspan></text><text x="65" y="58" font-size="16" text-anchor="middle" fill="#1f2530">0</text><text x="65" y="94" font-size="16" text-anchor="middle" fill="#1f2530">50</text><text x="124" y="58" font-size="16" text-anchor="middle" fill="#1f2530">2</text><text x="124" y="94" font-size="16" text-anchor="middle" fill="#1f2530">80</text><text x="183" y="58" font-size="16" text-anchor="middle" fill="#1f2530">4</text><text x="183" y="94" font-size="16" text-anchor="middle" fill="#1f2530">110</text><text x="242" y="58" font-size="16" text-anchor="middle" fill="#1f2530">6</text><text x="242" y="94" font-size="16" text-anchor="middle" fill="#1f2530">140</text><path d="M72 30 Q94.5 12 117 30" fill="none" stroke="#1f5fa8" stroke-width="1.8"/><polygon points="118,32 109,27.5 114.5,22" fill="#1f5fa8"/><text x="94.5" y="13" font-size="14" text-anchor="middle" fill="#1f5fa8">+2</text><path d="M72 110 Q94.5 128 117 110" fill="none" stroke="#b8480f" stroke-width="1.8"/><polygon points="118,108 109,112.5 114.5,118" fill="#b8480f"/><text x="94.5" y="138" font-size="14" text-anchor="middle" fill="#b8480f">+30</text><path d="M131 30 Q153.5 12 176 30" fill="none" stroke="#1f5fa8" stroke-width="1.8"/><polygon points="177,32 168,27.5 173.5,22" fill="#1f5fa8"/><text x="153.5" y="13" font-size="14" text-anchor="middle" fill="#1f5fa8">+2</text><path d="M131 110 Q153.5 128 176 110" fill="none" stroke="#b8480f" stroke-width="1.8"/><polygon points="177,108 168,112.5 173.5,118" fill="#b8480f"/><text x="153.5" y="138" font-size="14" text-anchor="middle" fill="#b8480f">+30</text><path d="M190 30 Q212.5 12 235 30" fill="none" stroke="#1f5fa8" stroke-width="1.8"/><polygon points="236,32 227,27.5 232.5,22" fill="#1f5fa8"/><text x="212.5" y="13" font-size="14" text-anchor="middle" fill="#1f5fa8">+2</text><path d="M190 110 Q212.5 128 235 110" fill="none" stroke="#b8480f" stroke-width="1.8"/><polygon points="236,108 227,112.5 232.5,118" fill="#b8480f"/><text x="212.5" y="138" font-size="14" text-anchor="middle" fill="#b8480f">+30</text></svg>
:::

Eftersom $y$ ändras lika mycket varje gång är sambandet linjärt. Men $k$ är inte 30, för 30 är
ökningen när $x$ ökar med 2. När $x$ ökar med 1 ökar $y$ bara hälften så mycket:

$$
k = \dfrac{30}{2} = 15
$$

När $x = 0$ är $y = 50$, så $m = 50$. Formeln är $y = 15x + 50$.

::: formel "Från tabell till formel"
**1.** Läs av $m$ där $x = 0$.

**2.** Dela ändringen i $y$ med ändringen i $x$:

$$
k = \dfrac{\text{ändringen i } y}{\text{ändringen i } x} = \dfrac{\Delta y}{\Delta x}
$$

**3.** Skriv formeln $y = kx + m$. Kontrollera den med ett annat värde i tabellen.
:::

Får man olika $k$ på olika ställen i tabellen är sambandet inte linjärt.

::: exempel "Exempel 1 — Från tabell till formel (Grund)"
hjälpmedel: utan
::: variant standard
**En idrottsförening beställer medaljer. Företaget tar en startavgift och ett pris per medalj. Tabellen visar kostnaden $y$ kr för $x$ medaljer.**

| $x$ | $0$ | $5$ | $10$ | $15$ |
|---|---|---|---|---|
| $y$ | $150$ | $450$ | $750$ | $1\,050$ |

**a) Skriv en formel för kostnaden.**
**b) Hur stor är kostnaden för 40 medaljer?**

::: handskrift
typ: ma2a-tabellformel
variant: standard
:::

::: textlosning
**a)** När $x = 0$ är $y = 150$. Det är startvärdet, alltså $m = 150$.

När $x$ ökar med 5 ökar $y$ med 300 varje gång. Vi delar ändringen i $y$ med ändringen i $x$:

$$
k = \dfrac{450 - 150}{5 - 0} = \dfrac{300}{5} = 60
$$

**Svar:** $y = 60x + 150$

**b)** Vi sätter in $x = 40$ i formeln $y = 60x + 150$:

$$
y = 60 \cdot 40 + 150 = 2\,400 + 150 = 2\,550
$$

**Svar:** Kostnaden är 2 550 kr.
:::
:::

::: variant barn
**En förskola gör studiebesök på en bondgård. Bondgården tar en grundavgift och ett pris per barn. Tabellen visar kostnaden $y$ kr för $x$ barn.**

| $x$ | $0$ | $5$ | $10$ | $15$ |
|---|---|---|---|---|
| $y$ | $400$ | $650$ | $900$ | $1\,150$ |

**a) Skriv en formel för kostnaden.**
**b) Hur stor är kostnaden för 30 barn?**

::: handskrift
typ: ma2a-tabellformel
variant: barn
:::

::: textlosning
**a)** När $x = 0$ är $y = 400$. Det är startvärdet, alltså $m = 400$.

När $x$ ökar med 5 ökar $y$ med 250 varje gång. Vi delar ändringen i $y$ med ändringen i $x$:

$$
k = \dfrac{650 - 400}{5 - 0} = \dfrac{250}{5} = 50
$$

**Svar:** $y = 50x + 400$

**b)** Vi sätter in $x = 30$ i formeln $y = 50x + 400$:

$$
y = 50 \cdot 30 + 400 = 1\,500 + 400 = 1\,900
$$

**Svar:** Kostnaden är 1 900 kr.
:::
:::

::: variant bygg
**En firma borrar hål i betong. Den tar en startavgift och ett pris per hål. Tabellen visar kostnaden $y$ kr för $x$ hål.**

| $x$ | $0$ | $5$ | $10$ | $15$ |
|---|---|---|---|---|
| $y$ | $900$ | $1\,900$ | $2\,900$ | $3\,900$ |

**a) Skriv en formel för kostnaden.**
**b) Hur stor är kostnaden för 30 hål?**

::: handskrift
typ: ma2a-tabellformel
variant: bygg
:::

::: textlosning
**a)** När $x = 0$ är $y = 900$. Det är startvärdet, alltså $m = 900$.

När $x$ ökar med 5 ökar $y$ med 1 000 varje gång. Vi delar ändringen i $y$ med ändringen i $x$:

$$
k = \dfrac{1\,900 - 900}{5 - 0} = \dfrac{1\,000}{5} = 200
$$

**Svar:** $y = 200x + 900$

**b)** Vi sätter in $x = 30$ i formeln $y = 200x + 900$:

$$
y = 200 \cdot 30 + 900 = 6\,000 + 900 = 6\,900
$$

**Svar:** Kostnaden är 6 900 kr.
:::
:::

::: variant el
**En elfirma drar kabel. Den tar en startavgift och ett pris per meter. Tabellen visar kostnaden $y$ kr för $x$ meter kabel.**

| $x$ | $0$ | $5$ | $10$ | $15$ |
|---|---|---|---|---|
| $y$ | $700$ | $1\,000$ | $1\,300$ | $1\,600$ |

**a) Skriv en formel för kostnaden.**
**b) Hur stor är kostnaden för 40 meter kabel?**

::: handskrift
typ: ma2a-tabellformel
variant: el
:::

::: textlosning
**a)** När $x = 0$ är $y = 700$. Det är startvärdet, alltså $m = 700$.

När $x$ ökar med 5 ökar $y$ med 300 varje gång. Vi delar ändringen i $y$ med ändringen i $x$:

$$
k = \dfrac{1\,000 - 700}{5 - 0} = \dfrac{300}{5} = 60
$$

**Svar:** $y = 60x + 700$

**b)** Vi sätter in $x = 40$ i formeln $y = 60x + 700$:

$$
y = 60 \cdot 40 + 700 = 2\,400 + 700 = 3\,100
$$

**Svar:** Kostnaden är 3 100 kr.
:::
:::

::: variant fordon
**En firma bogserar bilar. Den tar en startavgift och ett pris per kilometer. Tabellen visar kostnaden $y$ kr för $x$ kilometer.**

| $x$ | $0$ | $5$ | $10$ | $15$ |
|---|---|---|---|---|
| $y$ | $800$ | $1\,000$ | $1\,200$ | $1\,400$ |

**a) Skriv en formel för kostnaden.**
**b) Hur stor är kostnaden för 60 kilometer?**

::: handskrift
typ: ma2a-tabellformel
variant: fordon
:::

::: textlosning
**a)** När $x = 0$ är $y = 800$. Det är startvärdet, alltså $m = 800$.

När $x$ ökar med 5 ökar $y$ med 200 varje gång. Vi delar ändringen i $y$ med ändringen i $x$:

$$
k = \dfrac{1\,000 - 800}{5 - 0} = \dfrac{200}{5} = 40
$$

**Svar:** $y = 40x + 800$

**b)** Vi sätter in $x = 60$ i formeln $y = 40x + 800$:

$$
y = 40 \cdot 60 + 800 = 2\,400 + 800 = 3\,200
$$

**Svar:** Kostnaden är 3 200 kr.
:::
:::

::: variant frisor
**En salong beställer hårvax med egen etikett. Tillverkaren tar en startavgift och ett pris per burk. Tabellen visar kostnaden $y$ kr för $x$ burkar.**

| $x$ | $0$ | $5$ | $10$ | $15$ |
|---|---|---|---|---|
| $y$ | $350$ | $800$ | $1\,250$ | $1\,700$ |

**a) Skriv en formel för kostnaden.**
**b) Hur stor är kostnaden för 40 burkar?**

::: handskrift
typ: ma2a-tabellformel
variant: frisor
:::

::: textlosning
**a)** När $x = 0$ är $y = 350$. Det är startvärdet, alltså $m = 350$.

När $x$ ökar med 5 ökar $y$ med 450 varje gång. Vi delar ändringen i $y$ med ändringen i $x$:

$$
k = \dfrac{800 - 350}{5 - 0} = \dfrac{450}{5} = 90
$$

**Svar:** $y = 90x + 350$

**b)** Vi sätter in $x = 40$ i formeln $y = 90x + 350$:

$$
y = 90 \cdot 40 + 350 = 3\,600 + 350 = 3\,950
$$

**Svar:** Kostnaden är 3 950 kr.
:::
:::

::: variant handel
**En butik beställer skyltar till rean. Tryckeriet tar en startavgift och ett pris per skylt. Tabellen visar kostnaden $y$ kr för $x$ skyltar.**

| $x$ | $0$ | $5$ | $10$ | $15$ |
|---|---|---|---|---|
| $y$ | $250$ | $650$ | $1\,050$ | $1\,450$ |

**a) Skriv en formel för kostnaden.**
**b) Hur stor är kostnaden för 30 skyltar?**

::: handskrift
typ: ma2a-tabellformel
variant: handel
:::

::: textlosning
**a)** När $x = 0$ är $y = 250$. Det är startvärdet, alltså $m = 250$.

När $x$ ökar med 5 ökar $y$ med 400 varje gång. Vi delar ändringen i $y$ med ändringen i $x$:

$$
k = \dfrac{650 - 250}{5 - 0} = \dfrac{400}{5} = 80
$$

**Svar:** $y = 80x + 250$

**b)** Vi sätter in $x = 30$ i formeln $y = 80x + 250$:

$$
y = 80 \cdot 30 + 250 = 2\,400 + 250 = 2\,650
$$

**Svar:** Kostnaden är 2 650 kr.
:::
:::

::: variant hotell
**Ett hotell skickar lakan till ett tvätteri. Tvätteriet tar en avgift för hämtningen och ett pris per kilogram. Tabellen visar kostnaden $y$ kr för $x$ kilogram lakan.**

| $x$ | $0$ | $5$ | $10$ | $15$ |
|---|---|---|---|---|
| $y$ | $300$ | $450$ | $600$ | $750$ |

**a) Skriv en formel för kostnaden.**
**b) Hur stor är kostnaden för 80 kilogram lakan?**

::: handskrift
typ: ma2a-tabellformel
variant: hotell
:::

::: textlosning
**a)** När $x = 0$ är $y = 300$. Det är startvärdet, alltså $m = 300$.

När $x$ ökar med 5 ökar $y$ med 150 varje gång. Vi delar ändringen i $y$ med ändringen i $x$:

$$
k = \dfrac{450 - 300}{5 - 0} = \dfrac{150}{5} = 30
$$

**Svar:** $y = 30x + 300$

**b)** Vi sätter in $x = 80$ i formeln $y = 30x + 300$:

$$
y = 30 \cdot 80 + 300 = 2\,400 + 300 = 2\,700
$$

**Svar:** Kostnaden är 2 700 kr.
:::
:::

::: variant industri
**En verkstad skickar detaljer till en firma som slipar dem. Firman tar en startavgift och ett pris per detalj. Tabellen visar kostnaden $y$ kr för $x$ detaljer.**

| $x$ | $0$ | $5$ | $10$ | $15$ |
|---|---|---|---|---|
| $y$ | $600$ | $950$ | $1\,300$ | $1\,650$ |

**a) Skriv en formel för kostnaden.**
**b) Hur stor är kostnaden för 40 detaljer?**

::: handskrift
typ: ma2a-tabellformel
variant: industri
:::

::: textlosning
**a)** När $x = 0$ är $y = 600$. Det är startvärdet, alltså $m = 600$.

När $x$ ökar med 5 ökar $y$ med 350 varje gång. Vi delar ändringen i $y$ med ändringen i $x$:

$$
k = \dfrac{950 - 600}{5 - 0} = \dfrac{350}{5} = 70
$$

**Svar:** $y = 70x + 600$

**b)** Vi sätter in $x = 40$ i formeln $y = 70x + 600$:

$$
y = 70 \cdot 40 + 600 = 2\,800 + 600 = 3\,400
$$

**Svar:** Kostnaden är 3 400 kr.
:::
:::

::: variant natur
**En firma fräser bort stubbar. Den tar en startavgift och ett pris per stubbe. Tabellen visar kostnaden $y$ kr för $x$ stubbar.**

| $x$ | $0$ | $5$ | $10$ | $15$ |
|---|---|---|---|---|
| $y$ | $900$ | $1\,650$ | $2\,400$ | $3\,150$ |

**a) Skriv en formel för kostnaden.**
**b) Hur stor är kostnaden för 20 stubbar?**

::: handskrift
typ: ma2a-tabellformel
variant: natur
:::

::: textlosning
**a)** När $x = 0$ är $y = 900$. Det är startvärdet, alltså $m = 900$.

När $x$ ökar med 5 ökar $y$ med 750 varje gång. Vi delar ändringen i $y$ med ändringen i $x$:

$$
k = \dfrac{1\,650 - 900}{5 - 0} = \dfrac{750}{5} = 150
$$

**Svar:** $y = 150x + 900$

**b)** Vi sätter in $x = 20$ i formeln $y = 150x + 900$:

$$
y = 150 \cdot 20 + 900 = 3\,000 + 900 = 3\,900
$$

**Svar:** Kostnaden är 3 900 kr.
:::
:::

::: variant restaurang
**En restaurang hyr porslin till ett bröllop. Firman tar en avgift för leveransen och ett pris per gäst. Tabellen visar kostnaden $y$ kr för $x$ gäster.**

| $x$ | $0$ | $5$ | $10$ | $15$ |
|---|---|---|---|---|
| $y$ | $400$ | $500$ | $600$ | $700$ |

**a) Skriv en formel för kostnaden.**
**b) Hur stor är kostnaden för 70 gäster?**

::: handskrift
typ: ma2a-tabellformel
variant: restaurang
:::

::: textlosning
**a)** När $x = 0$ är $y = 400$. Det är startvärdet, alltså $m = 400$.

När $x$ ökar med 5 ökar $y$ med 100 varje gång. Vi delar ändringen i $y$ med ändringen i $x$:

$$
k = \dfrac{500 - 400}{5 - 0} = \dfrac{100}{5} = 20
$$

**Svar:** $y = 20x + 400$

**b)** Vi sätter in $x = 70$ i formeln $y = 20x + 400$:

$$
y = 20 \cdot 70 + 400 = 1\,400 + 400 = 1\,800
$$

**Svar:** Kostnaden är 1 800 kr.
:::
:::

::: variant vvs
**En firma isolerar rör. Den tar en startavgift och ett pris per meter. Tabellen visar kostnaden $y$ kr för $x$ meter rör.**

| $x$ | $0$ | $5$ | $10$ | $15$ |
|---|---|---|---|---|
| $y$ | $650$ | $1\,000$ | $1\,350$ | $1\,700$ |

**a) Skriv en formel för kostnaden.**
**b) Hur stor är kostnaden för 40 meter rör?**

::: handskrift
typ: ma2a-tabellformel
variant: vvs
:::

::: textlosning
**a)** När $x = 0$ är $y = 650$. Det är startvärdet, alltså $m = 650$.

När $x$ ökar med 5 ökar $y$ med 350 varje gång. Vi delar ändringen i $y$ med ändringen i $x$:

$$
k = \dfrac{1\,000 - 650}{5 - 0} = \dfrac{350}{5} = 70
$$

**Svar:** $y = 70x + 650$

**b)** Vi sätter in $x = 40$ i formeln $y = 70x + 650$:

$$
y = 70 \cdot 40 + 650 = 2\,800 + 650 = 3\,450
$$

**Svar:** Kostnaden är 3 450 kr.
:::
:::

::: variant vard
**En vårdcentral beställer luncher till en utbildningsdag. Köket tar en avgift för leveransen och ett pris per lunch. Tabellen visar kostnaden $y$ kr för $x$ luncher.**

| $x$ | $0$ | $5$ | $10$ | $15$ |
|---|---|---|---|---|
| $y$ | $200$ | $650$ | $1\,100$ | $1\,550$ |

**a) Skriv en formel för kostnaden.**
**b) Hur stor är kostnaden för 30 luncher?**

::: handskrift
typ: ma2a-tabellformel
variant: vard
:::

::: textlosning
**a)** När $x = 0$ är $y = 200$. Det är startvärdet, alltså $m = 200$.

När $x$ ökar med 5 ökar $y$ med 450 varje gång. Vi delar ändringen i $y$ med ändringen i $x$:

$$
k = \dfrac{650 - 200}{5 - 0} = \dfrac{450}{5} = 90
$$

**Svar:** $y = 90x + 200$

**b)** Vi sätter in $x = 30$ i formeln $y = 90x + 200$:

$$
y = 90 \cdot 30 + 200 = 2\,700 + 200 = 2\,900
$$

**Svar:** Kostnaden är 2 900 kr.
:::
:::
:::

## Läs av en graf med olika skala på axlarna

I en graf från arbetslivet betyder en ruta sällan 1. Titta därför alltid på talen på axlarna
innan du läser av. I nästa exempel är en ruta åt höger 10 affischer och en ruta uppåt 50 kr.

Välj två punkter där linjen går genom ett hörn i rutnätet. Räkna inte rutorna mellan dem, utan
räkna ut ändringen med talen på axlarna.

::: exempel "Exempel 2 — Läs av en graf (Mellan)"
hjälpmedel: utan
**Grafen visar vad det kostar att trycka affischer. $y$ är kostnaden i kronor och $x$ är antalet affischer.<br>a)&nbsp;Hur stor är den fasta kostnaden, och vad kostar varje affisch?<br>b)&nbsp;Skriv en formel för kostnaden.<br>c)&nbsp;Vad kostar 150 affischer?**

::: figur
<svg viewBox="-36 -280 260 322" width="329" height="408" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="En rät linje i ett koordinatsystem. På x-axeln är varje ruta 10 affischer och på y-axeln 50 kronor. Linjen börjar i 200 på y-axeln och går genom punkterna 50, 400 och 100, 600."><line x1="0" y1="0" x2="0" y2="-252" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="20" y1="0" x2="20" y2="-252" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="40" y1="0" x2="40" y2="-252" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="60" y1="0" x2="60" y2="-252" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="80" y1="0" x2="80" y2="-252" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="100" y1="0" x2="100" y2="-252" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="120" y1="0" x2="120" y2="-252" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="140" y1="0" x2="140" y2="-252" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="160" y1="0" x2="160" y2="-252" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="180" y1="0" x2="180" y2="-252" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="200" y1="0" x2="200" y2="-252" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="0" y1="0" x2="200" y2="0" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="0" y1="-21" x2="200" y2="-21" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="0" y1="-42" x2="200" y2="-42" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="0" y1="-63" x2="200" y2="-63" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="0" y1="-84" x2="200" y2="-84" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="0" y1="-105" x2="200" y2="-105" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="0" y1="-126" x2="200" y2="-126" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="0" y1="-147" x2="200" y2="-147" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="0" y1="-168" x2="200" y2="-168" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="0" y1="-189" x2="200" y2="-189" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="0" y1="-210" x2="200" y2="-210" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="0" y1="-231" x2="200" y2="-231" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="0" y1="-252" x2="200" y2="-252" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="0" y1="0" x2="212" y2="0" stroke="#1f2530" stroke-width="1.6"/><polygon points="220,0 210,-4.5 210,4.5" fill="#1f2530"/><line x1="0" y1="0" x2="0" y2="-264" stroke="#1f2530" stroke-width="1.6"/><polygon points="0,-272 -4.5,-262 4.5,-262" fill="#1f2530"/><text x="220" y="-9" font-size="15" text-anchor="end" fill="#1f2530"><tspan font-style="italic">x</tspan></text><text x="220" y="34" font-size="15" text-anchor="end" fill="#1f2530">st</text><text x="9" y="-265" font-size="15" text-anchor="start" fill="#1f2530"><tspan font-style="italic">y</tspan></text><text x="-9" y="-265" font-size="15" text-anchor="end" fill="#1f2530">kr</text><text x="40" y="18" font-size="15" text-anchor="middle" fill="#1f2530">20</text><text x="80" y="18" font-size="15" text-anchor="middle" fill="#1f2530">40</text><text x="120" y="18" font-size="15" text-anchor="middle" fill="#1f2530">60</text><text x="160" y="18" font-size="15" text-anchor="middle" fill="#1f2530">80</text><text x="200" y="18" font-size="15" text-anchor="middle" fill="#1f2530">100</text><text x="-7" y="-37.5" font-size="15" text-anchor="end" fill="#1f2530">100</text><text x="-7" y="-79.5" font-size="15" text-anchor="end" fill="#1f2530">200</text><text x="-7" y="-121.5" font-size="15" text-anchor="end" fill="#1f2530">300</text><text x="-7" y="-163.5" font-size="15" text-anchor="end" fill="#1f2530">400</text><text x="-7" y="-205.5" font-size="15" text-anchor="end" fill="#1f2530">500</text><text x="-7" y="-247.5" font-size="15" text-anchor="end" fill="#1f2530">600</text><line x1="0" y1="-84" x2="200" y2="-252" stroke="#2563c9" stroke-width="2.4"/></svg>
:::

::: handskrift
typ: ma2a-affischgraf
:::

::: textlosning
**a)** Linjen skär *y*-axeln i 200, så $m = 200$. Det är den fasta kostnaden.

Linjen går genom hörn i rutnätet i punkterna $(0, 200)$ och $(50, 400)$. Vi delar ändringen i $y$ med ändringen i $x$:

$$
k = \dfrac{400 - 200}{50 - 0} = \dfrac{200}{50} = 4
$$

**Svar:** Den fasta kostnaden är 200 kr och varje affisch kostar 4 kr.

**b)** Vi sätter in $k = 4$ och $m = 200$ i $y = kx + m$.

**Svar:** $y = 4x + 200$

**c)** Vi sätter in $x = 150$ i formeln $y = 4x + 200$:

$$
y = 4 \cdot 150 + 200 = 600 + 200 = 800
$$

**Svar:** 150 affischer kostar 800 kr.
:::
:::

## När är två erbjudanden lika dyra?

Två firmor hyr ut motorbåtar. Firma A tar 800 kr i startavgift och 200 kr per timme. Firma B
tar ingen startavgift, men 400 kr per timme. Figuren visar båda kostnaderna:

::: figur
<svg viewBox="-46 -244 278 285" width="352" height="361" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="Kostnaden för två båtfirmor som två räta linjer. Linje A börjar i 800 kronor och stiger 200 kronor per timme. Linje B börjar i 0 och stiger 400 kronor per timme. Linjerna skär varandra i punkten 4 timmar och 1 600 kronor. Före 4 timmar ligger B lägst, efter 4 timmar ligger A lägst."><line x1="0" y1="0" x2="0" y2="-216" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="26" y1="0" x2="26" y2="-216" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="52" y1="0" x2="52" y2="-216" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="78" y1="0" x2="78" y2="-216" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="104" y1="0" x2="104" y2="-216" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="130" y1="0" x2="130" y2="-216" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="156" y1="0" x2="156" y2="-216" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="182" y1="0" x2="182" y2="-216" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="208" y1="0" x2="208" y2="-216" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="0" y1="0" x2="208" y2="0" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="0" y1="-27" x2="208" y2="-27" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="0" y1="-54" x2="208" y2="-54" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="0" y1="-81" x2="208" y2="-81" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="0" y1="-108" x2="208" y2="-108" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="0" y1="-135" x2="208" y2="-135" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="0" y1="-162" x2="208" y2="-162" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="0" y1="-189" x2="208" y2="-189" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="0" y1="-216" x2="208" y2="-216" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="0" y1="0" x2="220" y2="0" stroke="#1f2530" stroke-width="1.6"/><polygon points="228,0 218,-4.5 218,4.5" fill="#1f2530"/><line x1="0" y1="0" x2="0" y2="-228" stroke="#1f2530" stroke-width="1.6"/><polygon points="0,-236 -4.5,-226 4.5,-226" fill="#1f2530"/><text x="228" y="-9" font-size="15" text-anchor="end" fill="#1f2530"><tspan font-style="italic">x</tspan></text><text x="228" y="34" font-size="14" text-anchor="end" fill="#1f2530">h</text><text x="9" y="-229" font-size="15" text-anchor="start" fill="#1f2530"><tspan font-style="italic">y</tspan></text><text x="-9" y="-229" font-size="14" text-anchor="end" fill="#1f2530">kr</text><text x="26" y="18" font-size="14" text-anchor="middle" fill="#1f2530">1</text><text x="52" y="18" font-size="14" text-anchor="middle" fill="#1f2530">2</text><text x="78" y="18" font-size="14" text-anchor="middle" fill="#1f2530">3</text><text x="104" y="18" font-size="14" text-anchor="middle" fill="#1f2530">4</text><text x="130" y="18" font-size="14" text-anchor="middle" fill="#1f2530">5</text><text x="156" y="18" font-size="14" text-anchor="middle" fill="#1f2530">6</text><text x="182" y="18" font-size="14" text-anchor="middle" fill="#1f2530">7</text><text x="208" y="18" font-size="14" text-anchor="middle" fill="#1f2530">8</text><text x="-7" y="-49.5" font-size="14" text-anchor="end" fill="#1f2530">800</text><text x="-7" y="-103.5" font-size="14" text-anchor="end" fill="#1f2530">1 600</text><text x="-7" y="-157.5" font-size="14" text-anchor="end" fill="#1f2530">2 400</text><text x="-7" y="-211.5" font-size="14" text-anchor="end" fill="#1f2530">3 200</text><line x1="104" y1="0" x2="104" y2="-108" stroke="#1f2530" stroke-width="1.2" stroke-dasharray="4 4"/><line x1="0" y1="-108" x2="104" y2="-108" stroke="#1f2530" stroke-width="1.2" stroke-dasharray="4 4"/><line x1="0" y1="-54" x2="208" y2="-162" stroke="#2563c9" stroke-width="2.4"/><text x="197.6" y="-126.9" font-size="14" text-anchor="start" fill="#2563c9" font-weight="600">A</text><line x1="0" y1="0" x2="208" y2="-216" stroke="#b8480f" stroke-width="2.4"/><text x="170.3" y="-199.1" font-size="14" text-anchor="start" fill="#b8480f" font-weight="600">B</text><circle cx="104" cy="-108" r="4" fill="#1f2530"/></svg>
:::

Linjerna möts i punkten $(4, 1\,600)$. Om man hyr båten i 4 timmar kostar det alltså 1 600 kr hos
båda firmorna. Kortare tid än 4 timmar är B billigast, eftersom linje B ligger lägst. Längre tid än
4 timmar är A billigast.

Man kan också räkna ut när kostnaderna är lika stora. Då behövs ingen graf.

::: formel "Jämföra två erbjudanden"
**1.** Skriv en formel för varje kostnad.

**2.** Kostnaderna är lika stora när formlerna ger samma $y$. Sätt därför högerleden lika och lös ekvationen.

**3.** Erbjudandet med lägst pris per timme, meter eller sak är billigast när $x$ är större än lösningen.
:::

::: exempel "Exempel 3 — Två flyttfirmor (Mellan)"
hjälpmedel: utan
**Flyttfirma A tar 900 kr i startavgift och 600 kr per timme. Flyttfirma B tar 300 kr i startavgift och 750 kr per timme.<br>a)&nbsp;Skriv en formel för kostnaden hos varje firma.<br>b)&nbsp;Hur många timmar tar en flytt som kostar lika mycket hos båda?<br>c)&nbsp;Vilken firma är billigast för en flytt som tar 6 timmar?**

::: handskrift
typ: ma2a-erbjudanden
:::

::: textlosning
**a)** Flytten tar $x$ timmar och kostar $y$ kr.

**Svar:** Firma A: $y = 600x + 900$<br>Firma B: $y = 750x + 300$

**b)** Kostnaderna är lika stora när högerleden är lika:

$$
600x + 900 = 750x + 300
$$

Vi subtraherar $600x$ i båda led:

$$
600x + 900 \mathbin{\mathbf{-}} \mathbf{600}\boldsymbol{x} = 750x + 300 \mathbin{\mathbf{-}} \mathbf{600}\boldsymbol{x}
$$

$$
900 = 150x + 300
$$

Vi subtraherar 300 i båda led:

$$
900 \mathbin{\mathbf{-}} \mathbf{300} = 150x + 300 \mathbin{\mathbf{-}} \mathbf{300}
$$

$$
600 = 150x
$$

Vi dividerar båda led med 150:

$$
\dfrac{600}{\mathbf{150}} = \dfrac{150x}{\mathbf{150}}
$$

$$
4 = x
$$

Kontroll: A kostar $600 \cdot 4 + 900 = 3\,300$ kr och B kostar $750 \cdot 4 + 300 = 3\,300$ kr.

**Svar:** Flytten tar 4 timmar.

**c)** Vi sätter in $x = 6$ i formlerna $y = 600x + 900$ och $y = 750x + 300$:

$$
\text{A:}\quad y = 600 \cdot 6 + 900 = 4\,500
$$

$$
\text{B:}\quad y = 750 \cdot 6 + 300 = 4\,800
$$

Det är rimligt att A är billigast, eftersom A har det lägsta priset per timme och flytten tar längre tid än 4 timmar.

**Svar:** Firma A är billigast.
:::
:::

::: sammanfattning "Sammanfattning"
::: sampunkt "Linjärt samband"
- $y = kx + m$, och grafen är en rät linje.
- $m$ är startvärdet, den fasta delen.
- $k$ är ändringen i $y$ när $x$ ökar med 1.
- När något minskar är $k$ negativt: $y = 1\,000 - 50x$
:::

::: sampunkt "Från tabell till formel"
- Läs av $m$ där $x = 0$.
- $k = \dfrac{\Delta y}{\Delta x}$, ändringen i $y$ delad med ändringen i $x$.
- $x$ ökar med 2 och $y$ med 30: $k = \dfrac{30}{2} = 15$
- Olika $k$ i tabellen: inte linjärt.
:::

::: sampunkt "Läs av en graf"
- Titta på talen på axlarna, inte på antalet rutor.
- Läs av $m$ där linjen skär *y*-axeln.
- Från $(0, 200)$ till $(50, 400)$: $k = \dfrac{200}{50} = 4$
:::

::: sampunkt "Jämföra två erbjudanden"
- Skriv en formel för varje kostnad.
- Lika dyra när högerleden är lika: $600x + 900 = 750x + 300$ ger $x = 4$
- Lägst $k$ är billigast när $x$ är större än lösningen.
:::
:::
