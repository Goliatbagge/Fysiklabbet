---
id: ma1a-6.6
title: Exponentialfunktioner
course: Matematik nivå 1a
chapter: Funktioner och modeller
chapterNumber: 6
section: '6.6'
---

# Exponentialfunktioner

I avsnittet om förändringsfaktor såg du att en ökning med 10 % betyder att
man multiplicerar med 1,1. Ökar något med 10 % varje år multipliceras det
med 1,1 år efter år. En sådan förändring kallas **exponentiell**.

## Samma procent varje gång

Ett värde är 1 000 och ökar med 10 % per år.

| År | $0$ | $1$ | $2$ | $3$ |
|---|---|---|---|---|
| Värde | $1\,000$ | $1\,100$ | $1\,210$ | $1\,331$ |

Varje år multipliceras värdet med 1,1. Ökningen blir större för varje år,
100, 110 och 121, eftersom 10 % räknas på ett allt större värde. Efter
$x$ år har värdet multiplicerats med 1,1 hela $x$ gånger:

$$ y = 1\,000 \cdot 1{,}1^x $$

::: formel "Exponentialfunktion"
$$ y = C \cdot a^x $$

- $C$ är **startvärdet**, värdet när $x = 0$.
- $a$ är **förändringsfaktorn** för varje steg i $x$.
- Är $a$ större än 1 ökar $y$. Är $a$ mellan 0 och 1 minskar $y$.
:::

En ökning med 6 % ger $a = 1{,}06$, och en minskning med 6 % ger
$a = 0{,}94$. En fördubbling ger $a = 2$.

::: figur
<svg viewBox="-39 -32 380 243" width="516" height="330" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="Två exponentialfunktioner som båda börjar i 1 000. Den blå, med a lika med 1,1, ökar allt snabbare. Den röda, med a lika med 0,8, minskar men blir aldrig noll."><line x1="0.0" y1="0.0" x2="0.0" y2="170.0" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="50.0" y1="0.0" x2="50.0" y2="170.0" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="100.0" y1="0.0" x2="100.0" y2="170.0" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="150.0" y1="0.0" x2="150.0" y2="170.0" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="200.0" y1="0.0" x2="200.0" y2="170.0" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="250.0" y1="0.0" x2="250.0" y2="170.0" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="300.0" y1="0.0" x2="300.0" y2="170.0" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0.0" y1="170.0" x2="300.0" y2="170.0" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0.0" y1="153.0" x2="300.0" y2="153.0" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0.0" y1="136.0" x2="300.0" y2="136.0" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0.0" y1="119.0" x2="300.0" y2="119.0" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0.0" y1="102.0" x2="300.0" y2="102.0" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0.0" y1="85.0" x2="300.0" y2="85.0" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0.0" y1="68.0" x2="300.0" y2="68.0" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0.0" y1="51.0" x2="300.0" y2="51.0" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0.0" y1="34.0" x2="300.0" y2="34.0" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0.0" y1="17.0" x2="300.0" y2="17.0" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0.0" y1="0.0" x2="300.0" y2="0.0" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0.0" y1="170.0" x2="330.0" y2="170.0" stroke="#1f2530" stroke-width="1.6"/><polygon points="338.0,170.0 328.0,165.5 328.0,174.5" fill="#1f2530"/><line x1="0.0" y1="170.0" x2="0.0" y2="-10.2" stroke="#1f2530" stroke-width="1.6"/><polygon points="0.0,-18.2 -4.5,-8.2 4.5,-8.2" fill="#1f2530"/><text x="338.0" y="204.0" font-size="14" text-anchor="end" fill="#1f2530"><tspan font-style="italic">x</tspan></text><text x="9.0" y="-16.2" font-size="14" text-anchor="start" fill="#1f2530"><tspan font-style="italic">y</tspan></text><text x="50.0" y="186.0" font-size="12" text-anchor="middle" fill="#1f2530">1</text><text x="100.0" y="186.0" font-size="12" text-anchor="middle" fill="#1f2530">2</text><text x="150.0" y="186.0" font-size="12" text-anchor="middle" fill="#1f2530">3</text><text x="200.0" y="186.0" font-size="12" text-anchor="middle" fill="#1f2530">4</text><text x="250.0" y="186.0" font-size="12" text-anchor="middle" fill="#1f2530">5</text><text x="300.0" y="186.0" font-size="12" text-anchor="middle" fill="#1f2530">6</text><text x="-6.0" y="140.0" font-size="12" text-anchor="end" fill="#1f2530">400</text><text x="-6.0" y="106.0" font-size="12" text-anchor="end" fill="#1f2530">800</text><text x="-6.0" y="72.0" font-size="12" text-anchor="end" fill="#1f2530">1 200</text><text x="-6.0" y="38.0" font-size="12" text-anchor="end" fill="#1f2530">1 600</text><text x="-6.0" y="4.0" font-size="12" text-anchor="end" fill="#1f2530">2 000</text><path d="M0.0 85.0 L3.0 84.5 L6.0 84.0 L9.0 83.5 L12.0 83.0 L15.0 82.5 L18.0 82.0 L21.0 81.5 L24.0 81.0 L27.0 80.5 L30.0 80.0 L33.0 79.5 L36.0 79.0 L39.0 78.4 L42.0 77.9 L45.0 77.4 L48.0 76.9 L51.0 76.3 L54.0 75.8 L57.0 75.2 L60.0 74.7 L63.0 74.2 L66.0 73.6 L69.0 73.1 L72.0 72.5 L75.0 71.9 L78.0 71.4 L81.0 70.8 L84.0 70.2 L87.0 69.7 L90.0 69.1 L93.0 68.5 L96.0 67.9 L99.0 67.3 L102.0 66.8 L105.0 66.2 L108.0 65.6 L111.0 65.0 L114.0 64.4 L117.0 63.8 L120.0 63.2 L123.0 62.5 L126.0 61.9 L129.0 61.3 L132.0 60.7 L135.0 60.1 L138.0 59.4 L141.0 58.8 L144.0 58.2 L147.0 57.5 L150.0 56.9 L153.0 56.2 L156.0 55.6 L159.0 54.9 L162.0 54.2 L165.0 53.6 L168.0 52.9 L171.0 52.2 L174.0 51.6 L177.0 50.9 L180.0 50.2 L183.0 49.5 L186.0 48.8 L189.0 48.1 L192.0 47.4 L195.0 46.7 L198.0 46.0 L201.0 45.3 L204.0 44.6 L207.0 43.9 L210.0 43.2 L213.0 42.4 L216.0 41.7 L219.0 41.0 L222.0 40.2 L225.0 39.5 L228.0 38.7 L231.0 38.0 L234.0 37.2 L237.0 36.5 L240.0 35.7 L243.0 34.9 L246.0 34.1 L249.0 33.4 L252.0 32.6 L255.0 31.8 L258.0 31.0 L261.0 30.2 L264.0 29.4 L267.0 28.6 L270.0 27.8 L273.0 27.0 L276.0 26.2 L279.0 25.3 L282.0 24.5 L285.0 23.7 L288.0 22.8 L291.0 22.0 L294.0 21.1 L297.0 20.3 L300.0 19.4" fill="none" stroke="#2563c9" stroke-width="2.2" stroke-linejoin="round"/><path d="M0.0 85.0 L3.0 86.1 L6.0 87.2 L9.0 88.3 L12.0 89.4 L15.0 90.5 L18.0 91.6 L21.0 92.6 L24.0 93.6 L27.0 94.6 L30.0 95.7 L33.0 96.6 L36.0 97.6 L39.0 98.6 L42.0 99.5 L45.0 100.5 L48.0 101.4 L51.0 102.3 L54.0 103.2 L57.0 104.1 L60.0 105.0 L63.0 105.8 L66.0 106.7 L69.0 107.5 L72.0 108.4 L75.0 109.2 L78.0 110.0 L81.0 110.8 L84.0 111.6 L87.0 112.4 L90.0 113.1 L93.0 113.9 L96.0 114.6 L99.0 115.4 L102.0 116.1 L105.0 116.8 L108.0 117.5 L111.0 118.2 L114.0 118.9 L117.0 119.6 L120.0 120.2 L123.0 120.9 L126.0 121.6 L129.0 122.2 L132.0 122.8 L135.0 123.5 L138.0 124.1 L141.0 124.7 L144.0 125.3 L147.0 125.9 L150.0 126.5 L153.0 127.1 L156.0 127.6 L159.0 128.2 L162.0 128.7 L165.0 129.3 L168.0 129.8 L171.0 130.4 L174.0 130.9 L177.0 131.4 L180.0 131.9 L183.0 132.4 L186.0 132.9 L189.0 133.4 L192.0 133.9 L195.0 134.4 L198.0 134.9 L201.0 135.3 L204.0 135.8 L207.0 136.3 L210.0 136.7 L213.0 137.1 L216.0 137.6 L219.0 138.0 L222.0 138.4 L225.0 138.9 L228.0 139.3 L231.0 139.7 L234.0 140.1 L237.0 140.5 L240.0 140.9 L243.0 141.3 L246.0 141.6 L249.0 142.0 L252.0 142.4 L255.0 142.8 L258.0 143.1 L261.0 143.5 L264.0 143.8 L267.0 144.2 L270.0 144.5 L273.0 144.9 L276.0 145.2 L279.0 145.5 L282.0 145.9 L285.0 146.2 L288.0 146.5 L291.0 146.8 L294.0 147.1 L297.0 147.4 L300.0 147.7" fill="none" stroke="#c0392b" stroke-width="2.2" stroke-linejoin="round"/><circle cx="300.0" cy="19.4" r="3.6" fill="#2563c9"/><text x="294.0" y="9.4" font-size="13" text-anchor="end" fill="#1f2530"><tspan font-style="italic">a</tspan> = 1,1</text><circle cx="300.0" cy="147.7" r="3.6" fill="#c0392b"/><text x="294.0" y="137.7" font-size="13" text-anchor="end" fill="#1f2530"><tspan font-style="italic">a</tspan> = 0,8</text></svg>

Båda graferna börjar i 1 000. Den blå ökar allt snabbare. Den röda
minskar, men minskningen blir mindre och mindre, och grafen når aldrig
*x*-axeln.
:::

Dra i reglagen och se hur $C$ och $a$ ändrar grafen.

::: graf
titel: y = C \cdot a^x
uttryck: C*a^x
ekvation: y = {C} \cdot {a}^x
C: 2, 1, 5, 0.5
a: 1.5, 0.2, 2, 0.1
x: -1, 6
y: -1, 10
:::

::: exempel "Exempel 1 — Skriv en formel"
hjälpmedel: utan
**Skriv en formel för $y$ efter $x$ år.<br>a) Startvärdet är 2 000 och värdet ökar med 5 % per år.<br>b) Startvärdet är 800 och värdet minskar med 20 % per år.**

::: handskrift
typ: ma1a-expformel
:::

::: textlosning
**a)** En ökning med 5 % ger förändringsfaktorn

$$ a = 1 + 0{,}05 = 1{,}05 $$

Startvärdet är $C = 2\,000$:

$$ y = 2\,000 \cdot 1{,}05^x $$

**Svar:** $y = 2\,000 \cdot 1{,}05^x$

**b)** En minskning med 20 % ger förändringsfaktorn

$$ a = 1 - 0{,}20 = 0{,}80 $$

Startvärdet är $C = 800$:

$$ y = 800 \cdot 0{,}8^x $$

**Svar:** $y = 800 \cdot 0{,}8^x$
:::
:::

## Exponentiella modeller i arbetet

Många saker förändras med samma procent år efter år: priser, värdet på en
maskin, antalet djur i en skog eller halten av ett läkemedel i blodet. Med
räknaren kan du räkna ut värdet efter några år, och genom att pröva dig
fram kan du ta reda på när ett värde passerar en gräns.

::: exempel "Exempel 2 — Värdet efter några år"
hjälpmedel: räknare
::: variant standard
**En kommun har 24 000 invånare. Antalet invånare beräknas öka med 2 % per år. Låt $y$ vara antalet invånare efter $x$ år.<br>a) Skriv en formel för $y$.<br>b) Hur många invånare har kommunen efter 5 år enligt modellen?<br>c) Efter hur många hela år har kommunen fler än 30 000 invånare?**

::: handskrift
typ: ma1a-expmodell
variant: standard
:::

::: textlosning
**a)** Startvärdet är $C = 24\,000$. En ökning med 2 % ger förändringsfaktorn $a = 1 + 0{,}02 = 1{,}02$. Formeln $y = C \cdot a^x$ ger

$$ y = 24\,000 \cdot 1{,}02^x $$

**Svar:** $y = 24\,000 \cdot 1{,}02^x$

**b)** Vi sätter in $x = 5$ och räknar med räknaren:

$$ y = 24\,000 \cdot 1{,}02^5 \approx 26\,498 $$

**Svar:** Kommunen har cirka 26 498 invånare.

**c)** Vi prövar olika värden på $x$ med räknaren:

$$ 24\,000 \cdot 1{,}02^{11} \approx 29\,841 $$

$$ 24\,000 \cdot 1{,}02^{12} \approx 30\,438 $$

Efter 11 år har värdet inte passerat 30 000. Efter 12 år har det passerat gränsen.

**Svar:** Efter 12 år.
:::
:::

::: variant barn
**Fritidsgården köper en minibuss för 350 000 kr. Bussens värde minskar med 12 % per år. Låt $y$ kr vara bussens värde efter $x$ år.<br>a) Skriv en formel för $y$.<br>b) Vad är bussen värd efter 3 år?<br>c) Efter hur många hela år är bussen värd mindre än 200 000 kr?**

::: handskrift
typ: ma1a-expmodell
variant: barn
:::

::: textlosning
**a)** Startvärdet är $C = 350\,000$. En minskning med 12 % ger förändringsfaktorn $a = 1 - 0{,}12 = 0{,}88$. Formeln $y = C \cdot a^x$ ger

$$ y = 350\,000 \cdot 0{,}88^x $$

**Svar:** $y = 350\,000 \cdot 0{,}88^x$

**b)** Vi sätter in $x = 3$ och räknar med räknaren:

$$ y = 350\,000 \cdot 0{,}88^3 \approx 238\,515 $$

**Svar:** Bussen är värd cirka 238 515 kr.

**c)** Vi prövar olika värden på $x$ med räknaren:

$$ 350\,000 \cdot 0{,}88^4 \approx 209\,893 $$

$$ 350\,000 \cdot 0{,}88^5 \approx 184\,706 $$

Efter 4 år har värdet inte passerat 200 000. Efter 5 år har det passerat gränsen.

**Svar:** Efter 5 år.
:::
:::

::: variant bygg
**Det kostar i dag 3 000 000 kr att bygga ett visst småhus. Byggkostnaderna beräknas öka med 5 % per år. Låt $y$ kr vara kostnaden efter $x$ år.<br>a) Skriv en formel för $y$.<br>b) Vad kostar det att bygga huset om 4 år?<br>c) Efter hur många hela år kostar huset mer än 4 000 000 kr?**

::: handskrift
typ: ma1a-expmodell
variant: bygg
:::

::: textlosning
**a)** Startvärdet är $C = 3\,000\,000$. En ökning med 5 % ger förändringsfaktorn $a = 1 + 0{,}05 = 1{,}05$. Formeln $y = C \cdot a^x$ ger

$$ y = 3\,000\,000 \cdot 1{,}05^x $$

**Svar:** $y = 3\,000\,000 \cdot 1{,}05^x$

**b)** Vi sätter in $x = 4$ och räknar med räknaren:

$$ y = 3\,000\,000 \cdot 1{,}05^4 \approx 3\,646\,519 $$

**Svar:** Det kostar cirka 3 646 519 kr.

**c)** Vi prövar olika värden på $x$ med räknaren:

$$ 3\,000\,000 \cdot 1{,}05^5 \approx 3\,828\,845 $$

$$ 3\,000\,000 \cdot 1{,}05^6 \approx 4\,020\,287 $$

Efter 5 år har värdet inte passerat 4 000 000. Efter 6 år har det passerat gränsen.

**Svar:** Efter 6 år.
:::
:::

::: variant el
**Batteriet i en ny elbil rymmer 75 kWh. Batteriets kapacitet minskar med 2 % per år. Låt $y$ kWh vara kapaciteten efter $x$ år.<br>a) Skriv en formel för $y$.<br>b) Hur mycket rymmer batteriet efter 5 år?<br>c) Efter hur många hela år rymmer batteriet mindre än 60 kWh, alltså mindre än 80 % av kapaciteten som ny?**

::: handskrift
typ: ma1a-expmodell
variant: el
:::

::: textlosning
**a)** Startvärdet är $C = 75$. En minskning med 2 % ger förändringsfaktorn $a = 1 - 0{,}02 = 0{,}98$. Formeln $y = C \cdot a^x$ ger

$$ y = 75 \cdot 0{,}98^x $$

**Svar:** $y = 75 \cdot 0{,}98^x$

**b)** Vi sätter in $x = 5$ och räknar med räknaren:

$$ y = 75 \cdot 0{,}98^5 \approx 67{,}8 $$

**Svar:** Batteriet rymmer cirka 67,8 kWh.

**c)** Vi prövar olika värden på $x$ med räknaren:

$$ 75 \cdot 0{,}98^{11} \approx 60{,}1 $$

$$ 75 \cdot 0{,}98^{12} \approx 58{,}9 $$

Efter 11 år har värdet inte passerat 60. Efter 12 år har det passerat gränsen.

**Svar:** Efter 12 år.
:::
:::

::: variant fordon
**En bilhandlare värderar en begagnad bil till 180 000 kr. Bilens värde minskar med 14 % per år. Låt $y$ kr vara bilens värde efter $x$ år.<br>a) Skriv en formel för $y$.<br>b) Vad är bilen värd efter 2 år?<br>c) Efter hur många hela år är bilen värd mindre än 100 000 kr?**

::: handskrift
typ: ma1a-expmodell
variant: fordon
:::

::: textlosning
**a)** Startvärdet är $C = 180\,000$. En minskning med 14 % ger förändringsfaktorn $a = 1 - 0{,}14 = 0{,}86$. Formeln $y = C \cdot a^x$ ger

$$ y = 180\,000 \cdot 0{,}86^x $$

**Svar:** $y = 180\,000 \cdot 0{,}86^x$

**b)** Vi sätter in $x = 2$ och räknar med räknaren:

$$ y = 180\,000 \cdot 0{,}86^2 = 133\,128 $$

**Svar:** Bilen är värd cirka 133 128 kr.

**c)** Vi prövar olika värden på $x$ med räknaren:

$$ 180\,000 \cdot 0{,}86^3 \approx 114\,490 $$

$$ 180\,000 \cdot 0{,}86^4 \approx 98\,461 $$

Efter 3 år har värdet inte passerat 100 000. Efter 4 år har det passerat gränsen.

**Svar:** Efter 4 år.
:::
:::

::: variant frisor
**Jonna driver en egen salong och köper inventarier för 80 000 kr. I bokföringen minskar inventariernas värde med 30 % per år. Låt $y$ kr vara värdet efter $x$ år.<br>a) Skriv en formel för $y$.<br>b) Vad är inventarierna värda i bokföringen efter 3 år?<br>c) Efter hur många hela år är de värda mindre än 10 000 kr?**

::: handskrift
typ: ma1a-expmodell
variant: frisor
:::

::: textlosning
**a)** Startvärdet är $C = 80\,000$. En minskning med 30 % ger förändringsfaktorn $a = 1 - 0{,}30 = 0{,}7$. Formeln $y = C \cdot a^x$ ger

$$ y = 80\,000 \cdot 0{,}7^x $$

**Svar:** $y = 80\,000 \cdot 0{,}7^x$

**b)** Vi sätter in $x = 3$ och räknar med räknaren:

$$ y = 80\,000 \cdot 0{,}7^3 = 27\,440 $$

**Svar:** De är värda 27 440 kr.

**c)** Vi prövar olika värden på $x$ med räknaren:

$$ 80\,000 \cdot 0{,}7^5 \approx 13\,446 $$

$$ 80\,000 \cdot 0{,}7^6 \approx 9\,412 $$

Efter 5 år har värdet inte passerat 10 000. Efter 6 år har det passerat gränsen.

**Svar:** Efter 6 år.
:::
:::

::: variant handel
**En butik säljer i dag för 40 000 kr i månaden på nätet. Försäljningen ökar med 10 % per månad. Låt $y$ kr vara försäljningen efter $x$ månader.<br>a) Skriv en formel för $y$.<br>b) Hur mycket säljer butiken för efter 6 månader?<br>c) Efter hur många hela månader säljer butiken för mer än 100 000 kr i månaden?**

::: handskrift
typ: ma1a-expmodell
variant: handel
:::

::: textlosning
**a)** Startvärdet är $C = 40\,000$. En ökning med 10 % ger förändringsfaktorn $a = 1 + 0{,}10 = 1{,}1$. Formeln $y = C \cdot a^x$ ger

$$ y = 40\,000 \cdot 1{,}1^x $$

**Svar:** $y = 40\,000 \cdot 1{,}1^x$

**b)** Vi sätter in $x = 6$ och räknar med räknaren:

$$ y = 40\,000 \cdot 1{,}1^6 \approx 70\,862 $$

**Svar:** Butiken säljer för cirka 70 862 kr i månaden.

**c)** Vi prövar olika värden på $x$ med räknaren:

$$ 40\,000 \cdot 1{,}1^9 \approx 94\,318 $$

$$ 40\,000 \cdot 1{,}1^{10} \approx 103\,750 $$

Efter 9 månader har värdet inte passerat 100 000. Efter 10 månader har det passerat gränsen.

**Svar:** Efter 10 månader.
:::
:::

::: variant hotell
**Ett hotell har en ny bokningsapp. I dag kommer 200 bokningar per månad via appen, och antalet ökar med 15 % per månad. Låt $y$ vara antalet bokningar per månad efter $x$ månader.<br>a) Skriv en formel för $y$.<br>b) Hur många bokningar kommer via appen efter 4 månader?<br>c) Efter hur många hela månader kommer det fler än 600 bokningar per månad?**

::: handskrift
typ: ma1a-expmodell
variant: hotell
:::

::: textlosning
**a)** Startvärdet är $C = 200$. En ökning med 15 % ger förändringsfaktorn $a = 1 + 0{,}15 = 1{,}15$. Formeln $y = C \cdot a^x$ ger

$$ y = 200 \cdot 1{,}15^x $$

**Svar:** $y = 200 \cdot 1{,}15^x$

**b)** Vi sätter in $x = 4$ och räknar med räknaren:

$$ y = 200 \cdot 1{,}15^4 \approx 350 $$

**Svar:** Det kommer cirka 350 bokningar per månad.

**c)** Vi prövar olika värden på $x$ med räknaren:

$$ 200 \cdot 1{,}15^7 \approx 532 $$

$$ 200 \cdot 1{,}15^8 \approx 612 $$

Efter 7 månader har värdet inte passerat 600. Efter 8 månader har det passerat gränsen.

**Svar:** Efter 8 månader.
:::
:::

::: variant industri
**En fabrik köper en robotcell för 2 000 000 kr. Robotcellens värde minskar med 25 % per år. Låt $y$ kr vara värdet efter $x$ år.<br>a) Skriv en formel för $y$.<br>b) Vad är robotcellen värd efter 3 år?<br>c) Efter hur många hela år är robotcellen värd mindre än 500 000 kr?**

::: handskrift
typ: ma1a-expmodell
variant: industri
:::

::: textlosning
**a)** Startvärdet är $C = 2\,000\,000$. En minskning med 25 % ger förändringsfaktorn $a = 1 - 0{,}25 = 0{,}75$. Formeln $y = C \cdot a^x$ ger

$$ y = 2\,000\,000 \cdot 0{,}75^x $$

**Svar:** $y = 2\,000\,000 \cdot 0{,}75^x$

**b)** Vi sätter in $x = 3$ och räknar med räknaren:

$$ y = 2\,000\,000 \cdot 0{,}75^3 = 843\,750 $$

**Svar:** Robotcellen är värd 843 750 kr.

**c)** Vi prövar olika värden på $x$ med räknaren:

$$ 2\,000\,000 \cdot 0{,}75^4 \approx 632\,813 $$

$$ 2\,000\,000 \cdot 0{,}75^5 \approx 474\,609 $$

Efter 4 år har värdet inte passerat 500 000. Efter 5 år har det passerat gränsen.

**Svar:** Efter 5 år.
:::
:::

::: variant natur
**I ett viltvårdsområde finns 120 vildsvin. Om inga djur skjuts ökar antalet med 30 % per år. Låt $y$ vara antalet vildsvin efter $x$ år.<br>a) Skriv en formel för $y$.<br>b) Hur många vildsvin finns efter 3 år enligt modellen?<br>c) Efter hur många hela år finns det fler än 500 vildsvin?**

::: handskrift
typ: ma1a-expmodell
variant: natur
:::

::: textlosning
**a)** Startvärdet är $C = 120$. En ökning med 30 % ger förändringsfaktorn $a = 1 + 0{,}30 = 1{,}3$. Formeln $y = C \cdot a^x$ ger

$$ y = 120 \cdot 1{,}3^x $$

**Svar:** $y = 120 \cdot 1{,}3^x$

**b)** Vi sätter in $x = 3$ och räknar med räknaren:

$$ y = 120 \cdot 1{,}3^3 \approx 264 $$

**Svar:** Det finns cirka 264 vildsvin.

**c)** Vi prövar olika värden på $x$ med räknaren:

$$ 120 \cdot 1{,}3^5 \approx 446 $$

$$ 120 \cdot 1{,}3^6 \approx 579 $$

Efter 5 år har värdet inte passerat 500. Efter 6 år har det passerat gränsen.

**Svar:** Efter 6 år.
:::
:::

::: variant restaurang
**En portion kycklingsallad har glömts framme i rumstemperatur. I början finns 200 bakterier i portionen, och antalet fördubblas varje timme. Låt $y$ vara antalet bakterier efter $x$ timmar.<br>a) Skriv en formel för $y$.<br>b) Hur många bakterier finns efter 5 timmar?<br>c) Efter hur många hela timmar finns det fler än 100 000 bakterier?**

::: handskrift
typ: ma1a-expmodell
variant: restaurang
:::

::: textlosning
**a)** Startvärdet är $C = 200$. Antalet fördubblas varje timme, så förändringsfaktorn är $a = 2$. Formeln $y = C \cdot a^x$ ger

$$ y = 200 \cdot 2^x $$

**Svar:** $y = 200 \cdot 2^x$

**b)** Vi sätter in $x = 5$ och räknar med räknaren:

$$ y = 200 \cdot 2^5 = 6\,400 $$

**Svar:** Det finns 6 400 bakterier.

**c)** Vi prövar olika värden på $x$ med räknaren:

$$ 200 \cdot 2^8 = 51\,200 $$

$$ 200 \cdot 2^9 = 102\,400 $$

Efter 8 timmar har värdet inte passerat 100 000. Efter 9 timmar har det passerat gränsen.

**Svar:** Efter 9 timmar.
:::
:::

::: variant vvs
**En villa betalar 20 000 kr per år för fjärrvärme. Priset beräknas öka med 6 % per år. Låt $y$ kr vara kostnaden per år efter $x$ år.<br>a) Skriv en formel för $y$.<br>b) Hur mycket kostar fjärrvärmen per år efter 4 år?<br>c) Efter hur många hela år kostar fjärrvärmen mer än 30 000 kr per år?**

::: handskrift
typ: ma1a-expmodell
variant: vvs
:::

::: textlosning
**a)** Startvärdet är $C = 20\,000$. En ökning med 6 % ger förändringsfaktorn $a = 1 + 0{,}06 = 1{,}06$. Formeln $y = C \cdot a^x$ ger

$$ y = 20\,000 \cdot 1{,}06^x $$

**Svar:** $y = 20\,000 \cdot 1{,}06^x$

**b)** Vi sätter in $x = 4$ och räknar med räknaren:

$$ y = 20\,000 \cdot 1{,}06^4 \approx 25\,250 $$

**Svar:** Den kostar cirka 25 250 kr per år.

**c)** Vi prövar olika värden på $x$ med räknaren:

$$ 20\,000 \cdot 1{,}06^6 \approx 28\,370 $$

$$ 20\,000 \cdot 1{,}06^7 \approx 30\,073 $$

Efter 6 år har värdet inte passerat 30 000. Efter 7 år har det passerat gränsen.

**Svar:** Efter 7 år.
:::
:::

::: variant vard
**En patient har fått ett läkemedel. Halten i blodet är 40 mg/l och minskar med 20 % per timme. Låt $y$ mg/l vara halten efter $x$ timmar.<br>a) Skriv en formel för $y$.<br>b) Hur hög är halten efter 3 timmar?<br>c) Efter hur många hela timmar är halten lägre än 10 mg/l?**

::: handskrift
typ: ma1a-expmodell
variant: vard
:::

::: textlosning
**a)** Startvärdet är $C = 40$. En minskning med 20 % ger förändringsfaktorn $a = 1 - 0{,}20 = 0{,}8$. Formeln $y = C \cdot a^x$ ger

$$ y = 40 \cdot 0{,}8^x $$

**Svar:** $y = 40 \cdot 0{,}8^x$

**b)** Vi sätter in $x = 3$ och räknar med räknaren:

$$ y = 40 \cdot 0{,}8^3 \approx 20{,}5 $$

**Svar:** Halten är cirka 20,5 mg/l.

**c)** Vi prövar olika värden på $x$ med räknaren:

$$ 40 \cdot 0{,}8^6 \approx 10{,}5 $$

$$ 40 \cdot 0{,}8^7 \approx 8{,}4 $$

Efter 6 timmar har värdet inte passerat 10. Efter 7 timmar har det passerat gränsen.

**Svar:** Efter 7 timmar.
:::
:::
:::

## Läsa av en exponentialfunktion

Förändringsfaktorn säger direkt med hur många procent $y$ ändras per steg.
Skriv den i procentform och jämför med 100 %.

::: exempel "Exempel 3 — Ökar eller minskar?"
hjälpmedel: utan
**Ökar eller minskar $y$, och med hur många procent per steg?<br>a)&nbsp;$y = 4\,500 \cdot 0{,}93^x$&emsp;&emsp;b)&nbsp;$y = 12 \cdot 1{,}35^x$&emsp;&emsp;c)&nbsp;$y = 700 \cdot 1{,}004^x$**

::: handskrift
typ: ma1a-expavlas
:::

::: textlosning
**a)** Förändringsfaktorn är $0{,}93 = 93\ \%$. Det är mindre än 100 %, så $y$ minskar:

$$ 100\ \% - 93\ \% = 7\ \% $$

**Svar:** $y$ minskar med 7 % per steg.

**b)** Förändringsfaktorn är $1{,}35 = 135\ \%$. Det är mer än 100 %, så $y$ ökar:

$$ 135\ \% - 100\ \% = 35\ \% $$

**Svar:** $y$ ökar med 35 % per steg.

**c)** Förändringsfaktorn är $1{,}004 = 100{,}4\ \%$:

$$ 100{,}4\ \% - 100\ \% = 0{,}4\ \% $$

**Svar:** $y$ ökar med 0,4 % per steg.
:::
:::

::: sammanfattning "Sammanfattning"
::: sampunkt "Exponentialfunktion"
- $y = C \cdot a^x$
- $C$ är startvärdet.
- $a$ är förändringsfaktorn per steg.
:::

::: sampunkt "Förändringsfaktorn"
- Ökning med 6 %: $a = 1{,}06$
- Minskning med 6 %: $a = 0{,}94$
- Fördubbling: $a = 2$
:::

::: sampunkt "Ökar eller minskar"
- $a$ större än 1: $y$ ökar allt snabbare.
- $a$ mellan 0 och 1: $y$ minskar men blir aldrig 0.
:::

::: sampunkt "Med räknaren"
- Sätt in $x$: $24\,000 \cdot 1{,}02^5$
- När passeras en gräns? Pröva olika $x$.
:::
:::
