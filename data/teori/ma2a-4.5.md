---
id: ma2a-4.5
title: Exponentialfunktioner och förändringsfaktor
course: Matematik nivå 2a
chapter: Potenser och exponentialekvationer
chapterNumber: 4
section: '4.5'
---

# Exponentialfunktioner och förändringsfaktor

En gammal gitarr såldes för 12 000 kr år 2014. År 2022 var den värd 18 000 kr. Hur många
procent ökade värdet per år, och vad är gitarren värd år 2030 om ökningen fortsätter på samma
sätt?

Sådana frågor kan du besvara när du kan två saker: exponentialfunktioner, som du mötte i nivå
1a, och potensekvationer från förra avsnittet.

## Förändringsfaktorn

När ett värde ändras med en viss procent multiplicerar vi det gamla värdet med
**förändringsfaktorn**. Den visar hur stor del det nya värdet är av det gamla.

::: formel "Från procent till förändringsfaktor"
Börja med 100 %. Lägg till en ökning eller dra bort en minskning. Skriv svaret i decimalform.

- Ökning med 6 %: $100\ \% + 6\ \% = 106\ \% = 1{,}06$
- Minskning med 30 %: $100\ \% - 30\ \% = 70\ \% = 0{,}70$

En förändringsfaktor som är större än 1 ger en ökning. Är den mellan 0 och 1 blir det en
minskning.
:::

::: exempel "Exempel 1 — Mellan procent och förändringsfaktor (Grund)"
hjälpmedel: utan
**Vilken är förändringsfaktorn när värdet<br>a) ökar med 4,5 %&emsp;&emsp;b) minskar med 15 %**

**Med hur många procent ökar eller minskar värdet när förändringsfaktorn är<br>c) 1,8&emsp;&emsp;d) 0,92**

::: handskrift
typ: ma2a-forfaktor
:::

::: textlosning
**a)** Vi lägger till ökningen:

$$
100\ \% + 4{,}5\ \% = 104{,}5\ \% = 1{,}045
$$

**Svar:** 1,045

**b)** Vi drar bort minskningen:

$$
100\ \% - 15\ \% = 85\ \% = 0{,}85
$$

**Svar:** 0,85

**c)** $1{,}8 = 180\ \%$. Det är mer än 100 %, så värdet ökar:

$$
180\ \% - 100\ \% = 80\ \%
$$

**Svar:** Värdet ökar med 80 %

**d)** $0{,}92 = 92\ \%$. Det är mindre än 100 %, så värdet minskar:

$$
100\ \% - 92\ \% = 8\ \%
$$

**Svar:** Värdet minskar med 8 %
:::
:::

## Samma procent varje gång

En video har 400 visningar. Antalet visningar ökar med 50 % varje dag. Då multiplicerar vi med
1,5 en gång för varje dag:

::: stegvis
| Dagar | Antal visningar |
| --- | --- |
| 0 | $400$ |
| 1 | $400 \cdot 1{,}5$ $= 600$ |
| 2 | $400 \cdot 1{,}5^2$ $= 900$ |
| 3 | $400 \cdot 1{,}5^3$ $= 1\,350$ |
| $x$ | $400 \cdot 1{,}5^x$ |
:::

Antalet ökar först med 200, sedan med 300 och sedan med 450. Ökningen blir större och större,
eftersom procenten räknas på ett allt större antal.

::: formel "Exponentialfunktion"
$$
y = C \cdot a^x
$$

- $C$ är **startvärdet**, alltså $y$ när $x = 0$.
- $a$ är **förändringsfaktorn**, ett positivt tal.
- $x$ är antalet förändringar, till exempel antalet år.
:::

Startvärdet är $C$ eftersom $a^0 = 1$. När $x = 0$ blir $y = C \cdot 1 = C$.

Här står $x$ i **exponenten**. I potensfunktionerna i avsnitt 4.3 står $x$ i basen.

::: figur
<svg viewBox="0 0 252 194" width="340" height="262" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, sans-serif" role="img" aria-label="Två grafer som börjar i 100 på y-axeln. Den ena har förändringsfaktorn 1,2 och går uppåt, brantare och brantare. Den andra har förändringsfaktorn 0,8 och går nedåt, flackare och flackare, utan att nå x-axeln."><line x1="34" y1="20" x2="34" y2="170" stroke="#c9d3df" stroke-width="1"/><text x="34" y="187" font-size="14" text-anchor="middle" fill="#1f2933">0</text><line x1="62" y1="20" x2="62" y2="170" stroke="#c9d3df" stroke-width="1"/><text x="62" y="187" font-size="14" text-anchor="middle" fill="#1f2933">1</text><line x1="90" y1="20" x2="90" y2="170" stroke="#c9d3df" stroke-width="1"/><text x="90" y="187" font-size="14" text-anchor="middle" fill="#1f2933">2</text><line x1="118" y1="20" x2="118" y2="170" stroke="#c9d3df" stroke-width="1"/><text x="118" y="187" font-size="14" text-anchor="middle" fill="#1f2933">3</text><line x1="146" y1="20" x2="146" y2="170" stroke="#c9d3df" stroke-width="1"/><text x="146" y="187" font-size="14" text-anchor="middle" fill="#1f2933">4</text><line x1="174" y1="20" x2="174" y2="170" stroke="#c9d3df" stroke-width="1"/><text x="174" y="187" font-size="14" text-anchor="middle" fill="#1f2933">5</text><line x1="202" y1="20" x2="202" y2="170" stroke="#c9d3df" stroke-width="1"/><text x="202" y="187" font-size="14" text-anchor="middle" fill="#1f2933">6</text><line x1="230" y1="20" x2="230" y2="170" stroke="#c9d3df" stroke-width="1"/><text x="230" y="187" font-size="14" text-anchor="middle" fill="#1f2933">7</text><line x1="34" y1="132.5" x2="230" y2="132.5" stroke="#c9d3df" stroke-width="1"/><text x="28" y="137" font-size="14" text-anchor="end" fill="#1f2933">100</text><line x1="34" y1="95" x2="230" y2="95" stroke="#c9d3df" stroke-width="1"/><text x="28" y="99.5" font-size="14" text-anchor="end" fill="#1f2933">200</text><line x1="34" y1="57.5" x2="230" y2="57.5" stroke="#c9d3df" stroke-width="1"/><text x="28" y="62" font-size="14" text-anchor="end" fill="#1f2933">300</text><line x1="34" y1="20" x2="230" y2="20" stroke="#c9d3df" stroke-width="1"/><text x="28" y="24.5" font-size="14" text-anchor="end" fill="#1f2933">400</text><line x1="34" y1="170" x2="240" y2="170" stroke="#1f2933" stroke-width="1.6"/><polygon points="247,170 238,165.5 238,174.5" fill="#1f2933"/><line x1="34" y1="170" x2="34" y2="10" stroke="#1f2933" stroke-width="1.6"/><polygon points="34,3 29.5,12 38.5,12" fill="#1f2933"/><text x="242" y="187" font-size="15" text-anchor="middle" font-style="italic" fill="#1f2933">x</text><text x="44" y="12" font-size="14" font-style="italic" fill="#1f2933">y</text><path d="M 34 132.5 L 36.5 131.9 L 38.9 131.3 L 41.4 130.7 L 43.8 130 L 46.3 129.4 L 48.7 128.7 L 51.2 128.1 L 53.6 127.4 L 56 126.7 L 58.5 126 L 61 125.3 L 63.4 124.6 L 65.8 123.9 L 68.3 123.1 L 70.8 122.4 L 73.2 121.6 L 75.7 120.8 L 78.1 120 L 80.6 119.2 L 83 118.4 L 85.5 117.6 L 87.9 116.7 L 90.4 115.9 L 92.8 115 L 95.3 114.1 L 97.7 113.2 L 100.1 112.3 L 102.6 111.4 L 105 110.4 L 107.5 109.5 L 110 108.5 L 112.4 107.5 L 114.9 106.5 L 117.3 105.5 L 119.8 104.5 L 122.2 103.4 L 124.6 102.3 L 127.1 101.2 L 129.6 100.1 L 132 99 L 134.4 97.9 L 136.9 96.7 L 139.3 95.5 L 141.8 94.3 L 144.3 93.1 L 146.7 91.9 L 149.2 90.6 L 151.6 89.4 L 154 88.1 L 156.5 86.7 L 159 85.4 L 161.4 84 L 163.8 82.7 L 166.3 81.3 L 168.8 79.8 L 171.2 78.4 L 173.7 76.9 L 176.1 75.4 L 178.5 73.9 L 181 72.3 L 183.5 70.8 L 185.9 69.2 L 188.3 67.5 L 190.8 65.9 L 193.3 64.2 L 195.7 62.5 L 198.2 60.8 L 200.6 59 L 203 57.3 L 205.5 55.4 L 208 53.6 L 210.4 51.7 L 212.8 49.8 L 215.3 47.9 L 217.8 45.9 L 220.2 43.9 L 222.7 41.9 L 225.1 39.9 L 227.5 37.8 L 230 35.6" fill="none" stroke="#1f5fa8" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/><text x="176.8" y="46.3" font-size="14" text-anchor="end" fill="#1f5fa8"><tspan font-style="italic">a</tspan> = 1,2</text><path d="M 34 132.5 L 36.5 133.2 L 38.9 133.9 L 41.4 134.6 L 43.8 135.3 L 46.3 136 L 48.7 136.6 L 51.2 137.3 L 53.6 137.9 L 56 138.5 L 58.5 139.2 L 61 139.7 L 63.4 140.3 L 65.8 140.9 L 68.3 141.5 L 70.8 142 L 73.2 142.6 L 75.7 143.1 L 78.1 143.6 L 80.6 144.1 L 83 144.6 L 85.5 145.1 L 87.9 145.6 L 90.4 146.1 L 92.8 146.5 L 95.3 147 L 97.7 147.4 L 100.1 147.9 L 102.6 148.3 L 105 148.7 L 107.5 149.1 L 110 149.5 L 112.4 149.9 L 114.9 150.3 L 117.3 150.7 L 119.8 151.1 L 122.2 151.4 L 124.6 151.8 L 127.1 152.1 L 129.6 152.5 L 132 152.8 L 134.4 153.2 L 136.9 153.5 L 139.3 153.8 L 141.8 154.1 L 144.3 154.4 L 146.7 154.7 L 149.2 155 L 151.6 155.3 L 154 155.6 L 156.5 155.9 L 159 156.1 L 161.4 156.4 L 163.8 156.7 L 166.3 156.9 L 168.8 157.2 L 171.2 157.4 L 173.7 157.7 L 176.1 157.9 L 178.5 158.1 L 181 158.4 L 183.5 158.6 L 185.9 158.8 L 188.3 159 L 190.8 159.3 L 193.3 159.5 L 195.7 159.7 L 198.2 159.9 L 200.6 160.1 L 203 160.3 L 205.5 160.4 L 208 160.6 L 210.4 160.8 L 212.8 161 L 215.3 161.2 L 217.8 161.3 L 220.2 161.5 L 222.7 161.7 L 225.1 161.8 L 227.5 162 L 230 162.1" fill="none" stroke="#b8480f" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/><text x="162.8" y="148.3" font-size="14" text-anchor="start" fill="#b8480f"><tspan font-style="italic">a</tspan> = 0,8</text><circle cx="34" cy="132.5" r="4" fill="#0f1620"/></svg>
Båda graferna har startvärdet 100. Är $a$ större än 1 blir grafen brantare och brantare. Är $a$
mellan 0 och 1 blir den flackare och flackare, men den når aldrig $x$-axeln.
:::

Dra i reglagen och se hur $C$ och $a$ ändrar grafen.

::: graf
titel: y = C \cdot a^x
uttryck: C*a^x
ekvation: y = {C} \cdot {a}^x
C: 2, 0.5, 5, 0.5
a: 1.5, 0.2, 3, 0.1
x: -2, 6
y: -1, 10
:::

::: exempel "Exempel 2 — Från procent till formel (Mellan)"
hjälpmedel: räknare
::: variant standard
**En lägenhet köptes för 1 800 000 kr. Värdet ökar med 4 % per år.<br>a) Skriv en formel på formen $y = C \cdot a^x$ för lägenhetens värde i kronor efter $x$ år.<br>b) Hur mycket är lägenheten värd efter 6 år? Avrunda till tiotusental kronor.**

::: handskrift
typ: ma2a-expmodell
variant: standard
:::

::: textlosning
**a)** Värdet ökar med 4 % per år. Förändringsfaktorn är

$$
100\ \% + 4\ \% = 104\ \% = 1{,}04
$$

Startvärdet är 1 800 000. Vi sätter in $C = 1\,800\,000$ och $a = 1{,}04$ i $y = C \cdot a^x$.

**Svar:** $y = 1\,800\,000 \cdot 1{,}04^x$

**b)** Det har gått 6 år. Vi sätter in $x = 6$ i $y = 1\,800\,000 \cdot 1{,}04^x$:

$$
y = 1\,800\,000 \cdot 1{,}04^6
$$

$$
y \approx 2\,277\,574
$$

**Svar:** Cirka 2 280 000 kr
:::
:::

::: variant barn
**I en kommuns förskolor går 2 400 barn. Antalet minskar med 2 % per år.<br>a) Skriv en formel på formen $y = C \cdot a^x$ för antalet barn efter $x$ år.<br>b) Hur många barn går i förskolorna efter 5 år? Avrunda till ett heltal.**

::: handskrift
typ: ma2a-expmodell
variant: barn
:::

::: textlosning
**a)** Antalet minskar med 2 % per år. Förändringsfaktorn är

$$
100\ \% - 2\ \% = 98\ \% = 0{,}98
$$

Startvärdet är 2 400. Vi sätter in $C = 2\,400$ och $a = 0{,}98$ i $y = C \cdot a^x$.

**Svar:** $y = 2\,400 \cdot 0{,}98^x$

**b)** Det har gått 5 år. Vi sätter in $x = 5$ i $y = 2\,400 \cdot 0{,}98^x$:

$$
y = 2\,400 \cdot 0{,}98^5
$$

$$
y \approx 2\,169{,}4
$$

**Svar:** Cirka 2 169 barn
:::
:::

::: variant bygg
**En grävmaskin köptes för 950 000 kr. Värdet minskar med 12 % per år.<br>a) Skriv en formel på formen $y = C \cdot a^x$ för grävmaskinens värde i kronor efter $x$ år.<br>b) Hur mycket är grävmaskinen värd efter 4 år? Avrunda till tusental kronor.**

::: handskrift
typ: ma2a-expmodell
variant: bygg
:::

::: textlosning
**a)** Värdet minskar med 12 % per år. Förändringsfaktorn är

$$
100\ \% - 12\ \% = 88\ \% = 0{,}88
$$

Startvärdet är 950 000. Vi sätter in $C = 950\,000$ och $a = 0{,}88$ i $y = C \cdot a^x$.

**Svar:** $y = 950\,000 \cdot 0{,}88^x$

**b)** Det har gått 4 år. Vi sätter in $x = 4$ i $y = 950\,000 \cdot 0{,}88^x$:

$$
y = 950\,000 \cdot 0{,}88^4
$$

$$
y \approx 569\,711
$$

**Svar:** Cirka 570 000 kr
:::
:::

::: variant el
**I en kommun finns 850 solcellsanläggningar på villor. Antalet ökar med 18 % per år.<br>a) Skriv en formel på formen $y = C \cdot a^x$ för antalet anläggningar efter $x$ år.<br>b) Hur många anläggningar finns det efter 5 år? Avrunda till ett heltal.**

::: handskrift
typ: ma2a-expmodell
variant: el
:::

::: textlosning
**a)** Antalet ökar med 18 % per år. Förändringsfaktorn är

$$
100\ \% + 18\ \% = 118\ \% = 1{,}18
$$

Startvärdet är 850. Vi sätter in $C = 850$ och $a = 1{,}18$ i $y = C \cdot a^x$.

**Svar:** $y = 850 \cdot 1{,}18^x$

**b)** Det har gått 5 år. Vi sätter in $x = 5$ i $y = 850 \cdot 1{,}18^x$:

$$
y = 850 \cdot 1{,}18^5
$$

$$
y \approx 1\,944{,}6
$$

**Svar:** Cirka 1 945 anläggningar
:::
:::

::: variant fordon
**En ny bil kostar 320 000 kr. Värdet minskar med 15 % per år.<br>a) Skriv en formel på formen $y = C \cdot a^x$ för bilens värde i kronor efter $x$ år.<br>b) Hur mycket är bilen värd efter 3 år? Avrunda till tusental kronor.**

::: handskrift
typ: ma2a-expmodell
variant: fordon
:::

::: textlosning
**a)** Värdet minskar med 15 % per år. Förändringsfaktorn är

$$
100\ \% - 15\ \% = 85\ \% = 0{,}85
$$

Startvärdet är 320 000. Vi sätter in $C = 320\,000$ och $a = 0{,}85$ i $y = C \cdot a^x$.

**Svar:** $y = 320\,000 \cdot 0{,}85^x$

**b)** Det har gått 3 år. Vi sätter in $x = 3$ i $y = 320\,000 \cdot 0{,}85^x$:

$$
y = 320\,000 \cdot 0{,}85^3
$$

$$
y \approx 196\,520
$$

**Svar:** Cirka 197 000 kr
:::
:::

::: variant frisor
**En frisörsalong har 450 stamkunder. Antalet ökar med 6 % per år.<br>a) Skriv en formel på formen $y = C \cdot a^x$ för antalet stamkunder efter $x$ år.<br>b) Hur många stamkunder har salongen efter 4 år? Avrunda till ett heltal.**

::: handskrift
typ: ma2a-expmodell
variant: frisor
:::

::: textlosning
**a)** Antalet ökar med 6 % per år. Förändringsfaktorn är

$$
100\ \% + 6\ \% = 106\ \% = 1{,}06
$$

Startvärdet är 450. Vi sätter in $C = 450$ och $a = 1{,}06$ i $y = C \cdot a^x$.

**Svar:** $y = 450 \cdot 1{,}06^x$

**b)** Det har gått 4 år. Vi sätter in $x = 4$ i $y = 450 \cdot 1{,}06^x$:

$$
y = 450 \cdot 1{,}06^4
$$

$$
y \approx 568{,}1
$$

**Svar:** Cirka 568 kunder
:::
:::

::: variant handel
**En butik säljer för 4,2 miljoner kr per år. Försäljningen ökar med 5 % per år.<br>a) Skriv en formel på formen $y = C \cdot a^x$ för försäljningen i miljoner kronor per år efter $x$ år.<br>b) Hur stor är försäljningen efter 3 år? Avrunda till två decimaler.**

::: handskrift
typ: ma2a-expmodell
variant: handel
:::

::: textlosning
**a)** Försäljningen ökar med 5 % per år. Förändringsfaktorn är

$$
100\ \% + 5\ \% = 105\ \% = 1{,}05
$$

Startvärdet är 4,2. Vi sätter in $C = 4{,}2$ och $a = 1{,}05$ i $y = C \cdot a^x$.

**Svar:** $y = 4{,}2 \cdot 1{,}05^x$

**b)** Det har gått 3 år. Vi sätter in $x = 3$ i $y = 4{,}2 \cdot 1{,}05^x$:

$$
y = 4{,}2 \cdot 1{,}05^3
$$

$$
y \approx 4{,}862
$$

**Svar:** Cirka 4,86 miljoner kr
:::
:::

::: variant hotell
**Ett hotell har 12 000 övernattningar per år. Antalet ökar med 8 % per år.<br>a) Skriv en formel på formen $y = C \cdot a^x$ för antalet övernattningar per år efter $x$ år.<br>b) Hur många övernattningar har hotellet per år efter 5 år? Avrunda till hundratal.**

::: handskrift
typ: ma2a-expmodell
variant: hotell
:::

::: textlosning
**a)** Antalet ökar med 8 % per år. Förändringsfaktorn är

$$
100\ \% + 8\ \% = 108\ \% = 1{,}08
$$

Startvärdet är 12 000. Vi sätter in $C = 12\,000$ och $a = 1{,}08$ i $y = C \cdot a^x$.

**Svar:** $y = 12\,000 \cdot 1{,}08^x$

**b)** Det har gått 5 år. Vi sätter in $x = 5$ i $y = 12\,000 \cdot 1{,}08^x$:

$$
y = 12\,000 \cdot 1{,}08^5
$$

$$
y \approx 17\,632
$$

**Svar:** Cirka 17 600 övernattningar
:::
:::

::: variant industri
**En svarv köptes för 2 400 000 kr. Värdet minskar med 10 % per år.<br>a) Skriv en formel på formen $y = C \cdot a^x$ för svarvens värde i kronor efter $x$ år.<br>b) Hur mycket är svarven värd efter 5 år? Avrunda till tusental kronor.**

::: handskrift
typ: ma2a-expmodell
variant: industri
:::

::: textlosning
**a)** Värdet minskar med 10 % per år. Förändringsfaktorn är

$$
100\ \% - 10\ \% = 90\ \% = 0{,}9
$$

Startvärdet är 2 400 000. Vi sätter in $C = 2\,400\,000$ och $a = 0{,}9$ i $y = C \cdot a^x$.

**Svar:** $y = 2\,400\,000 \cdot 0{,}9^x$

**b)** Det har gått 5 år. Vi sätter in $x = 5$ i $y = 2\,400\,000 \cdot 0{,}9^x$:

$$
y = 2\,400\,000 \cdot 0{,}9^5
$$

$$
y \approx 1\,417\,176
$$

**Svar:** Cirka 1 417 000 kr
:::
:::

::: variant natur
**I en sjö finns 6 000 abborrar. Antalet minskar med 7 % per år.<br>a) Skriv en formel på formen $y = C \cdot a^x$ för antalet abborrar efter $x$ år.<br>b) Hur många abborrar finns det efter 6 år? Avrunda till tiotal.**

::: handskrift
typ: ma2a-expmodell
variant: natur
:::

::: textlosning
**a)** Antalet minskar med 7 % per år. Förändringsfaktorn är

$$
100\ \% - 7\ \% = 93\ \% = 0{,}93
$$

Startvärdet är 6 000. Vi sätter in $C = 6\,000$ och $a = 0{,}93$ i $y = C \cdot a^x$.

**Svar:** $y = 6\,000 \cdot 0{,}93^x$

**b)** Det har gått 6 år. Vi sätter in $x = 6$ i $y = 6\,000 \cdot 0{,}93^x$:

$$
y = 6\,000 \cdot 0{,}93^6
$$

$$
y \approx 3\,882
$$

**Svar:** Cirka 3 880 abborrar
:::
:::

::: variant restaurang
**Dagens lunch kostar 115 kr. Priset ökar med 3 % per år.<br>a) Skriv en formel på formen $y = C \cdot a^x$ för priset i kronor efter $x$ år.<br>b) Hur mycket kostar lunchen efter 5 år? Avrunda till hela kronor.**

::: handskrift
typ: ma2a-expmodell
variant: restaurang
:::

::: textlosning
**a)** Priset ökar med 3 % per år. Förändringsfaktorn är

$$
100\ \% + 3\ \% = 103\ \% = 1{,}03
$$

Startvärdet är 115. Vi sätter in $C = 115$ och $a = 1{,}03$ i $y = C \cdot a^x$.

**Svar:** $y = 115 \cdot 1{,}03^x$

**b)** Det har gått 5 år. Vi sätter in $x = 5$ i $y = 115 \cdot 1{,}03^x$:

$$
y = 115 \cdot 1{,}03^5
$$

$$
y \approx 133{,}3
$$

**Svar:** Cirka 133 kr
:::
:::

::: variant vvs
**En VVS-firma sköter servicen av 240 värmepumpar. Antalet ökar med 15 % per år.<br>a) Skriv en formel på formen $y = C \cdot a^x$ för antalet värmepumpar efter $x$ år.<br>b) Hur många värmepumpar sköter firman efter 4 år? Avrunda till ett heltal.**

::: handskrift
typ: ma2a-expmodell
variant: vvs
:::

::: textlosning
**a)** Antalet ökar med 15 % per år. Förändringsfaktorn är

$$
100\ \% + 15\ \% = 115\ \% = 1{,}15
$$

Startvärdet är 240. Vi sätter in $C = 240$ och $a = 1{,}15$ i $y = C \cdot a^x$.

**Svar:** $y = 240 \cdot 1{,}15^x$

**b)** Det har gått 4 år. Vi sätter in $x = 4$ i $y = 240 \cdot 1{,}15^x$:

$$
y = 240 \cdot 1{,}15^4
$$

$$
y \approx 419{,}8
$$

**Svar:** Cirka 420 värmepumpar
:::
:::

::: variant vard
**I en kommun bor 3 200 personer som är över 80 år. Antalet ökar med 4 % per år.<br>a) Skriv en formel på formen $y = C \cdot a^x$ för antalet personer över 80 år efter $x$ år.<br>b) Hur många är över 80 år efter 8 år? Avrunda till ett heltal.**

::: handskrift
typ: ma2a-expmodell
variant: vard
:::

::: textlosning
**a)** Antalet ökar med 4 % per år. Förändringsfaktorn är

$$
100\ \% + 4\ \% = 104\ \% = 1{,}04
$$

Startvärdet är 3 200. Vi sätter in $C = 3\,200$ och $a = 1{,}04$ i $y = C \cdot a^x$.

**Svar:** $y = 3\,200 \cdot 1{,}04^x$

**b)** Det har gått 8 år. Vi sätter in $x = 8$ i $y = 3\,200 \cdot 1{,}04^x$:

$$
y = 3\,200 \cdot 1{,}04^8
$$

$$
y \approx 4\,379{,}4
$$

**Svar:** Cirka 4 379 personer
:::
:::
:::

## Förändringsfaktorn ur två värden

Ibland är förändringsfaktorn okänd, men vi vet värdet vid två tillfällen. Då sätter vi in det vi
vet i $y = C \cdot a^x$. Det enda okända är $a$, som står i basen. Vi får alltså en
potensekvation.

::: formel "Bestämma förändringsfaktorn"
1. Sätt in startvärdet, det senare värdet och antalet förändringar i $y = C \cdot a^x$.
2. Dividera båda led med startvärdet, så att potensen står ensam.
3. Dra roten ur båda led. Förändringsfaktorn är alltid positiv, så $\pm$ behövs inte i svaret.
:::

::: exempel "Exempel 3 — Läs av grafen (Mellan)"
hjälpmedel: utan
**Figuren visar grafen till en exponentialfunktion $y = C \cdot a^x$. Bestäm funktionen.**

::: figur
<svg viewBox="0 0 242 199" width="327" height="269" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, sans-serif" role="img" aria-label="Grafen till en exponentialfunktion. Punkterna (0, 3) och (2, 12) är markerade."><line x1="30" y1="20" x2="30" y2="175" stroke="#c9d3df" stroke-width="1"/><text x="30" y="192" font-size="14" text-anchor="middle" fill="#1f2933">0</text><line x1="93.3" y1="20" x2="93.3" y2="175" stroke="#c9d3df" stroke-width="1"/><text x="93.3" y="192" font-size="14" text-anchor="middle" fill="#1f2933">1</text><line x1="156.7" y1="20" x2="156.7" y2="175" stroke="#c9d3df" stroke-width="1"/><text x="156.7" y="192" font-size="14" text-anchor="middle" fill="#1f2933">2</text><line x1="220" y1="20" x2="220" y2="175" stroke="#c9d3df" stroke-width="1"/><text x="220" y="192" font-size="14" text-anchor="middle" fill="#1f2933">3</text><line x1="30" y1="149.2" x2="220" y2="149.2" stroke="#c9d3df" stroke-width="1"/><text x="24" y="153.7" font-size="14" text-anchor="end" fill="#1f2933">3</text><line x1="30" y1="123.3" x2="220" y2="123.3" stroke="#c9d3df" stroke-width="1"/><text x="24" y="127.8" font-size="14" text-anchor="end" fill="#1f2933">6</text><line x1="30" y1="97.5" x2="220" y2="97.5" stroke="#c9d3df" stroke-width="1"/><text x="24" y="102" font-size="14" text-anchor="end" fill="#1f2933">9</text><line x1="30" y1="71.7" x2="220" y2="71.7" stroke="#c9d3df" stroke-width="1"/><text x="24" y="76.2" font-size="14" text-anchor="end" fill="#1f2933">12</text><line x1="30" y1="45.8" x2="220" y2="45.8" stroke="#c9d3df" stroke-width="1"/><text x="24" y="50.3" font-size="14" text-anchor="end" fill="#1f2933">15</text><line x1="30" y1="20" x2="220" y2="20" stroke="#c9d3df" stroke-width="1"/><text x="24" y="24.5" font-size="14" text-anchor="end" fill="#1f2933">18</text><line x1="30" y1="175" x2="230" y2="175" stroke="#1f2933" stroke-width="1.6"/><polygon points="237,175 228,170.5 228,179.5" fill="#1f2933"/><line x1="30" y1="175" x2="30" y2="10" stroke="#1f2933" stroke-width="1.6"/><polygon points="30,3 25.5,12 34.5,12" fill="#1f2933"/><text x="232" y="192" font-size="15" text-anchor="middle" font-style="italic" fill="#1f2933">x</text><text x="40" y="12" font-size="14" font-style="italic" fill="#1f2933">y</text><path d="M 30 149.2 L 32 148.6 L 34.1 148 L 36.1 147.4 L 38.2 146.8 L 40.2 146.1 L 42.3 145.5 L 44.3 144.8 L 46.3 144.1 L 48.4 143.4 L 50.4 142.7 L 52.5 142 L 54.5 141.2 L 56.6 140.5 L 58.6 139.7 L 60.6 138.9 L 62.7 138.1 L 64.7 137.2 L 66.8 136.4 L 68.8 135.5 L 70.8 134.6 L 72.9 133.7 L 74.9 132.8 L 77 131.8 L 79 130.8 L 81.1 129.8 L 83.1 128.8 L 85.1 127.8 L 87.2 126.7 L 89.2 125.6 L 91.3 124.5 L 93.3 123.3 L 95.4 122.2 L 97.4 121 L 99.4 119.8 L 101.5 118.5 L 103.5 117.2 L 105.6 115.9 L 107.6 114.6 L 109.7 113.2 L 111.7 111.8 L 113.7 110.4 L 115.8 108.9 L 117.8 107.4 L 119.9 105.9 L 121.9 104.4 L 124 102.8 L 126 101.1 L 128 99.5 L 130.1 97.8 L 132.1 96 L 134.2 94.2 L 136.2 92.4 L 138.3 90.5 L 140.3 88.6 L 142.3 86.7 L 144.4 84.7 L 146.4 82.6 L 148.5 80.5 L 150.5 78.4 L 152.6 76.2 L 154.6 74 L 156.6 71.7 L 158.7 69.4 L 160.7 67 L 162.8 64.5 L 164.8 62 L 166.8 59.5 L 168.9 56.9 L 170.9 54.2 L 173 51.5 L 175 48.7 L 177.1 45.8 L 179.1 42.9 L 181.1 39.9 L 183.2 36.9 L 185.2 33.7 L 187.3 30.6 L 189.3 27.3 L 191.4 23.9 L 193.4 20.5" fill="none" stroke="#1f5fa8" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/><circle cx="30" cy="149.2" r="4" fill="#0f1620"/><circle cx="156.7" cy="71.7" r="4" fill="#0f1620"/></svg>
:::

::: handskrift
typ: ma2a-expgraf
:::

::: textlosning
Grafen skär $y$-axeln i 3. Det är startvärdet, så $C = 3$.

Grafen går också genom punkten $(2, 12)$. Vi sätter in $x = 2$, $y = 12$ och $C = 3$ i
$y = C \cdot a^x$:

$$
3 \cdot a^2 = 12
$$

Vi dividerar båda led med 3:

$$
\dfrac{3 \cdot a^2}{\mathbf{3}} = \dfrac{12}{\mathbf{3}}
$$

$$
a^2 = 4
$$

Vi drar roten ur båda led:

$$
a = \pm\sqrt{4}
$$

$$
a = \pm 2
$$

En förändringsfaktor är positiv, så $a = 2$.

Kontroll: när $x = 1$ är $3 \cdot 2^1 = 6$. Det stämmer med grafen.

**Svar:** $y = 3 \cdot 2^x$
:::
:::

::: exempel "Exempel 4 — Gitarren (Mellan)"
hjälpmedel: räknare
**En gammal gitarr såldes för 12 000 kr år 2014. År 2022 var den värd 18 000 kr. Anta att värdet ökar med lika många procent varje år.<br>a) Med hur många procent ökar värdet per år? Avrunda till en decimal.<br>b) Hur mycket är gitarren värd år 2030, om ökningen fortsätter på samma sätt?**

::: handskrift
typ: ma2a-tvavarden
:::

::: textlosning
**a)** Från 2014 till 2022 är det 8 år. Vi sätter in $C = 12\,000$, $x = 8$ och $y = 18\,000$ i
$y = C \cdot a^x$:

$$
12\,000 \cdot a^8 = 18\,000
$$

Vi dividerar båda led med 12 000:

$$
\dfrac{12\,000 \cdot a^8}{\mathbf{12\,000}} = \dfrac{18\,000}{\mathbf{12\,000}}
$$

$$
a^8 = 1{,}5
$$

Vi drar åttonderoten ur båda led. Förändringsfaktorn är positiv, så vi behöver bara den
positiva lösningen:

$$
a = \sqrt[\scriptstyle 8]{1{,}5}
$$

$$
a \approx 1{,}052
$$

På räknaren skriver vi `1.5^(1/8)`. Förändringsfaktorn 1,052 är 105,2 %:

$$
105{,}2\ \% - 100\ \% = 5{,}2\ \%
$$

**Svar:** Cirka 5,2 % per år

**b)** Från 2014 till 2030 är det 16 år. Vi räknar med det oavrundade värdet på $a$ från
räknaren:

$$
y = 12\,000 \cdot a^{16}
$$

$$
y \approx 27\,000
$$

Kontroll: på 8 år blir värdet 1,5 gånger så stort. Från 2022 till 2030 är det 8 år till, och
$18\,000 \cdot 1{,}5 = 27\,000$.

**Svar:** Cirka 27 000 kr
:::
:::

::: tips "När startvärdet är okänt"
Vi kan bestämma förändringsfaktorn utan att veta startvärdet. Fördubblas ett värde på 5 år är
det senare värdet dubbelt så stort som startvärdet:

$$
C \cdot a^5 = 2C
$$

Vi dividerar båda led med $C$ och får $a^5 = 2$.
:::

::: sammanfattning "Sammanfattning"
::: sampunkt "Förändringsfaktor"
- Ökning med 6 %: $100\ \% + 6\ \% = 1{,}06$
- Minskning med 15 %: $100\ \% - 15\ \% = 0{,}85$
:::

::: sampunkt "Exponentialfunktion"
- $y = C \cdot a^x$
- $C$ är startvärdet, $a$ är förändringsfaktorn.
- $x$ är antalet förändringar.
:::

::: sampunkt "Grafen"
- Den skär $y$-axeln i $C$.
- $a$ större än 1: ökar, allt brantare.
- $a$ mellan 0 och 1: minskar, når aldrig $x$-axeln.
:::

::: sampunkt "Ur två värden"
- $12\,000 \cdot a^8 = 18\,000$
- Dividera med startvärdet: $a^8 = 1{,}5$
- Dra roten ur: $a = \sqrt[\scriptstyle 8]{1{,}5} \approx 1{,}052$
:::
:::
