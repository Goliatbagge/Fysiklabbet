---
id: ma2a-1.2
title: Kvadreringsreglerna
course: Matematik nivå 2a
chapter: Algebra och andragradsekvationer
chapterNumber: 1
section: '1.2'
---

# Kvadreringsreglerna

En kvadratisk uteplats har sidan $x$ meter. Den byggs ut så att varje sida blir 3 meter
längre. Den nya arean är $(x + 3)(x + 3)$ kvadratmeter, som också skrivs $(x + 3)^2$. Hur
skriver man det utan parenteser?

Du har multiplicerat in ett tal eller en variabel i en parentes. Nu multiplicerar vi två
parenteser med varandra. Är parenteserna likadana går det att använda en genväg:
kvadreringsreglerna.

## Multiplicera två parenteser

Rektangeln i figuren har bredden $x + 4$ och höjden $x + 2$, så arean är $(x + 4)(x + 2)$.
Den består av fyra delar:

::: figur
<svg viewBox="8 6 224 180" width="307" height="247" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, sans-serif" role="img" aria-label="En rektangel med bredden x + 4 och höjden x + 2, delad i fyra delar. Delarnas areor är x i kvadrat, 4x, 2x och 8."><rect x="34" y="32" width="104" height="104" fill="#dce9f7"/><rect x="138" y="32" width="88" height="104" fill="#f8e0c8"/><rect x="34" y="136" width="104" height="44" fill="#f8e0c8"/><rect x="138" y="136" width="88" height="44" fill="#dcecd6"/><line x1="160" y1="136" x2="160" y2="180" stroke="#9cc293" stroke-width="1"/><line x1="182" y1="136" x2="182" y2="180" stroke="#9cc293" stroke-width="1"/><line x1="204" y1="136" x2="204" y2="180" stroke="#9cc293" stroke-width="1"/><line x1="138" y1="158" x2="226" y2="158" stroke="#9cc293" stroke-width="1"/><rect x="34" y="32" width="192" height="148" fill="none" stroke="#1f2933" stroke-width="1.6"/><line x1="138" y1="32" x2="138" y2="180" stroke="#1f2933" stroke-width="1.6"/><line x1="34" y1="136" x2="226" y2="136" stroke="#1f2933" stroke-width="1.6"/><text x="86" y="24" font-size="14.5" text-anchor="middle" fill="#1f2933"><tspan font-style="italic">x</tspan></text><text x="182" y="24" font-size="14.5" text-anchor="middle" fill="#1f2933">4</text><text x="20" y="90" font-size="14.5" text-anchor="middle" fill="#1f2933"><tspan font-style="italic">x</tspan></text><text x="20" y="164" font-size="14.5" text-anchor="middle" fill="#1f2933">2</text><text x="86" y="90" font-size="14.5" text-anchor="middle" fill="#1f5fa8"><tspan font-style="italic">x</tspan><tspan font-size="12" dy="-5">2</tspan></text><text x="182" y="90" font-size="14.5" text-anchor="middle" fill="#b8480f">4<tspan font-style="italic">x</tspan></text><text x="86" y="164" font-size="14.5" text-anchor="middle" fill="#b8480f">2<tspan font-style="italic">x</tspan></text><rect x="174" y="149" width="16" height="18" fill="#dcecd6"/><text x="182" y="164" font-size="14.5" text-anchor="middle" fill="#2f6b2f">8</text></svg>
Hela arean är $(x + 4)(x + 2) = x^2 + 2x + 4x + 8 = x^2 + 6x + 8$.
:::

Varje del är en term från den ena parentesen gånger en term från den andra. Därför blir
det fyra multiplikationer. Att skriva om ett uttryck så att parenteserna försvinner
kallas att **utveckla** uttrycket.

::: formel "Multiplicera två parenteser"
Varje term i den första parentesen gånger varje term i den andra:

$$
(a + b)(c + d) = ac + ad + bc + bd
$$

Slå sedan ihop likadana termer.
:::

::: exempel "Exempel 1 — Multiplicera två parenteser (Grund)"
hjälpmedel: utan
**Utveckla och förenkla.<br>a)&nbsp;$(x + 2)(x + 6)$&emsp;&emsp;b)&nbsp;$(x + 5)(x - 3)$**

::: handskrift
typ: ma2a-tvaparenteser
:::

::: textlosning
**a)** Först multiplicerar vi $x$ med båda termerna i den andra parentesen. Sedan gör vi samma sak med 2:

$$
\begin{aligned}
&(x + 2)(x + 6) \\
&\quad = x \cdot x + x \cdot 6 \\
&\quad\phantom{=} {} + 2 \cdot x + 2 \cdot 6
\end{aligned}
$$

$$
= x^2 + 6x + 2x + 12
$$

Vi slår ihop $x$-termerna, $6x + 2x = 8x$:

$$
= x^2 + 8x + 12
$$

**Svar:** $x^2 + 8x + 12$

**b)** Minustecknet hör till 3. Vi multiplicerar alltså med $-3$:

$$
\begin{aligned}
&(x + 5)(x - 3) \\
&\quad = x \cdot x + x \cdot (-3) \\
&\quad\phantom{=} {} + 5 \cdot x + 5 \cdot (-3)
\end{aligned}
$$

$$
= x^2 - 3x + 5x - 15
$$

Vi slår ihop $x$-termerna, $-3x + 5x = 2x$:

$$
= x^2 + 2x - 15
$$

**Svar:** $x^2 + 2x - 15$
:::
:::

## Samma parentes två gånger

Att multiplicera något med sig självt kallas att **kvadrera**. Uteplatsens nya area är en
parentes som kvadreras:

$$
(x + 3)^2 = (x + 3)(x + 3) = x^2 + 3x + 3x + 9 = x^2 + 6x + 9
$$

De två termerna i mitten är lika stora. Så blir det varje gång en parentes kvadreras. Då
räcker det att räkna ut en av dem och dubbla den.

::: formel "Första kvadreringsregeln"
$$
(a + b)^2 = a^2 + 2ab + b^2
$$

::: figur
<svg viewBox="8 6 202 202" width="277" height="277" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, sans-serif" role="img" aria-label="En kvadrat med sidan a + b, delad i fyra delar. Delarna är en kvadrat med arean a i kvadrat, två lika stora rektanglar med arean a gånger b och en kvadrat med arean b i kvadrat."><rect x="34" y="32" width="112" height="112" fill="#dce9f7"/><rect x="146" y="32" width="58" height="112" fill="#f8e0c8"/><rect x="34" y="144" width="112" height="58" fill="#f8e0c8"/><rect x="146" y="144" width="58" height="58" fill="#dcecd6"/><rect x="34" y="32" width="170" height="170" fill="none" stroke="#1f2933" stroke-width="1.6"/><line x1="146" y1="32" x2="146" y2="202" stroke="#1f2933" stroke-width="1.6"/><line x1="34" y1="144" x2="204" y2="144" stroke="#1f2933" stroke-width="1.6"/><text x="90" y="24" font-size="14.5" text-anchor="middle" fill="#1f2933"><tspan font-style="italic">a</tspan></text><text x="175" y="24" font-size="14.5" text-anchor="middle" fill="#1f2933"><tspan font-style="italic">b</tspan></text><text x="20" y="94" font-size="14.5" text-anchor="middle" fill="#1f2933"><tspan font-style="italic">a</tspan></text><text x="20" y="179" font-size="14.5" text-anchor="middle" fill="#1f2933"><tspan font-style="italic">b</tspan></text><text x="90" y="94" font-size="14.5" text-anchor="middle" fill="#1f5fa8"><tspan font-style="italic">a</tspan><tspan font-size="12" dy="-5">2</tspan></text><text x="175" y="94" font-size="14.5" text-anchor="middle" fill="#b8480f"><tspan font-style="italic">ab</tspan></text><text x="90" y="179" font-size="14.5" text-anchor="middle" fill="#b8480f"><tspan font-style="italic">ab</tspan></text><text x="175" y="179" font-size="14.5" text-anchor="middle" fill="#2f6b2f"><tspan font-style="italic">b</tspan><tspan font-size="12" dy="-5">2</tspan></text></svg>
Kvadraten har sidan $a + b$. Den består av $a^2$, $b^2$ och **två** rektanglar med arean $ab$.
:::

::: härledning "Härledning — första kvadreringsregeln"
Vi skriver kvadraten som två parenteser och multiplicerar varje term med varje term:

$$
(a + b)^2 = (a + b)(a + b) = a^2 + ab + ab + b^2 = a^2 + 2ab + b^2
$$
:::
:::

::: formel "Andra kvadreringsregeln"
$$
(a - b)^2 = a^2 - 2ab + b^2
$$

Bara termen i mitten får minustecken. Den sista termen, $b^2$, är positiv.

::: härledning "Härledning — andra kvadreringsregeln"
Vi multiplicerar på samma sätt, nu med $-b$:

$$
(a - b)^2 = (a - b)(a - b) = a^2 - ab - ab + b^2 = a^2 - 2ab + b^2
$$

Den sista termen är $(-b) \cdot (-b) = b^2$. Lika tecken ger ett positivt svar.
:::
:::

Termen $2ab$ kallas **mittentermen**, eller **den dubbla produkten**. En produkt är det man
får när man multiplicerar, och här tas $a \cdot b$ två gånger.

::: formel "Utveckla en kvadrat"
1. Kvadrera den första termen.
2. Multiplicera termerna med varandra och dubbla. Det är mittentermen, och den får samma
   tecken som i parentesen.
3. Kvadrera den andra termen och skriv plus framför.
:::

Består en term av ett tal och en variabel ska **båda** kvadreras:
$(3x)^2 = 3x \cdot 3x = 9x^2$.

::: exempel "Exempel 2 — Utveckla kvadrater (Grund)"
hjälpmedel: utan
**Utveckla med kvadreringsreglerna.<br>a)&nbsp;$(x + 5)^2$&emsp;&emsp;b)&nbsp;$(x - 8)^2$&emsp;&emsp;c)&nbsp;$(3x + 2)^2$**

::: handskrift
typ: ma2a-kvadrering
:::

::: textlosning
**a)** Första kvadreringsregeln med $a = x$ och $b = 5$:

$$
(x + 5)^2 = x^2 + 2 \cdot x \cdot 5 + 5^2 = x^2 + 10x + 25
$$

**Svar:** $x^2 + 10x + 25$

**b)** Andra kvadreringsregeln med $a = x$ och $b = 8$. Bara mittentermen får minustecken:

$$
(x - 8)^2 = x^2 - 2 \cdot x \cdot 8 + 8^2 = x^2 - 16x + 64
$$

**Svar:** $x^2 - 16x + 64$

**c)** Första kvadreringsregeln med $a = 3x$ och $b = 2$. Hela termen $3x$ kvadreras, så $(3x)^2 = 9x^2$:

$$
(3x + 2)^2 = (3x)^2 + 2 \cdot 3x \cdot 2 + 2^2 = 9x^2 + 12x + 4
$$

**Svar:** $9x^2 + 12x + 4$
:::
:::

::: tips "Vanligt fel: mittentermen saknas"
$(x + 5)^2$ är **inte** $x^2 + 25$. Sätt in $x = 1$ och jämför: $(1 + 5)^2 = 6^2 = 36$, men
$1^2 + 25 = 26$. Skillnaden är mittentermen, $10x = 10$.
:::

Reglerna går också att använda i huvudräkning. Skriv talet som ett tal som är lätt att
räkna med plus eller minus lite till:

$$
42^2 = (40 + 2)^2 = 1\,600 + 160 + 4 = 1\,764
$$

## Förenkla uttryck med kvadrater

Utveckla kvadraten först och slå sedan ihop likadana termer. Står det ett minustecken
framför en kvadrat gäller det **hela** kvadraten. Skriv då det utvecklade uttrycket inom
parentes och ta bort parentesen i nästa steg.

::: exempel "Exempel 3 — Förenkla (Mellan)"
hjälpmedel: utan
**Förenkla uttrycken.<br>a)&nbsp;$(x - 9)^2 + 18x$&emsp;&emsp;b)&nbsp;$(x + 4)^2 - (x - 1)^2$**

::: handskrift
typ: ma2a-kvadforenkla
:::

::: textlosning
**a)** Vi utvecklar kvadraten med andra kvadreringsregeln:

$$
(x - 9)^2 + 18x = x^2 - 18x + 81 + 18x
$$

$-18x$ och $18x$ blir 0 tillsammans. De **tar ut varandra**:

$$
= x^2 + 81
$$

**Svar:** $x^2 + 81$

**b)** Vi utvecklar båda kvadraterna. Den andra skrivs inom parentes, eftersom det står ett minustecken framför den:

$$
(x + 4)^2 - (x - 1)^2 = x^2 + 8x + 16 - (x^2 - 2x + 1)
$$

Alla termer i parentesen byter tecken när den tas bort:

$$
= x^2 + 8x + 16 - x^2 + 2x - 1
$$

$x^2$ och $-x^2$ tar ut varandra. Vi slår ihop $x$-termerna, $8x + 2x = 10x$, och talen, $16 - 1 = 15$:

$$
= 10x + 15
$$

**Svar:** $10x + 15$
:::
:::

## Ekvationer med en kvadrat

Ekvationen i nästa exempel innehåller $x^2$. När kvadraten är utvecklad står $x^2$ i båda
led och går att ta bort. Då är det en ekvation av samma slag som du har löst förut.

::: exempel "Exempel 4 — En ekvation med en kvadrat (Mellan)"
hjälpmedel: utan
**Lös ekvationen $(x + 3)^2 = x^2 + 33$.**

::: handskrift
typ: ma2a-kvadekv
:::

::: textlosning
Vi utvecklar kvadraten i vänsterledet:

$$
x^2 + 6x + 9 = x^2 + 33
$$

Vi subtraherar $x^2$ i båda led:

$$
x^2 + 6x + 9 \mathbin{\mathbf{-}} \boldsymbol{x^2} = x^2 + 33 \mathbin{\mathbf{-}} \boldsymbol{x^2}
$$

$$
6x + 9 = 33
$$

Vi subtraherar 9 i båda led:

$$
6x + 9 \mathbin{\mathbf{-}} \mathbf{9} = 33 \mathbin{\mathbf{-}} \mathbf{9}
$$

$$
6x = 24
$$

Vi dividerar båda led med 6:

$$
\dfrac{6x}{\mathbf{6}} = \dfrac{24}{\mathbf{6}}
$$

$$
x = 4
$$

Kontroll: vänsterledet blir $(4 + 3)^2 = 7^2 = 49$ och högerledet $4^2 + 33 = 16 + 33 = 49$. Leden är lika.

**Svar:** $x = 4$
:::
:::

::: sammanfattning "Sammanfattning"
::: sampunkt "Två parenteser"
- Varje term gånger varje term.
- $(x + 2)(x + 6) = x^2 + 6x + 2x + 12$
- Slå ihop: $x^2 + 8x + 12$
- **Utveckla**: skriva om utan parenteser.
:::

::: sampunkt "Kvadreringsreglerna"
- $(a + b)^2 = a^2 + 2ab + b^2$
- $(a - b)^2 = a^2 - 2ab + b^2$
- $2ab$ är **mittentermen**, den dubbla produkten.
- $(x - 8)^2 = x^2 - 16x + 64$
:::

::: sampunkt "Vanliga fel"
- $(x + 5)^2$ är inte $x^2 + 25$. Mittentermen $10x$ saknas.
- Hela termen kvadreras: $(3x)^2 = 9x^2$.
- Den sista termen är alltid positiv.
:::

::: sampunkt "Förenkla och lösa"
- Utveckla först, slå ihop sedan.
- Minus framför: behåll parentesen ett steg till, $-(x - 1)^2 = -(x^2 - 2x + 1)$.
- Står $x^2$ i båda led går det att ta bort.
:::
:::
