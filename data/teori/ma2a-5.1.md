---
id: ma2a-5.1
title: Lägesmått och diagram
course: Matematik nivå 2a
chapter: Statistik
chapterNumber: 5
section: '5.1'
---

# Lägesmått och diagram

**Statistik** handlar om att samla in, ordna och beskriva data. Ett
**lägesmått** är ett enda tal som beskriver var värdena ligger, ett slags
typiskt värde. De tre vanligaste är medelvärde, median och typvärde.

::: formel "Lägesmått"
**Medelvärde**

$$
\bar{x} = \dfrac{\text{summan av alla värden}}{\text{antalet värden}}
$$

**Median**: det mittersta värdet när värdena står i storleksordning. Är
antalet värden jämnt är medianen medelvärdet av de två mittersta.

**Typvärde**: det värde som förekommer flest gånger.
:::

## Vilket lägesmått passar?

- **Medelvärdet** tar hänsyn till alla värden. Ett enstaka mycket stort
  eller litet värde, ett **extremvärde**, kan därför dra iväg det.
- **Medianen** påverkas inte av extremvärden. Den passar bra för till
  exempel löner, priser och väntetider, där några få värden kan vara
  mycket större än resten.
- **Typvärdet** passar för data som inte är tal, till exempel vilken färg
  eller vilket program som är vanligast.

## Diagram

| Diagram | Passar för |
|---|---|
| Stapeldiagram | att jämföra antal eller värden i olika grupper |
| Linjediagram | hur ett värde förändras över tid |
| Cirkeldiagram | hur en helhet fördelas i andelar |
| Histogram | hur mätvärden fördelar sig i klasser, till exempel längder |

::: exempel "Exempel 1 — Tre lägesmått"
hjälpmedel: utan
**Bestäm medelvärde, median och typvärde för värdena 4, 7, 7, 8, 9, 12 och 16.**

::: handskrift
typ: ma2a-lagesmatt
:::

::: textlosning
Summan är $4 + 7 + 7 + 8 + 9 + 12 + 16 = 63$, och antalet värden är 7:

$$
\bar{x} = \dfrac{63}{7} = 9
$$

Värdena står i storleksordning. Det mittersta av sju är det fjärde, 8.
Värdet 7 förekommer två gånger, de andra en gång.

**Svar:** Medelvärde 9, median 8 och typvärde 7.
:::
:::

::: exempel "Exempel 2 — Medelvärde eller median?"
hjälpmedel: räknare
::: variant standard
**Månadslönerna (kr) för de sju anställda på ett litet företag är 26 000, 27 500, 28 000, 29 000, 30 500, 31 000 och 95 000.<br>a) Beräkna medelvärdet.<br>b) Bestäm medianen.<br>c) Vilket lägesmått beskriver en typisk lön bäst? Motivera.**

::: handskrift
typ: ma2a-lagevariant
variant: standard
:::

::: textlosning
a) Vi adderar värdena och dividerar med antalet, 7:

$$ \bar{x} = \dfrac{267\,000}{7} \approx 38\,143 $$

**Svar:** Cirka 38 143 kr

b) Värdena står redan i storleksordning. Medianen är det mittersta av de sju, alltså det fjärde värdet.

**Svar:** 29 000 kr

c) Det sista värdet, 95 000 kr (chefens lön), är mycket större än de andra och drar upp medelvärdet. Sex av sju värden är mindre än medelvärdet. Medianen påverkas inte av ett enstaka extremt värde.

**Svar:** Medianen, eftersom det höga värdet drar upp medelvärdet.
:::
:::

::: variant barn
**Kostnaden (kr) för sju utflykter med en fritidsgrupp var 120, 150, 150, 180, 200, 220 och 950.<br>a) Beräkna medelvärdet.<br>b) Bestäm medianen.<br>c) Vilket lägesmått beskriver en typisk utflyktskostnad bäst? Motivera.**

::: handskrift
typ: ma2a-lagevariant
variant: barn
:::

::: textlosning
a) Vi adderar värdena och dividerar med antalet, 7:

$$ \bar{x} = \dfrac{1\,970}{7} \approx 281 $$

**Svar:** Cirka 281 kr

b) Värdena står redan i storleksordning. Medianen är det mittersta av de sju, alltså det fjärde värdet.

**Svar:** 180 kr

c) Det sista värdet, 950 kr (en resa till ett nöjesfält), är mycket större än de andra och drar upp medelvärdet. Sex av sju värden är mindre än medelvärdet. Medianen påverkas inte av ett enstaka extremt värde.

**Svar:** Medianen, eftersom det höga värdet drar upp medelvärdet.
:::
:::

::: variant bygg
**Tiden (dagar) för sju badrumsrenoveringar var 12, 14, 14, 15, 16, 18 och 45.<br>a) Beräkna medelvärdet.<br>b) Bestäm medianen.<br>c) Vilket lägesmått beskriver en typisk renoveringstid bäst? Motivera.**

::: handskrift
typ: ma2a-lagevariant
variant: bygg
:::

::: textlosning
a) Vi adderar värdena och dividerar med antalet, 7:

$$ \bar{x} = \dfrac{134}{7} \approx 19{,}1 $$

**Svar:** Cirka 19,1 dagar

b) Värdena står redan i storleksordning. Medianen är det mittersta av de sju, alltså det fjärde värdet.

**Svar:** 15 dagar

c) Det sista värdet, 45 dagar (en renovering med fuktskada), är mycket större än de andra och drar upp medelvärdet. Sex av sju värden är mindre än medelvärdet. Medianen påverkas inte av ett enstaka extremt värde.

**Svar:** Medianen, eftersom det höga värdet drar upp medelvärdet.
:::
:::

::: variant el
**Elförbrukningen (kWh) under en månad i sju lägenheter var 210, 230, 240, 250, 260, 280 och 900.<br>a) Beräkna medelvärdet.<br>b) Bestäm medianen.<br>c) Vilket lägesmått beskriver en typisk förbrukning bäst? Motivera.**

::: handskrift
typ: ma2a-lagevariant
variant: el
:::

::: textlosning
a) Vi adderar värdena och dividerar med antalet, 7:

$$ \bar{x} = \dfrac{2\,370}{7} \approx 339 $$

**Svar:** Cirka 339 kWh

b) Värdena står redan i storleksordning. Medianen är det mittersta av de sju, alltså det fjärde värdet.

**Svar:** 250 kWh

c) Det sista värdet, 900 kWh (en lägenhet med elvärme), är mycket större än de andra och drar upp medelvärdet. Sex av sju värden är mindre än medelvärdet. Medianen påverkas inte av ett enstaka extremt värde.

**Svar:** Medianen, eftersom det höga värdet drar upp medelvärdet.
:::
:::

::: variant fordon
**Reparationskostnaden (kr) för sju bilar på en verkstad var 1 800, 2 100, 2 400, 2 600, 2 900, 3 200 och 18 500.<br>a) Beräkna medelvärdet.<br>b) Bestäm medianen.<br>c) Vilket lägesmått beskriver en typisk reparationskostnad bäst? Motivera.**

::: handskrift
typ: ma2a-lagevariant
variant: fordon
:::

::: textlosning
a) Vi adderar värdena och dividerar med antalet, 7:

$$ \bar{x} = \dfrac{33\,500}{7} \approx 4\,786 $$

**Svar:** Cirka 4 786 kr

b) Värdena står redan i storleksordning. Medianen är det mittersta av de sju, alltså det fjärde värdet.

**Svar:** 2 600 kr

c) Det sista värdet, 18 500 kr (ett växellådsbyte), är mycket större än de andra och drar upp medelvärdet. Sex av sju värden är mindre än medelvärdet. Medianen påverkas inte av ett enstaka extremt värde.

**Svar:** Medianen, eftersom det höga värdet drar upp medelvärdet.
:::
:::

::: variant frisor
**Priset (kr) för en herrklippning på sju salonger är 380, 420, 450, 450, 480, 520 och 1 500.<br>a) Beräkna medelvärdet.<br>b) Bestäm medianen.<br>c) Vilket lägesmått beskriver ett typiskt pris bäst? Motivera.**

::: handskrift
typ: ma2a-lagevariant
variant: frisor
:::

::: textlosning
a) Vi adderar värdena och dividerar med antalet, 7:

$$ \bar{x} = \dfrac{4\,200}{7} = 600 $$

**Svar:** 600 kr

b) Värdena står redan i storleksordning. Medianen är det mittersta av de sju, alltså det fjärde värdet.

**Svar:** 450 kr

c) Det sista värdet, 1 500 kr (en lyxsalong), är mycket större än de andra och drar upp medelvärdet. Sex av sju värden är mindre än medelvärdet. Medianen påverkas inte av ett enstaka extremt värde.

**Svar:** Medianen, eftersom det höga värdet drar upp medelvärdet.
:::
:::

::: variant handel
**Antalet sålda tröjor per dag under en vecka var 12, 14, 15, 15, 17, 18 och 64.<br>a) Beräkna medelvärdet.<br>b) Bestäm medianen.<br>c) Vilket lägesmått beskriver en typisk dags försäljning bäst? Motivera.**

::: handskrift
typ: ma2a-lagevariant
variant: handel
:::

::: textlosning
a) Vi adderar värdena och dividerar med antalet, 7:

$$ \bar{x} = \dfrac{155}{7} \approx 22{,}1 $$

**Svar:** Cirka 22,1 tröjor

b) Värdena står redan i storleksordning. Medianen är det mittersta av de sju, alltså det fjärde värdet.

**Svar:** 15 tröjor

c) Det sista värdet, 64 tröjor (reans första dag), är mycket större än de andra och drar upp medelvärdet. Sex av sju värden är mindre än medelvärdet. Medianen påverkas inte av ett enstaka extremt värde.

**Svar:** Medianen, eftersom det höga värdet drar upp medelvärdet.
:::
:::

::: variant hotell
**Priset (kr) för ett dubbelrum en natt på sju hotell i en stad är 950, 1 050, 1 100, 1 200, 1 250, 1 300 och 4 900.<br>a) Beräkna medelvärdet.<br>b) Bestäm medianen.<br>c) Vilket lägesmått beskriver ett typiskt pris bäst? Motivera.**

::: handskrift
typ: ma2a-lagevariant
variant: hotell
:::

::: textlosning
a) Vi adderar värdena och dividerar med antalet, 7:

$$ \bar{x} = \dfrac{11\,750}{7} \approx 1\,679 $$

**Svar:** Cirka 1 679 kr

b) Värdena står redan i storleksordning. Medianen är det mittersta av de sju, alltså det fjärde värdet.

**Svar:** 1 200 kr

c) Det sista värdet, 4 900 kr (ett lyxhotell), är mycket större än de andra och drar upp medelvärdet. Sex av sju värden är mindre än medelvärdet. Medianen påverkas inte av ett enstaka extremt värde.

**Svar:** Medianen, eftersom det höga värdet drar upp medelvärdet.
:::
:::

::: variant industri
**Stilleståndstiden (min) för en maskin under sju dagar var 15, 20, 20, 25, 30, 35 och 240.<br>a) Beräkna medelvärdet.<br>b) Bestäm medianen.<br>c) Vilket lägesmått beskriver en typisk dags stillestånd bäst? Motivera.**

::: handskrift
typ: ma2a-lagevariant
variant: industri
:::

::: textlosning
a) Vi adderar värdena och dividerar med antalet, 7:

$$ \bar{x} = \dfrac{385}{7} = 55 $$

**Svar:** 55 min

b) Värdena står redan i storleksordning. Medianen är det mittersta av de sju, alltså det fjärde värdet.

**Svar:** 25 min

c) Det sista värdet, 240 min (en dag med ett större haveri), är mycket större än de andra och drar upp medelvärdet. Sex av sju värden är mindre än medelvärdet. Medianen påverkas inte av ett enstaka extremt värde.

**Svar:** Medianen, eftersom det höga värdet drar upp medelvärdet.
:::
:::

::: variant natur
**Antalet fåglar vid en fågelmatare under sju dagar var 18, 21, 24, 24, 26, 29 och 110.<br>a) Beräkna medelvärdet.<br>b) Bestäm medianen.<br>c) Vilket lägesmått beskriver ett typiskt antal bäst? Motivera.**

::: handskrift
typ: ma2a-lagevariant
variant: natur
:::

::: textlosning
a) Vi adderar värdena och dividerar med antalet, 7:

$$ \bar{x} = \dfrac{252}{7} = 36 $$

**Svar:** 36 fåglar

b) Värdena står redan i storleksordning. Medianen är det mittersta av de sju, alltså det fjärde värdet.

**Svar:** 24 fåglar

c) Det sista värdet, 110 fåglar (en dag när en flock steglitsor kom), är mycket större än de andra och drar upp medelvärdet. Sex av sju värden är mindre än medelvärdet. Medianen påverkas inte av ett enstaka extremt värde.

**Svar:** Medianen, eftersom det höga värdet drar upp medelvärdet.
:::
:::

::: variant restaurang
**Antalet gäster per kväll på en restaurang under en vecka var 42, 45, 48, 50, 53, 55 och 140.<br>a) Beräkna medelvärdet.<br>b) Bestäm medianen.<br>c) Vilket lägesmått beskriver ett typiskt antal gäster bäst? Motivera.**

::: handskrift
typ: ma2a-lagevariant
variant: restaurang
:::

::: textlosning
a) Vi adderar värdena och dividerar med antalet, 7:

$$ \bar{x} = \dfrac{433}{7} \approx 61{,}9 $$

**Svar:** Cirka 61,9 gäster

b) Värdena står redan i storleksordning. Medianen är det mittersta av de sju, alltså det fjärde värdet.

**Svar:** 50 gäster

c) Det sista värdet, 140 gäster (en kväll med ett bröllop), är mycket större än de andra och drar upp medelvärdet. Sex av sju värden är mindre än medelvärdet. Medianen påverkas inte av ett enstaka extremt värde.

**Svar:** Medianen, eftersom det höga värdet drar upp medelvärdet.
:::
:::

::: variant vvs
**Vattenförbrukningen (liter) under ett dygn i sju lägenheter var 280, 300, 320, 340, 350, 370 och 1 400.<br>a) Beräkna medelvärdet.<br>b) Bestäm medianen.<br>c) Vilket lägesmått beskriver en typisk förbrukning bäst? Motivera.**

::: handskrift
typ: ma2a-lagevariant
variant: vvs
:::

::: textlosning
a) Vi adderar värdena och dividerar med antalet, 7:

$$ \bar{x} = \dfrac{3\,360}{7} = 480 $$

**Svar:** 480 liter

b) Värdena står redan i storleksordning. Medianen är det mittersta av de sju, alltså det fjärde värdet.

**Svar:** 340 liter

c) Det sista värdet, 1 400 liter (en lägenhet med en läckande toalett), är mycket större än de andra och drar upp medelvärdet. Sex av sju värden är mindre än medelvärdet. Medianen påverkas inte av ett enstaka extremt värde.

**Svar:** Medianen, eftersom det höga värdet drar upp medelvärdet.
:::
:::

::: variant vard
**Väntetiden (min) på en akutmottagning för sju patienter var 25, 30, 35, 40, 45, 50 och 240.<br>a) Beräkna medelvärdet.<br>b) Bestäm medianen.<br>c) Vilket lägesmått beskriver en typisk väntetid bäst? Motivera.**

::: handskrift
typ: ma2a-lagevariant
variant: vard
:::

::: textlosning
a) Vi adderar värdena och dividerar med antalet, 7:

$$ \bar{x} = \dfrac{465}{7} \approx 66{,}4 $$

**Svar:** Cirka 66,4 min

b) Värdena står redan i storleksordning. Medianen är det mittersta av de sju, alltså det fjärde värdet.

**Svar:** 40 min

c) Det sista värdet, 240 min (en patient som fick vänta under en natt med många fall), är mycket större än de andra och drar upp medelvärdet. Sex av sju värden är mindre än medelvärdet. Medianen påverkas inte av ett enstaka extremt värde.

**Svar:** Medianen, eftersom det höga värdet drar upp medelvärdet.
:::
:::
:::

::: exempel "Exempel 3 — Medelvärde ur en frekvenstabell"
hjälpmedel: utan
**Tabellen visar antalet mål per match för ett fotbollslag under en säsong.**

| Antal mål | 0 | 1 | 2 | 3 | 4 |
|---|---|---|---|---|---|
| Antal matcher | 3 | 5 | 6 | 4 | 2 |

**a) Beräkna medelvärdet.<br>b) Bestäm medianen och typvärdet.**

::: handskrift
typ: ma2a-frekvens
:::

::: textlosning
a) Laget spelade $3 + 5 + 6 + 4 + 2 = 20$ matcher. Tre matcher med 0 mål
ger 0 mål, fem matcher med 1 mål ger 5 mål och så vidare:

$$
0 \cdot 3 + 1 \cdot 5 + 2 \cdot 6 + 3 \cdot 4 + 4 \cdot 2 = 37
$$

$$
\bar{x} = \dfrac{37}{20} = 1{,}85
$$

**Svar:** 1,85 mål per match

b) Med 20 värden är medianen medelvärdet av det 10:e och det 11:e. De tre
första matcherna har 0 mål, de fem nästa 1 mål (match 4–8) och de sex
nästa 2 mål (match 9–14). Både den 10:e och den 11:e har alltså 2 mål.
Värdet 2 förekommer flest gånger, 6.

**Svar:** Medianen är 2 mål och typvärdet 2 mål.
:::
:::

::: sammanfattning "Sammanfattning"
::: sampunkt "Medelvärde"
- Summan delat med antalet.
- Påverkas av extremvärden.
:::

::: sampunkt "Median"
- Mittersta värdet i storleksordning.
- Jämnt antal: medel av de två mittersta.
- Påverkas inte av extremvärden.
:::

::: sampunkt "Typvärde"
- Det vanligaste värdet.
- Fungerar även för data som inte är tal.
:::

::: sampunkt "Diagram"
- Stapel: jämföra grupper.
- Linje: förändring över tid.
- Cirkel: andelar av en helhet.
:::
:::
