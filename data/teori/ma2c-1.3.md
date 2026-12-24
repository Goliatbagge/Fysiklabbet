---
id: ma2c-1.3
title: Additionsmetoden
course: Matematik nivå 2c
chapter: Linjära ekvationssystem
chapterNumber: 1
section: '1.3'
---

# Additionsmetoden

Två ekvationer kan adderas **led för led**: vänsterleden för sig och
högerleden för sig. Eftersom vi lägger till lika mycket i båda leden
stämmer likheten fortfarande.

Det kan vi använda för att lösa ekvationssystem. Finns samma term i båda
ekvationerna men med **olika tecken**, till exempel $+5y$ och $-5y$, tar
termerna ut varandra i additionen. Den variabeln försvinner, och kvar blir
en ekvation med bara en variabel. Metoden kallas **additionsmetoden**.

::: tips "Lösa ekvationssystem med additionsmetoden"
1. Multiplicera en eller båda ekvationerna så att samma variabelterm finns
   i båda, fast med olika tecken. (Hoppa över steget om det redan är så.)
2. Addera ekvationerna led för led, så att den ena variabeln försvinner,
   och lös ekvationen som blir kvar.
3. Sätt in värdet i någon av de tidigare ekvationerna och beräkna den
   andra variabeln.
:::

::: exempel "Exempel 1: Addera direkt (Grund)"
hjälpmedel: utan
**Lös ekvationssystemet med additionsmetoden.**

$$
\begin{cases}
-2x + 5y = 6 \\
4x - 5y = 12
\end{cases}
$$

::: handskrift
typ: additionsmetoden
:::

::: textlosning
Vi numrerar ekvationerna.

$$
\begin{cases}
-2x + 5y = 6 & (1) \\
4x - 5y = 12 & (2)
\end{cases}
$$

I ekvation (1) står $+5y$ och i ekvation (2) står $-5y$. Termerna tar ut
varandra när vi adderar ekvationerna led för led:

$$
\begin{array}{rcl}
-2x + 5y & = & 6 \\
+\quad 4x - 5y & = & 12 \\
\hline
2x & = & 18
\end{array}
$$

Vi dividerar båda led med 2:

$$
\frac{2x}{2} = \frac{18}{2}
$$

$$
x = 9
$$

Nu saknas $y$. Detta i ekvation (1), $-2x + 5y = 6$, ger

$$
-2 \cdot 9 + 5y = 6
$$

$$
-18 + 5y = 6
$$

Vi adderar 18 till båda led:

$$
-18 + 5y + 18 = 6 + 18
$$

$$
5y = 24
$$

Vi dividerar båda led med 5:

$$
\frac{5y}{5} = \frac{24}{5}
$$

$$
y = 4{,}8
$$

**Svar:**

$$
\begin{cases}
x = 9 \\
y = 4{,}8
\end{cases}
$$
:::
:::

::: exempel "Exempel 2: Multiplicera ena ekvationen först (Mellan)"
hjälpmedel: utan
**Lös ekvationssystemet med additionsmetoden.**

$$
\begin{cases}
5x + 4y = 30 \\
2x - 8y = -12
\end{cases}
$$

::: handskrift
typ: multiplicerasystem
:::

::: textlosning
Vi numrerar ekvationerna.

$$
\begin{cases}
5x + 4y = 30 & (1) \\
2x - 8y = -12 & (2)
\end{cases}
$$

Termerna $+4y$ och $-8y$ har olika tecken men tar inte ut varandra. Om vi
multiplicerar ekvation (1) med 2 blir termen $+8y$. **Alla** termer i båda
led ska då multipliceras med 2:

$$
2 \cdot (5x + 4y) = 2 \cdot 30
$$

$$
10x + 8y = 60
$$

Vi adderar den nya ekvationen och ekvation (2):

$$
\begin{array}{rcl}
10x + 8y & = & 60 \\
+\quad 2x - 8y & = & -12 \\
\hline
12x & = & 48
\end{array}
$$

Vi dividerar båda led med 12:

$$
\frac{12x}{12} = \frac{48}{12}
$$

$$
x = 4
$$

Detta i ekvation (1), $5x + 4y = 30$, ger

$$
5 \cdot 4 + 4y = 30
$$

$$
20 + 4y = 30
$$

Vi subtraherar 20 från båda led:

$$
20 + 4y - 20 = 30 - 20
$$

$$
4y = 10
$$

Vi dividerar båda led med 4:

$$
\frac{4y}{4} = \frac{10}{4}
$$

$$
y = 2{,}5
$$

**Svar:**

$$
\begin{cases}
x = 4 \\
y = 2{,}5
\end{cases}
$$
:::
:::

::: tips "När termerna har samma tecken"
I ekvationssystemet

$$
\begin{cases}
4x + 3y = 11 \\
2x + 3y = 7
\end{cases}
$$

står $+3y$ i båda ekvationerna. Multiplicera då den ena ekvationen med
$-1$. Alla dess termer byter tecken, och ekvationerna kan adderas:

$$
\begin{array}{rcl}
4x + 3y & = & 11 \\
+\quad -2x - 3y & = & -7 \\
\hline
2x & = & 4
\end{array}
$$

Det är samma sak som att **subtrahera** den undre ekvationen från den övre.
:::

::: exempel "Exempel 3: Multiplicera båda ekvationerna (Mellan)"
hjälpmedel: utan
**Lös ekvationssystemet med additionsmetoden.**

$$
\begin{cases}
2x + 7y = 8 \\
5x + 9y = 3
\end{cases}
$$

::: handskrift
typ: multbadasystem
:::

::: textlosning
Vi numrerar ekvationerna.

$$
\begin{cases}
2x + 7y = 8 & (1) \\
5x + 9y = 3 & (2)
\end{cases}
$$

Här finns inget heltal att multiplicera bara den ena ekvationen med. Då
multiplicerar vi **båda**. Termerna $2x$ och $5x$ kan båda bli $10x$, om vi
multiplicerar ekvation (1) med 5 och ekvation (2) med 2. För att tecknen ska
bli olika multiplicerar vi ekvation (2) med $-2$ i stället.

Ekvation (1) multiplicerad med 5:

$$
5 \cdot (2x + 7y) = 5 \cdot 8
$$

$$
10x + 35y = 40
$$

Ekvation (2) multiplicerad med $-2$:

$$
-2 \cdot (5x + 9y) = -2 \cdot 3
$$

$$
-10x - 18y = -6
$$

Vi adderar de nya ekvationerna:

$$
\begin{array}{rcl}
10x + 35y & = & 40 \\
+\quad -10x - 18y & = & -6 \\
\hline
17y & = & 34
\end{array}
$$

Vi dividerar båda led med 17:

$$
\frac{17y}{17} = \frac{34}{17}
$$

$$
y = 2
$$

Detta i ekvation (1), $2x + 7y = 8$, ger

$$
2x + 7 \cdot 2 = 8
$$

$$
2x + 14 = 8
$$

Vi subtraherar 14 från båda led:

$$
2x + 14 - 14 = 8 - 14
$$

$$
2x = -6
$$

Vi dividerar båda led med 2:

$$
\frac{2x}{2} = \frac{-6}{2}
$$

$$
x = -3
$$

**Svar:**

$$
\begin{cases}
x = -3 \\
y = 2
\end{cases}
$$
:::
:::

::: sammanfattning "Sammanfattning"

::: sampunkt "Additionsmetoden"
1. Se till att **samma variabelterm** finns i båda ekvationerna, med
   **olika tecken**.
2. Addera ekvationerna **led för led**, så att variabeln försvinner.
3. Lös ekvationen som blir kvar.
4. Sätt in värdet i en tidigare ekvation.
:::

::: sampunkt "Få termerna att ta ut varandra"
- $+5y$ och $-5y$: addera direkt.
- $+4y$ och $-8y$: multiplicera den övre med 2.
- $+3y$ och $+3y$: multiplicera den ena med $-1$. Det är samma sak som att
  subtrahera ekvationerna.
:::

::: sampunkt "Multiplicera rätt"
- **Alla** termer i **båda** led ska multipliceras.
- Räcker det inte med en ekvation: multiplicera var och en med den
  **andras** koefficient, och sätt minustecken på den ena.
:::

::: sampunkt "Vilken metod ska du välja?"
- **Substitution**: när en variabel redan står ensam eller är lätt att
  lösa ut.
- **Addition**: när båda ekvationerna står på formen $ax + by = c$.
:::
:::
