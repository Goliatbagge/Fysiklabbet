---
id: ma1a-3.3
title: Parenteser och faktorisering
course: Matematik nivå 1a
chapter: Formler och ekvationer
chapterNumber: 3
section: '3.3'
---

# Parenteser och faktorisering

I förra avsnittet kostade tre biobiljetter och en enda påse popcorn
$3x + 45$ kr. Nu köper tre kompisar var sin biljett för $x$ kr och var sin
påse popcorn för 45 kr. En person betalar $x + 45$ kr, så tre personer betalar
$3(x + 45)$ kr. Man kan lika gärna räkna de tre biljetterna för sig och de tre
påsarna för sig: $3x + 3 \cdot 45 = 3x + 135$ kr. Det är samma kostnad,
skriven på två sätt. I det här avsnittet går vi igenom hur man byter mellan
de två skrivsätten.

## Multiplicera in i en parentes

Mellan ett tal och en parentes skrivs inget multiplikationstecken:
$3(x + 4)$ betyder $3 \cdot (x + 4)$. Att skriva om uttrycket utan parentes
kallas att **multiplicera in**. Då multipliceras talet framför parentesen med
**varje** term i parentesen.

Figuren visar varför. Rektangeln har höjden 3 och bredden $x + 4$, så arean är
$3(x + 4)$. Den består av två delar, och delarnas areor är $3x$ och 12.

::: figur
<svg viewBox="8 8 258 124" width="387" height="186" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, sans-serif" role="img" aria-label="En rektangel med höjden 3 och bredden x + 4, delad i två delar. Den vänstra delen har bredden x och arean 3 gånger x. Den högra delen har bredden 4 och består av 3 gånger 4 rutor, alltså 12."><rect x="30" y="34" width="134" height="72" fill="#dce9f7"/><rect x="164" y="34" width="96" height="72" fill="#f8e0c8"/><line x1="30" y1="58" x2="164" y2="58" stroke="#8fb2d6" stroke-width="1"/><line x1="164" y1="58" x2="260" y2="58" stroke="#d9a273" stroke-width="1"/><line x1="30" y1="82" x2="164" y2="82" stroke="#8fb2d6" stroke-width="1"/><line x1="164" y1="82" x2="260" y2="82" stroke="#d9a273" stroke-width="1"/><line x1="188" y1="34" x2="188" y2="106" stroke="#d9a273" stroke-width="1"/><line x1="212" y1="34" x2="212" y2="106" stroke="#d9a273" stroke-width="1"/><line x1="236" y1="34" x2="236" y2="106" stroke="#d9a273" stroke-width="1"/><rect x="30" y="34" width="230" height="72" fill="none" stroke="#1f2933" stroke-width="1.6"/><line x1="164" y1="34" x2="164" y2="106" stroke="#1f2933" stroke-width="1.6"/><text x="97" y="24" font-size="16" text-anchor="middle" fill="#1f5fa8"><tspan font-style="italic">x</tspan></text><text x="212" y="24" font-size="16" text-anchor="middle" fill="#b8480f">4</text><text x="19" y="75.5" font-size="16" text-anchor="middle" fill="#1f2933">3</text><text x="97" y="127" font-size="15" text-anchor="middle" fill="#1f5fa8">3 · <tspan font-style="italic">x</tspan> = 3<tspan font-style="italic">x</tspan></text><text x="212" y="127" font-size="15" text-anchor="middle" fill="#b8480f">3 · 4 = 12</text></svg>

Hela arean är lika stor som de två delarna tillsammans: $3(x + 4) = 3x + 12$.
:::

::: formel "Multiplicera in"
$$
a(b + c) = ab + ac \qquad a(b - c) = ab - ac
$$

Talet framför parentesen gånger **varje** term i parentesen.
:::

::: exempel "Exempel 1 — Multiplicera in (Grund)"
hjälpmedel: utan
**Multiplicera in i parentesen.<br>a)&nbsp;$4(x + 6)$&emsp;&emsp;b)&nbsp;$2(3x - 5)$**

::: handskrift
typ: ma1a-multin
:::

::: textlosning
**a)** Vi multiplicerar 4 med varje term i parentesen:

$$
4(x + 6) = 4 \cdot x + 4 \cdot 6 = 4x + 24
$$

**Svar:** $4x + 24$

**b)** Vi multiplicerar 2 med varje term. Två gånger $3x$ är $6x$:

$$
2(3x - 5) = 2 \cdot 3x - 2 \cdot 5 = 6x - 10
$$

**Svar:** $6x - 10$
:::
:::

Är du osäker kan du sätta in ett tal i båda uttrycken och se om de får samma
värde. Med $x = 2$ är $4(2 + 6) = 4 \cdot 8 = 32$, och $4 \cdot 2 + 24 = 8 + 24 = 32$.

## Minus framför parentesen

Du har 100 kr och köper en smörgås för $x$ kr och en kopp te för 20 kr. Kvar har
du $100 - (x + 20)$ kr. Både smörgåsen och teet ska dras bort, så det
är samma sak som $100 - x - 20$ kr. Minustecknet gäller alltså **båda**
termerna i parentesen.

Står det minus i parentesen blir det plus. Ett minustecken framför
en parentes betyder $-1$ gånger parentesen, och lika tecken ger ett positivt
svar:

$$
-(x - 8) = -1 \cdot x - 1 \cdot (-8) = -x + 8
$$

::: formel "Minus framför parentesen"
Alla termer i parentesen byter tecken när parentesen tas bort:

- $-(x + 9) = -x - 9$
- $-(x - 9) = -x + 9$
- $-4(x - 3) = -4x + 12$
:::

::: exempel "Exempel 2 — Minus framför parentesen (Mellan)"
hjälpmedel: utan
**Ta bort parentesen och förenkla om det går.<br>a)&nbsp;$-2(x - 5)$&emsp;&emsp;b)&nbsp;$9 - (x + 2)$**

::: handskrift
typ: ma1a-minusparentes
:::

::: textlosning
**a)** Vi multiplicerar $-2$ med varje term. Lika tecken ger ett positivt svar, så $-2 \cdot (-5) = 10$:

$$
-2(x - 5) = -2 \cdot x - 2 \cdot (-5) = -2x + 10
$$

**Svar:** $-2x + 10$

**b)** Båda termerna i parentesen byter tecken. Sedan slår vi ihop talen, $9 - 2 = 7$:

$$
9 - (x + 2) = 9 - x - 2 = 7 - x
$$

**Svar:** $7 - x$
:::
:::

## Förenkla uttryck med parenteser

Står det en parentes i ett uttryck tar man först bort den genom att
multiplicera in. Sedan slår man ihop likadana termer.

::: exempel "Exempel 3 — Förenkla (Mellan)"
hjälpmedel: utan
**Förenkla uttrycken.<br>a)&nbsp;$5(x + 2) + 3x$&emsp;&emsp;b)&nbsp;$6(x + 1) - 2(x + 4)$**

::: handskrift
typ: ma1a-parentesforenkla
:::

::: textlosning
**a)** Först multiplicerar vi in 5, sedan slår vi ihop $x$-termerna:

$$
5(x + 2) + 3x = 5x + 10 + 3x = 8x + 10
$$

**Svar:** $8x + 10$

**b)** Vi multiplicerar in 6 i den första parentesen och $-2$ i den andra. Sedan slår vi ihop $x$-termerna och talen var för sig:

$$
6(x + 1) - 2(x + 4) = 6x + 6 - 2x - 8 = 4x - 2
$$

**Svar:** $4x - 2$
:::
:::

## Faktorisera

Tal som multipliceras med varandra kallas **faktorer**. I $3 \cdot 5$ är 3 och 5
faktorer. Att **faktorisera** är att multiplicera in baklänges: man skriver
ett uttryck som en multiplikation, med en faktor framför en parentes.

Då letar man efter ett tal som alla termer går att dela med. I $4x + 14$ går
både 4 och 14 att dela med 2. Vi skriver båda termerna som 2 gånger något och
**bryter ut** faktorn 2, alltså sätter den framför en parentes:

$$
4x + 14 = 2 \cdot 2x + 2 \cdot 7 = 2(2x + 7)
$$

::: formel "Faktorisera"
1. Hitta det **största** talet som alla termer går att dela med.
2. Skriv talet framför en parentes.
3. Fyll i parentesen: vad ska talet multipliceras med för att ge varje term?
4. Kontrollera genom att multiplicera in igen.
:::

Finns variabeln i alla termer går den också att bryta ut. I $x^2 + 7x$ är
$x^2 = x \cdot x$ och $7x = x \cdot 7$, så båda termerna har faktorn $x$.

::: exempel "Exempel 4 — Bryt ut en faktor (Mellan)"
hjälpmedel: utan
**Faktorisera uttrycken så långt det går.<br>a)&nbsp;$6x + 15$&emsp;&emsp;b)&nbsp;$8x - 12$&emsp;&emsp;c)&nbsp;$x^2 + 7x$**

::: handskrift
typ: ma1a-faktorisera
:::

::: textlosning
**a)** 6 och 15 går båda att dela med 3. Vi bryter ut 3. Tre gånger $2x$ är $6x$, och tre gånger 5 är 15:

$$
6x + 15 = 3(2x + 5)
$$

Kontroll: $3(2x + 5) = 3 \cdot 2x + 3 \cdot 5 = 6x + 15$

**Svar:** $3(2x + 5)$

**b)** 8 och 12 går båda att dela med 2, men också med 4. Vi bryter ut det största talet, 4:

$$
8x - 12 = 4(2x - 3)
$$

Kontroll: $4(2x - 3) = 4 \cdot 2x - 4 \cdot 3 = 8x - 12$

**Svar:** $4(2x - 3)$

**c)** Båda termerna innehåller $x$. Vi bryter ut $x$:

$$
x^2 + 7x = x(x + 7)
$$

Kontroll: $x(x + 7) = x \cdot x + x \cdot 7 = x^2 + 7x$

**Svar:** $x(x + 7)$
:::
:::

Ibland är hela termen lika med det man bryter ut. Då blir det en etta kvar:
$5x + 5 = 5(x + 1)$. Ettan får inte glömmas bort, för $5 \cdot 1 = 5$.

::: sammanfattning "Sammanfattning"
::: sampunkt "Multiplicera in"
- Talet framför gånger **varje** term.
- $3(x + 4) = 3x + 12$
- $2(3x - 5) = 6x - 10$
:::

::: sampunkt "Minus framför"
- Alla termer byter tecken.
- $-(x + 9) = -x - 9$
- $-2(x - 5) = -2x + 10$
:::

::: sampunkt "Förenkla"
- Ta först bort parentesen.
- Slå sedan ihop likadana termer.
- $5(x + 2) + 3x = 8x + 10$
:::

::: sampunkt "Faktorisera"
- Multiplicera in baklänges: bryt ut det största talet som alla termer går att dela med.
- $6x + 15 = 3(2x + 5)$
- $x^2 + 7x = x(x + 7)$
- Kontrollera genom att multiplicera in.
:::
:::
