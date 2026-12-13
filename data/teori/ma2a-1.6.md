---
id: ma2a-1.6
title: 'Nollproduktmetoden'
course: Matematik nivå 2a
chapter: Algebra och andragradsekvationer
chapterNumber: 1
section: '1.6'
---

# Nollproduktmetoden

En del andragradsekvationer går att lösa utan formel, om man först
skriver dem som en produkt. Metoden bygger på en enkel iakttagelse om
talet noll.

## Nollproduktsatsen

Om man multiplicerar två tal och får 0, måste ett av talen vara 0. Det
finns inget annat sätt att få produkten noll: $3 \cdot 5$ är inte 0, men
$3 \cdot 0$ och $0 \cdot 5$ är det.

::: formel "Nollproduktsatsen"
$$
a \cdot b = 0 \quad \text{betyder att} \quad a = 0 \quad \text{eller} \quad b = 0
$$

Varje faktor som kan bli noll ger en lösning.
:::

::: exempel "Exempel 1 — En produkt som är noll"
hjälpmedel: utan
**Lös ekvationerna.<br>a)&nbsp;$(x - 3)(x + 5) = 0$&emsp;&emsp;b)&nbsp;$x(2x - 7) = 0$**

::: handskrift
typ: ma2a-nollprod
:::

::: textlosning
**a)** Produkten är 0, så någon av parenteserna är 0:

$$
x - 3 = 0 \quad \text{eller} \quad x + 5 = 0
$$

$$
x_1 = 3 \qquad x_2 = -5
$$

**Svar:** $x_1 = 3$, $x_2 = -5$

**b)** Faktorerna är $x$ och $2x - 7$:

$$
x = 0 \quad \text{eller} \quad 2x - 7 = 0
$$

Den andra ekvationen ger $2x = 7$ och $x = 3{,}5$.

$$
x_1 = 0 \qquad x_2 = 3{,}5
$$

**Svar:** $x_1 = 0$, $x_2 = 3{,}5$
:::
:::

## Faktorisera först

Står det inte en produkt från början kan man ofta bryta ut en faktor, som
i förra kapitlets avsnitt om faktorisering. Ett krav är att det står **0** i
ena ledet: flytta därför över alla termer till samma led innan du
faktoriserar.

::: exempel "Exempel 2 — Bryt ut x"
hjälpmedel: utan
**Lös ekvationen $x^2 - 6x = 0$.**

::: handskrift
typ: ma2a-nollprodbryt
:::

::: textlosning
Båda termerna innehåller $x$, så vi bryter ut $x$:

$$
x(x - 6) = 0
$$

Nollproduktsatsen ger

$$
x = 0 \quad \text{eller} \quad x - 6 = 0
$$

$$
x_1 = 0 \qquad x_2 = 6
$$

**Svar:** $x_1 = 0$, $x_2 = 6$
:::
:::

::: härledning "Dividera inte med x"
Det är frestande att lösa $x^2 = 6x$ genom att dividera båda led med $x$.
Då får man $x = 6$, men lösningen $x = 0$ försvinner, eftersom man inte får
dividera med 0. Samla i stället allt i ett led och faktorisera.
:::

::: exempel "Exempel 3 — Samla allt i ett led"
hjälpmedel: utan
**Lös ekvationen $3x^2 = 12x$.**

::: handskrift
typ: ma2a-nollprodekv
:::

::: textlosning
Vi subtraherar $12x$ i båda led, så att det står 0 i högra ledet:

$$
3x^2 - 12x = 12x - 12x
$$

$$
3x^2 - 12x = 0
$$

Båda termerna innehåller $3x$. Vi bryter ut $3x$:

$$
3x(x - 4) = 0
$$

Nollproduktsatsen ger

$$
3x = 0 \quad \text{eller} \quad x - 4 = 0
$$

$$
x_1 = 0 \qquad x_2 = 4
$$

Prövning: $3 \cdot 4^2 = 48$ och $12 \cdot 4 = 48$. För $x = 0$ blir båda leden 0.

**Svar:** $x_1 = 0$, $x_2 = 4$
:::
:::

::: sammanfattning "Sammanfattning"
::: sampunkt "Nollproduktsatsen"
- $a \cdot b = 0$ betyder $a = 0$ eller $b = 0$.
- Varje faktor ger en lösning.
:::

::: sampunkt "Arbetsgång"
- Samla alla termer i ett led, 0 i det andra.
- Faktorisera.
- Sätt varje faktor lika med 0.
:::

::: sampunkt "Exempel"
- $x^2 - 6x = 0$
- $x(x - 6) = 0$
- $x_1 = 0$, $x_2 = 6$
:::

::: sampunkt "Vanligt fel"
- Dividera inte med $x$.
- Då försvinner lösningen $x = 0$.
:::
:::
