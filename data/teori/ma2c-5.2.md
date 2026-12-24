---
id: ma2c-5.2
title: Tiologaritmer
course: Matematik nivå 2c
chapter: Logaritmer
chapterNumber: 5
section: '5.2'
---

# Tiologaritmer

Vad ska 10 upphöjas till för att det ska bli 100? Svaret är 2, eftersom
$10^2 = 100$. Vi säger att 2 är **tiologaritmen** för 100 och skriver
$\lg 100 = 2$.

Tiologaritmen för ett tal är alltså en exponent: den exponent som 10 ska ha
för att potensen ska bli talet.

::: formel "Definition av tiologaritm"
$$
\lg a = x \iff 10^x = a
$$

Talet $a$ måste vara större än 0.
:::

Några exempel:

- $\lg 1\,000$ är det tal som 10 ska upphöjas till för att det ska bli
  1 000. Eftersom $10^3 = 1\,000$ är $\lg 1\,000 = 3$.
- $\lg 1$ är det tal som 10 ska upphöjas till för att det ska bli 1.
  Eftersom $10^0 = 1$ är $\lg 1 = 0$.
- $\lg 0{,}01$ är det tal som 10 ska upphöjas till för att det ska bli 0,01.
  Eftersom $10^{-2} = \dfrac{1}{10^2} = 0{,}01$ är $\lg 0{,}01 = -2$.

Är talet skrivet som en potens med basen 10, en **tiopotens**, kan vi läsa av
logaritmen direkt. Den är lika med exponenten:

| Talet $a$ | Som tiopotens | $\lg a$ |
| --- | --- | --- |
| $1\,000$ | $10^3$ | $3$ |
| $100$ | $10^2$ | $2$ |
| $10$ | $10^1$ | $1$ |
| $1$ | $10^0$ | $0$ |
| $0{,}1$ | $10^{-1}$ | $-1$ |
| $0{,}01$ | $10^{-2}$ | $-2$ |
| $0{,}001$ | $10^{-3}$ | $-3$ |

Tabellen visar också varför $a$ måste vara större än 0. När exponenten
minskar kommer potensen allt närmare 0, men den blir aldrig 0 och aldrig
negativ. Det finns alltså inget tal som 10 kan upphöjas till för att det ska
bli 0 eller till exempel $-5$. Därför finns varken $\lg 0$ eller $\lg (-5)$.

Logaritmen själv kan däremot vara negativ. Det är den när $a$ ligger mellan
0 och 1.

::: exempel "Exempel 1 — Bestäm utan räknare (Grund)"
hjälpmedel: utan
**Bestäm utan räknare<br>a)&nbsp;$\lg 10\,000$&emsp;&emsp;b)&nbsp;$\lg 10^{-5}$&emsp;&emsp;c)&nbsp;$\lg \sqrt{10}$**

::: handskrift
typ: logutanraknare
:::

::: textlosning
**a)** Vad ska 10 upphöjas till för att det ska bli 10 000? Vi vet att

$$
10^4 = 10\,000
$$

Exponenten är 4, så $\lg 10\,000 = 4$.

**Svar:** 4

**b)** Talet är redan skrivet som en potens med basen 10. Logaritmen är
exponenten, så $\lg 10^{-5} = -5$.

**Svar:** $-5$

**c)** Vi skriver talet som en potens med basen 10. Att dra kvadratroten ur
är samma sak som att upphöja till $\dfrac{1}{2}$:

$$
\sqrt{10} = 10^{1/2}
$$

Logaritmen är exponenten, så $\lg \sqrt{10} = \dfrac{1}{2}$.

**Svar:** $\dfrac{1}{2}$
:::
:::

## Uppskatta en tiologaritm

De flesta tal är inte så lätta att skriva som tiopotenser. Ofta kan vi ändå
avgöra ungefär hur stor logaritmen är.

Hur stort är $\lg 42$? Vi söker det tal som 10 ska upphöjas till för att det
ska bli 42. Exponenten 1 är för liten, eftersom $10^1 = 10$. Exponenten 2 är
för stor, eftersom $10^2 = 100$. Alltså ligger $\lg 42$ mellan 1 och 2, som
grafen nedan visar.

::: figur
<svg viewBox="-38 -230 323 258" width="404" height="323" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="Grafen till y = 10 upphöjt till x. Punkterna (1, 10) och (2, 100) är markerade. En streckad linje från 42 på y-axeln når kurvan i en punkt vars x-koordinat är lg 42, mellan 1 och 2."><line x1="-8" y1="0" x2="272" y2="0" stroke="#1f2530" stroke-width="1.5"/><line x1="0" y1="8" x2="0" y2="-212.8" stroke="#1f2530" stroke-width="1.5"/><polygon points="282,0 271,-4.5 271,4.5" fill="#1f2530"/><polygon points="0,-222.79999999999998 -4.5,-211.79999999999998 4.5,-211.79999999999998" fill="#1f2530"/><line x1="0" y1="-79.8" x2="202.9" y2="-79.8" stroke="#c8324a" stroke-width="1.4" stroke-dasharray="5 4"/><line x1="202.9" y1="-79.8" x2="202.9" y2="0" stroke="#c8324a" stroke-width="1.4" stroke-dasharray="5 4"/><line x1="-4" y1="-190" x2="4" y2="-190" stroke="#1f2530" stroke-width="1.3"/><line x1="-4" y1="-19" x2="4" y2="-19" stroke="#1f2530" stroke-width="1.3"/><line x1="125" y1="-4" x2="125" y2="4" stroke="#1f2530" stroke-width="1.3"/><line x1="250" y1="-4" x2="250" y2="4" stroke="#1f2530" stroke-width="1.3"/><polyline points="0.0,-1.9 1.3,-1.9 2.5,-2.0 3.8,-2.0 5.0,-2.1 6.3,-2.1 7.5,-2.2 8.8,-2.2 10.0,-2.3 11.3,-2.3 12.5,-2.4 13.7,-2.4 15.0,-2.5 16.2,-2.6 17.5,-2.6 18.8,-2.7 20.0,-2.7 21.3,-2.8 22.5,-2.9 23.8,-2.9 25.0,-3.0 26.3,-3.1 27.5,-3.2 28.8,-3.2 30.0,-3.3 31.3,-3.4 32.5,-3.5 33.8,-3.5 35.0,-3.6 36.3,-3.7 37.5,-3.8 38.8,-3.9 40.0,-4.0 41.3,-4.1 42.5,-4.2 43.8,-4.3 45.0,-4.4 46.3,-4.5 47.5,-4.6 48.8,-4.7 50.0,-4.8 51.3,-4.9 52.5,-5.0 53.8,-5.1 55.0,-5.2 56.3,-5.4 57.5,-5.5 58.8,-5.6 60.0,-5.7 61.3,-5.9 62.5,-6.0 63.8,-6.1 65.0,-6.3 66.3,-6.4 67.5,-6.6 68.8,-6.7 70.0,-6.9 71.3,-7.1 72.5,-7.2 73.8,-7.4 75.0,-7.6 76.3,-7.7 77.5,-7.9 78.8,-8.1 80.0,-8.3 81.3,-8.5 82.5,-8.7 83.8,-8.9 85.0,-9.1 86.3,-9.3 87.5,-9.5 88.8,-9.7 90.0,-10.0 91.3,-10.2 92.5,-10.4 93.8,-10.7 95.0,-10.9 96.3,-11.2 97.5,-11.4 98.8,-11.7 100.0,-12.0 101.3,-12.3 102.5,-12.6 103.8,-12.8 105.0,-13.1 106.3,-13.5 107.5,-13.8 108.8,-14.1 110.0,-14.4 111.3,-14.7 112.5,-15.1 113.8,-15.4 115.0,-15.8 116.3,-16.2 117.5,-16.5 118.8,-16.9 120.0,-17.3 121.3,-17.7 122.5,-18.1 123.8,-18.6 125.0,-19.0 126.3,-19.4 127.5,-19.9 128.8,-20.4 130.0,-20.8 131.3,-21.3 132.5,-21.8 133.8,-22.3 135.0,-22.8 136.3,-23.4 137.5,-23.9 138.8,-24.5 140.0,-25.0 141.3,-25.6 142.5,-26.2 143.8,-26.8 145.0,-27.5 146.3,-28.1 147.5,-28.8 148.8,-29.4 150.0,-30.1 151.3,-30.8 152.5,-31.5 153.8,-32.3 155.0,-33.0 156.3,-33.8 157.5,-34.6 158.8,-35.4 160.0,-36.2 161.3,-37.0 162.5,-37.9 163.8,-38.8 165.0,-39.7 166.3,-40.6 167.5,-41.6 168.8,-42.5 170.0,-43.5 171.3,-44.5 172.5,-45.6 173.8,-46.6 175.0,-47.7 176.3,-48.8 177.5,-50.0 178.8,-51.1 180.0,-52.3 181.3,-53.5 182.5,-54.8 183.8,-56.1 185.0,-57.4 186.3,-58.7 187.5,-60.1 188.8,-61.5 190.0,-62.9 191.3,-64.4 192.5,-65.9 193.8,-67.4 195.0,-69.0 196.3,-70.6 197.5,-72.2 198.8,-73.9 200.0,-75.6 201.3,-77.4 202.5,-79.2 203.8,-81.1 205.0,-82.9 206.3,-84.9 207.5,-86.8 208.8,-88.9 210.0,-90.9 211.3,-93.1 212.5,-95.2 213.8,-97.4 215.0,-99.7 216.3,-102.0 217.5,-104.4 218.8,-106.8 220.0,-109.3 221.3,-111.9 222.5,-114.5 223.8,-117.2 225.0,-119.9 226.3,-122.7 227.5,-125.5 228.8,-128.5 230.0,-131.4 231.3,-134.5 232.5,-137.6 233.8,-140.8 235.0,-144.1 236.3,-147.5 237.5,-150.9 238.8,-154.4 240.0,-158.0 241.3,-161.7 242.5,-165.5 243.8,-169.3 245.0,-173.3 246.3,-177.3 247.5,-181.4 248.8,-185.7 250.0,-190.0 251.3,-194.4 252.5,-199.0" fill="none" stroke="#2563c9" stroke-width="2.2" stroke-linejoin="round"/><circle cx="125" cy="-19" r="3.6" fill="#2563c9"/><circle cx="250" cy="-190" r="3.6" fill="#2563c9"/><circle cx="202.9" cy="-79.8" r="3.8" fill="#c8324a"/><text x="-9" y="-184.5" font-size="16" text-anchor="end" fill="#1f2530">100</text><text x="-9" y="-74.3" font-size="16" text-anchor="end" fill="#c8324a">42</text><text x="-9" y="-13.5" font-size="16" text-anchor="end" fill="#1f2530">10</text><text x="125" y="21" font-size="16" text-anchor="middle" fill="#1f2530">1</text><text x="250" y="21" font-size="16" text-anchor="middle" fill="#1f2530">2</text><text x="202.9" y="21" font-size="16" text-anchor="middle" fill="#c8324a">lg 42</text><text x="280" y="-10" font-size="16" text-anchor="end" fill="#1f2530"><tspan font-style="italic">x</tspan></text><text x="10" y="-213.8" font-size="16" text-anchor="start" fill="#1f2530"><tspan font-style="italic">y</tspan></text><text x="150" y="-140.6" font-size="16" fill="#2563c9"><tspan font-style="italic">y</tspan> = 10<tspan font-style="italic" font-size="12" dy="-6">x</tspan></text></svg>
:::

Räknaren ger ett noggrannare värde. Knappen heter oftast **log**, och i
GeoGebra skriver man `lg(42)`. Vi får

$$
\lg 42 = 1{,}623\ldots \approx 1{,}62
$$

Värdet ligger mellan 1 och 2, som väntat.

## Skriva ett tal med basen 10

Att $\lg 42 \approx 1{,}62$ betyder att $42 \approx 10^{1{,}62}$. Det är ett
närmevärde, eftersom exponenten är avrundad. Vill vi ha en exakt likhet
låter vi logaritmen stå kvar i exponenten:

$$
42 = 10^{\lg 42}
$$

Talet $\lg 42$ är ju det som 10 ska upphöjas till för att det ska bli 42. På
samma sätt kan varje positivt tal skrivas som en potens med basen 10.

::: formel "Skriva ett tal med basen 10"
$$
a = 10^{\lg a}
$$

Talet $a$ måste vara större än 0.
:::

I nästa avsnitt använder vi sambandet för att lösa exponentialekvationer.

::: exempel "Exempel 2 — Skriv som en potens med basen 10 (Grund)"
hjälpmedel: utan
**Skriv som en potens med basen 10. Svara exakt.<br>a)&nbsp;$4$&emsp;&emsp;b)&nbsp;$0{,}01$**

::: handskrift
typ: potensbastio
:::

::: textlosning
**a)** Exponenten ska vara det tal som 10 ska upphöjas till för att det ska
bli 4. Det är $\lg 4$:

$$
4 = 10^{\lg 4}
$$

Ett närmevärde från räknaren skulle inte ge ett exakt svar.

**Svar:** $10^{\lg 4}$

**b)** På samma sätt är

$$
0{,}01 = 10^{\lg 0{,}01}
$$

Här kan vi bestämma logaritmen utan räknare. Eftersom $10^{-2} = 0{,}01$ är
$\lg 0{,}01 = -2$:

$$
0{,}01 = 10^{-2}
$$

**Svar:** $10^{-2}$
:::
:::

::: exempel "Exempel 3 — Beräkna utan räknare (Mellan)"
hjälpmedel: utan
**Beräkna utan räknare $10^{\lg 9} - \dfrac{3 \cdot 10^{\lg 3}}{\lg 10}$.**

::: handskrift
typ: forenklalogaritm
:::

::: textlosning
Vi förenklar en del i taget. Sambandet $10^{\lg a} = a$ ger att
$10^{\lg 9} = 9$ och $10^{\lg 3} = 3$:

$$
10^{\lg 9} - \frac{3 \cdot 10^{\lg 3}}{\lg 10} = 9 - \frac{3 \cdot 3}{\lg 10}
$$

Vad ska 10 upphöjas till för att det ska bli 10? Eftersom $10^1 = 10$ är
$\lg 10 = 1$:

$$
9 - \frac{3 \cdot 3}{\lg 10} = 9 - \frac{9}{1} = 9 - 9 = 0
$$

**Svar:** 0
:::
:::

::: sammanfattning "Sammanfattning"

::: sampunkt "Definition av tiologaritm"
- $\lg a$ är det tal som 10 ska upphöjas till för att det ska bli $a$.
- $\lg a = x$ betyder att $10^x = a$.
- Logaritmen är exponenten: $\lg 10^3 = 3$.
:::

::: sampunkt "Vilka tal har en logaritm?"
- Bara positiva tal. En potens med basen 10 är aldrig 0 och aldrig negativ.
- Logaritmen själv kan vara negativ: $\lg 0{,}01 = -2$.
- $\lg 1 = 0$ och $\lg 10 = 1$.
:::

::: sampunkt "Uppskatta"
- $\lg 42$ ligger mellan 1 och 2, eftersom 42 ligger mellan $10^1$ och $10^2$.
- Knappen **log** på räknaren ger $\lg 42 \approx 1{,}62$.
- Uppskattningen visar om räknarens svar är rimligt.
:::

::: sampunkt "Skriva ett tal med basen 10"
- Varje positivt tal kan skrivas $a = 10^{\lg a}$.
- Exakt: $42 = 10^{\lg 42}$
- Avrundat: $42 \approx 10^{1{,}62}$
:::

:::
