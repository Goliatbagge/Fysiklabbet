---
id: ma1a-1.3
title: Avrundning, överslag och rimlighet
course: Matematik nivå 1a
chapter: Tal och beräkningar
chapterNumber: 1
section: '1.3'
---

# Avrundning, överslag och rimlighet

Räknaren gör aldrig fel, men den som trycker på knapparna kan göra det. Ett
decimaltecken som faller bort gör svaret tio gånger för stort, och det syns
inte på skärmen. Därför behöver vi kunna uppskatta svaret i huvudet. I det
här avsnittet avrundar vi tal, gör överslag och bedömer om ett svar är
rimligt.

## Avrundning

Ett tal **avrundas** när vi inte behöver alla dess siffror. Ett pris
avrundas till hela kronor eller ören, och en längd till hela millimeter. Det
är siffran direkt efter den sista som ska stå kvar som avgör åt vilket håll
vi avrundar.

::: formel "Så avrundar vi"
- Är nästa siffra 0, 1, 2, 3 eller 4: avrunda **nedåt**. Siffrorna efter
  tas bort.
- Är nästa siffra 5, 6, 7, 8 eller 9: avrunda **uppåt**. Den sista siffran
  som står kvar ökar med 1.
- Ett avrundat värde skrivs med tecknet $\approx$, som betyder ungefär lika
  med: $4{,}738 \approx 4{,}7$.
:::

::: exempel "Exempel 1 — Avrunda"
hjälpmedel: utan
**Avrunda talet 4,738 till<br>a)&nbsp;ett heltal&emsp;&emsp;b)&nbsp;en decimal&emsp;&emsp;c)&nbsp;två decimaler**

::: handskrift
typ: ma1a-avrunda
:::

::: textlosning
**a)** Heltalet är 4, och nästa siffra är 7. Den är 5 eller större, så vi avrundar uppåt:

$$
4{,}738 \approx 5
$$

**Svar:** 5

**b)** Den första decimalen är 7, och nästa siffra är 3. Den är mindre än 5, så vi avrundar nedåt:

$$
4{,}738 \approx 4{,}7
$$

**Svar:** 4,7

**c)** Den andra decimalen är 3, och nästa siffra är 8. Vi avrundar uppåt:

$$
4{,}738 \approx 4{,}74
$$

**Svar:** 4,74
:::
:::

## Överslag

Ett **överslag** är en snabb uppskattning av ett svar. Vi avrundar talen
till tal som är lätta att räkna med i huvudet, och räknar sedan med dem.
Överslaget används för att få en känsla för storleken på svaret, till
exempel om pengarna räcker, eller för att kontrollera ett svar på räknaren.

::: exempel "Exempel 2 — Ungefär hur mycket?"
hjälpmedel: utan
::: variant standard
**Ett mobilabonnemang kostar 198 kr i månaden. Gör ett överslag: ungefär hur mycket kostar abonnemanget på ett år?**

::: handskrift
typ: ma1a-overslag
variant: standard
:::

::: textlosning
Vi avrundar till tal som är lätta att räkna med: 198 är nära 200.

$$
12 \cdot 198 \approx 12 \cdot 200 = 2\,400
$$

Med räknare blir det 2 376 kr, så överslaget hamnar nära.

**Svar:** Ungefär 2 400 kr
:::
:::

::: variant barn
**Fritids ska åka till badhuset med 29 barn. Entrén kostar 48 kr per barn. Gör ett överslag: ungefär hur mycket kostar entrén för alla barnen?**

::: handskrift
typ: ma1a-overslag
variant: barn
:::

::: textlosning
Vi avrundar till tal som är lätta att räkna med: 29 är nära 30 och 48 är nära 50.

$$
29 \cdot 48 \approx 30 \cdot 50 = 1\,500
$$

Med räknare blir det 1 392 kr, så överslaget hamnar nära.

**Svar:** Ungefär 1 500 kr
:::
:::

::: variant bygg
**Ett golv är 19 m², och golvbrädorna kostar 395 kr/m². Gör ett överslag: ungefär hur mycket kostar golvbrädorna?**

::: handskrift
typ: ma1a-overslag
variant: bygg
:::

::: textlosning
Vi avrundar till tal som är lätta att räkna med: 19 är nära 20 och 395 är nära 400.

$$
19 \cdot 395 \approx 20 \cdot 400 = 8\,000
$$

Med räknare blir det 7 505 kr, så överslaget hamnar nära.

**Svar:** Ungefär 8 000 kr
:::
:::

::: variant el
**Hanna behöver 48 m installationskabel som kostar 11,90 kr/m. Gör ett överslag: ungefär hur mycket kostar kabeln?**

::: handskrift
typ: ma1a-overslag
variant: el
:::

::: textlosning
Vi avrundar till tal som är lätta att räkna med: 48 är nära 50 och 11,90 är nära 12.

$$
48 \cdot 11{,}90 \approx 50 \cdot 12 = 600
$$

Med räknare blir det 571,20 kr, så överslaget hamnar nära.

**Svar:** Ungefär 600 kr
:::
:::

::: variant fordon
**Alexander tankar 38 liter diesel som kostar 20,85 kr/liter. Gör ett överslag: ungefär hur mycket kostar tankningen?**

::: handskrift
typ: ma1a-overslag
variant: fordon
:::

::: textlosning
Vi avrundar till tal som är lätta att räkna med: 38 är nära 40 och 20,85 är nära 20.

$$
38 \cdot 20{,}85 \approx 40 \cdot 20 = 800
$$

Med räknare blir det 792,30 kr, så överslaget hamnar nära.

**Svar:** Ungefär 800 kr
:::
:::

::: variant frisor
**En salong köper in 11 flaskor hårvårdsolja som kostar 189 kr styck. Gör ett överslag: ungefär hur mycket kostar oljan?**

::: handskrift
typ: ma1a-overslag
variant: frisor
:::

::: textlosning
Vi avrundar till tal som är lätta att räkna med: 11 är nära 10 och 189 är nära 200.

$$
11 \cdot 189 \approx 10 \cdot 200 = 2\,000
$$

Med räknare blir det 2 079 kr, så överslaget hamnar nära.

**Svar:** Ungefär 2 000 kr
:::
:::

::: variant handel
**En butik köper in 32 jackor för 495 kr styck. Gör ett överslag: ungefär hur mycket kostar jackorna?**

::: handskrift
typ: ma1a-overslag
variant: handel
:::

::: textlosning
Vi avrundar till tal som är lätta att räkna med: 32 är nära 30 och 495 är nära 500.

$$
32 \cdot 495 \approx 30 \cdot 500 = 15\,000
$$

Med räknare blir det 15 840 kr, så överslaget hamnar nära.

**Svar:** Ungefär 15 000 kr
:::
:::

::: variant hotell
**Ett hotell serverar frukost till 58 gäster. Frukosten kostar 145 kr per person. Gör ett överslag: ungefär hur mycket betalar gästerna tillsammans för frukosten?**

::: handskrift
typ: ma1a-overslag
variant: hotell
:::

::: textlosning
Vi avrundar till tal som är lätta att räkna med: 58 är nära 60 och 145 är nära 150.

$$
58 \cdot 145 \approx 60 \cdot 150 = 9\,000
$$

Med räknare blir det 8 410 kr, så överslaget hamnar nära.

**Svar:** Ungefär 9 000 kr
:::
:::

::: variant industri
**En serie detaljer tar 21 timmar i fräsmaskinen. Maskintiden kostar 590 kr per timme. Gör ett överslag: ungefär hur mycket kostar maskintiden?**

::: handskrift
typ: ma1a-overslag
variant: industri
:::

::: textlosning
Vi avrundar till tal som är lätta att räkna med: 21 är nära 20 och 590 är nära 600.

$$
21 \cdot 590 \approx 20 \cdot 600 = 12\,000
$$

Med räknare blir det 12 390 kr, så överslaget hamnar nära.

**Svar:** Ungefär 12 000 kr
:::
:::

::: variant natur
**En gård köper 19 säckar hästfoder för 315 kr per säck. Gör ett överslag: ungefär hur mycket kostar fodret?**

::: handskrift
typ: ma1a-overslag
variant: natur
:::

::: textlosning
Vi avrundar till tal som är lätta att räkna med: 19 är nära 20 och 315 är nära 300.

$$
19 \cdot 315 \approx 20 \cdot 300 = 6\,000
$$

Med räknare blir det 5 985 kr, så överslaget hamnar nära.

**Svar:** Ungefär 6 000 kr
:::
:::

::: variant restaurang
**Köket köper 42 kg potatis för 9,90 kr/kg. Gör ett överslag: ungefär hur mycket kostar potatisen?**

::: handskrift
typ: ma1a-overslag
variant: restaurang
:::

::: textlosning
Vi avrundar till tal som är lätta att räkna med: 42 är nära 40 och 9,90 är nära 10.

$$
42 \cdot 9{,}90 \approx 40 \cdot 10 = 400
$$

Med räknare blir det 415,80 kr, så överslaget hamnar nära.

**Svar:** Ungefär 400 kr
:::
:::

::: variant vvs
**Tilda behöver 23 m rör-i-rör till vattenledningar som kostar 48 kr/m. Gör ett överslag: ungefär hur mycket kostar röret?**

::: handskrift
typ: ma1a-overslag
variant: vvs
:::

::: textlosning
Vi avrundar till tal som är lätta att räkna med: 23 är nära 20 och 48 är nära 50.

$$
23 \cdot 48 \approx 20 \cdot 50 = 1\,000
$$

Med räknare blir det 1 104 kr, så överslaget hamnar nära.

**Svar:** Ungefär 1 000 kr
:::
:::

::: variant vard
**Ett boende köper 48 förpackningar engångshandskar för 79 kr per förpackning. Gör ett överslag: ungefär hur mycket kostar handskarna?**

::: handskrift
typ: ma1a-overslag
variant: vard
:::

::: textlosning
Vi avrundar till tal som är lätta att räkna med: 48 är nära 50 och 79 är nära 80.

$$
48 \cdot 79 \approx 50 \cdot 80 = 4\,000
$$

Med räknare blir det 3 792 kr, så överslaget hamnar nära.

**Svar:** Ungefär 4 000 kr
:::
:::
:::

## Rimlighet

Ett svar är **rimligt** om det har en storlek som passar ihop med
frågan. Det finns två sätt att kontrollera det. Det ena är att jämföra med
ett överslag. Det andra är att tänka på vad svaret betyder: en dörr som är
21 m hög, eller en kopp kaffe som kostar 350 kr, är inte rimliga svar.

::: formel "Kontrollera ett svar på räknaren"
1. Gör ett överslag.
2. Jämför räknarens svar med överslaget. Är det ungefär tio, hundra eller
   tusen gånger för stort eller för litet har ett decimaltecken eller en
   nolla blivit fel.
3. Räkna om och skriv svaret med lagom många decimaler.
:::

::: exempel "Exempel 3 — Är svaret rimligt?"
hjälpmedel: räknare
::: variant standard
**Noah köper 2,4 kg ost som kostar 129 kr/kg. Han räknar ut priset på mobilen och får 3 096 kr.<br>a) Gör ett överslag.<br>b) Är svaret på räknaren rimligt? Om inte, vad blir det rätta svaret?**

::: handskrift
typ: ma1a-rimlighet
variant: standard
:::

::: textlosning
**a)** Vi avrundar till tal som är lätta att räkna med:

$$
2{,}4 \cdot 129 \approx 2 \cdot 130 = 260
$$

**Svar:** Ungefär 260 kr

**b)** Räknarens svar, 3 096 kr, är ungefär tio gånger så stort som överslaget, så det är inte rimligt. Troligen har decimaltecknet fallit bort, så att 24 slogs in i stället för 2,4. Rätt uträkning:

$$
2{,}4 \cdot 129 = 309{,}60\ \mathrm{kr}
$$

**Svar:** Nej. Det rätta svaret är 309,60 kr.
:::
:::

::: variant barn
**Bussen till lägerskolan kör 6,5 mil och kostar 95 kr per mil. Ali räknar ut kostnaden på räknaren och får 6 175 kr.<br>a) Gör ett överslag.<br>b) Är svaret på räknaren rimligt? Om inte, vad blir det rätta svaret?**

::: handskrift
typ: ma1a-rimlighet
variant: barn
:::

::: textlosning
**a)** Vi avrundar till tal som är lätta att räkna med:

$$
6{,}5 \cdot 95 \approx 7 \cdot 100 = 700
$$

**Svar:** Ungefär 700 kr

**b)** Räknarens svar, 6 175 kr, är ungefär tio gånger så stort som överslaget, så det är inte rimligt. Troligen har decimaltecknet fallit bort, så att 65 slogs in i stället för 6,5. Rätt uträkning:

$$
6{,}5 \cdot 95 = 617{,}50\ \mathrm{kr}
$$

**Svar:** Nej. Det rätta svaret är 617,50 kr.
:::
:::

::: variant bygg
**Isak ska lägga 7,5 m² klinker som kostar 289 kr/m². Han räknar ut priset på räknaren och får 21 675 kr.<br>a) Gör ett överslag.<br>b) Är svaret på räknaren rimligt? Om inte, vad blir det rätta svaret?**

::: handskrift
typ: ma1a-rimlighet
variant: bygg
:::

::: textlosning
**a)** Vi avrundar till tal som är lätta att räkna med:

$$
7{,}5 \cdot 289 \approx 8 \cdot 300 = 2\,400
$$

**Svar:** Ungefär 2 400 kr

**b)** Räknarens svar, 21 675 kr, är ungefär tio gånger så stort som överslaget, så det är inte rimligt. Troligen har decimaltecknet fallit bort, så att 75 slogs in i stället för 7,5. Rätt uträkning:

$$
7{,}5 \cdot 289 = 2\,167{,}50\ \mathrm{kr}
$$

**Svar:** Nej. Det rätta svaret är 2 167,50 kr.
:::
:::

::: variant el
**Ett elarbete tar 4,5 timmar och timpriset är 595 kr. Hanna räknar ut arbetskostnaden på räknaren och får 26 775 kr.<br>a) Gör ett överslag.<br>b) Är svaret på räknaren rimligt? Om inte, vad blir det rätta svaret?**

::: handskrift
typ: ma1a-rimlighet
variant: el
:::

::: textlosning
**a)** Vi avrundar till tal som är lätta att räkna med:

$$
4{,}5 \cdot 595 \approx 5 \cdot 600 = 3\,000
$$

**Svar:** Ungefär 3 000 kr

**b)** Räknarens svar, 26 775 kr, är ungefär tio gånger så stort som överslaget, så det är inte rimligt. Troligen har decimaltecknet fallit bort, så att 45 slogs in i stället för 4,5. Rätt uträkning:

$$
4{,}5 \cdot 595 = 2\,677{,}50\ \mathrm{kr}
$$

**Svar:** Nej. Det rätta svaret är 2 677,50 kr.
:::
:::

::: variant fordon
**En bil behöver 4,3 liter motorolja som kostar 145 kr/liter. Alexander räknar ut priset på räknaren och får 6 235 kr.<br>a) Gör ett överslag.<br>b) Är svaret på räknaren rimligt? Om inte, vad blir det rätta svaret?**

::: handskrift
typ: ma1a-rimlighet
variant: fordon
:::

::: textlosning
**a)** Vi avrundar till tal som är lätta att räkna med:

$$
4{,}3 \cdot 145 \approx 4 \cdot 150 = 600
$$

**Svar:** Ungefär 600 kr

**b)** Räknarens svar, 6 235 kr, är ungefär tio gånger så stort som överslaget, så det är inte rimligt. Troligen har decimaltecknet fallit bort, så att 43 slogs in i stället för 4,3. Rätt uträkning:

$$
4{,}3 \cdot 145 = 623{,}50\ \mathrm{kr}
$$

**Svar:** Nej. Det rätta svaret är 623,50 kr.
:::
:::

::: variant frisor
**Salongen köper 3,6 liter schampo i storpack för 185 kr/liter. Ebba räknar ut priset på räknaren och får 6 660 kr.<br>a) Gör ett överslag.<br>b) Är svaret på räknaren rimligt? Om inte, vad blir det rätta svaret?**

::: handskrift
typ: ma1a-rimlighet
variant: frisor
:::

::: textlosning
**a)** Vi avrundar till tal som är lätta att räkna med:

$$
3{,}6 \cdot 185 \approx 4 \cdot 200 = 800
$$

**Svar:** Ungefär 800 kr

**b)** Räknarens svar, 6 660 kr, är ungefär tio gånger så stort som överslaget, så det är inte rimligt. Troligen har decimaltecknet fallit bort, så att 36 slogs in i stället för 3,6. Rätt uträkning:

$$
3{,}6 \cdot 185 = 666\ \mathrm{kr}
$$

**Svar:** Nej. Det rätta svaret är 666 kr.
:::
:::

::: variant handel
**En kund köper 1,8 kg lösgodis som kostar 99 kr/kg. Adam räknar ut priset på räknaren och får 1 782 kr.<br>a) Gör ett överslag.<br>b) Är svaret på räknaren rimligt? Om inte, vad blir det rätta svaret?**

::: handskrift
typ: ma1a-rimlighet
variant: handel
:::

::: textlosning
**a)** Vi avrundar till tal som är lätta att räkna med:

$$
1{,}8 \cdot 99 \approx 2 \cdot 100 = 200
$$

**Svar:** Ungefär 200 kr

**b)** Räknarens svar, 1 782 kr, är ungefär tio gånger så stort som överslaget, så det är inte rimligt. Troligen har decimaltecknet fallit bort, så att 18 slogs in i stället för 1,8. Rätt uträkning:

$$
1{,}8 \cdot 99 = 178{,}20\ \mathrm{kr}
$$

**Svar:** Nej. Det rätta svaret är 178,20 kr.
:::
:::

::: variant hotell
**Hotellet köper 2,4 kg kaffebönor som kostar 249 kr/kg. Selma räknar ut priset på räknaren och får 5 976 kr.<br>a) Gör ett överslag.<br>b) Är svaret på räknaren rimligt? Om inte, vad blir det rätta svaret?**

::: handskrift
typ: ma1a-rimlighet
variant: hotell
:::

::: textlosning
**a)** Vi avrundar till tal som är lätta att räkna med:

$$
2{,}4 \cdot 249 \approx 2 \cdot 250 = 500
$$

**Svar:** Ungefär 500 kr

**b)** Räknarens svar, 5 976 kr, är ungefär tio gånger så stort som överslaget, så det är inte rimligt. Troligen har decimaltecknet fallit bort, så att 24 slogs in i stället för 2,4. Rätt uträkning:

$$
2{,}4 \cdot 249 = 597{,}60\ \mathrm{kr}
$$

**Svar:** Nej. Det rätta svaret är 597,60 kr.
:::
:::

::: variant industri
**Verkstaden köper 3,2 kg svetstråd som kostar 118 kr/kg. Viktor räknar ut priset på räknaren och får 3 776 kr.<br>a) Gör ett överslag.<br>b) Är svaret på räknaren rimligt? Om inte, vad blir det rätta svaret?**

::: handskrift
typ: ma1a-rimlighet
variant: industri
:::

::: textlosning
**a)** Vi avrundar till tal som är lätta att räkna med:

$$
3{,}2 \cdot 118 \approx 3 \cdot 120 = 360
$$

**Svar:** Ungefär 360 kr

**b)** Räknarens svar, 3 776 kr, är ungefär tio gånger så stort som överslaget, så det är inte rimligt. Troligen har decimaltecknet fallit bort, så att 32 slogs in i stället för 3,2. Rätt uträkning:

$$
3{,}2 \cdot 118 = 377{,}60\ \mathrm{kr}
$$

**Svar:** Nej. Det rätta svaret är 377,60 kr.
:::
:::

::: variant natur
**En häst äter 8,5 kg hö om dagen, och höet kostar 3,20 kr/kg. Wilma räknar ut vad höet kostar per dag och får 272 kr.<br>a) Gör ett överslag.<br>b) Är svaret på räknaren rimligt? Om inte, vad blir det rätta svaret?**

::: handskrift
typ: ma1a-rimlighet
variant: natur
:::

::: textlosning
**a)** Vi avrundar till tal som är lätta att räkna med:

$$
8{,}5 \cdot 3{,}20 \approx 9 \cdot 3 = 27
$$

**Svar:** Ungefär 27 kr

**b)** Räknarens svar, 272 kr, är ungefär tio gånger så stort som överslaget, så det är inte rimligt. Troligen har decimaltecknet fallit bort, så att 85 slogs in i stället för 8,5. Rätt uträkning:

$$
8{,}5 \cdot 3{,}20 = 27{,}20\ \mathrm{kr}
$$

**Svar:** Nej. Det rätta svaret är 27,20 kr.
:::
:::

::: variant restaurang
**Köket köper 4,5 kg lax som kostar 189 kr/kg. Noel räknar ut priset på räknaren och får 8 505 kr.<br>a) Gör ett överslag.<br>b) Är svaret på räknaren rimligt? Om inte, vad blir det rätta svaret?**

::: handskrift
typ: ma1a-rimlighet
variant: restaurang
:::

::: textlosning
**a)** Vi avrundar till tal som är lätta att räkna med:

$$
4{,}5 \cdot 189 \approx 5 \cdot 200 = 1\,000
$$

**Svar:** Ungefär 1 000 kr

**b)** Räknarens svar, 8 505 kr, är ungefär tio gånger så stort som överslaget, så det är inte rimligt. Troligen har decimaltecknet fallit bort, så att 45 slogs in i stället för 4,5. Rätt uträkning:

$$
4{,}5 \cdot 189 = 850{,}50\ \mathrm{kr}
$$

**Svar:** Nej. Det rätta svaret är 850,50 kr.
:::
:::

::: variant vvs
**Tilda behöver 7,2 m avloppsrör som kostar 56 kr/m. Hon räknar ut priset på räknaren och får 4 032 kr.<br>a) Gör ett överslag.<br>b) Är svaret på räknaren rimligt? Om inte, vad blir det rätta svaret?**

::: handskrift
typ: ma1a-rimlighet
variant: vvs
:::

::: textlosning
**a)** Vi avrundar till tal som är lätta att räkna med:

$$
7{,}2 \cdot 56 \approx 7 \cdot 60 = 420
$$

**Svar:** Ungefär 420 kr

**b)** Räknarens svar, 4 032 kr, är ungefär tio gånger så stort som överslaget, så det är inte rimligt. Troligen har decimaltecknet fallit bort, så att 72 slogs in i stället för 7,2. Rätt uträkning:

$$
7{,}2 \cdot 56 = 403{,}20\ \mathrm{kr}
$$

**Svar:** Nej. Det rätta svaret är 403,20 kr.
:::
:::

::: variant vard
**En patient ska få 2,5 ml av ett läkemedel vid vart och ett av 12 dostillfällen. Yusuf räknar ut hur mycket läkemedel som behövs och får 300 ml.<br>a) Gör ett överslag.<br>b) Är svaret på räknaren rimligt? Om inte, vad blir det rätta svaret?**

::: handskrift
typ: ma1a-rimlighet
variant: vard
:::

::: textlosning
**a)** Vi avrundar till tal som är lätta att räkna med:

$$
2{,}5 \cdot 12 \approx 3 \cdot 10 = 30
$$

**Svar:** Ungefär 30 ml

**b)** Räknarens svar, 300 ml, är ungefär tio gånger så stort som överslaget, så det är inte rimligt. Troligen har decimaltecknet fallit bort, så att 25 slogs in i stället för 2,5. Rätt uträkning:

$$
2{,}5 \cdot 12 = 30\ \mathrm{ml}
$$

**Svar:** Nej. Det rätta svaret är 30 ml.
:::
:::
:::

::: sammanfattning "Sammanfattning"
::: sampunkt "Avrundning"
- Nästa siffra 0–4: nedåt.
- Nästa siffra 5–9: uppåt.
- $4{,}738 \approx 4{,}7$
:::

::: sampunkt "Överslag"
- Avrunda till tal som är lätta att räkna med.
- Räkna i huvudet.
- $19 \cdot 395 \approx 20 \cdot 400 = 8\,000$
:::

::: sampunkt "Rimlighet"
- Jämför svaret med ett överslag.
- Tänk på vad svaret betyder.
- Tio gånger för stort: ett decimaltecken har fallit bort.
:::

::: sampunkt "Tecknet ≈"
- Betyder ungefär lika med.
- Används för avrundade värden och överslag.
:::
:::
