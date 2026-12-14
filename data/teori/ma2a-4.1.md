---
id: ma2a-4.1
title: Potenslagarna
course: Matematik nivå 2a
chapter: Potenser och exponentialekvationer
chapterNumber: 4
section: '4.1'
---

# Potenslagarna

En **potens** är ett kortare sätt att skriva en multiplikation där samma
tal multipliceras med sig självt:

$$
2^5 = 2 \cdot 2 \cdot 2 \cdot 2 \cdot 2 = 32
$$

Talet 2 som multipliceras kallas **bas**, och talet 5, som säger hur många
gånger basen är faktor, kallas **exponent**. Potenser med samma bas kan
räknas ihop med några enkla lagar. Alla lagarna går att motivera genom
att skriva ut faktorerna.

::: formel "Multiplikation med samma bas"
$$
a^x \cdot a^y = a^{x + y}
$$

Exponenterna adderas. Till exempel är $x^3 \cdot x^5 = x^8$.

::: härledning "Varför lagen gäller"
Skriv ut faktorerna:

$$
a^3 \cdot a^2 = (a \cdot a \cdot a) \cdot (a \cdot a) = a^5
$$

Det blir 3 + 2 = 5 faktorer $a$. Så blir det med alla exponenter: $x$
faktorer och $y$ faktorer är tillsammans $x + y$ faktorer.
:::
:::

::: formel "Division med samma bas"
$$
\dfrac{a^x}{a^y} = a^{x - y}
$$

Exponenterna subtraheras ($a \neq 0$). Till exempel är
$\dfrac{y^9}{y^4} = y^5$.

::: härledning "Varför lagen gäller"
Skriv ut faktorerna och förkorta:

$$
\dfrac{a^5}{a^2} = \dfrac{a \cdot a \cdot a \cdot a \cdot a}{a \cdot a} = a \cdot a \cdot a = a^3
$$

De två faktorerna i nämnaren tar ut två av faktorerna i täljaren, och
5 − 2 = 3 faktorer blir kvar.
:::
:::

::: formel "Potens av en potens"
$$
\left(a^x\right)^y = a^{x \cdot y}
$$

Exponenterna multipliceras. Till exempel är $\left(a^2\right)^4 = a^8$.

::: härledning "Varför lagen gäller"
$\left(a^2\right)^3$ betyder att $a^2$ är faktor tre gånger:

$$
\left(a^2\right)^3 = a^2 \cdot a^2 \cdot a^2 = a^{2 + 2 + 2} = a^6
$$

Tre gånger två faktorer är $3 \cdot 2 = 6$ faktorer.
:::
:::

::: formel "Potens av en produkt och av en kvot"
$$
(a \cdot b)^x = a^x \cdot b^x \qquad \left(\dfrac{a}{b}\right)^x = \dfrac{a^x}{b^x}
$$

Varje faktor i parentesen får exponenten. Till exempel är
$(2x)^3 = 2^3 \cdot x^3 = 8x^3$.

::: härledning "Varför lagen gäller"
Skriv ut faktorerna och ordna om dem:

$$
(a \cdot b)^3 = (a \cdot b)(a \cdot b)(a \cdot b) = (a \cdot a \cdot a)(b \cdot b \cdot b) = a^3 \cdot b^3
$$

Ordningen spelar ingen roll när man multiplicerar, så alla $a$ kan
samlas för sig och alla $b$ för sig.
:::
:::

::: tips "Se upp"
- Lagarna gäller bara potenser med **samma bas**. $2^3 \cdot 3^2$ går inte
  att skriva som en potens.
- Lagarna gäller multiplikation och division, inte addition.
  $a^2 + a^3$ går inte att förenkla.
- $(2x)^3 = 8x^3$, inte $2x^3$: också talet 2 ska upphöjas.
:::

Lagarna kan också användas baklänges. $5^3 \cdot 2^3 = (5 \cdot 2)^3 = 10^3$
är lätt att räkna i huvudet.

::: exempel "Exempel 1 — Förenkla med lagarna"
hjälpmedel: utan
**Förenkla<br>a)&nbsp;$x^3 \cdot x^5$&emsp;&emsp;b)&nbsp;$\dfrac{y^9}{y^4}$&emsp;&emsp;c)&nbsp;$\left(a^2\right)^4$&emsp;&emsp;d)&nbsp;$(2x)^3$**

::: handskrift
typ: ma2a-potlagar
:::

::: textlosning
a) Samma bas multipliceras, så exponenterna adderas:

$$
x^3 \cdot x^5 = x^{3 + 5} = x^8
$$

**Svar:** $x^8$

b) Samma bas divideras, så exponenterna subtraheras:

$$
\dfrac{y^9}{y^4} = y^{9 - 4} = y^5
$$

**Svar:** $y^5$

c) En potens upphöjs, så exponenterna multipliceras:

$$
\left(a^2\right)^4 = a^{2 \cdot 4} = a^8
$$

**Svar:** $a^8$

d) Båda faktorerna i parentesen upphöjs:

$$
(2x)^3 = 2^3 \cdot x^3 = 8x^3
$$

**Svar:** $8x^3$
:::
:::

::: exempel "Exempel 2 — Flera lagar i samma uttryck"
hjälpmedel: utan
**Förenkla $\dfrac{\left(3x^2\right)^3 \cdot x}{9x^4}$ så långt som möjligt.**

::: handskrift
typ: ma2a-potforenkla
:::

::: textlosning
Först upphöjs båda faktorerna i parentesen:

$$
\dfrac{\left(3x^2\right)^3 \cdot x}{9x^4} = \dfrac{3^3 \cdot \left(x^2\right)^3 \cdot x}{9x^4}
$$

$3^3 = 27$, och i $\left(x^2\right)^3$ multipliceras exponenterna:

$$
= \dfrac{27x^6 \cdot x}{9x^4}
$$

Samma bas multipliceras, så exponenterna adderas. $x$ är $x^1$:

$$
= \dfrac{27x^7}{9x^4}
$$

Talen divideras för sig, och samma bas divideras genom att exponenterna
subtraheras:

$$
= 3x^{7 - 4} = 3x^3
$$

**Svar:** $3x^3$
:::
:::

::: exempel "Exempel 3 — Räkna utan räknare"
hjälpmedel: utan
**a) Beräkna $\dfrac{2^{10}}{2^7}$.<br>b) Beräkna $5^3 \cdot 2^3$.<br>c) Bestäm $x$ så att $3^x \cdot 3^4 = 3^{10}$.**

::: handskrift
typ: ma2a-potrakna
:::

::: textlosning
a) Samma bas divideras:

$$
\dfrac{2^{10}}{2^7} = 2^{10 - 7} = 2^3 = 8
$$

**Svar:** 8

b) Exponenterna är lika, så lagen om en produkt kan användas baklänges:

$$
5^3 \cdot 2^3 = (5 \cdot 2)^3 = 10^3 = 1\,000
$$

**Svar:** 1 000

c) Vänsterledet skrivs som en potens:

$$
3^{x + 4} = 3^{10}
$$

Basen är densamma i båda led, så exponenterna måste vara lika:

$$
x + 4 = 10
$$

Vi subtraherar 4 i båda led:

$$
x = 6
$$

**Svar:** $x = 6$
:::
:::

::: sammanfattning "Sammanfattning"
::: sampunkt "Potens"
- $a^n$: $a$ är faktor $n$ gånger.
- $a$ är basen, $n$ exponenten.
- $2^5 = 2 \cdot 2 \cdot 2 \cdot 2 \cdot 2 = 32$
:::

::: sampunkt "Multiplikation och division"
- $a^x \cdot a^y = a^{x + y}$
- $\dfrac{a^x}{a^y} = a^{x - y}$
- Bara med samma bas.
:::

::: sampunkt "Parenteser"
- $\left(a^x\right)^y = a^{x \cdot y}$
- $(a \cdot b)^x = a^x \cdot b^x$
- $\left(\dfrac{a}{b}\right)^x = \dfrac{a^x}{b^x}$
:::

::: sampunkt "Varför och se upp"
- Skriv ut faktorerna och räkna dem.
- $a^2 + a^3$ går inte att förenkla.
- $(2x)^3 = 8x^3$
:::
:::
