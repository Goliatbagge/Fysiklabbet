---
id: ma3c-4.S
title: Sammanfattning
course: Matematik fortsättning nivå 1c
chapter: Kurvor och extremvärden
chapterNumber: 4
section: '4.S'
---

# Sammanfattning: Kurvor och extremvärden

Det här kapitlet handlade om vad derivatan berättar om en funktions graf. Du har använt
derivatans tecken för att avgöra var en funktion växer och avtar, och derivatans
nollställen för att hitta extrempunkter och skissa grafer. Andraderivatan har visat hur
kurvan böjer sig. Till sist har du löst extremvärdesproblem, både för hand och med
GeoGebra.

## Begrepp att kunna

**Växande och avtagande**

- **växande**: en funktion är växande i ett intervall om funktionsvärdet aldrig minskar
  när $x$ ökar.
- **avtagande**: en funktion är avtagande i ett intervall om funktionsvärdet aldrig ökar
  när $x$ ökar.
- **strängt växande** och **strängt avtagande**: funktionsvärdet ökar, eller minskar,
  hela tiden. Kurvan har ingen vågrät del.
- **teckentabell**: en tabell som visar vilket tecken derivatan har i varje intervall.

**Punkter där derivatan är noll**

- **lokal maximipunkt**: en punkt där kurvan vänder i en topp. Funktionsvärdet där är ett
  **lokalt maximum**.
- **lokal minimipunkt**: en punkt där kurvan vänder i en dal. Funktionsvärdet där är ett
  **lokalt minimum**.
- **lokal extrempunkt**: gemensamt namn för lokala maximipunkter och minimipunkter.
- **lokalt extremvärde**: funktionsvärdet i en lokal extrempunkt. Det är ett enda tal,
  medan punkten har två koordinater.
- **terrasspunkt**: en punkt där tangenten är vågrät men kurvan inte vänder.
- **karaktär**: vilken sorts punkt det är, alltså maximipunkt, minimipunkt eller
  terrasspunkt.

**Intervall och grafer**

- **slutet intervall**: ett intervall där båda ändpunkterna är med, till exempel
  $a \leq x \leq b$.
- **kurvkonstruktion**: att skissa en graf med hjälp av derivatan.

**Andraderivatan**

- **andraderivatan**, $f''(x)$: derivatan av derivatan. Den utläses "$f$ bis av $x$" och
  visar hur grafens lutning ändras.
- **konvex**: kurvan böjer sig uppåt, som en glad mun. Lutningen ökar.
- **konkav**: kurvan böjer sig nedåt, som en sur mun. Lutningen minskar.
- **inflexionspunkt**: en punkt där kurvan går från konkav till konvex, eller tvärtom.

**Tillämpningar**

- **extremvärdesproblem**: en uppgift där vi söker ett största eller ett minsta värde.
  Det kallas också **optimeringsproblem**.

## Formler

::: formel "Derivatans tecken"
- Är $f'(x) > 0$ i ett helt intervall är funktionen växande där.
- Är $f'(x) < 0$ i ett helt intervall är funktionen avtagande där.
- Där $f'(x) = 0$ är tangenten vågrät.
:::

::: formel "Karaktären ur derivatans tecken"
Om $f'(a) = 0$ avgör derivatans tecken före och efter $x = a$:

- Från $+$ till $-$ ger en lokal maximipunkt.
- Från $-$ till $+$ ger en lokal minimipunkt.
- Samma tecken på båda sidor ger en terrasspunkt.
:::

::: formel "Andraderivatans tecken"
- Är $f''(x) > 0$ i ett helt intervall är kurvan konvex där.
- Är $f''(x) < 0$ i ett helt intervall är kurvan konkav där.
- Där $f''(x) = 0$ **och** $f''(x)$ byter tecken har kurvan en inflexionspunkt.
:::

::: formel "Karaktären ur andraderivatan"
Om $f'(a) = 0$ gäller:

- $f''(a) < 0$ ger en lokal maximipunkt.
- $f''(a) > 0$ ger en lokal minimipunkt.
- $f''(a) = 0$ ger inget besked. Gör en teckentabell för $f'(x)$.
:::

## Samband och metoder

Funktionen $f(x) = x^3 - 9x^2 + 24x - 16$ är exempel i flera av metoderna här nedanför.

**Läsa av en graf**

- **Grafen till $f(x)$:** funktionen växer där kurvan stiger och avtar där den sjunker.
- **Grafen till $f'(x)$:** funktionen $f(x)$ växer där grafen ligger ovanför $x$-axeln och
  avtar där den ligger under. Där grafen skär eller nuddar axeln har grafen till $f(x)$ en
  vågrät tangent.
- **Intervallen** läses av på $x$-axeln. Är de flera skrivs "eller" mellan dem, till
  exempel $x < 2$ eller $x > 4$.

**Bestämma extrempunkter med en teckentabell**

1. **Derivera och lös $f'(x) = 0$.** Derivatan är $f'(x) = 3x^2 - 18x + 24$. Ekvationen
   $3x^2 - 18x + 24 = 0$ ger $x^2 - 6x + 8 = 0$, som har lösningarna $x = 2$ och $x = 4$.
2. **Beräkna $y$-koordinaterna** med den ursprungliga funktionen, inte med derivatan:
   $f(2) = 4$ och $f(4) = 0$.
3. **Beräkna derivatan för ett $x$-värde i varje intervall:** $f'(1) = 9$, $f'(3) = -3$
   och $f'(5) = 9$. Bara tecknet är intressant.
4. **Gör teckentabellen** och läs av karaktären.

| $x$ | | $2$ | | $4$ | |
|:---:|:---:|:---:|:---:|:---:|:---:|
| $f'(x)$ | $+$ | $0$ | $-$ | $0$ | $+$ |
| $f(x)$ | $\nearrow$ | $4$ | $\searrow$ | $0$ | $\nearrow$ |

Punkten $(2, 4)$ är en lokal maximipunkt och $(4, 0)$ är en lokal minimipunkt. Funktionen
är växande för $x < 2$ eller $x > 4$ och avtagande för $2 < x < 4$.

- **Alla nollställen ger inte extrempunkter.** Kurvan $y = x^3$ har vågrät tangent i
  origo, men derivatan $y' = 3x^2$ är positiv på båda sidor. Origo är en terrasspunkt.
- **En andragradsfunktion** behöver ingen teckentabell. Är koefficienten framför $x^2$
  positiv har grafen en minimipunkt, och är den negativ har grafen en maximipunkt.

**Använda andraderivatan**

- **Karaktären:** $f''(x) = 6x - 18$ ger $f''(2) = -6 < 0$ och $f''(4) = 6 > 0$. Alltså är
  det en maximipunkt där $x = 2$ och en minimipunkt där $x = 4$.
- **Inflexionspunkten:** $6x - 18 = 0$ ger $x = 3$. Andraderivatan är negativ till vänster
  om $x = 3$ och positiv till höger, så den byter tecken. Eftersom $f(3) = 2$ är
  inflexionspunkten $(3, 2)$. Kurvan är konkav för $x < 3$ och konvex för $x > 3$.
- **Det måste vara ett teckenbyte.** $y = x^4$ har andraderivatan $y'' = 12x^2$, som är noll
  i origo men positiv på båda sidor. Origo är ingen inflexionspunkt.
- **Är både $f'(a) = 0$ och $f''(a) = 0$** kan punkten vara en terrasspunkt, en minimipunkt
  eller en maximipunkt. Då behövs en teckentabell för $f'(x)$.
- **I en tredjegradsfunktion** ligger inflexionspunkten mitt emellan extrempunkterna, här
  $x = \dfrac{2 + 4}{2} = 3$.
- **I grafen till $f'(x)$** syns inflexionspunkten som en extrempunkt, och i grafen till
  $f''(x)$ som ett nollställe med teckenbyte.

**Hur snabbt ökar funktionen?**

| $f'(x)$ | $f''(x)$ | Funktionen |
|:---:|:---:|:---|
| $+$ | $+$ | ökar allt snabbare |
| $+$ | $-$ | ökar allt långsammare |
| $-$ | $-$ | minskar allt snabbare |
| $-$ | $+$ | minskar allt långsammare |

Går en växande kurva från konvex till konkav ökar funktionen snabbast i inflexionspunkten.

**Största och minsta värde i ett slutet intervall**

Bestäm största och minsta värdet när $3 \leq x \leq 6$:

1. **Ändpunkterna:** $f(3) = 2$ och $f(6) = 20$.
2. **Derivatans nollställen i intervallet:** bara $x = 4$ ligger i intervallet, och
   $f(4) = 0$.
3. **Jämför värdena.** Det största värdet är 20 och det minsta är 0.

- **Utan ändpunkter**, till exempel när $x > 0$, gör du en teckentabell. Avtar funktionen
  fram till en minimipunkt och växer hela vägen efter den, finns det minsta värdet där.

**Skissa en graf**

1. Bestäm punkterna där $f'(x) = 0$ och deras karaktär.
2. Beräkna en punkt till på var sida, här $f(1) = 0$ och $f(5) = 4$. Är intervallet slutet
   tar du med ändpunkterna.
3. Dra en jämn kurva genom punkterna, med vågrät tangent där derivatan är noll.

**Lösa extremvärdesproblem**

En rektangel ska ha arean $36\ \mathrm{cm}^2$. Hur liten kan omkretsen bli?

1. **Teckna funktionen med en variabel.** Med sidorna $x$ och $y$ cm är omkretsen
   $O = 2x + 2y$. Arean ger villkoret $x \cdot y = 36$, så $y = \dfrac{36}{x}$ och

$$
O(x) = 2x + 2 \cdot \frac{36}{x} = 2x + \frac{72}{x}
$$

2. **Bestäm vilka värden variabeln kan ha.** En sida är positiv, så $x > 0$.
3. **Derivera och sök derivatans nollställen.** Lösningen $x = -6$ stryks, eftersom $x > 0$.

$$
\begin{aligned}
O'(x) = 2 - \frac{72}{x^2} &= 0 \\
2 &= \frac{72}{x^2} \\
2x^2 &= 72 \\
x^2 &= 36 \\
x &= \pm\sqrt{36} \\
x &= \pm 6
\end{aligned}
$$

4. **Avgör om det är ett minsta värde.** $O''(x) = \dfrac{144}{x^3}$ är positiv för alla
   $x > 0$. Kurvan är konvex hela vägen, så omkretsen är minst när $x = 6$.
5. **Svara på frågan.** $O(6) = 2 \cdot 6 + \dfrac{72}{6} = 24$. Omkretsen kan som minst bli
   24 cm.

**Extremvärdesproblem med GeoGebra**

- **Funktionen med en variabel** och variabelns möjliga värden måste du fortfarande ta
  fram själv.
- **Kommandot:** skriv in `f(x)=2x+72/x` och `Extrempunkt(`<wbr>`f, 0, 20)`. Svaret är
  $(6, 24)$.
- **Första koordinaten** är variabelns värde och **andra koordinaten** är funktionens
  värde.
- **Avrundat eller exakt:** GeoGebra avrundar punktens koordinater. `Lös(f'(x)=0)`
  ger derivatans nollställen exakt.
- **Titta på grafen.** En extrempunkt utanför intervallet räknas inte, och det största
  eller minsta värdet kan finnas i en ändpunkt. Ett frågetecken betyder att det inte finns
  någon extrempunkt i intervallet.

## Figurer värda att minnas

Grafen till $f(x) = x^3 - 9x^2 + 24x - 16$ från metoderna ovan. Den blå delen är konkav, och
där är $f''(x) < 0$. Den röda delen är konvex, och där är $f''(x) > 0$. De möts i
inflexionspunkten, som ligger mitt emellan extrempunkterna:

::: figur
<svg viewBox="0 0 264 262" width="343" height="340" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="Grafen till f(x) = x³ − 9x² + 24x − 16. Den stiger till maximipunkten (2, 4), sjunker genom inflexionspunkten (3, 2) till minimipunkten (4, 0) och stiger sedan igen. Den är konkav till vänster om inflexionspunkten och konvex till höger.">
<line x1="4" y1="200" x2="248" y2="200" stroke="#1f2530" stroke-width="1.6"/><polygon points="260,200 248,195.5 248,204.5" fill="#1f2530"/>
<line x1="14" y1="256" x2="14" y2="18" stroke="#1f2530" stroke-width="1.6"/><polygon points="14,6 9.5,18 18.5,18" fill="#1f2530"/>
<text x="256" y="218" font-size="13" text-anchor="middle" font-style="italic" fill="#1f2530">x</text><text x="25" y="16" font-size="13" text-anchor="start" font-style="italic" fill="#1f2530">y</text>
<path d="M 48.9,250.6 L 50.9,232.7 L 52.9,215.8 L 55,200 L 57.1,185.2 L 59.1,171.4 L 61.1,158.6 L 63.2,146.7 L 65.3,135.7 L 67.3,125.6 L 69.3,116.4 L 71.4,108.1 L 73.4,100.5 L 75.5,93.8 L 77.5,87.8 L 79.6,82.5 L 81.6,78 L 83.7,74.1 L 85.8,70.9 L 87.8,68.4 L 89.9,66.4 L 91.9,65.1 L 93.9,64.3 L 96,64 L 98,64.3 L 100.1,65 L 102.1,66.2 L 104.2,67.8 L 106.3,69.8 L 108.3,72.3 L 110.4,75 L 112.4,78.1 L 114.4,81.6 L 116.5,85.3 L 118.5,89.2 L 120.6,93.4 L 122.6,97.8 L 124.7,102.3 L 126.8,107 L 128.8,111.9 L 130.9,116.8 L 132.9,121.8 L 134.9,126.9 L 137,132" fill="none" stroke="#2563c9" stroke-width="2.4"/><path d="M 137,132 L 139.1,137.1 L 141.1,142.2 L 143.2,147.2 L 145.2,152.1 L 147.3,157 L 149.3,161.7 L 151.3,166.2 L 153.4,170.6 L 155.5,174.8 L 157.5,178.8 L 159.6,182.4 L 161.6,185.9 L 163.7,189 L 165.7,191.7 L 167.8,194.2 L 169.8,196.2 L 171.8,197.8 L 173.9,199 L 176,199.7 L 178,200 L 180,199.7 L 182.1,198.9 L 184.2,197.6 L 186.2,195.6 L 188.3,193.1 L 190.3,189.9 L 192.4,186 L 194.4,181.5 L 196.5,176.2 L 198.5,170.3 L 200.5,163.5 L 202.6,155.9 L 204.7,147.6 L 206.7,138.4 L 208.8,128.3 L 210.8,117.3 L 212.9,105.4 L 214.9,92.6 L 217,78.8 L 219,64 L 221.1,48.2 L 223.1,31.3 L 225.2,13.4" fill="none" stroke="#c8324a" stroke-width="2.4"/>
<circle cx="96" cy="64" r="4" fill="#2563c9"/><circle cx="137" cy="132" r="4" fill="#1f2530"/><circle cx="178" cy="200" r="4" fill="#c8324a"/>
<text x="96" y="36" font-size="13" text-anchor="middle" fill="#2563c9">Maximipunkt</text><text x="96" y="52" font-size="13" text-anchor="middle" fill="#2563c9">(2, 4)</text>
<text x="104.2" y="165.3" font-size="13" text-anchor="middle" fill="#1f2530">Inflexions-</text><text x="104.2" y="183" font-size="13" text-anchor="middle" fill="#1f2530">punkt (3, 2)</text>
<text x="178" y="220" font-size="13" text-anchor="middle" fill="#c8324a">Minimipunkt</text><text x="178" y="236" font-size="13" text-anchor="middle" fill="#c8324a">(4, 0)</text>
</svg>
:::

Där derivatan är noll avgör tecknen på var sida om punkten vilken karaktär den har:

::: figur
<svg viewBox="8 0 280 226" width="336" height="271" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="Fyra punkter med vågrät tangent. I en maximipunkt är derivatan positiv före och negativ efter. I en minimipunkt är den negativ före och positiv efter. I en terrasspunkt har den samma tecken på båda sidor, antingen positivt eller negativt."><polyline points="24.6,78.4 26.2,75.5 27.9,72.6 29.5,69.9 31.2,67.3 32.8,64.8 34.5,62.4 36.1,60.1 37.8,57.9 39.4,55.7 41.1,53.7 42.7,51.8 44.4,50 46,48.2 47.7,46.6 49.3,45.1 50.9,43.7 52.6,42.3 54.2,41.1 55.9,40 57.5,38.9 59.2,38 60.8,37.2 62.5,36.4 64.1,35.8 65.8,35.2 67.4,34.8 69.1,34.4 70.7,34.2 72.4,34 74,34 75.6,34 77.3,34.2 78.9,34.4 80.6,34.8 82.2,35.2 83.9,35.8 85.5,36.4 87.2,37.2 88.8,38 90.5,38.9 92.1,40 93.8,41.1 95.4,42.3 97.1,43.7 98.7,45.1 100.3,46.6 102,48.2 103.6,50 105.3,51.8 106.9,53.7 108.6,55.7 110.2,57.9 111.9,60.1 113.5,62.4 115.2,64.8 116.8,67.3 118.5,69.9 120.1,72.6 121.8,75.5 123.4,78.4" fill="none" stroke="#2563c9" stroke-width="2.6" stroke-linejoin="round"/><line x1="49" y1="34" x2="99" y2="34" stroke="#c8324a" stroke-width="2.2"/><circle cx="74" cy="34" r="3.8" fill="#c8324a"/><text x="38" y="101" font-size="17" text-anchor="middle" fill="#1f2530">+</text><text x="74" y="101" font-size="17" text-anchor="middle" fill="#c8324a">0</text><text x="110" y="101" font-size="17" text-anchor="middle" fill="#1f2530">−</text><text x="74" y="17" font-size="16" text-anchor="middle" fill="#1f2530">maximipunkt</text><polyline points="172.6,29.6 174.2,32.5 175.9,35.4 177.5,38.1 179.2,40.7 180.8,43.2 182.5,45.6 184.1,47.9 185.8,50.1 187.4,52.3 189.1,54.3 190.7,56.2 192.4,58 194,59.8 195.7,61.4 197.3,62.9 198.9,64.3 200.6,65.7 202.2,66.9 203.9,68 205.5,69.1 207.2,70 208.8,70.8 210.5,71.6 212.1,72.2 213.8,72.8 215.4,73.2 217.1,73.6 218.7,73.8 220.4,74 222,74 223.6,74 225.3,73.8 226.9,73.6 228.6,73.2 230.2,72.8 231.9,72.2 233.5,71.6 235.2,70.8 236.8,70 238.5,69.1 240.1,68 241.8,66.9 243.4,65.7 245.1,64.3 246.7,62.9 248.3,61.4 250,59.8 251.6,58 253.3,56.2 254.9,54.3 256.6,52.3 258.2,50.1 259.9,47.9 261.5,45.6 263.2,43.2 264.8,40.7 266.5,38.1 268.1,35.4 269.8,32.5 271.4,29.6" fill="none" stroke="#2563c9" stroke-width="2.6" stroke-linejoin="round"/><line x1="197" y1="74" x2="247" y2="74" stroke="#c8324a" stroke-width="2.2"/><circle cx="222" cy="74" r="3.8" fill="#c8324a"/><text x="186" y="101" font-size="17" text-anchor="middle" fill="#1f2530">−</text><text x="222" y="101" font-size="17" text-anchor="middle" fill="#c8324a">0</text><text x="258" y="101" font-size="17" text-anchor="middle" fill="#1f2530">+</text><text x="222" y="17" font-size="16" text-anchor="middle" fill="#1f2530">minimipunkt</text><polyline points="29.2,210.9 30.7,207.7 32.1,204.7 33.6,202 35.1,199.4 36.6,197 38.1,194.8 39.6,192.8 41.1,191 42.6,189.3 44.1,187.7 45.6,186.3 47.1,185.1 48.6,184 50.1,183 51.6,182.1 53.1,181.3 54.6,180.7 56.1,180.1 57.6,179.6 59.1,179.2 60.5,178.9 62,178.6 63.5,178.4 65,178.3 66.5,178.2 68,178.1 69.5,178 71,178 72.5,178 74,178 75.5,178 77,178 78.5,178 80,177.9 81.5,177.8 83,177.7 84.5,177.6 86,177.4 87.5,177.1 88.9,176.8 90.4,176.4 91.9,175.9 93.4,175.3 94.9,174.7 96.4,173.9 97.9,173 99.4,172 100.9,170.9 102.4,169.7 103.9,168.3 105.4,166.7 106.9,165 108.4,163.2 109.9,161.2 111.4,159 112.9,156.6 114.4,154 115.9,151.3 117.3,148.3 118.8,145.1" fill="none" stroke="#2563c9" stroke-width="2.6" stroke-linejoin="round"/><line x1="49" y1="178" x2="99" y2="178" stroke="#c8324a" stroke-width="2.2"/><circle cx="74" cy="178" r="3.8" fill="#c8324a"/><text x="38" y="223" font-size="17" text-anchor="middle" fill="#1f2530">+</text><text x="74" y="223" font-size="17" text-anchor="middle" fill="#c8324a">0</text><text x="110" y="223" font-size="17" text-anchor="middle" fill="#1f2530">+</text><text x="74" y="139" font-size="16" text-anchor="middle" fill="#1f2530">terrasspunkt</text><polyline points="177.2,145.1 178.7,148.3 180.1,151.3 181.6,154 183.1,156.6 184.6,159 186.1,161.2 187.6,163.2 189.1,165 190.6,166.7 192.1,168.3 193.6,169.7 195.1,170.9 196.6,172 198.1,173 199.6,173.9 201.1,174.7 202.6,175.3 204.1,175.9 205.6,176.4 207.1,176.8 208.5,177.1 210,177.4 211.5,177.6 213,177.7 214.5,177.8 216,177.9 217.5,178 219,178 220.5,178 222,178 223.5,178 225,178 226.5,178 228,178.1 229.5,178.2 231,178.3 232.5,178.4 234,178.6 235.5,178.9 236.9,179.2 238.4,179.6 239.9,180.1 241.4,180.7 242.9,181.3 244.4,182.1 245.9,183 247.4,184 248.9,185.1 250.4,186.3 251.9,187.7 253.4,189.3 254.9,191 256.4,192.8 257.9,194.8 259.4,197 260.9,199.4 262.4,202 263.9,204.7 265.3,207.7 266.8,210.9" fill="none" stroke="#2563c9" stroke-width="2.6" stroke-linejoin="round"/><line x1="197" y1="178" x2="247" y2="178" stroke="#c8324a" stroke-width="2.2"/><circle cx="222" cy="178" r="3.8" fill="#c8324a"/><text x="186" y="223" font-size="17" text-anchor="middle" fill="#1f2530">−</text><text x="222" y="223" font-size="17" text-anchor="middle" fill="#c8324a">0</text><text x="258" y="223" font-size="17" text-anchor="middle" fill="#1f2530">−</text><text x="222" y="139" font-size="16" text-anchor="middle" fill="#1f2530">terrasspunkt</text></svg>
:::

Största och minsta värdet i ett slutet intervall finns i en ändpunkt eller där derivatan är
noll. Här finns det största i en ändpunkt:

::: figur
<svg viewBox="0 0 300 242.8" width="336" height="272" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="En kurva i intervallet från a till b, med båda ändpunkterna markerade. Kurvan stiger till en topp, sjunker till en dal och stiger sedan till ändpunkten b. Det största värdet finns i ändpunkten b och det minsta värdet i dalen."><line x1="14" y1="216.4" x2="282" y2="216.4" stroke="#1f2530" stroke-width="1.6"/><polygon points="288,216.4 279,211.9 279,220.9" fill="#1f2530"/><line x1="33.2" y1="238.8" x2="33.2" y2="14" stroke="#1f2530" stroke-width="1.6"/><polygon points="33.2,8 28.7,17 37.7,17" fill="#1f2530"/><text x="287" y="207.4" font-size="17" text-anchor="end" fill="#1f2530"><tspan font-style="italic">x</tspan></text><text x="43.2" y="19" font-size="17" text-anchor="start" fill="#1f2530"><tspan font-style="italic">y</tspan></text><line x1="52.4" y1="216.4" x2="52.4" y2="109.1" stroke="#1f2530" stroke-width="1.1" stroke-dasharray="4 4"/><line x1="239.6" y1="216.4" x2="239.6" y2="36.1" stroke="#1f2530" stroke-width="1.1" stroke-dasharray="4 4"/><polyline points="52.4,109.1 54.9,105.4 57.4,102.2 59.9,99.3 62.4,96.7 64.9,94.6 67.4,92.8 69.9,91.3 72.4,90.1 74.9,89.3 77.4,88.7 79.9,88.4 82.4,88.4 84.8,88.7 87.3,89.2 89.8,89.9 92.3,90.8 94.8,91.9 97.3,93.2 99.8,94.7 102.3,96.3 104.8,98.1 107.3,100 109.8,102.1 112.3,104.2 114.8,106.4 117.3,108.7 119.8,111.1 122.3,113.5 124.8,116 127.3,118.5 129.8,121 132.3,123.5 134.8,125.9 137.3,128.4 139.8,130.8 142.3,133.1 144.8,135.4 147.2,137.6 149.7,139.7 152.2,141.7 154.7,143.5 157.2,145.2 159.7,146.8 162.2,148.2 164.7,149.4 167.2,150.5 169.7,151.3 172.2,151.9 174.7,152.3 177.2,152.4 179.7,152.3 182.2,151.9 184.7,151.2 187.2,150.2 189.7,148.9 192.2,147.2 194.7,145.3 197.2,142.9 199.7,140.2 202.2,137.2 204.7,133.7 207.2,129.8 209.6,125.5 212.1,120.8 214.6,115.6 217.1,110 219.6,103.8 222.1,97.2 224.6,90.1 227.1,82.5 229.6,74.3 232.1,65.6 234.6,56.4 237.1,46.5 239.6,36.1" fill="none" stroke="#2563c9" stroke-width="2.4" stroke-linejoin="round"/><circle cx="52.4" cy="109.1" r="3.6" fill="#1f2530"/><circle cx="239.6" cy="36.1" r="3.6" fill="#c8324a"/><circle cx="81.2" cy="88.4" r="3.6" fill="#1f2530"/><circle cx="177.2" cy="152.4" r="3.6" fill="#c8324a"/><text x="52.4" y="240" font-size="17" text-anchor="middle" fill="#1f2530"><tspan font-style="italic">a</tspan></text><text x="239.6" y="240" font-size="17" text-anchor="middle" fill="#1f2530"><tspan font-style="italic">b</tspan></text><text x="230" y="43.2" font-size="17" text-anchor="end" fill="#c8324a">största värdet</text><text x="177.2" y="180.8" font-size="17" text-anchor="middle" fill="#c8324a">minsta värdet</text></svg>
:::

En funktion kan öka eller minska på fyra sätt:

::: figur
<svg viewBox="4 2 292 250" width="387" height="332" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="Fyra kurvor. Växande och konvex: ökar allt snabbare. Växande och konkav: ökar allt långsammare. Avtagande och konkav: minskar allt snabbare. Avtagande och konvex: minskar allt långsammare."><polyline points="36,78 38.5,77.9 41,77.7 43.5,77.4 46,76.9 48.5,76.3 51,75.6 53.5,74.7 56,73.8 58.5,72.6 61,71.4 63.5,70 66,68.4 68.5,66.8 71,65 73.5,63.1 76,61 78.5,58.8 81,56.5 83.5,54 86,51.4 88.5,48.7 91,45.9 93.5,42.9 96,39.8 98.5,36.5 101,33.1 103.5,29.6 106,25.9 108.5,22.2 111,18.2 113.5,14.2 116,10" fill="none" stroke="#c8324a" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/><text x="76" y="100" text-anchor="middle" font-size="15" fill="#1f2530">Ökar</text><text x="76" y="119" text-anchor="middle" font-size="15" fill="#1f2530">allt snabbare</text><polyline points="184,78 186.5,73.8 189,69.8 191.5,65.8 194,62.1 196.5,58.4 199,54.9 201.5,51.5 204,48.3 206.5,45.1 209,42.1 211.5,39.3 214,36.6 216.5,34 219,31.5 221.5,29.2 224,27 226.5,24.9 229,23 231.5,21.2 234,19.6 236.5,18 239,16.6 241.5,15.4 244,14.3 246.5,13.3 249,12.4 251.5,11.7 254,11.1 256.5,10.6 259,10.3 261.5,10.1 264,10" fill="none" stroke="#2563c9" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/><text x="224" y="100" text-anchor="middle" font-size="15" fill="#1f2530">Ökar</text><text x="224" y="119" text-anchor="middle" font-size="15" fill="#1f2530">allt långsammare</text><polyline points="36,136 38.5,136.1 41,136.3 43.5,136.6 46,137.1 48.5,137.7 51,138.4 53.5,139.3 56,140.3 58.5,141.4 61,142.6 63.5,144 66,145.6 68.5,147.2 71,149 73.5,150.9 76,153 78.5,155.2 81,157.5 83.5,160 86,162.6 88.5,165.3 91,168.1 93.5,171.1 96,174.3 98.5,177.5 101,180.9 103.5,184.4 106,188.1 108.5,191.8 111,195.8 113.5,199.8 116,204" fill="none" stroke="#2563c9" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/><text x="76" y="226" text-anchor="middle" font-size="15" fill="#1f2530">Minskar</text><text x="76" y="245" text-anchor="middle" font-size="15" fill="#1f2530">allt snabbare</text><polyline points="184,136 186.5,140.2 189,144.2 191.5,148.2 194,151.9 196.5,155.6 199,159.1 201.5,162.5 204,165.8 206.5,168.9 209,171.9 211.5,174.7 214,177.4 216.5,180 219,182.5 221.5,184.8 224,187 226.5,189.1 229,191 231.5,192.8 234,194.4 236.5,196 239,197.4 241.5,198.6 244,199.8 246.5,200.7 249,201.6 251.5,202.3 254,202.9 256.5,203.4 259,203.7 261.5,203.9 264,204" fill="none" stroke="#c8324a" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/><text x="224" y="226" text-anchor="middle" font-size="15" fill="#1f2530">Minskar</text><text x="224" y="245" text-anchor="middle" font-size="15" fill="#1f2530">allt långsammare</text></svg>
:::

## Inför provet

- Kan du avgöra var en funktion växer och avtar, ur grafen till $f(x)$ och ur grafen till
  $f'(x)$?
- Vet du skillnaden mellan växande och strängt växande?
- Kan du göra en teckentabell och läsa av den?
- Kan du bestämma lokala extrempunkter, med båda koordinaterna och rätt karaktär?
- Kan du skilja en terrasspunkt från en extrempunkt?
- Kan du bestämma största och minsta värdet i ett slutet intervall?
- Kan du skissa en graf med hjälp av derivatan?
- Kan du förklara vad andraderivatan visar och avgöra var en kurva är konvex och konkav?
- Kan du bestämma en inflexionspunkt och kontrollera att andraderivatan byter tecken?
- Kan du använda andraderivatan för att avgöra karaktären, och vet du vad du gör när den är
  noll?
- Kan du tolka vad det betyder att något ökar allt snabbare eller allt långsammare?
- Kan du teckna en funktion med en variabel för det som ska bli störst eller minst?
- Kan du avgöra vilka värden variabeln kan ha och stryka en lösning som inte är möjlig?
- Kan du lösa ett extremvärdesproblem med GeoGebra och kontrollera svaret med grafen?
