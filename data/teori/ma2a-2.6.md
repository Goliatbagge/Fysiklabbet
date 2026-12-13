---
id: ma2a-2.6
title: Additionsmetoden
course: Matematik nivå 2a
chapter: Räta linjer och ekvationssystem
chapterNumber: 2
section: '2.6'
---

# Additionsmetoden

När ingen variabel står ensam är det ofta enklare att addera
ekvationerna. Vänsterleden läggs ihop och högerleden läggs ihop. Om en
variabel har motsatta koefficienter i de två ekvationerna, som $+y$ och
$-y$, försvinner den.

::: formel "Additionsmetoden"
1. Multiplicera en eller båda ekvationerna så att en variabel får motsatta koefficienter.
2. Addera ekvationerna. Då försvinner den variabeln.
3. Lös ekvationen.
4. Sätt in värdet i en av de ursprungliga ekvationerna.
:::

::: exempel "Exempel 1 — Variabeln försvinner direkt"
hjälpmedel: utan
**Lös ekvationssystemet.**

$$
\begin{cases} x + y = 10 & (1) \\ x - y = 4 & (2) \end{cases}
$$

::: handskrift
typ: ma2a-add1
:::

::: textlosning
$y$ och $-y$ tar ut varandra. Vi adderar ekvationerna:

$$
(x + y) + (x - y) = 10 + 4
$$

$$
2x = 14
$$

Vi dividerar båda led med 2:

$$
x = 7
$$

Detta i ekvation (1), $x + y = 10$, ger

$$
7 + y = 10
$$

$$
y = 3
$$

**Svar:** $x = 7$, $y = 3$
:::
:::

::: exempel "Exempel 2 — Multiplicera först"
hjälpmedel: utan
**Lös ekvationssystemet.**

$$
\begin{cases} 2x + 3y = 13 & (1) \\ 4x - y = 5 & (2) \end{cases}
$$

::: handskrift
typ: ma2a-add2
:::

::: textlosning
Om vi multiplicerar ekvation (2) med 3 får $y$ koefficienten $-3$, som tar ut $+3y$ i (1):

$$
12x - 3y = 15 \qquad (3)
$$

Vi adderar (1) och (3):

$$
(2x + 3y) + (12x - 3y) = 13 + 15
$$

$$
14x = 28
$$

Vi dividerar båda led med 14:

$$
x = 2
$$

Detta i ekvation (2), $4x - y = 5$, ger

$$
8 - y = 5
$$

$$
y = 3
$$

**Svar:** $x = 2$, $y = 3$
:::
:::

::: exempel "Exempel 3 — Multiplicera båda ekvationerna"
hjälpmedel: utan
**Lös ekvationssystemet.**

$$
\begin{cases} 3x + 2y = 16 & (1) \\ 2x + 3y = 14 & (2) \end{cases}
$$

::: handskrift
typ: ma2a-add3
:::

::: textlosning
Vi multiplicerar (1) med 3 och (2) med $-2$, så att $y$ får koefficienterna $6$ och $-6$:

$$
9x + 6y = 48 \qquad (3)
$$

$$
-4x - 6y = -28 \qquad (4)
$$

Vi adderar (3) och (4):

$$
(9x + 6y) + (-4x - 6y) = 48 + (-28)
$$

$$
5x = 20
$$

Vi dividerar båda led med 5:

$$
x = 4
$$

Detta i ekvation (1), $3x + 2y = 16$, ger

$$
12 + 2y = 16
$$

$$
2y = 4
$$

$$
y = 2
$$

Kontroll i (2): $2 \cdot 4 + 3 \cdot 2 = 14$.

**Svar:** $x = 4$, $y = 2$
:::
:::

## Vilken metod ska man välja?

Står en variabel ensam, eller har den koefficienten 1, är
substitutionsmetoden ofta snabbast. Står variablerna i samma ordning i båda
ekvationerna och ingen är ensam, är additionsmetoden ofta enklare. Båda
metoderna ger samma svar.

::: sammanfattning "Sammanfattning"
::: sampunkt "Idén"
- Addera vänsterled och högerled var för sig.
- En variabel med motsatta koefficienter försvinner.
:::

::: sampunkt "Multiplicera först"
- Gör koefficienterna motsatta.
- Multiplicera hela ekvationen, båda led.
:::

::: sampunkt "Sätt in"
- Värdet i en av de ursprungliga ekvationerna.
- Kontrollera i den andra.
:::

::: sampunkt "Välj metod"
- Ensam variabel: substitution.
- Samma ordning, ingen ensam: addition.
:::
:::
