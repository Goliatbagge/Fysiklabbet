---
id: ma1a-8.5
title: 'Undersökningar: urval, felkällor, felmarginal och signifikans'
course: Matematik nivå 1a
chapter: Sannolikhet och statistik
chapterNumber: 8
section: '8.5'
---

# Undersökningar: urval, felkällor, felmarginal och signifikans

Hur nöjda är kunderna? Hur många av detaljerna är felaktiga? Ofta går
det inte att fråga eller kontrollera alla. Då gör man en undersökning
med ett urval, och då måste man veta hur säkert resultatet är.

## Population och urval

Den grupp som undersökningen handlar om kallas **population**. Det kan
vara alla invånare i en kommun, alla kunder eller alla detaljer i en
tillverkning.

- I en **totalundersökning** undersöks hela populationen.
- I en **stickprovsundersökning** undersöks bara en del, ett
  **stickprov**. Det går snabbare och kostar mindre.

Hur stickprovet väljs kallas **urval**. Ett **slumpmässigt urval**, där
alla i populationen har samma chans att komma med, ger bäst bild av
hela populationen.

## Felkällor

Det som kan göra resultatet fel kallas **felkällor**:

- **Urvalsfel**: stickprovet liknar inte populationen. Den som frågar
  bara de som står i kö till ett gym får för många som tränar.
- **Ledande fråga**: frågan styr svaret. ”Visst är vår service bra?”
  är ledande, ”Vad tycker du om vår service?” är det inte.
- **Bortfall**: några svarar inte. Om de som inte svarar tycker
  annorlunda blir resultatet fel.
- **Mätfel**: något mäts fel, till exempel med en våg som visar fel.

::: exempel "Exempel 1 — Granska en undersökning"
hjälpmedel: utan
**Ett gym vill veta hur ofta invånarna i kommunen tränar. De frågar 150 personer som kommer ut från gymmet: ”Du tränar väl minst två gånger i veckan?”<br>a) Vilken är populationen?<br>b) Ange två felkällor i undersökningen.**

::: handskrift
typ: ma1a-felkallor
:::

::: textlosning
**a)** Undersökningen ska säga något om invånarna i kommunen.

**Svar:** Kommunens invånare

**b)** De som kommer ut från gymmet tränar oftare än andra invånare, så
stickprovet liknar inte populationen. Frågan börjar med ”Du tränar
väl”, och det styr svaret mot ja.

**Svar:** Urvalsfel, eftersom bara personer vid gymmet tillfrågas, och
en ledande fråga.
:::
:::

## Felmarginal

Ett annat stickprov hade gett ett lite annat resultat. Hur mycket
resultatet kan variera på grund av slumpen anges med en **felmarginal**,
i procentenheter. Med formeln nedan ligger den verkliga andelen i
95 % av alla undersökningar inom felmarginalen från resultatet.

::: formel "Felmarginal"
$$ f = 1{,}96 \cdot \sqrt{\frac{p(100 - p)}{n}} $$

där

- $f$ = felmarginal i procentenheter
- $p$ = andelen i procent
- $n$ = antalet i stickprovet
:::

Resultatet plus och minus felmarginalen kallas **konfidensintervall**.
Fler i stickprovet ger en mindre felmarginal, men fyra gånger så många
behövs för att felmarginalen ska bli hälften så stor.

::: exempel "Exempel 2 — Hur säkert är resultatet?"
hjälpmedel: räknare
::: variant standard
**Kommunen frågade 400 slumpvis utvalda invånare om de vill ha fler cykelbanor. 140 svarade ja.<br>a) Hur stor andel är som vill ha fler cykelbanor?<br>b) Beräkna felmarginalen med formeln.<br>c) Mellan vilka värden ligger andelen med 95 % säkerhet?**

::: handskrift
typ: ma1a-felmarg
variant: standard
:::

::: textlosning
**a)** Andelen är antalet delat med hela stickprovet:

$$ \dfrac{140}{400} = 0{,}35 = 35\ \% $$

**Svar:** 35 %

**b)** Formeln för felmarginalen:

$$ f = 1{,}96 \cdot \sqrt{\dfrac{p(100 - p)}{n}} $$

$$ \left[\begin{array}{l} p = 35 \\ n = 400 \end{array}\right. $$

Insättning:

$$ f = 1{,}96 \cdot \sqrt{\dfrac{35(100 - 35)}{400}} = 1{,}96 \cdot \sqrt{5{,}6875} = 4{,}6743\ldots \approx 4{,}7 $$

**Svar:** 4,7 procentenheter

**c)** Resultatet plus och minus felmarginalen:

$$ \left[\begin{array}{l} 35 - 4{,}7 = 30{,}3 \\ 35 + 4{,}7 = 39{,}7 \end{array}\right. $$

**Svar:** Mellan 30,3 % och 39,7 %
:::
:::

::: variant barn
**I kommunens föräldraenkät svarade 400 föräldrar med barn på fritidshem. 300 av dem var nöjda med verksamheten.<br>a) Hur stor andel är nöjda föräldrar?<br>b) Beräkna felmarginalen med formeln.<br>c) Mellan vilka värden ligger andelen med 95 % säkerhet?**

::: handskrift
typ: ma1a-felmarg
variant: barn
:::

::: textlosning
**a)** Andelen är antalet delat med hela stickprovet:

$$ \dfrac{300}{400} = 0{,}75 = 75\ \% $$

**Svar:** 75 %

**b)** Formeln för felmarginalen:

$$ f = 1{,}96 \cdot \sqrt{\dfrac{p(100 - p)}{n}} $$

$$ \left[\begin{array}{l} p = 75 \\ n = 400 \end{array}\right. $$

Insättning:

$$ f = 1{,}96 \cdot \sqrt{\dfrac{75(100 - 75)}{400}} = 1{,}96 \cdot \sqrt{4{,}6875} = 4{,}2435\ldots \approx 4{,}2 $$

**Svar:** 4,2 procentenheter

**c)** Resultatet plus och minus felmarginalen:

$$ \left[\begin{array}{l} 75 - 4{,}2 = 70{,}8 \\ 75 + 4{,}2 = 79{,}2 \end{array}\right. $$

**Svar:** Mellan 70,8 % och 79,2 %
:::
:::

::: variant bygg
**Efter en stor renovering frågade bostadsbolaget 625 slumpvis utvalda hyresgäster vad de tyckte. 500 var nöjda med arbetet.<br>a) Hur stor andel är nöjda hyresgäster?<br>b) Beräkna felmarginalen med formeln.<br>c) Mellan vilka värden ligger andelen med 95 % säkerhet?**

::: handskrift
typ: ma1a-felmarg
variant: bygg
:::

::: textlosning
**a)** Andelen är antalet delat med hela stickprovet:

$$ \dfrac{500}{625} = 0{,}8 = 80\ \% $$

**Svar:** 80 %

**b)** Formeln för felmarginalen:

$$ f = 1{,}96 \cdot \sqrt{\dfrac{p(100 - p)}{n}} $$

$$ \left[\begin{array}{l} p = 80 \\ n = 625 \end{array}\right. $$

Insättning:

$$ f = 1{,}96 \cdot \sqrt{\dfrac{80(100 - 80)}{625}} = 1{,}96 \cdot \sqrt{2{,}56} = 3{,}136 \approx 3{,}1 $$

**Svar:** 3,1 procentenheter

**c)** Resultatet plus och minus felmarginalen:

$$ \left[\begin{array}{l} 80 - 3{,}1 = 76{,}9 \\ 80 + 3{,}1 = 83{,}1 \end{array}\right. $$

**Svar:** Mellan 76,9 % och 83,1 %
:::
:::

::: variant el
**Ett solcellsföretag frågade 400 kunder ett år efter installationen. 280 var nöjda med hur mycket el anläggningen gav.<br>a) Hur stor andel är nöjda kunder?<br>b) Beräkna felmarginalen med formeln.<br>c) Mellan vilka värden ligger andelen med 95 % säkerhet?**

::: handskrift
typ: ma1a-felmarg
variant: el
:::

::: textlosning
**a)** Andelen är antalet delat med hela stickprovet:

$$ \dfrac{280}{400} = 0{,}7 = 70\ \% $$

**Svar:** 70 %

**b)** Formeln för felmarginalen:

$$ f = 1{,}96 \cdot \sqrt{\dfrac{p(100 - p)}{n}} $$

$$ \left[\begin{array}{l} p = 70 \\ n = 400 \end{array}\right. $$

Insättning:

$$ f = 1{,}96 \cdot \sqrt{\dfrac{70(100 - 70)}{400}} = 1{,}96 \cdot \sqrt{5{,}25} = 4{,}4909\ldots \approx 4{,}5 $$

**Svar:** 4,5 procentenheter

**c)** Resultatet plus och minus felmarginalen:

$$ \left[\begin{array}{l} 70 - 4{,}5 = 65{,}5 \\ 70 + 4{,}5 = 74{,}5 \end{array}\right. $$

**Svar:** Mellan 65,5 % och 74,5 %
:::
:::

::: variant fordon
**En verkstad skickade en kundenkät. Av 400 kunder som svarade skulle 320 rekommendera verkstaden till en vän.<br>a) Hur stor andel är som skulle rekommendera verkstaden?<br>b) Beräkna felmarginalen med formeln.<br>c) Mellan vilka värden ligger andelen med 95 % säkerhet?**

::: handskrift
typ: ma1a-felmarg
variant: fordon
:::

::: textlosning
**a)** Andelen är antalet delat med hela stickprovet:

$$ \dfrac{320}{400} = 0{,}8 = 80\ \% $$

**Svar:** 80 %

**b)** Formeln för felmarginalen:

$$ f = 1{,}96 \cdot \sqrt{\dfrac{p(100 - p)}{n}} $$

$$ \left[\begin{array}{l} p = 80 \\ n = 400 \end{array}\right. $$

Insättning:

$$ f = 1{,}96 \cdot \sqrt{\dfrac{80(100 - 80)}{400}} = 1{,}96 \cdot \sqrt{4} = 3{,}92 \approx 3{,}9 $$

**Svar:** 3,9 procentenheter

**c)** Resultatet plus och minus felmarginalen:

$$ \left[\begin{array}{l} 80 - 3{,}9 = 76{,}1 \\ 80 + 3{,}9 = 83{,}9 \end{array}\right. $$

**Svar:** Mellan 76,1 % och 83,9 %
:::
:::

::: variant frisor
**En salongskedja frågade 400 kunder. 340 var nöjda med sitt senaste besök.<br>a) Hur stor andel är nöjda kunder?<br>b) Beräkna felmarginalen med formeln.<br>c) Mellan vilka värden ligger andelen med 95 % säkerhet?**

::: handskrift
typ: ma1a-felmarg
variant: frisor
:::

::: textlosning
**a)** Andelen är antalet delat med hela stickprovet:

$$ \dfrac{340}{400} = 0{,}85 = 85\ \% $$

**Svar:** 85 %

**b)** Formeln för felmarginalen:

$$ f = 1{,}96 \cdot \sqrt{\dfrac{p(100 - p)}{n}} $$

$$ \left[\begin{array}{l} p = 85 \\ n = 400 \end{array}\right. $$

Insättning:

$$ f = 1{,}96 \cdot \sqrt{\dfrac{85(100 - 85)}{400}} = 1{,}96 \cdot \sqrt{3{,}1875} = 3{,}4993\ldots \approx 3{,}5 $$

**Svar:** 3,5 procentenheter

**c)** Resultatet plus och minus felmarginalen:

$$ \left[\begin{array}{l} 85 - 3{,}5 = 81{,}5 \\ 85 + 3{,}5 = 88{,}5 \end{array}\right. $$

**Svar:** Mellan 81,5 % och 88,5 %
:::
:::

::: variant handel
**En butikskedja frågade 2 500 slumpvis utvalda kunder. 1 625 hittade allt de skulle handla.<br>a) Hur stor andel är kunder som hittade allt?<br>b) Beräkna felmarginalen med formeln.<br>c) Mellan vilka värden ligger andelen med 95 % säkerhet?**

::: handskrift
typ: ma1a-felmarg
variant: handel
:::

::: textlosning
**a)** Andelen är antalet delat med hela stickprovet:

$$ \dfrac{1\,625}{2\,500} = 0{,}65 = 65\ \% $$

**Svar:** 65 %

**b)** Formeln för felmarginalen:

$$ f = 1{,}96 \cdot \sqrt{\dfrac{p(100 - p)}{n}} $$

$$ \left[\begin{array}{l} p = 65 \\ n = 2\,500 \end{array}\right. $$

Insättning:

$$ f = 1{,}96 \cdot \sqrt{\dfrac{65(100 - 65)}{2\,500}} = 1{,}96 \cdot \sqrt{0{,}91} = 1{,}8697\ldots \approx 1{,}9 $$

**Svar:** 1,9 procentenheter

**c)** Resultatet plus och minus felmarginalen:

$$ \left[\begin{array}{l} 65 - 1{,}9 = 63{,}1 \\ 65 + 1{,}9 = 66{,}9 \end{array}\right. $$

**Svar:** Mellan 63,1 % och 66,9 %
:::
:::

::: variant hotell
**Ett hotell skickade en enkät efter utcheckningen. Av 1 000 gäster som svarade gav 700 frukosten betyget bra.<br>a) Hur stor andel är gäster som tyckte frukosten var bra?<br>b) Beräkna felmarginalen med formeln.<br>c) Mellan vilka värden ligger andelen med 95 % säkerhet?**

::: handskrift
typ: ma1a-felmarg
variant: hotell
:::

::: textlosning
**a)** Andelen är antalet delat med hela stickprovet:

$$ \dfrac{700}{1\,000} = 0{,}7 = 70\ \% $$

**Svar:** 70 %

**b)** Formeln för felmarginalen:

$$ f = 1{,}96 \cdot \sqrt{\dfrac{p(100 - p)}{n}} $$

$$ \left[\begin{array}{l} p = 70 \\ n = 1\,000 \end{array}\right. $$

Insättning:

$$ f = 1{,}96 \cdot \sqrt{\dfrac{70(100 - 70)}{1\,000}} = 1{,}96 \cdot \sqrt{2{,}1} = 2{,}8403\ldots \approx 2{,}8 $$

**Svar:** 2,8 procentenheter

**c)** Resultatet plus och minus felmarginalen:

$$ \left[\begin{array}{l} 70 - 2{,}8 = 67{,}2 \\ 70 + 2{,}8 = 72{,}8 \end{array}\right. $$

**Svar:** Mellan 67,2 % och 72,8 %
:::
:::

::: variant industri
**I ett stickprov på 400 detaljer ur en stor tillverkningsomgång var 20 felaktiga.<br>a) Hur stor andel är felaktiga detaljer?<br>b) Beräkna felmarginalen med formeln.<br>c) Mellan vilka värden ligger andelen med 95 % säkerhet?**

::: handskrift
typ: ma1a-felmarg
variant: industri
:::

::: textlosning
**a)** Andelen är antalet delat med hela stickprovet:

$$ \dfrac{20}{400} = 0{,}05 = 5\ \% $$

**Svar:** 5 %

**b)** Formeln för felmarginalen:

$$ f = 1{,}96 \cdot \sqrt{\dfrac{p(100 - p)}{n}} $$

$$ \left[\begin{array}{l} p = 5 \\ n = 400 \end{array}\right. $$

Insättning:

$$ f = 1{,}96 \cdot \sqrt{\dfrac{5(100 - 5)}{400}} = 1{,}96 \cdot \sqrt{1{,}1875} = 2{,}1359\ldots \approx 2{,}1 $$

**Svar:** 2,1 procentenheter

**c)** Resultatet plus och minus felmarginalen:

$$ \left[\begin{array}{l} 5 - 2{,}1 = 2{,}9 \\ 5 + 2{,}1 = 7{,}1 \end{array}\right. $$

**Svar:** Mellan 2,9 % och 7,1 %
:::
:::

::: variant natur
**Vid en inventering i ett skogsområde undersöktes 400 slumpvis utvalda granar. 96 var angripna av granbarkborre.<br>a) Hur stor andel är angripna granar?<br>b) Beräkna felmarginalen med formeln.<br>c) Mellan vilka värden ligger andelen med 95 % säkerhet?**

::: handskrift
typ: ma1a-felmarg
variant: natur
:::

::: textlosning
**a)** Andelen är antalet delat med hela stickprovet:

$$ \dfrac{96}{400} = 0{,}24 = 24\ \% $$

**Svar:** 24 %

**b)** Formeln för felmarginalen:

$$ f = 1{,}96 \cdot \sqrt{\dfrac{p(100 - p)}{n}} $$

$$ \left[\begin{array}{l} p = 24 \\ n = 400 \end{array}\right. $$

Insättning:

$$ f = 1{,}96 \cdot \sqrt{\dfrac{24(100 - 24)}{400}} = 1{,}96 \cdot \sqrt{4{,}56} = 4{,}1854\ldots \approx 4{,}2 $$

**Svar:** 4,2 procentenheter

**c)** Resultatet plus och minus felmarginalen:

$$ \left[\begin{array}{l} 24 - 4{,}2 = 19{,}8 \\ 24 + 4{,}2 = 28{,}2 \end{array}\right. $$

**Svar:** Mellan 19,8 % och 28,2 %
:::
:::

::: variant restaurang
**En restaurangkedja frågade 500 gäster. 410 var nöjda med maten.<br>a) Hur stor andel är nöjda gäster?<br>b) Beräkna felmarginalen med formeln.<br>c) Mellan vilka värden ligger andelen med 95 % säkerhet?**

::: handskrift
typ: ma1a-felmarg
variant: restaurang
:::

::: textlosning
**a)** Andelen är antalet delat med hela stickprovet:

$$ \dfrac{410}{500} = 0{,}82 = 82\ \% $$

**Svar:** 82 %

**b)** Formeln för felmarginalen:

$$ f = 1{,}96 \cdot \sqrt{\dfrac{p(100 - p)}{n}} $$

$$ \left[\begin{array}{l} p = 82 \\ n = 500 \end{array}\right. $$

Insättning:

$$ f = 1{,}96 \cdot \sqrt{\dfrac{82(100 - 82)}{500}} = 1{,}96 \cdot \sqrt{2{,}952} = 3{,}3676\ldots \approx 3{,}4 $$

**Svar:** 3,4 procentenheter

**c)** Resultatet plus och minus felmarginalen:

$$ \left[\begin{array}{l} 82 - 3{,}4 = 78{,}6 \\ 82 + 3{,}4 = 85{,}4 \end{array}\right. $$

**Svar:** Mellan 78,6 % och 85,4 %
:::
:::

::: variant vvs
**Ett bostadsbolag kontrollerade ett stickprov på 400 av sina lägenheter. 48 hade en droppande kran.<br>a) Hur stor andel är lägenheter med droppande kran?<br>b) Beräkna felmarginalen med formeln.<br>c) Mellan vilka värden ligger andelen med 95 % säkerhet?**

::: handskrift
typ: ma1a-felmarg
variant: vvs
:::

::: textlosning
**a)** Andelen är antalet delat med hela stickprovet:

$$ \dfrac{48}{400} = 0{,}12 = 12\ \% $$

**Svar:** 12 %

**b)** Formeln för felmarginalen:

$$ f = 1{,}96 \cdot \sqrt{\dfrac{p(100 - p)}{n}} $$

$$ \left[\begin{array}{l} p = 12 \\ n = 400 \end{array}\right. $$

Insättning:

$$ f = 1{,}96 \cdot \sqrt{\dfrac{12(100 - 12)}{400}} = 1{,}96 \cdot \sqrt{2{,}64} = 3{,}1846\ldots \approx 3{,}2 $$

**Svar:** 3,2 procentenheter

**c)** Resultatet plus och minus felmarginalen:

$$ \left[\begin{array}{l} 12 - 3{,}2 = 8{,}8 \\ 12 + 3{,}2 = 15{,}2 \end{array}\right. $$

**Svar:** Mellan 8,8 % och 15,2 %
:::
:::

::: variant vard
**I en patientenkät svarade 500 patienter. 425 tyckte att de blev bemötta med respekt.<br>a) Hur stor andel är patienter som kände sig bemötta med respekt?<br>b) Beräkna felmarginalen med formeln.<br>c) Mellan vilka värden ligger andelen med 95 % säkerhet?**

::: handskrift
typ: ma1a-felmarg
variant: vard
:::

::: textlosning
**a)** Andelen är antalet delat med hela stickprovet:

$$ \dfrac{425}{500} = 0{,}85 = 85\ \% $$

**Svar:** 85 %

**b)** Formeln för felmarginalen:

$$ f = 1{,}96 \cdot \sqrt{\dfrac{p(100 - p)}{n}} $$

$$ \left[\begin{array}{l} p = 85 \\ n = 500 \end{array}\right. $$

Insättning:

$$ f = 1{,}96 \cdot \sqrt{\dfrac{85(100 - 85)}{500}} = 1{,}96 \cdot \sqrt{2{,}55} = 3{,}1299\ldots \approx 3{,}1 $$

**Svar:** 3,1 procentenheter

**c)** Resultatet plus och minus felmarginalen:

$$ \left[\begin{array}{l} 85 - 3{,}1 = 81{,}9 \\ 85 + 3{,}1 = 88{,}1 \end{array}\right. $$

**Svar:** Mellan 81,9 % och 88,1 %
:::
:::
:::

## Signifikans

Om två undersökningar ger olika resultat kan skillnaden bero på slumpen.
En förändring kallas **signifikant**, eller statistiskt säkerställd, om
den är för stor för att slumpen ska kunna förklara den. En tumregel är
att förändringen ska vara större än felmarginalen.

::: exempel "Exempel 3 — Har det blivit fler?"
hjälpmedel: utan
**I en undersökning med 1 000 personer svarade 32 % att de cyklar till jobbet. Felmarginalen var 2,9 procentenheter. Ett år senare gjordes samma undersökning igen.<br>a) Nu svarade 36 %. Är ökningen statistiskt säkerställd?<br>b) Är ökningen statistiskt säkerställd om det i stället hade blivit 34 %?**

::: handskrift
typ: ma1a-signifikans
:::

::: textlosning
**a)** Ökningen är

$$ 36 - 32 = 4 \text{ procentenheter} $$

Det är mer än felmarginalen, 2,9 procentenheter.

**Svar:** Ja, ökningen är större än felmarginalen.

**b)** Ökningen är

$$ 34 - 32 = 2 \text{ procentenheter} $$

Det är mindre än felmarginalen, så ökningen kan bero på slumpen i
urvalet.

**Svar:** Nej, ökningen är mindre än felmarginalen.
:::
:::

::: sammanfattning "Sammanfattning"
::: sampunkt "Population och urval"
- Population: hela gruppen undersökningen gäller.
- Stickprov: den del som undersöks.
- Slumpmässigt urval ger bäst bild.
:::

::: sampunkt "Felkällor"
- Urvalsfel: stickprovet liknar inte populationen.
- Ledande fråga, bortfall och mätfel.
:::

::: sampunkt "Felmarginal"
- $f = 1{,}96 \cdot \sqrt{\dfrac{p(100 - p)}{n}}$
- Konfidensintervall: resultatet $\pm f$.
- Fler i stickprovet ger mindre felmarginal.
:::

::: sampunkt "Signifikans"
- Signifikant: för stor förändring för att vara slump.
- Tumregel: förändringen är större än felmarginalen.
:::
:::
