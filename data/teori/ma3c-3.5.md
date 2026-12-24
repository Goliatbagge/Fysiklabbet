---
id: ma3c-3.5
title: Derivatan av eᵏˣ och aˣ
course: Matematik fortsättning nivå 1c
chapter: Deriveringsregler
chapterNumber: 3
section: '3.5'
---

# Derivatan av eᵏˣ och aˣ

Funktionen $f(x) = e^x$ är sin egen derivata. Men vad händer om det står en koefficient
i exponenten, som i $e^{3x}$? Och hur deriverar vi en exponentialfunktion med en annan
bas än $e$, till exempel $5^x$?

## Koefficient i exponenten

::: formel "Derivatan av $f(x) = e^{kx}$"
$$
\begin{aligned}
f(x) &= e^{kx} \\
f'(x) &= k \cdot e^{kx}
\end{aligned}
$$

- $k$ = koefficienten i exponenten, en konstant

::: härledning "Härledning: $e^{3x}$ har derivatan $3e^{3x}$"
Vi visar regeln för $f(x) = e^{3x}$ med derivatans definition:

$$
f'(x) = \lim_{h \to 0} \frac{e^{3(x+h)} - e^{3x}}{h}
$$

Exponenten $3(x+h)$ är $3x + 3h$. Enligt potenslagarna är $e^{3x+3h} = e^{3x} \cdot e^{3h}$:

$$
f'(x) = \lim_{h \to 0} \frac{e^{3x} \cdot e^{3h} - e^{3x}}{h}
$$

Vi bryter ut $e^{3x}$, som inte innehåller något $h$, och skriver faktorn framför
gränsvärdet:

$$
f'(x) = e^{3x} \cdot \lim_{h \to 0} \frac{e^{3h} - 1}{h}
$$

Nu återstår gränsvärdet. Vi förlänger bråket med 3:

$$
\frac{e^{3h} - 1}{h} = 3 \cdot \frac{e^{3h} - 1}{3h}
$$

Samma uttryck, $3h$, står nu i exponenten och i nämnaren. När $h$ går mot 0 går också
$3h$ mot 0. Talet $e$ är valt så att ett sådant bråk går mot 1. Gränsvärdet är därför
$3 \cdot 1 = 3$:

$$
f'(x) = e^{3x} \cdot 3 = 3e^{3x}
$$

Samma resonemang fungerar för alla andra koefficienter. Byter vi 3 mot $k$ får vi
$f'(x) = k \cdot e^{kx}$.
:::
:::

::: exempel "Exempel 1 — Derivera med basen *e* (Grund)"
hjälpmedel: utan
**Derivera<br>a)&nbsp;$f(x) = e^{4x}$&emsp;&emsp;b)&nbsp;$f(x) = 2e^{5x}$&emsp;&emsp;c)&nbsp;$f(x) = 3e^{-x}$&emsp;&emsp;d)&nbsp;$f(x) = 12e^{x/3}$**

::: handskrift
typ: derivexpbas
:::

::: textlosning
**a)** Koefficienten i exponenten är 4. Vi skriver av funktionen och multiplicerar med 4:

$$
f'(x) = 4e^{4x}
$$

**Svar:** $f'(x) = 4e^{4x}$

**b)** Konstanten 2 står kvar. Vi multiplicerar med koefficienten i exponenten, som är 5:

$$
f'(x) = 5 \cdot 2e^{5x} = 10e^{5x}
$$

**Svar:** $f'(x) = 10e^{5x}$

**c)** Exponenten $-x$ är $-1 \cdot x$, så koefficienten är $-1$:

$$
f'(x) = -1 \cdot 3e^{-x} = -3e^{-x}
$$

**Svar:** $f'(x) = -3e^{-x}$

**d)** Exponenten är $\dfrac{x}{3} = \dfrac{1}{3} \cdot x$, så koefficienten är
$\dfrac{1}{3}$:

$$
f'(x) = \frac{1}{3} \cdot 12e^{x/3} = 4e^{x/3}
$$

**Svar:** $f'(x) = 4e^{x/3}$
:::
:::

## Den naturliga logaritmen

För att derivera $5^x$ behöver vi en ny logaritm. Vi börjar med den gamla.
Tiologaritmen $\lg 100$ är det tal som 10 ska upphöjas till för att det ska bli 100.
Eftersom $10^2 = 100$ är $\lg 100 = 2$.

Den **naturliga logaritmen** fungerar på samma sätt, men har basen $e$. Den skrivs
$\ln$. Talet $\ln 5$ är alltså det tal som $e$ ska upphöjas till för att det ska bli 5:

$$
e^{\ln 5} = 5
$$

I grafen till $y = e^x$ är $\ln 5$ det $x$-värde där $y = 5$:

::: figur
<svg viewBox="4 0 214 202" width="289" height="273" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="Grafen till y = e upphöjt till x. En streckad linje går från 5 på y-axeln till kurvan och därifrån ned till x-axeln, vid x = ln 5, ungefär 1,6."><line x1="8" y1="176" x2="204" y2="176" stroke="#1f2530" stroke-width="1.4"/><polygon points="212,176 204,179.8 204,172.2" fill="#1f2530"/><line x1="66" y1="184" x2="66" y2="14" stroke="#1f2530" stroke-width="1.4"/><polygon points="66,6 69.8,14 62.2,14" fill="#1f2530"/><text x="207" y="168" text-anchor="middle" font-size="14" fill="#1f2530"><tspan font-style="italic">x</tspan></text><text x="58" y="16" text-anchor="end" font-size="14" fill="#1f2530"><tspan font-style="italic">y</tspan></text><line x1="118" y1="173" x2="118" y2="179" stroke="#1f2530" stroke-width="1.1"/><text x="118" y="195" text-anchor="middle" font-size="14" fill="#1f2530">1</text><line x1="170" y1="173" x2="170" y2="179" stroke="#1f2530" stroke-width="1.1"/><text x="174" y="195" text-anchor="middle" font-size="14" fill="#1f2530">2</text><line x1="66" y1="51" x2="149.7" y2="51" stroke="#c8324a" stroke-width="1.6" stroke-dasharray="4 3"/><line x1="149.7" y1="51" x2="149.7" y2="176" stroke="#c8324a" stroke-width="1.6" stroke-dasharray="4 3"/><polygon points="149.7,176 145.7,167 153.7,167" fill="#c8324a"/><text x="58" y="150" text-anchor="end" font-size="14" fill="#1f2530">1</text><text x="58" y="56" text-anchor="end" font-size="14" fill="#1f2530">5</text><text x="145.7" y="195" text-anchor="middle" font-size="14" fill="#c8324a">ln 5</text><polyline points="11.4,167.3 12.6,167.1 13.7,166.8 14.9,166.6 16.1,166.4 17.2,166.2 18.4,166 19.6,165.8 20.7,165.5 21.9,165.3 23.1,165 24.3,164.8 25.4,164.5 26.6,164.3 27.8,164 28.9,163.7 30.1,163.5 31.3,163.2 32.4,162.9 33.6,162.6 34.8,162.3 35.9,162 37.1,161.7 38.3,161.3 39.4,161 40.6,160.7 41.8,160.3 43,159.9 44.1,159.6 45.3,159.2 46.5,158.8 47.6,158.4 48.8,158 50,157.6 51.1,157.2 52.3,156.8 53.5,156.4 54.6,155.9 55.8,155.4 57,155 58.1,154.5 59.3,154 60.5,153.5 61.7,153 62.8,152.5 64,151.9 65.2,151.4 66.3,150.8 67.5,150.3 68.7,149.7 69.8,149.1 71,148.5 72.2,147.8 73.3,147.2 74.5,146.6 75.7,145.9 76.8,145.2 78,144.5 79.2,143.8 80.4,143.1 81.5,142.3 82.7,141.5 83.9,140.8 85,140 86.2,139.1 87.4,138.3 88.5,137.4 89.7,136.6 90.9,135.7 92,134.7 93.2,133.8 94.4,132.9 95.5,131.9 96.7,130.9 97.9,129.8 99.1,128.8 100.2,127.7 101.4,126.6 102.6,125.5 103.7,124.4 104.9,123.2 106.1,122 107.2,120.8 108.4,119.5 109.6,118.2 110.7,116.9 111.9,115.6 113.1,114.2 114.2,112.8 115.4,111.3 116.6,109.9 117.8,108.4 118.9,106.8 120.1,105.3 121.3,103.6 122.4,102 123.6,100.3 124.8,98.6 125.9,96.8 127.1,95 128.3,93.2 129.4,91.3 130.6,89.4 131.8,87.4 132.9,85.4 134.1,83.4 135.3,81.2 136.5,79.1 137.6,76.9 138.8,74.6 140,72.3 141.1,70 142.3,67.6 143.5,65.1 144.6,62.6 145.8,60 147,57.4 148.1,54.7 149.3,51.9 150.5,49.1 151.6,46.2 152.8,43.3 154,40.2 155.2,37.2 156.3,34 157.5,30.8 158.7,27.5 159.8,24.1 161,20.6 162.2,17.1 163.3,13.5" fill="none" stroke="#2563c9" stroke-width="2.2" stroke-linejoin="round"/><circle cx="149.7" cy="51" r="3.6" fill="#1f2530"/><text x="146" y="34" text-anchor="end" font-size="14" fill="#2563c9"><tspan font-style="italic">y</tspan> = <tspan font-style="italic">e</tspan><tspan font-size="10.5" dy="-5"><tspan font-style="italic">x</tspan></tspan></text></svg>

Räknarens knapp ln ger $\ln 5 = 1{,}609\ldots \approx 1{,}61$.
:::

::: formel "Den naturliga logaritmen"
$$
e^x = b \quad \Longleftrightarrow \quad x = \ln b
$$

- $\ln b$ = det tal som $e$ ska upphöjas till för att det ska bli $b$
- $b$ = ett positivt tal

Särskilt gäller

$$
e^{\ln b} = b \qquad\quad \ln e = 1 \qquad\quad \ln 1 = 0
$$
:::

Logaritmlagarna gäller för $\ln$ precis som för $\lg$. Till exempel är
$\ln b^x = x \cdot \ln b$, så vi kan flytta ner exponenten.

::: exempel "Exempel 2 — Lös en ekvation med *e* (Mellan)"
hjälpmedel: räknare
**Lös ekvationen $3e^{2x} = 15$. Svara exakt och med två decimaler.**

::: handskrift
typ: eekvation
:::

::: textlosning
Potensen $e^{2x}$ ska stå ensam. Vi dividerar båda led med 3:

$$
e^{2x} = 5
$$

Den obekanta står i exponenten, så vi logaritmerar båda led. Basen är $e$, och därför
väljer vi $\ln$:

$$
\ln e^{2x} = \ln 5
$$

Vi flyttar ner exponenten:

$$
2x \cdot \ln e = \ln 5
$$

Eftersom $\ln e = 1$ får vi

$$
2x = \ln 5
$$

Vi dividerar båda led med 2:

$$
x = \frac{\ln 5}{2} = 0{,}8047\ldots \approx 0{,}80
$$

Kontroll: $3e^{2 \cdot 0{,}8047} \approx 15{,}0$. Det stämmer.

**Svar:** $x = \dfrac{\ln 5}{2} \approx 0{,}80$
:::
:::

## Andra baser än e

I förra avsnittet såg vi att $f(x) = a^x$ har derivatan $f'(x) = a^x \cdot k$, där talet
$k$ beror på basen. Nu kan vi säga exakt vad $k$ är.

::: formel "Derivatan av $f(x) = a^x$"
$$
\begin{aligned}
f(x) &= a^x \\
f'(x) &= a^x \cdot \ln a
\end{aligned}
$$

- $a$ = basen, ett positivt tal
- $\ln a$ = den naturliga logaritmen av basen

::: härledning "Härledning: $5^x$ har derivatan $5^x \cdot \ln 5$"
Vi skriver om $f(x) = 5^x$ så att basen blir $e$. Eftersom $5 = e^{\ln 5}$ är

$$
5^x = \left(e^{\ln 5}\right)^x = e^{\ln 5 \cdot x}
$$

Nu har funktionen formen $e^{kx}$ med $k = \ln 5$. Regeln $f'(x) = k \cdot e^{kx}$ ger

$$
f'(x) = \ln 5 \cdot e^{\ln 5 \cdot x}
$$

Men $e^{\ln 5 \cdot x}$ är ju $5^x$:

$$
f'(x) = 5^x \cdot \ln 5
$$

Byter vi 5 mot en annan bas $a$ fungerar samma omskrivning, och vi får
$f'(x) = a^x \cdot \ln a$.
:::
:::

Det stämmer med de närmevärden på $k$ som vi räknade fram i förra avsnittet:

| Bas $a$ | $k = \ln a$ |
| --- | --- |
| 2 | $\ln 2 \approx 0{,}69$ |
| $e$ | $\ln e = 1$ |
| 3 | $\ln 3 \approx 1{,}10$ |
| 100 | $\ln 100 \approx 4{,}61$ |

Har en funktion både en annan bas och en koefficient i exponenten använder vi båda
reglerna. Till exempel är $4^{3x} = e^{\ln 4 \cdot 3x}$. Koefficienten framför $x$ är då
$3 \cdot \ln 4$, så derivatan är $3 \cdot 4^{3x} \cdot \ln 4$.

::: tips "Derivera en exponentialfunktion"
1. **Skriv av** funktionen precis som den står.
2. **Multiplicera med koefficienten** framför variabeln i exponenten.
3. **Är basen inte $e$?** Multiplicera också med $\ln$ av basen.
:::

::: exempel "Exempel 3 — Derivera med andra baser (Mellan)"
hjälpmedel: utan
**Derivera<br>a)&nbsp;$f(x) = 12^x$&emsp;&emsp;b)&nbsp;$f(x) = 3 \cdot 7^x$&emsp;&emsp;c)&nbsp;$f(x) = 5 \cdot 8^{6x}$**

::: handskrift
typ: derivannanbas
:::

::: textlosning
**a)** Vi skriver av funktionen. Basen är 12, så vi multiplicerar med $\ln 12$:

$$
f'(x) = 12^x \cdot \ln 12
$$

**Svar:** $f'(x) = 12^x \cdot \ln 12$

**b)** Konstanten 3 står kvar. Basen är 7, så vi multiplicerar med $\ln 7$:

$$
f'(x) = 3 \cdot 7^x \cdot \ln 7
$$

**Svar:** $f'(x) = 3 \cdot 7^x \cdot \ln 7$

**c)** Konstanten 5 står kvar. Vi multiplicerar med koefficienten i exponenten, som är 6,
och med $\ln 8$ eftersom basen är 8:

$$
f'(x) = 5 \cdot 6 \cdot 8^{6x} \cdot \ln 8 = 30 \cdot 8^{6x} \cdot \ln 8
$$

**Svar:** $f'(x) = 30 \cdot 8^{6x} \cdot \ln 8$
:::
:::

::: sammanfattning "Sammanfattning"

::: sampunkt "Koefficient i exponenten"
- $f(x) = e^{kx}$ ger $f'(x) = k \cdot e^{kx}$.
- $2e^{5x}$ har derivatan $5 \cdot 2e^{5x} = 10e^{5x}$.
- I $e^{x/3}$ är koefficienten $\dfrac{1}{3}$, och i $e^{-x}$ är den $-1$.
:::

::: sampunkt "Den naturliga logaritmen"
- $\ln b$ är det tal som $e$ ska upphöjas till för att det ska bli $b$.
- $e^{\ln b} = b$ och $\ln e = 1$
- $e^x = b$ har lösningen $x = \ln b$.
- Logaritmlagarna gäller också för $\ln$.
:::

::: sampunkt "Annan bas än e"
- $f(x) = a^x$ ger $f'(x) = a^x \cdot \ln a$.
- $5^x$ har derivatan $5^x \cdot \ln 5$.
- Regeln fås genom att basen skrivs om: $a = e^{\ln a}$.
:::

::: sampunkt "Arbetsgång"
1. Skriv av funktionen precis som den står.
2. Multiplicera med koefficienten framför variabeln i exponenten.
3. Är basen inte $e$, multiplicera med $\ln$ av basen.
- $5 \cdot 8^{6x}$ ger $30 \cdot 8^{6x} \cdot \ln 8$.
:::

:::
