// Fysiklabbet — central katalog över avsnitt och simuleringar.
// Strukturen följer användarens egna lärarmaterial (teori-PDFer i Genomgångar/),
// vilket är den auktoritativa kursindelningen: Ämne → Kurs → Kapitel → Avsnitt.
//
// Numreringen är "kap.avs" (t.ex. 2.3) och matchar PDF-filnamnen
// (Fy 1 2.03 Densitet → 2.3). Avsnitts-ID i URL:er har formen
// "fyN-K.A" där N är 1 eller 2 (t.ex. avsnitt.html#fy1-2.3).
//
// Fält per avsnitt:
//   num         — avsnittets fasta id, strängform "kap.avs". Det bygger adressen
//                 (?id=fy2-3.5), filnamnen och alla uppslag, och ändras ALDRIG.
//   visas       — numret som skrivs ut, när det skiljer sig från `num` (Fysik
//                 nivå 2 kapitel 3, där avsnitt fått ny ordning 2026-12-27).
//                 Skriv ut numret med `visas || num`, bygg id med `num`.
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
            'Fokus ligger på att förstå sambanden bakom formlerna: varför något händer, inte bara hur man räknar. Varje kapitel följs av övningsavsnitt med exempel och simuleringar.',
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
              { num: '1.E', title: 'Enhetskoll', description: 'Frågor på kapitlets storheter, enheter och beteckningar, bland annat SI-systemets sju grundenheter.', href: 'fysik-enhetskoll.html#fy1-1', icon: '✓', keywords: ['enhetskoll','enheter','storheter','beteckningar','si-enheter','grundenheter','quiz'] },
              { num: '1.S', title: 'Sammanfattning', description: 'Hypotes, lag och teori, felkällor, enheter, prefix och värdesiffror samlat inför provet, med repetitionsspel.', href: 'fysik-repetition.html#fy1-1', icon: '∑', keywords: ['sammanfattning','repetition','prov','provkoll','formler','si-enheter','prefix','storheter','enheter'] },
            ],
          },
          'Rörelse': {
            number: 2,
            intro: 'Hur saker rör sig: sträcka, fart, hastighet och acceleration. Vi börjar med medelfart, lär oss tolka rörelsediagram och formulera sambanden mellan dem, från konstant hastighet till accelererad rörelse och fritt fall.',
            sections: [
              { num: '2.1', title: 'Medelfart', description: 'Hela sträckan delat med hela tiden, och omvandling mellan m/s och km/h.', href: null, icon: '🏃', keywords: ['rörelse','kinematik','medelfart','hastighet','tid'] },
              { num: '2.2', title: 'Vektoraddition', description: 'Sträcka och förflyttning, fart och hastighet. Dra i två vektorer och se hur resultanten ändras.', href: 'fysik1-vektoraddition-app.html', icon: '➡️', keywords: ['vektor','vektoraddition','komposant','resultant','triangelmetoden','parallellogrammetoden','hastighet','geometri','riktning','fart'] },
              { num: '2.3', title: 'Läge-tid-diagram', description: 'Medelhastighet, momentanhastighet och hur hastigheten syns i ett *s-t*-diagram.', href: 'fysik1-stracka-tid-app.html', icon: '📈', keywords: ['rörelse','kinematik','läge','sträcka','tid','diagram','graf','hastighet'] },
              { num: '2.4', title: 'Acceleration och fritt fall', description: 'Vänd två glasrör med ett rosenblad och ett mynt, pumpa ut luften och se dem falla lika fort. Mät också tyngdaccelerationen g på olika platser på jorden.', href: 'fysik1-tyngdfaktor-jorden.html', icon: '🪶', keywords: ['rörelse','acceleration','fritt fall','g','tyngdacceleration','gravitation','luftmotstånd','vakuum','vakuumpump','rosenblad','mynt','fjäder','galilei'] },
              { num: '2.5', title: 'Hastighet-tid-diagram', description: 'Dra i ett v-t-diagram och se en vagn rulla längs labbänken som grafen säger. Lutningen är accelerationen, och arean under grafen fylls i och blir förflyttningen. Med sekant och tangent, genomgångens exempel och ett läge där du testar dig själv.', href: 'fysik1-hastighet-tid-app.html', icon: '📉', keywords: ['rörelse','kinematik','hastighet','tid','diagram','graf','acceleration','v-t-diagram','lutning','area','förflyttning','sträcka','sekant','tangent','medelacceleration','momentanacceleration','vagn'] },
              { num: '2.6', title: 'Acceleration-tid-diagram', description: 'Tolka acceleration-tid-diagram. Arean mellan grafen och tidsaxeln är hastighetsändringen.', href: 'fysik1-acceleration-tid-app.html', icon: '📊', keywords: ['rörelse','kinematik','acceleration','tid','diagram','graf','area','hastighetsändring'] },
              { num: '2.7', title: 'Rörelse med konstant acceleration', description: 'Formlerna för hastighet och förflyttning när accelerationen är konstant.', href: 'fysik1-rorelsediagram.html', icon: '🚀', keywords: ['rörelse','kinematik','konstant acceleration','formler','fritt fall','kast','rörelsediagram','s-t-diagram','v-t-diagram','a-t-diagram','medelhastighet','reaktionstid','inbromsning'] },
              { num: '2.8', title: 'Lösa ekvationssystem i GeoGebra', description: 'Två okända storheter kräver två ekvationer. Lös systemet för hand eller i GeoGebra.', href: null, icon: '🖥️', keywords: ['geogebra','ekvationssystem','två okända','två obekanta','lös','cas','verktyg','digitalt'] },
              { num: '2.9', title: 'Torricellis ekvation', description: 'Sambandet mellan hastighet, acceleration och förflyttning när tiden inte är känd. Varför blir bromssträckan fyra gånger så lång när hastigheten fördubblas?', href: null, icon: '⚗️', keywords: ['torricelli','kinematik','rörelse','ekvation','bromssträcka','acceleration','fritt fall'] },
              { num: '2.E', title: 'Enhetskoll', description: 'Frågor på kapitlets storheter, enheter och beteckningar, till exempel förflyttning, hastighet och acceleration.', href: 'fysik-enhetskoll.html#fy1-2', icon: '✓', keywords: ['enhetskoll','enheter','storheter','beteckningar','si-enheter','rörelse','kinematik','quiz'] },
              { num: '2.S', title: 'Sammanfattning', description: 'Sträcka och förflyttning, fart och hastighet, rörelsediagram och konstant acceleration samlat inför provet, med repetitionsspel.', href: 'fysik-repetition.html#fy1-2', icon: '∑', keywords: ['sammanfattning','repetition','prov','provkoll','formler','rörelse','kinematik','medelfart','diagram','acceleration'] },
            ],
          },
          'Krafter': {
            number: 3,
            intro: 'Vad får saker att börja röra sig, svänga eller stanna? Kapitlet börjar med Newtons tre lagar och fortsätter med tyngdkraft, normalkraft, gravitation, friktion och spännkraft. Du räknar på lutande plan, hissar och trissor. Sist kommer kraftmomentet, som visar hur krafter får föremål att vrida sig.',
            sections: [
              { num: '3.1', title: 'Kraft och Newtons första lag', description: 'Kraft, resulterande kraft och komposanter. Är den resulterande kraften noll förblir ett föremål i vila eller fortsätter med konstant hastighet. Prova med en rymdsond, en bil och en fallskärmshoppare.', href: 'fysik1-newtons-forsta-app.html', icon: '⚖️', keywords: ['krafter','newton','första lagen','tröghetslagen','tröghet','jämvikt','resulterande kraft','resultant','komposant','dynamometer','konstant hastighet','likformig rörelse','luftmotstånd','gränshastighet','fallskärm','mekanik'] },
              { num: '3.2', title: 'Newtons andra lag', description: 'Hur accelerationen beror på den resulterande kraften och på massan. Låt två motorer driva en kärra och se vad som händer när kraften eller massan fördubblas.', href: 'fysik1-newtons-andra-app.html', icon: '➡️', keywords: ['krafter','newton','andra lagen','kraft','massa','acceleration','f=ma','kärra','vagn','resulterande kraft','dynamik','mekanik','hastighetsmätare'] },
              { num: '3.3', title: 'Newtons tredje lag', description: 'Kraft och motkraft på två olika föremål. Ta dig fram med en brandsläckare i rymden, eller väg en flygande fluga i en bägare.', href: 'fysik1-newtons-tredje-app.html', href2: 'fysik1-flugan-i-bagaren-app.html', icon: '🚀', keywords: ['krafter','newton','tredje lagen','aktion','reaktion','motkraft','rymd','raket','impuls','fluga','bägare','våg','mekanik'] },
              { num: '3.4', title: 'Tyngdkraft och normalkraft', description: 'Massa, tyngd och kraften från ett underlag. Se hur normalkraften ändras när du trycker på en låda, lutar underlaget eller trycker handen mot en vägg, och jämför tyngden på jorden, månen och Mars.', href: 'fysik1-tyngdkraft-normalkraft.html', icon: '🪨', keywords: ['krafter','tyngdkraft','normalkraft','underlag','jämvikt','kontaktkraft','lutande plan','vägg','tak','vinkelrät','komposant','newtons tredje lag','mekanik'] },
              { num: '3.5', title: 'Gravitationslagen', description: 'Kraften som alla föremål med massa drar i varandra med, från äpplen till planeter.', href: 'fysik1-newtons-gravitationslag.html', href2: 'fysik1-trekropparsproblemet-app.html', icon: '🪐', keywords: ['krafter','mekanik','newton','gravitation','gravitationslag','tyngdkraft','planet','stjärna','invers kvadratlag','massa','avstånd','rymd','astronomi','trekropparsproblemet','kaos'] },
              { num: '3.6', title: 'Friktion', description: 'Kraften som motverkar att två ytor glider mot varandra. Dra i en låda, se hur friktionskraften ökar tills lådan börjar glida och räkna ut den med friktionstalet och normalkraften.', href: 'fysik1-friktion-app.html', icon: '🧱', keywords: ['krafter','friktion','friktionskraft','vilofriktion','glidfriktion','statisk','dynamisk','ytor','friktionstal','my','normalkraft','glidning','material'] },
              { num: '3.7', title: 'Lutande plan', description: 'Dela upp tyngdkraften i en komposant nedför planet och en vinkelrätt mot planet. Ändra lutning, massa och friktionstal och se när lådan börjar glida.', href: 'fysik1-lutande-plan-app.html', icon: '📐', keywords: ['krafter','lutande plan','tyngdkraft','komposant','friktion','friktionstal','normalkraft','acceleration','newtons andra lag','glidning','vagn','låda','mekanik'] },
              { num: '3.8', title: 'Sneda spännkrafter', description: 'Ett föremål som hänger i två snören med olika vinkel mot taket. Dela upp spännkrafterna i komposanter: de lodräta bär tillsammans tyngdkraften och de vågräta är lika stora men motriktade. Räkna ut spännkraften i varje snöre med trigonometri.', href: null, icon: '🪢', keywords: ['krafter','spännkraft','exempel','jämvikt','kraftjämvikt','snöre','rep','komposant','komposantuppdelning','trigonometri','sinus','cosinus','tyngdkraft','lampa','mekanik'] },
              { num: '3.9', title: 'Accelerationens riktning', description: 'Att avgöra åt vilket håll accelerationen pekar. Åk hiss på en kraftplatta och se normalkraften, den resulterande kraften och accelerationen i varje del av färden.', href: 'fysik1-hiss-app.html', icon: '↗️', keywords: ['krafter','acceleration','riktning','vektor','hiss','normalkraft','tyngdkraft','resulterande kraft','newtons andra lag','kraftplatta','tung','lätt','tyngdlös','fritt fall','skenbar vikt','personvåg','mekanik'] },
              { num: '3.10', title: 'Trissor', description: 'Vikter och klossar som sitter ihop med ett snöre över en trissa. Räkna ut accelerationen för hela systemet och sedan spännkraften i snöret.', href: 'fysik1-trissor-app.html', icon: '⚙️', keywords: ['krafter','trissa','remskiva','mekanik','spännkraft','sammansatta system','systemgräns','frilägga','friläggning','atwood','atwoods maskin','newtons andra lag','dynamometer'] },
              { num: '3.E', title: 'Enhetskoll', description: 'Frågor på kapitlets storheter, enheter och beteckningar, till exempel kraft, tyngdfaktor, friktionstal och kraftmoment.', href: 'fysik-enhetskoll.html#fy1-3', icon: '✓', keywords: ['enhetskoll','enheter','storheter','beteckningar','si-enheter','krafter','newton','tyngd','friktionstal','kraftmoment','quiz'] },
              { num: '3.S', title: 'Sammanfattning', description: 'Newtons lagar, friktion, lutande plan, trissor och kraftmoment samlat inför provet, med repetitionsspel.', href: 'fysik-repetition.html#fy1-3', icon: '∑', keywords: ['sammanfattning','repetition','prov','provkoll','formler','krafter','newton','friktion','tyngdkraft','normalkraft','spännkraft','gravitation','lutande plan','trissa','mekanik','kraftmoment','hävarm','momentjämvikt'] },
            ],
          },
          'Energi': {
            number: 4,
            intro: 'Vart tar rörelseenergin vägen när en bil bromsar, och varför skyddar en krockkudde? Energi kan omvandlas, men aldrig försvinna. Kapitlet börjar med arbete, lägesenergi, rörelseenergi och energiprincipen. Sedan räknar du på effekt och verkningsgrad, till exempel hos lampor, motorer och hissar. Du lär dig också om rörelsemängd, impuls och stötar. Sist kommer arbete med friktion.',
            sections: [
              { num: '4.1', title: 'Energi och arbete', description: 'Energiformer, energiomvandlingar och hur stort arbete en kraft uträttar. Dra en vagn eller en låda, lyft en vikt eller bär den, och se arbetet som arean under grafen.', href: 'fysik1-arbete-app.html', icon: '⚡', keywords: ['energi','arbete','energiformer','kraft gånger sträcka','dynamometer','komposant','sned kraft','negativt arbete','joule','newtonmeter','energiomvandling','mekanik'] },
              { num: '4.2', title: 'Lägesenergi', description: 'Lägesenergi, nollnivå och arbetet när något lyfts.', href: null, icon: '⛰️', keywords: ['energi','lägesenergi','potentiell energi','nollnivå','gravitation','höjd'] },
              { num: '4.3', title: 'Rörelseenergi', description: 'Varför dubbla hastigheten ger fyra gånger så stor rörelseenergi, och hur en krafts arbete ändrar den.', href: null, icon: '🏃', keywords: ['energi','rörelseenergi','kinetisk energi','hastighet','massa','arbete','bromskraft','bromssträcka'] },
              { num: '4.4', title: 'Energiprincipen', description: 'Hur lägesenergi blir rörelseenergi, och hur mycket som blir värme när något bromsas. I simuleringen följer du energierna hos en vagn i en berg-och-dalbana.', href: 'fysik1-berg-och-dalbana.html', icon: '♻️', keywords: ['energi','energiprincipen','bevarande','berg-och-dalbana','bergochdalbana','lägesenergi','rörelseenergi','mekanisk energi','friktionsvärme','värmeenergi','eulers disk','normalkraft','tyngdkraft','g-kraft','diagram','hastighet','acceleration'] },
              { num: '4.5', title: 'Effekt', description: 'Effekt är hur mycket energi som omvandlas per tidsenhet. Du räknar med watt, joule och kilowattimmar. I simuleringen lyfter du en vikt med en motor eller låter Emilia springa uppför en trappa.', href: 'fysik1-effekt-verkningsgrad-app.html', icon: '⚡', keywords: ['energi','effekt','watt','kilowattimme','kwh','energi per tid','motor','trappa','energiflöde','sankeydiagram','mekanik'] },
              { num: '4.6', title: 'Verkningsgrad', description: 'Verkningsgraden är hur stor andel av den tillförda energin som blir nyttig. Jämför en glödlampa med en LED-lampa, och räkna på motorer, hissar och kraftverk.', href: 'fysik1-effekt-verkningsgrad-app.html?lage=apparater', icon: '📊', keywords: ['energi','verkningsgrad','effektivitet','nyttig energi','tillförd energi','glödlampa','led','kilowattimme','kwh','elpris','energiflöde','sankeydiagram'] },
              { num: '4.7', title: 'Rörelsemängd och impuls', description: 'Rörelsemängd är massa gånger hastighet. En impuls, kraft gånger tid, ändrar rörelsemängden. Släpp ett ägg på olika underlag och se varför längre bromstid ger mindre kraft.', href: null, icon: '🎱', keywords: ['mekanik','rörelsemängd','impuls','impulslagen','medelkraft','krockkudde','newtonsekund','newton','kraft'] },
              { num: '4.8', title: 'Rörelsemängdens bevarande', description: 'Summan av rörelsemängderna är lika stor före och efter en krock. Räkna på vagnar som studsar isär eller fastnar i varandra och skilj på elastiska och oelastiska stötar.', href: 'fysik1-stotar-app.html', icon: '💥', keywords: ['mekanik','rörelsemängd','bevarande','stöt','stötar','kollision','krock','elastisk stöt','oelastisk stöt','inelastisk stöt','luftkuddebana','airhockey','puck','rörelseenergi','isärknuff'] },
              { num: '4.9', title: 'Arbete med friktion', description: 'Hur friktion gör om mekanisk energi till värme. En träkloss glider i en bana med två ramper: byt remsa på den plana sträckan, se i en värmekamera var värmen hamnar, och dra klossen uppför för att se att arbetet blir lägesenergi plus friktionsvärme.', href: 'fysik1-energiforluster-app.html', icon: '🔥', keywords: ['energi','friktion','värme','arbete','friktionsvärme','mekanisk energi','energiförlust','lutande plan','friktionstal','normalkraft','värmekamera','energiprincipen','mekanik'] },
              { num: '4.E', title: 'Enhetskoll', description: 'Frågor på kapitlets storheter, enheter och beteckningar, till exempel arbete, effekt, verkningsgrad, rörelsemängd och impuls.', href: 'fysik-enhetskoll.html#fy1-4', icon: '✓', keywords: ['enhetskoll','enheter','storheter','beteckningar','si-enheter','energi','arbete','effekt','joule','watt','verkningsgrad','rörelsemängd','impuls','friktionsvärme','quiz'] },
              { num: '4.S', title: 'Sammanfattning', description: 'Arbete, lägesenergi, rörelseenergi, energiprincipen, friktionsvärme, effekt, verkningsgrad, rörelsemängd, impuls och stötar samlat inför provet, med repetitionsspel.', href: 'fysik-repetition.html#fy1-4', icon: '∑', keywords: ['sammanfattning','repetition','prov','provkoll','formler','energi','arbete','lägesenergi','rörelseenergi','energiprincipen','mekanisk energi','friktionsvärme','effekt','kilowattimme','verkningsgrad','rörelsemängd','impuls','stöt','krock'] },
            ],
          },
          'Tryck': {
            number: 5,
            intro: 'Varför trycker det i öronen när du dyker, och varför flyter ett fartyg av stål? Kapitlet börjar med densitet och tryck och fortsätter med trycket i vätskor och i luften. Du räknar på lyftkraften i vatten och på ballonger, och ser hur trycket i en gas beror på volymen och temperaturen. Sist kommer Pascals princip, som förklarar hur en domkraft kan lyfta en bil.',
            sections: [
              { num: '5.1', title: 'Densitet', description: 'Massa per volym, räkna om mellan enheter och mät densiteten med ett mätglas.', href: 'fysik1-densitet-app.html', icon: '🔬', keywords: ['densitet','massa','volym','atomer','material','vatten','våg'] },
              { num: '5.2', title: 'Tryck och tryckkraft', description: 'Varför sjunker du i lös snö, men inte när du har skidor? Tryckkraft per area, pascal och omräkning av areor.', href: 'fysik1-tryck-pa-app.html', icon: '🧊', keywords: ['tryck','tryckkraft','kraft','area','pascal','snö','skidor','snöskor','mekanik'] },
              { num: '5.3', title: 'Vätsketryck', description: 'Trycket i en vätska beror bara på djupet, p = ρ · g · h. Sänk ned en trycksond och läs av en U-rörsmanometer, se vätskepelaren ovanför sonden och jämför kärl med olika form som kan kopplas ihop i botten.', href: 'fysik1-vatsketryck-app.html', href2: 'fysik1-stromning-app.html', icon: '🌊', keywords: ['tryck','vätska','vatten','djup','hydrostatik','vätsketryck','hydrostatiskt tryck','manometer','u-rör','trycksond','kommunicerande kärl','hydrostatiska paradoxen','strömning','bernoulli','kontinuitetsekvationen','laminär','turbulent','reynolds tal','viskositet'] },
              { num: '5.4', title: 'Lufttryck och totalt tryck', description: 'Atmosfärstrycket och dess effekter. Pumpa ut luften ur de magdeburgska halvkloten och se hur många kilo lufttrycket bär.', href: 'fysik1-magdeburgska-halvklot.html', icon: '🐴', keywords: ['tryck','vakuum','atmosfärstryck','lufttryck','luft','historia','guericke','magdeburg','halvklot','vakuumpump','tryckskillnad'] },
              { num: '5.5', title: 'Lyftkraft och Arkimedes princip', description: 'Varför flyter en båt av stål, när en sten sjunker? Släpp föremål i olika vätskor, eller mät lyftkraften på en sten med en dynamometer.', href: 'fysik1-flytkraft-app.html', href2: 'fysik1-arkimedes.html', icon: '⚖️', keywords: ['arkimedes','lyftkraft','flytkraft','densitet','vätska','vatten','dynamometer','flyta','sjunka','flytförmåga','undanträngd'] },
              { num: '5.6', title: 'Gasers lyftkraft', description: 'Varför varmluftsballonger och ballonger med helium stiger.', href: null, icon: '🎈', keywords: ['tryck','gas','lyftkraft','ballong','varmluftsballong','helium','arkimedes princip','densitet'] },
              { num: '5.7', title: 'Ideala gaslagen och kelvinskalan', description: 'Varför blir en fotboll mjuk i kylan? Sambandet mellan tryck, volym och temperatur i en gas, och varför temperaturen ska vara i kelvin.', href: 'fysik1-tryck.html', icon: '💨', keywords: ['tryck','gas','ideala gaslagen','volym','temperatur','kelvin','termodynamik','molekyler'] },
              { num: '5.8', title: 'Pascals princip', description: 'En tryckökning fortplantas lika stor i hela vätskan. Lyft en bil med en hydraulpress, läs av tryckmätarna och se att kraften förstärks men inte arbetet.', href: 'fysik1-vatsketryck-app.html?lage=pascal', icon: '🛠️', keywords: ['tryck','pascal','hydraulik','vätska','hydraulpress','domkraft','kolv','kraftförstärkning'] },
              { num: '5.E', title: 'Enhetskoll', description: 'Frågor på kapitlets storheter, enheter och beteckningar, till exempel densitet, tryck, lyftkraft och temperatur.', href: 'fysik-enhetskoll.html#fy1-5', icon: '✓', keywords: ['enhetskoll','enheter','storheter','beteckningar','si-enheter','tryck','densitet','pascal','lyftkraft','kelvin','temperatur','quiz'] },
              { num: '5.S', title: 'Sammanfattning', description: 'Densitet, tryck, vätsketryck, lufttryck, lyftkraft, ideala gaslagen och Pascals princip samlat inför provet, med repetitionsspel.', href: 'fysik-repetition.html#fy1-5', icon: '∑', keywords: ['sammanfattning','repetition','prov','provkoll','formler','densitet','tryck','vätsketryck','lufttryck','totalt tryck','arkimedes','lyftkraft','ideala gaslagen','gaslagen','kelvin','pascals princip','hydraulik'] },
            ],
          },
          'Värmelära': {
            number: 6,
            intro: 'Varför känns ett klinkergolv kallare än en matta, fast båda har samma temperatur? Kapitlet börjar med skillnaden mellan temperatur, inre energi och värme. Sedan räknar du på energin som behövs för att värma, smälta och förånga olika ämnen. Du får också veta hur kroppen håller 37 °C. Sist kommer termodynamikens fyra huvudsatser, som förklarar varför en ljummen kopp te aldrig blir het igen av sig själv.',
            sections: [
              { num: '6.1', title: 'Värme och temperatur', description: 'Vad temperatur, inre energi och värme är, hur värme överförs och varför metall känns kall.', href: null, icon: '🌡️', keywords: ['värme','temperatur','energi','inre energi','kelvin','ledning','strömning','konvektion','strålning','termodynamik'] },
              { num: '6.2', title: 'Uppvärmning och avsvalning', description: 'Hur mycket energi som krävs för att värma olika ämnen, och vilken temperatur en blandning får.', href: 'fysik1-kalorimetri-app.html', icon: '🔥', keywords: ['värme','värmelära','termodynamik','temperatur','energi','värmekapacitet','värmekapacitivitet','avgiven energi','upptagen energi','kalorimeter','kalorimetri','specifik värmekapacitet','blandning','sluttemperatur'] },
              { num: '6.3', title: 'Faser och fasövergångar', description: 'Fast, flytande och gas. Varför temperaturen står still när is smälter, och hur mycket energi som krävs.', href: 'fysik1-kalorimetri-app.html?lage=is', icon: '🧊', keywords: ['värme','fas','fasövergång','aggregationstillstånd','smältning','stelning','förångning','kondensation','kondensering','sublimering','deposition','smältentalpi','ångbildningsentalpi','smältpunkt','kokpunkt','energi'] },
              { num: '6.4', title: 'Kroppen och värme', description: 'Hur kroppen håller 37 °C: värme från huden, svett som avdunstar, kläder och blåst.', href: 'fysik1-varme-app.html', icon: '🫀', keywords: ['värme','kroppen','kropp','kroppstemperatur','hud','svett','svettning','avdunstning','energibalans','effekt','strålning','värmestrålning','kläder','isolering','vind','blåst','bastu','huttra','gåshud'] },
              { num: '6.5', title: 'Termodynamikens fyra huvudsatser', description: 'Varför blir en ljummen kopp te aldrig het igen av sig själv? Fyra regler för värme och energi: termisk jämvikt, energiprincipen, värmens riktning och absoluta nollpunkten.', href: 'fysik1-forsta-huvudsatsen-app.html', href2: 'fysik1-andra-huvudsatsen-app.html', icon: '📜', keywords: ['termodynamik','huvudsatser','entropi','energi','värme','första huvudsatsen','inre energi','arbete','gas','kolv','cykelpump','andra huvudsatsen','värmemaskin','värmepump','verkningsgrad','nollte huvudsatsen','tredje huvudsatsen','termisk jämvikt','absoluta nollpunkten','kylskåp','evighetsmaskin'] },
              { num: '6.E', title: 'Enhetskoll', description: 'Frågor på kapitlets storheter, enheter och beteckningar, till exempel temperatur, inre energi, specifik värmekapacitet och specifik smältentalpi.', href: 'fysik-enhetskoll.html#fy1-6', icon: '✓', keywords: ['enhetskoll','enheter','storheter','beteckningar','si-enheter','värme','värmelära','temperatur','kelvin','joule','inre energi','värmekapacitet','smältentalpi','ångbildningsentalpi','quiz'] },
              { num: '6.S', title: 'Sammanfattning', description: 'Temperatur, inre energi och värme, uppvärmning, blandningar, fasövergångar, kroppens temperatur och termodynamikens huvudsatser samlat inför provet, med repetitionsspel.', href: 'fysik-repetition.html#fy1-6', icon: '∑', keywords: ['sammanfattning','repetition','prov','provkoll','formler','värme','temperatur','inre energi','kelvin','värmekapacitet','energibalans','fasövergång','smältentalpi','ångbildningsentalpi','kroppen','svett','termodynamik','huvudsatser'] },
            ],
          },
          'Elektricitet': {
            number: 7,
            intro: 'Varför fastnar papper på en kam, och varför är man säker i en bil när blixten slår ned? Du lär dig om laddningar och krafterna mellan dem, ström, spänning, resistans och effekt i elektriska kretsar, och om elektriska fält och potential.',
            sections: [
              { num: '7.1', title: 'Laddning och influens', description: 'Dra en laddad stav mot en burk och se den rulla. Eller ladda bandgeneratorns klot i 3D, med gnistor, flygande formar och hår som reser sig.', href: 'fysik1-influens.html', href2: 'fysik1-bandgenerator-app.html', icon: '🧲', keywords: ['ellära','elektricitet','laddning','influens','elektrostatik','neutral','statisk elektricitet','bandgenerator','van de graaff','gnista','urladdning','jordning','elektroner','protoner','elementarladdning','coulomb','ledare','isolator','halvledare','dipol','attraktion','repulsion','laddningens bevarande'] },
              { num: '7.2', title: 'Krafter mellan laddningar och Coulombs lag', description: 'Dra två laddningar fritt över ett rutat papper och byt tecken på dem. Kraftpilarna är alltid lika långa, och ringar visar kraften på olika avstånd.', href: 'fysik1-coulombs-lag.html', icon: '⚡', keywords: ['ellära','elektricitet','coulomb','coulombs lag','elektrostatik','laddning','elektrisk kraft','kraft','avstånd','attraktion','repulsion','punktladdning','newtons tredje lag','coulombs konstant','elektrostatisk kraft','nanocoulomb'] },
              { num: '7.3', title: 'Elektrisk ström', description: 'Slut strömbrytaren och se elektronerna starta på en gång. Vad ström är, åt vilket håll den går och vad som händer när ledningen delar sig.', href: null, icon: '🔌', keywords: ['ellära','elektricitet','ström','ampere','elektrisk ström','strömstyrka','strömmens riktning','elektroner','laddning','amperetimme','kirchhoffs första lag','huvudledning','grenledning','batteri','jordfelsbrytare','farlig ström'] },
              { num: '7.4', title: 'Spänning', description: 'Vad betyder volt? Hur mycket energi laddningarna får i batteriet och lämnar i lampan.', href: null, icon: '🔋', keywords: ['ellära','elektricitet','spänning','volt','energi per laddning','elektrisk energi','potentiell energi','batteri','eluttag','accelererad elektron'] },
              { num: '7.5', title: 'Resistans och Ohms lag', description: 'Varför en metall bromsar strömmen, hur spänning, ström och resistans hänger ihop och vad en lednings resistans beror på.', href: 'fysik1-ellara-app.html', icon: '🪛', keywords: ['ellära','elektricitet','resistans','ohm','ohms lag','resistor','resistivitet','motstånd','glödlampa','ledare','elektroner','likström','växelström','krets'] },
              { num: '7.6', title: 'Kopplingsscheman, serie- och parallellkoppling', description: 'Rita och läs kopplingsscheman. Vad händer med strömmen och spänningen när lampor kopplas i serie eller parallellt, och hur kopplas mätarna in?', href: 'fysik1-serie-parallell.html', icon: '💡', keywords: ['ellära','elektricitet','serie','parallell','seriekoppling','parallellkoppling','koppling','krets','spänning','ström','lampor','ljusslinga','kopplingsschema','symboler','amperemeter','voltmeter','strömbrytare','kortslutning'] },
              { num: '7.7', title: 'Total resistans och ersättningsresistans', description: 'Vad händer med strömmen när du kopplar in fler resistorer, i serie eller parallellt?', href: null, icon: '∑', keywords: ['ellära','elektricitet','resistans','ersättningsresistans','serie','parallell','seriekoppling','parallellkoppling','total resistans','resistor','kretsens resistans'] },
              { num: '7.8', title: 'Komplexa kopplingar', description: 'Hur räknar man på en krets med både serie- och parallellkoppling? Ta en del i taget.', href: 'fysik1-kirchhoffs-lag.html', icon: '🔀', keywords: ['ellära','elektricitet','kirchhoff','ström','krets','förgrening','knutpunkt','komplexa kopplingar','kirchhoffs första lag','blandad koppling','seriekoppling','parallellkoppling','ersättningsresistans','total resistans'] },
              { num: '7.9', title: 'Elektrisk effekt', description: 'Hur stor effekt apparater, lampor och resistorer har, och hur mycket energi de omvandlar.', href: null, icon: '⚡', keywords: ['ellära','elektricitet','effekt','elektrisk effekt','watt','kilowattimme','kWh','energi','typskylt','säkring','värmeelement','ljusstyrka'] },
              { num: '7.10', title: 'Elektriska fält och elektrisk fältstyrka', description: 'Fältlinjer, kraften på en laddning i ett fält och fältstyrkan kring laddade kulor.', href: 'fysik1-elektriska-falt.html', icon: '📐', keywords: ['ellära','elektricitet','elektriska fält','elektriskt fält','fältlinjer','laddning','elektrostatik','fältstyrka','provladdning','coulombs lag','bandgenerator'] },
              { num: '7.11', title: 'Elektrisk fältstyrka mellan två plattor', description: 'Det homogena fältet mellan två laddade plattor, fältstyrkan ur spänning och avstånd och kraften på en laddning.', href: null, icon: '⚡', keywords: ['ellära','elektriska fält','laddade plattor','plattkondensator','homogent fält','fältstyrka','spänning','gnista'] },
              { num: '7.12', title: 'Elektrisk potential', description: 'Potential som höjd i en krets, jordning, potentialvandring och Kirchhoffs andra lag.', href: null, icon: '🔋', keywords: ['ellära','elektrisk potential','potentialskillnad','spänning','energi','jordning','jordad','nollnivå','potentialvandring','kirchhoffs andra lag','potentiell energi'] },
              { num: '7.13', title: 'Faradays bur', description: 'Varför det inte finns något elektriskt fält inuti en låda av metall, och varför man är säker i en bil när det åskar.', href: 'fysik1-faradays-bur.html', icon: '🛡️', keywords: ['ellära','elektricitet','faraday','faradays bur','metallbur','avskärmning','skärmning','elektrostatik','elektriska fält','influens','ledare','bur','åska','blixt','bil','radiovågor','spetsurladdning','sankt elmseld','elektriska hjulet'] },
              { num: '7.14', title: 'Millikans oljedroppsförsök', description: 'Hur svävande oljedroppar avslöjade hur stor laddning en elektron har. Med simulering där du själv får droppen att sväva.', href: null, icon: '💧', keywords: ['ellära','elektricitet','millikan','fletcher','elementarladdning','elementarladdningen','oljedropp','oljedroppe','oljedroppar','svävande droppe','elektronens laddning','överskottselektroner','kvantiserad','elektriskt fält','fältstyrka','plattor','jämvikt','historia','laddning'] },
              { num: '7.E', title: 'Enhetskoll', description: 'Frågor på kapitlets storheter, enheter och beteckningar, till exempel laddning, ström, spänning, resistans och elektrisk fältstyrka.', href: 'fysik-enhetskoll.html#fy1-7', icon: '✓', keywords: ['enhetskoll','enheter','storheter','beteckningar','si-enheter','ellära','elektricitet','coulomb','ampere','volt','ohm','watt','laddning','ström','spänning','resistans','resistivitet','fältstyrka','potential','quiz'] },
              { num: '7.S', title: 'Sammanfattning', description: 'Laddning och Coulombs lag, ström, spänning och resistans, serie- och parallellkoppling, effekt, elektriska fält och potential samlat inför provet, med repetitionsspel.', href: 'fysik-repetition.html#fy1-7', icon: '∑', keywords: ['sammanfattning','repetition','prov','provkoll','formler','ellära','elektricitet','laddning','influens','coulombs lag','ström','spänning','resistans','ohms lag','krets','seriekoppling','parallellkoppling','ersättningsresistans','kirchhoffs lagar','effekt','elektriskt fält','fältstyrka','potential','faradays bur','millikan'] },
            ],
          },
          'Relativitetsteori': {
            number: 8,
            intro: 'Alla mäter samma hastighet hos ljuset, och därför mäter de inte samma tider och längder. Kapitlet handlar om tidsdilatation, längdkontraktion och viloenergi, E₀ = m · c².',
            sections: [
              { num: '8.1', title: 'Relativitetsteori', description: 'Varför går en klocka som rör sig långsammare? Ljusets hastighet, ljusklockan, tidsdilatation, längdkontraktion och viloenergi.', href: null, icon: '🌌', keywords: ['modern fysik','relativitet','relativitetsteori','speciella relativitetsteorin','einstein','ljusets hastighet','ljushastighet','ljusklocka','tidsdilatation','egentid','längdkontraktion','vilolängd','viloenergi','massa och energi','e=mc2','rumtid','myon','gps','atomklocka','michelson','morley'] },
              { num: '8.E', title: 'Enhetskoll', description: 'Frågor på kapitlets storheter, enheter och beteckningar, till exempel ljusets hastighet, egentid, vilolängd och viloenergi.', href: 'fysik-enhetskoll.html#fy1-8', icon: '✓', keywords: ['enhetskoll','enheter','storheter','beteckningar','si-enheter','relativitet','relativitetsteori','ljusets hastighet','egentid','vilolängd','viloenergi','modern fysik','quiz'] },
              { num: '8.S', title: 'Sammanfattning', description: 'Ljusets hastighet, tidsdilatation, längdkontraktion och viloenergi samlat inför provet, med repetitionsspel.', href: 'fysik-repetition.html#fy1-8', icon: '∑', keywords: ['sammanfattning','repetition','prov','provkoll','formler','relativitet','relativitetsteori','einstein','ljusets hastighet','egentid','tidsdilatation','vilolängd','längdkontraktion','viloenergi','modern fysik'] },
            ],
          },
          'Kärnfysik': {
            number: 9,
            intro: 'Vad håller ihop atomkärnan, och vad händer när den sönderfaller? Kapitlet handlar om massdefekt och bindningsenergi, radioaktivt sönderfall, halveringstid, stråldoser och materiens minsta delar.',
            sections: [
              { num: '9.1', title: 'Atomkärnan', description: 'Protoner, neutroner och isotoper: bygg egna atomkärnor och se vad som håller ihop dem.', href: 'fysik1-sonderfall.html', icon: '⚛️', keywords: ['kärnfysik','atomfysik','atomkärna','proton','neutron','isotop','nuklid','nukleon','nukleontal','masstal','protontal','atomnummer','neutrontal','starka kärnkraften','excitation','jon'] },
              { num: '9.2', title: 'Massdefekt och bindningsenergi', description: 'Kärnan har mindre massa än sina delar. Skillnaden visar hur mycket energi som krävs för att dela kärnan: E = Δm · c².', href: 'fysik1-massdefekt.html', icon: '⚖️', keywords: ['kärnfysik','atomfysik','massdefekt','bindningsenergi','einstein','fusion','fission','e=mc2','bindningsenergi per nukleon','atommassa','atommassenhet','mev'] },
              { num: '9.3', title: 'Radioaktivt sönderfall', description: 'Alfa-, beta- och gammasönderfall: formler, frigjord energi och varför kärnor sönderfaller.', href: 'fysik1-sonderfall.html', icon: '☢️', keywords: ['kärnfysik','atomfysik','sönderfall','alfa','beta','gamma','strålning','radioaktivitet','atomkärna','elektroninfångning','positron','neutrino','antineutrino','dotterkärna','moderkärna','nuklidkarta'] },
              { num: '9.4', title: 'Aktivitet och halveringstid', description: 'Hur fort radioaktiva kärnor sönderfaller, och hur man räknar ut hur många som är kvar.', href: 'fysik1-halveringstid.html', icon: '⏳', keywords: ['kärnfysik','atomfysik','halveringstid','aktivitet','becquerel','radioaktivitet','exponentiell','sönderfall','sönderfallslagen','sönderfallskonstant','slump','kol-14','åldersbestämning','kurva'] },
              { num: '9.5', title: 'Stråldoser', description: 'Hur långt strålning når, vad den gör i kroppen, hur man räknar med gray och sievert och hur man skyddar sig.', href: 'fysik1-stralning-genomtranglighet.html', icon: '🛡️', keywords: ['kärnfysik','atomfysik','strålning','stråldos','absorberad dos','ekvivalent dos','effektiv dos','gray','sievert','kvalitetsfaktor','halveringstjocklek','radon','alfa','beta','gamma','skärmning','strålskydd','gm-rör','gm-räknare','radioaktivitet'] },
              { num: '9.6', title: 'Standardmodellen', description: 'Kvarkar, leptoner och kraftförmedlare: materiens minsta beståndsdelar och varför protonen inte är en elementarpartikel.', href: null, icon: '⚛️', keywords: ['kärnfysik','partikelfysik','standardmodellen','elementarpartikel','elementarpartiklar','kvark','kvarkar','uppkvark','nedkvark','lepton','leptoner','neutrino','myon','foton','gluon','higgspartikeln','higgsbosonen','antineutrino','generation','antipartikel','positron','hadron','växelverkan','kraftförmedlare'] },
              { num: '9.E', title: 'Enhetskoll', description: 'Frågor på kapitlets storheter, enheter och beteckningar, till exempel nukleontal, massdefekt, aktivitet, halveringstid och stråldos.', href: 'fysik-enhetskoll.html#fy1-9', icon: '✓', keywords: ['enhetskoll','enheter','storheter','beteckningar','si-enheter','kärnfysik','nukleontal','protontal','massdefekt','bindningsenergi','aktivitet','becquerel','halveringstid','sönderfallskonstant','stråldos','gray','sievert','kvalitetsfaktor','quiz'] },
              { num: '9.S', title: 'Sammanfattning', description: 'Atomkärnan, massdefekt och bindningsenergi, sönderfall, halveringstid, stråldoser och standardmodellen samlat inför provet, med repetitionsspel.', href: 'fysik-repetition.html#fy1-9', icon: '∑', keywords: ['sammanfattning','repetition','prov','provkoll','formler','kärnfysik','atomkärna','isotop','nukleontal','protontal','massdefekt','bindningsenergi','radioaktivitet','sönderfall','alfa','beta','gamma','aktivitet','halveringstid','kol-14','strålning','stråldos','standardmodellen','kvarkar'] },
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
            'Sista delen av ämnet handlar om ljus som både våg och partikel: brytning, diffraktion, fotoelektrisk effekt, Bohrs atommodell och spektrallinjer. Det är grunden för dagens kvantfysik.',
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
            intro: 'Kapitlet börjar med krafter som vrider, alltså kraftmoment. Sedan handlar det om rörelse i cirkelbanor: karuseller, gungor, satelliter och den koniska pendeln. Sist kommer kaströrelse, där rörelsen delas upp i *x*-led och *y*-led.',
            sections: [
              { num: '1.1', title: 'Kraftmoment', description: 'En gungbräda i jämvikt. Placera flera vikter, dra i dem och justera massa och placering med glidare eller exakta värden. Visa tyngdkrafter och hävarmar och se när momentet moturs balanserar momentet medurs (M = F · l).', href: 'fysik2-kraftmoment-app.html', href2: 'fysik2-skiftnyckel-app.html', icon: '🔧', keywords: ['krafter','kraftmoment','vridmoment','moment','hävarm','hävstång','gungbräda','jämvikt','vridning','torque','statik','vågrät','balans','mekanik','skiftnyckel','riktningslinje','angreppspunkt','mutter'] },
              { num: '1.2', title: 'Mer kraftmoment', description: 'En bräda på två bockar. Dra i lasten och i bockarna och se hur stödkrafterna ändras. Välj vridningspunkten i den ena bocken, så får kraften där hävarmen 0, och räkna ut den andra med momentlagen. Se också när brädan välter.', href: 'fysik2-brada-tva-stod-app.html', href2: 'fysik2-linjalen-app.html', icon: '⚖️', keywords: ['krafter','moment','vridmoment','kraftmoment','exempel','jämvikt','vridningspunkt','stöd','stödkraft','bock','bräda','hävarm','tyngdpunkt','linjal','vältning','statik','mekanik'] },
              { num: '1.3', title: 'Stabilitet', fordjupning: true, description: 'Fördjupning om jämvikt: stödytan och tyngdpunktens lodlinje avgör om ett föremål står kvar eller välter. Vältningsvinkeln för en kloss, de tre jämviktstyperna stabil, labil och indifferent, och balanstricken där tyngdpunkten hamnar under stödpunkten: gafflarna på nålspetsen och dubbelkonen som rullar uppför.', href: 'fysik2-gaffelbalans-app.html', href2: 'fysik2-dubbelkon-app.html', href3: 'fysik2-valtning-app.html', href4: 'fysik2-lodlinjen-app.html', icon: '🤸', keywords: ['krafter','stabilitet','vältning','jämvikt','stabil jämvikt','labil jämvikt','indifferent jämvikt','stödyta','tyngdpunkt','lodlinje','vältningsvinkel','balans','balanstrick','gaffel','kork','nål','mynt','dubbelkon','rullar uppför','lindansare','flaskhållare','fördjupning','statik','mekanik'] },
              { num: '1.4', title: 'Periodtid, frekvens, radianer och vinkelhastighet', description: 'Periodtid och frekvens, vinklar i radianer, vinkelhastighet och farten i en cirkelbana. Simulering: dra en punkt runt en cirkel, läs av vinkeln i radianer och se hur periodtid, frekvens och vinkelhastighet hänger ihop.', href: 'fysik2-vinkelhastighet-app.html', icon: '🌀', keywords: ['rörelse','cirkulär','cirkelrörelse','period','frekvens','hertz','radian','radianer','vinkelhastighet','omega','varv','båglängd','svängning','harmonisk','sinus','fart','mekanik'] },
              { num: '1.5', title: 'Cirkulär rörelse', description: 'Varför det behövs en kraft mot medelpunkten i en cirkelbana, och hur stor den är. Centripetalkraft och centripetalacceleration, vikten i en lodrät cirkel och vad som händer när kraften försvinner. I simuleringarna kör du en bil i cirkelbana, i en loop, över ett krön och genom en doserad kurva, och ser gnistorna från ett tomtebloss fortsätta längs tangenten.', href: 'fysik2-cirkular-rorelse-app.html', href2: 'fysik2-tomtebloss-app.html', href3: 'fysik2-doserad-kurva-app.html', icon: '🔄', keywords: ['rörelse','krafter','cirkulär','cirkelbana','centripetal','centripetalkraft','centripetalacceleration','vinkelhastighet','omega','banhastighet','banfart','radie','loop','looping','normalkraft','tyngdkraft','friktion','gränsfart','bil','kurva','bilbana','krön','dal','svacka','friktionstal','sladd','grepp','mekanik','tomtebloss','centrifug','tvättsvamp','tangent','tangentiellt','tröghet','doserad kurva','dosering','doseringsvinkel','lutande kurva','bankad kurva','racerbana'] },
              { num: '1.6', title: 'Energi och gravitation i cirkelbanor', description: 'Cirkulär rörelse kombinerad med energiprincipen och Newtons gravitationslag. Repetition från Fysik nivå 1, spännkraften i en gunga, satelliters fart och omloppstid, rymdteleskopet Hubbles höjd och varför astronauter är tyngdlösa. Simuleringar: skjut upp en satellit runt jorden och se om banan blir en cirkel, en ellips, en krasch eller en flykt, och följ de riktiga satelliterna runt jorden just nu.', href: 'fysik2-satellitbana-app.html', href2: 'fysik2-satelliter-live.html', icon: '🛰️', keywords: ['rörelse','satelliter live','realtid','starlink','meteosat','banelement','krafter','cirkulär','cirkelbana','centripetalkraft','energiprincipen','lägesenergi','rörelseenergi','mekanisk energi','gravitationslagen','newtons gravitationslag','gravitationskraft','gravitationskonstanten','satellit','satellitbana','omloppsbana','hubble','rymdteleskop','banhöjd','gunga','spännkraft','måntest','månen','mekanik','flykthastighet','ellipsbana','perigeum','apogeum','geostationär','iss','rymdstation','gps','krasch'] },
              { num: '1.7', title: 'Konisk pendel', description: 'En pendel vars vikt går runt i en vågrät cirkel. Krafterna på vikten, periodtiden och en mätning av tyngdaccelerationen med en flygande leksakskossa. Simulering i 3D.', href: 'fysik2-konisk-pendel.html', icon: '🪀', keywords: ['rörelse','konisk pendel','svängning','jämförelse','centripetal','3d','spännkraft','komposanter','tyngdacceleration','flygande kossan','laboration'] },
              { num: '1.8', title: 'Kaströrelse', description: 'Kast snett uppåt och horisontellt kast. Rörelsen delas upp i x-led, där hastigheten är konstant, och y-led, där accelerationen är tyngdaccelerationen. Stighöjd, kastvidd och fart i en punkt av banan. I simuleringen kan du ändra elevationsvinkel, utgångshastighet och utkasthöjd och stega fram kastet.', href: 'fysik2-rorelse-app.html', icon: '🎯', keywords: ['rörelse','kast','kaströrelse','horisontellt kast','kastvidd','stighöjd','elevationsvinkel','kastparabel','projektil','parabel','snett kast','kinematik','gravitation'] },
              { num: '1.9', title: 'Numerisk simulering av kaströrelse', fordjupning: true, description: 'Stegmetoden (Eulers stegmetod): kastet räknas fram i små tidssteg, för hand, i ett kalkylblad och i en simulering där tidssteg, elevationsvinkel och luftmotstånd går att ändra. Luftmotståndet F = k · v² delas upp i komposanter, och kastet blir kortare, lägre och osymmetriskt.', href: 'fysik2-stegmetoden-app.html', icon: null, keywords: ['rörelse','kaströrelse','numerisk metod','numeriska metoder','simulering','simulera','stegmetoden','eulers metod','euler','tidssteg','kalkylblad','luftmotstånd','projektil','programmering','datorsimulering'] },
              { num: '1.E', title: 'Enhetskoll', description: 'Frågor på kapitlets storheter, enheter och beteckningar, till exempel kraftmoment, periodtid, vinkelhastighet och centripetalkraft.', href: 'fysik-enhetskoll.html#fy2-1', icon: '✓', keywords: ['enhetskoll','enheter','storheter','beteckningar','si-enheter','kraftmoment','cirkulär rörelse','periodtid','vinkelhastighet','centripetalkraft','kaströrelse','quiz'] },
              { num: '1.S', title: 'Sammanfattning', description: 'Kraftmoment, cirkulär rörelse, satelliter, konisk pendel och kaströrelse samlat inför provet, med repetitionsspel.', href: 'fysik-repetition.html#fy2-1', icon: '∑', keywords: ['sammanfattning','repetition','prov','provkoll','formler','kraftmoment','cirkulär rörelse','centripetalkraft','satellit','konisk pendel','kaströrelse','repetitionsspel','mekanik'] },
            ],
          },
          'Mekaniska vågor': {
            number: 2,
            intro: 'Kapitlet börjar med svängningar: en vikt i en fjäder, en pendel och resonans. Sedan handlar det om vågor, från en puls i ett snöre till stående vågor i strängar och pipor. Sist kommer ljudnivå, dopplereffekt och hur vattenvågor bryts, böjs av och möts.',
            sections: [
              { num: '2.1', title: 'Hookes lag', description: 'En vikt hänger i en fjäder. Ändra vikten och fjäderkonstanten, dra ned vikten och släpp. Se krafterna, hastigheten och accelerationen under svängningen.', href: 'fysik2-hookes-lag-app.html', icon: '🪀', keywords: ['vågor','svängning','hooke','hookes lag','fjäder','fjäderkonstant','kraft','kraftkonstant','elongation','jämviktsläge','amplitud','harmonisk','dämpad','dynamometer','förlängning','fjäderkraft','mekanik'] },
              { num: '2.2', title: 'Fjäderenergi och kopplade fjädrar', description: 'Energin i en utdragen fjäder och i en svängning. Häng samma vikt i en fjäder, i två fjädrar i serie och i två parallellt och jämför.', href: 'fysik2-hookes-lag-app.html?lage=kopplade', icon: '⚡', keywords: ['vågor','svängning','fjäder','energi','elastisk','seriekoppling','parallellkoppling','kopplade fjädrar','resulterande fjäderkonstant','seriekopplade fjädrar','parallellkopplade fjädrar','periodtid','svängningstid','förlängning','hookes lag'] },
              { num: '2.3', title: 'Harmonisk svängning', description: 'Se varför en vikt i en fjäder rör sig som en cirkelrörelse sedd från sidan. Jämför läget, hastigheten och accelerationen under svängningen, och låt en fjäder och två pendlar svänga i takt.', href: 'fysik2-svangningar-jamforelse.html', href2: 'fysik2-hjul-och-fjader-app.html', href3: 'fysik2-svangningsgrafer-app.html', icon: '〰️', keywords: ['vågor','svängning','harmonisk','amplitud','period','periodtid','vinkelhastighet','elongation','frekvens','sinus'] },
              { num: '2.4', title: 'Svängningstid i fjäder', description: 'En vikt som svänger i en spiralfjäder, med en y–t-graf där periodtiden markeras direkt i kurvan. Ändra massa, fjäderkonstant och amplitud och se hur T = 2π · √(m/k) styr svängningen. Jämför med en vikt med halva amplituden och se att periodtiden inte beror på amplituden.', href: 'fysik2-svangningstid-app.html', icon: '⏱️', keywords: ['vågor','svängning','fjäder','period','periodtid','svängningstid','frekvens','vinkelhastighet','amplitud','massa','fjäderkonstant','harmonisk','fjäderpendel','mekanik'] },
              { num: '2.5', title: 'Plan matematisk pendel', description: 'Mät pendelns periodtid med en ljusgrind och lägg mätpunkterna i ett diagram över T mot l och T² mot l. Läs av tyngdaccelerationen ur linjens lutning, eller se femton pendlar bilda en pendelvåg i 3D.', href: 'fysik2-pendel-app.html', icon: '⏱️', keywords: ['vågor','pendel','matematisk pendel','plan pendel','period','periodtid','svängning','gravitation','tyngdacceleration','tyngdfaktor','harmonisk rörelse','ljusgrind','pendelvåg'] },
              { num: '2.6', title: 'Resonans', description: 'Vad händer när en svängning drivs av en yttre kraft? Driv en vikt i en fjäder med olika frekvenser, mät upp resonanskurvan och se hur egenfrekvensen och dämpningen bestämmer amplituden.', href: 'fysik2-resonans-app.html', icon: '📣', keywords: ['vågor','svängning','resonans','driven','frekvens','egenfrekvens','fri svängning','tvungen svängning','drivfrekvens','dämpning','resonanskurva','amplitud','gunga','tacoma','vinglas','spräcka glas'] },
              { num: '2.7', title: 'Pulser, vågor och utbredningshastighet', description: 'Skaka ett rep eller en fjäder och skicka en puls eller en våg genom mediet. Ändra frekvens, utbredningshastighet och amplitud, och se vad som händer med våglängden. En markerad punkt visar hur mediets delar rör sig när vågen går förbi.', href: 'fysik2-pulser-vagor-app.html', icon: '🌊', keywords: ['vågor','puls','vågrörelse','utbredning','utbredningshastighet','hastighet','våglängd','frekvens','period','medium','i fas','motfas','transversell','longitudinell','rep','fjäder','fortskridande','amplitud','mekaniska vågor'] },
              { num: '2.8', title: 'Reflexion, transmission och superposition', description: 'Varför kommer ett vågberg tillbaka som en vågdal? Se vad som händer när en puls når en fast eller lös ände, går över i ett tjockare rep eller möter en annan puls.', icon: '🎸', keywords: ['vågor','reflexion','transmission','superposition','superpositionsprincipen','fast ände','lös ände','fri ände','puls','pulser','vågberg','vågdal','tätare medium','tunnare medium','eko','brusreducering','elongation'] },
              { num: '2.9', title: 'Stående vågor i strängar', description: 'Varför blir det bara en stående våg vid vissa frekvenser? Kör snöret i ultrarapid och följ varje vågtopp till änden och tillbaka: vid rätt frekvens kommer ekot tillbaka precis när vågmaskinen skickar ut nästa topp. Leta upp grundtonen och övertonerna och se hur tonen ändras när snöret blir kortare eller spänns hårdare.', href: 'fysik2-staende-vag-uppstar-app.html', href2: 'fysik2-staende-vag-app.html', icon: '🎸', keywords: ['vågor','stående våg','resonans','övertoner','överton','grundton','sträng','snöre','frekvens','musik','harmonisk','nod','noder','buk','bukar','reflexion','eko','superposition','ultrarapid','vågmaskin'] },
              { num: '2.10', title: 'Ljudvågor och stående vågor i pipor', description: 'Stående vågor i öppna, halvöppna och slutna pipor. Välj piptyp, ändra pipans längd och tonens nummer, se var noderna och bukarna hamnar och lyssna på tonen. Luftpartiklarna visar att ljudvågen är longitudinell, fast den ritas som transversell.', href: 'fysik2-pipor-app.html', icon: '🎺', keywords: ['vågor','ljud','ljudvågor','rör','pipa','pipor','stående våg','resonans','blåsinstrument','grundton','överton','övertoner','nod','buk','frekvens','våglängd','flöjt','orgel','musik'] },
              { num: '2.11', title: 'Intensitet och ljudnivå', description: 'En högtalare och en ljudnivåmätare som du drar runt i 3D. Se hur ljudets effekt sprids över en större och större sfär. Dubbla avståndet ger 6 dB lägre ljudnivå, och två likadana högtalare ger bara 3 dB mer än en.', href: 'fysik2-ljudniva-app.html', icon: '🔊', keywords: ['vågor','ljud','intensitet','ljudintensitet','decibel','ljudnivå','ljudstyrka','effekt','punktkälla','avstånd','hörbarhetsgräns','smärtgräns','logaritm','buller','hörselskada','ljudnivåmätare','decibelmätare','högtalare','kvadratlagen','3d'] },
              { num: '2.12', title: 'Ljudfrekvens och dopplereffekt', description: 'En vågkälla som rör sig genom en vågtank. Framför källan kommer vågfronterna tätare och frekvensen blir högre, bakom blir våglängden längre. Öka farten förbi vågornas fart och se fronterna bilda en kil, som en ljudbang.', href: 'fysik2-vagsimulator.html?lage=doppler', icon: '🚓', keywords: ['vågor','ljud','frekvens','doppler','dopplereffekt','rörelse','källa'] },
              { num: '2.13', title: 'Vattenvågor och brytningslagen', description: 'En vågtank sedd uppifrån och i 3D. En punktkälla ger cirkulära vågor och en rak vågalstrare plana vågor. Där vattnet blir grundare går vågen långsammare, våglängden blir kortare och vågen bryts mot normalen. Från grunt till djupt vatten bryts den från normalen.', href: 'fysik2-vagsimulator.html', icon: '🌊', keywords: ['vågor','vatten','brytning','snells lag','refraktion','huygens'] },
              { num: '2.14', title: 'Diffraktion och interferens', description: 'Två vågkällor i fas och en plan våg genom en eller två öppningar i en vågtank. Slå på nodlinjerna och maximilinjerna, dra isär källorna och se hur vågen böjs av vid en smal öppning.', href: 'fysik2-vagsimulator.html?lage=interferens', icon: '〰️', keywords: ['vågor','diffraktion','interferens','dubbelspalt','huygens','nodlinjer'] },
              { num: '2.E', title: 'Enhetskoll', description: 'Frågor på kapitlets storheter, enheter och beteckningar, till exempel fjäderkonstant, periodtid, våglängd, ljudintensitet och ljudnivå.', href: 'fysik-enhetskoll.html#fy2-2', icon: '✓', keywords: ['enhetskoll','enheter','storheter','beteckningar','si-enheter','vågor','svängning','ljud','quiz'] },
              { num: '2.S', title: 'Sammanfattning', description: 'Svängningar, resonans, vågor, stående vågor, ljud, brytning och interferens samlat inför provet, med repetitionsspel.', href: 'fysik-repetition.html#fy2-2', icon: '∑', keywords: ['sammanfattning','repetition','prov','provkoll','formler','vågor','svängning','fjäder','pendel','resonans','stående våg','ljud','ljudnivå','dopplereffekt','brytning','interferens','repetitionsspel'] },
              { num: '2.A', title: 'Avancerade exempel', description: 'Fem lösta exempel på nivån Avancerad inför provet: fjäder, pendel, stående våg i en sträng och ljudnivå, med pennlösningar.', href: null, icon: null, keywords: ['avancerad','avancerade exempel','exempel','prov','provkoll','repetition','svängning','fjäder','pendel','periodtid','stående våg','ljudnivå','intensitet'] },
            ],
          },
          'Elektromagnetism': {
            number: 3,
            intro: 'Magneter, strömförande ledare och hur ett varierande magnetfält genererar elektricitet. Här ligger grunden för motorer, generatorer, transformatorer och växelström.',
            sections: [
              { num: '3.1', title: 'Magnetism och magnetfält', description: 'Permanentmagneter, fältlinjer och kompassens funktion, stavmagnetens fält i 2D och 3D, och attraktion och repulsion mellan två magneter.', href: 'fysik2-stavmagnet-app.html', href2: 'fysik2-magnetpoler-app.html', icon: '🧲', keywords: ['elektromagnetism','magnetism','magnetfält','permanentmagnet','stavmagnet','kompass','kompassnål','fältlinjer','järnfilspån','nordpol','sydpol','poler','attraktion','repulsion'] },
              { num: '3.2', title: 'Magnetfält kring lång rak ledare', description: 'Tumregeln och Ørsteds experiment i 3D.', href: 'fysik2-magnetfalt-app.html', icon: '🧲', keywords: ['elektromagnetism','magnetism','magnetfält','ledare','högerhandsregeln','ørsted','oersted','ström','3d'] },
              { num: '3.3', title: 'Magnetfält i spole', description: 'En solenoid i 3D som du kan rotera fritt. Lindningen syns tydligt och blå strömpilar vandrar längs tråden. Fältlinjerna är homogena inuti och böjer sig runt som hos en stavmagnet. Ändra strömmen I, antalet varv n och spolens längd l och se hur flödestätheten B = μ₀ · n · I/l ändras, och byt strömriktning för att vända fältet och polerna. I den andra simuleringen ligger elektromagneten på labbänken med nätaggregat, kompassnålar, järnkärna och gem.', href: 'fysik2-magnetfalt-spole-app.html', href2: 'fysik2-elektromagnet-app.html', icon: '🌀', keywords: ['elektromagnetism','magnetism','magnetfält','spole','solenoid','slinga','varvtal','lindning','elektromagnet','flödestäthet','permeabilitet','tumregeln','poler','homogent fält','järnkärna','kompass','3d'] },
              { num: '3.4', title: 'Laddade partiklar i magnetfält', description: 'En laddad partikel i ett magnetfält riktat in i eller ut ur planet. Den magnetiska kraften F = q · v · B är alltid vinkelrät mot rörelsen. Byt laddningens tecken och fältets riktning, visa kraft-, hastighets- och strömpilarna och öva på högerhandsregeln.', href: 'fysik2-laddade-partiklar-app.html', icon: '🧪', keywords: ['elektromagnetism','magnetism','laddning','laddad partikel','elektron','proton','magnetfält','magnetisk kraft','lorentz','högerhandsregeln','flödestäthet','avlänkning'] },
              { num: '3.15', visas: '3.5', title: 'Cirkelbana i magnetfält', description: 'En laddad partikel som rör sig vinkelrätt mot ett homogent magnetfält går i en cirkel. Räkna ut radien och periodtiden ur villkoret att den magnetiska kraften är centripetalkraften, och se varför banan blir en skruvlinje när partikeln kommer in snett.', href: 'fysik2-laddade-partiklar-app.html', icon: '🧪', keywords: ['elektromagnetism','magnetism','cirkelbana','cirkelrörelse','radie','banradie','periodtid','centripetalkraft','laddad partikel','elektron','proton','magnetisk kraft','skruvlinje','cyklotron','partikelaccelerator'] },
              { num: '3.12', visas: '3.6', title: 'Hastighetsväljare och masspektrometer', description: 'Partiklar med olika fart skjuts in mellan två laddade plattor. Bara de med hastigheten v = 𝔼/B går rakt fram genom hålet, resten sorteras bort. På andra sidan böjer magnetfältet partikeln i en halvcirkel mot en fotografisk plåt, och ur banradien vägs partikeln (m = q · B · r/v). Prova elektron, proton, deuteron och alfapartikel.', href: 'fysik2-hastighetsvaljare-app.html', icon: '⚗️', keywords: ['elektromagnetism','hastighetsväljare','masspektrometer','partikel','laddning','elektriskt fält','magnetfält','magnetisk kraft','elektrisk kraft','centripetalkraft','banradie','cirkelbana','elektron','proton','deuteron','alfapartikel','jon','massa','väga'] },
              { num: '3.5', visas: '3.7', title: 'Strömförande ledare i magnetfält', description: 'En ledare i tvärsnitt mellan en nordända och en sydända. Ändra flödestäthet, ström och ledarens längd och se kraften F = B · I · l ändras. Byt ström- och fältriktning och kontrollera med högerhandsregeln. Slå på det resulterande fältet och se varför ledaren puttas mot den svaga sidan: tätare fältlinjer på ena sidan, glesare på den andra. Växla mellan 2D-tvärsnittet och en roterbar 3D-vy som visar hela ledaren mellan polerna. I avsnittets andra simulering står ett batteri på en magnet, och en koppartråd som vilar på batteriet börjar snurra: den enklaste elmotorn, med strömmen, magnetfältet och kraften på tråden i 3D.', href: 'fysik2-ledare-magnetfalt-app.html', href2: 'fysik2-elmotor-app.html', icon: '⚙️', keywords: ['elektromagnetism','magnetism','ledare','strömförande','magnetfält','kraft','magnetisk kraft','högerhandsregeln','flödestäthet','resulterande fält','motor','elmotor','homopolär motor','parallella ledare','3d'] },
              { num: '3.6', visas: '3.8', title: 'Jordmagnetiska fältet', description: 'Dra en kompass över jordklotet i 3D och se inklinationen, deklinationen och den norra magnetiska polens vandring.', href: 'fysik2-jordmagnetiska-faltet.html', icon: '🌍', keywords: ['elektromagnetism','magnetism','magnetfält','jorden','kompass','fältlinjer','3d','geomagnetism','inklination','deklination','magnetisk pol','polvandring','horisontalkomposant','vertikalkomposant'] },
              { num: '3.7', visas: '3.9', title: 'Induktion och inducerad spänning', description: 'Dra en ledare genom ett magnetfält och se den inducerade spänningen e = l · v · B uppstå, men bara medan ledaren rör sig! Elektronerna knuffas av den magnetiska kraften mot ena änden tills kraftjämvikt råder, ändarna laddas upp och polariteten byter håll när rörelsen vänder.', href: 'fysik2-induktion-app.html', icon: '🔄', keywords: ['elektromagnetism','induktion','inducerad spänning','ems','elektromotorisk spänning','faraday','spänning','flöde','magnetfält','ledare','generator','kraftjämvikt'] },
              { num: '3.8', visas: '3.10', title: 'Inducerad ström och Lenz lag', description: 'För stavmagneten mot, genom och bort från en slinga eller en spole. Galvanometern ger utslag åt olika håll, och strömmen får enligt Lenz lag alltid en riktning som motverkar orsaken. Välj 2D eller 3D, se elektronerna vandra mot strömriktningen, jämför magnetens fält med det inducerade fältet och följ spänningen i en graf. En spole med fler varv ger större spänning.', href: 'fysik2-lenz-lag-app.html', icon: '🔄', keywords: ['elektromagnetism','induktion','inducerad ström','inducerad spänning','lenz','lenz lag','ström','flöde','magnet','stavmagnet','slinga','spole','varv','induktionslagen','elektroner','galvanometer','virvelströmmar','ohms lag','thomsons ring','3d'] },
              { num: '3.9', visas: '3.11', title: 'Magnetiskt flöde och induktion', description: 'Sambandet mellan magnetisk flödestäthet och flöde genom en yta.', href: 'fysik2-magnetiskt-flode.html', icon: '🧲', keywords: ['elektromagnetism','magnetism','magnetiskt flöde','flödestäthet','magnetfält','yta','faraday'] },
              { num: '3.10', visas: '3.12', title: 'Växelströmsgenerator', description: 'Roterande spole i ett magnetfält alstrar sinusformad växelspänning. Induktionslagen i 3D. I avsnittets andra simulering driver en vattenstråle ett skovelhjul med en magnet som snurrar förbi en spole: tänd lampan och se hjulet bromsas när energin går till ljus, eller veva själv.', href: 'fysik2-vaxelstromsgenerator.html', href2: 'fysik2-generator-app.html', icon: '⚡', keywords: ['elektromagnetism','magnetism','växelström','generator','induktion','faraday','spole','sinus','vattenkraft','kraftverk','dynamo','lenz','3d'] },
              { num: '3.11', visas: '3.13', title: 'Transformator', description: 'Två spolar på en gemensam järnkärna, i 2D eller i 3D på labbänken. Växelströmmen i primärspolen ger ett magnetiskt flöde som hela tiden ändras och inducerar en ny spänning i sekundärspolen. Ändra U₁, N₁ och N₂, anslut lampan och se att strömmen ändras åt motsatt håll så att effekten bevaras (N₁/N₂ = U₁/U₂). Prova likspänning och se varför den inte fungerar.', href: 'fysik2-transformator-app.html', icon: '🔌', keywords: ['elektromagnetism','transformator','induktion','spole','spänning','primärspole','sekundärspole','järnkärna','varvtal','omsättning','växelspänning','växelström','likspänning','likström','magnetiskt flöde','elektroner','effekt','lampa','multimeter','nätaggregat','laddare','kraftnät','3d'] },
              { num: '3.13', visas: '3.14', title: 'Virvelströmmar', description: 'En aluminiumpendel svänger genom ett magnetfält och bromsas in av inducerade virvelströmmar. Enligt Lenz lag motverkar de alltid sin orsak. Justera flödestätheten, slå av elektromagneten mitt i svängningen och byt till en platta med spår för att se bromsningen nästan försvinna. Rörelseenergin blir värme, precis som i en induktionshäll. I avsnittets andra simulering släpps två likadana magneter samtidigt, en genom ett kopparrör och en genom ett plaströr. Magneten i kopparröret sjunker som genom sirap.', href: 'fysik2-virvelstrommar-app.html', href2: 'fysik2-magnetror-app.html', icon: '🔥', keywords: ['elektromagnetism','virvelström','virvelströmmar','induktion','lenz','lenz lag','broms','magnetbroms','induktionshäll','induktionsspis','pendel','aluminium','platta','spår','värme','flöde','kopparrör','fallande magnet','gränshastighet'] },
              { num: '3.14', visas: '3.15', title: 'Magnetfältsmätare och Halleffekt', fordjupning: true, description: 'Hur ett magnetfält ger en spänning tvärs över en strömförande platta, och hur det används för att mäta flödestäthet.', href: null, icon: '📟', keywords: ['elektromagnetism','hall','halleffekt','hallspänning','hallsensor','mätare','magnetfältsmätare','magnetfält','fördjupning'] },
              { num: '3.E', title: 'Enhetskoll', description: 'Quiz på kapitlets storheter, enheter och beteckningar: flödestäthet, magnetiskt flöde, inducerad spänning och växelspänning.', href: 'fysik-enhetskoll.html#fy2-3', icon: '✓', keywords: ['enhetskoll','enheter','storheter','beteckningar','si-enheter','elektromagnetism','magnetism','quiz'] },
              { num: '3.S', title: 'Sammanfattning', description: 'Hela kapitlet samlat inför provet: magnetfält, magnetisk kraft, induktion och växelström. Med repetitionsspel.', href: 'fysik-repetition.html#fy2-3', icon: '∑', keywords: ['sammanfattning','repetition','prov','provkoll','formler','elektromagnetism','magnetfält','induktion','generator'] },
            ],
          },
          'Ljus som våg och partikel': {
            number: 4,
            intro: 'Från ljusvågor och brytning till fotoner och kvantfysikens grundbegrepp. Vi möter Bohrs atommodell, fotoelektrisk effekt, spektrallinjer och dubbelspaltexperimentet.',
            sections: [
              { num: '4.1', title: 'Elektromagnetiska vågor och ljus', description: 'Vad ljus, radiovågor och röntgenstrålning har gemensamt, hur våglängd och frekvens hänger ihop och hur ljusintensiteten avtar med avståndet.', href: 'fysik2-em-stralning.html', href2: 'radio-till-gamma.html', icon: '📡', keywords: ['vågor','modern fysik','elektromagnetisk strålning','elektromagnetiska spektrumet','em-spektrum','spektrum','ljusintensitet','amplitud','infrarött','ultraviolett','mikrovågor','våglängd','frekvens','energi','radio','ljus','gamma','röntgen','foton'] },
              { num: '4.2', title: 'Ljus, diffraktion och interferens', description: 'Vad som händer när ljus går genom en smal spalt, två spalter eller ett gitter, och hur gitterformeln ger ljusets våglängd.', href: 'fysik2-dubbelspalt.html', icon: '🔬', keywords: ['vågor','optik','ljus','diffraktion','interferens','dubbelspalt','huygens','gitterformeln','laser','våglängd','spaltavstånd','maxima','minima','nodlinje','observation','observatör','detektor','tankeexperiment','planvy','3d','2d'] },
              { num: '4.3', title: 'Svartkroppsstrålning', description: 'Hur ett föremåls strålning avslöjar dess temperatur, med Wiens förskjutningslag och Stefan–Boltzmanns lag.', href: 'fysik2-wiens-lag.html', icon: '🌡️', keywords: ['vågor','modern fysik','wien','förskjutningslag','strålning','temperatur','svartkropp','spektrum','termisk strålning','stefan-boltzmann','emittans','planck','absorption','emission','värmestrålning'] },
              { num: '4.4', title: 'Ljusets brytning', description: 'Hur ljus reflekteras och bryts mellan luft, vatten och glas. Brytningsindex, brytningslagen (Snells lag) och totalreflexion.', href: 'fysik2-brytning-app.html', icon: '💎', keywords: ['vågor','optik','ljus','brytning','snells lag','refraktion','totalreflexion', 'totalreflektion','brytningsindex'] },
              { num: '4.5', title: 'Fotoelektrisk effekt', description: 'Hur ljus slår ut elektroner ur en metall. Fotonens energi, utträdesarbete, elektronvolt och fotonens rörelsemängd.', href: 'fysik2-fotoelektrisk-effekt.html', icon: '💡', keywords: ['modern fysik','kvantfysik','fotoelektrisk effekt','einstein','foton','metall','utträdesarbete','våglängd','intensitet'] },
              { num: '4.6', title: 'Våg-partikeldualitet och de Broglies hypotes', description: 'Alla partiklar har vågegenskaper. Beräkna en partikels våglängd, och se hur elektroner som skickas en i taget mot en dubbelspalt bildar ett interferensmönster.', href: 'fysik2-dubbelspalt.html', icon: '🔬', keywords: ['modern fysik','kvantfysik','dubbelspalt','elektroner','interferens','våg-partikel','våg-partikeldualitet','de broglie','observation'] },
              { num: '4.7', title: 'Spektrallinjer', description: 'Varför varje grundämne har sina egna linjer i spektrumet, och hur ljuset visar vad solen och stjärnorna består av.', href: 'fysik2-spektrallinjer.html', icon: '🌈', keywords: ['modern fysik','atomfysik','spektrallinjer','grundämnen','emission','absorption','spektrum','periodiska systemet','bohr'] },
              { num: '4.8', title: 'Bohrs atommodell och energinivåer', description: 'Elektronernas energinivåer i väteatomen, och hur en foton sänds ut eller absorberas när en elektron byter nivå.', href: 'fysik2-energinivaer.html', icon: '⚛️', keywords: ['modern fysik','atomfysik','kvantfysik','energinivåer','bohr','bohrs atommodell','väte','elektron','skal','foton','emission','absorption','lyman','balmer','paschen','h-alfa','spektrum','jonisation'] },
              { num: '4.E', title: 'Enhetskoll', description: 'Frågor på kapitlets storheter, enheter och beteckningar, till exempel våglängd, emittans, brytningsindex, fotonens energi och Plancks konstant.', href: 'fysik-enhetskoll.html#fy2-4', icon: '✓', keywords: ['enhetskoll','enheter','storheter','beteckningar','si-enheter','ljus','kvantfysik','optik','emittans','utträdesarbete','quiz'] },
              { num: '4.S', title: 'Sammanfattning', description: 'Elektromagnetiska vågor, gitter, strålning från varma kroppar, brytning, totalreflexion, fotoelektrisk effekt, de Broglie-våglängd, spektrum och atomens energinivåer samlat inför provet, med repetitionsspel.', href: 'fysik-repetition.html#fy2-4', icon: '∑', keywords: ['sammanfattning','repetition','prov','provkoll','formler','ljus','foton','kvantfysik','atomfysik','gitter','svartkroppsstrålning','brytning','totalreflexion','fotoelektrisk effekt','de broglie','spektrum','energinivåer'] },
            ],
          },
          'Astronomi': {
            number: 5,
            intro: 'Hur stort är universum, och hur vet man hur långt bort en stjärna ligger? Kapitlet börjar med solsystemet och galaxerna och visar hur man mäter avstånd i rymden. Sedan förklaras månens faser, förmörkelser och varför himlen är blå. Till sist räknar du på svarta hål och ser hur en stjärna bildas ur ett moln av gas.',
            sections: [
              { num: '5.1', title: 'Universums struktur', description: 'Solsystem, galaxer, galaxgrupper och superhopar: hur universum är uppbyggt och hur stora nivåerna är.', href: 'ljusresan.html', icon: '✦', keywords: ['astronomi','universum','solsystem','galax','vintergatan','lokala gruppen','superhop','laniakea','ljusår','skala','kosmologi','andromeda','ljusresan','planeter','solsystemet','ljusets hastighet','voyager','pluto','spektrum','3d'] },
              { num: '5.2', title: 'Mäta avstånd i rymden', description: 'Ljusår, astronomiska enheter och parallaxmetoden.', href: null, icon: '✦', keywords: ['astronomi','avstånd','parallax','parallaxmetoden','ljusår','astronomisk enhet','au','parsec','bågsekund','trigonometri','gaia','proxima centauri'] },
              { num: '5.3', title: 'Månens faser och förmörkelser', description: 'Varför månen ser olika ut från natt till natt, och vad som händer när solen, jorden och månen hamnar på en rät linje. Sol- och månförmörkelser, kärnskugga och halvskugga samt vinkeldiameter.', href: 'fysik2-manens-faser.html', href2: 'fysik2-solformorkelse.html', icon: '🌙', keywords: ['astronomi','måne','faser','omloppsbana','jorden','sol','3d','solförmörkelse','månförmörkelse','förmörkelse','korona','totalitet','kärnskugga','halvskugga','umbra','penumbra','blodmåne','ringformig','vinkeldiameter','nod','ekliptikan','saros'] },
              { num: '5.4', title: 'Solens färg', description: 'Varför himlen är blå och solen är vit mitt på dagen men röd när den går ned.', href: 'fysik2-solens-farg.html', icon: '🌅', keywords: ['vågor','optik','sol','rayleigh','spridning','atmosfär','färg','ljus','himmel','solnedgång'] },
              { num: '5.5', title: 'Svarta hål', description: 'Flykthastighet, händelsehorisont och Schwarzschildradien.', href: 'fysik2-svart-hal-app.html', href2: 'fysik2-neutronstjarna.html', icon: '🕳️', keywords: ['astronomi','svart hål','svarta hål','händelsehorisont','schwarzschild','flykthastighet','gravitation','singularitet','supernova','neutronstjärna','relativitet','gravitationsvågor'] },
              { num: '5.6', title: 'Stjärnbildning', description: 'Från gasmoln till stjärna: gravitationen drar ihop gasen tills fusionen startar. Simulering: tre stjärnor dras mot varandra, och en kastas ut.', href: 'fysik1-trekropparsproblemet-app.html?kurs=fy2', icon: '✦', keywords: ['astronomi','stjärna','stjärnbildning','dubbelstjärna','trekropparsproblemet','stjärnhop','rymlingsstjärna','protostjärna','molekylmoln','gravitation','fusion','huvudserien','gasmoln','supernova','stjärnstoft','tryck'] },
              { num: '5.E', title: 'Enhetskoll', description: 'Frågor på kapitlets storheter, enheter och beteckningar, till exempel ljusår, parsec, bågsekunder, vinkeldiameter och Schwarzschildradie.', href: 'fysik-enhetskoll.html#fy2-5', icon: '✓', keywords: ['enhetskoll','enheter','storheter','beteckningar','ljusår','parsec','astronomisk enhet','bågsekund','flykthastighet','schwarzschildradie','astronomi','quiz'] },
              { num: '5.S', title: 'Sammanfattning', description: 'Universums struktur, parallaxmetoden, månens faser, förmörkelser, solens färg, svarta hål och stjärnbildning samlat inför provet, med repetitionsspel.', href: 'fysik-repetition.html#fy2-5', icon: '∑', keywords: ['sammanfattning','repetition','prov','provkoll','formler','astronomi','universum','stjärnor','parallax','månens faser','förmörkelser','rayleighspridning','svarta hål','flykthastighet','stjärnbildning'] },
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
            'Matematik nivå 1c lägger grunden för all matematik på gymnasiet. Vi börjar med aritmetiken (talmängder, bråk, potenser och prioriteringsregler) och bygger vidare mot algebra och ekvationslösning, procentuella förändringar och privatekonomi, räta linjer och funktioner, statistik och sannolikhetslära samt trigonometri med vektorer.',
            'Fokus ligger på att förstå varför metoderna fungerar, inte bara på att räkna rätt. Varje avsnitt har en teorigenomgång med exempel, övningsuppgifter i tre nivåer och en snabbkoll som visar att du hängt med.',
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
            intro: 'Om tal och räkning, grunden som resten av nivån vilar på. Vi går igenom talmängderna och räknereglerna för negativa tal, bråkräkningens fyra räknesätt, tal i decimalform, potenser med olika slags exponenter, prefix och prioriteringsregler.',
            sections: [
              { num: '1.1', title: 'Talmängder och negativa tal', description: 'Naturliga tal, heltal, rationella och reella tal samt räknereglerna för negativa tal.', href: null, icon: null, keywords: ['aritmetik','talmängder','naturliga tal','heltal','rationella tal','reella tal','irrationella tal','negativa tal','tallinje','olikhetstecken','teckenregler'] },
              { num: '1.2', title: 'Bråk', description: 'Täljare och nämnare, förlängning och förkortning samt hur man jämför bråk.', href: null, icon: null, keywords: ['aritmetik','bråk','täljare','nämnare','förlänga','förkorta','förlängning','förkortning','jämföra bråk','andel'] },
              { num: '1.3', title: 'Addition och subtraktion av bråk', description: 'Gemensam nämnare, minsta gemensamma nämnaren och växling mellan bråkform och blandad form.', href: null, icon: null, keywords: ['aritmetik','bråk','addition','subtraktion','gemensam nämnare','minsta gemensamma nämnaren','mgn','blandad form','bråkform'] },
              { num: '1.4', title: 'Multiplikation och division av bråk', description: 'Multiplicera täljare och nämnare, invertera vid division och beräkna en bråkdel av något.', href: null, icon: null, keywords: ['aritmetik','bråk','multiplikation','division','invertera','faktorisera','bråkdel','andel av'] },
              { num: '1.5', title: 'Tal i decimalform', description: 'Positionssystemet, avrundning, värdesiffror och hur noggrant ett svar ska anges.', href: null, icon: null, keywords: ['aritmetik','decimalform','positionssystem','decimala talsystemet','avrundning','närmevärde','avrundningssiffra','värdesiffror','gällande siffror','decimaler'] },
              { num: '1.6', title: 'Potenser med positiva heltalsexponenter', description: 'Bas, exponent och potenslagarna: multiplicera, dividera och upphöja potenser.', href: null, icon: null, keywords: ['aritmetik','potenser','potens','bas','exponent','potenslagarna','potensform','faktorform','kvadrat','kubik','upphöjt'] },
              { num: '1.7', title: 'Negativa exponenter och exponenten noll', description: 'Varför a⁰ = 1 och vad negativa exponenter betyder, med bevis för bråkets invers.', href: null, icon: null, keywords: ['aritmetik','potenser','negativ exponent','negativa exponenter','exponenten noll','invers','invertera bråk'] },
              { num: '1.8', title: 'Rationella exponenter', description: 'Bråk i exponenten betyder rötter: a^(1/n) är n:te roten ur a. Roten ur en produkt och en kvot, och att lyfta ut en faktor ur rottecknet.', href: null, icon: null, keywords: ['aritmetik','potenser','rationell exponent','rationella exponenter','rot','kvadratrot','kubikrot','tredjeroten','n:te roten'] },
              { num: '1.9', title: 'Grundpotensform och prefix', description: 'Skriv stora och små tal med tiopotenser, och byt ut tiopotensen mot ett prefix.', href: null, icon: null, keywords: ['aritmetik','grundpotensform','tiopotens','tiopotenser','prefix','kilo','mega','giga','tera','milli','mikro','nano','piko'] },
              { num: '1.10', title: 'Prioriteringsregler', description: 'I vilken ordning en beräkning utförs: parenteser, potenser, multiplikation och division, addition och subtraktion. Och vad delarna i varje räknesätt heter.', href: null, icon: null, keywords: ['aritmetik','prioriteringsregler','räkneordning','parenteser','potenser','mattedjävulen','term','summa','differens','faktor','produkt','täljare','nämnare','kvot'] },
              { num: '1.11', title: 'Hur du slår på din räknare', description: 'Testa din räknare: rötter, potenser, parenteser i bråk och E-notation.', href: null, icon: null, keywords: ['aritmetik','räknare','miniräknare','grafräknare','e-notation','tiopotens','parenteser','rot','bråk'] },
              { num: '1.S', title: 'Sammanfattning', description: 'Talmängder, bråkräkning, potenslagar, rötter och prefix: kapitlets begrepp, formler och metoder samlade inför provet.', href: null, icon: null, keywords: ['sammanfattning','repetition','prov','provkoll','formler','aritmetik','bråk','potenser','potenslagarna','prefix','grundpotensform'] },
              { num: '1.A', title: 'Avancerade exempel', description: 'Fyra lösta exempel på nivån Avancerad inför provet: potenser med olika baser, antalet siffror i ett stort tal och smarta bråkberäkningar, med pennlösningar.', href: null, icon: null, keywords: ['avancerad','avancerade exempel','exempel','prov','provkoll','repetition','potenser','potenslagarna','rationella exponenter','grundpotensform','bråk','jämföra bråk','a-nivå'] },
            ],
          },
          'Algebra och ekvationer': {
            number: 2,
            intro: 'Bokstäverna gör entré: uttryck med variabler, förenkling, parenteser och faktorisering. Sedan lär vi oss lösa ekvationer: från balansmetodens grunder till ekvationer med nämnare, andragradsekvationer, potensekvationer, olikheter och formler.',
            sections: [
              { num: '2.1', title: 'Teckna och tolka uttryck', description: 'Variabel, koefficient och konstantterm: att skriva och läsa algebraiska uttryck.', href: null, icon: null, keywords: ['algebra','uttryck','variabel','koefficient','variabelterm','konstantterm','teckna uttryck','tolka uttryck','uttryckets värde'] },
              { num: '2.2', title: 'Förenkla uttryck', description: 'Lägg ihop likadana termer och ta bort parenteser, med teckenbyte vid minus.', href: null, icon: null, keywords: ['algebra','förenkla','uttryck','likadana termer','parentes','parentesuttryck','teckenbyte','omkrets'] },
              { num: '2.3', title: 'Multiplicera med parenteser', description: 'Distributiva lagen och parentesmultiplikation: utveckla och förenkla uttryck.', href: null, icon: null, keywords: ['algebra','distributiva lagen','multiplicera in','utveckla','parenteser','parentesmultiplikation'] },
              { num: '2.4', title: 'Faktorisera uttryck', description: 'Bryt ut den största gemensamma faktorn. Det är distributiva lagen baklänges.', href: null, icon: null, keywords: ['algebra','faktorisera','faktorisering','bryta ut','gemensam faktor','produkt'] },
              { num: '2.5', title: 'Ekvationslösningens grunder', description: 'Balansmetoden: samma operation på båda led tills variabeln står ensam.', href: null, icon: null, keywords: ['algebra','ekvation','ekvationslösning','balansmetoden','lösa ut','vänsterled','högerled','kontroll','prövning'] },
              { num: '2.6', title: 'Variabler i båda led', description: 'Samla variablerna på ena sidan och lös ekvationen som vanligt. Och ekvationer som saknar lösning eller har oändligt många lösningar.', href: null, icon: null, keywords: ['algebra','ekvation','variabler i båda led','saknar lösning','oändligt många lösningar','motsägelse','koefficient'] },
              { num: '2.7', title: 'Ekvationer med nämnare', description: 'Bli av med nämnarna: korsvis multiplikation, MGN-metoden och förbjudna värden.', href: null, icon: null, keywords: ['algebra','ekvation','nämnare','korsvis multiplikation','mgn','minsta gemensamma nämnaren','ej definierad','division med noll'] },
              { num: '2.8', title: 'Problemlösning med ekvationer', description: 'Översätt, lös och tolka: från textproblem till ekvation och rimligt svar.', href: null, icon: null, keywords: ['algebra','problemlösning','ekvation','översätta','teckna ekvation','tolka','rimlighet'] },
              { num: '2.9', title: 'Enkla andra- och tredjegradsekvationer', description: 'x² = a har två lösningar när a är positivt, och x³ = a har alltid en. Är a negativt saknar x² = a reella lösningar.', href: null, icon: null, keywords: ['algebra','andragradsekvation','tredjegradsekvation','grad','kvadratrot','tredjeroten','plus minus','reella lösningar'] },
              { num: '2.10', title: 'Potensekvationer', description: 'Lös xⁿ = a med potenslagar eller rötter, och avgör antalet lösningar när exponenten är jämn eller udda.', href: null, icon: null, keywords: ['algebra','potensekvation','potensekvationer','rot','n:te roten','jämn exponent','udda exponent','antal lösningar'] },
              { num: '2.11', title: 'Olikheter', description: 'Lös olikheter som ekvationer, men vänd tecknet vid multiplikation och division med negativa tal.', href: null, icon: null, keywords: ['algebra','olikhet','olikheter','olikhetstecken','större än','mindre än','intervall','vända tecknet'] },
              { num: '2.12', title: 'Använda formler', description: 'Sätt in värden, lös ut storheter och håll koll på enheterna.', href: null, icon: null, keywords: ['algebra','formel','formler','storhet','lösa ut','insättning','enheter','hastighet'] },
              { num: '2.13', title: 'Mönster och formler', description: 'Talföljder och slutna formler: hitta mönstret och beräkna element nummer 1 000 direkt.', href: null, icon: null, keywords: ['algebra','talföljd','mönster','element','sluten formel','ordningsnummer','prickmönster'] },
              { num: '2.S', title: 'Sammanfattning', description: 'Uttryck, ekvationslösning, olikheter och formler: kapitlets begrepp och metoder samlade inför provet.', href: null, icon: null, keywords: ['sammanfattning','repetition','prov','provkoll','formler','algebra','ekvationer','ekvation','olikheter','faktorisera','balansmetoden'] },
              { num: '2.A', title: 'Avancerade exempel', description: 'Fyra lösta exempel på nivån Avancerad inför provet: ett algebraiskt bevis, ett uttryck ur ett annat, en konstant i en olikhet och en formel ur ett mönster, med pennlösningar.', href: null, icon: null, keywords: ['avancerad','avancerade exempel','exempel','prov','provkoll','repetition','bevis','jämna tal','delbarhet','olikheter','konstant','mönster','formel','a-nivå'] },
            ],
          },
          'Procentuella förändringar': {
            number: 3,
            intro: 'Procent i praktiken: från promille och ppm till förändringsfaktorer som gör upprepade höjningar och sänkningar till en enda multiplikation. Kapitlet avslutas med privatekonomi: sparande, lån och ränta.',
            sections: [
              { num: '3.1', title: 'Procent, promille och ppm', description: 'Hundradelar, tusendelar och miljondelar. Andel, del och det hela med procenttriangeln.', href: null, icon: null, keywords: ['procent','promille','ppm','andel','delen','hela','procenttriangeln','koncentration'] },
              { num: '3.2', title: 'Förändringsfaktor', description: 'Nya värdet med en enda multiplikation, och procentuella jämförelser åt båda hållen.', href: null, icon: null, keywords: ['procent','förändringsfaktor','nya värdet','gamla värdet','prisökning','prissänkning','jämförelse','rabatt'] },
              { num: '3.3', title: 'Upprepade procentuella förändringar', description: 'Multiplicera förändringsfaktorerna, och se varför +15 % följt av −15 % inte ger 0 %.', href: null, icon: null, keywords: ['procent','upprepade förändringar','total förändringsfaktor','ränta på ränta','sparkonto','exponentiell'] },
              { num: '3.4', title: 'Sparande och ränteberäkningar', description: 'Ränta, behållning och årligt sparande, uträknat i kalkylblad med låsta cellreferenser.', href: null, icon: null, keywords: ['procent','ränta','årsränta','sparande','sparkonto','behållning','kalkylblad','kalkylark','excel','cell','fyllnadshandtag'] },
              { num: '3.5', title: 'Lån och ränteberäkningar', description: 'Amortering, ränta och total lånekostnad. Rak amortering månad för månad i kalkylblad.', href: null, icon: null, keywords: ['procent','lån','ränta','räntesats','amortera','amortering','rak amortering','skuld','inbetalning','lånekostnad','privatekonomi'] },
              { num: '3.S', title: 'Sammanfattning', description: 'Procent, förändringsfaktor och ränteberäkningar: kapitlets begrepp, formler och metoder samlade inför provet.', href: null, icon: null, keywords: ['sammanfattning','repetition','prov','provkoll','formler','procent','förändringsfaktor','ränta','lån','sparande'] },
              { num: '3.A', title: 'Avancerade exempel', description: 'Tre lösta exempel på nivån Avancerad inför provet: upprepade förändringar och lån, med pennlösningar.', href: null, icon: null, keywords: ['avancerad','avancerade exempel','exempel','prov','provkoll','repetition','procent','förändringsfaktor','upprepade förändringar','ränta','lån','amortering','a-nivå'] },
            ],
          },
          'Räta linjer och funktioner': {
            number: 4,
            intro: 'Koordinatsystemet blir hemmaplan för linjära modeller, proportionalitet och räta linjens ekvation y = kx + m. Vi går från ekvation till graf och tillbaka, möter funktionsbegreppet med definitions- och värdemängd, och avslutar med exponential- och potensfunktioner.',
            sections: [
              { num: '4.1', title: 'Koordinatsystem och linjära modeller', description: 'Koordinater, origo och kvadranter samt linjära modeller som formel, värdetabell och graf.', href: null, icon: null, keywords: ['räta linjer','koordinatsystem','koordinater','origo','kvadrant','kvadranter','linjär modell','värdetabell','graf'] },
              { num: '4.2', title: 'Proportionalitet', description: 'Sambandet *y* = *kx*, där kvoten mellan variablerna är konstant och grafen är en rät linje genom origo.', href: null, icon: null, keywords: ['räta linjer','proportionalitet','proportionell','proportionalitetskonstant','origo','kilopris'] },
              { num: '4.3', title: 'Från ekvation till graf', description: 'Rita grafen för hand med en värdetabell, beräkna var linjen skär axlarna och avgör om en punkt ligger på linjen.', href: null, icon: null, keywords: ['räta linjer','graf','rita graf','värdetabell','ekvation','koordinater','geogebra','skärning med axlarna','skärningspunkt','punkt på linje'] },
              { num: '4.4', title: 'Från graf till ekvation', description: 'k är lutningen och m är skärningen med *y*-axeln. Trappstegsmetoden ger k = Δy/Δx.', href: null, icon: null, keywords: ['räta linjer','räta linjens ekvation','k-värde','m-värde','lutning','riktningskoefficient','y-intercept','trappstegsmetoden','delta'] },
              { num: '4.5', title: 'Räta linjens ekvation', description: 'Beräkna *k*-värdet ur två punkter på linjen, k = (y₂ − y₁)/(x₂ − x₁), och sedan *m*-värdet genom att sätta in en av punkterna.', href: null, icon: null, keywords: ['räta linjer','räta linjens ekvation','rle','riktningskoefficient','tvåpunktsformeln','k-värde','m-värde'] },
              { num: '4.6', title: 'Parallella och vertikala linjer samt räta linjens ekvation i allmän form', description: 'Samma *k*-värde ger parallella linjer och x = a beskriver lodräta linjer. Formen ax + by + c = 0 klarar alla linjer.', href: null, icon: null, keywords: ['räta linjer','parallella linjer','vertikal linje','lodrät linje','allmän form','k-form'] },
              { num: '4.7', title: 'Vinkelräta linjer', fordjupning: true, description: 'Två linjer som skär varandra i rät vinkel har k-värden vars produkt är −1. Vrid lutningstrappan ett kvarts varv och se varför, och bestäm ekvationen för en vinkelrät linje genom en given punkt.', href: null, icon: null, keywords: ['räta linjer','vinkelrät','vinkelräta linjer','rät vinkel','90 grader','normal','lutning','k-värde','riktningskoefficient','produkten minus ett','negativ invers','fördjupning'] },
              { num: '4.8', title: 'Funktion och funktionsvärde', description: 'Varje x ger exakt ett y: funktionsmaskinen, skrivsättet f(x) och avläsning ur grafer.', href: null, icon: null, keywords: ['funktioner','funktion','funktionsvärde','f(x)','beroende variabel','oberoende variabel','linjär funktion','funktionsmaskin'] },
              { num: '4.9', title: 'Ekvationslösning med grafritande hjälpmedel', description: 'Rita y = VL och y = HL i GeoGebra. Skärningspunktens *x*-koordinat är lösningen.', href: null, icon: null, keywords: ['funktioner','grafisk lösning','geogebra','skärningspunkt','ekvationslösning','olikhet','grafritande'] },
              { num: '4.10', title: 'Definitionsmängd och värdemängd', description: 'Vilka *x*-värden som är tillåtna och vilka *y*-värden funktionen kan ge, med ifyllda och tomma ringar i grafens ändpunkter.', href: null, icon: null, keywords: ['funktioner','definitionsmängd','värdemängd','intervall','ifylld ring','tom ring','ändpunkt'] },
              { num: '4.11', title: 'Exponentialfunktioner', description: 'y = C·aˣ har variabeln i exponenten. När C är positivt växer funktionen om a > 1 och avtar om 0 < a < 1.', href: null, icon: null, keywords: ['funktioner','exponentialfunktion','exponentialfunktioner','exponentiell','tillväxt','avtagande','förändringsfaktor','ränta på ränta','sönderfall'] },
              { num: '4.12', title: 'Potensfunktioner', description: 'f(x) = C·xᵃ har variabeln i basen. Graferna kan vara parabler, hyperblar och rotkurvor.', href: null, icon: null, keywords: ['funktioner','potensfunktion','potensfunktioner','parabel','hyperbel','rotfunktion','funktion i funktion','sammansatt funktion'] },
              { num: '4.S', title: 'Sammanfattning', description: 'Räta linjens ekvation, funktionsbegreppet och exponentialfunktioner: kapitlets begrepp, formler och metoder samlade inför provet.', href: null, icon: null, keywords: ['sammanfattning','repetition','prov','provkoll','formler','räta linjer','funktioner','k-värde','m-värde','exponentialfunktion','potensfunktion'] },
              { num: '4.A', title: 'Avancerade exempel', description: 'Fem lösta exempel på nivån Avancerad inför provet: räta linjer, funktioner, exponentiell minskning och jämförelse av stora potenser, med pennlösningar.', href: null, icon: null, keywords: ['avancerad','avancerade exempel','exempel','prov','provkoll','repetition','räta linjer','funktion','exponentialfunktion','potenser','jämföra potenser','a-nivå'] },
            ],
          },
          'Statistik och sannolikhetslära': {
            number: 5,
            intro: 'Att dra slutsatser av data: undersökningar, urval och felkällor, felmarginaler och skillnaden mellan korrelation och kausalitet. Sedan sannolikhetslärans grunder: den klassiska definitionen, experiment, produktregeln, träddiagram och komplementhändelser.',
            sections: [
              { num: '5.1', title: 'Statistiska undersökningar, urval och felkällor', description: 'Population, stickprov och urvalsmetoder samt felkällorna urvalsfel, mätfel och bortfall.', href: null, icon: null, keywords: ['statistik','undersökning','population','stickprov','urval','totalundersökning','slumpmässigt urval','systematiskt urval','stratifierat urval','felkällor','urvalsfel','mätfel','ledande frågor','bortfall'] },
              { num: '5.2', title: 'Felmarginal och signifikans', description: 'Hur osäkert är resultatet? Felmarginal, konfidensintervall och statistiskt säkerställda förändringar.', href: null, icon: null, keywords: ['statistik','felmarginal','konfidensintervall','signifikans','statistiskt säkerställd','osäkerhet','opinionsmätning'] },
              { num: '5.3', title: 'Korrelation och kausalitet', description: 'Spridningsdiagram med starka och svaga samband, och varför korrelation inte bevisar orsak.', href: null, icon: null, keywords: ['statistik','korrelation','kausalitet','spridningsdiagram','samband','orsakssamband','skensamband','tredje variabel'] },
              { num: '5.4', title: 'Den klassiska sannolikhetsdefinitionen', description: 'Antalet gynnsamma utfall delat med antalet möjliga: sannolikheter med tärningar, mynt och kortlekar.', href: null, icon: null, keywords: ['sannolikhet','sannolikhetslära','klassiska sannolikhetsdefinitionen','utfall','utfallsrum','gynnsamma utfall','likformig','tärning','mynt','kortlek'] },
              { num: '5.5', title: 'Experimentella sannolikheter', description: 'När utfallen inte är lika sannolika används den relativa frekvensen från upprepade försök.', href: null, icon: null, keywords: ['sannolikhet','experimentell sannolikhet','relativ frekvens','försök','statistik','straffar'] },
              { num: '5.6', title: 'Produktregeln', description: 'Multiplicera sannolikheterna för oberoende och beroende händelser, med och utan återläggning.', href: null, icon: null, keywords: ['sannolikhet','produktregeln','oberoende händelser','beroende händelser','återläggning','utan återläggning','yatzy'] },
              { num: '5.7', title: 'Träddiagram', description: 'Multiplicera längs grenarna och addera de gynnsamma vägarna i försök med flera steg.', href: null, icon: null, keywords: ['sannolikhet','träddiagram','grenar','flerstegsförsök','kombination','strumpor'] },
              { num: '5.8', title: 'Komplementhändelse', description: 'P(händelse) = 1 − P(motsatsen) är nyckeln till ”minst en”-uppgifter och födelsedagsparadoxen.', href: null, icon: null, keywords: ['sannolikhet','komplementhändelse','komplement','motsatshändelse','minst en','födelsedagsparadoxen'] },
              { num: '5.S', title: 'Sammanfattning', description: 'Undersökningar, felkällor och sannolikhetslärans regler: kapitlets begrepp, formler och metoder samlade inför provet.', href: null, icon: null, keywords: ['sammanfattning','repetition','prov','provkoll','formler','statistik','sannolikhet','träddiagram','produktregeln','komplementhändelse'] },
            ],
          },
          'Trigonometri': {
            number: 6,
            intro: 'Tangens, sinus och cosinus kopplar ihop vinklar och sidor i rätvinkliga trianglar. Med de inversa funktionerna bestäms vinkeln när två sidor är kända. Kapitlet avslutas med vektorer: storheter med riktning, räkneoperationer och koordinatform.',
            sections: [
              { num: '6.1', title: 'Tangens för en vinkel', description: 'Hypotenusa, kateter och tan v = motstående/närliggande: bestäm okända sidor.', href: null, icon: null, keywords: ['trigonometri','tangens','tan','rätvinklig triangel','hypotenusa','katet','motstående','närliggande','vinkel'] },
              { num: '6.2', title: 'Sinus och cosinus', description: 'sin *v* och cos *v* kopplar ihop kateterna med hypotenusan. Med dem kan du också beräkna höjden och arean i en triangel.', href: null, icon: null, keywords: ['trigonometri','sinus','cosinus','sin','cos','hypotenusa','katet','triangelarea','area'] },
              { num: '6.3', title: 'Bestämma vinklar med inversa funktioner', description: 'tan⁻¹, sin⁻¹ och cos⁻¹ ger vinkeln när förhållandet mellan två sidor är känt.', href: null, icon: null, keywords: ['trigonometri','invers','inversa funktioner','arctan','arcsin','arccos','vinkel','bestämma vinkel'] },
              { num: '6.4', title: 'Bestämma sträckor och vinklar i koordinatsystem', description: 'Bilda en rätvinklig triangel mellan punkterna. Pythagoras sats ger sträckan och tangens ger vinkeln.', href: null, icon: null, keywords: ['trigonometri','pythagoras sats','koordinatsystem','sträcka','avstånd','vinkel','hypotenusa'] },
              { num: '6.5', title: 'Vektorer och skalärer', description: 'Storlek och riktning: pilar, parallellförflyttning, motsatta vektorer och vektorns längd.', href: null, icon: null, keywords: ['vektorer','vektor','skalär','storhet','riktning','parallella vektorer','motsatta vektorer','absolutbelopp','längd'] },
              { num: '6.6', title: 'Räkneoperationer med vektorer', description: 'Multiplicera med skalär och addera med polygonmetoden. Resultanten går från start till slut.', href: null, icon: null, keywords: ['vektorer','vektoraddition','resultant','polygonmetoden','skalär','multiplikation'] },
              { num: '6.7', title: 'Subtraktion av vektorer', description: 'Skriv om u − v som u + (−v) och addera den motsatta vektorn med polygonmetoden.', href: null, icon: null, keywords: ['vektorer','vektorsubtraktion','subtraktion','motsatt vektor','resultant'] },
              { num: '6.8', title: 'Längden av en vektor i koordinatform', description: 'Skriv vektorer i koordinatform, räkna med koordinaterna och beräkna längden med Pythagoras sats.', href: null, icon: null, keywords: ['vektorer','koordinatform','vektorlängd','längd','belopp','absolutbelopp','pythagoras sats','komponenter'] },
              { num: '6.S', title: 'Sammanfattning', description: 'Tangens, sinus, cosinus och vektorer: kapitlets begrepp, formler och metoder samlade inför provet.', href: null, icon: null, keywords: ['sammanfattning','repetition','prov','provkoll','formler','trigonometri','vektorer','sinus','cosinus','tangens','pythagoras sats'] },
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
          tagline: 'Nästa nivå: algebra, geometri och logaritmer på djupet.',
          paragraphs: [
            'Matematik nivå 2c bygger vidare på nivå 1c. Vi lär oss att lösa linjära ekvationssystem med grafiska och algebraiska metoder, löser andragradsekvationer med nollproduktmetoden och *pq*-formeln, och undersöker andragradsfunktionernas parabler. I geometrikapitlet arbetar vi med satser och bevis, likformighet och kongruens. Med logaritmer kan vi sedan lösa ekvationer med *x* i exponenten. Nivån avslutas med statistik: spridningsmått, standardavvikelse, normalfördelning och regression.',
            'Fokus ligger på att förstå varför metoderna fungerar, inte bara på att räkna rätt. Varje avsnitt har en teorigenomgång med exempel, övningsuppgifter i tre nivåer och en snabbkoll som visar att du hängt med.',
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
            intro: 'Två ekvationer med två variabler ska ha en gemensam lösning. Vi löser systemen grafiskt, som skärningspunkten mellan två linjer, och algebraiskt med substitutionsmetoden och additionsmetoden. Sedan använder vi dem för att lösa problem.',
            sections: [
              { num: '1.1', title: 'Grafisk lösning av linjära ekvationssystem', description: 'Skärningspunktens koordinater är lösningen, och linjernas *k*- och *m*-värden avgör hur många lösningar systemet har.', href: null, icon: null, keywords: ['ekvationssystem','linjära ekvationssystem','grafisk lösning','skärningspunkt','krullparentes','antal lösningar','parallella linjer','geogebra'] },
              { num: '1.2', title: 'Substitutionsmetoden', description: 'Lös ut en variabel och byt ut den i den andra ekvationen. Då blir det en ekvation med bara en variabel.', href: null, icon: null, keywords: ['ekvationssystem','substitutionsmetoden','substitution','algebraisk lösning','lösa ut variabel','byta ut'] },
              { num: '1.3', title: 'Additionsmetoden', description: 'Addera ekvationerna led för led så att en variabel försvinner. Multiplicera en eller båda ekvationerna först om det behövs.', href: null, icon: null, keywords: ['ekvationssystem','additionsmetoden','eliminera','ledvis addition','eliminationsmetoden','multiplicera ekvation'] },
              { num: '1.4', title: 'Problemlösning med ekvationssystem', description: 'Skriv ner vad variablerna betyder, ställ upp två ekvationer ur texten och tolka svaret.', href: null, icon: null, keywords: ['ekvationssystem','problemlösning','teckna ekvationssystem','definiera variabler','textuppgift','tolka svar'] },
              { num: '1.S', title: 'Sammanfattning', description: 'Grafisk lösning, substitutionsmetoden och additionsmetoden: kapitlets begrepp och metoder samlade inför provet.', href: null, icon: null, keywords: ['sammanfattning','repetition','prov','provkoll','formler','ekvationssystem','substitutionsmetoden','additionsmetoden','skärningspunkt'] },
            ],
          },
          'Algebra och andragradsekvationer': {
            number: 2,
            intro: 'Med kvadreringsreglerna och konjugatregeln utvecklar vi parenteser snabbt, och baklänges använder vi dem för att faktorisera. Sedan löser vi andragradsekvationer med nollproduktmetoden, *pq*-formeln och *abc*-formeln, ser hur diskriminanten avgör antalet lösningar och löser problem. Till sist kommer rotekvationer, där vissa lösningar kan vara falska rötter.',
            sections: [
              { num: '2.1', title: 'Kvadreringsreglerna och konjugatregeln', description: '(a ± b)² = a² ± 2ab + b² och (a + b)(a − b) = a² − b². Utveckla parenteser snabbt.', href: null, icon: null, keywords: ['algebra','kvadreringsreglerna','kvadreringsregeln','konjugatregeln','konjugat','utveckla','dubbla produkten','parentes'] },
              { num: '2.2', title: 'Faktorisering av uttryck', description: 'Bryt ut det som går och använd kvadreringsreglerna och konjugatregeln baklänges. Förkorta rationella uttryck.', href: null, icon: null, keywords: ['algebra','faktorisera','faktorisering','bryta ut','konjugatregeln baklänges','kvadreringsregel baklänges','rationella uttryck','förkorta'] },
              { num: '2.3', title: 'Nollproduktmetoden', description: 'En produkt är noll bara om någon faktor är noll. Lös ekvationer genom att faktorisera.', href: null, icon: null, keywords: ['algebra','nollproduktmetoden','nollprodukt','andragradsekvation','faktorisera','rot','rötter','bryta ut'] },
              { num: '2.4', title: '*pq*-formeln', description: 'Lös fullständiga andragradsekvationer, x² + px + q = 0, i ett enda steg. Formeln härleds med kvadratkomplettering.', href: null, icon: null, keywords: ['algebra','pq-formeln','andragradsekvation','fullständig andragradsekvation','kvadratkomplettering','rot','rötter'] },
              { num: '2.5', title: '*abc*-formeln', description: 'Lös ax² + bx + c = 0 direkt, utan att först dividera med koefficienten framför x².', href: null, icon: null, keywords: ['algebra','abc-formeln','andragradsekvation','koefficient','lösningsformel'] },
              { num: '2.6', title: 'Antal lösningar till en andragradsekvation', description: 'Diskriminantens tecken avgör: positiv ger två lösningar, noll ger en och negativ ger inga reella lösningar.', href: null, icon: null, keywords: ['algebra','diskriminant','diskriminanten','antal lösningar','dubbelrot','andragradsekvation'] },
              { num: '2.7', title: 'Problemlösning med andragradsekvationer', description: 'Från text till ekvation: ställ upp, lös och pröva varje lösning mot situationen.', href: null, icon: null, keywords: ['algebra','problemlösning','andragradsekvation','textuppgift','geometriproblem','area','omkrets','tolka svar'] },
              { num: '2.8', title: 'Rotekvationer', description: 'Kvadrera båda led för att bli av med rottecknet, och kontrollera sedan lösningarna. Kvadreringen kan ge falska rötter.', href: null, icon: null, keywords: ['algebra','rotekvation','rotekvationer','kvadrera','falsk rot','falska rötter','variabelsubstitution','rottecken'] },
              { num: '2.S', title: 'Sammanfattning', description: 'Kvadreringsreglerna, konjugatregeln, *pq*-formeln och rotekvationer: kapitlets begrepp, formler och metoder samlade inför provet.', href: null, icon: null, keywords: ['sammanfattning','repetition','prov','provkoll','formler','algebra','andragradsekvation','pq-formeln','konjugatregeln','kvadreringsreglerna','diskriminant'] },
            ],
          },
          'Andragradsfunktioner': {
            number: 3,
            intro: 'Grafen till en andragradsfunktion är en parabel. Vi läser av och räknar ut nollställen, symmetrilinje och extrempunkt, och vi bestämmer funktionen ur dess graf. Sedan löser vi ekvationer, olikheter och problem med grafer: hur högt når en raket, och vilka mått ger en hage den största arean?',
            sections: [
              { num: '3.1', title: 'Grafen till en andragradsfunktion', description: 'Avläs parabelns extrempunkt, symmetrilinje och nollställen, och undersök i en interaktiv graf hur konstanterna formar parabeln.', href: null, icon: null, keywords: ['andragradsfunktion','andragradsfunktioner','parabel','extrempunkt','maximipunkt','minimipunkt','symmetrilinje','nollställe','nollställen','värdetabell','karaktär'] },
              { num: '3.2', title: 'Andragradsekvationer och andragradsfunktioner', description: 'Beräkna nollställen, symmetrilinje och extrempunkt med hjälp av *pq*-formeln.', href: null, icon: null, keywords: ['andragradsfunktion','nollställen algebraiskt','symmetrilinje','extrempunkt','medelvärde av nollställen','pq-formeln','största värde','minsta värde'] },
              { num: '3.3', title: 'Andragradsfunktioner och modellering', description: 'Bestäm funktionen ur grafen: med faktorformen när nollställena är kända, eller med ett ekvationssystem ur tre punkter.', href: null, icon: null, keywords: ['andragradsfunktion','modellering','faktorform','utvecklad form','bestämma funktion','nollställen','tre punkter','kastparabel','fontän'] },
              { num: '3.4', title: 'Andragradsekvationer och olikheter med grafritande hjälpmedel', description: 'Lös andragradsekvationer och olikheter genom att avläsa grafernas skärningspunkter. Skärningspunkterna ger gränserna i en olikhet.', href: null, icon: null, keywords: ['andragradsekvation','olikhet','olikheter','grafisk lösning','geogebra','skärningspunkt','nollställen','intervall'] },
              { num: '3.5', title: 'Problemlösning med grafritande hjälpmedel', description: 'Hur högt når en raket, och hur stor kan en hage bli? Avgör om frågan gäller extrempunkten, ett nollställe eller en skärningspunkt.', href: null, icon: null, keywords: ['problemlösning','grafritande hjälpmedel','geogebra','extrempunkt','maximering','största area','raket','kastbana'] },
              { num: '3.S', title: 'Sammanfattning', description: 'Parabelns extrempunkt, symmetrilinje och nollställen: kapitlets begrepp, formler och metoder samlade inför provet.', href: null, icon: null, keywords: ['sammanfattning','repetition','prov','provkoll','formler','andragradsfunktion','parabel','extrempunkt','symmetrilinje','nollställen'] },
            ],
          },
          'Geometri': {
            number: 4,
            intro: 'Vi beräknar vinklar vid parallella linjer, i trianglar och i månghörningar, och vi lär oss hur ett bevis skrivs. Pythagoras sats använder vi också i koordinatsystem. Med likformighet och kongruens jämför vi figurer och beräknar okända sidor. Kapitlet avslutas med cirkeln, där vi använder randvinkelsatsen och kordasatsen.',
            sections: [
              { num: '4.1', title: 'Olika slags vinklar', description: 'Beräkna vinklar med sidovinklar och vertikalvinklar, och med likbelägna vinklar och alternatvinklar när två linjer är parallella.', href: null, icon: null, keywords: ['geometri','vinklar','spetsig vinkel','rät vinkel','trubbig vinkel','rak vinkel','transversal','likbelägna vinklar','vertikalvinklar','alternatvinklar','sidovinklar','bisektris'] },
              { num: '4.2', title: 'Vinklar i trianglar och månghörningar', description: 'Vinkelsumman är 180° i en triangel och 360° i en fyrhörning. Andra månghörningar delas upp i trianglar.', href: null, icon: null, keywords: ['geometri','triangel','månghörning','vinkelsumma','rätvinklig','likbent','liksidig','basvinklar','femhörning','fyrhörning'] },
              { num: '4.3', title: 'Implikation och ekvivalens', description: 'Avgör om ett påstående medför ett annat, åt ena hållet (⟹) eller åt båda (⟺), och visa med ett motexempel att en implikation är falsk.', href: null, icon: null, keywords: ['geometri','logik','implikation','ekvivalens','medför','motexempel','omvändning','logiska symboler'] },
              { num: '4.4', title: 'Satser och bevis', description: 'Skillnaden mellan axiom, definition och sats, och hur man bevisar påståenden om vinklar, jämna och udda tal och delbarhet.', href: null, icon: null, keywords: ['geometri','bevis','sats','axiom','definition','vsb','vsv','jämna tal','udda tal','delbarhet','yttervinkelsatsen'] },
              { num: '4.5', title: 'Pythagoras sats', description: 'Beräkna en okänd sida i en rätvinklig triangel med a² + b² = c², se varför satsen gäller och avgör om en triangel är rätvinklig.', href: null, icon: null, keywords: ['geometri','pythagoras sats','hypotenusa','katet','kateter','rätvinklig triangel','areabevis'] },
              { num: '4.6', title: 'Koordinatgeometri', description: 'Räkna ut avståndet mellan två punkter med Pythagoras sats, och hitta punkten mitt emellan dem med medelvärden.', href: null, icon: null, keywords: ['geometri','koordinatgeometri','avståndsformeln','mittpunktsformeln','avstånd','mittpunkt','koordinatsystem'] },
              { num: '4.7', title: 'Likformiga månghörningar', description: 'Likformiga figurer har samma form: vinklarna är lika stora och förhållandet mellan sidorna är lika. Bestäm okända sidor med ekvation eller skalfaktor.', href: null, icon: null, keywords: ['geometri','likformighet','likformiga månghörningar','skalfaktor','sidförhållande','motsvarande sidor','parallellogram'] },
              { num: '4.8', title: 'Likformiga trianglar', description: 'Två lika stora vinklar räcker för att trianglar ska vara likformiga. Beräkna till exempel höjden på en flaggstång med hjälp av skuggor.', href: null, icon: null, keywords: ['geometri','likformiga trianglar','likformighet','topptriangel','skugga','flaggstång','sidförhållande'] },
              { num: '4.9', title: 'Triangelsatserna', description: 'Beräkna sträckor i trianglar med topptriangelsatsen, transversalsatsen och bisektrissatsen, och se varför satserna gäller.', href: null, icon: null, keywords: ['geometri','triangelsatserna','topptriangelsatsen','transversalsatsen','bisektrissatsen','parallelltransversal','bisektris'] },
              { num: '4.10', title: 'Kongruens', description: 'Avgör om två trianglar är kongruenta med villkoren SVS, SSS och VSV, och använd det för att bestämma sidor och vinklar.', href: null, icon: null, keywords: ['geometri','kongruens','kongruenta trianglar','svs','sss','vsv','kongruensvillkor'] },
              { num: '4.11', title: 'Randvinkelsatsen', description: 'Medelpunktsvinkeln är dubbelt så stor som randvinkeln på samma cirkelbåge. Beräkna vinklar med satsen, tangenter och likbenta trianglar.', href: null, icon: null, keywords: ['geometri','cirkel','randvinkelsatsen','randvinkel','medelpunktsvinkel','cirkelbåge','tangent','halvcirkelbåge','följdsats'] },
              { num: '4.12', title: 'Kordasatsen och inskrivna fyrhörningar', description: 'När två kordor skär varandra är a · b = c · d. I en inskriven fyrhörning är motstående vinklar tillsammans 180°.', href: null, icon: null, keywords: ['geometri','cirkel','korda','kordasatsen','inskriven fyrhörning','motstående vinklar'] },
              { num: '4.S', title: 'Sammanfattning', description: 'Vinklar, bevis, Pythagoras sats, likformighet, kongruens och cirkelns satser: kapitlets begrepp, formler och metoder samlade inför provet.', href: null, icon: null, keywords: ['sammanfattning','repetition','prov','provkoll','formler','geometri','pythagoras sats','likformighet','kongruens','randvinkelsatsen','kordasatsen'] },
            ],
          },
          'Logaritmer': {
            number: 5,
            intro: 'Potensekvationer löser vi med rötter, men när *x* står i exponenten behöver vi tiologaritmer. Vi definierar lg, bevisar logaritmlagarna och räknar ut hur lång tid en exponentiell förändring tar. Vi arbetar också med logaritmiska skalor som pH. Till sist kommer logaritmer med andra baser än 10.',
            sections: [
              { num: '5.1', title: 'Exponential- och potensekvationer', description: 'Står variabeln i basen löser vi ekvationen med rötter. Står den i exponenten löser vi ekvationen grafiskt.', href: null, icon: null, keywords: ['logaritmer','potensekvation','exponentialekvation','förändringsfaktor','exponentiell förändring','grafisk lösning'] },
              { num: '5.2', title: 'Tiologaritmer', description: 'Vad ska 10 upphöjas till för att det ska bli ett visst tal? Bestäm och uppskatta tiologaritmer, och skriv tal som potenser med basen 10.', href: null, icon: null, keywords: ['logaritmer','tiologaritm','lg','logaritm','tians exponent','definition','tiopotens'] },
              { num: '5.3', title: 'Exponentialekvationer och tiologaritmer', description: 'Lös exponentialekvationer genom att skriva båda led med basen 10, och lös logaritmekvationer genom att skriva dem i potensform.', href: null, icon: null, keywords: ['logaritmer','exponentialekvation','logaritmekvation','potensform','logaritmform','basen 10'] },
              { num: '5.4', title: 'Logaritmlagarna', description: 'Tre lagar för att räkna med logaritmer, med bevis. Den tredje lagen, lg xᵖ = p · lg x, ger ett kortare sätt att lösa exponentialekvationer.', href: null, icon: null, keywords: ['logaritmer','logaritmlagarna','logaritmlagar','första logaritmlagen','andra logaritmlagen','tredje logaritmlagen','logaritmera'] },
              { num: '5.5', title: 'Tillämpningar av logaritmer', description: 'Räkna ut tiden vid exponentiell förändring med logaritmer, till exempel för sparpengar och kol-14, och förstå logaritmiska skalor som pH.', href: null, icon: null, keywords: ['logaritmer','tillämpningar','ränta','sparkonto','exponentiell tillväxt','värdeminskning','fördubblingstid','halveringstid','kol-14','logaritmisk skala','pH','decibel','magnitud'] },
              { num: '5.6', title: 'Logaritmer med andra baser', description: 'Logaritmen för valfri bas: definitionen, byte till tiologaritmer, logaritmlagarna för alla baser och logaritmekvationer.', href: null, icon: null, keywords: ['logaritmer','andra baser','generella logaritmer','log2','logaritm med bas','tvålogaritm','byta bas','logaritmekvation'] },
              { num: '5.S', title: 'Sammanfattning', description: 'Tiologaritmer, logaritmlagarna, exponentialekvationer, exponentiell förändring och pH: kapitlets begrepp, formler och metoder samlade inför provet.', href: null, icon: null, keywords: ['sammanfattning','repetition','prov','provkoll','formler','logaritmer','logaritmlagarna','exponentialekvation','lg'] },
            ],
          },
          'Statistik': {
            number: 6,
            intro: 'Vi beskriver ett datamaterial med lägesmått (medelvärde, median och typvärde) och med spridningsmått (variationsbredd, kvartilavstånd och standardavvikelse), för hand och i GeoGebra. Med normalfördelningen beräknar vi andelar i procent. Kapitlet avslutas med regression, där vi anpassar räta linjer och andra modeller till mätvärden och bedömer hur bra de passar.',
            sections: [
              { num: '6.1', title: 'Lägesmått', description: 'Medelvärde, median och typvärde, vilket mått som passar och hur de bestäms ur frekvenstabeller och histogram.', href: null, icon: null, keywords: ['statistik','lägesmått','medelvärde','median','typvärde','frekvens','frekvenstabell','extremvärde','klasser','klassmitt','histogram'] },
              { num: '6.2', title: 'Spridningsmått, lådagram och percentiler', description: 'Variationsbredd, kvartiler och kvartilavstånd, hur ett lådagram ritas och tolkas samt vad percentiler visar.', href: null, icon: null, keywords: ['statistik','spridningsmått','variationsbredd','lådagram','kvartil','kvartiler','kvartilavstånd','percentil','percentiler'] },
              { num: '6.3', title: 'Statistik med digitala verktyg', description: 'Lägesmått, spridningsmått, percentiler och lådagram med kalkylbladet i GeoGebra.', href: null, icon: null, keywords: ['statistik','digitala verktyg','geogebra','envariabelanalys','kalkylblad','frekvenstabell','percentil'] },
              { num: '6.4', title: 'Standardavvikelse', description: 'Hur långt från medelvärdet värdena brukar ligga: σ vid totalundersökning och s vid stickprov.', href: null, icon: null, keywords: ['statistik','standardavvikelse','spridning','sigma','stickprov','totalundersökning','avvikelse'] },
              { num: '6.5', title: 'Normalfördelning', description: 'Normalfördelningskurvans procentsatser 34,1 %, 13,6 % och 2,3 %, och sannolikhetskalkylatorn för alla andra gränser.', href: null, icon: null, keywords: ['statistik','normalfördelning','normalfördelningskurva','klockkurva','standardavvikelse','sannolikhetskalkylator','andel'] },
              { num: '6.6', title: 'Linjär regression', description: 'Anpassa en linje till mätvärden, tolka korrelationskoefficienten *r* och bedöm när linjen går att använda.', href: null, icon: null, keywords: ['statistik','linjär regression','regressionslinje','korrelation','korrelationskoefficient','spridningsdiagram','prognos'] },
              { num: '6.7', title: 'Olika regressionsmodeller', description: 'Välj mellan linjär, exponentiell, potens- och polynommodell med hjälp av kurvornas kännetecken och förklaringsgraden *r*².', href: null, icon: null, keywords: ['statistik','regressionsmodeller','regression','exponentiell modell','potensmodell','polynommodell','kurvanpassning','förklaringsgrad','determinationskoefficient'] },
              { num: '6.S', title: 'Sammanfattning', description: 'Lägesmått, spridningsmått, normalfördelning och regression: kapitlets begrepp, formler och metoder samlade inför provet.', href: null, icon: null, keywords: ['sammanfattning','repetition','prov','provkoll','formler','statistik','standardavvikelse','normalfördelning','regression','lådagram'] },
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
            intro: 'Kapitlet börjar med polynom: deras grad, värde och faktorer, och hur polynomekvationer löses. Sedan kommer rationella uttryck, som är bråk med polynom i täljaren och nämnaren. Vi räknar med dem som med vanliga bråk, och för att kunna förkorta dem faktoriserar vi polynomen, bland annat med hjälp av nollställena. Till sist möter vi gränsvärden, det värde ett uttryck närmar sig när variabeln går mot ett tal, och ser hur symbolhanterande hjälpmedel kan användas.',
            sections: [
              { num: '1.1', title: 'Polynom', description: 'Känn igen ett polynom och dess grad, beräkna värdet av ett polynom, multiplicera polynom och faktorisera genom att bryta ut och med kvadreringsreglerna eller konjugatregeln.', href: null, icon: null, keywords: ['polynom','grad','koefficient','konstantterm','värdet av ett polynom','multiplikation av polynom','utveckla','faktorisera','bryta ut','konjugatregeln','kvadreringsreglerna'] },
              { num: '1.2', title: 'Polynomekvationer', description: 'Lös polynomekvationer genom att dra roten ur båda led, bryta ut x eller byta variabel, och se hur polynomets faktorer hänger ihop med dess nollställen.', href: null, icon: null, keywords: ['polynomekvation','polynomfunktion','tredjegradsekvation','fjärdegradsekvation','nollställen','faktorer','faktorsatsen','nollproduktmetoden','substitution','byta variabel','graf','rötter'] },
              { num: '1.3', title: 'Förkortning och förlängning av rationella uttryck', description: 'Förläng rationella uttryck, och förkorta dem genom att faktorisera täljaren och nämnaren med utbrytning, konjugatregeln, kvadreringsreglerna eller nollställen.', href: null, icon: null, keywords: ['rationella uttryck','förkorta','förlänga','faktorisera','polynom','nollställen','konjugatregeln','bryta ut','gemensam faktor'] },
              { num: '1.4', title: 'Addition och subtraktion av rationella uttryck', description: 'Gör rationella uttryck liknämniga för att addera och subtrahera dem, och lös ekvationer med rationella uttryck genom att multiplicera båda led med minsta gemensamma nämnaren (MGN). Se upp för falska rötter.', href: null, icon: null, keywords: ['falsk rot','rationella uttryck','addera','subtrahera','liknämnigt','MGN','minsta gemensamma nämnaren','ekvationer','definitionsmängd','nollproduktmetoden'] },
              { num: '1.5', title: 'Multiplikation och division av rationella uttryck', description: 'Multiplicera och dividera rationella uttryck som vanliga bråk, och faktorisera för att kunna förkorta. Bestäm när en kvot är definierad, och lös ekvationer med ett bråk i vardera ledet.', href: null, icon: null, keywords: ['rationella uttryck','multiplikation','division','invertera','faktorisera','förkorta','ekvationer','definitionsmängd'] },
              { num: '1.6', title: 'Gränsvärden', description: 'Bestäm vad ett uttryck närmar sig när variabeln går mot ett tal eller mot oändligheten.', href: null, icon: null, keywords: ['gränsvärde','limes','oändlighet','tabellmetod','förkorta','lim','asymptot'] },
              { num: '1.7', title: 'Symbolhanterande hjälpmedel', description: 'Låt GeoGebra förenkla och faktorisera uttryck, lösa ekvationer exakt eller med decimaler och bestämma gränsvärden.', href: null, icon: null, keywords: ['symbolhanterande hjälpmedel','geogebra','cas','faktorisera','förenkla','lösa ekvationer','gränsvärde','digitala verktyg'] },
              { num: '1.S', title: 'Sammanfattning', description: 'Polynom, rationella uttryck, ekvationer och gränsvärden: kapitlets begrepp, formler och metoder samlade inför provet.', href: null, icon: null, keywords: ['sammanfattning','repetition','prov','provkoll','formler','rationella uttryck','gränsvärde','faktorisera','förkorta'] },
            ],
          },
          'Derivatan': {
            number: 2,
            intro: 'Derivatan visar hur snabbt en funktion förändras, det vill säga kurvans lutning i en punkt. Vi närmar oss den stegvis: först sekantens lutning mellan två punkter, sedan tangentens lutning i en enda punkt, och till sist derivatans definition som ett gränsvärde. Vi tolkar derivatan som förändringshastigheten i en punkt, beräknar den med digitala verktyg och undersöker när en funktion inte är deriverbar.',
            sections: [
              { num: '2.1', title: 'Sekantens lutning', description: 'Beräkna lutningen för en sekant, en rät linje genom två punkter på en kurva, och tolka den som en genomsnittlig förändringshastighet.', href: null, icon: null, keywords: ['sekant','riktningskoefficient','ändringskvot','k-värde','medellutning','förändringshastighet','derivata'] },
              { num: '2.2', title: 'Tangentens lutning', description: 'Rita tangenten i en punkt på en kurva och beräkna dess lutning ur två punkter på tangenten. Lutningen visar hur snabbt något förändras just där.', href: null, icon: null, keywords: ['derivata','tangent','tangentens lutning','riktningskoefficient','förändringshastighet','momentanhastighet','graf','lutning','k-värde'] },
              { num: '2.3', title: 'Derivatans definition', description: 'Derivatan som gränsvärde: sekantens lutning då avståndet h mellan punkterna går mot 0.', href: null, icon: null, keywords: ['derivata', 'derivatans definition', 'gränsvärde', 'sekant', 'tangent', 'lutning', 'differentialkvot'] },
              { num: '2.4', title: 'Använda derivata', description: 'Tolka derivatan som en förändringshastighet, bestäm den ur en graf eller en tabell och beräkna den med GeoGebra.', href: null, icon: null, keywords: ['derivata','tolka derivata','förändringshastighet','geogebra','symbolhanterande hjälpmedel','digitala hjälpmedel','momentanhastighet'] },
              { num: '2.5', title: 'Deriverbarhet och absolutbelopp', description: 'Kontinuerliga och diskontinuerliga funktioner, absolutbelopp och varför en hörnpunkt aldrig är deriverbar.', href: null, icon: null, keywords: ['derivata','deriverbarhet','absolutbelopp','kontinuerlig','diskontinuerlig','hörnpunkt','hörn','hopp','språng','gränsvärde'] },
              { num: '2.S', title: 'Sammanfattning', description: 'Sekant och tangent, derivatans definition, derivatan i tillämpningar, absolutbelopp och deriverbarhet: kapitlets begrepp, formler och metoder samlade inför provet.', href: null, icon: null, keywords: ['sammanfattning','repetition','prov','provkoll','formler','derivata','derivatans definition','sekant','tangent','ändringskvot','förändringshastighet','absolutbelopp','kontinuerlig','deriverbarhet'] },
            ],
          },
          'Deriveringsregler': {
            number: 3,
            intro: 'Det tar tid att derivera med derivatans definition varje gång. Här tar vi fram deriveringsregler som gör det snabbt: potensregeln, derivering av polynom term för term och reglerna för exponentialfunktionerna eˣ, eᵏˣ och aˣ. Sedan använder vi reglerna för att bestämma förändringshastigheter och tangenters ekvationer, både för hand och med digitala verktyg.',
            sections: [
              { num: '3.1', title: 'Derivatan av enkla potensfunktioner', description: 'Deriveringsregler för potenser, koefficienter och konstanta funktioner, och hur du beräknar derivatans värde i en punkt.', href: null, icon: null, keywords: ['derivata','deriveringsregler','potensfunktion','derivatans definition','koefficient','konstant funktion'] },
              { num: '3.2', title: 'Derivatan av polynomfunktioner', description: 'Derivera polynom term för term, bestäm tangentens lutning i en punkt och hitta punkten där lutningen är given.', href: null, icon: null, keywords: ['derivata','polynom','deriveringsregler','term för term','potensregeln','summaregeln','polynomfunktion'] },
              { num: '3.3', title: 'Mer om derivatan av potensfunktioner', description: 'Derivera rötter och bråk med variabeln i nämnaren genom att först skriva om dem som potenser.', href: null, icon: null, keywords: ['derivata','derivering','potensregeln','potensfunktioner','negativa exponenter','rationella exponenter','rotuttryck','deriveringsregler'] },
              { num: '3.4', title: 'Derivatan av eˣ', description: 'Talet e är den bas som gör att exponentialfunktionen är sin egen derivata. Derivatans definition visar varför, och funktioner med eˣ deriveras.', href: null, icon: null, keywords: ['derivata','exponentialfunktion','talet e','eulers tal','gränsvärde','deriveringsregler','irrationellt tal','eˣ','aˣ'] },
              { num: '3.5', title: 'Derivatan av eᵏˣ och aˣ', description: 'Den naturliga logaritmen ln, ekvationer med basen e och reglerna för att derivera eᵏˣ och aˣ.', href: null, icon: null, keywords: ['derivator','deriveringsregler','exponentialfunktioner','derivatan av e^x','naturliga logaritmen','ln','basbyte','exponentialfunktion','lathund'] },
              { num: '3.6', title: 'Tillämpningar av derivata', description: 'Förändringshastighet vid en tidpunkt, obekanta konstanter i en modell och tangentens ekvation.', href: null, icon: null, keywords: ['derivata','tillämpningar','förändringshastighet','tillväxthastighet','tangent','tangentens ekvation','räta linjens ekvation','konstant','exponentialfunktion','tolka derivata'] },
              { num: '3.7', title: 'Tillämpningar av derivata med digitala hjälpmedel', description: 'Derivera och lös ekvationer med GeoGebra, ta reda på var lutningen är minst och skriv om exponentialfunktioner med basen e.', href: null, icon: null, keywords: ['derivata','deriveringsregler','geogebra','digitala hjälpmedel','tillämpningar','exponentialfunktion','basen e','tillväxthastighet','nlös','extrempunkt'] },
              { num: '3.S', title: 'Sammanfattning', description: 'Deriveringsreglerna, talet e, naturliga logaritmen och tangentens ekvation: kapitlets begrepp, formler och metoder samlade inför provet.', href: null, icon: null, keywords: ['sammanfattning','repetition','prov','provkoll','formler','deriveringsregler','potensregeln','derivata','exponentialfunktion','talet e','tangentens ekvation'] },
            ],
          },
          'Kurvor och extremvärden': {
            number: 4,
            intro: 'Med hjälp av derivatan kan vi avgöra hur grafen till en funktion ser ut. Derivatans tecken visar var funktionen växer och avtar, och derivatans nollställen leder till extrempunkterna. Andraderivatan visar hur kurvan böjer sig. Vi bestämmer största och minsta värdet i ett intervall och löser extremvärdesproblem om bland annat areor, volymer och intäkter, både för hand och med digitala verktyg.',
            sections: [
              { num: '4.1', title: 'Växande och avtagande funktion', description: 'Avgör i vilka intervall en funktion växer och avtar, ur funktionens graf, ur derivatans graf eller genom att derivera och göra en teckentabell.', href: null, icon: null, keywords: ['växande','avtagande','strängt växande','strängt avtagande','derivatans tecken','teckentabell','lutning','graf'] },
              { num: '4.2', title: 'Derivatans nollställen', description: 'Lös ekvationen f\'(x) = 0 och avgör med en teckentabell om du har hittat en maximipunkt, en minimipunkt eller en terrasspunkt.', href: null, icon: null, keywords: ['derivata','extrempunkt','lokal maximipunkt','lokal minimipunkt','terrasspunkt','teckentabell','extremvärde','nollställe','karaktär'] },
              { num: '4.3', title: 'Största och minsta värde i ett intervall samt kurvkonstruktion', description: 'Bestäm det största och det minsta värdet i ett slutet intervall genom att jämföra ändpunkterna med extrempunkterna, och skissa grafen med hjälp av teckentabellen.', href: null, icon: null, keywords: ['extremvärde','störst','minst','intervall','ändpunkt','ändpunkter','kurvkonstruktion','teckentabell','maximipunkt','minimipunkt','skissa graf'] },
              { num: '4.4', title: 'Andraderivatan och funktionens graf', description: 'Andraderivatan visar hur kurvan böjer sig. Är den positiv är kurvan konvex, är den negativ är kurvan konkav, och där den byter tecken finns en inflexionspunkt.', href: null, icon: null, keywords: ['andraderivata','konvex','konkav','inflexionspunkt','kurvform','derivata','f bis av x'] },
              { num: '4.5', title: 'Andraderivatan och lokala extrempunkter', description: 'Använd andraderivatan för att avgöra om en punkt med vågrät tangent är en maximipunkt eller en minimipunkt, och vet vad du gör när andraderivatan är noll.', href: null, icon: null, keywords: ['andraderivata','extrempunkt','maximipunkt','minimipunkt','terrasspunkt','konkav','konvex','teckentabell','lokal extrempunkt'] },
              { num: '4.6', title: 'Extremvärdesproblem', description: 'Teckna en funktion för det som ska bli störst eller minst, till exempel en intäkt eller en area, och använd derivatan för att lösa problemet.', href: null, icon: null, keywords: ['extremvärdesproblem','optimeringsproblem','optimering','maximal area','maximal intäkt','derivata','extrempunkt','andraderivata','maximivärde','minimivärde'] },
              { num: '4.7', title: 'Extremvärdesproblem med digitalt hjälpmedel', description: 'Teckna en funktion för det som ska bli störst eller minst, låt GeoGebra hitta extrempunkten och kontrollera med grafen att punkten ligger i intervallet.', href: null, icon: null, keywords: ['extremvärdesproblem','geogebra','digitalt hjälpmedel','extrempunkt','optimering','graf','definitionsmängd'] },
              { num: '4.S', title: 'Sammanfattning', description: 'Teckentabeller, extrempunkter, andraderivatan och extremvärdesproblem: kapitlets begrepp, formler och metoder samlade inför provet.', href: null, icon: null, keywords: ['sammanfattning','repetition','prov','provkoll','formler','extrempunkt','teckentabell','andraderivata','extremvärdesproblem','kurvkonstruktion'] },
            ],
          },
          'Integraler': {
            number: 5,
            intro: 'Att integrera är motsatsen till att derivera. Vi börjar med primitiva funktioner, där vi går från derivatan tillbaka till funktionen, och bestämmer konstanten C ur ett villkor. Sedan tolkar vi en integral som arean under en kurva och beräknar den exakt med integralkalkylens fundamentalsats. Till sist beräknar vi arean mellan kurvor och löser tillämpningar, till exempel en sträcka ur en hastighet.',
            sections: [
              { num: '5.1', title: 'Primitiva funktioner', description: 'Gå från derivatan tillbaka till funktionen med reglerna för potenser, konstanter och exponentialfunktioner, och skilj på en och samtliga primitiva funktioner.', href: null, icon: null, keywords: ['primitiv funktion','primitiva funktioner','antiderivata','baklängesderivata','integraler','deriveringsregler baklänges','potensfunktion','exponentialfunktion','konstant C'] },
              { num: '5.2', title: 'Primitiva funktioner med villkor', description: 'Bestäm konstanten C med ett villkor, till exempel en punkt på grafen, och beräkna en sträcka ur en hastighet eller en acceleration.', href: null, icon: null, keywords: ['integraler','primitiv funktion','villkor','integrationskonstant','sträcka','hastighet','acceleration','integrera'] },
              { num: '5.3', title: 'Arean under en kurva', description: 'Dela området under en graf i smala rektanglar, skriv arean som en bestämd integral och avgör integralens tecken.', href: null, icon: null, keywords: ['integral', 'bestämd integral', 'area under kurva', 'riemannsumma', 'integraltecken', 'integrand'] },
              { num: '5.4', title: 'Integralkalkylens fundamentalsats', description: 'Beräkna en integral genom att sätta in gränserna i en primitiv funktion, och bestäm en okänd gräns när integralens värde är givet.', href: null, icon: null, keywords: ['integral','integraler','bestämd integral','integralkalkylens fundamentalsats','primitiv funktion','fundamentalsats','beräkna integraler'] },
              { num: '5.5', title: 'Beräkna integraler med digitalt hjälpmedel', description: 'Beräkna integraler med GeoGebra, exakt eller som närmevärde, även när det inte går för hand, och bestäm en okänd gräns.', href: null, icon: null, keywords: ['integraler','primitiv funktion','digitalt hjälpmedel','geogebra','cas-läget','standardläget','närmevärde','exakt värde','bestämd integral'] },
              { num: '5.6', title: 'Area mellan kurvor', description: 'Beräkna arean mellan två kurvor som en integral, hitta gränserna där kurvorna möts och dela upp området när den övre kurvan byts.', href: null, icon: null, keywords: ['integral', 'area mellan kurvor', 'övre funktion', 'undre funktion', 'skärningspunkter', 'geogebra', 'integralmellan', 'sammansatt area'] },
              { num: '5.7', title: 'Tillämpningar av integraler', description: 'Tolka integraler med hjälp av enheterna: sträcka ur hastighet, hastighet ur acceleration och en mängd ur ett flöde.', href: null, icon: null, keywords: ['integraler','tillämpningar','sträcka','hastighet','acceleration','enhetsanalys','tolka integraler','derivera','integrera'] },
              { num: '5.S', title: 'Sammanfattning', description: 'Primitiva funktioner, integralkalkylens fundamentalsats, area mellan kurvor och tillämpningar: kapitlets begrepp, formler och metoder samlade inför provet.', href: null, icon: null, keywords: ['sammanfattning','repetition','prov','provkoll','formler','integraler','primitiv funktion','bestämd integral','fundamentalsats','area'] },
            ],
          },
          'Trigonometri och triangelsatserna': {
            number: 6,
            intro: 'Trigonometrin knyter ihop vinklar och sträckor. Vi börjar i den rätvinkliga triangeln och utvidgar sinus, cosinus och tangens till alla vinklar med enhetscirkeln. Med den löser vi trigonometriska ekvationer. Med areasatsen, sinussatsen och cosinussatsen beräknar vi sedan sidor, vinklar och areor i vilken triangel som helst.',
            sections: [
              { num: '6.1', title: 'Trigonometri i rätvinkliga trianglar', description: 'Repetition från Matematik nivå 1c: bestäm sidor och vinklar med tangens, sinus, cosinus och deras inversa funktioner. Dela upp trianglar utan rät vinkel med en höjd.', href: null, icon: null, keywords: ['trigonometri','rätvinklig triangel','tangens','sinus','cosinus','hypotenusa','katet','motstående katet','närliggande katet','inversa funktioner','arctan','arcsin','arccos'] },
              { num: '6.2', title: 'Enhetscirkeln', description: 'En cirkel med radien 1 och medelpunkten i origo definierar sinus, cosinus och tangens för alla vinklar: cos *v* är punktens *x*-koordinat och sin *v* är dess *y*-koordinat.', href: null, icon: null, keywords: ['enhetscirkeln','enhetscirkel','sinus','cosinus','tangens','vinkel','moturs','negativ vinkel','period','trigonometri'] },
              { num: '6.3', title: 'Trigonometriska ekvationer', description: 'Lös ekvationerna sin *v* = *a* och cos *v* = *a* med enhetscirkeln och med räknare, och hitta båda lösningarna mellan 0° och 360°.', href: null, icon: null, keywords: ['trigonometri','trigonometriska ekvationer','enhetscirkeln','sinus','cosinus','inversa funktioner','ekvationer','vinklar'] },
              { num: '6.4', title: 'Trigonometriska ekvationer med tangens', description: 'Lös ekvationen tan *v* = *a* och hitta alla lösningar i ett intervall med hjälp av perioden 180°. Skriv om ekvationer med både sinus och cosinus till tangensekvationer.', href: null, icon: null, keywords: ['trigonometriska ekvationer','tangens','tan','invers funktion','period','tangens period','tan⁻¹','lösningar i intervall'] },
              { num: '6.5', title: 'Areasatsen', description: 'Beräkna arean av en triangel när två sidor och vinkeln mellan dem är kända, och bestäm vinkeln när arean är känd.', href: null, icon: null, keywords: ['trigonometri','areasatsen','triangelarea','mellanliggande vinkel','sinus','triangel'] },
              { num: '6.6', title: 'Sinussatsen', description: 'Bestäm sidor och vinklar i trianglar utan rät vinkel när en sida och dess motstående vinkel är kända, och avgör om det finns en eller två trianglar.', href: null, icon: null, keywords: ['sinussatsen','triangel','motstående vinkel','sida','vinkel','triangelsatserna','tvetydiga fallet','trigonometri'] },
              { num: '6.7', title: 'Cosinussatsen', description: 'Bestäm en sida när två sidor och vinkeln mellan dem är kända, och bestäm vinklarna när alla tre sidorna är kända. Pythagoras sats är ett specialfall.', href: null, icon: null, keywords: ['cosinussatsen','triangelsatserna','trigonometri','sinussatsen','vinkel','sida','mellanliggande vinkel'] },
              { num: '6.8', title: 'Tillämpningar av triangelsatserna', description: 'Välj rätt sats efter vad som är känt i triangeln, och räkna i flera steg när en triangel inte räcker. Med uppgifter om höjder och avstånd.', href: null, icon: null, keywords: ['triangelsatserna','tillämpningar','areasatsen','sinussatsen','cosinussatsen','höjdvinkel','elevationsvinkel','flaggstång','kulle','problemlösning'] },
              { num: '6.S', title: 'Sammanfattning', description: 'Enhetscirkeln, trigonometriska ekvationer och triangelsatserna: kapitlets begrepp, formler och metoder, med uträknade exempel.', href: null, icon: null, keywords: ['sammanfattning','repetition','prov','provkoll','formler','trigonometri','enhetscirkeln','areasatsen','sinussatsen','cosinussatsen'] },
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
          tagline: 'Matematikens fjärde nivå: trigonometri, derivata, integraler och komplexa tal.',
          paragraphs: [
            'Matematik fortsättning nivå 2 (Ma4) fördjupar analysen och öppnar en helt ny talvärld. Vi börjar med trigonometrin: enhetscirkeln och radianer, trigonometriska ekvationer och formler, och sinus- och cosinusfunktionernas grafer med amplitud, period och förskjutning. Sedan utvidgas derivatan till trigonometriska, exponential- och logaritmfunktioner, med kedjeregeln, produktregeln och kvotregeln. Vi använder den för kurvkonstruktion och asymptoter. Integralkapitlet tar oss från primitiva funktioner till area mellan kurvor, täthetsfunktioner och rotationskroppar. Nivån avslutas med de komplexa talen: räkning med i, det komplexa talplanet, polär form och de Moivres formel, ekvationen zⁿ = w och Eulers formel.',
            'Fokus ligger på att förstå varför metoderna fungerar, inte bara på att räkna rätt. Varje avsnitt har en teorigenomgång med exempel, övningsuppgifter i tre nivåer och en snabbkoll som visar att du hängt med.',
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
            intro: 'Trigonometrin lämnar de rätvinkliga trianglarna och flyttar in i enhetscirkeln, där vinklar mäts i både grader och radianer och sinus, cosinus och tangens definieras för alla vinklar. Vi löser trigonometriska ekvationer, härleder additions- och subtraktionsformlerna och trigonometriska ettan, och avslutar med funktionernas grafer med amplitud, period och förskjutning.',
            sections: [
              { num: '1.1', title: 'Trigonometri i rätvinkliga trianglar', description: 'Repetition: motstående och närliggande katet, sinus, cosinus, tangens och de inversa funktionerna i en rätvinklig triangel.', href: null, icon: null, keywords: ['trigonometri','rätvinklig triangel','hypotenusa','katet','motstående katet','närliggande katet','sinus','cosinus','tangens','invers','arcsin','arccos','arctan','vinkel'] },
{ num: '1.2', title: 'Enhetscirkeln', description: 'Sinus, cosinus och tangens för alla vinklar, tecknen i de fyra kvadranterna och exakta värden för 30°, 45° och 60°.', href: null, icon: null, keywords: ['enhetscirkel','sinus','cosinus','tangens','vinkel','koordinat','moturs','negativ vinkel','exakta värden','standardvinklar','trigonometri'] },
{ num: '1.3', title: 'Lösa trigonometriska ekvationer', description: 'En trigonometrisk ekvation har oändligt många lösningar. Skriv alla på en gång med en periodterm, också när det står en faktor framför *x*.', href: null, icon: null, keywords: ['trigonometriska ekvationer','samtliga lösningar','oändligt många lösningar','period','periodicitet','sinus','cosinus','tangens','inversa funktioner','grundlösning','enhetscirkeln','n·360°'] },
{ num: '1.4', title: 'Mer om trigonometriska ekvationer', description: 'Välj ut lösningarna i ett intervall, använd nollproduktmetoden och skriv om ekvationer med både sinus och cosinus till tangens.', href: null, icon: null, keywords: ['trigonometri','trigonometriska ekvationer','intervall','periodterm','samtliga lösningar','nollproduktmetoden','produkt lika med noll','tangens','eliminera term','heltal n','grader'] },
{ num: '1.5', title: 'Radianer', description: 'Mät vinklar med cirkelns radie, omvandla mellan grader och radianer och lös trigonometriska ekvationer med svar i radianer.', href: null, icon: null, keywords: ['radianer','grader','vinkelmått','enhetscirkel','omvandling','pi','helt varv','trigonometriska ekvationer','räknare','geogebra'] },
{ num: '1.6', title: 'Samband mellan vinklar i enhetscirkeln', description: 'Använd speglingar och vridningar i enhetscirkeln för att skriva om sinus och cosinus, till exempel för komplementvinklar, negativa vinklar och vinklar som är större än ett varv.', href: null, icon: null, keywords: ['enhetscirkel','komplementvinklar','samband mellan vinklar','spegling','symmetri','sinus','cosinus','negativa vinklar','radianer','trigonometri'] },
{ num: '1.7', title: 'Trigonometriska ettan', description: 'Summan av sinus i kvadrat och cosinus i kvadrat för samma vinkel är alltid 1. Så får du cosinus ur sinus, och så visar du en trigonometrisk identitet.', href: null, icon: null, keywords: ['trigonometri','trigonometriska ettan','sinus','cosinus','pythagoras','enhetscirkeln','kvadrant','identitet','omskrivning'] },
{ num: '1.8', title: 'Additions- och subtraktionsformler', description: 'Formler för sinus och cosinus av en summa eller skillnad av två vinklar och för dubbla vinkeln, med bevis i enhetscirkeln. Vi bestämmer exakta värden, förenklar uttryck och visar identiteter.', href: null, icon: null, keywords: ['additionsformler', 'subtraktionsformler', 'trigonometri', 'sinus', 'cosinus', 'dubbla vinkeln', 'exakta värden', 'enhetscirkel', 'trigonometriska identiteter', 'bevis'] },
{ num: '1.9', title: 'Formler och trigonometriska ekvationer', description: 'Trigonometriska ekvationer där uttrycket först skrivs om med additionsformlerna, formlerna för dubbla vinkeln eller trigonometriska ettan. Sedan löser vi dem med nollproduktmetoden eller *pq*-formeln.', href: null, icon: null, keywords: ['trigonometriska ekvationer','dubbla vinkeln','additionsformler','trigonometriska ettan','nollproduktmetoden','substitution','pq-formeln','radianer','allmän lösning'] },
{ num: '1.10', title: 'Sinus- och cosinusfunktionen', description: 'Från enhetscirkeln till graferna för sinus och cosinus: period, värdemängd och symmetri, och hur man löser trigonometriska ekvationer grafiskt.', href: null, icon: null, keywords: ['trigonometri','sinusfunktionen','cosinusfunktionen','graf','periodisk','period','värdemängd','enhetscirkel','trigonometrisk ekvation','grafisk lösning','radianer','grader'] },
{ num: '1.11', title: 'Amplitud och period', description: 'Vad $A$ och $B$ i $y = A \\sin Bx$ gör med kurvan. Bestäm amplituden och perioden ur funktionen, och funktionen ur grafen.', href: null, icon: null, keywords: ['amplitud','period','sinuskurva','trigonometrisk funktion','koefficient','spegling','y = A sin Bx','svängning','jämviktsläge','radianer','grader','maximivärde','minimivärde'] },
{ num: '1.12', title: 'Förskjutning i *x*- och *y*-led', description: 'Hur konstanterna C och D i y = A sin(Bx + C) + D flyttar en sinuskurva i sidled och höjdled, och hur alla fyra konstanterna bestäms ur en graf.', href: null, icon: null, keywords: ['trigonometri','förskjutning','sinuskurva','cosinuskurva','x-led','y-led','translation','faskonstant','jämviktsläge','graf','amplitud','period'] },
{ num: '1.13', title: 'Grafen till y = tan x', description: 'Varför grafen till tangens har lodräta asymptoter och perioden 180°, och hur perioden, förskjutningen och asymptoterna bestäms för y = tan(Bx + C) + D.', href: null, icon: null, keywords: ['trigonometri','tangens','tan','graf','asymptot','period','förskjutning','amplitud','sinus','cosinus','odefinierad'] },
{ num: '1.14', title: 'Grafen till y = a sin x + b cos x', description: 'Hur en sinuskurva och en cosinuskurva med samma period adderas till en enda sinuskurva, och hur amplituden och vinkeln v i rätt kvadrant bestäms.', href: null, icon: null, keywords: ['trigonometri','sinuskurva','cosinus','amplitud','största värde','minsta värde','förskjuten sinus','sammanslagning','a sin x + b cos x','fasförskjutning','ekvationssystem'] },
{ num: '1.15', title: 'Tillämpningar av trigonometriska funktioner', description: 'Harmoniska svängningar som modell för tidvatten, temperatur och rotation: amplitud, periodtid, jämviktsläge och fasförskjutning, och när modellen har ett visst värde.', href: null, icon: null, keywords: ['trigonometri','tillämpningar','sinusfunktion','harmonisk svängning','periodtid','period','amplitud','fasförskjutning','jämviktsläge','radianer','sinusmodell','växelström'] },
{ num: '1.S', title: 'Sammanfattning', description: 'Enhetscirkeln, radianer, trigonometriska formler och ekvationer, sinuskurvor och modeller: kapitlets begrepp, formler och metoder samlade inför provet.', href: null, icon: null, keywords: ['sammanfattning','repetition','prov','provkoll','formler','trigonometri','enhetscirkeln','radianer','trigonometriska ekvationer','amplitud','period'] },
            ],
          },
          'Derivata': {
            number: 2,
            intro: 'Vi repeterar derivatans definition och vad derivatans värde betyder. Sedan lär vi oss att derivera fler sorters funktioner: sammansatta funktioner med kedjeregeln, produkter och kvoter med egna regler, och funktioner med sinus, cosinus, tangens och ln. Med de nya reglerna löser vi extremvärdesproblem och skissar grafer. Till sist undersöker vi grafer med vertikala, horisontella och sneda asymptoter.',
            sections: [
{ num: '2.1', title: 'Derivatans definition och deriveringsregler', description: 'Repetition från Matematik fortsättning nivå 1c: derivatans definition som ett gränsvärde, deriveringsreglerna, derivatans värde och andraderivatan. Nytt är Leibniz notation, dy/dx.', href: null, icon: null, keywords: ['derivata','derivatans definition','gränsvärde','deriveringsregler','potensregeln','andraderivata','leibniz','derivatans värde','exponentialfunktion','term för term'] },
{ num: '2.2', title: 'Tolkningar av derivata', description: 'Derivatan som tangentens lutning och som förändringshastighet: tangentens ekvation, vad ett derivatavärde betyder och vilken enhet det har, samt hastighet och acceleration.', href: null, icon: null, keywords: ['derivata', 'tangent', 'tangentens lutning', 'k-värde', 'riktningskoefficient', 'förändringshastighet', 'momentan hastighet', 'räta linjens ekvation', 'tolkning', 'enhet'] },
{ num: '2.3', title: 'Derivatan av sammansatta funktioner och kedjeregeln', description: 'Yttre och inre funktion, varför derivatorna multipliceras och hur kedjeregeln används för potenser, exponentialfunktioner och rötter.', href: null, icon: null, keywords: ['kedjeregeln', 'sammansatt funktion', 'derivata', 'yttre funktion', 'inre funktion', 'inre derivata', 'yttre derivata', 'derivering', 'rotfunktion', 'exponentialfunktion'] },
{ num: '2.4', title: 'Tillämpningar av kedjeregeln', description: 'Samband mellan förändringshastigheter med kedjeregeln. Hur snabbt växer arean hos en oljefläck, och hur snabbt växer radien hos en ballong?', href: null, icon: null, keywords: ['kedjeregeln', 'leibniz notation', 'derivata', 'förändringshastighet', 'relaterade förändringshastigheter', 'oljefläck', 'ballong', 'area', 'volym', 'klot'] },
{ num: '2.5', title: 'Derivatan av sin x och cos x', description: 'Derivatan av sin x är cos x och derivatan av cos x är −sin x, när vinkeln mäts i radianer. Härledningen, varför det måste vara radianer och regeln tillsammans med kedjeregeln.', href: null, icon: null, keywords: ['derivata', 'trigonometriska funktioner', 'sinus', 'cosinus', 'radianer', 'kedjeregeln', 'deriveringsregler', 'derivatan av sin x', 'derivatan av cos x'] },
{ num: '2.6', title: 'Derivatan av exponential- och logaritmfunktioner', description: 'Derivatan av e^x, e^(kx), a^x och ln x, skriven med D(f(x)). Regeln för ln x härleds och används tillsammans med kedjeregeln.', href: null, icon: null, keywords: ['derivata','exponentialfunktion','logaritmfunktion','naturliga logaritmen','ln','kedjeregeln','deriveringsregler','e^x','a^x','D-notation'] },
{ num: '2.7', title: 'Produktregeln och kvotregeln', description: 'Derivera produkter med produktregeln y\' = f\'g + fg\' och kvoter med kvotregeln. Med kvotregeln får vi också derivatan av tan x.', href: null, icon: null, keywords: ['derivata','produktregeln','kvotregeln','deriveringsregler','tangens','tan x','produkt','kvot','derivering','derivera'] },
{ num: '2.8', title: 'Tillämpningar med digitala verktyg', description: 'Beräkna derivatans värde i GeoGebra, lös f\'(x) = 0 med NLös och hitta när något ändras snabbast. Även funktioner som deriveringsreglerna inte räcker till för.', href: null, icon: null, keywords: ['derivata', 'digitala verktyg', 'geogebra', 'nlös', 'nollställen', 'förändringshastighet', 'grafisk lösning', 'numerisk lösning', 'extrempunkt', 'tillämpning'] },
{ num: '2.9', title: 'Extremvärdesproblem (repetition)', description: 'Kort repetition av metoden och sedan funktioner som kräver de nya deriveringsreglerna: kvoter, sinus och cosinus i radianer, slutna intervall och ändpunkter.', href: null, icon: null, keywords: ['derivata','extremvärdesproblem','optimering','största värde','minsta värde','maximum','minimum','andraderivatan','extrempunkt','terrasspunkt'] },
{ num: '2.10', title: 'Extremvärdesproblem med digitala hjälpmedel', description: 'Rita funktionen i GeoGebra, bestäm extrempunkterna och jämför med ändpunkterna. Använd derivatans graf för att hitta när förändringen är snabbast.', href: null, icon: null, keywords: ['derivata','extremvärdesproblem','optimering','digitala hjälpmedel','geogebra','maximipunkt','minimipunkt','extrempunkt','förändringshastighet','maximal koncentration'] },
{ num: '2.11', title: 'Kurvkonstruktion med derivata', description: 'Skissa grafer med hjälp av derivatan när funktionen är en produkt eller innehåller sinus och cosinus: teckentabell, extrempunkter, terrasspunkter och ändpunkter.', href: null, icon: null, keywords: ['derivata','kurvkonstruktion','teckentabell','nollproduktmetoden','extrempunkt','maximipunkt','minimipunkt','terrasspunkt','skissa graf','ändpunkt'] },
{ num: '2.12', title: 'Vertikala och horisontella asymptoter', description: 'Asymptoter till rationella funktioner: vertikala där bara nämnaren är 0, horisontella som gränsvärdet när x går mot oändligheten. Hål i grafen och asymptoter åt bara ett håll.', href: null, icon: null, keywords: ['asymptot', 'vertikal asymptot', 'horisontell asymptot', 'rationell funktion', 'gränsvärde', 'nämnare', 'oändligheten', 'lodrät', 'vågrät', 'kurvanalys'] },
{ num: '2.13', title: 'Sneda asymptoter', description: 'Asymptoter som varken är vertikala eller horisontella. Funktionen skrivs om till en rät linje plus en restterm som går mot 0, genom att bråket delas upp eller med polynomdivision.', href: null, icon: null, keywords: ['sneda asymptoter', 'asymptot', 'rationella funktioner', 'polynomdivision', 'rät linje', 'restterm', 'gränsvärde', 'kurvor', 'riktningskoefficient', 'derivata'] },
{ num: '2.14', title: 'Kurvritning med hjälp av asymptoter', description: 'Skissa grafen till rationella funktioner. Bestäm vertikala, horisontella och sneda asymptoter, gör en teckentabell och rita en gren i taget.', href: null, icon: null, keywords: ['kurvritning', 'asymptoter', 'rationella funktioner', 'sned asymptot', 'lodrät asymptot', 'teckentabell', 'extrempunkter', 'derivata', 'grafskiss', 'gränsvärde'] },
{ num: '2.S', title: 'Sammanfattning', description: 'Kapitlets begrepp, deriveringsregler och metoder med uträknade exempel: kedjeregeln, produktregeln, kvotregeln, extremvärdesproblem, asymptoter och kurvritning.', href: null, icon: null, keywords: ['sammanfattning','repetition','prov','provkoll','formler','derivata','deriveringsregler','kedjeregeln','produktregeln','kvotregeln','asymptoter'] },
            ],
          },
          'Integraler': {
            number: 3,
            intro: 'Att bestämma en primitiv funktion är att derivera baklänges. Vi lär oss reglerna för sinus, cosinus och 1/*x* och använder integraler för att beräkna areor, också mellan två kurvor. Sedan beräknar vi storheter som energi, arbete och förflyttning, och sannolikheter med täthetsfunktioner. Till sist beräknar vi volymen av rotationskroppar, som bildas när ett område roterar kring en axel.',
            sections: [
{ num: '3.1', title: 'Primitiva funktioner', description: 'Primitiva funktioner till sin *kx*, cos *kx*, 1/*x* och *aᵏˣ*. Varför man dividerar med den inre derivatan, och hur ett villkor bestämmer konstanten.', href: null, icon: null, keywords: ['primitiv funktion', 'integraler', 'integrering', 'F(x)', 'integrationskonstant', 'exponentialfunktion', 'logaritm', 'sträcka hastighet acceleration', 'raket', 'antiderivata'] },
{ num: '3.2', title: 'Areaberäkning med integraler', description: 'Beräkna integraler med sinus, cosinus och 1/x. Bestäm arean av områden både över och under *x*-axeln, för hand och med absolutbelopp i GeoGebra.', href: null, icon: null, keywords: ['integral', 'area', 'bestämd integral', 'fundamentalsats', 'primitiv funktion', 'area under kurva', 'negativ integral', 'areaberäkning'] },
{ num: '3.3', title: 'Räkneregler för integraler', description: 'Flytta ut en konstant faktor, dela upp summor, skillnader och intervall och byt tecken när gränserna byter plats.', href: null, icon: null, keywords: ['integraler','räkneregler','konstant faktor','summa','differens','delintervall','additivitet','integrationsgränser','bestämd integral'] },
{ num: '3.4', title: 'Arean mellan två kurvor', description: 'Arean mellan två kurvor är integralen av den övre funktionen minus den undre. Bestäm gränserna, dela området där kurvorna byter plats och beräkna hela arean med absolutbelopp i GeoGebra.', href: null, icon: null, keywords: ['area mellan kurvor','integral','bestämd integral','skärningspunkter','övre funktion','undre funktion','primitiva funktioner','pq-formeln','geogebra','integralmellan'] },
{ num: '3.5', title: 'Beräkning av storheter med integraler', description: 'Integralen av en förändringshastighet ger förändringen, till exempel energi ur effekt och arbete ur kraft. Tolka integraler med hjälp av enheten och räkna på periodiska storheter i radianer.', href: null, icon: null, keywords: ['integraler','tillämpningar','sträcka','hastighet','effekt','energi','integralens enhet','enhetsanalys','volym','arbete','kraft','flöde','tidvatten','radianer','förändringshastighet'] },
{ num: '3.6', title: 'Täthetsfunktioner', description: 'Täthetsfunktioner kopplar integralen till sannolikhet: arean under grafen mellan två gränser är sannolikheten för ett intervall, och den totala arean är alltid 1. Likformig, normal- och exponentialfördelning.', href: null, icon: null, keywords: ['täthetsfunktion', 'sannolikhet', 'sannolikhetsfördelning', 'likformig fördelning', 'normalfördelning', 'exponentialfördelning', 'integral', 'area', 'kontinuerligt utfallsrum'] },
{ num: '3.7', title: 'Rotationskroppar', description: 'När ett område roterar kring *x*-axeln bildas en rotationskropp. Vi delar kroppen i tunna skivor och beräknar volymen med en integral, också när området ligger mellan två kurvor.', href: null, icon: null, keywords: ['rotationskropp', 'rotationskroppar', 'skivmetoden', 'volym', 'integral', 'rotation', 'x-axeln', 'volymenheter', 'nollställen', 'integralkalkyl'] },
{ num: '3.8', title: 'Mer om rotationskroppar (rotation kring *y*-axeln)', description: 'När ett område roterar kring *y*-axeln ligger skivorna ned. Radien är kurvans *x*-värde och gränserna är *y*-värden, så vi löser ut *x* ur kurvans ekvation.', href: null, icon: null, keywords: ['rotationskropp','rotation kring y-axeln','volym','integral','skivmetoden','skiva','lös ut x','bestämd integral','volymenheter'] },
{ num: '3.S', title: 'Sammanfattning', description: 'Kapitlets begrepp, formler och metoder med uträknade exempel: primitiva funktioner, areor, storheter, täthetsfunktioner och rotationskroppar.', href: null, icon: null, keywords: ['sammanfattning','repetition','prov','provkoll','formler','integraler','primitiv funktion','area','täthetsfunktion','rotationskropp'] },
            ],
          },
          'Komplexa tal': {
            number: 4,
            intro: 'Ekvationen *x*² = −9 har inga reella lösningar. Därför inför vi talet *i*, som har kvadraten −1, och räknar med komplexa tal. Då får alla andragradsekvationer lösningar, liksom polynomekvationer av högre grad. Vi ritar talen som visare i det komplexa talplanet och skriver dem på polär form. Då blir multiplikation en vridning, och vi kan beräkna höga potenser och lösa ekvationen *z*ⁿ = *w*. Till sist kopplar Eulers formel ihop exponentialfunktionen med sinus och cosinus.',
            sections: [
{ num: '4.1', title: 'Imaginära och komplexa tal', description: 'Den imaginära enheten i med i² = −1 gör att ekvationer som x² = −9 får lösningar. Komplexa tal på formen a + bi med realdel och imaginärdel, reella, imaginära och rent imaginära tal, och ekvationer som (x + 9)² = −49.', href: null, icon: null, keywords: ['komplexa tal','imaginära tal','imaginära enheten','i','realdel','imaginärdel','rent imaginärt tal','kvadratrot ur negativt tal','komplex rot','a + bi','talmängder'] },
{ num: '4.2', title: 'Beräkningar med komplexa tal', description: 'Addition, subtraktion och multiplikation med i² = −1, konjugatet, division genom att förlänga med nämnarens konjugat, och ekvationer där realdelar och imaginärdelar jämförs var för sig.', href: null, icon: null, keywords: ['komplexa tal','realdel','imaginärdel','konjugat','addition','subtraktion','multiplikation','division','identifikation','imaginära enheten'] },
{ num: '4.3', title: 'Andragradsekvationer med komplexa rötter', description: 'Lös andragradsekvationer med *pq*-formeln när diskriminanten är negativ. Är koefficienterna reella blir rötterna varandras konjugat. Även ekvationer med komplexa koefficienter, okända koefficienter och villkor för icke-reella rötter.', href: null, icon: null, keywords: ['komplexa tal','andragradsekvationer','pq-formeln','diskriminant','komplexa rötter','komplexkonjugat','icke-reella rötter','imaginära rötter','imaginära enheten'] },
{ num: '4.4', title: 'Polynomekvationer av högre grad och polynomdivision', description: 'Lös ekvationer av högre grad med nollproduktmetoden, faktorsatsen och polynomdivision. Restsatsen, algebrans fundamentalsats, multiplicitet och konjugerade par av icke-reella rötter.', href: null, icon: null, keywords: ['komplexa tal','polynomekvation','högre grad','faktorsatsen','polynomdivision','nollproduktmetoden','nollställe','tredjegradsekvation','faktorisering','konjugerade rötter','restsatsen','algebrans fundamentalsats','multiplicitet','dubbelrot'] },
{ num: '4.5', title: 'Komplexa tal som punkter och visare', description: 'I det komplexa talplanet är varje komplext tal en punkt eller en visare. Med visare kan vi addera och subtrahera talen som vektorer.', href: null, icon: null, keywords: ['komplexa tal','komplexa talplanet','argand-diagram','visare','realdel','imaginärdel','re-axel','im-axel','konjugat','addition'] },
{ num: '4.6', title: 'Polär form', description: 'Ett komplext tal kan beskrivas med visarens längd, absolutbeloppet, och visarens vinkel, argumentet. Vi skriver om mellan formen a + bi och polär form, och ser absolutbelopp som avstånd i talplanet.', href: null, icon: null, keywords: ['komplexa tal', 'polär form', 'rektangulär form', 'absolutbelopp', 'argument', 'visare', 'komplexa talplanet', 'argand', 'kvadrant'] },
{ num: '4.7', title: 'Multiplikation och division i polär form', description: 'När två komplexa tal multipliceras adderas argumenten och absolutbeloppen multipliceras. Visaren vrids och ändrar längd. Multiplikation med i är en vridning 90° moturs.', href: null, icon: null, keywords: ['komplexa tal','polär form','multiplikation','division','argument','absolutbelopp','vridning','multiplikation med i'] },
{ num: '4.8', title: 'Potenser av komplexa tal och de Moivres formel', description: 'De Moivres formel ger höga potenser snabbt: upphöj absolutbeloppet till n och multiplicera argumentet med n. Formeln ger också trigonometriska formler.', href: null, icon: null, keywords: ['komplexa tal', 'de moivres formel', 'potens', 'polär form', 'argument', 'absolutbelopp', 'exponent', 'rektangulär form'] },
{ num: '4.9', title: 'Ekvationen zⁿ = w', description: 'Ekvationen zⁿ = w har n lösningar. De ligger på en cirkel och är hörnen i en regelbunden månghörning. Vi hittar dem med polär form.', href: null, icon: null, keywords: ['komplexa tal','potensekvation','de moivre','polär form','rötter','enhetscirkel','regelbunden månghörning','argument','absolutbelopp','n-hörning'] },
{ num: '4.10', title: 'Eulers formel och talet eᶻ', description: 'Eulers formel eⁱᵛ = cos v + i sin v kopplar ihop exponentialfunktionen med sinus och cosinus. Vi skriver tal på exponentiell form och löser ekvationer med eᶻ.', href: null, icon: null, keywords: ['komplexa tal','eulers formel','eulers identitet','exponentiell form','polär form','argand','komplexa talplanet','exponentialfunktion','trigonometri'] },
{ num: '4.S', title: 'Sammanfattning', description: 'Kapitlets begrepp, formler och metoder med uträknade exempel: räkning med komplexa tal, polynomekvationer, polär form, de Moivres formel, ekvationen *z*ⁿ = *w* och Eulers formel.', href: null, icon: null, keywords: ['sammanfattning','repetition','prov','provkoll','formler','komplexa tal','imaginär enhet','polär form','de moivres formel','eulers formel'] },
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
      description: 'Läs av tabeller, stapel-, cirkel- och linjediagram, och upptäck när ett diagram ger en skev bild.',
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
      intro: 'Med kvadreringsreglerna och konjugatregeln utvecklar vi parenteser snabbt, och baklänges använder vi dem för att faktorisera. Sedan löser vi andragradsekvationer med nollproduktmetoden, *pq*-formeln och *abc*-formeln, ser hur diskriminanten avgör antalet lösningar och löser problem där svaren ska tolkas.',
      sektioner: ['2.1', '2.2', '2.3', '2.4', '2.5', '2.6', '2.7',
                  { fran: '2.S', egenTeori: true,
                    description: 'Kvadreringsreglerna, konjugatregeln, *pq*-formeln och diskriminanten: kapitlets begrepp, formler och metoder samlade inför provet.' }] },
    { kapitel: 'Andragradsfunktioner', sektioner: 'alla' },
    { kapitel: 'Geometri', sektioner: 'alla' },
    { kapitel: 'Logaritmer',
      intro: 'Potensekvationer löser vi med rötter, men när *x* står i exponenten behöver vi tiologaritmer. Vi definierar lg, bevisar logaritmlagarna och räknar ut hur lång tid en exponentiell förändring tar. Vi arbetar också med logaritmiska skalor som pH.',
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
        'Matematik nivå 2b bygger vidare på nivå 1b och riktar sig framför allt till Samhällsvetenskapsprogrammet och Ekonomiprogrammet. Vi lär oss att lösa linjära ekvationssystem med grafiska och algebraiska metoder, löser andragradsekvationer med nollproduktmetoden och *pq*-formeln, och undersöker andragradsfunktionernas parabler. I geometrikapitlet arbetar vi med satser och bevis, likformighet och kongruens. Med logaritmer kan vi sedan lösa ekvationer med *x* i exponenten. Nivån avslutas med statistik: spridningsmått, standardavvikelse, normalfördelning och regression.',
        'Fokus ligger på att förstå varför metoderna fungerar, inte bara på att räkna rätt. Varje avsnitt har en teorigenomgång med exempel, övningsuppgifter i tre nivåer och en snabbkoll som visar att du hängt med.',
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
      description: 'Repetera räta linjens ekvation och ekvationssystem, och beskriv områden i koordinatsystemet med olikheter. En rät linje delar koordinatsystemet i två halvplan.',
      href: null, icon: null,
      keywords: ['linjär optimering','olikheter','olikhet med två variabler','system av olikheter','halvplan','område','räta linjens ekvation','ekvationssystem','skärningspunkt','koordinatsystem','skugga'],
    },
    linjarOptimering: {
      title: 'Linjär optimering',
      description: 'Bivillkor ger ett tillåtet område, och målfunktionens bästa värde, till exempel den största vinsten eller den lägsta kostnaden, finns i ett av områdets hörn.',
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
      description: 'Vad är ett framtida belopp värt i dag? Dividera det med förändringsfaktorn upphöjd till antalet år.',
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
      description: 'Talföljder, nuvärde, geometrisk summa och annuitetslån: kapitlets begrepp, formler och metoder samlade inför provet.',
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
                    description: 'Olikheter och linjär optimering, sekant och tangent, derivatans definition, derivatan i tillämpningar och deriverbarhet: kapitlets begrepp, formler och metoder samlade inför provet.',
                    keywords: ['sammanfattning','repetition','prov','provkoll','formler','olikheter','linjär optimering','hörnpunkt','målfunktion','derivata','derivatans definition','sekant','tangent','ändringskvot','förändringshastighet','kontinuerlig','deriverbarhet'] }] },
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
      intro: 'Talen och räknesätten som allt annat bygger på: tal i decimalform, negativa tal, bråk, förhållanden, tiopotenser och prefix. Du lär dig också att avrunda, göra överslag och avgöra om ett svar är rimligt.',
      avsnitt: [
        A('1.1', 'Positionssystemet och tal i decimalform', 'Siffrornas värde efter sin plats, tal i decimalform och att räkna med dem i vardag och arbete.', ['tal','decimaltal','decimalform','positionssystemet','tiondel','hundradel','tusendel','storleksordning']),
        A('1.2', 'Negativa tal och prioriteringsregler', 'Räkna med negativa tal och i rätt ordning: parenteser, potenser, multiplikation och division före addition och subtraktion.', ['negativa tal','minus','tallinje','prioriteringsregler','räkneordning','parenteser']),
        A('1.3', 'Avrundning, överslag och rimlighet', 'Avrunda till lagom noggrannhet, räkna överslag i huvudet och bedöm om ett svar är rimligt.', ['avrundning','överslag','rimlighet','uppskatta','noggrannhet','huvudräkning']),
        A('1.4', 'Bråk i vardag och arbete', 'Bråk som del av en helhet, förlänga och förkorta, räkna ut en bråkdel av en mängd, och addera och subtrahera bråk.', ['bråk','täljare','nämnare','förlänga','förkorta','del av','blandad form']),
        A('1.5', 'Förhållande och blandningar', 'Vad förhållandet 1 : 4 betyder, och hur mycket som behövs av varje sort i saft, betong, hårfärg och recept.', ['förhållande','blandning','blandningsförhållande','proportion','recept','späda','koncentration']),
        A('1.6', 'Potenser och tiopotenser', 'Upprepad multiplikation skriven som potens, och tiopotenser för stora och små tal.', ['potens','exponent','bas','tiopotens','kvadrat','kubik']),
        A('1.7', 'Prefix och stora och små tal', 'Kilo, mega, milli och mikro: prefix och grundpotensform för tal som är mycket stora eller mycket små.', ['prefix','kilo','mega','giga','milli','mikro','grundpotensform','stora tal','små tal']),
        { fran: 'ma1c-1.11' },
        A('1.S', 'Sammanfattning', 'Kapitlets begrepp och metoder i kort form inför provet.', ['sammanfattning','repetition','prov','tal','bråk','förhållande','potenser','prefix']),
      ] },
    { namn: 'Mätning och enheter',
      intro: 'Att mäta och räkna med mått är vardag i nästan alla yrken. Kapitlet tar upp längd, massa, tid, area och volym, sammansatta enheter som km/h och kr/kg, mätosäkerhet och tolerans, hur man använder tumregler, tabeller och manualer, och måttens historia.',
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
      intro: 'Formler finns överallt i arbetslivet: för lön, materialåtgång, dosering och värme. Här lär du dig att sätta in värden i en formel, teckna och förenkla uttryck, lösa ekvationer och använda dem för att lösa problem. Du lär dig också att lösa ut en variabel ur en formel och att hitta formeln bakom ett mönster.',
      avsnitt: [
        A('3.1', 'Formler i arbetslivet: sätta in värden', 'Sätta in värden i formler från olika yrken och räkna i rätt ordning, också med negativa tal, bråkstreck och potenser.', ['formel','formler','sätta in värden','insättning','variabel','uttryck']),
        A('3.2', 'Teckna och förenkla uttryck', 'Skriva en situation som ett uttryck, förenkla det genom att slå ihop likadana termer och beräkna dess värde.', ['uttryck','teckna uttryck','förenkla','variabel','term','algebra']),
        A('3.3', 'Parenteser och faktorisering', 'Multiplicera in i parenteser och bryta ut en gemensam faktor.', ['parentes','multiplicera in','faktorisera','bryta ut','faktor','algebra']),
        A('3.4', 'Ekvationslösningens grunder', 'Vad en ekvation är och hur man löser den genom att göra samma sak i båda led.', ['ekvation','ekvationer','lösa ekvation','båda led','obekant','pröva']),
        A('3.5', 'Ekvationer med parenteser och variabler i båda led', 'Ekvationer där den obekanta står på båda sidor eller inuti en parentes.', ['ekvation','ekvationer','parentes','variabler i båda led','lösa ekvation']),
        A('3.6', 'Problemlösning med ekvationer', 'Att ställa upp en ekvation ur en textuppgift och lösa den.', ['problemlösning','ekvation','textuppgift','ställa upp ekvation']),
        A('3.7', 'Lösa ut en variabel ur en formel', 'Skriva om en formel så att variabeln man söker står ensam.', ['formel','lösa ut','skriva om formel','variabel']),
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
        A('5.3', 'Lån, ränta och amortering', 'Vad ett lån kostar: ränta, amortering och månadskostnad.', ['privatekonomi','lån','ränta','amortering','räntekostnad','månadskostnad','billån','rak amortering','annuitetslån','ränteavdrag']),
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
        A('6.4', 'Proportionalitet', 'När y alltid är samma tal gånger x: formeln y = kx, och grafen som är en rät linje genom origo.', ['proportionalitet','proportionell','y = kx','rät linje','origo','konstant']),
        A('6.5', 'Linjära funktioner: fast och rörlig kostnad', 'Formeln y = kx + m för något som ändras lika mycket hela tiden: startvärdet m, lutningen k och grafen som är en rät linje.', ['linjär funktion','rät linje','y = kx + m','fast kostnad','rörlig kostnad','lutning','k-värde','m-värde']),
        A('6.6', 'Exponentialfunktioner', 'Förändring med samma procent varje gång: y = C · a^x.', ['exponentialfunktion','exponentiell förändring','förändringsfaktor','tillväxt','avtagande','y = C · a^x']),
        A('6.7', 'Linjär eller exponentiell modell?', 'Välj rätt modell för ett förlopp och granska vad modellen säger om framtiden.', ['modell','linjär modell','exponentiell modell','prognos','hållbar utveckling','jämföra modeller']),
        A('6.S', 'Sammanfattning', 'Kapitlets funktionsbegrepp och modeller i kort form inför provet.', ['sammanfattning','repetition','prov','funktioner','graf','linjär','exponentiell']),
      ] },
    { namn: 'Geometri',
      intro: 'Geometri i praktiken. Du räknar ut omkrets, area och volym, räknar med vinklar och skala, och använder Pythagoras sats och trigonometri i rätvinkliga trianglar. Till sist räknar du med krafter som drar åt olika håll.',
      avsnitt: [
        A('7.1', 'Omkrets och area', 'Omkrets och area för rektanglar, trianglar, cirklar och sammansatta figurer.', ['geometri','omkrets','area','rektangel','triangel','cirkel','pi','sammansatt figur']),
        A('7.2', 'Volym och begränsningsarea', 'Volym och yta för rätblock, cylindrar och andra kroppar.', ['geometri','volym','begränsningsarea','rätblock','cylinder','kon','klot']),
        A('7.3', 'Vinklar', 'Mäta och räkna med vinklar, och vinkelsumman i en triangel.', ['geometri','vinkel','vinklar','grader','gradskiva','vinkelsumma','rät vinkel']),
        A('7.4', 'Skala och likformighet', 'Ritningar och kartor i skala, och likformiga figurer.', ['skala','ritning','karta','likformighet','förstoring','förminskning','areaskala']),
        A('7.5', 'Pythagoras sats', 'Räkna ut en sida i en rätvinklig triangel, och kontrollera att ett hörn är rätvinkligt.', ['pythagoras sats','rätvinklig triangel','hypotenusa','katet','diagonal','3-4-5']),
        A('7.6', 'Trigonometri i rätvinkliga trianglar', 'Räkna ut sidor och vinklar med tangens, sinus och cosinus, till exempel hur mycket ett tak eller en ramp lutar.', ['trigonometri','tangens','sinus','cosinus','lutning','takvinkel','ramp','vinkel']),
        A('7.7', 'Vektorer i arbetslivet', 'Räkna ut den resulterande kraften när flera krafter verkar samtidigt, och dela upp en sned kraft i komposanter.', ['vektor','vektorer','kraft','komposant','resultant','riktning','dragning']),
        A('7.S', 'Sammanfattning', 'Kapitlets begrepp, formler och metoder i kort form inför provet, med uträknade exempel.', ['sammanfattning','repetition','prov','geometri','area','volym','pythagoras sats']),
      ] },
    { namn: 'Sannolikhet och statistik',
      intro: 'Hur stor är risken, och vad visar en undersökning egentligen? Kapitlet tar upp sannolikhet, träddiagram och risk, att tolka och granska tabeller och diagram, undersökningar och skillnaden mellan samband och orsak.',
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
// (påbörjad 2026-12-13, lanserad 2026-12-15). Styrdokument:
// .claude/ma2a/PLAN.md.
//
// Samma upplägg som 1a: egna genomgångar (data/teori/ma2a-*.md) med
// programvarianter (data/program-1a.js, programvalet delas med 1a) och
// pennscener i data/ma2a-penna.js. Ett avsnitt delas med en annan kurs
// bara när det passar rakt av; då står { fran: '<källid>' } i listan och
// aliaset hamnar i window.MA2A_ALIAS. Redigera aldrig ett delat avsnitt
// "för 2a".
// ═══════════════════════════════════════════════════════════════════════
window.MA2A_ALIAS = {};
(function () {
  const A = (num, title, description, keywords, extra) =>
    Object.assign({ num, title, description, href: null, icon: null, keywords }, extra || {});
  const KAPITEL = [
    { namn: 'Algebra och andragradsekvationer',
      intro: 'Uttryck och formler från arbetslivet, kvadreringsreglerna och konjugatregeln, faktorisering och tre sätt att lösa andragradsekvationer. Kapitlet slutar med problemlösning och generella resonemang med algebra.',
      avsnitt: [
        A('1.1', 'Uttryck, ekvationer och formler i arbetslivet', 'Förenkla uttryck, lösa ekvationer och lösa ut en storhet ur en formel, med formler från olika yrken.', ['uttryck','förenkla','ekvation','formel','lösa ut','sätta in värden','algebra','repetition']),
        A('1.2', 'Kvadreringsreglerna', 'Utveckla (a + b)² och (a − b)², och se varför reglerna gäller med hjälp av en areafigur.', ['kvadreringsreglerna','kvadreringsregeln','utveckla','parentes','kvadrat','algebra']),
        A('1.3', 'Konjugatregeln', 'Produkten (a + b)(a − b) = a² − b², varför den gäller och hur den blir ett räknetrick.', ['konjugatregeln','konjugat','utveckla','parentes','algebra','huvudräkning']),
        A('1.4', 'Faktorisering', 'Skriva ett uttryck som en multiplikation: bryta ut det som är gemensamt och använda kvadreringsreglerna och konjugatregeln baklänges.', ['faktorisering','faktorisera','bryta ut','faktor','kvadreringsreglerna','konjugatregeln']),
        A('1.5', 'Ekvationer av typen *x*² = *a*', 'Ekvationer med *x*² som löses genom att dra roten ur båda led, och varför de oftast har två lösningar.', ['andragradsekvation','x² = a','kvadratrot','roten ur','två lösningar','ekvation']),
        A('1.6', 'Nollproduktmetoden', 'Lös ekvationer som *x*² − 6*x* = 0 genom att faktorisera. En produkt är 0 bara när någon av faktorerna är 0.', ['nollproduktmetoden','nollprodukt','faktorisera','andragradsekvation','ekvation']),
        A('1.7', '*pq*-formeln', 'Formeln som löser alla andragradsekvationer som går att skriva *x*² + *px* + *q* = 0, och hur du ser om det finns två, en eller ingen lösning.', ['pq-formeln','andragradsekvation','formel','diskriminant','rötter','lösningar']),
        A('1.8', 'Problemlösning med andragradsekvationer', 'Ställ upp en andragradsekvation ur ett problem, lös den och avgör om en eller båda lösningarna passar.', ['problemlösning','andragradsekvation','area','rektangel','ställa upp ekvation','rimlighet']),
        A('1.9', 'Mönster och generella resonemang med algebra', 'Beskriv mönster med ett uttryck för figur n och visa med algebra att något alltid gäller.', ['mönster','generellt','figur n','uttryck','visa att','resonemang','algebra']),
        A('1.S', 'Sammanfattning', 'Kapitlets regler och metoder i kort form inför provet.', ['sammanfattning','repetition','prov','kvadreringsreglerna','konjugatregeln','andragradsekvation','pq-formeln']),
      ] },
    { namn: 'Räta linjer och ekvationssystem',
      intro: 'Vad kostar jobbet, och när går ett företag med vinst? I kapitlet beskriver du sådant med räta linjer och tar fram linjens ekvation ur tabeller, grafer och punkter. Du löser ekvationssystem på tre sätt: grafiskt, med substitutionsmetoden och med additionsmetoden. Till sist löser du problem och räknar ut nollpunkten för ett företag.',
      avsnitt: [
        A('2.1', 'Linjära samband i arbetslivet', 'Samma linjära samband som tabell, graf och formel. Jämför kostnaden för två erbjudanden.', ['linjärt samband','tabell','graf','formel','fast kostnad','rörlig kostnad','repetition']),
        A('2.2', 'Räta linjens ekvation', 'y = kx + m, skärning med axlarna, lösa ut y och parallella linjer.', ['räta linjens ekvation','rät linje','lutning','k-värde','m-värde','parallella linjer','y = kx + m']),
        A('2.3', 'Bestämma en linjär funktion', 'Linjens ekvation ur två punkter, och en linje som anpassas till mätvärden.', ['linjär funktion','två punkter','riktningskoefficient','k-värde','anpassa linje','mätvärden','modell']),
        A('2.4', 'Grafisk lösning av ekvationssystem', 'Två linjer som skär varandra: skärningspunkten löser båda ekvationerna.', ['ekvationssystem','grafisk lösning','skärningspunkt','två linjer','digitala verktyg']),
        A('2.5', 'Substitutionsmetoden', 'Lös ut en variabel ur den ena ekvationen och sätt in uttrycket i den andra.', ['ekvationssystem','substitutionsmetoden','substitution','sätta in','lösa ut']),
        A('2.6', 'Additionsmetoden', 'Addera ekvationerna så att en variabel försvinner.', ['ekvationssystem','additionsmetoden','addera ekvationer','eliminera']),
        A('2.7', 'Problemlösning med ekvationssystem', 'Ställ upp ett ekvationssystem ur en textuppgift och tolka lösningen.', ['ekvationssystem','problemlösning','textuppgift','ställa upp','två obekanta']),
        A('2.8', 'Företagsekonomi: kostnad, intäkt och nollpunkt', 'När går en verksamhet med vinst? Kostnad och intäkt som linjer, och nollpunkten där de möts.', ['företagsekonomi','kostnad','intäkt','vinst','nollpunkt','break-even','fast kostnad','rörlig kostnad']),
        A('2.S', 'Sammanfattning', 'Kapitlets metoder för räta linjer, ekvationssystem och företagsekonomi i kort form inför provet.', ['sammanfattning','repetition','prov','räta linjens ekvation','ekvationssystem']),
      ] },
    { namn: 'Andragradsfunktioner',
      intro: 'Kapitlet börjar med funktioner: funktionsvärden, definitionsmängd och värdemängd. Sedan kommer andragradsfunktionerna, som kan beskriva en kastad boll, en portal eller vinsten i ett företag. Du lär dig att ta fram nollställen, symmetrilinje och extrempunkt, för hand och med GeoGebra, och att använda dem för att hitta ett största eller minsta värde.',
      avsnitt: [
        A('3.1', 'Funktionsbegreppet', 'Räkna med f(x), sätt in uttryck som f(a + 1) och ange vilka värden x och y kan ha: definitionsmängd och värdemängd.', ['funktion','f(x)','funktionsvärde','definitionsmängd','värdemängd','graf']),
        A('3.2', 'Grafen till en andragradsfunktion', 'Rita en parabel och bestäm dess nollställen, symmetrilinje och extrempunkt, ur grafen och ur formeln.', ['andragradsfunktion','parabel','nollställen','symmetrilinje','extrempunkt','maximipunkt','minimipunkt']),
        A('3.3', 'Största och minsta värde i tillämpningar', 'Största area, bästa pris och kallast på natten. En parabel ur bredd och höjd.', ['största värde','minsta värde','maxarea','vinst','andragradsfunktion','modell','optimering']),
        A('3.4', 'Andragradsfunktioner med digitala verktyg', 'Lös ekvationer, hitta extrempunkter och jämför två grafer med GeoGebra.', ['digitala verktyg','geogebra','grafräknare','andragradsekvation','grafisk lösning','skärningspunkt']),
        A('3.S', 'Sammanfattning', 'Kapitlets begrepp om funktioner och parabler i kort form inför provet.', ['sammanfattning','repetition','prov','andragradsfunktion','parabel','funktion']),
      ] },
    { namn: 'Potenser och exponentialekvationer',
      intro: 'Kapitlet börjar med potenslagarna och med exponenter som är negativa eller bråk. Sedan arbetar du med potensfunktioner och potensekvationer. Efter det kommer förändringsfaktorn och exponentialfunktioner, som beskriver något som ändras med samma procent varje gång, och du löser exponentialekvationer med graf, räknare och GeoGebra. Till sist väljer du modeller och granskar dem.',
      avsnitt: [
        A('4.1', 'Potenslagarna', 'Räkna med potenser med samma bas, och varför lagarna gäller.', ['potenser','potenslagarna','exponent','bas','multiplikation','division']),
        A('4.2', 'Negativa och rationella exponenter', 'Exponenten noll, negativa exponenter och exponenter i bråkform som rötter.', ['potenser','negativ exponent','exponenten noll','rationell exponent','rot','kvadratrot']),
        A('4.3', 'Potensfunktioner', 'Funktioner på formen y = C · xᵃ, deras grafer och vad som händer när x blir dubbelt så stort.', ['potensfunktion','y = C · x^a','graf','exponent','modell']),
        A('4.4', 'Potensekvationer', 'Dra roten ur båda led i ekvationer som x³ = 125, och avgör hur många lösningar de har.', ['potensekvation','rot','rationell exponent','ekvation','lösa']),
        A('4.5', 'Exponentialfunktioner och förändringsfaktor', 'Förändring med samma procent varje gång, och en modell ur två värden.', ['exponentialfunktion','förändringsfaktor','procent','tillväxt','minskning','modell']),
        A('4.6', 'Exponentialekvationer med digitala verktyg', 'När når ett värde en viss gräns? Lös exponentialekvationer med en graf, genom att prova dig fram och med GeoGebra.', ['exponentialekvation','digitala verktyg','grafisk lösning','prova sig fram','skärning','halvering','fördubbling','geogebra','förändringsfaktor']),
        A('4.7', 'Välja och granska modeller', 'Linjär, exponentiell eller potensmodell? Välj modell utifrån en tabell och avgör om svaret går att lita på.', ['modell','linjär modell','exponentiell modell','potensmodell','prognos','hållbar utveckling','kritisk granskning']),
        A('4.S', 'Sammanfattning', 'Kapitlets potenslagar, funktioner och ekvationer i kort form inför provet.', ['sammanfattning','repetition','prov','potenser','potensekvation','exponentialekvation']),
      ] },
    { namn: 'Statistik',
      intro: 'Hur beskriver man många värden med några få tal, och hur utspridda är de? Kapitlet tar upp lägesmått, histogram, percentiler och lådagram, standardavvikelse, normalfördelningen och hur man granskar statistik kritiskt.',
      avsnitt: [
        A('5.1', 'Lägesmått och diagram', 'Medelvärde, median och typvärde, hur ett extremvärde påverkar dem, och histogram med klasser.', ['statistik','lägesmått','medelvärde','median','typvärde','extremvärde','diagram','histogram','klassmitt']),
        A('5.2', 'Spridningsmått, percentiler och lådagram', 'Variationsbredd, kvartiler, kvartilavstånd, percentiler och hur ett lådagram läses av.', ['statistik','spridningsmått','variationsbredd','kvartil','kvartilavstånd','percentil','lådagram']),
        A('5.3', 'Standardavvikelse', 'Ett mått på hur mycket värdena sprider sig kring medelvärdet, beräknat med digitala verktyg.', ['statistik','standardavvikelse','spridning','medelvärde','digitala verktyg','kalkylprogram']),
        A('5.4', 'Normalfördelning', 'Den klockformade fördelningen och andelarna inom en och två standardavvikelser.', ['statistik','normalfördelning','standardavvikelse','normalfördelningskurva','andel','sannolikhet']),
        A('5.5', 'Granska statistik kritiskt', 'Diagram som bara visar en del av tiden, procent utan antal och vad ett medelvärde döljer.', ['statistik','kritisk granskning','missvisande diagram','vilseledande diagram','urval','procentenheter','medelvärde','spridning','samband och orsak']),
        A('5.S', 'Sammanfattning', 'Kapitlets statistiska mått och metoder i kort form inför provet.', ['sammanfattning','repetition','prov','statistik','standardavvikelse','normalfördelning']),
      ] },
    { namn: 'Geometri och matematikens historia',
      intro: 'Kapitlet börjar med Pythagoras sats: du räknar ut sidor, svarar exakt och avgör om en vinkel är 90°, större eller mindre. Sedan räknar du ut avstånd och mittpunkter i ett koordinatsystem, och mått som saknas när du vet arean eller volymen. Till sist får du se varifrån en del av matematiken i kursen kommer.',
      avsnitt: [
        A('6.1', 'Pythagoras sats', 'Räkna ut sidor och svara exakt, se varför satsen gäller, avgöra om en vinkel är större eller mindre än 90° och lösa problem med två okända sidor.', ['geometri','pythagoras sats','rätvinklig triangel','hypotenusa','katet','bevis']),
        A('6.2', 'Avstånd i koordinatsystem', 'Räkna ut hur långt det är mellan två punkter och vilken punkt som ligger mitt emellan dem.', ['geometri','avståndsformeln','avstånd','mittpunkt','koordinatsystem','pythagoras sats']),
        A('6.3', 'Geometri som leder till ekvationer', 'Räkna ut ett mått som saknas, till exempel diametern på en tank, när du vet arean eller volymen.', ['geometri','area','volym','ekvation','andragradsekvation','tillämpning']),
        A('6.4', 'Matematikens historia', 'Från babyloniernas lertavlor och al-Khwarizmis figurer till Descartes, och varför bevis behövs.', ['historia','matematikens historia','babylonier','pythagoras','euklides','bevis','descartes','al-khwarizmi','algebra','basen 60']),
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
            // Numret som skrivs ut. `num` är avsnittets fasta id (se filhuvudet).
            visas: String(section.visas || section.num),
          });
        }
      }
    }
  }
  return out;
})();

// Engelsk översättning (data/en/katalog.js) läggs ovanpå när sidan visas på engelska.
if (window.I18N) window.I18N.overlay('katalog');
