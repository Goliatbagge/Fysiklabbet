// Fysiklabbet — central katalog över avsnitt och simuleringar.
// Strukturen följer användarens egna lärarmaterial (teori-PDFer i Genomgångar/),
// vilket är den auktoritativa kursindelningen: Ämne → Kurs → Kapitel → Avsnitt.
//
// Numreringen är "kap.avs" (t.ex. 2.3) och matchar PDF-filnamnen
// (Fy 1 2.03 Densitet → 2.3). Avsnitts-ID i URL:er har formen
// "fyN-K.A" där N är 1 eller 2 (t.ex. avsnitt.html#fy1-2.3).
//
// Fält per avsnitt:
//   num         — strängform "kap.avs"
//   title       — visningstitel
//   description — kort beskrivning (en mening)
//   href        — länk till simulering (eller null om saknas)
//   icon        — emoji
//   keywords    — sökord (för sökrutan)
//
// Lägger sig på window.KATALOG. window.KATALOG_FLAT är platt lista för sök.

window.KATALOG = {
  'Fysik': {
    label: 'Fysik',
    courses: {
      'Fysik nivå 1': {
        label: 'Fysik nivå 1',
        intro: {
          tagline: 'Det grundläggande ämnet i fysik på gymnasiet.',
          paragraphs: [
            'Fysik nivå 1 introducerar de stora idéerna som hela klassisk fysik vilar på: rörelse, krafter, energi och tryck. Vi börjar med att lära oss SI-systemet och hur man arbetar vetenskapligt, och bygger vidare mot Newtons lagar, värmelära, elektriska kretsar och kärnfysikens grunder.',
            'Fokus ligger på att förstå sambanden bakom formlerna — varför något händer, inte bara hur man räknar. Varje kapitel följs av övningsavsnitt med exempel och simuleringar.',
          ],
          bullets: [
            'Du lär dig: rörelsebeskrivning, krafter, energi och tryck',
            'Du tränar på: SI-enheter, formelhantering och problemlösning',
            'Du möter: värmelära, ellära, kärnfysik och relativitet',
          ],
        },
        chapters: {
          'Introduktion': {
            number: 1,
            intro: 'Vad fysik handlar om och hur vi mäter världen runt oss. Du lär dig det vetenskapliga arbetssättet, SI-systemets grundenheter och hur prefix och grundpotensform gör stora och små tal hanterbara.',
            sections: [
              { num: '1.1', title: 'Fysik som ämne', description: 'Vad fysiken är, hur man arbetar vetenskapligt och varför enheter är centrala.', href: 'fysik1-hypotesprovet-app.html', icon: '🔭', keywords: ['fysik','vetenskap','metod','introduktion','naturvetenskapliga metoden','hypotes','pröva en hypotes','försök','rättvist försök','pendel','svängningstid','falsifierbar','reproducerbar','mätosäkerhet'] },
              { num: '1.2', title: 'Storheter, enheter och prefix', description: 'SI-systemet, grundenheter och prefix från piko till tera.', href: 'fysik1-formelverkstaden-app.html', icon: '📏', keywords: ['si-enheter','enheter','storheter','prefix','beteckningar','formler','lösa ut','skriva om formler','båda led','formeltriangeln','enhetskontroll'] },
              { num: '1.3', title: 'Planera en undersökning', description: 'Så planerar du ett experiment för full poäng: variabler, genomförande i steg, mätningar, samband, slutsats och felkällor.', href: null, icon: '📋', keywords: ['planera','planering','experiment','undersökning','laboration','försök','variabler','oberoende variabel','beroende variabel','kontrollerade variabler','rättvist försök','felkällor','mätosäkerhet','genomförande','naturvetenskapliga metoden'] },
              { num: '1.E', title: 'Enhetskoll', description: 'Quiz på kapitlets storheter, enheter och beteckningar — SI-systemets grundenheter från meter till candela.', href: 'fysik-enhetskoll.html#fy1-1', icon: '✓', keywords: ['enhetskoll','enheter','storheter','beteckningar','si-enheter','grundenheter','quiz'] },
              { num: '1.S', title: 'Sammanfattning', description: 'Kapitlets begrepp, formler och viktigaste samband — komprimerat inför provet, med repetitionsspel.', href: 'fysik-repetition.html#fy1-1', icon: '∑', keywords: ['sammanfattning','repetition','prov','provkoll','formler','si-enheter','prefix','storheter','enheter'] },
            ],
          },
          'Rörelse': {
            number: 2,
            intro: 'Hur saker rör sig — sträcka, fart, hastighet och acceleration. Vi börjar med medelfart, lär oss tolka rörelsediagram och formulera sambanden mellan dem, från konstant hastighet till accelererad rörelse och fritt fall.',
            sections: [
              { num: '2.1', title: 'Medelfart', description: 'Sträcka delat med tid — det första rörelsebegreppet.', href: null, icon: '🏃', keywords: ['rörelse','kinematik','medelfart','hastighet','tid'] },
              { num: '2.2', title: 'Vektoraddition', description: 'Addera två hastighetsvektorer geometriskt — med triangel- eller parallellogrammetoden. Dra i pilspetsarna.', href: 'fysik1-vektoraddition-app.html', icon: '➡️', keywords: ['vektor','vektoraddition','komposant','resultant','triangelmetoden','parallellogrammetoden','hastighet','geometri','riktning','fart'] },
              { num: '2.3', title: 'Läge-tid-diagram', description: 'Att läsa läge och hastighet ur ett s-t-diagram.', href: 'fysik1-stracka-tid-app.html', icon: '📈', keywords: ['rörelse','kinematik','läge','sträcka','tid','diagram','graf','hastighet'] },
              { num: '2.4', title: 'Acceleration och fritt fall', description: 'Vänd två glasrör med ett rosenblad och ett mynt — och se hur luftmotståndet försvinner i vakuum. Växla även till tyngdfaktorn g på jorden.', href: 'fysik1-tyngdfaktor-jorden.html', icon: '🪶', keywords: ['rörelse','acceleration','fritt fall','g','tyngdacceleration','gravitation','luftmotstånd','vakuum','vakuumpump','rosenblad','mynt','fjäder','galilei'] },
              { num: '2.5', title: 'Hastighet-tid-diagram', description: 'Dra i ett v-t-diagram och se en vagn rulla längs labbänken som grafen säger. Lutningen är accelerationen, och arean under grafen fylls i och blir förflyttningen. Med sekant och tangent, genomgångens exempel och ett läge där du testar dig själv.', href: 'fysik1-hastighet-tid-app.html', icon: '📉', keywords: ['rörelse','kinematik','hastighet','tid','diagram','graf','acceleration','v-t-diagram','lutning','area','förflyttning','sträcka','sekant','tangent','medelacceleration','momentanacceleration','vagn'] },
              { num: '2.6', title: 'Acceleration-tid-diagram', description: 'Att läsa hastighetsändring ur ett a-t-diagram — arean mellan grafen och tidsaxeln ger Δv.', href: 'fysik1-acceleration-tid-app.html', icon: '📊', keywords: ['rörelse','kinematik','acceleration','tid','diagram','graf','area','hastighetsändring'] },
              { num: '2.7', title: 'Rörelse med konstant acceleration', description: 'Rörelseformlerna och hur de hänger ihop med diagrammen.', href: 'fysik1-rorelsediagram.html', icon: '🚀', keywords: ['rörelse','kinematik','konstant acceleration','formler','fritt fall','kast','rörelsediagram','s-t-diagram','v-t-diagram','a-t-diagram','medelhastighet','reaktionstid','inbromsning'] },
              { num: '2.8', title: 'Lösa ekvationssystem i GeoGebra', description: 'Att använda GeoGebra för att lösa ekvationssystem i fysikproblem.', href: null, icon: '🖥️', keywords: ['geogebra','ekvationssystem','verktyg','digitalt'] },
              { num: '2.9', title: 'Torricellis ekvation', description: 'Sambandet mellan hastighet, acceleration och sträcka utan tid.', href: null, icon: '⚗️', keywords: ['torricelli','kinematik','rörelse','ekvation'] },
              { num: '2.E', title: 'Enhetskoll', description: 'Quiz på kapitlets storheter, enheter och beteckningar — sträcka, hastighet, acceleration och tid.', href: 'fysik-enhetskoll.html#fy1-2', icon: '✓', keywords: ['enhetskoll','enheter','storheter','beteckningar','si-enheter','rörelse','kinematik','quiz'] },
              { num: '2.S', title: 'Sammanfattning', description: 'Rörelsediagrammen och formlerna för konstant acceleration — komprimerat inför provet, med repetitionsspel.', href: 'fysik-repetition.html#fy1-2', icon: '∑', keywords: ['sammanfattning','repetition','prov','provkoll','formler','rörelse','kinematik','medelfart','diagram','acceleration'] },
            ],
          },
          'Krafter': {
            number: 3,
            intro: 'Vad som får saker att röra sig eller stanna. Newtons tre lagar förklarar samspelet mellan kraft, massa och rörelse — från friktion på lutande plan till gravitationen mellan planeter. Kapitlet avslutas med kraftmoment: hur krafter får föremål att vrida sig och när de står i jämvikt.',
            sections: [
              { num: '3.1', title: 'Kraft och Newtons första lag', description: 'Tröghet — en kropp förblir i vila eller likformig rörelse om resulterande kraft är noll. Tre scenarier: rymden, en bil och en fallskärmshoppare.', href: 'fysik1-newtons-forsta-app.html', icon: '⚖️', keywords: ['krafter','newton','första lagen','tröghetslagen','tröghet','jämvikt','resulterande kraft','konstant hastighet','likformig rörelse','luftmotstånd','gränshastighet','fallskärm','mekanik'] },
              { num: '3.2', title: 'Newtons andra lag', description: 'F = m · a — lägg en kraft på en kärra och se accelerationen. Ändra objektets massa och kraftens storlek.', href: 'fysik1-newtons-andra-app.html', icon: '➡️', keywords: ['krafter','newton','andra lagen','kraft','massa','acceleration','f=ma','kärra','vagn','resulterande kraft','dynamik','mekanik','hastighetsmätare'] },
              { num: '3.3', title: 'Newtons tredje lag', description: 'Aktion och reaktion — navigera med brandsläckare i rymden, eller väg en flygande fluga i en bägare.', href: 'fysik1-newtons-tredje-app.html', href2: 'fysik1-flugan-i-bagaren-app.html', icon: '🚀', keywords: ['krafter','newton','tredje lagen','aktion','reaktion','motkraft','rymd','raket','impuls','fluga','bägare','våg','mekanik'] },
              { num: '3.4', title: 'Tyngdkraft och normalkraft', description: 'Fyra situationer sida vid sida — låda på golv, låda på lutande plan, hand mot vägg och ballong mot tak. Dra i reglagen och se hur normalkraften alltid står vinkelrätt mot ytan och balanserar den pålagda kraften.', href: 'fysik1-tyngdkraft-normalkraft.html', icon: '🪨', keywords: ['krafter','tyngdkraft','normalkraft','underlag','jämvikt','kontaktkraft','lutande plan','vägg','tak','vinkelrät','komposant','newtons tredje lag','mekanik'] },
              { num: '3.5', title: 'Gravitationslagen', description: 'Kraften mellan två massor — F = G · m₁ · m₂ / r².', href: 'fysik1-newtons-gravitationslag.html', href2: 'fysik1-trekropparsproblemet-app.html', icon: '🪐', keywords: ['krafter','mekanik','newton','gravitation','gravitationslag','tyngdkraft','planet','stjärna','invers kvadratlag','massa','avstånd','rymd','astronomi','trekropparsproblemet','kaos'] },
              { num: '3.6', title: 'Friktion', description: 'Statisk och dynamisk friktion mellan ytor.', href: 'fysik1-friktion-app.html', icon: '🧱', keywords: ['krafter','friktion','statisk','dynamisk','ytor','friktionstal','my','normalkraft','glidning','material'] },
              { num: '3.7', title: 'Lutande plan', description: 'Låda (med friktion) och vagn (utan energiförluster) på ett lutande plan. Justera vinkel, massa och friktionstal, dela upp tyngdkraften i komposanter och se när lådan börjar glida.', href: 'fysik1-lutande-plan-app.html', icon: '📐', keywords: ['krafter','lutande plan','tyngdkraft','komposant','friktion','friktionstal','normalkraft','acceleration','newtons andra lag','glidning','vagn','låda','mekanik'] },
              { num: '3.8', title: 'Sneda spännkrafter', description: 'Ett föremål som hänger i två snören med olika vinkel mot taket. Dela upp spännkrafterna i komposanter: de lodräta bär tillsammans tyngdkraften och de vågräta är lika stora men motriktade. Räkna ut spännkraften i varje snöre med trigonometri.', href: null, icon: '🪢', keywords: ['krafter','spännkraft','exempel','jämvikt','kraftjämvikt','snöre','rep','komposant','komposantuppdelning','trigonometri','sinus','cosinus','tyngdkraft','lampa','mekanik'] },
              { num: '3.9', title: 'Accelerationens riktning', description: 'Att avgöra åt vilket håll accelerationen pekar. Åk hiss på en kraftplatta och se normalkraften, den resulterande kraften och accelerationen i varje del av färden.', href: 'fysik1-hiss-app.html', icon: '↗️', keywords: ['krafter','acceleration','riktning','vektor','hiss','normalkraft','tyngdkraft','resulterande kraft','newtons andra lag','kraftplatta','tung','lätt','tyngdlös','fritt fall','skenbar vikt','personvåg','mekanik'] },
              { num: '3.10', title: 'Trissor', description: 'Krafter och rörelse i system med trissor och linor. Vikter och en kloss sitter ihop med snören. Välj system genom att klicka på ett föremål eller på hela systemet, se vilka krafter som korsar systemgränsen och läs av spännkraften på en dynamometer i snöret.', href: 'fysik1-trissor-app.html', icon: '⚙️', keywords: ['krafter','trissa','remskiva','mekanik','spännkraft','sammansatta system','systemgräns','frilägga','friläggning','atwood','atwoods maskin','newtons andra lag','dynamometer'] },
              { num: '3.E', title: 'Enhetskoll', description: 'Quiz på kapitlets storheter, enheter och beteckningar — kraft, massa, tyngdfaktor och friktionstal.', href: 'fysik-enhetskoll.html#fy1-3', icon: '✓', keywords: ['enhetskoll','enheter','storheter','beteckningar','si-enheter','krafter','newton','quiz'] },
              { num: '3.S', title: 'Sammanfattning', description: 'Newtons lagar, friktion, lutande plan och kraftmoment — komprimerat inför provet, med repetitionsspel.', href: 'fysik-repetition.html#fy1-3', icon: '∑', keywords: ['sammanfattning','repetition','prov','provkoll','formler','krafter','newton','friktion','mekanik','kraftmoment','hävarm','momentjämvikt'] },
            ],
          },
          'Energi': {
            number: 4,
            intro: 'En av fysikens viktigaste begrepp — energi kan omvandlas men aldrig försvinna. Du lär dig om arbete, lägesenergi, rörelseenergi, effekt och rörelsemängdens bevarande vid stötar.',
            sections: [
              { num: '4.1', title: 'Energi — intro och arbete', description: 'Vad energi är och hur arbetet W = F · s räknas. Dra en vagn eller en låda med en dynamometer, lyft en vikt eller bär den, och se ytan som visar arbetet fyllas med joulebrickor som sedan blir rörelseenergi, lägesenergi eller värme.', href: 'fysik1-arbete-app.html', icon: '⚡', keywords: ['energi','arbete','intro','kraft gånger sträcka','dynamometer','komposant','sned kraft','negativt arbete','joule','newtonmeter','energiomvandling','mekanik'] },
              { num: '4.2', title: 'Lägesenergi', description: 'Lägesenergin Ep = m · g · h i jordens gravitationsfält.', href: null, icon: '⛰️', keywords: ['energi','lägesenergi','gravitation','höjd'] },
              { num: '4.3', title: 'Rörelseenergi', description: 'Rörelseenergin Ek = m · v² / 2.', href: null, icon: '🏃', keywords: ['energi','rörelseenergi','hastighet','massa'] },
              { num: '4.4', title: 'Energiprincipen', description: 'Berg-och-dalbana utan energiförluster — släpp vagnen från toppen och se lägesenergi och rörelseenergi växla i realtidsdiagram, tillsammans med fart, acceleration och krafterna på personen.', href: 'fysik1-berg-och-dalbana.html', icon: '♻️', keywords: ['energi','energiprincipen','bevarande','berg-och-dalbana','bergochdalbana','lägesenergi','rörelseenergi','mekanisk energi','normalkraft','tyngdkraft','g-kraft','diagram','hastighet','acceleration'] },
              { num: '4.5', title: 'Effekt', description: 'Effekt är hur snabbt energi omvandlas, P = ΔE / Δt. Lyft en vikt med en motor eller låt Emilia springa uppför en trappa, och se energin strömma som brickor: samma energi på kortare tid ger större effekt.', href: 'fysik1-effekt-verkningsgrad-app.html', icon: '⚡', keywords: ['energi','effekt','watt','kilowattimme','kwh','energi per tid','motor','trappa','energiflöde','sankeydiagram','mekanik'] },
              { num: '4.6', title: 'Verkningsgrad', description: 'Verkningsgraden är hur stor del av den tillförda energin som blir nyttig. Jämför en glödlampa och en LED-lampa i ett energiflödesdiagram, se i en värmekamera vart resten tar vägen och räkna ut hur mycket energi apparaterna drar och vad det kostar.', href: 'fysik1-effekt-verkningsgrad-app.html?lage=apparater', icon: '📊', keywords: ['energi','verkningsgrad','effektivitet','nyttig energi','tillförd energi','glödlampa','led','kilowattimme','kwh','elpris','energiflöde','sankeydiagram'] },
              { num: '4.7', title: 'Rörelsemängd och impuls', description: 'p = m · v och I = F · t — bevarande av rörelsemängd.', href: null, icon: '🎱', keywords: ['mekanik','rörelsemängd','impuls','newton','kraft'] },
              { num: '4.8', title: 'Rörelsemängdens bevarande', description: 'Stötar i en eller två dimensioner.', href: 'fysik1-stotar-app.html', icon: '💥', keywords: ['mekanik','rörelsemängd','bevarande','stöt','stötar','kollision','krock','elastisk stöt','oelastisk stöt','inelastisk stöt','luftkuddebana','airhockey','puck','rörelseenergi','isärknuff'] },
              { num: '4.9', title: 'Arbete med friktion', description: 'Hur friktion gör om mekanisk energi till värme. En träkloss glider i en bana med två ramper: byt remsa på den plana sträckan, se i en värmekamera var värmen hamnar, och dra klossen uppför för att se att arbetet blir lägesenergi plus friktionsvärme.', href: 'fysik1-energiforluster-app.html', icon: '🔥', keywords: ['energi','friktion','värme','arbete','friktionsvärme','mekanisk energi','energiförlust','lutande plan','friktionstal','normalkraft','värmekamera','energiprincipen','mekanik'] },
              { num: '4.E', title: 'Enhetskoll', description: 'Quiz på kapitlets storheter, enheter och beteckningar — energi, arbete, effekt, rörelsemängd och impuls.', href: 'fysik-enhetskoll.html#fy1-4', icon: '✓', keywords: ['enhetskoll','enheter','storheter','beteckningar','si-enheter','energi','arbete','effekt','quiz'] },
              { num: '4.S', title: 'Sammanfattning', description: 'Arbete, energiformer, effekt och rörelsemängd — komprimerat inför provet, med repetitionsspel.', href: 'fysik-repetition.html#fy1-4', icon: '∑', keywords: ['sammanfattning','repetition','prov','provkoll','formler','energi','arbete','effekt','rörelsemängd'] },
            ],
          },
          'Tryck': {
            number: 5,
            intro: 'Hur tätt packad materia är och hur krafter fördelas över ytor — från is som spricker under fötter till varmluftballonger som lyfter. Vi börjar med densitet och möter sedan Arkimedes princip, lufttryck och den ideala gaslagen.',
            sections: [
              { num: '5.1', title: 'Densitet', description: 'Hur tätt packat ett material är — ρ = m / V och vattnets densitet.', href: 'fysik1-densitet-app.html', icon: '🔬', keywords: ['densitet','massa','volym','atomer','material','vatten','våg'] },
              { num: '5.2', title: 'Tryck och tryckkraft', description: 'Tryck p = F / A — håller isen?', href: 'fysik1-tryck-pa-app.html', icon: '🧊', keywords: ['tryck','kraft','area','is','mekanik'] },
              { num: '5.3', title: 'Vätsketryck', description: 'Trycket i en vätska beror bara på djupet, p = ρ · g · h. Sänk ned en trycksond och läs av en U-rörsmanometer, se vätskepelaren ovanför sonden och jämför kärl med olika form som kan kopplas ihop i botten.', href: 'fysik1-vatsketryck-app.html', href2: 'fysik1-stromning-app.html', icon: '🌊', keywords: ['tryck','vätska','vatten','djup','hydrostatik','vätsketryck','hydrostatiskt tryck','manometer','u-rör','trycksond','kommunicerande kärl','hydrostatiska paradoxen','strömning','bernoulli','kontinuitetsekvationen','laminär','turbulent','reynolds tal','viskositet'] },
              { num: '5.4', title: 'Lufttryck och totalt tryck', description: 'Atmosfärstrycket och dess effekter. Pumpa ut luften ur de magdeburgska halvkloten och se hur många kilo lufttrycket bär.', href: 'fysik1-magdeburgska-halvklot.html', icon: '🐴', keywords: ['tryck','vakuum','atmosfärstryck','lufttryck','luft','historia','guericke','magdeburg','halvklot','vakuumpump','tryckskillnad'] },
              { num: '5.5', title: 'Lyftkraft och Arkimedes princip', description: 'Flyta eller sjunka — släpp och tryck ner block i olika vätskor, eller mät lyftkraften med dynamometer.', href: 'fysik1-flytkraft-app.html', href2: 'fysik1-arkimedes.html', icon: '⚖️', keywords: ['arkimedes','lyftkraft','flytkraft','densitet','vätska','vatten','dynamometer','flyta','sjunka','flytförmåga','undanträngd'] },
              { num: '5.6', title: 'Gasers lyftkraft', description: 'Varför varmluftballonger och vätgasballonger lyfter.', href: null, icon: '🎈', keywords: ['tryck','gas','lyftkraft','ballong','densitet'] },
              { num: '5.7', title: 'Ideala gaslagen och kelvinskalan', description: 'Sambandet mellan tryck, volym och temperatur i en gas.', href: 'fysik1-tryck.html', icon: '💨', keywords: ['tryck','gas','ideala gaslagen','volym','temperatur','kelvin','termodynamik','molekyler'] },
              { num: '5.8', title: 'Pascals princip', description: 'En tryckökning fortplantas lika stor i hela vätskan. Lyft en bil med en hydraulpress, läs av tryckmätarna och se att kraften förstärks men inte arbetet.', href: 'fysik1-vatsketryck-app.html?lage=pascal', icon: '🛠️', keywords: ['tryck','pascal','hydraulik','vätska','hydraulpress','domkraft','kolv','kraftförstärkning'] },
              { num: '5.E', title: 'Enhetskoll', description: 'Quiz på kapitlets storheter, enheter och beteckningar — densitet, tryck, volym och area.', href: 'fysik-enhetskoll.html#fy1-5', icon: '✓', keywords: ['enhetskoll','enheter','storheter','beteckningar','si-enheter','tryck','densitet','quiz'] },
              { num: '5.S', title: 'Sammanfattning', description: 'Densitet, tryck, lyftkraft och gaslagar — komprimerat inför provet, med repetitionsspel.', href: 'fysik-repetition.html#fy1-5', icon: '∑', keywords: ['sammanfattning','repetition','prov','provkoll','formler','densitet','tryck','arkimedes','gaslagen','lyftkraft'] },
            ],
          },
          'Värmelära': {
            number: 6,
            intro: 'Vad värme egentligen är och hur den flyttas mellan föremål. Skillnaden mellan värme och temperatur, fasövergångar mellan fast, flytande och gas, samt termodynamikens grundlagar.',
            sections: [
              { num: '6.1', title: 'Värme och temperatur', description: 'Skillnaden mellan värme (energi) och temperatur (mått).', href: null, icon: '🌡️', keywords: ['värme','temperatur','energi','termodynamik'] },
              { num: '6.2', title: 'Uppvärmning och avsvalning', description: 'Värmekapacitet och hur kroppar växlar värme med omgivningen.', href: 'fysik1-varme-app.html', href2: 'fysik1-kalorimetri-app.html', icon: '🔥', keywords: ['värme','värmelära','termodynamik','temperatur','strålning','energi','värmekapacitet','kalorimeter','kalorimetri','specifik värmekapacitet','blandning','sluttemperatur'] },
              { num: '6.3', title: 'Faser och fasövergångar', description: 'Fast, flytande och gas — smältning, förångning och kondensation.', href: 'fysik1-kalorimetri-app.html?lage=is', icon: '🧊', keywords: ['värme','fas','fasövergång','smältning','förångning','energi'] },
              { num: '6.4', title: 'Kroppen och värme', description: 'Hur människokroppen avger och tar upp värme.', href: null, icon: '🫀', keywords: ['värme','kropp','biologi','strålning'] },
              { num: '6.5', title: 'Termodynamikens fyra huvudsatser', description: 'Energins bevarande, entropi och absoluta nollpunkten. Värm en gas, tryck ihop den eller låt den lyfta en vikt, och följ energin mellan värme, arbete och inre energi.', href: 'fysik1-forsta-huvudsatsen-app.html', href2: 'fysik1-andra-huvudsatsen-app.html', icon: '📜', keywords: ['termodynamik','huvudsatser','entropi','energi','värme','första huvudsatsen','inre energi','arbete','gas','kolv','cykelpump','andra huvudsatsen','värmemaskin','värmepump','verkningsgrad'] },
              { num: '6.E', title: 'Enhetskoll', description: 'Quiz på kapitlets storheter, enheter och beteckningar — värmeenergi, specifik värmekapacitet och temperatur.', href: 'fysik-enhetskoll.html#fy1-6', icon: '✓', keywords: ['enhetskoll','enheter','storheter','beteckningar','si-enheter','värme','värmelära','quiz'] },
              { num: '6.S', title: 'Sammanfattning', description: 'Värme, temperatur och fasövergångar — komprimerat inför provet, med repetitionsspel.', href: 'fysik-repetition.html#fy1-6', icon: '∑', keywords: ['sammanfattning','repetition','prov','provkoll','formler','värme','temperatur','fasövergång','termodynamik'] },
            ],
          },
          'Elektricitet': {
            number: 7,
            intro: 'Från statisk elektricitet till elektriska kretsar. Du lär dig om laddningar, Coulombs lag, ström, spänning och resistans — och hur de kopplas ihop i kretsar via Ohms och Kirchhoffs lagar.',
            sections: [
              { num: '7.1', title: 'Laddning och influens', description: 'Influens i burk och stav — eller ladda upp bandgeneratorns klot i 3D och se gnistor, flygande formar och hår som reser sig.', href: 'fysik1-influens.html', href2: 'fysik1-bandgenerator-app.html', icon: '🧲', keywords: ['ellära','elektricitet','laddning','influens','elektrostatik','neutral','statisk elektricitet','bandgenerator','van de graaff','gnista','urladdning','jordning','elektroner'] },
              { num: '7.2', title: 'Krafter mellan laddningar och Coulombs lag', description: 'Dra två laddningar fritt över ett rutat papper och byt tecken på dem. Kraftpilarna är alltid lika långa, och ringar visar kraften på olika avstånd.', href: 'fysik1-coulombs-lag.html', icon: '⚡', keywords: ['ellära','elektricitet','coulomb','coulombs lag','elektrostatik','laddning','elektrisk kraft','kraft','avstånd','attraktion','repulsion','punktladdning','newtons tredje lag'] },
              { num: '7.3', title: 'Elektrisk ström', description: 'Vad ström är och hur den mäts.', href: null, icon: '🔌', keywords: ['ellära','elektricitet','ström','ampere'] },
              { num: '7.4', title: 'Spänning', description: 'Spänning som energi per laddning.', href: null, icon: '🔋', keywords: ['ellära','elektricitet','spänning','volt','energi'] },
              { num: '7.5', title: 'Resistans och Ohms lag', description: 'Hur elektroner rör sig i likströms- och växelströmskretsar.', href: 'fysik1-ellara-app.html', icon: '🪛', keywords: ['ellära','elektricitet','resistans','ohm','elektroner','likström','växelström','krets'] },
              { num: '7.6', title: 'Kopplingsscheman, serie- och parallellkoppling', description: 'Jämför kopplingar — krossa lampor och se vad som händer.', href: 'fysik1-serie-parallell.html', icon: '💡', keywords: ['ellära','elektricitet','serie','parallell','koppling','krets','resistans','lampor','kopplingsschema'] },
              { num: '7.7', title: 'Total resistans och ersättningsresistans', description: 'Räkna ut ersättningsresistans för serie och parallell.', href: null, icon: '∑', keywords: ['ellära','elektricitet','resistans','ersättningsresistans','serie','parallell'] },
              { num: '7.8', title: 'Komplexa kopplingar', description: 'Hur strömmar fördelas i en förgreningspunkt — Kirchhoffs lagar.', href: 'fysik1-kirchhoffs-lag.html', icon: '🔀', keywords: ['ellära','elektricitet','kirchhoff','ström','krets','förgrening','knutpunkt','komplexa kopplingar'] },
              { num: '7.9', title: 'Elektrisk effekt', description: 'P = U · I — hur mycket effekt en komponent omsätter.', href: null, icon: '⚡', keywords: ['ellära','elektricitet','effekt','watt'] },
              { num: '7.10', title: 'Elektriska fält och elektrisk fältstyrka', description: 'Visualisera fältlinjer från laddningar och plattor.', href: 'fysik1-elektriska-falt.html', icon: '📐', keywords: ['ellära','elektricitet','elektriska fält','fältlinjer','laddning','elektrostatik','fältstyrka','plattkondensator'] },
              { num: '7.11', title: 'Elektrisk fältstyrka mellan två plattor', description: 'Det homogena elektriska fältet mellan parallella plattor.', href: null, icon: '⚡', keywords: ['ellära','elektriska fält','plattkondensator','homogent fält','fältstyrka'] },
              { num: '7.12', title: 'Elektrisk potential', description: 'Spänning som potentialskillnad och nivåyta.', href: null, icon: '🔋', keywords: ['ellära','elektrisk potential','spänning','energi'] },
              { num: '7.13', title: 'Faradays bur', description: 'Hur ett metallhölje skärmar av elektriska fält.', href: 'fysik1-faradays-bur.html', icon: '🛡️', keywords: ['ellära','elektricitet','faraday','avskärmning','elektrostatik','ledare','bur'] },
              { num: '7.14', title: 'Millikans oljedroppsförsök', description: 'Hur Millikan mätte elementarladdningen.', href: null, icon: '💧', keywords: ['ellära','millikan','elementarladdning','oljedropp','historia','laddning'] },
              { num: '7.E', title: 'Enhetskoll', description: 'Quiz på kapitlets storheter, enheter och beteckningar — ström, laddning, spänning, resistans och fältstyrka.', href: 'fysik-enhetskoll.html#fy1-7', icon: '✓', keywords: ['enhetskoll','enheter','storheter','beteckningar','si-enheter','ellära','elektricitet','quiz'] },
              { num: '7.S', title: 'Sammanfattning', description: 'Laddning, kretsar, Ohms lag och elektriska fält — komprimerat inför provet, med repetitionsspel.', href: 'fysik-repetition.html#fy1-7', icon: '∑', keywords: ['sammanfattning','repetition','prov','provkoll','formler','ellära','elektricitet','krets','ohm'] },
            ],
          },
          'Relativitetsteori': {
            number: 8,
            intro: 'En försmak av Einsteins idé om att tid och rum inte är absoluta. Vi möter tidsdilatation, längdkontraktion och den berömda ekvationen E = m · c².',
            sections: [
              { num: '8.1', title: 'Relativitetsteori', description: 'Tidsdilatation, längdkontraktion och E = m · c².', href: null, icon: '🌌', keywords: ['modern fysik','relativitet','einstein','tidsdilatation','längdkontraktion'] },
              { num: '8.E', title: 'Enhetskoll', description: 'Quiz på kapitlets storheter, enheter och beteckningar — ljusfarten, viloenergi och vilomassa.', href: 'fysik-enhetskoll.html#fy1-8', icon: '✓', keywords: ['enhetskoll','enheter','storheter','beteckningar','si-enheter','relativitet','modern fysik','quiz'] },
              { num: '8.S', title: 'Sammanfattning', description: 'Tidsdilatation, längdkontraktion och massenergi — komprimerat inför provet, med repetitionsspel.', href: 'fysik-repetition.html#fy1-8', icon: '∑', keywords: ['sammanfattning','repetition','prov','provkoll','formler','relativitet','einstein','modern fysik'] },
            ],
          },
          'Kärnfysik': {
            number: 9,
            intro: 'Inne i atomkärnan — där protoner och neutroner hålls samman av enorma krafter. Du lär dig om radioaktivt sönderfall, halveringstid, massdefekt och hur olika typer av strålning påverkar oss.',
            sections: [
              { num: '9.1', title: 'Atomkärnan', description: 'Protoner och neutroner — uppbyggnad av atomkärnan.', href: 'fysik1-sonderfall.html', icon: '⚛️', keywords: ['kärnfysik','atomfysik','atomkärna','proton','neutron','isotop'] },
              { num: '9.2', title: 'Massdefekt och bindningsenergi', description: 'Massa omvandlas till energi när kärnor slås ihop — E = Δm · c².', href: 'fysik1-massdefekt.html', icon: '⚖️', keywords: ['kärnfysik','atomfysik','massdefekt','bindningsenergi','einstein','fusion','fission','e=mc2'] },
              { num: '9.3', title: 'Radioaktivt sönderfall', description: 'Alfa-, beta- och gammasönderfall av atomkärnor.', href: 'fysik1-sonderfall.html', icon: '☢️', keywords: ['kärnfysik','atomfysik','sönderfall','alfa','beta','gamma','strålning','radioaktivitet','atomkärna'] },
              { num: '9.4', title: 'Aktivitet och halveringstid', description: 'Exponentiellt sönderfall genom fem halveringstider.', href: 'fysik1-halveringstid.html', icon: '⏳', keywords: ['kärnfysik','atomfysik','halveringstid','aktivitet','radioaktivitet','exponentiell','sönderfall','kurva'] },
              { num: '9.5', title: 'Stråldoser', description: 'Alfa, beta och gamma genom textil, aluminium och bly.', href: 'fysik1-stralning-genomtranglighet.html', icon: '🛡️', keywords: ['kärnfysik','atomfysik','strålning','stråldos','alfa','beta','gamma','skärmning','gm-räknare','radioaktivitet'] },
              { num: '9.6', title: 'Standardmodellen', description: 'Kvarkar, leptoner och kraftförmedlare: materiens minsta beståndsdelar och varför protonen inte är en elementarpartikel.', href: null, icon: '⚛️', keywords: ['kärnfysik','partikelfysik','standardmodellen','elementarpartikel','elementarpartiklar','kvark','kvarkar','uppkvark','nedkvark','lepton','leptoner','neutrino','myon','foton','gluon','higgsbosonen','antipartikel','positron','hadron','växelverkan','kraftförmedlare'] },
              { num: '9.E', title: 'Enhetskoll', description: 'Quiz på kapitlets storheter, enheter och beteckningar — aktivitet, halveringstid och stråldoser.', href: 'fysik-enhetskoll.html#fy1-9', icon: '✓', keywords: ['enhetskoll','enheter','storheter','beteckningar','si-enheter','kärnfysik','strålning','quiz'] },
              { num: '9.S', title: 'Sammanfattning', description: 'Atomkärnan, sönderfall, halveringstid och strålning — komprimerat inför provet, med repetitionsspel.', href: 'fysik-repetition.html#fy1-9', icon: '∑', keywords: ['sammanfattning','repetition','prov','provkoll','formler','kärnfysik','sönderfall','halveringstid','strålning'] },
            ],
          },
        },
      },
      'Fysik nivå 2': {
        label: 'Fysik nivå 2',
        intro: {
          tagline: 'Fördjupningsämnet som tar dig in i kvant- och relativitetsfysiken.',
          paragraphs: [
            'Fysik nivå 2 bygger vidare på Fysik nivå 1 och tar sig an svängningar, vågor, elektromagnetism och den moderna fysik som omformade vår världsbild på 1900-talet. Vi börjar med cirkulär rörelse och kaströrelse, fortsätter till ljudvågor och stående vågor, och möter sedan magnetiska fält, induktion och generatorer.',
            'Sista delen av ämnet handlar om ljus som både våg och partikel: brytning, diffraktion, fotoelektrisk effekt, Bohrs atommodell och spektrallinjer — grunden för dagens kvantfysik.',
          ],
          bullets: [
            'Du lär dig: cirkulär rörelse, vågor och elektromagnetism',
            'Du tränar på: vektorhantering, induktion och kvantsprång',
            'Du möter: svartkroppsstrålning, dubbelspaltexperimentet och Bohrs atom',
          ],
        },
        chapters: {
          'Rörelse och krafter': {
            number: 1,
            intro: 'Vi tar rörelseläran vidare till cirkulär rörelse, kaströrelse och kraftmoment. Du lär dig om centripetalkraft, vinkelhastighet, konisk pendel och hur du analyserar krökta rörelser.',
            sections: [
              { num: '1.1', title: 'Kraftmoment', description: 'En gungbräda i jämvikt. Placera flera vikter, dra i dem och justera massa och placering med glidare eller exakta värden. Visa tyngdkrafter och hävarmar och se när momentet moturs balanserar momentet medurs (M = F · l).', href: 'fysik2-kraftmoment-app.html', href2: 'fysik2-skiftnyckel-app.html', icon: '🔧', keywords: ['krafter','kraftmoment','vridmoment','moment','hävarm','hävstång','gungbräda','jämvikt','vridning','torque','statik','vågrät','balans','mekanik','skiftnyckel','riktningslinje','angreppspunkt','mutter'] },
              { num: '1.2', title: 'Mer kraftmoment', description: 'En bräda på två bockar. Dra i lasten och i stöden och se stödkrafterna F_P och F_Q live. Välj vridningspunkt fritt (vid ett stöd blir dess hävarm 0) och lös ut den andra kraften med momentlagen — och se brädan välta när tyngdpunkten passerar ett stöd.', href: 'fysik2-brada-tva-stod-app.html', href2: 'fysik2-linjalen-app.html', icon: '⚖️', keywords: ['krafter','moment','vridmoment','kraftmoment','exempel','jämvikt','vridningspunkt','stöd','stödkraft','bock','bräda','hävarm','tyngdpunkt','linjal','vältning','statik','mekanik'] },
              { num: '1.3', title: 'Stabilitet', fordjupning: true, description: 'Fördjupning om jämvikt: stödytan och tyngdpunktens lodlinje avgör om ett föremål står kvar eller välter. Vältningsvinkeln för en kloss, de tre jämviktstyperna stabil, labil och indifferent, och balanstricken där tyngdpunkten hamnar under stödpunkten: gafflarna på nålspetsen och dubbelkonen som rullar uppför.', href: 'fysik2-gaffelbalans-app.html', href2: 'fysik2-dubbelkon-app.html', href3: 'fysik2-valtning-app.html', href4: 'fysik2-lodlinjen-app.html', icon: '🤸', keywords: ['krafter','stabilitet','vältning','jämvikt','stabil jämvikt','labil jämvikt','indifferent jämvikt','stödyta','tyngdpunkt','lodlinje','vältningsvinkel','balans','balanstrick','gaffel','kork','nål','mynt','dubbelkon','rullar uppför','lindansare','flaskhållare','fördjupning','statik','mekanik'] },
              { num: '1.4', title: 'Periodtid, frekvens, radianer och vinkelhastighet', description: 'En punkt i cirkelbana kopplad till en svängande punkt och en y–t-graf. Dra i de sammanlänkade reglagen för T, f och ω och se hur de hänger ihop (T = 1/f, ω = 2π/T), visa vinkeln i radianer, cirkelbågen och farten v = ω · r.', href: 'fysik2-vinkelhastighet-app.html', icon: '🌀', keywords: ['rörelse','cirkulär','cirkelrörelse','period','frekvens','hertz','radian','radianer','vinkelhastighet','omega','varv','båglängd','svängning','harmonisk','sinus','fart','mekanik'] },
              { num: '1.5', title: 'Cirkulär rörelse', description: 'En bil i cirkelbana ovanifrån, en bilbana med en vid och en snäv kurva, en bil i loop och en bil över krön och genom dal. Visa verkliga krafter eller centripetalkraften (resultanten), hastighet, centripetalacceleration och radie. Se att kraften bara behövs i kurvorna, hitta gränsfarten där bilen klarar loopen eller lättar från krönet, och sänk friktionen tills bilen fortsätter rakt fram. Kör genom en doserad kurva och se friktionen byta riktning vid den friktionsfria farten. Eller tänd tomteblosset i skruvdragaren och se gnistorna lämna banan tangentiellt.', href: 'fysik2-cirkular-rorelse-app.html', href2: 'fysik2-tomtebloss-app.html', href3: 'fysik2-doserad-kurva-app.html', icon: '🔄', keywords: ['rörelse','krafter','cirkulär','cirkelbana','centripetal','centripetalkraft','centripetalacceleration','vinkelhastighet','omega','banhastighet','banfart','radie','loop','looping','normalkraft','tyngdkraft','friktion','gränsfart','bil','kurva','bilbana','krön','dal','svacka','friktionstal','sladd','grepp','mekanik','tomtebloss','centrifug','tvättsvamp','tangent','tangentiellt','tröghet','doserad kurva','dosering','doseringsvinkel','lutande kurva','bankad kurva','racerbana'] },
              { num: '1.6', title: 'Energi och gravitation i cirkelbanor', description: 'Cirkulär rörelse kombinerad med energiprincipen och Newtons gravitationslag. Repetition från Fysik nivå 1, gungan som ska klara ett helt varv, rymdteleskopet Hubbles banhöjd och Newtons måntest. Simuleringar: skjut upp en satellit runt jorden och se om banan blir en cirkel, en ellips, en krasch eller en flykt, och följ de riktiga satelliterna runt jorden just nu.', href: 'fysik2-satellitbana-app.html', href2: 'fysik2-satelliter-live.html', icon: '🛰️', keywords: ['rörelse','satelliter live','realtid','starlink','meteosat','banelement','krafter','cirkulär','cirkelbana','centripetalkraft','energiprincipen','lägesenergi','rörelseenergi','mekanisk energi','gravitationslagen','newtons gravitationslag','gravitationskraft','gravitationskonstanten','satellit','satellitbana','omloppsbana','hubble','rymdteleskop','banhöjd','gunga','spännkraft','måntest','månen','mekanik','flykthastighet','ellipsbana','perigeum','apogeum','geostationär','iss','rymdstation','gps','krasch'] },
              { num: '1.7', title: 'Konisk pendel', description: 'Interaktiv 3D-simulering — vrid, zooma och visa krafter. Kan växlas till jämförelse med harmonisk svängning och plan pendel.', href: 'fysik2-konisk-pendel.html', icon: '🪀', keywords: ['rörelse','konisk pendel','svängning','jämförelse','centripetal','3d','spännkraft','komposanter','tyngdacceleration','flygande kossan','laboration'] },
              { num: '1.8', title: 'Kaströrelse', description: 'Projektilrörelse och kastparabeln.', href: 'fysik2-rorelse-app.html', icon: '🎯', keywords: ['rörelse','kast','projektil','parabel','snett kast','kinematik','gravitation'] },
              { num: '1.9', title: 'Numerisk simulering av kaströrelse', fordjupning: true, description: 'Stegmetoden (Eulers stegmetod): kastet räknas fram i små tidssteg, för hand, i ett kalkylblad och i en simulering där tidssteg, utkastvinkel och luftmotstånd går att ändra. Luftmotståndet F = k · v² delas upp i komposanter, och kastet blir kortare, lägre och osymmetriskt.', href: 'fysik2-stegmetoden-app.html', icon: null, keywords: ['rörelse','kaströrelse','numerisk metod','numeriska metoder','simulering','simulera','stegmetoden','eulers metod','euler','tidssteg','kalkylblad','luftmotstånd','projektil','programmering','datorsimulering'] },
              { num: '1.E', title: 'Enhetskoll', description: 'Quiz på kapitlets storheter, enheter och beteckningar — kraftmoment, periodtid, frekvens och vinkelhastighet.', href: 'fysik-enhetskoll.html#fy2-1', icon: '✓', keywords: ['enhetskoll','enheter','storheter','beteckningar','si-enheter','kraftmoment','cirkulär rörelse','quiz'] },
              { num: '1.S', title: 'Sammanfattning', description: 'Kraftmoment, cirkulär rörelse och kaströrelse — komprimerat inför provet, med repetitionsspel.', href: 'fysik-repetition.html#fy2-1', icon: '∑', keywords: ['sammanfattning','repetition','prov','provkoll','formler','kraftmoment','cirkulär rörelse','kaströrelse','mekanik'] },
            ],
          },
          'Mekaniska vågor': {
            number: 2,
            intro: 'Från svängande fjädrar till stående vågor och resonans i strängar och rör. Vi möter Hookes lag, harmoniska svängningar, ljudvågor, dopplereffekten och hur vågor bryts, böjs och möts.',
            sections: [
              { num: '2.1', title: 'Hookes lag', description: 'En vikt i en spiralfjäder. Ställ in belastande kraft och fjäderkonstant, dra vikten ur jämviktsläget och släpp — visa fjäderkraft, resulterande kraft, hastighet, acceleration och jämviktsläge, med odämpad eller dämpad svängning (F = k · Δl, F_R = −k · y).', href: 'fysik2-hookes-lag-app.html', icon: '🪀', keywords: ['vågor','svängning','hooke','hookes lag','fjäder','fjäderkonstant','kraft','kraftkonstant','elongation','jämviktsläge','amplitud','harmonisk','dämpad','dynamometer','förlängning','fjäderkraft','mekanik'] },
              { num: '2.2', title: 'Fjäderenergi och kopplade fjädrar', description: 'En fjäder, två seriekopplade och två parallellkopplade fjädrar bredvid varandra. Häng samma massa i alla tre och jämför förlängningarna, sätt dem sedan i svängning och se vilken som svänger snabbast (k_R = k/n och k_R = n · k).', href: 'fysik2-hookes-lag-app.html?lage=kopplade', icon: '⚡', keywords: ['vågor','svängning','fjäder','energi','elastisk','seriekoppling','parallellkoppling','kopplade fjädrar','resulterande fjäderkonstant','seriekopplade fjädrar','parallellkopplade fjädrar','periodtid','svängningstid','förlängning','hookes lag'] },
              { num: '2.3', title: 'Harmonisk svängning', description: 'Sinusrörelse, amplitud, periodtid och frekvens.', href: 'fysik2-svangningar-jamforelse.html', href2: 'fysik2-hjul-och-fjader-app.html', href3: 'fysik2-svangningsgrafer-app.html', icon: '〰️', keywords: ['vågor','svängning','harmonisk','amplitud','period','frekvens','sinus'] },
              { num: '2.4', title: 'Svängningstid i fjäder', description: 'En vikt som svänger i en spiralfjäder, med en y–t-graf där periodtiden markeras direkt i kurvan. Ändra massa, fjäderkonstant och amplitud och se hur T = 2π · √(m/k) styr svängningen — och jämför med en vikt med halva amplituden för att se att periodtiden inte beror på amplituden.', href: 'fysik2-svangningstid-app.html', icon: '⏱️', keywords: ['vågor','svängning','fjäder','period','periodtid','svängningstid','frekvens','vinkelhastighet','amplitud','massa','fjäderkonstant','harmonisk','fjäderpendel','mekanik'] },
              { num: '2.5', title: 'Plan matematisk pendel', description: 'Mät pendelns periodtid med en ljusgrind och lägg mätpunkterna i ett diagram över T mot l och T² mot l. Läs av tyngdaccelerationen ur linjens lutning, eller se femton pendlar bilda en pendelvåg i 3D.', href: 'fysik2-pendel-app.html', icon: '⏱️', keywords: ['vågor','pendel','matematisk pendel','plan pendel','period','periodtid','svängning','gravitation','tyngdacceleration','tyngdfaktor','harmonisk rörelse','ljusgrind','pendelvåg'] },
              { num: '2.6', title: 'Resonans', description: 'Drivna svängningar och fenomenet resonans.', href: 'fysik2-resonans-app.html', icon: '📣', keywords: ['vågor','svängning','resonans','driven','frekvens','egenfrekvens','tvungen svängning','drivfrekvens','dämpning','resonanskurva','amplitud','gunga','tacoma'] },
              { num: '2.7', title: 'Pulser, vågor och utbredningshastighet', description: 'En hand skakar änden på ett rep — en enstaka svängning blir en puls och upprepade svängningar en fortskridande våg. Växla mellan transversell våg (rep) och longitudinell våg (fjäder), ändra frekvens, utbredningshastighet och amplitud, och se hur våglängden λ = v/f ändras. Den markerade delen av mediet visar att vågen transporterar energi, inte materia.', href: 'fysik2-pulser-vagor-app.html', icon: '🌊', keywords: ['vågor','puls','vågrörelse','utbredning','utbredningshastighet','hastighet','våglängd','frekvens','period','transversell','longitudinell','rep','fjäder','fortskridande','amplitud','mekaniska vågor'] },
              { num: '2.8', title: 'Reflexion, transmission och superposition', description: 'Vad som händer när en våg möter en gräns.', href: 'fysik2-staende-vag-app.html', icon: '🎸', keywords: ['vågor','reflexion','transmission','stående våg','gräns'] },
              { num: '2.9', title: 'Stående vågor i strängar', description: 'Varför blir det bara en stående våg vid vissa frekvenser? Kör snöret i ultrarapid och följ varje vågtopp till änden och tillbaka: vid rätt frekvens kommer ekot tillbaka precis när vågmaskinen skickar ut nästa topp. Dela upp vågen i delvågor, se resonanskurvan och hitta grundtonen och övertonerna.', href: 'fysik2-staende-vag-uppstar-app.html', href2: 'fysik2-staende-vag-app.html', icon: '🎸', keywords: ['vågor','stående våg','resonans','övertoner','överton','grundton','sträng','snöre','frekvens','musik','harmonisk','nod','noder','buk','bukar','reflexion','eko','superposition','ultrarapid','vågmaskin'] },
              { num: '2.10', title: 'Ljudvågor och stående vågor i rör', description: 'Stående vågor i öppna, halvöppna och slutna pipor. Välj piptyp, ändra pipans längd och tonens ordningsnummer, se noderna och bukarna flytta sig — och spela tonen! Med luftpartiklarna framme syns att ljudvågen egentligen är longitudinell fast den ritas som transversell (l = n · λ/2 respektive l = (2n − 1) · λ/4).', href: 'fysik2-pipor-app.html', icon: '🎺', keywords: ['vågor','ljud','ljudvågor','rör','pipa','pipor','stående våg','resonans','blåsinstrument','grundton','överton','övertoner','nod','buk','frekvens','våglängd','flöjt','orgel','musik'] },
              { num: '2.11', title: 'Intensitet och ljudnivå', description: 'En rundstrålande högtalare och en ljudnivåmätare du drar runt i 3D. Se effekten spridas över en sfär med arean 4π · r² och hur mycket som går genom en kvadratmeter. Decibelstegen visar ljudnivån L bredvid intensiteten I: dubbla avståndet ger 6 dB lägre, och två likadana ljudkällor ger bara 3 dB mer.', href: 'fysik2-ljudniva-app.html', icon: '🔊', keywords: ['vågor','ljud','intensitet','ljudintensitet','decibel','ljudnivå','ljudstyrka','effekt','punktkälla','avstånd','hörbarhetsgräns','smärtgräns','logaritm','buller','hörselskada','ljudnivåmätare','decibelmätare','högtalare','kvadratlagen','3d'] },
              { num: '2.12', title: 'Ljudfrekvens och dopplereffekt', description: 'En vågkälla som rör sig genom en vågtank. Framför källan kommer vågfronterna tätare och frekvensen blir högre, bakom blir våglängden längre. Öka farten förbi vågornas fart och se fronterna bilda en kil, som en ljudbang.', href: 'fysik2-vagsimulator.html?lage=doppler', icon: '🚓', keywords: ['vågor','ljud','frekvens','doppler','dopplereffekt','rörelse','källa'] },
              { num: '2.13', title: 'Vattenvågor och brytningslagen', description: 'En vågtank sedd uppifrån och i 3D. En punktkälla ger cirkulära vågor och en rak vågalstrare plana vågor. Där vattnet blir grundare går vågen långsammare, våglängden blir kortare och vågen bryts mot normalen. Från grunt till djupt vatten bryts den från normalen.', href: 'fysik2-vagsimulator.html', icon: '🌊', keywords: ['vågor','vatten','brytning','snells lag','refraktion','huygens'] },
              { num: '2.14', title: 'Diffraktion och interferens', description: 'Två vågkällor i fas och en plan våg genom en eller två öppningar i en vågtank. Slå på nodlinjerna och maximilinjerna, dra isär källorna och se hur vågen böjs av vid en smal öppning.', href: 'fysik2-vagsimulator.html?lage=interferens', icon: '〰️', keywords: ['vågor','diffraktion','interferens','dubbelspalt','huygens','nodlinjer'] },
              { num: '2.E', title: 'Enhetskoll', description: 'Quiz på kapitlets storheter, enheter och beteckningar — fjäderkonstant, våglängd, intensitet och ljudnivå.', href: 'fysik-enhetskoll.html#fy2-2', icon: '✓', keywords: ['enhetskoll','enheter','storheter','beteckningar','si-enheter','vågor','svängning','ljud','quiz'] },
              { num: '2.S', title: 'Sammanfattning', description: 'Svängningar, vågor, ljud och resonans — komprimerat inför provet, med repetitionsspel.', href: 'fysik-repetition.html#fy2-2', icon: '∑', keywords: ['sammanfattning','repetition','prov','provkoll','formler','vågor','svängning','ljud','resonans'] },
              { num: '2.A', title: 'Avancerade exempel', description: 'Fem lösta exempel på nivån Avancerad inför provet: fjäder, pendel, stående våg i en sträng och ljudnivå, med pennlösningar.', href: null, icon: null, keywords: ['avancerad','avancerade exempel','exempel','prov','provkoll','repetition','svängning','fjäder','pendel','periodtid','stående våg','ljudnivå','intensitet','a-nivå'] },
            ],
          },
          'Elektromagnetism': {
            number: 3,
            intro: 'Magneter, strömförande ledare och hur ett varierande magnetfält genererar elektricitet. Här ligger grunden för motorer, generatorer, transformatorer och växelström.',
            sections: [
              { num: '3.1', title: 'Magnetism och magnetfält', description: 'Permanentmagneter, fältlinjer och kompassens funktion — stavmagnetens fält i 2D och 3D, och attraktion och repulsion mellan två magneter.', href: 'fysik2-stavmagnet-app.html', href2: 'fysik2-magnetpoler-app.html', icon: '🧲', keywords: ['elektromagnetism','magnetism','magnetfält','permanentmagnet','stavmagnet','kompass','kompassnål','fältlinjer','järnfilspån','nordpol','sydpol','poler','attraktion','repulsion'] },
              { num: '3.2', title: 'Magnetfält kring lång rak ledare', description: 'Tumregeln och Ørsteds experiment i 3D.', href: 'fysik2-magnetfalt-app.html', icon: '🧲', keywords: ['elektromagnetism','magnetism','magnetfält','ledare','högerhandsregeln','ørsted','oersted','ström','3d'] },
              { num: '3.3', title: 'Magnetfält i spole', description: 'En solenoid i 3D som du kan rotera fritt — lindningen syns tydligt och blå strömpilar vandrar längs tråden. Fältlinjerna är homogena inuti och böjer sig runt som hos en stavmagnet. Ändra strömmen I, antalet varv n och spolens längd l och se hur flödestätheten B = μ₀ · n · I/l ändras, och byt strömriktning för att vända fältet och polerna. I den andra simuleringen ligger elektromagneten på labbänken med nätaggregat, kompassnålar, järnkärna och gem.', href: 'fysik2-magnetfalt-spole-app.html', href2: 'fysik2-elektromagnet-app.html', icon: '🌀', keywords: ['elektromagnetism','magnetism','magnetfält','spole','solenoid','slinga','varvtal','lindning','elektromagnet','flödestäthet','permeabilitet','tumregeln','poler','homogent fält','järnkärna','kompass','3d'] },
              { num: '3.4', title: 'Laddade partiklar i magnetfält', description: 'En laddad partikel i ett magnetfält riktat in i eller ut ur planet. Kraften F = q · v · B är alltid vinkelrät mot rörelsen, så partikeln går i en cirkelbana med konstant fart. Byt laddningens tecken och fältets riktning, visa kraft-, hastighets- och strömpilarna och öva på högerhandsregeln.', href: 'fysik2-laddade-partiklar-app.html', icon: '🧪', keywords: ['elektromagnetism','magnetism','laddning','laddad partikel','elektron','proton','magnetfält','magnetisk kraft','lorentz','cirkelrörelse','cirkelbana','högerhandsregeln','flödestäthet','avlänkning'] },
              { num: '3.5', title: 'Strömförande ledare i magnetfält', description: 'En ledare i tvärsnitt mellan en nordända och en sydända. Ändra flödestäthet, ström och ledarens längd och se kraften F = B · I · l ändras — byt ström- och fältriktning och kontrollera med högerhandsregeln. Slå på det resulterande fältet och se varför ledaren puttas mot den svaga sidan: tätare fältlinjer på ena sidan, glesare på den andra. Växla mellan 2D-tvärsnittet och en roterbar 3D-vy som visar hela ledaren mellan polerna. I avsnittets andra simulering står ett batteri på en magnet, och en koppartråd som vilar på batteriet börjar snurra: den enklaste elmotorn, med strömmen, magnetfältet och kraften på tråden i 3D.', href: 'fysik2-ledare-magnetfalt-app.html', href2: 'fysik2-elmotor-app.html', icon: '⚙️', keywords: ['elektromagnetism','magnetism','ledare','strömförande','magnetfält','kraft','magnetisk kraft','högerhandsregeln','flödestäthet','resulterande fält','motor','elmotor','homopolär motor','parallella ledare','3d'] },
              { num: '3.6', title: 'Jordmagnetiska fältet', description: 'Dra en kompass över jordklotet i 3D och se inklinationen, deklinationen och den norra magnetiska polens vandring.', href: 'fysik2-jordmagnetiska-faltet.html', icon: '🌍', keywords: ['elektromagnetism','magnetism','magnetfält','jorden','kompass','fältlinjer','3d','geomagnetism','inklination','deklination','magnetisk pol','polvandring','horisontalkomposant','vertikalkomposant'] },
              { num: '3.7', title: 'Induktion och inducerad spänning', description: 'Dra en ledare genom ett magnetfält och se den inducerade spänningen e = l · v · B uppstå — men bara medan ledaren rör sig! Elektronerna knuffas av den magnetiska kraften mot ena änden tills kraftjämvikt råder, ändarna laddas upp och polariteten byter håll när rörelsen vänder.', href: 'fysik2-induktion-app.html', icon: '🔄', keywords: ['elektromagnetism','induktion','inducerad spänning','ems','elektromotorisk spänning','faraday','spänning','flöde','magnetfält','ledare','generator','kraftjämvikt'] },
              { num: '3.8', title: 'Inducerad ström och Lenz lag', description: 'För stavmagneten mot, genom och bort från en slinga eller en spole. Galvanometern ger utslag åt olika håll, och strömmen får enligt Lenz lag alltid en riktning som motverkar orsaken. Välj 2D eller 3D, se elektronerna vandra mot strömriktningen, jämför magnetens fält med det inducerade fältet och följ spänningen i en graf. En spole med fler varv ger större spänning.', href: 'fysik2-lenz-lag-app.html', icon: '🔄', keywords: ['elektromagnetism','induktion','inducerad ström','inducerad spänning','lenz','lenz lag','ström','flöde','magnet','stavmagnet','slinga','spole','varv','induktionslagen','elektroner','galvanometer','virvelströmmar','ohms lag','3d'] },
              { num: '3.9', title: 'Magnetiskt flöde och induktion', description: 'Sambandet mellan magnetisk flödestäthet och flöde genom en yta.', href: 'fysik2-magnetiskt-flode.html', icon: '🧲', keywords: ['elektromagnetism','magnetism','magnetiskt flöde','flödestäthet','magnetfält','yta','faraday'] },
              { num: '3.10', title: 'Växelströmsgenerator', description: 'Roterande spole i ett magnetfält alstrar sinusformad växelspänning — Faradays lag i 3D. I avsnittets andra simulering driver en vattenstråle ett skovelhjul med en magnet som snurrar förbi en spole: tänd lampan och se hjulet bromsas när energin går till ljus, eller veva själv.', href: 'fysik2-vaxelstromsgenerator.html', href2: 'fysik2-generator-app.html', icon: '⚡', keywords: ['elektromagnetism','magnetism','växelström','generator','induktion','faraday','spole','sinus','vattenkraft','kraftverk','dynamo','lenz','3d'] },
              { num: '3.11', title: 'Transformator', description: 'Två spolar på en gemensam järnkärna, i 2D eller i 3D på labbänken. Växelströmmen i primärspolen ger ett magnetiskt flöde som hela tiden ändras och inducerar en ny spänning i sekundärspolen. Ändra U₁, N₁ och N₂, anslut lampan och se att strömmen ändras åt motsatt håll så att effekten bevaras (N₁/N₂ = U₁/U₂). Prova likspänning och se varför den inte fungerar.', href: 'fysik2-transformator-app.html', icon: '🔌', keywords: ['elektromagnetism','transformator','induktion','spole','spänning','primärspole','sekundärspole','järnkärna','varvtal','omsättning','växelspänning','växelström','likspänning','likström','magnetiskt flöde','elektroner','effekt','lampa','multimeter','nätaggregat','laddare','kraftnät','3d'] },
              { num: '3.12', title: 'Hastighetsväljare och masspektrometer', description: 'Partiklar med olika fart skjuts in mellan två laddade plattor — bara de med hastigheten v = 𝔼/B går rakt fram genom hålet, resten sorteras bort. På andra sidan böjer magnetfältet partikeln i en halvcirkel mot en fotografisk plåt, och ur banradien vägs partikeln (m = q · B · r/v). Prova elektron, proton, deuteron och alfapartikel.', href: 'fysik2-hastighetsvaljare-app.html', icon: '⚗️', keywords: ['elektromagnetism','hastighetsväljare','masspektrometer','partikel','laddning','elektriskt fält','magnetfält','magnetisk kraft','elektrisk kraft','centripetalkraft','banradie','cirkelbana','elektron','proton','deuteron','alfapartikel','jon','massa','väga'] },
              { num: '3.13', title: 'Virvelströmmar', description: 'En aluminiumpendel svänger genom ett magnetfält och bromsas in av inducerade virvelströmmar — enligt Lenz lag motverkar de alltid sin orsak. Justera flödestätheten, slå av elektromagneten mitt i svängningen och byt till en platta med spår för att se bromsningen nästan försvinna. Rörelseenergin blir värme, precis som i en induktionshäll. I avsnittets andra simulering släpps två likadana magneter samtidigt, en genom ett kopparrör och en genom ett plaströr. Magneten i kopparröret sjunker som genom sirap.', href: 'fysik2-virvelstrommar-app.html', href2: 'fysik2-magnetror-app.html', icon: '🔥', keywords: ['elektromagnetism','virvelström','virvelströmmar','induktion','lenz','lenz lag','broms','magnetbroms','induktionshäll','induktionsspis','pendel','aluminium','platta','spår','värme','flöde','kopparrör','fallande magnet','gränshastighet'] },
              { num: '3.14', title: 'Magnetfältsmätare', fordjupning: true, description: 'Hur en magnetfältsmätare fungerar — Hall-effekt.', href: null, icon: '📟', keywords: ['elektromagnetism','hall','mätare','magnetfält','fördjupning'] },
              { num: '3.E', title: 'Enhetskoll', description: 'Quiz på kapitlets storheter, enheter och beteckningar — flödestäthet, magnetiskt flöde och inducerad spänning.', href: 'fysik-enhetskoll.html#fy2-3', icon: '✓', keywords: ['enhetskoll','enheter','storheter','beteckningar','si-enheter','elektromagnetism','magnetism','quiz'] },
              { num: '3.S', title: 'Sammanfattning', description: 'Magnetfält, magnetiska krafter och induktion — komprimerat inför provet, med repetitionsspel.', href: 'fysik-repetition.html#fy2-3', icon: '∑', keywords: ['sammanfattning','repetition','prov','provkoll','formler','elektromagnetism','magnetfält','induktion','generator'] },
            ],
          },
          'Ljus som våg och partikel': {
            number: 4,
            intro: 'Från ljusvågor och brytning till fotoner och kvantfysikens grundbegrepp. Vi möter Bohrs atommodell, fotoelektrisk effekt, spektrallinjer och dubbelspaltexperimentet.',
            sections: [
              { num: '4.1', title: 'Elektromagnetiska vågor och ljus', description: 'Spektrumet från radiovågor till gammastrålning.', href: 'fysik2-em-stralning.html', icon: '📡', keywords: ['vågor','modern fysik','elektromagnetisk strålning','em-spektrum','våglängd','frekvens','energi','radio','ljus','gamma','röntgen','foton'] },
              { num: '4.2', title: 'Ljus, diffraktion och interferens', description: 'Dubbelspalten i 3D: vågytan visar hur de två vågsystemen möts, skärmen fångar mönstret som ljusband eller som partiklar en i taget, gitterformeln n · λ = d · sin α ritas i rummet, och en detektor vid spalterna visar hur banden försvinner så snart vägen observeras. Växla fritt mellan 3D och planvy ovanifrån.', href: 'fysik2-dubbelspalt.html', icon: '🔬', keywords: ['vågor','optik','ljus','diffraktion','interferens','dubbelspalt','huygens','gitterformeln','laser','våglängd','spaltavstånd','maxima','minima','nodlinje','observation','observatör','detektor','tankeexperiment','planvy','3d','2d'] },
              { num: '4.3', title: 'Svartkroppsstrålning', description: 'Hur strålningstoppen förskjuts när temperaturen ökar — Wiens lag.', href: 'fysik2-wiens-lag.html', icon: '🌡️', keywords: ['vågor','modern fysik','wien','förskjutningslag','strålning','temperatur','svartkropp','spektrum','termisk strålning'] },
              { num: '4.4', title: 'Ljusets brytning', description: 'Snells lag — ljus som bryts vid gränsytan mellan medier.', href: 'fysik2-brytning-app.html', icon: '💎', keywords: ['vågor','optik','ljus','brytning','snells lag','refraktion','totalreflexion', 'totalreflektion','brytningsindex'] },
              { num: '4.5', title: 'Fotoelektrisk effekt', description: 'Ljusvågor mot en metallyta — Einsteins fotonteori.', href: 'fysik2-fotoelektrisk-effekt.html', icon: '💡', keywords: ['modern fysik','kvantfysik','fotoelektrisk effekt','einstein','foton','metall','utträdesarbete','våglängd','intensitet'] },
              { num: '4.6', title: 'Våg-partikeldualitet och de Broglies hypotes', description: 'Materievågor — alla partiklar är också vågor. Skjut elektroner en i taget mot dubbelspalten, i 3D eller i planvy ovanifrån, med eller utan detektor vid spalterna, och se mönstret växa fram partikel för partikel.', href: 'fysik2-dubbelspalt.html', icon: '🔬', keywords: ['modern fysik','kvantfysik','dubbelspalt','elektroner','interferens','våg-partikel','våg-partikeldualitet','de broglie','observation'] },
              { num: '4.7', title: 'Spektrallinjer', description: 'Grundämnenas fingeravtryck — emissions- och absorptionsspektrum.', href: 'fysik2-spektrallinjer.html', icon: '🌈', keywords: ['modern fysik','atomfysik','spektrallinjer','grundämnen','emission','absorption','spektrum','periodiska systemet','bohr'] },
              { num: '4.8', title: 'Bohrs atommodell och energinivåer', description: 'Bohrs atommodell — animera elektronhopp och se fotoner emitteras.', href: 'fysik2-energinivaer.html', icon: '⚛️', keywords: ['modern fysik','atomfysik','kvantfysik','energinivåer','bohr','bohrs atommodell','väte','elektron','skal','foton','emission','absorption','lyman','balmer','paschen','h-alfa','spektrum','jonisation'] },
              { num: '4.E', title: 'Enhetskoll', description: 'Quiz på kapitlets storheter, enheter och beteckningar — fotonenergi, Plancks konstant, våglängd och brytningsindex.', href: 'fysik-enhetskoll.html#fy2-4', icon: '✓', keywords: ['enhetskoll','enheter','storheter','beteckningar','si-enheter','ljus','kvantfysik','optik','quiz'] },
              { num: '4.S', title: 'Sammanfattning', description: 'Ljusvågor, fotoner och atomens energinivåer — komprimerat inför provet, med repetitionsspel.', href: 'fysik-repetition.html#fy2-4', icon: '∑', keywords: ['sammanfattning','repetition','prov','provkoll','formler','ljus','foton','kvantfysik','atomfysik'] },
            ],
          },
          'Astronomi': {
            number: 5,
            intro: 'Hur vi tolkar himlavalvet — från universums storskaliga struktur och stjärnors födelse till månens faser, stjärnors färger och svarta hål. Vi använder fysiken vi lärt oss för att förstå allt från solsystemets skala till galaxernas.',
            sections: [
              { num: '5.1', title: 'Universums struktur', description: 'Från solsystem till superhopar — och en känsla för skalorna.', href: 'ljusresan.html', icon: '✦', keywords: ['astronomi','universum','solsystem','galax','vintergatan','lokala gruppen','superhop','laniakea','ljusår','skala','kosmologi','andromeda','ljusresan','planeter','solsystemet','ljusets hastighet','voyager','pluto','spektrum','3d'] },
              { num: '5.2', title: 'Mäta avstånd i rymden', description: 'Ljusår, astronomiska enheter och parallaxmetoden.', href: null, icon: '✦', keywords: ['astronomi','avstånd','parallax','parallaxmetoden','ljusår','astronomisk enhet','au','parsec','bågsekund','trigonometri','gaia','proxima centauri'] },
              { num: '5.3', title: 'Månens faser och förmörkelser', description: 'Månens position i banan ger de olika månfaserna — och när sol, jord och måne hamnar på linje blir det sol- eller månförmörkelse.', href: 'fysik2-manens-faser.html', href2: 'fysik2-solformorkelse.html', icon: '🌙', keywords: ['astronomi','måne','faser','omloppsbana','jorden','sol','3d','solförmörkelse','månförmörkelse','förmörkelse','korona','totalitet','kärnskugga','halvskugga','umbra','penumbra','blodmåne','ringformig','vinkeldiameter','nod','ekliptikan','saros'] },
              { num: '5.4', title: 'Solens färg', description: 'Rayleighspridning — varför solen skiftar färg över dagen.', href: 'fysik2-solens-farg.html', icon: '🌅', keywords: ['vågor','optik','sol','rayleigh','spridning','atmosfär','färg','ljus','himmel','solnedgång'] },
              { num: '5.5', title: 'Svarta hål', description: 'Flykthastighet, händelsehorisont och Schwarzschildradien.', href: 'fysik2-svart-hal-app.html', href2: 'fysik2-neutronstjarna.html', icon: '🕳️', keywords: ['astronomi','svart hål','svarta hål','händelsehorisont','schwarzschild','flykthastighet','gravitation','singularitet','supernova','neutronstjärna','relativitet','gravitationsvågor'] },
              { num: '5.6', title: 'Stjärnbildning', description: 'Från gasmoln till stjärna — gravitation mot tryck, fusion tänds. Simulering: tre stjärnor från vila, där en kastas ut och två blir en dubbelstjärna.', href: 'fysik1-trekropparsproblemet-app.html?kurs=fy2', icon: '✦', keywords: ['astronomi','stjärna','stjärnbildning','dubbelstjärna','trekropparsproblemet','stjärnhop','rymlingsstjärna','protostjärna','molekylmoln','gravitation','fusion','huvudserien','gasmoln','supernova','stjärnstoft','tryck'] },
              { num: '5.E', title: 'Enhetskoll', description: 'Quiz på kapitlets enheter — ljusår, astronomisk enhet, parsec och bågsekunder.', href: 'fysik-enhetskoll.html#fy2-5', icon: '✓', keywords: ['enhetskoll','enheter','storheter','beteckningar','ljusår','parsec','astronomi','quiz'] },
              { num: '5.S', title: 'Sammanfattning', description: 'Universums struktur, avstånd och stjärnors liv — komprimerat inför provet, med repetitionsspel.', href: 'fysik-repetition.html#fy2-5', icon: '∑', keywords: ['sammanfattning','repetition','prov','provkoll','formler','astronomi','universum','stjärnor','svarta hål'] },
            ],
          },
        },
      },
    },
  },
  'Matematik': {
    label: 'Matematik',
    courses: {
      // Matematik nivå 1c byggs ut avsnitt för avsnitt från genomgångarna i
      // Genomgångar/Matematik nivå 1c/ — se .claude/matematik-plan.md för
      // plan, kapitelmappning och status. Avsnitt läggs in här FÖRST när
      // teori + övningar + exit ticket är klara (annars faller
      // verify-exittickets.js och eleven möter tomma avsnitt).
      // Inga simuleringar för matte — href: null, icon: null.
      'Matematik nivå 1c': {
        label: 'Matematik nivå 1c',
        intro: {
          tagline: 'Gymnasiets första matematiknivå för naturvetare och tekniker.',
          paragraphs: [
            'Matematik nivå 1c lägger grunden för all matematik på gymnasiet. Vi börjar med aritmetiken — talmängder, bråk, potenser och prioriteringsregler — och bygger vidare mot algebra och ekvationslösning, procentuella förändringar och privatekonomi, räta linjer och funktioner, statistik och sannolikhetslära samt trigonometri med vektorer.',
            'Fokus ligger på att förstå varför metoderna fungerar — inte bara på att räkna rätt. Varje avsnitt har en teorigenomgång med exempel, övningsuppgifter i tre nivåer och en snabbkoll som visar att du hängt med.',
          ],
          bullets: [
            'Du lär dig: taluppfattning, algebra, funktioner och trigonometri',
            'Du tränar på: ekvationslösning, procenträkning och problemlösning',
            'Du möter: statistik, sannolikhetslära och vektorer',
          ],
        },
        chapters: {
          'Aritmetik': {
            number: 1,
            intro: 'Om tal och räkning — grunden som resten av nivån vilar på. Vi går igenom talmängderna och räknereglerna för negativa tal, bråkräkningens fyra räknesätt, tal i decimalform, potenser med olika slags exponenter, prefix och prioriteringsregler.',
            sections: [
              { num: '1.1', title: 'Talmängder och negativa tal', description: 'Naturliga tal, heltal, rationella och reella tal — och räknereglerna för negativa tal.', href: null, icon: null, keywords: ['aritmetik','talmängder','naturliga tal','heltal','rationella tal','reella tal','irrationella tal','negativa tal','tallinje','olikhetstecken','teckenregler'] },
              { num: '1.2', title: 'Bråk', description: 'Täljare och nämnare, förlängning och förkortning — och hur man jämför bråk.', href: null, icon: null, keywords: ['aritmetik','bråk','täljare','nämnare','förlänga','förkorta','förlängning','förkortning','jämföra bråk','andel'] },
              { num: '1.3', title: 'Addition och subtraktion av bråk', description: 'Gemensam nämnare, minsta gemensamma nämnaren och växling mellan bråkform och blandad form.', href: null, icon: null, keywords: ['aritmetik','bråk','addition','subtraktion','gemensam nämnare','minsta gemensamma nämnaren','mgn','blandad form','bråkform'] },
              { num: '1.4', title: 'Multiplikation och division av bråk', description: 'Multiplicera täljare och nämnare, invertera vid division — och bråkdel av något.', href: null, icon: null, keywords: ['aritmetik','bråk','multiplikation','division','invertera','faktorisera','bråkdel','andel av'] },
              { num: '1.5', title: 'Tal i decimalform', description: 'Positionssystemet, avrundning och värdesiffror — och hur noggrant ett svar ska anges.', href: null, icon: null, keywords: ['aritmetik','decimalform','positionssystem','decimala talsystemet','avrundning','närmevärde','avrundningssiffra','värdesiffror','gällande siffror','decimaler'] },
              { num: '1.6', title: 'Potenser med positiva heltalsexponenter', description: 'Bas, exponent och potenslagarna — multiplicera, dividera och upphöja potenser.', href: null, icon: null, keywords: ['aritmetik','potenser','potens','bas','exponent','potenslagarna','potensform','faktorform','kvadrat','kubik','upphöjt'] },
              { num: '1.7', title: 'Negativa exponenter och exponenten noll', description: 'Varför a⁰ = 1 och vad negativa exponenter betyder — med bevis för bråkets invers.', href: null, icon: null, keywords: ['aritmetik','potenser','negativ exponent','negativa exponenter','exponenten noll','invers','invertera bråk'] },
              { num: '1.8', title: 'Rationella exponenter', description: 'Bråk i exponenten — a^(1/n) är n:te roten ur a.', href: null, icon: null, keywords: ['aritmetik','potenser','rationell exponent','rationella exponenter','rot','kvadratrot','kubikrot','tredjeroten','n:te roten'] },
              { num: '1.9', title: 'Grundpotensform och prefix', description: 'Skriv stora och små tal med tiopotenser — och byt ut tiopotensen mot ett prefix.', href: null, icon: null, keywords: ['aritmetik','grundpotensform','tiopotens','tiopotenser','prefix','kilo','mega','giga','tera','milli','mikro','nano','piko'] },
              { num: '1.10', title: 'Prioriteringsregler', description: 'I vilken ordning räkneoperationer utförs — parenteser, potenser, multiplikation och addition.', href: null, icon: null, keywords: ['aritmetik','prioriteringsregler','räkneordning','parenteser','potenser','mattedjävulen','term','summa','differens','faktor','produkt','täljare','nämnare','kvot'] },
              { num: '1.11', title: 'Hur du slår på din räknare', description: 'Testberäkningar för räknaren — rötter, potenser, parenteser i bråk och E-notation.', href: null, icon: null, keywords: ['aritmetik','räknare','miniräknare','grafräknare','e-notation','tiopotens','parenteser','rot','bråk'] },
              { num: '1.S', title: 'Sammanfattning', description: 'Talmängder, bråkräkning, potenslagar och prefix — kapitlets begrepp, formler och metoder komprimerat inför provet.', href: null, icon: null, keywords: ['sammanfattning','repetition','prov','provkoll','formler','aritmetik','bråk','potenser','potenslagarna','prefix','grundpotensform'] },
              { num: '1.A', title: 'Avancerade exempel', description: 'Fyra lösta exempel på nivån Avancerad inför provet: potenser med olika baser, antalet siffror i ett stort tal och smarta bråkberäkningar, med pennlösningar.', href: null, icon: null, keywords: ['avancerad','avancerade exempel','exempel','prov','provkoll','repetition','potenser','potenslagarna','rationella exponenter','grundpotensform','bråk','jämföra bråk','a-nivå'] },
            ],
          },
          'Algebra och ekvationer': {
            number: 2,
            intro: 'Bokstäverna gör entré — uttryck med variabler, förenkling, parenteser och faktorisering. Sedan lär vi oss lösa ekvationer: från balansmetodens grunder till ekvationer med nämnare, andragradsekvationer, potensekvationer, olikheter och formler.',
            sections: [
              { num: '2.1', title: 'Teckna och tolka uttryck', description: 'Variabel, koefficient och konstantterm — att skriva och läsa algebraiska uttryck.', href: null, icon: null, keywords: ['algebra','uttryck','variabel','koefficient','variabelterm','konstantterm','teckna uttryck','tolka uttryck','uttryckets värde'] },
              { num: '2.2', title: 'Förenkla uttryck', description: 'Lägg ihop likadana termer och ta bort parenteser — med teckenbyte vid minus.', href: null, icon: null, keywords: ['algebra','förenkla','uttryck','likadana termer','parentes','parentesuttryck','teckenbyte','omkrets'] },
              { num: '2.3', title: 'Multiplicera med parenteser', description: 'Distributiva lagen och parentesmultiplikation — utveckla och förenkla uttryck.', href: null, icon: null, keywords: ['algebra','distributiva lagen','multiplicera in','utveckla','parenteser','parentesmultiplikation'] },
              { num: '2.4', title: 'Faktorisera uttryck', description: 'Bryt ut den största gemensamma faktorn — distributiva lagen baklänges.', href: null, icon: null, keywords: ['algebra','faktorisera','faktorisering','bryta ut','gemensam faktor','produkt'] },
              { num: '2.5', title: 'Ekvationslösningens grunder', description: 'Balansmetoden — samma operation på båda led tills variabeln står ensam.', href: null, icon: null, keywords: ['algebra','ekvation','ekvationslösning','balansmetoden','lösa ut','vänsterled','högerled','kontroll','prövning'] },
              { num: '2.6', title: 'Variabler i båda led', description: 'Samla variablerna på ena sidan och lös ekvationen som vanligt. Och ekvationer som saknar lösning eller har oändligt många lösningar.', href: null, icon: null, keywords: ['algebra','ekvation','variabler i båda led','saknar lösning','oändligt många lösningar','motsägelse','koefficient'] },
              { num: '2.7', title: 'Ekvationer med nämnare', description: 'Bli av med nämnarna — korsvis multiplikation, MGN-metoden och förbjudna värden.', href: null, icon: null, keywords: ['algebra','ekvation','nämnare','korsvis multiplikation','mgn','minsta gemensamma nämnaren','ej definierad','division med noll'] },
              { num: '2.8', title: 'Problemlösning med ekvationer', description: 'Översätt, lös och tolka — från textproblem till ekvation och rimligt svar.', href: null, icon: null, keywords: ['algebra','problemlösning','ekvation','översätta','teckna ekvation','tolka','rimlighet'] },
              { num: '2.9', title: 'Enkla andra- och tredjegradsekvationer', description: 'x² = a har två lösningar, x³ = a har en — och roten ur negativa tal saknar reella lösningar.', href: null, icon: null, keywords: ['algebra','andragradsekvation','tredjegradsekvation','grad','kvadratrot','tredjeroten','plus minus','reella lösningar'] },
              { num: '2.10', title: 'Potensekvationer', description: 'Lös xⁿ = a med potenslagar eller rötter — och avgör antalet lösningar med jämn/udda exponent.', href: null, icon: null, keywords: ['algebra','potensekvation','potensekvationer','rot','n:te roten','jämn exponent','udda exponent','antal lösningar'] },
              { num: '2.11', title: 'Olikheter', description: 'Lös olikheter som ekvationer — men vänd tecknet vid multiplikation med negativa tal.', href: null, icon: null, keywords: ['algebra','olikhet','olikheter','olikhetstecken','större än','mindre än','intervall','vända tecknet'] },
              { num: '2.12', title: 'Använda formler', description: 'Sätt in värden, lös ut storheter — och håll koll på enheterna.', href: null, icon: null, keywords: ['algebra','formel','formler','storhet','lösa ut','insättning','enheter','hastighet'] },
              { num: '2.13', title: 'Mönster och formler', description: 'Talföljder och slutna formler — hitta mönstret och beräkna element nummer 1 000 direkt.', href: null, icon: null, keywords: ['algebra','talföljd','mönster','element','sluten formel','ordningsnummer','prickmönster'] },
              { num: '2.S', title: 'Sammanfattning', description: 'Uttryck, ekvationslösning, olikheter och formler — kapitlets begrepp och metoder komprimerat inför provet.', href: null, icon: null, keywords: ['sammanfattning','repetition','prov','provkoll','formler','algebra','ekvationer','ekvation','olikheter','faktorisera','balansmetoden'] },
              { num: '2.A', title: 'Avancerade exempel', description: 'Fyra lösta exempel på nivån Avancerad inför provet: ett algebraiskt bevis, ett uttryck ur ett annat, en konstant i en olikhet och en formel ur ett mönster, med pennlösningar.', href: null, icon: null, keywords: ['avancerad','avancerade exempel','exempel','prov','provkoll','repetition','bevis','jämna tal','delbarhet','olikheter','konstant','mönster','formel','a-nivå'] },
            ],
          },
          'Procentuella förändringar': {
            number: 3,
            intro: 'Procent i praktiken — från promille och ppm till förändringsfaktorer som gör upprepade höjningar och sänkningar till en enda multiplikation. Kapitlet avslutas med privatekonomi: sparande, lån och ränta.',
            sections: [
              { num: '3.1', title: 'Procent, promille och ppm', description: 'Hundradelar, tusendelar och miljondelar — andel, del och det hela med procenttriangeln.', href: null, icon: null, keywords: ['procent','promille','ppm','andel','delen','hela','procenttriangeln','koncentration'] },
              { num: '3.2', title: 'Förändringsfaktor', description: 'Nya värdet med en enda multiplikation — och procentuella jämförelser åt båda hållen.', href: null, icon: null, keywords: ['procent','förändringsfaktor','nya värdet','gamla värdet','prisökning','prissänkning','jämförelse','rabatt'] },
              { num: '3.3', title: 'Upprepade procentuella förändringar', description: 'Multiplicera förändringsfaktorerna — och varför +15 % följt av −15 % inte ger 0 %.', href: null, icon: null, keywords: ['procent','upprepade förändringar','total förändringsfaktor','ränta på ränta','sparkonto','exponentiell'] },
              { num: '3.4', title: 'Sparande och ränteberäkningar', description: 'Ränta, behållning och kalkylblad — låsta cellreferenser och årligt sparande.', href: null, icon: null, keywords: ['procent','ränta','årsränta','sparande','sparkonto','behållning','kalkylblad','kalkylark','excel','cell','fyllnadshandtag'] },
              { num: '3.5', title: 'Lån och ränteberäkningar', description: 'Amortering, ränta och total lånekostnad — rak amortering månad för månad i kalkylblad.', href: null, icon: null, keywords: ['procent','lån','ränta','räntesats','amortera','amortering','rak amortering','skuld','inbetalning','lånekostnad','privatekonomi'] },
              { num: '3.S', title: 'Sammanfattning', description: 'Procent, förändringsfaktor och ränteberäkningar — kapitlets begrepp, formler och metoder komprimerat inför provet.', href: null, icon: null, keywords: ['sammanfattning','repetition','prov','provkoll','formler','procent','förändringsfaktor','ränta','lån','sparande'] },
              { num: '3.A', title: 'Avancerade exempel', description: 'Tre lösta exempel på nivån Avancerad inför provet: upprepade förändringar och lån, med pennlösningar.', href: null, icon: null, keywords: ['avancerad','avancerade exempel','exempel','prov','provkoll','repetition','procent','förändringsfaktor','upprepade förändringar','ränta','lån','amortering','a-nivå'] },
            ],
          },
          'Räta linjer och funktioner': {
            number: 4,
            intro: 'Koordinatsystemet blir hemmaplan — linjära modeller, proportionalitet och räta linjens ekvation y = kx + m. Vi går från ekvation till graf och tillbaka, möter funktionsbegreppet med definitions- och värdemängd, och avslutar med exponential- och potensfunktioner.',
            sections: [
              { num: '4.1', title: 'Koordinatsystem och linjära modeller', description: 'x-axel, y-axel, origo och kvadranter — och linjära modeller som formel, tabell och graf.', href: null, icon: null, keywords: ['räta linjer','koordinatsystem','koordinater','origo','kvadrant','kvadranter','linjär modell','värdetabell','graf'] },
              { num: '4.2', title: 'Proportionalitet', description: 'y = kx — rät linje genom origo med konstant förhållande mellan variablerna.', href: null, icon: null, keywords: ['räta linjer','proportionalitet','proportionell','proportionalitetskonstant','origo','kilopris'] },
              { num: '4.3', title: 'Från ekvation till graf', description: 'Värdetabell, inprickade punkter och en rät linje — rita grafen för hand.', href: null, icon: null, keywords: ['räta linjer','graf','rita graf','värdetabell','ekvation','koordinater','geogebra'] },
              { num: '4.4', title: 'Från graf till ekvation', description: 'k är lutningen och m är skärningen med *y*-axeln — trappstegsmetoden ger k = Δy/Δx.', href: null, icon: null, keywords: ['räta linjer','räta linjens ekvation','k-värde','m-värde','lutning','riktningskoefficient','y-intercept','trappstegsmetoden','delta'] },
              { num: '4.5', title: 'Räta linjens ekvation', description: 'Tvåpunktsformeln k = (y₂ − y₁)/(x₂ − x₁) — och m ur en känd punkt.', href: null, icon: null, keywords: ['räta linjer','räta linjens ekvation','rle','riktningskoefficient','tvåpunktsformeln','k-värde','m-värde'] },
              { num: '4.6', title: 'Parallella och vertikala linjer samt räta linjens ekvation i allmän form', description: 'Samma *k*-värde ger parallella linjer, x = a beskriver lodräta — och ax + by + c = 0 klarar alla.', href: null, icon: null, keywords: ['räta linjer','parallella linjer','vertikal linje','lodrät linje','allmän form','k-form'] },
              { num: '4.7', title: 'Vinkelräta linjer', fordjupning: true, description: 'Två linjer som skär varandra i rät vinkel har k-värden vars produkt är −1. Vrid lutningstrappan ett kvarts varv och se varför, och bestäm ekvationen för en vinkelrät linje genom en given punkt.', href: null, icon: null, keywords: ['räta linjer','vinkelrät','vinkelräta linjer','rät vinkel','90 grader','normal','lutning','k-värde','riktningskoefficient','produkten minus ett','negativ invers','fördjupning'] },
              { num: '4.8', title: 'Funktion och funktionsvärde', description: 'Varje x ger exakt ett y — funktionsmaskinen, f(x)-skrivsättet och avläsning ur grafer.', href: null, icon: null, keywords: ['funktioner','funktion','funktionsvärde','f(x)','beroende variabel','oberoende variabel','linjär funktion','funktionsmaskin'] },
              { num: '4.9', title: 'Ekvationslösning med grafritande hjälpmedel', description: 'Rita y = VL och y = HL i GeoGebra — skärningspunktens *x*-koordinat är lösningen.', href: null, icon: null, keywords: ['funktioner','grafisk lösning','geogebra','skärningspunkt','ekvationslösning','olikhet','grafritande'] },
              { num: '4.10', title: 'Definitionsmängd och värdemängd', description: 'Tillåtna *x*- och *y*-värden — med ifyllda och tomma ringar i grafens ändpunkter.', href: null, icon: null, keywords: ['funktioner','definitionsmängd','värdemängd','intervall','ifylld ring','tom ring','ändpunkt'] },
              { num: '4.11', title: 'Exponentialfunktioner', description: 'y = C·aˣ — variabeln i exponenten, med tillväxt när a > 1 och avtagande när a < 1.', href: null, icon: null, keywords: ['funktioner','exponentialfunktion','exponentialfunktioner','exponentiell','tillväxt','avtagande','förändringsfaktor','ränta på ränta','sönderfall'] },
              { num: '4.12', title: 'Potensfunktioner', description: 'f(x) = C·xᵃ — variabeln i basen, från parabler och hyperblar till rotkurvor.', href: null, icon: null, keywords: ['funktioner','potensfunktion','potensfunktioner','parabel','hyperbel','rotfunktion','funktion i funktion','sammansatt funktion'] },
              { num: '4.S', title: 'Sammanfattning', description: 'Räta linjens ekvation, funktionsbegreppet och exponentialfunktioner — kapitlets begrepp, formler och metoder komprimerat inför provet.', href: null, icon: null, keywords: ['sammanfattning','repetition','prov','provkoll','formler','räta linjer','funktioner','k-värde','m-värde','exponentialfunktion','potensfunktion'] },
              { num: '4.A', title: 'Avancerade exempel', description: 'Fem lösta exempel på nivån Avancerad inför provet: räta linjer, funktioner, exponentiell minskning och jämförelse av stora potenser, med pennlösningar.', href: null, icon: null, keywords: ['avancerad','avancerade exempel','exempel','prov','provkoll','repetition','räta linjer','funktion','exponentialfunktion','potenser','jämföra potenser','a-nivå'] },
            ],
          },
          'Statistik och sannolikhetslära': {
            number: 5,
            intro: 'Att dra slutsatser av data — undersökningar, urval och felkällor, felmarginaler och skillnaden mellan korrelation och kausalitet. Sedan sannolikhetslärans grunder: den klassiska definitionen, experiment, produktregeln, träddiagram och komplementhändelser.',
            sections: [
              { num: '5.1', title: 'Statistiska undersökningar, urval och felkällor', description: 'Population, stickprov och urvalsmetoder — och felkällorna urvalsfel, mätfel och bortfall.', href: null, icon: null, keywords: ['statistik','undersökning','population','stickprov','urval','totalundersökning','slumpmässigt urval','systematiskt urval','stratifierat urval','felkällor','urvalsfel','mätfel','ledande frågor','bortfall'] },
              { num: '5.2', title: 'Felmarginal och signifikans', description: 'Hur osäkert är resultatet? Felmarginal, konfidensintervall och statistiskt säkerställda förändringar.', href: null, icon: null, keywords: ['statistik','felmarginal','konfidensintervall','signifikans','statistiskt säkerställd','osäkerhet','opinionsmätning'] },
              { num: '5.3', title: 'Korrelation och kausalitet', description: 'Spridningsdiagram, starka och svaga samband — och varför korrelation inte bevisar orsak.', href: null, icon: null, keywords: ['statistik','korrelation','kausalitet','spridningsdiagram','samband','orsakssamband','skensamband','tredje variabel'] },
              { num: '5.4', title: 'Den klassiska sannolikhetsdefinitionen', description: 'Gynnsamma utfall genom möjliga — sannolikheter från tärningar, mynt och kortlekar.', href: null, icon: null, keywords: ['sannolikhet','sannolikhetslära','klassiska sannolikhetsdefinitionen','utfall','utfallsrum','gynnsamma utfall','likformig','tärning','mynt','kortlek'] },
              { num: '5.5', title: 'Experimentella sannolikheter', description: 'När utfallen inte är lika sannolika — relativ frekvens ur upprepade försök.', href: null, icon: null, keywords: ['sannolikhet','experimentell sannolikhet','relativ frekvens','försök','statistik','straffar'] },
              { num: '5.6', title: 'Produktregeln', description: 'Multiplicera sannolikheterna — oberoende och beroende händelser, med och utan återläggning.', href: null, icon: null, keywords: ['sannolikhet','produktregeln','oberoende händelser','beroende händelser','återläggning','utan återläggning','yatzy'] },
              { num: '5.7', title: 'Träddiagram', description: 'Multiplicera längs grenarna och addera de gynnsamma — flerstegsförsök med olika sannolikheter.', href: null, icon: null, keywords: ['sannolikhet','träddiagram','grenar','flerstegsförsök','kombination','strumpor'] },
              { num: '5.8', title: 'Komplementhändelse', description: 'P(händelse) = 1 − P(motsatsen) — nyckeln till "minst en"-uppgifter och födelsedagsparadoxen.', href: null, icon: null, keywords: ['sannolikhet','komplementhändelse','komplement','motsatshändelse','minst en','födelsedagsparadoxen'] },
              { num: '5.S', title: 'Sammanfattning', description: 'Undersökningar, felkällor och sannolikhetslärans regler — kapitlets begrepp, formler och metoder komprimerat inför provet.', href: null, icon: null, keywords: ['sammanfattning','repetition','prov','provkoll','formler','statistik','sannolikhet','träddiagram','produktregeln','komplementhändelse'] },
            ],
          },
          'Trigonometri': {
            number: 6,
            intro: 'Trianglarnas matematik — tangens, sinus och cosinus kopplar vinklar till sidor i rätvinkliga trianglar, och de inversa funktionerna räknar baklänges. Kapitlet avslutas med vektorer: storhet med riktning, räkneoperationer och koordinatform.',
            sections: [
              { num: '6.1', title: 'Tangens för en vinkel', description: 'Hypotenusa, kateter och tan v = motstående/närliggande — bestäm okända sidor.', href: null, icon: null, keywords: ['trigonometri','tangens','tan','rätvinklig triangel','hypotenusa','katet','motstående','närliggande','vinkel'] },
              { num: '6.2', title: 'Sinus och cosinus', description: 'sin v och cos v kopplar katetrarna till hypotenusan — och ger triangelns area via höjden.', href: null, icon: null, keywords: ['trigonometri','sinus','cosinus','sin','cos','hypotenusa','katet','triangelarea','area'] },
              { num: '6.3', title: 'Bestämma vinklar med inversa funktioner', description: 'tan⁻¹, sin⁻¹ och cos⁻¹ — från sidförhållande till vinkel.', href: null, icon: null, keywords: ['trigonometri','invers','inversa funktioner','arctan','arcsin','arccos','vinkel','bestämma vinkel'] },
              { num: '6.4', title: 'Bestämma sträckor och vinklar i koordinatsystem', description: 'Bilda en rätvinklig triangel mellan punkterna — Pythagoras ger sträckan, tangens ger vinkeln.', href: null, icon: null, keywords: ['trigonometri','pythagoras sats','koordinatsystem','sträcka','avstånd','vinkel','hypotenusa'] },
              { num: '6.5', title: 'Vektorer och skalärer', description: 'Storlek och riktning — pilar, parallellförflyttning, motsatta vektorer och vektorns längd.', href: null, icon: null, keywords: ['vektorer','vektor','skalär','storhet','riktning','parallella vektorer','motsatta vektorer','absolutbelopp','längd'] },
              { num: '6.6', title: 'Räkneoperationer med vektorer', description: 'Multiplicera med skalär och addera med polygonmetoden — resultanten från start till slut.', href: null, icon: null, keywords: ['vektorer','vektoraddition','resultant','polygonmetoden','skalär','multiplikation'] },
              { num: '6.7', title: 'Subtraktion av vektorer', description: 'u − v = u + (−v) — addera den motsatta vektorn med polygonmetoden.', href: null, icon: null, keywords: ['vektorer','vektorsubtraktion','subtraktion','motsatt vektor','resultant'] },
              { num: '6.8', title: 'Längden av en vektor i koordinatform', description: 'Koordinaterna är katetrar — Pythagoras sats ger längden av vektorn (a, b).', href: null, icon: null, keywords: ['vektorer','koordinatform','vektorlängd','längd','belopp','absolutbelopp','pythagoras sats','komponenter'] },
              { num: '6.S', title: 'Sammanfattning', description: 'Tangens, sinus, cosinus och vektorer — kapitlets begrepp, formler och metoder komprimerat inför provet.', href: null, icon: null, keywords: ['sammanfattning','repetition','prov','provkoll','formler','trigonometri','vektorer','sinus','cosinus','tangens','pythagoras sats'] },
            ],
          },
        },
      },
      // Matematik nivå 1b HÄRLEDS programmatiskt ur nivå 1c — se byggaren
      // längst ned i filen (sök på MA1B_SPEC). Platshållaren här styr bara
      // ORDNINGEN bland kurserna (1c, 1b, 2c …). Redigera ALDRIG 1b-avsnitt
      // för hand: delade avsnitt ändras i 1c och följer med automatiskt.
      'Matematik nivå 1b': {},
      // Matematik nivå 2c byggs ut avsnitt för avsnitt från genomgångarna i
      // Genomgångar/Matematik nivå 2c/ — se .claude/matematik-2c-plan.md för
      // plan, kapitelmappning och status. Avsnitt läggs in här FÖRST när
      // teori + övningar + exit ticket är klara. Inga simuleringar för
      // matte — href: null, icon: null.
      'Matematik nivå 2c': {
        label: 'Matematik nivå 2c',
        intro: {
          tagline: 'Nästa nivå — algebra, geometri och logaritmer på djupet.',
          paragraphs: [
            'Matematik nivå 2c bygger vidare på nivå 1c. Vi lär oss lösa linjära ekvationssystem med grafiska och algebraiska metoder, knäcker andragradsekvationer med nollproduktmetoden och *pq*-formeln, och undersöker andragradsfunktionernas parabler. Geometrikapitlet tränar det matematiska hantverket — satser, bevis, likformighet och kongruens — innan logaritmerna gör det möjligt att lösa ekvationer med x i exponenten. Nivån avslutas med statistik: spridningsmått, standardavvikelse, normalfördelning och regression.',
            'Fokus ligger på att förstå varför metoderna fungerar — inte bara på att räkna rätt. Varje avsnitt har en teorigenomgång med exempel, övningsuppgifter i tre nivåer och en snabbkoll som visar att du hängt med.',
          ],
          bullets: [
            'Du lär dig: ekvationssystem, andragradsekvationer och logaritmer',
            'Du tränar på: algebraiska metoder, geometriska bevis och problemlösning',
            'Du möter: andragradsfunktioner, normalfördelning och regression',
          ],
        },
        chapters: {
          'Linjära ekvationssystem': {
            number: 1,
            intro: 'Två ekvationer, två obekanta — och kravet att lösningen ska passa båda samtidigt. Vi löser systemen grafiskt som skärningspunkten mellan två linjer, och algebraiskt med substitutionsmetoden och additionsmetoden, innan vi använder dem för problemlösning.',
            sections: [
              { num: '1.1', title: 'Grafisk lösning av linjära ekvationssystem', description: 'Skärningspunktens koordinater är lösningen — och antalet lösningar avgörs av linjernas *k*- och *m*-värden.', href: null, icon: null, keywords: ['ekvationssystem','linjära ekvationssystem','grafisk lösning','skärningspunkt','krullparentes','antal lösningar','parallella linjer','geogebra'] },
              { num: '1.2', title: 'Substitutionsmetoden', description: 'Lös ut en variabel och byt ut den i den andra ekvationen — algebraisk lösning utan graf.', href: null, icon: null, keywords: ['ekvationssystem','substitutionsmetoden','substitution','algebraisk lösning','lösa ut variabel','byta ut'] },
              { num: '1.3', title: 'Additionsmetoden', description: 'Addera ekvationerna ledvis så att en variabel elimineras — multiplicera först vid behov.', href: null, icon: null, keywords: ['ekvationssystem','additionsmetoden','eliminera','ledvis addition','eliminationsmetoden','multiplicera ekvation'] },
              { num: '1.4', title: 'Problemlösning med ekvationssystem', description: 'Definiera variabler, ställ upp systemet och tolka svaret — från textproblem till lösning.', href: null, icon: null, keywords: ['ekvationssystem','problemlösning','teckna ekvationssystem','definiera variabler','textuppgift','tolka svar'] },
              { num: '1.S', title: 'Sammanfattning', description: 'Grafisk lösning, substitution och addition — kapitlets begrepp och metoder komprimerat inför provet.', href: null, icon: null, keywords: ['sammanfattning','repetition','prov','provkoll','formler','ekvationssystem','substitutionsmetoden','additionsmetoden','skärningspunkt'] },
            ],
          },
          'Algebra och andragradsekvationer': {
            number: 2,
            intro: 'Kvadrerings- och konjugatreglerna snabbar upp algebran — framlänges för att utveckla, baklänges för att faktorisera. Sedan knäcker vi andragradsekvationerna: nollproduktmetoden, *pq*-formeln och *abc*-formeln, diskriminantens besked om antalet lösningar, problemlösning och rotekvationer med falska rötter.',
            sections: [
              { num: '2.1', title: 'Kvadreringsreglerna och konjugatregeln', description: '(a ± b)² = a² ± 2ab + b² och (a + b)(a − b) = a² − b² — utveckla parentesuttryck i ett steg.', href: null, icon: null, keywords: ['algebra','kvadreringsreglerna','kvadreringsregeln','konjugatregeln','konjugat','utveckla','dubbla produkten','parentes'] },
              { num: '2.2', title: 'Faktorisering av uttryck', description: 'Bryt ut största faktorn och använd kvadrerings- eller konjugatregeln baklänges — och förkorta rationella uttryck.', href: null, icon: null, keywords: ['algebra','faktorisera','faktorisering','bryta ut','konjugatregeln baklänges','kvadreringsregel baklänges','rationella uttryck','förkorta'] },
              { num: '2.3', title: 'Nollproduktmetoden', description: 'En produkt är noll bara om någon faktor är noll — lös andragradsekvationer utan konstantterm.', href: null, icon: null, keywords: ['algebra','nollproduktmetoden','nollprodukt','andragradsekvation','faktorisera','rot','rötter','bryta ut'] },
              { num: '2.4', title: '*pq*-formeln', description: 'x² + px + q = 0 löses med halva koefficienten och roten ur diskriminanten — med härledning via kvadratkomplettering.', href: null, icon: null, keywords: ['algebra','pq-formeln','andragradsekvation','fullständig andragradsekvation','kvadratkomplettering','rot','rötter'] },
              { num: '2.5', title: '*abc*-formeln', description: 'ax² + bx + c = 0 löses direkt — utan att dividera bort koefficienten framför x².', href: null, icon: null, keywords: ['algebra','abc-formeln','andragradsekvation','koefficient','lösningsformel'] },
              { num: '2.6', title: 'Antal lösningar till en andragradsekvation', description: 'Diskriminantens tecken avgör: positiv ger två, noll ger en och negativ ger inga lösningar.', href: null, icon: null, keywords: ['algebra','diskriminant','diskriminanten','antal lösningar','dubbelrot','andragradsekvation'] },
              { num: '2.7', title: 'Problemlösning med andragradsekvationer', description: 'Tolka, ställ upp, lös och tolka svaret — och sortera bort orimliga rötter.', href: null, icon: null, keywords: ['algebra','problemlösning','andragradsekvation','textuppgift','geometriproblem','area','omkrets','tolka svar'] },
              { num: '2.8', title: 'Rotekvationer', description: 'Kvadrera båda led och kontrollera lösningarna — falska rötter kan uppstå.', href: null, icon: null, keywords: ['algebra','rotekvation','rotekvationer','kvadrera','falsk rot','falska rötter','variabelsubstitution','rottecken'] },
              { num: '2.S', title: 'Sammanfattning', description: 'Kvadrerings- och konjugatreglerna, *pq*-formeln och rotekvationer — kapitlets begrepp, formler och metoder komprimerat inför provet.', href: null, icon: null, keywords: ['sammanfattning','repetition','prov','provkoll','formler','algebra','andragradsekvation','pq-formeln','konjugatregeln','kvadreringsreglerna','diskriminant'] },
            ],
          },
          'Andragradsfunktioner': {
            number: 3,
            intro: 'Parabelns värld — extrempunkter, symmetrilinjer och nollställen, först grafiskt och sedan algebraiskt. Vi bestämmer funktioner ur grafer med faktorform och tre punkter, löser ekvationer och olikheter med grafritande hjälpmedel och avslutar med problemlösning: raketbanor och maximala areor.',
            sections: [
              { num: '3.1', title: 'Grafen till en andragradsfunktion', description: 'Parabel, extrempunkt, symmetrilinje och nollställen — och en interaktiv graf att dra i.', href: null, icon: null, keywords: ['andragradsfunktion','andragradsfunktioner','parabel','extrempunkt','maximipunkt','minimipunkt','symmetrilinje','nollställe','nollställen','värdetabell','karaktär'] },
              { num: '3.2', title: 'Andragradsekvationer och andragradsfunktioner', description: 'Nollställen, symmetrilinje och extrempunkt algebraiskt — med *pq*-formeln som verktyg.', href: null, icon: null, keywords: ['andragradsfunktion','nollställen algebraiskt','symmetrilinje','extrempunkt','medelvärde av nollställen','pq-formeln','största värde','minsta värde'] },
              { num: '3.3', title: 'Andragradsfunktioner och modellering', description: 'Bestäm funktionen ur grafen — faktorform med nollställen eller ekvationssystem med tre punkter.', href: null, icon: null, keywords: ['andragradsfunktion','modellering','faktorform','utvecklad form','bestämma funktion','nollställen','tre punkter','kastparabel','fontän'] },
              { num: '3.4', title: 'Andragradsekvationer och olikheter med grafritande hjälpmedel', description: 'Skärningarnas *x*-koordinater ger lösningarna — och över/under avgör olikhetens intervall.', href: null, icon: null, keywords: ['andragradsekvation','olikhet','olikheter','grafisk lösning','geogebra','skärningspunkt','nollställen','intervall'] },
              { num: '3.5', title: 'Problemlösning med grafritande hjälpmedel', description: 'Raketbanor och maximala areor — extrempunkt, nollställen och skärningar i tillämpningar.', href: null, icon: null, keywords: ['problemlösning','grafritande hjälpmedel','geogebra','extrempunkt','maximering','största area','raket','kastbana'] },
              { num: '3.S', title: 'Sammanfattning', description: 'Parabelns extrempunkt, symmetrilinje och nollställen — kapitlets begrepp, formler och metoder komprimerat inför provet.', href: null, icon: null, keywords: ['sammanfattning','repetition','prov','provkoll','formler','andragradsfunktion','parabel','extrempunkt','symmetrilinje','nollställen'] },
            ],
          },
          'Geometri': {
            number: 4,
            intro: 'Det matematiska hantverket — vinklar vid transversaler, vinkelsummor, implikation och ekvivalens, satser och bevis. Pythagoras sats härleds och används i koordinatgeometrin, likformighet och kongruens ger verktyg för trianglar, och kapitlet avslutas i cirkelns geometri med randvinkelsatsen och kordasatsen.',
            sections: [
              { num: '4.1', title: 'Olika slags vinklar', description: 'Spetsig, rät, trubbig och rak — och transversalens likbelägna, vertikal-, alternat- och sidovinklar.', href: null, icon: null, keywords: ['geometri','vinklar','spetsig vinkel','rät vinkel','trubbig vinkel','rak vinkel','transversal','likbelägna vinklar','vertikalvinklar','alternatvinklar','sidovinklar','bisektris'] },
              { num: '4.2', title: 'Vinklar i trianglar och månghörningar', description: 'Vinkelsumman är 180° i triangeln och 360° i fyrhörningen — och triangeluppdelning ger resten.', href: null, icon: null, keywords: ['geometri','triangel','månghörning','vinkelsumma','rätvinklig','likbent','liksidig','basvinklar','femhörning','fyrhörning'] },
              { num: '4.3', title: 'Implikation och ekvivalens', description: 'Pilarna ⟹ och ⟺ — när något medför något annat, och motexemplet som fäller en implikation.', href: null, icon: null, keywords: ['geometri','logik','implikation','ekvivalens','medför','motexempel','omvändning','logiska symboler'] },
              { num: '4.4', title: 'Satser och bevis', description: 'Axiom, definition och sats — och bevisteknik med jämna tal 2k, udda tal 2k + 1 och talföljder.', href: null, icon: null, keywords: ['geometri','bevis','sats','axiom','definition','vsb','vsv','jämna tal','udda tal','delbarhet','yttervinkelsatsen'] },
              { num: '4.5', title: 'Pythagoras sats', description: 'a² + b² = c² med areabevis — och omvändningen som avgör om triangeln är rätvinklig.', href: null, icon: null, keywords: ['geometri','pythagoras sats','hypotenusa','katet','kateter','rätvinklig triangel','areabevis'] },
              { num: '4.6', title: 'Koordinatgeometri', description: 'Avståndsformeln ur Pythagoras sats och mittpunktsformeln ur medelvärden.', href: null, icon: null, keywords: ['geometri','koordinatgeometri','avståndsformeln','mittpunktsformeln','avstånd','mittpunkt','koordinatsystem'] },
              { num: '4.7', title: 'Likformiga månghörningar', description: 'Samma form kräver lika vinklar OCH lika sidförhållanden — bestäm sidor med ekvation eller skalfaktor.', href: null, icon: null, keywords: ['geometri','likformighet','likformiga månghörningar','skalfaktor','sidförhållande','motsvarande sidor','parallellogram'] },
              { num: '4.8', title: 'Likformiga trianglar', description: 'För trianglar räcker ETT villkor — vinklar eller sidförhållanden. Skuggor mäter flaggstänger.', href: null, icon: null, keywords: ['geometri','likformiga trianglar','likformighet','topptriangel','skugga','flaggstång','sidförhållande'] },
              { num: '4.9', title: 'Triangelsatserna', description: 'Topptriangelsatsen, transversalsatsen och bisektrissatsen — med bevis och räkneexempel.', href: null, icon: null, keywords: ['geometri','triangelsatserna','topptriangelsatsen','transversalsatsen','bisektrissatsen','parallelltransversal','bisektris'] },
              { num: '4.10', title: 'Kongruens', description: 'Likformiga och lika stora — kongruensvillkoren SVS, SSS och VSV avgör med tre uppgifter.', href: null, icon: null, keywords: ['geometri','kongruens','kongruenta trianglar','svs','sss','vsv','kongruensvillkor'] },
              { num: '4.11', title: 'Randvinkelsatsen', description: 'Medelpunktsvinkeln är dubbla randvinkeln — med följdsatser, tangenter och likbenta radie-trianglar.', href: null, icon: null, keywords: ['geometri','cirkel','randvinkelsatsen','randvinkel','medelpunktsvinkel','cirkelbåge','tangent','halvcirkelbåge','följdsats'] },
              { num: '4.12', title: 'Kordasatsen och inskrivna fyrhörningar', description: 'Korsande kordors delsträckor: a · b = c · d — och motstående vinklar som summerar till 180°.', href: null, icon: null, keywords: ['geometri','cirkel','korda','kordasatsen','inskriven fyrhörning','motstående vinklar'] },
              { num: '4.S', title: 'Sammanfattning', description: 'Vinklar, Pythagoras sats, likformighet och cirkelns satser — kapitlets begrepp och satser komprimerat inför provet.', href: null, icon: null, keywords: ['sammanfattning','repetition','prov','provkoll','formler','geometri','pythagoras sats','likformighet','kongruens','randvinkelsatsen','kordasatsen'] },
            ],
          },
          'Logaritmer': {
            number: 5,
            intro: 'Nyckeln till x i exponenten — potensekvationer löses med rötter, men exponentialekvationer kräver tiologaritmer. Vi definierar lg, härleder logaritmlagarna och använder dem på tillämpningar med ränta och tillväxt, innan kapitlet öppnar för logaritmer med godtyckliga baser.',
            sections: [
              { num: '5.1', title: 'Exponential- och potensekvationer', description: 'Variabeln i basen löses med rötter — variabeln i exponenten kräver graf, så länge.', href: null, icon: null, keywords: ['logaritmer','potensekvation','exponentialekvation','förändringsfaktor','exponentiell förändring','grafisk lösning'] },
              { num: '5.2', title: 'Tiologaritmer', description: 'lg a är tians exponent — definitionen, mönstret för tiopotenser och sambandet a = 10^lg a.', href: null, icon: null, keywords: ['logaritmer','tiologaritm','lg','logaritm','tians exponent','definition','tiopotens'] },
              { num: '5.3', title: 'Exponentialekvationer och tiologaritmer', description: 'Skriv om till basen 10 och sätt exponenterna lika — och lös logaritmekvationer via potensform.', href: null, icon: null, keywords: ['logaritmer','exponentialekvation','logaritmekvation','potensform','logaritmform','basen 10'] },
              { num: '5.4', title: 'Logaritmlagarna', description: 'lg x + lg y = lg xy och två lagar till — med härledningar och den snabba vägen genom exponentialekvationer.', href: null, icon: null, keywords: ['logaritmer','logaritmlagarna','logaritmlagar','första logaritmlagen','andra logaritmlagen','tredje logaritmlagen','logaritmera'] },
              { num: '5.5', title: 'Tillämpningar av logaritmer', description: 'Ränta, tillväxt och värdeminskning — logaritmerna ger tiden i modellen y = C · aˣ.', href: null, icon: null, keywords: ['logaritmer','tillämpningar','ränta','sparkonto','exponentiell tillväxt','värdeminskning','fördubblingstid'] },
              { num: '5.6', title: 'Logaritmer med andra baser', description: 'aˣ = b har lösningen x = log_a b — samma logik som lg, med valfri bas.', href: null, icon: null, keywords: ['logaritmer','andra baser','generella logaritmer','log2','logaritm med bas','tvålogaritm'] },
              { num: '5.S', title: 'Sammanfattning', description: 'Tiologaritmer, logaritmlagarna och exponentialekvationer — kapitlets begrepp, formler och metoder komprimerat inför provet.', href: null, icon: null, keywords: ['sammanfattning','repetition','prov','provkoll','formler','logaritmer','logaritmlagarna','exponentialekvation','lg'] },
            ],
          },
          'Statistik': {
            number: 6,
            intro: 'Från lägesmått till prognoser — medelvärde, median och typvärde, spridningsmått med lådagram och percentiler, och standardavvikelsen som Geogebra räknar åt oss. Normalfördelningens klockkurva ger andelar i procent, och kapitlet avslutas med regressionsanalys: räta linjer och andra modeller anpassas efter data.',
            sections: [
              { num: '6.1', title: 'Lägesmått', description: 'Medelvärde, median och typvärde — och medelvärde ur klassindelat material med klassmitter.', href: null, icon: null, keywords: ['statistik','lägesmått','medelvärde','median','typvärde','frekvens','klasser','klassmitt','histogram'] },
              { num: '6.2', title: 'Spridningsmått, lådagram och percentiler', description: 'Variationsbredd, kvartiler och kvartilavstånd — lådagrammet visar spridningen i fyra fjärdedelar.', href: null, icon: null, keywords: ['statistik','spridningsmått','variationsbredd','lådagram','kvartil','kvartiler','kvartilavstånd','percentil','percentiler'] },
              { num: '6.3', title: 'Statistik med digitala verktyg', description: 'Envariabelanalys i Geogebra — statistiska mått, percentiler och lådagram ur kalkylbladet.', href: null, icon: null, keywords: ['statistik','digitala verktyg','geogebra','envariabelanalys','kalkylblad','frekvenstabell','percentil'] },
              { num: '6.4', title: 'Standardavvikelse', description: 'Genomsnittlig avvikelse från medelvärdet — σ vid totalundersökning och s vid stickprov.', href: null, icon: null, keywords: ['statistik','standardavvikelse','spridning','sigma','stickprov','totalundersökning','avvikelse'] },
              { num: '6.5', title: 'Normalfördelning', description: 'Klockkurvan med 34,1 – 13,6 – 2,3 % — och sannolikhetskalkylatorn för alla andra intervall.', href: null, icon: null, keywords: ['statistik','normalfördelning','normalfördelningskurva','klockkurva','standardavvikelse','sannolikhetskalkylator','andel'] },
              { num: '6.6', title: 'Linjär regression', description: 'Regressionslinjen och korrelationskoefficienten r — anpassa en linje och gör prognoser.', href: null, icon: null, keywords: ['statistik','linjär regression','regressionslinje','korrelation','korrelationskoefficient','spridningsdiagram','prognos'] },
              { num: '6.7', title: 'Olika regressionsmodeller', description: 'Linjär, exponentiell, potens eller polynom — kännetecken och r²-värden avgör bästa modellen.', href: null, icon: null, keywords: ['statistik','regressionsmodeller','regression','exponentiell modell','potensmodell','polynommodell','kurvanpassning','determinationskoefficient'] },
              { num: '6.S', title: 'Sammanfattning', description: 'Lägesmått, spridningsmått, normalfördelning och regression — kapitlets begrepp, formler och metoder komprimerat inför provet.', href: null, icon: null, keywords: ['sammanfattning','repetition','prov','provkoll','formler','statistik','standardavvikelse','normalfördelning','regression','lådagram'] },
            ],
          },
        },
      },
      // Matematik nivå 2b HÄRLEDS programmatiskt ur nivå 2c — se byggaren
      // längst ned i filen (sök på MA2B_SPEC). Platshållaren här styr bara
      // ORDNINGEN bland kurserna (… 2c, 2b, fortsättning …). Redigera ALDRIG
      // 2b-avsnitt för hand: delade avsnitt ändras i 2c och följer med
      // automatiskt.
      'Matematik nivå 2b': {},
      // Matematik fortsättning nivå 1c (Ma3c) byggs ut avsnitt för avsnitt
      // från den samlade genomgångs-PDF:en i Genomgångar/Matematik
      // fortsättning nivå 1c/ — se .claude/matematik-3c-plan.md för plan,
      // sidmappning och status. Avsnitt läggs in här FÖRST när teori +
      // övningar + exit ticket är klara. Inga simuleringar för matte —
      // href: null, icon: null.
      'Matematik fortsättning nivå 1c': {
        label: 'Matematik fortsättning nivå 1c',
        intro: {
          tagline: 'Matematikens tredje nivå — derivata, integraler och trigonometri.',
          paragraphs: [
            'Matematik fortsättning nivå 1c (Ma3c) tar dig vidare in i analysen. Vi börjar med att räkna med rationella uttryck och närma oss gränsvärden, innan derivatan introduceras som en kurvas lutning i en punkt — först grafiskt med sekanter och tangenter, sedan via definitionen och de deriveringsregler som gör räknandet snabbt. Med derivatan i handen undersöker vi funktioners grafer: växande och avtagande, extrempunkter, andraderivatan och extremvärdesproblem. Därefter vänder vi på steget och integrerar — primitiva funktioner, area under och mellan kurvor och integralkalkylens fundamentalsats. Nivån avslutas med trigonometri: enhetscirkeln, trigonometriska ekvationer och triangelsatserna.',
            'Fokus ligger på att förstå varför metoderna fungerar — inte bara på att räkna rätt. Varje avsnitt har en teorigenomgång med exempel, övningsuppgifter i tre nivåer och en snabbkoll som visar att du hängt med.',
          ],
          bullets: [
            'Du lär dig: derivator, integraler och trigonometri',
            'Du tränar på: deriveringsregler, kurvanalys och extremvärdesproblem',
            'Du möter: gränsvärden, primitiva funktioner och triangelsatserna',
          ],
        },
        chapters: {
          'Rationella uttryck och gränsvärden': {
            number: 1,
            intro: 'Kapitlet börjar med polynom: deras grad, värde och faktorer, och hur polynomekvationer löses. Rationella uttryck är sedan bråk med polynom i täljare och nämnare. Vi förkortar och förlänger dem som vanliga bråk — men först måste polynomen faktoriseras, nu med tre metoder inklusive nollställen. Sedan möter vi gränsvärden: vad ett uttryck närmar sig när variabeln går mot ett värde, och hur symbolhanterande hjälpmedel hjälper oss.',
            sections: [
              { num: '1.1', title: 'Polynom', description: 'Känn igen ett polynom och dess grad, beräkna värdet av ett polynom, multiplicera polynom och faktorisera genom att bryta ut och med kvadreringsreglerna eller konjugatregeln.', href: null, icon: null, keywords: ['polynom','grad','koefficient','konstantterm','värdet av ett polynom','multiplikation av polynom','utveckla','faktorisera','bryta ut','konjugatregeln','kvadreringsreglerna'] },
              { num: '1.2', title: 'Polynomekvationer', description: 'Lös polynomekvationer genom att dra roten ur, bryta ut x och byta variabel, och se hur polynomets faktorer hänger ihop med grafens nollställen.', href: null, icon: null, keywords: ['polynomekvation','polynomfunktion','tredjegradsekvation','fjärdegradsekvation','nollställen','faktorer','faktorsatsen','nollproduktmetoden','substitution','byta variabel','graf','rötter'] },
              { num: '1.3', title: 'Förkortning och förlängning av rationella uttryck', description: 'Faktorisera täljare och nämnare — med utbrytning, konjugatregeln eller nollställen — och förkorta bort gemensamma faktorer.', href: null, icon: null, keywords: ['rationella uttryck','förkorta','förlänga','faktorisera','polynom','nollställen','konjugatregeln','bryta ut','gemensam faktor'] },
              { num: '1.4', title: 'Addition och subtraktion av rationella uttryck', description: 'Gör rationella uttryck liknämniga för att addera och subtrahera dem, och lös ekvationer med rationella uttryck genom att multiplicera med MGN eller göra liknämnigt.', href: null, icon: null, keywords: ['rationella uttryck','addera','subtrahera','liknämnigt','MGN','minsta gemensamma nämnaren','ekvationer','definitionsmängd','nollproduktmetoden'] },
              { num: '1.5', title: 'Multiplikation och division av rationella uttryck', description: 'Multiplicera täljare med täljare och nämnare med nämnare; vid division byts divisionstecknet mot multiplikation och uttrycket i nämnaren inverteras.', href: null, icon: null, keywords: ['rationella uttryck','multiplikation','division','invertera','faktorisera','förkorta','ekvationer','definitionsmängd'] },
              { num: '1.6', title: 'Gränsvärden', description: 'Bestäm vad ett uttryck närmar sig när variabeln går mot ett tal eller mot en oändlighet — genom insättning, förkortning eller tabeller.', href: null, icon: null, keywords: ['gränsvärde','limes','oändlighet','tabellmetod','förkorta','lim','asymptot'] },
              { num: '1.7', title: 'Symbolhanterande hjälpmedel', description: 'Geogebra som CAS-verktyg — förenkla och faktorisera uttryck, lös ekvationer exakt eller numeriskt och beräkna gränsvärden.', href: null, icon: null, keywords: ['symbolhanterande hjälpmedel','geogebra','cas','faktorisera','förenkla','lösa ekvationer','gränsvärde','digitala verktyg'] },
              { num: '1.S', title: 'Sammanfattning', description: 'Rationella uttryck och gränsvärden — kapitlets begrepp och metoder komprimerat inför provet.', href: null, icon: null, keywords: ['sammanfattning','repetition','prov','provkoll','formler','rationella uttryck','gränsvärde','faktorisera','förkorta'] },
            ],
          },
          'Derivatan': {
            number: 2,
            intro: 'Derivatan mäter hur snabbt en funktion förändras — kurvans lutning i en punkt. Vi närmar oss den stegvis: först sekantens medellutning mellan två punkter, sedan tangentens lutning i en enda punkt, och till sist derivatans definition som ett gränsvärde. Vi tolkar derivatan som momentan förändringshastighet, beräknar den med digitala verktyg och undersöker när en funktion inte är deriverbar.',
            sections: [
              { num: '2.1', title: 'Sekantens lutning', description: 'Beräkna en kurvas medellutning mellan två punkter med sekantens riktningskoefficient, och tolka den som en genomsnittlig förändringshastighet.', href: null, icon: null, keywords: ['sekant','riktningskoefficient','ändringskvot','k-värde','medellutning','förändringshastighet','derivata'] },
              { num: '2.2', title: 'Tangentens lutning', description: 'Rita en linje som tangerar kurvan i en punkt och beräkna dess lutning genom att läsa av två punkter på tangenten — vid tillämpningar motsvarar lutningen förändringshastigheten i just den punkten.', href: null, icon: null, keywords: ['derivata','tangent','tangentens lutning','riktningskoefficient','förändringshastighet','momentanhastighet','graf','lutning','k-värde'] },
              { num: '2.3', title: 'Derivatans definition', description: 'Derivatan som gränsvärde: sekantens lutning då avståndet h mellan punkterna går mot 0.', href: null, icon: null, keywords: ['derivata', 'derivatans definition', 'gränsvärde', 'sekant', 'tangent', 'lutning', 'differentialkvot'] },
              { num: '2.4', title: 'Använda derivata', description: 'Tolka vad f\'(a) betyder som momentan förändringshastighet, och beräkna derivator med symbolhanterande hjälpmedel som Geogebra.', href: null, icon: null, keywords: ['derivata','tolka derivata','förändringshastighet','geogebra','symbolhanterande hjälpmedel','digitala hjälpmedel','momentanhastighet'] },
              { num: '2.5', title: 'Deriverbarhet och absolutbelopp', description: 'Kontinuerliga och diskontinuerliga funktioner, absolutbelopp och varför en hörnpunkt aldrig är deriverbar.', href: null, icon: null, keywords: ['derivata','deriverbarhet','absolutbelopp','kontinuerlig','diskontinuerlig','hörnpunkt','hörn','hopp','språng','gränsvärde'] },
              { num: '2.S', title: 'Sammanfattning', description: 'Sekant, tangent och derivatans definition — kapitlets begrepp, formler och metoder komprimerat inför provet.', href: null, icon: null, keywords: ['sammanfattning','repetition','prov','provkoll','formler','derivata','derivatans definition','sekant','tangent','deriverbarhet'] },
            ],
          },
          'Deriveringsregler': {
            number: 3,
            intro: 'Att derivera med definitionen varje gång är omständligt. Här härleder vi deriveringsreglerna som gör räknandet snabbt: potensregeln för alla reella exponenter, derivering av polynom term för term, och reglerna för exponentialfunktionerna eˣ, eᵏˣ och aˣ. Sedan använder vi dem på tillämpningar — förändringshastigheter och tangentens ekvation — både för hand och med digitala verktyg.',
            sections: [
              { num: '3.1', title: 'Derivatan av enkla potensfunktioner', description: 'Deriveringsregler härledda med derivatans definition — potensfunktioner, koefficienter och konstanta funktioner.', href: null, icon: null, keywords: ['derivata','deriveringsregler','potensfunktion','derivatans definition','koefficient','konstant funktion'] },
              { num: '3.2', title: 'Derivatan av polynomfunktioner', description: 'Derivera ett polynom term för term — samma resultat som med derivatans definition, fast snabbare.', href: null, icon: null, keywords: ['derivata','polynom','deriveringsregler','term för term','potensregeln','summaregeln','polynomfunktion'] },
              { num: '3.3', title: 'Mer om derivatan av potensfunktioner', description: 'Potensregeln $f\'(x) = ax^{a-1}$ gäller för alla reella exponenter — skriv om rötter och nämnare som potenser innan du deriverar.', href: null, icon: null, keywords: ['derivata','derivering','potensregeln','potensfunktioner','negativa exponenter','rationella exponenter','rotuttryck','deriveringsregler'] },
              { num: '3.4', title: 'Derivatan av eˣ', description: 'Härledning av talet e som gränsvärdet där derivatan av aˣ blir precis aˣ igen, och deriveringsregeln att f\'(x) = eˣ när f(x) = eˣ.', href: null, icon: null, keywords: ['derivata','exponentialfunktion','talet e','eulers tal','gränsvärde','deriveringsregler','irrationellt tal','eˣ','aˣ'] },
              { num: '3.5', title: 'Derivatan av eᵏˣ och aˣ', description: 'Derivatan av e^(kx) är k · e^(kx), och av a^x är a^x · ln a — via derivatans definition och en omskrivning till basen e med den naturliga logaritmen.', href: null, icon: null, keywords: ['derivator','deriveringsregler','exponentialfunktioner','derivatan av e^x','naturliga logaritmen','ln','basbyte','exponentialfunktion','lathund'] },
              { num: '3.6', title: 'Tillämpningar av derivata', description: 'Förändringshastighet vid en tidpunkt, obekanta konstanter i modeller — och tangentens ekvation y = kx + m med k = f\'(a).', href: null, icon: null, keywords: ['derivata','tillämpningar','förändringshastighet','tillväxthastighet','tangent','tangentens ekvation','räta linjens ekvation','konstant','exponentialfunktion','tolka derivata'] },
              { num: '3.7', title: 'Tillämpningar av derivata med digitala hjälpmedel', description: 'Geogebra som räknehjälp — derivera, lös ekvationer numeriskt eller exakt, och skriv om exponentialmodeller med basen e.', href: null, icon: null, keywords: ['derivata','deriveringsregler','geogebra','digitala hjälpmedel','tillämpningar','exponentialfunktion','basen e','tillväxthastighet','nlös','extrempunkt'] },
              { num: '3.S', title: 'Sammanfattning', description: 'Potensregeln, polynom och exponentialfunktionernas derivator — kapitlets regler och metoder komprimerat inför provet.', href: null, icon: null, keywords: ['sammanfattning','repetition','prov','provkoll','formler','deriveringsregler','potensregeln','derivata','exponentialfunktion','talet e','tangentens ekvation'] },
            ],
          },
          'Kurvor och extremvärden': {
            number: 4,
            intro: 'Med derivatan kan vi läsa av en funktions graf utan att rita den. Derivatans tecken avslöjar var funktionen växer och avtar, dess nollställen ger extrempunkterna, och andraderivatan berättar om kurvans form och inflexionspunkter. Vi hittar största och minsta värdet i ett intervall och löser extremvärdesproblem — optimering av areor, intäkter och volymer — både för hand och med digitala verktyg.',
            sections: [
              { num: '4.1', title: 'Växande och avtagande funktion', description: 'Avgör var en funktion växer och avtar genom att studera tecknet på derivatan — direkt ur grafen till f(x) eller ur grafen till f′(x) med en teckentabell.', href: null, icon: null, keywords: ['växande','avtagande','strängt växande','strängt avtagande','derivatans tecken','teckentabell','lutning','graf'] },
              { num: '4.2', title: 'Derivatans nollställen', description: 'Lös f\'(x) = 0 för att hitta lokala extrempunkter, och avgör deras karaktär — maximi-, minimi- eller terrasspunkt — med en teckentabell.', href: null, icon: null, keywords: ['derivata','extrempunkt','lokal maximipunkt','lokal minimipunkt','terrasspunkt','teckentabell','extremvärde','nollställe','karaktär'] },
              { num: '4.3', title: 'Största och minsta värde i ett intervall samt kurvkonstruktion', description: 'Det största eller minsta värdet i ett slutet intervall finns bland extrempunkterna eller i intervallets ändpunkter — med samma metod skissar vi grafens kurva.', href: null, icon: null, keywords: ['extremvärde','störst','minst','intervall','ändpunkt','ändpunkter','kurvkonstruktion','teckentabell','maximipunkt','minimipunkt','skissa graf'] },
              { num: '4.4', title: 'Andraderivatan och funktionens graf', description: 'Andraderivatans tecken avslöjar kurvans form: positiv ger en konvex kurva, negativ en konkav kurva, och en teckenväxling ger en inflexionspunkt.', href: null, icon: null, keywords: ['andraderivata','konvex','konkav','inflexionspunkt','kurvform','derivata','f bis av x'] },
              { num: '4.5', title: 'Andraderivatan och lokala extrempunkter', description: 'Avgör en extrempunkts karaktär direkt med andraderivatans tecken — positiv ger minimipunkt, negativ ger maximipunkt — som ett snabbare alternativ till teckentabellen.', href: null, icon: null, keywords: ['andraderivata','extrempunkt','maximipunkt','minimipunkt','terrasspunkt','konkav','konvex','teckentabell','lokal extrempunkt'] },
              { num: '4.6', title: 'Extremvärdesproblem', description: 'Ställ upp en funktion för storheten som ska maximeras eller minimeras, derivera, sätt derivatan lika med 0 och lös — tolka sedan resultatet i sammanhanget.', href: null, icon: null, keywords: ['extremvärdesproblem','optimeringsproblem','optimering','maximal area','maximal intäkt','derivata','extrempunkt','andraderivata','maximivärde','minimivärde'] },
              { num: '4.7', title: 'Extremvärdesproblem med digitalt hjälpmedel', description: 'Lös samma typ av optimeringsproblem grafiskt i Geogebra — rita funktionen och läs av extrempunkten i stället för att derivera för hand.', href: null, icon: null, keywords: ['extremvärdesproblem','geogebra','digitalt hjälpmedel','extrempunkt','optimering','graf','definitionsmängd'] },
              { num: '4.S', title: 'Sammanfattning', description: 'Teckentabeller, extrempunkter och andraderivatan — kapitlets begrepp och metoder komprimerat inför provet.', href: null, icon: null, keywords: ['sammanfattning','repetition','prov','provkoll','formler','extrempunkt','teckentabell','andraderivata','extremvärdesproblem','kurvkonstruktion'] },
            ],
          },
          'Integraler': {
            number: 5,
            intro: 'Integralen är derivatans motsats. Vi börjar med primitiva funktioner — att gå baklänges från derivata till ursprungsfunktion — och bestämmer integrationskonstanten ur ett villkor. Sedan tolkar vi den bestämda integralen som arean under en kurva, beräknar den exakt med integralkalkylens fundamentalsats, och använder integraler för area mellan kurvor och tillämpningar som sträcka ur hastighet.',
            sections: [
              { num: '5.1', title: 'Primitiva funktioner', description: 'Gå baklänges från en derivata till dess ursprungliga funktion, med reglerna för potensfunktioner, konstanter och exponentialfunktioner samt konstanten C.', href: null, icon: null, keywords: ['primitiv funktion','primitiva funktioner','antiderivata','baklängesderivata','integraler','deriveringsregler baklänges','potensfunktion','exponentialfunktion','konstant C'] },
              { num: '5.2', title: 'Primitiva funktioner med villkor', description: 'Bestäm integrationskonstanten C med ett givet villkor — en känd punkt eller ett begynnelsevärde.', href: null, icon: null, keywords: ['integraler','primitiv funktion','villkor','integrationskonstant','sträcka','hastighet','acceleration','integrera'] },
              { num: '5.3', title: 'Arean under en kurva', description: 'Area under en graf approximeras med rektanglar och beräknas exakt med en bestämd integral.', href: null, icon: null, keywords: ['integral', 'bestämd integral', 'area under kurva', 'riemannsumma', 'integraltecken', 'integrand'] },
              { num: '5.4', title: 'Integralkalkylens fundamentalsats', description: 'Beräkna en bestämd integral exakt genom att sätta in gränserna i en primitiv funktion — med parentes runt uttrycket vid den undre gränsen så att tecknen blir rätt.', href: null, icon: null, keywords: ['integral','integraler','bestämd integral','integralkalkylens fundamentalsats','primitiv funktion','fundamentalsats','beräkna integraler'] },
              { num: '5.5', title: 'Beräkna integraler med digitalt hjälpmedel', description: 'Geogebra som räknehjälp — primitiva funktioner och bestämda integraler, exakt i CAS-läget eller som närmevärde i standardläget.', href: null, icon: null, keywords: ['integraler','primitiv funktion','digitalt hjälpmedel','geogebra','cas-läget','standardläget','närmevärde','exakt värde','bestämd integral'] },
              { num: '5.6', title: 'Area mellan kurvor', description: 'Arean mellan två kurvor ges av integralen av övre funktion minus undre funktion, med skärningspunkterna som integrationsgränser — exakt för hand eller med Geogebras IntegralMellan.', href: null, icon: null, keywords: ['integral', 'area mellan kurvor', 'övre funktion', 'undre funktion', 'skärningspunkter', 'geogebra', 'integralmellan', 'sammansatt area'] },
              { num: '5.7', title: 'Tillämpningar av integraler', description: 'Integralen som produkten av en beroende och en oberoende variabel — sträcka från hastighet, total omsättning från en förändringstakt.', href: null, icon: null, keywords: ['integraler','tillämpningar','sträcka','hastighet','acceleration','enhetsanalys','tolka integraler','derivera','integrera'] },
              { num: '5.S', title: 'Sammanfattning', description: 'Primitiva funktioner, fundamentalsatsen och area under och mellan kurvor — kapitlets begrepp, formler och metoder komprimerat inför provet.', href: null, icon: null, keywords: ['sammanfattning','repetition','prov','provkoll','formler','integraler','primitiv funktion','bestämd integral','fundamentalsats','area'] },
            ],
          },
          'Trigonometri och triangelsatserna': {
            number: 6,
            intro: 'Trigonometrin knyter ihop vinklar och sträckor. Vi börjar i den rätvinkliga triangeln och utvidgar sinus, cosinus och tangens till alla vinklar med enhetscirkeln. Med den löser vi trigonometriska ekvationer, och med triangelsatserna — areasatsen, sinussatsen och cosinussatsen — beräknar vi sidor, vinklar och areor i vilken triangel som helst.',
            sections: [
              { num: '6.1', title: 'Trigonometri i rätvinkliga trianglar', description: 'Repetition från Matematik nivå 1c: tangens, sinus och cosinus samt deras inversa funktioner för att bestämma sidor och vinklar i rätvinkliga trianglar.', href: null, icon: null, keywords: ['trigonometri','rätvinklig triangel','tangens','sinus','cosinus','hypotenusa','katet','motstående katet','närliggande katet','inversa funktioner','arctan','arcsin','arccos'] },
              { num: '6.2', title: 'Enhetscirkeln', description: 'En cirkel med radien 1 i origo definierar sinus, cosinus och tangens för alla vinklar — sin v är punktens *y*-koordinat och cos v dess *x*-koordinat.', href: null, icon: null, keywords: ['enhetscirkeln','enhetscirkel','sinus','cosinus','tangens','vinkel','moturs','negativ vinkel','period','trigonometri'] },
              { num: '6.3', title: 'Trigonometriska ekvationer', description: 'Lös sin v = a och cos v = a med enhetscirkeln — och hitta båda lösningarna i 0°–360° med räknarens invers.', href: null, icon: null, keywords: ['trigonometri','trigonometriska ekvationer','enhetscirkeln','sinus','cosinus','inversa funktioner','ekvationer','vinklar'] },
              { num: '6.4', title: 'Trigonometriska ekvationer – räknelektion och tangens', description: 'Lös tan v = a med den inversa funktionen tan⁻¹, och hitta alla lösningar i ett intervall genom att lägga till tangens period 180°.', href: null, icon: null, keywords: ['trigonometriska ekvationer','tangens','tan','invers funktion','period','tangens period','tan⁻¹','lösningar i intervall'] },
              { num: '6.5', title: 'Areasatsen', description: 'Beräkna en triangels area med två sidor och den mellanliggande vinkeln — utan att känna till höjden.', href: null, icon: null, keywords: ['trigonometri','areasatsen','triangelarea','mellanliggande vinkel','sinus','triangel'] },
              { num: '6.6', title: 'Sinussatsen', description: 'Kvoten mellan en sida och sinus för dess motstående vinkel är lika för alla tre sidorna — använd sinussatsen när en sida och två vinklar, eller två sidor och en icke-mellanliggande vinkel, är kända.', href: null, icon: null, keywords: ['sinussatsen','triangel','motstående vinkel','sida','vinkel','triangelsatserna','tvetydiga fallet','trigonometri'] },
              { num: '6.7', title: 'Cosinussatsen', description: 'c² = a² + b² − 2ab · cos C — bestäm en sida med två kända sidor och mellanliggande vinkel, eller en vinkel när alla tre sidorna är kända.', href: null, icon: null, keywords: ['cosinussatsen','triangelsatserna','trigonometri','sinussatsen','vinkel','sida','mellanliggande vinkel'] },
              { num: '6.8', title: 'Tillämpningar av triangelsatserna', description: 'Välj rätt sats efter vad som är känt i triangeln, och kedja ihop flera trianglar för att lösa verkliga höjd- och avståndsproblem.', href: null, icon: null, keywords: ['triangelsatserna','tillämpningar','areasatsen','sinussatsen','cosinussatsen','höjdvinkel','elevationsvinkel','flaggstång','kulle','problemlösning'] },
              { num: '6.S', title: 'Sammanfattning', description: 'Enhetscirkeln, trigonometriska ekvationer och triangelsatserna — kapitlets begrepp, formler och metoder komprimerat inför provet.', href: null, icon: null, keywords: ['sammanfattning','repetition','prov','provkoll','formler','trigonometri','enhetscirkeln','areasatsen','sinussatsen','cosinussatsen'] },
            ],
          },
        },
      },
      // Matematik fortsättning nivå 1b (Ma3b) är HÄRLEDD ur nivå 1c och byggs
      // längst ned i filen (sök på MA3B_SPEC). Platshållaren här styr bara
      // ordningen i kurslistan.
      'Matematik fortsättning nivå 1b': {},
      // Matematik fortsättning nivå 2 (Ma4) byggs ut avsnitt för avsnitt
      // från den samlade genomgångs-PDF:en i Genomgångar/Matematik
      // fortsättning nivå 2/ — se .claude/matematik-4-plan.md för plan,
      // sidmappning och status. Avsnitt läggs in här FÖRST när teori +
      // övningar + exit ticket är klara. Inga simuleringar för matte —
      // href: null, icon: null.
      'Matematik fortsättning nivå 2': {
        label: 'Matematik fortsättning nivå 2',
        intro: {
          tagline: 'Matematikens fjärde nivå — trigonometri, derivata, integraler och komplexa tal.',
          paragraphs: [
            'Matematik fortsättning nivå 2 (Ma4) fördjupar analysen och öppnar en helt ny talvärld. Vi börjar med trigonometrin: enhetscirkeln och radianer, trigonometriska ekvationer och formler, och sinus- och cosinusfunktionernas grafer med amplitud, period och förskjutning. Sedan utvidgas derivatan till trigonometriska, exponential- och logaritmfunktioner, med kedjeregeln, produktregeln och kvotregeln — och vi använder den för kurvkonstruktion och asymptoter. Integralkapitlet tar oss från primitiva funktioner till area mellan kurvor, täthetsfunktioner och rotationskroppar. Nivån avslutas med de komplexa talen: räkning med i, det komplexa talplanet, polär form och de Moivres formel, ekvationen zⁿ = w och Eulers formel.',
            'Fokus ligger på att förstå varför metoderna fungerar — inte bara på att räkna rätt. Varje avsnitt har en teorigenomgång med exempel, övningsuppgifter i tre nivåer och en snabbkoll som visar att du hängt med.',
          ],
          bullets: [
            'Du lär dig: trigonometriska funktioner, deriveringsregler, integraler och komplexa tal',
            'Du tränar på: trigonometriska ekvationer, kurvanalys och räkning i polär form',
            'Du möter: enhetscirkeln, kedjeregeln, rotationskroppar och de Moivres formel',
          ],
        },
        chapters: {
          'Trigonometri': {
            number: 1,
            intro: 'Trigonometrin lämnar de rätvinkliga trianglarna och flyttar in i enhetscirkeln, där vinklar mäts i både grader och radianer och sinus, cosinus och tangens definieras för alla vinklar. Vi löser trigonometriska ekvationer, härleder additions- och subtraktionsformlerna och trigonometriska ettan, och avslutar med funktionernas grafer — amplitud, period och förskjutning.',
            sections: [
              { num: '1.1', title: 'Trigonometri i rätvinkliga trianglar', description: 'Repetition från Matematik nivå 1c: motstående och närliggande katet, sinus, cosinus, tangens och de inversa funktionerna.', href: null, icon: null, keywords: ['trigonometri','rätvinklig triangel','hypotenusa','katet','motstående katet','närliggande katet','sinus','cosinus','tangens','invers','arcsin','arccos','arctan','vinkel'] },
{ num: '1.2', title: 'Enhetscirkeln', description: 'Enhetscirkeln (radie 1, medelpunkt i origo): sinus som punktens *y*-koordinat, cosinus som *x*-koordinat och tangens som kvoten. Vinklar över 360° och negativa vinklar samt exakta värden för standardvinklarna.', href: null, icon: null, keywords: ['enhetscirkel','sinus','cosinus','tangens','vinkel','koordinat','moturs','negativ vinkel','exakta värden','standardvinklar','trigonometri'] },
{ num: '1.3', title: 'Lösa trigonometriska ekvationer', description: 'Repetition: lös ekvationer som cos x = 0,8 med räknarens invers och ta fram samtliga lösningar — en trigonometrisk ekvation har oändligt många lösningar via periodiciteten (+ n·360° respektive + n·180°).', href: null, icon: null, keywords: ['trigonometriska ekvationer','samtliga lösningar','oändligt många lösningar','period','periodicitet','sinus','cosinus','tangens','inversa funktioner','grundlösning','enhetscirkeln','n·360°'] },
{ num: '1.4', title: 'Mer om trigonometriska ekvationer', description: 'Lösningar i ett givet intervall (pröva vilka heltal n som passar), nollproduktmetoden för produkter som sin(2x)·cos(3x) = 0 och tan-knepet för att eliminera en term.', href: null, icon: null, keywords: ['trigonometri','trigonometriska ekvationer','intervall','periodterm','samtliga lösningar','nollproduktmetoden','produkt lika med noll','tangens','eliminera term','heltal n','grader'] },
{ num: '1.5', title: 'Radianer', description: 'Ett nytt vinkelmått: 1 radian som båge lika lång som radien, sambandet $180^\\circ = \\pi$ rad och omvandling mellan grader och radianer, samt att lösa trigonometriska ekvationer med svar i radianer.', href: null, icon: null, keywords: ['radianer','grader','vinkelmått','enhetscirkel','omvandling','pi','helt varv','trigonometriska ekvationer','räknare','geogebra'] },
{ num: '1.6', title: 'Samband mellan vinklar i enhetscirkeln', description: 'Komplementvinklar och speglingssamband i enhetscirkeln: sin(90°−v) = cos v, sin(v+90°) = cos v, cos(v+180°) = −cos v, negativa vinklar och vinklar över 360°.', href: null, icon: null, keywords: ['enhetscirkel','komplementvinklar','samband mellan vinklar','spegling','symmetri','sinus','cosinus','negativa vinklar','radianer','trigonometri'] },
{ num: '1.7', title: 'Trigonometriska ettan', description: 'Sambandet att sinus i kvadrat plus cosinus i kvadrat för en vinkel är 1, härlett med Pythagoras sats i enhetscirkeln — och hur du bestämmer sin v eller cos v när den andra är känd, med kvadranten som teckenval.', href: null, icon: null, keywords: ['trigonometri','trigonometriska ettan','sinus','cosinus','pythagoras','enhetscirkeln','kvadrant','identitet','omskrivning'] },
{ num: '1.8', title: 'Additions- och subtraktionsformler', description: 'Formlerna för sinus och cosinus av en summa eller skillnad av två vinklar, med geometriskt bevis i enhetscirkeln, formler för dubbla vinkeln och beräkning av exakta värden.', href: null, icon: null, keywords: ['additionsformler', 'subtraktionsformler', 'trigonometri', 'sinus', 'cosinus', 'dubbla vinkeln', 'exakta värden', 'enhetscirkel', 'trigonometriska identiteter', 'bevis'] },
{ num: '1.9', title: 'Formler och trigonometriska ekvationer', description: 'Skriv om och lös trigonometriska ekvationer med additions-/subtraktionsformlerna, dubbla vinkeln och trigonometriska ettan — Fall 1/Fall 2, nollproduktmetoden och substitution.', href: null, icon: null, keywords: ['trigonometriska ekvationer','dubbla vinkeln','additionsformler','trigonometriska ettan','nollproduktmetoden','substitution','pq-formeln','radianer','allmän lösning'] },
{ num: '1.10', title: 'Sinus- och cosinusfunktionen', description: 'Sinus- och cosinusfunktionernas grafer: periodiska med perioden 360° (2π) och värdemängden −1 ≤ y ≤ 1 — samt grafisk lösning av trigonometriska ekvationer.', href: null, icon: null, keywords: ['trigonometri','sinusfunktionen','cosinusfunktionen','graf','periodisk','period','värdemängd','enhetscirkel','trigonometrisk ekvation','grafisk lösning','radianer','grader'] },
{ num: '1.11', title: 'Amplitud och period', description: 'Hur koefficienterna i $y = A \\sin Bx$ formar kurvan: amplituden $|A|$ som höjd, perioden $360^\\circ/B$ (eller $2\\pi/B$), spegling vid negativ koefficient och division i argumentet.', href: null, icon: null, keywords: ['amplitud','period','sinuskurva','trigonometrisk funktion','koefficient','spegling','y = A sin Bx','svängning','radianer','grader','maximivärde','minimivärde'] },
{ num: '1.12', title: 'Förskjutning i *x*- och *y*-led', description: 'Konstanterna C och D i y = sin(x + C) + D flyttar sinuskurvan i sidled och höjdled — med teckenregeln C > 0 åt vänster, C < 0 åt höger.', href: null, icon: null, keywords: ['trigonometri','förskjutning','sinuskurva','cosinuskurva','x-led','y-led','translation','faskonstant','jämviktsläge','graf','amplitud','period'] },
{ num: '1.13', title: 'Grafen till y = tan x', description: 'Tangensfunktionen har lodräta asymptoter där cos x = 0, perioden 180° och ingen amplitud — förskjutningar beräknas som för sinus och cosinus.', href: null, icon: null, keywords: ['trigonometri','tangens','tan','graf','asymptot','period','förskjutning','amplitud','sinus','cosinus','odefinierad'] },
{ num: '1.14', title: 'Grafen till y = a sin x + b cos x', description: 'Skriv om a sin x + b cos x som en enda förskjuten sinuskurva med amplitud √(a²+b²) — och bestäm största och minsta värde.', href: null, icon: null, keywords: ['trigonometri','sinuskurva','cosinus','amplitud','största värde','minsta värde','förskjuten sinus','sammanslagning','a sin x + b cos x','fasförskjutning','ekvationssystem'] },
{ num: '1.15', title: 'Tillämpningar av trigonometriska funktioner', description: 'Harmoniska svängningar som sinusmodeller: amplitud |A|, periodtid T = 2π/B, fasförskjutning C/B och jämviktsläge — och hur man ställer upp modellen y = A sin(Bx + C) + D.', href: null, icon: null, keywords: ['trigonometri','tillämpningar','sinusfunktion','harmonisk svängning','periodtid','period','amplitud','fasförskjutning','jämviktsläge','radianer','sinusmodell','växelström'] },
{ num: '1.S', title: 'Sammanfattning', description: 'Enhetscirkeln, radianer, trigonometriska formler och sinuskurvans parametrar — kapitlets begrepp, formler och metoder komprimerat inför provet.', href: null, icon: null, keywords: ['sammanfattning','repetition','prov','provkoll','formler','trigonometri','enhetscirkeln','radianer','trigonometriska ekvationer','amplitud','period'] },
            ],
          },
          'Derivata': {
            number: 2,
            intro: 'Derivatan repeteras och utvidgas till nya funktionstyper. Vi deriverar sammansatta funktioner med kedjeregeln, produkter och kvoter med produkt- och kvotregeln, och tar fram derivatan av trigonometriska, exponential- och logaritmfunktioner. Med de nya reglerna löser vi extremvärdesproblem och konstruerar kurvor — och undersöker asymptoter: vertikala, horisontella och sneda.',
            sections: [
{ num: '2.1', title: 'Derivatans definition och deriveringsregler', description: 'Repetition från Matematik fortsättning nivå 1c: derivatans definition som ett gränsvärde, deriveringsregler för potenser och summor, Leibniz-notationen dy/dx samt andraderivatan och hur man deriverar en funktion två gånger.', href: null, icon: null, keywords: ['derivata','derivatans definition','gränsvärde','deriveringsregler','potensregeln','andraderivata','leibniz','derivatans värde','exponentialfunktion','term för term'] },
{ num: '2.2', title: 'Tolkningar av derivata', description: 'Derivatan tolkad som tangentens lutning i en punkt och som momentan förändringshastighet — och hur man bestämmer tangentens ekvation y = kx + m i en given punkt.', href: null, icon: null, keywords: ['derivata', 'tangent', 'tangentens lutning', 'k-värde', 'riktningskoefficient', 'förändringshastighet', 'momentan hastighet', 'räta linjens ekvation', 'tolkning', 'enhet'] },
{ num: '2.3', title: 'Derivatan av sammansatta funktioner och kedjeregeln', description: 'Yttre och inre funktion samt kedjeregeln för att derivera sammansatta funktioner — med kontroll via utveckling samt exponential- och rotfunktioner.', href: null, icon: null, keywords: ['kedjeregeln', 'sammansatt funktion', 'derivata', 'yttre funktion', 'inre funktion', 'inre derivata', 'yttre derivata', 'derivering', 'rotfunktion', 'exponentialfunktion'] },
{ num: '2.4', title: 'Tillämpningar av kedjeregeln', description: 'Kedjeregeln skriven med Leibniz notation, dy/dx = dy/dz · dz/dx, tillämpad på relaterade förändringshastigheter — hur en oljefläcks area och en klotformad ballongs radie ändras med tiden.', href: null, icon: null, keywords: ['kedjeregeln', 'leibniz notation', 'derivata', 'förändringshastighet', 'relaterade förändringshastigheter', 'oljefläck', 'ballong', 'area', 'volym', 'klot'] },
{ num: '2.5', title: 'Derivatan av sin x och cos x', description: 'Trigonometriska funktioner deriveras: D(sin x) = cos x och D(cos x) = −sin x när vinkeln mäts i radianer. Kombineras med kedjeregeln, till exempel D(sin kx) = k cos kx.', href: null, icon: null, keywords: ['derivata', 'trigonometriska funktioner', 'sinus', 'cosinus', 'radianer', 'kedjeregeln', 'deriveringsregler', 'derivatan av sin x', 'derivatan av cos x'] },
{ num: '2.6', title: 'Derivatan av exponential- och logaritmfunktioner', description: 'Deriveringsreglerna D(e^kx) = k·e^kx, D(a^x) = a^x · ln a och D(ln x) = 1/x, kombinerade med kedjeregeln — samt D-skrivsättet och en härledning av derivatan till ln x.', href: null, icon: null, keywords: ['derivata','exponentialfunktion','logaritmfunktion','naturliga logaritmen','ln','kedjeregeln','deriveringsregler','e^x','a^x','D-notation'] },
{ num: '2.7', title: 'Produktregeln och kvotregeln', description: 'Derivera produkter med produktregeln y\' = f\'g + fg\' och kvoter med kvotregeln — samt härledning av derivatan för tan x med kvotregeln.', href: null, icon: null, keywords: ['derivata','produktregeln','kvotregeln','deriveringsregler','tangens','tan x','produkt','kvot','derivering','derivera'] },
{ num: '2.8', title: 'Tillämpningar med digitala verktyg', description: 'Definiera en funktion i Geogebra, läsa av derivatans värde f\'(a) och lösa f\'(x) = 0 grafiskt eller numeriskt med NLös — även för funktioner utan handregler.', href: null, icon: null, keywords: ['derivata', 'digitala verktyg', 'geogebra', 'nlös', 'nollställen', 'förändringshastighet', 'grafisk lösning', 'numerisk lösning', 'extrempunkt', 'tillämpning'] },
{ num: '2.9', title: 'Extremvärdesproblem (repetition)', description: 'Största och minsta värde med derivata — ställ upp funktionen, lös $f\'(x)=0$ och avgör karaktären med andraderivatan.', href: null, icon: null, keywords: ['derivata','extremvärdesproblem','optimering','största värde','minsta värde','maximum','minimum','andraderivatan','extrempunkt','terrasspunkt'] },
{ num: '2.10', title: 'Extremvärdesproblem med digitala hjälpmedel', description: 'Rita upp funktionen i GeoGebra och läs av maximi- och minimipunkter — och använd derivatans graf för att hitta den snabbaste förändringstakten.', href: null, icon: null, keywords: ['derivata','extremvärdesproblem','optimering','digitala hjälpmedel','geogebra','maximipunkt','minimipunkt','extrempunkt','förändringshastighet','maximal koncentration'] },
{ num: '2.11', title: 'Kurvkonstruktion med derivata', description: 'Skissa grafer med hjälp av derivatan: teckentabell, derivatans nollställen via nollproduktmetoden, extrempunkternas karaktär, terrasspunkter och ändpunkter i ett slutet intervall.', href: null, icon: null, keywords: ['derivata','kurvkonstruktion','teckentabell','nollproduktmetoden','extrempunkt','maximipunkt','minimipunkt','terrasspunkt','skissa graf','ändpunkt'] },
{ num: '2.12', title: 'Vertikala och horisontella asymptoter', description: 'En asymptot är en linje kurvan närmar sig utan att nå: en vertikal asymptot där nämnaren i en rationell funktion är 0, och en horisontell asymptot som funktionens gränsvärde då $x \\to \\pm\\infty$.', href: null, icon: null, keywords: ['asymptot', 'vertikal asymptot', 'horisontell asymptot', 'rationell funktion', 'gränsvärde', 'nämnare', 'oändligheten', 'lodrät', 'vågrät', 'kurvanalys'] },
{ num: '2.13', title: 'Sneda asymptoter', description: 'En asymptot som varken är lodrät eller vågrät. Hur den bestäms för rationella funktioner där täljarens grad är en högre än nämnarens — genom omskrivning till en rät linje y = kx + m plus en restterm som går mot noll, ofta via polynomdivision.', href: null, icon: null, keywords: ['sneda asymptoter', 'asymptot', 'rationella funktioner', 'polynomdivision', 'rät linje', 'restterm', 'gränsvärde', 'kurvor', 'riktningskoefficient', 'derivata'] },
{ num: '2.14', title: 'Kurvritning med hjälp av asymptoter', description: 'Skissa grafen till rationella funktioner: bestäm lodräta, vågräta och sneda asymptoter, ta fram extrempunkter och gör teckentabell.', href: null, icon: null, keywords: ['kurvritning', 'asymptoter', 'rationella funktioner', 'sned asymptot', 'lodrät asymptot', 'teckentabell', 'extrempunkter', 'derivata', 'grafskiss', 'gränsvärde'] },
{ num: '2.S', title: 'Sammanfattning', description: 'Kedjeregeln, produkt- och kvotregeln, trigonometriska derivator och asymptoter — kapitlets regler och metoder komprimerat inför provet.', href: null, icon: null, keywords: ['sammanfattning','repetition','prov','provkoll','formler','derivata','deriveringsregler','kedjeregeln','produktregeln','kvotregeln','asymptoter'] },
            ],
          },
          'Integraler': {
            number: 3,
            intro: 'Integralen vänder på derivatan. Vi börjar med primitiva funktioner och använder integraler för att beräkna arean under en kurva, mellan två kurvor och för att bestämma storheter ur förändringshastigheter. Täthetsfunktioner kopplar integralen till sannolikhet, och kapitlet avslutas med rotationskroppar — volymen av kroppar som bildas när en kurva roterar kring en axel.',
            sections: [
{ num: '3.1', title: 'Primitiva funktioner', description: 'Repetition av primitiv funktion och skrivsättet F(x), nya primitiva funktioner till e^(kx), sin x, cos x och 1/x, samt tillämpning där hastighet integreras till sträcka.', href: null, icon: null, keywords: ['primitiv funktion', 'integraler', 'integrering', 'F(x)', 'integrationskonstant', 'exponentialfunktion', 'logaritm', 'sträcka hastighet acceleration', 'raket', 'antiderivata'] },
{ num: '3.2', title: 'Areaberäkning med integraler', description: 'Integralen som area under en kurva, negativa areor och integralkalkylens fundamentalsats för att beräkna bestämda integraler.', href: null, icon: null, keywords: ['integral', 'area', 'bestämd integral', 'fundamentalsats', 'primitiv funktion', 'area under kurva', 'negativ integral', 'areaberäkning'] },
{ num: '3.3', title: 'Räkneregler för integraler', description: 'Bryt ut en konstant faktor, integrera summor och skillnader ledvis, foga ihop delintervall och byt tecken när gränserna kastas om.', href: null, icon: null, keywords: ['integraler','räkneregler','konstant faktor','summa','differens','delintervall','additivitet','integrationsgränser','bestämd integral'] },
{ num: '3.4', title: 'Arean mellan två kurvor', description: 'Arean mellan två kurvor som integralen av skillnaden övre minus undre funktion — bestäm skärningspunkterna som integrationsgränser och dela upp i flera integraler när fler kurvor begränsar området.', href: null, icon: null, keywords: ['area mellan kurvor','integral','bestämd integral','skärningspunkter','övre funktion','undre funktion','primitiva funktioner','pq-formeln','geogebra','integralmellan'] },
{ num: '3.5', title: 'Beräkning av storheter med integraler', description: 'Integralen av en förändringshastighet ger den ackumulerade storheten — sträcka ur hastighet, energi ur effekt — och integralens enhet är produkten av axlarnas enheter.', href: null, icon: null, keywords: ['integraler','tillämpningar','sträcka','hastighet','effekt','energi','integralens enhet','enhetsanalys','volym','förändringshastighet'] },
{ num: '3.6', title: 'Täthetsfunktioner', description: 'Täthetsfunktioner kopplar integralen till sannolikhet: arean under grafen mellan två gränser är sannolikheten för ett intervall, och den totala arean är alltid 1. Likformig, normal- och exponentialfördelning.', href: null, icon: null, keywords: ['täthetsfunktion', 'sannolikhet', 'sannolikhetsfördelning', 'likformig fördelning', 'normalfördelning', 'exponentialfördelning', 'integral', 'area', 'kontinuerligt utfallsrum'] },
{ num: '3.7', title: 'Rotationskroppar', description: 'Skivmetoden: när ett område mellan en kurva och *x*-axeln roterar sveps en rotationskropp ut vars volym ges av V = π∫y² dx, med exempel där integrationsgränserna först måste hittas ur nollställena.', href: null, icon: null, keywords: ['rotationskropp', 'rotationskroppar', 'skivmetoden', 'volym', 'integral', 'rotation', 'x-axeln', 'volymenheter', 'nollställen', 'integralkalkyl'] },
{ num: '3.8', title: 'Mer om rotationskroppar (rotation kring *y*-axeln)', description: 'Volymen av en rotationskropp som bildas när en kurva roterar kring *y*-axeln: skivmetoden ger $V = \\pi\\int_a^b x^2\\, dy$, där kurvans *x*-värde är radien och x uttrycks i y genom att lösa ut inversen.', href: null, icon: null, keywords: ['rotationskropp','rotation kring y-axeln','volym','integral','skivmetoden','skiva','invers','lös ut x','bestämd integral','volymsenheter'] },
{ num: '3.S', title: 'Sammanfattning', description: 'Primitiva funktioner, areaberäkning, täthetsfunktioner och rotationskroppar — kapitlets begrepp, formler och metoder komprimerat inför provet.', href: null, icon: null, keywords: ['sammanfattning','repetition','prov','provkoll','formler','integraler','primitiv funktion','area','täthetsfunktion','rotationskropp'] },
            ],
          },
          'Komplexa tal': {
            number: 4,
            intro: 'En ny talvärld öppnas när vi inför den imaginära enheten i, där i² = −1. Vi räknar med komplexa tal, löser andragrads- och polynomekvationer med komplexa rötter, och ritar talen som punkter och visare i det komplexa talplanet. Den polära formen gör multiplikation och division till vridningar, de Moivres formel ger potenser, och kapitlet kulminerar i ekvationen zⁿ = w och Eulers formel som binder samman exponentialfunktionen med trigonometrin.',
            sections: [
{ num: '4.1', title: 'Imaginära och komplexa tal', description: 'Den imaginära enheten i med i² = −1 gör att ekvationer som x² = −9 får lösningar. Komplexa tal på formen a + bi med realdel a och imaginärdel b, begreppen imaginärt och rent imaginärt tal, och lösning av ekvationer som x² = −64 och (x + 9)² = −49 med rotutdragning.', href: null, icon: null, keywords: ['komplexa tal','imaginära tal','imaginära enheten','i','realdel','imaginärdel','rent imaginärt tal','kvadratrot ur negativt tal','komplex rot','a + bi','talmängder'] },
{ num: '4.2', title: 'Beräkningar med komplexa tal', description: 'Realdel och imaginärdel, addition, subtraktion och multiplikation med i² = −1, konjugatet, samt division genom att förlänga bråket med nämnarens konjugat.', href: null, icon: null, keywords: ['komplexa tal','realdel','imaginärdel','konjugat','addition','subtraktion','multiplikation','division','identifikation','imaginära enheten'] },
{ num: '4.3', title: 'Andragradsekvationer med komplexa rötter', description: 'Lös fullständiga andragradsekvationer med *pq*-formeln när diskriminanten är negativ — rötterna blir då komplexkonjugerade a ± bi. Även *pq*-formeln med komplexa koefficienter och villkor för icke-reella rötter.', href: null, icon: null, keywords: ['komplexa tal','andragradsekvationer','pq-formeln','diskriminant','komplexa rötter','komplexkonjugat','icke-reella rötter','imaginära rötter','imaginära enheten'] },
{ num: '4.4', title: 'Polynomekvationer av högre grad och polynomdivision', description: 'Lös ekvationer av högre grad med faktorsatsen och nollproduktmetoden — bryt ut en känd faktor med polynomdivision, och komplexa rötter i konjugerade par.', href: null, icon: null, keywords: ['komplexa tal','polynomekvation','högre grad','faktorsatsen','polynomdivision','nollproduktmetoden','nollställe','tredjegradsekvation','faktorisering','konjugerade rötter'] },
{ num: '4.5', title: 'Komplexa tal som punkter och visare', description: 'Det komplexa talplanet — reella tal på Re-axeln, imaginära på Im-axeln, och komplexa tal som punkter eller visare. Addition och subtraktion sker som med vektorer.', href: null, icon: null, keywords: ['komplexa tal','komplexa talplanet','argand-diagram','visare','realdel','imaginärdel','re-axel','im-axel','konjugat','addition'] },
{ num: '4.6', title: 'Polär form', description: 'Rektangulär form z = a + bi jämförs med polär form z = r(cos v + i sin v). Absolutbeloppet r = |z| ger visarens längd och argumentet v dess vinkel, med rätt kvadrant. Omvandling mellan formerna och absolutbelopp som avstånd i talplanet.', href: null, icon: null, keywords: ['komplexa tal', 'polär form', 'rektangulär form', 'absolutbelopp', 'argument', 'visare', 'komplexa talplanet', 'argand', 'kvadrant'] },
{ num: '4.7', title: 'Multiplikation och division i polär form', description: 'Beloppen multipliceras och argumenten adderas — multiplikation blir en vridning plus skalning, och multiplikation med i är en 90°-vridning moturs.', href: null, icon: null, keywords: ['komplexa tal','polär form','multiplikation','division','argument','absolutbelopp','vridning','multiplikation med i'] },
{ num: '4.8', title: 'Potenser av komplexa tal och de Moivres formel', description: 'de Moivres formel gör potensräkning enkel: upphöj beloppet till n och multiplicera argumentet med n. Vi beräknar z^n i polär form och skriver svaret på formen a + bi.', href: null, icon: null, keywords: ['komplexa tal', 'de moivres formel', 'potens', 'polär form', 'argument', 'absolutbelopp', 'exponent', 'rektangulär form'] },
{ num: '4.9', title: 'Ekvationen zⁿ = w', description: 'Lös potensekvationer zⁿ = w — n lösningar jämnt fördelade som hörn i en regelbunden n-hörning på en cirkel med radien n:te roten ur |w|.', href: null, icon: null, keywords: ['komplexa tal','potensekvation','de moivre','polär form','rötter','enhetscirkel','regelbunden månghörning','argument','absolutbelopp','n-hörning'] },
{ num: '4.10', title: 'Eulers formel och talet eᶻ', description: 'Eulers formel eⁱᵛ = cos v + i·sin v binder samman exponentialfunktionen med trigonometrin — komplexa tal på exponentiell form z = reⁱᵛ, talet e^z och Eulers identitet.', href: null, icon: null, keywords: ['komplexa tal','eulers formel','eulers identitet','exponentiell form','polär form','argand','komplexa talplanet','exponentialfunktion','trigonometri'] },
{ num: '4.S', title: 'Sammanfattning', description: 'Talet i, komplexa talplanet, polär form och de Moivres formel — kapitlets begrepp, formler och metoder komprimerat inför provet.', href: null, icon: null, keywords: ['sammanfattning','repetition','prov','provkoll','formler','komplexa tal','imaginär enhet','polär form','de moivres formel','eulers formel'] },
            ],
          },
        },
      },
      // ═══════════════════════════════════════════════════════════════
      // Matematik specialisering — DOLD kurs under uppbyggnad (2026-09-07).
      // `dold: true` håller kursen utanför KATALOG_FLAT, och därmed utanför
      // sökrutan, sitemapen, RSS/delningssidorna och verify-sok. Kursen nås
      // ENBART via direktadress: katalog.html?id=maspec-4.1 (routingen i
      // katalog.html känner kurskoden 'maspec'). Ämne-menyn länkar inte hit.
      // När kursen ska visas: ta bort `dold`, lägg till 'Matematik
      // specialisering': 'maspec' i KURSKOD (data/build-nyheter-og.js) och
      // länka den i Ämne-menyerna (katalog.html, index.html, avsnitt.html,
      // simuleringar.html) — samt uppdatera välkomstmejlet (se CLAUDE.md).
      // Kapitelnumren följer boken (kapitel 4 = Vektorer), så numreringen
      // stämmer även när tidigare kapitel läggs till senare.
      'Matematik specialisering': {
        label: 'Matematik specialisering',
        dold: true,
        intro: {
          tagline: 'Fördjupning för dig som vill läsa mer matematik än fortsättningsnivåerna ger.',
          paragraphs: [
            'Matematik specialisering bygger vidare på fortsättningskurserna och tar upp områden som ligger nära universitetets första matematikkurser. Vektorerna är ett av dem. Här får vektorn en egen algebra med addition, subtraktion och multiplikation med tal, först grafiskt och sedan med koordinater. Den används för att beskriva krafter, hastigheter och geometri i planet och rummet.',
            'Fokus ligger på att förstå varför metoderna fungerar, inte bara på att räkna rätt. Varje avsnitt har en teorigenomgång med exempel och pennlösningar, övningsuppgifter i tre nivåer och en snabbkoll som visar att du hängt med.',
          ],
          bullets: [
            'Du lär dig: vektorer som riktade sträckor och räkning med dem',
            'Du tränar på: polygon- och parallellogrammetoden, multiplar och differenser',
            'Du möter: resultanter, ekvivalensklasser och parallella vektorer',
          ],
        },
        chapters: {
          'Vektorer': {
            number: 4,
            intro: 'Vektorer är storheter med både storlek och riktning. Kapitlet börjar med de grundläggande räkneoperationerna, ritade för hand i rutnät: vektorer som riktade sträckor, addition med polygon- och parallellogrammetoden, multiplikation med tal och subtraktion som addition av den motsatta vektorn.',
            sections: [
              { num: '4.1', title: 'Grundläggande vektoroperationer', description: 'Skalära och vektoriella storheter, vektorer som riktade sträckor och ekvivalensklasser, addition med polygon- och parallellogrammetoden, multiplikation med tal och subtraktion.', href: null, icon: null, keywords: ['vektor','vektorer','skalär','vektoriell storhet','riktad sträcka','ekvivalensklass','polygonmetoden','parallellogrammetoden','vektoraddition','vektorsubtraktion','resultant','parallella vektorer','multiplikation med tal','kommutativa lagen'] },
              { num: '4.2', title: 'Basvektorer och vektorkoordinater', description: 'Basvektorer, ON-bas och koordinater, räkning koordinat för koordinat, parallella vektorer som u = kv, ortsvektorer, vektorn mellan två punkter och längden med Pythagoras sats.', href: null, icon: null, keywords: ['vektor','vektorer','basvektorer','bas','on-bas','ortonormerad','koordinater','komponenter','komposanter','koordinatform','parallella vektorer','ortsvektor','vektor mellan två punkter','längd','belopp','norm','pythagoras sats'] },
            ],
          },
        },
      },
    },
  },
};

// ═══════════════════════════════════════════════════════════════════════
// Matematik nivå 1b — HÄRLEDD ur Matematik nivå 1c.
//
// Nästan alla genomgångar i 1b är IDENTISKA med 1c och delas därför på
// riktigt: katalogposterna (titel, beskrivning, nyckelord) kopieras härifrån
// vid sidladdning, och innehållet (teori-md, övningar, exit tickets,
// visualiseringar) slås upp via aliaskartan window.MA1B_ALIAS
// (ma1b-id → ma1c-id). En ändring i ett delat 1c-avsnitt slår alltså
// automatiskt igenom i 1b — redigera ALDRIG delade 1b-avsnitt separat.
//
// MA1B_SPEC nedan är HELA definitionen av 1b:
//   • 'alla'            — kapitlet delas rakt av med 1c (alla avsnitt).
//   • '3.2' (sträng)    — kopiera 1c-avsnittet med num 3.2; nytt nummer
//                         sätts av positionen i listan (ordningen får
//                         alltså skilja sig från 1c).
//   • { fran: '3.S', egenTeori: true }
//                       — katalogposten kopieras från 1c men teorin är en
//                         EGEN md-fil (ma1b-<nytt num>.md) — används för
//                         kapitelsammanfattningar som skiljer sig åt.
//   • { title: … }      — helt eget 1b-avsnitt (egen md, egna övningar och
//                         exit tickets under ma1b-id).
//
// Skillnader mot 1c (2026-08-14): trigonometri + vektorer (kap 6) och
// "Parallella och vertikala linjer samt allmän form" (1c 4.6) och
// "Vinkelräta linjer" (1c 4.7, fördjupning, tillagd 2026-10-16) utgår;
// "KPI och index" (3.4) och "Tolka och granska tabeller och diagram" (5.1)
// tillkommer. Kapitel 3/4/5 får egna sammanfattningar.
// ═══════════════════════════════════════════════════════════════════════
window.MA1B_ALIAS = {};
(function () {
  const ma1c = window.KATALOG['Matematik'].courses['Matematik nivå 1c'];
  const kopia = (o) => JSON.parse(JSON.stringify(o));

  // Avsnitt som bara finns i 1b — teori i data/teori/ma1b-<num>.md,
  // övningar/exit tickets under ma1b-id i data/ovningar.js/exittickets.js.
  const NYA = {
    kpi: {
      title: 'KPI och index',
      description: 'Indextal jämför värden med ett basår — konsumentprisindex mäter prisläget, och med index räknar vi om priser och löner mellan olika år.',
      href: null, icon: null,
      keywords: ['procent','index','indextal','basår','basåret','kpi','konsumentprisindex','inflation','prisutveckling','real','reallön','jämföra priser'],
    },
    tolkaDiagram: {
      title: 'Tolka och granska tabeller och diagram',
      description: 'Läs av tabeller, stapel-, cirkel- och linjediagram — och avslöja vilseledande diagram med avhuggna axlar och missvisande skalor.',
      href: null, icon: null,
      keywords: ['statistik','tabell','tabeller','diagram','stapeldiagram','cirkeldiagram','linjediagram','frekvenstabell','relativ frekvens','vilseledande diagram','avhuggen axel','tolka','granska','källkritik'],
    },
  };

  const MA1B_SPEC = [
    { kapitel: 'Aritmetik', sektioner: 'alla' },
    { kapitel: 'Algebra och ekvationer', sektioner: 'alla' },
    { kapitel: 'Procentuella förändringar',
      intro: 'Procent i praktiken — från promille och ppm till förändringsfaktorer som gör upprepade höjningar och sänkningar till en enda multiplikation. Med indextal jämför vi priser och löner över tid, och kapitlet avslutas med privatekonomi: sparande, lån och ränta.',
      sektioner: ['3.1', '3.2', '3.3', NYA.kpi, '3.4', '3.5',
                  { fran: '3.S', egenTeori: true }, '3.A'] },
    { kapitel: 'Räta linjer och funktioner',
      sektioner: ['4.1', '4.2', '4.3', '4.4', '4.5', '4.8', '4.9', '4.10',
                  '4.11', '4.12', { fran: '4.S', egenTeori: true }, '4.A'] },
    { kapitel: 'Statistik och sannolikhetslära',
      intro: 'Att dra slutsatser av data — vi börjar med att tolka och granska tabeller och diagram, och går vidare till undersökningar, urval och felkällor, felmarginaler och skillnaden mellan korrelation och kausalitet. Sedan sannolikhetslärans grunder: den klassiska definitionen, experiment, produktregeln, träddiagram och komplementhändelser.',
      sektioner: [NYA.tolkaDiagram, '5.1', '5.2', '5.3', '5.4', '5.5',
                  '5.6', '5.7', '5.8', { fran: '5.S', egenTeori: true }] },
  ];

  const chapters = {};
  MA1B_SPEC.forEach((kap, ki) => {
    const src = ma1c.chapters[kap.kapitel];
    if (!src) throw new Error('MA1B_SPEC: kapitlet "' + kap.kapitel + '" finns inte i 1c');
    const nr = ki + 1;
    const items = kap.sektioner === 'alla'
      ? src.sections.map((s) => String(s.num))
      : kap.sektioner;
    let lopnr = 0;
    const sections = items.map((item) => {
      const spec = (typeof item === 'string') ? { fran: item } : item;
      let sec;
      if (spec.fran) {
        const srcSec = src.sections.find((s) => String(s.num) === spec.fran);
        if (!srcSec) throw new Error('MA1B_SPEC: hittar inte 1c-avsnittet ' + spec.fran);
        sec = kopia(srcSec);
      } else {
        sec = kopia(spec);
      }
      // Specialavsnitt (K.S, K.E, K.A avancerade exempel) behåller sin
      // bokstav; övriga numreras löpande efter positionen i listan.
      const suffix = spec.fran && /\.(S|E|A)$/.test(spec.fran)
        ? spec.fran.split('.')[1] : null;
      sec.num = suffix ? nr + '.' + suffix : nr + '.' + (++lopnr);
      if (spec.fran && !spec.egenTeori) {
        window.MA1B_ALIAS['ma1b-' + sec.num] = 'ma1c-' + spec.fran;
      }
      return sec;
    });
    chapters[kap.kapitel] = { number: nr, intro: kap.intro || src.intro, sections };
  });

  // Platshållaren i kurslistan ovan fylls här — ordningen (1c, 1b, 2c)
  // bevaras eftersom nyckeln redan finns.
  window.KATALOG['Matematik'].courses['Matematik nivå 1b'] = {
    label: 'Matematik nivå 1b',
    intro: {
      tagline: 'Gymnasiets första matematiknivå för dig som läser samhällsvetenskap eller ekonomi.',
      paragraphs: [
        'Matematik nivå 1b lägger grunden för gymnasiets matematik och riktar sig framför allt till Samhällsvetenskapsprogrammet och Ekonomiprogrammet. Vi börjar med aritmetiken — talmängder, bråk, potenser och prioriteringsregler — och bygger vidare mot algebra och ekvationslösning, procentuella förändringar med index och privatekonomi, räta linjer och funktioner samt statistik och sannolikhetslära.',
        'Fokus ligger på att förstå varför metoderna fungerar — inte bara på att räkna rätt. Varje avsnitt har en teorigenomgång med exempel, övningsuppgifter i tre nivåer och en snabbkoll som visar att du hängt med.',
      ],
      bullets: [
        'Du lär dig: taluppfattning, algebra, procent och funktioner',
        'Du tränar på: ekvationslösning, procenträkning och problemlösning',
        'Du möter: index, statistik och sannolikhetslära',
      ],
    },
    chapters,
  };
})();

// ═══════════════════════════════════════════════════════════════════════
// Matematik nivå 2b — HÄRLEDD ur Matematik nivå 2c.
//
// Samma mekanism som 1b/1c ovan: katalogposterna kopieras härifrån vid
// sidladdning, och innehållet (teori-md, övningar, exit tickets,
// visualiseringar) slås upp via aliaskartan window.MA2B_ALIAS
// (ma2b-id → ma2c-id). En ändring i ett delat 2c-avsnitt slår alltså
// automatiskt igenom i 2b — redigera ALDRIG delade 2b-avsnitt separat.
//
// MA2B_SPEC följer MA1B_SPEC-formatet, med ett tillägg: en spec-post med
// fran: får sätta description/keywords som SKRIVER ÖVER 2c-postens (används
// när 2c-texten nämner stoff som utgår i 2b).
//
// Skillnader mot 2c (2026-08-30): "Rotekvationer" (2c 2.8) och "Logaritmer
// med andra baser" (2c 5.6) utgår — båda ligger sist i sina kapitel, så
// ingen omnumrering behövs. Inga egna 2b-avsnitt tillkommer. Kapitel 2 och
// 5 får egna sammanfattningar (ma2b-2.S, ma2b-5.S) utan de strukna
// momenten.
// ═══════════════════════════════════════════════════════════════════════
window.MA2B_ALIAS = {};
(function () {
  const ma2c = window.KATALOG['Matematik'].courses['Matematik nivå 2c'];
  const kopia = (o) => JSON.parse(JSON.stringify(o));

  const MA2B_SPEC = [
    { kapitel: 'Linjära ekvationssystem', sektioner: 'alla' },
    { kapitel: 'Algebra och andragradsekvationer',
      intro: 'Kvadrerings- och konjugatreglerna snabbar upp algebran — framlänges för att utveckla, baklänges för att faktorisera. Sedan knäcker vi andragradsekvationerna: nollproduktmetoden, *pq*-formeln och *abc*-formeln, diskriminantens besked om antalet lösningar och problemlösning där svaren ska tolkas.',
      sektioner: ['2.1', '2.2', '2.3', '2.4', '2.5', '2.6', '2.7',
                  { fran: '2.S', egenTeori: true,
                    description: 'Kvadrerings- och konjugatreglerna, *pq*-formeln och diskriminanten — kapitlets begrepp, formler och metoder komprimerat inför provet.' }] },
    { kapitel: 'Andragradsfunktioner', sektioner: 'alla' },
    { kapitel: 'Geometri', sektioner: 'alla' },
    { kapitel: 'Logaritmer',
      intro: 'Nyckeln till x i exponenten — potensekvationer löses med rötter, men exponentialekvationer kräver tiologaritmer. Vi definierar lg, härleder logaritmlagarna och använder dem på tillämpningar med ränta och tillväxt.',
      sektioner: ['5.1', '5.2', '5.3', '5.4', '5.5',
                  { fran: '5.S', egenTeori: true }] },
    { kapitel: 'Statistik', sektioner: 'alla' },
  ];

  const chapters = {};
  MA2B_SPEC.forEach((kap, ki) => {
    const src = ma2c.chapters[kap.kapitel];
    if (!src) throw new Error('MA2B_SPEC: kapitlet "' + kap.kapitel + '" finns inte i 2c');
    const nr = ki + 1;
    const items = kap.sektioner === 'alla'
      ? src.sections.map((s) => String(s.num))
      : kap.sektioner;
    let lopnr = 0;
    const sections = items.map((item) => {
      const spec = (typeof item === 'string') ? { fran: item } : item;
      let sec;
      if (spec.fran) {
        const srcSec = src.sections.find((s) => String(s.num) === spec.fran);
        if (!srcSec) throw new Error('MA2B_SPEC: hittar inte 2c-avsnittet ' + spec.fran);
        sec = kopia(srcSec);
        if (spec.description) sec.description = spec.description;
        if (spec.keywords) sec.keywords = kopia(spec.keywords);
      } else {
        sec = kopia(spec);
      }
      // Specialavsnitt (K.S, K.E, K.A avancerade exempel) behåller sin
      // bokstav; övriga numreras löpande efter positionen i listan.
      const suffix = spec.fran && /\.(S|E|A)$/.test(spec.fran)
        ? spec.fran.split('.')[1] : null;
      sec.num = suffix ? nr + '.' + suffix : nr + '.' + (++lopnr);
      if (spec.fran && !spec.egenTeori) {
        window.MA2B_ALIAS['ma2b-' + sec.num] = 'ma2c-' + spec.fran;
      }
      return sec;
    });
    chapters[kap.kapitel] = { number: nr, intro: kap.intro || src.intro, sections };
  });

  window.KATALOG['Matematik'].courses['Matematik nivå 2b'] = {
    label: 'Matematik nivå 2b',
    intro: {
      tagline: 'Matematikens andra nivå för dig som läser samhällsvetenskap eller ekonomi.',
      paragraphs: [
        'Matematik nivå 2b bygger vidare på nivå 1b och riktar sig framför allt till Samhällsvetenskapsprogrammet och Ekonomiprogrammet. Vi lär oss lösa linjära ekvationssystem med grafiska och algebraiska metoder, knäcker andragradsekvationer med nollproduktmetoden och *pq*-formeln, och undersöker andragradsfunktionernas parabler. Geometrikapitlet tränar det matematiska hantverket — satser, bevis, likformighet och kongruens — innan logaritmerna gör det möjligt att lösa ekvationer med x i exponenten. Nivån avslutas med statistik: spridningsmått, standardavvikelse, normalfördelning och regression.',
        'Fokus ligger på att förstå varför metoderna fungerar — inte bara på att räkna rätt. Varje avsnitt har en teorigenomgång med exempel, övningsuppgifter i tre nivåer och en snabbkoll som visar att du hängt med.',
      ],
      bullets: [
        'Du lär dig: ekvationssystem, andragradsekvationer och logaritmer',
        'Du tränar på: algebraiska metoder, geometriska bevis och problemlösning',
        'Du möter: andragradsfunktioner, normalfördelning och regression',
      ],
    },
    chapters,
  };
})();

// ═══════════════════════════════════════════════════════════════════════
// Matematik fortsättning nivå 1b (Ma3b) — HÄRLEDD ur nivå 1c (Ma3c).
//
// Samma mekanism som 1b/1c och 2b/2c ovan: katalogposterna kopieras härifrån
// vid sidladdning, och innehållet (teori-md, övningar, exit tickets,
// visualiseringar) slås upp via aliaskartan window.MA3B_ALIAS
// (ma3b-id → ma3c-id). En ändring i ett delat ma3c-avsnitt slår alltså
// automatiskt igenom i ma3b — redigera ALDRIG delade ma3b-avsnitt separat.
//
// MA3B_SPEC följer MA2B_SPEC-formatet, med två tillägg för kapitel:
//   • namn:  — kapitlets namn i 3b när det skiljer sig från 3c-kapitlets
//              (kapitel: anger då fortfarande KÄLLkapitlet i 3c).
//   • kapitel: null — ett helt eget 3b-kapitel utan källa i 3c (namn:,
//              intro: och sektioner: med bara egna avsnitt krävs).
//
// Skillnader mot 3c (2026-10-17, efter ämnesplanen för Gy25 och
// innehållsförteckningarna i Origo 3b/3c): 3b har "Metoder för linjär
// optimering" och "Begreppet geometrisk summa" i stället för 3c:s
// absolutbelopp och trigonometri. Kapitel 2 inleds därför med två egna
// avsnitt om linjär optimering, 3c:s "Deriverbarhet och absolutbelopp"
// (2.5) ersätts av ett eget avsnitt utan absolutbelopp, och kapitel 6
// (trigonometri) ersätts av ett eget kapitel om geometrisk summa. Kapitel
// 2 får en egen sammanfattning. Kapitel 1, 3, 4 och 5 delas rakt av.
// ═══════════════════════════════════════════════════════════════════════
window.MA3B_ALIAS = {};
(function () {
  const ma3c = window.KATALOG['Matematik'].courses['Matematik fortsättning nivå 1c'];
  const kopia = (o) => JSON.parse(JSON.stringify(o));

  // Avsnitt som bara finns i 3b — teori i data/teori/ma3b-<num>.md,
  // övningar/exit tickets under ma3b-id i data/ovningar.js/exittickets.js.
  const NYA = {
    olikheter: {
      title: 'Olikheter och system av olikheter',
      description: 'Repetera räta linjens ekvation och ekvationssystem, och beskriv områden i koordinatsystemet med olikheter. En linje delar planet i två halvplan.',
      href: null, icon: null,
      keywords: ['linjär optimering','olikheter','olikhet med två variabler','system av olikheter','halvplan','område','räta linjens ekvation','ekvationssystem','skärningspunkt','koordinatsystem','skugga'],
    },
    linjarOptimering: {
      title: 'Linjär optimering',
      description: 'Bivillkor ger ett tillåtet område, och målfunktionens största eller minsta värde finns alltid i ett av områdets hörn.',
      href: null, icon: null,
      keywords: ['linjär optimering','optimering','målfunktion','bivillkor','tillåtet område','hörnpunkt','hörnpunktsmetoden','nivålinje','största värde','minsta värde','vinst','olikheter'],
    },
    deriverbarhet: {
      title: 'Kontinuitet och deriverbarhet',
      description: 'Kontinuerliga och diskontinuerliga funktioner, och varför en funktion inte är deriverbar i en hörnpunkt eller där grafen gör ett hopp.',
      href: null, icon: null,
      keywords: ['derivata','deriverbarhet','villkor för deriverbarhet','kontinuerlig','diskontinuerlig','hörnpunkt','hörn','tangent','språng'],
    },
    talfoljder: {
      title: 'Talföljder och mönster',
      description: 'En talföljd är tal i en bestämd ordning. Beskriv den med en formel för det n:te elementet, och känn igen aritmetiska och geometriska mönster.',
      href: null, icon: null,
      keywords: ['geometrisk summa','talföljd','talföljder','mönster','element','an','formel för n:te elementet','aritmetisk talföljd','differens','rekursiv'],
    },
    geometriskaTalfoljder: {
      title: 'Geometriska talföljder',
      description: 'Varje element är det föregående gånger kvoten k. Det n:te elementet ges av aₙ = a₁ · kⁿ⁻¹, och tillväxt i procent bildar en geometrisk talföljd.',
      href: null, icon: null,
      keywords: ['geometrisk summa','geometrisk talföljd','kvot','förändringsfaktor','exponentiell tillväxt','an = a1 k^(n-1)','procentuell förändring','ränta på ränta'],
    },
    nuvarde: {
      title: 'Nuvärde',
      description: 'Vad är en framtida summa värd i dag? Dela det framtida beloppet med förändringsfaktorn upphöjd till antalet år.',
      href: null, icon: null,
      keywords: ['geometrisk summa','nuvärde','slutvärde','ränta','ränta på ränta','diskontera','förändringsfaktor','privatekonomi','sparande'],
    },
    geometriskSumma: {
      title: 'Geometrisk summa',
      description: 'Summan av de n första elementen i en geometrisk talföljd ges av sₙ = a₁(kⁿ − 1)/(k − 1), som används vid regelbundet sparande.',
      href: null, icon: null,
      keywords: ['geometrisk summa','summaformel','geometrisk talföljd','kvot','sparande','månadssparande','insättningar','slutvärde','privatekonomi'],
    },
    annuitetslan: {
      title: 'Annuitetslån',
      description: 'Med ett annuitetslån betalar man lika mycket varje gång. Beloppet bestäms med en geometrisk summa av alla betalningarnas nuvärden.',
      href: null, icon: null,
      keywords: ['geometrisk summa','annuitetslån','annuitet','lån','amortering','ränta','rak amortering','nuvärde','bolån','privatekonomi'],
    },
    sammanfattning6: {
      title: 'Sammanfattning',
      description: 'Talföljder, geometrisk summa, nuvärde och annuitetslån: kapitlets begrepp, formler och metoder komprimerat inför provet.',
      href: null, icon: null, num: '6.S',
      keywords: ['sammanfattning','repetition','prov','provkoll','formler','geometrisk summa','geometrisk talföljd','nuvärde','annuitetslån'],
    },
  };

  const MA3B_SPEC = [
    { kapitel: 'Rationella uttryck och gränsvärden', sektioner: 'alla' },
    { kapitel: 'Derivatan', namn: 'Linjär optimering och derivatan',
      intro: 'Kapitlet börjar med linjär optimering: olikheter med två variabler beskriver områden i koordinatsystemet, och målfunktionens största eller minsta värde finns i ett av områdets hörn. Sedan närmar vi oss derivatan stegvis, med sekantens medellutning, tangentens lutning i en punkt och derivatans definition som ett gränsvärde, och avslutar med när en funktion är deriverbar.',
      sektioner: [NYA.olikheter, NYA.linjarOptimering, '2.1', '2.2', '2.3', '2.4',
                  NYA.deriverbarhet,
                  { fran: '2.S', egenTeori: true,
                    description: 'Linjär optimering, sekant, tangent och derivatans definition: kapitlets begrepp, formler och metoder komprimerat inför provet.',
                    keywords: ['sammanfattning','repetition','prov','provkoll','formler','linjär optimering','derivata','derivatans definition','sekant','tangent'] }] },
    { kapitel: 'Deriveringsregler', sektioner: 'alla' },
    { kapitel: 'Kurvor och extremvärden', sektioner: 'alla' },
    { kapitel: 'Integraler', sektioner: 'alla' },
    { kapitel: null, namn: 'Geometrisk summa',
      intro: 'Talföljder är tal i en bestämd ordning. I en geometrisk talföljd multipliceras varje element med samma kvot, precis som ett belopp som växer med samma procentsats varje år. Vi bestämmer element och summor i geometriska talföljder och använder dem i privatekonomin: nuvärde, regelbundet sparande och annuitetslån.',
      sektioner: [NYA.talfoljder, NYA.geometriskaTalfoljder, NYA.nuvarde,
                  NYA.geometriskSumma, NYA.annuitetslan, NYA.sammanfattning6] },
  ];

  const chapters = {};
  MA3B_SPEC.forEach((kap, ki) => {
    const src = kap.kapitel ? ma3c.chapters[kap.kapitel] : null;
    if (kap.kapitel && !src) throw new Error('MA3B_SPEC: kapitlet "' + kap.kapitel + '" finns inte i 3c');
    const nr = ki + 1;
    const items = kap.sektioner === 'alla'
      ? src.sections.map((s) => String(s.num))
      : kap.sektioner;
    let lopnr = 0;
    const sections = items.map((item) => {
      const spec = (typeof item === 'string') ? { fran: item } : item;
      let sec;
      if (spec.fran) {
        const srcSec = src.sections.find((s) => String(s.num) === spec.fran);
        if (!srcSec) throw new Error('MA3B_SPEC: hittar inte 3c-avsnittet ' + spec.fran);
        sec = kopia(srcSec);
        if (spec.description) sec.description = spec.description;
        if (spec.keywords) sec.keywords = kopia(spec.keywords);
      } else {
        sec = kopia(spec);
      }
      // Specialavsnitt (K.S, K.E, K.A avancerade exempel) behåller sin
      // bokstav; övriga numreras löpande efter positionen i listan.
      const kalla = spec.fran || spec.num;
      const suffix = kalla && /\.(S|E|A)$/.test(kalla) ? kalla.split('.')[1] : null;
      sec.num = suffix ? nr + '.' + suffix : nr + '.' + (++lopnr);
      if (spec.fran && !spec.egenTeori) {
        window.MA3B_ALIAS['ma3b-' + sec.num] = 'ma3c-' + spec.fran;
      }
      return sec;
    });
    chapters[kap.namn || kap.kapitel] = { number: nr, intro: kap.intro || src.intro, sections };
  });

  window.KATALOG['Matematik'].courses['Matematik fortsättning nivå 1b'] = {
    label: 'Matematik fortsättning nivå 1b',
    intro: {
      tagline: 'Matematikens tredje nivå för dig som läser samhällsvetenskap eller ekonomi: derivata, integraler och geometrisk summa.',
      paragraphs: [
        'Matematik fortsättning nivå 1b (Ma3b) tar dig vidare in i analysen och riktar sig framför allt till Samhällsvetenskapsprogrammet och Ekonomiprogrammet. Vi börjar med rationella uttryck och gränsvärden. Linjär optimering visar hur man hittar det bästa valet när resurserna är begränsade, och sedan introduceras derivatan som en kurvas lutning i en punkt, först grafiskt med sekanter och tangenter, sedan via definitionen och de deriveringsregler som gör räknandet snabbt. Med derivatan undersöker vi funktioners grafer och löser extremvärdesproblem, och med integralerna beräknar vi areor och totala förändringar. Nivån avslutas med geometriska talföljder och summor, som används i privatekonomin för nuvärde, sparande och annuitetslån.',
        'Fokus ligger på att förstå varför metoderna fungerar, inte bara på att räkna rätt. Varje avsnitt har en teorigenomgång med exempel, övningsuppgifter i tre nivåer och en snabbkoll som visar att du hängt med.',
      ],
      bullets: [
        'Du lär dig: derivator, integraler och geometriska summor',
        'Du tränar på: deriveringsregler, extremvärdesproblem och linjär optimering',
        'Du möter: gränsvärden, nuvärde och annuitetslån',
      ],
    },
    chapters,
  };
})();

// ═══════════════════════════════════════════════════════════════════════
// Kraftmoment i BÅDE Fysik nivå 1 och Fysik nivå 2 (infört 2026-10-01).
//
// Med Gy25 flyttade kraftmomentet från Fysik 2 till Fysik nivå 1. Avsnitten
// ligger kvar i Fysik nivå 2 (fy2-1.1–1.3) för dem som läser den gamla
// kursen Fysik 2, och DELAS med Fysik nivå 1 kapitel 3 (Krafter) på samma
// sätt som Matematik 1b delar med 1c: katalogposten kopieras härifrån och
// innehållet (teori-md, övningar, exit tickets, övningsblad,
// visualiseringar) slås upp via aliaskartan window.FY1_ALIAS
// (fy1-id → fy2-id). Redigera ALLTID fy2-filerna — skapa aldrig egna
// fy1-3.11/3.12/3.13-poster i data/teori, ovningar.js eller exittickets.js.
//
// Posterna läggs SIST i kapitlet (före Enhetskoll och Sammanfattning), så
// att inga befintliga fy1-adresser numreras om. Fältet `delad` på en post
// betyder "innehållet ägs av detta id": section-nav.js hoppar då över posten
// (simuleringssidan ska peka på sitt egentliga avsnitt i nivå 2), och
// sökrutan ger den bara en teorirad, ingen dubblerad simuleringsrad.
// ═══════════════════════════════════════════════════════════════════════
window.FY1_ALIAS = {};
(function () {
  const fy1 = window.KATALOG['Fysik'].courses['Fysik nivå 1'];
  const fy2 = window.KATALOG['Fysik'].courses['Fysik nivå 2'];
  const kopia = (o) => JSON.parse(JSON.stringify(o));
  const DELADE = [
    { kapitel: 'Krafter', fran: { kapitel: 'Rörelse och krafter', num: ['1.1', '1.2', '1.3'] } },
  ];
  for (const d of DELADE) {
    const mal = fy1.chapters[d.kapitel];
    const src = fy2.chapters[d.fran.kapitel];
    const kap = mal.number;
    // Sista vanliga avsnittsnumret i kapitlet (hoppar över K.E och K.S).
    let n = Math.max(...mal.sections
      .map((s) => String(s.num).split('.')[1])
      .filter((t) => /^\d+$/.test(t))
      .map(Number));
    const nya = d.fran.num.map((num) => {
      const sec = kopia(src.sections.find((s) => String(s.num) === num));
      n += 1;
      sec.num = kap + '.' + n;
      sec.delad = 'fy2-' + num;
      window.FY1_ALIAS['fy1-' + sec.num] = sec.delad;
      return sec;
    });
    const forst = mal.sections.findIndex((s) => /\.(E|S)$/.test(String(s.num)));
    mal.sections.splice(forst < 0 ? mal.sections.length : forst, 0, ...nya);
  }
})();

// ═══════════════════════════════════════════════════════════════════════
// Matematik nivå 1a — EGEN kurs för yrkesprogrammen (påbörjad 2026-12-05,
// lanserad 2026-12-09). Styrdokument: .claude/ma1a/PLAN.md.
//
// Till skillnad från 1b är 1a INTE härledd: genomgångarna är egna
// (data/teori/ma1a-*.md), eftersom nivån är lägre och nästan varje
// tillämpningsuppgift finns i en variant per yrkesprogram (se
// data/program-1a.js). Ett avsnitt delas med 1c bara när det passar rakt
// av; då står { fran: 'ma1c-1.11' } i listan och aliaset hamnar i
// window.MA1A_ALIAS (ma1a-id → källid). Redigera aldrig ett delat avsnitt
// "för 1a".
//
// ═══════════════════════════════════════════════════════════════════════
window.MA1A_ALIAS = {};
(function () {
  const A = (num, title, description, keywords, extra) =>
    Object.assign({ num, title, description, href: null, icon: null, keywords }, extra || {});
  const KAPITEL = [
    { namn: 'Tal och beräkningar',
      intro: 'Talen och räknesätten som allt annat bygger på: decimaltal, negativa tal, bråk, förhållanden och tiopotenser. Du lär dig också att avrunda, göra överslag och avgöra om ett svar är rimligt.',
      avsnitt: [
        A('1.1', 'Positionssystemet och tal i decimalform', 'Siffrornas värde efter sin plats, tal i decimalform och att räkna med dem i vardag och arbete.', ['tal','decimaltal','decimalform','positionssystemet','tiondel','hundradel','tusendel','storleksordning']),
        A('1.2', 'Negativa tal och prioriteringsregler', 'Räkna med negativa tal och i rätt ordning: parenteser, potenser, multiplikation och division före addition och subtraktion.', ['negativa tal','minus','tallinje','prioriteringsregler','räkneordning','parenteser']),
        A('1.3', 'Avrundning, överslag och rimlighet', 'Avrunda till lagom noggrannhet, räkna överslag i huvudet och bedöm om ett svar är rimligt.', ['avrundning','överslag','rimlighet','uppskatta','noggrannhet','huvudräkning']),
        A('1.4', 'Bråk i vardag och arbete', 'Bråk som del av en helhet, förlänga och förkorta, och räkna med bråk i recept, mått och arbetstid.', ['bråk','täljare','nämnare','förlänga','förkorta','del av','blandad form']),
        A('1.5', 'Förhållande och blandningar', 'Förhållanden som 1:4 i recept, betong, färg och hårfärg, och hur man skalar upp en blandning.', ['förhållande','blandning','blandningsförhållande','proportion','recept','späda','koncentration']),
        A('1.6', 'Potenser och tiopotenser', 'Upprepad multiplikation skriven som potens, och tiopotenser för stora och små tal.', ['potens','exponent','bas','tiopotens','kvadrat','kubik']),
        A('1.7', 'Prefix och stora och små tal', 'Kilo, mega, milli och mikro: prefix och grundpotensform för tal som är mycket stora eller mycket små.', ['prefix','kilo','mega','giga','milli','mikro','grundpotensform','stora tal','små tal']),
        { fran: 'ma1c-1.11' },
        A('1.S', 'Sammanfattning', 'Kapitlets begrepp och metoder i kort form inför provet.', ['sammanfattning','repetition','prov','tal','bråk','förhållande','potenser','prefix']),
      ] },
    { namn: 'Mätning och enheter',
      intro: 'Att mäta och räkna med mått är vardag i nästan alla yrken. Kapitlet tar upp längd, massa, tid, area och volym, sammansatta enheter som km/h och kr/kg, mätosäkerhet och hur man använder tabeller, manualer och tumregler.',
      avsnitt: [
        A('2.1', 'Längd, massa och tid', 'Enheter för längd, massa och tid och hur man byter mellan dem.', ['enheter','längd','massa','tid','meter','kilogram','gram','omvandla enheter','byta enhet']),
        A('2.2', 'Area- och volymenheter, liter och kubikmeter', 'Kvadratmeter, kubikmeter och liter, och varför man multiplicerar med 100 och 1 000 när man byter enhet.', ['area','volym','enheter','kvadratmeter','kubikmeter','liter','deciliter','omvandla enheter']),
        A('2.3', 'Sammansatta enheter: hastighet, jämförpris, förbrukning', 'Enheter som km/h, kr/kg och liter per mil, och hur man räknar med dem.', ['sammansatta enheter','hastighet','jämförpris','förbrukning','kr/kg','km/h','liter per mil','pris per enhet']),
        A('2.4', 'Mäta, mätverktyg och mätosäkerhet', 'Att mäta med rätt verktyg, läsa av en skala och ta hänsyn till att varje mätning har en osäkerhet.', ['mäta','mätverktyg','skjutmått','tumstock','mätosäkerhet','noggrannhet','avläsning','felkällor']),
        A('2.5', 'Tumregler, tabeller, manualer och mallar', 'Använda tumregler, tabeller och manualer i arbetet, och avgöra när en tumregel räcker.', ['tumregel','tabell','manual','mall','avläsa tabell','dosering','instruktion']),
        A('2.6', 'Mått och tal genom historien', 'Aln, tum och famn: hur mått och talsystem har vuxit fram i olika kulturer, och varför vi i dag har SI-systemet.', ['historia','mått','aln','tum','famn','talsystem','si-systemet','romerska siffror']),
        A('2.S', 'Sammanfattning', 'Kapitlets enheter, omvandlingar och metoder i kort form inför provet.', ['sammanfattning','repetition','prov','enheter','omvandla enheter','mätosäkerhet']),
      ] },
    { namn: 'Formler och ekvationer',
      intro: 'Formler finns överallt i arbetslivet: för lön, materialåtgång, dosering och värme. Här lär du dig att sätta in värden i en formel, teckna och förenkla uttryck, lösa ekvationer och använda dem för att lösa problem.',
      avsnitt: [
        A('3.1', 'Formler i arbetslivet: sätta in värden', 'Att sätta in värden i en formel och räkna ut det man söker, med formler från olika yrken.', ['formel','formler','sätta in värden','insättning','variabel','uttryck']),
        A('3.2', 'Teckna och förenkla uttryck', 'Skriva en situation som ett uttryck med variabler och förenkla det genom att slå ihop termer.', ['uttryck','teckna uttryck','förenkla','variabel','term','algebra']),
        A('3.3', 'Parenteser och faktorisering', 'Multiplicera in i parenteser och bryta ut en gemensam faktor.', ['parentes','multiplicera in','faktorisera','bryta ut','faktor','algebra']),
        A('3.4', 'Ekvationslösningens grunder', 'Vad en ekvation är och hur man löser den genom att göra samma sak i båda led.', ['ekvation','ekvationer','lösa ekvation','båda led','obekant','pröva']),
        A('3.5', 'Ekvationer med parenteser och variabler i båda led', 'Ekvationer där den obekanta står på båda sidor eller inuti en parentes.', ['ekvation','ekvationer','parentes','variabler i båda led','lösa ekvation']),
        A('3.6', 'Problemlösning med ekvationer', 'Att ställa upp en ekvation ur en textuppgift och lösa den.', ['problemlösning','ekvation','textuppgift','ställa upp ekvation']),
        A('3.7', 'Lösa ut en variabel ur en formel', 'Skriva om en formel så att den storhet man söker står ensam.', ['formel','lösa ut','skriva om formel','variabel']),
        A('3.8', 'Mönster och generella samband', 'Hitta mönster i talföljder och figurer och beskriva dem med en formel.', ['mönster','talföljd','generellt samband','formel','figurmönster']),
        A('3.S', 'Sammanfattning', 'Kapitlets formler, uttryck och ekvationsmetoder i kort form inför provet.', ['sammanfattning','repetition','prov','formler','uttryck','ekvationer']),
      ] },
    { namn: 'Procent',
      intro: 'Procent är matematiken som syns mest i vardagen: rabatter, moms, påslag, löneökningar och prisindex. Kapitlet går från andelar och procentenheter till förändringsfaktorer, förändringar i flera steg och KPI.',
      avsnitt: [
        A('4.1', 'Procent: delen, det hela och andelen', 'Räkna ut delen, det hela eller andelen när två av dem är kända.', ['procent','andel','delen','det hela','procentform','hundradel']),
        A('4.2', 'Promille, ppm och procentenheter', 'Promille och ppm för små andelar, och skillnaden mellan procent och procentenheter.', ['promille','ppm','procentenheter','andel','procent']),
        A('4.3', 'Förändringsfaktor', 'Ökningar och minskningar i procent som en enda multiplikation med förändringsfaktorn.', ['procent','förändringsfaktor','ökning','minskning','procentuell förändring','nytt värde','gammalt värde']),
        A('4.4', 'Moms, rabatt och påslag', 'Räkna med moms, rabatt och påslag, både framåt och bakåt.', ['procent','moms','rabatt','påslag','pris','förändringsfaktor','pris utan moms']),
        A('4.5', 'Förändringar i flera steg och tillbaka till ursprunget', 'Flera procentuella förändringar efter varandra, och hur man räknar ut det ursprungliga värdet.', ['procent','förändringsfaktor','flera förändringar','upprepade förändringar','ursprungligt värde']),
        A('4.6', 'Index och KPI', 'Indextal jämför värden med ett basår, och konsumentprisindex mäter hur priserna förändras.', ['index','indextal','basår','kpi','konsumentprisindex','inflation','reallön']),
        A('4.S', 'Sammanfattning', 'Kapitlets procentbegrepp och metoder i kort form inför provet.', ['sammanfattning','repetition','prov','procent','förändringsfaktor','moms','index']),
      ] },
    { namn: 'Privatekonomi',
      intro: 'Att få pengarna att räcka: lön och skatt, budget, sparande, lån och ränta. Kapitlet tar också upp kalkylprogram och hur man granskar erbjudanden som avbetalningar och sms-lån.',
      avsnitt: [
        A('5.1', 'Lön, skatt och budget', 'Bruttolön, nettolön och skatt, och hur man gör en budget som går ihop.', ['privatekonomi','lön','bruttolön','nettolön','skatt','budget','timlön','ob-tillägg']),
        A('5.2', 'Sparande och ränta på ränta', 'Hur ett sparande växer när räntan läggs till år efter år.', ['privatekonomi','sparande','ränta','ränta på ränta','förändringsfaktor','fondsparande']),
        A('5.3', 'Lån, ränta och amortering', 'Vad ett lån kostar: ränta, amortering och månadskostnad.', ['privatekonomi','lån','ränta','amortering','räntekostnad','månadskostnad','billån']),
        A('5.4', 'Ränta och amortering i kalkylprogram', 'Att göra en sparplan eller en lånetabell i ett kalkylprogram med formler och kopiering.', ['kalkylprogram','kalkylblad','excel','formler','sparande','lån','amortering','digitala verktyg']),
        A('5.5', 'Avbetalning, sms-lån och effektiv ränta', 'Granska erbjudanden kritiskt: avgifter, avbetalning och effektiv ränta.', ['privatekonomi','avbetalning','sms-lån','effektiv ränta','avgift','kritisk granskning','kredit']),
        A('5.S', 'Sammanfattning', 'Kapitlets begrepp om lön, sparande och lån i kort form inför provet.', ['sammanfattning','repetition','prov','privatekonomi','ränta','lån','budget']),
      ] },
    { namn: 'Funktioner och modeller',
      intro: 'Grafer och funktioner beskriver hur en storhet beror på en annan, till exempel hur kostnaden växer med antalet timmar. Kapitlet går från att tolka grafer till proportionalitet, linjära funktioner och exponentiell förändring.',
      avsnitt: [
        A('6.1', 'Koordinatsystem och att tolka grafer', 'Läsa av och tolka grafer i ett koordinatsystem.', ['koordinatsystem','graf','tolka graf','avläsa','x-axel','y-axel','punkt']),
        A('6.2', 'Vad är en funktion? Ord, formel, tabell och graf', 'En funktion beskriven på fyra sätt: med ord, formel, tabell och graf.', ['funktion','formel','tabell','graf','beroende','samband']),
        A('6.3', 'Funktionsvärden och grafisk lösning', 'Räkna ut funktionsvärden och lös ekvationer som f(x) = a genom att läsa av grafen.', ['funktion','funktionsvärde','grafisk lösning','avläsa','f(x)']),
        A('6.4', 'Proportionalitet', 'När två storheter växer i samma takt: y = kx, och grafen är en rät linje genom origo.', ['proportionalitet','proportionell','y = kx','rät linje','origo','konstant']),
        A('6.5', 'Linjära funktioner: fast och rörlig kostnad', 'y = kx + m, där m är en fast kostnad och k en rörlig kostnad per enhet.', ['linjär funktion','rät linje','y = kx + m','fast kostnad','rörlig kostnad','lutning','k-värde','m-värde']),
        A('6.6', 'Exponentialfunktioner', 'Förändring med samma procent varje gång: y = C · a^x.', ['exponentialfunktion','exponentiell förändring','förändringsfaktor','tillväxt','avtagande','y = C · a^x']),
        A('6.7', 'Linjär eller exponentiell modell?', 'Välj rätt modell för ett förlopp och granska vad modellen säger om framtiden.', ['modell','linjär modell','exponentiell modell','prognos','hållbar utveckling','jämföra modeller']),
        A('6.S', 'Sammanfattning', 'Kapitlets funktionsbegrepp och modeller i kort form inför provet.', ['sammanfattning','repetition','prov','funktioner','graf','linjär','exponentiell']),
      ] },
    { namn: 'Geometri',
      intro: 'Geometri i praktiken: omkrets, area och volym för material och ytor, vinklar, skala, Pythagoras sats, lutningar med trigonometri och krafter som vektorer.',
      avsnitt: [
        A('7.1', 'Omkrets och area', 'Omkrets och area för rektanglar, trianglar, cirklar och sammansatta figurer.', ['geometri','omkrets','area','rektangel','triangel','cirkel','pi','sammansatt figur']),
        A('7.2', 'Volym och begränsningsarea', 'Volym och yta för rätblock, cylindrar och andra kroppar.', ['geometri','volym','begränsningsarea','rätblock','cylinder','kon','klot']),
        A('7.3', 'Vinklar', 'Mäta och räkna med vinklar, och vinkelsumman i en triangel.', ['geometri','vinkel','vinklar','grader','gradskiva','vinkelsumma','rät vinkel']),
        A('7.4', 'Skala och likformighet', 'Ritningar och kartor i skala, och likformiga figurer.', ['skala','ritning','karta','likformighet','förstoring','förminskning','areaskala']),
        A('7.5', 'Pythagoras sats', 'Räkna ut en sida i en rätvinklig triangel, och kontrollera att ett hörn är rätvinkligt.', ['pythagoras sats','rätvinklig triangel','hypotenusa','katet','diagonal','3-4-5']),
        A('7.6', 'Trigonometri i rätvinkliga trianglar', 'Tangens, sinus och cosinus för lutningar, takvinklar och ramper.', ['trigonometri','tangens','sinus','cosinus','lutning','takvinkel','ramp','vinkel']),
        A('7.7', 'Vektorer i arbetslivet', 'Krafter och förflyttningar som vektorer, och hur en kraft delas upp i komposanter.', ['vektor','vektorer','kraft','komposant','resultant','riktning','dragning']),
        A('7.S', 'Sammanfattning', 'Kapitlets formler och metoder i geometri i kort form inför provet.', ['sammanfattning','repetition','prov','geometri','area','volym','pythagoras sats']),
      ] },
    { namn: 'Sannolikhet och statistik',
      intro: 'Hur stor är risken, och vad säger siffrorna egentligen? Kapitlet tar upp sannolikhet, träddiagram och risk, att tolka och granska tabeller och diagram, undersökningar och skillnaden mellan samband och orsak.',
      avsnitt: [
        A('8.1', 'Sannolikhet och utfallsrum', 'Sannolikheten för en händelse som gynnsamma utfall delat med möjliga utfall.', ['sannolikhet','utfallsrum','utfall','händelse','slump','tärning']),
        A('8.2', 'Träddiagram, beroende och oberoende händelser', 'Sannolikheter i flera steg med träddiagram, när händelserna påverkar varandra och när de inte gör det.', ['sannolikhet','träddiagram','beroende händelser','oberoende händelser','produktregeln','flera steg']),
        A('8.3', 'Komplementhändelse, spel och risk', 'Sannolikheten att något inte händer, och hur man bedömer risker och spel.', ['sannolikhet','komplementhändelse','minst en','risk','spel','lotteri']),
        A('8.4', 'Tolka och granska tabeller och diagram', 'Läsa av tabeller och diagram, lägesmått och vilseledande diagram.', ['statistik','tabell','diagram','stapeldiagram','cirkeldiagram','linjediagram','medelvärde','median','typvärde','vilseledande diagram']),
        A('8.5', 'Undersökningar: urval, felkällor, felmarginal och signifikans', 'Hur en undersökning görs, och vad urval, felkällor och felmarginal betyder för resultatet.', ['statistik','undersökning','urval','felkällor','felmarginal','signifikans','enkät']),
        A('8.6', 'Korrelation och kausalitet', 'Skillnaden mellan att två saker hänger ihop och att den ena orsakar den andra.', ['statistik','korrelation','kausalitet','samband','orsak','spridningsdiagram']),
        A('8.S', 'Sammanfattning', 'Kapitlets begrepp i sannolikhet och statistik i kort form inför provet.', ['sammanfattning','repetition','prov','sannolikhet','statistik','diagram']),
      ] },
  ];

  const kurskod = { 'Matematik nivå 1c': 'ma1c', 'Matematik nivå 1b': 'ma1b' };
  const hittaKalla = (kallId) => {
    const [kod, num] = kallId.split('-');
    const kursnamn = Object.keys(kurskod).find((k) => kurskod[k] === kod);
    const kurs = window.KATALOG['Matematik'].courses[kursnamn];
    for (const ch of Object.values(kurs.chapters)) {
      const s = ch.sections.find((x) => String(x.num) === num);
      if (s) return s;
    }
    throw new Error('MA1A: hittar inte källavsnittet ' + kallId);
  };

  const chapters = {};
  KAPITEL.forEach((kap, ki) => {
    const nr = ki + 1;
    let lopnr = 0;
    const sections = kap.avsnitt.map((a) => {
      if (a.fran) {
        const sec = JSON.parse(JSON.stringify(hittaKalla(a.fran)));
        sec.num = nr + '.' + (++lopnr);
        window.MA1A_ALIAS['ma1a-' + sec.num] = a.fran;
        return sec;
      }
      if (!/\.(S|E|A)$/.test(a.num)) {
        lopnr++;
        if (a.num !== nr + '.' + lopnr) throw new Error('MA1A: avsnittet ' + a.num + ' borde ha numret ' + nr + '.' + lopnr);
      }
      return a;
    });
    chapters[kap.namn] = { number: nr, intro: kap.intro, sections };
  });

  window.KATALOG['Matematik'].courses['Matematik nivå 1a'] = {
    label: 'Matematik nivå 1a',
    intro: {
      tagline: 'Gymnasiets första matematiknivå för yrkesprogrammen, med exempel från ditt eget yrkesområde.',
      paragraphs: [
        'Matematik nivå 1a läses på yrkesprogrammen. Kursen tar upp tal och beräkningar, mätning och enheter, formler och ekvationer, procent och privatekonomi, funktioner, geometri samt sannolikhet och statistik, med uppgifter som hämtas ur verkliga arbetsuppgifter.',
        'Välj ditt program, så handlar exemplen och övningarna om just ditt yrkesområde: betong och virke på bygg, hårfärg och priser på frisör, doser och dropp på vård. Matematiken är densamma, bara sammanhanget skiljer sig.',
      ],
      bullets: [
        'Du lär dig: procent, privatekonomi, enheter, formler och geometri',
        'Du tränar på: att räkna, uppskatta och bedöma om svaret är rimligt',
        'Du möter: funktioner, sannolikhet och statistik i yrkets vardag',
      ],
    },
    chapters,
  };
})();

// ═══════════════════════════════════════════════════════════════════════
// Matematik nivå 2a — EGEN kurs för yrkesprogrammen, fortsättningen på 1a
// (påbörjad 2026-12-13, DOLD tills den lanseras). Styrdokument:
// .claude/ma2a/PLAN.md.
//
// Samma upplägg som 1a: egna genomgångar (data/teori/ma2a-*.md) med
// programvarianter (data/program-1a.js, programvalet delas med 1a) och
// pennscener i data/ma2a-penna.js. Ett avsnitt delas med en annan kurs
// bara när det passar rakt av; då står { fran: '<källid>' } i listan och
// aliaset hamnar i window.MA2A_ALIAS. Redigera aldrig ett delat avsnitt
// "för 2a".
//
// `dold: true` håller kursen utanför KATALOG_FLAT (sökrutan, sitemapen,
// sammanfattningssidan). Den nås med katalog.html?id=ma2a. Lanseringen
// (etapp 17 i planen) tar bort `dold` och lägger in kursen i menyerna.
// ═══════════════════════════════════════════════════════════════════════
window.MA2A_ALIAS = {};
(function () {
  const A = (num, title, description, keywords, extra) =>
    Object.assign({ num, title, description, href: null, icon: null, keywords }, extra || {});
  const KAPITEL = [
    { namn: 'Algebra och andragradsekvationer',
      intro: 'Uttryck och formler från arbetslivet, kvadreringsreglerna och konjugatregeln, faktorisering och fyra sätt att lösa andragradsekvationer. Kapitlet slutar med problemlösning och generella resonemang med algebra.',
      avsnitt: [
        A('1.1', 'Uttryck, ekvationer och formler i arbetslivet', 'Förenkla uttryck, lösa ekvationer och lösa ut en storhet ur en formel, med formler från olika yrken.', ['uttryck','förenkla','ekvation','formel','lösa ut','sätta in värden','algebra','repetition']),
        A('1.2', 'Kvadreringsreglerna', 'Utveckla (a + b)² och (a − b)², och se varför reglerna gäller med hjälp av en areafigur.', ['kvadreringsreglerna','kvadreringsregeln','utveckla','parentes','kvadrat','algebra']),
        A('1.3', 'Konjugatregeln', 'Produkten (a + b)(a − b) = a² − b², varför den gäller och hur den blir ett räknetrick.', ['konjugatregeln','konjugat','utveckla','parentes','algebra','huvudräkning']),
        A('1.4', 'Faktorisering', 'Bryta ut en gemensam faktor och använda kvadrerings- och konjugatregeln baklänges.', ['faktorisering','faktorisera','bryta ut','faktor','kvadreringsreglerna','konjugatregeln']),
        A('1.5', 'Ekvationer av typen *x*² = *a*', 'Andragradsekvationer utan förstagradsterm, och varför de oftast har två lösningar.', ['andragradsekvation','x² = a','kvadratrot','roten ur','två lösningar','ekvation']),
        A('1.6', 'Nollproduktmetoden', 'En produkt är noll bara när någon faktor är noll: lös ekvationer som x(x − 4) = 0.', ['nollproduktmetoden','nollprodukt','faktorisera','andragradsekvation','ekvation']),
        A('1.7', '*pq*-formeln', 'Formeln som löser alla andragradsekvationer på formen x² + px + q = 0.', ['pq-formeln','andragradsekvation','formel','diskriminant','rötter','lösningar']),
        A('1.8', 'Problemlösning med andragradsekvationer', 'Ställ upp en andragradsekvation ur ett problem, lös den och välj den lösning som passar.', ['problemlösning','andragradsekvation','area','rektangel','ställa upp ekvation','rimlighet']),
        A('1.9', 'Mönster och generella resonemang med algebra', 'Beskriv mönster med ett uttryck för figur n och visa med algebra att något alltid gäller.', ['mönster','generellt','figur n','uttryck','visa att','resonemang','algebra']),
        A('1.S', 'Sammanfattning', 'Kapitlets regler och metoder i kort form inför provet.', ['sammanfattning','repetition','prov','kvadreringsreglerna','konjugatregeln','andragradsekvation','pq-formeln']),
      ] },
    { namn: 'Räta linjer och ekvationssystem',
      intro: 'Linjära samband beskriver allt från taxor till förbrukning. Kapitlet går från räta linjens ekvation till linjära ekvationssystem, som löses grafiskt och algebraiskt och används för att jämföra erbjudanden och hitta nollpunkten i en kalkyl.',
      avsnitt: [
        A('2.1', 'Linjära samband i arbetslivet', 'Samma linjära samband som tabell, graf och formel, med fast och rörlig del.', ['linjärt samband','tabell','graf','formel','fast kostnad','rörlig kostnad','repetition']),
        A('2.2', 'Räta linjens ekvation', 'y = kx + m, lutningen k, m-värdet och parallella linjer.', ['räta linjens ekvation','rät linje','lutning','k-värde','m-värde','parallella linjer','y = kx + m']),
        A('2.3', 'Bestämma en linjär funktion', 'Linjens ekvation ur två punkter, och en linje som anpassas till mätvärden.', ['linjär funktion','två punkter','riktningskoefficient','k-värde','anpassa linje','mätvärden','modell']),
        A('2.4', 'Grafisk lösning av ekvationssystem', 'Två linjer som skär varandra: skärningspunkten löser båda ekvationerna.', ['ekvationssystem','grafisk lösning','skärningspunkt','två linjer','digitala verktyg']),
        A('2.5', 'Substitutionsmetoden', 'Lös ut en variabel i den ena ekvationen och sätt in i den andra.', ['ekvationssystem','substitutionsmetoden','substitution','sätta in','lösa ut']),
        A('2.6', 'Additionsmetoden', 'Addera ekvationerna så att en variabel försvinner.', ['ekvationssystem','additionsmetoden','addera ekvationer','eliminera']),
        A('2.7', 'Problemlösning med ekvationssystem', 'Ställ upp ett ekvationssystem ur en textuppgift och tolka lösningen.', ['ekvationssystem','problemlösning','textuppgift','ställa upp','två obekanta']),
        A('2.8', 'Företagsekonomi: kostnad, intäkt och nollpunkt', 'När går en verksamhet med vinst? Kostnad och intäkt som linjer, och nollpunkten där de möts.', ['företagsekonomi','kostnad','intäkt','vinst','nollpunkt','break-even','fast kostnad','rörlig kostnad']),
        A('2.S', 'Sammanfattning', 'Kapitlets begrepp om räta linjer och ekvationssystem i kort form inför provet.', ['sammanfattning','repetition','prov','räta linjens ekvation','ekvationssystem']),
      ] },
    { namn: 'Andragradsfunktioner',
      intro: 'En kastad boll, en brobåge och vinsten i ett företag kan beskrivas med andragradsfunktioner. Kapitlet tar upp funktionsbegreppet, parabelns nollställen, symmetrilinje och extrempunkt, och hur man hittar största och minsta värde.',
      avsnitt: [
        A('3.1', 'Funktionsbegreppet', 'f(x), funktionsvärden ur formel och graf, definitionsmängd och värdemängd.', ['funktion','f(x)','funktionsvärde','definitionsmängd','värdemängd','graf']),
        A('3.2', 'Grafen till en andragradsfunktion', 'Parabelns nollställen, symmetrilinje och extrempunkt.', ['andragradsfunktion','parabel','nollställen','symmetrilinje','extrempunkt','maximipunkt','minimipunkt']),
        A('3.3', 'Största och minsta värde i tillämpningar', 'Maxarea, största vinst och en parabel som bestäms ur bredd och höjd.', ['största värde','minsta värde','maxarea','vinst','andragradsfunktion','modell','optimering']),
        A('3.4', 'Andragradsfunktioner med digitala verktyg', 'Lös ekvationer och undersök funktioner grafiskt med digitala verktyg.', ['digitala verktyg','geogebra','grafräknare','andragradsekvation','grafisk lösning','skärningspunkt']),
        A('3.S', 'Sammanfattning', 'Kapitlets begrepp om funktioner och parabler i kort form inför provet.', ['sammanfattning','repetition','prov','andragradsfunktion','parabel','funktion']),
      ] },
    { namn: 'Potenser och exponentialekvationer',
      intro: 'Potenser med negativa och rationella exponenter, potensfunktioner och potensekvationer, och exponentialekvationer som löses med digitala verktyg. Kapitlet slutar med att välja och granska modeller.',
      avsnitt: [
        A('4.1', 'Potenslagarna', 'Räkna med potenser med samma bas, och varför lagarna gäller.', ['potenser','potenslagarna','exponent','bas','multiplikation','division']),
        A('4.2', 'Negativa och rationella exponenter', 'Exponenten noll, negativa exponenter och exponenter i bråkform som rötter.', ['potenser','negativ exponent','exponenten noll','rationell exponent','rot','kvadratrot']),
        A('4.3', 'Potensfunktioner', 'Funktioner på formen y = C · xᵃ och deras grafer.', ['potensfunktion','y = C · x^a','graf','exponent','modell']),
        A('4.4', 'Potensekvationer', 'Lös ekvationer som x³ = 50 och x^1,5 = 20.', ['potensekvation','rot','rationell exponent','ekvation','lösa']),
        A('4.5', 'Exponentialfunktioner och förändringsfaktor', 'Förändring med samma procent varje gång, och en modell ur två värden.', ['exponentialfunktion','förändringsfaktor','procent','tillväxt','minskning','modell']),
        A('4.6', 'Exponentialekvationer med digitala verktyg', 'När når ett värde en gräns? Lös exponentialekvationer grafiskt och genom prövning.', ['exponentialekvation','digitala verktyg','grafisk lösning','prövning','geogebra','förändringsfaktor']),
        A('4.7', 'Välja och granska modeller', 'Linjär, exponentiell eller potensmodell: vilken passar, och vad säger den om framtiden?', ['modell','linjär modell','exponentiell modell','potensmodell','prognos','hållbar utveckling','kritisk granskning']),
        A('4.S', 'Sammanfattning', 'Kapitlets potenslagar, funktioner och ekvationer i kort form inför provet.', ['sammanfattning','repetition','prov','potenser','potensekvation','exponentialekvation']),
      ] },
    { namn: 'Statistik',
      intro: 'Hur beskriver man ett material med några få tal, och hur stor är spridningen? Kapitlet tar upp lägesmått, percentiler och lådagram, standardavvikelse, normalfördelningen och hur man granskar statistik kritiskt.',
      avsnitt: [
        A('5.1', 'Lägesmått och diagram', 'Medelvärde, median och typvärde, och vilket lägesmått som passar.', ['statistik','lägesmått','medelvärde','median','typvärde','diagram']),
        A('5.2', 'Spridningsmått, percentiler och lådagram', 'Variationsbredd, kvartiler, percentiler och lådagram.', ['statistik','spridningsmått','variationsbredd','kvartil','percentil','lådagram']),
        A('5.3', 'Standardavvikelse', 'Ett mått på hur mycket värdena sprider sig kring medelvärdet, beräknat med digitala verktyg.', ['statistik','standardavvikelse','spridning','medelvärde','digitala verktyg','kalkylprogram']),
        A('5.4', 'Normalfördelning', 'Den klockformade fördelningen och andelarna inom en, två och tre standardavvikelser.', ['statistik','normalfördelning','standardavvikelse','normalfördelningskurva','andel','sannolikhet']),
        A('5.5', 'Granska statistik kritiskt', 'Vilseledande diagram, urval och vad ett medelvärde döljer.', ['statistik','kritisk granskning','vilseledande diagram','urval','felkällor']),
        A('5.S', 'Sammanfattning', 'Kapitlets statistiska mått och metoder i kort form inför provet.', ['sammanfattning','repetition','prov','statistik','standardavvikelse','normalfördelning']),
      ] },
    { namn: 'Geometri och matematikens historia',
      intro: 'Pythagoras sats och varför den gäller, avstånd i ett koordinatsystem, geometriska problem som leder till ekvationer och en resa genom matematikens historia.',
      avsnitt: [
        A('6.1', 'Pythagoras sats', 'Pythagoras sats, varför den gäller och hur man kontrollerar att ett hörn är rätt.', ['geometri','pythagoras sats','rätvinklig triangel','hypotenusa','katet','bevis']),
        A('6.2', 'Avstånd i koordinatsystem', 'Avståndsformeln och mittpunkten mellan två punkter.', ['geometri','avståndsformeln','avstånd','mittpunkt','koordinatsystem','pythagoras sats']),
        A('6.3', 'Geometri som leder till ekvationer', 'Areor och volymer i arbetet som ger en ekvation att lösa.', ['geometri','area','volym','ekvation','andragradsekvation','tillämpning']),
        A('6.4', 'Matematikens historia', 'Från babyloniernas andragradsekvationer till Descartes koordinatsystem.', ['historia','matematikens historia','babylonier','pythagoras','descartes','al-khwarizmi','algebra']),
        A('6.S', 'Sammanfattning', 'Kapitlets satser och metoder i kort form inför provet.', ['sammanfattning','repetition','prov','pythagoras sats','avståndsformeln','geometri']),
      ] },
  ];

  const chapters = {};
  KAPITEL.forEach((kap, ki) => {
    const nr = ki + 1;
    let lopnr = 0;
    const sections = kap.avsnitt.map((a) => {
      if (!/\.(S|E|A)$/.test(a.num)) {
        lopnr++;
        if (a.num !== nr + '.' + lopnr) throw new Error('MA2A: avsnittet ' + a.num + ' borde ha numret ' + nr + '.' + lopnr);
      }
      return a;
    });
    chapters[kap.namn] = { number: nr, intro: kap.intro, sections };
  });

  window.KATALOG['Matematik'].courses['Matematik nivå 2a'] = {
    label: 'Matematik nivå 2a',
    dold: true,
    intro: {
      tagline: 'Den andra matematiknivån för yrkesprogrammen, med exempel från ditt eget yrkesområde.',
      paragraphs: [
        'Matematik nivå 2a bygger vidare på nivå 1a. Kursen tar upp algebra och andragradsekvationer, räta linjer och ekvationssystem, andragradsfunktioner, potenser och exponentialekvationer, statistik och Pythagoras sats, med uppgifter som hämtas ur verkliga arbetsuppgifter.',
        'Välj ditt program, så handlar exemplen och övningarna om just ditt yrkesområde. Matematiken är densamma, bara sammanhanget skiljer sig. Har du redan valt program i nivå 1a gäller valet här också.',
      ],
      bullets: [
        'Du lär dig: andragradsekvationer, ekvationssystem och potenser',
        'Du tränar på: att lösa ekvationer både med och utan räknare',
        'Du möter: funktioner, modeller och statistik i yrkets vardag',
      ],
    },
    chapters,
  };
})();

// Platt lista — full kontext per avsnitt. Används för sök och listvyer.
window.KATALOG_FLAT = (function () {
  const out = [];
  for (const subjectName in window.KATALOG) {
    const subject = window.KATALOG[subjectName];
    if (!subject.courses) continue;
    for (const courseName in subject.courses) {
      const course = subject.courses[courseName];
      if (!course.chapters) continue;
      // Dolda kurser (course.dold, t.ex. Matematik specialisering under
      // uppbyggnad) hålls utanför den platta listan — och därmed utanför
      // sökrutan, sitemapen och delningssidorna. De nås bara via ?id=.
      if (course.dold) continue;
      for (const chapterName in course.chapters) {
        const chapter = course.chapters[chapterName];
        for (const section of (chapter.sections || [])) {
          out.push({
            subject: subjectName,
            course: courseName,
            chapter: chapterName,
            chapterNumber: chapter.number,
            ...section,
          });
        }
      }
    }
  }
  return out;
})();

// Engelsk översättning (data/en/katalog.js) läggs ovanpå när sidan visas på engelska.
if (window.I18N) window.I18N.overlay('katalog');
