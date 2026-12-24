---
id: ma2c-5.4
title: Logaritmlagarna
course: Matematik nivå 2c
chapter: Logaritmer
chapterNumber: 5
section: '5.4'
---

# Logaritmlagarna

En räknare ger $\lg 2 \approx 0{,}301$, $\lg 3 \approx 0{,}477$ och
$\lg 6 \approx 0{,}778$. Lägg märke till att

$$
0{,}301 + 0{,}477 = 0{,}778
$$

När vi multiplicerar talen, $2 \cdot 3 = 6$, adderas alltså deras
logaritmer. Det är ingen slump. En tiologaritm är en exponent till basen
10, och när potenser med samma bas multipliceras adderas exponenterna.
Därför har varje potenslag en motsvarande räkneregel för logaritmer.
Reglerna kallas **logaritmlagarna**.

::: formel "Logaritmlagarna"
Första logaritmlagen:

$$
\lg x + \lg y = \lg xy
$$

Andra logaritmlagen:

$$
\lg x - \lg y = \lg \frac{x}{y}
$$

Tredje logaritmlagen:

$$
\lg x^p = p \cdot \lg x
$$

Lagarna gäller när $x > 0$ och $y > 0$. Med $\lg xy$ menas $\lg(x \cdot y)$.

::: härledning "Bevis — Första logaritmlagen"
Vi skriver produkten $x \cdot y$ som en tiopotens på två sätt.

På det första sättet skriver vi varje faktor som en tiopotens och adderar
sedan exponenterna:

$$
x \cdot y = 10^{\lg x} \cdot 10^{\lg y} = 10^{\lg x + \lg y}
$$

På det andra sättet skriver vi hela produkten som en tiopotens:

$$
x \cdot y = 10^{\lg xy}
$$

Båda uttrycken är lika med $x \cdot y$, så de är lika med varandra:

$$
10^{\lg x + \lg y} = 10^{\lg xy}
$$

Baserna är lika, så exponenterna måste vara lika:

$$
\lg x + \lg y = \lg xy
$$

Därmed är första logaritmlagen bevisad.
:::

::: härledning "Bevis — Andra logaritmlagen"
Vi skriver kvoten $\dfrac{x}{y}$ som en tiopotens på två sätt.

På det första sättet skriver vi täljaren och nämnaren som tiopotenser och
subtraherar sedan exponenterna:

$$
\frac{x}{y} = \frac{10^{\lg x}}{10^{\lg y}} = 10^{\lg x - \lg y}
$$

På det andra sättet skriver vi hela kvoten som en tiopotens:

$$
\frac{x}{y} = 10^{\lg \frac{x}{y}}
$$

Båda uttrycken är lika med $\dfrac{x}{y}$, så de är lika med varandra:

$$
10^{\lg x - \lg y} = 10^{\lg \frac{x}{y}}
$$

Baserna är lika, så exponenterna måste vara lika:

$$
\lg x - \lg y = \lg \frac{x}{y}
$$

Därmed är andra logaritmlagen bevisad.
:::

::: härledning "Bevis — Tredje logaritmlagen"
Vi skriver potensen $x^p$ som en tiopotens på två sätt.

På det första sättet skriver vi basen $x$ som en tiopotens och
multiplicerar sedan exponenterna:

$$
x^p = \left(10^{\lg x}\right)^p = 10^{p \cdot \lg x}
$$

På det andra sättet skriver vi hela potensen som en tiopotens:

$$
x^p = 10^{\lg x^p}
$$

Båda uttrycken är lika med $x^p$, så de är lika med varandra:

$$
10^{\lg x^p} = 10^{p \cdot \lg x}
$$

Baserna är lika, så exponenterna måste vara lika:

$$
\lg x^p = p \cdot \lg x
$$

Därmed är tredje logaritmlagen bevisad.
:::
:::

Lagarna handlar om produkter, kvoter och potenser. Det finns ingen lag för
logaritmen av en summa: $\lg(x + y)$ är **inte** lika med $\lg x + \lg y$.
Pröva med $x = y = 1$. Då är $\lg 1 + \lg 1 = 0 + 0 = 0$, men
$\lg(1 + 1) = \lg 2 \approx 0{,}301$.

::: exempel "Exempel 1 — Beräkna utan räknare (Grund)"
hjälpmedel: utan
**Beräkna utan räknare<br>a)&nbsp;$\lg 25 + \lg 4$&emsp;&emsp;b)&nbsp;$\lg 3\,000 - \lg 3$**

::: handskrift
typ: logaritmlagar
:::

::: textlosning
**a)** Varken $\lg 25$ eller $\lg 4$ går att räkna ut i huvudet, men en
summa av logaritmer är logaritmen av produkten. Första logaritmlagen,
$\lg x + \lg y = \lg xy$, ger

$$
\lg 25 + \lg 4 = \lg(25 \cdot 4) = \lg 100 = 2
$$

eftersom $10^2 = 100$.

**Svar:** 2

**b)** En differens av logaritmer är logaritmen av kvoten. Andra
logaritmlagen, $\lg x - \lg y = \lg \dfrac{x}{y}$, ger

$$
\lg 3\,000 - \lg 3 = \lg \frac{3\,000}{3} = \lg 1\,000 = 3
$$

eftersom $10^3 = 1\,000$.

**Svar:** 3
:::
:::

I förra avsnittet löste vi exponentialekvationer genom att skriva båda led
med basen 10. Den tredje logaritmlagen, $\lg x^p = p \cdot \lg x$, ger en
kortare väg, eftersom den flyttar ner exponenten som en faktor.

::: tips "Så löser du en exponentialekvation med tredje logaritmlagen"
1. **Lös ut potensen**, så att den står ensam i ena ledet.
2. **Logaritmera båda led.** Skriv lg framför båda leden.
3. **Flytta ner exponenten** som en faktor med tredje logaritmlagen.
4. **Lös ekvationen** som vanligt.
:::

::: exempel "Exempel 2 — Lös med tredje logaritmlagen (Avancerad)"
hjälpmedel: räknare
**Lös ekvationerna med tredje logaritmlagen. Svara exakt och med två decimaler.<br>a)&nbsp;$5^x = 136$&emsp;&emsp;b)&nbsp;$4 \cdot 5^x = 3 \cdot 2^x$**

::: handskrift
typ: tredjelogaritmlagen
:::

::: textlosning
**a)** Potensen står redan ensam. Vi logaritmerar båda led:

$$
\lg 5^x = \lg 136
$$

Tredje logaritmlagen flyttar ner exponenten som en faktor:

$$
x \cdot \lg 5 = \lg 136
$$

Vi dividerar båda led med $\lg 5$:

$$
\frac{x \cdot \lg 5}{\lg 5} = \frac{\lg 136}{\lg 5}
$$

$$
x = \frac{\lg 136}{\lg 5} \approx 3{,}05
$$

Svaret är rimligt, eftersom $5^3 = 125$ är lite mindre än 136.

**Svar:** $x = \dfrac{\lg 136}{\lg 5} \approx 3{,}05$

**b)** Här står $x$ i två potenser. De har samma exponent, så vi kan samla
dem till en enda potens. Vi dividerar båda led med $4 \cdot 2^x$, som aldrig
är 0:

$$
\frac{4 \cdot 5^x}{4 \cdot 2^x} = \frac{3 \cdot 2^x}{4 \cdot 2^x}
$$

Vi förkortar med 4 i vänsterledet och med $2^x$ i högerledet:

$$
\frac{5^x}{2^x} = \frac{3}{4}
$$

Potenslagen $\dfrac{a^x}{b^x} = \left(\dfrac{a}{b}\right)^x$ ger

$$
\left(\frac{5}{2}\right)^x = \frac{3}{4}
$$

$$
2{,}5^x = 0{,}75
$$

Nu står en enda potens i vänsterledet, och vi logaritmerar båda led:

$$
\lg 2{,}5^x = \lg 0{,}75
$$

Tredje logaritmlagen flyttar ner exponenten:

$$
x \cdot \lg 2{,}5 = \lg 0{,}75
$$

Vi dividerar båda led med $\lg 2{,}5$:

$$
\frac{x \cdot \lg 2{,}5}{\lg 2{,}5} = \frac{\lg 0{,}75}{\lg 2{,}5}
$$

$$
x = \frac{\lg 0{,}75}{\lg 2{,}5} \approx -0{,}31
$$

Ett negativt svar är rimligt. $2{,}5^0 = 1$ är större än 0,75, så
exponenten måste vara mindre än 0.

**Svar:** $x = \dfrac{\lg 0{,}75}{\lg 2{,}5} \approx -0{,}31$
:::
:::

Med logaritmlagarna kan vi också lösa logaritmekvationer som innehåller
flera logaritmer. Målet är en enda logaritm i varje led. Två positiva tal
med samma tiologaritm är nämligen lika stora, så ur $\lg A = \lg B$ följer
att $A = B$.

::: tips "Så löser du en ekvation med flera logaritmer"
1. **Skriv varje led som en enda logaritm** med logaritmlagarna.
2. **Sätt det som står inuti logaritmerna lika.** Står det bara ett tal i
   ena ledet skriver du i stället om till potensform.
3. **Lös ekvationen** som vanligt.
4. **Pröva lösningarna** i den ursprungliga ekvationen. Det som står inuti
   varje logaritm måste vara positivt.
:::

::: exempel "Exempel 3 — Flera logaritmer (Mellan)"
hjälpmedel: utan
**Lös ekvationen $2 \lg 5 + \lg 4 = \lg 2x$.**

::: handskrift
typ: fleralogtermer
:::

::: textlosning
Vi vill skriva vänsterledet som en enda logaritm. Tvåan framför $\lg 5$ är
i vägen, så vi flyttar först upp den som exponent med tredje
logaritmlagen, $p \cdot \lg x = \lg x^p$:

$$
\lg 5^2 + \lg 4 = \lg 2x
$$

$$
\lg 25 + \lg 4 = \lg 2x
$$

Första logaritmlagen, $\lg x + \lg y = \lg xy$, ger

$$
\lg(25 \cdot 4) = \lg 2x
$$

$$
\lg 100 = \lg 2x
$$

Nu står en enda logaritm i varje led, så talen inuti måste vara lika:

$$
100 = 2x
$$

Vi dividerar båda led med 2:

$$
\frac{100}{2} = \frac{2x}{2}
$$

$$
50 = x
$$

Kontroll: för $x = 50$ är $2x = 100$, som är positivt, och båda leden är
$\lg 100 = 2$.

**Svar:** $x = 50$
:::
:::

När vi slår ihop logaritmer kan det dyka upp en lösning som inte hör till
den ursprungliga ekvationen, en **falsk rot**. Orsaken är att
$\lg x + \lg y$ kräver att både $x$ och $y$ är positiva, medan $\lg xy$ bara
kräver att produkten är det. Produkten av två negativa tal är också
positiv. Därför måste vi pröva lösningarna.

::: exempel "Exempel 4 — Pröva lösningarna (Mellan)"
hjälpmedel: utan
**Lös ekvationen $\lg x + \lg(x + 3) = 1$.**

::: handskrift
typ: logfalskrot
:::

::: textlosning
Vi slår ihop vänsterledet till en enda logaritm med första logaritmlagen,
$\lg x + \lg y = \lg xy$:

$$
\lg\left(x(x + 3)\right) = 1
$$

I högerledet står bara ett tal, så vi skriver om till potensform. Det som
står inuti logaritmen är lika med 10 upphöjt till högerledet:

$$
x(x + 3) = 10^1
$$

$$
x^2 + 3x = 10
$$

Vi subtraherar 10 från båda led:

$$
x^2 + 3x - 10 = 0
$$

*pq*-formeln med $p = 3$ och $q = -10$ ger

$$
x = -1{,}5 \pm \sqrt{1{,}5^2 + 10}
$$

$$
x = -1{,}5 \pm \sqrt{12{,}25}
$$

$$
x = -1{,}5 \pm 3{,}5
$$

$$
x_1 = -1{,}5 - 3{,}5 = -5
$$

$$
x_2 = -1{,}5 + 3{,}5 = 2
$$

Vi prövar lösningarna i den ursprungliga ekvationen,
$\lg x + \lg(x + 3) = 1$.

För $x = -5$ skulle vänsterledet bli $\lg(-5) + \lg(-2)$, men negativa tal
har ingen logaritm. Lösningen $x = -5$ är alltså en falsk rot.

För $x = 2$ blir vänsterledet $\lg 2 + \lg 5 = \lg 10 = 1$, vilket stämmer.

**Svar:** $x = 2$
:::
:::

::: sammanfattning "Sammanfattning"

::: sampunkt "Logaritmlagarna"
- Första: $\lg x + \lg y = \lg xy$
- Andra: $\lg x - \lg y = \lg \dfrac{x}{y}$
- Tredje: $\lg x^p = p \cdot \lg x$
- Lagarna gäller när $x > 0$ och $y > 0$.
:::

::: sampunkt "Varför de gäller"
- En logaritm är en exponent, så lagarna följer av potenslagarna.
- När potenser med basen 10 multipliceras adderas exponenterna, alltså logaritmerna: $\lg x + \lg y = \lg xy$.
- Det finns ingen lag för $\lg(x + y)$.
:::

::: sampunkt "Exponentialekvation"
1. Lös ut potensen.
2. Logaritmera båda led.
3. Flytta ner exponenten.
- $5^x = 136$ ger $x \cdot \lg 5 = \lg 136$, alltså $x = \dfrac{\lg 136}{\lg 5} \approx 3{,}05$.
:::

::: sampunkt "Flera logaritmer"
1. Skriv varje led som en enda logaritm.
2. Sätt det som står inuti lika: $\lg 100 = \lg 2x$ ger $100 = 2x$.
3. Pröva lösningarna. Det som står inuti varje logaritm måste vara positivt, annars är lösningen en **falsk rot**.
:::

:::
