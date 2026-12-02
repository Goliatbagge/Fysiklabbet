---
id: ma2c-2.1
title: Kvadreringsreglerna och konjugatregeln
course: Matematik nivå 2c
chapter: Algebra och andragradsekvationer
chapterNumber: 2
section: '2.1'
---

# Kvadreringsreglerna och konjugatregeln

**Kvadreringsreglerna** är en metod för att enkelt utveckla
parentesuttryck "i kvadrat". **Konjugatregeln** är en metod för att
enkelt utveckla en multiplikation av två likadana parentesuttryck där
det enda som skiljer är tecknet mellan termerna inuti parentesen.

::: formel "Kvadreringsreglerna"
$$
(a + b)^2 = a^2 + 2ab + b^2
$$

$$
(a - b)^2 = a^2 - 2ab + b^2
$$

::: härledning "Bevis — Första kvadreringsregeln"
$$
(a + b)^2 = (a + b)(a + b) = a^2 + ab + ab + b^2 = a^2 + 2ab + b^2
$$

v.s.b.
:::
:::

::: formel "Konjugatregeln"
$$
(a + b)(a - b) = a^2 - b^2
$$

::: härledning "Bevis — Konjugatregeln"
$$
(a + b)(a - b) = a^2 - ab + ab - b^2 = a^2 - b^2
$$

v.s.b.
:::
:::

::: exempel "Exempel 1 — Utveckla med kvadreringsreglerna (Grund)"
hjälpmedel: utan
**Utveckla<br>a)&nbsp;$(x + 4)^2$&emsp;&emsp;b)&nbsp;$(7 - b)^2$&emsp;&emsp;c)&nbsp;$(3y - 4x)^2$**

::: handskrift
typ: kvadreringsregler
:::

::: textlosning
**a)** Första kvadreringsregeln med $a = x$ och $b = 4$:

$$
(x + 4)^2 = x^2 + 2 \cdot x \cdot 4 + 4^2 = x^2 + 8x + 16
$$

**Svar:** $x^2 + 8x + 16$

Kommentar: "Mittentermen" eller "den dubbla produkten" kan vi ofta få
fram direkt med snabb och enkel huvudräkning. För att få den dubbla
produkten multiplicerar vi de båda termerna inuti parentesen och
dubblar sedan: $x$ gånger 4 är $4x$ — dubblat blir det $8x$. Träna på
detta!

**b)** Andra kvadreringsregeln:

$$
(7 - b)^2 = 49 - 14b + b^2
$$

**Svar:** $49 - 14b + b^2$

**c)** Tänk på att **hela** termerna $3y$ och $4x$ ska upphöjas till 2:

$$
(3y - 4x)^2 = 9y^2 - 24xy + 16x^2
$$

**Svar:** $9y^2 - 24xy + 16x^2$
:::
:::

::: exempel "Exempel 2 — Utveckla med konjugatregeln (Grund)"
hjälpmedel: utan
**Utveckla<br>a)&nbsp;$(x + 8)(x - 8)$&emsp;&emsp;b)&nbsp;$(3x - 5y)(3x + 5y)$&emsp;&emsp;c)&nbsp;$(9 + 2x)(2x - 9)$**

::: handskrift
typ: konjugatregeln
:::

::: textlosning
**a)** Vi ser att innehållet i parenteserna är lika och att det enda som
skiljer är tecknet mellan termerna (plus i ena och minus i andra).
Alltså tillämpar vi konjugatregeln.

$$
(x + 8)(x - 8) = x^2 - 8^2 = x^2 - 64
$$

**Svar:** $x^2 - 64$

Kommentar: Precis som med kvadreringsreglerna så träna på att få fram
det slutgiltiga svaret i ett enda steg, det vill säga försök att direkt få fram
att $(x + 8)(x - 8) = x^2 - 64$ utan några mellanled.

**b)** Tänk på att även 3 och 5 ska upphöjas till 2:

$$
(3x - 5y)(3x + 5y) = 9x^2 - 25y^2
$$

**Svar:** $9x^2 - 25y^2$

**c)** Detta ser vid en första anblick inte ut som ett konjugat eftersom
vi inte har samma första term i parenteserna (9 respektive $2x$).
Däremot är parenteserna snarlika. Om vi kastar om termerna i den första
parentesen kommer det dock att bli ett konjugat! Att kasta om termerna
är ok eftersom det är ett plustecken emellan och ordningen då inte
spelar någon roll ($3 + 5$ är ju samma sak som $5 + 3$). Därefter
fortsätter vi med konjugatregeln som vanligt.

$$
(9 + 2x)(2x - 9) = (2x + 9)(2x - 9) = 4x^2 - 81
$$

**Svar:** $4x^2 - 81$
:::
:::

::: sammanfattning "Sammanfattning"

::: sampunkt "Kvadreringsreglerna"
- $(a + b)^2 = a^2 + 2ab + b^2$
- $(a - b)^2 = a^2 - 2ab + b^2$
- Enda skillnaden är **tecknet framför mittentermen**. Sista termen är
  alltid positiv.
:::

::: sampunkt "Den vanligaste missen"
- $(a + b)^2$ är **inte** $a^2 + b^2$.
- Mittentermen $2ab$ måste finnas med. Kontrollera med
  $(2 + 3)^2 = 25$, inte $4 + 9 = 13$.

::: figur
<svg viewBox="4 4 140 140" width="156" height="156" xmlns="http://www.w3.org/2000/svg" role="img" font-family="Poppins, system-ui, sans-serif" aria-label="En kvadrat med sidan a plus b delad i fyra delar: kvadraten a i kvadrat, kvadraten b i kvadrat och tva rektanglar med arean a b. Rektanglarna ar mittentermen 2 a b."><rect x="26" y="26" width="72" height="72" fill="#2563c9" fill-opacity="0.14"/><rect x="98" y="26" width="42" height="72" fill="#c0392b" fill-opacity="0.14"/><rect x="26" y="98" width="72" height="42" fill="#c0392b" fill-opacity="0.14"/><rect x="98" y="98" width="42" height="42" fill="#2563c9" fill-opacity="0.14"/><rect x="26" y="26" width="114" height="114" fill="none" stroke="#1f2530" stroke-width="1.8"/><line x1="98" y1="26" x2="98" y2="140" stroke="#1f2530" stroke-width="1.4"/><line x1="26" y1="98" x2="140" y2="98" stroke="#1f2530" stroke-width="1.4"/><text x="62" y="68" font-size="17" text-anchor="middle" fill="#1f2530"><tspan font-style="italic">a</tspan><tspan dy="-6.5" font-size="11.9">2</tspan></text><text x="119" y="68" font-size="17" text-anchor="middle" fill="#c0392b"><tspan font-style="italic">ab</tspan></text><text x="62" y="125" font-size="17" text-anchor="middle" fill="#c0392b"><tspan font-style="italic">ab</tspan></text><text x="119" y="125" font-size="17" text-anchor="middle" fill="#1f2530"><tspan font-style="italic">b</tspan><tspan dy="-6.5" font-size="11.9">2</tspan></text><text x="62" y="19" font-size="17" text-anchor="middle" fill="#1f2530"><tspan font-style="italic">a</tspan></text><text x="119" y="19" font-size="17" text-anchor="middle" fill="#1f2530"><tspan font-style="italic">b</tspan></text><text x="18" y="68" font-size="17" text-anchor="end" fill="#1f2530"><tspan font-style="italic">a</tspan></text><text x="18" y="125" font-size="17" text-anchor="end" fill="#1f2530"><tspan font-style="italic">b</tspan></text></svg>
:::
:::

::: sampunkt "Konjugatregeln"
- $(a + b)(a - b) = a^2 - b^2$
- Två likadana parenteser där **bara tecknet** skiljer.
- Mittentermerna tar ut varandra, så kvar blir en **differens av två
  kvadrater**.
:::

::: sampunkt "Varför reglerna stämmer"
- De är bara vanlig parentesmultiplikation, sammanfattad:
  $(a + b)(a + b) = a^2 + ab + ab + b^2$.
- Kan du reglerna utantill går det snabbare, men du kan alltid multiplicera
  ut för hand som kontroll.
:::

::: sampunkt "Använda dem baklänges"
- $a^2 - b^2$ kan **faktoriseras** till $(a + b)(a - b)$.
- $a^2 + 2ab + b^2$ kan skrivas $(a + b)^2$.
- Det används flitigt när uttryck ska förenklas och ekvationer lösas.
:::
:::
