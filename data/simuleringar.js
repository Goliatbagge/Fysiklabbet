// Fysiklabbet — namn på simuleringarna i sim-listan (simuleringar.html).
//
// Simuleringslistan ärver INTE teoriavsnittens titlar. Här ges varje
// simuleringsfil namn efter VAD den simulerar. En fil som innehåller flera
// fristående simuleringar listas som FLERA poster — ange då en array.
//
// Ordning och områdesindelning kommer fortfarande från data/katalog.js
// (teori-ordningen). Den här filen styr bara namn (och ev. egen beskrivning).
//
// Värde per href:
//   'Namn'                              — en simulering (beskrivning ärvs från avsnittet)
//   ['Namn A', 'Namn B']               — flera simuleringar (beskrivning ärvs)
//   [{ name, desc, href, kw }, …]      — flera, med egna beskrivningar/djuplänkar
//
// href per post: utelämnas → avsnittets fil. Anges (t.ex. med ?sim=globe)
// → raden öppnar exakt den simuleringen direkt.
//
// Saknas en href här används avsnittets titel som reserv.
//
// kw per post: nyckelord för sökrutan (data/sok.js). Ett avsnitt med EN
// simulering ärver avsnittets keywords från data/katalog.js; har avsnittet
// FLERA simuleringar ärvs de inte (annars skulle en sökning på
// "bandgenerator" också träffa "Elektrisk influens") — ge då varje
// simulering egna kw så att var och en går att hitta på sina begrepp.

window.SIM_NAMES = {
  // ── Fysik nivå 1 ────────────────────────────────────────────────────────
  'fysik1-densitet-app.html': 'Densitet',
  'fysik1-vektoraddition-app.html': 'Vektoraddition',
  'fysik1-stracka-tid-app.html': 'Läge-tid-diagram',
  'fysik1-tyngdfaktor-jorden.html': [
    { name: 'Fritt fall i vakuum', href: 'fysik1-tyngdfaktor-jorden.html?sim=vacuum', desc: 'Vänd två glasrör med ett rosenblad och ett mynt, pumpa ut luften och se dem falla lika fort.',
      kw: ['krafter','tyngdfaktor','tyngdacceleration','fritt fall','vakuum','luftmotstånd','luftpump','glasrör','mynt','rosenblad','galilei','fjäder'] },
    { name: 'Tyngdaccelerationen på jorden', href: 'fysik1-tyngdfaktor-jorden.html?sim=globe', desc: 'Vrid jordklotet, klicka på en plats och se hur stor tyngdaccelerationen g är där.',
      kw: ['krafter','tyngdfaktor','tyngdacceleration','tyngdkraft','jorden','ekvator','pol','rotation','latitud','3d','gravitation'] },
  ],
  'fysik1-hastighet-tid-app.html': 'Hastighet-tid-diagram',
  'fysik1-stotar-app.html': 'Elastisk och oelastisk stöt',
  'fysik1-acceleration-tid-app.html': 'Acceleration-tid-diagram',
  'fysik1-rorelsediagram.html': 'Rörelsediagram',
  'fysik1-newtons-forsta-app.html': 'Newtons första lag',
  'fysik1-newtons-andra-app.html': 'Newtons andra lag',
  'fysik1-newtons-tredje-app.html': [
    { name: 'Brandsläckaren i rymden', desc: 'Kraft och motkraft: ta dig fram i rymden med en brandsläckare. Gasen sprutar åt ett håll och astronauten far åt det andra.',
      kw: ['krafter','newton','tredje lagen','aktion','reaktion','motkraft','rymd','raket','astronaut','brandsläckare','rekyl','impuls','mekanik'] },
    { name: 'Flugan i bägaren', href: 'fysik1-flugan-i-bagaren-app.html', desc: 'En fluga lyfter inne i en bägare på en känslig våg. Ändras utslaget? Se hur flugan trycker luften nedåt, och följ vågen i realtid och ultrarapid.',
      kw: ['krafter','newton','tredje lagen','aktion','reaktion','motkraft','fluga','bägare','våg','vågutslag','laboratorievåg','rörelsemängd','lyftkraft','hovra','hovring','luft','nedsvep','vakuum','lock','impuls','fritt fall','mekanik'] },
  ],
  'fysik1-newtons-gravitationslag.html': [
    { name: 'Newtons gravitationslag', desc: 'Kraften mellan två massor, F = G · m₁ · m₂ / r².',
      kw: ['krafter','mekanik','newton','gravitation','gravitationslag','gravitationskraft','tyngdkraft','planet','invers kvadratlag','massa','avstånd','rymd','astronomi'] },
    { name: 'Trekropparsproblemet', href: 'fysik1-trekropparsproblemet-app.html', desc: 'Tre stjärnor drar i varandra med gravitationslagen. Släpp dem från vila och se vilken av dem som slungas ut, följ krafterna mellan paren och se fjärilseffekten.',
      kw: ['krafter','mekanik','gravitation','gravitationslag','gravitationskraft','trekropparsproblemet','tre kroppar','tre stjärnor','stjärna','stjärnor','dubbelstjärna','trippelstjärna','kaos','kaotisk','fjärilseffekten','pythagoreiska problemet','utkastning','slangbella','omloppsbana','astronomi','rymd'] },
  ],
  'fysik1-hiss-app.html': 'Krafter i hissen',
  'fysik1-arbete-app.html': 'Arbete',
  'fysik1-energiforluster-app.html': 'Förlust av mekanisk energi',
  'fysik1-effekt-verkningsgrad-app.html': 'Effekt och verkningsgrad',
  'fysik1-trekropparsproblemet-app.html?kurs=fy2': 'Trekropparsproblemet: dubbelstjärnor och utkastade stjärnor',
  'fysik1-effekt-verkningsgrad-app.html?lage=apparater': 'Verkningsgrad: lampor och apparater',
  'fysik1-trissor-app.html': 'Trissor',
  'fysik1-vatsketryck-app.html': [
    { name: 'Tryck i vätskor', desc: 'Sänk ned en trycksond och läs av en U-rörsmanometer, jämför kärl med olika form och lyft en bil med en hydraulpress.',
      kw: ['tryck','vätska','vatten','djup','hydrostatik','vätsketryck','hydrostatiskt tryck','manometer','u-rör','trycksond','kommunicerande kärl','hydrostatiska paradoxen','pascals princip','hydraulpress'] },
    { name: 'Strömning i rör', href: 'fysik1-stromning-app.html', desc: 'Se med standrör, vattenskivor och tryckstaplar varför vattnet går fortare och trycket blir lägre där ett rör är smalt. Släpp ut färg i Reynolds försök och se strömningen gå från laminär till turbulent.',
      kw: ['strömning','strömning i rör','kontinuitetsekvationen','kontinuitet','bernoulli','bernoullis ekvation','venturirör','förträngning','standrör','undertryck','vattenstrålpump','laminär','turbulent','reynolds tal','reynolds försök','viskositet','tryckfall','hastighetsprofil','vätska','tryck'] },
  ],
  'fysik1-vatsketryck-app.html?lage=pascal': 'Pascals princip: hydraulpressen',
  'fysik1-forsta-huvudsatsen-app.html': [
    { name: 'Termodynamikens första huvudsats', desc: 'Värm en gas, tryck ihop den eller låt den trycka upp en kolv, och följ energin mellan värme, arbete och inre energi.',
      kw: ['termodynamik','värme','första huvudsatsen','inre energi','arbete','gas','kolv','cykelpump','energiprincipen','ideal gas'] },
    { name: 'Termodynamikens andra huvudsats', href: 'fysik1-andra-huvudsatsen-app.html', desc: 'Värme går från varmt till kallt: se energin spridas på måfå mellan två block, och räkna ut värmemaskinens största möjliga verkningsgrad.',
      kw: ['termodynamik','värme','andra huvudsatsen','entropi','värmemaskin','värmepump','kylskåp','verkningsgrad','energins kvalitet','temperatur','jämvikt','nollte huvudsatsen'] },
  ],
  'fysik1-berg-och-dalbana.html': 'Berg-och-dalbana (energiprincipen)',
  'fysik1-tryck-pa-app.html': 'Tryck och tryckkraft',
  'fysik1-magdeburgska-halvklot.html': 'Magdeburgska halvkloten',
  'fysik1-flytkraft-app.html': [
    { name: 'Flyta eller sjunka', desc: 'Lägg olika föremål i ett akvarium. Räkna ut densiteten och gissa om föremålet flyter, svävar eller sjunker.',
      kw: ['lyftkraft','flytkraft','arkimedes','densitet','vätska','vatten','flyta','sjunka','sväva','flytförmåga','undanträngd','flytkarta','gissa','akvarium','massa','volym'] },
    { name: 'Arkimedes princip', href: 'fysik1-arkimedes.html', desc: 'Sänk ned en sten i vatten och mät lyftkraften med en dynamometer. Jämför med tyngden av vattnet som stenen tränger undan.',
      kw: ['arkimedes','arkimedes princip','lyftkraft','flytkraft','dynamometer','undanträngt vatten','undanträngd','densitet','vätska','bräddkärl','tyngdminskning','spännkraft'] },
  ],
  'fysik1-tryck.html': [
    { name: 'Ideala gaslagen', desc: 'Dra i kolven, värm gasen och se hur molekylernas krockar mot väggarna ger trycket. Räkna ut trycket eller volymen och testa om det stämmer.',
      kw: ['tryck','gas','ideala gaslagen','gaslagen','volym','temperatur','kelvin','absoluta nollpunkten','molekyler','kolv','cylinder','termodynamik'] },
  ],
  'fysik1-varme-app.html': [
    { name: 'Värmeflöde', desc: 'Ändra temperaturen i ett rum och se hur mycket värme som går från huden, när kroppen börjar svettas och varför 21 °C känns lagom.',
      kw: ['värme','värmelära','värmeflöde','termodynamik','temperatur','värmestrålning','strålning','energibalans','kroppstemperatur','hud','svett','svettas','avdunstning','avsvalning','termisk komfort'] },
  ],
  'fysik1-kalorimetri-app.html': [
    { name: 'Kalorimetern', desc: 'Blanda varmt och kallt vatten, sänk ned en het metallbit eller lägg is i en kalorimeter. Joulebrickor visar att den avgivna energin är lika stor som den upptagna, och med en okänd metall räknar du ut den specifika värmekapaciteten och slår upp metallen.',
      kw: ['värme','värmelära','kalorimeter','kalorimetri','specifik värmekapacitet','värmekapacitet','avgiven energi','upptagen energi','sluttemperatur','blandning','blanda vatten','metallbit','okänd metall','is','smältning','energiförluster'] },
  ],
  'fysik1-kalorimetri-app.html?lage=is': 'Kalorimetern: is i vatten',
  'fysik1-influens.html': [
    { name: 'Elektrisk influens', desc: 'Hur en neutral aluminiumburk attraheras av en laddad stav.',
      kw: ['ellära','elektricitet','laddning','influens','elektrostatik','neutral','statisk elektricitet','aluminiumburk','laddad stav','elektroner','attraktion'] },
    { name: 'Bandgeneratorn', href: 'fysik1-bandgenerator-app.html', desc: 'Ladda klotet i 3D och se gnistor mot en jordad kula, flygande aluminiumformar och hår som reser sig.',
      kw: ['ellära','elektricitet','laddning','bandgenerator','van de graaff','gnista','urladdning','jordning','statisk elektricitet','elektrostatik','elektroner','3d','hår'] },
  ],
  'fysik1-coulombs-lag.html': 'Coulombs lag',
  'fysik1-ellara-app.html': 'Elektriska kretsar',
  'fysik1-serie-parallell.html': 'Serie- och parallellkoppling',
  'fysik1-kirchhoffs-lag.html': { name: 'Kirchhoffs första lag', desc: 'Se strömmen dela sig i en knutpunkt och i en hel krets. Ändra resistanserna, förenkla kretsen steg för steg och räkna ut okända strömmar.' },
  'fysik1-elektriska-falt.html': 'Elektriska fält',
  'fysik1-faradays-bur.html': 'Faradays bur',
  'fysik1-sonderfall.html': 'Radioaktivt sönderfall',
  'fysik1-massdefekt.html': 'Massdefekt och bindningsenergi',
  'fysik1-halveringstid.html': 'Halveringstid',
  'fysik1-stralning-genomtranglighet.html': 'Strålningens genomtränglighet',

  // ── Fysik nivå 2 ──────────────────────────────────────────
  'fysik2-cirkular-rorelse-app.html': [
    { name: 'Cirkulär rörelse', desc: 'En bil i cirkelbana ovanifrån, en bilbana med en vid och en snäv kurva, en bil i loop och en bil över krön och genom dal. Visa verkliga krafter eller centripetalkraften (resultanten), hastighet, centripetalacceleration och radie, hitta gränsfarten där bilen klarar loopen eller lättar från krönet, och sänk friktionen tills bilen fortsätter rakt fram.',
      kw: ['rörelse','krafter','cirkulär','cirkelbana','centripetal','centripetalkraft','centripetalacceleration','vinkelhastighet','omega','banhastighet','banfart','radie','loop','looping','normalkraft','tyngdkraft','friktion','friktionstal','gränsfart','bil','kurva','bilbana','krön','dal','svacka','sladd','grepp','mekanik'] },
    { name: 'Tomtebloss i skruvdragare', href: 'fysik2-tomtebloss-app.html', desc: 'Tänd ett tomtebloss som sitter i en skruvdragare och starta den i mörker. Gnistorna lämnar cirkelbanan längs tangenten och fortsätter rakt fram, som Newtons första lag säger. Ändra varvtalet eller se allt i ultrarapid.',
      kw: ['rörelse','cirkulär','cirkelbana','tomtebloss','gnistor','skruvdragare','tangent','tangentiellt','tröghet','tröghetslagen','newtons första lag','centripetalkraft','varvtal','mekanik'] },
    { name: 'Tvättsvamp i centrifug', href: 'fysik2-tomtebloss-app.html?sim=centrifug', desc: 'En blöt tvättsvamp i en centrifug som roterar, sedd rakt uppifrån. Vattendropparna fortsätter längs tangenten, som Newtons första lag säger.',
      kw: ['rörelse','cirkulär','cirkelbana','centrifug','tvättsvamp','vattendroppar','tangent','tangentiellt','tröghet','tröghetslagen','newtons första lag','centripetalkraft','varvtal','mekanik'] },
    { name: 'Doserad kurva', href: 'fysik2-doserad-kurva-app.html', desc: 'En bil kör genom en kurva där vägbanan lutar in mot kurvans medelpunkt. Se tyngdkraften, normalkraften och friktionen i 3D och i ett tvärsnitt, hitta farten där ingen friktion behövs och se bilen glida utåt eller inåt när greppet inte räcker.',
      kw: ['rörelse','krafter','cirkulär','cirkelbana','doserad kurva','dosering','doseringsvinkel','lutande kurva','bankad kurva','centripetalkraft','normalkraft','friktion','friktionstal','friktionsfri fart','högsta fart','lägsta fart','racerbana','velodrom','bil','kurva','sladd','grepp','is','mekanik'] },
  ],
  'fysik2-kraftmoment-app.html': [
    { name: 'Gungbrädan i jämvikt', desc: 'Placera vikter på en gungbräda, dra i dem och se när kraftmomentet moturs balanserar kraftmomentet medurs (M = F · l).',
      kw: ['krafter','kraftmoment','vridmoment','moment','hävarm','hävstång','gungbräda','jämvikt','momentjämvikt','vridning','balans','statik','mekanik'] },
    { name: 'Skiftnyckeln och hävarmen', href: 'fysik2-skiftnyckel-app.html', desc: 'Flytta kraftens angreppspunkt längs skaftet, vrid kraften ett helt varv och se hur hävarmen, det vinkelräta avståndet till riktningslinjen, ändras. Lossnar den tröga muttern?',
      kw: ['krafter','kraftmoment','vridmoment','moment','hävarm','skiftnyckel','mutter','riktningslinje','angreppspunkt','vinkel','vinkelrät','vridningspunkt','vridning','medurs','moturs','verktyg','statik','mekanik'] },
  ],
  'fysik2-brada-tva-stod-app.html': [
    { name: 'Brädan på två bockar', desc: 'Dra i lasten och i bockarna och se hur stödkrafterna ändras. Välj vridningspunkten i den ena bocken, så får kraften där hävarmen 0, och räkna ut den andra med momentlagen. Se också när brädan välter.',
      kw: ['krafter','moment','vridmoment','kraftmoment','momentlagen','jämvikt','vridningspunkt','stöd','stödkraft','bock','bräda','hävarm','tyngdpunkt','vältning','statik','mekanik'] },
    { name: 'Linjalen på två fingrar', href: 'fysik2-linjalen-app.html', desc: 'Lägg en linjal på två pekfingrar och dra ihop dem: fingrarna glider växelvis och möts under tyngdpunkten. Se normalkrafterna som staplar, pröva en kvast eller ett basebollträ och se vad som händer när fingrarna dras isär.',
      kw: ['krafter','linjal','pekfinger','fingrar','tyngdpunkt','hitta tyngdpunkten','normalkraft','friktion','vilofriktion','glidfriktion','momentlagen','kvast','basebollträ','biljardkö','stöd','statik','mekanik'] },
  ],
  'fysik2-gaffelbalans-app.html': [
    { name: 'Gaffelbalansen', desc: 'Det klassiska balanstricket i 3D: två gafflar i en kork balanserar på en nålspets mot den smala kanten av ett mynt på högkant. Knuffa till, ändra gaffelvinkeln och se varför jämvikten är stabil: tyngdpunkten hamnar under stödpunkten.',
      kw: ['krafter','moment','kraftmoment','tyngdpunkt','stödpunkt','stabilitet','stabil jämvikt','balans','balanstrick','gaffel','gafflar','kork','nål','mynt','pendel','hävarm','3d','statik','mekanik'] },
    { name: 'Dubbelkonen som rullar uppför', href: 'fysik2-dubbelkon-app.html', desc: 'Den klassiska demonstrationen i 3D: en dubbelkon släpps vid den låga änden av en V-formad bana och rullar mot den höga. Tyngdpunkten sjunker ändå hela vägen, eftersom konen sjunker ned mellan skenorna när de går isär. Jämför med cylindern som rullar nedåt, ändra lutningen och hitta gränsen där konen rullar nedåt.',
      kw: ['krafter','tyngdpunkt','dubbelkon','kon','rullar uppför','uppförsbacke','lutande bana','illusion','rullning','cylinder','lägesenergi','kontaktpunkt','demonstration','3d','mekanik'] },
    { name: 'Vältning', href: 'fysik2-valtning-app.html', desc: 'Luta en kloss tills den välter, lägg en last i den och se tyngdpunkten flytta sig, eller ställ den på en planka och se om den glider eller välter först.',
      kw: ['krafter','vältning','välta','vältningsvinkel','tyngdpunkt','lodlinje','stödyta','vridningspunkt','stabilitet','lutande plan','friktion','glida','normalkraft','kloss','mekanik'] },
    { name: 'Tyngdpunkt och lodlinje', href: 'fysik2-lodlinjen-app.html', desc: 'Häng upp en skiva i en spik och rita av lodets snöre med skivan hängd i två olika hål: linjerna korsas i tyngdpunkten. L-formad skiva, hästsko, Sverigekartan, en egen form och en kontroll på nålspetsen.',
      kw: ['krafter','tyngdpunkt','lodlinje','lod','hitta tyngdpunkten','upphängningspunkt','kraftmoment','hävarm','fysisk pendel','nålspets','balans','sverigekartan','sveriges mittpunkt','hästsko','statik','mekanik'] },
  ],
  'fysik1-hypotesprovet-app.html': [
    { name: 'Pröva en hypotes', desc: 'Vad avgör hur lång tid en svängning tar för en pendel? Välj en hypotes, pröva den med ett rättvist försök och ett stoppur, och avgör om mätningarna stöder den. Flödesschemat följer den naturvetenskapliga metoden.',
      kw: ['naturvetenskapliga metoden','vetenskaplig metod','hypotes','hypotesprövning','pröva en hypotes','försök','experiment','rättvist försök','variabel','pendel','svängningstid','period','stoppur','reaktionstid','mätosäkerhet','reproducerbar','falsifierbar','modell','lag','teori'] },
  ],
  'fysik1-formelverkstaden-app.html': [
    { name: 'Formelverkstaden', desc: 'Lös ut en storhet ur en formel genom att göra samma sak i båda led, med operationerna i färg. I Kontrollen sätts riktiga värden in i varje rad, enhetskontrollen visar om svaret får rätt enhet, och formeltriangeln finns för formler med tre storheter.',
      kw: ['formler','formel','lösa ut','skriva om formler','snu formler','båda led','ekvation','omskrivning','multiplicera','dividera','formeltriangeln','triangeln','enhetskontroll','enheter','storheter','ohms lag','medelfart','densitet','algebra'] },
  ],
  'fysik2-stegmetoden-app.html': [
    { name: 'Stegmetoden', desc: 'Räkna ett kast steg för steg i ett kalkylblad som är kopplat till banan och går att kopiera till Excel. Se hur felet halveras med tidssteget, lägg till luftmotstånd och se gränshastigheten för en badmintonboll.',
      kw: ['rörelse','stegmetoden','eulers stegmetod','euler','numerisk simulering','numerisk metod','kalkylblad','excel','tidssteg','kaströrelse','luftmotstånd','gränshastighet','badmintonboll','tennisboll','modellering','mekanik'] },
  ],
  'fysik2-satellitbana-app.html': [
    { name: 'Satellit i omloppsbana', desc: 'Skjut upp en satellit runt jorden och se om banan blir en cirkel, en ellips, en krasch mot jordytan eller en flykt.',
      kw: ['rörelse','mekanik','satellit','satellitbana','omloppsbana','cirkelbana','ellipsbana','flykthastighet','perigeum','apogeum','gravitationslagen','gravitationskraft','centripetalkraft','hubble','uppskjutning','krasch','energiprincipen'] },
    { name: 'Satelliter just nu', href: 'fysik2-satelliter-live.html', desc: 'Följ riktiga satelliter runt jorden i realtid och se att farten stämmer med gravitationslagen för höjden.',
      kw: ['rörelse','astronomi','mekanik','satelliter','satelliter live','satelliter just nu','realtid','live','satellitspårning','iss','rymdstationen','hubble','gps','galileo','starlink','geostationär','meteosat','vädersatellit','banelement','celestrak','omloppsbana','omloppstid','gravitationslagen','cirkelfart','3d'] },
  ],
  'fysik2-konisk-pendel.html': 'Konisk pendel',
  'fysik2-rorelse-app.html': 'Snett kast',
  'fysik2-svangningar-jamforelse.html': [
    { name: 'Jämförelse av svängningar', desc: 'En vikt i en fjäder, en plan pendel och en konisk pendel svänger med samma periodtid. Se att utslaget följer samma sinuskurva för alla tre.',
      kw: ['vågor','svängning','jämförelse','jämföra svängningar','pendel','fjäderpendel','plan pendel','konisk pendel','amplitud','period','frekvens','sinus'] },
    { name: 'Hjulet och fjädern', href: 'fysik2-hjul-och-fjader-app.html', desc: 'En lampa lyser på ett snurrande cykelhjul, och skuggan av ett stift på hjulet rör sig upp och ned på väggen i exakt samma takt som en vikt i en fjäder. Se hur en harmonisk svängning är projektionen av en cirkelrörelse, och hur grafen blir en sinuskurva.',
      kw: ['vågor', 'svängning', 'harmonisk svängning', 'cirkelrörelse', 'projektion', 'cykelhjul', 'hjul', 'stift', 'skugga', 'lampa', 'fjäder', 'fjäderpendel', 'sinus', 'sinuskurva', 'amplitud', 'periodtid', 'vinkelhastighet', 'elongation'] },
    { name: 'Hjulet och fjädern i 3D', href: 'fysik2-hjul-och-fjader-3d-app.html', desc: 'Samma försök i 3D: ett cykelhjul med ett stift snurrar i ljuset från en lampa, och skuggan på väggen följer vikten i fjädern. Vrid kameran fritt och se hjulet från lampans håll, så som ljuset ser det.',
      kw: ['vågor','svängning','harmonisk svängning','3d','cirkelrörelse','projektion','cykelhjul','hjul','stift','skugga','lampa','fjäder','sinuskurva','amplitud','periodtid','vinkelhastighet'] },
    { name: 'Läge, hastighet och acceleration', href: 'fysik2-svangningsgrafer-app.html', desc: 'En vikt svänger i en fjäder medan graferna för läge, hastighet och acceleration ritas upp under varandra. Dra tiden fram och tillbaka och se att hastigheten är noll i vändlägena, där accelerationen är som störst.',
      kw: ['vågor', 'svängning', 'harmonisk svängning', 'läge', 'elongation', 'hastighet', 'acceleration', 'graf', 'grafer', 'derivata', 'fjäder', 'fjäderpendel', 'vändläge', 'jämviktsläge', 'sinus', 'cosinus', 'amplitud', 'periodtid'] },
  ],
  'fysik2-hookes-lag-app.html?lage=kopplade': 'Kopplade fjädrar',
  'fysik2-pendel-app.html': [
    { name: 'Plan matematisk pendel', desc: 'Mät pendelns periodtid med en ljusgrind och lägg mätpunkterna i ett diagram över T mot l och T² mot l, så att tyngdaccelerationen kan läsas av ur lutningen.',
      kw: ['vågor','pendel','matematisk pendel','plan pendel','periodtid','period','svängningstid','ljusgrind','tidtagare','diagram','lutning','tyngdacceleration','tyngdfaktor','sekundpendel','okänd planet','månen','mars','jupiter','små utslag','harmonisk rörelse','svängning','mätserie','laboration','mekanik'] },
    { name: 'Pendelvågen i 3D', href: 'fysik2-pendel-3d-app.html', desc: 'Femton pendlar med olika längd släpps samtidigt och bildar ormar och vågor som efter en bestämd tid står i rad igen, och en enda pendel visar krafterna i 3D.',
      kw: ['vågor','pendel','pendelvåg','pendelvågen','periodtid','matematisk pendel','plan pendel','svängningar','harmonisk svängning','tyngdacceleration','spännkraft','komposanter','krafter','3d','mekanik'] },
  ],
  'fysik2-resonans-app.html': 'Resonans (tvungen svängning)',
  'fysik2-staende-vag-uppstar-app.html': [
    { name: 'Så uppstår en stående våg', desc: 'En vågmaskin svänger ett snöre mot en fast eller lös ände. Kör i ultrarapid och följ varje vågtopp fram och tillbaka: vid rätt frekvens kommer ekot tillbaka exakt när nästa topp skickas ut, och en stående våg växer fram. Delvågor, resonanskurva och pulser i takt.',
      kw: ['vågor','stående våg','stående vågor','resonans','grundton','överton','övertoner','nod','noder','buk','bukar','sträng','snöre','vågmaskin','reflexion','eko','fast ände','lös ände','superposition','delvåg','resonanskurva','ultrarapid','frekvens','våglängd','pulser'] },
    { name: 'Stående våg i sträng', href: 'fysik2-staende-vag-app.html', desc: 'En vibrator får ett snöre att svänga i grundtonen och övertonerna. Ändra frekvensen, snörets längd och viktens massa och se noder, bukar och svävning.',
      kw: ['vågor','stående våg','sträng','svävning','stroboskop','resonans','övertoner','grundton','spännkraft','frekvens','nod','buk','harmonisk','musik'] },
  ],
  'fysik2-vagsimulator.html': [
    { name: 'Vågtanken: vattenvågor och brytning', desc: 'En vågtank sedd uppifrån och i 3D: cirkulära vågor från en punktkälla, plana vågor och brytning där vattnet blir grundare.',
      kw: ['vågor','vattenvågor','vågtank','punktkälla','cirkulära vågor','plana vågor','vågfront','vågfronter','våglängd','frekvens','brytning','refraktion','brytningslagen','djupt vatten','grunt vatten','normal','infallsvinkel','brytningsvinkel','3d'] },
  ],
  'fysik2-vagsimulator.html?lage=interferens': [
    { name: 'Vågtanken: interferens och diffraktion', href: 'fysik2-vagsimulator.html?lage=interferens', desc: 'Två vågkällor i fas och en plan våg genom en eller två öppningar, med nodlinjer och maximilinjer.',
      kw: ['vågor','vågtank','interferens','diffraktion','nodlinjer','nodlinje','maximilinjer','maximilinje','vägskillnad','två källor','dubbelspalt','öppning','spalt','huygens','superposition','3d'] },
  ],
  'fysik2-vagsimulator.html?lage=doppler': [
    { name: 'Vågtanken: dopplereffekt', href: 'fysik2-vagsimulator.html?lage=doppler', desc: 'En vågkälla som rör sig genom vattnet. Tätare fronter och högre frekvens framför källan, glesare bakom, och en kil av fronter när källan går fortare än vågorna.',
      kw: ['vågor','ljud','doppler','dopplereffekt','rörlig källa','frekvens','våglängd','ljudbang','överljudsfart','överljudshastighet','mach','ambulans','3d'] },
  ],
  'fysik2-stavmagnet-app.html': [
    { name: 'Stavmagnetens magnetfält', desc: 'Magnetfältet kring en stavmagnet i 2D och 3D — dra magneter över en platta med kompassnålar, lägg till fler magneter eller en hästskomagnet, strö järnfilspån och rotera fältbilden fritt i rummet.',
      kw: ['magnetism','elektromagnetism','magnetfält','stavmagnet','permanentmagnet','fältlinjer','kompass','kompassnål','järnfilspån','nordpol','sydpol','nordända','sydända','poler','provkompass','3d','hästskomagnet','två magneter','resulterande fält','superposition'] },
    { name: 'Attraktion och repulsion', href: 'fysik2-magnetpoler-app.html', desc: 'Två stavmagneter på en labbänk — vänd polerna, släpp magneterna och se när magnetkraften övervinner friktionen. Lika poler repellerar, olika attraherar.',
      kw: ['magnetism','elektromagnetism','magnetkraft','attraktion','repulsion','attrahera','repellera','poler','nordpol','sydpol','nordända','sydända','stavmagnet','kraft på avstånd','newtons tredje lag'] },
  ],
  'fysik2-magnetfalt-spole-app.html': [
    { name: 'Magnetfält i spole', desc: 'En solenoid i 3D som du kan rotera fritt. Ändra strömmen, varvtalet och spolens längd och se hur flödestätheten B = μ₀ · n · I/l ändras.',
      kw: ['elektromagnetism','magnetism','magnetfält','spole','solenoid','slinga','varvtal','lindning','flödestäthet','permeabilitet','tumregeln','homogent fält','spolens längd','3d'] },
    { name: 'Elektromagneten', href: 'fysik2-elektromagnet-app.html', desc: 'En spole och ett nätaggregat på labbänken. Slå på strömmen och se kompassnålarna svänga in sig, mät flödestätheten, stoppa in en järnkärna och lyft gem, prova växelström och jämför med en stavmagnet.',
      kw: ['elektromagnetism','magnetism','elektromagnet','spole','magnetfält','kompass','kompassnål','provkompass','fältmätare','flödestäthet','järnkärna','järn','gem','lyftmagnet','växelström','likström','nätaggregat','strömbrytare','stavmagnet','tumregeln','nordända','sydända','nordpol','sydpol','poler','fältlinjer','jordens magnetfält'] },
  ],
  'fysik2-magnetfalt-app.html': 'Magnetfält runt en rak ledare',
  'fysik2-jordmagnetiska-faltet.html': 'Jordmagnetiska fältet',
  'fysik2-magnetiskt-flode.html': 'Magnetiskt flöde',
  'fysik2-vaxelstromsgenerator.html': [
    { name: 'Växelströmsgenerator', desc: 'En slinga roterar i ett magnetfält och alstrar sinusformad växelspänning. Faradays lag i 3D.',
      kw: ['elektromagnetism','magnetism','växelström','växelspänning','generator','induktion','faraday','spole','slinga','släpringar','sinus','3d'] },
    { name: 'Vattenkraftverket på labbänken', href: 'fysik2-generator-app.html', desc: 'En vattenstråle driver ett skovelhjul, och på samma axel snurrar en magnet förbi en spole. Se växelspänningen uppstå, tänd lampan och se hjulet bromsas när energin går till ljus. Flytta spolen, ändra antalet varv eller veva själv.',
      kw: ['elektromagnetism','generator','växelströmsgenerator','vattenkraft','vattenkraftverk','kraftverk','turbin','skovelhjul','dynamo','cykeldynamo','vev','magnet','roterande magnet','spole','järnkärna','induktion','lenz','lenz lag','växelspänning','toppspänning','effektivvärde','frekvens','energiomvandling','lampa','3d'] },
  ],
  'fysik2-ledare-magnetfalt-app.html': [
    { name: 'Strömförande ledare i magnetfält', desc: 'En ledare mellan en nordända och en sydända. Ändra flödestäthet, ström och ledarens längd och se kraften F = B · I · l ändras, byt ström- och fältriktning och kontrollera med högerhandsregeln.',
      kw: ['elektromagnetism','magnetism','ledare','strömförande','magnetfält','kraft','magnetisk kraft','högerhandsregeln','flödestäthet','resulterande fält','parallella ledare','3d'] },
    { name: 'Den enklaste elmotorn', href: 'fysik2-elmotor-app.html', desc: 'Ett batteri står på en magnet, och en koppartråd som vilar på pluspolen börjar snurra. Se strömmen, elektronerna, magnetfältet och kraften på tråden i 3D, och vänd magneten eller batteriet för att byta rotationsriktning.',
      kw: ['elektromagnetism','magnetism','elmotor','motor','homopolär motor','unipolär motor','batteri','neodymmagnet','magnet','koppartråd','ledare','kraft','magnetisk kraft','högerhandsregeln','rotation','kraftmoment','elektroner','ström','3d'] },
  ],
  'fysik2-virvelstrommar-app.html': [
    { name: 'Virvelströmmar i en pendel', desc: 'En aluminiumpendel svänger genom ett magnetfält och bromsas in av inducerade virvelströmmar. Justera flödestätheten, slå av elektromagneten mitt i svängningen och byt till en platta med spår.',
      kw: ['elektromagnetism','virvelström','virvelströmmar','induktion','lenz','lenz lag','broms','magnetbroms','induktionshäll','induktionsspis','pendel','aluminium','platta','spår','värme','flöde'] },
    { name: 'Magneten i kopparröret', href: 'fysik2-magnetror-app.html', desc: 'Släpp två likadana magneter samtidigt, en genom ett kopparrör och en genom ett plaströr, och se skillnaden: virvelströmmarna i kopparväggen bromsar magneten så att den sjunker med konstant fart, tills den lämnar rörmynningen och faller fritt sista biten. Se strömmarna virvla runt röret och magnetfältet de skapar inuti det, visa krafterna, ställ in varje rör för sig och jämför farten i v–t-diagrammet.',
      kw: ['elektromagnetism','virvelström','virvelströmmar','induktion','lenz','lenz lag','kopparrör','rör','magnet','fallande magnet','magnetbroms','broms','plaströr','aluminiumrör','gränshastighet','koppar','fritt fall','flöde','flödesändring'] },
  ],
  'fysik2-em-stralning.html': [
    { name: 'Det elektromagnetiska spektrumet', desc: 'Dra i spektrumet och ändra amplituden. Se hur våglängden, frekvensen och fotonenergin hänger ihop.',
      kw: ['vågor','modern fysik','elektromagnetisk strålning','elektromagnetiska spektrumet','em-spektrum','spektrum','ljusintensitet','amplitud','infrarött','ultraviolett','mikrovågor','våglängd','frekvens','energi','radio','ljus','gamma','röntgen','foton'] },
    { name: 'Från radio till gamma', href: 'radio-till-gamma.html', desc: 'Följ vågen genom 14 exempel, från radiosändaren i Grimeton till en foton från rymden, medan världen omkring den zoomas in. Räkna själv på varje exempel.',
      kw: ['vågor','modern fysik','elektromagnetisk strålning','elektromagnetiska spektrumet','spektrum','våglängd','frekvens','fotonenergi','foton','radiovågor','grimeton','fm-radio','mikrovågsugn','bakgrundsstrålning','värmestrålning','fjärrkontroll','svartljus','uv-c','ozonlagret','röntgen','pet','gammastrålning','joniserande strålning','plancks konstant','elektronvolt','storleksordning','skala'] },
  ],
  'fysik2-dubbelspalt.html': 'Dubbelspaltexperimentet',
  'fysik2-wiens-lag.html': 'Wiens förskjutningslag',
  'fysik2-brytning-app.html': 'Brytningslagen',
  'fysik2-fotoelektrisk-effekt.html': 'Fotoelektrisk effekt',
  'fysik2-spektrallinjer.html': 'Spektrallinjer',
  'fysik2-energinivaer.html': 'Energinivåer i väteatomen',
  'fysik2-manens-faser.html': [
    { name: 'Månens faser', desc: 'Dra månen runt jorden, se hur den ser ut från jorden och gissa fasen.',
      kw: ['astronomi','måne','månens faser','faser','nymåne','fullmåne','halvmåne','skära','omloppsbana','jorden','sol','3d','jordens skugga','första kvarteret'] },
    { name: 'Solförmörkelse', href: 'fysik2-solformorkelse.html', desc: 'Se en solförmörkelse från jorden och prova när den blir total, ringformig eller partiell.',
      kw: ['astronomi','solförmörkelse','förmörkelse','måne','sol','korona','totalitet','kromosfär','protuberans','bailys pärlor','diamantring','umbra','kärnskugga','skugga','ringformig','partiell','vinkeldiameter','centrallinje'] },
  ],
  'fysik2-solens-farg.html': 'Solens färg',
  'fysik2-svart-hal-app.html': [
    { name: 'Svart hål i 3D', desc: 'Vrid runt ett svart hål och följ ljusets väg förbi hålet, från skivan och från stjärnorna bakom.',
      kw: ['astronomi','svart hål','svarta hål','händelsehorisont','schwarzschild','schwarzschildradie','ackretionsskiva','fotonring','gravitationslins','einsteinring','ljusböjning','relativitet','allmän relativitetsteori','skugga','m87','sagittarius a','event horizon telescope','dopplereffekt','rödförskjutning','interstellar','3d'] },
    { name: 'Neutronstjärnan i skala', href: 'fysik2-neutronstjarna.html', desc: 'En neutronstjärna bredvid jorden i exakt samma skala.',
      kw: ['astronomi','neutronstjärna','neutronstjärnor','supernova','densitet','skala','jorden','pulsar','3d'] },
  ],
  'ljusresan.html': 'Ljusresan',
};
