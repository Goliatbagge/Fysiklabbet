---
id: ma2a-3.2
title: Grafen till en andragradsfunktion
course: Matematik nivå 2a
chapter: Andragradsfunktioner
chapterNumber: 3
section: '3.2'
---

# Grafen till en andragradsfunktion

En **andragradsfunktion** kan skrivas

$$
f(x) = ax^2 + bx + c
$$

där $a$, $b$ och $c$ är tal och $a \neq 0$. Grafen är en böjd kurva som
kallas **parabel**. Den har samma form på båda sidor om en lodrät linje
genom sin högsta eller lägsta punkt.

## Talen $a$ och $c$

- Är $a$ **positivt** öppnar sig parabeln uppåt och har en lägsta punkt,
  en **minimipunkt**.
- Är $a$ **negativt** öppnar sig parabeln nedåt och har en högsta punkt,
  en **maximipunkt**.
- Talet $c$ är funktionsvärdet när $x = 0$, alltså där grafen skär
  $y$-axeln: $f(0) = a \cdot 0^2 + b \cdot 0 + c = c$.

Dra i reglagen och se hur parabeln ändras.

::: graf
titel: y = ax^2 + bx + c
uttryck: a*x^2 + b*x + c
ekvation: y = {a}x^2 + {b}x + {c}
a: 1, -3, 3, 0.5
b: -2, -6, 6, 1
c: -3, -6, 6, 1
x: -6, 6
y: -6, 6
:::

## Nollställen, symmetrilinje och extrempunkt

::: formel "Parabelns viktiga punkter"
- **Nollställen** är de $x$ där $f(x) = 0$. Där skär grafen $x$-axeln.
  De fås genom att lösa ekvationen $ax^2 + bx + c = 0$.
- **Symmetrilinjen** är den lodräta linje som delar parabeln i två
  likadana halvor. Den ligger mitt emellan nollställena:

$$
x_s = \dfrac{x_1 + x_2}{2}
$$

- **Extrempunkten** (maximipunkten eller minimipunkten) ligger på
  symmetrilinjen. Dess $y$-värde fås genom att sätta in $x_s$ i funktionen.
:::

Har funktionen inga nollställen finns symmetrilinjen ändå. Skrivs
ekvationen på formen $x^2 + px + q = 0$ ger *pq*-formeln
$x = -\dfrac{p}{2} \pm \sqrt{\ldots}$, och symmetrilinjen är talet före
$\pm$, alltså $x_s = -\dfrac{p}{2}$.

Värdemängden följer av extrempunkten. En parabel med maximipunkten
$(3, 4)$ har värdemängden $f(x) \leq 4$, om alla $x$ får sättas in.

::: exempel "Exempel 1 — Läs av i grafen"
hjälpmedel: utan
**Figuren visar grafen till en andragradsfunktion $f$.<br>a) Ange funktionens nollställen.<br>b) Ange symmetrilinjen.<br>c) Ange maximipunkten.<br>d) Ange funktionens största värde.**

::: figur
<svg viewBox="-15 -27 282 372" width="383" height="505" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="En parabel som öppnar sig nedåt. Den skär x-axeln i 1 och 5, skär y-axeln i minus 5 och har sin högsta punkt i 3 och 4."><line x1="0" y1="0" x2="0" y2="330" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="30" y1="0" x2="30" y2="330" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="60" y1="0" x2="60" y2="330" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="90" y1="0" x2="90" y2="330" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="120" y1="0" x2="120" y2="330" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="150" y1="0" x2="150" y2="330" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="180" y1="0" x2="180" y2="330" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="210" y1="0" x2="210" y2="330" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="240" y1="0" x2="240" y2="330" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0" y1="330" x2="240" y2="330" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0" y1="300" x2="240" y2="300" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0" y1="270" x2="240" y2="270" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0" y1="240" x2="240" y2="240" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0" y1="210" x2="240" y2="210" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0" y1="180" x2="240" y2="180" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0" y1="150" x2="240" y2="150" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0" y1="120" x2="240" y2="120" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0" y1="90" x2="240" y2="90" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0" y1="60" x2="240" y2="60" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0" y1="30" x2="240" y2="30" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0" y1="0" x2="240" y2="0" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="-10" y1="150" x2="256" y2="150" stroke="#1f2530" stroke-width="1.6"/><polygon points="264,150 254,145.5 254,154.5" fill="#1f2530"/><line x1="30" y1="340" x2="30" y2="-10" stroke="#1f2530" stroke-width="1.6"/><polygon points="30,-18 25.5,-8 34.5,-8" fill="#1f2530"/><text x="264" y="142" font-size="14" text-anchor="end" fill="#1f2530"><tspan font-style="italic">x</tspan></text><text x="39" y="-12" font-size="14" text-anchor="start" fill="#1f2530"><tspan font-style="italic">y</tspan></text><text x="90" y="166" font-size="12" text-anchor="middle" fill="#1f2530">2</text><text x="120" y="166" font-size="12" text-anchor="middle" fill="#1f2530">3</text><text x="150" y="166" font-size="12" text-anchor="middle" fill="#1f2530">4</text><text x="210" y="166" font-size="12" text-anchor="middle" fill="#1f2530">6</text><text x="240" y="166" font-size="12" text-anchor="middle" fill="#1f2530">7</text><text x="24" y="334" font-size="12" text-anchor="end" fill="#1f2530">−6</text><text x="24" y="304" font-size="12" text-anchor="end" fill="#1f2530">−5</text><text x="24" y="274" font-size="12" text-anchor="end" fill="#1f2530">−4</text><text x="24" y="244" font-size="12" text-anchor="end" fill="#1f2530">−3</text><text x="24" y="214" font-size="12" text-anchor="end" fill="#1f2530">−2</text><text x="24" y="184" font-size="12" text-anchor="end" fill="#1f2530">−1</text><text x="24" y="124" font-size="12" text-anchor="end" fill="#1f2530">1</text><text x="24" y="94" font-size="12" text-anchor="end" fill="#1f2530">2</text><text x="24" y="64" font-size="12" text-anchor="end" fill="#1f2530">3</text><text x="24" y="34" font-size="12" text-anchor="end" fill="#1f2530">4</text><text x="24" y="4" font-size="12" text-anchor="end" fill="#1f2530">5</text><text x="24" y="166" font-size="12" text-anchor="end" fill="#1f2530">0</text><path d="M30.0 300.0 L33.0 282.3 L36.0 265.2 L39.0 248.7 L42.0 232.8 L45.0 217.5 L48.0 202.8 L51.0 188.7 L54.0 175.2 L57.0 162.3 L60.0 150.0 L63.0 138.3 L66.0 127.2 L69.0 116.7 L72.0 106.8 L75.0 97.5 L78.0 88.8 L81.0 80.7 L84.0 73.2 L87.0 66.3 L90.0 60.0 L93.0 54.3 L96.0 49.2 L99.0 44.7 L102.0 40.8 L105.0 37.5 L108.0 34.8 L111.0 32.7 L114.0 31.2 L117.0 30.3 L120.0 30.0 L123.0 30.3 L126.0 31.2 L129.0 32.7 L132.0 34.8 L135.0 37.5 L138.0 40.8 L141.0 44.7 L144.0 49.2 L147.0 54.3 L150.0 60.0 L153.0 66.3 L156.0 73.2 L159.0 80.7 L162.0 88.8 L165.0 97.5 L168.0 106.8 L171.0 116.7 L174.0 127.2 L177.0 138.3 L180.0 150.0 L183.0 162.3 L186.0 175.2 L189.0 188.7 L192.0 202.8 L195.0 217.5 L198.0 232.8 L201.0 248.7 L204.0 265.2 L207.0 282.3 L210.0 300.0" fill="none" stroke="#2563c9" stroke-width="2.2" stroke-linejoin="round"/></svg>
:::

::: handskrift
typ: ma2a-parabelavlas
:::

::: textlosning
a) Nollställena är där grafen skär $x$-axeln.

**Svar:** $x = 1$ och $x = 5$

b) Symmetrilinjen ligger mitt emellan nollställena:

$$
x_s = \dfrac{1 + 5}{2} = 3
$$

**Svar:** $x = 3$

c) Maximipunkten ligger på symmetrilinjen. Där har grafen $y = 4$.

**Svar:** $(3, 4)$

d) Det största värdet är maximipunktens $y$-värde.

**Svar:** 4
:::
:::

::: exempel "Exempel 2 — Utan graf"
hjälpmedel: utan
**Funktionen $f$ ges av $f(x) = x^2 - 6x + 5$.<br>a) Bestäm funktionens nollställen.<br>b) Bestäm symmetrilinjen.<br>c) Bestäm extrempunkten, och avgör om det är en maximipunkt eller en minimipunkt.**

::: handskrift
typ: ma2a-parabelalg
:::

::: textlosning
a) Nollställena är lösningarna till

$$
x^2 - 6x + 5 = 0
$$

*pq*-formeln med $p = -6$ och $q = 5$ ger

$$
x = 3 \pm \sqrt{3^2 - 5} = 3 \pm \sqrt{4} = 3 \pm 2
$$

$$
x_1 = 3 + 2 = 5 \qquad x_2 = 3 - 2 = 1
$$

**Svar:** $x = 1$ och $x = 5$

b) Symmetrilinjen ligger mitt emellan nollställena:

$$
x_s = \dfrac{1 + 5}{2} = 3
$$

**Svar:** $x = 3$

c) Extrempunkten ligger på symmetrilinjen. Vi sätter in $x = 3$:

$$
f(3) = 3^2 - 6 \cdot 3 + 5 = 9 - 18 + 5 = -4
$$

Talet framför $x^2$ är positivt, så parabeln öppnar sig uppåt och
extrempunkten är en minimipunkt.

**Svar:** Minimipunkten $(3, -4)$
:::
:::

::: exempel "Exempel 3 — Symmetrin ger svaret"
hjälpmedel: utan
**Grafen till en andragradsfunktion $f(x) = ax^2 + bx + c$ går genom punkterna $(-1, 0)$, $(0, 2)$ och $(4, 0)$.<br>a) Bestäm $c$.<br>b) Bestäm $x$-koordinaten för grafens extrempunkt.<br>c) Är talet $a$ positivt eller negativt? Motivera.**

::: handskrift
typ: ma2a-trepunkt
:::

::: textlosning
a) Grafen skär $y$-axeln där $x = 0$, och där är $f(0) = c$. Punkten
$(0, 2)$ ger alltså $c = 2$.

**Svar:** $c = 2$

b) Punkterna $(-1, 0)$ och $(4, 0)$ ligger på $x$-axeln, så $x = -1$ och
$x = 4$ är nollställen. Extrempunkten ligger på symmetrilinjen, mitt
emellan dem:

$$
x_s = \dfrac{-1 + 4}{2} = 1{,}5
$$

**Svar:** $x = 1{,}5$

c) Mellan nollställena ligger grafen ovanför $x$-axeln, eftersom den går
genom $(0, 2)$. Parabeln går alltså upp och sedan ned igen, och har en
maximipunkt. Då öppnar den sig nedåt.

**Svar:** $a$ är negativt, eftersom parabeln har en maximipunkt.
:::
:::

::: sammanfattning "Sammanfattning"
::: sampunkt "Andragradsfunktion"
- $f(x) = ax^2 + bx + c$, $a \neq 0$.
- Grafen är en parabel.
- $c$: där grafen skär $y$-axeln.
:::

::: sampunkt "Talet $a$"
- $a > 0$: öppnar uppåt, minimipunkt.
- $a < 0$: öppnar nedåt, maximipunkt.
:::

::: sampunkt "Nollställen och symmetrilinje"
- Nollställen: lös $f(x) = 0$.
- $x_s = \dfrac{x_1 + x_2}{2}$
- Utan nollställen: $x_s = -\dfrac{p}{2}$.
:::

::: sampunkt "Extrempunkt"
- Ligger på symmetrilinjen.
- $y$-värdet: sätt in $x_s$.
- Ger största eller minsta värdet.
:::
:::
