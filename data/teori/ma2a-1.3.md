---
id: ma2a-1.3
title: Konjugatregeln
course: Matematik nivå 2a
chapter: Algebra och andragradsekvationer
chapterNumber: 1
section: '1.3'
---

# Konjugatregeln

Hur mycket är $52 \cdot 48$? Med en regel för parenteser går det att räkna ut i huvudet.
Den heter konjugatregeln, och den gör också många uttryck och ekvationer kortare.

## När mittentermerna tar ut varandra

I förra avsnittet multiplicerade vi två likadana parenteser. Nu har parenteserna samma
termer, men den ena har plus och den andra minus:

$$
(x + 3)(x - 3) = x^2 - 3x + 3x - 9 = x^2 - 9
$$

Mittentermerna $-3x$ och $3x$ tar ut varandra. Kvar blir bara två termer, och båda är
kvadrater: $x^2$ och $9 = 3^2$.

Uttrycken $a + b$ och $a - b$ kallas **konjugat** till varandra. De har samma termer, och
bara tecknet mellan termerna skiljer.

::: formel "Konjugatregeln"
$$
(a + b)(a - b) = a^2 - b^2
$$

::: härledning "Härledning — konjugatregeln"
Vi multiplicerar varje term i den första parentesen med varje term i den andra:

$$
(a + b)(a - b) = a^2 - ab + ab - b^2 = a^2 - b^2
$$

$-ab$ och $ab$ tar ut varandra.
:::
:::

Regeln går att se som areor, och figuren visar hur. Ta en kvadrat med arean $a^2$ och klipp bort en liten kvadrat
med arean $b^2$. Resten delas i två rektanglar. Vrid den orange rektangeln och lägg den
intill den blå:

::: figur
<svg viewBox="-14 6 246 338" width="332" height="456" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, sans-serif" role="img" aria-label="Överst en kvadrat med sidan a där en mindre kvadrat med sidan b är borttagen i ett hörn. Resten är delad i två rektanglar, en blå och en orange. Underst ligger samma två rektanglar bredvid varandra och bildar en rektangel med bredden a + b och höjden a − b."><rect x="40" y="32" width="130" height="82" fill="#dce9f7"/><rect x="40" y="114" width="82" height="48" fill="#f8e0c8"/><path d="M40,32 h130 v82 h-48 v48 h-82 Z" fill="none" stroke="#1f2933" stroke-width="1.6" stroke-linejoin="round"/><line x1="40" y1="114" x2="122" y2="114" stroke="#1f2933" stroke-width="1.3"/><line x1="170" y1="114" x2="170" y2="162" stroke="#7a8592" stroke-width="1.3" stroke-dasharray="5 4"/><line x1="122" y1="162" x2="170" y2="162" stroke="#7a8592" stroke-width="1.3" stroke-dasharray="5 4"/><text x="105" y="24" font-size="14.5" text-anchor="middle" fill="#1f2933"><tspan font-style="italic">a</tspan></text><text x="24" y="103" font-size="14.5" text-anchor="middle" fill="#1f2933"><tspan font-style="italic">a</tspan></text><text x="146" y="144" font-size="14.5" text-anchor="middle" fill="#5b6672"><tspan font-style="italic">b</tspan><tspan font-size="12" dy="-5">2</tspan></text><text x="183" y="144" font-size="14.5" text-anchor="middle" fill="#1f2933"><tspan font-style="italic">b</tspan></text><text x="146" y="181" font-size="14.5" text-anchor="middle" fill="#1f2933"><tspan font-style="italic">b</tspan></text><line x1="105" y1="192" x2="105" y2="211" stroke="#1f2933" stroke-width="2"/><polygon points="99,210 111,210 105,220" fill="#1f2933"/><rect x="40" y="256" width="130" height="82" fill="#dce9f7"/><rect x="170" y="256" width="48" height="82" fill="#f8e0c8"/><rect x="40" y="256" width="178" height="82" fill="none" stroke="#1f2933" stroke-width="1.6"/><line x1="170" y1="256" x2="170" y2="338" stroke="#1f2933" stroke-width="1.3"/><text x="105" y="247" font-size="14.5" text-anchor="middle" fill="#1f2933"><tspan font-style="italic">a</tspan></text><text x="194" y="247" font-size="14.5" text-anchor="middle" fill="#1f2933"><tspan font-style="italic">b</tspan></text><text x="32" y="303" font-size="14.5" text-anchor="end" fill="#1f2933"><tspan font-style="italic">a</tspan> − <tspan font-style="italic">b</tspan></text></svg>
Arean är lika stor före och efter flytten: $a^2 - b^2 = (a + b)(a - b)$.
:::

Det spelar ingen roll vilken parentes som står först. Både $(a + b)(a - b)$ och
$(a - b)(a + b)$ är $a^2 - b^2$.

::: exempel "Exempel 1 — Utveckla med konjugatregeln (Grund)"
hjälpmedel: utan
**Utveckla med konjugatregeln.<br>a)&nbsp;$(x + 6)(x - 6)$&emsp;&emsp;b)&nbsp;$(2x - 7)(2x + 7)$**

::: handskrift
typ: ma2a-konjugat
:::

::: textlosning
**a)** Parenteserna har samma termer, $x$ och 6, men olika tecken. Konjugatregeln med $a = x$ och $b = 6$:

$$
(x + 6)(x - 6) = x^2 - 6^2 = x^2 - 36
$$

**Svar:** $x^2 - 36$

**b)** Konjugatregeln med $a = 2x$ och $b = 7$. Hela termen $2x$ kvadreras, så $(2x)^2 = 4x^2$:

$$
(2x - 7)(2x + 7) = (2x)^2 - 7^2 = 4x^2 - 49
$$

**Svar:** $4x^2 - 49$
:::
:::

## Räkna i huvudet

Talen 52 och 48 ligger lika långt från 50, på var sin sida. Då kan de skrivas
$50 + 2$ och $50 - 2$, och det är två konjugat.

::: formel "Huvudräkning med konjugatregeln"
1. Hitta talet mitt emellan de två talen. Det ska vara lätt att räkna med.
2. Skriv talen som det talet plus och minus lika mycket.
3. Använd konjugatregeln.
:::

::: exempel "Exempel 2 — Räkna i huvudet (Mellan)"
hjälpmedel: utan
**Beräkna $52 \cdot 48$ utan räknare.**

::: handskrift
typ: ma2a-konjugatrakna
:::

::: textlosning
Mitt emellan 48 och 52 ligger 50. Båda talen ligger 2 från 50:

$$
52 \cdot 48 = (50 + 2)(50 - 2)
$$

Konjugatregeln med $a = 50$ och $b = 2$:

$$
(50 + 2)(50 - 2) = 50^2 - 2^2 = 2\,500 - 4 = 2\,496
$$

**Svar:** 2 496
:::
:::

## Vilken regel passar?

När du möter två parenteser: jämför dem först.

::: formel "Välj regel"
- **Likadana parenteser**, som $(x + 7)(x + 7) = (x + 7)^2$: en kvadreringsregel.
- **Samma termer men olika tecken**, som $(x + 7)(x - 7)$: konjugatregeln.
- **Annars**, som $(x + 7)(x - 2)$: varje term gånger varje term.
:::

Att multiplicera varje term med varje term går alltid. Reglerna är genvägar.

::: exempel "Exempel 3 — Båda reglerna (Mellan)"
hjälpmedel: utan
**Förenkla $(x + 2)^2 - (x + 7)(x - 7)$.**

::: handskrift
typ: ma2a-konjugatforenkla
:::

::: textlosning
Vi utvecklar $(x + 2)^2$ med första kvadreringsregeln och $(x + 7)(x - 7)$ med konjugatregeln. Det står ett minustecken framför $(x + 7)(x - 7)$, så $x^2 - 49$ skrivs inom parentes:

$$
(x + 2)^2 - (x + 7)(x - 7) = x^2 + 4x + 4 - (x^2 - 49)
$$

Båda termerna i parentesen byter tecken:

$$
= x^2 + 4x + 4 - x^2 + 49
$$

$x^2$ och $-x^2$ tar ut varandra. Vi slår ihop talen, $4 + 49 = 53$:

$$
= 4x + 53
$$

**Svar:** $4x + 53$
:::
:::

::: exempel "Exempel 4 — En ekvation med konjugat (Mellan)"
hjälpmedel: utan
**Lös ekvationen $(x + 4)(x - 4) = x(x - 2)$.**

::: handskrift
typ: ma2a-konjugatekv
:::

::: textlosning
Vi utvecklar vänsterledet med konjugatregeln och multiplicerar in $x$ i högerledet:

$$
x^2 - 16 = x^2 - 2x
$$

Vi subtraherar $x^2$ i båda led:

$$
x^2 - 16 \mathbin{\mathbf{-}} \boldsymbol{x^2} = x^2 - 2x \mathbin{\mathbf{-}} \boldsymbol{x^2}
$$

$$
-16 = -2x
$$

Vi adderar $2x$ i båda led, så att $x$-termen blir positiv:

$$
-16 \mathbin{\mathbf{+}} \boldsymbol{2x} = -2x \mathbin{\mathbf{+}} \boldsymbol{2x}
$$

$$
2x - 16 = 0
$$

Vi adderar 16 i båda led:

$$
2x - 16 \mathbin{\mathbf{+}} \mathbf{16} = 0 \mathbin{\mathbf{+}} \mathbf{16}
$$

$$
2x = 16
$$

Vi dividerar båda led med 2:

$$
\dfrac{2x}{\mathbf{2}} = \dfrac{16}{\mathbf{2}}
$$

$$
x = 8
$$

Kontroll: vänsterledet blir $(8 + 4)(8 - 4) = 12 \cdot 4 = 48$ och högerledet $8(8 - 2) = 8 \cdot 6 = 48$. Leden är lika.

**Svar:** $x = 8$
:::
:::

::: sammanfattning "Sammanfattning"
::: sampunkt "Konjugatregeln"
- $(a + b)(a - b) = a^2 - b^2$
- **Konjugat**: samma termer, men olika tecken mellan dem.
- $(x + 6)(x - 6) = x^2 - 36$
- Mittentermerna $-6x$ och $6x$ tar ut varandra.
:::

::: sampunkt "Hela termen kvadreras"
- $(2x - 7)(2x + 7) = 4x^2 - 49$
- $(2x)^2 = 4x^2$, inte $2x^2$.
- Ordningen mellan parenteserna spelar ingen roll.
:::

::: sampunkt "Välj regel"
- Likadana parenteser: kvadreringsregel.
- Samma termer, olika tecken: konjugatregeln.
- Annars: varje term gånger varje term.
:::

::: sampunkt "Huvudräkning"
- Hitta talet mitt emellan.
- $52 \cdot 48 = (50 + 2)(50 - 2)$
- $= 50^2 - 2^2 = 2\,500 - 4 = 2\,496$
:::
:::
