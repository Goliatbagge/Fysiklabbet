/* index.js — manifest över interaktiva visualiseringar ("aha-maskiner").
 *
 * Laddas av katalog.html vid start (bara metadata — själva modulerna
 * lazy-laddas först när eleven klickar på Visualisering-kortet).
 *
 * Nyckel = teori-id. Flera avsnitt kan peka på samma fil (modulen
 * registrerar sig då för alla sina id:n i window.VISUALISERINGAR).
 *
 *   titel:       kort namn (visas på kortet i katalogen)
 *   beskrivning: en mening om vad eleven gör/ser
 *   fil:         sökväg till modulen (registrerar mount() i
 *                window.VISUALISERINGAR['<id>'])
 *
 * Masterlista över planerade visualiseringar: .claude/visualiseringar-plan.md
 */
window.VISUALISERINGAR_INDEX = {
    'ma3c-1.3': {
        titel: 'Rationella uttryckets hål',
        beskrivning: 'Dra mot hålet i grafen, zooma in och se vilken faktor i nämnaren som ger det.',
        fil: 'data/visualiseringar/ma3c-1.6.js'
    },
    'ma3c-1.6': {
        titel: 'Rationella uttryckets hål',
        beskrivning: 'Dra mot hålet i grafen och zooma in. Gränsvärdet finns, fast funktionsvärdet saknas.',
        fil: 'data/visualiseringar/ma3c-1.6.js'
    },
    'ma3c-2.1': {
        titel: 'Sekantens lutning',
        beskrivning: 'Flytta två punkter på kurvan och följ sekantens lutning i ändringskvoten.',
        fil: 'data/visualiseringar/ma3c-2.3.js'
    },
    'ma3c-2.2': {
        titel: 'Sekanten blir tangent',
        beskrivning: 'För ihop två punkter på kurvan och se hur sekanten närmar sig tangenten.',
        fil: 'data/visualiseringar/ma3c-2.3.js'
    },
    'ma3c-2.3': {
        titel: 'Sekanten blir tangent',
        beskrivning: 'Låt h gå mot 0 och se sekanten närma sig tangenten, precis som i derivatans definition.',
        fil: 'data/visualiseringar/ma3c-2.3.js'
    },
    'ma1c-1.2': {
        titel: 'Bråkverkstaden',
        beskrivning: 'Bråk som areor: förläng utan att arean ändras, och se varför addition kräver lika stora bitar.',
        fil: 'data/visualiseringar/ma1c-1.3.js'
    },
    'ma1c-1.3': {
        titel: 'Bråkverkstaden',
        beskrivning: 'Bråk som areor: förläng utan att arean ändras, och se varför addition kräver lika stora bitar.',
        fil: 'data/visualiseringar/ma1c-1.3.js'
    },
    'ma1c-1.4': {
        titel: 'Bråkverkstaden',
        beskrivning: 'Multiplikation som en del av en del i ett rutnät, och division som ”hur många gånger ryms?”.',
        fil: 'data/visualiseringar/ma1c-1.3.js'
    },
    'ma1c-1.6': {
        titel: 'Potenstrappan',
        beskrivning: 'Kliv nedåt genom exponenttrappan. Mönstret visar varför a⁰ = 1 och a⁻ⁿ = 1/aⁿ.',
        fil: 'data/visualiseringar/ma1c-1.6.js'
    },
    'ma1c-1.7': {
        titel: 'Potenstrappan',
        beskrivning: 'Kliv nedåt genom exponenttrappan. Mönstret visar varför a⁰ = 1 och a⁻ⁿ = 1/aⁿ.',
        fil: 'data/visualiseringar/ma1c-1.6.js'
    },
    'ma1c-2.11': {
        titel: 'Olikhetens vändpunkt',
        beskrivning: 'Dela med ett negativt tal och se hela tallinjen speglas kring 0. Det är därför tecknet vänds.',
        fil: 'data/visualiseringar/ma1c-2.11.js'
    },
    'ma1c-2.5': {
        titel: 'Ekvationsvågen',
        beskrivning: 'Gör samma operation på båda vågskålarna för att lösa ut x, och testa vad som händer om du fuskar.',
        fil: 'data/visualiseringar/ma1c-2.5.js'
    },
    'ma1c-2.6': {
        titel: 'Ekvationsvågen',
        beskrivning: 'Gör samma operation på båda vågskålarna för att lösa ut x, och testa vad som händer om du fuskar.',
        fil: 'data/visualiseringar/ma1c-2.5.js'
    },
    'ma1c-5.6': {
        titel: 'Träddiagram-byggaren',
        beskrivning: 'Bygg ett kulträd med och utan återläggning. Klicka på en väg för multiplikation och på en händelse för addition.',
        fil: 'data/visualiseringar/ma1c-5.7.js'
    },
    'ma1c-5.7': {
        titel: 'Träddiagram-byggaren',
        beskrivning: 'Bygg ett kulträd med och utan återläggning. Klicka på en väg för multiplikation och på en händelse för addition.',
        fil: 'data/visualiseringar/ma1c-5.7.js'
    },
    'ma1c-5.8': {
        titel: 'Träddiagram-byggaren',
        beskrivning: 'Bygg ett kulträd med och utan återläggning, och se komplementhändelsen ge samma svar med färre beräkningar.',
        fil: 'data/visualiseringar/ma1c-5.7.js'
    },
    'ma3c-2.5': {
        titel: 'Deriverbarhets-mikroskopet',
        beskrivning: 'Zooma in med linsen. Där funktionen är deriverbar rätas kurvan ut till en linje, men ett hörn förblir ett hörn.',
        fil: 'data/visualiseringar/ma3c-2.5.js'
    },
    'ma3c-4.1': {
        titel: 'Kör längs kurvan',
        beskrivning: 'Kör en bil längs kurvan, följ derivatans tecken och se teckentabellen fyllas i.',
        fil: 'data/visualiseringar/ma3c-4.1.js'
    },
    'ma3c-4.2': {
        titel: 'Kör längs kurvan',
        beskrivning: 'Kör en bil längs kurvan, följ derivatans tecken och se teckentabellen fyllas i.',
        fil: 'data/visualiseringar/ma3c-4.1.js'
    },
    'ma3c-4.4': {
        titel: 'Funktionen, derivatan och andraderivatan',
        beskrivning: 'Dra en lodrät linje genom graferna till f, f′ och f″ och se att en funktion kan vara avtagande samtidigt som grafen är konvex.',
        fil: 'data/visualiseringar/ma3c-4.4.js'
    },
    'ma3c-4.5': {
        titel: 'Kör längs kurvan: lutning och böjning',
        beskrivning: 'Kör en bil längs kurvan och se hur derivatan och andraderivatan hänger ihop med kurvans form.',
        fil: 'data/visualiseringar/ma3c-4.1.js'
    },
    'ma2c-1.1': {
        titel: 'Hur många lösningar har systemet?',
        beskrivning: 'Flytta två linjer och se när ekvationssystemet har en lösning, ingen lösning eller oändligt många.',
        fil: 'data/visualiseringar/ma2c-1.1.js'
    },
    'ma2c-1.2': {
        titel: 'Hur många lösningar har systemet?',
        beskrivning: 'Flytta två linjer och se när ekvationssystemet har en lösning, ingen lösning eller oändligt många.',
        fil: 'data/visualiseringar/ma2c-1.1.js'
    },
    'ma2c-1.3': {
        titel: 'Hur många lösningar har systemet?',
        beskrivning: 'Flytta två linjer och se när ekvationssystemet har en lösning, ingen lösning eller oändligt många.',
        fil: 'data/visualiseringar/ma2c-1.1.js'
    },
    'ma2c-1.4': {
        titel: 'Hur många lösningar har systemet?',
        beskrivning: 'Flytta två linjer och se när ekvationssystemet har en lösning, ingen lösning eller oändligt många.',
        fil: 'data/visualiseringar/ma2c-1.1.js'
    },
    'ma2c-2.1': {
        titel: 'Reglerna som areor',
        beskrivning: 'Se varför kvadreringsreglerna och konjugatregeln stämmer. Dra i figuren och flytta pusselbiten.',
        fil: 'data/visualiseringar/ma2c-2.1.js'
    },
    'ma3c-6.5': {
        titel: 'Vinkeln, höjden och arean',
        beskrivning: 'Dra i triangelns hörn och se hur vinkeln mellan två sidor bestämmer höjden och arean. Två olika vinklar kan ge samma area.',
        fil: 'data/visualiseringar/ma3c-6.5.js'
    },
    'ma3c-6.6': {
        titel: 'Sinussatsen',
        beskrivning: 'Dra i triangelns hörn och se att de tre kvoterna i sinussatsen är lika stora. Undersök sedan när två sidor och en vinkel ger två trianglar, en triangel eller ingen alls.',
        fil: 'data/visualiseringar/ma3c-6.6.js'
    },
    'ma3c-6.7': {
        titel: 'Cosinussatsen och Pythagoras sats',
        beskrivning: 'Ändra vinkeln mellan två sidor och se när cosinussatsen ger samma svar som Pythagoras sats.',
        fil: 'data/visualiseringar/ma3c-6.7.js'
    },
    'ma3c-6.8': {
        titel: 'Vilken sats passar?',
        beskrivning: 'Fem trianglar med olika kända mått. Välj areasatsen, sinussatsen eller cosinussatsen och få veta varför valet passar eller inte.',
        fil: 'data/visualiseringar/ma3c-6.8.js'
    },
    'ma3c-6.2': {
        titel: 'Punkten på enhetscirkeln',
        beskrivning: 'Dra punkten runt enhetscirkeln och se hur koordinaterna ger cosinus och sinus för alla vinklar, även negativa och större än 360°.',
        fil: 'data/visualiseringar/ma3c-6.2b.js'
    },
    'ma4-1.2': {
        titel: 'Punkten på enhetscirkeln',
        beskrivning: 'Dra punkten runt enhetscirkeln och se hur koordinaterna ger cosinus och sinus för alla vinklar, även negativa och större än 360°.',
        fil: 'data/visualiseringar/ma3c-6.2b.js'
    },
    'ma4-1.5': {
        titel: 'Bågen mätt i radier',
        beskrivning: 'Dra punkten runt cirkeln och se hur många radier som får plats längs bågen. Det är vinkeln i radianer.',
        fil: 'data/visualiseringar/ma4-1.5.js'
    },
    'ma4-1.6': {
        titel: 'Spegla och vrid i enhetscirkeln',
        beskrivning: 'Dra vinkeln v och välj ett samband. Se vad som händer med punktens koordinater.',
        fil: 'data/visualiseringar/ma4-1.6.js'
    },
    'ma4-1.8': {
        titel: 'Höjden sin(u + v) i två delar',
        beskrivning: 'Ändra vinklarna och se hur höjden sin(u + v) byggs av sträckorna sin u cos v och cos u sin v.',
        fil: 'data/visualiseringar/ma4-1.8.js'
    },
    'ma4-1.10': {
        titel: 'Från enhetscirkeln till grafen',
        beskrivning: 'Dra punkten runt enhetscirkeln och se sinuskurvan och cosinuskurvan ritas fram, varv efter varv.',
        fil: 'data/visualiseringar/ma4-1.10.js'
    },
    'ma3c-4.6': {
        titel: 'Lådan med störst volym',
        beskrivning: 'Klipp bort hörnen på ett kartongark, vik upp en låda och ta reda på när volymen är störst.',
        fil: 'data/visualiseringar/ma3c-4.6.js'
    },
    'ma3c-4.7': {
        titel: 'Lådan med störst volym',
        beskrivning: 'Klipp bort hörnen på ett kartongark, vik upp en låda och ta reda på när volymen är störst.',
        fil: 'data/visualiseringar/ma3c-4.6.js'
    },
    'ma4-2.9': {
        titel: 'Lådan med störst volym',
        beskrivning: 'Klipp bort hörnen på ett kartongark, vik upp en låda och ta reda på när volymen är störst.',
        fil: 'data/visualiseringar/ma3c-4.6.js'
    },
    'ma3c-5.1': {
        titel: 'Samtliga primitiva funktioner',
        beskrivning: 'Dra i C och se samtliga primitiva funktioner till 2x. Med ett villkor blir bara en av dem kvar.',
        fil: 'data/visualiseringar/ma3c-5.1.js'
    },
    'ma3c-5.2': {
        titel: 'Samtliga primitiva funktioner',
        beskrivning: 'Dra i C och se samtliga primitiva funktioner till 2x. Med ett villkor blir bara en av dem kvar.',
        fil: 'data/visualiseringar/ma3c-5.1.js'
    },
    'ma3c-5.3': {
        titel: 'Från rektanglar till integral',
        beskrivning: 'Täck området under en graf med allt fler rektanglar och se summan närma sig integralens värde.',
        fil: 'data/visualiseringar/ma3c-5.3.js'
    },
    'ma4-2.12': {
        titel: 'Närmare och närmare',
        beskrivning: 'Låt x gå mot ett tal eller mot oändligheten, ett steg i taget, och se om grafen har en asymptot eller ett hål.',
        fil: 'data/visualiseringar/ma4-2.12.js'
    },
    'ma4-2.13': {
        titel: 'Zooma ut',
        beskrivning: 'Zooma ut och se vilken linje grafen liknar allt mer: den sneda asymptoten.',
        fil: 'data/visualiseringar/ma4-2.13.js'
    },
    'ma4-2.14': {
        titel: 'Zooma ut',
        beskrivning: 'Zooma ut och se vilken linje grafen liknar allt mer: den sneda asymptoten.',
        fil: 'data/visualiseringar/ma4-2.13.js'
    },
    'ma4-3.2': {
        titel: 'Från rektanglar till integral',
        beskrivning: 'Täck området under en graf med allt fler rektanglar och se summan närma sig integralens värde.',
        fil: 'data/visualiseringar/ma3c-5.3.js'
    },
    'ma2c-5.2': {
        titel: 'Logaritmen som exponent',
        beskrivning: 'Dra en punkt längs kurvan y = 10^x, läs av logaritmen och se hur logaritmkurvan växer fram som en spegelbild.',
        fil: 'data/visualiseringar/ma2c-5.2.js'
    },
    'ma2c-5.3': {
        titel: 'Logaritmen som exponent',
        beskrivning: 'Lös 10^x = 5 genom att dra en punkt längs kurvan, och jämför med logaritmen.',
        fil: 'data/visualiseringar/ma2c-5.2.js'
    },
    'ma2c-5.6': {
        titel: 'Logaritmen som exponent',
        beskrivning: 'Byt bas till 2, 3 eller 10. Kurvorna är spegelbilder i linjen y = x för alla baser.',
        fil: 'data/visualiseringar/ma2c-5.2.js'
    },
    'ma2c-5.4': {
        titel: 'Räknestickan',
        beskrivning: 'Multiplicera och dividera genom att skjuta två logaritmiska linjaler längs varandra. Logaritmlagarna förklarar varför det fungerar.',
        fil: 'data/visualiseringar/ma2c-5.4.js'
    },
    'ma2c-5.5': {
        titel: 'Räknestickan',
        beskrivning: 'Räknestickan är en logaritmisk skala i verkligheten. Multiplicera och dividera genom att skjuta två linjaler längs varandra.',
        fil: 'data/visualiseringar/ma2c-5.4.js'
    },
    'ma2c-4.12': {
        titel: 'Kordasatsen',
        beskrivning: 'Dra i två kordor och se att produkten av delsträckorna är lika stor för båda.',
        fil: 'data/visualiseringar/ma2c-4.12.js'
    },
    'ma2c-6.5': {
        titel: 'Galtonbrädan',
        beskrivning: 'Se hur slumpmässiga kulstudsar bygger upp normalfördelningens klockform, och pröva 68–95-regeln på dina egna kulor.',
        fil: 'data/visualiseringar/ma2c-6.5.js'
    },
    'ma3c-3.1': {
        titel: 'Rita derivatan själv',
        beskrivning: 'Rita hur du tror att derivatans graf ser ut och jämför sedan med den riktiga.',
        fil: 'data/visualiseringar/ma3c-3.1.js'
    },
    'ma3c-3.2': {
        titel: 'Rita derivatan själv',
        beskrivning: 'Rita hur du tror att derivatans graf ser ut och jämför sedan med den riktiga.',
        fil: 'data/visualiseringar/ma3c-3.1.js'
    },
    'ma4-2.5': {
        titel: 'Rita derivatan själv',
        beskrivning: 'Rita hur du tror att derivatan av sin x ser ut. Jämför sedan med den riktiga derivatan.',
        fil: 'data/visualiseringar/ma3c-3.1.js'
    },
    'ma3c-3.4': {
        titel: 'Hitta talet e',
        beskrivning: 'Dra i basen a och jämför aˣ med sin derivata. När de två kurvorna blir samma kurva har du hittat e.',
        fil: 'data/visualiseringar/ma3c-3.4.js'
    },
    'ma3c-3.5': {
        titel: 'Hitta talet e',
        beskrivning: 'Dra i basen a och jämför aˣ med sin derivata. När de två kurvorna blir samma kurva har du hittat e.',
        fil: 'data/visualiseringar/ma3c-3.4.js'
    },
    'ma1c-2.13': {
        titel: 'Talföljdsverkstaden',
        beskrivning: 'Bygg formeln mot ett växande prickmönster. En formel som stämmer för n = 1 kan spricka vid n = 10.',
        fil: 'data/visualiseringar/ma1c-2.13.js'
    },
    'ma1c-3.2': {
        titel: 'Faktorkedjan',
        beskrivning: 'Gissa om +20 % och −20 % tar dig tillbaka till start, och bygg egna kedjor av förändringsfaktorer.',
        fil: 'data/visualiseringar/ma1c-3.2.js'
    },
    'ma1c-3.3': {
        titel: 'Faktorkedjan',
        beskrivning: 'Gissa om +20 % och −20 % tar dig tillbaka till start, och se upprepad ränta växa exponentiellt.',
        fil: 'data/visualiseringar/ma1c-3.2.js'
    },
    'ma1c-6.5': {
        titel: 'Vektorpromenaden',
        beskrivning: 'Dra vektorerna och gå promenaden spets till svans. Byt ordning och se resultanten stå still.',
        fil: 'data/visualiseringar/ma1c-6.5.js'
    },
    'ma1c-6.6': {
        titel: 'Vektorpromenaden',
        beskrivning: 'Dra vektorerna och gå promenaden spets till svans. Byt ordning och se resultanten stå still.',
        fil: 'data/visualiseringar/ma1c-6.5.js'
    },
    'ma1c-6.7': {
        titel: 'Vektorpromenaden',
        beskrivning: 'Subtraktion är att gå baklänges: vänd v till −v och se kedjan ge u − v.',
        fil: 'data/visualiseringar/ma1c-6.5.js'
    },
    'ma1c-6.8': {
        titel: 'Vektorpromenaden',
        beskrivning: 'Dra i vektorn och se hur koordinaterna och Pythagoras sats ger dess längd.',
        fil: 'data/visualiseringar/ma1c-6.5.js'
    },
    'ma1c-5.1': {
        titel: 'Opinionsmätaren',
        beskrivning: 'Fråga ett urval och se felmarginalen krympa med roten ur n, men ett snedvridet urval ger fel svar oavsett storlek.',
        fil: 'data/visualiseringar/ma1c-5.1.js'
    },
    'ma1c-5.2': {
        titel: 'Opinionsmätaren',
        beskrivning: 'Är skillnaden mellan 46 % och 48 % säker? Bygg konfidensintervall och se hur stort urval som krävs.',
        fil: 'data/visualiseringar/ma1c-5.1.js'
    },
    'ma1c-5.3': {
        titel: 'Korrelationens lekplats',
        beskrivning: 'Dra i punkterna och se r ändras direkt. Talet r mäter bara hur väl punkterna följer en rät linje, och korrelation bevisar inte orsak.',
        fil: 'data/visualiseringar/ma1c-5.3.js'
    },
    'ma1c-5.4': {
        titel: 'Tärningsverkstaden',
        beskrivning: 'Utforska utfallsrummet för två tärningar och se den relativa frekvensen stabiliseras mot den klassiska sannolikheten.',
        fil: 'data/visualiseringar/ma1c-5.4.js'
    },
    'ma1c-5.5': {
        titel: 'Tärningsverkstaden',
        beskrivning: 'Utforska utfallsrummet för två tärningar och se den relativa frekvensen stabiliseras mot den klassiska sannolikheten.',
        fil: 'data/visualiseringar/ma1c-5.4.js'
    },
    'ma2c-6.6': {
        titel: 'Minsta kvadratmetoden',
        beskrivning: 'Dra din egen linje mot punkterna, se avvikelserna som riktiga kvadrater och låt regressionslinjen minimera dem.',
        fil: 'data/visualiseringar/ma2c-6.6.js'
    },
    'ma2c-6.7': {
        titel: 'Minsta kvadratmetoden',
        beskrivning: 'Dra din egen linje mot punkterna, se avvikelserna som riktiga kvadrater och låt regressionslinjen minimera dem.',
        fil: 'data/visualiseringar/ma2c-6.6.js'
    },
    'ma3c-5.6': {
        titel: 'Arean mellan två kurvor',
        beskrivning: 'Dra en linje genom området, se integralen växa och upptäck vad som händer när kurvorna korsas.',
        fil: 'data/visualiseringar/ma3c-5.6.js'
    },
    'ma4-3.4': {
        titel: 'Arean mellan två kurvor',
        beskrivning: 'Dra en linje genom området, se integralen växa och upptäck vad som händer när kurvorna korsas.',
        fil: 'data/visualiseringar/ma3c-5.6.js'
    },
    'ma4-1.13': {
        titel: 'Tangens som en längd',
        beskrivning: 'Dra en punkt runt enhetscirkeln och se varför grafen till tangens har asymptoter och perioden 180°.',
        fil: 'data/visualiseringar/ma4-1.13.js'
    },
    'ma3c-5.7': {
        titel: 'Integralen som resemätare',
        beskrivning: 'Forma hastighetens graf och kör bilen. Arean under grafen blir sträckan.',
        fil: 'data/visualiseringar/ma3c-5.7.js'
    },
    'ma4-3.5': {
        titel: 'Integralen som resemätare',
        beskrivning: 'Forma hastighetens graf och kör bilen. Arean under grafen blir sträckan.',
        fil: 'data/visualiseringar/ma3c-5.7.js'
    },
    'ma3c-5.4': {
        titel: 'Arean som en funktion',
        beskrivning: 'Dra i x och se integralen växa. Lutningen på dess graf är lika med funktionsvärdet f(x).',
        fil: 'data/visualiseringar/ma3c-5.4.js'
    },
    'ma2c-3.1': {
        titel: 'Samma parabel på tre sätt',
        beskrivning: 'Dra i nollställena, extrempunkten eller skärningen med y-axeln och se hur parabelns tre uttryck ändras.',
        fil: 'data/visualiseringar/ma2c-3.1.js'
    },
    'ma2c-3.2': {
        titel: 'Samma parabel på tre sätt',
        beskrivning: 'Dra i nollställena, extrempunkten eller skärningen med y-axeln och se hur parabelns tre uttryck ändras.',
        fil: 'data/visualiseringar/ma2c-3.1.js'
    },
    'ma2c-3.3': {
        titel: 'Samma parabel på tre sätt',
        beskrivning: 'Dra i nollställena, extrempunkten eller skärningen med y-axeln och se hur parabelns tre uttryck ändras.',
        fil: 'data/visualiseringar/ma2c-3.1.js'
    },
    'ma2c-2.8': {
        titel: 'Rotekvationens falska rot',
        beskrivning: 'Kvadrera en rotekvation och se hur en falsk rot dyker upp. Kontrollen avslöjar den.',
        fil: 'data/visualiseringar/ma2c-2.8.js'
    },
    'ma2c-4.5': {
        titel: 'Pythagoras areapussel',
        beskrivning: 'Pussla ihop kvadraterna på kateterna till kvadraten på hypotenusan. Areorna är lika bara när vinkeln är rät.',
        fil: 'data/visualiseringar/ma2c-4.5.js'
    },
    'ma2c-4.10': {
        titel: 'Hur många trianglar?',
        beskrivning: 'Två sidor och en vinkel som inte ligger mellan dem: måtten kan ge ingen, en eller två olika trianglar.',
        fil: 'data/visualiseringar/ma2c-4.10.js'
    },
    'ma2c-4.11': {
        titel: 'Randvinkeljakten',
        beskrivning: 'Dra en punkt längs cirkeln och se vad som händer med randvinkeln. Vad blir den när kordan är en diameter?',
        fil: 'data/visualiseringar/ma2c-4.11.js'
    },
    'ma1c-2.4': {
        titel: 'Faktorisering som areapussel',
        beskrivning: 'Pussla ihop x²-bitar till en rektangel. Sidlängderna blir faktorerna.',
        fil: 'data/visualiseringar/ma2c-2.2.js'
    },
    'ma2c-2.2': {
        titel: 'Faktorisering som areapussel',
        beskrivning: 'Pussla ihop ett uttryck till en rektangel. Sidornas längder är faktorerna.',
        fil: 'data/visualiseringar/ma2c-2.2.js'
    },
    'ma2c-2.3': {
        titel: 'Faktorisering som areapussel',
        beskrivning: 'Dra i x och se en faktor krympa till noll. Då är produkten också noll.',
        fil: 'data/visualiseringar/ma2c-2.2.js'
    },
    'ma2c-6.1': {
        titel: 'Lådagrammet som lever',
        beskrivning: 'Dra punkterna och se hur medianen, medelvärdet och lådagrammet ändras. Vilket mått påverkas mest av ett extremvärde?',
        fil: 'data/visualiseringar/ma2c-6.2.js'
    },
    'ma2c-6.2': {
        titel: 'Lådagrammet som lever',
        beskrivning: 'Dra i punkterna och se lådagrammet ändras. Kan två olika datamängder ge samma lådagram?',
        fil: 'data/visualiseringar/ma2c-6.2.js'
    },
    'ma2c-2.4': {
        titel: 'Kvadratkomplettering som bygge',
        beskrivning: 'Vik px-remsan runt hörnet och se vad som fattas. Fyll sedan hörnet och följ räkningen fram till pq-formeln.',
        fil: 'data/visualiseringar/ma2c-2.4.js'
    },
    'ma2c-2.5': {
        titel: 'Kvadratkomplettering som bygge',
        beskrivning: 'Vik px-remsan runt hörnet och se vad som fattas. Fyll sedan hörnet och följ räkningen fram till pq-formeln.',
        fil: 'data/visualiseringar/ma2c-2.4.js'
    },
    'ma2c-2.6': {
        titel: 'Diskriminanten och grafen',
        beskrivning: 'Flytta parabeln uppåt och se hur antalet lösningar ändras när diskriminanten går från positiv till negativ.',
        fil: 'data/visualiseringar/ma2c-2.6.js'
    },
    'ma4-4.3': {
        titel: 'Diskriminantens gränsland',
        beskrivning: 'Flytta parabeln uppåt. Se hur de reella rötterna möts i en dubbelrot och sedan blir två icke-reella rötter som är varandras konjugat.',
        fil: 'data/visualiseringar/ma2c-2.6.js'
    },
    'ma4-1.14': {
        titel: 'Två kurvor blir en',
        beskrivning: 'Dra punkten (a, b) och se att a sin x + b cos x alltid blir en enda sinuskurva, och hur punkten visar amplituden och vinkeln v.',
        fil: 'data/visualiseringar/ma4-1.14.js'
    },
    'ma4-2.3': {
        titel: 'Två förstoringar efter varandra',
        beskrivning: 'Se hur en ändring i x växer i två steg, först till z och sedan till y. Derivatorna multipliceras.',
        fil: 'data/visualiseringar/ma4-2.3.js'
    },
    'ma4-2.4': {
        titel: 'Två förstoringar efter varandra',
        beskrivning: 'Se hur en ändring i x växer i två steg, först till z och sedan till y. Derivatorna multipliceras.',
        fil: 'data/visualiseringar/ma4-2.3.js'
    },
    'ma4-2.7': {
        titel: 'Produktregelns rektangel',
        beskrivning: 'Se varför produktregeln har två termer: arean växer med två remsor, och hörnet blir försumbart när Δx blir litet.',
        fil: 'data/visualiseringar/ma4-2.7.js'
    },
    'ma4-3.7': {
        titel: 'Från område till rotationskropp',
        beskrivning: 'Vrid ett område ett varv kring x-axeln och dela kroppen i skivor. Ju fler skivor, desto närmare kommer summan volymen.',
        fil: 'data/visualiseringar/ma4-3.7.js'
    },
    'ma4-3.8': {
        titel: 'Rotation kring y-axeln',
        beskrivning: 'Välj en liggande skiva och se hur dess radie och tjocklek ger volymen vid rotation kring y-axeln.',
        fil: 'data/visualiseringar/ma4-3.7.js'
    },
    'ma4-4.5': {
        titel: 'Räkna med visare',
        beskrivning: 'Dra i två komplexa tal och se summan, differensen och konjugatet som visare i det komplexa talplanet.',
        fil: 'data/visualiseringar/ma4-4.6.js'
    },
    'ma4-4.6': {
        titel: 'Visarens längd och vinkel',
        beskrivning: 'Dra i ett komplext tal och se absolutbeloppet och argumentet. Se när räknarens vinkel stämmer och när den pekar åt fel håll.',
        fil: 'data/visualiseringar/ma4-4.6.js'
    },
    'ma4-4.7': {
        titel: 'Vrid och förläng',
        beskrivning: 'Dra i z och w och se produkten och kvoten. Argumentet för w vrider visaren och absolutbeloppet ändrar längden.',
        fil: 'data/visualiseringar/ma4-4.7.js'
    },
    'ma4-4.8': {
        titel: 'Potenser i spiral',
        beskrivning: 'Dra i z och se z², z³ och så vidare. Varje ny potens vrids lika mycket till.',
        fil: 'data/visualiseringar/ma4-4.7.js'
    },
    'ma4-4.9': {
        titel: 'Lösningarna till zⁿ = w',
        beskrivning: 'Dra i w och välj n. Lösningarna är hörnen i en regelbunden månghörning kring origo.',
        fil: 'data/visualiseringar/ma4-4.7.js'
    },
    'ma3c-6.3': {
        titel: 'Ekvationens lösningar i enhetscirkeln',
        beskrivning: 'Dra linjen och se vilka vinklar som löser sin v = a och cos v = a. Linjen skär cirkeln i två punkter, och symmetrin ger den andra lösningen.',
        fil: 'data/visualiseringar/ma3c-6.3b.js'
    },
    'ma3c-6.4': {
        titel: 'Ekvationens lösningar i enhetscirkeln',
        beskrivning: 'Dra linjen genom origo och se de två lösningarna till tan v = a. Jämför sedan med sinus och cosinus.',
        fil: 'data/visualiseringar/ma3c-6.3b.js'
    },
    'ma4-1.3': {
        titel: 'Alla lösningar på tallinjen',
        beskrivning: 'Dra linjen i enhetscirkeln och se lösningarna som prickar på en tallinje. Välj n och se vilka lösningar du får.',
        fil: 'data/visualiseringar/ma4-1.3.js'
    },
    'ma4-1.4': {
        titel: 'Lösningar i ett intervall',
        beskrivning: 'Dra i intervallets ändar och se vilka lösningar som kommer med. Ändra talet framför x och se lösningarna komma tätare.',
        fil: 'data/visualiseringar/ma4-1.3.js'
    },
    'ma4-3.6': {
        titel: 'Från histogram till täthetsfunktion',
        beskrivning: 'Krymp klassbredden tills staplarna följer kurvan, och se att sannolikheten är arean under kurvan, inte höjden.',
        fil: 'data/visualiseringar/ma4-3.6.js'
    },
    'ma4-4.10': {
        titel: 'Eulers formel i talplanet',
        beskrivning: 'Dra punkten runt enhetscirkeln och se varför derivatan ger en cirkel. Ändra sedan realdelen och imaginärdelen i exponenten.',
        fil: 'data/visualiseringar/ma4-4.10.js'
    },
    'ma1c-1.9': {
        titel: 'Zoomresan',
        beskrivning: 'Zooma från en atom till Vintergatan och se att tiopotensen bara är en position på skalan. I a·10ⁿ är 10ⁿ zoomnivån.',
        fil: 'data/visualiseringar/ma1c-1.9.js'
    },
    'ma1c-4.10': {
        titel: 'Vad går in, vad kommer ut?',
        beskrivning: 'Dra i x-bandet och se värdemängden följa på y-axeln. Gissa innan du kollar, och hitta fällan när toppen ligger mitt i intervallet.',
        fil: 'data/visualiseringar/ma1c-4.10.js'
    },
    'ma2c-4.2': {
        titel: 'Vinkelsummans promenad',
        beskrivning: 'Gå ett varv runt månghörningen och se pilen vrida sig exakt 360°. Dra hörnen hur du vill, summan är alltid densamma.',
        fil: 'data/visualiseringar/ma2c-4.2.js'
    },
    'ma2c-4.7': {
        titel: 'Så växer längd, area och volym',
        beskrivning: 'Ändra skalfaktorn och se hur sidorna, arean och volymen ändras. Dubbelt så långa sidor ger fyra gånger så stor area.',
        fil: 'data/visualiseringar/ma2c-4.7.js'
    },
    'ma2c-4.8': {
        titel: 'Så växer längd, area och volym',
        beskrivning: 'Ändra skalfaktorn och se hur sidorna, arean och volymen ändras. Dubbelt så långa sidor ger fyra gånger så stor area.',
        fil: 'data/visualiseringar/ma2c-4.7.js'
    },
    'ma2c-4.9': {
        titel: 'Topptriangelsatsen',
        beskrivning: 'Dra i transversalen och se att sidorna alltid delas i samma förhållande. Jämför topptriangeln med hela triangeln.',
        fil: 'data/visualiseringar/ma2c-4.9.js'
    },
    'ma2c-6.4': {
        titel: 'Standardavvikelsen i handen',
        beskrivning: 'Dra i punkterna och se hur standardavvikelsen ändras. Kan två datamängder ha samma variationsbredd men olika standardavvikelse?',
        fil: 'data/visualiseringar/ma2c-6.4.js'
    },
    'ma1c-1.8': {
        titel: 'Exponentglidaren',
        beskrivning: 'Dra i exponenten n från −2 till 3 och se hyperbel, rotkurva, rät linje, parabel och kubik glida fram ur samma kurva xⁿ. Roten ur x är bara punkten n = 1/2.',
        fil: 'data/visualiseringar/ma1c-1.8.js'
    },
    'ma1c-3.4': {
        titel: 'Ränta på ränta: sparande och lån',
        beskrivning: 'Se sparkonton växa och lån betalas av år för år. Jämför enkel ränta med ränta på ränta och gissa om dubblad räntesats dubblar avkastningen.',
        fil: 'data/visualiseringar/ma1c-3.4.js'
    },
    'ma1c-3.5': {
        titel: 'Ränta på ränta: sparande och lån',
        beskrivning: 'Se sparkonton växa och lån betalas av år för år. Jämför enkel ränta med ränta på ränta och gissa om dubblad räntesats dubblar avkastningen.',
        fil: 'data/visualiseringar/ma1c-3.4.js'
    }
};
