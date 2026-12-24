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

Ska 4,738 ha en decimal finns två tal att välja mellan: 4,7 och 4,8. Vi tar
det som ligger närmast.

::: figur
<svg viewBox="0 16 242 66" width="339" height="92" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, sans-serif" role="img" aria-label="Tallinje från 4,7 till 4,8. Talet 4,738 ligger till vänster om mitten, 4,75."><line x1="8" y1="50" x2="226" y2="50" stroke="#1f2933" stroke-width="1.6"/><polygon points="236,50 226,45.5 226,54.5" fill="#1f2933"/><line x1="20" y1="42" x2="20" y2="58" stroke="#1f2933" stroke-width="1.4"/><line x1="40" y1="45" x2="40" y2="55" stroke="#1f2933" stroke-width="1.4"/><line x1="60" y1="45" x2="60" y2="55" stroke="#1f2933" stroke-width="1.4"/><line x1="80" y1="45" x2="80" y2="55" stroke="#1f2933" stroke-width="1.4"/><line x1="100" y1="45" x2="100" y2="55" stroke="#1f2933" stroke-width="1.4"/><line x1="120" y1="42" x2="120" y2="58" stroke="#1f2933" stroke-width="1.4"/><line x1="140" y1="45" x2="140" y2="55" stroke="#1f2933" stroke-width="1.4"/><line x1="160" y1="45" x2="160" y2="55" stroke="#1f2933" stroke-width="1.4"/><line x1="180" y1="45" x2="180" y2="55" stroke="#1f2933" stroke-width="1.4"/><line x1="200" y1="45" x2="200" y2="55" stroke="#1f2933" stroke-width="1.4"/><line x1="220" y1="42" x2="220" y2="58" stroke="#1f2933" stroke-width="1.4"/><text x="20" y="75" font-size="14" text-anchor="middle" fill="#1f2933">4,7</text><text x="120" y="75" font-size="14" text-anchor="middle" fill="#1f2933">4,75</text><text x="220" y="75" font-size="14" text-anchor="middle" fill="#1f2933">4,8</text><circle cx="96" cy="50" r="5" fill="#c0392b"/><text x="96" y="31" font-size="15" font-weight="600" text-anchor="middle" fill="#c0392b">4,738</text></svg>

Talet 4,738 ligger närmare 4,7 än 4,8, så $4{,}738 \approx 4{,}7$.
:::

::: formel "Så avrundar vi"
- Är nästa siffra 0, 1, 2, 3 eller 4: avrunda **nedåt**. Siffrorna efter
  tas bort.
- Är nästa siffra 5, 6, 7, 8 eller 9: avrunda **uppåt**. Den sista siffran
  som står kvar ökar med 1.
- Ett avrundat värde skrivs med tecknet $\approx$, som betyder ungefär lika
  med: $4{,}738 \approx 4{,}7$.
:::

::: exempel "Exempel 1 — Avrunda (Grund)"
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

När ett heltal avrundas till tiotal, hundratal eller tusental måste
siffrorna som försvinner ersättas med nollor. Annars blir talet alldeles för
litet.

::: exempel "Exempel 2 — Nollor i avrundade tal (Mellan)"
hjälpmedel: utan
**Avrunda 48 627 till<br>a) tusental&emsp;&emsp;b) hundratal<br>Avrunda 3,96 till<br>c) en decimal**

::: handskrift
typ: ma1a-avrundanollor
:::

::: textlosning
**a)** Tusentalssiffran är 8, och nästa siffra är 6. Vi avrundar uppåt och fyller ut med tre nollor:

$$
48\,627 \approx 49\,000
$$

**Svar:** 49 000

**b)** Hundratalssiffran är 6, och nästa siffra är 2. Vi avrundar nedåt och fyller ut med två nollor:

$$
48\,627 \approx 48\,600
$$

**Svar:** 48 600

**c)** Den första decimalen är 9, och nästa siffra är 6. Vi avrundar uppåt. Då blir 9 tiondelar 10 tiondelar, alltså en hel:

$$
3{,}96 \approx 4{,}0
$$

Nollan skrivs ut, eftersom svaret ska ha en decimal.

**Svar:** 4,0
:::
:::

Avrunda alltid från det ursprungliga talet, aldrig i två steg. Talet 3,449
avrundat till en decimal är 3,4. Den som först avrundar till 3,45 och sedan
till 3,5 får fel svar.

## Överslag

Ett **överslag** är en snabb uppskattning av ett svar. Vi avrundar talen
till tal som är lätta att räkna med i huvudet, och räknar sedan med dem.
Ett överslag visar till exempel om pengarna räcker, eller om ett svar på
räknaren kan stämma.

::: exempel "Exempel 3 — Ungefär hur mycket? (Grund)"
hjälpmedel: utan
::: variant standard
**Selma jobbar 19 timmar en vecka. Timlönen är 148 kr. Gör ett överslag: ungefär hur stor blir lönen?**

::: handskrift
typ: ma1a-overslag
variant: standard
:::

::: textlosning
Vi avrundar till tal som är lätta att räkna med: 19 är nära 20 och 148 är nära 150.

$$
19 \cdot 148 \approx 20 \cdot 150 = 3\,000
$$

Räknaren ger 2 812 kr. Överslaget är lite för stort, eftersom vi avrundade båda talen uppåt.

**Svar:** Ungefär 3 000 kr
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

Räknaren ger 1 392 kr. Överslaget är lite för stort, eftersom vi avrundade båda talen uppåt.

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

Räknaren ger 7 505 kr. Överslaget är lite för stort, eftersom vi avrundade båda talen uppåt.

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

Räknaren ger 571,20 kr. Överslaget är lite för stort, eftersom vi avrundade båda talen uppåt.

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

Räknaren ger 792,30 kr. Överslaget ligger nära, eftersom vi avrundade det ena talet uppåt och det andra nedåt.

**Svar:** Ungefär 800 kr
:::
:::

::: variant frisor
**En salong köper in 11 flaskor hårolja som kostar 189 kr styck. Gör ett överslag: ungefär hur mycket kostar oljan?**

::: handskrift
typ: ma1a-overslag
variant: frisor
:::

::: textlosning
Vi avrundar till tal som är lätta att räkna med: 11 är nära 10 och 189 är nära 200.

$$
11 \cdot 189 \approx 10 \cdot 200 = 2\,000
$$

Räknaren ger 2 079 kr. Överslaget ligger nära, eftersom vi avrundade det ena talet uppåt och det andra nedåt.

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

Räknaren ger 15 840 kr. Överslaget ligger nära, eftersom vi avrundade det ena talet uppåt och det andra nedåt.

**Svar:** Ungefär 15 000 kr
:::
:::

::: variant hotell
**Ett hotell serverar frukost till 58 gäster. Frukosten kostar 145 kr per person. Gör ett överslag: ungefär hur mycket betalar gästerna tillsammans?**

::: handskrift
typ: ma1a-overslag
variant: hotell
:::

::: textlosning
Vi avrundar till tal som är lätta att räkna med: 58 är nära 60 och 145 är nära 150.

$$
58 \cdot 145 \approx 60 \cdot 150 = 9\,000
$$

Räknaren ger 8 410 kr. Överslaget är lite för stort, eftersom vi avrundade båda talen uppåt.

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

Räknaren ger 12 390 kr. Överslaget ligger nära, eftersom vi avrundade det ena talet uppåt och det andra nedåt.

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

Räknaren ger 5 985 kr. Överslaget ligger nära, eftersom vi avrundade det ena talet uppåt och det andra nedåt.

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

Räknaren ger 415,80 kr. Överslaget ligger nära, eftersom vi avrundade det ena talet uppåt och det andra nedåt.

**Svar:** Ungefär 400 kr
:::
:::

::: variant vvs
**Tilda behöver 23 m vattenrör som kostar 48 kr/m. Gör ett överslag: ungefär hur mycket kostar röret?**

::: handskrift
typ: ma1a-overslag
variant: vvs
:::

::: textlosning
Vi avrundar till tal som är lätta att räkna med: 23 är nära 20 och 48 är nära 50.

$$
23 \cdot 48 \approx 20 \cdot 50 = 1\,000
$$

Räknaren ger 1 104 kr. Överslaget ligger nära, eftersom vi avrundade det ena talet uppåt och det andra nedåt.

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

Räknaren ger 3 792 kr. Överslaget är lite för stort, eftersom vi avrundade båda talen uppåt.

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

::: exempel "Exempel 4 — Är svaret rimligt? (Mellan)"
hjälpmedel: räknare
::: variant standard
**Noah köper 2,4 kg ost som kostar 129 kr/kg. Han räknar ut priset med mobilen och får 3 096 kr.<br>a) Gör ett överslag.<br>b) Är svaret rimligt? Om inte, vad är det rätta svaret?**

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

**b)** Svaret 3 096 kr är ungefär tio gånger så stort som överslaget, så det är inte rimligt. Troligen har decimaltecknet fallit bort, så att det står 24 i stället för 2,4. Rätt uträkning:

$$
2{,}4 \cdot 129 = 309{,}60\ \mathrm{kr}
$$

**Svar:** Nej. Det rätta svaret är 309,60 kr.
:::
:::

::: variant barn
**Ett fritids köper 2,8 kg clementiner som kostar 29 kr/kg. Ali räknar ut priset med mobilen och får 812 kr.<br>a) Gör ett överslag.<br>b) Är svaret rimligt? Om inte, vad är det rätta svaret?**

::: handskrift
typ: ma1a-rimlighet
variant: barn
:::

::: textlosning
**a)** Vi avrundar till tal som är lätta att räkna med:

$$
2{,}8 \cdot 29 \approx 3 \cdot 30 = 90
$$

**Svar:** Ungefär 90 kr

**b)** Svaret 812 kr är ungefär tio gånger så stort som överslaget, så det är inte rimligt. Troligen har decimaltecknet fallit bort, så att det står 28 i stället för 2,8. Rätt uträkning:

$$
2{,}8 \cdot 29 = 81{,}20\ \mathrm{kr}
$$

**Svar:** Nej. Det rätta svaret är 81,20 kr.
:::
:::

::: variant bygg
**Isak ska lägga 7,8 m² klinker som kostar 289 kr/m². Han räknar ut priset med mobilen och får 22 542 kr.<br>a) Gör ett överslag.<br>b) Är svaret rimligt? Om inte, vad är det rätta svaret?**

::: handskrift
typ: ma1a-rimlighet
variant: bygg
:::

::: textlosning
**a)** Vi avrundar till tal som är lätta att räkna med:

$$
7{,}8 \cdot 289 \approx 8 \cdot 300 = 2\,400
$$

**Svar:** Ungefär 2 400 kr

**b)** Svaret 22 542 kr är ungefär tio gånger så stort som överslaget, så det är inte rimligt. Troligen har decimaltecknet fallit bort, så att det står 78 i stället för 7,8. Rätt uträkning:

$$
7{,}8 \cdot 289 = 2\,254{,}20\ \mathrm{kr}
$$

**Svar:** Nej. Det rätta svaret är 2 254,20 kr.
:::
:::

::: variant el
**Ett elarbete tar 4,5 timmar och kostar 595 kr per timme. Hanna räknar ut kostnaden med mobilen och får 26 775 kr.<br>a) Gör ett överslag.<br>b) Är svaret rimligt? Om inte, vad är det rätta svaret?**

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

**b)** Svaret 26 775 kr är ungefär tio gånger så stort som överslaget, så det är inte rimligt. Troligen har decimaltecknet fallit bort, så att det står 45 i stället för 4,5. Rätt uträkning:

$$
4{,}5 \cdot 595 = 2\,677{,}50\ \mathrm{kr}
$$

**Svar:** Nej. Det rätta svaret är 2 677,50 kr.
:::
:::

::: variant fordon
**En bil behöver 4,3 liter motorolja som kostar 145 kr/liter. Alexander räknar ut priset med mobilen och får 6 235 kr.<br>a) Gör ett överslag.<br>b) Är svaret rimligt? Om inte, vad är det rätta svaret?**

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

**b)** Svaret 6 235 kr är ungefär tio gånger så stort som överslaget, så det är inte rimligt. Troligen har decimaltecknet fallit bort, så att det står 43 i stället för 4,3. Rätt uträkning:

$$
4{,}3 \cdot 145 = 623{,}50\ \mathrm{kr}
$$

**Svar:** Nej. Det rätta svaret är 623,50 kr.
:::
:::

::: variant frisor
**En hårförlängning tar 3,5 timmar och kostar 595 kr per timme. Ebba räknar ut priset med mobilen och får 20 825 kr.<br>a) Gör ett överslag.<br>b) Är svaret rimligt? Om inte, vad är det rätta svaret?**

::: handskrift
typ: ma1a-rimlighet
variant: frisor
:::

::: textlosning
**a)** Vi avrundar till tal som är lätta att räkna med:

$$
3{,}5 \cdot 595 \approx 4 \cdot 600 = 2\,400
$$

**Svar:** Ungefär 2 400 kr

**b)** Svaret 20 825 kr är ungefär tio gånger så stort som överslaget, så det är inte rimligt. Troligen har decimaltecknet fallit bort, så att det står 35 i stället för 3,5. Rätt uträkning:

$$
3{,}5 \cdot 595 = 2\,082{,}50\ \mathrm{kr}
$$

**Svar:** Nej. Det rätta svaret är 2 082,50 kr.
:::
:::

::: variant handel
**En kund köper 1,8 kg lösgodis som kostar 99 kr/kg. Adam räknar ut priset med mobilen och får 1 782 kr.<br>a) Gör ett överslag.<br>b) Är svaret rimligt? Om inte, vad är det rätta svaret?**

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

**b)** Svaret 1 782 kr är ungefär tio gånger så stort som överslaget, så det är inte rimligt. Troligen har decimaltecknet fallit bort, så att det står 18 i stället för 1,8. Rätt uträkning:

$$
1{,}8 \cdot 99 = 178{,}20\ \mathrm{kr}
$$

**Svar:** Nej. Det rätta svaret är 178,20 kr.
:::
:::

::: variant hotell
**Hotellet köper 2,8 kg kaffebönor som kostar 249 kr/kg. Selma räknar ut priset med mobilen och får 6 972 kr.<br>a) Gör ett överslag.<br>b) Är svaret rimligt? Om inte, vad är det rätta svaret?**

::: handskrift
typ: ma1a-rimlighet
variant: hotell
:::

::: textlosning
**a)** Vi avrundar till tal som är lätta att räkna med:

$$
2{,}8 \cdot 249 \approx 3 \cdot 250 = 750
$$

**Svar:** Ungefär 750 kr

**b)** Svaret 6 972 kr är ungefär tio gånger så stort som överslaget, så det är inte rimligt. Troligen har decimaltecknet fallit bort, så att det står 28 i stället för 2,8. Rätt uträkning:

$$
2{,}8 \cdot 249 = 697{,}20\ \mathrm{kr}
$$

**Svar:** Nej. Det rätta svaret är 697,20 kr.
:::
:::

::: variant industri
**Verkstaden köper 3,2 kg svetstråd som kostar 118 kr/kg. Viktor räknar ut priset med mobilen och får 3 776 kr.<br>a) Gör ett överslag.<br>b) Är svaret rimligt? Om inte, vad är det rätta svaret?**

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

**b)** Svaret 3 776 kr är ungefär tio gånger så stort som överslaget, så det är inte rimligt. Troligen har decimaltecknet fallit bort, så att det står 32 i stället för 3,2. Rätt uträkning:

$$
3{,}2 \cdot 118 = 377{,}60\ \mathrm{kr}
$$

**Svar:** Nej. Det rätta svaret är 377,60 kr.
:::
:::

::: variant natur
**Wilma köper 2,6 m³ planteringsjord som kostar 495 kr/m³. Hon räknar ut priset med mobilen och får 12 870 kr.<br>a) Gör ett överslag.<br>b) Är svaret rimligt? Om inte, vad är det rätta svaret?**

::: handskrift
typ: ma1a-rimlighet
variant: natur
:::

::: textlosning
**a)** Vi avrundar till tal som är lätta att räkna med:

$$
2{,}6 \cdot 495 \approx 3 \cdot 500 = 1\,500
$$

**Svar:** Ungefär 1 500 kr

**b)** Svaret 12 870 kr är ungefär tio gånger så stort som överslaget, så det är inte rimligt. Troligen har decimaltecknet fallit bort, så att det står 26 i stället för 2,6. Rätt uträkning:

$$
2{,}6 \cdot 495 = 1\,287\ \mathrm{kr}
$$

**Svar:** Nej. Det rätta svaret är 1 287 kr.
:::
:::

::: variant restaurang
**Köket köper 4,8 kg lax som kostar 189 kr/kg. Noel räknar ut priset med mobilen och får 9 072 kr.<br>a) Gör ett överslag.<br>b) Är svaret rimligt? Om inte, vad är det rätta svaret?**

::: handskrift
typ: ma1a-rimlighet
variant: restaurang
:::

::: textlosning
**a)** Vi avrundar till tal som är lätta att räkna med:

$$
4{,}8 \cdot 189 \approx 5 \cdot 200 = 1\,000
$$

**Svar:** Ungefär 1 000 kr

**b)** Svaret 9 072 kr är ungefär tio gånger så stort som överslaget, så det är inte rimligt. Troligen har decimaltecknet fallit bort, så att det står 48 i stället för 4,8. Rätt uträkning:

$$
4{,}8 \cdot 189 = 907{,}20\ \mathrm{kr}
$$

**Svar:** Nej. Det rätta svaret är 907,20 kr.
:::
:::

::: variant vvs
**Tilda behöver 7,2 m avloppsrör som kostar 56 kr/m. Hon räknar ut priset med mobilen och får 4 032 kr.<br>a) Gör ett överslag.<br>b) Är svaret rimligt? Om inte, vad är det rätta svaret?**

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

**b)** Svaret 4 032 kr är ungefär tio gånger så stort som överslaget, så det är inte rimligt. Troligen har decimaltecknet fallit bort, så att det står 72 i stället för 7,2. Rätt uträkning:

$$
7{,}2 \cdot 56 = 403{,}20\ \mathrm{kr}
$$

**Svar:** Nej. Det rätta svaret är 403,20 kr.
:::
:::

::: variant vard
**En läkemedelspump ger 2,2 ml i timmen. Yusuf räknar med mobilen ut hur mycket pumpen ger på 19 timmar och får 418 ml.<br>a) Gör ett överslag.<br>b) Är svaret rimligt? Om inte, vad är det rätta svaret?**

::: handskrift
typ: ma1a-rimlighet
variant: vard
:::

::: textlosning
**a)** Vi avrundar till tal som är lätta att räkna med:

$$
2{,}2 \cdot 19 \approx 2 \cdot 20 = 40
$$

**Svar:** Ungefär 40 ml

**b)** Svaret 418 ml är ungefär tio gånger så stort som överslaget, så det är inte rimligt. Troligen har decimaltecknet fallit bort, så att det står 22 i stället för 2,2. Rätt uträkning:

$$
2{,}2 \cdot 19 = 41{,}8\ \mathrm{ml}
$$

**Svar:** Nej. Det rätta svaret är 41,8 ml.
:::
:::
:::

::: sammanfattning "Sammanfattning"
::: sampunkt "Avrundning"
- Nästa siffra 0–4: nedåt. Nästa siffra 5–9: uppåt.
- $4{,}738 \approx 4{,}7$ (en decimal)
- Tecknet $\approx$ betyder ungefär lika med.
:::

::: sampunkt "Nollor"
- Heltal fylls ut med nollor: $48\,627 \approx 49\,000$
- Rätt antal decimaler skrivs ut: $3{,}96 \approx 4{,}0$
:::

::: sampunkt "Överslag"
- Avrunda till tal som är lätta att räkna med.
- Räkna i huvudet.
- $19 \cdot 395 \approx 20 \cdot 400 = 8\,000$
:::

::: sampunkt "Rimlighet"
- Jämför svaret med ett överslag.
- Tänk på vad svaret betyder.
- Tio gånger för stort: ett decimaltecken kan ha fallit bort.
:::
:::
