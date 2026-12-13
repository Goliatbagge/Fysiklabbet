---
id: ma2a-1.4
title: Faktorisering
course: Matematik nivå 2a
chapter: Algebra och andragradsekvationer
chapterNumber: 1
section: '1.4'
---

# Faktorisering

Att faktorisera betyder att skriva ett uttryck som en produkt. Det är
motsatsen till att multiplicera in: i stället för $3(2x + 5) = 6x + 15$ går
man från $6x + 15$ till $3(2x + 5)$. Faktorisering används när man löser
andragradsekvationer, och den gör det lättare att se hur ett uttryck är
uppbyggt.

## Bryta ut en gemensam faktor

Finns det en faktor som alla termer har gemensamt, kan den brytas ut och
skrivas framför en parentes. Bryt ut den **största** gemensamma faktorn, så
att inget mer kan brytas ut ur parentesen.

::: formel "Bryta ut en faktor"
$$
ab + ac = a(b + c)
$$

Kontrollera alltid genom att multiplicera in igen: då ska man få tillbaka
uttrycket man började med.
:::

::: exempel "Exempel 1 — Bryt ut största gemensamma faktorn"
hjälpmedel: utan
**Faktorisera.<br>a)&nbsp;$12x - 18$&emsp;&emsp;b)&nbsp;$5x^2 + 15x$**

::: handskrift
typ: ma2a-brytaut
:::

::: textlosning
**a)** Både 12 och 18 är delbara med 6. Vi skriver varje term som 6 gånger något:

$$
12x - 18 = 6 \cdot 2x - 6 \cdot 3 = 6(2x - 3)
$$

**Svar:** $6(2x - 3)$

**b)** Båda termerna innehåller 5 och $x$, så den gemensamma faktorn är $5x$:

$$
5x^2 + 15x = 5x \cdot x + 5x \cdot 3 = 5x(x + 3)
$$

**Svar:** $5x(x + 3)$
:::
:::

## Kvadreringsreglerna och konjugatregeln baklänges

Reglerna från de två förra avsnitten kan läsas från höger till vänster. Då
blir de verktyg för att faktorisera.

::: formel "Faktorisera med reglerna"
- Konjugatregeln: $a^2 - b^2 = (a + b)(a - b)$
- Första kvadreringsregeln: $a^2 + 2ab + b^2 = (a + b)^2$
- Andra kvadreringsregeln: $a^2 - 2ab + b^2 = (a - b)^2$
:::

En skillnad mellan två kvadrater, som $x^2 - 49$, faktoriseras med
konjugatregeln. Tre termer där två är kvadrater kan vara en
kvadreringsregel baklänges, men bara om mittentermen är dubbla produkten.

::: exempel "Exempel 2 — Skillnad mellan två kvadrater"
hjälpmedel: utan
**Faktorisera.<br>a)&nbsp;$x^2 - 64$&emsp;&emsp;b)&nbsp;$4x^2 - 9$**

::: handskrift
typ: ma2a-faktkonjugat
:::

::: textlosning
**a)** $64 = 8^2$, så uttrycket är en skillnad mellan två kvadrater:

$$
x^2 - 64 = x^2 - 8^2 = (x + 8)(x - 8)
$$

**Svar:** $(x + 8)(x - 8)$

**b)** $4x^2 = (2x)^2$ och $9 = 3^2$:

$$
4x^2 - 9 = (2x)^2 - 3^2 = (2x + 3)(2x - 3)
$$

**Svar:** $(2x + 3)(2x - 3)$
:::
:::

::: exempel "Exempel 3 — En kvadrat baklänges"
hjälpmedel: utan
**Faktorisera $x^2 - 12x + 36$.**

::: handskrift
typ: ma2a-faktkvadrat
:::

::: textlosning
$x^2$ och $36 = 6^2$ är kvadrater. Mittentermen är $-12x = -2 \cdot x \cdot 6$,
alltså dubbla produkten med minustecken. Andra kvadreringsregeln baklänges ger

$$
x^2 - 12x + 36 = x^2 - 2 \cdot x \cdot 6 + 6^2 = (x - 6)^2
$$

Kontroll: $(x - 6)^2 = x^2 - 12x + 36$.

**Svar:** $(x - 6)^2$
:::
:::

::: sammanfattning "Sammanfattning"
::: sampunkt "Faktorisera"
- Skriv uttrycket som en produkt.
- Kontrollera genom att multiplicera in igen.
:::

::: sampunkt "Gemensam faktor"
- $ab + ac = a(b + c)$
- Bryt ut den största: $12x - 18 = 6(2x - 3)$.
:::

::: sampunkt "Två kvadrater"
- $a^2 - b^2 = (a + b)(a - b)$
- $x^2 - 64 = (x + 8)(x - 8)$
:::

::: sampunkt "Tre termer"
- $a^2 \pm 2ab + b^2 = (a \pm b)^2$
- Mittentermen måste vara dubbla produkten.
:::
:::
