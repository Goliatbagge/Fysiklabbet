---
id: ma2a-3.1
title: Funktionsbegreppet
course: Matematik nivå 2a
chapter: Andragradsfunktioner
chapterNumber: 3
section: '3.1'
---

# Funktionsbegreppet

I förra kapitlet beskrev vi räta linjer med formler som $y = 25x + 50$.
En sådan formel är ett exempel på en funktion. I det här kapitlet
undersöker vi funktioner mer generellt, och framför allt
andragradsfunktioner, vars grafer är böjda.

## Vad är en funktion?

En **funktion** är en regel som ger **exakt ett** värde på $y$ för varje
värde på $x$ som man sätter in. I stället för $y$ skriver man ofta
$f(x)$, som läses "$f$ av $x$":

$$
f(x) = 2x + 3
$$

Bokstaven $f$ är funktionens namn. I tillämpningar väljer man gärna en
bokstav som säger vad funktionen beskriver, till exempel $K(t)$ för en
kostnad som beror på tiden $t$.

::: formel "Funktionsvärde"
Uttrycket $f(4)$ betyder att man sätter in $x = 4$ i funktionen. Med
$f(x) = 2x + 3$ blir

$$
f(4) = 2 \cdot 4 + 3 = 11
$$

Talet 11 kallas **funktionsvärdet** för $x = 4$. Grafen till $f$ går
då genom punkten $(4, 11)$.
:::

Sätter man in ett negativt tal skrivs det inom parentes:
$f(-2) = 2 \cdot (-2) + 3 = -1$.

## Avläsa i en graf

Grafen till en funktion visar alla funktionsvärden på en gång.

- **Beräkna $f(2)$:** gå från $x = 2$ på $x$-axeln lodrätt till grafen
  och sedan vågrätt till $y$-axeln. Där står $f(2)$.
- **Lös $f(x) = 3$:** gå från $y = 3$ på $y$-axeln vågrätt till grafen
  och sedan lodrätt ned till $x$-axeln. Skär den vågräta linjen grafen på
  flera ställen finns det flera lösningar.

## Definitionsmängd och värdemängd

::: formel "Definitionsmängd och värdemängd"
- **Definitionsmängden** är alla värden på $x$ som får sättas in i
  funktionen.
- **Värdemängden** är alla värden som funktionen antar, alltså alla
  $y$-värden som grafen når.

Båda skrivs ofta med olikheter, till exempel $0 \leq x < 6$.
:::

I en graf syns definitionsmängden som hur långt grafen sträcker sig i
sidled, och värdemängden som hur långt den sträcker sig i höjdled. En
**ifylld ring** i grafens ände betyder att punkten hör till grafen, och en
**tom ring** att den inte gör det.

I tillämpningar är det verkligheten som sätter gränserna: en tid kan inte
vara negativ, och en tank rymmer bara en viss volym.

::: exempel "Exempel 1 — Funktionsvärden ur en formel"
hjälpmedel: utan
**Funktionen $f$ ges av $f(x) = 3x - 5$.<br>a) Beräkna $f(4)$.<br>b) Beräkna $f(-2)$.<br>c) Lös ekvationen $f(x) = 10$.**

::: handskrift
typ: ma2a-fxinsatt
:::

::: textlosning
a) Vi sätter in $x = 4$:

$$
f(4) = 3 \cdot 4 - 5 = 12 - 5 = 7
$$

**Svar:** $f(4) = 7$

b) Vi sätter in $x = -2$, inom parentes:

$$
f(-2) = 3 \cdot (-2) - 5 = -6 - 5 = -11
$$

**Svar:** $f(-2) = -11$

c) $f(x) = 10$ betyder att uttrycket ska vara lika med 10:

$$
3x - 5 = 10
$$

Vi adderar 5 i båda led:

$$
3x = 15
$$

Vi dividerar båda led med 3:

$$
x = 5
$$

**Svar:** $x = 5$
:::
:::

::: exempel "Exempel 2 — Läs av i grafen"
hjälpmedel: utan
**Figuren visar grafen till funktionen $f$.<br>a) Bestäm $f(4)$.<br>b) Lös ekvationen $f(x) = -3$.<br>c) Lös ekvationen $f(a + 1) = -4$.<br>d) Ange funktionens definitionsmängd och värdemängd.**

::: figur
<svg viewBox="-15 -27 282 372" width="383" height="505" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="Grafen till en funktion f. Den börjar i en ifylld ring i punkten 0 och 5 på y-axeln, går ned till sin lägsta punkt 3 och minus 4 och upp till en tom ring i punkten 6 och 5. Grafen skär x-axeln i 1 och 5."><line x1="0" y1="0" x2="0" y2="330" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="30" y1="0" x2="30" y2="330" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="60" y1="0" x2="60" y2="330" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="90" y1="0" x2="90" y2="330" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="120" y1="0" x2="120" y2="330" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="150" y1="0" x2="150" y2="330" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="180" y1="0" x2="180" y2="330" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="210" y1="0" x2="210" y2="330" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="240" y1="0" x2="240" y2="330" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0" y1="330" x2="240" y2="330" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0" y1="300" x2="240" y2="300" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0" y1="270" x2="240" y2="270" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0" y1="240" x2="240" y2="240" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0" y1="210" x2="240" y2="210" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0" y1="180" x2="240" y2="180" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0" y1="150" x2="240" y2="150" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0" y1="120" x2="240" y2="120" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0" y1="90" x2="240" y2="90" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0" y1="60" x2="240" y2="60" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0" y1="30" x2="240" y2="30" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0" y1="0" x2="240" y2="0" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="-10" y1="180" x2="256" y2="180" stroke="#1f2530" stroke-width="1.6"/><polygon points="264,180 254,175.5 254,184.5" fill="#1f2530"/><line x1="30" y1="340" x2="30" y2="-10" stroke="#1f2530" stroke-width="1.6"/><polygon points="30,-18 25.5,-8 34.5,-8" fill="#1f2530"/><text x="264" y="172" font-size="14" text-anchor="end" fill="#1f2530"><tspan font-style="italic">x</tspan></text><text x="39" y="-12" font-size="14" text-anchor="start" fill="#1f2530"><tspan font-style="italic">y</tspan></text><text x="90" y="196" font-size="12" text-anchor="middle" fill="#1f2530">2</text><text x="120" y="196" font-size="12" text-anchor="middle" fill="#1f2530">3</text><text x="150" y="196" font-size="12" text-anchor="middle" fill="#1f2530">4</text><text x="210" y="196" font-size="12" text-anchor="middle" fill="#1f2530">6</text><text x="240" y="196" font-size="12" text-anchor="middle" fill="#1f2530">7</text><text x="24" y="334" font-size="12" text-anchor="end" fill="#1f2530">−5</text><text x="24" y="304" font-size="12" text-anchor="end" fill="#1f2530">−4</text><text x="24" y="274" font-size="12" text-anchor="end" fill="#1f2530">−3</text><text x="24" y="244" font-size="12" text-anchor="end" fill="#1f2530">−2</text><text x="24" y="214" font-size="12" text-anchor="end" fill="#1f2530">−1</text><text x="24" y="154" font-size="12" text-anchor="end" fill="#1f2530">1</text><text x="24" y="124" font-size="12" text-anchor="end" fill="#1f2530">2</text><text x="24" y="94" font-size="12" text-anchor="end" fill="#1f2530">3</text><text x="24" y="64" font-size="12" text-anchor="end" fill="#1f2530">4</text><text x="24" y="34" font-size="12" text-anchor="end" fill="#1f2530">5</text><text x="24" y="4" font-size="12" text-anchor="end" fill="#1f2530">6</text><text x="24" y="196" font-size="12" text-anchor="end" fill="#1f2530">0</text><path d="M30.0 30.0 L33.0 47.7 L36.0 64.8 L39.0 81.3 L42.0 97.2 L45.0 112.5 L48.0 127.2 L51.0 141.3 L54.0 154.8 L57.0 167.7 L60.0 180.0 L63.0 191.7 L66.0 202.8 L69.0 213.3 L72.0 223.2 L75.0 232.5 L78.0 241.2 L81.0 249.3 L84.0 256.8 L87.0 263.7 L90.0 270.0 L93.0 275.7 L96.0 280.8 L99.0 285.3 L102.0 289.2 L105.0 292.5 L108.0 295.2 L111.0 297.3 L114.0 298.8 L117.0 299.7 L120.0 300.0 L123.0 299.7 L126.0 298.8 L129.0 297.3 L132.0 295.2 L135.0 292.5 L138.0 289.2 L141.0 285.3 L144.0 280.8 L147.0 275.7 L150.0 270.0 L153.0 263.7 L156.0 256.8 L159.0 249.3 L162.0 241.2 L165.0 232.5 L168.0 223.2 L171.0 213.3 L174.0 202.8 L177.0 191.7 L180.0 180.0 L183.0 167.7 L186.0 154.8 L189.0 141.3 L192.0 127.2 L195.0 112.5 L198.0 97.2 L201.0 81.3 L204.0 64.8 L207.0 47.7 L210.0 30.0" fill="none" stroke="#2563c9" stroke-width="2.2" stroke-linejoin="round"/><circle cx="30" cy="30" r="4" fill="#2563c9" stroke="#2563c9" stroke-width="1.8"/><circle cx="210" cy="30" r="4" fill="#f7f2e8" stroke="#2563c9" stroke-width="1.8"/></svg>
:::

::: handskrift
typ: ma2a-fxgraf
:::

::: textlosning
a) Vi går från $x = 4$ lodrätt till grafen och sedan vågrätt till $y$-axeln. Där står $-3$.

**Svar:** $f(4) = -3$

b) Vi går från $y = -3$ vågrätt och ser var linjen skär grafen. Det sker
på två ställen, vid $x = 2$ och $x = 4$.

**Svar:** $x = 2$ och $x = 4$

c) Grafen når $y = -4$ bara i sin lägsta punkt, där $x = 3$. Det som står
inom parentesen måste alltså vara 3:

$$
a + 1 = 3
$$

Vi subtraherar 1 i båda led:

$$
a = 2
$$

**Svar:** $a = 2$

d) Grafen börjar i en ifylld ring vid $x = 0$ och slutar i en tom ring
vid $x = 6$, så $x = 6$ hör inte till definitionsmängden. Den lägsta
punkten har $y = -4$ och den högsta $y = 5$, i den ifyllda ringen.

**Svar:** Definitionsmängd $0 \leq x < 6$, värdemängd $-4 \leq f(x) \leq 5$
:::
:::

::: exempel "Exempel 3 — Funktion i ett sammanhang"
hjälpmedel: utan
::: variant standard
**Att hyra en släpvagn kostar 200 kr i grundavgift och 50 kr per timme. Kostnaden i kronor för $t$ timmar är $K(t) = 200 + 50t$. Släpvagnen får hyras i högst 6 timmar.<br>a) Beräkna $K(4)$ och förklara vad svaret betyder.<br>b) Ange funktionens definitionsmängd.<br>c) Ange funktionens värdemängd.**

::: handskrift
typ: ma2a-defmangd
variant: standard
:::

::: textlosning
a) Vi sätter in $t = 4$ i formeln:

$$ K(4) = 200 + 50 \cdot 4 = 200 + 200 = 400 $$

**Svar:** $K(4) = 400$. Att hyra släpvagnen i 4 timmar kostar 400 kr.

b) Definitionsmängden är de värden på $t$ som får sättas in. Tiden kan inte vara negativ, och släpvagnen får hyras i högst 6 timmar.

**Svar:** $0 \leq t \leq 6$

c) Kostnaden ökar när $t$ ökar. Det minsta värdet fås när $t = 0$ och det största när $t = 6$:

$$ K(0) = 200 $$

$$ K(6) = 200 + 50 \cdot 6 = 500 $$

**Svar:** $200 \leq K(t) \leq 500$
:::
:::

::: variant barn
**Fritidshemmet hyr en hoppborg för 400 kr i grundavgift och 100 kr per timme. Kostnaden i kronor för $t$ timmar är $K(t) = 400 + 100t$. Hoppborgen får hyras i högst 5 timmar.<br>a) Beräkna $K(3)$ och förklara vad svaret betyder.<br>b) Ange funktionens definitionsmängd.<br>c) Ange funktionens värdemängd.**

::: handskrift
typ: ma2a-defmangd
variant: barn
:::

::: textlosning
a) Vi sätter in $t = 3$ i formeln:

$$ K(3) = 400 + 100 \cdot 3 = 400 + 300 = 700 $$

**Svar:** $K(3) = 700$. Att hyra hoppborgen i 3 timmar kostar 700 kr.

b) Definitionsmängden är de värden på $t$ som får sättas in. Tiden kan inte vara negativ, och hoppborgen får hyras i högst 5 timmar.

**Svar:** $0 \leq t \leq 5$

c) Kostnaden ökar när $t$ ökar. Det minsta värdet fås när $t = 0$ och det största när $t = 5$:

$$ K(0) = 400 $$

$$ K(5) = 400 + 100 \cdot 5 = 900 $$

**Svar:** $400 \leq K(t) \leq 900$
:::
:::

::: variant bygg
**Att hyra en minigrävare kostar 600 kr i startavgift och 350 kr per timme. Kostnaden i kronor för $t$ timmar är $K(t) = 600 + 350t$. Grävaren hyrs ut i högst 8 timmar per dag.<br>a) Beräkna $K(6)$ och förklara vad svaret betyder.<br>b) Ange funktionens definitionsmängd.<br>c) Ange funktionens värdemängd.**

::: handskrift
typ: ma2a-defmangd
variant: bygg
:::

::: textlosning
a) Vi sätter in $t = 6$ i formeln:

$$ K(6) = 600 + 350 \cdot 6 = 600 + 2\,100 = 2\,700 $$

**Svar:** $K(6) = 2\,700$. Att hyra grävaren i 6 timmar kostar 2 700 kr.

b) Definitionsmängden är de värden på $t$ som får sättas in. Tiden kan inte vara negativ, och grävaren hyrs ut i högst 8 timmar.

**Svar:** $0 \leq t \leq 8$

c) Kostnaden ökar när $t$ ökar. Det minsta värdet fås när $t = 0$ och det största när $t = 8$:

$$ K(0) = 600 $$

$$ K(8) = 600 + 350 \cdot 8 = 3\,400 $$

**Svar:** $600 \leq K(t) \leq 3\,400$
:::
:::

::: variant el
**En elbil laddas. När laddningen börjar finns 20 kWh i batteriet, och laddaren ger 7 kWh per timme. Energin i kWh efter $t$ timmar är $E(t) = 20 + 7t$. Batteriet rymmer 62 kWh, så laddningen pågår i högst 6 timmar.<br>a) Beräkna $E(4)$ och förklara vad svaret betyder.<br>b) Ange funktionens definitionsmängd.<br>c) Ange funktionens värdemängd.**

::: handskrift
typ: ma2a-defmangd
variant: el
:::

::: textlosning
a) Vi sätter in $t = 4$ i formeln:

$$ E(4) = 20 + 7 \cdot 4 = 20 + 28 = 48 $$

**Svar:** $E(4) = 48$. Efter 4 timmars laddning finns 48 kWh i batteriet.

b) Definitionsmängden är de värden på $t$ som får sättas in. Tiden kan inte vara negativ, och laddningen pågår i högst 6 timmar.

**Svar:** $0 \leq t \leq 6$

c) Energin ökar när $t$ ökar. Det minsta värdet fås när $t = 0$ och det största när $t = 6$:

$$ E(0) = 20 $$

$$ E(6) = 20 + 7 \cdot 6 = 62 $$

**Svar:** $20 \leq E(t) \leq 62$
:::
:::

::: variant fordon
**Att hyra en lastbil kostar 900 kr per dygn och 12 kr per kilometer. Kostnaden i kronor för ett dygn då man kör $s$ km är $K(s) = 900 + 12s$. Under ett dygn får man köra högst 300 km.<br>a) Beräkna $K(150)$ och förklara vad svaret betyder.<br>b) Ange funktionens definitionsmängd.<br>c) Ange funktionens värdemängd.**

::: handskrift
typ: ma2a-defmangd
variant: fordon
:::

::: textlosning
a) Vi sätter in $s = 150$ i formeln:

$$ K(150) = 900 + 12 \cdot 150 = 900 + 1\,800 = 2\,700 $$

**Svar:** $K(150) = 2\,700$. Att köra 150 km under dygnet kostar 2 700 kr.

b) Definitionsmängden är de värden på $s$ som får sättas in. Sträckan kan inte vara negativ, och man får köra högst 300 km.

**Svar:** $0 \leq s \leq 300$

c) Kostnaden ökar när $s$ ökar. Det minsta värdet fås när $s = 0$ och det största när $s = 300$:

$$ K(0) = 900 $$

$$ K(300) = 900 + 12 \cdot 300 = 4\,500 $$

**Svar:** $900 \leq K(s) \leq 4\,500$
:::
:::

::: variant frisor
**En salong hyr ut en arbetsplats för 150 kr i grundavgift och 90 kr per timme. Kostnaden i kronor för $t$ timmar är $K(t) = 150 + 90t$. Arbetsplatsen hyrs ut i högst 8 timmar per dag.<br>a) Beräkna $K(5)$ och förklara vad svaret betyder.<br>b) Ange funktionens definitionsmängd.<br>c) Ange funktionens värdemängd.**

::: handskrift
typ: ma2a-defmangd
variant: frisor
:::

::: textlosning
a) Vi sätter in $t = 5$ i formeln:

$$ K(5) = 150 + 90 \cdot 5 = 150 + 450 = 600 $$

**Svar:** $K(5) = 600$. Att hyra arbetsplatsen i 5 timmar kostar 600 kr.

b) Definitionsmängden är de värden på $t$ som får sättas in. Tiden kan inte vara negativ, och arbetsplatsen hyrs ut i högst 8 timmar.

**Svar:** $0 \leq t \leq 8$

c) Kostnaden ökar när $t$ ökar. Det minsta värdet fås när $t = 0$ och det största när $t = 8$:

$$ K(0) = 150 $$

$$ K(8) = 150 + 90 \cdot 8 = 870 $$

**Svar:** $150 \leq K(t) \leq 870$
:::
:::

::: variant handel
**En butik hyr en reklamskylt för 300 kr i startavgift och 40 kr per dag. Kostnaden i kronor för $d$ dagar är $K(d) = 300 + 40d$. Skylten hyrs ut i högst 30 dagar.<br>a) Beräkna $K(14)$ och förklara vad svaret betyder.<br>b) Ange funktionens definitionsmängd.<br>c) Ange funktionens värdemängd.**

::: handskrift
typ: ma2a-defmangd
variant: handel
:::

::: textlosning
a) Vi sätter in $d = 14$ i formeln:

$$ K(14) = 300 + 40 \cdot 14 = 300 + 560 = 860 $$

**Svar:** $K(14) = 860$. Att hyra skylten i 14 dagar kostar 860 kr.

b) Definitionsmängden är de värden på $d$ som får sättas in. Antalet dagar kan inte vara negativt, och skylten hyrs ut i högst 30 dagar.

**Svar:** $0 \leq d \leq 30$

c) Kostnaden ökar när $d$ ökar. Det minsta värdet fås när $d = 0$ och det största när $d = 30$:

$$ K(0) = 300 $$

$$ K(30) = 300 + 40 \cdot 30 = 1\,500 $$

**Svar:** $300 \leq K(d) \leq 1\,500$
:::
:::

::: variant hotell
**Hotellet hyr ut ett konferensrum för 800 kr i grundavgift och 250 kr per timme. Kostnaden i kronor för $t$ timmar är $K(t) = 800 + 250t$. Rummet hyrs ut i högst 9 timmar per dag.<br>a) Beräkna $K(4)$ och förklara vad svaret betyder.<br>b) Ange funktionens definitionsmängd.<br>c) Ange funktionens värdemängd.**

::: handskrift
typ: ma2a-defmangd
variant: hotell
:::

::: textlosning
a) Vi sätter in $t = 4$ i formeln:

$$ K(4) = 800 + 250 \cdot 4 = 800 + 1\,000 = 1\,800 $$

**Svar:** $K(4) = 1\,800$. Att hyra rummet i 4 timmar kostar 1 800 kr.

b) Definitionsmängden är de värden på $t$ som får sättas in. Tiden kan inte vara negativ, och rummet hyrs ut i högst 9 timmar.

**Svar:** $0 \leq t \leq 9$

c) Kostnaden ökar när $t$ ökar. Det minsta värdet fås när $t = 0$ och det största när $t = 9$:

$$ K(0) = 800 $$

$$ K(9) = 800 + 250 \cdot 9 = 3\,050 $$

**Svar:** $800 \leq K(t) \leq 3\,050$
:::
:::

::: variant industri
**En tank innehåller 10 liter olja och fylls på med 4 liter per minut. Volymen i liter efter $t$ minuter är $V(t) = 10 + 4t$. Tanken rymmer 50 liter, så påfyllningen pågår i högst 10 minuter.<br>a) Beräkna $V(6)$ och förklara vad svaret betyder.<br>b) Ange funktionens definitionsmängd.<br>c) Ange funktionens värdemängd.**

::: handskrift
typ: ma2a-defmangd
variant: industri
:::

::: textlosning
a) Vi sätter in $t = 6$ i formeln:

$$ V(6) = 10 + 4 \cdot 6 = 10 + 24 = 34 $$

**Svar:** $V(6) = 34$. Efter 6 minuter finns 34 liter olja i tanken.

b) Definitionsmängden är de värden på $t$ som får sättas in. Tiden kan inte vara negativ, och påfyllningen pågår i högst 10 minuter.

**Svar:** $0 \leq t \leq 10$

c) Volymen ökar när $t$ ökar. Det minsta värdet fås när $t = 0$ och det största när $t = 10$:

$$ V(0) = 10 $$

$$ V(10) = 10 + 4 \cdot 10 = 50 $$

**Svar:** $10 \leq V(t) \leq 50$
:::
:::

::: variant natur
**Ett vattenkar till korna innehåller 200 liter och fylls på med 25 liter per minut. Volymen i liter efter $t$ minuter är $V(t) = 200 + 25t$. Karet rymmer 500 liter, så påfyllningen pågår i högst 12 minuter.<br>a) Beräkna $V(8)$ och förklara vad svaret betyder.<br>b) Ange funktionens definitionsmängd.<br>c) Ange funktionens värdemängd.**

::: handskrift
typ: ma2a-defmangd
variant: natur
:::

::: textlosning
a) Vi sätter in $t = 8$ i formeln:

$$ V(8) = 200 + 25 \cdot 8 = 200 + 200 = 400 $$

**Svar:** $V(8) = 400$. Efter 8 minuter finns 400 liter vatten i karet.

b) Definitionsmängden är de värden på $t$ som får sättas in. Tiden kan inte vara negativ, och påfyllningen pågår i högst 12 minuter.

**Svar:** $0 \leq t \leq 12$

c) Volymen ökar när $t$ ökar. Det minsta värdet fås när $t = 0$ och det största när $t = 12$:

$$ V(0) = 200 $$

$$ V(12) = 200 + 25 \cdot 12 = 500 $$

**Svar:** $200 \leq V(t) \leq 500$
:::
:::

::: variant restaurang
**En ugn har temperaturen 20 °C när den slås på och blir 15 °C varmare per minut. Temperaturen i °C efter $t$ minuter är $T(t) = 20 + 15t$. Ugnen slutar värmas vid 230 °C, alltså efter högst 14 minuter.<br>a) Beräkna $T(10)$ och förklara vad svaret betyder.<br>b) Ange funktionens definitionsmängd.<br>c) Ange funktionens värdemängd.**

::: handskrift
typ: ma2a-defmangd
variant: restaurang
:::

::: textlosning
a) Vi sätter in $t = 10$ i formeln:

$$ T(10) = 20 + 15 \cdot 10 = 20 + 150 = 170 $$

**Svar:** $T(10) = 170$. Efter 10 minuter är ugnen 170 °C varm.

b) Definitionsmängden är de värden på $t$ som får sättas in. Tiden kan inte vara negativ, och uppvärmningen pågår i högst 14 minuter.

**Svar:** $0 \leq t \leq 14$

c) Temperaturen ökar när $t$ ökar. Det minsta värdet fås när $t = 0$ och det största när $t = 14$:

$$ T(0) = 20 $$

$$ T(14) = 20 + 15 \cdot 14 = 230 $$

**Svar:** $20 \leq T(t) \leq 230$
:::
:::

::: variant vvs
**Att hyra en rörinspektionskamera kostar 400 kr i startavgift och 150 kr per timme. Kostnaden i kronor för $t$ timmar är $K(t) = 400 + 150t$. Kameran hyrs ut i högst 8 timmar per dag.<br>a) Beräkna $K(5)$ och förklara vad svaret betyder.<br>b) Ange funktionens definitionsmängd.<br>c) Ange funktionens värdemängd.**

::: handskrift
typ: ma2a-defmangd
variant: vvs
:::

::: textlosning
a) Vi sätter in $t = 5$ i formeln:

$$ K(5) = 400 + 150 \cdot 5 = 400 + 750 = 1\,150 $$

**Svar:** $K(5) = 1\,150$. Att hyra kameran i 5 timmar kostar 1 150 kr.

b) Definitionsmängden är de värden på $t$ som får sättas in. Tiden kan inte vara negativ, och kameran hyrs ut i högst 8 timmar.

**Svar:** $0 \leq t \leq 8$

c) Kostnaden ökar när $t$ ökar. Det minsta värdet fås när $t = 0$ och det största när $t = 8$:

$$ K(0) = 400 $$

$$ K(8) = 400 + 150 \cdot 8 = 1\,600 $$

**Svar:** $400 \leq K(t) \leq 1\,600$
:::
:::

::: variant vard
**En droppåse innehåller 500 ml och töms med 125 ml per timme. Volymen i ml som finns kvar efter $t$ timmar är $V(t) = 500 - 125t$. Påsen är tom efter 4 timmar.<br>a) Beräkna $V(2)$ och förklara vad svaret betyder.<br>b) Ange funktionens definitionsmängd.<br>c) Ange funktionens värdemängd.**

::: handskrift
typ: ma2a-defmangd
variant: vard
:::

::: textlosning
a) Vi sätter in $t = 2$ i formeln:

$$ V(2) = 500 - 125 \cdot 2 = 500 - 250 = 250 $$

**Svar:** $V(2) = 250$. Efter 2 timmar finns 250 ml kvar i påsen.

b) Definitionsmängden är de värden på $t$ som får sättas in. Tiden kan inte vara negativ, och efter 4 timmar är påsen tom.

**Svar:** $0 \leq t \leq 4$

c) Volymen minskar när $t$ ökar. Det största värdet fås när $t = 0$ och det minsta när $t = 4$:

$$ V(4) = 500 - 125 \cdot 4 = 0 $$

$$ V(0) = 500 $$

**Svar:** $0 \leq V(t) \leq 500$
:::
:::
:::

::: sammanfattning "Sammanfattning"
::: sampunkt "Funktion"
- Ger exakt ett $y$ för varje $x$.
- $f(x)$ läses "$f$ av $x$".
- Grafen visar alla funktionsvärden.
:::

::: sampunkt "Funktionsvärde"
- $f(4)$: sätt in $x = 4$.
- Negativa tal inom parentes.
- $f(4) = 11$ betyder punkten $(4, 11)$.
:::

::: sampunkt "Avläsa i graf"
- $f(2)$: från $x = 2$ till grafen, sedan till $y$-axeln.
- $f(x) = 3$: från $y = 3$ till grafen, sedan ned till $x$-axeln.
:::

::: sampunkt "Definitions- och värdemängd"
- Definitionsmängd: tillåtna $x$.
- Värdemängd: de $y$ som funktionen antar.
- Ifylld ring med, tom ring inte med.
:::
:::
