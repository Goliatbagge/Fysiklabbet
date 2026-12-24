---
id: ma2a-5.S
title: Sammanfattning
course: Matematik nivå 2a
chapter: Statistik
chapterNumber: 5
section: '5.S'
---

# Sammanfattning: Statistik

Kapitlet började med lägesmått, alltså ett enda tal som beskriver många värden, och med
histogram. Sedan har du beskrivit hur utspridda värdena är med variationsbredd, kvartiler,
percentiler, lådagram och standardavvikelse. Med medelvärdet och standardavvikelsen har du
räknat på normalfördelade värden, för hand och med GeoGebra. Till sist har du granskat
statistik som andra har gjort.

## Begrepp att kunna

**Lägesmått och diagram**

- **medelvärde**: summan av värdena dividerad med antalet värden. Skrivs $\bar{x}$.
- **median**: det mittersta värdet när värdena står i storleksordning.
- **typvärde**: det värde som förekommer flest gånger.
- **extremvärde**: ett värde som ligger långt från de andra.
- **klass**: en grupp av värden. Klassen $3 \leq x < 4$ är från och med 3, men inte 4.
- **histogram**: ett diagram med en stapel för varje klass. Staplarna står tätt.
- **klassmitt**: värdet mitt i klassen.

**Spridning**

- **variationsbredd**: skillnaden mellan det största och det minsta värdet.
- **kvartiler**: $Q_1$, medianen och $Q_3$. De delar värdena i fyra ungefär lika stora delar.
- **kvartilavstånd**: skillnaden $Q_3 - Q_1$.
- **percentil**: $p_{90}$ är det värde som 90 % av värdena är mindre än.
- **lådagram**: visar det minsta värdet, $Q_1$, medianen, $Q_3$ och det största värdet på en
  tallinje.
- **standardavvikelse**: visar hur långt från medelvärdet värdena brukar ligga. Den har samma
  enhet som värdena.

**Undersökningar**

- **population**: hela gruppen som undersökningen handlar om.
- **totalundersökning**: alla i gruppen undersöks. Standardavvikelsen skrivs $\sigma$ (sigma).
- **stickprov**: bara några i gruppen undersöks. Standardavvikelsen skrivs $s$.
- **procentenhet**: skillnaden mellan två procenttal. Från 20 % till 25 % är 5 procentenheter.

**Normalfördelning**

- **normalfördelat**: de flesta värdena ligger nära medelvärdet, och färre ligger långt bort.
- **normalfördelningskurva**: en klockformad kurva som är symmetrisk kring medelvärdet $\mu$
  (my).

## Regler och metoder

::: formel "Räkna ut lägesmåtten"
Sex personer på en kurs är 15, 18, 18, 19, 20 och 72 år.

- **Medelvärdet:** summan är $15 + 18 + 18 + 19 + 20 + 72 = 162$, och $\dfrac{162}{6} = 27$ år
- **Medianen:** antalet är jämnt, så vi tar medelvärdet av de två mittersta:
  $\dfrac{18 + 19}{2} = 18{,}5$ år
- **Typvärdet:** 18 år

Utan extremvärdet 72 är medelvärdet 18 år och medianen 18 år. Extremvärdet drar alltså upp
medelvärdet mycket, men medianen bara lite. Här beskriver medianen gruppen bäst.
:::

::: formel "Medelvärde ur ett histogram"
Tabellen visar hur långa 20 låtar är, i minuter:

| Klass | Klassmitt | Antal |
|---|---|---|
| $2 \leq x < 3$ | 2,5 | 4 |
| $3 \leq x < 4$ | 3,5 | 10 |
| $4 \leq x < 5$ | 4,5 | 5 |
| $5 \leq x < 6$ | 5,5 | 1 |

1. **Räkna ut klassmitten.** Den är medelvärdet av klassens gränser:
   $\dfrac{3 + 4}{2} = 3{,}5$
2. **Multiplicera** varje klassmitt med antalet: $2{,}5 \cdot 4 = 10$, $3{,}5 \cdot 10 = 35$,
   $4{,}5 \cdot 5 = 22{,}5$ och $5{,}5 \cdot 1 = 5{,}5$
3. **Addera:** $10 + 35 + 22{,}5 + 5{,}5 = 73$
4. **Dividera** med antalet värden: $\dfrac{73}{20} = 3{,}65$

Medelvärdet är ungefär 3,65 minuter. Det är en uppskattning, eftersom vi inte vet de exakta
värdena.
:::

::: formel "Klassen där medianen ligger"
Med de 20 låtarna är de två mittersta värdena nummer 10 och 11.

1. Den första klassen har 4 värden.
2. De två första klasserna har $4 + 10 = 14$ värden.

Nummer 10 och 11 ligger alltså i den andra klassen. Medianen ligger i klassen $3 \leq x < 4$.
:::

::: formel "Räkna baklänges från lägesmåtten"
Fyra tal har medelvärdet 9, medianen 8 och variationsbredden 10. Vilket är det minsta och vilket
är det största talet?

1. **Medelvärdet ger summan** av alla talen: $4 \cdot 9 = 36$
2. **Medianen ger summan av de två mittersta:** $2 \cdot 8 = 16$
3. **Resten** är det minsta och det största talet tillsammans: $36 - 16 = 20$
4. **Variationsbredden ger en ekvation.** Är det minsta talet $x$ är det största $x + 10$:

$$
\begin{aligned}
x + (x + 10) &= 20 \\
2x + 10 &= 20 \\
2x &= 10 \\
x &= 5
\end{aligned}
$$

Det minsta talet är 5 och det största är $5 + 10 = 15$.

Kontroll: talen kan till exempel vara 5, 7, 9 och 15. Summan är 36 och medianen är 8.

**Typvärdet** finns med minst två gånger. Det kan också hjälpa dig att fylla i talen.
:::

::: formel "Variationsbredd och kvartiler"
Skriv värdena i storleksordning och bestäm medianen. Dela sedan i en nedre och en övre halva.

**Udda antal:** 3, 6, 7, 10, 12, 15, 19

- Medianen är 10. Den räknas inte med i någon av halvorna.
- $Q_1$ är medianen av 3, 6 och 7. Alltså är $Q_1 = 6$.
- $Q_3$ är medianen av 12, 15 och 19. Alltså är $Q_3 = 15$.
- Kvartilavståndet är $15 - 6 = 9$.

**Jämnt antal:** 2, 4, 6, 9, 11, 14, 18, 21

- Medianen är $\dfrac{9 + 11}{2} = 10$. Alla värden är med i halvorna.
- $Q_1$ är medianen av 2, 4, 6 och 9: $\dfrac{4 + 6}{2} = 5$
- $Q_3$ är medianen av 11, 14, 18 och 21: $\dfrac{14 + 18}{2} = 16$
- Kvartilavståndet är $16 - 5 = 11$.
- Variationsbredden är $21 - 2 = 19$.
:::

::: formel "Läsa ett lådagram"
- **Hela längden** är variationsbredden. **Lådans längd** är kvartilavståndet.
- **Varje del** innehåller ungefär 25 % av värdena. Lådan innehåller ungefär hälften.
- **En lång del** betyder att värdena är utspridda, inte att de är fler.
- **Jämföra två lådagram:** jämför medianerna för att se vilka värden som brukar vara störst.
  Jämför variationsbredden eller kvartilavståndet för att se vilka som är jämnast.
:::

::: formel "Percentiler"
- Kvartilerna och medianen är percentiler: $Q_1 = p_{25}$, medianen är $p_{50}$ och
  $Q_3 = p_{75}$.
- **Ungefär 90 % av värdena är mindre än $p_{90}$, och ungefär 10 % är större.** Av 40 värden är
  det $0{,}10 \cdot 40 = 4$ som är större.
- Mellan $p_{25}$ och $p_{90}$ ligger ungefär $90 - 25 = 65$ procent av värdena.
:::

::: formel "Standardavvikelse"
- **Jämföra:** 48, 50 och 52 ligger närmare sitt medelvärde än 40, 50 och 60. De har alltså
  mindre standardavvikelse. Minst standardavvikelse betyder jämnast värden.
- **Alla värden ökar lika mycket:** medelvärdet ökar, men standardavvikelsen är oförändrad.
  Värdena ligger lika långt från medelvärdet som förut.
- **Alla värden är lika stora:** standardavvikelsen är 0.
- **$\sigma$ eller $s$?** Välj $\sigma$ när hela gruppen undersöks och $s$ när det är ett
  stickprov. $s$ är lite större än $\sigma$. Säger uppgiften inget om ett stickprov använder vi
  $\sigma$.

**I GeoGebra:**

1. Välj *Perspektiv* och sedan *Kalkylblad*. Skriv värdena i en kolumn, med decimalpunkt.
2. Markera värdena och välj *Envariabelanalys*.
3. Klicka på ”Visa statistik”. Kontrollera att antalet $n$ stämmer.
4. Läs av medelvärdet vid Medel och standardavvikelsen vid $\sigma$ eller $s$.
:::

::: formel "Räkna med normalfördelningen"
På varje sida om medelvärdet är andelarna 34,1 %, 13,6 % och 2,3 %. Tillsammans är de 50 %.

Restiden med ett tåg är normalfördelad med medelvärdet 200 minuter och standardavvikelsen 10
minuter.

1. **Rita kurvan** och skriv 200 under toppen.
2. **Gå ett steg på 10 i taget** åt båda hållen: 180, 190, 200, 210 och 220.
3. **Markera området och addera andelarna:**
   - Mellan 180 och 200 minuter: $13{,}6\ \% + 34{,}1\ \% = 47{,}7\ \%$
   - Mer än 210 minuter: $13{,}6\ \% + 2{,}3\ \% = 15{,}9\ \%$
   - Mindre än 210 minuter: $50\ \% + 34{,}1\ \% = 84{,}1\ \%$
4. **Räkna ut antalet** om det är det som söks. Av 300 resor tar
   $0{,}159 \cdot 300 = 47{,}7$, alltså ungefär 48 resor, mer än 210 minuter.
:::

::: formel "Räkna baklänges i en normalfördelning"
Ett normalfördelat material har medelvärdet 60, och 2,3 % av värdena är större än 70. Vi söker
standardavvikelsen.

1. **Vilken gräns ger andelen?** Över $\mu + 2\sigma$ ligger 2,3 %. Alltså är 70 två
   standardavvikelser över medelvärdet.
2. **Räkna ut avståndet** till medelvärdet: $70 - 60 = 10$
3. **Dividera** med antalet standardavvikelser: $\sigma = \dfrac{10}{2} = 5$

Kontroll: $60 + 2 \cdot 5 = 70$.
:::

::: formel "Normalfördelning med GeoGebra"
När gränsen inte ligger ett helt antal standardavvikelser från medelvärdet behövs ett digitalt
verktyg.

1. Välj *Perspektiv* och sedan *Sannolikhet*.
2. Skriv medelvärdet vid $\mu$ och standardavvikelsen vid $\sigma$, med decimalpunkt.
3. Välj knapp efter frågan:
   - **Öppet åt vänster:** mindre än
   - **Intervall:** mellan två gränser
   - **Intervallkomplement:** utanför två gränser
   - **Öppet åt höger:** större än
4. **Söks andelen** skriver du gränsen. **Söks gränsen** skriver du andelen efter
   likhetstecknet.

Med $\mu = 200$ och $\sigma = 10$ ger GeoGebra $P(X \leq 205) = 0{,}6915$. Ungefär 69 % av resorna
tar alltså högst 205 minuter.
:::

::: formel "Granska statistik"
- **Vem och vilka?** Vem har gjort undersökningen? Hur många har svarat, och liknar de hela
  populationen?
- **Diagrammet:** börjar axeln på 0, och vilken tid visas? Räkna ut den verkliga ändringen. Från
  100 till 108 är ökningen $\dfrac{8}{100} = 8\ \%$. Börjar axeln på 98 ser den andra stapeln ändå
  fem gånger så hög ut, eftersom $108 - 98 = 10$ och $100 - 98 = 2$.
- **Procent av vad?** Från 20 % till 25 % är 5 procentenheter, men i procent är ökningen
  $\dfrac{5}{20} = 25\ \%$. Fråga också efter antalen.
- **Lägesmått och spridning:** drar ett extremvärde i väg medelvärdet? Hur utspridda är värdena?
- **Samband är inte samma sak som orsak.** Grupperna kan vara olika från början, eller så påverkar
  något tredje båda.
:::

::: formel "Medelvärde för två grupper"
En grupp på 20 personer har medelvärdet 6 poäng, och en grupp på 5 personer har medelvärdet 16
poäng.

1. Räkna ut summan i varje grupp: $20 \cdot 6 = 120$ och $5 \cdot 16 = 80$
2. Addera summorna: $120 + 80 = 200$
3. Dividera med alla 25 personerna: $\dfrac{200}{25} = 8$

Medelvärdet för alla är 8 poäng. Den större gruppen påverkar mest.
:::

## Lätt att göra fel

- **Medianen utan ordning:** värdena måste stå i storleksordning först.
- **Medianen med i halvorna:** vid udda antal räknas medianen inte med när kvartilerna bestäms.
- **En lång del i lådagrammet:** den har inte fler värden än de andra delarna. Värdena är bara mer
  utspridda.
- **Klassens gräns i stället för mitten:** räkna med klassmitten, till exempel 3,5 för klassen
  $3 \leq x < 4$.
- **Glömt antalet i klassen:** medelvärdet av klassmitterna är inte medelvärdet av värdena. Varje
  klassmitt ska multipliceras med antalet.
- **$p_{90}$ är inte 90:** $p_{90}$ är ett värde, till exempel en längd eller en lön.
- **$\sigma$ och $s$ förväxlade:** läs om det är hela gruppen eller ett stickprov.
- **Decimalkomma i GeoGebra:** skriv decimaltal med punkt, annars blir värdena fel.
- **Glömt halva kurvan:** andelen som är mindre än $\mu + \sigma$ är
  $50\ \% + 34{,}1\ \% = 84{,}1\ \%$, inte 34,1 %.
- **Medelvärdet av två medelvärden:** det stämmer bara när grupperna är lika stora.
- **Procent och procentenheter:** från 20 % till 25 % är ökningen inte 5 %, utan 5 procentenheter.

## Figurer värda att minnas

Andelarna i en normalfördelning:

::: figur
<svg viewBox="0 10 266.6 144" width="352" height="190" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="En normalfördelningskurva med markerade intervall: 34,1 procent mellan medelvärdet och en standardavvikelse åt vardera hållet, 13,6 procent mellan en och två standardavvikelser åt vardera hållet och 2,3 procent bortom två standardavvikelser åt vardera hållet."><style>.m5s-s{cursor:pointer;outline:none}.m5s-s .m5s-om,.m5s-s .m5s-lbl{opacity:0;transition:opacity .18s ease;pointer-events:none}.m5s-s:hover .m5s-om,.m5s-s:focus .m5s-om{opacity:.5}.m5s-s:hover .m5s-lbl,.m5s-s:focus .m5s-lbl{opacity:1}.m5s-s:hover .m5s-pc,.m5s-s:focus .m5s-pc{font-weight:600}</style><line x1="2" y1="132" x2="256.6" y2="132" stroke="#1f2530" stroke-width="1.4"/><polygon points="264.6,132 255.60000000000002,128 255.60000000000002,136" fill="#1f2530"/><path d="M 6,125.5 L 8,124.9 L 10,124.2 L 12,123.5 L 14,122.7 L 16,121.9 L 18,121 L 20,120 L 22,119 L 24,117.9 L 26,116.8 L 28,115.6 L 30,114.3 L 32,112.9 L 34,111.5 L 36,110 L 38,108.4 L 40,106.7 L 42,105 L 44,103.2 L 46,101.3 L 48,99.3 L 50,97.3 L 52,95.2 L 54,93 L 56,90.8 L 58,88.5 L 60,86.1 L 62,83.7 L 64,81.2 L 66,78.6 L 68,76.1 L 70,73.4 L 72,70.8 L 74,68.1 L 76,65.4 L 78,62.7 L 80,60 L 82,57.3 L 84,54.6 L 86,52 L 88,49.3 L 90,46.7 L 92,44.2 L 94,41.7 L 96,39.3 L 98,36.9 L 100,34.7 L 102,32.5 L 104,30.4 L 106,28.5 L 108,26.6 L 110,24.9 L 112,23.3 L 114,21.9 L 116,20.6 L 118,19.5 L 120,18.5 L 122,17.6 L 124,17 L 126,16.5 L 128,16.2 L 130,16 L 132,16 L 134,16.2 L 136,16.6 L 138,17.1 L 140,17.8 L 142,18.7 L 144,19.7 L 146,20.9 L 148,22.2 L 150,23.6 L 152,25.3 L 154,27 L 156,28.9 L 158,30.8 L 160,32.9 L 162,35.1 L 164,37.4 L 166,39.8 L 168,42.2 L 170,44.7 L 172,47.2 L 174,49.9 L 176,52.5 L 178,55.2 L 180,57.9 L 182,60.6 L 184,63.3 L 186,66 L 188,68.7 L 190,71.3 L 192,74 L 194,76.6 L 196,79.1 L 198,81.7 L 200,84.1 L 202,86.6 L 204,88.9 L 206,91.2 L 208,93.5 L 210,95.6 L 212,97.7 L 214,99.7 L 216,101.7 L 218,103.6 L 220,105.4 L 222,107.1 L 224,108.7 L 226,110.3 L 228,111.8 L 230,113.2 L 232,114.5 L 234,115.8 L 236,117 L 238,118.1 L 240,119.2 L 242,120.2 L 244,121.2 L 246,122 L 248,122.9 L 250,123.6 L 252,124.3 L 254,125 L 255.6,125.5" fill="none" stroke="#1f2530" stroke-width="1.8" stroke-linejoin="round"/><line x1="26.8" y1="116.3" x2="26.8" y2="132" stroke="#1f2530" stroke-width="1"/><line x1="78.8" y1="61.6" x2="78.8" y2="132" stroke="#1f2530" stroke-width="1"/><line x1="130.8" y1="16" x2="130.8" y2="132" stroke="#1f2530" stroke-width="1"/><line x1="182.8" y1="61.6" x2="182.8" y2="132" stroke="#1f2530" stroke-width="1"/><line x1="234.8" y1="116.3" x2="234.8" y2="132" stroke="#1f2530" stroke-width="1"/><g class="m5s-s" tabindex="0"><rect x="0" y="12" width="26.8" height="120" fill="transparent"/><g class="m5s-om"><path d="M 6,132 L 6,125.5 L 8,124.9 L 10,124.2 L 12,123.5 L 14,122.7 L 16,121.9 L 18,121 L 20,120 L 22,119 L 24,117.9 L 26,116.8 L 26.8,116.3 L 26.8,132 Z" fill="#8fb8d8" fill-opacity="1"/><path d="M 234.8,132 L 234.8,116.3 L 236.8,117.5 L 238.8,118.6 L 240.8,119.6 L 242.8,120.6 L 244.8,121.5 L 246.8,122.4 L 248.8,123.2 L 250.8,123.9 L 252.8,124.6 L 254.8,125.2 L 255.6,125.5 L 255.6,132 Z" fill="#8fb8d8" fill-opacity="1"/></g><text x="23.2" y="97" font-size="15" text-anchor="middle" fill="#1f2530" class="m5s-pc">2,3 %</text><g class="m5s-lbl"><text x="2" y="26" font-size="15" text-anchor="start" fill="#1f2530">Utanför</text><text x="2" y="43" font-size="15" text-anchor="start" fill="#1f2530"><tspan font-style="italic">μ</tspan> ± 2<tspan font-style="italic">σ</tspan>:</text><text x="2" y="60" font-size="15" text-anchor="start" fill="#1f2530" font-weight="600">4,6 %</text></g></g><g class="m5s-s" tabindex="0"><rect x="26.8" y="12" width="52" height="120" fill="transparent"/><g class="m5s-om"><path d="M 26.8,132 L 26.8,116.3 L 28.8,115.1 L 30.8,113.7 L 32.8,112.4 L 34.8,110.9 L 36.8,109.4 L 38.8,107.7 L 40.8,106.1 L 42.8,104.3 L 44.8,102.5 L 46.8,100.5 L 48.8,98.5 L 50.8,96.5 L 52.8,94.3 L 54.8,92.1 L 56.8,89.9 L 58.8,87.5 L 60.8,85.1 L 62.8,82.7 L 64.8,80.2 L 66.8,77.6 L 68.8,75 L 70.8,72.4 L 72.8,69.7 L 74.8,67 L 76.8,64.3 L 78.8,61.6 L 80.8,58.9 L 82.8,56.2 L 84.8,53.6 L 86.8,50.9 L 88.8,48.3 L 90.8,45.7 L 92.8,43.2 L 94.8,40.7 L 96.8,38.3 L 98.8,36 L 100.8,33.8 L 102.8,31.7 L 104.8,29.6 L 106.8,27.7 L 108.8,25.9 L 110.8,24.3 L 112.8,22.7 L 114.8,21.4 L 116.8,20.1 L 118.8,19 L 120.8,18.1 L 122.8,17.4 L 124.8,16.8 L 126.8,16.3 L 128.8,16.1 L 130.8,16 L 132.8,16.1 L 134.8,16.3 L 136.8,16.8 L 138.8,17.4 L 140.8,18.1 L 142.8,19 L 144.8,20.1 L 146.8,21.4 L 148.8,22.7 L 150.8,24.3 L 152.8,25.9 L 154.8,27.7 L 156.8,29.6 L 158.8,31.7 L 160.8,33.8 L 162.8,36 L 164.8,38.3 L 166.8,40.7 L 168.8,43.2 L 170.8,45.7 L 172.8,48.3 L 174.8,50.9 L 176.8,53.6 L 178.8,56.2 L 180.8,58.9 L 182.8,61.6 L 184.8,64.3 L 186.8,67 L 188.8,69.7 L 190.8,72.4 L 192.8,75 L 194.8,77.6 L 196.8,80.2 L 198.8,82.7 L 200.8,85.1 L 202.8,87.5 L 204.8,89.9 L 206.8,92.1 L 208.8,94.3 L 210.8,96.5 L 212.8,98.5 L 214.8,100.5 L 216.8,102.5 L 218.8,104.3 L 220.8,106.1 L 222.8,107.7 L 224.8,109.4 L 226.8,110.9 L 228.8,112.4 L 230.8,113.7 L 232.8,115.1 L 234.8,116.3 L 234.8,132 Z" fill="#8fb8d8" fill-opacity="1"/></g><text x="52.8" y="128" font-size="15" text-anchor="middle" fill="#1f2530" class="m5s-pc">13,6 %</text><g class="m5s-lbl"><text x="2" y="26" font-size="15" text-anchor="start" fill="#1f2530">Inom</text><text x="2" y="43" font-size="15" text-anchor="start" fill="#1f2530"><tspan font-style="italic">μ</tspan> ± 2<tspan font-style="italic">σ</tspan>:</text><text x="2" y="60" font-size="15" text-anchor="start" fill="#1f2530" font-weight="600">95,4 %</text></g></g><g class="m5s-s" tabindex="0"><rect x="78.8" y="12" width="52" height="120" fill="transparent"/><g class="m5s-om"><path d="M 78.8,132 L 78.8,61.6 L 80.8,58.9 L 82.8,56.2 L 84.8,53.6 L 86.8,50.9 L 88.8,48.3 L 90.8,45.7 L 92.8,43.2 L 94.8,40.7 L 96.8,38.3 L 98.8,36 L 100.8,33.8 L 102.8,31.7 L 104.8,29.6 L 106.8,27.7 L 108.8,25.9 L 110.8,24.3 L 112.8,22.7 L 114.8,21.4 L 116.8,20.1 L 118.8,19 L 120.8,18.1 L 122.8,17.4 L 124.8,16.8 L 126.8,16.3 L 128.8,16.1 L 130.8,16 L 132.8,16.1 L 134.8,16.3 L 136.8,16.8 L 138.8,17.4 L 140.8,18.1 L 142.8,19 L 144.8,20.1 L 146.8,21.4 L 148.8,22.7 L 150.8,24.3 L 152.8,25.9 L 154.8,27.7 L 156.8,29.6 L 158.8,31.7 L 160.8,33.8 L 162.8,36 L 164.8,38.3 L 166.8,40.7 L 168.8,43.2 L 170.8,45.7 L 172.8,48.3 L 174.8,50.9 L 176.8,53.6 L 178.8,56.2 L 180.8,58.9 L 182.8,61.6 L 182.8,132 Z" fill="#8fb8d8" fill-opacity="1"/></g><text x="104.8" y="98" font-size="15" text-anchor="middle" fill="#1f2530" class="m5s-pc">34,1 %</text><g class="m5s-lbl"><text x="2" y="26" font-size="15" text-anchor="start" fill="#1f2530">Inom</text><text x="2" y="43" font-size="15" text-anchor="start" fill="#1f2530"><tspan font-style="italic">μ</tspan> ± <tspan font-style="italic">σ</tspan>:</text><text x="2" y="60" font-size="15" text-anchor="start" fill="#1f2530" font-weight="600">68,2 %</text></g></g><g class="m5s-s" tabindex="0"><rect x="130.8" y="12" width="52" height="120" fill="transparent"/><g class="m5s-om"><path d="M 78.8,132 L 78.8,61.6 L 80.8,58.9 L 82.8,56.2 L 84.8,53.6 L 86.8,50.9 L 88.8,48.3 L 90.8,45.7 L 92.8,43.2 L 94.8,40.7 L 96.8,38.3 L 98.8,36 L 100.8,33.8 L 102.8,31.7 L 104.8,29.6 L 106.8,27.7 L 108.8,25.9 L 110.8,24.3 L 112.8,22.7 L 114.8,21.4 L 116.8,20.1 L 118.8,19 L 120.8,18.1 L 122.8,17.4 L 124.8,16.8 L 126.8,16.3 L 128.8,16.1 L 130.8,16 L 132.8,16.1 L 134.8,16.3 L 136.8,16.8 L 138.8,17.4 L 140.8,18.1 L 142.8,19 L 144.8,20.1 L 146.8,21.4 L 148.8,22.7 L 150.8,24.3 L 152.8,25.9 L 154.8,27.7 L 156.8,29.6 L 158.8,31.7 L 160.8,33.8 L 162.8,36 L 164.8,38.3 L 166.8,40.7 L 168.8,43.2 L 170.8,45.7 L 172.8,48.3 L 174.8,50.9 L 176.8,53.6 L 178.8,56.2 L 180.8,58.9 L 182.8,61.6 L 182.8,132 Z" fill="#8fb8d8" fill-opacity="1"/></g><text x="156.8" y="98" font-size="15" text-anchor="middle" fill="#1f2530" class="m5s-pc">34,1 %</text><g class="m5s-lbl"><text x="264.6" y="26" font-size="15" text-anchor="end" fill="#1f2530">Inom</text><text x="264.6" y="43" font-size="15" text-anchor="end" fill="#1f2530"><tspan font-style="italic">μ</tspan> ± <tspan font-style="italic">σ</tspan>:</text><text x="264.6" y="60" font-size="15" text-anchor="end" fill="#1f2530" font-weight="600">68,2 %</text></g></g><g class="m5s-s" tabindex="0"><rect x="182.8" y="12" width="52" height="120" fill="transparent"/><g class="m5s-om"><path d="M 26.8,132 L 26.8,116.3 L 28.8,115.1 L 30.8,113.7 L 32.8,112.4 L 34.8,110.9 L 36.8,109.4 L 38.8,107.7 L 40.8,106.1 L 42.8,104.3 L 44.8,102.5 L 46.8,100.5 L 48.8,98.5 L 50.8,96.5 L 52.8,94.3 L 54.8,92.1 L 56.8,89.9 L 58.8,87.5 L 60.8,85.1 L 62.8,82.7 L 64.8,80.2 L 66.8,77.6 L 68.8,75 L 70.8,72.4 L 72.8,69.7 L 74.8,67 L 76.8,64.3 L 78.8,61.6 L 80.8,58.9 L 82.8,56.2 L 84.8,53.6 L 86.8,50.9 L 88.8,48.3 L 90.8,45.7 L 92.8,43.2 L 94.8,40.7 L 96.8,38.3 L 98.8,36 L 100.8,33.8 L 102.8,31.7 L 104.8,29.6 L 106.8,27.7 L 108.8,25.9 L 110.8,24.3 L 112.8,22.7 L 114.8,21.4 L 116.8,20.1 L 118.8,19 L 120.8,18.1 L 122.8,17.4 L 124.8,16.8 L 126.8,16.3 L 128.8,16.1 L 130.8,16 L 132.8,16.1 L 134.8,16.3 L 136.8,16.8 L 138.8,17.4 L 140.8,18.1 L 142.8,19 L 144.8,20.1 L 146.8,21.4 L 148.8,22.7 L 150.8,24.3 L 152.8,25.9 L 154.8,27.7 L 156.8,29.6 L 158.8,31.7 L 160.8,33.8 L 162.8,36 L 164.8,38.3 L 166.8,40.7 L 168.8,43.2 L 170.8,45.7 L 172.8,48.3 L 174.8,50.9 L 176.8,53.6 L 178.8,56.2 L 180.8,58.9 L 182.8,61.6 L 184.8,64.3 L 186.8,67 L 188.8,69.7 L 190.8,72.4 L 192.8,75 L 194.8,77.6 L 196.8,80.2 L 198.8,82.7 L 200.8,85.1 L 202.8,87.5 L 204.8,89.9 L 206.8,92.1 L 208.8,94.3 L 210.8,96.5 L 212.8,98.5 L 214.8,100.5 L 216.8,102.5 L 218.8,104.3 L 220.8,106.1 L 222.8,107.7 L 224.8,109.4 L 226.8,110.9 L 228.8,112.4 L 230.8,113.7 L 232.8,115.1 L 234.8,116.3 L 234.8,132 Z" fill="#8fb8d8" fill-opacity="1"/></g><text x="208.8" y="128" font-size="15" text-anchor="middle" fill="#1f2530" class="m5s-pc">13,6 %</text><g class="m5s-lbl"><text x="264.6" y="26" font-size="15" text-anchor="end" fill="#1f2530">Inom</text><text x="264.6" y="43" font-size="15" text-anchor="end" fill="#1f2530"><tspan font-style="italic">μ</tspan> ± 2<tspan font-style="italic">σ</tspan>:</text><text x="264.6" y="60" font-size="15" text-anchor="end" fill="#1f2530" font-weight="600">95,4 %</text></g></g><g class="m5s-s" tabindex="0"><rect x="234.8" y="12" width="31.8" height="120" fill="transparent"/><g class="m5s-om"><path d="M 6,132 L 6,125.5 L 8,124.9 L 10,124.2 L 12,123.5 L 14,122.7 L 16,121.9 L 18,121 L 20,120 L 22,119 L 24,117.9 L 26,116.8 L 26.8,116.3 L 26.8,132 Z" fill="#8fb8d8" fill-opacity="1"/><path d="M 234.8,132 L 234.8,116.3 L 236.8,117.5 L 238.8,118.6 L 240.8,119.6 L 242.8,120.6 L 244.8,121.5 L 246.8,122.4 L 248.8,123.2 L 250.8,123.9 L 252.8,124.6 L 254.8,125.2 L 255.6,125.5 L 255.6,132 Z" fill="#8fb8d8" fill-opacity="1"/></g><text x="238.4" y="97" font-size="15" text-anchor="middle" fill="#1f2530" class="m5s-pc">2,3 %</text><g class="m5s-lbl"><text x="264.6" y="26" font-size="15" text-anchor="end" fill="#1f2530">Utanför</text><text x="264.6" y="43" font-size="15" text-anchor="end" fill="#1f2530"><tspan font-style="italic">μ</tspan> ± 2<tspan font-style="italic">σ</tspan>:</text><text x="264.6" y="60" font-size="15" text-anchor="end" fill="#1f2530" font-weight="600">4,6 %</text></g></g><text x="26.8" y="149" font-size="15" text-anchor="middle" fill="#1f2530"><tspan font-style="italic">μ</tspan> − 2<tspan font-style="italic">σ</tspan></text><text x="78.8" y="149" font-size="15" text-anchor="middle" fill="#1f2530"><tspan font-style="italic">μ</tspan> − <tspan font-style="italic">σ</tspan></text><text x="130.8" y="149" font-size="15" text-anchor="middle" fill="#1f2530"><tspan font-style="italic">μ</tspan></text><text x="182.8" y="149" font-size="15" text-anchor="middle" fill="#1f2530"><tspan font-style="italic">μ</tspan> + <tspan font-style="italic">σ</tspan></text><text x="234.8" y="149" font-size="15" text-anchor="middle" fill="#1f2530"><tspan font-style="italic">μ</tspan> + 2<tspan font-style="italic">σ</tspan></text></svg>

Peka eller tryck på ett område så visas den samlade andelen på båda sidor om medelvärdet.
:::

Kurvorna har samma medelvärde, men olika standardavvikelse:

::: figur
<svg viewBox="0 10 272 144" width="359" height="190" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="Tre normalfördelningskurvor med samma medelvärde och samma area: en hög och smal kurva med liten spridning, en lägre och bredare kurva med större spridning och en låg och bred kurva med störst spridning."><line x1="2" y1="132" x2="262" y2="132" stroke="#1f2530" stroke-width="1.4"/><polygon points="270,132 261,128 261,136" fill="#1f2530"/><path d="M 6,129.5 L 8,129.3 L 10,129 L 12,128.8 L 14,128.5 L 16,128.1 L 18,127.8 L 20,127.4 L 22,127 L 24,126.6 L 26,126.2 L 28,125.7 L 30,125.2 L 32,124.7 L 34,124.1 L 36,123.5 L 38,122.9 L 40,122.3 L 42,121.6 L 44,120.9 L 46,120.1 L 48,119.4 L 50,118.6 L 52,117.7 L 54,116.9 L 56,116 L 58,115.1 L 60,114.2 L 62,113.2 L 64,112.2 L 66,111.2 L 68,110.2 L 70,109.1 L 72,108.1 L 74,107 L 76,105.9 L 78,104.9 L 80,103.8 L 82,102.7 L 84,101.6 L 86,100.5 L 88,99.5 L 90,98.4 L 92,97.4 L 94,96.4 L 96,95.4 L 98,94.4 L 100,93.5 L 102,92.6 L 104,91.7 L 106,90.9 L 108,90.2 L 110,89.4 L 112,88.8 L 114,88.2 L 116,87.6 L 118,87.1 L 120,86.7 L 122,86.3 L 124,86 L 126,85.8 L 128,85.6 L 130,85.5 L 132,85.5 L 134,85.5 L 136,85.6 L 138,85.8 L 140,86 L 142,86.3 L 144,86.7 L 146,87.1 L 148,87.6 L 150,88.2 L 152,88.8 L 154,89.4 L 156,90.2 L 158,90.9 L 160,91.7 L 162,92.6 L 164,93.5 L 166,94.4 L 168,95.4 L 170,96.4 L 172,97.4 L 174,98.4 L 176,99.5 L 178,100.5 L 180,101.6 L 182,102.7 L 184,103.8 L 186,104.9 L 188,105.9 L 190,107 L 192,108.1 L 194,109.1 L 196,110.2 L 198,111.2 L 200,112.2 L 202,113.2 L 204,114.2 L 206,115.1 L 208,116 L 210,116.9 L 212,117.7 L 214,118.6 L 216,119.4 L 218,120.1 L 220,120.9 L 222,121.6 L 224,122.3 L 226,122.9 L 228,123.5 L 230,124.1 L 232,124.7 L 234,125.2 L 236,125.7 L 238,126.2 L 240,126.6 L 242,127 L 244,127.4 L 246,127.8 L 248,128.1 L 250,128.5 L 252,128.8 L 254,129 L 256,129.3 L 258,129.5" fill="none" stroke="#c8324a" stroke-width="1.8" stroke-linejoin="round"/><path d="M 30,131.4 L 32,131.3 L 34,131.1 L 36,130.9 L 38,130.7 L 40,130.5 L 42,130.2 L 44,129.9 L 46,129.5 L 48,129.1 L 50,128.7 L 52,128.1 L 54,127.5 L 56,126.8 L 58,126.1 L 60,125.2 L 62,124.3 L 64,123.2 L 66,122.1 L 68,120.8 L 70,119.4 L 72,118 L 74,116.3 L 76,114.6 L 78,112.8 L 80,110.8 L 82,108.7 L 84,106.5 L 86,104.2 L 88,101.9 L 90,99.4 L 92,96.8 L 94,94.2 L 96,91.6 L 98,88.9 L 100,86.2 L 102,83.5 L 104,80.8 L 106,78.2 L 108,75.7 L 110,73.3 L 112,71 L 114,68.8 L 116,66.8 L 118,65 L 120,63.4 L 122,62 L 124,60.8 L 126,59.9 L 128,59.2 L 130,58.8 L 132,58.7 L 134,58.8 L 136,59.2 L 138,59.9 L 140,60.8 L 142,62 L 144,63.4 L 146,65 L 148,66.8 L 150,68.8 L 152,71 L 154,73.3 L 156,75.7 L 158,78.2 L 160,80.8 L 162,83.5 L 164,86.2 L 166,88.9 L 168,91.6 L 170,94.2 L 172,96.8 L 174,99.4 L 176,101.9 L 178,104.2 L 180,106.5 L 182,108.7 L 184,110.8 L 186,112.8 L 188,114.6 L 190,116.3 L 192,118 L 194,119.4 L 196,120.8 L 198,122.1 L 200,123.2 L 202,124.3 L 204,125.2 L 206,126.1 L 208,126.8 L 210,127.5 L 212,128.1 L 214,128.7 L 216,129.1 L 218,129.5 L 220,129.9 L 222,130.2 L 224,130.5 L 226,130.7 L 228,130.9 L 230,131.1 L 232,131.3 L 234,131.4" fill="none" stroke="#2563c9" stroke-width="1.8" stroke-linejoin="round"/><path d="M 62,131.6 L 64,131.4 L 66,131.2 L 68,130.9 L 70,130.5 L 72,130.1 L 74,129.5 L 76,128.7 L 78,127.8 L 80,126.6 L 82,125.2 L 84,123.5 L 86,121.5 L 88,119.2 L 90,116.4 L 92,113.2 L 94,109.6 L 96,105.5 L 98,100.9 L 100,95.9 L 102,90.5 L 104,84.6 L 106,78.5 L 108,72 L 110,65.4 L 112,58.8 L 114,52.2 L 116,45.8 L 118,39.7 L 120,34.1 L 122,29.1 L 124,24.8 L 126,21.4 L 128,18.8 L 130,17.3 L 132,16.8 L 134,17.3 L 136,18.8 L 138,21.4 L 140,24.8 L 142,29.1 L 144,34.1 L 146,39.7 L 148,45.8 L 150,52.2 L 152,58.8 L 154,65.4 L 156,72 L 158,78.5 L 160,84.6 L 162,90.5 L 164,95.9 L 166,100.9 L 168,105.5 L 170,109.6 L 172,113.2 L 174,116.4 L 176,119.2 L 178,121.5 L 180,123.5 L 182,125.2 L 184,126.6 L 186,127.8 L 188,128.7 L 190,129.5 L 192,130.1 L 194,130.5 L 196,130.9 L 198,131.2 L 200,131.4 L 202,131.6" fill="none" stroke="#4a7d3a" stroke-width="1.8" stroke-linejoin="round"/><line x1="132" y1="129" x2="132" y2="135" stroke="#1f2530" stroke-width="1"/><text x="132" y="149" font-size="15" text-anchor="middle" fill="#1f2530"><tspan font-style="italic">μ</tspan></text><text x="154" y="36" font-size="15" text-anchor="start" fill="#4a7d3a">liten spridning</text><text x="168" y="65" font-size="15" text-anchor="start" fill="#2563c9">större</text><text x="200" y="96" font-size="15" text-anchor="start" fill="#c8324a">störst</text></svg>

Liten standardavvikelse ger en hög och smal kurva. Stor standardavvikelse ger en låg och bred
kurva.
:::

Lådagrammet till värdena 2, 4, 6, 9, 11, 14, 18 och 21:

::: figur
<svg viewBox="-20 -109 282 135" width="367" height="176" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="Lådagram på en tallinje. Minsta värdet är 2, nedre kvartilen 5, medianen 10, övre kvartilen 16 och största värdet 21. Varje del är märkt 25 procent.">
<line x1="22" y1="-46" x2="55" y2="-46" stroke="#2b3a4a" stroke-width="2"/>
<line x1="176" y1="-46" x2="231" y2="-46" stroke="#2b3a4a" stroke-width="2"/>
<line x1="22" y1="-54" x2="22" y2="-38" stroke="#2b3a4a" stroke-width="2"/>
<line x1="231" y1="-54" x2="231" y2="-38" stroke="#2b3a4a" stroke-width="2"/>
<rect x="55" y="-59" width="121" height="26" fill="#cfe0f3" stroke="#1f5fae" stroke-width="2"/>
<line x1="110" y1="-59" x2="110" y2="-33" stroke="#c2410c" stroke-width="2.6"/>
<text x="38.5" y="-70" font-size="14" text-anchor="middle" fill="#1d2733">25 %</text>
<text x="82.5" y="-70" font-size="14" text-anchor="middle" fill="#1d2733">25 %</text>
<text x="143" y="-70" font-size="14" text-anchor="middle" fill="#1d2733">25 %</text>
<text x="203.5" y="-70" font-size="14" text-anchor="middle" fill="#1d2733">25 %</text>
<text x="14" y="-94" font-size="14" text-anchor="middle" fill="#1d2733">minsta 2</text>
<text x="110" y="-94" font-size="14" text-anchor="middle" fill="#c2410c">median 10</text>
<text x="223" y="-94" font-size="14" text-anchor="middle" fill="#1d2733">största 21</text>
<text x="55" y="-16" font-size="14" text-anchor="middle" fill="#1d2733"><tspan font-style="italic">Q</tspan>₁ = 5</text>
<text x="176" y="-16" font-size="14" text-anchor="middle" fill="#1d2733"><tspan font-style="italic">Q</tspan>₃ = 16</text>
<line x1="0" y1="0" x2="250" y2="0" stroke="#2b3a4a" stroke-width="1.6"/>
<polygon points="258,0 249,-4.5 249,4.5" fill="#2b3a4a"/>
<line x1="0" y1="-4" x2="0" y2="4" stroke="#2b3a4a" stroke-width="1.6"/>
<text x="0" y="20" font-size="14" text-anchor="middle" fill="#1d2733">0</text>
<line x1="55" y1="-4" x2="55" y2="4" stroke="#2b3a4a" stroke-width="1.6"/>
<text x="55" y="20" font-size="14" text-anchor="middle" fill="#1d2733">5</text>
<line x1="110" y1="-4" x2="110" y2="4" stroke="#2b3a4a" stroke-width="1.6"/>
<text x="110" y="20" font-size="14" text-anchor="middle" fill="#1d2733">10</text>
<line x1="165" y1="-4" x2="165" y2="4" stroke="#2b3a4a" stroke-width="1.6"/>
<text x="165" y="20" font-size="14" text-anchor="middle" fill="#1d2733">15</text>
<line x1="220" y1="-4" x2="220" y2="4" stroke="#2b3a4a" stroke-width="1.6"/>
<text x="220" y="20" font-size="14" text-anchor="middle" fill="#1d2733">20</text>
</svg>

Varje del innehåller ungefär 25 % av värdena, även om delarna är olika långa.
:::

Histogrammet över de 20 låtarna:

::: figur
<svg viewBox="-26 -162 238 188" width="328" height="259" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="Histogram över hur långa 20 låtar är. 4 låtar är 2 till 3 minuter, 10 låtar 3 till 4 minuter, 5 låtar 4 till 5 minuter och 1 låt 5 till 6 minuter.">
<line x1="0" y1="-13" x2="168" y2="-13" stroke="rgba(31,37,48,0.17)" stroke-width="1"/>
<line x1="0" y1="-26" x2="168" y2="-26" stroke="rgba(31,37,48,0.17)" stroke-width="1"/>
<line x1="0" y1="-39" x2="168" y2="-39" stroke="rgba(31,37,48,0.17)" stroke-width="1"/>
<line x1="0" y1="-52" x2="168" y2="-52" stroke="rgba(31,37,48,0.17)" stroke-width="1"/>
<line x1="0" y1="-65" x2="168" y2="-65" stroke="rgba(31,37,48,0.17)" stroke-width="1"/>
<line x1="0" y1="-78" x2="168" y2="-78" stroke="rgba(31,37,48,0.17)" stroke-width="1"/>
<line x1="0" y1="-91" x2="168" y2="-91" stroke="rgba(31,37,48,0.17)" stroke-width="1"/>
<line x1="0" y1="-104" x2="168" y2="-104" stroke="rgba(31,37,48,0.17)" stroke-width="1"/>
<line x1="0" y1="-117" x2="168" y2="-117" stroke="rgba(31,37,48,0.17)" stroke-width="1"/>
<line x1="0" y1="-130" x2="168" y2="-130" stroke="rgba(31,37,48,0.17)" stroke-width="1"/>
<rect x="56" y="-52" width="28" height="52" fill="#a9c5e8" stroke="#1f5fae" stroke-width="1.4"/>
<rect x="84" y="-130" width="28" height="130" fill="#a9c5e8" stroke="#1f5fae" stroke-width="1.4"/>
<rect x="112" y="-65" width="28" height="65" fill="#a9c5e8" stroke="#1f5fae" stroke-width="1.4"/>
<rect x="140" y="-13" width="28" height="13" fill="#a9c5e8" stroke="#1f5fae" stroke-width="1.4"/>
<line x1="0" y1="0" x2="200" y2="0" stroke="#2b3a4a" stroke-width="1.6"/>
<polygon points="208,0 199,-4.5 199,4.5" fill="#2b3a4a"/>
<line x1="0" y1="0" x2="0" y2="-150" stroke="#2b3a4a" stroke-width="1.6"/>
<polygon points="0,-158 -4.5,-149 4.5,-149" fill="#2b3a4a"/>
<text x="-7" y="5" font-size="14" text-anchor="end" fill="#1d2733">0</text>
<text x="-7" y="-21" font-size="14" text-anchor="end" fill="#1d2733">2</text>
<text x="-7" y="-47" font-size="14" text-anchor="end" fill="#1d2733">4</text>
<text x="-7" y="-73" font-size="14" text-anchor="end" fill="#1d2733">6</text>
<text x="-7" y="-99" font-size="14" text-anchor="end" fill="#1d2733">8</text>
<text x="-7" y="-125" font-size="14" text-anchor="end" fill="#1d2733">10</text>
<line x1="0" y1="0" x2="0" y2="5" stroke="#2b3a4a" stroke-width="1.6"/>
<text x="0" y="20" font-size="14" text-anchor="middle" fill="#1d2733">0</text>
<line x1="28" y1="0" x2="28" y2="5" stroke="#2b3a4a" stroke-width="1.6"/>
<text x="28" y="20" font-size="14" text-anchor="middle" fill="#1d2733">1</text>
<line x1="56" y1="0" x2="56" y2="5" stroke="#2b3a4a" stroke-width="1.6"/>
<text x="56" y="20" font-size="14" text-anchor="middle" fill="#1d2733">2</text>
<line x1="84" y1="0" x2="84" y2="5" stroke="#2b3a4a" stroke-width="1.6"/>
<text x="84" y="20" font-size="14" text-anchor="middle" fill="#1d2733">3</text>
<line x1="112" y1="0" x2="112" y2="5" stroke="#2b3a4a" stroke-width="1.6"/>
<text x="112" y="20" font-size="14" text-anchor="middle" fill="#1d2733">4</text>
<line x1="140" y1="0" x2="140" y2="5" stroke="#2b3a4a" stroke-width="1.6"/>
<text x="140" y="20" font-size="14" text-anchor="middle" fill="#1d2733">5</text>
<line x1="168" y1="0" x2="168" y2="5" stroke="#2b3a4a" stroke-width="1.6"/>
<text x="168" y="20" font-size="14" text-anchor="middle" fill="#1d2733">6</text>
<text x="9" y="-147" font-size="14" text-anchor="start" fill="#1d2733">antal låtar</text>
<text x="208" y="-9" font-size="14" text-anchor="end" fill="#1d2733">tid</text>
<text x="208" y="20" font-size="14" text-anchor="end" fill="#1d2733">min</text>
</svg>

Stapelns höjd visar hur många värden klassen innehåller.
:::

## Inför provet

- Kan du räkna ut medelvärde, median och typvärde, och välja det lägesmått som passar?
- Kan du förklara hur ett extremvärde påverkar medelvärdet och medianen?
- Kan du läsa av ett histogram, uppskatta medelvärdet med klassmitter och ange medianens klass?
- Kan du hitta okända värden när lägesmåtten och variationsbredden är kända?
- Kan du bestämma kvartilerna, både när antalet värden är udda och när det är jämnt?
- Kan du läsa av och jämföra lådagram?
- Kan du förklara vad en percentil betyder och räkna ut hur många värden som är större?
- Kan du avgöra vilken av två grupper som har störst standardavvikelse utan att räkna ut den?
- Kan du bestämma standardavvikelsen med GeoGebra och välja mellan $\sigma$ och $s$?
- Kan du räkna ut andelar och antal i en normalfördelning?
- Kan du bestämma medelvärdet eller standardavvikelsen när en andel är känd?
- Kan du använda *Sannolikhet* i GeoGebra, både när andelen söks och när gränsen söks?
- Kan du jämföra två normalfördelningskurvor?
- Kan du räkna ut medelvärdet för två grupper som är olika stora?
- Kan du förklara varför ett diagram eller ett påstående med procent är missvisande?
