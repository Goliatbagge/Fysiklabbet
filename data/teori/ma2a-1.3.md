---
id: ma2a-1.3
title: Konjugatregeln
course: Matematik nivå 2a
chapter: Algebra och andragradsekvationer
chapterNumber: 1
section: '1.3'
---

# Konjugatregeln

Parenteserna $(a + b)$ och $(a - b)$ skiljer sig bara i tecknet i mitten.
De kallas konjugat till varandra. När man multiplicerar dem händer något
bekvämt: mittentermerna tar ut varandra, och bara två termer blir kvar.

::: formel "Konjugatregeln"
$$
(a + b)(a - b) = a^2 - b^2
$$

::: härledning "Härledning — konjugatregeln"
Vi multiplicerar varje term i den första parentesen med varje term i den andra:

$$
(a + b)(a - b) = a^2 - ab + ab - b^2 = a^2 - b^2
$$

$-ab$ och $+ab$ tar ut varandra, så mittentermen försvinner.
:::
:::

Ordningen spelar ingen roll: $(a - b)(a + b)$ ger också $a^2 - b^2$. Men det
är alltid kvadraten på termen med **minustecken** framför som subtraheras.

::: exempel "Exempel 1 — Multiplicera konjugat"
hjälpmedel: utan
**Utveckla med konjugatregeln.<br>a)&nbsp;$(x + 6)(x - 6)$&emsp;&emsp;b)&nbsp;$(3x + 2)(3x - 2)$**

::: handskrift
typ: ma2a-konjugat
:::

::: textlosning
**a)** Konjugatregeln med $a = x$ och $b = 6$:

$$
(x + 6)(x - 6) = x^2 - 6^2 = x^2 - 36
$$

**Svar:** $x^2 - 36$

**b)** Konjugatregeln med $a = 3x$ och $b = 2$. Hela $3x$ kvadreras:

$$
(3x + 2)(3x - 2) = (3x)^2 - 2^2 = 9x^2 - 4
$$

**Svar:** $9x^2 - 4$
:::
:::

## Ett räknetrick

Konjugatregeln gör att vissa multiplikationer går att räkna i huvudet. Två
tal som ligger lika långt på var sin sida om ett jämnt tal kan skrivas som
konjugat.

::: exempel "Exempel 2 — Räkna i huvudet"
hjälpmedel: utan
**Beräkna $52 \cdot 48$ utan räknare.**

::: handskrift
typ: ma2a-konjugatrakna
:::

::: textlosning
52 och 48 ligger båda 2 från 50, så $52 = 50 + 2$ och $48 = 50 - 2$. Konjugatregeln ger

$$
52 \cdot 48 = (50 + 2)(50 - 2) = 50^2 - 2^2 = 2\,500 - 4 = 2\,496
$$

**Svar:** 2 496
:::
:::

::: exempel "Exempel 3 — En ekvation med konjugat"
hjälpmedel: utan
**Lös ekvationen $(x + 4)(x - 4) = x(x - 2)$.**

::: handskrift
typ: ma2a-konjugatekv
:::

::: textlosning
Vänstra ledet utvecklas med konjugatregeln och högra ledet genom att multiplicera in $x$:

$$
x^2 - 16 = x^2 - 2x
$$

Vi subtraherar $x^2$ i båda led:

$$
x^2 - 16 - x^2 = x^2 - 2x - x^2
$$

$$
-16 = -2x
$$

Vi dividerar båda led med $-2$:

$$
\dfrac{-16}{-2} = \dfrac{-2x}{-2}
$$

$$
8 = x
$$

Prövning: vänstra ledet blir $12 \cdot 4 = 48$ och högra ledet $8 \cdot 6 = 48$.

**Svar:** $x = 8$
:::
:::

::: sammanfattning "Sammanfattning"
::: sampunkt "Konjugatregeln"
- $(a + b)(a - b) = a^2 - b^2$
- Parenteserna skiljer sig bara i tecknet.
:::

::: sampunkt "Varför två termer?"
- Mittentermerna $-ab$ och $+ab$ tar ut varandra.
:::

::: sampunkt "Kvadrera hela termen"
- $(3x + 2)(3x - 2) = 9x^2 - 4$
- $(3x)^2 = 9x^2$, inte $3x^2$.
:::

::: sampunkt "Räknetrick"
- $52 \cdot 48 = (50 + 2)(50 - 2)$
- $= 2\,500 - 4 = 2\,496$
:::
:::
