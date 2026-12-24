---
id: ma3c-1.2
title: Polynomekvationer
course: Matematik fortsättning nivå 1c
chapter: Rationella uttryck och gränsvärden
chapterNumber: 1
section: '1.2'
---

# Polynomekvationer

En ekvation där ena ledet är ett polynom och det andra ledet är noll, till
exempel

$$
x^3 - 2x^2 - 15x = 0
$$

kallas en **polynomekvation**. Ekvationens grad är polynomets grad, så
ekvationen ovan är en tredjegradsekvation. Lösningarna kallas ofta
**rötter**. Andragradsekvationer kan du redan lösa med nollproduktmetoden och
*pq*-formeln. I det här avsnittet löser vi ekvationer av högre grad genom att
skriva om dem till ekvationer av den sorten.

::: formel "Antal lösningar"
En polynomekvation av grad $n$ har **högst** $n$ reella lösningar.
:::

## Enkla polynomekvationer

I Matematik nivå 1 löste vi ekvationer som $x^2 = 9$ och $x^3 = -27$. Samma
metod fungerar för alla exponenter. En ekvation som bara innehåller en potens av
$x$ och en konstant skriver vi om till formen $x^n = a$, där potensen står ensam.
Sedan drar vi $n$:te roten ur båda led.

Är exponenten jämn finns det både ett positivt och ett negativt tal som ger samma
potens, till exempel $3^4 = 81$ och $(-3)^4 = 81$. Då har ekvationen två
lösningar. En jämn potens av ett reellt tal kan däremot aldrig bli negativ, så
$x^4 = -81$ saknar reella lösningar.

::: formel "Ekvationen $x^n = a$"
- $n$ udda: en lösning, $x = \sqrt[n]{a}$
- $n$ jämnt och $a > 0$: två lösningar, $x = \pm \sqrt[n]{a}$
- $n$ jämnt och $a = 0$: en lösning, $x = 0$
- $n$ jämnt och $a < 0$: inga reella lösningar
:::

::: exempel "Exempel 1 — Enkla polynomekvationer (Grund)"
hjälpmedel: utan
**Lös ekvationerna.<br>a)&nbsp;$x^5 = 32$&emsp;&emsp;b)&nbsp;$2x^4 = 162$&emsp;&emsp;c)&nbsp;$x^3 + 8 = 0$**

::: handskrift
typ: enklapolyekv
:::

::: textlosning
**a)** Exponenten 5 är udda, så det finns en lösning. Vi drar femte roten ur
båda led:

$$
x = \sqrt[5]{32}
$$

$$
x = 2
$$

Kontroll:

$$
2^5 = 2 \cdot 2 \cdot 2 \cdot 2 \cdot 2 = 32
$$

**Svar:** $x = 2$

**b)** Potensen ska stå ensam, så vi dividerar båda led med 2:

$$
\frac{2x^4}{2} = \frac{162}{2}
$$

$$
x^4 = 81
$$

Exponenten 4 är jämn och högerledet är positivt, så det finns två lösningar. Vi
drar fjärde roten ur båda led:

$$
x = \pm \sqrt[4]{81}
$$

$$
x = \pm 3
$$

**Svar:** $x_1 = -3$ och $x_2 = 3$

**c)** Potensen ska stå ensam, så vi subtraherar 8 från båda led:

$$
x^3 + 8 - 8 = 0 - 8
$$

$$
x^3 = -8
$$

Exponenten 3 är udda, så det finns en lösning även när högerledet är negativt. Vi
drar tredje roten ur båda led:

$$
x = \sqrt[3]{-8}
$$

$$
x = -2
$$

Kontroll:

$$
(-2)^3 = (-2) \cdot (-2) \cdot (-2) = -8
$$

**Svar:** $x = -2$
:::
:::

## Bryt ut *x*

Saknar polynomekvationen konstantterm finns $x$ i varje term. Då kan $x$
brytas ut, och vänsterledet blir en produkt. Sedan använder vi
**nollproduktmetoden**: en produkt är noll bara om någon av faktorerna är noll. På
så sätt delas ekvationen upp i två enklare ekvationer.

::: exempel "Exempel 2 — Bryt ut *x* (Mellan)"
hjälpmedel: utan
**Lös ekvationen $x^3 - 2x^2 - 15x = 0$.**

::: handskrift
typ: brytutpolyekv
:::

::: textlosning
Alla termer innehåller $x$, så vi bryter ut $x$:

$$
x(x^2 - 2x - 15) = 0
$$

Nollproduktmetoden ger

$$
{x_1 = 0 \quad \text{eller} \quad x^2 - 2x - 15 = 0}
$$

Den andra ekvationen löser vi med *pq*-formeln, med $p = -2$ och $q = -15$:

$$
x = 1 \pm \sqrt{1 + 15}
$$

$$
x = 1 \pm \sqrt{16}
$$

$$
x = 1 \pm 4
$$

$$
x_2 = 1 - 4 = -3
$$

$$
x_3 = 1 + 4 = 5
$$

Kontroll av $x = 5$:

$$
5^3 - 2 \cdot 5^2 - 15 \cdot 5 = 125 - 50 - 75 = 0
$$

**Svar:** $x_1 = 0$, $x_2 = -3$ och $x_3 = 5$
:::
:::

Dividera aldrig båda led med $x$ i en sådan ekvation. Då försvinner lösningen
$x = 0$.

## Byt variabel

En fjärdegradsekvation som bara innehåller $x^4$, $x^2$ och en konstant kan
lösas genom att vi **byter variabel**. Vi inför $t = x^2$, så att $x^4 = t^2$.
Då blir ekvationen en andragradsekvation med $t$ som obekant. När vi har löst den
går vi tillbaka till $x$ med hjälp av $x^2 = t$.

::: exempel "Exempel 3 — Byt variabel (Mellan)"
hjälpmedel: utan
**Lös ekvationen $x^4 - 10x^2 + 9 = 0$.**

::: handskrift
typ: bytvariabel
:::

::: textlosning
Vi inför $t = x^2$. Då är $x^4 = (x^2)^2 = t^2$, och ekvationen blir

$$
t^2 - 10t + 9 = 0
$$

*pq*-formeln med $p = -10$ och $q = 9$ ger

$$
t = 5 \pm \sqrt{25 - 9}
$$

$$
t = 5 \pm \sqrt{16}
$$

$$
t = 5 \pm 4
$$

$$
t_1 = 5 - 4 = 1
$$

$$
t_2 = 5 + 4 = 9
$$

Det är $x$ vi söker, inte $t$. Vi går därför tillbaka till $x$ med $x^2 = t$. Varje
värde på $t$ ger en egen ekvation:

$$
\begin{aligned}
x^2 &= 1 & \qquad x^2 &= 9 \\
x &= \pm \sqrt{1} & \qquad x &= \pm \sqrt{9} \\
x &= \pm 1 & \qquad x &= \pm 3
\end{aligned}
$$

Ekvationen har fyra lösningar, och fler kan en fjärdegradsekvation inte ha.

Kontroll av $x = 3$:

$$
3^4 - 10 \cdot 3^2 + 9 = 81 - 90 + 9 = 0
$$

**Svar:** $x_1 = -3$, $x_2 = -1$, $x_3 = 1$ och $x_4 = 3$
:::
:::

I exemplet var båda värdena på $t$ positiva. Ett negativt värde på $t$ ger inga
reella lösningar, eftersom $x^2$ aldrig är negativt.

## Grafen till en polynomfunktion

En funktion $y = p(x)$, där $p(x)$ är ett polynom, kallas en
**polynomfunktion**. Grafen till en polynomfunktion är en sammanhängande
kurva utan hopp eller hål. Den kan ritas utan att pennan lyfts från
papperet, och vi säger att funktionen är **kontinuerlig**.

Lösningarna till ekvationen $p(x) = 0$ är de $x$-värden där grafen skär
eller tangerar $x$-axeln. De kallas polynomets **nollställen**. Eftersom
ekvationen har högst lika många lösningar som graden kan en
tredjegradsfunktion skära $x$-axeln högst tre gånger.

I grafritaren nedan är polynomfunktionen skriven som en produkt av tre
faktorer. Dra i *p*, *q* och *r* och se var grafen skär $x$-axeln. Dra
sedan i *a* och se att nollställena ligger kvar. Sätt till sist $p = q$. Då blir
nollstället en **dubbelrot**, och grafen tangerar $x$-axeln där i stället för att
skära den.

::: graf
titel: y = a(x - p)(x - q)(x - r)
uttryck: a*(x-p)*(x-q)*(x-r)
ekvation: y = {a}(x - {p})(x - {q})(x - {r})
a: 0.25, -1, 1, 0.25
p: -3, -5, 5, 1
q: 1, -5, 5, 1
r: 4, -5, 5, 1
x: -6, 6
y: -6, 6
:::

## Faktorer och nollställen

Grafritaren visar ett viktigt samband: **varje faktor $(x - a)$ i polynomet ger
nollstället $x = a$**, eftersom faktorn är noll just där. Det gäller också
omvänt, och det omvända sambandet har ett eget namn: **faktorsatsen**.

::: formel "Faktorsatsen"
Om $x = a$ är ett nollställe till polynomet $p(x)$, det vill säga om
$p(a) = 0$, så är $(x - a)$ en faktor i polynomet.

::: härledning "Bevis av faktorsatsen"
Vi visar satsen för ett polynom av grad 3:

$$
p(x) = bx^3 + cx^2 + dx + e
$$

Eftersom $p(a) = 0$ ändras inte $p(x)$ när vi subtraherar $p(a)$:

$$
p(x) = p(x) - p(a)
$$

Vi sätter in $x$ och $a$ i polynomet. Konstanttermen $e$ försvinner, och
termerna med samma koefficient samlas:

$$
\begin{aligned}
p(x) = {} &b(x^3 - a^3) \\
&+ c(x^2 - a^2) \\
&+ d(x - a)
\end{aligned}
$$

Alla tre termerna innehåller faktorn $(x - a)$, eftersom

$$
x^2 - a^2 = (x - a)(x + a)
$$

$$
x^3 - a^3 = (x - a)(x^2 + ax + a^2)
$$

Den första likheten är konjugatregeln. Den andra kontrollerar vi genom att
utveckla högerledet:

$$
x^3 + ax^2 + a^2x - ax^2 - a^2x - a^3 = x^3 - a^3
$$

Alltså kan $(x - a)$ brytas ut ur hela $p(x)$, och $(x - a)$ är en faktor i
polynomet, v.s.v. Beviset fungerar på samma sätt för högre grader, eftersom varje
uttryck $x^n - a^n$ har faktorn $(x - a)$.
:::
:::

Känner vi till alla nollställen kan vi alltså faktorisera hela polynomet.

::: formel "Faktorisera med nollställen"
Ett polynom av grad 3 med nollställena $x_1$, $x_2$ och $x_3$ kan skrivas

$$
p(x) = k(x - x_1)(x - x_2)(x - x_3)
$$

- $k$ = koefficienten framför $x^3$
:::

Samma sak gäller för andra grader: ett polynom av grad $n$ med $n$ nollställen
ger $n$ faktorer. En dubbelrot räknas då två gånger, eftersom den ger två
likadana faktorer. Fler än $n$ nollställen kan det inte bli, för då skulle
produkten få en högre grad än $n$. Det är därför en ekvation av grad $n$ har högst
$n$ lösningar.

::: exempel "Exempel 4 — Faktorer och nollställen (Avancerad)"
hjälpmedel: utan
**a) Faktorisera $p(x) = 3x^2 - 6x - 24$ med hjälp av nollställena.<br>b) Ett tredjegradspolynom $p(x)$ har nollställena $-2$, $1$ och $4$, och $p(0) = 16$. Bestäm $p(x)$.**

::: handskrift
typ: faktornollstalle
:::

::: textlosning
**a)** Nollställena är lösningarna till ekvationen

$$
3x^2 - 6x - 24 = 0
$$

Vi dividerar båda led med 3:

$$
\frac{3x^2 - 6x - 24}{3} = \frac{0}{3}
$$

$$
x^2 - 2x - 8 = 0
$$

*pq*-formeln med $p = -2$ och $q = -8$ ger

$$
x = 1 \pm \sqrt{1 + 8}
$$

$$
x = 1 \pm \sqrt{9}
$$

$$
x = 1 \pm 3
$$

$$
x_1 = 1 - 3 = -2
$$

$$
x_2 = 1 + 3 = 4
$$

Nollstället $-2$ ger faktorn $(x - (-2)) = (x + 2)$, och nollstället 4 ger faktorn
$(x - 4)$. Koefficienten framför $x^2$ är 3, så $k = 3$:

$$
p(x) = 3(x + 2)(x - 4)
$$

Kontroll:

$$
3(x + 2)(x - 4) = 3(x^2 - 2x - 8) = 3x^2 - 6x - 24
$$

**Svar:** $p(x) = 3(x + 2)(x - 4)$

**b)** Nollställena ger faktorerna $(x + 2)$, $(x - 1)$ och $(x - 4)$, men
$k$ är okänt:

$$
p(x) = k(x + 2)(x - 1)(x - 4)
$$

Vi bestämmer $k$ med villkoret $p(0) = 16$. Insättning av $x = 0$ ger

$$
k(0 + 2)(0 - 1)(0 - 4) = 16
$$

$$
8k = 16
$$

Vi dividerar båda led med 8:

$$
\frac{8k}{8} = \frac{16}{8}
$$

$$
k = 2
$$

Insättning av $k = 2$ i uttrycket för $p(x)$ ger svaret.

**Svar:** $p(x)$ $= 2(x + 2)(x - 1)(x - 4)$
:::
:::

::: sammanfattning "Sammanfattning"

::: sampunkt "Polynomekvationer"
- En polynomekvation har ett polynom i ena ledet och noll i det andra.
- En ekvation av grad $n$ har **högst** $n$ reella lösningar.
- Grafen till en polynomfunktion är kontinuerlig: en kurva utan hopp eller hål.
:::

::: sampunkt "Ekvationen $x^n = a$"
- $n$ udda: $x = \sqrt[n]{a}$, till exempel $x^3 = -8$ ger $x = -2$.
- $n$ jämnt, $a > 0$: $x = \pm \sqrt[n]{a}$, till exempel $x^4 = 81$ ger $x = \pm 3$.
- $n$ jämnt, $a < 0$: inga reella lösningar.
:::

::: sampunkt "Bryt ut eller byt variabel"
- Saknas konstantterm: bryt ut $x$ och använd nollproduktmetoden.
- $x(x^2 - 2x - 15) = 0$ ger $x = 0$ eller $x^2 - 2x - 15 = 0$.
- Bara $x^4$, $x^2$ och konstant: inför $t = x^2$ och lös i $t$.
- Gå sedan tillbaka med $x^2 = t$.
:::

::: sampunkt "Faktorer och nollställen"
- **Faktorsatsen:** är $p(a) = 0$ så är $(x - a)$ en faktor, och tvärtom.
- Grad 2: $k(x - x_1)(x - x_2)$. Grad 3 ger en faktor till: $(x - x_3)$.
- $k$ är koefficienten framför $x$-termen med högst grad.
- Nollställena är där grafen skär eller tangerar $x$-axeln.
:::

:::
