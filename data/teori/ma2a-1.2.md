---
id: ma2a-1.2
title: Kvadreringsreglerna
course: Matematik nivå 2a
chapter: Algebra och andragradsekvationer
chapterNumber: 1
section: '1.2'
---

# Kvadreringsreglerna

I nivå 1a multiplicerade du in ett tal eller en variabel i en parentes.
Nu ska du multiplicera en parentes med sig själv. $(x + 5)^2$ betyder
$(x + 5)(x + 5)$, och det dyker upp så ofta att det lönar sig att kunna
resultatet direkt. Reglerna kallas kvadreringsreglerna.

## Varför blir det fyra termer?

När man multiplicerar två parenteser multipliceras varje term i den första
parentesen med varje term i den andra. Med två termer i varje parentes blir
det fyra produkter:

$$
(a + b)(a + b) = a \cdot a + a \cdot b + b \cdot a + b \cdot b = a^2 + ab + ab + b^2
$$

De två mittersta termerna är lika, så de kan slås ihop till $2ab$. Det är
därför kvadreringsregeln har tre termer och inte två.

::: formel "Första kvadreringsregeln"
$$
(a + b)^2 = a^2 + 2ab + b^2
$$

Figuren visar regeln som areor. Kvadraten har sidan $a + b$, och den
består av en kvadrat $a^2$, en kvadrat $b^2$ och två rektanglar $ab$.

::: figur
<svg viewBox="8 6 192 191" width="261" height="259" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, sans-serif" role="img" aria-label="En kvadrat med sidan a plus b delad i fyra delar: a i kvadrat, två rektanglar a gånger b och b i kvadrat">
<rect x="30" y="28" width="110" height="110" fill="#dfe8f4" stroke="#1a2433" stroke-width="1.6"/>
<rect x="140" y="28" width="55" height="110" fill="#f3e2cc" stroke="#1a2433" stroke-width="1.6"/>
<rect x="30" y="138" width="110" height="55" fill="#f3e2cc" stroke="#1a2433" stroke-width="1.6"/>
<rect x="140" y="138" width="55" height="55" fill="#dcecdc" stroke="#1a2433" stroke-width="1.6"/>
<text x="85" y="21" font-size="14" text-anchor="middle" fill="#1a2433"><tspan font-style="italic">a</tspan></text>
<text x="167.5" y="21" font-size="14" text-anchor="middle" fill="#1a2433"><tspan font-style="italic">b</tspan></text>
<text x="20" y="88" font-size="14" text-anchor="middle" fill="#1a2433"><tspan font-style="italic">a</tspan></text>
<text x="20" y="170" font-size="14" text-anchor="middle" fill="#1a2433"><tspan font-style="italic">b</tspan></text>
<text x="85" y="88" font-size="14" text-anchor="middle" fill="#1a2433"><tspan font-style="italic">a</tspan><tspan font-size="9" dy="-6">2</tspan></text>
<text x="167.5" y="88" font-size="14" text-anchor="middle" fill="#1a2433"><tspan font-style="italic">ab</tspan></text>
<text x="85" y="170" font-size="14" text-anchor="middle" fill="#1a2433"><tspan font-style="italic">ab</tspan></text>
<text x="167.5" y="170" font-size="14" text-anchor="middle" fill="#1a2433"><tspan font-style="italic">b</tspan><tspan font-size="9" dy="-6">2</tspan></text>
</svg>
:::

::: härledning "Härledning — första kvadreringsregeln"
Vi skriver kvadraten som en produkt och multiplicerar varje term med varje term:

$$
(a + b)^2 = (a + b)(a + b) = a^2 + ab + ab + b^2 = a^2 + 2ab + b^2
$$
:::
:::

::: formel "Andra kvadreringsregeln"
$$
(a - b)^2 = a^2 - 2ab + b^2
$$

Skillnaden mot första regeln är bara tecknet framför $2ab$. Den sista
termen $b^2$ är alltid positiv.

::: härledning "Härledning — andra kvadreringsregeln"
$$
(a - b)^2 = (a - b)(a - b) = a^2 - ab - ab + b^2 = a^2 - 2ab + b^2
$$

$(-b) \cdot (-b) = b^2$, eftersom minus gånger minus blir plus.
:::
:::

::: härledning "Vanligt fel"
$(x + 5)^2$ är **inte** $x^2 + 25$. Pröva med $x = 1$: $(1 + 5)^2 = 36$,
men $1^2 + 25 = 26$. Mittentermen $2 \cdot x \cdot 5 = 10x$ fattas.
:::

::: exempel "Exempel 1 — Utveckla kvadrater"
hjälpmedel: utan
**Utveckla med kvadreringsreglerna.<br>a)&nbsp;$(x + 5)^2$&emsp;&emsp;b)&nbsp;$(2x - 3)^2$**

::: handskrift
typ: ma2a-kvadrering
:::

::: textlosning
**a)** Första kvadreringsregeln med $a = x$ och $b = 5$:

$$
(x + 5)^2 = x^2 + 2 \cdot x \cdot 5 + 5^2 = x^2 + 10x + 25
$$

**Svar:** $x^2 + 10x + 25$

**b)** Andra kvadreringsregeln med $a = 2x$ och $b = 3$. Hela $2x$ kvadreras, så $(2x)^2 = 4x^2$:

$$
(2x - 3)^2 = (2x)^2 - 2 \cdot 2x \cdot 3 + 3^2 = 4x^2 - 12x + 9
$$

**Svar:** $4x^2 - 12x + 9$
:::
:::

::: exempel "Exempel 2 — Förenkla med två kvadrater"
hjälpmedel: utan
**Förenkla $(x + 4)^2 - (x - 1)^2$.**

::: handskrift
typ: ma2a-kvadforenkla
:::

::: textlosning
Vi utvecklar båda kvadraterna. Den andra behåller sin parentes, eftersom det står ett minustecken framför den:

$$
(x + 4)^2 - (x - 1)^2 = x^2 + 8x + 16 - (x^2 - 2x + 1)
$$

Minustecknet framför parentesen byter tecken på varje term i den:

$$
= x^2 + 8x + 16 - x^2 + 2x - 1
$$

$x^2$ och $-x^2$ tar ut varandra. Vi slår ihop $x$-termerna och talen:

$$
= 10x + 15
$$

**Svar:** $10x + 15$
:::
:::

::: exempel "Exempel 3 — En ekvation med en kvadrat"
hjälpmedel: utan
**Lös ekvationen $(x + 3)^2 = x^2 + 33$.**

::: handskrift
typ: ma2a-kvadekv
:::

::: textlosning
Vi utvecklar kvadraten i vänstra ledet:

$$
x^2 + 6x + 9 = x^2 + 33
$$

Vi subtraherar $x^2$ i båda led. Då försvinner kvadrattermen:

$$
x^2 + 6x + 9 - x^2 = x^2 + 33 - x^2
$$

$$
6x + 9 = 33
$$

Vi subtraherar 9 i båda led:

$$
6x + 9 - 9 = 33 - 9
$$

$$
6x = 24
$$

Vi dividerar båda led med 6:

$$
\dfrac{6x}{6} = \dfrac{24}{6}
$$

$$
x = 4
$$

Prövning: vänstra ledet blir $(4 + 3)^2 = 49$ och högra ledet $4^2 + 33 = 49$.

**Svar:** $x = 4$
:::
:::

Kvadreringsreglerna fungerar också som ett räknetrick. $31^2 = (30 + 1)^2 = 900 + 60 + 1 = 961$
går lätt att räkna i huvudet.

::: sammanfattning "Sammanfattning"
::: sampunkt "Första regeln"
- $(a + b)^2 = a^2 + 2ab + b^2$
- Kvadraten med sidan $a + b$ består av $a^2$, $b^2$ och två rektanglar $ab$.
:::

::: sampunkt "Andra regeln"
- $(a - b)^2 = a^2 - 2ab + b^2$
- Bara mittentermen får minustecken.
:::

::: sampunkt "Vanliga fel"
- $(x + 5)^2 \neq x^2 + 25$: mittentermen fattas.
- $(2x)^2 = 4x^2$: hela termen kvadreras.
:::

::: sampunkt "Minus före en kvadrat"
- Behåll parentesen: $-(x - 1)^2 = -(x^2 - 2x + 1)$.
- Byt sedan tecken på varje term.
:::
:::
