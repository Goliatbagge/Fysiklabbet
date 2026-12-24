---
id: ma2c-5.6
title: Logaritmer med andra baser
course: Matematik nivå 2c
chapter: Logaritmer
chapterNumber: 5
section: '5.6'
---

# Logaritmer med andra baser

Tiologaritmen svarar på en fråga om basen 10. $\lg 16$ är det tal som 10 ska
upphöjas till för att det ska bli 16. Samma fråga kan vi ställa för andra
baser. Vad ska 2 upphöjas till för att det ska bli 16? Svaret är 4, eftersom
$2^4 = 16$.

Det talet kallas **2-logaritmen för 16** och skrivs $\log_2 16$. Basen står
nedsänkt efter log.

::: figur
<svg viewBox="8 0 164 154" width="164" height="154" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="Två rader som säger samma sak. Överst 2 upphöjt till 4 är lika med 16, där 2 är basen, 4 är exponenten och 16 är talet. Under står 2-logaritmen för 16 är lika med 4, med samma tre delar utpekade."><text x="62" y="50" font-size="20" fill="#2f6db3" text-anchor="middle">2</text><text x="74" y="41" font-size="14" fill="#c0392b" text-anchor="middle">4</text><text x="97" y="50" font-size="19" fill="#1f2530" text-anchor="middle">=</text><text x="127" y="50" font-size="20" fill="#1f2530" text-anchor="middle">16</text><text x="38" y="74" font-size="13" fill="#2f6db3" text-anchor="middle">bas</text><line x1="47" y1="63" x2="57" y2="55" stroke="#2f6db3" stroke-width="1.4"/><text x="86" y="13" font-size="13" fill="#c0392b" text-anchor="middle">exponent</text><line x1="80" y1="18" x2="76" y2="27" stroke="#c0392b" stroke-width="1.4"/><text x="127" y="74" font-size="13" fill="#1f2530" text-anchor="middle">tal</text><line x1="127" y1="62" x2="127" y2="55" stroke="#1f2530" stroke-width="1.4"/><text x="38" y="120" font-size="20" fill="#1f2530" text-anchor="middle">log</text><text x="59" y="125" font-size="14" fill="#2f6db3" text-anchor="middle">2</text><text x="79" y="120" font-size="20" fill="#1f2530" text-anchor="middle">16</text><text x="105" y="120" font-size="19" fill="#1f2530" text-anchor="middle">=</text><text x="127" y="120" font-size="20" fill="#c0392b" text-anchor="middle">4</text><text x="49" y="149" font-size="13" fill="#2f6db3" text-anchor="middle">bas</text><line x1="54" y1="137" x2="58" y2="129" stroke="#2f6db3" stroke-width="1.4"/><text x="82" y="149" font-size="13" fill="#1f2530" text-anchor="middle">tal</text><line x1="81" y1="137" x2="80" y2="125" stroke="#1f2530" stroke-width="1.4"/><text x="134" y="149" font-size="13" fill="#c0392b" text-anchor="middle">exponent</text><line x1="131" y1="137" x2="128" y2="125" stroke="#c0392b" stroke-width="1.4"/></svg>

En logaritm är en exponent. De två raderna säger samma sak på två olika sätt.
:::

::: formel "Logaritm med basen $a$"
$$
a^x = b \iff x = \log_a b
$$

- *a* = basen, ett positivt tal som inte är 1
- *b* = talet, som måste vara positivt

$\log_a b$ är det tal som $a$ ska upphöjas till för att det ska bli $b$.
:::

Basen kan inte vara 1, eftersom $1^x$ alltid är 1. Talet $b$ måste vara
positivt, eftersom en potens med positiv bas alltid är positiv.

Tiologaritmen $\lg b$ är samma sak som $\log_{10} b$. Den används så ofta att
den har fått ett eget, kortare skrivsätt.

::: exempel "Exempel 1 — Bestäm utan räknare (Grund)"
hjälpmedel: utan
**Bestäm utan räknare<br>a)&nbsp;$\log_2 16$&emsp;&emsp;b)&nbsp;$\log_3 \dfrac{1}{9}$&emsp;&emsp;c)&nbsp;$\log_{25} 5$**

::: handskrift
typ: logannanbas
:::

::: textlosning
**a)** Vad ska 2 upphöjas till för att det ska bli 16? Vi räknar upp potenserna
av 2: 2, 4, 8, 16. Det är den fjärde potensen:

$$
2^4 = 16
$$

$$
\log_2 16 = 4
$$

**Svar:** 4

**b)** Vad ska 3 upphöjas till för att det ska bli $\dfrac{1}{9}$? Vi skriver
talet som en potens med basen 3:

$$
\frac{1}{9} = \frac{1}{3^2} = 3^{-2}
$$

$$
\log_3 \frac{1}{9} = -2
$$

**Svar:** $-2$

**c)** Vad ska 25 upphöjas till för att det ska bli 5? Kvadratroten ur 25 är 5,
och en kvadratrot är detsamma som exponenten $\dfrac{1}{2}$:

$$
5 = \sqrt{25} = 25^{\frac{1}{2}}
$$

$$
\log_{25} 5 = \frac{1}{2}
$$

**Svar:** $\dfrac{1}{2}$
:::
:::

För tiologaritmen gäller $10^{\lg b} = b$. Motsvarande gäller för varje bas,
och det följer direkt av definitionen: $\log_a b$ är ju det tal som $a$ ska
upphöjas till för att det ska bli $b$.

::: formel "Grundsambandet"
$$
a^{\log_a b} = b
$$
:::

Till exempel är $7^{\log_7 3} = 3$. Basen i potensen och basen i logaritmen
måste vara samma tal.

::: exempel "Exempel 2 — Använd grundsambandet (Mellan)"
hjälpmedel: utan
**a) Skriv talet 24 som en potens med basen 3.<br>b) Beräkna $2^{3 + \log_2 5}$ utan räknare.**

::: handskrift
typ: skrivpotens
:::

::: textlosning
**a)** Vi söker det tal som 3 ska upphöjas till för att det ska bli 24. Det
talet är $\log_3 24$ enligt definitionen:

$$
24 = 3^{\log_3 24}
$$

**Svar:** $3^{\log_3 24}$

**b)** Exponenten är en summa. Potenslagen $a^{m + n} = a^m \cdot a^n$ delar upp
potensen i en produkt:

$$
2^{3 + \log_2 5} = 2^3 \cdot 2^{\log_2 5}
$$

Grundsambandet, $a^{\log_a b} = b$, ger $2^{\log_2 5} = 5$:

$$
2^3 \cdot 2^{\log_2 5} = 8 \cdot 5 = 40
$$

**Svar:** 40
:::
:::

## Räkna ut ett närmevärde

Med definitionen kan vi skriva lösningen till en exponentialekvation direkt.
Ekvationen $3^x = 25$ har den exakta lösningen $x = \log_3 25$. Alla räknare
har inte en knapp för andra baser än 10, men det går alltid att räkna ut
värdet med tiologaritmer.

::: formel "Byte till tiologaritmer"
$$
\log_a b = \frac{\lg b}{\lg a}
$$

::: härledning "Bevis — Byte till tiologaritmer"
Vi kallar logaritmen för $x$:

$$
x = \log_a b
$$

Enligt definitionen är då

$$
a^x = b
$$

Vi logaritmerar båda led med tiologaritmen:

$$
\lg a^x = \lg b
$$

Tredje logaritmlagen flyttar ner exponenten:

$$
x \cdot \lg a = \lg b
$$

Basen $a$ är inte 1, så $\lg a$ är inte 0. Vi kan därför dividera båda led med
$\lg a$:

$$
x = \frac{\lg b}{\lg a}
$$

Eftersom $x = \log_a b$ är sambandet bevisat.
:::
:::

::: exempel "Exempel 3 — Exakt svar och närmevärde (Mellan)"
hjälpmedel: räknare
**Lös ekvationerna. Svara exakt med en logaritm och ange sedan ett närmevärde med två decimaler.<br>a)&nbsp;$3^x = 25$&emsp;&emsp;b)&nbsp;$2 \cdot 7^x = 90$**

::: handskrift
typ: generelllogaritm
:::

::: textlosning
**a)** Basen är 3 och talet är 25, så definitionen ger den exakta lösningen
direkt:

$$
x = \log_3 25
$$

Närmevärdet räknar vi ut med tiologaritmer:

$$
\log_3 25 = \frac{\lg 25}{\lg 3} = 2{,}929\ldots \approx 2{,}93
$$

Det är rimligt, eftersom $3^3 = 27$ är lite mer än 25.

**Svar:** $x = \log_3 25 \approx 2{,}93$

**b)** Potensen måste stå ensam innan vi använder definitionen. Vi dividerar
båda led med 2:

$$
\frac{2 \cdot 7^x}{\boldsymbol{2}} = \frac{90}{\boldsymbol{2}}
$$

$$
7^x = 45
$$

Nu är basen 7 och talet 45:

$$
x = \log_7 45
$$

$$
\log_7 45 = \frac{\lg 45}{\lg 7} = 1{,}956\ldots \approx 1{,}96
$$

Det är rimligt, eftersom $7^2 = 49$ är lite mer än 45.

**Svar:** $x = \log_7 45 \approx 1{,}96$
:::
:::

## Logaritmlagarna gäller för alla baser

Logaritmlagarna bygger på potenslagarna, och de gäller vilken bas potensen än
har. Därför gäller samma lagar för alla logaritmer, så länge **basen är
densamma** i alla termer.

::: formel "Logaritmlagarna med basen $a$"
$$
\log_a x + \log_a y = \log_a xy
$$

$$
\log_a x - \log_a y = \log_a \frac{x}{y}
$$

$$
\log_a x^p = p \cdot \log_a x
$$

Lagarna gäller när $x > 0$ och $y > 0$.
:::

::: exempel "Exempel 4 — Logaritmekvationer (Mellan)"
hjälpmedel: utan
**Lös ekvationerna.<br>a)&nbsp;$\log_5 (x + 3) = 2$&emsp;&emsp;b)&nbsp;$\log_4 x + \log_4 2 = 3$**

::: handskrift
typ: logekvbas
:::

::: textlosning
**a)** Vi skriver om ekvationen till potensform. Det som står inuti logaritmen
är lika med basen 5 upphöjt till högerledet:

$$
x + 3 = 5^2
$$

$$
x + 3 = 25
$$

Vi subtraherar 3 från båda led:

$$
x + 3 \boldsymbol{{}- 3} = 25 \boldsymbol{{}- 3}
$$

$$
x = 22
$$

Kontroll: $\log_5 (22 + 3) = \log_5 25 = 2$, vilket stämmer.

**Svar:** $x = 22$

**b)** Båda logaritmerna har basen 4. Första logaritmlagen,
$\log_a x + \log_a y = \log_a xy$, slår ihop dem till en enda logaritm:

$$
\log_4 2x = 3
$$

Vi skriver om till potensform med basen 4:

$$
2x = 4^3
$$

$$
2x = 64
$$

Vi dividerar båda led med 2:

$$
\frac{2x}{\boldsymbol{2}} = \frac{64}{\boldsymbol{2}}
$$

$$
x = 32
$$

Kontroll: $\log_4 32 + \log_4 2 = \log_4 64$. Det är lika med 3, eftersom
$4^3 = 64$.

**Svar:** $x = 32$
:::
:::

::: sammanfattning "Sammanfattning"

::: sampunkt "Logaritm med basen $a$"
- $a^x = b$ betyder samma sak som $x = \log_a b$.
- $\log_a b$ är det tal som $a$ ska upphöjas till för att det ska bli $b$.
- $\log_2 16 = 4$ eftersom $2^4 = 16$.
- $\lg b$ är samma sak som $\log_{10} b$.
:::

::: sampunkt "Grundsambandet"
- $a^{\log_a b} = b$, till exempel $7^{\log_7 3} = 3$.
- Varje positivt tal kan skrivas som en potens med vald bas: $24 = 3^{\log_3 24}$.
:::

::: sampunkt "Exakt svar och närmevärde"
- $3^x = 25$ har den exakta lösningen $x = \log_3 25$.
- Närmevärdet fås med tiologaritmer: $\log_a b = \dfrac{\lg b}{\lg a}$.
- $\log_3 25 = \dfrac{\lg 25}{\lg 3} \approx 2{,}93$
:::

::: sampunkt "Lagar och ekvationer"
- Logaritmlagarna gäller när **alla logaritmer har samma bas**.
- Lös en logaritmekvation genom att skriva om till potensform: $\log_5 (x + 3) = 2$ ger $x + 3 = 5^2$.
:::

:::
