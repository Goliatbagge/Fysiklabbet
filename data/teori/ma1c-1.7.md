---
id: ma1c-1.7
title: Negativa exponenter och exponenten noll
course: Matematik nivå 1c
chapter: Aritmetik
chapterNumber: 1
section: '1.7'
---

# Negativa exponenter och exponenten noll

::: video
ankare: genomgang-film
titel: Genomgång: Negativa exponenter och exponenten noll
youtube: hzZ7d8i6fzQ
:::

## Exponenten noll

$7^3$ är en produkt av 3 faktorer 7, det vill säga $7^3 = 7 \cdot 7 \cdot 7$. Men
hur ska vi tolka exponenten noll, till exempel $7^0$? En produkt av noll faktorer
säger oss ingenting, så vi får bestämma värdet på ett annat sätt. Vi väljer det
värde som gör att potenslagarna fortsätter att gälla.

::: formel "Exponenten noll"
$$
a^0 = 1, \quad \text{där } a \neq 0
$$

::: härledning "Undersökning — Tolkning av exponenten noll"
Vi beräknar kvoten $\dfrac{7^5}{7^5}$ på två sätt.

**Med potenslagarna:**

$$
\frac{7^5}{7^5} = 7^{5-5} = 7^0
$$

**Med division av två lika stora tal:**

$$
\frac{7^5}{7^5} = 1
$$

De två sätten måste ge samma värde, alltså är $7^0 = 1$. Samma resonemang
fungerar för alla baser utom 0. Med basen 0 skulle kvoten bli
$\dfrac{0^5}{0^5} = \dfrac{0}{0}$, och division med noll är inte definierad.
:::
:::

**Varning!** Ett vanligt misstag är att tro att ett tal upphöjt till 0 blir 0.
Värdet är 1.

::: exempel "Exempel 1 — Exponenten noll (Grund)"
hjälpmedel: utan
**Beräkna<br>a)&nbsp;$25^0$&emsp;&emsp;b)&nbsp;$4^0 + (-7)^0$**

::: handskrift
typ: exponentnoll
:::

::: textlosning
**a)** Varje tal (utom 0) upphöjt till 0 är 1:

$$
25^0 = 1
$$

**Svar:** 1

**b)** Båda termerna är potenser med exponenten 0:

$$
4^0 + (-7)^0 = 1 + 1 = 2
$$

**Svar:** 2
:::
:::

## Negativa exponenter

Hur ska vi tolka negativa exponenter, till exempel $2^{-3}$? Vi börjar med
potenser av 2 som vi känner till och minskar exponenten ett steg i taget. Då
divideras värdet med 2 i varje steg. Mönstret fortsätter när exponenten blir
negativ:

::: stegvis "kolumner"
| Potens | $2^3$ | $2^2$ | $2^1$ | $2^0$ | $2^{-1}$ | $2^{-2}$ | $2^{-3}$ |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Värde | $8$ | $4$ | $2$ | $1$ | $\dfrac{1}{2}$ | $\dfrac{1}{4}$ | $\dfrac{1}{8}$ |
:::

Potensen $2^{-3}$ är alltså $\dfrac{1}{8}$, vilket är samma sak som
$\dfrac{1}{2^3}$. Så är det för alla negativa exponenter.

::: formel "Negativa exponenter"
$$
a^{-n} = \frac{1}{a^n}, \quad \text{där } a \neq 0
$$

::: härledning "Undersökning — Tolkning av negativa exponenter"
Vi gör på samma sätt som för exponenten noll och beräknar kvoten
$\dfrac{2^2}{2^5}$ på två sätt.

**Med potenslagarna:**

$$
\frac{2^2}{2^5} = 2^{2-5} = 2^{-3}
$$

**Med förkortning av bråk:**

$$
\begin{aligned}
\frac{2^2}{2^5} &= \frac{2 \cdot 2}{2 \cdot 2 \cdot 2 \cdot 2 \cdot 2} \\[0.9em]
&= \frac{1}{2 \cdot 2 \cdot 2} = \frac{1}{2^3}
\end{aligned}
$$

De två sätten måste ge samma värde, alltså är $2^{-3} = \dfrac{1}{2^3}$. Samma
resonemang ger till exempel $3^{-7} = \dfrac{1}{3^7}$ och
$5^{-4} = \dfrac{1}{5^4}$. En potens med negativ exponent är alltså 1 dividerat
med samma potens utan minustecknet i exponenten.
:::
:::

**Varning!** Ett minustecken i exponenten gör inte talet negativt. $2^{-3}$ är
ett litet *positivt* tal.

Alla potenslagar från avsnittet om positiva heltalsexponenter gäller även när
exponenterna är noll eller negativa, så länge basen inte är 0. Till exempel är
$2^{-3} \cdot 2^5 = 2^{-3+5} = 2^2$.

::: exempel "Exempel 2 — Negativa exponenter (Grund)"
hjälpmedel: utan
**Beräkna. Svara i bråkform.<br>a)&nbsp;$4^{-2}$&emsp;&emsp;b)&nbsp;$5^{-1}$**

::: handskrift
typ: negexponent
:::

::: textlosning
**a)** Negativ exponent betyder 1 dividerat med potensen utan minustecknet i
exponenten:

$$
4^{-2} = \frac{1}{4^2} = \frac{1}{16}
$$

**Svar:** $\dfrac{1}{16}$

**b)** På samma sätt:

$$
5^{-1} = \frac{1}{5^1} = \frac{1}{5}
$$

**Svar:** $\dfrac{1}{5}$
:::
:::

::: exempel "Exempel 3 — Skriv i potensform (Grund)"
hjälpmedel: utan
**Skriv $\dfrac{1}{3^5}$ i potensform.**

::: handskrift
typ: potensform
:::

::: textlosning
Regeln $a^{-n} = \dfrac{1}{a^n}$ kan läsas åt båda hållen. Här använder vi den
från höger till vänster:

$$
\frac{1}{3^5} = 3^{-5}
$$

**Svar:** $3^{-5}$
:::
:::

::: exempel "Exempel 4 — Flytta upp nämnaren (Mellan)"
hjälpmedel: utan
**Skriv $\dfrac{5}{x}$ utan bråkstreck, med hjälp av en potens med basen $x$.**

::: handskrift
typ: flyttaupp
:::

::: textlosning
Vi "flyttar upp" potensen från nämnaren till täljaren. Samtidigt byter
exponenten tecken:

$$
\frac{5}{x} = \frac{5}{x^1} = 5x^{-1}
$$

Det fungerar eftersom $\dfrac{5}{x^1} = 5 \cdot \dfrac{1}{x^1}$ och
$\dfrac{1}{x^1} = x^{-1}$. Observera att exponenten bara hör till $x$, inte till 5.

**Svar:** $5x^{-1}$
:::
:::

## Upphöja bråk till −1

::: formel "Upphöja bråk till −1"
Att upphöja ett bråk till −1 är samma sak som att **invertera** bråket:

$$
\left(\frac{a}{b}\right)^{-1} = \frac{b}{a}
$$

Är exponenten ett annat negativt tal inverterar man bråket och byter tecken på
exponenten:

$$
\left(\frac{a}{b}\right)^{-n} = \left(\frac{b}{a}\right)^{n}
$$

Talen $a$ och $b$ får inte vara noll.

::: härledning "Bevis — Upphöja bråk till (−1) är samma sak som bråkets invers"
Enligt reglerna för negativa exponenter och division med bråk gäller

$$
\begin{aligned}
\left(\frac{a}{b}\right)^{-1}
&= \dfrac{1}{\left(\dfrac{a}{b}\right)^{1}}
= \dfrac{1}{\;\dfrac{a}{b}\rule{0pt}{1.7em}\;} \\[2.2em]
&= 1 \cdot \frac{b}{a}
= \frac{b}{a}
\end{aligned}
$$

Det ger också den andra formeln. Eftersom $-n = (-1) \cdot n$ är

$$
\begin{aligned}
\left(\frac{a}{b}\right)^{-n}
&= \left(\left(\frac{a}{b}\right)^{-1}\right)^{n} \\[1.2em]
&= \left(\frac{b}{a}\right)^{n}
\end{aligned}
$$

vilket skulle visas.
:::
:::

::: exempel "Exempel 5 — Bråk med negativa exponenter (Mellan)"
hjälpmedel: utan
**Beräkna<br>a)&nbsp;$\left(\dfrac{3}{4}\right)^{-1}$&emsp;&emsp;b)&nbsp;$\left(\dfrac{4}{5}\right)^{-2}$**

::: handskrift
typ: brakinvers
:::

::: textlosning
**a)** Att upphöja till −1 är samma sak som att invertera bråket:

$$
\left(\frac{3}{4}\right)^{-1} = \frac{4}{3}
$$

**Svar:** $\dfrac{4}{3}$

**b)** Invertera bråket och byt tecken på exponenten. Sedan är det en
vanlig potens:

$$
\begin{aligned}
\left(\frac{4}{5}\right)^{-2} &= \left(\frac{5}{4}\right)^{2} \\[1.2em]
&= \frac{5^2}{4^2} = \frac{25}{16}
\end{aligned}
$$

**Svar:** $\dfrac{25}{16}$
:::
:::

::: sammanfattning "Sammanfattning"

::: sampunkt "Exponenten noll"
- $a^0 = 1$ för alla $a \neq 0$.
- **Inte 0.** Det är ett vanligt misstag.
- Varför: $\dfrac{7^5}{7^5}$ är både $7^0$ och 1.
:::

::: sampunkt "Negativa exponenter"
- $a^{-n} = \dfrac{1}{a^n}$ för $a \neq 0$.
- Varför: $\dfrac{2^2}{2^5}$ är både $2^{-3}$ och
  $\dfrac{1}{2^3}$.
- Ett minustecken i exponenten gör **inte** talet negativt.
- Alla potenslagar gäller även här.
:::

::: sampunkt "Flytta mellan täljare och nämnare"
- När en potens flyttas mellan täljare och nämnare **byter exponenten
  tecken**.
- $\dfrac{1}{3^5} = 3^{-5}$ och
  $\dfrac{5}{x} = 5x^{-1}$.
:::

::: sampunkt "Bråk upphöjt till minus ett"
- $\left(\dfrac{a}{b}\right)^{-1} = \dfrac{b}{a}$, alltså **invertera**
  bråket.
- Annan negativ exponent: invertera och byt tecken på exponenten.
- $\left(\dfrac{4}{5}\right)^{-2}
  = \left(\dfrac{5}{4}\right)^{2} = \dfrac{25}{16}$.
:::
:::
