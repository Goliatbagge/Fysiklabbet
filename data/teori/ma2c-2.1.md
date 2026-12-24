---
id: ma2c-2.1
title: Kvadreringsreglerna och konjugatregeln
course: Matematik nivå 2c
chapter: Algebra och andragradsekvationer
chapterNumber: 2
section: '2.1'
---

# Kvadreringsreglerna och konjugatregeln

När två parenteser multipliceras med varandra ska varje term i den första
multipliceras med varje term i den andra. Tre sådana produkter är så
vanliga att de har egna regler:

- $(a + b)^2$ och $(a - b)^2$ utvecklas med **kvadreringsreglerna**.
- $(a + b)(a - b)$ utvecklas med **konjugatregeln**.

Reglerna gör räkningen snabbare. I nästa avsnitt använder vi dem
dessutom baklänges, och då behöver du kunna dem utantill.

## Kvadreringsreglerna

::: formel "Kvadreringsreglerna"
$$
(a + b)^2 = a^2 + 2ab + b^2
$$

$$
(a - b)^2 = a^2 - 2ab + b^2
$$

::: härledning "Bevis — Första kvadreringsregeln"
Att upphöja en parentes till 2 är att multiplicera den med sig själv:

$$
(a + b)^2 = (a + b)(a + b) = a^2 + ab + ab + b^2 = a^2 + 2ab + b^2
$$
:::

::: härledning "Bevis — Andra kvadreringsregeln"
Den sista termen blir positiv, eftersom $(-b) \cdot (-b) = b^2$:

$$
(a - b)^2 = (a - b)(a - b) = a^2 - ab - ab + b^2 = a^2 - 2ab + b^2
$$
:::
:::

Termen $2ab$ kallas **mittentermen** eller **den dubbla produkten**. Den
är lätt att glömma, men figuren nedan visar att den måste vara med. Hela
kvadraten har sidan $a + b$, så dess area är $(a + b)^2$. Den består av
kvadraterna $a^2$ och $b^2$ och av **två** rektanglar med arean $ab$.

::: figur
<svg viewBox="4 2 196 196" width="240" height="240" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="En kvadrat med sidan a plus b, delad i fyra delar. De fyra delarna är en kvadrat med arean a i kvadrat, en mindre kvadrat med arean b i kvadrat och två lika stora rektanglar med arean a gånger b."><rect x="28" y="26" width="108" height="108" fill="#cfe3f2" stroke="#1f2530" stroke-width="1.3"/><rect x="136" y="26" width="60" height="108" fill="#f6e0db" stroke="#1f2530" stroke-width="1.3"/><rect x="28" y="134" width="108" height="60" fill="#f6e0db" stroke="#1f2530" stroke-width="1.3"/><rect x="136" y="134" width="60" height="60" fill="#cfe3f2" stroke="#1f2530" stroke-width="1.3"/><text x="82" y="18" font-size="16" text-anchor="middle" fill="#1f2530"><tspan font-style="italic">a</tspan></text><text x="166" y="18" font-size="16" text-anchor="middle" fill="#1f2530"><tspan font-style="italic">b</tspan></text><text x="21" y="86" font-size="16" text-anchor="end" fill="#1f2530"><tspan font-style="italic">a</tspan></text><text x="21" y="166" font-size="16" text-anchor="end" fill="#1f2530"><tspan font-style="italic">b</tspan></text><text x="82" y="86" font-size="16" text-anchor="middle" fill="#1f2530"><tspan font-style="italic">a</tspan><tspan dy="-6" font-size="12">2</tspan></text><text x="166" y="86" font-size="16" text-anchor="middle" fill="#1f2530"><tspan font-style="italic">ab</tspan></text><text x="82" y="166" font-size="16" text-anchor="middle" fill="#1f2530"><tspan font-style="italic">ab</tspan></text><text x="166" y="166" font-size="16" text-anchor="middle" fill="#1f2530"><tspan font-style="italic">b</tspan><tspan dy="-6" font-size="12">2</tspan></text></svg>
:::

::: exempel "Exempel 1 — Utveckla med kvadreringsreglerna (Grund)"
hjälpmedel: utan
**Utveckla<br>a)&nbsp;$(x + 4)^2$&emsp;&emsp;b)&nbsp;$(7 - b)^2$&emsp;&emsp;c)&nbsp;$(3y - 4x)^2$**

::: handskrift
typ: kvadreringsregler
:::

::: textlosning
**a)** Första kvadreringsregeln med $a = x$ och $b = 4$ ger

$$
(x + 4)^2 = x^2 + 2 \cdot x \cdot 4 + 4^2 = x^2 + 8x + 16
$$

**Svar:** $x^2 + 8x + 16$

Den dubbla produkten går ofta att få fram med huvudräkning. Multiplicera
de båda termerna i parentesen och dubbla sedan: $x$ gånger 4 är $4x$, och
dubblat blir det $8x$.

**b)** Tecknet i parentesen är minus, så vi använder andra
kvadreringsregeln. Sista termen är ändå positiv:

$$
(7 - b)^2 = 7^2 - 2 \cdot 7 \cdot b + b^2 = 49 - 14b + b^2
$$

**Svar:** $49 - 14b + b^2$

**c)** Det är **hela** termerna $3y$ och $4x$ som ska upphöjas till 2,
alltså även 3 och 4:

$$
(3y - 4x)^2 = (3y)^2 - 2 \cdot 3y \cdot 4x + (4x)^2 = 9y^2 - 24xy + 16x^2
$$

**Svar:** $9y^2 - 24xy + 16x^2$
:::
:::

## Konjugatregeln

Uttrycken $a + b$ och $a - b$ kallas **konjugat** till varandra. De har
samma termer, och bara tecknet mellan termerna skiljer.

::: formel "Konjugatregeln"
$$
(a + b)(a - b) = a^2 - b^2
$$

::: härledning "Bevis — Konjugatregeln"
Mittentermerna $-ab$ och $+ab$ tar ut varandra:

$$
(a + b)(a - b) = a^2 - ab + ab - b^2 = a^2 - b^2
$$
:::
:::

::: exempel "Exempel 2 — Utveckla med konjugatregeln (Grund)"
hjälpmedel: utan
**Utveckla<br>a)&nbsp;$(x + 8)(x - 8)$&emsp;&emsp;b)&nbsp;$(3x - 5y)(3x + 5y)$&emsp;&emsp;c)&nbsp;$(9 + 2x)(2x - 9)$**

::: handskrift
typ: konjugatregeln
:::

::: textlosning
**a)** Båda parenteserna innehåller termerna $x$ och 8. Det enda som
skiljer är tecknet mellan dem, så vi använder konjugatregeln:

$$
(x + 8)(x - 8) = x^2 - 8^2 = x^2 - 64
$$

**Svar:** $x^2 - 64$

**b)** Det spelar ingen roll vilken av parenteserna som har minustecknet.
Hela termerna $3x$ och $5y$ ska upphöjas till 2:

$$
(3x - 5y)(3x + 5y) = (3x)^2 - (5y)^2 = 9x^2 - 25y^2
$$

**Svar:** $9x^2 - 25y^2$

**c)** Parenteserna börjar med olika termer, men de innehåller samma
termer, $2x$ och 9. I den första parentesen står det plus, och då får
termerna byta plats, precis som $3 + 5 = 5 + 3$:

$$
(9 + 2x)(2x - 9) = (2x + 9)(2x - 9)
$$

Nu ser vi att det är två konjugat:

$$
(2x + 9)(2x - 9) = (2x)^2 - 9^2 = 4x^2 - 81
$$

**Svar:** $4x^2 - 81$
:::
:::

## Reglerna i större uttryck

I ett längre uttryck används reglerna på en del i taget. Står det ett tal
eller ett minustecken framför gäller det **hela** det utvecklade
uttrycket. Skriv därför först resultatet inom parentes, och ta bort
parentesen i nästa steg.

::: exempel "Exempel 3 — Förenkla ett längre uttryck (Mellan)"
hjälpmedel: utan
**Förenkla $2(x + 3)^2 - (x - 5)(x + 5)$ så långt som möjligt.**

::: handskrift
typ: kvadratochkonjugat
:::

::: textlosning
Exponenten 2 gäller bara parentesen, inte tvåan framför. Vi utvecklar
därför $(x + 3)^2$ först, med första kvadreringsregeln, och låter tvåan
vänta. Produkten $(x - 5)(x + 5)$ utvecklas med konjugatregeln:

$$
2(x + 3)^2 - (x - 5)(x + 5) = 2(x^2 + 6x + 9) - (x^2 - 25)
$$

Multiplicera in tvåan i den första parentesen:

$$
2(x^2 + 6x + 9) - (x^2 - 25) = 2x^2 + 12x + 18 - (x^2 - 25)
$$

Minustecknet gäller hela den andra parentesen, så båda termerna i den
byter tecken:

$$
2x^2 + 12x + 18 - x^2 + 25 = x^2 + 12x + 43
$$

**Svar:** $x^2 + 12x + 43$
:::
:::

Reglerna gäller också för tal. Ett tal nära ett jämnt tiotal eller
hundratal kan då kvadreras i huvudet, och likaså kan två tal som ligger
lika långt från ett jämnt hundratal multipliceras.

::: exempel "Exempel 4 — Huvudräkning med reglerna (Mellan)"
hjälpmedel: utan
**Beräkna utan räknare<br>a)&nbsp;$103^2$&emsp;&emsp;b)&nbsp;$98 \cdot 102$**

::: handskrift
typ: raknamedregler
:::

::: textlosning
**a)** Skriv 103 som $100 + 3$ och använd första kvadreringsregeln:

$$
103^2 = (100 + 3)^2 = 100^2 + 2 \cdot 100 \cdot 3 + 3^2
$$

$$
= 10\,000 + 600 + 9 = 10\,609
$$

**Svar:** $10\,609$

**b)** Talen 98 och 102 ligger båda 2 från 100. De kan därför skrivas som
två konjugat, och konjugatregeln ger

$$
98 \cdot 102 = (100 - 2)(100 + 2) = 100^2 - 2^2 = 10\,000 - 4 = 9\,996
$$

**Svar:** $9\,996$
:::
:::

::: sammanfattning "Sammanfattning"

::: sampunkt "Kvadreringsreglerna"
- $(a + b)^2 = a^2 + 2ab + b^2$
- $(a - b)^2 = a^2 - 2ab + b^2$
- Enda skillnaden är **tecknet framför mittentermen**. Framför sista
  termen står det alltid plus.
:::

::: sampunkt "Den vanligaste missen"
- $(a + b)^2$ är **inte** $a^2 + b^2$.
- Mittentermen $2ab$ måste vara med. Kontroll: $(2 + 3)^2 = 25$, inte
  $4 + 9 = 13$.

::: figur
<svg viewBox="4 4 140 140" width="156" height="156" xmlns="http://www.w3.org/2000/svg" role="img" font-family="Poppins, system-ui, sans-serif" aria-label="En kvadrat med sidan a plus b delad i fyra delar: kvadraten a i kvadrat, kvadraten b i kvadrat och två rektanglar med arean a b. Rektanglarna är mittentermen 2 a b."><rect x="26" y="26" width="72" height="72" fill="#2563c9" fill-opacity="0.14"/><rect x="98" y="26" width="42" height="72" fill="#c0392b" fill-opacity="0.14"/><rect x="26" y="98" width="72" height="42" fill="#c0392b" fill-opacity="0.14"/><rect x="98" y="98" width="42" height="42" fill="#2563c9" fill-opacity="0.14"/><rect x="26" y="26" width="114" height="114" fill="none" stroke="#1f2530" stroke-width="1.8"/><line x1="98" y1="26" x2="98" y2="140" stroke="#1f2530" stroke-width="1.4"/><line x1="26" y1="98" x2="140" y2="98" stroke="#1f2530" stroke-width="1.4"/><text x="62" y="68" font-size="17" text-anchor="middle" fill="#1f2530"><tspan font-style="italic">a</tspan><tspan dy="-6.5" font-size="11.9">2</tspan></text><text x="119" y="68" font-size="17" text-anchor="middle" fill="#c0392b"><tspan font-style="italic">ab</tspan></text><text x="62" y="125" font-size="17" text-anchor="middle" fill="#c0392b"><tspan font-style="italic">ab</tspan></text><text x="119" y="125" font-size="17" text-anchor="middle" fill="#1f2530"><tspan font-style="italic">b</tspan><tspan dy="-6.5" font-size="11.9">2</tspan></text><text x="62" y="19" font-size="17" text-anchor="middle" fill="#1f2530"><tspan font-style="italic">a</tspan></text><text x="119" y="19" font-size="17" text-anchor="middle" fill="#1f2530"><tspan font-style="italic">b</tspan></text><text x="18" y="68" font-size="17" text-anchor="end" fill="#1f2530"><tspan font-style="italic">a</tspan></text><text x="18" y="125" font-size="17" text-anchor="end" fill="#1f2530"><tspan font-style="italic">b</tspan></text></svg>
:::
:::

::: sampunkt "Konjugatregeln"
- $(a + b)(a - b) = a^2 - b^2$
- Samma termer i båda parenteserna, **bara tecknet** skiljer.
- Mittentermerna $-ab$ och $+ab$ tar ut varandra. Kvar blir en **differens av två
  kvadrater**.
:::

::: sampunkt "När du räknar"
- **Hela termen** upphöjs till 2: $(3x)^2 = 9x^2$, inte $3x^2$.
- Tal eller minustecken framför: utveckla först **inom parentes**.
- Huvudräkning: $98 \cdot 102 = 100^2 - 2^2$.
- Osäker? Multiplicera varje term med varje term som vanligt.
:::
:::
