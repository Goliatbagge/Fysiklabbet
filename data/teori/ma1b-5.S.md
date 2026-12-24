---
id: ma1b-5.S
title: Sammanfattning
course: Matematik nivå 1b
chapter: Statistik och sannolikhetslära
chapterNumber: 5
section: '5.S'
---

<!-- OBS: egen 1b-version, baserad på motsvarande ma1c-fil. Ändras
     kapitlets GEMENSAMMA innehåll i 1c-sammanfattningen: gör samma
     ändring här (bara de här tre sammanfattningarna är egna filer,
     allt annat delas via MA1B_ALIAS i data/katalog.js). -->

# Sammanfattning: Statistik och sannolikhetslära

Det här kapitlet handlade om statistik och sannolikhet. I den första delen har
du läst av och granskat tabeller och diagram, lärt dig hur en undersökning görs
och hur säkert resultatet är, och undersökt samband mellan två variabler.
I den andra delen har du räknat ut sannolikheter på fyra sätt: med den
klassiska sannolikhetsdefinitionen, med upprepade försök, med produktregeln
och träddiagram och med komplementhändelsen.

## Begrepp att kunna

**Tabeller och diagram**

- **frekvenstabell**: en tabell över hur många gånger varje svar förekommer.
- **frekvens**: antalet gånger ett svar förekommer.
- **relativ frekvens**: frekvensens andel av det totala antalet.
- **stapeldiagram**: passar när svaren är uppdelade i kategorier.
- **linjediagram**: passar när något följs över tid.
- **cirkeldiagram**: passar när delarna tillsammans utgör en helhet.
- **avhuggen axel**: en *y*-axel som inte börjar på noll.

**Undersökningar**

- **data**: informationen som behandlas i en undersökning.
- **population**: hela den mängd som undersökningen handlar om.
- **totalundersökning**: hela populationen undersöks.
- **stickprovsundersökning**: bara en del av populationen undersöks. Den delen
  kallas **stickprov**.
- **urval**: hur man väljer vilka som ska ingå i stickprovet.
- **felkälla**: en orsak till att resultatet blir fel.
- **urvalsfel**: fel som beror på att urvalet inte representerar populationen.
- **mätfel**: fel som gör att de insamlade värdena blir felaktiga.
- **ledande fråga**: en fråga som styr mot ett visst svar.
- **dubbelfråga**: två frågor i en.
- **svarsbortfall**: de tillfrågade som inte svarar.

**Felmarginal och samband**

- **felmarginal**: hur osäkert resultatet är på grund av slumpen i urvalet. Den
  anges i procentenheter.
- **konfidensintervall**: resultatet plus och minus felmarginalen.
- **signifikant** eller **statistiskt säkerställd**: så kallas en förändring som
  är för stor för att förklaras av slumpen i urvalet.
- **korrelation**: ett samband mellan två variabler.
- **spridningsdiagram**: ett diagram där varje punkt visar två värden som hör
  ihop, till exempel en persons längd och skostorlek.
- **trendlinje**: den räta linje som passar bäst till punkterna.
- **kausalitet**: ett orsakssamband. Den ena variabeln påverkar den andra.
- **skensamband**: en korrelation som beror på att en tredje variabel påverkar
  båda.

**Sannolikhet**

- **slumpförsök**: ett försök där slumpen avgör resultatet.
- **utfall**: ett möjligt resultat av slumpförsöket.
- **utfallsrum**: alla möjliga utfall.
- **gynnsamma utfall**: de utfall som stämmer in på händelsen.
- **likformig sannolikhetsfördelning**: alla utfall är lika sannolika.
- **experimentell sannolikhet**: en sannolikhet som bestäms med upprepade försök.
- **oberoende händelser**: händelser som inte påverkar varandra.
- **beroende händelser**: den första händelsen ändrar sannolikheten för nästa.
- **med återläggning**: det som dras läggs tillbaka före nästa dragning.
- **utan återläggning**: det som dras läggs inte tillbaka.
- **träddiagram**: ett diagram över något som sker i flera steg.
- **gren**: ett streck i trädet, med sannolikheten bredvid.
- **väg**: hela sträckan genom trädet, från start till slut.
- **komplementhändelse**: händelsens motsats, alltså att händelsen inte inträffar.

## Formler

::: formel "Relativ frekvens i en tabell"
$$
\text{relativ frekvens} = \frac{\text{frekvensen}}{\text{totala antalet}}
$$
:::

::: formel "Felmarginal"
Felmarginalen med 95 % säkerhet är

$$
f = 1{,}96 \cdot \sqrt{\frac{p(100 - p)}{n}}
$$

*f* = felmarginal i procentenheter

*p* = andel i procent som gett ett visst svar

*n* = stickprovets storlek, alltså antalet som har svarat

Konfidensintervallet går från $p - f$ till $p + f$.
:::

::: formel "Den klassiska sannolikhetsdefinitionen"
$$
P(\text{händelse}) = \frac{\text{antalet gynnsamma utfall}}{\text{antalet möjliga utfall}}
$$

Formeln gäller bara när alla utfall är lika sannolika.
:::

::: formel "Experimentell sannolikhet"
$$
\text{relativ frekvens} = \frac{\text{frekvensen}}{\text{antalet försök}}
$$

Frekvensen är antalet gånger händelsen inträffar. Den relativa
frekvensen används som ett ungefärligt värde på sannolikheten.
:::

::: formel "Produktregeln"
$$
P(A \text{ och } B) = P(A) \cdot P(B)
$$

Om $B$ påverkas av $A$ är $P(B)$ sannolikheten för $B$ när $A$ redan har
inträffat.
:::

::: formel "Komplementhändelse"
$$
P(\text{händelse}) = 1 - P(\text{komplementhändelse})
$$

$$
P(\text{minst en}) = 1 - P(\text{ingen})
$$
:::

## Samband och metoder

**Tabeller och diagram**

- **Från andel till antal:** skriv andelen i decimalform och multiplicera med det
  totala antalet. 35 % av 60 elever är $0{,}35 \cdot 60 = 21$ elever.
- **Kontrollera en frekvenstabell:** de relativa frekvenserna blir tillsammans 1,
  alltså 100 %.
- **Granska ett diagram:** var börjar axlarna, vad visar skalorna och vilken
  tidsperiod är vald? Se också upp med två kurvor som har var sin *y*-axel och
  med bilder där ytan växer i stället för höjden.
- **Räkna ut den verkliga förändringen:** börjar *y*-axeln vid 190 ser 210 ut att
  vara dubbelt så mycket som 200. Men $\dfrac{210}{200} = 1{,}05$, så ökningen är
  bara 5 %.

**Undersökningar**

- **Obundet slumpmässigt urval:** alla har lika stor chans att komma med. Tal
  lottas fram.
- **Systematiskt urval:** man följer ett system, till exempel var femte person på
  en lista. Det är inte slumpmässigt, om man inte först har slumpat listan.
- **Stratifierat urval:** varje grupp får lika stor andel i stickprovet som i
  populationen. Är 30 % av de anställda deltidsanställda ska 30 % av stickprovet
  vara det.
- **Granska en enkätfråga:** är den ledande eller en dubbelfråga? Finns det ett
  svarsalternativ för alla, även "Vet ej"?
- **Ta hänsyn till bortfallet:** en enkät skickas till 500 personer, 400 svarar och
  240 av dem svarar ja. Skulle ingen i bortfallet svara ja är andelen
  $\dfrac{240}{500} = 48\ \%$. Skulle alla 100 göra det är andelen
  $\dfrac{340}{500} = 68\ \%$. Den verkliga andelen ligger mellan 48 % och 68 %.

**Felmarginal**

- **Räkna ut felmarginalen:** sätt in *p* i procent. Svarar 20 % av 400 personer ja
  är talet under rottecknet $\dfrac{20 \cdot 80}{400} = 4$. Roten ur 4 är 2, så
  $f = 1{,}96 \cdot 2 \approx 3{,}9$ procentenheter.
- **Räkna ut konfidensintervallet:** $20 - 3{,}9 = 16{,}1$ och
  $20 + 3{,}9 = 23{,}9$. Intervallet är 16,1 % till 23,9 %.
- **Är förändringen statistiskt säkerställd?** Jämför den med felmarginalen. Från
  20 % till 25 % är det 5 procentenheter. Det är mer än 3,9, så ökningen är
  statistiskt säkerställd. En ökning till 22 % är det inte.
- **Mindre felmarginal:** fyra gånger så stort stickprov ger hälften så stor
  felmarginal. Befolkningens storlek spelar ingen roll.
- Felmarginalen tar bara hänsyn till slumpen i urvalet, inte till mätfel,
  urvalsfel och bortfall.

**Korrelation och kausalitet**

- **Positiv eller negativ?** Lutar trendlinjen uppåt är korrelationen positiv.
  Lutar den nedåt är den negativ.
- **Stark eller svag?** Ligger punkterna nära trendlinjen är korrelationen stark.
  Är de spridda kring den är korrelationen svag.
- **En korrelation räcker inte för att visa kausalitet.** Orsaken kan gå åt andra
  hållet, en tredje variabel kan påverka båda eller så är det en ren slump.
- **Hitta ett skensamband:** fråga vilken tredje variabel som kan ligga bakom. När
  det säljs mycket glass drunknar fler människor, men det är värmen som får fler
  att både köpa glass och bada.

**Räkna ut en sannolikhet**

- **Rimligt svar:** en sannolikhet är alltid ett tal från 0 till 1, alltså 0 % till
  100 %. Det omöjliga har sannolikheten 0 och det säkra har sannolikheten 1.
- **Lika sannolika utfall:** dela antalet gynnsamma utfall med antalet möjliga. I en
  kortlek är 4 av 52 kort kungar, så
  $P(\text{kung}) = \dfrac{4}{52} \approx 7{,}7\ \%$.
- **Två föremål:** rita upp hela utfallsrummet. Två tärningar ger
  $6 \cdot 6 = 36$ utfall. Läs noga: "minst 10" räknar med 10, men det gör inte
  "större än 10".
- **Utfallen är inte lika sannolika:** använd relativ frekvens. År 2022 föddes
  50 858 flickor och 53 876 pojkar i Sverige, enligt Statistikmyndigheten SCB.
  Tillsammans är det 104 734 barn. Sannolikheten för en flicka är ungefär
  $\dfrac{50\,858}{104\,734} \approx 48{,}6\ \%$.
- **Fler försök ger ett säkrare värde.** Efter få försök hoppar den relativa
  frekvensen, efter många stabiliserar den sig.

**Flera händelser**

- **Oberoende eller beroende?** Avgör det först. I en skål ligger 5 röda och 3 blå
  kulor, och du drar två. Med återläggning är sannolikheten för två röda
  $\dfrac{5}{8} \cdot \dfrac{5}{8} = \dfrac{25}{64} \approx 39\ \%$.
  Utan återläggning är den
  $\dfrac{5}{8} \cdot \dfrac{4}{7} = \dfrac{20}{56} \approx 36\ \%$,
  eftersom 4 av de 7 kulor som är kvar är röda.
- **Längs en väg i ett träddiagram** multipliceras sannolikheterna.
- **Flera vägar** adderas. En röd och en blå kula, utan återläggning, kan dras på
  två sätt: röd först, $\dfrac{5}{8} \cdot \dfrac{3}{7} = \dfrac{15}{56}$, eller blå
  först, $\dfrac{3}{8} \cdot \dfrac{5}{7} = \dfrac{15}{56}$. Tillsammans blir det
  $\dfrac{30}{56} \approx 54\ \%$.
- **Kontrollera trädet:** grenarna från samma punkt har tillsammans sannolikheten 1,
  och det har alla vägar också.
- **Ange komplementhändelsen:** sätt ett "inte" i händelsen. Motsatsen till "minst en
  femma" på en tärning är "högst en fyra".
- **Minst en:** räkna på motsatsen "ingen". När en tärning kastas två gånger är
  sannolikheten för ingen sexa $\dfrac{5}{6} \cdot \dfrac{5}{6} = \dfrac{25}{36}$.
  Sannolikheten för minst en sexa är då
  $1 - \dfrac{25}{36} = \dfrac{11}{36} \approx 31\ \%$.

## Figurer värda att minnas

Samma två hyror i två diagram. Till vänster är *y*-axeln avhuggen:

::: figur
<svg viewBox="0 1 230 171" width="334" height="248" xmlns="http://www.w3.org/2000/svg" font-family="'DM Sans', 'Segoe UI', sans-serif" fill="#0f1620" role="img" aria-label="Två stapeldiagram över samma hyror, 9 600 kronor år 2020 och 10 400 kronor år 2023. Till vänster är y-axeln avhuggen vid 9 400 och 2023 års stapel ser flera gånger högre ut. Till höger börjar axeln på noll och staplarna är nästan lika höga."><text x="43.0" y="154.5" font-size="13" text-anchor="end">9&#160;400</text><line x1="48" y1="100.0" x2="116" y2="100.0" stroke="#d3d2c8"/><text x="43.0" y="104.5" font-size="13" text-anchor="end">10&#160;000</text><line x1="48" y1="50.0" x2="116" y2="50.0" stroke="#d3d2c8"/><text x="43.0" y="54.5" font-size="13" text-anchor="end">10&#160;600</text><rect x="55" y="133.3" width="20" height="16.7" fill="#c8324a"/><text x="65.0" y="167.0" font-size="13" text-anchor="middle">2020</text><rect x="89" y="66.7" width="20" height="83.3" fill="#c8324a"/><text x="99.0" y="167.0" font-size="13" text-anchor="middle">2023</text><line x1="48" y1="150" x2="118" y2="150" stroke="#0f1620" stroke-width="1.8"/><line x1="48" y1="150" x2="48" y2="36" stroke="#0f1620" stroke-width="1.8"/><polygon points="48,27 43.5,37 52.5,37"/><text x="56.0" y="35.0" font-size="13" text-anchor="start">hyra</text><text x="40.0" y="35.0" font-size="13" text-anchor="end">kr</text><text x="58.0" y="13.0" font-size="13" text-anchor="middle" font-weight="600">Avhuggen axel</text>
<text x="154.0" y="154.5" font-size="13" text-anchor="end">0</text><line x1="159" y1="116.7" x2="227" y2="116.7" stroke="#d3d2c8"/><text x="154.0" y="121.2" font-size="13" text-anchor="end">4&#160;000</text><line x1="159" y1="83.3" x2="227" y2="83.3" stroke="#d3d2c8"/><text x="154.0" y="87.8" font-size="13" text-anchor="end">8&#160;000</text><rect x="166" y="70.0" width="20" height="80.0" fill="#2b5ca8"/><text x="176.0" y="167.0" font-size="13" text-anchor="middle">2020</text><rect x="200" y="63.3" width="20" height="86.7" fill="#2b5ca8"/><text x="210.0" y="167.0" font-size="13" text-anchor="middle">2023</text><line x1="159" y1="150" x2="229" y2="150" stroke="#0f1620" stroke-width="1.8"/><line x1="159" y1="150" x2="159" y2="36" stroke="#0f1620" stroke-width="1.8"/><polygon points="159,27 154.5,37 163.5,37"/><text x="167.0" y="35.0" font-size="13" text-anchor="start">hyra</text><text x="151.0" y="35.0" font-size="13" text-anchor="end">kr</text><text x="169.0" y="13.0" font-size="13" text-anchor="middle" font-weight="600">Hela skalan</text>
</svg>

I den vänstra bilden ser hyran ut att bli fem gånger så hög. I verkligheten
höjdes den med 8,3 %.
:::

Figuren visar stark, svag och ingen korrelation:

::: figur
<svg viewBox="2 2 290 96" width="340" height="113" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="Tre spridningsdiagram. Stark korrelation: punkterna ligger tätt längs en stigande linje. Svag korrelation: punkterna följer en stigande linje men ligger spritt. Ingen korrelation: punkterna ligger utan mönster."><line x1="8" y1="74" x2="82" y2="74" stroke="#1f2530" stroke-width="1.3" stroke-linecap="butt"/><polygon points="90,74 82,77.5 82,70.5" fill="#1f2530"/><line x1="8" y1="74" x2="8" y2="14" stroke="#1f2530" stroke-width="1.3" stroke-linecap="butt"/><polygon points="8,6 11.5,14 4.5,14" fill="#1f2530"/><circle cx="19.4" cy="66.6" r="3" fill="#2563c9"/><circle cx="24" cy="57.3" r="3" fill="#2563c9"/><circle cx="28.5" cy="60.3" r="3" fill="#2563c9"/><circle cx="33" cy="57.4" r="3" fill="#2563c9"/><circle cx="37.6" cy="48.1" r="3" fill="#2563c9"/><circle cx="42.1" cy="46.5" r="3" fill="#2563c9"/><circle cx="46.6" cy="45" r="3" fill="#2563c9"/><circle cx="51.2" cy="36.7" r="3" fill="#2563c9"/><circle cx="55.7" cy="32.9" r="3" fill="#2563c9"/><circle cx="60.2" cy="31.5" r="3" fill="#2563c9"/><circle cx="64.8" cy="26.2" r="3" fill="#2563c9"/><circle cx="69.3" cy="23" r="3" fill="#2563c9"/><circle cx="73.8" cy="18.5" r="3" fill="#2563c9"/><text x="49" y="94" font-size="17" text-anchor="middle" font-weight="600" fill="#1f2530">Stark</text><line x1="106" y1="74" x2="180" y2="74" stroke="#1f2530" stroke-width="1.3" stroke-linecap="butt"/><polygon points="188,74 180,77.5 180,70.5" fill="#1f2530"/><line x1="106" y1="74" x2="106" y2="14" stroke="#1f2530" stroke-width="1.3" stroke-linecap="butt"/><polygon points="106,6 109.5,14 102.5,14" fill="#1f2530"/><circle cx="117.4" cy="66.6" r="3" fill="#2563c9"/><circle cx="122" cy="66.6" r="3" fill="#2563c9"/><circle cx="126.5" cy="49.9" r="3" fill="#2563c9"/><circle cx="131" cy="46.5" r="3" fill="#2563c9"/><circle cx="135.6" cy="66.6" r="3" fill="#2563c9"/><circle cx="140.1" cy="39.6" r="3" fill="#2563c9"/><circle cx="144.6" cy="44.4" r="3" fill="#2563c9"/><circle cx="149.2" cy="22.7" r="3" fill="#2563c9"/><circle cx="153.7" cy="23.5" r="3" fill="#2563c9"/><circle cx="158.2" cy="46.8" r="3" fill="#2563c9"/><circle cx="162.8" cy="27.7" r="3" fill="#2563c9"/><circle cx="167.3" cy="18.5" r="3" fill="#2563c9"/><circle cx="171.8" cy="18.5" r="3" fill="#2563c9"/><text x="147" y="94" font-size="17" text-anchor="middle" font-weight="600" fill="#1f2530">Svag</text><line x1="204" y1="74" x2="278" y2="74" stroke="#1f2530" stroke-width="1.3" stroke-linecap="butt"/><polygon points="286,74 278,77.5 278,70.5" fill="#1f2530"/><line x1="204" y1="74" x2="204" y2="14" stroke="#1f2530" stroke-width="1.3" stroke-linecap="butt"/><polygon points="204,6 207.5,14 200.5,14" fill="#1f2530"/><circle cx="215" cy="44" r="3" fill="#2563c9"/><circle cx="222" cy="20" r="3" fill="#2563c9"/><circle cx="225" cy="63" r="3" fill="#2563c9"/><circle cx="233" cy="34" r="3" fill="#2563c9"/><circle cx="236" cy="55" r="3" fill="#2563c9"/><circle cx="243" cy="16" r="3" fill="#2563c9"/><circle cx="246" cy="42" r="3" fill="#2563c9"/><circle cx="252" cy="65" r="3" fill="#2563c9"/><circle cx="256" cy="28" r="3" fill="#2563c9"/><circle cx="262" cy="50" r="3" fill="#2563c9"/><circle cx="267" cy="18" r="3" fill="#2563c9"/><circle cx="270" cy="62" r="3" fill="#2563c9"/><circle cx="273" cy="37" r="3" fill="#2563c9"/><text x="245" y="94" font-size="17" text-anchor="middle" font-weight="600" fill="#1f2530">Ingen</text></svg>

Ju närmare punkterna ligger trendlinjen, desto starkare är korrelationen.
:::

Figuren visar ett konfidensintervall, resultatet plus och minus felmarginalen:

::: figur
<svg viewBox="10 16 268 56" width="330" height="69" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="En tallinje där intervallet från 50,4 procent till 69,6 procent är markerat, med resultatet 60 procent i mitten och felmarginalen 9,6 procentenheter åt vardera hållet."><line x1="14" y1="40" x2="263" y2="40" stroke="#1f2530" stroke-width="1.4" stroke-linecap="butt"/><polygon points="272,40 263,44 263,36" fill="#1f2530"/><line x1="63.2" y1="40" x2="216.8" y2="40" stroke="#2563c9" stroke-width="4"/><line x1="63.2" y1="31" x2="63.2" y2="49" stroke="#2563c9" stroke-width="2.2"/><line x1="216.8" y1="31" x2="216.8" y2="49" stroke="#2563c9" stroke-width="2.2"/><circle cx="140" cy="40" r="4.2" fill="#2563c9"/><text x="63.2" y="66" font-size="16" text-anchor="middle" fill="#1f2530">50,4 %</text><text x="140" y="66" font-size="16" text-anchor="middle" fill="#1f2530">60 %</text><text x="216.8" y="66" font-size="16" text-anchor="middle" fill="#1f2530">69,6 %</text><text x="101.6" y="30" font-size="16" text-anchor="middle" fill="#2563c9">−9,6</text><text x="178.4" y="30" font-size="16" text-anchor="middle" fill="#2563c9">+9,6</text></svg>

Resultatet 60 % med felmarginalen 9,6 procentenheter.
:::

Figuren visar utfallsrummet för summan av två tärningar, 36 rutor:

::: figur
<svg viewBox="34 8 187 226" width="254" height="307" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="Utfallsrummet för summan av två tärningar: en tabell med tärning 1 längs underkanten och tärning 2 längs vänsterkanten, där varje ruta visar summan av de två tärningarna. De sex rutorna med summa 10, 11 eller 12 i övre högra hörnet är skuggade."><rect x="36" y="30" width="26" height="156" fill="rgba(31,37,48,0.055)"/><rect x="62" y="186" width="156" height="26" fill="rgba(31,37,48,0.055)"/><rect x="140" y="30" width="26" height="26" fill="#cfe3f2"/><rect x="166" y="56" width="26" height="26" fill="#cfe3f2"/><rect x="166" y="30" width="26" height="26" fill="#cfe3f2"/><rect x="192" y="82" width="26" height="26" fill="#cfe3f2"/><rect x="192" y="56" width="26" height="26" fill="#cfe3f2"/><rect x="192" y="30" width="26" height="26" fill="#cfe3f2"/><line x1="62" y1="30" x2="62" y2="212" stroke="rgba(31,37,48,0.22)" stroke-width="1"/><line x1="36" y1="30" x2="218" y2="30" stroke="rgba(31,37,48,0.22)" stroke-width="1"/><line x1="88" y1="30" x2="88" y2="212" stroke="rgba(31,37,48,0.22)" stroke-width="1"/><line x1="36" y1="56" x2="218" y2="56" stroke="rgba(31,37,48,0.22)" stroke-width="1"/><line x1="114" y1="30" x2="114" y2="212" stroke="rgba(31,37,48,0.22)" stroke-width="1"/><line x1="36" y1="82" x2="218" y2="82" stroke="rgba(31,37,48,0.22)" stroke-width="1"/><line x1="140" y1="30" x2="140" y2="212" stroke="rgba(31,37,48,0.22)" stroke-width="1"/><line x1="36" y1="108" x2="218" y2="108" stroke="rgba(31,37,48,0.22)" stroke-width="1"/><line x1="166" y1="30" x2="166" y2="212" stroke="rgba(31,37,48,0.22)" stroke-width="1"/><line x1="36" y1="134" x2="218" y2="134" stroke="rgba(31,37,48,0.22)" stroke-width="1"/><line x1="192" y1="30" x2="192" y2="212" stroke="rgba(31,37,48,0.22)" stroke-width="1"/><line x1="36" y1="160" x2="218" y2="160" stroke="rgba(31,37,48,0.22)" stroke-width="1"/><line x1="218" y1="30" x2="218" y2="212" stroke="rgba(31,37,48,0.22)" stroke-width="1"/><line x1="36" y1="186" x2="218" y2="186" stroke="rgba(31,37,48,0.22)" stroke-width="1"/><line x1="36" y1="30" x2="36" y2="186" stroke="rgba(31,37,48,0.22)" stroke-width="1"/><line x1="36" y1="186" x2="62" y2="186" stroke="rgba(31,37,48,0.22)" stroke-width="1"/><line x1="62" y1="212" x2="218" y2="212" stroke="rgba(31,37,48,0.22)" stroke-width="1"/><rect x="62" y="30" width="156" height="156" fill="none" stroke="#1f2530" stroke-width="1.4"/><text x="75" y="178" font-size="14" text-anchor="middle" fill="#1f2530">2</text><text x="75" y="152" font-size="14" text-anchor="middle" fill="#1f2530">3</text><text x="75" y="126" font-size="14" text-anchor="middle" fill="#1f2530">4</text><text x="75" y="100" font-size="14" text-anchor="middle" fill="#1f2530">5</text><text x="75" y="74" font-size="14" text-anchor="middle" fill="#1f2530">6</text><text x="75" y="48" font-size="14" text-anchor="middle" fill="#1f2530">7</text><text x="101" y="178" font-size="14" text-anchor="middle" fill="#1f2530">3</text><text x="101" y="152" font-size="14" text-anchor="middle" fill="#1f2530">4</text><text x="101" y="126" font-size="14" text-anchor="middle" fill="#1f2530">5</text><text x="101" y="100" font-size="14" text-anchor="middle" fill="#1f2530">6</text><text x="101" y="74" font-size="14" text-anchor="middle" fill="#1f2530">7</text><text x="101" y="48" font-size="14" text-anchor="middle" fill="#1f2530">8</text><text x="127" y="178" font-size="14" text-anchor="middle" fill="#1f2530">4</text><text x="127" y="152" font-size="14" text-anchor="middle" fill="#1f2530">5</text><text x="127" y="126" font-size="14" text-anchor="middle" fill="#1f2530">6</text><text x="127" y="100" font-size="14" text-anchor="middle" fill="#1f2530">7</text><text x="127" y="74" font-size="14" text-anchor="middle" fill="#1f2530">8</text><text x="127" y="48" font-size="14" text-anchor="middle" fill="#1f2530">9</text><text x="153" y="178" font-size="14" text-anchor="middle" fill="#1f2530">5</text><text x="153" y="152" font-size="14" text-anchor="middle" fill="#1f2530">6</text><text x="153" y="126" font-size="14" text-anchor="middle" fill="#1f2530">7</text><text x="153" y="100" font-size="14" text-anchor="middle" fill="#1f2530">8</text><text x="153" y="74" font-size="14" text-anchor="middle" fill="#1f2530">9</text><text x="153" y="48" font-size="14" text-anchor="middle" fill="#1f2530">10</text><text x="179" y="178" font-size="14" text-anchor="middle" fill="#1f2530">6</text><text x="179" y="152" font-size="14" text-anchor="middle" fill="#1f2530">7</text><text x="179" y="126" font-size="14" text-anchor="middle" fill="#1f2530">8</text><text x="179" y="100" font-size="14" text-anchor="middle" fill="#1f2530">9</text><text x="179" y="74" font-size="14" text-anchor="middle" fill="#1f2530">10</text><text x="179" y="48" font-size="14" text-anchor="middle" fill="#1f2530">11</text><text x="205" y="178" font-size="14" text-anchor="middle" fill="#1f2530">7</text><text x="205" y="152" font-size="14" text-anchor="middle" fill="#1f2530">8</text><text x="205" y="126" font-size="14" text-anchor="middle" fill="#1f2530">9</text><text x="205" y="100" font-size="14" text-anchor="middle" fill="#1f2530">10</text><text x="205" y="74" font-size="14" text-anchor="middle" fill="#1f2530">11</text><text x="205" y="48" font-size="14" text-anchor="middle" fill="#1f2530">12</text><text x="49" y="178" font-size="13" font-weight="600" text-anchor="middle" fill="#1f2530">1</text><text x="49" y="152" font-size="13" font-weight="600" text-anchor="middle" fill="#1f2530">2</text><text x="49" y="126" font-size="13" font-weight="600" text-anchor="middle" fill="#1f2530">3</text><text x="49" y="100" font-size="13" font-weight="600" text-anchor="middle" fill="#1f2530">4</text><text x="49" y="74" font-size="13" font-weight="600" text-anchor="middle" fill="#1f2530">5</text><text x="49" y="48" font-size="13" font-weight="600" text-anchor="middle" fill="#1f2530">6</text><text x="75" y="204" font-size="13" font-weight="600" text-anchor="middle" fill="#1f2530">1</text><text x="101" y="204" font-size="13" font-weight="600" text-anchor="middle" fill="#1f2530">2</text><text x="127" y="204" font-size="13" font-weight="600" text-anchor="middle" fill="#1f2530">3</text><text x="153" y="204" font-size="13" font-weight="600" text-anchor="middle" fill="#1f2530">4</text><text x="179" y="204" font-size="13" font-weight="600" text-anchor="middle" fill="#1f2530">5</text><text x="205" y="204" font-size="13" font-weight="600" text-anchor="middle" fill="#1f2530">6</text><text x="36" y="20" font-size="14" text-anchor="start" fill="#1f2530">tärning 2</text><text x="140" y="230" font-size="14" text-anchor="middle" fill="#1f2530">tärning 1</text></svg>

De skuggade rutorna är de 6 utfall som ger minst summan 10. Sannolikheten är
$\dfrac{6}{36} = \dfrac{1}{6}$.
:::

Figuren visar ett träddiagram för två dragningar utan återläggning, från en låda
med 7 svarta och 3 vita strumpor:

::: figur
<svg viewBox="2 -57 206 237" width="261" height="300" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="Samma träddiagram utan återläggning. De två vägarna svart och sedan vit samt vit och sedan svart är markerade med rött."><line x1="105.5" y1="0" x2="157.5" y2="-28" stroke="#0f1620" stroke-width="1.3" stroke-linecap="round"/><line x1="89.9" y1="124" x2="157.5" y2="152" stroke="#0f1620" stroke-width="1.3" stroke-linecap="round"/><line x1="8" y1="62" x2="64" y2="0" stroke="#c8324a" stroke-width="2.4" stroke-linecap="round"/><line x1="8" y1="62" x2="64" y2="124" stroke="#c8324a" stroke-width="2.4" stroke-linecap="round"/><line x1="105.5" y1="0" x2="157.5" y2="28" stroke="#c8324a" stroke-width="2.4" stroke-linecap="round"/><line x1="89.9" y1="124" x2="157.5" y2="96" stroke="#c8324a" stroke-width="2.4" stroke-linecap="round"/><circle cx="8" cy="62" r="3" fill="#0f1620"/><text x="36" y="-3.8" font-size="14.5" text-anchor="middle" fill="#2563c9">7</text><line x1="26.7" y1="0.7" x2="45.3" y2="0.7" stroke="#2563c9" stroke-width="1.2"/><text x="36" y="15.2" font-size="14.5" text-anchor="middle" fill="#2563c9">10</text><text x="36" y="118.8" font-size="14.5" text-anchor="middle" fill="#2563c9">3</text><line x1="26.7" y1="123.3" x2="45.3" y2="123.3" stroke="#2563c9" stroke-width="1.2"/><text x="36" y="137.8" font-size="14.5" text-anchor="middle" fill="#2563c9">10</text><text x="131.5" y="-41.4" font-size="14.5" text-anchor="middle" fill="#2563c9">6</text><line x1="126.1" y1="-36.9" x2="136.9" y2="-36.9" stroke="#2563c9" stroke-width="1.2"/><text x="131.5" y="-22.4" font-size="14.5" text-anchor="middle" fill="#2563c9">9</text><text x="131.5" y="32.4" font-size="14.5" text-anchor="middle" fill="#2563c9">3</text><line x1="126.1" y1="36.9" x2="136.9" y2="36.9" stroke="#2563c9" stroke-width="1.2"/><text x="131.5" y="51.4" font-size="14.5" text-anchor="middle" fill="#2563c9">9</text><text x="123.7" y="83.3" font-size="14.5" text-anchor="middle" fill="#2563c9">7</text><line x1="118.3" y1="87.8" x2="129.1" y2="87.8" stroke="#2563c9" stroke-width="1.2"/><text x="123.7" y="102.3" font-size="14.5" text-anchor="middle" fill="#2563c9">9</text><text x="123.7" y="155.7" font-size="14.5" text-anchor="middle" fill="#2563c9">2</text><line x1="118.3" y1="160.2" x2="129.1" y2="160.2" stroke="#2563c9" stroke-width="1.2"/><text x="123.7" y="174.7" font-size="14.5" text-anchor="middle" fill="#2563c9">9</text><text x="69" y="5" font-size="15" fill="#0f1620">svart</text><text x="69" y="129" font-size="15" fill="#0f1620">vit</text><text x="165.5" y="-23" font-size="15" fill="#0f1620">svart</text><text x="165.5" y="33" font-size="15" fill="#0f1620">vit</text><rect x="158.5" y="16" width="29.9" height="24" rx="12" fill="none" stroke="#c8324a" stroke-width="1.7"/><text x="165.5" y="101" font-size="15" fill="#0f1620">svart</text><rect x="158.5" y="84" width="45.5" height="24" rx="12" fill="none" stroke="#c8324a" stroke-width="1.7"/><text x="165.5" y="157" font-size="15" fill="#0f1620">vit</text></svg>

De röda vägarna ger en svart och en vit strumpa. Sannolikheten är
$\dfrac{7}{10} \cdot \dfrac{3}{9} + \dfrac{3}{10} \cdot \dfrac{7}{9} = \dfrac{42}{90} \approx 47\ \%$.
:::

## Inför provet

- Kan du läsa av en frekvenstabell och räkna ut relativa frekvenser?
- Kan du välja rätt diagram för olika slags data?
- Kan du avslöja ett vilseledande diagram och räkna ut den verkliga förändringen i
  procent?
- Vet du skillnaden mellan en totalundersökning och en stickprovsundersökning?
- Kan du beskriva de tre urvalsmetoderna?
- Kan du skilja mellan urvalsfel och mätfel?
- Kan du förbättra en enkätfråga som är ledande, är en dubbelfråga eller saknar
  svarsalternativ?
- Kan du räkna ut mellan vilka värden en andel ligger när du tar hänsyn till
  bortfallet?
- Kan du räkna ut felmarginalen och konfidensintervallet?
- Kan du avgöra om en förändring är statistiskt säkerställd?
- Kan du avgöra om en korrelation är positiv eller negativ, och stark eller svag?
- Kan du förklara varför en korrelation inte räcker för att visa kausalitet, och ge
  ett exempel på ett skensamband?
- Kan du räkna ut en sannolikhet med den klassiska sannolikhetsdefinitionen, och
  vet du när den inte gäller?
- Kan du rita utfallsrummet för två tärningar?
- Kan du räkna ut en experimentell sannolikhet, och förklara varför många försök är
  bättre än få?
- Kan du avgöra om två händelser är oberoende eller beroende och använda
  produktregeln i båda fallen?
- Kan du rita ett träddiagram, och vet du när du ska multiplicera och när du ska
  addera?
- Kan du ange komplementhändelsen till en händelse och använda den i uppgifter med
  "minst en"?
