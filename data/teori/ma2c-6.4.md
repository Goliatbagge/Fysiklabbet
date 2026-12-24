---
id: ma2c-6.4
title: Standardavvikelse
course: Matematik nivå 2c
chapter: Statistik
chapterNumber: 6
section: '6.4'
---

# Standardavvikelse

Variationsbredden bygger bara på det största och det minsta värdet, och
kvartilavståndet bara på kvartilerna. **Standardavvikelsen** är ett
spridningsmått som tar hänsyn till alla värden. Den visar hur långt från
**medelvärdet** värdena brukar ligga.

- Stor standardavvikelse betyder stor spridning.
- Liten standardavvikelse betyder liten spridning.
- Är alla värden lika är standardavvikelsen 0.

## Avvikelser från medelvärdet

Här är två datamängder med fem värden i varje:

- Datamängd 1: 16, 17, 17, 17, 18
- Datamängd 2: 2, 4, 12, 24, 43

Båda har medelvärdet 17:

$$
\frac{16 + 17 + 17 + 17 + 18}{5} = \frac{85}{5} = 17
$$

$$
\frac{2 + 4 + 12 + 24 + 43}{5} = \frac{85}{5} = 17
$$

Medelvärdet är alltså lika, men spridningen är olika:

::: figur
<svg class="dia-bred" viewBox="0 0 350 212" width="497" height="301" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="Två prickdiagram på var sin tallinje från 0 till 50, med medelvärdet 17 markerat i båda. I datamängd 1 ligger alla fem prickar vid 16, 17 och 18. I datamängd 2 ligger prickarna vid 2, 4, 12, 24 och 43."><text x="12" y="14" font-size="14" text-anchor="start" fill="#1f2530" font-weight="600">Datamängd 1</text><line x1="121.7" y1="22" x2="121.7" y2="76" stroke="#c8324a" stroke-width="1.6" stroke-dasharray="5 4"/><line x1="11" y1="76" x2="338" y2="76" stroke="#1f2530" stroke-width="1.6"/><polygon points="346,76 336,71.5 336,80.5" fill="#1f2530"/><line x1="18" y1="72" x2="18" y2="80" stroke="#1f2530" stroke-width="1.2"/><text x="18" y="96" font-size="14" text-anchor="middle" fill="#1f2530">0</text><line x1="79" y1="72" x2="79" y2="80" stroke="#1f2530" stroke-width="1.2"/><text x="79" y="96" font-size="14" text-anchor="middle" fill="#1f2530">10</text><line x1="140" y1="72" x2="140" y2="80" stroke="#1f2530" stroke-width="1.2"/><text x="140" y="96" font-size="14" text-anchor="middle" fill="#1f2530">20</text><line x1="201" y1="72" x2="201" y2="80" stroke="#1f2530" stroke-width="1.2"/><text x="201" y="96" font-size="14" text-anchor="middle" fill="#1f2530">30</text><line x1="262" y1="72" x2="262" y2="80" stroke="#1f2530" stroke-width="1.2"/><text x="262" y="96" font-size="14" text-anchor="middle" fill="#1f2530">40</text><line x1="323" y1="72" x2="323" y2="80" stroke="#1f2530" stroke-width="1.2"/><text x="323" y="96" font-size="14" text-anchor="middle" fill="#1f2530">50</text><circle cx="115.6" cy="69" r="5" fill="#2563c9"/><circle cx="121.7" cy="69" r="5" fill="#2563c9"/><circle cx="121.7" cy="57.5" r="5" fill="#2563c9"/><circle cx="121.7" cy="46" r="5" fill="#2563c9"/><circle cx="127.8" cy="69" r="5" fill="#2563c9"/><text x="128.7" y="33" font-size="14" text-anchor="start" fill="#c8324a">medelvärde 17</text><text x="12" y="122" font-size="14" text-anchor="start" fill="#1f2530" font-weight="600">Datamängd 2</text><line x1="121.7" y1="130" x2="121.7" y2="184" stroke="#c8324a" stroke-width="1.6" stroke-dasharray="5 4"/><line x1="11" y1="184" x2="338" y2="184" stroke="#1f2530" stroke-width="1.6"/><polygon points="346,184 336,179.5 336,188.5" fill="#1f2530"/><line x1="18" y1="180" x2="18" y2="188" stroke="#1f2530" stroke-width="1.2"/><text x="18" y="204" font-size="14" text-anchor="middle" fill="#1f2530">0</text><line x1="79" y1="180" x2="79" y2="188" stroke="#1f2530" stroke-width="1.2"/><text x="79" y="204" font-size="14" text-anchor="middle" fill="#1f2530">10</text><line x1="140" y1="180" x2="140" y2="188" stroke="#1f2530" stroke-width="1.2"/><text x="140" y="204" font-size="14" text-anchor="middle" fill="#1f2530">20</text><line x1="201" y1="180" x2="201" y2="188" stroke="#1f2530" stroke-width="1.2"/><text x="201" y="204" font-size="14" text-anchor="middle" fill="#1f2530">30</text><line x1="262" y1="180" x2="262" y2="188" stroke="#1f2530" stroke-width="1.2"/><text x="262" y="204" font-size="14" text-anchor="middle" fill="#1f2530">40</text><line x1="323" y1="180" x2="323" y2="188" stroke="#1f2530" stroke-width="1.2"/><text x="323" y="204" font-size="14" text-anchor="middle" fill="#1f2530">50</text><circle cx="30.2" cy="177" r="5" fill="#2563c9"/><circle cx="42.4" cy="177" r="5" fill="#2563c9"/><circle cx="91.2" cy="177" r="5" fill="#2563c9"/><circle cx="164.4" cy="177" r="5" fill="#2563c9"/><circle cx="280.3" cy="177" r="5" fill="#2563c9"/><text x="128.7" y="141" font-size="14" text-anchor="start" fill="#c8324a">medelvärde 17</text></svg><svg class="dia-smal" style="display:none" viewBox="0 0 240 212" width="240" height="212" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="Två prickdiagram på var sin tallinje från 0 till 50, med medelvärdet 17 markerat i båda. I datamängd 1 ligger alla fem prickar vid 16, 17 och 18. I datamängd 2 ligger prickarna vid 2, 4, 12, 24 och 43."><text x="8" y="14" font-size="14" text-anchor="start" fill="#1f2530" font-weight="600">Datamängd 1</text><line x1="83.7" y1="22" x2="83.7" y2="76" stroke="#c8324a" stroke-width="1.6" stroke-dasharray="5 4"/><line x1="7" y1="76" x2="228" y2="76" stroke="#1f2530" stroke-width="1.6"/><polygon points="236,76 226,71.5 226,80.5" fill="#1f2530"/><line x1="14" y1="72" x2="14" y2="80" stroke="#1f2530" stroke-width="1.2"/><text x="14" y="96" font-size="14" text-anchor="middle" fill="#1f2530">0</text><line x1="55" y1="72" x2="55" y2="80" stroke="#1f2530" stroke-width="1.2"/><text x="55" y="96" font-size="14" text-anchor="middle" fill="#1f2530">10</text><line x1="96" y1="72" x2="96" y2="80" stroke="#1f2530" stroke-width="1.2"/><text x="96" y="96" font-size="14" text-anchor="middle" fill="#1f2530">20</text><line x1="137" y1="72" x2="137" y2="80" stroke="#1f2530" stroke-width="1.2"/><text x="137" y="96" font-size="14" text-anchor="middle" fill="#1f2530">30</text><line x1="178" y1="72" x2="178" y2="80" stroke="#1f2530" stroke-width="1.2"/><text x="178" y="96" font-size="14" text-anchor="middle" fill="#1f2530">40</text><line x1="219" y1="72" x2="219" y2="80" stroke="#1f2530" stroke-width="1.2"/><text x="219" y="96" font-size="14" text-anchor="middle" fill="#1f2530">50</text><circle cx="79.6" cy="69" r="5" fill="#2563c9"/><circle cx="83.7" cy="69" r="5" fill="#2563c9"/><circle cx="83.7" cy="57.5" r="5" fill="#2563c9"/><circle cx="83.7" cy="46" r="5" fill="#2563c9"/><circle cx="87.8" cy="69" r="5" fill="#2563c9"/><text x="90.69999999999999" y="33" font-size="14" text-anchor="start" fill="#c8324a">medelvärde 17</text><text x="8" y="122" font-size="14" text-anchor="start" fill="#1f2530" font-weight="600">Datamängd 2</text><line x1="83.7" y1="130" x2="83.7" y2="184" stroke="#c8324a" stroke-width="1.6" stroke-dasharray="5 4"/><line x1="7" y1="184" x2="228" y2="184" stroke="#1f2530" stroke-width="1.6"/><polygon points="236,184 226,179.5 226,188.5" fill="#1f2530"/><line x1="14" y1="180" x2="14" y2="188" stroke="#1f2530" stroke-width="1.2"/><text x="14" y="204" font-size="14" text-anchor="middle" fill="#1f2530">0</text><line x1="55" y1="180" x2="55" y2="188" stroke="#1f2530" stroke-width="1.2"/><text x="55" y="204" font-size="14" text-anchor="middle" fill="#1f2530">10</text><line x1="96" y1="180" x2="96" y2="188" stroke="#1f2530" stroke-width="1.2"/><text x="96" y="204" font-size="14" text-anchor="middle" fill="#1f2530">20</text><line x1="137" y1="180" x2="137" y2="188" stroke="#1f2530" stroke-width="1.2"/><text x="137" y="204" font-size="14" text-anchor="middle" fill="#1f2530">30</text><line x1="178" y1="180" x2="178" y2="188" stroke="#1f2530" stroke-width="1.2"/><text x="178" y="204" font-size="14" text-anchor="middle" fill="#1f2530">40</text><line x1="219" y1="180" x2="219" y2="188" stroke="#1f2530" stroke-width="1.2"/><text x="219" y="204" font-size="14" text-anchor="middle" fill="#1f2530">50</text><circle cx="22.2" cy="177" r="5" fill="#2563c9"/><circle cx="30.4" cy="177" r="5" fill="#2563c9"/><circle cx="63.2" cy="177" r="5" fill="#2563c9"/><circle cx="112.4" cy="177" r="5" fill="#2563c9"/><circle cx="190.3" cy="177" r="5" fill="#2563c9"/><text x="90.69999999999999" y="141" font-size="14" text-anchor="start" fill="#c8324a">medelvärde 17</text></svg>
:::

Medelvärdet skrivs $\bar{x}$, som läses "*x*-streck". **Avvikelsen** för ett värde
är värdet minus medelvärdet, $x - \bar{x}$. I datamängd 2 är avvikelserna:

| Värde | Avvikelse |
| --- | --- |
| 2 | $2 - 17 = -15$ |
| 4 | $4 - 17 = -13$ |
| 12 | $12 - 17 = -5$ |
| 24 | $24 - 17 = 7$ |
| 43 | $43 - 17 = 26$ |

I datamängd 1 är avvikelserna bara $-1$, 0, 0, 0 och 1. Datamängd 2 har
därför mycket större standardavvikelse.

## Så räknas standardavvikelsen ut

Lägger vi ihop avvikelserna i datamängd 2 blir summan 0:

$$
(-15) + (-13) + (-5) + 7 + 26 = 0
$$

Så blir det alltid, eftersom de negativa och de positiva avvikelserna tar ut
varandra. Därför **kvadreras** avvikelserna först. En kvadrat är aldrig negativ.

::: formel "Standardavvikelse vid totalundersökning"
$$
\sigma = \sqrt{\frac{(x_1 - \bar{x})^2 + \ldots + (x_n - \bar{x})^2}{n}}
$$

- $\sigma$ = standardavvikelse vid totalundersökning (uttalas "sigma")
- $x_1, \ldots, x_n$ = värdena
- $\bar{x}$ = medelvärde
- *n* = antal värden
:::

För datamängd 2 är summan av de kvadrerade avvikelserna

$$
(-15)^2 + (-13)^2 + (-5)^2 + 7^2 + 26^2 = 1\,144
$$

och standardavvikelsen blir

$$
\sigma = \sqrt{\frac{1\,144}{5}} = 15{,}12\ldots \approx 15{,}1
$$

För datamängd 1 är summan bara $(-1)^2 + 0^2 + 0^2 + 0^2 + 1^2 = 2$, och
standardavvikelsen blir

$$
\sigma = \sqrt{\frac{2}{5}} = 0{,}63\ldots \approx 0{,}6
$$

::: exempel "Exempel 1 — Vägen till skolan (Grund)"
hjälpmedel: räknare
**Fem vänner jämför hur många minuter det tar för dem att ta sig till skolan: 5, 8, 10, 12 och 15.<br>Beräkna standardavvikelsen med formeln. Svara med en decimal.**

::: handskrift
typ: standardavvikelse
:::

::: textlosning
Vännerna jämför bara sig själva, och alla fem är med. Vi ska alltså
beräkna $\sigma$.

Medelvärdet:

$$
\bar{x} = \frac{5 + 8 + 10 + 12 + 15}{5} = \frac{50}{5} = 10
$$

Avvikelserna från medelvärdet är $-5$, $-2$, 0, 2 och 5. Summan av deras
kvadrater:

$$
(-5)^2 + (-2)^2 + 0^2 + 2^2 + 5^2 = 25 + 4 + 0 + 4 + 25 = 58
$$

Vi delar med antalet värden och drar roten ur:

$$
\sigma = \sqrt{\frac{58}{5}} = \sqrt{11{,}6} = 3{,}40\ldots \approx 3{,}4
$$

Rimligt: avvikelserna är mellan 0 och 5 minuter, så 3,4 stämmer bra.

**Svar:** 3,4 minuter
:::
:::

## Totalundersökning eller stickprov?

Det finns två formler för standardavvikelse. Vilken som gäller beror på vilka som har undersökts:

- **Totalundersökning:** alla i populationen undersöks. Beteckning: $\sigma$
- **Stickprov:** en del av populationen undersöks. Beteckning: *s*

Med ett stickprov **uppskattar** vi standardavvikelsen för hela populationen.
Då delas summan med $n - 1$ i stället för med $n$:

::: formel "Standardavvikelse vid stickprov"
$$
s = \sqrt{\frac{(x_1 - \bar{x})^2 + \ldots + (x_n - \bar{x})^2}{n - 1}}
$$

- *s* = standardavvikelse vid stickprov
- $x_1, \ldots, x_n$ = värdena i stickprovet
- $\bar{x}$ = medelvärde för stickprovet
- *n* = antal värden i stickprovet
:::

Nämnaren är lite mindre, så *s* blir alltid lite större än $\sigma$ för
samma värden. Skillnaden är tydlig för få värden men nästan borta för många.

Vi använder $\sigma$ när det inte står något om stickprov i uppgiften. Då
förutsätter vi en totalundersökning.

::: kuriosa "Varför *n* − 1?"
Medelvärdet $\bar{x}$ räknas ut från värdena i stickprovet. Därför blir
summan av kvadraterna lite mindre än om vi hade räknat med medelvärdet för
hela populationen. Med nämnaren $n$ skulle uppskattningen oftast bli för
liten. Nämnaren $n - 1$ rättar till det.
:::

## Standardavvikelse med digitalt verktyg

För det mesta räknar ett digitalt verktyg ut standardavvikelsen. GeoGebra visar
både $\sigma$ och *s*, och du väljer vilken som ska användas.

::: tips "Så gör du i GeoGebra"
1. Skriv värdena i en kolumn i kalkylbladet och markera dem.
2. Klicka på ikonen med blå staplar och välj *Envariabelanalys*.
3. Klicka på "Visa statistik", som har symbolen Σx.
4. Läs av vid σ (totalundersökning) eller vid s (stickprov).
:::

::: exempel "Exempel 2 — Batteritid (Mellan)"
hjälpmedel: geogebra
**Ett företag testar batteritiden för en ny telefonmodell, A. Åtta telefoner väljs ut slumpvis. Batteritiderna i timmar blir<br>18,5&emsp;20,1&emsp;19,4&emsp;21,0&emsp;17,9&emsp;20,6&emsp;19,2&emsp;20,5<br>a) Bestäm medelvärdet och standardavvikelsen med ett digitalt verktyg.<br>b) En annan modell, B, har samma medelvärde, men standardavvikelsen är 2,8 timmar. Vilken modell har jämnast batteritid?**

::: handskrift
typ: standardstickprov
:::

::: textlosning
**a)** Företaget testar bara åtta av alla telefoner. Det är ett stickprov, så
standardavvikelsen läses av vid *s*.

Vi skriver in värdena med decimalpunkt, markerar dem och väljer
*Envariabelanalys* och "Visa statistik". Tabellen visar $n = 8$, så alla
värden är med. Vi läser av

$$
\bar{x} = 19{,}65 \approx 19{,}7
$$

$$
s = 1{,}08\ldots \approx 1{,}1
$$

**Svar:** Medelvärdet är 19,7 timmar och standardavvikelsen 1,1 timmar.

**b)** Medelvärdet är lika för båda modellerna. A har mindre standardavvikelse,
1,1 mot 2,8 timmar. Batteritiderna för A ligger alltså närmare medelvärdet.

**Svar:** Modell A
:::
:::

::: sammanfattning "Sammanfattning"

::: sampunkt "Vad måttet visar"
- **Standardavvikelsen** visar hur långt från medelvärdet värdena brukar ligga.
- Större standardavvikelse betyder större spridning.
- Är alla värden lika är standardavvikelsen 0.
:::

::: sampunkt "Avvikelse"
- **Avvikelse** = värdet minus medelvärdet, $x - \bar{x}$.
- Summan av avvikelserna är alltid 0. Därför kvadreras de.
:::

::: sampunkt "Totalundersökning"
- Alla i populationen undersöks.
- Används också när uppgiften inte säger något om stickprov.

$$
\sigma = \sqrt{\frac{(x_1 - \bar{x})^2 + \ldots + (x_n - \bar{x})^2}{n}}
$$
:::

::: sampunkt "Stickprov"
- En del av populationen undersöks.
- *s* är lite större än $\sigma$ för samma värden.

$$
s = \sqrt{\frac{(x_1 - \bar{x})^2 + \ldots + (x_n - \bar{x})^2}{n - 1}}
$$
:::

::: sampunkt "Räkna med formeln"
- Beräkna medelvärdet och avvikelserna.
- Kvadrera avvikelserna och lägg ihop dem.
- Dela med $n$ eller $n - 1$ och dra roten ur.
:::

::: sampunkt "Räkna med GeoGebra"
- Markera värdena i kalkylbladet och välj *Envariabelanalys*.
- Klicka på "Visa statistik".
- Läs av vid σ eller vid s.
:::

:::
