---
id: ma3c-6.4
title: Trigonometriska ekvationer med tangens
course: Matematik fortsättning nivå 1c
chapter: Trigonometri och triangelsatserna
chapterNumber: 6
section: '6.4'
---

# Trigonometriska ekvationer med tangens

Ekvationer med sinus och cosinus löser vi med en vågrät eller en lodrät linje
i enhetscirkeln. Nu löser vi ekvationer av typen $\tan v = a$. Också där hjälper
en linje oss att hitta alla lösningar.

## Tangens är linjens lutning

Vinkeln $v$ ger punkten $(x, y)$ på enhetscirkeln, där $x = \cos v$ och
$y = \sin v$. Vi drar en rät linje genom origo och punkten. Linjens
riktningskoefficient är

$$
k = \frac{y}{x} = \frac{\sin v}{\cos v} = \tan v
$$

Värdet av $\tan v$ är alltså linjens lutning.

::: figur
<svg viewBox="-12 14 290 242" width="339" height="283" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="Enhetscirkeln med en rät linje genom origo. Linjen skär cirkeln i två punkter mitt emot varandra. Den ena hör till vinkeln v och den andra till vinkeln v plus 180 grader."><circle cx="150" cy="140" r="92" fill="none" stroke="#1f2530" stroke-width="1.5"/><line x1="40" y1="140" x2="262" y2="140" stroke="#1f2530" stroke-width="1.4"/><polygon points="270,140 261,135.5 261,144.5" fill="#1f2530"/><line x1="150" y1="252" x2="150" y2="26" stroke="#1f2530" stroke-width="1.4"/><polygon points="150,18 145.5,27 154.5,27" fill="#1f2530"/><text x="266" y="160" font-size="17" text-anchor="middle" fill="#1f2530"><tspan font-style="italic">x</tspan></text><text x="136" y="30" font-size="17" text-anchor="middle" fill="#1f2530"><tspan font-style="italic">y</tspan></text><line x1="54.3" y1="207" x2="245.7" y2="73" stroke="#c8324a" stroke-width="2"/><path d="M192,140 A42,42 0 0 0 184.4,115.9" fill="none" stroke="#1f2530" stroke-width="1.4"/><path d="M174,140 A24,24 0 1 0 130.3,153.8" fill="none" stroke="#2563c9" stroke-width="1.4"/><text x="206" y="130" font-size="17" text-anchor="middle" fill="#1f2530"><tspan font-style="italic">v</tspan></text><text x="59" y="187" font-size="17" text-anchor="end" fill="#2563c9"><tspan font-style="italic">v</tspan> + 180°</text><circle cx="225.4" cy="87.2" r="4" fill="#1f2530"/><circle cx="74.6" cy="192.8" r="4" fill="#2563c9"/><text x="243.4" y="105.2" font-size="17" text-anchor="start" fill="#1f2530">(<tspan font-style="italic">x</tspan>, <tspan font-style="italic">y</tspan>)</text></svg>
:::

Linjen skär cirkeln i två punkter, med ett halvt varv emellan. Eftersom båda
ligger på samma linje har vinklarna $v$ och $v + 180^\circ$ samma tangensvärde.

Tangensvärdena upprepas alltså efter $180^\circ$. Vi säger att tangens har
**perioden** $180^\circ$. Sinus och cosinus upprepas först efter ett helt varv,
så de har perioden $360^\circ$.

::: formel "Perioden för sinus, cosinus och tangens"
$$
\sin(v + 360^\circ) = \sin v
$$

$$
\cos(v + 360^\circ) = \cos v
$$

$$
\tan(v + 180^\circ) = \tan v
$$

::: härledning "Härledning — perioden för tangens"
Punkten för $v + 180^\circ$ ligger ett halvt varv från punkten för $v$, på
andra sidan origo. Båda koordinaterna byter därför tecken:

$$
\sin(v + 180^\circ) = -\sin v
$$

$$
\cos(v + 180^\circ) = -\cos v
$$

Tangens är sinus delat med cosinus. Det ger

$$
\tan(v + 180^\circ) = \frac{\sin(v + 180^\circ)}{\cos(v + 180^\circ)} = \frac{-\sin v}{-\cos v} = \frac{\sin v}{\cos v} = \tan v
$$

Tangensvärdet upprepas alltså efter $180^\circ$.
:::
:::

En linje genom origo kan ha vilken lutning som helst. Därför har ekvationen
$\tan v = a$ lösningar för **alla** värden på $a$. För sinus och cosinus måste
$a$ ligga mellan $-1$ och $1$.

::: tips "Lös en tangensekvation"
1. Lös ut $\tan v$.
2. Bestäm en vinkel med den inversa funktionen, $\tan^{-1}$.
3. Lägg till eller dra ifrån $180^\circ$ tills du har alla lösningar i intervallet.
:::

::: exempel "Exempel 1 — Lös en tangensekvation (Grund)"
hjälpmedel: räknare
**Lös ekvationen $\tan v = 2$ i intervallet $0^\circ \leq v \leq 360^\circ$. Avrunda till en decimal.**

::: handskrift
typ: tangensekvation3c
:::

::: textlosning
Den inversa funktionen ger den ena vinkeln.

$$
v_1 = \tan^{-1}(2) = 63{,}434\ldots^\circ \approx 63{,}4^\circ
$$

Nästa lösning ligger ett halvt varv längre fram.

$$
v_2 = 63{,}434\ldots^\circ + 180^\circ = 243{,}434\ldots^\circ \approx 243{,}4^\circ
$$

Ytterligare $180^\circ$ ger en vinkel som är större än $360^\circ$. Den ligger
utanför intervallet.

**Svar:** $v_1 \approx 63{,}4^\circ$ och $v_2 \approx 243{,}4^\circ$
:::
:::

::: exempel "Exempel 2 — Tangensvärdet är negativt (Mellan)"
hjälpmedel: räknare
**Lös ekvationen $2\tan v + 5 = 2$ i intervallet $0^\circ \leq v \leq 360^\circ$. Avrunda till en decimal.**

::: handskrift
typ: tangensnegativ
:::

::: textlosning
Vi löser först ut $\tan v$.

$$
2\tan v + 5 \mathbin{\boldsymbol{-}} \boldsymbol{5} = 2 \mathbin{\boldsymbol{-}} \boldsymbol{5}
$$

$$
2\tan v = -3
$$

$$
\frac{2\tan v}{\boldsymbol{2}} = \frac{-3}{\boldsymbol{2}}
$$

$$
\tan v = -1{,}5
$$

Den inversa funktionen ger

$$
\tan^{-1}(-1{,}5) = -56{,}309\ldots^\circ
$$

Vinkeln är negativ och ligger utanför intervallet. Vi lägger till $180^\circ$
tills vi har alla lösningar i intervallet.

$$
v_1 = -56{,}309\ldots^\circ + 180^\circ = 123{,}690\ldots^\circ \approx 123{,}7^\circ
$$

$$
v_2 = 123{,}690\ldots^\circ + 180^\circ = 303{,}690\ldots^\circ \approx 303{,}7^\circ
$$

Rimligt: tangens är negativt i andra och fjärde kvadranten, och där ligger
vinklarna.

**Svar:** $v_1 \approx 123{,}7^\circ$ och $v_2 \approx 303{,}7^\circ$
:::
:::

## Både sinus och cosinus i ekvationen

Ibland innehåller en ekvation både $\sin v$ och $\cos v$. Om vi dividerar med
$\cos v$ kan vi använda att $\dfrac{\sin v}{\cos v} = \tan v$ och få en
tangensekvation. Vi får bara dividera med $\cos v$ om det inte är noll, så det
måste vi kontrollera först.

::: exempel "Exempel 3 — Skriv om till en tangensekvation (Mellan)"
hjälpmedel: räknare
**Lös ekvationen $5\sin v = 2\cos v$ i intervallet $0^\circ \leq v \leq 360^\circ$. Avrunda till en decimal.**

::: handskrift
typ: sinuscosinuskvot
:::

::: textlosning
Kan $\cos v$ vara noll? Då är $\sin v = 1$ eller $\sin v = -1$. Vänsterledet
blir $5$ eller $-5$, men högerledet blir $0$. Det är alltså ingen lösning, och
vi kan dividera med $\cos v$.

$$
\frac{5\sin v}{\boldsymbol{\cos v}} = \frac{2\cos v}{\boldsymbol{\cos v}}
$$

$$
5\tan v = 2
$$

$$
\frac{5\tan v}{\boldsymbol{5}} = \frac{2}{\boldsymbol{5}}
$$

$$
\tan v = 0{,}4
$$

Nu löser vi tangensekvationen.

$$
v_1 = \tan^{-1}(0{,}4) = 21{,}801\ldots^\circ \approx 21{,}8^\circ
$$

$$
v_2 = 21{,}801\ldots^\circ + 180^\circ = 201{,}801\ldots^\circ \approx 201{,}8^\circ
$$

**Svar:** $v_1 \approx 21{,}8^\circ$ och $v_2 \approx 201{,}8^\circ$
:::
:::

::: sammanfattning "Sammanfattning"

::: sampunkt "Perioden"
- Perioden är vinkeln man vrider innan värdena upprepas.
- Sinus och cosinus har perioden $360^\circ$.
- Tangens har perioden $180^\circ$.
:::

::: sampunkt "Tangens är en lutning"
- $\tan v = \dfrac{y}{x}$ är lutningen hos linjen genom origo och punkten.
- Vinklarna $v$ och $v + 180^\circ$ ger **samma linje**.

::: figur
<svg viewBox="0 2 162 104" width="220" height="141" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="Enhetscirkeln med en linje genom origo. Punkten för vinkeln v och punkten för vinkeln v plus 180 grader ligger på samma linje, så tangensvärdet är detsamma."><line x1="44" y1="58" x2="146" y2="58" stroke="#1f2530" stroke-width="1.4" stroke-linecap="butt"/><polygon points="154,58 146,61.6 146,54.4" fill="#1f2530"/><line x1="96" y1="108" x2="96" y2="10" stroke="#1f2530" stroke-width="1.4" stroke-linecap="butt"/><polygon points="96,2 99.6,10 92.4,10" fill="#1f2530"/><text x="152" y="73" text-anchor="middle" font-size="14" fill="#1f2530"><tspan font-style="italic">x</tspan></text><text x="90" y="11" text-anchor="end" font-size="14" fill="#1f2530"><tspan font-style="italic">y</tspan></text><circle cx="96" cy="58" r="42" fill="none" stroke="#1f2530" stroke-width="1.6"/><line x1="50.1" y1="90.1" x2="141.9" y2="25.9" stroke="#c8324a" stroke-width="2"/><path d="M 113 58 A 17 17 0 0 0 109.9 48.3" fill="none" stroke="#1f2530" stroke-width="1.4"/><path d="M 105 58 A 9 9 0 1 0 88.6 63.2" fill="none" stroke="#2563c9" stroke-width="1.4"/><text x="120.5" y="55.1" text-anchor="middle" font-size="14" fill="#1f2530"><tspan font-style="italic">v</tspan></text><circle cx="130.4" cy="33.9" r="3.4" fill="#1f2530"/><circle cx="61.6" cy="82.1" r="3.4" fill="#2563c9"/><text x="50.6" y="98.1" text-anchor="end" font-size="14" fill="#2563c9"><tspan font-style="italic">v</tspan> + 180°</text></svg>
:::
:::

::: sampunkt "Lösa en tangensekvation"
1. Lös ut $\tan v$.
2. Bestäm en vinkel med $\tan^{-1}$.
3. Lägg till eller dra ifrån $180^\circ$ tills du har alla lösningar i intervallet.
- Ekvationen $\tan v = a$ har lösningar för alla $a$.
:::

::: sampunkt "Tre sorters ekvationer"
- $\sin v = a$: andra lösningen är $180^\circ - v_1$.
- $\cos v = a$: andra lösningen är $360^\circ - v_1$.
- $\tan v = a$: andra lösningen är $v_1 + 180^\circ$.
- Både $\sin v$ och $\cos v$: dividera med $\cos v$ om det inte kan vara noll.
:::

:::
