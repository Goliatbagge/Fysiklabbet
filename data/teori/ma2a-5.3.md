---
id: ma2a-5.3
title: Standardavvikelse
course: Matematik nivå 2a
chapter: Statistik
chapterNumber: 5
section: '5.3'
---

# Standardavvikelse

Variationsbredden bygger bara på två av värdena. **Standardavvikelsen** tar hänsyn till alla värden och är
det spridningsmått som används mest.

Vi tittar igen på Aminas och Eriks pilkast. Båda har medelvärdet 20 poäng. Ett värde minus medelvärdet kallas
**avvikelse**. Kastet på 24 poäng har avvikelsen $24 - 20 = 4$, och kastet på 16 poäng har avvikelsen
$16 - 20 = -4$.

::: figur
<svg viewBox="-19 -28 257 340" width="355" height="469" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="Avvikelserna från medelvärdet 20 för fem kast. Aminas avvikelser är −4, −2, 0, 2 och 4. Eriks avvikelser är −16, −8, 0, 8 och 16.">
<text x="-8" y="-14" font-size="14" text-anchor="start" fill="#1d2733" font-weight="600">Amina</text>
<line x1="94" y1="6" x2="75.2" y2="6" stroke="#1f5fae" stroke-width="3"/>
<circle cx="75.2" cy="6" r="4.4" fill="#1f5fae"/>
<text x="66.2" y="11" font-size="14" text-anchor="end" fill="#1d2733">−4</text>
<line x1="94" y1="25" x2="84.6" y2="25" stroke="#1f5fae" stroke-width="3"/>
<circle cx="84.6" cy="25" r="4.4" fill="#1f5fae"/>
<text x="75.6" y="30" font-size="14" text-anchor="end" fill="#1d2733">−2</text>
<circle cx="94" cy="44" r="4.4" fill="#1f5fae"/>
<text x="103" y="49" font-size="14" text-anchor="start" fill="#1d2733">0</text>
<line x1="94" y1="63" x2="103.4" y2="63" stroke="#1f5fae" stroke-width="3"/>
<circle cx="103.4" cy="63" r="4.4" fill="#1f5fae"/>
<text x="112.4" y="68" font-size="14" text-anchor="start" fill="#1d2733">+2</text>
<line x1="94" y1="82" x2="112.8" y2="82" stroke="#1f5fae" stroke-width="3"/>
<circle cx="112.8" cy="82" r="4.4" fill="#1f5fae"/>
<text x="121.8" y="87" font-size="14" text-anchor="start" fill="#1d2733">+4</text>
<line x1="94" y1="112" x2="94" y2="-7" stroke="#c2410c" stroke-width="2" stroke-dasharray="5 3"/>
<line x1="0" y1="112" x2="226" y2="112" stroke="#2b3a4a" stroke-width="1.6"/>
<polygon points="234,112 225,107.5 225,116.5" fill="#2b3a4a"/>
<line x1="0" y1="108" x2="0" y2="116" stroke="#2b3a4a" stroke-width="1.6"/>
<text x="0" y="131" font-size="14" text-anchor="middle" fill="#1d2733">0</text>
<line x1="47" y1="108" x2="47" y2="116" stroke="#2b3a4a" stroke-width="1.6"/>
<text x="47" y="131" font-size="14" text-anchor="middle" fill="#1d2733">10</text>
<line x1="94" y1="108" x2="94" y2="116" stroke="#2b3a4a" stroke-width="1.6"/>
<text x="94" y="131" font-size="14" text-anchor="middle" fill="#1d2733">20</text>
<line x1="141" y1="108" x2="141" y2="116" stroke="#2b3a4a" stroke-width="1.6"/>
<text x="141" y="131" font-size="14" text-anchor="middle" fill="#1d2733">30</text>
<line x1="188" y1="108" x2="188" y2="116" stroke="#2b3a4a" stroke-width="1.6"/>
<text x="188" y="131" font-size="14" text-anchor="middle" fill="#1d2733">40</text>
<text x="234" y="103" font-size="14" text-anchor="end" fill="#1d2733">poäng</text>
<text x="-8" y="161" font-size="14" text-anchor="start" fill="#1d2733" font-weight="600">Erik</text>
<line x1="94" y1="181" x2="18.8" y2="181" stroke="#1f5fae" stroke-width="3"/>
<circle cx="18.8" cy="181" r="4.4" fill="#1f5fae"/>
<text x="9.8" y="186" font-size="14" text-anchor="end" fill="#1d2733">−16</text>
<line x1="94" y1="200" x2="56.4" y2="200" stroke="#1f5fae" stroke-width="3"/>
<circle cx="56.4" cy="200" r="4.4" fill="#1f5fae"/>
<text x="47.4" y="205" font-size="14" text-anchor="end" fill="#1d2733">−8</text>
<circle cx="94" cy="219" r="4.4" fill="#1f5fae"/>
<text x="103" y="224" font-size="14" text-anchor="start" fill="#1d2733">0</text>
<line x1="94" y1="238" x2="131.6" y2="238" stroke="#1f5fae" stroke-width="3"/>
<circle cx="131.6" cy="238" r="4.4" fill="#1f5fae"/>
<text x="140.6" y="243" font-size="14" text-anchor="start" fill="#1d2733">+8</text>
<line x1="94" y1="257" x2="169.2" y2="257" stroke="#1f5fae" stroke-width="3"/>
<circle cx="169.2" cy="257" r="4.4" fill="#1f5fae"/>
<text x="178.2" y="262" font-size="14" text-anchor="start" fill="#1d2733">+16</text>
<line x1="94" y1="287" x2="94" y2="168" stroke="#c2410c" stroke-width="2" stroke-dasharray="5 3"/>
<line x1="0" y1="287" x2="226" y2="287" stroke="#2b3a4a" stroke-width="1.6"/>
<polygon points="234,287 225,282.5 225,291.5" fill="#2b3a4a"/>
<line x1="0" y1="283" x2="0" y2="291" stroke="#2b3a4a" stroke-width="1.6"/>
<text x="0" y="306" font-size="14" text-anchor="middle" fill="#1d2733">0</text>
<line x1="47" y1="283" x2="47" y2="291" stroke="#2b3a4a" stroke-width="1.6"/>
<text x="47" y="306" font-size="14" text-anchor="middle" fill="#1d2733">10</text>
<line x1="94" y1="283" x2="94" y2="291" stroke="#2b3a4a" stroke-width="1.6"/>
<text x="94" y="306" font-size="14" text-anchor="middle" fill="#1d2733">20</text>
<line x1="141" y1="283" x2="141" y2="291" stroke="#2b3a4a" stroke-width="1.6"/>
<text x="141" y="306" font-size="14" text-anchor="middle" fill="#1d2733">30</text>
<line x1="188" y1="283" x2="188" y2="291" stroke="#2b3a4a" stroke-width="1.6"/>
<text x="188" y="306" font-size="14" text-anchor="middle" fill="#1d2733">40</text>
<text x="234" y="278" font-size="14" text-anchor="end" fill="#1d2733">poäng</text>
</svg>

De blå strecken visar hur långt varje kast ligger från medelvärdet.
:::

Avvikelserna åt vänster och åt höger tar ut varandra. Summan av alla avvikelser är alltid 0.

::: formel "Standardavvikelse"
**Standardavvikelsen** visar hur långt från medelvärdet värdena brukar ligga. Den har samma enhet som värdena.

- **Liten standardavvikelse:** värdena ligger nära medelvärdet.
- **Stor standardavvikelse:** värdena är utspridda.
- **Standardavvikelsen 0:** alla värden är lika stora.
:::

Aminas standardavvikelse är ungefär 2,8 poäng och Eriks ungefär 11,3 poäng. Aminas kast är alltså jämnare.

I många yrken ska resultatet bli så jämnt som möjligt, till exempel när man kapar brädor, väger upp portioner
eller fyller förpackningar. Då ska standardavvikelsen vara liten.

::: exempel "Exempel 1 — Jämföra utan att beräkna (Grund)"
hjälpmedel: utan
**Ordna datamängderna efter standardavvikelse, den minsta först. Motivera utan att beräkna standardavvikelserna.<br>A: 98, 99, 100, 101, 102<br>B: 10, 20, 30, 40, 50<br>C: 7, 7, 7, 7, 7**

::: handskrift
typ: ma2a-stdjamfor
:::

::: textlosning
Vi bestämmer medelvärdet och ser hur långt från det värdena ligger.

A har medelvärdet 100. Värdena ligger högst 2 från medelvärdet.

B har medelvärdet 30. Värdena ligger upp till 20 från medelvärdet.

C har medelvärdet 7. Alla värden är lika, så standardavvikelsen är 0.

Värdena i A är störst, men de ligger tätt. Det är avståndet till medelvärdet som avgör, inte hur stora värdena är.

**Svar:** C, A, B
:::
:::

## Hela gruppen eller ett stickprov

Ibland undersöks alla i en grupp. Det kallas **totalundersökning**. Ibland undersöks bara några av dem, till
exempel 20 av 500 skruvar. De utvalda är ett **stickprov**.

::: formel "Två beteckningar"
- $\sigma$ (sigma) är standardavvikelsen när **hela gruppen** undersöks.
- $s$ är standardavvikelsen när ett **stickprov** undersöks.
:::

Ett stickprov missar ofta de mest ovanliga värdena. Därför räknas $s$ fram så att det blir lite större än
$\sigma$.

Säger uppgiften inget om ett stickprov använder vi $\sigma$.

## Digitala verktyg

::: tips "Standardavvikelse i GeoGebra"
1. Öppna menyn och välj *Perspektiv* och sedan *Kalkylblad*.
2. Skriv värdena i en kolumn och markera dem. Decimaltal skrivs med punkt.
3. Klicka på ikonen med blå staplar och välj *Envariabelanalys*.
4. Klicka på knappen ”Visa statistik”, som har symbolen Σx.
5. Läs av medelvärdet vid Medel och standardavvikelsen vid $\sigma$ eller $s$.
:::

I tabellen står också $n$, antalet värden. Kontrollera att det stämmer, så vet du att alla värden kom med.

I ett kalkylprogram, till exempel Excel, skriver man värdena i en kolumn och sedan en formel i en tom cell. Här
står åtta värden i cellerna A1 till A8:

| Formel | Ger |
|---|---|
| `=MEDEL(A1:A8)` | medelvärdet |
| `=STDAV.P(A1:A8)` | $\sigma$ |
| `=STDAV.S(A1:A8)` | $s$ |

::: kuriosa "Hur räknar verktyget?"
Aminas avvikelser är $-4$, $-2$, 0, 2 och 4. Verktyget gör så här:

1. Kvadrerar avvikelserna, så att alla blir positiva eller 0: 16, 4, 0, 4 och 16.
2. Bestämmer medelvärdet av kvadraterna:

$$
\dfrac{16 + 4 + 0 + 4 + 16}{5} = 8
$$

3. Drar roten ur:

$$
\sigma = \sqrt{8} \approx 2{,}8
$$

För ett stickprov delas summan med 4 i stället för 5, alltså med ett mindre än antalet värden. Då blir $s$ lite
större än $\sigma$.
:::

::: exempel "Exempel 2 — Jämna resultat (Mellan)"
hjälpmedel: geogebra
::: variant standard
**Åtta elever skrev ett prov med högst 32 poäng. Resultaten i poäng var<br>18, 25, 22, 30, 15, 24, 27 och 23<br>a) Bestäm medelvärdet och standardavvikelsen. Avrunda standardavvikelsen till en decimal.<br>b) I en annan grupp var medelvärdet också 23 poäng, men standardavvikelsen 6,8 poäng. I vilken grupp var resultaten jämnast?**

::: handskrift
typ: ma2a-stdvariant
variant: standard
:::

::: textlosning
**a)** Vi skriver in värdena i kalkylbladet, markerar dem och väljer *Envariabelanalys* och ”Visa statistik”. Tabellen visar $n = 8$, så alla värden är med.

Frågan gäller bara de här åtta värdena, inte en större grupp. Vi läser därför av $\sigma$:

$$
\text{Medel} = 23
$$

$$
\sigma = 4{,}472\ldots \approx 4{,}5
$$

**Svar:** Medelvärdet är 23 poäng och standardavvikelsen 4,5 poäng.

**b)** Medelvärdena är lika. Minst standardavvikelse betyder att värdena ligger tätast kring medelvärdet:

$$
4{,}5 < 6{,}8
$$

**Svar:** I den första gruppen, eftersom standardavvikelsen är minst där.
:::
:::

::: variant barn
**Åtta barn på en förskola sov middag. Tiderna i minuter var<br>45, 60, 55, 70, 50, 65, 40 och 55<br>a) Bestäm medelvärdet och standardavvikelsen. Avrunda standardavvikelsen till en decimal.<br>b) På en annan avdelning var medelvärdet också 55 min, men standardavvikelsen 5,5 min. På vilken avdelning var tiderna jämnast?**

::: handskrift
typ: ma2a-stdvariant
variant: barn
:::

::: textlosning
**a)** Vi skriver in värdena i kalkylbladet, markerar dem och väljer *Envariabelanalys* och ”Visa statistik”. Tabellen visar $n = 8$, så alla värden är med.

Frågan gäller bara de här åtta värdena, inte en större grupp. Vi läser därför av $\sigma$:

$$
\text{Medel} = 55
$$

$$
\sigma = 9{,}354\ldots \approx 9{,}4
$$

**Svar:** Medelvärdet är 55 min och standardavvikelsen 9,4 min.

**b)** Medelvärdena är lika. Minst standardavvikelse betyder att värdena ligger tätast kring medelvärdet:

$$
5{,}5 < 9{,}4
$$

**Svar:** På den andra avdelningen, eftersom standardavvikelsen är minst där.
:::
:::

::: variant bygg
**En lärling kapade åtta reglar för hand. Längderna i millimeter blev<br>2 398, 2 403, 2 401, 2 395, 2 404, 2 399, 2 402 och 2 398<br>a) Bestäm medelvärdet och standardavvikelsen. Avrunda standardavvikelsen till en decimal.<br>b) Åtta reglar från en kapsåg hade också medelvärdet 2 400 mm, men standardavvikelsen 1,2 mm. Vilka reglar hade jämnast längd?**

::: handskrift
typ: ma2a-stdvariant
variant: bygg
:::

::: textlosning
**a)** Vi skriver in värdena i kalkylbladet, markerar dem och väljer *Envariabelanalys* och ”Visa statistik”. Tabellen visar $n = 8$, så alla värden är med.

Frågan gäller bara de här åtta värdena, inte en större grupp. Vi läser därför av $\sigma$:

$$
\text{Medel} = 2\,400
$$

$$
\sigma = 2{,}828\ldots \approx 2{,}8
$$

**Svar:** Medelvärdet är 2 400 mm och standardavvikelsen 2,8 mm.

**b)** Medelvärdena är lika. Minst standardavvikelse betyder att värdena ligger tätast kring medelvärdet:

$$
1{,}2 < 2{,}8
$$

**Svar:** Reglarna från kapsågen, som har minst standardavvikelse.
:::
:::

::: variant el
**En elektriker mätte spänningen i åtta uttag i ett hus. Värdena i volt var<br>229, 232, 231, 228, 235, 230, 233 och 230<br>a) Bestäm medelvärdet och standardavvikelsen. Avrunda standardavvikelsen till en decimal.<br>b) I ett annat hus var medelvärdet också 231 V, men standardavvikelsen 3,5 V. I vilket hus var spänningen jämnast?**

::: handskrift
typ: ma2a-stdvariant
variant: el
:::

::: textlosning
**a)** Vi skriver in värdena i kalkylbladet, markerar dem och väljer *Envariabelanalys* och ”Visa statistik”. Tabellen visar $n = 8$, så alla värden är med.

Frågan gäller bara de här åtta värdena, inte en större grupp. Vi läser därför av $\sigma$:

$$
\text{Medel} = 231
$$

$$
\sigma = 2{,}121\ldots \approx 2{,}1
$$

**Svar:** Medelvärdet är 231 V och standardavvikelsen 2,1 V.

**b)** Medelvärdena är lika. Minst standardavvikelse betyder att värdena ligger tätast kring medelvärdet:

$$
2{,}1 < 3{,}5
$$

**Svar:** I det första huset, eftersom standardavvikelsen är minst där.
:::
:::

::: variant fordon
**En lastbilsförare skrev upp bränsleförbrukningen för åtta körningar. Värdena i liter per 100 km var<br>28, 31, 29, 33, 27, 30, 32 och 30<br>a) Bestäm medelvärdet och standardavvikelsen. Avrunda standardavvikelsen till en decimal.<br>b) För en annan förare var medelvärdet också 30 l/100 km, men standardavvikelsen 3,4 l/100 km. Vilken förare hade jämnast förbrukning?**

::: handskrift
typ: ma2a-stdvariant
variant: fordon
:::

::: textlosning
**a)** Vi skriver in värdena i kalkylbladet, markerar dem och väljer *Envariabelanalys* och ”Visa statistik”. Tabellen visar $n = 8$, så alla värden är med.

Frågan gäller bara de här åtta värdena, inte en större grupp. Vi läser därför av $\sigma$:

$$
\text{Medel} = 30
$$

$$
\sigma = 1{,}870\ldots \approx 1{,}9
$$

**Svar:** Medelvärdet är 30 l/100 km och standardavvikelsen 1,9 l/100 km.

**b)** Medelvärdena är lika. Minst standardavvikelse betyder att värdena ligger tätast kring medelvärdet:

$$
1{,}9 < 3{,}4
$$

**Svar:** Den första föraren, som har minst standardavvikelse.
:::
:::

::: variant frisor
**En frisör tog tid på åtta klippningar. Tiderna i minuter var<br>28, 33, 30, 36, 26, 31, 29 och 35<br>a) Bestäm medelvärdet och standardavvikelsen. Avrunda standardavvikelsen till en decimal.<br>b) För en kollega var medelvärdet också 31 min, men standardavvikelsen 4,6 min. Vem hade jämnast tider?**

::: handskrift
typ: ma2a-stdvariant
variant: frisor
:::

::: textlosning
**a)** Vi skriver in värdena i kalkylbladet, markerar dem och väljer *Envariabelanalys* och ”Visa statistik”. Tabellen visar $n = 8$, så alla värden är med.

Frågan gäller bara de här åtta värdena, inte en större grupp. Vi läser därför av $\sigma$:

$$
\text{Medel} = 31
$$

$$
\sigma = 3{,}240\ldots \approx 3{,}2
$$

**Svar:** Medelvärdet är 31 min och standardavvikelsen 3,2 min.

**b)** Medelvärdena är lika. Minst standardavvikelse betyder att värdena ligger tätast kring medelvärdet:

$$
3{,}2 < 4{,}6
$$

**Svar:** Den första frisören, som har minst standardavvikelse.
:::
:::

::: variant handel
**En butik räknade sina kunder under åtta timmar en lördag. Antalen per timme var<br>42, 38, 51, 45, 36, 48, 40 och 44<br>a) Bestäm medelvärdet och standardavvikelsen. Avrunda standardavvikelsen till en decimal.<br>b) I en annan butik var medelvärdet också 43 kunder per timme, men standardavvikelsen 8,5 kunder. I vilken butik var antalet kunder jämnast?**

::: handskrift
typ: ma2a-stdvariant
variant: handel
:::

::: textlosning
**a)** Vi skriver in värdena i kalkylbladet, markerar dem och väljer *Envariabelanalys* och ”Visa statistik”. Tabellen visar $n = 8$, så alla värden är med.

Frågan gäller bara de här åtta värdena, inte en större grupp. Vi läser därför av $\sigma$:

$$
\text{Medel} = 43
$$

$$
\sigma = 4{,}716\ldots \approx 4{,}7
$$

**Svar:** Medelvärdet är 43 kunder och standardavvikelsen 4,7 kunder.

**b)** Medelvärdena är lika. Minst standardavvikelse betyder att värdena ligger tätast kring medelvärdet:

$$
4{,}7 < 8{,}5
$$

**Svar:** I den första butiken, eftersom standardavvikelsen är minst där.
:::
:::

::: variant hotell
**En städare på ett hotell tog tid på åtta rum. Tiderna i minuter var<br>24, 29, 22, 31, 25, 26, 23 och 28<br>a) Bestäm medelvärdet och standardavvikelsen. Avrunda standardavvikelsen till en decimal.<br>b) För en kollega var medelvärdet också 26 min, men standardavvikelsen 1,8 min. Vem hade jämnast tider?**

::: handskrift
typ: ma2a-stdvariant
variant: hotell
:::

::: textlosning
**a)** Vi skriver in värdena i kalkylbladet, markerar dem och väljer *Envariabelanalys* och ”Visa statistik”. Tabellen visar $n = 8$, så alla värden är med.

Frågan gäller bara de här åtta värdena, inte en större grupp. Vi läser därför av $\sigma$:

$$
\text{Medel} = 26
$$

$$
\sigma = 2{,}915\ldots \approx 2{,}9
$$

**Svar:** Medelvärdet är 26 min och standardavvikelsen 2,9 min.

**b)** Medelvärdena är lika. Minst standardavvikelse betyder att värdena ligger tätast kring medelvärdet:

$$
1{,}8 < 2{,}9
$$

**Svar:** Kollegan, som har minst standardavvikelse.
:::
:::

::: variant industri
**En operatör vägde åtta detaljer från en maskin. Värdena i gram var<br>121, 118, 123, 120, 117, 122, 119 och 120<br>a) Bestäm medelvärdet och standardavvikelsen. Avrunda standardavvikelsen till en decimal.<br>b) Åtta detaljer från en annan maskin hade också medelvärdet 120 g, men standardavvikelsen 0,8 g. Vilken maskin gav jämnast detaljer?**

::: handskrift
typ: ma2a-stdvariant
variant: industri
:::

::: textlosning
**a)** Vi skriver in värdena i kalkylbladet, markerar dem och väljer *Envariabelanalys* och ”Visa statistik”. Tabellen visar $n = 8$, så alla värden är med.

Frågan gäller bara de här åtta värdena, inte en större grupp. Vi läser därför av $\sigma$:

$$
\text{Medel} = 120
$$

$$
\sigma = 1{,}870\ldots \approx 1{,}9
$$

**Svar:** Medelvärdet är 120 g och standardavvikelsen 1,9 g.

**b)** Medelvärdena är lika. Minst standardavvikelse betyder att värdena ligger tätast kring medelvärdet:

$$
0{,}8 < 1{,}9
$$

**Svar:** Den andra maskinen, som har minst standardavvikelse.
:::
:::

::: variant natur
**En bonde skrev upp hur mycket mjölk åtta kor gav under ett dygn. Värdena i kilogram var<br>32, 28, 35, 30, 26, 33, 29 och 27<br>a) Bestäm medelvärdet och standardavvikelsen. Avrunda standardavvikelsen till en decimal.<br>b) På en annan gård var medelvärdet också 30 kg, men standardavvikelsen 4,7 kg. På vilken gård gav korna jämnast mängd mjölk?**

::: handskrift
typ: ma2a-stdvariant
variant: natur
:::

::: textlosning
**a)** Vi skriver in värdena i kalkylbladet, markerar dem och väljer *Envariabelanalys* och ”Visa statistik”. Tabellen visar $n = 8$, så alla värden är med.

Frågan gäller bara de här åtta värdena, inte en större grupp. Vi läser därför av $\sigma$:

$$
\text{Medel} = 30
$$

$$
\sigma = 2{,}915\ldots \approx 2{,}9
$$

**Svar:** Medelvärdet är 30 kg och standardavvikelsen 2,9 kg.

**b)** Medelvärdena är lika. Minst standardavvikelse betyder att värdena ligger tätast kring medelvärdet:

$$
2{,}9 < 4{,}7
$$

**Svar:** På den första gården, eftersom standardavvikelsen är minst där.
:::
:::

::: variant restaurang
**En kock vägde åtta portioner pasta. Värdena i gram var<br>248, 262, 255, 240, 251, 258, 245 och 249<br>a) Bestäm medelvärdet och standardavvikelsen. Avrunda standardavvikelsen till en decimal.<br>b) För en annan kock var medelvärdet också 251 g, men standardavvikelsen 3,5 g. Vilken kock lade upp jämnast portioner?**

::: handskrift
typ: ma2a-stdvariant
variant: restaurang
:::

::: textlosning
**a)** Vi skriver in värdena i kalkylbladet, markerar dem och väljer *Envariabelanalys* och ”Visa statistik”. Tabellen visar $n = 8$, så alla värden är med.

Frågan gäller bara de här åtta värdena, inte en större grupp. Vi läser därför av $\sigma$:

$$
\text{Medel} = 251
$$

$$
\sigma = 6{,}670\ldots \approx 6{,}7
$$

**Svar:** Medelvärdet är 251 g och standardavvikelsen 6,7 g.

**b)** Medelvärdena är lika. Minst standardavvikelse betyder att värdena ligger tätast kring medelvärdet:

$$
3{,}5 < 6{,}7
$$

**Svar:** Den andra kocken, som har minst standardavvikelse.
:::
:::

::: variant vvs
**En rörmokare mätte varmvattnets temperatur i åtta kranar i ett hus. Värdena i grader Celsius var<br>52, 55, 51, 56, 53, 54, 50 och 53<br>a) Bestäm medelvärdet och standardavvikelsen. Avrunda standardavvikelsen till en decimal.<br>b) I ett annat hus var medelvärdet också 53 °C, men standardavvikelsen 0,9 °C. I vilket hus var temperaturen jämnast?**

::: handskrift
typ: ma2a-stdvariant
variant: vvs
:::

::: textlosning
**a)** Vi skriver in värdena i kalkylbladet, markerar dem och väljer *Envariabelanalys* och ”Visa statistik”. Tabellen visar $n = 8$, så alla värden är med.

Frågan gäller bara de här åtta värdena, inte en större grupp. Vi läser därför av $\sigma$:

$$
\text{Medel} = 53
$$

$$
\sigma = 1{,}870\ldots \approx 1{,}9
$$

**Svar:** Medelvärdet är 53 °C och standardavvikelsen 1,9 °C.

**b)** Medelvärdena är lika. Minst standardavvikelse betyder att värdena ligger tätast kring medelvärdet:

$$
0{,}9 < 1{,}9
$$

**Svar:** I det andra huset, eftersom standardavvikelsen är minst där.
:::
:::

::: variant vard
**En sjuksköterska tog tid på åtta såromläggningar. Tiderna i minuter var<br>18, 24, 20, 27, 15, 22, 25 och 17<br>a) Bestäm medelvärdet och standardavvikelsen. Avrunda standardavvikelsen till en decimal.<br>b) För en kollega var medelvärdet också 21 min, men standardavvikelsen 6,2 min. Vem hade jämnast tider?**

::: handskrift
typ: ma2a-stdvariant
variant: vard
:::

::: textlosning
**a)** Vi skriver in värdena i kalkylbladet, markerar dem och väljer *Envariabelanalys* och ”Visa statistik”. Tabellen visar $n = 8$, så alla värden är med.

Frågan gäller bara de här åtta värdena, inte en större grupp. Vi läser därför av $\sigma$:

$$
\text{Medel} = 21
$$

$$
\sigma = 3{,}937\ldots \approx 3{,}9
$$

**Svar:** Medelvärdet är 21 min och standardavvikelsen 3,9 min.

**b)** Medelvärdena är lika. Minst standardavvikelse betyder att värdena ligger tätast kring medelvärdet:

$$
3{,}9 < 6{,}2
$$

**Svar:** Den första sjuksköterskan, som har minst standardavvikelse.
:::
:::
:::

::: exempel "Exempel 3 — Stickprov (Mellan)"
hjälpmedel: geogebra
**Ett bageri bakar 200 limpor om dagen. Bagaren väger 6 av dem för att bedöma hur mycket vikten varierar hos alla limpor. Vikterna i gram är<br>498, 505, 492, 510, 501 och 496<br>a) Ska bagaren läsa av $\sigma$ eller $s$? Motivera.<br>b) Bestäm standardavvikelsen. Avrunda till en decimal.**

::: handskrift
typ: ma2a-stickprov
:::

::: textlosning
**a)** Bara 6 av 200 limpor vägs. De är ett stickprov.

**Svar:** $s$, eftersom bara en del av limporna undersöks.

**b)** Vi skriver in värdena i kalkylbladet, markerar dem och väljer *Envariabelanalys* och ”Visa statistik”. Tabellen visar $n = 6$, så alla värden är med. Vi läser av

$$
s = 6{,}470\ldots \approx 6{,}5
$$

**Svar:** 6,5 g
:::
:::

::: exempel "Exempel 4 — När värdena ändras (Avancerad)"
hjälpmedel: utan
**Fem anställda har timlönerna 150, 155, 160, 165 och 170 kr. Avgör utan att beräkna standardavvikelsen om medelvärdet och standardavvikelsen ökar, minskar eller är oförändrade när<br>a) alla får 8 kr mer per timme<br>b) bara den som tjänar mest får 30 kr mer per timme.**

::: handskrift
typ: ma2a-lonehojning
:::

::: textlosning
**a)** De nya timlönerna är 158, 163, 168, 173 och 178 kr.

Varje lön ökar med 8 kr, så medelvärdet ökar också med 8 kr, från 160 till 168 kr.

Lönerna ligger lika långt från medelvärdet som förut. Den lägsta lönen var 10 kr under medelvärdet, och det är den fortfarande.

**Svar:** Medelvärdet ökar och standardavvikelsen är oförändrad.

**b)** De nya timlönerna är 150, 155, 160, 165 och 200 kr.

Summan av lönerna blir större, så medelvärdet ökar:

$$
\dfrac{150 + 155 + 160 + 165 + 200}{5} = 166
$$

Den högsta lönen låg 10 kr över medelvärdet. Nu ligger den $200 - 166 = 34$ kr över. Lönerna är mer utspridda än förut.

**Svar:** Medelvärdet ökar och standardavvikelsen ökar.
:::
:::

::: sammanfattning "Sammanfattning"
::: sampunkt "Standardavvikelse"
- Visar hur långt från medelvärdet värdena brukar ligga.
- Liten: värdena ligger tätt. Stor: värdena är utspridda.
- Alla värden lika: standardavvikelsen är 0.
:::

::: sampunkt "Två beteckningar"
- $\sigma$: hela gruppen undersöks.
- $s$: ett stickprov undersöks.
- Sägs inget om stickprov används $\sigma$.
:::

::: sampunkt "GeoGebra"
- Skriv värdena i *Kalkylblad* och markera dem.
- Välj *Envariabelanalys* och ”Visa statistik”.
- Kontrollera $n$. Läs av Medel och $\sigma$ eller $s$.
:::

::: sampunkt "Jämföra"
- Minst standardavvikelse betyder jämnast värden.
- Ökar alla värden lika mycket är standardavvikelsen oförändrad.
:::
:::
