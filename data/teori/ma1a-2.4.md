---
id: ma1a-2.4
title: 'Mäta, mätverktyg och mätosäkerhet'
course: Matematik nivå 1a
chapter: Mätning och enheter
chapterNumber: 2
section: '2.4'
---

# Mäta, mätverktyg och mätosäkerhet

Snickaren mäter med tumstock, mekanikern med skjutmått och kocken med våg
och mätkanna. Inget mätverktyg är perfekt, och ingen mätning blir helt
exakt. Därför behöver man välja ett verktyg som är tillräckligt noggrant
för uppgiften, och veta hur stort felet i en mätning kan vara.

## Välj rätt mätverktyg

Ett mätverktyg kan inte läsas av noggrannare än sin minsta skaldel.
Tabellen visar några vanliga verktyg.

| Verktyg | Mäter | Läses av till |
|---|---|---|
| Tumstock, måttband | längd, upp till några meter | 1 mm |
| Skjutmått | små längder, diametrar och djup | 0,1 mm eller noggrannare |
| Mikrometer | mycket små längder | 0,01 mm |
| Köksvåg | massa | 1 g |
| Mätkanna | volym | 10 ml till 50 ml |
| Digital termometer | temperatur | 0,1 °C |

Välj verktyget efter hur noggrant måttet behöver vara. En vägg mäts med
måttband, men diametern på en skruv mäts med skjutmått.

## Mätosäkerhet

Hur noggrant ett mätvärde är skrivet visar hur noggrant det mättes. Med en
tumstock kan du läsa av längden till hela millimeter, till exempel
1 243 mm, men inte till tiondelar av en millimeter. Därför har varje
mätvärde en **mätosäkerhet**. Den skrivs med tecknet ±, som läses
*plus minus*:

$$
1\,243\ \mathrm{mm} \pm 1\ \mathrm{mm}
$$

betyder att den verkliga längden ligger någonstans mellan 1 242 mm och
1 244 mm.

Osäkerheten blir större av **felkällor**: tumstocken ligger snett, du
läser av skalan snett från sidan, vågen är inte nollställd eller
termometern har inte hunnit ställa in sig.

## Avrundade mätvärden

Ett mätvärde är nästan alltid avrundat. Står det att en bräda är 2,4 m
lång är längden avrundad till en decimal, och den verkliga längden kan vara
allt från 2,35 m upp till nästan 2,45 m. Allt däremellan avrundas till
2,4 m.

::: formel "Avrundat mätvärde"
Det verkliga värdet ligger högst en halv enhet i den sista siffran från det
avrundade värdet.

- 2,4 m (en decimal): mellan 2,35 m och 2,45 m
- 360 g (hela gram): mellan 359,5 g och 360,5 g
:::

::: exempel "Exempel 1 — Mellan vilka värden?"
hjälpmedel: utan
**Måtten är avrundade. Mellan vilka värden ligger det verkliga värdet?<br>a)&nbsp;2,4 m&emsp;&emsp;b)&nbsp;1,25 kg**

::: handskrift
typ: ma1a-avrundat
:::

::: textlosning
**a)** 2,4 m har en decimal. En halv tiondel är 0,05:

$$
2{,}4 - 0{,}05 = 2{,}35 \qquad 2{,}4 + 0{,}05 = 2{,}45
$$

**Svar:** Mellan 2,35 m och 2,45 m

**b)** 1,25 kg har två decimaler. En halv hundradel är 0,005:

$$
1{,}25 - 0{,}005 = 1{,}245 \qquad 1{,}25 + 0{,}005 = 1{,}255
$$

**Svar:** Mellan 1,245 kg och 1,255 kg
:::
:::

## Tolerans

En ritning eller en manual anger ofta hur mycket ett mått får avvika. En
axel som ska vara $25{,}00\ \mathrm{mm} \pm 0{,}05\ \mathrm{mm}$ får vara
allt från 24,95 mm till 25,05 mm. Det kallas **tolerans**. Ett värde som
ligger precis på gränsen är godkänt.

::: formel "Tolerans"
Måttet ska vara $a \pm t$.

- Lägsta tillåtna värde: $a - t$
- Högsta tillåtna värde: $a + t$
:::

::: exempel "Exempel 2 — Inom toleransen?"
hjälpmedel: utan
::: variant standard
**Kaffebryggaren ska enligt manualen hålla vattnet vid 92 ± 4 °C. Du mäter temperaturen till 97 °C. Är värdet inom toleransen?**

::: handskrift
typ: ma1a-tolerans
variant: standard
:::

::: textlosning
Det lägsta tillåtna värdet är 92 minus 4, och det högsta är 92 plus 4:

$$
92 - 4 = 88\ ^\circ\mathrm{C}
$$

$$
92 + 4 = 96\ ^\circ\mathrm{C}
$$

97 °C är större än 96 °C, det högsta tillåtna värdet.

**Svar:** Nej, värdet är för högt.
:::
:::

::: variant barn
**Vattnet i barnens plaskpool ska hålla 30 ± 2 °C. Termometern visar 29,5 °C. Är värdet inom toleransen?**

::: handskrift
typ: ma1a-tolerans
variant: barn
:::

::: textlosning
Det lägsta tillåtna värdet är 30 minus 2, och det högsta är 30 plus 2:

$$
30 - 2 = 28\ ^\circ\mathrm{C}
$$

$$
30 + 2 = 32\ ^\circ\mathrm{C}
$$

29,5 °C ligger mellan 28 °C och 32 °C.

**Svar:** Ja, värdet är inom toleransen.
:::
:::

::: variant bygg
**Fönsteröppningen ska vara 1 190 ± 5 mm bred. Du mäter bredden till 1 193 mm. Är värdet inom toleransen?**

::: handskrift
typ: ma1a-tolerans
variant: bygg
:::

::: textlosning
Det lägsta tillåtna värdet är 1 190 minus 5, och det högsta är 1 190 plus 5:

$$
1\,190 - 5 = 1\,185\ \mathrm{mm}
$$

$$
1\,190 + 5 = 1\,195\ \mathrm{mm}
$$

1 193 mm ligger mellan 1 185 mm och 1 195 mm.

**Svar:** Ja, värdet är inom toleransen.
:::
:::

::: variant el
**Spänningen i ett eluttag får vara 230 ± 23 V. Du mäter spänningen till 238 V. Är värdet inom toleransen?**

::: handskrift
typ: ma1a-tolerans
variant: el
:::

::: textlosning
Det lägsta tillåtna värdet är 230 minus 23, och det högsta är 230 plus 23:

$$
230 - 23 = 207\ \mathrm{V}
$$

$$
230 + 23 = 253\ \mathrm{V}
$$

238 V ligger mellan 207 V och 253 V.

**Svar:** Ja, värdet är inom toleransen.
:::
:::

::: variant fordon
**Däcktrycket ska enligt instruktionsboken vara 2,5 ± 0,1 bar. Du mäter trycket till 2,3 bar. Är värdet inom toleransen?**

::: handskrift
typ: ma1a-tolerans
variant: fordon
:::

::: textlosning
Det lägsta tillåtna värdet är 2,5 minus 0,1, och det högsta är 2,5 plus 0,1:

$$
2{,}5 - 0{,}1 = 2{,}4\ \mathrm{bar}
$$

$$
2{,}5 + 0{,}1 = 2{,}6\ \mathrm{bar}
$$

2,3 bar är mindre än 2,4 bar, det lägsta tillåtna värdet.

**Svar:** Nej, värdet är för lågt.
:::
:::

::: variant frisor
**Plattången ska enligt tillverkaren hålla 185 ± 5 °C. Du mäter temperaturen till 192 °C. Är värdet inom toleransen?**

::: handskrift
typ: ma1a-tolerans
variant: frisor
:::

::: textlosning
Det lägsta tillåtna värdet är 185 minus 5, och det högsta är 185 plus 5:

$$
185 - 5 = 180\ ^\circ\mathrm{C}
$$

$$
185 + 5 = 190\ ^\circ\mathrm{C}
$$

192 °C är större än 190 °C, det högsta tillåtna värdet.

**Svar:** Nej, värdet är för högt.
:::
:::

::: variant handel
**Kyldisken med mejeriprodukter ska hålla 4 ± 2 °C. Termometern visar 6,5 °C. Är värdet inom toleransen?**

::: handskrift
typ: ma1a-tolerans
variant: handel
:::

::: textlosning
Det lägsta tillåtna värdet är 4 minus 2, och det högsta är 4 plus 2:

$$
4 - 2 = 2\ ^\circ\mathrm{C}
$$

$$
4 + 2 = 6\ ^\circ\mathrm{C}
$$

6,5 °C är större än 6 °C, det högsta tillåtna värdet.

**Svar:** Nej, värdet är för högt.
:::
:::

::: variant hotell
**Vattnet i hotellets pool ska hålla 28 ± 1 °C. Du mäter temperaturen till 27,5 °C. Är värdet inom toleransen?**

::: handskrift
typ: ma1a-tolerans
variant: hotell
:::

::: textlosning
Det lägsta tillåtna värdet är 28 minus 1, och det högsta är 28 plus 1:

$$
28 - 1 = 27\ ^\circ\mathrm{C}
$$

$$
28 + 1 = 29\ ^\circ\mathrm{C}
$$

27,5 °C ligger mellan 27 °C och 29 °C.

**Svar:** Ja, värdet är inom toleransen.
:::
:::

::: variant industri
**En axel ska ha diametern 25,00 ± 0,05 mm. Du mäter diametern med en mikrometer till 24,93 mm. Är värdet inom toleransen?**

::: handskrift
typ: ma1a-tolerans
variant: industri
:::

::: textlosning
Det lägsta tillåtna värdet är 25,00 minus 0,05, och det högsta är 25,00 plus 0,05:

$$
25{,}00 - 0{,}05 = 24{,}95\ \mathrm{mm}
$$

$$
25{,}00 + 0{,}05 = 25{,}05\ \mathrm{mm}
$$

24,93 mm är mindre än 24,95 mm, det lägsta tillåtna värdet.

**Svar:** Nej, värdet är för lågt.
:::
:::

::: variant natur
**Kläckningsmaskinen för ägg ska hålla 37,5 ± 0,3 °C. Termometern visar 37,7 °C. Är värdet inom toleransen?**

::: handskrift
typ: ma1a-tolerans
variant: natur
:::

::: textlosning
Det lägsta tillåtna värdet är 37,5 minus 0,3, och det högsta är 37,5 plus 0,3:

$$
37{,}5 - 0{,}3 = 37{,}2\ ^\circ\mathrm{C}
$$

$$
37{,}5 + 0{,}3 = 37{,}8\ ^\circ\mathrm{C}
$$

37,7 °C ligger mellan 37,2 °C och 37,8 °C.

**Svar:** Ja, värdet är inom toleransen.
:::
:::

::: variant restaurang
**Ett bröd ska väga 500 ± 15 g. Du väger ett bröd till 482 g. Är värdet inom toleransen?**

::: handskrift
typ: ma1a-tolerans
variant: restaurang
:::

::: textlosning
Det lägsta tillåtna värdet är 500 minus 15, och det högsta är 500 plus 15:

$$
500 - 15 = 485\ \mathrm{g}
$$

$$
500 + 15 = 515\ \mathrm{g}
$$

482 g är mindre än 485 g, det lägsta tillåtna värdet.

**Svar:** Nej, värdet är för lågt.
:::
:::

::: variant vvs
**Ett rör ska kapas till 1 250 ± 2 mm. Du mäter det kapade röret till 1 247 mm. Är värdet inom toleransen?**

::: handskrift
typ: ma1a-tolerans
variant: vvs
:::

::: textlosning
Det lägsta tillåtna värdet är 1 250 minus 2, och det högsta är 1 250 plus 2:

$$
1\,250 - 2 = 1\,248\ \mathrm{mm}
$$

$$
1\,250 + 2 = 1\,252\ \mathrm{mm}
$$

1 247 mm är mindre än 1 248 mm, det lägsta tillåtna värdet.

**Svar:** Nej, värdet är för lågt.
:::
:::

::: variant vard
**Kylskåpet för läkemedel ska hålla 5 ± 3 °C. Termometern visar 8,5 °C. Är värdet inom toleransen?**

::: handskrift
typ: ma1a-tolerans
variant: vard
:::

::: textlosning
Det lägsta tillåtna värdet är 5 minus 3, och det högsta är 5 plus 3:

$$
5 - 3 = 2\ ^\circ\mathrm{C}
$$

$$
5 + 3 = 8\ ^\circ\mathrm{C}
$$

8,5 °C är större än 8 °C, det högsta tillåtna värdet.

**Svar:** Nej, värdet är för högt.
:::
:::
:::

## När mått läggs ihop

Har varje mått en osäkerhet, så har summan det också. I sämsta fall är
båda måtten för långa, eller båda för korta. Därför adderas osäkerheterna.

::: exempel "Exempel 3 — Två bord i rad"
hjälpmedel: utan
**Två bord mäts med måttband till $1\,243\ \mathrm{mm} \pm 1\ \mathrm{mm}$ och $876\ \mathrm{mm} \pm 1\ \mathrm{mm}$. Borden ställs i rad. Mellan vilka värden ligger den sammanlagda längden?**

::: handskrift
typ: ma1a-matsumma
:::

::: textlosning
Längderna adderas:

$$
1\,243 + 876 = 2\,119
$$

Osäkerheterna adderas också, eftersom båda måtten kan vara fel åt samma
håll:

$$
1 + 1 = 2
$$

Den sammanlagda längden är $2\,119\ \mathrm{mm} \pm 2\ \mathrm{mm}$:

$$
2\,119 - 2 = 2\,117 \qquad 2\,119 + 2 = 2\,121
$$

**Svar:** Mellan 2 117 mm och 2 121 mm
:::
:::

::: sammanfattning "Sammanfattning"
::: sampunkt "Mätverktyg"
- Välj verktyg efter hur noggrant måttet behöver vara.
- Tumstock: 1 mm. Skjutmått: 0,1 mm. Mikrometer: 0,01 mm.
:::

::: sampunkt "Mätosäkerhet"
- Ingen mätning är exakt.
- $1\,243\ \mathrm{mm} \pm 1\ \mathrm{mm}$: mellan 1 242 mm och 1 244 mm.
- Felkällor gör osäkerheten större.
:::

::: sampunkt "Avrundat värde"
- Högst en halv enhet i sista siffran fel.
- 2,4 m: mellan 2,35 m och 2,45 m.
:::

::: sampunkt "Tolerans"
- $a \pm t$: från $a - t$ till $a + t$.
- Gränserna är godkända.
- Mått som adderas: osäkerheterna adderas.
:::
:::
