---
id: ma2a-4.7
title: Välja och granska modeller
course: Matematik nivå 2a
chapter: Potenser och exponentialekvationer
chapterNumber: 4
section: '4.7'
---

# Välja och granska modeller

År 2020 fanns det 400 elbilar i en kommun. År 2024 fanns det 900. Hur många finns det år 2030?
Det beror på vilken **modell** vi väljer, alltså vilken formel vi låter beskriva verkligheten.
Här lär du dig att välja modell och att avgöra om svaret går att lita på.

## Tre sorters modeller

::: formel "Tre sorters modeller"
- **Linjär modell**, $y = kx + m$: $y$ ändras med **lika mycket** i varje steg, till exempel med 500 kr varje år.
- **Exponentiell modell**, $y = C \cdot a^x$: $y$ ändras med **samma procent** i varje steg, till exempel med 5 % varje år.
- **Potensmodell**, $y = C \cdot x^a$: $y$ beror på en potens av $x$, till exempel på en area, $x^2$, eller en volym, $x^3$.
:::

::: figur
<svg viewBox="0 0 271.1 232" width="343" height="294" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, sans-serif" role="img" aria-label="Tre grafer. Den linjära modellen y = 2x + 3 är en rät linje. Den exponentiella modellen y = 3 gånger 1,35 upphöjt till x börjar i 3 och blir brantare och brantare. Potensmodellen y = 0,3x i kvadrat börjar i origo och blir också brantare och brantare."><line x1="33.1" y1="20" x2="33.1" y2="208" stroke="#c9d3df" stroke-width="1.1"/><line x1="69.1" y1="20" x2="69.1" y2="208" stroke="#c9d3df" stroke-width="1.1"/><line x1="105.1" y1="20" x2="105.1" y2="208" stroke="#c9d3df" stroke-width="1.1"/><line x1="141.1" y1="20" x2="141.1" y2="208" stroke="#c9d3df" stroke-width="1.1"/><line x1="177.1" y1="20" x2="177.1" y2="208" stroke="#c9d3df" stroke-width="1.1"/><line x1="213.1" y1="20" x2="213.1" y2="208" stroke="#c9d3df" stroke-width="1.1"/><line x1="249.1" y1="20" x2="249.1" y2="208" stroke="#c9d3df" stroke-width="1.1"/><line x1="33.1" y1="208" x2="249.1" y2="208" stroke="#c9d3df" stroke-width="1.1"/><line x1="33.1" y1="161" x2="249.1" y2="161" stroke="#c9d3df" stroke-width="1.1"/><line x1="33.1" y1="114" x2="249.1" y2="114" stroke="#c9d3df" stroke-width="1.1"/><line x1="33.1" y1="67" x2="249.1" y2="67" stroke="#c9d3df" stroke-width="1.1"/><line x1="33.1" y1="20" x2="249.1" y2="20" stroke="#c9d3df" stroke-width="1.1"/><text x="33.1" y="225" font-size="14" text-anchor="middle" fill="#1f2933">0</text><text x="69.1" y="225" font-size="14" text-anchor="middle" fill="#1f2933">1</text><text x="105.1" y="225" font-size="14" text-anchor="middle" fill="#1f2933">2</text><text x="141.1" y="225" font-size="14" text-anchor="middle" fill="#1f2933">3</text><text x="177.1" y="225" font-size="14" text-anchor="middle" fill="#1f2933">4</text><text x="213.1" y="225" font-size="14" text-anchor="middle" fill="#1f2933">5</text><text x="249.1" y="225" font-size="14" text-anchor="middle" fill="#1f2933">6</text><text x="27.1" y="165.6" font-size="14" text-anchor="end" fill="#1f2933">5</text><text x="27.1" y="118.6" font-size="14" text-anchor="end" fill="#1f2933">10</text><text x="27.1" y="71.6" font-size="14" text-anchor="end" fill="#1f2933">15</text><text x="27.1" y="24.6" font-size="14" text-anchor="end" fill="#1f2933">20</text><line x1="33.1" y1="208" x2="259.1" y2="208" stroke="#1f2933" stroke-width="1.6"/><polygon points="266.1,208 257.1,203.5 257.1,212.5" fill="#1f2933"/><line x1="33.1" y1="208" x2="33.1" y2="10" stroke="#1f2933" stroke-width="1.6"/><polygon points="33.1,3 28.6,12 37.6,12" fill="#1f2933"/><text x="33.1" y="225" font-size="14" text-anchor="middle" fill="#1f2933">0</text><text x="262.1" y="199" font-size="15" text-anchor="middle" font-style="italic" fill="#1f2933">x</text><text x="42.1" y="12" font-size="15" font-style="italic" fill="#1f2933">y</text><path d="M 33.1 179.8 L 35.1 178.8 L 37.1 177.7 L 39.1 176.7 L 41.1 175.6 L 43.1 174.6 L 45.1 173.5 L 47.1 172.5 L 49.1 171.4 L 51.1 170.4 L 53.1 169.4 L 55.1 168.3 L 57.1 167.3 L 59.1 166.2 L 61.1 165.2 L 63.1 164.1 L 65.1 163.1 L 67.1 162 L 69.1 161 L 71.1 160 L 73.1 158.9 L 75.1 157.9 L 77.1 156.8 L 79.1 155.8 L 81.1 154.7 L 83.1 153.7 L 85.1 152.6 L 87.1 151.6 L 89.1 150.6 L 91.1 149.5 L 93.1 148.5 L 95.1 147.4 L 97.1 146.4 L 99.1 145.3 L 101.1 144.3 L 103.1 143.2 L 105.1 142.2 L 107.1 141.2 L 109.1 140.1 L 111.1 139.1 L 113.1 138 L 115.1 137 L 117.1 135.9 L 119.1 134.9 L 121.1 133.8 L 123.1 132.8 L 125.1 131.8 L 127.1 130.7 L 129.1 129.7 L 131.1 128.6 L 133.1 127.6 L 135.1 126.5 L 137.1 125.5 L 139.1 124.4 L 141.1 123.4 L 143.1 122.4 L 145.1 121.3 L 147.1 120.3 L 149.1 119.2 L 151.1 118.2 L 153.1 117.1 L 155.1 116.1 L 157.1 115 L 159.1 114 L 161.1 113 L 163.1 111.9 L 165.1 110.9 L 167.1 109.8 L 169.1 108.8 L 171.1 107.7 L 173.1 106.7 L 175.1 105.6 L 177.1 104.6 L 179.1 103.6 L 181.1 102.5 L 183.1 101.5 L 185.1 100.4 L 187.1 99.4 L 189.1 98.3 L 191.1 97.3 L 193.1 96.2 L 195.1 95.2 L 197.1 94.2 L 199.1 93.1 L 201.1 92.1 L 203.1 91 L 205.1 90 L 207.1 88.9 L 209.1 87.9 L 211.1 86.8 L 213.1 85.8 L 215.1 84.8 L 217.1 83.7 L 219.1 82.7 L 221.1 81.6 L 223.1 80.6 L 225.1 79.5 L 227.1 78.5 L 229.1 77.4 L 231.1 76.4 L 233.1 75.4 L 235.1 74.3 L 237.1 73.3 L 239.1 72.2 L 241.1 71.2 L 243.1 70.1 L 245.1 69.1 L 247.1 68 L 249.1 67" fill="none" stroke="#b3541e" stroke-width="2.4" stroke-linejoin="round"/><path d="M 33.1 179.8 L 35.1 179.3 L 37.1 178.8 L 39.1 178.4 L 41.1 177.9 L 43.1 177.3 L 45.1 176.8 L 47.1 176.3 L 49.1 175.8 L 51.1 175.2 L 53.1 174.7 L 55.1 174.1 L 57.1 173.6 L 59.1 173 L 61.1 172.4 L 63.1 171.8 L 65.1 171.2 L 67.1 170.6 L 69.1 169.9 L 71.1 169.3 L 73.1 168.6 L 75.1 168 L 77.1 167.3 L 79.1 166.6 L 81.1 165.9 L 83.1 165.2 L 85.1 164.5 L 87.1 163.8 L 89.1 163 L 91.1 162.3 L 93.1 161.5 L 95.1 160.7 L 97.1 159.9 L 99.1 159.1 L 101.1 158.3 L 103.1 157.5 L 105.1 156.6 L 107.1 155.7 L 109.1 154.9 L 111.1 154 L 113.1 153.1 L 115.1 152.1 L 117.1 151.2 L 119.1 150.2 L 121.1 149.3 L 123.1 148.3 L 125.1 147.3 L 127.1 146.3 L 129.1 145.2 L 131.1 144.2 L 133.1 143.1 L 135.1 142 L 137.1 140.9 L 139.1 139.8 L 141.1 138.6 L 143.1 137.5 L 145.1 136.3 L 147.1 135.1 L 149.1 133.8 L 151.1 132.6 L 153.1 131.3 L 155.1 130 L 157.1 128.7 L 159.1 127.4 L 161.1 126 L 163.1 124.7 L 165.1 123.3 L 167.1 121.8 L 169.1 120.4 L 171.1 118.9 L 173.1 117.4 L 175.1 115.9 L 177.1 114.3 L 179.1 112.8 L 181.1 111.2 L 183.1 109.5 L 185.1 107.9 L 187.1 106.2 L 189.1 104.5 L 191.1 102.7 L 193.1 101 L 195.1 99.2 L 197.1 97.3 L 199.1 95.5 L 201.1 93.6 L 203.1 91.7 L 205.1 89.7 L 207.1 87.7 L 209.1 85.7 L 211.1 83.6 L 213.1 81.6 L 215.1 79.4 L 217.1 77.3 L 219.1 75.1 L 221.1 72.8 L 223.1 70.6 L 225.1 68.2 L 227.1 65.9 L 229.1 63.5 L 231.1 61.1 L 233.1 58.6 L 235.1 56.1 L 237.1 53.5 L 239.1 50.9 L 241.1 48.3 L 243.1 45.6 L 245.1 42.9 L 247.1 40.1 L 249.1 37.3" fill="none" stroke="#1b4f9c" stroke-width="2.4" stroke-linejoin="round"/><path d="M 33.1 208 L 35.1 208 L 37.1 208 L 39.1 207.9 L 41.1 207.9 L 43.1 207.8 L 45.1 207.7 L 47.1 207.6 L 49.1 207.4 L 51.1 207.3 L 53.1 207.1 L 55.1 206.9 L 57.1 206.7 L 59.1 206.5 L 61.1 206.3 L 63.1 206 L 65.1 205.8 L 67.1 205.5 L 69.1 205.2 L 71.1 204.9 L 73.1 204.5 L 75.1 204.2 L 77.1 203.8 L 79.1 203.4 L 81.1 203 L 83.1 202.6 L 85.1 202.1 L 87.1 201.7 L 89.1 201.2 L 91.1 200.7 L 93.1 200.2 L 95.1 199.6 L 97.1 199.1 L 99.1 198.5 L 101.1 197.9 L 103.1 197.3 L 105.1 196.7 L 107.1 196.1 L 109.1 195.4 L 111.1 194.8 L 113.1 194.1 L 115.1 193.4 L 117.1 192.6 L 119.1 191.9 L 121.1 191.1 L 123.1 190.4 L 125.1 189.6 L 127.1 188.8 L 129.1 187.9 L 131.1 187.1 L 133.1 186.2 L 135.1 185.4 L 137.1 184.5 L 139.1 183.6 L 141.1 182.6 L 143.1 181.7 L 145.1 180.7 L 147.1 179.7 L 149.1 178.7 L 151.1 177.7 L 153.1 176.7 L 155.1 175.6 L 157.1 174.5 L 159.1 173.5 L 161.1 172.3 L 163.1 171.2 L 165.1 170.1 L 167.1 168.9 L 169.1 167.8 L 171.1 166.6 L 173.1 165.4 L 175.1 164.1 L 177.1 162.9 L 179.1 161.6 L 181.1 160.3 L 183.1 159 L 185.1 157.7 L 187.1 156.4 L 189.1 155 L 191.1 153.7 L 193.1 152.3 L 195.1 150.9 L 197.1 149.5 L 199.1 148 L 201.1 146.6 L 203.1 145.1 L 205.1 143.6 L 207.1 142.1 L 209.1 140.6 L 211.1 139.1 L 213.1 137.5 L 215.1 135.9 L 217.1 134.3 L 219.1 132.7 L 221.1 131.1 L 223.1 129.4 L 225.1 127.8 L 227.1 126.1 L 229.1 124.4 L 231.1 122.7 L 233.1 121 L 235.1 119.2 L 237.1 117.4 L 239.1 115.7 L 241.1 113.9 L 243.1 112 L 245.1 110.2 L 247.1 108.4 L 249.1 106.5" fill="none" stroke="#1f7a4d" stroke-width="2.4" stroke-linejoin="round"/><text x="65.5" y="132.8" font-size="14" fill="#b3541e">linjär</text><text x="119.5" y="54.8" font-size="14" fill="#1b4f9c">exponentiell</text><text x="180.7" y="187.3" font-size="14" fill="#1f7a4d">potens</text></svg>

Linjär: $y = 2x + 3$<br>Exponentiell: $y = 3 \cdot 1{,}35^x$<br>Potens: $y = 0{,}3x^2$
:::

Den linjära modellen ger en rät linje. De andra två böjer uppåt. Men de börjar på olika ställen.
Den exponentiella modellen börjar i startvärdet, här 3. Potensmodellen börjar i origo, eftersom
$0{,}3 \cdot 0^2 = 0$.

::: exempel "Exempel 1 — Vilken modell passar? (Grund)"
hjälpmedel: utan
::: variant standard
**Vilken sorts modell passar: linjär, exponentiell eller potensmodell? Skriv en formel för $y$.<br>a) En taxiresa kostar 60 kr i startavgift och sedan 25 kr per kilometer. Resan är $x$ km och kostar $y$ kr.<br>b) På ett konto finns 5 000 kr. Räntan är 3 % per år. Efter $x$ år finns $y$ kr på kontot.<br>c) En kvadratisk tavla har sidan $x$ dm. Glaset till tavlan kostar 20 kr per kvadratdecimeter, totalt $y$ kr.**

::: handskrift
typ: ma2a-tremodeller
variant: standard
:::

::: textlosning
**a)** Det blir 25 kr till för varje kilometer. Ändringen är lika stor i varje steg, så modellen är linjär med $k = 25$. När $x = 0$ är $y = 60$, så $m = 60$.

**Svar:** Linjär, $y = 25x + 60$

**b)** Ökningen är 3 % varje år. Samma procent i varje steg ger en exponentiell modell. Startvärdet är $5\,000$ och förändringsfaktorn är

$$
100\ \% + 3\ \% = 103\ \% = 1{,}03
$$

**Svar:** Exponentiell, $y = 5\,000 \cdot 1{,}03^x$

**c)** Arean är $x^2$ kvadratdecimeter. Variabeln $x$ står i basen, så det är en potensmodell. Vi multiplicerar med 20.

**Svar:** Potensmodell, $y = 20x^2$
:::
:::

::: variant barn
**Vilken sorts modell passar: linjär, exponentiell eller potensmodell? Skriv en formel för $y$.<br>a) En förskola har 40 böcker och köper 5 nya varje månad. Efter $x$ månader finns $y$ böcker.<br>b) En kommuns kostnad för förskolan är 90 miljoner kr per år. Kostnaden ökar med 4 % per år. Efter $x$ år är den $y$ miljoner kr.<br>c) En kvadratisk sandlåda har sidan $x$ m. Den fylls med sand till höjden 0,3 m. Volymen är $y$ m³.**

::: handskrift
typ: ma2a-tremodeller
variant: barn
:::

::: textlosning
**a)** Det blir 5 böcker till varje månad. Ändringen är lika stor i varje steg, så modellen är linjär med $k = 5$. När $x = 0$ är $y = 40$, så $m = 40$.

**Svar:** Linjär, $y = 5x + 40$

**b)** Ökningen är 4 % varje år. Samma procent i varje steg ger en exponentiell modell. Startvärdet är $90$ och förändringsfaktorn är

$$
100\ \% + 4\ \% = 104\ \% = 1{,}04
$$

**Svar:** Exponentiell, $y = 90 \cdot 1{,}04^x$

**c)** Bottnens area är $x^2$ kvadratmeter. Variabeln $x$ står i basen, så det är en potensmodell. Vi multiplicerar med 0,3.

**Svar:** Potensmodell, $y = 0{,}3x^2$
:::
:::

::: variant bygg
**Vilken sorts modell passar: linjär, exponentiell eller potensmodell? Skriv en formel för $y$.<br>a) Det kostar 800 kr att få en skylift levererad och sedan 600 kr per dag att hyra den. Hyran i $x$ dagar kostar $y$ kr.<br>b) En gipsskiva kostar 90 kr. Priset ökar med 5 % per år. Efter $x$ år är priset $y$ kr.<br>c) En kvadratisk betongplatta har sidan $x$ m och är 0,1 m tjock. Volymen är $y$ m³.**

::: handskrift
typ: ma2a-tremodeller
variant: bygg
:::

::: textlosning
**a)** Det blir 600 kr till för varje dag. Ändringen är lika stor i varje steg, så modellen är linjär med $k = 600$. När $x = 0$ är $y = 800$, så $m = 800$.

**Svar:** Linjär, $y = 600x + 800$

**b)** Ökningen är 5 % varje år. Samma procent i varje steg ger en exponentiell modell. Startvärdet är $90$ och förändringsfaktorn är

$$
100\ \% + 5\ \% = 105\ \% = 1{,}05
$$

**Svar:** Exponentiell, $y = 90 \cdot 1{,}05^x$

**c)** Plattans area är $x^2$ kvadratmeter. Variabeln $x$ står i basen, så det är en potensmodell. Vi multiplicerar med 0,1.

**Svar:** Potensmodell, $y = 0{,}1x^2$
:::
:::

::: variant el
**Vilken sorts modell passar: linjär, exponentiell eller potensmodell? Skriv en formel för $y$.<br>a) En elektriker tar 500 kr för att komma och sedan 650 kr per timme. Ett jobb på $x$ timmar kostar $y$ kr.<br>b) En elnätsavgift är 4 000 kr per år. Avgiften ökar med 6 % per år. Efter $x$ år är den $y$ kr.<br>c) En ledning har resistansen 2 ohm. Effekten som blir värme, $y$ watt, är resistansen gånger strömmen i kvadrat. Strömmen är $x$ ampere.**

::: handskrift
typ: ma2a-tremodeller
variant: el
:::

::: textlosning
**a)** Det blir 650 kr till för varje timme. Ändringen är lika stor i varje steg, så modellen är linjär med $k = 650$. När $x = 0$ är $y = 500$, så $m = 500$.

**Svar:** Linjär, $y = 650x + 500$

**b)** Ökningen är 6 % varje år. Samma procent i varje steg ger en exponentiell modell. Startvärdet är $4\,000$ och förändringsfaktorn är

$$
100\ \% + 6\ \% = 106\ \% = 1{,}06
$$

**Svar:** Exponentiell, $y = 4\,000 \cdot 1{,}06^x$

**c)** Strömmen i kvadrat är $x^2$. Variabeln $x$ står i basen, så det är en potensmodell. Vi multiplicerar med 2.

**Svar:** Potensmodell, $y = 2x^2$
:::
:::

::: variant fordon
**Vilken sorts modell passar: linjär, exponentiell eller potensmodell? Skriv en formel för $y$.<br>a) Det kostar 150 kr att boka en släpvagn och sedan 80 kr per timme att hyra den. Hyran i $x$ timmar kostar $y$ kr.<br>b) En motorcykel är värd 90 000 kr. Värdet minskar med 12 % per år. Efter $x$ år är värdet $y$ kr.<br>c) En bil kör i $x$ km/h. På torr väg är bromssträckan, $y$ m, ungefär 0,005 gånger hastigheten i kvadrat.**

::: handskrift
typ: ma2a-tremodeller
variant: fordon
:::

::: textlosning
**a)** Det blir 80 kr till för varje timme. Ändringen är lika stor i varje steg, så modellen är linjär med $k = 80$. När $x = 0$ är $y = 150$, så $m = 150$.

**Svar:** Linjär, $y = 80x + 150$

**b)** Minskningen är 12 % varje år. Samma procent i varje steg ger en exponentiell modell. Startvärdet är $90\,000$ och förändringsfaktorn är

$$
100\ \% - 12\ \% = 88\ \% = 0{,}88
$$

**Svar:** Exponentiell, $y = 90\,000 \cdot 0{,}88^x$

**c)** Hastigheten i kvadrat är $x^2$. Variabeln $x$ står i basen, så det är en potensmodell. Vi multiplicerar med 0,005.

**Svar:** Potensmodell, $y = 0{,}005x^2$
:::
:::

::: variant frisor
**Vilken sorts modell passar: linjär, exponentiell eller potensmodell? Skriv en formel för $y$.<br>a) En frisör tjänar 24 000 kr i månaden och 20 kr för varje såld hårprodukt. Lönen är $y$ kr när frisören säljer $x$ produkter.<br>b) En salong betalar 12 000 kr per månad i hyra. Hyran ökar med 3 % per år. Efter $x$ år är den $y$ kr per månad.<br>c) Salongen beställer en kvadratisk spegel med sidan $x$ m. Spegelglas kostar 900 kr per kvadratmeter, totalt $y$ kr.**

::: handskrift
typ: ma2a-tremodeller
variant: frisor
:::

::: textlosning
**a)** Det blir 20 kr till för varje produkt. Ändringen är lika stor i varje steg, så modellen är linjär med $k = 20$. När $x = 0$ är $y = 24\,000$, så $m = 24\,000$.

**Svar:** Linjär, $y = 20x + 24\,000$

**b)** Ökningen är 3 % varje år. Samma procent i varje steg ger en exponentiell modell. Startvärdet är $12\,000$ och förändringsfaktorn är

$$
100\ \% + 3\ \% = 103\ \% = 1{,}03
$$

**Svar:** Exponentiell, $y = 12\,000 \cdot 1{,}03^x$

**c)** Spegelns area är $x^2$ kvadratmeter. Variabeln $x$ står i basen, så det är en potensmodell. Vi multiplicerar med 900.

**Svar:** Potensmodell, $y = 900x^2$
:::
:::

::: variant handel
**Vilken sorts modell passar: linjär, exponentiell eller potensmodell? Skriv en formel för $y$.<br>a) En butik betalar 300 kr för en leverans och 40 kr för varje paket. En leverans med $x$ paket kostar $y$ kr.<br>b) En nätbutik får 800 beställningar per månad. Antalet ökar med 6 % per månad. Efter $x$ månader är antalet $y$ per månad.<br>c) Butiken beställer en kvadratisk skylt med sidan $x$ m. Skylten kostar 700 kr per kvadratmeter, totalt $y$ kr.**

::: handskrift
typ: ma2a-tremodeller
variant: handel
:::

::: textlosning
**a)** Det blir 40 kr till för varje paket. Ändringen är lika stor i varje steg, så modellen är linjär med $k = 40$. När $x = 0$ är $y = 300$, så $m = 300$.

**Svar:** Linjär, $y = 40x + 300$

**b)** Ökningen är 6 % varje månad. Samma procent i varje steg ger en exponentiell modell. Startvärdet är $800$ och förändringsfaktorn är

$$
100\ \% + 6\ \% = 106\ \% = 1{,}06
$$

**Svar:** Exponentiell, $y = 800 \cdot 1{,}06^x$

**c)** Skyltens area är $x^2$ kvadratmeter. Variabeln $x$ står i basen, så det är en potensmodell. Vi multiplicerar med 700.

**Svar:** Potensmodell, $y = 700x^2$
:::
:::

::: variant hotell
**Vilken sorts modell passar: linjär, exponentiell eller potensmodell? Skriv en formel för $y$.<br>a) Ett hotell tar 2 000 kr för en konferenslokal och 250 kr för varje deltagare. Med $x$ deltagare kostar konferensen $y$ kr.<br>b) Ett rum kostar 1 100 kr per natt. Priset ökar med 4 % per år. Efter $x$ år är det $y$ kr per natt.<br>c) Hotellet köper tyg till en kvadratisk duk med sidan $x$ m. Tyget kostar 120 kr per kvadratmeter, totalt $y$ kr.**

::: handskrift
typ: ma2a-tremodeller
variant: hotell
:::

::: textlosning
**a)** Det blir 250 kr till för varje deltagare. Ändringen är lika stor i varje steg, så modellen är linjär med $k = 250$. När $x = 0$ är $y = 2\,000$, så $m = 2\,000$.

**Svar:** Linjär, $y = 250x + 2\,000$

**b)** Ökningen är 4 % varje år. Samma procent i varje steg ger en exponentiell modell. Startvärdet är $1\,100$ och förändringsfaktorn är

$$
100\ \% + 4\ \% = 104\ \% = 1{,}04
$$

**Svar:** Exponentiell, $y = 1\,100 \cdot 1{,}04^x$

**c)** Dukens area är $x^2$ kvadratmeter. Variabeln $x$ står i basen, så det är en potensmodell. Vi multiplicerar med 120.

**Svar:** Potensmodell, $y = 120x^2$
:::
:::

::: variant industri
**Vilken sorts modell passar: linjär, exponentiell eller potensmodell? Skriv en formel för $y$.<br>a) Det kostar 1 500 kr att ställa in en maskin och sedan 12 kr per detalj. Det kostar $y$ kr att tillverka $x$ detaljer.<br>b) En fabrik använder 600 MWh el per år. Mängden minskar med 5 % per år. Efter $x$ år är den $y$ MWh per år.<br>c) En kub av stål har sidan $x$ dm. Stål väger 7,8 kg per kubikdecimeter. Kuben väger $y$ kg.**

::: handskrift
typ: ma2a-tremodeller
variant: industri
:::

::: textlosning
**a)** Det blir 12 kr till för varje detalj. Ändringen är lika stor i varje steg, så modellen är linjär med $k = 12$. När $x = 0$ är $y = 1\,500$, så $m = 1\,500$.

**Svar:** Linjär, $y = 12x + 1\,500$

**b)** Minskningen är 5 % varje år. Samma procent i varje steg ger en exponentiell modell. Startvärdet är $600$ och förändringsfaktorn är

$$
100\ \% - 5\ \% = 95\ \% = 0{,}95
$$

**Svar:** Exponentiell, $y = 600 \cdot 0{,}95^x$

**c)** Kubens volym är $x^3$ kubikdecimeter. Variabeln $x$ står i basen, så det är en potensmodell. Vi multiplicerar med 7,8.

**Svar:** Potensmodell, $y = 7{,}8x^3$
:::
:::

::: variant natur
**Vilken sorts modell passar: linjär, exponentiell eller potensmodell? Skriv en formel för $y$.<br>a) En vedstapel är 2 m³. Varje timme klyver du 0,5 m³ ved och lägger på stapeln. Efter $x$ timmar är den $y$ m³.<br>b) I en skog finns 5 000 m³ virke. Mängden ökar med 4 % per år. Efter $x$ år finns $y$ m³ virke.<br>c) En kvadratisk åker har sidan $x$ m. Skörden är 0,8 kg vete per kvadratmeter, totalt $y$ kg.**

::: handskrift
typ: ma2a-tremodeller
variant: natur
:::

::: textlosning
**a)** Det blir 0,5 m³ till varje timme. Ändringen är lika stor i varje steg, så modellen är linjär med $k = 0{,}5$. När $x = 0$ är $y = 2$, så $m = 2$.

**Svar:** Linjär, $y = 0{,}5x + 2$

**b)** Ökningen är 4 % varje år. Samma procent i varje steg ger en exponentiell modell. Startvärdet är $5\,000$ och förändringsfaktorn är

$$
100\ \% + 4\ \% = 104\ \% = 1{,}04
$$

**Svar:** Exponentiell, $y = 5\,000 \cdot 1{,}04^x$

**c)** Åkerns area är $x^2$ kvadratmeter. Variabeln $x$ står i basen, så det är en potensmodell. Vi multiplicerar med 0,8.

**Svar:** Potensmodell, $y = 0{,}8x^2$
:::
:::

::: variant restaurang
**Vilken sorts modell passar: linjär, exponentiell eller potensmodell? Skriv en formel för $y$.<br>a) En restaurang tar 500 kr för att leverera en buffé och 140 kr för varje person. Buffén kostar $y$ kr för $x$ personer.<br>b) Restaurangen har 2 000 följare i sociala medier. Antalet ökar med 10 % per månad. Efter $x$ månader är antalet $y$.<br>c) En pizza bakas i en kvadratisk form med sidan $x$ dm. Det går åt 35 g deg per kvadratdecimeter, totalt $y$ g.**

::: handskrift
typ: ma2a-tremodeller
variant: restaurang
:::

::: textlosning
**a)** Det blir 140 kr till för varje person. Ändringen är lika stor i varje steg, så modellen är linjär med $k = 140$. När $x = 0$ är $y = 500$, så $m = 500$.

**Svar:** Linjär, $y = 140x + 500$

**b)** Ökningen är 10 % varje månad. Samma procent i varje steg ger en exponentiell modell. Startvärdet är $2\,000$ och förändringsfaktorn är

$$
100\ \% + 10\ \% = 110\ \% = 1{,}1
$$

**Svar:** Exponentiell, $y = 2\,000 \cdot 1{,}1^x$

**c)** Pizzans area är $x^2$ kvadratdecimeter. Variabeln $x$ står i basen, så det är en potensmodell. Vi multiplicerar med 35.

**Svar:** Potensmodell, $y = 35x^2$
:::
:::

::: variant vvs
**Vilken sorts modell passar: linjär, exponentiell eller potensmodell? Skriv en formel för $y$.<br>a) En rörmokare tar 600 kr för att komma och sedan 700 kr per timme. Ett jobb på $x$ timmar kostar $y$ kr.<br>b) Kopparrör kostar 120 kr per meter. Priset ökar med 7 % per år. Efter $x$ år är priset $y$ kr per meter.<br>c) En vattentank är en kub med sidan $x$ m. Varje kubikmeter rymmer 1 000 liter. Tanken rymmer $y$ liter.**

::: handskrift
typ: ma2a-tremodeller
variant: vvs
:::

::: textlosning
**a)** Det blir 700 kr till för varje timme. Ändringen är lika stor i varje steg, så modellen är linjär med $k = 700$. När $x = 0$ är $y = 600$, så $m = 600$.

**Svar:** Linjär, $y = 700x + 600$

**b)** Ökningen är 7 % varje år. Samma procent i varje steg ger en exponentiell modell. Startvärdet är $120$ och förändringsfaktorn är

$$
100\ \% + 7\ \% = 107\ \% = 1{,}07
$$

**Svar:** Exponentiell, $y = 120 \cdot 1{,}07^x$

**c)** Tankens volym är $x^3$ kubikmeter. Variabeln $x$ står i basen, så det är en potensmodell. Vi multiplicerar med 1 000.

**Svar:** Potensmodell, $y = 1\,000x^3$
:::
:::

::: variant vard
**Vilken sorts modell passar: linjär, exponentiell eller potensmodell? Skriv en formel för $y$.<br>a) En droppåse innehåller 1 000 ml. Varje timme rinner 120 ml ut. Efter $x$ timmar finns $y$ ml kvar.<br>b) I kroppen finns 80 mg av ett läkemedel. Mängden minskar med 15 % per timme. Efter $x$ timmar finns $y$ mg kvar.<br>c) En person har BMI 22 och är $x$ m lång. Vikten, $y$ kg, är BMI gånger längden i kvadrat.**

::: handskrift
typ: ma2a-tremodeller
variant: vard
:::

::: textlosning
**a)** Det blir 120 ml mindre varje timme. Ändringen är lika stor i varje steg, så modellen är linjär med $k = -120$. När $x = 0$ är $y = 1\,000$, så $m = 1\,000$.

**Svar:** Linjär, $y = -120x + 1\,000$

**b)** Minskningen är 15 % varje timme. Samma procent i varje steg ger en exponentiell modell. Startvärdet är $80$ och förändringsfaktorn är

$$
100\ \% - 15\ \% = 85\ \% = 0{,}85
$$

**Svar:** Exponentiell, $y = 80 \cdot 0{,}85^x$

**c)** Längden i kvadrat är $x^2$. Variabeln $x$ står i basen, så det är en potensmodell. Vi multiplicerar med 22.

**Svar:** Potensmodell, $y = 22x^2$
:::
:::
:::

## Välja modell från en tabell

När $x$ ökar med 1 för varje kolumn kan vi jämföra varje *y*-värde med värdet före.

::: formel "Vilken modell passar tabellen?"
1. **Räkna skillnaden:** varje *y*-värde minus värdet före. Är den lika stor varje gång är modellen linjär. Skillnaden är $k$.
2. **Räkna kvoten:** varje *y*-värde delat med värdet före. Är den lika stor varje gång är modellen exponentiell. Kvoten är förändringsfaktorn $a$.
:::

**Kvot** är det tal vi får när vi delar två tal. Kvoten av 6 och 3 är 2.

I verkligheten stämmer mätvärden sällan exakt. Då räcker det att skillnaderna eller kvoterna är
ungefär lika.

::: exempel "Exempel 2 — Två appar (Mellan)"
hjälpmedel: räknare
**Tabellen visar hur många användare två appar har efter $x$ månader. Välj en linjär eller en exponentiell modell och skriv en formel för antalet användare $y$<br>a) för app A&emsp;&emsp;b) för app B**

| $x$ | 0 | 1 | 2 | 3 |
|---|---|---|---|---|
| **A** | 200 | 260 | 319 | 381 |
| **B** | 200 | 260 | 339 | 440 |

::: handskrift
typ: ma2a-modelltabell
:::

::: textlosning
**a)** Vi räknar skillnaden, varje värde minus värdet före:

$$
260 - 200 = 60
$$

$$
319 - 260 = 59
$$

$$
381 - 319 = 62
$$

Skillnaden är ungefär 60 varje gång. Modellen är linjär med $k = 60$. När $x = 0$ är $y = 200$,
så $m = 200$.

**Svar:** Linjär, $y = 60x + 200$

**b)** Vi börjar med skillnaden:

$$
260 - 200 = 60
$$

$$
339 - 260 = 79
$$

Den är inte lika stor. Då räknar vi kvoten, varje värde delat med värdet före:

$$
\dfrac{260}{200} = 1{,}3
$$

$$
\dfrac{339}{260} \approx 1{,}30
$$

$$
\dfrac{440}{339} \approx 1{,}30
$$

Kvoten är ungefär 1,3 varje gång. Modellen är exponentiell med $a = 1{,}3$. Startvärdet är 200.

**Svar:** Exponentiell, $y = 200 \cdot 1{,}3^x$
:::
:::

::: tips "Låt GeoGebra anpassa modellen"
Skriv in mätvärdena som punkter:

`RegressionLin({(0, 200),` `(1, 260), (2, 319),` `(3, 381)})`

GeoGebra ger $y = 60{,}2x + 199{,}7$. Det är nästan samma modell som i exempel 2, $y = 60x + 200$.

Andra modeller har egna kommandon: `RegressionExp` för en exponentiell modell och
`RegressionPotens` för en potensmodell.
:::

## Granska modellen

En modell är säkrast där det finns mätvärden. Räknar vi långt utanför dem kan svaret bli orimligt.

::: tips "Frågor att ställa"
- **Är svaret rimligt?** Ett antal eller en vikt kan inte vara negativ. Ingen människa är 4 m lång.
- **Kan ändringen fortsätta?** En exponentiell ökning blir till slut orimligt stor. I verkligheten tar till exempel maten, platsen eller kunderna slut.
- **Hur många mätvärden finns det?** Två värden räcker inte för att avgöra vilken modell som är bäst.
:::

De här frågorna är viktiga i arbetet för en hållbar utveckling. Jordens resurser är begränsade.
Därför kan till exempel användningen av råvaror inte öka med samma procent för alltid.

::: exempel "Exempel 3 — Granen (Mellan)"
hjälpmedel: räknare
**En liten gran mäts varje år i fem år. Höjden $h$ meter efter $t$ år stämmer med modellen $h = 0{,}30 \cdot 1{,}4^t$.<br>a) Hur hög är granen efter 5 år enligt modellen? Avrunda till en decimal.<br>b) Hur hög är granen efter 25 år enligt modellen? Avrunda till tiotal meter.<br>c) Kan modellen användas efter 25 år? Förklara.**

::: handskrift
typ: ma2a-granen
:::

::: textlosning
**a)** Vi sätter in $t = 5$:

$$
h = 0{,}30 \cdot 1{,}4^5
$$

$$
h \approx 1{,}6
$$

**Svar:** Cirka 1,6 m

**b)** Vi sätter in $t = 25$:

$$
h = 0{,}30 \cdot 1{,}4^{25}
$$

$$
h \approx 1\,350
$$

**Svar:** Cirka 1 350 m

**c)** De högsta granarna i Sverige är ungefär 50 m. Ingen gran blir 1 350 m hög.

**Svar:** Nej, höjden är orimlig. Mätningarna gäller bara de fem första åren, och granen kan inte fortsätta växa med 40 % per år.
:::
:::

## Samma mätvärden, olika svar

Nu kan vi svara på frågan om elbilarna. Vi provar två modeller som båda stämmer med antalen från
2020 och 2024.

::: exempel "Exempel 4 — Elbilarna (Avancerad)"
hjälpmedel: räknare
**I en kommun fanns 400 elbilar år 2020 och 900 elbilar år 2024. Låt $y$ vara antalet elbilar $x$ år efter 2020.<br>a) Skriv en linjär modell.<br>b) Skriv en exponentiell modell. Avrunda förändringsfaktorn till tre decimaler.<br>c) Hur många elbilar finns det år 2030 enligt modellerna? Avrunda till hundratal.**

::: handskrift
typ: ma2a-elbilar
:::

::: textlosning
**a)** År 2020 är $x = 0$ och $y = 400$, så $m = 400$. På 4 år ökar antalet med
$900 - 400 = 500$:

$$
k = \dfrac{500}{4} = 125
$$

**Svar:** $y = 125x + 400$

**b)** Startvärdet är 400. År 2024 är $x = 4$ och $y = 900$:

$$
400 \cdot a^4 = 900
$$

Vi dividerar båda led med 400:

$$
\dfrac{400 \cdot a^4}{\mathbf{400}} = \dfrac{900}{\mathbf{400}}
$$

$$
a^4 = 2{,}25
$$

Vi drar fjärderoten ur båda led. Förändringsfaktorn är alltid positiv:

$$
a = \sqrt[\scriptstyle 4]{2{,}25}
$$

$$
a \approx 1{,}225
$$

**Svar:** $y = 400 \cdot 1{,}225^x$

**c)** Från 2020 till 2030 är det 10 år. Vi sätter in $x = 10$ i den linjära modellen:

$$
y = 125 \cdot 10 + 400 = 1\,650
$$

I den exponentiella modellen räknar vi med det oavrundade värdet på $a$:

$$
y = 400 \cdot a^{10}
$$

$$
y \approx 3\,038
$$

**Svar:** Linjär modell: cirka 1 700 elbilar. Exponentiell modell: cirka 3 000 elbilar.
:::
:::

::: figur
<svg viewBox="0 0 284 220" width="360" height="279" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, sans-serif" role="img" aria-label="Två grafer som båda går genom punkterna (0, 400) och (4, 900). Den linjära modellen når 1 650 när x är 10. Den exponentiella modellen når ungefär 3 000 när x är 10."><line x1="52" y1="20" x2="52" y2="194" stroke="#c9d3df" stroke-width="1.1"/><line x1="94" y1="20" x2="94" y2="194" stroke="#c9d3df" stroke-width="1.1"/><line x1="136" y1="20" x2="136" y2="194" stroke="#c9d3df" stroke-width="1.1"/><line x1="178" y1="20" x2="178" y2="194" stroke="#c9d3df" stroke-width="1.1"/><line x1="220" y1="20" x2="220" y2="194" stroke="#c9d3df" stroke-width="1.1"/><line x1="262" y1="20" x2="262" y2="194" stroke="#c9d3df" stroke-width="1.1"/><line x1="52" y1="194" x2="262" y2="194" stroke="#c9d3df" stroke-width="1.1"/><line x1="52" y1="165" x2="262" y2="165" stroke="#c9d3df" stroke-width="1.1"/><line x1="52" y1="136" x2="262" y2="136" stroke="#c9d3df" stroke-width="1.1"/><line x1="52" y1="107" x2="262" y2="107" stroke="#c9d3df" stroke-width="1.1"/><line x1="52" y1="78" x2="262" y2="78" stroke="#c9d3df" stroke-width="1.1"/><line x1="52" y1="49" x2="262" y2="49" stroke="#c9d3df" stroke-width="1.1"/><line x1="52" y1="20" x2="262" y2="20" stroke="#c9d3df" stroke-width="1.1"/><text x="52" y="211" font-size="14" text-anchor="middle" fill="#1f2933">0</text><text x="94" y="211" font-size="14" text-anchor="middle" fill="#1f2933">2</text><text x="136" y="211" font-size="14" text-anchor="middle" fill="#1f2933">4</text><text x="178" y="211" font-size="14" text-anchor="middle" fill="#1f2933">6</text><text x="220" y="211" font-size="14" text-anchor="middle" fill="#1f2933">8</text><text x="46" y="169.6" font-size="14" text-anchor="end" fill="#1f2933">500</text><text x="46" y="140.6" font-size="14" text-anchor="end" fill="#1f2933">1 000</text><text x="46" y="111.6" font-size="14" text-anchor="end" fill="#1f2933">1 500</text><text x="46" y="82.6" font-size="14" text-anchor="end" fill="#1f2933">2 000</text><text x="46" y="53.6" font-size="14" text-anchor="end" fill="#1f2933">2 500</text><text x="46" y="24.6" font-size="14" text-anchor="end" fill="#1f2933">3 000</text><line x1="52" y1="194" x2="272" y2="194" stroke="#1f2933" stroke-width="1.6"/><polygon points="279,194 270,189.5 270,198.5" fill="#1f2933"/><line x1="52" y1="194" x2="52" y2="10" stroke="#1f2933" stroke-width="1.6"/><polygon points="52,3 47.5,12 56.5,12" fill="#1f2933"/><text x="52" y="211" font-size="14" text-anchor="middle" fill="#1f2933">0</text><text x="275" y="185" font-size="15" text-anchor="middle" font-style="italic" fill="#1f2933">x</text><text x="280" y="211" font-size="14" text-anchor="end" fill="#1f2933">år</text><text x="61" y="12" font-size="15" font-style="italic" fill="#1f2933">y</text><path d="M 52 170.8 L 54 170.1 L 56 169.4 L 58 168.7 L 60 168 L 62 167.3 L 64 166.7 L 66 166 L 68 165.3 L 70 164.6 L 72 163.9 L 74 163.2 L 76 162.5 L 78 161.8 L 80 161.1 L 82 160.4 L 84 159.8 L 86 159.1 L 88 158.4 L 90 157.7 L 92 157 L 94 156.3 L 96 155.6 L 98 154.9 L 100 154.2 L 102 153.5 L 104 152.8 L 106 152.2 L 108 151.5 L 110 150.8 L 112 150.1 L 114 149.4 L 116 148.7 L 118 148 L 120 147.3 L 122 146.6 L 124 145.9 L 126 145.3 L 128 144.6 L 130 143.9 L 132 143.2 L 134 142.5 L 136 141.8 L 138 141.1 L 140 140.4 L 142 139.7 L 144 139 L 146 138.3 L 148 137.7 L 150 137 L 152 136.3 L 154 135.6 L 156 134.9 L 158 134.2 L 160 133.5 L 162 132.8 L 164 132.1 L 166 131.4 L 168 130.8 L 170 130.1 L 172 129.4 L 174 128.7 L 176 128 L 178 127.3 L 180 126.6 L 182 125.9 L 184 125.2 L 186 124.5 L 188 123.8 L 190 123.2 L 192 122.5 L 194 121.8 L 196 121.1 L 198 120.4 L 200 119.7 L 202 119 L 204 118.3 L 206 117.6 L 208 116.9 L 210 116.3 L 212 115.6 L 214 114.9 L 216 114.2 L 218 113.5 L 220 112.8 L 222 112.1 L 224 111.4 L 226 110.7 L 228 110 L 230 109.3 L 232 108.7 L 234 108 L 236 107.3 L 238 106.6 L 240 105.9 L 242 105.2 L 244 104.5 L 246 103.8 L 248 103.1 L 250 102.4 L 252 101.8 L 254 101.1 L 256 100.4 L 258 99.7 L 260 99 L 262 98.3" fill="none" stroke="#b3541e" stroke-width="2.4" stroke-linejoin="round"/><path d="M 52 170.8 L 54 170.3 L 56 169.9 L 58 169.4 L 60 168.9 L 62 168.4 L 64 168 L 66 167.4 L 68 166.9 L 70 166.4 L 72 165.9 L 74 165.3 L 76 164.8 L 78 164.2 L 80 163.6 L 82 163 L 84 162.4 L 86 161.8 L 88 161.2 L 90 160.5 L 92 159.9 L 94 159.2 L 96 158.5 L 98 157.8 L 100 157.1 L 102 156.4 L 104 155.7 L 106 154.9 L 108 154.2 L 110 153.4 L 112 152.6 L 114 151.8 L 116 151 L 118 150.1 L 120 149.3 L 122 148.4 L 124 147.5 L 126 146.6 L 128 145.7 L 130 144.7 L 132 143.8 L 134 142.8 L 136 141.8 L 138 140.8 L 140 139.7 L 142 138.7 L 144 137.6 L 146 136.5 L 148 135.4 L 150 134.2 L 152 133.1 L 154 131.9 L 156 130.7 L 158 129.4 L 160 128.2 L 162 126.9 L 164 125.6 L 166 124.3 L 168 122.9 L 170 121.5 L 172 120.1 L 174 118.7 L 176 117.2 L 178 115.7 L 180 114.2 L 182 112.6 L 184 111 L 186 109.4 L 188 107.8 L 190 106.1 L 192 104.4 L 194 102.6 L 196 100.8 L 198 99 L 200 97.2 L 202 95.3 L 204 93.4 L 206 91.4 L 208 89.4 L 210 87.4 L 212 85.3 L 214 83.2 L 216 81 L 218 78.8 L 220 76.6 L 222 74.3 L 224 71.9 L 226 69.5 L 228 67.1 L 230 64.6 L 232 62.1 L 234 59.6 L 236 56.9 L 238 54.3 L 240 51.5 L 242 48.8 L 244 45.9 L 246 43 L 248 40.1 L 250 37.1 L 252 34 L 254 30.9 L 256 27.7 L 258 24.5 L 260 21.2 L 262 17.8" fill="none" stroke="#1b4f9c" stroke-width="2.4" stroke-linejoin="round"/><circle cx="52" cy="170.8" r="4.2" fill="#1f2933"/><circle cx="136" cy="141.8" r="4.2" fill="#1f2933"/><text x="201.1" y="158" font-size="14" fill="#b3541e">linjär</text><text x="121.3" y="72.2" font-size="14" fill="#1b4f9c">exponentiell</text></svg>

Båda graferna går genom punkterna från 2020 och 2024. Mellan punkterna ligger de nära varandra.
Efter 2024 skiljer de sig mer och mer.
:::

Vilken modell som är bäst går inte att avgöra med bara två mätvärden. Vi behöver fler mätvärden,
eller veta mer om det som mäts.

::: sammanfattning "Sammanfattning"
::: sampunkt "Tre sorters modeller"
- Linjär: $y = kx + m$, lika mycket i varje steg.
- Exponentiell: $y = C \cdot a^x$, samma procent i varje steg.
- Potens: $y = C \cdot x^a$, till exempel area och volym.
:::

::: sampunkt "Från en tabell"
- Lika stora skillnader: linjär, skillnaden är $k$.
- Lika stora kvoter: exponentiell, kvoten är $a$.
- Mätvärden stämmer sällan exakt.
:::

::: sampunkt "GeoGebra"
- `RegressionLin`
- `RegressionExp`
- `RegressionPotens`
:::

::: sampunkt "Granska modellen"
- Är svaret rimligt?
- Kan ändringen fortsätta?
- Säkrast där det finns mätvärden.
- Två värden räcker inte för att välja modell.
:::
:::
