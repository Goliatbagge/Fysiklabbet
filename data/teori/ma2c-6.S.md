---
id: ma2c-6.S
title: Sammanfattning
course: Matematik nivå 2c
chapter: Statistik
chapterNumber: 6
section: '6.S'
---

# Sammanfattning: Statistik

Det här kapitlet handlade om att beskriva och tolka statistik. Du har beskrivit
material med lägesmått och spridningsmått, både för hand och i GeoGebra. Sedan
har du använt normalfördelningen för att räkna ut hur stor andel av ett material
som ligger mellan två gränser. Till sist har du beskrivit samband mellan två
variabler med regressionsmodeller och bedömt när modellerna går att lita på.

## Begrepp att kunna

**Lägesmått**

- **lägesmått**: ett tal som visar ungefär var värdena ligger.
- **medelvärde**: summan av värdena dividerad med antalet värden.
- **median**: värdet i mitten när värdena står i storleksordning. Står två värden i
  mitten är medianen medelvärdet av dem.
- **typvärde**: det värde som förekommer flest gånger.
- **extremvärde**: ett värde som ligger långt från de andra.
- **sned fördelning**: enstaka värden är mycket större eller mycket mindre än de
  andra.
- **frekvens**: antalet gånger ett värde förekommer.
- **klass**: ett intervall som värden samlas i, till exempel $30 \leq x < 40$.
- **klassmitt**: medelvärdet av klassens gränser. I exemplet är den 35.
- **histogram**: ett diagram över klasser där staplarna står tätt intill varandra.

**Spridningsmått**

- **spridningsmått**: ett tal som beskriver hur utspridda värdena är.
- **variationsbredd**: skillnaden mellan det största och det minsta värdet.
- **kvartiler**: gränserna när värdena delas i fyra delar med ungefär lika många
  värden i varje. De är nedre kvartilen $Q_1$, medianen $Q_2$ och övre kvartilen $Q_3$.
- **kvartilavstånd**: skillnaden mellan övre och nedre kvartilen.
- **lådagram**: ett diagram som ritas med minsta värdet, $Q_1$, medianen, $Q_3$ och
  största värdet.
- **percentil**: $p_{80}$ är det värde som 80 % av värdena är mindre än.
- **avvikelse**: värdet minus medelvärdet, $x - \bar{x}$.
- **standardavvikelse**: visar hur långt från medelvärdet värdena brukar ligga.
- **totalundersökning**: alla i populationen undersöks.
- **stickprov**: en del av populationen undersöks.

**Normalfördelning**

- **normalfördelat material**: är symmetriskt kring medelvärdet. De flesta värdena
  ligger nära medelvärdet, och längre bort blir de allt färre.
- **normalfördelningskurva**: kurvan som beskriver materialet. Arean under kurvan
  mellan två gränser visar hur stor andel som ligger där.

**Regression**

- **spridningsdiagram**: ett diagram där varje observation är en punkt.
- **korrelation**: att två variabler följs åt.
- **korrelationskoefficient**: talet $r$, som visar hur stark den linjära
  korrelationen är.
- **regressionslinje**: den räta linje som passar bäst till punkterna.
- **regressionsmodell**: en funktion som anpassas till punkterna, till exempel en
  linjär eller en exponentiell.
- **förklaringsgrad**: talet $r^2$, som visar hur nära modellens kurva punkterna
  ligger.
- **extrapolering**: att använda modellen utanför mätområdet.

## Formler

::: formel "Medelvärde"
$$
\text{medelvärdet} = \frac{\text{summan av värdena}}{\text{antalet värden}}
$$

Är medelvärdet känt går det att räkna ut summan:

$$
\text{summan} = \text{medelvärdet} \cdot \text{antalet}
$$
:::

::: formel "Variationsbredd"
$$
\text{variationsbredd} = \text{största värdet} - \text{minsta värdet}
$$
:::

::: formel "Kvartilavstånd"
$$
\text{kvartilavstånd} = Q_3 - Q_1
$$

- $Q_3$ = övre kvartil
- $Q_1$ = nedre kvartil
:::

::: formel "Standardavvikelse vid totalundersökning"
$$
\sigma = \sqrt{\frac{(x_1 - \bar{x})^2 + \ldots + (x_n - \bar{x})^2}{n}}
$$

- $\sigma$ = standardavvikelse vid totalundersökning
- $x_1, \ldots, x_n$ = värdena
- $\bar{x}$ = medelvärde
- *n* = antal värden
:::

::: formel "Standardavvikelse vid stickprov"
$$
s = \sqrt{\frac{(x_1 - \bar{x})^2 + \ldots + (x_n - \bar{x})^2}{n - 1}}
$$

- *s* = standardavvikelse vid stickprov
- $x_1, \ldots, x_n$ = värdena i stickprovet
- $\bar{x}$ = medelvärde för stickprovet
- *n* = antal värden i stickprovet
:::

::: formel "Regressionsmodeller"
Linjär modell:

$$
y = kx + m
$$

Exponentiell modell:

$$
y = C \cdot a^x
$$

Potensmodell:

$$
y = C \cdot x^a
$$

Polynom av grad 2:

$$
y = ax^2 + bx + c
$$
:::

## Samband och metoder

**Välja och beräkna lägesmått**

- **Vilket mått passar?** Ett extremvärde ändrar medelvärdet mycket men medianen
  nästan inte alls. Värdena 4, 5, 5, 7 och 39 har medelvärdet
  $\dfrac{60}{5} = 12$ men medianen 5. Medianen beskriver materialet bäst.
- **Typvärdet** fungerar även när materialet inte består av tal, till exempel
  favoritfärger.
- **Frekvenstabell:** multiplicera varje värde med sin frekvens, addera och dividera
  med summan av frekvenserna. Tre hushåll har 1 cykel, fem har 2 cyklar och två har
  4 cyklar. Medelvärdet är
  $\dfrac{3 \cdot 1 + 5 \cdot 2 + 2 \cdot 4}{3 + 5 + 2} = \dfrac{21}{10} = 2{,}1$ cyklar.
- **Klasser:** räkna som om alla värden i en klass ligger i klassmitten. Medelvärdet
  blir en uppskattning, eftersom de exakta värdena inte är kända.
- **Räkna baklänges:** medelvärdet av fem resultat är 18, så summan är
  $18 \cdot 5 = 90$. Kommer resultatet 24 till blir summan 114, och det nya
  medelvärdet är $\dfrac{114}{6} = 19$.

**Kvartiler, lådagram och percentiler**

- **Kvartiler:** skriv värdena i storleksordning och bestäm medianen. $Q_1$ är medianen
  av den undre halvan och $Q_3$ är medianen av den övre.
- **Udda antal:** medianen räknas inte med i någon av halvorna. Värdena
  3, 4, 7, 9, 10, 15 och 16 har medianen 9. Halvorna är 3, 4, 7 och 10, 15, 16, så
  $Q_1 = 4$ och $Q_3 = 15$. Kvartilavståndet är $15 - 4 = 11$.
- **Jämnt antal:** värdena delas i två lika stora halvor. Värdena 3, 4, 7, 9, 10 och 15
  har medianen $\dfrac{7 + 9}{2} = 8$. Halvorna är 3, 4, 7 och 9, 10, 15, så $Q_1 = 4$
  och $Q_3 = 10$.
- **Lådagram:** varje del innehåller ungefär 25 % av värdena, oavsett hur bred den är.
  I en bred del är värdena utspridda, och i en smal del ligger de tätt.
- **Kvartilerna är percentiler:** $Q_1 = p_{25}$, medianen är $p_{50}$ och
  $Q_3 = p_{75}$.
- **Andel mellan två percentiler:** i ett lopp är $p_{20} = 45$ minuter och
  $p_{75} = 60$ minuter. Mellan de tiderna ligger $75\ \% - 20\ \% = 55\ \%$ av
  löparna.

**Standardavvikelse**

- **Större standardavvikelse** betyder större spridning. Är alla värden lika är den 0.
- **Varför kvadreras avvikelserna?** De negativa och de positiva avvikelserna tar ut
  varandra, så deras summa är alltid 0.
- **Räkna med formeln:** värdena 4, 6, 8, 10 och 12 har medelvärdet 8. Avvikelserna är
  $-4$, $-2$, 0, 2 och 4. Summan av kvadraterna är $16 + 4 + 0 + 4 + 16 = 40$.
  Vid en totalundersökning är $\sigma = \sqrt{\dfrac{40}{5}} \approx 2{,}8$.
- **$\sigma$ eller $s$?** Använd $s$ för ett stickprov och $\sigma$ för en
  totalundersökning. Står det inget om stickprov använder vi $\sigma$. För samma värden
  är $s$ lite större, här $s = \sqrt{\dfrac{40}{4}} \approx 3{,}2$.

**Räkna med normalfördelningen**

- **Procentsatserna:** på varje sida om medelvärdet $\mu$ ligger 34,1 % inom en
  standardavvikelse, 13,6 % mellan en och två standardavvikelser och 2,3 % längre bort.
  Tillsammans blir det 50 %.
- **Kurvans form:** liten spridning ger en hög och smal kurva, stor spridning en låg och
  bred. Arean är alltid 100 %.
- **Gränser på hela standardavvikelser:** skriv $\mu$ under toppen, gå ett steg $\sigma$ i
  taget och addera procentsatserna. Vikten hos ägg är normalfördelad med medelvärdet
  60 g och standardavvikelsen 4 g. Mellan 56 g och 64 g ligger 68,2 % av äggen, och
  mellan 64 g och 68 g ligger 13,6 %. Mellan 56 g och 68 g ligger alltså
  $68{,}2\ \% + 13{,}6\ \% = 81{,}8\ \%$.
- **Andra gränser:** använd ett digitalt verktyg. Andelen ägg mellan 57 g och 62 g
  är cirka 46 %.
- **Söks gränsen?** Skriv in andelen i stället. De 10 % lättaste äggen väger mindre än
  cirka 55 g.

**Linjär regression**

- **Tolka $r$:** talet ligger alltid mellan $-1$ och $1$. Nära $1$ eller $-1$ är
  korrelationen stark, och nära 0 är den svag. Är $r$ positivt lutar linjen uppåt, och
  är $r$ negativt lutar den nedåt.
- **Använda modellen:** en planta mäts varje vecka i sex veckor. Höjden är
  $y = 2{,}4x + 15$ cm efter $x$ veckor. Plantan växer alltså i genomsnitt 2,4 cm per
  vecka. Efter 5 veckor är höjden ungefär $2{,}4 \cdot 5 + 15 = 27$ cm.
- **Extrapolering är osäker.** Modellen ger 63 cm efter 20 veckor, men ingen har mätt så
  länge. Plantan kan ha slutat växa.
- **Korrelation visar inte orsak.** Att två variabler följs åt betyder inte att den ena
  orsakar den andra. Båda kan bero på en tredje variabel.

**Välja regressionsmodell**

- **Lika stor skillnad i varje steg** ger en linjär modell. Värdena 5, 8, 11 och 14 för
  $x = 0$, 1, 2 och 3 ökar med 3 varje gång, så $y = 3x + 5$.
- **Samma kvot i varje steg** ger en exponentiell modell. Värdena 5, 10, 20 och 40
  fördubblas varje gång, så $y = 5 \cdot 2^x$.
- **Potensmodellen** går genom origo när $a$ är positivt.
- **Polynomet av grad 2** är en parabel, som vänder i en punkt.
- **Jämför förklaringsgraden:** $r^2$ ligger mellan 0 och 1. Den modell som har $r^2$
  närmast 1 passar punkterna bäst.
- **Ett högt $r^2$ gäller bara mätområdet.** Fråga alltid om modellens värden är
  rimliga.
- **Årtal:** låt $x$ vara antalet år efter det första årtalet.

**Statistik i GeoGebra**

- **Mata in:** skriv värdena i kalkylbladet och markera dem. Decimaltal skrivs med
  punkt, `165.5`.
- **Lägesmått och spridningsmått:** välj *Envariabelanalys* och ”Visa statistik”.
  Kontrollera att n stämmer med antalet värden.
- **Frekvenstabell:** skriv värdena i en kolumn och frekvenserna i nästa, och markera
  båda.
- **Lådagram:** byt ”Histogram” mot ”Boxplot (Lådagram)” i rullistan.
- **Percentil:** skapa en lista av värdena och skriv `Percentil(l1, 90%)` för att få
  $p_{90}$.
- **Normalfördelning:** öppna sannolikhetskalkylatorn, fyll i $\mu$ och $\sigma$ och välj
  intervalltyp.
- **Regression:** välj *Tvåvariabels regressionsanalys* och sedan modell i rullistan
  ”Regressionsmodell”. Under ”Visa statistik” står $r$ och $R^2$.

## Figurer värda att minnas

Lådagrammets fem värden och fyra delar:

::: figur
<svg class="dia-bred" viewBox="0 0 320 130" width="467" height="190" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="Ett lådagram med minsta värdet, nedre kvartilen Q1, medianen Q2, övre kvartilen Q3 och största värdet. Var och en av de fyra delarna innehåller ungefär 25 procent av värdena."><line x1="24" y1="76" x2="98" y2="76" stroke="#1f2530" stroke-width="1.6"/><line x1="228" y1="76" x2="296" y2="76" stroke="#1f2530" stroke-width="1.6"/><line x1="24" y1="67" x2="24" y2="85" stroke="#1f2530" stroke-width="1.8"/><line x1="296" y1="67" x2="296" y2="85" stroke="#1f2530" stroke-width="1.8"/><rect x="98" y="58" width="130" height="36" fill="#8fb8d8" stroke="#1f2530" stroke-width="1.6"/><line x1="166" y1="58" x2="166" y2="94" stroke="#1f2530" stroke-width="2.2"/><text x="24" y="33" font-size="14" text-anchor="middle" fill="#1f2530">Minsta</text><text x="24" y="50" font-size="14" text-anchor="middle" fill="#1f2530">värdet</text><text x="98" y="16" font-size="14" text-anchor="middle" fill="#1f2530">Nedre</text><text x="98" y="33" font-size="14" text-anchor="middle" fill="#1f2530">kvartil</text><text x="98" y="50" font-size="14" text-anchor="middle" fill="#1f2530"><tspan font-style="italic">Q</tspan>₁</text><text x="166" y="33" font-size="14" text-anchor="middle" fill="#1f2530">Median</text><text x="166" y="50" font-size="14" text-anchor="middle" fill="#1f2530"><tspan font-style="italic">Q</tspan>₂</text><text x="228" y="16" font-size="14" text-anchor="middle" fill="#1f2530">Övre</text><text x="228" y="33" font-size="14" text-anchor="middle" fill="#1f2530">kvartil</text><text x="228" y="50" font-size="14" text-anchor="middle" fill="#1f2530"><tspan font-style="italic">Q</tspan>₃</text><text x="296" y="33" font-size="14" text-anchor="middle" fill="#1f2530">Största</text><text x="296" y="50" font-size="14" text-anchor="middle" fill="#1f2530">värdet</text><line x1="27" y1="106" x2="95" y2="106" stroke="#2563c9" stroke-width="1.6"/><text x="61" y="123" font-size="14" text-anchor="middle" fill="#2563c9">25 %</text><line x1="101" y1="106" x2="163" y2="106" stroke="#2563c9" stroke-width="1.6"/><text x="132" y="123" font-size="14" text-anchor="middle" fill="#2563c9">25 %</text><line x1="169" y1="106" x2="225" y2="106" stroke="#2563c9" stroke-width="1.6"/><text x="197" y="123" font-size="14" text-anchor="middle" fill="#2563c9">25 %</text><line x1="231" y1="106" x2="293" y2="106" stroke="#2563c9" stroke-width="1.6"/><text x="262" y="123" font-size="14" text-anchor="middle" fill="#2563c9">25 %</text></svg><svg class="dia-smal" style="display:none" viewBox="0 0 236 168" width="236" height="168" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="Ett lådagram med minsta värdet, nedre kvartilen Q1, medianen Q2, övre kvartilen Q3 och största värdet. Var och en av de fyra delarna innehåller ungefär 25 procent av värdena."><line x1="14" y1="76" x2="66" y2="76" stroke="#1f2530" stroke-width="1.6"/><line x1="170" y1="76" x2="222" y2="76" stroke="#1f2530" stroke-width="1.6"/><line x1="14" y1="67" x2="14" y2="85" stroke="#1f2530" stroke-width="1.8"/><line x1="222" y1="67" x2="222" y2="85" stroke="#1f2530" stroke-width="1.8"/><rect x="66" y="58" width="104" height="36" fill="#8fb8d8" stroke="#1f2530" stroke-width="1.6"/><line x1="118" y1="58" x2="118" y2="94" stroke="#1f2530" stroke-width="2.2"/><text x="66" y="16" font-size="14" text-anchor="middle" fill="#1f2530">Nedre</text><text x="66" y="33" font-size="14" text-anchor="middle" fill="#1f2530">kvartil</text><text x="66" y="51" font-size="14" text-anchor="middle" fill="#1f2530"><tspan font-style="italic">Q</tspan>₁</text><text x="170" y="16" font-size="14" text-anchor="middle" fill="#1f2530">Övre</text><text x="170" y="33" font-size="14" text-anchor="middle" fill="#1f2530">kvartil</text><text x="170" y="51" font-size="14" text-anchor="middle" fill="#1f2530"><tspan font-style="italic">Q</tspan>₃</text><text x="118" y="33" font-size="14" text-anchor="middle" fill="#1f2530">Median</text><text x="118" y="51" font-size="14" text-anchor="middle" fill="#1f2530"><tspan font-style="italic">Q</tspan>₂</text><line x1="17" y1="106" x2="63" y2="106" stroke="#2563c9" stroke-width="1.6"/><text x="40" y="124" font-size="14" text-anchor="middle" fill="#2563c9">25 %</text><line x1="69" y1="106" x2="115" y2="106" stroke="#2563c9" stroke-width="1.6"/><text x="92" y="124" font-size="14" text-anchor="middle" fill="#2563c9">25 %</text><line x1="121" y1="106" x2="167" y2="106" stroke="#2563c9" stroke-width="1.6"/><text x="144" y="124" font-size="14" text-anchor="middle" fill="#2563c9">25 %</text><line x1="173" y1="106" x2="219" y2="106" stroke="#2563c9" stroke-width="1.6"/><text x="196" y="124" font-size="14" text-anchor="middle" fill="#2563c9">25 %</text><text x="4" y="146" font-size="14" text-anchor="start" fill="#1f2530">Minsta</text><text x="4" y="162" font-size="14" text-anchor="start" fill="#1f2530">värdet</text><text x="232" y="146" font-size="14" text-anchor="end" fill="#1f2530">Största</text><text x="232" y="162" font-size="14" text-anchor="end" fill="#1f2530">värdet</text><line x1="14" y1="76" x2="14" y2="130" stroke="#8a8f98" stroke-width="1" stroke-dasharray="3 3"/><line x1="222" y1="76" x2="222" y2="130" stroke="#8a8f98" stroke-width="1" stroke-dasharray="3 3"/></svg>
:::

Normalfördelningens procentsatser:

::: figur
<svg viewBox="0 10 266.6 144" width="352" height="190" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="En normalfördelningskurva med markerade intervall: 34,1 procent mellan medelvärdet och en standardavvikelse åt vardera hållet, 13,6 procent mellan en och två standardavvikelser åt vardera hållet och 2,3 procent bortom två standardavvikelser åt vardera hållet."><style>.m65-s{cursor:pointer;outline:none}.m65-s .m65-om,.m65-s .m65-lbl{opacity:0;transition:opacity .18s ease;pointer-events:none}.m65-s:hover .m65-om,.m65-s:focus .m65-om{opacity:.5}.m65-s:hover .m65-lbl,.m65-s:focus .m65-lbl{opacity:1}.m65-s:hover .m65-pc,.m65-s:focus .m65-pc{font-weight:600}</style><line x1="2" y1="132" x2="256.6" y2="132" stroke="#1f2530" stroke-width="1.4"/><polygon points="264.6,132 255.60000000000002,128 255.60000000000002,136" fill="#1f2530"/><path d="M 6,125.5 L 8,124.9 L 10,124.2 L 12,123.5 L 14,122.7 L 16,121.9 L 18,121 L 20,120 L 22,119 L 24,117.9 L 26,116.8 L 28,115.6 L 30,114.3 L 32,112.9 L 34,111.5 L 36,110 L 38,108.4 L 40,106.7 L 42,105 L 44,103.2 L 46,101.3 L 48,99.3 L 50,97.3 L 52,95.2 L 54,93 L 56,90.8 L 58,88.5 L 60,86.1 L 62,83.7 L 64,81.2 L 66,78.6 L 68,76.1 L 70,73.4 L 72,70.8 L 74,68.1 L 76,65.4 L 78,62.7 L 80,60 L 82,57.3 L 84,54.6 L 86,52 L 88,49.3 L 90,46.7 L 92,44.2 L 94,41.7 L 96,39.3 L 98,36.9 L 100,34.7 L 102,32.5 L 104,30.4 L 106,28.5 L 108,26.6 L 110,24.9 L 112,23.3 L 114,21.9 L 116,20.6 L 118,19.5 L 120,18.5 L 122,17.6 L 124,17 L 126,16.5 L 128,16.2 L 130,16 L 132,16 L 134,16.2 L 136,16.6 L 138,17.1 L 140,17.8 L 142,18.7 L 144,19.7 L 146,20.9 L 148,22.2 L 150,23.6 L 152,25.3 L 154,27 L 156,28.9 L 158,30.8 L 160,32.9 L 162,35.1 L 164,37.4 L 166,39.8 L 168,42.2 L 170,44.7 L 172,47.2 L 174,49.9 L 176,52.5 L 178,55.2 L 180,57.9 L 182,60.6 L 184,63.3 L 186,66 L 188,68.7 L 190,71.3 L 192,74 L 194,76.6 L 196,79.1 L 198,81.7 L 200,84.1 L 202,86.6 L 204,88.9 L 206,91.2 L 208,93.5 L 210,95.6 L 212,97.7 L 214,99.7 L 216,101.7 L 218,103.6 L 220,105.4 L 222,107.1 L 224,108.7 L 226,110.3 L 228,111.8 L 230,113.2 L 232,114.5 L 234,115.8 L 236,117 L 238,118.1 L 240,119.2 L 242,120.2 L 244,121.2 L 246,122 L 248,122.9 L 250,123.6 L 252,124.3 L 254,125 L 255.6,125.5" fill="none" stroke="#1f2530" stroke-width="1.8" stroke-linejoin="round"/><line x1="26.8" y1="116.3" x2="26.8" y2="132" stroke="#1f2530" stroke-width="1"/><line x1="78.8" y1="61.6" x2="78.8" y2="132" stroke="#1f2530" stroke-width="1"/><line x1="130.8" y1="16" x2="130.8" y2="132" stroke="#1f2530" stroke-width="1"/><line x1="182.8" y1="61.6" x2="182.8" y2="132" stroke="#1f2530" stroke-width="1"/><line x1="234.8" y1="116.3" x2="234.8" y2="132" stroke="#1f2530" stroke-width="1"/><g class="m65-s" tabindex="0"><rect x="0" y="12" width="26.8" height="120" fill="transparent"/><g class="m65-om"><path d="M 6,132 L 6,125.5 L 8,124.9 L 10,124.2 L 12,123.5 L 14,122.7 L 16,121.9 L 18,121 L 20,120 L 22,119 L 24,117.9 L 26,116.8 L 26.8,116.3 L 26.8,132 Z" fill="#8fb8d8" fill-opacity="1"/><path d="M 234.8,132 L 234.8,116.3 L 236.8,117.5 L 238.8,118.6 L 240.8,119.6 L 242.8,120.6 L 244.8,121.5 L 246.8,122.4 L 248.8,123.2 L 250.8,123.9 L 252.8,124.6 L 254.8,125.2 L 255.6,125.5 L 255.6,132 Z" fill="#8fb8d8" fill-opacity="1"/></g><text x="23.2" y="97" font-size="15" text-anchor="middle" fill="#1f2530" class="m65-pc">2,3 %</text><g class="m65-lbl"><text x="2" y="26" font-size="15" text-anchor="start" fill="#1f2530">Utanför</text><text x="2" y="43" font-size="15" text-anchor="start" fill="#1f2530"><tspan font-style="italic">μ</tspan> ± 2<tspan font-style="italic">σ</tspan>:</text><text x="2" y="60" font-size="15" text-anchor="start" fill="#1f2530" font-weight="600">4,6 %</text></g></g><g class="m65-s" tabindex="0"><rect x="26.8" y="12" width="52" height="120" fill="transparent"/><g class="m65-om"><path d="M 26.8,132 L 26.8,116.3 L 28.8,115.1 L 30.8,113.7 L 32.8,112.4 L 34.8,110.9 L 36.8,109.4 L 38.8,107.7 L 40.8,106.1 L 42.8,104.3 L 44.8,102.5 L 46.8,100.5 L 48.8,98.5 L 50.8,96.5 L 52.8,94.3 L 54.8,92.1 L 56.8,89.9 L 58.8,87.5 L 60.8,85.1 L 62.8,82.7 L 64.8,80.2 L 66.8,77.6 L 68.8,75 L 70.8,72.4 L 72.8,69.7 L 74.8,67 L 76.8,64.3 L 78.8,61.6 L 80.8,58.9 L 82.8,56.2 L 84.8,53.6 L 86.8,50.9 L 88.8,48.3 L 90.8,45.7 L 92.8,43.2 L 94.8,40.7 L 96.8,38.3 L 98.8,36 L 100.8,33.8 L 102.8,31.7 L 104.8,29.6 L 106.8,27.7 L 108.8,25.9 L 110.8,24.3 L 112.8,22.7 L 114.8,21.4 L 116.8,20.1 L 118.8,19 L 120.8,18.1 L 122.8,17.4 L 124.8,16.8 L 126.8,16.3 L 128.8,16.1 L 130.8,16 L 132.8,16.1 L 134.8,16.3 L 136.8,16.8 L 138.8,17.4 L 140.8,18.1 L 142.8,19 L 144.8,20.1 L 146.8,21.4 L 148.8,22.7 L 150.8,24.3 L 152.8,25.9 L 154.8,27.7 L 156.8,29.6 L 158.8,31.7 L 160.8,33.8 L 162.8,36 L 164.8,38.3 L 166.8,40.7 L 168.8,43.2 L 170.8,45.7 L 172.8,48.3 L 174.8,50.9 L 176.8,53.6 L 178.8,56.2 L 180.8,58.9 L 182.8,61.6 L 184.8,64.3 L 186.8,67 L 188.8,69.7 L 190.8,72.4 L 192.8,75 L 194.8,77.6 L 196.8,80.2 L 198.8,82.7 L 200.8,85.1 L 202.8,87.5 L 204.8,89.9 L 206.8,92.1 L 208.8,94.3 L 210.8,96.5 L 212.8,98.5 L 214.8,100.5 L 216.8,102.5 L 218.8,104.3 L 220.8,106.1 L 222.8,107.7 L 224.8,109.4 L 226.8,110.9 L 228.8,112.4 L 230.8,113.7 L 232.8,115.1 L 234.8,116.3 L 234.8,132 Z" fill="#8fb8d8" fill-opacity="1"/></g><text x="52.8" y="128" font-size="15" text-anchor="middle" fill="#1f2530" class="m65-pc">13,6 %</text><g class="m65-lbl"><text x="2" y="26" font-size="15" text-anchor="start" fill="#1f2530">Inom</text><text x="2" y="43" font-size="15" text-anchor="start" fill="#1f2530"><tspan font-style="italic">μ</tspan> ± 2<tspan font-style="italic">σ</tspan>:</text><text x="2" y="60" font-size="15" text-anchor="start" fill="#1f2530" font-weight="600">95,4 %</text></g></g><g class="m65-s" tabindex="0"><rect x="78.8" y="12" width="52" height="120" fill="transparent"/><g class="m65-om"><path d="M 78.8,132 L 78.8,61.6 L 80.8,58.9 L 82.8,56.2 L 84.8,53.6 L 86.8,50.9 L 88.8,48.3 L 90.8,45.7 L 92.8,43.2 L 94.8,40.7 L 96.8,38.3 L 98.8,36 L 100.8,33.8 L 102.8,31.7 L 104.8,29.6 L 106.8,27.7 L 108.8,25.9 L 110.8,24.3 L 112.8,22.7 L 114.8,21.4 L 116.8,20.1 L 118.8,19 L 120.8,18.1 L 122.8,17.4 L 124.8,16.8 L 126.8,16.3 L 128.8,16.1 L 130.8,16 L 132.8,16.1 L 134.8,16.3 L 136.8,16.8 L 138.8,17.4 L 140.8,18.1 L 142.8,19 L 144.8,20.1 L 146.8,21.4 L 148.8,22.7 L 150.8,24.3 L 152.8,25.9 L 154.8,27.7 L 156.8,29.6 L 158.8,31.7 L 160.8,33.8 L 162.8,36 L 164.8,38.3 L 166.8,40.7 L 168.8,43.2 L 170.8,45.7 L 172.8,48.3 L 174.8,50.9 L 176.8,53.6 L 178.8,56.2 L 180.8,58.9 L 182.8,61.6 L 182.8,132 Z" fill="#8fb8d8" fill-opacity="1"/></g><text x="104.8" y="98" font-size="15" text-anchor="middle" fill="#1f2530" class="m65-pc">34,1 %</text><g class="m65-lbl"><text x="2" y="26" font-size="15" text-anchor="start" fill="#1f2530">Inom</text><text x="2" y="43" font-size="15" text-anchor="start" fill="#1f2530"><tspan font-style="italic">μ</tspan> ± <tspan font-style="italic">σ</tspan>:</text><text x="2" y="60" font-size="15" text-anchor="start" fill="#1f2530" font-weight="600">68,2 %</text></g></g><g class="m65-s" tabindex="0"><rect x="130.8" y="12" width="52" height="120" fill="transparent"/><g class="m65-om"><path d="M 78.8,132 L 78.8,61.6 L 80.8,58.9 L 82.8,56.2 L 84.8,53.6 L 86.8,50.9 L 88.8,48.3 L 90.8,45.7 L 92.8,43.2 L 94.8,40.7 L 96.8,38.3 L 98.8,36 L 100.8,33.8 L 102.8,31.7 L 104.8,29.6 L 106.8,27.7 L 108.8,25.9 L 110.8,24.3 L 112.8,22.7 L 114.8,21.4 L 116.8,20.1 L 118.8,19 L 120.8,18.1 L 122.8,17.4 L 124.8,16.8 L 126.8,16.3 L 128.8,16.1 L 130.8,16 L 132.8,16.1 L 134.8,16.3 L 136.8,16.8 L 138.8,17.4 L 140.8,18.1 L 142.8,19 L 144.8,20.1 L 146.8,21.4 L 148.8,22.7 L 150.8,24.3 L 152.8,25.9 L 154.8,27.7 L 156.8,29.6 L 158.8,31.7 L 160.8,33.8 L 162.8,36 L 164.8,38.3 L 166.8,40.7 L 168.8,43.2 L 170.8,45.7 L 172.8,48.3 L 174.8,50.9 L 176.8,53.6 L 178.8,56.2 L 180.8,58.9 L 182.8,61.6 L 182.8,132 Z" fill="#8fb8d8" fill-opacity="1"/></g><text x="156.8" y="98" font-size="15" text-anchor="middle" fill="#1f2530" class="m65-pc">34,1 %</text><g class="m65-lbl"><text x="264.6" y="26" font-size="15" text-anchor="end" fill="#1f2530">Inom</text><text x="264.6" y="43" font-size="15" text-anchor="end" fill="#1f2530"><tspan font-style="italic">μ</tspan> ± <tspan font-style="italic">σ</tspan>:</text><text x="264.6" y="60" font-size="15" text-anchor="end" fill="#1f2530" font-weight="600">68,2 %</text></g></g><g class="m65-s" tabindex="0"><rect x="182.8" y="12" width="52" height="120" fill="transparent"/><g class="m65-om"><path d="M 26.8,132 L 26.8,116.3 L 28.8,115.1 L 30.8,113.7 L 32.8,112.4 L 34.8,110.9 L 36.8,109.4 L 38.8,107.7 L 40.8,106.1 L 42.8,104.3 L 44.8,102.5 L 46.8,100.5 L 48.8,98.5 L 50.8,96.5 L 52.8,94.3 L 54.8,92.1 L 56.8,89.9 L 58.8,87.5 L 60.8,85.1 L 62.8,82.7 L 64.8,80.2 L 66.8,77.6 L 68.8,75 L 70.8,72.4 L 72.8,69.7 L 74.8,67 L 76.8,64.3 L 78.8,61.6 L 80.8,58.9 L 82.8,56.2 L 84.8,53.6 L 86.8,50.9 L 88.8,48.3 L 90.8,45.7 L 92.8,43.2 L 94.8,40.7 L 96.8,38.3 L 98.8,36 L 100.8,33.8 L 102.8,31.7 L 104.8,29.6 L 106.8,27.7 L 108.8,25.9 L 110.8,24.3 L 112.8,22.7 L 114.8,21.4 L 116.8,20.1 L 118.8,19 L 120.8,18.1 L 122.8,17.4 L 124.8,16.8 L 126.8,16.3 L 128.8,16.1 L 130.8,16 L 132.8,16.1 L 134.8,16.3 L 136.8,16.8 L 138.8,17.4 L 140.8,18.1 L 142.8,19 L 144.8,20.1 L 146.8,21.4 L 148.8,22.7 L 150.8,24.3 L 152.8,25.9 L 154.8,27.7 L 156.8,29.6 L 158.8,31.7 L 160.8,33.8 L 162.8,36 L 164.8,38.3 L 166.8,40.7 L 168.8,43.2 L 170.8,45.7 L 172.8,48.3 L 174.8,50.9 L 176.8,53.6 L 178.8,56.2 L 180.8,58.9 L 182.8,61.6 L 184.8,64.3 L 186.8,67 L 188.8,69.7 L 190.8,72.4 L 192.8,75 L 194.8,77.6 L 196.8,80.2 L 198.8,82.7 L 200.8,85.1 L 202.8,87.5 L 204.8,89.9 L 206.8,92.1 L 208.8,94.3 L 210.8,96.5 L 212.8,98.5 L 214.8,100.5 L 216.8,102.5 L 218.8,104.3 L 220.8,106.1 L 222.8,107.7 L 224.8,109.4 L 226.8,110.9 L 228.8,112.4 L 230.8,113.7 L 232.8,115.1 L 234.8,116.3 L 234.8,132 Z" fill="#8fb8d8" fill-opacity="1"/></g><text x="208.8" y="128" font-size="15" text-anchor="middle" fill="#1f2530" class="m65-pc">13,6 %</text><g class="m65-lbl"><text x="264.6" y="26" font-size="15" text-anchor="end" fill="#1f2530">Inom</text><text x="264.6" y="43" font-size="15" text-anchor="end" fill="#1f2530"><tspan font-style="italic">μ</tspan> ± 2<tspan font-style="italic">σ</tspan>:</text><text x="264.6" y="60" font-size="15" text-anchor="end" fill="#1f2530" font-weight="600">95,4 %</text></g></g><g class="m65-s" tabindex="0"><rect x="234.8" y="12" width="31.8" height="120" fill="transparent"/><g class="m65-om"><path d="M 6,132 L 6,125.5 L 8,124.9 L 10,124.2 L 12,123.5 L 14,122.7 L 16,121.9 L 18,121 L 20,120 L 22,119 L 24,117.9 L 26,116.8 L 26.8,116.3 L 26.8,132 Z" fill="#8fb8d8" fill-opacity="1"/><path d="M 234.8,132 L 234.8,116.3 L 236.8,117.5 L 238.8,118.6 L 240.8,119.6 L 242.8,120.6 L 244.8,121.5 L 246.8,122.4 L 248.8,123.2 L 250.8,123.9 L 252.8,124.6 L 254.8,125.2 L 255.6,125.5 L 255.6,132 Z" fill="#8fb8d8" fill-opacity="1"/></g><text x="238.4" y="97" font-size="15" text-anchor="middle" fill="#1f2530" class="m65-pc">2,3 %</text><g class="m65-lbl"><text x="264.6" y="26" font-size="15" text-anchor="end" fill="#1f2530">Utanför</text><text x="264.6" y="43" font-size="15" text-anchor="end" fill="#1f2530"><tspan font-style="italic">μ</tspan> ± 2<tspan font-style="italic">σ</tspan>:</text><text x="264.6" y="60" font-size="15" text-anchor="end" fill="#1f2530" font-weight="600">4,6 %</text></g></g><text x="26.8" y="149" font-size="15" text-anchor="middle" fill="#1f2530"><tspan font-style="italic">μ</tspan> − 2<tspan font-style="italic">σ</tspan></text><text x="78.8" y="149" font-size="15" text-anchor="middle" fill="#1f2530"><tspan font-style="italic">μ</tspan> − <tspan font-style="italic">σ</tspan></text><text x="130.8" y="149" font-size="15" text-anchor="middle" fill="#1f2530"><tspan font-style="italic">μ</tspan></text><text x="182.8" y="149" font-size="15" text-anchor="middle" fill="#1f2530"><tspan font-style="italic">μ</tspan> + <tspan font-style="italic">σ</tspan></text><text x="234.8" y="149" font-size="15" text-anchor="middle" fill="#1f2530"><tspan font-style="italic">μ</tspan> + 2<tspan font-style="italic">σ</tspan></text></svg>

Peka eller tryck på ett område så visas den samlade andelen på båda sidor om
medelvärdet.
:::

Stark och svag korrelation:

::: figur
<svg class="dia-bred" viewBox="0 2 470 170" width="649" height="235" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="Tre spridningsdiagram. I det första ligger punkterna tätt längs en stigande linje, r är ungefär 0,98. I det andra är de utspridda kring en fallande linje, r är ungefär minus 0,5. I det tredje finns inget mönster, r är ungefär 0."><path d="M 8,12 V 112 H 140" fill="none" stroke="#1f2530" stroke-width="1.5"/><polygon points="8,4 3.5,13 12.5,13" fill="#1f2530"/><polygon points="148,112 139,107.5 139,116.5" fill="#1f2530"/><circle cx="21.1" cy="92.3" r="3.2" fill="#c8324a"/><circle cx="31.9" cy="82.5" r="3.2" fill="#c8324a"/><circle cx="39.7" cy="73.9" r="3.2" fill="#c8324a"/><circle cx="46.8" cy="77.3" r="3.2" fill="#c8324a"/><circle cx="59.5" cy="75" r="3.2" fill="#c8324a"/><circle cx="65.7" cy="69.2" r="3.2" fill="#c8324a"/><circle cx="74.7" cy="55.2" r="3.2" fill="#c8324a"/><circle cx="83" cy="52.8" r="3.2" fill="#c8324a"/><circle cx="91.5" cy="48.5" r="3.2" fill="#c8324a"/><circle cx="99" cy="45.4" r="3.2" fill="#c8324a"/><circle cx="107.2" cy="44.8" r="3.2" fill="#c8324a"/><circle cx="118.2" cy="37.2" r="3.2" fill="#c8324a"/><circle cx="123.8" cy="25.7" r="3.2" fill="#c8324a"/><text x="74" y="132" font-size="14" text-anchor="middle" fill="#1f2530">Stark positiv</text><text x="74" y="149" font-size="14" text-anchor="middle" fill="#1f2530">korrelation</text><text x="74" y="167" font-size="14" text-anchor="middle" fill="#1f2530"><tspan font-style="italic">r</tspan> ≈ 0,98</text><path d="M 166,12 V 112 H 298" fill="none" stroke="#1f2530" stroke-width="1.5"/><polygon points="166,4 161.5,13 170.5,13" fill="#1f2530"/><polygon points="306,112 297,107.5 297,116.5" fill="#1f2530"/><circle cx="180.1" cy="71.3" r="3.2" fill="#c8324a"/><circle cx="188.3" cy="29.5" r="3.2" fill="#c8324a"/><circle cx="196.2" cy="37.8" r="3.2" fill="#c8324a"/><circle cx="204.5" cy="44.8" r="3.2" fill="#c8324a"/><circle cx="210.8" cy="50.4" r="3.2" fill="#c8324a"/><circle cx="222.2" cy="76.6" r="3.2" fill="#c8324a"/><circle cx="228.8" cy="77.8" r="3.2" fill="#c8324a"/><circle cx="234.8" cy="31.4" r="3.2" fill="#c8324a"/><circle cx="242.6" cy="67" r="3.2" fill="#c8324a"/><circle cx="253.3" cy="49.9" r="3.2" fill="#c8324a"/><circle cx="258.9" cy="82.5" r="3.2" fill="#c8324a"/><circle cx="268.7" cy="57.1" r="3.2" fill="#c8324a"/><circle cx="276.3" cy="90.2" r="3.2" fill="#c8324a"/><circle cx="282.4" cy="73.8" r="3.2" fill="#c8324a"/><text x="232" y="132" font-size="14" text-anchor="middle" fill="#1f2530">Svag negativ</text><text x="232" y="149" font-size="14" text-anchor="middle" fill="#1f2530">korrelation</text><text x="232" y="167" font-size="14" text-anchor="middle" fill="#1f2530"><tspan font-style="italic">r</tspan> ≈ −0,5</text><path d="M 324,12 V 112 H 456" fill="none" stroke="#1f2530" stroke-width="1.5"/><polygon points="324,4 319.5,13 328.5,13" fill="#1f2530"/><polygon points="464,112 455,107.5 455,116.5" fill="#1f2530"/><circle cx="336.2" cy="48.9" r="3.2" fill="#c8324a"/><circle cx="346.6" cy="68.7" r="3.2" fill="#c8324a"/><circle cx="354.5" cy="90.4" r="3.2" fill="#c8324a"/><circle cx="359.8" cy="28.6" r="3.2" fill="#c8324a"/><circle cx="368.8" cy="68.8" r="3.2" fill="#c8324a"/><circle cx="373.7" cy="85.7" r="3.2" fill="#c8324a"/><circle cx="381.8" cy="60.9" r="3.2" fill="#c8324a"/><circle cx="389.9" cy="24.7" r="3.2" fill="#c8324a"/><circle cx="397.3" cy="44.6" r="3.2" fill="#c8324a"/><circle cx="406" cy="73.5" r="3.2" fill="#c8324a"/><circle cx="414.5" cy="44.7" r="3.2" fill="#c8324a"/><circle cx="420.4" cy="56.6" r="3.2" fill="#c8324a"/><circle cx="425.9" cy="69.5" r="3.2" fill="#c8324a"/><circle cx="433.4" cy="82.3" r="3.2" fill="#c8324a"/><circle cx="441.2" cy="52" r="3.2" fill="#c8324a"/><text x="390" y="132" font-size="14" text-anchor="middle" fill="#1f2530">Ingen korrelation</text><text x="390" y="150" font-size="14" text-anchor="middle" fill="#1f2530"><tspan font-style="italic">r</tspan> ≈ 0</text></svg><svg class="dia-smal" style="display:none" viewBox="0 2 260 370" width="286" height="407" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="Tre spridningsdiagram. I det första ligger punkterna tätt längs en stigande linje, r är ungefär 0,98. I det andra är de utspridda kring en fallande linje, r är ungefär minus 0,5. I det tredje finns inget mönster, r är ungefär 0."><path d="M 8,12 V 112 H 140" fill="none" stroke="#1f2530" stroke-width="1.5"/><polygon points="8,4 3.5,13 12.5,13" fill="#1f2530"/><polygon points="148,112 139,107.5 139,116.5" fill="#1f2530"/><circle cx="21.1" cy="92.3" r="3.2" fill="#c8324a"/><circle cx="31.9" cy="82.5" r="3.2" fill="#c8324a"/><circle cx="39.7" cy="73.9" r="3.2" fill="#c8324a"/><circle cx="46.8" cy="77.3" r="3.2" fill="#c8324a"/><circle cx="59.5" cy="75" r="3.2" fill="#c8324a"/><circle cx="65.7" cy="69.2" r="3.2" fill="#c8324a"/><circle cx="74.7" cy="55.2" r="3.2" fill="#c8324a"/><circle cx="83" cy="52.8" r="3.2" fill="#c8324a"/><circle cx="91.5" cy="48.5" r="3.2" fill="#c8324a"/><circle cx="99" cy="45.4" r="3.2" fill="#c8324a"/><circle cx="107.2" cy="44.8" r="3.2" fill="#c8324a"/><circle cx="118.2" cy="37.2" r="3.2" fill="#c8324a"/><circle cx="123.8" cy="25.7" r="3.2" fill="#c8324a"/><text x="158" y="50" font-size="15" text-anchor="start" fill="#1f2530">Stark positiv</text><text x="158" y="69" font-size="15" text-anchor="start" fill="#1f2530">korrelation</text><text x="158" y="90" font-size="15" text-anchor="start" fill="#1f2530"><tspan font-style="italic">r</tspan> ≈ 0,98</text><path d="M 8,140 V 240 H 140" fill="none" stroke="#1f2530" stroke-width="1.5"/><polygon points="8,132 3.5,141 12.5,141" fill="#1f2530"/><polygon points="148,240 139,235.5 139,244.5" fill="#1f2530"/><circle cx="22.1" cy="199.3" r="3.2" fill="#c8324a"/><circle cx="30.3" cy="157.5" r="3.2" fill="#c8324a"/><circle cx="38.2" cy="165.8" r="3.2" fill="#c8324a"/><circle cx="46.5" cy="172.8" r="3.2" fill="#c8324a"/><circle cx="52.8" cy="178.4" r="3.2" fill="#c8324a"/><circle cx="64.2" cy="204.6" r="3.2" fill="#c8324a"/><circle cx="70.8" cy="205.8" r="3.2" fill="#c8324a"/><circle cx="76.8" cy="159.4" r="3.2" fill="#c8324a"/><circle cx="84.6" cy="195" r="3.2" fill="#c8324a"/><circle cx="95.3" cy="177.9" r="3.2" fill="#c8324a"/><circle cx="100.9" cy="210.5" r="3.2" fill="#c8324a"/><circle cx="110.7" cy="185.1" r="3.2" fill="#c8324a"/><circle cx="118.3" cy="218.2" r="3.2" fill="#c8324a"/><circle cx="124.4" cy="201.8" r="3.2" fill="#c8324a"/><text x="158" y="178" font-size="15" text-anchor="start" fill="#1f2530">Svag negativ</text><text x="158" y="197" font-size="15" text-anchor="start" fill="#1f2530">korrelation</text><text x="158" y="218" font-size="15" text-anchor="start" fill="#1f2530"><tspan font-style="italic">r</tspan> ≈ −0,5</text><path d="M 8,268 V 368 H 140" fill="none" stroke="#1f2530" stroke-width="1.5"/><polygon points="8,260 3.5,269 12.5,269" fill="#1f2530"/><polygon points="148,368 139,363.5 139,372.5" fill="#1f2530"/><circle cx="20.2" cy="304.9" r="3.2" fill="#c8324a"/><circle cx="30.6" cy="324.7" r="3.2" fill="#c8324a"/><circle cx="38.5" cy="346.4" r="3.2" fill="#c8324a"/><circle cx="43.8" cy="284.6" r="3.2" fill="#c8324a"/><circle cx="52.8" cy="324.8" r="3.2" fill="#c8324a"/><circle cx="57.7" cy="341.7" r="3.2" fill="#c8324a"/><circle cx="65.8" cy="316.9" r="3.2" fill="#c8324a"/><circle cx="73.9" cy="280.7" r="3.2" fill="#c8324a"/><circle cx="81.3" cy="300.6" r="3.2" fill="#c8324a"/><circle cx="90" cy="329.5" r="3.2" fill="#c8324a"/><circle cx="98.5" cy="300.7" r="3.2" fill="#c8324a"/><circle cx="104.4" cy="312.6" r="3.2" fill="#c8324a"/><circle cx="109.9" cy="325.5" r="3.2" fill="#c8324a"/><circle cx="117.4" cy="338.3" r="3.2" fill="#c8324a"/><circle cx="125.2" cy="308" r="3.2" fill="#c8324a"/><text x="158" y="306" font-size="15" text-anchor="start" fill="#1f2530">Ingen</text><text x="158" y="325" font-size="15" text-anchor="start" fill="#1f2530">korrelation</text><text x="158" y="346" font-size="15" text-anchor="start" fill="#1f2530"><tspan font-style="italic">r</tspan> ≈ 0</text></svg>
:::

De fyra regressionsmodellernas kurvor:

::: figur
<svg class="dia-bred" viewBox="0 2 560 159" width="661" height="188" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="Fyra diagram. En rät linje. Två exponentialkurvor, en som stiger allt brantare och en som faller allt långsammare, och ingen av dem når noll. Två potenskurvor som båda börjar i origo. En parabel som först faller och sedan stiger."><path d="M 8,12 V 110 H 120" fill="none" stroke="#1f2530" stroke-width="1.5"/><polygon points="8,4 3.5,13 12.5,13" fill="#1f2530"/><polygon points="128,110 119,105.5 119,114.5" fill="#1f2530"/><path d="M 8,90 L 10.2,88.9 L 12.4,87.8 L 14.6,86.7 L 16.8,85.6 L 19,84.5 L 21.2,83.4 L 23.4,82.3 L 25.6,81.2 L 27.8,80.1 L 30,79 L 32.2,77.9 L 34.4,76.8 L 36.6,75.7 L 38.8,74.6 L 41,73.5 L 43.2,72.4 L 45.4,71.3 L 47.6,70.2 L 49.8,69.1 L 52,68 L 54.2,66.9 L 56.4,65.8 L 58.6,64.7 L 60.8,63.6 L 63,62.5 L 65.2,61.4 L 67.4,60.3 L 69.6,59.2 L 71.8,58.1 L 74,57 L 76.2,55.9 L 78.4,54.8 L 80.6,53.7 L 82.8,52.6 L 85,51.5 L 87.2,50.4 L 89.4,49.3 L 91.6,48.2 L 93.8,47.1 L 96,46 L 98.2,44.9 L 100.4,43.8 L 102.6,42.7 L 104.8,41.6 L 107,40.5 L 109.2,39.4 L 111.4,38.3 L 113.6,37.2 L 115.8,36.1 L 118,35" fill="none" stroke="#2563c9" stroke-width="2.2"/><text x="64" y="132" font-size="15" text-anchor="middle" fill="#1f2530" font-weight="600">Linjär</text><text x="64" y="154" font-size="15" text-anchor="middle" fill="#1f2530"><tspan font-style="italic">y</tspan> = <tspan font-style="italic">kx</tspan> + <tspan font-style="italic">m</tspan></text><path d="M 145,12 V 110 H 257" fill="none" stroke="#1f2530" stroke-width="1.5"/><polygon points="145,4 140.5,13 149.5,13" fill="#1f2530"/><polygon points="265,110 256,105.5 256,114.5" fill="#1f2530"/><path d="M 145,100 L 147.1,99.6 L 149.2,99.1 L 151.3,98.7 L 153.4,98.2 L 155.4,97.7 L 157.5,97.2 L 159.6,96.6 L 161.7,96 L 163.8,95.5 L 165.9,94.8 L 168,94.2 L 170.1,93.5 L 172.2,92.8 L 174.3,92.1 L 176.3,91.3 L 178.4,90.5 L 180.5,89.7 L 182.6,88.8 L 184.7,87.9 L 186.8,87 L 188.9,86 L 191,85 L 193.1,83.9 L 195.2,82.8 L 197.3,81.7 L 199.3,80.5 L 201.4,79.2 L 203.5,77.9 L 205.6,76.6 L 207.7,75.1 L 209.8,73.6 L 211.9,72.1 L 214,70.5 L 216.1,68.8 L 218.2,67.1 L 220.2,65.2 L 222.3,63.3 L 224.4,61.3 L 226.5,59.3 L 228.6,57.1 L 230.7,54.9 L 232.8,52.5 L 234.9,50.1 L 237,47.5 L 239.1,44.9 L 241.1,42.1 L 243.2,39.2 L 245.3,36.2 L 247.4,33.1 L 249.5,29.8" fill="none" stroke="#2563c9" stroke-width="2.2"/><path d="M 145,38 L 147.2,42.2 L 149.4,46.1 L 151.6,49.8 L 153.8,53.3 L 156,56.6 L 158.2,59.7 L 160.4,62.6 L 162.6,65.4 L 164.8,68 L 167,70.4 L 169.2,72.7 L 171.4,74.9 L 173.6,76.9 L 175.8,78.8 L 178,80.6 L 180.2,82.3 L 182.4,83.9 L 184.6,85.5 L 186.8,86.9 L 189,88.2 L 191.2,89.5 L 193.4,90.7 L 195.6,91.8 L 197.8,92.9 L 200,93.8 L 202.2,94.8 L 204.4,95.7 L 206.6,96.5 L 208.8,97.3 L 211,98 L 213.2,98.7 L 215.4,99.4 L 217.6,100 L 219.8,100.6 L 222,101.1 L 224.2,101.6 L 226.4,102.1 L 228.6,102.6 L 230.8,103 L 233,103.4 L 235.2,103.8 L 237.4,104.2 L 239.6,104.5 L 241.8,104.8 L 244,105.1 L 246.2,105.4 L 248.4,105.7 L 250.6,105.9 L 252.8,106.2 L 255,106.4" fill="none" stroke="#c8324a" stroke-width="2.2"/><text x="201" y="132" font-size="15" text-anchor="middle" fill="#1f2530" font-weight="600">Exponentiell</text><text x="201" y="154" font-size="15" text-anchor="middle" fill="#1f2530"><tspan font-style="italic">y</tspan> = <tspan font-style="italic">C</tspan> · <tspan font-style="italic">a</tspan><tspan font-style="italic" font-size="11" dy="-6">x</tspan></text><path d="M 282,12 V 110 H 394" fill="none" stroke="#1f2530" stroke-width="1.5"/><polygon points="282,4 277.5,13 286.5,13" fill="#1f2530"/><polygon points="402,110 393,105.5 393,114.5" fill="#1f2530"/><path d="M 282,110 L 284.1,110 L 286.2,109.9 L 288.3,109.7 L 290.4,109.5 L 292.6,109.2 L 294.7,108.8 L 296.8,108.4 L 298.9,107.9 L 301,107.3 L 303.1,106.7 L 305.2,106 L 307.3,105.2 L 309.5,104.4 L 311.6,103.5 L 313.7,102.5 L 315.8,101.5 L 317.9,100.4 L 320,99.3 L 322.1,98 L 324.2,96.7 L 326.4,95.4 L 328.5,93.9 L 330.6,92.4 L 332.7,90.9 L 334.8,89.3 L 336.9,87.6 L 339,85.8 L 341.1,84 L 343.2,82.1 L 345.4,80.1 L 347.5,78.1 L 349.6,76 L 351.7,73.9 L 353.8,71.6 L 355.9,69.4 L 358,67 L 360.1,64.6 L 362.3,62.1 L 364.4,59.5 L 366.5,56.9 L 368.6,54.2 L 370.7,51.5 L 372.8,48.7 L 374.9,45.8 L 377,42.8 L 379.2,39.8 L 381.3,36.7 L 383.4,33.6 L 385.5,30.3 L 387.6,27.1" fill="none" stroke="#2563c9" stroke-width="2.2"/><path d="M 282,110 L 284.2,101.8 L 286.4,98.4 L 288.6,95.8 L 290.8,93.6 L 293,91.6 L 295.2,89.9 L 297.4,88.2 L 299.6,86.7 L 301.8,85.3 L 304,84 L 306.2,82.7 L 308.4,81.5 L 310.6,80.4 L 312.8,79.2 L 315,78.2 L 317.2,77.1 L 319.4,76.1 L 321.6,75.1 L 323.8,74.2 L 326,73.2 L 328.2,72.3 L 330.4,71.4 L 332.6,70.6 L 334.8,69.7 L 337,68.9 L 339.2,68.1 L 341.4,67.3 L 343.6,66.5 L 345.8,65.7 L 348,65 L 350.2,64.2 L 352.4,63.5 L 354.6,62.8 L 356.8,62.1 L 359,61.4 L 361.2,60.7 L 363.4,60 L 365.6,59.3 L 367.8,58.7 L 370,58 L 372.2,57.4 L 374.4,56.7 L 376.6,56.1 L 378.8,55.5 L 381,54.8 L 383.2,54.2 L 385.4,53.6 L 387.6,53 L 389.8,52.4 L 392,51.9" fill="none" stroke="#c8324a" stroke-width="2.2"/><text x="338" y="132" font-size="15" text-anchor="middle" fill="#1f2530" font-weight="600">Potens</text><text x="338" y="154" font-size="15" text-anchor="middle" fill="#1f2530"><tspan font-style="italic">y</tspan> = <tspan font-style="italic">C</tspan> · <tspan font-style="italic">x</tspan><tspan font-style="italic" font-size="11" dy="-6">a</tspan></text><path d="M 419,12 V 110 H 531" fill="none" stroke="#1f2530" stroke-width="1.5"/><polygon points="419,4 414.5,13 423.5,13" fill="#1f2530"/><polygon points="539,110 530,105.5 530,114.5" fill="#1f2530"/><path d="M 419,32.6 L 421.1,37.6 L 423.2,42.4 L 425.3,46.9 L 427.4,51.3 L 429.6,55.4 L 431.7,59.4 L 433.8,63.2 L 435.9,66.7 L 438,70 L 440.1,73.2 L 442.2,76.1 L 444.3,78.9 L 446.5,81.4 L 448.6,83.7 L 450.7,85.9 L 452.8,87.8 L 454.9,89.5 L 457,91 L 459.1,92.4 L 461.2,93.5 L 463.4,94.4 L 465.5,95.1 L 467.6,95.6 L 469.7,95.9 L 471.8,96 L 473.9,95.9 L 476,95.6 L 478.1,95.1 L 480.2,94.4 L 482.4,93.5 L 484.5,92.4 L 486.6,91 L 488.7,89.5 L 490.8,87.8 L 492.9,85.9 L 495,83.7 L 497.1,81.4 L 499.3,78.9 L 501.4,76.1 L 503.5,73.2 L 505.6,70 L 507.7,66.7 L 509.8,63.2 L 511.9,59.4 L 514,55.4 L 516.2,51.3 L 518.3,46.9 L 520.4,42.4 L 522.5,37.6 L 524.6,32.6" fill="none" stroke="#2563c9" stroke-width="2.2"/><text x="475" y="132" font-size="15" text-anchor="middle" fill="#1f2530" font-weight="600">Polynom</text><text x="475" y="154" font-size="15" text-anchor="middle" fill="#1f2530"><tspan font-style="italic">y</tspan> = <tspan font-style="italic">ax</tspan><tspan font-size="11" dy="-6">2</tspan><tspan dy="6"> + <tspan font-style="italic">bx</tspan> + <tspan font-style="italic">c</tspan></tspan></text></svg><svg class="dia-smal" style="display:none" viewBox="0 2 272 327" width="286" height="343" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="Fyra diagram. En rät linje. Två exponentialkurvor, en som stiger allt brantare och en som faller allt långsammare, och ingen av dem når noll. Två potenskurvor som båda börjar i origo. En parabel som först faller och sedan stiger."><path d="M 8,12 V 110 H 120" fill="none" stroke="#1f2530" stroke-width="1.5"/><polygon points="8,4 3.5,13 12.5,13" fill="#1f2530"/><polygon points="128,110 119,105.5 119,114.5" fill="#1f2530"/><path d="M 8,90 L 10.2,88.9 L 12.4,87.8 L 14.6,86.7 L 16.8,85.6 L 19,84.5 L 21.2,83.4 L 23.4,82.3 L 25.6,81.2 L 27.8,80.1 L 30,79 L 32.2,77.9 L 34.4,76.8 L 36.6,75.7 L 38.8,74.6 L 41,73.5 L 43.2,72.4 L 45.4,71.3 L 47.6,70.2 L 49.8,69.1 L 52,68 L 54.2,66.9 L 56.4,65.8 L 58.6,64.7 L 60.8,63.6 L 63,62.5 L 65.2,61.4 L 67.4,60.3 L 69.6,59.2 L 71.8,58.1 L 74,57 L 76.2,55.9 L 78.4,54.8 L 80.6,53.7 L 82.8,52.6 L 85,51.5 L 87.2,50.4 L 89.4,49.3 L 91.6,48.2 L 93.8,47.1 L 96,46 L 98.2,44.9 L 100.4,43.8 L 102.6,42.7 L 104.8,41.6 L 107,40.5 L 109.2,39.4 L 111.4,38.3 L 113.6,37.2 L 115.8,36.1 L 118,35" fill="none" stroke="#2563c9" stroke-width="2.2"/><text x="64" y="132" font-size="15" text-anchor="middle" fill="#1f2530" font-weight="600">Linjär</text><text x="64" y="154" font-size="15" text-anchor="middle" fill="#1f2530"><tspan font-style="italic">y</tspan> = <tspan font-style="italic">kx</tspan> + <tspan font-style="italic">m</tspan></text><path d="M 150,12 V 110 H 262" fill="none" stroke="#1f2530" stroke-width="1.5"/><polygon points="150,4 145.5,13 154.5,13" fill="#1f2530"/><polygon points="270,110 261,105.5 261,114.5" fill="#1f2530"/><path d="M 150,100 L 152.1,99.6 L 154.2,99.1 L 156.3,98.7 L 158.4,98.2 L 160.4,97.7 L 162.5,97.2 L 164.6,96.6 L 166.7,96 L 168.8,95.5 L 170.9,94.8 L 173,94.2 L 175.1,93.5 L 177.2,92.8 L 179.3,92.1 L 181.3,91.3 L 183.4,90.5 L 185.5,89.7 L 187.6,88.8 L 189.7,87.9 L 191.8,87 L 193.9,86 L 196,85 L 198.1,83.9 L 200.2,82.8 L 202.3,81.7 L 204.3,80.5 L 206.4,79.2 L 208.5,77.9 L 210.6,76.6 L 212.7,75.1 L 214.8,73.6 L 216.9,72.1 L 219,70.5 L 221.1,68.8 L 223.2,67.1 L 225.2,65.2 L 227.3,63.3 L 229.4,61.3 L 231.5,59.3 L 233.6,57.1 L 235.7,54.9 L 237.8,52.5 L 239.9,50.1 L 242,47.5 L 244.1,44.9 L 246.1,42.1 L 248.2,39.2 L 250.3,36.2 L 252.4,33.1 L 254.5,29.8" fill="none" stroke="#2563c9" stroke-width="2.2"/><path d="M 150,38 L 152.2,42.2 L 154.4,46.1 L 156.6,49.8 L 158.8,53.3 L 161,56.6 L 163.2,59.7 L 165.4,62.6 L 167.6,65.4 L 169.8,68 L 172,70.4 L 174.2,72.7 L 176.4,74.9 L 178.6,76.9 L 180.8,78.8 L 183,80.6 L 185.2,82.3 L 187.4,83.9 L 189.6,85.5 L 191.8,86.9 L 194,88.2 L 196.2,89.5 L 198.4,90.7 L 200.6,91.8 L 202.8,92.9 L 205,93.8 L 207.2,94.8 L 209.4,95.7 L 211.6,96.5 L 213.8,97.3 L 216,98 L 218.2,98.7 L 220.4,99.4 L 222.6,100 L 224.8,100.6 L 227,101.1 L 229.2,101.6 L 231.4,102.1 L 233.6,102.6 L 235.8,103 L 238,103.4 L 240.2,103.8 L 242.4,104.2 L 244.6,104.5 L 246.8,104.8 L 249,105.1 L 251.2,105.4 L 253.4,105.7 L 255.6,105.9 L 257.8,106.2 L 260,106.4" fill="none" stroke="#c8324a" stroke-width="2.2"/><text x="206" y="132" font-size="15" text-anchor="middle" fill="#1f2530" font-weight="600">Exponentiell</text><text x="206" y="154" font-size="15" text-anchor="middle" fill="#1f2530"><tspan font-style="italic">y</tspan> = <tspan font-style="italic">C</tspan> · <tspan font-style="italic">a</tspan><tspan font-style="italic" font-size="11" dy="-6">x</tspan></text><path d="M 8,178 V 276 H 120" fill="none" stroke="#1f2530" stroke-width="1.5"/><polygon points="8,170 3.5,179 12.5,179" fill="#1f2530"/><polygon points="128,276 119,271.5 119,280.5" fill="#1f2530"/><path d="M 8,276 L 10.1,276 L 12.2,275.9 L 14.3,275.7 L 16.4,275.5 L 18.6,275.2 L 20.7,274.8 L 22.8,274.4 L 24.9,273.9 L 27,273.3 L 29.1,272.7 L 31.2,272 L 33.3,271.2 L 35.5,270.4 L 37.6,269.5 L 39.7,268.5 L 41.8,267.5 L 43.9,266.4 L 46,265.3 L 48.1,264 L 50.2,262.7 L 52.4,261.4 L 54.5,259.9 L 56.6,258.4 L 58.7,256.9 L 60.8,255.3 L 62.9,253.6 L 65,251.8 L 67.1,250 L 69.2,248.1 L 71.4,246.1 L 73.5,244.1 L 75.6,242 L 77.7,239.9 L 79.8,237.6 L 81.9,235.4 L 84,233 L 86.1,230.6 L 88.3,228.1 L 90.4,225.5 L 92.5,222.9 L 94.6,220.2 L 96.7,217.5 L 98.8,214.7 L 100.9,211.8 L 103,208.8 L 105.2,205.8 L 107.3,202.7 L 109.4,199.6 L 111.5,196.3 L 113.6,193.1" fill="none" stroke="#2563c9" stroke-width="2.2"/><path d="M 8,276 L 10.2,267.8 L 12.4,264.4 L 14.6,261.8 L 16.8,259.6 L 19,257.6 L 21.2,255.9 L 23.4,254.2 L 25.6,252.7 L 27.8,251.3 L 30,250 L 32.2,248.7 L 34.4,247.5 L 36.6,246.4 L 38.8,245.2 L 41,244.2 L 43.2,243.1 L 45.4,242.1 L 47.6,241.1 L 49.8,240.2 L 52,239.2 L 54.2,238.3 L 56.4,237.4 L 58.6,236.6 L 60.8,235.7 L 63,234.9 L 65.2,234.1 L 67.4,233.3 L 69.6,232.5 L 71.8,231.7 L 74,231 L 76.2,230.2 L 78.4,229.5 L 80.6,228.8 L 82.8,228.1 L 85,227.4 L 87.2,226.7 L 89.4,226 L 91.6,225.3 L 93.8,224.7 L 96,224 L 98.2,223.4 L 100.4,222.7 L 102.6,222.1 L 104.8,221.5 L 107,220.8 L 109.2,220.2 L 111.4,219.6 L 113.6,219 L 115.8,218.4 L 118,217.9" fill="none" stroke="#c8324a" stroke-width="2.2"/><text x="64" y="298" font-size="15" text-anchor="middle" fill="#1f2530" font-weight="600">Potens</text><text x="64" y="320" font-size="15" text-anchor="middle" fill="#1f2530"><tspan font-style="italic">y</tspan> = <tspan font-style="italic">C</tspan> · <tspan font-style="italic">x</tspan><tspan font-style="italic" font-size="11" dy="-6">a</tspan></text><path d="M 150,178 V 276 H 262" fill="none" stroke="#1f2530" stroke-width="1.5"/><polygon points="150,170 145.5,179 154.5,179" fill="#1f2530"/><polygon points="270,276 261,271.5 261,280.5" fill="#1f2530"/><path d="M 150,198.6 L 152.1,203.6 L 154.2,208.4 L 156.3,212.9 L 158.4,217.3 L 160.6,221.4 L 162.7,225.4 L 164.8,229.2 L 166.9,232.7 L 169,236 L 171.1,239.2 L 173.2,242.1 L 175.3,244.9 L 177.5,247.4 L 179.6,249.7 L 181.7,251.9 L 183.8,253.8 L 185.9,255.5 L 188,257 L 190.1,258.4 L 192.2,259.5 L 194.4,260.4 L 196.5,261.1 L 198.6,261.6 L 200.7,261.9 L 202.8,262 L 204.9,261.9 L 207,261.6 L 209.1,261.1 L 211.2,260.4 L 213.4,259.5 L 215.5,258.4 L 217.6,257 L 219.7,255.5 L 221.8,253.8 L 223.9,251.9 L 226,249.7 L 228.1,247.4 L 230.3,244.9 L 232.4,242.1 L 234.5,239.2 L 236.6,236 L 238.7,232.7 L 240.8,229.2 L 242.9,225.4 L 245,221.4 L 247.2,217.3 L 249.3,212.9 L 251.4,208.4 L 253.5,203.6 L 255.6,198.6" fill="none" stroke="#2563c9" stroke-width="2.2"/><text x="206" y="298" font-size="15" text-anchor="middle" fill="#1f2530" font-weight="600">Polynom</text><text x="206" y="320" font-size="15" text-anchor="middle" fill="#1f2530"><tspan font-style="italic">y</tspan> = <tspan font-style="italic">ax</tspan><tspan font-size="11" dy="-6">2</tspan><tspan dy="6"> + <tspan font-style="italic">bx</tspan> + <tspan font-style="italic">c</tspan></tspan></text></svg>
:::

## Inför provet

- Kan du bestämma medelvärde, median och typvärde ur en lista och ur en frekvenstabell?
- Kan du avgöra vilket lägesmått som passar bäst och motivera valet?
- Kan du räkna baklänges från ett medelvärde till summan av värdena?
- Kan du uppskatta medelvärdet ur ett histogram med hjälp av klassmitterna, och vet du
  varför det blir en uppskattning?
- Kan du bestämma variationsbredd, kvartiler och kvartilavstånd för hand, både när antalet
  värden är udda och när det är jämnt?
- Kan du rita och tolka ett lådagram?
- Kan du förklara vad till exempel $p_{90}$ betyder och räkna med percentiler?
- Kan du ta fram lägesmått, spridningsmått, percentiler och lådagram i GeoGebra?
- Kan du förklara vad standardavvikelsen visar, räkna ut den med formeln och välja mellan
  $\sigma$ och $s$?
- Kan du använda normalfördelningens procentsatser för att räkna ut andelar?
- Kan du använda ett digitalt verktyg för att räkna ut en andel, och för att räkna ut en
  gräns när andelen är känd?
- Kan du bestämma en regressionslinje och tolka dess lutning?
- Kan du tolka korrelationskoefficienten $r$?
- Kan du förklara varför extrapolering är osäker, och varför korrelation inte visar vad
  som är orsak?
- Kan du avgöra om en tabell beskrivs av en linjär eller en exponentiell modell?
- Kan du välja regressionsmodell med hjälp av förklaringsgraden $r^2$ och bedöma om
  modellen är rimlig?
