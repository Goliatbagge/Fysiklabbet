---
id: ma2c-2.5
title: '*abc*-formeln'
course: Matematik nivå 2c
chapter: Algebra och andragradsekvationer
chapterNumber: 2
section: '2.5'
---

# *abc*-formeln

*pq*-formeln kräver att koefficienten framför $x^2$ är 1. I ekvationen
$3x^2 + 4x - 4 = 0$ är den 3. Dividerar vi båda led med 3 får vi

$$
x^2 + \frac{4}{3}x - \frac{4}{3} = 0
$$

Det går att räkna vidare med *pq*-formeln, men då får vi bråk redan från
början. Med ***abc*-formeln** slipper vi dividera först. Den löser
andragradsekvationen precis som den står.

::: formel "*abc*-formeln"
Om $a \neq 0$ har ekvationen

$$
ax^2 + bx + c = 0
$$

lösningarna

$$
x = -\frac{b}{2a} \pm \frac{\sqrt{b^2 - 4ac}}{2a}
$$

::: härledning "Härledning — *abc*-formeln"
Vi utgår från ekvationen

$$
ax^2 + bx + c = 0
$$

där $a \neq 0$. *pq*-formeln kräver att koefficienten framför $x^2$ är 1,
så vi dividerar båda led med $a$:

$$
x^2 + \frac{b}{a}x + \frac{c}{a} = 0
$$

Nu står ekvationen på formen $x^2 + px + q = 0$ med $p = \dfrac{b}{a}$ och
$q = \dfrac{c}{a}$. Halva $p$ är då

$$
\frac{p}{2} = \frac{b}{2a}
$$

Insättning i *pq*-formeln,
$x = -\dfrac{p}{2} \pm \sqrt{\left(\frac{p}{2}\right)^2 - q}$, ger

$$
x = -\frac{b}{2a} \pm \sqrt{\left(\frac{b}{2a}\right)^2 - \frac{c}{a}}
$$

Vi skriver uttrycket under rottecknet på ett enda bråkstreck. Den
gemensamma nämnaren är $4a^2$, så vi förlänger $\dfrac{c}{a}$ med $4a$:

$$
\left(\frac{b}{2a}\right)^2 - \frac{c}{a} = \frac{b^2}{4a^2} - \frac{4ac}{4a^2} = \frac{b^2 - 4ac}{4a^2}
$$

Vi drar roten ur täljaren och nämnaren var för sig. Roten ur $4a^2$ är
$2a$ om $a$ är positivt och $-2a$ om $a$ är negativt. Eftersom det står
$\pm$ framför roten får vi samma två lösningar i båda fallen, och vi kan
skriva $2a$:

$$
x = -\frac{b}{2a} \pm \frac{\sqrt{b^2 - 4ac}}{2a}
$$

Därmed är *abc*-formeln härledd.
:::
:::

::: tips "Så använder du *abc*-formeln"
1. **Skriv ekvationen så att ena ledet är 0.**
2. **Läs av $a$, $b$ och $c$ med tecken.** $a$ är koefficienten framför
   $x^2$, $b$ är koefficienten framför $x$ och $c$ är konstanttermen.
3. **Sätt in i formeln** och räkna ut talet under rottecknet.
4. **Räkna ut båda lösningarna**, en med minus och en med plus.
:::

::: exempel "Exempel 1 — Lös med *abc*-formeln (Grund)"
hjälpmedel: utan
**Lös ekvationen $2x^2 - 8x + 6 = 0$ med *abc*-formeln.**

::: handskrift
typ: abcformeln
:::

::: textlosning
Vi ställer upp *abc*-formeln:

$$
x = -\frac{b}{2a} \pm \frac{\sqrt{b^2 - 4ac}}{2a}
$$

Vi jämför med $ax^2 + bx + c = 0$ och ser att $a = 2$, $b = -8$ och
$c = 6$. Insättning i formeln ger

$$
x = -\frac{-8}{2 \cdot 2} \pm \frac{\sqrt{(-8)^2 - 4 \cdot 2 \cdot 6}}{2 \cdot 2}
$$

$$
x = \frac{8}{4} \pm \frac{\sqrt{64 - 48}}{4}
$$

$$
x = 2 \pm \frac{\sqrt{16}}{4}
$$

$$
x = 2 \pm \frac{4}{4}
$$

$$
x = 2 \pm 1
$$

Detta ger lösningarna

$$
x_1 = 2 - 1 = 1
$$

$$
x_2 = 2 + 1 = 3
$$

Vi kontrollerar lösningarna i vänsterledet, som ska bli 0:

$$
2 \cdot 1^2 - 8 \cdot 1 + 6 = 2 - 8 + 6 = 0
$$

$$
2 \cdot 3^2 - 8 \cdot 3 + 6 = 18 - 24 + 6 = 0
$$

Båda stämmer.

**Svar:** $x_1 = 1$ och $x_2 = 3$
:::
:::

::: exempel "Exempel 2 — När koefficienten inte går jämnt upp (Mellan)"
hjälpmedel: utan
**Lös ekvationen $3x^2 + 4x = 4$ med *abc*-formeln.**

::: handskrift
typ: abcbrak
:::

::: textlosning
Högerledet är inte 0. Vi subtraherar därför 4 från båda led:

$$
3x^2 + 4x - 4 = 4 - 4
$$

$$
3x^2 + 4x - 4 = 0
$$

Nu är $a = 3$, $b = 4$ och $c = -4$. Insättning i *abc*-formeln,
$x = -\dfrac{b}{2a} \pm \dfrac{\sqrt{b^2 - 4ac}}{2a}$, ger

$$
x = -\frac{4}{2 \cdot 3} \pm \frac{\sqrt{4^2 - 4 \cdot 3 \cdot (-4)}}{2 \cdot 3}
$$

$$
x = -\frac{4}{6} \pm \frac{\sqrt{16 + 48}}{6}
$$

$$
x = -\frac{4}{6} \pm \frac{\sqrt{64}}{6}
$$

$$
x = -\frac{4}{6} \pm \frac{8}{6}
$$

Vi väntar med att förkorta $\dfrac{4}{6}$, eftersom bråken redan har samma
nämnare. Lösningarna är

$$
x_1 = -\frac{4}{6} - \frac{8}{6} = -\frac{12}{6} = -2
$$

$$
x_2 = -\frac{4}{6} + \frac{8}{6} = \frac{4}{6} = \frac{2}{3}
$$

Vi kontrollerar i den ursprungliga ekvationens vänsterled, som ska bli 4:

$$
3 \cdot (-2)^2 + 4 \cdot (-2) = 12 - 8 = 4
$$

$$
3 \cdot \left(\frac{2}{3}\right)^2 + 4 \cdot \frac{2}{3} = \frac{4}{3} + \frac{8}{3} = \frac{12}{3} = 4
$$

Båda stämmer.

**Svar:** $x_1 = -2$ och $x_2 = \dfrac{2}{3}$
:::
:::

::: sammanfattning "Sammanfattning"

::: sampunkt "*abc*-formeln"
- $ax^2 + bx + c = 0$ har lösningarna

$$
x = -\frac{b}{2a} \pm \frac{\sqrt{b^2 - 4ac}}{2a}
$$
:::

::: sampunkt "Läs av $a$, $b$ och $c$"
- $a$ står framför $x^2$, $b$ framför $x$, och $c$ är konstanttermen.
- Alla tre tas **med tecken**.
- Ena ledet måste vara **0** först.
:::

::: sampunkt "Fördelen"
- Koefficienten framför $x^2$ får vara vilket tal som helst utom 0.
- Bra när en division skulle ge bråk.
:::

::: sampunkt "Samma lösningar som *pq*-formeln"
- Division med $a$ ger *pq*-formen med $p = \dfrac{b}{a}$ och
  $q = \dfrac{c}{a}$.
- Välj den formel som ger enklast räkning.
:::
:::
