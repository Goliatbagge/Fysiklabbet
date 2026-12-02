---
id: ma3c-5.3
title: Arean under en kurva
course: Matematik fortsättning nivå 1c
chapter: Integraler
chapterNumber: 5
section: '5.3'
---

# Arean under en kurva

Vi vet sedan tidigare hur vi beräknar arean av enkla geometriska figurer,
som rektanglar och trianglar. Men hur beräknar vi arean under grafen till
en godtycklig funktion — en area som ofta har en böjd, oregelbunden rand?
Betrakta arean under grafen till en funktion $f(x)$ mellan $x = a$ och
$x = b$. Vi ritar upp grafen och markerar det sökta området, se
figuren nedan.

::: figur
<svg viewBox="30 0 258 200" width="377" height="292" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="Grafen till en funktion f av x med det skuggade exakta området under kurvan mellan x lika med a och x lika med b, samt fyra rektanglar som approximerar arean under kurvan. Peka eller tryck på rektanglarna så lyfts de fram och en rektangels area visas." style="overflow:visible"><style>.q53s{cursor:pointer;outline:none}.q53s .q53-rk{transition:transform .18s ease}.q53s .q53-rk rect{transition:fill .18s ease}.q53s:hover .q53-rk,.q53s:focus .q53-rk{transform:translate(0,-3px)}.q53s:hover .q53-rk rect,.q53s:focus .q53-rk rect{fill:rgba(200,50,74,0.34)}.q53s .q53-lbl{opacity:0;transition:opacity .18s ease;pointer-events:none}.q53s:hover .q53-lbl,.q53s:focus .q53-lbl{opacity:1}</style><line x1="34" y1="168" x2="272" y2="168" stroke="#1f2530" stroke-width="1.6"/><polygon points="282,168 272,163.5 272,172.5" fill="#1f2530"/><line x1="42" y1="178" x2="42" y2="14" stroke="#1f2530" stroke-width="1.6"/><polygon points="42,4 37.5,14 46.5,14" fill="#1f2530"/><text x="277" y="190" font-size="13" text-anchor="end" fill="#1f2530"><tspan font-style="italic">x</tspan></text><text x="50" y="20" font-size="13" text-anchor="start" fill="#1f2530"><tspan font-style="italic">y</tspan></text><polygon points="90,168 90,148.5 102,144.9 122,137.2 142,127.3 162,115.2 182,100.9 202,84.4 218,69.6 218,168" fill="rgba(37,99,201,0.16)"/><g class="q53s" tabindex="0"><g class="q53-rk"><rect x="90" y="137.2" width="32" height="30.8" fill="rgba(200,50,74,0.22)" stroke="#c8324a" stroke-width="1.2"/><rect x="122" y="120.3" width="32" height="47.7" fill="rgba(200,50,74,0.22)" stroke="#c8324a" stroke-width="1.2"/><rect x="154" y="97.8" width="32" height="70.2" fill="rgba(200,50,74,0.22)" stroke="#c8324a" stroke-width="1.2"/><rect x="186" y="69.6" width="32" height="98.4" fill="rgba(200,50,74,0.22)" stroke="#c8324a" stroke-width="1.2"/></g><g class="q53-lbl"><text x="60" y="38" font-size="12" fill="#c8324a"><tspan font-style="italic">A</tspan> = <tspan font-style="italic">f</tspan>(<tspan font-style="italic">x</tspan>) &#8901; &#916;<tspan font-style="italic">x</tspan></text></g></g><path d="M 42,154.8 C 45.33,154.62 55.33,154.43 62,153.7 C 68.67,152.97 75.33,151.87 82,150.4 C 88.67,148.93 95.33,147.1 102,144.9 C 108.67,142.7 115.33,140.13 122,137.2 C 128.67,134.27 135.33,130.97 142,127.3 C 148.67,123.63 155.33,119.6 162,115.2 C 168.67,110.8 175.33,106.03 182,100.9 C 188.67,95.77 195.33,90.27 202,84.4 C 208.67,78.53 215.33,72.3 222,65.7 C 228.67,59.1 235.33,52.13 242,44.8 C 248.67,37.47 258.67,25.55 262,21.7" fill="none" stroke="#2563c9" stroke-width="2"/><text x="230" y="35" font-size="13" text-anchor="end" fill="#1f2530"><tspan font-style="italic">y</tspan> = <tspan font-style="italic">f</tspan>(<tspan font-style="italic">x</tspan>)</text><line x1="90" y1="164" x2="90" y2="172" stroke="#1f2530" stroke-width="1.3"/><line x1="218" y1="164" x2="218" y2="172" stroke="#1f2530" stroke-width="1.3"/><text x="90" y="183" font-size="13" text-anchor="middle" fill="#1f2530"><tspan font-style="italic">a</tspan></text><text x="218" y="183" font-size="13" text-anchor="middle" fill="#1f2530"><tspan font-style="italic">b</tspan></text><line x1="154" y1="173" x2="186" y2="173" stroke="#1f2530" stroke-width="1.2"/><line x1="154" y1="170" x2="154" y2="176" stroke="#1f2530" stroke-width="1.2"/><line x1="186" y1="170" x2="186" y2="176" stroke="#1f2530" stroke-width="1.2"/><text x="170" y="188" font-size="12" text-anchor="middle" fill="#1f2530">&#916;<tspan font-style="italic">x</tspan></text></svg>

Peka eller tryck på rektanglarna så visas en rektangels area.
:::

::: härledning "Härledning — från rektanglar till integral"
Vi kan **approximera** (få ett ungefärligt värde på) arean genom att dela
in området under grafen i rektanglar — ibland kallade **kolonner** — och
lägga ihop deras areor. Ju fler och smalare rektanglar vi delar in
området i, desto bättre stämmer rektanglarnas sammanlagda area med den
verkliga arean under kurvan — rektanglarna "sticker ut" allt mindre från
grafen, som i figuren ovan.

Arean $A$ hos en enskild rektangel är höjden gånger bredden. Har
rektangeln bredden $\Delta x$ och en höjd som ges av funktionsvärdet
$f(x)$ kan alltså arean skrivas

$$
A = \text{höjden} \cdot \text{bredden} = f(x) \cdot \Delta x
$$

Summerar vi ett ändligt antal sådana rektangelareor från $x = a$ till
$x = b$ kan den sammanlagda (ungefärliga) arean skrivas med
summatecknet — stora grekiska bokstaven sigma, $\Sigma$ — enligt

$$
A \approx \sum_{x=a}^{b} f(x) \cdot \Delta x \qquad (1)
$$

Detta ger dock bara ett ungefärligt värde på arean. Vi har konstaterat att
ju smalare bredd $\Delta x$ rektanglarna har, desto exaktare blir arean.
Hur får vi då den exakta arean?

Vi låter $\Delta x$ gå mot 0! När $\Delta x$ går mot noll skriver vi det
$dx$ i stället. Vi ska nu summera ett **oändligt** antal oändligt smala
rektangelareor. När vi summerar ett oändligt antal termer byts
summatecknet $\Sigma$ ut mot **integraltecknet** $\int$ (ett utdraget
"s"), men symbolen står fortfarande för samma sak — en summa.

Gör vi dessa ersättningar i formel (1) ovan får vi den exakta arean

$$
A = \int_a^b f(x)\, dx
$$

Detta uttryck kallas en **integral**. Eftersom denna integral har en
undre gräns $a$ och en övre gräns $b$ kallas den en **bestämd integral**.
:::

::: tips "Bestämd integral"
$$
\int_a^b f(x)\, dx
$$

där

- $\int$ = **integraltecken** (summatecknet för oändligt många termer)
- $a$ = **undre integrationsgräns** (grafiskt, det $x$-värde där arean
  börjar)
- $b$ = **övre integrationsgräns** (grafiskt, det $x$-värde där arean
  slutar)
- $f(x)$ = **integrand** (grafiskt, den funktion vi ska beräkna arean
  under)
- $dx$ = **integrationsvariabel** (grafiskt, den oändligt smala bredden
  hos en rektangel)

Grafiskt motsvaras alltså en bestämd integral av arean mellan en
funktions graf och $x$-axeln, avgränsad av $x = a$ och $x = b$.
:::

::: formel "Areor under *x*-axeln"
En bestämd integral kan få ett **negativt värde**, nämligen om arean
under grafen ligger **under** $x$-axeln. En area kan däremot aldrig vara
negativ. Ligger området under $x$-axeln är alltså integralens värde lika
med arean, fast med motsatt (negativt) tecken.
:::

::: exempel "Exempel 1 — Beskriv en skuggad area med en integral (Grund)"
hjälpmedel: utan
**Grafen till $f(x) = 0{,}5x^2 + 1$ är ritad i ett koordinatsystem. Det
skuggade området begränsas av grafen, $x$-axeln, linjen $x = 1$ och
linjen $x = 4$. Beskriv det skuggade områdets area med en integral.**

::: handskrift
typ: areaintegral
:::

::: textlosning
Arean börjar vid $x = 1$ och slutar vid $x = 4$, så den undre
integrationsgränsen är $1$ och den övre är $4$. Grafens funktion är
$f(x) = 0{,}5x^2 + 1$, vilket är integranden. Arean ges alltså av

$$
\int_1^4 (0{,}5x^2 + 1)\, dx
$$

**Svar:** $\displaystyle\int_1^4 (0{,}5x^2 + 1)\, dx$
:::
:::

## Beräkna arean utifrån en graf

::: exempel "Exempel 2 — Beräkna area och integral utifrån en graf (Grund)"
hjälpmedel: utan
**Grafen till den räta linjen $f(x) = 0{,}5x + 2$ är ritad i ett
koordinatsystem. Tillsammans med $x$-axeln, linjen $x = 2$ och linjen
$x = 6$ bildar grafen ett skuggat område.<br>
a) Beräkna den skuggade arean.<br>b) Beräkna
$\displaystyle\int_2^6 (0{,}5x + 2)\, dx$ utifrån grafen.**

::: handskrift
typ: areageometriskt
:::

::: textlosning
**a)** Vi delar in det skuggade området i en rektangel och en triangel,
båda med basen $4$ (avståndet mellan $x = 2$ och $x = 6$). Rektangelns
höjd ges av det lägsta funktionsvärdet, $f(2) = 0{,}5 \cdot 2 + 2 = 3$.
Triangelns höjd ges av **skillnaden** mellan det högsta och det lägsta
funktionsvärdet: $f(6) - f(2) = (0{,}5 \cdot 6 + 2) - 3 = 5 - 3 = 2$.

$$
A = \text{rektangelarean} + \text{triangelarean} = 4 \cdot 3 + \frac{4 \cdot 2}{2} = 12 + 4 = 16
$$

**Svar:** $16$ a.e.

**b)** Integralen motsvarar arean under grafen mellan $x = 2$ och
$x = 6$, det vill säga samma area som i a-uppgiften. Värdet av integralen
är alltså $16$ (observera att integraler, till skillnad från areor, inte
anges med någon enhet).

**Svar:** $16$
:::
:::

::: exempel "Exempel 3 — En integral med negativt värde (Mellan)"
hjälpmedel: utan
**Grafen till $f(x) = 1 - x$ är ritad i ett koordinatsystem. Tillsammans
med $x$-axeln och linjen $x = 6$ bildar grafen ett skuggat område mellan
$x = 1$ och $x = 6$. Bestäm<br>
a) den skuggade arean&emsp;&emsp;b)&nbsp;$\displaystyle\int_1^6 (1 - x)\, dx$.**

::: handskrift
typ: negativintegral
:::

::: textlosning
**a)** Området är en triangel. Grafen skär $x$-axeln vid $x = 1$ (då
$f(1) = 1 - 1 = 0$), så triangelns bas sträcker sig från $x = 1$ till
$x = 6$ och är $5$ längdenheter. Höjden ges av beloppet
$|f(6)| = |1 - 6| = 5$ längdenheter.

$$
\text{Area} = \frac{\text{basen} \cdot \text{höjden}}{2} = \frac{5 \cdot 5}{2} = 12{,}5
$$

**Svar:** $12{,}5$ a.e.

**b)** Integralen motsvarar samma område, men eftersom området ligger
**under** $x$-axeln blir integralens värde negativt. Till skillnad från i
a-uppgiften anges inte svaret med areaenheter, eftersom det är
integralens värde (inte en area) som efterfrågas.

**Svar:** $-12{,}5$
:::
:::

## Avgöra tecknet på en integral

::: exempel "Exempel 4 — Avgör om en integral är positiv eller negativ (Mellan)"
hjälpmedel: utan
**Grafen till $f(x)$ delar tillsammans med $x$-axeln in ett område i två
delar mellan $x = a$ och $x = b$: del $A$ ligger ovanför $x$-axeln och
del $B$ ligger under $x$-axeln. Del $B$ är större än del $A$. Avgör om
$\displaystyle\int_a^b f(x)\, dx$ är positiv eller negativ. Motivera ditt
svar.**

::: handskrift
typ: integraltecken
:::

::: textlosning
Arean under $x$-axeln (del $B$) bidrar med ett negativt värde till
integralen, medan arean ovanför $x$-axeln (del $A$) bidrar med ett
positivt värde. Eftersom del $B$ är större än del $A$ blir det negativa
bidraget större än det positiva, så integralens sammanlagda värde blir
negativt.

**Svar:** Negativ
:::
:::

::: sammanfattning "Sammanfattning"

::: sampunkt "Från rektanglar till integral"
- Arean under en kurva kan **approximeras** med rektanglar av bredden $\Delta x$ och höjden $f(x)$.
- Ju smalare rektanglar, desto bättre stämmer summan med den verkliga arean.
- Låter man $\Delta x$ gå mot 0 skrivs bredden $dx$, och summatecknet $\Sigma$ byts mot integraltecknet $\int$.
:::

::: sampunkt "Bestämd integral"
- $\int_a^b f(x)\, dx$ kallas en **bestämd integral**.
- $\int$ är integraltecknet, $a$ den **undre** och $b$ den **övre integrationsgränsen**.
- $f(x)$ är **integranden** och $dx$ **integrationsvariabeln**.
- Grafiskt: arean mellan grafen och $x$-axeln mellan $x = a$ och $x = b$.

::: figur
<svg viewBox="10 2 256 104" width="347" height="141" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="Grafen till y = f(x) med det skuggade omradet mellan grafen och x-axeln fran x = a till x = b. Omradets area ar integralen fran a till b."><polygon points="64,90 64,47.4 65.8,46.4 67.5,45.4 69.3,44.4 71,43.5 72.8,42.5 74.5,41.6 76.3,40.7 78,39.8 79.8,39 81.5,38.1 83.3,37.3 85,36.5 86.8,35.7 88.5,34.9 90.3,34.2 92,33.4 93.8,32.7 95.5,32 97.3,31.4 99,30.7 100.8,30.1 102.5,29.5 104.3,28.9 106,28.3 107.8,27.7 109.5,27.2 111.3,26.7 113,26.2 114.8,25.7 116.5,25.3 118.3,24.8 120,24.4 121.8,24 123.5,23.6 125.3,23.2 127,22.9 128.8,22.6 130.5,22.3 132.3,22 134,21.7 135.8,21.5 137.5,21.2 139.3,21 141,20.8 142.8,20.7 144.5,20.5 146.3,20.4 148,20.3 149.8,20.2 151.5,20.1 153.3,20.1 155,20 156.8,20 158.5,20 160.3,20 162,20.1 163.8,20.1 165.5,20.2 167.3,20.3 169,20.4 170.8,20.6 172.5,20.7 174.3,20.9 176,21.1 177.8,21.3 179.5,21.5 181.3,21.8 183,22.1 184.8,22.4 186.5,22.7 188.3,23 190,23.4 191.8,23.7 193.5,24.1 195.3,24.5 197,25 198.8,25.4 200.5,25.9 202.3,26.4 204,26.9 204,90" fill="#2563c9" fill-opacity="0.16"/><line x1="16" y1="90" x2="242" y2="90" stroke="#1f2530" stroke-width="1.4" stroke-linecap="butt"/><polygon points="250,90 242,93.6 242,86.4" fill="#1f2530"/><line x1="24" y1="98" x2="24" y2="14" stroke="#1f2530" stroke-width="1.4" stroke-linecap="butt"/><polygon points="24,6 27.6,14 20.4,14" fill="#1f2530"/><text x="248" y="105" text-anchor="middle" font-size="14" fill="#1f2530"><tspan font-style="italic">x</tspan></text><text x="18" y="14" text-anchor="end" font-size="14" fill="#1f2530"><tspan font-style="italic">y</tspan></text><line x1="64" y1="47.4" x2="64" y2="90" stroke="#1f2530" stroke-width="1.2"/><line x1="204" y1="26.9" x2="204" y2="90" stroke="#1f2530" stroke-width="1.2"/><polyline points="24,76 25.4,74.9 26.8,73.7 28.1,72.6 29.5,71.5 30.9,70.4 32.3,69.3 33.6,68.2 35,67.1 36.4,66.1 37.8,65 39.1,64 40.5,63 41.9,62 43.3,61 44.6,60 46,59 47.4,58.1 48.8,57.1 50.1,56.2 51.5,55.3 52.9,54.4 54.3,53.5 55.6,52.6 57,51.7 58.4,50.8 59.8,50 61.1,49.2 62.5,48.3 63.9,47.5 65.3,46.7 66.6,45.9 68,45.1 69.4,44.4 70.8,43.6 72.1,42.9 73.5,42.1 74.9,41.4 76.3,40.7 77.6,40 79,39.3 80.4,38.7 81.8,38 83.1,37.3 84.5,36.7 85.9,36.1 87.3,35.5 88.6,34.9 90,34.3 91.4,33.7 92.8,33.1 94.1,32.6 95.5,32 96.9,31.5 98.3,31 99.6,30.5 101,30 102.4,29.5 103.8,29 105.1,28.6 106.5,28.1 107.9,27.7 109.3,27.3 110.6,26.9 112,26.5 113.4,26.1 114.8,25.7 116.1,25.3 117.5,25 118.9,24.7 120.3,24.3 121.6,24 123,23.7 124.4,23.4 125.8,23.1 127.1,22.9 128.5,22.6 129.9,22.4 131.3,22.1 132.6,21.9 134,21.7 135.4,21.5 136.8,21.3 138.1,21.2 139.5,21 140.9,20.9 142.3,20.7 143.6,20.6 145,20.5 146.4,20.4 147.8,20.3 149.1,20.2 150.5,20.1 151.9,20.1 153.3,20.1 154.6,20 156,20 157.4,20 158.8,20 160.1,20 161.5,20.1 162.9,20.1 164.3,20.2 165.6,20.2 167,20.3 168.4,20.4 169.8,20.5 171.1,20.6 172.5,20.7 173.9,20.9 175.3,21 176.6,21.2 178,21.3 179.4,21.5 180.8,21.7 182.1,21.9 183.5,22.2 184.9,22.4 186.3,22.6 187.6,22.9 189,23.2 190.4,23.4 191.8,23.7 193.1,24 194.5,24.4 195.9,24.7 197.3,25 198.6,25.4 200,25.7 201.4,26.1 202.8,26.5 204.1,26.9 205.5,27.3 206.9,27.7 208.3,28.2 209.6,28.6 211,29.1 212.4,29.5 213.8,30 215.1,30.5 216.5,31 217.9,31.5 219.3,32.1 220.6,32.6 222,33.2 223.4,33.7 224.8,34.3 226.1,34.9 227.5,35.5 228.9,36.1 230.3,36.7 231.6,37.4 233,38 234.4,38.7 235.8,39.4 237.1,40.1 238.5,40.8 239.9,41.5 241.3,42.2 242.6,42.9 244,43.7" fill="none" stroke="#2563c9" stroke-width="2" stroke-linejoin="round"/><text x="64" y="105" text-anchor="middle" font-size="14" fill="#1f2530"><tspan font-style="italic">a</tspan></text><text x="204" y="105" text-anchor="middle" font-size="14" fill="#1f2530"><tspan font-style="italic">b</tspan></text><text x="32" y="18" text-anchor="start" font-size="14" fill="#2563c9"><tspan font-style="italic">y</tspan> = <tspan font-style="italic">f</tspan>(<tspan font-style="italic">x</tspan>)</text></svg>
:::
:::

::: sampunkt "Tecken"
- Ligger området **under** $x$-axeln blir integralens värde **negativt**.
- En area kan aldrig vara negativ. Arean är då integralens värde utan minustecknet.
- Ligger delar på båda sidor tar bidragen ut varandra. Den största delen avgör tecknet.
:::

::: sampunkt "Beräkna ur en graf"
- Är grafen en rät linje: dela upp området i rektanglar och trianglar och summera.
- Areor anges med areaenheter, a.e. Ett integralvärde anges **utan** enhet.
- Kontrollera att gränserna verkligen är områdets $x$-värden.
:::

:::
