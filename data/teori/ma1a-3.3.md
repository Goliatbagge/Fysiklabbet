---
id: ma1a-3.3
title: Parenteser och faktorisering
course: Matematik nivå 1a
chapter: Formler och ekvationer
chapterNumber: 3
section: '3.3'
---

# Parenteser och faktorisering

Tre kompisar köper var sin biobiljett och var sin påse popcorn. Det kostar
$3(x + 45)$ kr, om en biljett kostar $x$ kr. Men man kan lika gärna räkna
biljetterna för sig och popcornen för sig: $3x + 3 \cdot 45 = 3x + 135$.
I det här avsnittet tar vi bort parenteser genom att multiplicera in, och
gör det omvända: sätter in en parentes genom att **faktorisera**.

## Multiplicera in i en parentes

Talet framför parentesen multipliceras med **varje** term i parentesen,
inte bara med den första. Figuren visar varför: en rektangel som är 3 hög
och $x + 4$ bred består av två delar, och hela arean är summan av delarnas
areor.

::: figur
<svg viewBox="0 0 266 106" width="361" height="144" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, sans-serif"><rect x="22" y="22" width="160" height="78" fill="#e3ecf6" stroke="#1f2933" stroke-width="1.6"/><rect x="182" y="22" width="80" height="78" fill="#f4e7d3" stroke="#1f2933" stroke-width="1.6"/><text x="102" y="15" font-size="14" text-anchor="middle" fill="#1f2933"><tspan font-style="italic">x</tspan></text><text x="222" y="15" font-size="14" text-anchor="middle" fill="#1f2933">4</text><text x="15" y="66" font-size="14" text-anchor="end" fill="#1f2933">3</text><text x="102" y="66" font-size="14" text-anchor="middle" fill="#1f2933">3 · <tspan font-style="italic">x</tspan> = 3<tspan font-style="italic">x</tspan></text><text x="222" y="66" font-size="14" text-anchor="middle" fill="#1f2933">3 · 4 = 12</text></svg>

Arean av hela rektangeln är $3(x + 4)$, och arean av de två delarna är $3x + 12$.
:::

::: formel "Multiplicera in"
$$
a(b + c) = ab + ac \qquad a(b - c) = ab - ac
$$

- $3(x + 4) = 3x + 12$
- Ett minustecken framför parentesen byter tecken på varje term:
  $-2(x - 5) = -2x + 10$.
:::

::: exempel "Exempel 1 — Multiplicera in"
hjälpmedel: utan
**Multiplicera in i parentesen.<br>a)&nbsp;$3(x + 4)$&emsp;&emsp;b)&nbsp;$-2(x - 5)$**

::: handskrift
typ: ma1a-multin
:::

::: textlosning
**a)** 3 multipliceras med båda termerna:

$$
3(x + 4) = 3 \cdot x + 3 \cdot 4 = 3x + 12
$$

**Svar:** $3x + 12$

**b)** $-2$ multipliceras med båda termerna. Minus gånger minus blir plus:

$$
-2(x - 5) = -2 \cdot x - 2 \cdot (-5) = -2x + 10
$$

**Svar:** $-2x + 10$
:::
:::

## Förenkla uttryck med parenteser

Står det en parentes i ett uttryck tar man först bort den genom att
multiplicera in. Sedan slår man ihop likadana termer.

::: exempel "Exempel 2 — Förenkla"
hjälpmedel: utan
**Förenkla uttrycken.<br>a)&nbsp;$5(x + 2) + 3x$&emsp;&emsp;b)&nbsp;$2(3x - 1) - 4x$**

::: handskrift
typ: ma1a-parentesforenkla
:::

::: textlosning
**a)** Först multiplicerar vi in 5, sedan slår vi ihop $x$-termerna:

$$
5(x + 2) + 3x = 5x + 10 + 3x = 8x + 10
$$

**Svar:** $8x + 10$

**b)** Först multiplicerar vi in 2, sedan slår vi ihop $x$-termerna:

$$
2(3x - 1) - 4x = 6x - 2 - 4x = 2x - 2
$$

**Svar:** $2x - 2$
:::
:::

## Faktorisera

Att **faktorisera** är att göra tvärtom: man letar efter en faktor som
finns i alla termer och bryter ut den framför en parentes. I $6x + 15$ är
både 6 och 15 delbara med 3:

$$
6x + 15 = 3 \cdot 2x + 3 \cdot 5 = 3(2x + 5)
$$

Bryt ut den **största** faktorn som går. Du kan alltid kontrollera
svaret genom att multiplicera in igen: $3(2x + 5) = 6x + 15$.

::: exempel "Exempel 3 — Bryt ut en faktor"
hjälpmedel: utan
**Faktorisera uttrycken så långt det går.<br>a)&nbsp;$6x + 15$&emsp;&emsp;b)&nbsp;$8x - 12$**

::: handskrift
typ: ma1a-faktorisera
:::

::: textlosning
**a)** 6 och 15 är båda delbara med 3. Vi skriver 3 framför parentesen och delar varje term med 3:

$$
6x + 15 = 3(2x + 5)
$$

Kontroll: $3(2x + 5) = 6x + 15$

**Svar:** $3(2x + 5)$

**b)** 8 och 12 är båda delbara med 4. Vi skriver 4 framför parentesen och delar varje term med 4:

$$
8x - 12 = 4(2x - 3)
$$

Kontroll: $4(2x - 3) = 8x - 12$

**Svar:** $4(2x - 3)$
:::
:::

::: sammanfattning "Sammanfattning"
::: sampunkt "Multiplicera in"
- Talet framför gånger **varje** term.
- $3(x + 4) = 3x + 12$
:::

::: sampunkt "Minus framför"
- Byter tecken på varje term.
- $-2(x - 5) = -2x + 10$
- $-(x + 4) = -x - 4$
:::

::: sampunkt "Förenkla"
- Ta först bort parentesen.
- Slå sedan ihop likadana termer.
- $5(x + 2) + 3x = 8x + 10$
:::

::: sampunkt "Faktorisera"
- Bryt ut den största faktor som finns i alla termer.
- $6x + 15 = 3(2x + 5)$
- Kontrollera genom att multiplicera in.
:::
:::
