---
id: ma1c-1.8
title: Rationella exponenter
course: Matematik nivå 1c
chapter: Aritmetik
chapterNumber: 1
section: '1.8'
---

# Rationella exponenter

::: video
ankare: genomgang-film
titel: Genomgång: Rationella exponenter
youtube: D4Ij9s5tmrA
:::

Ett tal som kan skrivas som ett bråk av två heltal kallas rationellt. En
exponent som är ett bråk, till exempel $\dfrac{1}{2}$ eller $\dfrac{2}{3}$,
kallas därför **rationell exponent**.

En potens som $5^2$ betyder $5 \cdot 5$, men det går inte att multiplicera
25 med sig självt "en halv gång". Hur ska vi då tolka $25^{1/2}$? Svaret ges
av potenslagarna: bråket i exponenten betyder att vi drar en rot.

::: formel "Rationella exponenter"
$$
a^{1/n} = \sqrt[n]{a}
$$

$$
a^{m/n} = \left(\sqrt[n]{a}\right)^m
$$

**Nämnaren** $n$ talar om vilken rot vi drar. **Täljaren** $m$ talar om vad
vi sedan upphöjer till. Reglerna gäller när $a \geq 0$ och när $m$ och $n$ är
positiva heltal.

::: härledning "Undersökning — Tolkning av rationella exponenter"
Vi upphöjer $25^{1/2}$ och $\sqrt{25}$ till 2, var för sig, och jämför.

**Med potenslagarna:**

$$
\left(25^{1/2}\right)^2 = 25^{(1/2) \cdot 2} = 25^{2/2} = 25^1 = 25
$$

**Med rötter:**

$$
\left(\sqrt{25}\right)^2 = 5^2 = 25
$$

Båda blir 25 när de upphöjs till 2. Det finns bara ett positivt tal med den
egenskapen, så om potenslagarna ska gälla även för bråk måste
$25^{1/2} = \sqrt{25}$.

På motsvarande sätt gäller

$$
\left(27^{1/3}\right)^3 = 27^{3/3} = 27^1 = 27
$$

$$
\left(\sqrt[3]{27}\right)^3 = 3^3 = 3 \cdot 3 \cdot 3 = 27
$$

det vill säga $27^{1/3} = \sqrt[3]{27}$.

**Andra täljare än 1.** Exponenten $\dfrac{2}{3}$ är samma sak som
$\dfrac{1}{3} \cdot 2$, så potenslagen "potens av potens" ger

$$
27^{2/3} = \left(27^{1/3}\right)^2 = \left(\sqrt[3]{27}\right)^2
$$

Vi drar alltså först tredjeroten och upphöjer sedan till 2.
:::
:::

::: exempel "Exempel 1 — Beräkna utan räknare (Mellan)"
hjälpmedel: utan
**Beräkna utan räknare<br>a)&nbsp;$49^{1/2}$&emsp;&emsp;b)&nbsp;$5 \cdot 8^{1/3}$&emsp;&emsp;c)&nbsp;$27^{2/3}$**

::: handskrift
typ: rotberakna
:::

::: textlosning
**a)** Exponenten $\dfrac{1}{2}$ betyder kvadratroten:

$$
49^{1/2} = \sqrt{49} = 7
$$

**Svar:** 7

**b)** Exponenten $\dfrac{1}{3}$ betyder tredjeroten (kubikroten):

$$
5 \cdot 8^{1/3} = 5 \cdot \sqrt[3]{8} = 5 \cdot 2 = 10
$$

**Svar:** 10

**c)** Vi delar upp exponenten med potenslagen "potens av potens":

$$
27^{2/3} = \left(27^{1/3}\right)^2 = \left(\sqrt[3]{27}\right)^2 = 3^2 = 9
$$

**Svar:** 9
:::
:::

::: exempel "Exempel 2 — Förenkla med potenslagarna (Mellan)"
hjälpmedel: utan
**Förenkla $\dfrac{x^{7/2}}{x^3}$, där $x > 0$.**

::: handskrift
typ: rotforenkla
:::

::: textlosning
Vi använder potenslagen för division och räknar med exponenterna som med
vanliga bråk:

$$
\frac{x^{7/2}}{x^3} = x^{7/2 - 3} = x^{7/2 - 6/2} = x^{1/2} = \sqrt{x}
$$

**Svar:** $\sqrt{x}$
:::
:::

## Roten ur en produkt och roten ur en kvot

Står det en produkt under rottecknet kan vi dra roten ur varje faktor för
sig och sedan multiplicera. På samma sätt kan roten ur en kvot delas upp i
roten ur täljaren delat med roten ur nämnaren.

::: formel "Roten ur en produkt och roten ur en kvot"
$$
\sqrt{a \cdot b} = \sqrt{a} \cdot \sqrt{b}
$$

$$
\sqrt{\dfrac{a}{b}} = \dfrac{\sqrt{a}}{\sqrt{b}}
$$

Reglerna gäller när $a \geq 0$ och $b \geq 0$ (för kvoten $b > 0$). De
gäller också baklänges: $\sqrt{2} \cdot \sqrt{8} = \sqrt{2 \cdot 8}$.

::: härledning "Härledning — Med potenslagarna"
Kvadratroten är detsamma som exponenten $\dfrac{1}{2}$. Potenslagen
$(a \cdot b)^n = a^n \cdot b^n$ ger då

$$
\sqrt{a \cdot b} = (a \cdot b)^{1/2} = a^{1/2} \cdot b^{1/2} = \sqrt{a} \cdot \sqrt{b}
$$

och potenslagen $\left(\dfrac{a}{b}\right)^n = \dfrac{a^n}{b^n}$ ger på samma sätt

$$
\sqrt{\dfrac{a}{b}} = \left(\dfrac{a}{b}\right)^{1/2} = \dfrac{a^{1/2}}{b^{1/2}} = \dfrac{\sqrt{a}}{\sqrt{b}}
$$
:::
:::

::: härledning "OBS! Gäller inte vid addition och subtraktion"
Regeln gäller **bara** för en produkt eller en kvot under rottecknet. Vid
addition och subtraktion får vi inte dra roten ur termerna var för sig:

$$
\begin{aligned}
\sqrt{9 + 16} &= \sqrt{25} = 5 \\
\sqrt{9} + \sqrt{16} &= 3 + 4 = 7
\end{aligned}
$$

$$
\begin{aligned}
\sqrt{25 - 16} &= \sqrt{9} = 3 \\
\sqrt{25} - \sqrt{16} &= 5 - 4 = 1
\end{aligned}
$$

Svaren blir olika, så $\sqrt{9 + 16} \neq \sqrt{9} + \sqrt{16}$. Räkna först ut summan
eller differensen under rottecknet och dra roten ur först därefter.
:::

::: exempel "Exempel 3 — Roten ur en produkt och en kvot (Grund)"
hjälpmedel: utan
**Beräkna utan räknare<br>a)&nbsp;$\sqrt{4 \cdot 49}$&emsp;&emsp;b)&nbsp;$\sqrt{\dfrac{9}{25}}$&emsp;&emsp;c)&nbsp;$\sqrt{2} \cdot \sqrt{8}$**

::: handskrift
typ: rotprodukt
:::

::: textlosning
**a)** Roten ur en produkt är roten ur varje faktor för sig:

$$
\sqrt{4 \cdot 49} = \sqrt{4} \cdot \sqrt{49} = 2 \cdot 7 = 14
$$

**Svar:** 14

**b)** Roten ur en kvot är roten ur täljaren delat med roten ur nämnaren:

$$
\sqrt{\dfrac{9}{25}} = \dfrac{\sqrt{9}}{\sqrt{25}} = \dfrac{3}{5}
$$

**Svar:** $\dfrac{3}{5}$

**c)** Varken $\sqrt{2}$ eller $\sqrt{8}$ är ett heltal. Regeln gäller även
baklänges, så vi samlar allt under ett rottecken:

$$
\sqrt{2} \cdot \sqrt{8} = \sqrt{2 \cdot 8} = \sqrt{16} = 4
$$

**Svar:** 4
:::
:::

## Lyfta ut och lyfta in en faktor

Regeln för roten ur en produkt gör att vi kan förenkla en rot. Vi delar
upp talet under rottecknet i ett kvadrattal (4, 9, 16, 25, 36 …) gånger ett
annat tal, och drar sedan roten ur kvadrattalet för sig:

$$
\sqrt{45} = \sqrt{9 \cdot 5} = \sqrt{9} \cdot \sqrt{5} = 3\sqrt{5}
$$

Vi säger att vi **lyfter ut** faktorn 3 ur rottecknet. Det går också åt
andra hållet: en faktor framför roten **lyfts in** genom att den kvadreras,

$$
3\sqrt{5} = \sqrt{9} \cdot \sqrt{5} = \sqrt{9 \cdot 5} = \sqrt{45}
$$

::: formel "Lyfta ut och lyfta in en faktor"
$$
\sqrt{a^2 \cdot b} = a\sqrt{b}
$$

Regeln gäller när $a \geq 0$ och $b \geq 0$. Läs den från vänster till
höger när en faktor lyfts ut och från höger till vänster när den lyfts in.
:::

::: exempel "Exempel 4 — Lyfta ut och lyfta in (Mellan)"
hjälpmedel: utan
**a) Förenkla $\sqrt{12}$ genom att lyfta ut en faktor ur rottecknet.<br>b) Förenkla $\sqrt{72}$ så långt som möjligt.<br>c) Skriv $2\sqrt{7}$ som roten ur ett enda tal.**

::: handskrift
typ: rotlyft
:::

::: textlosning
**a)** Kvadrattalet 4 går jämnt upp i 12, eftersom $12 = 4 \cdot 3$:

$$
\sqrt{12} = \sqrt{4 \cdot 3} = \sqrt{4} \cdot \sqrt{3} = 2\sqrt{3}
$$

**Svar:** $2\sqrt{3}$

**b)** Flera kvadrattal går jämnt upp i 72. Vi väljer det största, 36,
eftersom $72 = 36 \cdot 2$:

$$
\sqrt{72} = \sqrt{36 \cdot 2} = \sqrt{36} \cdot \sqrt{2} = 6\sqrt{2}
$$

Börjar man i stället med 4 blir det $\sqrt{72} = 2\sqrt{18}$. Det är rätt, men
inte färdigt: 9 går jämnt upp i 18, så $2\sqrt{18} = 2 \cdot 3\sqrt{2} = 6\sqrt{2}$.

**Svar:** $6\sqrt{2}$

**c)** Faktorn 2 är roten ur 4, så den lyfts in som 4:

$$
2\sqrt{7} = \sqrt{4} \cdot \sqrt{7} = \sqrt{4 \cdot 7} = \sqrt{28}
$$

**Svar:** $\sqrt{28}$
:::
:::

::: sammanfattning "Sammanfattning"

::: sampunkt "Rationella exponenter"
- **Rationell exponent:** en exponent som är ett bråk.
- $a^{1/n} = \sqrt[n]{a}$
- $25^{1/2} = \sqrt{25} = 5$ och
  $27^{1/3} = \sqrt[3]{27} = 3$.
:::

::: sampunkt "Varför det stämmer"
- $\left(25^{1/2}\right)^{2} = 25^{1} = 25$ enligt potenslagarna.
- $\left(\sqrt{25}\right)^{2} = 5^2 = 25$.
- Alltså måste $25^{1/2}$ och $\sqrt{25}$ vara samma tal.
:::

::: sampunkt "Allmän form"
- $a^{m/n} = \left(\sqrt[n]{a}\right)^{m}$
- **Nämnaren** är roten vi drar, **täljaren** är det vi upphöjer till.
- $27^{2/3} = \left(\sqrt[3]{27}\right)^{2} = 3^2 = 9$.
:::

::: sampunkt "Rötter ur produkt och kvot"
- $\sqrt{a \cdot b} = \sqrt{a} \cdot \sqrt{b}$ och $\sqrt{\dfrac{a}{b}} = \dfrac{\sqrt{a}}{\sqrt{b}}$.
- $\sqrt{4 \cdot 49} = 2 \cdot 7 = 14$.
- **Inte** vid $+$ och $-$: $\sqrt{9 + 16} = 5$, men $\sqrt{9} + \sqrt{16} = 7$.
:::

::: sampunkt "Lyfta ut och lyfta in"
- Lyfta ut: dela upp i ett kvadrattal gånger ett annat tal.
- $\sqrt{45} = \sqrt{9} \cdot \sqrt{5} = 3\sqrt{5}$.
- Lyfta in: kvadrera faktorn. $2\sqrt{7} = \sqrt{4 \cdot 7} = \sqrt{28}$.
:::

::: sampunkt "Potenslagarna gäller"
- Alla potenslagar gäller även när exponenterna är bråk.
- Gemensam nämnare behövs när exponenterna adderas eller subtraheras.
- $\dfrac{7}{2} - 3 = \dfrac{1}{2}$, så $\dfrac{x^{7/2}}{x^{3}} = x^{1/2} = \sqrt{x}$.
:::
:::
