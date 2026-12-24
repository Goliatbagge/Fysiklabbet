---
id: ma3c-1.3
title: Förkortning och förlängning av rationella uttryck
course: Matematik fortsättning nivå 1c
chapter: Rationella uttryck och gränsvärden
chapterNumber: 1
section: '1.3'
---

# Förkortning och förlängning av rationella uttryck

Ett **rationellt uttryck** är ett bråk där täljaren och nämnaren är polynom,
till exempel

$$
\frac{x + 3}{8}
$$

$$
\frac{5x^2 - 5x}{3x - 3}
$$

Rationella uttryck förkortas och förlängs på samma sätt som vanliga bråk. Att
**förlänga** är att multiplicera täljaren och nämnaren med samma tal eller
uttryck. Att **förkorta** är att dividera täljaren och nämnaren med en gemensam
faktor. Uttryckets **värde ändras inte**, bara sättet att skriva det.

Vi börjar med två vanliga bråk och går sedan över till uttryck med $x$.

::: exempel "Exempel 1 — Förläng ett bråk (Grund)"
hjälpmedel: utan
**Förläng $\dfrac{3}{4}$ med 5.**

::: handskrift
typ: forlangfem
:::

::: textlosning
Vi multiplicerar både täljaren och nämnaren med 5:

$$
\frac{3}{4} = \frac{3 \cdot 5}{4 \cdot 5} = \frac{15}{20}
$$

**Svar:** $\dfrac{15}{20}$
:::
:::

::: exempel "Exempel 2 — Förkorta ett bråk (Grund)"
hjälpmedel: utan
**Förkorta $\dfrac{14}{21}$ så långt som möjligt.**

::: handskrift
typ: forkortafjorton
:::

::: textlosning
*Alternativ 1:* Den största gemensamma delaren till 14 och 21 är 7. Vi dividerar
täljaren och nämnaren med 7:

$$
\frac{14}{21} = \frac{\;\dfrac{14}{7}\rule[-1.1em]{0pt}{1em}\;}{\;\dfrac{21}{7}\rule{0pt}{1.7em}\;} = \frac{2}{3}
$$

*Alternativ 2:* Vi delar upp täljaren och nämnaren i primtalsfaktorer. Faktorn 7
finns i båda, så vi förkortar med den:

$$
\frac{14}{21} = \frac{2 \cdot 7}{3 \cdot 7} = \frac{2}{3}
$$

**Svar:** $\dfrac{2}{3}$
:::
:::

Det andra sättet är det vi har nytta av när bråket innehåller $x$: skriv täljaren
och nämnaren som produkter, så syns de gemensamma faktorerna.

## Förlänga ett rationellt uttryck

När vi förlänger med ett uttryck som har flera termer sätter vi parentes om det,
och även om täljaren och nämnaren när de har flera termer. Annars multipliceras
inte alla termer.

::: exempel "Exempel 3 — Förläng ett rationellt uttryck (Grund)"
hjälpmedel: utan
**Förläng $\dfrac{x + 3}{8}$ med $(x - 2)$. Svara i faktoriserad form och i
utvecklad form.**

::: handskrift
typ: forlangrationellt
:::

::: textlosning
Vi multiplicerar både täljaren och nämnaren med $(x - 2)$:

$$
\frac{x + 3}{8} = \frac{(x + 3)(x - 2)}{8(x - 2)}
$$

Det är den faktoriserade formen. Vi utvecklar täljaren:

$$
(x + 3)(x - 2) = x^2 - 2x + 3x - 6 = x^2 + x - 6
$$

Vi utvecklar nämnaren:

$$
8(x - 2) = 8x - 16
$$

Den utvecklade formen är alltså

$$
\frac{(x + 3)(x - 2)}{8(x - 2)} = \frac{x^2 + x - 6}{8x - 16}
$$

**Svar:** Faktoriserad form: $\dfrac{(x + 3)(x - 2)}{8(x - 2)}$. Utvecklad form:
$\dfrac{x^2 + x - 6}{8x - 16}$.
:::
:::

## Förkorta ett rationellt uttryck

Bara **faktorer** får förkortas, aldrig enskilda termer. Därför måste täljaren och
nämnaren skrivas som produkter innan vi förkortar. Nu har vi tre metoder för att
faktorisera ett polynom.

::: tips "Faktorisera"
1. Bryt ut den största gemensamma faktorn.
2. Använd konjugatregeln eller någon av kvadreringsreglerna baklänges.
3. Bestäm polynomets nollställen. Nollstället $x_1$ ger faktorn $(x - x_1)$.
:::

Bryt alltid ut först. Den tredje metoden använder vi när de två andra inte räcker.
Kom ihåg att koefficienten $k$ framför $x$-termen med högst exponent också ska vara
med: $p(x) = k(x - x_1)(x - x_2)$ för ett andragradspolynom.

::: formel "Nämnaren får aldrig vara 0"
Ett rationellt uttryck är inte definierat för de $x$ där nämnaren är 0.
:::

Uttrycket $\dfrac{5x^2 - 5x}{3x - 3}$ är alltså inte definierat för $x = 1$, eftersom
$3 \cdot 1 - 3 = 0$. Det gäller även efter en förkortning: det förkortade uttrycket är
lika med det ursprungliga för alla $x$ där det ursprungliga är definierat.

::: exempel "Exempel 4 — Förkorta rationella uttryck (Mellan)"
hjälpmedel: utan
**Förkorta så långt som möjligt<br>a)&nbsp;$\dfrac{35x^3}{30x^5}$&emsp;&emsp;b)&nbsp;$\dfrac{5x^2 - 5x}{3x - 3}$&emsp;&emsp;c)&nbsp;$\dfrac{x^2 - 8x + 7}{x - 1}$**

::: handskrift
typ: forkortarationella
:::

::: textlosning
**a)** Täljaren och nämnaren har en enda term var och är redan produkter. Vi skriver
ut alla faktorer:

$$
\frac{35x^3}{30x^5} = \frac{7 \cdot 5 \cdot x \cdot x \cdot x}{6 \cdot 5 \cdot x \cdot x \cdot x \cdot x \cdot x}
$$

Faktorn 5 och tre stycken $x$ finns i både täljaren och nämnaren. Vi förkortar med
dem:

$$
\frac{35x^3}{30x^5} = \frac{7}{6 \cdot x \cdot x} = \frac{7}{6x^2}
$$

**Svar:** $\dfrac{7}{6x^2}$

**b)** Här finns flera termer, så vi måste faktorisera först. I täljaren bryter vi ut
$5x$:

$$
\frac{5x^2 - 5x}{3x - 3} = \frac{5x(x - 1)}{3x - 3}
$$

I nämnaren bryter vi ut 3:

$$
\frac{5x(x - 1)}{3x - 3} = \frac{5x(x - 1)}{3(x - 1)}
$$

Faktorn $(x - 1)$ finns i både täljaren och nämnaren. Vi förkortar med den:

$$
\frac{5x(x - 1)}{3(x - 1)} = \frac{5x}{3}
$$

**Svar:** $\dfrac{5x}{3}$

**c)** I täljaren går det inte att bryta ut något, och ingen av reglerna passar. Vi
bestämmer därför täljarens nollställen:

$$
x^2 - 8x + 7 = 0
$$

*pq*-formeln med $p = -8$ och $q = 7$ ger

$$
x = 4 \pm \sqrt{16 - 7}
$$

$$
x = 4 \pm \sqrt{9}
$$

$$
x = 4 \pm 3
$$

$$
x_1 = 4 - 3 = 1
$$

$$
x_2 = 4 + 3 = 7
$$

Koefficienten framför $x^2$ är 1, så täljaren är $(x - 1)(x - 7)$:

$$
\frac{x^2 - 8x + 7}{x - 1} = \frac{(x - 1)(x - 7)}{x - 1}
$$

Vi förkortar med $(x - 1)$:

$$
\frac{(x - 1)(x - 7)}{x - 1} = x - 7
$$

**Svar:** $x - 7$
:::
:::

Ett sätt att kontrollera en förkortning är att sätta in ett tal på $x$ i båda
uttrycken. I c) ger $x = 2$ värdet $\dfrac{4 - 16 + 7}{2 - 1} = -5$ i det ursprungliga
uttrycket och $2 - 7 = -5$ i det förkortade.

::: sammanfattning "Sammanfattning"

::: sampunkt "Rationella uttryck"
- **Rationellt uttryck:** ett bråk där täljaren och nämnaren är polynom.
- Nämnaren får aldrig vara 0. För $x = 1$ är $\dfrac{5x^2 - 5x}{3x - 3}$ inte definierat.
:::

::: sampunkt "Förlänga och förkorta"
- **Förlänga:** multiplicera täljaren och nämnaren med samma tal eller uttryck.
- **Förkorta:** dividera täljaren och nämnaren med en gemensam faktor.
- Uttryckets värde ändras **inte**.
:::

::: sampunkt "Tre sätt att faktorisera"
1. Bryt ut den största gemensamma faktorn.
2. Konjugatregeln eller en kvadreringsregel baklänges.
3. Nollställen: $x_1$ och $x_2$ ger $k(x - x_1)(x - x_2)$.
:::

::: sampunkt "Arbetsgång vid förkortning"
1. Faktorisera täljaren och nämnaren.
2. Förkorta med gemensamma **faktorer**, aldrig med enskilda termer.
- $\dfrac{5x^2 - 5x}{3x - 3} = \dfrac{5x(x - 1)}{3(x - 1)}$ $= \dfrac{5x}{3}$
:::

:::
