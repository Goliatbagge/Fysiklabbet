---
id: ma1a-1.6
title: Potenser och tiopotenser
course: Matematik nivå 1a
chapter: Tal och beräkningar
chapterNumber: 1
section: '1.6'
---

# Potenser och tiopotenser

En golvyta mäts i kvadratmeter och en tank i kubikmeter, och en
elräkning kan handla om tusentals kilowattimmar. Bakom allt detta finns
**potenser**, ett kortare sätt att skriva en multiplikation där samma tal
multipliceras med sig självt flera gånger. I det här avsnittet går vi
igenom vad en potens är och hur **tiopotenser** gör det lätt att skriva
mycket stora och mycket små tal.

## Vad är en potens?

I stället för $2 \cdot 2 \cdot 2$ skriver vi $2^3$. Talet 2 som
multipliceras kallas **bas**, och den lilla trean uppe till höger kallas
**exponent**. Exponenten talar om hur många gånger basen ska stå i
multiplikationen.

::: formel "Potens"
$$
2^3 = 2 \cdot 2 \cdot 2 = 8
$$

- **Basen** är talet som multipliceras, här 2.
- **Exponenten** är hur många gånger basen står, här 3.
- $5^2$ läses "fem i kvadrat" och $5^3$ "fem upphöjt till tre".
:::

Namnen kvadrat och kubik kommer från geometrin. En kvadrat med sidan 5 m har
arean $5\ \mathrm{m} \cdot 5\ \mathrm{m} = 25\ \mathrm{m}^2$, och en
kub med sidan 2 m har volymen
$2\ \mathrm{m} \cdot 2\ \mathrm{m} \cdot 2\ \mathrm{m} = 8\ \mathrm{m}^3$.
Därför skrivs kvadratmeter $\mathrm{m}^2$ och kubikmeter $\mathrm{m}^3$.

Två saker är lätta att missa:

- **Potensen räknas före multiplikation**, enligt prioriteringsreglerna.
  $5 \cdot 2^3 = 5 \cdot 8 = 40$, inte $10^3$.
- **En negativ bas skrivs inom parentes.** $(-3)^2 = (-3) \cdot (-3) = 9$,
  men $-3^2 = -(3 \cdot 3) = -9$, eftersom bara 3 är upphöjt.

::: exempel "Exempel 1 — Beräkna potenser"
hjälpmedel: utan
**Beräkna<br>a)&nbsp;$3^4$&emsp;&emsp;b)&nbsp;$(-2)^3$&emsp;&emsp;c)&nbsp;$5 \cdot 2^3$**

::: handskrift
typ: ma1a-potenser
:::

::: textlosning
**a)** Basen 3 står fyra gånger:

$$
3^4 = 3 \cdot 3 \cdot 3 \cdot 3 = 81
$$

**Svar:** 81

**b)** Basen $-2$ står tre gånger. Två minustecken ger plus, och det tredje ger minus igen:

$$
(-2)^3 = (-2) \cdot (-2) \cdot (-2) = -8
$$

**Svar:** $-8$

**c)** Potensen räknas först:

$$
5 \cdot 2^3 = 5 \cdot 8 = 40
$$

**Svar:** 40
:::
:::

## Tiopotenser

En potens med basen 10 kallas **tiopotens**. Den är lätt att räkna ut:
exponenten är lika med antalet nollor.

| Tiopotens | Tal | I ord |
|---|---|---|
| $10^6$ | 1 000 000 | en miljon |
| $10^3$ | 1 000 | tusen |
| $10^2$ | 100 | hundra |
| $10^1$ | 10 | tio |
| $10^0$ | 1 | ett |
| $10^{-1}$ | 0,1 | en tiondel |
| $10^{-2}$ | 0,01 | en hundradel |
| $10^{-3}$ | 0,001 | en tusendel |

Varje steg nedåt i tabellen är en division med 10. Därför är $10^0 = 1$, och
en negativ exponent ger ett tal mindre än 1: $10^{-3}$ är en tusendel.

::: formel "Multiplicera med en tiopotens"
- Gånger $10^n$: flytta decimaltecknet $n$ steg åt höger.
- Gånger $10^{-n}$: flytta decimaltecknet $n$ steg åt vänster.

$$
4{,}2 \cdot 10^3 = 4\,200 \qquad 4{,}2 \cdot 10^{-3} = 0{,}0042
$$
:::

::: exempel "Exempel 2 — Tiopotenser"
hjälpmedel: utan
**Tiopotenser.<br>a)&nbsp;Skriv $10^5$ som ett tal.&emsp;&emsp;b)&nbsp;Skriv 0,001 som en tiopotens.&emsp;&emsp;c)&nbsp;Beräkna $4{,}2 \cdot 10^3$.**

::: handskrift
typ: ma1a-tiopotenser
:::

::: textlosning
**a)** Exponenten är 5, så det är en etta följd av fem nollor:

$$
10^5 = 100\,000
$$

**Svar:** 100 000

**b)** 0,001 är en tusendel. Ettan står tre steg till höger om decimaltecknet:

$$
0{,}001 = 10^{-3}
$$

**Svar:** $10^{-3}$

**c)** Gånger $10^3$ flyttar decimaltecknet tre steg åt höger. Tomma platser fylls med nollor:

$$
4{,}2 \cdot 10^3 = 4\,200
$$

**Svar:** 4 200
:::
:::

## Potenser på räknaren

På räknaren skrivs en potens med knappen $\wedge$ eller $x^y$: $1{,}5^3$
slås in som 1,5 ^ 3. En kvadrat har ofta en egen knapp, $x^2$.

::: exempel "Exempel 3 — Volymen av en tank"
hjälpmedel: räknare
**En vattentank har formen av en kub med sidan 1,5 m. Volymen är sidan upphöjd till tre.<br>a)&nbsp;Beräkna tankens volym i kubikmeter.<br>b)&nbsp;En kubikmeter är $10^3$ liter. Hur många liter rymmer tanken?**

::: handskrift
typ: ma1a-tank
:::

::: textlosning
**a)** Sidan står tre gånger i multiplikationen:

$$
1{,}5^3 = 1{,}5 \cdot 1{,}5 \cdot 1{,}5 = 3{,}375
$$

**Svar:** $3{,}375\ \mathrm{m}^3$

**b)** Varje kubikmeter är $10^3 = 1\,000$ liter. Gånger $10^3$ flyttar decimaltecknet tre steg åt höger:

$$
3{,}375 \cdot 10^3 = 3\,375
$$

**Svar:** 3 375 liter
:::
:::

::: sammanfattning "Sammanfattning"
::: sampunkt "Potens"
- $2^3 = 2 \cdot 2 \cdot 2 = 8$
- Basen multipliceras, exponenten säger hur många gånger.
- $\mathrm{m}^2$ och $\mathrm{m}^3$ är potenser av meter.
:::

::: sampunkt "Två fällor"
- Potensen före multiplikation: $5 \cdot 2^3 = 40$
- $(-3)^2 = 9$ men $-3^2 = -9$
:::

::: sampunkt "Tiopotenser"
- Exponenten är antalet nollor: $10^3 = 1\,000$
- $10^0 = 1$
- $10^{-3} = 0{,}001$, en tusendel.
:::

::: sampunkt "Gånger en tiopotens"
- $10^n$: decimaltecknet $n$ steg åt höger.
- $10^{-n}$: $n$ steg åt vänster.
- $4{,}2 \cdot 10^3 = 4\,200$
:::
:::
