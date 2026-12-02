# Kalibrering: Matematik fortsättning nivå 1c och 1b (ma3c, ma3b)

Måttstock för agenter som skriver nya övningar i `data/ovningar.js` för
Matematik fortsättning nivå 1c (kurskod `ma3c`) och de egna avsnitten i
nivå 1b (`ma3b`) på nivåerna Grund (level 1), Mellan (level 2) och
Avancerad (level 3). Grund ska motsvara uppgifter som ger E-poäng på de
nationella proven, Mellan C-poäng och Avancerad A-poäng.

## Underlag

Genomgånget 2026-12-01:

- Nationella prov Ma 3c (`NP/Matematik fortsättning nivå 1c/`): HT12, VT13,
  HT13, VT14, HT14, VT15, HT15, VT16, HT16, VT17, HT17, VT18 och VT22. Alla
  delprov B, C och D lästa, med bedömningsanvisningarna för VT15, HT13 och
  VT18 lästa i detalj (poängfördelning per uppgift, krav för AR, APL, AM och
  AK, kommentarer till bedömda elevlösningar).
- Nationella prov Ma 3b (`NP/Matematik fortsättning nivå 1b/`): alla tretton
  prov HT12 till VT22 genomsökta efter de moment som bara finns i 1b
  (geometrisk summa, sparande, linjär optimering), med bedömningsanvisningarna
  för VT22 lästa i detalj. Proven delar annars de flesta uppgifterna med 3c.
- `data/np/ma3c-vt2018.js` och `data/np/ma3c-vt2022.js` (sajtens egna
  genomgångar av två av proven, med poängfördelning per uppgift).
- `OVNINGAR.md` och de befintliga ma3c- och ma3b-övningarna i
  `data/ovningar.js`.

### Viktig iakttagelse om de befintliga övningarna

Alla 49 avsnitt (42 ma3c och 7 egna ma3b) har i dag 3 + 2 + 1 uppgifter.
De befintliga level 3-uppgifterna ligger i praktiken på **C-nivå**: en
gränsvärdesuppgift där en konstant ska väljas så att faktorn går att
förkorta, derivatans definition för x³, area mellan en rät linje genom origo
och en parabel med en konstant, en höjd ur två höjdvinklar, skulden efter två
annuitetsbetalningar. Använd dem inte som förebild för Avancerad. De
befintliga level 2 ligger ofta på E-nivå (area mellan två kurvor där det är
angivet vilken som är övre, maximum av en färdig andragradsfunktion). En ny
Avancerad-uppgift ska vara tydligt svårare än allt som står i avsnittet i dag.

### Hur proven är uppbyggda

- De skriftliga delproven ger cirka 57 till 67 poäng, ungefär 23 E, 23 C och
  18 till 20 A. För provbetyget A krävs drygt hälften av A-poängen.
- **Delprov B**: kortsvar utan digitala verktyg, ofta en poäng. Här ligger
  många enpoängs A-uppgifter som prövar begreppsförståelse: ett exempel som
  uppfyller två villkor samtidigt, en egenskap hos f″ ur en graf, största
  möjliga funktionsvärde givet gränser för derivatan, ett värde på en
  integralgräns ur grafen till f, en förenkling som kräver att eleven ser en
  gemensam faktor i potensform.
- **Delprov C**: fullständiga lösningar utan digitala verktyg. A-uppgifterna
  här är oftast generella: konstanter i stället för tal i derivatans
  definition, i en integral eller i ett gränsvärde; "undersök vilka värden
  konstanterna kan anta"; bevis för alla tangenter till en kurva.
- **Delprov D**: fullständiga lösningar med digitala verktyg. A-uppgifterna
  är oftast optimering i en ny verklig kontext (burk, smycke, spegel,
  fågelbad, rabatt, tygservett) där eleven själv tecknar funktionen i en
  variabel ur ett bivillkor, eller modellering med integraler och
  exponentialfunktioner där en okänd konstant först måste bestämmas.
- A-uppgifter med fullständig lösning ger normalt 2 till 4 poäng. En
  fyrpoängare består typiskt av ansats (APL/AM), fortsättning, korrekt svar
  med verifiering av max eller min, och en kommunikationspoäng (AK).
- Förmågorna: B begrepp, P procedur, PL problemlösning, M modellering,
  R resonemang, K kommunikation. A-poängen är nästan alltid APL, AM, AR, AB
  eller AK. AP förekommer bara när proceduren är krävande (en ändringskvot
  med bråk och parametrar som ska förenklas till en form där gränsvärdet kan
  tas).

### Vad bedömningsanvisningarna kräver på de olika nivåerna

- **E**: "godtagbar ansats ... med i övrigt godtagbar lösning med korrekt
  svar". Ansatsen är att derivera och sätta derivatan lika med noll, sätta in
  i formeln, bestämma en primitiv funktion. Ett resonemang på E-nivå är
  "enkelt" (en mening om att derivatan är positiv).
- **C**: ansatsen är att tolka situationen och välja rätt verktyg: teckna
  ändringskvoten korrekt, ställa upp integralen med rätt gränser när
  gränserna inte är givna, översätta en hastighet till en integral, ställa
  upp olikheterna i en linjär optimering. Resonemang ska vara "välgrundat",
  och ett bevis ska vara "slutfört" (en slutsats av typen "alltså är A₁ = 2A₂"
  måste stå, annars ges poängen inte).
- **A**: ansatsen är själva insikten: att tangentens skärning med x-axeln kan
  uttryckas i parametern, att integralens värde är en funktion av gränsen och
  kan optimeras, att ett villkor på derivatans nollställen översätts till ett
  villkor på konstanten, att den okända konstanten i en exponentialmodell
  bestäms ur ett villkor på derivatan. Resonemang ska vara "välgrundat och
  nyanserat": alla fall behandlas, och det ska framgå varför en konstant kan
  anta vilket värde som helst när den inte påverkar villkoret. Max och min
  ska verifieras (teckenschema eller andraderivata), annars ges inte den sista
  poängen. AK kräver en fullständig, välstrukturerad lösning med bara
  relevanta delar, korrekta symboler (f′(x), lim, ∫, dx, VL, HL, ⟺),
  definierade variabler och figur med införda beteckningar.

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

Typfall i Ma 3c och Ma 3b:

- Derivera och integrera med reglerna, gränsvärden, teckentabeller och
  extrempunkter med snälla tal: utan.
- Tillämpningar med exponentialmodeller ($e^{0{,}12t}$) och decimalsvar:
  med räknare.
- Derivata, integral eller ekvation som inte går att lösa algebraiskt på
  kursens nivå (avsnitten med digitala hjälpmedel): GeoGebra.
- Triangelsatserna med mätvärden (1c) och geometrisk summa med räntor och
  annuiteter (1b): med räknare. Linjär optimering med hörnpunktsmetoden och
  snälla hörn (1b): utan.

## Grund (E-poäng)

### Kännetecken

- Ett eller två tankesteg. Metoden framgår av uppgiften eller avsnittets
  rubrik ("Använd derivata och bestäm", "Bestäm den primitiva funktionen").
- Funktionen är given, ofta som polynom eller som en enkel
  exponentialfunktion med e. Talen är vänliga.
- Typiska formuleringar: "Bestäm f′(x)", "Förenkla så långt som möjligt",
  "Bestäm det exakta värdet av", "Beräkna", "Bestäm gränsvärdet", "Använd
  derivata för att bestämma koordinaterna för eventuella maximi-, minimi- och
  terrasspunkter", "Vad betyder V′(3) i detta sammanhang?" med flerval.
- Standardkontexter med direkt tolkning: en volymfunktion som redan är
  tecknad, en temperaturmodell där värdet vid tiden noll ska bestämmas, en
  sparplan med fast insättning och given ränta.
- Svaret är ett tal, en punkt eller ett enkelt uttryck.

### Uppgiftstyper (beskrivna med egna ord)

1. Derivera ett polynom, en potensfunktion med negativ eller bråkexponent
   (efter omskrivning av rot eller bråk) eller en funktion med e^(kx).
2. Förenkla ett rationellt uttryck genom att bryta ut en gemensam faktor
   eller använda konjugatregeln i ett steg; ange för vilka x ett uttryck inte
   är definierat.
3. Bestäm ett gränsvärde genom direkt insättning, eller ett gränsvärde då x
   går mot oändligheten för en enkel kvot.
4. Beräkna en sekants lutning mellan två givna punkter på en graf, eller
   avläs tangentens lutning i en ritad graf.
5. En färdig funktion (volym, inkomst, höjd) ska maximeras: derivera, lös
   f′(x) = 0, välj rätt rot och verifiera.
6. Bestäm extrempunkternas koordinater och karaktär för ett tredjegradspolynom
   med teckenschema eller andraderivata.
7. Bestäm en primitiv funktion, eller den primitiva funktion som går genom en
   given punkt, för ett polynom.
8. Beräkna en integral med fundamentalsatsen, eller arean mellan en positiv
   kurva och x-axeln mellan givna gränser.
9. Sätt in i en exponentialmodell eller lös en ekvation e^(kx) = a med ln.
10. (1c) Exakta värden för sin och cos vid standardvinklar, en vinkel ur
    enhetscirkeln, en sida med sinussatsen eller areasatsen i en figur där
    satsen framgår. (1b) Bestäm ett element eller antalet termer i en
    geometrisk summa, eller saldot efter regelbundna insättningar med
    summaformeln.

### Vanliga fällor (för den som skriver)

- En Grund-uppgift får inte kräva att eleven själv tecknar funktionen ur en
  text; då är den Mellan.
- Skriv inte ut "derivatan är ..." eller "den övre funktionen är ..." i en
  Mellan-uppgift, men gör gärna det i Grund.
- Ett flerval om tolkningen av f′(a) eller ∫f(x)dx är Grund om alternativen
  skiljer sig i ord som "hastighet" och "mängd"; det blir Mellan när enheten
  eller tidsintervallet måste tolkas.
- Undvik fula tal i delprov B-stil; rutin ska kännas som rutin.

## Mellan (C-poäng)

### Kännetecken

- Flera steg där eleven tolkar och väljer: integralens gränser ur
  skärningspunkter, en ändringskvot som ska tecknas och förenklas, ett
  bivillkor som ger en variabel i den andra.
- Uppgiften ger talen men inte metoden. Eleven ska känna igen när det är en
  derivata (hastighet, "hur snabbt"), en integral (total förändring ur en
  hastighet) eller ett gränsvärde ("närmar sig en undre gräns").
- Enklare generella inslag: derivatans definition för en enkel funktion med
  tal, en konstant i en integral som bestäms ur en given area, ett påstående
  om antalet extrempunkter som ska bemötas med derivatan, en egenskap som ska
  visas för tangenter i två symmetriska punkter.
- Formuleringar: "Bestäm ... så att", "Avgör", "Har ... rätt? Motivera ditt
  svar", "Visa att", "Bestäm hur snabbt ... sjunker", "Tolka ... i detta
  sammanhang", "Kan ... bli ...? Motivera".
- Resonemanget ska vara välgrundat men behöver bara ett fall och en väg.

### Uppgiftstyper

1. Bestäm derivatan med derivatans definition för en andragradsfunktion eller
   1/x med tal, med alla förenklingssteg och gränsvärdet utskrivet.
2. Lös f′(x) = a för en funktion med både e-term och polynomterm, eller lös
   f′(x) = g′(x) för två olika funktionstyper med digitalt verktyg.
3. Bestäm var en tangent med given lutning tangerar en kurva, eller var en
   tangent i en given punkt skär en axel.
4. Bestäm en konstant i en funktion så att arean under kurvan över ett givet
   intervall får ett visst värde.
5. Area mellan två kurvor där skärningspunkterna först måste bestämmas
   algebraiskt och eleven själv avgör vilken kurva som ligger överst.
6. En hastighetsfunktion (röster per minut, liter per timme) där totalmängden
   är given och tiden ska bestämmas genom att integralen sätts lika med
   totalen.
7. En exponentialmodell där "hur snabbt" vid en tidpunkt, en gräns då tiden
   går mot oändligheten eller "när är förändringshastigheten hälften så stor"
   ska bestämmas, med enhet och tolkning.
8. Bemöt ett påstående om antalet extrempunkter eller nollställen med derivata
   och ett välgrundat resonemang.
9. (1c) Två triangelsatser i följd: en sida med cosinussatsen och sedan en
   vinkel eller en area, eller en fyrhörning som delas i två trianglar.
   (1b) Linjär optimering med två produkter: teckna olikheterna och
   målfunktionen ur en text och undersök hörnpunkterna.
10. (1b) Ett sparande där det årliga beloppet, antalet insättningar eller
    räntan ska bestämmas ur ett önskat slutvärde, med insättningen i början
    eller slutet av året tolkad rätt.

### Vanliga fällor

- En lång räkning med en uppenbar metod är fortfarande Mellan, inte Avancerad
  (se demoteringstestet i `OVNINGAR.md`). Derivatans definition för x³ med tal
  är Mellan.
- Att lösa en ekvation med digitalt verktyg höjer inte nivån.
- Ett "visa att" där sambandet bara följer av att man sätter in a och −a är
  Mellan, även om det står "oavsett värde på a".
- En gränsvärdesuppgift där konstanten väljs så att en faktor kan förkortas
  är Mellan om faktorn syns direkt.

## Avancerad (A-poäng)

### Kännetecken

- **Okänd väg.** Uppgiften säger vad som ska bestämmas men inte hur. Den
  första poängen ges för insikten som öppnar problemet: att teckna tangentens
  ekvation i en godtycklig punkt, att uttrycka integralen som en funktion av
  sin övre gräns eller en parameter, att översätta "två extrempunkter" till
  "derivatan har två olika nollställen", att en exponentiell tillväxt med
  given tillväxthastighet ger konstanten k.
- **Generellt eller symboliskt.** Konstanter i stället för tal (a, b, k, m,
  A), svaret uttryckt i en parameter, "oavsett var tangenten tangerar",
  "för alla", "undersök vilka värden konstanterna kan anta".
- **Optimering och modellering i ny kontext.** Eleven inför själv en variabel,
  tecknar storheten som ska optimeras med hjälp av ett bivillkor (volym,
  area, kostnad per ytenhet), bestämmer definitionsmängden och verifierar att
  extremvärdet verkligen är max eller min. Ofta två materialpriser, en
  inskriven rektangel med hörn på två olika kurvor, eller ett avskuret hörn.
- **Undersökande och nyanserade resonemang.** "Undersök", "Bestäm vilka
  värden ... kan anta", "Hur många lösningar har", "Mellan vilka värden".
  Alla fall ska behandlas, och gränsfallen motiveras: värdemängden för en
  hastighet under ett intervall kräver både ändpunkterna och derivatans
  nollställen; antalet nollställen för en strängt växande funktion kräver
  både att den är växande och att den antar både negativa och positiva värden.
- **Bevis.** "Bevisa", "Visa att", gärna i geometri (areasatsen i två
  trianglar med supplementvinklar, cosinussatsen för en spetsig vinkel) eller
  för en familj av kurvor (triangeln under en tangent har samma area för alla
  tangeringspunkter). Varje steg motiveras, och slutsatsen skrivs ut.
- **Kombination av kapitel.** Derivata och integral i samma uppgift (tangent
  som avgränsar en triangel med given area), exponentialfunktion och
  integral (förbrukning längs en sträcka), primitiv funktion och villkor på
  derivatan.
- **Formuleringar:** "Bestäm ... uttryckt i", "Undersök", "Visa algebraiskt
  att", "Bevisa att ... för alla", "för vilket värde på a får ... sitt största
  värde", "Svara exakt", "Motivera dina slutsatser".
- På delprov B finns enpoängs A-uppgifter som prövar en insikt utan räkning:
  största möjliga funktionsvärde givet gränser för derivatan, var f″ är
  negativ ur en graf, en exponentialfunktion som är växande men går mot noll,
  antalet nollställen hos ett polynom givet antalet extrempunkter och deras
  tecken, ett värde på a ur ∫f′(x)dx avläst i grafen till f. Sådana fungerar
  som Avancerad bara om insikten verkligen är icke-uppenbar; annars är de
  Mellan.

### Uppgiftstyper

1. Derivatans definition för en funktion med parametrar i ett bråk (konstant
   delat med en potens av x, gärna med två konstanter), där förenklingen till
   gränsvärdesform är det svåra.
2. Tangenter med parameter: visa att en storhet (area under tangenten,
   skärningspunkt, avstånd) är oberoende av tangeringspunkten, eller bestäm
   tangeringspunkterna för de tangenter som går genom en given punkt utanför
   kurvan.
3. En funktion med två konstanter där eleven undersöker vilka värden som ger
   två extrempunkter, en terrasspunkt eller inga extrempunkter, med
   fullständig fallindelning och motivering till att den ena konstanten är
   fri.
4. En integral med parameter i både integrand och gräns som ska maximeras
   eller minimeras med avseende på parametern, inklusive verifiering.
5. Ett område som avgränsas av en kurva och en tangent eller två
   parallellaxlade linjer genom en punkt på kurvan, där parametern bestäms så
   att två areor blir lika eller så att arean får ett visst värde.
6. Optimering med bivillkor i en ny konstruktion (förpackning med olika
   materialpriser för botten och mantel, en rektangel med hörn på två olika
   kurvor, en platta med en tråd fäst en bit från hörnen), där
   definitionsmängden och verifieringen ingår.
7. Exponentiell modell där en konstant bestäms ur ett villkor på
   förändringshastigheten, eller där en hastighet integreras och
   startvärdet måste tas med, följd av en fråga som kräver ekvationslösning.
8. Värdemängd: bestäm vilka värden en derivata (en tillväxthastighet) eller
   en areafunktion kan anta i ett intervall, med ändpunkter och inre
   extrempunkter.
9. Polynom bestämt ur villkor på derivator (en konstant andraderivata och två
   funktionsvärden, eller symmetri hos en tredjegradsfunktion) och sedan ett
   funktionsvärde i en ny punkt.
10. (1c) Geometriskt bevis med triangelsatserna eller ett exakt
    trigonometriskt värde uttryckt i en parameter ur en figur med
    enhetscirkeln. (1b) Generellt uttryck för en geometrisk summa ur två
    givna termer i en parameter, eller jämförelse av två sparplaner med olika
    intervall där ett förhållande ska visas oberoende av beloppet.

### Vanliga fällor

- **Det vanligaste felet är en "Avancerad" som egentligen är Mellan.** Om
  eleven kan läsa av metoden ur texten och sätta in tal i tur och ordning är
  uppgiften inte A, hur många steg den än har. Testa: vad är den första
  poängen? Är det en insikt eller en insättning?
- På proven ges en del A-poäng enbart för kommunikation (AK) eller för en
  krävande procedur (AP) i en uppgift som annars är C-nivå. Sådana uppgifter
  duger inte som Avancerad här; övningen ska kräva insikten.
- Ge inte bort insikten i texten ("teckna tangentens ekvation i punkten
  (a, f(a))", "uttryck integralen som en funktion av a"). Ge däremot gärna en
  figur med beteckningar, som proven gör.
- Ett "undersök" med ett enda svar utan fallindelning är ingen A-uppgift.
- Glöm inte verifieringen av max eller min i lösningen; den är en egen poäng
  på proven.
- Ett generellt svar ska kunna kontrolleras: lägg in villkor på konstanterna
  (a > 0, a ≠ 0) när uttrycket annars blir odefinierat eller byter tecken.
- Fältet `answer.value` kräver ett tal. För bevis och generella svar: använd
  flerval med väl valda distraktorer (ett specialfall som "bevis", en
  fallindelning som glömmer ett fall, en konstant som felaktigt begränsas)
  eller låt uppgiften sluta i ett kontrollerbart tal som följer av det
  generella resultatet. Lösningen ska ändå redovisa hela resonemanget.
- Lösningen ska kommuniceras på A-nivå: definierade variabler, figur med
  beteckningar, ⟺ mellan ekvivalenta led, motivering av varje steg och ett
  tydligt **Svar:**.

## Kapitel för kapitel: vilka A-uppgifter proven brukar ha

Kapitlen följer `data/katalog.js`. Nivå 1b delar kapitel 1, 3, 4 och 5 med
1c och avsnitten 2.1 till 2.4 (se `MA3B_SPEC`). Uppgifter i delade avsnitt
syns alltså även för 1b-elever: använd inte absolutbelopp eller trigonometri
där. Proven från Gy11 hade också cirkelns ekvation; den ingår inte i dagens
kurs, så skriv inga uppgifter om den. Vinklar betecknas α, β enligt sajtens
regel, fast proven använder v.

### Kapitel 1: Rationella uttryck och gränsvärden

- Bestäm alla värden på en konstant i täljaren som gör ett rationellt uttryck
  möjligt att förenkla (täljaren måste innehålla en av nämnarens faktorer;
  båda fallen ska hittas).
- Förenkling där gemensamma faktorer står i potensform med olika exponenter,
  eller där e-potenser och en parameter måste brytas ut.
- Konstruera ett rationellt uttryck som har ett givet nollställe och inte är
  definierat för två givna värden (enpoängs insiktsuppgift).
- Gränsvärde då x går mot oändligheten med en parameter, där parametern
  bestäms ur gränsvärdets värde och det ska motiveras varför termerna går mot
  noll.
- Ett gränsvärde som tolkas som en derivata eller en lutning ur en figur
  (kvoten känns igen som derivatans definition för en exponentialfunktion i
  noll).
- En modell som en rationell funktion (pris per meter, kostnad per enhet) där
  gränsvärdet för stora x ska visas och tolkas.

### Kapitel 2: Derivatan

- Derivatans definition med parametrar i en bråkfunktion, fullständigt
  förenklad.
- Största möjliga funktionsvärde i ett intervall när ett funktionsvärde och
  gränser för derivatan är givna (lutningsresonemang i båda riktningar).
- Villkoret för att en linje tangerar en kurva i en punkt, formulerat
  generellt (samma funktionsvärde och samma derivata).
- En differenskvot med litet h som ska kännas igen som en derivata och
  uppskattas utan räknare.
- En sekant mellan en fast och en rörlig punkt där den rörliga punkten ska
  bestämmas så att sekantens lutning får ett visst värde.
- (1c, 2.5) Deriverbarhet för en funktion med absolutbelopp eller en
  styckvis definierad funktion, där konstanter ska väljas så att funktionen
  blir kontinuerlig och deriverbar i skarven.
- (1b, 2.1 och 2.2) Proven har linjär optimering bara på E- och C-nivå. En
  A-uppgift byggs genom att låta en parameter i målfunktionen avgöra vilket
  hörn som blir optimalt (för vilka priser byter optimum hörn), genom att
  målfunktionen blir parallell med en kant så att oändligt många lösningar
  finns, eller genom att hörnet inte har heltalskoordinater och de närmaste
  tillåtna heltalspunkterna måste undersökas med motivering.

### Kapitel 3: Deriveringsregler

- Derivera en exponentialfunktion med annan bas eller med negativ exponent i
  nämnaren, där omskrivning till e eller till en bas krävs först (enpoäng).
- Bestäm en konstant i derivatan av en potens med π eller annan konstant i
  exponenten.
- Exponentiell tillväxt där bara ett värde och tillväxthastigheten vid samma
  tidpunkt är kända, och ett tidigare värde ska bestämmas.
- Visa ett samband för derivatan av en produkt av två linjära faktorer
  (kvoten f′/f skriven som en summa) utan produktregeln.
- Tangenter i två punkter på en kurva med parameter som ska visas parallella
  för alla värden på parametern.
- Tangenter genom en given punkt utanför kurvan, bestämda algebraiskt.
- En modell vars giltighet ska utvärderas (växer modellen för fort för större
  x, stämmer den över tid), med motivering ur derivatan.

### Kapitel 4: Kurvor och extremvärden

- Undersök vilka värden konstanterna i ett tredjegradspolynom kan anta för
  att grafen ska ha två extrempunkter eller en terrasspunkt; den konstant som
  inte påverkar derivatan ska motiveras som fri.
- Antalet reella lösningar till f(x) = 0 när f′ är given eller när det är känt
  att f′ > 0 för alla x; ett polynom av högre grad med givet antal
  extrempunkter och deras tecken.
- Värdemängden för en tillväxthastighet under en period (derivatans största
  och minsta värde i ett intervall, ändpunkterna inräknade).
- Var f″ är negativ eller noll, avläst ur en graf eller ur ett teckenschema
  för f′, och förklaring varför f″ är negativ i en maximipunkt.
- Optimering med bivillkor i en ny konstruktion: förpackning med olika
  materialpriser, inskriven rektangel med hörn på två kurvor, rabatt eller
  fågelbad med olika väggtjocklekar, en rektangel ur ett avskuret glas.
  Definitionsmängden och värdemängden för areafunktionen ingår ibland som
  egna delfrågor.
- Ett påstående om minsta värde i ett obegränsat intervall som ska bemötas
  med både extrempunkt och gränsbeteende.

### Kapitel 5: Integraler

- En integral med parameter (i integranden och som gräns) vars största värde
  ska bestämmas med derivata och verifieras.
- Area av en triangel eller ett område som avgränsas av en tangent, en
  lodrät linje och en axel, där parametern bestäms ur arean.
- Två areor som ska vara lika stora (under och över en kurva inom en
  rektangel), med svar exakt eller med digitalt verktyg.
- Bevis av ett generellt areaförhållande för en hel familj av kurvor
  (parabel med parameter i en rektangel, tredjegradskurvor i en kvadrat).
- Undersök vilka linjära funktioner som ger ett givet integralvärde över ett
  symmetriskt intervall (den ena konstanten är fri, den andra bestäms).
- En förbrukning eller tillväxt som hastighet där totalmängden ges som
  integral, startvärdet måste tas med och ekvationen löses för den övre
  gränsen.
- Fundamentalsatsen baklänges: ∫f′(x)dx med värdet avläst ur grafen till f,
  eller ∫f(x)dx ur grafen till F.
- En integral som modell för en diskret summa, där eleven förklarar varför
  integralen ger för litet eller för stort värde.

### Kapitel 6 (1c): Trigonometri och triangelsatserna

- Ett trigonometriskt värde uttryckt i en parameter ur en figur där
  enhetscirkeln kombineras med en tangentlinje och likformighet.
- cos av en supplementvinkel eller en vinkel i annan kvadrant ur ett givet
  sinusvärde, med tecknet motiverat.
- En olikhet mellan sin och cos i ett helt varv, lösta med enhetscirkeln.
- Bevis med areasatsen: två trianglar med vinklar som är supplementvinklar
  har lika stor area; bevis av cosinussatsen för en spetsig vinkel med en
  höjd och Pythagoras sats.
- Tillämpning där det inte framgår vilka trianglar som ska användas: en
  fyrhörning som delas på rätt sätt, ett mått som ska bestämmas så att två
  delareor blir lika.
- Proven från Gy11 hade bara enkla trigonometriska ekvationer på E-nivå. En
  A-uppgift i 6.3 och 6.4 byggs med en parameter (för vilka värden på a har
  ekvationen lösningar i ett intervall, hur många lösningar), eller med en
  ekvation som först måste skrivas om med tan eller enhetscirkelns symmetri.

### Kapitel 6 (1b): Geometrisk summa

- Ett generellt uttryck för en geometrisk summa när två termer på olika
  platser är givna i en parameter, förenklat så långt som möjligt.
- Bevis av summaformeln genom att multiplicera summan med kvoten och
  subtrahera, utfört generellt.
- Två sparplaner med olika insättningsintervall som ska ge samma slutvärde,
  där ett förhållande mellan beloppen ska visas oberoende av beloppets
  storlek.
- En summa med negativ kvot eller kvot mindre än ett, där en term eller
  antalet termer bestäms ur villkor.
- En modell som kombinerar exponentiell minskning och regelbundna tillskott
  (en population med årlig utplantering, ett värde som minskar medan
  avbetalningar görs), där en gräns eller en tidpunkt bestäms.
- Nuvärde och annuitetslån finns inte på de äldre proven. A-uppgifter där
  byggs som jämförelser (vilket av två lån eller betalningsalternativ är
  billigast i dagens värde), som baklängesproblem (vilken ränta eller vilket
  antal år ger en viss annuitet), eller som ett generellt uttryck för
  skulden efter n betalningar.
