# Kalibrering: Matematik fortsättning nivå 2 (ma4) och Matematik specialisering (maspec)

Måttstock för agenter som skriver nya övningar i `data/ovningar.js` för
Matematik fortsättning nivå 2 (kurskod `ma4`) på nivåerna Grund (level 1),
Mellan (level 2) och Avancerad (level 3). Grund ska motsvara uppgifter som
ger E-poäng på de nationella proven, Mellan C-poäng och Avancerad A-poäng.
Sist i filen finns en kort anvisning för den dolda kursen Matematik
specialisering (`maspec`), som saknar nationella prov.

## Underlag

Genomgånget 2026-12-01:

- Nationella prov Ma 4 (`NP/Matematik fortsättning nivå 2/`): VT13, HT13,
  VT14, HT14, VT15, HT15, VT16, HT16, VT17 och HT17 genomsökta uppgift för
  uppgift med poängfördelningen (E/C/A), alla delprov B, C och D.
  Bedömningsanvisningarna lästa i detalj för HT15 och HT16 (krav för
  kommunikationspoäng på C- och A-nivå, poängraderna för A-uppgifterna och
  kommentarerna till bedömda elevlösningar), samt översiktligt för VT13,
  HT13, VT14 och VT17 (modellen ER/CR/AR för resonemangsuppgifter).
- `data/np/ma4-vt2018.js` och `data/np/ma4-vt2022.js` (sajtens egna
  genomgångar av VT18 och VT22, med poäng och bedömning per uppgift och
  kravgränser).
- `OVNINGAR.md` och de befintliga ma4- och maspec-övningarna i
  `data/ovningar.js`.

### Viktig iakttagelse om de befintliga övningarna

Alla 47 ma4-avsnitt och de två maspec-avsnitten har i dag 3 + 2 + 1
uppgifter. De befintliga level 3-uppgifterna ligger i praktiken på
**C-nivå**, ibland på E-nivå:

- att hitta de övriga rötterna till en tredjegradsekvation när en reell rot
  är given är exakt den typ som proven ger (0/3/0), alltså ren C;
- att bestämma den punkt där en produkt av en potens och en e-funktion har
  horisontell tangent är en E- till C-uppgift;
- att maximera en färdigtecknad produkt av två tal är en E-uppgift i Ma 4;
- att lösa en ekvation med dubbla vinkeln som ger en andragradsekvation i
  sinus är en C-uppgift;
- att bestämma en integrationsgräns så att en rotationsvolym får ett givet
  värde är C;
- att ange de två övriga rötterna till zⁿ = w när en rot är given i polär
  form är en enpoängs A-uppgift i delprov B bara om roten ges utan
  vägledning; med ekvationen och n angivna är den C.

Använd alltså inte de befintliga level 3 som förebild för Avancerad. De
befintliga level 2 ligger ofta på E-nivå (area mellan två kurvor där
skärningspunkterna är heltal och det är givet vilken kurva som ligger överst,
derivera en kvot). En ny Avancerad-uppgift ska vara tydligt svårare än allt
som står i avsnittet i dag.

### Hur proven är uppbyggda

- Delproven B, C och D ger tillsammans cirka 58 till 65 poäng, ungefär 20
  till 23 E, 22 till 24 C och 16 till 18 A. För provbetyget A krävs cirka
  47 till 55 poäng varav 9 till 12 på A-nivå, alltså drygt hälften av
  A-poängen.
- **Delprov B**: kortsvar utan digitala verktyg. E-uppgifterna här är rena
  färdigheter (period och minsta värde ur en sinusfunktion, grader till
  radianer, derivera en enkel sammansatt funktion, asymptoter till en enkel
  rationell funktion, rektangulär form ur en figur i talplanet). A-uppgifterna
  i delprov B är enpoängs insiktsuppgifter: "ange en funktion som", "ge ett
  exempel på", "markera alla z som", "bestäm det största värdet som",
  "vilket är det bästa närmevärdet till". Ofta kräver de att eleven känner
  igen en derivatas definition, en dubbla vinkeln-formel eller en
  kedjeregelstruktur baklänges.
- **Delprov C**: fullständiga lösningar utan digitala verktyg. A-uppgifterna
  här är oftast bevis och generella resonemang: visa att en trigonometrisk
  ekvation saknar lösningar i ett intervall, visa att två areor alltid är
  lika stora oavsett en parameter, visa att en funktion saknar extrempunkter
  för vissa värden på en konstant, bestäm alla heltal n så att en potens av
  ett komplext tal blir reell, undersök vilka värden konstanter kan anta.
- **Delprov D**: fullständiga lösningar med digitala verktyg. A-uppgifterna
  är modellering med trigonometriska funktioner (bestäm alla fyra
  konstanterna ur en verbal beskrivning, kombinera modellen med en integral
  eller en annan funktion), rotationskroppar i ny kontext (en frukt som
  skärs, en boll med ellipsform, en vas, rotation kring en linje som inte är
  en axel), relaterade förändringshastigheter (vattennivå i en kon eller en
  sfär, en ballong, en ljuspunkt på en vägg) och areavillkor där en
  integrationsgräns eller en punkt måste bestämmas.
- A-uppgifter med fullständig lösning ger normalt 2 till 4 poäng. En
  fyrpoängare består typiskt av godtagbar ansats (APL eller AR), godtagbar
  fortsättning, korrekt svar och en kommunikationspoäng (AK). Ofta är första
  poängen i en A-uppgift en C-poäng: ansatsen ligger på C-nivå, men att föra
  den hela vägen kräver A.

### Vad bedömningsanvisningarna kräver på de olika nivåerna

- **E**: godtagbart enkelt resonemang eller en korrekt utförd standardmetod.
  En E-lösning får vara kortfattad och får sakna något steg.
- **C**: välgrundat resonemang. Kommunikationspoäng på C-nivå kräver att
  lösningen är någorlunda fullständig, har godtagbar struktur, använder
  symboler med viss anpassning och går att följa.
- **A**: välgrundat och nyanserat resonemang. Kommunikationspoäng på A-nivå
  kräver att lösningen är i huvudsak fullständig, välstrukturerad, bara
  innehåller relevanta delar, använder symboler och representationer med god
  anpassning och är lätt att följa. Bedömningskommentarerna drar av AK för
  sådant som saknat dx, saknade parenteser kring integranden, saknade gränser
  vid hakparentesen, att det inte framgår att det är skillnaden mellan
  funktionerna som integreras och att en integrationsgräns inte motiveras.
  En korrekt men rörig lösning med ovidkommande led får procedurpoängen men
  inte AK.
- **Undersök-uppgifter** bedöms med trappan ER, CR, AR: ett enkelt
  resonemang för ett fall, ett välgrundat för de flesta fall och ett
  nyanserat som täcker alla fall, inklusive gränsfallen (konstanten noll,
  likhet, intervallets ändpunkter). Det vanligaste skälet till att A-poängen
  uteblir är att ett specialfall inte utreds.

Lösningsförslagen till Avancerad-uppgifter på sajten ska därför vara
skrivna så att de själva skulle få AK: varje steg motiverat, alla fall
utredda, korrekt notation och ett tydligt svar.

## Hjälpmedel: avgör det när uppgiften skrivs

Varje uppgift får fältet `hjalpmedel` direkt efter `level:`, och det
avgörs i samma stund som uppgiften skrivs, inte i efterhand:

```js
{
    level: 2,
    hjalpmedel: 'räknare',     // 'utan' | 'räknare' | 'geogebra'
    question: `…`,
```

Fråga: i vilket delprov hade uppgiften stått på ett nationellt prov? I
delprov B och C (utan digitala verktyg) står algebra, exakta svar, enkla
tal, avläsning ur en given figur, begrepp och bevis. I delprov D står
mätvärden med många siffror, avrundade svar och allt som kräver ett
grafritande eller symbolhanterande verktyg. Hela kriterierna:
`.claude/hjalpmedel/KRITERIER.md`.

- **Talen följer markeringen.** En Utan räknare-uppgift har tal som går
  att räkna för hand (heltal, enkla bråk, standardvinklar, snälla rötter).
  Vill du ha en Utan räknare-uppgift, välj talen därefter, och skriv inte
  "svara med en decimal" i den.
- **Skriv "utan räknare" i frågan** bara när det är en del av uppgiften
  (huvudräkning, exakt svar). Markeringen säger redan vilket hjälpmedel som
  gäller.
- **GeoGebra** bara när verktyget behövs för att lösa uppgiften, och då
  ska lösningsförslaget visa hur (kommando eller verktyg), inte bara
  svaret.
- Blanda: ett avsnitt ska ha uppgifter utan räknare även när ämnet är
  numeriskt, på samma sätt som proven har räkneuppgifter i delprov B.

Typfall i Ma 4 och Matematik specialisering:

- Exakta trigonometriska värden, trigonometriska ekvationer med
  standardvinklar, formler och bevis, komplexa tal på räkneform och polär
  form, polynomdivision: utan.
- Trigonometriska ekvationer och modeller med decimalsvar: med räknare.
- Area mellan kurvor med skärningar som inte går att räkna exakt,
  rotationsvolymer och integraler utan elementär primitiv funktion,
  extremvärden i tillämpningar med digitala verktyg: GeoGebra.

## Grund (E-poäng)

### Kännetecken

- En eller två tankesteg. Metoden framgår av uppgiften eller av avsnittets
  rubrik, och eleven behöver inte välja mellan flera vägar.
- Standardsituationer med "snälla" tal: exakta värden i enhetscirkeln (30°,
  45°, 60° och deras motsvarigheter i andra kvadranter), heltalsrötter,
  komplexa tal med små heltal i real- och imaginärdel.
- Allt som behövs ges, oftast som formel eller graf. Det som söks är en
  storhet, inte ett samband.
- Typiska formuleringar: "Derivera", "Beräkna … och svara på formen
  a + bi", "Ange funktionens period", "Ange ekvationerna för asymptoterna",
  "Skriv vinkeln i radianer", "Lös ekvationen", "Visa att" (för en
  identitet som följer direkt av trigonometriska ettan eller
  definitionen av tangens), "Bestäm arean" (när gränserna går att läsa av
  eller är givna), "Endast svar krävs".
- I modelluppgifter med en färdig sinusmodell: bara avläsning ur formeln
  (högsta värde, period, värdet vid en viss tid) eller en enkel insättning.

### Uppgiftstyper (beskrivna med egna ord)

1. Ange period, amplitud, största och minsta värde för en funktion av typen
   konstant plus en multipel av sinus eller cosinus av en multipel av x.
2. Omvandla mellan grader och radianer, eller ange det exakta värdet av
   sinus eller cosinus för en vinkel som är en standardvinkel plus ett eller
   flera hela varv eller halva varv.
3. Derivera en enkel sammansatt funktion med en inre linjär funktion
   (sinus av en multipel av x, en potens av ett linjärt uttryck, e upphöjt
   till en linjär funktion) eller en produkt av två elementära funktioner.
4. Ange lodräta och vågräta asymptoter till en rationell funktion med
   linjär täljare och nämnare, eller läsa av asymptoter ur en graf.
5. Beräkna summa, produkt eller kvot av två komplexa tal och svara på
   formen a + bi; ange konjugat, absolutbelopp eller argument för ett tal
   markerat i talplanet.
6. Skriva ett komplext tal med enkla koordinater på polär form, eller
   beräkna en potens av ett tal givet på polär form med de Moivres formel.
7. Lösa en polynomekvation som redan är faktoriserad, eller där x kan
   brytas ut och resten är en andragradsekvation med komplexa rötter.
8. Lösa en grundläggande trigonometrisk ekvation (tangens, sinus eller
   cosinus lika med ett standardvärde) och ange alla lösningar.
9. Beräkna en bestämd integral av en trigonometrisk funktion eller av en
   funktion med 1/x, eller bestämma den primitiva funktion som går genom en
   given punkt.
10. Avläsa en sinusmodell i ett vardagssammanhang (tidvatten, temperatur,
    dagslängd): högsta värde, skillnad mellan högsta och lägsta, perioden
    i timmar eller dagar.

### Vanliga fällor (för den som skriver)

- Att ge eleven bara den ena lösningsserien till en trigonometrisk ekvation
  i facit. Grund-uppgifter ska ändå ha alla lösningar, med perioden
  angiven, eller ett angivet intervall.
- Att blanda grader och radianer i samma uppgift utan att säga vad som
  gäller.
- Att kalla en uppgift Grund när den kräver kedjeregeln två gånger eller
  produktregeln i kombination med kedjeregeln: det är Mellan.
- Att ge en areauppgift där eleven själv måste hitta en skärningspunkt
  mellan en trigonometrisk funktion och en polynomfunktion: det kräver
  digitala verktyg och resonemang om vilken kurva som ligger överst, och är
  Mellan.
- Flervalsfrågor om ren definitionskunskap är bra Grund, men facit får
  aldrig systematiskt ligga på samma plats (se `OVNINGAR.md`).

## Mellan (C-poäng)

### Kännetecken

- Tre till fem steg, och flera samband måste kombineras: en
  trigonometrisk formel och en ekvation, kedjeregeln och en
  tangentekvation, polynomdivision och komplexa rötter, en integral och en
  tolkning.
- Eleven måste själv välja metod, men valet är ett av de vanliga i kursen.
- Sambandet mellan representationer: från graf eller verbal beskrivning
  till formel (bestäm A, k och B i en sinusfunktion ur en graf), från
  villkor till konstanter (en kvadratisk ekvation med reella koefficienter
  har en given komplex rot).
- Enklare resonemang: förklara varför en elevs påstående stämmer eller inte
  (till exempel att reella koefficienter kräver att komplexa rötter kommer i
  konjugerade par), undersök hur antalet lösningar beror på en konstant när
  fallen är få och tydliga.
- Typiska formuleringar: "Bestäm de reella konstanterna a och b", "Bestäm
  övriga lösningar till ekvationen", "Bestäm linjens ekvation", "Visa att",
  "Undersök om", "Förklara hur … kan ha resonerat", "Svara exakt", "Svara
  med minst tre värdesiffror".

### Uppgiftstyper

1. Lösa en trigonometrisk ekvation där vinkeln är en multipel av x och
   lösningsmängden ska anges fullständigt, eller en ekvation som via
   trigonometriska ettan eller dubbla vinkeln blir en andragradsekvation i
   sinus eller cosinus.
2. Bestämma ett exakt värde (till exempel tangens) när sinus i kvadrat och
   ett vinkelintervall är givna, så att tecknet måste motiveras med
   kvadranten.
3. Bestämma ekvationen för tangenten till en sammansatt funktion (en rot
   av ett linjärt uttryck, en logaritm av en kvadrat) i en given punkt.
4. Bestämma två konstanter i en rationell funktion eller en funktion med
   logaritm ur två villkor på funktionsvärde och derivata.
5. Lösa en tredje- eller fjärdegradsekvation där en rot eller en faktor är
   given, med polynomdivision, och visa delbarhet.
6. Bestämma reella koefficienter i en andragradsekvation när en icke-reell
   rot är given, eller lösa ekvationer av typen z³ = ett rent imaginärt tal.
7. Visa en trigonometrisk identitet som kräver dubbla vinkeln och
   förlängning till gemensam nämnare.
8. Bestämma arean mellan två kurvor där skärningspunkten måste bestämmas
   med digitalt verktyg, eller bestämma en integrationsgräns ur ett
   areavillkor.
9. Bestämma A, B och C i en sinus- eller cosinusmodell ur en graf eller
   tabell, och använda modellen för en fråga om tid (när är värdet över en
   gräns, hur länge).
10. Använda en täthetsfunktion: kontrollera att den är en täthetsfunktion,
    beräkna sannolikheten för ett intervall eller bestämma medianen.

### Vanliga fällor

- Att ge en Mellan-uppgift där vägen står utskriven i deluppgifter (a)
  "dela med (x − 2)", b) "lös andragradsekvationen"). Proven ger ofta bara
  ekvationen och den kända roten.
- Att låta modelluppgifter ha konstanter som går jämnt upp. Proven ger
  realistiska värden och kräver svar med angiven noggrannhet.
- Att glömma att reella koefficienter är en förutsättning för
  konjugatsatsen. Skriv ut det i uppgiften när det används.
- Att blanda ihop Mellan och Avancerad när en konstant förekommer: att
  bestämma en konstant ur ett villkor är normalt C; att undersöka hur något
  beror av en konstant för alla värden är A.

## Avancerad (A-poäng)

### Kännetecken

- **Vägen är inte given.** Eleven ska själv hitta strukturen: känna igen en
  formel baklänges (en produktregel i integranden, en dubbla vinkeln i en
  primitiv funktion, en derivatas definition i ett gränsvärde), välja
  koordinatsystem och variabel i en modell, eller översätta ett geometriskt
  villkor i talplanet till en ekvation.
- **Generalitet.** Parametrar i stället för tal: en funktion med två okända
  konstanter, en area för alla värden på k, en funktion h definierad ur en
  okänd funktion f där bara f och dess derivator i en punkt är kända, ett
  uttryck för en hastighet i bokstäver (L, C, t). Svaret är ofta ett villkor
  eller ett uttryck, inte ett tal.
- **Fullständighet.** Alla fall ska utredas: konstanten noll, olika tecken,
  heltal n i alla restklasser, intervallets ändpunkter, alla rötter.
  Bedömningsanvisningarna ger den sista A-poängen just för specialfallet.
- **Bevis.** "Visa att" på A-nivå kräver en kedja där varje steg motiveras:
  att en ekvation saknar lösningar i ett intervall, att två areor alltid är
  lika, att en funktion är avtagande i ett intervall, att ett
  trigonometriskt värde är exakt ett visst uttryck.
- **Ny kontext med modellering.** Delprov D-uppgifterna sätter kursens
  verktyg i ett sammanhang eleven inte sett: en roterande skiva med en
  laser, en ballong som blåses upp, en behållare som fylls, en frukt som
  delas, en boll som är en ellipsoid, solfläckar, en fjäder med en kula,
  vindkraft med en effektformel. Eleven måste själv teckna sambandet.
- **Kombination av två kapitel.** Integral plus trigonometrisk modell,
  derivata plus komplexa tal, kurvkonstruktion plus parameter, integral
  plus optimering (en integral som funktion av sina gränser).
- Typiska formuleringar: "Undersök vilka värden på a och b som är möjliga",
  "Bestäm … för alla funktioner f med följande egenskaper", "Visa att …
  oavsett värde på k", "Undersök hur … beror av A och k", "Bestäm ett
  uttryck för", "Bestäm alla heltal n", "Markera alla z som uppfyller",
  "Ge ett exempel på", "Visa att ekvationen saknar lösningar i intervallet",
  "Hjälp … att lösa uppgiften korrekt" (en felaktig elevlösning ska rättas).

### Uppgiftstyper

1. **Konstanter ur ett extremvärdesvillkor med fallindelning.** En funktion
   med två konstanter, en polynomdel och en trigonometrisk del, ska ha
   maximum (eller minimum) i en given punkt. Förstaderivatan ger den ena
   konstanten, andraderivatan ger ett villkor på den andra, och fallet där
   andraderivatan är noll måste utredas separat med teckenstudium eller
   högre derivata.
2. **Derivator av en sammansatt okänd funktion.** En ny funktion byggs ur en
   okänd funktion (kvadraten av den, den i en annan funktion, en produkt med
   en känd funktion), och bara värdena av f, f′ och f″ i en punkt är kända.
   Eleven ska bestämma andraderivatan av den nya funktionen i punkten, eller
   avgöra om den har extrempunkt där.
3. **Relaterade förändringshastigheter i ny geometri.** Ett avstånd, en
   volym eller en vattennivå beror på en vinkel eller en annan storhet som
   ändras med känd hastighet. Eleven tecknar sambandet ur figuren (tangens i
   en rätvinklig triangel, volymen av ett klotsegment eller en kon) och
   deriverar med kedjeregeln. Svaret kan vara ett generellt uttryck.
4. **Generell area med parameter.** Två kurvor där den ena innehåller en
   parameter innesluter två områden. Visa att områdena alltid har samma
   area, eller undersök hur arean mellan f och k·f beror på k och på
   arean under f (med fallen k större och mindre än ett).
5. **Integral som funktion av sina gränser.** En bestämd integral av ett
   andragradsuttryck med variabla gränser a och b: bestäm när integralen
   blir största möjliga, eller hur stort avståndet mellan gränserna högst
   kan bli om integralen ska vara noll (symmetri kring parabelns
   symmetrilinje).
6. **Rotationskropp i ny kontext.** Rotation kring en linje parallell med en
   axel, rotation kring y-axeln där funktionen måste lösas ut, en ellips som
   roterar, ett klot som skärs av ett plan, en vas mellan två kurvor. Eleven
   väljer funktion, gränser och metod själv.
7. **Trigonometrisk modell där alla konstanter ska bestämmas ur ord.**
   Perioden, skillnaden mellan högsta och lägsta värdet och en
   tidpunkt för maximum anges i text, och ett värde en stund senare ger den
   sista konstanten. Eller: modellen kombineras med en annan funktion
   (effekt som tredje potensen av vindhastigheten) och en integral över ett
   dygn, med ett tak över vissa värden.
8. **Trigonometriskt bevis eller exakt värde utan räknare.** Visa att en
   ekvation saknar lösningar i ett intervall genom att skriva om med en
   additionsformel; visa ett exakt värde för en vinkel som inte är
   standard genom att dela den i två standardvinklar; bestäm ett värde av
   en fyrdubbel vinkel ur cosinus av den dubbla med båda tecknen motiverade;
   visa att ett rotuttryck av cosinus är avtagande i ett intervall.
9. **Komplexa tal: villkor och heltal.** Bestäm alla positiva heltal n så att
   en potens av ett komplext tal blir reell eller lika med ett givet tal;
   undersök för vilka heltal p ett givet tal på polär form löser en
   ekvation av typen zᵖ = i; bestäm i vilket område z₂ ligger när z₁ ligger i
   ett vinkelområde och z₂ är z₁ gånger ett givet tal.
10. **Geometriska orter i talplanet.** Markera alla z som uppfyller ett
    villkor med absolutbelopp och konjugat (två avstånd lika, summan och
    differensen mot konjugatet lika stora till beloppet), eller beskriv ett
    område med en olikhet; lösningen ska härleda ortens ekvation, inte gissa
    den ur figuren.

### Vanliga fällor

- **För enkla Avancerad-uppgifter.** Att bestämma en konstant ur ett enda
  villkor, att lösa en ekvation med given rot eller att maximera en
  färdigtecknad funktion är inte A. Fråga: finns det ett steg där eleven
  måste se något som inte står i uppgiften, eller ett fall som lätt glöms?
  Om inte, är uppgiften Mellan.
- **Vägen avslöjad i deluppgifter.** En A-uppgift får ha a) och b), men
  b) får inte vara "använd resultatet i a)" på ett sätt som tar bort
  insikten. Proven låter A-delen stå ensam.
- **Specialfall som saknas i facit.** Om uppgiften har en parameter ska
  lösningsförslaget utreda alla fall, även konstanten noll och likhet, och
  svaret ska ange villkoret fullständigt.
- **Trigonometriska svar som tappar lösningar.** Ett "alla heltal n"-svar
  ska täcka både positiva och negativa restklasser; en trigonometrisk
  ekvation ska ha båda lösningsserierna; i ett bevis om ett intervall ska
  ändpunkterna behandlas.
- **Modeller som inte går ihop.** Konstanterna i en modell ska räknas fram
  och sedan kontrolleras mot varje uppgift i texten (maximum vid rätt
  klockslag, rätt värde en timme senare). Räkna om allt i Node innan
  uppgiften skrivs.
- **Notation som inte skulle få AK.** Lösningsförslaget ska ha dx, gränser
  vid hakparentesen, parentes kring integranden, ⟺ eller ord mellan
  ekvationsled och ett tydligt svar efter varje deluppgift.
- **Avskrivna provuppgifter.** Laserpekaren, ballongen och rugbybollen är
  provens egna kontexter. Använd typen men byt kontext, storheter och
  frågeställning (till exempel en strålkastare som följer en löpare, en
  ballong som töms, en kopp med en annan form).

## Kapitel för kapitel: vilka A-uppgifter proven brukar ha

Kapitlen följer `data/katalog.js`. Proven från Gy11 hade också
differentialekvationer (bestäm en konstant så att en exponentialfunktion
löser ekvationen) och normalfördelningen. Differentialekvationer ingår inte
i dagens kurs; skriv inga uppgifter om dem. Täthetsfunktioner finns i
avsnitt 3.6. Vinklar betecknas α, β enligt sajtens regel, fast proven
använder v.

### Kapitel 1: Trigonometri

- Exakt värde av en icke-standardvinkel genom att skriva den som summa
  eller differens av två standardvinklar, med rotuttryck som ska förenklas
  till en given form.
- Visa att en ekvation med en vinkel och en fast vinkel saknar lösningar i
  ett intervall (skriv om med additions- eller subtraktionsformeln och
  resonera om värdemängden).
- Bestäm ett värde av en multipel av vinkeln (fyrdubbla, trippla) när ett
  annat trigonometriskt värde är givet, med tecknet utrett utan att vinkeln
  är känd.
- Ekvationer som är polynomekvationer i cos x eller sin x, där en graf
  till motsvarande polynom ges och eleven ska se substitutionen.
- Undersök hur antalet lösningar i ett intervall beror på en konstant
  (amplituden mot högerledet, med fallen lika, större och mindre).
- Konstruktionsuppgift: ge ett exempel på en trigonometrisk ekvation som
  har två givna lösningsserier, eller en funktion med given värdemängd.
- Trigonometriska modeller där alla fyra konstanterna bestäms ur en
  verbal beskrivning, där fasförskjutningen är den svåra delen, och en
  uppföljande fråga om riktning eller tid.
- Geometri med vinkelhalvering eller två rätvinkliga trianglar där ett
  exakt längdvärde ska visas med dubbla vinkeln.

### Kapitel 2: Derivator och kurvor

- Konstanter i en funktion med polynomdel och trigonometrisk del så att
  extrempunkten ligger i en given punkt, med fallindelning.
- Visa att en tredjegradsfunktion med en parameter saknar extrempunkter för
  vissa parametervärden, och bestäm exakt vilka.
- Derivator av sammansättningar med en okänd funktion (kvadraten av f,
  f(g(x))) när bara värden i en punkt är givna, eller avläsning av f och
  tangenter ur en figur.
- Relaterade förändringshastigheter: avstånd längs en vägg från en
  roterande ljuskälla, vattennivån i en kon eller sfär, radien hos ett klot
  vars volym ökar med konstant hastighet. Ofta ett generellt svar.
- Visa att en funktion är avtagande eller växande i ett intervall genom att
  förenkla derivatan och resonera om dess tecken och om var den är
  definierad.
- Tangent som också tangerar en annan kurva, eller punkt där en given linje
  tangerar en trigonometrisk kurva, med exakt svar.
- Asymptoter och kurvskiss för en rationell funktion med sned asymptot, en
  olikhet som löses med hjälp av skissen, eller identifiering av vilken
  funktion som har exakt två givna asymptoter.
- Granska en felaktig elevlösning om största värde eller extrempunkt och
  rätta den med motivering.

### Kapitel 3: Integraler

- Integral där integranden är derivatan av en produkt, så att eleven ska se
  produktregeln baklänges i stället för att integrera term för term.
- Primitiv funktion till en produkt av sinus och cosinus av samma vinkel
  (dubbla vinkeln baklänges) eller till sinus gånger en potens av cosinus
  (kedjeregeln baklänges).
- Bestäm rötterna till f(x) = g(x) när bara primitiva funktioner till f och
  g är givna.
- Area mellan kurvor med parameter: visa att två areor är lika oavsett
  parameter, eller uttryck arean i en känd area och en konstant.
- Integral som funktion av sina gränser: maximera integralen eller
  bestäm största avståndet mellan gränserna under ett villkor.
- Areavillkor i ny geometri: en punkt på en kurva bestämmer en rektangel
  som kurvan delar i två delar, och en av delarnas area är given.
- Rotationskroppar: rotation kring en linje som inte är en axel, kring
  y-axeln med utlöst funktion, en ellips, ett klotsegment, ett föremål
  mellan två kurvor (volym av material).
- Modellering där en förändringshastighet ges stegvis (konstant en tid,
  sedan en funktion) och tiden tills en total mängd uppnås ska bestämmas.
- Täthetsfunktioner med en okänd konstant som bestäms ur villkoret att
  totala sannolikheten är ett, följt av en fråga om median eller om en
  gräns som en viss andel underskrider.

### Kapitel 4: Komplexa tal

- Bestäm alla heltal n så att en potens av ett komplext tal blir reell,
  rent imaginär eller lika med ett givet tal, och motivera varför inga
  andra n fungerar.
- Givet en rot i polär form till zᵖ = w: visa att den löser ekvationen för
  ett visst p och bestäm alla p för vilka den gör det.
- Geometriska orter i talplanet: likhet mellan två avstånd, villkor med
  konjugat, realdel lika med imaginärdel av en förskjutning; markera alla z
  och härled ortens ekvation.
- Område i talplanet efter multiplikation: var hamnar z₂ = z₁ · w när z₁
  ligger i ett givet vinkelområde (argumenten adderas, beloppen
  multipliceras).
- Polynomekvation av högre grad med reella koefficienter där en faktor är
  given och delbarhet ska visas, eller där delbarheten undersöks för
  okända koefficienter.
- Ekvationer med både z och z̄ (eller |z|) som löses genom att sätta
  z = a + bi och jämföra real- och imaginärdel.
- För vilka värden på en reell konstant ligger roten till en linjär
  komplex ekvation i en given kvadrant.
- Största eller minsta möjliga belopp av en summa när beloppen av termerna
  är kända (triangelolikheten tolkad geometriskt).
- Eulers formel: belopp och argument för e upphöjt till ett komplext tal,
  och omskrivningar mellan polär form och exponentialform.

## Matematik specialisering (maspec)

Kursen är dold och har i dag två avsnitt om vektorer (`maspec-4.1`,
`maspec-4.2`). Det finns inga nationella prov att kalibrera mot. Använd
samma nivåbeskrivningar som ovan:

- **Grund**: en räkneoperation med vektorer i rutnät eller koordinater
  (addition, multiplikation med tal, längd, ortsvektor).
- **Mellan**: flera operationer i följd, uttrycka en vektor i två givna
  vektorer, avgöra om två vektorer är parallella och bestämma k.
- **Avancerad**: bevis med vektorer (diagonalerna i en parallellogram
  halverar varandra, mittpunktssträckan i en triangel), generella uttryck
  med parametrar, villkor för att tre punkter ligger på en linje, och
  fysikaliska tillämpningar där en resultant ska bli noll med en okänd
  storlek och riktning.
