---
id: ma3c-5.6
title: Area mellan kurvor
course: Matematik fortsättning nivå 1c
chapter: Integraler
chapterNumber: 5
section: '5.6'
---

# Area mellan kurvor

Tidigare har integraler gett oss arean mellan en kurva och *x*-axeln. Vi kan
även beräkna arean mellan **två kurvor**.

::: formel "Area mellan två kurvor"
$$
A = \int_a^b \big(f(x) - g(x)\big)\, dx
$$

där $f(x)$ är den övre funktionen och $g(x)$ är den undre funktionen i
intervallet $[a, b]$.

::: härledning "Härledning — Area mellan kurvor"
Vi vill beräkna arean mellan kurvorna $f(x)$ och $g(x)$ i figuren nedan, där
$f(x)$ ligger över $g(x)$ i hela intervallet $[a, b]$.

::: figur
<svg viewBox="46 4 274 190" width="372" height="258" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="Koordinatsystem med två kurvor, den övre f av x (blå kurva) och den undre g av x (grön rät linje). Kurvorna skär varandra där x = a och x = b. Det röda skuggade området mellan kurvorna från a till b är arean A. Peka eller tryck på en kurva eller det skuggade området så visas vad delen är." style="overflow:visible"><style>.q56s{cursor:pointer;outline:none}.q56s .q56-cv{transition:stroke-width .18s ease}.q56s:hover .q56-cv,.q56s:focus .q56-cv{stroke-width:3.4}.q56s .q56-ar{transition:fill-opacity .18s ease}.q56s:hover .q56-ar,.q56s:focus .q56-ar{fill-opacity:0.32}.q56s .q56-lbl{opacity:0;transition:opacity .18s ease;pointer-events:none}.q56s:hover .q56-lbl,.q56s:focus .q56-lbl{opacity:1}</style><line x1="50" y1="170" x2="306" y2="170" stroke="#1f2530" stroke-width="1.6"/><polygon points="316,170 306,165.5 306,174.5" fill="#1f2530"/><line x1="64" y1="182" x2="64" y2="18" stroke="#1f2530" stroke-width="1.6"/><polygon points="64,8 59.5,18 68.5,18" fill="#1f2530"/><g class="q56s" tabindex="0"><polygon class="q56-ar" points="115.3,95.0 121.7,87.7 128.1,80.9 134.5,74.6 141.0,68.8 147.4,63.4 153.8,58.4 160.2,54.0 166.6,50.0 173.0,46.5 179.4,43.4 185.8,40.9 192.3,38.8 198.7,37.1 205.1,35.9 211.5,35.2 217.9,35.0 224.3,35.2 230.7,35.9 237.2,37.1 243.6,38.8 250.0,40.9 256.4,43.4 262.8,46.5 269.2,50.0 269.2,50.0 262.8,51.9 256.4,53.7 250.0,55.6 243.6,57.5 237.2,59.4 230.7,61.2 224.3,63.1 217.9,65.0 211.5,66.9 205.1,68.8 198.7,70.6 192.3,72.5 185.8,74.4 179.4,76.2 173.0,78.1 166.6,80.0 160.2,81.9 153.8,83.8 147.4,85.6 141.0,87.5 134.5,89.4 128.1,91.2 121.7,93.1 115.3,95.0" fill="#c8324a" fill-opacity="0.16"/><g class="q56-lbl"><text x="192" y="120" font-size="11.5" text-anchor="middle" fill="#c8324a">arean mellan kurvorna</text></g></g><g class="q56s" tabindex="0"><path d="M 64,170 C 64.98,168.3 67.93,163.12 69.9,159.8 C 71.87,156.48 73.83,153.28 75.8,150.1 C 77.77,146.92 79.73,143.75 81.7,140.7 C 83.67,137.65 85.63,134.72 87.6,131.8 C 89.57,128.88 91.53,126 93.5,123.2 C 95.47,120.4 97.43,117.65 99.4,115 C 101.37,112.35 103.33,109.82 105.3,107.3 C 107.27,104.78 109.23,102.3 111.2,99.9 C 113.17,97.5 115.13,95.17 117.1,92.9 C 119.07,90.63 121.03,88.42 123,86.3 C 124.97,84.18 126.93,82.18 128.9,80.2 C 130.87,78.22 132.83,76.27 134.8,74.4 C 136.77,72.53 138.73,70.73 140.7,69 C 142.67,67.27 144.63,65.6 146.6,64 C 148.57,62.4 150.53,60.87 152.5,59.4 C 154.47,57.93 156.43,56.53 158.4,55.2 C 160.37,53.87 162.33,52.6 164.3,51.4 C 166.27,50.2 168.23,49.07 170.2,48 C 172.17,46.93 174.13,45.95 176.1,45 C 178.07,44.05 180.03,43.12 182,42.3 C 183.97,41.48 185.93,40.77 187.9,40.1 C 189.87,39.43 191.83,38.83 193.8,38.3 C 195.77,37.77 197.73,37.3 199.7,36.9 C 201.67,36.5 203.63,36.18 205.6,35.9 C 207.57,35.62 209.53,35.35 211.5,35.2 C 213.47,35.05 215.43,35 217.4,35 C 219.37,35 221.33,35.08 223.3,35.2 C 225.27,35.32 227.23,35.45 229.2,35.7 C 231.17,35.95 233.13,36.32 235.1,36.7 C 237.07,37.08 239.03,37.48 241,38 C 242.97,38.52 244.93,39.15 246.9,39.8 C 248.87,40.45 250.83,41.12 252.8,41.9 C 254.77,42.68 256.73,43.58 258.7,44.5 C 260.67,45.42 262.63,46.35 264.6,47.4 C 266.57,48.45 268.53,49.62 270.5,50.8 C 272.47,51.98 274.43,53.2 276.4,54.5 C 278.37,55.8 280.33,57.15 282.3,58.6 C 284.27,60.05 286.23,61.62 288.2,63.2 C 290.17,64.78 292.13,66.4 294.1,68.1 C 296.07,69.8 299.02,72.52 300,73.4" fill="none" stroke="transparent" stroke-width="14"/><path class="q56-cv" d="M 64,170 C 64.98,168.3 67.93,163.12 69.9,159.8 C 71.87,156.48 73.83,153.28 75.8,150.1 C 77.77,146.92 79.73,143.75 81.7,140.7 C 83.67,137.65 85.63,134.72 87.6,131.8 C 89.57,128.88 91.53,126 93.5,123.2 C 95.47,120.4 97.43,117.65 99.4,115 C 101.37,112.35 103.33,109.82 105.3,107.3 C 107.27,104.78 109.23,102.3 111.2,99.9 C 113.17,97.5 115.13,95.17 117.1,92.9 C 119.07,90.63 121.03,88.42 123,86.3 C 124.97,84.18 126.93,82.18 128.9,80.2 C 130.87,78.22 132.83,76.27 134.8,74.4 C 136.77,72.53 138.73,70.73 140.7,69 C 142.67,67.27 144.63,65.6 146.6,64 C 148.57,62.4 150.53,60.87 152.5,59.4 C 154.47,57.93 156.43,56.53 158.4,55.2 C 160.37,53.87 162.33,52.6 164.3,51.4 C 166.27,50.2 168.23,49.07 170.2,48 C 172.17,46.93 174.13,45.95 176.1,45 C 178.07,44.05 180.03,43.12 182,42.3 C 183.97,41.48 185.93,40.77 187.9,40.1 C 189.87,39.43 191.83,38.83 193.8,38.3 C 195.77,37.77 197.73,37.3 199.7,36.9 C 201.67,36.5 203.63,36.18 205.6,35.9 C 207.57,35.62 209.53,35.35 211.5,35.2 C 213.47,35.05 215.43,35 217.4,35 C 219.37,35 221.33,35.08 223.3,35.2 C 225.27,35.32 227.23,35.45 229.2,35.7 C 231.17,35.95 233.13,36.32 235.1,36.7 C 237.07,37.08 239.03,37.48 241,38 C 242.97,38.52 244.93,39.15 246.9,39.8 C 248.87,40.45 250.83,41.12 252.8,41.9 C 254.77,42.68 256.73,43.58 258.7,44.5 C 260.67,45.42 262.63,46.35 264.6,47.4 C 266.57,48.45 268.53,49.62 270.5,50.8 C 272.47,51.98 274.43,53.2 276.4,54.5 C 278.37,55.8 280.33,57.15 282.3,58.6 C 284.27,60.05 286.23,61.62 288.2,63.2 C 290.17,64.78 292.13,66.4 294.1,68.1 C 296.07,69.8 299.02,72.52 300,73.4" fill="none" stroke="#2563c9" stroke-width="2"/><g class="q56-lbl"><text x="165" y="24" font-size="11.5" text-anchor="middle" fill="#2563c9">övre funktionen</text></g></g><g class="q56s" tabindex="0"><path d="M64.0,110.0 L69.9,108.3 L75.8,106.5 L81.7,104.8 L87.6,103.1 L93.5,101.4 L99.4,99.7 L105.3,97.9 L111.2,96.2 L117.1,94.5 L123.0,92.8 L128.9,91.0 L134.8,89.3 L140.7,87.6 L146.6,85.9 L152.5,84.1 L158.4,82.4 L164.3,80.7 L170.2,78.9 L176.1,77.2 L182.0,75.5 L187.9,73.8 L193.8,72.1 L199.7,70.3 L205.6,68.6 L211.5,66.9 L217.4,65.1 L223.3,63.4 L229.2,61.7 L235.1,60.0 L241.0,58.2 L246.9,56.5 L252.8,54.8 L258.7,53.1 L264.6,51.4 L270.5,49.6 L276.4,47.9 L282.3,46.2 L288.2,44.5 L294.1,42.7 L300.0,41.0" fill="none" stroke="transparent" stroke-width="14"/><path class="q56-cv" d="M64.0,110.0 L69.9,108.3 L75.8,106.5 L81.7,104.8 L87.6,103.1 L93.5,101.4 L99.4,99.7 L105.3,97.9 L111.2,96.2 L117.1,94.5 L123.0,92.8 L128.9,91.0 L134.8,89.3 L140.7,87.6 L146.6,85.9 L152.5,84.1 L158.4,82.4 L164.3,80.7 L170.2,78.9 L176.1,77.2 L182.0,75.5 L187.9,73.8 L193.8,72.1 L199.7,70.3 L205.6,68.6 L211.5,66.9 L217.4,65.1 L223.3,63.4 L229.2,61.7 L235.1,60.0 L241.0,58.2 L246.9,56.5 L252.8,54.8 L258.7,53.1 L264.6,51.4 L270.5,49.6 L276.4,47.9 L282.3,46.2 L288.2,44.5 L294.1,42.7 L300.0,41.0" fill="none" stroke="#4a7d3a" stroke-width="2"/><g class="q56-lbl"><rect x="150" y="92" width="96" height="15" rx="4" fill="#f3eee4"/><text x="244" y="104" font-size="11.5" text-anchor="end" fill="#4a7d3a">undre funktionen</text></g></g><line x1="115.3" y1="170" x2="115.3" y2="95.0" stroke="rgba(31,37,48,0.45)" stroke-width="1.2" stroke-dasharray="4 3"/><line x1="269.2" y1="170" x2="269.2" y2="50.0" stroke="rgba(31,37,48,0.45)" stroke-width="1.2" stroke-dasharray="4 3"/><circle cx="115.3" cy="95.0" r="3" fill="#c8324a"/><circle cx="269.2" cy="50.0" r="3" fill="#c8324a"/><text x="311" y="187" font-size="13" text-anchor="end" fill="#1f2530"><tspan font-style="italic">x</tspan></text><text x="72" y="24" font-size="13" text-anchor="start" fill="#1f2530"><tspan font-style="italic">y</tspan></text><text x="115.3" y="184" font-size="13" text-anchor="middle" fill="#1f2530"><tspan font-style="italic">a</tspan></text><text x="269.2" y="184" font-size="13" text-anchor="middle" fill="#1f2530"><tspan font-style="italic">b</tspan></text><text x="228" y="22" font-size="13" text-anchor="start" fill="#1f2530"><tspan font-style="italic">f</tspan>(<tspan font-style="italic">x</tspan>)</text><text x="283" y="33" font-size="13" text-anchor="start" fill="#1f2530"><tspan font-style="italic">g</tspan>(<tspan font-style="italic">x</tspan>)</text><text x="192" y="58" font-size="14" text-anchor="middle" fill="#1f2530"><tspan font-style="italic">A</tspan></text></svg>

Peka eller tryck på en kurva eller det skuggade området så visas vad delen är.
:::

Arean under $f(x)$, det vill säga mellan kurvan och *x*-axeln, ges av integralen
$\int_a^b f(x)\, dx$. Den arean rymmer både den röda arean $A$ i figuren och
hela området under $g(x)$. Arean under $g(x)$ ges på motsvarande sätt av
$\int_a^b g(x)\, dx$.

Om vi subtraherar den undre arean (under $g(x)$) från den övre arean (under
$f(x)$) blir kvar precis den röda arean $A$ mellan kurvorna:

$$
A = \int_a^b f(x)\, dx - \int_a^b g(x)\, dx = \int_a^b \big(f(x) - g(x)\big)\, dx \qquad \text{vsv.}
$$
:::
:::

## Area mellan kurvor med digitalt hjälpmedel

Precis som för arean mellan en kurva och *x*-axeln kan vi använda Geogebra
för att beräkna arean mellan två kurvor, både exakt och som närmevärde.

::: tips "Exakt area med Geogebra (CAS-läge)"
1. Skriv "Integral" i inmatningsfältet och välj kommandot
   **IntegralMellan( Funktion, Funktion, Från *x*-värde, Till *x*-värde )**
   ur menyn.
2. Skriv in funktionsuttrycket för den övre funktionen (utan "$f(x) =$").
3. Skriv in funktionsuttrycket för den undre funktionen.
4. Skriv *x*-koordinaten för areans undre gräns.
5. Skriv *x*-koordinaten för areans övre gräns.
6. **Enter** ger den exakta arean.
:::

::: tips "Närmevärde med Geogebra (standardvy)"
1. Skriv "Integral" i inmatningsfältet och välj kommandot
   **IntegralMellan( Funktion, Funktion, Från *x*-värde, Till *x*-värde )**
   ur menyn, precis som i CAS-läge.
2. Skriv in funktionsuttrycket för den övre funktionen (utan "$f(x) =$").
3. Skriv in funktionsuttrycket för den undre funktionen.
4. Skriv *x*-koordinaten för areans undre gräns.
5. Skriv *x*-koordinaten för areans övre gräns.
6. **Enter** ger ett närmevärde (ungefärligt värde) på arean.
:::

::: exempel "Exempel 1 — Area mellan kurvor med integraler och Geogebra (Mellan)"
hjälpmedel: geogebra
**Bestäm arean av det skuggade området mellan kurvorna $y = x^2$ och
$y = x - 2$ då $0 \leq x \leq 2$, dels<br>
a) med integraler&emsp;&emsp;b) med digitalt hjälpmedel.**

::: handskrift
typ: areamellankurvor
:::

::: textlosning
**a)** $y = x^2$ är den övre funktionen och $y = x - 2$ är den undre
funktionen i intervallet. Arean ges då av

$$
A = \int_0^2 \big(x^2 - (x - 2)\big)\, dx = \int_0^2 (x^2 - x + 2)\, dx = \left[\frac{x^3}{3} - \frac{x^2}{2} + 2x\right]_0^2
$$

$$
= \left(\frac{2^3}{3} - \frac{2^2}{2} + 2 \cdot 2\right) - \left(\frac{0^3}{3} - \frac{0^2}{2} + 2 \cdot 0\right) = \frac{8}{3} - 2 + 4 - 0 = \frac{8}{3} + 2 = \frac{14}{3}
$$

**Svar:** $\dfrac{14}{3}\ \text{a.e.} \approx 4{,}67\ \text{a.e.}$

**b)** I Geogebras CAS-läge skriver vi "Integral" i inmatningsfältet och
väljer kommandot IntegralMellan ur menyn. Vi skriver först in
funktionsuttrycket för den övre funktionen, sedan för den undre, och till
sist undre och övre gräns i *x*-led ($x = 0$ och $x = 2$):

$$
\text{IntegralMellan}(x^2,\ x - 2,\ 0,\ 2) = \frac{14}{3}
$$

**Svar:** $\dfrac{14}{3}\ \text{a.e.} \approx 4{,}67\ \text{a.e.}$
:::
:::

::: exempel "Exempel 2 — Skärningspunkter och sammansatt area (Avancerad)"
hjälpmedel: utan
**Ett område är markerat mellan kurvorna $y = x$, $y = 6 - x^2$ och
$y = -3$. Punkt A är skärningen mellan $y = x$ och $y = 6 - x^2$, och punkt B
är skärningen mellan $y = 6 - x^2$ och $y = -3$ (båda med positiv
$x$-koordinat). Bestäm<br>
a) skärningspunkternas $x$-koordinater i punkterna A och B<br>b) det
markerade områdets area.**

::: handskrift
typ: sammansattarea
:::

::: textlosning
**a)** Skärningspunkternas $x$-koordinater bestäms genom att sätta
funktionerna lika med varandra och lösa ekvationen.

I punkt A skärs $y = x$ och $y = 6 - x^2$. Skärningens $x$-koordinat ges då
av

$$
x = 6 - x^2 \quad\Leftrightarrow\quad x^2 + x - 6 = 0
$$

$pq$-formeln ger

$$
x = -\frac{1}{2} \pm \sqrt{\left(\frac{1}{2}\right)^2 + 6} = -\frac{1}{2} \pm \sqrt{\frac{25}{4}} = -\frac{1}{2} \pm \frac{5}{2}
$$

vilket ger $x_1 = -3$ och $x_2 = 2$. Eftersom punkt A har en positiv
$x$-koordinat gäller $x = 2$ i punkt A.

I punkt B skärs $y = 6 - x^2$ och $y = -3$. Skärningens $x$-koordinat ges då
av

$$
6 - x^2 = -3 \quad\Leftrightarrow\quad x^2 = 9 \quad\Leftrightarrow\quad x = \pm 3
$$

Eftersom punkt B har en positiv $x$-koordinat gäller $x = 3$ i punkt B.

**Svar:** $x = 2$ i punkt A och $x = 3$ i punkt B

**b)** Mellan $x = 0$ och $x = 2$ är $y = x$ den övre funktionen och
$y = -3$ den undre funktionen. Denna del av arean, $A_1$, ges av

$$
A_1 = \int_0^2 \big(x - (-3)\big)\, dx = \int_0^2 (x + 3)\, dx = \left[\frac{x^2}{2} + 3x\right]_0^2 = \left(\frac{2^2}{2} + 3 \cdot 2\right) - 0 = 2 + 6 = 8\ \text{a.e.}
$$

Mellan $x = 2$ och $x = 3$ är $y = 6 - x^2$ den övre funktionen och
$y = -3$ den undre funktionen. Denna del av arean, $A_2$, ges av

$$
A_2 = \int_2^3 \big((6 - x^2) - (-3)\big)\, dx = \int_2^3 (9 - x^2)\, dx = \left[9x - \frac{x^3}{3}\right]_2^3
$$

$$
= \left(9 \cdot 3 - \frac{3^3}{3}\right) - \left(9 \cdot 2 - \frac{2^3}{3}\right) = (27 - 9) - \left(18 - \frac{8}{3}\right) = 18 - 18 + \frac{8}{3} = \frac{8}{3}\ \text{a.e.}
$$

Den sammanlagda arean $A$ fås genom att lägga ihop de två delarna:

$$
A = A_1 + A_2 = 8 + \frac{8}{3} = \frac{24}{3} + \frac{8}{3} = \frac{32}{3}\ \text{a.e.}
$$

**Svar:** $\dfrac{32}{3}\ \text{a.e.}$
:::
:::

::: sammanfattning "Sammanfattning"

::: sampunkt "Area mellan två kurvor"
- $A = \int_a^b \big(f(x) - g(x)\big)\, dx$, där $f(x)$ är den **övre** och $g(x)$ den **undre** funktionen.
- Beviset: dra bort arean under den undre kurvan från arean under den övre.
- Formeln fungerar även när kurvorna ligger under $x$-axeln, eftersom bara skillnaden räknas.

::: figur
<svg viewBox="2 0 236 104" width="320" height="141" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="Parabeln f(x) = 6 minus x i kvadrat ovanfor linjen g(x) = x. Omradet mellan kurvorna ar skuggat fran skarningspunkten dar x = -3 till skarningspunkten dar x = 2."><polygon points="20,79 21.5,76.9 23,74.9 24.5,72.9 26,70.9 27.5,68.9 29,67 30.5,65.2 32,63.3 33.5,61.5 35,59.8 36.5,58 38,56.3 39.5,54.7 41,53 42.5,51.4 44,49.9 45.5,48.4 47,46.9 48.5,45.4 50,44 51.5,42.6 53,41.3 54.5,40 56,38.7 57.5,37.4 59,36.2 60.5,35.1 62,33.9 63.5,32.8 65,31.8 66.5,30.7 68,29.7 69.5,28.8 71,27.8 72.5,26.9 74,26.1 75.5,25.3 77,24.5 78.5,23.7 80,23 81.5,22.3 83,21.7 84.5,21.1 86,20.5 87.5,19.9 89,19.4 90.5,19 92,18.5 93.5,18.1 95,17.8 96.5,17.4 98,17.1 99.5,16.9 101,16.6 102.5,16.4 104,16.3 105.5,16.2 107,16.1 108.5,16 110,16 111.5,16 113,16.1 114.5,16.2 116,16.3 117.5,16.4 119,16.6 120.5,16.9 122,17.1 123.5,17.4 125,17.8 126.5,18.1 128,18.5 129.5,19 131,19.4 132.5,19.9 134,20.5 135.5,21.1 137,21.7 138.5,22.3 140,23 141.5,23.7 143,24.5 144.5,25.3 146,26.1 147.5,26.9 149,27.8 150.5,28.8 152,29.7 153.5,30.7 155,31.8 156.5,32.8 158,33.9 159.5,35.1 161,36.2 162.5,37.4 164,38.7 165.5,40 167,41.3 168.5,42.6 170,44 170,44 95,61.5 20,79" fill="#2563c9" fill-opacity="0.16"/><line x1="6" y1="58" x2="214" y2="58" stroke="#1f2530" stroke-width="1.4" stroke-linecap="butt"/><polygon points="222,58 214,61.6 214,54.4" fill="#1f2530"/><line x1="110" y1="102" x2="110" y2="14" stroke="#1f2530" stroke-width="1.4" stroke-linecap="butt"/><polygon points="110,6 113.6,14 106.4,14" fill="#1f2530"/><text x="216" y="73" text-anchor="middle" font-size="14" fill="#1f2530"><tspan font-style="italic">x</tspan></text><text x="104" y="13" text-anchor="end" font-size="14" fill="#1f2530"><tspan font-style="italic">y</tspan></text><line x1="20" y1="79" x2="20" y2="58" stroke="#1f2530" stroke-width="1" stroke-dasharray="3 3"/><line x1="170" y1="44" x2="170" y2="58" stroke="#1f2530" stroke-width="1" stroke-dasharray="3 3"/><polyline points="8,96.9 9.1,95.2 10.2,93.4 11.3,91.7 12.4,90.1 13.5,88.4 14.6,86.7 15.7,85.1 16.8,83.5 18,81.9 19.1,80.3 20.2,78.8 21.3,77.2 22.4,75.7 23.5,74.2 24.6,72.7 25.7,71.3 26.8,69.8 27.9,68.4 29,67 30.1,65.6 31.2,64.3 32.3,62.9 33.4,61.6 34.6,60.3 35.7,59 36.8,57.7 37.9,56.5 39,55.2 40.1,54 41.2,52.8 42.3,51.7 43.4,50.5 44.5,49.4 45.6,48.2 46.7,47.1 47.8,46.1 48.9,45 50,44 51.1,42.9 52.3,41.9 53.4,41 54.5,40 55.6,39 56.7,38.1 57.8,37.2 58.9,36.3 60,35.4 61.1,34.6 62.2,33.8 63.3,33 64.4,32.2 65.5,31.4 66.6,30.6 67.7,29.9 68.8,29.2 70,28.5 71.1,27.8 72.2,27.1 73.3,26.5 74.4,25.9 75.5,25.3 76.6,24.7 77.7,24.1 78.8,23.6 79.9,23 81,22.5 82.1,22 83.2,21.6 84.3,21.1 85.4,20.7 86.5,20.3 87.7,19.9 88.8,19.5 89.9,19.2 91,18.8 92.1,18.5 93.2,18.2 94.3,17.9 95.4,17.7 96.5,17.4 97.6,17.2 98.7,17 99.8,16.8 100.9,16.6 102,16.5 103.1,16.4 104.2,16.3 105.4,16.2 106.5,16.1 107.6,16 108.7,16 109.8,16 110.9,16 112,16 113.1,16.1 114.2,16.1 115.3,16.2 116.4,16.3 117.5,16.4 118.6,16.6 119.7,16.7 120.8,16.9 121.9,17.1 123.1,17.3 124.2,17.6 125.3,17.8 126.4,18.1 127.5,18.4 128.6,18.7 129.7,19 130.8,19.4 131.9,19.7 133,20.1 134.1,20.5 135.2,20.9 136.3,21.4 137.4,21.9 138.5,22.3 139.6,22.8 140.8,23.4 141.9,23.9 143,24.5 144.1,25 145.2,25.6 146.3,26.2 147.4,26.9 148.5,27.5 149.6,28.2 150.7,28.9 151.8,29.6 152.9,30.3 154,31.1 155.1,31.8 156.2,32.6 157.3,33.4 158.5,34.3 159.6,35.1 160.7,36 161.8,36.8 162.9,37.7 164,38.7 165.1,39.6 166.2,40.6 167.3,41.5 168.4,42.5 169.5,43.5 170.6,44.6 171.7,45.6 172.8,46.7 173.9,47.8 175,48.9 176.2,50 177.3,51.2 178.4,52.3 179.5,53.5 180.6,54.7 181.7,56 182.8,57.2 183.9,58.5 185,59.8" fill="none" stroke="#2563c9" stroke-width="2" stroke-linejoin="round"/><polyline points="8,81.8 9.2,81.5 10.4,81.2 11.6,81 12.8,80.7 14,80.4 15.2,80.1 16.4,79.8 17.6,79.6 18.8,79.3 20,79 21.2,78.7 22.4,78.4 23.6,78.2 24.8,77.9 26,77.6 27.2,77.3 28.4,77 29.6,76.8 30.8,76.5 32,76.2 33.2,75.9 34.4,75.6 35.6,75.4 36.8,75.1 38,74.8 39.2,74.5 40.4,74.2 41.6,74 42.8,73.7 44,73.4 45.2,73.1 46.4,72.8 47.6,72.6 48.8,72.3 50,72 51.2,71.7 52.4,71.4 53.6,71.2 54.8,70.9 56,70.6 57.2,70.3 58.4,70 59.6,69.8 60.8,69.5 62,69.2 63.2,68.9 64.4,68.6 65.6,68.4 66.8,68.1 68,67.8 69.2,67.5 70.4,67.2 71.6,67 72.8,66.7 74,66.4 75.2,66.1 76.4,65.8 77.6,65.6 78.8,65.3 80,65 81.2,64.7 82.4,64.4 83.6,64.2 84.8,63.9 86,63.6 87.2,63.3 88.4,63 89.6,62.8 90.8,62.5 92,62.2 93.2,61.9 94.4,61.6 95.6,61.4 96.8,61.1 98,60.8 99.2,60.5 100.4,60.2 101.6,60 102.8,59.7 104,59.4 105.2,59.1 106.4,58.8 107.6,58.6 108.8,58.3 110,58 111.2,57.7 112.4,57.4 113.6,57.2 114.8,56.9 116,56.6 117.2,56.3 118.4,56 119.6,55.8 120.8,55.5 122,55.2 123.2,54.9 124.4,54.6 125.6,54.4 126.8,54.1 128,53.8 129.2,53.5 130.4,53.2 131.6,53 132.8,52.7 134,52.4 135.2,52.1 136.4,51.8 137.6,51.6 138.8,51.3 140,51 141.2,50.7 142.4,50.4 143.6,50.2 144.8,49.9 146,49.6 147.2,49.3 148.4,49 149.6,48.8 150.8,48.5 152,48.2 153.2,47.9 154.4,47.6 155.6,47.4 156.8,47.1 158,46.8 159.2,46.5 160.4,46.2 161.6,46 162.8,45.7 164,45.4 165.2,45.1 166.4,44.8 167.6,44.6 168.8,44.3 170,44 171.2,43.7 172.4,43.4 173.6,43.2 174.8,42.9 176,42.6 177.2,42.3 178.4,42 179.6,41.8 180.8,41.5 182,41.2 183.2,40.9 184.4,40.6 185.6,40.4 186.8,40.1 188,39.8 189.2,39.5 190.4,39.2 191.6,39 192.8,38.7 194,38.4 195.2,38.1 196.4,37.8 197.6,37.6 198.8,37.3 200,37" fill="none" stroke="#c8324a" stroke-width="2" stroke-linejoin="round"/><circle cx="20" cy="79" r="3.4" fill="#c8324a"/><circle cx="170" cy="44" r="3.4" fill="#c8324a"/><text x="20" y="52" text-anchor="middle" font-size="14" fill="#1f2530">−3</text><text x="170" y="73" text-anchor="middle" font-size="14" fill="#1f2530">2</text><text x="139.5" y="15.1" text-anchor="start" font-size="14" fill="#2563c9"><tspan font-style="italic">f</tspan>(<tspan font-style="italic">x</tspan>)</text><text x="204" y="41" text-anchor="start" font-size="14" fill="#c8324a"><tspan font-style="italic">g</tspan>(<tspan font-style="italic">x</tspan>)</text></svg>
:::
:::

::: sampunkt "Arbetsgång"
1. Avgör vilken funktion som ligger överst i intervallet.
2. Bestäm gränserna, ofta kurvornas skärningspunkter.
3. Integrera skillnaden och sätt in gränserna.
- Sätt parentes runt den undre funktionen: $x^2 - (x - 2) = x^2 - x + 2$.
:::

::: sampunkt "Skärningspunkter"
- Sätt funktionerna lika med varandra och lös ekvationen.
- $x = 6 - x^2$ ger $x^2 + x - 6 = 0$, alltså $x = -3$ och $x = 2$.
- Välj den rot som stämmer med figuren.
:::

::: sampunkt "Sammansatt område"
- Byter den övre eller undre funktionen vid en skärningspunkt måste området **delas upp**.
- Beräkna varje delarea för sig och lägg ihop dem till slut.
- I Geogebra används **IntegralMellan( övre, undre, från, till )**, i CAS-läget för exakt svar.
:::

:::
