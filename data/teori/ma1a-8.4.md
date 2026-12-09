---
id: ma1a-8.4
title: Tolka och granska tabeller och diagram
course: Matematik nivå 1a
chapter: Sannolikhet och statistik
chapterNumber: 8
section: '8.4'
---

# Tolka och granska tabeller och diagram

Försäljningssiffror, besöksstatistik, löner och mätvärden presenteras
nästan alltid i en tabell eller ett diagram. I det här avsnittet läser
vi av och räknar på sådana uppgifter, och vi lär oss se när ett diagram
ger en skev bild.

## Tabeller och diagram

I en **frekvenstabell** står hur många gånger varje värde eller svar
förekommer. Antalet kallas **frekvens**. Frekvensens andel av det totala
antalet kallas **relativ frekvens**, och den skrivs ofta i procent.

::: formel "Relativ frekvens"
$$ \text{relativ frekvens} = \frac{\text{frekvensen}}{\text{totala antalet}} $$
:::

Olika diagram passar för olika uppgifter:

- **Stapeldiagram** jämför antal eller storlek i olika grupper.
- **Linjediagram** visar hur något förändras över tid.
- **Cirkeldiagram** visar hur en helhet delas upp. Hela cirkeln är
  100 %, och en sektor på $36^\circ$ är $\dfrac{36}{360} = 10\ \%$.

## Lägesmått

Ett **lägesmått** är ett tal som beskriver ett typiskt värde i en
samling värden. Det finns tre vanliga:

::: formel "Lägesmått"
- **Medelvärde**: summan av alla värden delat med antalet värden.
- **Median**: det mittersta värdet när värdena står i storleksordning.
  Är antalet värden jämnt är medianen medelvärdet av de två mittersta.
- **Typvärde**: det värde som förekommer flest gånger.
:::

::: exempel "Exempel 1 — Mål i nio matcher"
hjälpmedel: utan
**Ett fotbollslag gjorde 3, 1, 0, 4, 1, 2, 1, 6 och 0 mål i sina nio senaste matcher. Bestäm<br>a)&nbsp;medelvärdet&emsp;&emsp;b)&nbsp;medianen&emsp;&emsp;c)&nbsp;typvärdet**

::: handskrift
typ: ma1a-lagesmatt
:::

::: textlosning
**a)** Summan av målen delat med antalet matcher:

$$ \text{medelvärde} = \dfrac{3 + 1 + 0 + 4 + 1 + 2 + 1 + 6 + 0}{9} = \dfrac{18}{9} = 2 $$

**Svar:** 2 mål

**b)** I storleksordning blir det 0, 0, 1, 1, 1, 2, 3, 4, 6. Det mittersta
av nio värden är det femte:

$$ 0,\ 0,\ 1,\ 1,\ \underline{1},\ 2,\ 3,\ 4,\ 6 $$

**Svar:** 1 mål

**c)** Värdet 1 förekommer tre gånger, oftare än något annat.

**Svar:** 1 mål
:::
:::

Medelvärdet påverkas av alla värden, även av ett enda som är mycket
större eller mycket mindre än de andra. Medianen påverkas inte av det.
Därför används medianen ofta för löner och bostadspriser, där några få
mycket höga värden annars drar upp medelvärdet.

::: exempel "Exempel 2 — Ett avvikande värde"
hjälpmedel: utan
::: variant standard
**Alex mätte restiden till jobbet under en vecka: 24, 22, 55, 26 och 23 minuter. Den dag det tog 55 minuter var det en olycka på vägen.<br>a) Beräkna medelvärdet.<br>b) Bestäm medianen.<br>c) Vilket av lägesmåtten beskriver en vanlig resa bäst? Motivera.**

::: handskrift
typ: ma1a-avvikande
variant: standard
:::

::: textlosning
**a)** Lägg ihop värdena och dela med antalet, 5:

$$ \text{medelvärde} = \dfrac{24 + 22 + 55 + 26 + 23}{5} = \dfrac{150}{5} = 30 $$

**Svar:** 30 min

**b)** Sortera värdena i storleksordning. Medianen är det mittersta:

$$ 22, 23, \underline{24}, 26, 55 $$

**Svar:** 24 min

**c)** Värdet 55 från olycksdagen avviker mycket från de andra. Det drar upp medelvärdet, men medianen påverkas inte av hur stort det är.

**Svar:** Medianen, 24 min, eftersom ett enda avvikande värde inte påverkar den.
:::
:::

::: variant barn
**Antalet barn på fritids efter skolan en vecka var 46, 48, 44, 47 och 15. Den sista dagen var en klämdag före lovet.<br>a) Beräkna medelvärdet.<br>b) Bestäm medianen.<br>c) Vilket av lägesmåtten beskriver en vanlig dag när personalen ska planeras bäst? Motivera.**

::: handskrift
typ: ma1a-avvikande
variant: barn
:::

::: textlosning
**a)** Lägg ihop värdena och dela med antalet, 5:

$$ \text{medelvärde} = \dfrac{46 + 48 + 44 + 47 + 15}{5} = \dfrac{200}{5} = 40 $$

**Svar:** 40 barn

**b)** Sortera värdena i storleksordning. Medianen är det mittersta:

$$ 15, 44, \underline{46}, 47, 48 $$

**Svar:** 46 barn

**c)** Värdet 15 från klämdagen avviker mycket från de andra. Det drar ner medelvärdet, men medianen påverkas inte av hur stort det är.

**Svar:** Medianen, 46 barn, eftersom ett enda avvikande värde inte påverkar den.
:::
:::

::: variant bygg
**Ett golvlag lade under en vecka 32, 30, 34, 31 och 8 kvadratmeter parkett per dag. Den sista dagen kom materialet för sent.<br>a) Beräkna medelvärdet.<br>b) Bestäm medianen.<br>c) Vilket av lägesmåtten beskriver en vanlig arbetsdag när nästa jobb ska planeras bäst? Motivera.**

::: handskrift
typ: ma1a-avvikande
variant: bygg
:::

::: textlosning
**a)** Lägg ihop värdena och dela med antalet, 5:

$$ \text{medelvärde} = \dfrac{32 + 30 + 34 + 31 + 8}{5} = \dfrac{135}{5} = 27 $$

**Svar:** 27 $\mathrm{m}^2$

**b)** Sortera värdena i storleksordning. Medianen är det mittersta:

$$ 8, 30, \underline{31}, 32, 34 $$

**Svar:** 31 $\mathrm{m}^2$

**c)** Värdet 8 från dagen då materialet kom sent avviker mycket från de andra. Det drar ner medelvärdet, men medianen påverkas inte av hur stort det är.

**Svar:** Medianen, 31 $\mathrm{m}^2$, eftersom ett enda avvikande värde inte påverkar den.
:::
:::

::: variant el
**En elektriker antecknade tiden för fem installationer av laddboxar: 110, 95, 105, 100 och 240 minuter. På det sista jobbet fick en ny kabel dras genom hela huset.<br>a) Beräkna medelvärdet.<br>b) Bestäm medianen.<br>c) Vilket av lägesmåtten beskriver ett vanligt jobb när en offert ska skrivas bäst? Motivera.**

::: handskrift
typ: ma1a-avvikande
variant: el
:::

::: textlosning
**a)** Lägg ihop värdena och dela med antalet, 5:

$$ \text{medelvärde} = \dfrac{110 + 95 + 105 + 100 + 240}{5} = \dfrac{650}{5} = 130 $$

**Svar:** 130 min

**b)** Sortera värdena i storleksordning. Medianen är det mittersta:

$$ 95, 100, \underline{105}, 110, 240 $$

**Svar:** 105 min

**c)** Värdet 240 från jobbet med den nya kabeln avviker mycket från de andra. Det drar upp medelvärdet, men medianen påverkas inte av hur stort det är.

**Svar:** Medianen, 105 min, eftersom ett enda avvikande värde inte påverkar den.
:::
:::

::: variant fordon
**En mekaniker mätte tiden för hjulbyte på fem bilar: 22, 25, 20, 23 och 60 minuter. På den sista bilen satt en bult fastrostad.<br>a) Beräkna medelvärdet.<br>b) Bestäm medianen.<br>c) Vilket av lägesmåtten beskriver ett vanligt hjulbyte när tider ska bokas bäst? Motivera.**

::: handskrift
typ: ma1a-avvikande
variant: fordon
:::

::: textlosning
**a)** Lägg ihop värdena och dela med antalet, 5:

$$ \text{medelvärde} = \dfrac{22 + 25 + 20 + 23 + 60}{5} = \dfrac{150}{5} = 30 $$

**Svar:** 30 min

**b)** Sortera värdena i storleksordning. Medianen är det mittersta:

$$ 20, 22, \underline{23}, 25, 60 $$

**Svar:** 23 min

**c)** Värdet 60 från bilen med den fastrostade bulten avviker mycket från de andra. Det drar upp medelvärdet, men medianen påverkas inte av hur stort det är.

**Svar:** Medianen, 23 min, eftersom ett enda avvikande värde inte påverkar den.
:::
:::

::: variant frisor
**En frisör mätte tiden för fem herrklippningar: 30, 28, 32, 30 och 55 minuter. Den sista kunden ville också ha skägget formklippt.<br>a) Beräkna medelvärdet.<br>b) Bestäm medianen.<br>c) Vilket av lägesmåtten beskriver en vanlig klippning när tider ska bokas bäst? Motivera.**

::: handskrift
typ: ma1a-avvikande
variant: frisor
:::

::: textlosning
**a)** Lägg ihop värdena och dela med antalet, 5:

$$ \text{medelvärde} = \dfrac{30 + 28 + 32 + 30 + 55}{5} = \dfrac{175}{5} = 35 $$

**Svar:** 35 min

**b)** Sortera värdena i storleksordning. Medianen är det mittersta:

$$ 28, 30, \underline{30}, 32, 55 $$

**Svar:** 30 min

**c)** Värdet 55 från kunden som också ville ha skägget klippt avviker mycket från de andra. Det drar upp medelvärdet, men medianen påverkas inte av hur stort det är.

**Svar:** Medianen, 30 min, eftersom ett enda avvikande värde inte påverkar den.
:::
:::

::: variant handel
**En butik sålde under fem dagar för 42, 38, 45, 40 och 110 tusen kronor. Den sista dagen var första readagen.<br>a) Beräkna medelvärdet.<br>b) Bestäm medianen.<br>c) Vilket av lägesmåtten beskriver en vanlig dag när personalen ska schemaläggas bäst? Motivera.**

::: handskrift
typ: ma1a-avvikande
variant: handel
:::

::: textlosning
**a)** Lägg ihop värdena och dela med antalet, 5:

$$ \text{medelvärde} = \dfrac{42 + 38 + 45 + 40 + 110}{5} = \dfrac{275}{5} = 55 $$

**Svar:** 55 tusen kr

**b)** Sortera värdena i storleksordning. Medianen är det mittersta:

$$ 38, 40, \underline{42}, 45, 110 $$

**Svar:** 42 tusen kr

**c)** Värdet 110 från readagen avviker mycket från de andra. Det drar upp medelvärdet, men medianen påverkas inte av hur stort det är.

**Svar:** Medianen, 42 tusen kr, eftersom ett enda avvikande värde inte påverkar den.
:::
:::

::: variant hotell
**Antalet gäster på frukosten måndag till fredag var 85, 90, 88, 92 och 195. På fredagen hade hotellet en stor konferens.<br>a) Beräkna medelvärdet.<br>b) Bestäm medianen.<br>c) Vilket av lägesmåtten beskriver en vanlig dag när frukosten ska beställas bäst? Motivera.**

::: handskrift
typ: ma1a-avvikande
variant: hotell
:::

::: textlosning
**a)** Lägg ihop värdena och dela med antalet, 5:

$$ \text{medelvärde} = \dfrac{85 + 90 + 88 + 92 + 195}{5} = \dfrac{550}{5} = 110 $$

**Svar:** 110 gäster

**b)** Sortera värdena i storleksordning. Medianen är det mittersta:

$$ 85, 88, \underline{90}, 92, 195 $$

**Svar:** 90 gäster

**c)** Värdet 195 från konferensdagen avviker mycket från de andra. Det drar upp medelvärdet, men medianen påverkas inte av hur stort det är.

**Svar:** Medianen, 90 gäster, eftersom ett enda avvikande värde inte påverkar den.
:::
:::

::: variant industri
**Cykeltiden för fem detaljer i en maskin var 42, 44, 41, 43 och 95 sekunder. Vid den sista detaljen byttes ett verktyg.<br>a) Beräkna medelvärdet.<br>b) Bestäm medianen.<br>c) Vilket av lägesmåtten beskriver en vanlig detalj när produktionen ska planeras bäst? Motivera.**

::: handskrift
typ: ma1a-avvikande
variant: industri
:::

::: textlosning
**a)** Lägg ihop värdena och dela med antalet, 5:

$$ \text{medelvärde} = \dfrac{42 + 44 + 41 + 43 + 95}{5} = \dfrac{265}{5} = 53 $$

**Svar:** 53 s

**b)** Sortera värdena i storleksordning. Medianen är det mittersta:

$$ 41, 42, \underline{43}, 44, 95 $$

**Svar:** 43 s

**c)** Värdet 95 från verktygsbytet avviker mycket från de andra. Det drar upp medelvärdet, men medianen påverkas inte av hur stort det är.

**Svar:** Medianen, 43 s, eftersom ett enda avvikande värde inte påverkar den.
:::
:::

::: variant natur
**Fem kor i en besättning mjölkade 33, 30, 35, 32 och 10 liter ett dygn. Den sista kon var sjuk.<br>a) Beräkna medelvärdet.<br>b) Bestäm medianen.<br>c) Vilket av lägesmåtten beskriver en vanlig ko i besättningen bäst? Motivera.**

::: handskrift
typ: ma1a-avvikande
variant: natur
:::

::: textlosning
**a)** Lägg ihop värdena och dela med antalet, 5:

$$ \text{medelvärde} = \dfrac{33 + 30 + 35 + 32 + 10}{5} = \dfrac{140}{5} = 28 $$

**Svar:** 28 liter

**b)** Sortera värdena i storleksordning. Medianen är det mittersta:

$$ 10, 30, \underline{32}, 33, 35 $$

**Svar:** 32 liter

**c)** Värdet 10 från den sjuka kon avviker mycket från de andra. Det drar ner medelvärdet, men medianen påverkas inte av hur stort det är.

**Svar:** Medianen, 32 liter, eftersom ett enda avvikande värde inte påverkar den.
:::
:::

::: variant restaurang
**En lunchrestaurang sålde 85, 92, 88, 90 och 35 luncher under en vecka. En dag var det snöoväder.<br>a) Beräkna medelvärdet.<br>b) Bestäm medianen.<br>c) Vilket av lägesmåtten beskriver en vanlig dag när råvarorna ska beställas bäst? Motivera.**

::: handskrift
typ: ma1a-avvikande
variant: restaurang
:::

::: textlosning
**a)** Lägg ihop värdena och dela med antalet, 5:

$$ \text{medelvärde} = \dfrac{85 + 92 + 88 + 90 + 35}{5} = \dfrac{390}{5} = 78 $$

**Svar:** 78 luncher

**b)** Sortera värdena i storleksordning. Medianen är det mittersta:

$$ 35, 85, \underline{88}, 90, 92 $$

**Svar:** 88 luncher

**c)** Värdet 35 från dagen med snöovädret avviker mycket från de andra. Det drar ner medelvärdet, men medianen påverkas inte av hur stort det är.

**Svar:** Medianen, 88 luncher, eftersom ett enda avvikande värde inte påverkar den.
:::
:::

::: variant vvs
**En rörmokare antecknade tiden för fem byten av blandare: 45, 50, 40, 55 och 160 minuter. På det sista jobbet läckte en gammal ventil som också fick bytas.<br>a) Beräkna medelvärdet.<br>b) Bestäm medianen.<br>c) Vilket av lägesmåtten beskriver ett vanligt byte när en offert ska skrivas bäst? Motivera.**

::: handskrift
typ: ma1a-avvikande
variant: vvs
:::

::: textlosning
**a)** Lägg ihop värdena och dela med antalet, 5:

$$ \text{medelvärde} = \dfrac{45 + 50 + 40 + 55 + 160}{5} = \dfrac{350}{5} = 70 $$

**Svar:** 70 min

**b)** Sortera värdena i storleksordning. Medianen är det mittersta:

$$ 40, 45, \underline{50}, 55, 160 $$

**Svar:** 50 min

**c)** Värdet 160 från jobbet med den läckande ventilen avviker mycket från de andra. Det drar upp medelvärdet, men medianen påverkas inte av hur stort det är.

**Svar:** Medianen, 50 min, eftersom ett enda avvikande värde inte påverkar den.
:::
:::

::: variant vard
**En undersköterska mätte tiden för fem hembesök: 20, 25, 22, 23 och 60 minuter. Vid det sista besöket hade brukaren fallit och behövde hjälp.<br>a) Beräkna medelvärdet.<br>b) Bestäm medianen.<br>c) Vilket av lägesmåtten beskriver ett vanligt besök när rutten ska planeras bäst? Motivera.**

::: handskrift
typ: ma1a-avvikande
variant: vard
:::

::: textlosning
**a)** Lägg ihop värdena och dela med antalet, 5:

$$ \text{medelvärde} = \dfrac{20 + 25 + 22 + 23 + 60}{5} = \dfrac{150}{5} = 30 $$

**Svar:** 30 min

**b)** Sortera värdena i storleksordning. Medianen är det mittersta:

$$ 20, 22, \underline{23}, 25, 60 $$

**Svar:** 23 min

**c)** Värdet 60 från besöket där brukaren hade fallit avviker mycket från de andra. Det drar upp medelvärdet, men medianen påverkas inte av hur stort det är.

**Svar:** Medianen, 23 min, eftersom ett enda avvikande värde inte påverkar den.
:::
:::
:::

## Granska diagram

Ett diagram kan vara rätt ritat och ändå ge en skev bild. Det här är de
vanligaste fällorna:

- **Avhuggen axel.** Börjar *y*-axeln inte på 0 ser små skillnader stora
  ut.
- **Ytor i stället för höjder.** Görs en bild både dubbelt så bred och
  dubbelt så hög blir ytan fyra gånger så stor, fast värdet bara
  fördubblats.
- **Antal i stället för andel.** En stor stad har fler olyckor än en
  liten. För att jämföra räknar man per invånare, till exempel antalet
  olyckor per 1 000 invånare.

Titta alltid på var axeln börjar och räkna ut den verkliga förändringen.

::: exempel "Exempel 3 — Avhuggen axel"
hjälpmedel: utan
**Ett museum hade 12 000 besökare år 2024 och 12 600 år 2025. Diagram A och diagram B visar samma siffror.<br>a) I diagram A börjar *y*-axeln på 11 800. Hur många gånger så hög som stapeln för 2024 ser stapeln för 2025 ut att vara?<br>b) Med hur många procent ökade antalet besökare egentligen?**

::: figur
<svg viewBox="-48.6 -20.4 439.6 214.2" width="642" height="313" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, sans-serif" role="img" aria-label="Två stapeldiagram över samma besökarantal, 12 000 år 2024 och 12 600 år 2025. I diagram A börjar y-axeln på 11 800 och stapeln för 2025 ser fyra gånger så hög ut som stapeln för 2024. I diagram B börjar axeln på 0 och staplarna är nästan lika höga.">
<line x1="0" y1="120" x2="138" y2="120" stroke="rgba(31,37,48,0.15)" stroke-width="1" stroke-linecap="butt"/>
<line x1="0" y1="90" x2="138" y2="90" stroke="rgba(31,37,48,0.15)" stroke-width="1" stroke-linecap="butt"/>
<line x1="0" y1="60" x2="138" y2="60" stroke="rgba(31,37,48,0.15)" stroke-width="1" stroke-linecap="butt"/>
<line x1="0" y1="30" x2="138" y2="30" stroke="rgba(31,37,48,0.15)" stroke-width="1" stroke-linecap="butt"/>
<line x1="0" y1="0" x2="138" y2="0" stroke="rgba(31,37,48,0.15)" stroke-width="1" stroke-linecap="butt"/>
<rect x="22" y="120" width="36" height="30" fill="#2b5ca8"/>
<text x="40" y="167" font-size="13" text-anchor="middle" fill="#1d2733">2024</text>
<rect x="80" y="30" width="36" height="120" fill="#2b5ca8"/>
<text x="98" y="167" font-size="13" text-anchor="middle" fill="#1d2733">2025</text>
<line x1="0" y1="150" x2="138" y2="150" stroke="#1f2530" stroke-width="1.6" stroke-linecap="butt"/>
<line x1="0" y1="150" x2="0" y2="-6" stroke="#1f2530" stroke-width="1.6" stroke-linecap="butt"/>
<polygon points="0,-16 -4.5,-6 4.5,-6" fill="#1f2530"/>
<text x="-7" y="154.5" font-size="13" text-anchor="end" fill="#1d2733">11 800</text>
<text x="-7" y="124.5" font-size="13" text-anchor="end" fill="#1d2733">12 000</text>
<text x="-7" y="94.5" font-size="13" text-anchor="end" fill="#1d2733">12 200</text>
<text x="-7" y="64.5" font-size="13" text-anchor="end" fill="#1d2733">12 400</text>
<text x="-7" y="34.5" font-size="13" text-anchor="end" fill="#1d2733">12 600</text>
<text x="-7" y="4.5" font-size="13" text-anchor="end" fill="#1d2733">12 800</text>
<text x="9" y="-8" font-size="13" text-anchor="start" fill="#1d2733">Besökare</text>
<text x="69" y="188" font-size="13" text-anchor="middle" fill="#1d2733">Diagram A</text>
<line x1="250" y1="128.6" x2="388" y2="128.6" stroke="rgba(31,37,48,0.15)" stroke-width="1" stroke-linecap="butt"/>
<line x1="250" y1="107.1" x2="388" y2="107.1" stroke="rgba(31,37,48,0.15)" stroke-width="1" stroke-linecap="butt"/>
<line x1="250" y1="85.7" x2="388" y2="85.7" stroke="rgba(31,37,48,0.15)" stroke-width="1" stroke-linecap="butt"/>
<line x1="250" y1="64.3" x2="388" y2="64.3" stroke="rgba(31,37,48,0.15)" stroke-width="1" stroke-linecap="butt"/>
<line x1="250" y1="42.9" x2="388" y2="42.9" stroke="rgba(31,37,48,0.15)" stroke-width="1" stroke-linecap="butt"/>
<line x1="250" y1="21.4" x2="388" y2="21.4" stroke="rgba(31,37,48,0.15)" stroke-width="1" stroke-linecap="butt"/>
<line x1="250" y1="0" x2="388" y2="0" stroke="rgba(31,37,48,0.15)" stroke-width="1" stroke-linecap="butt"/>
<rect x="272" y="21.4" width="36" height="128.6" fill="#2b5ca8"/>
<text x="290" y="167" font-size="13" text-anchor="middle" fill="#1d2733">2024</text>
<rect x="330" y="15" width="36" height="135" fill="#2b5ca8"/>
<text x="348" y="167" font-size="13" text-anchor="middle" fill="#1d2733">2025</text>
<line x1="250" y1="150" x2="388" y2="150" stroke="#1f2530" stroke-width="1.6" stroke-linecap="butt"/>
<line x1="250" y1="150" x2="250" y2="-6" stroke="#1f2530" stroke-width="1.6" stroke-linecap="butt"/>
<polygon points="250,-16 245.5,-6 254.5,-6" fill="#1f2530"/>
<text x="243" y="154.5" font-size="13" text-anchor="end" fill="#1d2733">0</text>
<text x="243" y="133.1" font-size="13" text-anchor="end" fill="#1d2733">2 000</text>
<text x="243" y="111.6" font-size="13" text-anchor="end" fill="#1d2733">4 000</text>
<text x="243" y="90.2" font-size="13" text-anchor="end" fill="#1d2733">6 000</text>
<text x="243" y="68.8" font-size="13" text-anchor="end" fill="#1d2733">8 000</text>
<text x="243" y="47.4" font-size="13" text-anchor="end" fill="#1d2733">10 000</text>
<text x="243" y="25.9" font-size="13" text-anchor="end" fill="#1d2733">12 000</text>
<text x="243" y="4.5" font-size="13" text-anchor="end" fill="#1d2733">14 000</text>
<text x="259" y="-8" font-size="13" text-anchor="start" fill="#1d2733">Besökare</text>
<text x="319" y="188" font-size="13" text-anchor="middle" fill="#1d2733">Diagram B</text>
</svg>
:::

::: handskrift
typ: ma1a-avhuggen
:::

::: textlosning
**a)** I diagram A syns bara den del av staplarna som ligger ovanför
11 800. Stapeln för 2024 är $12\,000 - 11\,800 = 200$ hög, och stapeln
för 2025 är $12\,600 - 11\,800 = 800$ hög:

$$ \dfrac{800}{200} = 4 $$

**Svar:** 4 gånger så hög

**b)** Ökningen är $12\,600 - 12\,000 = 600$ besökare. Jämfört med 2024
blir det

$$ \dfrac{600}{12\,000} = 0{,}05 = 5\ \% $$

**Svar:** 5 %. Diagram B, som börjar på 0, visar ökningen rätt.
:::
:::

::: sammanfattning "Sammanfattning"
::: sampunkt "Tabeller och diagram"
- Relativ frekvens $= \dfrac{\text{frekvensen}}{\text{totala antalet}}$
- Stapel: jämföra. Linje: över tid. Cirkel: delar av en helhet.
:::

::: sampunkt "Lägesmått"
- Medelvärde: summan delat med antalet.
- Median: det mittersta i storleksordning.
- Typvärde: det vanligaste värdet.
:::

::: sampunkt "Avvikande värden"
- Ett mycket stort eller litet värde drar medelvärdet.
- Medianen påverkas inte.
:::

::: sampunkt "Granska diagram"
- Börjar *y*-axeln på 0?
- Jämförs höjder eller ytor?
- Antal eller andel per invånare?
- Räkna ut den verkliga förändringen.
:::
:::
