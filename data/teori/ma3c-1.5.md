---
id: ma3c-1.5
title: Multiplikation och division av rationella uttryck
course: Matematik fortsättning nivå 1c
chapter: Rationella uttryck och gränsvärden
chapterNumber: 1
section: '1.5'
---

# Multiplikation och division av rationella uttryck

Rationella uttryck multipliceras och divideras på samma sätt som vanliga bråk.
Skillnaden är att täljarna och nämnarna är polynom, så vi behöver ofta
**faktorisera** dem för att kunna förkorta resultatet.

## Multiplicera rationella uttryck

::: formel "Multiplikation av rationella uttryck"
Multiplicera täljarna med varandra och nämnarna med varandra:

$$
\frac{a}{b} \cdot \frac{c}{d} = \frac{a \cdot c}{b \cdot d}
$$

Nämnarna $b$ och $d$ får inte vara 0.
:::

Faktorisera täljarna och nämnarna **innan** du multiplicerar ihop dem. Då syns det
direkt vilka faktorer som kan förkortas. Multiplicerar du ihop allt först måste du
faktorisera ett större polynom efteråt.

::: exempel "Exempel 1 — Multiplicera rationella uttryck (Mellan)"
hjälpmedel: utan
**Förenkla så långt som möjligt<br>a)&nbsp;$\dfrac{3}{8 - x} \cdot \dfrac{x^2 + 5}{6}$&emsp;&emsp;b)&nbsp;$\dfrac{3x + 6}{x - 2} \cdot \dfrac{x^2 - 4}{3}$**

::: handskrift
typ: multrationella
:::

::: textlosning
**a)** Vi multiplicerar täljarna med varandra och nämnarna med varandra. Täljaren
$x^2 + 5$ och nämnaren $8 - x$ har två termer, så de får parentes:

$$
\frac{3}{8 - x} \cdot \frac{x^2 + 5}{6} = \frac{3(x^2 + 5)}{6(8 - x)}
$$

Vi förkortar med 3:

$$
\frac{3(x^2 + 5)}{6(8 - x)} = \frac{x^2 + 5}{2(8 - x)}
$$

Täljaren $x^2 + 5$ går inte att faktorisera, så bråket kan inte förkortas mer.

**Svar:** $\dfrac{x^2 + 5}{2(8 - x)}$

**b)** Vi faktoriserar först. I täljaren $3x + 6$ bryter vi ut 3, och täljaren
$x^2 - 4$ faktoriseras med konjugatregeln:

$$
\frac{3x + 6}{x - 2} \cdot \frac{x^2 - 4}{3} = \frac{3(x + 2)}{x - 2} \cdot \frac{(x + 2)(x - 2)}{3}
$$

Vi multiplicerar:

$$
\frac{3(x + 2)(x + 2)(x - 2)}{3(x - 2)}
$$

Faktorerna 3 och $(x - 2)$ finns i både täljaren och nämnaren. Vi förkortar med dem:

$$
\frac{3(x + 2)(x + 2)(x - 2)}{3(x - 2)} = (x + 2)^2
$$

**Svar:** $(x + 2)^2$
:::
:::

Svaret kan också skrivas i utvecklad form, till exempel $x^2 + 4x + 4$ i stället för
$(x + 2)^2$. Den faktoriserade formen visar tydligast att det inte går att förkorta
mer.

## Dividera rationella uttryck

::: formel "Division av rationella uttryck"
Byt ut divisionen mot en multiplikation och **invertera** uttrycket i nämnaren, det
vill säga låt dess täljare och nämnare byta plats:

$$
\frac{a}{b} \Big/ \frac{c}{d} = \frac{a}{b} \cdot \frac{d}{c}
$$

Varken $b$, $c$ eller $d$ får vara 0.
:::

::: exempel "Exempel 2 — Dividera rationella uttryck (Grund)"
hjälpmedel: utan
**Förenkla $\dfrac{3x}{x + 7} \Big/ \dfrac{5x}{x - 2}$ så långt som möjligt.**

::: handskrift
typ: divrationella
:::

::: textlosning
Vi byter ut divisionen mot en multiplikation och inverterar uttrycket i nämnaren:

$$
\frac{3x}{x + 7} \Big/ \frac{5x}{x - 2} = \frac{3x}{x + 7} \cdot \frac{x - 2}{5x}
$$

Vi multiplicerar:

$$
\frac{3x}{x + 7} \cdot \frac{x - 2}{5x} = \frac{3x(x - 2)}{5x(x + 7)}
$$

Vi förkortar med $x$:

$$
\frac{3x(x - 2)}{5x(x + 7)} = \frac{3(x - 2)}{5(x + 7)}
$$

**Svar:** $\dfrac{3(x - 2)}{5(x + 7)}$
:::
:::

### När är en kvot definierad?

I formeln står det att $c$ inte får vara 0, fast $c$ är en täljare. Det beror på att
uttrycket $\dfrac{c}{d}$ är 0 när $c = 0$, och det går inte att dividera med 0. Vid
en division måste vi alltså undersöka tre saker: de båda nämnarna och uttrycket som
vi dividerar med.

::: exempel "Exempel 3 — Förenkla en kvot (Mellan)"
hjälpmedel: utan
**a) Förenkla $\dfrac{x^2 - 9}{4x} \Big/ \dfrac{x + 3}{2}$ så långt som möjligt.<br>b) För vilka $x$ är uttrycket i a) inte definierat?**

::: handskrift
typ: kvotdefinierad
:::

::: textlosning
**a)** Vi byter ut divisionen mot en multiplikation och inverterar uttrycket i
nämnaren:

$$
\frac{x^2 - 9}{4x} \Big/ \frac{x + 3}{2} = \frac{x^2 - 9}{4x} \cdot \frac{2}{x + 3}
$$

Vi faktoriserar $x^2 - 9$ med konjugatregeln och multiplicerar:

$$
\frac{(x + 3)(x - 3)}{4x} \cdot \frac{2}{x + 3} = \frac{2(x + 3)(x - 3)}{4x(x + 3)}
$$

Vi förkortar med 2 och med $(x + 3)$:

$$
\frac{2(x + 3)(x - 3)}{4x(x + 3)} = \frac{x - 3}{2x}
$$

**Svar:** $\dfrac{x - 3}{2x}$

**b)** Vi undersöker det ursprungliga uttrycket. Nämnaren $4x$ är 0 när $x = 0$.
Nämnaren 2 är aldrig 0. Uttrycket $\dfrac{x + 3}{2}$, som vi dividerar med, är 0 när
$x = -3$.

**Svar:** För $x = -3$ och $x = 0$
:::
:::

I det förenklade uttrycket $\dfrac{x - 3}{2x}$ syns det inte att $x = -3$ är ett
problem. Undersök därför alltid det **ursprungliga** uttrycket.

## Ekvationer med ett bråk i vardera ledet

I förra avsnittet löste vi ekvationer genom att multiplicera båda led med MGN. Har
ekvationen ett enda bråk i vardera ledet kan vi också multiplicera **korsvis**:
täljaren i det ena bråket multipliceras med nämnaren i det andra. Ur
$\dfrac{a}{b} = \dfrac{c}{d}$ får vi $a \cdot d = c \cdot b$. Det är samma sak som att
multiplicera båda led med båda nämnarna och förkorta.

Som vanligt börjar vi med att ta reda på vilka värden på $x$ som gör en nämnare
till 0. De kan aldrig vara lösningar.

::: exempel "Exempel 4 — Lös en ekvation på två sätt (Mellan)"
hjälpmedel: utan
**Lös ekvationen $\dfrac{x - 2}{x - 3} = \dfrac{x + 7}{x}$.**

::: handskrift
typ: rationellkorsvis
:::

::: textlosning
Nämnarna är 0 när $x = 3$ och när $x = 0$, så $x \neq 3$ och $x \neq 0$.

*Alternativ 1: Multiplicera med MGN.* MGN är $x(x - 3)$. Vi multiplicerar båda led
med den:

$$
\frac{(x - 2) \cdot \boldsymbol{x(x - 3)}}{x - 3} = \frac{(x + 7) \cdot \boldsymbol{x(x - 3)}}{x}
$$

Till vänster förkortar vi med $(x - 3)$ och till höger med $x$:

$$
x(x - 2) = (x + 7)(x - 3)
$$

*Alternativ 2: Multiplicera korsvis.* Ekvationen har ett bråk i vardera ledet, så vi
får samma ekvation direkt:

$$
x(x - 2) = (x + 7)(x - 3)
$$

Resten av lösningen är densamma i båda alternativen. Vi multiplicerar in $x$ i
vänsterledet och multiplicerar ihop parenteserna i högerledet:

$$
x^2 - 2x = x^2 - 3x + 7x - 21
$$

$$
x^2 - 2x = x^2 + 4x - 21
$$

Vi subtraherar $x^2$ från båda led:

$$
-2x = 4x - 21
$$

Vi adderar $2x$ till båda led:

$$
0 = 6x - 21
$$

Vi adderar 21 till båda led:

$$
21 = 6x
$$

Vi dividerar båda led med 6 och förkortar med 3:

$$
x = \frac{21}{6} = \frac{7}{2}
$$

Värdet är tillåtet, eftersom det varken är 3 eller 0.

Kontroll av $x = \dfrac{7}{2} = 3{,}5$:

$$
\mathrm{VL} = \frac{3{,}5 - 2}{3{,}5 - 3} = \frac{1{,}5}{0{,}5} = 3
$$

$$
\mathrm{HL} = \frac{3{,}5 + 7}{3{,}5} = \frac{10{,}5}{3{,}5} = 3
$$

Det stämmer.

**Svar:** $x = \dfrac{7}{2}$
:::
:::

::: sammanfattning "Sammanfattning"

::: sampunkt "Multiplikation"
- Täljarna för sig och nämnarna för sig:

$$
\frac{a}{b} \cdot \frac{c}{d} = \frac{a \cdot c}{b \cdot d}
$$

- **Faktorisera först**, så syns de gemensamma faktorerna.
:::

::: sampunkt "Division"
- Byt till multiplikation och **invertera** uttrycket i nämnaren:

$$
\frac{a}{b} \Big/ \frac{c}{d} = \frac{a}{b} \cdot \frac{d}{c}
$$

- Förenkla sedan som vid multiplikation.
:::

::: sampunkt "När är uttrycket definierat?"
- Ingen nämnare får vara 0.
- Vid division får uttrycket som vi dividerar med inte heller vara 0.
- Undersök alltid det **ursprungliga** uttrycket.
:::

::: sampunkt "Ekvationer"
1. Bestäm vilka $x$ som inte är tillåtna.
2. Multiplicera båda led med MGN. Med ett bråk i vardera ledet går det också att multiplicera **korsvis**: $\dfrac{a}{b} = \dfrac{c}{d}$ ger $a \cdot d = c \cdot b$.
3. Lös ekvationen och förkasta falska rötter.
:::

:::
