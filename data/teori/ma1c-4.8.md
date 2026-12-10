---
id: ma1c-4.8
title: Funktion och funktionsvärde
course: Matematik nivå 1c
chapter: Räta linjer och funktioner
chapterNumber: 4
section: '4.8'
---

# Funktion och funktionsvärde

Ett samband mellan två variabler, till exempel $x$ och $y$, där varje tillåtet
*x*-värde ger *exakt ett* *y*-värde kallas **funktion**. På grafen syns det
så här: var vi än håller en penna lodrätt över grafen skär pennan grafen
**högst en gång**. Skär pennan grafen på två ställen hör två *y*-värden till
samma *x*-värde, och då är sambandet ingen funktion.

I simuleringen nedan håller du pennan själv. Dra den i sidled över de två
graferna och avgör vilken av dem som är en funktion.

::: minisim
typ: pennprovet
:::

I sambandet $y = 2x + 3$ säger vi att "$y$ är en funktion av $x$".

Vad $y$ har för värde beror på vad $x$ har för värde. Därför kallas $y$
den **beroende variabeln**. På motsvarande sätt kallas $x$ för den
**oberoende variabeln**. Det värde som funktionen $y$ får kallas
**funktionsvärde**.

För att förtydliga att vi har en funktion och för att visa vilken variabel
den beror på används ett annat skrivsätt. Istället för $y$ skriver vi
$f(x)$, där $f$ är namnet på funktionen och $x$ står för vilken variabel
den beror på. Alltså gäller $y = f(x)$. $f(x)$ utläses "$f$ av $x$".

Om vi vill skriva sambandet $y = 2x + 3$ som en funktion skriver vi alltså

$$
f(x) = 2x + 3
$$

Om vi skulle rita grafen till $f(x) = 2x + 3$ skulle det bli en rät linje
(jämför med $y = kx + m$). Detta kallas därför en **linjär funktion**.

Om vi vill ta reda på funktionsvärdet när $x = 5$ skriver vi $f(5)$ och
beräknar det genom att ersätta $x$ med 5 i vårt samband:

$$
f(5) = 2 \cdot 5 + 3 = 10 + 3 = 13
$$

Så $f(5) = 13$.

Funktionen brukar liknas vid en maskin eller en regel. Vi stoppar in ett
värde i maskinen/regeln och så ger det ett nytt värde. I funktionen ovan
stoppade vi in värdet 5 som bearbetades enligt "regeln" $2x + 3$ och vi
fick ut värdet 13.

::: figur
<svg viewBox="0 14 420 70" width="532" height="89" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="En funktionsmaskin: pilen in är märkt x lika med 5, maskinen innehåller regeln f av x lika med 2x plus 3, och pilen ut är märkt y lika med 13."><line x1="10" y1="48" x2="118" y2="48" stroke="#c8324a" stroke-width="2"/><polygon points="128,48 116,43 116,53" fill="#c8324a"/><text x="64" y="34" font-size="14" text-anchor="middle" fill="#1f2530"><tspan font-style="italic">x</tspan> = 5</text><rect x="132" y="18" width="156" height="60" rx="12" fill="#cfe3f2" stroke="#1f2530" stroke-width="1.6"/><text x="210" y="54" font-size="15" text-anchor="middle" fill="#1f2530"><tspan font-style="italic">f</tspan>(<tspan font-style="italic">x</tspan>) = 2<tspan font-style="italic">x</tspan> + 3</text><line x1="292" y1="48" x2="400" y2="48" stroke="#c8324a" stroke-width="2"/><polygon points="410,48 398,43 398,53" fill="#c8324a"/><text x="346" y="34" font-size="14" text-anchor="middle" fill="#1f2530"><tspan font-style="italic">y</tspan> = 13</text></svg>

Vi stoppar in den oberoende variabeln $x = 5$ i funktionsmaskinen
$f(x) = 2x + 3$ och får ut den beroende variabeln $y = 13$.
:::

Precis som att vi kan beteckna variabler med olika bokstäver, till exempel $x$,
$y$, $z$, …, så kan funktioner betecknas med olika bokstäver, vanligtvis
$f$, $g$, $h$, …

$f(x) = 2x + 3$ betyder alltså samma sak som $g(x) = 2x + 3$.

::: exempel "Exempel 1 — Beräkna funktionsvärden (Mellan)"
hjälpmedel: utan
**Låt $f(x) = 5x - 3$. Bestäm<br>a)&nbsp;$f(7)$&emsp;&emsp;b)&nbsp;$f(-2)$&emsp;&emsp;c)&nbsp;$f(3a)$&emsp;&emsp;d)&nbsp;$f(x + 2)$&emsp;&emsp;e)&nbsp;$f(7) - f(6)$<br>f)&nbsp;Lös $f(x) = 7$&emsp;&emsp;g)&nbsp;Lös $3 \cdot f(x) = 36$**

::: handskrift
typ: funktionsvarde
:::

::: textlosning
**a)** För att beräkna $f(7)$ ersätter vi alla $x$ med 7 i funktionen
$f(x) = 5x - 3$:

$$
f(7) = 5 \cdot 7 - 3 = 35 - 3 = 32
$$

**Svar:** 32

**b)** Vi gör på motsvarande sätt som i a-uppgiften:

$$
f(-2) = 5 \cdot (-2) - 3 = -10 - 3 = -13
$$

**Svar:** −13

**c)** Ibland kan vi sätta in variabler i vår funktion. Principen är dock
densamma. När vi beräknar $f(3a)$ byter vi ut alla $x$ mot $3a$ och
förenklar sedan som vanligt:

$$
f(3a) = 5 \cdot 3a - 3 = 15a - 3
$$

**Svar:** $15a - 3$

**d)** Det som står inom parentesen kan också vara ett uttryck med $x$ i.
Vi ersätter alla $x$ med hela uttrycket $x + 2$, inom parentes, och
multiplicerar sedan in 5 i parentesen:

$$
f(x + 2) = 5 \cdot (x + 2) - 3 = 5x + 10 - 3 = 5x + 7
$$

**Svar:** $5x + 7$

**e)** Ibland kan vi ha uttryck med flera funktioner. Då beräknar vi dem
var och en för sig för att sedan lägga ihop dem, eller så räknar vi ut dem
tillsammans på en gång.

**Metod 1: Var och en för sig**

$$
f(7) = 5 \cdot 7 - 3 = 35 - 3 = 32
$$

$$
f(6) = 5 \cdot 6 - 3 = 30 - 3 = 27
$$

$$
f(7) - f(6) = 32 - 27 = 5
$$

**Metod 2: Tillsammans på en gång**

$$
f(7) - f(6) = 5 \cdot 7 - 3 - (5 \cdot 6 - 3) = 35 - 3 - (30 - 3) = 32 - 27 = 5
$$

**Svar:** 5

**f)** Nu är det tvärtom: funktionsvärdet är känt och vi söker $x$.

$f(x) = 7$ säger att funktionsvärdet är 7. Funktionen säger att
$f(x) = 5x - 3$. Både 7 och $5x - 3$ är alltså samma sak som $f(x)$, så vi
kan byta ut $f(x)$ i $f(x) = 5x - 3$ mot 7. Då får vi en ekvation som vi
löser som vanligt:

$$
7 = 5x - 3
$$

Vi adderar 3 till båda led:

$$
10 = 5x
$$

Vi dividerar båda led med 5:

$$
2 = x
$$

**Svar:** $x = 2$

**g)** Här multipliceras hela funktionsvärdet med 3. Funktionen säger att
$f(x) = 5x - 3$, så i ekvationen kan vi byta ut $f(x)$ mot $5x - 3$. Det
är hela uttrycket $5x - 3$ som multipliceras med 3, och därför måste det
stå inom parentes:

$$
3(5x - 3) = 36
$$

Vi dividerar båda led med 3:

$$
5x - 3 = 12
$$

Vi adderar 3 till båda led:

$$
5x = 15
$$

Vi dividerar båda led med 5:

$$
x = 3
$$

**Svar:** $x = 3$
:::
:::

::: exempel "Exempel 2 — Är graferna funktioner? (Grund)"
hjälpmedel: utan
**Är $f(x)$ och $g(x)$, som är uppritade nedan, funktioner? Motivera ditt
svar.**

::: figur
<svg viewBox="-26 -20 293 203" width="398" height="276" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="Ett koordinatsystem med en liggande parabel f som öppnar sig åt höger och en lodrät blå linje g vid x lika med minus 2."><line x1="14.4" y1="0.0" x2="14.4" y2="172.8" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="38.4" y1="0.0" x2="38.4" y2="172.8" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="62.4" y1="0.0" x2="62.4" y2="172.8" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="86.4" y1="0.0" x2="86.4" y2="172.8" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="110.4" y1="0.0" x2="110.4" y2="172.8" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="134.4" y1="0.0" x2="134.4" y2="172.8" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="158.4" y1="0.0" x2="158.4" y2="172.8" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="182.4" y1="0.0" x2="182.4" y2="172.8" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="206.4" y1="0.0" x2="206.4" y2="172.8" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="230.4" y1="0.0" x2="230.4" y2="172.8" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0.0" y1="158.4" x2="244.8" y2="158.4" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0.0" y1="134.4" x2="244.8" y2="134.4" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0.0" y1="110.4" x2="244.8" y2="110.4" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0.0" y1="86.4" x2="244.8" y2="86.4" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0.0" y1="62.4" x2="244.8" y2="62.4" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0.0" y1="38.4" x2="244.8" y2="38.4" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0.0" y1="14.4" x2="244.8" y2="14.4" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0.0" y1="86.4" x2="252.8" y2="86.4" stroke="#1f2530" stroke-width="1.6"/><polygon points="260.8,86.4 250.8,81.9 250.8,90.9" fill="#1f2530"/><line x1="86.4" y1="172.8" x2="86.4" y2="-8.0" stroke="#1f2530" stroke-width="1.6"/><polygon points="86.4,-16.0 81.9,-6.0 90.9,-6.0" fill="#1f2530"/><text x="258.8" y="104.4" font-size="14" text-anchor="end" fill="#1f2530"><tspan font-style="italic">x</tspan></text><text x="95.4" y="-6.0" font-size="14" text-anchor="start" fill="#1f2530"><tspan font-style="italic">y</tspan></text><text x="14.4" y="102.4" font-size="12" text-anchor="middle" fill="#1f2530">−3</text><text x="38.4" y="102.4" font-size="12" text-anchor="middle" fill="#1f2530">−2</text><text x="62.4" y="102.4" font-size="12" text-anchor="middle" fill="#1f2530">−1</text><text x="110.4" y="102.4" font-size="12" text-anchor="middle" fill="#1f2530">1</text><text x="134.4" y="102.4" font-size="12" text-anchor="middle" fill="#1f2530">2</text><text x="158.4" y="102.4" font-size="12" text-anchor="middle" fill="#1f2530">3</text><text x="182.4" y="102.4" font-size="12" text-anchor="middle" fill="#1f2530">4</text><text x="206.4" y="102.4" font-size="12" text-anchor="middle" fill="#1f2530">5</text><text x="230.4" y="102.4" font-size="12" text-anchor="middle" fill="#1f2530">6</text><text x="80.4" y="162.4" font-size="12" text-anchor="end" fill="#1f2530">−3</text><text x="80.4" y="138.4" font-size="12" text-anchor="end" fill="#1f2530">−2</text><text x="80.4" y="114.4" font-size="12" text-anchor="end" fill="#1f2530">−1</text><text x="80.4" y="66.4" font-size="12" text-anchor="end" fill="#1f2530">1</text><text x="80.4" y="42.4" font-size="12" text-anchor="end" fill="#1f2530">2</text><text x="80.4" y="18.4" font-size="12" text-anchor="end" fill="#1f2530">3</text><path d="M172.8,144.0 L168.5,142.6 L164.4,141.1 L160.3,139.7 L156.4,138.2 L152.6,136.8 L148.8,135.4 L145.2,133.9 L141.7,132.5 L138.3,131.0 L135.0,129.6 L131.8,128.2 L128.7,126.7 L125.8,125.3 L122.9,123.8 L120.1,122.4 L117.5,121.0 L115.0,119.5 L112.5,118.1 L110.2,116.6 L108.0,115.2 L105.9,113.8 L103.9,112.3 L102.0,110.9 L100.2,109.4 L98.6,108.0 L97.0,106.6 L95.5,105.1 L94.2,103.7 L92.9,102.2 L91.8,100.8 L90.8,99.4 L89.9,97.9 L89.0,96.5 L88.3,95.0 L87.8,93.6 L87.3,92.2 L86.9,90.7 L86.6,89.3 L86.5,87.8 L86.4,86.4 L86.5,85.0 L86.6,83.5 L86.9,82.1 L87.3,80.6 L87.8,79.2 L88.3,77.8 L89.0,76.3 L89.9,74.9 L90.8,73.4 L91.8,72.0 L92.9,70.6 L94.2,69.1 L95.5,67.7 L97.0,66.2 L98.6,64.8 L100.2,63.4 L102.0,61.9 L103.9,60.5 L105.9,59.0 L108.0,57.6 L110.2,56.2 L112.5,54.7 L115.0,53.3 L117.5,51.8 L120.1,50.4 L122.9,49.0 L125.8,47.5 L128.7,46.1 L131.8,44.6 L135.0,43.2 L138.3,41.8 L141.7,40.3 L145.2,38.9 L148.8,37.4 L152.6,36.0 L156.4,34.6 L160.3,33.1 L164.4,31.7 L168.5,30.2 L172.8,28.8" fill="none" stroke="#c8324a" stroke-width="2"/><line x1="38.4" y1="168.0" x2="38.4" y2="4.8" stroke="#2563c9" stroke-width="2"/><text x="32.4" y="12.0" font-size="14" text-anchor="end" fill="#2563c9"><tspan font-style="italic">g</tspan></text><text x="211.2" y="14.4" font-size="14" text-anchor="start" fill="#c8324a"><tspan font-style="italic">f</tspan></text></svg>
:::

::: handskrift
typ: arfunktion
:::

::: textlosning
För att graferna ska vara funktioner ska varje giltigt *x*-värde ge *ett
enda* *y*-värde. Grafen till $g(x)$ har oändligt många *y*-värden för
$x = -2$ och är därför inte någon funktion.

Vi lägger en penna lodrätt över grafen till $f(x)$ …

::: figur
<svg viewBox="-26 -20 293 203" width="398" height="276" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="Samma grafer med en tjock lodrät penna lagd över: pennan skär den liggande parabeln två gånger — grafen är därför ingen funktion."><line x1="14.4" y1="0.0" x2="14.4" y2="172.8" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="38.4" y1="0.0" x2="38.4" y2="172.8" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="62.4" y1="0.0" x2="62.4" y2="172.8" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="86.4" y1="0.0" x2="86.4" y2="172.8" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="110.4" y1="0.0" x2="110.4" y2="172.8" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="134.4" y1="0.0" x2="134.4" y2="172.8" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="158.4" y1="0.0" x2="158.4" y2="172.8" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="182.4" y1="0.0" x2="182.4" y2="172.8" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="206.4" y1="0.0" x2="206.4" y2="172.8" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="230.4" y1="0.0" x2="230.4" y2="172.8" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0.0" y1="158.4" x2="244.8" y2="158.4" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0.0" y1="134.4" x2="244.8" y2="134.4" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0.0" y1="110.4" x2="244.8" y2="110.4" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0.0" y1="86.4" x2="244.8" y2="86.4" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0.0" y1="62.4" x2="244.8" y2="62.4" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0.0" y1="38.4" x2="244.8" y2="38.4" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0.0" y1="14.4" x2="244.8" y2="14.4" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0.0" y1="86.4" x2="252.8" y2="86.4" stroke="#1f2530" stroke-width="1.6"/><polygon points="260.8,86.4 250.8,81.9 250.8,90.9" fill="#1f2530"/><line x1="86.4" y1="172.8" x2="86.4" y2="-8.0" stroke="#1f2530" stroke-width="1.6"/><polygon points="86.4,-16.0 81.9,-6.0 90.9,-6.0" fill="#1f2530"/><text x="258.8" y="104.4" font-size="14" text-anchor="end" fill="#1f2530"><tspan font-style="italic">x</tspan></text><text x="95.4" y="-6.0" font-size="14" text-anchor="start" fill="#1f2530"><tspan font-style="italic">y</tspan></text><text x="14.4" y="102.4" font-size="12" text-anchor="middle" fill="#1f2530">−3</text><text x="38.4" y="102.4" font-size="12" text-anchor="middle" fill="#1f2530">−2</text><text x="62.4" y="102.4" font-size="12" text-anchor="middle" fill="#1f2530">−1</text><text x="110.4" y="102.4" font-size="12" text-anchor="middle" fill="#1f2530">1</text><text x="134.4" y="102.4" font-size="12" text-anchor="middle" fill="#1f2530">2</text><text x="158.4" y="102.4" font-size="12" text-anchor="middle" fill="#1f2530">3</text><text x="182.4" y="102.4" font-size="12" text-anchor="middle" fill="#1f2530">4</text><text x="206.4" y="102.4" font-size="12" text-anchor="middle" fill="#1f2530">5</text><text x="230.4" y="102.4" font-size="12" text-anchor="middle" fill="#1f2530">6</text><text x="80.4" y="162.4" font-size="12" text-anchor="end" fill="#1f2530">−3</text><text x="80.4" y="138.4" font-size="12" text-anchor="end" fill="#1f2530">−2</text><text x="80.4" y="114.4" font-size="12" text-anchor="end" fill="#1f2530">−1</text><text x="80.4" y="66.4" font-size="12" text-anchor="end" fill="#1f2530">1</text><text x="80.4" y="42.4" font-size="12" text-anchor="end" fill="#1f2530">2</text><text x="80.4" y="18.4" font-size="12" text-anchor="end" fill="#1f2530">3</text><path d="M172.8,144.0 L168.5,142.6 L164.4,141.1 L160.3,139.7 L156.4,138.2 L152.6,136.8 L148.8,135.4 L145.2,133.9 L141.7,132.5 L138.3,131.0 L135.0,129.6 L131.8,128.2 L128.7,126.7 L125.8,125.3 L122.9,123.8 L120.1,122.4 L117.5,121.0 L115.0,119.5 L112.5,118.1 L110.2,116.6 L108.0,115.2 L105.9,113.8 L103.9,112.3 L102.0,110.9 L100.2,109.4 L98.6,108.0 L97.0,106.6 L95.5,105.1 L94.2,103.7 L92.9,102.2 L91.8,100.8 L90.8,99.4 L89.9,97.9 L89.0,96.5 L88.3,95.0 L87.8,93.6 L87.3,92.2 L86.9,90.7 L86.6,89.3 L86.5,87.8 L86.4,86.4 L86.5,85.0 L86.6,83.5 L86.9,82.1 L87.3,80.6 L87.8,79.2 L88.3,77.8 L89.0,76.3 L89.9,74.9 L90.8,73.4 L91.8,72.0 L92.9,70.6 L94.2,69.1 L95.5,67.7 L97.0,66.2 L98.6,64.8 L100.2,63.4 L102.0,61.9 L103.9,60.5 L105.9,59.0 L108.0,57.6 L110.2,56.2 L112.5,54.7 L115.0,53.3 L117.5,51.8 L120.1,50.4 L122.9,49.0 L125.8,47.5 L128.7,46.1 L131.8,44.6 L135.0,43.2 L138.3,41.8 L141.7,40.3 L145.2,38.9 L148.8,37.4 L152.6,36.0 L156.4,34.6 L160.3,33.1 L164.4,31.7 L168.5,30.2 L172.8,28.8" fill="none" stroke="#c8324a" stroke-width="2"/><line x1="38.4" y1="168.0" x2="38.4" y2="4.8" stroke="#2563c9" stroke-width="2"/><text x="32.4" y="12.0" font-size="14" text-anchor="end" fill="#2563c9"><tspan font-style="italic">g</tspan></text><text x="211.2" y="14.4" font-size="14" text-anchor="start" fill="#c8324a"><tspan font-style="italic">f</tspan></text><line x1="146.4" y1="168.0" x2="146.4" y2="4.8" stroke="#1f2530" stroke-width="7"/></svg>
:::

… och ser att den skär grafen mer än en gång (två gånger). $f(x)$ är
alltså inte heller en funktion.

**Svar:** Nej, de är inte funktioner eftersom ett *x*-värde kan ge flera
*y*-värden.
:::
:::

::: exempel "Exempel 3 — Läs av funktionsvärden ur grafen (Grund)"
hjälpmedel: utan
**Grafen till funktionen $f$ är uppritad.**

::: figur
<svg viewBox="-26 -20 228 203" width="309" height="276" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="Grafen till funktionen f: en kurva som kommer nedifrån, når en topp vid y lika med 3 nära x lika med 0, vänder ner till en dal på minus 3 vid x lika med 2 och stiger sedan brant."><line x1="9.0" y1="0.0" x2="9.0" y2="172.8" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="39.0" y1="0.0" x2="39.0" y2="172.8" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="69.0" y1="0.0" x2="69.0" y2="172.8" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="99.0" y1="0.0" x2="99.0" y2="172.8" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="129.0" y1="0.0" x2="129.0" y2="172.8" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="159.0" y1="0.0" x2="159.0" y2="172.8" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0.0" y1="158.4" x2="180.0" y2="158.4" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0.0" y1="134.4" x2="180.0" y2="134.4" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0.0" y1="110.4" x2="180.0" y2="110.4" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0.0" y1="86.4" x2="180.0" y2="86.4" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0.0" y1="62.4" x2="180.0" y2="62.4" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0.0" y1="38.4" x2="180.0" y2="38.4" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0.0" y1="14.4" x2="180.0" y2="14.4" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0.0" y1="86.4" x2="188.0" y2="86.4" stroke="#1f2530" stroke-width="1.6"/><polygon points="196.0,86.4 186.0,81.9 186.0,90.9" fill="#1f2530"/><line x1="69.0" y1="172.8" x2="69.0" y2="-8.0" stroke="#1f2530" stroke-width="1.6"/><polygon points="69.0,-16.0 64.5,-6.0 73.5,-6.0" fill="#1f2530"/><text x="194.0" y="104.4" font-size="14" text-anchor="end" fill="#1f2530"><tspan font-style="italic">x</tspan></text><text x="78.0" y="-6.0" font-size="14" text-anchor="start" fill="#1f2530"><tspan font-style="italic">y</tspan></text><text x="9.0" y="102.4" font-size="12" text-anchor="middle" fill="#1f2530">−2</text><text x="39.0" y="102.4" font-size="12" text-anchor="middle" fill="#1f2530">−1</text><text x="99.0" y="102.4" font-size="12" text-anchor="middle" fill="#1f2530">1</text><text x="129.0" y="102.4" font-size="12" text-anchor="middle" fill="#1f2530">2</text><text x="159.0" y="102.4" font-size="12" text-anchor="middle" fill="#1f2530">3</text><text x="63.0" y="162.4" font-size="12" text-anchor="end" fill="#1f2530">−3</text><text x="63.0" y="138.4" font-size="12" text-anchor="end" fill="#1f2530">−2</text><text x="63.0" y="114.4" font-size="12" text-anchor="end" fill="#1f2530">−1</text><text x="63.0" y="66.4" font-size="12" text-anchor="end" fill="#1f2530">1</text><text x="63.0" y="42.4" font-size="12" text-anchor="end" fill="#1f2530">2</text><text x="63.0" y="18.4" font-size="12" text-anchor="end" fill="#1f2530">3</text><path d="M28.1,172.8 L29.4,163.4 L30.7,151.2 L32.0,139.7 L33.2,128.7 L34.5,118.2 L35.8,108.4 L37.1,99.1 L38.4,90.4 L39.7,82.2 L41.0,74.5 L42.2,67.3 L43.5,60.6 L44.8,54.4 L46.1,48.7 L47.4,43.5 L48.7,38.7 L50.0,34.3 L51.2,30.4 L52.5,26.9 L53.8,23.8 L55.1,21.1 L56.4,18.8 L57.7,16.9 L58.9,15.3 L60.2,14.1 L61.5,13.3 L62.8,12.7 L64.1,12.5 L65.4,12.6 L66.7,13.0 L67.9,13.6 L69.2,14.6 L70.5,15.8 L71.8,17.2 L73.1,18.9 L74.4,20.9 L75.7,23.0 L76.9,25.4 L78.2,27.9 L79.5,30.6 L80.8,33.5 L82.1,36.6 L83.4,39.8 L84.6,43.1 L85.9,46.6 L87.2,50.2 L88.5,53.8 L89.8,57.6 L91.1,61.5 L92.4,65.4 L93.6,69.4 L94.9,73.4 L96.2,77.5 L97.5,81.6 L98.8,85.7 L100.1,89.8 L101.4,93.9 L102.6,98.0 L103.9,102.1 L105.2,106.1 L106.5,110.0 L107.8,113.9 L109.1,117.7 L110.4,121.4 L111.6,125.0 L112.9,128.5 L114.2,131.9 L115.5,135.2 L116.8,138.3 L118.1,141.2 L119.3,144.0 L120.6,146.6 L121.9,149.0 L123.2,151.2 L124.5,153.2 L125.8,155.0 L127.1,156.5 L128.3,157.8 L129.6,158.9 L130.9,159.6 L132.2,160.1 L133.5,160.3 L134.8,160.2 L136.1,159.8 L137.3,159.0 L138.6,157.9 L139.9,156.5 L141.2,154.7 L142.5,152.5 L143.8,149.9 L145.0,147.0 L146.3,143.6 L147.6,139.8 L148.9,135.6 L150.2,131.0 L151.5,125.9 L152.8,120.3 L154.0,114.3 L155.3,107.8 L156.6,100.8 L157.9,93.3 L159.2,85.2 L160.5,76.7 L161.8,67.6 L163.0,57.9 L164.3,47.7 L165.6,36.9 L166.9,25.5 L168.2,13.5 L169.5,0.9 L170.7,0.0" fill="none" stroke="#4a7d3a" stroke-width="2"/></svg>
:::

**a) Bestäm $f(2)$&emsp;&emsp;b) Bestäm $f(0)$&emsp;&emsp;c) Lös ekvationen $f(x) = 0$**

::: handskrift
typ: lasavgraf
:::

::: textlosning
**a)** $f(2)$ motsvarar funktionsvärdet (*y*-värdet) då $x = 2$:

::: figur
<svg viewBox="-26 -20 228 203" width="309" height="276" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="Samma graf med streckade linjer från x lika med 2 ned till punkten 2 komma minus 3 på kurvan: f av 2 är minus 3."><line x1="9.0" y1="0.0" x2="9.0" y2="172.8" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="39.0" y1="0.0" x2="39.0" y2="172.8" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="69.0" y1="0.0" x2="69.0" y2="172.8" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="99.0" y1="0.0" x2="99.0" y2="172.8" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="129.0" y1="0.0" x2="129.0" y2="172.8" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="159.0" y1="0.0" x2="159.0" y2="172.8" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0.0" y1="158.4" x2="180.0" y2="158.4" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0.0" y1="134.4" x2="180.0" y2="134.4" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0.0" y1="110.4" x2="180.0" y2="110.4" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0.0" y1="86.4" x2="180.0" y2="86.4" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0.0" y1="62.4" x2="180.0" y2="62.4" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0.0" y1="38.4" x2="180.0" y2="38.4" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0.0" y1="14.4" x2="180.0" y2="14.4" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0.0" y1="86.4" x2="188.0" y2="86.4" stroke="#1f2530" stroke-width="1.6"/><polygon points="196.0,86.4 186.0,81.9 186.0,90.9" fill="#1f2530"/><line x1="69.0" y1="172.8" x2="69.0" y2="-8.0" stroke="#1f2530" stroke-width="1.6"/><polygon points="69.0,-16.0 64.5,-6.0 73.5,-6.0" fill="#1f2530"/><text x="194.0" y="104.4" font-size="14" text-anchor="end" fill="#1f2530"><tspan font-style="italic">x</tspan></text><text x="78.0" y="-6.0" font-size="14" text-anchor="start" fill="#1f2530"><tspan font-style="italic">y</tspan></text><text x="9.0" y="102.4" font-size="12" text-anchor="middle" fill="#1f2530">−2</text><text x="39.0" y="102.4" font-size="12" text-anchor="middle" fill="#1f2530">−1</text><text x="99.0" y="102.4" font-size="12" text-anchor="middle" fill="#1f2530">1</text><text x="129.0" y="102.4" font-size="12" text-anchor="middle" fill="#1f2530">2</text><text x="159.0" y="102.4" font-size="12" text-anchor="middle" fill="#1f2530">3</text><text x="63.0" y="162.4" font-size="12" text-anchor="end" fill="#1f2530">−3</text><text x="63.0" y="138.4" font-size="12" text-anchor="end" fill="#1f2530">−2</text><text x="63.0" y="114.4" font-size="12" text-anchor="end" fill="#1f2530">−1</text><text x="63.0" y="66.4" font-size="12" text-anchor="end" fill="#1f2530">1</text><text x="63.0" y="42.4" font-size="12" text-anchor="end" fill="#1f2530">2</text><text x="63.0" y="18.4" font-size="12" text-anchor="end" fill="#1f2530">3</text><path d="M28.1,172.8 L29.4,163.4 L30.7,151.2 L32.0,139.7 L33.2,128.7 L34.5,118.2 L35.8,108.4 L37.1,99.1 L38.4,90.4 L39.7,82.2 L41.0,74.5 L42.2,67.3 L43.5,60.6 L44.8,54.4 L46.1,48.7 L47.4,43.5 L48.7,38.7 L50.0,34.3 L51.2,30.4 L52.5,26.9 L53.8,23.8 L55.1,21.1 L56.4,18.8 L57.7,16.9 L58.9,15.3 L60.2,14.1 L61.5,13.3 L62.8,12.7 L64.1,12.5 L65.4,12.6 L66.7,13.0 L67.9,13.6 L69.2,14.6 L70.5,15.8 L71.8,17.2 L73.1,18.9 L74.4,20.9 L75.7,23.0 L76.9,25.4 L78.2,27.9 L79.5,30.6 L80.8,33.5 L82.1,36.6 L83.4,39.8 L84.6,43.1 L85.9,46.6 L87.2,50.2 L88.5,53.8 L89.8,57.6 L91.1,61.5 L92.4,65.4 L93.6,69.4 L94.9,73.4 L96.2,77.5 L97.5,81.6 L98.8,85.7 L100.1,89.8 L101.4,93.9 L102.6,98.0 L103.9,102.1 L105.2,106.1 L106.5,110.0 L107.8,113.9 L109.1,117.7 L110.4,121.4 L111.6,125.0 L112.9,128.5 L114.2,131.9 L115.5,135.2 L116.8,138.3 L118.1,141.2 L119.3,144.0 L120.6,146.6 L121.9,149.0 L123.2,151.2 L124.5,153.2 L125.8,155.0 L127.1,156.5 L128.3,157.8 L129.6,158.9 L130.9,159.6 L132.2,160.1 L133.5,160.3 L134.8,160.2 L136.1,159.8 L137.3,159.0 L138.6,157.9 L139.9,156.5 L141.2,154.7 L142.5,152.5 L143.8,149.9 L145.0,147.0 L146.3,143.6 L147.6,139.8 L148.9,135.6 L150.2,131.0 L151.5,125.9 L152.8,120.3 L154.0,114.3 L155.3,107.8 L156.6,100.8 L157.9,93.3 L159.2,85.2 L160.5,76.7 L161.8,67.6 L163.0,57.9 L164.3,47.7 L165.6,36.9 L166.9,25.5 L168.2,13.5 L169.5,0.9 L170.7,0.0" fill="none" stroke="#4a7d3a" stroke-width="2"/><line x1="129.0" y1="86.4" x2="129.0" y2="158.4" stroke="#c8324a" stroke-width="1.4" stroke-dasharray="4 3"/><line x1="69.0" y1="158.4" x2="129.0" y2="158.4" stroke="#c8324a" stroke-width="1.4" stroke-dasharray="4 3"/><circle cx="129.0" cy="158.4" r="3.6" fill="#2563c9"/></svg>
:::

Vi läser av grafen vid $x = 2$ och ser att *y*-koordinaten där är −3. Så
$f(2) = -3$.

**Svar:** −3

**b)** $f(0)$ motsvarar funktionsvärdet (*y*-värdet) då $x = 0$:

::: figur
<svg viewBox="-26 -20 228 203" width="309" height="276" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="Samma graf med punkten 0 komma 3 markerad där kurvan skär y-axeln: f av 0 är 3."><line x1="9.0" y1="0.0" x2="9.0" y2="172.8" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="39.0" y1="0.0" x2="39.0" y2="172.8" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="69.0" y1="0.0" x2="69.0" y2="172.8" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="99.0" y1="0.0" x2="99.0" y2="172.8" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="129.0" y1="0.0" x2="129.0" y2="172.8" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="159.0" y1="0.0" x2="159.0" y2="172.8" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0.0" y1="158.4" x2="180.0" y2="158.4" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0.0" y1="134.4" x2="180.0" y2="134.4" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0.0" y1="110.4" x2="180.0" y2="110.4" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0.0" y1="86.4" x2="180.0" y2="86.4" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0.0" y1="62.4" x2="180.0" y2="62.4" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0.0" y1="38.4" x2="180.0" y2="38.4" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0.0" y1="14.4" x2="180.0" y2="14.4" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0.0" y1="86.4" x2="188.0" y2="86.4" stroke="#1f2530" stroke-width="1.6"/><polygon points="196.0,86.4 186.0,81.9 186.0,90.9" fill="#1f2530"/><line x1="69.0" y1="172.8" x2="69.0" y2="-8.0" stroke="#1f2530" stroke-width="1.6"/><polygon points="69.0,-16.0 64.5,-6.0 73.5,-6.0" fill="#1f2530"/><text x="194.0" y="104.4" font-size="14" text-anchor="end" fill="#1f2530"><tspan font-style="italic">x</tspan></text><text x="78.0" y="-6.0" font-size="14" text-anchor="start" fill="#1f2530"><tspan font-style="italic">y</tspan></text><text x="9.0" y="102.4" font-size="12" text-anchor="middle" fill="#1f2530">−2</text><text x="39.0" y="102.4" font-size="12" text-anchor="middle" fill="#1f2530">−1</text><text x="99.0" y="102.4" font-size="12" text-anchor="middle" fill="#1f2530">1</text><text x="129.0" y="102.4" font-size="12" text-anchor="middle" fill="#1f2530">2</text><text x="159.0" y="102.4" font-size="12" text-anchor="middle" fill="#1f2530">3</text><text x="63.0" y="162.4" font-size="12" text-anchor="end" fill="#1f2530">−3</text><text x="63.0" y="138.4" font-size="12" text-anchor="end" fill="#1f2530">−2</text><text x="63.0" y="114.4" font-size="12" text-anchor="end" fill="#1f2530">−1</text><text x="63.0" y="66.4" font-size="12" text-anchor="end" fill="#1f2530">1</text><text x="63.0" y="42.4" font-size="12" text-anchor="end" fill="#1f2530">2</text><text x="63.0" y="18.4" font-size="12" text-anchor="end" fill="#1f2530">3</text><path d="M28.1,172.8 L29.4,163.4 L30.7,151.2 L32.0,139.7 L33.2,128.7 L34.5,118.2 L35.8,108.4 L37.1,99.1 L38.4,90.4 L39.7,82.2 L41.0,74.5 L42.2,67.3 L43.5,60.6 L44.8,54.4 L46.1,48.7 L47.4,43.5 L48.7,38.7 L50.0,34.3 L51.2,30.4 L52.5,26.9 L53.8,23.8 L55.1,21.1 L56.4,18.8 L57.7,16.9 L58.9,15.3 L60.2,14.1 L61.5,13.3 L62.8,12.7 L64.1,12.5 L65.4,12.6 L66.7,13.0 L67.9,13.6 L69.2,14.6 L70.5,15.8 L71.8,17.2 L73.1,18.9 L74.4,20.9 L75.7,23.0 L76.9,25.4 L78.2,27.9 L79.5,30.6 L80.8,33.5 L82.1,36.6 L83.4,39.8 L84.6,43.1 L85.9,46.6 L87.2,50.2 L88.5,53.8 L89.8,57.6 L91.1,61.5 L92.4,65.4 L93.6,69.4 L94.9,73.4 L96.2,77.5 L97.5,81.6 L98.8,85.7 L100.1,89.8 L101.4,93.9 L102.6,98.0 L103.9,102.1 L105.2,106.1 L106.5,110.0 L107.8,113.9 L109.1,117.7 L110.4,121.4 L111.6,125.0 L112.9,128.5 L114.2,131.9 L115.5,135.2 L116.8,138.3 L118.1,141.2 L119.3,144.0 L120.6,146.6 L121.9,149.0 L123.2,151.2 L124.5,153.2 L125.8,155.0 L127.1,156.5 L128.3,157.8 L129.6,158.9 L130.9,159.6 L132.2,160.1 L133.5,160.3 L134.8,160.2 L136.1,159.8 L137.3,159.0 L138.6,157.9 L139.9,156.5 L141.2,154.7 L142.5,152.5 L143.8,149.9 L145.0,147.0 L146.3,143.6 L147.6,139.8 L148.9,135.6 L150.2,131.0 L151.5,125.9 L152.8,120.3 L154.0,114.3 L155.3,107.8 L156.6,100.8 L157.9,93.3 L159.2,85.2 L160.5,76.7 L161.8,67.6 L163.0,57.9 L164.3,47.7 L165.6,36.9 L166.9,25.5 L168.2,13.5 L169.5,0.9 L170.7,0.0" fill="none" stroke="#4a7d3a" stroke-width="2"/><circle cx="69.0" cy="14.4" r="3.6" fill="#2563c9"/></svg>
:::

Vi läser av grafen vid $x = 0$ (vilket motsvarar skärningen med *y*-axeln)
och ser att *y*-koordinaten där är 3. Så $f(0) = 3$.

**Svar:** 3

**c)** $f(x) = 0$ motsvarar att funktionsvärdet (*y*-värdet) är lika med 0:

::: figur
<svg viewBox="-26 -20 228 203" width="309" height="276" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="Samma graf med tre punkter markerade där kurvan skär x-axeln: x lika med minus 1, 1 och 3 — lösningarna till f av x lika med 0."><line x1="9.0" y1="0.0" x2="9.0" y2="172.8" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="39.0" y1="0.0" x2="39.0" y2="172.8" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="69.0" y1="0.0" x2="69.0" y2="172.8" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="99.0" y1="0.0" x2="99.0" y2="172.8" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="129.0" y1="0.0" x2="129.0" y2="172.8" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="159.0" y1="0.0" x2="159.0" y2="172.8" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0.0" y1="158.4" x2="180.0" y2="158.4" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0.0" y1="134.4" x2="180.0" y2="134.4" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0.0" y1="110.4" x2="180.0" y2="110.4" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0.0" y1="86.4" x2="180.0" y2="86.4" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0.0" y1="62.4" x2="180.0" y2="62.4" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0.0" y1="38.4" x2="180.0" y2="38.4" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0.0" y1="14.4" x2="180.0" y2="14.4" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0.0" y1="86.4" x2="188.0" y2="86.4" stroke="#1f2530" stroke-width="1.6"/><polygon points="196.0,86.4 186.0,81.9 186.0,90.9" fill="#1f2530"/><line x1="69.0" y1="172.8" x2="69.0" y2="-8.0" stroke="#1f2530" stroke-width="1.6"/><polygon points="69.0,-16.0 64.5,-6.0 73.5,-6.0" fill="#1f2530"/><text x="194.0" y="104.4" font-size="14" text-anchor="end" fill="#1f2530"><tspan font-style="italic">x</tspan></text><text x="78.0" y="-6.0" font-size="14" text-anchor="start" fill="#1f2530"><tspan font-style="italic">y</tspan></text><text x="9.0" y="102.4" font-size="12" text-anchor="middle" fill="#1f2530">−2</text><text x="39.0" y="102.4" font-size="12" text-anchor="middle" fill="#1f2530">−1</text><text x="99.0" y="102.4" font-size="12" text-anchor="middle" fill="#1f2530">1</text><text x="129.0" y="102.4" font-size="12" text-anchor="middle" fill="#1f2530">2</text><text x="159.0" y="102.4" font-size="12" text-anchor="middle" fill="#1f2530">3</text><text x="63.0" y="162.4" font-size="12" text-anchor="end" fill="#1f2530">−3</text><text x="63.0" y="138.4" font-size="12" text-anchor="end" fill="#1f2530">−2</text><text x="63.0" y="114.4" font-size="12" text-anchor="end" fill="#1f2530">−1</text><text x="63.0" y="66.4" font-size="12" text-anchor="end" fill="#1f2530">1</text><text x="63.0" y="42.4" font-size="12" text-anchor="end" fill="#1f2530">2</text><text x="63.0" y="18.4" font-size="12" text-anchor="end" fill="#1f2530">3</text><path d="M28.1,172.8 L29.4,163.4 L30.7,151.2 L32.0,139.7 L33.2,128.7 L34.5,118.2 L35.8,108.4 L37.1,99.1 L38.4,90.4 L39.7,82.2 L41.0,74.5 L42.2,67.3 L43.5,60.6 L44.8,54.4 L46.1,48.7 L47.4,43.5 L48.7,38.7 L50.0,34.3 L51.2,30.4 L52.5,26.9 L53.8,23.8 L55.1,21.1 L56.4,18.8 L57.7,16.9 L58.9,15.3 L60.2,14.1 L61.5,13.3 L62.8,12.7 L64.1,12.5 L65.4,12.6 L66.7,13.0 L67.9,13.6 L69.2,14.6 L70.5,15.8 L71.8,17.2 L73.1,18.9 L74.4,20.9 L75.7,23.0 L76.9,25.4 L78.2,27.9 L79.5,30.6 L80.8,33.5 L82.1,36.6 L83.4,39.8 L84.6,43.1 L85.9,46.6 L87.2,50.2 L88.5,53.8 L89.8,57.6 L91.1,61.5 L92.4,65.4 L93.6,69.4 L94.9,73.4 L96.2,77.5 L97.5,81.6 L98.8,85.7 L100.1,89.8 L101.4,93.9 L102.6,98.0 L103.9,102.1 L105.2,106.1 L106.5,110.0 L107.8,113.9 L109.1,117.7 L110.4,121.4 L111.6,125.0 L112.9,128.5 L114.2,131.9 L115.5,135.2 L116.8,138.3 L118.1,141.2 L119.3,144.0 L120.6,146.6 L121.9,149.0 L123.2,151.2 L124.5,153.2 L125.8,155.0 L127.1,156.5 L128.3,157.8 L129.6,158.9 L130.9,159.6 L132.2,160.1 L133.5,160.3 L134.8,160.2 L136.1,159.8 L137.3,159.0 L138.6,157.9 L139.9,156.5 L141.2,154.7 L142.5,152.5 L143.8,149.9 L145.0,147.0 L146.3,143.6 L147.6,139.8 L148.9,135.6 L150.2,131.0 L151.5,125.9 L152.8,120.3 L154.0,114.3 L155.3,107.8 L156.6,100.8 L157.9,93.3 L159.2,85.2 L160.5,76.7 L161.8,67.6 L163.0,57.9 L164.3,47.7 L165.6,36.9 L166.9,25.5 L168.2,13.5 L169.5,0.9 L170.7,0.0" fill="none" stroke="#4a7d3a" stroke-width="2"/><circle cx="39.0" cy="86.4" r="3.6" fill="#2563c9"/><circle cx="99.0" cy="86.4" r="3.6" fill="#2563c9"/><circle cx="159.0" cy="86.4" r="3.6" fill="#2563c9"/></svg>
:::

Vi läser av grafen vid $y = 0$ (vilket motsvarar skärningarna med
*x*-axeln) och ser att det gäller när $x = -1$, $x = 1$ och $x = 3$.
Ekvationen har alltså tre lösningar.

**Svar:** $x_1 = -1$, $x_2 = 1$ och $x_3 = 3$
:::
:::

## Två funktioner i samma koordinatsystem

Ett funktionsvärde $f(x)$ är *y*-koordinaten på grafen till $f$, alltså
hur högt grafen ligger vid ett visst $x$. Ritar vi två funktioner $f$ och
$g$ i samma koordinatsystem kan vi därför jämföra deras värden direkt i
figuren: vid varje $x$ jämför vi hur högt de två graferna ligger.

**Ekvationen $f(x) = g(x)$** frågar efter de $x$ där funktionerna har
**samma värde**. Samma värde betyder samma höjd, och två grafer som ligger
på samma höjd vid samma $x$ går genom samma punkt. Det sker precis där
graferna **skär varandra**. Lösningarna är skärningspunkternas
*x*-koordinater. Skärningspunkternas *y*-koordinater är inga lösningar,
de visar bara vilket värde båda funktionerna har där.

**Olikheten $f(x) < g(x)$** frågar efter de $x$ där $f$ har ett
**mindre** värde än $g$. Ett mindre *y*-värde betyder att punkten ligger
lägre, så grafen till $f$ ligger **under** grafen till $g$. På samma sätt
betyder $f(x) > g(x)$ att grafen till $f$ ligger **ovanför** grafen till
$g$. I figuren nedan skär graferna varandra där $x = -1$ och $x = 2$.

::: figur
<svg viewBox="-26 -20 240 247" width="326" height="335" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="Grafen till f är en röd parabel och grafen till g en blå rät linje. De skär varandra där x är minus 1 och 2. Mellan skärningspunkterna ligger f under g och området mellan graferna är blått. Utanför skärningspunkterna ligger f ovanför g och området är rött."><line x1="12" y1="0.0" x2="12" y2="216.0" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="36" y1="0.0" x2="36" y2="216.0" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="60" y1="0.0" x2="60" y2="216.0" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="84" y1="0.0" x2="84" y2="216.0" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="108" y1="0.0" x2="108" y2="216.0" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="132" y1="0.0" x2="132" y2="216.0" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="156" y1="0.0" x2="156" y2="216.0" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="180" y1="0.0" x2="180" y2="216.0" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0.0" y1="12" x2="192.0" y2="12" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0.0" y1="36" x2="192.0" y2="36" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0.0" y1="60" x2="192.0" y2="60" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0.0" y1="84" x2="192.0" y2="84" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0.0" y1="108" x2="192.0" y2="108" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0.0" y1="132" x2="192.0" y2="132" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0.0" y1="156" x2="192.0" y2="156" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0.0" y1="180" x2="192.0" y2="180" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0.0" y1="204" x2="192.0" y2="204" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><path d="M60,156 L61,155 L61.9,154.1 L62.9,153.1 L63.8,152.2 L64.8,151.2 L65.8,150.2 L66.7,149.3 L67.7,148.3 L68.6,147.4 L69.6,146.4 L70.6,145.4 L71.5,144.5 L72.5,143.5 L73.4,142.6 L74.4,141.6 L75.4,140.6 L76.3,139.7 L77.3,138.7 L78.2,137.8 L79.2,136.8 L80.2,135.8 L81.1,134.9 L82.1,133.9 L83,133 L84,132 L85,131 L85.9,130.1 L86.9,129.1 L87.8,128.2 L88.8,127.2 L89.8,126.2 L90.7,125.3 L91.7,124.3 L92.6,123.4 L93.6,122.4 L94.6,121.4 L95.5,120.5 L96.5,119.5 L97.4,118.6 L98.4,117.6 L99.4,116.6 L100.3,115.7 L101.3,114.7 L102.2,113.8 L103.2,112.8 L104.2,111.8 L105.1,110.9 L106.1,109.9 L107,109 L108,108 L109,107 L109.9,106.1 L110.9,105.1 L111.8,104.2 L112.8,103.2 L113.8,102.2 L114.7,101.3 L115.7,100.3 L116.6,99.4 L117.6,98.4 L118.6,97.4 L119.5,96.5 L120.5,95.5 L121.4,94.6 L122.4,93.6 L123.4,92.6 L124.3,91.7 L125.3,90.7 L126.2,89.8 L127.2,88.8 L128.2,87.8 L129.1,86.9 L130.1,85.9 L131,85 L132,84 L132,84 L131,87.8 L130.1,91.5 L129.1,95.2 L128.2,98.7 L127.2,102.2 L126.2,105.7 L125.3,109 L124.3,112.3 L123.4,115.4 L122.4,118.6 L121.4,121.6 L120.5,124.6 L119.5,127.4 L118.6,130.2 L117.6,133 L116.6,135.6 L115.7,138.2 L114.7,140.7 L113.8,143.1 L112.8,145.4 L111.8,147.7 L110.9,149.9 L109.9,152 L109,154 L108,156 L107,157.9 L106.1,159.7 L105.1,161.4 L104.2,163.1 L103.2,164.6 L102.2,166.1 L101.3,167.6 L100.3,168.9 L99.4,170.2 L98.4,171.4 L97.4,172.5 L96.5,173.5 L95.5,174.5 L94.6,175.4 L93.6,176.2 L92.6,176.9 L91.7,177.5 L90.7,178.1 L89.8,178.6 L88.8,179 L87.8,179.4 L86.9,179.7 L85.9,179.8 L85,180 L84,180 L83,180 L82.1,179.8 L81.1,179.7 L80.2,179.4 L79.2,179 L78.2,178.6 L77.3,178.1 L76.3,177.5 L75.4,176.9 L74.4,176.2 L73.4,175.4 L72.5,174.5 L71.5,173.5 L70.6,172.5 L69.6,171.4 L68.6,170.2 L67.7,168.9 L66.7,167.6 L65.8,166.1 L64.8,164.6 L63.8,163.1 L62.9,161.4 L61.9,159.7 L61,157.9 L60,156 Z" fill="#2563c9" fill-opacity="0.14" stroke="none"/><path d="M18.3,0 L19.2,5.2 L20.2,10.2 L21.1,15.2 L22.1,20.2 L23,25 L24,29.8 L24.9,34.5 L25.9,39.2 L26.8,43.7 L27.8,48.2 L28.7,52.6 L29.7,56.9 L30.6,61.2 L31.5,65.4 L32.5,69.5 L33.4,73.5 L34.4,77.5 L35.3,81.4 L36.3,85.2 L37.2,88.9 L38.2,92.6 L39.1,96.1 L40.1,99.6 L41,103.1 L42,106.4 L42.9,109.7 L43.9,112.9 L44.8,116.1 L45.8,119.1 L46.7,122.1 L47.7,125 L48.6,127.8 L49.6,130.6 L50.5,133.3 L51.5,135.9 L52.4,138.4 L53.4,140.9 L54.3,143.3 L55.3,145.6 L56.2,147.8 L57.2,150 L58.1,152.1 L59.1,154.1 L60,156 L60,156 L59.1,156.9 L58.1,157.9 L57.2,158.8 L56.2,159.8 L55.3,160.7 L54.3,161.7 L53.4,162.6 L52.4,163.6 L51.5,164.5 L50.5,165.5 L49.6,166.4 L48.6,167.4 L47.7,168.3 L46.7,169.3 L45.8,170.2 L44.8,171.2 L43.9,172.1 L42.9,173.1 L42,174 L41,175 L40.1,175.9 L39.1,176.9 L38.2,177.8 L37.2,178.8 L36.3,179.7 L35.3,180.7 L34.4,181.6 L33.4,182.6 L32.5,183.5 L31.5,184.5 L30.6,185.4 L29.7,186.3 L28.7,187.3 L27.8,188.2 L26.8,189.2 L25.9,190.1 L24.9,191.1 L24,192 L23,193 L22.1,193.9 L21.1,194.9 L20.2,195.8 L19.2,196.8 L18.3,197.7 Z" fill="#c8324a" fill-opacity="0.14" stroke="none"/><path d="M132,84 L132.9,80.2 L133.9,76.4 L134.8,72.5 L135.7,68.5 L136.7,64.4 L137.6,60.3 L138.5,56.1 L139.5,51.8 L140.4,47.5 L141.3,43.1 L142.3,38.6 L143.2,34 L144.1,29.4 L145.1,24.6 L146,19.9 L146.9,15 L147.9,10.1 L148.8,5.1 L149.7,0 L149.7,66.3 L148.8,67.2 L147.9,68.1 L146.9,69.1 L146,70 L145.1,70.9 L144.1,71.9 L143.2,72.8 L142.3,73.7 L141.3,74.7 L140.4,75.6 L139.5,76.5 L138.5,77.5 L137.6,78.4 L136.7,79.3 L135.7,80.3 L134.8,81.2 L133.9,82.1 L132.9,83.1 L132,84 Z" fill="#c8324a" fill-opacity="0.14" stroke="none"/><line x1="0.0" y1="156" x2="200" y2="156" stroke="#1f2530" stroke-width="1.6"/><polygon points="208,156 198,151.5 198,160.5" fill="#1f2530"/><line x1="84" y1="216" x2="84" y2="-8.0" stroke="#1f2530" stroke-width="1.6"/><polygon points="84,-16.0 79.5,-6.0 88.5,-6.0" fill="#1f2530"/><text x="206" y="174" font-size="14" text-anchor="end" fill="#1f2530"><tspan font-style="italic">x</tspan></text><text x="93" y="-6.0" font-size="14" text-anchor="start" fill="#1f2530"><tspan font-style="italic">y</tspan></text><text x="12" y="172" font-size="12" text-anchor="middle" fill="#1f2530">−3</text><text x="36" y="172" font-size="12" text-anchor="middle" fill="#1f2530">−2</text><text x="108" y="172" font-size="12" text-anchor="middle" fill="#1f2530">1</text><text x="132" y="172" font-size="12" text-anchor="middle" fill="#1f2530">2</text><text x="156" y="172" font-size="12" text-anchor="middle" fill="#1f2530">3</text><text x="180" y="172" font-size="12" text-anchor="middle" fill="#1f2530">4</text><text x="78" y="16.0" font-size="12" text-anchor="end" fill="#1f2530">6</text><text x="78" y="40.0" font-size="12" text-anchor="end" fill="#1f2530">5</text><text x="78" y="64.0" font-size="12" text-anchor="end" fill="#1f2530">4</text><text x="78" y="88.0" font-size="12" text-anchor="end" fill="#1f2530">3</text><text x="78" y="112.0" font-size="12" text-anchor="end" fill="#1f2530">2</text><text x="78" y="136.0" font-size="12" text-anchor="end" fill="#1f2530">1</text><text x="78" y="208.0" font-size="12" text-anchor="end" fill="#1f2530">−2</text><path d="M18.3,0 L19.2,5.2 L20.2,10.4 L21.2,15.4 L22.1,20.4 L23.1,25.3 L24,30.2 L25,34.9 L25.9,39.6 L26.9,44.2 L27.9,48.7 L28.8,53.2 L29.8,57.5 L30.7,61.8 L31.7,66.1 L32.7,70.2 L33.6,74.3 L34.6,78.3 L35.5,82.2 L36.5,86 L37.5,89.8 L38.4,93.4 L39.4,97.1 L40.3,100.6 L41.3,104 L42.3,107.4 L43.2,110.7 L44.2,113.9 L45.1,117.1 L46.1,120.1 L47.1,123.1 L48,126.1 L49,128.9 L49.9,131.7 L50.9,134.3 L51.9,136.9 L52.8,139.5 L53.8,141.9 L54.7,144.3 L55.7,146.6 L56.7,148.8 L57.6,151 L58.6,153.1 L59.5,155.1 L60.5,157 L61.5,158.8 L62.4,160.6 L63.4,162.3 L64.3,163.9 L65.3,165.4 L66.2,166.9 L67.2,168.3 L68.2,169.6 L69.1,170.8 L70.1,171.9 L71,173 L72,174 L73,174.9 L73.9,175.8 L74.9,176.5 L75.8,177.2 L76.8,177.8 L77.8,178.4 L78.7,178.8 L79.7,179.2 L80.6,179.5 L81.6,179.8 L82.6,179.9 L83.5,180 L84.5,180 L85.4,179.9 L86.4,179.8 L87.4,179.5 L88.3,179.2 L89.3,178.8 L90.2,178.4 L91.2,177.8 L92.2,177.2 L93.1,176.5 L94.1,175.8 L95,174.9 L96,174 L97,173 L97.9,171.9 L98.9,170.8 L99.8,169.6 L100.8,168.3 L101.8,166.9 L102.7,165.4 L103.7,163.9 L104.6,162.3 L105.6,160.6 L106.5,158.8 L107.5,157 L108.5,155.1 L109.4,153.1 L110.4,151 L111.3,148.8 L112.3,146.6 L113.3,144.3 L114.2,141.9 L115.2,139.5 L116.1,136.9 L117.1,134.3 L118.1,131.7 L119,128.9 L120,126.1 L120.9,123.1 L121.9,120.1 L122.9,117.1 L123.8,113.9 L124.8,110.7 L125.7,107.4 L126.7,104 L127.7,100.6 L128.6,97.1 L129.6,93.4 L130.5,89.8 L131.5,86 L132.5,82.2 L133.4,78.3 L134.4,74.3 L135.3,70.2 L136.3,66.1 L137.3,61.8 L138.2,57.5 L139.2,53.2 L140.1,48.7 L141.1,44.2 L142.1,39.6 L143,34.9 L144,30.2 L144.9,25.3 L145.9,20.4 L146.8,15.4 L147.8,10.4 L148.8,5.2 L149.7,0" fill="none" stroke="#c8324a" stroke-width="2"/><line x1="2.4" y1="213.6" x2="189.6" y2="26.4" stroke="#2563c9" stroke-width="2"/><text x="184.8" y="49.2" font-size="14" text-anchor="middle" fill="#2563c9"><tspan font-style="italic">g</tspan></text><text x="157.7" y="7.2" font-size="14" text-anchor="start" fill="#c8324a"><tspan font-style="italic">f</tspan></text><line x1="132" y1="156" x2="132" y2="84" stroke="#1f2530" stroke-width="1.4" stroke-dasharray="4 3"/><circle cx="60" cy="156" r="3.6" fill="#1f2530"/><circle cx="132" cy="84" r="3.6" fill="#1f2530"/></svg>

Mellan skärningspunkterna ligger $f$ under $g$ (blått område), så där
gäller $f(x) < g(x)$. Utanför dem ligger $f$ ovanför $g$ (rött område),
så där gäller $f(x) > g(x)$.
:::

Ur figuren läser vi alltså av att $f(x) = g(x)$ har lösningarna
$x_1 = -1$ och $x_2 = 2$, att $f(x) < g(x)$ gäller när $-1 < x < 2$, och
att $f(x) > g(x)$ gäller när $x < -1$ eller $x > 2$.

| Skrivsätt | Betyder | I figuren |
|---|---|---|
| $f(x) = g(x)$ | lika stora värden | graferna skär varandra |
| $f(x) < g(x)$ | $f$ har mindre värde än $g$ | $f$ ligger under $g$ |
| $f(x) > g(x)$ | $f$ har större värde än $g$ | $f$ ligger ovanför $g$ |
| $f(x) \leq g(x)$ | mindre värde eller lika | $f$ ligger under $g$ eller skär den |
| $f(x) \geq g(x)$ | större värde eller lika | $f$ ligger ovanför $g$ eller skär den |

Två saker är värda att lägga på minnet:

- **Ingår skärningspunkterna?** I skärningspunkterna är värdena lika
  stora. Vid $<$ och $>$ ingår de därför inte, men vid $\leq$ och
  $\geq$ gör de det.
- **Läs vilken funktion som ska vara störst.** Olikheten kan skrivas åt
  båda hållen: $g(x) < f(x)$ betyder samma sak som $f(x) > g(x)$, alltså
  att $f$ ligger ovanför $g$.

::: exempel "Exempel 4 — Lös $f(x) = g(x)$ och $g(x) < f(x)$ grafiskt (Mellan)"
hjälpmedel: utan
**Graferna till funktionerna $f$ och $g$ är uppritade. Använd graferna
för att lösa<br>a)&nbsp;ekvationen $f(x) = g(x)$&emsp;&emsp;b)&nbsp;olikheten $g(x) < f(x)$**

::: figur
<svg viewBox="-26 -20 240 247" width="326" height="335" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="Ett koordinatsystem med graferna till f och g. Grafen till f är en röd kurva som kommer nedifrån, når en topp nära y lika med 5 och vänder ned under den blå räta linjen g. Graferna skär varandra i två punkter."><line x1="12" y1="0.0" x2="12" y2="216.0" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="36" y1="0.0" x2="36" y2="216.0" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="60" y1="0.0" x2="60" y2="216.0" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="84" y1="0.0" x2="84" y2="216.0" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="108" y1="0.0" x2="108" y2="216.0" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="132" y1="0.0" x2="132" y2="216.0" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="156" y1="0.0" x2="156" y2="216.0" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="180" y1="0.0" x2="180" y2="216.0" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0.0" y1="12" x2="192.0" y2="12" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0.0" y1="36" x2="192.0" y2="36" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0.0" y1="60" x2="192.0" y2="60" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0.0" y1="84" x2="192.0" y2="84" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0.0" y1="108" x2="192.0" y2="108" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0.0" y1="132" x2="192.0" y2="132" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0.0" y1="156" x2="192.0" y2="156" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0.0" y1="180" x2="192.0" y2="180" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0.0" y1="204" x2="192.0" y2="204" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0.0" y1="132" x2="200" y2="132" stroke="#1f2530" stroke-width="1.6"/><polygon points="208,132 198,127.5 198,136.5" fill="#1f2530"/><line x1="36" y1="216" x2="36" y2="-8.0" stroke="#1f2530" stroke-width="1.6"/><polygon points="36,-16.0 31.5,-6.0 40.5,-6.0" fill="#1f2530"/><text x="206" y="150" font-size="14" text-anchor="end" fill="#1f2530"><tspan font-style="italic">x</tspan></text><text x="45" y="-6.0" font-size="14" text-anchor="start" fill="#1f2530"><tspan font-style="italic">y</tspan></text><text x="12" y="148" font-size="12" text-anchor="middle" fill="#1f2530">−1</text><text x="60" y="148" font-size="12" text-anchor="middle" fill="#1f2530">1</text><text x="84" y="148" font-size="12" text-anchor="middle" fill="#1f2530">2</text><text x="108" y="148" font-size="12" text-anchor="middle" fill="#1f2530">3</text><text x="132" y="148" font-size="12" text-anchor="middle" fill="#1f2530">4</text><text x="156" y="148" font-size="12" text-anchor="middle" fill="#1f2530">5</text><text x="180" y="148" font-size="12" text-anchor="middle" fill="#1f2530">6</text><text x="30" y="16.0" font-size="12" text-anchor="end" fill="#1f2530">5</text><text x="30" y="40.0" font-size="12" text-anchor="end" fill="#1f2530">4</text><text x="30" y="64.0" font-size="12" text-anchor="end" fill="#1f2530">3</text><text x="30" y="88.0" font-size="12" text-anchor="end" fill="#1f2530">2</text><text x="30" y="112.0" font-size="12" text-anchor="end" fill="#1f2530">1</text><text x="30" y="160.0" font-size="12" text-anchor="end" fill="#1f2530">−1</text><text x="30" y="184.0" font-size="12" text-anchor="end" fill="#1f2530">−2</text><text x="30" y="208.0" font-size="12" text-anchor="end" fill="#1f2530">−3</text><path d="M45.8,216 L46.8,203.5 L47.7,191.6 L48.7,180.3 L49.6,169.5 L50.6,159.3 L51.6,149.7 L52.5,140.5 L53.5,131.8 L54.4,123.6 L55.4,115.8 L56.4,108.4 L57.3,101.4 L58.3,94.9 L59.2,88.7 L60.2,82.9 L61.2,77.4 L62.1,72.2 L63.1,67.4 L64,62.9 L65,58.6 L66,54.7 L66.9,51 L67.9,47.6 L68.8,44.4 L69.8,41.4 L70.8,38.7 L71.7,36.2 L72.7,33.9 L73.6,31.8 L74.6,29.8 L75.6,28.1 L76.5,26.5 L77.5,25.1 L78.4,23.8 L79.4,22.7 L80.4,21.7 L81.3,20.8 L82.3,20.1 L83.2,19.4 L84.2,18.9 L85.2,18.5 L86.1,18.2 L87.1,18 L88,17.9 L89,17.8 L90,17.9 L90.9,18 L91.9,18.1 L92.8,18.4 L93.8,18.7 L94.8,19 L95.7,19.5 L96.7,19.9 L97.6,20.4 L98.6,21 L99.6,21.5 L100.5,22.2 L101.5,22.8 L102.4,23.5 L103.4,24.2 L104.4,24.9 L105.3,25.7 L106.3,26.4 L107.2,27.2 L108.2,28 L109.2,28.8 L110.1,29.7 L111.1,30.5 L112,31.3 L113,32.2 L114,33 L114.9,33.9 L115.9,34.7 L116.8,35.6 L117.8,36.4 L118.8,37.3 L119.7,38.1 L120.7,38.9 L121.6,39.8 L122.6,40.6 L123.6,41.4 L124.5,42.2 L125.5,43 L126.4,43.8 L127.4,44.5 L128.4,45.3 L129.3,46 L130.3,46.7 L131.2,47.4 L132.2,48.1 L133.2,48.8 L134.1,49.5 L135.1,50.1 L136,50.8 L137,51.4 L138,52 L138.9,52.5 L139.9,53.1 L140.8,53.6 L141.8,54.2 L142.8,54.7 L143.7,55.1 L144.7,55.6 L145.6,56 L146.6,56.5 L147.6,56.9 L148.5,57.3 L149.5,57.6 L150.4,58 L151.4,58.3 L152.4,58.6 L153.3,58.9 L154.3,59.2 L155.2,59.5 L156.2,59.7 L157.2,59.9 L158.1,60.1 L159.1,60.3 L160,60.4 L161,60.6 L162,60.7 L162.9,60.8 L163.9,60.9 L164.8,61 L165.8,61 L166.8,61.1 L167.7,61.1 L168.7,61.1 L169.6,61.1 L170.6,61 L171.6,61 L172.5,60.9 L173.5,60.8 L174.4,60.7 L175.4,60.6 L176.4,60.5 L177.3,60.3 L178.3,60.2 L179.2,60 L180.2,59.8 L181.2,59.6 L182.1,59.4 L183.1,59.2 L184,58.9 L185,58.7 L186,58.4 L186.9,58.1 L187.9,57.8 L188.8,57.5 L189.6,57.2" fill="none" stroke="#c8324a" stroke-width="2"/><line x1="2.4" y1="112.8" x2="189.6" y2="19.2" stroke="#2563c9" stroke-width="2"/><text x="180" y="16" font-size="14" text-anchor="end" fill="#2563c9"><tspan font-style="italic">g</tspan></text><text x="193.6" y="73.2" font-size="14" text-anchor="end" fill="#c8324a"><tspan font-style="italic">f</tspan></text></svg>
:::

::: handskrift
typ: fligamedg
:::

::: textlosning
**a)** $f(x) = g(x)$ betyder att de två funktionerna har samma värde, alltså att
graferna har samma *y*-koordinat. Det gäller precis där graferna skär
varandra. Vi markerar skärningspunkterna och går lodrätt ned till
*x*-axeln:

::: figur
<svg viewBox="-26 -20 240 247" width="326" height="335" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="Samma grafer med de två skärningspunkterna markerade och streckade linjer lodrätt ned till x-axeln, vid x lika med 1 och x lika med 4."><line x1="12" y1="0.0" x2="12" y2="216.0" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="36" y1="0.0" x2="36" y2="216.0" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="60" y1="0.0" x2="60" y2="216.0" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="84" y1="0.0" x2="84" y2="216.0" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="108" y1="0.0" x2="108" y2="216.0" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="132" y1="0.0" x2="132" y2="216.0" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="156" y1="0.0" x2="156" y2="216.0" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="180" y1="0.0" x2="180" y2="216.0" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0.0" y1="12" x2="192.0" y2="12" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0.0" y1="36" x2="192.0" y2="36" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0.0" y1="60" x2="192.0" y2="60" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0.0" y1="84" x2="192.0" y2="84" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0.0" y1="108" x2="192.0" y2="108" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0.0" y1="132" x2="192.0" y2="132" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0.0" y1="156" x2="192.0" y2="156" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0.0" y1="180" x2="192.0" y2="180" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0.0" y1="204" x2="192.0" y2="204" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0.0" y1="132" x2="200" y2="132" stroke="#1f2530" stroke-width="1.6"/><polygon points="208,132 198,127.5 198,136.5" fill="#1f2530"/><line x1="36" y1="216" x2="36" y2="-8.0" stroke="#1f2530" stroke-width="1.6"/><polygon points="36,-16.0 31.5,-6.0 40.5,-6.0" fill="#1f2530"/><text x="206" y="150" font-size="14" text-anchor="end" fill="#1f2530"><tspan font-style="italic">x</tspan></text><text x="45" y="-6.0" font-size="14" text-anchor="start" fill="#1f2530"><tspan font-style="italic">y</tspan></text><text x="12" y="148" font-size="12" text-anchor="middle" fill="#1f2530">−1</text><text x="60" y="148" font-size="12" text-anchor="middle" fill="#1f2530">1</text><text x="84" y="148" font-size="12" text-anchor="middle" fill="#1f2530">2</text><text x="108" y="148" font-size="12" text-anchor="middle" fill="#1f2530">3</text><text x="132" y="148" font-size="12" text-anchor="middle" fill="#1f2530">4</text><text x="156" y="148" font-size="12" text-anchor="middle" fill="#1f2530">5</text><text x="180" y="148" font-size="12" text-anchor="middle" fill="#1f2530">6</text><text x="30" y="16.0" font-size="12" text-anchor="end" fill="#1f2530">5</text><text x="30" y="40.0" font-size="12" text-anchor="end" fill="#1f2530">4</text><text x="30" y="64.0" font-size="12" text-anchor="end" fill="#1f2530">3</text><text x="30" y="88.0" font-size="12" text-anchor="end" fill="#1f2530">2</text><text x="30" y="112.0" font-size="12" text-anchor="end" fill="#1f2530">1</text><text x="30" y="160.0" font-size="12" text-anchor="end" fill="#1f2530">−1</text><text x="30" y="184.0" font-size="12" text-anchor="end" fill="#1f2530">−2</text><text x="30" y="208.0" font-size="12" text-anchor="end" fill="#1f2530">−3</text><path d="M45.8,216 L46.8,203.5 L47.7,191.6 L48.7,180.3 L49.6,169.5 L50.6,159.3 L51.6,149.7 L52.5,140.5 L53.5,131.8 L54.4,123.6 L55.4,115.8 L56.4,108.4 L57.3,101.4 L58.3,94.9 L59.2,88.7 L60.2,82.9 L61.2,77.4 L62.1,72.2 L63.1,67.4 L64,62.9 L65,58.6 L66,54.7 L66.9,51 L67.9,47.6 L68.8,44.4 L69.8,41.4 L70.8,38.7 L71.7,36.2 L72.7,33.9 L73.6,31.8 L74.6,29.8 L75.6,28.1 L76.5,26.5 L77.5,25.1 L78.4,23.8 L79.4,22.7 L80.4,21.7 L81.3,20.8 L82.3,20.1 L83.2,19.4 L84.2,18.9 L85.2,18.5 L86.1,18.2 L87.1,18 L88,17.9 L89,17.8 L90,17.9 L90.9,18 L91.9,18.1 L92.8,18.4 L93.8,18.7 L94.8,19 L95.7,19.5 L96.7,19.9 L97.6,20.4 L98.6,21 L99.6,21.5 L100.5,22.2 L101.5,22.8 L102.4,23.5 L103.4,24.2 L104.4,24.9 L105.3,25.7 L106.3,26.4 L107.2,27.2 L108.2,28 L109.2,28.8 L110.1,29.7 L111.1,30.5 L112,31.3 L113,32.2 L114,33 L114.9,33.9 L115.9,34.7 L116.8,35.6 L117.8,36.4 L118.8,37.3 L119.7,38.1 L120.7,38.9 L121.6,39.8 L122.6,40.6 L123.6,41.4 L124.5,42.2 L125.5,43 L126.4,43.8 L127.4,44.5 L128.4,45.3 L129.3,46 L130.3,46.7 L131.2,47.4 L132.2,48.1 L133.2,48.8 L134.1,49.5 L135.1,50.1 L136,50.8 L137,51.4 L138,52 L138.9,52.5 L139.9,53.1 L140.8,53.6 L141.8,54.2 L142.8,54.7 L143.7,55.1 L144.7,55.6 L145.6,56 L146.6,56.5 L147.6,56.9 L148.5,57.3 L149.5,57.6 L150.4,58 L151.4,58.3 L152.4,58.6 L153.3,58.9 L154.3,59.2 L155.2,59.5 L156.2,59.7 L157.2,59.9 L158.1,60.1 L159.1,60.3 L160,60.4 L161,60.6 L162,60.7 L162.9,60.8 L163.9,60.9 L164.8,61 L165.8,61 L166.8,61.1 L167.7,61.1 L168.7,61.1 L169.6,61.1 L170.6,61 L171.6,61 L172.5,60.9 L173.5,60.8 L174.4,60.7 L175.4,60.6 L176.4,60.5 L177.3,60.3 L178.3,60.2 L179.2,60 L180.2,59.8 L181.2,59.6 L182.1,59.4 L183.1,59.2 L184,58.9 L185,58.7 L186,58.4 L186.9,58.1 L187.9,57.8 L188.8,57.5 L189.6,57.2" fill="none" stroke="#c8324a" stroke-width="2"/><line x1="2.4" y1="112.8" x2="189.6" y2="19.2" stroke="#2563c9" stroke-width="2"/><text x="180" y="16" font-size="14" text-anchor="end" fill="#2563c9"><tspan font-style="italic">g</tspan></text><text x="193.6" y="73.2" font-size="14" text-anchor="end" fill="#c8324a"><tspan font-style="italic">f</tspan></text><line x1="60" y1="132" x2="60" y2="84" stroke="#1f2530" stroke-width="1.4" stroke-dasharray="4 3"/><circle cx="60" cy="84" r="3.6" fill="#1f2530"/><line x1="132" y1="132" x2="132" y2="48" stroke="#1f2530" stroke-width="1.4" stroke-dasharray="4 3"/><circle cx="132" cy="48" r="3.6" fill="#1f2530"/></svg>
:::

Graferna skär varandra i två punkter, där $x = 1$ och $x = 4$. Det är
*x*-koordinaterna som är lösningarna. *y*-koordinaterna säger bara vilket
värde båda funktionerna har där.

**Svar:** $x_1 = 1$ och $x_2 = 4$

**b)** $g(x) < f(x)$ betyder att $f$ har ett större värde än $g$, alltså
att grafen till $f$ ligger **ovanför** grafen till $g$. Det gör den mellan
skärningspunkterna från a), när $x$ ligger mellan 1 och 4:

::: figur
<svg viewBox="-26 -20 240 247" width="326" height="335" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="Samma grafer där den del av grafen till f som ligger ovanför linjen g är förstärkt, mellan x lika med 1 och x lika med 4. Intervallet är markerat på x-axeln med ofyllda ringar i ändpunkterna, eftersom 1 och 4 inte ingår."><line x1="12" y1="0.0" x2="12" y2="216.0" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="36" y1="0.0" x2="36" y2="216.0" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="60" y1="0.0" x2="60" y2="216.0" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="84" y1="0.0" x2="84" y2="216.0" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="108" y1="0.0" x2="108" y2="216.0" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="132" y1="0.0" x2="132" y2="216.0" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="156" y1="0.0" x2="156" y2="216.0" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="180" y1="0.0" x2="180" y2="216.0" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0.0" y1="12" x2="192.0" y2="12" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0.0" y1="36" x2="192.0" y2="36" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0.0" y1="60" x2="192.0" y2="60" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0.0" y1="84" x2="192.0" y2="84" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0.0" y1="108" x2="192.0" y2="108" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0.0" y1="132" x2="192.0" y2="132" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0.0" y1="156" x2="192.0" y2="156" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0.0" y1="180" x2="192.0" y2="180" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0.0" y1="204" x2="192.0" y2="204" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0.0" y1="132" x2="200" y2="132" stroke="#1f2530" stroke-width="1.6"/><polygon points="208,132 198,127.5 198,136.5" fill="#1f2530"/><line x1="36" y1="216" x2="36" y2="-8.0" stroke="#1f2530" stroke-width="1.6"/><polygon points="36,-16.0 31.5,-6.0 40.5,-6.0" fill="#1f2530"/><text x="206" y="150" font-size="14" text-anchor="end" fill="#1f2530"><tspan font-style="italic">x</tspan></text><text x="45" y="-6.0" font-size="14" text-anchor="start" fill="#1f2530"><tspan font-style="italic">y</tspan></text><text x="12" y="148" font-size="12" text-anchor="middle" fill="#1f2530">−1</text><text x="60" y="148" font-size="12" text-anchor="middle" fill="#1f2530">1</text><text x="84" y="148" font-size="12" text-anchor="middle" fill="#1f2530">2</text><text x="108" y="148" font-size="12" text-anchor="middle" fill="#1f2530">3</text><text x="132" y="148" font-size="12" text-anchor="middle" fill="#1f2530">4</text><text x="156" y="148" font-size="12" text-anchor="middle" fill="#1f2530">5</text><text x="180" y="148" font-size="12" text-anchor="middle" fill="#1f2530">6</text><text x="30" y="16.0" font-size="12" text-anchor="end" fill="#1f2530">5</text><text x="30" y="40.0" font-size="12" text-anchor="end" fill="#1f2530">4</text><text x="30" y="64.0" font-size="12" text-anchor="end" fill="#1f2530">3</text><text x="30" y="88.0" font-size="12" text-anchor="end" fill="#1f2530">2</text><text x="30" y="112.0" font-size="12" text-anchor="end" fill="#1f2530">1</text><text x="30" y="160.0" font-size="12" text-anchor="end" fill="#1f2530">−1</text><text x="30" y="184.0" font-size="12" text-anchor="end" fill="#1f2530">−2</text><text x="30" y="208.0" font-size="12" text-anchor="end" fill="#1f2530">−3</text><path d="M45.8,216 L46.8,203.5 L47.7,191.6 L48.7,180.3 L49.6,169.5 L50.6,159.3 L51.6,149.7 L52.5,140.5 L53.5,131.8 L54.4,123.6 L55.4,115.8 L56.4,108.4 L57.3,101.4 L58.3,94.9 L59.2,88.7 L60.2,82.9 L61.2,77.4 L62.1,72.2 L63.1,67.4 L64,62.9 L65,58.6 L66,54.7 L66.9,51 L67.9,47.6 L68.8,44.4 L69.8,41.4 L70.8,38.7 L71.7,36.2 L72.7,33.9 L73.6,31.8 L74.6,29.8 L75.6,28.1 L76.5,26.5 L77.5,25.1 L78.4,23.8 L79.4,22.7 L80.4,21.7 L81.3,20.8 L82.3,20.1 L83.2,19.4 L84.2,18.9 L85.2,18.5 L86.1,18.2 L87.1,18 L88,17.9 L89,17.8 L90,17.9 L90.9,18 L91.9,18.1 L92.8,18.4 L93.8,18.7 L94.8,19 L95.7,19.5 L96.7,19.9 L97.6,20.4 L98.6,21 L99.6,21.5 L100.5,22.2 L101.5,22.8 L102.4,23.5 L103.4,24.2 L104.4,24.9 L105.3,25.7 L106.3,26.4 L107.2,27.2 L108.2,28 L109.2,28.8 L110.1,29.7 L111.1,30.5 L112,31.3 L113,32.2 L114,33 L114.9,33.9 L115.9,34.7 L116.8,35.6 L117.8,36.4 L118.8,37.3 L119.7,38.1 L120.7,38.9 L121.6,39.8 L122.6,40.6 L123.6,41.4 L124.5,42.2 L125.5,43 L126.4,43.8 L127.4,44.5 L128.4,45.3 L129.3,46 L130.3,46.7 L131.2,47.4 L132.2,48.1 L133.2,48.8 L134.1,49.5 L135.1,50.1 L136,50.8 L137,51.4 L138,52 L138.9,52.5 L139.9,53.1 L140.8,53.6 L141.8,54.2 L142.8,54.7 L143.7,55.1 L144.7,55.6 L145.6,56 L146.6,56.5 L147.6,56.9 L148.5,57.3 L149.5,57.6 L150.4,58 L151.4,58.3 L152.4,58.6 L153.3,58.9 L154.3,59.2 L155.2,59.5 L156.2,59.7 L157.2,59.9 L158.1,60.1 L159.1,60.3 L160,60.4 L161,60.6 L162,60.7 L162.9,60.8 L163.9,60.9 L164.8,61 L165.8,61 L166.8,61.1 L167.7,61.1 L168.7,61.1 L169.6,61.1 L170.6,61 L171.6,61 L172.5,60.9 L173.5,60.8 L174.4,60.7 L175.4,60.6 L176.4,60.5 L177.3,60.3 L178.3,60.2 L179.2,60 L180.2,59.8 L181.2,59.6 L182.1,59.4 L183.1,59.2 L184,58.9 L185,58.7 L186,58.4 L186.9,58.1 L187.9,57.8 L188.8,57.5 L189.6,57.2" fill="none" stroke="#c8324a" stroke-width="2"/><line x1="2.4" y1="112.8" x2="189.6" y2="19.2" stroke="#2563c9" stroke-width="2"/><text x="180" y="16" font-size="14" text-anchor="end" fill="#2563c9"><tspan font-style="italic">g</tspan></text><text x="193.6" y="73.2" font-size="14" text-anchor="end" fill="#c8324a"><tspan font-style="italic">f</tspan></text><path d="M60,84 L61,78.5 L61.9,73.2 L62.9,68.3 L63.8,63.8 L64.8,59.5 L65.8,55.5 L66.7,51.7 L67.7,48.2 L68.6,45 L69.6,42 L70.6,39.2 L71.5,36.7 L72.5,34.3 L73.4,32.2 L74.4,30.2 L75.4,28.4 L76.3,26.8 L77.3,25.3 L78.2,24 L79.2,22.9 L80.2,21.9 L81.1,21 L82.1,20.2 L83,19.6 L84,19 L85,18.6 L85.9,18.3 L86.9,18 L87.8,17.9 L88.8,17.8 L89.8,17.9 L90.7,17.9 L91.7,18.1 L92.6,18.3 L93.6,18.6 L94.6,19 L95.5,19.4 L96.5,19.8 L97.4,20.3 L98.4,20.8 L99.4,21.4 L100.3,22 L101.3,22.7 L102.2,23.3 L103.2,24 L104.2,24.8 L105.1,25.5 L106.1,26.3 L107,27.1 L108,27.9 L109,28.7 L109.9,29.5 L110.9,30.3 L111.8,31.2 L112.8,32 L113.8,32.9 L114.7,33.7 L115.7,34.6 L116.6,35.4 L117.6,36.3 L118.6,37.1 L119.5,37.9 L120.5,38.8 L121.4,39.6 L122.4,40.4 L123.4,41.2 L124.3,42 L125.3,42.8 L126.2,43.6 L127.2,44.4 L128.2,45.1 L129.1,45.9 L130.1,46.6 L131,47.3 L132,48" fill="none" stroke="#c8324a" stroke-width="4.5"/><line x1="60" y1="132" x2="132" y2="132" stroke="#1f2530" stroke-width="4"/><line x1="60" y1="132" x2="60" y2="84" stroke="#1f2530" stroke-width="1.4" stroke-dasharray="4 3"/><circle cx="60" cy="132" r="4" fill="#f7f2e8" stroke="#1f2530" stroke-width="1.8"/><line x1="132" y1="132" x2="132" y2="48" stroke="#1f2530" stroke-width="1.4" stroke-dasharray="4 3"/><circle cx="132" cy="132" r="4" fill="#f7f2e8" stroke="#1f2530" stroke-width="1.8"/></svg>
:::

I själva skärningspunkterna är värdena lika stora, inte olika. Därför
ingår $x = 1$ och $x = 4$ inte, och intervallet får ofyllda ringar i
ändpunkterna.

**Svar:** $1 < x < 4$
:::
:::

## Funktion i funktion

I början av avsnittet liknade vi en funktion vid en maskin: ett värde
stoppas in och ett nytt värde kommer ut. Ibland kopplas två maskiner efter
varandra, så att det som kommer ut ur den första stoppas in i den andra.

Skrivsättet $f(g(2))$ betyder just det. Talet 2 stoppas först in i den
inre funktionen $g$. Värdet $g(2)$ som kommer ut stoppas sedan in i den
yttre funktionen $f$. Vi räknar alltså **inifrån och ut**. Observera att
$f(g(2))$ inte är en multiplikation av $f(2)$ och $g(2)$.

Står det $x$ innerst, som i $f(g(x))$, blir svaret ett uttryck i stället
för ett tal. Då byter vi först ut $g(x)$ mot sitt uttryck och sätter
sedan in hela det uttrycket på $x$-ets plats i $f$, med en parentes runt
sig. Det är samma sak som vi gjorde med $f(x + 2)$ i Exempel 1.

::: exempel "Exempel 5 — Funktion i funktion (Avancerad)"
hjälpmedel: utan
**Låt $f(x) = 3x - 5$ och $g(x) = 2x + 1$. Bestäm<br>a)&nbsp;$f(g(2))$&emsp;&emsp;b)&nbsp;$g(f(2))$<br>c)&nbsp;Förenkla $f(g(x))$**

::: handskrift
typ: funktionifunktion
:::

::: textlosning
**a)** Vi räknar inifrån och ut och beräknar först den inre funktionen,
$g(2)$. Vi ersätter $x$ med 2 i $g(x) = 2x + 1$:

$$
g(2) = 2 \cdot 2 + 1 = 5
$$

Därefter ersätter vi $g(2)$ i den yttre funktionen med 5. Vi ersätter $x$
med 5 i $f(x) = 3x - 5$:

$$
f(g(2)) = f(5) = 3 \cdot 5 - 5 = 10
$$

**Svar:** 10

**b)** Nu står $f(2)$ innerst, så den räknas först. Vi ersätter $x$ med 2
i $f(x) = 3x - 5$:

$$
f(2) = 3 \cdot 2 - 5 = 1
$$

Värdet 1 stoppas in i den yttre funktionen. Vi ersätter $x$ med 1 i
$g(x) = 2x + 1$:

$$
g(f(2)) = g(1) = 2 \cdot 1 + 1 = 3
$$

Svaren i a) och b) är olika. Det spelar alltså roll vilken funktion som
står innerst.

**Svar:** 3

**c)** Nu står $x$ innerst. Eftersom $g(x) = 2x + 1$ byter vi ut $g(x)$
mot $2x + 1$:

$$
f(g(x)) = f(2x + 1)
$$

Hela uttrycket $2x + 1$ ersätter $x$ i $f(x) = 3x - 5$. Vi sätter en
parentes runt det och multiplicerar sedan in 3 i parentesen:

$$
f(2x + 1) = 3 \cdot (2x + 1) - 5 = 6x + 3 - 5 = 6x - 2
$$

Kontroll: sätter vi in $x = 2$ får vi $6 \cdot 2 - 2 = 10$, samma som i a).

**Svar:** $6x - 2$
:::
:::

::: sammanfattning "Sammanfattning"

::: sampunkt "Funktion"
- Ett samband där varje tillåtet $x$-värde ger **exakt ett** $y$-värde.
- **Lodrätt streck-testet**: en lodrät linje får skära grafen **högst en
  gång**.
:::

::: sampunkt "Beroende och oberoende"
- $x$ är den **oberoende** variabeln, den vi själva väljer.
- $y$ är den **beroende** variabeln, den som följer av $x$.
- Värdet $y$ får kallas **funktionsvärde**.
:::

::: sampunkt "Skrivsättet"
- $y = f(x)$, som utläses "$f$ av $x$".
- $f$ är funktionens namn, $x$ visar vilken variabel den beror på.
- Andra bokstäver fungerar lika bra: $g(x)$, $h(x)$.
- $f(x) = kx + m$ kallas **linjär funktion**, eftersom grafen blir en rät
  linje.
:::

::: sampunkt "Räkna ut funktionsvärden"
- **Ersätt $x$** med det som står inom parentesen.
- $f(x) = 5x - 3$ ger $f(7) = 32$ och
  $f(-2) = -13$.
- Även uttryck fungerar: $f(3a) = 15a - 3$.
- $f(x) = 7$: byt $f(x)$ mot 7 och lös ekvationen $7 = 5x - 3$.
- $f(g(2))$ räknas **inifrån och ut**: först $g(2)$, sedan $f$ av svaret.
- $f(g(x))$: byt $g(x)$ mot sitt uttryck och sätt in det i $f$ inom parentes.
:::

::: sampunkt "Läsa av ur en graf"
- $f(2)$: gå till $x = 2$ och läs av **höjden**.
- $f(0)$: läs av där grafen skär $y$-axeln.
- $f(x) = 0$: leta upp **alla** $x$ där grafen skär $x$-axeln. Det kan
  vara flera.
:::

::: sampunkt "Två funktioner"
- $f(x) = g(x)$: *x*-koordinaterna där graferna **skär varandra**.
- $f(x) < g(x)$: där $f$ ligger **under** $g$.
- $f(x) > g(x)$: där $f$ ligger **ovanför** $g$.
- Skärningspunkterna ingår vid $\leq$ och $\geq$, inte vid $<$ och $>$.
:::
:::
