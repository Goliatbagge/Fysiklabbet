---
id: ma2a-1.7
title: '*pq*-formeln'
course: Matematik nivå 2a
chapter: Algebra och andragradsekvationer
chapterNumber: 1
section: '1.7'
---

# *pq*-formeln

Alla andragradsekvationer går inte att faktorisera med de metoder du
har lärt dig. $x^2 + 2x - 15 = 0$ har varken en gemensam faktor eller
formen av en kvadreringsregel. Då finns en formel som alltid fungerar:
***pq*-formeln**.

## Ekvationen på normalform

Formeln kräver att ekvationen står på **normalform**: $x^2$ med
koefficienten 1 först, sedan $x$-termen, sedan talet och 0 i högra ledet.

$$
x^2 + px + q = 0
$$

Talet framför $x$ kallas $p$ och det ensamma talet $q$. Tecknen hör till
talen: i $x^2 - 4x - 5 = 0$ är $p = -4$ och $q = -5$.

::: formel "*pq*-formeln"
Ekvationen $x^2 + px + q = 0$ har lösningarna

$$
x = -\dfrac{p}{2} \pm \sqrt{\left(\frac{p}{2}\right)^2 - q}
$$

- Är talet under rottecknet positivt finns två lösningar.
- Är det 0 finns en lösning.
- Är det negativt saknar ekvationen lösning.

::: härledning "Härledning — *pq*-formeln"
Vi flyttar $q$ till högra ledet:

$$
x^2 + px = -q
$$

Vi adderar $\left(\frac{p}{2}\right)^2$ i båda led, så att vänstra ledet blir en kvadrat enligt första kvadreringsregeln:

$$
x^2 + px + \left(\frac{p}{2}\right)^2 = \left(\frac{p}{2}\right)^2 - q
$$

$$
\left(x + \dfrac{p}{2}\right)^2 = \left(\frac{p}{2}\right)^2 - q
$$

Vi drar roten ur båda led:

$$
x + \dfrac{p}{2} = \pm\sqrt{\left(\frac{p}{2}\right)^2 - q}
$$

Vi subtraherar $\dfrac{p}{2}$ i båda led:

$$
x = -\dfrac{p}{2} \pm \sqrt{\left(\frac{p}{2}\right)^2 - q}
$$
:::
:::

::: exempel "Exempel 1 — Två lösningar"
hjälpmedel: utan
**Lös ekvationen $x^2 + 2x - 15 = 0$.**

::: handskrift
typ: ma2a-pq1
:::

::: textlosning
Ekvationen står på normalform med $p = 2$ och $q = -15$. Halva $p$ är 1, så $-\dfrac{p}{2} = -1$:

$$
x = -1 \pm \sqrt{1^2 + 15}
$$

$$
x = -1 \pm \sqrt{16} = -1 \pm 4
$$

$$
x_1 = -1 + 4 = 3 \qquad x_2 = -1 - 4 = -5
$$

Prövning med $x = 3$: $9 + 6 - 15 = 0$.

**Svar:** $x_1 = 3$, $x_2 = -5$
:::
:::

::: exempel "Exempel 2 — Dela först med talet framför $x^2$"
hjälpmedel: utan
**Lös ekvationen $2x^2 - 8x - 10 = 0$.**

::: handskrift
typ: ma2a-pq2
:::

::: textlosning
Framför $x^2$ står 2, så ekvationen står inte på normalform. Vi dividerar båda led med 2:

$$
\dfrac{2x^2 - 8x - 10}{2} = \dfrac{0}{2}
$$

$$
x^2 - 4x - 5 = 0
$$

Nu är $p = -4$ och $q = -5$. Då är $-\dfrac{p}{2} = 2$:

$$
x = 2 \pm \sqrt{2^2 + 5}
$$

$$
x = 2 \pm \sqrt{9} = 2 \pm 3
$$

$$
x_1 = 2 + 3 = 5 \qquad x_2 = 2 - 3 = -1
$$

**Svar:** $x_1 = 5$, $x_2 = -1$
:::
:::

::: exempel "Exempel 3 — Svar med decimaler"
hjälpmedel: räknare
**Lös ekvationen $x^2 - 3x - 2 = 0$. Svara med två decimaler.**

::: handskrift
typ: ma2a-pq3
:::

::: textlosning
$p = -3$ och $q = -2$. Halva $p$ är $-1{,}5$, så $-\dfrac{p}{2} = 1{,}5$:

$$
x = 1{,}5 \pm \sqrt{1{,}5^2 + 2}
$$

$$
x = 1{,}5 \pm \sqrt{4{,}25}
$$

Roten går inte jämnt upp. Med räknaren:

$$
x_1 = 1{,}5 + \sqrt{4{,}25} \approx 3{,}56 \qquad x_2 = 1{,}5 - \sqrt{4{,}25} \approx -0{,}56
$$

**Svar:** $x_1 \approx 3{,}56$, $x_2 \approx -0{,}56$
:::
:::

::: sammanfattning "Sammanfattning"
::: sampunkt "Normalform"
- $x^2 + px + q = 0$
- Dela först med talet framför $x^2$.
- Tecknen hör till $p$ och $q$.
:::

::: sampunkt "*pq*-formeln"
- $x = -\dfrac{p}{2} \pm \sqrt{\left(\frac{p}{2}\right)^2 - q}$
:::

::: sampunkt "Antal lösningar"
- Positivt under roten: två lösningar.
- Noll: en lösning.
- Negativt: ingen lösning.
:::

::: sampunkt "Exempel"
- $x^2 + 2x - 15 = 0$: $p = 2$, $q = -15$
- $x = -1 \pm 4$
- $x_1 = 3$, $x_2 = -5$
:::
:::
