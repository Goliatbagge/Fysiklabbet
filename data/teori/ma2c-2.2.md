---
id: ma2c-2.2
title: Faktorisering av uttryck
course: Matematik nivå 2c
chapter: Algebra och andragradsekvationer
chapterNumber: 2
section: '2.2'
---

# Faktorisering av uttryck

Att **faktorisera** ett uttryck är att skriva det som en multiplikation. I
Matematik nivå 1 gjorde vi det genom att bryta ut en gemensam faktor. Nu
använder vi också kvadreringsreglerna och konjugatregeln **baklänges**, alltså
från det utvecklade uttrycket till parenteserna.

::: formel "Reglerna baklänges"
$$
a^2 - b^2 = (a + b)(a - b)
$$

$$
a^2 + 2ab + b^2 = (a + b)^2
$$

$$
a^2 - 2ab + b^2 = (a - b)^2
$$
:::

## Vilken regel passar?

Räkna termerna och leta efter kvadrater, till exempel $x^2$, $25x^2 = (5x)^2$
och $49 = 7^2$.

- **Två termer** som båda är kvadrater, med minus emellan: konjugatregeln.
  Kom ihåg-ramsa: "Kvadrat minus kvadrat är konjugat!"
- **Tre termer**, där den första och den sista är kvadrater: någon av
  kvadreringsreglerna. Tecknet framför mittentermen blir tecknet i parentesen.

Med tre termer måste du alltid kontrollera att mittentermen är den dubbla
produkten. Uttrycket $x^2 + 8x + 9$ börjar och slutar med kvadrater, men den
dubbla produkten är $2 \cdot x \cdot 3 = 6x$, inte $8x$. Då går
kvadreringsregeln inte att använda.

::: tips "Faktorisera så långt som möjligt"
1. Bryt ut det som går att bryta ut.
2. Undersök om någon av reglerna passar på det som står kvar i parentesen.
:::

::: exempel "Exempel 1 — Faktorisera så långt som möjligt (Mellan)"
hjälpmedel: utan
**Faktorisera så långt som möjligt<br>a)&nbsp;$18x^2 + 45x^3 - 81x^4$&emsp;&emsp;b)&nbsp;$x^2 - 6x + 9$&emsp;&emsp;c)&nbsp;$50x^2 - 98$**

::: handskrift
typ: faktorisera2c
:::

::: textlosning
**a)** Först undersöker vi om något går att bryta ut. Talen 18, 45 och 81 har 9
som största gemensamma delare. Alla termer innehåller $x$, och den **lägsta**
exponenten är 2. Vi bryter alltså ut $9x^2$ och fyller parentesen så att vi får
tillbaka det ursprungliga uttrycket när vi multiplicerar in $9x^2$:

$$
18x^2 + 45x^3 - 81x^4 = 9x^2(2 + 5x - 9x^2)
$$

Passar någon av reglerna på parentesen? Nej, den har tre termer, men 2 är ingen
kvadrat av ett heltal. Vi är klara.

**Svar:** $9x^2(2 + 5x - 9x^2)$

**b)** Här finns inget att bryta ut. Uttrycket har tre termer, och den första
och den sista är kvadrater: $x^2$ och $9 = 3^2$. Mittentermen ska då vara den
dubbla produkten, $2 \cdot x \cdot 3 = 6x$. Det stämmer:

$$
x^2 - 6x + 9 = x^2 - 2 \cdot x \cdot 3 + 3^2
$$

Tecknet framför mittentermen är minus, så vi använder andra kvadreringsregeln
baklänges:

$$
x^2 - 2 \cdot x \cdot 3 + 3^2 = (x - 3)^2
$$

**Svar:** $(x - 3)^2$

**c)** Varken 50 eller 98 är kvadrater, men 2 går att bryta ut:

$$
50x^2 - 98 = 2(25x^2 - 49)
$$

I parentesen står nu "kvadrat minus kvadrat", eftersom $25x^2 = (5x)^2$ och
$49 = 7^2$:

$$
2(25x^2 - 49) = 2\big((5x)^2 - 7^2\big)
$$

Konjugatregeln baklänges ger

$$
2\big((5x)^2 - 7^2\big) = 2(5x + 7)(5x - 7)
$$

**Svar:** $2(5x + 7)(5x - 7)$
:::
:::

## Förkorta rationella uttryck

Ett **rationellt uttryck** är ett bråk där täljaren och nämnaren är polynom,
till exempel $\dfrac{x^2 - 9}{5x + 15}$. Precis som i ett vanligt bråk får bara
**faktorer** förkortas, aldrig enskilda termer. Därför måste täljaren och
nämnaren faktoriseras först.

::: tips "Förkorta ett rationellt uttryck"
1. Faktorisera täljaren och nämnaren så långt som möjligt.
2. Förkorta med de faktorer som finns i både täljaren och nämnaren.
:::

Nämnaren får aldrig vara 0. Uttrycket $\dfrac{x^2 - 9}{5x + 15}$ är till exempel
inte definierat för $x = -3$, även om det förkortade uttrycket går att räkna ut
där.

::: exempel "Exempel 2 — Förkorta rationella uttryck (Mellan)"
hjälpmedel: utan
**Förkorta så långt som möjligt<br>a)&nbsp;$\dfrac{x^2 - 9}{5x + 15}$&emsp;&emsp;b)&nbsp;$\dfrac{x^2 - 16x + 64}{40 - 5x}$**

::: handskrift
typ: forkortakonjugat
:::

::: textlosning
**a)** Täljaren är "kvadrat minus kvadrat" och faktoriseras med konjugatregeln:

$$
\frac{x^2 - 9}{5x + 15} = \frac{(x + 3)(x - 3)}{5x + 15}
$$

I nämnaren bryter vi ut 5:

$$
\frac{(x + 3)(x - 3)}{5x + 15} = \frac{(x + 3)(x - 3)}{5(x + 3)}
$$

Faktorn $(x + 3)$ finns i både täljaren och nämnaren. Vi förkortar med den:

$$
\frac{(x + 3)(x - 3)}{5(x + 3)} = \frac{x - 3}{5}
$$

**Svar:** $\dfrac{x - 3}{5}$

**b)** Täljaren har tre termer, där $64 = 8^2$ och mittentermen är den dubbla
produkten, $2 \cdot x \cdot 8 = 16x$. Andra kvadreringsregeln baklänges ger

$$
\frac{x^2 - 16x + 64}{40 - 5x} = \frac{(x - 8)^2}{40 - 5x}
$$

Bryter vi ut 5 i nämnaren blir det $5(8 - x)$, och den parentesen liknar inte
täljarens. Bryter vi i stället ut $-5$ byter termerna tecken, och parentesen
blir $x - 8$:

$$
\frac{(x - 8)^2}{40 - 5x} = \frac{(x - 8)^2}{-5(x - 8)}
$$

Kvadraten är två likadana faktorer. En av dem förkortas:

$$
\frac{(x - 8)(x - 8)}{-5(x - 8)} = -\frac{x - 8}{5}
$$

**Svar:** $-\dfrac{x - 8}{5}$

Svaret kan också skrivas $\dfrac{8 - x}{5}$, om minustecknet multipliceras in i
täljaren.
:::
:::

::: sammanfattning "Sammanfattning"

::: sampunkt "Ordningen"
1. **Bryt ut** det som går att bryta ut.
2. Undersök om **en regel baklänges** passar på parentesen.
- Exempel: $50x^2 - 98$ blir först $2(25x^2 - 49)$ och sedan
  $2(5x + 7)(5x - 7)$.
:::

::: sampunkt "Två termer: konjugatregeln"
- $a^2 - b^2 = (a + b)(a - b)$
- "Kvadrat minus kvadrat är konjugat!"
- En **summa** av två kvadrater, som $x^2 + 9$, går inte att faktorisera med
  reglerna.
:::

::: sampunkt "Tre termer: kvadreringsreglerna"
- $a^2 + 2ab + b^2 = (a + b)^2$
- $a^2 - 2ab + b^2 = (a - b)^2$
- Första och sista termen är kvadrater.
- **Kontrollera** att mittentermen är den dubbla produkten $2ab$.
:::

::: sampunkt "Förkorta rationella uttryck"
- Faktorisera **täljaren och nämnaren** först.
- Bara **faktorer** får förkortas, aldrig termer.
- Fel ordning i parentesen? Bryt ut ett negativt tal:
  $40 - 5x = -5(x - 8)$.
:::
:::
