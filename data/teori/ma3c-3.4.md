---
id: ma3c-3.4
title: Derivatan av eˣ
course: Matematik fortsättning nivå 1c
chapter: Deriveringsregler
chapterNumber: 3
section: '3.4'
---

# Derivatan av eˣ

Vad har $f(x) = 2^x$ för derivata? Potensregeln kan vi inte använda. Den gäller för
**potensfunktioner** som $x^2$, där variabeln $x$ står i basen. I $2^x$ står variabeln i
exponenten, och en sådan funktion kallas en **exponentialfunktion**.

Vi går därför tillbaka till derivatans definition och undersöker exponentialfunktionen
$f(x) = a^x$, där basen $a$ är ett positivt tal. På vägen hittar vi en bas som gör
deriveringen ovanligt enkel.

## Derivatan av aˣ

Vi sätter in $f(x) = a^x$ i derivatans definition:

$$
f'(x) = \lim_{h \to 0} \frac{f(x+h) - f(x)}{h} = \lim_{h \to 0} \frac{a^{x+h} - a^x}{h}
$$

Enligt potenslagarna är $a^{x+h} = a^x \cdot a^h$:

$$
f'(x) = \lim_{h \to 0} \frac{a^x \cdot a^h - a^x}{h}
$$

Vi bryter ut $a^x$ i täljaren:

$$
f'(x) = \lim_{h \to 0} \frac{a^x(a^h - 1)}{h}
$$

Faktorn $a^x$ innehåller inget $h$. Den ändras inte när $h$ går mot 0, så vi kan skriva
den framför gränsvärdet:

$$
f'(x) = a^x \cdot \lim_{h \to 0} \frac{a^h - 1}{h}
$$

Gränsvärdet som är kvar innehåller inget $x$. Det är alltså ett tal, som bara beror på
basen $a$. Vi kallar talet $k$:

$$
f'(x) = a^x \cdot k \qquad \text{där } k = \lim_{h \to 0} \frac{a^h - 1}{h}
$$

Vi kan inte förkorta bort $h$, men vi kan uppskatta $k$ med räknaren. Vi väljer ett $h$
nära 0, till exempel $h = 0{,}0001$, och prövar några baser:

| Bas $a$ | $\dfrac{a^h - 1}{h}$ med $h = 0{,}0001$ | $k$ |
| --- | --- | --- |
| 2 | 0,693… | $\approx 0{,}69$ |
| 3 | 1,098… | $\approx 1{,}10$ |
| 100 | 4,606… | $\approx 4{,}61$ |

Funktionen $f(x) = 2^x$ har alltså derivatan $f'(x) \approx 2^x \cdot 0{,}69$, och
$f(x) = 3^x$ har derivatan $f'(x) \approx 3^x \cdot 1{,}10$. Derivatan av en
exponentialfunktion är alltså funktionen själv gånger ett tal, och talet beror på basen.

## Talet e

För basen 2 är $k$ mindre än 1, och för basen 3 är $k$ större än 1. Någonstans mellan 2
och 3 finns därför en bas där $k$ är exakt 1. Den basen kallas $e$.

Undersök själv: kurvan $y = a^x$ går alltid genom punkten $(0,\ 1)$, och där är lutningen
$a^0 \cdot k = k$. Dra i glidaren tills kurvans lutning i den punkten verkar vara 1.

::: graf
titel: f(x) = a^x
uttryck: a^x
ekvation: f(x) = {a}^x
a: 2, 1.2, 4, 0.1
x: -2, 2
y: -1, 5
:::

Hur stort är $e$? Med basen $e$ är $k = 1$, så för små värden på $h$ gäller

$$
\frac{e^h - 1}{h} \approx 1
$$

Vi multiplicerar båda led med $h$:

$$
e^h - 1 \approx h
$$

Vi adderar 1 till båda led:

$$
e^h \approx 1 + h
$$

Vi upphöjer båda led till $\dfrac{1}{h}$. I vänster led blir exponenten
$h \cdot \dfrac{1}{h} = 1$:

$$
e \approx (1 + h)^{1/h}
$$

Ju närmare 0 vi väljer $h$, desto bättre blir närmevärdet:

| $h$ | $(1 + h)^{1/h}$ |
| --- | --- |
| 0,1 | 2,5937… |
| 0,01 | 2,7048… |
| 0,001 | 2,7169… |
| 0,0001 | 2,7181… |
| 0,00001 | 2,7182… |

Talet $e$ är alltså ungefär 2,72. Precis som $\pi$ är $e$ ett irrationellt tal. Det kan
inte skrivas som en kvot av två heltal, och decimalerna tar aldrig slut:

$$
e = 2{,}71828\ldots \approx 2{,}72
$$

På räknaren finns en egen knapp för $e$, ofta märkt $e^x$.

## Funktionen eˣ är sin egen derivata

Derivatan av $f(x) = a^x$ är $f'(x) = a^x \cdot k$. Med $a = e$ och $k = 1$ får vi

$$
f'(x) = e^x \cdot 1 = e^x
$$

Funktionen $f(x) = e^x$ är alltså sin egen derivata.

::: formel "Derivatan av $f(x) = e^x$"
$$
\begin{aligned}
f(x) &= e^x \\
f'(x) &= e^x
\end{aligned}
$$

En konstant framför funktionen står kvar när vi deriverar:

$$
\begin{aligned}
f(x) &= C \cdot e^x \\
f'(x) &= C \cdot e^x
\end{aligned}
$$

- $e$ = ett irrationellt tal, $e \approx 2{,}72$
- $C$ = en konstant
:::

I grafen betyder det att kurvans lutning i varje punkt är lika med punktens
$y$-värde:

::: figur
<svg viewBox="4 0 212 226" width="286" height="305" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="Grafen till y = e upphöjt till x med två tangenter. I punkten där y = 1 går tangenten ett steg åt höger och ett steg uppåt. I punkten där y = 3 går tangenten ett steg åt höger och tre steg uppåt."><line x1="8" y1="214" x2="204" y2="214" stroke="#1f2530" stroke-width="1.4"/><polygon points="212,214 204,217.8 204,210.2" fill="#1f2530"/><line x1="82" y1="222" x2="82" y2="14" stroke="#1f2530" stroke-width="1.4"/><polygon points="82,6 85.8,14 78.2,14" fill="#1f2530"/><text x="207" y="206" text-anchor="middle" font-size="14" fill="#1f2530"><tspan font-style="italic">x</tspan></text><text x="74" y="16" text-anchor="end" font-size="14" fill="#1f2530"><tspan font-style="italic">y</tspan></text><line x1="82" y1="127" x2="134.7" y2="127" stroke="#1f2530" stroke-width="1" stroke-dasharray="4 3"/><text x="75" y="184" text-anchor="end" font-size="14" fill="#1f2530">1</text><text x="75" y="132" text-anchor="end" font-size="14" fill="#1f2530">3</text><line x1="34" y1="214" x2="146.8" y2="145.8" stroke="#c8324a" stroke-width="1.8"/><line x1="108.3" y1="174.8" x2="188.5" y2="29.6" stroke="#c8324a" stroke-width="1.8"/><polyline points="10,207.5 11.3,207.4 12.5,207.2 13.8,207 15,206.8 16.3,206.6 17.5,206.4 18.8,206.2 20,206 21.3,205.8 22.6,205.6 23.8,205.4 25.1,205.1 26.3,204.9 27.6,204.7 28.8,204.4 30.1,204.2 31.4,203.9 32.6,203.6 33.9,203.4 35.1,203.1 36.4,202.8 37.6,202.5 38.9,202.2 40.1,201.9 41.4,201.6 42.7,201.2 43.9,200.9 45.2,200.5 46.4,200.2 47.7,199.8 48.9,199.4 50.2,199 51.5,198.7 52.7,198.2 54,197.8 55.2,197.4 56.5,197 57.7,196.5 59,196 60.2,195.6 61.5,195.1 62.8,194.6 64,194.1 65.3,193.5 66.5,193 67.8,192.4 69,191.9 70.3,191.3 71.6,190.7 72.8,190.1 74.1,189.4 75.3,188.8 76.6,188.1 77.8,187.4 79.1,186.7 80.3,186 81.6,185.2 82.9,184.5 84.1,183.7 85.4,182.9 86.6,182.1 87.9,181.2 89.1,180.4 90.4,179.5 91.7,178.5 92.9,177.6 94.2,176.6 95.4,175.6 96.7,174.6 97.9,173.6 99.2,172.5 100.4,171.4 101.7,170.3 103,169.1 104.2,167.9 105.5,166.7 106.7,165.5 108,164.2 109.2,162.9 110.5,161.5 111.7,160.1 113,158.7 114.3,157.2 115.5,155.7 116.8,154.2 118,152.6 119.3,150.9 120.5,149.3 121.8,147.6 123.1,145.8 124.3,144 125.6,142.1 126.8,140.2 128.1,138.3 129.3,136.3 130.6,134.2 131.8,132.1 133.1,129.9 134.4,127.7 135.6,125.4 136.9,123 138.1,120.6 139.4,118.1 140.6,115.6 141.9,113 143.2,110.3 144.4,107.6 145.7,104.7 146.9,101.9 148.2,98.9 149.4,95.8 150.7,92.7 151.9,89.5 153.2,86.2 154.5,82.8 155.7,79.3 157,75.7 158.2,72.1 159.5,68.3 160.7,64.4 162,60.5 163.3,56.4 164.5,52.2 165.8,47.9 167,43.5 168.3,39 169.5,34.4 170.8,29.6 172,24.7 173.3,19.7" fill="none" stroke="#2563c9" stroke-width="2.2" stroke-linejoin="round"/><line x1="82" y1="185" x2="130" y2="185" stroke="#1f2530" stroke-width="1.4"/><line x1="130" y1="185" x2="130" y2="156" stroke="#1f2530" stroke-width="1.4"/><line x1="134.7" y1="127" x2="182.7" y2="127" stroke="#1f2530" stroke-width="1.4"/><line x1="182.7" y1="127" x2="182.7" y2="40" stroke="#1f2530" stroke-width="1.4"/><text x="106" y="200" text-anchor="middle" font-size="14" fill="#1f2530">1</text><text x="136" y="175.5" text-anchor="start" font-size="14" fill="#1f2530">1</text><text x="158.7" y="142" text-anchor="middle" font-size="14" fill="#1f2530">1</text><text x="188.7" y="88.5" text-anchor="start" font-size="14" fill="#1f2530">3</text><circle cx="82" cy="185" r="3.6" fill="#1f2530"/><circle cx="134.7" cy="127" r="3.6" fill="#1f2530"/><text x="132.4" y="37.1" text-anchor="middle" font-size="14" fill="#2563c9"><tspan font-style="italic">y</tspan> = <tspan font-style="italic">e</tspan><tspan font-size="10" dy="-5" font-style="italic">x</tspan></text></svg>

Där $y = 1$ är lutningen 1, och där $y = 3$ är lutningen 3.
:::

::: exempel "Exempel 1 — Derivera (Grund)"
hjälpmedel: utan
**Derivera<br>a)&nbsp;$f(x) = 3e^x$&emsp;&emsp;b)&nbsp;$f(x) = \dfrac{e^x}{2}$&emsp;&emsp;c)&nbsp;$f(x) = e - e^x$**

::: handskrift
typ: derivexp
:::

::: textlosning
**a)** Funktionen $e^x$ är sin egen derivata, och konstanten 3 står kvar:

$$
f'(x) = 3e^x
$$

**Svar:** $f'(x) = 3e^x$

**b)** Nämnaren 2 är ett tal. Den står kvar, och täljaren deriveras:

$$
f'(x) = \frac{e^x}{2}
$$

**Svar:** $f'(x) = \dfrac{e^x}{2}$

**c)** Den första termen är talet $e \approx 2{,}72$. Den innehåller inget $x$, så den är
en konstant och har derivatan 0. Den andra termen är sin egen derivata:

$$
f'(x) = 0 - e^x = -e^x
$$

**Svar:** $f'(x) = -e^x$
:::
:::

::: exempel "Exempel 2 — Bestäm derivatans värde (Grund)"
hjälpmedel: räknare
**Funktionen är $f(x) = \dfrac{5x^3}{3} + 3e^x$. Bestäm<br>a)&nbsp;$f'(0)$&emsp;&emsp;b)&nbsp;$f'(2)$, avrundat till en decimal.**

::: handskrift
typ: derivexpvarde
:::

::: textlosning
Vi deriverar term för term. Den första termen deriveras med potensregeln, och $3e^x$ är
sin egen derivata:

$$
f'(x) = \frac{15x^2}{3} + 3e^x = 5x^2 + 3e^x
$$

**a)** Vi sätter in $x = 0$. Kom ihåg att $e^0 = 1$, precis som för andra baser:

$$
f'(0) = 5 \cdot 0^2 + 3e^0
$$

$$
f'(0) = 0 + 3 \cdot 1 = 3
$$

**Svar:** $f'(0) = 3$

**b)** Vi sätter in $x = 2$:

$$
f'(2) = 5 \cdot 2^2 + 3e^2
$$

$$
f'(2) = 20 + 3e^2
$$

Nu behövs räknarens knapp för $e$:

$$
f'(2) = 42{,}167\ldots \approx 42{,}2
$$

**Svar:** $f'(2) \approx 42{,}2$
:::
:::

::: exempel "Exempel 3 — Lutningen utan att känna till *x* (Mellan)"
hjälpmedel: utan
**En punkt på kurvan $y = e^x + 2$ har $y$-koordinaten 7. Vilken lutning har kurvan i
punkten?**

::: handskrift
typ: derivexplutning
:::

::: textlosning
Lutningen är derivatans värde i punkten. Vi deriverar term för term. Konstanten 2 har
derivatan 0:

$$
y' = e^x
$$

Vi behöver alltså veta vad $e^x$ är i punkten. Det får vi ur $y$-koordinaten:

$$
e^x + 2 = 7
$$

Vi subtraherar 2 från båda led:

$$
e^x = 5
$$

Derivatan i punkten är just $e^x$, så $y' = 5$. Vi behöver aldrig räkna ut $x$.

Kontroll: kurvan $y = e^x + 2$ är kurvan $y = e^x$ flyttad 2 steg uppåt. I punkten på
$y = e^x$ är $y$-värdet 5 och lutningen 5, och lutningen ändras inte av flytten.

**Svar:** Lutningen är 5.
:::
:::

::: sammanfattning "Sammanfattning"

::: sampunkt "Exponentialfunktioner"
- I en **exponentialfunktion** $f(x) = a^x$ står variabeln i exponenten. Potensregeln gäller inte.
- Derivatan är $f'(x) = a^x \cdot k$, där talet $k$ beror på basen $a$.
- $k \approx 0{,}69$ för basen 2 och $k \approx 1{,}10$ för basen 3.
:::

::: sampunkt "Talet e"
- $e$ är den bas där $k = 1$.
- $e = 2{,}718\ldots \approx 2{,}72$ och är irrationellt, precis som $\pi$.
- $(1 + h)^{1/h}$ närmar sig $e$ när $h$ går mot 0.
:::

::: sampunkt "Deriveringsregeln"
- $f(x) = e^x$ ger $f'(x) = e^x$. Funktionen är **sin egen derivata**.
- $f(x) = C \cdot e^x$ ger $f'(x) = C \cdot e^x$.
- Kurvans lutning i en punkt är lika med $y$-värdet där.

::: figur
<svg viewBox="8 2 172 108" width="233" height="147" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="Grafen till y = e upphöjt till x med tangenten i en punkt. Tangenten går ett steg åt höger och y steg uppåt, så lutningen är lika med punktens y-värde."><line x1="14" y1="96" x2="160" y2="96" stroke="#1f2530" stroke-width="1.4" stroke-linecap="butt"/><polygon points="168,96 160,99.6 160,92.4" fill="#1f2530"/><line x1="86" y1="104" x2="86" y2="14" stroke="#1f2530" stroke-width="1.4" stroke-linecap="butt"/><polygon points="86,6 89.6,14 82.4,14" fill="#1f2530"/><text x="162" y="90" text-anchor="middle" font-size="14" fill="#1f2530"><tspan font-style="italic">x</tspan></text><text x="80" y="14" text-anchor="end" font-size="14" fill="#1f2530"><tspan font-style="italic">y</tspan></text><polyline points="15.6,92.8 16.5,92.7 17.4,92.6 18.3,92.6 19.1,92.5 20,92.4 20.9,92.4 21.8,92.3 22.7,92.2 23.6,92.1 24.5,92 25.3,92 26.2,91.9 27.1,91.8 28,91.7 28.9,91.6 29.8,91.5 30.7,91.5 31.5,91.4 32.4,91.3 33.3,91.2 34.2,91.1 35.1,91 36,90.9 36.9,90.8 37.7,90.7 38.6,90.5 39.5,90.4 40.4,90.3 41.3,90.2 42.2,90.1 43.1,90 43.9,89.8 44.8,89.7 45.7,89.6 46.6,89.5 47.5,89.3 48.4,89.2 49.2,89.1 50.1,88.9 51,88.8 51.9,88.6 52.8,88.5 53.7,88.3 54.6,88.2 55.4,88 56.3,87.8 57.2,87.7 58.1,87.5 59,87.3 59.9,87.2 60.8,87 61.6,86.8 62.5,86.6 63.4,86.4 64.3,86.2 65.2,86 66.1,85.8 67,85.6 67.8,85.4 68.7,85.2 69.6,85 70.5,84.8 71.4,84.5 72.3,84.3 73.2,84.1 74,83.8 74.9,83.6 75.8,83.3 76.7,83 77.6,82.8 78.5,82.5 79.4,82.2 80.2,82 81.1,81.7 82,81.4 82.9,81.1 83.8,80.8 84.7,80.5 85.6,80.2 86.4,79.8 87.3,79.5 88.2,79.2 89.1,78.8 90,78.5 90.9,78.1 91.8,77.8 92.6,77.4 93.5,77 94.4,76.6 95.3,76.2 96.2,75.8 97.1,75.4 98,75 98.8,74.6 99.7,74.1 100.6,73.7 101.5,73.2 102.4,72.8 103.3,72.3 104.2,71.8 105,71.3 105.9,70.8 106.8,70.3 107.7,69.8 108.6,69.3 109.5,68.7 110.3,68.2 111.2,67.6 112.1,67 113,66.4 113.9,65.8 114.8,65.2 115.7,64.6 116.5,64 117.4,63.3 118.3,62.6 119.2,62 120.1,61.3 121,60.6 121.9,59.9 122.7,59.1 123.6,58.4 124.5,57.6 125.4,56.8 126.3,56 127.2,55.2 128.1,54.4 128.9,53.5 129.8,52.7 130.7,51.8 131.6,50.9 132.5,50 133.4,49 134.3,48.1 135.1,47.1 136,46.1 136.9,45.1 137.8,44.1 138.7,43 139.6,41.9 140.5,40.8 141.3,39.7 142.2,38.6 143.1,37.4 144,36.2 144.9,35 145.8,33.8 146.7,32.5 147.5,31.2 148.4,29.9 149.3,28.5 150.2,27.2 151.1,25.8 152,24.3 152.9,22.9 153.7,21.4 154.6,19.9 155.5,18.3 156.4,16.8 157.3,15.2" fill="none" stroke="#2563c9" stroke-width="2" stroke-linejoin="round"/><line x1="82.5" y1="99.5" x2="148.5" y2="34.2" stroke="#c8324a" stroke-width="2"/><line x1="130" y1="52.5" x2="130" y2="96" stroke="#1f2530" stroke-width="1.4" stroke-dasharray="4 3"/><circle cx="130" cy="52.5" r="3.4" fill="#c8324a"/><text x="110.2" y="91" text-anchor="middle" font-size="14" fill="#1f2530">1</text><text x="136" y="80.3" text-anchor="start" font-size="14" fill="#1f2530"><tspan font-style="italic">y</tspan></text><text x="18" y="32" text-anchor="start" font-size="14" fill="#2563c9"><tspan font-style="italic">y</tspan> = <tspan font-style="italic">e</tspan><tspan dy="-6" font-size="10"><tspan font-style="italic">x</tspan></tspan></text></svg>
:::
:::

::: sampunkt "Tänk på"
- $e$ ensamt är ett **tal**. Som egen term har det derivatan 0, så $e - e^x$ har derivatan $-e^x$.
- $e^0 = 1$
- Använd räknarens knapp för $e$ och avrunda först i sista steget.
:::

:::
