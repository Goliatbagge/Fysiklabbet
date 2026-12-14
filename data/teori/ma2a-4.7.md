---
id: ma2a-4.7
title: Välja och granska modeller
course: Matematik nivå 2a
chapter: Potenser och exponentialekvationer
chapterNumber: 4
section: '4.7'
---

# Välja och granska modeller

En matematisk modell beskriver ett verkligt förlopp med en funktion. I
det här kapitlet och det förra har tre sorters modeller förekommit. Att
välja rätt sort är lika viktigt som att räkna rätt, och varje modell
behöver granskas: för vilka värden gäller den, och är prognosen rimlig?

::: formel "Tre sorters modeller"
- **Linjär modell** $y = kx + m$: värdet ändras med **samma tal** för
  varje steg, till exempel 500 kr mer per år.
- **Exponentiell modell** $y = C \cdot a^x$: värdet ändras med **samma
  procent** för varje steg, till exempel 5 % mer per år.
- **Potensmodell** $y = C \cdot x^a$: värdet beror på en potens av $x$,
  till exempel arean $A = s^2$ eller Beaufortskalans $v = 0{,}8365 \cdot B^{1{,}5}$.
:::

## Känna igen modellen i en tabell

När $x$ ökar med 1 i taget:

- Är **skillnaden** mellan två värden i rad alltid densamma är modellen
  linjär. Skillnaden är $k$.
- Är **kvoten** mellan två värden i rad alltid densamma är modellen
  exponentiell. Kvoten är förändringsfaktorn $a$.

::: tips "Granska modellen"
- **Giltighet.** En modell bygger på mätvärden inom ett visst intervall.
  Långt utanför det kan den ge orimliga svar.
- **Exponentiell tillväxt tar slut.** Ingen befolkning, försäljning eller
  växt kan öka med samma procent för alltid. Resurser och utrymme räcker
  inte. Det är en central fråga för hållbar utveckling.
- **Två mätvärden räcker inte** för att avgöra vilken modell som är rätt.
  Fler värden, eller kunskap om hur förloppet fungerar, behövs.
:::

::: exempel "Exempel 1 — Vilken modell?"
hjälpmedel: utan
**Tabellerna visar två samband. Avgör för vart och ett om det är linjärt eller exponentiellt, och skriv en formel.**

| $x$ | 0 | 1 | 2 | 3 |
|---|---|---|---|---|
| Samband A, $y$ | 5 | 8 | 11 | 14 |
| Samband B, $y$ | 5 | 10 | 20 | 40 |

::: handskrift
typ: ma2a-modelltabell
:::

::: textlosning
Samband A: skillnaderna är $8 - 5 = 3$, $11 - 8 = 3$ och $14 - 11 = 3$.
Samma skillnad varje steg betyder en linjär modell med $k = 3$. När
$x = 0$ är $y = 5$, så $m = 5$.

**Svar:** A är linjärt, $y = 3x + 5$.

Samband B: kvoterna är $\dfrac{10}{5} = 2$, $\dfrac{20}{10} = 2$ och
$\dfrac{40}{20} = 2$. Samma kvot varje steg betyder en exponentiell modell
med $a = 2$. Startvärdet är $C = 5$.

**Svar:** B är exponentiellt, $y = 5 \cdot 2^x$.
:::
:::

::: exempel "Exempel 2 — Två modeller, två prognoser"
hjälpmedel: räknare
**I en kommun fanns 400 elbilar år 2020 och 900 år 2024. Låt $x$ vara antalet år efter 2020.<br>a) Teckna en linjär modell.<br>b) Teckna en exponentiell modell.<br>c) Hur många elbilar finns det år 2030 enligt de två modellerna?**

::: handskrift
typ: ma2a-elbilar
:::

::: textlosning
a) Ökningen är $900 - 400 = 500$ bilar på 4 år:

$$
k = \dfrac{500}{4} = 125
$$

Startvärdet är 400, så $m = 400$.

**Svar:** $y = 125x + 400$

b) Med startvärdet 400 och förändringsfaktorn $a$ gäller

$$
400 \cdot a^4 = 900
$$

Vi dividerar båda led med 400:

$$
a^4 = 2{,}25
$$

Vi upphöjer båda led till $\dfrac{1}{4}$:

$$
a = 2{,}25^{\frac{1}{4}} \approx 1{,}2247
$$

**Svar:** $y = 400 \cdot 1{,}2247^x$

c) År 2030 är $x = 10$. Den linjära modellen ger

$$
y = 125 \cdot 10 + 400 = 1\,650
$$

Den exponentiella modellen, räknad med det oavrundade värdet på $a$, ger

$$
y = 400 \cdot a^{10} \approx 3\,038
$$

**Svar:** Linjär modell: 1 650 elbilar. Exponentiell modell: cirka 3 000 elbilar.

Båda modellerna passar de två mätvärdena, men prognoserna skiljer sig
nästan en faktor två. Vilken som är rimligast går inte att avgöra ur två
värden. Fler mätvärden behövs.
:::
:::

::: exempel "Exempel 3 — Granska en modell"
hjälpmedel: räknare
**En granplantas höjd $h$ meter efter $t$ år beskrivs de första åren av modellen $h = 0{,}30 \cdot 1{,}4^t$.<br>a) Hur hög är granen efter 5 år enligt modellen?<br>b) Hur hög är granen efter 25 år enligt modellen?<br>c) Är modellen rimlig efter 25 år?**

::: handskrift
typ: ma2a-granen
:::

::: textlosning
a)

$$
h = 0{,}30 \cdot 1{,}4^5 \approx 1{,}61
$$

**Svar:** Cirka 1,6 m

b)

$$
h = 0{,}30 \cdot 1{,}4^{25} \approx 1\,350
$$

**Svar:** Cirka 1 350 m

c) De högsta granarna i Sverige är omkring 50 m. En gran som är
1 350 m hög finns inte. Modellen gäller bara de första åren, när
granen växer snabbt, och kan inte användas så långt fram.

**Svar:** Nej, modellen ger en orimlig höjd efter 25 år.
:::
:::

::: sammanfattning "Sammanfattning"
::: sampunkt "Linjär modell"
- $y = kx + m$
- Samma tal läggs till varje steg.
- Samma skillnad i tabellen.
:::

::: sampunkt "Exponentiell modell"
- $y = C \cdot a^x$
- Samma procent varje steg.
- Samma kvot i tabellen.
:::

::: sampunkt "Potensmodell"
- $y = C \cdot x^a$
- $x$ i basen, till exempel $A = s^2$.
:::

::: sampunkt "Granska"
- För vilka värden gäller modellen?
- Exponentiell tillväxt tar slut.
- Två värden räcker inte för att välja modell.
:::
:::
