---
id: ma3b-2.1
title: Olikheter och system av olikheter
course: Matematik fortsättning nivå 1b
chapter: Linjär optimering och derivatan
chapterNumber: 2
section: '2.1'
---

# Olikheter och system av olikheter

Ett företag som tillverkar två produkter kan inte göra hur mycket som helst
av dem. Arbetstiden, materialet och pengarna räcker bara till en viss mängd.
Sådana begränsningar skrivs som **olikheter med två variabler**, och varje
olikhet beskriver ett område i ett koordinatsystem. I nästa avsnitt använder
vi områdena för att hitta det bästa valet. Först behöver vi kunna rita dem,
och då behövs räta linjer och ekvationssystem, som du mött i tidigare nivåer.

## Repetition: räta linjer

::: formel "Räta linjens ekvation"
$$
y = kx + m
$$

- *k* = lutning (riktningskoefficient)
- *m* = $y$-värdet där linjen skär *y*-axeln
:::

En linje ritas enklast med hjälp av $m$ och $k$: börja i punkten $(0, m)$
på *y*-axeln och gå sedan ett steg åt höger och $k$ steg uppåt (nedåt om $k$
är negativt). Två specialfall behövs också. En **vågrät linje** har
ekvationen $y = b$, till exempel $y = 4$, och en **lodrät linje** har
ekvationen $x = a$, till exempel $x = 1$. Själva *x*-axeln är linjen $y = 0$
och *y*-axeln är linjen $x = 0$.

I praktiska problem skrivs linjer ofta på formen $ax + by = c$, till exempel
$2x + y = 10$. Den formen går att skriva om till $y = kx + m$ genom att
$y$ löses ut, precis som när man löser en ekvation. Ett annat snabbt sätt att
rita linjen är att sätta $x = 0$ och $y = 0$ i tur och ordning. Då får vi
linjens skärningspunkter med axlarna, och linjen dras genom dem.

## Repetition: skärningspunkt och ekvationssystem

Den punkt där två linjer skär varandra ligger på båda linjerna. Dess
koordinater uppfyller alltså båda ekvationerna samtidigt, och de är
lösningen till **ekvationssystemet**. Skärningspunkten kan läsas av i en
figur, men den kan också beräknas algebraiskt med substitutionsmetoden
eller additionsmetoden. Det är säkrast att räkna, eftersom punkten inte
alltid hamnar exakt i en ruta.

::: exempel "Exempel 1 — Skärningspunkt mellan två linjer (Grund)"
hjälpmedel: utan
**Två linjer har ekvationerna $2x + y = 10$ och $x + y = 7$.<br>a) Skriv den första linjens ekvation på formen $y = kx + m$.<br>b) Bestäm linjernas skärningspunkt.**

::: handskrift
typ: optskarning
:::

::: textlosning
**a)** Vi löser ut $y$ genom att subtrahera $2x$ från båda led.

$$
\begin{aligned}
2x + y &= 10 \\
2x + y - 2x &= 10 - 2x \\
y &= -2x + 10
\end{aligned}
$$

**Svar:** $y = -2x + 10$

**b)** Vi skriver även den andra linjen på formen $y = kx + m$.

$$
\begin{aligned}
x + y &= 7 \\
x + y - x &= 7 - x \\
y &= -x + 7
\end{aligned}
$$

I skärningspunkten har båda linjerna samma $y$-värde. Därför sätter vi
högerleden lika med varandra och löser ekvationen.

$$
\begin{aligned}
-2x + 10 &= -x + 7 \\
-2x + 10 + 2x &= -x + 7 + 2x \\
10 &= x + 7 \\
10 - 7 &= x + 7 - 7 \\
3 &= x
\end{aligned}
$$

Vi sätter in $x = 3$ i $y = -x + 7$ och får $y = -3 + 7 = 4$.

Kontroll i den första ekvationen: $2 \cdot 3 + 4 = 10$. Det stämmer.

**Svar:** $(3, 4)$
:::
:::

## Olikheter med två variabler

En rät linje delar koordinatsystemet i två delar, som kallas **halvplan**.
Linjen $y = x + 1$ i figuren nedan är gränsen. Ovanför linjen är
$y$-värdet större än $x + 1$, och under linjen är det mindre. På själva
linjen är $y$ lika med $x + 1$, så linjens punkter hör inte till något av de
två områdena. Därför är den ritad streckad.

::: figur
<svg class="dia-bred" viewBox="-99 -175 272 246" width="369" height="334" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="Den streckade linjen y lika med x plus 1 delar koordinatsystemet i två halvplan. Det blå halvplanet ovanför linjen är y större än x plus 1, det orange halvplanet under linjen är y mindre än x plus 1."><line x1="-84" y1="56" x2="-84" y2="-151.2" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="-56" y1="56" x2="-56" y2="-151.2" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="-28" y1="56" x2="-28" y2="-151.2" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="28" y1="56" x2="28" y2="-151.2" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="56" y1="56" x2="56" y2="-151.2" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="84" y1="56" x2="84" y2="-151.2" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="112" y1="56" x2="112" y2="-151.2" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="140" y1="56" x2="140" y2="-151.2" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="-84" y1="56" x2="151.2" y2="56" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="-84" y1="28" x2="151.2" y2="28" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="-84" y1="-28" x2="151.2" y2="-28" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="-84" y1="-56" x2="151.2" y2="-56" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="-84" y1="-84" x2="151.2" y2="-84" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="-84" y1="-112" x2="151.2" y2="-112" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="-84" y1="-140" x2="151.2" y2="-140" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><polygon points="-95.2,67.2 -95.2,-151.2 123.2,-151.2" fill="rgba(37,99,201,0.16)" stroke="none"/><polygon points="-95.2,67.2 123.2,-151.2 151.2,-151.2 151.2,67.2" fill="rgba(200,100,40,0.13)" stroke="none"/><line x1="-84" y1="0" x2="161.2" y2="0" stroke="#1f2530" stroke-width="1.6"/><polygon points="169.2,0 159.2,-4.5 159.2,4.5" fill="#1f2530"/><line x1="0" y1="56" x2="0" y2="-159.2" stroke="#1f2530" stroke-width="1.6"/><polygon points="0,-167.2 -4.5,-157.2 4.5,-157.2" fill="#1f2530"/><text x="167.2" y="18" font-size="14" text-anchor="end" fill="#1f2530"><tspan font-style="italic">x</tspan></text><text x="9" y="-160" font-size="14" text-anchor="start" fill="#1f2530"><tspan font-style="italic">y</tspan></text><line x1="-84" y1="-3.5" x2="-84" y2="3.5" stroke="#1f2530" stroke-width="1.2"/><text x="-84" y="17" font-size="13" text-anchor="middle" fill="#1f2530">−3</text><line x1="-56" y1="-3.5" x2="-56" y2="3.5" stroke="#1f2530" stroke-width="1.2"/><text x="-56" y="17" font-size="13" text-anchor="middle" fill="#1f2530">−2</text><line x1="-28" y1="-3.5" x2="-28" y2="3.5" stroke="#1f2530" stroke-width="1.2"/><text x="-28" y="17" font-size="13" text-anchor="middle" fill="#1f2530">−1</text><line x1="28" y1="-3.5" x2="28" y2="3.5" stroke="#1f2530" stroke-width="1.2"/><text x="28" y="17" font-size="13" text-anchor="middle" fill="#1f2530">1</text><line x1="56" y1="-3.5" x2="56" y2="3.5" stroke="#1f2530" stroke-width="1.2"/><text x="56" y="17" font-size="13" text-anchor="middle" fill="#1f2530">2</text><line x1="84" y1="-3.5" x2="84" y2="3.5" stroke="#1f2530" stroke-width="1.2"/><text x="84" y="17" font-size="13" text-anchor="middle" fill="#1f2530">3</text><line x1="112" y1="-3.5" x2="112" y2="3.5" stroke="#1f2530" stroke-width="1.2"/><text x="112" y="17" font-size="13" text-anchor="middle" fill="#1f2530">4</text><line x1="140" y1="-3.5" x2="140" y2="3.5" stroke="#1f2530" stroke-width="1.2"/><text x="140" y="17" font-size="13" text-anchor="middle" fill="#1f2530">5</text><line x1="-3.5" y1="56" x2="3.5" y2="56" stroke="#1f2530" stroke-width="1.2"/><line x1="-3.5" y1="28" x2="3.5" y2="28" stroke="#1f2530" stroke-width="1.2"/><text x="-7" y="32.6" font-size="13" text-anchor="end" fill="#1f2530">−1</text><line x1="-3.5" y1="-28" x2="3.5" y2="-28" stroke="#1f2530" stroke-width="1.2"/><text x="-7" y="-23.4" font-size="13" text-anchor="end" fill="#1f2530">1</text><line x1="-3.5" y1="-56" x2="3.5" y2="-56" stroke="#1f2530" stroke-width="1.2"/><text x="-7" y="-51.4" font-size="13" text-anchor="end" fill="#1f2530">2</text><line x1="-3.5" y1="-84" x2="3.5" y2="-84" stroke="#1f2530" stroke-width="1.2"/><text x="-7" y="-79.4" font-size="13" text-anchor="end" fill="#1f2530">3</text><line x1="-3.5" y1="-112" x2="3.5" y2="-112" stroke="#1f2530" stroke-width="1.2"/><text x="-7" y="-107.4" font-size="13" text-anchor="end" fill="#1f2530">4</text><line x1="-3.5" y1="-140" x2="3.5" y2="-140" stroke="#1f2530" stroke-width="1.2"/><text x="-7" y="-135.4" font-size="13" text-anchor="end" fill="#1f2530">5</text><line x1="-95.2" y1="67.2" x2="123.2" y2="-151.2" stroke="#1f2530" stroke-width="2" stroke-dasharray="6 4"/><text x="84.3" y="-94" font-size="13" text-anchor="middle" fill="#1f2530" transform="rotate(-45 84.3 -94)"><tspan font-style="italic">y</tspan> = <tspan font-style="italic">x</tspan> + 1</text><text x="-53.2" y="-121.8" font-size="13" text-anchor="middle" fill="#2563c9"><tspan font-style="italic">y</tspan> &gt; <tspan font-style="italic">x</tspan> + 1</text><text x="95.2" y="-36.4" font-size="13" text-anchor="middle" fill="#b8641c"><tspan font-style="italic">y</tspan> &lt; <tspan font-style="italic">x</tspan> + 1</text></svg>
<svg class="dia-smal" style="max-width:263px;width:100%;height:auto;display:none" viewBox="-75 -137 210 191" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="Den streckade linjen y lika med x plus 1 delar koordinatsystemet i två halvplan. Det blå halvplanet ovanför linjen är y större än x plus 1, det orange halvplanet under linjen är y mindre än x plus 1."><line x1="-63" y1="42" x2="-63" y2="-113.4" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="-42" y1="42" x2="-42" y2="-113.4" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="-21" y1="42" x2="-21" y2="-113.4" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="21" y1="42" x2="21" y2="-113.4" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="42" y1="42" x2="42" y2="-113.4" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="63" y1="42" x2="63" y2="-113.4" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="84" y1="42" x2="84" y2="-113.4" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="105" y1="42" x2="105" y2="-113.4" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="-63" y1="42" x2="113.4" y2="42" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="-63" y1="21" x2="113.4" y2="21" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="-63" y1="-21" x2="113.4" y2="-21" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="-63" y1="-42" x2="113.4" y2="-42" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="-63" y1="-63" x2="113.4" y2="-63" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="-63" y1="-84" x2="113.4" y2="-84" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="-63" y1="-105" x2="113.4" y2="-105" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><polygon points="-71.4,50.4 -71.4,-113.4 92.4,-113.4" fill="rgba(37,99,201,0.16)" stroke="none"/><polygon points="-71.4,50.4 92.4,-113.4 113.4,-113.4 113.4,50.4" fill="rgba(200,100,40,0.13)" stroke="none"/><line x1="-63" y1="0" x2="123.4" y2="0" stroke="#1f2530" stroke-width="1.6"/><polygon points="131.4,0 121.4,-4.5 121.4,4.5" fill="#1f2530"/><line x1="0" y1="42" x2="0" y2="-121.4" stroke="#1f2530" stroke-width="1.6"/><polygon points="0,-129.4 -4.5,-119.4 4.5,-119.4" fill="#1f2530"/><text x="129.4" y="19" font-size="15" text-anchor="end" fill="#1f2530"><tspan font-style="italic">x</tspan></text><text x="9" y="-121.7" font-size="15" text-anchor="start" fill="#1f2530"><tspan font-style="italic">y</tspan></text><line x1="-63" y1="-3.5" x2="-63" y2="3.5" stroke="#1f2530" stroke-width="1.2"/><text x="-63" y="18" font-size="14" text-anchor="middle" fill="#1f2530">−3</text><line x1="-42" y1="-3.5" x2="-42" y2="3.5" stroke="#1f2530" stroke-width="1.2"/><line x1="-21" y1="-3.5" x2="-21" y2="3.5" stroke="#1f2530" stroke-width="1.2"/><text x="-21" y="18" font-size="14" text-anchor="middle" fill="#1f2530">−1</text><line x1="21" y1="-3.5" x2="21" y2="3.5" stroke="#1f2530" stroke-width="1.2"/><text x="21" y="18" font-size="14" text-anchor="middle" fill="#1f2530">1</text><line x1="42" y1="-3.5" x2="42" y2="3.5" stroke="#1f2530" stroke-width="1.2"/><line x1="63" y1="-3.5" x2="63" y2="3.5" stroke="#1f2530" stroke-width="1.2"/><text x="63" y="18" font-size="14" text-anchor="middle" fill="#1f2530">3</text><line x1="84" y1="-3.5" x2="84" y2="3.5" stroke="#1f2530" stroke-width="1.2"/><line x1="105" y1="-3.5" x2="105" y2="3.5" stroke="#1f2530" stroke-width="1.2"/><text x="105" y="18" font-size="14" text-anchor="middle" fill="#1f2530">5</text><line x1="-3.5" y1="42" x2="3.5" y2="42" stroke="#1f2530" stroke-width="1.2"/><line x1="-3.5" y1="21" x2="3.5" y2="21" stroke="#1f2530" stroke-width="1.2"/><line x1="-3.5" y1="-21" x2="3.5" y2="-21" stroke="#1f2530" stroke-width="1.2"/><text x="-7" y="-16.1" font-size="14" text-anchor="end" fill="#1f2530">1</text><line x1="-3.5" y1="-42" x2="3.5" y2="-42" stroke="#1f2530" stroke-width="1.2"/><text x="-7" y="-37.1" font-size="14" text-anchor="end" fill="#1f2530">2</text><line x1="-3.5" y1="-63" x2="3.5" y2="-63" stroke="#1f2530" stroke-width="1.2"/><text x="-7" y="-58.1" font-size="14" text-anchor="end" fill="#1f2530">3</text><line x1="-3.5" y1="-84" x2="3.5" y2="-84" stroke="#1f2530" stroke-width="1.2"/><text x="-7" y="-79.1" font-size="14" text-anchor="end" fill="#1f2530">4</text><line x1="-3.5" y1="-105" x2="3.5" y2="-105" stroke="#1f2530" stroke-width="1.2"/><line x1="-71.4" y1="50.4" x2="92.4" y2="-113.4" stroke="#1f2530" stroke-width="2" stroke-dasharray="6 4"/><text x="66.3" y="-67.5" font-size="14" text-anchor="middle" fill="#1f2530" transform="rotate(-45 66.3 -67.5)"><tspan font-style="italic">y</tspan> = <tspan font-style="italic">x</tspan> + 1</text><text x="-39.9" y="-91.3" font-size="14" text-anchor="middle" fill="#2563c9"><tspan font-style="italic">y</tspan> &gt; <tspan font-style="italic">x</tspan> + 1</text><text x="71.4" y="-27.3" font-size="14" text-anchor="middle" fill="#b8641c"><tspan font-style="italic">y</tspan> &lt; <tspan font-style="italic">x</tspan> + 1</text></svg>

Halvplanet ovanför linjen är området $y > x + 1$. Halvplanet under linjen är
området $y < x + 1$.
:::

::: formel "Olikhet med två variabler"
- $y > kx + m$ är halvplanet **ovanför** linjen $y = kx + m$.
- $y < kx + m$ är halvplanet **under** linjen.
- $x > a$ är halvplanet **till höger om** den lodräta linjen $x = a$, och
  $x < a$ är halvplanet **till vänster om** den.
- Vid $<$ och $>$ hör linjen **inte** till området. Den ritas **streckad**.
- Vid $\leq$ och $\geq$ hör linjen till området. Den ritas **heldragen**.
:::

En punkt ligger i området om dess koordinater uppfyller olikheten. Punkten
$(1, 5)$ ligger i området $y > x + 1$, eftersom $5 > 1 + 1$ stämmer.

Står olikheten inte med $y$ ensamt, till exempel $x + 2y < 6$, kan vi
antingen skriva om den eller använda en **testpunkt**. Välj en punkt som
inte ligger på linjen och sätt in den i olikheten. Oftast väljer vi origo
$(0, 0)$, men går linjen genom origo tar vi en annan punkt, till exempel
$(1, 0)$.
Stämmer olikheten ligger testpunkten i området, och då skuggar vi den sida
av linjen där testpunkten ligger. Stämmer den inte skuggar vi den andra
sidan.

::: tips "Kom ihåg"
Multipliceras eller divideras båda led i en olikhet med ett **negativt**
tal vänds olikhetstecknet. Det händer när $y$ löses ut ur till exempel
$3x - y \leq 6$. Subtraktion av $3x$ från båda led ger $-y \leq -3x + 6$,
och division med $-1$ ger $y \geq 3x - 6$.

Kontrollera med en testpunkt att du har skuggat rätt sida.
:::

::: exempel "Exempel 2 — Rita en olikhet (Grund)"
hjälpmedel: utan
**Rita det område som beskrivs av olikheten $x + 2y < 6$.**

::: handskrift
typ: opthalvplan
:::

::: textlosning
Vi skriver om olikheten så att $y$ står ensamt. Först subtraherar vi $x$
från båda led, sedan dividerar vi båda led med 2. Två är ett positivt tal,
så olikhetstecknet behåller sin riktning.

$$
\begin{aligned}
x + 2y &< 6 \\
x + 2y - x &< 6 - x \\
2y &< -x + 6 \\
\dfrac{2y}{2} &< \dfrac{-x + 6}{2} \\
y &< -0{,}5x + 3
\end{aligned}
$$

Gränslinjen är $y = -0{,}5x + 3$. Den skär *y*-axeln i 3 och lutar nedåt:
två steg åt höger och ett steg nedåt. Olikheten är $<$, så linjen hör inte
till området och ritas streckad.

Vi kontrollerar med testpunkten $(0, 0)$: $0 + 2 \cdot 0 = 0$, och $0 < 6$
stämmer. Origo ligger alltså i området, och vi skuggar den sida av linjen
där origo ligger, det vill säga området under linjen.

::: figur
<svg class="dia-bred" viewBox="-51 -173 324 218" width="440" height="296" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="Den streckade linjen x plus 2y lika med 6 går genom punkterna 0 komma 3 och 6 komma 0. Området under linjen, där origo ligger, är skuggat."><line x1="-34" y1="34" x2="-34" y2="-149.6" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="34" y1="34" x2="34" y2="-149.6" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="68" y1="34" x2="68" y2="-149.6" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="102" y1="34" x2="102" y2="-149.6" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="136" y1="34" x2="136" y2="-149.6" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="170" y1="34" x2="170" y2="-149.6" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="204" y1="34" x2="204" y2="-149.6" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="238" y1="34" x2="238" y2="-149.6" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="-34" y1="34" x2="251.6" y2="34" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="-34" y1="-34" x2="251.6" y2="-34" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="-34" y1="-68" x2="251.6" y2="-68" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="-34" y1="-102" x2="251.6" y2="-102" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="-34" y1="-136" x2="251.6" y2="-136" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><polygon points="-47.6,47.6 -47.6,-125.8 251.6,23.8 251.6,47.6" fill="rgba(37,99,201,0.16)" stroke="none"/><line x1="-34" y1="0" x2="261.6" y2="0" stroke="#1f2530" stroke-width="1.6"/><polygon points="269.6,0 259.6,-4.5 259.6,4.5" fill="#1f2530"/><line x1="0" y1="34" x2="0" y2="-157.6" stroke="#1f2530" stroke-width="1.6"/><polygon points="0,-165.6 -4.5,-155.6 4.5,-155.6" fill="#1f2530"/><text x="267.6" y="18" font-size="14" text-anchor="end" fill="#1f2530"><tspan font-style="italic">x</tspan></text><text x="9" y="-158.4" font-size="14" text-anchor="start" fill="#1f2530"><tspan font-style="italic">y</tspan></text><line x1="-34" y1="-3.5" x2="-34" y2="3.5" stroke="#1f2530" stroke-width="1.2"/><text x="-34" y="17" font-size="13" text-anchor="middle" fill="#1f2530">−1</text><line x1="34" y1="-3.5" x2="34" y2="3.5" stroke="#1f2530" stroke-width="1.2"/><text x="34" y="17" font-size="13" text-anchor="middle" fill="#1f2530">1</text><line x1="68" y1="-3.5" x2="68" y2="3.5" stroke="#1f2530" stroke-width="1.2"/><text x="68" y="17" font-size="13" text-anchor="middle" fill="#1f2530">2</text><line x1="102" y1="-3.5" x2="102" y2="3.5" stroke="#1f2530" stroke-width="1.2"/><text x="102" y="17" font-size="13" text-anchor="middle" fill="#1f2530">3</text><line x1="136" y1="-3.5" x2="136" y2="3.5" stroke="#1f2530" stroke-width="1.2"/><text x="136" y="17" font-size="13" text-anchor="middle" fill="#1f2530">4</text><line x1="170" y1="-3.5" x2="170" y2="3.5" stroke="#1f2530" stroke-width="1.2"/><text x="170" y="17" font-size="13" text-anchor="middle" fill="#1f2530">5</text><line x1="204" y1="-3.5" x2="204" y2="3.5" stroke="#1f2530" stroke-width="1.2"/><line x1="238" y1="-3.5" x2="238" y2="3.5" stroke="#1f2530" stroke-width="1.2"/><line x1="-3.5" y1="34" x2="3.5" y2="34" stroke="#1f2530" stroke-width="1.2"/><text x="-7" y="38.6" font-size="13" text-anchor="end" fill="#1f2530">−1</text><line x1="-3.5" y1="-34" x2="3.5" y2="-34" stroke="#1f2530" stroke-width="1.2"/><text x="-7" y="-29.4" font-size="13" text-anchor="end" fill="#1f2530">1</text><line x1="-3.5" y1="-68" x2="3.5" y2="-68" stroke="#1f2530" stroke-width="1.2"/><text x="-7" y="-63.4" font-size="13" text-anchor="end" fill="#1f2530">2</text><line x1="-3.5" y1="-102" x2="3.5" y2="-102" stroke="#1f2530" stroke-width="1.2"/><line x1="-3.5" y1="-136" x2="3.5" y2="-136" stroke="#1f2530" stroke-width="1.2"/><text x="-7" y="-131.4" font-size="13" text-anchor="end" fill="#1f2530">4</text><line x1="-47.6" y1="-125.8" x2="251.6" y2="23.8" stroke="#2563c9" stroke-width="2" stroke-dasharray="6 4"/><text x="140.5" y="-38.3" font-size="13" text-anchor="middle" fill="#2563c9" transform="rotate(26.6 140.5 -38.3)"><tspan font-style="italic">x</tspan> + 2<tspan font-style="italic">y</tspan> = 6</text><circle cx="0" cy="-102" r="3.8" fill="#c8324a"/><text x="7" y="-112" font-size="13" text-anchor="start" fill="#c8324a">(0, 3)</text><circle cx="204" cy="0" r="3.8" fill="#c8324a"/><text x="211" y="-10" font-size="13" text-anchor="start" fill="#c8324a">(6, 0)</text><circle cx="0" cy="0" r="3.8" fill="#1f2530"/></svg>
<svg class="dia-smal" style="max-width:285px;width:100%;height:auto;display:none" viewBox="-36 -125 228 160" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="Den streckade linjen x plus 2y lika med 6 går genom punkterna 0 komma 3 och 6 komma 0. Området under linjen, där origo ligger, är skuggat."><line x1="-23" y1="23" x2="-23" y2="-101.2" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="23" y1="23" x2="23" y2="-101.2" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="46" y1="23" x2="46" y2="-101.2" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="69" y1="23" x2="69" y2="-101.2" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="92" y1="23" x2="92" y2="-101.2" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="115" y1="23" x2="115" y2="-101.2" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="138" y1="23" x2="138" y2="-101.2" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="161" y1="23" x2="161" y2="-101.2" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="-23" y1="23" x2="170.2" y2="23" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="-23" y1="-23" x2="170.2" y2="-23" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="-23" y1="-46" x2="170.2" y2="-46" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="-23" y1="-69" x2="170.2" y2="-69" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="-23" y1="-92" x2="170.2" y2="-92" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><polygon points="-32.2,32.2 -32.2,-85.1 170.2,16.1 170.2,32.2" fill="rgba(37,99,201,0.16)" stroke="none"/><line x1="-23" y1="0" x2="180.2" y2="0" stroke="#1f2530" stroke-width="1.6"/><polygon points="188.2,0 178.2,-4.5 178.2,4.5" fill="#1f2530"/><line x1="0" y1="23" x2="0" y2="-109.2" stroke="#1f2530" stroke-width="1.6"/><polygon points="0,-117.2 -4.5,-107.2 4.5,-107.2" fill="#1f2530"/><text x="186.2" y="20" font-size="16" text-anchor="end" fill="#1f2530"><tspan font-style="italic">x</tspan></text><text x="9" y="-108.9" font-size="16" text-anchor="start" fill="#1f2530"><tspan font-style="italic">y</tspan></text><line x1="-23" y1="-3.5" x2="-23" y2="3.5" stroke="#1f2530" stroke-width="1.2"/><line x1="23" y1="-3.5" x2="23" y2="3.5" stroke="#1f2530" stroke-width="1.2"/><text x="23" y="19" font-size="15" text-anchor="middle" fill="#1f2530">1</text><line x1="46" y1="-3.5" x2="46" y2="3.5" stroke="#1f2530" stroke-width="1.2"/><text x="46" y="19" font-size="15" text-anchor="middle" fill="#1f2530">2</text><line x1="69" y1="-3.5" x2="69" y2="3.5" stroke="#1f2530" stroke-width="1.2"/><text x="69" y="19" font-size="15" text-anchor="middle" fill="#1f2530">3</text><line x1="92" y1="-3.5" x2="92" y2="3.5" stroke="#1f2530" stroke-width="1.2"/><text x="92" y="19" font-size="15" text-anchor="middle" fill="#1f2530">4</text><line x1="115" y1="-3.5" x2="115" y2="3.5" stroke="#1f2530" stroke-width="1.2"/><text x="115" y="19" font-size="15" text-anchor="middle" fill="#1f2530">5</text><line x1="138" y1="-3.5" x2="138" y2="3.5" stroke="#1f2530" stroke-width="1.2"/><line x1="161" y1="-3.5" x2="161" y2="3.5" stroke="#1f2530" stroke-width="1.2"/><line x1="-3.5" y1="23" x2="3.5" y2="23" stroke="#1f2530" stroke-width="1.2"/><text x="-7" y="28.3" font-size="15" text-anchor="end" fill="#1f2530">−1</text><line x1="-3.5" y1="-23" x2="3.5" y2="-23" stroke="#1f2530" stroke-width="1.2"/><text x="-7" y="-17.7" font-size="15" text-anchor="end" fill="#1f2530">1</text><line x1="-3.5" y1="-46" x2="3.5" y2="-46" stroke="#1f2530" stroke-width="1.2"/><text x="-7" y="-40.7" font-size="15" text-anchor="end" fill="#1f2530">2</text><line x1="-3.5" y1="-69" x2="3.5" y2="-69" stroke="#1f2530" stroke-width="1.2"/><line x1="-3.5" y1="-92" x2="3.5" y2="-92" stroke="#1f2530" stroke-width="1.2"/><text x="-7" y="-86.7" font-size="15" text-anchor="end" fill="#1f2530">4</text><line x1="-32.2" y1="-85.1" x2="170.2" y2="16.1" stroke="#2563c9" stroke-width="2" stroke-dasharray="6 4"/><text x="96.3" y="-28.4" font-size="15" text-anchor="middle" fill="#2563c9" transform="rotate(26.6 96.3 -28.4)"><tspan font-style="italic">x</tspan> + 2<tspan font-style="italic">y</tspan> = 6</text><circle cx="0" cy="-69" r="3.8" fill="#c8324a"/><text x="7" y="-79" font-size="15" text-anchor="start" fill="#c8324a">(0, 3)</text><circle cx="138" cy="0" r="3.8" fill="#c8324a"/><text x="145" y="-10" font-size="15" text-anchor="start" fill="#c8324a">(6, 0)</text><circle cx="0" cy="0" r="3.8" fill="#1f2530"/></svg>

Området $x + 2y < 6$. Linjen är streckad eftersom den inte hör till
området.
:::
:::
:::

## System av olikheter

Ofta ska flera olikheter gälla samtidigt. De bildar då ett **system av
olikheter**, och området som beskrivs är den del av koordinatsystemet där
**alla** olikheterna gäller. Det är området där alla de skuggade halvplanen
överlappar varandra.

Gränslinjerna möts i områdets **hörnpunkter**. En hörnpunkt är alltså en
skärningspunkt mellan två gränslinjer, och den kan beräknas med ett
ekvationssystem. Men alla skärningspunkter är inte hörnpunkter. En hörnpunkt
måste uppfylla **alla** olikheterna, annars ligger den utanför området.

I praktiska problem står $x$ och $y$ ofta för antal, och de kan inte vara
negativa. Därför finns nästan alltid villkoren $x \geq 0$ och $y \geq 0$ med. Tillsammans
betyder de att området ligger i första kvadranten, alltså till höger om
*y*-axeln och ovanför *x*-axeln.

::: exempel "Exempel 3 — Område och hörnpunkter (Mellan)"
hjälpmedel: utan
**Ett område beskrivs av olikheterna $x \geq 0$, $y \geq 0$, $x + 2y \leq 8$ och $3x + y \leq 9$.<br>a) Rita området.&emsp;&emsp;b) Bestäm områdets hörnpunkter.**

::: handskrift
typ: optsystem
:::

::: textlosning
**a)** Alla olikheterna har tecknet $\leq$ eller $\geq$, så alla
gränslinjer ritas heldragna.

Linjen $x + 2y = 8$ ritar vi genom dess skärningspunkter med axlarna.
$x = 0$ ger $2y = 8$, alltså $y = 4$. $y = 0$ ger $x = 8$. Linjen går genom
$(0, 4)$ och $(8, 0)$.

Linjen $3x + y = 9$: $x = 0$ ger $y = 9$, och $y = 0$ ger $3x = 9$, alltså
$x = 3$. Linjen går genom $(0, 9)$ och $(3, 0)$.

Testpunkten $(0, 0)$ uppfyller båda olikheterna, eftersom $0 \leq 8$ och
$0 \leq 9$. Området ligger alltså på origos sida om båda linjerna, och
villkoren $x \geq 0$ och $y \geq 0$ begränsar det till första kvadranten.

::: figur
<svg class="dia-bred" viewBox="-41 -277 289 302" width="392" height="410" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="Linjerna x plus 2y lika med 8 och 3x plus y lika med 9 i första kvadranten. Det skuggade området har hörnen 0 komma 0, 3 komma 0, 2 komma 3 och 0 komma 4."><line x1="27" y1="10.8" x2="27" y2="-253.8" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="54" y1="10.8" x2="54" y2="-253.8" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="81" y1="10.8" x2="81" y2="-253.8" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="108" y1="10.8" x2="108" y2="-253.8" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="135" y1="10.8" x2="135" y2="-253.8" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="162" y1="10.8" x2="162" y2="-253.8" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="189" y1="10.8" x2="189" y2="-253.8" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="216" y1="10.8" x2="216" y2="-253.8" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="-10.8" y1="-27" x2="226.8" y2="-27" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="-10.8" y1="-54" x2="226.8" y2="-54" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="-10.8" y1="-81" x2="226.8" y2="-81" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="-10.8" y1="-108" x2="226.8" y2="-108" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="-10.8" y1="-135" x2="226.8" y2="-135" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="-10.8" y1="-162" x2="226.8" y2="-162" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="-10.8" y1="-189" x2="226.8" y2="-189" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="-10.8" y1="-216" x2="226.8" y2="-216" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="-10.8" y1="-243" x2="226.8" y2="-243" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><polygon points="0,0 81,0 54,-81 0,-108" fill="rgba(37,99,201,0.16)" stroke="none"/><line x1="-10.8" y1="0" x2="236.8" y2="0" stroke="#1f2530" stroke-width="1.6"/><polygon points="244.8,0 234.8,-4.5 234.8,4.5" fill="#1f2530"/><line x1="0" y1="10.8" x2="0" y2="-261.8" stroke="#1f2530" stroke-width="1.6"/><polygon points="0,-269.8 -4.5,-259.8 4.5,-259.8" fill="#1f2530"/><text x="242.8" y="18" font-size="14" text-anchor="end" fill="#1f2530"><tspan font-style="italic">x</tspan></text><text x="9" y="-262.7" font-size="14" text-anchor="start" fill="#1f2530"><tspan font-style="italic">y</tspan></text><line x1="27" y1="-3.5" x2="27" y2="3.5" stroke="#1f2530" stroke-width="1.2"/><text x="27" y="17" font-size="13" text-anchor="middle" fill="#1f2530">1</text><line x1="54" y1="-3.5" x2="54" y2="3.5" stroke="#1f2530" stroke-width="1.2"/><text x="54" y="17" font-size="13" text-anchor="middle" fill="#1f2530">2</text><line x1="81" y1="-3.5" x2="81" y2="3.5" stroke="#1f2530" stroke-width="1.2"/><line x1="108" y1="-3.5" x2="108" y2="3.5" stroke="#1f2530" stroke-width="1.2"/><text x="108" y="17" font-size="13" text-anchor="middle" fill="#1f2530">4</text><line x1="135" y1="-3.5" x2="135" y2="3.5" stroke="#1f2530" stroke-width="1.2"/><text x="135" y="17" font-size="13" text-anchor="middle" fill="#1f2530">5</text><line x1="162" y1="-3.5" x2="162" y2="3.5" stroke="#1f2530" stroke-width="1.2"/><text x="162" y="17" font-size="13" text-anchor="middle" fill="#1f2530">6</text><line x1="189" y1="-3.5" x2="189" y2="3.5" stroke="#1f2530" stroke-width="1.2"/><text x="189" y="17" font-size="13" text-anchor="middle" fill="#1f2530">7</text><line x1="216" y1="-3.5" x2="216" y2="3.5" stroke="#1f2530" stroke-width="1.2"/><text x="216" y="17" font-size="13" text-anchor="middle" fill="#1f2530">8</text><line x1="-3.5" y1="-27" x2="3.5" y2="-27" stroke="#1f2530" stroke-width="1.2"/><text x="-7" y="-22.4" font-size="13" text-anchor="end" fill="#1f2530">1</text><line x1="-3.5" y1="-54" x2="3.5" y2="-54" stroke="#1f2530" stroke-width="1.2"/><text x="-7" y="-49.4" font-size="13" text-anchor="end" fill="#1f2530">2</text><line x1="-3.5" y1="-81" x2="3.5" y2="-81" stroke="#1f2530" stroke-width="1.2"/><text x="-7" y="-76.4" font-size="13" text-anchor="end" fill="#1f2530">3</text><line x1="-3.5" y1="-108" x2="3.5" y2="-108" stroke="#1f2530" stroke-width="1.2"/><line x1="-3.5" y1="-135" x2="3.5" y2="-135" stroke="#1f2530" stroke-width="1.2"/><text x="-7" y="-130.4" font-size="13" text-anchor="end" fill="#1f2530">5</text><line x1="-3.5" y1="-162" x2="3.5" y2="-162" stroke="#1f2530" stroke-width="1.2"/><text x="-7" y="-157.4" font-size="13" text-anchor="end" fill="#1f2530">6</text><line x1="-3.5" y1="-189" x2="3.5" y2="-189" stroke="#1f2530" stroke-width="1.2"/><text x="-7" y="-184.4" font-size="13" text-anchor="end" fill="#1f2530">7</text><line x1="-3.5" y1="-216" x2="3.5" y2="-216" stroke="#1f2530" stroke-width="1.2"/><text x="-7" y="-211.4" font-size="13" text-anchor="end" fill="#1f2530">8</text><line x1="-3.5" y1="-243" x2="3.5" y2="-243" stroke="#1f2530" stroke-width="1.2"/><text x="-7" y="-238.4" font-size="13" text-anchor="end" fill="#1f2530">9</text><line x1="-7" y1="-111.5" x2="226.8" y2="5.4" stroke="#2563c9" stroke-width="2"/><text x="126.2" y="-54" font-size="13" text-anchor="start" fill="#2563c9"><tspan font-style="italic">x</tspan> + 2<tspan font-style="italic">y</tspan> = 8</text><line x1="-7" y1="-264.3" x2="84.5" y2="10.8" stroke="#4a7d3a" stroke-width="2"/><text x="35.1" y="-162" font-size="13" text-anchor="start" fill="#4a7d3a">3<tspan font-style="italic">x</tspan> + <tspan font-style="italic">y</tspan> = 9</text><circle cx="0" cy="0" r="3.8" fill="#c8324a"/><text x="-7" y="16" font-size="13" text-anchor="end" fill="#c8324a">(0, 0)</text><circle cx="81" cy="0" r="3.8" fill="#c8324a"/><text x="88" y="-7" font-size="13" text-anchor="start" fill="#c8324a">(3, 0)</text><circle cx="54" cy="-81" r="3.8" fill="#c8324a"/><text x="61" y="-88" font-size="13" text-anchor="start" fill="#c8324a">(2, 3)</text><circle cx="0" cy="-108" r="3.8" fill="#c8324a"/><text x="-9" y="-103.4" font-size="13" text-anchor="end" fill="#c8324a">(0, 4)</text></svg>
<svg class="dia-smal" style="max-width:293px;width:100%;height:auto;display:none" viewBox="-45 -231 234 258" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="Linjerna x plus 2y lika med 8 och 3x plus y lika med 9 i första kvadranten. Det skuggade området har hörnen 0 komma 0, 3 komma 0, 2 komma 3 och 0 komma 4."><line x1="20" y1="8.8" x2="20" y2="-206.8" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="40" y1="8.8" x2="40" y2="-206.8" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="60" y1="8.8" x2="60" y2="-206.8" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="80" y1="8.8" x2="80" y2="-206.8" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="100" y1="8.8" x2="100" y2="-206.8" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="120" y1="8.8" x2="120" y2="-206.8" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="140" y1="8.8" x2="140" y2="-206.8" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="160" y1="8.8" x2="160" y2="-206.8" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="-8" y1="-22" x2="168" y2="-22" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="-8" y1="-44" x2="168" y2="-44" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="-8" y1="-66" x2="168" y2="-66" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="-8" y1="-88" x2="168" y2="-88" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="-8" y1="-110" x2="168" y2="-110" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="-8" y1="-132" x2="168" y2="-132" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="-8" y1="-154" x2="168" y2="-154" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="-8" y1="-176" x2="168" y2="-176" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="-8" y1="-198" x2="168" y2="-198" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><polygon points="0,0 60,0 40,-66 0,-88" fill="rgba(37,99,201,0.16)" stroke="none"/><line x1="-8" y1="0" x2="178" y2="0" stroke="#1f2530" stroke-width="1.6"/><polygon points="186,0 176,-4.5 176,4.5" fill="#1f2530"/><line x1="0" y1="8.8" x2="0" y2="-214.8" stroke="#1f2530" stroke-width="1.6"/><polygon points="0,-222.8 -4.5,-212.8 4.5,-212.8" fill="#1f2530"/><text x="184" y="20" font-size="16" text-anchor="end" fill="#1f2530"><tspan font-style="italic">x</tspan></text><text x="9" y="-214.5" font-size="16" text-anchor="start" fill="#1f2530"><tspan font-style="italic">y</tspan></text><line x1="20" y1="-3.5" x2="20" y2="3.5" stroke="#1f2530" stroke-width="1.2"/><line x1="40" y1="-3.5" x2="40" y2="3.5" stroke="#1f2530" stroke-width="1.2"/><text x="40" y="19" font-size="15" text-anchor="middle" fill="#1f2530">2</text><line x1="60" y1="-3.5" x2="60" y2="3.5" stroke="#1f2530" stroke-width="1.2"/><line x1="80" y1="-3.5" x2="80" y2="3.5" stroke="#1f2530" stroke-width="1.2"/><text x="80" y="19" font-size="15" text-anchor="middle" fill="#1f2530">4</text><line x1="100" y1="-3.5" x2="100" y2="3.5" stroke="#1f2530" stroke-width="1.2"/><line x1="120" y1="-3.5" x2="120" y2="3.5" stroke="#1f2530" stroke-width="1.2"/><text x="120" y="19" font-size="15" text-anchor="middle" fill="#1f2530">6</text><line x1="140" y1="-3.5" x2="140" y2="3.5" stroke="#1f2530" stroke-width="1.2"/><line x1="160" y1="-3.5" x2="160" y2="3.5" stroke="#1f2530" stroke-width="1.2"/><text x="160" y="19" font-size="15" text-anchor="middle" fill="#1f2530">8</text><line x1="-3.5" y1="-22" x2="3.5" y2="-22" stroke="#1f2530" stroke-width="1.2"/><text x="-7" y="-16.7" font-size="15" text-anchor="end" fill="#1f2530">1</text><line x1="-3.5" y1="-44" x2="3.5" y2="-44" stroke="#1f2530" stroke-width="1.2"/><text x="-7" y="-38.7" font-size="15" text-anchor="end" fill="#1f2530">2</text><line x1="-3.5" y1="-66" x2="3.5" y2="-66" stroke="#1f2530" stroke-width="1.2"/><text x="-7" y="-60.7" font-size="15" text-anchor="end" fill="#1f2530">3</text><line x1="-3.5" y1="-88" x2="3.5" y2="-88" stroke="#1f2530" stroke-width="1.2"/><line x1="-3.5" y1="-110" x2="3.5" y2="-110" stroke="#1f2530" stroke-width="1.2"/><text x="-7" y="-104.7" font-size="15" text-anchor="end" fill="#1f2530">5</text><line x1="-3.5" y1="-132" x2="3.5" y2="-132" stroke="#1f2530" stroke-width="1.2"/><text x="-7" y="-126.7" font-size="15" text-anchor="end" fill="#1f2530">6</text><line x1="-3.5" y1="-154" x2="3.5" y2="-154" stroke="#1f2530" stroke-width="1.2"/><text x="-7" y="-148.7" font-size="15" text-anchor="end" fill="#1f2530">7</text><line x1="-3.5" y1="-176" x2="3.5" y2="-176" stroke="#1f2530" stroke-width="1.2"/><text x="-7" y="-170.7" font-size="15" text-anchor="end" fill="#1f2530">8</text><line x1="-3.5" y1="-198" x2="3.5" y2="-198" stroke="#1f2530" stroke-width="1.2"/><text x="-7" y="-192.7" font-size="15" text-anchor="end" fill="#1f2530">9</text><line x1="-7" y1="-91.8" x2="168" y2="4.4" stroke="#2563c9" stroke-width="2"/><text x="94" y="-44" font-size="15" text-anchor="start" fill="#2563c9"><tspan font-style="italic">x</tspan> + 2<tspan font-style="italic">y</tspan> = 8</text><line x1="-7" y1="-221.3" x2="62.6" y2="8.8" stroke="#4a7d3a" stroke-width="2"/><text x="26" y="-132" font-size="15" text-anchor="start" fill="#4a7d3a">3<tspan font-style="italic">x</tspan> + <tspan font-style="italic">y</tspan> = 9</text><circle cx="0" cy="0" r="3.8" fill="#c8324a"/><text x="-7" y="18" font-size="15" text-anchor="end" fill="#c8324a">(0, 0)</text><circle cx="60" cy="0" r="3.8" fill="#c8324a"/><text x="67" y="-7" font-size="15" text-anchor="start" fill="#c8324a">(3, 0)</text><circle cx="40" cy="-66" r="3.8" fill="#c8324a"/><text x="47" y="-73" font-size="15" text-anchor="start" fill="#c8324a">(2, 3)</text><circle cx="0" cy="-88" r="3.8" fill="#c8324a"/><text x="-9" y="-82.7" font-size="15" text-anchor="end" fill="#c8324a">(0, 4)</text></svg>

Området där alla fyra olikheterna gäller, med hörnpunkterna markerade.
:::

**b)** Tre hörnpunkter ligger på axlarna och kan läsas av direkt: $(0, 0)$,
$(3, 0)$ där linjen $3x + y = 9$ skär *x*-axeln, och $(0, 4)$ där linjen
$x + 2y = 8$ skär *y*-axeln.

Den fjärde hörnpunkten är skärningspunkten mellan de två sneda linjerna.
Vi löser ekvationssystemet med additionsmetoden.

$$
\begin{cases}
x + 2y = 8 \\
3x + y = 9
\end{cases}
$$

Vi multiplicerar den första ekvationen med $-3$, så att den får termen
$-3x$, och skriver upp systemet igen.

$$
\begin{cases}
-3x - 6y = -24 \\
3x + y = 9
\end{cases}
$$

Nu adderar vi ekvationerna ledvis, så att $x$-termerna tar ut varandra.

$$
\begin{aligned}
-5y &= -15 \\
y &= 3
\end{aligned}
$$

Vi sätter in $y = 3$ i den första ekvationen, $x + 2y = 8$:
$x + 2 \cdot 3 = 8$, som ger $x = 8 - 6 = 2$. Den fjärde hörnpunkten är
$(2, 3)$.

Gränslinjerna skär varandra även i till exempel $(8, 0)$ och $(0, 9)$. De
är inga hörnpunkter, eftersom $3 \cdot 8 + 0 = 24$ är större än 9 och
$0 + 2 \cdot 9 = 18$ är större än 8.

**Svar:** $(0, 0)$, $(3, 0)$, $(2, 3)$ och $(0, 4)$
:::
:::

::: tips "Rita området i GeoGebra"
Skriv in olikheten utan mellanslag, till exempel `x+2y<6`, så skuggar
GeoGebra området och ritar linjen streckad eller heldragen. Ett mellanslag
kan tolkas som ett gångertecken, och då svarar GeoGebra att inmatningen är
fel. Tecknet $\leq$ skrivs `<=` och $\geq$ skrivs `>=`.

Flera olikheter som ska gälla samtidigt skrivs på samma rad med `&&`
emellan, till exempel `x>=0&&y>=0`. Då skuggas bara den del där alla
gäller, men gränslinjerna ritas i hela sin längd.
:::

Ibland är det tvärtom: området är givet i en figur, och vi ska skriva de
olikheter som beskriver det. Då bestämmer vi först ekvationen för varje
gränslinje. Sedan avgör vi på vilken sida av linjen området ligger, och om
linjen är streckad eller heldragen.

::: exempel "Exempel 4 — Bestäm olikheterna till ett område (Mellan)"
hjälpmedel: utan
**Det skuggade området i figuren begränsas av tre linjer. Bestäm de olikheter som beskriver området.**

::: figur
<svg class="dia-bred" viewBox="-45 -186 258 257" width="350" height="349" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="Ett skuggat triangulärt område som begränsas av en heldragen lodrät linje genom 1 på x-axeln, en heldragen vågrät linje genom 4 på y-axeln och en streckad lutande linje genom minus 1 på y-axeln."><line x1="-30" y1="60" x2="-30" y2="-162" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="30" y1="60" x2="30" y2="-162" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="60" y1="60" x2="60" y2="-162" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="90" y1="60" x2="90" y2="-162" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="120" y1="60" x2="120" y2="-162" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="150" y1="60" x2="150" y2="-162" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="180" y1="60" x2="180" y2="-162" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="-30" y1="60" x2="192" y2="60" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="-30" y1="30" x2="192" y2="30" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="-30" y1="-30" x2="192" y2="-30" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="-30" y1="-60" x2="192" y2="-60" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="-30" y1="-90" x2="192" y2="-90" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="-30" y1="-120" x2="192" y2="-120" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="-30" y1="-150" x2="192" y2="-150" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><polygon points="30,0 150,-120 30,-120" fill="rgba(37,99,201,0.16)" stroke="none"/><line x1="-30" y1="0" x2="202" y2="0" stroke="#1f2530" stroke-width="1.6"/><polygon points="210,0 200,-4.5 200,4.5" fill="#1f2530"/><line x1="0" y1="60" x2="0" y2="-170" stroke="#1f2530" stroke-width="1.6"/><polygon points="0,-178 -4.5,-168 4.5,-168" fill="#1f2530"/><text x="208" y="18" font-size="14" text-anchor="end" fill="#1f2530"><tspan font-style="italic">x</tspan></text><text x="9" y="-170.8" font-size="14" text-anchor="start" fill="#1f2530"><tspan font-style="italic">y</tspan></text><line x1="-30" y1="-3.5" x2="-30" y2="3.5" stroke="#1f2530" stroke-width="1.2"/><text x="-30" y="17" font-size="13" text-anchor="middle" fill="#1f2530">−1</text><line x1="30" y1="-3.5" x2="30" y2="3.5" stroke="#1f2530" stroke-width="1.2"/><line x1="60" y1="-3.5" x2="60" y2="3.5" stroke="#1f2530" stroke-width="1.2"/><text x="60" y="17" font-size="13" text-anchor="middle" fill="#1f2530">2</text><line x1="90" y1="-3.5" x2="90" y2="3.5" stroke="#1f2530" stroke-width="1.2"/><text x="90" y="17" font-size="13" text-anchor="middle" fill="#1f2530">3</text><line x1="120" y1="-3.5" x2="120" y2="3.5" stroke="#1f2530" stroke-width="1.2"/><text x="120" y="17" font-size="13" text-anchor="middle" fill="#1f2530">4</text><line x1="150" y1="-3.5" x2="150" y2="3.5" stroke="#1f2530" stroke-width="1.2"/><text x="150" y="17" font-size="13" text-anchor="middle" fill="#1f2530">5</text><line x1="180" y1="-3.5" x2="180" y2="3.5" stroke="#1f2530" stroke-width="1.2"/><text x="180" y="17" font-size="13" text-anchor="middle" fill="#1f2530">6</text><line x1="-3.5" y1="60" x2="3.5" y2="60" stroke="#1f2530" stroke-width="1.2"/><text x="-7" y="64.6" font-size="13" text-anchor="end" fill="#1f2530">−2</text><line x1="-3.5" y1="30" x2="3.5" y2="30" stroke="#1f2530" stroke-width="1.2"/><line x1="-3.5" y1="-30" x2="3.5" y2="-30" stroke="#1f2530" stroke-width="1.2"/><text x="-7" y="-25.4" font-size="13" text-anchor="end" fill="#1f2530">1</text><line x1="-3.5" y1="-60" x2="3.5" y2="-60" stroke="#1f2530" stroke-width="1.2"/><text x="-7" y="-55.4" font-size="13" text-anchor="end" fill="#1f2530">2</text><line x1="-3.5" y1="-90" x2="3.5" y2="-90" stroke="#1f2530" stroke-width="1.2"/><text x="-7" y="-85.4" font-size="13" text-anchor="end" fill="#1f2530">3</text><line x1="-3.5" y1="-120" x2="3.5" y2="-120" stroke="#1f2530" stroke-width="1.2"/><line x1="-3.5" y1="-150" x2="3.5" y2="-150" stroke="#1f2530" stroke-width="1.2"/><text x="-7" y="-145.4" font-size="13" text-anchor="end" fill="#1f2530">5</text><line x1="30" y1="48" x2="30" y2="-162" stroke="#1f2530" stroke-width="2"/><line x1="-42" y1="-120" x2="192" y2="-120" stroke="#1f2530" stroke-width="2"/><line x1="-27" y1="57" x2="183" y2="-153" stroke="#1f2530" stroke-width="2" stroke-dasharray="6 4"/><text x="36" y="17" font-size="13" text-anchor="start" fill="#1f2530">1</text><text x="7" y="42" font-size="13" text-anchor="start" fill="#1f2530">−1</text><text x="-7" y="-125" font-size="13" text-anchor="end" fill="#1f2530">4</text></svg>
<svg class="dia-smal" style="max-width:265px;width:100%;height:auto;display:none" viewBox="-37 -153 212 213" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="Ett skuggat triangulärt område som begränsas av en heldragen lodrät linje genom 1 på x-axeln, en heldragen vågrät linje genom 4 på y-axeln och en streckad lutande linje genom minus 1 på y-axeln."><line x1="-24" y1="48" x2="-24" y2="-129.6" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="24" y1="48" x2="24" y2="-129.6" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="48" y1="48" x2="48" y2="-129.6" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="72" y1="48" x2="72" y2="-129.6" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="96" y1="48" x2="96" y2="-129.6" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="120" y1="48" x2="120" y2="-129.6" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="144" y1="48" x2="144" y2="-129.6" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="-24" y1="48" x2="153.6" y2="48" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="-24" y1="24" x2="153.6" y2="24" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="-24" y1="-24" x2="153.6" y2="-24" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="-24" y1="-48" x2="153.6" y2="-48" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="-24" y1="-72" x2="153.6" y2="-72" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="-24" y1="-96" x2="153.6" y2="-96" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="-24" y1="-120" x2="153.6" y2="-120" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><polygon points="24,0 120,-96 24,-96" fill="rgba(37,99,201,0.16)" stroke="none"/><line x1="-24" y1="0" x2="163.6" y2="0" stroke="#1f2530" stroke-width="1.6"/><polygon points="171.6,0 161.6,-4.5 161.6,4.5" fill="#1f2530"/><line x1="0" y1="48" x2="0" y2="-137.6" stroke="#1f2530" stroke-width="1.6"/><polygon points="0,-145.6 -4.5,-135.6 4.5,-135.6" fill="#1f2530"/><text x="169.6" y="19" font-size="15" text-anchor="end" fill="#1f2530"><tspan font-style="italic">x</tspan></text><text x="9" y="-137.9" font-size="15" text-anchor="start" fill="#1f2530"><tspan font-style="italic">y</tspan></text><line x1="-24" y1="-3.5" x2="-24" y2="3.5" stroke="#1f2530" stroke-width="1.2"/><text x="-24" y="18" font-size="14" text-anchor="middle" fill="#1f2530">−1</text><line x1="24" y1="-3.5" x2="24" y2="3.5" stroke="#1f2530" stroke-width="1.2"/><line x1="48" y1="-3.5" x2="48" y2="3.5" stroke="#1f2530" stroke-width="1.2"/><text x="48" y="18" font-size="14" text-anchor="middle" fill="#1f2530">2</text><line x1="72" y1="-3.5" x2="72" y2="3.5" stroke="#1f2530" stroke-width="1.2"/><text x="72" y="18" font-size="14" text-anchor="middle" fill="#1f2530">3</text><line x1="96" y1="-3.5" x2="96" y2="3.5" stroke="#1f2530" stroke-width="1.2"/><text x="96" y="18" font-size="14" text-anchor="middle" fill="#1f2530">4</text><line x1="120" y1="-3.5" x2="120" y2="3.5" stroke="#1f2530" stroke-width="1.2"/><text x="120" y="18" font-size="14" text-anchor="middle" fill="#1f2530">5</text><line x1="144" y1="-3.5" x2="144" y2="3.5" stroke="#1f2530" stroke-width="1.2"/><text x="144" y="18" font-size="14" text-anchor="middle" fill="#1f2530">6</text><line x1="-3.5" y1="48" x2="3.5" y2="48" stroke="#1f2530" stroke-width="1.2"/><text x="-7" y="52.9" font-size="14" text-anchor="end" fill="#1f2530">−2</text><line x1="-3.5" y1="24" x2="3.5" y2="24" stroke="#1f2530" stroke-width="1.2"/><line x1="-3.5" y1="-24" x2="3.5" y2="-24" stroke="#1f2530" stroke-width="1.2"/><text x="-7" y="-19.1" font-size="14" text-anchor="end" fill="#1f2530">1</text><line x1="-3.5" y1="-48" x2="3.5" y2="-48" stroke="#1f2530" stroke-width="1.2"/><text x="-7" y="-43.1" font-size="14" text-anchor="end" fill="#1f2530">2</text><line x1="-3.5" y1="-72" x2="3.5" y2="-72" stroke="#1f2530" stroke-width="1.2"/><text x="-7" y="-67.1" font-size="14" text-anchor="end" fill="#1f2530">3</text><line x1="-3.5" y1="-96" x2="3.5" y2="-96" stroke="#1f2530" stroke-width="1.2"/><line x1="-3.5" y1="-120" x2="3.5" y2="-120" stroke="#1f2530" stroke-width="1.2"/><text x="-7" y="-115.1" font-size="14" text-anchor="end" fill="#1f2530">5</text><line x1="24" y1="38.4" x2="24" y2="-129.6" stroke="#1f2530" stroke-width="2"/><line x1="-33.6" y1="-96" x2="153.6" y2="-96" stroke="#1f2530" stroke-width="2"/><line x1="-21.6" y1="45.6" x2="146.4" y2="-122.4" stroke="#1f2530" stroke-width="2" stroke-dasharray="6 4"/><text x="30" y="17" font-size="14" text-anchor="start" fill="#1f2530">1</text><text x="7" y="36" font-size="14" text-anchor="start" fill="#1f2530">−1</text><text x="-7" y="-101" font-size="14" text-anchor="end" fill="#1f2530">4</text></svg>
:::

::: handskrift
typ: optbestamolikheter
:::

::: textlosning
**Den lodräta linjen** går genom $x = 1$ på *x*-axeln, så dess ekvation är
$x = 1$. Den är heldragen och området ligger till höger om den. Det ger
$x \geq 1$.

**Den vågräta linjen** går genom 4 på *y*-axeln, så dess ekvation är
$y = 4$. Den är heldragen och området ligger under den. Det ger $y \leq 4$.

**Den sneda linjen** skär *y*-axeln i $-1$, så $m = -1$. Går vi ett steg åt
höger längs linjen går vi ett steg uppåt, så $k = 1$. Linjens ekvation är
$y = x - 1$. Den är streckad och området ligger ovanför den. Det ger
$y > x - 1$.

Vi kontrollerar med punkten $(2, 2)$, som ligger inne i området:
$2 \geq 1$, $2 \leq 4$ och $2 > 2 - 1$. Alla tre stämmer.

**Svar:**
$\begin{cases} x \geq 1 \\ y \leq 4 \\ y > x - 1 \end{cases}$
:::
:::

::: sammanfattning "Sammanfattning"

::: sampunkt "Räta linjer"
- $y = kx + m$: lutning $k$, skärning $m$ med *y*-axeln.
- $ax + by = c$ skrivs om genom att $y$ löses ut.
- Vågrät linje $y = b$, lodrät linje $x = a$.
- Skärningspunkten är lösningen till **ekvationssystemet**.
:::

::: sampunkt "Halvplan"
- En linje delar koordinatsystemet i två **halvplan**.
- $y > kx + m$: **ovanför** linjen. $y < kx + m$: **under** linjen.
- $x > a$: **till höger om** linjen $x = a$.

::: figur
<svg viewBox="0 0 190 106" width="260" height="145" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="En streckad linje y = kx + m delar koordinatsystemet i två halvplan. Halvplanet ovanför linjen är skuggat och betyder y större än kx + m. Under linjen gäller y mindre än kx + m."><polygon points="8,86 176,14 176,6 8,6" fill="#2563c9" fill-opacity="0.16"/><line x1="8" y1="90" x2="178" y2="90" stroke="#1f2530" stroke-width="1.4"/><polygon points="186,90 178,93.6 178,86.4" fill="#1f2530"/><line x1="22" y1="102" x2="22" y2="12" stroke="#1f2530" stroke-width="1.4"/><polygon points="22,4 25.6,12 18.4,12" fill="#1f2530"/><text x="180" y="104" text-anchor="middle" font-size="14" fill="#1f2530"><tspan font-style="italic">x</tspan></text><text x="15" y="14" text-anchor="end" font-size="14" fill="#1f2530"><tspan font-style="italic">y</tspan></text><line x1="8" y1="86" x2="176" y2="14" stroke="#2563c9" stroke-width="2" stroke-dasharray="6 4"/><text x="32" y="28" text-anchor="start" font-size="14" fill="#1f2530"><tspan font-style="italic">y</tspan> &gt; <tspan font-style="italic">kx</tspan> + <tspan font-style="italic">m</tspan></text><text x="100" y="76" text-anchor="start" font-size="14" fill="#1f2530"><tspan font-style="italic">y</tspan> &lt; <tspan font-style="italic">kx</tspan> + <tspan font-style="italic">m</tspan></text></svg>
:::
:::

::: sampunkt "Streckad eller heldragen"
- $<$ och $>$: linjen hör inte till området, **streckad**.
- $\leq$ och $\geq$: linjen hör till området, **heldragen**.
- **Testpunkt**, oftast $(0, 0)$, avgör vilken sida som skuggas.
- Division med ett **negativt** tal: vänd olikhetstecknet.
:::

::: sampunkt "System av olikheter"
- Området där **alla** olikheter gäller samtidigt.
- $x \geq 0$ och $y \geq 0$: första kvadranten.
- **Hörnpunkter**: skärningspunkter mellan gränslinjer som uppfyller alla
  olikheter. Beräknas med ekvationssystem.
:::
:::
