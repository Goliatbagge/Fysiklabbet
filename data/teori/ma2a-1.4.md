---
id: ma2a-1.4
title: Faktorisering
course: Matematik nivå 2a
chapter: Algebra och andragradsekvationer
chapterNumber: 1
section: '1.4'
---

# Faktorisering

Hur mycket är $51^2 - 49^2$? Skriver du om uttrycket som en multiplikation går det att räkna
ut i huvudet. Att skriva ett uttryck som en multiplikation kallas att **faktorisera**. Det är
att multiplicera in baklänges:

- Multiplicera in: $2(x + 7) = 2x + 14$
- Faktorisera: $2x + 14 = 2(x + 7)$

Det som multipliceras med varandra, här 2 och $x + 7$, kallas **faktorer**. Längre fram i
kapitlet löser du ekvationer genom att faktorisera.

## Bryta ut en gemensam faktor

Du har brutit ut ett tal eller $x$ ur ett uttryck. Ibland går det att bryta ut båda på en
gång. Rektangeln i figuren har höjden $2x$ och består av två delar, med areorna
$2x \cdot 3x = 6x^2$ och $2x \cdot 4 = 8x$:

::: figur
<svg viewBox="8 6 246 134" width="288" height="157" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, sans-serif" role="img" aria-label="En rektangel med höjden 2x, delad i två delar. Den vänstra delen har bredden 3x och består av sex kvadrater med sidan x, arean är 6x i kvadrat. Den högra delen har bredden 4 och arean 8x."><rect x="40" y="32" width="120" height="80" fill="#dce9f7"/><rect x="160" y="32" width="88" height="80" fill="#f8e0c8"/><line x1="80" y1="32" x2="80" y2="112" stroke="#8fb2d6" stroke-width="1"/><line x1="120" y1="32" x2="120" y2="112" stroke="#8fb2d6" stroke-width="1"/><line x1="40" y1="72" x2="160" y2="72" stroke="#8fb2d6" stroke-width="1"/><line x1="182" y1="32" x2="182" y2="112" stroke="#d9a273" stroke-width="1"/><line x1="204" y1="32" x2="204" y2="112" stroke="#d9a273" stroke-width="1"/><line x1="226" y1="32" x2="226" y2="112" stroke="#d9a273" stroke-width="1"/><line x1="160" y1="72" x2="248" y2="72" stroke="#d9a273" stroke-width="1"/><rect x="40" y="32" width="208" height="80" fill="none" stroke="#1f2933" stroke-width="1.6"/><line x1="160" y1="32" x2="160" y2="112" stroke="#1f2933" stroke-width="1.6"/><text x="100" y="24" font-size="17" text-anchor="middle" fill="#1f2933">3<tspan font-style="italic">x</tspan></text><text x="204" y="24" font-size="17" text-anchor="middle" fill="#1f2933">4</text><text x="22" y="78" font-size="17" text-anchor="middle" fill="#1f2933">2<tspan font-style="italic">x</tspan></text><text x="100" y="132" font-size="17" text-anchor="middle" fill="#1f5fa8">area 6<tspan font-style="italic">x</tspan><tspan font-size="12" dy="-6">2</tspan></text><text x="204" y="132" font-size="17" text-anchor="middle" fill="#b8480f">area 8<tspan font-style="italic">x</tspan></text></svg>
Hela arean är $6x^2 + 8x = 2x(3x + 4)$.
:::

Båda termerna är $2x$ gånger något. Därför går det att bryta ut $2x$.

::: formel "Bryta ut en gemensam faktor"
$$
ab + ac = a(b + c)
$$

1. Hitta det **största** talet som alla termer går att dela med.
2. Finns $x$ i alla termer? Bryt ut $x$ också.
3. Skriv det du bryter ut framför en parentes. Fyll i parentesen: vad ska det multipliceras
   med för att ge varje term?
4. Kontrollera genom att multiplicera in igen.
:::

Finns $x^2$ i alla termer bryter du ut $x^2$. Eftersom $x^3 = x^2 \cdot x$ blir
$x^3 + 4x^2 = x^2(x + 4)$.

::: exempel "Exempel 1 — Bryt ut så mycket som möjligt (Grund)"
hjälpmedel: utan
**Faktorisera så långt det går.<br>a)&nbsp;$20x - 12$&emsp;&emsp;b)&nbsp;$10x^2 + 15x$**

::: handskrift
typ: ma2a-brytaut
:::

::: textlosning
**a)** Både 20 och 12 går att dela med 2, men också med 4. Vi bryter ut det största talet, 4. Den andra termen innehåller inte $x$, så $x$ går inte att bryta ut.

$4 \cdot 5x = 20x$ och $4 \cdot 3 = 12$, så i parentesen står $5x - 3$:

$$
20x - 12 = 4(5x - 3)
$$

Kontroll: $4(5x - 3) = 4 \cdot 5x - 4 \cdot 3 = 20x - 12$.

**Svar:** $4(5x - 3)$

**b)** Både 10 och 15 går att dela med 5, och båda termerna innehåller $x$. Vi bryter ut $5x$.

$5x \cdot 2x = 10x^2$ och $5x \cdot 3 = 15x$, så i parentesen står $2x + 3$:

$$
10x^2 + 15x = 5x(2x + 3)
$$

Kontroll: $5x(2x + 3) = 5x \cdot 2x + 5x \cdot 3 = 10x^2 + 15x$.

**Svar:** $5x(2x + 3)$
:::
:::

## Konjugatregeln baklänges

I uttrycket $x^2 - 49$ går det inte att bryta ut något. Men båda termerna är kvadrater,
eftersom $49 = 7^2$, och det står ett minustecken emellan. Då passar konjugatregeln, läst
från höger till vänster:

::: formel "Faktorisera med konjugatregeln"
$$
a^2 - b^2 = (a + b)(a - b)
$$

1. Kontrollera att uttrycket är en kvadrat minus en kvadrat.
2. Ta reda på vad som är kvadrerat. Det är $a$ och $b$.
3. Skriv $(a + b)(a - b)$.
:::

Alltså är $x^2 - 49 = (x + 7)(x - 7)$. Står det plus emellan, som i $x^2 + 49$, passar
regeln inte. Det uttrycket går inte att faktorisera.

::: exempel "Exempel 2 — Kvadrat minus kvadrat (Grund)"
hjälpmedel: utan
**Faktorisera.<br>a)&nbsp;$x^2 - 64$&emsp;&emsp;b)&nbsp;$4x^2 - 9$**

::: handskrift
typ: ma2a-faktkonjugat
:::

::: textlosning
**a)** $64 = 8^2$, så uttrycket är en kvadrat minus en kvadrat. Konjugatregeln med $a = x$ och $b = 8$:

$$
x^2 - 64 = x^2 - 8^2 = (x + 8)(x - 8)
$$

**Svar:** $(x + 8)(x - 8)$

**b)** $4x^2 = 2x \cdot 2x = (2x)^2$ och $9 = 3^2$. Konjugatregeln med $a = 2x$ och $b = 3$:

$$
4x^2 - 9 = (2x)^2 - 3^2 = (2x + 3)(2x - 3)
$$

**Svar:** $(2x + 3)(2x - 3)$
:::
:::

Nu går det att räkna ut $51^2 - 49^2$ i huvudet:

$$
51^2 - 49^2 = (51 + 49)(51 - 49) = 100 \cdot 2 = 200
$$

## Kvadreringsreglerna baklänges

Har uttrycket tre termer kan det vara en kvadreringsregel baklänges. Då är två av termerna
kvadrater, och den tredje är mittentermen $2ab$, den dubbla produkten.

::: formel "Faktorisera med en kvadreringsregel"
$$
\begin{aligned}
a^2 + 2ab + b^2 &= (a + b)^2 \\
a^2 - 2ab + b^2 &= (a - b)^2
\end{aligned}
$$

1. Hitta två kvadrater. Ta reda på vad som är kvadrerat. Det är $a$ och $b$.
2. Räkna ut den dubbla produkten, $2ab$. Är den lika med mittentermen?
3. I så fall är uttrycket en kvadrat. Tecknet i parentesen är samma som mittentermens.
:::

::: exempel "Exempel 3 — Är det en kvadrat? (Mellan)"
hjälpmedel: utan
**Undersök om uttrycket går att skriva som en kvadrat. Faktorisera i så fall.<br>a)&nbsp;$x^2 - 12x + 36$&emsp;&emsp;b)&nbsp;$x^2 + 10x + 16$**

::: handskrift
typ: ma2a-faktkvadrat
:::

::: textlosning
**a)** $x^2$ och $36 = 6^2$ är kvadrater, så $a = x$ och $b = 6$. Den dubbla produkten är

$$
2 \cdot x \cdot 6 = 12x
$$

Det stämmer med mittentermen, som har minustecken. Andra kvadreringsregeln baklänges:

$$
x^2 - 12x + 36 = (x - 6)^2
$$

**Svar:** $(x - 6)^2$

**b)** $x^2$ och $16 = 4^2$ är kvadrater, så $a = x$ och $b = 4$. Den dubbla produkten är

$$
2 \cdot x \cdot 4 = 8x
$$

Mittentermen är $10x$, inte $8x$. Ingen av kvadreringsreglerna passar.

**Svar:** Uttrycket går inte att skriva som en kvadrat.
:::
:::

## Bryt ut först

I $3x^2 - 75$ passar ingen av reglerna direkt, eftersom varken 3 eller 75 är en kvadrat. Men
bryter du ut 3 blir det en kvadrat minus en kvadrat kvar i parentesen.

::: formel "Faktorisera så långt det går"
1. Bryt ut det som går att bryta ut.
2. Titta på det som står kvar i parentesen. Två termer: prova konjugatregeln. Tre termer:
   prova en kvadreringsregel.
3. Kontrollera genom att multiplicera ihop igen.
:::

::: exempel "Exempel 4 — Två steg (Mellan)"
hjälpmedel: utan
**Faktorisera så långt det går.<br>a)&nbsp;$3x^2 - 75$&emsp;&emsp;b)&nbsp;$2x^2 + 16x + 32$**

::: handskrift
typ: ma2a-fakttvasteg
:::

::: textlosning
**a)** Både 3 och 75 går att dela med 3. Vi bryter ut 3:

$$
3x^2 - 75 = 3(x^2 - 25)
$$

$25 = 5^2$, så konjugatregeln passar på parentesen:

$$
3(x^2 - 25) = 3(x + 5)(x - 5)
$$

**Svar:** $3(x + 5)(x - 5)$

**b)** Alla tre termerna går att dela med 2. Vi bryter ut 2:

$$
2x^2 + 16x + 32 = 2(x^2 + 8x + 16)
$$

$16 = 4^2$, och den dubbla produkten är $2 \cdot x \cdot 4 = 8x$. Det stämmer med mittentermen, så första kvadreringsregeln passar:

$$
2(x^2 + 8x + 16) = 2(x + 4)^2
$$

**Svar:** $2(x + 4)^2$
:::
:::

::: sammanfattning "Sammanfattning"
::: sampunkt "Bryta ut"
- **Faktorisera**: skriva som en multiplikation.
- $ab + ac = a(b + c)$
- Bryt ut det största talet, och $x$ om det finns i alla termer.
- $10x^2 + 15x = 5x(2x + 3)$
:::

::: sampunkt "Kvadrat minus kvadrat"
- $a^2 - b^2 = (a + b)(a - b)$
- $x^2 - 64 = (x + 8)(x - 8)$
- $4x^2 - 9 = (2x + 3)(2x - 3)$
- Med plus emellan passar regeln inte.
:::

::: sampunkt "Tre termer"
- $a^2 + 2ab + b^2 = (a + b)^2$
- $a^2 - 2ab + b^2 = (a - b)^2$
- Kontrollera att mittentermen är den dubbla produkten, $2ab$.
- $x^2 - 12x + 36 = (x - 6)^2$
:::

::: sampunkt "Så långt det går"
- Bryt ut först, se sedan om en regel passar.
- $3x^2 - 75 = 3(x^2 - 25) = 3(x + 5)(x - 5)$
- Kontrollera genom att multiplicera ihop igen.
:::
:::
