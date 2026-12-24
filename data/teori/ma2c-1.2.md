---
id: ma2c-1.2
title: Substitutionsmetoden
course: Matematik nivå 2c
chapter: Linjära ekvationssystem
chapterNumber: 1
section: '1.2'
---

# Substitutionsmetoden

Vi har löst ekvationssystem grafiskt. De går också att lösa
**algebraiskt**, alltså genom att räkna. Då får man alltid ett exakt svar,
även när skärningspunkten är svår att läsa av. En sådan metod är
**substitutionsmetoden**.

Ordet substitution betyder utbyte. Vi byter ut den ena variabeln mot ett
uttryck som är lika stort. Då blir det en ekvation med bara **en**
variabel, och en sådan kan vi lösa.

::: tips "Lösa ekvationssystem med substitutionsmetoden"
1. Lös ut en av variablerna ur en av ekvationerna.
2. **Byt ut** variabeln mot uttrycket i den **andra** ekvationen.
3. Lös ekvationen, som nu bara innehåller en variabel.
4. Sätt in värdet i någon av de tidigare ekvationerna och beräkna den
   andra variabeln.
:::

::: exempel "Exempel 1: Ena variabeln står redan ensam (Grund)"
hjälpmedel: utan
**Lös ekvationssystemet med substitutionsmetoden.**

$$
\begin{cases}
y = 2x - 4 \\
y = -x + 5
\end{cases}
$$

::: handskrift
typ: substitutionutlost
:::

::: textlosning
Vi numrerar ekvationerna, så att vi kan hänvisa till dem.

$$
\begin{cases}
y = 2x - 4 & (1) \\
y = -x + 5 & (2)
\end{cases}
$$

I ekvation (1) står $y$ ensamt. Vi byter ut $y$ i ekvation (2) mot
$2x - 4$. Det ger

$$
2x - 4 = -x + 5
$$

Vi adderar $x$ till båda led, så att alla $x$-termer hamnar i
vänsterledet:

$$
2x - 4 + x = -x + 5 + x
$$

$$
3x - 4 = 5
$$

Vi adderar 4 till båda led:

$$
3x - 4 + 4 = 5 + 4
$$

$$
3x = 9
$$

Vi dividerar båda led med 3:

$$
\frac{3x}{3} = \frac{9}{3}
$$

$$
x = 3
$$

Nu saknas $y$. Vi sätter in $x = 3$ i en av ekvationerna. Vilken vi väljer
spelar ingen roll, eftersom lösningen passar i båda. Detta i ekvation (1),
$y = 2x - 4$, ger

$$
y = 2 \cdot 3 - 4 = 6 - 4 = 2
$$

Det är samma ekvationssystem som vi löste grafiskt i förra avsnittet, och
svaret blir detsamma: linjerna skär varandra i punkten $(3, 2)$.

**Svar:**

$$
\begin{cases}
x = 3 \\
y = 2
\end{cases}
$$
:::
:::

::: exempel "Exempel 2: Lös ut en variabel först (Mellan)"
hjälpmedel: utan
**Lös ekvationssystemet med substitutionsmetoden.**

$$
\begin{cases}
2x - y = 7 \\
x - 3y = 1
\end{cases}
$$

::: handskrift
typ: substitutionlosut
:::

::: textlosning
Vi numrerar ekvationerna.

$$
\begin{cases}
2x - y = 7 & (1) \\
x - 3y = 1 & (2)
\end{cases}
$$

Ingen variabel står ensam, så vi måste först lösa ut en. I ekvation (2)
har $x$ varken ett tal eller ett minustecken framför sig, så $x$ är
enklast att lösa ut. Vi adderar $3y$ till båda led:

$$
x - 3y + 3y = 1 + 3y
$$

$$
x = 1 + 3y \qquad (3)
$$

Uttrycket kom ur ekvation (2). Därför sätter vi in det i den **andra**
ekvationen, alltså (1). Parentesen behövs, eftersom hela uttrycket ska
multipliceras med 2. Detta i ekvation (1), $2x - y = 7$, ger

$$
2(1 + 3y) - y = 7
$$

$$
2 + 6y - y = 7
$$

$$
2 + 5y = 7
$$

Vi subtraherar 2 från båda led:

$$
2 + 5y - 2 = 7 - 2
$$

$$
5y = 5
$$

Vi dividerar båda led med 5:

$$
\frac{5y}{5} = \frac{5}{5}
$$

$$
y = 1
$$

Nu saknas $x$. I ekvation (3) står $x$ redan ensamt, så där går det
snabbast. Detta i ekvation (3), $x = 1 + 3y$, ger

$$
x = 1 + 3 \cdot 1 = 1 + 3 = 4
$$

**Svar:**

$$
\begin{cases}
x = 4 \\
y = 1
\end{cases}
$$
:::
:::

::: sammanfattning "Sammanfattning"

::: sampunkt "Substitutionsmetoden"
1. Lös ut en variabel ur den ena ekvationen.
2. **Byt ut** variabeln mot uttrycket i den **andra** ekvationen.
3. Lös den ekvationen, som nu bara har en variabel.
4. Sätt in värdet i en tidigare ekvation och beräkna den andra variabeln.
:::

::: sampunkt "Välj rätt variabel att lösa ut"
- Ta den som är **enklast**: den som varken har ett tal eller ett
  minustecken framför sig.
- Står en variabel redan ensam kan du byta ut den direkt.
- Sätt **parentes** runt uttrycket när du sätter in det.
:::

::: sampunkt "Numrera ekvationerna"
- Skriv (1), (2) och (3) efter ekvationerna.
- Skriv i varje steg vilken du använder, till exempel "Detta i ekvation
  (1) ger". Då går lösningen lätt att följa.
:::

::: sampunkt "Sista steget"
- Sätt in det första värdet i **vilken som helst** av de tidigare
  ekvationerna.
- Kontrollera genom att sätta in båda värdena i den ekvation du inte
  använde sist. Leden ska bli lika.
:::
:::
