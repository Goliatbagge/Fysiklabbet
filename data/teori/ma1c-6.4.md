---
id: ma1c-6.4
title: Bestämma sträckor och vinklar i koordinatsystem
course: Matematik nivå 1c
chapter: Trigonometri
chapterNumber: 6
section: '6.4'
---

# Bestämma sträckor och vinklar i koordinatsystem

Kom ihåg: Om två sidor är kända i en rätvinklig triangel kan vi bestämma
den tredje med **Pythagoras sats**.

::: formel "Pythagoras sats"
::: figur
<svg viewBox="36 32 212 124" width="288" height="168" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="En rätvinklig triangel med kateterna a och b och hypotenusan c."><polygon points="60,40 60,130 240,130" fill="none" stroke="#1f2530" stroke-width="1.5"/><polyline points="60.0,118.0 72.0,118.0 72.0,130.0" fill="none" stroke="#1f2530" stroke-width="1.2"/><text x="48" y="90" font-size="14" text-anchor="end" fill="#1f2530"><tspan font-style="italic">b</tspan></text><text x="150" y="148" font-size="14" text-anchor="middle" fill="#1f2530"><tspan font-style="italic">a</tspan></text><text x="158" y="76" font-size="14" fill="#1f2530"><tspan font-style="italic">c</tspan></text></svg>
:::

$$
a^2 + b^2 = c^2
$$

eller

$$
\text{katet}^2 + \text{katet}^2 = \text{hypotenusa}^2
$$
:::

Ska vi bestämma längden av en sträcka mellan två punkter i ett
koordinatsystem, eller vinkeln mellan sträckan och en axel, bildar vi en
rätvinklig triangel. De två punkterna är hörn i triangeln, och kateterna
dras vågrätt och lodrätt, parallellt med axlarna. Sträckan blir då
hypotenusan och beräknas med Pythagoras sats. Vinkeln beräknas med
trigonometri.

Kateternas längder är skillnaderna mellan punkternas koordinater, i
*x*-led och i *y*-led. De skrivs $\Delta x$ och $\Delta y$, där $\Delta$
(delta) betyder skillnad. I ett rutnät kan vi räkna rutor, men med
negativa eller stora koordinater är det enklare att räkna ut
skillnaderna.

::: exempel "Exempel 1 — Sträcka och vinkel i koordinatsystemet (Mellan)"
hjälpmedel: räknare
**En sträcka dras mellan punkterna (−2, 1) och (2, 4). Bestäm<br>a) sträckans längd&emsp;&emsp;b) vinkeln mellan sträckan och *x*-axeln.**

::: handskrift
typ: strackavinkel
:::

::: textlosning
**a)** Vi börjar med att rita upp punkterna i ett koordinatsystem och
drar sträckan mellan dem:

::: figur
<svg viewBox="-26 -20 352 217" width="478" height="295" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="Ett koordinatsystem med punkterna minus 2 komma 1 och 2 komma 4 markerade och en blå sträcka dragen mellan dem."><line x1="15.6" y1="0.0" x2="15.6" y2="187.2" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="41.6" y1="0.0" x2="41.6" y2="187.2" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="67.6" y1="0.0" x2="67.6" y2="187.2" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="93.6" y1="0.0" x2="93.6" y2="187.2" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="119.6" y1="0.0" x2="119.6" y2="187.2" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="145.6" y1="0.0" x2="145.6" y2="187.2" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="171.6" y1="0.0" x2="171.6" y2="187.2" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="197.6" y1="0.0" x2="197.6" y2="187.2" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="223.6" y1="0.0" x2="223.6" y2="187.2" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="249.6" y1="0.0" x2="249.6" y2="187.2" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="275.6" y1="0.0" x2="275.6" y2="187.2" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="301.6" y1="0.0" x2="301.6" y2="187.2" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0.0" y1="171.6" x2="304.2" y2="171.6" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0.0" y1="145.6" x2="304.2" y2="145.6" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0.0" y1="119.6" x2="304.2" y2="119.6" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0.0" y1="93.6" x2="304.2" y2="93.6" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0.0" y1="67.6" x2="304.2" y2="67.6" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0.0" y1="41.6" x2="304.2" y2="41.6" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0.0" y1="15.6" x2="304.2" y2="15.6" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0.0" y1="145.6" x2="312.2" y2="145.6" stroke="#1f2530" stroke-width="1.6"/><polygon points="320.2,145.6 310.2,141.1 310.2,150.1" fill="#1f2530"/><line x1="145.6" y1="187.2" x2="145.6" y2="-8.0" stroke="#1f2530" stroke-width="1.6"/><polygon points="145.6,-16.0 141.1,-6.0 150.1,-6.0" fill="#1f2530"/><text x="318.2" y="163.6" font-size="14" text-anchor="end" fill="#1f2530"><tspan font-style="italic">x</tspan></text><text x="154.6" y="-6.0" font-size="14" text-anchor="start" fill="#1f2530"><tspan font-style="italic">y</tspan></text><text x="15.6" y="161.6" font-size="12" text-anchor="middle" fill="#1f2530">−5</text><text x="41.6" y="161.6" font-size="12" text-anchor="middle" fill="#1f2530">−4</text><text x="67.6" y="161.6" font-size="12" text-anchor="middle" fill="#1f2530">−3</text><text x="93.6" y="161.6" font-size="12" text-anchor="middle" fill="#1f2530">−2</text><text x="119.6" y="161.6" font-size="12" text-anchor="middle" fill="#1f2530">−1</text><text x="171.6" y="161.6" font-size="12" text-anchor="middle" fill="#1f2530">1</text><text x="197.6" y="161.6" font-size="12" text-anchor="middle" fill="#1f2530">2</text><text x="223.6" y="161.6" font-size="12" text-anchor="middle" fill="#1f2530">3</text><text x="249.6" y="161.6" font-size="12" text-anchor="middle" fill="#1f2530">4</text><text x="275.6" y="161.6" font-size="12" text-anchor="middle" fill="#1f2530">5</text><text x="301.6" y="161.6" font-size="12" text-anchor="middle" fill="#1f2530">6</text><text x="139.6" y="175.6" font-size="12" text-anchor="end" fill="#1f2530">−1</text><text x="139.6" y="123.6" font-size="12" text-anchor="end" fill="#1f2530">1</text><text x="139.6" y="97.6" font-size="12" text-anchor="end" fill="#1f2530">2</text><text x="139.6" y="71.6" font-size="12" text-anchor="end" fill="#1f2530">3</text><text x="139.6" y="45.6" font-size="12" text-anchor="end" fill="#1f2530">4</text><text x="139.6" y="19.6" font-size="12" text-anchor="end" fill="#1f2530">5</text><line x1="93.6" y1="119.6" x2="197.6" y2="41.6" stroke="#2563c9" stroke-width="2"/><circle cx="93.6" cy="119.6" r="4" fill="#2563c9"/><circle cx="197.6" cy="41.6" r="4" fill="#2563c9"/></svg>
:::

Vi bildar nu en rätvinklig triangel enligt figuren nedan:

::: figur
<svg viewBox="-26 -20 352 217" width="478" height="295" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="Samma koordinatsystem där en rätvinklig triangel har bildats med streckade kateter: en vågrät på 4 rutor och en lodrät på 3 rutor. Sträckan är hypotenusan."><line x1="15.6" y1="0.0" x2="15.6" y2="187.2" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="41.6" y1="0.0" x2="41.6" y2="187.2" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="67.6" y1="0.0" x2="67.6" y2="187.2" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="93.6" y1="0.0" x2="93.6" y2="187.2" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="119.6" y1="0.0" x2="119.6" y2="187.2" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="145.6" y1="0.0" x2="145.6" y2="187.2" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="171.6" y1="0.0" x2="171.6" y2="187.2" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="197.6" y1="0.0" x2="197.6" y2="187.2" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="223.6" y1="0.0" x2="223.6" y2="187.2" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="249.6" y1="0.0" x2="249.6" y2="187.2" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="275.6" y1="0.0" x2="275.6" y2="187.2" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="301.6" y1="0.0" x2="301.6" y2="187.2" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0.0" y1="171.6" x2="304.2" y2="171.6" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0.0" y1="145.6" x2="304.2" y2="145.6" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0.0" y1="119.6" x2="304.2" y2="119.6" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0.0" y1="93.6" x2="304.2" y2="93.6" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0.0" y1="67.6" x2="304.2" y2="67.6" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0.0" y1="41.6" x2="304.2" y2="41.6" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0.0" y1="15.6" x2="304.2" y2="15.6" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0.0" y1="145.6" x2="312.2" y2="145.6" stroke="#1f2530" stroke-width="1.6"/><polygon points="320.2,145.6 310.2,141.1 310.2,150.1" fill="#1f2530"/><line x1="145.6" y1="187.2" x2="145.6" y2="-8.0" stroke="#1f2530" stroke-width="1.6"/><polygon points="145.6,-16.0 141.1,-6.0 150.1,-6.0" fill="#1f2530"/><text x="318.2" y="163.6" font-size="14" text-anchor="end" fill="#1f2530"><tspan font-style="italic">x</tspan></text><text x="154.6" y="-6.0" font-size="14" text-anchor="start" fill="#1f2530"><tspan font-style="italic">y</tspan></text><text x="15.6" y="161.6" font-size="12" text-anchor="middle" fill="#1f2530">−5</text><text x="41.6" y="161.6" font-size="12" text-anchor="middle" fill="#1f2530">−4</text><text x="67.6" y="161.6" font-size="12" text-anchor="middle" fill="#1f2530">−3</text><text x="93.6" y="161.6" font-size="12" text-anchor="middle" fill="#1f2530">−2</text><text x="119.6" y="161.6" font-size="12" text-anchor="middle" fill="#1f2530">−1</text><text x="171.6" y="161.6" font-size="12" text-anchor="middle" fill="#1f2530">1</text><text x="197.6" y="161.6" font-size="12" text-anchor="middle" fill="#1f2530">2</text><text x="223.6" y="161.6" font-size="12" text-anchor="middle" fill="#1f2530">3</text><text x="249.6" y="161.6" font-size="12" text-anchor="middle" fill="#1f2530">4</text><text x="275.6" y="161.6" font-size="12" text-anchor="middle" fill="#1f2530">5</text><text x="301.6" y="161.6" font-size="12" text-anchor="middle" fill="#1f2530">6</text><text x="139.6" y="175.6" font-size="12" text-anchor="end" fill="#1f2530">−1</text><text x="139.6" y="97.6" font-size="12" text-anchor="end" fill="#1f2530">2</text><text x="139.6" y="71.6" font-size="12" text-anchor="end" fill="#1f2530">3</text><text x="139.6" y="45.6" font-size="12" text-anchor="end" fill="#1f2530">4</text><text x="139.6" y="19.6" font-size="12" text-anchor="end" fill="#1f2530">5</text><line x1="93.6" y1="119.6" x2="197.6" y2="41.6" stroke="#2563c9" stroke-width="2"/><circle cx="93.6" cy="119.6" r="4" fill="#2563c9"/><circle cx="197.6" cy="41.6" r="4" fill="#2563c9"/><line x1="93.6" y1="119.6" x2="197.6" y2="119.6" stroke="#1f2530" stroke-width="1.3" stroke-dasharray="5 4"/><line x1="197.6" y1="119.6" x2="197.6" y2="41.6" stroke="#1f2530" stroke-width="1.3" stroke-dasharray="5 4"/><rect x="187.6" y="109.6" width="10" height="10" fill="none" stroke="#1f2530" stroke-width="1.1"/></svg>
:::

Vi tittar på skalan och ser att varje ruta motsvarar 1 l.e.
(längdenhet). Vi räknar rutor och ser att den ena kateten (basen) är
4 l.e. och den andra kateten (höjden) är 3 l.e. Vi bestämmer nu sträckan,
hypotenusan $c$, med Pythagoras sats, $a^2 + b^2 = c^2$.

Insättning av $a = 4$ och $b = 3$ ger

$$
4^2 + 3^2 = c^2
$$

$$
16 + 9 = c^2
$$

$$
c^2 = 25
$$

$$
c = \pm\sqrt{25} = \pm 5
$$

Eftersom en sträcka inte kan vara negativ bortser vi från den negativa
lösningen.

**Svar:** 5 l.e.

**b)** Vi studerar återigen den rätvinkliga triangeln och markerar
vinkeln $v$ mellan sträckan och *x*-axeln (eller en valfri vågrät linje,
enklast att välja triangelns bas):

::: figur
<svg viewBox="-26 -20 352 217" width="478" height="295" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="Samma figur där vinkeln v mellan sträckan och den vågräta kateten är markerad med en vinkelbåge vid den vänstra punkten."><line x1="15.6" y1="0.0" x2="15.6" y2="187.2" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="41.6" y1="0.0" x2="41.6" y2="187.2" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="67.6" y1="0.0" x2="67.6" y2="187.2" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="93.6" y1="0.0" x2="93.6" y2="187.2" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="119.6" y1="0.0" x2="119.6" y2="187.2" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="145.6" y1="0.0" x2="145.6" y2="187.2" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="171.6" y1="0.0" x2="171.6" y2="187.2" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="197.6" y1="0.0" x2="197.6" y2="187.2" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="223.6" y1="0.0" x2="223.6" y2="187.2" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="249.6" y1="0.0" x2="249.6" y2="187.2" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="275.6" y1="0.0" x2="275.6" y2="187.2" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="301.6" y1="0.0" x2="301.6" y2="187.2" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0.0" y1="171.6" x2="304.2" y2="171.6" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0.0" y1="145.6" x2="304.2" y2="145.6" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0.0" y1="119.6" x2="304.2" y2="119.6" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0.0" y1="93.6" x2="304.2" y2="93.6" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0.0" y1="67.6" x2="304.2" y2="67.6" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0.0" y1="41.6" x2="304.2" y2="41.6" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0.0" y1="15.6" x2="304.2" y2="15.6" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0.0" y1="145.6" x2="312.2" y2="145.6" stroke="#1f2530" stroke-width="1.6"/><polygon points="320.2,145.6 310.2,141.1 310.2,150.1" fill="#1f2530"/><line x1="145.6" y1="187.2" x2="145.6" y2="-8.0" stroke="#1f2530" stroke-width="1.6"/><polygon points="145.6,-16.0 141.1,-6.0 150.1,-6.0" fill="#1f2530"/><text x="318.2" y="163.6" font-size="14" text-anchor="end" fill="#1f2530"><tspan font-style="italic">x</tspan></text><text x="154.6" y="-6.0" font-size="14" text-anchor="start" fill="#1f2530"><tspan font-style="italic">y</tspan></text><text x="15.6" y="161.6" font-size="12" text-anchor="middle" fill="#1f2530">−5</text><text x="41.6" y="161.6" font-size="12" text-anchor="middle" fill="#1f2530">−4</text><text x="67.6" y="161.6" font-size="12" text-anchor="middle" fill="#1f2530">−3</text><text x="93.6" y="161.6" font-size="12" text-anchor="middle" fill="#1f2530">−2</text><text x="119.6" y="161.6" font-size="12" text-anchor="middle" fill="#1f2530">−1</text><text x="171.6" y="161.6" font-size="12" text-anchor="middle" fill="#1f2530">1</text><text x="197.6" y="161.6" font-size="12" text-anchor="middle" fill="#1f2530">2</text><text x="223.6" y="161.6" font-size="12" text-anchor="middle" fill="#1f2530">3</text><text x="249.6" y="161.6" font-size="12" text-anchor="middle" fill="#1f2530">4</text><text x="275.6" y="161.6" font-size="12" text-anchor="middle" fill="#1f2530">5</text><text x="301.6" y="161.6" font-size="12" text-anchor="middle" fill="#1f2530">6</text><text x="139.6" y="175.6" font-size="12" text-anchor="end" fill="#1f2530">−1</text><text x="139.6" y="97.6" font-size="12" text-anchor="end" fill="#1f2530">2</text><text x="139.6" y="71.6" font-size="12" text-anchor="end" fill="#1f2530">3</text><text x="139.6" y="45.6" font-size="12" text-anchor="end" fill="#1f2530">4</text><text x="139.6" y="19.6" font-size="12" text-anchor="end" fill="#1f2530">5</text><line x1="93.6" y1="119.6" x2="197.6" y2="41.6" stroke="#2563c9" stroke-width="2"/><circle cx="93.6" cy="119.6" r="4" fill="#2563c9"/><circle cx="197.6" cy="41.6" r="4" fill="#2563c9"/><line x1="93.6" y1="119.6" x2="197.6" y2="119.6" stroke="#1f2530" stroke-width="1.3" stroke-dasharray="5 4"/><line x1="197.6" y1="119.6" x2="197.6" y2="41.6" stroke="#1f2530" stroke-width="1.3" stroke-dasharray="5 4"/><rect x="187.6" y="109.6" width="10" height="10" fill="none" stroke="#1f2530" stroke-width="1.1"/><path d="M115.6,119.6 A22,22 0 0 0 111.2,106.4" fill="none" stroke="#1f2530" stroke-width="1.3"/><text x="119.6" y="113.6" font-size="13" text-anchor="start" fill="#1f2530"><tspan font-style="italic">v</tspan></text></svg>
:::

Vi känner den *motstående kateten* (3 l.e.) och den *närliggande kateten*
(4 l.e.) till vinkeln $v$. Vi kan då beräkna vinkeln med *tangens*,
eftersom

$$
\tan v = \frac{\text{motstående katet}}{\text{närliggande katet}}
$$

Insättning av den motstående kateten 3 och den närliggande kateten 4 ger

$$
\tan v = \frac{3}{4}
$$

$$
v = \tan^{-1}\left(\frac{3}{4}\right) = 36{,}869\ldots\degree \approx 37\degree
$$

**Svar:** 37°
:::
:::

::: exempel "Exempel 2 — Negativa koordinater och vinkel mot *y*-axeln (Mellan)"
hjälpmedel: räknare
**Punkterna $A = (-3,\ 5)$ och $B = (2,\ -7)$ är givna. Bestäm<br>a) avståndet mellan $A$ och $B$<br>b) vinkeln mellan sträckan $AB$ och *y*-axeln.**

::: handskrift
typ: avstandvinkely
:::

::: textlosning
Vi skissar punkterna och bildar en rätvinklig triangel med en
lodrät katet från $A$ och en vågrät katet till $B$. Det räta hörnet
hamnar i $(-3,\ -7)$.

::: figur
<svg viewBox="-118 -122 220 262" width="299" height="356" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="Ett koordinatsystem med punkterna A i minus 3 komma 5 och B i 2 komma minus 7 förbundna med en blå sträcka. Streckade kateter bildar en rätvinklig triangel med rät vinkel i minus 3 komma minus 7: den vågräta kateten är 5 och den lodräta 12. Vinkeln v mellan sträckan och den lodräta kateten är markerad vid A."><line x1="-64" y1="-96" x2="-64" y2="128" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="-48" y1="-96" x2="-48" y2="128" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="-32" y1="-96" x2="-32" y2="128" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="-16" y1="-96" x2="-16" y2="128" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0" y1="-96" x2="0" y2="128" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="16" y1="-96" x2="16" y2="128" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="32" y1="-96" x2="32" y2="128" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="48" y1="-96" x2="48" y2="128" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="-64" y1="128" x2="48" y2="128" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="-64" y1="112" x2="48" y2="112" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="-64" y1="96" x2="48" y2="96" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="-64" y1="80" x2="48" y2="80" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="-64" y1="64" x2="48" y2="64" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="-64" y1="48" x2="48" y2="48" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="-64" y1="32" x2="48" y2="32" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="-64" y1="16" x2="48" y2="16" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="-64" y1="0" x2="48" y2="0" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="-64" y1="-16" x2="48" y2="-16" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="-64" y1="-32" x2="48" y2="-32" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="-64" y1="-48" x2="48" y2="-48" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="-64" y1="-64" x2="48" y2="-64" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="-64" y1="-80" x2="48" y2="-80" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="-64" y1="-96" x2="48" y2="-96" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="-72" y1="0" x2="58" y2="0" stroke="#1f2530" stroke-width="1.6"/><polygon points="66,0 56,-4.5 56,4.5" fill="#1f2530"/><line x1="0" y1="136" x2="0" y2="-106" stroke="#1f2530" stroke-width="1.6"/><polygon points="0,-114 -4.5,-104 4.5,-104" fill="#1f2530"/><text x="64" y="18" font-size="14" text-anchor="end" fill="#1f2530"><tspan font-style="italic">x</tspan></text><text x="9" y="-106" font-size="14" text-anchor="start" fill="#1f2530"><tspan font-style="italic">y</tspan></text><text x="16" y="16" font-size="12" text-anchor="middle" fill="#1f2530">1</text><text x="-6" y="-12" font-size="12" text-anchor="end" fill="#1f2530">1</text><line x1="-48" y1="-80" x2="-48" y2="112" stroke="#1f2530" stroke-width="1.3" stroke-dasharray="5 4"/><line x1="-48" y1="112" x2="32" y2="112" stroke="#1f2530" stroke-width="1.3" stroke-dasharray="5 4"/><rect x="-48" y="102" width="10" height="10" fill="none" stroke="#1f2530" stroke-width="1.1"/><line x1="-48" y1="-80" x2="32" y2="112" stroke="#2563c9" stroke-width="2"/><path d="M-48,-56 A24,24 0 0 0 -38.77,-57.85" fill="none" stroke="#1f2530" stroke-width="1.3"/><text x="-39.76" y="-34.32" font-size="13" text-anchor="middle" fill="#1f2530"><tspan font-style="italic">v</tspan></text><circle cx="-48" cy="-80" r="4" fill="#2563c9"/><circle cx="32" cy="112" r="4" fill="#2563c9"/><text x="-56" y="-75" font-size="13" text-anchor="end" fill="#1f2530"><tspan font-style="italic">A</tspan>(−3, 5)</text><text x="40" y="117" font-size="13" text-anchor="start" fill="#1f2530"><tspan font-style="italic">B</tspan>(2, −7)</text><text x="-24" y="126" font-size="13" text-anchor="middle" fill="#2563c9">5</text><text x="-54" y="20.5" font-size="13" text-anchor="end" fill="#2563c9">12</text></svg>
:::

**a)** I stället för att räkna rutor räknar vi ut kateterna som skillnader
mellan koordinaterna. Vi tar den större koordinaten minus den mindre, så
att längden blir positiv:

$$
\Delta x = 2 - (-3) = 5
$$

$$
\Delta y = 5 - (-7) = 12
$$

Med den andra ordningen blir skillnaden $-12$ i stället för $12$, men
eftersom talet kvadreras i Pythagoras sats spelar tecknet ingen roll.

Pythagoras sats, $a^2 + b^2 = c^2$, med $a = 5$ och $b = 12$ ger

$$
5^2 + 12^2 = c^2
$$

$$
25 + 144 = c^2
$$

$$
c^2 = 169
$$

$$
c = \pm\sqrt{169} = \pm 13
$$

En sträcka kan inte vara negativ, så vi bortser från den negativa
lösningen.

**Svar:** 13 l.e.

**b)** *y*-axeln är lodrät, så vinkeln $v$ mot *y*-axeln är vinkeln vid
$A$ mellan sträckan och den lodräta kateten, som är parallell med
*y*-axeln (se figuren). För vinkeln $v$ är den vågräta kateten (5)
motstående och den lodräta kateten (12) närliggande:

$$
\tan v = \frac{5}{12}
$$

$$
v = \tan^{-1}\left(\frac{5}{12}\right) = 22{,}619\ldots\degree \approx 23\degree
$$

Rimlighet: sträckan är brant, 12 steg nedåt men bara 5 steg åt sidan,
så vinkeln mot den lodräta *y*-axeln ska vara liten.

**Svar:** 23°
:::
:::

::: sammanfattning "Sammanfattning"

::: sampunkt "Pythagoras sats"
- $a^2 + b^2 = c^2$, alltså
  $\text{katet}^2 + \text{katet}^2 = \text{hypotenusa}^2$.
- Används när **två sidor** är kända och den tredje söks.
:::

::: sampunkt "Sträcka mellan två punkter"
1. Bilda en rätvinklig triangel med kateter längs axlarna.
2. Kateternas längder är **skillnaderna** i *x*-led och *y*-led.
3. Sträckan är hypotenusan:
   $\sqrt{(\Delta x)^2 + (\Delta y)^2}$.
- Tecknen spelar ingen roll, eftersom talen kvadreras.

::: figur
<svg viewBox="10 10 172 102" width="204" height="121" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="Tva punkter i ett rutnat forbundna med en bla strracka. Streckade kateter langs rutnatet visar skillnaden delta x i sidled och delta y i hojdled. Strackan ar hypotenusan i den ratvinkliga triangeln."><line x1="10" y1="10" x2="10" y2="110" stroke="rgba(31,37,48,0.13)" stroke-width="1"/><line x1="30" y1="10" x2="30" y2="110" stroke="rgba(31,37,48,0.13)" stroke-width="1"/><line x1="50" y1="10" x2="50" y2="110" stroke="rgba(31,37,48,0.13)" stroke-width="1"/><line x1="70" y1="10" x2="70" y2="110" stroke="rgba(31,37,48,0.13)" stroke-width="1"/><line x1="90" y1="10" x2="90" y2="110" stroke="rgba(31,37,48,0.13)" stroke-width="1"/><line x1="110" y1="10" x2="110" y2="110" stroke="rgba(31,37,48,0.13)" stroke-width="1"/><line x1="130" y1="10" x2="130" y2="110" stroke="rgba(31,37,48,0.13)" stroke-width="1"/><line x1="150" y1="10" x2="150" y2="110" stroke="rgba(31,37,48,0.13)" stroke-width="1"/><line x1="170" y1="10" x2="170" y2="110" stroke="rgba(31,37,48,0.13)" stroke-width="1"/><line x1="10" y1="10" x2="170" y2="10" stroke="rgba(31,37,48,0.13)" stroke-width="1"/><line x1="10" y1="30" x2="170" y2="30" stroke="rgba(31,37,48,0.13)" stroke-width="1"/><line x1="10" y1="50" x2="170" y2="50" stroke="rgba(31,37,48,0.13)" stroke-width="1"/><line x1="10" y1="70" x2="170" y2="70" stroke="rgba(31,37,48,0.13)" stroke-width="1"/><line x1="10" y1="90" x2="170" y2="90" stroke="rgba(31,37,48,0.13)" stroke-width="1"/><line x1="10" y1="110" x2="170" y2="110" stroke="rgba(31,37,48,0.13)" stroke-width="1"/><line x1="30" y1="90" x2="150" y2="90" stroke="#1f2530" stroke-width="1.6" stroke-dasharray="5 4"/><line x1="150" y1="90" x2="150" y2="30" stroke="#1f2530" stroke-width="1.6" stroke-dasharray="5 4"/><line x1="30" y1="90" x2="150" y2="30" stroke="#2563c9" stroke-width="2.4"/><circle cx="30" cy="90" r="3.8" fill="#1f2530"/><circle cx="150" cy="30" r="3.8" fill="#1f2530"/><text x="90" y="106" font-size="16" text-anchor="middle" fill="#1f2530">Δ<tspan font-style="italic">x</tspan></text><text x="156" y="66" font-size="16" fill="#1f2530">Δ<tspan font-style="italic">y</tspan></text><text x="84" y="52" font-size="15" text-anchor="middle" fill="#2563c9" transform="rotate(-26.6 84 52)">sträckan</text></svg>
:::
:::

::: sampunkt "Vinkeln mot *x*-axeln"
- Vinkeln ligger mellan sträckan och den **vågräta** kateten.
- $\tan v = \dfrac{\Delta y}{\Delta x}$, och sedan $\tan^{-1}$.
:::

::: sampunkt "Vinkeln mot *y*-axeln"
- Vinkeln ligger mellan sträckan och den **lodräta** kateten.
- $\tan v = \dfrac{\Delta x}{\Delta y}$, och sedan $\tan^{-1}$.
- Rita alltid figuren först. Då syns vilken katet som är motstående.
:::
:::
