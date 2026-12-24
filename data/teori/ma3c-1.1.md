---
id: ma3c-1.1
title: Polynom
course: Matematik fortsättning nivå 1c
chapter: Rationella uttryck och gränsvärden
chapterNumber: 1
section: '1.1'
---

# Polynom

Ett **polynom** är en summa av termer där varje term är ett tal multiplicerat
med $x$ upphöjt till ett heltal som är noll eller positivt. Uttrycket

$$
5x^3 - 2x^2 + x - 7
$$

är ett polynom med fyra termer. Talen framför $x^3$, $x^2$ och $x$, här 5, −2
och 1, kallas **koefficienter**. Tecknet hör till koefficienten, och framför ett
ensamt $x$ står en osynlig etta. Termen utan $x$, här −7, kallas
**konstantterm**. Den högsta exponenten kallas polynomets **grad**, så polynomet
ovan har grad 3.

::: formel "Polynom och grad"
Ett polynom är en summa av termer av formen

$$
a \cdot x^n
$$

Polynomets **grad** är den högsta exponenten bland termerna med en
koefficient skild från noll.

- $a$ = koefficient (ett tal)
- $n$ = exponent (ett heltal som är noll eller positivt)
:::

Polynom av låg grad känner du redan igen. Grafen till ett förstagradspolynom,
till exempel $2x + 3$, är en rät linje, och grafen till ett andragradspolynom,
till exempel $x^2 - 4x + 1$, är en parabel. Polynom av grad 3 kallas
tredjegradspolynom, polynom av grad 4 fjärdegradspolynom och så vidare. Även ett
ensamt tal är ett polynom: $7 = 7 \cdot x^0$ har grad 0.

Ett uttryck där $x$ står i en nämnare, under ett rottecken eller i en
exponent är **inte** ett polynom. Till exempel är $\dfrac{1}{x} = x^{-1}$ och
$\sqrt{x} = x^{\frac{1}{2}}$, och varken $-1$ eller $\dfrac{1}{2}$ är ett heltal
som är noll eller positivt.

::: exempel "Exempel 1 — Polynom eller inte? (Grund)"
hjälpmedel: utan
**Avgör om uttrycket är ett polynom. Ange i så fall polynomets grad.<br>a)&nbsp;$3x^4 - 2x + 5$&emsp;&emsp;b)&nbsp;$7 - x$&emsp;&emsp;c)&nbsp;$\dfrac{4}{x} + x^2$&emsp;&emsp;d)&nbsp;$\sqrt{x} + 1$**

::: handskrift
typ: polynomgrad
:::

::: textlosning
**a)** Alla exponenter är heltal som är noll eller positiva. Den högsta
exponenten är 4.

**Svar:** Ett polynom av grad 4

**b)** Vi kan skriva $7 - x$ som $-1 \cdot x^1 + 7$. Den högsta exponenten
är 1.

**Svar:** Ett polynom av grad 1

**c)** Termen $\dfrac{4}{x}$ kan skrivas $4x^{-1}$. Exponenten $-1$ är
negativ.

**Svar:** Inte ett polynom

**d)** Termen $\sqrt{x}$ kan skrivas $x^{\frac{1}{2}}$. Exponenten
$\dfrac{1}{2}$ är inget heltal.

**Svar:** Inte ett polynom
:::
:::

## Värdet av ett polynom

Ett polynom betecknas ofta $p(x)$, på samma sätt som en funktion. Värdet av
polynomet för ett visst $x$ får vi genom att sätta in talet på varje ställe
där $x$ står. Ett negativt tal sätts alltid inom parentes, så att minustecknet
följer med när talet upphöjs eller multipliceras.

::: exempel "Exempel 2 — Värdet av ett polynom (Grund)"
hjälpmedel: utan
**Polynomet $p(x) = 2x^3 - 5x + 4$ är givet. Beräkna<br>a)&nbsp;$p(2)$&emsp;&emsp;b)&nbsp;$p(-1)$&emsp;&emsp;c)&nbsp;$p(0)$**

::: handskrift
typ: polynomvarde
:::

::: textlosning
**a)** Vi sätter in $x = 2$ på båda ställena där $x$ står.

$$
\begin{aligned}
p(2) &= 2 \cdot 2^3 - 5 \cdot 2 + 4 \\
&= 2 \cdot 8 - 10 + 4 \\
&= 16 - 10 + 4 = 10
\end{aligned}
$$

**Svar:** $p(2) = 10$

**b)** Vi sätter in $x = -1$, med $-1$ inom parentes.

$$
\begin{aligned}
p(-1) &= 2 \cdot (-1)^3 - 5 \cdot (-1) + 4 \\
&= 2 \cdot (-1) + 5 + 4 \\
&= -2 + 5 + 4 = 7
\end{aligned}
$$

**Svar:** $p(-1) = 7$

**c)** När vi sätter in $x = 0$ blir alla termer med $x$ noll, och bara
konstanttermen blir kvar.

$$
p(0) = 2 \cdot 0^3 - 5 \cdot 0 + 4 = 0 - 0 + 4 = 4
$$

**Svar:** $p(0) = 4$
:::
:::

Det som hände i c) gäller alla polynom: $p(0)$ är alltid lika med
konstanttermen.

## Multiplikation av polynom

När två polynom multipliceras ska **varje term i det ena polynomet
multipliceras med varje term i det andra**. Har det ena polynomet två termer
och det andra tre blir det alltså $2 \cdot 3 = 6$ produkter, som sedan
förenklas genom att likadana termer slås ihop.

::: formel "Multiplikation av polynom"
Varje term i den första parentesen multipliceras med varje term i den andra:

$$
(a + b)(c + d + e) = ac + ad + ae + bc + bd + be
$$

Produktens grad är summan av polynomens grader.

::: figur
<svg viewBox="6 6 250 138" width="290" height="160" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="En rektangel med höjden a plus b och bredden c plus d plus e, delad i sex mindre rektanglar. Areorna är ac, ad och ae i den övre raden och bc, bd och be i den undre."><rect x="30" y="28" width="90" height="66" fill="#cfe3f2" stroke="#1f2530" stroke-width="1.3"/><text x="75" y="67" font-size="17" text-anchor="middle" fill="#1f2530"><tspan font-style="italic">ac</tspan></text><rect x="120" y="28" width="75" height="66" fill="#cfe3f2" stroke="#1f2530" stroke-width="1.3"/><text x="157.5" y="67" font-size="17" text-anchor="middle" fill="#1f2530"><tspan font-style="italic">ad</tspan></text><rect x="195" y="28" width="55" height="66" fill="#cfe3f2" stroke="#1f2530" stroke-width="1.3"/><text x="222.5" y="67" font-size="17" text-anchor="middle" fill="#1f2530"><tspan font-style="italic">ae</tspan></text><rect x="30" y="94" width="90" height="44" fill="#f6e0db" stroke="#1f2530" stroke-width="1.3"/><text x="75" y="122" font-size="17" text-anchor="middle" fill="#1f2530"><tspan font-style="italic">bc</tspan></text><rect x="120" y="94" width="75" height="44" fill="#f6e0db" stroke="#1f2530" stroke-width="1.3"/><text x="157.5" y="122" font-size="17" text-anchor="middle" fill="#1f2530"><tspan font-style="italic">bd</tspan></text><rect x="195" y="94" width="55" height="44" fill="#f6e0db" stroke="#1f2530" stroke-width="1.3"/><text x="222.5" y="122" font-size="17" text-anchor="middle" fill="#1f2530"><tspan font-style="italic">be</tspan></text><text x="75" y="20" font-size="17" text-anchor="middle" fill="#1f2530"><tspan font-style="italic">c</tspan></text><text x="157.5" y="20" font-size="17" text-anchor="middle" fill="#1f2530"><tspan font-style="italic">d</tspan></text><text x="222.5" y="20" font-size="17" text-anchor="middle" fill="#1f2530"><tspan font-style="italic">e</tspan></text><text x="22" y="67" font-size="17" text-anchor="end" fill="#1f2530"><tspan font-style="italic">a</tspan></text><text x="22" y="122" font-size="17" text-anchor="end" fill="#1f2530"><tspan font-style="italic">b</tspan></text></svg>
:::
:::

I figuren är produkten arean av hela rektangeln, och de sex produkterna är
areorna av de sex delarna.

Att graderna adderas beror på att termen med högst exponent i produkten kommer
från de två termer som har högst exponent i var sitt polynom. Vid multiplikation
av potenser med samma bas adderas exponenterna, till exempel
$x^2 \cdot x^3 = x^{2 + 3} = x^5$.

Kvadreringsreglerna och konjugatregeln är specialfall av multiplikationen
ovan. De är bra att kunna utantill, eftersom vi använder dem baklänges när vi
faktoriserar.

::: formel "Kvadreringsreglerna och konjugatregeln"
$$
(a + b)^2 = a^2 + 2ab + b^2
$$

$$
(a - b)^2 = a^2 - 2ab + b^2
$$

$$
(a + b)(a - b) = a^2 - b^2
$$
:::

::: exempel "Exempel 3 — Multiplicera polynom (Grund)"
hjälpmedel: utan
**Polynomen $2x - 3$ och $x^2 + 4x - 1$ multipliceras med varandra.<br>a) Utveckla och förenkla produkten $(2x - 3)(x^2 + 4x - 1)$.<br>b) Vilken grad har produkten?**

::: handskrift
typ: multpolynom
:::

::: textlosning
**a)** Varje term i den första parentesen multipliceras med varje term i den
andra. Vi tar först $2x$ och sedan $-3$ gånger hela den andra parentesen. Det blir
sex produkter:

$$
\begin{aligned}
&(2x - 3)(x^2 + 4x - 1) \\
&= 2x(x^2 + 4x - 1) - 3(x^2 + 4x - 1) \\
&= 2x^3 + 8x^2 - 2x - 3x^2 - 12x + 3
\end{aligned}
$$

Sedan slår vi ihop likadana termer: $8x^2 - 3x^2 = 5x^2$ och $-2x - 12x = -14x$.

$$
2x^3 + 8x^2 - 2x - 3x^2 - 12x + 3 = 2x^3 + 5x^2 - 14x + 3
$$

**Svar:** $2x^3 + 5x^2 - 14x + 3$

**b)** Den högsta exponenten i produkten är 3, i termen $2x \cdot x^2 = 2x^3$. Det
stämmer med att graderna adderas: $2x - 3$ har grad 1 och $x^2 + 4x - 1$ har
grad 2, och $1 + 2 = 3$.

**Svar:** Grad 3
:::
:::

## Faktorisering av polynom

Att **faktorisera** ett polynom betyder att skriva det som en produkt. Det är
multiplikationen baklänges. Vi har två metoder sedan tidigare:

1. Bryta ut en gemensam faktor, till exempel $6x^2 + 4x = 2x(3x + 2)$.
2. Använda kvadreringsreglerna eller konjugatregeln baklänges, till exempel
   $x^2 - 9 = (x + 3)(x - 3)$.

Ofta används båda metoderna efter varandra. Bryt då alltid ut först, så blir det
lättare att se om någon av reglerna passar på det som står kvar i parentesen.
I nästa avsnitt kommer en tredje metod, där polynomet faktoriseras med hjälp
av sina nollställen.

::: tips "Faktorisera så långt som möjligt"
1. Bryt ut den största gemensamma faktorn.
2. Undersök om konjugatregeln (två termer) eller någon av kvadreringsreglerna
   (tre termer) passar på det som står kvar i parentesen.
:::

::: exempel "Exempel 4 — Faktorisera polynom (Mellan)"
hjälpmedel: utan
**Faktorisera så långt som möjligt.<br>a)&nbsp;$6x^3 - 9x^2$&emsp;&emsp;b)&nbsp;$x^3 - 16x$&emsp;&emsp;c)&nbsp;$2x^3 + 12x^2 + 18x$**

::: handskrift
typ: faktoriserapolynom
:::

::: textlosning
**a)** Båda termerna innehåller faktorn 3 och faktorn $x^2$. Vi bryter ut
$3x^2$:

$$
6x^3 - 9x^2 = 3x^2(2x - 3)
$$

I parentesen står nu två termer, men de är inte kvadrater. Vi är klara.

**Svar:** $3x^2(2x - 3)$

**b)** Vi bryter först ut $x$:

$$
x^3 - 16x = x(x^2 - 16)
$$

I parentesen står "kvadrat minus kvadrat", eftersom $16 = 4^2$. Konjugatregeln
baklänges ger

$$
x(x^2 - 4^2) = x(x + 4)(x - 4)
$$

**Svar:** $x(x + 4)(x - 4)$

**c)** Vi bryter först ut $2x$:

$$
2x^3 + 12x^2 + 18x = 2x(x^2 + 6x + 9)
$$

I parentesen är den första och den sista termen kvadrater, $x^2$ och $9 = 3^2$.
Mittentermen är den dubbla produkten, $2 \cdot x \cdot 3 = 6x$. Första
kvadreringsregeln baklänges ger

$$
2x(x^2 + 2 \cdot x \cdot 3 + 3^2) = 2x(x + 3)^2
$$

**Svar:** $2x(x + 3)^2$
:::
:::

::: sammanfattning "Sammanfattning"

::: sampunkt "Polynom"
- En summa av termer $a \cdot x^n$, där $n$ är ett heltal som är noll eller positivt.
- **Koefficient:** talet framför $x^n$, med tecken. **Konstantterm:** termen utan $x$.
- **Grad:** den högsta exponenten. $5x^3 - 2x^2 + x - 7$ har grad 3.
- $\dfrac{4}{x}$ och $\sqrt{x}$ ger inget polynom: exponenterna $-1$ och $\dfrac{1}{2}$.
:::

::: sampunkt "Värdet av ett polynom"
- Sätt in talet på varje ställe där $x$ står, negativa tal inom parentes.
- $p(x) = 2x^3 - 5x + 4$ ger $p(-1) = -2 + 5 + 4 = 7$.
- $p(0)$ är alltid lika med konstanttermen.
:::

::: sampunkt "Multiplikation"
- Varje term i ena polynomet multipliceras med varje term i det andra.
- Slå sedan ihop likadana termer.
- Produktens grad är summan av graderna.
:::

::: sampunkt "Faktorisering"
- Faktorisera: skriv polynomet som en produkt.
- Bryt först ut största gemensamma faktorn.
- Undersök sedan om konjugatregeln eller en kvadreringsregel passar.
- $x^3 - 16x = x(x^2 - 16)$ $= x(x + 4)(x - 4)$
:::

:::
