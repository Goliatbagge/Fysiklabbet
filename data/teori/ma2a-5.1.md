---
id: ma2a-5.1
title: Lägesmått och diagram
course: Matematik nivå 2a
chapter: Statistik
chapterNumber: 5
section: '5.1'
---

# Lägesmått och diagram

Från nivå 1a kan du beräkna medelvärde, median och typvärde och läsa av stapeldiagram,
linjediagram och cirkeldiagram. Det repeterar vi här. Nytt är hur ett **extremvärde** påverkar
lägesmåtten, hur många mätvärden samlas i **klasser** och ritas i ett **histogram**, och hur man
räknar baklänges från lägesmåtten till värdena.

## Repetition: tre lägesmått

Ett **lägesmått** är ett enda värde som beskriver var värdena ligger, ett slags typiskt värde.

::: formel "Lägesmått"
**Medelvärde:** summan av alla värden dividerad med antalet värden. Medelvärdet skrivs
$\bar{x}$, som läses ”x-streck”.

$$
\bar{x} = \dfrac{\text{summan av värdena}}{\text{antalet värden}}
$$

**Median:** det mittersta värdet när värdena står i storleksordning. Är antalet värden jämnt
finns två värden i mitten. Då är medianen medelvärdet av dem.

**Typvärde:** det värde som förekommer flest gånger.
:::

## Extremvärden

Sju personer ringer till en kundtjänst. De får vänta 4, 5, 6, 6, 7, 8 och 20 minuter. Värdet 20
ligger långt från de andra. Ett sådant värde kallas **extremvärde**.
Figuren visar väntetiderna med och utan extremvärdet.

::: figur
<svg viewBox="-5 -100 251 260" width="346" height="359" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="Två tallinjer med väntetider i minuter. Överst värdena 4, 5, 6, 6, 7, 8 och 20 med medianen 6 och medelvärdet 8. Underst samma värden utan 20, där både medianen och medelvärdet är 6.">
<text x="0" y="-84" font-size="14" text-anchor="start" fill="#1d2733" font-weight="600">Med extremvärdet 20</text>
<line x1="0" y1="0" x2="234" y2="0" stroke="#2b3a4a" stroke-width="1.6"/>
<polygon points="242,0 233,-4.5 233,4.5" fill="#2b3a4a"/>
<line x1="0" y1="-4" x2="0" y2="4" stroke="#2b3a4a" stroke-width="1.6"/>
<text x="0" y="19" font-size="14" text-anchor="middle" fill="#1d2733">0</text>
<line x1="48" y1="-4" x2="48" y2="4" stroke="#2b3a4a" stroke-width="1.6"/>
<text x="48" y="19" font-size="14" text-anchor="middle" fill="#1d2733">5</text>
<line x1="96" y1="-4" x2="96" y2="4" stroke="#2b3a4a" stroke-width="1.6"/>
<text x="96" y="19" font-size="14" text-anchor="middle" fill="#1d2733">10</text>
<line x1="144" y1="-4" x2="144" y2="4" stroke="#2b3a4a" stroke-width="1.6"/>
<text x="144" y="19" font-size="14" text-anchor="middle" fill="#1d2733">15</text>
<line x1="192" y1="-4" x2="192" y2="4" stroke="#2b3a4a" stroke-width="1.6"/>
<text x="192" y="19" font-size="14" text-anchor="middle" fill="#1d2733">20</text>
<text x="242" y="19" font-size="14" text-anchor="end" fill="#1d2733">min</text>
<text x="242" y="-9" font-size="14" text-anchor="end" fill="#1d2733">tid</text>
<line x1="57.6" y1="0" x2="57.6" y2="-52" stroke="#1f5fae" stroke-width="2"/>
<text x="59.6" y="-58" font-size="14" text-anchor="end" fill="#1f5fae" font-weight="600">median 6</text>
<line x1="76.8" y1="0" x2="76.8" y2="-52" stroke="#c2410c" stroke-width="2" stroke-dasharray="5 3"/>
<text x="74.8" y="-58" font-size="14" text-anchor="start" fill="#c2410c" font-weight="600">medelvärde 8</text>
<circle cx="38.4" cy="-12" r="5.4" fill="#2b3a4a"/>
<circle cx="48" cy="-12" r="5.4" fill="#2b3a4a"/>
<circle cx="57.6" cy="-12" r="5.4" fill="#2b3a4a"/>
<circle cx="57.6" cy="-25" r="5.4" fill="#2b3a4a"/>
<circle cx="67.2" cy="-12" r="5.4" fill="#2b3a4a"/>
<circle cx="76.8" cy="-12" r="5.4" fill="#2b3a4a"/>
<circle cx="192" cy="-12" r="5.4" fill="#c2410c"/>
<text x="0" y="52" font-size="14" text-anchor="start" fill="#1d2733" font-weight="600">Utan extremvärdet</text>
<line x1="0" y1="136" x2="234" y2="136" stroke="#2b3a4a" stroke-width="1.6"/>
<polygon points="242,136 233,131.5 233,140.5" fill="#2b3a4a"/>
<line x1="0" y1="132" x2="0" y2="140" stroke="#2b3a4a" stroke-width="1.6"/>
<text x="0" y="155" font-size="14" text-anchor="middle" fill="#1d2733">0</text>
<line x1="48" y1="132" x2="48" y2="140" stroke="#2b3a4a" stroke-width="1.6"/>
<text x="48" y="155" font-size="14" text-anchor="middle" fill="#1d2733">5</text>
<line x1="96" y1="132" x2="96" y2="140" stroke="#2b3a4a" stroke-width="1.6"/>
<text x="96" y="155" font-size="14" text-anchor="middle" fill="#1d2733">10</text>
<line x1="144" y1="132" x2="144" y2="140" stroke="#2b3a4a" stroke-width="1.6"/>
<text x="144" y="155" font-size="14" text-anchor="middle" fill="#1d2733">15</text>
<line x1="192" y1="132" x2="192" y2="140" stroke="#2b3a4a" stroke-width="1.6"/>
<text x="192" y="155" font-size="14" text-anchor="middle" fill="#1d2733">20</text>
<text x="242" y="155" font-size="14" text-anchor="end" fill="#1d2733">min</text>
<text x="242" y="127" font-size="14" text-anchor="end" fill="#1d2733">tid</text>
<line x1="57.6" y1="136" x2="57.6" y2="84" stroke="#1f5fae" stroke-width="2"/>
<text x="23.6" y="78" font-size="14" text-anchor="start" fill="#1f5fae" font-weight="600">median 6 och medelvärde 6</text>
<circle cx="38.4" cy="124" r="5.4" fill="#2b3a4a"/>
<circle cx="48" cy="124" r="5.4" fill="#2b3a4a"/>
<circle cx="57.6" cy="124" r="5.4" fill="#2b3a4a"/>
<circle cx="57.6" cy="111" r="5.4" fill="#2b3a4a"/>
<circle cx="67.2" cy="124" r="5.4" fill="#2b3a4a"/>
<circle cx="76.8" cy="124" r="5.4" fill="#2b3a4a"/>
</svg>

Extremvärdet drar medelvärdet åt höger, från 6 till 8. Medianen är 6 i båda fallen.
:::

- **Medelvärdet** tar hänsyn till alla värden. Därför kan ett enda extremvärde ändra det mycket.
- **Medianen** påverkas lite eller inte alls av ett extremvärde. Den passar bra för löner, priser
  och väntetider, där några få värden kan vara mycket större än resten.
- **Typvärdet** går att använda även när svaren inte är tal, till exempel vilken färg som är
  vanligast.

::: exempel "Exempel 1 — Med och utan extremvärde (Grund)"
hjälpmedel: räknare
::: variant standard
**Priset (kr) för sex begagnade cyklar i en annons är 1 800, 14 000, 2 200, 1 400, 2 500 och 2 100.<br>a) Bestäm medelvärdet och medianen.<br>b) Den dyraste är en elcykel. Ta bort det priset och bestäm medelvärdet och medianen igen.<br>c) Vilket lägesmått för alla sex värden beskriver bäst priset på en vanlig begagnad cykel? Motivera.**

::: handskrift
typ: ma2a-lagevariant
variant: standard
:::

::: textlosning
**a)** Vi adderar de sex värdena. Summan är 24 000. Sedan dividerar vi med antalet:

$$
\bar{x} = \dfrac{24\,000}{6} = 4\,000
$$

För medianen skriver vi värdena i storleksordning:

1 400, 1 800, **2 100**, **2 200**, 2 500, 14 000

Antalet värden är jämnt. Medianen är medelvärdet av de två mittersta:

$$
\dfrac{2\,100 + 2\,200}{2} = 2\,150
$$

**Svar:** Medelvärdet är 4 000 kr och medianen 2 150 kr.

**b)** Extremvärdet är 14 000. Utan det är summan 24 000 − 14 000 = 10 000, och antalet värden är 5:

$$
\bar{x} = \dfrac{10\,000}{5} = 2\,000
$$

Nu är antalet värden udda. Medianen är det mittersta värdet:

1 400, 1 800, **2 100**, 2 200, 2 500

**Svar:** Medelvärdet är 2 000 kr och medianen 2 100 kr.

**c)** Medelvärdet ändras från 4 000 till 2 000 när ett enda värde tas bort. Medianen ändras bara från 2 150 till 2 100. Fem av de sex värdena är mindre än medelvärdet 4 000.

**Svar:** Medianen, eftersom extremvärdet drar upp medelvärdet.
:::
:::

::: variant barn
**Antalet besökare på en öppen förskola under sex dagar var 14, 17, 57, 12, 17 och 15.<br>a) Bestäm medelvärdet och medianen.<br>b) Dagen med flest besökare var det dockteater. Ta bort det värdet och bestäm medelvärdet och medianen igen.<br>c) Vilket lägesmått för alla sex värden beskriver bäst antalet besökare en vanlig dag? Motivera.**

::: handskrift
typ: ma2a-lagevariant
variant: barn
:::

::: textlosning
**a)** Vi adderar de sex värdena. Summan är 132. Sedan dividerar vi med antalet:

$$
\bar{x} = \dfrac{132}{6} = 22
$$

För medianen skriver vi värdena i storleksordning:

12, 14, **15**, **17**, 17, 57

Antalet värden är jämnt. Medianen är medelvärdet av de två mittersta:

$$
\dfrac{15 + 17}{2} = 16
$$

**Svar:** Medelvärdet är 22 besökare och medianen 16 besökare.

**b)** Extremvärdet är 57. Utan det är summan 132 − 57 = 75, och antalet värden är 5:

$$
\bar{x} = \dfrac{75}{5} = 15
$$

Nu är antalet värden udda. Medianen är det mittersta värdet:

12, 14, **15**, 17, 17

**Svar:** Medelvärdet är 15 besökare och medianen 15 besökare.

**c)** Medelvärdet ändras från 22 till 15 när ett enda värde tas bort. Medianen ändras bara från 16 till 15. Fem av de sex värdena är mindre än medelvärdet 22.

**Svar:** Medianen, eftersom extremvärdet drar upp medelvärdet.
:::
:::

::: variant bygg
**Tiden (dagar) för sex badrumsrenoveringar var 15, 12, 18, 45, 13 och 17.<br>a) Bestäm medelvärdet och medianen.<br>b) Den som tog längst tid hade en fuktskada. Ta bort det värdet och bestäm medelvärdet och medianen igen.<br>c) Vilket lägesmått för alla sex värden beskriver bäst tiden för en vanlig renovering? Motivera.**

::: handskrift
typ: ma2a-lagevariant
variant: bygg
:::

::: textlosning
**a)** Vi adderar de sex värdena. Summan är 120. Sedan dividerar vi med antalet:

$$
\bar{x} = \dfrac{120}{6} = 20
$$

För medianen skriver vi värdena i storleksordning:

12, 13, **15**, **17**, 18, 45

Antalet värden är jämnt. Medianen är medelvärdet av de två mittersta:

$$
\dfrac{15 + 17}{2} = 16
$$

**Svar:** Medelvärdet är 20 dagar och medianen 16 dagar.

**b)** Extremvärdet är 45. Utan det är summan 120 − 45 = 75, och antalet värden är 5:

$$
\bar{x} = \dfrac{75}{5} = 15
$$

Nu är antalet värden udda. Medianen är det mittersta värdet:

12, 13, **15**, 17, 18

**Svar:** Medelvärdet är 15 dagar och medianen 15 dagar.

**c)** Medelvärdet ändras från 20 till 15 när ett enda värde tas bort. Medianen ändras bara från 16 till 15. Fem av de sex värdena är mindre än medelvärdet 20.

**Svar:** Medianen, eftersom extremvärdet drar upp medelvärdet.
:::
:::

::: variant el
**Elförbrukningen (kWh) under en månad i sex lägenheter var 210, 160, 230, 1 100, 180 och 220.<br>a) Bestäm medelvärdet och medianen.<br>b) Lägenheten med högst förbrukning har elvärme. Ta bort det värdet och bestäm medelvärdet och medianen igen.<br>c) Vilket lägesmått för alla sex värden beskriver bäst förbrukningen i en vanlig lägenhet? Motivera.**

::: handskrift
typ: ma2a-lagevariant
variant: el
:::

::: textlosning
**a)** Vi adderar de sex värdena. Summan är 2 100. Sedan dividerar vi med antalet:

$$
\bar{x} = \dfrac{2\,100}{6} = 350
$$

För medianen skriver vi värdena i storleksordning:

160, 180, **210**, **220**, 230, 1 100

Antalet värden är jämnt. Medianen är medelvärdet av de två mittersta:

$$
\dfrac{210 + 220}{2} = 215
$$

**Svar:** Medelvärdet är 350 kWh och medianen 215 kWh.

**b)** Extremvärdet är 1 100. Utan det är summan 2 100 − 1 100 = 1 000, och antalet värden är 5:

$$
\bar{x} = \dfrac{1\,000}{5} = 200
$$

Nu är antalet värden udda. Medianen är det mittersta värdet:

160, 180, **210**, 220, 230

**Svar:** Medelvärdet är 200 kWh och medianen 210 kWh.

**c)** Medelvärdet ändras från 350 till 200 när ett enda värde tas bort. Medianen ändras bara från 215 till 210. Fem av de sex värdena är mindre än medelvärdet 350.

**Svar:** Medianen, eftersom extremvärdet drar upp medelvärdet.
:::
:::

::: variant fordon
**Kostnaden (kr) för sex reparationer på en bilverkstad var 2 500, 1 800, 17 500, 2 700, 3 400 och 2 100.<br>a) Bestäm medelvärdet och medianen.<br>b) Den dyraste var ett byte av växellåda. Ta bort det värdet och bestäm medelvärdet och medianen igen.<br>c) Vilket lägesmått för alla sex värden beskriver bäst kostnaden för en vanlig reparation? Motivera.**

::: handskrift
typ: ma2a-lagevariant
variant: fordon
:::

::: textlosning
**a)** Vi adderar de sex värdena. Summan är 30 000. Sedan dividerar vi med antalet:

$$
\bar{x} = \dfrac{30\,000}{6} = 5\,000
$$

För medianen skriver vi värdena i storleksordning:

1 800, 2 100, **2 500**, **2 700**, 3 400, 17 500

Antalet värden är jämnt. Medianen är medelvärdet av de två mittersta:

$$
\dfrac{2\,500 + 2\,700}{2} = 2\,600
$$

**Svar:** Medelvärdet är 5 000 kr och medianen 2 600 kr.

**b)** Extremvärdet är 17 500. Utan det är summan 30 000 − 17 500 = 12 500, och antalet värden är 5:

$$
\bar{x} = \dfrac{12\,500}{5} = 2\,500
$$

Nu är antalet värden udda. Medianen är det mittersta värdet:

1 800, 2 100, **2 500**, 2 700, 3 400

**Svar:** Medelvärdet är 2 500 kr och medianen 2 500 kr.

**c)** Medelvärdet ändras från 5 000 till 2 500 när ett enda värde tas bort. Medianen ändras bara från 2 600 till 2 500. Fem av de sex värdena är mindre än medelvärdet 5 000.

**Svar:** Medianen, eftersom extremvärdet drar upp medelvärdet.
:::
:::

::: variant frisor
**Priset (kr) för en klippning på sex salonger är 460, 380, 510, 420, 1 350 och 480.<br>a) Bestäm medelvärdet och medianen.<br>b) Den dyraste är en lyxsalong. Ta bort det priset och bestäm medelvärdet och medianen igen.<br>c) Vilket lägesmått för alla sex värden beskriver bäst priset på en vanlig salong? Motivera.**

::: handskrift
typ: ma2a-lagevariant
variant: frisor
:::

::: textlosning
**a)** Vi adderar de sex värdena. Summan är 3 600. Sedan dividerar vi med antalet:

$$
\bar{x} = \dfrac{3\,600}{6} = 600
$$

För medianen skriver vi värdena i storleksordning:

380, 420, **460**, **480**, 510, 1 350

Antalet värden är jämnt. Medianen är medelvärdet av de två mittersta:

$$
\dfrac{460 + 480}{2} = 470
$$

**Svar:** Medelvärdet är 600 kr och medianen 470 kr.

**b)** Extremvärdet är 1 350. Utan det är summan 3 600 − 1 350 = 2 250, och antalet värden är 5:

$$
\bar{x} = \dfrac{2\,250}{5} = 450
$$

Nu är antalet värden udda. Medianen är det mittersta värdet:

380, 420, **460**, 480, 510

**Svar:** Medelvärdet är 450 kr och medianen 460 kr.

**c)** Medelvärdet ändras från 600 till 450 när ett enda värde tas bort. Medianen ändras bara från 470 till 460. Fem av de sex värdena är mindre än medelvärdet 600.

**Svar:** Medianen, eftersom extremvärdet drar upp medelvärdet.
:::
:::

::: variant handel
**Antalet sålda jackor per dag i en butik under sex dagar var 12, 17, 63, 11, 20 och 15.<br>a) Bestäm medelvärdet och medianen.<br>b) Dagen med flest sålda var reans första dag. Ta bort det värdet och bestäm medelvärdet och medianen igen.<br>c) Vilket lägesmått för alla sex värden beskriver bäst försäljningen en vanlig dag? Motivera.**

::: handskrift
typ: ma2a-lagevariant
variant: handel
:::

::: textlosning
**a)** Vi adderar de sex värdena. Summan är 138. Sedan dividerar vi med antalet:

$$
\bar{x} = \dfrac{138}{6} = 23
$$

För medianen skriver vi värdena i storleksordning:

11, 12, **15**, **17**, 20, 63

Antalet värden är jämnt. Medianen är medelvärdet av de två mittersta:

$$
\dfrac{15 + 17}{2} = 16
$$

**Svar:** Medelvärdet är 23 jackor och medianen 16 jackor.

**b)** Extremvärdet är 63. Utan det är summan 138 − 63 = 75, och antalet värden är 5:

$$
\bar{x} = \dfrac{75}{5} = 15
$$

Nu är antalet värden udda. Medianen är det mittersta värdet:

11, 12, **15**, 17, 20

**Svar:** Medelvärdet är 15 jackor och medianen 15 jackor.

**c)** Medelvärdet ändras från 23 till 15 när ett enda värde tas bort. Medianen ändras bara från 16 till 15. Fem av de sex värdena är mindre än medelvärdet 23.

**Svar:** Medianen, eftersom extremvärdet drar upp medelvärdet.
:::
:::

::: variant hotell
**Priset (kr) för ett dubbelrum på sex hotell i en stad är 1 200, 950, 4 800, 1 500, 1 050 och 1 300.<br>a) Bestäm medelvärdet och medianen.<br>b) Det dyraste är ett lyxhotell. Ta bort det priset och bestäm medelvärdet och medianen igen.<br>c) Vilket lägesmått för alla sex värden beskriver bäst priset på ett vanligt hotell? Motivera.**

::: handskrift
typ: ma2a-lagevariant
variant: hotell
:::

::: textlosning
**a)** Vi adderar de sex värdena. Summan är 10 800. Sedan dividerar vi med antalet:

$$
\bar{x} = \dfrac{10\,800}{6} = 1\,800
$$

För medianen skriver vi värdena i storleksordning:

950, 1 050, **1 200**, **1 300**, 1 500, 4 800

Antalet värden är jämnt. Medianen är medelvärdet av de två mittersta:

$$
\dfrac{1\,200 + 1\,300}{2} = 1\,250
$$

**Svar:** Medelvärdet är 1 800 kr och medianen 1 250 kr.

**b)** Extremvärdet är 4 800. Utan det är summan 10 800 − 4 800 = 6 000, och antalet värden är 5:

$$
\bar{x} = \dfrac{6\,000}{5} = 1\,200
$$

Nu är antalet värden udda. Medianen är det mittersta värdet:

950, 1 050, **1 200**, 1 300, 1 500

**Svar:** Medelvärdet är 1 200 kr och medianen 1 200 kr.

**c)** Medelvärdet ändras från 1 800 till 1 200 när ett enda värde tas bort. Medianen ändras bara från 1 250 till 1 200. Fem av de sex värdena är mindre än medelvärdet 1 800.

**Svar:** Medianen, eftersom extremvärdet drar upp medelvärdet.
:::
:::

::: variant industri
**Tiden (min) som en maskin stod stilla under sex arbetsdagar var 22, 30, 14, 130, 26 och 18.<br>a) Bestäm medelvärdet och medianen.<br>b) Den dag då maskinen stod stilla längst gick en motor sönder. Ta bort det värdet och bestäm medelvärdet och medianen igen.<br>c) Vilket lägesmått för alla sex värden beskriver bäst tiden en vanlig dag? Motivera.**

::: handskrift
typ: ma2a-lagevariant
variant: industri
:::

::: textlosning
**a)** Vi adderar de sex värdena. Summan är 240. Sedan dividerar vi med antalet:

$$
\bar{x} = \dfrac{240}{6} = 40
$$

För medianen skriver vi värdena i storleksordning:

14, 18, **22**, **26**, 30, 130

Antalet värden är jämnt. Medianen är medelvärdet av de två mittersta:

$$
\dfrac{22 + 26}{2} = 24
$$

**Svar:** Medelvärdet är 40 min och medianen 24 min.

**b)** Extremvärdet är 130. Utan det är summan 240 − 130 = 110, och antalet värden är 5:

$$
\bar{x} = \dfrac{110}{5} = 22
$$

Nu är antalet värden udda. Medianen är det mittersta värdet:

14, 18, **22**, 26, 30

**Svar:** Medelvärdet är 22 min och medianen 22 min.

**c)** Medelvärdet ändras från 40 till 22 när ett enda värde tas bort. Medianen ändras bara från 24 till 22. Fem av de sex värdena är mindre än medelvärdet 40.

**Svar:** Medianen, eftersom extremvärdet drar upp medelvärdet.
:::
:::

::: variant natur
**Antalet fåglar vid en fågelmatning under sex dagar var 24, 31, 17, 28, 90 och 20.<br>a) Bestäm medelvärdet och medianen.<br>b) Dagen med flest fåglar kom en stor flock steglitsor. Ta bort det värdet och bestäm medelvärdet och medianen igen.<br>c) Vilket lägesmått för alla sex värden beskriver bäst antalet fåglar en vanlig dag? Motivera.**

::: handskrift
typ: ma2a-lagevariant
variant: natur
:::

::: textlosning
**a)** Vi adderar de sex värdena. Summan är 210. Sedan dividerar vi med antalet:

$$
\bar{x} = \dfrac{210}{6} = 35
$$

För medianen skriver vi värdena i storleksordning:

17, 20, **24**, **28**, 31, 90

Antalet värden är jämnt. Medianen är medelvärdet av de två mittersta:

$$
\dfrac{24 + 28}{2} = 26
$$

**Svar:** Medelvärdet är 35 fåglar och medianen 26 fåglar.

**b)** Extremvärdet är 90. Utan det är summan 210 − 90 = 120, och antalet värden är 5:

$$
\bar{x} = \dfrac{120}{5} = 24
$$

Nu är antalet värden udda. Medianen är det mittersta värdet:

17, 20, **24**, 28, 31

**Svar:** Medelvärdet är 24 fåglar och medianen 24 fåglar.

**c)** Medelvärdet ändras från 35 till 24 när ett enda värde tas bort. Medianen ändras bara från 26 till 24. Fem av de sex värdena är mindre än medelvärdet 35.

**Svar:** Medianen, eftersom extremvärdet drar upp medelvärdet.
:::
:::

::: variant restaurang
**Antalet gäster på en restaurang under sex kvällar var 46, 38, 54, 124, 42 och 50.<br>a) Bestäm medelvärdet och medianen.<br>b) Kvällen med flest gäster var det bröllop. Ta bort det värdet och bestäm medelvärdet och medianen igen.<br>c) Vilket lägesmått för alla sex värden beskriver bäst antalet gäster en vanlig kväll? Motivera.**

::: handskrift
typ: ma2a-lagevariant
variant: restaurang
:::

::: textlosning
**a)** Vi adderar de sex värdena. Summan är 354. Sedan dividerar vi med antalet:

$$
\bar{x} = \dfrac{354}{6} = 59
$$

För medianen skriver vi värdena i storleksordning:

38, 42, **46**, **50**, 54, 124

Antalet värden är jämnt. Medianen är medelvärdet av de två mittersta:

$$
\dfrac{46 + 50}{2} = 48
$$

**Svar:** Medelvärdet är 59 gäster och medianen 48 gäster.

**b)** Extremvärdet är 124. Utan det är summan 354 − 124 = 230, och antalet värden är 5:

$$
\bar{x} = \dfrac{230}{5} = 46
$$

Nu är antalet värden udda. Medianen är det mittersta värdet:

38, 42, **46**, 50, 54

**Svar:** Medelvärdet är 46 gäster och medianen 46 gäster.

**c)** Medelvärdet ändras från 59 till 46 när ett enda värde tas bort. Medianen ändras bara från 48 till 46. Fem av de sex värdena är mindre än medelvärdet 59.

**Svar:** Medianen, eftersom extremvärdet drar upp medelvärdet.
:::
:::

::: variant vvs
**Vattenförbrukningen (liter) under ett dygn i sex lägenheter var 330, 260, 370, 290, 1 400 och 350.<br>a) Bestäm medelvärdet och medianen.<br>b) Lägenheten med högst förbrukning har en läckande toalett. Ta bort det värdet och bestäm medelvärdet och medianen igen.<br>c) Vilket lägesmått för alla sex värden beskriver bäst förbrukningen i en vanlig lägenhet? Motivera.**

::: handskrift
typ: ma2a-lagevariant
variant: vvs
:::

::: textlosning
**a)** Vi adderar de sex värdena. Summan är 3 000. Sedan dividerar vi med antalet:

$$
\bar{x} = \dfrac{3\,000}{6} = 500
$$

För medianen skriver vi värdena i storleksordning:

260, 290, **330**, **350**, 370, 1 400

Antalet värden är jämnt. Medianen är medelvärdet av de två mittersta:

$$
\dfrac{330 + 350}{2} = 340
$$

**Svar:** Medelvärdet är 500 liter och medianen 340 liter.

**b)** Extremvärdet är 1 400. Utan det är summan 3 000 − 1 400 = 1 600, och antalet värden är 5:

$$
\bar{x} = \dfrac{1\,600}{5} = 320
$$

Nu är antalet värden udda. Medianen är det mittersta värdet:

260, 290, **330**, 350, 370

**Svar:** Medelvärdet är 320 liter och medianen 330 liter.

**c)** Medelvärdet ändras från 500 till 320 när ett enda värde tas bort. Medianen ändras bara från 340 till 330. Fem av de sex värdena är mindre än medelvärdet 500.

**Svar:** Medianen, eftersom extremvärdet drar upp medelvärdet.
:::
:::

::: variant vard
**Väntetiden (min) för sex patienter på en akutmottagning var 35, 55, 25, 230, 30 och 45.<br>a) Bestäm medelvärdet och medianen.<br>b) Den som väntade längst kom samtidigt som en stor olycka. Ta bort det värdet och bestäm medelvärdet och medianen igen.<br>c) Vilket lägesmått för alla sex värden beskriver bäst väntetiden för en vanlig patient? Motivera.**

::: handskrift
typ: ma2a-lagevariant
variant: vard
:::

::: textlosning
**a)** Vi adderar de sex värdena. Summan är 420. Sedan dividerar vi med antalet:

$$
\bar{x} = \dfrac{420}{6} = 70
$$

För medianen skriver vi värdena i storleksordning:

25, 30, **35**, **45**, 55, 230

Antalet värden är jämnt. Medianen är medelvärdet av de två mittersta:

$$
\dfrac{35 + 45}{2} = 40
$$

**Svar:** Medelvärdet är 70 min och medianen 40 min.

**b)** Extremvärdet är 230. Utan det är summan 420 − 230 = 190, och antalet värden är 5:

$$
\bar{x} = \dfrac{190}{5} = 38
$$

Nu är antalet värden udda. Medianen är det mittersta värdet:

25, 30, **35**, 45, 55

**Svar:** Medelvärdet är 38 min och medianen 35 min.

**c)** Medelvärdet ändras från 70 till 38 när ett enda värde tas bort. Medianen ändras bara från 40 till 35. Fem av de sex värdena är mindre än medelvärdet 70.

**Svar:** Medianen, eftersom extremvärdet drar upp medelvärdet.
:::
:::
:::

## Vilket diagram passar?

| Diagram | Visar |
|---|---|
| Stapeldiagram | antal eller värden för olika grupper |
| Linjediagram | hur något ändras över tid |
| Cirkeldiagram | hur en helhet är uppdelad |
| Histogram | hur många mätvärden fördelar sig |

De tre första känner du till. Histogrammet är nytt.

## Klasser och histogram

Väger man 40 ägg blir nästan alla vikter olika. Ett stapeldiagram med en stapel för varje vikt
säger då ingenting. I stället samlar man vikterna i grupper som kallas **klasser**.

Klassen $55 \leq x < 60$ innehåller alla vikter från och med 55 g upp till 60 g, men inte 60 g.
Ett ägg på precis 60 g hör till nästa klass, $60 \leq x < 65$. Figuren visar alla 40 äggen.

::: figur
<svg viewBox="-26 -172 233 198" width="322" height="273" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="Histogram över vikten hos 40 ägg. 4 ägg väger 50 till 55 gram, 10 ägg 55 till 60, 14 ägg 60 till 65, 8 ägg 65 till 70 och 4 ägg 70 till 75.">
<line x1="0" y1="-20" x2="160" y2="-20" stroke="rgba(31,37,48,0.17)" stroke-width="1"/>
<line x1="0" y1="-40" x2="160" y2="-40" stroke="rgba(31,37,48,0.17)" stroke-width="1"/>
<line x1="0" y1="-60" x2="160" y2="-60" stroke="rgba(31,37,48,0.17)" stroke-width="1"/>
<line x1="0" y1="-80" x2="160" y2="-80" stroke="rgba(31,37,48,0.17)" stroke-width="1"/>
<line x1="0" y1="-100" x2="160" y2="-100" stroke="rgba(31,37,48,0.17)" stroke-width="1"/>
<line x1="0" y1="-120" x2="160" y2="-120" stroke="rgba(31,37,48,0.17)" stroke-width="1"/>
<line x1="0" y1="-140" x2="160" y2="-140" stroke="rgba(31,37,48,0.17)" stroke-width="1"/>
<rect x="0" y="-40" width="32" height="40" fill="#a9c5e8" stroke="#1f5fae" stroke-width="1.4"/>
<rect x="32" y="-100" width="32" height="100" fill="#a9c5e8" stroke="#1f5fae" stroke-width="1.4"/>
<rect x="64" y="-140" width="32" height="140" fill="#a9c5e8" stroke="#1f5fae" stroke-width="1.4"/>
<rect x="96" y="-80" width="32" height="80" fill="#a9c5e8" stroke="#1f5fae" stroke-width="1.4"/>
<rect x="128" y="-40" width="32" height="40" fill="#a9c5e8" stroke="#1f5fae" stroke-width="1.4"/>
<line x1="0" y1="0" x2="196" y2="0" stroke="#2b3a4a" stroke-width="1.6"/>
<polygon points="204,0 195,-4.5 195,4.5" fill="#2b3a4a"/>
<line x1="0" y1="0" x2="0" y2="-160" stroke="#2b3a4a" stroke-width="1.6"/>
<polygon points="0,-168 -4.5,-159 4.5,-159" fill="#2b3a4a"/>
<text x="-7" y="5" font-size="14" text-anchor="end" fill="#1d2733">0</text>
<text x="-7" y="-15" font-size="14" text-anchor="end" fill="#1d2733">2</text>
<text x="-7" y="-35" font-size="14" text-anchor="end" fill="#1d2733">4</text>
<text x="-7" y="-55" font-size="14" text-anchor="end" fill="#1d2733">6</text>
<text x="-7" y="-75" font-size="14" text-anchor="end" fill="#1d2733">8</text>
<text x="-7" y="-95" font-size="14" text-anchor="end" fill="#1d2733">10</text>
<text x="-7" y="-115" font-size="14" text-anchor="end" fill="#1d2733">12</text>
<text x="-7" y="-135" font-size="14" text-anchor="end" fill="#1d2733">14</text>
<line x1="0" y1="0" x2="0" y2="5" stroke="#2b3a4a" stroke-width="1.6"/>
<text x="0" y="20" font-size="14" text-anchor="middle" fill="#1d2733">50</text>
<line x1="32" y1="0" x2="32" y2="5" stroke="#2b3a4a" stroke-width="1.6"/>
<text x="32" y="20" font-size="14" text-anchor="middle" fill="#1d2733">55</text>
<line x1="64" y1="0" x2="64" y2="5" stroke="#2b3a4a" stroke-width="1.6"/>
<text x="64" y="20" font-size="14" text-anchor="middle" fill="#1d2733">60</text>
<line x1="96" y1="0" x2="96" y2="5" stroke="#2b3a4a" stroke-width="1.6"/>
<text x="96" y="20" font-size="14" text-anchor="middle" fill="#1d2733">65</text>
<line x1="128" y1="0" x2="128" y2="5" stroke="#2b3a4a" stroke-width="1.6"/>
<text x="128" y="20" font-size="14" text-anchor="middle" fill="#1d2733">70</text>
<line x1="160" y1="0" x2="160" y2="5" stroke="#2b3a4a" stroke-width="1.6"/>
<text x="160" y="20" font-size="14" text-anchor="middle" fill="#1d2733">75</text>
<text x="9" y="-157" font-size="14" text-anchor="start" fill="#1d2733">antal ägg</text>
<text x="204" y="-9" font-size="14" text-anchor="end" fill="#1d2733">vikt</text>
<text x="204" y="20" font-size="14" text-anchor="end" fill="#1d2733">g</text>
</svg>

Ett **histogram** har en stapel för varje klass. Stapelns höjd visar hur många värden klassen
innehåller. Staplarna står tätt, eftersom nästa klass börjar där den förra slutar.
:::

I figuren väger 10 ägg minst 55 g men mindre än 60 g.

::: formel "Klassmitt"
**Klassmitten** är värdet mitt i klassen. Den är medelvärdet av klassens två gränser. Klassen
$55 \leq x < 60$ har klassmitten

$$
\dfrac{55 + 60}{2} = 57{,}5
$$
:::

I ett histogram syns inte de exakta värdena. När vi beräknar medelvärdet räknar vi därför som om
alla värden i en klass är lika med klassmitten. Medelvärdet blir en uppskattning.

::: exempel "Exempel 2 — Läsa av och räkna med ett histogram (Mellan)"
hjälpmedel: utan
**Histogrammet visar hur många timmar 20 personer använde mobilen under ett dygn.<br>a) Hur många personer använde mobilen i minst 4 timmar?<br>b) Beräkna medelvärdet med hjälp av klassmitterna.<br>c) I vilken klass ligger medianen?**

::: figur
<svg viewBox="-18 -168 191 194" width="264" height="268" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="Histogram över skärmtid. 3 personer har 0 till 2 timmar, 8 personer 2 till 4 timmar, 6 personer 4 till 6 timmar och 3 personer 6 till 8 timmar.">
<line x1="0" y1="-17" x2="132" y2="-17" stroke="rgba(31,37,48,0.17)" stroke-width="1"/>
<line x1="0" y1="-34" x2="132" y2="-34" stroke="rgba(31,37,48,0.17)" stroke-width="1"/>
<line x1="0" y1="-51" x2="132" y2="-51" stroke="rgba(31,37,48,0.17)" stroke-width="1"/>
<line x1="0" y1="-68" x2="132" y2="-68" stroke="rgba(31,37,48,0.17)" stroke-width="1"/>
<line x1="0" y1="-85" x2="132" y2="-85" stroke="rgba(31,37,48,0.17)" stroke-width="1"/>
<line x1="0" y1="-102" x2="132" y2="-102" stroke="rgba(31,37,48,0.17)" stroke-width="1"/>
<line x1="0" y1="-119" x2="132" y2="-119" stroke="rgba(31,37,48,0.17)" stroke-width="1"/>
<line x1="0" y1="-136" x2="132" y2="-136" stroke="rgba(31,37,48,0.17)" stroke-width="1"/>
<rect x="0" y="-51" width="33" height="51" fill="#a9c5e8" stroke="#1f5fae" stroke-width="1.4"/>
<rect x="33" y="-136" width="33" height="136" fill="#a9c5e8" stroke="#1f5fae" stroke-width="1.4"/>
<rect x="66" y="-102" width="33" height="102" fill="#a9c5e8" stroke="#1f5fae" stroke-width="1.4"/>
<rect x="99" y="-51" width="33" height="51" fill="#a9c5e8" stroke="#1f5fae" stroke-width="1.4"/>
<line x1="0" y1="0" x2="162" y2="0" stroke="#2b3a4a" stroke-width="1.6"/>
<polygon points="170,0 161,-4.5 161,4.5" fill="#2b3a4a"/>
<line x1="0" y1="0" x2="0" y2="-156" stroke="#2b3a4a" stroke-width="1.6"/>
<polygon points="0,-164 -4.5,-155 4.5,-155" fill="#2b3a4a"/>
<text x="-7" y="5" font-size="14" text-anchor="end" fill="#1d2733">0</text>
<text x="-7" y="-12" font-size="14" text-anchor="end" fill="#1d2733">1</text>
<text x="-7" y="-29" font-size="14" text-anchor="end" fill="#1d2733">2</text>
<text x="-7" y="-46" font-size="14" text-anchor="end" fill="#1d2733">3</text>
<text x="-7" y="-63" font-size="14" text-anchor="end" fill="#1d2733">4</text>
<text x="-7" y="-80" font-size="14" text-anchor="end" fill="#1d2733">5</text>
<text x="-7" y="-97" font-size="14" text-anchor="end" fill="#1d2733">6</text>
<text x="-7" y="-114" font-size="14" text-anchor="end" fill="#1d2733">7</text>
<text x="-7" y="-131" font-size="14" text-anchor="end" fill="#1d2733">8</text>
<line x1="0" y1="0" x2="0" y2="5" stroke="#2b3a4a" stroke-width="1.6"/>
<text x="0" y="20" font-size="14" text-anchor="middle" fill="#1d2733">0</text>
<line x1="33" y1="0" x2="33" y2="5" stroke="#2b3a4a" stroke-width="1.6"/>
<text x="33" y="20" font-size="14" text-anchor="middle" fill="#1d2733">2</text>
<line x1="66" y1="0" x2="66" y2="5" stroke="#2b3a4a" stroke-width="1.6"/>
<text x="66" y="20" font-size="14" text-anchor="middle" fill="#1d2733">4</text>
<line x1="99" y1="0" x2="99" y2="5" stroke="#2b3a4a" stroke-width="1.6"/>
<text x="99" y="20" font-size="14" text-anchor="middle" fill="#1d2733">6</text>
<line x1="132" y1="0" x2="132" y2="5" stroke="#2b3a4a" stroke-width="1.6"/>
<text x="132" y="20" font-size="14" text-anchor="middle" fill="#1d2733">8</text>
<text x="9" y="-153" font-size="14" text-anchor="start" fill="#1d2733">antal personer</text>
<text x="170" y="-9" font-size="14" text-anchor="end" fill="#1d2733">tid</text>
<text x="170" y="20" font-size="14" text-anchor="end" fill="#1d2733">h</text>
</svg>
:::

::: handskrift
typ: ma2a-histogram
:::

::: textlosning
**a)** Minst 4 timmar är de två staplarna till höger. Vi läser av höjderna, 6 och 3:

$$
6 + 3 = 9
$$

**Svar:** 9 personer

**b)** Vi bestämmer klassmitten för varje klass och läser av antalet personer:

| Tid (timmar) | Klassmitt | Antal |
|---|---|---|
| $0 \leq x < 2$ | 1 | 3 |
| $2 \leq x < 4$ | 3 | 8 |
| $4 \leq x < 6$ | 5 | 6 |
| $6 \leq x < 8$ | 7 | 3 |

Tre personer med 1 timme var ger $3 \cdot 1$ timmar, och så vidare. Hela summan är

$$
\begin{aligned}
&3 \cdot 1 + 8 \cdot 3 + 6 \cdot 5 + 3 \cdot 7 \\
&= 3 + 24 + 30 + 21 = 78
\end{aligned}
$$

Vi dividerar med antalet personer, 20:

$$
\bar{x} = \dfrac{78}{20} = 3{,}9
$$

**Svar:** Cirka 3,9 timmar

**c)** Med 20 värden är medianen medelvärdet av det 10:e och det 11:e värdet i storleksordning.
Den första klassen har 3 värden. De två första klasserna har tillsammans $3 + 8 = 11$ värden.
Både det 10:e och det 11:e värdet ligger alltså i den andra klassen.

**Svar:** I klassen $2 \leq x < 4$, alltså från och med 2 men mindre än 4 timmar.
:::
:::

## Räkna baklänges från lägesmåtten

Ibland är lägesmåtten kända, men inte alla värden. Då hjälper det att rita en tom ruta för varje
värde, från det minsta till det största, och fylla i det man vet.

- **Medelvärdet** ger summan: multiplicera medelvärdet med antalet värden.
- **Medianen** ger värdet i mitten. Är antalet värden jämnt ger den i stället summan av de två
  mittersta: multiplicera medianen med 2.
- **Typvärdet** finns med minst två gånger.

::: exempel "Exempel 3 — Fem okända resultat (Avancerad)"
hjälpmedel: utan
**Mira har bowlat fem serier. Det bästa resultatet är 142 poäng. Medelvärdet är 120 poäng, medianen 115 poäng och typvärdet 108 poäng. Bestäm alla fem resultaten.**

::: handskrift
typ: ma2a-baklanges
:::

::: textlosning
Vi tänker oss fem rutor i storleksordning. Medianen 115 står i mitten och det bästa resultatet,
142, står sist.

Typvärdet 108 finns med minst två gånger. Eftersom 108 är mindre än medianen 115 måste de stå i
de två första rutorna:

| 1 | 2 | 3 | 4 | 5 |
|---|---|---|---|---|
| 108 | 108 | 115 | ? | 142 |

Medelvärdet ger summan av de fem resultaten:

$$
5 \cdot 120 = 600
$$

De fyra resultat vi vet har summan

$$
108 + 108 + 115 + 142 = 473
$$

Det som fattas är det fjärde resultatet:

$$
600 - 473 = 127
$$

Kontroll: 127 ligger mellan 115 och 142, så ordningen stämmer.

**Svar:** 108, 108, 115, 127 och 142 poäng
:::
:::

::: sammanfattning "Sammanfattning"
::: sampunkt "Medelvärde"
- Summan av värdena dividerad med antalet.
- Kan ändras mycket av ett extremvärde.
- Medelvärdet gånger antalet värden ger summan.
:::

::: sampunkt "Median och typvärde"
- **Median:** det mittersta värdet i storleksordning.
- Jämnt antal: medelvärdet av de två mittersta.
- Påverkas lite eller inte alls av extremvärden.
- **Typvärde:** det vanligaste värdet.
:::

::: sampunkt "Diagram"
- **Stapeldiagram:** jämför grupper.
- **Linjediagram:** ändring över tid.
- **Cirkeldiagram:** delar av en helhet.
- **Histogram:** hur mätvärden fördelar sig.
:::

::: sampunkt "Klasser"
- Klassen $55 \leq x < 60$: från och med 55, men inte 60.
- **Klassmitt:** medelvärdet av klassens gränser.
- Räkna som om alla värden i klassen är lika med klassmitten. Medelvärdet blir en uppskattning.
:::
:::
