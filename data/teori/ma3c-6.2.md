---
id: ma3c-6.2
title: Enhetscirkeln
course: Matematik fortsättning nivå 1c
chapter: Trigonometri och triangelsatserna
chapterNumber: 6
section: '6.2'
---

# Enhetscirkeln

I en rätvinklig triangel är sinus, cosinus och tangens kvoter mellan sidorna.
Då måste vinkeln vara mellan $0^\circ$ och $90^\circ$. Med hjälp av
enhetscirkeln kan vi definiera dem för alla vinklar.

**Enhetscirkeln** är en cirkel med radien $1$ och medelpunkten i origo.

::: figur
<svg viewBox="34 14 262 242" width="307" height="283" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="Enhetscirkeln med en sträcka från origo till punkten med koordinaterna x och y i första kvadranten. Sträckan har längden 1 och bildar vinkeln v med den positiva x-axeln. Triangelns vågräta katet är cos v och den lodräta kateten är sin v."><circle cx="150" cy="140" r="92" fill="none" stroke="#1f2530" stroke-width="1.5"/><line x1="40" y1="140" x2="262" y2="140" stroke="#1f2530" stroke-width="1.4"/><polygon points="270,140 261,135.5 261,144.5" fill="#1f2530"/><line x1="150" y1="252" x2="150" y2="26" stroke="#1f2530" stroke-width="1.4"/><polygon points="150,18 145.5,27 154.5,27" fill="#1f2530"/><text x="266" y="160" font-size="17" text-anchor="middle" fill="#1f2530"><tspan font-style="italic">x</tspan></text><text x="136" y="30" font-size="17" text-anchor="middle" fill="#1f2530"><tspan font-style="italic">y</tspan></text><line x1="150" y1="140" x2="220.5" y2="80.9" stroke="#1f2530" stroke-width="1.8"/><polyline points="211.5,140 211.5,131 220.5,131" fill="none" stroke="#1f2530" stroke-width="1.2"/><line x1="150" y1="140" x2="220.5" y2="140" stroke="#2563c9" stroke-width="3"/><line x1="220.5" y1="140" x2="220.5" y2="80.9" stroke="#2f6b34" stroke-width="3"/><path d="M176,140 A26,26 0 0 0 169.9,123.3" fill="none" stroke="#1f2530" stroke-width="1.3"/><text x="188" y="130" font-size="17" text-anchor="middle" fill="#1f2530"><tspan font-style="italic">v</tspan></text><text x="177" y="104" font-size="17" text-anchor="end" fill="#1f2530">1</text><circle cx="220.5" cy="80.9" r="4" fill="#1f2530"/><text x="186" y="160" font-size="17" text-anchor="middle" fill="#2563c9">cos <tspan font-style="italic">v</tspan></text><text x="247" y="116" font-size="17" text-anchor="start" fill="#2f6b34">sin <tspan font-style="italic">v</tspan></text><text x="228.5" y="72.9" font-size="17" text-anchor="start" fill="#1f2530">(<tspan font-style="italic">x</tspan>, <tspan font-style="italic">y</tspan>)</text></svg>
:::

En sträcka från origo till en punkt på cirkeln bildar vinkeln $v$ med den
positiva *x*-axeln. Punkten har koordinaterna $(x, y)$. Ligger den som i
figuren får vi en rätvinklig triangel där hypotenusan är cirkelns radie, $1$.
Den motstående kateten till $v$ är $y$ och den närliggande är $x$. Det ger

$$
\sin v = \frac{y}{1} = y
$$

$$
\cos v = \frac{x}{1} = x
$$

$$
\tan v = \frac{y}{x} = \frac{\sin v}{\cos v}
$$

Sinus är alltså punktens *y*-koordinat och cosinus är punktens
*x*-koordinat. Det använder vi som definition för **alla** vinklar, även när
det inte finns någon triangel att räkna i.

::: formel "Sinus, cosinus och tangens i enhetscirkeln"
Vinkeln $v$ ger en punkt $(x, y)$ på enhetscirkeln. Då är

- $\cos v = x$
- $\sin v = y$
- $\tan v = \dfrac{\sin v}{\cos v}$, om $\cos v \neq 0$.

Punkten har alltså koordinaterna $(\cos v,\ \sin v)$.
:::

## Vinklar av alla storlekar

Vinkeln mäts från den positiva *x*-axeln.

- En **positiv** vinkel vrids **moturs**.
- En **negativ** vinkel vrids **medurs**.
- Ett helt varv är $360^\circ$. Därför ger $v + 360^\circ$ samma punkt som
  $v$, och sinus och cosinus får samma värden.

Vinklarna $v$ och $-v$ vrids lika mycket åt var sitt håll. Därför är
punkterna varandras spegelbilder i *x*-axeln, som i figuren nedan.

::: figur
<svg viewBox="34 14 244 242" width="285" height="283" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="Enhetscirkeln med vinkeln v moturs till en punkt ovanför x-axeln och vinkeln minus v medurs till punktens spegelbild under x-axeln."><circle cx="150" cy="140" r="92" fill="none" stroke="#1f2530" stroke-width="1.5"/><line x1="40" y1="140" x2="262" y2="140" stroke="#1f2530" stroke-width="1.4"/><polygon points="270,140 261,135.5 261,144.5" fill="#1f2530"/><line x1="150" y1="252" x2="150" y2="26" stroke="#1f2530" stroke-width="1.4"/><polygon points="150,18 145.5,27 154.5,27" fill="#1f2530"/><text x="266" y="160" font-size="17" text-anchor="middle" fill="#1f2530"><tspan font-style="italic">x</tspan></text><text x="136" y="30" font-size="17" text-anchor="middle" fill="#1f2530"><tspan font-style="italic">y</tspan></text><line x1="209.1" y1="69.5" x2="209.1" y2="210.5" stroke="#1f2530" stroke-width="1" stroke-dasharray="4 4"/><line x1="150" y1="140" x2="209.1" y2="69.5" stroke="#1f2530" stroke-width="1.8"/><line x1="150" y1="140" x2="209.1" y2="210.5" stroke="#1f2530" stroke-width="1.8"/><path d="M178,140 A28,28 0 0 0 168,118.6" fill="none" stroke="#2563c9" stroke-width="1.5"/><path d="M178,140 A28,28 0 0 1 168,161.4" fill="none" stroke="#c8324a" stroke-width="1.5"/><text x="190" y="128" font-size="17" text-anchor="middle" fill="#2563c9"><tspan font-style="italic">v</tspan></text><text x="193" y="164" font-size="17" text-anchor="middle" fill="#c8324a">−<tspan font-style="italic">v</tspan></text><circle cx="209.1" cy="69.5" r="4" fill="#2563c9"/><circle cx="209.1" cy="210.5" r="4" fill="#c8324a"/></svg>
:::

Punkterna har samma *x*-koordinat, men *y*-koordinaten byter tecken:

$$
\cos(-v) = \cos v
$$

$$
\sin(-v) = -\sin v
$$

::: exempel "Exempel 1 — Läs av i enhetscirkeln (Mellan)"
hjälpmedel: räknare
**Punkten $(0{,}51;\ 0{,}86)$ på enhetscirkeln motsvarar vinkeln $v$. Bestäm<br>a)&nbsp;$\cos v$&emsp;&emsp;b)&nbsp;$\sin v$&emsp;&emsp;c)&nbsp;$\tan v$&emsp;&emsp;d)&nbsp;$v$&emsp;&emsp;e)&nbsp;$\sin 419{,}3^\circ$&emsp;&emsp;f)&nbsp;$\sin(-59{,}3^\circ)$<br>Avrunda tangensvärdet till två decimaler och vinkeln till en decimal.**

::: figur
<svg viewBox="34 14 280 242" width="328" height="283" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="Enhetscirkeln med punkten vars koordinater är 0,51 och 0,86. Sträckan från origo till punkten bildar vinkeln v med den positiva x-axeln."><circle cx="150" cy="140" r="92" fill="none" stroke="#1f2530" stroke-width="1.5"/><line x1="40" y1="140" x2="262" y2="140" stroke="#1f2530" stroke-width="1.4"/><polygon points="270,140 261,135.5 261,144.5" fill="#1f2530"/><line x1="150" y1="252" x2="150" y2="26" stroke="#1f2530" stroke-width="1.4"/><polygon points="150,18 145.5,27 154.5,27" fill="#1f2530"/><text x="266" y="160" font-size="17" text-anchor="middle" fill="#1f2530"><tspan font-style="italic">x</tspan></text><text x="136" y="30" font-size="17" text-anchor="middle" fill="#1f2530"><tspan font-style="italic">y</tspan></text><line x1="150" y1="140" x2="196.9" y2="60.9" stroke="#1f2530" stroke-width="1.8"/><path d="M176,140 A26,26 0 0 0 163.3,117.6" fill="none" stroke="#1f2530" stroke-width="1.3"/><text x="186" y="126" font-size="17" text-anchor="middle" fill="#1f2530"><tspan font-style="italic">v</tspan></text><circle cx="196.9" cy="60.9" r="4" fill="#2563c9"/><text x="205.9" y="55.9" font-size="17" text-anchor="start" fill="#1f2530">(0,51; 0,86)</text></svg>
:::

::: handskrift
typ: enhetscirkelavlas
:::

::: textlosning
**a)** Cosinus är punktens *x*-koordinat.

**Svar:** $0{,}51$

**b)** Sinus är punktens *y*-koordinat.

**Svar:** $0{,}86$

**c)** Tangens är sinus delat med cosinus:

$$
\tan v = \frac{\sin v}{\cos v} = \frac{0{,}86}{0{,}51} = 1{,}686\ldots \approx 1{,}69
$$

**Svar:** $1{,}69$

**d)** Vi känner sinusvärdet, och punkten ligger i första kvadranten. Då ger
den inversa funktionen vinkeln:

$$
v = \sin^{-1}(0{,}86) = 59{,}316\ldots^\circ \approx 59{,}3^\circ
$$

**Svar:** $59{,}3^\circ$

**e)** Vinkeln är större än ett helt varv. Vi drar bort $360^\circ$ och får en
vinkel som ger samma punkt:

$$
419{,}3^\circ - 360^\circ = 59{,}3^\circ
$$

Det är vinkeln från d), så sinusvärdet är detsamma som i b).

$$
\sin 419{,}3^\circ = \sin 59{,}3^\circ = 0{,}86
$$

**Svar:** $0{,}86$

**f)** Vinkeln vrids $59{,}3^\circ$ medurs. Punkten blir spegelbilden i
*x*-axeln, så *y*-koordinaten byter tecken:

::: figur
<svg viewBox="34 14 294 242" width="344" height="283" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="Enhetscirkeln med vinkeln minus 59,3 grader, medurs från den positiva x-axeln. Punktens koordinater är 0,51 och minus 0,86."><circle cx="150" cy="140" r="92" fill="none" stroke="#1f2530" stroke-width="1.5"/><line x1="40" y1="140" x2="262" y2="140" stroke="#1f2530" stroke-width="1.4"/><polygon points="270,140 261,135.5 261,144.5" fill="#1f2530"/><line x1="150" y1="252" x2="150" y2="26" stroke="#1f2530" stroke-width="1.4"/><polygon points="150,18 145.5,27 154.5,27" fill="#1f2530"/><text x="266" y="160" font-size="17" text-anchor="middle" fill="#1f2530"><tspan font-style="italic">x</tspan></text><text x="136" y="30" font-size="17" text-anchor="middle" fill="#1f2530"><tspan font-style="italic">y</tspan></text><line x1="150" y1="140" x2="196.9" y2="219.1" stroke="#1f2530" stroke-width="1.8"/><path d="M174,140 A24,24 0 0 1 162.3,160.6" fill="none" stroke="#1f2530" stroke-width="1.3"/><text x="206" y="165" font-size="17" text-anchor="middle" fill="#1f2530">−59,3°</text><circle cx="196.9" cy="219.1" r="4" fill="#c8324a"/><text x="205.9" y="233.1" font-size="17" text-anchor="start" fill="#1f2530">(0,51; −0,86)</text></svg>
:::

$$
\sin(-59{,}3^\circ) = -\sin 59{,}3^\circ = -0{,}86
$$

**Svar:** $-0{,}86$
:::
:::

## Tecknen i de fyra kvadranterna

Axlarna delar in koordinatsystemet i fyra kvadranter, som räknas moturs. I
vilken kvadrant punkten ligger avgör om sinus och cosinus är positiva eller
negativa. Figuren visar tecknen.

::: figur
<svg viewBox="8 14 284 242" width="332" height="283" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="Enhetscirkeln med de fyra kvadranterna. I första kvadranten är cosinus och sinus positiva. I andra är cosinus negativt och sinus positivt. I tredje är båda negativa. I fjärde är cosinus positivt och sinus negativt."><circle cx="150" cy="140" r="92" fill="none" stroke="#1f2530" stroke-width="1.5"/><line x1="40" y1="140" x2="262" y2="140" stroke="#1f2530" stroke-width="1.4"/><polygon points="270,140 261,135.5 261,144.5" fill="#1f2530"/><line x1="150" y1="252" x2="150" y2="26" stroke="#1f2530" stroke-width="1.4"/><polygon points="150,18 145.5,27 154.5,27" fill="#1f2530"/><text x="266" y="160" font-size="17" text-anchor="middle" fill="#1f2530"><tspan font-style="italic">x</tspan></text><text x="136" y="30" font-size="17" text-anchor="middle" fill="#1f2530"><tspan font-style="italic">y</tspan></text><text x="190" y="100" font-size="17" text-anchor="middle" fill="#2563c9">cos +</text><text x="190" y="120" font-size="17" text-anchor="middle" fill="#2f6b34">sin +</text><text x="108" y="100" font-size="17" text-anchor="middle" fill="#2563c9">cos −</text><text x="108" y="120" font-size="17" text-anchor="middle" fill="#2f6b34">sin +</text><text x="108" y="168" font-size="17" text-anchor="middle" fill="#2563c9">cos −</text><text x="108" y="188" font-size="17" text-anchor="middle" fill="#2f6b34">sin −</text><text x="190" y="168" font-size="17" text-anchor="middle" fill="#2563c9">cos +</text><text x="190" y="188" font-size="17" text-anchor="middle" fill="#2f6b34">sin −</text><text x="222" y="66" font-size="17" text-anchor="start" fill="#1f2530">första</text><text x="78" y="66" font-size="17" text-anchor="end" fill="#1f2530">andra</text><text x="78" y="226" font-size="17" text-anchor="end" fill="#1f2530">tredje</text><text x="222" y="226" font-size="17" text-anchor="start" fill="#1f2530">fjärde</text></svg>
:::

Till vänster om *y*-axeln är *x*-koordinaten negativ, och då är cosinus
negativt. Under *x*-axeln är *y*-koordinaten negativ, och då är sinus
negativt. Tangens är positivt när sinus och cosinus har samma tecken.

Känner vi koordinaterna för en vinkel i första kvadranten kan vi därför
bestämma sinus och cosinus för motsvarande vinklar i de andra kvadranterna.

::: exempel "Exempel 2 — Samma koordinater med andra tecken (Mellan)"
hjälpmedel: utan
**Punkten för vinkeln $25^\circ$ på enhetscirkeln har koordinaterna $(0{,}91;\ 0{,}42)$. Bestäm utan räknare<br>a)&nbsp;$\sin 155^\circ$&emsp;&emsp;b)&nbsp;$\cos 205^\circ$&emsp;&emsp;c)&nbsp;$\cos 335^\circ$**

::: figur
<svg viewBox="39 14 299 242" width="350" height="283" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="Enhetscirkeln med punkten för vinkeln 25 grader. Punktens koordinater är 0,91 och 0,42."><circle cx="150" cy="140" r="92" fill="none" stroke="#1f2530" stroke-width="1.5"/><line x1="40" y1="140" x2="262" y2="140" stroke="#1f2530" stroke-width="1.4"/><polygon points="270,140 261,135.5 261,144.5" fill="#1f2530"/><line x1="150" y1="252" x2="150" y2="26" stroke="#1f2530" stroke-width="1.4"/><polygon points="150,18 145.5,27 154.5,27" fill="#1f2530"/><text x="266" y="160" font-size="17" text-anchor="middle" fill="#1f2530"><tspan font-style="italic">x</tspan></text><text x="136" y="30" font-size="17" text-anchor="middle" fill="#1f2530"><tspan font-style="italic">y</tspan></text><line x1="150" y1="140" x2="233.4" y2="101.1" stroke="#1f2530" stroke-width="1.8"/><path d="M184,140 A34,34 0 0 0 180.8,125.6" fill="none" stroke="#1f2530" stroke-width="1.3"/><text x="208" y="133" font-size="17" text-anchor="middle" fill="#1f2530">25°</text><circle cx="233.4" cy="101.1" r="4" fill="#1f2530"/><text x="241.4" y="97.1" font-size="17" text-anchor="start" fill="#1f2530">(0,91; 0,42)</text></svg>
:::

::: handskrift
typ: enhetscirkelspegling
:::

::: textlosning
Vi markerar punkterna för de tre vinklarna. Alla ligger $25^\circ$ från
*x*-axeln, så avstånden till axlarna är desamma. Bara tecknen skiljer.

::: figur
<svg viewBox="12 14 276 242" width="323" height="283" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="Enhetscirkeln med punkterna för 25, 155, 205 och 335 grader. De är hörn i en rektangel med mittpunkten i origo."><circle cx="150" cy="140" r="92" fill="none" stroke="#1f2530" stroke-width="1.5"/><line x1="40" y1="140" x2="262" y2="140" stroke="#1f2530" stroke-width="1.4"/><polygon points="270,140 261,135.5 261,144.5" fill="#1f2530"/><line x1="150" y1="252" x2="150" y2="26" stroke="#1f2530" stroke-width="1.4"/><polygon points="150,18 145.5,27 154.5,27" fill="#1f2530"/><text x="266" y="160" font-size="17" text-anchor="middle" fill="#1f2530"><tspan font-style="italic">x</tspan></text><text x="136" y="30" font-size="17" text-anchor="middle" fill="#1f2530"><tspan font-style="italic">y</tspan></text><polyline points="233.4,101.1 66.6,101.1 66.6,178.9 233.4,178.9 233.4,101.1" fill="none" stroke="#1f2530" stroke-width="1.2" stroke-dasharray="4 4"/><line x1="150" y1="140" x2="233.4" y2="101.1" stroke="#1f2530" stroke-width="1.8"/><line x1="150" y1="140" x2="66.6" y2="101.1" stroke="#2563c9" stroke-width="1.6"/><circle cx="66.6" cy="101.1" r="4" fill="#2563c9"/><text x="57.6" y="98.1" font-size="17" text-anchor="end" fill="#2563c9">155°</text><line x1="150" y1="140" x2="66.6" y2="178.9" stroke="#2563c9" stroke-width="1.6"/><circle cx="66.6" cy="178.9" r="4" fill="#2563c9"/><text x="57.6" y="193.9" font-size="17" text-anchor="end" fill="#2563c9">205°</text><line x1="150" y1="140" x2="233.4" y2="178.9" stroke="#2563c9" stroke-width="1.6"/><circle cx="233.4" cy="178.9" r="4" fill="#2563c9"/><text x="242.4" y="193.9" font-size="17" text-anchor="start" fill="#2563c9">335°</text><circle cx="233.4" cy="101.1" r="4" fill="#1f2530"/><text x="242.4" y="98.1" font-size="17" text-anchor="start" fill="#1f2530">25°</text></svg>
:::

**a)** $155^\circ = 180^\circ - 25^\circ$. Punkten ligger i andra kvadranten,
lika högt upp som punkten för $25^\circ$:

$$
\sin 155^\circ = \sin 25^\circ = 0{,}42
$$

**Svar:** $0{,}42$

**b)** $205^\circ = 180^\circ + 25^\circ$. Punkten ligger ett halvt varv från
punkten för $25^\circ$, i tredje kvadranten. Där är *x*-koordinaten negativ:

$$
\cos 205^\circ = -\cos 25^\circ = -0{,}91
$$

**Svar:** $-0{,}91$

**c)** $335^\circ = 360^\circ - 25^\circ$. Punkten ligger i fjärde kvadranten,
rakt under punkten för $25^\circ$. Då är *x*-koordinaten densamma:

$$
\cos 335^\circ = \cos 25^\circ = 0{,}91
$$

**Svar:** $0{,}91$
:::
:::

::: sammanfattning "Sammanfattning"

::: sampunkt "Enhetscirkeln"
- **Enhetscirkeln** har radien $1$ och medelpunkten i origo.
- Punkten för vinkeln $v$ har koordinaterna $(\cos v,\ \sin v)$.
- Det gäller för **alla** vinklar, inte bara dem i en rätvinklig triangel.

::: figur
<svg viewBox="30 8 240 128" width="281" height="150" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" style="--sam-fig-h: 9em" aria-label="Övre halvan av enhetscirkeln. Punkten vid vinkeln v har x-koordinaten cos v och y-koordinaten sin v."><path d="M50,112 A80,80 0 0 1 210,112" fill="none" stroke="#1f2530" stroke-width="1.5"/><line x1="36" y1="112" x2="238" y2="112" stroke="#1f2530" stroke-width="1.4"/><polygon points="246,112 237,107.5 237,116.5" fill="#1f2530"/><line x1="130" y1="122" x2="130" y2="20" stroke="#1f2530" stroke-width="1.4"/><polygon points="130,12 125.5,21 134.5,21" fill="#1f2530"/><text x="242" y="131" font-size="17" text-anchor="middle" fill="#1f2530"><tspan font-style="italic">x</tspan></text><text x="117" y="24" font-size="17" text-anchor="middle" fill="#1f2530"><tspan font-style="italic">y</tspan></text><line x1="130" y1="112" x2="188.5" y2="57.5" stroke="#1f2530" stroke-width="1.8"/><line x1="130" y1="112" x2="188.5" y2="112" stroke="#2563c9" stroke-width="3"/><line x1="188.5" y1="112" x2="188.5" y2="57.5" stroke="#2f6b34" stroke-width="3"/><path d="M152,112 A22,22 0 0 0 146.1,97" fill="none" stroke="#1f2530" stroke-width="1.3"/><text x="162" y="104" font-size="17" text-anchor="middle" fill="#1f2530"><tspan font-style="italic">v</tspan></text><text x="152" y="78" font-size="17" text-anchor="end" fill="#1f2530">1</text><circle cx="188.5" cy="57.5" r="4" fill="#1f2530"/><text x="162" y="131" font-size="17" text-anchor="middle" fill="#2563c9">cos <tspan font-style="italic">v</tspan></text><text x="216" y="80" font-size="17" text-anchor="start" fill="#2f6b34">sin <tspan font-style="italic">v</tspan></text></svg>
:::
:::

::: sampunkt "Definitionerna"
- $\cos v$ är punktens *x*-koordinat.
- $\sin v$ är punktens *y*-koordinat.
- $\tan v = \dfrac{\sin v}{\cos v}$, om $\cos v \neq 0$.
- Cosinus är negativt till vänster om *y*-axeln. Sinus är negativt under *x*-axeln.
:::

::: sampunkt "Vinklar"
- Vinkeln mäts från den positiva *x*-axeln.
- **Positiv** vinkel vrids moturs, **negativ** vinkel medurs.
- Hela varv ändrar inget: $v$ och $v + 360^\circ$ ger samma punkt.
:::

::: sampunkt "Samma avstånd till axlarna"
- $-v$ är spegelbilden i *x*-axeln: $\cos(-v) = \cos v$ och $\sin(-v) = -\sin v$.
- $180^\circ - v$ är spegelbilden i *y*-axeln. Sinus är lika, cosinus byter tecken.
- $180^\circ + v$ ligger ett halvt varv bort. Båda byter tecken.
:::

:::
