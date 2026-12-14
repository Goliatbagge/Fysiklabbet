---
id: ma2a-4.6
title: Exponentialekvationer med digitala verktyg
course: Matematik nivå 2a
chapter: Potenser och exponentialekvationer
chapterNumber: 4
section: '4.6'
---

# Exponentialekvationer med digitala verktyg

I en **exponentialekvation** står den obekanta i exponenten, till
exempel $2^x = 8$ eller $4\,500 \cdot 1{,}03^x = 6\,000$. Sådana
ekvationer uppstår när man frågar *när* ett värde som växer eller minskar
exponentiellt når en viss gräns.

Ibland går lösningen att se direkt: $2^x = 8$ har lösningen $x = 3$,
eftersom $2^3 = 8$. Oftast är lösningen inget heltal. Då används en av
tre metoder.

::: formel "Tre sätt att lösa en exponentialekvation"
- **Läs av i en graf.** Rita $y = a^x$ och se var grafen når höjden i
  högerledet.
- **Prövning.** Pröva värden på $x$ med räknaren och ringa in lösningen,
  tills den är bestämd med den noggrannhet som efterfrågas.
- **Digitalt verktyg.** Skriv in vänsterledet som $f(x)$ och högerledet
  som $g(x)$ i GeoGebra. Kommandot Skärning(f, g) ger skärningspunkten,
  och dess $x$-koordinat är lösningen.
:::

::: tips "Tänk på"
- Får du ett förslag, sätt in det i ekvationen och kontrollera.
- I en tillämpning: tolka $x$. Är det år, månader eller dagar?
- Skärning kan bara ge en punkt om graferna verkligen möts. Zooma ut om
  du inte ser skärningen.
:::

::: exempel "Exempel 1 — Läs av i en graf"
hjälpmedel: utan
**Figuren visar grafen till $y = 2^x$. Använd grafen för att lösa ekvationerna.<br>a)&nbsp;$2^x = 8$&emsp;&emsp;b)&nbsp;$2^x = 0{,}5$&emsp;&emsp;c)&nbsp;$2^x = 5$**

::: figur
<svg viewBox="-15 -27 354 309" width="480" height="419" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="Grafen till y lika med 2 upphöjt till x, för x från minus 2 till ungefär 3,3."><line x1="0" y1="0" x2="0" y2="260" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="26" y1="0" x2="26" y2="260" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="52" y1="0" x2="52" y2="260" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="78" y1="0" x2="78" y2="260" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="104" y1="0" x2="104" y2="260" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="130" y1="0" x2="130" y2="260" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="156" y1="0" x2="156" y2="260" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="182" y1="0" x2="182" y2="260" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="208" y1="0" x2="208" y2="260" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="234" y1="0" x2="234" y2="260" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="260" y1="0" x2="260" y2="260" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="286" y1="0" x2="286" y2="260" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="312" y1="0" x2="312" y2="260" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0" y1="260" x2="312" y2="260" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0" y1="234" x2="312" y2="234" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0" y1="208" x2="312" y2="208" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0" y1="182" x2="312" y2="182" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0" y1="156" x2="312" y2="156" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0" y1="130" x2="312" y2="130" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0" y1="104" x2="312" y2="104" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0" y1="78" x2="312" y2="78" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0" y1="52" x2="312" y2="52" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0" y1="26" x2="312" y2="26" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0" y1="0" x2="312" y2="0" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="-10" y1="260" x2="328" y2="260" stroke="#1f2530" stroke-width="1.6"/><polygon points="336,260 326,255.5 326,264.5" fill="#1f2530"/><line x1="104" y1="260" x2="104" y2="-10" stroke="#1f2530" stroke-width="1.6"/><polygon points="104,-18 99.5,-8 108.5,-8" fill="#1f2530"/><text x="336" y="252" font-size="14" text-anchor="end" fill="#1f2530"><tspan font-style="italic">x</tspan></text><text x="113" y="-12" font-size="14" text-anchor="start" fill="#1f2530"><tspan font-style="italic">y</tspan></text><text x="0" y="276" font-size="12" text-anchor="middle" fill="#1f2530">−2</text><text x="52" y="276" font-size="12" text-anchor="middle" fill="#1f2530">−1</text><text x="156" y="276" font-size="12" text-anchor="middle" fill="#1f2530">1</text><text x="208" y="276" font-size="12" text-anchor="middle" fill="#1f2530">2</text><text x="260" y="276" font-size="12" text-anchor="middle" fill="#1f2530">3</text><text x="312" y="276" font-size="12" text-anchor="middle" fill="#1f2530">4</text><text x="98" y="212" font-size="12" text-anchor="end" fill="#1f2530">2</text><text x="98" y="160" font-size="12" text-anchor="end" fill="#1f2530">4</text><text x="98" y="108" font-size="12" text-anchor="end" fill="#1f2530">6</text><text x="98" y="56" font-size="12" text-anchor="end" fill="#1f2530">8</text><text x="98" y="4" font-size="12" text-anchor="end" fill="#1f2530">10</text><text x="98" y="276" font-size="12" text-anchor="end" fill="#1f2530">0</text><path d="M0.0 253.5 L3.0 253.2 L6.0 253.0 L8.9 252.7 L11.9 252.4 L14.9 252.1 L17.9 251.8 L20.8 251.4 L23.8 251.1 L26.8 250.7 L29.8 250.3 L32.7 249.9 L35.7 249.5 L38.7 249.1 L41.7 248.7 L44.6 248.2 L47.6 247.7 L50.6 247.2 L53.6 246.7 L56.5 246.2 L59.5 245.6 L62.5 245.0 L65.5 244.4 L68.4 243.8 L71.4 243.2 L74.4 242.5 L77.4 241.8 L80.3 241.0 L83.3 240.3 L86.3 239.5 L89.3 238.6 L92.2 237.8 L95.2 236.9 L98.2 235.9 L101.2 235.0 L104.1 233.9 L107.1 232.9 L110.1 231.8 L113.1 230.7 L116.1 229.5 L119.0 228.2 L122.0 226.9 L125.0 225.6 L128.0 224.2 L130.9 222.8 L133.9 221.3 L136.9 219.7 L139.9 218.1 L142.8 216.4 L145.8 214.6 L148.8 212.8 L151.8 210.9 L154.7 208.9 L157.7 206.8 L160.7 204.6 L163.7 202.4 L166.6 200.1 L169.6 197.7 L172.6 195.1 L175.6 192.5 L178.5 189.8 L181.5 186.9 L184.5 184.0 L187.5 180.9 L190.4 177.7 L193.4 174.4 L196.4 170.9 L199.4 167.3 L202.3 163.5 L205.3 159.6 L208.3 155.6 L211.3 151.4 L214.3 147.0 L217.2 142.4 L220.2 137.6 L223.2 132.7 L226.2 127.5 L229.1 122.2 L232.1 116.6 L235.1 110.8 L238.1 104.8 L241.0 98.5 L244.0 91.9 L247.0 85.1 L250.0 78.1 L252.9 70.7 L255.9 63.0 L258.9 55.1 L261.9 46.8 L264.8 38.1 L267.8 29.2 L270.8 19.8 L273.8 10.1 L276.7 0.0" fill="none" stroke="#2563c9" stroke-width="2.2" stroke-linejoin="round"/><text x="215.8" y="26" font-size="14" text-anchor="end" fill="#2563c9"><tspan font-style="italic">y</tspan> = 2<tspan dy="-6" font-size="10" font-style="italic">x</tspan></text></svg>
:::

::: handskrift
typ: ma2a-exp2x
:::

::: textlosning
a) Grafen når höjden $y = 8$ när $x = 3$. Kontroll: $2^3 = 8$.

**Svar:** $x = 3$

b) Grafen når höjden $y = 0{,}5$ när $x = -1$. Kontroll:
$2^{-1} = \dfrac{1}{2} = 0{,}5$.

**Svar:** $x = -1$

c) Höjden $y = 5$ ligger mellan $2^2 = 4$ och $2^3 = 8$. Grafen når den
ungefär när $x = 2{,}3$.

**Svar:** $x \approx 2{,}3$
:::
:::

::: exempel "Exempel 2 — Prövning"
hjälpmedel: räknare
**Lös ekvationen $1{,}3^x = 75$ genom prövning. Svara med en decimal.**

::: handskrift
typ: ma2a-expprov
:::

::: textlosning
Vi prövar heltal först och ringar sedan in lösningen:

| $x$ | $1{,}3^x$ | Jämfört med 75 |
|---|---|---|
| 16 | 66,5 | för litet |
| 17 | 86,5 | för stort |
| 16,5 | 75,9 | för stort |
| 16,4 | 73,9 | för litet |
| 16,45 | 74,9 | för litet |

Lösningen ligger mellan 16,45 och 16,5. Med en decimal blir den 16,5.

**Svar:** $x \approx 16{,}5$
:::
:::

::: exempel "Exempel 3 — När nås gränsen?"
hjälpmedel: geogebra
::: variant standard
**En lägenhet köptes för 1 800 000 kr. Värdet ökar med 4 % per år. Efter hur många år är lägenheten värd 2 500 000 kr? Lös ekvationen med ett digitalt verktyg och svara med en decimal.**

::: handskrift
typ: ma2a-expggb
variant: standard
:::

::: textlosning
Förändringsfaktorn är $a = 1 + 0{,}04 = 1{,}04$, så modellen är $y = 1\,800\,000 \cdot 1{,}04^x$. Vi söker $x$ så att

$$ 1\,800\,000 \cdot 1{,}04^x = 2\,500\,000 $$

Vi skriver in $f(x) = 1\,800\,000 \cdot 1{,}04^x$ och $g(x) = 2\,500\,000$ i GeoGebra. Kommandot Skärning(f, g) ger

$$ x \approx 8{,}38 $$

**Svar:** Efter cirka 8,4 år
:::
:::

::: variant barn
**I en kommuns förskolor går 2 400 barn. Antalet minskar med 2 % per år. Efter hur många år har antalet minskat till 2 000 barn? Lös ekvationen med ett digitalt verktyg och svara med en decimal.**

::: handskrift
typ: ma2a-expggb
variant: barn
:::

::: textlosning
Förändringsfaktorn är $a = 1 - 0{,}02 = 0{,}98$, så modellen är $y = 2\,400 \cdot 0{,}98^x$. Vi söker $x$ så att

$$ 2\,400 \cdot 0{,}98^x = 2\,000 $$

Vi skriver in $f(x) = 2\,400 \cdot 0{,}98^x$ och $g(x) = 2\,000$ i GeoGebra. Kommandot Skärning(f, g) ger

$$ x \approx 9{,}02 $$

**Svar:** Efter cirka 9,0 år
:::
:::

::: variant bygg
**En grävmaskin köptes för 950 000 kr. Värdet minskar med 12 % per år. Efter hur många år är maskinen värd 400 000 kr? Lös ekvationen med ett digitalt verktyg och svara med en decimal.**

::: handskrift
typ: ma2a-expggb
variant: bygg
:::

::: textlosning
Förändringsfaktorn är $a = 1 - 0{,}12 = 0{,}88$, så modellen är $y = 950\,000 \cdot 0{,}88^x$. Vi söker $x$ så att

$$ 950\,000 \cdot 0{,}88^x = 400\,000 $$

Vi skriver in $f(x) = 950\,000 \cdot 0{,}88^x$ och $g(x) = 400\,000$ i GeoGebra. Kommandot Skärning(f, g) ger

$$ x \approx 6{,}77 $$

**Svar:** Efter cirka 6,8 år
:::
:::

::: variant el
**I en kommun finns 850 solcellsanläggningar på villor. Antalet ökar med 18 % per år. Efter hur många år finns det 2 000 anläggningar? Lös ekvationen med ett digitalt verktyg och svara med en decimal.**

::: handskrift
typ: ma2a-expggb
variant: el
:::

::: textlosning
Förändringsfaktorn är $a = 1 + 0{,}18 = 1{,}18$, så modellen är $y = 850 \cdot 1{,}18^x$. Vi söker $x$ så att

$$ 850 \cdot 1{,}18^x = 2\,000 $$

Vi skriver in $f(x) = 850 \cdot 1{,}18^x$ och $g(x) = 2\,000$ i GeoGebra. Kommandot Skärning(f, g) ger

$$ x \approx 5{,}17 $$

**Svar:** Efter cirka 5,2 år
:::
:::

::: variant fordon
**En ny bil kostar 320 000 kr. Värdet minskar med 15 % per år. Efter hur många år är bilen värd 150 000 kr? Lös ekvationen med ett digitalt verktyg och svara med en decimal.**

::: handskrift
typ: ma2a-expggb
variant: fordon
:::

::: textlosning
Förändringsfaktorn är $a = 1 - 0{,}15 = 0{,}85$, så modellen är $y = 320\,000 \cdot 0{,}85^x$. Vi söker $x$ så att

$$ 320\,000 \cdot 0{,}85^x = 150\,000 $$

Vi skriver in $f(x) = 320\,000 \cdot 0{,}85^x$ och $g(x) = 150\,000$ i GeoGebra. Kommandot Skärning(f, g) ger

$$ x \approx 4{,}66 $$

**Svar:** Efter cirka 4,7 år
:::
:::

::: variant frisor
**En frisörsalong har 450 stamkunder. Antalet ökar med 6 % per år. Efter hur många år har salongen 600 stamkunder? Lös ekvationen med ett digitalt verktyg och svara med en decimal.**

::: handskrift
typ: ma2a-expggb
variant: frisor
:::

::: textlosning
Förändringsfaktorn är $a = 1 + 0{,}06 = 1{,}06$, så modellen är $y = 450 \cdot 1{,}06^x$. Vi söker $x$ så att

$$ 450 \cdot 1{,}06^x = 600 $$

Vi skriver in $f(x) = 450 \cdot 1{,}06^x$ och $g(x) = 600$ i GeoGebra. Kommandot Skärning(f, g) ger

$$ x \approx 4{,}94 $$

**Svar:** Efter cirka 4,9 år
:::
:::

::: variant handel
**En butik har omsättningen 4,2 miljoner kr per år. Omsättningen ökar med 5 % per år. Efter hur många år är omsättningen 6 miljoner kr? Lös ekvationen med ett digitalt verktyg och svara med en decimal.**

::: handskrift
typ: ma2a-expggb
variant: handel
:::

::: textlosning
Förändringsfaktorn är $a = 1 + 0{,}05 = 1{,}05$, så modellen är $y = 4{,}2 \cdot 1{,}05^x$. Vi söker $x$ så att

$$ 4{,}2 \cdot 1{,}05^x = 6 $$

Vi skriver in $f(x) = 4{,}2 \cdot 1{,}05^x$ och $g(x) = 6$ i GeoGebra. Kommandot Skärning(f, g) ger

$$ x \approx 7{,}31 $$

**Svar:** Efter cirka 7,3 år
:::
:::

::: variant hotell
**Ett hotell har 12 000 övernattningar per år. Antalet ökar med 8 % per år. Efter hur många år har hotellet 20 000 övernattningar per år? Lös ekvationen med ett digitalt verktyg och svara med en decimal.**

::: handskrift
typ: ma2a-expggb
variant: hotell
:::

::: textlosning
Förändringsfaktorn är $a = 1 + 0{,}08 = 1{,}08$, så modellen är $y = 12\,000 \cdot 1{,}08^x$. Vi söker $x$ så att

$$ 12\,000 \cdot 1{,}08^x = 20\,000 $$

Vi skriver in $f(x) = 12\,000 \cdot 1{,}08^x$ och $g(x) = 20\,000$ i GeoGebra. Kommandot Skärning(f, g) ger

$$ x \approx 6{,}64 $$

**Svar:** Efter cirka 6,6 år
:::
:::

::: variant industri
**En svarv köptes för 2 400 000 kr. Värdet minskar med 10 % per år. Efter hur många år är svarven värd 1 000 000 kr? Lös ekvationen med ett digitalt verktyg och svara med en decimal.**

::: handskrift
typ: ma2a-expggb
variant: industri
:::

::: textlosning
Förändringsfaktorn är $a = 1 - 0{,}1 = 0{,}9$, så modellen är $y = 2\,400\,000 \cdot 0{,}9^x$. Vi söker $x$ så att

$$ 2\,400\,000 \cdot 0{,}9^x = 1\,000\,000 $$

Vi skriver in $f(x) = 2\,400\,000 \cdot 0{,}9^x$ och $g(x) = 1\,000\,000$ i GeoGebra. Kommandot Skärning(f, g) ger

$$ x \approx 8{,}31 $$

**Svar:** Efter cirka 8,3 år
:::
:::

::: variant natur
**I en sjö finns 6 000 abborrar. Antalet minskar med 7 % per år. Efter hur många år har antalet halverats till 3 000? Lös ekvationen med ett digitalt verktyg och svara med en decimal.**

::: handskrift
typ: ma2a-expggb
variant: natur
:::

::: textlosning
Förändringsfaktorn är $a = 1 - 0{,}07 = 0{,}93$, så modellen är $y = 6\,000 \cdot 0{,}93^x$. Vi söker $x$ så att

$$ 6\,000 \cdot 0{,}93^x = 3\,000 $$

Vi skriver in $f(x) = 6\,000 \cdot 0{,}93^x$ och $g(x) = 3\,000$ i GeoGebra. Kommandot Skärning(f, g) ger

$$ x \approx 9{,}55 $$

**Svar:** Efter cirka 9,6 år
:::
:::

::: variant restaurang
**Dagens lunch kostar 115 kr. Priset höjs med 3 % per år. Efter hur många år kostar lunchen 150 kr? Lös ekvationen med ett digitalt verktyg och svara med en decimal.**

::: handskrift
typ: ma2a-expggb
variant: restaurang
:::

::: textlosning
Förändringsfaktorn är $a = 1 + 0{,}03 = 1{,}03$, så modellen är $y = 115 \cdot 1{,}03^x$. Vi söker $x$ så att

$$ 115 \cdot 1{,}03^x = 150 $$

Vi skriver in $f(x) = 115 \cdot 1{,}03^x$ och $g(x) = 150$ i GeoGebra. Kommandot Skärning(f, g) ger

$$ x \approx 8{,}99 $$

**Svar:** Efter cirka 9,0 år
:::
:::

::: variant vvs
**Hyran för en lägenhet är 8 500 kr per månad. Den höjs med 3,5 % per år. Efter hur många år är hyran 10 000 kr per månad? Lös ekvationen med ett digitalt verktyg och svara med en decimal.**

::: handskrift
typ: ma2a-expggb
variant: vvs
:::

::: textlosning
Förändringsfaktorn är $a = 1 + 0{,}035 = 1{,}035$, så modellen är $y = 8\,500 \cdot 1{,}035^x$. Vi söker $x$ så att

$$ 8\,500 \cdot 1{,}035^x = 10\,000 $$

Vi skriver in $f(x) = 8\,500 \cdot 1{,}035^x$ och $g(x) = 10\,000$ i GeoGebra. Kommandot Skärning(f, g) ger

$$ x \approx 4{,}72 $$

**Svar:** Efter cirka 4,7 år
:::
:::

::: variant vard
**I en kommun bor 3 200 personer som är över 80 år. Antalet ökar med 4 % per år. Efter hur många år är det 5 000 personer? Lös ekvationen med ett digitalt verktyg och svara med en decimal.**

::: handskrift
typ: ma2a-expggb
variant: vard
:::

::: textlosning
Förändringsfaktorn är $a = 1 + 0{,}04 = 1{,}04$, så modellen är $y = 3\,200 \cdot 1{,}04^x$. Vi söker $x$ så att

$$ 3\,200 \cdot 1{,}04^x = 5\,000 $$

Vi skriver in $f(x) = 3\,200 \cdot 1{,}04^x$ och $g(x) = 5\,000$ i GeoGebra. Kommandot Skärning(f, g) ger

$$ x \approx 11{,}38 $$

**Svar:** Efter cirka 11,4 år
:::
:::
:::

::: sammanfattning "Sammanfattning"
::: sampunkt "Exponentialekvation"
- Den obekanta står i exponenten.
- $2^x = 8$ ger $x = 3$.
- Frågan är ofta: när?
:::

::: sampunkt "Graf och prövning"
- Läs av var $y = a^x$ når högerledet.
- Pröva värden och ringa in.
- Kontrollera genom insättning.
:::

::: sampunkt "GeoGebra"
- $f(x)$ = vänsterledet
- $g(x)$ = högerledet
- Skärning(f, g) ger $x$.
:::

::: sampunkt "I tillämpningar"
- Teckna $C \cdot a^x = $ gränsen.
- Tolka $x$ i sammanhanget.
:::
:::
