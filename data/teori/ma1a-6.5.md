---
id: ma1a-6.5
title: 'Linjära funktioner: fast och rörlig kostnad'
course: Matematik nivå 1a
chapter: Funktioner och modeller
chapterNumber: 6
section: '6.5'
---

# Linjära funktioner: fast och rörlig kostnad

På många räkningar betalar man två saker: en avgift som alltid är lika stor och
ett pris för varje timme, kilometer eller sak man köper. Den första delen kallas
**fast kostnad** och den andra **rörlig kostnad**. Ett sådant samband är en
**linjär funktion**.

## Fast del och rörlig del

Att hyra en cykel kostar 40 kr i startavgift och sedan 20 kr per timme. Tabellen
visar kostnaden $y$ kr för $x$ timmar.

::: stegvis "kolumner"
| $x$ (h) | $0$ | $1$ | $2$ | $3$ | $4$ |
|---|---|---|---|---|---|
| $y$ (kr) | $40$ | $60$ | $80$ | $100$ | $120$ |
:::

Den fasta kostnaden är 40 kr, hur länge man än cyklar. Den rörliga kostnaden är
20 kr gånger antalet timmar. Tillsammans blir det

$$
y = 20x + 40
$$

::: formel "Linjär funktion"
$$
y = kx + m
$$

- $k$ är ändringen i $y$ när $x$ ökar med 1. I en kostnad är det priset för en timme, en kilometer eller en sak.
- $m$ är **startvärdet**, alltså $y$ när $x = 0$. I en kostnad är det den fasta kostnaden.
:::

Man får skriva delarna i vilken ordning man vill. $y = 40 + 20x$ är samma
formel som $y = 20x + 40$. Talet framför $x$ är $k$, och talet som står
ensamt är $m$.

## Grafen är en rät linje

Figuren visar grafen till $y = 2x + 1$. Linjen korsar *y*-axeln i 1, eftersom
$m = 1$. Man säger också att linjen **skär** *y*-axeln i 1. För varje steg åt höger går linjen 2 steg uppåt, eftersom $k = 2$.

::: figur
<svg viewBox="-24 -304 175 328" width="245" height="459" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="Grafen till y lika med 2 x plus 1, en rät linje som skär y-axeln i 1. Ett trappsteg från punkten 2, 5 går 1 steg åt höger och 2 steg uppåt till punkten 3, 7."><line x1="0" y1="0" x2="0" y2="-275" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="25" y1="0" x2="25" y2="-275" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="50" y1="0" x2="50" y2="-275" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="75" y1="0" x2="75" y2="-275" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="100" y1="0" x2="100" y2="-275" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="125" y1="0" x2="125" y2="-275" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="0" y1="0" x2="125" y2="0" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="0" y1="-25" x2="125" y2="-25" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="0" y1="-50" x2="125" y2="-50" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="0" y1="-75" x2="125" y2="-75" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="0" y1="-100" x2="125" y2="-100" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="0" y1="-125" x2="125" y2="-125" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="0" y1="-150" x2="125" y2="-150" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="0" y1="-175" x2="125" y2="-175" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="0" y1="-200" x2="125" y2="-200" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="0" y1="-225" x2="125" y2="-225" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="0" y1="-250" x2="125" y2="-250" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="0" y1="-275" x2="125" y2="-275" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="0" y1="0" x2="139" y2="0" stroke="#1f2530" stroke-width="1.6"/><polygon points="147,0 137,-4.5 137,4.5" fill="#1f2530"/><line x1="0" y1="0" x2="0" y2="-289" stroke="#1f2530" stroke-width="1.6"/><polygon points="0,-297 -4.5,-287 4.5,-287" fill="#1f2530"/><text x="25" y="17" font-size="13.5" text-anchor="middle" fill="#1f2530">1</text><text x="50" y="17" font-size="13.5" text-anchor="middle" fill="#1f2530">2</text><text x="75" y="17" font-size="13.5" text-anchor="middle" fill="#1f2530">3</text><text x="100" y="17" font-size="13.5" text-anchor="middle" fill="#1f2530">4</text><text x="125" y="17" font-size="13.5" text-anchor="middle" fill="#1f2530">5</text><text x="-6" y="-20.2" font-size="13.5" text-anchor="end" fill="#1f2530">1</text><text x="-6" y="-45.2" font-size="13.5" text-anchor="end" fill="#1f2530">2</text><text x="-6" y="-70.2" font-size="13.5" text-anchor="end" fill="#1f2530">3</text><text x="-6" y="-95.2" font-size="13.5" text-anchor="end" fill="#1f2530">4</text><text x="-6" y="-120.2" font-size="13.5" text-anchor="end" fill="#1f2530">5</text><text x="-6" y="-145.2" font-size="13.5" text-anchor="end" fill="#1f2530">6</text><text x="-6" y="-170.2" font-size="13.5" text-anchor="end" fill="#1f2530">7</text><text x="-6" y="-195.2" font-size="13.5" text-anchor="end" fill="#1f2530">8</text><text x="-6" y="-220.2" font-size="13.5" text-anchor="end" fill="#1f2530">9</text><text x="-6" y="-245.2" font-size="13.5" text-anchor="end" fill="#1f2530">10</text><text x="-6" y="-270.2" font-size="13.5" text-anchor="end" fill="#1f2530">11</text><text x="147" y="-9" font-size="15" text-anchor="end" fill="#1f2530" font-style="italic">x</text><text x="9" y="-289" font-size="15" text-anchor="start" fill="#1f2530" font-style="italic">y</text><line x1="0" y1="-25" x2="125" y2="-275" stroke="#2563c9" stroke-width="2.4"/><path d="M50 -125 H75 V-175" fill="none" stroke="#b8480f" stroke-width="2" stroke-dasharray="5 3"/><text x="62.5" y="-109" font-size="14" text-anchor="middle" fill="#b8480f" font-weight="600">1</text><text x="82" y="-145" font-size="14" text-anchor="start" fill="#b8480f" font-weight="600">2</text><circle cx="50" cy="-125" r="4" fill="#2563c9"/><circle cx="75" cy="-175" r="4" fill="#2563c9"/><circle cx="0" cy="-25" r="4" fill="#1f7a3d"/><text x="26.3" y="-15.8" font-size="14" text-anchor="start" fill="#1f7a3d" font-weight="600"><tspan font-style="italic">m</tspan> = 1</text></svg>
:::

Talet $k$ kallas linjens **lutning**.

- Är $k$ positivt går linjen uppåt åt höger.
- Är $k$ negativt går linjen nedåt åt höger.
- Är $m = 0$ går linjen genom origo. Då är det en proportionalitet, $y = kx$.

Dra i reglagen och se hur $k$ och $m$ ändrar linjen.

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

## Läsa av linjens ekvation i en graf

Formeln till en linje kallas också linjens **ekvation**. Här tar vi fram
ekvationen till linjen i figuren.

::: figur
<svg viewBox="-17 -254 193 278" width="270" height="389" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="En rät linje som skär y-axeln i 2. Ett trappsteg från punkten 0, 2 går 2 steg åt höger och 3 steg uppåt till punkten 2, 5."><line x1="0" y1="0" x2="0" y2="-225" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="25" y1="0" x2="25" y2="-225" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="50" y1="0" x2="50" y2="-225" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="75" y1="0" x2="75" y2="-225" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="100" y1="0" x2="100" y2="-225" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="125" y1="0" x2="125" y2="-225" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="150" y1="0" x2="150" y2="-225" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="0" y1="0" x2="150" y2="0" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="0" y1="-25" x2="150" y2="-25" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="0" y1="-50" x2="150" y2="-50" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="0" y1="-75" x2="150" y2="-75" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="0" y1="-100" x2="150" y2="-100" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="0" y1="-125" x2="150" y2="-125" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="0" y1="-150" x2="150" y2="-150" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="0" y1="-175" x2="150" y2="-175" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="0" y1="-200" x2="150" y2="-200" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="0" y1="-225" x2="150" y2="-225" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="0" y1="0" x2="164" y2="0" stroke="#1f2530" stroke-width="1.6"/><polygon points="172,0 162,-4.5 162,4.5" fill="#1f2530"/><line x1="0" y1="0" x2="0" y2="-239" stroke="#1f2530" stroke-width="1.6"/><polygon points="0,-247 -4.5,-237 4.5,-237" fill="#1f2530"/><text x="25" y="17" font-size="13.5" text-anchor="middle" fill="#1f2530">1</text><text x="50" y="17" font-size="13.5" text-anchor="middle" fill="#1f2530">2</text><text x="75" y="17" font-size="13.5" text-anchor="middle" fill="#1f2530">3</text><text x="100" y="17" font-size="13.5" text-anchor="middle" fill="#1f2530">4</text><text x="125" y="17" font-size="13.5" text-anchor="middle" fill="#1f2530">5</text><text x="150" y="17" font-size="13.5" text-anchor="middle" fill="#1f2530">6</text><text x="-6" y="-20.2" font-size="13.5" text-anchor="end" fill="#1f2530">1</text><text x="-6" y="-45.2" font-size="13.5" text-anchor="end" fill="#1f2530">2</text><text x="-6" y="-70.2" font-size="13.5" text-anchor="end" fill="#1f2530">3</text><text x="-6" y="-95.2" font-size="13.5" text-anchor="end" fill="#1f2530">4</text><text x="-6" y="-120.2" font-size="13.5" text-anchor="end" fill="#1f2530">5</text><text x="-6" y="-145.2" font-size="13.5" text-anchor="end" fill="#1f2530">6</text><text x="-6" y="-170.2" font-size="13.5" text-anchor="end" fill="#1f2530">7</text><text x="-6" y="-195.2" font-size="13.5" text-anchor="end" fill="#1f2530">8</text><text x="-6" y="-220.2" font-size="13.5" text-anchor="end" fill="#1f2530">9</text><text x="172" y="-9" font-size="15" text-anchor="end" fill="#1f2530" font-style="italic">x</text><text x="9" y="-239" font-size="15" text-anchor="start" fill="#1f2530" font-style="italic">y</text><line x1="0" y1="-50" x2="116.7" y2="-225" stroke="#2563c9" stroke-width="2.4"/><path d="M0 -50 H50 V-125" fill="none" stroke="#b8480f" stroke-width="2" stroke-dasharray="5 3"/><text x="25" y="-34" font-size="14" text-anchor="middle" fill="#b8480f" font-weight="600">2</text><text x="57" y="-82.5" font-size="14" text-anchor="start" fill="#b8480f" font-weight="600">3</text><circle cx="0" cy="-50" r="4" fill="#2563c9"/><circle cx="50" cy="-125" r="4" fill="#2563c9"/></svg>
:::

::: formel "Från graf till ekvation"
1. **Läs av $m$** där linjen skär *y*-axeln. Här är $m = 2$.
2. **Rita ett trappsteg** mellan två punkter där linjen går genom hörn i rutnätet. Här går det 2 steg åt höger och 3 steg uppåt. Går linjen nedåt räknas stegen nedåt som ett negativt tal.
3. **Räkna ut $k$.** Dela stegen uppåt med stegen åt höger: $k = \dfrac{3}{2} = 1{,}5$
4. **Skriv ekvationen** $y = kx + m$. Här blir den $y = 1{,}5x + 2$.
:::

::: exempel "Exempel 1 — Läs av linjen (Grund)"
hjälpmedel: utan
**Grafen visar en rät linje. Bestäm<br>a)&nbsp;$m$&emsp;&emsp;b)&nbsp;$k$&emsp;&emsp;c) linjens ekvation.**

::: figur
<svg viewBox="-17 -267 179 291" width="286" height="466" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="En rät linje som skär y-axeln i 6 och x-axeln i 3."><line x1="0" y1="0" x2="0" y2="-238" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="17" y1="0" x2="17" y2="-238" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="34" y1="0" x2="34" y2="-238" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="51" y1="0" x2="51" y2="-238" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="68" y1="0" x2="68" y2="-238" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="85" y1="0" x2="85" y2="-238" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="102" y1="0" x2="102" y2="-238" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="119" y1="0" x2="119" y2="-238" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="136" y1="0" x2="136" y2="-238" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="0" y1="0" x2="136" y2="0" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="0" y1="-17" x2="136" y2="-17" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="0" y1="-34" x2="136" y2="-34" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="0" y1="-51" x2="136" y2="-51" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="0" y1="-68" x2="136" y2="-68" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="0" y1="-85" x2="136" y2="-85" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="0" y1="-102" x2="136" y2="-102" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="0" y1="-119" x2="136" y2="-119" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="0" y1="-136" x2="136" y2="-136" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="0" y1="-153" x2="136" y2="-153" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="0" y1="-170" x2="136" y2="-170" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="0" y1="-187" x2="136" y2="-187" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="0" y1="-204" x2="136" y2="-204" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="0" y1="-221" x2="136" y2="-221" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="0" y1="-238" x2="136" y2="-238" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="0" y1="0" x2="150" y2="0" stroke="#1f2530" stroke-width="1.6"/><polygon points="158,0 148,-4.5 148,4.5" fill="#1f2530"/><line x1="0" y1="0" x2="0" y2="-252" stroke="#1f2530" stroke-width="1.6"/><polygon points="0,-260 -4.5,-250 4.5,-250" fill="#1f2530"/><text x="34" y="17" font-size="13.5" text-anchor="middle" fill="#1f2530">1</text><text x="68" y="17" font-size="13.5" text-anchor="middle" fill="#1f2530">2</text><text x="102" y="17" font-size="13.5" text-anchor="middle" fill="#1f2530">3</text><text x="136" y="17" font-size="13.5" text-anchor="middle" fill="#1f2530">4</text><text x="-6" y="-29.2" font-size="13.5" text-anchor="end" fill="#1f2530">1</text><text x="-6" y="-63.2" font-size="13.5" text-anchor="end" fill="#1f2530">2</text><text x="-6" y="-97.2" font-size="13.5" text-anchor="end" fill="#1f2530">3</text><text x="-6" y="-131.2" font-size="13.5" text-anchor="end" fill="#1f2530">4</text><text x="-6" y="-165.2" font-size="13.5" text-anchor="end" fill="#1f2530">5</text><text x="-6" y="-199.2" font-size="13.5" text-anchor="end" fill="#1f2530">6</text><text x="-6" y="-233.2" font-size="13.5" text-anchor="end" fill="#1f2530">7</text><text x="158" y="-9" font-size="15" text-anchor="end" fill="#1f2530" font-style="italic">x</text><text x="9" y="-252" font-size="15" text-anchor="start" fill="#1f2530" font-style="italic">y</text><line x1="0" y1="-204" x2="102" y2="0" stroke="#2563c9" stroke-width="2.4"/></svg>
:::

::: handskrift
typ: ma1a-kmgraf
:::

::: textlosning
**a)** Linjen skär *y*-axeln i 6.

**Svar:** $m = 6$

**b)** Vi ritar ett trappsteg från $(0, 6)$ till $(1, 4)$. Det går 1 steg åt höger och 2 steg nedåt. Linjen går nedåt, så $k$ är negativt:

$$
k = \dfrac{-2}{1} = -2
$$

**Svar:** $k = -2$

**c)** Vi sätter in $k = -2$ och $m = 6$ i $y = kx + m$.

**Svar:** $y = -2x + 6$
:::
:::

## Från två värden till en formel

Ibland finns ingen graf. Då räcker det att veta $y$ för två olika $x$. Först räknar
vi ut hur mycket $x$ och $y$ har ändrats. En ändring skrivs med den grekiska
bokstaven $\Delta$, som heter delta. $\Delta x$ läses ”delta *x*” och betyder
ändringen i $x$.

::: formel "Från två värden till en formel"
Att hyra en cykel kostar 80 kr för 2 timmar och 140 kr för 5 timmar. Kostnaden är en linjär funktion av tiden.

1. **Räkna ut $k$.** Dela ändringen i $y$ med ändringen i $x$:

$$
k = \dfrac{\Delta y}{\Delta x} = \dfrac{140 - 80}{5 - 2} = \dfrac{60}{3} = 20
$$

2. **Sätt in ett $x$ och dess $y$** i $y = 20x + m$. När $x = 2$ är $y = 80$:

$$
80 = 20 \cdot 2 + m
$$

3. **Lös ut $m$.** $80 = 40 + m$ ger $m = 80 - 40 = 40$.
4. **Skriv formeln:** $y = 20x + 40$
:::

::: exempel "Exempel 2 — Från två värden till en formel (Mellan)"
hjälpmedel: räknare
::: variant standard
**På en elräkning betalar man en fast avgift per månad och sedan ett pris för varje kilowattimme (kWh). En månad använde Noah 200 kWh och betalade 440 kr. En annan månad använde han 500 kWh och betalade 950 kr. Kostnaden $y$ kr för $x$ kWh är en linjär funktion.<br>a) Hur mycket kostar en kilowattimme?<br>b) Hur stor är den fasta avgiften?<br>c) Skriv en formel för $y$.**

::: handskrift
typ: ma1a-tvapunkt
variant: standard
:::

::: textlosning
**a)** Det är $k$ som söks. Vi delar ändringen i $y$ med ändringen i $x$:

$$
k = \dfrac{\Delta y}{\Delta x} = \dfrac{950 - 440}{500 - 200} = \dfrac{510}{300} = 1{,}7
$$

**Svar:** En kilowattimme kostar 1,70 kr.

**b)** Det är $m$ som söks. Vi vet att $x = 200$ ger $y = 440$. Vi sätter in det i $y = 1{,}7x + m$:

$$
440 = 1{,}7 \cdot 200 + m
$$

$$
440 = 340 + m
$$

Vi subtraherar 340 i båda led:

$$
440 \mathbin{\mathbf{-}} \mathbf{340} = 340 + m \mathbin{\mathbf{-}} \mathbf{340}
$$

$$
100 = m
$$

**Svar:** Den fasta avgiften är 100 kr.

**c)** Vi sätter in $k = 1{,}7$ och $m = 100$ i $y = kx + m$.

Kontroll med $x = 500$: $1{,}7 \cdot 500 + 100 = 950$, och det stämmer med uppgiften.

**Svar:** $y = 1{,}7x + 100$
:::
:::

::: variant barn
**Fritids ska besöka en djurpark med guide. Guiden kostar lika mycket för alla grupper, och sedan betalar man inträde för varje barn. 12 barn kostar 1 620 kr och 20 barn kostar 2 260 kr. Kostnaden $y$ kr för $x$ barn är en linjär funktion.<br>a) Hur mycket kostar inträdet för ett barn?<br>b) Hur mycket kostar guiden?<br>c) Skriv en formel för $y$.**

::: handskrift
typ: ma1a-tvapunkt
variant: barn
:::

::: textlosning
**a)** Det är $k$ som söks. Vi delar ändringen i $y$ med ändringen i $x$:

$$
k = \dfrac{\Delta y}{\Delta x} = \dfrac{2\,260 - 1\,620}{20 - 12} = \dfrac{640}{8} = 80
$$

**Svar:** Inträdet kostar 80 kr per barn.

**b)** Det är $m$ som söks. Vi vet att $x = 12$ ger $y = 1\,620$. Vi sätter in det i $y = 80x + m$:

$$
1\,620 = 80 \cdot 12 + m
$$

$$
1\,620 = 960 + m
$$

Vi subtraherar 960 i båda led:

$$
1\,620 \mathbin{\mathbf{-}} \mathbf{960} = 960 + m \mathbin{\mathbf{-}} \mathbf{960}
$$

$$
660 = m
$$

**Svar:** Guiden kostar 660 kr.

**c)** Vi sätter in $k = 80$ och $m = 660$ i $y = kx + m$.

Kontroll med $x = 20$: $80 \cdot 20 + 660 = 2\,260$, och det stämmer med uppgiften.

**Svar:** $y = 80x + 660$
:::
:::

::: variant bygg
**En byggfirma hyr en byggställning. Man betalar en gång för monteringen och sedan en hyra per vecka. 3 veckor kostar 11 400 kr och 8 veckor kostar 18 900 kr. Kostnaden $y$ kr för $x$ veckor är en linjär funktion.<br>a) Hur stor är hyran per vecka?<br>b) Hur mycket kostar monteringen?<br>c) Skriv en formel för $y$.**

::: handskrift
typ: ma1a-tvapunkt
variant: bygg
:::

::: textlosning
**a)** Det är $k$ som söks. Vi delar ändringen i $y$ med ändringen i $x$:

$$
k = \dfrac{\Delta y}{\Delta x} = \dfrac{18\,900 - 11\,400}{8 - 3} = \dfrac{7\,500}{5} = 1\,500
$$

**Svar:** Hyran är 1 500 kr per vecka.

**b)** Det är $m$ som söks. Vi vet att $x = 3$ ger $y = 11\,400$. Vi sätter in det i $y = 1\,500x + m$:

$$
11\,400 = 1\,500 \cdot 3 + m
$$

$$
11\,400 = 4\,500 + m
$$

Vi subtraherar 4 500 i båda led:

$$
11\,400 \mathbin{\mathbf{-}} \mathbf{4\,500} = 4\,500 + m \mathbin{\mathbf{-}} \mathbf{4\,500}
$$

$$
6\,900 = m
$$

**Svar:** Monteringen kostar 6 900 kr.

**c)** Vi sätter in $k = 1\,500$ och $m = 6\,900$ i $y = kx + m$.

Kontroll med $x = 8$: $1\,500 \cdot 8 + 6\,900 = 18\,900$, och det stämmer med uppgiften.

**Svar:** $y = 1\,500x + 6\,900$
:::
:::

::: variant el
**Ett företag installerar solceller. Priset är en fast kostnad för växelriktare och elarbete och sedan en kostnad för varje panel. 10 paneler kostar 78 000 kr och 16 paneler kostar 102 000 kr. Kostnaden $y$ kr för $x$ paneler är en linjär funktion.<br>a) Hur mycket kostar varje panel?<br>b) Hur stor är den fasta kostnaden?<br>c) Skriv en formel för $y$.**

::: handskrift
typ: ma1a-tvapunkt
variant: el
:::

::: textlosning
**a)** Det är $k$ som söks. Vi delar ändringen i $y$ med ändringen i $x$:

$$
k = \dfrac{\Delta y}{\Delta x} = \dfrac{102\,000 - 78\,000}{16 - 10} = \dfrac{24\,000}{6} = 4\,000
$$

**Svar:** Varje panel kostar 4 000 kr.

**b)** Det är $m$ som söks. Vi vet att $x = 10$ ger $y = 78\,000$. Vi sätter in det i $y = 4\,000x + m$:

$$
78\,000 = 4\,000 \cdot 10 + m
$$

$$
78\,000 = 40\,000 + m
$$

Vi subtraherar 40 000 i båda led:

$$
78\,000 \mathbin{\mathbf{-}} \mathbf{40\,000} = 40\,000 + m \mathbin{\mathbf{-}} \mathbf{40\,000}
$$

$$
38\,000 = m
$$

**Svar:** Den fasta kostnaden är 38 000 kr.

**c)** Vi sätter in $k = 4\,000$ och $m = 38\,000$ i $y = kx + m$.

Kontroll med $x = 16$: $4\,000 \cdot 16 + 38\,000 = 102\,000$, och det stämmer med uppgiften.

**Svar:** $y = 4\,000x + 38\,000$
:::
:::

::: variant fordon
**En trafikskola tar en inskrivningsavgift och sedan ett pris för varje körlektion. 8 lektioner kostar 6 900 kr och 15 lektioner kostar 11 800 kr. Kostnaden $y$ kr för $x$ lektioner är en linjär funktion.<br>a) Hur mycket kostar en körlektion?<br>b) Hur stor är inskrivningsavgiften?<br>c) Skriv en formel för $y$.**

::: handskrift
typ: ma1a-tvapunkt
variant: fordon
:::

::: textlosning
**a)** Det är $k$ som söks. Vi delar ändringen i $y$ med ändringen i $x$:

$$
k = \dfrac{\Delta y}{\Delta x} = \dfrac{11\,800 - 6\,900}{15 - 8} = \dfrac{4\,900}{7} = 700
$$

**Svar:** En körlektion kostar 700 kr.

**b)** Det är $m$ som söks. Vi vet att $x = 8$ ger $y = 6\,900$. Vi sätter in det i $y = 700x + m$:

$$
6\,900 = 700 \cdot 8 + m
$$

$$
6\,900 = 5\,600 + m
$$

Vi subtraherar 5 600 i båda led:

$$
6\,900 \mathbin{\mathbf{-}} \mathbf{5\,600} = 5\,600 + m \mathbin{\mathbf{-}} \mathbf{5\,600}
$$

$$
1\,300 = m
$$

**Svar:** Inskrivningsavgiften är 1 300 kr.

**c)** Vi sätter in $k = 700$ och $m = 1\,300$ i $y = kx + m$.

Kontroll med $x = 15$: $700 \cdot 15 + 1\,300 = 11\,800$, och det stämmer med uppgiften.

**Svar:** $y = 700x + 1\,300$
:::
:::

::: variant frisor
**En frisör åker till bröllop och gör håruppsättningar på gästerna. Priset är en fast avgift för resan och sedan ett pris för varje uppsättning. 3 uppsättningar kostar 4 050 kr och 7 uppsättningar kostar 8 250 kr. Kostnaden $y$ kr för $x$ uppsättningar är en linjär funktion.<br>a) Hur mycket kostar en uppsättning?<br>b) Hur stor är avgiften för resan?<br>c) Skriv en formel för $y$.**

::: handskrift
typ: ma1a-tvapunkt
variant: frisor
:::

::: textlosning
**a)** Det är $k$ som söks. Vi delar ändringen i $y$ med ändringen i $x$:

$$
k = \dfrac{\Delta y}{\Delta x} = \dfrac{8\,250 - 4\,050}{7 - 3} = \dfrac{4\,200}{4} = 1\,050
$$

**Svar:** En uppsättning kostar 1 050 kr.

**b)** Det är $m$ som söks. Vi vet att $x = 3$ ger $y = 4\,050$. Vi sätter in det i $y = 1\,050x + m$:

$$
4\,050 = 1\,050 \cdot 3 + m
$$

$$
4\,050 = 3\,150 + m
$$

Vi subtraherar 3 150 i båda led:

$$
4\,050 \mathbin{\mathbf{-}} \mathbf{3\,150} = 3\,150 + m \mathbin{\mathbf{-}} \mathbf{3\,150}
$$

$$
900 = m
$$

**Svar:** Avgiften för resan är 900 kr.

**c)** Vi sätter in $k = 1\,050$ och $m = 900$ i $y = kx + m$.

Kontroll med $x = 7$: $1\,050 \cdot 7 + 900 = 8\,250$, och det stämmer med uppgiften.

**Svar:** $y = 1\,050x + 900$
:::
:::

::: variant handel
**En butik beställer tygkassar med sin logotyp. Tryckeriet tar en startkostnad och sedan ett pris för varje kasse. 100 kassar kostar 3 900 kr och 250 kassar kostar 7 650 kr. Kostnaden $y$ kr för $x$ kassar är en linjär funktion.<br>a) Hur mycket kostar varje kasse?<br>b) Hur stor är startkostnaden?<br>c) Skriv en formel för $y$.**

::: handskrift
typ: ma1a-tvapunkt
variant: handel
:::

::: textlosning
**a)** Det är $k$ som söks. Vi delar ändringen i $y$ med ändringen i $x$:

$$
k = \dfrac{\Delta y}{\Delta x} = \dfrac{7\,650 - 3\,900}{250 - 100} = \dfrac{3\,750}{150} = 25
$$

**Svar:** Varje kasse kostar 25 kr.

**b)** Det är $m$ som söks. Vi vet att $x = 100$ ger $y = 3\,900$. Vi sätter in det i $y = 25x + m$:

$$
3\,900 = 25 \cdot 100 + m
$$

$$
3\,900 = 2\,500 + m
$$

Vi subtraherar 2 500 i båda led:

$$
3\,900 \mathbin{\mathbf{-}} \mathbf{2\,500} = 2\,500 + m \mathbin{\mathbf{-}} \mathbf{2\,500}
$$

$$
1\,400 = m
$$

**Svar:** Startkostnaden är 1 400 kr.

**c)** Vi sätter in $k = 25$ och $m = 1\,400$ i $y = kx + m$.

Kontroll med $x = 250$: $25 \cdot 250 + 1\,400 = 7\,650$, och det stämmer med uppgiften.

**Svar:** $y = 25x + 1\,400$
:::
:::

::: variant hotell
**Ett hotell syns på en bokningssajt. Hotellet betalar en fast avgift per månad och sedan en avgift för varje bokning. En månad med 40 bokningar kostar 5 300 kr och en månad med 90 bokningar kostar 10 800 kr. Kostnaden $y$ kr för $x$ bokningar är en linjär funktion.<br>a) Hur stor är avgiften för en bokning?<br>b) Hur stor är den fasta avgiften?<br>c) Skriv en formel för $y$.**

::: handskrift
typ: ma1a-tvapunkt
variant: hotell
:::

::: textlosning
**a)** Det är $k$ som söks. Vi delar ändringen i $y$ med ändringen i $x$:

$$
k = \dfrac{\Delta y}{\Delta x} = \dfrac{10\,800 - 5\,300}{90 - 40} = \dfrac{5\,500}{50} = 110
$$

**Svar:** Avgiften är 110 kr per bokning.

**b)** Det är $m$ som söks. Vi vet att $x = 40$ ger $y = 5\,300$. Vi sätter in det i $y = 110x + m$:

$$
5\,300 = 110 \cdot 40 + m
$$

$$
5\,300 = 4\,400 + m
$$

Vi subtraherar 4 400 i båda led:

$$
5\,300 \mathbin{\mathbf{-}} \mathbf{4\,400} = 4\,400 + m \mathbin{\mathbf{-}} \mathbf{4\,400}
$$

$$
900 = m
$$

**Svar:** Den fasta avgiften är 900 kr.

**c)** Vi sätter in $k = 110$ och $m = 900$ i $y = kx + m$.

Kontroll med $x = 90$: $110 \cdot 90 + 900 = 10\,800$, och det stämmer med uppgiften.

**Svar:** $y = 110x + 900$
:::
:::

::: variant industri
**En verkstad pulverlackerar metalldelar. Priset är en startkostnad för att ställa i ordning kulören och sedan ett pris per kvadratmeter. 8 m² kostar 2 640 kr och 20 m² kostar 5 040 kr. Kostnaden $y$ kr för $x$ m² är en linjär funktion.<br>a) Hur mycket kostar en kvadratmeter?<br>b) Hur stor är startkostnaden?<br>c) Skriv en formel för $y$.**

::: handskrift
typ: ma1a-tvapunkt
variant: industri
:::

::: textlosning
**a)** Det är $k$ som söks. Vi delar ändringen i $y$ med ändringen i $x$:

$$
k = \dfrac{\Delta y}{\Delta x} = \dfrac{5\,040 - 2\,640}{20 - 8} = \dfrac{2\,400}{12} = 200
$$

**Svar:** En kvadratmeter kostar 200 kr.

**b)** Det är $m$ som söks. Vi vet att $x = 8$ ger $y = 2\,640$. Vi sätter in det i $y = 200x + m$:

$$
2\,640 = 200 \cdot 8 + m
$$

$$
2\,640 = 1\,600 + m
$$

Vi subtraherar 1 600 i båda led:

$$
2\,640 \mathbin{\mathbf{-}} \mathbf{1\,600} = 1\,600 + m \mathbin{\mathbf{-}} \mathbf{1\,600}
$$

$$
1\,040 = m
$$

**Svar:** Startkostnaden är 1 040 kr.

**c)** Vi sätter in $k = 200$ och $m = 1\,040$ i $y = kx + m$.

Kontroll med $x = 20$: $200 \cdot 20 + 1\,040 = 5\,040$, och det stämmer med uppgiften.

**Svar:** $y = 200x + 1\,040$
:::
:::

::: variant natur
**En maskinstation pressar hö till balar. Priset är en fast avgift för att köra dit maskinen och sedan ett pris för varje bal. 30 balar kostar 3 200 kr och 80 balar kostar 7 200 kr. Kostnaden $y$ kr för $x$ balar är en linjär funktion.<br>a) Hur mycket kostar varje bal?<br>b) Hur stor är den fasta avgiften?<br>c) Skriv en formel för $y$.**

::: handskrift
typ: ma1a-tvapunkt
variant: natur
:::

::: textlosning
**a)** Det är $k$ som söks. Vi delar ändringen i $y$ med ändringen i $x$:

$$
k = \dfrac{\Delta y}{\Delta x} = \dfrac{7\,200 - 3\,200}{80 - 30} = \dfrac{4\,000}{50} = 80
$$

**Svar:** Varje bal kostar 80 kr.

**b)** Det är $m$ som söks. Vi vet att $x = 30$ ger $y = 3\,200$. Vi sätter in det i $y = 80x + m$:

$$
3\,200 = 80 \cdot 30 + m
$$

$$
3\,200 = 2\,400 + m
$$

Vi subtraherar 2 400 i båda led:

$$
3\,200 \mathbin{\mathbf{-}} \mathbf{2\,400} = 2\,400 + m \mathbin{\mathbf{-}} \mathbf{2\,400}
$$

$$
800 = m
$$

**Svar:** Den fasta avgiften är 800 kr.

**c)** Vi sätter in $k = 80$ och $m = 800$ i $y = kx + m$.

Kontroll med $x = 80$: $80 \cdot 80 + 800 = 7\,200$, och det stämmer med uppgiften.

**Svar:** $y = 80x + 800$
:::
:::

::: variant restaurang
**En matvagn säljer mat på en festival. Ägaren betalar en fast avgift för platsen och sedan en avgift för varje såld portion. 60 portioner ger avgiften 1 500 kr och 100 portioner ger avgiften 2 100 kr. Den sammanlagda avgiften $y$ kr för $x$ portioner är en linjär funktion.<br>a) Hur stor är avgiften för en portion?<br>b) Hur stor är avgiften för platsen?<br>c) Skriv en formel för $y$.**

::: handskrift
typ: ma1a-tvapunkt
variant: restaurang
:::

::: textlosning
**a)** Det är $k$ som söks. Vi delar ändringen i $y$ med ändringen i $x$:

$$
k = \dfrac{\Delta y}{\Delta x} = \dfrac{2\,100 - 1\,500}{100 - 60} = \dfrac{600}{40} = 15
$$

**Svar:** Avgiften är 15 kr per portion.

**b)** Det är $m$ som söks. Vi vet att $x = 60$ ger $y = 1\,500$. Vi sätter in det i $y = 15x + m$:

$$
1\,500 = 15 \cdot 60 + m
$$

$$
1\,500 = 900 + m
$$

Vi subtraherar 900 i båda led:

$$
1\,500 \mathbin{\mathbf{-}} \mathbf{900} = 900 + m \mathbin{\mathbf{-}} \mathbf{900}
$$

$$
600 = m
$$

**Svar:** Avgiften för platsen är 600 kr.

**c)** Vi sätter in $k = 15$ och $m = 600$ i $y = kx + m$.

Kontroll med $x = 100$: $15 \cdot 100 + 600 = 2\,100$, och det stämmer med uppgiften.

**Svar:** $y = 15x + 600$
:::
:::

::: variant vvs
**Ett företag borrar hål för bergvärme. Priset är en fast avgift för att ställa upp borriggen och sedan ett pris per meter. Ett hål på 120 m kostar 41 000 kr och ett hål på 180 m kostar 59 000 kr. Kostnaden $y$ kr för $x$ meter är en linjär funktion.<br>a) Hur mycket kostar det att borra en meter?<br>b) Hur stor är den fasta avgiften?<br>c) Skriv en formel för $y$.**

::: handskrift
typ: ma1a-tvapunkt
variant: vvs
:::

::: textlosning
**a)** Det är $k$ som söks. Vi delar ändringen i $y$ med ändringen i $x$:

$$
k = \dfrac{\Delta y}{\Delta x} = \dfrac{59\,000 - 41\,000}{180 - 120} = \dfrac{18\,000}{60} = 300
$$

**Svar:** Det kostar 300 kr att borra en meter.

**b)** Det är $m$ som söks. Vi vet att $x = 120$ ger $y = 41\,000$. Vi sätter in det i $y = 300x + m$:

$$
41\,000 = 300 \cdot 120 + m
$$

$$
41\,000 = 36\,000 + m
$$

Vi subtraherar 36 000 i båda led:

$$
41\,000 \mathbin{\mathbf{-}} \mathbf{36\,000} = 36\,000 + m \mathbin{\mathbf{-}} \mathbf{36\,000}
$$

$$
5\,000 = m
$$

**Svar:** Den fasta avgiften är 5 000 kr.

**c)** Vi sätter in $k = 300$ och $m = 5\,000$ i $y = kx + m$.

Kontroll med $x = 180$: $300 \cdot 180 + 5\,000 = 59\,000$, och det stämmer med uppgiften.

**Svar:** $y = 300x + 5\,000$
:::
:::

::: variant vard
**En kommun kör ut matlådor till äldre. De äldre betalar en fast avgift per månad och sedan ett pris för varje matlåda. 12 matlådor kostar 980 kr och 20 matlådor kostar 1 500 kr. Kostnaden $y$ kr för $x$ matlådor är en linjär funktion.<br>a) Hur mycket kostar en matlåda?<br>b) Hur stor är den fasta avgiften?<br>c) Skriv en formel för $y$.**

::: handskrift
typ: ma1a-tvapunkt
variant: vard
:::

::: textlosning
**a)** Det är $k$ som söks. Vi delar ändringen i $y$ med ändringen i $x$:

$$
k = \dfrac{\Delta y}{\Delta x} = \dfrac{1\,500 - 980}{20 - 12} = \dfrac{520}{8} = 65
$$

**Svar:** En matlåda kostar 65 kr.

**b)** Det är $m$ som söks. Vi vet att $x = 12$ ger $y = 980$. Vi sätter in det i $y = 65x + m$:

$$
980 = 65 \cdot 12 + m
$$

$$
980 = 780 + m
$$

Vi subtraherar 780 i båda led:

$$
980 \mathbin{\mathbf{-}} \mathbf{780} = 780 + m \mathbin{\mathbf{-}} \mathbf{780}
$$

$$
200 = m
$$

**Svar:** Den fasta avgiften är 200 kr.

**c)** Vi sätter in $k = 65$ och $m = 200$ i $y = kx + m$.

Kontroll med $x = 20$: $65 \cdot 20 + 200 = 1\,500$, och det stämmer med uppgiften.

**Svar:** $y = 65x + 200$
:::
:::
:::

## När något minskar

En linjär funktion kan också beskriva något som minskar lika mycket hela
tiden, till exempel vattnet i en tank som töms. Då är $k$ negativt.

Från början finns det 50 liter i tanken, och varje minut rinner det ut 8 liter.
Efter $x$ minuter finns det $y = -8x + 50$ liter kvar. Oftast är det lättare att
skriva startvärdet först: $y = 50 - 8x$. När tanken är tom är $y = 0$.

::: exempel "Exempel 3 — När tar det slut? (Mellan)"
hjälpmedel: räknare
::: variant standard
**Moa laddar sitt busskort med 640 kr. Varje resa kostar 32 kr.<br>a) Skriv en formel för beloppet $y$ kr som finns kvar på kortet efter $x$ resor.<br>b) Hur mycket finns kvar efter 12 resor?<br>c) Efter hur många resor är kortet tomt?**

::: handskrift
typ: ma1a-tarslut
variant: standard
:::

::: textlosning
**a)** Från början finns det 640 kr, så $m = 640$. För varje resa minskar $y$ med 32, så $k = -32$.

**Svar:** $y = 640 - 32x$

**b)** Vi sätter in $x = 12$ i formeln $y = 640 - 32x$:

$$
y = 640 - 32 \cdot 12 = 640 - 384 = 256
$$

**Svar:** Det finns 256 kr kvar.

**c)** När det är slut är $y = 0$. Vi sätter in det i formeln $y = 640 - 32x$ och får en ekvation:

$$
0 = 640 - 32x
$$

Vi adderar $32x$ i båda led:

$$
0 \mathbin{\mathbf{+}} \mathbf{32}\boldsymbol{x} = 640 - 32x \mathbin{\mathbf{+}} \mathbf{32}\boldsymbol{x}
$$

$$
32x = 640
$$

Vi dividerar båda led med 32:

$$
\dfrac{32x}{\mathbf{32}} = \dfrac{640}{\mathbf{32}}
$$

$$
x = 20
$$

Kontroll: $32 \cdot 20 = 640$

**Svar:** Kortet är tomt efter 20 resor.
:::
:::

::: variant barn
**Fritids har 4 800 kr till pysselmaterial för terminen. Varje vecka köper de material för 300 kr.<br>a) Skriv en formel för beloppet $y$ kr som finns kvar efter $x$ veckor.<br>b) Hur mycket finns kvar efter 6 veckor?<br>c) Efter hur många veckor är pengarna slut?**

::: handskrift
typ: ma1a-tarslut
variant: barn
:::

::: textlosning
**a)** Från början finns det 4 800 kr, så $m = 4\,800$. För varje vecka minskar $y$ med 300, så $k = -300$.

**Svar:** $y = 4\,800 - 300x$

**b)** Vi sätter in $x = 6$ i formeln $y = 4\,800 - 300x$:

$$
y = 4\,800 - 300 \cdot 6 = 4\,800 - 1\,800 = 3\,000
$$

**Svar:** Det finns 3 000 kr kvar.

**c)** När det är slut är $y = 0$. Vi sätter in det i formeln $y = 4\,800 - 300x$ och får en ekvation:

$$
0 = 4\,800 - 300x
$$

Vi adderar $300x$ i båda led:

$$
0 \mathbin{\mathbf{+}} \mathbf{300}\boldsymbol{x} = 4\,800 - 300x \mathbin{\mathbf{+}} \mathbf{300}\boldsymbol{x}
$$

$$
300x = 4\,800
$$

Vi dividerar båda led med 300:

$$
\dfrac{300x}{\mathbf{300}} = \dfrac{4\,800}{\mathbf{300}}
$$

$$
x = 16
$$

Kontroll: $300 \cdot 16 = 4\,800$

**Svar:** Pengarna är slut efter 16 veckor.
:::
:::

::: variant bygg
**En dieseltank på en byggarbetsplats innehåller 900 liter. En hjullastare drar 12 liter diesel per timme.<br>a) Skriv en formel för mängden diesel $y$ liter som finns kvar när hjullastaren har kört i $x$ timmar.<br>b) Hur mycket finns kvar efter 55 timmar?<br>c) Efter hur många timmar är dieseln slut?**

::: handskrift
typ: ma1a-tarslut
variant: bygg
:::

::: textlosning
**a)** Från början finns det 900 liter, så $m = 900$. För varje timme minskar $y$ med 12, så $k = -12$.

**Svar:** $y = 900 - 12x$

**b)** Vi sätter in $x = 55$ i formeln $y = 900 - 12x$:

$$
y = 900 - 12 \cdot 55 = 900 - 660 = 240
$$

**Svar:** Det finns 240 liter kvar.

**c)** När det är slut är $y = 0$. Vi sätter in det i formeln $y = 900 - 12x$ och får en ekvation:

$$
0 = 900 - 12x
$$

Vi adderar $12x$ i båda led:

$$
0 \mathbin{\mathbf{+}} \mathbf{12}\boldsymbol{x} = 900 - 12x \mathbin{\mathbf{+}} \mathbf{12}\boldsymbol{x}
$$

$$
12x = 900
$$

Vi dividerar båda led med 12:

$$
\dfrac{12x}{\mathbf{12}} = \dfrac{900}{\mathbf{12}}
$$

$$
x = 75
$$

Kontroll: $12 \cdot 75 = 900$

**Svar:** Dieseln är slut efter 75 timmar.
:::
:::

::: variant el
**Batteriet i en elbil innehåller 60 kWh när det är fulladdat. Bilen använder 0,15 kWh per kilometer.<br>a) Skriv en formel för energin $y$ kWh som finns kvar i batteriet efter $x$ km.<br>b) Hur mycket finns kvar när bilen har kört 320 km?<br>c) Hur långt kan bilen köra innan batteriet är tomt?**

::: handskrift
typ: ma1a-tarslut
variant: el
:::

::: textlosning
**a)** Från början finns det 60 kWh, så $m = 60$. För varje kilometer minskar $y$ med 0,15, så $k = -0{,}15$.

**Svar:** $y = 60 - 0{,}15x$

**b)** Vi sätter in $x = 320$ i formeln $y = 60 - 0{,}15x$:

$$
y = 60 - 0{,}15 \cdot 320 = 60 - 48 = 12
$$

**Svar:** Det finns 12 kWh kvar.

**c)** När det är slut är $y = 0$. Vi sätter in det i formeln $y = 60 - 0{,}15x$ och får en ekvation:

$$
0 = 60 - 0{,}15x
$$

Vi adderar $0{,}15x$ i båda led:

$$
0 \mathbin{\mathbf{+}} \mathbf{0{,}15}\boldsymbol{x} = 60 - 0{,}15x \mathbin{\mathbf{+}} \mathbf{0{,}15}\boldsymbol{x}
$$

$$
0{,}15x = 60
$$

Vi dividerar båda led med 0,15:

$$
\dfrac{0{,}15x}{\mathbf{0{,}15}} = \dfrac{60}{\mathbf{0{,}15}}
$$

$$
x = 400
$$

Kontroll: $0{,}15 \cdot 400 = 60$

**Svar:** Bilen kan köra 400 km.
:::
:::

::: variant fordon
**En verkstad har ett fat med 200 liter spolarvätska. Till varje bil går det åt 2,5 liter.<br>a) Skriv en formel för mängden spolarvätska $y$ liter som finns kvar efter $x$ bilar.<br>b) Hur mycket finns kvar efter 30 bilar?<br>c) Efter hur många bilar är fatet tomt?**

::: handskrift
typ: ma1a-tarslut
variant: fordon
:::

::: textlosning
**a)** Från början finns det 200 liter, så $m = 200$. För varje bil minskar $y$ med 2,5, så $k = -2{,}5$.

**Svar:** $y = 200 - 2{,}5x$

**b)** Vi sätter in $x = 30$ i formeln $y = 200 - 2{,}5x$:

$$
y = 200 - 2{,}5 \cdot 30 = 200 - 75 = 125
$$

**Svar:** Det finns 125 liter kvar.

**c)** När det är slut är $y = 0$. Vi sätter in det i formeln $y = 200 - 2{,}5x$ och får en ekvation:

$$
0 = 200 - 2{,}5x
$$

Vi adderar $2{,}5x$ i båda led:

$$
0 \mathbin{\mathbf{+}} \mathbf{2{,}5}\boldsymbol{x} = 200 - 2{,}5x \mathbin{\mathbf{+}} \mathbf{2{,}5}\boldsymbol{x}
$$

$$
2{,}5x = 200
$$

Vi dividerar båda led med 2,5:

$$
\dfrac{2{,}5x}{\mathbf{2{,}5}} = \dfrac{200}{\mathbf{2{,}5}}
$$

$$
x = 80
$$

Kontroll: $2{,}5 \cdot 80 = 200$

**Svar:** Fatet är tomt efter 80 bilar.
:::
:::

::: variant frisor
**En salong öppnar en flaska med 1 000 ml balsam. Till varje kund går det åt 25 ml.<br>a) Skriv en formel för mängden balsam $y$ ml som finns kvar efter $x$ kunder.<br>b) Hur mycket finns kvar efter 30 kunder?<br>c) Efter hur många kunder är flaskan tom?**

::: handskrift
typ: ma1a-tarslut
variant: frisor
:::

::: textlosning
**a)** Från början finns det 1 000 ml, så $m = 1\,000$. För varje kund minskar $y$ med 25, så $k = -25$.

**Svar:** $y = 1\,000 - 25x$

**b)** Vi sätter in $x = 30$ i formeln $y = 1\,000 - 25x$:

$$
y = 1\,000 - 25 \cdot 30 = 1\,000 - 750 = 250
$$

**Svar:** Det finns 250 ml kvar.

**c)** När det är slut är $y = 0$. Vi sätter in det i formeln $y = 1\,000 - 25x$ och får en ekvation:

$$
0 = 1\,000 - 25x
$$

Vi adderar $25x$ i båda led:

$$
0 \mathbin{\mathbf{+}} \mathbf{25}\boldsymbol{x} = 1\,000 - 25x \mathbin{\mathbf{+}} \mathbf{25}\boldsymbol{x}
$$

$$
25x = 1\,000
$$

Vi dividerar båda led med 25:

$$
\dfrac{25x}{\mathbf{25}} = \dfrac{1\,000}{\mathbf{25}}
$$

$$
x = 40
$$

Kontroll: $25 \cdot 40 = 1\,000$

**Svar:** Flaskan är tom efter 40 kunder.
:::
:::

::: variant handel
**En butik har 480 förpackningar kaffe i lager. Varje dag säljs 24 förpackningar.<br>a) Skriv en formel för antalet förpackningar $y$ som finns kvar efter $x$ dagar.<br>b) Hur många finns kvar efter 15 dagar?<br>c) Efter hur många dagar är lagret tomt?**

::: handskrift
typ: ma1a-tarslut
variant: handel
:::

::: textlosning
**a)** Från början finns det 480 förpackningar, så $m = 480$. För varje dag minskar $y$ med 24, så $k = -24$.

**Svar:** $y = 480 - 24x$

**b)** Vi sätter in $x = 15$ i formeln $y = 480 - 24x$:

$$
y = 480 - 24 \cdot 15 = 480 - 360 = 120
$$

**Svar:** Det finns 120 förpackningar kvar.

**c)** När det är slut är $y = 0$. Vi sätter in det i formeln $y = 480 - 24x$ och får en ekvation:

$$
0 = 480 - 24x
$$

Vi adderar $24x$ i båda led:

$$
0 \mathbin{\mathbf{+}} \mathbf{24}\boldsymbol{x} = 480 - 24x \mathbin{\mathbf{+}} \mathbf{24}\boldsymbol{x}
$$

$$
24x = 480
$$

Vi dividerar båda led med 24:

$$
\dfrac{24x}{\mathbf{24}} = \dfrac{480}{\mathbf{24}}
$$

$$
x = 20
$$

Kontroll: $24 \cdot 20 = 480$

**Svar:** Lagret är tomt efter 20 dagar.
:::
:::

::: variant hotell
**Ett hotell har 1 200 vattenflaskor till gästernas rum. Varje dag går det åt 60 flaskor.<br>a) Skriv en formel för antalet flaskor $y$ som finns kvar efter $x$ dagar.<br>b) Hur många finns kvar efter 12 dagar?<br>c) Efter hur många dagar är flaskorna slut?**

::: handskrift
typ: ma1a-tarslut
variant: hotell
:::

::: textlosning
**a)** Från början finns det 1 200 flaskor, så $m = 1\,200$. För varje dag minskar $y$ med 60, så $k = -60$.

**Svar:** $y = 1\,200 - 60x$

**b)** Vi sätter in $x = 12$ i formeln $y = 1\,200 - 60x$:

$$
y = 1\,200 - 60 \cdot 12 = 1\,200 - 720 = 480
$$

**Svar:** Det finns 480 flaskor kvar.

**c)** När det är slut är $y = 0$. Vi sätter in det i formeln $y = 1\,200 - 60x$ och får en ekvation:

$$
0 = 1\,200 - 60x
$$

Vi adderar $60x$ i båda led:

$$
0 \mathbin{\mathbf{+}} \mathbf{60}\boldsymbol{x} = 1\,200 - 60x \mathbin{\mathbf{+}} \mathbf{60}\boldsymbol{x}
$$

$$
60x = 1\,200
$$

Vi dividerar båda led med 60:

$$
\dfrac{60x}{\mathbf{60}} = \dfrac{1\,200}{\mathbf{60}}
$$

$$
x = 20
$$

Kontroll: $60 \cdot 20 = 1\,200$

**Svar:** Flaskorna är slut efter 20 dagar.
:::
:::

::: variant industri
**En rulle med plåt väger 1 500 kg. En pressmaskin använder 60 kg plåt per timme.<br>a) Skriv en formel för mängden plåt $y$ kg som finns kvar på rullen efter $x$ timmar.<br>b) Hur mycket finns kvar efter 18 timmar?<br>c) Efter hur många timmar är plåten slut?**

::: handskrift
typ: ma1a-tarslut
variant: industri
:::

::: textlosning
**a)** Från början finns det 1 500 kg, så $m = 1\,500$. För varje timme minskar $y$ med 60, så $k = -60$.

**Svar:** $y = 1\,500 - 60x$

**b)** Vi sätter in $x = 18$ i formeln $y = 1\,500 - 60x$:

$$
y = 1\,500 - 60 \cdot 18 = 1\,500 - 1\,080 = 420
$$

**Svar:** Det finns 420 kg kvar.

**c)** När det är slut är $y = 0$. Vi sätter in det i formeln $y = 1\,500 - 60x$ och får en ekvation:

$$
0 = 1\,500 - 60x
$$

Vi adderar $60x$ i båda led:

$$
0 \mathbin{\mathbf{+}} \mathbf{60}\boldsymbol{x} = 1\,500 - 60x \mathbin{\mathbf{+}} \mathbf{60}\boldsymbol{x}
$$

$$
60x = 1\,500
$$

Vi dividerar båda led med 60:

$$
\dfrac{60x}{\mathbf{60}} = \dfrac{1\,500}{\mathbf{60}}
$$

$$
x = 25
$$

Kontroll: $60 \cdot 25 = 1\,500$

**Svar:** Plåten är slut efter 25 timmar.
:::
:::

::: variant natur
**En silo innehåller 18 ton foder. Djuren på gården äter 0,6 ton per dag.<br>a) Skriv en formel för mängden foder $y$ ton som finns kvar efter $x$ dagar.<br>b) Hur mycket finns kvar efter 25 dagar?<br>c) Efter hur många dagar är silon tom?**

::: handskrift
typ: ma1a-tarslut
variant: natur
:::

::: textlosning
**a)** Från början finns det 18 ton, så $m = 18$. För varje dag minskar $y$ med 0,6, så $k = -0{,}6$.

**Svar:** $y = 18 - 0{,}6x$

**b)** Vi sätter in $x = 25$ i formeln $y = 18 - 0{,}6x$:

$$
y = 18 - 0{,}6 \cdot 25 = 18 - 15 = 3
$$

**Svar:** Det finns 3 ton kvar.

**c)** När det är slut är $y = 0$. Vi sätter in det i formeln $y = 18 - 0{,}6x$ och får en ekvation:

$$
0 = 18 - 0{,}6x
$$

Vi adderar $0{,}6x$ i båda led:

$$
0 \mathbin{\mathbf{+}} \mathbf{0{,}6}\boldsymbol{x} = 18 - 0{,}6x \mathbin{\mathbf{+}} \mathbf{0{,}6}\boldsymbol{x}
$$

$$
0{,}6x = 18
$$

Vi dividerar båda led med 0,6:

$$
\dfrac{0{,}6x}{\mathbf{0{,}6}} = \dfrac{18}{\mathbf{0{,}6}}
$$

$$
x = 30
$$

Kontroll: $0{,}6 \cdot 30 = 18$

**Svar:** Silon är tom efter 30 dagar.
:::
:::

::: variant restaurang
**Ett kök har en säck med 25 kg ris. Varje dag går det åt 1,25 kg.<br>a) Skriv en formel för mängden ris $y$ kg som finns kvar efter $x$ dagar.<br>b) Hur mycket finns kvar efter 14 dagar?<br>c) Efter hur många dagar är riset slut?**

::: handskrift
typ: ma1a-tarslut
variant: restaurang
:::

::: textlosning
**a)** Från början finns det 25 kg, så $m = 25$. För varje dag minskar $y$ med 1,25, så $k = -1{,}25$.

**Svar:** $y = 25 - 1{,}25x$

**b)** Vi sätter in $x = 14$ i formeln $y = 25 - 1{,}25x$:

$$
y = 25 - 1{,}25 \cdot 14 = 25 - 17{,}5 = 7{,}5
$$

**Svar:** Det finns 7,5 kg kvar.

**c)** När det är slut är $y = 0$. Vi sätter in det i formeln $y = 25 - 1{,}25x$ och får en ekvation:

$$
0 = 25 - 1{,}25x
$$

Vi adderar $1{,}25x$ i båda led:

$$
0 \mathbin{\mathbf{+}} \mathbf{1{,}25}\boldsymbol{x} = 25 - 1{,}25x \mathbin{\mathbf{+}} \mathbf{1{,}25}\boldsymbol{x}
$$

$$
1{,}25x = 25
$$

Vi dividerar båda led med 1,25:

$$
\dfrac{1{,}25x}{\mathbf{1{,}25}} = \dfrac{25}{\mathbf{1{,}25}}
$$

$$
x = 20
$$

Kontroll: $1{,}25 \cdot 20 = 25$

**Svar:** Riset är slut efter 20 dagar.
:::
:::

::: variant vvs
**En oljetank till en villapanna innehåller 3 000 liter. På vintern går det åt 20 liter olja per dygn.<br>a) Skriv en formel för mängden olja $y$ liter som finns kvar efter $x$ dygn.<br>b) Hur mycket finns kvar efter 110 dygn?<br>c) Efter hur många dygn är tanken tom?**

::: handskrift
typ: ma1a-tarslut
variant: vvs
:::

::: textlosning
**a)** Från början finns det 3 000 liter, så $m = 3\,000$. För varje dygn minskar $y$ med 20, så $k = -20$.

**Svar:** $y = 3\,000 - 20x$

**b)** Vi sätter in $x = 110$ i formeln $y = 3\,000 - 20x$:

$$
y = 3\,000 - 20 \cdot 110 = 3\,000 - 2\,200 = 800
$$

**Svar:** Det finns 800 liter kvar.

**c)** När det är slut är $y = 0$. Vi sätter in det i formeln $y = 3\,000 - 20x$ och får en ekvation:

$$
0 = 3\,000 - 20x
$$

Vi adderar $20x$ i båda led:

$$
0 \mathbin{\mathbf{+}} \mathbf{20}\boldsymbol{x} = 3\,000 - 20x \mathbin{\mathbf{+}} \mathbf{20}\boldsymbol{x}
$$

$$
20x = 3\,000
$$

Vi dividerar båda led med 20:

$$
\dfrac{20x}{\mathbf{20}} = \dfrac{3\,000}{\mathbf{20}}
$$

$$
x = 150
$$

Kontroll: $20 \cdot 150 = 3\,000$

**Svar:** Tanken är tom efter 150 dygn.
:::
:::

::: variant vard
**En patient får dropp från en påse med 1 000 ml vätska. Droppet går med 125 ml per timme.<br>a) Skriv en formel för mängden vätska $y$ ml som finns kvar i påsen efter $x$ timmar.<br>b) Hur mycket finns kvar efter 5 timmar?<br>c) Efter hur många timmar är påsen tom?**

::: handskrift
typ: ma1a-tarslut
variant: vard
:::

::: textlosning
**a)** Från början finns det 1 000 ml, så $m = 1\,000$. För varje timme minskar $y$ med 125, så $k = -125$.

**Svar:** $y = 1\,000 - 125x$

**b)** Vi sätter in $x = 5$ i formeln $y = 1\,000 - 125x$:

$$
y = 1\,000 - 125 \cdot 5 = 1\,000 - 625 = 375
$$

**Svar:** Det finns 375 ml kvar.

**c)** När det är slut är $y = 0$. Vi sätter in det i formeln $y = 1\,000 - 125x$ och får en ekvation:

$$
0 = 1\,000 - 125x
$$

Vi adderar $125x$ i båda led:

$$
0 \mathbin{\mathbf{+}} \mathbf{125}\boldsymbol{x} = 1\,000 - 125x \mathbin{\mathbf{+}} \mathbf{125}\boldsymbol{x}
$$

$$
125x = 1\,000
$$

Vi dividerar båda led med 125:

$$
\dfrac{125x}{\mathbf{125}} = \dfrac{1\,000}{\mathbf{125}}
$$

$$
x = 8
$$

Kontroll: $125 \cdot 8 = 1\,000$

**Svar:** Påsen är tom efter 8 timmar.
:::
:::
:::

::: sammanfattning "Sammanfattning"
::: sampunkt "Linjär funktion"
- $y = kx + m$. Grafen är en rät linje.
- 20 kr per timme och 40 kr i startavgift: $y = 20x + 40$
- Är $m = 0$ är det en proportionalitet.
:::

::: sampunkt "Talen k och m"
- $m$ är startvärdet, $y$ när $x = 0$. Där skär linjen *y*-axeln.
- $k$ är lutningen, ändringen i $y$ när $x$ ökar med 1.
- Positivt $k$: uppåt åt höger. Negativt $k$: nedåt åt höger.
:::

::: sampunkt "Bestämma k och m"
- I en graf: läs av $m$ på *y*-axeln och rita ett trappsteg.
- Ur två värden: $k = \dfrac{\Delta y}{\Delta x} = \dfrac{140 - 80}{5 - 2} = 20$
- Sätt sedan in $x = 2$ och $y = 80$: $80 = 20 \cdot 2 + m$ ger $m = 40$.
:::

::: sampunkt "När något minskar"
- Då är $k$ negativt: $y = 50 - 8x$
- Slut betyder att $y = 0$.
- Lös ekvationen $0 = 50 - 8x$.
:::
:::
