---
id: ma2a-2.5
title: Substitutionsmetoden
course: Matematik nivå 2a
chapter: Räta linjer och ekvationssystem
chapterNumber: 2
section: '2.5'
---

# Substitutionsmetoden

En grafisk lösning ger ofta bara ett ungefärligt svar. Med algebra går det
att lösa ekvationssystem exakt. Den första metoden bygger på att man byter
ut, **substituerar**, en variabel mot ett uttryck.

::: formel "Substitutionsmetoden"
1. Lös ut en av variablerna ur den ena ekvationen.
2. Sätt in uttrycket i den andra ekvationen. Då finns bara en obekant kvar.
3. Lös ekvationen.
4. Sätt in värdet för att få den andra variabeln.
5. Kontrollera i båda ekvationerna.
:::

Metoden passar bäst när en variabel redan står ensam, som $y = 2x - 1$,
eller lätt går att lösa ut, som $y$ i $x + y = 7$.

::: exempel "Exempel 1 — y står redan ensamt"
hjälpmedel: utan
**Lös ekvationssystemet.**

$$
\begin{cases} y = 2x - 1 & (1) \\ 3x + y = 9 & (2) \end{cases}
$$

::: handskrift
typ: ma2a-subst1
:::

::: textlosning
Ekvation (1) säger vad $y$ är. Detta i ekvation (2), $3x + y = 9$, ger

$$
3x + (2x - 1) = 9
$$

$$
5x - 1 = 9
$$

Vi adderar 1 i båda led:

$$
5x = 10
$$

Vi dividerar båda led med 5:

$$
x = 2
$$

Detta i ekvation (1), $y = 2x - 1$, ger

$$
y = 2 \cdot 2 - 1 = 3
$$

Kontroll i (2): $3 \cdot 2 + 3 = 9$.

**Svar:** $x = 2$, $y = 3$
:::
:::

::: exempel "Exempel 2 — Lös först ut en variabel"
hjälpmedel: utan
**Lös ekvationssystemet.**

$$
\begin{cases} x + y = 7 & (1) \\ 2x - y = 5 & (2) \end{cases}
$$

::: handskrift
typ: ma2a-subst2
:::

::: textlosning
Ur ekvation (1) fås

$$
y = 7 - x \qquad (3)
$$

Detta i ekvation (2), $2x - y = 5$, ger

$$
2x - (7 - x) = 5
$$

Minus framför parentesen byter tecken på båda termerna:

$$
2x - 7 + x = 5
$$

$$
3x - 7 = 5
$$

Vi adderar 7 i båda led:

$$
3x = 12
$$

Vi dividerar båda led med 3:

$$
x = 4
$$

Detta i ekvation (3), $y = 7 - x$, ger

$$
y = 7 - 4 = 3
$$

**Svar:** $x = 4$, $y = 3$
:::
:::

::: exempel "Exempel 3 — Biljetter till en match"
hjälpmedel: utan
**En vuxenbiljett kostar 60 kr mer än en barnbiljett. Två vuxna och tre barn betalar tillsammans 520 kr. Vad kostar en barnbiljett och en vuxenbiljett?**

::: handskrift
typ: ma2a-subst3
:::

::: textlosning
Låt en vuxenbiljett kosta $v$ kr och en barnbiljett $b$ kr:

$$
\begin{cases} v = b + 60 & (1) \\ 2v + 3b = 520 & (2) \end{cases}
$$

Detta i ekvation (2), $2v + 3b = 520$, ger

$$
2(b + 60) + 3b = 520
$$

$$
2b + 120 + 3b = 520
$$

$$
5b + 120 = 520
$$

Vi subtraherar 120 i båda led:

$$
5b = 400
$$

Vi dividerar båda led med 5:

$$
b = 80
$$

Detta i ekvation (1), $v = b + 60$, ger

$$
v = 80 + 60 = 140
$$

Kontroll: $2 \cdot 140 + 3 \cdot 80 = 280 + 240 = 520$.

**Svar:** En barnbiljett kostar 80 kr och en vuxenbiljett 140 kr.
:::
:::

::: sammanfattning "Sammanfattning"
::: sampunkt "Idén"
- Byt ut en variabel mot ett uttryck.
- Då blir det en ekvation med en obekant.
:::

::: sampunkt "Arbetsgång"
- Lös ut, till exempel $y = 7 - x$.
- Sätt in i den andra ekvationen.
- Lös och sätt in igen.
:::

::: sampunkt "Parenteser"
- Sätt uttrycket inom parentes.
- $2x - (7 - x) = 2x - 7 + x$
:::

::: sampunkt "Kontroll"
- Sätt in båda värdena i båda ekvationerna.
- Svara med båda värdena.
:::
:::
