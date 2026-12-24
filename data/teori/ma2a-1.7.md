---
id: ma2a-1.7
title: '*pq*-formeln'
course: Matematik nivå 2a
chapter: Algebra och andragradsekvationer
chapterNumber: 1
section: '1.7'
---

# *pq*-formeln

Hittills har du löst andragradsekvationer på två sätt: genom att dra roten
ur båda led och med nollproduktmetoden. Ekvationen $x^2 + 2x - 15 = 0$ är
svårare. Den har ingen gemensam faktor att bryta ut, och ingen
kvadreringsregel passar. För sådana ekvationer finns en formel som alltid
fungerar: ***pq*-formeln**.

## Läs av *p* och *q*

Formeln kräver att ekvationen är skriven på **normalform**:

$$
x^2 + px + q = 0
$$

Först står $x^2$, utan något annat tal än 1 framför. Sedan kommer $x$-termen
och ett tal utan $x$. I högerledet står det 0.

Talet framför $x$ kallas $p$. Talet utan $x$ kallas $q$. **Tecknet hör till
talet.** Står det $-4x$ är $p = -4$.

| Ekvation | $p$ | $q$ |
|---|---|---|
| $x^2 + 2x - 15 = 0$ | $2$ | $-15$ |
| $x^2 - 8x + 7 = 0$ | $-8$ | $7$ |
| $x^2 - x - 6 = 0$ | $-1$ | $-6$ |

I den sista ekvationen är $p = -1$, eftersom $-x$ betyder $-1 \cdot x$.

## Formeln

::: formel "*pq*-formeln"
Ekvationen $x^2 + px + q = 0$ har lösningarna

$$
x = -\dfrac{p}{2} \pm \sqrt{\left(\frac{p}{2}\right)^2 - q}
$$

::: härledning "Härledning — *pq*-formeln"
Vi vill skriva vänsterledet som en kvadrat, så att vi kan dra roten ur båda led. Först subtraherar vi $q$ i båda led:

$$
x^2 + px = -q
$$

Vi adderar $\left(\frac{p}{2}\right)^2$ i båda led:

$$
x^2 + px + \left(\frac{p}{2}\right)^2 = \left(\frac{p}{2}\right)^2 - q
$$

Nu passar första kvadreringsregeln baklänges, eftersom $px = 2 \cdot x \cdot \dfrac{p}{2}$:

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

Tecknet $\pm$ betyder att det blir två uträkningar, en med plus och en med
minus. De ger var sin lösning.

::: formel "Så använder du *pq*-formeln"
1. Skriv ekvationen på normalform.
2. Läs av $p$ och $q$ med rätt tecken.
3. Sätt in $p$ och $q$ i formeln. Skriv parentes runt $q$ om det är negativt.
4. Räkna ut talet under rottecknet och dra roten ur det.
5. Räkna ut lösningarna, en med plus och en med minus.
6. Kontrollera lösningarna i ekvationen.
:::

::: exempel "Exempel 1 — Sätt in i formeln (Grund)"
hjälpmedel: utan
**Lös ekvationen $x^2 + 2x - 15 = 0$.**

::: handskrift
typ: ma2a-pq1
:::

::: textlosning
Ekvationen står på normalform. Vi läser av $p = 2$ och $q = -15$ och sätter in dem i *pq*-formeln:

$$
x = -\dfrac{p}{2} \pm \sqrt{\left(\frac{p}{2}\right)^2 - q}
$$

$$
x = -\dfrac{2}{2} \pm \sqrt{\left(\frac{2}{2}\right)^2 - (-15)}
$$

Hälften av 2 är 1, och $1^2 = 1$. Minus $(-15)$ blir plus 15:

$$
x = -1 \pm \sqrt{1 + 15}
$$

$$
x = -1 \pm \sqrt{16}
$$

$$
x = -1 \pm 4
$$

Vi räknar med plus och med minus:

$$
x_1 = -1 + 4 = 3
$$

$$
x_2 = -1 - 4 = -5
$$

Kontroll: $x = 3$ ger $3^2 + 2 \cdot 3 - 15 = 9 + 6 - 15 = 0$, och $x = -5$ ger $(-5)^2 + 2 \cdot (-5) - 15 = 25 - 10 - 15 = 0$.

**Svar:** $x_1 = 3$ och $x_2 = -5$
:::
:::

## Skriv på normalform först

Står det ett annat tal än 1 framför $x^2$ dividerar du båda led med det
talet. Då måste **varje term** divideras. Står det $-x^2$ dividerar du med $-1$,
och då byter alla termer tecken.

::: exempel "Exempel 2 — Dividera först (Mellan)"
hjälpmedel: utan
**Lös ekvationen $2x^2 - 8x - 10 = 0$.**

::: handskrift
typ: ma2a-pq2
:::

::: textlosning
Framför $x^2$ står 2, så ekvationen är inte på normalform. Vi dividerar båda led med 2:

$$
\dfrac{2x^2 - 8x - 10}{\mathbf{2}} = \dfrac{0}{\mathbf{2}}
$$

$$
x^2 - 4x - 5 = 0
$$

Nu är $p = -4$ och $q = -5$. Vi sätter in dem i *pq*-formeln:

$$
x = -\dfrac{-4}{2} \pm \sqrt{\left(\frac{-4}{2}\right)^2 - (-5)}
$$

Hälften av $-4$ är $-2$. Före rottecknet blir det $-(-2) = 2$. Under rottecknet blir det $(-2)^2 = 4$:

$$
x = 2 \pm \sqrt{4 + 5}
$$

$$
x = 2 \pm \sqrt{9}
$$

$$
x = 2 \pm 3
$$

$$
x_1 = 2 + 3 = 5
$$

$$
x_2 = 2 - 3 = -1
$$

Kontroll: $x = 5$ ger $2 \cdot 5^2 - 8 \cdot 5 - 10 = 50 - 40 - 10 = 0$, och $x = -1$ ger $2 \cdot (-1)^2 - 8 \cdot (-1) - 10 = 2 + 8 - 10 = 0$.

**Svar:** $x_1 = 5$ och $x_2 = -1$
:::
:::

Ibland står termerna i fel ordning, i båda leden eller inuti en parentes.
Multiplicera då in i parentesen först och samla sedan alla termer i
vänsterledet.

::: exempel "Exempel 3 — Samla termerna först (Mellan)"
hjälpmedel: utan
**Lös ekvationen $x(x - 4) = 2x - 5$.**

::: handskrift
typ: ma2a-pqsamla
:::

::: textlosning
Vi multiplicerar in $x$ i parentesen:

$$
x^2 - 4x = 2x - 5
$$

Vi subtraherar $2x$ i båda led:

$$
x^2 - 4x \mathbin{\mathbf{-}} \boldsymbol{2x} = 2x - 5 \mathbin{\mathbf{-}} \boldsymbol{2x}
$$

$$
x^2 - 6x = -5
$$

Vi adderar 5 i båda led, så att det står 0 i högerledet:

$$
x^2 - 6x \mathbin{\mathbf{+}} \mathbf{5} = -5 \mathbin{\mathbf{+}} \mathbf{5}
$$

$$
x^2 - 6x + 5 = 0
$$

Nu är $p = -6$ och $q = 5$. Vi sätter in dem i *pq*-formeln:

$$
x = -\dfrac{-6}{2} \pm \sqrt{\left(\frac{-6}{2}\right)^2 - 5}
$$

$$
x = 3 \pm \sqrt{9 - 5}
$$

$$
x = 3 \pm \sqrt{4}
$$

$$
x = 3 \pm 2
$$

$$
x_1 = 3 + 2 = 5
$$

$$
x_2 = 3 - 2 = 1
$$

Kontroll: $x = 5$ ger $5 \cdot 1 = 5$ i vänsterledet och $2 \cdot 5 - 5 = 5$ i högerledet. $x = 1$ ger $1 \cdot (-3) = -3$ i vänsterledet och $2 \cdot 1 - 5 = -3$ i högerledet.

**Svar:** $x_1 = 5$ och $x_2 = 1$
:::
:::

## Två, en eller ingen lösning

Talet under rottecknet avgör hur många lösningar ekvationen har.

::: formel "Antal lösningar"
- Talet under rottecknet är positivt: **två lösningar**.
- Talet under rottecknet är 0: **en lösning**.
- Talet under rottecknet är negativt: **ingen lösning**.
:::

Ett tal som multipliceras med sig självt blir aldrig negativt. Därför går det inte att dra roten ur ett negativt tal.

::: exempel "Exempel 4 — Hur många lösningar? (Mellan)"
hjälpmedel: utan
**Lös ekvationerna.<br>a)&nbsp;$x^2 + 8x + 16 = 0$&emsp;&emsp;b)&nbsp;$x^2 + 6x + 13 = 0$**

::: handskrift
typ: ma2a-pqantal
:::

::: textlosning
**a)** Vi sätter in $p = 8$ och $q = 16$ i *pq*-formeln:

$$
x = -\dfrac{8}{2} \pm \sqrt{\left(\frac{8}{2}\right)^2 - 16}
$$

$$
x = -4 \pm \sqrt{16 - 16}
$$

$$
x = -4 \pm \sqrt{0}
$$

$$
x = -4 \pm 0
$$

Det blir samma svar med plus som med minus. Ekvationen har bara en lösning.

Kontroll: $(-4)^2 + 8 \cdot (-4) + 16 = 16 - 32 + 16 = 0$.

**Svar:** $x = -4$

**b)** Vi sätter in $p = 6$ och $q = 13$ i *pq*-formeln:

$$
x = -\dfrac{6}{2} \pm \sqrt{\left(\frac{6}{2}\right)^2 - 13}
$$

$$
x = -3 \pm \sqrt{9 - 13}
$$

$$
x = -3 \pm \sqrt{-4}
$$

Talet under rottecknet är negativt.

**Svar:** Ekvationen saknar lösning.
:::
:::

## När roten inte blir ett heltal

Ofta blir roten ett tal med många decimaler. Då använder du räknaren.
Avrunda först när du har räknat ut hela lösningen.

::: exempel "Exempel 5 — Svara med decimaler (Mellan)"
hjälpmedel: räknare
**Lös ekvationen $x^2 - 3x - 2 = 0$. Svara med två decimaler.**

::: handskrift
typ: ma2a-pq3
:::

::: textlosning
Vi sätter in $p = -3$ och $q = -2$ i *pq*-formeln:

$$
x = -\dfrac{-3}{2} \pm \sqrt{\left(\frac{-3}{2}\right)^2 - (-2)}
$$

Hälften av $-3$ är $-1{,}5$, och $(-1{,}5)^2 = 2{,}25$:

$$
x = 1{,}5 \pm \sqrt{2{,}25 + 2}
$$

$$
x = 1{,}5 \pm \sqrt{4{,}25}
$$

Vi räknar ut lösningarna med räknaren:

$$
x_1 = 1{,}5 + \sqrt{4{,}25} \approx 3{,}56
$$

$$
x_2 = 1{,}5 - \sqrt{4{,}25} \approx -0{,}56
$$

**Svar:** $x_1 \approx 3{,}56$ och $x_2 \approx -0{,}56$
:::
:::

## Välj metod

*pq*-formeln fungerar för alla andragradsekvationer, men ibland går en annan
metod fortare. Titta på vilka termer som finns i ekvationen.

| Ekvation | Metod |
|---|---|
| $x^2 - 49 = 0$ | Dra roten ur båda led |
| $x^2 - 6x = 0$ | Nollproduktmetoden |
| $x^2 + 2x - 15 = 0$ | *pq*-formeln |

Den första ekvationen har ingen $x$-term. Den andra har inget tal utan $x$. Den
tredje har alla tre termerna, och då använder du *pq*-formeln.

::: sammanfattning "Sammanfattning"
::: sampunkt "Normalform"
- $x^2 + px + q = 0$
- Dividera först med talet framför $x^2$.
- Tecknen hör till $p$ och $q$.
:::

::: sampunkt "*pq*-formeln"
- $x = -\dfrac{p}{2} \pm \sqrt{\left(\frac{p}{2}\right)^2 - q}$
- Räkna en gång med plus och en gång med minus.
:::

::: sampunkt "Antal lösningar"
- Positivt tal under rottecknet: två.
- Noll under rottecknet: en.
- Negativt tal under rottecknet: ingen.
:::

::: sampunkt "Exempel"
- $x^2 + 2x - 15 = 0$ ger $p = 2$ och $q = -15$.
- $x = -1 \pm \sqrt{1 + 15} = -1 \pm 4$
- $x_1 = 3$ och $x_2 = -5$
:::
:::
