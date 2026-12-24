---
id: ma1a-8.S
title: Sammanfattning
course: Matematik nivå 1a
chapter: Sannolikhet och statistik
chapterNumber: 8
section: '8.S'
---

# Sammanfattning: Sannolikhet och statistik

Kapitlet började med sannolikhet: hur troligt något är. Du har räknat med lika troliga
utfall, uppskattat sannolikheter ur erfarenhet, ritat träddiagram och jämfört risker.
Sedan handlade det om statistik. Du har läst av och granskat diagram, räknat ut hur säker
en undersökning är och skilt på samband och orsak.

## Begrepp att kunna

**Sannolikhet**

- **utfall**: ett möjligt resultat. Alla möjliga utfall tillsammans är **utfallsrummet**.
- **händelse**: det man frågar efter, till exempel ett jämnt tal.
- **gynnsamma utfall**: de utfall som passar in på händelsen.
- **sannolikhet**: ett tal från 0 (omöjligt) till 1 (säkert).
- **oberoende händelser**: den ena påverkar inte den andra. Annars är de **beroende**.
- **komplementhändelse**: att händelsen inte händer.
- **risk**: sannolikheten att något dåligt händer.

**Tabeller och lägesmått**

- **frekvens**: antalet gånger ett svar finns. **Relativ frekvens** är andelen.
- **medelvärde**: summan av värdena delat med antalet värden.
- **median**: det mittersta värdet i storleksordning.
- **typvärde**: det värde som finns flest gånger.

**Undersökningar**

- **population**: hela gruppen man vill veta något om.
- **stickprov**: den del av populationen som man undersöker.
- **urvalsfel**: stickprovet liknar inte populationen.
- **mätfel**: svaret eller mätvärdet blir fel, till exempel av en **ledande fråga**.
- **bortfall**: de som inte svarar.
- **felmarginal**: hur osäkert resultatet är på grund av slumpen.

**Samband**

- **korrelation**: punkterna i ett **spridningsdiagram** följer en rät linje.
- **trendlinje**: den räta linje som passar bäst till punkterna.
- **kausalitet**: den ena saken orsakar den andra.
- **skensamband**: något tredje påverkar båda.

## Regler och metoder

::: formel "Sannolikhet"
**När alla utfall är lika troliga** delar man antalet gynnsamma utfall med antalet möjliga
utfall. Jämnt tal med en tärning:

$$
P(\text{jämnt tal}) = \dfrac{3}{6} = 0{,}5 = 50\ \%
$$

**Ur erfarenhet** räknar man ut andelen gånger det hände. Ett häftstift hamnade med
spetsen uppåt 60 gånger av 100. Sannolikheten är cirka $\dfrac{60}{100} = 0{,}6$.

**Hur många gånger kan man vänta sig?** Multiplicera med antalet nya försök. På 40 kast blir
det cirka $0{,}6 \cdot 40 = 24$ gånger.
:::

::: formel "Räkna i ett träddiagram"
Lova träffar korgen med sannolikheten 0,6 och missar med 0,4. Hon kastar två bollar.

- **Grenarna från samma punkt** är tillsammans 1: $0{,}6 + 0{,}4 = 1$
- **Längs en väg** multiplicerar man. Två träffar: $0{,}6 \cdot 0{,}6 = 0{,}36$
- **Flera vägar** som passar adderar man. En träff och en miss:
  $0{,}24 + 0{,}24 = 0{,}48$

**Lägger man inte tillbaka** ändras talen i andra steget. Av 3 röda och 4 gula karameller är
sannolikheten för röd först $\dfrac{3}{7}$. Har man tagit en röd är den sedan $\dfrac{2}{6}$.
:::

::: formel "Komplementhändelse"
Dra bort sannolikheten från 1. Är sannolikheten för regn 0,35 är

$$
P(\text{inte regn}) = 1 - 0{,}35 = 0{,}65
$$

**Minst en** räknar man ut som 1 minus sannolikheten för ingen. Minst en sexa på två
tärningar:

$$
P(\text{minst en sexa}) = 1 - \dfrac{5}{6} \cdot \dfrac{5}{6} = 1 - \dfrac{25}{36} = \dfrac{11}{36}
$$
:::

::: formel "Spel och risk"
**Spel:** 200 lotter säljs för 20 kr styck, alltså för 4 000 kr. Vinsterna är värda 3 000 kr.

- Andelen som går tillbaka är $\dfrac{3\,000}{4\,000} = 75\ \%$.
- Per lott får man i genomsnitt tillbaka $\dfrac{3\,000}{200} = 15$ kr. Man förlorar
  $20 - 15 = 5$ kr.

**Risk:** räkna ut andelen i varje grupp och dela den större med den mindre. Är riskerna 4 %
och 1 % är den större risken $\dfrac{4}{1} = 4$ gånger så stor.
:::

::: formel "Tabeller och diagram"
- **Relativ frekvens:** dela frekvensen med det totala antalet. 18 av 40 personer är
  $\dfrac{18}{40} = 0{,}45 = 45\ \%$.
- **Stapeldiagram** jämför grupper.
- **Linjediagram** visar hur något ändras med tiden.
- **Cirkeldiagram** visar delar av något helt. En sektor med vinkeln $108^\circ$ är
  $\dfrac{108}{360} = 0{,}3 = 30\ \%$.
:::

::: formel "Lägesmått"
För värdena 2, 3, 3, 5 och 7 är

- summan 20 och medelvärdet $\dfrac{20}{5} = 4$
- medianen 3, det mittersta värdet
- typvärdet 3, som finns två gånger.

**Två värden i mitten:** medianen är medelvärdet av dem.

**Ett värde saknas:** summan är medelvärdet gånger antalet. Fyra värden med medelvärdet 7 har
summan $7 \cdot 4 = 28$. Dra bort de värden du känner till.

**Ett värde avviker:** 22, 24, 25, 27 och 57 har medelvärdet 31 och medianen 25. Medianen
beskriver ett vanligt värde bäst.
:::

::: formel "Granska ett diagram"
- Börjar *y*-axeln på 0? Annars ser små skillnader stora ut.
- Är bilder ritade både bredare och högre? Då ser ökningen för stor ut.
- Är det antal eller andel? Räkna till exempel per 1 000 invånare. 100 cykelstölder i en
  kommun med 50 000 invånare är $\dfrac{100}{50} = 2$ per 1 000 invånare.
:::

::: formel "Felmarginal"
$$
f = 1{,}96 \cdot \sqrt{\dfrac{p(100 - p)}{n}}
$$

$f$ = felmarginal i procentenheter<br>$p$ = andel i procent<br>$n$ = antal i stickprovet

45 % av 1 000 slumpvis utvalda personer svarar ja. Då är

$$
f = 1{,}96 \cdot \sqrt{\dfrac{45 \cdot 55}{1\,000}} \approx 3{,}1
$$

- **Konfidensintervallet** går från $45 - 3{,}1 = 41{,}9$ till $45 + 3{,}1 = 48{,}1$. Med
  95 % säkerhet ligger andelen i hela populationen mellan 41,9 % och 48,1 %.
- **Fyra gånger så många svar** ger hälften så stor felmarginal.
- **En ändring är statistiskt säkerställd** när den är större än felmarginalen. Från 32 %
  till 36 % är det 4 procentenheter. Är felmarginalen 2,9 är ökningen säkerställd.
:::

::: formel "Korrelation och orsak"
- **Positiv** korrelation: punkterna lutar uppåt. **Negativ**: de lutar nedåt.
- **Stark** korrelation: punkterna ligger nära linjen. **Svag**: de är spridda kring linjen.
- **Uppskatta med trendlinjen:** sätt in $x$ i formeln. För en bil som är 5 år ger
  $y = 240 - 20x$ värdet $240 - 20 \cdot 5 = 140$, alltså cirka 140 tusen kronor. Linjen
  gäller bara där det finns mätvärden.

**En korrelation visar inte vad som är orsaken.** Barn med större skor läser bättre, men det
beror inte på skorna. Äldre barn har större fötter, och de har också hunnit öva mer på att
läsa. Åldern påverkar båda, så det är ett skensamband.
:::

## Lätt att göra fel

- **Addera längs en väg** i träddiagrammet. Längs en väg multiplicerar man.
- **Glömma en väg:** en träff och en miss kan ske på två sätt.
- **Räkna med samma tal i andra steget** när man inte lägger tillbaka.
- **Glömma storleksordningen:** sortera värdena innan du letar upp medianen.
- **Jämföra antal** när grupperna är olika stora. Jämför andelar.
- **Blanda ihop procent och procentenheter:** från 32 % till 36 % är det 4 procentenheter.
- **Tro att felmarginalen räknar med allt:** urvalsfel, mätfel och bortfall syns inte i den.

## Figurer värda att minnas

Ett träddiagram för Lovas två bollar:

::: figur
<svg viewBox="-4 -131 262 234" width="380" height="339" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, sans-serif" role="img" aria-label="Ett träddiagram för två bollar. I varje steg är sannolikheten 0,6 för träff och 0,4 för miss. Vid vägarnas slut står 0,36, 0,24, 0,24 och 0,16. Vägen träff och träff är röd.">
<line x1="0" y1="0" x2="67.7" y2="-62" stroke="#c2410c" stroke-width="2.6" stroke-linecap="butt"/>
<text x="23.7" y="-36.6" font-size="15" text-anchor="middle" fill="#c2410c" font-weight="600">0,6</text>
<text x="73.7" y="-56.8" font-size="15" text-anchor="start" fill="#1d2733">träff</text>
<line x1="0" y1="0" x2="67.7" y2="62" stroke="#2b3a4a" stroke-width="1.6" stroke-linecap="butt"/>
<text x="23.7" y="47.4" font-size="15" text-anchor="middle" fill="#1d2733">0,4</text>
<text x="73.7" y="67.2" font-size="15" text-anchor="start" fill="#1d2733">miss</text>
<line x1="108" y1="-62" x2="177.6" y2="-93" stroke="#c2410c" stroke-width="2.6" stroke-linecap="butt"/>
<text x="137.3" y="-84.4" font-size="15" text-anchor="middle" fill="#c2410c" font-weight="600">0,6</text>
<text x="183.6" y="-87.8" font-size="15" text-anchor="start" fill="#1d2733">träff</text>
<line x1="108" y1="-62" x2="177.6" y2="-31" stroke="#2b3a4a" stroke-width="1.6" stroke-linecap="butt"/>
<text x="137.3" y="-28.8" font-size="15" text-anchor="middle" fill="#1d2733">0,4</text>
<text x="183.6" y="-25.8" font-size="15" text-anchor="start" fill="#1d2733">miss</text>
<line x1="109.9" y1="62" x2="177.6" y2="31" stroke="#2b3a4a" stroke-width="1.6" stroke-linecap="butt"/>
<text x="138.1" y="39.6" font-size="15" text-anchor="middle" fill="#1d2733">0,6</text>
<text x="183.6" y="36.2" font-size="15" text-anchor="start" fill="#1d2733">träff</text>
<line x1="109.9" y1="62" x2="177.6" y2="93" stroke="#2b3a4a" stroke-width="1.6" stroke-linecap="butt"/>
<text x="138.1" y="95.2" font-size="15" text-anchor="middle" fill="#1d2733">0,4</text>
<text x="183.6" y="98.2" font-size="15" text-anchor="start" fill="#1d2733">miss</text>
<text x="224.8" y="-87.8" font-size="15" text-anchor="start" fill="#c2410c" font-weight="600">0,36</text>
<text x="224.8" y="-25.8" font-size="15" text-anchor="start" fill="#1d2733" font-weight="600">0,24</text>
<text x="224.8" y="36.2" font-size="15" text-anchor="start" fill="#1d2733" font-weight="600">0,24</text>
<text x="224.8" y="98.2" font-size="15" text-anchor="start" fill="#1d2733" font-weight="600">0,16</text>
<text x="88.3" y="-117" font-size="15" text-anchor="middle" fill="#5b6b7a">boll 1</text>
<text x="198.2" y="-117" font-size="15" text-anchor="middle" fill="#5b6b7a">boll 2</text>
</svg>

Multiplicera längs en väg. Den röda vägen är två träffar, $0{,}6 \cdot 0{,}6 = 0{,}36$.
:::

Felmarginalen räknas åt båda hållen från resultatet:

::: figur
<svg viewBox="0 0 300 124" width="435" height="180" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, sans-serif" role="img" aria-label="En tallinje från 40 till 50 procent. Resultatet 45 procent är markerat, och intervallet går från 41,9 till 48,1 procent, 3,1 åt varje håll.">
<rect x="70.5" y="62" width="151.9" height="10" fill="#2b5ca8" opacity="0.28"/>
<path d="M70.5 58 v18 M222.5 58 v18" stroke="#2b5ca8" stroke-width="2.2"/>
<circle cx="146.5" cy="67" r="5" fill="#2b5ca8"/>
<text x="146.5" y="46" font-size="15" text-anchor="middle" fill="#2b5ca8">45 %</text>
<text x="70.5" y="46" font-size="15" text-anchor="middle" fill="#2b5ca8">41,9 %</text>
<text x="222.5" y="46" font-size="15" text-anchor="middle" fill="#2b5ca8">48,1 %</text>
<path d="M74.5 26 H142.5 M150.5 26 H218.5" stroke="#4b5563" stroke-width="1.4"/>
<text x="108.5" y="19" font-size="15" text-anchor="middle" fill="#4b5563">3,1</text>
<text x="184.5" y="19" font-size="15" text-anchor="middle" fill="#4b5563">3,1</text>
<line x1="10" y1="94" x2="284" y2="94" stroke="#1f2530" stroke-width="1.6"/>
<polygon points="294,94 284,89.5 284,98.5" fill="#1f2530"/>
<line x1="24" y1="89" x2="24" y2="99" stroke="#1f2530" stroke-width="1.4"/>
<text x="24" y="116" font-size="14" text-anchor="middle" fill="#1d2733">40 %</text>
<line x1="146.5" y1="89" x2="146.5" y2="99" stroke="#1f2530" stroke-width="1.4"/>
<text x="146.5" y="116" font-size="14" text-anchor="middle" fill="#1d2733">45 %</text>
<line x1="269" y1="89" x2="269" y2="99" stroke="#1f2530" stroke-width="1.4"/>
<text x="269" y="116" font-size="14" text-anchor="middle" fill="#1d2733">50 %</text>
</svg>

Resultatet är 45 % och felmarginalen 3,1 procentenheter.
:::

Fyra sorters spridningsdiagram:

::: figur
<svg viewBox="-8 -94 286 266" width="415" height="386" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, sans-serif" role="img" aria-label="Fyra spridningsdiagram. Stark positiv: punkterna ligger nära en linje som lutar uppåt. Svag positiv: punkterna lutar uppåt men är spridda. Stark negativ: punkterna ligger nära en linje som lutar nedåt. Ingen: punkterna ligger utan mönster.">
<line x1="0" y1="0" x2="109" y2="0" stroke="#1d2733" stroke-width="1.6"/><polygon points="118,0 109,4.5 109,-4.5" fill="#1d2733"/><line x1="0" y1="0" x2="0" y2="-79" stroke="#1d2733" stroke-width="1.6"/><polygon points="0,-88 4.5,-79 -4.5,-79" fill="#1d2733"/><circle cx="13" cy="-12.1" r="4" fill="#1f5fa8"/><circle cx="25.9" cy="-17.3" r="4" fill="#1f5fa8"/><circle cx="41" cy="-31.2" r="4" fill="#1f5fa8"/><circle cx="54" cy="-32.9" r="4" fill="#1f5fa8"/><circle cx="67" cy="-48.5" r="4" fill="#1f5fa8"/><circle cx="82.1" cy="-50.3" r="4" fill="#1f5fa8"/><circle cx="97.2" cy="-67.6" r="4" fill="#1f5fa8"/><text x="54" y="24" font-size="17" text-anchor="middle" fill="#1d2733">Stark positiv</text><line x1="150" y1="0" x2="259" y2="0" stroke="#1d2733" stroke-width="1.6"/><polygon points="268,0 259,4.5 259,-4.5" fill="#1d2733"/><line x1="150" y1="0" x2="150" y2="-79" stroke="#1d2733" stroke-width="1.6"/><polygon points="150,-88 154.5,-79 145.5,-79" fill="#1d2733"/><circle cx="160.8" cy="-26" r="4" fill="#1f5fa8"/><circle cx="171.6" cy="-6.9" r="4" fill="#1f5fa8"/><circle cx="184.6" cy="-39.9" r="4" fill="#1f5fa8"/><circle cx="197.5" cy="-17.3" r="4" fill="#1f5fa8"/><circle cx="210.5" cy="-53.7" r="4" fill="#1f5fa8"/><circle cx="223.4" cy="-29.5" r="4" fill="#1f5fa8"/><circle cx="236.4" cy="-67.6" r="4" fill="#1f5fa8"/><circle cx="249.4" cy="-41.6" r="4" fill="#1f5fa8"/><text x="204" y="24" font-size="17" text-anchor="middle" fill="#1d2733">Svag positiv</text><line x1="0" y1="134" x2="109" y2="134" stroke="#1d2733" stroke-width="1.6"/><polygon points="118,134 109,138.5 109,129.5" fill="#1d2733"/><line x1="0" y1="134" x2="0" y2="55" stroke="#1d2733" stroke-width="1.6"/><polygon points="0,46 4.5,55 -4.5,55" fill="#1d2733"/><circle cx="10.8" cy="66.4" r="4" fill="#1f5fa8"/><circle cx="25.9" cy="71.6" r="4" fill="#1f5fa8"/><circle cx="38.9" cy="85.5" r="4" fill="#1f5fa8"/><circle cx="54" cy="88.9" r="4" fill="#1f5fa8"/><circle cx="69.1" cy="104.5" r="4" fill="#1f5fa8"/><circle cx="84.2" cy="108" r="4" fill="#1f5fa8"/><circle cx="99.4" cy="123.6" r="4" fill="#1f5fa8"/><text x="54" y="158" font-size="17" text-anchor="middle" fill="#1d2733">Stark negativ</text><line x1="150" y1="134" x2="259" y2="134" stroke="#1d2733" stroke-width="1.6"/><polygon points="268,134 259,138.5 259,129.5" fill="#1d2733"/><line x1="150" y1="134" x2="150" y2="55" stroke="#1d2733" stroke-width="1.6"/><polygon points="150,46 154.5,55 145.5,55" fill="#1d2733"/><circle cx="163" cy="76.8" r="4" fill="#1f5fa8"/><circle cx="173.8" cy="114.9" r="4" fill="#1f5fa8"/><circle cx="188.9" cy="94.1" r="4" fill="#1f5fa8"/><circle cx="195.4" cy="64.7" r="4" fill="#1f5fa8"/><circle cx="210.5" cy="123.6" r="4" fill="#1f5fa8"/><circle cx="219.1" cy="83.7" r="4" fill="#1f5fa8"/><circle cx="236.4" cy="109.7" r="4" fill="#1f5fa8"/><circle cx="247.2" cy="71.6" r="4" fill="#1f5fa8"/><text x="204" y="158" font-size="17" text-anchor="middle" fill="#1d2733">Ingen</text>
</svg>

Titta på hur punkterna lutar och hur nära en rät linje de ligger.
:::

## Inför provet

- Kan du räkna ut en sannolikhet när alla utfall är lika troliga?
- Kan du uppskatta en sannolikhet ur erfarenhet och räkna ut hur många gånger man kan vänta
  sig att något händer?
- Kan du rita ett träddiagram och räkna ut sannolikheten för en eller flera vägar?
- Kan du avgöra om två händelser är beroende eller oberoende?
- Kan du räkna ut sannolikheten för ”minst en”?
- Kan du räkna ut hur mycket man förlorar i genomsnitt på ett lotteri och jämföra två risker?
- Kan du räkna ut medelvärde, median och typvärde, även ur en frekvenstabell?
- Kan du välja det lägesmått som passar bäst och förklara varför?
- Kan du se när ett diagram ger en skev bild och räkna ut den verkliga ändringen?
- Kan du hitta felkällor i en undersökning?
- Kan du räkna ut felmarginalen och avgöra om en ändring är statistiskt säkerställd?
- Kan du beskriva en korrelation och uppskatta ett värde med en trendlinje?
- Kan du förklara varför en korrelation inte behöver vara ett orsakssamband?
