---
id: ma2c-2.8
title: Rotekvationer
course: Matematik nivå 2c
chapter: Algebra och andragradsekvationer
chapterNumber: 2
section: '2.8'
---

# Rotekvationer

En ekvation där variabeln står under ett rottecken kallas **rotekvation**. Ett
exempel är $\sqrt{x + 2} = 17$.

Kvadrering är motsatsen till att dra kvadratroten ur ett tal. Därför blir vi av
med rottecknet genom att kvadrera båda led:

$$
\left(\sqrt{x + 2}\right)^2 = x + 2
$$

::: tips "Lösa rotekvationer"
1. **Lös ut termen med rotuttrycket**, så att den står ensam i ena ledet.
2. **Kvadrera båda led** och lös ekvationen du får.
3. **Kontrollera varje lösning** i den ursprungliga ekvationen. Kvadreringen
   kan ge falska rötter.
:::

::: exempel "Exempel 1 — Rotuttrycket står ensamt (Grund)"
hjälpmedel: utan
**Lös ekvationen<br>a)&nbsp;$\sqrt{x} = 8$&emsp;&emsp;b)&nbsp;$\sqrt{x + 2} = 17$**

::: handskrift
typ: rotekvationer
:::

::: textlosning
**a)** Vi kvadrerar båda led:

$$
\left(\sqrt{x}\right)^2 = 8^2
$$

$$
x = 64
$$

Kontroll av $x = 64$:

$$
\mathrm{VL} = \sqrt{64} = 8 = \mathrm{HL}
$$

Det stämmer.

**Svar:** $x = 64$

**b)** Vi kvadrerar båda led:

$$
\left(\sqrt{x + 2}\right)^2 = 17^2
$$

$$
x + 2 = 289
$$

Vi subtraherar 2 från båda led:

$$
x + 2 - 2 = 289 - 2
$$

$$
x = 287
$$

Kontroll av $x = 287$:

$$
\mathrm{VL} = \sqrt{287 + 2} = \sqrt{289} = 17 = \mathrm{HL}
$$

Det stämmer.

**Svar:** $x = 287$
:::
:::

## Falska rötter

Talen $3$ och $-3$ är olika, men deras kvadrater är lika:

$$
3^2 = 9 \qquad (-3)^2 = 9
$$

Samma sak gäller leden i en ekvation. Är $A = B$, så är också $A^2 = B^2$. Men
$A^2 = B^2$ gäller även när $A = -B$. Därför kan den kvadrerade ekvationen ha
en lösning som den ursprungliga ekvationen saknar. En sådan lösning kallas
**falsk rot**.

Kvadreringen tar däremot aldrig bort någon lösning. Det räcker alltså att
kontrollera de lösningar vi får fram.

::: exempel "Exempel 2 — En falsk rot (Mellan)"
hjälpmedel: utan
**Lös ekvationen $x + 2\sqrt{x} - 8 = 0$.**

::: handskrift
typ: falskrot
:::

::: textlosning
**1. Vi löser ut termen med rotuttrycket.** Vi adderar 8 till båda led:

$$
x + 2\sqrt{x} - 8 + 8 = 0 + 8
$$

$$
x + 2\sqrt{x} = 8
$$

Vi subtraherar $x$ från båda led:

$$
x + 2\sqrt{x} - x = 8 - x
$$

$$
2\sqrt{x} = 8 - x
$$

**2. Vi kvadrerar båda led.** Till vänster kvadreras både 2 och $\sqrt{x}$. Till
höger använder vi andra kvadreringsregeln:

$$
\left(2\sqrt{x}\right)^2 = (8 - x)^2
$$

$$
4x = 64 - 16x + x^2
$$

Vi subtraherar $4x$ från båda led och skriver termerna i ordning:

$$
4x - 4x = 64 - 16x + x^2 - 4x
$$

$$
0 = x^2 - 20x + 64
$$

*pq*-formeln med $p = -20$ och $q = 64$ ger

$$
x = 10 \pm \sqrt{10^2 - 64}
$$

$$
x = 10 \pm \sqrt{36}
$$

$$
x = 10 \pm 6
$$

$$
x_1 = 10 - 6 = 4
$$

$$
x_2 = 10 + 6 = 16
$$

**3. Vi kontrollerar lösningarna** i den ursprungliga ekvationen,
$x + 2\sqrt{x} - 8 = 0$.

Kontroll av $x = 4$:

$$
\mathrm{VL} = 4 + 2\sqrt{4} - 8 = 4 + 4 - 8 = 0 = \mathrm{HL}
$$

Det stämmer.

Kontroll av $x = 16$:

$$
\mathrm{VL} = 16 + 2\sqrt{16} - 8 = 16 + 8 - 8 = 16 \neq \mathrm{HL}
$$

Det stämmer inte, så $x = 16$ är en falsk rot.

**Svar:** $x = 4$
:::
:::

Var kom den falska roten ifrån? Sätter vi in $x = 16$ i $2\sqrt{x} = 8 - x$ blir
vänstra ledet $8$ och högra ledet $-8$. Leden är olika, men de har samma
kvadrat, 64.

## Variabelsubstitution

Innehåller ekvationen både $x$ och $\sqrt{x}$ finns en metod till. Vi byter ut
rotuttrycket mot en ny variabel och får en vanlig andragradsekvation. Det kallas
**variabelsubstitution**.

::: tips "Lösa rotekvationer med variabelsubstitution"
1. **Byt ut** $\sqrt{x}$ mot $t$. Då är $x = t^2$.
2. **Lös** ekvationen med $t$.
3. **Förkasta** negativa värden på $t$, eftersom $\sqrt{x}$ aldrig är negativ.
4. **Gå tillbaka** till $x$ med $x = t^2$ och kontrollera lösningen.
:::

::: exempel "Exempel 3 — Samma ekvation med variabelsubstitution (Avancerad)"
hjälpmedel: utan
**Lös ekvationen $x + 2\sqrt{x} - 8 = 0$ med variabelsubstitution.**

::: handskrift
typ: variabelsubst
:::

::: textlosning
**1. Vi byter variabel.** Sätt $\sqrt{x} = t$. Då är

$$
x = \sqrt{x} \cdot \sqrt{x} = t \cdot t = t^2
$$

och ekvationen blir

$$
t^2 + 2t - 8 = 0
$$

**2. Vi löser ekvationen.** *pq*-formeln med $p = 2$ och $q = -8$ ger

$$
t = -1 \pm \sqrt{1^2 + 8}
$$

$$
t = -1 \pm \sqrt{9}
$$

$$
t = -1 \pm 3
$$

$$
t_1 = -1 - 3 = -4
$$

$$
t_2 = -1 + 3 = 2
$$

**3. Vi förkastar negativa värden.** $t$ är $\sqrt{x}$, och en kvadratrot är
aldrig negativ. Därför förkastas $t_1 = -4$.

**4. Vi går tillbaka till** $x$. $t = 2$ ger

$$
\sqrt{x} = 2
$$

$$
x = 2^2 = 4
$$

Kontroll av $x = 4$:

$$
\mathrm{VL} = 4 + 2\sqrt{4} - 8 = 4 + 4 - 8 = 0 = \mathrm{HL}
$$

Det stämmer.

**Svar:** $x = 4$
:::
:::

::: sammanfattning "Sammanfattning"

::: sampunkt "Rotekvation"
- Variabeln står **under ett rottecken**, till exempel $\sqrt{x + 2} = 17$.
- **Kvadrering** tar bort rottecknet: $\left(\sqrt{x}\right)^2 = x$
:::

::: sampunkt "Lösa med kvadrering"
1. Lös ut **termen med rotuttrycket**.
2. **Kvadrera** båda led och lös ekvationen.
3. **Kontrollera** varje lösning i den ursprungliga ekvationen.
:::

::: sampunkt "Falska rötter"
- Kvadrering kan ge lösningar som **inte** passar i den ursprungliga ekvationen.
- Orsaken är att $3$ och $-3$ har samma kvadrat, 9.
- Därför är kontrollen **en del av lösningen**.
:::

::: sampunkt "Variabelsubstitution"
- Används när både $x$ och $\sqrt{x}$ finns med.
- Sätt $\sqrt{x} = t$. Då är $x = t^2$.
- Negativa $t$ **förkastas**, eftersom $\sqrt{x}$ aldrig är negativ.
:::
:::
