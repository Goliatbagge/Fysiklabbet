---
id: ma3c-3.6
title: Tillämpningar av derivata
course: Matematik fortsättning nivå 1c
chapter: Deriveringsregler
chapterNumber: 3
section: '3.6'
---

# Tillämpningar av derivata

Nu kan vi derivera polynom, potensfunktioner och exponentialfunktioner. Vad har vi för
nytta av det? I det här avsnittet använder vi derivatan till tre saker:

- att beräkna hur snabbt något förändras vid en viss tidpunkt
- att bestämma en obekant konstant i en modell och sedan använda modellen
- att bestämma ekvationen för en tangent.

## Förändringshastighet vid en tidpunkt

Funktionen $N(t)$ anger *hur många* invånare en kommun har vid tiden $t$. Derivatan
$N'(t)$ anger *hur snabbt* antalet förändras just då.

- **Positiv derivata:** antalet ökar.
- **Negativ derivata:** antalet minskar.

Derivatans enhet är funktionens enhet per variabelns enhet. Mäts $N$ i invånare och $t$ i
år får $N'(t)$ enheten invånare/år.

::: exempel "Exempel 1 — Hur snabbt ändras en folkmängd? (Mellan)"
hjälpmedel: räknare
**Folkmängden $N(t)$ i en kommun beräknas minska enligt modellen
$N(t) = 42\,000 \cdot 0{,}98^t$, där $t$ är tiden i år från den 1 januari 2020.
Hur snabbt förändras folkmängden den 1 januari 2025? Svara med två värdesiffror.**

::: handskrift
typ: tillvaxtfolk
:::

::: textlosning
Hur snabbt folkmängden förändras vid en tidpunkt ges av derivatan. Från den 1 januari 2020
till den 1 januari 2025 är det 5 år, så vi söker $N'(5)$.

Vi deriverar först. Basen är 0,98, så vi multiplicerar med $\ln 0{,}98$:

$$
N'(t) = 42\,000 \cdot 0{,}98^t \cdot \ln 0{,}98
$$

Sedan sätter vi in $t = 5$:

$$
N'(5) = 42\,000 \cdot 0{,}98^5 \cdot \ln 0{,}98
$$

$$
N'(5) = -766{,}98\ldots \approx -770
$$

Derivatan är negativ, så folkmängden minskar. Enheten är invånare/år.

Rimlighet: Folkmängden minskar med 2 % per år. Efter 5 år är den ungefär 38 000, och 2 % av
38 000 är 760. Det ligger nära 770.

**Svar:** Folkmängden minskar då med cirka 770 invånare/år.
:::
:::

## Bestäm en konstant i en modell

Ibland innehåller en modell en konstant som vi inte känner till. Om vi vet ett värde på
funktionen eller på derivatan kan vi sätta in det och få en ekvation för konstanten. Står
konstanten i en exponent logaritmerar vi båda led.

::: exempel "Exempel 2 — Maträtten i ugnen (Mellan)"
hjälpmedel: räknare
**En fryst maträtt ställs in i en varm ugn. Under den första halvtimmen är matens temperatur
$y$ °C enligt modellen $y = e^{kx} - 19$, där $x$ är tiden i minuter och $k$ är en
konstant.<br>a) Efter 20 minuter är maten 70 °C. Bestäm $k$ med fyra decimaler.<br>b) Bestäm
$y'(15)$ med två värdesiffror och tolka värdet.**

::: handskrift
typ: bestamkonstant
:::

::: textlosning
**a)** Efter 20 minuter är maten 70 °C. Vi sätter in $x = 20$ och $y = 70$ i modellen:

$$
70 = e^{20k} - 19
$$

Potensen ska stå ensam. Vi adderar 19 till båda led:

$$
89 = e^{20k}
$$

Konstanten $k$ står i exponenten. Basen är $e$, så vi logaritmerar båda led med $\ln$:

$$
\ln 89 = \ln e^{20k}
$$

Vi flyttar ner exponenten:

$$
\ln 89 = 20k \cdot \ln e
$$

Eftersom $\ln e = 1$ får vi

$$
\ln 89 = 20k
$$

Vi dividerar båda led med 20:

$$
k = \frac{\ln 89}{20} = 0{,}22443\ldots \approx 0{,}2244
$$

**Svar:** $k \approx 0{,}2244$

**b)** Vi deriverar $y = e^{kx} - 19$. Konstanten $-19$ har derivatan 0, och koefficienten i
exponenten är $k$:

$$
y' = k \cdot e^{kx}
$$

Vi sätter in $x = 15$ och räknar vidare med det oavrundade värdet på $k$. En liten
avrundning i en exponent kan annars ge ett stort fel.

$$
y'(15) = 0{,}22443\ldots \cdot e^{0{,}22443\ldots \cdot 15} = 6{,}503\ldots \approx 6{,}5
$$

Derivatan är positiv, så temperaturen ökar. Enheten är °C/min.

**Svar:** $y'(15) \approx 6{,}5$. Efter 15 minuter ökar matens temperatur med cirka 6,5 °C/min.
:::
:::

## Tangentens ekvation

En tangent är en rät linje, så dess ekvation kan skrivas $y = kx + m$. Derivatan ger
tangentens lutning $k$. Konstanten $m$ får vi genom att sätta in tangeringspunkten,
eftersom den ligger både på kurvan och på tangenten.

::: formel "Tangentens ekvation"
Tangenten till kurvan $y = f(x)$ i punkten där $x = a$ har ekvationen

$$
y = kx + m
$$

- $k = f'(a)$
- $m$ bestäms genom att punkten $(a,\ f(a))$ sätts in i $y = kx + m$.
:::

::: exempel "Exempel 3 — Tangentens ekvation (Mellan)"
hjälpmedel: utan
**Bestäm ekvationen för tangenten till kurvan $y = x^2 + 4x - 7$ i punkten där $x = 3$.**

::: figur
<svg viewBox="0 0 224 260" width="302" height="351" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="Kurvan y = x² + 4x − 7 med tangenten i punkten där x = 3."><line x1="8" y1="184" x2="198" y2="184" stroke="#1f2530" stroke-width="1.4"/><polygon points="206,184 198,187.8 198,180.2" fill="#1f2530"/><line x1="104" y1="256" x2="104" y2="14" stroke="#1f2530" stroke-width="1.4"/><polygon points="104,6 107.8,14 100.2,14" fill="#1f2530"/><text x="200" y="176" text-anchor="middle" font-size="14" fill="#1f2530"><tspan font-style="italic">x</tspan></text><text x="96" y="16" text-anchor="end" font-size="14" fill="#1f2530"><tspan font-style="italic">y</tspan></text><line x1="164" y1="184" x2="164" y2="100" stroke="#1f2530" stroke-width="1.2" stroke-dasharray="4 3"/><text x="164" y="202" text-anchor="middle" font-size="14" fill="#1f2530">3</text><polyline points="-2,184.7 -0.6,187.5 0.9,190.2 2.3,192.9 3.7,195.5 5.2,198.1 6.6,200.6 8,203 9.4,205.4 10.9,207.7 12.3,209.9 13.7,212.1 15.2,214.2 16.6,216.3 18,218.3 19.5,220.2 20.9,222.1 22.3,223.9 23.8,225.7 25.2,227.4 26.6,229 28,230.6 29.5,232.1 30.9,233.6 32.3,235 33.8,236.3 35.2,237.6 36.6,238.8 38.1,239.9 39.5,241 40.9,242 42.4,243 43.8,243.9 45.2,244.7 46.6,245.5 48.1,246.2 49.5,246.8 50.9,247.4 52.4,248 53.8,248.4 55.2,248.8 56.7,249.2 58.1,249.5 59.5,249.7 61,249.9 62.4,250 63.8,250 65.2,250 66.7,249.9 68.1,249.7 69.5,249.5 71,249.3 72.4,248.9 73.8,248.6 75.3,248.1 76.7,247.6 78.1,247 79.6,246.4 81,245.7 82.4,244.9 83.8,244.1 85.3,243.2 86.7,242.3 88.1,241.3 89.6,240.2 91,239.1 92.4,237.9 93.9,236.6 95.3,235.3 96.7,233.9 98.2,232.5 99.6,231 101,229.4 102.4,227.8 103.9,226.1 105.3,224.4 106.7,222.6 108.2,220.7 109.6,218.8 111,216.8 112.5,214.8 113.9,212.7 115.3,210.5 116.8,208.3 118.2,206 119.6,203.6 121,201.2 122.5,198.7 123.9,196.2 125.3,193.6 126.8,190.9 128.2,188.2 129.6,185.4 131.1,182.5 132.5,179.6 133.9,176.7 135.4,173.6 136.8,170.5 138.2,167.4 139.6,164.2 141.1,160.9 142.5,157.5 143.9,154.1 145.4,150.7 146.8,147.2 148.2,143.6 149.7,139.9 151.1,136.2 152.5,132.5 154,128.6 155.4,124.7 156.8,120.8 158.2,116.8 159.7,112.7 161.1,108.6 162.5,104.4 164,100.1 165.4,95.8 166.8,91.4 168.3,86.9 169.7,82.4 171.1,77.9 172.6,73.2 174,68.6 175.4,63.8 176.8,59 178.3,54.1 179.7,49.2 181.1,44.2 182.6,39.1 184,34" fill="none" stroke="#2563c9" stroke-width="2.2" stroke-linejoin="round"/><line x1="115" y1="247" x2="190" y2="22" stroke="#c8324a" stroke-width="1.8"/><circle cx="164" cy="100" r="4" fill="#1f2530"/><text x="136" y="223" text-anchor="start" font-size="14" fill="#c8324a">tangenten</text><text x="97" y="148" text-anchor="end" font-size="14" fill="#2563c9"><tspan font-style="italic">y</tspan> = <tspan font-style="italic">x</tspan>² + 4<tspan font-style="italic">x</tspan> − 7</text></svg>
:::

::: handskrift
typ: tangentekv
:::

::: textlosning
Tangenten har ekvationen $y = kx + m$. Vi börjar med lutningen $k$, som är derivatans värde
när $x = 3$.

$$
y' = 2x + 4
$$

$$
k = y'(3) = 2 \cdot 3 + 4 = 10
$$

Tangentens ekvation är alltså

$$
y = 10x + m
$$

För att bestämma $m$ behöver vi en punkt på tangenten. Tangenten rör kurvan där $x = 3$, så
vi hämtar $y$-koordinaten ur kurvans ekvation:

$$
y = 3^2 + 4 \cdot 3 - 7 = 9 + 12 - 7 = 14
$$

Tangenten går genom punkten $(3,\ 14)$. Vi sätter in $x = 3$ och $y = 14$ i $y = 10x + m$:

$$
14 = 10 \cdot 3 + m
$$

$$
14 = 30 + m
$$

Vi subtraherar 30 från båda led:

$$
m = -16
$$

**Svar:** $y = 10x - 16$
:::
:::

Ibland vet vi lutningen men inte var tangenten rör kurvan. Tangenten kan till exempel vara
parallell med en given linje, och parallella linjer har samma $k$-värde. Då börjar vi från
andra hållet: vi löser ekvationen $f'(x) = k$ och får $x$-koordinaten för
tangeringspunkten. Sedan bestämmer vi $m$ på samma sätt som i exempel 3.

::: sammanfattning "Sammanfattning"

::: sampunkt "Förändringshastighet"
- $f'(a)$ anger hur snabbt $f$ förändras när $x = a$.
- Positiv derivata betyder **ökning** och negativ derivata **minskning**.
- Enheten är funktionens enhet per variabelns enhet, till exempel invånare per år.
:::

::: sampunkt "Bestäm en konstant"
1. Sätt in det kända värdet i modellen eller i derivatan.
2. Låt potensen stå ensam och logaritmera båda led.
- $89 = e^{20k}$ ger $k = \dfrac{\ln 89}{20}$.
- Räkna vidare med det oavrundade värdet.
:::

::: sampunkt "Tangenten i en given punkt"
1. Beräkna lutningen: $k = f'(a)$.
2. Beräkna punktens $y$-koordinat: $f(a)$.
3. Sätt in punkten i $y = kx + m$ och lös ut $m$.
:::

::: sampunkt "Tangent med given lutning"
1. Lös ekvationen $f'(x) = k$. Den ger punktens $x$-koordinat.
2. Beräkna punktens $y$-koordinat.
3. Sätt in punkten i $y = kx + m$ och lös ut $m$.
- Parallella linjer har samma $k$-värde.
:::

:::
