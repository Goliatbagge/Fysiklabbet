---
id: ma1a-8.6
title: Korrelation och kausalitet
course: Matematik nivå 1a
chapter: Sannolikhet och statistik
chapterNumber: 8
section: '8.6'
---

# Korrelation och kausalitet

Säljer kiosken mer glass när det är varmt? Blir verktyget slitet
fortare vid hög hastighet? För att se om två saker hänger ihop ritar man
ett diagram över mätvärdena. Men att två saker hänger ihop betyder inte
alltid att den ena orsakar den andra.

## Spridningsdiagram och korrelation

I ett **spridningsdiagram** är varje punkt ett par av mätvärden, till
exempel temperaturen och antalet sålda glassar samma dag. Om punkterna
följer en linje finns ett samband, en **korrelation**.

- **Positiv korrelation**: punkterna följer en linje som lutar uppåt.
  När det ena ökar, ökar det andra.
- **Negativ korrelation**: punkterna följer en linje som lutar nedåt.
  När det ena ökar, minskar det andra.
- Ligger punkterna tätt längs linjen är korrelationen **stark**. Är de
  mer spridda är den **svag**. Finns inget mönster alls finns **ingen
  korrelation**.

::: figur
<svg viewBox="-24 -20.4 293 222.2" width="428" height="325" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, sans-serif" role="img" aria-label="Spridningsdiagram där varje punkt är en månad. På x-axeln antalet sålda glassar och på y-axeln antalet drunkningsolyckor. Punkterna ligger nära en linje som lutar uppåt.">
<line x1="0" y1="128" x2="250" y2="128" stroke="rgba(31,37,48,0.15)" stroke-width="1" stroke-linecap="butt"/>
<line x1="0" y1="96" x2="250" y2="96" stroke="rgba(31,37,48,0.15)" stroke-width="1" stroke-linecap="butt"/>
<line x1="0" y1="64" x2="250" y2="64" stroke="rgba(31,37,48,0.15)" stroke-width="1" stroke-linecap="butt"/>
<line x1="0" y1="32" x2="250" y2="32" stroke="rgba(31,37,48,0.15)" stroke-width="1" stroke-linecap="butt"/>
<line x1="0" y1="0" x2="250" y2="0" stroke="rgba(31,37,48,0.15)" stroke-width="1" stroke-linecap="butt"/>
<line x1="62.5" y1="0" x2="62.5" y2="160" stroke="rgba(31,37,48,0.15)" stroke-width="1" stroke-linecap="butt"/>
<line x1="125" y1="0" x2="125" y2="160" stroke="rgba(31,37,48,0.15)" stroke-width="1" stroke-linecap="butt"/>
<line x1="187.5" y1="0" x2="187.5" y2="160" stroke="rgba(31,37,48,0.15)" stroke-width="1" stroke-linecap="butt"/>
<line x1="250" y1="0" x2="250" y2="160" stroke="rgba(31,37,48,0.15)" stroke-width="1" stroke-linecap="butt"/>
<circle cx="31.3" cy="144" r="3.6" fill="#2b5ca8"/>
<circle cx="54.7" cy="128" r="3.6" fill="#2b5ca8"/>
<circle cx="93.8" cy="112" r="3.6" fill="#2b5ca8"/>
<circle cx="171.9" cy="64" r="3.6" fill="#2b5ca8"/>
<circle cx="234.4" cy="32" r="3.6" fill="#2b5ca8"/>
<circle cx="203.1" cy="64" r="3.6" fill="#2b5ca8"/>
<circle cx="109.4" cy="96" r="3.6" fill="#2b5ca8"/>
<circle cx="46.9" cy="144" r="3.6" fill="#2b5ca8"/>
<line x1="0" y1="160" x2="256" y2="160" stroke="#1f2530" stroke-width="1.6" stroke-linecap="butt"/>
<polygon points="266,160 256,155.5 256,164.5" fill="#1f2530"/>
<line x1="0" y1="160" x2="0" y2="-6" stroke="#1f2530" stroke-width="1.6" stroke-linecap="butt"/>
<polygon points="0,-16 -4.5,-6 4.5,-6" fill="#1f2530"/>
<text x="0" y="177" font-size="13" text-anchor="middle" fill="#1d2733">0</text>
<text x="62.5" y="177" font-size="13" text-anchor="middle" fill="#1d2733">400</text>
<text x="125" y="177" font-size="13" text-anchor="middle" fill="#1d2733">800</text>
<text x="187.5" y="177" font-size="13" text-anchor="middle" fill="#1d2733">1 200</text>
<text x="250" y="177" font-size="13" text-anchor="middle" fill="#1d2733">1 600</text>
<text x="-7" y="164.5" font-size="13" text-anchor="end" fill="#1d2733">0</text>
<text x="-7" y="132.5" font-size="13" text-anchor="end" fill="#1d2733">2</text>
<text x="-7" y="100.5" font-size="13" text-anchor="end" fill="#1d2733">4</text>
<text x="-7" y="68.5" font-size="13" text-anchor="end" fill="#1d2733">6</text>
<text x="-7" y="36.5" font-size="13" text-anchor="end" fill="#1d2733">8</text>
<text x="-7" y="4.5" font-size="13" text-anchor="end" fill="#1d2733">10</text>
<text x="9" y="-8" font-size="13" text-anchor="start" fill="#1d2733">Drunkningsolyckor</text>
<text x="266" y="196" font-size="13" text-anchor="end" fill="#1d2733">Sålda glassar</text>
</svg>
:::

En rät linje som går så nära punkterna som möjligt kallas
**trendlinje**. Med dess formel kan man uppskatta värden som inte har
mätts. Det fungerar bara inom det område där det finns mätvärden.

## Korrelation och orsak

Om den ena saken faktiskt orsakar den andra kallas sambandet
**kausalitet**, eller orsakssamband. En korrelation räcker inte för att
visa det. Två saker kan följas åt för att båda beror på något tredje.
Det kallas ett **skensamband**.

::: exempel "Exempel 1 — Glass och drunkning"
hjälpmedel: utan
**Diagrammet ovan visar för åtta månader antalet sålda glassar i en stad och antalet drunkningsolyckor.<br>a) Vilken sorts korrelation finns?<br>b) Gör glassen att fler drunknar? Förklara sambandet.**

::: handskrift
typ: ma1a-skensamband
:::

::: textlosning
**a)** Punkterna ligger ganska tätt längs en linje som lutar uppåt.

**Svar:** Stark positiv korrelation

**b)** Glassen orsakar inte drunkningsolyckorna. Både glassförsäljningen
och antalet som badar ökar när det är varmt, och fler som badar ger fler
olyckor. Värmen är den tredje faktorn.

**Svar:** Nej, det är ett skensamband. Båda ökar när det är varmt.
:::
:::

::: exempel "Exempel 2 — Trendlinje och orsak"
hjälpmedel: räknare
::: variant standard
**En kiosk antecknade under sex dagar utetemperaturen och hur många glassar som såldes. Trendlinjen för punkterna har formeln $y = 8 \cdot x - 75$.<br>a) Vilken sorts korrelation finns mellan temperaturen och antalet sålda glassar?<br>b) Använd trendlinjen för att uppskatta antalet sålda glassar vid 25 °C.<br>c) Är det troligt att det finns ett orsakssamband? Motivera.**

::: figur
<svg viewBox="-31 -20.4 300 222.2" width="438" height="325" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, sans-serif" role="img" aria-label="Spridningsdiagram med sex punkter. På x-axeln temperatur (°c) och på y-axeln sålda glassar. Punkterna ligger nära en linje som lutar uppåt.">
<line x1="0" y1="133.3" x2="250" y2="133.3" stroke="rgba(31,37,48,0.15)" stroke-width="1" stroke-linecap="butt"/>
<line x1="0" y1="106.7" x2="250" y2="106.7" stroke="rgba(31,37,48,0.15)" stroke-width="1" stroke-linecap="butt"/>
<line x1="0" y1="80" x2="250" y2="80" stroke="rgba(31,37,48,0.15)" stroke-width="1" stroke-linecap="butt"/>
<line x1="0" y1="53.3" x2="250" y2="53.3" stroke="rgba(31,37,48,0.15)" stroke-width="1" stroke-linecap="butt"/>
<line x1="0" y1="26.7" x2="250" y2="26.7" stroke="rgba(31,37,48,0.15)" stroke-width="1" stroke-linecap="butt"/>
<line x1="0" y1="0" x2="250" y2="0" stroke="rgba(31,37,48,0.15)" stroke-width="1" stroke-linecap="butt"/>
<line x1="62.5" y1="0" x2="62.5" y2="160" stroke="rgba(31,37,48,0.15)" stroke-width="1" stroke-linecap="butt"/>
<line x1="125" y1="0" x2="125" y2="160" stroke="rgba(31,37,48,0.15)" stroke-width="1" stroke-linecap="butt"/>
<line x1="187.5" y1="0" x2="187.5" y2="160" stroke="rgba(31,37,48,0.15)" stroke-width="1" stroke-linecap="butt"/>
<line x1="250" y1="0" x2="250" y2="160" stroke="rgba(31,37,48,0.15)" stroke-width="1" stroke-linecap="butt"/>
<circle cx="50" cy="123.6" r="3.6" fill="#2b5ca8"/>
<circle cx="100" cy="103.1" r="3.6" fill="#2b5ca8"/>
<circle cx="125" cy="79.1" r="3.6" fill="#2b5ca8"/>
<circle cx="162.5" cy="68.4" r="3.6" fill="#2b5ca8"/>
<circle cx="200" cy="39.1" r="3.6" fill="#2b5ca8"/>
<circle cx="237.5" cy="22.2" r="3.6" fill="#2b5ca8"/>
<line x1="0" y1="160" x2="256" y2="160" stroke="#1f2530" stroke-width="1.6" stroke-linecap="butt"/>
<polygon points="266,160 256,155.5 256,164.5" fill="#1f2530"/>
<line x1="0" y1="160" x2="0" y2="-6" stroke="#1f2530" stroke-width="1.6" stroke-linecap="butt"/>
<polygon points="0,-16 -4.5,-6 4.5,-6" fill="#1f2530"/>
<text x="0" y="177" font-size="13" text-anchor="middle" fill="#1d2733">10</text>
<text x="62.5" y="177" font-size="13" text-anchor="middle" fill="#1d2733">15</text>
<text x="125" y="177" font-size="13" text-anchor="middle" fill="#1d2733">20</text>
<text x="187.5" y="177" font-size="13" text-anchor="middle" fill="#1d2733">25</text>
<text x="250" y="177" font-size="13" text-anchor="middle" fill="#1d2733">30</text>
<text x="-7" y="164.5" font-size="13" text-anchor="end" fill="#1d2733">0</text>
<text x="-7" y="137.8" font-size="13" text-anchor="end" fill="#1d2733">30</text>
<text x="-7" y="111.2" font-size="13" text-anchor="end" fill="#1d2733">60</text>
<text x="-7" y="84.5" font-size="13" text-anchor="end" fill="#1d2733">90</text>
<text x="-7" y="57.8" font-size="13" text-anchor="end" fill="#1d2733">120</text>
<text x="-7" y="31.2" font-size="13" text-anchor="end" fill="#1d2733">150</text>
<text x="-7" y="4.5" font-size="13" text-anchor="end" fill="#1d2733">180</text>
<text x="9" y="-8" font-size="13" text-anchor="start" fill="#1d2733">Sålda glassar</text>
<text x="266" y="196" font-size="13" text-anchor="end" fill="#1d2733">Temperatur (°C)</text>
</svg>
:::

::: handskrift
typ: ma1a-trendlinje
variant: standard
:::

::: textlosning
**a)** Punkterna ligger nära en rät linje som lutar uppåt. När det ena ökar ökar det andra.

**Svar:** Stark positiv korrelation

**b)** Sätt in $x = 25$ i trendlinjens formel:

$$ y = 8 \cdot 25 - 75 = 125 $$

**Svar:** Cirka 125 glassar

**c)** När det är varmt vill fler äta något kallt.

**Svar:** Ja, det är troligt.
:::
:::

::: variant barn
**En förskollärare antecknade hur länge barn i olika åldrar orkade lyssna på högläsning. Trendlinjen för punkterna har formeln $y = 3 \cdot x - 1$.<br>a) Vilken sorts korrelation finns mellan barnets ålder och hur länge det orkar lyssna?<br>b) Använd trendlinjen för att uppskatta hur många minuter barnet orkar lyssna när barnet är 5 år.<br>c) Är det troligt att det finns ett orsakssamband? Motivera.**

::: figur
<svg viewBox="-24 -20.4 293 222.2" width="428" height="325" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, sans-serif" role="img" aria-label="Spridningsdiagram med sex punkter. På x-axeln ålder (år) och på y-axeln lyssnar (min). Punkterna ligger nära en linje som lutar uppåt.">
<line x1="0" y1="133.3" x2="250" y2="133.3" stroke="rgba(31,37,48,0.15)" stroke-width="1" stroke-linecap="butt"/>
<line x1="0" y1="106.7" x2="250" y2="106.7" stroke="rgba(31,37,48,0.15)" stroke-width="1" stroke-linecap="butt"/>
<line x1="0" y1="80" x2="250" y2="80" stroke="rgba(31,37,48,0.15)" stroke-width="1" stroke-linecap="butt"/>
<line x1="0" y1="53.3" x2="250" y2="53.3" stroke="rgba(31,37,48,0.15)" stroke-width="1" stroke-linecap="butt"/>
<line x1="0" y1="26.7" x2="250" y2="26.7" stroke="rgba(31,37,48,0.15)" stroke-width="1" stroke-linecap="butt"/>
<line x1="0" y1="0" x2="250" y2="0" stroke="rgba(31,37,48,0.15)" stroke-width="1" stroke-linecap="butt"/>
<line x1="31.3" y1="0" x2="31.3" y2="160" stroke="rgba(31,37,48,0.15)" stroke-width="1" stroke-linecap="butt"/>
<line x1="62.5" y1="0" x2="62.5" y2="160" stroke="rgba(31,37,48,0.15)" stroke-width="1" stroke-linecap="butt"/>
<line x1="93.8" y1="0" x2="93.8" y2="160" stroke="rgba(31,37,48,0.15)" stroke-width="1" stroke-linecap="butt"/>
<line x1="125" y1="0" x2="125" y2="160" stroke="rgba(31,37,48,0.15)" stroke-width="1" stroke-linecap="butt"/>
<line x1="156.3" y1="0" x2="156.3" y2="160" stroke="rgba(31,37,48,0.15)" stroke-width="1" stroke-linecap="butt"/>
<line x1="187.5" y1="0" x2="187.5" y2="160" stroke="rgba(31,37,48,0.15)" stroke-width="1" stroke-linecap="butt"/>
<line x1="218.8" y1="0" x2="218.8" y2="160" stroke="rgba(31,37,48,0.15)" stroke-width="1" stroke-linecap="butt"/>
<line x1="250" y1="0" x2="250" y2="160" stroke="rgba(31,37,48,0.15)" stroke-width="1" stroke-linecap="butt"/>
<circle cx="62.5" cy="120" r="3.6" fill="#2b5ca8"/>
<circle cx="93.8" cy="113.3" r="3.6" fill="#2b5ca8"/>
<circle cx="93.8" cy="100" r="3.6" fill="#2b5ca8"/>
<circle cx="125" cy="86.7" r="3.6" fill="#2b5ca8"/>
<circle cx="187.5" cy="40" r="3.6" fill="#2b5ca8"/>
<circle cx="218.8" cy="33.3" r="3.6" fill="#2b5ca8"/>
<line x1="0" y1="160" x2="256" y2="160" stroke="#1f2530" stroke-width="1.6" stroke-linecap="butt"/>
<polygon points="266,160 256,155.5 256,164.5" fill="#1f2530"/>
<line x1="0" y1="160" x2="0" y2="-6" stroke="#1f2530" stroke-width="1.6" stroke-linecap="butt"/>
<polygon points="0,-16 -4.5,-6 4.5,-6" fill="#1f2530"/>
<text x="0" y="177" font-size="13" text-anchor="middle" fill="#1d2733">0</text>
<text x="31.3" y="177" font-size="13" text-anchor="middle" fill="#1d2733">1</text>
<text x="62.5" y="177" font-size="13" text-anchor="middle" fill="#1d2733">2</text>
<text x="93.8" y="177" font-size="13" text-anchor="middle" fill="#1d2733">3</text>
<text x="125" y="177" font-size="13" text-anchor="middle" fill="#1d2733">4</text>
<text x="156.3" y="177" font-size="13" text-anchor="middle" fill="#1d2733">5</text>
<text x="187.5" y="177" font-size="13" text-anchor="middle" fill="#1d2733">6</text>
<text x="218.8" y="177" font-size="13" text-anchor="middle" fill="#1d2733">7</text>
<text x="250" y="177" font-size="13" text-anchor="middle" fill="#1d2733">8</text>
<text x="-7" y="164.5" font-size="13" text-anchor="end" fill="#1d2733">0</text>
<text x="-7" y="137.8" font-size="13" text-anchor="end" fill="#1d2733">4</text>
<text x="-7" y="111.2" font-size="13" text-anchor="end" fill="#1d2733">8</text>
<text x="-7" y="84.5" font-size="13" text-anchor="end" fill="#1d2733">12</text>
<text x="-7" y="57.8" font-size="13" text-anchor="end" fill="#1d2733">16</text>
<text x="-7" y="31.2" font-size="13" text-anchor="end" fill="#1d2733">20</text>
<text x="-7" y="4.5" font-size="13" text-anchor="end" fill="#1d2733">24</text>
<text x="9" y="-8" font-size="13" text-anchor="start" fill="#1d2733">Lyssnar (min)</text>
<text x="266" y="196" font-size="13" text-anchor="end" fill="#1d2733">Ålder (år)</text>
</svg>
:::

::: handskrift
typ: ma1a-trendlinje
variant: barn
:::

::: textlosning
**a)** Punkterna ligger nära en rät linje som lutar uppåt. När det ena ökar ökar det andra.

**Svar:** Stark positiv korrelation

**b)** Sätt in $x = 5$ i trendlinjens formel:

$$ y = 3 \cdot 5 - 1 = 14 $$

**Svar:** Cirka 14 minuter

**c)** Äldre barn har lättare att koncentrera sig länge.

**Svar:** Ja, det är troligt.
:::
:::

::: variant bygg
**Ett byggföretag antecknade vid sex gjutningar medeltemperaturen och hur många dygn det tog innan formen kunde rivas. Trendlinjen för punkterna har formeln $y = -0{,}4 \cdot x + 9$.<br>a) Vilken sorts korrelation finns mellan temperaturen och tiden till formrivning?<br>b) Använd trendlinjen för att uppskatta antalet dygn till formrivning vid 10 °C.<br>c) Är det troligt att det finns ett orsakssamband? Motivera.**

::: figur
<svg viewBox="-24 -20.4 293 222.2" width="428" height="325" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, sans-serif" role="img" aria-label="Spridningsdiagram med sex punkter. På x-axeln temperatur (°c) och på y-axeln dygn till formrivning. Punkterna ligger nära en linje som lutar nedåt.">
<line x1="0" y1="128" x2="250" y2="128" stroke="rgba(31,37,48,0.15)" stroke-width="1" stroke-linecap="butt"/>
<line x1="0" y1="96" x2="250" y2="96" stroke="rgba(31,37,48,0.15)" stroke-width="1" stroke-linecap="butt"/>
<line x1="0" y1="64" x2="250" y2="64" stroke="rgba(31,37,48,0.15)" stroke-width="1" stroke-linecap="butt"/>
<line x1="0" y1="32" x2="250" y2="32" stroke="rgba(31,37,48,0.15)" stroke-width="1" stroke-linecap="butt"/>
<line x1="0" y1="0" x2="250" y2="0" stroke="rgba(31,37,48,0.15)" stroke-width="1" stroke-linecap="butt"/>
<line x1="62.5" y1="0" x2="62.5" y2="160" stroke="rgba(31,37,48,0.15)" stroke-width="1" stroke-linecap="butt"/>
<line x1="125" y1="0" x2="125" y2="160" stroke="rgba(31,37,48,0.15)" stroke-width="1" stroke-linecap="butt"/>
<line x1="187.5" y1="0" x2="187.5" y2="160" stroke="rgba(31,37,48,0.15)" stroke-width="1" stroke-linecap="butt"/>
<line x1="250" y1="0" x2="250" y2="160" stroke="rgba(31,37,48,0.15)" stroke-width="1" stroke-linecap="butt"/>
<circle cx="25" cy="16" r="3.6" fill="#2b5ca8"/>
<circle cx="62.5" cy="48" r="3.6" fill="#2b5ca8"/>
<circle cx="100" cy="64" r="3.6" fill="#2b5ca8"/>
<circle cx="150" cy="112" r="3.6" fill="#2b5ca8"/>
<circle cx="187.5" cy="112" r="3.6" fill="#2b5ca8"/>
<circle cx="250" cy="128" r="3.6" fill="#2b5ca8"/>
<line x1="0" y1="160" x2="256" y2="160" stroke="#1f2530" stroke-width="1.6" stroke-linecap="butt"/>
<polygon points="266,160 256,155.5 256,164.5" fill="#1f2530"/>
<line x1="0" y1="160" x2="0" y2="-6" stroke="#1f2530" stroke-width="1.6" stroke-linecap="butt"/>
<polygon points="0,-16 -4.5,-6 4.5,-6" fill="#1f2530"/>
<text x="0" y="177" font-size="13" text-anchor="middle" fill="#1d2733">0</text>
<text x="62.5" y="177" font-size="13" text-anchor="middle" fill="#1d2733">5</text>
<text x="125" y="177" font-size="13" text-anchor="middle" fill="#1d2733">10</text>
<text x="187.5" y="177" font-size="13" text-anchor="middle" fill="#1d2733">15</text>
<text x="250" y="177" font-size="13" text-anchor="middle" fill="#1d2733">20</text>
<text x="-7" y="164.5" font-size="13" text-anchor="end" fill="#1d2733">0</text>
<text x="-7" y="132.5" font-size="13" text-anchor="end" fill="#1d2733">2</text>
<text x="-7" y="100.5" font-size="13" text-anchor="end" fill="#1d2733">4</text>
<text x="-7" y="68.5" font-size="13" text-anchor="end" fill="#1d2733">6</text>
<text x="-7" y="36.5" font-size="13" text-anchor="end" fill="#1d2733">8</text>
<text x="-7" y="4.5" font-size="13" text-anchor="end" fill="#1d2733">10</text>
<text x="9" y="-8" font-size="13" text-anchor="start" fill="#1d2733">Dygn till formrivning</text>
<text x="266" y="196" font-size="13" text-anchor="end" fill="#1d2733">Temperatur (°C)</text>
</svg>
:::

::: handskrift
typ: ma1a-trendlinje
variant: bygg
:::

::: textlosning
**a)** Punkterna ligger nära en rät linje som lutar nedåt. När det ena ökar minskar det andra.

**Svar:** Stark negativ korrelation

**b)** Sätt in $x = 10$ i trendlinjens formel:

$$ y = -0{,}4 \cdot 10 + 9 = 5 $$

**Svar:** Cirka 5 dygn

**c)** Betongen härdar snabbare när det är varmt.

**Svar:** Ja, det är troligt.
:::
:::

::: variant el
**En villaägare antecknade sex dygn utetemperaturen och hur mycket el värmepumpen använde. Trendlinjen för punkterna har formeln $y = -2 \cdot x + 41$.<br>a) Vilken sorts korrelation finns mellan utetemperaturen och elanvändningen?<br>b) Använd trendlinjen för att uppskatta elanvändningen i kWh vid −8 °C.<br>c) Är det troligt att det finns ett orsakssamband? Motivera.**

::: figur
<svg viewBox="-24 -20.4 293 222.2" width="428" height="325" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, sans-serif" role="img" aria-label="Spridningsdiagram med sex punkter. På x-axeln temperatur (°c) och på y-axeln elanvändning (kwh). Punkterna ligger nära en linje som lutar nedåt.">
<line x1="0" y1="137.1" x2="250" y2="137.1" stroke="rgba(31,37,48,0.15)" stroke-width="1" stroke-linecap="butt"/>
<line x1="0" y1="114.3" x2="250" y2="114.3" stroke="rgba(31,37,48,0.15)" stroke-width="1" stroke-linecap="butt"/>
<line x1="0" y1="91.4" x2="250" y2="91.4" stroke="rgba(31,37,48,0.15)" stroke-width="1" stroke-linecap="butt"/>
<line x1="0" y1="68.6" x2="250" y2="68.6" stroke="rgba(31,37,48,0.15)" stroke-width="1" stroke-linecap="butt"/>
<line x1="0" y1="45.7" x2="250" y2="45.7" stroke="rgba(31,37,48,0.15)" stroke-width="1" stroke-linecap="butt"/>
<line x1="0" y1="22.9" x2="250" y2="22.9" stroke="rgba(31,37,48,0.15)" stroke-width="1" stroke-linecap="butt"/>
<line x1="0" y1="0" x2="250" y2="0" stroke="rgba(31,37,48,0.15)" stroke-width="1" stroke-linecap="butt"/>
<line x1="35.7" y1="0" x2="35.7" y2="160" stroke="rgba(31,37,48,0.15)" stroke-width="1" stroke-linecap="butt"/>
<line x1="71.4" y1="0" x2="71.4" y2="160" stroke="rgba(31,37,48,0.15)" stroke-width="1" stroke-linecap="butt"/>
<line x1="107.1" y1="0" x2="107.1" y2="160" stroke="rgba(31,37,48,0.15)" stroke-width="1" stroke-linecap="butt"/>
<line x1="142.9" y1="0" x2="142.9" y2="160" stroke="rgba(31,37,48,0.15)" stroke-width="1" stroke-linecap="butt"/>
<line x1="178.6" y1="0" x2="178.6" y2="160" stroke="rgba(31,37,48,0.15)" stroke-width="1" stroke-linecap="butt"/>
<line x1="214.3" y1="0" x2="214.3" y2="160" stroke="rgba(31,37,48,0.15)" stroke-width="1" stroke-linecap="butt"/>
<line x1="250" y1="0" x2="250" y2="160" stroke="rgba(31,37,48,0.15)" stroke-width="1" stroke-linecap="butt"/>
<circle cx="35.7" cy="18.3" r="3.6" fill="#2b5ca8"/>
<circle cx="71.4" cy="41.1" r="3.6" fill="#2b5ca8"/>
<circle cx="107.1" cy="66.3" r="3.6" fill="#2b5ca8"/>
<circle cx="142.9" cy="89.1" r="3.6" fill="#2b5ca8"/>
<circle cx="178.6" cy="109.7" r="3.6" fill="#2b5ca8"/>
<circle cx="214.3" cy="134.9" r="3.6" fill="#2b5ca8"/>
<line x1="0" y1="160" x2="256" y2="160" stroke="#1f2530" stroke-width="1.6" stroke-linecap="butt"/>
<polygon points="266,160 256,155.5 256,164.5" fill="#1f2530"/>
<line x1="0" y1="160" x2="0" y2="-6" stroke="#1f2530" stroke-width="1.6" stroke-linecap="butt"/>
<polygon points="0,-16 -4.5,-6 4.5,-6" fill="#1f2530"/>
<text x="0" y="177" font-size="13" text-anchor="middle" fill="#1d2733">−15</text>
<text x="35.7" y="177" font-size="13" text-anchor="middle" fill="#1d2733">−10</text>
<text x="71.4" y="177" font-size="13" text-anchor="middle" fill="#1d2733">−5</text>
<text x="107.1" y="177" font-size="13" text-anchor="middle" fill="#1d2733">0</text>
<text x="142.9" y="177" font-size="13" text-anchor="middle" fill="#1d2733">5</text>
<text x="178.6" y="177" font-size="13" text-anchor="middle" fill="#1d2733">10</text>
<text x="214.3" y="177" font-size="13" text-anchor="middle" fill="#1d2733">15</text>
<text x="250" y="177" font-size="13" text-anchor="middle" fill="#1d2733">20</text>
<text x="-7" y="164.5" font-size="13" text-anchor="end" fill="#1d2733">0</text>
<text x="-7" y="141.6" font-size="13" text-anchor="end" fill="#1d2733">10</text>
<text x="-7" y="118.8" font-size="13" text-anchor="end" fill="#1d2733">20</text>
<text x="-7" y="95.9" font-size="13" text-anchor="end" fill="#1d2733">30</text>
<text x="-7" y="73.1" font-size="13" text-anchor="end" fill="#1d2733">40</text>
<text x="-7" y="50.2" font-size="13" text-anchor="end" fill="#1d2733">50</text>
<text x="-7" y="27.4" font-size="13" text-anchor="end" fill="#1d2733">60</text>
<text x="-7" y="4.5" font-size="13" text-anchor="end" fill="#1d2733">70</text>
<text x="9" y="-8" font-size="13" text-anchor="start" fill="#1d2733">Elanvändning (kWh)</text>
<text x="266" y="196" font-size="13" text-anchor="end" fill="#1d2733">Temperatur (°C)</text>
</svg>
:::

::: handskrift
typ: ma1a-trendlinje
variant: el
:::

::: textlosning
**a)** Punkterna ligger nära en rät linje som lutar nedåt. När det ena ökar minskar det andra.

**Svar:** Stark negativ korrelation

**b)** Sätt in $x = −8$ i trendlinjens formel:

$$ y = -2 \cdot (-8) + 41 = 57 $$

**Svar:** Cirka 57 kWh

**c)** När det är kallt måste pumpen ge mer värme.

**Svar:** Ja, det är troligt.
:::
:::

::: variant fordon
**En förare mätte bilens bränsleförbrukning vid sex olika farter på motorvägen. Trendlinjen för punkterna har formeln $y = 0{,}05 \cdot x + 1{,}5$.<br>a) Vilken sorts korrelation finns mellan farten och bränsleförbrukningen?<br>b) Använd trendlinjen för att uppskatta förbrukningen i liter per 100 km vid 86 km/h.<br>c) Är det troligt att det finns ett orsakssamband? Motivera.**

::: figur
<svg viewBox="-17 -20.4 286 222.2" width="418" height="325" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, sans-serif" role="img" aria-label="Spridningsdiagram med sex punkter. På x-axeln fart (km/h) och på y-axeln förbrukning (l/100 km). Punkterna ligger nära en linje som lutar uppåt.">
<line x1="0" y1="120" x2="250" y2="120" stroke="rgba(31,37,48,0.15)" stroke-width="1" stroke-linecap="butt"/>
<line x1="0" y1="80" x2="250" y2="80" stroke="rgba(31,37,48,0.15)" stroke-width="1" stroke-linecap="butt"/>
<line x1="0" y1="40" x2="250" y2="40" stroke="rgba(31,37,48,0.15)" stroke-width="1" stroke-linecap="butt"/>
<line x1="0" y1="0" x2="250" y2="0" stroke="rgba(31,37,48,0.15)" stroke-width="1" stroke-linecap="butt"/>
<line x1="35.7" y1="0" x2="35.7" y2="160" stroke="rgba(31,37,48,0.15)" stroke-width="1" stroke-linecap="butt"/>
<line x1="71.4" y1="0" x2="71.4" y2="160" stroke="rgba(31,37,48,0.15)" stroke-width="1" stroke-linecap="butt"/>
<line x1="107.1" y1="0" x2="107.1" y2="160" stroke="rgba(31,37,48,0.15)" stroke-width="1" stroke-linecap="butt"/>
<line x1="142.9" y1="0" x2="142.9" y2="160" stroke="rgba(31,37,48,0.15)" stroke-width="1" stroke-linecap="butt"/>
<line x1="178.6" y1="0" x2="178.6" y2="160" stroke="rgba(31,37,48,0.15)" stroke-width="1" stroke-linecap="butt"/>
<line x1="214.3" y1="0" x2="214.3" y2="160" stroke="rgba(31,37,48,0.15)" stroke-width="1" stroke-linecap="butt"/>
<line x1="250" y1="0" x2="250" y2="160" stroke="rgba(31,37,48,0.15)" stroke-width="1" stroke-linecap="butt"/>
<circle cx="35.7" cy="68" r="3.6" fill="#2b5ca8"/>
<circle cx="71.4" cy="60" r="3.6" fill="#2b5ca8"/>
<circle cx="107.1" cy="50" r="3.6" fill="#2b5ca8"/>
<circle cx="142.9" cy="38" r="3.6" fill="#2b5ca8"/>
<circle cx="178.6" cy="28" r="3.6" fill="#2b5ca8"/>
<circle cx="214.3" cy="16" r="3.6" fill="#2b5ca8"/>
<line x1="0" y1="160" x2="256" y2="160" stroke="#1f2530" stroke-width="1.6" stroke-linecap="butt"/>
<polygon points="266,160 256,155.5 256,164.5" fill="#1f2530"/>
<line x1="0" y1="160" x2="0" y2="-6" stroke="#1f2530" stroke-width="1.6" stroke-linecap="butt"/>
<polygon points="0,-16 -4.5,-6 4.5,-6" fill="#1f2530"/>
<text x="0" y="177" font-size="13" text-anchor="middle" fill="#1d2733">50</text>
<text x="35.7" y="177" font-size="13" text-anchor="middle" fill="#1d2733">60</text>
<text x="71.4" y="177" font-size="13" text-anchor="middle" fill="#1d2733">70</text>
<text x="107.1" y="177" font-size="13" text-anchor="middle" fill="#1d2733">80</text>
<text x="142.9" y="177" font-size="13" text-anchor="middle" fill="#1d2733">90</text>
<text x="178.6" y="177" font-size="13" text-anchor="middle" fill="#1d2733">100</text>
<text x="214.3" y="177" font-size="13" text-anchor="middle" fill="#1d2733">110</text>
<text x="250" y="177" font-size="13" text-anchor="middle" fill="#1d2733">120</text>
<text x="-7" y="164.5" font-size="13" text-anchor="end" fill="#1d2733">0</text>
<text x="-7" y="124.5" font-size="13" text-anchor="end" fill="#1d2733">2</text>
<text x="-7" y="84.5" font-size="13" text-anchor="end" fill="#1d2733">4</text>
<text x="-7" y="44.5" font-size="13" text-anchor="end" fill="#1d2733">6</text>
<text x="-7" y="4.5" font-size="13" text-anchor="end" fill="#1d2733">8</text>
<text x="9" y="-8" font-size="13" text-anchor="start" fill="#1d2733">Förbrukning (l/100 km)</text>
<text x="266" y="196" font-size="13" text-anchor="end" fill="#1d2733">Fart (km/h)</text>
</svg>
:::

::: handskrift
typ: ma1a-trendlinje
variant: fordon
:::

::: textlosning
**a)** Punkterna ligger nära en rät linje som lutar uppåt. När det ena ökar ökar det andra.

**Svar:** Stark positiv korrelation

**b)** Sätt in $x = 86$ i trendlinjens formel:

$$ y = 0{,}05 \cdot 86 + 1{,}5 = 5{,}8 $$

**Svar:** Cirka 5,8 liter per 100 km

**c)** Luftmotståndet blir större ju fortare bilen kör.

**Svar:** Ja, det är troligt.
:::
:::

::: variant frisor
**En frisör antecknade hårets längd och hur lång tid en färgning tog för sex kunder. Trendlinjen för punkterna har formeln $y = 1{,}5 \cdot x + 45$.<br>a) Vilken sorts korrelation finns mellan hårets längd och tiden för färgningen?<br>b) Använd trendlinjen för att uppskatta tiden för färgningen i minuter när håret är 34 cm.<br>c) Är det troligt att det finns ett orsakssamband? Motivera.**

::: figur
<svg viewBox="-31 -20.4 300 222.2" width="438" height="325" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, sans-serif" role="img" aria-label="Spridningsdiagram med sex punkter. På x-axeln hårlängd (cm) och på y-axeln tid (min). Punkterna ligger nära en linje som lutar uppåt.">
<line x1="0" y1="137.1" x2="250" y2="137.1" stroke="rgba(31,37,48,0.15)" stroke-width="1" stroke-linecap="butt"/>
<line x1="0" y1="114.3" x2="250" y2="114.3" stroke="rgba(31,37,48,0.15)" stroke-width="1" stroke-linecap="butt"/>
<line x1="0" y1="91.4" x2="250" y2="91.4" stroke="rgba(31,37,48,0.15)" stroke-width="1" stroke-linecap="butt"/>
<line x1="0" y1="68.6" x2="250" y2="68.6" stroke="rgba(31,37,48,0.15)" stroke-width="1" stroke-linecap="butt"/>
<line x1="0" y1="45.7" x2="250" y2="45.7" stroke="rgba(31,37,48,0.15)" stroke-width="1" stroke-linecap="butt"/>
<line x1="0" y1="22.9" x2="250" y2="22.9" stroke="rgba(31,37,48,0.15)" stroke-width="1" stroke-linecap="butt"/>
<line x1="0" y1="0" x2="250" y2="0" stroke="rgba(31,37,48,0.15)" stroke-width="1" stroke-linecap="butt"/>
<line x1="41.7" y1="0" x2="41.7" y2="160" stroke="rgba(31,37,48,0.15)" stroke-width="1" stroke-linecap="butt"/>
<line x1="83.3" y1="0" x2="83.3" y2="160" stroke="rgba(31,37,48,0.15)" stroke-width="1" stroke-linecap="butt"/>
<line x1="125" y1="0" x2="125" y2="160" stroke="rgba(31,37,48,0.15)" stroke-width="1" stroke-linecap="butt"/>
<line x1="166.7" y1="0" x2="166.7" y2="160" stroke="rgba(31,37,48,0.15)" stroke-width="1" stroke-linecap="butt"/>
<line x1="208.3" y1="0" x2="208.3" y2="160" stroke="rgba(31,37,48,0.15)" stroke-width="1" stroke-linecap="butt"/>
<line x1="250" y1="0" x2="250" y2="160" stroke="rgba(31,37,48,0.15)" stroke-width="1" stroke-linecap="butt"/>
<circle cx="41.7" cy="91.4" r="3.6" fill="#2b5ca8"/>
<circle cx="62.5" cy="80" r="3.6" fill="#2b5ca8"/>
<circle cx="83.3" cy="74.3" r="3.6" fill="#2b5ca8"/>
<circle cx="125" cy="57.1" r="3.6" fill="#2b5ca8"/>
<circle cx="166.7" cy="34.3" r="3.6" fill="#2b5ca8"/>
<circle cx="208.3" cy="22.9" r="3.6" fill="#2b5ca8"/>
<line x1="0" y1="160" x2="256" y2="160" stroke="#1f2530" stroke-width="1.6" stroke-linecap="butt"/>
<polygon points="266,160 256,155.5 256,164.5" fill="#1f2530"/>
<line x1="0" y1="160" x2="0" y2="-6" stroke="#1f2530" stroke-width="1.6" stroke-linecap="butt"/>
<polygon points="0,-16 -4.5,-6 4.5,-6" fill="#1f2530"/>
<text x="0" y="177" font-size="13" text-anchor="middle" fill="#1d2733">0</text>
<text x="41.7" y="177" font-size="13" text-anchor="middle" fill="#1d2733">10</text>
<text x="83.3" y="177" font-size="13" text-anchor="middle" fill="#1d2733">20</text>
<text x="125" y="177" font-size="13" text-anchor="middle" fill="#1d2733">30</text>
<text x="166.7" y="177" font-size="13" text-anchor="middle" fill="#1d2733">40</text>
<text x="208.3" y="177" font-size="13" text-anchor="middle" fill="#1d2733">50</text>
<text x="250" y="177" font-size="13" text-anchor="middle" fill="#1d2733">60</text>
<text x="-7" y="164.5" font-size="13" text-anchor="end" fill="#1d2733">0</text>
<text x="-7" y="141.6" font-size="13" text-anchor="end" fill="#1d2733">20</text>
<text x="-7" y="118.8" font-size="13" text-anchor="end" fill="#1d2733">40</text>
<text x="-7" y="95.9" font-size="13" text-anchor="end" fill="#1d2733">60</text>
<text x="-7" y="73.1" font-size="13" text-anchor="end" fill="#1d2733">80</text>
<text x="-7" y="50.2" font-size="13" text-anchor="end" fill="#1d2733">100</text>
<text x="-7" y="27.4" font-size="13" text-anchor="end" fill="#1d2733">120</text>
<text x="-7" y="4.5" font-size="13" text-anchor="end" fill="#1d2733">140</text>
<text x="9" y="-8" font-size="13" text-anchor="start" fill="#1d2733">Tid (min)</text>
<text x="266" y="196" font-size="13" text-anchor="end" fill="#1d2733">Hårlängd (cm)</text>
</svg>
:::

::: handskrift
typ: ma1a-trendlinje
variant: frisor
:::

::: textlosning
**a)** Punkterna ligger nära en rät linje som lutar uppåt. När det ena ökar ökar det andra.

**Svar:** Stark positiv korrelation

**b)** Sätt in $x = 34$ i trendlinjens formel:

$$ y = 1{,}5 \cdot 34 + 45 = 96 $$

**Svar:** Cirka 96 minuter

**c)** Mer hår tar längre tid att färga.

**Svar:** Ja, det är troligt.
:::
:::

::: variant handel
**En butik antecknade under sex dagar antalet besökare och försäljningen. Trendlinjen för punkterna har formeln $y = 0{,}12 \cdot x + 4$.<br>a) Vilken sorts korrelation finns mellan antalet besökare och försäljningen?<br>b) Använd trendlinjen för att uppskatta försäljningen i tusen kr en dag med 800 besökare.<br>c) Är det troligt att det finns ett orsakssamband? Motivera.**

::: figur
<svg viewBox="-31 -20.4 300 222.2" width="438" height="325" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, sans-serif" role="img" aria-label="Spridningsdiagram med sex punkter. På x-axeln besökare och på y-axeln försäljning (tusen kr). Punkterna ligger nära en linje som lutar uppåt.">
<line x1="0" y1="120" x2="250" y2="120" stroke="rgba(31,37,48,0.15)" stroke-width="1" stroke-linecap="butt"/>
<line x1="0" y1="80" x2="250" y2="80" stroke="rgba(31,37,48,0.15)" stroke-width="1" stroke-linecap="butt"/>
<line x1="0" y1="40" x2="250" y2="40" stroke="rgba(31,37,48,0.15)" stroke-width="1" stroke-linecap="butt"/>
<line x1="0" y1="0" x2="250" y2="0" stroke="rgba(31,37,48,0.15)" stroke-width="1" stroke-linecap="butt"/>
<line x1="35.7" y1="0" x2="35.7" y2="160" stroke="rgba(31,37,48,0.15)" stroke-width="1" stroke-linecap="butt"/>
<line x1="71.4" y1="0" x2="71.4" y2="160" stroke="rgba(31,37,48,0.15)" stroke-width="1" stroke-linecap="butt"/>
<line x1="107.1" y1="0" x2="107.1" y2="160" stroke="rgba(31,37,48,0.15)" stroke-width="1" stroke-linecap="butt"/>
<line x1="142.9" y1="0" x2="142.9" y2="160" stroke="rgba(31,37,48,0.15)" stroke-width="1" stroke-linecap="butt"/>
<line x1="178.6" y1="0" x2="178.6" y2="160" stroke="rgba(31,37,48,0.15)" stroke-width="1" stroke-linecap="butt"/>
<line x1="214.3" y1="0" x2="214.3" y2="160" stroke="rgba(31,37,48,0.15)" stroke-width="1" stroke-linecap="butt"/>
<line x1="250" y1="0" x2="250" y2="160" stroke="rgba(31,37,48,0.15)" stroke-width="1" stroke-linecap="butt"/>
<circle cx="71.4" cy="108" r="3.6" fill="#2b5ca8"/>
<circle cx="107.1" cy="85" r="3.6" fill="#2b5ca8"/>
<circle cx="125" cy="68" r="3.6" fill="#2b5ca8"/>
<circle cx="160.7" cy="50" r="3.6" fill="#2b5ca8"/>
<circle cx="178.6" cy="32" r="3.6" fill="#2b5ca8"/>
<circle cx="214.3" cy="10" r="3.6" fill="#2b5ca8"/>
<line x1="0" y1="160" x2="256" y2="160" stroke="#1f2530" stroke-width="1.6" stroke-linecap="butt"/>
<polygon points="266,160 256,155.5 256,164.5" fill="#1f2530"/>
<line x1="0" y1="160" x2="0" y2="-6" stroke="#1f2530" stroke-width="1.6" stroke-linecap="butt"/>
<polygon points="0,-16 -4.5,-6 4.5,-6" fill="#1f2530"/>
<text x="0" y="177" font-size="13" text-anchor="middle" fill="#1d2733">0</text>
<text x="35.7" y="177" font-size="13" text-anchor="middle" fill="#1d2733">200</text>
<text x="71.4" y="177" font-size="13" text-anchor="middle" fill="#1d2733">400</text>
<text x="107.1" y="177" font-size="13" text-anchor="middle" fill="#1d2733">600</text>
<text x="142.9" y="177" font-size="13" text-anchor="middle" fill="#1d2733">800</text>
<text x="178.6" y="177" font-size="13" text-anchor="middle" fill="#1d2733">1 000</text>
<text x="214.3" y="177" font-size="13" text-anchor="middle" fill="#1d2733">1 200</text>
<text x="250" y="177" font-size="13" text-anchor="middle" fill="#1d2733">1 400</text>
<text x="-7" y="164.5" font-size="13" text-anchor="end" fill="#1d2733">0</text>
<text x="-7" y="124.5" font-size="13" text-anchor="end" fill="#1d2733">40</text>
<text x="-7" y="84.5" font-size="13" text-anchor="end" fill="#1d2733">80</text>
<text x="-7" y="44.5" font-size="13" text-anchor="end" fill="#1d2733">120</text>
<text x="-7" y="4.5" font-size="13" text-anchor="end" fill="#1d2733">160</text>
<text x="9" y="-8" font-size="13" text-anchor="start" fill="#1d2733">Försäljning (tusen kr)</text>
<text x="266" y="196" font-size="13" text-anchor="end" fill="#1d2733">Besökare</text>
</svg>
:::

::: handskrift
typ: ma1a-trendlinje
variant: handel
:::

::: textlosning
**a)** Punkterna ligger nära en rät linje som lutar uppåt. När det ena ökar ökar det andra.

**Svar:** Stark positiv korrelation

**b)** Sätt in $x = 800$ i trendlinjens formel:

$$ y = 0{,}12 \cdot 800 + 4 = 100 $$

**Svar:** Cirka 100 tusen kr

**c)** Fler besökare betyder fler som handlar.

**Svar:** Ja, det är troligt.
:::
:::

::: variant hotell
**Ett hotell prövade sex olika priser per natt och antecknade hur stor andel av rummen som blev bokade. Trendlinjen för punkterna har formeln $y = -0{,}06 \cdot x + 146$.<br>a) Vilken sorts korrelation finns mellan priset och beläggningen?<br>b) Använd trendlinjen för att uppskatta beläggningen i procent vid 1 150 kr.<br>c) Är det troligt att det finns ett orsakssamband? Motivera.**

::: figur
<svg viewBox="-31 -20.4 300 222.2" width="438" height="325" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, sans-serif" role="img" aria-label="Spridningsdiagram med sex punkter. På x-axeln pris per natt (kr) och på y-axeln beläggning (%). Punkterna ligger nära en linje som lutar nedåt.">
<line x1="0" y1="128" x2="250" y2="128" stroke="rgba(31,37,48,0.15)" stroke-width="1" stroke-linecap="butt"/>
<line x1="0" y1="96" x2="250" y2="96" stroke="rgba(31,37,48,0.15)" stroke-width="1" stroke-linecap="butt"/>
<line x1="0" y1="64" x2="250" y2="64" stroke="rgba(31,37,48,0.15)" stroke-width="1" stroke-linecap="butt"/>
<line x1="0" y1="32" x2="250" y2="32" stroke="rgba(31,37,48,0.15)" stroke-width="1" stroke-linecap="butt"/>
<line x1="0" y1="0" x2="250" y2="0" stroke="rgba(31,37,48,0.15)" stroke-width="1" stroke-linecap="butt"/>
<line x1="35.7" y1="0" x2="35.7" y2="160" stroke="rgba(31,37,48,0.15)" stroke-width="1" stroke-linecap="butt"/>
<line x1="71.4" y1="0" x2="71.4" y2="160" stroke="rgba(31,37,48,0.15)" stroke-width="1" stroke-linecap="butt"/>
<line x1="107.1" y1="0" x2="107.1" y2="160" stroke="rgba(31,37,48,0.15)" stroke-width="1" stroke-linecap="butt"/>
<line x1="142.9" y1="0" x2="142.9" y2="160" stroke="rgba(31,37,48,0.15)" stroke-width="1" stroke-linecap="butt"/>
<line x1="178.6" y1="0" x2="178.6" y2="160" stroke="rgba(31,37,48,0.15)" stroke-width="1" stroke-linecap="butt"/>
<line x1="214.3" y1="0" x2="214.3" y2="160" stroke="rgba(31,37,48,0.15)" stroke-width="1" stroke-linecap="butt"/>
<line x1="250" y1="0" x2="250" y2="160" stroke="rgba(31,37,48,0.15)" stroke-width="1" stroke-linecap="butt"/>
<circle cx="35.7" cy="12.8" r="3.6" fill="#2b5ca8"/>
<circle cx="71.4" cy="22.4" r="3.6" fill="#2b5ca8"/>
<circle cx="107.1" cy="32" r="3.6" fill="#2b5ca8"/>
<circle cx="142.9" cy="44.8" r="3.6" fill="#2b5ca8"/>
<circle cx="178.6" cy="54.4" r="3.6" fill="#2b5ca8"/>
<circle cx="214.3" cy="64" r="3.6" fill="#2b5ca8"/>
<line x1="0" y1="160" x2="256" y2="160" stroke="#1f2530" stroke-width="1.6" stroke-linecap="butt"/>
<polygon points="266,160 256,155.5 256,164.5" fill="#1f2530"/>
<line x1="0" y1="160" x2="0" y2="-6" stroke="#1f2530" stroke-width="1.6" stroke-linecap="butt"/>
<polygon points="0,-16 -4.5,-6 4.5,-6" fill="#1f2530"/>
<text x="0" y="177" font-size="13" text-anchor="middle" fill="#1d2733">800</text>
<text x="35.7" y="177" font-size="13" text-anchor="middle" fill="#1d2733">900</text>
<text x="71.4" y="177" font-size="13" text-anchor="middle" fill="#1d2733">1 000</text>
<text x="107.1" y="177" font-size="13" text-anchor="middle" fill="#1d2733">1 100</text>
<text x="142.9" y="177" font-size="13" text-anchor="middle" fill="#1d2733">1 200</text>
<text x="178.6" y="177" font-size="13" text-anchor="middle" fill="#1d2733">1 300</text>
<text x="214.3" y="177" font-size="13" text-anchor="middle" fill="#1d2733">1 400</text>
<text x="250" y="177" font-size="13" text-anchor="middle" fill="#1d2733">1 500</text>
<text x="-7" y="164.5" font-size="13" text-anchor="end" fill="#1d2733">0</text>
<text x="-7" y="132.5" font-size="13" text-anchor="end" fill="#1d2733">20</text>
<text x="-7" y="100.5" font-size="13" text-anchor="end" fill="#1d2733">40</text>
<text x="-7" y="68.5" font-size="13" text-anchor="end" fill="#1d2733">60</text>
<text x="-7" y="36.5" font-size="13" text-anchor="end" fill="#1d2733">80</text>
<text x="-7" y="4.5" font-size="13" text-anchor="end" fill="#1d2733">100</text>
<text x="9" y="-8" font-size="13" text-anchor="start" fill="#1d2733">Beläggning (%)</text>
<text x="266" y="196" font-size="13" text-anchor="end" fill="#1d2733">Pris per natt (kr)</text>
</svg>
:::

::: handskrift
typ: ma1a-trendlinje
variant: hotell
:::

::: textlosning
**a)** Punkterna ligger nära en rät linje som lutar nedåt. När det ena ökar minskar det andra.

**Svar:** Stark negativ korrelation

**b)** Sätt in $x = 1\,150$ i trendlinjens formel:

$$ y = -0{,}06 \cdot 1\,150 + 146 = 77 $$

**Svar:** Cirka 77 %

**c)** Ett högre pris gör att färre gäster bokar.

**Svar:** Ja, det är troligt.
:::
:::

::: variant industri
**En operatör prövade sex skärhastigheter i en svarv och antecknade hur länge verktyget höll. Trendlinjen för punkterna har formeln $y = -0{,}36 \cdot x + 114$.<br>a) Vilken sorts korrelation finns mellan skärhastigheten och verktygets livslängd?<br>b) Använd trendlinjen för att uppskatta verktygets livslängd i minuter vid 210 m/min.<br>c) Är det troligt att det finns ett orsakssamband? Motivera.**

::: figur
<svg viewBox="-24 -20.4 293 222.2" width="428" height="325" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, sans-serif" role="img" aria-label="Spridningsdiagram med sex punkter. På x-axeln skärhastighet (m/min) och på y-axeln livslängd (min). Punkterna ligger nära en linje som lutar nedåt.">
<line x1="0" y1="137.1" x2="250" y2="137.1" stroke="rgba(31,37,48,0.15)" stroke-width="1" stroke-linecap="butt"/>
<line x1="0" y1="114.3" x2="250" y2="114.3" stroke="rgba(31,37,48,0.15)" stroke-width="1" stroke-linecap="butt"/>
<line x1="0" y1="91.4" x2="250" y2="91.4" stroke="rgba(31,37,48,0.15)" stroke-width="1" stroke-linecap="butt"/>
<line x1="0" y1="68.6" x2="250" y2="68.6" stroke="rgba(31,37,48,0.15)" stroke-width="1" stroke-linecap="butt"/>
<line x1="0" y1="45.7" x2="250" y2="45.7" stroke="rgba(31,37,48,0.15)" stroke-width="1" stroke-linecap="butt"/>
<line x1="0" y1="22.9" x2="250" y2="22.9" stroke="rgba(31,37,48,0.15)" stroke-width="1" stroke-linecap="butt"/>
<line x1="0" y1="0" x2="250" y2="0" stroke="rgba(31,37,48,0.15)" stroke-width="1" stroke-linecap="butt"/>
<line x1="35.7" y1="0" x2="35.7" y2="160" stroke="rgba(31,37,48,0.15)" stroke-width="1" stroke-linecap="butt"/>
<line x1="71.4" y1="0" x2="71.4" y2="160" stroke="rgba(31,37,48,0.15)" stroke-width="1" stroke-linecap="butt"/>
<line x1="107.1" y1="0" x2="107.1" y2="160" stroke="rgba(31,37,48,0.15)" stroke-width="1" stroke-linecap="butt"/>
<line x1="142.9" y1="0" x2="142.9" y2="160" stroke="rgba(31,37,48,0.15)" stroke-width="1" stroke-linecap="butt"/>
<line x1="178.6" y1="0" x2="178.6" y2="160" stroke="rgba(31,37,48,0.15)" stroke-width="1" stroke-linecap="butt"/>
<line x1="214.3" y1="0" x2="214.3" y2="160" stroke="rgba(31,37,48,0.15)" stroke-width="1" stroke-linecap="butt"/>
<line x1="250" y1="0" x2="250" y2="160" stroke="rgba(31,37,48,0.15)" stroke-width="1" stroke-linecap="butt"/>
<circle cx="35.7" cy="22.9" r="3.6" fill="#2b5ca8"/>
<circle cx="71.4" cy="50.3" r="3.6" fill="#2b5ca8"/>
<circle cx="107.1" cy="68.6" r="3.6" fill="#2b5ca8"/>
<circle cx="142.9" cy="91.4" r="3.6" fill="#2b5ca8"/>
<circle cx="178.6" cy="109.7" r="3.6" fill="#2b5ca8"/>
<circle cx="214.3" cy="128" r="3.6" fill="#2b5ca8"/>
<line x1="0" y1="160" x2="256" y2="160" stroke="#1f2530" stroke-width="1.6" stroke-linecap="butt"/>
<polygon points="266,160 256,155.5 256,164.5" fill="#1f2530"/>
<line x1="0" y1="160" x2="0" y2="-6" stroke="#1f2530" stroke-width="1.6" stroke-linecap="butt"/>
<polygon points="0,-16 -4.5,-6 4.5,-6" fill="#1f2530"/>
<text x="0" y="177" font-size="13" text-anchor="middle" fill="#1d2733">125</text>
<text x="35.7" y="177" font-size="13" text-anchor="middle" fill="#1d2733">150</text>
<text x="71.4" y="177" font-size="13" text-anchor="middle" fill="#1d2733">175</text>
<text x="107.1" y="177" font-size="13" text-anchor="middle" fill="#1d2733">200</text>
<text x="142.9" y="177" font-size="13" text-anchor="middle" fill="#1d2733">225</text>
<text x="178.6" y="177" font-size="13" text-anchor="middle" fill="#1d2733">250</text>
<text x="214.3" y="177" font-size="13" text-anchor="middle" fill="#1d2733">275</text>
<text x="250" y="177" font-size="13" text-anchor="middle" fill="#1d2733">300</text>
<text x="-7" y="164.5" font-size="13" text-anchor="end" fill="#1d2733">0</text>
<text x="-7" y="141.6" font-size="13" text-anchor="end" fill="#1d2733">10</text>
<text x="-7" y="118.8" font-size="13" text-anchor="end" fill="#1d2733">20</text>
<text x="-7" y="95.9" font-size="13" text-anchor="end" fill="#1d2733">30</text>
<text x="-7" y="73.1" font-size="13" text-anchor="end" fill="#1d2733">40</text>
<text x="-7" y="50.2" font-size="13" text-anchor="end" fill="#1d2733">50</text>
<text x="-7" y="27.4" font-size="13" text-anchor="end" fill="#1d2733">60</text>
<text x="-7" y="4.5" font-size="13" text-anchor="end" fill="#1d2733">70</text>
<text x="9" y="-8" font-size="13" text-anchor="start" fill="#1d2733">Livslängd (min)</text>
<text x="266" y="196" font-size="13" text-anchor="end" fill="#1d2733">Skärhastighet (m/min)</text>
</svg>
:::

::: handskrift
typ: ma1a-trendlinje
variant: industri
:::

::: textlosning
**a)** Punkterna ligger nära en rät linje som lutar nedåt. När det ena ökar minskar det andra.

**Svar:** Stark negativ korrelation

**b)** Sätt in $x = 210$ i trendlinjens formel:

$$ y = -0{,}36 \cdot 210 + 114 = 38{,}4 $$

**Svar:** Cirka 38,4 minuter

**c)** Högre hastighet ger mer värme och slitage på verktyget.

**Svar:** Ja, det är troligt.
:::
:::

::: variant natur
**En lantbrukare gödslade sex fält med olika mängd kväve och mätte skörden. Trendlinjen för punkterna har formeln $y = 0{,}036 \cdot x + 2{,}8$.<br>a) Vilken sorts korrelation finns mellan mängden kväve och skörden?<br>b) Använd trendlinjen för att uppskatta skörden i ton per hektar vid 75 kg/ha.<br>c) Är det troligt att det finns ett orsakssamband? Motivera.**

::: figur
<svg viewBox="-17 -20.4 286 222.2" width="418" height="325" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, sans-serif" role="img" aria-label="Spridningsdiagram med sex punkter. På x-axeln kväve (kg/ha) och på y-axeln skörd (ton/ha). Punkterna ligger nära en linje som lutar uppåt.">
<line x1="0" y1="142.2" x2="250" y2="142.2" stroke="rgba(31,37,48,0.15)" stroke-width="1" stroke-linecap="butt"/>
<line x1="0" y1="124.4" x2="250" y2="124.4" stroke="rgba(31,37,48,0.15)" stroke-width="1" stroke-linecap="butt"/>
<line x1="0" y1="106.7" x2="250" y2="106.7" stroke="rgba(31,37,48,0.15)" stroke-width="1" stroke-linecap="butt"/>
<line x1="0" y1="88.9" x2="250" y2="88.9" stroke="rgba(31,37,48,0.15)" stroke-width="1" stroke-linecap="butt"/>
<line x1="0" y1="71.1" x2="250" y2="71.1" stroke="rgba(31,37,48,0.15)" stroke-width="1" stroke-linecap="butt"/>
<line x1="0" y1="53.3" x2="250" y2="53.3" stroke="rgba(31,37,48,0.15)" stroke-width="1" stroke-linecap="butt"/>
<line x1="0" y1="35.6" x2="250" y2="35.6" stroke="rgba(31,37,48,0.15)" stroke-width="1" stroke-linecap="butt"/>
<line x1="0" y1="17.8" x2="250" y2="17.8" stroke="rgba(31,37,48,0.15)" stroke-width="1" stroke-linecap="butt"/>
<line x1="0" y1="0" x2="250" y2="0" stroke="rgba(31,37,48,0.15)" stroke-width="1" stroke-linecap="butt"/>
<line x1="35.7" y1="0" x2="35.7" y2="160" stroke="rgba(31,37,48,0.15)" stroke-width="1" stroke-linecap="butt"/>
<line x1="71.4" y1="0" x2="71.4" y2="160" stroke="rgba(31,37,48,0.15)" stroke-width="1" stroke-linecap="butt"/>
<line x1="107.1" y1="0" x2="107.1" y2="160" stroke="rgba(31,37,48,0.15)" stroke-width="1" stroke-linecap="butt"/>
<line x1="142.9" y1="0" x2="142.9" y2="160" stroke="rgba(31,37,48,0.15)" stroke-width="1" stroke-linecap="butt"/>
<line x1="178.6" y1="0" x2="178.6" y2="160" stroke="rgba(31,37,48,0.15)" stroke-width="1" stroke-linecap="butt"/>
<line x1="214.3" y1="0" x2="214.3" y2="160" stroke="rgba(31,37,48,0.15)" stroke-width="1" stroke-linecap="butt"/>
<line x1="250" y1="0" x2="250" y2="160" stroke="rgba(31,37,48,0.15)" stroke-width="1" stroke-linecap="butt"/>
<circle cx="35.7" cy="85.3" r="3.6" fill="#2b5ca8"/>
<circle cx="71.4" cy="71.1" r="3.6" fill="#2b5ca8"/>
<circle cx="107.1" cy="60.4" r="3.6" fill="#2b5ca8"/>
<circle cx="142.9" cy="44.4" r="3.6" fill="#2b5ca8"/>
<circle cx="178.6" cy="35.6" r="3.6" fill="#2b5ca8"/>
<circle cx="214.3" cy="19.6" r="3.6" fill="#2b5ca8"/>
<line x1="0" y1="160" x2="256" y2="160" stroke="#1f2530" stroke-width="1.6" stroke-linecap="butt"/>
<polygon points="266,160 256,155.5 256,164.5" fill="#1f2530"/>
<line x1="0" y1="160" x2="0" y2="-6" stroke="#1f2530" stroke-width="1.6" stroke-linecap="butt"/>
<polygon points="0,-16 -4.5,-6 4.5,-6" fill="#1f2530"/>
<text x="0" y="177" font-size="13" text-anchor="middle" fill="#1d2733">20</text>
<text x="35.7" y="177" font-size="13" text-anchor="middle" fill="#1d2733">40</text>
<text x="71.4" y="177" font-size="13" text-anchor="middle" fill="#1d2733">60</text>
<text x="107.1" y="177" font-size="13" text-anchor="middle" fill="#1d2733">80</text>
<text x="142.9" y="177" font-size="13" text-anchor="middle" fill="#1d2733">100</text>
<text x="178.6" y="177" font-size="13" text-anchor="middle" fill="#1d2733">120</text>
<text x="214.3" y="177" font-size="13" text-anchor="middle" fill="#1d2733">140</text>
<text x="250" y="177" font-size="13" text-anchor="middle" fill="#1d2733">160</text>
<text x="-7" y="164.5" font-size="13" text-anchor="end" fill="#1d2733">0</text>
<text x="-7" y="146.7" font-size="13" text-anchor="end" fill="#1d2733">1</text>
<text x="-7" y="128.9" font-size="13" text-anchor="end" fill="#1d2733">2</text>
<text x="-7" y="111.2" font-size="13" text-anchor="end" fill="#1d2733">3</text>
<text x="-7" y="93.4" font-size="13" text-anchor="end" fill="#1d2733">4</text>
<text x="-7" y="75.6" font-size="13" text-anchor="end" fill="#1d2733">5</text>
<text x="-7" y="57.8" font-size="13" text-anchor="end" fill="#1d2733">6</text>
<text x="-7" y="40.1" font-size="13" text-anchor="end" fill="#1d2733">7</text>
<text x="-7" y="22.3" font-size="13" text-anchor="end" fill="#1d2733">8</text>
<text x="-7" y="4.5" font-size="13" text-anchor="end" fill="#1d2733">9</text>
<text x="9" y="-8" font-size="13" text-anchor="start" fill="#1d2733">Skörd (ton/ha)</text>
<text x="266" y="196" font-size="13" text-anchor="end" fill="#1d2733">Kväve (kg/ha)</text>
</svg>
:::

::: handskrift
typ: ma1a-trendlinje
variant: natur
:::

::: textlosning
**a)** Punkterna ligger nära en rät linje som lutar uppåt. När det ena ökar ökar det andra.

**Svar:** Stark positiv korrelation

**b)** Sätt in $x = 75$ i trendlinjens formel:

$$ y = 0{,}036 \cdot 75 + 2{,}8 = 5{,}5 $$

**Svar:** Cirka 5,5 ton per hektar

**c)** Kväve är näring som växterna behöver för att växa.

**Svar:** Ja, det är troligt.
:::
:::

::: variant restaurang
**En restaurang antecknade under sex dagar utetemperaturen och hur många portioner soppa som såldes. Trendlinjen för punkterna har formeln $y = -2 \cdot x + 70$.<br>a) Vilken sorts korrelation finns mellan temperaturen och antalet sålda soppor?<br>b) Använd trendlinjen för att uppskatta antalet sålda soppor vid 8 °C.<br>c) Är det troligt att det finns ett orsakssamband? Motivera.**

::: figur
<svg viewBox="-24 -20.4 293 222.2" width="428" height="325" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, sans-serif" role="img" aria-label="Spridningsdiagram med sex punkter. På x-axeln temperatur (°c) och på y-axeln sålda soppor. Punkterna ligger nära en linje som lutar nedåt.">
<line x1="0" y1="142.2" x2="250" y2="142.2" stroke="rgba(31,37,48,0.15)" stroke-width="1" stroke-linecap="butt"/>
<line x1="0" y1="124.4" x2="250" y2="124.4" stroke="rgba(31,37,48,0.15)" stroke-width="1" stroke-linecap="butt"/>
<line x1="0" y1="106.7" x2="250" y2="106.7" stroke="rgba(31,37,48,0.15)" stroke-width="1" stroke-linecap="butt"/>
<line x1="0" y1="88.9" x2="250" y2="88.9" stroke="rgba(31,37,48,0.15)" stroke-width="1" stroke-linecap="butt"/>
<line x1="0" y1="71.1" x2="250" y2="71.1" stroke="rgba(31,37,48,0.15)" stroke-width="1" stroke-linecap="butt"/>
<line x1="0" y1="53.3" x2="250" y2="53.3" stroke="rgba(31,37,48,0.15)" stroke-width="1" stroke-linecap="butt"/>
<line x1="0" y1="35.6" x2="250" y2="35.6" stroke="rgba(31,37,48,0.15)" stroke-width="1" stroke-linecap="butt"/>
<line x1="0" y1="17.8" x2="250" y2="17.8" stroke="rgba(31,37,48,0.15)" stroke-width="1" stroke-linecap="butt"/>
<line x1="0" y1="0" x2="250" y2="0" stroke="rgba(31,37,48,0.15)" stroke-width="1" stroke-linecap="butt"/>
<line x1="35.7" y1="0" x2="35.7" y2="160" stroke="rgba(31,37,48,0.15)" stroke-width="1" stroke-linecap="butt"/>
<line x1="71.4" y1="0" x2="71.4" y2="160" stroke="rgba(31,37,48,0.15)" stroke-width="1" stroke-linecap="butt"/>
<line x1="107.1" y1="0" x2="107.1" y2="160" stroke="rgba(31,37,48,0.15)" stroke-width="1" stroke-linecap="butt"/>
<line x1="142.9" y1="0" x2="142.9" y2="160" stroke="rgba(31,37,48,0.15)" stroke-width="1" stroke-linecap="butt"/>
<line x1="178.6" y1="0" x2="178.6" y2="160" stroke="rgba(31,37,48,0.15)" stroke-width="1" stroke-linecap="butt"/>
<line x1="214.3" y1="0" x2="214.3" y2="160" stroke="rgba(31,37,48,0.15)" stroke-width="1" stroke-linecap="butt"/>
<line x1="250" y1="0" x2="250" y2="160" stroke="rgba(31,37,48,0.15)" stroke-width="1" stroke-linecap="butt"/>
<circle cx="35.7" cy="17.8" r="3.6" fill="#2b5ca8"/>
<circle cx="71.4" cy="32" r="3.6" fill="#2b5ca8"/>
<circle cx="107.1" cy="53.3" r="3.6" fill="#2b5ca8"/>
<circle cx="142.9" cy="71.1" r="3.6" fill="#2b5ca8"/>
<circle cx="178.6" cy="88.9" r="3.6" fill="#2b5ca8"/>
<circle cx="214.3" cy="106.7" r="3.6" fill="#2b5ca8"/>
<line x1="0" y1="160" x2="256" y2="160" stroke="#1f2530" stroke-width="1.6" stroke-linecap="butt"/>
<polygon points="266,160 256,155.5 256,164.5" fill="#1f2530"/>
<line x1="0" y1="160" x2="0" y2="-6" stroke="#1f2530" stroke-width="1.6" stroke-linecap="butt"/>
<polygon points="0,-16 -4.5,-6 4.5,-6" fill="#1f2530"/>
<text x="0" y="177" font-size="13" text-anchor="middle" fill="#1d2733">−10</text>
<text x="35.7" y="177" font-size="13" text-anchor="middle" fill="#1d2733">−5</text>
<text x="71.4" y="177" font-size="13" text-anchor="middle" fill="#1d2733">0</text>
<text x="107.1" y="177" font-size="13" text-anchor="middle" fill="#1d2733">5</text>
<text x="142.9" y="177" font-size="13" text-anchor="middle" fill="#1d2733">10</text>
<text x="178.6" y="177" font-size="13" text-anchor="middle" fill="#1d2733">15</text>
<text x="214.3" y="177" font-size="13" text-anchor="middle" fill="#1d2733">20</text>
<text x="250" y="177" font-size="13" text-anchor="middle" fill="#1d2733">25</text>
<text x="-7" y="164.5" font-size="13" text-anchor="end" fill="#1d2733">0</text>
<text x="-7" y="146.7" font-size="13" text-anchor="end" fill="#1d2733">10</text>
<text x="-7" y="128.9" font-size="13" text-anchor="end" fill="#1d2733">20</text>
<text x="-7" y="111.2" font-size="13" text-anchor="end" fill="#1d2733">30</text>
<text x="-7" y="93.4" font-size="13" text-anchor="end" fill="#1d2733">40</text>
<text x="-7" y="75.6" font-size="13" text-anchor="end" fill="#1d2733">50</text>
<text x="-7" y="57.8" font-size="13" text-anchor="end" fill="#1d2733">60</text>
<text x="-7" y="40.1" font-size="13" text-anchor="end" fill="#1d2733">70</text>
<text x="-7" y="22.3" font-size="13" text-anchor="end" fill="#1d2733">80</text>
<text x="-7" y="4.5" font-size="13" text-anchor="end" fill="#1d2733">90</text>
<text x="9" y="-8" font-size="13" text-anchor="start" fill="#1d2733">Sålda soppor</text>
<text x="266" y="196" font-size="13" text-anchor="end" fill="#1d2733">Temperatur (°C)</text>
</svg>
:::

::: handskrift
typ: ma1a-trendlinje
variant: restaurang
:::

::: textlosning
**a)** Punkterna ligger nära en rät linje som lutar nedåt. När det ena ökar minskar det andra.

**Svar:** Stark negativ korrelation

**b)** Sätt in $x = 8$ i trendlinjens formel:

$$ y = -2 \cdot 8 + 70 = 54 $$

**Svar:** Cirka 54 portioner

**c)** När det är kallt vill fler äta något varmt.

**Svar:** Ja, det är troligt.
:::
:::

::: variant vvs
**En fastighetsskötare antecknade sex dygn utetemperaturen och hur mycket fjärrvärme ett hyreshus använde. Trendlinjen för punkterna har formeln $y = -0{,}2 \cdot x + 5$.<br>a) Vilken sorts korrelation finns mellan utetemperaturen och fjärrvärmen?<br>b) Använd trendlinjen för att uppskatta fjärrvärmen i MWh vid −8 °C.<br>c) Är det troligt att det finns ett orsakssamband? Motivera.**

::: figur
<svg viewBox="-17 -20.4 286 222.2" width="418" height="325" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, sans-serif" role="img" aria-label="Spridningsdiagram med sex punkter. På x-axeln temperatur (°c) och på y-axeln fjärrvärme (mwh). Punkterna ligger nära en linje som lutar nedåt.">
<line x1="0" y1="140" x2="250" y2="140" stroke="rgba(31,37,48,0.15)" stroke-width="1" stroke-linecap="butt"/>
<line x1="0" y1="120" x2="250" y2="120" stroke="rgba(31,37,48,0.15)" stroke-width="1" stroke-linecap="butt"/>
<line x1="0" y1="100" x2="250" y2="100" stroke="rgba(31,37,48,0.15)" stroke-width="1" stroke-linecap="butt"/>
<line x1="0" y1="80" x2="250" y2="80" stroke="rgba(31,37,48,0.15)" stroke-width="1" stroke-linecap="butt"/>
<line x1="0" y1="60" x2="250" y2="60" stroke="rgba(31,37,48,0.15)" stroke-width="1" stroke-linecap="butt"/>
<line x1="0" y1="40" x2="250" y2="40" stroke="rgba(31,37,48,0.15)" stroke-width="1" stroke-linecap="butt"/>
<line x1="0" y1="20" x2="250" y2="20" stroke="rgba(31,37,48,0.15)" stroke-width="1" stroke-linecap="butt"/>
<line x1="0" y1="0" x2="250" y2="0" stroke="rgba(31,37,48,0.15)" stroke-width="1" stroke-linecap="butt"/>
<line x1="35.7" y1="0" x2="35.7" y2="160" stroke="rgba(31,37,48,0.15)" stroke-width="1" stroke-linecap="butt"/>
<line x1="71.4" y1="0" x2="71.4" y2="160" stroke="rgba(31,37,48,0.15)" stroke-width="1" stroke-linecap="butt"/>
<line x1="107.1" y1="0" x2="107.1" y2="160" stroke="rgba(31,37,48,0.15)" stroke-width="1" stroke-linecap="butt"/>
<line x1="142.9" y1="0" x2="142.9" y2="160" stroke="rgba(31,37,48,0.15)" stroke-width="1" stroke-linecap="butt"/>
<line x1="178.6" y1="0" x2="178.6" y2="160" stroke="rgba(31,37,48,0.15)" stroke-width="1" stroke-linecap="butt"/>
<line x1="214.3" y1="0" x2="214.3" y2="160" stroke="rgba(31,37,48,0.15)" stroke-width="1" stroke-linecap="butt"/>
<line x1="250" y1="0" x2="250" y2="160" stroke="rgba(31,37,48,0.15)" stroke-width="1" stroke-linecap="butt"/>
<circle cx="35.7" cy="16" r="3.6" fill="#2b5ca8"/>
<circle cx="71.4" cy="38" r="3.6" fill="#2b5ca8"/>
<circle cx="107.1" cy="60" r="3.6" fill="#2b5ca8"/>
<circle cx="142.9" cy="80" r="3.6" fill="#2b5ca8"/>
<circle cx="178.6" cy="100" r="3.6" fill="#2b5ca8"/>
<circle cx="214.3" cy="120" r="3.6" fill="#2b5ca8"/>
<line x1="0" y1="160" x2="256" y2="160" stroke="#1f2530" stroke-width="1.6" stroke-linecap="butt"/>
<polygon points="266,160 256,155.5 256,164.5" fill="#1f2530"/>
<line x1="0" y1="160" x2="0" y2="-6" stroke="#1f2530" stroke-width="1.6" stroke-linecap="butt"/>
<polygon points="0,-16 -4.5,-6 4.5,-6" fill="#1f2530"/>
<text x="0" y="177" font-size="13" text-anchor="middle" fill="#1d2733">−15</text>
<text x="35.7" y="177" font-size="13" text-anchor="middle" fill="#1d2733">−10</text>
<text x="71.4" y="177" font-size="13" text-anchor="middle" fill="#1d2733">−5</text>
<text x="107.1" y="177" font-size="13" text-anchor="middle" fill="#1d2733">0</text>
<text x="142.9" y="177" font-size="13" text-anchor="middle" fill="#1d2733">5</text>
<text x="178.6" y="177" font-size="13" text-anchor="middle" fill="#1d2733">10</text>
<text x="214.3" y="177" font-size="13" text-anchor="middle" fill="#1d2733">15</text>
<text x="250" y="177" font-size="13" text-anchor="middle" fill="#1d2733">20</text>
<text x="-7" y="164.5" font-size="13" text-anchor="end" fill="#1d2733">0</text>
<text x="-7" y="144.5" font-size="13" text-anchor="end" fill="#1d2733">1</text>
<text x="-7" y="124.5" font-size="13" text-anchor="end" fill="#1d2733">2</text>
<text x="-7" y="104.5" font-size="13" text-anchor="end" fill="#1d2733">3</text>
<text x="-7" y="84.5" font-size="13" text-anchor="end" fill="#1d2733">4</text>
<text x="-7" y="64.5" font-size="13" text-anchor="end" fill="#1d2733">5</text>
<text x="-7" y="44.5" font-size="13" text-anchor="end" fill="#1d2733">6</text>
<text x="-7" y="24.5" font-size="13" text-anchor="end" fill="#1d2733">7</text>
<text x="-7" y="4.5" font-size="13" text-anchor="end" fill="#1d2733">8</text>
<text x="9" y="-8" font-size="13" text-anchor="start" fill="#1d2733">Fjärrvärme (MWh)</text>
<text x="266" y="196" font-size="13" text-anchor="end" fill="#1d2733">Temperatur (°C)</text>
</svg>
:::

::: handskrift
typ: ma1a-trendlinje
variant: vvs
:::

::: textlosning
**a)** Punkterna ligger nära en rät linje som lutar nedåt. När det ena ökar minskar det andra.

**Svar:** Stark negativ korrelation

**b)** Sätt in $x = −8$ i trendlinjens formel:

$$ y = -0{,}2 \cdot (-8) + 5 = 6{,}6 $$

**Svar:** Cirka 6,6 MWh

**c)** När det är kallt går det åt mer värme.

**Svar:** Ja, det är troligt.
:::
:::

::: variant vard
**En fysioterapeut mätte hur mycket kraften i benmusklerna minskade hos sex patienter som legat olika många dagar i sängen. Trendlinjen för punkterna har formeln $y = 1{,}5 \cdot x$.<br>a) Vilken sorts korrelation finns mellan antalet dagar i sängen och den minskade kraften?<br>b) Använd trendlinjen för att uppskatta hur många procent kraften minskat efter 7 dagar.<br>c) Är det troligt att det finns ett orsakssamband? Motivera.**

::: figur
<svg viewBox="-24 -20.4 293 222.2" width="428" height="325" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, sans-serif" role="img" aria-label="Spridningsdiagram med sex punkter. På x-axeln dagar i sängen och på y-axeln minskad kraft (%). Punkterna ligger nära en linje som lutar uppåt.">
<line x1="0" y1="145.5" x2="250" y2="145.5" stroke="rgba(31,37,48,0.15)" stroke-width="1" stroke-linecap="butt"/>
<line x1="0" y1="130.9" x2="250" y2="130.9" stroke="rgba(31,37,48,0.15)" stroke-width="1" stroke-linecap="butt"/>
<line x1="0" y1="116.4" x2="250" y2="116.4" stroke="rgba(31,37,48,0.15)" stroke-width="1" stroke-linecap="butt"/>
<line x1="0" y1="101.8" x2="250" y2="101.8" stroke="rgba(31,37,48,0.15)" stroke-width="1" stroke-linecap="butt"/>
<line x1="0" y1="87.3" x2="250" y2="87.3" stroke="rgba(31,37,48,0.15)" stroke-width="1" stroke-linecap="butt"/>
<line x1="0" y1="72.7" x2="250" y2="72.7" stroke="rgba(31,37,48,0.15)" stroke-width="1" stroke-linecap="butt"/>
<line x1="0" y1="58.2" x2="250" y2="58.2" stroke="rgba(31,37,48,0.15)" stroke-width="1" stroke-linecap="butt"/>
<line x1="0" y1="43.6" x2="250" y2="43.6" stroke="rgba(31,37,48,0.15)" stroke-width="1" stroke-linecap="butt"/>
<line x1="0" y1="29.1" x2="250" y2="29.1" stroke="rgba(31,37,48,0.15)" stroke-width="1" stroke-linecap="butt"/>
<line x1="0" y1="14.5" x2="250" y2="14.5" stroke="rgba(31,37,48,0.15)" stroke-width="1" stroke-linecap="butt"/>
<line x1="0" y1="0" x2="250" y2="0" stroke="rgba(31,37,48,0.15)" stroke-width="1" stroke-linecap="butt"/>
<line x1="35.7" y1="0" x2="35.7" y2="160" stroke="rgba(31,37,48,0.15)" stroke-width="1" stroke-linecap="butt"/>
<line x1="71.4" y1="0" x2="71.4" y2="160" stroke="rgba(31,37,48,0.15)" stroke-width="1" stroke-linecap="butt"/>
<line x1="107.1" y1="0" x2="107.1" y2="160" stroke="rgba(31,37,48,0.15)" stroke-width="1" stroke-linecap="butt"/>
<line x1="142.9" y1="0" x2="142.9" y2="160" stroke="rgba(31,37,48,0.15)" stroke-width="1" stroke-linecap="butt"/>
<line x1="178.6" y1="0" x2="178.6" y2="160" stroke="rgba(31,37,48,0.15)" stroke-width="1" stroke-linecap="butt"/>
<line x1="214.3" y1="0" x2="214.3" y2="160" stroke="rgba(31,37,48,0.15)" stroke-width="1" stroke-linecap="butt"/>
<line x1="250" y1="0" x2="250" y2="160" stroke="rgba(31,37,48,0.15)" stroke-width="1" stroke-linecap="butt"/>
<circle cx="35.7" cy="138.2" r="3.6" fill="#2b5ca8"/>
<circle cx="71.4" cy="116.4" r="3.6" fill="#2b5ca8"/>
<circle cx="107.1" cy="87.3" r="3.6" fill="#2b5ca8"/>
<circle cx="142.9" cy="72.7" r="3.6" fill="#2b5ca8"/>
<circle cx="178.6" cy="50.9" r="3.6" fill="#2b5ca8"/>
<circle cx="214.3" cy="21.8" r="3.6" fill="#2b5ca8"/>
<line x1="0" y1="160" x2="256" y2="160" stroke="#1f2530" stroke-width="1.6" stroke-linecap="butt"/>
<polygon points="266,160 256,155.5 256,164.5" fill="#1f2530"/>
<line x1="0" y1="160" x2="0" y2="-6" stroke="#1f2530" stroke-width="1.6" stroke-linecap="butt"/>
<polygon points="0,-16 -4.5,-6 4.5,-6" fill="#1f2530"/>
<text x="0" y="177" font-size="13" text-anchor="middle" fill="#1d2733">0</text>
<text x="35.7" y="177" font-size="13" text-anchor="middle" fill="#1d2733">2</text>
<text x="71.4" y="177" font-size="13" text-anchor="middle" fill="#1d2733">4</text>
<text x="107.1" y="177" font-size="13" text-anchor="middle" fill="#1d2733">6</text>
<text x="142.9" y="177" font-size="13" text-anchor="middle" fill="#1d2733">8</text>
<text x="178.6" y="177" font-size="13" text-anchor="middle" fill="#1d2733">10</text>
<text x="214.3" y="177" font-size="13" text-anchor="middle" fill="#1d2733">12</text>
<text x="250" y="177" font-size="13" text-anchor="middle" fill="#1d2733">14</text>
<text x="-7" y="164.5" font-size="13" text-anchor="end" fill="#1d2733">0</text>
<text x="-7" y="150" font-size="13" text-anchor="end" fill="#1d2733">2</text>
<text x="-7" y="135.4" font-size="13" text-anchor="end" fill="#1d2733">4</text>
<text x="-7" y="120.9" font-size="13" text-anchor="end" fill="#1d2733">6</text>
<text x="-7" y="106.3" font-size="13" text-anchor="end" fill="#1d2733">8</text>
<text x="-7" y="91.8" font-size="13" text-anchor="end" fill="#1d2733">10</text>
<text x="-7" y="77.2" font-size="13" text-anchor="end" fill="#1d2733">12</text>
<text x="-7" y="62.7" font-size="13" text-anchor="end" fill="#1d2733">14</text>
<text x="-7" y="48.1" font-size="13" text-anchor="end" fill="#1d2733">16</text>
<text x="-7" y="33.6" font-size="13" text-anchor="end" fill="#1d2733">18</text>
<text x="-7" y="19" font-size="13" text-anchor="end" fill="#1d2733">20</text>
<text x="-7" y="4.5" font-size="13" text-anchor="end" fill="#1d2733">22</text>
<text x="9" y="-8" font-size="13" text-anchor="start" fill="#1d2733">Minskad kraft (%)</text>
<text x="266" y="196" font-size="13" text-anchor="end" fill="#1d2733">Dagar i sängen</text>
</svg>
:::

::: handskrift
typ: ma1a-trendlinje
variant: vard
:::

::: textlosning
**a)** Punkterna ligger nära en rät linje som lutar uppåt. När det ena ökar ökar det andra.

**Svar:** Stark positiv korrelation

**b)** Sätt in $x = 7$ i trendlinjens formel:

$$ y = 1{,}5 \cdot 7 = 10{,}5 $$

**Svar:** Cirka 10,5 %

**c)** Muskler som inte används blir svagare.

**Svar:** Ja, det är troligt.
:::
:::
:::

Ibland är orsaken åt andra hållet än man först tror. Det kallas ett
**omvänt orsakssamband**.

::: exempel "Exempel 3 — Brandmännen och skadorna"
hjälpmedel: utan
**I en undersökning av bränder såg man att ju fler brandmän som kom till en brand, desto större blev skadorna.<br>a) Är det en positiv eller negativ korrelation?<br>b) Blir skadorna större för att fler brandmän kommer? Förklara.**

::: handskrift
typ: ma1a-brandman
:::

::: textlosning
**a)** När antalet brandmän ökar, ökar också skadorna.

**Svar:** Positiv korrelation

**b)** Det är brandens storlek som avgör båda. En stor brand gör stora
skador, och till en stor brand skickas många brandmän.

**Svar:** Nej. En stor brand ger både stora skador och många brandmän.
:::
:::

::: sammanfattning "Sammanfattning"
::: sampunkt "Spridningsdiagram"
- Varje punkt är ett par av mätvärden.
- Punkter längs en linje visar en korrelation.
:::

::: sampunkt "Sorter av korrelation"
- Positiv: linjen lutar uppåt.
- Negativ: linjen lutar nedåt.
- Stark: tätt längs linjen. Svag: spritt.
:::

::: sampunkt "Trendlinje"
- Sätt in $x$ i formeln för att uppskatta $y$.
- Gäller bara inom mätområdet.
:::

::: sampunkt "Kausalitet"
- Orsakssamband: den ena orsakar den andra.
- Korrelation är inte alltid kausalitet.
- Skensamband: båda beror på en tredje faktor.
:::
:::
