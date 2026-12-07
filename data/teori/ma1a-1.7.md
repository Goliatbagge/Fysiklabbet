---
id: ma1a-1.7
title: Prefix och stora och små tal
course: Matematik nivå 1a
chapter: Tal och beräkningar
chapterNumber: 1
section: '1.7'
---

# Prefix och stora och små tal

En elräkning anges i kilowattimmar, en tablett i milligram och ett hårstrå
är några hundradels millimeter tjockt. Små bokstäver som k, m och µ framför
en enhet kallas **prefix**, och de gör det möjligt att skriva både mycket
stora och mycket små mått utan långa rader av nollor. I det här avsnittet
går vi igenom de vanligaste prefixen och hur stora och små tal skrivs i
**grundpotensform**.

## Prefix

Ett prefix är ett förled till en enhet, och varje prefix står för en
tiopotens. *Kilo* betyder tusen, så 1 km är 1 000 m och 1 kg är 1 000 g.
*Milli* betyder en tusendel, så 1 mm är 0,001 m.

| Prefix | Beteckning | Betyder | Tiopotens |
|---|---|---|---|
| tera | T | biljon | $10^{12}$ |
| giga | G | miljard | $10^9$ |
| mega | M | miljon | $10^6$ |
| kilo | k | tusen | $10^3$ |
| hekto | h | hundra | $10^2$ |
| deci | d | tiondel | $10^{-1}$ |
| centi | c | hundradel | $10^{-2}$ |
| milli | m | tusendel | $10^{-3}$ |
| mikro | µ | miljondel | $10^{-6}$ |
| nano | n | miljarddel | $10^{-9}$ |

Mellan kilo, enheten utan prefix, milli och mikro är det ett steg på 1 000
varje gång: 1 kW = 1 000 W, 1 A = 1 000 mA och 1 mg = 1 000 µg.

::: formel "Byta prefix"
- Till en **mindre** enhet: mätetalet blir större. Multiplicera.
  $2{,}4\ \mathrm{kW} = 2{,}4 \cdot 1\,000\ \mathrm{W} = 2\,400\ \mathrm{W}$
- Till en **större** enhet: mätetalet blir mindre. Dividera.
  $750\ \mathrm{ml} = \dfrac{750}{1\,000}\ \mathrm{l} = 0{,}75\ \mathrm{l}$
:::

::: exempel "Exempel 1 — Byt enhet"
hjälpmedel: utan
::: variant standard
**En laddare till en mobil ger strömmen 1 500 mA. Hur många ampere är det?**

::: handskrift
typ: ma1a-prefix
variant: standard
:::

::: textlosning
Prefixen ger sambandet $1\ \mathrm{A} = 1\,000\ \mathrm{mA}$.

Vi byter till en större enhet, så mätetalet blir mindre. Vi dividerar med 1 000:

$$
1\,500\ \mathrm{mA} = \dfrac{1\,500}{1\,000}\ \mathrm{A} = 1{,}5\ \mathrm{A}
$$

**Svar:** 1,5 A
:::
:::

::: variant barn
**Fritidshemmet ska baka, och receptet räknar i gram. I skafferiet finns en påse med 2,5 kg vetemjöl. Hur många gram är det?**

::: handskrift
typ: ma1a-prefix
variant: barn
:::

::: textlosning
Prefixen ger sambandet $1\ \mathrm{kg} = 1\,000\ \mathrm{g}$.

Vi byter till en mindre enhet, så mätetalet blir större. Vi multiplicerar med 1 000:

$$
2{,}5\ \mathrm{kg} = 2{,}5 \cdot 1\,000\ \mathrm{g} = 2\,500\ \mathrm{g}
$$

**Svar:** 2 500 g
:::
:::

::: variant bygg
**En byggplast som ska fungera som fuktspärr har tjockleken 0,2 mm. På förpackningen anges tjockleken i mikrometer. Hur många mikrometer är det?**

::: handskrift
typ: ma1a-prefix
variant: bygg
:::

::: textlosning
Prefixen ger sambandet $1\ \mathrm{mm} = 1\,000\ \mu\mathrm{m}$.

Vi byter till en mindre enhet, så mätetalet blir större. Vi multiplicerar med 1 000:

$$
0{,}2\ \mathrm{mm} = 0{,}2 \cdot 1\,000\ \mu\mathrm{m} = 200\ \mu\mathrm{m}
$$

**Svar:** 200 µm
:::
:::

::: variant el
**Ett element har effekten 2,4 kW. Hur många watt är det?**

::: handskrift
typ: ma1a-prefix
variant: el
:::

::: textlosning
Prefixen ger sambandet $1\ \mathrm{kW} = 1\,000\ \mathrm{W}$.

Vi byter till en mindre enhet, så mätetalet blir större. Vi multiplicerar med 1 000:

$$
2{,}4\ \mathrm{kW} = 2{,}4 \cdot 1\,000\ \mathrm{W} = 2\,400\ \mathrm{W}
$$

**Svar:** 2 400 W
:::
:::

::: variant fordon
**Däcktrycket i en personbil ska vara 220 kPa. Hur många pascal är det?**

::: handskrift
typ: ma1a-prefix
variant: fordon
:::

::: textlosning
Prefixen ger sambandet $1\ \mathrm{kPa} = 1\,000\ \mathrm{Pa}$.

Vi byter till en mindre enhet, så mätetalet blir större. Vi multiplicerar med 1 000:

$$
220\ \mathrm{kPa} = 220 \cdot 1\,000\ \mathrm{Pa} = 220\,000\ \mathrm{Pa}
$$

**Svar:** 220 000 Pa
:::
:::

::: variant frisor
**Ett hårstrå är 0,07 mm tjockt. Hur många mikrometer är det?**

::: handskrift
typ: ma1a-prefix
variant: frisor
:::

::: textlosning
Prefixen ger sambandet $1\ \mathrm{mm} = 1\,000\ \mu\mathrm{m}$.

Vi byter till en mindre enhet, så mätetalet blir större. Vi multiplicerar med 1 000:

$$
0{,}07\ \mathrm{mm} = 0{,}07 \cdot 1\,000\ \mu\mathrm{m} = 70\ \mu\mathrm{m}
$$

**Svar:** 70 µm
:::
:::

::: variant handel
**Jämförpriset för en flaska ska anges i kronor per liter. Flaskan innehåller 750 ml. Hur många liter är det?**

::: handskrift
typ: ma1a-prefix
variant: handel
:::

::: textlosning
Prefixen ger sambandet $1\ \mathrm{l} = 1\,000\ \mathrm{ml}$.

Vi byter till en större enhet, så mätetalet blir mindre. Vi dividerar med 1 000:

$$
750\ \mathrm{ml} = \dfrac{750}{1\,000}\ \mathrm{l} = 0{,}75\ \mathrm{l}
$$

**Svar:** 0,75 l
:::
:::

::: variant hotell
**Hotellets solceller producerade 48 MWh el under ett år. Hur många kilowattimmar är det?**

::: handskrift
typ: ma1a-prefix
variant: hotell
:::

::: textlosning
Prefixen ger sambandet $1\ \mathrm{MWh} = 1\,000\ \mathrm{kWh}$.

Vi byter till en mindre enhet, så mätetalet blir större. Vi multiplicerar med 1 000:

$$
48\ \mathrm{MWh} = 48 \cdot 1\,000\ \mathrm{kWh} = 48\,000\ \mathrm{kWh}
$$

**Svar:** 48 000 kWh
:::
:::

::: variant industri
**En axel får avvika högst 0,02 mm från ritningens mått. Hur många mikrometer är det?**

::: handskrift
typ: ma1a-prefix
variant: industri
:::

::: textlosning
Prefixen ger sambandet $1\ \mathrm{mm} = 1\,000\ \mu\mathrm{m}$.

Vi byter till en mindre enhet, så mätetalet blir större. Vi multiplicerar med 1 000:

$$
0{,}02\ \mathrm{mm} = 0{,}02 \cdot 1\,000\ \mu\mathrm{m} = 20\ \mu\mathrm{m}
$$

**Svar:** 20 µm
:::
:::

::: variant natur
**Ett elstängsel till hästhagen ger pulser med spänningen 8 kV. Hur många volt är det?**

::: handskrift
typ: ma1a-prefix
variant: natur
:::

::: textlosning
Prefixen ger sambandet $1\ \mathrm{kV} = 1\,000\ \mathrm{V}$.

Vi byter till en mindre enhet, så mätetalet blir större. Vi multiplicerar med 1 000:

$$
8\ \mathrm{kV} = 8 \cdot 1\,000\ \mathrm{V} = 8\,000\ \mathrm{V}
$$

**Svar:** 8 000 V
:::
:::

::: variant restaurang
**Ett paket saffran innehåller 0,5 g. Hur många milligram är det?**

::: handskrift
typ: ma1a-prefix
variant: restaurang
:::

::: textlosning
Prefixen ger sambandet $1\ \mathrm{g} = 1\,000\ \mathrm{mg}$.

Vi byter till en mindre enhet, så mätetalet blir större. Vi multiplicerar med 1 000:

$$
0{,}5\ \mathrm{g} = 0{,}5 \cdot 1\,000\ \mathrm{mg} = 500\ \mathrm{mg}
$$

**Svar:** 500 mg
:::
:::

::: variant vvs
**En värmepump har den största effekten 6 500 W. Hur många kilowatt är det?**

::: handskrift
typ: ma1a-prefix
variant: vvs
:::

::: textlosning
Prefixen ger sambandet $1\ \mathrm{kW} = 1\,000\ \mathrm{W}$.

Vi byter till en större enhet, så mätetalet blir mindre. Vi dividerar med 1 000:

$$
6\,500\ \mathrm{W} = \dfrac{6\,500}{1\,000}\ \mathrm{kW} = 6{,}5\ \mathrm{kW}
$$

**Svar:** 6,5 kW
:::
:::

::: variant vard
**En tablett innehåller 0,5 mg av ett läkemedel. I läkemedelslistan anges mängden i mikrogram. Hur många mikrogram är det?**

::: handskrift
typ: ma1a-prefix
variant: vard
:::

::: textlosning
Prefixen ger sambandet $1\ \mathrm{mg} = 1\,000\ \mu\mathrm{g}$.

Vi byter till en mindre enhet, så mätetalet blir större. Vi multiplicerar med 1 000:

$$
0{,}5\ \mathrm{mg} = 0{,}5 \cdot 1\,000\ \mu\mathrm{g} = 500\ \mu\mathrm{g}
$$

**Svar:** 500 µg
:::
:::
:::

## Grundpotensform

Ett mycket stort eller mycket litet tal skrivs ofta i **grundpotensform**:
ett tal mellan 1 och 10 gånger en tiopotens. Sveriges befolkning, ungefär
10 600 000 personer, är $1{,}06 \cdot 10^7$ i grundpotensform.

::: formel "Grundpotensform"
$$
a \cdot 10^n \qquad \text{där } 1 \leq a < 10
$$

- Stort tal: flytta decimaltecknet åt vänster tills ett tal mellan 1 och 10
  återstår. Antalet steg är exponenten. $45\,000\,000 = 4{,}5 \cdot 10^7$
- Litet tal: flytta decimaltecknet åt höger. Exponenten blir negativ.
  $0{,}00032 = 3{,}2 \cdot 10^{-4}$
:::

::: exempel "Exempel 2 — Skriva i grundpotensform"
hjälpmedel: utan
**Grundpotensform.<br>a)&nbsp;Skriv 45 000 000 i grundpotensform.<br>b)&nbsp;Skriv 0,00032 i grundpotensform.<br>c)&nbsp;Skriv $2{,}7 \cdot 10^5$ som ett vanligt tal.**

::: handskrift
typ: ma1a-grundpotens
:::

::: textlosning
**a)** Decimaltecknet flyttas sju steg åt vänster, så att 4,5 återstår:

$$
45\,000\,000 = 4{,}5 \cdot 10^7
$$

**Svar:** $4{,}5 \cdot 10^7$

**b)** Decimaltecknet flyttas fyra steg åt höger, så att 3,2 återstår. Talet är litet, så exponenten är negativ:

$$
0{,}00032 = 3{,}2 \cdot 10^{-4}
$$

**Svar:** $3{,}2 \cdot 10^{-4}$

**c)** Gånger $10^5$ flyttar decimaltecknet fem steg åt höger:

$$
2{,}7 \cdot 10^5 = 270\,000
$$

**Svar:** 270 000
:::
:::

## Grundpotensform på räknaren

Räknaren visar stora och små tal i grundpotensform. $4{,}5 \cdot 10^7$ kan
stå som 4.5E7 eller $4{,}5 \times 10^7$ på skärmen. Ett tal i
grundpotensform slås in med knappen EE eller $\times 10^x$: 1,3 EE 11 är
$1{,}3 \cdot 10^{11}$.

::: exempel "Exempel 3 — Sveriges elanvändning"
hjälpmedel: räknare
**Sverige använder cirka 130 TWh el på ett år. Prefixet tera, T, betyder $10^{12}$ och giga, G, betyder $10^9$.<br>a)&nbsp;Skriv 130 TWh i kWh, i grundpotensform.<br>b)&nbsp;Sverige har ungefär $1{,}06 \cdot 10^7$ invånare. Hur mycket el används per invånare?**

::: handskrift
typ: ma1a-elanvandning
:::

::: textlosning
**a)** Tera är $10^{12}$ och kilo $10^3$, så 1 TWh är $10^9$ kWh:

$$
130\ \mathrm{TWh} = 130 \cdot 10^9\ \mathrm{kWh} = 1{,}3 \cdot 10^{11}\ \mathrm{kWh}
$$

**Svar:** $1{,}3 \cdot 10^{11}$ kWh

**b)** Vi delar elen med antalet invånare och slår in talen med EE:

$$
\dfrac{1{,}3 \cdot 10^{11}}{1{,}06 \cdot 10^7} \approx 12\,264
$$

Elen är bara angiven med två värdesiffror, så svaret avrundas.

**Svar:** Cirka 12 000 kWh per invånare
:::
:::

::: sammanfattning "Sammanfattning"
::: sampunkt "Prefix"
- k kilo $10^3$, M mega $10^6$, G giga $10^9$
- m milli $10^{-3}$, µ mikro $10^{-6}$
- 1 kW = 1 000 W, 1 mg = 1 000 µg
:::

::: sampunkt "Byta prefix"
- Mindre enhet: multiplicera.
- Större enhet: dividera.
- Kontroll: mindre enhet ger större mätetal.
:::

::: sampunkt "Grundpotensform"
- $a \cdot 10^n$ med $1 \leq a < 10$
- $45\,000\,000 = 4{,}5 \cdot 10^7$
- $0{,}00032 = 3{,}2 \cdot 10^{-4}$
:::

::: sampunkt "På räknaren"
- 4.5E7 betyder $4{,}5 \cdot 10^7$.
- Slå in med EE eller $\times 10^x$.
:::
:::
