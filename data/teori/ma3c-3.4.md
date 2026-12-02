---
id: ma3c-3.4
title: Derivatan av eˣ
course: Matematik fortsättning nivå 1c
chapter: Deriveringsregler
chapterNumber: 3
section: '3.4'
---

# Derivatan av eˣ

En funktion där variabeln, till exempel $x$, sitter i exponenten kallas en
**exponentialfunktion** — till exempel $f(x) = 2^x$ eller mer allmänt
$f(x) = a^x$. I det här avsnittet undersöker vi derivatan av den allmänna
exponentialfunktionen $f(x) = a^x$ med hjälp av derivatans definition, och
upptäcker längs vägen varför ett särskilt tal — talet $e$ — gör derivering
av exponentialfunktioner mycket enkel.

## Härledning av derivatan för aˣ

::: härledning "Derivatan för $f(x) = a^x$ med derivatans definition"
$$
f'(x) = \lim_{h \to 0} \frac{f(x+h) - f(x)}{h}
= \lim_{h \to 0} \frac{a^{x+h} - a^x}{h}
= \lim_{h \to 0} \frac{a^x \cdot a^h - a^x}{h}
= \lim_{h \to 0} \frac{a^x(a^h - 1)}{h}
= \lim_{h \to 0} a^x \cdot \frac{a^h - 1}{h}
$$

Eftersom $a^x$ inte beror av $h$ kan vi flytta den faktorn framför
gränsvärdet, så

$$
f'(x) = a^x \cdot \lim_{h \to 0} \frac{a^h - 1}{h}
$$

Vi kan inte förkorta bort $h$ i nämnaren, så gränsvärdet är svårt att
beräkna direkt. Vi kallar gränsvärdet $k$:

$$
\lim_{h \to 0} \frac{a^h - 1}{h} = k \quad \Longrightarrow \quad f'(x) = a^x \cdot k
$$

Vi undersöker nu värdet på $k$ genom att beräkna kvoten
$\dfrac{a^h - 1}{h}$ för några olika baser $a$, med ett värde på $h$ som
ligger väldigt nära 0.

| $\dfrac{2^h - 1}{h}$ | $\dfrac{3^h - 1}{h}$ | $\dfrac{100^h - 1}{h}$ |
| --- | --- | --- |
| 0,693… | 1,099… | 4,606… |

Gränsvärdet $k$ varierar alltså beroende på vilken bas $a$ vi har:

- $k \approx 0{,}69$ om $a = 2$
- $k \approx 1{,}10$ om $a = 3$
- $k \approx 4{,}61$ om $a = 100$

**Slutsats:** derivatan av $f(x) = a^x$ är $f'(x) = a^x \cdot k$, där $k$
varierar beroende på talet $a$.
:::

Enligt undersökningen ovan måste det finnas ett tal mellan $a = 2$ och
$a = 3$ där $k = 1$ — eftersom $k \approx 0{,}69$ när $a = 2$ och
$k \approx 1{,}10$ när $a = 3$. För det talet blir derivatan väldigt enkel!
Vi kallar detta tal $e$.

Undersök själv: dra i glidaren för $a$ i grafen nedan och se hur kurvans
branthet ändras. Runt $a \approx 2{,}7$ är kurvans lutning i punkten
$x = 0$ nära 1 — det är precis den basen vi letar efter.

::: graf
titel: f(x) = a^x
uttryck: a^x
ekvation: f(x) = {a}^x
a: 2.7, 1.2, 4, 0.1
x: -2, 2
y: -1, 8
:::

## Talet e

::: härledning "Hur stort är talet e?"
För små värden på $h$ gäller $\dfrac{e^h - 1}{h} \approx 1$. Vi kan då
skriva om uttrycket steg för steg för att lösa ut $e$.

$$
\begin{aligned}
\frac{e^h - 1}{h} &\approx 1 \\
e^h - 1 &\approx h \\
e^h &\approx h + 1 \\
e &\approx (h+1)^{1/h}
\end{aligned}
$$

Vi undersöker vad $(h+1)^{1/h}$ blir när $h$ går närmare och närmare 0.

| $h$ | 0,1 | 0,01 | 0,001 | 0,0001 | 0,00001 |
| --- | --- | --- | --- | --- | --- |
| $(h+1)^{1/h}$ | 2,5937… | 2,7048… | 2,7169… | 2,7181… | 2,7182… |

Vi ser att talet $e$ är ungefär lika med 2,72.
:::

Talet $e$ är, precis som $\pi$, ett irrationellt tal — det kan inte
skrivas som kvoten av två heltal, och har en oändlig decimalutveckling som
inte upprepar sig.

$$
e = 2{,}718\ldots \approx 2{,}72
$$

Vi hade i härledningen tidigare att funktionen $f(x) = a^x$ har derivatan
$f'(x) = a^x \cdot k$. Sätter vi in $a = e$ och $k = 1$ får vi att
funktionen $f(x) = e^x$ har derivatan

$$
f'(x) = e^x \cdot 1 = e^x
$$

Funktionen $e^x$ är alltså sin egen derivata! Grafiskt betyder det att
funktionens värde ($y$-koordinaten) i varje punkt är detsamma som kurvans
lutning där. Lutningen är 1 där $y = 1$, lutningen är 2 där $y = 2$, och så
vidare.

::: formel "Derivatan av $f(x) = e^x$"
Derivatan av $f(x) = e^x$ är

$$
f'(x) = e^x
$$

Har funktionen en koefficient framför, $f(x) = ae^x$, behålls koefficienten
oförändrad vid derivering:

$$
f'(x) = ae^x
$$

där konstanten $e \approx 2{,}72$.
:::

::: exempel "Exempel 1 — Derivera exponentialfunktioner (Grund)"
hjälpmedel: utan
**Derivera<br>a)&nbsp;$f(x) = e^x$&emsp;&emsp;b)&nbsp;$f(x) = 3e^x$&emsp;&emsp;c)&nbsp;$f(x) = e - e^x$**

::: handskrift
typ: derivexp
:::

::: textlosning
**a)** Funktionen är sin egen derivata, så

$$
f'(x) = e^x
$$

**b)** Precis som med alla andra funktioner behålls koefficienten framför
termen vid derivering. Så även här blir funktionen sin egen derivata, med
koefficienten 3 kvar:

$$
f'(x) = 3e^x
$$

**c)** Kom ihåg att $e$ är ett tal, det vill säga en konstant. Deriverar vi den som
en egen term blir den 0. I övrigt deriverar vi term för term precis som
tidigare:

$$
f'(x) = 0 - e^x = -e^x
$$

**Svar:** a) $f'(x) = e^x$&emsp;&emsp;b) $f'(x) = 3e^x$&emsp;&emsp;c) $f'(x) = -e^x$
:::
:::

::: exempel "Exempel 2 — Bestäm derivatans värde (Grund)"
hjälpmedel: räknare
**Funktionen är $f(x) = \dfrac{5x^3}{3} + 3e^x$. Bestäm<br>a)&nbsp;$f'(0)$&emsp;&emsp;b)&nbsp;$f'(2)$**

::: handskrift
typ: derivexpvarde
:::

::: textlosning
Avrunda och svara med en decimal.

**a)** Vi deriverar $f(x) = \dfrac{5x^3}{3} + 3e^x$ termvis. Den
rationella termen deriverar vi med de tidigare deriveringsreglerna, och
$3e^x$ är sin egen derivata (med koefficienten 3 kvar):

$$
f'(x) = \frac{15x^2}{3} + 3e^x = 5x^2 + 3e^x
$$

Sedan sätter vi in $x = 0$. Kom ihåg att $e^0 = 1$:

$$
f'(0) = 5 \cdot 0^2 + 3e^0 = 0 + 3 \cdot 1 = 3
$$

**Svar:** $f'(0) = 3$

**b)** Från a-uppgiften har vi $f'(x) = 5x^2 + 3e^x$. Vi sätter in $x = 2$:

$$
f'(2) = 5 \cdot 2^2 + 3e^2 = 20 + 3e^2
$$

Det finns en knapp för talet $e$ på din räknare — hitta den och beräkna
$20 + 3e^2$.

$$
f'(2) = 42{,}167\ldots \approx 42{,}2
$$

**Svar:** $f'(2) \approx 42{,}2$
:::
:::

::: sammanfattning "Sammanfattning"

::: sampunkt "Exponentialfunktion"
- I en **exponentialfunktion** står variabeln i exponenten, till exempel $f(x) = a^x$.
- Derivatans definition ger $f'(x) = a^x \cdot k$, där $k$ beror på basen $a$.
- $k \approx 0{,}69$ för $a = 2$ och $k \approx 1{,}10$ för $a = 3$.
:::

::: sampunkt "Talet e"
- Mellan 2 och 3 finns en bas där $k = 1$. Den kallas $e$.
- $e = 2{,}718\ldots \approx 2{,}72$ och är irrationellt, precis som $\pi$.
- Talet fås ur $(h+1)^{1/h}$ när $h$ går mot 0.
:::

::: sampunkt "Deriveringsregeln"
- $f(x) = e^x$ ger $f'(x) = e^x$. Funktionen är **sin egen derivata**.
- $f(x) = ae^x$ ger $f'(x) = ae^x$. Koefficienten behålls.
- Grafiskt: kurvans lutning i en punkt är lika med dess $y$-värde där.

::: figur
<svg viewBox="8 2 172 108" width="233" height="147" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="Grafen till y = e upphojt till x med tangenten i en punkt. Tangenten gar ett steg at hoger och y steg uppat, sa lutningen ar lika med punktens y-varde."><line x1="14" y1="96" x2="160" y2="96" stroke="#1f2530" stroke-width="1.4" stroke-linecap="butt"/><polygon points="168,96 160,99.6 160,92.4" fill="#1f2530"/><line x1="86" y1="104" x2="86" y2="14" stroke="#1f2530" stroke-width="1.4" stroke-linecap="butt"/><polygon points="86,6 89.6,14 82.4,14" fill="#1f2530"/><text x="162" y="90" text-anchor="middle" font-size="14" fill="#1f2530"><tspan font-style="italic">x</tspan></text><text x="80" y="14" text-anchor="end" font-size="14" fill="#1f2530"><tspan font-style="italic">y</tspan></text><polyline points="15.6,92.8 16.5,92.7 17.4,92.6 18.3,92.6 19.1,92.5 20,92.4 20.9,92.4 21.8,92.3 22.7,92.2 23.6,92.1 24.5,92 25.3,92 26.2,91.9 27.1,91.8 28,91.7 28.9,91.6 29.8,91.5 30.7,91.5 31.5,91.4 32.4,91.3 33.3,91.2 34.2,91.1 35.1,91 36,90.9 36.9,90.8 37.7,90.7 38.6,90.5 39.5,90.4 40.4,90.3 41.3,90.2 42.2,90.1 43.1,90 43.9,89.8 44.8,89.7 45.7,89.6 46.6,89.5 47.5,89.3 48.4,89.2 49.2,89.1 50.1,88.9 51,88.8 51.9,88.6 52.8,88.5 53.7,88.3 54.6,88.2 55.4,88 56.3,87.8 57.2,87.7 58.1,87.5 59,87.3 59.9,87.2 60.8,87 61.6,86.8 62.5,86.6 63.4,86.4 64.3,86.2 65.2,86 66.1,85.8 67,85.6 67.8,85.4 68.7,85.2 69.6,85 70.5,84.8 71.4,84.5 72.3,84.3 73.2,84.1 74,83.8 74.9,83.6 75.8,83.3 76.7,83 77.6,82.8 78.5,82.5 79.4,82.2 80.2,82 81.1,81.7 82,81.4 82.9,81.1 83.8,80.8 84.7,80.5 85.6,80.2 86.4,79.8 87.3,79.5 88.2,79.2 89.1,78.8 90,78.5 90.9,78.1 91.8,77.8 92.6,77.4 93.5,77 94.4,76.6 95.3,76.2 96.2,75.8 97.1,75.4 98,75 98.8,74.6 99.7,74.1 100.6,73.7 101.5,73.2 102.4,72.8 103.3,72.3 104.2,71.8 105,71.3 105.9,70.8 106.8,70.3 107.7,69.8 108.6,69.3 109.5,68.7 110.3,68.2 111.2,67.6 112.1,67 113,66.4 113.9,65.8 114.8,65.2 115.7,64.6 116.5,64 117.4,63.3 118.3,62.6 119.2,62 120.1,61.3 121,60.6 121.9,59.9 122.7,59.1 123.6,58.4 124.5,57.6 125.4,56.8 126.3,56 127.2,55.2 128.1,54.4 128.9,53.5 129.8,52.7 130.7,51.8 131.6,50.9 132.5,50 133.4,49 134.3,48.1 135.1,47.1 136,46.1 136.9,45.1 137.8,44.1 138.7,43 139.6,41.9 140.5,40.8 141.3,39.7 142.2,38.6 143.1,37.4 144,36.2 144.9,35 145.8,33.8 146.7,32.5 147.5,31.2 148.4,29.9 149.3,28.5 150.2,27.2 151.1,25.8 152,24.3 152.9,22.9 153.7,21.4 154.6,19.9 155.5,18.3 156.4,16.8 157.3,15.2" fill="none" stroke="#2563c9" stroke-width="2" stroke-linejoin="round"/><line x1="82.5" y1="99.5" x2="148.5" y2="34.2" stroke="#c8324a" stroke-width="2"/><line x1="130" y1="52.5" x2="130" y2="96" stroke="#1f2530" stroke-width="1.4" stroke-dasharray="4 3"/><circle cx="130" cy="52.5" r="3.4" fill="#c8324a"/><text x="110.2" y="91" text-anchor="middle" font-size="14" fill="#1f2530">1</text><text x="136" y="80.3" text-anchor="start" font-size="14" fill="#1f2530"><tspan font-style="italic">y</tspan></text><text x="18" y="32" text-anchor="start" font-size="14" fill="#2563c9"><tspan font-style="italic">y</tspan> = <tspan font-style="italic">e</tspan><tspan dy="-6" font-size="10"><tspan font-style="italic">x</tspan></tspan></text></svg>
:::
:::

::: sampunkt "Vanliga fällor"
- $e$ ensamt är ett **tal**, alltså en konstant. Som egen term deriveras det till 0.
- $e - e^x$ ger därför $-e^x$.
- $e^0 = 1$, vilket behövs vid insättning av $x = 0$.
- Använd räknarens $e$-knapp och avrunda först i sista steget.
:::

:::
