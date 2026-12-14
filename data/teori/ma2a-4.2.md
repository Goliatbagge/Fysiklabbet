---
id: ma2a-4.2
title: Negativa och rationella exponenter
course: Matematik nivå 2a
chapter: Potenser och exponentialekvationer
chapterNumber: 4
section: '4.2'
---

# Negativa och rationella exponenter

Hittills har exponenten varit ett positivt heltal, som säger hur många
gånger basen är faktor. Men vad betyder $5^0$, $2^{-3}$ eller $25^{\frac{1}{2}}$?
Det går inte att ha noll faktorer eller en halv faktor. I stället
**bestäms** betydelsen så att potenslagarna fortsätter att gälla.

::: formel "Exponenten noll"
$$
a^0 = 1 \qquad (a \neq 0)
$$

::: härledning "Varför $a^0 = 1$"
Ett tal delat med sig självt är 1:

$$
\dfrac{a^3}{a^3} = 1
$$

Med lagen för division är samma kvot

$$
\dfrac{a^3}{a^3} = a^{3 - 3} = a^0
$$

Ska lagen gälla måste alltså $a^0 = 1$.
:::
:::

::: formel "Negativ exponent"
$$
a^{-n} = \dfrac{1}{a^n} \qquad (a \neq 0)
$$

Till exempel är $2^{-3} = \dfrac{1}{2^3} = \dfrac{1}{8}$ och
$10^{-2} = \dfrac{1}{100} = 0{,}01$.

::: härledning "Varför $a^{-n} = \dfrac{1}{a^n}$"
Skriv ut faktorerna och förkorta:

$$
\dfrac{a^2}{a^5} = \dfrac{a \cdot a}{a \cdot a \cdot a \cdot a \cdot a} = \dfrac{1}{a^3}
$$

Med lagen för division är samma kvot $a^{2 - 5} = a^{-3}$. Alltså är
$a^{-3} = \dfrac{1}{a^3}$.
:::
:::

::: formel "Exponenter i bråkform"
$$
a^{\frac{1}{2}} = \sqrt{a} \qquad a^{\frac{1}{n}} = \sqrt[n]{a} \qquad a^{\frac{m}{n}} = \left(a^{\frac{1}{n}}\right)^m
$$

$a^{\frac{1}{n}}$ är det positiva tal som upphöjt till $n$ blir $a$
($a > 0$). Till exempel är $8^{\frac{1}{3}} = 2$, eftersom $2^3 = 8$.

::: härledning "Varför $a^{\frac{1}{2}} = \sqrt{a}$"
Med lagen för en potens av en potens är

$$
\left(a^{\frac{1}{2}}\right)^2 = a^{\frac{1}{2} \cdot 2} = a^1 = a
$$

$a^{\frac{1}{2}}$ är alltså ett tal som i kvadrat blir $a$, och det är
just vad $\sqrt{a}$ är.
:::
:::

Alla potenslagar från förra avsnittet gäller också för negativa
exponenter och exponenter i bråkform.

::: tips "Se upp"
- En negativ exponent gör inte talet negativt: $2^{-3} = \dfrac{1}{8}$,
  inte $-8$.
- $a^{\frac{1}{2}}$ är roten ur $a$, inte hälften av $a$.
:::

::: exempel "Exempel 1 — Exponenten noll och negativa exponenter"
hjälpmedel: utan
**Beräkna<br>a)&nbsp;$5^0$&emsp;&emsp;b)&nbsp;$2^{-3}$&emsp;&emsp;c)&nbsp;$10^{-2}$**

::: handskrift
typ: ma2a-potneg
:::

::: textlosning
a) Exponenten noll ger alltid 1:

$$
5^0 = 1
$$

**Svar:** 1

b) En negativ exponent betyder ett genom potensen:

$$
2^{-3} = \dfrac{1}{2^3} = \dfrac{1}{8}
$$

**Svar:** $\dfrac{1}{8}$

c)

$$
10^{-2} = \dfrac{1}{10^2} = \dfrac{1}{100} = 0{,}01
$$

**Svar:** 0,01
:::
:::

::: exempel "Exempel 2 — Exponenter i bråkform"
hjälpmedel: utan
**Beräkna<br>a)&nbsp;$25^{\frac{1}{2}}$&emsp;&emsp;b)&nbsp;$8^{\frac{1}{3}}$&emsp;&emsp;c)&nbsp;$8^{-\frac{1}{3}}$&emsp;&emsp;d)&nbsp;$16^{\frac{3}{4}}$**

::: handskrift
typ: ma2a-potrat
:::

::: textlosning
a) Exponenten $\dfrac{1}{2}$ betyder kvadratroten:

$$
25^{\frac{1}{2}} = \sqrt{25} = 5
$$

**Svar:** 5

b) Vi söker det tal som upphöjt till 3 blir 8. Eftersom $2^3 = 8$ är

$$
8^{\frac{1}{3}} = 2
$$

**Svar:** 2

c) Den negativa exponenten ger ett genom potensen:

$$
8^{-\frac{1}{3}} = \dfrac{1}{8^{\frac{1}{3}}} = \dfrac{1}{2}
$$

**Svar:** $\dfrac{1}{2}$

d) Vi tar först fjärde roten och upphöjer sedan till 3. Eftersom
$2^4 = 16$ är $16^{\frac{1}{4}} = 2$:

$$
16^{\frac{3}{4}} = \left(16^{\frac{1}{4}}\right)^3 = 2^3 = 8
$$

**Svar:** 8
:::
:::

::: exempel "Exempel 3 — Förenkla"
hjälpmedel: utan
**Förenkla<br>a)&nbsp;$x^5 \cdot x^{-2}$&emsp;&emsp;b)&nbsp;$\left(x^{\frac{1}{2}}\right)^4$&emsp;&emsp;c)&nbsp;$\dfrac{a^2}{a^{-3}}$**

::: handskrift
typ: ma2a-potforenkla2
:::

::: textlosning
a) Samma bas multipliceras, så exponenterna adderas:

$$
x^5 \cdot x^{-2} = x^{5 + (-2)} = x^3
$$

**Svar:** $x^3$

b) Exponenterna multipliceras:

$$
\left(x^{\frac{1}{2}}\right)^4 = x^{\frac{1}{2} \cdot 4} = x^2
$$

**Svar:** $x^2$

c) Exponenterna subtraheras. Minus ett negativt tal blir plus:

$$
\dfrac{a^2}{a^{-3}} = a^{2 - (-3)} = a^5
$$

**Svar:** $a^5$
:::
:::

::: sammanfattning "Sammanfattning"
::: sampunkt "Exponenten noll"
- $a^0 = 1$
- Följer av $\dfrac{a^3}{a^3} = a^0 = 1$.
:::

::: sampunkt "Negativ exponent"
- $a^{-n} = \dfrac{1}{a^n}$
- $2^{-3} = \dfrac{1}{8}$, inte $-8$.
:::

::: sampunkt "Exponent i bråkform"
- $a^{\frac{1}{2}} = \sqrt{a}$
- $a^{\frac{1}{n}}$: talet som upphöjt till $n$ blir $a$.
- $a^{\frac{m}{n}} = \left(a^{\frac{1}{n}}\right)^m$
:::

::: sampunkt "Lagarna gäller"
- Samma potenslagar som förut.
- $x^5 \cdot x^{-2} = x^3$
- $\dfrac{a^2}{a^{-3}} = a^5$
:::
:::
