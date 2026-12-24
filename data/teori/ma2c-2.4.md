---
id: ma2c-2.4
title: '*pq*-formeln'
course: Matematik nivå 2c
chapter: Algebra och andragradsekvationer
chapterNumber: 2
section: '2.4'
---

# *pq*-formeln

Ekvationen $x^2 - 4x - 12 = 0$ innehåller både en $x^2$-term, en $x$-term
och en konstantterm. Den går inte att lösa genom att dra roten ur båda
led, eftersom $x$-termen är i vägen. Nollproduktmetoden fungerar inte
heller direkt, eftersom vi inte kan bryta ut $x$ ur konstanttermen
$-12$. En sådan ekvation kallas **fullständig andragradsekvation**, och
den löser vi med ***pq*-formeln**.

::: formel "*pq*-formeln"
Ekvationen

$$
x^2 + px + q = 0
$$

har lösningarna

$$
x = -\frac{p}{2} \pm \sqrt{\left(\frac{p}{2}\right)^2 - q}
$$

::: härledning "Härledning — *pq*-formeln"
Vi utgår från ekvationen

$$
x^2 + px + q = 0
$$

Vi subtraherar $q$ från båda led, så att bara termerna med $x$ står kvar i
vänsterledet:

$$
x^2 + px + q - q = 0 - q
$$

$$
x^2 + px = -q
$$

Vi vill skriva vänsterledet som en kvadrat med första kvadreringsregeln.
Den säger att

$$
\left(x + \frac{p}{2}\right)^2 = x^2 + 2 \cdot x \cdot \frac{p}{2} + \left(\frac{p}{2}\right)^2 = x^2 + px + \left(\frac{p}{2}\right)^2
$$

Det som fattas i vårt vänsterled är alltså $\left(\dfrac{p}{2}\right)^2$.
Vi adderar det till båda led:

$$
x^2 + px + \left(\frac{p}{2}\right)^2 = \left(\frac{p}{2}\right)^2 - q
$$

$$
\left(x + \frac{p}{2}\right)^2 = \left(\frac{p}{2}\right)^2 - q
$$

Vi drar roten ur båda led:

$$
x + \frac{p}{2} = \pm\sqrt{\left(\frac{p}{2}\right)^2 - q}
$$

Till sist subtraherar vi $\dfrac{p}{2}$ från båda led:

$$
x = -\frac{p}{2} \pm \sqrt{\left(\frac{p}{2}\right)^2 - q}
$$

Därmed är *pq*-formeln härledd. Att göra ett uttryck till en kvadrat på
det här sättet kallas **kvadratkomplettering**.
:::
:::

::: tips "Så använder du *pq*-formeln"
1. **Skriv ekvationen på rätt form.** Ena ledet ska vara 0, och
   koefficienten framför $x^2$ ska vara 1. Är den något annat dividerar du
   båda led med den.
2. **Läs av $p$ och $q$ med tecken.** $p$ är koefficienten framför $x$ och
   $q$ är konstanttermen.
3. **Sätt in i formeln** och räkna ut talet under rottecknet.
4. **Räkna ut båda lösningarna**, en med minus och en med plus.
:::

Med lite vana går det att skriva insättningen direkt, utan att först
skriva upp $p$ och $q$. För $x^2 - 4x - 12 = 0$ tänker vi så här:

- Före $\pm$ står **halva koefficienten framför $x$ med ombytt tecken**.
  Hälften av $-4$ är $-2$, så där skriver vi $2$.
- Under rottecknet står **samma tal i kvadrat**, $2^2$, följt av
  **konstanttermen med ombytt tecken**. Här blir $-12$ till $+12$.

$$
x = 2 \pm \sqrt{2^2 + 12} = 2 \pm \sqrt{16} = 2 \pm 4
$$

Lösningarna är $x_1 = 2 - 4 = -2$ och $x_2 = 2 + 4 = 6$.

::: exempel "Exempel 1 — Lös med *pq*-formeln (Grund)"
hjälpmedel: utan
**Lös ekvationerna<br>a)&nbsp;$x^2 + 6x - 7 = 0$&emsp;&emsp;b)&nbsp;$3x^2 - 15x + 18 = 0$&emsp;&emsp;c)&nbsp;$x^2 = 39 - 10x$**

::: handskrift
typ: pqformeln2c
:::

::: textlosning
**a)** Ekvationen står redan på formen $x^2 + px + q = 0$, med $p = 6$ och
$q = -7$. Insättning i *pq*-formeln ger

$$
x = -\frac{6}{2} \pm \sqrt{\left(\frac{6}{2}\right)^2 - (-7)}
$$

$$
x = -3 \pm \sqrt{9 + 7}
$$

$$
x = -3 \pm \sqrt{16}
$$

$$
x = -3 \pm 4
$$

Minustecknet ger den ena lösningen och plustecknet den andra:

$$
x_1 = -3 - 4 = -7
$$

$$
x_2 = -3 + 4 = 1
$$

Vi kontrollerar lösningarna i vänsterledet, som ska bli 0:

$$
(-7)^2 + 6 \cdot (-7) - 7 = 49 - 42 - 7 = 0
$$

$$
1^2 + 6 \cdot 1 - 7 = 1 + 6 - 7 = 0
$$

Båda stämmer.

**Svar:** $x_1 = -7$ och $x_2 = 1$

**b)** *pq*-formeln kräver att koefficienten framför $x^2$ är 1. Här är den
3, så vi dividerar först båda led med 3:

$$
\frac{3x^2 - 15x + 18}{3} = \frac{0}{3}
$$

$$
x^2 - 5x + 6 = 0
$$

Nu är $p = -5$ och $q = 6$. Halva $p$ med ombytt tecken är
$\dfrac{5}{2}$, och *pq*-formeln ger

$$
x = \frac{5}{2} \pm \sqrt{\left(\frac{5}{2}\right)^2 - 6}
$$

$$
x = \frac{5}{2} \pm \sqrt{\frac{25}{4} - \frac{24}{4}}
$$

$$
x = \frac{5}{2} \pm \sqrt{\frac{1}{4}}
$$

$$
x = \frac{5}{2} \pm \frac{1}{2}
$$

Detta ger lösningarna

$$
x_1 = \frac{5}{2} - \frac{1}{2} = \frac{4}{2} = 2
$$

$$
x_2 = \frac{5}{2} + \frac{1}{2} = \frac{6}{2} = 3
$$

**Svar:** $x_1 = 2$ och $x_2 = 3$

**c)** Här är högerledet inte 0. Vi adderar $10x$ till båda led och
subtraherar sedan 39 från båda led:

$$
x^2 + 10x = 39 - 10x + 10x
$$

$$
x^2 + 10x = 39
$$

$$
x^2 + 10x - 39 = 39 - 39
$$

$$
x^2 + 10x - 39 = 0
$$

Nu är $p = 10$ och $q = -39$, och *pq*-formeln ger

$$
x = -5 \pm \sqrt{5^2 + 39}
$$

$$
x = -5 \pm \sqrt{64}
$$

$$
x = -5 \pm 8
$$

Detta ger lösningarna

$$
x_1 = -5 - 8 = -13
$$

$$
x_2 = -5 + 8 = 3
$$

**Svar:** $x_1 = -13$ och $x_2 = 3$
:::
:::

::: sammanfattning "Sammanfattning"

::: sampunkt "När formeln används"
- För **fullständiga** andragradsekvationer, alltså med både $x^2$-term,
  $x$-term och konstantterm.
:::

::: sampunkt "*pq*-formeln"
- $x^2 + px + q = 0$ har lösningarna

$$
x = -\frac{p}{2} \pm \sqrt{\left(\frac{p}{2}\right)^2 - q}
$$
:::

::: sampunkt "Två krav på ekvationen"
- Ena ledet är **0**.
- Koefficienten framför $x^2$ är **1**. Är den något annat dividerar du
  båda led med den.
:::

::: sampunkt "Formeln med ord"
- Halva koefficienten framför $x$ med **ombytt tecken**.
- Plus minus roten ur **samma tal i kvadrat**, följt av konstanttermen
  med **ombytt tecken**.
:::

::: sampunkt "Vanliga fällor"
- $p$ och $q$ tas **med tecken**. Om $q = -7$ står det $-(-7) = +7$ under
  rottecknet.
- $\pm$ ger **två** lösningar. Glöm inte den ena.
:::

::: sampunkt "Kontrollera svaret"
- Sätt in lösningarna i den **ursprungliga** ekvationen. Båda leden ska
  bli lika.
:::
:::
