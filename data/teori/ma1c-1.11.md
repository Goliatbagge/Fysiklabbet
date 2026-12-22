---
id: ma1c-1.11
title: Hur du slår på din räknare
course: Matematik nivå 1c
chapter: Aritmetik
chapterNumber: 1
section: '1.11'
---

# Hur du slår på din räknare

En räknare gör exakt det du slår in, varken mer eller mindre. Slå
beräkningarna i tabellen på din egen räknare och kontrollera att du får samma
svar. Knapparna kan heta och sitta olika på olika räknare, och en del räknare
har decimalpunkt i stället för decimalkomma.

::: formel "Testa din räknare"
| Tal | Slå in | Svar |
| --- | --- | --- |
| $\sqrt{7}$ | `√(7)` | $2{,}65$ |
| $\sqrt[3]{10}$ | `10^(1/3)` | $2{,}15$ |
| $\sqrt[8]{543}$ | `543^(1/8)` | $2{,}20$ |
| $1{,}5^9$ | `1.5^9` | $38{,}44$ |
| $45^{2/3}$ | `45^(2/3)` | $12{,}65$ |
| $35^{-2}$ | `35^(-2)` | $0{,}00082$ |
| $(-3{,}7)^2$ | `(-3.7)^2` | $13{,}69$ |

Alla svar utom det sista är avrundade.
:::

Många räknare har också en knapp för kubikroten och en för den *n*:te roten.
Saknas de går det alltid att skriva roten som en potens, till exempel
$\sqrt[8]{543} = 543^{1/8}$.

## Parenteser kring exponenten och negativa tal

Räknaren följer prioriteringsreglerna, och en potens beräknas före både
division och minustecken. Är exponenten ett bråk måste bråket därför stå inom
parentes. Annars beräknas `45^2/3` som

$$
\frac{45^2}{3} = 675
$$

i stället för $45^{2/3} \approx 12{,}65$.

Ett negativt tal som ska upphöjas måste också stå inom parentes. Utan
parentesen upphöjs bara 3,7, och minustecknet hamnar framför svaret:

$$
-3{,}7^2 = -13{,}69
$$

## Parenteser i täljare och nämnare

Ett bråkstreck håller ihop hela täljaren och hela nämnaren, men det gör inte
snedstrecket på räknaren. Innehåller täljaren eller nämnaren en beräkning ska
den därför stå inom parentes. Bråket

$$
\frac{360}{2 \cdot 3} = 60
$$

slås in som `360/(2*3)`. Utan parentesen räknar räknaren från vänster till
höger och får $\dfrac{360}{2} \cdot 3 = 540$.

På samma sätt slås

$$
\frac{14 + 6}{5} = 4
$$

in som `(14+6)/5`. Utan parentesen delas bara 6 med 5, och svaret blir
$14 + \dfrac{6}{5} = 15{,}2$.

## Svara som bråk

Många räknare kan svara exakt i bråkform i stället för i decimalform. Testa
om din räknare kan förenkla

$$
\frac{17}{51} = \frac{1}{3}
$$

## Tolka räknarens tiopotenser

När talen blir mycket stora eller mycket små visar räknaren dem med
E-notation, där E står för "gånger 10 upphöjt till":

$$
3{,}7\mathrm{E}12 = 3{,}7 \cdot 10^{12} = 3\,700\,000\,000\,000
$$

$$
2{,}5\mathrm{E}{-4} = 2{,}5 \cdot 10^{-4} = 0{,}000\,25
$$

E är räknarens skrivsätt. Skriv svaret i grundpotensform eller decimalform,
aldrig med E.

::: sammanfattning "Sammanfattning"

::: sampunkt "Rötter och potenser på räknaren"
- En rot kan skrivas som en potens:
  $\sqrt[8]{543} = 543^{1/8} \approx 2{,}20$.
- Bråkexponent inom parentes: `45^(2/3)` ger 12,65.
- Negativ exponent: `35^(-2)` ger 0,00082.
:::

::: sampunkt "Parenteser i täljare och nämnare"
- En beräkning i täljaren eller nämnaren **måste** stå inom parentes.
- $\dfrac{360}{2 \cdot 3} = 60$ skrivs `360/(2*3)`.
- $\dfrac{14 + 6}{5} = 4$ skrivs `(14+6)/5`.
:::

::: sampunkt "Tecken och parentes"
- `(-3.7)^2` ger 13,69.
- `-3.7^2` ger $-13{,}69$, eftersom bara 3,7 upphöjs.
:::

::: sampunkt "Läsa av svaret"
- **E betyder "gånger 10 upphöjt till"**.
- $3{,}7\mathrm{E}12 = 3{,}7 \cdot 10^{12}$.
- $2{,}5\mathrm{E}{-4} = 2{,}5 \cdot 10^{-4}$.
- Skriv **aldrig** E i ett svar. Skriv i grundpotensform eller decimalform.
- Många räknare kan svara exakt i bråkform:
  $\dfrac{17}{51} = \dfrac{1}{3}$.
:::
:::
