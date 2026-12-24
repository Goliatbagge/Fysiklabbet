---
id: ma1a-8.6
title: Korrelation och kausalitet
course: Matematik nivå 1a
chapter: Sannolikhet och statistik
chapterNumber: 8
section: '8.6'
---

# Korrelation och kausalitet

En äldre bil är oftast billigare än en ny. Åldern och priset hänger alltså ihop. I det
här avsnittet får du se hur ett sådant samband syns i ett diagram. Du får också lära dig
varför två saker kan hänga ihop utan att den ena orsakar den andra.

## Spridningsdiagram

Diagrammet visar sex begagnade bilar av samma modell. Varje punkt är **en** bil. Punkten
med de streckade linjerna är en bil som är 3 år och kostar 185 tusen kronor.

::: figur
<svg viewBox="-76.5 -219 326.5 247" width="440" height="333" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, sans-serif" role="img" aria-label="Spridningsdiagram med sex punkter, en för varje bil. Den vågräta axeln visar bilens ålder i år och den lodräta priset i tusen kronor. Streckade linjer går från punkten för bilen som är 3 år och kostar 185 tusen kronor. Punkterna följer en linje som lutar nedåt.">
<line x1="24.4" y1="0" x2="24.4" y2="-180" stroke="rgba(31,37,48,0.18)" stroke-width="1"/><line x1="48.9" y1="0" x2="48.9" y2="-180" stroke="rgba(31,37,48,0.18)" stroke-width="1"/><line x1="73.3" y1="0" x2="73.3" y2="-180" stroke="rgba(31,37,48,0.18)" stroke-width="1"/><line x1="97.8" y1="0" x2="97.8" y2="-180" stroke="rgba(31,37,48,0.18)" stroke-width="1"/><line x1="122.2" y1="0" x2="122.2" y2="-180" stroke="rgba(31,37,48,0.18)" stroke-width="1"/><line x1="146.7" y1="0" x2="146.7" y2="-180" stroke="rgba(31,37,48,0.18)" stroke-width="1"/><line x1="171.1" y1="0" x2="171.1" y2="-180" stroke="rgba(31,37,48,0.18)" stroke-width="1"/><line x1="195.6" y1="0" x2="195.6" y2="-180" stroke="rgba(31,37,48,0.18)" stroke-width="1"/><line x1="220" y1="0" x2="220" y2="-180" stroke="rgba(31,37,48,0.18)" stroke-width="1"/><line x1="0" y1="-30" x2="220" y2="-30" stroke="rgba(31,37,48,0.18)" stroke-width="1"/><line x1="0" y1="-60" x2="220" y2="-60" stroke="rgba(31,37,48,0.18)" stroke-width="1"/><line x1="0" y1="-90" x2="220" y2="-90" stroke="rgba(31,37,48,0.18)" stroke-width="1"/><line x1="0" y1="-120" x2="220" y2="-120" stroke="rgba(31,37,48,0.18)" stroke-width="1"/><line x1="0" y1="-150" x2="220" y2="-150" stroke="rgba(31,37,48,0.18)" stroke-width="1"/><line x1="0" y1="-180" x2="220" y2="-180" stroke="rgba(31,37,48,0.18)" stroke-width="1"/><line x1="0" y1="0" x2="235" y2="0" stroke="#1d2733" stroke-width="2"/><polygon points="244,0 235,4.5 235,-4.5" fill="#1d2733"/><line x1="0" y1="0" x2="0" y2="-195" stroke="#1d2733" stroke-width="2"/><polygon points="0,-204 4.5,-195 -4.5,-195" fill="#1d2733"/><text x="24.4" y="20" font-size="17" text-anchor="middle" fill="#1d2733">1</text><text x="48.9" y="20" font-size="17" text-anchor="middle" fill="#1d2733">2</text><text x="73.3" y="20" font-size="17" text-anchor="middle" fill="#1d2733">3</text><text x="97.8" y="20" font-size="17" text-anchor="middle" fill="#1d2733">4</text><text x="122.2" y="20" font-size="17" text-anchor="middle" fill="#1d2733">5</text><text x="146.7" y="20" font-size="17" text-anchor="middle" fill="#1d2733">6</text><text x="171.1" y="20" font-size="17" text-anchor="middle" fill="#1d2733">7</text><text x="195.6" y="20" font-size="17" text-anchor="middle" fill="#1d2733">8</text><text x="-7" y="-24.5" font-size="17" text-anchor="end" fill="#1d2733">40</text><text x="-7" y="-54.5" font-size="17" text-anchor="end" fill="#1d2733">80</text><text x="-7" y="-84.5" font-size="17" text-anchor="end" fill="#1d2733">120</text><text x="-7" y="-114.5" font-size="17" text-anchor="end" fill="#1d2733">160</text><text x="-7" y="-144.5" font-size="17" text-anchor="end" fill="#1d2733">200</text><text x="-7" y="-174.5" font-size="17" text-anchor="end" fill="#1d2733">240</text><text x="-7" y="20" font-size="17" text-anchor="end" fill="#1d2733">0</text><text x="244" y="-10" font-size="17" text-anchor="end" fill="#1d2733">ålder</text><text x="246" y="20" font-size="17" text-anchor="end" fill="#1d2733">år</text><text x="10" y="-200" font-size="17" text-anchor="start" fill="#1d2733">pris</text><text x="-9" y="-200" font-size="17" text-anchor="end" fill="#1d2733">tusen kr</text><line x1="73.3" y1="0" x2="73.3" y2="-138.8" stroke="#1f5fa8" stroke-width="1.6" stroke-dasharray="5 4"/><line x1="0" y1="-138.8" x2="73.3" y2="-138.8" stroke="#1f5fa8" stroke-width="1.6" stroke-dasharray="5 4"/><circle cx="24.4" cy="-157.5" r="4.6" fill="#1f5fa8"/><circle cx="48.9" cy="-153.8" r="4.6" fill="#1f5fa8"/><circle cx="73.3" cy="-138.8" r="4.6" fill="#1f5fa8"/><circle cx="146.7" cy="-93.8" r="4.6" fill="#1f5fa8"/><circle cx="171.1" cy="-78.8" r="4.6" fill="#1f5fa8"/><circle cx="195.6" cy="-52.5" r="4.6" fill="#1f5fa8"/>
</svg>
:::

Ett sådant diagram kallas **spridningsdiagram**. Punkterna binds inte ihop, för de hör
till olika bilar.

## Korrelation

Följer punkterna en rät linje finns det en **korrelation**. Det betyder att de två sakerna
hänger ihop.

::: formel "Beskriv en korrelation"
**1.** Åt vilket håll lutar punkterna?
- **Positiv** korrelation: uppåt. När det ena ökar, ökar det andra.
- **Negativ** korrelation: nedåt. När det ena ökar, minskar det andra.

**2.** Hur nära linjen ligger punkterna?
- **Stark** korrelation: nära linjen.
- **Svag** korrelation: spridda kring linjen.

Följer punkterna ingen linje alls finns det **ingen korrelation**.
:::

::: figur
<svg viewBox="-8 -94 286 266" width="415" height="386" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, sans-serif" role="img" aria-label="Fyra spridningsdiagram. Stark positiv: punkterna ligger nära en linje som lutar uppåt. Svag positiv: punkterna lutar uppåt men är spridda. Stark negativ: punkterna ligger nära en linje som lutar nedåt. Ingen: punkterna ligger utan mönster.">
<line x1="0" y1="0" x2="109" y2="0" stroke="#1d2733" stroke-width="1.6"/><polygon points="118,0 109,4.5 109,-4.5" fill="#1d2733"/><line x1="0" y1="0" x2="0" y2="-79" stroke="#1d2733" stroke-width="1.6"/><polygon points="0,-88 4.5,-79 -4.5,-79" fill="#1d2733"/><circle cx="13" cy="-12.1" r="4" fill="#1f5fa8"/><circle cx="25.9" cy="-17.3" r="4" fill="#1f5fa8"/><circle cx="41" cy="-31.2" r="4" fill="#1f5fa8"/><circle cx="54" cy="-32.9" r="4" fill="#1f5fa8"/><circle cx="67" cy="-48.5" r="4" fill="#1f5fa8"/><circle cx="82.1" cy="-50.3" r="4" fill="#1f5fa8"/><circle cx="97.2" cy="-67.6" r="4" fill="#1f5fa8"/><text x="54" y="24" font-size="17" text-anchor="middle" fill="#1d2733">Stark positiv</text><line x1="150" y1="0" x2="259" y2="0" stroke="#1d2733" stroke-width="1.6"/><polygon points="268,0 259,4.5 259,-4.5" fill="#1d2733"/><line x1="150" y1="0" x2="150" y2="-79" stroke="#1d2733" stroke-width="1.6"/><polygon points="150,-88 154.5,-79 145.5,-79" fill="#1d2733"/><circle cx="160.8" cy="-26" r="4" fill="#1f5fa8"/><circle cx="171.6" cy="-6.9" r="4" fill="#1f5fa8"/><circle cx="184.6" cy="-39.9" r="4" fill="#1f5fa8"/><circle cx="197.5" cy="-17.3" r="4" fill="#1f5fa8"/><circle cx="210.5" cy="-53.7" r="4" fill="#1f5fa8"/><circle cx="223.4" cy="-29.5" r="4" fill="#1f5fa8"/><circle cx="236.4" cy="-67.6" r="4" fill="#1f5fa8"/><circle cx="249.4" cy="-41.6" r="4" fill="#1f5fa8"/><text x="204" y="24" font-size="17" text-anchor="middle" fill="#1d2733">Svag positiv</text><line x1="0" y1="134" x2="109" y2="134" stroke="#1d2733" stroke-width="1.6"/><polygon points="118,134 109,138.5 109,129.5" fill="#1d2733"/><line x1="0" y1="134" x2="0" y2="55" stroke="#1d2733" stroke-width="1.6"/><polygon points="0,46 4.5,55 -4.5,55" fill="#1d2733"/><circle cx="10.8" cy="66.4" r="4" fill="#1f5fa8"/><circle cx="25.9" cy="71.6" r="4" fill="#1f5fa8"/><circle cx="38.9" cy="85.5" r="4" fill="#1f5fa8"/><circle cx="54" cy="88.9" r="4" fill="#1f5fa8"/><circle cx="69.1" cy="104.5" r="4" fill="#1f5fa8"/><circle cx="84.2" cy="108" r="4" fill="#1f5fa8"/><circle cx="99.4" cy="123.6" r="4" fill="#1f5fa8"/><text x="54" y="158" font-size="17" text-anchor="middle" fill="#1d2733">Stark negativ</text><line x1="150" y1="134" x2="259" y2="134" stroke="#1d2733" stroke-width="1.6"/><polygon points="268,134 259,138.5 259,129.5" fill="#1d2733"/><line x1="150" y1="134" x2="150" y2="55" stroke="#1d2733" stroke-width="1.6"/><polygon points="150,46 154.5,55 145.5,55" fill="#1d2733"/><circle cx="163" cy="76.8" r="4" fill="#1f5fa8"/><circle cx="173.8" cy="114.9" r="4" fill="#1f5fa8"/><circle cx="188.9" cy="94.1" r="4" fill="#1f5fa8"/><circle cx="195.4" cy="64.7" r="4" fill="#1f5fa8"/><circle cx="210.5" cy="123.6" r="4" fill="#1f5fa8"/><circle cx="219.1" cy="83.7" r="4" fill="#1f5fa8"/><circle cx="236.4" cy="109.7" r="4" fill="#1f5fa8"/><circle cx="247.2" cy="71.6" r="4" fill="#1f5fa8"/><text x="204" y="158" font-size="17" text-anchor="middle" fill="#1d2733">Ingen</text>
</svg>
:::

Bilarnas ålder och pris har en stark negativ korrelation.

::: exempel "Exempel 1 — Positiv, negativ eller ingen? (Grund)"
hjälpmedel: utan
**Vilken sorts korrelation bör det finnas mellan<br>a) arean av ett hus och tiden det tar att städa det<br>b) temperaturen ute och hur mycket el som går till att värma ett hus<br>c) den sista siffran i en persons telefonnummer och personens längd?**

::: handskrift
typ: ma1a-korrelation
:::

::: textlosning
**a)** Ett större hus tar längre tid att städa. När arean ökar, ökar tiden.

**Svar:** Positiv korrelation

**b)** Ju varmare det är ute, desto mindre behöver huset värmas. När temperaturen ökar, minskar elen.

**Svar:** Negativ korrelation

**c)** Den sista siffran säger ingenting om hur lång personen är.

**Svar:** Ingen korrelation
:::
:::

## Trendlinje

Den räta linje som passar bäst till punkterna kallas **trendlinje**. Ett kalkylprogram kan
rita den och räkna fram dess formel. För bilarna blir formeln $y = 240 - 20x$, där $x$ är
åldern i år och $y$ är priset i tusen kronor.

::: figur
<svg viewBox="-76.5 -219 326.5 247" width="440" height="333" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, sans-serif" role="img" aria-label="Samma spridningsdiagram över bilarnas ålder och pris. En röd rät linje, trendlinjen, går mitt bland punkterna och lutar nedåt.">
<line x1="24.4" y1="0" x2="24.4" y2="-180" stroke="rgba(31,37,48,0.18)" stroke-width="1"/><line x1="48.9" y1="0" x2="48.9" y2="-180" stroke="rgba(31,37,48,0.18)" stroke-width="1"/><line x1="73.3" y1="0" x2="73.3" y2="-180" stroke="rgba(31,37,48,0.18)" stroke-width="1"/><line x1="97.8" y1="0" x2="97.8" y2="-180" stroke="rgba(31,37,48,0.18)" stroke-width="1"/><line x1="122.2" y1="0" x2="122.2" y2="-180" stroke="rgba(31,37,48,0.18)" stroke-width="1"/><line x1="146.7" y1="0" x2="146.7" y2="-180" stroke="rgba(31,37,48,0.18)" stroke-width="1"/><line x1="171.1" y1="0" x2="171.1" y2="-180" stroke="rgba(31,37,48,0.18)" stroke-width="1"/><line x1="195.6" y1="0" x2="195.6" y2="-180" stroke="rgba(31,37,48,0.18)" stroke-width="1"/><line x1="220" y1="0" x2="220" y2="-180" stroke="rgba(31,37,48,0.18)" stroke-width="1"/><line x1="0" y1="-30" x2="220" y2="-30" stroke="rgba(31,37,48,0.18)" stroke-width="1"/><line x1="0" y1="-60" x2="220" y2="-60" stroke="rgba(31,37,48,0.18)" stroke-width="1"/><line x1="0" y1="-90" x2="220" y2="-90" stroke="rgba(31,37,48,0.18)" stroke-width="1"/><line x1="0" y1="-120" x2="220" y2="-120" stroke="rgba(31,37,48,0.18)" stroke-width="1"/><line x1="0" y1="-150" x2="220" y2="-150" stroke="rgba(31,37,48,0.18)" stroke-width="1"/><line x1="0" y1="-180" x2="220" y2="-180" stroke="rgba(31,37,48,0.18)" stroke-width="1"/><line x1="0" y1="0" x2="235" y2="0" stroke="#1d2733" stroke-width="2"/><polygon points="244,0 235,4.5 235,-4.5" fill="#1d2733"/><line x1="0" y1="0" x2="0" y2="-195" stroke="#1d2733" stroke-width="2"/><polygon points="0,-204 4.5,-195 -4.5,-195" fill="#1d2733"/><text x="24.4" y="20" font-size="17" text-anchor="middle" fill="#1d2733">1</text><text x="48.9" y="20" font-size="17" text-anchor="middle" fill="#1d2733">2</text><text x="73.3" y="20" font-size="17" text-anchor="middle" fill="#1d2733">3</text><text x="97.8" y="20" font-size="17" text-anchor="middle" fill="#1d2733">4</text><text x="122.2" y="20" font-size="17" text-anchor="middle" fill="#1d2733">5</text><text x="146.7" y="20" font-size="17" text-anchor="middle" fill="#1d2733">6</text><text x="171.1" y="20" font-size="17" text-anchor="middle" fill="#1d2733">7</text><text x="195.6" y="20" font-size="17" text-anchor="middle" fill="#1d2733">8</text><text x="-7" y="-24.5" font-size="17" text-anchor="end" fill="#1d2733">40</text><text x="-7" y="-54.5" font-size="17" text-anchor="end" fill="#1d2733">80</text><text x="-7" y="-84.5" font-size="17" text-anchor="end" fill="#1d2733">120</text><text x="-7" y="-114.5" font-size="17" text-anchor="end" fill="#1d2733">160</text><text x="-7" y="-144.5" font-size="17" text-anchor="end" fill="#1d2733">200</text><text x="-7" y="-174.5" font-size="17" text-anchor="end" fill="#1d2733">240</text><text x="-7" y="20" font-size="17" text-anchor="end" fill="#1d2733">0</text><text x="244" y="-10" font-size="17" text-anchor="end" fill="#1d2733">ålder</text><text x="246" y="20" font-size="17" text-anchor="end" fill="#1d2733">år</text><text x="10" y="-200" font-size="17" text-anchor="start" fill="#1d2733">pris</text><text x="-9" y="-200" font-size="17" text-anchor="end" fill="#1d2733">tusen kr</text><line x1="9.8" y1="-174" x2="210.2" y2="-51" stroke="#b3372b" stroke-width="2.4"/><circle cx="24.4" cy="-157.5" r="4.6" fill="#1f5fa8"/><circle cx="48.9" cy="-153.8" r="4.6" fill="#1f5fa8"/><circle cx="73.3" cy="-138.8" r="4.6" fill="#1f5fa8"/><circle cx="146.7" cy="-93.8" r="4.6" fill="#1f5fa8"/><circle cx="171.1" cy="-78.8" r="4.6" fill="#1f5fa8"/><circle cx="195.6" cy="-52.5" r="4.6" fill="#1f5fa8"/>
</svg>
:::

Med formeln kan vi uppskatta priset på en bil som inte finns i diagrammet.

::: formel "Uppskatta med en trendlinje"
**1.** Sätt in värdet på $x$ i trendlinjens formel.

**2.** Räkna ut $y$. Svara med ”cirka”, för punkterna ligger inte exakt på linjen.

För en bil som är 5 år:

$$
y = 240 - 20 \cdot 5 = 140
$$

Bilen kostar cirka 140 tusen kronor.
:::

Är det i stället $y$ du vet, sätter du in det och löser ekvationen.

Trendlinjen gäller bara där det finns mätvärden. Bilarna i diagrammet är mellan 1 och 8 år.
För en bil som är 15 år ger formeln $240 - 20 \cdot 15 = -60$. Priset kan inte vara
negativt, så där stämmer inte linjen längre.

::: exempel "Exempel 2 — Uppskatta med trendlinjen (Mellan)"
hjälpmedel: utan
::: variant standard
**Sex elever cyklar till skolan. Diagrammet visar hur långt de cyklar, $x$ km, och hur lång tid det tar, $y$ minuter. Trendlinjen är $y = 3x + 2$.<br>a) Vilken sorts korrelation finns mellan sträckan och tiden?<br>b) Uppskatta tiden för en elev som cyklar 4 km.<br>c) Går det att lita på trendlinjen för en elev som cyklar 30 km? Förklara.**

::: figur
<svg viewBox="-43.5 -219 293.5 247" width="426" height="358" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, sans-serif" role="img" aria-label="Spridningsdiagram med sex punkter. Punkterna ligger nära en rät linje som lutar uppåt.">
<line x1="24.4" y1="0" x2="24.4" y2="-180" stroke="rgba(31,37,48,0.18)" stroke-width="1"/><line x1="48.9" y1="0" x2="48.9" y2="-180" stroke="rgba(31,37,48,0.18)" stroke-width="1"/><line x1="73.3" y1="0" x2="73.3" y2="-180" stroke="rgba(31,37,48,0.18)" stroke-width="1"/><line x1="97.8" y1="0" x2="97.8" y2="-180" stroke="rgba(31,37,48,0.18)" stroke-width="1"/><line x1="122.2" y1="0" x2="122.2" y2="-180" stroke="rgba(31,37,48,0.18)" stroke-width="1"/><line x1="146.7" y1="0" x2="146.7" y2="-180" stroke="rgba(31,37,48,0.18)" stroke-width="1"/><line x1="171.1" y1="0" x2="171.1" y2="-180" stroke="rgba(31,37,48,0.18)" stroke-width="1"/><line x1="195.6" y1="0" x2="195.6" y2="-180" stroke="rgba(31,37,48,0.18)" stroke-width="1"/><line x1="220" y1="0" x2="220" y2="-180" stroke="rgba(31,37,48,0.18)" stroke-width="1"/><line x1="0" y1="-30" x2="220" y2="-30" stroke="rgba(31,37,48,0.18)" stroke-width="1"/><line x1="0" y1="-60" x2="220" y2="-60" stroke="rgba(31,37,48,0.18)" stroke-width="1"/><line x1="0" y1="-90" x2="220" y2="-90" stroke="rgba(31,37,48,0.18)" stroke-width="1"/><line x1="0" y1="-120" x2="220" y2="-120" stroke="rgba(31,37,48,0.18)" stroke-width="1"/><line x1="0" y1="-150" x2="220" y2="-150" stroke="rgba(31,37,48,0.18)" stroke-width="1"/><line x1="0" y1="-180" x2="220" y2="-180" stroke="rgba(31,37,48,0.18)" stroke-width="1"/><line x1="0" y1="0" x2="235" y2="0" stroke="#1d2733" stroke-width="2"/><polygon points="244,0 235,4.5 235,-4.5" fill="#1d2733"/><line x1="0" y1="0" x2="0" y2="-195" stroke="#1d2733" stroke-width="2"/><polygon points="0,-204 4.5,-195 -4.5,-195" fill="#1d2733"/><text x="24.4" y="20" font-size="17" text-anchor="middle" fill="#1d2733">1</text><text x="48.9" y="20" font-size="17" text-anchor="middle" fill="#1d2733">2</text><text x="73.3" y="20" font-size="17" text-anchor="middle" fill="#1d2733">3</text><text x="97.8" y="20" font-size="17" text-anchor="middle" fill="#1d2733">4</text><text x="122.2" y="20" font-size="17" text-anchor="middle" fill="#1d2733">5</text><text x="146.7" y="20" font-size="17" text-anchor="middle" fill="#1d2733">6</text><text x="171.1" y="20" font-size="17" text-anchor="middle" fill="#1d2733">7</text><text x="195.6" y="20" font-size="17" text-anchor="middle" fill="#1d2733">8</text><text x="-7" y="-24.5" font-size="17" text-anchor="end" fill="#1d2733">5</text><text x="-7" y="-54.5" font-size="17" text-anchor="end" fill="#1d2733">10</text><text x="-7" y="-84.5" font-size="17" text-anchor="end" fill="#1d2733">15</text><text x="-7" y="-114.5" font-size="17" text-anchor="end" fill="#1d2733">20</text><text x="-7" y="-144.5" font-size="17" text-anchor="end" fill="#1d2733">25</text><text x="-7" y="-174.5" font-size="17" text-anchor="end" fill="#1d2733">30</text><text x="-7" y="20" font-size="17" text-anchor="end" fill="#1d2733">0</text><text x="244" y="-10" font-size="17" text-anchor="end" fill="#1d2733"><tspan font-style="italic">x</tspan></text><text x="246" y="20" font-size="17" text-anchor="end" fill="#1d2733">km</text><text x="10" y="-200" font-size="17" text-anchor="start" fill="#1d2733"><tspan font-style="italic">y</tspan></text><text x="-9" y="-200" font-size="17" text-anchor="end" fill="#1d2733">min</text><circle cx="24.4" cy="-24" r="4.6" fill="#1f5fa8"/><circle cx="48.9" cy="-42" r="4.6" fill="#1f5fa8"/><circle cx="73.3" cy="-72" r="4.6" fill="#1f5fa8"/><circle cx="122.2" cy="-114" r="4.6" fill="#1f5fa8"/><circle cx="146.7" cy="-126" r="4.6" fill="#1f5fa8"/><circle cx="195.6" cy="-144" r="4.6" fill="#1f5fa8"/>
</svg>
:::

::: handskrift
typ: ma1a-trendlinje
variant: standard
:::

::: textlosning
**a)** Punkterna ligger nära en rät linje som lutar uppåt.

**Svar:** Stark positiv korrelation

**b)** Vi sätter in $x = 4$ i formeln:

$$
y = 3 \cdot 4 + 2
$$

$$
y = 12 + 2
$$

$$
y = 14
$$

**Svar:** Cirka 14 minuter

**c)** Mätvärdena går från 1 km till 8 km. 30 km ligger långt utanför, och där vet vi inte om punkterna följer samma linje.

**Svar:** Nej, 30 km ligger utanför mätvärdena
:::
:::

::: variant barn
**På ett fritidshem mättes sex barn. Diagrammet visar barnens ålder, $x$ år, och längd, $y$ cm. Trendlinjen är $y = 6x + 79$.<br>a) Vilken sorts korrelation finns mellan åldern och längden?<br>b) Uppskatta längden på ett barn som är 6 år.<br>c) Går det att lita på trendlinjen för en person som är 25 år? Förklara.**

::: figur
<svg viewBox="-41.5 -219 291.5 247" width="423" height="358" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, sans-serif" role="img" aria-label="Spridningsdiagram med sex punkter. Punkterna ligger nära en rät linje som lutar uppåt.">
<line x1="22" y1="0" x2="22" y2="-180" stroke="rgba(31,37,48,0.18)" stroke-width="1"/><line x1="44" y1="0" x2="44" y2="-180" stroke="rgba(31,37,48,0.18)" stroke-width="1"/><line x1="66" y1="0" x2="66" y2="-180" stroke="rgba(31,37,48,0.18)" stroke-width="1"/><line x1="88" y1="0" x2="88" y2="-180" stroke="rgba(31,37,48,0.18)" stroke-width="1"/><line x1="110" y1="0" x2="110" y2="-180" stroke="rgba(31,37,48,0.18)" stroke-width="1"/><line x1="132" y1="0" x2="132" y2="-180" stroke="rgba(31,37,48,0.18)" stroke-width="1"/><line x1="154" y1="0" x2="154" y2="-180" stroke="rgba(31,37,48,0.18)" stroke-width="1"/><line x1="176" y1="0" x2="176" y2="-180" stroke="rgba(31,37,48,0.18)" stroke-width="1"/><line x1="198" y1="0" x2="198" y2="-180" stroke="rgba(31,37,48,0.18)" stroke-width="1"/><line x1="220" y1="0" x2="220" y2="-180" stroke="rgba(31,37,48,0.18)" stroke-width="1"/><line x1="0" y1="-25.7" x2="220" y2="-25.7" stroke="rgba(31,37,48,0.18)" stroke-width="1"/><line x1="0" y1="-51.4" x2="220" y2="-51.4" stroke="rgba(31,37,48,0.18)" stroke-width="1"/><line x1="0" y1="-77.1" x2="220" y2="-77.1" stroke="rgba(31,37,48,0.18)" stroke-width="1"/><line x1="0" y1="-102.9" x2="220" y2="-102.9" stroke="rgba(31,37,48,0.18)" stroke-width="1"/><line x1="0" y1="-128.6" x2="220" y2="-128.6" stroke="rgba(31,37,48,0.18)" stroke-width="1"/><line x1="0" y1="-154.3" x2="220" y2="-154.3" stroke="rgba(31,37,48,0.18)" stroke-width="1"/><line x1="0" y1="-180" x2="220" y2="-180" stroke="rgba(31,37,48,0.18)" stroke-width="1"/><line x1="0" y1="0" x2="235" y2="0" stroke="#1d2733" stroke-width="2"/><polygon points="244,0 235,4.5 235,-4.5" fill="#1d2733"/><line x1="0" y1="0" x2="0" y2="-195" stroke="#1d2733" stroke-width="2"/><polygon points="0,-204 4.5,-195 -4.5,-195" fill="#1d2733"/><text x="22" y="20" font-size="17" text-anchor="middle" fill="#1d2733">1</text><text x="44" y="20" font-size="17" text-anchor="middle" fill="#1d2733">2</text><text x="66" y="20" font-size="17" text-anchor="middle" fill="#1d2733">3</text><text x="88" y="20" font-size="17" text-anchor="middle" fill="#1d2733">4</text><text x="110" y="20" font-size="17" text-anchor="middle" fill="#1d2733">5</text><text x="132" y="20" font-size="17" text-anchor="middle" fill="#1d2733">6</text><text x="154" y="20" font-size="17" text-anchor="middle" fill="#1d2733">7</text><text x="176" y="20" font-size="17" text-anchor="middle" fill="#1d2733">8</text><text x="198" y="20" font-size="17" text-anchor="middle" fill="#1d2733">9</text><text x="-7" y="-20.2" font-size="17" text-anchor="end" fill="#1d2733">20</text><text x="-7" y="-45.9" font-size="17" text-anchor="end" fill="#1d2733">40</text><text x="-7" y="-71.6" font-size="17" text-anchor="end" fill="#1d2733">60</text><text x="-7" y="-97.4" font-size="17" text-anchor="end" fill="#1d2733">80</text><text x="-7" y="-123.1" font-size="17" text-anchor="end" fill="#1d2733">100</text><text x="-7" y="-148.8" font-size="17" text-anchor="end" fill="#1d2733">120</text><text x="-7" y="-174.5" font-size="17" text-anchor="end" fill="#1d2733">140</text><text x="-7" y="20" font-size="17" text-anchor="end" fill="#1d2733">0</text><text x="244" y="-10" font-size="17" text-anchor="end" fill="#1d2733"><tspan font-style="italic">x</tspan></text><text x="246" y="20" font-size="17" text-anchor="end" fill="#1d2733">år</text><text x="10" y="-200" font-size="17" text-anchor="start" fill="#1d2733"><tspan font-style="italic">y</tspan></text><text x="-9" y="-200" font-size="17" text-anchor="end" fill="#1d2733">cm</text><circle cx="66" cy="-122.1" r="4.6" fill="#1f5fa8"/><circle cx="88" cy="-133.7" r="4.6" fill="#1f5fa8"/><circle cx="110" cy="-141.4" r="4.6" fill="#1f5fa8"/><circle cx="154" cy="-156.9" r="4.6" fill="#1f5fa8"/><circle cx="176" cy="-164.6" r="4.6" fill="#1f5fa8"/><circle cx="198" cy="-168.4" r="4.6" fill="#1f5fa8"/>
</svg>
:::

::: handskrift
typ: ma1a-trendlinje
variant: barn
:::

::: textlosning
**a)** Punkterna ligger nära en rät linje som lutar uppåt.

**Svar:** Stark positiv korrelation

**b)** Vi sätter in $x = 6$ i formeln:

$$
y = 6 \cdot 6 + 79
$$

$$
y = 36 + 79
$$

$$
y = 115
$$

**Svar:** Cirka 115 cm

**c)** Mätvärdena går från 3 år till 9 år. 25 år ligger långt utanför, och där vet vi inte om punkterna följer samma linje.

**Svar:** Nej, 25 år ligger utanför mätvärdena
:::
:::

::: variant bygg
**En golvläggare har lagt golv i sex rum. Diagrammet visar rummets area, $x$ m², och hur lång tid arbetet tog, $y$ minuter. Trendlinjen är $y = 12x + 60$.<br>a) Vilken sorts korrelation finns mellan arean och tiden?<br>b) Uppskatta tiden för ett rum som är 20 m².<br>c) Går det att lita på trendlinjen för en sporthall som är 800 m²? Förklara.**

::: figur
<svg viewBox="-43.5 -219 293.5 247" width="426" height="358" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, sans-serif" role="img" aria-label="Spridningsdiagram med sex punkter. Punkterna ligger nära en rät linje som lutar uppåt.">
<line x1="24.4" y1="0" x2="24.4" y2="-180" stroke="rgba(31,37,48,0.18)" stroke-width="1"/><line x1="48.9" y1="0" x2="48.9" y2="-180" stroke="rgba(31,37,48,0.18)" stroke-width="1"/><line x1="73.3" y1="0" x2="73.3" y2="-180" stroke="rgba(31,37,48,0.18)" stroke-width="1"/><line x1="97.8" y1="0" x2="97.8" y2="-180" stroke="rgba(31,37,48,0.18)" stroke-width="1"/><line x1="122.2" y1="0" x2="122.2" y2="-180" stroke="rgba(31,37,48,0.18)" stroke-width="1"/><line x1="146.7" y1="0" x2="146.7" y2="-180" stroke="rgba(31,37,48,0.18)" stroke-width="1"/><line x1="171.1" y1="0" x2="171.1" y2="-180" stroke="rgba(31,37,48,0.18)" stroke-width="1"/><line x1="195.6" y1="0" x2="195.6" y2="-180" stroke="rgba(31,37,48,0.18)" stroke-width="1"/><line x1="220" y1="0" x2="220" y2="-180" stroke="rgba(31,37,48,0.18)" stroke-width="1"/><line x1="0" y1="-30" x2="220" y2="-30" stroke="rgba(31,37,48,0.18)" stroke-width="1"/><line x1="0" y1="-60" x2="220" y2="-60" stroke="rgba(31,37,48,0.18)" stroke-width="1"/><line x1="0" y1="-90" x2="220" y2="-90" stroke="rgba(31,37,48,0.18)" stroke-width="1"/><line x1="0" y1="-120" x2="220" y2="-120" stroke="rgba(31,37,48,0.18)" stroke-width="1"/><line x1="0" y1="-150" x2="220" y2="-150" stroke="rgba(31,37,48,0.18)" stroke-width="1"/><line x1="0" y1="-180" x2="220" y2="-180" stroke="rgba(31,37,48,0.18)" stroke-width="1"/><line x1="0" y1="0" x2="235" y2="0" stroke="#1d2733" stroke-width="2"/><polygon points="244,0 235,4.5 235,-4.5" fill="#1d2733"/><line x1="0" y1="0" x2="0" y2="-195" stroke="#1d2733" stroke-width="2"/><polygon points="0,-204 4.5,-195 -4.5,-195" fill="#1d2733"/><text x="48.9" y="20" font-size="17" text-anchor="middle" fill="#1d2733">10</text><text x="97.8" y="20" font-size="17" text-anchor="middle" fill="#1d2733">20</text><text x="146.7" y="20" font-size="17" text-anchor="middle" fill="#1d2733">30</text><text x="195.6" y="20" font-size="17" text-anchor="middle" fill="#1d2733">40</text><text x="-7" y="-24.5" font-size="17" text-anchor="end" fill="#1d2733">100</text><text x="-7" y="-54.5" font-size="17" text-anchor="end" fill="#1d2733">200</text><text x="-7" y="-84.5" font-size="17" text-anchor="end" fill="#1d2733">300</text><text x="-7" y="-114.5" font-size="17" text-anchor="end" fill="#1d2733">400</text><text x="-7" y="-144.5" font-size="17" text-anchor="end" fill="#1d2733">500</text><text x="-7" y="-174.5" font-size="17" text-anchor="end" fill="#1d2733">600</text><text x="-7" y="20" font-size="17" text-anchor="end" fill="#1d2733">0</text><text x="244" y="-10" font-size="17" text-anchor="end" fill="#1d2733"><tspan font-style="italic">x</tspan></text><text x="246" y="20" font-size="17" text-anchor="end" fill="#1d2733">m²</text><text x="10" y="-200" font-size="17" text-anchor="start" fill="#1d2733"><tspan font-style="italic">y</tspan></text><text x="-9" y="-200" font-size="17" text-anchor="end" fill="#1d2733">min</text><circle cx="48.9" cy="-46.8" r="4.6" fill="#1f5fa8"/><circle cx="73.3" cy="-75.6" r="4.6" fill="#1f5fa8"/><circle cx="122.2" cy="-115.2" r="4.6" fill="#1f5fa8"/><circle cx="146.7" cy="-129.6" r="4.6" fill="#1f5fa8"/><circle cx="171.1" cy="-140.4" r="4.6" fill="#1f5fa8"/><circle cx="195.6" cy="-158.4" r="4.6" fill="#1f5fa8"/>
</svg>
:::

::: handskrift
typ: ma1a-trendlinje
variant: bygg
:::

::: textlosning
**a)** Punkterna ligger nära en rät linje som lutar uppåt.

**Svar:** Stark positiv korrelation

**b)** Vi sätter in $x = 20$ i formeln:

$$
y = 12 \cdot 20 + 60
$$

$$
y = 240 + 60
$$

$$
y = 300
$$

**Svar:** Cirka 300 minuter

**c)** Mätvärdena går från 10 m² till 40 m². 800 m² ligger långt utanför, och där vet vi inte om punkterna följer samma linje.

**Svar:** Nej, 800 m² ligger utanför mätvärdena
:::
:::

::: variant el
**En villa har solceller på taket. Diagrammet visar för sex dagar antalet soltimmar, $x$ h, och hur mycket el solcellerna gav, $y$ kWh. Trendlinjen är $y = 4x + 3$.<br>a) Vilken sorts korrelation finns mellan antalet soltimmar och elen?<br>b) Uppskatta hur mycket el solcellerna ger en dag med 8 soltimmar.<br>c) Går det att lita på trendlinjen för en dag med 20 soltimmar? Förklara.**

::: figur
<svg viewBox="-49.3 -219 299.3 247" width="434" height="358" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, sans-serif" role="img" aria-label="Spridningsdiagram med sex punkter. Punkterna ligger nära en rät linje som lutar uppåt.">
<line x1="18.3" y1="0" x2="18.3" y2="-180" stroke="rgba(31,37,48,0.18)" stroke-width="1"/><line x1="36.7" y1="0" x2="36.7" y2="-180" stroke="rgba(31,37,48,0.18)" stroke-width="1"/><line x1="55" y1="0" x2="55" y2="-180" stroke="rgba(31,37,48,0.18)" stroke-width="1"/><line x1="73.3" y1="0" x2="73.3" y2="-180" stroke="rgba(31,37,48,0.18)" stroke-width="1"/><line x1="91.7" y1="0" x2="91.7" y2="-180" stroke="rgba(31,37,48,0.18)" stroke-width="1"/><line x1="110" y1="0" x2="110" y2="-180" stroke="rgba(31,37,48,0.18)" stroke-width="1"/><line x1="128.3" y1="0" x2="128.3" y2="-180" stroke="rgba(31,37,48,0.18)" stroke-width="1"/><line x1="146.7" y1="0" x2="146.7" y2="-180" stroke="rgba(31,37,48,0.18)" stroke-width="1"/><line x1="165" y1="0" x2="165" y2="-180" stroke="rgba(31,37,48,0.18)" stroke-width="1"/><line x1="183.3" y1="0" x2="183.3" y2="-180" stroke="rgba(31,37,48,0.18)" stroke-width="1"/><line x1="201.7" y1="0" x2="201.7" y2="-180" stroke="rgba(31,37,48,0.18)" stroke-width="1"/><line x1="220" y1="0" x2="220" y2="-180" stroke="rgba(31,37,48,0.18)" stroke-width="1"/><line x1="0" y1="-36" x2="220" y2="-36" stroke="rgba(31,37,48,0.18)" stroke-width="1"/><line x1="0" y1="-72" x2="220" y2="-72" stroke="rgba(31,37,48,0.18)" stroke-width="1"/><line x1="0" y1="-108" x2="220" y2="-108" stroke="rgba(31,37,48,0.18)" stroke-width="1"/><line x1="0" y1="-144" x2="220" y2="-144" stroke="rgba(31,37,48,0.18)" stroke-width="1"/><line x1="0" y1="-180" x2="220" y2="-180" stroke="rgba(31,37,48,0.18)" stroke-width="1"/><line x1="0" y1="0" x2="235" y2="0" stroke="#1d2733" stroke-width="2"/><polygon points="244,0 235,4.5 235,-4.5" fill="#1d2733"/><line x1="0" y1="0" x2="0" y2="-195" stroke="#1d2733" stroke-width="2"/><polygon points="0,-204 4.5,-195 -4.5,-195" fill="#1d2733"/><text x="36.7" y="20" font-size="17" text-anchor="middle" fill="#1d2733">2</text><text x="73.3" y="20" font-size="17" text-anchor="middle" fill="#1d2733">4</text><text x="110" y="20" font-size="17" text-anchor="middle" fill="#1d2733">6</text><text x="146.7" y="20" font-size="17" text-anchor="middle" fill="#1d2733">8</text><text x="183.3" y="20" font-size="17" text-anchor="middle" fill="#1d2733">10</text><text x="-7" y="-30.5" font-size="17" text-anchor="end" fill="#1d2733">10</text><text x="-7" y="-66.5" font-size="17" text-anchor="end" fill="#1d2733">20</text><text x="-7" y="-102.5" font-size="17" text-anchor="end" fill="#1d2733">30</text><text x="-7" y="-138.5" font-size="17" text-anchor="end" fill="#1d2733">40</text><text x="-7" y="-174.5" font-size="17" text-anchor="end" fill="#1d2733">50</text><text x="-7" y="20" font-size="17" text-anchor="end" fill="#1d2733">0</text><text x="244" y="-10" font-size="17" text-anchor="end" fill="#1d2733"><tspan font-style="italic">x</tspan></text><text x="246" y="20" font-size="17" text-anchor="end" fill="#1d2733">h</text><text x="10" y="-200" font-size="17" text-anchor="start" fill="#1d2733"><tspan font-style="italic">y</tspan></text><text x="-9" y="-200" font-size="17" text-anchor="end" fill="#1d2733">kWh</text><circle cx="18.3" cy="-18" r="4.6" fill="#1f5fa8"/><circle cx="55" cy="-61.2" r="4.6" fill="#1f5fa8"/><circle cx="73.3" cy="-72" r="4.6" fill="#1f5fa8"/><circle cx="110" cy="-93.6" r="4.6" fill="#1f5fa8"/><circle cx="165" cy="-144" r="4.6" fill="#1f5fa8"/><circle cx="201.7" cy="-165.6" r="4.6" fill="#1f5fa8"/>
</svg>
:::

::: handskrift
typ: ma1a-trendlinje
variant: el
:::

::: textlosning
**a)** Punkterna ligger nära en rät linje som lutar uppåt.

**Svar:** Stark positiv korrelation

**b)** Vi sätter in $x = 8$ i formeln:

$$
y = 4 \cdot 8 + 3
$$

$$
y = 32 + 3
$$

$$
y = 35
$$

**Svar:** Cirka 35 kWh

**c)** Mätvärdena går från 1 h till 11 h. 20 h ligger långt utanför, och där vet vi inte om punkterna följer samma linje.

**Svar:** Nej, 20 h ligger utanför mätvärdena
:::
:::

::: variant fordon
**En mekaniker mätte bromsbeläggen på sex bilar av samma modell. Diagrammet visar hur långt bilen har kört, $x$ tusen mil, och hur tjocka beläggen är, $y$ mm. Trendlinjen är $y = 12 - 2x$.<br>a) Vilken sorts korrelation finns mellan körsträckan och beläggens tjocklek?<br>b) Uppskatta tjockleken när bilen har kört 3 tusen mil.<br>c) Går det att lita på trendlinjen för en bil som har kört 8 tusen mil? Förklara.**

::: figur
<svg viewBox="-44.4 -219 294.4 247" width="427" height="358" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, sans-serif" role="img" aria-label="Spridningsdiagram med sex punkter. Punkterna ligger nära en rät linje som lutar nedåt.">
<line x1="24.4" y1="0" x2="24.4" y2="-180" stroke="rgba(31,37,48,0.18)" stroke-width="1"/><line x1="48.9" y1="0" x2="48.9" y2="-180" stroke="rgba(31,37,48,0.18)" stroke-width="1"/><line x1="73.3" y1="0" x2="73.3" y2="-180" stroke="rgba(31,37,48,0.18)" stroke-width="1"/><line x1="97.8" y1="0" x2="97.8" y2="-180" stroke="rgba(31,37,48,0.18)" stroke-width="1"/><line x1="122.2" y1="0" x2="122.2" y2="-180" stroke="rgba(31,37,48,0.18)" stroke-width="1"/><line x1="146.7" y1="0" x2="146.7" y2="-180" stroke="rgba(31,37,48,0.18)" stroke-width="1"/><line x1="171.1" y1="0" x2="171.1" y2="-180" stroke="rgba(31,37,48,0.18)" stroke-width="1"/><line x1="195.6" y1="0" x2="195.6" y2="-180" stroke="rgba(31,37,48,0.18)" stroke-width="1"/><line x1="220" y1="0" x2="220" y2="-180" stroke="rgba(31,37,48,0.18)" stroke-width="1"/><line x1="0" y1="-30" x2="220" y2="-30" stroke="rgba(31,37,48,0.18)" stroke-width="1"/><line x1="0" y1="-60" x2="220" y2="-60" stroke="rgba(31,37,48,0.18)" stroke-width="1"/><line x1="0" y1="-90" x2="220" y2="-90" stroke="rgba(31,37,48,0.18)" stroke-width="1"/><line x1="0" y1="-120" x2="220" y2="-120" stroke="rgba(31,37,48,0.18)" stroke-width="1"/><line x1="0" y1="-150" x2="220" y2="-150" stroke="rgba(31,37,48,0.18)" stroke-width="1"/><line x1="0" y1="-180" x2="220" y2="-180" stroke="rgba(31,37,48,0.18)" stroke-width="1"/><line x1="0" y1="0" x2="235" y2="0" stroke="#1d2733" stroke-width="2"/><polygon points="244,0 235,4.5 235,-4.5" fill="#1d2733"/><line x1="0" y1="0" x2="0" y2="-195" stroke="#1d2733" stroke-width="2"/><polygon points="0,-204 4.5,-195 -4.5,-195" fill="#1d2733"/><text x="48.9" y="20" font-size="17" text-anchor="middle" fill="#1d2733">1</text><text x="97.8" y="20" font-size="17" text-anchor="middle" fill="#1d2733">2</text><text x="146.7" y="20" font-size="17" text-anchor="middle" fill="#1d2733">3</text><text x="-7" y="-24.5" font-size="17" text-anchor="end" fill="#1d2733">2</text><text x="-7" y="-54.5" font-size="17" text-anchor="end" fill="#1d2733">4</text><text x="-7" y="-84.5" font-size="17" text-anchor="end" fill="#1d2733">6</text><text x="-7" y="-114.5" font-size="17" text-anchor="end" fill="#1d2733">8</text><text x="-7" y="-144.5" font-size="17" text-anchor="end" fill="#1d2733">10</text><text x="-7" y="-174.5" font-size="17" text-anchor="end" fill="#1d2733">12</text><text x="-7" y="20" font-size="17" text-anchor="end" fill="#1d2733">0</text><text x="244" y="-10" font-size="17" text-anchor="end" fill="#1d2733"><tspan font-style="italic">x</tspan></text><text x="246" y="20" font-size="17" text-anchor="end" fill="#1d2733">tusen mil</text><text x="10" y="-200" font-size="17" text-anchor="start" fill="#1d2733"><tspan font-style="italic">y</tspan></text><text x="-9" y="-200" font-size="17" text-anchor="end" fill="#1d2733">mm</text><circle cx="24.4" cy="-159" r="4.6" fill="#1f5fa8"/><circle cx="48.9" cy="-153" r="4.6" fill="#1f5fa8"/><circle cx="97.8" cy="-123" r="4.6" fill="#1f5fa8"/><circle cx="122.2" cy="-108" r="4.6" fill="#1f5fa8"/><circle cx="171.1" cy="-78" r="4.6" fill="#1f5fa8"/><circle cx="195.6" cy="-54" r="4.6" fill="#1f5fa8"/>
</svg>
:::

::: handskrift
typ: ma1a-trendlinje
variant: fordon
:::

::: textlosning
**a)** Punkterna ligger nära en rät linje som lutar nedåt.

**Svar:** Stark negativ korrelation

**b)** Vi sätter in $x = 3$ i formeln:

$$
y = 12 - 2 \cdot 3
$$

$$
y = 12 - 6
$$

$$
y = 6
$$

**Svar:** Cirka 6 mm

**c)** Mätvärdena går från 0,5 till 4 tusen mil. 8 tusen mil ligger långt utanför, och där vet vi inte om punkterna följer samma linje.

**Svar:** Nej, 8 tusen mil ligger utanför mätvärdena
:::
:::

::: variant frisor
**En frisör antecknade hur mycket färg som gick åt till sex kunder. Diagrammet visar hårets längd, $x$ cm, och mängden färg, $y$ g. Trendlinjen är $y = 2x + 30$.<br>a) Vilken sorts korrelation finns mellan hårets längd och mängden färg?<br>b) Uppskatta hur mycket färg som går åt när håret är 25 cm.<br>c) Går det att lita på trendlinjen för en kund med 110 cm långt hår? Förklara.**

::: figur
<svg viewBox="-41.5 -219 291.5 247" width="423" height="358" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, sans-serif" role="img" aria-label="Spridningsdiagram med sex punkter. Punkterna ligger nära en rät linje som lutar uppåt.">
<line x1="22" y1="0" x2="22" y2="-180" stroke="rgba(31,37,48,0.18)" stroke-width="1"/><line x1="44" y1="0" x2="44" y2="-180" stroke="rgba(31,37,48,0.18)" stroke-width="1"/><line x1="66" y1="0" x2="66" y2="-180" stroke="rgba(31,37,48,0.18)" stroke-width="1"/><line x1="88" y1="0" x2="88" y2="-180" stroke="rgba(31,37,48,0.18)" stroke-width="1"/><line x1="110" y1="0" x2="110" y2="-180" stroke="rgba(31,37,48,0.18)" stroke-width="1"/><line x1="132" y1="0" x2="132" y2="-180" stroke="rgba(31,37,48,0.18)" stroke-width="1"/><line x1="154" y1="0" x2="154" y2="-180" stroke="rgba(31,37,48,0.18)" stroke-width="1"/><line x1="176" y1="0" x2="176" y2="-180" stroke="rgba(31,37,48,0.18)" stroke-width="1"/><line x1="198" y1="0" x2="198" y2="-180" stroke="rgba(31,37,48,0.18)" stroke-width="1"/><line x1="220" y1="0" x2="220" y2="-180" stroke="rgba(31,37,48,0.18)" stroke-width="1"/><line x1="0" y1="-25.7" x2="220" y2="-25.7" stroke="rgba(31,37,48,0.18)" stroke-width="1"/><line x1="0" y1="-51.4" x2="220" y2="-51.4" stroke="rgba(31,37,48,0.18)" stroke-width="1"/><line x1="0" y1="-77.1" x2="220" y2="-77.1" stroke="rgba(31,37,48,0.18)" stroke-width="1"/><line x1="0" y1="-102.9" x2="220" y2="-102.9" stroke="rgba(31,37,48,0.18)" stroke-width="1"/><line x1="0" y1="-128.6" x2="220" y2="-128.6" stroke="rgba(31,37,48,0.18)" stroke-width="1"/><line x1="0" y1="-154.3" x2="220" y2="-154.3" stroke="rgba(31,37,48,0.18)" stroke-width="1"/><line x1="0" y1="-180" x2="220" y2="-180" stroke="rgba(31,37,48,0.18)" stroke-width="1"/><line x1="0" y1="0" x2="235" y2="0" stroke="#1d2733" stroke-width="2"/><polygon points="244,0 235,4.5 235,-4.5" fill="#1d2733"/><line x1="0" y1="0" x2="0" y2="-195" stroke="#1d2733" stroke-width="2"/><polygon points="0,-204 4.5,-195 -4.5,-195" fill="#1d2733"/><text x="44" y="20" font-size="17" text-anchor="middle" fill="#1d2733">10</text><text x="88" y="20" font-size="17" text-anchor="middle" fill="#1d2733">20</text><text x="132" y="20" font-size="17" text-anchor="middle" fill="#1d2733">30</text><text x="176" y="20" font-size="17" text-anchor="middle" fill="#1d2733">40</text><text x="-7" y="-20.2" font-size="17" text-anchor="end" fill="#1d2733">20</text><text x="-7" y="-45.9" font-size="17" text-anchor="end" fill="#1d2733">40</text><text x="-7" y="-71.6" font-size="17" text-anchor="end" fill="#1d2733">60</text><text x="-7" y="-97.4" font-size="17" text-anchor="end" fill="#1d2733">80</text><text x="-7" y="-123.1" font-size="17" text-anchor="end" fill="#1d2733">100</text><text x="-7" y="-148.8" font-size="17" text-anchor="end" fill="#1d2733">120</text><text x="-7" y="-174.5" font-size="17" text-anchor="end" fill="#1d2733">140</text><text x="-7" y="20" font-size="17" text-anchor="end" fill="#1d2733">0</text><text x="244" y="-10" font-size="17" text-anchor="end" fill="#1d2733"><tspan font-style="italic">x</tspan></text><text x="246" y="20" font-size="17" text-anchor="end" fill="#1d2733">cm</text><text x="10" y="-200" font-size="17" text-anchor="start" fill="#1d2733"><tspan font-style="italic">y</tspan></text><text x="-9" y="-200" font-size="17" text-anchor="end" fill="#1d2733">g</text><circle cx="44" cy="-56.6" r="4.6" fill="#1f5fa8"/><circle cx="66" cy="-81" r="4.6" fill="#1f5fa8"/><circle cx="88" cy="-97.7" r="4.6" fill="#1f5fa8"/><circle cx="132" cy="-111.9" r="4.6" fill="#1f5fa8"/><circle cx="176" cy="-145.3" r="4.6" fill="#1f5fa8"/><circle cx="198" cy="-150.4" r="4.6" fill="#1f5fa8"/>
</svg>
:::

::: handskrift
typ: ma1a-trendlinje
variant: frisor
:::

::: textlosning
**a)** Punkterna ligger nära en rät linje som lutar uppåt.

**Svar:** Stark positiv korrelation

**b)** Vi sätter in $x = 25$ i formeln:

$$
y = 2 \cdot 25 + 30
$$

$$
y = 50 + 30
$$

$$
y = 80
$$

**Svar:** Cirka 80 g

**c)** Mätvärdena går från 10 cm till 45 cm. 110 cm ligger långt utanför, och där vet vi inte om punkterna följer samma linje.

**Svar:** Nej, 110 cm ligger utanför mätvärdena
:::
:::

::: variant handel
**En butik provade sex olika priser på en vattenflaska. Diagrammet visar priset, $x$ kr, och hur många flaskor som såldes på en vecka, $y$ st. Trendlinjen är $y = 190 - 2x$.<br>a) Vilken sorts korrelation finns mellan priset och antalet sålda flaskor?<br>b) Uppskatta hur många flaskor som säljs när priset är 50 kr.<br>c) Går det att lita på trendlinjen för priset 120 kr? Förklara.**

::: figur
<svg viewBox="-41.5 -219 291.5 247" width="423" height="358" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, sans-serif" role="img" aria-label="Spridningsdiagram med sex punkter. Punkterna ligger nära en rät linje som lutar nedåt.">
<line x1="24.4" y1="0" x2="24.4" y2="-180" stroke="rgba(31,37,48,0.18)" stroke-width="1"/><line x1="48.9" y1="0" x2="48.9" y2="-180" stroke="rgba(31,37,48,0.18)" stroke-width="1"/><line x1="73.3" y1="0" x2="73.3" y2="-180" stroke="rgba(31,37,48,0.18)" stroke-width="1"/><line x1="97.8" y1="0" x2="97.8" y2="-180" stroke="rgba(31,37,48,0.18)" stroke-width="1"/><line x1="122.2" y1="0" x2="122.2" y2="-180" stroke="rgba(31,37,48,0.18)" stroke-width="1"/><line x1="146.7" y1="0" x2="146.7" y2="-180" stroke="rgba(31,37,48,0.18)" stroke-width="1"/><line x1="171.1" y1="0" x2="171.1" y2="-180" stroke="rgba(31,37,48,0.18)" stroke-width="1"/><line x1="195.6" y1="0" x2="195.6" y2="-180" stroke="rgba(31,37,48,0.18)" stroke-width="1"/><line x1="220" y1="0" x2="220" y2="-180" stroke="rgba(31,37,48,0.18)" stroke-width="1"/><line x1="0" y1="-25.7" x2="220" y2="-25.7" stroke="rgba(31,37,48,0.18)" stroke-width="1"/><line x1="0" y1="-51.4" x2="220" y2="-51.4" stroke="rgba(31,37,48,0.18)" stroke-width="1"/><line x1="0" y1="-77.1" x2="220" y2="-77.1" stroke="rgba(31,37,48,0.18)" stroke-width="1"/><line x1="0" y1="-102.9" x2="220" y2="-102.9" stroke="rgba(31,37,48,0.18)" stroke-width="1"/><line x1="0" y1="-128.6" x2="220" y2="-128.6" stroke="rgba(31,37,48,0.18)" stroke-width="1"/><line x1="0" y1="-154.3" x2="220" y2="-154.3" stroke="rgba(31,37,48,0.18)" stroke-width="1"/><line x1="0" y1="-180" x2="220" y2="-180" stroke="rgba(31,37,48,0.18)" stroke-width="1"/><line x1="0" y1="0" x2="235" y2="0" stroke="#1d2733" stroke-width="2"/><polygon points="244,0 235,4.5 235,-4.5" fill="#1d2733"/><line x1="0" y1="0" x2="0" y2="-195" stroke="#1d2733" stroke-width="2"/><polygon points="0,-204 4.5,-195 -4.5,-195" fill="#1d2733"/><text x="48.9" y="20" font-size="17" text-anchor="middle" fill="#1d2733">20</text><text x="97.8" y="20" font-size="17" text-anchor="middle" fill="#1d2733">40</text><text x="146.7" y="20" font-size="17" text-anchor="middle" fill="#1d2733">60</text><text x="195.6" y="20" font-size="17" text-anchor="middle" fill="#1d2733">80</text><text x="-7" y="-20.2" font-size="17" text-anchor="end" fill="#1d2733">25</text><text x="-7" y="-45.9" font-size="17" text-anchor="end" fill="#1d2733">50</text><text x="-7" y="-71.6" font-size="17" text-anchor="end" fill="#1d2733">75</text><text x="-7" y="-97.4" font-size="17" text-anchor="end" fill="#1d2733">100</text><text x="-7" y="-123.1" font-size="17" text-anchor="end" fill="#1d2733">125</text><text x="-7" y="-148.8" font-size="17" text-anchor="end" fill="#1d2733">150</text><text x="-7" y="-174.5" font-size="17" text-anchor="end" fill="#1d2733">175</text><text x="-7" y="20" font-size="17" text-anchor="end" fill="#1d2733">0</text><text x="244" y="-10" font-size="17" text-anchor="end" fill="#1d2733"><tspan font-style="italic">x</tspan></text><text x="246" y="20" font-size="17" text-anchor="end" fill="#1d2733">kr</text><text x="10" y="-200" font-size="17" text-anchor="start" fill="#1d2733"><tspan font-style="italic">y</tspan></text><text x="-9" y="-200" font-size="17" text-anchor="end" fill="#1d2733">st</text><circle cx="48.9" cy="-146.1" r="4.6" fill="#1f5fa8"/><circle cx="73.3" cy="-137.8" r="4.6" fill="#1f5fa8"/><circle cx="97.8" cy="-117.3" r="4.6" fill="#1f5fa8"/><circle cx="146.7" cy="-76.1" r="4.6" fill="#1f5fa8"/><circle cx="171.1" cy="-55.5" r="4.6" fill="#1f5fa8"/><circle cx="195.6" cy="-22.6" r="4.6" fill="#1f5fa8"/>
</svg>
:::

::: handskrift
typ: ma1a-trendlinje
variant: handel
:::

::: textlosning
**a)** Punkterna ligger nära en rät linje som lutar nedåt.

**Svar:** Stark negativ korrelation

**b)** Vi sätter in $x = 50$ i formeln:

$$
y = 190 - 2 \cdot 50
$$

$$
y = 190 - 100
$$

$$
y = 90
$$

**Svar:** Cirka 90 flaskor

**c)** Mätvärdena går från 20 kr till 80 kr. 120 kr ligger långt utanför, och där vet vi inte om punkterna följer samma linje.

**Svar:** Nej, 120 kr ligger utanför mätvärdena
:::
:::

::: variant hotell
**Ett hotell vägde tvätten under sex dagar. Diagrammet visar antalet gäster, $x$ st, och hur mycket tvätt det blev, $y$ kg. Trendlinjen är $y = 4x + 10$.<br>a) Vilken sorts korrelation finns mellan antalet gäster och mängden tvätt?<br>b) Uppskatta hur mycket tvätt det blir en dag med 50 gäster.<br>c) Går det att lita på trendlinjen för ett hotell med 600 gäster? Förklara.**

::: figur
<svg viewBox="-41.5 -219 291.5 247" width="423" height="358" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, sans-serif" role="img" aria-label="Spridningsdiagram med sex punkter. Punkterna ligger nära en rät linje som lutar uppåt.">
<line x1="22" y1="0" x2="22" y2="-180" stroke="rgba(31,37,48,0.18)" stroke-width="1"/><line x1="44" y1="0" x2="44" y2="-180" stroke="rgba(31,37,48,0.18)" stroke-width="1"/><line x1="66" y1="0" x2="66" y2="-180" stroke="rgba(31,37,48,0.18)" stroke-width="1"/><line x1="88" y1="0" x2="88" y2="-180" stroke="rgba(31,37,48,0.18)" stroke-width="1"/><line x1="110" y1="0" x2="110" y2="-180" stroke="rgba(31,37,48,0.18)" stroke-width="1"/><line x1="132" y1="0" x2="132" y2="-180" stroke="rgba(31,37,48,0.18)" stroke-width="1"/><line x1="154" y1="0" x2="154" y2="-180" stroke="rgba(31,37,48,0.18)" stroke-width="1"/><line x1="176" y1="0" x2="176" y2="-180" stroke="rgba(31,37,48,0.18)" stroke-width="1"/><line x1="198" y1="0" x2="198" y2="-180" stroke="rgba(31,37,48,0.18)" stroke-width="1"/><line x1="220" y1="0" x2="220" y2="-180" stroke="rgba(31,37,48,0.18)" stroke-width="1"/><line x1="0" y1="-45" x2="220" y2="-45" stroke="rgba(31,37,48,0.18)" stroke-width="1"/><line x1="0" y1="-90" x2="220" y2="-90" stroke="rgba(31,37,48,0.18)" stroke-width="1"/><line x1="0" y1="-135" x2="220" y2="-135" stroke="rgba(31,37,48,0.18)" stroke-width="1"/><line x1="0" y1="-180" x2="220" y2="-180" stroke="rgba(31,37,48,0.18)" stroke-width="1"/><line x1="0" y1="0" x2="235" y2="0" stroke="#1d2733" stroke-width="2"/><polygon points="244,0 235,4.5 235,-4.5" fill="#1d2733"/><line x1="0" y1="0" x2="0" y2="-195" stroke="#1d2733" stroke-width="2"/><polygon points="0,-204 4.5,-195 -4.5,-195" fill="#1d2733"/><text x="44" y="20" font-size="17" text-anchor="middle" fill="#1d2733">20</text><text x="88" y="20" font-size="17" text-anchor="middle" fill="#1d2733">40</text><text x="132" y="20" font-size="17" text-anchor="middle" fill="#1d2733">60</text><text x="176" y="20" font-size="17" text-anchor="middle" fill="#1d2733">80</text><text x="-7" y="-39.5" font-size="17" text-anchor="end" fill="#1d2733">100</text><text x="-7" y="-84.5" font-size="17" text-anchor="end" fill="#1d2733">200</text><text x="-7" y="-129.5" font-size="17" text-anchor="end" fill="#1d2733">300</text><text x="-7" y="-174.5" font-size="17" text-anchor="end" fill="#1d2733">400</text><text x="-7" y="20" font-size="17" text-anchor="end" fill="#1d2733">0</text><text x="244" y="-10" font-size="17" text-anchor="end" fill="#1d2733"><tspan font-style="italic">x</tspan></text><text x="246" y="20" font-size="17" text-anchor="end" fill="#1d2733">st</text><text x="10" y="-200" font-size="17" text-anchor="start" fill="#1d2733"><tspan font-style="italic">y</tspan></text><text x="-9" y="-200" font-size="17" text-anchor="end" fill="#1d2733">kg</text><circle cx="44" cy="-36" r="4.6" fill="#1f5fa8"/><circle cx="66" cy="-54" r="4.6" fill="#1f5fa8"/><circle cx="88" cy="-81" r="4.6" fill="#1f5fa8"/><circle cx="132" cy="-121.5" r="4.6" fill="#1f5fa8"/><circle cx="154" cy="-135" r="4.6" fill="#1f5fa8"/><circle cx="198" cy="-157.5" r="4.6" fill="#1f5fa8"/>
</svg>
:::

::: handskrift
typ: ma1a-trendlinje
variant: hotell
:::

::: textlosning
**a)** Punkterna ligger nära en rät linje som lutar uppåt.

**Svar:** Stark positiv korrelation

**b)** Vi sätter in $x = 50$ i formeln:

$$
y = 4 \cdot 50 + 10
$$

$$
y = 200 + 10
$$

$$
y = 210
$$

**Svar:** Cirka 210 kg

**c)** Mätvärdena går från 20 till 90 gäster. 600 gäster ligger långt utanför, och där vet vi inte om punkterna följer samma linje.

**Svar:** Nej, 600 gäster ligger utanför mätvärdena
:::
:::

::: variant industri
**En operatör antecknade tiden för sex olika serier. Diagrammet visar antalet detaljer i serien, $x$ st, och hur lång tid den tog, $y$ minuter. Trendlinjen är $y = 2x + 40$.<br>a) Vilken sorts korrelation finns mellan antalet detaljer och tiden?<br>b) Uppskatta tiden för en serie med 60 detaljer.<br>c) Går det att lita på trendlinjen för en serie med 5 000 detaljer? Förklara.**

::: figur
<svg viewBox="-43.5 -219 293.5 247" width="426" height="358" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, sans-serif" role="img" aria-label="Spridningsdiagram med sex punkter. Punkterna ligger nära en rät linje som lutar uppåt.">
<line x1="24.4" y1="0" x2="24.4" y2="-180" stroke="rgba(31,37,48,0.18)" stroke-width="1"/><line x1="48.9" y1="0" x2="48.9" y2="-180" stroke="rgba(31,37,48,0.18)" stroke-width="1"/><line x1="73.3" y1="0" x2="73.3" y2="-180" stroke="rgba(31,37,48,0.18)" stroke-width="1"/><line x1="97.8" y1="0" x2="97.8" y2="-180" stroke="rgba(31,37,48,0.18)" stroke-width="1"/><line x1="122.2" y1="0" x2="122.2" y2="-180" stroke="rgba(31,37,48,0.18)" stroke-width="1"/><line x1="146.7" y1="0" x2="146.7" y2="-180" stroke="rgba(31,37,48,0.18)" stroke-width="1"/><line x1="171.1" y1="0" x2="171.1" y2="-180" stroke="rgba(31,37,48,0.18)" stroke-width="1"/><line x1="195.6" y1="0" x2="195.6" y2="-180" stroke="rgba(31,37,48,0.18)" stroke-width="1"/><line x1="220" y1="0" x2="220" y2="-180" stroke="rgba(31,37,48,0.18)" stroke-width="1"/><line x1="0" y1="-36" x2="220" y2="-36" stroke="rgba(31,37,48,0.18)" stroke-width="1"/><line x1="0" y1="-72" x2="220" y2="-72" stroke="rgba(31,37,48,0.18)" stroke-width="1"/><line x1="0" y1="-108" x2="220" y2="-108" stroke="rgba(31,37,48,0.18)" stroke-width="1"/><line x1="0" y1="-144" x2="220" y2="-144" stroke="rgba(31,37,48,0.18)" stroke-width="1"/><line x1="0" y1="-180" x2="220" y2="-180" stroke="rgba(31,37,48,0.18)" stroke-width="1"/><line x1="0" y1="0" x2="235" y2="0" stroke="#1d2733" stroke-width="2"/><polygon points="244,0 235,4.5 235,-4.5" fill="#1d2733"/><line x1="0" y1="0" x2="0" y2="-195" stroke="#1d2733" stroke-width="2"/><polygon points="0,-204 4.5,-195 -4.5,-195" fill="#1d2733"/><text x="48.9" y="20" font-size="17" text-anchor="middle" fill="#1d2733">20</text><text x="97.8" y="20" font-size="17" text-anchor="middle" fill="#1d2733">40</text><text x="146.7" y="20" font-size="17" text-anchor="middle" fill="#1d2733">60</text><text x="195.6" y="20" font-size="17" text-anchor="middle" fill="#1d2733">80</text><text x="-7" y="-30.5" font-size="17" text-anchor="end" fill="#1d2733">50</text><text x="-7" y="-66.5" font-size="17" text-anchor="end" fill="#1d2733">100</text><text x="-7" y="-102.5" font-size="17" text-anchor="end" fill="#1d2733">150</text><text x="-7" y="-138.5" font-size="17" text-anchor="end" fill="#1d2733">200</text><text x="-7" y="-174.5" font-size="17" text-anchor="end" fill="#1d2733">250</text><text x="-7" y="20" font-size="17" text-anchor="end" fill="#1d2733">0</text><text x="244" y="-10" font-size="17" text-anchor="end" fill="#1d2733"><tspan font-style="italic">x</tspan></text><text x="246" y="20" font-size="17" text-anchor="end" fill="#1d2733">st</text><text x="10" y="-200" font-size="17" text-anchor="start" fill="#1d2733"><tspan font-style="italic">y</tspan></text><text x="-9" y="-200" font-size="17" text-anchor="end" fill="#1d2733">min</text><circle cx="24.4" cy="-36" r="4.6" fill="#1f5fa8"/><circle cx="48.9" cy="-61.2" r="4.6" fill="#1f5fa8"/><circle cx="97.8" cy="-90" r="4.6" fill="#1f5fa8"/><circle cx="122.2" cy="-104.4" r="4.6" fill="#1f5fa8"/><circle cx="171.1" cy="-133.2" r="4.6" fill="#1f5fa8"/><circle cx="195.6" cy="-136.8" r="4.6" fill="#1f5fa8"/>
</svg>
:::

::: handskrift
typ: ma1a-trendlinje
variant: industri
:::

::: textlosning
**a)** Punkterna ligger nära en rät linje som lutar uppåt.

**Svar:** Stark positiv korrelation

**b)** Vi sätter in $x = 60$ i formeln:

$$
y = 2 \cdot 60 + 40
$$

$$
y = 120 + 40
$$

$$
y = 160
$$

**Svar:** Cirka 160 minuter

**c)** Mätvärdena går från 10 till 80 detaljer. 5 000 st ligger långt utanför, och där vet vi inte om punkterna följer samma linje.

**Svar:** Nej, 5 000 st ligger utanför mätvärdena
:::
:::

::: variant natur
**En lantbrukare vägde sex kvigkalvar. Diagrammet visar kalvens ålder, $x$ månader, och vikt, $y$ kg. Trendlinjen är $y = 25x + 40$.<br>a) Vilken sorts korrelation finns mellan åldern och vikten?<br>b) Uppskatta vikten på en kalv som är 4 månader.<br>c) Går det att lita på trendlinjen för en ko som är 60 månader? Förklara.**

::: figur
<svg viewBox="-41.5 -219 291.5 247" width="423" height="358" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, sans-serif" role="img" aria-label="Spridningsdiagram med sex punkter. Punkterna ligger nära en rät linje som lutar uppåt.">
<line x1="24.4" y1="0" x2="24.4" y2="-180" stroke="rgba(31,37,48,0.18)" stroke-width="1"/><line x1="48.9" y1="0" x2="48.9" y2="-180" stroke="rgba(31,37,48,0.18)" stroke-width="1"/><line x1="73.3" y1="0" x2="73.3" y2="-180" stroke="rgba(31,37,48,0.18)" stroke-width="1"/><line x1="97.8" y1="0" x2="97.8" y2="-180" stroke="rgba(31,37,48,0.18)" stroke-width="1"/><line x1="122.2" y1="0" x2="122.2" y2="-180" stroke="rgba(31,37,48,0.18)" stroke-width="1"/><line x1="146.7" y1="0" x2="146.7" y2="-180" stroke="rgba(31,37,48,0.18)" stroke-width="1"/><line x1="171.1" y1="0" x2="171.1" y2="-180" stroke="rgba(31,37,48,0.18)" stroke-width="1"/><line x1="195.6" y1="0" x2="195.6" y2="-180" stroke="rgba(31,37,48,0.18)" stroke-width="1"/><line x1="220" y1="0" x2="220" y2="-180" stroke="rgba(31,37,48,0.18)" stroke-width="1"/><line x1="0" y1="-36" x2="220" y2="-36" stroke="rgba(31,37,48,0.18)" stroke-width="1"/><line x1="0" y1="-72" x2="220" y2="-72" stroke="rgba(31,37,48,0.18)" stroke-width="1"/><line x1="0" y1="-108" x2="220" y2="-108" stroke="rgba(31,37,48,0.18)" stroke-width="1"/><line x1="0" y1="-144" x2="220" y2="-144" stroke="rgba(31,37,48,0.18)" stroke-width="1"/><line x1="0" y1="-180" x2="220" y2="-180" stroke="rgba(31,37,48,0.18)" stroke-width="1"/><line x1="0" y1="0" x2="235" y2="0" stroke="#1d2733" stroke-width="2"/><polygon points="244,0 235,4.5 235,-4.5" fill="#1d2733"/><line x1="0" y1="0" x2="0" y2="-195" stroke="#1d2733" stroke-width="2"/><polygon points="0,-204 4.5,-195 -4.5,-195" fill="#1d2733"/><text x="24.4" y="20" font-size="17" text-anchor="middle" fill="#1d2733">1</text><text x="48.9" y="20" font-size="17" text-anchor="middle" fill="#1d2733">2</text><text x="73.3" y="20" font-size="17" text-anchor="middle" fill="#1d2733">3</text><text x="97.8" y="20" font-size="17" text-anchor="middle" fill="#1d2733">4</text><text x="122.2" y="20" font-size="17" text-anchor="middle" fill="#1d2733">5</text><text x="146.7" y="20" font-size="17" text-anchor="middle" fill="#1d2733">6</text><text x="171.1" y="20" font-size="17" text-anchor="middle" fill="#1d2733">7</text><text x="195.6" y="20" font-size="17" text-anchor="middle" fill="#1d2733">8</text><text x="-7" y="-30.5" font-size="17" text-anchor="end" fill="#1d2733">50</text><text x="-7" y="-66.5" font-size="17" text-anchor="end" fill="#1d2733">100</text><text x="-7" y="-102.5" font-size="17" text-anchor="end" fill="#1d2733">150</text><text x="-7" y="-138.5" font-size="17" text-anchor="end" fill="#1d2733">200</text><text x="-7" y="-174.5" font-size="17" text-anchor="end" fill="#1d2733">250</text><text x="-7" y="20" font-size="17" text-anchor="end" fill="#1d2733">0</text><text x="244" y="-10" font-size="17" text-anchor="end" fill="#1d2733"><tspan font-style="italic">x</tspan></text><text x="246" y="20" font-size="17" text-anchor="end" fill="#1d2733">mån</text><text x="10" y="-200" font-size="17" text-anchor="start" fill="#1d2733"><tspan font-style="italic">y</tspan></text><text x="-9" y="-200" font-size="17" text-anchor="end" fill="#1d2733">kg</text><circle cx="24.4" cy="-43.2" r="4.6" fill="#1f5fa8"/><circle cx="48.9" cy="-61.2" r="4.6" fill="#1f5fa8"/><circle cx="73.3" cy="-86.4" r="4.6" fill="#1f5fa8"/><circle cx="122.2" cy="-126" r="4.6" fill="#1f5fa8"/><circle cx="146.7" cy="-140.4" r="4.6" fill="#1f5fa8"/><circle cx="195.6" cy="-165.6" r="4.6" fill="#1f5fa8"/>
</svg>
:::

::: handskrift
typ: ma1a-trendlinje
variant: natur
:::

::: textlosning
**a)** Punkterna ligger nära en rät linje som lutar uppåt.

**Svar:** Stark positiv korrelation

**b)** Vi sätter in $x = 4$ i formeln:

$$
y = 25 \cdot 4 + 40
$$

$$
y = 100 + 40
$$

$$
y = 140
$$

**Svar:** Cirka 140 kg

**c)** Mätvärdena går från 1 till 8 månader. 60 månader ligger långt utanför, och där vet vi inte om punkterna följer samma linje.

**Svar:** Nej, 60 månader ligger utanför mätvärdena
:::
:::

::: variant restaurang
**En restaurang antecknade hur mycket soppa som såldes under sex dagar. Diagrammet visar temperaturen ute, $x$ °C, och antalet portioner soppa, $y$ st. Trendlinjen är $y = 70 - 2x$.<br>a) Vilken sorts korrelation finns mellan temperaturen och antalet portioner?<br>b) Uppskatta hur många portioner som säljs när det är 10 °C.<br>c) Går det att lita på trendlinjen för en dag när det är 40 °C? Förklara.**

::: figur
<svg viewBox="-32.3 -219 282.3 247" width="409" height="358" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, sans-serif" role="img" aria-label="Spridningsdiagram med sex punkter. Punkterna ligger nära en rät linje som lutar nedåt.">
<line x1="22" y1="0" x2="22" y2="-180" stroke="rgba(31,37,48,0.18)" stroke-width="1"/><line x1="44" y1="0" x2="44" y2="-180" stroke="rgba(31,37,48,0.18)" stroke-width="1"/><line x1="66" y1="0" x2="66" y2="-180" stroke="rgba(31,37,48,0.18)" stroke-width="1"/><line x1="88" y1="0" x2="88" y2="-180" stroke="rgba(31,37,48,0.18)" stroke-width="1"/><line x1="110" y1="0" x2="110" y2="-180" stroke="rgba(31,37,48,0.18)" stroke-width="1"/><line x1="132" y1="0" x2="132" y2="-180" stroke="rgba(31,37,48,0.18)" stroke-width="1"/><line x1="154" y1="0" x2="154" y2="-180" stroke="rgba(31,37,48,0.18)" stroke-width="1"/><line x1="176" y1="0" x2="176" y2="-180" stroke="rgba(31,37,48,0.18)" stroke-width="1"/><line x1="198" y1="0" x2="198" y2="-180" stroke="rgba(31,37,48,0.18)" stroke-width="1"/><line x1="220" y1="0" x2="220" y2="-180" stroke="rgba(31,37,48,0.18)" stroke-width="1"/><line x1="0" y1="-25.7" x2="220" y2="-25.7" stroke="rgba(31,37,48,0.18)" stroke-width="1"/><line x1="0" y1="-51.4" x2="220" y2="-51.4" stroke="rgba(31,37,48,0.18)" stroke-width="1"/><line x1="0" y1="-77.1" x2="220" y2="-77.1" stroke="rgba(31,37,48,0.18)" stroke-width="1"/><line x1="0" y1="-102.9" x2="220" y2="-102.9" stroke="rgba(31,37,48,0.18)" stroke-width="1"/><line x1="0" y1="-128.6" x2="220" y2="-128.6" stroke="rgba(31,37,48,0.18)" stroke-width="1"/><line x1="0" y1="-154.3" x2="220" y2="-154.3" stroke="rgba(31,37,48,0.18)" stroke-width="1"/><line x1="0" y1="-180" x2="220" y2="-180" stroke="rgba(31,37,48,0.18)" stroke-width="1"/><line x1="0" y1="0" x2="235" y2="0" stroke="#1d2733" stroke-width="2"/><polygon points="244,0 235,4.5 235,-4.5" fill="#1d2733"/><line x1="0" y1="0" x2="0" y2="-195" stroke="#1d2733" stroke-width="2"/><polygon points="0,-204 4.5,-195 -4.5,-195" fill="#1d2733"/><text x="44" y="20" font-size="17" text-anchor="middle" fill="#1d2733">4</text><text x="88" y="20" font-size="17" text-anchor="middle" fill="#1d2733">8</text><text x="132" y="20" font-size="17" text-anchor="middle" fill="#1d2733">12</text><text x="176" y="20" font-size="17" text-anchor="middle" fill="#1d2733">16</text><text x="-7" y="-20.2" font-size="17" text-anchor="end" fill="#1d2733">10</text><text x="-7" y="-45.9" font-size="17" text-anchor="end" fill="#1d2733">20</text><text x="-7" y="-71.6" font-size="17" text-anchor="end" fill="#1d2733">30</text><text x="-7" y="-97.4" font-size="17" text-anchor="end" fill="#1d2733">40</text><text x="-7" y="-123.1" font-size="17" text-anchor="end" fill="#1d2733">50</text><text x="-7" y="-148.8" font-size="17" text-anchor="end" fill="#1d2733">60</text><text x="-7" y="-174.5" font-size="17" text-anchor="end" fill="#1d2733">70</text><text x="-7" y="20" font-size="17" text-anchor="end" fill="#1d2733">0</text><text x="244" y="-10" font-size="17" text-anchor="end" fill="#1d2733"><tspan font-style="italic">x</tspan></text><text x="246" y="20" font-size="17" text-anchor="end" fill="#1d2733">°C</text><text x="10" y="-200" font-size="17" text-anchor="start" fill="#1d2733"><tspan font-style="italic">y</tspan></text><text x="-9" y="-200" font-size="17" text-anchor="end" fill="#1d2733">st</text><circle cx="22" cy="-159.4" r="4.6" fill="#1f5fa8"/><circle cx="44" cy="-164.6" r="4.6" fill="#1f5fa8"/><circle cx="88" cy="-149.1" r="4.6" fill="#1f5fa8"/><circle cx="132" cy="-113.1" r="4.6" fill="#1f5fa8"/><circle cx="165" cy="-108" r="4.6" fill="#1f5fa8"/><circle cx="209" cy="-77.1" r="4.6" fill="#1f5fa8"/>
</svg>
:::

::: handskrift
typ: ma1a-trendlinje
variant: restaurang
:::

::: textlosning
**a)** Punkterna ligger nära en rät linje som lutar nedåt.

**Svar:** Stark negativ korrelation

**b)** Vi sätter in $x = 10$ i formeln:

$$
y = 70 - 2 \cdot 10
$$

$$
y = 70 - 20
$$

$$
y = 50
$$

**Svar:** Cirka 50 portioner

**c)** Mätvärdena går från 2 °C till 19 °C. 40 °C ligger långt utanför, och där vet vi inte om punkterna följer samma linje.

**Svar:** Nej, 40 °C ligger utanför mätvärdena
:::
:::

::: variant vvs
**En villa värms med fjärrvärme. Diagrammet visar för sex dygn temperaturen ute, $x$ °C, och hur mycket värme huset använde, $y$ kWh. Trendlinjen är $y = 90 - 5x$.<br>a) Vilken sorts korrelation finns mellan temperaturen och värmen?<br>b) Uppskatta hur mycket värme huset använder ett dygn när det är 6 °C.<br>c) Går det att lita på trendlinjen för ett dygn när det är 25 °C? Förklara.**

::: figur
<svg viewBox="-49.3 -219 299.3 247" width="434" height="358" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, sans-serif" role="img" aria-label="Spridningsdiagram med sex punkter. Punkterna ligger nära en rät linje som lutar nedåt.">
<line x1="31.4" y1="0" x2="31.4" y2="-180" stroke="rgba(31,37,48,0.18)" stroke-width="1"/><line x1="62.9" y1="0" x2="62.9" y2="-180" stroke="rgba(31,37,48,0.18)" stroke-width="1"/><line x1="94.3" y1="0" x2="94.3" y2="-180" stroke="rgba(31,37,48,0.18)" stroke-width="1"/><line x1="125.7" y1="0" x2="125.7" y2="-180" stroke="rgba(31,37,48,0.18)" stroke-width="1"/><line x1="157.1" y1="0" x2="157.1" y2="-180" stroke="rgba(31,37,48,0.18)" stroke-width="1"/><line x1="188.6" y1="0" x2="188.6" y2="-180" stroke="rgba(31,37,48,0.18)" stroke-width="1"/><line x1="220" y1="0" x2="220" y2="-180" stroke="rgba(31,37,48,0.18)" stroke-width="1"/><line x1="0" y1="-36" x2="220" y2="-36" stroke="rgba(31,37,48,0.18)" stroke-width="1"/><line x1="0" y1="-72" x2="220" y2="-72" stroke="rgba(31,37,48,0.18)" stroke-width="1"/><line x1="0" y1="-108" x2="220" y2="-108" stroke="rgba(31,37,48,0.18)" stroke-width="1"/><line x1="0" y1="-144" x2="220" y2="-144" stroke="rgba(31,37,48,0.18)" stroke-width="1"/><line x1="0" y1="-180" x2="220" y2="-180" stroke="rgba(31,37,48,0.18)" stroke-width="1"/><line x1="0" y1="0" x2="235" y2="0" stroke="#1d2733" stroke-width="2"/><polygon points="244,0 235,4.5 235,-4.5" fill="#1d2733"/><line x1="0" y1="0" x2="0" y2="-195" stroke="#1d2733" stroke-width="2"/><polygon points="0,-204 4.5,-195 -4.5,-195" fill="#1d2733"/><text x="31.4" y="20" font-size="17" text-anchor="middle" fill="#1d2733">2</text><text x="62.9" y="20" font-size="17" text-anchor="middle" fill="#1d2733">4</text><text x="94.3" y="20" font-size="17" text-anchor="middle" fill="#1d2733">6</text><text x="125.7" y="20" font-size="17" text-anchor="middle" fill="#1d2733">8</text><text x="157.1" y="20" font-size="17" text-anchor="middle" fill="#1d2733">10</text><text x="188.6" y="20" font-size="17" text-anchor="middle" fill="#1d2733">12</text><text x="-7" y="-30.5" font-size="17" text-anchor="end" fill="#1d2733">20</text><text x="-7" y="-66.5" font-size="17" text-anchor="end" fill="#1d2733">40</text><text x="-7" y="-102.5" font-size="17" text-anchor="end" fill="#1d2733">60</text><text x="-7" y="-138.5" font-size="17" text-anchor="end" fill="#1d2733">80</text><text x="-7" y="-174.5" font-size="17" text-anchor="end" fill="#1d2733">100</text><text x="-7" y="20" font-size="17" text-anchor="end" fill="#1d2733">0</text><text x="244" y="-10" font-size="17" text-anchor="end" fill="#1d2733"><tspan font-style="italic">x</tspan></text><text x="246" y="20" font-size="17" text-anchor="end" fill="#1d2733">°C</text><text x="10" y="-200" font-size="17" text-anchor="start" fill="#1d2733"><tspan font-style="italic">y</tspan></text><text x="-9" y="-200" font-size="17" text-anchor="end" fill="#1d2733">kWh</text><circle cx="15.7" cy="-149.4" r="4.6" fill="#1f5fa8"/><circle cx="47.1" cy="-138.6" r="4.6" fill="#1f5fa8"/><circle cx="62.9" cy="-122.4" r="4.6" fill="#1f5fa8"/><circle cx="125.7" cy="-97.2" r="4.6" fill="#1f5fa8"/><circle cx="157.1" cy="-75.6" r="4.6" fill="#1f5fa8"/><circle cx="188.6" cy="-46.8" r="4.6" fill="#1f5fa8"/>
</svg>
:::

::: handskrift
typ: ma1a-trendlinje
variant: vvs
:::

::: textlosning
**a)** Punkterna ligger nära en rät linje som lutar nedåt.

**Svar:** Stark negativ korrelation

**b)** Vi sätter in $x = 6$ i formeln:

$$
y = 90 - 5 \cdot 6
$$

$$
y = 90 - 30
$$

$$
y = 60
$$

**Svar:** Cirka 60 kWh

**c)** Mätvärdena går från 1 °C till 12 °C. 25 °C ligger långt utanför, och där vet vi inte om punkterna följer samma linje.

**Svar:** Nej, 25 °C ligger utanför mätvärdena
:::
:::

::: variant vard
**En fysioterapeut följde en patient som opererat höften. Diagrammet visar antalet dagar efter operationen, $x$ dagar, och hur långt patienten gick, $y$ m. Trendlinjen är $y = 50x + 20$.<br>a) Vilken sorts korrelation finns mellan antalet dagar och sträckan?<br>b) Uppskatta hur långt patienten gick dag 4.<br>c) Går det att lita på trendlinjen för dag 200? Förklara.**

::: figur
<svg viewBox="-41.5 -219 291.5 247" width="423" height="358" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, sans-serif" role="img" aria-label="Spridningsdiagram med sex punkter. Punkterna ligger nära en rät linje som lutar uppåt.">
<line x1="27.5" y1="0" x2="27.5" y2="-180" stroke="rgba(31,37,48,0.18)" stroke-width="1"/><line x1="55" y1="0" x2="55" y2="-180" stroke="rgba(31,37,48,0.18)" stroke-width="1"/><line x1="82.5" y1="0" x2="82.5" y2="-180" stroke="rgba(31,37,48,0.18)" stroke-width="1"/><line x1="110" y1="0" x2="110" y2="-180" stroke="rgba(31,37,48,0.18)" stroke-width="1"/><line x1="137.5" y1="0" x2="137.5" y2="-180" stroke="rgba(31,37,48,0.18)" stroke-width="1"/><line x1="165" y1="0" x2="165" y2="-180" stroke="rgba(31,37,48,0.18)" stroke-width="1"/><line x1="192.5" y1="0" x2="192.5" y2="-180" stroke="rgba(31,37,48,0.18)" stroke-width="1"/><line x1="220" y1="0" x2="220" y2="-180" stroke="rgba(31,37,48,0.18)" stroke-width="1"/><line x1="0" y1="-45" x2="220" y2="-45" stroke="rgba(31,37,48,0.18)" stroke-width="1"/><line x1="0" y1="-90" x2="220" y2="-90" stroke="rgba(31,37,48,0.18)" stroke-width="1"/><line x1="0" y1="-135" x2="220" y2="-135" stroke="rgba(31,37,48,0.18)" stroke-width="1"/><line x1="0" y1="-180" x2="220" y2="-180" stroke="rgba(31,37,48,0.18)" stroke-width="1"/><line x1="0" y1="0" x2="235" y2="0" stroke="#1d2733" stroke-width="2"/><polygon points="244,0 235,4.5 235,-4.5" fill="#1d2733"/><line x1="0" y1="0" x2="0" y2="-195" stroke="#1d2733" stroke-width="2"/><polygon points="0,-204 4.5,-195 -4.5,-195" fill="#1d2733"/><text x="27.5" y="20" font-size="17" text-anchor="middle" fill="#1d2733">1</text><text x="55" y="20" font-size="17" text-anchor="middle" fill="#1d2733">2</text><text x="82.5" y="20" font-size="17" text-anchor="middle" fill="#1d2733">3</text><text x="110" y="20" font-size="17" text-anchor="middle" fill="#1d2733">4</text><text x="137.5" y="20" font-size="17" text-anchor="middle" fill="#1d2733">5</text><text x="165" y="20" font-size="17" text-anchor="middle" fill="#1d2733">6</text><text x="-7" y="-39.5" font-size="17" text-anchor="end" fill="#1d2733">100</text><text x="-7" y="-84.5" font-size="17" text-anchor="end" fill="#1d2733">200</text><text x="-7" y="-129.5" font-size="17" text-anchor="end" fill="#1d2733">300</text><text x="-7" y="-174.5" font-size="17" text-anchor="end" fill="#1d2733">400</text><text x="-7" y="20" font-size="17" text-anchor="end" fill="#1d2733">0</text><text x="244" y="-10" font-size="17" text-anchor="end" fill="#1d2733"><tspan font-style="italic">x</tspan></text><text x="246" y="20" font-size="17" text-anchor="end" fill="#1d2733">dagar</text><text x="10" y="-200" font-size="17" text-anchor="start" fill="#1d2733"><tspan font-style="italic">y</tspan></text><text x="-9" y="-200" font-size="17" text-anchor="end" fill="#1d2733">m</text><circle cx="27.5" cy="-22.5" r="4.6" fill="#1f5fa8"/><circle cx="55" cy="-58.5" r="4.6" fill="#1f5fa8"/><circle cx="82.5" cy="-81" r="4.6" fill="#1f5fa8"/><circle cx="137.5" cy="-126" r="4.6" fill="#1f5fa8"/><circle cx="165" cy="-148.5" r="4.6" fill="#1f5fa8"/><circle cx="192.5" cy="-157.5" r="4.6" fill="#1f5fa8"/>
</svg>
:::

::: handskrift
typ: ma1a-trendlinje
variant: vard
:::

::: textlosning
**a)** Punkterna ligger nära en rät linje som lutar uppåt.

**Svar:** Stark positiv korrelation

**b)** Vi sätter in $x = 4$ i formeln:

$$
y = 50 \cdot 4 + 20
$$

$$
y = 200 + 20
$$

$$
y = 220
$$

**Svar:** Cirka 220 m

**c)** Mätvärdena går från dag 1 till dag 7. Dag 200 ligger långt utanför, och där vet vi inte om punkterna följer samma linje.

**Svar:** Nej, dag 200 ligger utanför mätvärdena
:::
:::
:::

## Korrelation och orsak

En äldre bil är mer sliten, och därför är den billigare. Här är åldern en orsak till
priset. Det kallas **kausalitet** eller **orsakssamband**.

Men en korrelation visar inte att det finns ett orsakssamband. Månader när det säljs mycket
glass sker det också många drunkningsolyckor. Det är inte glassen som är farlig. När det är
varmt köper fler glass, och då är det också fler som badar.

::: figur
<svg viewBox="-4 -4 304 238" width="440" height="344" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, sans-serif" role="img" aria-label="Pilar visar vad som påverkar vad. Varmt väder gör att mer glass säljs. Varmt väder gör också att fler badar, och då sker fler drunkningsolyckor. Mellan glassen och olyckorna finns ingen pil, för glassen är ingen orsak.">
<rect x="88" y="0" width="124" height="44" rx="8" fill="#fbe6b8" stroke="#1d2733" stroke-width="1.5"/><text x="150" y="27.5" font-size="15" text-anchor="middle" fill="#1d2733">Varmt väder</text><line x1="263" y1="22" x2="269" y2="22" stroke="#d9961a" stroke-width="2.2"/><line x1="258.6" y1="32.6" x2="262.8" y2="36.8" stroke="#d9961a" stroke-width="2.2"/><line x1="248" y1="37" x2="248" y2="43" stroke="#d9961a" stroke-width="2.2"/><line x1="237.4" y1="32.6" x2="233.2" y2="36.8" stroke="#d9961a" stroke-width="2.2"/><line x1="233" y1="22" x2="227" y2="22" stroke="#d9961a" stroke-width="2.2"/><line x1="237.4" y1="11.4" x2="233.2" y2="7.2" stroke="#d9961a" stroke-width="2.2"/><line x1="248" y1="7" x2="248" y2="1" stroke="#d9961a" stroke-width="2.2"/><line x1="258.6" y1="11.4" x2="262.8" y2="7.2" stroke="#d9961a" stroke-width="2.2"/><circle cx="248" cy="22" r="10.5" fill="#f0b429"/><rect x="0" y="88" width="124" height="44" rx="8" fill="#f8dfe3" stroke="#1d2733" stroke-width="1.5"/><text x="62" y="106" font-size="15" text-anchor="middle" fill="#1d2733">Mer glass</text><text x="62" y="124" font-size="15" text-anchor="middle" fill="#1d2733">säljs</text><rect x="172" y="88" width="124" height="44" rx="8" fill="#d8e8f5" stroke="#1d2733" stroke-width="1.5"/><text x="234" y="115.5" font-size="15" text-anchor="middle" fill="#1d2733">Fler badar</text><rect x="172" y="176" width="124" height="44" rx="8" fill="#d8e8f5" stroke="#1d2733" stroke-width="1.5"/><text x="234" y="194" font-size="15" text-anchor="middle" fill="#1d2733">Fler drunk-</text><text x="234" y="212" font-size="15" text-anchor="middle" fill="#1d2733">ningsolyckor</text><line x1="120" y1="46" x2="88.2" y2="79.5" stroke="#1d2733" stroke-width="2"/><polygon points="82,86 84.9,76.4 91.5,82.6" fill="#1d2733"/><line x1="180" y1="46" x2="210" y2="79.3" stroke="#1d2733" stroke-width="2"/><polygon points="216,86 206.6,82.3 213.3,76.3" fill="#1d2733"/><line x1="234" y1="134" x2="234" y2="165" stroke="#1d2733" stroke-width="2"/><polygon points="234,174 229.5,165 238.5,165" fill="#1d2733"/><line x1="62" y1="134" x2="62" y2="198" stroke="#b3372b" stroke-width="2" stroke-dasharray="6 4"/><line x1="62" y1="198" x2="168" y2="198" stroke="#b3372b" stroke-width="2" stroke-dasharray="6 4"/><line x1="103" y1="190" x2="119" y2="206" stroke="#b3372b" stroke-width="2.6"/><line x1="119" y1="190" x2="103" y2="206" stroke="#b3372b" stroke-width="2.6"/><text x="84" y="226" font-size="15" text-anchor="middle" fill="#b3372b">ingen orsak</text>
</svg>
:::

Värmen påverkar alltså båda. Då är sambandet mellan glassen och olyckorna ett **skensamband**.

::: formel "Vad kan en korrelation bero på?"
- **Orsakssamband**: den ena saken orsakar den andra.
- **Orsaken går åt andra hållet**: det är den andra saken som orsakar den första.
- **Skensamband**: något tredje påverkar båda.
- **Slumpen**: det ser ut som ett samband, ofta för att mätvärdena är få.
:::

::: exempel "Exempel 3 — Vad är orsaken? (Avancerad)"
hjälpmedel: utan
**Det finns en positiv korrelation i alla tre fallen. Vilken är den troligaste förklaringen?<br>a) Ju längre du kör en bil, desto mer bränsle går det åt.<br>b) Ju fler brandmän som skickas till en brand, desto större blir skadorna.<br>c) Vägar med fartkameror har haft fler olyckor än andra vägar.**

::: handskrift
typ: ma1a-orsak
:::

::: textlosning
**a)** Motorn förbrukar bränsle hela tiden som bilen kör. Den längre sträckan är orsaken.

**Svar:** Ett orsakssamband

**b)** Brandmännen orsakar inte skadorna. En stor brand ger stora skador, och till en stor brand skickas många brandmän. Brandens storlek påverkar båda.

**Svar:** Ett skensamband

**c)** Kamerorna sätts upp på vägar där risken för olyckor är hög. Det är alltså olyckorna som är orsak till kamerorna, inte tvärtom.

**Svar:** Orsaken går åt andra hållet
:::
:::

::: sammanfattning "Sammanfattning"
::: sampunkt "Spridningsdiagram"
- Varje punkt är två mätvärden som hör ihop.
- **Korrelation**: punkterna följer en rät linje.
- Följer de ingen linje finns ingen korrelation.
:::

::: sampunkt "Beskriv korrelationen"
- **Positiv**: linjen lutar uppåt.
- **Negativ**: linjen lutar nedåt.
- **Stark**: punkterna ligger nära linjen.
- **Svag**: punkterna är spridda kring linjen.
:::

::: sampunkt "Trendlinje"
- Den räta linje som passar bäst till punkterna.
- Uppskatta: sätt in $x$ i formeln och svara med ”cirka”.
- Gäller bara där det finns mätvärden.
:::

::: sampunkt "Samband och orsak"
- **Kausalitet**: den ena saken orsakar den andra.
- En korrelation visar inte att det finns en orsak.
- **Skensamband**: något tredje påverkar båda.
- Orsaken kan också gå åt andra hållet.
:::
:::
