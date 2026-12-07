---
id: ma1a-2.5
title: 'Tumregler, tabeller, manualer och mallar'
course: Matematik nivå 1a
chapter: Mätning och enheter
chapterNumber: 2
section: '2.5'
---

# Tumregler, tabeller, manualer och mallar

I arbetet räknar man sällan allt från början. Kocken vet ungefär hur mycket
kött som går åt per portion, plattsättaren läser åtgången av fästmassa på
säcken och mekanikern slår upp oljemängden i servicehandboken. Sådana
hjälpmedel gör att man snabbt får fram ett svar som är tillräckligt bra.
Men man måste veta hur de används, och när de inte räcker.

## Tumregler

En **tumregel** är en enkel regel som ger ett ungefärligt svar. Den bygger
på erfarenhet, inte på en exakt uträkning. Några exempel:

- Räkna med 100 g okokt pasta per person.
- En liter väggfärg räcker till ungefär 8 m² per strykning.
- Avståndet från väggen till stegens fot ska vara ungefär en fjärdedel av
  höjden upp till där stegen vilar.

En tumregel ger åtgången *per* något: per person, per kvadratmeter, per
meter. Hela behovet blir antalet gånger åtgången. Varor köps i hela
förpackningar, så antalet förpackningar **avrundas alltid uppåt**, även när
det bara fattas lite.

::: formel "Åtgång och förpackningar"
$$
\text{behov} = \text{antal} \cdot \text{åtgång per enhet}
$$

$$
\text{antal förpackningar} = \dfrac{\text{behov}}{\text{förpackningens storlek}}
$$

Antalet förpackningar avrundas uppåt till ett heltal.
:::

::: exempel "Exempel 1 — Hur många förpackningar?"
hjälpmedel: räknare
::: variant standard
**En tumregel i köket är att man räknar med 100 g okokt pasta per person. Du lagar pasta till 14 personer. Pastan säljs i paket med 500 g. Hur många paket behöver du köpa?**

::: handskrift
typ: ma1a-tumregel
variant: standard
:::

::: textlosning
Åtgången är 100 g per person. Hela behovet:

$$
14 \cdot 100\ \mathrm{g} = 1\,400\ \mathrm{g}
$$

Antalet paket är behovet delat med 500 g:

$$
\dfrac{1\,400}{500} = 2{,}8
$$

2,8 paket räcker inte, så vi avrundar uppåt till 3.

**Svar:** 3 paket
:::
:::

::: variant barn
**En tumregel inför utflykter är att man räknar med 0,3 liter dryck per barn. Förskolan ska på utflykt med 22 barn. Saften säljs i flaskor med 1,5 liter. Hur många flaskor behövs?**

::: handskrift
typ: ma1a-tumregel
variant: barn
:::

::: textlosning
Åtgången är 0,3 liter per barn. Hela behovet:

$$
22 \cdot 0{,}3\ \text{liter} = 6{,}6\ \text{liter}
$$

Antalet flaskor är behovet delat med 1,5 liter:

$$
\dfrac{6{,}6}{1{,}5} = 4{,}4
$$

4,4 flaskor räcker inte, så vi avrundar uppåt till 5.

**Svar:** 5 flaskor
:::
:::

::: variant bygg
**Enligt anvisningen på säcken går det åt 4 kg fästmassa per kvadratmeter när ett golv plattsätts. Ett badrumsgolv är 7,5 m² stort. Fästmassan säljs i säckar med 20 kg. Hur många säckar behövs?**

::: handskrift
typ: ma1a-tumregel
variant: bygg
:::

::: textlosning
Åtgången är 4 kg per kvadratmeter. Hela behovet:

$$
7{,}5 \cdot 4\ \mathrm{kg} = 30\ \mathrm{kg}
$$

Antalet säckar är behovet delat med 20 kg:

$$
\dfrac{30}{20} = 1{,}5
$$

1,5 säckar räcker inte, så vi avrundar uppåt till 2.

**Svar:** 2 säckar
:::
:::

::: variant el
**En tumregel är att man räknar med 10 W belysning per kvadratmeter i ett kontor. Ett kontor är 48 m² stort. Varje armatur har effekten 36 W. Hur många armaturer behövs?**

::: handskrift
typ: ma1a-tumregel
variant: el
:::

::: textlosning
Åtgången är 10 W per kvadratmeter. Hela behovet:

$$
48 \cdot 10\ \mathrm{W} = 480\ \mathrm{W}
$$

Antalet armaturer är behovet delat med 36 W:

$$
\dfrac{480}{36} \approx 13{,}33
$$

13,33 armaturer räcker inte, så vi avrundar uppåt till 14.

**Svar:** 14 armaturer
:::
:::

::: variant fordon
**Enligt servicehandboken tar motorn 4,8 liter olja vid ett oljebyte. Verkstaden ska byta olja på 6 bilar av samma modell. Oljan säljs i dunkar med 5 liter. Hur många dunkar behövs?**

::: handskrift
typ: ma1a-tumregel
variant: fordon
:::

::: textlosning
Åtgången är 4,8 liter per bil. Hela behovet:

$$
6 \cdot 4{,}8\ \text{liter} = 28{,}8\ \text{liter}
$$

Antalet dunkar är behovet delat med 5 liter:

$$
\dfrac{28{,}8}{5} = 5{,}76
$$

5,76 dunkar räcker inte, så vi avrundar uppåt till 6.

**Svar:** 6 dunkar
:::
:::

::: variant frisor
**En tumregel på salongen är att det går åt 60 g färg till en färgning av halvlångt hår. Salongen har 7 sådana färgningar bokade i veckan. Färgen säljs i tuber med 100 g. Hur många tuber behövs?**

::: handskrift
typ: ma1a-tumregel
variant: frisor
:::

::: textlosning
Åtgången är 60 g per färgning. Hela behovet:

$$
7 \cdot 60\ \mathrm{g} = 420\ \mathrm{g}
$$

Antalet tuber är behovet delat med 100 g:

$$
\dfrac{420}{100} = 4{,}2
$$

4,2 tuber räcker inte, så vi avrundar uppåt till 5.

**Svar:** 5 tuber
:::
:::

::: variant handel
**En tumregel vid inslagningen är att man räknar med 0,6 m presentpapper per paket. Inför julhandeln räknar butiken med att slå in 40 paket på en dag. Pappret säljs i rullar med 10 m. Hur många rullar behövs?**

::: handskrift
typ: ma1a-tumregel
variant: handel
:::

::: textlosning
Åtgången är 0,6 m per paket. Hela behovet:

$$
40 \cdot 0{,}6\ \mathrm{m} = 24\ \mathrm{m}
$$

Antalet rullar är behovet delat med 10 m:

$$
\dfrac{24}{10} = 2{,}4
$$

2,4 rullar räcker inte, så vi avrundar uppåt till 3.

**Svar:** 3 rullar
:::
:::

::: variant hotell
**En tumregel i frukostköket är att man räknar med 1,5 ägg per gäst. Hotellet har 86 gäster till frukost. Äggen levereras i kartonger med 30 ägg. Hur många kartonger behövs?**

::: handskrift
typ: ma1a-tumregel
variant: hotell
:::

::: textlosning
Åtgången är 1,5 ägg per gäst. Hela behovet:

$$
86 \cdot 1{,}5\ \text{ägg} = 129\ \text{ägg}
$$

Antalet kartonger är behovet delat med 30 ägg:

$$
\dfrac{129}{30} = 4{,}3
$$

4,3 kartonger räcker inte, så vi avrundar uppåt till 5.

**Svar:** 5 kartonger
:::
:::

::: variant industri
**Enligt monteringsanvisningen ska varje fläns ha 8 bultar. En rörledning har 23 flänsar. Bultarna säljs i lådor med 50 bultar. Hur många lådor behövs?**

::: handskrift
typ: ma1a-tumregel
variant: industri
:::

::: textlosning
Åtgången är 8 bultar per fläns. Hela behovet:

$$
23 \cdot 8\ \text{bultar} = 184\ \text{bultar}
$$

Antalet lådor är behovet delat med 50 bultar:

$$
\dfrac{184}{50} = 3{,}68
$$

3,68 lådor räcker inte, så vi avrundar uppåt till 4.

**Svar:** 4 lådor
:::
:::

::: variant natur
**En tumregel är att en häst äter 2 kg hö per 100 kg kroppsvikt och dygn. Stallet har tre hästar som väger 1 650 kg tillsammans, alltså 16,5 gånger 100 kg. Höet finns i småbalar med 15 kg. Hur många balar går åt på ett dygn?**

::: handskrift
typ: ma1a-tumregel
variant: natur
:::

::: textlosning
Åtgången är 2 kg per 100 kg kroppsvikt. Hela behovet:

$$
16{,}5 \cdot 2\ \mathrm{kg} = 33\ \mathrm{kg}
$$

Antalet balar är behovet delat med 15 kg:

$$
\dfrac{33}{15} = 2{,}2
$$

2,2 balar räcker inte, så vi avrundar uppåt till 3.

**Svar:** 3 balar
:::
:::

::: variant restaurang
**En tumregel i köket är att man räknar med 0,15 kg kött per portion till en varmrätt. Restaurangen har 46 gäster bokade. Köttet levereras i förpackningar med 2 kg. Hur många förpackningar behövs?**

::: handskrift
typ: ma1a-tumregel
variant: restaurang
:::

::: textlosning
Åtgången är 0,15 kg per portion. Hela behovet:

$$
46 \cdot 0{,}15\ \mathrm{kg} = 6{,}9\ \mathrm{kg}
$$

Antalet förpackningar är behovet delat med 2 kg:

$$
\dfrac{6{,}9}{2} = 3{,}45
$$

3,45 förpackningar räcker inte, så vi avrundar uppåt till 4.

**Svar:** 4 förpackningar
:::
:::

::: variant vvs
**Enligt monteringsanvisningen ska rören fästas med 2 clips per meter. Du drar 34 m rör. Clipsen säljs i påsar med 25 clips. Hur många påsar behövs?**

::: handskrift
typ: ma1a-tumregel
variant: vvs
:::

::: textlosning
Åtgången är 2 clips per meter. Hela behovet:

$$
34 \cdot 2\ \text{clips} = 68\ \text{clips}
$$

Antalet påsar är behovet delat med 25 clips:

$$
\dfrac{68}{25} = 2{,}72
$$

2,72 påsar räcker inte, så vi avrundar uppåt till 3.

**Svar:** 3 påsar
:::
:::

::: variant vard
**En tumregel i vården är att en vuxen behöver ungefär 30 ml vätska per kilogram kroppsvikt och dygn. En patient väger 72 kg. Vätskan ges i glas med 200 ml. Hur många glas motsvarar det på ett dygn?**

::: handskrift
typ: ma1a-tumregel
variant: vard
:::

::: textlosning
Åtgången är 30 ml per kilogram. Hela behovet:

$$
72 \cdot 30\ \mathrm{ml} = 2\,160\ \mathrm{ml}
$$

Antalet glas är behovet delat med 200 ml:

$$
\dfrac{2\,160}{200} = 10{,}8
$$

10,8 glas räcker inte, så vi avrundar uppåt till 11.

**Svar:** 11 glas
:::
:::
:::

## Tabeller och manualer

En **tabell** samlar värden som man annars skulle behöva räkna ut eller
leta efter. En **manual**, en instruktionsbok eller en anvisning på
förpackningen innehåller ofta tabeller: hur mycket medel som ska blandas i
vattnet, vilket däcktryck bilen ska ha eller vad det kostar att skicka ett
paket. Läs rubrikerna noga, och kontrollera vilken enhet värdena har.

::: exempel "Exempel 2 — Läs av i en tabell"
hjälpmedel: utan
**Ett fraktbolag tar betalt efter paketets vikt enligt tabellen.**

| Vikt | Pris |
|---|---|
| högst 1 kg | 79 kr |
| över 1 kg, högst 3 kg | 109 kr |
| över 3 kg, högst 5 kg | 139 kr |
| över 5 kg, högst 10 kg | 189 kr |

**Du skickar tre paket som väger 0,8 kg, 3,0 kg och 4,1 kg. Vad kostar det sammanlagt?**

::: handskrift
typ: ma1a-frakttabell
:::

::: textlosning
Vi letar upp raden för varje paket:

- 0,8 kg är högst 1 kg: 79 kr.
- 3,0 kg är precis 3 kg, och raden *över 1 kg, högst 3 kg* gäller: 109 kr.
- 4,1 kg ligger mellan 3 kg och 5 kg: 139 kr.

Sammanlagt:

$$
79 + 109 + 139 = 327
$$

**Svar:** 327 kr
:::
:::

## Mallar

En **mall** är ett färdigt underlag som fylls i: en blankett för en
tidrapport, ett kalkylblad där formlerna redan finns eller en ritad
skiss som används igen. Mallen gör att samma uträkning görs på samma sätt
varje gång. Men en mall räknar bara så rätt som de värden man fyller i.

## När räcker tumregeln?

En tumregel är tillräckligt bra när ett ungefärligt svar duger och
marginalen finns: man köper hellre en säck för mycket än en för lite. När
något kan bli farligt eller dyrt, till exempel en dos av ett läkemedel,
en last som ska lyftas eller en elinstallation, gäller den exakta
anvisningen i manualen, inte tumregeln.

::: exempel "Exempel 3 — Stegen ska stå rätt"
hjälpmedel: utan
**Enligt en tumregel ska stegens fot stå en fjärdedel av höjden från väggen, räknat till där stegen vilar mot väggen. Stegen ska vila mot väggen 6,0 m upp.<br>a)&nbsp;Hur långt från väggen ska stegens fot stå?<br>b)&nbsp;Foten står 2,0 m från väggen. Står stegen för brant eller för flackt?**

::: handskrift
typ: ma1a-stege
:::

::: textlosning
**a)** En fjärdedel av höjden:

$$
\dfrac{6{,}0}{4}\ \mathrm{m} = 1{,}5\ \mathrm{m}
$$

**Svar:** 1,5 m

**b)** Foten står längre ut än 1,5 m. Då lutar stegen mer än den ska, och
den kan glida ut.

**Svar:** För flackt
:::
:::

::: sammanfattning "Sammanfattning"
::: sampunkt "Tumregel"
- En enkel regel som ger ett ungefärligt svar.
- Bygger på erfarenhet.
- Räcker när ett ungefärligt svar duger.
:::

::: sampunkt "Åtgång"
- Behov = antal · åtgång per enhet.
- Förpackningar: behovet delat med förpackningens storlek.
- Avrunda alltid uppåt.
:::

::: sampunkt "Tabeller och manualer"
- Läs rubrikerna och enheterna noga.
- Kolla vilken rad som gäller vid gränsen.
:::

::: sampunkt "Mallar"
- Samma uträkning görs på samma sätt varje gång.
- Mallen räknar bara rätt med rätt värden.
- Vid fara gäller manualen, inte tumregeln.
:::
:::
