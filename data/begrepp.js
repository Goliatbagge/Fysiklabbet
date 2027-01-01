/*
 * Fysiklabbet — Begreppsordlista (dataset).
 *
 * Exponerar window.BEGREPP: en array av begreppsposter. Renderas av
 * begrepp.html (hela listan i bokstavsordning, ankare per begrepp) och
 * används av nyheter.html för att AUTOMATISKT göra första förekomsten av
 * varje begrepp i en artikel klickbar (Wikipedia-stil, med popover).
 *
 * Länkningen är helt automatisk: lägg till en post här, så blir begreppet
 * klickbart i ALLA artiklar (även gamla) nästa gång de visas. Skriv alltså
 * ALDRIG manuella <a href="begrepp.html#…">-länkar i artikeltexterna.
 *
 * Fält per post:
 *   id         – unik slug i a–z, 0–9 och bindestreck (blir ankaret
 *                begrepp.html#<id>); å/ä/ö skrivs a/a/o ("mork-energi")
 *   term       – uppslagsordet som det visas (versal första bokstav,
 *                aldrig title case)
 *   former     – ALLA böjningsformer/varianter som ska kännas igen i
 *                artiklarna, i gemener. Flerordsuttryck är ok
 *                ("mörk energi"). Matchningen sker på hela ord (aldrig
 *                inuti sammansättningar), så lista både grundform,
 *                bestämd form, plural och vanliga sammansättningar som
 *                bör länkas ("kristallgittret").
 *   kort       – 1–2 meningar som sammanfattar begreppet. Visas i
 *                popovern i artiklarna och som ingress i ordlistan.
 *   relaterade – (valfri) array av id:n till besläktade begrepp;
 *                visas som "Se även"-länkar.
 *   body       – array av block, samma typer som i data/nyheter.js:
 *                  { type: 'p',    html: '…' }   stycke (inline-HTML ok)
 *                  { type: 'h2',   text: '…' }   mellanrubrik
 *                  { type: 'fact', title: '…', items: ['…', …] }
 *                  { type: 'image', src: 'begrepp/bilder/<id>.jpg',
 *                    alt: '…', caption: '…', credit: '…' }   bild
 *                Bilden ska vara fri att använda (public domain/CC) eller
 *                egenhändigt gjord, och `credit` anger alltid fotograf och
 *                licens. Källan visas inte vid bilden utan under rubriken
 *                Bildkällor längst ned i uppslaget. `alt` och `credit` är
 *                REN TEXT, `caption` är HTML.
 *
 * ⚠️ REN TEXT kontra HTML — den vanligaste fällan:
 *   `term`, `kort`, h2-blockens `text` och faktarutans `title` renderas som
 *   REN TEXT (React-textbarn; popovern sätter dem med textContent). Skriver
 *   du HTML där syns den bokstavligt på skärmen — "9,46&nbsp;·&nbsp;10<sup>12</sup>&nbsp;km".
 *   Använd literalt hårt mellanslag (U+00A0) i stället för &nbsp;, och skriv
 *   om exponenter i ord ("knappt tio biljoner kilometer").
 *   Bara p-blockens `html` och faktarutans `items` renderas som HTML — där
 *   hör <em>, <sup>, &nbsp; och länkar hemma. Ingen KaTeX finns på sidan, så
 *   math-block ($x$) fungerar ingenstans. Validatorn kontrollerar detta.
 *
 * Skrivregler (utöver typografireglerna i CLAUDE.md):
 *   – Målgrupp: gymnasieelever. Begreppen ligger ofta ÖVER gymnasienivå —
 *     förklara dem enklare, utförligare och mer pedagogiskt än artikeln
 *     hann göra. Konkreta vardagsjämförelser är guld.
 *   – Varje post ska stå på egna ben (ingen hänvisning till kurser
 *     eller specifika nyhetsartiklar — sidan listar själv var begreppet
 *     förekommer).
 *   – Ordningen i filen kvittar: begrepp.html sorterar alfabetiskt.
 *   – HTML-kontext: exponenter som 10<sup>−9</sup> (äkta minus U+2212),
 *     &nbsp; mellan tal och enhet, kommatecken som decimalavskiljare.
 */
// Tilldelas direkt till window (ingen global `const BEGREPP`) — annars
// krockar filen med sidor som själva vill deklarera en variabel med det
// namnet, och webbläsaren avbryter med "Identifier has already been declared".
window.BEGREPP = [
  {
    id: 'termosfar',
    term: 'Termosfär',
    former: ['termosfär', 'termosfären', 'termosfärer', 'termosfärerna'],
    kort: 'Lagret av jordens atmosfär från ungefär 90 km höjd och flera hundra kilometer uppåt. Luften är extremt tunn, men solens ultravioletta strålning värmer den till flera hundra grader och ibland över tusen.',
    relaterade: ['jonosfar', 'rymdvader', 'kubsat'],
    body: [
      { type: 'p', html: 'Atmosfären delas in i lager efter hur temperaturen ändras med höjden. Längst ned ligger troposfären, där vädret finns, och ovanför den stratosfären och mesosfären. Vid ungefär 90&nbsp;km höjd börjar termosfären, och där stiger temperaturen kraftigt uppåt. Ordet kommer av grekiskans <em>thermos</em>, varm.' },
      { type: 'p', html: 'Värmen kommer från solens extrema ultravioletta strålning. Den har så kort våglängd, och därmed så hög fotonenergi, att den absorberas av de få molekyler som finns där uppe och kan slå loss elektroner från dem. Energin hamnar till slut som rörelseenergi hos molekylerna, som då rör sig fort, och det är just det temperatur betyder. Luften är ändå så tunn att den inte skulle kännas varm: på 500&nbsp;km höjd är densiteten bara mellan ungefär 10<sup>−13</sup> och 10<sup>−12</sup>&nbsp;kilogram per kubikmeter, beroende på hur aktiv solen är, och luften vid marken är mer än en biljon gånger tätare. Det är som att stå bredvid en enstaka het gnista: den är het, men det finns för lite av den för att värma dig.' },
      { type: 'p', html: 'Den internationella rymdstationen och tusentals andra satelliter kretsar inne i termosfären. När solen är aktiv, eller under en geomagnetisk storm, värms termosfären mer och sväller uppåt, ungefär som luften i en ballong som värms. Då når tätare luft upp till satelliternas höjd, de bromsas mer och sjunker fortare. Därför måste satelliter i låga banor då och då lyftas med raketmotorer, och därför faller utrangerade satelliter till slut ned och brinner upp.' }
    ]
  },
  {
    id: 'jonosfar',
    term: 'Jonosfär',
    former: ['jonosfär', 'jonosfären', 'jonosfärer', 'jonosfärerna'],
    kort: 'Den del av den övre atmosfären, från ungefär 60 km höjd och uppåt, där solens strålning slagit loss elektroner från atomer och molekyler. Gasen blir då elektriskt ledande och kan bära strömmar och reflektera radiovågor.',
    relaterade: ['termosfar', 'rymdvader', 'plasma'],
    body: [
      { type: 'p', html: 'När solens ultravioletta strålning och röntgenstrålning träffar atomer och molekyler högt upp i atmosfären kan den slå loss elektroner. Kvar blir positiva joner och fria elektroner. Den del av atmosfären där det finns gott om sådana laddade partiklar kallas jonosfären. Den överlappar till stor del termosfären.' },
      { type: 'p', html: 'Eftersom laddningarna kan röra sig fritt leder jonosfären elektrisk ström. Kring polerna, där jordens magnetfält leder in partiklar och energi från solvinden, kan strömmarna under en geomagnetisk storm bli mycket starka. Strömmarna värmer luften på samma sätt som en ström värmer en ledare med resistans, och det är också där norrskenet lyser.' },
      { type: 'p', html: 'Jonosfären påverkar radiotrafik och satellitnavigering. Kortvågsradio kan studsa mot den och nå runt jordklotet, medan signalerna från navigeringssatelliter fördröjs en aning när de passerar den. Under stormar ändras jonosfären snabbt, och då kan positionsbestämningen med satellitnavigering bli sämre.' }
    ]
  },
  {
    id: 'kubsat',
    term: 'Kubsat',
    former: ['kubsat', 'kubsaten', 'kubsater', 'kubsaterna', 'cubesat'],
    kort: 'En liten satellit byggd av standardiserade kuber som är 10 cm i sida och väger högst ett par kilo var. Kubsater är billiga att bygga och skjuta upp, och används av universitet, skolor och forskare.',
    relaterade: ['termosfar'],
    body: [
      { type: 'p', html: 'En kubsat, på engelska <em>CubeSat</em>, byggs av enheter som kallas U. En enhet är en kub med sidan 10&nbsp;cm, alltså lika stor som en literförpackning. En satellit av storleken 6U består av sex sådana enheter och är ungefär lika stor som en portfölj.' },
      { type: 'p', html: 'Standardmåtten gör att kubsater kan skjutas upp i färdiga behållare tillsammans med en större last, och de behöver inte en egen raket. Därför kostar de en bråkdel av en vanlig satellit. Standarden togs fram 1999 vid universitet i Kalifornien för att studenter skulle kunna bygga egna satelliter, och i dag har tusentals skjutits upp.' },
      { type: 'p', html: 'De flesta kubsater kretsar på några hundra kilometers höjd, där luften är tunn men inte obefintlig. Luftmotståndet bromsar dem sakta, och efter några månader eller år faller de ned och brinner upp i atmosfären. Det gör att de inte blir kvar som rymdskrot.' }
    ]
  },
  {
    id: 'monte-carlo-simulering',
    term: 'Monte Carlo-simulering',
    former: ['monte carlo-simulering', 'monte carlo-simuleringen', 'monte carlo-simuleringar', 'monte carlo-simuleringarna', 'monte carlo-metoden', 'monte carlo-metod'],
    kort: 'En beräkningsmetod där datorn låter slumpen avgöra vad som händer i varje litet steg och sedan upprepar försöket väldigt många gånger. Medelvärdet av alla försök ger svaret.',
    relaterade: ['belysningsstyrka'],
    body: [
      { type: 'p', html: 'Tänk dig att du vill veta hur stor chansen är att få minst en sexa på fyra tärningskast. Du kan räkna ut det, men du kan också kasta fyra tärningar tiotusen gånger och räkna hur ofta det blev en sexa. Ju fler gånger du kastar, desto närmare kommer du det rätta svaret. Det är grundidén i en Monte Carlo-simulering, bara att datorn gör kasten.' },
      { type: 'p', html: 'Metoden är användbar när något är för krångligt att räkna ut exakt, men varje litet steg är lätt att beskriva. Ett exempel är ljus som går in i hud. Varje ljuspartikel går en kort sträcka, studsar åt ett slumpvis håll eller absorberas. Att räkna ut hur miljarder sådana sicksackvägar summeras är omöjligt för hand, men en dator kan följa en partikel i taget, slå en tärning vid varje steg och till sist se hur många som kom fram och var de hamnade.' },
      { type: 'p', html: 'Metoden fick sitt namn på 1940-talet efter kasinot i Monte Carlo i Monaco, eftersom den bygger på slump precis som roulette. De första som använde den i stor skala var fysiker som räknade på hur neutroner rör sig genom material. I dag används den bland annat för att planera strålbehandling, ta fram väderprognoser, räkna på risker i ekonomi och tolka mätningar i partikelacceleratorer.' }
    ]
  },
  {
    id: 'belysningsstyrka',
    term: 'Belysningsstyrka',
    former: ['belysningsstyrka', 'belysningsstyrkan', 'belysningsstyrkor', 'belysningsstyrkorna'],
    kort: 'Ett mått på hur mycket synligt ljus som faller på en yta, vägt efter hur känsligt människans öga är för olika färger. Enheten är lux.',
    relaterade: ['monte-carlo-simulering'],
    body: [
      { type: 'p', html: 'Ljus bär energi, och man kan mäta hur många watt ljus som faller på varje kvadratmeter. Men ögat är inte lika känsligt för alla färger. Det är mest känsligt för gulgrönt ljus kring 555&nbsp;nanometer och mycket mindre känsligt för djupt rött och violett. Två lampor som sänder ut lika många watt kan därför se olika ljusa ut. Belysningsstyrkan tar hänsyn till detta: varje färg räknas med en vikt efter hur ljus den ser ut för en människa.' },
      { type: 'p', html: 'Enheten är lux. En lux är ungefär det ljus ett stearinljus ger på en yta en meter bort. En klar natt med fullmåne ger högst några tiondels lux, ett vanligt klassrum några hundra lux och direkt solljus mitt på dagen tiotusentals lux. Ögat klarar alltså att se i ljus som skiljer sig flera miljoner gånger.' },
      { type: 'p', html: 'Belysningsstyrka används när man planerar belysning i skolor och på arbetsplatser, i kameror som ställer in exponeringen och när man vill jämföra ljus i olika miljöer. Eftersom måttet bygger på den vuxna människans öga säger det däremot inget om hur ljuset upplevs av ett djur eller av ett öga som ännu inte är färdigutvecklat.' }
    ]
  },
  {
    id: 'eutektisk-legering',
    term: 'Eutektisk legering',
    former: ['eutektisk legering', 'eutektiska legeringen', 'eutektiska legeringar', 'eutektiska legeringarna', 'eutektisk blandning', 'eutektiska blandningen'],
    kort: 'En blandning av två eller flera ämnen, i just de proportioner som ger den lägsta möjliga smältpunkten. Den smälter vid en lägre temperatur än vart och ett av ämnena gör för sig.',
    relaterade: ['elektrolyt'],
    body: [
      { type: 'p', html: 'Ett rent ämne smälter vid en bestämd temperatur: is vid 0&nbsp;°C, bly vid 327&nbsp;°C. Blandar man två metaller kan något överraskande hända. Blandningen kan smälta vid en lägre temperatur än båda metallerna. För varje par av ämnen finns det en viss blandning, med bestämda andelar av varje ämne, där smältpunkten blir så låg som möjligt. Den blandningen kallas eutektisk, av grekiskans ord för ”lättsmält”.' },
      { type: 'p', html: 'Förklaringen finns i vätskan. I flytande form kan de två sorternas atomer blandas fritt, och en blandad vätska är stabilare än två rena. I fast form går metallerna däremot dåligt ihop, och var och en kristalliserar nästan för sig. Därför håller sig blandningen flytande ned till en lägre temperatur, på samma sätt som salt sänker fryspunkten hos vatten. En eutektisk blandning går dessutom från fast till flytande vid en enda temperatur, precis som ett rent ämne, medan andra blandningar smälter gradvis över ett temperaturintervall.' },
      { type: 'p', html: 'Gamla tiders lödtenn var en nästan eutektisk blandning av tenn och bly, vald för att smälta lätt. Ett annat exempel är blandningen av gallium och indium, som smälter redan vid omkring 16&nbsp;°C och därför är flytande vid rumstemperatur. Den används i forskning om mjuk elektronik, där ledningar och elektroder ska gå att böja och tänja utan att gå sönder.' }
    ]
  },
  {
    id: 'elektrolyt',
    term: 'Elektrolyt',
    former: ['elektrolyt', 'elektrolyten', 'elektrolyter', 'elektrolyterna'],
    kort: 'Ett ämne eller en lösning som leder elektrisk ström med hjälp av joner, alltså laddade atomer eller molekyler som kan röra sig, i stället för med fria elektroner som i en metall.',
    relaterade: ['eutektisk-legering'],
    body: [
      { type: 'p', html: 'I en metallisk ledare är det elektroner som rör sig när det går ström. I en elektrolyt är det i stället joner som vandrar: positivt laddade joner åt ena hållet och negativt laddade åt det andra. Saltvatten är ett vardagligt exempel. När koksalt löses i vatten delar det upp sig i natriumjoner och kloridjoner, och de kan röra sig fritt i vattnet. Rent vatten leder ström mycket dåligt, eftersom det innehåller nästan inga joner.' },
      { type: 'p', html: 'Varje batteri innehåller en elektrolyt mellan sina två elektroder. Vid elektroderna sker kemiska reaktioner där elektroner lämnar eller tas upp av ämnena. Elektronerna går genom den yttre kretsen, till exempel genom en lampa, medan jonerna i elektrolyten flyttar laddning inne i batteriet så att kretsen sluts. Utan elektrolyten skulle laddning snabbt samlas vid elektroderna och strömmen stanna.' },
      { type: 'p', html: 'Elektrolyter finns också i kroppen. Salter av natrium, kalium och kalcium som är lösta i blodet och i cellerna gör att nervsignaler kan skickas och att musklerna kan dra ihop sig. Därför talar man om elektrolyter i sportdrycker och vätskeersättning.' }
    ]
  },
  {
    id: 'typ-ii-supraledare',
    term: 'Typ II-supraledare',
    former: ['typ ii-supraledare', 'typ ii-supraledaren', 'typ ii-supraledarna'],
    kort: 'En supraledare som släpper in ett starkt magnetfält i form av tunna virvlar, i stället för att stänga ute fältet helt. Virvlarna kan fastna i materialet, och det gör att supraledaren kan bära stora strömmar i starka magnetfält.',
    relaterade: ['supraledare', 'meissnereffekten', 'cooperpar'],
    body: [
      { type: 'p', html: 'En supraledare leder ström utan motstånd och trycker undan magnetfält. Men ett tillräckligt starkt magnetfält förstör supraledningen. Hur det går till skiljer två sorter åt. I en supraledare av typ I händer allt på en gång: under ett visst fält stängs fältet ute helt, och över det fältet blir hela materialet vanligt igen. De flesta rena metaller som kan bli supraledande, till exempel bly och kvicksilver, hör till den sorten.' },
      { type: 'p', html: 'En supraledare av typ II gör en kompromiss. När fältet blir starkt nog släpper den in det, men bara i tunna trådar som går rakt igenom materialet, så kallade flödesvirvlar. Runt varje tråd cirkulerar en liten ström, ungefär som vatten runt ett avlopp, och i trådens mitt är materialet inte supraledande. Mellan trådarna är materialet fortfarande supraledande. Först vid ett mycket starkare fält blir trådarna så tätt packade att supraledningen försvinner helt.' },
      { type: 'p', html: 'Virvlarna kan fastna vid små fel i kristallen, och då stannar de kvar även när det yttre fältet ändras. Det gör att materialet minns vilka fält det utsatts för: ett mätvärde kan bli olika beroende på om fältet nyss ökat eller minskat. Att virvlarna sitter fast är dessutom nyttigt, eftersom virvlar som vandrar omkring ger förluster. Nästan alla supraledare som används i tekniken, till exempel i magneterna i en magnetkamera eller i partikelacceleratorer, är av typ II.' }
    ]
  },
  {
    id: 'fokuserad-jonstrale',
    term: 'Fokuserad jonstråle',
    former: ['fokuserad jonstråle', 'fokuserade jonstrålen', 'fokuserade jonstrålar'],
    kort: 'En smal stråle av elektriskt laddade atomer som riktas mot ett material för att skära, slipa eller bygga på det med en noggrannhet på bråkdelar av en mikrometer.',
    relaterade: ['elektronmikroskop', 'diamantstadcell'],
    body: [
      { type: 'p', html: 'Tänk dig en sandblästring där varje sandkorn är en enda atom och strålen är tunnare än en tusendels millimeter. Det är ungefär vad en fokuserad jonstråle gör. Atomer av till exempel gallium eller xenon får förlora elektroner, så att de blir positivt laddade joner. Ett elektriskt fält ger jonerna fart, och elektriska linser samlar dem till en mycket smal stråle.' },
      { type: 'p', html: 'När jonerna träffar ett material slår de loss atomer från ytan, och på så sätt kan strålen skära och gröpa ur med stor precision. Ofta sitter strålen i samma apparat som ett elektronmikroskop, så att den som arbetar kan se exakt var den skär. Släpper man samtidigt in en gas som innehåller en metall, till exempel platina, kan strålen i stället bygga på material och fungera som ett mikroskopiskt lim eller en lödning.' },
      { type: 'p', html: 'Tekniken används för att tillverka och reparera mikrochips, för att skära ut tunna skivor av prov som ska undersökas i mikroskop och för att forma och flytta små bitar av material till exakt rätt plats. Med en tunn nål, en mikromanipulator, kan bitar som är några mikrometer stora lyftas och läggas ned där de behövs.' }
    ]
  },
  {
    id: 'huvudurladdning',
    term: 'Huvudurladdning',
    former: ['huvudurladdning', 'huvudurladdningen', 'huvudurladdningar', 'huvudurladdningarna'],
    kort: 'Den bländande delen av ett blixtnedslag: en kraftig strömstöt som rusar upp genom blixtkanalen när en urladdning från molnet nått marken.',
    relaterade: ['efterstrom', 'koronaholje', 'plasma'],
    body: [
      { type: 'p', html: 'En blixt mellan moln och mark börjar inte med den starka blixt vi ser. Först letar sig en svagt lysande urladdning, en förurladdning, ned från molnet i korta ryck. Den lämnar efter sig en smal kanal av luft som leder ström och som är laddad, oftast negativt. När förurladdningen kommer nära marken möts den av en kort urladdning som växer upp från ett träd, ett hus eller marken, och då är vägen mellan moln och mark sluten.' },
      { type: 'p', html: 'I samma ögonblick rusar en strömvåg upp genom kanalen, från marken mot molnet. Det är huvudurladdningen. Strömmen når på några mikrosekunder toppvärden på tiotals kiloampere, och luften i kanalen hettas upp till tiotusentals kelvin. Luften blir ett lysande plasma och utvidgas så snabbt att den ger en tryckvåg, som vi hör som åskknallen.' },
      { type: 'p', html: 'En blixt består ofta av flera huvudurladdningar efter varandra, oftast genom samma kanal, med några hundradels sekunder emellan. Därför ser en blixt ibland ut att flimra. Mellan urladdningarna, eller efter dem, kan en svagare ström fortsätta att flyta i kanalen, en så kallad efterström.' }
    ]
  },
  {
    id: 'efterstrom',
    term: 'Efterström',
    former: ['efterström', 'efterströmmen', 'efterströmmar', 'efterströmmarna'],
    kort: 'En jämn, förhållandevis svag ström, ofta tiotals till hundratals ampere, som kan fortsätta flyta i en blixtkanal en längre stund efter den kraftiga strömstöten i ett nedslag.',
    relaterade: ['huvudurladdning'],
    body: [
      { type: 'p', html: 'Den kraftiga strömstöten i ett blixtnedslag, huvudurladdningen, är över på någon tiondels millisekund. Men ibland slocknar inte kanalen efteråt. En jämnare ström, ofta tiotals till hundratals ampere, kan fortsätta flyta mellan molnet och marken i tiotals eller till och med hundratals millisekunder. Den kallas efterström, på engelska <em>continuing current</em>. Under tiden lyser kanalen svagare men jämnt.' },
      { type: 'p', html: 'Även om strömmen bara är en hundradel till en tusendel av toppströmmen i huvudurladdningen kan den flytta mycket laddning, eftersom den håller på så mycket längre. Laddningen är ström gånger tid: 100&nbsp;A under 0,1&nbsp;s flyttar 10&nbsp;C. Blixtar med lång efterström anses ligga bakom många skogsbränder, eftersom strömmen hinner värma upp det den träffar.' },
      { type: 'p', html: 'Under efterströmmen kommer ibland korta ökningar av strömmen och ljuset, så kallade M-komponenter. Hur strömmen hålls igång så länge i en kanal som är flera kilometer lång är inte helt utrett.' }
    ]
  },
  {
    id: 'koronaholje',
    term: 'Koronahölje',
    former: ['koronahölje', 'koronahöljet', 'koronahöljen', 'koronahöljena'],
    kort: 'Ett lager av elektrisk laddning i luften runt en blixtkanal. Den heta, ledande kärnan i mitten är bara några centimeter tjock, men laddningen runt den sprider sig flera meter ut.',
    relaterade: ['huvudurladdning', 'plasma'],
    body: [
      { type: 'p', html: 'En blixtkanal är inte bara ett tunt, glödande rör. I mitten finns en het kärna av plasma, bara några centimeter tjock, som leder strömmen. Runt kärnan finns ett mycket tjockare lager av kallare luft där laddning har spridits ut. Det lagret kallas koronahölje, på engelska <em>corona sheath</em>.' },
      { type: 'p', html: 'Höljet bildas när urladdningen från molnet letar sig ned mot marken. Det elektriska fältet närmast den laddade kanalen är så starkt att små, grenade urladdningar skjuts ut i luften runt omkring, och de lämnar laddning efter sig. Man kan tänka sig kanalen som en ledning med en tjock, laddad isolering omkring.' },
      { type: 'p', html: 'När den kraftiga strömmen sedan går genom kanalen ska laddningen i höljet neutraliseras, och det sker inte på en gång. Hur laddning flyttas mellan kärnan och höljet påverkar hur strömmen i blixten förändras med tiden, och det är en del av blixtens fysik som forskarna fortfarande försöker förstå.' }
    ]
  },
  {
    id: 'kavitation',
    term: 'Kavitation',
    former: ['kavitation', 'kavitationen', 'kavitationsbubbla', 'kavitationsbubblan',
             'kavitationsbubblor', 'kavitationsbubblorna'],
    kort: 'När trycket i en vätska sjunker så lågt att vätskan börjar koka fast den är kall, och små ångbubblor bildas. När trycket stiger igen klappar bubblorna ihop med kraftiga tryckpulser.',
    relaterade: ['tryckstot', 'viskositet'],
    body: [
      { type: 'p', html: 'Vatten kokar vid 100&nbsp;°C, men bara vid vanligt lufttryck. Uppe på ett högt berg, där trycket är lägre, kokar det redan vid en lägre temperatur, och sänker man trycket tillräckligt mycket kokar vattnet vid rumstemperatur. Det är det som händer vid kavitation: någonstans i en vätska blir trycket så lågt att vätskan förångas på stället och det bildas små bubblor fyllda med ånga, trots att vätskan är kall.' },
      { type: 'p', html: 'Lågt tryck kan uppstå på flera sätt. Vid en propeller som snurrar fort strömmar vattnet så snabbt förbi bladens sugsida, den sida som vetter framåt, att trycket där sjunker kraftigt. I en vätska som får en hård stöt kan en tryckvåg studsa mot en fri yta och komma tillbaka som en våg där trycket sjunker i stället för att stiga. Även pistolräkan utnyttjar fenomenet: den slår ihop sin klo så snabbt att det bildas en kavitationsbubbla, och smällen när bubblan klappar ihop bedövar bytet.' },
      { type: 'p', html: 'Det dramatiska händer när trycket stiger igen. Ångan i bubblan blir vätska på nytt, och bubblan klappar ihop på en bråkdel av en sekund. Vätskan runt omkring rusar in och krockar i mitten, och det ger en kort men mycket kraftig tryckpuls. Händer det intill en metallyta, som ett pumphjul eller ett propellerblad, slår pulserna med tiden bort små bitar av metallen. Kavitation är därför något ingenjörer försöker undvika, men samma kraft används också med avsikt, till exempel i ultraljudsbad som rengör smycken och instrument.' }
    ]
  },
  {
    id: 'tryckstot',
    term: 'Tryckstöt',
    former: ['tryckstöt', 'tryckstöten', 'tryckstötar', 'tryckstötarna', 'vattenslag', 'vattenslaget'],
    kort: 'En plötslig och kraftig tryckökning i en vätska som stoppas tvärt, till exempel när en kran stängs snabbt. Tryckökningen färdas genom vätskan som en våg med ljudets hastighet.',
    relaterade: ['kavitation'],
    body: [
      { type: 'p', html: 'Har du hört ett dunk i vattenledningarna när någon stänger en kran snabbt? Det är en tryckstöt, som också kallas vattenslag. Vattnet i röret var på väg framåt, och när kranen stängs måste det stanna. Men allt vatten stannar inte på en gång. Först stannar det som ligger närmast kranen, och det trycks ihop en aning av vattnet bakom som fortfarande rör sig. Den ihoptryckta zonen växer sedan bakåt genom röret som en våg, nästan lika fort som ljudet i vatten, cirka 1&nbsp;500&nbsp;m/s i ett styvt rör. I rör av plast går vågen långsammare, eftersom väggarna ger efter.' },
      { type: 'p', html: 'Tryckökningen blir stor eftersom vätskor är så svåra att trycka ihop. En bra uppskattning för ett styvt rör är att trycket ökar med vätskans densitet gånger ljudhastigheten gånger den fart vätskan hade. För vatten som strömmar med 1&nbsp;m/s blir det 1&nbsp;000&nbsp;·&nbsp;1&nbsp;500&nbsp;·&nbsp;1 = 1,5&nbsp;miljoner pascal, ungefär femton gånger lufttrycket. Sambandet kallas Joukowskys formel, efter den ryske forskare som undersökte Moskvas vattenledningar på 1890-talet.' },
      { type: 'p', html: 'När vågen når rörets ände studsar den och går tillbaka, och den kan studsa fram och tillbaka många gånger. Därför kan rören slå flera gånger efter varandra. På vägen tillbaka kan trycket också bli lägre än från början, och blir det tillräckligt lågt bildas ångbubblor. I stora vattenkraftverk och fjärrvärmenät byggs därför särskilda utjämningsschakt och tryckkärl som tar upp stöten, och i hushållen finns slagdämpare som gör samma sak i liten skala.' }
    ]
  },
  {
    id: 'svangmassa',
    term: 'Svängmassa',
    former: ['svängmassa', 'svängmassan', 'svängmassor', 'svängmassorna'],
    kort: 'De roterande delarna i ett elnät, generatorer och turbiner som snurrar i takt med växelspänningen. Deras rörelseenergi fungerar som en buffert som tar emot eller lämnar ifrån sig energi när produktion och förbrukning inte är i balans.',
    relaterade: ['frekvensreglering', 'troghetsmoment'],
    body: [
      { type: 'p', html: 'Tänk dig ett tungt svänghjul som snurrar. Ger du det en liten knuff ändras farten knappt, och bromsar du det en kort stund snurrar det ändå vidare. Ett elnät har ett sådant svänghjul, fast utspritt över hela landet: alla de stora generatorerna i kraftverken som snurrar i exakt samma takt som växelspänningen. Tillsammans kallas deras roterande massa för nätets svängmassa.' },
      { type: 'p', html: 'Svängmassan lagrar rörelseenergi. Om förbrukningen plötsligt blir större än produktionen, till exempel när ett kraftverk kopplas bort, tas den saknade energin från rotationen. Generatorerna snurrar då lite långsammare, och nätets frekvens sjunker. Ju större svängmassan är, desto långsammare sjunker frekvensen, och desto mer tid får kraftverken på sig att öka sin effekt innan frekvensen hamnar för långt från det tillåtna.' },
      { type: 'p', html: 'Sol- och vindkraft ansluts oftast till nätet via kraftelektronik och har då ingen roterande massa som följer nätets takt. När en allt större del av elen kommer från sådana källor minskar svängmassan, om inget görs åt saken. Därför diskuteras både synkrongeneratorer som bara snurrar för att stabilisera nätet, och styrsystem som låter kraftelektroniken härma ett svänghjul.' }
    ]
  },
  {
    id: 'frekvensreglering',
    term: 'Frekvensreglering',
    former: ['frekvensreglering', 'frekvensregleringen', 'frekvensregleringar', 'frekvensstyrning', 'frekvensstyrningen'],
    kort: 'De regler och system som får kraftverken att öka eller minska sin effekt när elnätets frekvens avviker från det bestämda värdet, i Europa 50 hertz.',
    relaterade: ['svangmassa'],
    body: [
      { type: 'p', html: 'Ett elnät kan inte lagra någon större mängd energi i sina ledningar. Den el som förbrukas måste produceras i samma ögonblick. Därför behövs en signal som talar om när det tillverkas för mycket eller för lite, och den signalen är frekvensen. Växelspänningen i Europa svänger 50 gånger per sekund. Används mer el än som produceras bromsas generatorerna en aning och frekvensen sjunker, och tvärtom.' },
      { type: 'p', html: 'Frekvensregleringen fungerar ungefär som en termostat. Sjunker frekvensen ökar utvalda kraftverk sin effekt, och stiger den minskar de den. Hur kraftigt de ska reagera, och vid vilka avvikelser, bestäms av nätets regler. Mycket små avvikelser brukar man låta vara, eftersom det inte är värt att hela tiden justera kraftverken för småsaker. Det kallas ett dödband. Större avvikelser motverkas allt kraftigare.' },
      { type: 'p', html: 'Reglerna skiljer sig mellan länder och påverkar hur frekvensen rör sig. Med mildare regler vandrar frekvensen längre från det bestämda värdet innan något händer. Mätningar av frekvensen kan därför avslöja vilka regler som gäller i ett nät, och det kan användas för att pröva hur nya regler skulle påverka stabiliteten.' }
    ]
  },
  {
    id: 'overgangsstralning',
    term: 'Övergångsstrålning',
    former: ['övergångsstrålning', 'övergångsstrålningen'],
    kort: 'Ljus som sänds ut när en laddad partikel, till exempel en elektron, passerar gränsen mellan två material eller far tätt förbi en metallyta.',
    relaterade: ['polarisation', 'elektronmikroskop'],
    body: [
      { type: 'p', html: 'En elektron i rörelse bär med sig sitt elektriska fält. Så länge den far genom ett enda material, eller genom tomrummet, ser fältet likadant ut hela tiden. Men när elektronen närmar sig en metallyta påverkar fältet de rörliga elektronerna i metallen, ungefär som när en laddad ballong drar till sig håret. När elektronen sedan passerar ytan ändras fältet hastigt, och den snabba ändringen sänds ut som en elektromagnetisk våg, alltså ljus. Det kallas övergångsstrålning, eftersom den uppstår vid övergången mellan två material.' },
      { type: 'p', html: 'Elektronen förlorar lika mycket energi som ljuset för bort. Övergångsstrålningen har ofta en bestämd polarisation, en bestämd riktning som ljusets elektriska fält svänger i, och den riktningen beror på hur ytan lutar i förhållande till elektronens bana. Det är därför man kan styra ljusets egenskaper genom att forma ytan.' },
      { type: 'p', html: 'Övergångsstrålning används i partikeldetektorer för att skilja lätta partiklar från tunga. Mängden strålning beror på partikelns energi i förhållande till dess massa, så en elektron ger mycket mer strålning än en tyngre partikel med samma energi. I elektronmikroskop används den för att undersöka hur små metallstrukturer växelverkar med ljus, och den kan få en enda elektron att sända ut en enda foton.' }
    ]
  },
  {
    id: 'kvantsuddare',
    term: 'Kvantsuddare',
    former: ['kvantsuddare', 'kvantsuddaren', 'kvantsuddarförsök', 'kvantsuddarförsöket'],
    kort: 'Ett försök där information om vilken väg en partikel tog först gör att interferensen försvinner, och där interferensen kan komma tillbaka om informationen suddas ut.',
    relaterade: ['interferens', 'superposition', 'kvantsammanflatning'],
    body: [
      { type: 'p', html: 'Skickar man ljus eller elektroner genom två spalter, en partikel i taget, bildas ändå ett mönster av ljusa och mörka band på skärmen bakom. Varje partikel beter sig som en våg som går genom båda spalterna och interfererar med sig själv. Men om man på något sätt märker partiklarna så att det går att veta vilken spalt de gick igenom, försvinner mönstret. Det räcker att informationen finns, man behöver inte ens läsa av den.' },
      { type: 'p', html: 'I en kvantsuddare får partikeln en märkning, till exempel en foton med olika polarisation beroende på vilken väg partikeln tog. Märkningen gör att mönstret försvinner. Mäter man sedan märkningen på ett sätt som inte längre kan skilja vägarna åt, och sorterar partiklarna efter resultatet, kommer interferensbanden tillbaka i varje grupp. Informationen om vägen har suddats ut.' },
      { type: 'p', html: 'Det låter som om mätningen ändrar något som redan hänt, men så är det inte. Mönstret syns bara när man sorterar partiklarna efter mätresultatet på märkningen, och de olika gruppernas mönster tar ut varandra så att helheten ser likadan ut hela tiden. Kvantsuddare används för att visa att partikeln och märkningen är sammanflätade.' }
    ]
  },
  {
    id: 'kvanttomografi',
    term: 'Kvanttomografi',
    former: ['kvanttomografi', 'kvanttomografin', 'kvanttillståndstomografi', 'kvanttillståndstomografin'],
    kort: 'En metod för att ta reda på ett kvanttillstånd genom att mäta många likadant förberedda partiklar på flera olika sätt och räkna ihop resultaten.',
    relaterade: ['superposition', 'kvantsammanflatning', 'qubit'],
    body: [
      { type: 'p', html: 'Ett kvanttillstånd går inte att läsa av med en enda mätning. Mätningen ger bara ett av några möjliga utfall, och efteråt är tillståndet ändrat. Men om man kan förbereda samma tillstånd om och om igen kan man mäta det många gånger och på olika sätt, och av fördelningen av utfallen räkna ut hur tillståndet ser ut.' },
      { type: 'p', html: 'Det liknar en tomografi på sjukhuset, där en datortomograf tar röntgenbilder från många olika vinklar och sätter ihop dem till en tredimensionell bild av kroppen. I kvanttomografi är vinklarna olika sätt att mäta, till exempel olika inställningar av ett polarisationsfilter för en foton.' },
      { type: 'p', html: 'Kvanttomografi används för att kontrollera att en kvantdator eller ett försök verkligen gjort det tillstånd man ville ha, och för att pröva om två partiklar är sammanflätade. Ju fler partiklar tillståndet omfattar, desto fler mätningar behövs, så för stora system blir metoden snabbt mycket tidskrävande.' }
    ]
  },
  {
    id: 'akustisk-stralningskraft',
    term: 'Akustisk strålningskraft',
    former: ['akustisk strålningskraft', 'akustiska strålningskraften', 'akustiska strålningskrafter', 'akustiska strålningskrafterna'],
    kort: 'Den kraft som ett starkt ljudfält utövar på ett litet föremål, till exempel en droppe eller ett pulverkorn. Den knuffar föremålet mot vissa ställen i ljudfältet och kan hålla det svävande i luften.',
    relaterade: ['akustisk-levitation', 'akustisk-stromning', 'besselstrale'],
    body: [
      { type: 'p', html: 'Ljud är små tryckvariationer som sprider sig genom luften. När en ljudvåg passerar trycks luften omväxlande ihop och tunnas ut, hundratals eller tusentals gånger per sekund. Man skulle kunna tro att knuffarna tar ut varandra, eftersom trycket är lika mycket över som under det vanliga lufttrycket. Men i ett starkt ljudfält blir det inte riktigt så. Räknar man ihop alla knuffar på ett litet föremål under en lång stund blir det kvar en liten kraft åt ett bestämt håll. Den kallas akustisk strålningskraft.' },
      { type: 'p', html: 'Åt vilket håll kraften pekar beror på föremålet. En vattendroppe eller ett sandkorn är mycket tätare och svårare att trycka ihop än luften omkring, och sådana föremål knuffas mot de ställen där ljudtrycket svänger minst. Ett föremål som är glesare eller lättare att trycka ihop än det som finns omkring, till exempel en luftbubbla i vatten eller en ficka av varm luft i rumsluft, knuffas i stället mot de ställen där trycket svänger mest. Genom att forma ljudfältet kan man alltså bestämma var föremålen ska samlas, ungefär som en gropig yta bestämmer var kulor rullar och lägger sig.' },
      { type: 'p', html: 'Kraften är mycket liten. I vanligt tal märks den inte alls, och för att lyfta en droppe krävs ultraljud som är starkare än ett jetplan på nära håll. Därför går det bara att flytta små och lätta saker, men det räcker för att låta droppar och korn sväva fritt, sortera celler i små kanaler och styra strömmar av pulver och vätska utan att något rör vid dem.' }
    ]
  },
  {
    id: 'akustisk-stromning',
    term: 'Akustisk strömning',
    former: ['akustisk strömning', 'akustiska strömningen', 'akustiska strömningar', 'akustiska strömningarna'],
    kort: 'En jämn luft- eller vätskeström som uppstår av sig själv i ett starkt ljudfält. Ljudet får luften att svänga fram och tillbaka, men en liten del av rörelsen blir en ström som går åt ett håll.',
    relaterade: ['akustisk-stralningskraft', 'akustisk-levitation', 'viskositet'],
    body: [
      { type: 'p', html: 'När ljud går genom luft svänger luftens molekyler fram och tillbaka kring samma ställe. I ett svagt ljud flyttar de sig nästan ingenting i genomsnitt. I ett mycket starkt ljud blir effekten tydlig. Luften är lite trögflytande, så ljudvågen dämpas på vägen. Då lämnar vågen ifrån sig rörelsemängd till luften, och luften börjar strömma i vågens riktning. Resultatet blir en vind som blåser åt ett håll, eller virvlar som snurrar runt, så länge ljudet är på.' },
      { type: 'p', html: 'Ett exempel är att starkt ultraljud kan blåsa iväg rök eller dimma framför en högtalare, trots att ljudet självt bara svänger fram och tillbaka. Farten är ofta några centimeter eller decimeter per sekund, alltså ungefär som ett svagt drag från ett fönster.' },
      { type: 'p', html: 'I försök där ljud används för att hålla eller flytta små föremål är strömningen ofta ett problem. Den drar med sig små och lätta partiklar, som fint pulver eller små droppar, och kan slunga ut dem ur det ställe där ljudet skulle hålla dem. Större och tyngre föremål hinner inte ryckas med lika lätt. Men strömningen kan också vara till nytta: i medicinsk teknik och mikrokanaler används den för att röra om och blanda vätskor utan någon omrörare.' }
    ]
  },
  {
    id: 'biomolekylart-kondensat',
    term: 'Biomolekylärt kondensat',
    former: ['biomolekylärt kondensat', 'biomolekylära kondensat', 'biomolekylära kondensaten', 'biomolekylära kondensatet', 'biokondensat', 'biokondensaten', 'biokondensatet'],
    kort: 'En liten droppe av proteiner, och ibland RNA, inne i en cell. Den har inget membran omkring sig utan hålls ihop av att molekylerna hellre är nära varandra än i vattnet runt omkring.',
    relaterade: ['fasseparation', 'aktiv-materia'],
    body: [
      { type: 'p', html: 'En cell är inte en påse med jämnt omrörd soppa. Länge visste man att den har små rum med membran omkring sig, som cellkärnan och mitokondrierna. Men cellen har också små kroppar som saknar membran helt, till exempel nukleolen, som varit känd sedan 1800-talet. År 2009 visade forskare att sådana kroppar kan bete sig som vätskedroppar, och sedan dess har man funnit samma sak hos många fler: de är runda, de kan flyta ihop när två möts, och molekyler kan röra sig in och ut ur dem. Sådana droppar kallas biomolekylära kondensat.' },
      { type: 'p', html: 'Dropparna bildas genom fasseparation. Vissa proteiner har klibbiga delar som gärna fäster vid andra likadana proteiner. När det finns tillräckligt många av dem samlas de i en tät droppe, på samma sätt som olja samlar sig i droppar i vatten. Cellen kan styra dropparna genom att ändra proteinerna lite, till exempel genom att ett enzym fäster en liten fosfatgrupp på dem. Då kan de sluta vara klibbiga och droppen lösas upp.' },
      { type: 'p', html: 'Dropparna gör många olika jobb. I nukleolerna inne i cellkärnan byggs ribosomerna, cellens proteinfabriker. Andra droppar samlar ihop molekyler så att kemiska reaktioner går fortare, eller förvarar budbärar-RNA när cellen utsätts för stress. Fel i dropparna har kopplats till sjukdomar som ALS. Fysiker är intresserade av dem eftersom många av dem hålls borta från jämvikt av processer som hela tiden förbrukar energi, och därför kan bete sig på sätt som en vanlig droppe i jämvikt aldrig gör.' }
    ]
  },
  {
    id: 'fasseparation',
    term: 'Fasseparation',
    former: ['fasseparation', 'fasseparationen', 'fasseparationer', 'fasseparerar', 'fasseparera'],
    kort: 'När en blandning av sig själv delar upp sig i två områden med olika sammansättning, som när olja och vinäger skiljer sig åt i en salladsdressing.',
    relaterade: ['biomolekylart-kondensat'],
    body: [
      { type: 'p', html: 'Skaka en flaska med olja och vinäger, och ställ den på bordet. Efter en stund har blandningen delat upp sig: oljan samlas i droppar som flyter ihop till ett lager ovanpå. Ingen har sorterat vätskorna, det sker av sig självt. Det kallas fasseparation, och de två områdena kallas faser.' },
      { type: 'p', html: 'Det sker när molekylerna hellre är nära sina egna likar än nära de andra. Oljemolekylerna och vattenmolekylerna i vinägern drar inte särskilt bra i varandra, medan vattenmolekylerna drar starkt i varandra. Värmerörelsen strävar efter att blanda allt jämnt, men om dragningen mellan likadana molekyler är tillräckligt stark vinner den, och blandningen delar upp sig. Därför beror fasseparationen ofta på temperaturen och på hur mycket av varje ämne som finns.' },
      { type: 'p', html: 'Fasseparation finns överallt: i metallegeringar som stelnar, i plaster och glas och inne i levande celler, där proteiner samlas i små droppar utan membran. Fysiker beskriver den med samma slags modeller i alla fallen, vilket är ett exempel på hur samma fysik kan styra helt olika material.' }
    ]
  },
  {
    id: 'spontant-symmetribrott',
    term: 'Spontant symmetribrott',
    former: ['spontant symmetribrott', 'spontana symmetribrott', 'spontana symmetribrottet', 'symmetribrott', 'symmetribrottet', 'symmetribrotten'],
    kort: 'När lagarna som styr ett system har en symmetri, till exempel är likadana åt alla håll, men systemet ändå hamnar i ett tillstånd som saknar den symmetrin. Slumpen avgör vilket av de möjliga tillstånden det blir.',
    relaterade: ['fasseparation'],
    body: [
      { type: 'p', html: 'Ställ en penna rakt upp på spetsen. Om den stod helt perfekt skulle ingen riktning vara bättre än någon annan, och pennan kunde i princip stå kvar. Men minsta lilla knuff gör att den faller, och då faller den åt ett bestämt håll. Lagarna som styr pennan är likadana åt alla håll, men resultatet är det inte. Det kallas ett spontant symmetribrott: symmetrin bryts av sig själv, och slumpen väljer riktningen.' },
      { type: 'p', html: 'Samma sak händer i många delar av fysiken. När järn svalnar under en viss temperatur ställer sig atomernas små magneter åt samma håll inom små områden, så kallade domäner. Vilket håll de pekar åt i varje domän avgörs av små slumpmässiga variationer. När vatten fryser till is ordnar sig molekylerna i ett mönster med bestämda riktningar, fast vattnet innan var likadant åt alla håll.' },
      { type: 'p', html: 'Spontana symmetribrott är viktiga också i partikelfysiken, där de förklarar hur vissa partiklar får sin massa genom Higgsfältet. I biologin används samma idé för att förstå hur en rund cell eller ett runt föremål kan börja röra sig åt ett visst håll fast inget i omgivningen pekar ut en riktning.' }
    ]
  },
  {
    id: 'tidsreflektion',
    term: 'Tidsreflektion',
    former: ['tidsreflektion', 'tidsreflektionen', 'tidsreflektioner', 'tidsreflektionerna', 'tidsreflekterad', 'tidsreflekterade', 'tidsreflekterat'],
    kort: 'En reflexion som sker när hela materialet en våg färdas i ändras plötsligt, i stället för vid en yta. En del av vågen vänder och går tillbaka samma väg, med en ny frekvens.',
    relaterade: ['fotonisk-tidskristall', 'brytningsindex', 'epsilon-nara-noll'],
    body: [
      { type: 'p', html: 'Vanlig reflexion sker vid en gräns i rummet. Ljus som går från luft mot en glasruta möter en yta där materialet byts, och en del av ljuset studsar tillbaka. Tänk dig i stället att du står mitt i en sjö när hela vattnet på ett ögonblick blir djupare, överallt samtidigt. Gränsen ligger då inte på någon plats utan vid en viss tidpunkt. Även en sådan gräns i tiden kan få en våg att dela sig: en del fortsätter framåt och en del vänder och går tillbaka. Den bakåtgående delen kallas tidsreflektion, och den framåtgående kallas tidsbrytning.' },
      { type: 'p', html: 'Vid en gräns i rummet behåller vågen sin frekvens, och det är våglängden som ändras. Vid en gräns i tiden är det tvärtom. Eftersom hela materialet ändras på en gång behåller vågen sitt mönster i rummet, alltså sin våglängd, och då måste frekvensen ändras i stället. Går vågen fortare efter ändringen får den högre frekvens. Den reflekterade vågen är som en kopia av den inkommande vågen som spelas baklänges: den går tillbaka exakt samma väg som den kom.' },
      { type: 'p', html: 'Tidsreflektion är svår att få till. Materialet måste ändras mycket och snabbare än vågen hinner svänga en gång. Ändras det långsamt hinner vågen anpassa sig och fortsätter bara framåt. Därför sågs fenomenet först för vågor med låg frekvens, som vattenvågor, ljudvågor och mikrovågor. För ljus varar en svängning bara några till några tiotal femtosekunder, alltså miljarddelar av en miljondels sekund, och det krävs extremt korta laserpulser för att ändra ett material så snabbt.' }
    ]
  },
  {
    id: 'fotonisk-tidskristall',
    term: 'Fotonisk tidskristall',
    former: ['fotonisk tidskristall', 'fotoniska tidskristallen', 'fotoniska tidskristaller', 'fotoniska tidskristallerna'],
    kort: 'Ett material vars brytningsindex, som avgör ljusets fart i materialet, ändras upp och ned i snabb takt. Ljuset reflekteras då gång på gång i tiden, och vissa vågor kan förstärkas.',
    relaterade: ['tidsreflektion', 'fotonisk-kristall', 'tidskristall'],
    body: [
      { type: 'p', html: 'En vanlig kristall är ett mönster som upprepar sig i rummet, som rutorna på ett schackbräde. I en fotonisk kristall upprepar sig materialets brytningsindex i rummet, och ljus som passerar reflekteras vid varje skikt. Reflexerna kan förstärka eller släcka varandra, och därför reflekterar en sådan kristall vissa färger nästan helt och släpper igenom andra. Det är samma fysik som ger fjärilsvingar och såpbubblor deras skimrande färger.' },
      { type: 'p', html: 'En fotonisk tidskristall är samma idé, men med tiden i stället för rummet. Hela materialet ändrar sitt brytningsindex fram och tillbaka i jämn takt, ungefär lika snabbt som ljusvågen själv svänger. Varje ändring ger en tidsreflektion och en tidsbrytning, och de många vågorna samverkar. För vissa vågor blir följden att ljuset växer i styrka och hämtar energi från själva ändringen av materialet.' },
      { type: 'p', html: 'Fotoniska tidskristaller har byggts för radiovågor och mikrovågor, där svängningarna är långsamma nog för elektronik. För synligt och infrarött ljus måste brytningsindex ändras på några femtosekunder, och det är ännu inte gjort. Lyckas det hoppas forskarna på nya sorters ljusförstärkare och ljuskällor. Begreppet ska inte blandas ihop med tidskristaller i kvantfysiken, som är materia som börjar ticka i en egen rytm av sig själv.' }
    ]
  },
  {
    id: 'formaltning',
    term: 'Förmältning',
    former: ['förmältning', 'förmältningen', 'förmältningsskikt', 'förmältningsskiktet', 'ytsmältning', 'ytsmältningen'],
    kort: 'Att ytan på ett fast ämne, till exempel is, får ett tunt skikt som beter sig som en vätska fast temperaturen ligger under smältpunkten.',
    relaterade: ['viskositet', 'glasovergang'],
    body: [
      { type: 'p', html: 'Inuti en iskristall sitter vattenmolekylerna i ett regelbundet mönster, och varje molekyl hålls på plats av sina grannar runt omkring. Längst ut på ytan saknas grannar på ena sidan. Molekylerna där sitter därför lösare och kan röra sig mer, nästan som i flytande vatten. Att ett sådant tunt, oordnat skikt bildas kallas förmältning eller ytsmältning, eftersom ytan på sätt och vis börjar smälta innan resten av isen gör det.' },
      { type: 'p', html: 'Skiktet är mycket tunt, ofta bara några nanometer, alltså några miljondelar av en millimeter. Ju närmare smältpunkten temperaturen kommer, desto tjockare blir det. Michael Faraday föreslog redan på 1850-talet att is har ett sådant skikt. Han märkte bland annat att två isbitar som läggs mot varandra fryser ihop, även utan att man trycker dem samman. Han tänkte sig att det är vätskeskikten på ytorna som stelnar till en fog.' },
      { type: 'p', html: 'Förmältningen är en del av förklaringen till att is är hal. Skiktet finns där redan innan något börjar glida, men en bit under smältpunkten är det för tunt och trögflytande för att smörja ordentligt. När något glider på isen bildar friktionen värme i kontaktpunkterna. Temperaturen där stiger mot smältpunkten, och skiktet blir både tjockare och mer lättflytande. Samma fenomen finns hos många andra fasta ämnen, till exempel metaller, men is är det mest kända exemplet.' }
    ]
  },
  {
    id: 'molekyldynamik',
    term: 'Molekyldynamik',
    former: ['molekyldynamik', 'molekyldynamiken', 'molekyldynamisk', 'molekyldynamiskt', 'molekyldynamiska', 'molekyldynamisk simulering', 'molekyldynamiska simuleringar', 'molekyldynamiksimulering', 'molekyldynamiksimuleringar'],
    kort: 'En sorts datorsimulering där man räknar ut krafterna mellan alla atomer i ett litet stycke materia och flyttar dem steg för steg enligt Newtons rörelselagar.',
    relaterade: ['neuralt-natverk'],
    body: [
      { type: 'p', html: 'Föreställ dig att du kunde se varenda atom i en droppe vatten och följa hur de knuffar och drar i varandra. Det går inte i ett mikroskop, men det går i en dator. I en molekyldynamisk simulering bestämmer man först hur stor kraft varje atom påverkas av från sina grannar. Sedan låter man alla atomer röra sig en mycket kort stund enligt Newtons andra lag, räknar ut de nya krafterna och tar nästa steg, om och om igen.' },
      { type: 'p', html: 'Stegen måste vara extremt korta, omkring en femtosekund, alltså en miljondels miljarddels sekund, eftersom atomerna vibrerar så snabbt. Därför går det i praktiken bara att följa ett litet stycke materia, oftast tusentals till miljoner atomer, under några nanosekunder till mikrosekunder. Det räcker för att se hur is smälter, hur ett litet protein veckar sig eller vad som händer i gränsytan mellan två material som glider mot varandra, men inte för att följa en hel skridsko över en isbana.' },
      { type: 'p', html: 'Det svåraste är att få krafterna rätt. De mest noggranna kommer ur kvantmekaniska beräkningar av elektronerna, men sådana beräkningar är för tunga för att göras i varje steg. I dag tränar forskarna därför ofta ett neuralt nätverk på ett urval kvantmekaniska beräkningar, så att nätverket lär sig att snabbt ge nästan samma krafter. Resultaten behöver jämföras med experiment, eftersom en simulering aldrig är bättre än de krafter den bygger på.' }
    ]
  },
  {
    id: 'mikrolinsning',
    term: 'Mikrolinsning',
    former: ['mikrolinsning', 'mikrolinsningen', 'mikrolinsningar', 'mikrolinsningarna', 'mikrolins', 'mikrolinsen'],
    kort: 'När en osynlig massa glider nästan exakt framför en avlägsen stjärna böjs stjärnans ljus runt massan, och stjärnan lyser starkare en stund. På så sätt kan man upptäcka föremål som själva inte syns.',
    relaterade: ['gravitationslinsning', 'ljuskurva', 'urtida-svart-hal'],
    body: [
      { type: 'p', html: 'Enligt Einsteins allmänna relativitetsteori böjs ljus när det passerar nära en massa, ungefär som ljus böjs i en glaslins. När en massa råkar hamna nästan exakt mellan oss och en stjärna långt bort samlas mer av stjärnans ljus mot oss än vanligt. Stjärnan ser då ljusare ut. Massan rör sig hela tiden i förhållande till stjärnan, så efter en stund glider den förbi och stjärnan blir lika ljus som förut.' },
      { type: 'p', html: 'Vid mikrolinsning är linsen ett litet föremål som en stjärna, en planet eller ett svart hål, och de bilder av stjärnan som ljusböjningen skapar ligger så tätt att de nästan aldrig går att skilja åt, inte ens med de största teleskopen. Det enda som syns är att stjärnan blir ljusare och sedan svagare igen. När linsen är ett ensamt föremål ökar och minskar ljusstyrkan på samma sätt, så att kurvan blir symmetrisk kring toppen, och ju lättare linsen är, desto kortare tid pågår det. En lins med solens massa kan ge en ljusökning som varar i månader, medan en lins med en månes massa är förbi på någon timme.' },
      { type: 'p', html: 'Det fina med metoden är att linsen inte behöver lysa själv. Astronomer har därför använt mikrolinsning för att hitta planeter som kretsar långt från sin stjärna eller svävar fritt i rymden, och för att leta efter mörk materia i form av kompakta föremål. Svårigheten är att det händer sällan. Man måste följa miljontals stjärnor, ofta många gånger per natt, och sedan skilja de äkta händelserna från stjärnor som ändrar ljusstyrka av sig själva.' }
    ]
  },
  {
    id: 'urtida-svart-hal',
    term: 'Urtida svart hål',
    former: ['urtida svart hål', 'urtida svarta hål', 'urtida svarta hålet', 'urtida svarta hålen', 'primordialt svart hål', 'primordiala svarta hål'],
    kort: 'Ett svart hål som kan ha bildats under universums allra första ögonblick, innan det fanns några stjärnor. Om de finns kan de ha nästan vilken massa som helst, och en del forskare tror att de kan utgöra en del av den mörka materien.',
    relaterade: ['svart-hal', 'mork-materia', 'mikrolinsning'],
    body: [
      { type: 'p', html: 'De svarta hål som vi vet finns har bildats när mycket tunga stjärnor dött och kollapsat, eller vuxit genom att svälja gas och andra svarta hål. Ett sådant svart hål är minst några gånger tyngre än solen. Men redan på 1960- och 1970-talen föreslog fysiker, bland dem Stephen Hawking, att svarta hål också kunde ha bildats direkt ur det unga universum.' },
      { type: 'p', html: 'Strax efter big bang var materien mycket het och tät och nästan jämnt fördelad. Om ett litet område råkade vara tillräckligt mycket tätare än omgivningen kunde det kollapsa direkt till ett svart hål, utan att någon stjärna var inblandad. Sådana urtida svarta hål kan i teorin ha alla möjliga massor, från mycket mindre än ett berg till många gånger solens massa. Ett med tre gånger månens massa skulle ha en händelsehorisont som bara är drygt en halv millimeter i diameter.' },
      { type: 'p', html: 'Ingen har ännu säkert hittat något urtida svart hål. Astronomer letar efter dem bland annat med mikrolinsning, alltså genom att vänta på att ett sådant hål ska glida förbi framför en avlägsen stjärna och få den att lysa starkare en stund. Hittills har sökandet mest gett gränser: för vissa massor kan urtida svarta hål utgöra högst en liten del av den mörka materien.' }
    ]
  },
  {
    id: 'variabel-stjarna',
    term: 'Variabel stjärna',
    former: ['variabel stjärna', 'variabla stjärnan', 'variabla stjärnor', 'variabla stjärnorna'],
    kort: 'En stjärna vars ljusstyrka, sett från jorden, ändras med tiden. Det kan bero på bland annat att stjärnan pulserar, att den har utbrott eller att en annan stjärna skymmer den.',
    relaterade: ['ljuskurva', 'magnitud', 'mikrolinsning'],
    body: [
      { type: 'p', html: 'De flesta stjärnor lyser nästan lika starkt år efter år, ungefär som solen. Men många stjärnor ändrar ljusstyrka, en del lite och en del mycket, en del på några minuter och andra under flera år. Sådana stjärnor kallas variabla. Astronomerna följer dem genom att mäta ljusstyrkan gång på gång och rita upp den mot tiden i en ljuskurva.' },
      { type: 'p', html: 'Orsakerna är olika. En pulserande stjärna växer och krymper i takt, och blir ljusare och svagare med den. Andra stjärnor får plötsliga utbrott, till exempel när energi som lagrats i magnetfälten i stjärnans yttre lager plötsligt frigörs. I en förmörkelsevariabel kretsar två stjärnor runt varandra, och ljuset minskar varje gång den ena passerar framför den andra.' },
      { type: 'p', html: 'Variabla stjärnor är mycket användbara. Hos vissa pulserande stjärnor, kefeiderna, hänger ljusstyrkan ihop med hur lång tid en pulsering tar. Mäter man den tiden vet man hur mycket ljus stjärnan egentligen sänder ut, och jämfört med hur svag den ser ut från jorden går det att räkna ut hur långt bort den är. Men de kan också ställa till det. En stjärna som ljusnar en enda gång kan se ut som en mikrolinsning, och därför måste astronomer följa en stjärna länge för att kunna säga vad en ljusökning beror på.' }
    ]
  },
  {
    id: 'gravimeter',
    term: 'Gravimeter',
    former: ['gravimeter', 'gravimetern', 'gravimetrar', 'gravimetrarna'],
    kort: 'Ett instrument som mäter tyngdaccelerationen på den plats där det står, alltså hur snabbt ett föremål där skulle öka farten i fritt fall. De bästa kan märka ändringar på omkring en biljondel.',
    relaterade: ['tidvattenkraft'],
    body: [
      { type: 'p', html: 'Tyngdaccelerationen är inte exakt lika stor överallt. Vid ekvatorn är den omkring 9,78&nbsp;m/s<sup>2</sup> och vid polerna omkring 9,83&nbsp;m/s<sup>2</sup>. Den är också lite mindre uppe på ett berg än nere i en dal, och lite större ovanför tung malm i berggrunden. En gravimeter är ett instrument som mäter just sådana små skillnader.' },
      { type: 'p', html: 'Den vanligaste sortens gravimeter bygger på samma idé som en fjädervåg. En liten massa hänger i en mycket känslig fjäder. Drar gravitationen lite hårdare töjs fjädern lite mer, och den töjningen kan mätas. Andra gravimetrar släpper en spegel i vakuum och mäter med laserljus hur snabbt den faller, och de allra känsligaste låter ett klot av supraledande material sväva i ett magnetfält. De bästa instrumenten märker ändringar på en hundradels nanometer per sekundkvadrat, ungefär en biljondel av tyngdaccelerationen.' },
      { type: 'p', html: 'Gravimetrar används för att leta efter malm, olja och hålrum under marken, för att följa hur grundvatten och is ändras och för att studera jordens inre. Eftersom månen och solen också drar i mätaren varierar mätvärdet under dygnet, och den variationen måste räknas bort innan man kan se något annat.' }
    ]
  },
  {
    id: 'faradays-bur',
    term: 'Faradays bur',
    former: ['faradays bur', 'faradays burar', 'faradaybur', 'faradayburen', 'faradayburar', 'faradayburarna'],
    kort: 'Ett slutet hölje av metall, eller ett tätt metallnät, som stänger ute elektriska fält och radiovågor. Inne i buren märks inte elektriska fält utifrån.',
    relaterade: ['gravimeter'],
    body: [
      { type: 'p', html: 'En metall innehåller elektroner som kan röra sig fritt. När ett elektriskt fält utifrån träffar ett metallhölje flyttar sig elektronerna tills laddningarna på höljets yta har fördelat sig så att de exakt tar ut fältet inuti. Därför är det fältfritt inne i ett slutet metallhölje, hur starkt fältet än är utanför. Fenomenet är uppkallat efter Michael Faraday, som visade det på 1830-talet genom att själv gå in i en stor bur med metallväggar som laddades upp.' },
      { type: 'p', html: 'Samma sak gäller radiovågor, som ju är elektromagnetiska vågor. Därför kan mobilen tappa täckningen i en hiss med metallväggar, och därför har mikrovågsugnen ett metallnät i luckan: hålen är mycket mindre än mikrovågornas våglängd, omkring 12&nbsp;cm, så vågorna kommer inte ut, medan synligt ljus med sin mycket kortare våglängd går igenom. En bil eller ett flygplan fungerar ungefär som en Faradays bur vid ett blixtnedslag, eftersom strömmen går i metallskalet runt passagerarna.' },
      { type: 'p', html: 'Det går att skärma av elektriska fält eftersom laddning finns i två sorter, positiv och negativ, som kan ta ut varandra. Gravitationen kan däremot inte skärmas av, eftersom all massa som någon har observerat är positiv. Det finns ingen negativ massa som kan ta ut dragningen.' }
    ]
  },
  {
    id: 'instanton',
    term: 'Instanton',
    former: ['instanton', 'instantonen', 'instantoner', 'instantonerna', 'qcd-instanton', 'qcd-instantonen', 'qcd-instantoner', 'qcd-instantonerna', 'qcd-instantonprocess', 'instantonprocess', 'instantonprocesser'],
    kort: 'En kvantfysikalisk övergång där ett kraftfält tunnlar mellan två olika sätt att vara tvinnat på i sitt lägsta energitillstånd. Instantoner förutsägs av standardmodellen men har aldrig observerats direkt.',
    relaterade: ['stark-vaxelverkan', 'tunneleffekt', 'kvark', 'standardmodellen'],
    body: [
      { type: 'p', html: 'Tänk dig ett gummiband runt en stång. Bandet kan ligga ett varv runt stången, eller två, eller tre. Hur du än drar och vrider i det går det inte att ändra antalet varv utan att klippa av bandet. Antalet varv är en egenskap hos hela formen, inte hos någon enskild del av bandet. Matematiker kallar den sortens egenskaper topologiska.' },
      { type: 'p', html: 'Fältet för den starka växelverkan, kraften som håller ihop kvarkarna i protoner och neutroner, har en liknande egenskap. Även när fältet har så lite energi som möjligt, i det som kallas vakuum, kan det vara tvinnat på olika sätt, ungefär som bandet med olika många varv. De olika sätten har exakt samma energi men är åtskilda av en energibarriär, som dalar åtskilda av berg. I klassisk fysik skulle fältet ligga kvar i sin dal för alltid. Kvantfysikens tunneleffekt gör att det ändå kan ta sig igenom berget till nästa dal. En sådan övergång kallas en instanton. Namnet kommer av engelskans instant, ögonblick, eftersom övergången i räkningarna är samlad kring ett enda ögonblick i tiden.' },
      { type: 'p', html: 'Teorin säger att varje sådan övergång lämnar spår: par av kvarkar och antikvarkar av flera sorter bildas samtidigt, och partiklarna som sedan bildas sprutar, sett från händelsens eget tyngdpunktssystem, ut nästan lika mycket åt alla håll. Instantonerna beskrevs i mitten av 1970-talet, och fysiker har letat efter dem i partikelkrockar sedan dess, först vid acceleratorn HERA i Hamburg och nu vid LHC vid CERN. Liknande övergångar i den svaga växelverkans fält kan enligt teorin ändra överskottet av materia över antimateria, och därför hör de ihop med frågan om varför universum består av materia och inte lika mycket antimateria.' }
    ]
  },
  {
    id: 'neuralt-natverk',
    term: 'Neuralt nätverk',
    former: ['neuralt nätverk', 'neurala nätverket', 'neurala nätverk', 'neurala nätverken', 'artificiellt neuralt nätverk', 'artificiella neurala nätverk'],
    kort: 'Ett datorprogram som lär sig känna igen mönster genom att tränas på många exempel, i stället för att följa regler som någon skrivit för hand. Det är tekniken bakom det mesta som i dag kallas AI.',
    relaterade: ['statistisk-signifikans'],
    body: [
      { type: 'p', html: 'Hur skulle du skriva regler för att avgöra om en bild visar en katt? Spetsiga öron, morrhår, päls … och snart märker du att det finns hur många undantag som helst. Ett neuralt nätverk löser problemet på ett annat sätt. I stället för regler får det tusentals bilder där svaret redan är känt, och det justerar sig självt tills det oftast gissar rätt.' },
      { type: 'p', html: 'Nätverket är byggt av många enkla räknesteg i lager, löst inspirerade av hur nervceller i hjärnan är kopplade. Varje steg tar emot tal, väger ihop dem och skickar ett nytt tal vidare. Vikterna är det nätverket lär sig: efter varje omgång exempel ändras de en aning, så att felen blir mindre nästa gång. Ett nätverk kan ha allt från några tusen till många miljarder sådana vikter.' },
      { type: 'p', html: 'Inom fysiken används neurala nätverk bland annat för att sortera mätdata. I en partikeldetektor sker miljontals krockar, och nätverket kan tränas på simulerade krockar för att skilja de sällsynta händelser man letar efter från de vanliga. Svagheten är att nätverket bara blir så bra som exemplen det tränats på. Är simuleringarna fel lär sig nätverket fel, och därför kontrolleras resultatet mot riktiga mätdata.' }
    ]
  },
  {
    id: 'planetforsvar',
    term: 'Planetförsvar',
    former: ['planetförsvar', 'planetförsvaret', 'planetförsvarsuppdrag', 'planetförsvarsuppdraget'],
    kort: 'Arbetet med att hitta asteroider och kometer som kan träffa jorden och att utveckla sätt att få dem att missa.',
    relaterade: ['asteroid', 'dubbelasteroid', 'rorelsemangd'],
    body: [
      { type: 'p', html: 'Jorden träffas hela tiden av sten från rymden. Det mesta är små korn som brinner upp som stjärnfall, men ibland kommer något större. För 66&nbsp;miljoner år sedan slog en omkring tio kilometer stor kropp ner i nuvarande Mexiko och bidrog till att dinosaurierna dog ut. Planetförsvar handlar om att se nästa stora sten i god tid och om att ha en plan för vad man gör då.' },
      { type: 'p', html: 'Första steget är att leta. Teleskop fotograferar himlen natt efter natt, och ett föremål som flyttar sig mellan bilderna mot stjärnorna i bakgrunden kan vara en asteroid. Ur flera mätningar av positionen räknar man ut banan och kan sedan räkna framåt i tiden: kommer den nära jorden, och hur nära? Ju tidigare en farlig asteroid upptäcks, desto mindre knuff behövs för att få den att missa, eftersom en liten ändring av farten hinner växa till ett stort avstånd under många varv runt solen.' },
      { type: 'p', html: 'Det enklaste sättet att ge knuffen är att köra in i asteroiden med en tung rymdsond i hög fart. Rörelsemängden förs över vid smällen, och utkastat material ger asteroiden en extra skjuts åt samma håll. Metoden prövades för första gången 2022, när NASA:s sond DART körde in i den lilla asteroiden Dimorphos och ändrade dess bana. Andra idéer är att låta en tung rymdsond dra asteroiden åt sidan med sin gravitation eller att värma upp ytan så att material kokar bort. Inget av dem har prövats på riktigt.' }
    ]
  },
  {
    id: 'dubbelasteroid',
    term: 'Dubbelasteroid',
    former: ['dubbelasteroid', 'dubbelasteroiden', 'dubbelasteroider', 'dubbelasteroiderna', 'binär asteroid', 'binära asteroiden', 'binära asteroider', 'asteroidpar', 'asteroidparet', 'asteroidparen'],
    kort: 'Två asteroider som kretsar runt varandra, ofta en stor och en mindre följeslagare, en asteroidmåne.',
    relaterade: ['asteroid', 'planetforsvar'],
    body: [
      { type: 'p', html: 'Länge trodde man att asteroider var ensamma stenar. Men 1993 flög rymdsonden Galileo förbi asteroiden Ida på väg till Jupiter och fick syn på en liten måne som kretsade runt den. I dag tror man att omkring var sjätte eller sjunde asteroid har minst en följeslagare. Paret hålls ihop av sin gemensamma gravitation, precis som jorden och månen, fast krafterna är mycket svagare.' },
      { type: 'p', html: 'Hur sådana par bildas är inte helt klarlagt. En förklaring är att solljuset får en asteroid att snurra allt fortare under miljontals år. Ytan värms av solen och strålar ut värmen igen, och eftersom asteroiden har en oregelbunden form strålar den ut lite mer åt ena hållet än åt det andra. Det ger ett litet vridande moment, som efter hand får den att snurra fortare. Snurrar den till slut tillräckligt fort kan grus och sten slungas ut från ekvatorn och samlas till en egen liten måne. Många större asteroider i par har därför formen av en snurra, med en ås runt midjan.' },
      { type: 'p', html: 'För forskare är dubbelasteroider praktiska. Ur hur snabbt den lilla asteroiden går runt den stora och hur långt ifrån den befinner sig kan man räkna ut massan, på samma sätt som man bestämmer solens massa ur jordens bana. En ändring av banan går också att mäta från jorden, eftersom den lilla asteroiden regelbundet skymmer den stora eller hamnar i dess skugga. Därför valdes dubbelasteroiden Didymos och Dimorphos när NASA 2022 för första gången försökte knuffa en asteroid ur sin bana.' }
    ]
  },
  {
    id: 'dopplerforskjutning',
    term: 'Dopplerförskjutning',
    former: ['dopplerförskjutning', 'dopplerförskjutningen', 'dopplerförskjutningar', 'dopplerförskjutningarna', 'dopplereffekt', 'dopplereffekten', 'dopplerskift', 'dopplerskiftet'],
    kort: 'Att frekvensen hos en våg ändras när källan och mottagaren rör sig mot eller från varandra. Ändringen avslöjar farten.',
    relaterade: ['asteroid'],
    body: [
      { type: 'p', html: 'Alla har hört det: en ambulans som kör förbi låter ljusare när den kommer mot dig och mörkare när den åker bort. Sirenen ändras inte, men när ambulansen närmar sig hinner den köra en bit mellan varje våg den skickar ut. Vågorna packas tätare, fler hinner fram varje sekund, och frekvensen blir högre. När den åker bort dras vågorna ut, och frekvensen blir lägre. Fenomenet beskrevs av österrikaren Christian Doppler 1842.' },
      { type: 'p', html: 'Samma sak händer med ljus och radiovågor. Rör sig en stjärna bort från oss förskjuts dess ljus mot längre våglängder, mot det röda, och rör den sig mot oss förskjuts det mot det blå. Ju större farten är, desto större blir förskjutningen. Det gör att man kan mäta hur fort något rör sig längs synlinjen utan att se det röra sig alls, bara genom att mäta frekvensen noga.' },
      { type: 'p', html: 'Metoden används överallt: i polisens fartmätare, i väderradar som ser hur regnet blåser, i ultraljud som mäter blodets flöde och i astronomi, där den avslöjade att universum expanderar. Rymdsonder mäts på samma sätt. Ändras frekvensen i radiosignalen från en sond en aning har dess fart ändrats, till exempel för att en planet eller en asteroid drar i den med sin gravitation, och ur dragningen kan man räkna ut himlakroppens massa.' }
    ]
  },
  {
    id: 'granulart-material',
    term: 'Granulärt material',
    former: ['granulärt material', 'granulära material', 'granulära materialet', 'granulära materialen', 'granulär gas', 'granulära gasen', 'granulär temperatur', 'granulära temperaturen'],
    kort: 'Ett material som består av många små, fasta korn, till exempel sand, socker, grus eller stålkulor. Kornen är så stora att värmerörelsen inte rubbar dem, men tillsammans kan de bete sig som en vätska, en gas eller ett fast ämne.',
    relaterade: ['kinetisk-gasteori', 'kovacseffekten', 'termisk-jamvikt'],
    body: [
      { type: 'p', html: 'Häll socker ur en påse, så rinner det nästan som en vätska. Stampa på en hög med sand, så bär den dig som ett fast golv. Skaka en burk med kulor kraftigt, så far kulorna omkring och krockar som molekylerna i en gas. Sand, socker, kaffebönor, grus och små stålkulor kallas med ett gemensamt namn granulära material: material som är byggda av många fasta korn som bara påverkar varandra när de nuddar.' },
      { type: 'p', html: 'Det som skiljer kornen från molekyler är att de är för stora för att värmerörelsen ska flytta dem. Ett sandkorn på ett bord ligger still, hur varmt rummet än är. Dessutom är krockarna mellan kornen oelastiska: vid varje krock blir en del av rörelseenergin värme och ljud. En skakad burk med kulor slutar därför röra sig så snart skakningen upphör. Ska kornen fortsätta röra sig som en gas måste energi tillföras hela tiden, och då talar fysiker om en granulär gas.' },
      { type: 'p', html: 'I en granulär gas går det att definiera en sorts temperatur, den granulära temperaturen. Den är medelvärdet av kornens rörelseenergi, precis som temperaturen i en vanlig gas hänger ihop med molekylernas medelrörelseenergi. Den mäts inte med en termometer utan genom att filma kornen och räkna ut deras fart. Granulära material är viktiga i industrin, där sand, säd och pulver ska transporteras och blandas, och i naturen, där de styr allt från laviner till hur sanddyner vandrar.' }
    ]
  },
  {
    id: 'kovacseffekten',
    term: 'Kovacseffekten',
    former: ['kovacseffekten', 'kovacseffekt', 'kovacseffekter', 'anomala kovacseffekten'],
    kort: 'En minneseffekt: ett system som stoppas mitt på vägen mot jämvikt, på ett värde som borde vara slutläget, rör sig ändå bort en stund innan det kommer tillbaka. Systemet minns hur det kom dit.',
    relaterade: ['mpembaeffekten', 'granulart-material', 'hysteres', 'glasovergang'],
    body: [
      { type: 'p', html: 'Tänk dig att du ställer ned termostaten i ett rum, och när rummet har svalnat halvvägs ställer du upp den igen till exakt den temperatur rummet har just då. Rummet borde stanna där. För vanliga föremål gör det också det. Men vissa system gör inte så: de rör sig först bort från det nya slutläget, når en topp eller en dal, och kommer sedan tillbaka. De beter sig som om de minns vad som hände innan.' },
      { type: 'p', html: 'Effekten har fått sitt namn efter polymerforskaren A. J. Kovacs, som undersökte glasartade plaster. Där kan volymen ändras på det här sättet efter att temperaturen har ändrats i två steg. Förklaringen är att temperaturen inte säger allt om materialet. Det finns fler egenskaper som ändras långsammare, till exempel hur molekylerna ligger packade, och de har ännu inte hunnit ställa in sig när temperaturen nått rätt värde. När de fortsätter att ändra sig drar de temperaturen eller volymen med sig en stund.' },
      { type: 'p', html: 'Effekten har sedan setts i många andra system, till exempel i svävande nanopartiklar och i skakade lager av stålkulor. I det vanliga fallet vänder systemet och rör sig en bit tillbaka mot där det började. I den anomala Kovacseffekten fortsätter det i stället åt samma håll som förut, som om det minns vart det var på väg. Gemensamt för alla varianter är att minnet försvinner när de dolda egenskaperna har hunnit ställa in sig.' }
    ]
  },
  {
    id: 'mpembaeffekten',
    term: 'Mpembaeffekten',
    former: ['mpembaeffekten', 'mpembaeffekt', 'mpembaeffekter'],
    kort: 'Att ett varmare system under vissa förhållanden kan nå jämvikt, till exempel frysa eller svalna till omgivningens temperatur, snabbare än ett som från början är kallare.',
    relaterade: ['kovacseffekten', 'termisk-jamvikt'],
    body: [
      { type: 'p', html: 'Effekten har fått sitt namn efter Erasto Mpemba, en skolelev i Tanzania som på 1960-talet märkte att hans varma glassblandning frös fortare än kompisarnas kalla. Han publicerade sina iakttagelser tillsammans med fysikern Denis Osborne år 1969. Påståendet låter omöjligt: det varma vattnet måste ju först svalna till den temperatur som det kalla har från början, och sedan ha samma väg kvar.' },
      { type: 'p', html: 'Det resonemanget förutsätter att temperaturen säger allt om vattnet. Gör den inte det, kan det varma provet ha andra egenskaper som hjälper det på vägen, till exempel att mer vatten har dunstat bort, att det innehåller mindre löst gas eller att det strömmar annorlunda i glaset. Om varmt vatten verkligen fryser fortare än kallt är fortfarande omstritt, eftersom resultaten beror mycket på hur försöket görs.' },
      { type: 'p', html: 'Däremot har fysiker visat att fenomenet finns i andra system, där det går att räkna noggrant på det: i beräkningar på skakade granulära material, i försök med kolloider och i kvantsystem. Där kan ett tillstånd som börjar längre från jämvikt ta en genväg och komma fram först. Mpembaeffekten är släkt med Kovacseffekten, och båda visar att ett system kan bära med sig minnen av sin historia som temperaturen ensam inte avslöjar.' }
    ]
  },
  {
    id: 'brustemperatur',
    term: 'Brustemperatur',
    former: ['brustemperatur', 'brustemperaturen', 'brustemperaturer', 'brustemperaturerna'],
    kort: 'Ett sätt att ange hur mycket brus något skickar ut: den temperatur ett vanligt motstånd skulle behöva ha för att ge lika mycket brus.',
    relaterade: ['termiskt-brus', 'svartkroppsstralning', 'kosmisk-mikrovagsbakgrund'],
    body: [
      { type: 'p', html: 'Ett motstånd som är varmt ger ifrån sig ett svagt, slumpmässigt elektriskt brus, och ju varmare det är, desto mer brus blir det. Sambandet är så enkelt att det går att vända på: i stället för att ange bruset i watt kan man ange vilken temperatur ett motstånd skulle behöva ha för att ge precis lika mycket. Det talet kallas brustemperatur, och det används för allt som ger brus, inte bara för motstånd.' },
      { type: 'p', html: 'För en vanlig, passiv sak som ett motstånd, en kabel eller en stenvägg är brustemperaturen lika med den verkliga temperaturen. Så måste det vara enligt termodynamiken: annars skulle två lika varma föremål kunna skicka värme till varandra på egen hand. Saker som får ström, till exempel en förstärkare, följer inte den regeln. En förstärkare kan ha en brustemperatur på bara några tiotals kelvin, fast den själv står i ett rumsvarmt rum.' },
      { type: 'p', html: 'Måttet är praktiskt eftersom det går att lägga ihop. En radiomottagares brus, bruset från marken och bruset från himlen kan alla anges i kelvin och adderas. Radioastronomer jämför sina mottagare på det sättet, och den kosmiska bakgrundsstrålningen upptäcktes som ett brus med en brustemperatur på några få kelvin som inte gick att förklara på något annat sätt.' }
    ]
  },
  {
    id: 'ekofri-kammare',
    term: 'Ekofri kammare',
    former: ['ekofri kammare', 'ekofria kammaren', 'ekofria kammare', 'ekofria kamrar', 'ekofria kamrarna'],
    kort: 'Ett rum vars väggar tar upp ljud eller radiovågor i stället för att reflektera dem, så att inga ekon stör mätningen.',
    relaterade: ['termiskt-brus', 'interferens'],
    body: [
      { type: 'p', html: 'Ropa i ett tomt rum med kala väggar, och ljudet studsar fram och tillbaka länge. Ropa i en ekofri kammare, och ljudet försvinner direkt. Väggarna, golvet och taket är där täckta av kilar eller pyramider av ett material som tar upp vågorna i stället för att kasta tillbaka dem. Det som når en mikrofon eller en antenn i rummet kommer då bara rakt från källan.' },
      { type: 'p', html: 'Formen är det viktiga. En våg som träffar en pyramid studsar oftast in mot nästa pyramid i stället för ut i rummet, och för varje studs tas mer av energin upp. Spetsarna gör också att övergången från luft till material blir gradvis, så att vågen inte reflekteras mot en skarp yta. För ljud används skumplast eller mineralull, och för radiovågor skumplast som blandats med kol så att den leder ström lite grand och omvandlar vågens energi till värme.' },
      { type: 'p', html: 'Kammare för radiovågor har ofta också plåt i väggarna, som håller ute signalerna från mobiltelefoner, radiostationer och trådlösa nätverk. I sådana rum provas antenner, mobiltelefoner och satelliter, och där görs mätningar av så svaga signaler att minsta störning utifrån skulle dränka dem.' }
    ]
  },
  {
    id: 'felrattande-kod',
    term: 'Felrättande kod',
    former: ['felrättande kod', 'felrättande koden', 'felrättande koder', 'felrättande koderna', 'polär kod', 'polära koden', 'polära koder', 'polära koderna'],
    kort: 'Ett sätt att lägga till extra bitar i ett meddelande, så att mottagaren kan hitta och rätta de bitar som blivit fel på vägen.',
    relaterade: ['termiskt-brus'],
    body: [
      { type: 'p', html: 'Den enklaste felrättande koden är att säga allt tre gånger. Skickar man 111 i stället för 1 och mottagaren får 101, är det troligast att det var en etta som skickades och att en av bitarna blev fel. Metoden fungerar, men den är slösaktig: meddelandet blir tre gånger så långt. Riktiga koder är mycket smartare. De lägger till ett fåtal extra bitar som är uträknade ur alla de andra, ungefär som en kontrollsiffra i ett personnummer, och kan ändå rätta många fel.' },
      { type: 'p', html: 'År 1948 visade matematikern Claude Shannon att varje kanal, till exempel en brusig radiolänk, har ett tak för hur mycket information som går att föra över per sekund. Under taket går det i princip att få felen hur små som helst, om koden är tillräckligt bra. Över taket går det inte, hur man än bär sig åt. Det tog ungefär sextio år innan någon hittade koder som når taket och samtidigt är enkla nog att använda i praktiken.' },
      { type: 'p', html: 'Ett exempel är polära koder, som uppfanns av Erdal Arıkan och publicerades 2009. De används i mobilnätet 5G. Felrättande koder finns också i QR-koder, som kan läsas fast en del av dem är smutsiga, i CD-skivor som går att spela fast de är repiga, och i rymdsonder som skickar data över miljarder kilometer.' }
    ]
  },
  {
    id: 'materialutmattning',
    term: 'Materialutmattning',
    former: ['materialutmattning', 'materialutmattningen', 'utmattning', 'utmattningen', 'utmattningsskada', 'utmattningsskador', 'utmattningsskadorna'],
    kort: 'När ett material försvagas och till slut spricker av krafter som växlar om och om igen, fast varje enskild kraft är för liten för att knäcka det.',
    relaterade: ['turbulens'],
    body: [
      { type: 'p', html: 'Ta ett gem och böj det fram och tillbaka. Första böjningen klarar det utan problem, men efter tio eller tjugo gånger går det av. Ingen av böjningarna var tillräckligt kraftig för att knäcka tråden på en gång. Det är de upprepade böjningarna tillsammans som gör det. Det fenomenet kallas materialutmattning, eller bara utmattning.' },
      { type: 'p', html: 'Förklaringen finns i materialets inre. Varje gång materialet belastas och avlastas uppstår små förskjutningar mellan atomlagren, oftast vid en liten defekt eller en repa i ytan. Där bildas en mikroskopisk spricka som växer en aning för varje belastning. Till slut är sprickan så stor att den kvarvarande delen inte orkar bära lasten, och föremålet brister plötsligt. Det som avgör livslängden är framför allt hur stora svängningarna i kraften är och hur många gånger de upprepas, inte hur stor kraften är i genomsnitt.' },
      { type: 'p', html: 'Utmattning är en av de vanligaste orsakerna till att maskiner och konstruktioner går sönder. Flygplansvingar, broar, cykelramar, vindkraftverk och turbiner under vattnet utsätts alla för krafter som växlar miljontals gånger under sin livstid. Ingenjörer räknar därför ut hur många belastningar en del tål och bygger den så att den håller med god marginal. Ett annat sätt är att minska själva svängningarna i kraften, så att varje belastning sliter mindre.' }
    ]
  },
  {
    id: 'bladvinkelreglering',
    term: 'Bladvinkelreglering',
    former: ['bladvinkelreglering', 'bladvinkelregleringen', 'bladvinkelregleringar'],
    kort: 'Ett system av motorer och givare som vrider bladen på en turbin eller ett vindkraftverk kring deras egen längdaxel, så att de tar emot lagom mycket kraft från vinden eller vattnet.',
    relaterade: ['materialutmattning'],
    body: [
      { type: 'p', html: 'Håll ut handen genom fönstret i en bil som kör. Håller du handflatan platt, parallellt med vägen, känns luftens kraft ganska svag. Vrider du handen så att handflatan vänds mot fartvinden blir kraften mycket större. Vinkeln mellan handen och luftströmmen avgör alltså hur stor kraft du får. Bladen på ett vindkraftverk eller en tidvattenturbin fungerar på samma sätt.' },
      { type: 'p', html: 'När det blåser svagt vill man att bladen ska ta tillvara så mycket som möjligt av vindens energi. När det blåser hårt blir krafterna däremot farligt stora, och generatorn klarar inte hur mycket effekt som helst. Därför har de flesta stora vindkraftverk och de största tidvattenturbinerna bladvinkelreglering. Givare mäter vindens eller strömmens fart, och motorer i navet vrider varje blad en bit, så att det vänds ur strömmen och tar emot mindre kraft. I en storm kan bladen vridas så att de nästan inte tar emot någon kraft alls, och rotorn står stilla.' },
      { type: 'p', html: 'Systemet fungerar bra men har nackdelar. Det består av många rörliga delar, och för en turbin på havets botten är det svårt och dyrt att laga när något går sönder. Motorerna hinner inte heller med de allra snabbaste kastningarna i vinden eller vattnet. Därför försöker forskare hitta blad som anpassar sig av sig själva, till exempel blad som böjer sig när kraften blir stor.' }
    ]
  },
  {
    id: 'magiskt-tal',
    term: 'Magiskt tal',
    former: ['magiskt tal', 'magiska tal', 'magiska talen', 'magiska talet', 'dubbelmagisk', 'dubbelmagiska', 'dubbelmagiskt'],
    kort: 'Ett antal protoner eller neutroner som gör en atomkärna ovanligt stabil: 2, 8, 20, 28, 50 eller 82, och för neutroner även 126. En kärna där både protonerna och neutronerna har ett magiskt tal kallas dubbelmagisk.',
    relaterade: ['isotop', 'radioaktivt-sonderfall', 'stark-vaxelverkan'],
    body: [
      { type: 'p', html: 'Ädelgaserna helium, neon och argon reagerar nästan inte alls med andra ämnen. Skälet är att deras elektroner fyller elektronskalen precis, så att atomen varken vill lämna ifrån sig eller ta emot någon elektron. Protonerna och neutronerna i en atomkärna ordnar sig på ett liknande sätt i skal. När ett skal är fyllt blir kärnan extra stabil, och de antal som fyller skalen kallas magiska tal: 2, 8, 20, 28, 50 och 82 för både protoner och neutroner, och 126 för neutroner.' },
      { type: 'p', html: 'Det syns tydligt i naturen. Kärnor med ett magiskt antal protoner eller neutroner är svårare att bryta sönder och har ofta fler stabila isotoper än sina grannar. Tenn har 50 protoner och har tio stabila isotoper, fler än något annat grundämne. Är både antalet protoner och antalet neutroner magiskt kallas kärnan dubbelmagisk. Exempel är helium-4 med 2 och 2, syre-16 med 8 och 8 och bly-208 med 82 protoner och 126 neutroner.' },
      { type: 'p', html: 'De magiska talen hjälper fysikerna att förutsäga vilka kärnor som kan finnas och hur de sönderfaller. Kärnor nära en dubbelmagisk kärna, till exempel tenn-100 och tenn-132, som båda är mycket instabila, är därför populära att undersöka. Forskarna letar också efter en ”stabilitetens ö” bland de allra tyngsta grundämnena, där nästa magiska tal kan göra konstgjorda kärnor mer långlivade än sina grannar.' }
    ]
  },
  {
    id: 'virtuellt-tillstand',
    term: 'Virtuellt tillstånd',
    former: ['virtuellt tillstånd', 'virtuella tillstånd', 'virtuella tillstånden', 'virtuellt mellantillstånd', 'virtuella mellantillstånd'],
    kort: 'Ett mellansteg i en kvantmekanisk beräkning, som systemet aldrig faktiskt befinner sig i och som inte går att mäta. Det behövs för att räkna ut processer där flera saker händer i en enda övergång.',
    relaterade: ['vakuumfluktuation', 'tunneleffekt'],
    body: [
      { type: 'p', html: 'Ibland kan en atom eller en atomkärna inte nå ett visst slutläge i ett enda enkelt steg. Det krävs två saker samtidigt, till exempel att två fotoner tas upp på en gång, eller att två olika partiklar skickas ut. I kvantmekaniken räknar man ut hur sannolik en sådan händelse är genom att låta den gå via ett mellansteg. Mellansteget kallas ett virtuellt tillstånd.' },
      { type: 'p', html: 'Det virtuella tillståndet är inte ett riktigt läge som systemet stannar i, ens för en kort stund. Det går inte att mäta, och det behöver inte ens ha rätt energi. Man kan jämföra med att gå från ena sidan av en bäck till den andra med ett enda långt kliv: i tanken passerar foten en punkt mitt över vattnet, men den sätts aldrig ner där. Den som tittar ser bara att man stod på ena sidan och sedan på den andra.' },
      { type: 'p', html: 'Virtuella tillstånd finns i många delar av fysiken. De förklarar hur en atom kan ta upp två fotoner som var för sig har för lite energi, och de används för att beskriva sönderfall där två partiklar lämnar en atomkärna i samma händelse. Ju längre det virtuella tillståndet ligger från den energi som faktiskt finns, desto ovanligare blir händelsen.' }
    ]
  },
  {
    id: 'precession',
    term: 'Precession',
    former: ['precession', 'precessionen', 'precessionsrörelse', 'precessionsrörelsen', 'precesserar'],
    kort: 'En långsam vridning av axeln hos något som snurrar, så att axeln ritar en kon i stället för att peka stilla åt samma håll. En snurra som lutar på bordet visar det tydligt.',
    relaterade: ['gyroskop', 'troghetsmoment'],
    body: [
      { type: 'p', html: 'Sätt en snurra i gång och låt den luta lite. Den faller inte omkull, som den skulle ha gjort om den stått still. I stället vandrar dess axel långsamt runt i en cirkel medan snurran själv roterar mycket fortare. Den långsamma vandringen kallas precession.' },
      { type: 'p', html: 'Förklaringen är att en snurrande kropp har ett rörelsemängdsmoment som pekar längs axeln. Tyngdkraften försöker vrida snurran omkull, men en vridning av ett snurrande föremål ändrar inte axelns lutning. Den knuffar i stället axeln åt sidan, vinkelrätt mot både axeln och kraften. Knuff efter knuff får axeln att gå runt. Ju fortare snurran roterar, desto större är rörelsemängdsmomentet och desto långsammare blir precessionen.' },
      { type: 'p', html: 'Samma sak händer i stor skala. Jordaxeln precesserar eftersom solen och månen drar i jordens utbuktning vid ekvatorn, och ett varv tar omkring 26&nbsp;000&nbsp;år. Därför är Polstjärnan inte alltid polstjärna. I magnetiska system kan magnetfält ge samma sorts vridning, och precession hos atomkärnor i ett magnetfält är grunden för magnetkameran.' }
    ]
  },
  {
    id: 'principalkomponentanalys',
    term: 'Principalkomponentanalys',
    former: ['principalkomponentanalys', 'principalkomponentanalysen', 'principalkomponentanalyser', 'principalkomponentanalyserna', 'principalkomponent', 'principalkomponenten', 'principalkomponenter', 'principalkomponenterna'],
    kort: 'En statistisk metod som letar fram de få mönster som förklarar det mesta av variationen i en stor mängd mätdata. Den hittar bara samband där storheterna ändras i proportion till varandra.',
    relaterade: ['funktionell-natverksanalys'],
    body: [
      { type: 'p', html: 'Tänk dig att du mäter längd, armspann, skostorlek och vikt hos hundra personer. De fyra måtten hänger ihop: den som är lång har oftast också långa armar och stora fötter. I stället för fyra separata tal kan man därför beskriva varje person ganska bra med ett enda mått på hur stor hon är i allmänhet, plus några små avvikelser. Principalkomponentanalys gör just det, automatiskt och för hur många mätserier som helst.' },
      { type: 'p', html: 'Metoden letar först upp den kombination av mätvärden som varierar mest mellan mätningarna. Det är den första principalkomponenten. Sedan letar den upp den kombination som förklarar mest av det som är kvar, och så vidare. Ofta räcker två eller tre komponenter för att beskriva det mesta av vad som händer, och då har man fått en överskådlig bild av ett stort och rörigt datamaterial. Metoden används överallt, från rörelseanalys av hur människor går och springer till ansiktsigenkänning och klimatdata.' },
      { type: 'p', html: 'Begränsningen är att metoden bara ser linjära samband, där ett mätvärde ökar eller minskar i takt med ett annat. Hänger två storheter ihop på ett krångligare sätt, till exempel om de svänger i olika takt eller bara påverkar varandra korta stunder, kan metoden få det att se ut som om de inte har något med varandra att göra. Då behövs olinjära metoder.' }
    ]
  },
  {
    id: 'funktionell-natverksanalys',
    term: 'Funktionell nätverksanalys',
    former: ['funktionell nätverksanalys', 'funktionella nätverksanalysen', 'funktionellt nätverk', 'funktionella nätverk'],
    kort: 'En metod som gör om mätserier till nätverk för att avslöja hur olika delar av ett system påverkar varandra, och åt vilket håll påverkan går. Den klarar samband som inte är proportionella.',
    relaterade: ['principalkomponentanalys'],
    body: [
      { type: 'p', html: 'En gunga, ett hjärta eller en rockring återkommer hela tiden till ungefär samma lägen. Den egenskapen kan man använda. Ta en mätserie, till exempel hur snabbt ett lårben vrider sig, och låt varje mätögonblick bli en punkt. Dra sedan ett streck mellan två punkter om rörelsen var nästan likadan vid de två tillfällena. Resultatet blir ett nätverk, ungefär som en karta över vänskaper där de som liknar varandra är sammankopplade.' },
      { type: 'p', html: 'Har man två mätserier, till exempel ett ben och en ring det driver, kan man också dra streck mellan ögonblick i den ena och ögonblick i den andra. Genom att räkna hur ofta strecken bildar små trianglar åt det ena eller det andra hållet går det att se om benet påverkar ringen mer än ringen påverkar benet. Metoden ser alltså inte bara att två saker hänger ihop, utan också vem som styr vem.' },
      { type: 'p', html: 'Styrkan är att metoden inte förutsätter att sambanden är linjära. Därför fungerar den för system med stötar, kontakter och svängningar i olika takt, där enklare statistik ofta missar kopplingarna. Den har använts för att studera hur svängande system synkroniseras, och kan användas för att analysera hur människor rör sig, till exempel vid rehabilitering.' }
    ]
  },
  {
    id: 'gyroskop',
    term: 'Gyroskop',
    former: ['gyroskop', 'gyroskopet', 'gyroskopen', 'gyrosensor', 'gyrosensorn', 'gyrosensorer'],
    kort: 'Ett instrument som mäter hur snabbt något vrider sig, eller som håller en fast riktning i rummet. Små gyroskop av kisel finns i nästan alla mobiltelefoner.',
    relaterade: ['magnetometer', 'troghetsmoment'],
    body: [
      { type: 'p', html: 'Det klassiska gyroskopet är ett tungt hjul som snurrar fort i en upphängning där det kan vrida sig fritt. Så länge hjulet snurrar pekar dess axel envist åt samma håll, hur man än vrider och vänder på upphängningen. Det beror på att ett snurrande föremål har ett rörelsemängdsmoment, och det ändras inte om inget vrider på hjulet.' },
      { type: 'p', html: 'De gyroskop som finns i mobiltelefoner, spelkontroller och rörelsesensorer ser helt annorlunda ut. De är några tiondels millimeter stora strukturer av kisel som svänger fram och tillbaka. När hela kretsen vrids får den svängande delen en liten sidoknuff, och den knuffen går att mäta elektriskt. Ut kommer vinkelhastigheten, alltså hur många grader eller radianer per sekund sensorn vrider sig, kring tre axlar på en gång.' },
      { type: 'p', html: 'Ofta sitter gyroskopet tillsammans med en accelerometer, som mäter acceleration, och en magnetometer, som känner av jordens magnetfält. Tillsammans kan de räkna ut hur sensorn är vänd och hur den rör sig. Det används i allt från flygplan och drönare till stegräknare och forskning om hur människor rör sig.' }
    ]
  },
  {
    id: 'poissons-tal',
    term: 'Poissons tal',
    former: ['poissons tal', 'poissontal', 'poissontalet'],
    kort: 'Ett tal som anger hur mycket ett material blir tjockare när det trycks ihop, eller smalare när det dras ut. För de flesta fasta material ligger det mellan 0 och 0,5.',
    relaterade: ['mekanisk-spanning', 'hallfasthet'],
    body: [
      { type: 'p', html: 'Tryck ihop ett suddgummi mellan fingrarna, så blir det inte bara kortare. Det buktar också ut åt sidorna. Drar man i ett gummiband händer det omvända: det blir längre och samtidigt smalare. Nästan alla material gör så, även stål och sten, men hos hårda material är ändringen så liten att den bara går att mäta med känsliga instrument.' },
      { type: 'p', html: 'Poissons tal, uppkallat efter den franske matematikern Siméon Denis Poisson, anger hur stor ändringen i sidled är jämfört med ändringen på längden. Krymper en stav med en tusendel på längden och blir tre tiotusendelar tjockare är Poissons tal 0,3. Talet har ingen enhet. Hos sten, glas och keramik ligger det ofta mellan 0,1 och 0,3, hos metaller kring 0,3 och hos gummi nära 0,5. Värdet 0,5 betyder att volymen inte ändras alls när materialet trycks ihop.' },
      { type: 'p', html: 'Talet har stor betydelse för hur en kropp går sönder. Sitter ändarna fast, till exempel mot plattorna i en tryckpress, kan materialet inte bli tjockare där, och då uppstår spänningar inne i kroppen som inte skulle finnas annars. Det finns också konstgjorda material med negativt Poissons tal. De blir tjockare när man drar i dem och används bland annat i stötdämpande skydd.' }
    ]
  },
  {
    id: 'mekanisk-spanning',
    term: 'Mekanisk spänning',
    former: ['mekanisk spänning', 'mekaniska spänningen', 'mekaniska spänningar', 'mekaniska spänningarna', 'dragspänning', 'dragspänningen', 'dragspänningar', 'dragspänningarna', 'tryckspänning', 'tryckspänningen', 'tryckspänningar', 'tryckspänningarna'],
    kort: 'Kraften per area inne i ett material som belastas. Den kan dra isär materialet (dragspänning) eller trycka ihop det (tryckspänning), och den mäts i pascal precis som tryck.',
    relaterade: ['hallfasthet', 'poissons-tal'],
    body: [
      { type: 'p', html: 'Häng en tung väska i ett rep, så dras varje bit av repet isär av biten under. Kraften fördelar sig över repets tvärsnitt, och kraften per area kallas mekanisk spänning. Ordet har inget med elektrisk spänning att göra, trots att det heter likadant. Enheten är pascal, alltså newton per kvadratmeter, samma som för tryck.' },
      { type: 'p', html: 'Spänningen har en riktning. När materialet dras isär kallas den dragspänning, och när det trycks ihop kallas den tryckspänning. Inne i en belastad kropp kan båda finnas samtidigt i olika riktningar och på olika ställen. En balk som böjs nedåt trycks ihop i överkanten och dras isär i underkanten, och ett föremål som trycks ihop uppifrån kan få dragspänningar i sidled.' },
      { type: 'p', html: 'Ingenjörer räknar på spänningar för att veta om en konstruktion håller. Ett material går sönder när spänningen någonstans i det blir större än vad materialet tål. Eftersom spänningen ofta är störst i hörn, hål och sprickor, räcker det inte att räkna på genomsnittet: det är de värsta punkterna som avgör.' }
    ]
  },
  {
    id: 'hallfasthet',
    term: 'Hållfasthet',
    former: ['hållfasthet', 'hållfastheten', 'draghållfasthet', 'draghållfastheten', 'tryckhållfasthet', 'tryckhållfastheten'],
    kort: 'Den största mekaniska spänning ett material tål innan det går sönder. Draghållfastheten gäller när materialet dras isär, tryckhållfastheten när det trycks ihop.',
    relaterade: ['mekanisk-spanning', 'brottmekanik'],
    body: [
      { type: 'p', html: 'Ett material kan vara starkt på ett sätt och svagt på ett annat. Betong tål enormt tryck och används därför i husgrunder och brofundament, men den spricker lätt om den dras isär. Ett rep är tvärtom: det tål stor dragning men går inte alls att trycka med. Därför skiljer man på draghållfasthet och tryckhållfasthet. Båda mäts i pascal, oftast i megapascal.' },
      { type: 'p', html: 'Spröda material som sten, glas, keramik och betong har mycket högre tryckhållfasthet än draghållfasthet, ofta tio gånger högre eller mer. Det beror på att mikroskopiska sprickor öppnas och växer när materialet dras isär, medan de pressas ihop när det trycks. Hållfastheten mäts genom att en provkropp belastas i en press tills den går sönder, och det uppmätta värdet kan bero både på provkroppens form och på hur den hålls fast.' },
      { type: 'p', html: 'Kunskapen används överallt i byggandet. Betong armeras med stålstänger i de delar som dras isär, eftersom stålet har hög draghållfasthet. Och valv och bågar, från romerska akvedukter till moderna broar, är formade så att stenen nästan bara trycks ihop, eftersom den tål det betydligt bättre.' }
    ]
  },
  {
    id: 'finita-elementmetoden',
    term: 'Finita elementmetoden',
    former: ['finita elementmetoden', 'finita elementmetod'],
    kort: 'En beräkningsmetod där ett föremål delas upp i ett stort antal små bitar, element, vars påverkan på varandra räknas ut i en dator. Den används för att räkna ut spänningar, värmeflöden och svängningar i allt från broar till bilar.',
    relaterade: ['mekanisk-spanning'],
    body: [
      { type: 'p', html: 'Att räkna ut exakt hur krafterna fördelar sig inne i en bro, en flygplansvinge eller ett knäimplantat går nästan aldrig med en enkel formel. Formen är för krånglig. Finita elementmetoden löser det genom att dela upp föremålet i tusentals eller miljontals små bitar, ofta trianglar eller små pyramider, som vart och ett är så enkelt att det går att beskriva med några få ekvationer.' },
      { type: 'p', html: 'Varje bit hänger ihop med sina grannar i hörnen. Datorn ställer upp villkoret att krafterna i varje hörn ska ta ut varandra och att bitarna inte får glida isär, och löser sedan alla ekvationer på en gång. Resultatet blir en karta över till exempel spänningen eller temperaturen i hela föremålet, ofta visad i färger. Ju mindre bitarna är, desto noggrannare blir svaret, men desto längre tid tar beräkningen.' },
      { type: 'p', html: 'Metoden utvecklades på 1950- och 1960-talen, bland annat för flygindustrin, och är i dag ett standardverktyg för ingenjörer och forskare. Den används för att hitta svaga punkter innan något byggs, men en beräkning blir aldrig bättre än de antaganden den bygger på, så resultaten jämförs med försök när det går.' }
    ]
  },
  {
    id: 'tokamak',
    term: 'Tokamak',
    former: ['tokamak', 'tokamaken', 'tokamaker', 'tokamakerna', 'tokamakreaktor', 'tokamakreaktorn', 'tokamakreaktorer'],
    kort: 'En ringformad fusionsreaktor där ett plasma på många miljoner grader hålls svävande av magnetfält, så att det aldrig rör vid väggarna.',
    relaterade: ['plasma', 'karnfusion', 'landaudampning'],
    body: [
      { type: 'p', html: 'För att atomkärnor av väte ska smälta samman och frigöra energi måste vätet vara så varmt att elektronerna slitits loss och gasen blivit ett plasma, och det behöver vara hundra miljoner grader eller mer. Inget material tål att röra vid något så hett. Plasmat består däremot av laddade partiklar, och laddade partiklar kan styras av magnetfält: de skruvar sig runt fältlinjerna i stället för att flyga rakt ut. En tokamak utnyttjar det. Plasmat hålls i en ring, formad som en munk, och starka spolar runt ringen ger ett magnetfält som går varvet runt.' },
      { type: 'p', html: 'Ett fält som bara går runt ringen räcker ändå inte, för då driver plasmat utåt mot väggen. Därför låter man också en kraftig elektrisk ström, ofta en miljon ampere eller mer, gå runt i själva plasmat. Strömmen skapar ett eget magnetfält, och tillsammans blir fältlinjerna vridna som gängorna på en skruv. De vridna fältlinjerna håller plasmat på plats. Strömmen drivs oftast av induktion: en spole mitt i ringen fungerar som primärlindning i en transformator och plasmaringen som sekundärlindning. Eftersom strömmen i spolen inte kan ändras hur länge som helst kan en sådan tokamak bara köras i pulser, och därför letar forskarna efter andra sätt att driva strömmen, till exempel med radiovågor.' },
      { type: 'p', html: 'Namnet är en rysk förkortning av ungefär ”toroidformad kammare med magnetspolar”, och konstruktionen utvecklades i Sovjetunionen på 1950- och 60-talen. I dag finns tokamaker i bland annat USA, Europa, Kina, Japan och Sydkorea, och den största hittills, ITER, byggs i Frankrike. Ett annat sätt att hålla plasmat i en ring är stellaratorn, där fältlinjerna i stället vrids av krångligt formade spolar och ingen ström i plasmat behövs.' }
    ]
  },
  {
    id: 'h-lage',
    term: 'H-läge',
    former: ['h-läge', 'h-läget'],
    kort: 'Ett tillstånd i ett fusionsplasma där virvlarna i ytterkanten plötsligt dämpas, så att plasmat håller kvar värmen ungefär dubbelt så länge som i det vanliga L-läget.',
    relaterade: ['tokamak', 'plasma', 'turbulens', 'karnfusion'],
    body: [
      { type: 'p', html: 'Tänk dig en kastrull med varmt vatten där du hela tiden rör om. Omrörningen för snabbt värme ut mot kastrullens kanter, och vattnet svalnar fortare än om det stod stilla. Ett fusionsplasma i en tokamak har samma problem: det är fullt av virvlar, och virvlarna för värme från det heta inre ut mot kanten. Det vanliga tillståndet kallas <em>L-läge</em>, efter engelskans <em>low confinement</em>, dålig inneslutning.' },
      { type: 'p', html: 'År 1982 upptäckte forskare vid tokamaken ASDEX i Tyskland att något hände när de värmde plasmat tillräckligt mycket. Plasmat höll plötsligt energin ungefär dubbelt så länge. Senare mätningar visade att virvlarna i ytterkanten dämpas nästan på en gång och att trycket nära kanten stiger brant. Det nya tillståndet fick namnet <em>H-läge</em>, efter <em>high confinement</em>, god inneslutning. Förklaringen är att det uppstår ett flöde i kanten där skikt som ligger bredvid varandra rör sig olika fort. Skillnaden i fart drar isär virvlarna innan de hinner bli stora, ungefär som när en vindby river sönder en rökring.' },
      { type: 'p', html: 'H-läget anses nödvändigt för att en fusionsreaktor ska kunna ge mer energi än den förbrukar, och de stora anläggningar som byggs i dag är konstruerade för att köras i det. Den effekt som krävs för att nå dit beror bland annat på plasmats täthet, magnetfältets styrka och reaktorns storlek, och även på åt vilket håll magnetfältet går runt ringen. Att förutsäga den gränsen har länge varit ett av fusionsforskningens svåra problem.' }
    ]
  },
  {
    id: 'landaudampning',
    term: 'Landaudämpning',
    former: ['landaudämpning', 'landaudämpningen'],
    kort: 'När en våg i ett plasma lämnar över energi till de laddade partiklar som rör sig ungefär lika fort som vågen, ungefär som när en surfare får fart av en havsvåg.',
    relaterade: ['plasma', 'tokamak'],
    body: [
      { type: 'p', html: 'En surfare som ligger stilla i vattnet får inte mycket hjälp av en våg som sveper förbi. Den som paddlar ungefär lika fort som vågen kan däremot åka med den länge och få fart. Något liknande händer i ett plasma, en gas av fria elektroner och joner. En elektrisk våg som rör sig genom plasmat knuffar på de partiklar den passerar, men bara de partiklar som rör sig nästan lika fort som vågen hinner påverkas ordentligt. De hamnar i takt med vågen och kan ta upp energi från den.' },
      { type: 'p', html: 'I ett plasma finns både partiklar som är lite långsammare än vågen och sådana som är lite snabbare. De långsamma får fart av vågen och tar energi, de snabba bromsas och ger energi. Eftersom det oftast finns fler långsamma än snabba partiklar blir nettoeffekten att vågen förlorar energi och dämpas, utan att partiklarna krockar med varandra. Det var den sovjetiske fysikern Lev Landau som visade det matematiskt 1946, och resultatet var länge omstritt eftersom ingen friktion verkade behövas.' },
      { type: 'p', html: 'Landaudämpning används i fusionsforskningen för att värma plasmat och för att driva elektrisk ström i det. Skickar man in radiovågor som huvudsakligen färdas åt ett håll runt en ringformad reaktor får elektronerna en knuff åt samma håll, och då uppstår en ström. Samma fenomen dämpar också vågor i rymdens plasma, till exempel i solvinden.' }
    ]
  },
  {
    id: 'metalins',
    term: 'Metalins',
    former: ['metalins', 'metalinsen', 'metalinser', 'metalinserna'],
    kort: 'En helt platt lins som böjer ljus med ett tätt mönster av små pelare i stället för med en krökt glasyta. Pelarna är smalare än ljusets våglängd, står tätare än en våglängd och fördröjer ljusvågen olika mycket på olika ställen.',
    relaterade: ['polarisation', 'diffraktion', 'brytningsindex'],
    body: [
      { type: 'p', html: 'En vanlig lins i ett par glasögon är tjockare i mitten än i kanten (eller tvärtom). Ljuset går långsammare i glas än i luft, så den del av ljusvågen som passerar den tjocka mitten blir fördröjd mer än den del som går genom kanten. Vågfronten böjs, och ljuset samlas i en brännpunkt. Det är alltså fördröjningen som gör jobbet, inte själva glaset.' },
      { type: 'p', html: 'En metalins ger samma fördröjning på ett helt annat sätt. Ytan är täckt av miljontals små pelare, ofta av kisel, kiselnitrid eller titandioxid, som är högst omkring en tusendels millimeter höga och står tätare än ljusets våglängd. Varje pelare fördröjer ljuset som passerar den olika mycket beroende på hur tjock den är och hur den är vriden. Genom att placera rätt pelare på rätt ställe kan konstruktören forma vågen precis som en krökt lins gör, fast linsen är platt som ett frimärke. Ett sådant mönster kallas en metayta, och ”meta” syftar på att egenskaperna kommer från strukturen och inte från materialet i sig.' },
      { type: 'p', html: 'Det fina med metalinser är att de kan göra saker som en vanlig lins inte kan. Pelarna kan till exempel reagera olika på olika polarisation, så att en och samma lins har två brännpunkter, eller på olika färger. De kan också tillverkas med samma teknik som datorchip, vilket gör dem lovande för tunna kameror i mobiltelefoner och i små medicinska instrument. Nackdelen är att de ofta bara fungerar riktigt bra för en viss våglängd.' }
    ]
  },
  {
    id: 'fotoakustisk-avbildning',
    term: 'Fotoakustisk avbildning',
    former: ['fotoakustisk avbildning', 'fotoakustiska avbildningen', 'fotoakustisk', 'fotoakustiskt', 'fotoakustiska', 'fotoakustiskt mikroskop', 'fotoakustisk mikroskopi', 'fotoakustik', 'fotoakustiken'],
    kort: 'En metod att ta bilder inne i kroppen där man skickar in ljus och lyssnar efter ljud. Där ljuset absorberas värms vävnaden lite och sänder ut en svag ultraljudsvåg.',
    relaterade: ['laser', 'metalins'],
    body: [
      { type: 'p', html: 'Tänk dig en svart sten som ligger i solen och blir varm. Ett mörkt föremål absorberar ljus, och energin blir till värme. Om ljuset kommer i en mycket kort blixt blir uppvärmningen plötslig: föremålet utvidgas på en bråkdel av en mikrosekund, och den snabba rörelsen skickar ut en tryckvåg, alltså ljud. Fenomenet upptäcktes redan på 1880-talet av Alexander Graham Bell, telefonens uppfinnare.' },
      { type: 'p', html: 'I fotoakustisk avbildning används det för att se in i levande vävnad. En laser skickar korta pulser mot huden eller ögat, ofta med en färg som blodets hemoglobin absorberar bra. Varje blodkärl som träffas blir då en liten ljudkälla. Ultraljudsmottagare på ytan fångar upp ljudet, och eftersom ljudet tar längre tid på sig ju djupare det startade kan en dator räkna ut var ljudkällorna satt. Resultatet blir en tredimensionell karta över blodkärlen, utan att något kontrastmedel behöver sprutas in.' },
      { type: 'p', html: 'Styrkan är kombinationen. Ljus sprids kraftigt i vävnad och ger därför suddiga bilder redan omkring en millimeter in, medan ultraljud sprids mycket mindre. Fotoakustiken använder ljuset bara för att välja ut vad som ska synas, och låter ljudet bära informationen ut. Tekniken prövas bland annat för att hitta tumörer, följa hur sår läker och undersöka blodkärl i ögat.' }
    ]
  },
  {
    id: 'flytande-kristall',
    term: 'Flytande kristall',
    former: ['flytande kristall', 'flytande kristallen', 'flytande kristaller', 'flytande kristallerna'],
    kort: 'Ett ämne som flyter som en vätska men vars avlånga molekyler ändå pekar åt ungefär samma håll, som i en kristall. Molekylerna går att vrida med en elektrisk spänning, och det används i bildskärmar.',
    relaterade: ['polarisation', 'dubbelbrytning'],
    body: [
      { type: 'p', html: 'I en vanlig vätska, som vatten, ligger molekylerna huller om buller och pekar åt alla håll. I en kristall, som salt, sitter de i ordnade rader. En flytande kristall är ett mellanting. Molekylerna är avlånga, ungefär som tändstickor, och de kan glida förbi varandra så att ämnet flyter. Men de ställer sig ändå ungefär parallellt, som tändstickorna i en ask som någon har skakat lite.' },
      { type: 'p', html: 'Eftersom molekylerna är avlånga går ljus igenom dem olika snabbt beroende på hur ljusets fält svänger i förhållande till molekylerna. Ämnet är dubbelbrytande. Det gör att en flytande kristall kan ändra ljusets polarisation, till exempel vrida svängningsriktningen eller göra om rakt svängande ljus till ljus som vrider sig som en korkskruv. Molekylerna har dessutom en elektrisk laddningsfördelning som gör att de vrider sig när man lägger en spänning över dem, och då ändras effekten på ljuset.' },
      { type: 'p', html: 'Det är precis så en LCD-skärm fungerar. Varje bildpunkt är en liten cell med flytande kristall mellan två polarisationsfilter, och spänningen över cellen bestämmer hur mycket ljus som släpps igenom. Samma princip används i forskning för att styra ljus elektriskt, utan några rörliga delar.' }
    ]
  },
  {
    id: 'aktiv-materia',
    term: 'Aktiv materia',
    former: ['aktiv materia', 'aktiva materian'],
    kort: 'Samlingar av delar som var för sig omvandlar energi till egen rörelse, som fåglar i en flock, bakterier i en svärm eller små självgående robotar.',
    relaterade: ['kantstrom', 'sparrhakeseffekt', 'kiralitet'],
    body: [
      { type: 'p', html: 'En sten som rullar nedför en backe rör sig för att något utifrån drar i den, i det här fallet tyngdkraften. En fågel i en flock rör sig av en annan anledning: den har ett eget energiförråd i musklerna och bestämmer själv riktningen. När många sådana självgående delar samlas på samma ställe talar fysikerna om aktiv materia. Exemplen finns överallt: fiskstim, fågelflockar, bakterier som simmar i en droppe, fotgängare i en tunnelbanegång och små leksaksrobotar som skakar sig fram över ett bord.' },
      { type: 'p', html: 'Det som gör aktiv materia speciell är att den aldrig är i jämvikt. I en vanlig gas får molekylerna sin rörelse från värmen runt omkring, och när allt har samma temperatur jämnar rörelserna ut sig. I aktiv materia tillförs energi hela tiden, inne i varje del, och då kan saker hända som är omöjliga i en gas: delarna kan klumpa ihop sig av sig själva, börja röra sig åt samma håll som en flock, eller strömma runt längs kanten på en behållare.' },
      { type: 'p', html: 'Forskarna vill förstå vilka regler som styr sådana kollektiva rörelser, och om man kan konstruera material som formar om sig eller förflyttar sig utan yttre styrning. Eftersom levande system är svåra att kontrollera i detalj använder man ofta enkla modeller, till exempel vibrerande borstrobotar, där man kan mäta allt som påverkar rörelsen.' }
    ]
  },
  {
    id: 'kantstrom',
    term: 'Kantström',
    former: ['kantström', 'kantströmmen', 'kantströmmar', 'kantströmmarna'],
    kort: 'En ström av partiklar som kretsar runt längs kanten på ett område, medan det är lugnare inne i mitten.',
    relaterade: ['aktiv-materia', 'kiralitet'],
    body: [
      { type: 'p', html: 'Tänk dig en skolgård full av elever som alla har fått rådet att hela tiden svänga lite åt vänster när de går. Mitt på gården blir det bara ett myller av små cirklar som krockar med varandra. Men vid staketet kan ingen svänga ut, och där samlas eleverna i en lång rad som går runt, runt längs kanten. En sådan ström längs gränsen kallas kantström.' },
      { type: 'p', html: 'Kantströmmar uppstår ofta i system där delarna själva roterar eller svänger åt ett bestämt håll, till exempel bakterier som simmar i spiraler eller små robotar som alltid drar åt samma sida. Inne i området tar de små rörelserna ut varandra, men vid kanten blir de kvar som en ström i en enda riktning. Även självgående delar som inte svänger samlas ofta vid väggarna, eftersom de håller sin riktning en stund och därför fortsätter längs väggen när de väl nått fram.' },
      { type: 'p', html: 'Liknande strömmar längs kanten finns också i helt andra delar av fysiken, till exempel i vissa tunna material där elektronerna bara kan leda ström längs materialets kant. Där styrs strömmen av kvantmekanik, men grundbilden är densamma: rörelse som inte syns inne i mitten blir synlig vid gränsen.' }
    ]
  },
  {
    id: 'sparrhakeseffekt',
    term: 'Spärrhakeseffekt',
    former: ['spärrhakeseffekt', 'spärrhakeseffekten', 'spärrhakeseffekter'],
    kort: 'När en osymmetrisk form i omgivningen gör att partiklar som rör sig slumpmässigt ändå får en nettoström åt ett visst håll. Det kräver att systemet inte är i jämvikt.',
    relaterade: ['aktiv-materia'],
    body: [
      { type: 'p', html: 'En spärrhake är mekanismen i en spärrnyckel eller i frihjulsnavet på en cykel: ett kugghjul med sneda tänder och en liten hake som låter hjulet snurra åt ena hållet men stoppar det åt det andra. Ordet har lånats in i fysiken för alla situationer där en osymmetrisk form gör att rörelse åt ena hållet går lättare än åt det andra.' },
      { type: 'p', html: 'En berömd fråga, som fysikern Richard Feynman diskuterade i sina föreläsningar, är om man kunde sätta ett sådant kugghjul i en gas och låta molekylernas slumpmässiga knuffar driva det åt ett håll. Svaret är nej, så länge allt har samma temperatur: haken själv skakar också av värmen och släpper igen lika ofta som den låser. Annars skulle man kunna få ut arbete ur värme utan någon temperaturskillnad, och det förbjuder termodynamikens andra huvudsats.' },
      { type: 'p', html: 'Är systemet däremot inte i jämvikt fungerar det. Bakterier som simmar in i ett fält av trattformade hinder samlas på ena sidan, och självgående robotar kan få fri väg åt ena hållet och köer åt det andra. Sådana effekter studeras för att kunna sortera partiklar eller styra transport i små kanaler utan pumpar.' }
    ]
  },
  {
    id: 'vak',
    term: 'Vak',
    former: ['vak', 'vaken', 'vakar', 'vakarna', 'vakeffekt', 'vakeffekten', 'vakeffekter', 'vakeffekterna'],
    kort: 'Stråket av störd, långsammare luft eller vatten som bildas bakom ett föremål som något strömmar förbi, till exempel bakom en båt, en cyklist eller ett vindkraftverk.',
    relaterade: ['turbulens', 'gransskikt'],
    body: [
      { type: 'p', html: 'Den som cyklat tätt bakom en annan cyklist har känt av en vak. Luften bakom ryggen framför dig har redan bromsats upp och virvlar oroligt, och därför blir luftmotståndet mindre för den som ligger bakom. Samma sak ser man bakom en båt: ett utbrett stråk av virvlande vatten som långsamt jämnar ut sig. Det stråket är båtens vak.' },
      { type: 'p', html: 'Ett vindkraftverk gör samma sak med vinden, fast med avsikt. Verket tar rörelseenergi ur luften, och då måste luften bakom rotorn blåsa långsammare än luften framför. Bakom en hel park av vindkraftverk slås vakarna ihop till ett brett stråk av svagare vind, som till havs kan sträcka sig flera mil. Ett verk som står i ett annat verks vak ger mindre el, och eftersom effekten i vinden växer med vindhastighetens kub räcker det med lite svagare vind för att förlusten ska märkas.' },
      { type: 'p', html: 'En vak försvinner inte av sig själv utan fylls på av den ostörda strömningen runt omkring. Virvlar blandar in snabbare luft från sidorna och ovanifrån, och ju mer omrörning det finns, desto fortare återhämtar sig vinden. Därför spelar vädret stor roll: när luften är stilla och skiktad kan vaken bli mycket lång, medan blåsigt och oroligt väder suddar ut den fortare.' }
    ]
  },
  {
    id: 'temperaturinversion',
    term: 'Temperaturinversion',
    former: ['temperaturinversion', 'temperaturinversionen', 'temperaturinversioner', 'inversionen', 'inversionsskikt', 'inversionsskiktet'],
    kort: 'Ett luftskikt där temperaturen ökar med höjden i stället för att minska. Skiktet är stabilt och fungerar som ett lock som hindrar luften under från att blandas uppåt.',
    relaterade: ['gransskikt', 'turbulens'],
    body: [
      { type: 'p', html: 'Normalt blir luften kallare ju högre upp man kommer, ungefär sex till sju grader per kilometer. Ibland vänder det: ett skikt av varmare luft ligger ovanpå kallare luft. Det kallas en temperaturinversion, efter latinets ord för omvändning.' },
      { type: 'p', html: 'Kall luft har högre densitet än varm luft. När den kalla luften ligger underst finns det därför ingenting som driver den uppåt, ungefär som när en tung vätska ligger under en lätt. Skiktet blir stabilt och fungerar som ett lock. Virvlar och uppåtgående luft som når locket bromsas och vänder. Det är därför röken från skorstenar en kall vinterdag kan lägga sig som ett platt lager i stället för att stiga, och därför kan avgaser bli kvar över en stad när det är inversion.' },
      { type: 'p', html: 'En inversion bildas ofta en klar och stilla natt, när marken strålar ut värme mot rymden och kyler luften närmast sig. Den kan också ligga högre upp, som ett tak över det understa luftlagret. Där taket ligger avgör hur tjockt lager av luft som kan blandas om, och det påverkar allt från luftkvaliteten i en stad till hur fort vinden hämtar sig bakom en vindkraftspark.' }
    ]
  },
  {
    id: 'gransskikt',
    term: 'Gränsskikt',
    former: ['gränsskikt', 'gränsskiktet', 'gränsskikten', 'atmosfäriska gränsskiktet', 'atmosfäriskt gränsskikt'],
    kort: 'Det tunna lager av en gas eller vätska närmast en yta där strömningen bromsas av ytan. I atmosfären är det den understa delen av luften, som känner av marken eller havet under sig.',
    relaterade: ['turbulens', 'temperaturinversion', 'vak'],
    body: [
      { type: 'p', html: 'När luft eller vatten strömmar längs en yta står det allra tunnaste lagret närmast ytan still. Strax ovanför går strömningen lite fortare, och ännu längre ut har den full fart. Lagret där farten ändras från nästan noll till full fart kallas gränsskiktet. Längs en flygplansvinge är det bara några millimeter tjockt, men det är där luftens friktion mot vingen uppstår.' },
      { type: 'p', html: 'Atmosfären har ett eget, mycket större gränsskikt. Det är den understa delen av luften, ofta från några hundra meter till ett par kilometer tjock, som känner av marken eller havet under sig. Där bromsas vinden av ytans friktion, och luften värms eller kyls av ytan. Gränsskiktet är fullt av virvlar som hela tiden blandar om luften, och därför är vinden byig och ojämn nära marken medan den högre upp blåser jämnare och starkare.' },
      { type: 'p', html: 'Ovanför det atmosfäriska gränsskiktet ligger ofta en temperaturinversion som fungerar som ett lock. Hur högt locket sitter avgör hur tjockt lager av luft som blandas om. Det spelar roll för väderprognoser, för hur luftföroreningar sprids och för vindkraft, eftersom vindkraftverk i ett tjockt och kraftigt omrört gränsskikt lättare får tillbaka den vind som verken framför har tagit.' }
    ]
  },
  {
    id: 'steril-neutrino',
    term: 'Steril neutrino',
    former: ['steril neutrino', 'sterila neutrinon', 'sterila neutriner', 'sterila neutrinerna'],
    kort: 'En tänkt fjärde sorts neutrino som inte påverkas av någon av naturens krafter utom tyngdkraften. Den har föreslagits för att förklara flera mätningar där neutriner tycks försvinna, men har aldrig hittats.',
    relaterade: ['neutrino', 'neutrinooscillation', 'svag-vaxelverkan', 'standardmodellen'],
    body: [
      { type: 'p', html: 'De tre kända sorterna av neutriner, elektron-, myon- och tauneutrinon, märks bara genom den svaga växelverkan. Det är skälet till att de går rakt genom jorden nästan utan att stöta i något. En steril neutrino skulle vara ännu mer tillbakadragen: den skulle inte påverkas av den svaga växelverkan heller, utan bara av tyngdkraften. Ordet <em>steril</em> betyder här just att den inte reagerar med något.' },
      { type: 'p', html: 'Varför tro på en partikel som inte går att se? Jo, neutriner kan byta sort under färden. Om en vanlig neutrino ibland byter till den sterila sorten ser det ut som om den försvinner. Flera experiment har fått just ett sådant underskott, bland annat detektorer med gallium som fått omkring en femtedel för lite neutriner från starka strålkällor. Det är som att räkna fotgängare vid en grind och märka att några verkar gå upp i rök på vägen: antingen räknar man fel, eller så finns det en dörr man inte ser.' },
      { type: 'p', html: 'Problemet är att andra mätningar, som borde se samma försvinnande, inte gör det. Experiment vid kärnreaktorer, mätningar på solens neutriner, acceleratorexperimentet MicroBooNE och KATRIN, som väger neutrinon, talar alla emot de sterila neutriner som skulle behövas. Därför letar många fysiker nu efter förklaringar inom den kända fysiken i stället, till exempel bättre beräkningar av hur atomkärnor fångar neutriner.' }
    ]
  },
  {
    id: 'elektroninfangning',
    term: 'Elektroninfångning',
    former: ['elektroninfångning', 'elektroninfångningen', 'elektroninfångningar', 'elektroninfångningarna'],
    kort: 'Ett radioaktivt sönderfall där atomkärnan fångar en av atomens egna elektroner. En proton i kärnan blir då en neutron, och en neutrino skickas ut.',
    relaterade: ['betasonderfall', 'neutrino', 'isotop', 'halveringstid', 'svag-vaxelverkan'],
    body: [
      { type: 'p', html: 'En atomkärna med för många protoner jämfört med neutroner kan bli stabilare genom att göra om en proton till en neutron. Ett sätt är att skicka ut en positron. Ett annat är att helt enkelt ta en elektron från atomens eget elektronmoln, oftast från det innersta skalet, som ligger närmast kärnan. Elektronen och protonen blir en neutron, och det som blir över skickas ut som en neutrino.' },
      { type: 'p', html: 'Atomen byter då grundämne: antalet protoner minskar med ett. Germanium-71 blir till exempel gallium-71, och krom-51 blir vanadin-51. Eftersom en elektron försvunnit ur det innersta skalet uppstår ett hål där, och när en elektron längre ut faller ner och fyller det skickas röntgenstrålning ut. Den strålningen är ofta det enda som syns av sönderfallet, eftersom neutrinon försvinner nästan utan spår.' },
      { type: 'p', html: 'Neutrinon från en elektroninfångning får alltid samma energi för ett visst ämne, eftersom bara två delar bildas, den nya atomen och neutrinon, och då kan energin bara fördelas på ett sätt. Därför används ämnen som krom-51 och argon-37 som neutrinokällor när detektorer ska kontrolleras: man vet exakt vilken energi neutrinerna har och, genom att mäta källans styrka, hur många de är.' }
    ]
  },
  {
    id: 'ljuskurva',
    term: 'Ljuskurva',
    former: ['ljuskurva', 'ljuskurvan', 'ljuskurvor', 'ljuskurvorna'],
    kort: 'Ett diagram över hur ljusstyrkan hos en himlakropp ändras med tiden. Ur kurvans upprepningar kan man räkna ut till exempel hur fort en asteroid roterar.',
    relaterade: ['asteroid', 'rotationsbarriaren'],
    body: [
      { type: 'p', html: 'Tänk dig att du står i ett mörkt rum och någon snurrar en avlång potatis framför en ficklampa. När potatisen vänder den breda sidan mot dig ser du mycket reflekterat ljus, när den vänder den smala sidan mot dig ser du mindre. Ritar du upp ljusstyrkan mot tiden får du en våg som går upp och ned, två toppar för varje varv. Det diagrammet är en ljuskurva.' },
      { type: 'p', html: 'Astronomer gör precis så med asteroider. De flesta asteroider är för små och för långt bort för att synas som något annat än en ljuspunkt, även i stora teleskop. Men ljuspunkten blinkar i takt med rotationen, och genom att mäta ljusstyrkan många gånger kan man hitta perioden, alltså hur lång tid ett varv tar. Hur mycket ljuset varierar avslöjar dessutom ungefär hur avlång asteroiden är: en nästan rund kropp blinkar nästan inte alls.' },
      { type: 'p', html: 'Det svåra är att man sällan ser asteroiden hela tiden. Mätningarna kommer vid spridda tillfällen, och då kan flera olika perioder passa nästan lika bra. Därför behövs både många mätningar och noggrann statistik för att avgöra vilken period som är den rätta. Ljuskurvor används också för variabla stjärnor, för supernovor och för att hitta planeter som passerar framför sin stjärna och skymmer en liten del av ljuset.' }
    ]
  },
  {
    id: 'rotationsbarriaren',
    term: 'Rotationsbarriären',
    former: ['rotationsbarriären', 'rotationsbarriär', 'rotationsbarriärer'],
    kort: 'Den gräns på ungefär ett varv per 2,2 timmar som asteroider större än omkring 150 meter nästan aldrig roterar fortare än. Snurrar en lös grushög fortare slits den sönder.',
    relaterade: ['asteroid', 'ljuskurva', 'yorp-effekten'],
    body: [
      { type: 'p', html: 'Snurra en hink med grus runt i en cirkel. För att gruset ska följa med i cirkelbanan måste något hela tiden dra det in mot mitten, och i hinken är det botten som gör det. På en asteroid som roterar finns ingen hink. Stenarna på ytan hålls kvar bara av asteroidens egen gravitation, och den är mycket svag: på en kilometerstor asteroid väger du bara några hundratusendelar av vad du väger på jorden.' },
      { type: 'p', html: 'Ju fortare asteroiden snurrar, desto större kraft behövs för att hålla kvar stenarna vid ekvatorn. Vid en viss hastighet räcker gravitationen inte längre till, och stenarna lossnar. Räknar man på en klotformad hög av lösa stenar visar det sig att gränsen bara beror på hur tät asteroiden är, inte på hur stor den är. För vanlig stenig asteroid hamnar den kring två timmar per varv. Det stämmer med mätningarna: bland tiotusentals asteroider större än omkring 150&nbsp;meter roterar nästan ingen fortare än ett varv på 2,2&nbsp;timmar.' },
      { type: 'p', html: 'Att barriären finns är ett av de starkaste beläggen för att många asteroider är lösa grushögar och inte hela klippblock. De få stora asteroider som ändå roterar fortare måste hållas ihop av något mer än gravitationen. Det kan vara att de är ett enda fast stycke berg, eller att små dragningskrafter mellan dammkornen klistrar ihop materialet. Mindre asteroider, under några hundra meter, roterar däremot ofta mycket fortare, eftersom de lättare kan vara hela klippblock.' }
    ]
  },
  {
    id: 'yorp-effekten',
    term: 'YORP-effekten',
    former: ['yorp-effekten', 'yorp-effekt', 'yorp'],
    kort: 'En liten vridande verkan från solljuset som under miljontals år kan få små asteroider att rotera fortare eller långsammare.',
    relaterade: ['asteroid', 'rotationsbarriaren'],
    body: [
      { type: 'p', html: 'Solljuset värmer upp en asteroids yta. Värmen strålar sedan ut igen som osynlig infraröd strålning, och strålning som lämnar en yta ger ytan en liten knuff åt motsatt håll, ungefär som rekylen när man kastar en boll. Om asteroiden vore ett perfekt klot skulle alla knuffar ta ut varandra. Men asteroider är oregelbundna, med kanter och sneda ytor, och då blir knuffarna lite starkare åt ena hållet än åt det andra.' },
      { type: 'p', html: 'Resultatet blir ett litet vridmoment, som på en väderkvarn i vinden. Effekten är ofattbart svag, men den verkar hela tiden. Under miljontals år kan den få en liten asteroid att snurra allt fortare, tills den till slut kanske kastar av sig material eller delar sig i två. Den kan också bromsa rotationen eller ändra lutningen på asteroidens rotationsaxel.' },
      { type: 'p', html: 'Namnet kommer från de fyra forskare som bidrog till idén: Yarkovsky, O’Keefe, Radzievskii och Paddack. Effekten har mätts direkt på flera asteroider, där rotationsperioden blivit lite kortare år för år. Den är en viktig orsak till att så många små asteroider roterar nära gränsen för vad de tål.' }
    ]
  },
  {
    id: 'permeabilitet',
    term: 'Permeabilitet',
    former: ['permeabilitet', 'permeabiliteten', 'magnetisk permeabilitet', 'magnetiska permeabiliteten', 'relativ permeabilitet'],
    kort: 'Ett mått på hur lätt ett material leder magnetfält. Järn har mycket hög permeabilitet och drar in fältlinjerna i sig, medan luft och de flesta andra ämnen påverkar fältet nästan inte alls.',
    relaterade: ['supraledare', 'diamagnetism'],
    body: [
      { type: 'p', html: 'Håll en spik nära en magnet, så blir spiken själv magnetisk och kan lyfta en annan spik. Järnet har förstärkt fältet. Permeabilitet, som betecknas med den grekiska bokstaven <em>μ</em> (my), är storheten som talar om hur mycket ett material gör det. I tomrummet har den ett bestämt värde, och för andra material anger man ofta hur många gånger större den är. Den kallas då relativ permeabilitet.' },
      { type: 'p', html: 'Luft, vatten, trä och plast har en relativ permeabilitet som är nästan exakt 1: de släpper igenom magnetfältet som om de inte fanns. Mjukt järn och vissa järn-nickellegeringar kan däremot ha värden på flera tusen eller till och med hundratusentals. Fältlinjerna samlas då hellre i järnet än i luften runt omkring, ungefär som vatten som hellre rinner i en fåra än över en äng. Därför sitter det järnkärnor i transformatorer och elektromagneter, och därför används järnskärmar för att leda bort magnetfält från känsliga instrument.' },
      { type: 'p', html: 'Ett material med mycket hög permeabilitet har en speciell egenskap vid ytan: fältlinjerna går alltid rakt in, vinkelrätt mot ytan. Motsatsen är en supraledare, som stöter ut magnetfältet helt. Där stryker fältlinjerna i stället längs ytan, och man kan säga att permeabiliteten i praktiken är noll. Genom att kombinera de två sorternas material går det att styra fältlinjerna mycket noggrant.' }
    ]
  },
  {
    id: 'magnetisk-monopol',
    term: 'Magnetisk monopol',
    former: ['magnetisk monopol', 'magnetiska monopoler', 'magnetiska monopolen', 'monopol', 'monopoler', 'ensam magnetisk pol'],
    kort: 'En tänkt partikel som bara har en magnetisk pol, alltså en nordända utan sydända eller tvärtom. Teorier förutsäger att sådana kan finnas, men ingen har hittat en.',
    relaterade: ['magnetiskt-moment'],
    body: [
      { type: 'p', html: 'Bryt en stavmagnet mitt itu, så får du inte en lös nordända och en lös sydända. Du får två nya, kortare magneter, var och en med både nordända och sydända. Bryter du dem igen händer samma sak, ända ned till enskilda atomer och elektroner. Magnetpoler uppträder alltid parvis. En magnetisk monopol vore en partikel med bara den ena polen.' },
      { type: 'p', html: 'Med elektrisk laddning är det annorlunda: en elektron har en ensam negativ laddning, och fältlinjerna strålar rakt in mot den från alla håll. En monopol skulle ge ett magnetfält med samma form, med fältlinjer som strålar rakt ut från en punkt. Fysikern Paul Dirac visade redan 1931 att om det finns en enda monopol någonstans i universum, så förklarar det varför elektrisk laddning alltid kommer i hela multipler av en minsta laddning.' },
      { type: 'p', html: 'Många teorier som försöker förena naturkrafterna förutsäger att monopoler bildades i det tidiga universum. Trots att man letat i kosmisk strålning, i månsten och i partikelacceleratorer har ingen hittats. Däremot kan forskare skapa fält som ser ut som en monopols i ett avgränsat område, och vissa material innehåller kollektiva tillstånd som beter sig som monopoler utan att vara egna partiklar.' }
    ]
  },
  {
    id: 'utspadningskryostat',
    term: 'Utspädningskryostat',
    former: ['utspädningskryostat', 'utspädningskryostaten', 'utspädningskryostater', 'utspädningskylskåp'],
    kort: 'En kylmaskin som når temperaturer omkring en hundradels grad över absoluta nollpunkten, genom att blanda två sorters helium. Används för kvantdatorer och supraledare.',
    relaterade: ['absoluta-nollpunkten', 'supraledare'],
    body: [
      { type: 'p', html: 'Ett vanligt kylskåp kyler genom att låta ett köldmedium förångas: vätskan tar energi från omgivningen när den blir gas. En utspädningskryostat bygger på en liknande idé, men med helium, och den når ned till omkring 0,01&nbsp;kelvin. Det är kallare än i rymden mellan galaxerna.' },
      { type: 'p', html: 'Helium finns i två sorter, helium-4 och den lättare och ovanligare helium-3. Under omkring 0,9&nbsp;kelvin delar sig en blandning av dem i två skikt, ungefär som olja och vatten. I det ena skiktet är helium-3 utspätt i helium-4. När helium-3-atomer pumpas över från det koncentrerade skiktet till det utspädda behöver de energi, och den tar de från omgivningen. Pumpar man runt helium-3 hela tiden fortsätter kylningen, utan några rörliga delar i den kallaste delen.' },
      { type: 'p', html: 'Kryostaten ser ofta ut som en ljuskrona av förgyllda kopparplattor, där varje våning är kallare än den ovanför. Längst ned sitter provet. Supraledande kvantdatorer, känsliga strålningsdetektorer och experiment med supraledare kräver den här sortens kyla.' }
    ]
  },
  {
    id: 'landauers-princip',
    term: 'Landauers princip',
    former: ['landauers princip', 'landauerprincipen', 'landauers gräns', 'landauergränsen'],
    kort: 'Principen att det alltid kostar energi att radera information. Att sudda ut en enda bit kräver att minst en bestämd mängd värme avges till omgivningen, och mängden växer med temperaturen.',
    relaterade: ['entropi', 'maxwells-demon'],
    body: [
      { type: 'p', html: 'Tänk dig ett minne som består av en enda strömbrytare som kan stå i läget 0 eller 1. Att radera minnet betyder att ställa brytaren i läget 0, oavsett var den stod innan. Det låter som något som borde gå att göra helt gratis. Men den tysk-amerikanske fysikern Rolf Landauer visade 1961 att det inte går. Varje gång en bit raderas måste minst <em>k</em><sub>B</sub>&nbsp;·&nbsp;<em>T</em>&nbsp;·&nbsp;ln&nbsp;2 i värme avges till omgivningen, där <em>k</em><sub>B</sub> är Boltzmanns konstant och <em>T</em> den absoluta temperaturen.' },
      { type: 'p', html: 'Skälet är termodynamikens andra huvudsats. Innan raderingen kunde minnet vara i två olika lägen, efteråt bara i ett. Minnets oordning, dess entropi, har alltså minskat. Eftersom den totala entropin aldrig kan minska måste oordningen flyttas någon annanstans, och det sker genom att värme går ut i omgivningen och sätter fart på dess molekyler.' },
      { type: 'p', html: 'Vid rumstemperatur blir kostnaden ungefär 2,9&nbsp;·&nbsp;10<sup>−21</sup>&nbsp;J per bit, vilket är försvinnande lite. Dagens datorer gör av med mycket mer energi än så, men gränsen visar att även en perfekt dator måste bli lite varm. Principen mättes upp första gången 2012, och den förklarar också varför det tänkta väsen som kallas Maxwells demon inte kan bryta mot andra huvudsatsen.' }
    ]
  },
  {
    id: 'maxwells-demon',
    term: 'Maxwells demon',
    former: ['maxwells demon', 'maxwelldemon', 'maxwelldemonen', 'maxwells demoner'],
    kort: 'Ett tankeexperiment där ett litet väsen sorterar snabba och långsamma molekyler och på så sätt verkar skapa temperaturskillnader utan att göra något arbete. Paradoxen löses av att information kostar energi.',
    relaterade: ['landauers-princip', 'entropi'],
    body: [
      { type: 'p', html: 'År 1867 föreslog den skotske fysikern James Clerk Maxwell ett tankeexperiment. Två behållare med gas står bredvid varandra med en liten lucka emellan. Vid luckan sitter ett pyttelitet väsen som ser varje molekyl som kommer. När en snabb molekyl närmar sig från vänster öppnar väsendet luckan, och när en långsam närmar sig från höger gör det likadant. Efter ett tag har de snabba molekylerna samlats till höger och de långsamma till vänster. Den högra behållaren har blivit varm och den vänstra kall.' },
      { type: 'p', html: 'Det borde inte gå. Termodynamikens andra huvudsats säger att värme av sig själv bara flyter från varmt till kallt, aldrig tvärtom, och att det kostar arbete att skapa en temperaturskillnad. Ett kylskåp drar ström av just det skälet. Väsendet, som senare fick namnet Maxwells demon, verkade klara samma sak gratis.' },
      { type: 'p', html: 'Lösningen tog över hundra år att hitta. Demonen måste mäta varje molekyls fart och komma ihåg resultatet för att veta när luckan ska öppnas. Minnet blir till slut fullt och måste raderas, och enligt Landauers princip kostar raderingen minst lika mycket energi som demonen tjänade på sorteringen. I dag går det att bygga små ”demoner” i laboratoriet, till exempel med en enda elektron, och studera hur information kan omvandlas till energi.' }
    ]
  },
  {
    id: 'entropi',
    term: 'Entropi',
    former: ['entropi', 'entropin', 'entropiökning', 'entropiökningen'],
    kort: 'Ett mått på hur många olika sätt ett system kan vara ordnat på i smådelarna utan att man ser någon skillnad utifrån. Ju större entropi, desto större oordning. I ett isolerat system kan entropin aldrig minska.',
    relaterade: ['landauers-princip', 'maxwells-demon'],
    body: [
      { type: 'p', html: 'Blanda en kortlek ordentligt. Det finns bara en ordning där alla kort ligger i följd efter färg och valör, men ofantligt många ordningar som ser ut som en vanlig blandad hög. Därför blir kortleken nästan aldrig sorterad av sig själv när man blandar den. Entropi bygger på samma idé: den mäter hur många sätt ett systems atomer och molekyler kan arrangeras på utan att systemet ser annorlunda ut utifrån.' },
      { type: 'p', html: 'En droppe bläck i ett glas vatten sprider ut sig, men ett utspätt glas samlar aldrig ihop bläcket till en droppe igen. Det beror inte på någon särskild kraft. Det finns helt enkelt överväldigande många fler utspridda tillstånd än samlade. Det är innehållet i termodynamikens andra huvudsats: i ett isolerat system ökar entropin eller förblir konstant, men den minskar aldrig. Lokalt kan ordningen öka, som när vatten fryser till is i en frys, men då ökar entropin ännu mer någon annanstans, i det här fallet genom värmen som frysen släpper ut i köket.' },
      { type: 'p', html: 'Entropi och information hänger ihop. Att veta exakt hur ett system är ordnat är detsamma som att dess entropi, sett från den som vet, är liten. Därför kostar det energi att radera information, och därför kan kunskap om ett system i princip användas för att utvinna arbete ur det.' }
    ]
  },
  {
    id: 'karnklocka',
    term: 'Kärnklocka',
    former: ['kärnklocka', 'kärnklockan', 'kärnklockor', 'kärnklockorna', 'atomkärnklocka', 'atomkärnklockan', 'thoriumklocka', 'thoriumklockan'],
    kort: 'En klocka som håller tiden med hjälp av en övergång mellan två energinivåer i en atomkärna, i stället för mellan två nivåer hos elektronerna i en atom. Den enda kärna som hittills går att använda är thorium-229.',
    relaterade: ['atomur', 'exciterat-tillstand', 'vakuumultraviolett', 'frekvenskam'],
    body: [
      { type: 'p', html: 'Ett atomur räknar svängningarna i ljus som får en elektron att hoppa mellan två bestämda energinivåer. En kärnklocka gör samma sak, men det är atomkärnan själv som hoppar. Även en kärna har nämligen energinivåer: protonerna och neutronerna kan ordna sig på olika sätt, och varje sätt har sin egen energi.' },
      { type: 'p', html: 'Problemet är att avstånden mellan kärnans nivåer nästan alltid är enorma, tusentals eller miljontals elektronvolt. Det motsvarar gammastrålning, och sådan strålning går inte att göra med den skärpa en klocka kräver. Thorium-229 är ett lyckligt undantag. Där tar den elektriska repulsionen mellan protonerna och den starka kärnkraften nästan ut varandra, och kvar blir en övergång på bara 8,4&nbsp;elektronvolt. Den nås med ultraviolett laserljus med våglängden 148&nbsp;nm, som svänger omkring två biljarder gånger per sekund.' },
      { type: 'p', html: 'Fördelen med en kärna är att den är liten och skyddad av elektronerna runt den. Elektriska och magnetiska störningar påverkar den därför mycket svagare än de påverkar en atoms elektroner, och kärnorna kan sitta i en vanlig kristall i rumstemperatur i stället för att fångas en och en i vakuum. Eftersom övergången uppstår när två stora krafter nästan tar ut varandra är den också mycket känslig för om naturkonstanterna skulle ändra sig det minsta. Därför hoppas fysiker kunna använda kärnklockor både som extremt noggranna ur och som instrument för att leta efter ny fysik, till exempel mörk materia.' }
    ]
  },
  {
    id: 'vakuumultraviolett',
    term: 'Vakuumultraviolett',
    former: ['vakuumultraviolett', 'vakuumultravioletta', 'vakuumultraviolett ljus', 'vakuumultraviolett strålning', 'vuv-ljus', 'vuv-strålning', 'vuv-laser', 'vuv-lasern'],
    kort: 'Ultraviolett ljus med så kort våglängd, ungefär 100 till 200 nanometer, att det absorberas av luften. Det kan därför bara färdas i vakuum eller i en gas som släpper igenom det.',
    relaterade: ['karnklocka', 'foton'],
    body: [
      { type: 'p', html: 'Ljus med kortare våglängd än det violetta vi kan se kallas ultraviolett. Solens UV-strålning, den som ger solbränna, har våglängder kring 300&nbsp;nm och tar sig utan problem genom luften. Men går man längre ned i våglängd, under ungefär 200&nbsp;nm, händer något: syremolekylerna i luften börjar slå i sig fotonerna. Redan efter några millimeter luft är ljuset borta.' },
      { type: 'p', html: 'Därför heter det vakuumultraviolett. Den som vill arbeta med sådant ljus måste låta det gå i vakuum, eller i en gas som kväve eller argon som inte absorberar det. Vanligt glas släpper inte heller igenom det, så linser och fönster görs i stället av kristaller som kalciumfluorid eller magnesiumfluorid.' },
      { type: 'p', html: 'Vakuumultraviolett ljus är svårt att tillverka. Inga vanliga lasrar lyser där, så man börjar ofta med infrarött eller synligt laserljus och fördubblar frekvensen i speciella kristaller, flera gånger efter varandra. Ljuset används bland annat i spektroskopi, i tillverkningen av datorchip och för att nå övergången i atomkärnan thorium-229, som ligger vid 148&nbsp;nm.' }
    ]
  },
  {
    id: 'knackning',
    term: 'Knäckning',
    former: ['knäckning', 'knäckningen'],
    kort: 'När en tunn vägg, stav eller skal som belastas plötsligt viker sig och tar en helt ny form, i stället för att bara tryckas ihop lite i taget.',
    relaterade: ['bifurkation'],
    body: [
      { type: 'p', html: 'Ställ en tom läskburk på golvet och tryck försiktigt ovanifrån. Länge händer nästan ingenting, burken håller emot. Men ökar du trycket en aning till viker sig väggen plötsligt, och burken skrynklas ihop på ett ögonblick. Samma sak händer om du trycker ihop ändarna på en lång linjal: den håller sig rak en stund och böjer sedan plötsligt ut åt sidan. Det kallas knäckning.' },
      { type: 'p', html: 'Det speciella med knäckning är att formen ändras språngvis. En tunn konstruktion kan bära mycket så länge den är rak eller jämnt rundad, men så snart lasten passerar en kritisk gräns finns det ett annat läge som kräver mindre energi, och konstruktionen hoppar dit. Tunna skal, som en burk eller en kon, är dessutom känsliga för små skavanker: en buckla eller en ojämn belastning kan få dem att knäckas vid en betydligt lägre last än den teoretiska gränsen.' },
      { type: 'p', html: 'Ingenjörer räknar därför noga på knäckning när de bygger pelare, kranar, flygplanskroppar och broar, eftersom en konstruktion kan rasa genom knäckning långt innan materialet självt går sönder. Men knäckning kan också vara användbar. Mjuka ventiler, gripklor i mjukrobotar och vissa leksaker som hoppar när de vänds ut och in utnyttjar just att formen slår om plötsligt.' }
    ]
  },
  {
    id: 'bifurkation',
    term: 'Bifurkation',
    former: ['bifurkation', 'bifurkationen', 'bifurkationer', 'bifurkationerna'],
    kort: 'En punkt där en liten ändring av en inställning, till exempel ett flöde eller en last, får ett system att plötsligt byta beteende, så att ett stabilt läge försvinner eller ett nytt dyker upp.',
    relaterade: ['knackning'],
    body: [
      { type: 'p', html: 'Ordet betyder ungefär förgrening. Tänk dig en kula som ligger i en grop bredvid en kulle. Knuffar du lite på den rullar den fram och tillbaka och lägger sig till rätta igen, för gropen är ett stabilt läge. Tänk dig sedan att någon långsamt fyller igen gropen. Länge märks ingenting, men vid en viss punkt är gropen borta, och kulan rullar i väg och kommer aldrig tillbaka. Den punkten är en bifurkation.' },
      { type: 'p', html: 'Det som gör bifurkationer intressanta är att orsaken ändras jämnt medan följden blir plötslig. Ett flöde, en temperatur eller en last ökar steg för steg, och så slår systemet om på en gång. Exempel är en linjal som plötsligt böjer ut när den trycks ihop, en kran som går från ett jämnt flöde till droppar, och en befolkning av djur som plötsligt börjar växla mellan stora och små år.' },
      { type: 'p', html: 'Nära en bifurkation blir systemet också extra känsligt för slumpmässiga störningar. När gropen nästan är borta räcker en liten knuff för att kulan ska ta sig över kanten. Därför kan brus få ett system att slå om tidigare än det annars skulle ha gjort, och därför försöker man ofta läsa av sådana tidiga darrningar för att varna för plötsliga omslag i allt från konstruktioner till klimatet.' }
    ]
  },
  {
    id: 'laserfilament',
    term: 'Laserfilament',
    former: ['laserfilament', 'laserfilamentet', 'laserfilamenten', 'plasmatråd', 'plasmatråden', 'plasmatrådar', 'plasmatrådarna'],
    kort: 'En tunn, lång tråd av joniserad luft som bildas när en extremt kort och kraftig laserpuls fokuserar sig själv. Tråden kan vara mycket längre än vad en vanlig lins kan hålla en stråle samlad.',
    relaterade: ['kerreffekten', 'plasma', 'plasmafrekvens'],
    body: [
      { type: 'p', html: 'En vanlig laserstråle sprids ut efter hand, ungefär som ljuset från en ficklampa. Men om pulsen är tillräckligt kraftig händer något oväntat: strålen drar ihop sig av sig själv. Luften i strålens mitt, där ljuset är starkast, får lite större brytningsindex än luften runt omkring, och fungerar därför som en samlingslins. Strålen blir smalare, ljuset ännu starkare, och linsen ännu kraftigare.' },
      { type: 'p', html: 'Till slut blir ljuset så intensivt att elektroner slits loss ur luftens molekyler. De fria elektronerna gör motsatsen, de sprider ljuset. När samlingen och spridningen tar ut varandra bildas en smal kanal där strålen håller sig samlad långt längre än annars, ofta tiondels millimeter tjock och från några centimeter till många meter lång. Kanalen är fylld av svagt joniserad gas, ett plasma, och leder därför elektrisk ström en aning. Den lyser ofta blåviolett, eftersom kvävemolekyler i luften exciteras och sänder ut ljus.' },
      { type: 'p', html: 'Laserfilament kräver pulser som bara varar femtosekunder (miljondelar av en miljarddels sekund) men har en toppeffekt på miljarder watt. De studeras bland annat för att leda blixtar, för att mäta föroreningar i atmosfären på avstånd och för att bygga antenner av luft.' }
    ]
  },
  {
    id: 'kerreffekten',
    term: 'Kerreffekten',
    former: ['kerreffekten', 'kerreffekt', 'kerr-effekten', 'kerr-effekt', 'självfokusering', 'självfokuseringen'],
    kort: 'Att ett materials brytningsindex ändras av ett starkt elektriskt fält. I en kraftig laserstråle är det ljusets eget fält som gör det, och då kan strålen fokusera sig själv.',
    relaterade: ['laserfilament'],
    body: [
      { type: 'p', html: 'Brytningsindex talar om hur mycket ljuset saktar in i ett material och hur mycket det bryts när det går in i det. Normalt är brytningsindex en egenskap hos materialet, oberoende av hur starkt ljuset är. Men i ett mycket starkt elektriskt fält rubbas elektronerna i atomerna så mycket att materialet reagerar annorlunda, och då ändras brytningsindex lite grand. Det upptäckte den skotske fysikern John Kerr på 1870-talet.' },
      { type: 'p', html: 'En kraftig laserpuls har ett så starkt elektriskt fält att den själv ändrar brytningsindex i det den passerar. Där ljuset är starkast, i strålens mitt, blir brytningsindex störst. Ljuset går då lite långsammare i mitten än i kanterna, precis som i en glaslins som är tjockast på mitten, och strålen böjs inåt. Det kallas självfokusering.' },
      { type: 'p', html: 'Självfokusering kan vara ett problem: den kan bränna sönder linser och kristaller i kraftiga lasrar. Men den kan också utnyttjas, till exempel för att skapa laserfilament i luft. Samma effekt används för att göra mycket korta ljuspulser och för att styra ljus med ljus i optisk kommunikation.' }
    ]
  },
  {
    id: 'plasmafrekvens',
    term: 'Plasmafrekvens',
    former: ['plasmafrekvens', 'plasmafrekvensen', 'plasmafrekvenser'],
    kort: 'Den frekvens som de fria elektronerna i ett plasma naturligt svänger med. Elektromagnetiska vågor med lägre frekvens reflekteras av plasmat, vågor med högre frekvens går igenom.',
    relaterade: ['plasma', 'laserfilament'],
    body: [
      { type: 'p', html: 'I ett plasma finns fria elektroner och positiva joner. Om elektronerna knuffas lite åt ena hållet blir det ett överskott av negativ laddning på ena sidan och positiv på den andra, och elektronerna dras tillbaka. De skjuter över målet och svänger fram och tillbaka, ungefär som en vikt i en fjäder. Hur snabbt de svänger kallas plasmafrekvensen. Ju fler fria elektroner, desto starkare blir den återförande kraften och desto högre blir frekvensen.' },
      { type: 'p', html: 'Plasmafrekvensen avgör hur plasmat beter sig mot elektromagnetiska vågor. En våg som svänger långsammare än plasmafrekvensen hinner elektronerna följa med i, och de skärmar då av fältet så att vågen inte kommer in. Plasmat beter sig som en metallspegel. En våg som svänger snabbare hinner elektronerna inte med i, och då går vågen rakt igenom.' },
      { type: 'p', html: 'Det är därför jonosfären, ett plasmaskikt högt upp i atmosfären, kan reflektera kortvågsradio runt jordklotet medan FM-radio och mobilsignaler med högre frekvens går rakt ut i rymden. Metaller glänser av samma skäl: deras elektroner har en plasmafrekvens i ultraviolett, så synligt ljus reflekteras.' }
    ]
  },
  {
    id: 'narfalt',
    term: 'Närfält',
    former: ['närfält', 'närfältet', 'närfälten'],
    kort: 'Området närmast en antenn, ungefär inom en sjättedel av våglängden, där de elektriska och magnetiska fälten ännu inte har lossnat från antennen som en fri våg.',
    relaterade: ['plasmafrekvens'],
    body: [
      { type: 'p', html: 'En antenn sänder ut elektromagnetiska vågor som lämnar den och fortsätter av sig själva, i princip hur långt som helst. Men alldeles intill antennen ser fälten annorlunda ut. Där finns också fält som hela tiden pendlar fram och tillbaka mellan antennen och rummet runt den, utan att ge sig av. Det området kallas närfältet, och längre bort, där bara den fria vågen finns kvar, ligger fjärrfältet.' },
      { type: 'p', html: 'Gränsen brukar anges till ungefär våglängden delad med 2π, alltså en sjättedel av våglängden. För en radiosignal med våglängden 10&nbsp;m är det cirka 1,6&nbsp;m, för en mobilsignal några centimeter. I närfältet avtar fälten mycket snabbt med avståndet, och en mottagare där kan påverka sändaren, ungefär som två kondensatorplattor eller två spolar som står nära varandra.' },
      { type: 'p', html: 'Närfältet används med flit i trådlösa laddare, kontaktlösa betalkort och passerkort, som bara fungerar på några centimeters avstånd. Men när man vill visa att en antenn verkligen sänder ut radiovågor behöver mätningen göras i fjärrfältet.' }
    ]
  },
  {
    id: 'vatebindning',
    term: 'Vätebindning',
    former: ['vätebindning', 'vätebindningen', 'vätebindningar', 'vätebindningarna'],
    kort: 'En svag dragningskraft mellan en väteatom i en molekyl och en syre-, kväve- eller fluoratom i en annan. Vätebindningarna håller ihop vattnet och förklarar varför det kokar först vid 100 °C.',
    relaterade: ['spektroskopi'],
    body: [
      { type: 'p', html: 'En vattenmolekyl består av en syreatom och två väteatomer. Syret drar elektronerna till sig mer än vätet gör, så syresidan av molekylen blir lite negativt laddad och vätesidorna lite positivt laddade. När två vattenmolekyler kommer nära varandra dras den ena molekylens väte mot den andras syre, ungefär som två svaga magneter. Den dragningen kallas en vätebindning.' },
      { type: 'p', html: 'En vätebindning är ungefär en tjugondel så stark som bindningen mellan atomerna inne i molekylen, men i flytande vatten finns det oerhört många av dem. Varje molekyl är bunden till flera grannar, och bindningarna bryts och bildas hela tiden, biljoner gånger i sekunden. Därför håller vattnet ihop mycket bättre än man kunde vänta sig av så små molekyler. Utan vätebindningar skulle vatten koka långt under noll grader, ungefär som svavelväte, som har en likadant byggd men tyngre molekyl och ändå är en gas vid rumstemperatur.' },
      { type: 'p', html: 'Det är också vätebindningarna som gör att det krävs så mycket energi för att förånga vatten: varje molekyl som lämnar ytan måste slita sig loss från sina grannar. Samma sorts bindning håller ihop de två strängarna i DNA och ger proteiner deras form, och den förklarar varför is är lättare än flytande vatten, eftersom bindningarna i is låser molekylerna i ett glest mönster.' }
    ]
  },
  {
    id: 'hydrogel',
    term: 'Hydrogel',
    former: ['hydrogel', 'hydrogelen', 'hydrogeler', 'hydrogelerna'],
    kort: 'Ett mjukt material av långa molekylkedjor som är sammanlänkade till ett nätverk och fyllt med vatten. Det kan bestå till största delen av vatten och ändå hålla formen, som gelé.',
    relaterade: ['aerogel'],
    body: [
      { type: 'p', html: 'Tänk dig ett fisknät i tre dimensioner, gjort av långa och smala molekyler som är fästa vid varandra här och där. Lägg nätet i vatten, så sugs vattnet in i maskorna och nätet sväller. Det är en hydrogel. Vattnet sitter kvar eftersom molekylkedjorna drar till sig vattenmolekyler, och nätet håller ihop eftersom kedjorna är sammanlänkade. Gelé och kokt potatismjöl är vardagliga exempel.' },
      { type: 'p', html: 'En hydrogel kan bestå av över 90&nbsp;procent vatten och ändå vara ett fast föremål som går att plocka upp. Samtidigt kan vattnet röra sig ganska fritt i maskorna. Därför används hydrogeler i mjuka kontaktlinser, i sårförband som håller såret fuktigt och i blöjor, där ett pulver av hydrogel kan suga upp flera hundra gånger sin egen vikt.' },
      { type: 'p', html: 'Forskare använder också hydrogeler för att rena vatten med solljus. Gelen får då flyta på vattnet, ta upp ljus och värmas, och eftersom bara det tunna lagret i gelen blir varmt avdunstar vattnet effektivt. Ångan kan sedan kondenseras till rent vatten. Hur mycket som avdunstar beror både på gelens kemi och på dess form, vilket gör det svårt att reda ut exakt vad ljuset gör.' }
    ]
  },
  {
    id: 'summafrekvensgenerering',
    term: 'Summafrekvensgenerering',
    former: ['summafrekvensgenerering', 'summafrekvensgenereringen', 'summafrekvens', 'summafrekvensen'],
    kort: 'En metod där två laserstrålar med olika frekvens möts och skapar ljus vars frekvens är summan av de två. Eftersom det bara sker vid en gränsyta används metoden för att studera de allra yttersta molekylerna på en yta.',
    relaterade: ['laser', 'spektroskopi', 'foton', 'vatebindning'],
    body: [
      { type: 'p', html: 'Vanligt ljus påverkar inte färgen på annat ljus: två ficklampor som lyser på samma vägg ger bara mer ljus. Men med mycket starka laserpulser kan ljuset få molekylerna i ett material att svänga så kraftigt att två ljusvågor blandas. Då kan det komma ut ljus med en helt ny frekvens, summan av de två ingående frekvenserna. I fotonbilden smälter två fotoner ihop till en, och den nya fotonens energi är summan av de två.' },
      { type: 'p', html: 'Det fiffiga är att det bara går där materialet ser olika ut åt olika håll. Inne i en vätska pekar molekylerna åt alla möjliga håll och bidragen tar ut varandra. Men i ytan är det skillnad på uppåt, mot luften, och nedåt, mot vätskan, och där uppstår signalen. Därför ser metoden bara de yttersta molekylerna, ofta bara två eller tre lager, och struntar i de miljarder molekyler som ligger under.' },
      { type: 'p', html: 'Väljer man den ena laserstrålen infraröd och ställer in dess frekvens så att den passar molekylernas egna svängningar, blir signalen starkast just vid de frekvenser där molekylerna i ytan svänger. Då får man ett spektrum över hur de yttersta molekylerna sitter och hur hårt de är bundna till sina grannar. Metoden används för att studera vattenytor, is, membran i celler och ytor där kemiska reaktioner sker.' }
    ]
  },
  {
    id: 'troghetsmoment',
    term: 'Tröghetsmoment',
    former: ['tröghetsmoment', 'tröghetsmomentet', 'tröghetsmomenten'],
    kort: 'Ett mått på hur svårt det är att sätta något i rotation eller få det att sluta snurra. Det beror inte bara på hur tungt föremålet är, utan på hur långt från rotationsaxeln massan sitter.',
    relaterade: ['rorelsemangdsmoment'],
    body: [
      { type: 'p', html: 'Massa är ett mått på tröghet: en tung kärra är svårare att få fart på än en lätt. För rotation finns en motsvarighet, och den heter tröghetsmoment. Den säger hur svårt det är att få något att börja snurra, eller att bromsa det när det väl snurrar. Skillnaden mot vanlig massa är att placeringen spelar roll. Ett kilo som sitter långt ut från axeln gör betydligt mer motstånd än samma kilo nära axeln.' },
      { type: 'p', html: 'Det märks i vardagen. En lång stav är mycket lättare att snurra kring sin mittpunkt än kring ena änden, eftersom massan då i genomsnitt sitter närmare axeln. För en liten klump med massan <em>m</em> på avståndet <em>r</em> från axeln är tröghetsmomentet <em>m</em>&nbsp;·&nbsp;<em>r</em><sup>2</sup>, och för ett helt föremål summerar man bidragen från alla dess delar. Att avståndet står i kvadrat gör att massa långt ut väger extra tungt.' },
      { type: 'p', html: 'Tröghetsmomentet gånger vinkelhastigheten ger rörelsemängdsmomentet, och det är bevarat så länge inget vrider på föremålet utifrån. Därför snurrar en konståkare fortare med armarna indragna: tröghetsmomentet minskar och vinkelhastigheten måste öka. Samma räkning gäller för planeter. Flyttas massa inuti jorden, närmare eller längre från axeln, ändras dygnets längd en aning.' }
    ]
  },
  {
    id: 'jordens-karna',
    term: 'Jordens kärna',
    former: ['jordens kärna', 'jordkärnan', 'inre kärnan', 'inre kärna', 'yttre kärnan', 'yttre kärna'],
    kort: 'Jordens innersta del, ett klot av främst järn och nickel med en radie på omkring 3 500 kilometer. Den yttre delen är flytande, den innersta är fast.',
    relaterade: ['jordmanteln', 'troghetsmoment'],
    body: [
      { type: 'p', html: 'Går man rakt ned genom jorden passerar man först skorpan, sedan manteln av sten, och efter knappt 2&nbsp;900&nbsp;kilometer når man kärnan. Den består främst av järn med en del nickel och är uppdelad i två lager. Den yttre kärnan är flytande metall, omkring 2&nbsp;200&nbsp;kilometer tjock. Innerst sitter den inre kärnan, ett fast klot med en radie på omkring 1&nbsp;220&nbsp;kilometer, ungefär 70&nbsp;procent av månens.' },
      { type: 'p', html: 'Att den innersta delen är fast trots att den är hetast kan verka bakvänt. Temperaturen där är mellan 5&nbsp;000 och 6&nbsp;000&nbsp;°C, men trycket är så enormt, över tre miljoner gånger lufttrycket vid havsytan, att järnatomerna pressas ihop till en kristall trots hettan. Den inre kärnan växer dessutom långsamt, eftersom jorden kyls och järn från den yttre kärnan stelnar på dess yta.' },
      { type: 'p', html: 'Ingen har varit där, och det djupaste borrhålet når bara drygt tolv kilometer ned. Allt vi vet kommer från jordbävningsvågor som färdats genom jorden och från jordens magnetfält, som skapas av strömmande järn i den flytande yttre kärnan. Ur hur vågornas gångtid ändras mellan skalv som upprepas på samma ställe går det till och med att se att den inre kärnan vrider sig lite i förhållande till resten av planeten.' }
    ]
  },
  {
    id: 'jordmanteln',
    term: 'Jordmanteln',
    former: ['jordmanteln', 'jordmantel', 'manteln'],
    kort: 'Det knappt 2 900 kilometer tjocka lagret av het sten mellan jordskorpan och kärnan. Det utgör ungefär två tredjedelar av jordens massa.',
    relaterade: ['jordens-karna', 'viskositet'],
    body: [
      { type: 'p', html: 'Under havsbottnarna, knappt en mil ned, och under kontinenterna, oftast tre till fem mil ned, slutar jordskorpan och manteln tar vid. Den fortsätter ned till knappt 2&nbsp;900&nbsp;kilometers djup, där kärnan av järn börjar. Manteln är alltså det överlägset största lagret i jorden, med ungefär två tredjedelar av planetens massa.' },
      { type: 'p', html: 'Manteln är av sten och i huvudsak fast, men den är så het att den under mycket lång tid flyter, ungefär som en glaciär som långsamt glider nedför en dal. Hastigheten är några centimeter per år, lika fort som naglar växer. Den rörelsen driver kontinentaldriften: varmare sten stiger, kallare sten sjunker, och de stela plattorna ovanpå följer med.' },
      { type: 'p', html: 'Manteln är inte lika tät överallt. Jordbävningsvågor som går igenom den färdas olika fort på olika ställen, och längst ned, alldeles ovanför kärnan, ligger två väldiga områden av avvikande sten, det ena under Afrika och det andra under Stilla havet. Vad de består av och hur täta de är jämfört med omgivningen är fortfarande en öppen fråga.' }
    ]
  },
  {
    id: 'skottsekund',
    term: 'Skottsekund',
    former: ['skottsekund', 'skottsekunden', 'skottsekunder', 'skottsekunderna'],
    kort: 'En extra sekund som läggs in i världens officiella tid för att klockorna inte ska dra ifrån jordens rotation. Sedan 1972 har 27 sådana lagts in.',
    relaterade: ['atomur'],
    body: [
      { type: 'p', html: 'Våra klockor räknar tiden på två sätt som inte riktigt stämmer överens. Det ena är atomuren, som tickar fullständigt jämnt. Det andra är jordens rotation, som avgör när solen står högst på himlen. Jorden snurrar inte helt jämnt: tidvattnet bromsar den långsamt, och rörelser i jordens inre gör att dygnet ibland är ett par tusendels sekunder längre och ibland kortare.' },
      { type: 'p', html: 'Små skillnader växer när de adderas. Är varje dygn en millisekund för långt har jorden efter ett år kommit omkring 0,37&nbsp;sekunder efter atomuren. För att hålla ihop de två tidsskalorna har man sedan 1972 lagt in en extra sekund när det behövts för att skillnaden aldrig ska bli större än 0,9&nbsp;sekunder, i praktiken alltid sist i juni eller sist i december. Klockan visar då 23:59:60 innan den slår om till midnatt.' },
      { type: 'p', html: 'Det har ställt till med problem i datorsystem, som ofta inte räknar med att en minut kan ha 61&nbsp;sekunder. Generalkonferensen för mått och vikt beslutade därför 2022 att skottsekunderna ska avskaffas senast 2035 och att skillnaden får växa sig större innan den rättas till på något annat sätt.' }
    ]
  },
  {
    id: 'superhydrid',
    term: 'Superhydrid',
    former: ['superhydrid', 'superhydriden', 'superhydrider', 'superhydriderna', 'hydrid', 'hydriden', 'hydrider', 'hydriderna', 'metallhydrid', 'metallhydriden', 'metallhydrider'],
    kort: 'Ett ämne där metallatomer sitter inneslutna i burar av väteatomer, tillverkat under extremt tryck. Flera superhydrider leder ström helt utan motstånd vid temperaturer som är höga med supraledningsmått mätt.',
    relaterade: ['supraledare', 'diamantstadcell', 'cooperpar'],
    body: [
      { type: 'p', html: 'En hydrid är helt enkelt en förening där väte ingår. Det vanliga är att vätet sitter som enstaka atomer mellan metallatomerna, ungefär som russinen i en kaka. I en <em>superhydrid</em> är förhållandet det omvända: väteatomerna är så många att de bygger ett eget sammanhängande skelett, och metallatomerna hamnar inuti burar av väte. Namnen avslöjar mängden. LaH<sub>10</sub> betyder tio väteatomer per lantanatom, och LaSc<sub>2</sub>H<sub>24</sub> betyder tjugofyra väteatomer per lantanatom.' },
      { type: 'p', html: 'Anledningen till att fysiker bygger sådana ämnen är en gammal idé om rent väte. Pressas väte tillräckligt hårt ska det bli en metall, och en metall av så lätta atomer borde kunna leda ström utan motstånd vid ovanligt hög temperatur. Skälet är att lätta atomer skakar snabbt, och det är just atomernas skakningar som binder ihop elektronerna parvis i en supraledare. Problemet är att rent väte kräver ofattbart höga tryck för att ge med sig.' },
      { type: 'p', html: 'Superhydriden är genvägen. Metallatomen drar åt sig elektroner från vätet och pressar på så vis ihop vätegittret kemiskt, inifrån, så att en del av jobbet är gjort innan man ens börjat klämma. Resten sköts i en diamantstädcell. Trycken som behövs ligger ändå kring hundra gigapascal och uppåt, alltså en miljon gånger lufttrycket eller mer, och provbiten är bara några hundradels millimeter bred. Det är därför ingen superhydrid ännu har använts till något utanför ett laboratorium: lättar man på trycket faller kristallen isär.' }
    ]
  },
  {
    id: 'meissnereffekten',
    term: 'Meissnereffekten',
    former: ['meissnereffekten', 'meissnereffekt', 'meissner-effekten', 'meissnereffekter'],
    kort: 'Att en supraledare aktivt trycker ut magnetfältet ur sitt inre när den kyls under sin kritiska temperatur. Det är den egenskap som får en magnet att sväva ovanför en kall supraledare.',
    relaterade: ['supraledare', 'cooperpar'],
    body: [
      { type: 'p', html: 'När ett material blir supraledande händer två saker samtidigt. Det ena är välkänt: det elektriska motståndet försvinner. Det andra upptäcktes 1933 av Walther Meissner och Robert Ochsenfeld, och är egentligen det märkligare. Materialet vägrar ha magnetfält inuti sig. Fältlinjer som gick rakt igenom trängs ut och tvingas gå runt utanför i stället.' },
      { type: 'p', html: 'Att det inte bara handlar om att strömmar sitter fast är just poängen med upptäckten. Också ett prov som kyls medan magneten redan ligger där kastar ut fältet i samma ögonblick som det blir supraledande. Materialet skapar alltså av sig självt ytströmmar som är precis så starka att deras eget magnetfält tar ut det yttre inne i kroppen.' },
      { type: 'p', html: 'Det är detta man ser i den klassiska demonstrationen med en svävande magnet. Magnetens fält stöts bort av de strömmar som den själv framkallar i supraledaren under, och bortstötningen bär magnetens tyngd. Tål materialet bara ett visst magnetfält bryter supraledningen samman, och magneten faller ner. Den gränsen kallas det kritiska fältet, och är tillsammans med den kritiska temperaturen det som avgör var en supraledare går att använda.' },
      { type: 'image', src: 'begrepp/bilder/meissnereffekten.jpg', alt: 'En liten svart magnet svävar en bit ovanför en ljus, rund skiva som ligger i en vit isolerande behållare. Kall dimma rinner över kanten.', caption: 'En magnet svävar ovanför en supraledare som kylts långt under noll grader. Dimman är luftens vattenånga som kondenserar i kylan. Så länge supraledaren håller sig under sin kritiska temperatur ligger magneten kvar i luften.', credit: 'Foto: Mai-Linh Doan (CC BY-SA 3.0), via Wikimedia Commons' }
    ]
  },
  {
    id: 'elektron-fonon-koppling',
    term: 'Elektron-fonon-koppling',
    former: ['elektron-fonon-koppling', 'elektron-fonon-kopplingen', 'elektron-fonon-kopplingar', 'elektron-fononkoppling', 'elektron-fononkopplingen'],
    kort: 'Måttet på hur hårt elektronerna i ett material känner av atomernas skakningar. Är kopplingen stark kan skakningarna binda ihop elektronerna två och två, och materialet kan bli supraledande.',
    relaterade: ['fonon', 'cooperpar', 'supraledare'],
    body: [
      { type: 'p', html: 'Atomerna i ett fast material sitter aldrig still. De skakar kring sina platser, och skakningarna räknas i portioner som kallas fononer. Hur mycket en elektron på väg genom materialet påverkas av de skakningarna är vad elektron-fonon-kopplingen mäter. Storheten betecknas oftast med den grekiska bokstaven <em>λ</em> (lambda) och är ett rent tal utan enhet.' },
      { type: 'p', html: 'Kopplingen har två ansikten. I en vanlig metall är den orsaken till det elektriska motståndet: elektronerna sprids mot de skakande atomerna, tappar fart och lämnar ifrån sig energi som värme. I en supraledare gör samma koppling tvärtom nytta. En elektron som passerar drar de positivt laddade atomkärnorna en aning mot sig, och det lilla överskottet av positiv laddning som blir kvar ett kort ögonblick lockar till sig nästa elektron. På så vis kan två elektroner hänga ihop parvis trots att de båda är negativt laddade.' },
      { type: 'p', html: 'Ju större <em>λ</em>, desto hårdare hänger paren ihop och desto varmare kan materialet vara innan de slits isär. Under ungefär <em>λ</em>&nbsp;=&nbsp;0,5 talar man om svag koppling, medan värden över 1 räknas som stark. Men det räcker inte att summan är stor: kopplingen behöver också vara jämnt fördelad över de elektrontillstånd som faktiskt bär strömmen. Sitter den samlad i ett hörn av materialets elektronstruktur kommer den sämre till användning än om den är utspridd.' }
    ]
  },
  {
    id: 'hong-ou-mandel-effekten',
    term: 'Hong-Ou-Mandel-effekten',
    former: ['hong-ou-mandel-effekten', 'hong-ou-mandel-effekt', 'hong-ou-mandel-interferens', 'hong-ou-mandel-interferensen', 'tvåfotoninterferens', 'tvåfotoninterferensen'],
    kort: 'Två likadana ljuspartiklar som möts i en halvgenomskinlig spegel lämnar den alltid åt samma håll, aldrig åt var sitt. Effekten används som prov på att två fotoner verkligen är oskiljaktiga.',
    relaterade: ['foton', 'interferens', 'boson', 'parametrisk-nedkonvertering'],
    body: [
      { type: 'p', html: 'Tänk dig en halvgenomskinlig spegel, en stråldelare, som släpper igenom hälften av ljuset och reflekterar resten. Skickar du in en ljuspartikel från vänster och en från höger, samtidigt, borde det gå som med två biljardbollar: ibland tar båda till höger, ibland båda till vänster, och i hälften av fallen åker de åt var sitt håll. Så blir det också om de två ljuspartiklarna går att skilja åt på något sätt.' },
      { type: 'p', html: 'Men är de fullkomligt likadana, i färg, i polarisation och i när de kommer fram, händer något annat. Det finns då två olika vägar som båda slutar med en partikel åt vardera hållet: antingen gick båda rakt igenom, eller också studsade båda. Eftersom ingenting skiljer de två möjligheterna åt läggs de ihop som vågor, och de råkar vara precis motriktade. De tar ut varandra, och det utfallet uteblir helt. Kvar blir bara att partiklarna följs åt, åt ett håll eller åt det andra.' },
      { type: 'p', html: 'Effekten upptäcktes 1987 av C.&nbsp;K.&nbsp;Hong, Z.&nbsp;Y.&nbsp;Ou och Leonard Mandel. I laboratoriet syns den som en tydlig svacka: man flyttar den ena partikelns ankomsttid en aning fram och tillbaka, och räknar hur ofta de båda detektorerna klickar samtidigt. När ankomsttiderna sammanfaller faller antalet samtidiga klick mot noll. Svackans djup är ett direkt mått på hur lika de två ljuspartiklarna är, och därför används den som standardprov på en bra ljuskälla i kvantoptiken.' },
      { type: 'fact', title: 'Varför följs de åt?', items: [
        'Ljuspartiklar tillhör den partikelfamilj som gärna samsas i samma tillstånd. Det är samma benägenhet som får en laser att fungera.',
        'Elektroner tillhör den motsatta familjen och får aldrig dela tillstånd. I samma försök skulle de i stället alltid gå åt var sitt håll.',
        'Svackan går inte att förklara med ljus som enbart vågrörelse. Klassiskt ljus kan som mest nå halvvägs ner, och allt därunder kräver att ljuset består av enskilda partiklar.'
      ] }
    ],
  },
  {
    id: 'solsynkron-bana',
    term: 'Solsynkron bana',
    former: ['solsynkron bana', 'solsynkrona banan', 'solsynkrona banor', 'solsynkron omloppsbana', 'solsynkrona omloppsbanan'],
    kort: 'En satellitbana som är lagd så att satelliten passerar varje plats på jorden vid samma lokala klockslag varje dag. Skuggorna i bilderna blir då likadana från gång till gång.',
    body: [
      { type: 'p', html: 'Jorden är inte ett perfekt klot: den buktar ut en aning vid ekvatorn. Utbuktningen drar snett i en satellit som går i en lutande bana, och följden är att hela banplanet långsamt vrider sig runt jordaxeln, ungefär som en snurra som börjar vagga. Oftast är det bara till besvär. I en solsynkron bana utnyttjas det i stället.' },
      { type: 'p', html: 'Genom att välja höjd och lutning rätt kan vridningen göras exakt lika stor som ett varv per år, alltså lika snabb som jordens gång runt solen. Banplanet behåller då samma vinkel mot solen året om, och satelliten passerar en och samma plats på marken vid samma lokala klockslag varje dag, med solen lika högt på himlen varje gång.' },
      { type: 'p', html: 'Det är därför nästan alla satelliter som fotograferar jorden ligger så. Ska två bilder av samma skogsområde jämföras med ett års mellanrum får ljuset inte komma från olika håll, för då blir skillnaden i skuggor större än skillnaden i skog. Banorna ligger ett par hundra till drygt tusen kilometer upp och lutar en aning mer än rät vinkel mot ekvatorn, så att satelliten går nästan rakt över polerna. Ett varv tar omkring en och en halv timme, och en del av varje varv tillbringas i jordens skugga.' }
    ],
  },
  {
    id: 'cpt-symmetri',
    term: 'CPT-symmetri',
    former: ['cpt-symmetri', 'cpt-symmetrin', 'cpt-symmetrier', 'cpt-teoremet', 'cpt-brott', 'cpt-invarians', 'cpt-invariansen'],
    kort: 'Den djupaste kända symmetrin i fysiken: byter man samtidigt ut alla laddningar mot sina motsatser, speglar rummet och låter tiden gå baklänges, ska naturlagarna se exakt likadana ut. Följden är att en partikel och dess antipartikel måste väga precis lika mycket.',
    relaterade: ['antimateria', 'standardmodellen', 'annihilation', 'penningfalla'],
    body: [
      { type: 'p', html: 'Bokstäverna står för tre olika sätt att vända på verkligheten. <em>C</em> betyder laddningskonjugation: varje partikel byts mot sin antipartikel, så att alla laddningar byter tecken. <em>P</em> betyder paritet, alltså en spegling av rummet, som om man tittade på skeendet i en spegel och höger och vänster bytte plats. <em>T</em> betyder tidsomvändning: filmen spelas baklänges.' },
      { type: 'p', html: 'Var och en av dessa tre kan naturen faktiskt skilja på. Den svaga kraften, den som ligger bakom radioaktivt betasönderfall, uppför sig bevisligen olika i en spegel, och i vissa sönderfall av tunga partiklar behandlas materia och antimateria en aning olika. Men görs alla tre samtidigt tar avvikelserna ut varandra. Att så måste vara fallet följer av ett par mycket allmänna antaganden om rum, tid och orsakssamband, och resultatet kallas CPT-teoremet.' },
      { type: 'p', html: 'Konsekvenserna är konkreta och går att mäta. En antiproton måste ha exakt samma massa som en proton och ett magnetiskt moment som är lika stort men med omvänt tecken, och en antiatom måste sända ut ljus med precis samma våglängder som en vanlig atom. Just därför är sådana jämförelser så eftertraktade: en enda pålitlig avvikelse, hur liten som helst, skulle betyda att någon av grundstenarna under hela den moderna fysiken inte håller. Hittills har varje mätning stämt, vilket samtidigt är frustrerande, eftersom obalansen mellan materia och antimateria i universum fortfarande saknar förklaring.' }
    ]
  },
  {
    id: 'magnetiskt-moment',
    term: 'Magnetiskt moment',
    former: ['magnetiskt moment', 'magnetiska momentet', 'magnetiska moment', 'magnetiska momenten', 'magnetisk moment'],
    kort: 'Ett mått på hur kraftig magnet ett föremål eller en partikel är, och åt vilket håll den pekar. Även enskilda elektroner och protoner har ett magnetiskt moment, och att mäta det hör till det mest exakta människan kan göra.',
    relaterade: ['spinn', 'cpt-symmetri', 'penningfalla', 'antimateria'],
    body: [
      { type: 'p', html: 'Håll en kompassnål i ett magnetfält, så vrider den sig tills den pekar längs fältet. Hur hårt den vrids beror på två saker: hur starkt fältet är och hur kraftig magnet nålen själv är. Det senare är nålens magnetiska moment. Det är en vektor, alltså ett tal med en riktning, och riktningen går från sydändan till nordändan genom magneten.' },
      { type: 'p', html: 'Det oväntade är att också enskilda partiklar har ett magnetiskt moment. En elektron eller en proton beter sig som en försvinnande liten stavmagnet, kopplad till partikelns spinn. Någon roterande laddad kula är det inte fråga om, hur gärna bilden än vill infinna sig: spinnet är en egenskap hos partikeln på samma sätt som dess massa och laddning, och den går inte att öka eller stoppa.' },
      { type: 'p', html: 'Att mäta ett magnetiskt moment går till så att partikeln läggs i ett känt magnetfält. Då kostar det olika mycket energi att ha den lilla magneten riktad medhålls eller mothålls, och partikeln kan vippa mellan lägena om den träffas av en radiovåg med precis rätt frekvens. Den frekvensen, jämförd med hur snabbt partikeln varvar runt i samma fält, ger momentet. Metoden är så känslig att elektronens magnetiska moment i dag är känt med ett dussin korrekta decimaler, vilket gör det till en av de noggrannast bestämda storheterna i naturvetenskapen.' }
    ]
  },
  {
    id: 'ultrahogvakuum',
    term: 'Ultrahögvakuum',
    former: ['ultrahögvakuum', 'ultrahögvakuumet', 'ultrahögt vakuum', 'extremt högvakuum', 'högvakuum', 'högvakuumet'],
    kort: 'Ett vakuum så tomt att bara en försvinnande liten rest av gas är kvar: luften omkring oss är ungefär tusen biljoner gånger tätare, eller mer. Det krävs så snart enstaka atomer eller partiklar ska hållas ifred, eftersom en enda krock kan förstöra försöket.',
    relaterade: ['penningfalla', 'antimateria', 'partikelaccelerator', 'supraledare'],
    body: [
      { type: 'p', html: 'Ett vakuum är aldrig alldeles tomt, bara tommare än luft. Trycket i rummet omkring dig är drygt 1000&nbsp;millibar, och varje kubikcentimeter luft rymmer omkring tjugofem triljoner molekyler. En vanlig vakuumpump i ett skollaboratorium tar bort de allra flesta av dem, men de sista procentens procent är svårast, och i ultrahögvakuum talar man om tryck kring 10<sup>−12</sup>&nbsp;millibar och lägre. Då finns bara några tiotusental molekyler kvar per kubikcentimeter.' },
      { type: 'p', html: 'Svårigheten är att gasen inte bara ska sugas ut, den läcker också in inifrån. Metallytor har gas löst i sig och vattenmolekyler fastklibbade på utsidan, och de avger sakta sitt innehåll till kammaren. Därför bakas ultrahögvakuumsystem ofta i flera dygn vid ett par hundra grader, så att ytorna töms medan pumparna går, och därför byggs de av material som avger så lite som möjligt.' },
      { type: 'p', html: 'Ett annat och kraftfullare knep är kyla. Sänks kammarens väggar till några grader över absoluta nollpunkten fryser i praktiken varje gasmolekyl som rör vid dem fast på ytan i stället för att studsa vidare, och väggen blir därmed sin egen pump. Med den metoden nås de allra lägsta trycken som över huvud taget har uppmätts, långt under vad som råder i rymden mellan planeterna. Sådana förhållanden krävs bland annat för att förvara antimateria, som förintas vid minsta kontakt med vanlig materia.' }
    ]
  },
  {
    id: 'magnetsinne',
    term: 'Magnetsinne',
    former: ['magnetsinne', 'magnetsinnet', 'magnetsinnen', 'magnetoreception', 'magnetoreceptionen'],
    kort: 'Förmågan hos djur att uppfatta jordens magnetfält och använda det för att orientera sig. Vilket organ som gör jobbet är fortfarande inte fastslaget för något djur.',
    relaterade: ['radikalparsmekanismen', 'termiskt-brus', 'magnetometer'],
    body: [
      { type: 'p', html: 'Brevduvor, rödhakar, havssköldpaddor, laxar och till och med vissa bakterier hittar rätt med hjälp av jordens magnetfält. Att de gör det är väl belagt: flyttar man en fågel till en bur där magnetfältet vridits åt ett annat håll vänder den sig åt motsvarande håll när det är dags att flyga. Att förklara <em>hur</em> de gör det har däremot visat sig vara ovanligt svårt, och frågan har varit öppen i över femtio år.' },
      { type: 'p', html: 'Svårigheten ligger i att jordfältet är så svagt. Flödestätheten är runt 50 miljondels tesla, ungefär en hundradel av fältet tätt intill en kylskåpsmagnet, och den energi ett sådant fält kan lämna ifrån sig till en molekyl är långt mindre än den energi molekylen ändå skakar omkring med av ren värme. Ett magnetsinne måste alltså plocka fram en signal som i vanlig mening är dränkt. Det utesluter de flesta enkla lösningar, och varje förslag måste räknas igenom innan det tas på allvar.' },
      { type: 'p', html: 'Tre huvudspår diskuteras. Det första är små korn av magnetiska mineral, till exempel magnetit, som skulle vrida sig i fältet som en kompassnål och dra i en nervcell. Det andra är kemi: ljus skapar kortlivade par av molekyler med oparade elektroner, och magnetfältet styr vilken sorts reaktionsprodukt som bildas. Det tredje är elektrisk induktion, där ledande kroppsvätska som rör sig i fältet alstrar en spänning. Vilket av spåren som gäller, och om olika djur löser det olika, är fortfarande inte avgjort.' }
    ]
  },
  {
    id: 'termiskt-brus',
    term: 'Termiskt brus',
    former: ['termiskt brus', 'termiska bruset', 'termiskt bruset', 'värmebrus', 'värmebruset', 'johnsonbrus', 'johnsonbruset', 'johnson-brus', 'johnson-nyquist-brus', 'johnson–nyquist-brus', 'nyquistbrus'],
    kort: 'Den slumpmässiga spänning som uppstår över varje ledare enbart för att den är varm. Den sätter en nedre gräns för hur svaga signaler ett instrument alls kan uppfatta.',
    relaterade: ['skottbrus', 'magnetsinne', 'standardkvantgransen'],
    body: [
      { type: 'p', html: 'Koppla en känslig voltmeter till ett vanligt motstånd som inte är inkopplat till någonting annat. Mätaren visar inte noll. Den visar en liten spänning som hoppar hit och dit utan mönster, och hoppen upphör inte hur länge man än väntar. Orsaken är att laddningarna inne i motståndet aldrig står stilla: de knuffas omkring av materialets värmerörelse, och i varje ögonblick råkar det finnas lite fler åt ena hållet än åt det andra.' },
      { type: 'p', html: 'John B. Johnson vid Bell Labs stötte på detta 1927 när han försökte spåra ett envist sus i förstärkare, och fann att det satt i själva komponenterna. Harry Nyquist förklarade året därpå varför, och gjorde det utan att titta på någon krets alls: han härledde brusets storlek direkt ur termodynamiken. Resultatet blev en av fysikens renaste formler, där brusspänningen växer som roten ur temperaturen, roten ur resistansen och roten ur den bandbredd man lyssnar över.' },
      { type: 'p', html: 'Den praktiska följden är att bruset inte går att bygga bort. En skickligare konstruktör kan sänka det men aldrig få bort det, och de enda verkliga motmedlen är att kyla instrumentet, sänka resistansen eller lyssna över ett smalare frekvensband. Det sista har ett pris: smalare band betyder att mätningen tar längre tid. Därför kyls radioteleskopens förstärkare till några tiotal grader över absoluta nollpunkten, och därför blir varje resonemang om hur ett djur eller ett instrument kan uppfatta en mycket svag signal till slut en jämförelse mot just det här bruset.' }
    ]
  },
  {
    id: 'radikalparsmekanismen',
    term: 'Radikalparsmekanismen',
    former: ['radikalparsmekanismen', 'radikalparsmekanism', 'radikalpar', 'radikalparet', 'radikalparen', 'kryptokrom', 'kryptokromet', 'kryptokromer'],
    kort: 'Den ledande kemiska förklaringen till fåglarnas kompass. Ljus skapar ett par molekyler med varsin oparad elektron, och jordens magnetfält styr vilken produkt reaktionen ger.',
    relaterade: ['magnetsinne', 'spinn', 'termiskt-brus'],
    body: [
      { type: 'p', html: 'När ljus träffar vissa molekyler kan en elektron hoppa över till en granne. Kvar står då två molekyler som var och en har en ensam, oparad elektron. Ett sådant par kallas ett radikalpar, och det lever bara någon miljondels sekund innan det antingen faller tillbaka eller reagerar vidare till något annat. Vilket av de två som sker är inte slumpmässigt, utan avgörs av hur de två elektronernas spinn står i förhållande till varandra.' },
      { type: 'p', html: 'Och där kommer magnetfältet in. Ett spinn är magnetiskt och vrider sig i ett yttre fält, så även ett mycket svagt fält kan ändra takten i hur paret pendlar mellan sina spinntillstånd. Utfallet av reaktionen blir alltså beroende av hur molekylen ligger vänd i förhållande till fältet. Det är ovanligt bland kemiska reaktioner, och det är just det som gör mekanismen intressant: signalen behöver aldrig vara större än värmerörelsen, eftersom fältet inte tillför energi utan bara styr ett val som redan står och väger.' },
      { type: 'p', html: 'Kandidatmolekylen heter kryptokrom och finns i näthinnan hos flyttfåglar. Stöd för idén kommer bland annat från att fåglarnas kompass slutar fungera i mörker och slås ut av mycket svaga radiovågor, vilket passar ett system som bygger på ljus och på spinn. Bevisen är ändå indirekta: ingen har ännu visat hela kedjan från ett radikalpar i ögat till en riktningsupplevelse i hjärnan hos en levande fågel.' }
    ]
  },
  {
    id: 'augereffekten',
    term: 'Augereffekten',
    former: ['augereffekten', 'augereffekt', 'augerelektron', 'augerelektronen', 'augerelektroner', 'augerelektronerna', 'augersönderfall', 'augersönderfallet'],
    kort: 'Ett sätt för en atom att göra sig av med överskottsenergi när ett hål i ett inre elektronskal fylls: i stället för att sända ut en röntgenfoton skjuter atomen ut en av sina egna elektroner.',
    relaterade: ['exciterat-tillstand', 'foton', 'elektronvolt', 'partikelaccelerator'],
    body: [
      { type: 'p', html: 'Elektronerna i en atom sitter i skal, och de innersta är hårdast bundna. Slår röntgenstrålning eller en snabb partikel loss en elektron ur ett inre skal blir det ett tomt hål där. Ett sådant läge är mycket instabilt. Inom några femtosekunder, alltså några miljondelar av en miljarddels sekund, faller en elektron från ett yttre skal ner och fyller hålet. Den elektronen hamnar då på en lägre energinivå, och skillnaden i energi måste ta vägen någonstans.' },
      { type: 'p', html: 'Ett sätt är att atomen sänder ut en röntgenfoton med en energi som är typisk för grundämnet. Sådan strålning finns bland annat i ljuset från ett röntgenrör. Det andra sättet är augereffekten: energin går i stället till en annan elektron i atomen, som skjuts ut. Det liknar en stege där någon hoppar ner ett par pinnbredder och samtidigt knuffar ut en granne ur stegen. Den utskjutna elektronen kallas en augerelektron. För lätta grundämnen som kol, kväve och syre är augereffekten det vanligaste sättet att fylla ett hål i det innersta skalet.' },
      { type: 'p', html: 'Augerelektronens rörelseenergi bestäms av energinivåerna i atomen som den kommer från, inte av strålningen som skapade hålet. Det gör den till ett fingeravtryck. Genom att mäta elektronernas energi kan forskare avgöra vilka grundämnen som finns i ytan på ett material, och i vilket tillstånd atomerna var när hålet fylldes. Effekten är uppkallad efter fransmannen Pierre Auger, som upptäckte den 1923, men Lise Meitner hade beskrivit den redan året innan.' }
    ]
  },
  {
    id: 'attosekund',
    term: 'Attosekund',
    former: ['attosekund', 'attosekunden', 'attosekunder', 'attosekunderna', 'attosekundpuls', 'attosekundpulsen', 'attosekundpulser', 'attosekundpulserna', 'attosekundfysik', 'attosekundfysiken'],
    kort: 'En miljarddels miljarddels sekund. Det är den tidsskala på vilken elektroner rör sig inne i en atom, och den kortaste tid som går att mäta i ett laboratorium i dag.',
    relaterade: ['hogharmonisk-generering', 'laser', 'foton'],
    body: [
      { type: 'p', html: 'En attosekund skrivs 10<sup>−18</sup>&nbsp;sekunder, alltså en etta som ligger arton steg bakom decimaltecknet. Siffran säger ingenting förrän man jämför. Det går lika många attosekunder på en sekund som det går sekunder på drygt trettio miljarder år, mer än dubbelt så lång tid som universum har funnits. På en attosekund hinner ljuset, som annars rör sig sju varv runt jorden på en sekund, förflytta sig ungefär en tredjedels nanometer, alltså knappt så långt som en atom är bred.' },
      { type: 'p', html: 'Varför bry sig om ett så kort ögonblick? Därför att det är precis där elektronerna håller till. En elektron i en väteatoms innersta bana behöver runt 150&nbsp;attosekunder för att ta sig ett varv. Vill man se vad som händer när en atom tar upp ljus, när en kemisk bindning börjar brytas eller när en elektron slits loss, måste bilden tas snabbare än så. Med kamerapulser på femtosekunder, tusen gånger längre, blir allt sådant en utsmetad suddighet.' },
      { type: 'p', html: 'Att göra så korta ljusblixtar går inte med vanliga lasrar, eftersom en puls aldrig kan bli mycket kortare än en enda svängning hos sitt eget ljus. Synligt ljus svänger på ungefär två femtosekunder, så pulsen måste ha mycket kortare våglängd än så. Vägen dit går via ultraviolett ljus och mjuk röntgenstrålning, och just den bedriften belönades med nobelpriset i fysik 2023.' }
    ]
  },
  {
    id: 'absorptionskant',
    term: 'Absorptionskant',
    former: ['absorptionskant', 'absorptionskanten', 'absorptionskanter', 'absorptionskanterna'],
    kort: 'Den energi där ett grundämne plötsligt börjar svälja strålning mycket kraftigare än strax under. Kanten ligger på olika ställen för olika ämnen och fungerar som ett fingeravtryck.',
    relaterade: ['spektrum', 'foton', 'exciterat-tillstand'],
    body: [
      { type: 'p', html: 'Skickar man röntgenstrålning genom en metallfolie och långsamt ökar strålningens energi händer först ingenting dramatiskt: folien släpper igenom ungefär lika mycket hela tiden. Vid en bestämd energi faller genomsläppet plötsligt rakt av. Strax över den punkten sväljer materialet strålningen många gånger kraftigare än strax under. Den branta tröskeln kallas absorptionskant.' },
      { type: 'p', html: 'Orsaken sitter i atomens elektroner. De sitter bundna i skal med bestämda bindningsenergier, och en foton kan bara slå loss en elektron om den bär minst så mycket energi som krävs för att lyfta den. Ligger fotonen strax under tröskeln räcker den inte till, och den passerar. Ligger den strax över öppnas ett helt nytt sätt att bli uppslukad på, och absorptionen skjuter i höjden. Varje skal ger sin egen kant, och eftersom bindningsenergierna skiljer sig mellan grundämnena ligger kanterna på olika energier för olika ämnen.' },
      { type: 'p', html: 'Det gör kanten till ett verktyg. Ställer man in strålningen precis på ett visst ämnes kant blir bilden känslig för just det ämnet och nästan blind för de andra i provet. Samma sak utnyttjas i sjukhusets röntgenbilder, där kontrastmedel med kanter i rätt läge används för att lyfta fram blodkärl, och i materialforskningen, där formen på kanten berättar hur atomens grannar sitter placerade omkring den.' }
    ]
  },
  {
    id: 'frekvenskam',
    term: 'Frekvenskam',
    former: ['frekvenskam', 'frekvenskammen', 'frekvenskammar', 'frekvenskammarna'],
    kort: 'Ljus som inte innehåller alla färger utan bara en rad skarpa, jämnt fördelade frekvenser. Ritar man upp dem ser spektrumet ut som tänderna på en kam.',
    relaterade: ['spektrum', 'laser', 'vaglangd'],
    body: [
      { type: 'p', html: 'Vanligt vitt ljus innehåller en oavbruten blandning av alla våglängder mellan rött och violett. En frekvenskam är motsatsen: den består av tusentals mycket smala toppar som sitter på exakt lika stora avstånd från varandra. Ritar man upp intensiteten mot frekvensen blir bilden en rad lika höga pinnar, och det är den bilden som gett fenomenet sitt namn.' },
      { type: 'p', html: 'Kammar uppstår när ljuset kommer i en regelbunden följd av korta pulser i stället för som en jämn ström. Ju oftare pulserna kommer, desto glesare sitter kamtänderna. Sambandet är exakt, och det är hela poängen: en kam gör om ett tidsavstånd, som går att mäta mycket noggrant med elektronik, till ett frekvensavstånd i ljuset, som annars är nästan omöjligt att mäta direkt. På så vis går det att jämföra en okänd färg med en klockas tickande.' },
      { type: 'p', html: 'Därför sitter frekvenskammar i dag i de mest noggranna klockorna som byggts, i instrument som letar efter små färgförskjutningar i ljuset från avlägsna stjärnor och i mätutrustning som spårar enstaka molekyler i luft. Nackdelen är den andra sidan av samma mynt: behöver man en frekvens som råkar hamna mitt emellan två tänder finns den helt enkelt inte att få.' }
    ]
  },
  {
    id: 'frielektronlaser',
    term: 'Frielektronlaser',
    former: ['frielektronlaser', 'frielektronlasern', 'frielektronlasrar', 'frielektronlasrarna', 'röntgenlaser', 'röntgenlasern', 'röntgenlasrar', 'röntgenlasrarna'],
    kort: 'En anläggning som gör laserliknande röntgenstrålning av en stråle fria elektroner i stället för av ett material. Elektronerna tvingas slingra fram genom en rad magneter och strålar då ifrån sig.',
    relaterade: ['laser', 'partikelaccelerator', 'foton'],
    body: [
      { type: 'p', html: 'En vanlig laser bygger på att atomer eller molekyler i ett material lämnar ifrån sig ljus vid de energier just det ämnet råkar ha. Det sätter en gräns: ingen känd kristall eller gas kan lasa fram hård röntgenstrålning. En frielektronlaser går runt problemet genom att göra sig av med materialet helt och hållet.' },
      { type: 'p', html: 'I stället accelereras elektroner nästan upp till ljusets hastighet i en lång accelerator. Sedan skickas de in i en undulator, en rad magneter med omväxlande riktning som tvingar strålen att slingra sig fram i en flack våglinje. Varje gång banan böjs strålar elektronerna ifrån sig ljus, och eftersom de sedan färdas vidare tillsammans med sitt eget ljus börjar de ordna sig i tunna skivor med exakt en våglängds mellanrum. Då strålar de i takt, och intensiteten växer dramatiskt.' },
      { type: 'p', html: 'Resultatet är extremt korta och extremt ljusstarka röntgenblixtar, tillräckligt starka för att avbilda ett enskilt virus eller en molekyl mitt under en kemisk reaktion. Priset är storleken: anläggningarna är hundratals meter till någon kilometer långa, kostar miljardbelopp och delas av forskargrupper från hela världen, som får söka mättid i konkurrens med varandra.' }
    ]
  },
  {
    id: 'glasovergang',
    term: 'Glasövergång',
    former: ['glasövergång', 'glasövergången', 'glasövergångar', 'glasövergångarna', 'glasövergångstemperatur', 'glasövergångstemperaturen', 'glasig', 'glasigt', 'glasiga', 'amorf', 'amorft', 'amorfa'],
    kort: 'Det förlopp där en vätska stelnar utan att kristallisera: molekylerna behåller vätskans oordning, men rörelsen blir så trög att ämnet beter sig som ett fast material.',
    relaterade: ['underkylning'],
    body: [
      { type: 'p', html: 'De flesta vätskor stelnar genom att kristallisera. Molekylerna hittar varandra, ordnar sig i ett regelbundet mönster och bildar ett fast ämne med en skarp smältpunkt. Kyler man däremot vätskan så fort att molekylerna aldrig hinner ordna sig, eller använder ett ämne där mönstret är svårt att få till, händer något annat: rörelsen blir långsammare och långsammare tills ämnet i praktiken står stilla, fast molekylerna ligger huller om buller precis som i vätskan. Ett sådant material kallas ett glas, och förloppet dit kallas glasövergång.' },
      { type: 'p', html: 'Fönsterglas är det välkända exemplet, men också karameller, många plaster och den seg-hårda ytan på en torkad sockerlösning är glas i den här meningen. Gemensamt för dem är att det inte finns någon inre ordning att hitta med ett mikroskop. Skillnaden mot en vanlig vätska sitter enbart i tempot: en glasbit rör sig också, bara ofattbart långsamt.' },
      { type: 'p', html: 'Därför är glasövergången inte en fasövergång i samma mening som smältning. Is smälter vid 0&nbsp;°C oavsett vem som mäter och hur länge. En glasövergång beror i stället på hur länge man tittar. Blir tiden det tar för en molekyl att flytta sig längre än mättiden ser ämnet stelnat ut, och därför flyttar sig den uppmätta temperaturen beroende på metod. Av samma skäl anges en glasövergång ofta som ett intervall i stället för som ett enda tal.' },
      { type: 'fact', title: 'Kristall eller glas', items: [
        'Kristall: molekylerna ligger i ett regelbundet mönster, ämnet har en bestämd smältpunkt.',
        'Glas: molekylerna ligger oordnat som i vätskan, ämnet mjuknar gradvis i stället för att smälta.',
        'Samma ämne kan ofta bli antingen eller. Vilket det blir avgörs av hur snabbt det kyls.'
      ] }
    ]
  },
  {
    id: 'underkylning',
    term: 'Underkylning',
    former: ['underkylning', 'underkylningen', 'underkyld', 'underkylt', 'underkylda', 'underkylt vatten'],
    kort: 'När en vätska hålls kvar i flytande form under sin egen fryspunkt. Tillståndet är ostadigt: minsta störning kan få hela vätskan att frysa på ett ögonblick.',
    relaterade: ['glasovergang'],
    body: [
      { type: 'p', html: 'Att vatten fryser vid 0&nbsp;°C stämmer inte riktigt. Det är den temperatur där is och vatten kan finnas sida vid sida utan att den ena vinner över den andra. Men för att is ska <em>börja</em> bildas krävs en startpunkt, en liten klump molekyler som råkat lägga sig rätt, eller ett dammkorn eller en repa i kärlet att bygga vidare på. Saknas startpunkten kan vattnet fortsätta vara flytande långt under noll. Då är det underkylt.' },
      { type: 'p', html: 'Det syns i naturen hela tiden. Molnen består till stor del av underkylda vattendroppar, och det är därför flygplan kan få isbeläggning: droppen är flytande ända tills den träffar vingen, och då fryser den omedelbart. Samma sak händer om man tar en oöppnad flaska läsk ur frysen och slår den mot bordet. Slaget ger de första kristallerna en start, och isen växer sedan genom hela flaskan på några sekunder.' },
      { type: 'p', html: 'Ju kallare det blir, desto mindre hjälp behövs. Vid ungefär −41&nbsp;°C bildas kristallerna spontant inne i vattnet, hur rent och stilla det än är. Under den gränsen går det därför inte att hålla kvar vanligt flytande vatten någon längre stund, vilket länge gjort området omöjligt att studera i detalj.' }
    ]
  },
  {
    id: 'tomografi',
    term: 'Tomografi',
    former: ['tomografi', 'tomografin', 'röntgentomografi', 'röntgentomografin', 'neutrontomografi', 'neutrontomografin', 'datortomografi', 'datortomografin'],
    kort: 'En metod att se insidan av ett föremål utan att skära i det. Man tar genomlysningsbilder från många vinklar, och en dator räknar fram hur föremålet ser ut i varje snitt.',
    relaterade: ['neutronspridning', 'kvanttomografi'],
    body: [
      { type: 'p', html: 'En vanlig röntgenbild är en skuggbild. Strålningen går rakt igenom föremålet, och bilden visar hur mycket som stoppades på vägen. Allt som låg i strålens väg läggs ovanpå varandra, ungefär som när man håller upp en hand framför en ficklampa: man ser handens kontur men inte vad som ligger framför eller bakom vad.' },
      { type: 'p', html: 'Tomografi löser det genom att ta många skuggbilder från olika håll, ofta hundratals eller tusentals medan föremålet eller strålkällan vrids ett helt varv. Varje bild säger lite om var det material som dämpar strålningen mest sitter. En dator kombinerar sedan alla bilderna och räknar baklänges fram hur mycket strålning varje liten volymbit i föremålet dämpar. Resultatet blir en hög med snittbilder, som skivor i ett bröd, som kan sättas ihop till en tredimensionell modell. Ordet kommer från grekiskans <em>tomos</em>, skiva.' },
      { type: 'p', html: 'På sjukhuset kallas metoden datortomografi och görs med röntgen. Inom forskningen används även neutroner, som dämpas starkt av väte men tränger igenom många metaller, så att två metoder tillsammans kan visa olika saker i samma prov. Tomografi används för att undersöka fossil, gjutgods, batterier och konstföremål utan att förstöra dem.' }
    ]
  },
  {
    id: 'spallationskalla',
    term: 'Spallationskälla',
    former: ['spallationskälla', 'spallationskällan', 'spallationskällor', 'spallationskällorna', 'spallation', 'spallationen'],
    kort: 'En anläggning som tillverkar neutroner genom att skjuta protoner med mycket hög energi mot ett mål av tung metall, så att neutroner slås loss ur atomkärnorna.',
    relaterade: ['neutronspridning'],
    body: [
      { type: 'p', html: 'Neutroner är användbara för att undersöka material, men de är svåra att få tag på. De sitter hårt bundna i atomkärnorna, och fria neutroner sönderfaller efter i genomsnitt knappt en kvart. De måste alltså tillverkas på plats. Starka neutronstrålar för forskning kommer från forskningsreaktorer eller spallationskällor.' },
      { type: 'p', html: 'I en spallationskälla accelereras protoner till mycket hög fart och skjuts in i ett mål av en tung metall, till exempel bly, volfram eller kvicksilver. När en proton träffar en tung atomkärna slår den sönder den delvis, ungefär som en biljardkula som slår isär en hög kulor, och tio eller fler neutroner flyger ut. Ordet kommer från engelskans <em>spall</em>, flisa.' },
      { type: 'p', html: 'De utslagna neutronerna är alldeles för snabba för att vara användbara och bromsas därför in i en moderator, till exempel vatten, tungt vatten eller flytande väte, där de stöter mot lätta atomkärnor tills deras fart motsvarar moderatorns temperatur. Sedan leds de ut till mätstationer runt målet. I Lund byggs European Spallation Source (ESS), som ska bli en av världens kraftigaste neutronkällor.' }
    ]
  },
  {
    id: 'koristoder',
    term: 'Koristoder',
    former: ['koristoder', 'koristoderna', 'koristod', 'koristoden'],
    kort: 'En utdöd grupp reptiler som levde i sötvatten från juraperioden tills för omkring 10 miljoner år sedan, och alltså överlevde de icke-flygande dinosaurierna.',
    relaterade: ['tomografi'],
    body: [
      { type: 'p', html: 'Koristoderna (latin Choristodera) var reptiler som levde i och vid sjöar och floder på norra halvklotet. Vissa var små och liknade ödlor, andra hade lång hals och simmade, och de största såg ut som smala krokodiler med lång nos. De är varken krokodiler, ödlor eller dinosaurier, utan en egen gren.' },
      { type: 'p', html: 'Gruppen dök upp under juraperioden, kanske redan under trias, och fanns kvar tills för omkring 10&nbsp;miljoner år sedan. När asteroiden slog ned för 66&nbsp;miljoner år sedan och de icke-flygande dinosaurierna dog ut klarade sig koristoderna. Ett skäl kan vara att livet i sötvatten skyddade dem bättre än livet på land.' },
      { type: 'p', html: 'Var de hör hemma i reptilernas släktträd är fortfarande omdiskuterat. Kronreptilerna är den grupp som omfattar den senaste gemensamma förfadern till alla nu levande reptiler och alla dess ättlingar, även utdöda som dinosaurierna, och frågan är om koristoderna hör till den gruppen eller grenade av tidigare. Fossilen är ofta söndriga, så varje nytt skelett där benen sitter ihop kan flytta grenen.' }
    ]
  },
  {
    id: 'neutronspridning',
    term: 'Neutronspridning',
    former: ['neutronspridning', 'neutronspridningen', 'neutroninstrument', 'neutroninstrumentet', 'neutronstråle', 'neutronstrålen'],
    kort: 'En metod där en stråle av neutroner skickas genom ett prov och avslöjar både var atomerna sitter och hur de rör sig, utifrån hur neutronerna studsar.',
    body: [
      { type: 'p', html: 'Röntgenstrålning är det vanligaste sättet att se hur atomer sitter i ett material, men den har en svaghet. Röntgen sprids mot elektronerna, så ju fler elektroner en atom har, desto tydligare syns den. Väte, som bara har en enda elektron, blir därför nästan osynligt. Det är ett hårt slag för alla som vill studera vatten, plaster eller biologiska material, där väte är den allra vanligaste atomen.' },
      { type: 'p', html: 'Neutroner fungerar tvärtom. En neutron är oladdad och bryr sig inte om elektronmolnet alls, utan sprids mot atomkärnan. Hur kraftigt den sprids följer inget enkelt mönster längs det periodiska systemet, och råkar bli ovanligt starkt just för väte. Ett vattenprov lyser alltså upp i en neutronmätning.' },
      { type: 'p', html: 'Det finns ett trick till. Väte har en tyngre variant, deuterium, med en neutron extra i kärnan. Kemiskt beter den sig nästan likadant, men den sprider neutroner på ett helt annat sätt. Byter man ut vätet i en del av provet mot deuterium går det därför att göra just den delen osynlig och se resten för sig. Studerar man vatten instängt i ett annat material kan man på så vis mäta enbart vattnets rörelser. Neutronerna kommer från en forskningsreaktor eller en så kallad spallationskälla, och eftersom sådana anläggningar är stora och få till antalet reser forskare från hela världen dit för att mäta.' }
    ]
  },
  {
    id: 'matproblemet',
    term: 'Mätproblemet',
    former: ['mätproblemet', 'mätproblem', 'mätproblemen'],
    kort: 'Frågan om varför en mätning bara ger ett enda svar, trots att kvantmekanikens ekvation beskriver alla möjligheter samtidigt. Ingen är överens om var övergången sker, eller vad som orsakar den.',
    relaterade: ['superposition', 'dekoherens', 'vagfunktion', 'kvantmekanik'],
    body: [
      { type: 'p', html: 'Kvantmekaniken har två helt olika regler för hur ett system får ändra sig. Så länge ingen tittar utvecklas vågfunktionen mjukt och förutsägbart enligt Schrödingerekvationen, och alla möjligheter finns kvar sida vid sida. Men i samma ögonblick som något mäts händer det andra: ett av alternativen blir verklighet och de övriga försvinner, slumpmässigt och ögonblickligen. Mätproblemet är frågan om vad den andra regeln egentligen beskriver. Ekvationen säger nämligen ingenting om när en mätning ska anses ha ägt rum.' },
      { type: 'p', html: 'Det är inte ett filosofiskt påhitt utan ett verkligt hål i teorin. Ett mätinstrument består av atomer, och atomer lyder kvantmekanik. Räknar man igenom instrumentet som det fysikaliska system det är får man ett instrument i superposition, med visaren på flera värden på en gång. Något i steget från det lilla till det stora måste alltså skilja sig, men Schrödingerekvationen innehåller ingen sådan gräns. Erwin Schrödinger själv gjorde poängen med sin katt: om kvantmekaniken gäller rakt upp och ner borde en katt i en låda kunna vara både död och levande.' },
      { type: 'p', html: 'Förslagen till lösning är flera, och de går åt olika håll. Dekoherens förklarar varför superpositionen inte syns: upplysningen om tillståndet läcker ut i omgivningen så snabbt för stora föremål att inga kvanteffekter går att mäta. Andra menar att teorin måste ändras, och lägger till en liten slumpmässig störning som faktiskt fäller avgörandet, ibland med gravitationen som orsak. Sådana tillägg går att pröva i laboratorium, och flera av dem har redan uteslutits. En tredje linje menar att inget alternativ försvinner alls. Någon uppgörelse är inte i sikte.' }
    ]
  },
  {
    id: 'kollapsmodell',
    term: 'Kollapsmodell',
    former: ['kollapsmodell', 'kollapsmodellen', 'kollapsmodeller', 'kollapsmodellerna', 'spontan kollaps', 'spontan kollapsmodell', 'spontana kollapsmodeller', 'kollapsteori', 'kollapsteorier'],
    kort: 'En teori som ändrar i kvantmekaniken genom att lägga till en liten slumpmässig störning, så att superpositioner faller ihop av sig själva. Ju tyngre föremålet är, desto snabbare går det.',
    relaterade: ['matproblemet', 'superposition', 'dekoherens', 'vagfunktion'],
    body: [
      { type: 'p', html: 'De flesta försöken att bli av med mätproblemet tolkar om kvantmekaniken. Kollapsmodellerna gör något djärvare: de ändrar den. Till Schrödingerekvationen läggs en term som skakar systemet slumpmässigt, hela tiden och överallt, och den skakningen driver varje vågfunktion mot ett bestämt läge i rummet. Mätningen får därmed ingen särställning. Det som händer när en visare slår ut är samma sak som hela tiden pågår, bara mycket snabbare.' },
      { type: 'p', html: 'Nyckeln är att effekten växer med massan. En ensam atom påverkas så sällan att den lugnt kan gå genom två spalter samtidigt, medan ett dammkorn innehåller så många partiklar att superpositionen är utsuddad på långt under en miljondels sekund. En katt har aldrig en chans. På så sätt behåller modellerna kvantmekanikens alla lyckade förutsägelser för små system och ger samtidigt en vanlig, klassisk värld i stor skala.' },
      { type: 'p', html: 'Det fina är att tillägget inte kan göras spårlöst. Störningen rycker i laddade partiklar, och en laddning som accelereras sänder ut elektromagnetisk strålning, så materia borde stråla mycket svagt utan att någon tillför energi. Sådan strålning söks i djupt nedgrävda detektorer, där bakgrunden är låg nog att räkna enstaka fotoner, och varje gång ingenting hittas krymper området där modellerna får finnas. Några varianter är redan uteslutna helt. De mest kända förslagen kallas GRW, CSL och Diósi–Penrose, där det sista pekar ut gravitationen som orsak.' }
    ]
  },
  {
    id: 'bromsstralning',
    term: 'Bromsstrålning',
    former: ['bromsstrålning', 'bromsstrålningen', 'bremsstrahlung'],
    kort: 'Strålningen som bildas när en snabb laddad partikel bromsas eller böjs av, oftast av en atomkärna. Det är den som ger röntgenrörets breda strålning.',
    relaterade: ['karakteristisk-rontgenstralning', 'gammastralning', 'foton', 'elementarladdning'],
    body: [
      { type: 'p', html: 'En laddning som rör sig med konstant hastighet strålar inte. Ändrar den däremot fart eller riktning sänder den ut elektromagnetisk strålning, och energin till strålningen tas ur partikelns egen rörelseenergi. Namnet är en översättning av tyskans <em>Bremsstrahlung</em> och säger precis vad som sker: partikeln bromsas, och det den tappar kommer ut som ljus.' },
      { type: 'p', html: 'Vanligast uppstår den när elektroner med hög fart träffar ett material. Elektronen passerar nära en atomkärna, dras ur kurs av kärnans laddning och kastar i väg en foton. Hur kraftigt den böjs av är slumpens sak, så fotonerna får alla möjliga energier upp till ett tak: det taket nås när en elektron lämnar ifrån sig hela sin rörelseenergi i en enda smäll. Därför blir bromsstrålningen ett brett, sammanhängande spektrum, till skillnad från de skarpa linjer som uppstår när elektroner byter plats inne i atomen.' },
      { type: 'p', html: 'Tunga kärnor böjer av kraftigare, och därför görs anoden i ett röntgenrör av volfram. Av samma skäl görs strålskydd mot snabba elektroner hellre av plast eller aluminium än av bly: i ett tungt ämne blir bromsstrålningen så kraftig att skyddet i sig blir en strålkälla. I känsliga mätningar djupt under jord är den ett återkommande bekymmer, eftersom ett tjockt blyhölje som ska stänga ute strålning samtidigt bildar egen bromsstrålning inifrån.' }
    ]
  },
  {
    id: 'masscentrum',
    term: 'Masscentrum',
    former: ['masscentrum', 'masscentrumet', 'masscentrumsatsen', 'tyngdpunktsrörelse'],
    kort: 'Den punkt där ett föremåls eller ett systems massa kan tänkas samlad. Punkten rör sig som om alla yttre krafter angrep just där, oavsett hur delarna inuti rör sig.',
    relaterade: ['rorelsemangd', 'impuls'],
    body: [
      { type: 'p', html: 'Kasta en skiftnyckel över ett rum och den snurrar och slår runt på ett rörigt sätt. Men en enda punkt i nyckeln följer en prydlig kastbana, precis som en boll skulle ha gjort. Den punkten är masscentrum. Den ligger där massan balanserar åt alla håll: hos en jämntjock stav mitt på, hos en hammare långt ut mot huvudet, och hos en böjd kropp kan den till och med hamna i luften utanför själva kroppen.' },
      { type: 'p', html: 'Det användbara är en regel som brukar kallas masscentrumsatsen: masscentrum accelererar bara av krafter utifrån. Krafter som delarna i ett system utövar på varandra, inre krafter, tar alltid ut varandra parvis och kan därför inte flytta punkten. En simmare som skjuter ifrån bassängkanten kommer i väg, för kanten trycker tillbaka utifrån. Samma simmare kan vifta hur mycket som helst med armarna mitt i ett hopp utan att ändra kroppens bana det minsta.' },
      { type: 'p', html: 'Att inre krafter inte kan flytta masscentrum betyder däremot inte att de är verkningslösa. De kan flytta om rörelsen mellan delarna: en del kan skjutas framåt om en annan skjuts bakåt lika mycket. Därför kan en människa som kastar sig framåt i ett redskap få redskapet att röra sig, och därför kan en katt som faller vrida sig rätt i luften utan att någonsin ändra den bana masscentrum följer.' }
    ]
  },
  {
    id: 'rorelsemangd',
    term: 'Rörelsemängd',
    former: ['rörelsemängd', 'rörelsemängden', 'rörelsemängder'],
    kort: 'Massan gånger hastigheten. Storheten beskriver hur svårt något är att stoppa, och i ett system som inget yttre påverkar kan den bara flyttas mellan delarna, aldrig försvinna.',
    relaterade: ['impuls', 'masscentrum', 'rorelsemangdsmoment'],
    body: [
      { type: 'p', html: 'En rullande kundvagn och en rullande lastbil kan ha samma fart och ändå vara olika svåra att stoppa. Skillnaden ligger i rörelsemängden, som är massan multiplicerad med hastigheten. Den har en riktning, precis som hastigheten: en kropp som rör sig åt vänster har en rörelsemängd som pekar åt vänster, och två lika stora rörelsemängder åt motsatta håll summerar till noll.' },
      { type: 'p', html: 'Det som gör storheten så användbar är att den är bevarad. I ett system som ingen yttre kraft verkar på är summan av delarnas rörelsemängd densamma före och efter vad som än händer inuti. Två biljardbollar kan krocka hur trassligt som helst, men lägger man ihop bollarnas rörelsemängder efteråt får man exakt samma sak som före krocken. Det gäller också när delarna deformeras eller fastnar i varandra, till skillnad från rörelseenergin, som ofta delvis blir värme.' },
      { type: 'p', html: 'Bevarandet är det som gör raketer och rekyler begripliga. Gasen som kastas bakåt bär en rörelsemängd bakåt, och för att summan ska hålla sig oförändrad måste raketen få lika mycket framåt. Samma bokföring förklarar varför ett gevär stöter mot axeln, varför en person som hoppar ur en båt skjuter båten åt andra hållet, och hur fysiker kan räkna ut vad som hände i en partikelkollision de aldrig såg, enbart utifrån vad som kom ut ur den.' }
    ]
  },
  {
    id: 'impuls',
    term: 'Impuls',
    former: ['impuls', 'impulsen', 'impulser', 'kraftimpuls', 'kraftimpulsen'],
    kort: 'En krafts verkan under en viss tid, alltså kraften multiplicerad med hur länge den verkar. Impulsen är exakt lika stor som den förändring av rörelsemängden den ger upphov till.',
    relaterade: ['rorelsemangd', 'masscentrum'],
    body: [
      { type: 'p', html: 'Att en kraft ändrar ett föremåls rörelse säger inte hela historien, för det spelar roll hur länge kraften får hålla på. En liten kraft under lång tid kan ge samma resultat som en stor kraft under kort tid. Produkten av de två, kraften gånger tiden, kallas impuls, och den är precis så stor som den förändring av rörelsemängden som blir följden.' },
      { type: 'p', html: 'Det är den regeln som gör krockkuddar, hjälmar och mjuka landningsmattor begripliga. En kropp som ska stoppas från en viss fart har en bestämd rörelsemängd som måste bort, och den mängden går inte att pruta på. Det enda som går att ändra är tiden. Töjs inbromsningen ut från hundradelar till tiondelar av en sekund blir kraften bara en tiondel så stor, och det är skillnaden mellan ett blåmärke och ett brott. Av samma skäl böjer en gymnast på knäna i landningen och en fotbollsspelare drar tillbaka foten när bollen tas emot.' },
      { type: 'p', html: 'Resonemanget fungerar också baklänges. Vill någon ge något en stor rörelsemängd på kort tid krävs en stor kraft, och det är precis vad som händer när en tung kropp bromsas hastigt mot ett redskap: all den rörelsemängd som försvinner ur kroppen måste lämnas över, och ju snabbare inbromsningen sker, desto hårdare blir knuffen.' }
    ]
  },
  {
    id: 'brytningsindex',
    term: 'Brytningsindex',
    former: ['brytningsindex', 'brytningsindexet'],
    kort: 'Ett tal som talar om hur mycket långsammare ljuset går i ett material än i tomrum, och därmed hur kraftigt ljuset böjs av när det går in i materialet.',
    relaterade: ['optisk-fiber'],
    body: [
      { type: 'p', html: 'Stick ner en sked i ett glas vatten och titta från sidan. Skeden ser bruten ut vid vattenytan. Det beror inte på skeden utan på ljuset: när en stråle går snett från luft in i vatten byter den riktning. Hur kraftigt den böjs bestäms av ett enda tal för varje material, brytningsindex.' },
      { type: 'p', html: 'Talet är helt enkelt ljusets hastighet i tomrum delad med ljusets hastighet i materialet. I vakuum är det alltså exakt 1, i luft 1,0003, i vatten 1,33 och i vanligt glas omkring 1,5. Diamant har höga 2,42, och det är just därför en diamant gnistrar så: ljuset bryts kraftigt och blir dessutom lätt fångat inuti stenen.' },
      { type: 'p', html: 'Brytningsindex avgör också hur mycket av ljuset som kastas tillbaka i stället för att gå igenom. Ju större skillnaden är mellan de två materialen vid en gränsyta, desto mer reflekteras. Skillnaden mellan luft och glas är liten, och därför ser en fönsterruta genomskinlig ut. Men staplar man tillräckligt många gränsytor på varandra, som i ett skum eller i snö, hinner ljuset kastas tillbaka om och om igen tills materialet ser vitt ut.' },
      { type: 'fact', title: 'Några värden', items: [
        'Vakuum: exakt 1',
        'Luft: 1,0003',
        'Vatten: 1,33',
        'Fönsterglas: omkring 1,5',
        'Diamant: 2,42'
      ] }
    ]
  },
  {
    id: 'fotolitografi',
    term: 'Fotolitografi',
    former: ['fotolitografi', 'fotolitografin', 'litografi', 'litografin'],
    kort: 'En tillverkningsmetod där ett mönster ritas med ljus i ett ljuskänsligt skikt, i stället för att fräsas eller tryckas fram mekaniskt. Den ligger bakom nästan alla datorchip.',
    body: [
      { type: 'p', html: 'Ett modernt datorchip rymmer tiotals miljarder komponenter på en yta mindre än en frimärksbild. Ingen maskin i världen kan fräsa fram något så litet med ett verktyg. I stället ritas mönstret med ljus.' },
      { type: 'p', html: 'Metoden kallas fotolitografi och påminner om gammaldags fotografi. Ytan täcks med ett ljuskänsligt skikt, en fotoresist. Genom en mask lyser man sedan ett skarpt mönster på skiktet, och ljuset ändrar de träffade områdenas kemiska egenskaper. När ytan därefter sköljs i ett framkallningsmedel löses antingen de belysta eller de obelysta delarna bort, och mönstret står kvar som en mall för nästa steg.' },
      { type: 'p', html: 'Hur små detaljer som går att rita sätts av ljusets våglängd: ett mönster kan aldrig bli mycket finare än den våg som ritar det. Därför har industrin flyttat sig från synligt ljus till ultraviolett och vidare till extremt ultraviolett strålning med en våglängd på bara 13,5&nbsp;nm. Samma grundidé används numera långt utanför elektroniken, bland annat för att ge ytor mönstrade optiska egenskaper.' }
    ]
  },
  {
    id: 'naturlig-linjebredd',
    term: 'Naturlig linjebredd',
    former: ['naturlig linjebredd', 'naturliga linjebredden', 'linjebredd', 'linjebredden', 'linjebredder', 'linjebredderna'],
    kort: 'Att en spektrallinje aldrig är oändligt smal, utan har en bredd som bestäms av hur länge atomens tillstånd hinner finnas till. Kort livstid ger bred linje.',
    relaterade: ['spektroskopi', 'obestamdhetsrelationen', 'exciterat-tillstand', 'foton'],
    body: [
      { type: 'p', html: 'I en spektrumbild ser varje linje ut som ett tunt streck, som om atomen sände ut ljus med exakt en enda energi. Så är det inte. Mäter man tillräckligt noga visar sig varje linje ha en bredd: fotonerna kommer ut med energier som ligger samlade kring ett mittvärde, men inte alla på precis samma tal. Den bredden går inte att mäta bort med bättre instrument, för den sitter i atomen och inte i mätaren. Därför kallas den den naturliga linjebredden.' },
      { type: 'p', html: 'Orsaken är att det tillstånd fotonen kommer ifrån inte lever för evigt. En atom som blivit av med en elektron eller fått en elektron lyft till en högre nivå faller tillbaka efter en viss tid, och ju kortare den tiden är, desto sämre bestämd är tillståndets energi. Sambandet är Heisenbergs obestämdhetsrelation i sin tidsform: produkten av energiosäkerheten och livstiden kan inte bli mindre än ungefär den reducerade Plancks konstant. Ett långlivat tillstånd ger alltså en knivskarp linje, ett kortlivat en bred.' },
      { type: 'p', html: 'Skillnaderna är enorma. En elektron som faller ner mellan två yttre nivåer i en natriumatom dröjer några miljarddels sekunder, och natriumlinjen blir därför smal som ett hårstrå. En lucka i det innersta elektronskalet hos ett tungt grundämne fylls i stället igen på några miljarddels miljarddels sekunder, och då blir linjen bred nog att synas som en tydlig kulle i ett spektrum. Eftersom bredden och livstiden hänger ihop så direkt är en uppmätt linjebredd i praktiken ett stoppur för processer som är alldeles för snabba för att klockas på något annat sätt.' },
      { type: 'p', html: 'Utöver den naturliga bredden finns bredning som beror på omgivningen: atomerna rör sig och ger dopplerskift åt olika håll, de krockar med varandra, och elektriska och magnetiska fält skjuver isär nivåerna. Sådan bredning går att minska genom att kyla gasen eller göra provet tunnare. Den naturliga bredden blir kvar hur mycket man än städar.' }
    ]
  },
  {
    id: 'karakteristisk-rontgenstralning',
    term: 'Karakteristisk röntgenstrålning',
    former: ['karakteristisk röntgenstrålning', 'karakteristiska röntgenstrålningen', 'röntgenlinje', 'röntgenlinjen', 'röntgenlinjer', 'röntgenlinjerna', 'röntgenfluorescens', 'röntgenfluorescensen'],
    kort: 'Det röntgenljus en atom sänder ut när en lucka i ett inre elektronskal fylls igen. Våglängderna är olika för varje grundämne och fungerar som ett fingeravtryck.',
    relaterade: ['foton', 'spektroskopi', 'naturlig-linjebredd', 'elektronvolt', 'orbital'],
    body: [
      { type: 'p', html: 'Atomens elektroner ligger i skal, och de innersta är hårdast bundna. Slår man loss en av dem, till exempel med en snabb elektron eller en energirik foton, uppstår en lucka på en plats där naturen ogärna lämnar tomrum. En elektron från ett skal längre ut faller nästan omedelbart ner och fyller igen den, och eftersom den då hamnar i ett lägre energitillstånd måste mellanskillnaden lämna atomen. Oftast gör den det som en enda foton.' },
      { type: 'p', html: 'Den fotonen har en energi som är helt bestämd av vilket grundämne det är, eftersom skalens energier beror på hur många protoner kärnan har. Därför kallas strålningen karakteristisk: den är karakteristisk för ämnet. Linjerna namnges efter vilket skal luckan satt i och hur långt bort elektronen kom ifrån. Faller elektronen från skalet närmast utanför det innersta heter linjen Kα, kommer den ett skal längre ut heter den Kβ.' },
      { type: 'p', html: 'Energin växer kraftigt med grundämnets storlek. Hos aluminium ligger Kα-linjen kring 1,5&nbsp;keV, hos järn kring 6,4&nbsp;keV och hos uran över 98&nbsp;keV. Det gör metoden användbar: belyser man ett okänt föremål med röntgen och mäter vilka linjer som kommer tillbaka går det att räkna upp vilka grundämnen som finns i det, och ungefär hur mycket. Tekniken heter röntgenfluorescens och används för att analysera konstverk utan att skrapa på dem, sortera metallskrot, leta mineral i fält och kontrollera vad ett prov av kärnbränsle innehåller.' }
    ]
  },
  {
    id: 'mikrokalorimeter',
    term: 'Mikrokalorimeter',
    former: ['mikrokalorimeter', 'mikrokalorimetern', 'mikrokalorimetrar', 'mikrokalorimetrarna', 'transition-edge-sensor', 'transition-edge-sensorn', 'transition-edge-sensorer', 'transition-edge-sensorerna'],
    kort: 'En strålningsdetektor som i grunden är en mycket liten, mycket kall termometer: den mäter hur mycket varmare en metallbit blir när en enda foton absorberas i den.',
    relaterade: ['supraledare', 'absoluta-nollpunkten', 'foton', 'gammastralning', 'squid'],
    body: [
      { type: 'p', html: 'De flesta strålningsdetektorer räknar laddning. En foton slår loss elektroner i en halvledarkristall, och ur den laddningspuls som uppstår räknas fotonens energi fram. Metoden är beprövad men trubbig, eftersom antalet frigjorda laddningar varierar slumpmässigt från gång till gång. En mikrokalorimeter gör i stället något mycket enklare i princip: den mäter värme. Fotonen fastnar i en liten absorbator, absorbatorn blir en aning varmare, och temperaturhöjningen är direkt proportionell mot fotonens energi.' },
      { type: 'p', html: 'För att det ska fungera måste två saker gälla. Absorbatorn måste vara mycket liten, annars blir uppvärmningen försvinnande liten, och den måste vara mycket kall, annars dränks signalen i den värmerörelse som redan finns. Därför körs sådana detektorer en bråkdel av en grad över absoluta nollpunkten, i kylmaskiner som fyller ett halvt rum. Den vanligaste varianten kallas transition-edge-sensor och använder en tunn supraledande film som hålls precis i omslaget mellan supraledande och vanligt metalliskt tillstånd. Där ändras resistansen så brant med temperaturen att den lilla uppvärmningen från en enda foton ger ett kraftigt och lättläst utslag.' },
      { type: 'p', html: 'Priset är att varje sensor är liten och därför fångar få fotoner, så i praktiken kopplas hundratals ihop till ett fält som arbetar parallellt. Vinsten är skärpan: en mikrokalorimeter har tiotals gånger bättre energiupplösning än en kyld halvledardetektor och kan därför skilja på energier som halvledaren ser som en enda. Det gör dem oumbärliga där spektrumet är trångt, till exempel när röntgenljus från olika grundämnen ligger ovanpå gammalinjer från atomkärnor, och de används också i rymdteleskop för röntgenastronomi och i jakten på mycket sällsynta sönderfall.' }
    ]
  },
  {
    id: 'brottmekanik',
    term: 'Brottmekanik',
    former: ['brottmekanik', 'brottmekaniken', 'brottmekanisk', 'brottmekaniska', 'brottenergi', 'brottenergin', 'brottseghet', 'brottsegheten'],
    kort: 'Läran om hur sprickor uppstår och breder ut sig i ett material. Den räknar inte på hur stark en kropp är i genomsnitt, utan på vad som händer vid spetsen av en enda spricka.',
    relaterade: ['griffithlangden', 'rayleighvag'],
    body: [
      { type: 'p', html: 'Om man räknar ut hur starkt ett material borde vara utifrån hur hårt atomerna sitter ihop, får man ett tal som ligger tiotals eller hundratals gånger över vad en verklig bit av samma material tål. Skillnaden sitter i defekterna. En repa, en luftbubbla eller en osynlig ojämnhet i ytan koncentrerar dragningen till en enda liten punkt, och det är där brottet börjar. Brottmekaniken är den gren av fysiken som räknar på just detta: inte på materialet i stort, utan på vad som händer vid spetsen av en spricka.' },
      { type: 'p', html: 'Kärnan är ett energiresonemang. När en spricka växer ett litet steg frigörs den elastiska energi som var lagrad i materialet omkring den, ungefär som när en spänd fjäder får slappna av. Samtidigt kostar steget energi, för det ska skapas två nya ytor där materialet förut satt ihop. Den kostnaden per ytenhet kallas brottenergi och är en materialegenskap: hos glas är den låg, hos gummi och seg metall är den hög. Sprickan går vidare av sig själv först när det som frigörs minst täcker det som kostar.' },
      { type: 'p', html: 'Materialen brukar delas in efter vad som händer i den lilla zonen framför sprickspetsen. I ett sprött material, som glas eller en keramik, ger materialet vika nästan omedelbart och sprickan far i väg. I ett segt material, som de flesta metaller, deformeras området framför spetsen först plastiskt och slukar då stora mängder energi, vilket bromsar eller stoppar sprickan. Det är därför en stålbalk böjer sig innan den brister medan en glasruta bara går av — och därför brottmekaniken behövs för allt från flygplansvingar till kylskåpsdörrar av glas.' }
    ]
  },
  {
    id: 'griffithlangden',
    term: 'Griffithlängden',
    former: ['griffithlängden', 'griffithlängd', 'griffithlängder', 'griffiths kriterium', 'griffiths villkor'],
    kort: 'Den kritiska spricklängd där ett brott slår om från stabilt till självgående. Är sprickan kortare står den still, är den längre skenar den i väg genom materialet.',
    relaterade: ['brottmekanik', 'rayleighvag'],
    body: [
      { type: 'p', html: 'Alan Arnold Griffith undersökte i början av 1920-talet varför glas är så mycket svagare i verkligheten än på papperet. Han fann att tunna glasfibrer tål betydligt mer dragning än tjocka stavar av exakt samma glas, och drog slutsatsen att hållfastheten sitter i defekterna snarare än i materialet. I en tunn fiber finns helt enkelt färre och mindre repor att starta ett brott ifrån.' },
      { type: 'p', html: 'Ur det resonemanget faller en kritisk längd. Ju längre en spricka är, desto mer lagrad energi frigör varje nytt steg framåt — men kostnaden för att skapa ny yta är densamma hela vägen. Vid en viss längd hinner vinsten i kapp kostnaden, och därefter driver sprickan sig själv. Den längden kallas Griffithlängden. Den blir kortare ju hårdare materialet dras i, och längre ju mer energi det kostar att spräcka materialet.' },
      { type: 'p', html: 'Sambandet förklarar en rad vardagliga saker. En liten repa i kanten av en glasruta gör den mycket lättare att knäcka, eftersom repan redan är en färdig start. Ett hål borrat i änden av en spricka i en plåt kan stoppa den, eftersom hålet sprider ut dragningen i stället för att samla den i en spets. Och glas som ska tåla mycket härdas, vilket lägger materialets yta i tryck så att repor i den hålls ihop i stället för att dras isär.' }
    ]
  },
  {
    id: 'rayleighvag',
    term: 'Rayleighvåg',
    former: ['rayleighvåg', 'rayleighvågen', 'rayleighvågor', 'rayleighvågorna', 'rayleighhastigheten', 'ytvåg', 'ytvågen', 'ytvågor', 'ytvågorna'],
    kort: 'En våg som färdas längs ytan på ett fast material och dör bort på djupet. Den sätter den övre hastighetsgränsen för hur fort en spricka kan gå, och den är den mest förödande vågtypen vid ett jordskalv.',
    relaterade: ['brottmekanik', 'griffithlangden', 'chockvag'],
    body: [
      { type: 'p', html: 'Slå på ytan av ett fast föremål och en del av störningen färdas rakt igenom kroppen, medan en del kryper längs ytan. Den senare är en ytvåg, och den vanligaste sorten beskrevs 1885 av lord Rayleigh. I den rör sig materialpartiklarna i små ellipser, alltså både upp och ner och fram och tillbaka, och rörelsen klingar av snabbt nedåt: en bit under ytan märks nästan ingenting. Rayleighvågen är något långsammare än den tvärgående vågen inne i materialet, ungefär nittio procent av dess hastighet.' },
      { type: 'p', html: 'Att vågen håller sig vid ytan gör den farlig. När ett jordskalv har inträffat är det de snabba vågorna genom berget som kommer först, men det är ytvågorna som anländer sist och gör mest skada, eftersom deras energi hålls kvar i det tunna skikt där husen står. Samma vågtyp används med omvänt syfte inom materialprovning, där en ytvåg skickas längs en svets eller en axel för att leta efter sprickor utan att något behöver tas isär.' },
      { type: 'p', html: 'Rayleighvågen sätter också en fartgräns i brottmekaniken. En spricka som far genom ett sprött material drivs framåt av att spänningen omfördelas framför spetsen, och den omfördelningen kan i sin tur inte gå fortare än materialets egna vågor. Därför kan en spricka i teorin aldrig överskrida ytvågens hastighet, och i praktiken stannar den ofta betydligt under. I glas ligger gränsen på flera kilometer i sekunden, medan den i en mjuk gel bara är några meter i sekunden — vilket är hela skälet till att brottförsök gärna görs i gel, där förloppet går att filma.' }
    ]
  },
  {
    id: 'dubbelspaltforsoket',
    term: 'Dubbelspaltförsöket',
    former: ['dubbelspaltförsöket', 'dubbelspaltförsök', 'dubbelspaltförsöken', 'dubbelspalt', 'dubbelspalten', 'dubbelspalter', 'dubbelspaltinterferens'],
    kort: 'Försöket där en stråle får passera två smala springor och bildar ett mönster av ljusa och mörka ränder bakom dem. Ränderna visar att strålen är en våg, och de uppträder även när partiklarna skickas fram en och en.',
    relaterade: ['interferens', 'vaglangd', 'vagfunktion', 'kvantmekanik'],
    body: [
      { type: 'p', html: 'Skicka ljus mot en skärm med två smala springor bredvid varandra, och fånga upp det som kommer igenom på en vägg bakom. Med partiklar skulle man vänta sig två ljusa fläckar, en rakt bakom varje springa. I stället bildas en hel rad av ljusa och mörka ränder, som breder ut sig långt utanför springorna. Thomas Young visade detta i början av 1800-talet, och det blev avgörande för att ljus uppfattas som en våg.' },
      { type: 'p', html: 'Ränderna kommer av att vågen tar båda vägarna samtidigt. Från varje springa breder en våg ut sig, och de två vågorna möts på vägen fram till väggen. Där de kommer i takt förstärker de varandra och det blir ljust; där den enas berg möter den andras dal släcker de varandra och det blir mörkt. Hur långt det är mellan ränderna beror på våglängden och på avståndet mellan springorna: ju tätare springor, desto bredare isär hamnar ränderna.' },
      { type: 'p', html: 'Det märkliga upptäcktes långt senare. Samma mönster växer fram om man byter ljuset mot elektroner och skickar iväg dem en i taget, med lång tid emellan. Varje elektron lämnar en enda prick på skärmen, men efter tillräckligt många prickar syns ränderna ändå. Varje partikel beter sig alltså som en våg som passerar båda springorna. Försöket att ta reda på vilken springa den valde släcker dessutom mönstret, och just den motsägelsen har gjort uppställningen till kvantfysikens mest omtalade.' }
    ]
  },
  {
    id: 'pikometer',
    term: 'Pikometer',
    former: ['pikometer', 'pikometern', 'pikometrar', 'pikometrarna'],
    kort: 'En biljondels meter, den längdenhet som passar avstånden inne i en atom och mellan atomerna i en kristall. Tusen pikometer går på en nanometer.',
    relaterade: ['nanoskala', 'gitter', 'elektronmikroskop', 'angstrom'],
    body: [
      { type: 'p', html: 'En pikometer är 10<sup>−12</sup>&nbsp;m, alltså en tusendels nanometer och en biljondels meter. Enheten används där nanometern blir för grov: avståndet mellan två atomer i ett fast material ligger på ett par hundra pikometer, en väteatom är omkring 100&nbsp;pikometer i diameter och en kemisk bindning mellan två kolatomer 154&nbsp;pikometer lång.' },
      { type: 'p', html: 'För att få en känsla för storleken kan man skala upp. Vore en pikometer lika lång som en millimeter, då vore en meter en miljon kilometer lång, ungefär två och en halv gånger så långt som avståndet till månen. En annan väg är att räkna åt andra hållet: det får plats ungefär lika många pikometer på en meter som det finns sekunder på trettiotusen år.' },
      { type: 'p', html: 'I den här skalan slutar vanliga bilder att fungera, eftersom synligt ljus har en våglängd på omkring 500&nbsp;000&nbsp;pikometer och alltså är tusentals gånger grövre än det man vill se. Elektroner som accelererats genom några hundra tusen volt har däremot en våglängd på ett par pikometer, och därför är det med elektronstrålar som enskilda atomer går att skilja åt. En äldre enhet som fortfarande används i samma sammanhang är ångström, som är 100&nbsp;pikometer.' }
    ]
  },
  {
    id: 'vakuumfluktuation',
    term: 'Vakuumfluktuation',
    former: ['vakuumfluktuation', 'vakuumfluktuationen', 'vakuumfluktuationer', 'vakuumfluktuationerna', 'nollpunktssvängning', 'nollpunktssvängningar', 'nollpunktssvängningarna', 'nollpunktsfluktuation', 'nollpunktsfluktuationer', 'kvantvakuum', 'kvantvakuumet', 'virtuell partikel', 'virtuella partiklar', 'virtuella partiklarna', 'virtuell foton', 'virtuella fotoner'],
    kort: 'Den darrning som finns kvar i ett elektromagnetiskt fält även när all energi tagits bort. Tomrummet är därför aldrig helt stilla, och darrningen ger mätbara effekter på atomer och material.',
    relaterade: ['kvantelektrodynamik', 'casimireffekten', 'absoluta-nollpunkten', 'foton'],
    body: [
      { type: 'p', html: 'Ta bort all materia ur en låda, kyl den till absoluta nollpunkten och släck allt ljus. Enligt klassisk fysik borde det elektromagnetiska fältet inuti då vara exakt noll och stå exakt stilla. Kvantmekaniken tillåter inte det. Heisenbergs obestämdhetsrelation säger att ett fält inte samtidigt kan ha ett bestämt värde och en bestämd förändringstakt, och därför finns alltid en rest kvar: fältet darrar lite, hur mycket man än försöker lugna ner det. Darrningen kallas vakuumfluktuationer, eller nollpunktssvängningar eftersom den finns kvar i systemets lägsta energitillstånd.' },
      { type: 'p', html: 'I kvantelektrodynamiken beskrivs samma sak med ett annat ordval: par av partiklar och antipartiklar bildas ur ingenting, lever en ofattbart kort stund och försvinner igen. De kallas virtuella, eftersom de aldrig kan fångas in och mätas var för sig — de dyker bara upp som mellansteg i räkningen. De två beskrivningarna är samma fysik sedd från två håll.' },
      { type: 'p', html: 'Att detta inte bara är bokföring märks på tre klassiska mätningar. En atom som lyfts till ett högre energitillstånd faller ner igen även i kompakt mörker, och det är fluktuationerna som sätter i gång fallet. Två speglar några nanometer från varandra dras ihop, eftersom vissa svängningar inte får plats i springan mellan dem. Och väteatomens energinivåer ligger en aning fel jämfört med vad en teori utan fluktuationer förutsäger — en skillnad som mättes 1947 och blev startskottet för hela kvantelektrodynamiken.' }
    ]
  },
  {
    id: 'casimireffekten',
    term: 'Casimireffekten',
    former: ['casimireffekten', 'casimireffekt', 'casimirkraften', 'casimirkraft'],
    kort: 'Två speglar som placeras mycket nära varandra dras ihop av en kraft, trots att ingenting finns emellan dem. Kraften kommer av att bara vissa av vakuumets svängningar får plats i springan.',
    relaterade: ['vakuumfluktuation', 'kvantelektrodynamik', 'nanoskala'],
    body: [
      { type: 'p', html: 'Ställ två blanka metallplattor parallellt, någon tiondels mikrometer från varandra, i ett tomrum. Då börjar de dras mot varandra, utan att någon laddning, magnetism eller gravitation värd att tala om är inblandad. Effekten förutsades 1948 av nederländaren Hendrik Casimir och kunde mätas med god noggrannhet först 1997, eftersom kraften är minimal och avstånden måste hållas otroligt jämna.' },
      { type: 'p', html: 'Förklaringen liknar den för en gitarrsträng. En sträng som är fastspänd i båda ändar kan bara svänga med vissa våglängder — de som råkar passa mellan fästpunkterna. På samma sätt kan bara vissa av tomrummets egna svängningar få plats mellan två speglar, medan alla svängningar finns utanför. Det blir alltså trängre inne i springan än utanför, och skillnaden trycker ihop plattorna. Ju närmare de kommer, desto färre svängningar ryms och desto hårdare trycker omgivningen.' },
      { type: 'p', html: 'Kraften är svag men inte oviktig. På de avstånd som gäller inuti mycket små mekaniska konstruktioner kan den få rörliga delar att fastna mot varandra, vilket är ett verkligt bekymmer för mikroskopiska maskiner. Med rätt val av material och omgivning går kraften i vissa fall att vända från dragande till stötande, och just den möjligheten gör den intressant som ett handtag att styra saker med på nanometerskala.' }
    ]
  },
  {
    id: 'optisk-pincett',
    term: 'Optisk pincett',
    former: ['optisk pincett', 'optiska pincetten', 'optiska pincetter', 'optiska pincetterna', 'optisk fälla', 'optiska fällan', 'optiska fällor', 'laserpincett', 'laserpincetten', 'laserpincetter'],
    kort: 'En laserstråle som fokuserats så skarpt att den kan hålla fast och flytta på mycket små föremål, som glaskulor, celler eller bakterier, utan att något rör vid dem.',
    relaterade: ['laser', 'foton', 'rorelsemangd', 'kavitet'],
    body: [
      { type: 'p', html: 'En optisk pincett är en laserstråle som fokuserats med en lins till en mycket smal punkt. Ett litet genomskinligt föremål i närheten, till exempel en glaskula som är så liten att ett hårstrå är ungefär tusen gånger bredare, dras in mot den punkten och stannar där. Föremålet hålls alltså fast av ljus. Flyttar man strålen följer föremålet med, precis som om man höll det med en pincett.' },
      { type: 'p', html: 'Att ljus kan hålla i något beror på att ljus har rörelsemängd. När ljuset bryts i kulan ändrar det riktning, och då ändras också ljusets rörelsemängd. Enligt Newtons tredje lag får kulan då en lika stor rörelsemängd åt andra hållet, alltså en kraft. Eftersom strålen är ljusast i mitten blir krafterna sammantaget riktade in mot den ljusaste punkten. Kulan beter sig nästan som en vikt i en fjäder: knuffas den ur läge dras den tillbaka och svänger fram och tillbaka kring mitten.' },
      { type: 'p', html: 'Krafterna är mycket små, omkring en biljondels newton, men för en cell eller en nanopartikel räcker det gott. Inom biologin används optiska pincetter för att flytta celler och för att mäta hur hårt enskilda proteiner drar. Inom fysiken används de i vakuum, där en kula som svävar i ljuset nästan inte störs av omgivningen. Då kan man kyla kulans svängning med laserljus och studera hur ett föremål med miljontals atomer börjar bete sig enligt kvantmekaniken. Amerikanen Arthur Ashkin fick Nobelpriset i fysik 2018 för att ha uppfunnit den optiska pincetten.' }
    ]
  },
  {
    id: 'kavitet',
    term: 'Kavitet',
    former: ['kavitet', 'kaviteten', 'mikrovågskavitet', 'mikrovågskaviteten', 'kaviteter', 'kaviteterna', 'mörk kavitet', 'resonator', 'resonatorn', 'ringresonator', 'ringresonatorn', 'terahertzresonator', 'terahertzresonatorn', 'spegelkavitet', 'spegelkaviteten', 'mekanisk resonator', 'mekaniska resonatorn', 'mekaniska resonatorer'],
    kort: 'Ett litet inneslutet utrymme mellan speglar eller metallytor där bara vissa våglängder passar in. Kaviteten bestämmer därmed vilka elektromagnetiska svängningar som alls kan finnas i den.',
    relaterade: ['vakuumfluktuation', 'laser', 'metamaterial', 'terahertzstralning'],
    body: [
      { type: 'p', html: 'En kavitet är i sin enklaste form två speglar som vänder mot varandra. En ljusvåg som studsar fram och tillbaka mellan dem förstärker sig själv bara om den passar jämnt in i mellanrummet; alla andra våglängder släcker ut sig själva efter några varv. Kaviteten fungerar därför som ett urval: den plockar ut ett fåtal tillåtna svängningar ur alla tänkbara. Samma princip finns i ett blåsinstrument, där rörets längd avgör vilken ton som byggs upp.' },
      { type: 'p', html: 'Kaviteter behöver inte se ut som speglar. En metallring med ett litet gap i fungerar som en svängningskrets i miniatyr: strömmen går runt ringen och laddningen samlas i gapet, och ringens storlek bestämmer vilken frekvens som resonerar. Sådana ringar tillverkas mikrometersmå och används i området mellan mikrovågor och infrarött ljus, där vanliga speglar är opraktiska.' },
      { type: 'p', html: 'Det subtila är att en kavitet gör skillnad även när ingenting lyser i den. Eftersom tomrummet självt darrar, och kaviteten bestämmer vilka svängningar som får finnas, ändras också darrningens styrka och fördelning. Ett material som läggs inne i en kavitet möter alltså en annan elektromagnetisk omgivning än utanför — utan att någon energi tillförts. Kaviteter används annars framför allt i lasrar, i optiska klockor och som minne för enskilda fotoner i kvantoptiken.' }
    ]
  },
  {
    id: 'vagfunktion',
    term: 'Vågfunktion',
    former: ['vågfunktion', 'vågfunktionen', 'vågfunktioner', 'vågfunktionerna'],
    kort: 'Den matematiska våg som beskriver en partikel i kvantmekaniken. Kvadraten på dess belopp talar om hur sannolikt det är att hitta partikeln på ett visst ställe.',
    relaterade: ['kvantmekanik', 'molekylorbital', 'tunneleffekt', 'orbital', 'superposition'],
    body: [
      { type: 'p', html: 'En fotboll har en plats. Frågar man var den är finns det ett svar, oavsett om någon tittar. En elektron fungerar inte så. Det närmaste en beskrivning man kommer är en våg som är utsmetad över ett område i rummet, och den vågen kallas vågfunktion. Den skrivs oftast med den grekiska bokstaven psi.' },
      { type: 'p', html: 'Vågfunktionen i sig är inte något man kan se. Det man kan mäta är sannolikheten att hitta partikeln på ett visst ställe, och den fås genom att kvadrera vågfunktionens belopp. Där vågen är stor är chansen god, där den är noll dyker partikeln aldrig upp. Ett viktigt drag är att vågfunktionen kan vara både positiv och negativ. Möts två delar med olika tecken tar de ut varandra, precis som två vattenvågor som möts i motfas — och det är den mekanismen som avgör vilka kemiska bindningar som håller och vilka som inte gör det.' },
      { type: 'p', html: 'Hur vågfunktionen ser ut och hur den ändrar sig med tiden bestäms av Schrödingerekvationen, uppställd 1926. Att lösa den exakt går bara för de allra enklaste systemen, som en enda elektron kring en väteatomkärna. För allt större får man räkna ungefärligt med dator. Vad vågfunktionen egentligen ÄR — en verklig sak eller bara ett räkneverktyg som beskriver vår kunskap — är fysiker fortfarande oense om, hundra år efter att ekvationen skrevs ned.' }
    ]
  },
  {
    id: 'molekylorbital',
    term: 'Molekylorbital',
    former: ['molekylorbital', 'molekylorbitalen', 'molekylorbitaler', 'molekylorbitalerna'],
    kort: 'Det område kring en molekyl där en viss elektron håller till, beskrivet som en våg med både positiva och negativa delar.',
    relaterade: ['vagfunktion', 'kvantmekanik', 'halvledare', 'orbital'],
    body: [
      { type: 'p', html: 'I en ensam atom håller elektronerna till i skal och underskal — de klotformade, hantelformade och klöverbladsformade områden som brukar ritas i kemiboken. Sådana områden kallas orbitaler. Ordet är en rest från tiden då man trodde att elektronen gick i bana kring kärnan; i dag betyder det inte en bana utan ett moln, ett område där elektronen kan påträffas.' },
      { type: 'p', html: 'När atomer binder ihop sig till en molekyl smälter deras orbitaler samman till nya, gemensamma. En sådan sträcker sig över flera atomer på en gång, och elektronen tillhör då molekylen snarare än någon enskild atomkärna. Bilderna av dem är färgade i två toner, ofta rött och blått. Färgerna är inte laddning utan tecken: den underliggande vågen är positiv i de röda delarna och negativ i de blåa, och gränsen däremellan är ett område där elektronen aldrig hamnar.' },
      { type: 'p', html: 'De två intressantaste orbitalerna i en molekyl är den högsta som faktiskt rymmer elektroner och den lägsta som står tom. Det är mellan dem det händer saker: absorberar molekylen ljus flyttas en elektron från den ena till den andra, och avståndet i energi mellan dem avgör vilken färg ämnet har, hur lätt det reagerar och hur väl det leder ström. Därför är orbitalernas form långt ifrån en teoretisk kuriositet — den styr både färgämnen, solceller och organisk elektronik.' }
    ]
  },
  {
    id: 'fasproblem',
    term: 'Fasproblemet',
    former: ['fasproblem', 'fasproblemet'],
    kort: 'Svårigheten att en detektor bara kan mäta en vågs styrka, inte om den är positiv eller negativ — och att ungefär halva informationen därmed går förlorad i mätningen.',
    relaterade: ['vagfunktion', 'diffraktion', 'koherens'],
    body: [
      { type: 'p', html: 'Vill man veta hur atomerna sitter i ett kristallkorn eller hur en elektron är fördelad i en molekyl skickar man in strålning och mäter vad som kommer ut åt olika håll. Det man får är ett mönster av ljusa och mörka fläckar. Matematiskt är det mönstret en så kallad fouriertransform av det man söker: samma information, sedd från ett annat håll, och den går i princip att räkna tillbaka.' },
      { type: 'p', html: 'Problemet är att en detektor räknar partiklar eller mäter intensitet, och intensiteten är vågens styrka i kvadrat. Kvadreringen slänger bort tecknet. Var vågen positiv eller negativ när den träffade — låg den i takt med grannen eller i motfas? Den upplysningen, vågens fas, finns inte i mätvärdet. Ungefär hälften av det man behöver för att räkna tillbaka är alltså borta i samma ögonblick som mätningen görs. Det är fasproblemet.' },
      { type: 'p', html: 'Utvägen är att lägga till kunskap man har av andra skäl: föremålet har en viss storlek, det kan inte vara negativt där det ska vara tomt, det har en känd symmetri. En dator kan då gissa en fas, räkna fram vad den skulle ge för mätning, jämföra med den verkliga och justera — om och om igen tills det stämmer. Sådana metoder gav nobelpriset i kemi 1985 och är i dag ryggraden i allt från proteinkristallografi till avbildning av enskilda elektronmoln.' }
    ]
  },
  {
    id: 'hogharmonisk-generering',
    term: 'Högharmonisk generering',
    former: ['högharmonisk generering', 'högharmonisk', 'högharmoniska', 'högharmoniskt', 'övertonsgenerering'],
    kort: 'Ett sätt att göra extremt kortvågigt ljus genom att skjuta en stark laserpuls in i en gas, som svarar med att sända ut ljus med många gånger den ursprungliga frekvensen.',
    relaterade: ['laser', 'foton', 'vaglangd'],
    body: [
      { type: 'p', html: 'En gitarrsträng som knäpps hårt låter inte bara i sin grundton utan också i övertoner — ljud med dubbla, tredubbla och femdubbla frekvensen. Ljus kan bete sig likadant, men det krävs våld för att få det dit. Fokuserar man en tillräckligt kraftig laserpuls in i en tunn stråle av ädelgas blir det elektriska fältet i pulsen jämförbart med det fält som håller fast elektronerna i atomen.' },
      { type: 'p', html: 'Då händer följande, gång på gång under varje svängning: fältet sliter loss en elektron ur atomen, drar i väg den ett stycke, vänder och slungar tillbaka den mot sin egen atomkärna. I krocken lämnas den upptagna energin ifrån sig som en enda foton — med tiotals eller hundratals gånger laserns ursprungliga frekvens. Ut kommer ultraviolett ljus och mjuk röntgen, långt kortvågigare än något material kan lasa fram direkt.' },
      { type: 'p', html: 'Två saker gör tekniken värdefull. Dels får man kortvågigt ljus på ett laboratoriebord i stället för i en acceleratorring stor som ett kvarter. Dels blir pulserna ofattbart korta — ner till attosekunder, alltså miljarddels miljarddels sekunder, vilket är kort nog för att följa hur en elektron rör sig inne i en atom. Just den bedriften belönades med nobelpriset i fysik 2023.' }
    ]
  },
  {
    id: 'elektronmikroskop',
    term: 'Elektronmikroskop',
    former: ['elektronmikroskop', 'elektronmikroskopet', 'elektronmikroskopen', 'elektronmikroskopi', 'elektronmikroskopin', 'elektronmikroskopet', 'transmissionselektronmikroskop', 'transmissionselektronmikroskopet', 'kryoelektronmikroskopi', 'kryoelektronmikroskopin', 'svepelektronmikroskop', 'svepelektronmikroskopet'],
    kort: 'Ett mikroskop som avbildar med elektroner i stället för ljus. Eftersom en snabb elektron uppträder som en våg med extremt kort våglängd kan den visa detaljer ända ner på atomnivå.',
    relaterade: ['kvantmekanik', 'nanoskala', 'straldos'],
    body: [
      { type: 'p', html: 'Ett vanligt ljusmikroskop tar slut vid ungefär en halv mikrometer. Skälet är inte att linserna är dåliga, utan att ljuset är en våg: detaljer som är mycket mindre än våglängden böjer vågen helt enkelt av sig runt, och de suddas ut. Synligt ljus har en våglängd kring 500&nbsp;nm, vilket är tusen gånger grövre än en enskild molekyl.' },
      { type: 'p', html: 'Elektroner löser problemet, eftersom även de är vågor. Våglängden hos en partikel blir kortare ju större rörelsemängden är, så en elektron som accelererats genom hundra tusen volt får en våglängd på några pikometer — mindre än en atom. I ett elektronmikroskop skjuts en sådan stråle genom eller mot provet, och i stället för glaslinser böjs strålen av magnetiska spolar. Bilden fångas till sist upp av en detektor, eftersom ögat inte kan se elektroner.' },
      { type: 'p', html: 'Det stora hindret är att elektronerna inte bara tittar. Varje elektron som far genom provet kan slå loss elektroner ur molekylerna och bryta kemiska bindningar, så ett biologiskt prov tål bara en viss stråldos innan det förstörs. Därför fryser man ofta provet blixtsnabbt — kryoelektronmikroskopi — och nöjer sig med en brusig bild av mycket få elektroner, som sedan räknas ihop från tusentals likadana molekyler.' }
    ]
  },
  {
    id: 'standardkvantgransen',
    term: 'Standardkvantgränsen',
    former: ['standardkvantgränsen', 'standardkvantgräns', 'standardkvantgränser', 'heisenbergskalning', 'heisenbergskalningen'],
    kort: 'Den brusgräns som gäller när varje partikel i en mätning räknas för sig: noggrannheten förbättras bara som roten ur antalet mätningar. Med sammanflätade sonder går gränsen att pressa förbi.',
    relaterade: ['kvantsammanflatning', 'kvantmekanik', 'foton', 'skottbrus'],
    body: [
      { type: 'p', html: 'Räkna regndroppar i en hink under en minut. Faller det i snitt hundra droppar blir det sällan exakt hundra — utfallet varierar med ungefär tio åt endera hållet, alltså roten ur hundra. Samma slumpmässiga skvalp finns i varje mätning som bygger på att räkna partiklar en och en: fotoner i en kamera, elektroner i ett mikroskop. Fysiker kallar det skottbrus.' },
      { type: 'p', html: 'Följden är en obeveklig växelkurs. Skickar man ett antal partiklar mot det man vill mäta växer signalen i takt med antalet, men bruset växer bara som roten ur antalet. Förhållandet dem emellan blir därför också roten ur antalet, vilket betyder att en dubbelt så noggrann mätning kostar fyra gånger så många partiklar. Den gränsen kallas standardkvantgränsen, och den är inget tecken på slarvig utrustning — den följer av att varje partikel behandlas som en oberoende mätning.' },
      { type: 'p', html: 'Men förutsättningen går att bryta. Om sonderna i stället sammanflätas, så att de bär ett enda gemensamt kvanttillstånd i stället för varsitt eget, kan bidragen läggas ihop koherent. I det idealiserade fallet förbättras noggrannheten då i takt med antalet i stället för med roten ur det, vilket brukar kallas heisenbergskalning. Tekniken används redan i gravitationsvågsdetektorer, där ljuset pressas ihop så att bruset flyttas till en storhet man inte bryr sig om, och prövas i atomklockor och magnetometrar.' }
    ]
  },
  {
    id: 'jonfalla',
    term: 'Jonfälla',
    former: ['jonfälla', 'jonfällan', 'jonfällor', 'jonfällorna', 'jonfälleteknik',
             'jonfälletekniken', 'jonfällebaserad', 'paulfälla', 'paulfällan',
             'paulfällor', 'ytelektrodfälla', 'ytelektrodfällan'],
    kort: 'En anordning som håller kvar enstaka laddade atomer mitt i ett vakuum med elektriska och magnetiska fält, utan att de rör någon vägg. Fångade joner används som qubitar i kvantdatorer och i världens noggrannaste klockor.',
    relaterade: ['penningfalla', 'kvantdator', 'hogladdad-jon'],
    body: [
      { type: 'p', html: 'En ensam jon går inte att förvara i en burk. Den skulle driva mot väggen, plocka upp en elektron och sluta vara en jon. Lösningen är att låta elektriska fält göra jobbet i stället för väggar. Problemet är bara att ett statiskt elektriskt fält aldrig kan hålla en laddning instängd åt alla håll samtidigt — pressas den ihop i två riktningar slipper den undan i den tredje.' },
      { type: 'p', html: 'Den vanligaste utvägen är att låta fältet växla. I en paulfälla byter det elektriska fältet riktning miljontals gånger i sekunden, så att jonen omväxlande pressas ihop och dras isär i olika riktningar. Sammantaget blir effekten en dragning inåt mot mitten, ungefär som en kula som hålls kvar mitt på en snurrande sadelformad yta. Den andra huvudtypen, penningfällan, använder i stället ett kraftigt magnetfält som tvingar jonen i cirkelbanor, plus elektroder i ändarna som stoppar den från att glida ut.' },
      { type: 'p', html: 'Väl fångad kan jonen kylas med laser tills den nästan står stilla, och sedan styras och läsas av med ljuspulser. Det gör fångade joner till ett av de mest utvecklade sätten att bygga qubitar: en enda atom, identisk med alla andra av sitt slag, som kan hållas i ett känt kvanttillstånd i minuter. Samma teknik ligger bakom de optiska klockor som går fel med mindre än en sekund under hela universums ålder.' }
    ]
  },
  {
    id: 'ramslapning',
    term: 'Ramsläpning',
    former: ['ramsläpning', 'ramsläpningen', 'lense-thirring-effekten', 'lense-thirringeffekten', 'gravitomagnetism', 'gravitomagnetismen', 'gravitomagnetisk', 'gravitomagnetiska'],
    kort: 'En roterande massa drar rumtiden runt omkring sig ett litet stycke med i rotationen, som en sked i honung. Effekten gör att banor och snurrande axlar i närheten långsamt vrids åt samma håll som massan roterar.',
    relaterade: ['relativitetsteori'],
    body: [
      { type: 'p', html: 'I Einsteins allmänna relativitetsteori är gravitation inte en kraft utan geometri: massa kröker rummet och tiden omkring sig. Men det räcker inte att veta hur tung en kropp är. Det spelar också roll om den <em>snurrar</em>. En roterande massa river med sig rumtiden en aning i sin egen rotationsriktning, ungefär som en sked som dras runt i en burk honung får honungen närmast skeden att följa med. Det är detta som kallas ramsläpning.' },
      { type: 'p', html: 'Namnet kommer av att det är själva referensramen — de riktningar man mäter mot — som släpas med. Ett gyroskop som hänger fritt i rymden ska enligt gammal fysik peka orubbligt mot samma avlägsna stjärna för alltid. Nära en roterande kropp gör det inte det: axeln vrids långsamt runt. Samma sak händer med en satellitbana, vars plan sakta vrids åt det håll planeten roterar. Kring jorden rör det sig om några hundradels bågsekunder per år, en så liten vinkel att det tog nästan hundra år från förutsägelsen 1918 till att den kunde mätas ordentligt.' },
      { type: 'p', html: 'Effekten kallas ibland gravitomagnetism, eftersom matematiken påminner slående om elläran: en elektrisk laddning som står stilla ger bara ett elektriskt fält, men sätter man den i rörelse tillkommer ett magnetfält. På samma sätt ger en massa i vila bara den vanliga gravitationen, medan en massa i rotation ger ett extra bidrag som saknas i Newtons beskrivning. Kring ett roterande svart hål blir bidraget så starkt att det finns ett område närmast hålet där ingenting alls kan stå stilla i förhållande till fjärran stjärnor, hur kraftigt det än motar emot.' }
    ]
  },
  {
    id: 'hornreflektor',
    term: 'Hörnreflektor',
    former: ['hörnreflektor', 'hörnreflektorn', 'hörnreflektorer', 'hörnreflektorerna', 'retroreflektor', 'retroreflektorn', 'retroreflektorer', 'retroreflektorerna', 'kubhörn', 'kubhörnet'],
    kort: 'Tre speglande ytor monterade som i ett kubhörn, vinkelrätt mot varandra. Ljus som träffar dem kastas tillbaka exakt samma väg som det kom, oavsett från vilket håll det kommer.',
    relaterade: [],
    body: [
      { type: 'p', html: 'En vanlig spegel kastar tillbaka ljuset så att infallsvinkeln blir lika stor som reflexionsvinkeln. Håller man den lite snett åker ljuset åt ett helt annat håll än det kom ifrån. En hörnreflektor löser det genom att sätta ihop tre speglande ytor vinkelrätt mot varandra, precis som de tre väggarna i ett kubhörn. En ljusstråle studsar då mot alla tre i tur och ordning, och det kan visas att strålen efter tredje studsen går tillbaka parallellt med den den kom in i — oavsett hur reflektorn är vriden.' },
      { type: 'p', html: 'Just okänsligheten för vinkel är hela poängen. Cykelreflexen på bakskärmen och de reflekterande punkterna i vägmarkeringar är fulla av små hörnreflektorer i plast, och därför lyser de upp när billyktorna träffar dem, hur bilen än står. Samma sak gäller reflexvästen: den kastar tillbaka ljuset mot föraren i stället för att sprida det åt alla håll.' },
      { type: 'p', html: 'Inom forskningen används de för att mäta avstånd med laser. Geodetiska satelliter är helt täckta av hörnreflektorer av glas, så att ett teleskop på marken kan skicka en kort laserpuls mot dem och få tillbaka ett eko. Ur tiden fram och åter beräknas avståndet, ofta med millimeternoggrannhet. Apollo-besättningarna och de sovjetiska Lunochod-farkosterna ställde upp likadana reflektorpaneler på månen, och de träffas fortfarande av laser från jorden — det är så man vet att månen avlägsnar sig omkring 3,8&nbsp;cm om året.' }
    ]
  },
  {
    id: 'bagsekund',
    term: 'Bågsekund',
    former: ['bågsekund', 'bågsekunden', 'bågsekunder', 'bågsekunderna', 'bågminut', 'bågminuten', 'bågminuter', 'millibågsekund', 'millibågsekunden', 'millibågsekunder', 'millibågsekunderna'],
    kort: 'Ett vinkelmått för mycket små vinklar: en bågsekund är 1/3600 grad. Astronomer anger positioner och skenbara storlekar på himlen i bågminuter, bågsekunder och tusendels bågsekunder.',
    relaterade: [],
    body: [
      { type: 'p', html: 'Ett varv är 360 grader, och en grad räcker långt när man mäter hörn i en triangel. På himlen är den däremot grov: fullmånen är bara ungefär en halv grad bred. Därför delas graden vidare på samma sätt som en timme delas i minuter och sekunder. En grad rymmer 60 bågminuter, och varje bågminut rymmer 60 bågsekunder. En bågsekund är alltså 1/3600 grad. Orden båg- finns med för att skilja vinkelmåtten från tidsenheterna.' },
      { type: 'p', html: 'Hur litet är det? En bågsekund är ungefär den vinkel ett tvåkronorsmynt upptar på knappt fem kilometers avstånd. Ett bra öga skiljer på sin höjd två punkter som ligger omkring 60 bågsekunder isär, och luftens oro gör att ett teleskop på marken sällan får skarpare bilder än en bågsekund utan särskilda knep. Rymdteleskop och radioteleskop som kopplas ihop över kontinenter kommer betydligt längre.' },
      { type: 'p', html: 'När det blir riktigt smått används tusendelar: en millibågsekund är 1/1000 bågsekund, alltså en 3,6-miljondels grad. I den storleksordningen ligger stjärnornas parallax, alltså den lilla förskjutning i skenbart läge som uppstår när jorden hinner till andra sidan av sin bana — och det är också i millibågsekunder per år man mäter hur satellitbanor vrids av relativistiska effekter.' }
    ]
  },
  {
    id: 'gravitationslinsning',
    term: 'Gravitationslinsning',
    former: ['gravitationslinsning', 'gravitationslinsningen', 'gravitationslins', 'gravitationslinsen', 'gravitationslinser', 'gravitationslinserna', 'gravitationslinseffekt', 'gravitationslinseffekten', 'svag gravitationslinsning', 'svaga gravitationslinsningen', 'stark gravitationslinsning', 'linsning', 'linsningen'],
    kort: 'Ljus som passerar nära en tung massa böjs av, så att bilden av det som ligger bakom förskjuts, dras ut eller dubbleras. Effekten gör det möjligt att väga massa som inte syns.',
    relaterade: ['mork-materia', 'galaxhop', 'relativitetsteori'],
    body: [
      { type: 'p', html: 'Ljus går den snabbaste vägen genom rummet — men rummet självt är krökt kring tunga föremål. Passerar en ljusstråle nära en stor massa följer den därför en böjd bana, precis som om den gått genom en glaslins. Ligger en tung galaxhop mellan oss och en avlägsen galax kommer galaxens ljus alltså fram till oss från lite fel håll, och bilden hamnar på fel plats, blir utdragen eller syns i flera exemplar samtidigt.' },
      { type: 'p', html: 'Hur kraftig effekten blir beror på hur mycket massa ljuset passerar och hur nära. I de mest spektakulära fallen — stark linsning — dras bakgrundsgalaxen ut till en lysande båge eller till och med en sluten ring runt den tunga hopen. Betydligt vanligare är svag linsning, där formen bara förvrängs med någon procent. Så små förändringar syns inte på en enskild galax, eftersom galaxer har vitt skilda former från början. Men mäter man tiotusentals galaxer i samma område och de visar sig luta systematiskt åt samma håll, går det att räkna ut hur mycket massa som ligger emellan.' },
      { type: 'image', src: 'begrepp/bilder/gravitationslinsning.jpg', alt: 'En gulorange galax mitt i bilden, nästan helt omsluten av en tunn, blå ring av ljus, mot svart rymd med några små avlägsna galaxer.', caption: 'Hästskon, en nästan sluten Einsteinring fotograferad av rymdteleskopet Hubble. Den gula galaxen i mitten är så tung att den böjer ljuset från en blå galax som ligger långt bakom den, och bakgrundsgalaxen dras ut till en båge runt förgrundsgalaxen.', credit: 'Foto: ESA/Hubble och NASA (public domain), via Wikimedia Commons' },
      { type: 'p', html: 'Att effekten finns förutsades av Albert Einstein och bekräftades vid en solförmörkelse 1919, då stjärnor nära solskivan visade sig stå en aning fel. I dag är gravitationslinsning ett av de viktigaste verktygen inom astronomin — bland annat för att den mäter <em>all</em> massa, inte bara den som lyser, och därmed avslöjar var den mörka materien finns.' }
    ]
  },
  {
    id: 'rotationskurva',
    term: 'Rotationskurva',
    former: ['rotationskurva', 'rotationskurvan', 'rotationskurvor', 'rotationskurvorna', 'galaxrotation', 'galaxrotationen', 'platt rotationskurva', 'platta rotationskurvor'],
    kort: 'En graf över hur fort stjärnorna i en galax rör sig, ritad mot avståndet till galaxens mitt. Att kurvorna är platta är det klassiska skälet att tro på mörk materia.',
    relaterade: ['mork-materia', 'vintergatan'],
    body: [
      { type: 'p', html: 'I ett solsystem gäller en enkel regel: ju längre ut en planet ligger, desto långsammare rör den sig. Merkurius far fram i 47&nbsp;km/s medan Neptunus lunkar i 5,4&nbsp;km/s. Det följer direkt av gravitationslagen — nästan all massa sitter i mitten, i solen, och dess dragningskraft avtar med avståndet.' },
      { type: 'p', html: 'En galax borde bete sig ungefär likadant, eftersom både stjärnorna och ljuset tätnar kraftigt mot mitten. När astronomer på 1960- och 70-talen mätte farten hos gas och stjärnor allt längre ut i spiralgalaxer väntade de sig därför en kurva som stiger nära mitten och sedan sjunker utåt. Det de fick var en kurva som stiger — och sedan lägger sig platt, med i stort sett samma fart ända ut i utkanterna där knappt något ljus finns kvar.' },
      { type: 'p', html: 'En platt kurva betyder att massan innanför en stjärnas bana fortsätter växa ju längre ut man kommer, trots att ljuset tagit slut. Antingen fungerar gravitationen annorlunda på de här avstånden, eller så är galaxen omgiven av ett stort klot av materia som inte lyser. Den andra tolkningen har fått stöd från flera oberoende håll, och rotationskurvorna räknas i dag som det första riktigt svårslagna beviset för att universum innehåller mer massa än vi kan se.' }
    ]
  },
  {
    id: 'karnfusion',
    term: 'Kärnfusion',
    former: ['kärnfusion', 'kärnfusionen', 'fusion', 'fusionen', 'fusioner', 'fusionerna', 'fusionera', 'fusionerar', 'fusionerade', 'fusionsreaktion', 'fusionsreaktionen', 'fusionsreaktioner', 'fusionsreaktor', 'fusionsreaktorn', 'fusionsreaktorer', 'fusionskraft', 'fusionskraften', 'fusionshastighet', 'fusionshastigheten', 'vätefusion', 'vätefusionen', 'kall fusion', 'kalla fusionen'],
    kort: 'Två lätta atomkärnor slås samman till en tyngre, och en del av massan frigörs som energi. Det är kärnfusion som får solen och alla andra stjärnor att lysa.',
    relaterade: ['coulombbarriar', 'tunneleffekt', 'plasma', 'isotop', 'deuterium', 'tritium'],
    body: [
      { type: 'p', html: 'Slår man ihop två lätta atomkärnor till en enda blir resultatet nästan alltid lite lättare än delarna var för sig. Den massa som ”försvinner” har inte försvunnit — den har blivit energi, enligt <em>E</em>&nbsp;=&nbsp;<em>m</em>&nbsp;·&nbsp;<em>c</em><sup>2</sup>. Eftersom ljushastigheten i kvadrat är ett gigantiskt tal räcker en försvinnande liten massförändring för att frigöra oerhört mycket energi. Ett gram väte som fusioneras till helium ger ungefär lika mycket energi som tjugo ton kol som brinner upp.' },
      { type: 'p', html: 'Haken är att kärnorna måste komma varandra oerhört nära innan sammanslagningen kan ske, och de är alla positivt laddade. Positiva laddningar stöter bort varandra, och avstötningen växer brant på korta avstånd. Därför krävs våldsamma förhållanden: i solens kärna är temperaturen omkring 15&nbsp;miljoner grader och trycket ofattbart högt, och materien är där ett plasma, alltså kärnor och elektroner som rör sig fritt från varandra. Även då är fusion en sällsynt händelse för den enskilda kärnan — solen är effektiv först för att den är enormt stor och har enormt gott om tid.' },
      { type: 'p', html: 'Att bygga en fusionsreaktor på jorden har visat sig svårare än man hoppades på 1950-talet. Det räcker inte att få reaktionerna att ske; man måste hålla kvar det urheta plasmat tillräckligt länge, med magnetfält eller med laserpulser, och få ut mer energi än man stoppar in. Lockelsen är att bränslet — deuterium ur havsvatten — finns i praktiskt taget obegränsad mängd, att processen inte kan skena, och att den inte ger något långlivat radioaktivt avfall av det slag som fission gör.' }
    ]
  },
  {
    id: 'coulombbarriar',
    term: 'Coulombbarriär',
    former: ['coulombbarriär', 'coulombbarriären', 'coulombbarriärer', 'coulombbarriärerna', 'coulombtröskel', 'coulombtröskeln'],
    kort: 'Den energitröskel två atomkärnor måste ta sig förbi för att komma tillräckligt nära varandra för att kunna reagera, eftersom de stöter bort varandra elektriskt hela vägen in.',
    relaterade: ['karnfusion', 'tunneleffekt', 'hogladdad-jon'],
    body: [
      { type: 'p', html: 'Alla atomkärnor är positivt laddade, och lika laddningar stöter bort varandra. Kraften följer Coulombs lag och växer som ett genom avståndet i kvadrat: halveras avståndet fyrdubblas avstötningen. Två kärnor som närmar sig varandra måste alltså arbeta allt hårdare ju längre in de kommer, ungefär som att cykla uppför en backe som blir brantare för varje meter.' },
      { type: 'p', html: 'Men riktigt nära, på ett avstånd av några få kärndiametrar, tar en annan kraft över: den starka kärnkraften, som drar kärnpartiklar till sig med väldig styrka men bara på extremt korta håll. Backen har alltså en topp och stupar sedan brant nedåt på andra sidan. Toppens höjd är coulombbarriären. För två vätekärnor ligger den kring några hundra tusen elektronvolt; för tunga kärnor med många protoner är den många gånger högre.' },
      { type: 'p', html: 'Det märkliga är att barriären inte är någon absolut spärr. Kvantmekaniken tillåter partiklar att ta sig igenom hinder de egentligen inte har råd med, och därför sker kärnreaktioner även vid energier långt under barriärens topp — bara mycket, mycket sällan. Ju lägre energi, desto mer osannolikt, och sambandet är exponentiellt: en halvering av energin kan dela sannolikheten för reaktionen med flera tusen. Just den branta kurvan är kärnan i varför fusionsenergi är så svårt att få till på jorden.' }
    ]
  },
  {
    id: 'tunneleffekt',
    term: 'Tunneleffekt',
    former: ['tunneleffekt', 'tunneleffekten', 'tunnling', 'tunnlingen', 'kvanttunnling', 'kvanttunnlingen', 'tunnelsannolikhet', 'tunnelsannolikheten', 'tunnelchans', 'tunnelchansen', 'tunnla', 'tunnlar', 'tunnlade'],
    kort: 'Kvantfysikaliskt fenomen där en partikel tar sig igenom ett hinder som den enligt klassisk fysik inte har energi nog att ta sig över. Det är tunneleffekten som får solen att lysa.',
    relaterade: ['coulombbarriar', 'karnfusion', 'nanoskala'],
    body: [
      { type: 'p', html: 'Rulla en boll mot en kulle. Har den för lite fart rullar den en bit uppför och sedan tillbaka — den kommer aldrig över. Så fungerar vardagen. I kvantvärlden gäller inte riktigt det. En partikel har ingen skarpt bestämd plats utan beskrivs av en vågfunktion som är utsmetad i rummet, och den vågen dör inte tvärt vid hindrets kant. En liten del av den läcker igenom och fortsätter på andra sidan. Det betyder att partikeln ibland helt enkelt dyker upp bortom hindret, utan att någonsin ha befunnit sig på toppen.' },
      { type: 'p', html: 'Chansen är oftast försvinnande liten, och den beror mycket känsligt på hindrets höjd och bredd. Görs barriären bara något smalare kan tunnelsannolikheten öka med många tiopotenser. Därför är effekten helt obetydlig för en fotboll mot en vägg — där skulle man få vänta oändligt mycket längre än universums ålder — men helt avgörande på atomskalan, där hindren är tunna och partiklarna lätta.' },
      { type: 'p', html: 'Utan tunneleffekten skulle solen inte lysa: dess kärna är i själva verket för sval för att vätekärnor ska kunna ta sig över sin ömsesidiga avstötning, och det är tunnlandet som räddar situationen. Effekten förklarar också alfasönderfall, där en heliumkärna smiter ut ur en tung atomkärna som den borde vara instängd i. Och den används tekniskt: i sveptunnelmikroskopet mäts en ström av elektroner som tunnlar mellan en nålspets och en yta, en ström så känslig för avståndet att enskilda atomer kan avbildas.' }
    ]
  },
  {
    id: 'hogladdad-jon',
    term: 'Högladdad jon',
    former: ['högladdad jon', 'högladdade joner', 'högladdad', 'högladdade', 'högladdade jonen', 'högladdade jonerna'],
    kort: 'En atom som fått många eller rentav alla sina elektroner bortslitna och därför bär en kraftigt positiv laddning. De finns naturligt i solens yttre lager och tillverkas på konstgjord väg i acceleratorer och jonkällor.',
    relaterade: ['plasma', 'partikelaccelerator', 'penningfalla', 'kvantelektrodynamik'],
    body: [
      { type: 'p', html: 'En vanlig jon — natriumjonen i ett glas saltvatten — har tappat en enda elektron. En högladdad jon har tappat tio, tjugo eller i ytterlighetsfallet allihop, så att bara den nakna atomkärnan återstår. Skillnaden i svårighetsgrad är enorm. Att lossa den yttersta elektronen ur en atom kostar bara några få elektronvolt, men de innersta elektronerna sitter tätt intill kärnan och känner hela dess positiva laddning på nära håll. För ett tungt grundämne krävs tiotusentals gånger mer energi för att få loss dem.' },
      { type: 'p', html: 'Trots det är högladdade joner ingen laboratoriekuriositet — de dominerar universum. I solens korona, där temperaturen är någon miljon grader, har järnatomerna typiskt förlorat ett tiotal elektroner, och en av koronans karakteristiska gröna spektrallinjer kommer just från järn som saknar tretton elektroner. På jorden skapas de antingen i en jonkälla, där en tät elektronstråle slår bort en elektron i taget, eller genom att atomerna accelereras till nära ljushastigheten och skickas genom en tunn folie som sopar av elektronskalen.' },
      { type: 'p', html: 'Att fysiker gärna vill ha tag på dem beror på två saker. Dels är en kärna med bara en eller ingen elektron kvar det enklaste system som finns att räkna på, samtidigt som det elektriska fältet alldeles intill kärnan är ofattbart starkt — starkare än någon laser kan skapa. Dels bär jonen på en väldig lagrad energi: all den energi som gick åt för att slita bort elektronerna finns kvar tills jonen träffar en yta, då den töms på ett ögonblick i en volym på några nanometer. Den effekten går att använda för att mönstra material i mycket liten skala.' }
    ]
  },
  {
    id: 'penningfalla',
    term: 'Penningfälla',
    former: ['penningfälla', 'penningfällan', 'penningfällor', 'penningfällorna'],
    kort: 'En fälla som håller kvar laddade partiklar mitt i ett vakuum med hjälp av ett starkt magnetfält och ett elektriskt fält. Enstaka joner eller elektroner kan förvaras i månader och mätas med extrem noggrannhet.',
    relaterade: ['hogladdad-jon', 'partikelaccelerator', 'supraledare', 'antimateria'],
    body: [
      { type: 'p', html: 'Hur förvarar man en enda jon? Inte i en burk — den skulle genast driva mot en vägg, ta upp en elektron och sluta vara en jon. Lösningen är att låta fält göra jobbet i stället för väggar. Ett kraftigt magnetfält längs fällans axel tvingar varje laddad partikel att gå i cirkelbanor kring fältlinjerna, och därmed kan den inte ta sig ut åt sidorna.' },
      { type: 'p', html: 'Men magnetfältet räcker inte hela vägen. Den magnetiska kraften verkar alltid vinkelrätt mot rörelsen och kan därför aldrig bromsa en partikel som glider längs med fältlinjen — den skulle helt enkelt spiralera ut genom ändarna. Därför sätter man elektroder i vardera änden och laddar dem så att de stöter bort partikeln tillbaka in mot mitten. Magnetfältet håller den på plats i två riktningar, det elektriska fältet i den tredje, och tillsammans blir partikeln instängd utan att någonsin röra något fast.' },
      { type: 'p', html: 'Namnet kommer från den nederländske fysikern Frans Michel Penning, som använde samma kombination av fält i en vakuummätare. Hans Dehmelt byggde de första fällorna av den här typen och delade Nobelpriset i fysik 1989 för fälltekniken. I hans mest berömda experiment hölls en ensam elektron fångad i månader, vilket gjorde det möjligt att mäta elektronens magnetiska egenskaper med ett dussin korrekta decimaler. I dag används fällorna bland annat till att väga exotiska atomkärnor och till att förvara antimateria vid CERN.' }
    ]
  },
  {
    id: 'kvantelektrodynamik',
    term: 'Kvantelektrodynamik',
    former: ['kvantelektrodynamik', 'kvantelektrodynamiken'],
    kort: 'Teorin för hur ljus och elektriskt laddad materia växelverkar. Den beskriver den elektriska kraften som ett utbyte av fotoner och är den noggrannast prövade teori fysiken har.',
    relaterade: ['kvantmekanik', 'foton', 'standardmodellen', 'antimateria'],
    body: [
      { type: 'p', html: 'Coulombs lag säger att två laddningar drar eller stöter bort varandra på avstånd — men hur vet den ena laddningen att den andra finns där? Kvantelektrodynamikens svar är att de skickar fotoner mellan sig. Den elektriska kraften är helt enkelt ljuspartiklar som kastas fram och tillbaka. Fotonerna kallas virtuella, eftersom de aldrig går att fånga in och mäta; de dyker bara upp som mellansteg i räkningen. Två elektroner som studsar mot varandra gör det alltså inte genom något osynligt gummiband, utan genom ett utbyte.' },
      { type: 'p', html: 'En annan följd är att tomrummet inte är tomt. Partiklar och antipartiklar bubblar hela tiden upp ur vakuumet och försvinner igen innan de hunnit göra av sig. En elektron är därför alltid omgiven av ett myller av sådana kortlivade par, och myllret påverkar hur elektronen uppträder — mycket lite, men mätbart. Det är skälet till att elektronens magnetiska styrka inte är exakt 2, som en enklare teori förutsäger, utan 2,002 319 304 … Beräkningen och mätningen stämmer med varandra på över tio decimaler, vilket gör detta till den skarpaste jämförelsen mellan teori och experiment i hela naturvetenskapen.' },
      { type: 'p', html: 'Teorin fick sin färdiga form på 1940-talet genom Richard Feynman, Julian Schwinger och Sin-Itiro Tomonaga, som delade Nobelpriset 1965. Den fungerar lysande i de förhållandevis svaga elektriska fält vi normalt har omkring oss. Det som fortfarande är obeprövat är motsatta ytterligheten: alldeles intill en tung atomkärna är fältet av storleksordningen 10<sup>16</sup>&nbsp;volt per centimeter, långt bortom vad någon laser kan åstadkomma. Om teorin håller även där vet ingen säkert, och det är därför fysiker lägger ner så mycket möda på att fånga in tunga joner och mäta på dem.' }
    ]
  },
  {
    id: 'tensid',
    term: 'Tensid',
    former: ['tensid', 'tensiden', 'tensider', 'tensiderna', 'ytaktivt ämne', 'ytaktiva ämnen', 'ytaktiva ämnet'],
    kort: 'En molekyl med en ände som trivs i vatten och en ände som inte blandar sig med vatten. Tensider samlas i vätskors ytor, sänker ytspänningen och är det som gör att såpa löddrar och såpbubblor håller.',
    relaterade: ['viskositet'],
    body: [
      { type: 'p', html: 'En tensid är byggd som ett tändstickshuvud på en lång svans. Huvudet är elektriskt laddat eller polärt och dras till vattenmolekylerna. Svansen är en kedja av kol och väte som inte blandar sig med vatten, ungefär som olja: vattenmolekylerna håller hellre ihop med varandra än med svansen. Löser man tensider i vatten tränger de sig därför ut mot ytan, där huvudet kan ligga kvar i vattnet medan svansen sticker upp i luften. Diskmedel, schampo, tvål och såpa är alla fulla av tensider, och namnet kommer av latinets <em>tensio</em>, spänning.' },
      { type: 'p', html: 'När ytan täcks av tensider minskar ytspänningen, vattnets strävan att göra ytan så liten som möjligt. Men det är inte den lägre ytspänningen i sig som gör att det går att blåsa såpbubblor och inte bubblor av rent vatten. Det avgörande är vad tensiderna gör när hinnan tunnas ut: rinner vätskan ned och hinnan blir tunnare på ett ställe, glesnar tensiderna där. Ytspänningen blir då lokalt större, och skillnaden drar tillbaka vätska till det tunna stället. Hinnan lagar sig själv en stund, och bubblan håller längre.' },
      { type: 'p', html: 'Samma egenskap gör att tensider kan tvätta. Svansarna fastnar i fett och smuts, huvudena vänder sig utåt mot vattnet, och små klumpar av fett inneslutna i tensider kan sköljas bort. En bubbla av en helt ren vätska, utan tensider, saknar det självlagande skyddet och spricker oftast inom någon sekund.' }
    ]
  },
  {
    id: 'kapitzas-pendel',
    term: 'Kapitzas pendel',
    former: ['kapitzas pendel', 'kapitzapendel', 'kapitzapendeln', 'kapitsas pendel'],
    kort: 'En pendel som kan stå kvar med vikten rakt uppåt, utan att falla, om upphängningspunkten skakas tillräckligt snabbt upp och ned. Ett exempel på att en snabb svängning kan göra ett instabilt läge stabilt.',
    relaterade: [],
    body: [
      { type: 'p', html: 'Försök balansera en penna på fingertoppen. Det går en kort stund om du hela tiden flyttar handen, men så fort du slutar faller pennan. En pendel med vikten rakt ovanför upphängningspunkten har samma problem: läget är instabilt, och minsta knuff får den att välta. Men om upphängningspunkten skakas snabbt upp och ned, många gånger per sekund och med en liten amplitud, kan pendeln stå kvar rakt upp av sig själv. Den svajar lite fram och tillbaka kring lodlinjen men faller inte.' },
      { type: 'p', html: 'Förklaringen är att skakningen inte tar ut sig själv helt. Varje gång upphängningspunkten rycker uppåt och nedåt påverkas pendeln lite olika mycket beroende på hur den lutar, och i genomsnitt blir det kvar en liten kraft som drar den tillbaka mot det upprätta läget. Villkoret är att upphängningspunkten rör sig tillräckligt snabbt: dess största fart måste vara större än √(2·<em>g</em>·<em>l</em>), där <em>l</em> är pendelns längd. Eftersom amplituden är liten betyder det att accelerationen i skakningen måste vara många gånger större än tyngdaccelerationen.' },
      { type: 'p', html: 'Fenomenet beskrevs redan 1908, men det var den ryske fysikern Pjotr Kapitsa (Kapitza på engelska) som 1951 gav den förklaring som används i dag. Han fick senare Nobelpriset i fysik för sin forskning om mycket låga temperaturer. Samma idé, att en snabb svängning i genomsnitt kan skapa en stabiliserande kraft, används i jonfällor där enskilda laddade atomer hålls fast med elektriska fält som växlar riktning miljontals gånger per sekund, och den har också visat sig kunna hålla ett vätskeskikt kvar upp och ned och hindra bubblor från att spricka.' }
    ]
  },
  {
    id: 'viskositet',
    term: 'Viskositet',
    former: ['viskositet', 'viskositeten', 'viskositeter', 'viskositeterna',
             'viskositetsvärde', 'viskositetsvärdet', 'viskositetsgräns',
             'viskositetsgränsen', 'viskositetsintervall', 'viskositetsintervallet',
             'pascalsekund', 'pascalsekunden', 'pascalsekunder'],
    kort: 'Ett mått på hur trögt ett ämne flyter — hur hårt det gör motstånd när skikten inuti det ska glida förbi varandra. Vatten har låg viskositet, honung hög och sten allra högst.',
    relaterade: ['turbulens', 'superfluid', 'tensid'],
    body: [
      { type: 'p', html: 'Rör om i ett glas vatten och skeden möter nästan inget motstånd. Rör om i sirap och du måste ta i. Skillnaden är viskositeten: vätskans inre friktion. Tänk dig vätskan som en trave spelkort. Drar du det översta kortet åt sidan följer kortet under med en aning, och kortet under det en aning mindre. Viskositeten talar om hur stark den kopplingen är — hur stor kraft per ytenhet som krävs för att få två intilliggande skikt att glida förbi varandra med en viss hastighetsskillnad. SI-enheten heter pascalsekund (Pa·s). Luft ligger på omkring 10<sup>−5</sup>&nbsp;Pa·s, vatten på 10<sup>−3</sup>&nbsp;Pa·s, olivolja kring 10<sup>−1</sup>&nbsp;Pa·s och honung runt 10&nbsp;Pa·s.' },
      { type: 'p', html: 'Motståndet kommer av att molekylerna hakar i varandra. I en vätska sitter de tätt och dras till varandra, och för att flyta måste de hela tiden lossa sitt grepp och ta nytt. Värmer man vätskan får molekylerna mer rörelseenergi, greppet lossnar lättare och viskositeten sjunker — därför rinner honung ur burken så mycket villigare efter en stund i varmt vatten. I en gas är det tvärtom. Där finns knappt några bindningar alls; motståndet uppstår i stället genom att snabba molekyler flyger mellan skikten och tar med sig rörelsemängd. Värmer man en gas flyger molekylerna fortare, blandningen går snabbare och viskositeten <em>ökar</em>. Varm luft är alltså trögare än kall.' },
      { type: 'p', html: 'Skalan är enorm. Från luftens 10<sup>−5</sup>&nbsp;Pa·s upp till de allra styvaste bergarterna spänner den över drygt trettio tiopotenser. Beck, det svarta materialet från tjärframställning, ligger kring 10<sup>8</sup>&nbsp;Pa·s: det går att slå sönder med en hammare, men i ett berömt försök i Australien har det droppat ur en tratt ungefär vart tionde år sedan 1927. Glaciäris hamnar på 10<sup>13</sup>–10<sup>17</sup>&nbsp;Pa·s och jordens mantel kring 10<sup>21</sup>&nbsp;Pa·s. Just därför är viskositet alltid knutet till en tidsskala: nästan allting flyter, om man bara har tålamod att vänta tillräckligt länge på det.' }
    ]
  },
  {
    id: 'subduktion',
    term: 'Subduktion',
    former: ['subduktion', 'subduktionen', 'subduktionszon', 'subduktionszonen',
             'subduktionszoner', 'subduktionszonerna', 'subducera', 'subducerar', 'subducerad'],
    kort: 'När en av jordens tektoniska plattor glider ner under en annan och sjunker in i manteln. Där bildas djuphavsgravar, vulkankedjor och de kraftigaste jordbävningarna.',
    relaterade: ['viskositet'],
    body: [
      { type: 'p', html: 'Jordens yttersta skal är inte ett enda stycke utan ett femtontal styva plattor som sakta glider omkring, ungefär lika fort som naglar växer — några centimeter om året. Eftersom jorden inte blir större måste det som skapas någonstans försvinna någon annanstans. Ny havsbottenplatta bildas längs de undervattensryggar där plattor dras isär, och den gamla plattan görs av med genom subduktion: den dyker ner under sin granne och sjunker in i manteln.' },
      { type: 'image', src: 'begrepp/bilder/subduktion.jpg', alt: 'En tecknad genomskärning av jordskorpan och havet. Till vänster dras två plattor isär under havet, och röda pilar visar het mantel som stiger upp mellan dem. Till höger glider havsbottenplattan snett ner under en landplatta. Ovanför den nedåtgående plattan står en vulkan som har ett utbrott, och vid kontakten mellan plattorna är en jordbävning utmärkt med röda bågar.', caption: 'Havsbottenplattans väg från födelse till nedgång. Till vänster bildas ny platta där två plattor dras isär under havet. Plattan glider sedan åt höger och dyker ner under landplattan. Där de två plattorna kärvar mot varandra uppstår jordbävningar, och berg som delvis smälter på djupet stiger upp och föder vulkanen ovanför.', credit: 'Bild: Yug (CC BY-SA 2.5), via Wikimedia Commons' },
      { type: 'p', html: 'Vilken platta som åker ner avgörs av tätheten. Havsbottenplattor består av tyngre bergarter än kontinenterna och blir dessutom kallare och tätare med åldern, så det är i stort sett alltid havsbottnen som förlorar. På havsytan syns nedgången som en djuphavsgrav — Marianergraven, jordens djupaste punkt på nästan elva kilometer, är just en sådan. Med sig ner tar plattan vatten som suttit bundet i bergarterna. Vattnet pressas ut på djupet och sänker smältpunkten hos berget ovanför, som delvis smälter och stiger upp. Det är därför vulkankedjor som Andernas och Japans följer subduktionszonerna som ett band.' },
      { type: 'image', src: 'begrepp/bilder/subduktion-vulkankedja.jpg', alt: 'Flygfoto över ett dis- och molntäcke. Ur det sticker fyra snöklädda bergstoppar upp på rad: en stor, nära topp till höger och tre mindre längre bort.', caption: 'Vulkaner i Kaskadbergen i nordvästra USA, fotograferade från ett flygplan. Från vänster Mount Adams, Mount Hood (den svaga toppen), Mount Rainier i förgrunden och Mount St.&nbsp;Helens. De ligger på rad ett par hundra kilometer innanför kusten, ovanför det ställe där en havsbottenplatta glider ner under Nordamerika.', credit: 'Foto: Dllu (CC BY-SA 4.0), via Wikimedia Commons' },
      { type: 'p', html: 'Kontakten mellan de två plattorna kärvar samtidigt som de trycks mot varandra, och när greppet till slut släpper frigörs den upplagrade energin på en gång. Världens allra kraftigaste jordbävningar sitter därför i subduktionszoner, och eftersom brottytan ofta ligger under havet lyfts vattenmassan ovanför och skapar tsunamier. Att en platta över huvud taget kan böja sig nedåt är för övrigt märkligare än det låter: berget är stelt på människors tidsskala, men på miljontals år beter det sig som en oerhört trögflytande vätska.' }
    ]
  },
  {
    id: 'maxwelltid',
    term: 'Maxwelltid',
    former: ['maxwelltid', 'maxwelltiden', 'maxwelltider',
             'maxwells relaxationstid', 'maxwellrelaxationstid', 'relaxationstid', 'relaxationstiden'],
    kort: 'Den tid man måste vänta innan ett material slutar bete sig som en fjäder och börjar bete sig som en trögflytande vätska. Man får den genom att dividera viskositeten med materialets styvhet.',
    relaterade: ['viskositet'],
    body: [
      { type: 'p', html: 'Det finns en leksaksmassa, hoppgummi, som svarar helt olika beroende på hur snabbt man behandlar den. Kastar man en klump i golvet studsar den som en boll. Lämnar man samma klump på bordet över natten har den flutit ut till en pannkaka. Massan är varken fast eller flytande — den är båda, och vilket beteende som visar sig avgörs av tiden. Gränsen mellan de två kallas materialets maxwelltid, efter fysikern James Clerk Maxwell.' },
      { type: 'p', html: 'Bakom ligger en enkel modell: en fjäder och en trög dämpare kopplade efter varandra. Fjädern står för det elastiska, den del som fjädrar tillbaka när kraften släpper. Dämparen står för det trögflytande, den del som ger efter för gott. Snabba påfrestningar hinner bara fjädern reagera på, och materialet känns fast. Långsamma påfrestningar hinner dämparen släppa igenom, och materialet flyter. Maxwelltiden räknas ut genom att dividera viskositeten med styvheten (skjuvmodulen), och den anger var omslaget sker. Påfrestningar som är mycket kortare än maxwelltiden möts av ett fast ämne, påfrestningar som är mycket längre av en vätska.' },
      { type: 'p', html: 'För jordens mantel, med en viskositet kring 10<sup>21</sup>&nbsp;Pa·s och en styvhet kring 10<sup>11</sup>&nbsp;Pa, blir maxwelltiden ungefär 10<sup>10</sup> sekunder — några hundra år. Det förklarar två observationer som annars verkar motsäga varandra. En jordbävningsvåg, som passerar på sekunder, möter ett stelt berg och går rakt igenom. Men Skandinavien, som pressades ner av inlandsisen och blev av med den för tiotusen år sedan, reser sig fortfarande någon centimeter om året — för på den tidsskalan är samma berg en vätska som långsamt rinner tillbaka på plats.' }
    ]
  },
  {
    id: 'absoluta-nollpunkten',
    term: 'Absoluta nollpunkten',
    former: ['absoluta nollpunkten', 'absolut nollpunkt'],
    kort: 'Den lägsta temperatur som över huvud taget kan finnas: −273,15 °C, eller 0 kelvin. Där har partiklarnas värmerörelse i princip helt stannat av.',
    relaterade: ['supraledare', 'superfluid', 'laserkylning'],
    body: [
      { type: 'p', html: 'Temperatur är egentligen ett mått på hur mycket ett ämnes atomer och molekyler rör sig: i het ånga far vattenmolekylerna omkring i hög fart, i kallt is-vatten kryper de långsamt. Kyler man något blir rörelsen mindre och mindre — och då måste det finnas en botten, en temperatur där rörelsen inte kan bli mindre. Den bottnen kallas den absoluta nollpunkten och ligger vid −273,15&nbsp;°C. Kelvinskalan är byggd så att den börjar precis där: 0&nbsp;K är absoluta nollpunkten, och en grad på kelvinskalan är lika stor som en grad Celsius.' },
      { type: 'p', html: 'Nollpunkten går att komma hur nära som helst — men aldrig att nå exakt. Dels säger termodynamiken att varje kylsteg bara tar bort en del av den värme som finns kvar, dels säger kvantmekaniken att partiklar aldrig kan ligga helt stilla: även vid 0&nbsp;K finns en liten kvarvarande darrning som kallas nollpunktsrörelse. Med laserkylning och magnetfällor har forskare ändå kylt små gasmoln till under en miljarddels kelvin — kallare än någon naturlig plats i universum.' },
      { type: 'p', html: 'Det är nära den absoluta nollpunkten som materiens konstigaste sidor visar sig: metaller som leder ström utan motstånd (supraledning), vätskor som rinner utan friktion (superfluiditet) och gasmoln där tusentals atomer smälter samman till en enda gemensam kvantvåg (Bose–Einstein-kondensat).' }
    ]
  },
  {
    id: 'bose-einstein-kondensat',
    term: 'Bose–Einstein-kondensat',
    former: ['bose–einstein-kondensat', 'bose-einstein-kondensat', 'bose–einstein-kondensatet', 'bose-einstein-kondensatet', 'bose–einstein-kondensaten', 'bose-einstein-kondensaten', 'kondensat', 'kondensatet', 'kondensaten', 'rubidiumkondensat', 'rubidiumkondensatet', 'rubidiumkondensaten', 'kaliumkondensat', 'kaliumkondensatet', 'atomkondensat', 'molekylkondensat', 'molekylkondensatet', 'molekylkondensaten'],
    kort: 'Den kallaste form av materia som går att tillverka: en gas där alla atomer har fallit ner i samma kvanttillstånd och tillsammans beter sig som en enda gemensam våg.',
    relaterade: ['absoluta-nollpunkten', 'boson', 'superfluid', 'kvantmekanik'],
    body: [
      { type: 'p', html: 'I en vanlig gas far atomerna omkring huller om buller, var och en med sin egen fart och sin egen riktning. Ju kallare gasen blir, desto trögare rör de sig — och kyler man tillräckligt hårt händer något som inte har någon motsvarighet i vardagen: atomerna slutar vara enskilda partiklar. I stället samlas de allihop i det lägsta energitillstånd som finns, och hela molnet beskrivs av en enda gemensam kvantvåg. Det är ett Bose–Einstein-kondensat, ibland kallat materiens femte aggregationstillstånd vid sidan av fast, flytande, gas och plasma.' },
      { type: 'image', src: 'begrepp/bilder/bose-einstein-kondensat.jpg', alt: 'Tre färgade tredimensionella diagram bredvid varandra. Det vänstra är en låg, bred kulle, det mellersta har en smal topp på en bred kulle, och det högra är nästan bara en smal, hög topp.', caption: 'Ett av de första kondensaten, gjort av rubidiumatomer i Colorado 1995. Diagrammen visar hur atomernas hastigheter fördelar sig. Till vänster är molnet en vanlig, kall gas med blandade hastigheter. I mitten har en del av atomerna fallit ner i samma tillstånd och bildar den smala toppen, och till höger är nästan hela molnet ett kondensat.', credit: 'Bild: NIST/JILA/CU-Boulder (public domain), via Wikimedia Commons' },
      { type: 'p', html: 'Att det över huvud taget är möjligt beror på vilken sorts partiklar atomerna är. Naturens partiklar delas i två familjer: fermioner, som vägrar dela tillstånd med varandra, och bosoner, som tvärtom gärna gör det. Atomer med ett jämnt totalt antal byggstenar räknas som bosoner, och det är bara sådana som kan kondensera. Fenomenet förutsades av Satyendra Nath Bose och Albert Einstein 1924–1925, men först 1995 lyckades någon framställa det i ett laboratorium — med hjälp av laserkylning och magnetfällor, som tillsammans kan pressa ner ett litet gasmoln till några miljarddels grader över den absoluta nollpunkten. Upptäckten gav Nobelpriset i fysik 2001.' },
      { type: 'p', html: 'Ett kondensat är kallare än någon plats som finns naturligt i universum, och just därför användbart. Eftersom alla atomer svänger i takt fungerar molnet som en materievåg som går att dela i två delar, skicka olika vägar och sedan lägga ihop igen — samma trick som med ljus i en interferometer, fast med atomer som har massa och därför känner av tyngdkraften. Sådana mätningar hör i dag till de känsligaste som finns för acceleration, rotation och små skillnader i gravitationen.' }
    ]
  },
  {
    id: 'bethe-strang',
    term: 'Bethe-sträng',
    former: ['bethe-sträng', 'bethe-strängen', 'bethe-strängar', 'bethe-strängarna', 'bethesträng', 'bethesträngar', 'bethe-ansatsen', 'bethe-ansats'],
    kort: 'Ett kluster av partiklar som hålls ihop enbart av sin inbördes dragningskraft, och som bara kan finnas i ett system där rörelsen är begränsad till en enda riktning.',
    relaterade: ['bose-einstein-kondensat', 'absoluta-nollpunkten', 'kvantmekanik'],
    body: [
      { type: 'p', html: 'De flesta saker som sitter ihop gör det med hjälp av en bindning: atomerna i en vattenmolekyl delar elektroner, järnatomerna i en spik hålls samman av ett metallgitter. En Bethe-sträng har ingenting sådant. Det är helt enkelt några partiklar som dras mot varandra och som därför rör sig som ett enda objekt, ungefär som några magnetkulor som klibbar ihop till en kedja när man lägger dem på rad.' },
      { type: 'p', html: 'Det märkliga är att kedjan bara kan finnas i en dimension, alltså i ett system där partiklarna bara kan röra sig fram och tillbaka längs en linje. På en linje kan två partiklar inte gå förbi varandra utan att mötas, och då får dragningskraften något att hålla fast i. Öppnar man de andra två riktningarna kan partiklarna smita åt sidan, och kedjan löses upp. Den energi som höll ihop den går då över i rörelse, så partiklarna far i väg fortare än förut.' },
      { type: 'p', html: 'Namnet kommer från Hans Bethe, som 1931 räknade ut alla tillstånd i en lång rad av kvantmagneter. Bland lösningarna fanns just sådana här sammanbundna grupper, och när man ritar upp dem i ett diagram hamnar de på rad som pärlor på ett snöre. Det är därför de kallas strängar, vilket inte har någonting med strängteori att göra. Räknemetoden Bethe uppfann, Bethe-ansatsen, används än i dag i allt från magnetism till kalla gaser.' }
    ]
  },
  {
    id: 'bindningsenergi',
    term: 'Bindningsenergi',
    former: ['bindningsenergi', 'bindningsenergin', 'bindningsenergier', 'bindningsenergierna'],
    kort: 'Den energi som krävs för att plocka isär något som sitter ihop, till exempel en molekyl, en atomkärna eller ett kluster av atomer.',
    relaterade: ['bethe-strang', 'karnfusion', 'kvantmekanik'],
    body: [
      { type: 'p', html: 'Allt som hänger ihop gör det för att det kostar energi att dra isär delarna. Precis hur mycket energi det kostar kallas bindningsenergin. Den går att tänka på som en grop: delarna ligger på botten, och för att lyfta upp dem över kanten och skilja dem åt måste man tillföra minst lika mycket energi som gropen är djup.' },
      { type: 'p', html: 'Gropen fungerar också åt andra hållet. När delar som förut var fria faller ner i gropen och binds ihop frigörs samma mängd energi, och den måste ta vägen någonstans: som ljus, som värme eller som ren rörelse hos det som blir kvar. Det är därför det lyser om en atomkärna som bildas och därför atomer far i väg snabbare när ett kluster brister.' },
      { type: 'p', html: 'Storleken varierar oerhört mycket. En kemisk bindning i en molekyl ligger på några elektronvolt, medan bindningsenergin per byggsten i en atomkärna är miljontals gånger större. I andra änden finns kluster i ultrakalla gaser som hålls ihop av tiotusendels miljarddels grader värd av energi, och som därför bara överlever nära den absoluta nollpunkten.' }
    ]
  },
  {
    id: 'boson',
    term: 'Boson',
    former: ['boson', 'bosonen', 'bosoner', 'bosonerna'],
    kort: 'En partikel av den familj som gärna samsas i samma kvanttillstånd — motsatsen till fermionerna, som aldrig kan dela tillstånd med varandra.',
    relaterade: ['spinn', 'higgsbosonen', 'bose-einstein-kondensat', 'foton', 'fermion'],
    body: [
      { type: 'p', html: 'Alla partiklar i naturen tillhör en av två familjer, och gränsen mellan dem dras av en egenskap som kallas spinn — ett slags inbyggd rotation som bara kan ha bestämda värden. Partiklar med halvtaligt spinn kallas fermioner: elektroner, protoner och neutroner hör dit. Partiklar med heltaligt spinn kallas bosoner, och dit hör bland annat ljuspartikeln fotonen.' },
      { type: 'p', html: 'Skillnaden i beteende är dramatisk. Två fermioner kan aldrig befinna sig i exakt samma tillstånd samtidigt — det är därför elektronerna i en atom tvingas fördela sig på olika skal i stället för att alla lägga sig innerst, och i förlängningen därför materia tar plats. Bosoner har ingen sådan spärr. Tvärtom blir det mer sannolikt att en boson hamnar i ett visst tillstånd ju fler som redan finns där. Laserns skarpa stråle bygger på just den flockningen: alla fotoner marscherar i takt.' },
      { type: 'p', html: 'Sammansatta objekt räknas efter hur många byggstenar de innehåller. En atom med jämnt totalt antal protoner, neutroner och elektroner beter sig utåt som en boson, och kan därför bilda ett Bose–Einstein-kondensat om den kyls tillräckligt. Med udda antal blir atomen i stället en fermion och vägrar — sådana gaser måste kylas på helt andra sätt, och beter sig då som elektronerna i en metall snarare än som ljus i en laser.' }
    ]
  },
  {
    id: 'ekvivalensprincipen',
    term: 'Ekvivalensprincipen',
    former: ['ekvivalensprincipen', 'ekvivalensprincip', 'ekvivalensprinciper', 'ekvivalensprincipsförsök'],
    kort: 'Påståendet att den massa som gör ett föremål trögt att sätta i rörelse är exakt samma massa som gör det tungt — och därför faller allting lika fort.',
    relaterade: ['relativitetsteori'],
    body: [
      { type: 'p', html: 'Massa dyker upp på två helt olika ställen i fysiken. Dels bestämmer den hur trögt ett föremål är: ju större massa, desto mer kraft krävs för att ändra dess rörelse. Dels bestämmer den hur hårt jorden drar i föremålet. Det finns ingen självklar anledning till att de två talen skulle vara samma sak — men de är det, och det är innebörden av ekvivalensprincipen.' },
      { type: 'p', html: 'Följden är den observation som brukar tillskrivas Galileo Galilei: släpper man två föremål samtidigt landar de samtidigt, hur olika de än är, så länge luftmotståndet inte lägger sig i. En tung sten dras visserligen hårdare av jorden, men den är i exakt samma grad trögare att sätta i rörelse, och de två effekterna tar ut varandra. Den mest sedda demonstrationen gjordes 1971 på månen, där en hammare och en fjäder släpptes framför en tv-kamera och landade i samma ögonblick.' },
      { type: 'p', html: 'Albert Einstein tog principen ett steg längre och gjorde den till grunden för den allmänna relativitetsteorin: eftersom allt faller lika fort går det inte att med något experiment inne i en sluten hiss avgöra om hissen står stilla i ett gravitationsfält eller accelererar ute i rymden. Skulle det någon gång visa sig att två ämnen faller olika fort, om än med en obetydlighet, skulle det peka mot en okänd kraft — och därför mäts saken om och om igen, med allt bättre metoder. Hittills har principen hållit i varje test.' }
    ]
  },
  {
    id: 'atominterferometri',
    term: 'Atominterferometri',
    former: ['atominterferometri', 'atominterferometrin', 'atominterferometer', 'atominterferometern', 'atominterferometrar', 'atominterferometrarna'],
    kort: 'En mätmetod där ett moln av atomer behandlas som en våg: den delas i två delar som går olika vägar och läggs ihop igen, och mönstret som uppstår avslöjar minsta skillnad mellan vägarna.',
    relaterade: ['interferens', 'bose-einstein-kondensat', 'kvantmekanik', 'materievag'],
    body: [
      { type: 'p', html: 'Kvantfysikens kanske mest överraskande besked är att materia beter sig som vågor. En atom som rör sig har en våglängd, precis som ljus, och kan därför göra allt som vågor gör: böja av runt hinder, mötas och förstärka varandra, eller mötas och släcka ut varandra. Våglängden är visserligen försvinnande liten för vardagliga föremål, men för en atom som kylts nästan till stillastående blir den fullt mätbar.' },
      { type: 'p', html: 'En atominterferometer utnyttjar detta. I stället för halvgenomskinliga speglar används korta laserpulser, som delar atommolnet så att det tar två vägar samtidigt — en aning högre upp och en aning längre ner, eller åt två håll. En stund senare förs delarna ihop igen. Har de två vägarna varit exakt likvärdiga hamnar atomerna i ett bestämt tillstånd; har den ena vägen varit det allra minsta annorlunda syns det direkt som en förskjutning i mönstret.' },
      { type: 'p', html: 'Eftersom atomer har massa känner de av tyngdkraften, och det gör metoden extremt känslig för acceleration. Med atominterferometrar mäts i dag tyngdaccelerationen med många decimalers noggrannhet, och de används för att kartlägga berggrund, hitta hålrum under mark och navigera utan satellitsignal. Noggrannheten växer snabbt med hur länge atomerna hinner falla fritt — vilket är skälet till att sådana instrument gärna vill upp i tyngdlöshet, där fallet aldrig tar slut.' }
    ]
  },
  {
    id: 'altermagnetism',
    term: 'Altermagnetism',
    former: ['altermagnetism', 'altermagnetismen', 'altermagnet', 'altermagneter', 'altermagneterna', 'altermagnetisk', 'altermagnetiskt', 'altermagnetiska'],
    kort: 'En tredje sorts magnetism, identifierad på 2020-talet: materialet är omagnetiskt utåt som en antiferromagnet, men elektronerna beter sig som i en ferromagnet.',
    relaterade: ['spinn', 'gitter'],
    body: [
      { type: 'p', html: 'I skolan möter man en sorts magnetism: den i kylskåpsmagneter och kompassnålar, som kallas ferromagnetism. Där pekar elektronernas små inbyggda magneter — deras spinn — åt samma håll, och materialet får ett magnetfält utåt. Sedan länge känner fysiken också till antiferromagneter, där grannatomernas spinn pekar åt varsitt håll och tar ut varandra, så att materialet utåt sett är helt omagnetiskt.' },
      { type: 'p', html: 'Altermagneter är något mittemellan — och blev allmänt accepterade som en egen, tredje klass först runt 2022. Precis som i en antiferromagnet pekar grannspinnen åt motsatta håll, så inget magnetfält läcker ut. Men atomerna med motsatt spinn sitter dessutom <em>vridna</em> i förhållande till varandra i kristallgittret, och den vridningen gör att elektroner med olika spinn ändå får olika energi och rör sig olika lätt — precis det som annars är ferromagnetens signum.' },
      { type: 'p', html: 'Kombinationen är het inom forskningsfältet spinntronik, som vill bygga elektronik där informationen bärs av spinn i stället för laddning: altermagneter kan växlas mycket snabbt, störs inte av yttre magnetfält och läcker inga egna fält som stör grannkomponenterna.' }
    ]
  },
  {
    id: 'exciterat-tillstand',
    term: 'Exciterat tillstånd',
    former: ['exciterat tillstånd', 'exciterade tillstånd', 'exciterade tillståndet', 'exciterade tillstånden', 'exciterad', 'exciterat', 'exciterade', 'exciteras', 'excitation', 'excitationen', 'excitationer', 'deexciteras', 'deexcitation'],
    kort: 'Ett tillstånd där en atom, atomkärna eller molekyl bär på mer energi än sitt lägsta möjliga tillstånd — som en uppdragen fjäder som väntar på att få släppa ut sin energi.',
    relaterade: ['spinn', 'spektrum'],
    body: [
      { type: 'p', html: 'Elektronerna i en atom kan inte ha vilken energi som helst — de är hänvisade till bestämda energinivåer, ungefär som pinnarna i en stege. Det lägsta steget kallas grundtillståndet, och där ligger atomen om den får vara i fred. Träffas atomen av exakt rätt energiportion — till exempel en ljuspartikel, en foton — kan en elektron lyftas till ett högre steg. Då säger man att atomen är <em>exciterad</em>, eller befinner sig i ett exciterat tillstånd.' },
      { type: 'p', html: 'Ett exciterat tillstånd är nästan alltid kortlivat. Efter en bråkdels sekund faller elektronen tillbaka ner (atomen <em>deexciteras</em>) och energiskillnaden skickas ut som en foton med exakt den våglängd som motsvarar hoppet. Det är därför varje grundämne lyser med sina egna karakteristiska färger — det är så neonskyltar får sitt röda sken, norrskenet sina färger och astronomer kan avgöra vad avlägsna stjärnor består av. Även atomkärnor kan exciteras; när de faller tillbaka skickar de ut gammastrålning.' },
      { type: 'p', html: 'Ordet kommer från engelskans <em>excited state</em> — men på svenska heter det alltid exciterad, aldrig ”upphetsad”.' }
    ]
  },
  {
    id: 'fotonisk-kristall',
    term: 'Fotonisk kristall',
    former: ['fotonisk kristall', 'fotoniska kristaller', 'fotoniska kristallen', 'fotoniska kristallerna'],
    kort: 'Ett material med ett inbyggt, regelbundet mönster i nanostorlek som bestämmer vilka ljusvåglängder som får passera — ett slags kristallgitter för ljus.',
    relaterade: ['gitter', 'interferens', 'metamaterial'],
    body: [
      { type: 'p', html: 'I en vanlig kristall sitter atomerna i ett regelbundet mönster som styr hur elektroner kan röra sig genom materialet — vissa energier är tillåtna, andra förbjudna. En fotonisk kristall gör exakt samma sak, fast för ljus: materialet är uppbyggt av ett regelbundet mönster av två ämnen med olika ljusbrytning, upprepat med ett avstånd i samma storleksordning som ljusets våglängd (några hundra nanometer för synligt ljus).' },
      { type: 'p', html: 'När ljus försöker ta sig igenom mönstret reflekteras små delvågor från varje lager, och för vissa våglängder släcker eller förstärker delvågorna varandra genom interferens. Resultatet blir ”förbjudna band”: våglängder som helt enkelt inte kan färdas genom materialet utan kastas tillbaka. Naturen kom på tricket långt före oss — morphofjärilens metalliskt blå vingar, opalers färgspel och påfågelns stjärtfjädrar får sina färger från mikroskopiska mönster, inte från pigment. Det kallas strukturfärg och bleknar aldrig.' },
      { type: 'p', html: 'Tekniskt används fotoniska kristaller bland annat i specialoptiska fibrer, i effektivare lysdioder och lasrar, och som byggsten i framtida kretsar där ljus i stället för elektroner bär informationen.' }
    ]
  },
  {
    id: 'koronagraf',
    term: 'Koronagraf',
    former: ['koronagraf', 'koronagrafen', 'koronagrafer', 'koronagraferna'],
    kort: 'Ett instrument i ett teleskop som stänger ute det starka ljuset från en stjärna, så att det svaga ljuset från planeter och stoftskivor runt stjärnan blir synligt.',
    relaterade: ['exoplanet', 'diffraktion'],
    body: [
      { type: 'p', html: 'Tänk dig att du försöker se en eldfluga som flyger alldeles intill en stark strålkastare. Eldflugan finns där, men strålkastaren bländar så mycket att du aldrig ser den. Så är det att leta efter planeter kring andra stjärnor: en stjärna kan lysa hundratals miljoner gånger starkare än en planet som kretsar runt den, och planetens svaga ljus drunknar i stjärnans sken.' },
      { type: 'p', html: 'En koronagraf löser det genom att skymma stjärnan inne i teleskopet. Det enklaste sättet är en liten mask som täcker stjärnans bild, ungefär som när du håller upp handen framför solen för att se något bredvid den. Men ljus böjer av runt kanter (diffraktion), och ojämnheter i speglarna sprider ljuset, så en del av stjärnljuset läcker ändå förbi. Moderna koronagrafer har därför fler masker och speglar vars yta kan formas om med tusentals små ställdon. Instrumentet mäter hur mycket ljus som fortfarande slipper igenom och justerar speglarna tills ljuset tar ut sig självt i området där planeterna ska sökas.' },
      { type: 'p', html: 'Namnet kommer från solforskningen. Den första koronagrafen byggdes på 1930-talet av den franske astronomen Bernard Lyot för att kunna se solens korona, den tunna yttre atmosfären som annars bara syns vid en total solförmörkelse. I dag används tekniken både på marken och i rymdteleskop, och målet är att en dag kunna fotografera jordlika planeter kring andra stjärnor.' }
    ]
  },
  {
    id: 'herbig-haro-objekt',
    term: 'Herbig-Haro-objekt',
    former: ['herbig-haro-objekt', 'herbig-haro-objektet', 'herbig-haro-objekten'],
    kort: 'En lysande fläck i rymden där en gasstråle från en nyfödd stjärna krockar med gasen och stoftet runt omkring och hettar upp det.',
    relaterade: ['protostjarna', 'ackretionsskiva'],
    body: [
      { type: 'p', html: 'När en stjärna bildas faller gas in mot den från en snurrande skiva. Allt kan inte falla in. En del av gasen slungas i stället ut i två smala strålar, åt var sitt håll längs stjärnans rotationsaxel, med hastigheter på hundratals kilometer i sekunden.' },
      { type: 'p', html: 'Själva strålen är svår att se. Men där den krockar med den långsammare gasen runt omkring bildas chockvågor, ungefär som när en snabb båt plöjer genom stilla vatten. I chockvågorna värms gasen upp och börjar lysa, och då blir strålens väg synlig som en rad små, ljusa knutar och bågar. Det är de fläckarna som kallas Herbig-Haro-objekt, efter de två astronomer som kring 1950 först studerade dem närmare, George Herbig och Guillermo Haro.' },
      { type: 'p', html: 'Eftersom stjärnorna bildas djupt inne i stoftmoln är många Herbig-Haro-objekt dolda i synligt ljus. I infrarött syns de bättre, bland annat för att uppvärmda vätemolekyler lyser just där. Strålarna avslöjar alltså var nya stjärnor håller på att födas, även när stjärnan själv inte går att se. De lever inte länge: på några tusen år flyttar sig knutarna märkbart och bleknar bort.' }
    ]
  },
  {
    id: 'diffraktion',
    term: 'Diffraktion',
    former: ['diffraktion', 'diffraktionen', 'diffraktera', 'diffrakterar', 'diffrakterat', 'diffraktiv', 'diffraktivt', 'diffraktiva', 'ljusdiffraktion', 'ljusdiffraktionen', 'elektrondiffraktion', 'elektrondiffraktionen', 'röntgendiffraktion', 'röntgendiffraktionen'],
    kort: 'Vågors förmåga att böja av runt kanter och breda ut sig efter en öppning i stället för att gå spikrakt fram. Effekten blir tydlig först när öppningen eller hindret är ungefär lika stort som våglängden.',
    relaterade: ['interferens', 'gitter'],
    body: [
      { type: 'p', html: 'Stå i ett rum bredvid det där någon pratar och du hör vad som sägs, trots att du inte kan se personen. Ljudet kommer inte rakt igenom väggen — det böjer av runt dörrkarmen och sprider sig in i rummet. Samma sak händer med vågorna i en hamn: de smiter in genom hamninloppet och fortsätter som halvcirklar innanför, i stället för att bara fortsätta rakt fram i en smal remsa. Fenomenet kallas diffraktion, och det är något alla vågor gör.' },
      { type: 'p', html: 'Att böjningen sker beror på att varje punkt i vågfronten fungerar som en egen liten källa till nya vågor. Där öppningen är bred tar de nya vågorna nästan ut varandra åt sidorna och vågen fortsätter mest rakt fram. Där öppningen är smal finns det för få punkter för att det ska ske, och vågen vecklar ut sig som en solfjäder. Tumregeln är att avböjningen blir märkbar när öppningen krymper ner mot våglängdens storlek.' },
      { type: 'p', html: 'För ljus är våglängden bara några tiondels mikrometer, och därför märks diffraktionen sällan i vardagen — en dörröppning är miljontals våglängder bred. Men den finns där. Den är förklaringen till färgspelet på en cd-skiva, till varför gatlyktor får taggiga strålar i en kameras bilder, och till varför inget mikroskop kan visa detaljer mycket mindre än ljusets våglängd, hur bra linserna än är. Elektroner och neutroner diffrakterar också, vilket både bevisar att materia har vågegenskaper och används för att kartlägga atomernas placering i kristaller.' }
    ]
  },
  {
    id: 'koherens',
    term: 'Koherens',
    former: ['koherens', 'koherensen', 'koherent', 'koherenta', 'koherent ljus', 'inkoherent', 'inkoherenta', 'inkoherens', 'inkoherensen', 'inkoherent ljus', 'partiellt koherent', 'koherenslängd', 'koherenslängden'],
    kort: 'Hur väl vågorna i en ljusstråle håller takten med varandra. Koherent ljus har en fast fasrelation mellan olika delar av strålen och kan därför ge tydliga interferensmönster.',
    relaterade: ['interferens', 'laser', 'diffraktion'],
    body: [
      { type: 'p', html: 'Tänk på en läktare där publiken gör vågen. Om alla följer samma taktkänsla rullar vågen jämnt runt arenan — det är koherens. Om var och en reser sig när det faller hen in blir det bara ett myller. Ljus fungerar likadant: vågorna kan svänga i en gemensam takt eller helt oberoende av varandra.' },
      { type: 'p', html: 'En glödlampa och solen ger inkoherent ljus. Där skickar miljarder atomer ut korta vågtåg oberoende av varandra, med slumpmässiga starttider och en salig blandning av våglängder. En laser gör tvärtom: alla atomer förmås att skicka ut sitt ljus i takt, med samma våglängd och samma fas. Sådant ljus kan färdas långt innan takten går förlorad — avståndet kallas koherenslängd och kan vara allt från några mikrometer till många kilometer.' },
      { type: 'p', html: 'Koherensen avgör om interferens går att se. Två koherenta strålar som möts ger ett stabilt mönster av ljusa och mörka band, eftersom vilka delar som förstärker och släcker varandra ligger fast. Två inkoherenta strålar ger också interferens i varje ögonblick, men mönstret hoppar omkring så snabbt att ögat och kameran bara ser ett jämngrått medelvärde. Det är därför precisionsmätningar med interferometrar, holografi och de flesta optiska experiment behöver laserljus — och därför man inte ser interferensränder från två vanliga taklampor.' }
    ]
  },
  {
    id: 'fasforskjutning',
    term: 'Fasförskjutning',
    former: ['fasförskjutning', 'fasförskjutningen', 'fasförskjutningar', 'faskift', 'faskiftet', 'fasfördröjning', 'fasfördröjningen', 'fasfördröjande', 'motfas', 'fasförhållande', 'fasförhållanden', 'fasrelation', 'fasrelationen', 'fasmönster', 'fasmönstret'],
    kort: 'Hur mycket en våg ligger före eller efter en annan i sin svängning. En halv våglängds förskjutning gör att två annars lika vågor släcker ut varandra helt.',
    relaterade: ['interferens', 'koherens', 'diffraktion'],
    body: [
      { type: 'p', html: 'Två barn i varsin gunga kan gunga precis lika högt och lika snabbt och ändå se helt olika ut: antingen åker de fram och tillbaka tillsammans, eller så möts de på mitten hela tiden. Skillnaden är var i svängningen de befinner sig — deras fas. Ligger den ena ett halvt varv efter den andra säger man att de går i motfas.' },
      { type: 'p', html: 'För vågor mäts fasförskjutningen oftast i grader eller i delar av en våglängd. Två vågor i fas har toppar på samma ställen och förstärker varandra; två vågor i motfas har topp mot dal och tar ut varandra. Det vanligaste sättet att skapa en fasförskjutning är att låta den ena vågen gå en längre väg. En extra väglängd på en halv våglängd svarar mot ett halvt varvs förskjutning, en hel våglängd mot ett helt varv — och ett helt varv syns inte alls, eftersom vågen då ser likadan ut igen.' },
      { type: 'p', html: 'Just kopplingen mellan väg och fas gör fasförskjutningen till ett verktyg. Antireflexbehandlingen på ett par glasögon är ett skikt vars tjocklek är vald så att ljuset som studsar på ovansidan och ljuset som studsar på undersidan möts i motfas och släcker varandra. Ljudet i ett par brusreducerande hörlurar tystas på samma sätt, med en motvåg. Och eftersom faskiftet från en given väglängd beror på våglängden fungerar sådana knep bara i ett begränsat färg- eller frekvensband — resten smiter förbi.' }
    ]
  },
  {
    id: 'gitter',
    term: 'Gitter',
    former: ['gitter', 'gittret', 'kristallgitter', 'kristallgittret', 'atomgitter', 'atomgittret', 'metallgitter', 'metallgittret', 'gitterstruktur', 'gitterstrukturen', 'bikakegitter', 'bikakegittret', 'kiselgitter', 'kiselgittret'],
    kort: 'Det regelbundna, upprepade mönster som atomerna bildar i en kristall. Ordet används också om optiska gitter — täta mönster av spalter eller spår som delar upp ljus i sina färger.',
    relaterade: ['fotonisk-kristall', 'interferens', 'tidskristall', 'diffraktionsgitter'],
    body: [
      { type: 'p', html: 'I ett fast ämne som är kristallint — metaller, salt, is, diamant — sitter atomerna inte huller om buller utan i ett strikt geometriskt mönster som upprepar sig i alla riktningar: ett kristallgitter. Gittret avgör många av materialets egenskaper. Att diamant och grafit är så olika trots att båda är rent kol beror helt på hur kolatomernas gitter ser ut. Värme i ett fast ämne är i själva verket vibrationer som fortplantar sig genom gittret, och när elektroner krockar med gittrets vibrationer uppstår elektriskt motstånd.' },
      { type: 'p', html: 'Inom optiken betyder gitter något besläktat men annorlunda: en skiva med tusentals tätt liggande, jämnt fördelade spalter eller spår. När ljus passerar böjs det olika mycket beroende på våglängd, och genom interferens delas ljuset upp i ett skarpt spektrum — mycket skarpare än genom ett prisma. Det är samma effekt som gör att en cd-skivas undersida skimrar i regnbågens färger: de tätt packade dataspåren fungerar som ett gitter.' }
    ]
  },
  {
    id: 'interferens',
    term: 'Interferens',
    former: ['interferens', 'interferensen', 'interferera', 'interfererar', 'interfererade', 'interferensmönster', 'interferensmönstret'],
    kort: 'När två vågor möts och lägger ihop sig: vågtopp på vågtopp förstärker varandra, medan vågtopp på vågdal släcker ut varandra.',
    relaterade: ['fotonisk-kristall', 'gitter'],
    body: [
      { type: 'p', html: 'Släpp två stenar samtidigt i en stilla damm och titta där ringarna korsas: på vissa ställen gungar vattnet extra kraftigt, på andra ligger det nästan stilla. Det är interferens. När två vågor möts adderas de helt enkelt — kommer topp och topp samtidigt blir resultatet en dubbelt så hög topp (konstruktiv interferens), kommer topp och dal samtidigt tar de ut varandra (destruktiv interferens).' },
      { type: 'p', html: 'För ljus är interferensen själva beviset på att ljus är en vågrörelse. Skickas ljus genom två smala spalter bildas ett randmönster av ljusa och mörka band på en skärm bakom — ljust där vågorna förstärker varandra, mörkt där de släcker ut varandra. Samma fenomen ger såpbubblans och oljefläckens skiftande färger: ljus som studsar på hinnans över- och undersida interfererar, och vilka färger som förstärks beror på hinnans tjocklek.' },
      { type: 'p', html: 'Interferens är också ett av fysikens vassaste mätverktyg. Instrument som delar en ljusstråle i två vägar och låter dem mötas igen — interferometrar — kan avslöja väglängdsskillnader mindre än en tusendel av en atomdiameter. Det var så gravitationsvågor upptäcktes 2015.' }
    ]
  },
  {
    id: 'kiralitet',
    term: 'Kiralitet',
    former: ['kiralitet', 'kiraliteten', 'kiral', 'kiralt', 'kirala'],
    kort: 'Egenskapen att skilja sig från sin egen spegelbild — som en höger- och en vänsterhand. Molekyler, kristaller och till och med ljus kan vara kirala.',
    body: [
      { type: 'p', html: 'Håll upp händerna framför dig: de är varandras spegelbilder, men hur du än vrider och vänder går de inte att lägga exakt ovanpå varandra. Ett föremål med den egenskapen kallas kiralt — ordet kommer från grekiskans <em>cheir</em>, hand. En kula eller en slät mugg är däremot inte kiral: dess spegelbild är identisk med originalet.' },
      { type: 'p', html: 'Många molekyler är kirala och finns i en ”höger-” och en ”vänsterversion” med samma atomer i samma ordning. Det låter harmlöst, men kroppens mottagarmolekyler är själva kirala och känner skillnad: molekylen limonen luktar apelsin i den ena spegelformen och terpentinaktigt barr i den andra, och inom läkemedelsutveckling kan spegelformerna ha helt olika medicinsk effekt. Nästan allt liv på jorden använder dessutom bara den ena spegelformen av sina aminosyror — varför är fortfarande en olöst gåta.' },
      { type: 'p', html: 'Även ljus kan vara kiralt: i cirkulärpolariserat ljus skruvar sig det elektriska fältet som en spiral, medurs eller moturs, längs strålens väg. Sådant ljus växelverkar olika starkt med höger- och vänsterversionen av en kiral molekyl, vilket gör det till ett fint verktyg för att skilja spegelformer åt.' }
    ]
  },
  {
    id: 'kosmologiska-konstanten',
    term: 'Kosmologiska konstanten',
    former: ['kosmologiska konstanten', 'kosmologisk konstant'],
    kort: 'En term i Einsteins ekvationer, betecknad Λ (lambda), som ger tomma rymden en inbyggd energi. I dag är den enklaste förklaringen till att universums expansion accelererar.',
    relaterade: ['mork-energi', 'mork-materia'],
    body: [
      { type: 'p', html: 'När Einstein 1917 använde sin allmänna relativitetsteori på hela universum stötte han på ett problem: ekvationerna vägrade att ge det stillastående universum alla på den tiden trodde på — gravitationen borde få allting att dras ihop. Han lade därför till en extra term, den kosmologiska konstanten Λ, som fungerar som ett utåtriktat tryck och kunde hålla universum i balans. När Edwin Hubble sedan visade att universum expanderar ångrade Einstein tillägget djupt.' },
      { type: 'p', html: 'Men konstanten fick en andra chans. 1998 upptäckte två forskarlag, med hjälp av avlägsna supernovor, att universums expansion inte bromsar in — den <em>accelererar</em>. Något måste trycka på, och den enklaste kandidaten visade sig vara just Λ: en konstant energitäthet som finns i själva rymden, så att mer rymd betyder mer utåtriktat tryck. Kosmologins standardmodell heter i dag ΛCDM — lambda plus kall mörk materia.' },
      { type: 'p', html: 'Ett stort olöst problem kvarstår: när partikelfysiker försöker räkna ut hur stor vakuumets energi <em>borde</em> vara hamnar de omkring 10<sup>120</sup> gånger fel jämfört med det uppmätta värdet. Det brukar kallas fysikhistoriens sämsta teoretiska förutsägelse — och är ett tecken på att något grundläggande fortfarande saknas i pusslet.' }
    ]
  },
  {
    id: 'kvantsammanflatning',
    term: 'Kvantsammanflätning',
    former: ['kvantsammanflätning', 'kvantsammanflätningen', 'sammanflätning', 'sammanflätningen', 'sammanflätade', 'sammanflätat', 'sammanflätas', 'polarisationssammanflätning', 'kvantsammanflätade', 'kvantsammanflätat'],
    kort: 'Ett kvantfenomen där två partiklar delar ett gemensamt tillstånd, så att en mätning på den ena omedelbart avgör resultatet för den andra — oavsett avståndet mellan dem.',
    relaterade: ['spinn'],
    body: [
      { type: 'p', html: 'När två partiklar skapas tillsammans eller får växelverka kan de hamna i ett gemensamt kvanttillstånd där ingen av dem längre har egna, färdiga egenskaper — bara paret som helhet är bestämt. Mäter man då den ena partikeln, till exempel dess spinn, är det i samma ögonblick avgjort vad en mätning på den andra kommer att ge. Det gäller även om partiklarna hunnit hamna i varsin ände av galaxen.' },
      { type: 'p', html: 'Einstein misstrodde fenomenet och kallade det ”spöklik avståndsverkan” — han menade att partiklarna rimligen måste bära med sig hemliga förutbestämda svar. Men fysikern John Bell visade på 1960-talet att de två förklaringarna går att skilja åt experimentellt, och alla experiment sedan dess har gett kvantmekaniken rätt: korrelationerna är starkare än någon ”hemlig lapp i fickan” kan åstadkomma. Experimenten belönades med Nobelpriset i fysik 2022.' },
      { type: 'p', html: 'Viktigt att veta: sammanflätning kan inte användas för att skicka meddelanden snabbare än ljuset — mätresultaten ser slumpmässiga ut tills de jämförs via en vanlig, ljushastighetsbegränsad kanal. Däremot är sammanflätning själva råvaran i kvantdatorer, kvantkryptering och kvantteleportering.' }
    ]
  },
  {
    id: 'kvasar',
    term: 'Kvasar',
    former: ['kvasar', 'kvasaren', 'kvasarer', 'kvasarerna'],
    kort: 'Kärnan i en avlägsen galax som lyser starkare än hela galaxen omkring den. Ljuset kommer från gas som hettas upp våldsamt när den faller in mot ett supermassivt svart hål.',
    body: [
      { type: 'p', html: 'När radioastronomer på 1960-talet ringade in några starka radiokällor på himlen såg de i teleskopen bara stjärnliknande ljusprickar — objekten döptes till kvasarer, av engelskans <em>quasi-stellar</em>, ”stjärnliknande”. Chocken kom när avstånden mättes: prickarna låg miljarder ljusår bort. För att synas alls på det avståndet måste de lysa hundratals gånger starkare än en hel galax, från ett område inte större än vårt solsystem.' },
      { type: 'p', html: 'Förklaringen är materiens sista resa in i ett supermassivt svart hål. I centrum av kvasarens värdgalax sitter ett svart hål med miljoner till miljarder solmassor. Gas som faller in mot det lägger sig i en snabbt roterande skiva — en ackretionsskiva — där friktionen hettar upp gasen till miljontals grader så att den lyser intensivt över hela spektrumet. Många kvasarer skjuter dessutom ut strålar av partiklar i nära ljushastighet, vinkelrätt mot skivan.' },
      { type: 'p', html: 'Eftersom kvasarernas ljus har rest i miljarder år fungerar de som strålkastare från universums barndom: i deras ljus kan astronomer läsa av vilken gas som fanns mellan galaxerna för länge sedan, och hur tidigt de första jättesvarta hålen hann växa sig stora.' }
    ]
  },
  {
    id: 'metamaterial',
    term: 'Metamaterial',
    former: ['metamaterial', 'metamaterialet', 'metamaterialen'],
    kort: 'Konstgjorda material uppbyggda av små, noggrant utformade byggstenar som ger egenskaper inget naturligt material har — till exempel att bryta ljus åt ”fel” håll.',
    relaterade: ['fotonisk-kristall'],
    body: [
      { type: 'p', html: 'Ett vanligt materials egenskaper bestäms av dess kemi — vilka atomer det består av och hur de binder till varandra. Ett metamaterial fuskar: det byggs upp av små konstgjorda strukturer (metallslingor, stavar, hål) som är mindre än våglängden hos de vågor materialet ska påverka. Vågen kan då inte urskilja de enskilda byggstenarna utan känner bara av deras samlade verkan — och den kan konstrueras nästan fritt. Grekiskans <em>meta</em> betyder ”bortom”: egenskaper bortom de naturliga.' },
      { type: 'p', html: 'Det mest berömda exemplet är negativt brytningsindex: ljus som går in i materialet bryts åt motsatt håll mot vad det gör i vatten eller glas — något inget känt naturligt material klarar. Samma idé ligger bakom experiment med ”osynlighetsmantlar” som leder ljus eller mikrovågor runt ett föremål, superlinser som ser detaljer mindre än ljusets våglängd, och akustiska metamaterial som stoppar ljud som borde ta sig igenom. Principen är alltså inte begränsad till ljus — den fungerar för alla slags vågor.' }
    ]
  },
  {
    id: 'mork-energi',
    term: 'Mörk energi',
    former: ['mörk energi', 'mörka energin'],
    kort: 'Den okända form av energi som får universums expansion att gå allt fortare. Den utgör ungefär 68 % av universums totala energiinnehåll — och ingen vet vad den är.',
    relaterade: ['mork-materia', 'kosmologiska-konstanten'],
    body: [
      { type: 'p', html: 'Att universum expanderar har varit känt sedan 1920-talet, och länge var den självklara frågan hur mycket gravitationen bromsar expansionen. 1998 mätte två forskarlag inbromsningen med hjälp av avlägsna supernovor av en typ vars verkliga ljusstyrka är känd — och fick ett svar ingen väntat sig: expansionen bromsar inte alls, den <em>accelererar</em>. Upptäckten belönades med Nobelpriset i fysik 2011, och ”någonting” som knuffar på expansionen fick arbetsnamnet mörk energi.' },
      { type: 'p', html: 'Mätningar av den kosmiska bakgrundsstrålningen och av hur galaxer klumpar sig ger samma bild: universums energiinnehåll består till ungefär 68&nbsp;% av mörk energi, 27&nbsp;% mörk materia och bara 5&nbsp;% vanlig materia — allt vi någonsin sett i teleskop är alltså en liten minoritetspost. Den enklaste förklaringen är att tomma rymden själv bär en konstant energitäthet (en kosmologisk konstant); djärvare förslag handlar om ett okänt energifält som ändras med tiden.' },
      { type: 'p', html: 'Vilket svar som är rätt avgör bokstavligen universums framtid: en konstant mörk energi ger evig, allt snabbare expansion, medan en föränderlig skulle kunna mattas av — eller växa. Att mäta mörk energi-egenskaperna är därför huvuduppgiften för flera av 2020-talets stora teleskopprojekt.' }
    ]
  },
  {
    id: 'mork-materia',
    term: 'Mörk materia',
    former: ['mörk materia', 'mörka materian', 'mörka materien'],
    kort: 'Osynlig materia som varken sänder ut eller absorberar ljus, men vars gravitation håller ihop galaxerna. Den verkar väga ungefär fem gånger mer än all vanlig materia.',
    relaterade: ['mork-energi', 'kosmologiska-konstanten'],
    body: [
      { type: 'p', html: 'Räknar man ihop allt som syns i en galax — stjärnor, gas, stoft — och jämför med hur fort galaxen roterar, går ekvationen inte ihop: ytterkanterna snurrar så fort att galaxen borde slungas isär. Något osynligt måste bidra med extra gravitation. Astronomen Vera Rubins mätningar av galaxrotation på 1970-talet gjorde problemet omöjligt att vifta bort, och samma osynliga massa syns i dag i hur galaxhopar böjer ljus (gravitationslinsning) och i den kosmiska bakgrundsstrålningens mönster.' },
      { type: 'p', html: 'Det enkla svaret — att det bara är vanlig materia som råkar vara mörk, som döda stjärnor eller gasmoln — har uteslutits: universums tidiga kärnreaktioner sätter en gräns för hur mycket vanlig materia som finns totalt, och den räcker inte på långa vägar. Mörk materia verkar vara något annat: partiklar som känner av gravitation men (nästan) inte något annat, och som aldrig observerats i något laboratorium.' },
      { type: 'p', html: 'Jakten pågår på tre fronter: känsliga detektorer djupt under jord som väntar på att en mörk materia-partikel ska studsa mot en atomkärna, partikelacceleratorer som försöker skapa partiklarna, och teleskop som letar efter strålning från mörk materia som förintar sig själv i rymden. Hittills har alla kommit hem tomhänta — vilket i sig sakta ritar om kartan över vad mörk materia kan vara.' }
    ]
  },
  {
    id: 'neutrino',
    term: 'Neutrino',
    former: ['neutrino', 'neutrinon', 'neutriner', 'neutrinerna', 'antineutrino', 'antineutrinon', 'antineutriner', 'antineutrinerna', 'reaktorantineutrin', 'reaktorantineutriner', 'solneutrin', 'solneutriner', 'elektronneutrino', 'myonneutrino', 'tauneutrino', 'tauneutrinon', 'myonneutriner', 'myonneutrinerna', 'tauneutriner', 'tauneutrinerna'],
    kort: 'Universums skyggaste partikel: elektriskt neutral, nästan masslös och passerar rakt genom hela jordklotet utan att märka det. Varje sekund far tiotals miljarder neutriner genom din tumnagel.',
    relaterade: ['lepton', 'betasonderfall', 'svag-vaxelverkan', 'standardmodellen'],
    body: [
      { type: 'p', html: 'Neutriner föds i kärnreaktioner: i solens inre, i kärnkraftverk, i radioaktiva sönderfall och i exploderande stjärnor. De saknar elektrisk laddning och känner varken av elektriska krafter eller den starka kärnkraften — bara den svaga växelverkan och (ytterst lite) gravitationen. Därför flyger de rakt igenom nästan allt: av de tiotals miljarder solneutriner som varje sekund passerar genom en tumnagel fastnar i praktiken ingen. Ett ljusårs­tjockt blylager skulle bara stoppa ungefär hälften.' },
      { type: 'image', src: 'begrepp/bilder/neutrino-genom-jorden.jpg', alt: 'En konstnärlig rymdbild. Till vänster flammar solen, och från den löper tusentals tunna, raka ljusblå strimmor åt höger. Mitt i bilden svävar jorden, uppskuren så att man ser dess lager och glödande kärna. Strimmorna fortsätter rakt igenom planeten och ut på andra sidan utan att böjas av.', caption: 'Så kan man föreställa sig neutrinerna från solen: de går rakt igenom hela jordklotet, kärnan inräknad, och kommer ut på andra sidan utan att ha märkt att planeten var där. Det gäller dygnet runt, så solneutriner passerar genom dig även på natten, underifrån.', credit: 'Illustration: AI-genererad bild (Google Gemini)' },
      { type: 'p', html: 'Att alls fånga en neutrino kräver därför enorma detektorer och gott om tålamod: tiotusentals ton ultrarent vatten, is eller specialvätska djupt nere i gruvor eller under Antarktis is, kantade av ljussensorer som väntar på den svaga blixt som uppstår de sällsynta gånger en neutrino ändå träffar en atomkärna.' },
      { type: 'image', src: 'begrepp/bilder/neutrino.jpg', alt: 'En stjärnklar himmel över den platta snövidden på Sydpolen. Vintergatan välver sig i en båge över himlen, och till höger står IceCube-laboratoriet, en mörk byggnad på stålben med ett högt silverfärgat torn. Vid horisonten lyser ett svagt gult gryningsljus.', caption: 'Neutrinodetektorn IceCube på Sydpolen. Byggnaden är bara toppen av den: under snön, på mellan 1&nbsp;450 och 2&nbsp;450&nbsp;meters djup, sitter 5&nbsp;160 ljussensorer fastfrusna i en kubikkilometer is och väntar på blixtarna från neutriner som krockar med isens atomkärnor.', credit: 'Foto: John Hardin (CC BY 4.0), via Wikimedia Commons' },
      { type: 'p', html: 'Neutrinerna har redan bjudit på en stor överraskning: de finns i tre sorter, och på vägen från solen byter de skepnad mellan sorterna — de <em>oscillerar</em>. Det är bara möjligt om de har massa, vilket den övriga partikelfysikens standardmodell inte hade förutsett. Upptäckten belönades med Nobelpriset i fysik 2015, och neutrinons exakta massa är fortfarande en av fysikens öppna frågor.' }
    ]
  },
  {
    id: 'plasma',
    term: 'Plasma',
    former: ['plasma', 'plasmat', 'plasman', 'fusionsplasma', 'fusionsplasmat', 'plasmamoln', 'plasmamolnet', 'plasmamolnen'],
    kort: 'Materiens fjärde tillstånd: en gas så energirik att elektronerna slitits loss från sina atomer. Nästan all synlig materia i universum — stjärnorna — är plasma.',
    body: [
      { type: 'p', html: 'Fast form, vätska, gas — och så plasma. Värmer man en gas tillräckligt, eller utsätter den för starka elektriska fält, slås elektronerna loss från atomerna. Kvar blir en virvlande blandning av fria elektroner och positivt laddade joner. Den blandningen beter sig helt annorlunda än en vanlig gas: den leder elektrisk ström utmärkt, och den både påverkas av och skapar egna magnetfält, vilket ger plasma ett rikt och ofta dramatiskt beteende.' },
      { type: 'image', src: 'begrepp/bilder/plasma.jpg', alt: 'Ett glasklot i mörker med en lysande kula i mitten. Från kulan slingrar sig violetta och rosa blixtliknande trådar ut till glaset.', caption: 'En plasmalampa. En högspänning på elektroden i mitten slår loss elektroner från atomerna i den tunna gasen i klotet, och de lysande trådarna är plasma. Lägger man handen på glaset samlas trådarna där.', credit: 'Foto: Luc Viatour (CC BY-SA 3.0), via Wikimedia Commons' },
      { type: 'p', html: 'Plasma är ovanligt i vår vardag men normen i universum: solen och alla andra stjärnor är gigantiska plasmaklot, och även den tunna materian mellan stjärnorna är till stor del joniserad. Närmare hemmet finns plasma i blixtar, i norrskenet (där partiklar från solen krockar med atmosfären), i lysrörens och neonskyltarnas sken — och i fusionsreaktorer, där ett plasma hetare än solens kärna hålls svävande av magnetfält för att atomkärnor ska kunna smälta samman.' }
    ]
  },
  {
    id: 'skyrmion',
    term: 'Skyrmion',
    former: ['skyrmion', 'skyrmionen', 'skyrmioner', 'skyrmionerna'],
    kort: 'En liten, knutliknande virvel i ett fält — till exempel i ett materials magnetisering — som är förvånansvärt stabil och kan flyttas omkring som en partikel.',
    relaterade: ['spinn'],
    body: [
      { type: 'p', html: 'I vissa magnetiska material kan elektronernas spinn ordna sig i ett litet virvelmönster: i mitten pekar spinnen åt ett håll, längst ut åt motsatt håll, och däremellan vrider de sig mjukt runt. Ett sådant mönster kallas skyrmion, efter den brittiske fysikern Tony Skyrme som beskrev matematiken bakom redan på 1960-talet — då som en modell för atomkärnornas partiklar.' },
      { type: 'p', html: 'Skyrmionens finess är att den är <em>topologiskt skyddad</em>: virveln kan inte slätas ut steg för steg, av samma skäl som en knut på ett rep inte försvinner hur man än drar i ändarna — den måste ”klippas upp”. Det gör skyrmioner ovanligt tåliga mot störningar, samtidigt som de kan vara bara några nanometer små och knuffas runt med svaga elektriska strömmar. Därför utforskas de som databärare i framtida minnen, där ettor och nollor skulle kunna lagras som närvaro eller frånvaro av enskilda skyrmioner.' },
      { type: 'p', html: 'Idén är inte begränsad till magneter: forskare har på senare år skapat optiska skyrmioner — samma slags knutmönster fast i ljusets fält — som kan behålla sin form över anmärkningsvärda avstånd. Liknande mönster har också hittats i vågor på en vattenyta, där pilarna beskriver hur vattnet rör sig upp, ned och åt sidan.' }
    ]
  },
  {
    id: 'kvasikristall',
    term: 'Kvasikristall',
    former: ['kvasikristall', 'kvasikristallen', 'kvasikristaller', 'kvasikristallerna'],
    kort: 'Ett ämne vars atomer sitter strängt ordnade men i ett mönster som aldrig upprepar sig exakt. Kvasikristaller kan ha symmetrier, som den femtaliga, som en vanlig kristall aldrig kan ha.',
    relaterade: ['interferens', 'topologiskt-skydd'],
    body: [
      { type: 'p', html: 'I en vanlig kristall, som salt eller is, sitter atomerna i ett mönster som upprepas om och om igen, ungefär som kakel på ett badrumsgolv. Den som vet hur en liten bit ser ut vet hur hela kristallen ser ut. Men alla former går inte att lägga som kakel. Trianglar, kvadrater och sexhörningar täcker golvet utan glipor, medan femhörningar alltid lämnar luckor. Därför trodde man länge att ett fast ämne aldrig kunde ha femtalig symmetri.' },
      { type: 'p', html: 'År 1982 såg materialforskaren Dan Shechtman ändå ett sådant mönster i en snabbt avkyld legering av aluminium och mangan. Förklaringen var att atomerna kan vara ordnade utan att mönstret upprepar sig. Tänk på decimalerna i ett tal som följer en bestämd regel men aldrig börjar om från början, eller på ett golv lagt med två sorters romber som aldrig bildar samma mönster två gånger. Shechtman möttes av hård skepsis i flera år men fick Nobelpriset i kemi 2011.' },
      { type: 'p', html: 'Ett användbart sätt att förstå kvasikristaller är att se dem som en sned skuggbild av ett vanligt, upprepande gitter i fler dimensioner än tre. Skuggan är ordnad, men eftersom vinkeln är sned upprepar den sig aldrig. Samma sorts ordning kan också skapas med vågor: låter man fem vågor mötas från fem riktningar blir interferensmönstret en kvasikristall. Kvasikristaller används i dag bland annat i slitstarka ytbeläggningar, och den första naturliga kvasikristallen hittades 2009 i en meteorit.' }
    ]
  },
  {
    id: 'fasvirvel',
    term: 'Fasvirvel',
    former: ['fasvirvel', 'fasvirveln', 'fasvirvlar', 'fasvirvlarna', 'fassingularitet', 'fassingulariteten', 'fassingulariteter'],
    kort: 'En punkt i ett vågmönster där vågen står stilla medan vågens fas går runt punkten, som visarna på en klocka. Sådana punkter kan bära rörelsemängdsmoment.',
    relaterade: ['interferens', 'skyrmion'],
    body: [
      { type: 'p', html: 'En våg har i varje punkt en fas, som säger var i sin svängning den är: på väg upp, i toppen, på väg ned eller i botten. När flera vågor möts kan det uppstå punkter där de tar ut varandra helt, så att det inte finns någon våg alls just där. Runt en sådan punkt gör fasen något märkligt. Går man ett varv runt punkten ändras fasen jämnt och kommer tillbaka till samma värde först efter ett helt varv, ungefär som när man går runt en klocka och ser timmarna passera.' },
      { type: 'p', html: 'Mönstret ser ut som en virvel, och därför kallas punkten fasvirvel eller fassingularitet. Vågens toppar vandrar runt mittpunkten i stället för att gå rakt fram. Det betyder att vågen runt punkten bär ett rörelsemängdsmoment, och det kan överföras till föremål. Små kulor som flyter på en vattenyta med fasvirvlar kan fångas i virvlarna och börja snurra, och med ljus på samma sätt kan små partiklar vridas i ett mikroskop.' },
      { type: 'p', html: 'Fasvirvlar finns i alla sorters vågor: i laserljus, i ljud, i vattenvågor och i havets tidvatten, där det finns punkter som kallas amfidromiska punkter. Där är tidvattnet nära noll, och högvattnet vandrar runt punkten en gång per tidvattenperiod.' }
    ]
  },
  {
    id: 'spinn',
    term: 'Spinn',
    former: ['spinn', 'spinnet', 'elektronspinn', 'elektronspinnet', 'kärnspinn', 'kärnspinnet'],
    kort: 'En inbyggd kvantegenskap hos partiklar som gör att de beter sig som små magneter och bär ett eget rörelsemängdsmoment — trots att ingenting faktiskt snurrar.',
    relaterade: ['altermagnetism', 'kvantsammanflatning', 'skyrmion', 'spinntronik'],
    body: [
      { type: 'p', html: 'Namnet lurar lätt tanken: spinn låter som att partikeln snurrar runt sin egen axel, som en liten jord. Men elektronen har, så vitt fysiken vet, ingen utsträckning alls — det finns inget som kan snurra. Spinn är i stället en medfödd kvantegenskap, lika grundläggande som partikelns laddning och massa: partikeln bär ett inbyggt rörelsemängdsmoment och uppför sig som en pytteliten magnet. För elektronen kan spinnet dessutom bara mätas till två värden, ofta kallade ”upp” och ”ner” — aldrig något mittemellan.' },
      { type: 'p', html: 'Trots sin abstrakta natur formar spinnet världen påtagligt. Att järn kan bli magnetiskt beror på att många elektronspinn ställer in sig åt samma håll. Och att elektroner med samma spinn vägrar dela kvanttillstånd (Pauliprincipen) tvingar atomernas elektroner att stapla sig i skal — vilket ger grundämnena deras kemi och periodiska systemet dess struktur.' },
      { type: 'p', html: 'Spinn är också teknik: magnetkameran på sjukhuset (MR) lyssnar på väteatomkärnornas spinn i kroppen, och forskningsfältet spinntronik utvecklar elektronik där information lagras och skickas med spinnriktningar i stället för elektrisk laddning — snabbare och snålare än dagens kretsar.' }
    ]
  },
  {
    id: 'superfluid',
    term: 'Superfluid',
    former: ['superfluid', 'superfluida', 'superfluidum', 'superfluider', 'superfluiditet', 'superfluiditeten', 'supraflytande'],
    kort: 'En vätska som flyter helt utan inre friktion. Den kan krypa upp för sitt kärls väggar och rinna genom porer så små att ingen vanlig vätska tar sig igenom.',
    relaterade: ['absoluta-nollpunkten', 'supraledare'],
    body: [
      { type: 'p', html: 'Kyl flytande helium till under 2,17&nbsp;K — drygt två grader över den absoluta nollpunkten — och det förvandlas till något som inte beter sig som en vätska längre. All inre friktion (viskositet) försvinner: sätter man vätskan i rotation snurrar den för evigt, och den rinner obehindrat genom springor så trånga att vanligt flytande helium fastnar. Mest kusligt är krypfilmen: ett tunt skikt superfluid klättrar av sig självt upp längs bägarens insida, över kanten och ner på utsidan, tills bägaren tömt sig själv.' },
      { type: 'p', html: 'Förklaringen är kvantmekanik i stor skala. Vid tillräckligt låg temperatur samlas en stor del av heliumatomerna i ett och samma kvanttillstånd och rör sig som en enda samordnad våg i stället för som myllrande enskilda atomer. Friktion kräver att enskilda partiklar kan knuffas ur takten — men i det gemensamma tillståndet finns inga småknuffar att ta emot, så flödet fortsätter ostört.' },
      { type: 'p', html: 'Superfluiditet är nära släkt med supraledning — som är samma idé fast för elektroner i en metall — och fenomenet dyker upp på oväntade ställen: i neutronstjärnors inre tros neutronerna flyta superfluida, och även ljus kan under rätt förhållanden bete sig som en friktionsfri vätska.' }
    ]
  },
  {
    id: 'josephsonovergang',
    term: 'Josephsonövergång',
    former: ['josephsonövergång', 'josephsonövergången', 'josephsonövergångar', 'josephsonövergångarna', 'josephsoneffekten', 'josephsoneffekt'],
    kort: 'En tunn barriär mellan två områden av en supraledare eller en supraflytande vätska, där kvantvågen precis kan läcka igenom. Den gör en osynlig kvantfas mätbar.',
    relaterade: ['supraledare', 'superfluid', 'squid', 'kvantmekanik'],
    body: [
      { type: 'p', html: 'Tänk dig två bassänger med vatten och en vägg emellan. Är väggen tät händer ingenting, och är den borta flyter vattnet fritt. En josephsonövergång är något mittemellan: en vägg som är så tunn, eller har så små hål, att det som finns på ena sidan precis kan sippra igenom till den andra. I en supraledare är det elektronpar som sipprar igenom ett isolerande skikt som bara är några nanometer tjockt. I supraflytande helium är det heliumatomer som tar sig genom hål som är omkring en nanometer stora.' },
      { type: 'p', html: 'Det som gör övergången speciell är kvantmekaniken. I en supraledare och i en supraflytande vätska beter sig alla partiklar som en enda gemensam våg. Vågen har en fas, ett läge i sin svängning, och fasen kan vara olika på de två sidorna om barriären. Brittiske fysikern Brian Josephson visade 1962 att strömmen genom barriären bestäms av just den fasskillnaden. Ett tal som annars är helt omöjligt att se blir på så sätt en ström eller en svängning som går att mäta.' },
      { type: 'p', html: 'Josephsonövergångar finns i världens känsligaste magnetfältsmätare och i de supraledande kvantbitar som många kvantdatorer bygger på. De används också för att definiera spänningsenheten volt. I supraflytande helium kan samma idé användas för att mäta rotation, eftersom fasskillnaden ändras när en ring av vätskan vrids.' }
    ]
  },
  {
    id: 'sagnaceffekten',
    term: 'Sagnaceffekten',
    former: ['sagnaceffekten', 'sagnaceffekt', 'sagnacfas', 'sagnacfasen', 'ringlaser', 'ringlasern', 'ringlasrar', 'ringlasrarna', 'ringlasergyroskop'],
    kort: 'När ljus eller andra vågor skickas åt båda hållen runt en ring som roterar kommer de fram vid olika tidpunkter. Skillnaden avslöjar hur snabbt ringen vrids.',
    relaterade: ['interferens', 'interferometer', 'relativitetsteori'],
    body: [
      { type: 'p', html: 'Föreställ dig två löpare som springer lika fort åt var sitt håll runt en karusell, med start och mål på samma ställe på karusellen. Står karusellen stilla kommer de i mål samtidigt. Snurrar den har målet flyttat sig en bit under loppet: den som springer med rotationen får springa lite längre, och den som springer mot rotationen kommer fram först.' },
      { type: 'p', html: 'Precis så gör ljus. Delar man en ljusstråle i två och skickar delarna åt var sitt håll runt en ring som roterar, får de en liten skillnad i gångväg när de möts igen. Skillnaden syns som en förskjutning i interferensmönstret, och den är proportionell mot ringens vinkelhastighet och mot den area ringen omsluter. Den franske fysikern Georges Sagnac visade effekten 1913.' },
      { type: 'p', html: 'Ringlasergyroskop som bygger på sagnaceffekten finns i flygplan och fartyg, där de håller reda på hur farkosten vrider sig utan några rörliga delar. De största ringlasrarna, med flera meter långa sidor, är så känsliga att de mäter små variationer i jordens egen rotation. Samma effekt finns också för materievågor, till exempel atomer eller supraflytande helium, och då blir den mycket större eftersom atomerna har massa.' }
    ]
  },
  {
    id: 'magnetometer',
    term: 'Magnetometer',
    former: ['magnetometer', 'magnetometern', 'magnetometrar', 'magnetometrarna', 'magnetometri', 'magnetfältsmätare', 'magnetfältsmätaren'],
    kort: 'Ett instrument som mäter magnetfält. De känsligaste varianterna registrerar fält så svaga att jordens är tiotals miljarder gånger starkare.',
    relaterade: ['squid', 'diamagnetism', 'supraledare', 'halleffekten'],
    body: [
      { type: 'p', html: 'En magnetometer mäter hur starkt ett magnetfält är, och ofta också åt vilket håll det pekar. Den enklaste modellen har funnits i tusen år och heter kompass: en liten magnet som får vrida sig fritt ställer in sig efter fältet. Mobiltelefonen har en modern släkting inbyggd, ett par kvadratmillimeter kisel som känner av jordens fält så att kartappen vet vilket håll du tittar åt.' },
      { type: 'p', html: 'De vetenskapliga magnetometrarna är av ett helt annat slag. Magnetfält mäts i enheten tesla, och jordens fält är omkring 50&nbsp;mikrotesla — ungefär en tjugotusendels tesla. En kylskåpsmagnet ger några millitesla vid ytan. De känsligaste instrumenten arbetar i stället i femtotesla, som är en miljondels miljarddels tesla, alltså ungefär en femtiomiljarddel av jordens fält. Vid den nivån hörs signaler som annars är omöjliga att uppfatta: strömmarna i en hjärna eller ett hjärta, järnhaltiga mineral djupt nere i berggrunden, eller små föroreningar i ett materialprov.' },
      { type: 'p', html: 'Svårigheten är sällan att förstärka signalen, utan att skilja den från allt annat. En buss som passerar utanför fönstret, en hiss i huset och den elektriska ledningen i väggen ger alla ifrån sig magnetfält som är många tusen gånger starkare än det man vill mäta. Därför byggs de känsligaste mätningarna in i rum med väggar av magnetiskt skyddsmaterial, och därför är det en nyhet i sig varje gång någon lyckas göra en lika känslig mätare som klarar sig utan sådana rum.' }
    ]
  },
  {
    id: 'diamagnetism',
    term: 'Diamagnetism',
    former: ['diamagnetism', 'diamagnetismen', 'diamagnetisk', 'diamagnetiskt', 'diamagnetiska'],
    kort: 'Alla ämnens svaga benägenhet att stötas bort från ett magnetfält i stället för att dras in i det. Effekten är oftast omärklig, men räcker för att få grafit — och grodor — att sväva.',
    relaterade: ['magnetometer', 'supraledare', 'spinn'],
    body: [
      { type: 'p', html: 'De flesta tänker på magnetism som något järn har och trä saknar. I själva verket reagerar allt material på ett magnetfält, bara olika mycket. När fältet slås på ändras elektronernas rörelse i varje atom en aning, och ändringen sker alltid så att atomen bygger upp ett eget litet magnetfält som är riktat <em>mot</em> det yttre. Följden är att ämnet stöts bort från fältet. Det kallas diamagnetism, och det gäller vatten, glas, plast, koppar, kött och nästan allt annat.' },
      { type: 'p', html: 'I järn och andra ferromagnetiska ämnen är effekten helt överröstad av en mycket starkare mekanism som drar materialet in mot fältet i stället. Men i ämnen utan den mekanismen finns bara frånstötningen kvar — och den går faktiskt att se. Pyrolytisk grafit, där kolatomerna ligger ordnade i plana skikt, är ovanligt starkt diamagnetisk, och en tunn flisa av materialet svävar av sig själv några millimeter ovanför en samling starka permanentmagneter, utan kylning och utan ström. 1997 lät fysikern Andre Geim på samma sätt en levande groda flyta fritt i ett fält på omkring 16&nbsp;tesla; grodan består mest av vatten, och vatten är diamagnetiskt.' },
      { type: 'p', html: 'Frånstötningen har en egenskap som gör den ovanligt användbar: den blir starkare ju närmare fältets starkaste punkt föremålet kommer. Ett magnetiskt föremål som balanseras av andra magneter befinner sig alltid i en vinglig jämvikt som spårar ur vid minsta störning, men ett diamagnetiskt material puttar tillbaka åt vilket håll föremålet än råkar glida. Därför används diamagnetiska ytor för att stabilisera svävande föremål i känsliga instrument, där varje kontaktpunkt annars skulle betyda friktion och störningar.' }
    ]
  },
  {
    id: 'squid',
    term: 'SQUID',
    former: ['squid', 'squiden', 'squidar', 'squidarna', 'squidmagnetometer', 'squidmagnetometrar', 'kvantinterferensmagnetometer', 'kvantinterferensmagnetometrar'],
    kort: 'En magnetfältsmätare byggd av en supraledande ring — under årtionden den känsligaste som fanns, men den måste hållas nerkyld till några grader över absoluta nollpunkten.',
    relaterade: ['supraledare', 'magnetometer', 'kvantsammanflatning'],
    body: [
      { type: 'p', html: 'Namnet är en förkortning av engelskans <em>superconducting quantum interference device</em>, ungefär ”supraledande kvantinterferensinstrument”. Hjärtat är en ring av supraledande material, alltså ett material som under en viss temperatur leder ström helt utan motstånd. Ringen är bruten på ett eller två ställen av ett tunt isolerande skikt som strömmen ändå tar sig igenom, tack vare att elektronparen i en supraledare uppför sig som en enda gemensam våg som kan läcka igenom barriären.' },
      { type: 'p', html: 'Det speciella med en sådan ring är att magnetfältet genom den inte kan anta vilket värde som helst. Det kommer i bestämda portioner, ungefär som trappsteg, och strömmen i ringen ändras med en tydlig rytm varje gång fältet ökar med ett steg. Att räkna trappsteg är något man kan göra mycket noggrant, och det är därför en SQUID kan mäta så otroligt svaga fält: ner mot några tiotals femtotesla, alltså i storleksordningen en miljarddel av jordens magnetfält.' },
      { type: 'p', html: 'Priset är kylningen. Supraledningen försvinner om materialet blir för varmt, så instrumentet måste hållas nerkylt, i praktiken med flytande helium, och behöver dessutom oftast stå i ett magnetiskt avskärmat rum. Det gör en SQUID dyr, tung och besvärlig att flytta — vilket förklarar varför hjärnmagnetkameror finns på ett fåtal sjukhus i världen, och varför forskare länge har letat efter lika känsliga mätare som fungerar i rumstemperatur.' }
    ]
  },
  {
    id: 'supraledare',
    term: 'Supraledare',
    former: ['supraledare', 'supraledaren', 'supraledarna', 'supraledning', 'supraledningen', 'supraledande', 'kupratsupraledare', 'kupratsupraledaren', 'kupratsupraledarna', 'högtemperatursupraledning', 'högtemperatursupraledare'],
    kort: 'Ett material som under en viss kritisk temperatur leder ström helt utan elektriskt motstånd — och dessutom trycker ut magnetfält ur sitt inre, så att magneter kan sväva över det.',
    relaterade: ['absoluta-nollpunkten', 'superfluid'],
    body: [
      { type: 'p', html: 'I en vanlig ledare krockar elektronerna ständigt med atomgittrets vibrationer och orenheter — det är det som är elektriskt motstånd, och det som gör att kablar blir varma och energi går förlorad. 1911 upptäckte Heike Kamerlingh Onnes något häpnadsväckande: kyls kvicksilver under 4,2&nbsp;K försvinner motståndet inte bara nästan — det försvinner <em>exakt</em>. En ström som startats i en supraledande ring cirkulerar i åratal utan att mätbart avta.' },
      { type: 'p', html: 'Förklaringen dröjde till 1957: vid låg temperatur parar elektronerna ihop sig två och två till så kallade Cooperpar, och paren rör sig samordnat som en enda gemensam kvantvåg som gittrets vibrationer inte förmår bromsa. Supraledare gör dessutom något mer än att leda perfekt — de motar aktivt ut magnetfält ur sitt inre (Meissnereffekten). Det är därför en magnet kan sväva stabilt ovanför en kyld supraledare, ett av fysikens mest fotograferade partytrick.' },
      { type: 'p', html: 'Supraledande spolar ger de starka magnetfälten i sjukhusens MR-kameror, i partikelacceleratorer och i magnettåg. Den stora drömmen är en supraledare som fungerar i rumstemperatur utan extrema tryck — den skulle revolutionera elnät, motorer och datorer, och jakten på den är ett av materialfysikens hetaste fält.' }
    ]
  },
  {
    id: 'terahertzstralning',
    term: 'Terahertzstrålning',
    former: ['terahertzstrålning', 'terahertzstrålningen', 'terahertzområdet', 'terahertzvågor', 'terahertzljus', 'terahertzgapet', 'terahertzband', 'terahertzbandet', 'terahertz'],
    kort: 'Elektromagnetiska vågor i gränslandet mellan mikrovågor och infrarött ljus — länge så svåra att både skapa och fånga att området kallades ”terahertzgapet”.',
    body: [
      { type: 'p', html: 'Terahertzstrålning är ljusets okända kusin: elektromagnetiska vågor som svänger omkring en biljon gånger per sekund (1&nbsp;THz = 10<sup>12</sup>&nbsp;Hz), med våglängder från någon tiondels millimeter upp till ett par millimeter. På frekvensskalan ligger området inklämt mellan mikrovågorna (radar, mobilnät) och det infraröda ljuset (värmestrålning) — för högt i frekvens för vanlig radioelektronik, för lågt för vanliga lasrar och lampor. Därför släpade tekniken länge efter, och fysiker talade om ”terahertzgapet”.' },
      { type: 'p', html: 'Det är synd, för strålningen har ovanligt användbara egenskaper: den passerar genom kläder, papper, plast och kartong men stoppas av metall och vatten, och den är ofarlig — fotonernas energi är alldeles för låg för att skada molekyler som röntgenstrålning kan (den är icke-joniserande). Dessutom har många molekyler sina karakteristiska vibrationer just i terahertzområdet, så strålningen kan artbestämma ämnen på avstånd.' },
      { type: 'p', html: 'I takt med att källor och detektorer blivit bättre öppnas tillämpningarna: säkerhetsskannrar på flygplatser, kvalitetskontroll av läkemedel och material, avbildning av gamla målningars dolda lager — och snabb trådlös kommunikation, där terahertzbanden pekas ut som en nyckel till framtidens 6G-nät.' }
    ]
  },
  {
    id: 'tidskristall',
    term: 'Tidskristall',
    former: ['tidskristall', 'tidskristallen', 'tidskristaller', 'tidskristallerna'],
    kort: 'En fas av materia som upprepar sig i tiden i stället för i rummet: systemet tickar av sig självt i en stabil rytm, som en kristall vars mönster ligger i tid.',
    relaterade: ['gitter', 'kvantsammanflatning'],
    body: [
      { type: 'p', html: 'En vanlig kristall är materia som ordnat sig i ett mönster som upprepar sig i <em>rummet</em>: atom, mellanrum, atom, mellanrum. 2012 ställde nobelpristagaren Frank Wilczek en till synes enkel fråga: kan materia i stället ordna sig i ett mönster som upprepar sig i <em>tiden</em> — ett tillstånd som spontant börjar ticka, om och om igen, utan att förbruka energi? Idén verkade först strida mot termodynamiken, och i sin ursprungliga form visade den sig mycket riktigt vara omöjlig.' },
      { type: 'p', html: 'Men en variant överlevde granskningen. Om ett kvantsystem knuffas i jämn takt utifrån — till exempel av laserpulser — kan det välja att svara i en <em>annan</em> takt än knuffarna, typiskt varannan puls, och hålla fast vid sin egen rytm hur länge som helst utan att värmas upp. Systemet har då spontant brutit tidens upprepningsmönster, precis som en kristall bryter rummets likformighet. De första tidskristallerna skapades 2016–2017 i kedjor av infångade joner och i diamantdefekter, och senare har de även körts på kvantdatorer.' },
      { type: 'p', html: 'Senare har begreppet vidgats till system som får energi hela tiden, till exempel från elektronik eller ljus, men inte får någon takt utifrån. De börjar ändå svänga i en egen, stabil rytm, ungefär som ett hjärta som slår av sig självt. Sådana tidskristaller har byggts av kalla atomer, av nanostrukturer som belyses med laser och av material sammansatta av små robotar.' },
      { type: 'p', html: 'Tidskristaller är än så länge grundforskning, men deras envisa, störningståliga tickande gör dem intressanta som byggstenar i precisionsklockor och som robusta minnen i kvantteknik.' }
    ]
  },
  {
    id: 'icke-reciprok',
    term: 'Icke-reciprok',
    former: ['icke-reciprok', 'icke-reciproka', 'icke-reciprokt', 'icke-reciprocitet', 'icke-reciprociteten'],
    kort: 'Säger att en påverkan inte är densamma åt båda hållen: att A påverkar B på ett visst sätt betyder inte att B påverkar A på samma sätt.',
    relaterade: ['metamaterial', 'tidskristall'],
    body: [
      { type: 'p', html: 'Det mesta i vardagen är reciprokt, alltså ömsesidigt. Hör du mig genom en vägg hör jag dig lika bra tillbaka. Spänner du en fjäder mellan två klossar drar den lika mycket i båda. Reciprok kommer från latinets <em>reciprocus</em>, som betyder ”som går fram och tillbaka på samma sätt”.' },
      { type: 'p', html: 'En icke-reciprok förbindelse fungerar olika åt olika håll. Ett exempel ur tekniken är den optiska isolatorn, som med hjälp av ett magnetfält släpper igenom laserljus åt ena hållet men stoppar ljus som reflekteras tillbaka. Forskare bygger också material där delarna är kopplade så att en knuff från vänster ger en annan reaktion än en knuff från höger. Ofta krävs då elektronik, magnetfält eller en annan energikälla som håller asymmetrin igång.' },
      { type: 'p', html: 'Icke-reciprocitet bryter inte mot Newtons tredje lag. Krafterna mellan två föremål som verkligen trycker på varandra är fortfarande lika stora och motsatt riktade. Det ojämna ligger i hur systemet reagerar, och den reaktionen kan styras av en sensor och en motor eller av ljus som bara går igenom en komponent åt ett håll. Sådana material kan leda vågor åt ett enda håll eller börja svänga av sig själva.' }
    ]
  },
  {
    id: 'forgrovning',
    term: 'Förgrovning',
    former: ['förgrovning', 'förgrovningen', 'vågförgrovning', 'vågförgrovningen'],
    kort: 'När ett mönster av många små områden med tiden växer ihop till färre och större, som när små oljedroppar slås ihop till stora.',
    relaterade: ['tidskristall'],
    body: [
      { type: 'p', html: 'Skaka en flaska vinägrett så blir oljan små droppar i vinägern. Låt den stå, så slås dropparna ihop till allt större, tills oljan ligger som ett lager överst. Mönstret blir alltså grövre med tiden. Fysiker kallar det förgrovning.' },
      { type: 'p', html: 'Samma sak händer på många håll. I en metall som kyls växer små kristallkorn ihop till större, i ett magnetiskt material slås små områden med samma magnetiseringsriktning ihop, och i skum spricker de små bubblorna medan de stora växer. Drivkraften är nästan alltid att gränsytorna mellan områdena kostar energi, så systemet strävar efter så få gränser som möjligt och närmar sig ett viloläge.' },
      { type: 'p', html: 'I material som hela tiden får energi tillförd kan förgrovning ske även med rörelser. Där kallas den vågförgrovning: små, snabba vågor ger efterhand plats åt allt längre och långsammare vågor med större utslag, tills hela materialet svänger i takt. Till skillnad från vinägretten slutar förloppet inte i vila utan i en rörelse som fortsätter så länge energin räcker.' }
    ]
  },
{
    id: 'ljusar',
    term: 'Ljusår',
    former: ['ljusår', 'ljusåret', 'ljusåren'],
    kort: 'Den sträcka ljuset hinner på ett år: knappt tio biljoner kilometer. Trots namnet är ljusåret ett längdmått, inte ett tidsmått.',
    relaterade: ['parsec', 'vintergatan', 'galaxhop'],
    body: [
      { type: 'p', html: 'Ett ljusår låter som en tid men är en sträcka: precis så långt som ljuset hinner färdas på ett år. Ljuset går knappt 300&nbsp;000&nbsp;km i sekunden — sju varv runt jorden medan du säger ordet — och när man låter den farten fortsätta i ett helt år blir sträckan ungefär 9,46&nbsp;·&nbsp;10<sup>12</sup>&nbsp;km, alltså nästan tio biljoner kilometer.' },
      { type: 'p', html: 'Anledningen till att astronomer inte skriver ut kilometrarna är att talen annars blir omöjliga att känna något inför. Närmaste stjärna efter solen, Proxima Centauri, ligger 4,2 ljusår bort. Skrivet i kilometer blir det fyrtio biljoner — ett tal som säger de flesta ingenting. Granngalaxen Andromeda ligger 2,5 miljoner ljusår bort, och de mest avlägsna galaxer teleskopen når syns med ljus som varit på väg i över tretton miljarder år.' },
      { type: 'p', html: 'Just den väntetiden gör måttet extra användbart. Eftersom ljuset behöver tid på sig ser vi aldrig något i rymden som det är just nu, utan som det var när ljuset lämnade det. Solen ser vi med åtta minuters fördröjning, månen med drygt en sekund, och en galax hundra miljoner ljusår bort ser vi som den såg ut för hundra miljoner år sedan. Varje teleskop är därför också en tidsmaskin: ju längre ut man tittar, desto längre bakåt i universums historia ser man.' },
      { type: 'p', html: 'I populärvetenskap är ljusåret det vanligaste avståndsmåttet, men i forskarnas egna artiklar används oftast parsec i stället.' }
    ]
  },
  {
    id: 'parsec',
    term: 'Parsec',
    former: ['parsec', 'kiloparsec', 'megaparsec', 'gigaparsec', 'parsek', 'kiloparsek', 'megaparsek', 'gigaparsek'],
    kort: 'Astronomernas egen avståndsenhet, ungefär 3,26 ljusår. Den är definierad utifrån hur mycket en stjärna tycks flytta sig på himlen när jorden rör sig runt solen.',
    relaterade: ['ljusar', 'galaxhop', 'magnitud'],
    body: [
      { type: 'p', html: 'En parsec är ungefär 3,26 ljusår, eller drygt 3,09&nbsp;·&nbsp;10<sup>13</sup>&nbsp;km. Det är ett skevt värde, och det beror på att enheten inte är påhittad för att vara rund — den kommer direkt ur den mätning astronomer använder för att bestämma avstånd till närbelägna stjärnor.' },
      { type: 'p', html: 'Håll upp ett finger framför ansiktet och blunda växelvis med höger och vänster öga: fingret verkar hoppa fram och tillbaka mot bakgrunden. Ju närmare fingret är, desto större hopp. Samma sak händer med stjärnorna när jorden hinner till andra sidan av sin bana ett halvår senare — en närbelägen stjärna tycks då ha flyttat sig en aning mot de avlägsna bakgrundsstjärnorna. Halva den lilla vinkeln kallas stjärnans parallax, och en parsec är definierad som avståndet till en stjärna vars parallax är exakt en bågsekund, det vill säga 1/3600 grad. Namnet är helt enkelt en hopslagning av <em>par</em>allax och båg<em>sec</em>und.' },
      { type: 'p', html: 'Fördelen framför ljusåret är att räkningen blir trivial: avståndet i parsec är precis ett dividerat med parallaxen i bågsekunder. Mätvärdet blir avstånd utan omvägar. I praktiken ligger ingen stjärna så nära att parallaxen når en hel bågsekund — rekordhållaren Proxima Centauri har 0,77 bågsekunder och ligger alltså 1,3 parsec bort.' },
      { type: 'p', html: 'För större avstånd används kiloparsec (tusen parsec) inom vår egen galax, megaparsec (en miljon parsec) mellan galaxer och gigaparsec för de allra största kosmologiska skalorna.' }
    ]
  },
  {
    id: 'solmassa',
    term: 'Solmassa',
    former: ['solmassa', 'solmassan', 'solmassor', 'solmassorna'],
    kort: 'Massan hos vår sol, ungefär 330 000 gånger jordens. Används som måttstock när man anger massan hos stjärnor, svarta hål och hela galaxer.',
    relaterade: ['svart-hal', 'supernova', 'vintergatan'],
    body: [
      { type: 'p', html: 'Solen väger ungefär 2&nbsp;·&nbsp;10<sup>30</sup>&nbsp;kg — en tvåa följd av trettio nollor. Det är omkring 333&nbsp;000 gånger jordens massa, och trots att solsystemet rymmer åtta planeter, hundratals månar och otaliga asteroider sitter drygt 99,8&nbsp;% av all massa i solen själv. Allt annat är småsmulor som blev över.' },
      { type: 'p', html: 'Eftersom kilogram blir lika oanvändbart i astronomin som kilometer använder man solen som referens och anger massor i antal solmassor. Att en stjärna väger 30 solmassor säger genast något meningsfullt: den är mycket tyngre än vår sol, kommer att brinna ut på bara några miljoner år och sluta som en supernova. Ett klot av gas måste väga minst omkring 0,08 solmassor för att trycket i mitten ska räcka till att tända vätefusion — under den gränsen blir det bara en ljummen brun dvärg. Uppåt slutar det någonstans över hundra solmassor, där stjärnans eget strålningstryck blåser bort materialet.' },
      { type: 'p', html: 'Måttstocken används långt utanför stjärnornas värld. Ett svart hål bildat ur en döende stjärna väger några till några tiotals solmassor, medan de supermassiva svarta hålen i galaxernas mitt väger miljoner till miljarder. Vintergatans centrala svarta hål ligger på ungefär fyra miljoner solmassor, och hela Vintergatan med sin mörka materia inräknad på storleksordningen 10<sup>12</sup> solmassor.' }
    ]
  },
  {
    id: 'galaxhop',
    term: 'Galaxhop',
    former: ['galaxhop', 'galaxhopen', 'galaxhopar', 'galaxhoparna', 'galaxkluster', 'galaxklustret', 'galaxklustren'],
    kort: 'Hundratals till tusentals galaxer som hålls samman av sin gemensamma gravitation. Galaxhopar är de största strukturer i universum som fortfarande hänger ihop.',
    relaterade: ['mork-materia', 'vintergatan', 'ytljusstyrka'],
    body: [
      { type: 'p', html: 'Galaxer är sällan ensamma. Gravitationen samlar dem i grupper, och de största samlingarna — hundratals eller tusentals galaxer inom ett område som kan mäta över tio miljoner ljusår tvärs över — kallas galaxhopar. Vintergatan tillhör en blygsam samling på några tiotal galaxer, Lokala galaxgruppen, som i sin tur långsamt dras mot den närmaste riktiga hopen: Virgohopen, ungefär 55 miljoner ljusår bort och med över tusen galaxer.' },
      { type: 'image', src: 'begrepp/bilder/galaxhop.jpg', alt: 'Ett myller av tusentals galaxer i vitt, gult och orange mot svart rymd, några stjärnor med långa strålspikar, och här och där tunna, böjda ljusbågar.', caption: 'Galaxhopen SMACS&nbsp;0723, cirka 4,6 miljarder ljusår bort, på rymdteleskopet James Webbs första bild 2022. Hopens galaxer samlas kring mitten. De tunna, krökta bågarna är galaxer långt bakom hopen, vars ljus böjts av hopens massa. De stjärnor som syns med strålspikar ligger i vår egen galax.', credit: 'Foto: NASA, ESA, CSA och STScI (public domain), via Wikimedia Commons' },
      { type: 'p', html: 'Det mest överraskande med en galaxhop är att galaxerna inte är huvudsaken. Mellanrummen är fyllda av extremt tunn gas som gravitationen har hettat upp till mellan tio och hundra miljoner grader. Så het gas lyser inte i synligt ljus utan i röntgen, och den väger mer än alla hopens stjärnor tillsammans. Ändå räcker inte ens det: galaxerna rör sig så snabbt att de borde ha flugit isär för länge sedan om inte något osynligt höll fast dem. Redan 1933 påpekade Fritz Zwicky detta för Comahopen, och i dag räknar man med att omkring 85&nbsp;% av en galaxhops massa är mörk materia.' },
      { type: 'p', html: 'Större strukturer finns — superhopar och det kosmiska nätets långa filament — men de hålls inte samman, utan dras isär av universums expansion. Mitt i en hop sitter oftast en enormt stor elliptisk galax som vuxit sig jättelik genom att sluka sina grannar; de största galaxer som över huvud taget är kända är just sådana hopmittgalaxer.' }
    ]
  },
  {
    id: 'ytljusstyrka',
    term: 'Ytljusstyrka',
    former: ['ytljusstyrka', 'ytljusstyrkan', 'ytljusstyrkor'],
    kort: 'Hur mycket ljus ett utsträckt objekt sänder ut per ytenhet på himlen, oftast angivet i magnituder per kvadratbågsekund. Låg ytljusstyrka betyder svårfotograferat.',
    relaterade: ['magnitud', 'galaxhop'],
    body: [
      { type: 'p', html: 'Två objekt kan skicka lika mycket ljus till teleskopet och ändå se helt olika ut. En stjärna samlar allt sitt ljus i en enda liten punkt och lyser bländande, medan en galax breder ut lika mycket ljus över en fläck som kan vara större än fullmånen — och då blir varje del av fläcken svag. Ytljusstyrka är måttet på just det: ljus per ytenhet på himlen. Den anges i magnituder per kvadratbågsekund, alltså hur ljus en himmelsruta som är en bågsekund gånger en bågsekund är. Eftersom magnitudskalan är omvänd betyder ett högre tal en svagare, mörkare yta.' },
      { type: 'p', html: 'En egenhet med ytljusstyrkan är att den knappt bryr sig om avståndet. Flyttar man en galax dubbelt så långt bort kommer bara en fjärdedel så mycket ljus fram — men galaxen ser samtidigt ut att täcka en fjärdedel så stor yta på himlen, så ljuset per ytenhet blir detsamma. Ett svagt utbrett objekt förblir alltså svagt hur mycket man än närmar sig det med ett större teleskop.' },
      { type: 'p', html: 'Gränsen sätts i stället av att natthimlen själv lyser, av luftglöd i atmosfären, spritt stjärnljus och zodiakljus. På en riktigt mörk plats ligger himmelsbakgrunden runt 22 magnituder per kvadratbågsekund, och det som är svagare än så drunknar helt enkelt i den. Andromedagalaxen breder ut sig över sex gånger fullmånens bredd men syns ändå knappt för blotta ögat, och i en stad med ljusföroreningar, där himlen kan vara tiotals gånger ljusare, försvinner den helt.' }
    ]
  },
  {
    id: 'magnitud',
    term: 'Magnitud',
    former: ['magnitud', 'magnituden', 'magnituder', 'magnituderna', 'magnitudskalan', 'skenbar magnitud', 'absolut magnitud'],
    kort: 'Astronomernas mått på hur ljust ett himmelsobjekt är. Skalan är både omvänd — lägre tal betyder ljusare — och logaritmisk, så att fem magnituder motsvarar en faktor hundra.',
    relaterade: ['ytljusstyrka', 'parsec', 'supernova'],
    body: [
      { type: 'p', html: 'Två saker med magnitudskalan brukar överraska. Den första är att den går åt fel håll: ju lägre tal, desto ljusare objekt, och de allra starkaste får negativa tal. Den andra är att den är logaritmisk — varje steg är en multiplikation, inte ett tillägg.' },
      { type: 'p', html: 'Båda egenheterna är arv från antiken. Omkring 150 f.Kr. delade den grekiske astronomen Hipparchos in stjärnorna i sex klasser efter ögonmått: de ljusaste kallades stjärnor av första storleken, de nätt och jämnt synliga av sjätte storleken. När man långt senare kunde mäta ljus med instrument visade det sig att ögat uppfattar ljusstyrka logaritmiskt, och att steget från första till sjätte storleken råkade motsvara ungefär en faktor hundra. År 1856 låste Norman Pogson fast skalan vid exakt det: fem magnituder ska betyda en faktor 100 i ljusflöde, vilket ger 100<sup>1/5</sup> ≈ 2,512 gånger per magnitudsteg.' },
      { type: 'p', html: 'Några hållpunkter: solen har magnitud −26,7, fullmånen −12,7, den ljusaste stjärnan Sirius −1,5, och blotta ögat når ner till ungefär 6 under mörk himmel. De djupaste teleskopbilderna når omkring magnitud 30, alltså objekt som bara ger ungefär en fyramiljarddel av ljuset från den svagaste stjärna ögat kan se.' },
      { type: 'p', html: 'Talen ovan är skenbara magnituder — hur ljust något ser ut härifrån, vilket beror lika mycket på avståndet som på objektet självt. För att jämföra objektens verkliga ljusstyrka används i stället absolut magnitud: hur ljust objektet skulle se ut om det placerades på standardavståndet 10 parsec. Solen, bländande på vår himmel, har absolut magnitud +4,8 och skulle på det avståndet knappt gå att urskilja.' }
    ]
  },
  {
    id: 'vintergatan',
    term: 'Vintergatan',
    former: ['vintergatan'],
    kort: 'Vår egen galax: en stavspiral med hundratals miljarder stjärnor, ungefär 100 000 ljusår tvärs över. Det ljusa bandet på natthimlen är dess skiva sedd inifrån.',
    relaterade: ['svart-hal', 'ljusar', 'solmassa'],
    body: [
      { type: 'p', html: 'Långt från stadsljus syns ett svagt, disigt band tvärs över natthimlen. Det bandet gav Vintergatan sitt namn, och när Galilei 1610 riktade sitt teleskop mot det upptäckte han att dimman i själva verket består av oräkneliga enskilda stjärnor. Förklaringen till bandets form är att vi sitter mitt inne i en tillplattad skiva av stjärnor: tittar vi längs skivans plan ligger hundratusentals stjärnor bakom varandra och flyter ihop till en sammanhängande strimma, tittar vi rakt ut ur skivan ser vi bara enstaka stjärnor mot tom rymd.' },
      { type: 'p', html: 'Vintergatan är en stavspiral — en avlång stav av stjärnor genom mitten, med spiralarmar som lindar ut från stavens ändar. Skivan mäter ungefär 100&nbsp;000 ljusår tvärs över men är bara några tusen ljusår tjock, och rymmer någonstans mellan hundra och fyrahundra miljarder stjärnor. Solen ligger inte i centrum utan ungefär 26&nbsp;000 ljusår ut, i utkanten av en av armarna, och behöver omkring 230 miljoner år för ett varv runt galaxens mitt.' },
      { type: 'p', html: 'I själva centrum sitter ett supermassivt svart hål som kallas Sagittarius&nbsp;A*, efter stjärnbilden Skytten (på latin Sagittarius) som det ligger i sett från jorden. Det väger ungefär fyra miljoner solmassor. Tjocka stoftmoln blockerar allt synligt ljus mot centrum, så hålet upptäcktes i stället genom att man i infrarött ljus följde enskilda stjärnor som svängde runt en osynlig punkt — ett arbete som gav Nobelpriset i fysik 2020. Runt hela skivan finns dessutom ett väldigt klotformigt moln av mörk materia, som står för det mesta av galaxens massa.' }
    ]
  },
{
    id: 'svart-hal',
    term: 'Svart hål',
    former: ['svart hål', 'svarta hål', 'svarta hålet', 'svarta hålen', 'supermassivt svart hål', 'supermassiva svarta hål', 'supermassiva svarta hålet'],
    kort: 'Ett område där så mycket massa packats ihop på så liten plats att inget kan ta sig därifrån — inte ens ljus. Gränsen kallas händelsehorisonten.',
    relaterade: ['kvasar', 'supernova', 'vit-dvarg', 'handelsehorisont', 'rumtid'],
    body: [
      { type: 'p', html: 'Namnet lurar: ett svart hål är inte ett hål i rymden utan raka motsatsen — ovanligt mycket materia klämd in på ovanligt liten plats. Ju mer massa som trängs ihop, desto starkare blir gravitationen och desto högre fart krävs för att slita sig loss. Pressas materien hårt nog räcker inte ens ljusets hastighet. Den gränsen kallas händelsehorisonten, och innanför den kommer ingenting ut. Solen skulle behöva klämmas ihop till en kula med 3&nbsp;km radie för att bli ett svart hål, jorden till en kula med knappt en centimeters radie.' },
      { type: 'p', html: 'Det finns två sorter. Stjärnmassehål på några till några tiotals solmassor bildas när kärnan i en mycket tung stjärna kollapsar. Supermassiva svarta hål väger miljoner till miljarder solmassor och sitter i mitten av så gott som varje stor galax — Vintergatans heter Sagittarius&nbsp;A* och är omkring 4&nbsp;miljoner solmassor tungt.' },
      { type: 'image', src: 'begrepp/bilder/svart-hal.jpg', alt: 'En suddig, glödande orange ring mot svart bakgrund, ljusast i nederkanten, med en mörk fläck i mitten.', caption: 'Den första bilden av ett svart hål, publicerad 2019. Det supermassiva hålet sitter mitt i galaxen M87, 55 miljoner ljusår bort, och väger omkring 6,5 miljarder solmassor. Ringen är het gas som virvlar runt hålet, och den mörka mitten är hålets skugga. Åtta radioteleskop runt hela jorden kopplades ihop till ett enda jordstort teleskop för att ta den.', credit: 'Bild: Event Horizon Telescope (CC BY 4.0), via Wikimedia Commons' },
      { type: 'p', html: 'Eftersom hålet inte lyser upptäcks det genom sin verkan på omgivningen: stjärnor som svänger kring en osynlig punkt, gas som hettas upp till miljontals grader i en ackretionsskiva utanför horisonten, och sedan 2015 gravitationsvågor från svarta hål som krockar. År 2019 publicerades den första bilden av ett — en glödande ring med en mörk skugga i mitten, i galaxen M87.' },
      { type: 'p', html: 'Nära ett litet svart hål är gravitationen mycket starkare vid fötterna än vid huvudet, och skillnaden skulle dra ut ett föremål till en tunn tråd. Helt svarta är de kanske ändå inte: Stephen Hawking visade 1974 att kvantfysiken borde få dem att avge en ytterst svag strålning och långsamt avdunsta — alldeles för svag för att kunna mätas.' }
    ]
  },
  {
    id: 'supernova',
    term: 'Supernova',
    former: ['supernova', 'supernovan', 'supernovor', 'supernovorna', 'supernovaexplosion', 'supernovaexplosionen', 'supernovaexplosioner', 'supernovarest', 'supernovaresten', 'supernovarester', 'kärnkollapssupernova', 'kärnkollapssupernovor'],
    kort: 'En stjärnexplosion som under några veckor kan lysa lika starkt som en hel galax. Bakom namnet döljer sig två helt olika sätt för en stjärna att sprängas.',
    relaterade: ['vit-dvarg', 'svart-hal', 'nova', 'gammablixt', 'chandrasekhargransen'],
    body: [
      { type: 'p', html: 'En supernova är det våldsammaste en enskild stjärna kan göra: på några dagar tänds en ljuspunkt som kan mäta sig med hela sin galax, för att sedan blekna bort. Kinesiska astronomer noterade en sådan ”gäststjärna” år 1054, och resterna syns i dag som Krabbnebulosan. Två helt olika processer kan ge samma spektakulära resultat.' },
      { type: 'image', src: 'begrepp/bilder/supernova.jpg', alt: 'Ett trådigt moln av gas i gult, orange och grönt mot en svart stjärnhimmel, med ett blåvitt sken i mitten.', caption: 'Krabbnebulosan, resterna av den supernova som kinesiska astronomer såg år 1054. Gasen från den exploderade stjärnan rör sig fortfarande utåt med över 1&nbsp;000&nbsp;km/s, och i mitten snurrar den neutronstjärna som blev kvar av stjärnans kärna. Bilden är sammansatt av 24 bilder från rymdteleskopet Hubble.', credit: 'Foto: NASA, ESA, J. Hester och A. Loll (public domain), via Wikimedia Commons' },
      { type: 'p', html: 'Den ena drabbar mycket tunga stjärnor, från omkring åtta solmassor och uppåt. En sådan stjärna fusionerar sig fram genom allt tyngre grundämnen, men vid järn tar det stopp — järnfusion ger ingen energi tillbaka. Utan strålningstrycket inifrån kollapsar kärnan på sekunder, de yttre lagren studsar, och en skur av neutriner kastar av stjärnans hölje. Kvar i mitten blir en neutronstjärna eller ett svart hål.' },
      { type: 'p', html: 'Den andra sorten, typ&nbsp;Ia, har ingen tung stjärna inblandad. Här drar en vit dvärg till sig materia från en följeslagare tills den närmar sig sin övre massgräns på ungefär 1,4&nbsp;solmassor. Då antänds kolet i hela stjärnan nästan samtidigt och dvärgen sprängs fullständigt — ingen rest blir kvar. Eftersom smällen alltid sker vid nästan samma massa blir ljusstyrkan nästan densamma varje gång, så typ&nbsp;Ia fungerar som standardljuskällor: ser en svag ut ligger den långt bort. Det var så universums accelererande expansion upptäcktes 1998.' },
      { type: 'p', html: 'Supernovor är också en av naturens verkstäder för tunga grundämnen. Stjärnors normala fusion bygger bara upp till järn; guld och uran kräver de extrema neutronflöden som uppstår i explosioner och i krockar mellan neutronstjärnor. Materialet blandas in i nya gasmoln — atomerna i din kropp har varit inuti stjärnor som sprängts.' }
    ]
  },
  {
    id: 'vit-dvarg',
    term: 'Vit dvärg',
    former: ['vit dvärg', 'vita dvärgen', 'vita dvärgar', 'vita dvärgarna', 'vit dvärgstjärna', 'vita dvärgstjärnan', 'vita dvärgstjärnor'],
    kort: 'Den utbrunna kärna som blir kvar när en stjärna av solens storlek dör: ungefär lika stor som jorden men lika tung som en stjärna.',
    relaterade: ['nova', 'supernova', 'solmassa', 'chandrasekhargransen'],
    body: [
      { type: 'p', html: 'De flesta stjärnor slutar inte med en explosion utan med en tyst avveckling. När solen om ungefär fem miljarder år gjort slut på sitt bränsle sväller den först upp till en röd jätte och puffar sedan av sina yttre gaslager. Kvar blir den nakna, glödheta kärnan — en vit dvärg, ungefär lika stor som jorden men med en stor del av solens massa kvar. Tätheten blir absurd: en tesked av materialet skulle väga flera ton. Omkring 97&nbsp;% av alla stjärnor i Vintergatan går den vägen.' },
      { type: 'p', html: 'Vad hindrar en så tät kropp från att krympa vidare? Inte fusion, den har upphört. I stället ett rent kvantfysikaliskt motstånd som kallas elektrondegenerationstryck: två elektroner kan inte pressas in i exakt samma tillstånd, så när de trängs ihop tvingas de upp i höga farter och trycker tillbaka utåt. Det ger en märklig konsekvens — ju tyngre en vit dvärg är, desto <em>mindre</em> blir den. Vid ungefär 1,4&nbsp;solmassor räcker motståndet inte längre. Den gränsen kallas Chandrasekhargränsen, efter Subrahmanyan Chandrasekhar som räknade fram den på 1930-talet och fick Nobelpriset i fysik 1983.' },
      { type: 'p', html: 'En nybildad vit dvärg kan ha över 100&nbsp;000&nbsp;°C vid ytan, men den producerar ingen ny energi. Den strålar bara bort sitt värmeförråd och svalnar under miljarder år mot att bli en mörk och kall svart dvärg. Ingen sådan finns ännu: universum är bara 13,8&nbsp;miljarder år gammalt, alldeles för ungt. Närmast ligger Sirius&nbsp;B, 8,6&nbsp;ljusår bort.' }
    ]
  },
  {
    id: 'nova',
    term: 'Nova',
    former: ['nova', 'novan', 'novor', 'novorna', 'novautbrott', 'novautbrottet', 'heliumnova', 'heliumnovan', 'heliumnovor'],
    kort: 'Ett utbrott på ytan av en vit dvärg som drar till sig gas från en granne. Stjärnan blossar upp tiotusenfalt — men överlever, till skillnad från vid en supernova.',
    relaterade: ['vit-dvarg', 'supernova'],
    body: [
      { type: 'p', html: 'Namnet kommer från latinets <em>nova stella</em>, ny stjärna. För blotta ögat såg det nämligen precis så ut: på en himmel man kände utantill tändes plötsligt en stjärna som inte funnits där kvällen innan, för att långsamt blekna bort igen. Först på 1900-talet stod det klart att ingenting nytt fötts — det är en gammal, svag stjärna som tillfälligt lyser upp.' },
      { type: 'p', html: 'Scenen är ett dubbelstjärnesystem där en vit dvärg går i bana nära en vanlig stjärna. Dvärgens hårda gravitation drar över vätgas från grannen, och gasen lägger sig som ett allt tjockare lager på ytan. Lagret pressas samman och blir hetare, och när temperaturen i botten når några miljoner grader tänder vätet i fusion. Eftersom materialet är hoppressat kan det inte utvidga sig och svalna av sig självt, så förbränningen skenar: hela skiktet brinner av på sekunder och slungas ut i rymden. Stjärnan kan bli tiotusentals gånger ljusare på ett dygn och tonar sedan bort under veckor eller månader.' },
      { type: 'p', html: 'Det avgörande är att bara det tunna ytlagret sprängs bort — en nova är alltså ingen liten supernova. Den vita dvärgen är oskadd, börjar genast samla på sig ny gas från grannen och kan göra om alltihop. Vissa system är kända återfallsförbrytare som blossar upp med bara några decenniers mellanrum. Är gasen som dras över heliumrik i stället för väterik kan det bli helium som antänds; sådana utbrott kallas heliumnovor och är ovanligare.' }
    ]
  },
  {
    id: 'aterkommande-nova',
    term: 'Återkommande nova',
    former: ['återkommande nova', 'återkommande novan', 'återkommande novor', 'återkommande novorna'],
    kort: 'En nova som har setts explodera mer än en gång. Den vita dvärgen i systemet är så tung och samlar gas så snabbt att utbrotten kommer med bara några år eller decenniers mellanrum.',
    relaterade: ['nova', 'vit-dvarg', 'ackretionsskiva', 'chandrasekhargransen'],
    body: [
      { type: 'p', html: 'En nova är ett utbrott på ytan av en vit dvärg, en utbränd stjärnrest som drar till sig gas från en granne i ett dubbelstjärnesystem. När gaslagret på ytan blivit tillräckligt tjockt tänds vätet i botten av lagret, och lagret sprängs bort. Den vita dvärgen överlever och börjar genast samla ny gas. Alla novor tros därför komma tillbaka förr eller senare, men för de flesta dröjer det så länge att ingen människa hinner se två utbrott från samma stjärna.' },
      { type: 'p', html: 'I några system går det mycket fortare, och de kallas återkommande novor. Det krävs två saker. Den vita dvärgen måste vara tung, oftast över en solmassa och i en del system nära den övre gränsen på ungefär 1,4&nbsp;solmassor. En tyngre vit dvärg är nämligen mindre, så gravitationen vid ytan blir starkare, och trycket i gaslagret räcker för att tända vätet redan när lagret är tunt. Dessutom måste gasen strömma över snabbt från grannstjärnan. Jämför med en hink under en kran: ju mindre hinken är och ju mer kranen är öppen, desto oftare rinner den över.' },
      { type: 'p', html: 'I Vintergatan är bara elva återkommande novor bekräftade. Den mest kända är T&nbsp;Coronae Borealis i Norra kronan, som har setts bryta ut 1866 och 1946. U&nbsp;Scorpii kommer tillbaka ungefär vart tionde år, oftare än nästan alla andra kända i Vintergatan. Många missas antagligen, eftersom stoft i Vintergatan skymmer dem eller för att utbrotten sker när ingen tittar. Astronomer studerar dem bland annat för att förstå om vita dvärgar kan växa så mycket att de till slut sprängs helt i en supernova.' }
    ]
  },
  {
    id: 'interstellart-stoft',
    term: 'Interstellärt stoft',
    former: ['interstellärt stoft', 'interstellära stoftet', 'interstellära stoftkorn', 'interstellära stoftkornen'],
    kort: 'Mycket små korn av bland annat kol och silikater som svävar i rymden mellan stjärnorna. Stoftet dämpar och rodnar ljuset från stjärnor som ligger bakom det.',
    relaterade: ['magnitud', 'aterkommande-nova'],
    body: [
      { type: 'p', html: 'Rymden mellan stjärnorna är nästan tom, men inte helt. Där finns tunn gas och dessutom stoft: korn som oftast är mindre än en tusendels millimeter och består av bland annat kol, silikater (samma slags ämnen som i sand och sten) och is. Kornen har bildats i de yttre lagren av gamla stjärnor och i stjärnexplosioner. En mörk natt syns stoftet med blotta ögat som de svarta fläckarna och banden i Vintergatan, där moln av stoft skymmer stjärnorna bakom.' },
      { type: 'p', html: 'Stoftkornen sprider och absorberar ljus, och de påverkar blått ljus mer än rött, eftersom kornen är ungefär lika stora som ljusets våglängd eller mindre. En stjärna bakom ett stoftmoln ser därför både svagare och rödare ut än den egentligen är. Det liknar varför solen blir röd när den står lågt vid horisonten och ljuset passerar mycket luft, men där är det luftens molekyler som sprider det blå ljuset. Astronomer kallar dämpningen extinktion och mäter den i magnituder. Mot Vintergatans centrum kan stoftet dämpa det synliga ljuset med omkring 30&nbsp;magnituder, så att bara ungefär en foton på tusen miljarder (en biljon) kommer fram.' },
      { type: 'p', html: 'Infrarött ljus har längre våglängd och tar sig mycket lättare genom stoftet. Därför använder astronomer infraröda teleskop för att se in i stoftmoln där nya stjärnor bildas och för att hitta stjärnor och utbrott som är dolda i synligt ljus. Stoftet är dessutom viktigt i sig: det är ur sådana korn som planeter, och till slut också vi själva, har byggts.' }
    ]
  },
  {
    id: 'exoplanet',
    term: 'Exoplanet',
    former: ['exoplanet', 'exoplaneten', 'exoplaneter', 'exoplaneterna', 'exoplanetatmosfär', 'exoplanetatmosfärer'],
    kort: 'En planet som kretsar kring en annan stjärna än solen. Flera tusen är i dag kända, och de flesta liknar ingenting i vårt eget solsystem.',
    relaterade: ['spektroskopi', 'ljusar', 'het-jupiter', 'superjord'],
    body: [
      { type: 'p', html: 'Att andra stjärnor borde ha planeter gissade man i århundraden, men ända in på 1990-talet var det bara en gissning. En planet lyser inte själv, och den svaga reflex den ger drunknar i stjärnans bländande ljus — som att försöka se en knappnål bredvid en strålkastare flera mil bort. Genombrottet kom 1995, när Michel Mayor och Didier Queloz hittade 51&nbsp;Pegasi&nbsp;b kring en solliknande stjärna. Upptäckten gav dem Nobelpriset i fysik 2019, och sedan dess har listan vuxit till flera tusen bekräftade exoplaneter.' },
      { type: 'p', html: 'Två metoder står för de flesta fynden, och båda studerar stjärnan i stället för planeten. Transitmetoden mäter stjärnans ljusstyrka och väntar på att en planet ska passera framför den: ljuset dippar en aning, regelbundet, varje varv. En jupiterstor planet skymmer ungefär en procent av en solliknande stjärna, en jordstor bara någon hundradels procent. Radialhastighetsmetoden utnyttjar i stället att stjärnan och planeten kretsar kring en gemensam tyngdpunkt, så att stjärnan vaggar. Vaggningen syns som en periodisk förskjutning av färgerna i stjärnans ljus — Jupiter får solen att vagga med omkring 12&nbsp;m/s, ungefär cykelfart.' },
      { type: 'p', html: 'Skörden har varit full av överraskningar. Den allra första är en gasjätte som rundar sin stjärna på fyra dygn — en ”het jupiter”, en planettyp ingen räknat med. Vanligast av allt verkar vara superjordar och små gasplaneter med storlek mellan jordens och Neptunus, alltså precis det som saknas hos oss. Passerar planeten framför sin stjärna filtreras dessutom en gnutta stjärnljus genom dess atmosfär, och av vilka våglängder som försvinner kan astronomer läsa ut vilka gaser den innehåller.' }
    ]
  },
  {
    id: 'komet',
    term: 'Komet',
    former: ['komet', 'kometen', 'kometer', 'kometerna', 'kometkärna', 'kometkärnan', 'kometkärnor', 'kometsvans', 'kometsvansen', 'mörk komet', 'mörka kometer', 'mörka kometen'],
    kort: 'En klump av is och stoft från solsystemets kalla utkanter. Kommer den nära solen förångas isen och bildar ett lysande gasmoln och en svans.',
    relaterade: ['asteroid', 'plasma'],
    body: [
      { type: 'p', html: 'Långt ute i solsystemet, där solen bara är en ljusprick bland andra, ligger miljardtals frusna klumpar kvar sedan planeterna bildades. En kometkärna är typiskt några kilometer stor och består av vattenis och frusna gaser blandat med stoft och sot — den brukar beskrivas som en smutsig snöboll. Kall och kolsvart är den osynlig från jorden; det spektakulära händer först när banan för in den nära solen.' },
      { type: 'p', html: 'Då värms ytan och isen sublimerar, alltså går direkt från fast form till gas utan att smälta först. Gasen strömmar ut och drar med sig stoft, så att kärnan omges av ett lysande dimmoln — en koma — som kan bli hundratusentals kilometer i diameter, långt större än jordklotet. Solens strålning och solvinden knuffar undan gas och stoft till en svans som kan bli tiotals miljoner kilometer lång. Här sitter den vanligaste missuppfattningen: svansen släpar inte efter kometen som röken efter ett tåg, utan pekar <em>bort från solen</em>. På väg ut ur solsystemet färdas kometen alltså med svansen först. Ofta syns två svansar: en böjd av stoft och en rakare av laddad gas.' },
      { type: 'image', src: 'begrepp/bilder/komet.jpg', alt: 'En stjärnklar kvällshimmel som övergår i gult ljus vid horisonten. Högt upp syns en komet med ett ljust huvud och två svansar, en vit och en blå, och nederst står ett ensamt träd i siluett.', caption: 'Kometen Hale–Bopp över Istrien i Kroatien i mars 1997, när den syntes för blotta ögat i över ett år. De två svansarna syns tydligt: den breda, vitgula är stoft som lyser av reflekterat solljus, och den smala, blå är gas som solvinden blåser rakt bort från solen.', credit: 'Foto: Philipp Salzgeber (CC BY-SA 2.0 AT), via Wikimedia Commons, beskuren' },
      { type: 'p', html: 'Kometer delas grovt in efter omloppstid. De kortperiodiska varvar solen på mindre än 200&nbsp;år och kommer från det isiga Kuiperbältet utanför Neptunus; Halleys komet återvänder vart 76:e år. De långperiodiska kan ta tiotusentals år på ett varv och kommer från Oorts moln allra längst ut. På senare år har astronomer också ringat in en mellanform, ”mörka kometer”: objekt som ser ut som asteroider utan koma eller svans, men som ändå knuffas ur sin bana av utströmmande gas.' }
    ]
  },
  {
    id: 'asteroid',
    term: 'Asteroid',
    former: ['asteroid', 'asteroiden', 'asteroider', 'asteroiderna', 'asteroidbälte', 'asteroidbältet', 'jordnära asteroid', 'jordnära asteroider'],
    kort: 'En sten- eller metallkropp i bana kring solen, för liten för att kallas planet. De flesta finns i asteroidbältet mellan Mars och Jupiter.',
    relaterade: ['komet', 'meteoroid', 'meteorit'],
    body: [
      { type: 'p', html: 'Asteroider är byggmaterial som blev över. När solsystemet bildades för 4,6&nbsp;miljarder år sedan klumpade stoft och grus ihop sig till allt större kroppar, och på de flesta ställen växte de vidare till planeter. Mellan Mars och Jupiter gick det inte: Jupiters gravitation piskade upp farterna där, så att krockarna krossade i stället för att bygga. Kvar blev ett bälte av spillror i alla storlekar — från Ceres på omkring 940&nbsp;km i diameter, stor nog att räknas som dvärgplanet, ner till stenar på några meter.' },
      { type: 'image', src: 'begrepp/bilder/asteroid.jpg', alt: 'En grå, ungefär romboid kropp mot svart rymd, täckt av otaliga stenblock i olika storlekar.', caption: 'Asteroiden Bennu, omkring en halv kilometer bred, fotograferad av rymdsonden OSIRIS-REx. Bennu är ingen hel klippa utan en lös hög av grus och stenblock som hålls ihop av sin svaga gravitation. Sonden tog med sig ett prov från ytan till jorden 2023.', credit: 'Foto: NASA/Goddard/University of Arizona (public domain), via Wikimedia Commons' },
      { type: 'p', html: 'Trots antalet är bältet inget minfält. Lägger man ihop allt material där blir det bara några procent av månens massa, utspritt över ett enormt område, och avstånden mellan grannarna mäts i miljoner kilometer — rymdsonder passerar rakt igenom utan risk. Eftersom asteroiderna aldrig smälte samman till en planet är de i praktiken fryst ursprungsmaterial, och prover som sonder hämtat hem ger en direkt inblick i hur solsystemet såg ut innan planeterna fanns.' },
      { type: 'p', html: 'Alla håller sig inte i bältet. Över 30&nbsp;000 jordnära asteroider har banor som tar dem in i jordens grannskap, och deras vägar bevakas noga. Metoden är enkel i grunden: mät positionen på himlen vid flera tillfällen, anpassa en bana som följer gravitationens lagar och räkna framåt i tiden. Att hotet är verkligt visar kratern efter den 10&nbsp;km stora kropp som slog ner för 66&nbsp;miljoner år sedan och bidrog till dinosauriernas utdöende. År 2022 testades ett motmedel för första gången: rymdsonden DART kolliderade avsiktligt med asteroiden Dimorphos och kortade dess omloppstid med drygt en halvtimme.' }
    ]
  },
{
    id: 'laser',
    term: 'Laser',
    former: ['laser', 'lasern', 'lasrar', 'lasrarna', 'laserstråle', 'laserstrålen', 'laserstrålar', 'laserpuls', 'laserpulsen', 'laserpulser', 'laserljus', 'laserljuset', 'diodlaser', 'diodlasern', 'diodlasrar', 'diodlasrarna', 'precisionslaser', 'precisionslasrar', 'terahertzlaser', 'terahertzlasrar', 'titan-safirlaser', 'titan-safirlasern', 'titan-safirlasrar', 'titan-safirlasrarna', 'fiberlaser', 'fiberlasern', 'fiberlasrar'],
    kort: 'En ljuskälla som skickar ut en smal, skarpt riktad stråle där alla ljusvågor har samma våglängd och svänger i takt. Namnet är en förkortning av engelskans light amplification by stimulated emission of radiation.',
    relaterade: ['foton', 'exciterat-tillstand', 'optisk-fiber', 'laserkylning'],
    body: [
      { type: 'p', html: 'Tänd en ficklampa och en laserpekare bredvid varandra så syns skillnaden direkt: ficklampans sken sprider ut sig åt alla håll och innehåller alla möjliga färger, medan laserns stråle håller ihop som en tunn nål av en enda färg. Skillnaden sitter i hur ljuset skapas. I en glödlampa skickar varje atom ut sin ljuspartikel för sig, oberoende av grannarna. En laser utnyttjar i stället <em>stimulerad emission</em>, en effekt som Einstein förutsade redan 1917: passerar en foton en atom som redan är exciterad kan den knuffa ner atomen i förtid, och den nya fotonen blir en exakt kopia av den första — samma våglängd, samma riktning, i takt med originalet.' },
      { type: 'p', html: 'För att kopiorna ska hinna bli många sitter det aktiva materialet — en kristall, en gas eller en halvledarbit — mellan två speglar som bildar en resonator. Ljuset studsar fram och tillbaka och förstärks för varje varv. Samtidigt pumpas materialet med energi, från en ström, en blixtlampa eller en annan laser, tills fler atomer befinner sig i det exciterade tillståndet än i grundtillståndet. Det kallas inversion och är nödvändigt: annars skulle ljuset absorberas mer än det förstärks. Den ena spegeln släpper igenom någon procent av ljuset, och det som kommer ut där är laserstrålen.' },
      { type: 'p', html: 'Ljuset får därmed tre ovanliga egenskaper: det är koherent (vågorna svänger i takt), riktat (en stråle som skickas mot månen har breddats till bara några kilometer när den kommer fram) och smalbandigt (i praktiken en enda våglängd). Den första fungerande lasern byggdes 1960. I dag finns de överallt: i streckkodsläsare, i fiberkommunikation, i ögonoperationer och materialbearbetning — och i laboratorier, där laserljus används för att bromsa atomer till nära absoluta nollpunkten.' }
    ]
  },
  {
    id: 'foton',
    term: 'Foton',
    former: ['foton', 'fotonen', 'fotoner', 'fotonerna', 'ljuspartikel', 'ljuspartikeln', 'ljuspartiklar', 'röntgenfoton', 'röntgenfotonen', 'röntgenfotoner', 'röntgenfotonerna', 'bakgrundsfoton', 'bakgrundsfotonen', 'bakgrundsfotoner'],
    kort: 'Ljusets minsta odelbara energipaket — en partikel utan massa som alltid rör sig med ljusets hastighet. Energin bestäms av ljusets frekvens, alltså av färgen.',
    relaterade: ['vaglangd', 'laser', 'exciterat-tillstand', 'comptonspridning', 'materievag'],
    body: [
      { type: 'p', html: 'Frågan om ljus är en vågrörelse eller en ström av partiklar var länge en av fysikens hetaste stridsfrågor. Svaret blev: både och. När Max Planck och Albert Einstein i början av 1900-talet skulle förklara hur glödande föremål strålar, och hur ljus kan slå loss elektroner ur en metallyta, tvingades de anta att ljusenergin kommer i odelbara portioner. En sådan portion kallas en foton. Energin ges av <em>E</em> = <em>h</em> · <em>f</em>, där <em>f</em> är ljusets frekvens och <em>h</em> är Plancks konstant, ungefär 6,63 · 10<sup>−34</sup>&nbsp;J·s. Blått ljus svänger snabbare än rött, så varje blå foton bär mer energi än en röd.' },
      { type: 'p', html: 'Det viktigaste i formeln är vad som <em>inte</em> står i den: intensiteten. Att skruva upp ljusstyrkan ger fler fotoner per sekund, men varje enskild foton behåller sin energi. Därför kan hur starkt rött ljus som helst vara oförmöget att slå loss en enda elektron ur en metallyta, medan svagt ultraviolett ljus gör det omedelbart. Det är den fotoelektriska effekten, och förklaringen av den gav Einstein nobelpriset för året 1921.' },
      { type: 'p', html: 'Fotonen saknar massa och rör sig alltid med ljusets hastighet, knappt 300&nbsp;000&nbsp;km/s i vakuum. Den kan varken stå still eller bromsas in — bara skapas och absorberas. Ändå beter sig ljus fortfarande som en våg: skickas det genom två smala spalter bildas ett randmönster på skärmen bakom, även om fotonerna skickas i väg en och en. Det kallas våg–partikel-dualitet. Moderna detektorer registrerar enskilda fotoner, och ögat är nästan lika känsligt: en mörkeranpassad stavcell i näthinnan reagerar på några få fotoner.' }
    ]
  },
  {
    id: 'vaglangd',
    term: 'Våglängd',
    former: ['våglängd', 'våglängden', 'våglängder', 'våglängderna'],
    kort: 'Avståndet mellan två närliggande vågtoppar. För ljus avgör våglängden färgen, och tillsammans med ljushastigheten bestämmer den frekvensen.',
    relaterade: ['foton', 'spektroskopi', 'interferens', 'spektrum'],
    body: [
      { type: 'p', html: 'Titta på havsvågor som rullar in mot en strand: avståndet från en vågtopp till nästa är vågens våglängd. Samma mått används för alla vågrörelser — ljud, radiovågor, ljus — och betecknas med den grekiska bokstaven <em>λ</em> (lambda). Våglängden hänger ihop med frekvensen, alltså hur många vågtoppar som passerar en punkt varje sekund, genom sambandet <em>c</em> = <em>λ</em> · <em>f</em>. För ljus i vakuum är <em>c</em> ljushastigheten, ungefär 3,00 · 10<sup>8</sup>&nbsp;m/s, och den är densamma för allt ljus. Lång våglängd betyder därför låg frekvens, kort våglängd hög.' },
      { type: 'p', html: 'Hela det elektromagnetiska spektrumet är i grunden samma sorts vågor — bara med olika våglängd. Radiovågor mäts i meter eller kilometer, mikrovågor i centimeter (en mikrovågsugn arbetar kring 12&nbsp;cm), infrarött i mikrometer. Det synliga ljuset upptar en förvånansvärt smal remsa, från omkring 400&nbsp;nm (violett) till omkring 700&nbsp;nm (rött), där en nanometer är 10<sup>−9</sup>&nbsp;m. Ännu kortare är ultraviolett, röntgen och gammastrålning. Eftersom varje fotons energi växer med frekvensen är det just den korta våglängden som gör strålning energirik.' },
      { type: 'p', html: 'Våglängden sätter också en gräns för vad som går att se. Ett vanligt ljusmikroskop kan inte visa detaljer som är mycket mindre än ljusets våglängd — vågen böjer sig helt enkelt runt dem. Vill man se mindre måste man byta till något med kortare våglängd: elektroner i ett elektronmikroskop, eller röntgen när avstånden mellan atomerna i en kristall ska mätas.' }
    ]
  },
  {
    id: 'spektroskopi',
    term: 'Spektroskopi',
    former: ['spektroskopi', 'spektroskopin', 'röntgenspektroskopi', 'spektroskopisk', 'spektroskopiskt', 'spektroskopiska', 'laserspektroskopi', 'fotoelektronspektroskopi', 'gammaspektroskopi', 'gammaspektroskopin', 'terahertzspektroskopi', 'terahertzspektroskopin'],
    kort: 'Konsten att dela upp ljus efter våglängd och läsa av mönstret av ljusa och mörka linjer. Eftersom varje grundämne har sitt eget linjemönster går det att bestämma vad något består av utan att röra vid det.',
    relaterade: ['vaglangd', 'gitter', 'exciterat-tillstand', 'diffraktionsgitter', 'spektrum', 'spektrometer'],
    body: [
      { type: 'p', html: 'Låter man solljus passera ett prisma eller ett optiskt gitter delas det upp i regnbågens färger efter våglängd. Tittar man riktigt noga på det uppdelade solljuset visar det sig att regnbågen är genomkorsad av smala mörka streck. Joseph von Fraunhofer kartlade hundratals av dem kring 1814 utan att veta vad de var. Förklaringen kom senare: atomerna i solens svalare ytterlager plockar bort exakt de våglängder som svarar mot hopp mellan deras egna energinivåer. Varje grundämne har sin egen uppsättning nivåer — och därmed sitt eget streckkodsliknande fingeravtryck.' },
      { type: 'p', html: 'Att läsa av det mönstret kallas spektroskopi. En het, tunn gas ger ljusa linjer på precis samma våglängder som ett svalare skikt ger mörka. Natrium lyser till exempel i ett gult par vid 589&nbsp;nm — samma gula ton som i gatlyktor och i en flamma man strör salt i. Metoden är så pålitlig att grundämnet helium upptäcktes i solens spektrum 1868, nästan trettio år innan någon hittade det på jorden. Namnet kommer av grekiskans <em>helios</em>, sol.' },
      { type: 'p', html: 'I dag är spektroskopi det viktigaste sättet att undersöka något man aldrig kan besöka. Ur ett spektrum går det att läsa av sammansättning, temperatur, täthet och tryck. Rör sig källan mot eller från oss förskjuts alla linjer i våglängd, ett dopplerskift som avslöjar farten — så upptäcktes både universums expansion och de första exoplaneterna. Sitter källan dessutom i ett magnetfält splittras linjerna, så även fältstyrkan går att mäta på miljarder ljusårs avstånd.' }
    ]
  },
  {
    id: 'optisk-fiber',
    term: 'Optisk fiber',
    former: ['optisk fiber', 'optiska fibern', 'optiska fibrer', 'optiska fibrerna', 'fiberoptik', 'fiberoptiken', 'fiberoptisk', 'fiberoptiska', 'fiberkabel', 'fiberkabeln', 'fiberkablar', 'fiberkommunikation', 'glasfiber', 'glasfibern'],
    kort: 'En hårstråtunn tråd av mycket rent glas som leder ljus långa sträckor genom totalreflexion. Optiska fibrer bär i dag nästan all internettrafik mellan städer och över haven.',
    relaterade: ['laser', 'vaglangd', 'fotonisk-kristall'],
    body: [
      { type: 'p', html: 'Ljus går rakt fram — men i en optisk fiber kan det ledas runt hörn, kilometer efter kilometer. Tricket heter totalreflexion. Fibern har en kärna av mycket rent glas omgiven av en mantel med något lägre brytningsindex. Ljus som träffar gränsytan mellan kärna och mantel tillräckligt snett kastas helt och hållet tillbaka in i kärnan, utan att någon del läcker ut i manteln. Strålen studsar därför fram genom fibern som i en spegeltunnel, oavsett hur kabeln slingrar sig. I den vanligaste typen, enkelmodsfiber, är kärnan bara omkring 9&nbsp;µm i diameter och hela glastråden 125&nbsp;µm — tunnare än ett hårstrå.' },
      { type: 'p', html: 'Hur bra en fiber är anges som dämpning i decibel per kilometer. Modernt fiberglas ligger runt 0,2&nbsp;dB/km, vilket betyder att ungefär hälften av ljuset finns kvar först efter 15&nbsp;km. Så lågt blir värdet bara vid en viss våglängd, 1550&nbsp;nm i det nära infraröda området, där glaset är som allra klarast — därför skickas fibersignaler med osynligt infrarött laserljus i stället för synligt. Sträckor på tio mil eller mer klaras utan att signalen behöver läsas om, och i sjökablarna sitter optiska förstärkare med jämna mellanrum.' },
      { type: 'p', html: 'En enda fiber kan bära dussintals våglängder samtidigt, var och en med sin egen datakanal, vilket ger kapaciteter i storleksordningen terabit per sekund. Fibrer används också som sensorer: ljuset som sprids tillbaka påverkas av töjning, temperatur och vibrationer, så en enda kabel kan känna av jordskalv, tågtrafik eller ett kabelbrott och tala om var längs sträckan det hände.' }
    ]
  },
  {
    id: 'gammastralning',
    term: 'Gammastrålning',
    former: ['gammastrålning', 'gammastrålningen', 'gammastråle', 'gammastrålen', 'gammastrålar', 'gammafoton', 'gammafotonen', 'gammafotoner', 'gammakvanta'],
    kort: 'Elektromagnetisk strålning med allra kortast våglängd och högst energi per foton. Den kommer från atomkärnor och från universums våldsammaste händelser, och är kraftigt joniserande.',
    relaterade: ['foton', 'vaglangd', 'exciterat-tillstand', 'gammablixt'],
    body: [
      { type: 'p', html: 'Gammastrålning ligger allra längst ut i det elektromagnetiska spektrumet: kortast våglängd, högst frekvens och därmed högst energi per foton. Våglängderna är typiskt kortare än 10<sup>−11</sup>&nbsp;m, alltså mindre än en atom, och en enskild gammafoton kan bära omkring en miljon gånger mer energi än en foton synligt ljus. Gränsen mot röntgenstrålning handlar mer om ursprung än om exakt våglängd: röntgen uppstår när elektroner bromsas eller byter energinivå, medan gammastrålning kommer från själva atomkärnan.' },
      { type: 'p', html: 'Den vanligaste källan är radioaktiva sönderfall. Efter ett alfa- eller betasönderfall lämnas den nybildade kärnan ofta i ett exciterat tillstånd, med energi över. När kärnan deexciteras skickas överskottet ut som en gammafoton. Till skillnad från alfa- och betasönderfall ändras då varken antalet protoner eller neutroner — bara kärnans energi. Gammafotoner bildas också när materia och antimateria möts och förintar varandra.' },
      { type: 'p', html: 'Energin räcker gott för att slita loss elektroner ur atomer, alltså jonisera dem, och därmed för att skada arvsmassan i levande celler. Medan alfastrålning stoppas av ett papper och betastrålning av en aluminiumplåt krävs tjockt bly eller betong för att dämpa gammastrålning, och den försvinner aldrig helt utan bara gradvis. Samma genomträngande kraft gör den användbar: strålbehandling där många svaga strålar korsas i en tumör, sterilisering av sjukvårdsmaterial och kryddor, och genomlysning av svetsfogar i rör.' },
      { type: 'p', html: 'De våldsammaste gammakällorna finns i rymden. Gammablixtar — korta utbrott från kollapsande jättestjärnor eller kolliderande neutronstjärnor miljarder ljusår bort — frigör på några sekunder mer energi än solen hinner stråla ut under hela sin livstid. De upptäcktes av en slump på 1960-talet, av amerikanska satelliter som egentligen letade efter hemliga kärnvapenprov.' }
    ]
  },
{
    id: 'kvantmekanik',
    term: 'Kvantmekanik',
    former: ['kvantmekanik', 'kvantmekaniken', 'kvantmekanisk', 'kvantmekaniskt', 'kvantmekaniska', 'kvantfysik', 'kvantfysiken', 'kvanta', 'kvantum', 'kvanttillstånd', 'kvanttillståndet'],
    kort: 'Teorin för materiens allra minsta beståndsdelar. Där kommer energi i bestämda portioner, partiklar beter sig som vågor, och naturen svarar med sannolikheter i stället för säkra besked.',
    relaterade: ['kvantsammanflatning', 'foton', 'exciterat-tillstand', 'superposition', 'obestamdhetsrelationen'],
    body: [
      { type: 'p', html: 'I början av 1900-talet gick den klassiska fysiken i stå. Den kunde inte förklara varför en glödande kropp lyser som den gör, varför atomerna inte kollapsar, eller varför varje grundämne bara sänder ut vissa bestämda färger. Lösningen visade sig vara lika enkel som omvälvande: på den allra minsta skalan kommer energi inte i en jämn ström utan i bestämda portioner, kvanta. En elektron i en atom kan inte ha vilken energi som helst, lika lite som du kan stå mellan två pinnar på en stege.' },
      { type: 'p', html: 'Kvantmekaniken lade till två saker som strider mot vardagsförnuftet. Det ena är att allt smått har både våg- och partikelegenskaper: skickar man elektroner mot två smala spalter bildas ett randmönster på skärmen bakom, precis som av en vattenvåg — men varje elektron träffar skärmen i en enda punkt, som en kula. Det andra är att teorin bara ger sannolikheter. Man kan räkna ut exakt hur stor chansen är att elektronen hamnar på ett visst ställe, men inte vilket ställe det blir i just det försöket. Obestämdhetsrelationen sätter dessutom en principiell gräns: ju bättre man känner en partikels läge, desto sämre känner man dess rörelsemängd — och det beror inte på slarviga instrument utan på hur naturen är byggd.' },
      { type: 'p', html: 'Varför märks inget av detta när du kastar en boll? För att effekterna skalas av en mycket liten naturkonstant, Plancks konstant <em>h</em> ≈ 6,63&nbsp;·&nbsp;10<sup>−34</sup>&nbsp;J·s. För vardagsföremål blir kvanteffekterna så försvinnande små att den klassiska fysiken räcker gott. Trots sin egendomlighet är kvantmekaniken den mest välprövade teori fysiken har, och den är helt nödvändig för transistorn i varje dator, för lysdioden, lasern och magnetkameran.' }
    ]
  },
  {
    id: 'kvantdator',
    term: 'Kvantdator',
    former: ['kvantdator', 'kvantdatorn', 'kvantdatorer', 'kvantdatorerna', 'kvantberäkning', 'kvantberäkningar', 'kvantalgoritm', 'kvantalgoritmer'],
    kort: 'En dator som räknar med kvantmekanikens regler. Dess minnesceller, qubits, kan befinna sig i en blandning av 0 och 1 samtidigt — vilket öppnar nya sätt att angripa vissa problem.',
    relaterade: ['kvantsammanflatning', 'kvantmekanik', 'supraledare', 'qubit', 'dekoherens'],
    body: [
      { type: 'p', html: 'En vanlig dator bygger på bitar som är antingen 0 eller 1, som strömbrytare i två lägen. En kvantdator använder i stället qubits, kvantbitar, som lyder kvantmekanikens regler: en qubit kan befinna sig i en superposition, en blandning av 0 och 1 samtidigt, och flera qubits kan sammanflätas så att de bildar ett enda gemensamt tillstånd. Med <em>n</em> qubits rymmer maskinen därför 2<sup><em>n</em></sup> möjligheter på en gång — redan 300 qubits ger fler kombinationer än det finns atomer i det synliga universum.' },
      { type: 'p', html: 'Men en kvantdator är inte bara en snabbare dator. Läser man av qubitarna kollapsar superpositionen och man får ut ett helt vanligt svar av nollor och ettor. Konsten ligger i att skriva algoritmer där de felaktiga svaren släcker ut varandra genom interferens medan det rätta förstärks, och sådana algoritmer känner man bara till för vissa problemtyper: faktorisering av stora tal (som mycket av dagens kryptering vilar på), simulering av molekyler och kemiska reaktioner, samt vissa sök- och optimeringsproblem. På ordbehandling, videoströmning och det mesta annat är en kvantdator hopplöst underlägsen en vanlig.' },
      { type: 'p', html: 'Det stora hindret heter dekoherens. Ett kvanttillstånd är oerhört skört: minsta värmeskakning eller elektriska brus från omgivningen förstör det på bråkdelar av en sekund. Därför körs de flesta kvantdatorer nedkylda till nära absoluta nollpunkten, och därför krävs felkorrigering, där hundratals eller tusentals fysiska qubits samverkar för att bilda en enda pålitlig ”logisk” qubit. Dagens maskiner har i storleksordningen hundra till tusen brusiga qubits — imponerande, men fortfarande långt ifrån de felkorrigerade maskiner som skulle kunna knäcka verklig kryptering.' }
    ]
  },
  {
    id: 'standardmodellen',
    term: 'Standardmodellen',
    former: ['standardmodellen', 'standardmodell', 'elementarpartikel', 'elementarpartiklar', 'elementarpartiklarna'],
    kort: 'Partikelfysikens grundkarta: en lista över materiens minsta byggstenar och de partiklar som förmedlar krafterna mellan dem. Den beskriver tre av naturens fyra krafter — gravitationen står utanför.',
    relaterade: ['higgsbosonen', 'boson', 'neutrino', 'partikelaccelerator', 'kvark', 'lepton'],
    body: [
      { type: 'p', html: 'Allt du kan ta på består av atomer, atomerna av elektroner och atomkärnor, och kärnorna av protoner och neutroner. Där tog uppdelningen slut länge — men protoner och neutroner visade sig i sin tur bestå av kvarkar. Standardmodellen är listan där allt detta samlas: tolv materiepartiklar, nämligen sex kvarkar (upp, ner, sär, charm, botten och topp) och sex leptoner (elektronen, myonen, tauonen och deras tre neutriner). De är ordnade i tre generationer, där varje generation är en tyngre kopia av den föregående. Vanlig materia klarar sig med den lättaste: uppkvark, nedkvark och elektron. De tyngre släktingarna sönderfaller nästan omedelbart.' },
      { type: 'p', html: 'Till detta kommer krafternas budbärare. Elektromagnetismen förmedlas av fotonen, den starka kraften som håller ihop atomkärnan av gluoner, och den svaga kraften — den som driver vissa radioaktiva sönderfall — av W- och Z-partiklarna. Sist i uppställningen står higgsbosonen, som hör ihop med det fält som ger de övriga partiklarna massa. Varje materiepartikel har dessutom en antipartikel med motsatt laddning.' },
      { type: 'p', html: 'Standardmodellen är extremt välprövad; vissa av dess förutsägelser stämmer med mätningar på tio värdesiffrors noggrannhet. Ändå vet alla att den är ofullständig. Gravitationen finns inte med alls. Den säger ingenting om mörk materia eller mörk energi, som tillsammans utgör det mesta av universums innehåll. Den förutsåg inte att neutriner har massa. Och den förklarar inte varför universum blev fullt av materia i stället för lika delar materia och antimateria. Standardmodellen är alltså inte slutmålet, utan den bästa karta vi har hittills.' }
    ]
  },
  {
    id: 'baryon',
    term: 'Baryon',
    former: ['baryon', 'baryonen', 'baryoner', 'baryonerna', 'baryontal', 'baryontalet', 'baryontalen', 'antibaryon', 'antibaryonen', 'antibaryoner', 'valenskvark', 'valenskvarken', 'valenskvarkar', 'valenskvarkarna'],
    kort: 'Samlingsnamn för partiklar byggda av tre kvarkar — protonen och neutronen är de två vanliga. Varje baryon tilldelas baryontalet 1, ett bokföringstal som aldrig har observerats ändra sig.',
    relaterade: ['standardmodellen', 'baryonknut', 'stark-vaxelverkan', 'antimateria'],
    body: [
      { type: 'p', html: 'Nästan all massa omkring dig sitter i baryoner. Ordet betyder ungefär ”de tunga” och står för partiklar som är byggda av tre kvarkar, till skillnad från exempelvis pioner som består av en kvark och en antikvark. Protonen (två uppkvarkar och en nedkvark) och neutronen (en uppkvark och två nedkvarkar) är de enda baryoner som är stabila nog att bygga materia av. Det finns ett femtiotal tyngre släktingar med namn som lambda, sigma och omega, men de sönderfaller inom bråkdelar av en mikrosekund.' },
      { type: 'p', html: 'De tre kvarkarna som ger baryonen dess identitet kallas valenskvarkar. Inne i partikeln bubblar dessutom ett hav av kortlivade kvark–antikvarkpar och gluoner, men de tar ut varandra i räkningen: nettot är alltid tre kvarkar. Varje baryon får därför baryontalet 1, och varje antibaryon −1. Alla andra partiklar — elektroner, neutriner, fotoner — har baryontalet 0.' },
      { type: 'p', html: 'Poängen med talet är att det verkar bevaras. I varenda reaktion som någonsin har mätts är summan av baryontalen densamma före och efter. Det är just den regeln som gör protonen odödlig: den är den lättaste baryonen, så det finns ingenting lättare med samma baryontal att sönderfalla till. Regeln är dock ingen härledd naturlag utan ett mönster, och flera teorier bortom standardmodellen förutsäger att den ändå bryts, ytterst sällan. Utan ett sådant brott någon gång i det tidiga universum är det svårt att förklara varför det finns materia men nästan ingen antimateria.' }
    ]
  },
  {
    id: 'baryonknut',
    term: 'Baryonknut',
    former: ['baryonknut', 'baryonknuten', 'baryonknutar', 'gluonknut', 'gluonknuten', 'gluonsträng', 'gluonsträngen', 'gluonsträngar', 'gluonsträngarna'],
    kort: 'En Y-formad punkt inne i en proton eller neutron, där de tre kraftfälten från kvarkarna möts. Enligt en omdiskuterad idé är det knuten, inte kvarkarna, som bär partikelns baryontal.',
    relaterade: ['baryon', 'stark-vaxelverkan', 'standardmodellen'],
    body: [
      { type: 'p', html: 'Kraften mellan två kvarkar avtar inte med avståndet, utan är i stort sett konstant — som ett gummiband. Därför brukar man rita kraftfältet som en smal sträng i stället för som ett fält som breder ut sig. I en partikel med tre kvarkar behövs tre sådana strängar, och de kan inte bara sluta i tomma intet. De måste mötas i en gemensam punkt, och mötespunkten blir en Y-formad knut av gluoner.' },
      { type: 'p', html: 'Knuten föreslogs 1977 i en strängteoretisk beskrivning av hur baryoner hänger ihop. Länge sågs den som en ritteknisk detalj. År 1996 kom förslaget att den kan vara något mer: att det är knuten, och inte de tre kvarkarna, som bär baryontalet. Skillnaden går att pröva, eftersom kvarkarna bär nästan all rörelsemängd medan knuten bär nästan ingen. I en kollision plöjer kvarkarna vidare framåt, medan en knut lätt kan bromsas in och bli kvar mitt i kollisionszonen.' },
      { type: 'p', html: 'Ingen har sett en knut direkt, och det går heller inte — den är inte en partikel som kan fångas i en detektor, utan en egenskap hos kraftfältet inne i en annan partikel. Det man kan göra är att räkna var baryontalet hamnar efter en krock och jämföra med vad de två bilderna förutsäger. Frågan hör till de mest grundläggande som finns i fysiken: vad är det egentligen som gör en proton till en proton?' }
    ]
  },
  {
    id: 'stark-vaxelverkan',
    term: 'Stark växelverkan',
    former: ['stark växelverkan', 'starka växelverkan', 'stark kärnkraft', 'starka kärnkraften', 'starka kraften', 'färgladdning', 'färgladdningen', 'färgladdningar', 'kvantkromodynamik', 'kvantkromodynamiken', 'gluonfält', 'gluonfältet'],
    kort: 'Den kraft som håller ihop kvarkarna inne i protoner och neutroner, och som i förlängningen håller ihop atomkärnan. Den är starkast av naturens fyra krafter men når bara några få kärndiametrar.',
    relaterade: ['baryon', 'baryonknut', 'standardmodellen', 'karnfusion', 'gluon', 'kvark'],
    body: [
      { type: 'p', html: 'En atomkärna borde inte finnas. Protonerna i den är positivt laddade och stöter bort varandra kraftfullt på så korta avstånd. Att kärnan ändå håller ihop beror på en kraft som är ungefär hundra gånger starkare än den elektriska, men som bara verkar över ungefär en kärndiameter. Den kallas den starka växelverkan. Egentligen verkar den mellan kvarkarna inne i protoner och neutroner; det som håller ihop kärnpartiklarna med varandra är ett slags läckage av den kraften utanför partiklarnas kant.' },
      { type: 'p', html: 'Kraftens bärare heter gluoner, och den egenskap de reagerar på kallas färgladdning. Namnet har ingenting med färg att göra — det är bara en etikett för tre sorters laddning, ungefär som plus och minus i elektriciteten men med tre varianter i stället för två. Teorin för alltihop heter kvantkromodynamik. Det märkliga är att gluonerna själva bär färgladdning, till skillnad från fotonen som är elektriskt neutral. Därför drar kraftfältet ihop sig till smala strängar i stället för att breda ut sig.' },
      { type: 'p', html: 'Det ger kraften dess mest kända egenhet: den avtar inte med avståndet. Drar man i en kvark växer energin i fältet stadigt, tills det finns tillräckligt mycket energi för att skapa ett nytt kvarkpar — och i stället för en lös kvark står man med två partiklar. En ensam kvark har därför aldrig observerats. Energin i det här fältet svarar dessutom för omkring 99 procent av protonens massa; kvarkarnas egen massa är närmast försumbar i sammanhanget.' }
    ]
  },
  {
    id: 'isobar',
    term: 'Isobar',
    former: ['isobar', 'isobaren', 'isobarer', 'isobarerna', 'isobarkärna', 'isobarkärnor'],
    kort: 'Två atomkärnor som innehåller lika många kärnpartiklar totalt, men olika många protoner. De väger nästan exakt lika mycket och är ändå olika grundämnen.',
    relaterade: ['isotop', 'baryon', 'radioaktivt-sonderfall'],
    body: [
      { type: 'p', html: 'En atomkärna beskrivs med två tal: protontalet (atomnumret), som är antalet protoner och avgör vilket grundämne det är, och nukleontalet (masstalet), som är det totala antalet kärnpartiklar. Isotoper av samma grundämne har lika många protoner men olika många neutroner. Isobarer är det motsatta greppet: de har samma totala antal kärnpartiklar men olika många protoner, och är alltså olika grundämnen med nästan samma massa. Rutenium-96 och zirkonium-96 är ett par — båda har 96 kärnpartiklar, men rutenium har 44 protoner och zirkonium 40.' },
      { type: 'p', html: 'Ofta hänger isobarer ihop genom betasönderfall. När en neutron i en kärna omvandlas till en proton, eller tvärtom, ändras antalet protoner medan totalantalet är oförändrat — kärnan hoppar alltså till sin granne i isobarkedjan. Bland isobarerna med ett givet nukleontal finns i regel bara en eller två som är stabila; de övriga sönderfaller i riktning mot dem.' },
      { type: 'p', html: 'I acceleratorförsök är isobarer värdefulla just för att de går att jämföra. Kör man två sådana kärnor i samma maskin, med samma detektor och samma inställningar, är den enda väsentliga skillnaden mellan försöken hur mycket elektrisk laddning som är inblandad. Nästan alla felkällor tar ut sig själva i jämförelsen, och det som blir kvar i skillnaden kan tillskrivas laddningen. Det är ett vanligt sätt att pressa fram precision där en enskild mätning skulle drunkna i osäkerheter.' }
    ]
  },
  {
    id: 'higgsbosonen',
    term: 'Higgsbosonen',
    former: ['higgsbosonen', 'higgsboson', 'higgsbosoner', 'higgspartikeln', 'higgspartikel', 'higgsfältet', 'higgsfält', 'higgsmekanismen', 'higgsmekanism'],
    kort: 'Partikeln som avslöjade higgsfältet — det osynliga fält som fyller hela rymden och ger elementarpartiklarna deras massa. Den hittades vid CERN 2012, nästan femtio år efter att den förutsagts.',
    relaterade: ['standardmodellen', 'partikelaccelerator'],
    body: [
      { type: 'p', html: 'På 1960-talet hade fysikerna ett problem. Teorin för den svaga kraften fungerade vackert så länge alla partiklar var masslösa — men verkligheten är inte masslös. År 1964 föreslog flera forskargrupper, bland dem Peter Higgs samt François Englert och Robert Brout, en utväg: ett osynligt fält som fyller hela rymden. Partiklar som växelverkar starkt med fältet bromsas upp och beter sig som om de vore tunga, medan partiklar som knappt känner av fältet — som fotonen — förblir masslösa och far fram med ljusets hastighet. Bilden man brukar använda är en sirapsliknande sörja: vissa partiklar kilar rakt igenom, andra kämpar sig fram.' },
      { type: 'p', html: 'Ett fält som verkligen finns måste också gå att skaka igång, och krusningen på higgsfältet är higgsbosonen. Att skaka fram en enda kräver enorm energi samlad på en punkt, och det var en av huvuduppgifterna för partikelacceleratorn LHC vid CERN. I juli 2012 kunde två oberoende experiment meddela att de sett en ny partikel med massan omkring 125&nbsp;GeV — higgsbosonen. Året därpå gick Nobelpriset i fysik till Higgs och Englert. Partikeln lever bara ungefär 10<sup>−22</sup>&nbsp;sekunder och ses aldrig direkt, utan spåras genom mönstret i de lättare partiklar den sönderfaller till.' },
      { type: 'p', html: 'En vanlig missuppfattning är att higgsfältet ger massa åt allt. Det ger massa åt elementarpartiklarna: kvarkar, elektroner samt W- och Z-partiklarna. Men nästan all massa i din kropp sitter i protoner och neutroner, och omkring 99&nbsp;% av deras massa kommer från energin i den starka kraft som binder kvarkarna samman — inte från higgsfältet. Utan higgsfältet skulle du ändå inte finnas: atomer kräver elektroner med massa.' }
    ]
  },
  {
    id: 'antimateria',
    term: 'Antimateria',
    former: ['antimateria', 'antimaterian', 'antipartikel', 'antipartikeln', 'antipartiklar', 'antipartiklarna', 'antiproton', 'antiprotoner', 'antiväte', 'antivätet', 'antiatom', 'antiatomer'],
    kort: 'Materiens spegelbild: till varje partikel finns en antipartikel med samma massa men motsatt laddning. Möts de förintas båda och blir ren energi.',
    relaterade: ['standardmodellen', 'partikelaccelerator', 'positron', 'annihilation'],
    body: [
      { type: 'p', html: 'När Paul Dirac 1928 skrev ner en ekvation som förenade kvantmekaniken med relativitetsteorin fick han på köpet med en uppsättning lösningar som verkade beskriva elektroner med positiv laddning. I stället för att stryka dem tog han dem på allvar — och 1932 hittade Carl Anderson just en sådan partikel i den kosmiska strålningen. Den kallas positron och är elektronens antipartikel: exakt samma massa, exakt lika stor laddning, men med motsatt tecken. Samma sak gäller alla andra partiklar. Det finns antiprotoner, antineutroner och till och med hela antiväteatomer, som tillverkas några i taget vid CERN.' },
      { type: 'p', html: 'Det dramatiska händer när materia möter antimateria. Partikelparet förintas, och hela massan omvandlas till energi enligt <em>E</em> = <em>m</em> · <em>c</em><sup>2</sup>, oftast som två gammafotoner som far åt var sitt håll. Det är den effektivaste energiomvandling naturen känner till — men helt oanvändbar som energikälla, eftersom det kostar långt mer energi att tillverka antimaterian än man någonsin får ut av den. All antimateria som mänskligheten hittills framställt väger tillsammans mindre än ett miljondels gram.' },
      { type: 'p', html: 'Ändå är antimateria vardag på sjukhus. PET-kameran, positronemissionstomografen, bygger på den: patienten får ett spårämne som sönderfaller och sänder ut positroner, varje positron förintas nästan omedelbart mot en elektron i vävnaden, och de två gammafotonerna som skickas ut åt precis motsatta håll fångas upp av en ring av detektorer som räknar ut var förintelsen skedde.' },
      { type: 'p', html: 'Den stora olösta frågan är varför det finns någon materia alls. I det tidiga universum borde materia och antimateria ha bildats i lika delar och sedan förintat varandra fullständigt, så att bara strålning återstod. Ändå är allt omkring oss byggt av materia. Någonstans måste naturen ha behandlat de två sidorna en aning olika, och den lilla obalansen letar fysiker efter i minutiösa jämförelser mellan partiklar och deras antipartiklar.' }
    ]
  },
  {
    id: 'partikelaccelerator',
    term: 'Partikelaccelerator',
    former: ['partikelaccelerator', 'partikelacceleratorn', 'partikelacceleratorer', 'partikelacceleratorerna', 'lagringsring', 'lagringsringen', 'lagringsringar', 'lagringsringarna', 'acceleratorn', 'acceleratorer', 'acceleratorerna', 'synkrotron', 'synkrotronen', 'synkrotroner', 'synkrotronljus', 'synkrotronljuset', 'cyklotron', 'cyklotronen', 'kollisionsenergi', 'kollisionsenergin', 'protonsynkrotron', 'protonsynkrotronen', 'synkrocyklotron', 'synkrocyklotronen'],
    kort: 'En maskin som driver upp laddade partiklar till nära ljushastigheten med elektriska fält och styr dem med magneter. Används för att utforska materiens minsta byggstenar — men allra mest inom sjukvård och materialforskning.',
    relaterade: ['standardmodellen', 'higgsbosonen', 'antimateria', 'elektronvolt'],
    body: [
      { type: 'p', html: 'Principen är enkel och gammal: en laddad partikel i ett elektriskt fält känner en kraft och accelereras. Bildröret i en gammaldags tv var faktiskt en liten accelerator — elektroner som fick fart av en spänning och slog i skärmen. Skillnaden i en forskningsanläggning är att partiklarna får passera samma accelererande fält om och om igen. I en ringaccelerator böjer kraftfulla elektromagneter partikelknippet runt ett cirkelformat vakuumrör, medan snabbt växlande elektriska fält ger en knuff varje varv. Efter miljontals varv rör sig partiklarna med bara några miljondels procent lägre fart än ljuset.' },
      { type: 'p', html: 'Energin anges i elektronvolt (eV) — den energi en elektron får av en volts spänning. Världens största maskin, LHC vid CERN, ligger i en tunnel med 27&nbsp;km omkrets och krockar protoner med en sammanlagd energi på drygt 13&nbsp;TeV, alltså över 13&nbsp;·&nbsp;10<sup>12</sup>&nbsp;eV. Hög energi behövs av två skäl. Dels beter sig snabba partiklar som vågor med kort våglängd, och bara korta vågor kan avbilda små detaljer — acceleratorn är i den meningen ett mikroskop. Dels kan energin enligt <em>E</em> = <em>m</em> · <em>c</em><sup>2</sup> omvandlas till nya, tyngre partiklar som annars bara fanns i universums första ögonblick.' },
      { type: 'image', src: 'begrepp/bilder/partikelaccelerator.jpg', alt: 'En lång, böjd tunnel med betonggolv. Längs ena sidan löper ett tjockt blått rör som försvinner i fjärran, och i taket hänger kabelstegar och lysrör.', caption: 'Tunneln till LHC vid CERN, omkring 100 meter under marken vid gränsen mellan Schweiz och Frankrike. Det blå röret består av supraledande magneter, kylda till −271&nbsp;°C, som håller protonerna kvar på den krökta banan. Inuti går de två strålrören där protonerna färdas åt var sitt håll.', credit: 'Foto: Julian Herzog (CC BY-SA 3.0), via Wikimedia Commons' },
      { type: 'p', html: 'Partikelfysik är ändå en liten minoritet av verksamheten. Av världens tiotusentals acceleratorer används de allra flesta till helt andra saker: strålbehandling av cancer, tillverkning av kortlivade spårämnen till medicinska undersökningar, härdning av plaster och sterilisering av utrustning. En särskilt viktig gren är synkrotronljuskällor, där elektroner som tvingas runt en ring sänder ut extremt intensivt röntgenljus. Det ljuset används för att kartlägga proteiners form, se vad som händer inuti ett batteri under drift och till och med läsa texten i förkolnade antika bokrullar utan att rulla upp dem.' }
    ]
  },
  {
    id: 'elektronvolt',
    term: 'Elektronvolt',
    former: ['elektronvolt', 'elektronvolten', 'mikroelektronvolt', 'millielektronvolt', 'elektronvolter', 'elektronvolterna',
             'kiloelektronvolt', 'kiloelektronvolten', 'kiloelektronvolter',
             'megaelektronvolt', 'megaelektronvolten', 'megaelektronvolter',
             'megaelektronvolterna', 'gigaelektronvolt', 'gigaelektronvolten',
             'gigaelektronvolter', 'gigaelektronvolterna', 'teraelektronvolt',
             'teraelektronvolten', 'teraelektronvolter'],
    kort: 'Energienheten som används när man räknar på enskilda partiklar: den energi en elektron får när den passerar spänningen en volt. Den är försvinnande liten i vardagsmått — en enda joule motsvarar drygt sex triljoner elektronvolt.',
    relaterade: ['partikelaccelerator', 'foton', 'exciterat-tillstand'],
    body: [
      { type: 'p', html: 'Joule är en utmärkt enhet för sådant vi kan ta på, men hopplös i partiklarnas värld. En enda elektron bär så lite energi att talen fylls av nollor: 0,000000000000000000160&nbsp;J för det allra vanligaste fallet. Fysiker gör därför som alla andra som arbetar med små saker — byter måttstock. En elektronvolt (eV) är den energi en elektron får när den accelereras genom spänningen en volt.' },
      { type: 'p', html: 'Definitionen är alltså inte en abstrakt omräkning utan en beskrivning av något man faktiskt gör i labbet. Kopplar du en elektron mellan polerna på ett vanligt 1,5&nbsp;V-batteri och låter den falla genom spänningen har den fått 1,5&nbsp;eV. Släpper du den genom 396&nbsp;miljoner volt har den fått 396&nbsp;megaelektronvolt. Just därför är enheten så bekväm: det man ställer in på spänningsaggregatet är också det tal man skriver ner som energi. Omräknat blir 1&nbsp;eV ungefär 1,602&nbsp;·&nbsp;10<sup>−19</sup>&nbsp;J. Att lyfta ett äpple en meter kostar runt en joule — drygt sex triljoner elektronvolt.' },
      { type: 'p', html: 'Med prefixen kilo (k), mega (M), giga (G) och tera (T) täcker enheten hela naturens skala med små, läsbara tal. En foton i synligt ljus bär omkring 2–3&nbsp;eV, ungefär lika mycket som binder ihop en molekyl — det är därför just synligt ljus kan driva kemi som fotosyntes och syn. Röntgenfotoner ligger på tiotusentals eV, alltså några tiotals keV, och river därför loss elektroner ur atomer. Ur en sönderfallande atomkärna kommer några MeV, vilket är miljontals gånger mer än ur en kemisk reaktion — hela skillnaden mellan kärnkraft och eldning i ett enda tal. Och i de största acceleratorerna krockar protoner med flera TeV.' },
      { type: 'p', html: 'Enheten används också för massa, vilket kan verka underligt tills man tar Einsteins samband <em>E</em> = <em>m</em> · <em>c</em><sup>2</sup> på allvar: massa är en form av energi, så en massa kan anges genom den energi den motsvarar. En elektron har massan 511&nbsp;keV/<em>c</em><sup>2</sup> och en proton 938&nbsp;MeV/<em>c</em><sup>2</sup>. Skrivsättet gör det direkt avläsbart hur mycket rörelseenergi som krävs för att skapa en viss partikel ur ingenting — vilket är precis den räkning en partikelfysiker gör hela dagarna.' }
    ]
  },
  {
    id: 'radioaktivt-sonderfall',
    term: 'Radioaktivt sönderfall',
    former: ['radioaktivt sönderfall', 'radioaktivitet', 'radioaktiviteten', 'radioaktiv', 'radioaktivt', 'radioaktiva', 'sönderfall', 'sönderfallet', 'sönderfaller', 'sönderfalla'],
    kort: 'Instabila atomkärnor omvandlas spontant och gör sig av med energi genom att sända ut strålning. När det sker för en enskild kärna går inte att förutsäga — men för en stor mängd kärnor följer det en exakt lag.',
    relaterade: ['isotop', 'gammastralning', 'neutrino', 'halveringstid', 'alfastralning', 'betasonderfall'],
    body: [
      { type: 'p', html: 'En atomkärna hålls ihop av den starka kärnkraften, som drar, medan protonernas positiva laddningar stöter bort varandra. Blir blandningen av protoner och neutroner ogynnsam blir kärnan instabil och ombildar sig förr eller senare spontant till något som ligger stabilare till. Det sker på tre huvudsätt. Vid alfasönderfall spottar kärnan ut ett fast paket av två protoner och två neutroner, alltså en heliumkärna. Vid betasönderfall omvandlas en neutron till en proton eller tvärtom, och en elektron eller positron kastas ut tillsammans med en neutrino. Vid gammasönderfall behåller kärnan sina partiklar men gör sig av med överskottsenergi som en energirik foton.' },
      { type: 'p', html: 'Det märkliga är slumpen. Kärnor åldras inte, och ingen enskild kärna går att förutsäga: en atom som legat orörd i en miljard år har exakt samma chans att sönderfalla under nästa sekund som en nybildad. Ändå blir en stor samling kärnor fullständigt förutsägbar. Efter en halveringstid återstår ungefär hälften, efter två halveringstider en fjärdedel, efter tre en åttondel. Halveringstiderna spänner över ofattbara skalor: vissa konstgjorda kärnor lever bråkdelar av en miljondels sekund, medan uran-238 har halveringstiden 4,5&nbsp;miljarder år — ungefär jordens ålder, vilket är just därför det fortfarande finns uran i berggrunden.' },
      { type: 'p', html: 'Regelbundenheten gör sönderfall till en klocka. Kol-14 bildas hela tiden i atmosfären och tas upp av allt levande. När organismen dör slutar påfyllningen och halten sjunker med halveringstiden 5&nbsp;730&nbsp;år, vilket låter arkeologer datera fynd upp till omkring 50&nbsp;000&nbsp;år bakåt. Inom sjukvården används i stället avsiktligt kortlivade ämnen som spårämnen: de ges i mycket små mängder, följs utifrån med detektorer och har hunnit klinga av inom några timmar.' }
    ]
  },
  {
    id: 'isotop',
    term: 'Isotop',
    former: ['isotop', 'isotopen', 'kolisotop', 'kolisotopen', 'isotoper', 'isotoperna', 'isotopisk', 'isotopiska', 'isotopförhållande', 'isotopförhållandet', 'isotopförhållanden', 'nuklid', 'nuklider', 'väteisotop', 'väteisotopen', 'väteisotoper', 'väteisotoperna', 'moderisotop', 'moderisotopen', 'radiumisotop', 'radiumisotoper', 'radiumisotoperna', 'titanisotop', 'titanisotopen', 'titanisotoper'],
    kort: 'Atomer av samma grundämne men med olika många neutroner i kärnan. De uppför sig nästan likadant kemiskt, men skiljer sig i massa och i hur stabila de är.',
    relaterade: ['radioaktivt-sonderfall', 'spektroskopi', 'deuterium', 'tritium'],
    body: [
      { type: 'p', html: 'Vilket grundämne en atom tillhör bestäms helt av antalet protoner i kärnan: sex protoner betyder kol, åtta betyder syre, 92 betyder uran. Antalet neutroner är däremot inte låst. Kolatomer finns med sex, sju eller åtta neutroner och kallas då kol-12, kol-13 och kol-14 efter nukleontalet, det sammanlagda antalet protoner och neutroner. Sådana varianter av samma grundämne kallas isotoper. Eftersom kemin styrs av elektronerna, och elektronantalet följer protonerna, beter sig isotoperna nästan identiskt kemiskt — de ingår i samma föreningar och deltar i samma reaktioner.' },
      { type: 'p', html: 'Två saker skiljer dem åt. Den ena är massan, vilket märks tydligast bland de lättaste ämnena: vanligt väte har en ensam proton i kärnan, deuterium har en proton och en neutron och är alltså ungefär dubbelt så tungt, och tritium med två neutroner nästan tre gånger så tungt. Tungt vatten, där väteatomerna är deuterium, är faktiskt mätbart tyngre än vanligt vatten. Den andra skillnaden är stabiliteten. Av de omkring 3&nbsp;000 kända isotoperna är bara ungefär 250 stabila; resten är radioaktiva och sönderfaller förr eller senare. Kol-12 ligger kvar för alltid, medan kol-14 har halveringstiden 5&nbsp;730&nbsp;år.' },
      { type: 'p', html: 'Just för att isotoper är kemiskt lika men fysiskt olika blir de utmärkta spår att följa. Vatten med den tyngre syreisotopen syre-18 avdunstar något trögare än vatten med syre-16, så förhållandet mellan de två i iskärnor och havssediment berättar hur varmt det var för tiotusentals år sedan. Kol- och kväveisotoper i benrester avslöjar vad en människa åt för tusentals år sedan, och i sjukvården används kortlivade isotoper för att följa hur ett organ arbetar i realtid.' }
    ]
  },
{
    id: 'halvledare',
    term: 'Halvledare',
    former: ['halvledare', 'halvledaren', 'halvledarna', 'halvledarmaterial', 'halvledarmaterialet', 'halvledarkomponent', 'halvledarkomponenter', 'halvledarindustrin'],
    kort: 'Ett material som leder ström sämre än en metall men bättre än en isolator — och där ledningsförmågan dessutom går att styra. Det är styrbarheten som gör all modern elektronik möjlig.',
    relaterade: ['gitter', 'nanoskala', 'supraledare', 'bandgap', 'dopning', 'pn-overgang'],
    body: [
      { type: 'p', html: 'Sorterar man material efter hur bra de leder ström hamnar metallerna i ena änden och isolatorerna i den andra: koppar släpper igenom ström nästan hur lätt som helst, glas och gummi inte alls. Mittemellan ligger halvledarna, med kisel som den stora arbetshästen. Det intressanta är inte att de leder ”lagom”, utan att ledningsförmågan går att <em>styra</em>: samma bit kisel kan gå från att knappt leda alls till att leda bra, beroende på temperatur, ljus eller en pålagd spänning.' },
      { type: 'p', html: 'Förklaringen ligger i bandgapet. Elektronerna i ett fast ämne kan bara ha vissa energier, och mellan de energier där de sitter fastlåsta i sina bindningar och de där de kan vandra fritt finns ett tomrum: bandgapet. I en isolator är gapet så brett att nästan ingen elektron orkar över, i en metall finns inget gap alls, och i en halvledare räcker en knuff av värme eller ljus. Dessutom går det att smutsa ner kislet med avsikt, så kallad dopning: en främmande atom på en miljon kiselatomer räcker. Har den en elektron för mycket blir det n-typ, med rörliga elektroner i överskott; en för lite ger p-typ, där tomma platser beter sig som positiva laddningar.' },
      { type: 'p', html: 'Skarven mellan n-dopat och p-dopat material, pn-övergången, är den verkliga uppfinningen. Den släpper fram ström åt bara ett håll — det är en diod. Tre skikt på varandra blir en transistor: en strömbrytare utan rörliga delar som kan slås av och på miljarder gånger per sekund. Lyser övergången när ström passerar är det en lysdiod; faller ljus in i stället är det en solcell. Ett modernt processorchip rymmer tiotals miljarder transistorer på en yta mindre än en tumnagel.' }
    ]
  },
  {
    id: 'nanoskala',
    term: 'Nanoskala',
    former: ['nanoskala', 'nanoskalan', 'nanometer', 'nanometern', 'nanoteknik', 'nanotekniken', 'nanostruktur', 'nanostrukturer', 'nanopartikel', 'nanopartiklar', 'nanopartiklarna'],
    kort: 'Storleksordningen några miljarddels meter, där enstaka atomer och molekyler är byggstenarna. Väl kända material får ofta helt nya egenskaper när de krymps ner hit.',
    relaterade: ['halvledare', 'metamaterial', 'fotonisk-kristall', 'angstrom'],
    body: [
      { type: 'p', html: 'En nanometer är en miljarddels meter: 1&nbsp;nm = 10<sup>−9</sup>&nbsp;m. Tumregeln är att ungefär tio atomer på rad blir en nanometer. Ett människohårstrå är omkring 80&nbsp;000&nbsp;nm tjockt, och en nanometer förhåller sig till en meter ungefär som en centimeterstor kula till hela jordklotet. DNA-spiralen är ett par nanometer bred och ett virus några tiotals till ett par hundra. Med nanoskalan menas vanligen storlekar från ungefär 1 till 100&nbsp;nm.' },
      { type: 'p', html: 'Att material beter sig annorlunda här beror på två saker. Dels blir ytan viktig: i en guldtacka sitter så gott som alla atomer skyddade inne i materialet, medan en partikel på några nanometer har en stor del av sina atomer i ytan, med lösa bindningar som gärna reagerar. Dels tar kvanteffekterna över — en elektron instängd i ett så litet utrymme kan bara ha vissa bestämda energier, och vilka beror på utrymmets storlek. Därför är guld gult och trögreaktivt i vanlig storlek men rubinrött och en effektiv katalysator som nanopartiklar. Samma princip ger kvantprickar: halvledarkorn som lyser i en färg som bestäms av kornets storlek, större korn rött och mindre blått.' },
      { type: 'p', html: 'Ett vanligt ljusmikroskop hjälper inte — synligt ljus har en våglängd på runt 500&nbsp;nm och är alltså grövre än det man vill titta på. I stället används elektronmikroskop och sveptunnelmikroskop, där en nål känner sig fram över ytan och till och med kan putta enskilda atomer på plats. Nanotekniken sitter redan i solkrämer, smutsavvisande ytor, katalysatorer och i datorchipp, där de minsta detaljerna mäts i tiotals nanometer.' }
    ]
  },
  {
    id: 'relativitetsteori',
    term: 'Relativitetsteori',
    former: ['relativitetsteori', 'relativitetsteorin', 'speciella relativitetsteorin', 'allmänna relativitetsteorin', 'relativistisk', 'relativistiskt', 'relativistiska'],
    kort: 'Einsteins två teorier om rum, tid och gravitation: den speciella (1905) om vad som händer nära ljusets hastighet, och den allmänna (1915) som beskriver gravitation som en krökning av rumtiden.',
    relaterade: ['svart-hal', 'kosmologiska-konstanten', 'kvantmekanik', 'tidsdilatation', 'langdkontraktion', 'rumtid'],
    body: [
      { type: 'p', html: 'Den speciella relativitetsteorin, som Einstein lade fram 1905, vilar på ett enda envist mätresultat: ljus i vakuum rör sig med samma fart, ungefär 300&nbsp;000&nbsp;km/s, oavsett hur den som mäter rör sig. Kastar du en boll framåt från ett tåg läggs bollens och tågets fart ihop — men riktar du en ficklampa framåt blir ljusets fart exakt densamma. För att det ska gå ihop måste något annat ge vika, och det som ger vika är tiden och längden. En klocka i hög fart går långsammare sett utifrån (tidsdilatation) och ett föremål blir kortare i sin färdriktning (längdkontraktion). Det är inga synvillor: myoner som bildas högt uppe i atmosfären hinner ner till marken trots att de borde ha sönderfallit långt innan. Ur samma teori följer att massa är en form av energi, <em>E</em> = <em>m</em> · <em>c</em><sup>2</sup>.' },
      { type: 'p', html: 'Tio år senare kom fortsättningen. I den allmänna relativitetsteorin från 1915 är gravitation inte en kraft som drar i saker på avstånd, utan ren geometri: massa och energi kröker rumtiden — rummets tre riktningar och tiden sammanvävda till en helhet — och föremål följer den rakaste möjliga vägen genom krökningen. Bilden av en tung kula som gröper ur en studsmatta fångar en del av saken, men bara en del, för det är inte bara rummet som kröks: klockor går långsammare djupt nere i ett gravitationsfält.' },
      { type: 'p', html: 'Båda teorierna har provats hårt och hållit. Vid solförmörkelsen 1919 mättes hur stjärnljus böjs av när det passerar solen. GPS-satelliternas klockor går omkring 38 miljondels sekunder fel per dygn jämfört med klockor på marken, och utan relativistisk korrigering skulle positionerna glida flera kilometer om dagen. 2015 fångades gravitationsvågor från två kolliderande svarta hål — krusningar i själva rumtiden, förutsagda hundra år tidigare.' }
    ]
  },
  {
    id: 'topologiskt-skydd',
    term: 'Topologiskt skydd',
    former: ['topologiskt skydd', 'topologiskt skyddad', 'topologiskt skyddat', 'topologiskt skyddade', 'topologisk', 'topologiskt', 'topologiska', 'topologi', 'topologin', 'topologisk isolator', 'topologiska isolatorer', 'kanttillstånd'],
    kort: 'När en egenskap bestäms av en helhetsform i stället för av detaljerna blir den nästan omöjlig att förstöra — som knuten på ett rep, som sitter kvar hur mycket man än drar och vrider.',
    relaterade: ['skyrmion', 'supraledare', 'kvantdator'],
    body: [
      { type: 'p', html: 'Slå en knut på ett rep och knyt sedan ihop ändarna till en ögla. Nu kan du dra, vrida och skaka hur mycket du vill: knuten glider omkring och byter form, men den försvinner aldrig. Enda sättet att bli av med den är att klippa av repet. Antalet knutar är ett exempel på en topologisk egenskap — något som bara beror på hur saker hänger ihop, inte på exakta mått eller mjuka formförändringar. Topologiskt sett är en kaffekopp och en ringformad kaka samma sak: båda har precis ett hål.' },
      { type: 'p', html: 'Samma logik dyker upp i material. Vissa kvanttillstånd bär på ett tal som av matematiska skäl bara kan vara ett helt tal — 0, 1, 2 och så vidare — och ett helt tal kan inte ändras lite grann. Orenheter, ojämna kanter, en stöt eller värmerörelse kan skaka om tillståndet men inte ändra dess tal, för det skulle kräva ett helt hopp och därmed mycket energi. Tillståndet är topologiskt skyddat, och därför ovanligt tåligt.' },
      { type: 'p', html: 'Ett tydligt exempel är den topologiska isolatorn: den leder inte alls ström i sitt inre, men längs kanten finns tillstånd som leder utmärkt och som tar sig förbi hinder utan att strömmen studsar tillbaka. Ett annat är skyrmioner, små virvlar i ett magnetiskt mönster som går att flytta men inte att jämna ut, och som därför testas som robusta minnesceller. Störst hopp knyts kanske till kvantdatorer, vars stora problem är just hur ömtåliga kvanttillstånden är. Nobelpriset i fysik 2016 gick till David Thouless, Duncan Haldane och Michael Kosterlitz för den matematiska beskrivningen av sådana tillstånd.' }
    ]
  },
  {
    id: 'termoelektrisk-effekt',
    term: 'Termoelektrisk effekt',
    former: ['termoelektrisk effekt', 'termoelektriska effekten', 'termoelektrisk', 'termoelektriskt', 'termoelektriska', 'termoelektricitet', 'termoelektriciteten', 'seebeckeffekten', 'seebeck-effekten', 'peltiereffekten', 'peltier-effekten', 'peltierelement', 'termoelement', 'termoelementet'],
    kort: 'En temperaturskillnad över ett material ger upphov till en elektrisk spänning — och omvänt kan en ström pumpa värme, så att ena sidan blir kall och den andra varm.',
    relaterade: ['halvledare', 'nanoskala', 'isotop'],
    body: [
      { type: 'p', html: 'Värm ena änden av en metallstav och håll den andra kall. Laddningsbärarna i den varma änden rör sig häftigare än de i den kalla och sprider sig därför nedåt i temperatur, tills det samlats ett litet överskott av laddning i den kalla änden. Då finns en spänning mellan ändarna, helt utan batteri. Det kallas seebeckeffekten efter Thomas Seebeck, som upptäckte den 1821. Spänningen är liten — några tiotals miljondels volt per grads temperaturskillnad — så i praktiken kopplas två olika material ihop till en slinga.' },
      { type: 'p', html: 'Effekten går också att köra baklänges. Driver man i stället en ström genom skarven mellan två sådana material bär laddningsbärarna med sig värme från den ena sidan till den andra: ena sidan kyls ner, den andra blir varm. Det är peltiereffekten, upptäckt 1834, och ett peltierelement är alltså en värmepump utan rörliga delar, köldmedium eller ljud — bra i små kylskåp och för att kyla bildsensorer.' },
      { type: 'p', html: 'Vanligast är termoelementet: två hopsvetsade trådar av olika metall som mäter temperatur från djupt minusgradigt till långt över tusen grader, och som sitter i ugnar, motorer och processindustri överallt. Mest spektakulärt används effekten i rymden. En radioisotopgenerator innehåller en klump plutonium-238 som håller sig varm av sitt eget radioaktiva sönderfall, och termoelektriska element gör temperaturskillnaden mot rymdkylan till elektricitet — utan solpaneler och utan en enda rörlig del. Voyagersonderna har drivits så sedan 1977. Haken är verkningsgraden, bara några få procent: ett bra termoelektriskt material ska leda ström bra men värme dåligt, och i de flesta material följs de två egenskaperna åt. Att bryta det sambandet, till exempel med nanostrukturer som bromsar värmen men släpper fram laddningarna, är fältets stora utmaning.' }
    ]
  },
  {
    id: 'iribarrental',
    term: 'Iribarrentalet',
    former: ['iribarrental', 'iribarrentalet', 'iribarrentalen', 'iribarrenparameter', 'iribarrenparametern'],
    kort: 'Ett enda tal som förutsäger hur en våg kommer att bryta mot en strand, byggt av bottnens lutning och vågens branthet.',
    relaterade: ['dyning', 'turbulens'],
    body: [
      { type: 'p', html: 'Står man en stund vid vattnet märker man att alla vågor inte bryter likadant. På en lång, flack sandstrand smulas kammen sönder i vitt skum som rinner ner längs framsidan, och det tar många meter innan vågen är slut. Vid en brant strand eller ett rev händer i stället allting på en gång: vågen reser sig, kastar ut hela kammen framför sig och slår ner med en smäll. Ute på riktigt branta stränder kan vågen till och med hinna rusa upp på land utan att bryta alls.' },
      { type: 'p', html: 'Vilken av sorterna det blir hänger på två saker: hur brant bottnen lutar, och hur brant vågen själv är, alltså hur hög den är i förhållande till hur lång den är. Den spanske ingenjören Ramón Iribarren satte 1949 ihop de två till ett enda tal, bottnens lutning delad med roten ur vågens branthet. Namnet fick talet först på 1970-talet, av nederländaren Jurjen Battjes. Ett litet tal betyder flack botten och lång, hög våg, och då rinner kammen sönder. Ett större tal betyder brant botten eller flack dyning, och då välver sig vågen och bildar en tunnel. Ett riktigt stort tal ger en våg som knappt bryter.'},
      { type: 'p', html: 'Talet är trubbigt, för i verkligheten finns hela skalan däremellan, men det är svårslaget för att vara så enkelt. Kustingenjörer använder det för att räkna ut hur högt vattnet spolar upp på en strand, hur mycket av vågens energi som kastas tillbaka ut till havs och hur en vågbrytare bör byggas för att inte ätas upp av vintern. Samma tal ligger bakom varför en och samma dyning kan ge ofarliga vågor på en strand och livsfarliga vågor några hundra meter längre bort.' }
    ]
  },
  {
    id: 'dyning',
    term: 'Dyning',
    former: ['dyning', 'dyningen', 'dyningar', 'dyningarna'],
    kort: 'Långa, jämna vågor som rullar fram långt efter att vinden som skapade dem har mojnat, ofta tusentals kilometer från stormen.',
    relaterade: ['iribarrental'],
    body: [
      { type: 'p', html: 'När det blåser hårt över öppet hav blir sjön först rörig: korta, branta vågor med skum, kors och tvärs, av alla möjliga längder samtidigt. Det kallas vindsjö. Men vågor på vatten har en egenhet som gör att röran sorterar sig själv. Långa vågor går fortare än korta, ungefär som att ljus av olika färger går olika fort genom glas. Ju längre bort från stormen vågorna kommer, desto mer drar de långa i väg från de korta.' },
      { type: 'p', html: 'Efter något dygn och några hundra mil har den ursprungliga röran sållats till något helt annat: långa, låga, nästan likadana vågkammar med jämna mellanrum, som rullar fram i samma riktning utan att luta brant. Det är dyning. En dyning från en storm söder om Antarktis kan nå Kalifornien efter en vecka och mer än tusen mil, och kommer då in mot kusten som en jämn puls med kanske en halv minut mellan varje kam.' },
      { type: 'p', html: 'Att dyningen förlorar så lite på vägen beror på att vattnet knappt gnider mot något. På djupt vatten rör sig vattenpartiklarna i nästan slutna cirklar och kommer tillbaka dit de var, så det går bara åt en försumbar mängd energi per våglängd. Först när vattnet blir grunt känner dyningen av botten, bromsas, växer på höjden och bryter. Just därför är det en långväga dyning och inte lokal vindsjö som surfare väntar på: den är jämn, förutsägbar och slår in med hela stormens energi kvar.' }
    ]
  },
  {
    id: 'teslaventil',
    term: 'Teslaventil',
    former: ['teslaventil', 'teslaventilen', 'teslaventiler', 'teslaventilerna', 'teslas ventil'],
    kort: 'En ventil utan rörliga delar som Nikola Tesla patenterade 1920. Kanalens slingor gör att en vätska strömmar lättare åt ena hållet än åt det andra, men bara när strömningen är tillräckligt snabb.',
    relaterade: ['turbulens', 'reynolds-tal', 'diod'],
    body: [
      { type: 'p', html: 'En vanlig backventil i en pump har en klaff eller en kula som trycks mot en öppning när vätskan försöker rinna åt fel håll. Teslaventilen klarar sig utan sådana delar. Den är bara en kanal med en rad slingor som grenar av från huvudkanalen och ansluter till den igen snett bakåt, ungefär som avfarter som leder tillbaka mot körriktningen.' },
      { type: 'p', html: 'Rinner vätskan framåt går den i stort sett rakt igenom huvudkanalen. Rinner den bakåt leds en del av den in i slingorna, vänds och möter huvudströmmen snett framifrån. Strömmarna krockar och bromsar varandra, och motståndet blir större. Det fungerar dock bara när vätskan flyter tillräckligt fort. Vid mycket långsam och seg strömning blir motståndet lika stort åt båda hållen, hur kanalen än ser ut. Försök med vatten har visat att spärrverkan växer kraftigt först när strömningen blir tillräckligt snabb, och forskarna kopplar det till att strömningen i backriktningen börjar bli turbulent.' },
      { type: 'p', html: 'Eftersom ventilen saknar rörliga delar finns det inget som kan slitas ut eller fastna, och den går att göra mycket liten. Den har prövats i små pumpar för vätskor och, i extremt rena material, även för elektroner som strömmar tillsammans som en vätska. Där fungerar den som en diod, en komponent som leder ström lättare åt ena hållet.' }
    ]
  },
  {
    id: 'reynolds-tal',
    term: 'Reynolds tal',
    former: ['reynolds tal', 'reynoldstal', 'reynoldstalet'],
    kort: 'Ett tal utan enhet som avgör om en strömning blir lugn och jämn eller virvlig och turbulent. Det jämför vätskans tröghet med den inre friktionen som jämnar ut rörelsen.',
    relaterade: ['turbulens', 'viskositet', 'teslaventil'],
    body: [
      { type: 'p', html: 'Öppna en vattenkran lite grann, så kommer en blank och slät stråle. Vrid på mer, så blir strålen grumlig och oregelbunden. Skillnaden är att strömningen har gått från laminär, där vattnet glider fram i jämna skikt, till turbulent, där det bildas virvlar. Reynolds tal är det mått som säger när det händer. Det har fått sitt namn efter den irländsk-brittiske ingenjören Osborne Reynolds, som på 1880-talet släppte ut färg i vatten som strömmade genom glasrör.' },
      { type: 'p', html: 'Talet räknas ut som strömningens fart gånger en typisk längd, till exempel rörets diameter, delat med vätskans kinematiska viskositet: Re&nbsp;=&nbsp;<em>v</em>&nbsp;·&nbsp;<em>d</em>&nbsp;/&nbsp;<em>ν</em>. Är talet litet dominerar den inre friktionen, och den dämpar ut varje liten störning. Är det stort dominerar vätskans tröghet: en störning hinner växa till en virvel innan friktionen hinner jämna ut den.' },
      { type: 'p', html: 'För vatten i ett rakt rör brukar strömningen bli turbulent när Reynolds tal når ett par tusen. En trädgårdsslang ligger långt över det, medan blodet i de minsta blodkärlen ligger långt under. Var gränsen går beror på formen: runt ett hinder eller i en kanal med skarpa svängar kan virvlar bildas vid betydligt lägre tal. Eftersom talet saknar enhet går det att använda för allt från flygplansvingar till elektroner som strömmar som en vätska i ett halvledarchip.' }
    ]
  },
  {
    id: 'hydrodynamisk-elektronstromning',
    term: 'Hydrodynamisk elektronströmning',
    former: ['hydrodynamisk elektronströmning', 'hydrodynamiska elektronströmningen', 'elektronhydrodynamik', 'elektronhydrodynamiken'],
    kort: 'När elektronerna i ett mycket rent material kolliderar oftare med varandra än med något annat strömmar de tillsammans, som en vätska med inre friktion, i stället för var och en för sig.',
    relaterade: ['viskositet', 'turbulens', 'reynolds-tal', 'halvledare'],
    body: [
      { type: 'p', html: 'I en vanlig ledning kan man tänka sig elektronerna som kulor i ett flipperspel. De knuffas framåt av spänningen och studsar hela tiden mot föroreningar och mot atomerna som vibrerar i kristallen. Varje studs bromsar elektronen, och det är det som ger ledningen dess resistans. Elektronerna kolliderar också med varandra, men det ändrar inte mycket, eftersom rörelsen då bara flyttas från en elektron till en annan.' },
      { type: 'p', html: 'I några få extremt rena material, som grafen och vissa skiktade halvledare, kan läget bli det omvända. Där är det långt mellan föroreningarna, och vid låg temperatur vibrerar atomerna knappt. Kolliderar elektronerna då mycket oftare med varandra än med något annat delar de rörelsen mellan sig och flyter fram som en vätska. Strömmen får en inre friktion, viskositet, och går fortare mitt i en smal kanal än längs kanterna, precis som vatten i ett rör.' },
      { type: 'p', html: 'Idén är från 1960-talet, men det dröjde flera decennier innan den kunde visas i experiment. I dag används elektronvätskor för att pröva strömningslärans begrepp i en helt ny miljö, till exempel virvlar och ventiler. Ett länge förutsagt men ännu inte säkert observerat fenomen är elektronturbulens, där elektronvätskan skulle börja virvla på samma sätt som vatten som strömmar fort.' }
    ]
  },
  {
    id: 'turbulens',
    term: 'Turbulens',
    former: ['turbulens', 'turbulensen', 'turbulent', 'turbulenta', 'turbulent flöde', 'laminär', 'laminärt', 'laminära', 'laminärt flöde', 'kvantturbulens', 'kvantturbulensen'],
    kort: 'Det virvlande, kaotiska tillstånd en gas eller vätska hamnar i när flödet blir tillräckligt snabbt. Rörelsen lyder kända lagar men går ändå inte att förutsäga i detalj.',
    relaterade: ['superfluid', 'plasma'],
    body: [
      { type: 'p', html: 'Titta på röken från ett nyss släckt ljus. Precis ovanför veken stiger den som en slät, nästan orörlig strimma — laminärt flöde, där gasen rör sig i parallella skikt som glider förbi varandra utan att blandas. Några centimeter längre upp bryts strimman plötsligt upp i virvlar som slingrar in i varandra i ett mönster som aldrig upprepar sig. Det är övergången till turbulens. Om ett flöde blir turbulent avgörs av farten, av områdets storlek och av mediets inre friktion, viskositeten: snabbt, stort och tunnflytande ger turbulens, medan långsamt, litet och trögflytande — tänk honung — håller sig laminärt.' },
      { type: 'p', html: 'Kännetecknet är virvlar i alla storlekar samtidigt. De stora bryts upp i mindre, som bryts upp i ännu mindre, i en kaskad nedåt tills virvlarna är så små att den inre friktionen gör om deras rörelse till värme. Blandningen blir därför mycket effektiv — en droppe mjölk sprider sig direkt i omrört kaffe — och motståndet ökar dramatiskt, eftersom en stor del av energin går åt till att röra om i mediet i stället för att driva något framåt. Just därför läggs så mycket möda på att hålla flödet laminärt kring flygplansvingar, båtskrov och tävlingscyklister.' },
      { type: 'p', html: 'Turbulens är ändå inte laglös: rörelsen lyder ekvationer som varit kända sedan 1800-talet. Problemet är att lösningarna är extremt känsliga för startvillkoren — en försumbar skillnad i början växer till ett helt annat virvelmönster en stund senare, och ingen dator kan hålla reda på varenda liten virvel i ett verkligt flöde. Därför har väderprognoser en bortre gräns, därför går luftgropar inte att förutsäga i detalj, och därför räknar ingenjörer med ungefärliga modeller. Att ens bevisa att ekvationerna alltid har snälla lösningar är ett av matematikens berömda millennieproblem, och turbulens brukar kallas det sista stora olösta problemet i den klassiska fysiken.' }
    ]
  },
  {
    id: 'rodforskjutning',
    term: 'Rödförskjutning',
    former: ['rödförskjutning', 'rödförskjutningen', 'rödförskjutningar',
             'rödförskjuten', 'rödförskjutet', 'rödförskjutna', 'rödförskjuts'],
    kort: 'Att ljuset från ett avlägset objekt sträcks ut mot längre våglängder, alltså mot rött. Det är astronomins viktigaste mått på hur långt bort och hur långt tillbaka i tiden något ligger.',
    relaterade: ['vaglangd', 'kvasar', 'mork-energi', 'ljusar'],
    body: [
      { type: 'p', html: 'Alla känner igen effekten från en ambulans som kör förbi: sirenen låter ljusare när den närmar sig och mörkare när den avlägsnar sig, eftersom ljudvågorna trycks ihop framför bilen och dras ut bakom den. Ljus beter sig likadant. Ett föremål som rör sig bort från oss får sitt ljus utsträckt till längre våglängder — mot den röda änden av spektrumet — och det kallas rödförskjutning. Rör det sig i stället mot oss trycks ljuset ihop och blir blåförskjutet.' },
      { type: 'p', html: 'Att det går att mäta beror på att varje grundämne sänder ut och absorberar ljus vid sina alldeles egna våglängder, som ett strimmigt fingeravtryck i spektrumet. Astronomer letar upp det mönstret i ljuset från en avlägsen galax och ser hur långt hela mönstret har glidit mot rött. Förskjutningen anges med bokstaven <em>z</em>: en galax med <em>z</em>&nbsp;=&nbsp;1 syns i ljus vars våglängd har fördubblats på vägen.' },
      { type: 'p', html: 'För avlägsna galaxer är förklaringen dock inte riktigt att de far iväg genom rymden. Det är rymden själv som växer medan ljuset är på väg, och ljusvågen sträcks ut med den. Edwin Hubble upptäckte 1929 att ju längre bort en galax ligger, desto mer rödförskjutet är dess ljus — det första beviset för att universum expanderar. Därför fungerar <em>z</em> i praktiken som både avståndsmått och tidsmaskin: de mest avlägsna galaxer teleskopen hittills nått ligger över <em>z</em>&nbsp;=&nbsp;14, och deras ljus lämnade dem när universum var några hundra miljoner år gammalt. Den kosmiska bakgrundsstrålningen är ännu extremare, omkring <em>z</em>&nbsp;=&nbsp;1100.' },
      { type: 'p', html: 'Det finns också en helt annan sorts rödförskjutning som inte har med rörelse att göra: ljus som klättrar bort från något mycket tungt förlorar energi och blir rödare på köpet. Den gravitationella rödförskjutningen är liten vid jordytan men fullt mätbar, och nära ett svart håls händelsehorisont blir den dramatisk.' }
    ]
  },
  {
    id: 'astronomisk-enhet',
    term: 'Astronomisk enhet',
    former: ['astronomisk enhet', 'astronomiska enheter', 'astronomiska enheten',
             'astronomiska enheterna'],
    kort: 'Avståndet mellan jorden och solen, knappt 150 miljoner km. Det är måttstocken astronomer använder inom solsystemet, där ljusår blir orimligt stora.',
    relaterade: ['ljusar', 'parsec', 'asteroid', 'komet'],
    body: [
      { type: 'p', html: 'Avstånd i rymden spänner över så många storleksordningar att ett enda mått inte räcker. Ljusår passar mellan stjärnorna, men inne i vårt eget solsystem blir de löjligt stora — hela avståndet ut till Neptunus är bara en halv tusendels ljusår. Därför använder astronomer i stället jordens eget avstånd till solen som måttstock och kallar det en astronomisk enhet, förkortad au. Sedan 2012 är den exakt definierad till 149&nbsp;597&nbsp;870&nbsp;700 meter, alltså knappt 150&nbsp;miljoner&nbsp;km.' },
      { type: 'p', html: 'Fördelen är att solsystemet plötsligt går att överblicka. Mars ligger 1,5&nbsp;au från solen, Jupiter 5,2&nbsp;au och Neptunus 30&nbsp;au. Kuiperbältet, där de flesta kometer håller till, sträcker sig från ungefär 30 till 50&nbsp;au. Rymdsonden Voyager&nbsp;1, som lämnade jorden 1977, har passerat 160&nbsp;au. Ett ljusår motsvarar drygt 63&nbsp;000&nbsp;au — först då börjar det bli tal om grannstjärnor.' },
      { type: 'p', html: 'Enheten säger också något om tid. Ljuset behöver ungefär 8&nbsp;minuter och 20&nbsp;sekunder för att färdas en astronomisk enhet, vilket är precis så gammal bilden av solen är när den når din näthinna. Att över huvud taget mäta upp avståndet var länge ett av astronomins svåraste problem; i dag görs det med radarekon mot planeter och med hur rymdsonders signaler fördröjs på vägen hem.' }
    ]
  },
  {
    id: 'fotosfar',
    term: 'Fotosfär',
    former: ['fotosfär', 'fotosfären', 'fotosfärer', 'fotosfären hos solen',
             'solens fotosfär'],
    kort: 'Det tunna skikt i en stjärna där gasen äntligen blir genomskinlig och ljuset kan lämna den. Det är stjärnans synliga ”yta” — men den består av gas, inte av något fast.',
    relaterade: ['korona', 'granulation', 'plasma', 'svart-hal'],
    body: [
      { type: 'p', html: 'Solen har ingen yta i den mening en planet har. Den är gas rakt igenom, allt tätare ju längre in man kommer. Ändå ser den ut att ha en knivskarp kant på himlen, och det beror på fotosfären: det skikt där gasen till slut blir så gles att ljuset kan ta sig ut utan att absorberas på nytt. Ovanför det skiktet är solen genomskinlig, under det ogenomträngligt — och gränsen däremellan är bara några hundra kilometer tjock, vilket på en klotformig gasboll med 1,4&nbsp;miljoner kilometers diameter motsvarar skalet på ett äpple.' },
      { type: 'p', html: 'Det är fotosfären man ser på varje bild av solen och det är dess temperatur, omkring 5&nbsp;500&nbsp;°C, som avgör solljusets färg. Skiktet är i ständig rörelse: het gas väller upp underifrån, strålar bort sin energi i rymden, svalnar och sjunker tillbaka. Solfläckar är områden i fotosfären där starka magnetfält bromsar den rörelsen, så att gasen där blir ett par tusen grader svalare och därför ser mörk ut i jämförelse.' },
      { type: 'p', html: 'Alla stjärnor har en fotosfär, och dess temperatur är just vad astronomer menar när de talar om en stjärnas temperatur. En röd dvärg har en fotosfär på kanske 3&nbsp;000&nbsp;°C, en het blå stjärna över 30&nbsp;000&nbsp;°C. Eftersom fotosfären är det enda av stjärnan vi ser direkt måste allt vi vet om det som händer längre in läsas ut ur den — ur dess ljus, dess svängningar och dess magnetfält.' }
    ]
  },
  {
    id: 'korona',
    term: 'Korona',
    former: ['korona', 'koronan', 'koronor', 'solkorona', 'solkoronan',
             'stjärnkorona', 'stjärnkoronan'],
    kort: 'En stjärnas yttersta atmosfär — hos solen en tunn, miljongradig gasslöja som bara syns för blotta ögat vid en total solförmörkelse.',
    relaterade: ['fotosfar', 'plasma', 'granulation'],
    body: [
      { type: 'p', html: 'Utanför solens synliga yta fortsätter solen, fast så tunt att den drunknar i ytans bländande sken. Först när månen täcker solskivan helt vid en total solförmörkelse träder den fram: en pärlemorskimrande krans av strimmor och slöjor som sträcker sig flera solradier ut i rymden. Det är koronan, solens yttersta atmosfär. Gasen där är oerhört tunn — långt tunnare än det bästa vakuum som går att göra i ett laboratorium — men den lyser ändå, eftersom den är extremt het.' },
      { type: 'image', src: 'begrepp/bilder/korona.jpg', alt: 'En helt svart cirkel mot mörk himmel, omgiven av en vit, strålig krans av ljus. Vid cirkelns kant syns några små röda prickar.', caption: 'Solens korona vid den totala solförmörkelsen den 21 augusti 2017 i USA. Månen täcker solskivan helt, och då syns koronans vita slöjor. De små röda prickarna vid månens kant är protuberanser, moln av het gas som sticker upp från solens yta.', credit: 'Foto: NASA/Carla Thomas (public domain), via Wikimedia Commons' },
      { type: 'p', html: 'Och det är just hettan som är gåtan. Solens yta håller omkring 5&nbsp;500&nbsp;°C, men några tusen kilometer längre ut stiger temperaturen till över en miljon grader. Att det blir varmare längre bort från värmekällan låter bakvänt, och vore omöjligt om värmen bara leddes utåt på vanligt vis. Energin måste alltså bäras dit på något annat sätt. Sedan 1940-talet, då de miljongradiga temperaturerna först avslöjades genom märkliga spektrallinjer, har misstankarna riktats mot solens magnetfält: vågor som fortplantar sig längs fältlinjerna, och otaliga små omkopplingar i fältet som frigör energi.' },
      { type: 'p', html: 'Koronan angår oss mer än den kanske verkar. Den avger hela tiden en ström av laddade partiklar, solvinden, och ibland slungas väldiga moln av korongas ut i rymden. Träffar ett sådant moln jorden får vi norrsken — men också magnetiska stormar som kan störa satelliter, radiotrafik, navigationssystem och i värsta fall elnät. Att förstå vad som värmer och driver koronan är därför inte bara en akademisk fråga.' }
    ]
  },
  {
    id: 'granulation',
    term: 'Granulation',
    former: ['granulation', 'granulationen', 'granul', 'granulen', 'granuler',
             'granulerna', 'solgranul', 'solgranuler'],
    kort: 'Det bubbelmönster som täcker solens yta: ljusa celler av uppåtströmmande het gas, åtskilda av mörkare fåror där gasen svalnat och sjunker tillbaka.',
    relaterade: ['fotosfar', 'plasma', 'korona', 'turbulens'],
    body: [
      { type: 'p', html: 'Titta på gröt som håller på att koka, eller på misosoppa i en skål. Ytan delas upp i celler: mitt i varje cell väller het vätska upp underifrån, breder ut sig åt sidorna, svalnar och sjunker ner igen längs cellens kant. Solens yta gör exakt samma sak, i gigantisk skala. Mönstret kallas granulation, och de enskilda cellerna granuler.' },
      { type: 'p', html: 'En granul är mellan ungefär 500 och 2&nbsp;000&nbsp;kilometer bred — en enda av dem kan alltså vara längre än Sverige. Mitten är ljus därför att gasen där kommer direkt underifrån och är några hundra grader hetare, och kanterna mörka därför att gasen där har hunnit svalna. Hela mönstret ritas om på några minuter: en granul lever i storleksordningen tio minuter innan den bryts upp och ersätts. Vid varje ögonblick finns det ett par miljoner granuler på solskivan.' },
      { type: 'p', html: 'Granulationen är den synliga toppen av konvektionszonen, det yttre tredjedelslagret av solen där energin transporteras utåt genom att gasen strömmar i stället för att strålningen letar sig fram. Fenomenet är därför en direkt fingervisning om hur solen fungerar under ytan. De mörka fårorna mellan granulerna spelar dessutom en särskild roll: där trängs solens magnetfält ihop till smala, starka knippen, och där sker mycket av det som kopplar samman ytan med atmosfären ovanför.' }
    ]
  },
  {
    id: 'kelvin-helmholtz-instabilitet',
    term: 'Kelvin–Helmholtz-instabilitet',
    former: ['kelvin–helmholtz-instabilitet', 'kelvin–helmholtz-instabiliteten',
             'kelvin–helmholtz-instabiliteter', 'kelvin–helmholtz-instabiliteterna',
             'kelvin-helmholtz-instabilitet', 'kelvin-helmholtz-instabiliteten',
             'kelvin-helmholtz-instabiliteter', 'kelvin-helmholtz-instabiliteterna'],
    kort: 'Det som händer när två skikt av gas eller vätska glider förbi varandra med olika fart: gränsen mellan dem krusar sig, vågorna växer och rullar ihop sig till virvlar.',
    relaterade: ['turbulens', 'plasma', 'granulation', 'viskositet'],
    body: [
      { type: 'p', html: 'Blås över ytan på en kopp kaffe och du har startat den. När två skikt glider förbi varandra med olika fart är gränsytan mellan dem instabil: den minsta krusning växer av sig själv. Anledningen är att strömmen som passerar över krusningens topp måste ta en längre väg och därför går fortare — och där farten är högre är trycket lägre. Det lägre trycket suger upp toppen ytterligare, som gör krusningen större, som ökar farthopet ännu mer. Vågen växer tills den kröker sig framåt och rullar ihop sig till en rad virvlar, alla lika stora och lika spiralformade.' },
      { type: 'p', html: 'Det är därför vind reser vågor på en sjö och därför en flagga fladdrar i stället för att hänga rakt ut i vinden. Ibland ritas mönstret också upp på himlen: när ett fuktigt luftskikt glider under ett torrare och snabbare kondenserar vattnet i vågtopparna, och resultatet blir en rad likadana krökta vågmoln — läroboksbilden av fenomenet. Hermann von Helmholtz och William Thomson, senare lord Kelvin, beskrev matematiken bakom det 1868 respektive 1871, och deras villkor talar om exakt hur stor fartskillnaden måste vara för att en krusning av en given storlek ska växa i stället för att dö ut.' },
      { type: 'p', html: 'I rymden är instabiliteten närmast överallt, men med en extra ingrediens: magnetfält. Ett elektriskt ledande gasmoln släpar med sig fältlinjerna, och ett fält längs strömriktningen verkar som en spänd gummisnodd som motverkar krökningen — därför kan magnetfält både dämpa och forma virvlarna. Fenomenet är iakttaget där solvinden stryker längs jordens magnetfält, längs gränserna mellan Jupiters och Saturnus molnband, i gasmoln kring unga stjärnor, och sedan 2026 även på solens egen yta. Betydelsen är att instabiliteten styckar stora, långsamma strömmar i allt mindre virvlar; först på de allra minsta skalorna kan rörelseenergin bli värme.' }
    ]
  },
  {
    id: 'kolvattenacceleration',
    term: 'Kölvattenacceleration',
    former: ['kölvattenacceleration', 'kölvattenaccelerationen', 'kölvattenfält',
             'kölvattenfältet', 'kölvattenvåg', 'kölvattenvågen', 'plasmaaccelerator',
             'plasmaacceleratorn', 'plasmaacceleratorer', 'plasmaacceleratorerna',
             'plasmaacceleration', 'plasmaaccelerationen', 'plasmavåg', 'plasmavågen',
             'plasmavågor', 'plasmavågorna', 'enstegsaccelerator', 'enstegsacceleratorn',
             'enstegsacceleratorer', 'enstegsacceleratorerna'],
    kort: 'Ett sätt att ge laddade partiklar enorm fart på mycket kort sträcka: en kraftig laserpuls skjuts genom ett plasma och lämnar efter sig en våg av laddning, som elektroner kan surfa på.',
    relaterade: ['plasma', 'partikelaccelerator', 'laser'],
    body: [
      { type: 'p', html: 'En vanlig accelerator knuffar partiklarna framåt med elektriska fält inuti metallhålrum. Det sätter en gräns: blir fältet för starkt slår det gnistor mellan metallytorna. Därför måste maskinerna vara långa — hundratals meter, ibland kilometer — för att summan av många måttliga knuffar ska bli en hög energi.' },
      { type: 'p', html: 'Kölvattenacceleration kringgår gränsen genom att byta ut metallen mot ett plasma, alltså en gas vars atomer redan slitits isär i fria elektroner och positiva joner. Ett plasma kan inte slå gnistor, för det är just en gnista. När en extremt kort och intensiv laserpuls far genom plasmat trycker dess ljus undan de lätta elektronerna åt sidorna, medan de tunga jonerna blir kvar. Bakom pulsen bildas en bubbla som är nästan tömd på elektroner, och de undanträngda elektronerna faller tillbaka i ett skal runt den. Bubblan följer med pulsen framåt som kölvattnet efter en båt — därav namnet.' },
      { type: 'p', html: 'Skillnaden i laddning mellan bubblans inre och skalet ger ett elektriskt fält som är tusentals gånger starkare än vad ett metallhålrum tål. En elektron som råkar fångas in i bubblans bakre del dras med och kan på några millimeter få lika mycket energi som den annars hade behövt tiotals meter för. Toshiki Tajima och John Dawson föreslog idén 1979, men först på 2000-talet fanns lasrar korta och starka nog att förverkliga den. Svårigheterna i dag handlar mindre om att nå hög energi än om att få strålen jämn: alla elektroner ska helst ha nästan samma energi och hålla ihop i en smal stråle.' }
    ]
  },
  {
    id: 'grupphastighet',
    term: 'Grupphastighet',
    former: ['grupphastighet', 'grupphastigheten', 'gruppfart', 'gruppfarten',
             'fashastighet', 'fashastigheten'],
    kort: 'Farten hos en vågpuls som helhet — att skilja från fashastigheten, som är farten hos de enskilda vågtopparna inuti pulsen. De två är sällan lika stora.',
    relaterade: ['vaglangd', 'plasma', 'optisk-fiber'],
    body: [
      { type: 'p', html: 'Kasta en sten i en damm och titta noga på ringen som breder ut sig. Ringen som helhet rör sig med en viss fart, men vågtopparna inuti den rör sig med en annan: de föds i ringens bakkant, vandrar framåt genom knippet och försvinner i framkanten. Knippets fart kallas grupphastighet, de enskilda toppornas fart fashastighet.' },
      { type: 'p', html: 'Skillnaden uppstår så fort vågor med olika våglängd färdas olika fort i mediet. En verklig ljuspuls är nämligen aldrig en enda ren våglängd utan en blandning av många, och det är blandningen som formar pulsen. Går de olika våglängderna i otakt förskjuts pulsens tyngdpunkt i en annan takt än vågtopparnas — precis som en klunga cyklister kan förflytta sig långsammare än de enskilda cyklisterna, om de hela tiden växlar om vem som ligger först.' },
      { type: 'p', html: 'Att hålla isär de två farterna är avgörande i praktiken. Det är alltid grupphastigheten som bär energi och information, och den kan aldrig överstiga ljushastigheten i vakuum. Fashastigheten får däremot gärna göra det: i ett plasma glider vågtopparna fram fortare än ljuset samtidigt som pulsen som helhet kryper fram långsammare, och ingen naturlag tar skada av det — en ensam vågtopp bär ingenting med sig. I en optisk fiber är det grupphastigheten som avgör hur snabbt en datapuls når fram, och skillnaden mellan olika våglängders grupphastighet som gör att pulsen breddas och till slut flyter ihop med nästa.' }
    ]
  },
  {
    id: 'axiparabola',
    term: 'Axiparabola',
    former: ['axiparabola', 'axiparabolan', 'axiparabolor', 'axiparabolorna',
             'axiparaboler', 'axiparabolspegel', 'axiparabolspegeln'],
    kort: 'En spegel som är slipad så att olika delar av ytan har olika brännvidd. I stället för att samla ljuset i en enda punkt drar den ut fokus till en lång, smal linje.',
    relaterade: ['laser', 'kolvattenacceleration', 'grupphastighet'],
    body: [
      { type: 'p', html: 'En vanlig hålspegel — eller ett förstoringsglas — har en enda brännvidd: allt ljus som träffar ytan samlas i samma punkt. Där blir det mycket ljusstarkt, men bara i en mycket kort sträcka längs strålen. Flyttar man en skärm någon tiondels millimeter framåt eller bakåt är den skarpa fläcken redan borta. För en stark laserpuls är det ett verkligt problem: det man vill använda pulsen till, till exempel att driva en våg genom en gas, hinner knappt börja innan ljuset spretar isär igen.' },
      { type: 'p', html: 'En axiparabola löser det genom att ge upp den enda brännpunkten. Ytan är slipad så att brännvidden växer utåt: ljus som träffar närmast mitten samlas strax framför spegeln, ljus som träffar en bit längre ut samlas lite längre bort, och ljuset från ytterkanten längst bort av alla. Varje ring i spegeln har alltså sin egen brännpunkt, och tillsammans lägger de fokus efter varandra på en rak linje som kan vara många millimeter lång — tusen gånger längre än den vanliga spegelns. Priset är att ljuset måste delas upp på hela sträckan i stället för att samlas på ett ställe, och att den skarpa fläcken får svaga ringar omkring sig i stället för att vara en ren prick.' },
      { type: 'p', html: 'Det verkligt användbara är att den ljusstarkaste punkten inte står stilla. Ljuset till de olika brännpunkterna har olika lång väg att gå och kommer alltså fram vid olika tidpunkter, så den ljusa fläcken sveper framåt längs linjen. Hur fort den sveper bestäms av spegelns form och kan ställas in — den kan till och med fås att gå fortare än ljuset, eftersom en fokuspunkt inte är ett föremål utan bara en plats där ljus från olika håll råkar mötas samtidigt. Ett sådant styrbart, vandrande fokus kallas flygande fokus, och används bland annat för att låta en plasmavåg hålla jämna steg med de elektroner som ska surfa på den. Namnet kommer av att spegeln kombinerar en <em>axicon</em> — en konformad optik som ger utdraget fokus — med en parabolspegel; formen beskrevs 2019.' }
    ]
  },
  {
    id: 'karnskugga',
    term: 'Kärnskugga',
    former: ['kärnskugga', 'kärnskuggan', 'kärnskuggor', 'kärnskuggorna', 'umbra', 'umbran'],
    kort: 'Den innersta delen av en skugga, dit inget ljus alls från ljuskällan når. Står du i månens kärnskugga är solen helt täckt.',
    relaterade: ['halvskugga', 'korona', 'fotosfar'],
    body: [
      { type: 'p', html: 'En skugga har skarp kant bara om ljuskällan är en punkt. Verkliga ljuskällor har utsträckning — solen är en skiva på himlen, en lampa är en glödande yta — och då delar sig skuggan i två zoner. I den yttre når ljus från en del av källan fram, men inte från hela: det är halvskuggan. I den inre når inget ljus alls fram, eftersom det skuggande föremålet skymmer hela källan sett därifrån. Den inre zonen kallas kärnskugga, eller umbra på latin.' },
      { type: 'p', html: 'Skillnaden är lätt att se hemma. Håll handen tätt över ett bord med taklampan tänd och skuggan blir mörk och skarp — bordet ligger i kärnskuggan. Lyft handen mot taket och skuggan blir stor, suddig och grå: nu ligger nästan hela bordet i halvskuggan, där en del av lampans lysande yta fortfarande syns förbi handen. Kärnskuggan är en kon som pekar bort från ljuskällan och tar slut på ett bestämt avstånd.' },
      { type: 'p', html: 'Just den avslutningen är det som avgör om en solförmörkelse blir total. Månens kärnskugga är precis så lång att spetsen nätt och jämnt når fram till jordytan — ibland gör den det inte alls, och då ser man i stället en ljus ring runt månen. Där konen träffar jorden blir fläcken bara några hundra kilometer bred, och den sveper fram över jordytan i tusentals kilometer i timmen. Därför är en total solförmörkelse alltid något som gäller ett smalt band, medan halvskuggan täcker en halv kontinent.' }
    ]
  },
  {
    id: 'halvskugga',
    term: 'Halvskugga',
    former: ['halvskugga', 'halvskuggan', 'halvskuggor', 'halvskuggorna', 'penumbra', 'penumbran'],
    kort: 'Den yttre, grå delen av en skugga, dit ljus från en del av ljuskällan når men inte från hela. I månens halvskugga ser man solen delvis täckt.',
    relaterade: ['karnskugga', 'fotosfar'],
    body: [
      { type: 'p', html: 'Ställ dig i en skugga från en lampa med stor lysande yta och titta uppåt. I skuggans mitt är lampan helt dold, men en bit ut åt sidan tittar en kant av den fram. Där är det inte mörkt, bara dunklare — en del av ljuset når fram, resten är blockerat. Den zonen kallas halvskugga, eller penumbra. Den är alltid ljusare i ytterkanten än in mot mitten, vilket är hela förklaringen till att skuggor har suddiga kanter.' },
      { type: 'p', html: 'Hur bred halvskuggan blir beror på hur stor ljuskällan ser ut från föremålet och hur långt bort skärmen ligger. En liten LED nära en hand ger en nästan knivskarp skugga; en molnig himmel, som lyser från alla håll, ger nästan ingen skugga alls utan bara en svag mörkning. Fotografer utnyttjar detta medvetet när de sätter en stor mjuk skärm framför en lampa för att bli av med hårda skuggkanter.' },
      { type: 'p', html: 'Vid en solförmörkelse är det halvskuggan som de allra flesta hamnar i. Månen skymmer då bara en del av solskivan, och hur stor del beror på var i halvskuggan man står — nära mitten nästan allt, längst ut nästan ingenting. Eftersom ögat uppfattar ljusstyrka ungefär logaritmiskt märks det förvånansvärt lite: även när fyra femtedelar av solen är borta ser en sommarkväll ganska normal ut.' }
    ]
  },
  {
    id: 'meteor',
    term: 'Meteor',
    former: ['meteor', 'meteoren', 'meteorer', 'meteorerna', 'stjärnfall', 'stjärnfallet', 'meteorsvärm', 'meteorsvärmen', 'meteorsvärmar', 'meteorsvärmarna', 'meteorskur', 'meteorskuren'],
    kort: 'Ljusstrimman efter ett stoftkorn som brinner upp högt i atmosfären. Själva kornet heter meteoroid, och det som eventuellt når marken heter meteorit.',
    relaterade: ['komet', 'asteroid', 'plasma', 'meteorit', 'meteoroid'],
    body: [
      { type: 'p', html: 'Ett stjärnfall är inte en stjärna och inte heller en sten som glöder av friktion i vanlig mening. Det som kommer in är oftast ett korn i storleksordningen ett sandkorn, och det färdas i tiotals kilometer per sekund. På ungefär tio mils höjd är luften fortfarande extremt tunn, men i den farten hinner kornet ändå slå in i luftmolekylerna så våldsamt att både kornet och luften framför det slits sönder till glödande, joniserad gas. Ljusstrimman vi ser är den gasen som lyser — därför syns strimman långt bredare än det lilla kornet.' },
      { type: 'p', html: 'Tre ord som lätt blandas ihop håller isär saken: kornet ute i rymden är en <em>meteoroid</em>, ljusfenomenet i atmosfären är en <em>meteor</em>, och den klump som mot förmodan överlever hela vägen ner till marken är en <em>meteorit</em>. De allra flesta meteoroider förångas fullständigt på några sekunder, och det enda som når marken är mikroskopiskt stoft som dalar ner under veckor.' },
      { type: 'p', html: 'Ibland kommer meteorerna i skurar. En komet som passerat nära solen lämnar ett band av stoft längs sin bana, och när jorden varje år korsar bandet vid samma tid får vi en meteorsvärm. Eftersom kornen i en svärm rör sig parallellt ser strimmorna ut att stråla ut från en enda punkt på himlen, precis som järnvägsspår tycks mötas vid horisonten. Den punkten kallas radiant, och svärmen får namn efter stjärnbilden den ligger i.' }
    ]
  },
  {
    id: 'perseiderna',
    term: 'Perseiderna',
    former: ['perseiderna', 'perseider', 'perseidsvärmen', 'perseidsvärm'],
    kort: 'Årets mest tillförlitliga meteorsvärm, som kulminerar kring den 12 augusti. Stoftet kommer från kometen 109P/Swift–Tuttle.',
    relaterade: ['meteor', 'komet'],
    body: [
      { type: 'p', html: 'Varje år i mitten av augusti passerar jorden genom ett band av stoft som kometen 109P/Swift–Tuttle lämnat efter sig under tusentals varv kring solen. Kometkärnan själv är omkring 26&nbsp;kilometer bred och kommer tillbaka in i det inre solsystemet först på 2120-talet, men skräpet ligger kvar längs hela banan. Kornen möter atmosfären i ungefär 59&nbsp;km/s, vilket är snabbt även med meteormått, och därför är perseiderna kända för ovanligt många ljusstarka strimmor.' },
      { type: 'image', src: 'begrepp/bilder/perseiderna.jpg', alt: 'En stjärnklar natt över en myr med några tallar i siluett. Vintergatan går upp över himlen, och uppe till höger skär en tunn, grön ljusstrimma snett nedåt.', caption: 'En perseid, den tunna strimman uppe till höger, över Luhasoo myr i Estland. Den lilla suddiga fläcken till vänster om strimman är Andromedagalaxen, och det gula skenet vid horisonten är ljus från städer.', credit: 'Foto: Martin Mark (CC BY-SA 4.0), via Wikimedia Commons' },
      { type: 'p', html: 'Namnet kommer av att strimmorna tycks stråla ut från stjärnbilden Perseus. Det är ett perspektivfenomen: kornen rör sig i själva verket parallellt, och eftersom Perseus står lågt i nordost på kvällen och klättrar under natten blir det fler synliga meteorer ju närmare gryningen man kommer. Man tittar därför inte mot radianten utan gärna en bit vid sidan av den, där strimmorna hinner bli längre.' },
      { type: 'p', html: 'Antalet meteorer per timme brukar anges som ett så kallat zenitalt timtal. Det är ett beräknat idealvärde: hur många en observatör skulle se om radianten stod rakt upp och himlen vore helt mörk och klar. Verkligheten bjuder nästan aldrig på det, så det praktiska utfallet blir betydligt lägre — några tiotal i timmen är en god natt. Månens fas avgör mycket: infaller kulminationen vid fullmåne dränks de svaga meteorerna i månsken, medan en nymåne ger perfekt mörker.' }
    ]
  },
  {
    id: 'protostjarna',
    term: 'Protostjärna',
    former: ['protostjärna', 'protostjärnan', 'protostjärnor', 'protostjärnorna', 'protostellär', 'protostellärt', 'protostellära'],
    kort: 'En stjärna som håller på att bildas: en tät klump i ett kollapsande gasmoln som redan lyser av sammanpressningens värme, men ännu inte har tänt någon kärnreaktion i mitten.',
    relaterade: ['ackretionsskiva', 'rorelsemangdsmoment', 'karnfusion', 'plasma'],
    body: [
      { type: 'p', html: 'Stjärnor bildas inte ur tomma intet utan ur kalla, mörka moln av gas och stoft. Ett sådant moln hänger ihop så länge gastrycket orkar bära upp tyngden, men får det en knuff — från en närpasserande stjärna, en tryckvåg från en supernova — kan en del av det ge vika och börja falla ihop mot sin egen mittpunkt. Klumpen som växer i mitten är protostjärnan.' },
      { type: 'p', html: 'Den lyser redan, men av fel skäl. All gas som störtar inåt tappar lägesenergi, och den energin blir värme. Protostjärnan glöder alltså av sammanpressning, inte av kärnreaktioner, och strålar mest i infrarött eftersom den fortfarande ligger begravd i det stoft som är på väg ner mot den. Först när mitten hettats upp till omkring tio miljoner grader börjar vätekärnor slås samman till helium, och då — och inte förr — är den en riktig stjärna.' },
      { type: 'p', html: 'Steget däremellan tar hundratusentals till miljontals år, och det är en stökig period. Gasen kan inte falla rakt in, eftersom den snurrar, utan lägger sig först i en platt skiva runt klumpen. Ur mitten skjuter samtidigt smala strålar av gas ut åt två håll längs rotationsaxeln. Det är i den här fasen planeter börjar klumpa ihop sig i skivan, så en protostjärna är i praktiken ett solsystem under uppbyggnad.' }
    ]
  },
  {
    id: 'ackretionsskiva',
    term: 'Ackretionsskiva',
    former: ['ackretionsskiva', 'ackretionsskivan', 'ackretionsskivor', 'ackretionsskivorna', 'ackretion', 'ackretionen'],
    kort: 'En roterande skiva av gas och stoft på väg in mot en tung central kropp — en ung stjärna, en vit dvärg eller ett svart hål. Friktionen i skivan hettar upp materien så att den lyser.',
    relaterade: ['protostjarna', 'rorelsemangdsmoment', 'svart-hal', 'kvasar'],
    body: [
      { type: 'p', html: 'Materia som dras mot en tung kropp faller nästan aldrig rakt in. Den har nästan alltid en aning sidled i rörelsen från början, och när avståndet krymper förstärks den rörelsen — precis som en konståkare snurrar fortare när armarna dras in. Resultatet är att gasen missar målet och i stället går i bana runt det. Bidragen från alla håll jämnar med tiden ut varandra utom i ett plan, och kvar blir en platt, snurrande skiva.' },
      { type: 'p', html: 'I skivan går den inre delen fortare än den yttre, så gaslagren gnider mot varandra. Friktionen gör två saker samtidigt: den omvandlar rörelseenergi till värme, och den flyttar rörelse utåt så att gasen närmast mitten kan sjunka lite djupare. Skivan matar alltså kroppen i mitten långsamt, och lyser under tiden. Hur het den blir beror på hur tung kroppen är: kring en ung stjärna handlar det om några hundra till några tusen grader, kring ett svart hål om miljontals.' },
      { type: 'p', html: 'Just därför är ackretionsskivor ofta det enda man ser av objekt som annars är osynliga. Ett svart hål sänder inte ut något ljus alls, men skivan utanför lyser starkt i röntgen. Många skivor skjuter dessutom ut smala strålar av materia vinkelrätt mot skivplanet, drivna av magnetfält som skivans rotation vrider upp — ett mönster som återkommer i allt från nyfödda stjärnor till hela galaxers ljusstarka kärnor.' }
    ]
  },
  {
    id: 'rorelsemangdsmoment',
    term: 'Rörelsemängdsmoment',
    former: ['rörelsemängdsmoment', 'rörelsemängdsmomentet', 'impulsmoment', 'impulsmomentet', 'rotationsrörelsemängd'],
    kort: 'Ett mått på hur mycket rotation ett system innehåller — massan, farten och avståndet till rotationsaxeln multiplicerat. Storheten kan inte försvinna, bara flyttas någon annanstans.',
    relaterade: ['ackretionsskiva', 'protostjarna', 'spinn'],
    body: [
      { type: 'p', html: 'Att stoppa något som snurrar är svårare ju tyngre det är, ju fortare det går och ju längre ut från axeln massan sitter. De tre sakerna slås ihop i en enda storhet: rörelsemängdsmomentet. En cykelhjulsfälg och en lika tung klump i navet har helt olika rörelsemängdsmoment vid samma varvtal, eftersom fälgens massa sitter långt ut.' },
      { type: 'p', html: 'Det avgörande är att storheten är bevarad. I ett system som inget yttre vrider på kan rörelsemängdsmomentet varken skapas eller förstöras — bara fördelas om. Det är därför en konståkare snurrar snabbare när armarna dras in: massan kommer närmare axeln, och farten måste öka för att produkten ska hålla sig konstant. Samma sak får en pirueterande dykare att rotera fortare i hopkrupen ställning.' },
      { type: 'p', html: 'I astronomin är bevarandet ofta ett hinder snarare än ett kuriosum. Ett gasmoln som faller ihop till en stjärna snurrar allt fortare ju mindre det blir, och till slut går den innersta gasen så fort runt att den inte kan falla längre inåt. Stjärnan kan inte bli färdig förrän rotationen skickats i väg någon annanstans — ut i en skiva, eller ut med de gasstrålar som unga stjärnor skjuter ut längs sin axel.' }
    ]
  },
  {
    id: 'polarisation',
    term: 'Polarisation',
    former: ['polarisation', 'polarisationen', 'polariserad', 'polariserat', 'polariserade', 'linjärt polariserad', 'linjär polarisation', 'cirkulär polarisation', 'polarisationsriktning', 'polarisationsriktningen', 'polarisationsgrad', 'polarisationsgraden', 'cirkulärpolariserat', 'cirkulärpolariserad', 'linjärpolariserat', 'linjärpolariserad'],
    kort: 'Vilken riktning en ljusvågs elektriska fält svänger i. Vanligt ljus svänger huller om buller åt alla håll, men speglingar, spridning och magnetfält kan sortera fram en riktning.',
    relaterade: ['foton', 'vaglangd', 'kiralitet', 'dubbelbrytning'],
    body: [
      { type: 'p', html: 'Ljus är en våg där ett elektriskt fält svänger fram och tillbaka tvärs mot färdriktningen. Tänk på ett rep som någon vickar på: du kan vicka det upp och ner, i sidled eller i vilken vinkel som helst däremellan. Den vinkeln är ljusets polarisationsriktning. En glödlampa eller solen sänder ut oräkneliga vågor med slumpmässiga riktningar samtidigt, och sammanlagt blir ljuset opolariserat — ingen riktning är vanligare än någon annan.' },
      { type: 'p', html: 'Vissa förlopp sorterar. Ett polarisationsfilter släpper bara igenom svängningar i en riktning, ungefär som ett galler av spjälor. Ljus som studsar snett mot en vattenyta eller en våt asfalt blir till stor del polariserat i sidled, vilket är hela idén bakom polariserade solglasögon: de har spjälorna ställda upp och ner och släcker därför reflexerna. Även ljus som sprids i himlen blir delvis polariserat, något humlor och honungsbin använder för att navigera.' },
      { type: 'p', html: 'Inom astronomin är polarisationen ofta det enda spår som finns av något osynligt. Stoftkorn som ställer in sig efter ett magnetfält, eller molekyler som strålar i ett magnetiserat gasmoln, sänder ut ljus som är en aning polariserat, med en riktning som är kopplad till fältets. Andelen kan vara nere på någon enstaka procent, men mäter man den över ett helt område träder magnetfältets form fram — utan att någon någonsin sett fältet i sig.' }
    ]
  },
  {
    id: 'hyperfinstruktur',
    term: 'Hyperfinstruktur',
    former: ['hyperfinstruktur', 'hyperfinstrukturen', 'hyperfinstrukturer', 'hyperfin', 'hyperfina', 'hyperfinnivå', 'hyperfinnivåer', 'hyperfinnivåerna', 'hyperfinövergång', 'hyperfinövergången', 'hyperfinövergångar', 'hyperfinsplittring', 'hyperfinsplittringen'],
    kort: 'En ytterst liten uppdelning av en atoms energinivåer, orsakad av att atomkärnan har ett eget magnetfält och en laddning som inte sitter i en enda punkt. Uppdelningen gör att varje spektrallinje egentligen är ett knippe linjer.',
    relaterade: ['spektroskopi', 'kvadrupolmoment', 'spinn'],
    body: [
      { type: 'p', html: 'En atoms elektroner får bara ha vissa bestämda energier, och när en elektron hoppar mellan två av dem sänds eller absorberas ljus med en bestämd våglängd. Det är de hoppen som ger grundämnena deras streckkodsliknande spektrum. Tittar man tillräckligt noga visar det sig dock att en enskild ”linje” inte är en linje alls, utan flera mycket tätt liggande linjer. Den finaste av dessa uppdelningar kallas hyperfinstruktur.' },
      { type: 'p', html: 'Orsaken sitter i kärnan. En atomkärna med udda antal kärnpartiklar beter sig som en liten magnet och har dessutom en positiv laddning som är utsmetad över ett litet område i stället för samlad i en punkt. Elektronerna närmast kärnan känner av båda sakerna: kärnans magnetfält drar lite olika beroende på hur elektronens och kärnans magnetnålar är riktade mot varandra, och en avlång laddningsfördelning drar annorlunda än en klotrund. Varje energinivå spjälkas därför upp i ett antal nivåer som ligger nästan, men inte riktigt, på samma energi. Skillnaderna är futtiga — ofta en miljondel av avståndet mellan de vanliga nivåerna — men fullt mätbara med en tillräckligt smalbandig laser.' },
      { type: 'p', html: 'Just för att uppdelningen kommer från kärnan är den ett fönster in i den. Ur hur brett knippet är går kärnans magnetism att räkna fram, och ur hur linjerna ligger inbördes går kärnans form att bestämma — utan att någon behöver komma i närheten av kärnan. Hyperfinstrukturen har också praktisk nytta: övergången mellan de två hyperfinnivåerna i cesium svarar mot en frekvens på 9&nbsp;192&nbsp;631&nbsp;770&nbsp;Hz, och det är precis det talet som i dag definierar en sekund.' }
    ]
  },
  {
    id: 'kvadrupolmoment',
    term: 'Kvadrupolmoment',
    former: ['kvadrupolmoment', 'kvadrupolmomentet', 'kvadrupolmomenten', 'kvadrupol', 'kvadrupolen', 'elektriskt kvadrupolmoment', 'elektriska kvadrupolmomentet'],
    kort: 'Ett mått på hur mycket en laddningsfördelning avviker från att vara klotrund. Positivt värde betyder utdragen som en rugbyboll, negativt betyder tillplattad som en lins, och noll betyder en perfekt kula.',
    relaterade: ['hyperfinstruktur', 'aktinid', 'spinn'],
    body: [
      { type: 'p', html: 'Ett laddat föremål påverkar sin omgivning på olika sätt beroende på hur laddningen är fördelad. Det enklaste är den sammanlagda laddningen — långt bort ser vilken laddningsklump som helst ut som en punkt. Nästa steg är dipolmomentet, som beskriver om plus och minus ligger åtskilda åt olika håll. Steget efter det heter kvadrupolmoment, och det är först där formen börjar synas.' },
      { type: 'p', html: 'Kvadrupolmomentet svarar på frågan: är laddningen utsmetad som ett klot, eller är den utdragen åt något håll? Ett klot ger noll. Är fördelningen utdragen längs sin rotationsaxel, som en rugbyboll, blir kvadrupolmomentet positivt; är den tillplattad som en lins blir det negativt. Ju kraftigare avvikelsen är, desto större blir talet. Effekten på omgivningen är svag och avtar snabbt med avståndet, vilket är precis därför den bara märks riktigt nära laddningen.' },
      { type: 'p', html: 'Inom kärnfysiken är det här det viktigaste sättet att få reda på hur en atomkärna ser ut. Kärnan går inte att avbilda, men elektronerna som passerar genom och intill den känner av dess kvadrupolmoment, och det syns som en liten förskjutning av atomens energinivåer. Många tunga kärnor visar sig vara påtagligt utdragna, och formen är inte en detalj: den avgör bland annat hur benägen kärnan är att spontant falla isär i två delar.' }
    ]
  },
  {
    id: 'aktinid',
    term: 'Aktinid',
    former: ['aktinid', 'aktiniden', 'aktinider', 'aktiniderna', 'aktinoid', 'aktinoider', 'fermium', 'fermiumet', 'einsteinium', 'californium', 'supertungt grundämne', 'supertunga grundämnen', 'transuran', 'transuraner', 'transuranerna'],
    kort: 'De femton grundämnena från aktinium till lawrencium, längst ner i det periodiska systemet. Alla är radioaktiva, och de tyngsta av dem finns inte i naturen utan måste tillverkas.',
    relaterade: ['isotop', 'radioaktivt-sonderfall', 'kvadrupolmoment'],
    body: [
      { type: 'p', html: 'Längst ner i det periodiska systemet står en rad som ofta bryts ut och placeras för sig: aktiniderna, de femton ämnena med protontal (atomnummer) 89 till 103, från aktinium till lawrencium. De hör ihop därför att de fyller på samma svårtillgängliga elektronskal och därför beter sig kemiskt ganska likt. Torium och uran finns i berggrunden, plutonium i spårmängder, men allt tyngre än så är i praktiken människotillverkat.' },
      { type: 'p', html: 'Gemensamt för hela gruppen är att kärnorna är radioaktiva. Ju fler protoner en kärna har, desto hårdare trycker deras inbördes elektriska frånstötning isär den, och till slut vinner frånstötningen över den starka kraft som håller ihop kärnpartiklarna. Livslängderna faller därför dramatiskt uppåt i listan: uran-238 har en halveringstid på 4,5 miljarder år, medan flera fermiumisotoper klarar sig i timmar eller mindre. Utöver alfa- och betasönderfall dyker ett nytt sätt att gå sönder upp — spontan fission, där kärnan helt enkelt delar sig i två ungefär lika stora delar.' },
      { type: 'p', html: 'De tyngsta aktiniderna tillverkas genom att ett tungt ämne bombarderas med neutroner i en reaktor. Varje infångad neutron kan följas av ett betasönderfall som höjer protontalet med ett steg, och på så vis kan man klättra uppåt — men bara till en gräns. Vid fermium, nummer 100, tar metoden slut, eftersom nästa steg i kedjan sönderfaller alldeles för snabbt. Tyngre ämnen än så måste i stället byggas genom att slå ihop två kärnor i en accelerator, och då bildas de en atom i taget.' }
    ]
  },
  {
    id: 'chockvag',
    term: 'Chockvåg',
    former: ['chockvåg', 'chockvågen', 'chockvågor', 'chockvågorna', 'stötvåg', 'stötvågen', 'stötvågor', 'stötvågorna', 'chockkomprimera', 'chockkomprimerad', 'chockkomprimerat', 'chockkomprimerade', 'chockkompression', 'chockkompressionen'],
    kort: 'En tryckvåg som går fortare än ljudet i materialet den färdas genom. I stället för att bygga upp trycket mjukt slår den till som en vägg: tryck, densitet och temperatur hoppar nästan omedelbart till ett nytt värde.',
    relaterade: ['plasma', 'laser'],
    body: [
      { type: 'p', html: 'En vanlig ljudvåg är en mild förtätning som vandrar genom luft, vatten eller ett fast ämne. Trycket stiger en aning, sjunker tillbaka, och materialet är oförändrat efteråt. Men en förtätning färdas fortare där ämnet redan är hoptryckt, och det får en kraftig våg att hinna ikapp sig själv: framkanten brantar upp tills den är i praktiken lodrät. Då har man en chockvåg. Det är ljudbangen från ett överljudsplan, tryckvågen från en explosion och smällen när en piska knäpper.' },
      { type: 'p', html: 'Det som gör chockvågen speciell är att den inte bara flyttar materialet, den ändrar det. En partikel som vågen passerar går på bråkdelen av en miljondels sekund från ett tillstånd till ett annat: högre tryck, högre densitet och betydligt högre temperatur. Uppvärmningen är oundviklig — en del av rörelseenergin blir kvar som värme i stället för att lämnas tillbaka. Därför kan en tillräckligt kraftig chockvåg smälta, förånga eller till och med jonisera ett ämne den går igenom.' },
      { type: 'p', html: 'Just den egenskapen gör chockvågor till ett av få sätt att studera materia vid tryck som annars bara finns inne i planeter och stjärnor. I laboratoriet skapas de genom att en laserpuls förångar ytan på ett prov, så att resten trycks inåt av rekylen, eller genom att extremt starka magnetfält slungar en metallplatta mot provet. Tillståndet varar bara en miljarddels sekund innan allt faller isär, så alla mätinstrument måste utlösas i samma ögonblick.' }
    ]
  },
  {
    id: 'fasdiagram',
    term: 'Fasdiagram',
    former: ['fasdiagram', 'fasdiagrammet', 'fasdiagrammen', 'smältkurva', 'smältkurvan', 'smältkurvor', 'faslinje', 'faslinjen', 'faslinjer', 'trippelpunkt', 'trippelpunkten'],
    kort: 'En karta över vilken form ett ämne antar — fast, flytande eller gas — vid olika tryck och temperaturer. Linjerna på kartan visar exakt var ämnet byter form.',
    relaterade: ['absoluta-nollpunkten', 'plasma'],
    body: [
      { type: 'p', html: 'Vatten kokar vid 100&nbsp;°C, men bara vid normalt lufttryck. På ett högt berg kokar det tidigare, i en tryckkokare senare. Kokpunkten är alltså inte en egenskap hos vattnet ensamt, utan hos vattnet vid ett visst tryck. Ritar man upp trycket på ena axeln och temperaturen på den andra får man en karta där varje punkt svarar mot ett tryck och en temperatur, och där man kan färglägga vilken form ämnet har just där. Den kartan är ett fasdiagram.' },
      { type: 'p', html: 'Kartan delas av linjer. Smältkurvan skiljer det fasta från det flytande, ångkurvan skiljer vätska från gas, och där alla tre möts ligger trippelpunkten — det enda tryck och den enda temperatur där ämnet kan vara fast, flytande och gasformigt samtidigt. Att korsa en linje kostar energi utan att temperaturen ändras: all tillförd värme går åt till att bryta bindningarna i stället för att öka rörelsen.' },
      { type: 'p', html: 'De flesta ämnens smältkurva lutar uppåt åt höger — höjer man trycket krävs högre temperatur för att smälta. Vatten är det berömda undantaget och lutar åt andra hållet, eftersom is tar större plats än vattnet det bildas av. Vid riktigt höga tryck kan dessutom helt nya fasta former dyka upp, med atomerna staplade på ett annat sätt, så att ett fasdiagram ofta har långt fler områden än de tre man först väntar sig.' }
    ]
  },
  {
    id: 'dynamo',
    term: 'Dynamo',
    former: ['dynamo', 'dynamon', 'dynamoer', 'dynamoerna', 'dynamoeffekt', 'dynamoeffekten', 'dynamomodell', 'dynamomodellen', 'dynamomodeller', 'dynamomodellerna', 'geodynamo', 'geodynamon'],
    kort: 'Ett sätt för en planet eller stjärna att skapa sitt eget magnetfält: en vätska som leder ström rör sig i det inre, och rörelsen håller i gång de elektriska strömmar som ger fältet.',
    relaterade: ['isjatte', 'superjonisk-is'],
    body: [
      { type: 'p', html: 'En cykeldynamo gör om rörelse till elektrisk ström: hjulet snurrar en magnet bredvid en spole, och det föränderliga magnetfältet inducerar en spänning. En planetär dynamo bygger på samma princip, men utan några fasta delar. I stället finns en stor mängd vätska som leder ström, som det smälta järnet i jordens yttre kärna, och som hela tiden är i rörelse.' },
      { type: 'p', html: 'När den ledande vätskan strömmar genom ett magnetfält induceras elektriska strömmar i den, och strömmarna ger i sin tur ett magnetfält. Under rätt förhållanden förstärker processen sig själv, så att ett litet fält byggs upp och sedan hålls vid liv så länge vätskan rör sig. Rörelsen drivs av att planetens inre är varmare än dess yttre delar, och planetens rotation styr strömningen. Därför blir jordens fält ungefär som kring en stavmagnet, med en axel nära rotationsaxeln. Ett järnklot kan inte vara en permanentmagnet vid flera tusen grader, så utan dynamon skulle jorden sakna magnetfält.' },
      { type: 'p', html: 'Dynamor finns bland annat i jorden, Merkurius, Jupiter, Saturnus, Uranus, Neptunus, Jupitermånen Ganymedes och solen. I jätteplaneterna är det inte järn som leder strömmen, utan väte under enormt tryck i Jupiter och Saturnus och troligen joniserat vatten i Uranus och Neptunus. Eftersom ingen kan se in i en planet studeras dynamor med datorsimuleringar som räknar ut hur vätskan, värmen och magnetfältet påverkar varandra. En olöst fråga är varför fälten kan vända riktning. Jordens fält har gjort det många gånger, senast för knappt 800&nbsp;000 år sedan.' }
    ]
  },
  {
    id: 'isjatte',
    term: 'Isjätte',
    former: ['isjätte', 'isjätten', 'isjättar', 'isjättarna', 'isjätteplanet', 'isjätteplaneten', 'diamantregn', 'diamantregnet'],
    kort: 'En planet av Neptunus och Uranus typ: betydligt större än jorden, men uppbyggd mest av vatten, metan och ammoniak i stället för av väte och helium som gasjättarna.',
    relaterade: ['exoplanet', 'fasdiagram'],
    body: [
      { type: 'p', html: 'I vårt solsystem finns fyra stora planeter bortom asteroidbältet, men de är inte av samma sort. Jupiter och Saturnus består nästan helt av väte och helium och kallas gasjättar. Neptunus och Uranus är mindre och tyngre per volym, och huvuddelen av deras massa är i stället vatten, metan och ammoniak. Astronomerna kallar de ämnena ”is”, trots att det inte är någon is i vardaglig mening — därav namnet isjätte.' },
      { type: 'p', html: 'Namnet lurar. Inne i en isjätte är det varmt: temperaturen räknas i tusentals grader och trycket i miljontals gånger jordens lufttryck. Vattnet där är varken is eller vätska i vanlig bemärkelse utan en het, tät och elektriskt ledande vätska. Att den leder ström är förmodligen förklaringen till planeternas märkligt sneda och krokiga magnetfält, som inte alls är prydligt riktade som jordens.' },
      { type: 'p', html: 'Under de förhållandena förväntas metanet brytas sönder. Kolet som blir över kan klumpa ihop sig till kristaller som sjunker inåt genom den lättare omgivningen — ett ”diamantregn”, som har återskapats i laboratorium men aldrig setts direkt. Ingen sond har flugit in i en isjätte, så nästan allt vi tror oss veta om deras inre kommer från beräkningar plus högtrycksförsök på jorden. Utanför solsystemet verkar planeter i den här storleksklassen dessutom vara den allra vanligaste sorten.' }
    ]
  },
  {
    id: 'invers-betasonderfall',
    term: 'Invers betasönderfall',
    former: ['invers betasönderfall', 'inverst betasönderfall', 'invers betaomvandling'],
    kort: 'Reaktionen som gör det möjligt att alls fånga en antineutrino: den träffar en proton, gör om den till en neutron och skickar i väg en positron. Nästan alla neutrinodetektorer vid kärnkraftverk bygger på den.',
    relaterade: ['neutrino', 'radioaktivt-sonderfall', 'antimateria', 'scintillator'],
    body: [
      { type: 'p', html: 'Vid ett vanligt betasönderfall gör en neutron inne i en atomkärna om sig till en proton, och ut flyger en elektron och en antineutrino. Invers betasönderfall är samma sak baklänges: en antineutrino kommer utifrån, träffar en fri proton — alltså en vätekärna — och omvandlar den till en neutron, samtidigt som en positron flyger i väg. Namnet ”invers” syftar just på att reaktionen läses åt andra hållet.' },
      { type: 'p', html: 'Detta är det vanligaste sättet att upptäcka antineutriner, och skälet är att reaktionen lämnar ett spår som är svårt att förväxla med något annat. Först förintas positronen mot en elektron i omgivningen och det blir en ljusblixt. Neutronen, som saknar laddning, driver sedan omkring i vätskan i några mikrosekunder innan en atomkärna fångar in den och sänder ut gammastrålning — en andra blixt. Två blixtar på rätt avstånd i tid och rum är en signatur som slumpmässigt brus ytterst sällan lyckas härma. För att förkorta väntan mellan blixtarna blandar man ofta i gadolinium eller litium, ämnen som är särskilt giriga på neutroner.' },
      { type: 'p', html: 'Reaktionen har ett pris: den kräver en viss minsta energi. Neutronen är tyngre än protonen, och positronen ska dessutom skapas ur ingenting, så antineutrinon måste ha minst omkring 1,8 megaelektronvolt för att reaktionen ska kunna ske alls. Alla antineutriner med mindre energi än så passerar rakt igenom detektorn utan att synas — och det är merparten av dem. En detektor av det här slaget ser alltså bara toppen av flödet.' }
    ]
  },
  {
    id: 'klyvningsprodukt',
    term: 'Klyvningsprodukt',
    former: ['klyvningsprodukt', 'klyvningsprodukten', 'klyvningsprodukter', 'klyvningsprodukterna', 'klyvningsrest', 'klyvningsrester', 'klyvningsresterna', 'fissionsprodukt', 'fissionsprodukten', 'fissionsprodukter', 'fissionsprodukterna'],
    kort: 'Bitarna som blir kvar när en tung atomkärna som uran klyvs. De är nästan alltid radioaktiva, och det är de — inte uranet — som gör använt kärnbränsle farligt och varmt i århundraden.',
    relaterade: ['radioaktivt-sonderfall', 'isotop', 'neutrino'],
    body: [
      { type: 'p', html: 'När en urankärna träffas av en neutron och klyvs delar den inte upp sig i två lika halvor. Den spricker på ett slumpartat sätt, och resultatet blir två mellanstora kärnor av vitt skilda slag — strontium, jod, cesium, cerium, rutenium och ett par hundra andra möjligheter. Just dessa bitar kallas klyvningsprodukter.' },
      { type: 'p', html: 'Nästan alla är radioaktiva, och orsaken är enkel att förstå. Tunga kärnor behöver proportionellt fler neutroner än lätta för att hålla ihop. När en tung kärna klyvs ärver bitarna den tunga kärnans neutronöverskott, och de hamnar därför med för många neutroner för sin storlek. Kärnan rättar till obalansen genom betasönderfall: en neutron görs om till en proton, och ut flyger en elektron och en antineutrino. Ofta krävs flera sådana steg i rad innan kärnan blivit stabil.' },
      { type: 'p', html: 'Det är detta som gör att en avstängd reaktor inte blir kall. Kedjereaktionen upphör inom sekunder, men klyvningsprodukterna fortsätter sönderfalla och avge värme — de första timmarna med flera procent av den effekt reaktorn hade i drift, vilket är skälet till att kylningen aldrig får sluta fungera. Halveringstiderna spänner över hela skalan: sekunder för somliga, årtionden för strontium-90 och cesium-137, som är de som dominerar efter att årtiondena gått.' }
    ]
  },
  {
    id: 'scintillator',
    term: 'Scintillator',
    former: ['scintillator', 'scintillatorn', 'scintillatorer', 'scintillatorerna', 'scintillatorvätska', 'scintillatorvätskan', 'vätskescintillator', 'vätskescintillatorn', 'scintillation', 'scintillationen', 'scintillationsljus', 'scintillationsljuset'],
    kort: 'Ett ämne som blinkar till med en liten ljusglimt varje gång en partikel far igenom det. Genom att mäta glimtarna kan man räkna partiklar som annars är helt osynliga.',
    relaterade: ['invers-betasonderfall', 'neutrino', 'radioaktivt-sonderfall'],
    body: [
      { type: 'p', html: 'En laddad partikel som far genom ett material knuffar till elektronerna i atomerna den passerar och lämnar dem i ett exciterat tillstånd. I de flesta ämnen blir energin till värme och försvinner. I en scintillator går en del av den i stället tillbaka som synligt ljus när elektronerna faller ner till sina ursprungliga energinivåer. Resultatet är en glimt som varar någon miljarddels sekund — svag, men mätbar.' },
      { type: 'p', html: 'Runt scintillatorn sitter därför ljuskänsliga rör som förvandlar ett fåtal ljuspartiklar till en elektrisk puls stor nog att registrera. Ju starkare glimt, desto mer energi lämnade partikeln efter sig, så scintillatorn mäter inte bara att något hänt utan också ungefär hur energirikt det var. Materialet kan vara en genomskinlig kristall, en plast eller en vätska.' },
      { type: 'p', html: 'Just vätskan är vanlig i de stora experimenten, av det enkla skälet att den går att ha mycket av: en tank fylls med tiotals eller tusentals kubikmeter, och hela volymen blir på en gång måltavla och mätinstrument. Det behövs när partiklarna man jagar nästan aldrig växelverkar. Vätskan kan dessutom blandas med tillsatser som gadolinium, som fångar in neutroner och gör att just neutronhändelser sticker ut. Mindre scintillatorer sitter i sjukhusens gammakameror och i handburna strålningsmätare.' }
    ]
  },
  {
    id: 'myon',
    term: 'Myon',
    former: ['myon', 'myonen', 'myoner', 'myonerna', 'kosmisk myon', 'kosmiska myoner', 'myonspår', 'antimyon', 'antimyonen', 'antimyoner', 'antimyonerna', 'myonstråle', 'myonstrålar', 'myonstrålen', 'myonpar', 'myonparet', 'myonparen'],
    kort: 'En tyngre släkting till elektronen, ungefär 207 gånger så tung. Den lever bara ett par miljondels sekunder, men regnar ständigt ner över oss från kosmisk strålning — omkring en per sekund genom en utsträckt handflata.',
    relaterade: ['neutrino', 'standardmodellen', 'invers-betasonderfall', 'lepton'],
    body: [
      { type: 'p', html: 'Myonen är en av standardmodellens tolv materiepartiklar. Den har exakt samma laddning som elektronen och beter sig i stort sett likadant, men väger omkring 207 gånger mer. När den upptäcktes 1936 var den så oväntad att fysikern Isidor Rabi lär ha frågat: ”Vem beställde den?” Ingen hade sett något behov av en tyngre kopia av elektronen, och frågan varför naturen ändå har tre generationer av materiepartiklar är fortfarande obesvarad.' },
      { type: 'p', html: 'Myoner bildas högt uppe i atmosfären när partiklar från rymden krockar med luftmolekyler. De är instabila och sönderfaller efter i genomsnitt ett par miljondels sekunder — så kort tid att de även i nästan ljusets hastighet borde hinna någon halvkilometer innan de var borta. Ändå når de marken i stora mängder. Förklaringen är relativitetsteorin: sett från vårt perspektiv går myonens inre klocka långsammare, och sett från myonens eget perspektiv är sträckan ner till marken hoptryckt. Kosmiska myoner är därför ett av de tydligaste vardagsbevisen för att tid och längd inte är absoluta.' },
      { type: 'p', html: 'För den som bygger känsliga detektorer djupt under jord är samma myoner ett problem. De tränger igenom berg bättre än någon annan laddad partikel och slår loss neutroner och kortlivade kärnor i omgivningen, vilket kan ge signaler som liknar dem man letar efter. Därför förläggs experimenten i gruvor och tunnlar, omges av vetoskikt som larmar när en myon passerar, och räknar bort den tid då en myon nyss varit framme. Samma genomträngningsförmåga används också med flit: genom att mäta hur många myoner som tar sig igenom ett föremål kan man röntga sådant som pyramider och vulkaner.' }
    ]
  },

  {
    id: 'myonatom',
    term: 'Myonatom',
    former: ['myonatom', 'myonatomen', 'myonatomer', 'myonatomerna', 'myonisk atom', 'myoniska atomer', 'myoniska atomerna'],
    kort: 'En atom där en av elektronerna har bytts ut mot en myon, en drygt 200 gånger tyngre släkting till elektronen. Myonen hamnar så nära kärnan att atomen blir ett känsligt mätinstrument för kärnans storlek.',
    relaterade: ['myon', 'laddningsradie', 'spektroskopi', 'myonium'],
    body: [
      { type: 'p', html: 'I en vanlig atom kretsar elektroner runt kärnan. Skjuter man in en myon, som har samma negativa laddning som elektronen men omkring 207 gånger så stor massa, kan atomen fånga in den. Myonen tar då en elektrons plats och faller på mindre än en miljarddel av en sekund ned mot den lägsta energinivån. De sista hoppen ned mot den lägsta nivån sker genom att myonen sänder ut fotoner, och eftersom energierna där är så stora blir fotonerna röntgenstrålning.' },
      { type: 'p', html: 'Det speciella är avståndet. Ju tyngre partikeln är, desto närmare kärnan ligger dess energinivåer, och en elektron ligger omkring 200 gånger längre bort än myonen. Det är som om ett barn som brukar springa runt en hel idrottsplats plötsligt springer runt en enda fotboll. Så nära kärnan märker myonen att kärnan inte är en punkt utan har en storlek. Energinivåerna förskjuts en aning, och genom att mäta röntgenfotonernas energi noggrant kan man räkna ut hur stor kärnan är.' },
      { type: 'p', html: 'Myonatomen lever inte länge. Myonen sönderfaller efter i genomsnitt drygt två miljondelar av en sekund, eller fångas in av kärnan. Men det är mer än tusen gånger längre tid än det tar för den att falla ned till den lägsta nivån, så det hinner komma ut de röntgenfotoner som behövs. Myoner för sådana försök framställs i stora acceleratoranläggningar.' }
    ]
  },

  {
    id: 'laddningsradie',
    term: 'Laddningsradie',
    former: ['laddningsradie', 'laddningsradien', 'laddningsradier', 'laddningsradierna'],
    kort: 'Ett mått på hur stor en atomkärna (eller en proton) är, räknat utifrån hur utspridd dess elektriska laddning är. Den anges oftast i femtometer, miljarddelar av en miljondels meter.',
    relaterade: ['myonatom', 'isotop'],
    body: [
      { type: 'p', html: 'En atomkärna har ingen skarp yta, ungefär som ett moln inte har någon tydlig kant. Protonerna i kärnan är utspridda över ett litet område, ungefär lika tätt i det inre och glesare mot kanten. För att ändå kunna säga hur stor kärnan är räknar man ut ett slags medelavstånd från mitten till laddningen. Det kallas laddningsradien.' },
      { type: 'p', html: 'Laddningsradien är mycket liten. För en proton är den knappt en femtometer, och för de tyngsta kärnorna omkring fem–sex femtometer. En femtometer är 10<sup>−15</sup>&nbsp;meter, så atomen är tiotusentals gånger större än kärnan som sitter i den. Om atomen vore lika stor som en fotbollsarena, skulle kärnan vara som ett knappnålshuvud på mittcirkeln.' },
      { type: 'p', html: 'Laddningsradien mäts på några olika sätt: genom att skjuta elektroner mot kärnor och se hur de sprids, med laserljus som mäter små förskjutningar i atomernas energinivåer, eller med myonatomer, där en myon ligger så nära kärnan att kärnans storlek märks tydligt. Måtten används för att pröva teorier om hur protoner och neutroner håller ihop.' }
    ]
  },

  {
    id: 'myografi',
    term: 'Myografi',
    former: ['myografi', 'myografin', 'myontomografi', 'myontomografin', 'myonavbildning', 'myonavbildningen'],
    kort: 'Ett sätt att se in i stora eller täta föremål, som pyramider, vulkaner och reaktorer, genom att mäta hur många myoner som tar sig igenom dem. Det fungerar som en röntgenbild, men med myoner i stället för röntgenstrålning.',
    relaterade: ['myon', 'kosmisk-stralning', 'scintillator'],
    body: [
      { type: 'p', html: 'Tänk dig att du håller upp handen mot solen. Där handen är tjockast släpps minst ljus igenom, och du ser konturerna av benen inuti. En röntgenbild bygger på samma idé, men röntgenstrålningen räcker bara genom några decimeter vävnad. Myografi gör samma sak med myoner, tunga släktingar till elektronen som kan tränga igenom tiotals meter sten. Man ställer en detektor på ena sidan om föremålet och räknar hur många myoner som kommer fram från olika håll. Där det kommer färre än väntat finns mer eller tätare materia i vägen, och där det kommer fler finns ett hålrum.' },
      { type: 'p', html: 'Myonerna behöver man oftast inte tillverka själv. De bildas hela tiden högt uppe i atmosfären när partiklar från rymden krockar med luften, och omkring en per kvadratcentimeter och minut når marken. Det är gratis och ofarligt, men också långsamt: eftersom myonerna är få måste en mätning ofta pågå i veckor eller månader innan bilden blir skarp. Dessutom kommer de flesta myonerna uppifrån, så det är svårt att lysa igenom något från sidan.' },
      { type: 'p', html: 'Metoden prövades redan 1970, när fysikern Luis Alvarez letade efter dolda kammare i en av pyramiderna i Giza. År 2017 hittades ett tidigare okänt hålrum i Cheopspyramiden på samma sätt. I dag används myografi också för att följa magman i vulkaner, kontrollera broar och leta efter malm, och forskare försöker skapa egna myonstrålar med acceleratorer och lasrar för att mätningarna ska gå fortare.' }
    ]
  },

  {
    id: 'kosmisk-stralning',
    term: 'Kosmisk strålning',
    former: ['kosmisk strålning', 'kosmiska strålningen', 'kosmiska strålar', 'kosmiska strålarna', 'kosmiska partiklar', 'kosmiska partiklarna'],
    kort: 'Laddade partiklar — mest protoner — som kommer farande genom rymden med enorma hastigheter och ständigt regnar ner över jorden. Namnet är missvisande: det handlar inte om strålning i vanlig mening utan om partiklar.',
    relaterade: ['pevatron', 'myon', 'supernova', 'elektronvolt', 'vintergatan'],
    body: [
      { type: 'p', html: 'Trots namnet är kosmisk strålning inte ljus. Det är materia: ungefär nio partiklar av tio är protoner, resten är tyngre atomkärnor och en liten andel elektroner. De rör sig så nära ljusets hastighet att en enda partikel kan bära lika mycket rörelseenergi som ett fallande riskorn — all den energin samlad i en enda atomkärna. Namnet fastnade på 1920-talet, innan någon visste vad det var för något.' },
      { type: 'p', html: 'Att partiklarna är laddade får en obehaglig följd för den som vill veta varifrån de kommer. Rymden mellan stjärnorna är genomdragen av svaga magnetfält, och ett magnetfält böjer av en laddad partikel. Efter miljontals års irrfärd genom galaxen har en kosmisk proton bytt riktning så många gånger att den anländer från ett helt slumpmässigt håll. Man kan alltså räkna partiklarna men inte peka ut deras hem. Det är därför astronomer i stället letar efter gammastrålningen som uppstår där partiklarna accelereras — gammafotoner är oladdade och går rakt fram.' },
      { type: 'p', html: 'De partiklar som faktiskt når marken är sällan originalen. Högt uppe i atmosfären krockar den kosmiska partikeln med en luftmolekyl, och ur krocken sprutar en kaskad av nya partiklar som i sin tur krockar vidare — ett partikelregn som kan vara flera kilometer brett när det når marken. Det mesta som passerar genom din kropp just nu är sådana andrahandspartiklar, framför allt myoner.' }
    ]
  },

  {
    id: 'pevatron',
    term: 'PeVatron',
    former: ['pevatron', 'pevatronen', 'pevatroner', 'pevatronerna', 'protonpevatron', 'protonpevatroner'],
    kort: 'Ett naturligt objekt i rymden som klarar av att accelerera partiklar till en biljard elektronvolt eller mer — ungefär hundra gånger kraftigare än de största acceleratorer människan byggt.',
    relaterade: ['kosmisk-stralning', 'partikelaccelerator', 'elektronvolt', 'supernova', 'gammastralning'],
    body: [
      { type: 'p', html: 'Namnet är ihopsatt av PeV — peta-elektronvolt, alltså 10<sup>15</sup>&nbsp;elektronvolt — och ändelsen från äldre acceleratornamn som Bevatron och Tevatron. En PeVatron är helt enkelt något ute i rymden som gör samma sak som en partikelaccelerator, fast bättre. Protonerna i den största maskin människan byggt, LHC vid CERN, får omkring en hundrafemtiondels PeV var.' },
      { type: 'p', html: 'Varför just den energin är intressant beror på en knyck i statistiken. Sorterar man kosmiska partiklar efter energi faller antalet stadigt, men nära 10<sup>15</sup>&nbsp;elektronvolt viker kurvan av brantare. Böjen kallas knäet, och den vanliga tolkningen är att den egna galaxens acceleratorer inte orkar högre. Att hitta objekten som når ända dit är därför att hitta gränsfallen — de kraftfullaste maskiner vår galax har.' },
      { type: 'p', html: 'Man ser dem aldrig direkt. Själva partiklarna kommer fram utan adress, så jakten går ut på att leta efter gammastrålning med extremt hög energi och sedan avgöra om det är protoner eller elektroner som ligger bakom. De två alternativen ger nästan samma ljus, och att skilja dem åt kräver ofta att man jämför flera olika sorters mätningar av samma fläck på himlen. Drygt fyrtio kandidater i Vintergatan är kända; bara en handfull är någorlunda säkert avgjorda.' }
    ]
  },

  {
    id: 'pion',
    term: 'Pion',
    former: ['pion', 'pionen', 'pioner', 'pionerna', 'neutral pion', 'neutrala pioner', 'pionsönderfall'],
    kort: 'En kortlivad partikel som bildas när protoner och atomkärnor krockar hårt. Den neutrala varianten faller nästan omedelbart sönder till två gammafotoner, och är därför den lilla mellanhand som avslöjar var i rymden protoner accelereras.',
    relaterade: ['pevatron', 'gammastralning', 'standardmodellen', 'foton'],
    body: [
      { type: 'p', html: 'Pionen är den lättaste av de partiklar som byggs av en kvark och en antikvark. Den finns i tre varianter: en positivt laddad, en negativt laddad och en neutral. Alla tre är instabila. Den neutrala pionen är den bråttomaste av dem — den existerar i ungefär 10<sup>−16</sup>&nbsp;sekunder innan den faller sönder, oftast till exakt två gammafotoner.' },
      { type: 'p', html: 'Just det sönderfallet gör pionen användbar långt utanför partikelfysiken. När en snabb proton krockar med en atomkärna i gasen mellan stjärnorna bildas pioner, och de neutrala förvandlas genast till gammastrålning. Ser man alltså gammastrålning från ett moln av gas kan det vara ett kvitto på att protoner far omkring där. Fördelningen av strålningens energier har till och med en igenkännbar form som brukar kallas pionpuckeln, och den är svår att förväxla med något annat.' },
      { type: 'p', html: 'Historiskt var pionen efterlängtad. Hideki Yukawa förutsade 1935 en partikel som skulle förmedla den kraft som håller ihop atomkärnan, och räknade ut ungefär hur tung den måste vara. Det dröjde till 1947 innan pionen hittades i kosmisk strålning på ett bergstopp i Pyrenéerna — och när den väl var funnen fick Yukawa Nobelpriset.' }
    ]
  },

  {
    id: 'invers-comptonspridning',
    term: 'Invers comptonspridning',
    former: ['invers comptonspridning', 'invers comptonspridningen'],
    kort: 'När en mycket snabb elektron krockar med en ljuspartikel och sparkar upp den till mycket högre energi. Vanligt ljus kan på det viset förvandlas till röntgen- eller gammastrålning.',
    relaterade: ['foton', 'gammastralning', 'pevatron', 'kosmisk-stralning', 'comptonspridning'],
    body: [
      { type: 'p', html: 'Vanlig Comptonspridning upptäcktes 1923: skjuter man röntgenstrålning mot en stillastående elektron studsar strålningen i väg med lite lägre energi, eftersom en del av den gått åt till att sätta elektronen i rörelse. Det var ett av de tydligaste bevisen för att ljus uppträder som partiklar och inte bara som vågor.' },
      { type: 'p', html: 'Vänder man på rollerna vänder också energiflödet. Är det i stället elektronen som far fram i nästan ljusets hastighet, och fotonen som ligger stilla och är energifattig, så är det elektronen som förlorar och fotonen som vinner. En foton av vanligt synligt ljus, eller till och med av den svaga kosmiska bakgrundsstrålningen, kan då kastas upp till röntgen- eller gammaenergier i en enda krock. Därav namnet: invers, alltså omvänd.' },
      { type: 'p', html: 'Processen är en av de vanligaste förklaringarna till varför det lyser i gamma på håll ute i universum, kring pulsarer, aktiva galaxkärnor och chockvågor efter stjärnexplosioner. Det gör den också till en irriterande dubbelgångare: gammastrålning från snabba elektroner kan se förvillande lik ut den som kommer av att protoner krockar med gas, och att avgöra vilken av processerna man ser är ett återkommande problem i högenergiastrofysiken.' }
    ]
  },

  {
    id: 'elementarladdning',
    term: 'Elementarladdning',
    former: ['elementarladdning', 'elementarladdningen', 'elementarladdningar', 'elementarladdningarna'],
    kort: 'Den minsta fria elektriska laddning som finns i naturen. All laddning man kan mäta på ett föremål är ett helt antal sådana, och elektronens och protonens laddning är precis en var.',
    relaterade: ['kvasipartikel', 'kvant-halleffekten', 'grafen'],
    body: [
      { type: 'p', html: 'Elektrisk laddning går inte att dela hur fint som helst. En elektron bär en negativ laddning av en bestämd storlek, en proton en lika stor positiv, och allt laddat man kan hålla i handen har en laddning som är ett helt antal gånger den storleken. Man kan ha två, sjutton eller en miljard elementarladdningar på en ballong — men aldrig två och en halv. Storheten betecknas med bokstaven <em>e</em>.' },
      { type: 'p', html: 'Att det förhåller sig så visades i början av 1900-talet av Robert Millikan, som lät små oljedroppar falla mellan två laddade plattor och justerade spänningen tills en droppe stod stilla i luften. Då balanserar den elektriska kraften tyngdkraften exakt, och droppens laddning går att räkna ut. När han samlat tillräckligt många droppar visade det sig att laddningarna aldrig låg hur som helst, utan alltid nära en multipel av ett och samma litet tal.' },
      { type: 'p', html: 'Sedan 2019 är elementarladdningen inte längre någonting man mäter upp, utan ett tal som är bestämt en gång för alla: den är exakt 1,602&nbsp;176&nbsp;634&nbsp;·&nbsp;10<sup>−19</sup>&nbsp;coulomb, och det är i stället amperen som definieras utifrån den. Det finns ett känt undantag från odelbarheten: kvarkarna inuti protoner och neutroner bär en tredjedels eller två tredjedelars elementarladdning. Men en ensam kvark går inte att plocka ut, så någon fri bråkdelsladdning stöter man aldrig på.' }
    ]
  },

  {
    id: 'fonon',
    term: 'Fonon',
    former: ['fonon', 'fononen', 'fononer', 'fononerna', 'fononsignal', 'fononsignalen'],
    kort: 'Den minsta portion av skakning som får plats i ett fast material. Ljud och värme i en kristall räknas som ett myller av sådana portioner, ungefär som ljus räknas i fotoner.',
    relaterade: ['kvasipartikel', 'foton', 'halvledare', 'absoluta-nollpunkten'],
    body: [
      { type: 'p', html: 'Slå på ena änden av en järnstång så hörs ljudet i den andra. Det som färdas är ingen materia utan en skakning: atomerna sitter kvar på sina platser i kristallen och guppar bara fram och tillbaka kring dem, medan själva rörelsemönstret vandrar vidare. En sådan skakning kan inte ha vilken styrka som helst. Precis som ljusenergi kommer i portioner som kallas fotoner, kommer skakningsenergin i ett fast material i bestämda portioner. En sådan portion kallas fonon.' },
      { type: 'p', html: 'Att räkna skakningar som partiklar är först och främst ett knep som gör räknandet möjligt. Ett gram metall innehåller så ofattbart många atomer att ingen kan följa dem en och en, men om deras gemensamma vibrationer beskrivs som ett gäng fononer som far omkring i kristallen, studsar mot varandra och mot orenheter, går det att räkna ut hur materialet leder värme och ljud. Ju fler fononer, desto varmare är materialet: temperatur är i den här bilden helt enkelt ett mått på hur mycket kristallen skakar.' },
      { type: 'p', html: 'Just därför blir fononer ett mätverktyg när man kyler ner något nästan hela vägen till den absoluta nollpunkten. I en iskall kristall är skakningen nästan borta, och då räcker det att en enda atomkärna får en knuff för att ett litet knippe fononer ska ge sig av genom gittret. Känsliga detektorer mäter den svaga värmepuls skakningen ger upphov till, och kan på så sätt registrera enskilda partiklar som annars inte skulle lämna något spår alls.' }
    ]
  },

  {
    id: 'ferroelektricitet',
    term: 'Ferroelektricitet',
    former: ['ferroelektricitet', 'ferroelektriciteten', 'ferroelektrisk', 'ferroelektriskt', 'ferroelektriska', 'ferroelektriskt material', 'ferroelektriska material', 'ferroelektriska materialet'],
    kort: 'Egenskapen hos vissa kristaller att ha en inbyggd elektrisk polarisation, en plus- och en minussida, som går att vända med ett elektriskt fält. Det elektriska syskonet till en permanentmagnet.',
    relaterade: ['polarisation', 'fonon'],
    body: [
      { type: 'p', html: 'En permanentmagnet har en nordända och en sydända utan att någon ström behöver gå genom den. På samma sätt finns det kristaller som har en positiv och en negativ sida utan att någon har laddat dem. Inne i kristallen sitter de positiva och negativa laddningarna en aning förskjutna i förhållande till varandra, och den förskjutningen upprepas i varenda liten byggsten av kristallen. Tillsammans ger de en elektrisk polarisation i hela materialet. Sådana material kallas ferroelektriska. Namnet är lånat från ferromagnetism, trots att materialen oftast inte innehåller något järn alls.' },
      { type: 'p', html: 'Det som gör ferroelektriska material speciella är att polarisationen går att vända. Lägger man på ett tillräckligt starkt elektriskt fält åt andra hållet flyttar sig atomerna en liten bit, och plus- och minussidan byter plats. Sedan stannar de där när fältet stängs av. En sådan kristall har alltså två stabila lägen, och då kan den lagra en etta eller en nolla. Det utnyttjas i vissa datorminnen, och ferroelektriska keramer används också i ultraljudsgivare och tändare eftersom de ger en spänning när de trycks ihop.' },
      { type: 'p', html: 'På senare år har forskare hittat en ny sorts ferroelektriska material, som är byggda av tunna atomlager staplade som bladen i en kortlek. Där beror polarisationen på hur lagren ligger förskjutna mot varandra, och den går att ändra genom att lagren glider en aning. Eftersom sådana lager kan vara bara några atomer tjocka hoppas man att de ska kunna bli mycket små och snabba komponenter i framtidens elektronik.' }
    ]
  },

  {
    id: 'frekvensdubbling',
    term: 'Frekvensdubbling',
    former: ['frekvensdubbling', 'frekvensdubblingen', 'frekvensdubblat', 'frekvensdubblad', 'frekvensdubblade'],
    kort: 'När starkt ljus går in i vissa kristaller kommer en liten del ut med dubbelt så hög frekvens, alltså halva våglängden. Infrarött ljus kan på så sätt bli rött eller grönt.',
    relaterade: ['laser', 'polarisation'],
    body: [
      { type: 'p', html: 'De flesta gröna laserpekare innehåller ingen grön laser alls. Inuti sitter en laser som lyser osynligt infrarött med våglängden 1&nbsp;064&nbsp;nanometer, och framför den en liten kristall. När det infraröda ljuset går genom kristallen kommer en del av det ut som grönt ljus med våglängden 532&nbsp;nanometer, precis hälften. Frekvensen har fördubblats, och därav namnet. Ofta kallas fenomenet också andraharmonisk generering, på engelska <em>second-harmonic generation</em>.' },
      { type: 'p', html: 'Det fungerar för att ljusets elektriska fält rycker i elektronerna i kristallen. I svagt ljus följer elektronerna med i samma takt som ljuset och sänder ut ljus med samma frekvens. I mycket starkt ljus svarar de inte längre proportionellt mot fältet, och då innehåller deras rörelse också svängningar med dubbla frekvensen. Det liknar en förstärkare som skruvas upp så högt att ljudet förvrängs: då dyker det upp toner med dubbla frekvensen som inte fanns i den ursprungliga signalen.' },
      { type: 'p', html: 'Frekvensdubbling sker bara i kristaller som saknar ett symmetricentrum, alltså där kristallen inte ser likadan ut om man vänder den genom en punkt i mitten. Det gör fenomenet till ett känsligt mätverktyg. Hur mycket ljus med dubbel frekvens som kommer ut visar hur osymmetriskt atomerna sitter, och genom att mäta det med mycket korta laserpulser kan forskare följa hur en kristalls struktur ändras på en biljondels sekund.' }
    ]
  },

  {
    id: 'wimp',
    term: 'WIMP',
    former: ['wimp', 'wimpen', 'wimpar', 'wimparna', 'wimp-jakt', 'wimp-jakten', 'wimp-jakterna'],
    kort: 'En av de mest studerade kandidaterna till vad mörk materia består av: en tung partikel som knappt bryr sig om vanlig materia, men som ändå kan stöta till en atomkärna en sällsynt gång.',
    relaterade: ['mork-materia', 'rotationskurva', 'standardmodellen', 'fonon'],
    body: [
      { type: 'p', html: 'Namnet är en engelsk förkortning för <em>weakly interacting massive particle</em>, alltså ungefär ”tung partikel som växelverkar svagt”. Det är inte namnet på en upptäckt partikel utan på en hel familj av tänkbara partiklar, med två gemensamma drag: de har rejält med massa, gärna i storleksordningen tio till tusen protonmassor, och de känner varken av den elektriska kraften eller den starka kraften. Därför far de rakt igenom vanlig materia utan att bromsas eller lysa.' },
      { type: 'p', html: 'Idén blev populär eftersom den löser två problem på en gång. Räknar man ut hur många sådana partiklar som borde ha blivit över från det tidiga universum landar man, för massor i just det området, nära den mängd mörk materia som astronomerna faktiskt mäter upp. Samtidigt förutsade flera teorier bortom den kända partikelfysiken partiklar med precis de egenskaperna. Sammanträffandet var lockande nog att bygga ett halvt sekel av experiment kring.' },
      { type: 'p', html: 'Sökandet går ut på att vänta. Om partiklarna finns strömmar de hela tiden genom jorden, och någon enstaka gång bör en av dem träffa en atomkärna i en detektor så att kärnan studsar i väg. Ingen har sett en sådan träff än, och de känsligaste experimenten har efterhand uteslutit stora delar av det område där partiklarna borde ha funnits. Därför riktas sökandet numera allt oftare mot betydligt lättare partiklar, som ger så små knuffar att äldre detektorer aldrig hade kunnat märka dem.' }
    ]
  },

  {
    id: 'kvasipartikel',
    term: 'Kvasipartikel',
    former: ['kvasipartikel', 'kvasipartikeln', 'kvasipartiklar', 'kvasipartiklarna'],
    kort: 'Ett mönster i hur väldigt många partiklar rör sig tillsammans, som beter sig precis som om det vore en egen partikel med bestämd plats, massa och laddning — fast det inte är gjort av något eget.',
    relaterade: ['kvant-halleffekten', 'elementarladdning', 'topologiskt-skydd'],
    body: [
      { type: 'p', html: 'Titta på en våg som rullar över en sjö. Vågen rör sig från en strand till en annan, den har en riktning och en fart, och den kan studsa mot en klippa. Ändå färdas inget vatten med den — vattnet guppar bara upp och ner på stället. Vågen är ett mönster, inte ett ting. Det är precis den sortens sak en kvasipartikel är, fast i ett material fullt av elektroner eller atomer.' },
      { type: 'p', html: 'Poängen med att kalla mönstret för en partikel är att räknandet blir enormt mycket enklare. Ett gram metall innehåller så många elektroner att ingen dator i världen kan hålla reda på dem var för sig. Men om deras gemensamma rörelser går att beskriva som ett fåtal kvasipartiklar som far omkring nästan oberoende av varandra, då kan man använda samma sorts fysik som för vanliga partiklar. Ljud i ett fast material behandlas till exempel som kvasipartiklar som kallas fononer, och ett hål där en elektron saknas i en halvledare behandlas som en positivt laddad partikel — det är så transistorer beskrivs.' },
      { type: 'p', html: 'Det märkliga är att kvasipartiklar kan ha egenskaper som ingen riktig partikel har. I vissa tvådimensionella elektronsystem i starka magnetfält uppträder krusningar som bär en tredjedel av en elektrons laddning, trots att ingen elektron har delats. De kan också reagera på att byta plats med varandra på sätt som varken elektroner eller ljuspartiklar gör. Just den egenheten är det som gör dem intressanta för framtidens beräkningsmaskiner.' }
    ]
  },

  {
    id: 'anyon',
    term: 'Anyon',
    former: ['anyon', 'anyonen', 'anyoner', 'anyonerna', 'icke-abelsk anyon', 'icke-abelska anyoner', 'icke-abelska anyonerna'],
    kort: 'En sorts kvasipartikel som bara kan finnas i två dimensioner och som varken beter sig som en elektron eller som en foton när två av dem byter plats.',
    relaterade: ['kvasipartikel', 'kvant-halleffekten', 'topologiskt-skydd', 'kvantdator'],
    body: [
      { type: 'p', html: 'I vår tredimensionella värld finns det bara två sorters partiklar när man ser på vad som händer om två likadana partiklar byter plats. Fermioner, som elektroner och protoner, får sin kvantmekaniska våg vänd till sitt motsatta tecken. Bosoner, som fotoner, lämnar vågen som den var. Det låter som en abstrakt detalj, men det är skälet till att elektroner inte kan trängas i samma tillstånd och därför bygger upp atomernas skal, medan fotoner gärna gör det, vilket är det som får en laser att fungera.' },
      { type: 'p', html: 'I en platt värld, där partiklarna bara kan röra sig i två riktningar, finns fler möjligheter. Där spelar det roll hur två partiklar har gått runt varandra, ungefär som när två snören flätas: en fläta åt vänster går inte att räta ut till en fläta åt höger utan att klippa av snörena. Partiklar som får vilken som helst fasvridning när de byter plats kallas anyoner, efter engelskans <em>any</em>, alltså ”vilken som helst”. Riktiga elementarpartiklar kan inte vara anyoner, men kvasipartiklar i tunna elektronlager, till exempel i kvant-halleffekten, kan vara det.' },
      { type: 'p', html: 'Den mest eftertraktade sorten kallas icke-abelska anyoner. För dem beror slutresultatet på i vilken ordning bytena gjordes, precis som det spelar roll i vilken ordning man vrider sidorna på en kub. Ordningen kan då användas för att lagra information, och eftersom informationen sitter i hur partiklarna flätats och inte på en enda plats är den svår att störa. Det är idén bakom en topologisk kvantdator. Ingen har ännu entydigt visat att icke-abelska anyoner finns, och flera experiment pågår för att avgöra saken.' }
    ]
  },

  {
    id: 'kvantbrunn',
    term: 'Kvantbrunn',
    former: ['kvantbrunn', 'kvantbrunnen', 'kvantbrunnar', 'kvantbrunnarna'],
    kort: 'Ett mycket tunt skikt av ett halvledarmaterial, inklämt mellan två andra material, där elektroner fångas så att de bara kan röra sig längs skiktet och inte på tvären.',
    relaterade: ['halvledare', 'kvant-halleffekten'],
    body: [
      { type: 'p', html: 'Tänk dig en smal dalgång mellan två höga berg. En boll som rullar där kan röra sig fram och tillbaka längs dalen, men den kan inte ta sig över bergen. En kvantbrunn fungerar på samma sätt för elektroner. Ett skikt av en halvledare, ofta galliumarsenid, läggs mellan två skikt av ett material där elektronerna har högre energi, till exempel aluminiumgalliumarsenid. Elektronerna samlas då i det mellersta skiktet och stannar där.' },
      { type: 'p', html: 'Skiktet är bara några till några tiotal nanometer tjockt, alltså några hundra atomlager eller färre. Då märks kvantmekaniken: i riktningen tvärs över skiktet kan elektronerna bara ha vissa bestämda energier, precis som en sträng som bara kan svänga med vissa toner. Vid låg temperatur ligger alla elektroner i den lägsta av dessa energier, och i praktiken rör de sig bara i två dimensioner. Kristallerna byggs upp ett atomlager i taget i en vakuumkammare, en teknik som kallas molekylstråleepitaxi.' },
      { type: 'p', html: 'Kvantbrunnar finns i vardagen. De sitter i laserdioderna i streckkodsläsare och fiberoptisk kommunikation, och i många lysdioder, där skiktets tjocklek bestämmer vilken färg ljuset får. I forskningen används de för att skapa extremt rena tvådimensionella elektronlager, där elektronerna kan färdas långt utan att krocka och där exotiska kvanttillstånd kan uppstå.' }
    ]
  },

  {
    id: 'kvant-halleffekten',
    term: 'Kvant-Halleffekten',
    former: ['kvant-halleffekten', 'kvant-halleffekt', 'kvanthalleffekten', 'kvanthalleffekt', 'kvant-halltillstånd', 'kvant-halltillståndet', 'fyllnadsfaktor', 'fyllnadsfaktorn'],
    kort: 'Vad som händer när elektroner tvingas in i ett tunt skikt, kyls nästan till absoluta nollpunkten och utsätts för ett starkt magnetfält: de ordnar sig i ett stelt kvanttillstånd där resistansen antar exakta, bestämda värden.',
    relaterade: ['kvasipartikel', 'elementarladdning', 'grafen', 'tunneleffekt', 'halleffekten'],
    body: [
      { type: 'p', html: 'Skickar man en ström genom en metallplatta och lägger ett magnetfält vinkelrätt mot plattan trycks laddningarna åt sidan, så att det uppstår en spänning tvärs över strömriktningen. Det är den vanliga Halleffekten, känd sedan 1879, och den spänningen växer jämnt när magnetfältet ökar. Så ser det ut i vardagen.' },
      { type: 'p', html: 'Klaus von Klitzing upptäckte 1980 att det slutar se ut så under extrema förhållanden. Är elektronerna instängda i ett skikt så tunt att de bara kan röra sig i två riktningar, är temperaturen nära absoluta nollpunkten och magnetfältet mycket starkt, växer spänningen inte längre jämnt. Den hoppar mellan platåer och står helt still däremellan. På varje platå har resistansen ett värde som bara beror på två naturkonstanter och ett heltal — inte på materialet, inte på provbitens form och inte på hur noggrant någon tillverkat den. Exaktheten är så stor att effekten används som världens normal för elektrisk resistans.' },
      { type: 'p', html: 'Två år senare hittades platåer som svarade mot bråktal i stället för heltal, och det var en långt större överraskning: den varianten går inte att förklara med elektroner som rör sig var för sig, utan bara med att alla elektroner låser sig i ett gemensamt tillstånd. Talet som säger vilket tillstånd systemet hamnat i kallas fyllnadsfaktor. I de tillstånd där fyllnadsfaktorn är ett bråk uppstår krusningar som bär bråkdelar av en elektronladdning, och både heltalsvarianten och bråkvarianten har belönats med varsitt Nobelpris i fysik, 1985 respektive 1998.' }
    ]
  },

  {
    id: 'grafen',
    term: 'Grafen',
    former: ['grafen', 'grafenet', 'tvålagersgrafen', 'grafenskikt', 'grafenskiktet', 'grafenlager', 'grafenlagret'],
    kort: 'Ett enda lager kolatomer, ordnade i ett honungskaksmönster. Det är det tunnaste material som går att tillverka — en atom tjockt — och samtidigt ett av de starkaste och mest elektriskt ledande.',
    relaterade: ['kvant-halleffekten', 'kvasipartikel', 'nanoskala'],
    body: [
      { type: 'p', html: 'Grafit, alltså det svarta i en blyertspenna, består av tunna skivor kolatomer som ligger löst staplade på varandra. Att skivorna glider isär är hela anledningen till att en penna lämnar ett streck på papperet. Ett enda sådant skikt, en atom tjockt, kallas grafen. Atomerna sitter i ett sexkantigt mönster som ser ut som ett honungskakemönster eller ett hönsnät.' },
      { type: 'p', html: 'Länge trodde man att ett material som var en atom tjockt omöjligen kunde vara stabilt — det borde vecka ihop sig. År 2004 visade Andre Geim och Konstantin Novoselov att det gick, med en metod som är närmast pinsamt enkel: de tryckte en bit tejp mot en grafitbit och drog av, om och om igen, tills bara ett enda lager satt kvar. Sex år senare fick de Nobelpriset i fysik för upptäckten.' },
      { type: 'p', html: 'Egenskaperna är extrema åt flera håll samtidigt. Grafen är starkare än stål i förhållande till sin vikt, leder ström och värme utmärkt och är nästan genomskinligt. För fysiker är det dessutom en ovanligt ren lekplats: elektronerna kan bara röra sig i två riktningar, de rör sig ovanligt obehindrat, och lägger man två lager på varandra går materialets egenskaper att styra med en pålagd spänning. Därför används grafen ofta som provbit när man vill studera hur elektroner beter sig kollektivt.' }
    ]
  },
  {
    id: 'neutronstjarna',
    term: 'Neutronstjärna',
    former: ['neutronstjärna', 'neutronstjärnan', 'neutronstjärnor', 'neutronstjärnorna'],
    kort: 'Den hoppressade kärna som blir kvar när en tung stjärna exploderat. Den väger mer än solen men är bara ett par mil bred, vilket gör den till det tätaste föremål som finns utan att vara ett svart hål.',
    relaterade: ['supernova', 'magnetar', 'svart-hal', 'pulsar'],
    body: [
      { type: 'p', html: 'En stjärna håller ihop genom en dragkamp: gravitationen drar allt inåt, medan trycket från fusionen i mitten trycker utåt. När bränslet tar slut i en stjärna som väger mer än ungefär åtta gånger solen upphör mottrycket på några sekunder, och kärnan faller ihop. De yttre lagren studsar ut i en supernova. Det som ligger kvar i mitten är en neutronstjärna.' },
      { type: 'p', html: 'Sammanpressningen är svår att ta in. Ungefär en och en halv solmassa hamnar i en kula som är omkring två mil tvärs över — ungefär en storstads bredd. Materialet är så tätt att atomerna inte längre finns kvar som atomer: elektronerna har tryckts in i protonerna, och kvar är i huvudsak neutroner tätt packade som i en enda jättelik atomkärna. En tesked av materialet skulle väga ett par miljarder ton. Ytans gravitation är hundratals miljarder gånger starkare än jordens.' },
      { type: 'p', html: 'Kollapsen bevarar två saker från den ursprungliga stjärnan: rotationen och magnetfältet, båda hopträngda till en mycket mindre kropp. Därför snurrar en nyfödd neutronstjärna ofta flera varv i sekunden, och den har ett magnetfält miljardtals gånger starkare än solens. Sitter magnetaxeln snett kan strålningen svepa förbi jorden som ljuset från en fyr, och då kallas stjärnan pulsar. De upptäcktes 1967 av Jocelyn Bell Burnell, som först skämtsamt märkte signalen ”LGM-1” — för ”little green men”, innan det stod klart att den kom från en roterande stjärnrest.' }
    ]
  },
  {
    id: 'magnetar',
    term: 'Magnetar',
    former: ['magnetar', 'magnetaren', 'magnetarer', 'magnetarerna'],
    kort: 'En sällsynt sorts neutronstjärna med det starkaste magnetfält som är känt i universum, tusen gånger kraftigare än hos vanliga neutronstjärnor. Fältet är så starkt att det spräcker stjärnans skorpa och driver våldsamma strålningsutbrott.',
    relaterade: ['neutronstjarna', 'gammastralning', 'polarisation'],
    body: [
      { type: 'p', html: 'Av alla neutronstjärnor som är kända är ett par dussin av ett eget slag. De snurrar långsammare än de andra, några sekunder per varv i stället för bråkdelar av en sekund, och de bromsar in ovanligt snabbt. Förklaringen är deras magnetfält, som är omkring tusen gånger starkare än hos en vanlig neutronstjärna. Sådana stjärnor kallas magnetarer.' },
      { type: 'p', html: 'Fältstyrkan är svår att jämföra med något i vardagen. En kylskåpsmagnet ligger på några hundradels tesla och en sjukhusmagnetkamera på några tesla, medan en magnetars yta kan nå tiotals miljarder tesla. Ett fält av den storleken är inte längre bara starkt, utan börjar förändra fysiken omkring sig: atomer dras ut till tunna spolar, och till och med det tomma rummet får optiska egenskaper det annars inte har.' },
      { type: 'p', html: 'Fältet är också stjärnans undergång. Det är inte i jämvikt utan omorganiserar sig ryckvis, och när det gör det spricker den stenhårda skorpan och energi frigörs i utbrott av röntgen- och gammastrålning. Ett enda sådant utbrott kan på en tiondels sekund stråla ut mer energi än solen gör på hundratusen år; ett utbrott år 2004 var starkt nog att märkbart störa jordens övre atmosfär, trots att källan låg femtiotusen ljusår bort. Eftersom fältet tär på sig självt varar magnetarstadiet bara i storleksordningen tiotusen år, varefter stjärnan lugnar ner sig till en vanlig neutronstjärna.' }
    ]
  },
  {
    id: 'ballistiska-fotoner',
    term: 'Ballistiska fotoner',
    former: ['ballistiska fotoner', 'ballistiska fotonerna', 'ballistisk foton', 'ballistiska fotonen', 'ballistisk', 'ballistiska'],
    kort: 'De ljuspartiklar som tar sig rakt igenom ett grumligt material utan att studsa mot något på vägen. De är få, men de är de enda som bär med sig en skarp bild av vad som fanns bakom.',
    relaterade: ['fyrvagsblandning'],
    body: [
      { type: 'p', html: 'Lys med en ficklampa mot handflatan i mörker och fingrarna glöder rött. Ljuset tar sig alltså igenom, men bilden av lampan är borta. Förklaringen är att nästan varje ljuspartikel har krockat med tusentals celler och bytt riktning om och om igen, ungefär som en biljardboll på ett bord fullt av andra bollar. Ett sådant ljus kallas diffust: det säger att något lyser, men inte vad.' },
      { type: 'p', html: 'En liten andel av ljuset klarar sig ändå fram utan en enda krock. De partiklarna kallas ballistiska, efter en kula som går rakt fram, och de har kvar all information om riktningen de kom ifrån. Skulle man kunna plocka ut bara dem ur röran skulle bilden bli skarp igen. Problemet är att de kan vara färre än en på en miljon.' },
      { type: 'p', html: 'Det finns ändå ett sätt att skilja dem åt: tiden. Ljus rör sig med ändlig fart, så en omväg kostar tid. De ballistiska partiklarna gick den kortaste möjliga vägen och kommer därför fram först, medan de kringstudsande släpar efter med en biljondels sekund eller mer. Den som kan öppna och stänga en slutare tillräckligt fort får alltså med sig bilden men slipper suddet. Just den idén ligger bakom flera metoder för att avbilda genom dimma, mjölkiga vätskor och levande vävnad.' }
    ]
  },
  {
    id: 'epsilon-nara-noll',
    term: 'Epsilon-nära-noll',
    former: ['epsilon-nära-noll', 'epsilon nära noll', 'epsilon-nära-noll-material', 'epsilon-nära-noll-materialet'],
    kort: 'Ett tillstånd där ett material nästan inte alls svarar elektriskt på en ljusvåg av en viss våglängd. Materialet blir då ovanligt känsligt för starkt ljus, så att en ljusstråle kan styras med en annan.',
    relaterade: ['ballistiska-fotoner', 'fyrvagsblandning', 'metamaterial', 'permittivitet'],
    body: [
      { type: 'p', html: 'Hur ett material påverkar ljus beskrivs av dess permittivitet, som brukar betecknas med den grekiska bokstaven epsilon. Storheten talar om hur starkt materialets elektroner förskjuts av ljusvågens elektriska fält. I glas och vatten är den ordentligt större än noll, och ljuset saktar ner och bryts på det välkända sättet.' },
      { type: 'p', html: 'I vissa material passerar permittiviteten genom noll vid en bestämd våglängd. Det gäller framför allt genomskinliga metalloxider som leder ström, till exempel indiumtennoxid, där gränsen ligger i det nära infraröda området. Där svarar materialet knappt alls elektriskt på ljuset, och de vanliga tumreglerna slutar gälla: vågen får en mycket lång våglängd inuti materialet och fasen ändras nästan inte alls när ljuset tar sig igenom.' },
      { type: 'p', html: 'Det intressanta är vad som händer när ljuset är starkt. Nära den här punkten blir materialets svar kraftigt olinjärt, alltså inte längre proportionellt mot ljusets styrka. En intensiv laserpuls kan då ändra materialets optiska egenskaper på några femtosekunder, och en annan stråle som passerar samtidigt påverkas. Man kan alltså styra ljus med ljus, i ett skikt som bara är några hundra nanometer tjockt. Egenskapen används i försök med extremt snabba optiska omkopplare, frekvensomvandling och avbildning genom grumliga material.' }
    ]
  },
  {
    id: 'fyrvagsblandning',
    term: 'Fyrvågsblandning',
    former: ['fyrvågsblandning', 'fyrvågsblandningen', 'olinjär optik', 'olinjära optiken'],
    kort: 'En optisk process där tre ljusvågor växelverkar i ett material och tillsammans skapar en fjärde våg med en ny frekvens. Den fungerar bara när ljuset är mycket starkt.',
    relaterade: ['epsilon-nara-noll', 'ballistiska-fotoner'],
    body: [
      { type: 'p', html: 'Två ljusstrålar som korsar varandra i luft går rakt igenom varandra utan att märka något. Ljus växelverkar nämligen inte med ljus. Men inne i ett material kan strålarna påverka varandra indirekt: den ena strålen rubbar materialets elektroner, och den andra strålen känner av att materialet har ändrat sig. Vid vanliga ljusstyrkor är effekten försvinnande liten, men i en kort och intensiv laserpuls blir den mätbar. Området kallas olinjär optik.' },
      { type: 'p', html: 'Fyrvågsblandning är ett av de tydligaste exemplen. Tre ljusvågor växelverkar i materialet och skapar tillsammans en fjärde. Energin bevaras hela tiden, så den nya vågens fotonenergi är summan eller skillnaden av de andras. Läggs tre lika stora fotonenergier ihop får den nya fotonen tre gånger så hög frekvens, vilket betyder en tredjedel så lång våglängd: infrarött ljus kan på det sättet komma ut som synligt grönt.' },
      { type: 'p', html: 'Eftersom processen kräver att alla vågorna finns på samma ställe samtidigt fungerar den också som ett tidtagarur. Skickar man in en styrpuls som varar hundra femtosekunder blir den nya vågen till bara under de hundra femtosekunderna, och ingenting annat som passerar materialet syns. Fyrvågsblandning används därför både för att skapa nya laserfärger, för att förstärka signaler i optiska fibrer och som ultrasnabb slutare.' }
    ]
  },
  {
    id: 'lidar',
    term: 'Lidar',
    former: ['lidar', 'lidarn', 'lidarsystem', 'lidarsystemet', 'lidarsystemen'],
    kort: 'En avståndsmätare som skickar ut korta laserpulser och tar tid på ekot. Den bygger upp en tredimensionell karta av omgivningen, punkt för punkt.',
    relaterade: ['ballistiska-fotoner'],
    body: [
      { type: 'p', html: 'Namnet är bildat efter radar, men i stället för radiovågor används ljus. En lidar skickar i väg en mycket kort laserpuls, väntar på att den ska studsa mot något och komma tillbaka, och mäter hur lång tid det tog. Eftersom ljusets fart är känd ger tiden avståndet direkt: ljuset hinner ungefär 30&nbsp;cm på en miljarddels sekund, så en tur och retur på en miljarddels sekund betyder att föremålet står 15&nbsp;cm bort.' },
      { type: 'p', html: 'Genom att svepa strålen över omgivningen, eller skicka ut tusentals strålar samtidigt, byggs ett moln av mätpunkter upp — en tredimensionell bild av allt inom räckhåll. Självkörande fordon använder det för att se var bilar och gångtrafikanter finns, arkeologer för att hitta byggnader under tät skog, och satelliter för att mäta isarnas tjocklek på några centimeter när.' },
      { type: 'p', html: 'Den stora svagheten är dimma, snöfall och damm. Då studsar pulsen mot droppar redan på vägen ut, ekot dränks i det spridda ljuset och räckvidden faller kraftigt. Att skilja det ljus som verkligen kom från målet från allt annat är därför ett av de mest aktiva forskningsområdena kring tekniken.' }
    ]
  },
  {
    id: 'vakuumdubbelbrytning',
    term: 'Vakuumdubbelbrytning',
    former: ['vakuumdubbelbrytning', 'vakuumdubbelbrytningen', 'kritiska fältstyrkan', 'kritisk fältstyrka', 'vakuumresonans', 'vakuumresonansen'],
    kort: 'Kvantfysikens förutsägelse att ett mycket starkt magnetfält gör tomrummet till ett optiskt material, som bryter ljus olika mycket beroende på hur ljusvågen svänger. Effekten förutsades 1936 och har aldrig kunnat framställas i ett laboratorium.',
    relaterade: ['kvantelektrodynamik', 'polarisation', 'magnetar', 'dubbelbrytning'],
    body: [
      { type: 'p', html: 'Vissa kristaller, som kalcit, har olika brytningsförmåga åt olika håll. Lägger man en kalcitbit över en textrad ser man två rader i stället för en, eftersom ljus som svänger i den ena riktningen bryts annorlunda än ljus som svänger i den andra. Egenskapen kallas dubbelbrytning, och den kräver normalt ett material med en inre ordning — atomer som sitter uppradade åt ett bestämt håll.' },
      { type: 'p', html: 'Enligt kvantelektrodynamiken kan även ett tomrum få en sådan ordning. Vakuum är nämligen inte stilla: par av elektroner och positroner uppstår hela tiden, existerar en ofattbart kort stund och försvinner igen. Vanligtvis märks de inte alls. Men i ett tillräckligt starkt magnetfält hinner paren rikta in sig efter fältet innan de slocknar, och då har tomrummet en riktning. Ljus som svänger längs fältet möter något annat än ljus som svänger tvärs över det, och de två går fram olika fort. Werner Heisenberg och Hans Euler räknade ut detta 1936.' },
      { type: 'p', html: 'Problemet är hur starkt fältet måste vara. Effekten blir påtaglig först i närheten av den kritiska fältstyrkan, ungefär fyra miljarder tesla — omkring hundra miljoner gånger mer än de kraftigaste magneter som byggts på jorden. Laboratorieförsök försöker i stället samla ihop en försvinnande liten effekt genom att skicka laserljus fram och tillbaka tusentals gånger genom en magnet, men signalen har hittills varit för svag. Därför riktas hoppet mot magnetarer, vars ytfält ligger flera gånger över den kritiska gränsen och som därmed är de enda kända platserna där fenomenet borde vara tydligt.' }
    ]
  },
  {
    id: 'kvantprick',
    term: 'Kvantprick',
    former: ['kvantprick', 'kvantpricken', 'kvantprickar', 'kvantprickarna', 'kvantpricksskärm', 'kvantpricksskärmar'],
    kort: 'En kristall så liten att elektronerna inuti den bara får ha vissa bestämda energier. Storleken bestämmer då vilken färg pricken kan absorbera och sända ut.',
    relaterade: ['nanoskala', 'kvantmekanik'],
    body: [
      { type: 'p', html: 'En kvantprick är en kristall av halvledarmaterial med en diameter på några nanometer — så liten att den rymmer kanske några tusen atomer. Vid den storleken får elektronerna inuti inte längre röra sig fritt. De är instängda på alla håll, ungefär som en boll i en mycket liten låda, och en instängd partikel kan bara ha vissa bestämda energier. Kvantpricken beter sig därför mer som en jättelik konstgjord atom än som en bit vanligt material.' },
      { type: 'p', html: 'Det praktiska med saken är att avstånden mellan de tillåtna energierna beror på hur stor lådan är. Krymper pricken flyttas nivåerna längre isär, och då krävs mer energi — alltså kortare våglängd — för att lyfta en elektron. Samma ämne kan på så vis göras att lysa rött, grönt eller blått enbart genom att prickarna tillverkas i olika storlek. Färgen sitter i geometrin, inte i kemin, vilket är ovanligt.' },
      { type: 'p', html: 'Kvantprickar sitter i dag i tv-apparater och datorskärmar, där de ger renare och mättade färger än vanliga vita lysdioder med filter. De används också som lysande markörer i biologiska prov, i solceller och i infraröda detektorer, där prickar av till exempel kvicksilvertellurid kan ställas in på att fånga just den våglängd man är ute efter. Nobelpriset i kemi 2023 gick till upptäckten och framställningen av dem.' }
    ]
  },
  {
    id: 'uppkonvertering',
    term: 'Uppkonvertering',
    former: ['uppkonvertering', 'uppkonverteringen', 'uppkonvertera', 'uppkonverterar', 'uppkonverterad', 'uppkonverterat', 'uppkonverterare'],
    kort: 'Att göra om ljus med låg fotonenergi till ljus med högre, till exempel infrarött till synligt. Den extra energin måste alltid komma någonstans ifrån.',
    relaterade: ['kvantprick', 'exciterat-tillstand'],
    body: [
      { type: 'p', html: 'Ljus kommer i paket, och varje paket bär en bestämd energi som hänger ihop med våglängden: ju längre våg, desto mindre energi per foton. Infrarött ljus har därför för klena fotoner för att synas, hur mycket av det som än strömmar in. Uppkonvertering är samlingsnamnet på knep som gör om sådana svaga fotoner till kraftigare, kortvågigare fotoner som ögat eller en billig kiselsensor kan uppfatta.' },
      { type: 'p', html: 'Energi kan inte skapas ur ingenting, så räkenskapen måste gå ihop. I ett rent optiskt fall får ett material ta emot två eller tre svaga fotoner och skicka ut en enda kraftig i stället — antalet minskar medan den samlade energin bevaras. I en elektrisk uppkonverterare är det i stället en pålagd spänning som betalar för det utsända ljuset, och den infraröda fotonen fungerar bara som avtryckare som avgör var och när ljuset ska tändas.' },
      { type: 'p', html: 'Verkningsgraden är nästan alltid det svåra: bara en liten andel av de infraröda fotonerna resulterar i en synlig. Ändå är tekniken lockande, eftersom den flyttar informationen till våglängder där detektorer är billiga och känsliga. Den prövas i mörkerseende, i bildgivare för värmestrålning och i solceller, där sådant ljus som annars passerar rakt igenom skulle kunna lyftas upp till en energi cellen faktiskt kan ta vara på.' }
    ]
  },
  {
    id: 'kvark-gluonplasma',
    term: 'Kvark-gluonplasma',
    former: ['kvark-gluonplasma', 'kvark-gluonplasman', 'kvark-gluonplasmat', 'kvarkgluonplasma', 'kvarkgluonplasman', 'urmateria', 'urmaterien'],
    kort: 'Ett materietillstånd så hett och tätt att kvarkarna och gluonerna inte längre sitter fast inuti varsin proton eller neutron, utan rör sig fritt om varandra. Universum bestod av det under sina första miljondels sekunder.',
    relaterade: ['standardmodellen', 'stark-vaxelverkan', 'plasma', 'baryon'],
    body: [
      { type: 'p', html: 'Under vanliga förhållanden kommer en kvark aldrig loss. Kraften mellan två kvarkar avtar nämligen inte med avståndet utan är i stort sett konstant, som ett gummiband, så ju längre isär man drar dem desto mer energi krävs. Till slut blir energin så stor att ett nytt kvarkpar bildas ur den, och man står där med två partiklar i stället för en lös kvark. Kvarkarna är därför alltid inlåsta, tre och tre i protoner och neutroner eller två och två i lättare partiklar.' },
      { type: 'p', html: 'Låsningen går ändå att bryta, men bara genom att angripa hela klumpen på en gång. Pressas materia ihop tillräckligt hårt och värms upp tillräckligt mycket börjar kärnpartiklarna överlappa varandra, och då blir det meningslöst att fråga vilken proton en viss kvark tillhör. Kvar blir en gemensam soppa av kvarkar och gluoner: en kvark-gluonplasma. Namnet plasma används för att tillståndet liknar en vanlig plasma, där elektronerna slitits loss från atomerna — här är det kvarkarna som slitits loss från kärnpartiklarna.' },
      { type: 'p', html: 'Universum var fyllt av kvark-gluonplasma under sina allra första miljondels sekunder, innan det svalnade tillräckligt för att protoner och neutroner skulle kunna bildas. I dag återskapas tillståndet i partikelacceleratorer genom att atomkärnor skjuts mot varandra i nästan ljusets hastighet. Droppen som bildas är mindre än en atomkärna och faller sönder nästan omedelbart, så den kan aldrig observeras direkt — allt man har att gå på är de tusentals partiklar som slungas ut, och riktningarna de flyger i. Mätningarna visar att plasman inte alls beter sig som en gas utan flyter som en vätska, dessutom med den lägsta inre friktion som är känd i naturen.' }
    ]
  },
  {
    id: 'jet-partikelskur',
    term: 'Jetar',
    former: ['jetar', 'jetarna', 'jetpar', 'jetparet', 'jetparen'],
    kort: 'Smala skurar av partiklar som flyger åt samma håll ut från en kollision i en partikelaccelerator. En sådan skur, en jet, bildas när en enda kvark eller gluon slungas ut med mycket hög energi.',
    relaterade: ['jetslackning', 'kvark', 'gluon', 'partikelaccelerator'],
    body: [
      { type: 'p', html: 'När två protoner eller två atomkärnor krockar i nästan ljusets hastighet händer det ibland att en kvark i den ena träffar en kvark eller gluon i den andra nästan rakt på. De två partiklarna studsar då isär åt motsatta håll med väldigt hög energi. Eftersom rörelsemängden ska bevaras flyger de nästan alltid ut åt var sitt håll, rygg mot rygg.' },
      { type: 'p', html: 'En kvark kan ändå aldrig ta sig ut ensam. Kraften mellan kvarkar avtar inte när de dras isär, så när den utslungade kvarken försöker lämna sina grannar går det i stället åt energi till att skapa nya kvarkar och antikvarkar. De slår sig ihop till vanliga partiklar som pioner och protoner. Det som når detektorn är därför inte en kvark, utan en smal kon med kanske tio eller tjugo partiklar som alla rör sig ungefär åt samma håll. Det är den konen som kallas en jet.' },
      { type: 'p', html: 'Genom att mäta energin och riktningen hos alla partiklar i en jet kan forskarna räkna baklänges och ta reda på vad den ursprungliga kvarken eller gluonen hade för energi. Jetar används därför överallt i partikelfysiken: för att leta efter nya partiklar, för att mäta den starka kraften och för att undersöka vad som händer när en jet måste ta sig igenom het kärnmateria på vägen ut.' }
    ]
  },
  {
    id: 'jetslackning',
    term: 'Jetsläckning',
    former: ['jetsläckning', 'jetsläckningen'],
    kort: 'Att en partikelskur (jet) tappar energi när den måste ta sig igenom en kvark-gluonplasma. Det är ett av de tydligaste tecknen på att en sådan plasma har bildats.',
    relaterade: ['jet-partikelskur', 'kvark-gluonplasma', 'elliptiskt-flode'],
    body: [
      { type: 'p', html: 'När två atomkärnor krockar rakt på varandra i en partikelaccelerator kan det bildas en pytteliten droppe av kvark-gluonplasma, mindre än en atomkärna. Ibland bildas samtidigt två jetar, smala skurar av partiklar som flyger ut åt motsatta håll. Startar jetparet nära kanten av droppen slipper den ena jeten ut nästan direkt, medan den andra måste ta sig igenom hela droppen.' },
      { type: 'p', html: 'På vägen genom plasman krockar jeten med kvarkar och gluoner och tappar energi, ungefär som en kula som skjuts genom vatten bromsas av motståndet. Forskarna ser det som att det kommer ut färre partiklar med hög energi på den ena sidan än på den andra. Effekten kallas jetsläckning, efter engelskans <em>jet quenching</em>.' },
      { type: 'p', html: 'Jetsläckning sågs första gången i krockar mellan guldkärnor vid acceleratorn RHIC i USA i början av 2000-talet, och har sedan dess mätts noga i krockar mellan blykärnor vid LHC i Europa. Den stora frågan i dag är hur små och hur energifattiga krockarna kan vara och ändå ge upphov till effekten. Därför har forskarna börjat krocka mindre kärnor, som syre och neon.' }
    ]
  },
  {
    id: 'elliptiskt-flode',
    term: 'Elliptiskt flöde',
    former: ['elliptiskt flöde', 'elliptiska flödet', 'anisotropt flöde', 'anisotropa flödet', 'triangulärt flöde', 'triangulära flödet'],
    kort: 'Ett mått på hur ojämnt partiklarna sprutas ut åt olika håll efter en kollision mellan två atomkärnor. Ojämnheten visar att materien som bildades flöt som en vätska — och vilken form krocken hade.',
    relaterade: ['kvark-gluonplasma', 'partikelaccelerator'],
    body: [
      { type: 'p', html: 'När två atomkärnor träffar varandra snett är det bara en del av dem som möts. Överlappet blir format som en mandel: brett åt ett håll, smalt åt det andra. Vad som händer sedan beror helt på vad materien i mitten är för något. Är den ett moln av partiklar som far rakt fram utan att bry sig om varandra, spelar formen ingen roll — då flyger lika många partiklar åt alla håll.' },
      { type: 'p', html: 'Är materien i stället en sammanhängande vätska uppstår ett tryck, och trycket faller snabbast där vägen ut är kortast. Fler partiklar slungas därför ut åt mandelns smala håll än åt det breda. Skillnaden mäts som ett tal, och eftersom mönstret har två motsatta riktningar kallas det elliptiskt flöde och betecknas <em>v</em><sub>2</sub>. Motsvarande tal för ett tresidigt mönster kallas triangulärt flöde, <em>v</em><sub>3</sub>, och kommer av att kärnpartiklarna aldrig ligger helt jämnt fördelade utan ger krocken små slumpmässiga ojämnheter.' },
      { type: 'p', html: 'Måttet har blivit ett av de viktigaste verktygen i studiet av heta kärnkollisioner, av två skäl. Ett starkt flöde är i sig ett tecken på att en vätska bildats. Och eftersom mönstret formas av krockens geometri går det att vända på resonemanget och läsa av något om själva kärnorna: en avlång kärna ger en plattare mandel än en rund, och alltså ett kraftigare flöde.' }
    ]
  },
  {
    id: 'triboelektricitet',
    term: 'Triboelektricitet',
    former: ['triboelektricitet', 'triboelektriciteten', 'triboelektrisk', 'triboelektriska', 'triboelektriskt', 'triboelektrisk uppladdning', 'kontaktuppladdning', 'kontaktuppladdningen', 'friktionselektricitet', 'friktionselektriciteten'],
    kort: 'Den laddning som uppstår när två ytor rörs vid eller gnids mot varandra och sedan skiljs åt. Det är den som får en ballong att fastna i taket och håret att resa sig efter en tröja i ylle.',
    relaterade: ['kondensator'],
    body: [
      { type: 'p', html: 'Dra av dig en fleecetröja i mörker, så kan du se små gnistor och höra det spraka. När två ytor nuddar varandra flyttas lite laddning från den ena till den andra, och när de dras isär blir den kvar: den ena ytan blir positiv, den andra negativ. Ordet kommer från grekiskans <em>tribein</em>, att gnida. Att gnida hjälper eftersom ytorna då får fler kontaktpunkter, men det är själva kontakten som laddar.' },
      { type: 'p', html: 'För metaller går det att förklara ganska enkelt. Olika metaller håller olika hårt i sina elektroner, och när två metaller rör vid varandra vandrar elektroner till den som håller hårdast. För isolatorer som plast, glas och gummi är det svårare. Där kan det vara elektroner som flyttar sig, men också joner, molekylbitar som slits loss eller små mängder material som fastnar på den andra ytan, och forskarna är inte överens om vad som väger tyngst. Det märkligaste är att två bitar av exakt samma plast också laddas, den ena positivt och den andra negativt.' },
      { type: 'p', html: 'Fenomenet är mer än en kul effekt. Blixtar i askmoln från vulkanutbrott kommer av att askkorn krockar och laddas upp. I fabriker kan laddat pulver eller mjöl ge gnistor som antänder dammet, och därför jordas maskiner och rör. Samtidigt används effekten med flit: i en bandgenerator laddas ett gummiband genom kontakt med en rulle, och i laserskrivare laddas tonerpulvret upp genom kontakt så att det fastnar där det ska på papperet.' }
    ]
  },
  {
    id: 'kondensator',
    term: 'Kondensator',
    former: ['kondensator', 'kondensatorn', 'kondensatorer', 'kondensatorerna', 'plattkondensator', 'plattkondensatorn'],
    kort: 'En komponent som lagrar elektrisk laddning, i sin enklaste form två metallplattor med ett tunt isolerande skikt emellan. Ju mer laddning den har fått, desto svårare blir det att få in mer.',
    relaterade: ['triboelektricitet'],
    body: [
      { type: 'p', html: 'En kondensator är i grunden två ledande plattor som inte rör vid varandra. Kopplar man den till ett batteri drar batteriet elektroner från den ena plattan och trycker över dem till den andra. Den ena plattan blir positiv, den andra lika mycket negativ, och mellan dem uppstår ett elektriskt fält och en spänning. Kopplar man sedan bort batteriet ligger laddningen kvar, redo att användas, ungefär som vatten i en vattenreservoar.' },
      { type: 'p', html: 'Det intressanta är hur uppladdningen går till. I början strömmar laddningen in snabbt. Men ju mer laddning plattorna har fått, desto större blir spänningen över kondensatorn, och den spänningen motverkar batteriets. Strömmen blir därför allt svagare, och laddningen närmar sig ett tak utan att någonsin riktigt nå det. Kurvan beskrivs med en exponentialfunktion och en tidskonstant, som anger hur snabbt det går: efter en tidskonstant har kondensatorn fått omkring 63&nbsp;procent av sin slutliga laddning, och efter fem tidskonstanter är den i praktiken full.' },
      { type: 'p', html: 'Kondensatorer finns i nästan all elektronik. Blixten i en kamera laddar en kondensator och tömmer den på en tusendels sekund, nätaggregat använder dem för att jämna ut spänningen, och pekskärmar känner av fingret genom att det ändrar hur mycket laddning små kondensatorer i skärmen rymmer. Samma matematik dyker också upp i helt andra sammanhang där något fylls på allt långsammare ju fullare det blir.' }
    ]
  },
  {
    id: 'akustisk-levitation',
    term: 'Akustisk levitation',
    former: ['akustisk levitation', 'akustiska levitationen', 'levitation', 'levitationen', 'akustisk levitator', 'akustiska levitatorn', 'levitator', 'levitatorn', 'levitatorer'],
    kort: 'Att hålla ett litet föremål svävande fritt i luften med hjälp av mycket starkt ljud, oftast ultraljud. Kraften kommer av att ljudtrycket är olika stort på föremålets olika sidor.',
    relaterade: ['besselstrale'],
    body: [
      { type: 'p', html: 'Ljud är tryckvariationer. När en ljudvåg passerar pressas luften omväxlande ihop och tunnas ut, och ett föremål som ligger i vägen får därför lite olika tryck på olika sidor. I vardagens ljudstyrkor är skillnaden alldeles för liten för att märkas. Skruvas ljudet upp tillräckligt mycket blir den däremot stor nog att bära ett litet och lätt föremål rakt upp mot tyngdkraften.' },
      { type: 'p', html: 'Det svåra är inte att lyfta något, utan att få det att stanna. Lösningen är nästan alltid en stående våg: två ljudvågor som möts från motsatta håll bildar ett mönster som står stilla i luften, med ställen där trycket svänger häftigt och ställen där det knappt ändras alls. De stillsamma ställena kallas tryckknutar, och ett litet föremål som glider åt sidan knuffas tillbaka in i knuten av trycket runt omkring. Knutarna ligger på ett halvt våglängdsavstånd från varandra, vilket med vanligt 40&nbsp;kHz-ultraljud blir drygt fyra millimeter. Därför ser man ibland flera droppar sväva i en lodrät rad, en i varje knut.' },
      { type: 'p', html: 'Nyttan ligger i att provet aldrig rör vid någonting. En droppe i ett provrör kan förorenas av glaset och börjar gärna kristallisera från kärlets yta, medan en droppe som svävar fritt bara har luft omkring sig. Metoden används därför för att studera hur ämnen kristalliserar, torkar och blandas, och den fungerar bara på små och lätta föremål: millimeterstora droppar, korn och flagor. En kaffekopp går inte att lyfta med ljud.' }
    ]
  },
  {
    id: 'besselstrale',
    term: 'Besselstråle',
    former: ['besselstråle', 'besselstrålen', 'besselstrålar', 'besselstrålarna'],
    kort: 'En stråle av ljus eller ljud som behåller sin bredd i stället för att spridas ut, och som dessutom sluter sig igen bakom ett hinder. Den byggs upp av vågor som kommer in snett från alla håll och möts längs en gemensam mittlinje.',
    relaterade: ['akustisk-levitation'],
    body: [
      { type: 'p', html: 'En vanlig stråle breder ut sig. Ficklampans ljuskägla blir bredare och svagare ju längre bort man lyser, och detsamma gäller ljud från en högtalare. Orsaken är diffraktion: en våg som pressas ihop i sidled får oundvikligen betala för det med att sprida sig framåt.' },
      { type: 'p', html: 'En besselstråle kringgår problemet genom att aldrig vara ihoppressad från början. Den byggs i stället av vågor som färdas snett inåt från alla håll, längs ytan av en kon, och som möts längs konens mittlinje. Där förstärker de varandra och bildar en smal, intensiv kärna, omgiven av allt svagare ringar. Eftersom mittlinjen hela tiden matas med nytt tillskott från sidorna behåller kärnan sin bredd sträcka efter sträcka, i stället för att tunnas ut. Mönstret av ringar beskrivs matematiskt av en så kallad besselfunktion, uppkallad efter den tyske astronomen och matematikern Friedrich Bessel, och det är därifrån namnet kommer.' },
      { type: 'p', html: 'Samma egenskap ger strålen ett andra kännetecken: den läker. Ställer man ett litet hinder mitt i kärnan skuggas visserligen mittlinjen strax bakom hindret, men lite längre fram har vågorna från sidorna hunnit fylla på igen och strålen ser ut som förut. Perfekta besselstrålar skulle kräva oändligt mycket effekt och finns bara på papperet, men goda efterlikningar går att göra över begränsade sträckor, och de används i dag i allt från laserbearbetning och mikroskopi till att flytta små föremål med ultraljud.' }
    ]
  },
  {
    id: 'aerogel',
    term: 'Aerogel',
    former: ['aerogel', 'aerogelen', 'aerogeler', 'kiselaerogel', 'kiselaerogelen'],
    kort: 'Ett fast material som till största delen består av luft, framställt genom att vätskan i en gel byts mot gas utan att strukturen faller ihop. Det är bland de lättaste fasta ämnen som finns.',
    relaterade: [],
    body: [
      { type: 'p', html: 'En gel är ett finmaskigt nätverk av fast material med vätska i alla hålrum, ungefär som gelé. Låter man vätskan avdunsta på vanligt sätt drar ytspänningen ihop nätverket och kvar blir en hopsjunken klump. Knepet bakom aerogel är att få bort vätskan utan att den någonsin bildar en yta som kan dra: materialet torkas under högt tryck, i ett tillstånd där gränsen mellan vätska och gas inte längre finns. Då står nätverket kvar precis som det var, med luft i stället för vätska i hålrummen.' },
      { type: 'p', html: 'Resultatet blir ett fast ämne som till 90–99&nbsp;procent består av luft. Den vanligaste sorten görs av kiseldioxid, samma ämne som glas, och väger några tiotals kilogram per kubikmeter — bara ett trettiotal gånger mer än luften själv. En bit ser ut som ett fruset rökmoln och känns nästan viktlös i handen, men bär ändå långt mer än sin egen tyngd.' },
      { type: 'p', html: 'Eftersom hålrummen är mindre än sträckan en luftmolekyl hinner färdas mellan två krockar leds värme mycket dåligt genom materialet, och aerogel är därför ett av de bästa isolermaterial som finns. Det har använts i rymdsonder för att fånga upp stoftkorn utan att de brinner upp, som isolering i marsfordon, och i byggnader där tunna väggar ändå ska hålla värmen kvar.' },
      { type: 'image', src: 'begrepp/bilder/aerogel.jpg', alt: 'En röd blomma ligger på en tunn, blåaktigt genomskinlig skiva, och under skivan brinner en blå gaslåga.', caption: 'En blomma på en skiva aerogel, med en gaslåga rakt under. Aerogelen leder så lite värme att blomman klarar sig. Bilden kommer från NASA, som använde aerogel för att fånga stoft från en komet med sonden Stardust.', credit: 'Foto: NASA/JPL (public domain), via Wikimedia Commons' }
    ]
  },
  {
    id: 'parametrisk-resonans',
    term: 'Parametrisk resonans',
    former: ['parametrisk resonans', 'parametriska resonansen', 'parametriskt driven', 'parametriskt drivna', 'parametrisk pendel', 'parametriska pendeln', 'parametrisk förstärkning'],
    kort: 'Att en svängning växer sig starkare därför att någon av systemets egna egenskaper ändras i takt med svängningen, i stället för att en yttre kraft knuffar på. Att pumpa en gunga är det vanligaste exemplet.',
    relaterade: [],
    body: [
      { type: 'p', html: 'Det finns två sätt att få en svängning att växa. Det ena är att knuffa: någon utifrån trycker på i rätt ögonblick, gång på gång. Det andra är att ändra själva systemet — dess längd, dess styvhet, dess tröghet — i takt med att det svänger. Det andra sättet kallas parametrisk resonans, eftersom det är en parameter i systemet som ändras och inte en yttre kraft som läggs till.' },
      { type: 'p', html: 'Gungan är skolexemplet. Den som står upp i gungan och reser sig när den passerar sitt lägsta läge drar sin egen tyngdpunkt närmare upphängningen, alltså kortar pendeln, just när kraften i kedjan är som störst. I vändläget, där farten är noll och kraften liten, sätter hon sig ner igen och förlänger pendeln. Arbetet som läggs in när kraften är stor är större än det som lämnas tillbaka när den är liten, och skillnaden blir ny energi i svängningen. Ingen har knuffat.' },
      { type: 'p', html: 'Ett kännetecken är takten. Vid en vanlig knuff ska knuffarna komma en gång per svängning, alltså med samma frekvens som svängningen. Vid parametrisk resonans ska parametern i stället ändras <em>två</em> gånger per svängning — en gång vid varje passage genom mittläget. Ett annat kännetecken är att det inte hjälper att börja: en gunga som står helt stilla går inte att pumpa i gång, eftersom det inte finns någon svängning att förstärka. Samma princip används bland annat i vissa förstärkare inom elektroniken och optiken, där ett svagt insignalsvar förstärks genom att ett medium ändras i takt med signalen.' }
    ]
  },
  {
    id: 'optimal-styrning',
    term: 'Optimal styrning',
    former: ['optimal styrning', 'optimala styrningen', 'styrteori', 'styrteorin', 'reglerteori', 'reglerteorin', 'optimal reglering', 'tidsoptimal', 'tidsoptimala'],
    kort: 'Grenen av matematiken som söker det allra bästa sättet att styra ett system över tid, till exempel den snabbaste vägen till ett mål när det finns gränser för vad styrningen får göra.',
    relaterade: [],
    body: [
      { type: 'p', html: 'Många problem handlar inte om ett enda val, utan om en följd av val som sträcker sig över tid. Hur ska en raket gasa för att nå omloppsbanan med minst bränsle? När ska ett tåg bromsa för att stanna mjukt men i tid? Hur ska en person i en gunga röra sig för att komma högst? I samtliga fall finns ett system som utvecklas enligt kända lagar, en styrsignal som får ändras löpande, och ett mått på vad som är bra. Att hitta den bästa styrsignalen kallas optimal styrning.' },
      { type: 'p', html: 'Det svåra är att gränserna nästan alltid är verkliga. Motorn har en maxeffekt, benen en högsta hastighet, bromsen en gräns. Utan sådana gränser blir svaret ofta orimligt: gasa oändligt hårt i ett oändligt kort ögonblick. Med dem blir lösningen i stället typiskt en växling mellan ytterlägen — full gas ett tag, sedan ingenting, sedan full broms. Sådana lösningar kallas bang-bang-styrning, och de är förvånansvärt vanliga.' },
      { type: 'p', html: 'En besläktad metod är förstärkningsinlärning, där ingen räknar ut svaret i förväg. I stället får en dator pröva sig fram om och om igen och belönas när det går bra, ungefär som ett barn lär sig gunga. De två angreppssätten leder ofta till samma strategi, och när de gör det är det ett gott tecken på att strategin verkligen är den bästa och inte bara den man råkade hitta.' }
    ]
  },
  {
    id: 'elektrisk-dipol',
    term: 'Elektrisk dipol',
    former: ['elektrisk dipol', 'elektriska dipoler', 'dipol', 'dipolen', 'dipoler', 'dipolerna', 'dipolmoment', 'dipolmomentet', 'dipolmomenten', 'dipolväxelverkan', 'elektriska dipolen'],
    kort: 'Ett föremål vars positiva och negativa laddning sitter en liten bit ifrån varandra, så att ena änden blir plusare och den andra minusare — utan att helheten är laddad.',
    relaterade: ['bose-einstein-kondensat', 'kvantdroppe'],
    body: [
      { type: 'p', html: 'En vattenmolekyl är utåt sett oladdad: den har lika många protoner som elektroner. Ändå beter den sig inte som något neutralt. Syreatomen drar elektronerna hårdare till sig än väteatomerna gör, så syreänden blir en aning negativ och väteänden en aning positiv. Molekylen har blivit en <em>elektrisk dipol</em> — en liten laddningsstav med plus i ena änden och minus i den andra.' },
      { type: 'p', html: 'Hur sned laddningsfördelningen är mäts med dipolmomentet. Det räknas ut som laddningens storlek gånger avståndet mellan tyngdpunkterna för plus- och minusladdningen, och anges ofta i enheten debye. Vatten ligger på ungefär 1,85&nbsp;debye. Molekyler byggda av två olika alkalimetaller, som natrium och rubidium, kan komma upp i det dubbla eller mer, eftersom elektronerna där dras påfallande snett.' },
      { type: 'p', html: 'Två dipoler känner av varandra på ett sätt som beror på hur de är vända. Ligger de i linje, plus mot minus, dras de ihop. Ligger de sida vid sida med samma ände åt samma håll, stöter de bort varandra. Kraften avtar snabbare med avståndet än kraften mellan två hela laddningar, men betydligt långsammare än de mycket kortväga krafterna mellan vanliga neutrala atomer, vilket gör dipolgaser till ett populärt verktyg när fysiker vill studera partiklar som påverkar varandra på långt håll.' },
      { type: 'fact', title: 'Dipoler i vardagen', items: [
        'Mikrovågsugnen värmer mat genom att vrida vattnets dipoler fram och tillbaka miljardtals gånger i sekunden.',
        'Att vatten löser salt beror på att vattendipolerna lägger sig runt varje jon och drar isär kristallen.',
        'En laddad ballong lyfter små pappersbitar därför att den först gör pappret till en dipol och sedan drar i den.'
      ] }
    ]
  },
  {
    id: 'kvantdroppe',
    term: 'Kvantdroppe',
    former: ['kvantdroppe', 'kvantdroppen', 'kvantdroppar', 'kvantdropparna'],
    kort: 'Ett moln av extremt kalla partiklar som håller ihop av sig självt, utan kärl och utan väggar, ungefär som en vattendroppe, fast en vanlig droppe är miljontals gånger tätare.',
    relaterade: ['bose-einstein-kondensat', 'elektrisk-dipol', 'superfluid'],
    body: [
      { type: 'p', html: 'En vattendroppe behåller sin form utan behållare. Molekylerna dras mot varandra och ytan drar ihop sig så långt den kan. En gas gör tvärtom: släpper man den fri breder den ut sig tills den fyller rummet. Under mycket speciella förhållanden kan ett ultrakallt gasmoln ändå bete sig som droppen — det håller ihop av sig självt när fällan som höll det stängs av. Ett sådant moln kallas kvantdroppe.' },
      { type: 'p', html: 'Att den inte faller ihop till en punkt är det märkliga. Dragningen mellan partiklarna vill pressa samman molnet, men kvantmekaniken sätter emot. Ju trängre partiklarna packas, desto mer osäker blir deras rörelsemängd, och det motsvarar en energi som stiger när volymen minskar. Det uppstår alltså ett inre mottryck som inte har något med värme att göra — det finns kvar också vid temperaturer nära den absoluta nollpunkten. Vid en viss storlek balanserar de två effekterna varandra, och droppen får en bestämd storlek.' },
      { type: 'p', html: 'Droppar av det här slaget har gjorts både av starkt magnetiska atomer och av molekyler med ett stort elektriskt dipolmoment. De är ofantligt mycket tunnare än vatten — tätheten kan vara mindre än en miljondel av luftens — men de har ändå en yta, en ytspänning och en form. Fysiker studerar dem för att de ligger i gränslandet mellan gas och vätska, där de vanliga formlerna för utspädda gaser inte längre gäller.' }
    ]
  },
  {
    id: 'forangningskylning',
    term: 'Förångningskylning',
    former: ['förångningskylning', 'förångningskylningen', 'förångningskyla', 'förångning', 'förångningen'],
    kort: 'Metoden att kyla något genom att låta de snabbaste partiklarna slippa ut. De som blir kvar har lägre medelenergi, alltså lägre temperatur.',
    relaterade: ['absoluta-nollpunkten', 'bose-einstein-kondensat'],
    body: [
      { type: 'p', html: 'Blås på en kopp hett kaffe och den svalnar. Skälet är inte främst att luften är sval, utan att de vattenmolekyler som råkar ha allra mest fart lämnar ytan och försvinner. Kvar i koppen blir de långsammare molekylerna, och eftersom temperatur är ett mått på medelrörelsen har kaffet blivit kallare. Samma sak händer när svetten avdunstar från huden.' },
      { type: 'p', html: 'Fysiker som arbetar med ultrakalla gaser använder exakt samma knep, fast med full kontroll. Atomerna eller molekylerna hålls i en fälla av laserljus eller magnetfält. Sedan sänks fällans kant, långsamt och i lagom takt, så att bara de energirikaste hinner klättra över och rymma. De som är kvar krockar med varandra och fördelar om energin, tills fördelningen åter är jämn men vid en lägre temperatur. Så upprepas det, steg för steg.' },
      { type: 'p', html: 'Priset är att provet krymper. Det är fullt normalt att bara någon procent av partiklarna finns kvar när slutmålet nåtts, men de som är kvar kan vara miljarddels grader från den absoluta nollpunkten — kallare än något som uppmätts naturligt någonstans. Metoden fungerar bara om partiklarna hinner krocka med varandra många gånger utan att gå förlorade på andra sätt, och det är just den balansen som gör steget särskilt svårt för molekyler, som lätt fastnar i varandra när de möts.' }
    ]
  },
  {
    id: 'lagrangepunkt',
    term: 'Lagrangepunkt',
    former: ['lagrangepunkt', 'lagrangepunkten', 'lagrangepunkter', 'lagrangepunkterna', 'librationspunkt', 'librationspunkten'],
    kort: 'En av fem platser i ett system med två stora himlakroppar där ett litet föremål kan följa med i banan utan att sacka efter eller rusa i förväg. Rymdteleskop parkeras ofta i den som ligger rakt bort från solen sett från jorden.',
    body: [
      { type: 'p', html: 'Ju längre från solen ett föremål går, desto svagare drar solen i det och desto längre tid tar ett varv. Jorden behöver ett år, Mars nästan två. Ett rymdskepp som placeras en bit utanför jordbanan borde därför halka efter jorden mer och mer. Men några särskilda platser är undantag: där ligger jorden så till att dess egen dragning läggs till (eller dras ifrån) solens med precis så mycket att varvet ändå tar ett år. Föremålet följer då med jorden runt solen som om det satt fast i den.' },
      { type: 'p', html: 'Sådana platser finns det fem av i varje system med två stora kroppar, och de brukar numreras L1 till L5. L1 ligger mellan solen och jorden, L2 rakt bakom jorden sett från solen, L3 på andra sidan solen, och L4 och L5 i själva jordbanan, en sjättedels varv före respektive efter jorden. De tre första är ostadiga som en kula på en sadel: minsta knuff åt sidan växer, så en farkost där måste tända motorerna med jämna mellanrum för att inte driva bort. L4 och L5 är i stället stabila, och i Jupiters L4 och L5 har det med tiden samlats tusentals asteroider, de så kallade trojanerna.' },
      { type: 'p', html: 'Punkterna är uppkallade efter Joseph-Louis Lagrange, som på 1770-talet räknade fram dem ur gravitationslagen. I dag är L2 i systemet sol–jord den populäraste adressen för rymdteleskop, drygt 1,5 miljoner kilometer från oss. Där ligger solen, jorden och månen åt samma håll, så ett enda solskydd räcker för att hålla allt varmt och lysande utanför synfältet. Teleskopen står inte exakt i punkten utan sveper runt den i en vid bana, bland annat för att slippa hamna i jordens skugga.' }
    ]
  },
  {
    id: 'magnon',
    term: 'Magnon',
    former: ['magnon', 'magnonen', 'magnoner', 'magnonerna', 'magnonik', 'magnoniken', 'magnonkrets', 'magnonkretsen', 'magnonkretsar', 'magnonforskning', 'magnonforskningen', 'magnondynamik', 'magnondynamiken', 'fyrmagnonspridning', 'fyrmagnonspridningen', 'magnonriktning', 'magnonriktningar'],
    kort: 'Den minsta portionen av en spinnvåg, alltså av en krusning som vandrar genom ett magnetiskt material. Ingen materia flyttar sig i vågen, bara atomernas magnetiska riktningar.',
    relaterade: ['spinnvag', 'spinn', 'fonon', 'altermagnetism', 'skyrmion'],
    body: [
      { type: 'p', html: 'Tänk dig en publik på en läktare där alla står vända åt samma håll. Om en person vrider sig lite åt sidan, och grannen följer efter, och grannens granne efter det, så vandrar en vridning längs raden. Ingen har bytt plats. Det som rör sig är riktningen. Så ser en spinnvåg ut i en magnet: varje atom bär en liten inbyggd magnet, ett spinn, och i ett magnetiskt material pekar de åt samma håll. Rubbas en av dem drar den med sig sina grannar, och rubbningen färdas vidare som en våg.' },
      { type: 'p', html: 'Kvantmekaniken tillåter inte att en sådan våg får hur lite energi som helst. Den kommer i bestämda portioner, precis som ljus kommer i fotoner, och portionen kallas magnon. En magnon har en våglängd och en riktning, och den flyttar rörelsemängdsmoment genom materialet — men ingen elektrisk laddning. Det låter som en detalj men är själva poängen: en ström av laddningar värmer alltid upp ledaren den passerar, medan en magnon inte gör det.' },
      { type: 'p', html: 'Just därför finns ett helt forskningsfält, magnonik, som försöker bygga kretsar där signalerna bärs av spinnvågor i stället för av elektrisk ström. Vågorna kan dessutom vara mycket korta, ner mot några tiotals nanometer, samtidigt som de svänger miljardtals gånger i sekunden. Det svåra är att mäta dem: ju kortare vågen är, desto sämre fungerar vanliga optiska metoder, eftersom ljusets egen våglängd då är många gånger längre än det man vill se.' }
    ]
  },
  {
    id: 'yttriumjarngranat',
    term: 'Yttriumjärngranat',
    former: ['yttriumjärngranat', 'yttriumjärngranaten', 'järngranat', 'järngranaten'],
    kort: 'Ett genomskinligt magnetiskt mineral som dämpar magnetiska svängningar sämre än något annat känt material. Därför används det i nästan alla försök med spinnvågor.',
    relaterade: ['magnon', 'spinn', 'gitter'],
    body: [
      { type: 'p', html: 'Yttriumjärngranat är ett konstgjort material med den kemiska formeln Y<sub>3</sub>Fe<sub>5</sub>O<sub>12</sub>, ofta förkortat YIG efter det engelska namnet. Det odlas som en kristall i en smälta och kan sedan skäras i skivor eller växas som en film bara några hundra atomlager tjock. Trots att det innehåller järn leder det ingen ström alls, och en tunn skiva är rentav genomskinlig för infrarött ljus.' },
      { type: 'p', html: 'Det som gör materialet berömt är att magnetiska svängningar dör ut så långsamt i det. Sätter man en krusning i rörelse genom atomernas magnetiska riktningar hinner den vandra millimeter, i tjocka kristaller centimeter, innan den ebbar ut, medan den i en vanlig metall skulle vara borta efter någon mikrometer. Skälet är att materialet är en isolator: det finns inga fria elektroner som kan rusa omkring och sprida svängningens energi till värme.' },
      { type: 'p', html: 'Den låga dämpningen har gjort materialet till en standardkomponent. Det sitter i mikrovågsfilter och oscillatorer i radar och radiosändare, där en liten kula av det används som ett avstämbart resonanselement, och det är i stort sett alltid yttriumjärngranat som används när någon vill undersöka hur spinnvågor uppför sig. Rollen är ungefär densamma som kiselns i halvledarforskningen: inte nödvändigtvis det mest spännande materialet, men det renaste och mest förutsägbara att arbeta i.' }
    ]
  },
  {
    id: 'parametrisk-nedkonvertering',
    term: 'Spontan parametrisk nedkonvertering',
    former: ['spontan parametrisk nedkonvertering', 'parametrisk nedkonvertering', 'parametriska nedkonverteringen', 'nedkonvertering', 'nedkonverteringen'],
    kort: 'Processen där en foton som passerar en kristall försvinner och ersätts av två nya fotoner med sammanlagt samma energi. Det är det vanligaste sättet att tillverka fotoner som hör ihop parvis.',
    relaterade: ['kvantsammanflatning', 'foton', 'polarisation'],
    body: [
      { type: 'p', html: 'Skickar man ljus genom en vanlig glasbit kommer samma ljus ut på andra sidan. I vissa kristaller kan något annat hända, om än sällan: en enda foton försvinner och två nya dyker upp i dess ställe. De två nya delar på den gamlas energi, så var och en av dem har lägre energi och alltså längre våglängd. Skickar man in blått ljus kommer det ut infrarött. Att energin räknas ner på det viset är vad ordet nedkonvertering syftar på.' },
      { type: 'p', html: 'Ordet spontan betyder att ingen startar processen. Kristallen gör det av sig själv, med hjälp av de små svängningar som finns kvar i ett elektromagnetiskt fält även när där inte finns något ljus alls. Ordet parametrisk betyder att kristallen bara är en mellanhand: den lånar aldrig någon energi och blir varken varmare eller kallare av det hela. Allt som gick in kommer ut igen, bara omfördelat på två fotoner i stället för en.' },
      { type: 'p', html: 'Det som gör processen så användbar är att de två fotonerna skapas i samma ögonblick och ur samma foton. Därför är de bundna till varandra: energierna måste gå jämnt ut, riktningarna måste gå jämnt ut, och hos de vanligaste uppställningarna gäller detsamma för svängningsriktningen. Paret hamnar då i ett gemensamt tillstånd där ingen av de två har någon egen bestämd svängningsriktning förrän någon mäter. Nästan alla försök med kvantkryptering, kvantteleportering och tester av kvantmekanikens grunder får sina fotonpar just på det här sättet.' },
      { type: 'fact', title: 'Att veta om processen', items: [
        'Den är sällsynt: i en vanlig kristall är det bara någon foton på miljontals som klyvs, resten går rakt igenom.',
        'Kristallen måste vara olinjär, alltså svara oproportionerligt kraftigt på ljus. Vanligt glas duger inte.',
        'Kristallens atomer måste dessutom sitta osymmetriskt, annars tar effekten ut sig själv.',
        'Motsatsen finns också: två fotoner som slås ihop till en med dubbelt så hög energi. Det är så gröna laserpekare gör sitt gröna ljus ur osynligt infrarött.'
      ] }
    ]
  },
  {
    id: 'bells-olikhet',
    term: 'Bells olikhet',
    former: ['bells olikhet', 'bells olikheter', 'bellolikhet', 'bellolikheten', 'belltest', 'belltestet'],
    kort: 'En gräns för hur starkt två mätresultat kan hänga ihop om partiklarna bär med sig färdiga, dolda svar. Kvantsammanflätade partiklar bryter mot gränsen, och det är så man bevisar att sammanflätningen är äkta.',
    relaterade: ['kvantsammanflatning'],
    body: [
      { type: 'p', html: 'Att två saker alltid ger samma svar är i sig inget mystiskt. Lägger man en röd och en blå kula i var sin låda och skickar i väg dem åt var sitt håll vet den som öppnar den ena lådan genast vad den andra innehåller. Ingen information har färdats någonstans; svaret låg där hela tiden. Einstein menade att sammanflätade partiklar var precis sådana lådor, och att kvantmekaniken bara inte kände till vad som låg i dem.' },
      { type: 'p', html: 'Den nordirländske fysikern John Bell visade 1964 att frågan går att avgöra med ett experiment. Tricket är att inte mäta samma sak varje gång, utan att slumpmässigt växla mellan olika mätriktningar och sedan räkna ut hur väl resultaten stämmer överens. Alla förklaringar där partiklarna bär med sig färdiga svar hamnar då under ett bestämt tak, oavsett hur listigt svaren är valda. Kvantmekaniken förutsäger att taket kan överskridas.' },
      { type: 'p', html: 'I den vanligaste versionen sammanfattas mätningarna i ett enda tal. Med dolda svar kan talet aldrig bli större än 2, medan kvantmekaniken tillåter upp till ungefär 2,83. Experiment sedan 1970-talet har gång på gång landat över 2, och de senaste versionerna har täppt till varje kryphål som funnits kvar. Naturen är alltså inte en samling lådor med förutbestämt innehåll. Arbetet belönades med Nobelpriset i fysik 2022.' }
    ]
  },
  {
    id: 'fresnellins',
    term: 'Fresnellins',
    former: ['fresnellins', 'fresnellinsen', 'fresnellinser', 'fresnellinserna'],
    kort: 'En lins som delats upp i tunna ringar och plattats till, så att den samlar ljus nästan som en tjock glaslins men väger en bråkdel. Uppfanns för fyrarna på 1820-talet och sitter i dag i allt från strålkastare till solkoncentratorer.',
    relaterade: ['optisk-fiber', 'diffraktion'],
    body: [
      { type: 'p', html: 'En vanlig samlingslins bryter ljuset vid sina två ytor, och det är ytornas lutning som bestämmer åt vilket håll varje stråle viker av. Glaset därinne gör ingen nytta för brytningen. Det tillför bara vikt, och en riktigt stor lins skulle dessutom suga upp en del av ljuset på vägen genom den tjocka mitten. Den franske fysikern Augustin Fresnel insåg på 1820-talet att man kan behålla ytan men slänga glaset: dela in linsen i ett antal ringar, ge varje ring samma lutning som motsvarande del av den tjocka linsen, och flytta ner alla ringarna på en gemensam tunn skiva. Resultatet ser ut som en platta med koncentriska trappsteg, men varje trappsteg bryter ljuset precis som den bit av den ursprungliga linsen det ersätter.' },
      { type: 'p', html: 'Fresnel byggde sin lins för fyrarna, där problemet var att en oljelåga syns dåligt på långt håll om inte ljuset samlas till en stråle. En glaslins stor nog att göra det hade vägt flera ton och varit omöjlig att gjuta utan blåsor och sprickor. Den första fresnellinsen sattes upp i fyren Cordouan vid Frankrikes atlantkust 1823 och sågs på flera mils avstånd. Inom några decennier hade nästan alla fyrar i världen fått samma lösning, i form av väldiga glasringar sammansatta i en mässingsram runt lågan.' },
      { type: 'p', html: 'Priset man betalar är bildskärpan. Vid varje trappsteg bryts en del av ljuset lite fel, och en fresnellins ger därför en suddigare bild än en slipad kameralins. Det spelar ingen roll när uppgiften bara är att samla eller sprida ljus, vilket är just vad de flesta linser gör. Därför sitter fresnellinser i dag i strålkastare, bilarnas lyktor, overheadapparater, förstoringsglas av plast i fickformat och de stora skivor som koncentrerar solljus till en brännpunkt. Moderna exemplar pressas i plast och kan göras över en meter stora utan att väga mer än några kilogram. En sådan lins på 1,4&nbsp;m<sup>2</sup> fångar lika mycket solljus som en jämnstor glaslins, som hade behövt vara flera decimeter tjock i mitten.' }
    ]
  },
  {
    id: 'spinnvag',
    term: 'Spinnvåg',
    former: ['spinnvåg', 'spinnvågen', 'spinnvågor', 'spinnvågorna', 'spinnvågsmod', 'spinnvågsmoder', 'spinnvågsmoden'],
    kort: 'En krusning som vandrar genom ett magnetiskt material utan att någon atom flyttar sig. Det som färdas är atomernas magnetiska riktning, som vickar runt i takt med grannarnas, lite förskjuten från atom till atom.',
    relaterade: ['magnon', 'spinn', 'fonon', 'yttriumjarngranat'],
    body: [
      { type: 'p', html: 'I en magnet bär varje atom ett spinn, en liten inbyggd magnet med en egen riktning, och i ett välordnat material pekar de alla åt samma håll. Riktningarna sitter inte fast. Knuffar man en av dem ur sitt läge börjar den vicka runt sin ursprungliga riktning, ungefär som en snurra som lutar och gungar runt lodlinjen i stället för att falla omkull. Mellan grannatomerna verkar dessutom en kraft som vill hålla deras spinn parallella, så en atom som vickar drar grannen med sig, och grannen drar nästa. Vickandet vandrar därför vidare genom materialet med en liten fördröjning för varje atom, och det är den vandrande rörelsen som kallas spinnvåg. Läser man av riktningarna längs en rad atomer ser man ett vågmönster, precis som en ögonblicksbild av en vattenyta, men ingen materia och ingen laddning flyttar sig.' },
      { type: 'p', html: 'Vågen har en våglängd och en frekvens som beror på varandra, och sambandet skiljer sig från det ljud eller ljus följer. Långa spinnvågor, med våglängder på mikrometer, styrs mest av att atomernas små magneter känner av varandra på avstånd, som två kompassnålar bredvid varandra. Korta spinnvågor, kortare än omkring hundra nanometer, styrs i stället av den nära kraften mellan grannar, och där stiger frekvensen snabbt när vågen görs kortare. Typiska frekvenser ligger på miljarder svängningar i sekunden, i mikrovågsområdet, vilket är just därför spinnvågor brukar sättas i gång med en liten mikrovågsantenn ovanpå materialet. Vågen lever inte för evigt: friktionen i materialet dämpar den, och i de flesta metaller dör den ut efter några mikrometer. I yttriumjärngranat, det material som nästan all forskning om spinnvågor utgår från, kan den färdas millimeter och i tjocka kristaller centimeter.' },
      { type: 'p', html: 'Spinnvågen är den klassiska bilden, med mjukt vickande riktningar. Kvantmekaniskt kommer vågens energi i bestämda portioner, och den minsta portionen kallas magnon, på samma sätt som ljusvågen har fotonen och gittrets ljudvåg har fononen. De två orden beskriver alltså samma sak på två nivåer: spinnvågen är vågen, magnonen är kvantat. Att skicka signaler med spinnvågor i stället för med elektrisk ström är lockande därför att ingen laddning behöver flyttas och ingen värme uppstår på vägen, och forskningen om sådana kretsar går under namnet magnonik.' }
    ]
  },
  {
    id: 'eotvosparametern',
    term: 'Eötvösparametern',
    former: ['eötvösparametern', 'eötvösparameter', 'eötvösparametrar', 'eötvöskoefficienten', 'eötvöskoefficient'],
    kort: 'Ett mått på hur olika fort två ämnen faller. Faller de exakt lika fort är parametern noll, och hittills har varje mätning gett just noll.',
    relaterade: ['ekvivalensprincipen', 'relativitetsteori', 'atominterferometri'],
    body: [
      { type: 'p', html: 'Att allting faller lika fort är lätt att säga men svårt att pröva, eftersom svaret alltid blir ”ja, ungefär”. Det som behövs är ett tal som säger hur nära ett sådant ungefär ligger. Eötvösparametern är det talet: släpp två föremål av olika material bredvid varandra, mät hur mycket deras accelerationer skiljer sig åt, och dela skillnaden med den acceleration de i genomsnitt får. Ett värde på en miljondel betyder att det ena faller en miljondel snabbare än det andra.' },
      { type: 'p', html: 'Namnet kommer från den ungerske fysikern Loránd Eötvös, som kring sekelskiftet 1900 hängde upp två vikter av olika material i var sin ände av en stång och lät stången hänga i en tunn tråd. Föll materialen olika fort skulle stången vrida sig en aning, och tråden vrida sig med den. Någon vridning gick inte att se, och Eötvös kunde därmed sätta en gräns på ungefär en miljarddel. Hans upplägg lever kvar: de känsligaste mätningarna på marken görs än i dag med torsionsvågar av samma grundidé, fast med laserutläsning och temperaturstyrda vakuumkammare.' },
      { type: 'p', html: 'Anledningen till att mätningen görs om och om igen är att ett värde skilt från noll skulle vara ett av de största fynden i modern fysik. Den allmänna relativitetsteorin bygger på att talet är exakt noll, medan flera förslag till en mer heltäckande teori tillåter att det är en aning skilt från noll — ofta för att de innehåller ett hittills okänt kraftfält som drar olika hårt i olika ämnen. Rekordet innehas av satelliten MICROSCOPE, som jämförde en platinavikt med en titanvikt i omloppsbana och kom ner till ungefär en tusendels biljondel. Även där blev svaret noll.' }
    ]
  },
  {
    id: 'mikrogravitation',
    term: 'Mikrogravitation',
    former: ['mikrogravitation', 'mikrogravitationen', 'tyngdlöshet', 'tyngdlösheten', 'viktlöshet', 'viktlösheten'],
    kort: 'Tillståndet ombord på en rymdfarkost i omloppsbana, där allt faller åt samma håll samtidigt och därför inte trycker mot någonting. Tyngdkraften finns kvar och är nästan lika stark som vid marken.',
    relaterade: ['ekvivalensprincipen'],
    body: [
      { type: 'p', html: 'Bilder från en rymdstation brukar beskrivas med orden ”här uppe finns ingen tyngdkraft”, och det är fel. På 400&nbsp;kilometers höjd är avståndet till jordens medelpunkt bara omkring 6&nbsp;procent större än vid marken, och eftersom tyngdkraften avtar med avståndet i kvadrat är den kvar med ungefär 89&nbsp;procent av sin styrka. En människa som väger 70&nbsp;kg skulle på en badrumsvåg där uppe visa nästan 62&nbsp;kg, om vågen bara hade något att stå på.' },
      { type: 'p', html: 'Just det är hela poängen. Vad en våg mäter är inte tyngdkraften utan hur hårt underlaget trycker tillbaka. En station i omloppsbana faller hela tiden mot jorden, men rör sig samtidigt så fort i sidled att jordytan kröker sig undan lika fort som stationen faller. Banan blir ett fall som aldrig tar slut. Golvet, väggarna, besättningen och kaffedropparna faller alla åt samma håll med samma acceleration, och därför trycker ingenting mot något annat. Exakt samma tillstånd råder i en hiss vars vajer gått av, och i de få sekunder ett högt falltorn ger.' },
      { type: 'p', html: 'Ordet mikrogravitation används i stället för tyngdlöshet därför att fallet aldrig är helt rent. Delar av farkosten långt från masscentrum går i en aning fel bana, den tunna kvarvarande luften bromsar, och fläktar, pumpar och en besättning som knuffar ifrån väggarna skakar om alltsammans. Det som blir kvar brukar ligga kring en miljondel av tyngdaccelerationen vid marken, vilket är just vad förleden mikro syftar på. För försök som mäter acceleration är den kvarvarande skakningen ofta det som sätter gränsen, och därför byggs det särskilda upphängda skåp och farkoster som skyddar instrumentet från allt utom själva fallet.' }
    ]
  },
  {
    id: 'magisk-vinkel',
    term: 'Magisk vinkel',
    former: ['magisk vinkel', 'magiska vinkeln', 'magiska vinkel', 'magisk-vinkel-grafen', 'magiska vinklar'],
    kort: 'Den vridning på ungefär 1,1 grader mellan två grafenlager som gör att materialet plötsligt börjar leda ström utan motstånd. Vid nästan alla andra vinklar händer ingenting särskilt.',
    relaterade: ['grafen', 'supraledare', 'moiremonster', 'cooperpar'],
    body: [
      { type: 'p', html: 'Lägg två stycken grafen, alltså två skikt av kolatomer som var för sig är en enda atom tjocka, på varandra så att atomerna hamnar rakt över varandra. Ingenting anmärkningsvärt händer. Vrid sedan det ena skiktet en aning. Vid ungefär 1,1&nbsp;grader förändras materialet fullständigt: det börjar leda ström helt utan motstånd om det kyls tillräckligt, och det uppträder samtidigt i flera andra ovanliga tillstånd som beror på hur många elektroner man matat in i det.' },
      { type: 'p', html: 'Förklaringen ligger i att vridningen skapar ett storskaligt mönster, ett moirémönster, med en periodicitet som är hundratals gånger större än avståndet mellan enskilda atomer. Elektronerna känner av det mönstret som ett nytt, mycket grovmaskigt gitter. Vid just den magiska vinkeln blir de energiband elektronerna får röra sig i nästan alldeles platta, vilket är fysikens sätt att säga att elektronerna knappt kan flytta på sig. En elektron som inte rör sig fort låter sig lätt styras av knuffarna från sina grannar, och därmed är det inte längre varje elektron för sig utan hela sällskapet tillsammans som avgör vad materialet gör.' },
      { type: 'p', html: 'Att vinkeln kunde ha den effekten förutsades teoretiskt 2011 och visades i laboratorium 2018. Sedan dess har materialet blivit ett standardverktyg för att studera hur elektroner beter sig kollektivt, eftersom mängden elektroner går att skruva på med en pålagd spänning i stället för att man måste tillverka ett nytt material. Svårigheten är precisionen: en tiondels grads avvikelse räcker för att effekten ska utebli, och att stapla skikten tillräckligt exakt är fortfarande hantverk snarare än industri.' }
    ]
  },
  {
    id: 'moiremonster',
    term: 'Moirémönster',
    former: ['moirémönster', 'moirémönstret', 'moirémönstren', 'moiré', 'moirén'],
    kort: 'Det nya, mycket större mönster som uppstår när två regelbundna mönster läggs på varandra en aning snedvridna eller med olika täthet.',
    relaterade: ['grafen', 'magisk-vinkel', 'interferens'],
    body: [
      { type: 'p', html: 'Håll två myggnät framför varandra och vrid det ena långsamt. Genom nätet syns då ett mönster av ljusa och mörka fläckar som är mycket större än nätets egna maskor, och som glider i väg åt sidan så fort du vrider en aning till. Samma sak händer när en rutig skjorta filmas och bilden börjar krusa sig, och när två staket ses genom varandra från en bil. Effekten kallas moiré, efter ett franskt ord för ett vattrat tyg.' },
      { type: 'p', html: 'Det som händer är att de två mönstren omväxlande hamnar i takt och ur takt med varandra. Där maskorna sammanfaller släpper de igenom mycket ljus, där de ligger omlott täcker de för. Avståndet mellan de ljusa fläckarna avgörs av hur liten vinkelskillnaden är: ju mindre vridning, desto längre dröjer det innan mönstren hamnar ur takt, och desto större blir moirémönstret. Vid en mycket liten vridning kan mönstret bli hundratals gånger grövre än de mönster det byggs av.' },
      { type: 'p', html: 'Just den förstoringen har gjort moiré till ett verktyg i fysiken. Läggs två skikt av atomer på varandra med en liten vridning uppstår ett moirémönster i atomskala, och elektronerna i materialet känner av det som ett nytt gitter med mycket större maskor än det gitter atomerna själva bildar. Materialets elektriska egenskaper kan då förändras fullständigt, trots att inga nya ämnen tillförts. Utanför fysiken används samma effekt för att avslöja förfalskade sedlar och för att mäta hur en yta böjer sig.' }
    ]
  },
  {
    id: 'cooperpar',
    term: 'Cooperpar',
    former: ['cooperpar', 'cooperparet', 'cooperparen', 'cooper-par'],
    kort: 'Två elektroner som i en supraledare hänger ihop parvis och rör sig samordnat genom materialet. Så länge paren håller ihop möter strömmen inget motstånd.',
    relaterade: ['supraledare', 'fonon', 'magisk-vinkel', 'kvasipartikel'],
    body: [
      { type: 'p', html: 'Två elektroner borde aldrig hålla ihop. De bär samma negativa laddning, och två lika laddningar stöter bort varandra hårdare ju närmare de kommer. Ändå är det precis vad som sker i en supraledare: under en viss temperatur ordnar sig elektronerna två och två i par som beter sig som en enda enhet. Paren är uppkallade efter Leon Cooper, som 1956 visade att en hur svag dragning som helst räcker för att bilda dem, så länge materialet är tillräckligt kallt.' },
      { type: 'p', html: 'I vanliga supraledare kommer dragningen från atomgittret. En elektron som far förbi drar de positiva atomkärnorna en aning mot sig, och där den passerat blir det för ett kort ögonblick en förtätning av positiv laddning som kan locka till sig nästa elektron. Elektronerna berör aldrig varandra, de kan till och med vara långt ifrån varandra, men gittret förmedlar en dragning mellan dem. Det är kärnan i den förklaring som kallas BCS-teorin och som gav Nobelpriset i fysik 1972.' },
      { type: 'p', html: 'Poängen med paren är att de uppträder helt annorlunda än ensamma elektroner. Alla par i materialet kan gå in i ett och samma gemensamma tillstånd, som en enda stor kvantvåg genom hela provbiten, och en sådan våg går inte att bromsa lite grann. Antingen får den så mycket energi att paren slits isär, eller så flyter den vidare orörd. Det är därför motståndet inte bara blir litet utan exakt noll. Vad det är som håller ihop paren i vissa nyare material, som kupraterna och grafen med magisk vinkel, är fortfarande omtvistat.' }
    ]
  },
  {
    id: 'plasmon',
    term: 'Plasmon',
    former: ['plasmon', 'plasmonen', 'plasmoner', 'plasmonerna'],
    kort: 'En gemensam svallvåg i ett materials elektroner, räknad i portioner på samma sätt som ljus räknas i fotoner.',
    relaterade: ['kvasipartikel', 'fonon', 'foton', 'supraledare'],
    body: [
      { type: 'p', html: 'Elektronerna i en metall kan liknas vid en vätska som fyller ut mellanrummen mellan atomerna. Knuffas den vätskan undan på ett ställe blir det ett underskott av negativ laddning där och ett överskott bredvid, och de positiva atomkärnorna drar tillbaka elektronerna. Precis som vatten i ett badkar svänger elektronvätskan då fram och tillbaka. En sådan gemensam svängning kallas plasmasvängning, och dess minsta energiportion kallas plasmon.' },
      { type: 'p', html: 'Att ge svängningen ett eget namn och behandla den som en partikel är samma sorts knep som när ljud i ett fast material räknas som fononer. Ingen enskild elektron är en plasmon, lika lite som en enskild vattendroppe är en våg. Men eftersom svängningen har en bestämd energi och rör sig genom materialet med en bestämd fart går den att räkna med som om den vore en partikel, och det gör problem med miljarder elektroner hanterbara.' },
      { type: 'p', html: 'Plasmoner förklarar en hel del av vad man ser omkring sig. Att guld är gult och koppar rödaktigt beror på vid vilka frekvenser elektronerna svänger med, och glasmålningar med guldpartiklar får sin djupröda färg av svängningar i partiklarnas yta. I forskningen används plasmoner för att pressa ihop ljus till ytor mycket mindre än ljusets våglängd, och de har också föreslagits som det som håller ihop elektronpar i vissa supraledare vars mekanism ännu inte är fastslagen.' }
    ]
  },
  {
    id: 'straljet',
    term: 'Stråljet',
    former: ['stråljet', 'stråljeten', 'stråljetar', 'stråljetarna', 'jetström', 'jetströmmen', 'jetströmmar', 'jetströmmarna'],
    kort: 'Ett smalt band i en atmosfär där vinden blåser mycket snabbare än i luften omkring. På jorden styr stråljetarna vädret, och på gasplaneterna ritar de de band man ser i teleskop.',
    relaterade: ['antecyklon'],
    body: [
      { type: 'p', html: 'En stråljet är en flod av luft. Den är några hundra kilometer bred, några kilometer tjock och kan sträcka sig ett helt varv runt planeten, och inne i den blåser det långt hårdare än strax bredvid. Över jorden ligger de vanligaste stråljetarna på tio kilometers höjd och når ofta över 200&nbsp;km/h. Det är därför en flygresa västerut kan ta en timme längre än samma resa österut.' },
      { type: 'p', html: 'Att de bildas beror på två saker som samverkar: en temperaturskillnad och en rotation. Vid ekvatorn värms atmosfären mer än vid polerna, och den skillnaden sätter luften i rörelse. Men planeten snurrar, och en luftmassa som förflyttar sig i nord–sydlig led behåller sin fart i öst–västlig led. Ju närmare polen den kommer, desto mindre är varvets omkrets, och desto mer springer den om marken under sig. Rörelsen böjs alltså av och samlas i smala band längs breddgraderna i stället för att gå rakt från ekvator till pol.' },
      { type: 'p', html: 'På jättegasplaneterna blir effekten mycket tydligare, eftersom de snurrar snabbt och saknar kontinenter som bromsar. Saturnus roterar ett varv på tio och en halv timme, och dess atmosfär är därför delad i ett stort antal band med stråljetar emellan, några av dem med vindar över 1&nbsp;500&nbsp;km/h. En stråljet är dessutom inte alltid rak: den kan slingra sig i regelbundna bukter, och på Saturnus har sådana slingringar ritat både en sexhörning och en tiohörning kring polerna.' }
    ]
  },
  {
    id: 'antecyklon',
    term: 'Antecyklon',
    former: ['antecyklon', 'antecyklonen', 'antecykloner', 'antecyklonerna', 'anticyklon', 'anticyklonen', 'anticykloner', 'anticyklonerna', 'antecyklonisk', 'antecykloniska'],
    kort: 'En virvel i en atmosfär som roterar åt motsatt håll mot ett lågtryck. Kring en antecyklon sjunker luften nedåt, och på jorden betyder det oftast högtryck och klart väder.',
    relaterade: ['straljet'],
    body: [
      { type: 'p', html: 'Väder handlar till stor del om två sorters virvlar. I den ena, cyklonen, är trycket lägst i mitten, luften strömmar inåt och tvingas uppåt, och när den stiger kyls den så att moln och nederbörd bildas. I den andra, antecyklonen, är trycket högst i mitten, luften sjunker långsamt nedåt och värms i stället när den pressas ihop, så att molnen löses upp. Namnet kommer av grekiskans <em>anti</em>, som betyder mot: antecyklonen är cyklonens motsats.' },
      { type: 'p', html: 'Att de två sorterna roterar åt olika håll beror på planetens rotation. En luftmassa som rör sig norrut eller söderut böjs av, eftersom marken under den rör sig med olika fart på olika breddgrader. Utfallet blir att luften kring ett lågtryck på norra halvklotet cirklar motsols medan den kring ett högtryck cirklar medsols. På södra halvklotet är det tvärtom. Det är därför en väderkarta ser spegelvänd ut beroende på vilket halvklot den visar.' },
      { type: 'p', html: 'Antecykloner finns också på andra planeter, och där kan de bli enormt långlivade. Jupiters stora röda fläck är en antecyklon som är ungefär lika bred som jorden och har observerats i århundraden. På Saturnus har mörka antecykloner setts nära polerna, och en av dem misstänks vara det som driver den tiosidiga vågen kring sydpolen.' }
    ]
  },
  {
    id: 'vagtal',
    term: 'Vågtal',
    former: ['vågtal', 'vågtalet', 'vågtalen'],
    kort: 'Ett mått på hur många vågor som ryms på en given sträcka. Går vågen runt en cirkel måste vågtalet vara ett helt tal, annars möter vågen inte sig själv rätt efter ett varv.',
    relaterade: ['straljet'],
    body: [
      { type: 'p', html: 'Våglängden säger hur långt det är mellan två vågtoppar. Vågtalet vänder på frågan och säger i stället hur många våglängder som ryms på en viss sträcka. Går vågen runt något slutet, som en cirkel eller en breddgrad på en planet, är vågtalet helt enkelt antalet vågtoppar man passerar på ett varv. Ett vågtal på tio betyder tio toppar och tio dalar.' },
      { type: 'p', html: 'Det speciella med en sluten bana är att vågen måste passa ihop med sig själv. Efter ett helt varv är man tillbaka där man började, och där kan vågen inte gärna vara både på toppen och i dalen samtidigt. Alltså kan bara ett helt antal våglängder rymmas, och vågtalet måste vara ett heltal. Alla andra vågor slår ut sig själva. Samma villkor gäller en gitarrsträng, som är fastspänd i båda ändar och därför bara kan svänga i ett bestämt urval av toner.' },
      { type: 'p', html: 'Villkoret dyker upp överallt där en våg är instängd. Det avgör vilka toner en orgelpipa ger, vilka färger som förstärks i en tunn oljehinna på vatten, och vilka energier en elektron kan ha i en atom, eftersom även elektronen beter sig som en våg. På en planet med kraftiga vindar avgör det hur många bukter en slingrande vind kan lägga sig i runt en pol, och därmed om mönstret ser ut som en sexhörning eller en tiohörning.' }
    ]
  },
  {
    id: 'hyperon',
    term: 'Hyperon',
    former: ['hyperon', 'hyperonen', 'hyperoner', 'hyperonerna', 'hyperonstråle', 'hyperonstrålen'],
    kort: 'En tung släkting till protonen och neutronen som innehåller minst en särkvark. Hyperoner bildas i kollisioner mellan partiklar och faller sönder inom en bråkdel av en miljondels sekund.',
    relaterade: ['lambdapartikel', 'baryon', 'standardmodellen', 'svag-vaxelverkan'],
    body: [
      { type: 'p', html: 'Protonen och neutronen består vardera av tre kvarkar av de två lättaste sorterna, upp och ned. Byter man ut en av dem mot den tyngre särkvarken får man en ny partikel, som är byggd på samma sätt men väger mer. Sådana partiklar kallas hyperoner. Den lättaste heter lambda och innehåller en uppkvark, en nedkvark och en särkvark. Den väger ungefär 1,2 gånger så mycket som en proton.' },
      { type: 'p', html: 'Ingen hyperon är stabil. Särkvarken förvandlas förr eller senare till en lättare kvark, och partikeln faller sönder till en proton eller neutron plus något mer. Lambdapartikeln lever i genomsnitt drygt två tiondels miljarddels sekund, vilket låter kort men i partikelsammanhang är gott om tid. En hyperon som skickas i väg nära ljusets hastighet hinner därför flera centimeter genom en detektor innan den försvinner, och det räcker för att man ska kunna se var den bildades och var den föll sönder.' },
      { type: 'p', html: 'Hyperoner finns inte i vanlig materia på jorden, eftersom de kräver mycket energi för att bildas och genast försvinner igen. Däremot kan de mycket väl finnas inuti neutronstjärnor, där trycket är så högt att det kan löna sig energimässigt att göra om en del neutroner till hyperoner. Hur mycket det i så fall mjukar upp stjärnan är en öppen fråga, och den hänger ihop med hur tung en neutronstjärna kan bli innan den kollapsar till ett svart hål.' }
    ]
  },
  {
    id: 'lambdapartikel',
    term: 'Lambdapartikel',
    former: ['lambdapartikel', 'lambdapartikeln', 'lambdapartiklar', 'lambdapartiklarna', 'lambdahyperon', 'lambdahyperonen', 'lambdahyperoner', 'lambdahyperonerna', 'lambdabaryon', 'lambdabaryonen', 'antilambda', 'antilambdan', 'antilambdor', 'lambdasönderfall', 'lambdasönderfallet', 'lambdasönderfallen'],
    kort: 'Den lättaste hyperonen: en oladdad släkting till neutronen där en av kvarkarna är utbytt mot den tyngre särkvarken. Den lever bara någon tiondels miljarddels sekund och röjer sig genom det V-formade spårparet som sönderfallet lämnar efter sig.',
    relaterade: ['hyperon', 'baryon', 'svag-vaxelverkan', 'standardmodellen'],
    body: [
      { type: 'p', html: 'Byt ut en av neutronens tre kvarkar mot den tyngre särkvarken, så har du en lambdapartikel. Den innehåller en uppkvark, en nedkvark och en särkvark, saknar elektrisk laddning och väger ungefär 1,2 gånger så mycket som en proton. I övrigt är den förvånansvärt lik sina lättare släktingar: samma bygge av tre kvarkar, samma spinn och samma starka kraft som håller ihop den. Skillnaden sitter i särkvarken, som gör partikeln tyngre och samtidigt kortlivad. Lambdapartikeln är den lättaste i den familj som kallas hyperoner, alltså partiklar av protonens och neutronens slag men med minst en särkvark inblandad.' },
      { type: 'p', html: 'Den upptäcktes 1947 i kosmisk strålning, i en dimkammare i Manchester. På bilderna dök det plötsligt upp två spår som pekade ut från ingenting och bildade ett tydligt V. Förklaringen var att en oladdad partikel hade farit genom kammaren utan att lämna något spår alls, och sedan fallit sönder till två laddade partiklar som gjorde det. Sådana fynd kallades först bara V-partiklar. Den neutrala varianten fick senare namn efter den grekiska bokstaven Λ, som har just den formen. Samma V-mönster används än i dag för att sålla fram lambdapartiklar ur miljardtals kollisioner i en detektor.' },
      { type: 'p', html: 'En lambdapartikel lever i genomsnitt 2,6&nbsp;·&nbsp;10<sup>−10</sup>&nbsp;sekunder. Det låter försvinnande kort, men i partikelsammanhang är det ovanligt länge, och skälet är att bara den svaga växelverkan förmår göra sig av med särkvarken. Eftersom partikeln oftast rör sig nära ljusets hastighet hinner den i genomsnitt knappt en decimeter genom en detektor innan den försvinner. Det räcker gott för att man ska kunna se både var den bildades och var den föll sönder. Nästan alltid blir slutprodukterna en proton och en negativ pion, eller en neutron och en neutral pion. I ungefär åtta fall av tiotusen blir det i stället en proton, en elektron och en antineutrino.' },
      { type: 'p', html: 'Sönderfallet har en egenhet som gör partikeln ovanligt användbar. Den svaga växelverkan skiljer på höger och vänster, och därför skickas protonen ut lite oftare åt det håll som lambdapartikelns spinn pekar. Mäter man riktningen på sönderfallsprodukterna får man alltså på köpet veta hur partikeln var vänd, utan att behöva mäta spinnet direkt. Antipartikeln, antilambdan, beter sig likadant fast spegelvänt. Att jämföra de två är ett av sätten att leta efter skillnader mellan materia och antimateria.' }
    ]
  },
  {
    id: 'gitter-qcd',
    term: 'Gitter-QCD',
    former: ['gitter-qcd', 'gitterqcd', 'gitter-qcd-beräkning', 'gitter-qcd-beräkningar', 'gitterberäkning', 'gitterberäkningar', 'gitterberäkningarna', 'rumtidsgitter', 'rumtidsgittret'],
    kort: 'Ett sätt att räkna på den starka kraften genom att byta ut rummet och tiden mot ett rutnät av punkter och låta en superdator arbeta sig fram punkt för punkt. Det är i dag den enda metoden som ger svar direkt ur teorin, utan gissningar på vägen.',
    relaterade: ['stark-vaxelverkan', 'standardmodellen', 'baryon', 'ckm-matrisen'],
    body: [
      { type: 'p', html: 'Teorin för den starka kraften heter kvantkromodynamik, förkortat QCD, och den har ett besvärligt drag: kraften är så stark att den vanliga räknemetoden inte fungerar. I resten av partikelfysiken kan man behandla växelverkan som en liten störning och lägga ihop bidrag som blir mindre och mindre. Med den starka kraften blir bidragen i stället större och större, och summan går inte att avsluta. Att räkna ut något så vardagligt som protonens massa ur teorin var därför omöjligt i decennier.' },
      { type: 'p', html: 'Lösningen är att ge upp tanken på ett kontinuerligt rum. I gitter-QCD delas en liten låda av rumtid in i ett rutnät av punkter, typiskt någon tiondels femtometer isär, alltså en bråkdel av en protons storlek. Kvarkarna placeras i gitterpunkterna och gluonfälten på sträckorna mellan dem. Då blir teorin ett ändligt räkneproblem i stället för ett oändligt, och en dator kan angripa det. Priset är att problemet är enormt: en beräkning innebär att man slumpar fram miljontals möjliga fälttillstånd och tar medelvärdet av dem, och sådana körningar hör till de tyngsta som görs på världens största datorer.' },
      { type: 'p', html: 'Rutnätet är förstås inte verkligt, så beräkningen görs om med allt tätare punkter och allt större låda, varefter man extrapolerar till det gränsvärde där rutnätet försvinner. Enda ingångsvärdena är kvarkarnas massor och kraftens styrka. Allt annat kommer ut ur räkningen, och massorna på protonen, neutronen och deras släktingar stämmer numera med de uppmätta inom någon procent. Metoden behövs också som mellanhand när andra saker ska mätas: vill man veta hur benägen en kvark är att förvandlas till en annan måste man först veta hur den starka kraften påverkar sönderfallet, och det svaret får man ur gittret.' }
    ]
  },
  {
    id: 'svag-vaxelverkan',
    term: 'Svag växelverkan',
    former: ['svag växelverkan', 'svaga växelverkan', 'svag kärnkraft', 'svaga kärnkraften', 'semileptoniskt sönderfall', 'semileptoniska sönderfall'],
    kort: 'Den enda naturkraft som kan ändra en kvark från en sort till en annan. Den ligger bakom betasönderfall och därmed bakom en stor del av radioaktiviteten omkring oss.',
    relaterade: ['standardmodellen', 'neutrino', 'ckm-matrisen', 'baryon', 'betasonderfall'],
    body: [
      { type: 'p', html: 'Av naturens fyra grundläggande krafter är den svaga den mest udda. Tyngdkraften drar ihop, den elektriska kraften drar och stöter bort, den starka kraften håller ihop atomkärnan. Den svaga växelverkan gör något helt annat: den byter identitet på partiklar. En nedkvark kan bli en uppkvark, en särkvark kan bli en uppkvark, och en elektron kan bli en neutrino. Ingen annan känd kraft klarar det.' },
      { type: 'p', html: 'Det tydligaste exemplet är betasönderfall. En neutron i en atomkärna innehåller två nedkvarkar och en uppkvark. Förvandlas en av nedkvarkarna till en uppkvark blir neutronen en proton, och samtidigt skickas en elektron och en antineutrino i väg. Kärnan har då bytt grundämne utan att antalet byggstenar har ändrats. Det är den processen som gör att kol-14 långsamt blir kväve, och som ligger bakom en stor del av den radioaktivitet som mäts i naturen.' },
      { type: 'p', html: 'Kraften kallas svag därför att den verkar så sällan. Budbärarpartiklarna som förmedlar den, W och Z, är omkring nittio gånger tyngre än en proton, och en så tung budbärare når bara oerhört korta sträckor. Därför tar betasönderfall tid: en fri neutron lever i genomsnitt en kvart, medan processer som styrs av den starka kraften är över på mindre än en miljarddels miljarddels sekund. Att kraften är trög är tur för oss, för det är den som sätter takten i solens fusionsreaktioner och gör att solen brinner i miljarder år i stället för att explodera.' }
    ]
  },
  {
    id: 'ckm-matrisen',
    term: 'CKM-matrisen',
    former: ['ckm-matrisen', 'ckm-matris', 'cabibbovinkeln', 'cabibbovinkel', 'kvarkblandning', 'kvarkblandningen', 'unitaritet', 'unitariteten'],
    kort: 'En tabell med nio tal som säger hur lätt varje kvarksort förvandlas till varje annan. Talen måste uppfylla ett strängt räknevillkor, och att pröva det villkoret är ett av de skarpaste testen av partikelfysikens standardmodell.',
    relaterade: ['standardmodellen', 'svag-vaxelverkan', 'hyperon', 'antimateria', 'kvark'],
    body: [
      { type: 'p', html: 'Kvarkar finns i sex sorter, och den svaga växelverkan kan förvandla dem till varandra. Men alla förvandlingar är inte lika vanliga. En nedkvark blir nästan alltid en uppkvark, betydligt mer sällan en charmkvark, och nästan aldrig en toppkvark. Sannolikheterna samlas i en tabell med tre rader och tre kolonner, en ruta för varje kombination. Den kallas CKM-matrisen efter Nicola Cabibbo, Makoto Kobayashi och Toshihide Maskawa.' },
      { type: 'p', html: 'Det som gör tabellen intressant är att den inte får se ut hur som helst. En kvark som förvandlas måste bli något, och om listan över tänkbara utfall är fullständig ska sannolikheterna i varje rad summera till hundra procent. Villkoret kallas unitaritet. Går summan inte ihop finns det en väg som saknas i listan, alltså en partikel eller en kraft som ingen känner till. Därför mäts varje ruta i tabellen om och om igen, med olika metoder och i olika laboratorier, och summorna kontrolleras.' },
      { type: 'p', html: 'Tabellen bär också på en av fysikens större gåtor. Ett av talen i den kan inte vara ett vanligt reellt tal utan måste innehålla en fasfaktor, och det är just den som gör att materia och antimateria beter sig en aning olika. Utan den skillnaden hade det tidiga universum lika gärna kunnat sluta med lika delar av båda, som sedan hade utplånat varandra. Effekten som matrisen ger räcker dock inte alls till för att förklara hur mycket materia som faktiskt finns, så någonting mer måste ha bidragit.' }
    ]
  },
  {
    id: 'kvark',
    term: 'Kvark',
    former: ['kvark', 'kvarken', 'kvarkar', 'kvarkarna', 'uppkvark', 'uppkvarken', 'uppkvarkar', 'uppkvarkarna', 'nedkvark', 'nedkvarken', 'nedkvarkar', 'nedkvarkarna', 'särkvark', 'särkvarken', 'särkvarkar', 'särkvarkarna', 'charmkvark', 'charmkvarken', 'charmkvarkar', 'toppkvark', 'toppkvarken', 'toppkvarkar', 'bottenkvark', 'bottenkvarken', 'antikvark', 'antikvarken', 'antikvarkar', 'antikvarkarna', 'bottenkvarkar', 'bottenantikvark', 'bottenantikvarken', 'kvarksort', 'kvarksorten', 'kvarksorter', 'kvarksorterna', 'pentakvark', 'pentakvarken', 'pentakvarkar', 'pentakvarkarna'],
    kort: 'Byggstenen som protoner, neutroner och deras släktingar består av. Kvarkar finns i sex sorter och går aldrig att plocka ut en och en, utan sitter alltid ihop i grupper.',
    relaterade: ['standardmodellen', 'gluon', 'stark-vaxelverkan', 'baryon'],
    body: [
      { type: 'p', html: 'När protonen och neutronen visade sig vara delbara var det kvarkar som kom ut. Det finns sex sorter, och de brukar räknas upp i par efter stigande massa: upp och ned, sär och charm, botten och topp. All vanlig materia klarar sig med de två lättaste. En proton är två uppkvarkar och en nedkvark, en neutron är en uppkvark och två nedkvarkar. De fyra tyngre sorterna bildas bara där det finns gott om energi, i kollisioner eller i kosmisk strålning, och de faller sönder nästan omedelbart. Toppkvarken är den extrema ytterligheten: den väger ungefär lika mycket som en hel guldatom, trots att den är en enda partikel utan känd inre struktur.' },
      { type: 'p', html: 'Kvarkarna bär också en egendomlig laddning. I stället för hela elementarladdningar har de tredjedelar: uppkvarken har laddningen två tredjedels positiv, nedkvarken en tredjedels negativ. Räknar man ihop protonens tre kvarkar blir summan exakt en hel positiv laddning, och neutronens blir exakt noll. Det är den bokföringen som gör att atomer kan vara elektriskt neutrala. Ingen har någonsin uppmätt en fri laddning på en tredjedel, och skälet är enkelt: en ensam kvark går inte att få tag i.' },
      { type: 'p', html: 'Den starka kraften mellan kvarkar avtar nämligen inte med avståndet, som tyngdkraften och den elektriska kraften gör. Den håller sig ungefär konstant, så ju längre isär man drar två kvarkar desto mer energi krävs det. Till slut räcker energin till att skapa ett nytt kvarkpar ur tomma intet, och i stället för en lös kvark får man två nya partiklar. Det påminner om att bryta en stavmagnet på mitten: man får två magneter, aldrig en ensam pol. Därför uppträder kvarkar bara i grupper. Tre kvarkar bildar en baryon som protonen, en kvark och en antikvark bildar en meson som pionen, och i sällsynta fall har man sett fyra kvarkar och en antikvark hänga ihop i det som kallas en pentakvark.' }
    ]
  },
  {
    id: 'lepton',
    term: 'Lepton',
    former: ['lepton', 'leptonen', 'leptoner', 'leptonerna', 'taulepton', 'tauleptonen', 'tauleptoner', 'tauleptonerna', 'tauon', 'tauonen', 'tauoner', 'antilepton', 'antileptoner', 'leptontal', 'leptontalet'],
    kort: 'De materiepartiklar som står utanför den starka kraften och därför kan färdas ensamma. Elektronen är den vardagliga leptonen, och till familjen hör också myonen, tauonen och de tre neutrinerna.',
    relaterade: ['standardmodellen', 'kvark', 'neutrino', 'myon'],
    body: [
      { type: 'p', html: 'Materiens minsta byggstenar delas i två läger efter en enda fråga: känner partikeln av den starka kraften eller inte? Kvarkarna gör det och blir därför inspärrade i protoner och neutroner. Leptonerna gör det inte, och kan röra sig fritt en och en. Elektronen är den lepton vi lever med varje dag, den som bär strömmen i en sladd och håller ihop kemin. Det finns sex leptoner i tre par. Tre av dem är elektriskt laddade: elektronen, myonen och tauonen. Tre är oladdade och kallas neutriner, en till varje laddad partner.' },
      { type: 'p', html: 'De tre laddade leptonerna är i stort sett identiska så när som på massan. Myonen är drygt tvåhundra gånger tyngre än elektronen, tauonen ungefär tretusenfemhundra gånger. Bortsett från det beter de sig likadant i alla kända avseenden, vilket ingen har någon riktigt bra förklaring till. När myonen upptäcktes i den kosmiska strålningen på 1930-talet ska fysikern Isidor Rabi ha undrat vem som hade beställt den. Tyngden har ett pris: bara elektronen är stabil. Myonen lever i genomsnitt drygt två miljondels sekunder och tauonen mindre än en biljondels sekund, sedan faller de sönder till lättare partiklar.' },
      { type: 'p', html: 'Naturen tycks dessutom bokföra leptonerna. I varje uppmätt reaktion är antalet leptoner minus antalet antileptoner detsamma före och efter, och länge trodde man att bokföringen dessutom hölls separat för varje par. Just den strängare regeln visade sig gå att bryta: neutrinerna byter sort under färden, en effekt som kallas neutrinooscillation och som avslöjade att de har massa. Att elektronen är stabil beror till sist på samma bokföring i kombination med att den är den lättaste laddade leptonen. Det finns helt enkelt ingenting lättare för den att bli.' }
    ]
  },
  {
    id: 'gluon',
    term: 'Gluon',
    former: ['gluon', 'gluonen', 'gluoner', 'gluonerna', 'gluonutbyte', 'gluonutbytet'],
    kort: 'Partikeln som förmedlar den starka kraften mellan kvarkar. Till skillnad från ljusets fotoner drar gluonerna även i varandra, och det är därför kraften inte försvagas med avståndet.',
    relaterade: ['stark-vaxelverkan', 'kvark', 'standardmodellen', 'baryon'],
    body: [
      { type: 'p', html: 'Varje naturkraft förmedlas av en budbärarpartikel som kastas fram och tillbaka mellan de kroppar som påverkar varandra. Elektromagnetismen har fotonen, den svaga kraften har W- och Z-partiklarna, och den starka kraften har gluonen. Namnet kommer av engelskans <em>glue</em>, lim, vilket beskriver uppgiften väl: gluonerna limmar ihop kvarkarna till protoner och neutroner, och håller sedan ihop protonerna och neutronerna till atomkärnor. Gluonen saknar massa och rör sig med ljusets hastighet, men den lämnar aldrig partikeln den arbetar inuti.' },
      { type: 'p', html: 'Skälet till att den inte gör det är att gluonen själv bär den laddning den förmedlar. Den starka kraftens laddning kallas färgladdning och finns i tre varianter, och en gluon bär alltid en färg och en antifärg samtidigt. Följden är att gluoner drar i varandra, medan fotoner går rakt igenom varandra utan att märka något. Ett elektriskt fält breder därför ut sig i rymden och tunnas ut, medan gluonfältet i stället dras ihop till en smal sträng mellan kvarkarna. Strängen tunnas inte ut med avståndet, och det är exakt därför den starka kraften inte avtar och ingen kvark kommer loss.' },
      { type: 'p', html: 'Det mesta av din egen vikt sitter faktiskt i gluoner. Lägger man ihop massorna hos protonens tre kvarkar får man bara omkring en procent av protonens massa. Resten är rörelseenergi hos kvarkarna och energi i gluonfältet, som räknas om till massa enligt <em>E</em> = <em>m</em> · <em>c</em><sup>2</sup>. Gluonerna själva såg man första gången 1979 vid en acceleratoranläggning i Hamburg, där kollisionerna ibland gav tre knippen av partiklar i stället för de två som väntades. Det tredje knippet var en gluon som hade slitits loss och klätt sig i nya partiklar.' }
    ]
  },
  {
    id: 'fermion',
    term: 'Fermion',
    former: ['fermion', 'fermionen', 'fermioner', 'fermionerna', 'fermionisk', 'fermioniska', 'pauliprincipen', 'paulis uteslutningsprincip', 'uteslutningsprincipen'],
    kort: 'En partikel av den familj som aldrig kan dela kvanttillstånd med en likadan partikel. Det är den regeln som ger materien utsträckning och atomerna deras skalstruktur.',
    relaterade: ['boson', 'spinn', 'kvantmekanik', 'kvark'],
    body: [
      { type: 'p', html: 'Alla partiklar hör till en av två familjer, och gränsen dras av spinnet, ett slags inbyggd rotation som bara kan anta bestämda värden. Partiklar med halvtaligt spinn kallas fermioner efter Enrico Fermi. Dit hör allt som materia är byggd av: elektroner, kvarkar, protoner, neutroner och neutriner. Partiklar med heltaligt spinn kallas i stället bosoner, och dit hör kraftbärarna som fotonen. Uppdelningen låter formell, men den ger de två familjerna helt olika beteenden.' },
      { type: 'p', html: 'Fermionernas kännetecken är att två likadana aldrig kan befinna sig i exakt samma tillstånd samtidigt. Regeln kallas Paulis uteslutningsprincip, och den är orsaken till att världen ser ut som den gör. Elektronerna i en atom kan inte alla lägga sig innerst där energin är lägst, utan tvingas fylla på utåt skal för skal. Det är den påtvingade fördelningen som ger grundämnena olika kemiska egenskaper och som gör det periodiska systemet begripligt. Samma spärr gör också att materia tar plats: din hand går inte genom bordet därför att elektronerna i de två ytorna vägrar dela tillstånd.' },
      { type: 'p', html: 'Spärren kan bära upp hela himlakroppar. I en vit dvärg och i en neutronstjärna har fusionen upphört, och det som hindrar gravitationen från att pressa ihop stjärnan är att fermionerna helt enkelt inte kan trängas närmare varandra. Sammansatta objekt räknas efter antalet byggstenar: med ett udda totalt antal protoner, neutroner och elektroner uppträder atomen som en fermion, med ett jämnt som en boson. Helium-3 och helium-4 hamnar därför i var sin familj och beter sig helt olika vid låga temperaturer. Och kopplas två fermioner ihop parvis, som elektronerna i en supraledare, uppträder paret utåt som en boson.' }
    ]
  },
  {
    id: 'kvantcyklotron',
    term: 'Kvantcyklotron',
    former: ['kvantcyklotron', 'kvantcyklotronen', 'kvantcyklotroner', 'kvantcyklotronerna'],
    kort: 'En enda laddad partikel som går runt i ett starkt magnetfält och är så nedkyld att dess rörelse bara kan ha bestämda energier. Forskarna kan då se den hoppa ett energisteg i taget.',
    relaterade: ['penningfalla', 'positron', 'magnetiskt-moment', 'spinn'],
    body: [
      { type: 'p', html: 'En laddad partikel i ett magnetfält går runt i en cirkel. Den magnetiska kraften drar hela tiden in den mot mitten, ungefär som snöret drar in en sten som du snurrar runt. Det märkliga är att antalet varv per sekund inte beror på farten: en snabbare partikel går i en större cirkel men hinner lika många varv. Varvtalet bestäms bara av partikelns laddning, dess massa och hur starkt magnetfältet är. Den rörelsen kallas cyklotronrörelse, efter en tidig sorts partikelaccelerator som byggde på samma princip.' },
      { type: 'p', html: 'Kyler man en enda partikel tillräckligt mycket händer något nytt. Kvantfysiken tillåter då bara vissa bestämda energier för rörelsen, som pinnarna på en stege med lika långt mellan varje pinne. Vid vanlig temperatur är stegen så små att partikeln hela tiden knuffas upp och ner av värmen, och ingen märker att energin är uppdelad i steg. Vid några tiondels grader över den absoluta nollpunkten ligger partikeln däremot stilla på den nedersta pinnen. Då kallas uppställningen en kvantcyklotron.' },
      { type: 'p', html: 'I en kvantcyklotron kan forskarna lyfta partikeln ett enda steg med mikrovågor och se när den faller tillbaka. Partikeln sitter i en penningfälla, och genom att mäta två frekvenser, hur snabbt den går runt och hur snabbt dess spinn vrider sig, kan man bestämma partikelns magnetiska moment. Med en elektron har det gett det noggrannaste mätvärde som finns för någon elementarpartikel, och år 2026 lyckades man för första gången bygga en kvantcyklotron med en positron.' }
    ]
  },
  {
    id: 'positronium',
    term: 'Positronium',
    former: ['positronium', 'positroniumet', 'positroniumatom', 'positroniumatomen', 'positroniumatomer', 'positroniumatomerna'],
    kort: 'En atom utan kärna: en elektron och en positron som kretsar kring varandra. Den lever bara en kort stund innan de två förintar varandra.',
    relaterade: ['positron', 'annihilation', 'antimateria'],
    body: [
      { type: 'p', html: 'En väteatom består av en tung proton och en lätt elektron som hålls ihop av den elektriska attraktionen mellan plus och minus. Byter man ut protonen mot en positron, elektronens antipartikel, får man positronium. Positronen har samma massa som elektronen, så ingen av dem sitter i mitten. I stället kretsar de kring en gemensam punkt mitt emellan sig, som två dansare som håller varandra i händerna.' },
      { type: 'p', html: 'Positronium har energinivåer precis som väte, men energierna är bara ungefär hälften så stora. Atomen är dessutom kortlivad. I sitt grundtillstånd förintas paret efter en tiondels nanosekund eller drygt hundra nanosekunder, beroende på hur de två partiklarnas spinn är riktade. Kvar blir gammastrålning.' },
      { type: 'p', html: 'Eftersom positronium saknar elektrisk laddning påverkas det inte av elektriska fält. Det kan utnyttjas för att leda in positroner i en fälla: en positron som tagit med sig en elektron glider obehindrat förbi de elektriska fälten, och först där fältet blir starkt nog slits paret isär och positronen fångas. Positronium används också för att pröva teorin för hur ljus och laddade partiklar växelverkar, eftersom atomen bara består av partiklar som man kan räkna exakt på.' }
    ]
  },
  {
    id: 'positron',
    term: 'Positron',
    former: ['positron', 'positronen', 'positroner', 'positronerna', 'antielektron', 'antielektronen'],
    kort: 'Elektronens antipartikel: samma massa, lika stor laddning, men positiv. Den var den första antipartikel som hittades, och i dag används den varje dag på sjukhus.',
    relaterade: ['antimateria', 'annihilation', 'betasonderfall', 'gammastralning'],
    body: [
      { type: 'p', html: 'År 1928 skrev Paul Dirac ner en ekvation som förenade kvantmekaniken med relativitetsteorin, och fick på köpet fram lösningar som beskrev en elektron med positiv laddning. Han valde att ta dem på allvar i stället för att stryka dem. Fyra år senare fotograferade Carl Anderson i den kosmiska strålningen ett spår som böjde av åt fel håll i ett magnetfält, men som i övrigt såg ut precis som en elektrons. Partikeln fick namnet positron. Den har exakt samma massa som elektronen och exakt lika stor laddning, fast med motsatt tecken, och är alltså elektronens antipartikel.' },
      { type: 'p', html: 'Positroner bildas på två vanliga sätt. Vissa instabila atomkärnor gör sig av med en överflödig proton genom att omvandla den till en neutron och skicka ut en positron tillsammans med en neutrino. Den andra vägen är parbildning: en energirik gammafoton som passerar nära en atomkärna kan förvandlas till ett elektron–positronpar, förutsatt att den bär minst den energi som de två massorna motsvarar. I materia blir positronen aldrig gammal. Den bromsas in på nolltid och möter en elektron, varvid båda förintas och blir gammastrålning.' },
      { type: 'p', html: 'Just den korta livslängden gör partikeln användbar. I en PET-kamera får patienten ett spårämne som sänder ut positroner, ofta socker märkt med fluor-18. Varje positron hinner bara någon millimeter innan den förintas, och de två fotonerna som då skickas ut far åt precis motsatta håll. En ring av detektorer runt patienten fångar upp båda, och eftersom de kom åt rakt motsatt håll vet man att förintelsen skedde någonstans på linjen mellan träffpunkterna. Miljontals sådana linjer räknas ihop till en bild av var i kroppen spårämnet samlats.' }
    ]
  },
  {
    id: 'annihilation',
    term: 'Annihilation',
    former: ['annihilation', 'annihilationen', 'annihilationer', 'annihilera', 'annihilerar', 'annihilerade'],
    kort: 'Det som händer när en partikel möter sin antipartikel: båda försvinner och hela deras massa blir energi. Det är den mest fullständiga energiomvandling naturen känner till.',
    relaterade: ['antimateria', 'positron', 'gammastralning', 'kvark'],
    body: [
      { type: 'p', html: 'Möter en elektron en positron finns efteråt ingen av dem kvar. Massan försvinner inte ur räkningen utan omvandlas till energi enligt <em>E</em> = <em>m</em> · <em>c</em><sup>2</sup>, och energin far i väg som strålning. Det som gör processen anmärkningsvärd är att den tar allt. I en kärnreaktor omvandlas ungefär en tusendel av bränslets massa till energi, i solens fusion knappt en procent, och när ved brinner en försvinnande liten bråkdel. Vid en annihilation är utbytet hundra procent.' },
      { type: 'p', html: 'Vad som kommer ut beror på vad som gick in. Ett elektron–positronpar i vila blir nästan alltid två gammafotoner som skickas åt exakt motsatta håll, var och en med en energi som motsvarar en elektronmassa. Riktningarna är inte en tillfällighet utan följer av att rörelsemängden måste bevaras: gick paret in med noll rörelsemängd måste fotonerna gå ut åt var sitt håll. Tyngre par ger i stället en skur av nya partiklar, och det är just den mekanismen som utnyttjas i acceleratorer där elektroner och positroner får kollidera. All energi finns då tillgänglig för att bygga något nytt.' },
      { type: 'p', html: 'Trots det perfekta utbytet är antimateria ingen energikälla. Det finns inga färdiga förråd att hämta ur, och att tillverka antimateria i en accelerator kostar långt mer energi än man någonsin får tillbaka. Den mängd som mänskligheten framställt väger tillsammans mindre än ett miljondels gram. Däremot ställer annihilationen en av kosmologins svåraste frågor. I det tidiga universum borde materia och antimateria ha bildats i lika delar och sedan utplånat varandra fullständigt, så att bara strålning återstod. Att det finns stjärnor och planeter betyder att naturen måste ha gynnat materien en aning.' }
    ]
  },
  {
    id: 'halveringstid',
    term: 'Halveringstid',
    former: ['halveringstid', 'halveringstiden', 'halveringstider', 'halveringstiderna'],
    kort: 'Den tid det tar för hälften av kärnorna i ett radioaktivt ämne att sönderfalla. Den är densamma hur mycket eller lite man har kvar, och går inte att påverka.',
    relaterade: ['radioaktivt-sonderfall', 'isotop', 'alfastralning', 'betasonderfall'],
    body: [
      { type: 'p', html: 'När en enskild atomkärna sönderfaller går inte att förutsäga. Den kan omvandlas i nästa sekund eller ligga stilla i miljarder år, och ingenting i kärnan avslöjar vilket. Men samlar man ihop tillräckligt många kärnor blir beteendet exakt. Efter en halveringstid återstår hälften, efter två halveringstider en fjärdedel, efter tre en åttondel. Efter tio halveringstider är mindre än en tusendel kvar. Kurvan planar ut men når aldrig riktigt noll, vilket är skälet till att man brukar räkna med att ett ämne är ofarligt först efter omkring tio halveringstider.' },
      { type: 'p', html: 'Det märkliga är att kärnor inte åldras. En kärna som legat orörd sedan jorden bildades har exakt samma chans att sönderfalla under nästa sekund som en kärna som skapades nyss. Där skiljer sig radioaktivitet från nästan allt annat vi har erfarenhet av: människor, bilar och glödlampor slits, medan en atomkärna saknar minne. Halveringstiden går heller inte att ändra. Värme, tryck, kemiska reaktioner och magnetfält lämnar den i stort sett opåverkad, eftersom processen sker i kärnan medan all vardagskemi utspelar sig bland elektronerna långt utanför.' },
      { type: 'p', html: 'Spännvidden mellan olika ämnen är svindlande. Vissa konstgjorda kärnor lever bråkdelar av en miljondels sekund, medan uran-238 har halveringstiden 4,5&nbsp;miljarder år, ungefär jordens ålder. Just därför finns det fortfarande uran i berggrunden. Regelbundenheten gör sönderfallet till en klocka: kol-14 med sina 5&nbsp;730&nbsp;år låter arkeologer åldersbestämma organiskt material, och uran i bergarter används för att datera själva jorden. Inom sjukvården väljer man tvärtom medvetet kortlivade ämnen, som jod-131 med sina åtta dagar, så att stråldosen klingar av snabbt när undersökningen är gjord.' }
    ]
  },
  {
    id: 'alfastralning',
    term: 'Alfastrålning',
    former: ['alfastrålning', 'alfastrålningen', 'alfasönderfall', 'alfasönderfallet', 'alfapartikel', 'alfapartikeln', 'alfapartiklar', 'alfapartiklarna', 'alfastrålare', 'alfastrålaren'],
    kort: 'Strålning av heliumkärnor som kastas ut ur tunga atomkärnor. Den är den mest joniserande strålningssorten men stoppas av ett pappersark.',
    relaterade: ['radioaktivt-sonderfall', 'halveringstid', 'tunneleffekt', 'isotop'],
    body: [
      { type: 'p', html: 'En alfapartikel är två protoner och två neutroner som sitter ihop, alltså en heliumkärna. Kombinationen är ovanligt hårt bunden, och därför kan en tung atomkärna vinna energi på att kasta ut hela paketet på en gång. Protontalet minskar då med två och nukleontalet (masstalet) med fyra: uran-238 blir torium-234. Nästan bara riktigt tunga kärnor sönderfaller på det sättet, eftersom det krävs att de många protonerna stöter bort varandra tillräckligt kraftigt för att paketet ska löna sig.' },
      { type: 'p', html: 'Egentligen borde alfapartikeln inte komma ut alls. Den är fången bakom en energibarriär som den enligt klassisk fysik saknar energi att ta sig över, ungefär som en boll som inte orkar upp över kanten på en skål. Att den ändå kommer ut beror på kvantmekanikens tunneleffekt: partikeln har en liten chans att helt enkelt dyka upp på andra sidan. Chansen per försök är minimal men försöken är många, och eftersom sannolikheten beror mycket känsligt på barriärens höjd blir halveringstiderna vitt skilda. Några alfastrålare lever mikrosekunder, andra miljarder år.' },
      { type: 'p', html: 'Alfapartikeln är tung och dubbelt laddad, och därför river den loss elektroner ur allt den passerar. Energin tar slut redan efter några centimeter i luft, och ett pappersark eller det yttersta hudlagret räcker för att stoppa den. Utanför kroppen är alfastrålning alltså tämligen ofarlig. Kommer källan in i kroppen blir bilden den motsatta: hela energin lämnas då i en liten mängd levande vävnad. Det är därför radon i inomhusluft räknas som den största enskilda strålkällan i svenska hem, medan samma ämne på utsidan av huden inte hade betytt något.' }
    ]
  },
  {
    id: 'betasonderfall',
    term: 'Betasönderfall',
    former: ['betasönderfall', 'betasönderfallet', 'betasönderfallen', 'betastrålning', 'betastrålningen', 'betapartikel', 'betapartikeln', 'betapartiklar', 'betastrålare', 'betaomvandling', 'betaomvandlingen'],
    kort: 'Sönderfallet där en neutron blir en proton eller tvärtom, och kärnan skickar ut en elektron eller en positron tillsammans med en neutrino. Grundämnet ändras, men antalet kärnpartiklar är detsamma.',
    relaterade: ['svag-vaxelverkan', 'radioaktivt-sonderfall', 'neutrino', 'positron'],
    body: [
      { type: 'p', html: 'Har en atomkärna för många neutroner i förhållande till protoner kan den rätta till obalansen genom att göra om en neutron till en proton. Ut ur kärnan skickas då en elektron och en antineutrino. Kärnan flyttar ett steg uppåt i det periodiska systemet, men antalet kärnpartiklar är oförändrat, så kol-14 blir kväve-14. Med för många protoner går det åt andra hållet: en proton blir en neutron, och ut kommer en positron och en neutrino. De utkastade elektronerna kallades betastrålning långt innan någon visste att de var elektroner.' },
      { type: 'p', html: 'Betasönderfallet gav upphov till en av fysikhistoriens största gåtor. Vid alfasönderfall får partikeln alltid samma energi, som väntat när något delar sig i två delar. Vid betasönderfall varierade elektronens energi i stället slumpmässigt upp till ett tak, och energi tycktes helt enkelt försvinna. Niels Bohr var beredd att offra energiprincipen. Wolfgang Pauli föreslog 1930 den mindre drastiska lösningen: att det följde med en tredje partikel som var oladdad, nästan masslös och därför osynlig för alla detektorer. Neutrinon påvisades experimentellt först ett kvartssekel senare.' },
      { type: 'p', html: 'Sönderfallet drivs av den svaga växelverkan, den enda kraft som kan byta sort på en kvark. Eftersom den kraften verkar så sällan går processen långsamt: en fri neutron lever i genomsnitt en kvart innan den blir en proton, medan reaktioner som styrs av den starka kraften är över på ofattbart mycket kortare tid. Trögheten är avgörande för oss. Det första steget i solens fusionskedja, där två protoner slås ihop och den ena samtidigt blir en neutron, styrs av samma svaga växelverkan, och det är därför solen brinner i miljarder år i stället för att explodera. Betapartiklar är dessutom lättare att skärma av än gammastrålning men går längre än alfapartiklar: några millimeter aluminium räcker.' }
    ]
  },
  {
    id: 'kvantsprang',
    term: 'Kvantsprång',
    former: ['kvantsprång', 'kvantsprånget', 'kvantsprången', 'kvanthopp', 'kvanthoppet', 'kvanthoppen', 'kvanthoppande', 'kvanthoppandet'],
    kort: 'Att ett litet system byter energitillstånd utan att passera något läge däremellan. Skiftet sker på en gång, och tidpunkten går inte att räkna ut i förväg.',
    relaterade: ['fonon', 'qubit', 'dekoherens', 'foton'],
    body: [
      { type: 'p', html: 'Tänk dig en trappa utan lutande plan. Den som ska upp eller ner står antingen på ett steg eller på ett annat, aldrig halvvägs. Så beter sig energin hos små system: en elektron i en atom, en svängande struktur på ett chip, ljuset i ett hålrum mellan två speglar. De kan bara ha vissa bestämda energier, och när energin ändras sker det som ett hopp mellan två av dem. Att hoppet kallas språng är alltså inte en bild för något dramatiskt, utan en beskrivning av att mellanlägena inte finns.' },
      { type: 'p', html: 'Det mest överraskande är när. Ett system som ligger på ett högre steg har samma chans att falla ner under varje sekund det väntar, oavsett hur länge det redan har legat där. Man kan därför räkna ut en genomsnittlig livslängd över många försök, men aldrig säga i förväg vilken sekund just det här systemet ska hoppa. Radioaktiva atomkärnor beter sig på precis samma sätt, och det är därför halveringstiden gäller för en stor mängd kärnor men inte säger något alls om en enskild kärna.' },
      { type: 'p', html: 'Niels Bohr lade in sådana språng i sin atommodell redan 1913, och tanken blev genast omstridd: Erwin Schrödinger hoppades in i det sista att de skulle visa sig vara en illusion som följde av att man mätte på miljarder atomer samtidigt. Frågan avgjordes först när tekniken hann ifatt och enstaka system kunde hållas isolerade och avlästa gång på gång. Sprången har därefter setts hos enskilda joner i en fälla, hos ljus i en spegelkavitet och hos mekaniska svängningar i nedkylda kretsar. För den som bygger kvantdatorer är de inte bara en kuriositet: ser man ögonblicket då en energiportion försvinner går felet att upptäcka medan beräkningen pågår.' }
    ]
  },
  {
    id: 'qubit',
    term: 'Qubit',
    former: ['qubit', 'qubiten', 'qubitar', 'qubitarna', 'kvantbit', 'kvantbiten', 'kvantbitar', 'kvantbitarna', 'logisk qubit', 'logiska qubitar', 'fysisk qubit', 'fysiska qubitar'],
    kort: 'Kvantdatorns minnescell. Till skillnad från en vanlig bit, som är antingen noll eller ett, kan en qubit befinna sig i en superposition av båda, men bara fram till att den läses av.',
    relaterade: ['kvantdator', 'dekoherens', 'kvantsammanflatning', 'kvantmekanik'],
    body: [
      { type: 'p', html: 'En vanlig dator lagrar allt som bitar, strömbrytare som står i ett av två lägen. En qubit är i stället ett kvantsystem med två tillstånd, och kvantmekaniken tillåter det att befinna sig i en superposition av båda samtidigt. Det betyder inte att qubiten i hemlighet är noll eller ett och att vi bara saknar upplysningen. Blandningen är verklig och går att mäta på indirekta sätt. Men i samma ögonblick som man läser av den faller den ihop till ett vanligt svar, noll eller ett, och blandningen är borta för gott.' },
      { type: 'p', html: 'Styrkan visar sig först när flera qubitar kopplas ihop. Två qubitar kan sammanflätas så att de bildar ett enda gemensamt tillstånd i stället för två separata, och ett system med ett visst antal qubitar beskrivs av två upphöjt till det antalet. Redan trehundra qubitar ger fler kombinationer än det finns atomer i det synliga universum. Det är ändå ingen mirakelmaskin. Eftersom avläsningen bara ger ett enda svar består konsten i att skriva algoritmer där de felaktiga svaren släcker ut varandra genom interferens medan det rätta förstärks, och sådana algoritmer känner man bara till för en handfull problemtyper.' },
      { type: 'p', html: 'En qubit kan byggas på många sätt. Vanligast i dag är små supraledande kretsar som kyls till nära absoluta nollpunkten, men det går också att använda enskilda joner som hålls svävande i en fälla, ljusets fotoner, eller spinnet hos en enda atom i kisel. Gemensamt för dem alla är skörheten: minsta störning från omgivningen suddar ut superpositionen. Därför skiljer man på fysiska qubitar och logiska. En logisk qubit är en pålitlig räkneenhet som byggs av hundratals eller tusentals fysiska qubitar som ständigt kontrollerar varandra.' }
    ]
  },
  {
    id: 'dekoherens',
    term: 'Dekoherens',
    former: ['dekoherens', 'dekoherensen', 'dekoherera', 'dekohererar', 'dekohererat', 'dekoherenstid', 'dekoherenstiden'],
    kort: 'Att ett kvanttillstånd läcker information till sin omgivning så att superpositionen suddas ut. Det är den främsta förklaringen till varför kvantfysikens märkligheter inte syns i vardagen.',
    relaterade: ['kvantmekanik', 'qubit', 'kvantdator', 'kvantsammanflatning'],
    body: [
      { type: 'p', html: 'En superposition håller bara så länge omgivningen inte vet vilket av alternativen som gäller. I dubbelspaltförsöket ger en elektron ett randmönster så länge ingen kan avgöra vilken spalt den tog. Går det på något sätt att få reda på vägen försvinner ränderna, och det spelar ingen roll om någon faktiskt tittar efter. Det räcker att upplysningen finns någonstans i världen. Dekoherens är namnet på precis det: att information om systemets tillstånd sipprar ut, en luftmolekyl som studsar emot, en värmefoton som sänds ut, en liten skakning i underlaget.' },
      { type: 'p', html: 'Hastigheten beror våldsamt på hur stort systemet är. En ensam atom i vakuum kan hålla sitt tillstånd i sekunder. Ett dammkorn i vanlig luft träffas av så många molekyler varje sekund att superpositionen är utsuddad långt innan något mätinstrument hinner reagera, och för en katt är tiden så kort att den saknar praktisk mening. Det är därför vi aldrig ser vardagsföremål på två ställen samtidigt. Kvantmekaniken slutar inte gälla för stora ting, men effekterna göms undan så snabbt att världen ser klassisk ut.' },
      { type: 'p', html: 'För den som bygger kvantdatorer eller känsliga mätinstrument är dekoherensen huvudmotståndaren. Den sätter en tidsgräns för hur många räkneoperationer som hinner utföras innan tillståndet är förstört, och den är skälet till att maskinerna kyls till nära absoluta nollpunkten, ställs i vakuum och skärmas av från magnetfält och vibrationer. Eftersom isolering aldrig blir fullständig kompletteras den med felkorrigering, där många fysiska enheter kontrollerar varandra. Värt att lägga märke till är att ingen medveten observatör behövs. Omgivningen räcker gott.' }
    ]
  },
  {
    id: 'deuterium',
    term: 'Deuterium',
    former: ['deuterium', 'deuteriumet', 'deuteron', 'deuteronen', 'deuteroner', 'deuteronerna', 'tungt väte', 'tunga vätet', 'tungt vatten', 'tunga vattnet'],
    kort: 'Tungt väte: en väteatom vars kärna innehåller en neutron vid sidan av protonen. Det finns naturligt i allt vatten, men bara i ungefär en väteatom av sextusen.',
    relaterade: ['isotop', 'tritium', 'karnfusion', 'radioaktivt-sonderfall'],
    body: [
      { type: 'p', html: 'Vanligt väte har den enklaste tänkbara kärnan: en ensam proton. Deuterium är samma grundämne men med en neutron bredvid protonen, vilket gör atomen ungefär dubbelt så tung. Kärnan i sig kallas deuteron. Kemiskt beter sig deuterium nästan precis som vanligt väte, eftersom kemin styrs av elektronerna och elektronantalet är detsamma, men den fördubblade massan märks i reaktionshastigheter och i hur molekylerna svänger. Isotopen upptäcktes 1931 av Harold Urey, som fick Nobelpriset i kemi bara tre år senare. Till skillnad från sin tyngre släkting tritium är deuterium fullständigt stabilt.' },
      { type: 'p', html: 'Ersätter man båda väteatomerna i en vattenmolekyl med deuterium får man tungt vatten. Det ser ut som vanligt vatten men är omkring en tiondel tyngre, fryser vid knappt fyra grader och kokar drygt en grad över hundra. I kärnkraftverk används det som moderator, alltså som ett ämne som bromsar neutronerna utan att svälja dem, vilket gör det möjligt att driva en reaktor på naturligt uran. I små mängder är tungt vatten ofarligt att dricka, men skulle en stor del av kroppens vatten bytas ut skulle cellernas kemi gå för långsamt.' },
      { type: 'p', html: 'Deuterium är också fusionsforskningens viktigaste bränsle. Reaktionen mellan en deuteron och en tritiumkärna är den lättaste att få igång, och deuterium finns i praktiken i obegränsad mängd i havsvatten. Utöver det är isotopen ett kosmologiskt mätinstrument. Allt deuterium i universum bildades under de första minuterna efter big bang, och i stjärnornas inre förbrukas det men bildas aldrig. Hur mycket som finns kvar i orörda gasmoln säger därför hur tät den vanliga materien var i det tidiga universum, och den siffran stämmer väl med vad helt andra mätningar av bakgrundsstrålningen ger.' }
    ]
  },
  {
    id: 'tritium',
    term: 'Tritium',
    former: ['tritium', 'tritiumet', 'triton', 'tritonen', 'tritiumkärna', 'tritiumkärnan', 'tritiumkärnor'],
    kort: 'Den tyngsta väteisotopen, med två neutroner i kärnan. Den är radioaktiv med en halveringstid på drygt tolv år och används i fusionsforskning och i självlysande skyltar.',
    relaterade: ['deuterium', 'isotop', 'karnfusion', 'betasonderfall'],
    body: [
      { type: 'p', html: 'Tritium är väte med två neutroner i kärnan vid sidan av protonen, alltså ungefär tre gånger så tungt som vanligt väte. Till skillnad från sina båda lättare släktingar är det radioaktivt. Genom betasönderfall blir tritium till helium-3, med en halveringstid på drygt tolv år. Elektronerna som skickas ut är ovanligt energifattiga och stoppas av ett pappersark eller av det yttersta hudlagret, så tritium utgör ingen fara utifrån. Kommer ämnet in i kroppen är bedömningen en annan, och eftersom tritium beter sig kemiskt som väte blandar det sig lätt med kroppens vatten.' },
      { type: 'p', html: 'Naturligt finns nästan inget tritium. Små mängder bildas hela tiden högt uppe i atmosfären när kosmisk strålning träffar luftens kväve och syre, men eftersom halveringstiden är kort hinner ämnet aldrig samlas. Det som används framställs i stället i kärnreaktorer, oftast genom att låta neutroner träffa litium. Tillverkningen är svår och dyr, och världens samlade förråd väger bara några tiotal kilogram, vilket gör tritium till ett av de mest kostsamma ämnen som hanteras i industriell skala.' },
      { type: 'p', html: 'Den viktigaste användningen är fusion. Reaktionen mellan deuterium och tritium kräver lägst temperatur av alla tänkbara fusionsreaktioner och är därför den som stora försöksanläggningar satsar på. Att bränslet är svårt att få tag på är en av de verkliga svårigheterna, och tanken är att framtida reaktorer ska tillverka sitt eget tritium ur litium i väggarna. Ämnet syns också i vardagen: i självlysande nödskyltar och urtavlor sitter tritiumgas i små glasrör med lysämne på insidan, som lyser i årtionden utan batteri. Inom hydrologin används det för att åldersbestämma ungt grundvatten.' }
    ]
  },
  {
    id: 'bandgap',
    term: 'Bandgap',
    former: ['bandgap', 'bandgapet', 'bandgapen', 'energigap', 'energigapet', 'valensband', 'valensbandet', 'ledningsband', 'ledningsbandet'],
    kort: 'Det energisprång en elektron i ett fast ämne måste ta för att komma loss ur sin bindning och kunna leda ström. Gapets bredd avgör om materialet är metall, halvledare eller isolator.',
    relaterade: ['halvledare', 'dopning', 'kvantmekanik', 'foton'],
    body: [
      { type: 'p', html: 'I en ensam atom kan elektronerna bara ha vissa bestämda energier. Sätter man ihop ofattbart många atomer till ett fast ämne smetas de skarpa energinivåerna ut till breda band. Det lägre bandet, valensbandet, rymmer elektronerna som sitter fast i bindningarna mellan atomerna. Det övre, ledningsbandet, rymmer dem som kan vandra fritt genom materialet och alltså bära ström. Mellan de två finns ett förbjudet område där ingen elektron kan befinna sig, och det är bandgapet.' },
      { type: 'p', html: 'Gapets bredd avgör materialets karaktär. I en metall finns inget gap alls utan banden överlappar, och därför leder metaller ström vid alla temperaturer. I en isolator som diamant är gapet så brett att praktiskt taget ingen elektron någonsin tar sig över. Kisel ligger mittemellan, med ett gap på drygt en elektronvolt. Vid rumstemperatur bär värmerörelsen bara någon hundradels elektronvolt i genomsnitt, men enstaka elektroner får mycket mer än genomsnittet och lyckas hoppa. Just därför leder en halvledare bättre ju varmare den blir, medan en metall gör tvärtom.' },
      { type: 'p', html: 'Bandgapet bestämmer också färgen. En foton kan bara lyfta upp en elektron om den bär mer energi än gapet, vilket gör kisel ogenomskinligt för synligt ljus men genomskinligt för infrarött. Åt andra hållet gäller att en elektron som faller tillbaka ner sänder ut en foton med ungefär gapets energi, och det är så en lysdiod arbetar. Röda lysdioder var lätta att göra, medan blått krävde ett material med betydligt bredare gap. Lösningen med galliumnitrid gav Nobelpriset i fysik 2014. I en solcell handlar det i stället om att välja ett gap som varken slösar bort de energirika fotonerna eller missar de svaga.' }
    ]
  },
  {
    id: 'dopning',
    term: 'Dopning',
    former: ['dopning', 'dopningen', 'dopa', 'dopar', 'dopad', 'dopat', 'dopade', 'dopämne', 'dopämnet', 'dopämnen', 'n-dopad', 'n-dopat', 'p-dopad', 'p-dopat', 'n-typ', 'p-typ', 'bordopad', 'bordopade', 'bordopat'],
    kort: 'Att med avsikt blanda in en liten mängd främmande atomer i ett halvledarmaterial för att styra hur det leder ström. En atom på en miljon kan räcka.',
    relaterade: ['halvledare', 'bandgap', 'pn-overgang', 'nanoskala'],
    body: [
      { type: 'p', html: 'Rent kisel är en dålig ledare. Varje kiselatom har fyra elektroner ytterst och delar dem med sina fyra grannar, så alla elektroner sitter uppbundna i bindningar och nästan ingen är fri att vandra. Byter man ut en enstaka kiselatom mot en fosforatom, som har fem elektroner ytterst, blir en elektron över. Den sitter löst och kan röra sig genom materialet, som därmed har fått rörliga negativa laddningar och kallas n-dopat. Använder man i stället bor, med tre elektroner ytterst, fattas det en elektron i en bindning. Tomrummet kallas hål, och när grannelektroner hoppar in i det förflyttar sig hålet som om det vore en positiv laddning. Materialet kallas då p-dopat.' },
      { type: 'p', html: 'Det anmärkningsvärda är hur litet som behövs. En främmande atom på en miljon kiselatomer kan ändra ledningsförmågan tusenfalt. Just därför måste utgångsmaterialet vara extremt rent, renare än nästan allt annat som tillverkas industriellt, för annars skulle oavsiktliga föroreningar dränka den avsiktliga inblandningen. Dopningen görs antingen genom att låta ämnet diffundera in i het kisel, eller genom jonimplantation, där dopatomerna joniseras och skjuts in i ytan med en liten accelerator. Med masker och etsning styrs var i skivan varje sort ska hamna.' },
      { type: 'p', html: 'Hela elektronikindustrin vilar på det här greppet. Först när man kan lägga n-dopade och p-dopade områden intill varandra med kontroll på mikrometern går det att bygga en pn-övergång, och därmed dioder, transistorer, lysdioder och solceller. Ett modernt processorchip innehåller tiotals miljarder sådana områden på en yta mindre än en tumnagel. Samma tanke används i andra material för andra ändamål: att dopa ett värmeledande material kan höja dess termoelektriska verkningsgrad, och att dopa en kristall med enstaka främmande joner är vad som gör den till ett lasermaterial.' }
    ]
  },
  {
    id: 'pn-overgang',
    term: 'PN-övergång',
    former: ['pn-övergång', 'pn-övergången', 'pn-övergångar', 'pn-övergångarna', 'utarmningszon', 'utarmningszonen'],
    kort: 'Skarven mellan ett n-dopat och ett p-dopat område i en halvledare. Den släpper fram ström åt bara ett håll och är grunden i dioder, transistorer, lysdioder och solceller.',
    relaterade: ['halvledare', 'dopning', 'bandgap', 'termoelektrisk-effekt'],
    body: [
      { type: 'p', html: 'Låt ett n-dopat område, med elektroner i överskott, gränsa till ett p-dopat område, med hål i överskott. Vid skarven vandrar genast en del elektroner över och fyller igen hålen på andra sidan. Kvar i gränszonen blir de fastsittande atomerna, laddade eftersom de förlorat eller vunnit en elektron, och de bygger upp ett elektriskt fält över skarven. Fältet motverkar fortsatt vandring, och till slut ställer det in sig i jämvikt. Zonen är då tömd på rörliga laddningar och det står en inbyggd spänning över den, i kisel några tiondels volt.' },
      { type: 'p', html: 'Kopplar man en yttre spänning åt det håll som motverkar det inbyggda fältet krymper den tomma zonen, och vid några tiondels volt börjar strömmen flyta obehindrat. Kopplar man åt andra hållet vidgas zonen i stället och strömmen stryps nästan helt. Komponenten leder alltså åt ett håll men inte åt det andra, och det är precis vad en diod är. Egenskapen används för att göra om växelspänning till likspänning, för att skydda kretsar mot felvänd inkoppling och som byggsten i transistorn, där två övergångar sitter rygg mot rygg och den ena styr strömmen genom den andra.' },
      { type: 'p', html: 'Samma skarv fungerar också åt båda hållen mellan ström och ljus. Skickar man ström genom övergången faller elektroner ner i hålen och gör sig av med skillnaden i energi som ljus, vilket är en lysdiod. Låter man i stället ljus falla in slår varje foton loss ett elektron–hålpar, och det inbyggda fältet i gränszonen drar isär de två åt var sitt håll innan de hinner återförenas. Då flyter en ström ut i en yttre krets, och komponenten är en solcell. Det är alltså samma enkla skarv som lyser upp en skärm och som förser ett hustak med elektricitet.' }
    ]
  },
  {
    id: 'diod',
    term: 'Diod',
    former: ['diod', 'dioden', 'dioder', 'dioderna', 'likriktare', 'likriktaren', 'likriktardiod', 'lysdiod', 'lysdioden', 'lysdioder', 'lysdioderna', 'fotodiod', 'fotodioden', 'fotodioder', 'zenerdiod', 'zenerdioden', 'laserdiod', 'laserdioden', 'laserdioder', 'varaktordiod', 'varaktordioden', 'varaktordioder'],
    kort: 'En komponent som släpper fram ström åt bara ett håll. Den bygger på skarven mellan två olika dopade halvledarområden, och finns i varianter som lyser, som mäter ljus och som håller en spänning konstant.',
    relaterade: ['pn-overgang', 'halvledare', 'bandgap', 'dopning'],
    body: [
      { type: 'p', html: 'En diod är elektronikens backventil. Kopplas den åt ett håll leder den ström nästan obehindrat, kopplas den åt andra hållet spärrar den. I kisel krävs ungefär sju tiondels volt innan strömmen släpps fram, och den spänningen ligger sedan i stort sett fast hur mycket strömmen än ökar. Den enkla egenskapen är förvånansvärt användbar. Fyra dioder i en ring gör om växelspänning till likspänning i varje nätadapter, en enda diod skyddar en krets mot ett felvänt batteri, och en diod tvärs över en relälindning fångar upp den spänningsspik som annars uppstår när strömmen bryts.' },
      { type: 'p', html: 'Det som gör susen sitter inne i komponenten, i skarven mellan ett n-dopat och ett p-dopat halvledarområde. En yttre spänning åt det ena hållet krymper det tomma bältet vid skarven så att laddningarna kan passera, medan en spänning åt det andra hållet vidgar bältet och stryper strömmen. Drivs spärrspänningen tillräckligt högt bryter strömmen ändå igenom. Det låter som ett haveri, men i en zenerdiod är genombrottet själva poängen: spänningen över den håller sig då mycket stabil, vilket används som referens i mätkretsar och nätaggregat.' },
      { type: 'p', html: 'Familjen är stor, eftersom samma skarv också kopplar ihop ström med ljus. I en lysdiod faller elektronerna ner i tomma platser och gör sig av med energiskillnaden som ljus, och färgen bestäms av materialets bandgap. En fotodiod arbetar tvärtom och gör om infallande ljus till ström, vilket används i allt från fjärrkontrollmottagare till solceller. En laserdiod är en lysdiod med speglar i ändarna som tvingar ljuset i takt, och sitter i varje streckkodsläsare och i fiberoptikens sändare. I en varaktordiod utnyttjas i stället att det tomma bältet vid skarven blir bredare eller smalare med spänningen, så att komponenten fungerar som en kondensator vars värde går att ställa in elektriskt. De första dioderna var för övrigt inte halvledare alls utan vakuumrör, där elektroner kokades loss från en glödtråd och bara kunde flyga åt ett håll.' }
    ]
  },
  {
    id: 'pulsar',
    term: 'Pulsar',
    former: ['pulsar', 'pulsaren', 'pulsarer', 'pulsarerna', 'millisekundpulsar', 'millisekundpulsarer', 'pulsartidtagning'],
    kort: 'En roterande neutronstjärna vars strålknippe sveper förbi jorden som ljuset från en fyr. Pulserna kommer så regelbundet att de kan mäta sig med atomklockor.',
    relaterade: ['neutronstjarna', 'magnetar', 'supernova', 'relativitetsteori'],
    body: [
      { type: 'p', html: 'Sommaren 1967 upptäckte doktoranden Jocelyn Bell Burnell en radiosignal som återkom med en regelbundenhet ingen astronomisk källa förväntades ha: en puls var 1,34&nbsp;sekund. Signalen var så exakt att den först skämtsamt fick beteckningen LGM-1, efter engelskans <em>little green men</em>. Förklaringen visade sig vara långt mer intressant än utomjordingar. Källan var en neutronstjärna, den hoppressade resten av en exploderad stjärna, som roterar mycket snabbt och sänder ut ett smalt knippe strålning.' },
      { type: 'p', html: 'Mekanismen liknar en fyr. Neutronstjärnan har ett enormt magnetfält vars axel oftast lutar i förhållande till rotationsaxeln, och strålningen skickas ut i en smal kon från trakten kring magnetpolerna. Varje gång konen råkar svepa över jorden registrerar vi en puls. Vi ser alltså bara de pulsarer vars strålknippe råkar peka åt vårt håll. Perioderna varierar från flera sekunder ner till någon millisekund, och de allra snabbaste snurrar över sjuhundra varv i sekunden, vilket motsvarar en yta som rör sig med en betydande del av ljusets hastighet.' },
      { type: 'p', html: 'Regelbundenheten gör pulsarerna till kosmiska klockor. De saktar visserligen in långsamt när rotationsenergin strålas bort, men avmattningen är så jämn att pulstiderna kan förutsägas många år framåt. Just den precisionen gav det första övertygande beviset för gravitationsvågor: i ett system med två neutronstjärnor krympte omloppsbanan år för år exakt så mycket som Einsteins teori förutsade om energi strålades bort som vågor i rumtiden, vilket belönades med Nobelpriset 1993. I dag används ett nät av millisekundpulsarer som en detektor i galaktisk skala, för att söka efter mycket långsamma gravitationsvågor.' }
    ]
  },
  {
    id: 'handelsehorisont',
    term: 'Händelsehorisont',
    former: ['händelsehorisont', 'händelsehorisonten', 'händelsehorisonter', 'schwarzschildradien', 'schwarzschildradie'],
    kort: 'Gränsen runt ett svart hål där det skulle krävas ljusets hastighet för att komma loss. Innanför den leder alla vägar inåt, och ingenting som passerar kan ta sig ut igen.',
    relaterade: ['svart-hal', 'relativitetsteori', 'neutronstjarna', 'kvasar'],
    body: [
      { type: 'p', html: 'Ju mer massa som pressas ihop på en liten yta, desto högre fart krävs för att slita sig loss från gravitationen. Räknar man ut vid vilken storlek den farten skulle nå ljusets hastighet får man det avstånd som kallas Schwarzschildradien, och den sfär som ligger på det avståndet är händelsehorisonten. Där finns ingen yta och inget material, bara en gräns i rummet. Radien växer i takt med massan, ungefär tre kilometer för varje solmassa. Solen skulle behöva klämmas ihop till en kula med tre kilometers radie för att bli ett svart hål, jorden till en kula med knappt en centimeters radie.' },
      { type: 'p', html: 'Det märkliga är att den som passerar horisonten inte märker något särskilt i just det ögonblicket, åtminstone inte vid ett riktigt tungt hål. För en betraktare på avstånd ser det däremot ut som om föremålet aldrig kommer fram: tiden går allt långsammare nära horisonten, ljuset blir alltmer rödförskjutet och till slut för svagt för att uppfattas. De två beskrivningarna motsäger inte varandra utan är två olika perspektiv på samma förlopp, precis som relativitetsteorin tillåter.' },
      { type: 'p', html: 'Horisonten har egenskaper som gör den till mer än en gräns. Dess yta kan bara växa, aldrig krympa, vilket gör att den beter sig som entropi i värmeläran, och därifrån följer tanken att ett svart hål har en temperatur och avger en ytterst svag strålning. Horisonten är också det som gör svarta hål fotograferbara. Ljuset böjs så kraftigt i närheten att den mörka skuggan på bilden är ungefär två och en halv gånger så bred som horisonten själv, och det var en sådan ring som avbildades för första gången i galaxen M87.' }
    ]
  },
  {
    id: 'straldos',
    term: 'Stråldos',
    former: ['stråldos', 'stråldosen', 'stråldoser', 'stråldoserna', 'absorberad dos', 'absorberade dosen', 'ekvivalent dos', 'ekvivalenta dosen'],
    kort: 'Ett mått på hur mycket energi som joniserande strålning lämnar kvar i ett material eller i en kropp. Det är dosen, inte strålkällans styrka i sig, som avgör skadan.',
    relaterade: ['radioaktivt-sonderfall', 'alfastralning', 'elektronmikroskop', 'gammastralning'],
    body: [
      { type: 'p', html: 'Den grundläggande storheten är absorberad dos: hur många joule strålningen lämnar kvar per kilogram av det bestrålade materialet. Enheten heter gray. Det förbryllande är hur liten energin är i förhållande till skadan. En dos över hela kroppen på fem gray är livshotande, men samma energi räcker bara till att höja kroppstemperaturen ungefär en tusendels grad. Skadan beror alltså inte på uppvärmning utan på att strålningen slår sönder enskilda molekyler, framför allt arvsmassan, en i taget.' },
      { type: 'p', html: 'Eftersom olika strålslag skadar olika mycket vid samma energi räknas dosen om till ekvivalent dos, med enheten sievert. Elektroner och gammastrålning räknas rakt av, medan alfapartiklar väger tjugo gånger tyngre, eftersom de lämnar all sin energi längs en mycket kort sträcka och därför river sönder ett litet område fullständigt. En genomsnittlig svensk får några millisievert per år, och den största delen kommer från radon i inomhusluften. En vanlig lungröntgen ligger långt under det, och en flygresa över Atlanten ger ungefär lika mycket som några dagars normal bakgrundsstrålning.' },
      { type: 'p', html: 'Dosen sätter också gränsen för vad man kan avbilda. I ett elektronmikroskop är det just elektronerna som ger bilden som samtidigt bryter sönder provet, så ett biologiskt prov tål bara ett visst antal innan det är förstört. Därför fotograferar man ofta med så få elektroner att varje enskild bild nästan drunknar i brus, och lägger sedan ihop tusentals bilder av likadana molekyler till en skarp bild. Samma avvägning finns i sjukvårdens röntgen: mer strålning ger tydligare bild, och konsten är att stanna vid den lägsta dos som ändå ger svar på frågan.' }
    ]
  },
  {
    id: 'skottbrus',
    term: 'Skottbrus',
    former: ['skottbrus', 'skottbruset', 'fotonbrus', 'fotonbruset', 'räknestatistik', 'poissonbrus', 'poissonbruset'],
    kort: 'Det oundvikliga skvalpet i varje mätning som räknar partiklar en och en. Räknar man i genomsnitt ett visst antal varierar utfallet med ungefär roten ur det antalet.',
    relaterade: ['standardkvantgransen', 'foton', 'elementarladdning', 'kvant-halleffekten'],
    body: [
      { type: 'p', html: 'Ställ en hink i regnet och räkna dropparna under en minut. Faller det i genomsnitt hundra droppar blir det sällan exakt hundra, utan utfallet varierar med ungefär tio åt endera hållet, alltså roten ur hundra. Dropparna kommer oberoende av varandra och vid slumpmässiga tidpunkter, och den sortens räkning har alltid den spridningen. Samma sak gäller varje mätning som bygger på att räkna partiklar: fotoner i en kamera, elektroner i en ledning, sönderfall i en geigermätare. Fysiker kallar skvalpet skottbrus.' },
      { type: 'p', html: 'Namnet myntades av Walter Schottky 1918, som hörde bruset i ett radiorör som ett svagt fräsande, likt hagel som hälls ut på en plåt. Det avgörande är hur bruset växer. Räknar man hundra partiklar är osäkerheten tio procent, räknar man tiotusen är den en procent. Det relativa bruset sjunker alltså bara som roten ur antalet, vilket betyder att en dubbelt så noggrann mätning kostar fyra gånger så många partiklar och därmed fyra gånger så lång tid. Kornigheten i ett foto taget i svag belysning är i huvudsak just detta, inte ett fel i kameran.' },
      { type: 'p', html: 'Men bruset är inte bara en plåga, utan också ett mätinstrument. Eftersom spridningen hänger ihop med hur stora paketen är kan man vända på resonemanget och läsa av paketstorleken ur bruset. Mäter man skvalpet i en ström går det på så sätt att bestämma laddningen hos de partiklar som bär den. Just det knepet användes i mitten av 1990-talet för att visa att laddningsbärarna i ett tvådimensionellt elektronsystem i starkt magnetfält bar en tredjedels elementarladdning, precis som teorin för den fraktionella kvant-Halleffekten förutsade.' }
    ]
  },
  {
    id: 'superposition',
    term: 'Superposition',
    former: ['superposition', 'superpositionen', 'superpositioner', 'superpositionstillstånd', 'superponera', 'superponerad', 'superponerade', 'superponerat'],
    kort: 'Att ett kvantsystem befinner sig i flera möjligheter samtidigt, inte i en av dem som vi råkar sakna besked om. Vid en mätning faller tillståndet ihop till ett enda svar.',
    relaterade: ['kvantmekanik', 'dubbelspaltforsoket', 'qubit', 'dekoherens'],
    body: [
      { type: 'p', html: 'Möts två vågor på en vattenyta lägger de sig helt enkelt ovanpå varandra, topp mot topp eller topp mot dal. Kvantmekanikens vågfunktion följer samma additionsregel, och det får en märklig följd. Kan en partikel ta två vägar är dess tillstånd summan av båda vägarna, inte den ena eller den andra. Det kallas superposition, och det är utgångspunkten för nästan allt som känns underligt i kvantfysiken.' },
      { type: 'p', html: 'Frestelsen är att tro att partikeln egentligen valde en väg och att vi bara saknar upplysningen. Så är det inte, och dubbelspaltförsöket visar varför. Skickar man elektroner en och en mot två spalter bygger de med tiden upp ett randmönster på skärmen, och ränder kan bara uppstå om något går genom båda spalterna och möter sig självt. Sätter man dit en detektor som avslöjar vägen försvinner ränderna omedelbart, och kvar blir två vanliga högar. Blandningen är alltså verklig så länge ingen kan veta vilket alternativ som gäller.' },
      { type: 'p', html: 'Vid en mätning får man ändå bara ett svar. Sannolikheten för vart och ett ges av kvadraten på dess andel i blandningen, och resten av möjligheterna är därefter borta. Att vi aldrig ser vardagsföremål i superposition beror på dekoherens: ju större systemet är, desto snabbare läcker upplysningen om dess tillstånd ut i omgivningen. Just därför byggs kvantdatorer av små, välisolerade och nedkylda system, där superpositionen hinner användas till något innan den suddas ut.' }
    ]
  },
  {
    id: 'obestamdhetsrelationen',
    term: 'Obestämdhetsrelationen',
    former: ['obestämdhetsrelationen', 'obestämdhetsrelation', 'obestämdhetsrelationer', 'heisenbergs obestämdhetsrelation', 'obestämdhetsprincipen', 'osäkerhetsrelationen', 'osäkerhetsrelation', 'osäkerhetsprincipen'],
    kort: 'Heisenbergs regel att läge och rörelsemängd inte kan vara skarpt bestämda samtidigt. Ju bättre det ena är känt, desto suddigare är det andra, och det beror inte på mätinstrumentens kvalitet.',
    relaterade: ['kvantmekanik', 'vagfunktion', 'vakuumfluktuation', 'superposition'],
    body: [
      { type: 'p', html: 'Werner Heisenberg formulerade 1927 en gräns som ingen mätning kan ta sig förbi: produkten av obestämdheten i ett läge och obestämdheten i rörelsemängden kan aldrig bli mindre än ett visst litet tal, satt av Plancks konstant. Det är lätt att missförstå regeln som ett problem med instrumenten, som om vi störde partikeln när vi tittade på den. Så är det inte. En partikel som har ett skarpt läge har helt enkelt ingen bestämd rörelsemängd, och tvärtom.' },
      { type: 'p', html: 'Förklaringen ligger i att partikeln beskrivs av en våg. Ska vågen vara samlad till en liten punkt i rummet måste den byggas ihop av många olika våglängder, och våglängden är just det som svarar mot rörelsemängden. En enda ren våglängd ger tvärtom en våg som breder ut sig över hela rummet. Samma matematik gäller för ljud: en mycket kort knäpp har ingen tydlig tonhöjd, medan en ren ton måste pågå en stund för att alls kunna kallas ren. Obestämdheten är alltså inte kvantfysikens egenhet utan vågornas, och kvantfysikens bidrag är att materia är vågor.' },
      { type: 'p', html: 'Följderna är genomgripande. Att atomer inte kollapsar beror på relationen: pressas elektronen närmare kärnan blir dess läge mer bestämt, vilket tvingar upp rörelsemängden och därmed energin, så det finns en minsta möjliga storlek. Samma sak gör att partiklar aldrig blir helt stilla ens vid absoluta nollpunkten. En variant kopplar ihop energi och tid: ett tillstånd som bara lever en kort stund kan inte ha en skarpt bestämd energi, vilket syns direkt som breda linjer i ett spektrum, och det är också vad som tillåter tomrummet att fluktuera.' }
    ]
  },
  {
    id: 'materievag',
    term: 'Materievåg',
    former: ['materievåg', 'materievågen', 'materievågor', 'materievågorna', 'de broglie-våglängd', 'de broglie-våglängden', 'de broglies våglängd', 'våg-partikeldualitet', 'våg-partikeldualiteten'],
    kort: 'Att också materia beter sig som en våg. Våglängden blir kortare ju större rörelsemängden är, och det är därför vågnaturen aldrig märks hos vardagliga föremål.',
    relaterade: ['kvantmekanik', 'atominterferometri', 'elektronmikroskop', 'vaglangd'],
    body: [
      { type: 'p', html: 'År 1924 föreslog Louis de Broglie något som då lät befängt. Ljus hade redan visat sig vara både våg och partikel, så varför skulle inte det omvända gälla? Om en foton kan bete sig som en partikel borde en elektron kunna bete sig som en våg. Han skrev till och med ner våglängden: Plancks konstant delat med partikelns rörelsemängd. Ju tyngre och snabbare föremålet är, desto kortare blir vågen. Förslaget var hans doktorsavhandling, och fem år senare gav det honom Nobelpriset.' },
      { type: 'p', html: 'Bekräftelsen kom 1927, delvis av en olyckshändelse. Clinton Davisson och Lester Germer sköt elektroner mot en nickelbit och såg dem studsa tillbaka i ett mönster av tydliga maxima och minima, precis som röntgenstrålning som böjs av i en kristall. Elektronerna hade alltså böjts av som vågor kring atomerna i kristallen. Sedan dess har samma sak visats för neutroner, för hela atomer och till och med för molekyler med hundratals atomer, som fortfarande ger ett randmönster om de skickas mot ett gitter.' },
      { type: 'p', html: 'Skalan förklarar varför ingen märker något i vardagen. En elektron som accelererats genom hundra tusen volt får en våglängd på några pikometer, kortare än en atom, och det är precis den korta vågen som gör elektronmikroskopet så skarpt. En tennisboll i normal fart får i stället en våglängd i storleksordningen 10<sup>−34</sup>&nbsp;m. Ingen mätning kommer någonsin i närheten, och därför uppför sig bollen som ett vanligt föremål. Materievågor används i dag som precisionsverktyg i atominterferometrar, som mäter tyngdkraft och rotation med enastående noggrannhet.' }
    ]
  },
  {
    id: 'spinntronik',
    term: 'Spinntronik',
    former: ['spinntronik', 'spinntroniken', 'spinntronisk', 'spinntroniska', 'spinnelektronik', 'spinnström', 'spinnströmmen', 'spinnströmmar', 'jättemagnetoresistans', 'jättemagnetoresistansen'],
    kort: 'Elektronik som utnyttjar elektronens spinn i stället för bara dess laddning. Tekniken gav de täta hårddiskarna och används i dag för minnen som behåller innehållet utan ström.',
    relaterade: ['spinn', 'magnon', 'altermagnetism', 'halvledare'],
    body: [
      { type: 'p', html: 'Vanlig elektronik räknar bara laddningar: fler elektroner genom en ledning betyder högre ström. Men varje elektron bär också ett spinn, en inbyggd magnetisk riktning som kan peka åt två håll. I ett magnetiskt material möter de två spinnriktningarna olika stort motstånd, ungefär som om trafiken i den ena filen gick lättare än i den andra. Utnyttjar man den skillnaden får man en helt ny uppsättning komponenter, och det är vad spinntronik handlar om.' },
      { type: 'p', html: 'Genombrottet kom 1988, när Albert Fert och Peter Grünberg oberoende av varandra upptäckte att en smörgås av mycket tunna magnetiska skikt ändrar sitt motstånd dramatiskt när ett svagt magnetfält vrider skikten i förhållande till varandra. Effekten fick namnet jättemagnetoresistans och belönades med Nobelpriset 2007. Praktiskt blev den läshuvudet i hårddisken: eftersom en pytteliten magnetisk fläck nu räckte för att ge en tydlig signal kunde bitarna packas långt tätare, och lagringsutrymmet växte explosionsartat under 1990-talet.' },
      { type: 'p', html: 'I dag pekar utvecklingen åt två håll. Det ena är magnetiska minnen, där varje cell är en liten magnet som behåller sitt läge utan ström, vilket ger arbetsminnen som inte glöms vid strömavbrott. Det andra är att skicka ren spinninformation utan att flytta någon laddning alls. En sådan spinnström värmer inte upp materialet på samma sätt som en elektrisk ström, vilket lockar när värmeutvecklingen är det som begränsar kretsarna. Besläktade grenar arbetar med magnoner som informationsbärare och med antiferromagnetiska material, som växlar riktning tusen gånger snabbare än vanliga magneter.' }
    ]
  },
  {
    id: 'tidsdilatation',
    term: 'Tidsdilatation',
    former: ['tidsdilatation', 'tidsdilatationen', 'tidsdilatationer', 'tidsförlängning', 'gravitationell tidsdilatation'],
    kort: 'Att tiden går långsammare i ett system som far förbi med hög fart, och långsammare där gravitationen är stark. Effekten är uppmätt med klockor och måste räknas med i satellitnavigering.',
    relaterade: ['relativitetsteori', 'langdkontraktion', 'rumtid', 'myon'],
    body: [
      { type: 'p', html: 'I den speciella relativitetsteorin är ljusets hastighet densamma för alla som mäter den, oavsett hur de själva rör sig. Priset för det är att tiden inte kan vara det. En klocka som far förbi tickar långsammare sett från den som står stilla, och effekten växer dramatiskt nära ljusets hastighet: vid knappt nio tiondelar av ljushastigheten går klockan halva takten. Vid vardagliga farter är skillnaden så liten att den saknar all praktisk betydelse, vilket är skälet till att ingen märker något.' },
      { type: 'p', html: 'Att det ändå är sant syns tydligast på myoner. De bildas högt uppe i atmosfären när kosmisk strålning träffar luften, och de lever i genomsnitt bara ett par miljondels sekunder. Även med nästan ljusets hastighet borde de hinna några hundra meter innan de sönderfaller, men de når marken i stora mängder. Förklaringen är att deras inre klocka går långsammare sett från oss. Effekten har också mätts direkt, bland annat 1971 när atomklockor flögs runt jorden i linjefart och kom hem med en avvikelse som stämde med teorin.' },
      { type: 'p', html: 'Den allmänna relativitetsteorin lägger till en andra orsak: tiden går långsammare djupt nere i en gravitationsbrunn än högt uppe. De två effekterna drar åt olika håll för en satellit, som både rör sig fort och befinner sig högt upp. För GPS-satelliterna vinner höjdeffekten, och deras klockor går sammanlagt några tiotals miljondels sekunder fel per dygn jämfört med klockor på marken. Det låter försumbart, men eftersom systemet mäter avstånd med ljusets hastighet skulle positionerna glida flera kilometer om dygnet om korrektionen inte fanns inbyggd.' }
    ]
  },
  {
    id: 'langdkontraktion',
    term: 'Längdkontraktion',
    former: ['längdkontraktion', 'längdkontraktionen', 'lorentzkontraktion', 'lorentzkontraktionen', 'längdförkortning', 'längdförkortningen'],
    kort: 'Att ett föremål mäts som kortare i rörelseriktningen när det far förbi med hög fart. Effekten är den nödvändiga motsvarigheten till att tiden går långsammare.',
    relaterade: ['relativitetsteori', 'tidsdilatation', 'rumtid', 'partikelaccelerator'],
    body: [
      { type: 'p', html: 'Mäter man ett föremål som rör sig snabbt förbi blir det kortare i färdriktningen än när det står stilla, med exakt samma faktor som klockan saktas ner. Måtten tvärs rörelsen är däremot oförändrade, så en förbiflygande kub blir en platt låda och inte en mindre kub. Ingenting kläms ihop i vanlig mening, och för den som följer med föremålet är allt sig likt. Det är själva mätningen av längd som beror på vem som utför den.' },
      { type: 'p', html: 'Nyttan med begreppet är att det håller ihop berättelsen. En myon som bildas högt i atmosfären hinner ner till marken trots sin korta livstid, och sett från oss beror det på att myonens klocka går långsammare. Sett från myonen går klockan alldeles normalt, men då är atmosfären i stället hoptryckt till en bråkdel av sin tjocklek, så sträckan hinner passera. De två beskrivningarna låter olika men ger samma svar på den enda fråga som går att kontrollera: nådde myonen marken eller inte.' },
      { type: 'p', html: 'Effekten är vardag i partikelfysiken. En proton i den stora acceleratorn vid CERN går så nära ljusets hastighet att hela den två och en halv mil långa ringen, sett ur protonens perspektiv, krymper till några meter. När tunga atomkärnor kollideras vid sådana farter möts de inte som klot utan som platta skivor, och den formen påverkar hur den heta materien som bildas breder ut sig efteråt. Idén formulerades ursprungligen av George FitzGerald och Hendrik Lorentz före relativitetsteorin, som ett sätt att rädda de gamla föreställningarna, men fick sin riktiga innebörd först hos Einstein.' }
    ]
  },
  {
    id: 'rumtid',
    term: 'Rumtid',
    former: ['rumtid', 'rumtiden', 'rumtidsgeometri', 'rumtidsgeometrin', 'rumtidskrökning', 'rumtidskrökningen', 'rumtidsdiagram', 'fyrdimensionell rumtid'],
    kort: 'Rummets tre riktningar och tiden sammanfogade till en enda fyrdimensionell väv. I den allmänna relativitetsteorin är gravitation ingenting annat än att väven är krökt.',
    relaterade: ['relativitetsteori', 'tidsdilatation', 'svart-hal', 'handelsehorisont'],
    body: [
      { type: 'p', html: 'När relativitetsteorin visade att två observatörer kan vara oense både om hur långt något är och om hur lång tid något tog, verkade rum och tid ha blivit hopplöst godtyckliga. Hermann Minkowski såg 1908 att de i stället är oense på ett mycket bestämt sätt: en viss kombination av avstånd och tidsskillnad ger alltid samma värde för alla. Slutsatsen blev att rum och tid inte är två oberoende saker utan två riktningar i samma fyrdimensionella geometri. En punkt i den, en händelse, anges med tre lägeskoordinater och en tidpunkt.' },
      { type: 'p', html: 'Sju år senare byggde Einstein sin gravitationsteori på den geometrin. Massa och energi kröker rumtiden, och föremål som ingen kraft verkar på följer den rakaste väg som finns i den krökta väven. Jorden känner alltså ingen dragning i vanlig mening utan går rakt fram i en geometri som solen har böjt. Bilden är svår att föreställa sig, men den ger mätbara svar: ljus från stjärnor böjs när det passerar solen, vilket bekräftades vid en solförmörkelse 1919, Merkurius bana vrider sig långsamt på det sätt teorin kräver, och klockor går olika fort på olika höjd.' },
      { type: 'p', html: 'Att rumtiden är något som kan formas betyder också att den kan skaka. Två svarta hål som spiralerar mot varandra skickar ut krusningar i väven, gravitationsvågor, som pressar och sträcker allt de passerar med ofattbart små belopp. Den första direkta mätningen gjordes 2015. I ett svart håls närhet är krökningen så extrem att alla vägar leder inåt, och det är den egenskapen som händelsehorisonten beskriver.' }
    ]
  },
  {
    id: 'meteorit',
    term: 'Meteorit',
    former: ['meteorit', 'meteoriten', 'meteoriter', 'meteoriterna', 'järnmeteorit', 'järnmeteoriten', 'järnmeteoriter', 'stenmeteorit', 'stenmeteoriter', 'kondrit', 'kondriten', 'kondriter', 'kondriterna'],
    kort: 'Den bit som överlever färden genom atmosfären och når marken. De flesta meteoriter kommer från asteroidbältet och är äldre än jorden själv.',
    relaterade: ['meteor', 'meteoroid', 'asteroid', 'isotop'],
    body: [
      { type: 'p', html: 'Orden hänger ihop i en kedja. Kroppen som far omkring i rymden är en meteoroid, ljusstrimman den ritar när den träffar atmosfären är en meteor, och det som eventuellt landar är en meteorit. De allra flesta meteoroider förångas fullständigt, så bara de större kropparna lämnar något efter sig. En färsk meteorit känns igen på sin mörka, tunna smältskorpa, som bildas när ytan smälter under inbromsningen och stelnar igen. Inuti är stenen däremot opåverkad och kall, eftersom färden är alldeles för kort för att värmen ska hinna tränga in.' },
      { type: 'p', html: 'Meteoriter delas i tre huvudgrupper. Stenmeteoriterna är vanligast och liknar vid en hastig blick vanliga jordiska bergarter. Järnmeteoriterna består av en legering av järn och nickel och kommer från kärnan i kroppar som en gång var stora nog att smälta och skikta sig, och som senare krossats i kollisioner. Däremellan finns blandformerna. Den intressantaste undergruppen är kondriterna, som innehåller små stelnade droppar av smält material från solsystemets barndom och aldrig har smälts om. De är det äldsta fasta material en människa kan hålla i handen, ungefär 4,57&nbsp;miljarder år gammalt.' },
      { type: 'image', src: 'begrepp/bilder/meteorit.jpg', alt: 'Ett stort, mörkbrunt metallblock fullt av gropar och hål, uppställt på ett räcke i en museihall med besökare i bakgrunden.', caption: 'Willamettemeteoriten på naturhistoriska museet i New York. Den är en järnmeteorit på omkring 15&nbsp;ton, den största som hittats i Nordamerika. Groparna har bildats när järnet rostat i den fuktiga jorden under tusentals år.', credit: 'Foto: Wikimedia-användaren Dante Alighieri (CC BY-SA 3.0), beskuren' },
      { type: 'p', html: 'Just åldern gör dem ovärderliga. Genom att mäta hur långt olika radioaktiva ämnen i dem har sönderfallit får man solsystemets ålder, och sammansättningen berättar vad den ursprungliga gas- och stoftskivan innehöll. En liten andel meteoriter kommer inte från asteroidbältet alls utan från månen och Mars, uppslungade av nedslag och långt senare infångade av jorden. Det största nedfallet i modern tid inträffade 2013 över Tjeljabinsk i Ryssland, där en kropp på ett tjugotal meter exploderade högt i luften och krossade fönster i hela staden. Bäst av allt letar man i Antarktis, där mörka stenar syns långt på den vita isen.' }
    ]
  },
  {
    id: 'meteoroid',
    term: 'Meteoroid',
    former: ['meteoroid', 'meteoroiden', 'meteoroider', 'meteoroiderna', 'mikrometeoroid', 'mikrometeoroider'],
    kort: 'Den lilla kroppen i rymden som ger upphov till en meteor när den träffar atmosfären. Storleken går från ett sandkorn upp till någon meter, större kroppar räknas som asteroider.',
    relaterade: ['meteor', 'meteorit', 'komet', 'asteroid'],
    body: [
      { type: 'p', html: 'En meteoroid är helt enkelt en liten kropp på egen bana runt solen. Gränserna är satta av praktiska skäl snarare än av fysiken: under ungefär en meter talar man om meteoroider, över den storleken om asteroider, och de allra minsta kallas mikrometeoroider eller bara rymdstoft. De flesta är osynliga tills de träffar atmosfären, eftersom en mörk stenbit på några centimeter inte reflekterar tillräckligt med solljus för att kunna upptäckas på håll.' },
      { type: 'p', html: 'De kommer från två håll. Kometer tappar stoft varje gång de passerar nära solen, och kvar längs deras banor ligger långsträckta stråk av korn. Passerar jorden ett sådant stråk får vi en meteorsvärm med många strimmor från samma punkt på himlen. Den andra källan är kollisioner mellan asteroider, som slår loss splitter i alla storlekar. Sammantaget sveper jorden upp åtskilliga tiotals ton material varje dygn, men nästan allt är stoft som aldrig märks.' },
      { type: 'p', html: 'Mötet med atmosfären sker i väldiga farter, mellan drygt elva och drygt sjuttio kilometer per sekund beroende på om kroppen kommer i kapp jorden eller möter den. Ljuset uppstår inte av friktion i vardaglig mening, utan av att luften framför kroppen komprimeras och hettas upp våldsamt samtidigt som material kokar bort från ytan och joniserar luften runt omkring. De flesta meteoroider förbrukas helt på mellan åttio och etthundratjugo kilometers höjd. För rymdfarkoster är de minsta kornen ett verkligt bekymmer, eftersom även ett stoftkorn i den farten slår ett litet krater i en yta.' }
    ]
  },
  {
    id: 'gammablixt',
    term: 'Gammablixt',
    former: ['gammablixt', 'gammablixten', 'gammablixtar', 'gammablixtarna', 'gammastrålningsutbrott', 'långa gammablixtar', 'korta gammablixtar'],
    kort: 'De ljusstarkaste explosionerna i universum: några sekunder av gammastrålning från en händelse miljarder ljusår bort. Under den korta stunden lyser en blixt starkare än alla stjärnor i sin galax tillsammans.',
    relaterade: ['gammastralning', 'supernova', 'neutronstjarna', 'svart-hal'],
    body: [
      { type: 'p', html: 'Upptäckten var en biprodukt av kalla kriget. I slutet av 1960-talet sköt USA upp satelliter som skulle spana efter hemliga kärnvapenprov genom att leta efter plötsliga skurar av gammastrålning. Satelliterna hittade skurar, men de kom inte från jorden utan från rymden, och först 1973 blev fynden offentliga. Det dröjde sedan ett kvartssekel innan man kunde mäta hur långt bort blixtarna sker. Svaret var miljarder ljusår, vilket innebar att energin som frigörs är den största som någonsin uppmätts från en enskild händelse.' },
      { type: 'p', html: 'Det finns två sorter, och de har helt olika ursprung. De långa, som varar mer än ett par sekunder, uppstår när kärnan i en mycket tung stjärna kollapsar till ett svart hål och en stråle av materia borrar sig ut genom stjärnan längs rotationsaxeln. De korta kommer i stället från när två neutronstjärnor smälter samman. Det bekräftades i augusti 2017, då gravitationsvågor från en sådan sammansmältning nådde jorden och nästan samtidigt följdes av en kort gammablixt från samma punkt på himlen.' },
      { type: 'p', html: 'Strålningen skickas inte ut åt alla håll utan i smala strålar längs axeln, vilket är avgörande för räkningen. Den energi vi mäter, om vi antar att blixten lyste lika starkt åt alla håll, är därför en stark överskattning, men även den verkliga energin är ofattbar. Baksidan är att vi bara ser de blixtar vars stråle råkar peka mot oss. Efter själva utbrottet lyser platsen i timmar och dagar i röntgen, synligt ljus och radiovågor, och det är det efterglödet som gör det möjligt att peka ut vilken galax händelsen skedde i.' }
    ]
  },
  {
    id: 'laserkylning',
    term: 'Laserkylning',
    former: ['laserkylning', 'laserkylningen', 'laserkyla', 'laserkyld', 'laserkylt', 'laserkylda', 'dopplerkylning', 'dopplerkylningen', 'magnetooptisk fälla', 'magnetooptiska fällan', 'optisk melass', 'optiska melassen'],
    kort: 'Att bromsa atomer med ljus tills de nästan står stilla, vilket motsvarar temperaturer bara miljondels grader över absoluta nollpunkten. Metoden är förutsättningen för dagens atomklockor och kvantgaser.',
    relaterade: ['laser', 'absoluta-nollpunkten', 'bose-einstein-kondensat', 'jonfalla'],
    body: [
      { type: 'p', html: 'Temperatur är i grunden rörelse, så att kyla en gas betyder att få atomerna att röra sig långsammare. Vid rumstemperatur far en atom fram i flera hundra meter i sekunden, ungefär som ett gevärsprojektil. Att bromsa något sådant med ljus låter orimligt, men varje foton bär en liten rörelsemängd, och en atom som absorberar en foton rakt framifrån får en knuff bakåt. Knuffen är minimal, men en atom kan absorbera och sända ut miljontals fotoner i sekunden, och då blir inbromsningen kraftig.' },
      { type: 'p', html: 'Konsten är att få knuffarna att alltid bromsa, aldrig accelerera. Knepet är att ställa in laserns frekvens en aning under den frekvens atomen helst absorberar. En atom som rör sig mot lasern ser ljuset dopplerskiftat uppåt, hamnar därmed i takt med atomens övergång och absorberar gärna. En atom som rör sig bort ser ljuset skiftat åt andra hållet och struntar i det. Belyser man molnet från sex håll blir följden att varje atom bromsas oavsett vilket håll den råkar fara åt, som om den simmade i sirap. Ljuset som sedan sänds ut igen går åt slumpmässiga håll och tar därför ut sig självt i längden.' },
      { type: 'p', html: 'Med den här tekniken når man miljondels grader över absoluta nollpunkten, och kombinerar man den med förångningskylning kommer man ner i miljarddels grader, där ett Bose–Einstein-kondensat kan bildas. Nobelpriset i fysik 1997 gick till utvecklingen av metoden och 2001 till kondensatet den möjliggjorde. I dag vilar en stor del av precisionsfysiken på laserkylda atomer: de bästa atomklockorna, atominterferometrar som mäter tyngdkraft, kvantsimulatorer och flera av de ledande kvantdatorbyggena.' }
    ]
  },
  {
    id: 'orbital',
    term: 'Orbital',
    former: ['orbital', 'orbitalen', 'orbitaler', 'orbitalerna', 'atomorbital', 'atomorbitalen', 'atomorbitaler', 'elektronmoln', 'elektronmolnet', 's-orbital', 'p-orbital', 'd-orbital', 'elektronskal'],
    kort: 'Det område kring en atomkärna där en viss elektron kan påträffas, och den vågfunktion som beskriver den. Elektronen har ingen bana utan finns som ett moln av sannolikhet.',
    relaterade: ['molekylorbital', 'vagfunktion', 'kvantmekanik', 'fermion'],
    body: [
      { type: 'p', html: 'Skolans bild av atomen, med elektroner som cirklar kring kärnan som planeter kring en sol, är bekväm men fel. Elektronen är en våg, och en våg har ingen bestämd punkt att befinna sig i. Det närmaste man kommer är att ange var den sannolikt finns, och det är vad en orbital gör. Ritas den som en form är formen oftast den yta som rymmer omkring nittio procent av sannolikheten. Innanför ytan finns elektronen någonstans, men frågan var exakt saknar svar tills man mäter.' },
      { type: 'p', html: 'Orbitalerna har olika form beroende på hur mycket rörelsemängdsmoment elektronen har. En s-orbital är klotformad, en p-orbital ser ut som två lober på var sin sida om kärnan och finns i tre riktningar, och d-orbitalerna är mer sammansatta. Eftersom elektroner är fermioner får varje orbital rymma högst två elektroner, och då med motsatt spinn. Den regeln, tillsammans med i vilken ordning orbitalerna fylls, är hela förklaringen till det periodiska systemets uppbyggnad i rader och block.' },
      { type: 'p', html: 'Formerna är inte bara bokföring utan avgör hur atomer sitter ihop. När två atomer närmar sig överlappar deras orbitaler och bildar molekylorbitaler som sträcker sig över båda kärnorna, och det är den överlappningen som är den kemiska bindningen. Riktningarna hos p- och d-orbitalerna bestämmer därmed molekylernas form, från vattenmolekylens vinkel till kolets fyra bindningar i en tetraeder. Länge var orbitalen ett räkneverktyg som ingen kunde se, men med moderna metoder går det numera att avbilda hur sannolikhetsmolnet faktiskt är format.' }
    ]
  },
  {
    id: 'permittivitet',
    term: 'Permittivitet',
    former: ['permittivitet', 'permittiviteten', 'dielektricitetskonstant', 'dielektricitetskonstanten', 'relativ permittivitet', 'relativa permittiviteten', 'dielektrisk', 'dielektriskt', 'dielektriska', 'dielektrikum'],
    kort: 'Ett mått på hur mycket ett material dämpar ett elektriskt fält genom att självt bli en aning polariserat. Samma egenskap bestämmer hur snabbt ljus går genom materialet.',
    relaterade: ['epsilon-nara-noll', 'elektrisk-dipol', 'polarisation', 'vaglangd'],
    body: [
      { type: 'p', html: 'Sätt ett material i ett elektriskt fält, så förskjuts laddningarna inuti det en aning: de positiva åt ena hållet, de negativa åt andra. Materialet blir polariserat och bygger därmed upp ett eget fält som pekar åt motsatt håll, så att det sammanlagda fältet blir svagare än det pålagda. Permittiviteten, som betecknas med den grekiska bokstaven epsilon, säger hur stor den dämpningen är. Tomrummet har ett grundvärde, och för ett material anges oftast den relativa permittiviteten, alltså hur många gånger större den är än tomrummets.' },
      { type: 'p', html: 'Skillnaderna mellan material är stora. Luft ligger praktiskt taget på tomrummets värde, glas några gånger högre och vatten omkring åttio gånger högre vid låga frekvenser, eftersom vattenmolekylerna är små dipoler som kan vrida sig efter fältet. Den vanligaste tillämpningen är kondensatorn: skjuter man in ett material med hög permittivitet mellan plattorna rymmer den mer laddning vid samma spänning, och det är därför kondensatorer nästan alltid är fyllda med något annat än luft. Samma vridning av vattenmolekyler är för övrigt det som värmer maten i en mikrovågsugn.' },
      { type: 'p', html: 'För ljus är permittiviteten den avgörande storheten. Brytningsindex är roten ur den relativa permittiviteten vid just den frekvensen, så det är epsilon som avgör hur långsamt ljuset går i materialet och hur mycket en stråle bryts vid ytan. Värdet beror starkt på frekvensen, vilket är skälet till att vatten dämpar ett statiskt fält kraftigt men bryter synligt ljus ganska måttligt. Vid höga frekvenser kan permittiviteten till och med bli mycket liten eller negativ, och just i närheten av noll uppstår de säregna optiska effekter som utnyttjas i särskilt konstruerade material.' }
    ]
  },
  {
    id: 'dubbelbrytning',
    term: 'Dubbelbrytning',
    former: ['dubbelbrytning', 'dubbelbrytningen', 'dubbelbrytande', 'birefringens', 'birefringensen', 'våglängdsplatta', 'våglängdsplattan', 'kvartsvågsplatta', 'halvvågsplatta'],
    kort: 'Att ett material bryter ljus olika mycket beroende på hur ljusvågen svänger, så att en bild sedd genom kristallen blir dubbel. Egenskapen används i allt från bildskärmar till hållfasthetsprov.',
    relaterade: ['polarisation', 'vakuumdubbelbrytning', 'vaglangd', 'kiralitet'],
    body: [
      { type: 'p', html: 'Lägger man en genomskinlig kalkspatkristall över en text ser man texten i dubbel uppsättning. Fenomenet beskrevs redan 1669 av dansken Rasmus Bartholin och var en gåta i över hundra år. Förklaringen är att kristallen inte är likadan åt alla håll. Ljus är en tvärgående våg som svänger vinkelrätt mot färdriktningen, och i en sådan kristall möter en våg som svänger åt ett håll ett annat brytningsindex än en våg som svänger vinkelrätt mot den. Strålen delas därför i två, som bryts olika mycket och tar skilda vägar.' },
      { type: 'image', src: 'begrepp/bilder/dubbelbrytning.jpg', alt: 'En genomskinlig, sned kristall ligger på ett papper med ett tryckt A. Genom kristallen syns två A förskjutna en bit från varandra.', caption: 'En kalkspatkristall på en bokstav. Ljuset delas i kristallen i två delar som bryts olika mycket, så att A:et syns två gånger. Vrider man kristallen vandrar den ena bilden runt den andra.', credit: 'Foto: Twyla Baker (CC0), via Wikimedia Commons, beskuren' },
      { type: 'p', html: 'Eftersom de två delarna går olika fort genom materialet glider de ur takt med varandra. Med rätt tjocklek på kristallen kan man ställa in fasskillnaden exakt, och det är precis vad en våglängdsplatta gör: en kvartsvågsplatta gör linjärt polariserat ljus cirkulärt, en halvvågsplatta vrider svängningsriktningen. Sådana plattor är standardkomponenter i varje optiskt laboratorium och sitter också i vanliga solglasögon av bättre slag och i kameraobjektivens filter.' },
      { type: 'p', html: 'Nyttan sträcker sig långt utanför optiken. En LCD-skärm arbetar genom att flytande kristaller vrider ljusets svängningsriktning olika mycket i varje bildpunkt mellan två polarisationsfilter. Inom hållfasthetslära gjuts modeller i plast och betraktas mellan korsade filter, varvid färgade mönster visar exakt var spänningarna är störst, eftersom materialet blir dubbelbrytande när det belastas. Geologer identifierar mineral i polarisationsmikroskop på samma grund, och även en bit tejp som sträckts blir dubbelbrytande och lyser i färger mellan två filter.' }
    ]
  },
  {
    id: 'chandrasekhargransen',
    term: 'Chandrasekhargränsen',
    former: ['chandrasekhargränsen', 'chandrasekhargräns', 'chandrasekharmassan', 'chandrasekhars gräns'],
    kort: 'Den största massa en vit dvärg kan ha, ungefär 1,4 solmassor. Över den gränsen orkar elektronernas motstånd inte längre bära stjärnan, och den kollapsar.',
    relaterade: ['vit-dvarg', 'fermion', 'supernova', 'neutronstjarna'],
    body: [
      { type: 'p', html: 'En vit dvärg hålls inte uppe av värme, för den har ingen fusion kvar som producerar någon. Det som hindrar gravitationen från att pressa ihop den är i stället att elektroner är fermioner och därför vägrar dela kvanttillstånd med varandra. Trycket från den vägran kallas urartningstryck och beror inte på temperaturen alls. En egendomlig följd är att en tyngre vit dvärg är mindre än en lätt: mer massa pressar ihop stjärnan hårdare, och den krymper tills motståndet räcker.' },
      { type: 'p', html: 'År 1930 räknade den nittonårige Subrahmanyan Chandrasekhar på saken under båtresan från Indien till England och lade till en detalj som andra hade förbisett. Vid tillräckligt hög täthet rör sig elektronerna nära ljusets hastighet, och då växer trycket långsammare med tätheten än vad gravitationen kräver. Slutsatsen blev att det finns en övre massgräns, ungefär 1,4&nbsp;solmassor, ovanför vilken ingen jämvikt är möjlig. Arthur Eddington, tidens mest inflytelserika astrofysiker, förlöjligade resultatet offentligt. Chandrasekhar fick rätt och belönades med Nobelpriset 1983.' },
      { type: 'p', html: 'Gränsen har blivit ett av astronomins viktigaste verktyg. Drar en vit dvärg till sig materia från en följeslagare närmar den sig gränsen och exploderar i en supernova av typ Ia. Eftersom detonationen alltid sker vid ungefär samma massa blir också ljusstyrkan ungefär densamma varje gång, och en känd ljusstyrka gör det möjligt att räkna ut avståndet ur hur svag explosionen ser ut. Det var just den metoden som på 1990-talet visade att universums expansion accelererar. Blir stjärnan i stället tyngre utan att detonera fortsätter kollapsen till en neutronstjärna.' }
    ]
  },
  {
    id: 'het-jupiter',
    term: 'Het jupiter',
    former: ['het jupiter', 'heta jupitrar', 'heta jupitern', 'het jupiter-planet', 'heta jupiter-planeter'],
    kort: 'En jätteplanet av Jupiters slag som kretsar tätt intill sin stjärna, ofta på bara några dygn. Den första exoplaneten kring en solliknande stjärna visade sig vara en sådan, mot alla förväntningar.',
    relaterade: ['exoplanet', 'superjord', 'spektroskopi', 'ljusar'],
    body: [
      { type: 'p', html: 'När Michel Mayor och Didier Queloz 1995 hittade den första planeten kring en annan solliknande stjärna var upptäckten svår att tro på. Planeten kring 51 Pegasi vägde ungefär halva Jupiter men gick ett varv på drygt fyra dygn, alltså långt närmare sin stjärna än Merkurius är solen. Enligt dåtidens teori kunde jätteplaneter bara bildas långt ute, där det är kallt nog för att is ska kunna klumpa ihop sig till en tillräckligt tung kärna. Något så stort så nära stjärnan skulle helt enkelt inte finnas. Upptäckten gav Nobelpriset 2019.' },
      { type: 'p', html: 'Lösningen på gåtan blev att planeterna flyttar på sig. En jätteplanet som bildas långt ute kan under sin ungdom växelverka med den skiva av gas och stoft den simmar i och spiralera inåt, tills den hejdas nära stjärnan. Väl där blir förhållandena extrema. Yttemperaturen ligger på uppemot ett par tusen grader, planeten är oftast bunden så att samma sida ständigt vetter mot stjärnan, och atmosfären sväller upp av värmen så att planeten blir betydligt större än Jupiter trots mindre massa.' },
      { type: 'p', html: 'Att de heta jupitrarna dominerade de tidiga katalogerna säger mer om metoderna än om verkligheten. En stor planet nära sin stjärna ger både den kraftigaste vaggningen hos stjärnan och den djupaste förmörkelsen när den passerar framför den, alltså den starkaste signalen för båda de vanliga sökmetoderna. I själva verket är de ovanliga, kanske kring någon procent av alla stjärnor. Däremot är de fortfarande de tacksammaste att undersöka: den uppsvällda, heta atmosfären ger tydliga spektrum, och i dem har man kunnat läsa av vattenånga, kolmonoxid, järn i gasform och vindar på flera kilometer i sekunden.' }
    ]
  },
  {
    id: 'superjord',
    term: 'Superjord',
    former: ['superjord', 'superjorden', 'superjordar', 'superjordarna'],
    kort: 'En stenplanet som är tyngre än jorden men lättare än Neptunus. Sådana planeter är de vanligaste vi känner till, trots att det inte finns en enda i vårt eget solsystem.',
    relaterade: ['exoplanet', 'het-jupiter', 'spektroskopi', 'ljusar'],
    body: [
      { type: 'p', html: 'Namnet syftar bara på massan, inte på att planeten skulle vara en bättre jord. En superjord väger mellan ungefär en och tio jordmassor och är alltså inklämd mellan jorden och Neptunus, som väger sjutton jordmassor. Mätningar av både massa och storlek visar att planeter upp till omkring en och en halv jordradie oftast är steniga, medan de något större i regel bär på ett tjockt hölje av väte och helium och därför brukar kallas minineptunusar i stället.' },
      { type: 'p', html: 'Det märkliga är hur vanliga de är. Rymdteleskopet Keplers systematiska genomsökning visade att just det här storleksintervallet är det allra vanligaste kring stjärnor i vår galax. Samtidigt finns ingenting alls i det intervallet hemma hos oss, där steget går rakt från jorden till Neptunus utan mellanled. Varför vårt solsystem saknar den vanligaste sortens planet är en av de öppna frågorna om hur planetsystem bildas. Det finns dessutom en tydlig svacka i statistiken kring ungefär 1,8&nbsp;jordradier, som troligen beror på att stjärnans strålning blåser bort tunna atmosfärer från de planeter som ligger nära.' },
      { type: 'p', html: 'Vissa superjordar kretsar på ett avstånd där flytande vatten skulle kunna finnas, vilket gör dem intressanta att leta liv kring. Hur en sådan värld faktiskt ser ut vet ingen. Den högre tyngdkraften talar för en tätare atmosfär, och åsikterna går isär om huruvida en tyngre stenplanet får kraftigare kontinentaldrift än jorden eller snarare ett stelnat skal utan rörelse alls. De exemplar som går att undersöka noggrant kretsar oftast kring små röda dvärgstjärnor, som är lätta att mäta på men som skickar ut häftiga utbrott av strålning mot sina planeter.' }
    ]
  },
  {
    id: 'diffraktionsgitter',
    term: 'Diffraktionsgitter',
    former: ['diffraktionsgitter', 'diffraktionsgittret', 'diffraktionsgittren', 'gitterspektrometer', 'gitterspektrometern', 'reflexionsgitter', 'transmissionsgitter', 'gitterekvationen'],
    kort: 'En yta med tusentals mycket täta parallella spår som delar upp ljus i dess våglängder. Det är gittret som gör en spektrometer till ett precisionsinstrument.',
    relaterade: ['diffraktion', 'interferens', 'spektroskopi', 'vaglangd', 'spektrometer'],
    body: [
      { type: 'p', html: 'Ett diffraktionsgitter är i grunden mycket många spalter bredvid varandra, med ett avstånd i samma storleksordning som ljusets våglängd. Ljus som passerar varje spalt breder ut sig, och vågorna från alla spalterna möts sedan och lägger sig ovanpå varandra. I de riktningar där vägskillnaden mellan grannspalter råkar vara ett helt antal våglängder förstärker vågorna varandra, i alla andra riktningar släcker de ut varandra. Eftersom villkoret innehåller våglängden hamnar olika färger i olika riktningar, och det vita ljuset delas upp.' },
      { type: 'p', html: 'Sambandet skrivs som spaltavståndet gånger sinus för utfallsvinkeln α lika med ett helt tal gånger våglängden. Poängen med att ha många spår i stället för bara två är skärpan: ju fler vågor som ska samverka, desto smalare blir riktningen där de gör det, och desto bättre går det att skilja två närliggande våglängder åt. Ett bra gitter har tusentals spår per millimeter, och därför kan en gitterspektrometer separera våglängder som skiljer sig med en försvinnande liten bråkdel. Gittret kan antingen släppa igenom ljuset eller vara en blank yta med spår som speglar det.' },
      { type: 'p', html: 'Instrumentet finns överallt där man vill veta vad något består av. Det var med gitterspektrografer man kartlade de mörka linjerna i solens spektrum och därmed kunde säga vilka grundämnen solen innehåller, och samma princip sitter i dagens teleskop, i laboratoriernas mätinstrument och i handhållna materialanalysatorer. Regnbågsskimret på en cd-skiva kommer av att spåren fungerar som ett reflexionsgitter. Att blanda ihop det med ett kristallgitter är lätt gjort, men där är det atomernas regelbundna mönster som gör samma sak med röntgenstrålning.' }
    ]
  },
  {
    id: 'halleffekten',
    term: 'Halleffekten',
    former: ['halleffekten', 'halleffekt', 'hallspänning', 'hallspänningen', 'hallsensor', 'hallsensorn', 'hallsensorer', 'hallmotstånd', 'hallmotståndet', 'hallmätning', 'hallmätningar'],
    kort: 'Att en strömförande platta får en spänning tvärs över sig när den placeras i ett magnetfält. Effekten avslöjar både fältets styrka och vilket tecken laddningsbärarna har.',
    relaterade: ['kvant-halleffekten', 'magnetometer', 'halvledare', 'elementarladdning'],
    body: [
      { type: 'p', html: 'Låt en ström flyta genom en tunn platta och lägg ett magnetfält vinkelrätt mot plattan. Varje laddning som rör sig i ett magnetfält känner en kraft åt sidan, så laddningsbärarna trycks mot ena kanten. Där hopar de sig tills det elektriska fältet från överskottet är precis så starkt att det balanserar den magnetiska sidokraften. Kvar står en mätbar spänning tvärs över plattan, vinkelrätt mot både strömmen och fältet. Edwin Hall visade detta 1879, arton år innan elektronen ens var upptäckt.' },
      { type: 'p', html: 'Spänningen bär två upplysningar. Storleken är proportionell mot strömmen och magnetfältet och omvänt mot plattans tjocklek, vilket gör en tunn platta till en enkel magnetfältsmätare. Tecknet avslöjar däremot något djupare, nämligen om laddningsbärarna är positiva eller negativa. I vissa material visade mätningen att strömmen bärs av positiva bärare, vilket var ett tidigt och svårsmält resultat. Förklaringen kom med halvledarfysiken: i ett p-dopat material är det tomma platser i elektronernas bindningar som förflyttar sig, och de beter sig i alla avseenden som positiva laddningar.' },
      { type: 'p', html: 'I dag sitter halleffekten i nästan varje maskin. En hallsensor är billig, tål smuts och kräver ingen mekanisk kontakt, så den används för att känna av varvtal på hjul och motoraxlar, för att märka när ett lock stängs, för att styra borstlösa motorer och för att mäta ström i en kabel utan att bryta den. Kyler man i stället ner en tunn halvledare nästan till absoluta nollpunkten och lägger på ett mycket starkt fält förvandlas effekten till kvant-Halleffekten, där spänningen bara antar exakta bestämda värden, så exakta att de används som internationell motståndsnormal.' }
    ]
  },
  {
    id: 'comptonspridning',
    term: 'Comptonspridning',
    former: ['comptonspridning', 'comptonspridningen', 'compton-spridning', 'comptoneffekten', 'comptoneffekt', 'comptonvåglängd', 'comptonvåglängden'],
    kort: 'När en energirik foton studsar mot en elektron och lämnar över en del av sin energi. Fotonen fortsätter med längre våglängd, vilket bara går att förklara om ljuset uppträder som partiklar.',
    relaterade: ['invers-comptonspridning', 'foton', 'gammastralning', 'elektronvolt'],
    body: [
      { type: 'p', html: 'År 1923 lät Arthur Compton röntgenstrålning falla mot en bit grafit och mätte noggrant vad som studsade tillbaka. Resultatet var förbryllande. En del av den spridda strålningen hade längre våglängd än den infallande, och skillnaden berodde bara på vilken vinkel man mätte i, inte på materialet och inte heller på den ursprungliga våglängden. En våg som studsar mot något ska behålla sin frekvens, så vågbeskrivningen gav helt fel svar.' },
      { type: 'p', html: 'Compton löste det genom att räkna som om det vore en biljardstöt mellan två partiklar: en foton träffar en elektron, bägge far i väg åt var sitt håll, och både energi och rörelsemängd bevaras. Fotonen lämnar då över en del av sin energi, och eftersom energin hänger ihop med våglängden blir den utgående vågen längre. Förskjutningen beror bara på vinkeln, och som mest, vid en rak studs bakåt, blir den ungefär fem miljarddels millimeter. Räkningen stämde exakt, och den blev det avgörande beviset för att ljus bär rörelsemängd i portioner. Compton fick Nobelpriset 1927.' },
      { type: 'p', html: 'Processen är långtifrån bara ett historiskt experiment. Vid de fotonenergier som används inom sjukvården är comptonspridning det vanligaste sättet för gammastrålning att lämna ifrån sig energi i vävnad, vilket avgör hur röntgenrum måste skärmas av och varför strålning sprids i sidled i stället för att bara stanna i den tänkta strålgången. Den ger också ett suddigt bakgrundsbrus i gammakameror som måste räknas bort. Vänder man på förloppet, så att en mycket snabb elektron träffar en långsam foton, sparkas fotonen i stället upp till gammaenergier, och det kallas invers comptonspridning.' }
    ]
  },
  {
    id: 'parbildning',
    term: 'Parbildning',
    former: ['parbildning', 'parbildningen', 'pargenerering', 'elektron–positronpar', 'elektron–positronparet', 'elektron-positronpar', 'elektron-positronparet'],
    kort: 'När energi blir materia: en tillräckligt energirik foton försvinner och lämnar efter sig en elektron och en positron. Det är den mest direkta illustrationen av att massa och energi är samma sak.',
    relaterade: ['positron', 'antimateria', 'annihilation', 'gammastralning', 'foton'],
    body: [
      { type: 'p', html: 'En foton har ingen massa, men den har energi. Om energin är tillräckligt stor kan fotonen upphöra att finnas och i stället lämna efter sig två partiklar med massa: en elektron och dess antipartikel positronen. Priset är bestämt på förhand. En elektron motsvarar energin 0,511&nbsp;megaelektronvolt, så ett helt par kostar 1,022&nbsp;megaelektronvolt, och en foton med mindre energi än så kan aldrig göra affären. Över den gränsen går det, och överskottet blir fart hos de två nya partiklarna.' },
      { type: 'p', html: 'Det räcker däremot inte med energin. En ensam foton i tomma rymden kan inte förvandla sig, för då skulle rörelsemängden inte gå ihop: fotonens rörelsemängd är alltid större än vad de två nya partiklarna kan bära upp tillsammans. Något tredje måste ta emot en del av knuffen. I materia är det oftast en atomkärna som fotonen passerar nära, och det är därför parbildning är det dominerande sättet för mycket energirik gammastrålning att stoppas i bly och betong. Ute i rymden kan i stället en annan foton ta rollen, och då räcker det att de två fotonernas energier tillsammans är stora nog.' },
      { type: 'p', html: 'Just den andra varianten gör universum ogenomskinligt för de allra energirikaste ljuspartiklarna. Rymden är full av svagt bakgrundsljus, och en foton med tillräckligt hög energi hittar förr eller senare en motpart att bilda ett par med. Ju energirikare fotonen är, desto kortare sträcka hinner den, och över några hundra teraelektronvolt är avstånden så korta att inget ljus från andra galaxer rimligen borde nå hit. Nere i sjukvården används samma fysik åt andra hållet: i en PET-kamera är det positroner som möter elektroner och blir gammastrålning igen.' }
    ]
  },
  {
    id: 'kosmisk-mikrovagsbakgrund',
    term: 'Kosmisk mikrovågsbakgrund',
    former: ['kosmisk mikrovågsbakgrund', 'kosmiska mikrovågsbakgrunden', 'mikrovågsbakgrund', 'mikrovågsbakgrunden', 'kosmisk bakgrundsstrålning', 'kosmiska bakgrundsstrålningen', 'bakgrundsstrålningen från big bang'],
    kort: 'Det svaga ljus som fyller hela rymden och är över från universums heta ungdom. Det är den äldsta strålning som går att se, utsänd när universum var knappt 400 000 år gammalt.',
    relaterade: ['rodforskjutning', 'kelvin-helmholtz-instabilitet', 'foton', 'mork-materia', 'kosmologiska-konstanten'],
    body: [
      { type: 'p', html: 'De första hundratusentals åren efter big bang var universum så hett att atomer inte kunde hålla ihop. Elektronerna flög fritt, och ljus kom ingen vart utan studsade hela tiden mot dem, ungefär som ljuset i en tät dimma. När temperaturen till slut hade fallit under några tusen grader fångades elektronerna in av kärnorna, dimman lättade på en gång, och ljuset kunde börja färdas fritt. Det ljuset är fortfarande på väg, och det kommer in mot oss från alla håll samtidigt.' },
      { type: 'p', html: 'Sedan dess har rymden växt omkring tusen gånger, och våglängderna har sträckts ut lika mycket. Det som en gång var glödande vitt ljus är i dag mikrovågor som svarar mot temperaturen 2,7&nbsp;grader över absoluta nollpunkten. Strålningen upptäcktes av en slump 1964 av två radioingenjörer som försökte bli av med ett brus i sin antenn och först misstänkte duvspillning. Bruset gick inte att bli av med, för det kom från himlen i alla riktningar.' },
      { type: 'p', html: 'I dag är bakgrunden kosmologins viktigaste mätinstrument. Temperaturen är nästan exakt densamma överallt, men i femte decimalen finns ett mönster av småfläckar, och storleken på fläckarna säger hur mycket vanlig materia, mörk materia och mörk energi universum innehåller. Rent räknemässigt är strålningen också anmärkningsvärt tät på ljuspartiklar: det går omkring 400 fotoner på varje kubikcentimeter rymd, vilket är ungefär en miljard gånger fler än det finns atomer.' }
    ]
  },
  {
    id: 'axionliknande-partikel',
    term: 'Axionliknande partikel',
    former: ['axionliknande partikel', 'axionliknande partiklar', 'axionliknande partikeln', 'axionliknande partiklarna', 'axion', 'axionen', 'axioner', 'axionerna'],
    kort: 'En hypotetisk, extremt lätt partikel som kan byta identitet med en foton när den passerar ett magnetfält. Ingen har ännu hittat en, men de dyker upp i förklaringar av både mörk materia och av ljus som verkar ha kommit för långt.',
    relaterade: ['mork-materia', 'foton', 'wimp', 'stark-vaxelverkan'],
    body: [
      { type: 'p', html: 'Axionen föreslogs på 1970-talet för att lösa ett irriterande problem i teorin för den starka kraften, som utan vidare skulle tillåta en viss obalans mellan materia och antimateria som mätningar visar inte finns. Lösningen var att införa ett nytt fält vars naturliga jämviktsläge är just noll obalans, och ett sådant fält bär alltid med sig en partikel. Den fick namnet axion efter ett tvättmedel, eftersom den städade upp problemet. Senare visade det sig att många teorier ger liknande, mycket lätta partiklar av samma slag, och de kallas gemensamt axionliknande.' },
      { type: 'p', html: 'Det som gör dem intressanta att leta efter är att de kan kopplas till ljus. I ett magnetfält kan en foton och en axionliknande partikel byta plats med varandra, ungefär som två pendlar som är förbundna med en fjäder och långsamt lämnar över svängningen till varandra. Under tiden som partikeln inte är en foton växelverkar den knappt alls med något, och den kan då ta sig genom både tjocka väggar och långa sträckor av rymd som ljus normalt inte klarar. Sådana byten är också vad experimenten letar efter: starka magneter i laboratorier, och avvikelser i ljuset från avlägsna himlakroppar.' },
      { type: 'p', html: 'Massan är okänd men måste vara ytterst liten. De axioner som föreslagits som mörk materia väger oftast mellan en miljondels och en tusendels elektronvolt, och i andra modeller kan axionliknande partiklar vara mycket lättare än så, ända ner mot en miljarddels miljarddels elektronvolt. Om partiklarna finns och bildades i tillräcklig mängd strax efter big bang skulle de kunna utgöra hela den mörka materien, vilket gör dem till en av de två stora kandidaterna. Ännu har inget experiment sett en, men sökområdet krymper stadigt.' }
    ]
  },
  {
    id: 'lorentzinvarians',
    term: 'Lorentzinvarians',
    former: ['lorentzinvarians', 'lorentzinvariansen', 'lorentzinvariant', 'lorentzinvarianta', 'lorentzbrott', 'lorentzbrottet', 'brott mot lorentzinvariansen'],
    kort: 'Kravet att naturlagarna ser exakt likadana ut oavsett hur snabbt man rör sig, och att ljusets hastighet i vakuum är densamma för alla. Det är antagandet som hela relativitetsteorin vilar på.',
    relaterade: ['relativitetsteori', 'tidsdilatation', 'langdkontraktion', 'rumtid', 'foton'],
    body: [
      { type: 'p', html: 'Einstein byggde relativitetsteorin på två påståenden. Det första är att fysikens lagar måste vara desamma för alla som rör sig med konstant fart, oavsett hur fort. Det andra är att ljusets hastighet i vakuum är en och samma för alla dessa observatörer. Tillsammans kallas kravet lorentzinvarians, efter Hendrik Lorentz, vars omräkningsformler mellan olika observatörer visade sig vara precis vad kraven ger. Ur dem följer allt det som gör relativitetsteorin märklig: att klockor går olika fort, att sträckor krymper och att massa och energi är samma sak.' },
      { type: 'p', html: 'En följd som sällan nämns är att en fotons energi och rörelsemängd hänger ihop på ett exakt bestämt sätt, och att alla fotoner därför färdas lika fort oavsett våglängd. Rött och blått ljus från samma stjärna anländer i samma ögonblick, hur långt de än har färdats. Det är just den delen som gör antagandet så väl prövbart: gammablixtar miljarder ljusår bort skickar ut ljus i ett väldigt brett energiområde på en gång, och en aldrig så liten hastighetsskillnad skulle byggas upp till en mätbar tidsskillnad på den sträckan.' },
      { type: 'p', html: 'Flera försök att förena gravitation med kvantfysik antyder ändå att invariansen kan vara en ytterst god approximation snarare än en exakt sanning, och att den bryter samman vid energier långt bortom vad som går att skapa på jorden. Ett sådant brott skulle märkas som att de mest energirika fotonerna färdas aningen fortare eller långsammare än de energifattiga, och som att gränserna för vissa reaktioner mellan partiklar flyttar sig. Hittills har varje mätning varit förenlig med att invariansen håller exakt, och gränserna är bland de hårdaste inom fysiken.' }
    ]
  },
  {
    id: 'superjonisk-is',
    term: 'Superjonisk is',
    former: ['superjonisk is', 'superjoniska isen', 'superjonisk', 'superjoniska', 'superjoniskt', 'superjonisk vatten', 'superjonledare', 'superjonledaren'],
    kort: 'Ett tillstånd hos vatten under mycket högt tryck och hög temperatur, där syreatomerna sitter kvar i ett fast kristallgitter medan vätekärnorna rör sig fritt mellan dem. Ämnet är alltså fast och flytande på samma gång, beroende på vilken atomsort man tittar på.',
    relaterade: ['gitter', 'isjatte', 'superfluid'],
    body: [
      { type: 'p', html: 'Vanligtvis delas ämnen in i fast, flytande och gas efter hur atomerna rör sig. I ett fast ämne sitter alla på bestämda platser, i en vätska glider alla omkring. Superjonisk is passar inte in i den indelningen, eftersom de två atomsorterna i vattenmolekylen gör olika saker samtidigt. Syreatomerna står kvar i ett strikt mönster, som i vilken kristall som helst. Vätekärnorna slits däremot loss från sina syreatomer och vandrar mellan gitterplatserna, ungefär som vatten som sipprar genom ett stenröse.' },
      { type: 'p', html: 'För att det ska hända krävs både hög temperatur, så att vätekärnorna har energi nog att lossna, och ett mycket högt tryck, så att syreatomerna hålls kvar på plats i stället för att också börja glida omkring. Vid vanligt lufttryck går det inte: långt innan vätet lossnar har hela isbiten smält. Tillståndet förutspåddes i beräkningar på 1980-talet och har sedan dess framställts i laboratorium, i millimeterstora kammare där is kläms mellan diamanter och värms med laser.' },
      { type: 'p', html: 'En vätekärna utan sin elektron är en proton, alltså en laddad partikel, och laddade partiklar i rörelse är en elektrisk ström. Superjonisk is leder därför ström trots att den är fast, men på ett annat sätt än en metall: i metallen är det lätta elektroner som far fram, här är det hela atomkärnor som flyttar sig. Det är den egenskapen som gör tillståndet intressant för dem som försöker förstå varför Uranus och Neptunus har så oregelbundna magnetfält, eftersom ett magnetfält kring en planet kräver något elektriskt ledande i djupet.' }
    ]
  },
  {
    id: 'diamantstadcell',
    term: 'Diamantstädcell',
    former: ['diamantstädcell', 'diamantstädcellen', 'diamantstädceller', 'diamantstädcellerna', 'diamantstäd', 'diamantstädet', 'diamantcell', 'diamantcellen'],
    kort: 'Ett bordsstort verktyg där ett litet prov kläms mellan spetsarna på två slipade diamanter. Eftersom spetsarna är mikroskopiska räcker en måttlig kraft för att skapa tryck som annars bara finns djupt inne i planeter.',
    relaterade: ['superjonisk-is', 'isjatte', 'partikelaccelerator'],
    body: [
      { type: 'p', html: 'Idén bygger helt på att tryck är kraft delad med area. Trycker du med tummen mot ett bord händer ingenting, men lägg en häftstiftsspets emellan och samma kraft går rakt in i träet, eftersom spetsens area bara är en tusendel så stor. En diamantstädcell driver den tanken till sin ytterlighet: två diamanter slipas så att de får varsin platt spets bara några hundradels millimeter bred, provet placeras mellan dem, och sedan dras en skruv åt. Den kraft som behövs är inte större än vad ett par mjölkpaket väger.' },
      { type: 'p', html: 'Diamant valdes inte av lyx utan av två skäl. Den är det hårdaste kända materialet och klarar därför att pressas hårt utan att själv ge efter, och den är genomskinlig både för synligt ljus och för röntgenstrålning. Man kan alltså trycka och titta samtidigt. En tunn metallbricka med ett hål i mitten, kallad packning, håller provet på plats och hindrar det från att rinna ut i sidled när trycket stiger.' },
      { type: 'p', html: 'Provet är ofta bara några tiondels millimeter stort, och vid de allra högsta trycken mindre än så. För att se vad som händer i det lyser man igenom det med en skarp röntgenstråle, vanligtvis från en stor acceleratoranläggning, och läser av mönstret av avböjda strålar. Ur mönstret går det att räkna ut precis hur atomerna är ordnade. Behövs hög temperatur också värms provet med laser genom diamanten. Med tekniken har forskare kunnat återskapa förhållandena i jordens kärna och i de stora planeternas inre, på en yta mindre än ett dammkorn.' }
    ]
  },
  {
    id: 'angstrom',
    term: 'Ångström',
    former: ['ångström', 'ångströmmen', 'ångströmmar', 'ångströmmarna', 'ångströmenhet', 'ångströmenheten'],
    kort: 'En tiondels nanometer, alltså precis den längd en atom är stor. Enheten hör inte till SI-systemet men lever kvar i kemin och kristallografin just för att måttet passar så bra.',
    relaterade: ['pikometer', 'nanoskala', 'vaglangd', 'gitter'],
    body: [
      { type: 'p', html: 'En ångström är 10<sup>−10</sup>&nbsp;m, alltså en tiondels nanometer eller hundra pikometer. Enheten betecknas Å och är döpt efter Anders Jonas Ångström, fysiker i Uppsala, som 1868 gav ut en noggrann karta över solens spektrum där han angav våglängderna i just tiomiljarddels meter. Beteckningen är den enda enhetssymbol i allmänt bruk som innehåller en svensk bokstav, vilket har ställt till med en del bekymmer i äldre datorsystem.' },
      { type: 'p', html: 'Att enheten överlevt beror på att den råkar ha precis rätt storlek. En väteatom är ungefär en ångström i diameter, bindningen mellan två kolatomer är 1,54&nbsp;ångström lång och avståndet mellan atomplanen i ett vanligt kristallgitter ligger på några få ångström. Ett varv i DNA-spiralen är 34&nbsp;ångström. I stället för klumpiga tiopotenser kan en kemist alltså säga att en bindning är ungefär ett och ett halvt någonting, och det är hela poängen med en enhet.' },
      { type: 'p', html: 'Ett lyckligt sammanträffande är att röntgenstrålningen som används för att bestämma kristallers uppbyggnad också har en våglängd kring en ångström. Det är därför metoden fungerar: våglängden måste vara i samma storleksordning som avstånden man vill mäta. Inom strukturbiologin anges kvaliteten på en bestämd molekylstruktur än i dag i ångström, där ett lägre tal betyder skarpare bild. Enheten räknas ändå inte som en SI-enhet, och den som skriver nytt bör välja nanometer eller pikometer i stället.' }
    ]
  },
  {
    id: 'spektrum',
    term: 'Spektrum',
    former: ['spektrum', 'spektrumet', 'spektret', 'spektra', 'spektrumen', 'emissionsspektrum', 'emissionsspektrumet', 'absorptionsspektrum', 'absorptionsspektrumet', 'linjespektrum', 'kontinuerligt spektrum', 'spektrallinje', 'spektrallinjen', 'spektrallinjer', 'spektrallinjerna'],
    kort: 'Ljuset uppdelat efter våglängd, som en regnbåge med ljusa eller mörka linjer i. Mönstret av linjer är grundämnets fingeravtryck och avslöjar vad källan består av.',
    relaterade: ['spektroskopi', 'spektrometer', 'vaglangd', 'exciterat-tillstand'],
    body: [
      { type: 'p', html: 'Låter man ljus passera ett prisma eller ett diffraktionsgitter viker olika våglängder av olika mycket, och ljuset breder ut sig i en färgskala. Den utbredda bilden är ett spektrum. Det finns tre grundtyper. Ett glödande fast föremål eller en tät gas ger ett kontinuerligt spektrum, en obruten övergång från rött till violett. En tunn, het gas ger i stället ett emissionsspektrum: mörkt överallt utom vid några få skarpa ljusa linjer. Och ligger en svalare gas framför något som lyser kontinuerligt får man ett absorptionsspektrum, där samma linjer syns som mörka streck i regnbågen.' },
      { type: 'p', html: 'Att linjerna hamnar just där de hamnar följer av att en atoms elektroner bara kan ha vissa bestämda energier. Hoppar en elektron mellan två av dessa nivåer motsvarar skillnaden en foton med en bestämd energi och därmed en bestämd våglängd. Eftersom varje grundämne har sin egen uppsättning nivåer får det sin egen uppsättning linjer, lika kännetecknande som ett fingeravtryck. Natrium lyser till exempel i ett gult par vid 589&nbsp;nm, samma ton som en gammaldags gatlykta. Är gasen het sänder den ut i de linjerna, är den sval slukar den i exakt samma linjer, och våglängderna är desamma i båda fallen.' },
      { type: 'p', html: 'Ur ett spektrum går det att läsa av betydligt mer än vilka ämnen som finns. Var det kontinuerliga ljuset är som starkast berättar hur varm källan är. Hur breda linjerna är säger något om täthet och tryck, eftersom täta krockar smetar ut nivåerna. Är hela linjemönstret förskjutet åt rött eller blått rör sig källan från eller mot oss, och förskjutningen ger farten. Sitter källan dessutom i ett magnetfält kan en enda linje delas upp i flera. Ordet används också i vidare mening om hela det elektromagnetiska registret, från radiovågor till gammastrålning.' }
    ]
  },
  {
    id: 'spektrometer',
    term: 'Spektrometer',
    former: ['spektrometer', 'spektrometern', 'spektrometrar', 'spektrometrarna', 'spektrograf', 'spektrografen', 'spektrografer', 'spektrograferna', 'spektroskop', 'spektroskopet'],
    kort: 'Instrumentet som delar upp ljus efter våglängd och mäter hur mycket det finns av varje. Det är med en spektrometer man tar upp ett spektrum.',
    relaterade: ['spektrum', 'spektroskopi', 'diffraktionsgitter', 'vaglangd'],
    body: [
      { type: 'p', html: 'En spektrometer är byggd av några få delar som alla gör sitt. Först en smal spalt, så att varje våglängd avbildas som en skarp linje i stället för en suddig fläck. Sedan en lins eller spegel som gör strålarna parallella, och därefter själva uppdelaren: ett prisma eller, numera nästan alltid, ett diffraktionsgitter. Till sist en optik som samlar ihop ljuset igen och en detektor som mäter det. Förr var detektorn ögat eller en fotografisk plåt, i dag är den en rad av ljuskänsliga bildpunkter.' },
      { type: 'p', html: 'Namnen skvallrar om den historien. Ett spektroskop var något man tittade i, en spektrograf gjorde en varaktig upptagning på plåt, och en spektrometer mätte upp våglängderna med tal. I dag används orden om vartannat, och spektrometer har blivit det vanligaste. Kvaliteten avgörs av tre saker: vilket våglängdsområde instrumentet täcker, hur ljusstarkt det är, och framför allt upplösningen, alltså hur nära varandra två våglängder får ligga och ändå gå att skilja åt. Ett tätare gitter och en smalare spalt ger bättre upplösning men släpper igenom mindre ljus, så där finns alltid en avvägning.' },
      { type: 'p', html: 'Just den avvägningen styr hur instrumenten ser ut i praktiken. En spektrograf på ett stort teleskop som ska mäta en svag och avlägsen galax måste prioritera ljusstyrka, medan en som letar efter exoplaneter genom att mäta stjärnors minimala hastighetsändringar i stället drivs till extrem upplösning. Spektrometrar sitter också på rymdsonder kring Mars, i kemilaboratorier, i handhållna apparater som sorterar metallskrot eller kontrollerar ädelstenar, och som små kretskortsmonterade enheter i jordbruks- och livsmedelsutrustning. Med ett gitter etsat på ett chipp och en bildsensor bredvid får hela instrumentet plats i en tändsticksask.' }
    ]
  },
  {
    id: 'totalreflektion',
    term: 'Totalreflexion',
    former: ['totalreflexion', 'totalreflexionen', 'totalreflektion', 'totalreflektionen', 'gränsvinkel', 'gränsvinkeln', 'gränsvinklar', 'kritisk vinkel', 'kritiska vinkeln'],
    kort: 'Att ljus som ska lämna ett tätt material för ett tunnare kastas helt tillbaka, om det träffar ytan för snett. Gränsen mellan att komma ut och att studsa kallas gränsvinkeln.',
    relaterade: ['brytningsindex', 'optisk-fiber', 'vaglangd'],
    body: [
      { type: 'p', html: 'Stå i en simbassäng och titta snett uppåt mot vattenytan underifrån. Rakt ovanför dig ser du himlen, men om du lutar blicken tillräckligt mycket åt sidan slutar ytan plötsligt att vara ett fönster och blir en spegel som visar bassängens botten. Något ljus uppifrån når dig inte längre alls. Det är totalreflexion, och den inträffar varje gång ljus försöker ta sig från ett optiskt tätare material ut i ett tunnare.' },
      { type: 'p', html: 'Förklaringen ligger i brytningen. När ljus går från tätt till tunt böjs strålen bort från ytans normal, alltså den tänkta linje som står vinkelrätt mot ytan. Ju snedare strålen kommer inifrån, desto mer böjs den, och vid en viss infallsvinkel har den böjts så mycket att den skulle gå längs med ytan i stället för ut genom den. Vid alla vinklar bortom den kan ingen stråle passera, och allt ljus kastas tillbaka in i materialet. Den vinkeln är gränsvinkeln, och den beror bara på hur mycket de två materialens brytningsindex skiljer sig åt. För vatten mot luft ligger den kring 49°, för vanligt glas kring 42°, och för en halvledare med brytningsindex omkring 3 bara kring 19°.' },
      { type: 'p', html: 'Fenomenet är ömsom en tillgång och ömsom ett bekymmer. I en optisk fiber är det hela poängen: ljuset studsar mot kärnans vägg om och om igen och kan därför färdas mil utan att läcka ut. Kikarprismor och cykelreflexer använder samma sak i stället för speglar, eftersom en totalreflekterande yta kastar tillbaka praktiskt taget allt medan en spegel alltid slukar något. För den som vill få ut ljus ur ett material är det däremot en fälla, och det är just därför ytan på en lysdiod måste ruggas upp eller mönstras: bara det ljus som råkar träffa ytan tillräckligt rakt kommer någonsin ut.' }
    ]
  },
  {
    id: 'rekombination',
    term: 'Rekombination',
    former: ['rekombination', 'rekombinationen', 'rekombinera', 'rekombinerar', 'rekombinerade', 'rekombinerat'],
    kort: 'När en fri elektron i en halvledare faller tillbaka i ett hål och de två återförenas. Energin som skilde dem åt avges då, som ljus eller som värme.',
    relaterade: ['halvledare', 'bandgap', 'indirekt-bandgap', 'foton'],
    body: [
      { type: 'p', html: 'När ljus träffar en halvledare kan en foton slå loss en elektron ur sin plats i kristallen. Kvar blir ett hål, en tom plats där elektronen satt. Hålet kan flytta sig genom att grannelektroner hoppar in i det, och det beter sig därför som en positiv laddning som rör sig. Så länge elektronen och hålet är skilda åt bär de på energin som ljuset gav dem.' },
      { type: 'p', html: 'Men elektronen och hålet drar i varandra, och förr eller senare kan elektronen hitta ett hål och fylla det. Det kallas rekombination. Energin försvinner då, antingen som en ny foton eller som värme, när kristallen börjar vibrera. Det är just så en lysdiod fungerar: där vill man att elektroner och hål ska mötas och sända ut ljus. Rekombinationen kan också gå via en defekt i kristallen, en orenhet eller en felplacerad atom, som först fångar den ena laddningen och sedan den andra.' },
      { type: 'p', html: 'I en solcell är rekombination i stället en förlust. Elektronen och hålet ska föras ut till var sin kontakt och driva en ström, och varje par som hinner återförenas innan dess är bortkastad energi. Därför letar forskare efter material där laddningarna lever så länge som möjligt, till exempel genom att göra kristallerna renare eller genom att välja material där elektroner och hål har svårt att mötas.' }
    ]
  },
  {
    id: 'perovskit',
    term: 'Perovskit',
    former: ['perovskit', 'perovskiten', 'perovskiter', 'perovskiterna', 'perovskitsolcell', 'perovskitsolceller', 'perovskitsolcellerna'],
    kort: 'En familj av kristaller som alla har samma sorts atomgitter. Några av dem fångar solljus mycket bra och används i en ny sorts solceller.',
    relaterade: ['halvledare', 'gitter', 'bandgap'],
    body: [
      { type: 'p', html: 'Perovskit var från början namnet på ett mineral, kalciumtitanat, som hittades i Uralbergen på 1830-talet och fick sitt namn efter den ryske mineralsamlaren Lev Perovskij. I dag används ordet för alla kristaller som har samma uppbyggnad: små grupper av atomer som sitter i ett regelbundet rutnät, med en större atom eller molekyl i varje hålrum mellan dem. Genom att byta ut atomerna kan man bygga tusentals olika perovskiter med helt olika egenskaper.' },
      { type: 'p', html: 'Några av dem, som innehåller bly och jod, har visat sig vara utmärkta halvledare för solceller. De absorberar solljus så starkt att ett skikt som är tunnare än en tusendels millimeter räcker, och de kan tillverkas av vätskor vid låg temperatur, i stället för att smältas och renas som kisel. På bara drygt femton år har de gått från några procents verkningsgrad till nästan lika bra som de bästa kiselcellerna.' },
      { type: 'p', html: 'Det som fortfarande saknas är hållbarhet. Många perovskiter bryts ned av fukt, värme och ljus, och de som fungerar bäst innehåller bly. Forskare försöker därför både göra dem tåligare och hitta andra material som absorberar lika bra.' }
    ]
  },
  {
    id: 'indirekt-bandgap',
    term: 'Indirekt bandgap',
    former: ['direkt bandgap', 'direkta bandgap', 'direkt bandgapet', 'direkta bandgapet', 'indirekt bandgap', 'indirekta bandgap', 'indirekt bandgapet', 'indirekta bandgapet'],
    kort: 'Två sorters halvledare. I den ena kan en elektron falla ner och sända ut ljus på egen hand, i den andra måste gittret svänga med samtidigt, och då lyser materialet nästan inte alls.',
    relaterade: ['bandgap', 'halvledare', 'fonon', 'foton'],
    body: [
      { type: 'p', html: 'En elektron i ett fast ämne har inte bara en energi, utan också en rörelsemängd. Ritar man upp de tillåtna tillstånden med energin på ena axeln och rörelsemängden på den andra får banden en kuperad form, med dalar och kullar. Det som avgör om materialet kan lysa är var i den bilden den lägsta punkten i det övre bandet ligger i förhållande till den högsta punkten i det undre.' },
      { type: 'p', html: 'Hamnar de rakt ovanför varandra kallas bandgapet direkt. Då kan en elektron falla rakt ner i en ledig plats och lämna ifrån sig hela energiskillnaden som ljus, eftersom både energin och rörelsemängden går ihop av sig själva. Ligger de i stället förskjutna i sidled är bandgapet indirekt. Fotonen som ska bära bort energin bär nämligen nästan ingen rörelsemängd alls, så något annat måste ta hand om skillnaden. Det blir en svängning i atomgittret, en fonon. Nu måste alltså tre saker mötas på samma ställe i samma ögonblick i stället för två, och sannolikheten faller dramatiskt. Materialet kan fortfarande lysa, men så svagt och långsamt att elektronen nästan alltid hinner göra sig av med energin på något annat sätt först, oftast som ren värme.' },
      { type: 'p', html: 'Skillnaden styr hela materialvalet i elektroniken. Kisel har indirekt bandgap och är därför lysande att räkna med men hopplöst att lysa med, vilket är skälet till att det ännu inte finns någon riktigt bra laser gjord av kisel. Lysdioder och laserdioder byggs i stället av ämnen med direkt bandgap, som galliumarsenid och galliumnitrid. Vissa material kan dessutom skifta mellan de två karaktärerna beroende på blandningsförhållandet, och då går egenskapen att välja när materialet tillverkas. Åt andra hållet har indirekta material en fördel i solceller: eftersom de absorberar ljus svagare hinner de laddningar som bildas leva längre innan de återförenas.' }
    ]
  },
  {
    id: 'nanotrad',
    term: 'Nanotråd',
    former: ['nanotråd', 'nanotråden', 'nanotrådar', 'nanotrådarna', 'nanoträd', 'nanoträdet', 'nanoträden'],
    kort: 'En kristall som växer som en upprättstående pinne, ungefär hundra nanometer tjock och några mikrometer hög. Den är så smal att både ljus och materialspänningar beter sig annorlunda än i ett vanligt block.',
    relaterade: ['nanoskala', 'halvledare', 'gitter', 'bandgap'],
    body: [
      { type: 'p', html: 'En nanotråd odlas, den skärs inte ut. Det vanligaste receptet börjar med en droppe guld, bara någon tiondels mikrometer stor, som läggs på en kristallyta. Provet värms i en gas som innehåller de grundämnen tråden ska bestå av. Gasen löser sig i gulddroppen, och när droppen blivit mättad börjar materialet fälla ut sig underifrån, i takt med underlagets kristallmönster. Droppen lyfts då sakta uppåt medan en rak pinne växer fram under den, och genom att byta gasblandning under resan går det att bygga in skikt med olika sammansättning på bestämda höjder.' },
      { type: 'p', html: 'Smalheten är hela poängen. Lägger man två material med olika stora atomavstånd på varandra i en vanlig platta uppstår spänningar som till slut spricker upp i defekter, men i en tråd kan gittret ge efter utåt längs sidorna i stället. Därför går det att kombinera ämnen i en nanotråd som annars inte alls fungerar ihop. Dessutom är tråden tunnare än ljusets våglängd, och då uppträder den inte som en bit material utan snarare som en liten antenn: den kan fånga in ljus från ett område bredare än sig själv, och släppa ut ljus utan att det fastnar inne i materialet.' },
      { type: 'p', html: 'Just de två egenskaperna gör nanotrådar intressanta som solceller, lysdioder, lasrar och ljusdetektorer. En glespackad skog av trådar kan fånga nästan lika mycket solljus som en hel skiva, fast den använder någon procent så mycket halvledarmaterial. Baksidan är att en tråd nästan bara består av yta, och på en yta sitter det alltid defekter som fångar upp laddningar och gör om deras energi till värme i stället för ljus. Att täcka trådarna med ett skyddande ytskikt, så kallad passivering, är därför ett av de svåraste stegen på vägen från laboratorium till produkt.' }
    ]
  },
  {
    id: 'myonium',
    term: 'Myonium',
    former: ['myonium', 'myoniumet', 'myoniumatom', 'myoniumatomen', 'myoniumatomer', 'myoniumatomerna', 'myoniumstråle', 'myoniumstrålen'],
    kort: 'En atom vars kärna inte är någon atomkärna alls, utan en enda antipartikel: en antimyon med en vanlig elektron kring sig. Den är nästan lika stor som en väteatom, väger ungefär en niondel så mycket och finns kvar bara ett par miljondels sekunder.',
    relaterade: ['myon', 'antimateria', 'lepton', 'standardmodellen', 'positron'],
    body: [
      { type: 'p', html: 'En vanlig väteatom består av en proton med en elektron omkring sig. Byter man ut protonen mot en <em>antimyon</em> — antipartikeln till myonen, positivt laddad precis som protonen men knappt en niondel så tung — får man myonium. Elektronen märker knappt av bytet: den bryr sig om laddningen, och den är densamma. Därför blir myonium nästan exakt lika stort som en väteatom, har ungefär samma energinivåer och sänder ut ljus i nästan samma färger. Skillnaden syns i vågen: hela atomen väger bara omkring en niondel så mycket som väte, eftersom mitten är så lätt.' },
      { type: 'p', html: 'Namnet är lite missvisande. Myonium är ingen förening och inget grundämne, utan en så kallad exotisk atom: en tillfällig sammansättning som fysiker tillverkar i en accelerator. Recept: gör antimyoner genom att låta en kraftig protonstråle träffa ett mål, bromsa ner dem i ett material, och låt var och en fånga upp en ledig elektron. Hela atomen är oladdad utåt, och just det gör den användbar — elektriska fält, som annars knuffar runt laddade partiklar hur som helst, biter inte på den.' },
      { type: 'p', html: 'Bråttom är det. Antimyonen sönderfaller efter i genomsnitt 2,2&nbsp;µs, och då är atomen borta. Ändå hinner man mycket: eftersom myonium är byggt av två punktformiga partiklar utan inre struktur går dess energinivåer att räkna ut med extrem noggrannhet ur kvantelektrodynamiken, och varje mätning som avviker från uträkningen skulle peka på någonting nytt i fysiken. Atomen används därför som ett av de skarpaste testen av teorin — och som ett sätt att komma åt myonens massa, som annars är svår att bestämma.' }
    ]
  },
  {
    id: 'kemisk-potential',
    term: 'Kemisk potential',
    former: ['kemisk potential', 'kemiska potentialen', 'kemisk potentialen', 'kemiska potentialer'],
    kort: 'Ett mått på hur mycket ett systems energi ändras när en enda partikel läggs till eller tas bort. Partiklar söker sig dit potentialen är lägst, ungefär som vatten rinner nedför.',
    relaterade: ['superfluid', 'absoluta-nollpunkten'],
    body: [
      { type: 'p', html: 'Tänk på en vattenyta. Vatten rinner från högt till lågt, och rörelsen upphör först när ytan är plan överallt. Den kemiska potentialen spelar samma roll för partiklar: den talar om hur mycket energi ett system vinner eller förlorar på att ta emot ytterligare en partikel. Är potentialen lägre på ett ställe än på ett annat flyttar partiklarna dit, och jämvikt råder först när den är lika stor överallt. Det är därför socker löser sig i te, varför gas strömmar från högt till lågt tryck och varför vatten avdunstar ur en öppen glasburk men inte ur en tillsluten.' },
      { type: 'p', html: 'Storheten mäts i energi per partikel, oftast i elektronvolt när det gäller enskilda atomer. Att den kan vara både positiv och negativ är hela poängen. En partikel med negativ kemisk potential i ett material tjänar energi på att vara kvar där och stannar. En partikel med positiv kemisk potential gör tvärtom: systemet skulle må bättre utan den, och den knuffas ut. Den som vill få partiklar att lämna ett material av sig självt behöver alltså bara se till att den kemiska potentialen är positiv — då sköter naturen resten.' },
      { type: 'p', html: 'Begreppet dyker upp överallt där något flyttar sig utan att någon skjuter på: i batteriernas elektroder, i halvledarnas gränsskikt, i cellmembran, i stjärnors inre och i kylskåpet. I fysiken används det också som en sorts ratt att vrida på i teorin: genom att bestämma den kemiska potentialen bestämmer man indirekt hur många partiklar ett system innehåller, vilket ofta är enklare att räkna med än att hålla antalet fast.' }
    ]
  },
  {
    id: 'hysteres',
    term: 'Hysteres',
    former: ['hysteres', 'hysteresen', 'hysteresögla', 'hysteresöglan', 'hysteresöglor', 'hysteresöglorna', 'hysteresförlust', 'hysteresförluster', 'hysteresförlusterna'],
    kort: 'Att ett material svarar olika på vägen upp och på vägen ned, så att dess tillstånd beror på vad som hänt tidigare och inte bara på hur hårt man drar just nu.',
    relaterade: ['viskoelasticitet', 'kolnanoror'],
    body: [
      { type: 'p', html: 'Böj en gem fram och tillbaka och känn efter. Den första böjningen möts av ett visst motstånd, men när du för tillbaka gemen kommer den inte hela vägen till sitt gamla läge, och kraften följer inte samma bana tillbaka. Ritar man kraften mot böjningen i ett diagram blir vägen ut och vägen hem två olika kurvor som tillsammans sluter sig till en ögla. Den öglan är hysteres, och den talar om att materialets svar beror på hela förhistorien, inte bara på hur mycket man böjer i det här ögonblicket.' },
      { type: 'p', html: 'Ytan innanför öglan har en mycket konkret innebörd: den är energi. Kraft gånger sträcka är arbete, så arean under kurvan på vägen ned är det arbete man lägger in, och arean under kurvan på vägen upp är det arbete man får tillbaka. Mellanskillnaden, alltså öglans yta, har försvunnit ur det mekaniska kretsloppet och blivit värme. Ju fetare ögla, desto mer energi sväljs. Det är därför stötdämpare, hjälmfoder och gummiupphängningar ska ha en tydlig ögla, medan en studsboll som ska studsa högt ska ha en smal.' },
      { type: 'p', html: 'Fenomenet finns långt utanför mekaniken. Ett magnetiskt material behåller en del av sin magnetisering när fältet stängs av, och kurvan mellan fält och magnetisering bildar just en ögla, vilket är hela grunden för magnetisk lagring: materialet minns åt vilket håll det senast magnetiserades. Även fuktupptagning i trä, laddning och urladdning av ett batteri och temperaturen i en termostatstyrd lägenhet uppvisar hysteres. Gemensamt för alla fallen är att systemet har flera möjliga tillstånd vid ett och samma yttre värde, och att vilket det hamnar i avgörs av vägen dit.' }
    ]
  },
  {
    id: 'mikrofluidik',
    term: 'Mikrofluidik',
    former: ['mikrofluidik', 'mikrofluidiken', 'mikrofluidikchip', 'mikrofluidikchipet', 'mikrofluidikchipen', 'mikrofluidisk', 'mikrofluidiskt', 'mikrofluidiska'],
    kort: 'Konsten att styra vätskor i kanaler som är tunnare än ett hårstrå, ofta i ett litet genomskinligt chip stort som ett frimärke.',
    relaterade: ['viskositet', 'hydrogel'],
    body: [
      { type: 'p', html: 'Ett mikrofluidikchip ser ut som en liten bit genomskinlig plast eller glas, ofta inte större än ett frimärke. Inuti finns ett nät av kanaler som bara är några tiotals till några hundra mikrometer breda och djupa, alltså ungefär lika tunna som ett hårstrå. Små pumpar eller sprutor trycker in vätska, och kanalerna leder den vidare till platser där den blandas, värms, delas upp i droppar eller undersöks i mikroskop. Kanalerna gjuts ofta i ett mjukt silikongummi mot en form, ungefär som när man gjuter is i en isbitsform.' },
      { type: 'p', html: 'I så smala kanaler beter sig vätskor annorlunda än i ett handfat. Vattnet virvlar nästan aldrig, utan glider fram i jämna lager som inte blandas med varandra, eftersom den inre friktionen i vätskan är mycket större än vätskans tröghet. Två färgade vätskor kan därför flyta sida vid sida i samma kanal och blandas bara långsamt, genom att molekylerna själva vandrar över gränsen. Ett sådant flöde går dessutom tillbaka exakt samma väg om pumpen körs baklänges, ungefär som en film som spelas upp baklänges.' },
      { type: 'p', html: 'Tekniken används för att analysera blodprov med några få droppar, sortera celler, odla vävnad i miniatyr och göra snabba medicinska tester. Eftersom kanalerna är så små går det åt mycket lite vätska och provmaterial. Forskare försöker också bygga hela styrsystem av vätska, där ventiler och kanaler gör samma jobb som transistorer och ledningar i ett elektroniskt chip.' }
    ]
  },
  {
    id: 'hysteron',
    term: 'Hysteron',
    former: ['hysteron', 'hysteronen', 'hysteroner', 'hysteronerna'],
    kort: 'En enkel brytare med två stabila lägen som slår om vid en nivå på vägen upp och vid en annan, lägre nivå på vägen ned. Den minns därför åt vilket håll den senast drevs.',
    relaterade: ['hysteres'],
    body: [
      { type: 'p', html: 'Tänk dig en strömbrytare som slås på när du trycker med en kraft på 5&nbsp;newton, men som slås av först när du släpper efter till 2&nbsp;newton. Trycker du med 3&nbsp;newton går det inte att säga om den är på eller av förrän du vet vad som hände innan: om du kom från ett hårt tryck är den på, om du kom från ett löst är den av. En sådan brytare med två trösklar kallas inom fysiken en hysteron. Den är den enklaste tänkbara byggstenen för ett minne.' },
      { type: 'p', html: 'Många material innehåller massor av små områden som beter sig just så. Ett skrynkligt papper, en hög med sandkorn eller ett glas har små delar som plötsligt ändrar läge när materialet pressas, och som inte hoppar tillbaka förrän trycket minskat en bra bit. Fysiker beskriver därför materialens minne som en samling hysteroner. Är de oberoende av varandra blir minnet ordnat och förutsägbart. Påverkar de varandra kan ett omslag på ett ställe flytta trösklarna på ett annat, och då kan flera av dem slå om på en gång, som en liten lavin.' },
      { type: 'p', html: 'Ordet kommer av hysteres, som betyder att ligga efter. Hysteroner finns i gummimembran som trycks ut och in, i vikta pappersstrukturer och i böjliga fibrer som en vätska strömmar förbi. Forskare försöker använda dem för att bygga material som kan räkna, minnas och reagera på sin omgivning utan elektronik.' }
    ]
  },
  {
    id: 'viskoelasticitet',
    term: 'Viskoelasticitet',
    former: ['viskoelasticitet', 'viskoelasticiteten', 'viskoelastisk', 'viskoelastiskt', 'viskoelastiska', 'spänningsrelaxation', 'spänningsrelaxationen'],
    kort: 'Att ett material uppför sig som en blandning av en fjäder och en trögflytande vätska, så att svaret beror på hur fort och hur länge man belastar det.',
    relaterade: ['hysteres'],
    body: [
      { type: 'p', html: 'En stålfjäder är elastisk: den ger ifrån sig exakt lika mycket kraft varje gång den trycks ihop lika mycket, oavsett hur fort det sker. Sirap är motsatsen, alltså viskös: motståndet beror bara på hur snabbt man rör sig genom den, inte på hur långt man kommit. Många vardagsmaterial ligger mittemellan. Deg, tuggummi, brosk, gummi och cellplast är alla delvis fjäder och delvis sirap på samma gång, och det är den blandningen som kallas viskoelasticitet.' },
      { type: 'p', html: 'Den tydligaste följden märks när man håller kvar en belastning. Pressa ihop en skumgummikudde och håll handen still, så sjunker mottrycket sakta av sig självt trots att ingenting rör sig. Det kallas spänningsrelaxation och beror på att de långa molekylkedjorna inne i materialet glider förbi varandra och lägger sig i bekvämare lägen. Släpper man i stället efter lite och trycker ned igen hittar materialet inte tillbaka till samma kraft som förut. Minnet av vad som hände nyss bleknar med tiden, och ju längre man väntar desto mer.' },
      { type: 'p', html: 'Farten spelar därför alltid roll för ett viskoelastiskt material. En snabb stöt möts av ett stelare material än ett långsamt tryck, vilket är bekant för den som studsat en studsboll av silikonlera: knådar man den långsamt är den mjuk som kitt, men kastas den i golvet studsar den. Egenskapen är användbar när man vill dämpa svängningar i ett bestämt frekvensområde, men besvärlig när ett skydd ska fungera likadant vid alla hastigheter och efter många belastningar.' }
    ]
  },
  {
    id: 'kolnanoror',
    term: 'Kolnanorör',
    former: ['kolnanorör', 'kolnanoröret', 'kolnanorören', 'nanorör', 'nanoröret', 'nanorören', 'kolnanorörsskum', 'kolnanorörsskummet', 'nanorörsskog', 'nanorörsskogen'],
    kort: 'En ihålig tub av rent kol, ungefär en nanometer i diameter, byggd av samma sexkantsmönster som grafit. Den är styvare än stål i längdled och väger nästan ingenting.',
    relaterade: ['nanoskala', 'hysteres'],
    body: [
      { type: 'p', html: 'Tänk dig ett hönsnät av kolatomer, där varje atom sitter i hörnet av en sexkant. Rullar man ihop ett sådant nät till en sömlös tub får man ett kolnanorör. Tuben kan vara några få nanometer i diameter men många mikrometer lång, alltså tusentals gånger längre än bred, och ibland sitter flera rör inuti varandra som ryska dockor. Materialet är alltså rent kol, precis som grafiten i en blyertspenna, men bindningarna sitter arrangerade på ett sätt som ger helt andra egenskaper.' },
      { type: 'p', html: 'Bindningen mellan kolatomer i ett sådant nät är en av de starkaste som finns, och eftersom kraften i ett rör verkar längs tubens vägg blir ett kolnanorör extremt styvt och starkt i längdled i förhållande till sin vikt. Rören leder dessutom värme utmärkt, och beroende på exakt hur nätet är hoprullat leder de ström antingen som en metall eller som en halvledare. De tillverkas vanligen genom att en kolhaltig gas får sönderdelas över små metallpartiklar vid närmare tusen grader, varvid rören växer upp ur partiklarna.' },
      { type: 'p', html: 'Får man dem att växa tätt intill varandra på en yta bildar de en skog av upprättstående rör, ett mycket lätt och poröst material som går att trycka ihop och som sedan reser sig igen. En sådan skog är också bland det svartaste som gjorts: ljus som träffar ytan studsar ned mellan rören och kommer aldrig ut igen. De används i dag bland annat som svarta ytor i optiska instrument, som förstärkning i kompositmaterial och som elektroder, medan drömmen om långa, felfria fibrer i stor skala ännu inte är infriad.' }
    ]
  },
  {
    id: 'magnetisk-rekonnektion',
    term: 'Magnetisk rekonnektion',
    former: ['magnetisk rekonnektion', 'magnetiska rekonnektionen', 'rekonnektion', 'rekonnektionen', 'rekonnektionshastighet', 'rekonnektionshastigheten', 'omkoppling av magnetfältet'],
    kort: 'Förloppet där magnetfältslinjer i ett elektriskt ledande gasmoln plötsligt bryts sönder och kopplas ihop på nytt åt ett annat håll, varvid en stor del av den lagrade magnetiska energin blir värme och rörelse.',
    relaterade: ['plasma', 'stromskikt'],
    body: [
      { type: 'p', html: 'I en gas så het att elektronerna lämnat sina atomkärnor, ett plasma, sitter magnetfältets linjer som infrusna i gasen. Flyttar sig gasen följer fältet med, ungefär som trådarna i en tygbit följer med när man drar i tyget. Just därför kan två gasmoln vars fält pekar åt olika håll inte helt enkelt blandas: fälten är i vägen för varandra.' },
      { type: 'p', html: 'Trycks de ändå mot varandra kläms gasen ut ur mellanrummet, och kvar blir ett mycket tunt skikt där en kraftig elektrisk ström flyter. I det skiktet håller inte längre infrysningen. Linjerna bryts sönder och knyts ihop tvärsöver skiktet i stället, så att en linje som förut tillhörde det ena molnet nu sitter ihop med en från det andra. De nya linjerna får en skarp knäck, och en böjd fältlinje beter sig som en spänd gummisnodd: den rätar ut sig och slungar i väg gasen åt sidorna. Energi som fältet burit i åratal kan därmed frigöras på minuter.' },
      { type: 'p', html: 'Det är denna omkoppling som anses driva solens utbrott och de magnetiska stormar som tänder norrsken, men också en del av de störningar som plågar fusionsforskningens plasman. Den stora olösta frågan är takten. Räknar man naivt går förloppet alldeles för långsamt för att förklara vad som syns på himlen, och mätningar från vitt skilda håll ger ändå påfallande lika svar.' }
    ]
  },
  {
    id: 'stromskikt',
    term: 'Strömskikt',
    former: ['strömskikt', 'strömskiktet', 'strömskikten'],
    kort: 'Ett tunt lager i ett plasma där en kraftig elektrisk ström flyter, därför att magnetfältet pekar åt motsatt håll på skiktets två sidor.',
    relaterade: ['plasma', 'magnetisk-rekonnektion'],
    body: [
      { type: 'p', html: 'Ett magnetfält kan inte byta riktning hur abrupt som helst utan att något händer. Möts två områden där fältet pekar åt rakt motsatt håll måste omslaget ske inom ett smalt band, och i det bandet uppstår med nödvändighet en elektrisk ström. Bandet kallas ett strömskikt.' },
      { type: 'p', html: 'Skikten kan vara häpnadsväckande tunna i förhållande till sin omgivning. I rymden kan ett strömskikt tunnas ut till några hundra kilometer strax innan det ger vika, fast de områden det skiljer åt mäter hundratusentals kilometer. Det är den tunnheten som gör dem intressanta: ju tunnare skiktet är, desto mer märks de små effekter som annars drunknar i det stora.' },
      { type: 'p', html: 'Just i ett strömskikt tappar plasmat sitt grepp om fältlinjerna, så att de kan brytas sönder och knytas ihop åt ett nytt håll. Skiktet är därför platsen där magnetisk energi kan omvandlas till värme och till strömmar av snabb gas. Liknande skikt finns i jordens magnetiska svans på nattsidan, i solens yttre atmosfär och i de plasman som studeras i laboratorier.' }
    ]
  },
  {
    id: 'rymdvader',
    term: 'Rymdväder',
    former: ['rymdväder', 'rymdvädret', 'rymdväderhändelse', 'rymdväderhändelser', 'magnetisk storm', 'magnetiska stormar', 'geomagnetisk storm', 'geomagnetiska stormar'],
    kort: 'Samlingsnamn för de växlande förhållandena i rymden kring jorden, drivna av solen: strålningsutbrott, partikelskurar och gasmoln som stör satelliter, radio och elnät.',
    relaterade: ['plasma', 'magnetisk-rekonnektion'],
    body: [
      { type: 'p', html: 'Solen skickar hela tiden ut en tunn ström av laddade partiklar, solvinden, och emellanåt slungas väldiga moln av het gas i väg med den. Träffar ett sådant moln jordens magnetfält knuffas fältet in på nattsidan och ut på dagsidan, strömmar sätts i gång högt uppe i atmosfären och partiklar dräneras ned mot polerna. Det är dessa växlande förhållanden som kallas rymdväder.' },
      { type: 'p', html: 'Den vackra sidan är norrskenet. Den besvärliga är att stora strömmar i jonosfären inducerar spänningar i långa ledare nere på marken: kraftledningar, järnvägsräls och rörledningar. I mars 1989 slog en kraftig storm ut elnätet i Québec och lämnade miljoner människor utan ström i timmar. Satelliter drabbas också, både av strålningen direkt och av att den övre atmosfären sväller och bromsar dem i banan, och radiotrafik och satellitnavigering kan störas i timmar.' },
      { type: 'p', html: 'Till skillnad från vädret på marken går rymdvädret att varna för med några timmars framförhållning, eftersom rymdsonder mellan solen och jorden hinner mäta ett annalkande gasmoln innan det når oss. Prognoserna är däremot fortfarande grova, och en stor del av osäkerheten sitter i att fysiken bakom solens utbrott inte är fullt förstådd.' }
    ]
  },
  {
    id: 'thomsonspridning',
    term: 'Thomsonspridning',
    former: ['thomsonspridning', 'thomsonspridningen', 'thomsonspridningsmätning', 'thomsonspridningsmätningen'],
    kort: 'När ljus studsar mot fria elektroner utan att ändra sin energi. Eftersom elektronernas rörelse förskjuter det spridda ljusets färg går metoden att använda som en termometer för plasma.',
    relaterade: ['plasma'],
    body: [
      { type: 'p', html: 'En ljusvåg är ett svängande elektriskt fält, och en fri elektron som träffas av vågen börjar därför svänga i takt med den. En svängande laddning sänder i sin tur ut ljus åt alla håll. Nettoresultatet är att en liten del av ljuset studsar av elektronen och byter riktning, utan att förlora energi. Fenomenet är uppkallat efter J. J. Thomson, som upptäckte elektronen.' },
      { type: 'p', html: 'Att så lite ljus sprids är samtidigt metodens styrka. Man kan lysa in en kraftig laserpuls i en het gas utan att nämnvärt störa den, och sedan mäta det svaga ljus som kommer ut åt sidan. Eftersom elektronerna rör sig medan de sprider ljuset dopplerförskjuts varje bidrag en aning, åt blått om elektronen rör sig mot mätaren och åt rött om den rör sig bort.' },
      { type: 'p', html: 'Färgfördelningen hos det spridda ljuset blir därmed en avbildning av hur elektronerna rör sig. Bredden på fördelningen talar om temperaturen, dess tyngdpunkt om gasens strömningsfart och den totala mängden spritt ljus om hur många elektroner som finns i mätvolymen. Metoden är i dag ett standardverktyg i fusionsanläggningar och i laboratorier som studerar astrofysikaliska förlopp i miniatyr.' }
    ]
  },
  {
    id: 'mellanstort-svart-hal',
    term: 'Mellanstort svart hål',
    former: ['mellanstort svart hål', 'mellanstora svarta hål', 'mellanstora svarta hålet', 'mellanstora svarta hålen'],
    kort: 'Ett svart hål med en massa på ungefär hundra till hundratusen solmassor, alltså mellan de svarta hål som bildas när stora stjärnor dör och de jättelika i galaxernas mitt. De flesta fynd är fortfarande kandidater, och hål på tusentals solmassor har ännu inte observerats säkert.',
    relaterade: ['svart-hal', 'solmassa', 'gravitationsvag'],
    body: [
      { type: 'p', html: 'De svarta hål som astronomerna känner till faller i två grupper. Den ena är stjärnhålen, som bildas när en mycket tung stjärna har förbrukat sitt bränsle och kollapsar. De väger från några få upp till några tiotal gånger så mycket som solen. Den andra är de supermassiva svarta hålen i galaxernas mitt, som väger miljoner eller miljarder solmassor. Vintergatans eget, Skytten&nbsp;A*, väger drygt fyra miljoner solmassor.' },
      { type: 'p', html: 'Mellan de två grupperna finns ett glapp. Svarta hål på något tusental solmassor borde rimligen finnas, eftersom de supermassiva hålen måste ha vuxit fram ur något mindre. Kanske har de bildats i täta stjärnhopar där stjärnor och svarta hål krockar och slås ihop, om och om igen. Men eftersom ett svart hål inte lyser själv märks det bara genom hur det påverkar sin omgivning, och mellanstora hål är för små för att synas tydligt på avstånd och för sällsynta för att ofta ligga nära.' },
      { type: 'p', html: 'Det finns några kandidater, bland annat i klotformiga stjärnhopar, och gravitationsvågsdetektorerna har sett sammanslagningar som gett svarta hål på drygt hundra solmassor. Två svarta hål på något tusental solmassor som kretsar kring varandra sänder under de sista veckorna, dygnen och timmarna före sammanslagningen ut gravitationsvågor med frekvenser från omkring tio millihertz upp till någon hertz, för låga för detektorerna på jorden. Därför hoppas forskarna att framtida detektorer i rymden ska kunna hitta dem.' }
    ]
  },
  {
    id: 'atomur',
    term: 'Atomur',
    former: ['atomur', 'atomuret', 'atomuren', 'atomklocka', 'atomklockan', 'atomklockor',
             'atomklockorna', 'cesiumur', 'cesiumuret', 'cesiumuren', 'cesiumklocka',
             'cesiumklockan', 'cesiumklockor', 'jonklocka', 'jonklockan', 'jonur', 'aluminiumjonklocka', 'aluminiumjonklockan',
             'optiskt atomur', 'optiska atomur', 'optiska atomuret', 'optiska atomuren', 'strontiumur', 'strontiumuret', 'strontiumuren'],
    kort: 'En klocka som håller tiden med hjälp av en atom i stället för en pendel eller en kvartskristall. Avståndet mellan två av atomens energinivåer är exakt detsamma för varje atom av samma slag, och det avståndet går att räkna svängningar i.',
    relaterade: ['jonfalla', 'laserkylning', 'frekvenskam', 'tidsdilatation'],
    body: [
      { type: 'p', html: 'Alla klockor bygger på samma idé: hitta något som upprepar sig i jämn takt och räkna upprepningarna. En pendel svänger ungefär en gång i sekunden, en kvartskristall i en armbandsklocka drygt trettiotvåtusen gånger. Problemet är att pendeln påverkas av temperatur och kristallen åldras, så två klockor som ställts lika går isär efter en tid.' },
      { type: 'p', html: 'En atom gör inte det. Elektronerna i en atom får bara ha vissa bestämda energier, och energiskillnaden mellan två av nivåerna är en fast egenskap hos grundämnet — densamma för varje atom av det slaget, överallt och alltid. Belyser man atomen med strålning vars frekvens svarar exakt mot den energiskillnaden hoppar elektronen upp en nivå. Ett atomur letar hela tiden rätt på den frekvensen, håller kvar sin laser eller mikrovågskälla där, och räknar svängningarna i strålningen.' },
      { type: 'p', html: 'Sedan 1967 är själva sekunden definierad på det viset. En sekund är den tid det tar för strålningen mot en bestämd övergång i cesium-133 att svänga 9&nbsp;192&nbsp;631&nbsp;770 gånger. Cesiumur håller satellitnavigeringen, telenäten och börshandeln i takt. De nyare optiska atomuren använder i stället synligt ljus, som svänger tiotusentals gånger oftare och därför ger en mycket finare indelning av sekunden — ungefär som skillnaden mellan en linjal med centimeterstreck och en med mikrometerstreck.' },
      { type: 'p', html: 'De allra bästa atomuren är numera så noggranna att de känner av att tiden går långsammare närmare marken. Flyttar man ett sådant ur en enda decimeter uppåt går det mätbart fortare. Det gör dem till mätinstrument snarare än bara klockor: de används för att kartlägga tyngdkraften, för att leta efter långsamma förändringar i naturkonstanterna och för att pröva relativitetsteorin.' }
    ]
  },
  {
    id: 'svartkroppsstralning',
    term: 'Svartkroppsstrålning',
    former: ['svartkroppsstrålning', 'svartkroppsstrålningen', 'värmestrålning',
             'värmestrålningen', 'temperaturstrålning',
             'temperaturstrålningen', 'svartkropp', 'svartkroppen', 'svartkroppar'],
    kort: 'Det ljus som allting sänder ut enbart för att det har en temperatur. Fördelningen av färger beror bara på hur varmt föremålet är, inte på vad det består av.',
    relaterade: ['foton', 'kelvin-helmholtz-instabilitet', 'fotosfar', 'spektrum'],
    body: [
      { type: 'p', html: 'Varje föremål med en temperatur över absoluta nollpunkten sänder ut elektromagnetisk strålning. Atomerna i det skakar, och laddningar som skakar sänder ut ljus. Ett rumstempererat bord lyser därför, fast i infrarött som ögat inte ser. Hettas järnet i en smedja upp flyttas strålningen in i det synliga: först mörkrött, sedan orange, till sist gulvitt.' },
      { type: 'p', html: 'Det märkliga är att färgfördelningen inte beror på materialet. En bit kol, en klump järn och en het gasmassa som alla håller samma temperatur sänder ut nästan exakt samma blandning av våglängder. Kurvan har en topp som flyttar sig mot kortare våglängder ju varmare kroppen är, och den totala utstrålade effekten växer med temperaturen upphöjt till fyra — dubblar man temperaturen i kelvin strålar kroppen ut sexton gånger mer.' },
      { type: 'p', html: 'Att förklara just den kurvan visade sig omöjligt med klassisk fysik. År 1900 löste Max Planck problemet genom att anta att energin bara kunde sändas ut i bestämda portioner, och det antagandet blev startpunkten för kvantfysiken. I dag används strålningen för att mäta temperaturer på avstånd: i värmekameror, i ugnar och i stjärnor, vars yttemperatur avläses direkt ur färgen. I precisionslaboratorier är den i stället en störning — den infraröda strålningen från rumstempererade väggar drar en atoms energinivåer en aning ur läge, och det sätter i praktiken taket för hur noggrant många atomur kan gå.' }
    ]
  },
  {
    id: 'korrelationsspektroskopi',
    term: 'Korrelationsspektroskopi',
    former: ['korrelationsspektroskopi', 'korrelationsspektroskopin'],
    kort: 'En mätmetod där två system undersöks samtidigt och man bara frågar om de svarat lika eller olika. Störningar som drabbar båda på samma sätt faller då bort av sig själva.',
    relaterade: ['spektroskopi', 'laser', 'koherens'],
    body: [
      { type: 'p', html: 'Vill man jämföra två atomer med varandra belyser man dem med en laser och ser efter vilka som hoppat till ett högre energitillstånd. Problemet är att lasern aldrig är helt stabil: dess frekvens vandrar långsamt fram och tillbaka. Mäter man en atom i taget blandas atomens verkliga frekvens ihop med laserns vandring, och efter någon sekund vet man inte längre vad som är vad.' },
      { type: 'p', html: 'Korrelationsspektroskopi vänder på frågan. I stället för att läsa av varje atom för sig frågar man bara: hamnade de två i samma tillstånd eller i olika? Vandrar lasern iväg påverkar det båda atomerna lika mycket, och svaret på den frågan ändras inte. Kvar blir just det man vill veta, nämligen om de två atomerna har exakt samma frekvens eller inte.' },
      { type: 'p', html: 'Vinsten är att mätningen kan pågå mycket längre än lasern själv är stabil. Metoden används när två atomur ska jämföras med varandra på en noggrannhetsnivå där ingen laser i världen håller sig stilla tillräckligt länge, och besläktade knep — att mäta skillnader i stället för absoluta värden — återkommer överallt i precisionsfysiken.' }
    ]
  },
  {
    id: 'kelvinvag',
    term: 'Kelvinvåg',
    former: ['kelvinvåg', 'kelvinvågen', 'kelvinvågor', 'kelvinvågorna', 'kelvinvågsturbulens', 'kelvinvågsturbulensen'],
    kort: 'En spiralformad våg som löper längs mittlinjen i en virvel, ungefär som en våg längs ett spänt rep. Den fick sitt namn efter Lord Kelvin, som föreslog den 1880.',
    relaterade: ['turbulens', 'superfluid', 'vagturbulens'],
    body: [
      { type: 'p', html: 'Ta tag i ena änden av ett långt rep som är spänt mellan två stolpar och ryck till åt sidan. En puckel springer iväg längs repet. Samma sak går att göra med en virvel, fast resultatet blir mer dramatiskt: mitt i en virvel finns en tunn kärna, och rubbar man kärnan åt sidan på ett ställe springer störningen iväg längs kärnan. Skillnaden är att virveln hela tiden roterar, så störningen dras samtidigt runt varvet. Det som vandrar är därför inte en puckel utan en korkskruv, en spiral som skruvar sig framåt längs kärnan. Det är en kelvinvåg.' },
      { type: 'p', html: 'Den syns bäst i en badkarsvirvel eller i en tromb, där mitten är fylld med luft och alltså blir en tydlig linje att titta på. Men vågen finns lika mycket i en virvel utan synlig kärna — det är rörelsemönstret, inte luften, som är vågen. Och precis som alla vågor bär den energi utan att flytta något material längs vägen: vattnet svänger fram och tillbaka i sidled medan mönstret vandrar.' },
      { type: 'p', html: 'En egenhet skiljer kelvinvågen från repets våg. På ett rep färdas alla våglängder lika fort, så en puls behåller sin form hela vägen. Längs en virvelkärna går korta vågor betydligt fortare än långa, så ett vågtåg spretar isär i sina beståndsdelar medan det vandrar. Störst betydelse har kelvinvågor i vätskor utan inre friktion, där virvlarna är tunna och långlivade trådar. Där tros vågorna vara det sista steget i kedjan som gör oordnad virvelrörelse till värme och ljud.' }
    ]
  },
  {
    id: 'vagturbulens',
    term: 'Vågturbulens',
    former: ['vågturbulens', 'vågturbulensen', 'vågkaskad', 'vågkaskaden'],
    kort: 'Ett myller av vågor i olika storlekar som lämnar energi vidare till varandra, från de största ner till de minsta, där energin blir värme.',
    relaterade: ['turbulens', 'kelvinvag', 'dispersion'],
    body: [
      { type: 'p', html: 'Havsytan i storm är inte en enda våg utan tusentals samtidigt: långa dyningar, kortare vågor ovanpå dem och en fin krusning överst. Vinden lämnar sin energi till de största, och sedan vandrar energin nedåt i storlek tills vågorna är så små att vattnets inre friktion tar hand om dem och gör om rörelsen till värme. Den vandringen kallas en kaskad, och hela tillståndet kallas vågturbulens.' },
      { type: 'p', html: 'Att energin kan byta ägare alls beror på att vågor i verkligheten inte är helt oberoende av varandra. Möts flera vågor kan de tillsammans skapa en ny, men bara om två villkor är uppfyllda samtidigt: antalet vågtoppar per meter måste gå ihop, och frekvenserna likaså. Det är samma sorts bokföring som när rörelsemängd och energi måste stämma i en krock mellan biljardbollar. Villkoren är hårda, och i vissa system krävs det så många som sex vågor samtidigt för att ett utbyte alls ska bli av.' },
      { type: 'p', html: 'Det fina med vågturbulens är att den, till skillnad från vanlig turbulens, går att räkna på. Är vågorna bara svaga nog finns en teori som förutsäger exakt hur mycket energi som ligger på varje storlek — ofta som en enkel potenslag. Sådana förutsägelser har prövats på havsvågor, på vibrerande metallplattor, på plasma i rymden och på vågor längs virvlar, och de brukar hålla.' }
    ]
  },
  {
    id: 'dispersion',
    term: 'Dispersion',
    former: ['dispersion', 'dispersionen', 'dispersionsrelation', 'dispersionsrelationen', 'dispersiv', 'dispersiva', 'dispersivt'],
    kort: 'Att vågor med olika våglängd färdas olika fort i samma medium. Det är därför ett prisma delar vitt ljus i en färgskala.',
    relaterade: ['vagturbulens', 'kelvinvag'],
    body: [
      { type: 'p', html: 'Vitt ljus som går in i ett glasprisma kommer ut uppdelat i rött, gult, grönt och blått. Förklaringen är att ljusets hastighet i glaset inte är riktigt densamma för alla våglängder: blått ljus bromsas lite mer än rött och bryts därför i en något större vinkel. Att utbredningshastigheten beror på våglängden kallas dispersion, och regnbågen är samma sak med vattendroppar i stället för glas.' },
      { type: 'p', html: 'Fenomenet är inte förbehållet ljus. Djupvattenvågor på havet är starkt dispersiva: långa dyningar färdas snabbare än korta vågor, och därför når de första jämna dyningarna från en avlägsen storm kusten långt före det korta, hackiga havet. Ljud i luft är däremot i praktiken fritt från dispersion, och det är tur — annars hade en orkesters bastoner och diskanttoner kommit fram till publiken vid olika tidpunkter.' },
      { type: 'p', html: 'Sambandet mellan våglängd och frekvens för en viss sorts våg kallas dess dispersionsrelation, och den är ett slags fingeravtryck: den säger hur vågen sprids, hur snabbt ett vågpaket faller isär och vilka vågor som alls kan utbyta energi med varandra. Att mäta upp den är därför oftast det första en fysiker gör när en ny sorts våg har hittats.' }
    ]
  },
  {
    id: 'neutrinooscillation',
    term: 'Neutrinooscillation',
    former: ['neutrinooscillation', 'neutrinooscillationen', 'neutrinooscillationer', 'neutrinooscillationerna', 'smakomvandling', 'smakomvandlingen', 'smakomvandlingar', 'smakomvandlingarna', 'neutrinosmak', 'neutrinosmaken', 'neutrinosmaker', 'sortbyte', 'sortbytet'],
    kort: 'Neutriner finns i tre sorter, och en neutrino som skickas iväg som den ena sorten kan anlända som en annan. Bytet är bara möjligt om neutriner har massa, vilket länge antogs att de inte hade.',
    relaterade: ['neutrino', 'lepton', 'svag-vaxelverkan', 'standardmodellen'],
    body: [
      { type: 'p', html: 'Det finns tre sorters neutriner, eller <em>smaker</em> som fysikerna säger: elektronneutrino, myonneutrino och tauneutrino. Namnet talar om vilken partikel neutrinon hör ihop med när den föds eller fångas in. Det märkliga är att sorten inte ligger fast. En neutrino som lämnar solens inre som elektronneutrino kan mycket väl träffa en detektor på jorden som myonneutrino. Sannolikheten för att hitta den i en viss sort svänger fram och tillbaka längs färdvägen, ungefär som en ton som långsamt glider mellan två instrument, och det är den svängningen som gett fenomenet namnet oscillation.' },
      { type: 'p', html: 'Att det alls kan ske beror på att de tre sorterna inte är samma sak som tre bestämda massor. Varje sort är en blandning av tre massvarianter, och de tre massvarianterna rör sig inte riktigt lika fort. Under resan glider de därför ur takt med varandra, och blandningen som kommer fram är en annan än den som skickades i väg. Skulle alla neutriner väga exakt lika mycket, eller ingenting alls, kunde de aldrig glida ur takt och sorten skulle vara oföränderlig.' },
      { type: 'p', html: 'Upptäckten löste en gåta som plågat fysikerna i trettio år. Detektorer på jorden fann bara ungefär en tredjedel av de elektronneutriner som solens energiproduktion borde ge. Neutrinerna hade inte försvunnit, de hade bytt sort på vägen och gled därför förbi mätningen. Slutgiltiga bevis kom kring millennieskiftet och belönades med Nobelpriset i fysik 2015. I extremt täta miljöer, som mitten av en kollapsande stjärna, är neutrinerna dessutom så många att de påverkar varandras omvandling, och då kan sortbytet gå på nanosekunder i stället för på ljusminuter.' }
    ]
  },
  {
    id: 'misslyckad-supernova',
    term: 'Misslyckad supernova',
    former: ['misslyckad supernova', 'misslyckade supernovor', 'misslyckad supernovaexplosion'],
    kort: 'En tung stjärna vars kärna faller ihop utan att höljet kastas ut. I stället för en lysande explosion blir resultatet ett svart hål, och på himlen syns en stjärna som bara slocknar.',
    relaterade: ['supernova', 'svart-hal', 'neutronstjarna', 'neutrino'],
    body: [
      { type: 'p', html: 'När en stjärna på mer än ungefär åtta solmassor har byggt upp en kärna av järn kan kärnan inte längre bära sin egen tyngd, och den faller ihop på bråkdelen av en sekund. Studsen när mitten blir stenhård skickar ut en chockvåg, men chockvågen har inte kraft nog att ta sig hela vägen ut genom stjärnan av egen kraft. Den stannar på vägen, och sedan står allt och väger.' },
      { type: 'p', html: 'Vinner uppvärmningen från neutrinerna som strömmar ur den heta mitten kommer chockvågen i gång igen och stjärnans yttre lager slungas ut: en supernova. Förlorar den fortsätter materien i stället bara inåt. Ingen explosion sker, resten av stjärnan faller ner på mitten, och kvar blir ett svart hål. Det är den utgången som kallas en misslyckad supernova, ibland också en tyst kollaps.' },
      { type: 'p', html: 'Att leta efter dem är svårt, för man letar efter något som inte händer. Metoden är att fotografera samma galaxer år efter år och se om någon ljusstark stjärna har försvunnit utan att först ha exploderat. Några enstaka kandidater finns, och de är intressanta av två skäl: de skulle förklara varför astronomerna ser färre supernovor än antalet nyfödda tunga stjärnor tycks kräva, och varför de tyngsta röda superjättarna aldrig verkar hinna explodera.' }
    ]
  },
  {
    id: 'tjerenkovstralning',
    term: 'Tjerenkovstrålning',
    former: ['tjerenkovstrålning', 'tjerenkovstrålningen', 'tjerenkovljus', 'tjerenkovljuset', 'cherenkovstrålning', 'cherenkovstrålningen', 'tjerenkoveffekten'],
    kort: 'Ett svagt blått ljus som uppstår när en laddad partikel rör sig snabbare än ljuset gör i samma material, till exempel i vatten eller is.',
    relaterade: ['brytningsindex', 'neutrino', 'myon', 'chockvag'],
    body: [
      { type: 'p', html: 'Ingenting kan färdas snabbare än ljuset i vakuum, omkring 300&nbsp;000&nbsp;km/s. Men i vatten, glas och is går ljuset långsammare. Hur mycket långsammare anges av materialets brytningsindex <em>n</em>: i vatten är ljusets fart ungefär 225&nbsp;000&nbsp;km/s och i is ungefär 230&nbsp;000&nbsp;km/s. En elektron eller myon med mycket hög energi kan därför vara snabbare än ljuset i materialet utan att bryta mot någon naturlag.' },
      { type: 'p', html: 'När det händer sänder partikeln ut ljus i en kon som pekar framåt, längs partikelns väg. Det liknar ljudbangen bakom ett flygplan som flyger snabbare än ljudet, eller den V-formade vågen bakom en båt som går fortare än vattenvågorna. Ljuset är mest blått, och det är därför vattnet runt bränslet i en kärnreaktor lyser blått.' },
      { type: 'image', src: 'begrepp/bilder/tjerenkovstralning.jpg', alt: 'En reaktorkärna sedd uppifrån genom djupt vatten. Allt går i blått, och kring kärnans bränsleelement lyser ett starkt blåvitt sken.', caption: 'Det blå skenet i kylvattnet kring reaktorkärnan i forskningsreaktorn Advanced Test Reactor i Idaho, USA. Elektroner från kärnreaktionerna far genom vattnet snabbare än ljuset gör där, och ljuset de sänder ut är tjerenkovstrålning.', credit: 'Foto: Argonne National Laboratory (CC BY-SA 2.0), via Wikimedia Commons, beskuren' },
      { type: 'p', html: 'Effekten upptäcktes 1934 av den sovjetiske fysikern Pavel Tjerenkov, som 1958 delade Nobelpriset med Ilja Frank och Igor Tamm, som hade förklarat den. I dag är den ett av fysikernas viktigaste verktyg för att se partiklar som annars är osynliga. Neutrinoteleskop som IceCube på Sydpolen och Super-Kamiokande i Japan består av tusentals ljuskänsliga sensorer som väntar på de svaga blå blixtarna. Ur när ljuset når varje sensor går det att räkna ut åt vilket håll partikeln färdades.' },
    ]
  },
  {
    id: 'blazar',
    term: 'Blazar',
    former: ['blazar', 'blazaren', 'blazarer', 'blazarerna'],
    kort: 'En galax med ett supermassivt svart hål i mitten som sprutar ut en smal stråle av materia i nästan ljusets hastighet, och där strålen råkar peka rakt mot jorden.',
    relaterade: ['svart-hal', 'kvasar', 'straljet', 'ackretionsskiva', 'neutrino'],
    body: [
      { type: 'p', html: 'I mitten av de flesta stora galaxer finns ett svart hål som väger miljoner eller miljarder gånger mer än solen. När gas faller in mot hålet virvlar den runt i en het skiva, och en del av materien slungas i stället ut i två smala strålar, åt var sitt håll, i nästan ljusets hastighet. Strålarna kan bli längre än hela galaxen.' },
      { type: 'p', html: 'Om en sådan stråle råkar peka nästan rakt mot jorden ser vi en blazar. Det är som att titta rakt in i en ficklampa i stället för att se den från sidan: ljuset blir mycket starkare. Strålen rör sig dessutom mot oss nästan lika fort som sitt eget ljus, och därför ser förändringar i den ut att gå snabbare än de egentligen gör. Blazarer kan därför flamma upp och dämpas på bara några dagar eller timmar.' },
      { type: 'p', html: 'Blazarer hör till de mest energirika föremålen i universum och är misstänkta som acceleratorer av den kosmiska strålningen. År 2017 fångade neutrinoteleskopet IceCube en neutrino med mycket hög energi från samma riktning som blazaren TXS 0506+056, omkring fyra miljarder ljusår bort, just när den flammade upp. Det var första gången en sannolik källa till neutriner från rymden pekades ut.' },
    ]
  },
  {
    id: 'kvavevakanscentrum',
    term: 'Kvävevakanscentrum',
    former: ['kvävevakanscentrum', 'kvävevakanscentrumet', 'kvävevakanscentra', 'kvävevakanscentrat', 'kvävevakanscentrana', 'kvävevakans', 'kvävevakansen', 'kvävevakanser', 'kvävevakanserna', 'nv-centrum', 'nv-centra'],
    kort: 'Ett litet fel i en diamants kristall, där en kväveatom sitter bredvid en tom plats. Elektronerna där har ett spinn som kan ställas in och läsas av med ljus, även i rumstemperatur.',
    relaterade: ['spinn', 'magnetiskt-moment', 'magnetometer'],
    body: [
      { type: 'p', html: 'En diamant är kolatomer ordnade i ett mycket regelbundet mönster. Men inga kristaller är perfekta. Ibland har en kväveatom hamnat på en plats där det borde sitta en kolatom, och ibland saknas en kolatom helt, så att det blir ett hål i mönstret. När de två felen hamnar precis bredvid varandra bildas ett kvävevakanscentrum. På engelska kallas det <em>nitrogen-vacancy center</em>, och därför förkortas det ofta NV-centrum.' },
      { type: 'p', html: 'I defekten samlas elektroner som tillsammans har ett spinn, och spinnet gör defekten till en liten magnet. Det märkliga är att spinnet går att styra med vanligt ljus. Belyser man diamanten med grön laser hamnar spinnet i ett bestämt tillstånd, och samtidigt lyser defekten rött. Hur starkt det röda ljuset är beror på spinnets tillstånd, så genom att mäta ljuset kan man också läsa av spinnet. Allt detta fungerar i rumstemperatur, vilket är ovanligt: de flesta kvantsystem måste kylas till nära absoluta nollpunkten för att inte störas ut.' },
      { type: 'p', html: 'Eftersom spinnet påverkas av magnetfält i omgivningen används kvävevakanscentra som mycket känsliga magnetfältsmätare, bland annat för att mäta de svaga fälten från nervceller och för att undersöka magnetiska material på nanometerskala. Forskare använder dem också för att utforska kvantfysik, till exempel för att låta spinnet påverka rörelsen hos ett helt föremål.' }
    ]
  },
  {
    id: 'stern-gerlach-forsoket',
    term: 'Stern–Gerlach-försöket',
    former: ['stern–gerlach-försöket', 'stern-gerlach-försöket', 'sterngerlachförsöket', 'stern–gerlach-experimentet', 'stern-gerlach-experimentet'],
    kort: 'Försöket från 1922 där en stråle av silveratomer delades i två när den passerade ett ojämnt magnetfält. Det visade att atomernas magnetiska moment bara kan peka åt bestämda håll.',
    relaterade: ['spinn', 'magnetiskt-moment', 'kvantmekanik'],
    body: [
      { type: 'p', html: 'År 1922 skickade de tyska fysikerna Otto Stern och Walther Gerlach en stråle av silveratomer mellan polerna på en magnet. Polerna var formade så att fältet var mycket starkare på ena sidan än på den andra. Varje silveratom är en liten magnet, och i ett sådant ojämnt fält dras en liten magnet åt det ena eller andra hållet beroende på hur den är vänd. Atomerna träffade sedan en glasplatta, där de lämnade ett spår.' },
      { type: 'p', html: 'Enligt den klassiska fysiken borde atomernas små magneter ha pekat åt alla möjliga håll, och spåret borde därför ha blivit en utdragen fläck. I stället delades strålen i två tydliga delar. Atomernas magnetiska moment kunde alltså bara peka åt två bestämda håll, inget däremellan. Det var ett av de första direkta bevisen för att naturen är kvantiserad, att vissa storheter bara kan anta bestämda värden.' },
      { type: 'p', html: 'Några år senare förstod man att det som gav silveratomerna deras magnetiska moment var elektronens spinn. Samma princip, att ett magnetiskt moment påverkas av en kraft i ett ojämnt magnetfält, används fortfarande i forskningen, både för att sortera atomer och för att låta spinnet knuffa på större föremål.' }
    ]
  },
  {
    id: 'interferometer',
    term: 'Interferometer',
    former: ['interferometer', 'interferometern', 'interferometrar', 'interferometrarna', 'laserinterferometer', 'laserinterferometern', 'laserinterferometrar'],
    kort: 'Ett instrument som delar en ljusstråle i två och sedan lägger ihop dem igen. Hur vågorna förstärker eller släcker varandra avslöjar mycket små skillnader i avstånd.',
    relaterade: ['interferens', 'atominterferometri'],
    body: [
      { type: 'p', html: 'Ljus är en våg, och när två ljusvågor möts kan de förstärka eller försvaga varandra. Möts två vågtoppar blir ljuset starkare, men möts en vågtopp och en vågdal kan de släcka ut varandra helt. Det kallas interferens. En interferometer använder detta för att mäta. Ljuset från en laser delas i två strålar som går olika vägar, och sedan förs strålarna ihop igen.' },
      { type: 'p', html: 'Om den ena vägen blir längre med bara en halv våglängd, några hundra nanometer för synligt ljus, går vågorna från att förstärka varandra till att släcka varandra. Genom att mäta hur ljust det blir där strålarna möts kan man därför bestämma en avståndsändring som är mycket mindre än ljusets våglängd. Låter man den ena strålen studsa mot en spegel på ett föremål kan man följa hur föremålet rör sig, ned mot bråkdelar av en atoms diameter.' },
      { type: 'p', html: 'Den mest berömda interferometern är kanske Michelson–Morleys från 1887, som visade att ljusets fart är densamma i alla riktningar. I dag används interferometrar i allt från tillverkningen av linser till observatoriet LIGO, vars armar är fyra kilometer långa och som har mätt gravitationsvågor från kolliderande svarta hål.' }
    ]
  },
  {
    id: 'gravitationsvag',
    term: 'Gravitationsvåg',
    former: ['gravitationsvåg', 'gravitationsvågen', 'gravitationsvågor', 'gravitationsvågorna', 'gravitationsvågsdetektor', 'gravitationsvågsdetektorn', 'gravitationsvågsdetektorer', 'gravitationsvågsdetektorerna'],
    kort: 'En krusning i rumtiden som breder ut sig med ljusets fart när tunga föremål accelererar, till exempel när två svarta hål eller neutronstjärnor kretsar kring varandra och kolliderar.',
    relaterade: ['rumtid', 'neutronstjarna', 'svart-hal', 'interferometer'],
    body: [
      { type: 'p', html: 'Enligt Einsteins allmänna relativitetsteori är gravitation inte en kraft som verkar på avstånd, utan en krökning av rummet och tiden. En tung kropp gör en grop i rumtiden, ungefär som en bowlingklot på en studsmatta. Om två tunga kroppar snurrar runt varandra rör sig groparna hela tiden, och då sprids krusningar utåt, precis som vågor sprids på en vattenyta när man rör handen fram och tillbaka i den.' },
      { type: 'p', html: 'När en gravitationsvåg passerar töjs och trycks avstånd ihop, omväxlande i två riktningar som står vinkelrätt mot varandra. Effekten är ofattbart liten. Även från två svarta hål som kolliderar ändras avståndet mellan två speglar fyra kilometer isär med bara några tusendelar av en protons diameter. För att mäta det använder man laserinterferometrar, där en ljusstråle delas i två armar och sedan förenas igen. Minsta ändring i armarnas längd syns som en ändring i hur ljusvågorna samverkar.' },
      { type: 'p', html: 'Einstein förutsade vågorna 1916 men trodde att de aldrig skulle gå att mäta. De första mättes ändå 2015, från två svarta hål som slogs ihop över en miljard ljusår bort, och upptäckten belönades med Nobelpriset i fysik 2017. Samma år sågs för första gången två neutronstjärnor kollidera både i gravitationsvågor och i ljus. Sedan dess har gravitationsvågor blivit ett nytt sätt att observera universum, som ett extra sinne vid sidan av teleskopen.' }
    ]
  },
  {
    id: 'kilonova',
    term: 'Kilonova',
    former: ['kilonova', 'kilonovan', 'kilonovor', 'kilonovorna'],
    kort: 'Ett utbrott av ljus som varar i några dagar efter att två neutronstjärnor kolliderat. Ljuset kommer från radioaktiva grundämnen som bildas i det utslungade materialet, bland dem guld och platina.',
    relaterade: ['neutronstjarna', 'gravitationsvag', 'supernova', 'gammablixt'],
    body: [
      { type: 'p', html: 'När två neutronstjärnor kolliderar slungas en del av deras materia ut i rymden. Materialet består nästan bara av neutroner, och i den täta, heta gasen fångar atomkärnor in neutroner i snabb takt. På bråkdelar av en sekund byggs mycket tunga kärnor upp, betydligt tyngre än de som bildas i vanliga stjärnor.' },
      { type: 'p', html: 'De flesta av de nybildade kärnorna är instabila och sönderfaller radioaktivt. Sönderfallen värmer gasen så att den lyser, först blått och sedan allt rödare när molnet expanderar och svalnar. Ljuset varar i några dagar till veckor. Namnet kommer av att utbrottet är omkring tusen gånger ljusstarkare än en nova, men svagare än en supernova.' },
      { type: 'p', html: 'Den första kilonovan som studerades ordentligt syntes 2017, efter en neutronstjärnekollision som också fångades i gravitationsvågor. Spektrumet visade spår av tunga grundämnen, och det var ett starkt belägg för att en stor del av universums guld, platina och uran har bildats i sådana kollisioner. Ringen på ditt finger kan alltså innehålla atomer från en krock mellan två döda stjärnor.' }
    ]
  },
  {
    id: 'efterglod',
    term: 'Efterglöd',
    former: ['efterglöd', 'efterglöden', 'efterglöder', 'efterglöderna'],
    kort: 'Det sken som följer efter en gammablixt i röntgen, synligt ljus och radiovågor, när explosionens chockvåg bromsas in i gasen runt omkring. Det kan synas i dagar eller månader.',
    relaterade: ['gammablixt', 'rodforskjutning', 'gammastralning'],
    body: [
      { type: 'p', html: 'En gammablixt varar ofta bara några sekunder eller ännu kortare. Men explosionen slungar ut en stråle av materia med nästan ljusets fart, och den fortsätter att plöja in i gasen runt källan långt efter att blixten tagit slut. Där bildas en chockvåg som hettar upp gasen, och elektronerna i den sänder ut strålning när de böjs av i magnetfält. Det är efterglöden.' },
      { type: 'p', html: 'Medan strålen bromsas in faller energin hos strålningen. Efterglöden syns därför först i röntgen och sedan i synligt ljus och i radiovågor, och den bleknar jämnt och långsamt. Det jämna förloppet skiljer den från strålning som kommer direkt från källan i explosionens centrum, som kan flämta till snabbt och ändra karaktär.' },
      { type: 'p', html: 'Efterglöden är ofta astronomernas bästa ledtråd. Gammateleskop kan bara grovt ange var på himlen blixten kom ifrån, men efterglöden går att se med vanliga teleskop och peka ut exakt. Därefter kan spektrumet visa hur långt bort källan ligger, genom ljusets rödförskjutning. Upptäckten av den första efterglöden 1997 visade att gammablixtar kommer från avlägsna galaxer och inte från vår egen.' }
    ]
  },
  {
    id: 'faradayeffekten',
    term: 'Faradayeffekten',
    former: ['faradayeffekten', 'faradayeffekt', 'faradayrotation', 'faradayrotationen', 'faradayvridning', 'faradayvridningen'],
    kort: 'Att ett magnetfält vrider polarisationsriktningen hos ljus som går genom ett genomskinligt material. Hur mycket beror på fältets styrka, sträckan och materialet.',
    relaterade: ['polarisation', 'optisk-fiber'],
    body: [
      { type: 'p', html: 'Ljus är en elektromagnetisk våg, och i linjärt polariserat ljus svänger det elektriska fältet hela tiden i samma riktning, ungefär som ett hopprep som någon skakar upp och ned. Skickar man sådant ljus genom en bit glas där ett magnetfält pekar längs med strålen, kommer det ut med svängningsriktningen vriden en bit. Det är Faradayeffekten, upptäckt av Michael Faraday 1845. Det var det första beviset för att ljus och magnetism hänger ihop.' },
      { type: 'p', html: 'Vridningen uppstår för att magnetfältet påverkar elektronerna i materialet. Linjärt polariserat ljus kan ses som summan av två cirkulärt polariserade vågor som roterar åt var sitt håll. I magnetfältet går de två med lite olika fart, så den ena hinner rotera lite mer än den andra, och när de läggs ihop igen pekar summan åt ett nytt håll. Vinkeln blir <em>α</em>&nbsp;=&nbsp;<em>V</em>&nbsp;·&nbsp;<em>B</em>&nbsp;·&nbsp;<em>L</em>, där <em>B</em> är magnetfältet, <em>L</em> sträckan och <em>V</em> en materialkonstant som kallas Verdetkonstanten.' },
      { type: 'p', html: 'En egenhet gör effekten användbar: vridningen beror på magnetfältets riktning, inte på åt vilket håll ljuset går. Ljus som reflekteras tillbaka genom samma glas vrids därför ytterligare i samma riktning i stället för att vridas tillbaka. Det utnyttjas i optiska isolatorer, som släpper ljus bara åt ett håll och skyddar lasrar mot reflexer. Effekten används också för att mäta ström i kraftledningar, med en optisk fiber som lindas runt ledaren, och astronomer använder den för att mäta magnetfält i rymden.' }
    ]
  },
  {
    id: 'speckle',
    term: 'Speckle',
    former: ['speckle', 'specklet', 'specklemönster', 'specklemönstret', 'specklebrus', 'specklebruset', 'laserspeckle'],
    kort: 'Det korniga mönster av ljusa och mörka prickar som uppstår när laserljus sprids från en ojämn yta. Prickarna är ett slumpmässigt interferensmönster.',
    relaterade: ['interferens', 'koherens', 'optisk-koherenstomografi'],
    body: [
      { type: 'p', html: 'Rikta en laserpekare mot en vit vägg. Fläcken ser inte jämn ut, den glittrar av små korn som tycks krypa omkring när du rör på huvudet. Det är speckle, och det syns bara med laserljus.' },
      { type: 'p', html: 'Förklaringen är interferens. En vägg som ser slät ut är full av ojämnheter som är stora jämfört med ljusets våglängd, under en tusendels millimeter. Ljuset studsar från mängder av sådana små punkter, och vågorna når ögat efter lite olika långa vägar. På vissa ställen möts de topp mot topp och förstärker varandra, på andra topp mot dal och släcker varandra. Eftersom laserljus är koherent, med vågor som håller takten, står mönstret stilla. Med en vanlig lampa byts mönstret ut så snabbt att ögat bara ser ett jämnt medelvärde.' },
      { type: 'p', html: 'Speckle är både ett problem och ett verktyg. I bilder tagna med laserljus, till exempel inom ögonsjukvården, döljer kornen fina detaljer. Det vanligaste botemedlet är att låta mönstret ändra sig mellan många bilder och ta medelvärdet. Samtidigt är mönstret mycket känsligt för rörelser, och det används för att mäta blodflöde i huden och för att upptäcka små förskjutningar i material.' }
    ]
  },
  {
    id: 'optisk-koherenstomografi',
    term: 'Optisk koherenstomografi',
    former: ['optisk koherenstomografi', 'optiska koherenstomografin', 'optisk koherenstomografi (oct)', 'koherenstomografi', 'koherenstomografin'],
    kort: 'En avbildningsteknik som tar tvärsnittsbilder några millimeter in i vävnad med hjälp av ljus och interferens. Den används dagligen för att undersöka näthinnan i ögat.',
    relaterade: ['interferens', 'koherens', 'speckle', 'interferometer'],
    body: [
      { type: 'p', html: 'En ultraljudsapparat skickar in ljudpulser i kroppen och lyssnar på ekot. Ju längre tid ekot tar, desto djupare ligger det som reflekterade ljudet. Optisk koherenstomografi, ofta förkortat OCT efter engelskans <em>optical coherence tomography</em>, gör samma sak med ljus. Men ljuset är så snabbt att ingen klocka kan mäta skillnaden i tid mellan ett eko från ytan och ett eko en tiondels millimeter längre in.' },
      { type: 'p', html: 'I stället används interferens. Ljuset delas i två strålar. Den ena går in i provet, den andra till en spegel på känt avstånd. När strålarna förs ihop igen interfererar de bara om de gått nästan lika långt, eftersom ljuset som används har kort koherenslängd och bara håller takten med sig självt en kort sträcka. Genom att analysera interferensen går det att räkna ut från vilket djup varje del av ljuset kom. Med en avsökande stråle byggs en tredimensionell bild upp, med några mikrometers noggrannhet i djupled.' },
      { type: 'p', html: 'Tekniken används framför allt på ögonkliniker, där den visar näthinnans olika skikt utan att något behöver röras. Den används också för att undersöka hud, kranskärl och tänder. Eftersom tekniken bygger på laserliknande ljus får bilderna ett kornigt brus, speckle, som forskare försöker få bort med olika knep.' }
    ]
  },
  {
    id: 'kinetisk-gasteori',
    term: 'Kinetisk gasteori',
    former: ['kinetisk gasteori', 'kinetiska gasteorin', 'kinetiska teorin för gaser', 'gasteori', 'gasteorin'],
    kort: 'Teorin som beskriver en gas som ett stort antal små partiklar i slumpmässig rörelse. Tryck och temperatur förklaras med partiklarnas stötar och rörelseenergi.',
    relaterade: ['brownsk-rorelse', 'rorelsemangd', 'impuls'],
    body: [
      { type: 'p', html: 'Tänk dig en låda full av studsbollar som far omkring åt alla håll. Varje gång en boll studsar mot en vägg får väggen en liten knuff. En enda knuff märks knappt, men tusentals knuffar varje sekund blir till en jämn kraft. Så beskriver den kinetiska gasteorin en gas: som ett enormt antal atomer eller molekyler som rör sig fritt och krockar med varandra och med kärlets väggar.' },
      { type: 'p', html: 'Ur den bilden går det att räkna ut gasens egenskaper. Trycket är den sammanlagda kraften från alla stötar mot väggen delad med väggens area. Det blir högre om partiklarna är fler, eftersom väggen då träffas oftare, och om de rör sig snabbare, eftersom varje stöt då blir kraftigare. Temperaturen är ett mått på partiklarnas genomsnittliga rörelseenergi. I luft vid rumstemperatur rör sig molekylerna i genomsnitt med omkring 500 m/s, snabbare än ljudet i luft.' },
      { type: 'p', html: 'Teorin utvecklades under 1800-talet av bland andra James Clerk Maxwell och Ludwig Boltzmann, på en tid då många forskare tvivlade på att atomer fanns. Den förklarar den ideala gaslagen och varför en gas blir varmare när den trycks ihop. Den fungerar sämst när gasen är så tät eller kall att partiklarna drar i varandra eller nästan blir en vätska.' }
    ]
  },
  {
    id: 'brownsk-rorelse',
    term: 'Brownsk rörelse',
    former: ['brownsk rörelse', 'brownska rörelsen', 'brownska rörelser', 'browns rörelse'],
    kort: 'Den slumpmässiga, darrande rörelsen hos små partiklar i en vätska eller gas. Den beror på att partiklarna hela tiden knuffas av molekylerna runt omkring.',
    relaterade: ['speckle'],
    body: [
      { type: 'p', html: 'År 1827 tittade den skotske botanikern Robert Brown i mikroskop på små partiklar från pollenkorn i vatten. De låg inte stilla utan darrade och vandrade hit och dit utan något mönster. Först trodde han att det var liv i dem, men samma rörelse syntes hos dammkorn och krossat glas.' },
      { type: 'p', html: 'Förklaringen kom från Albert Einstein 1905. Vattnet består av molekyler som rör sig snabbare ju varmare det är. En liten partikel träffas hela tiden av molekyler från alla håll. Knuffarna tar nästan ut varandra, men inte riktigt: ibland kommer det lite fler från ena sidan, och partikeln rycker till. Summan av alla ryck blir en slumpvandring. Einstein räknade ut hur långt en partikel i genomsnitt hinner vandra, och när fransmannen Jean Perrin mätte det några år senare var det ett av de starkaste beläggen för att atomer och molekyler verkligen finns.' },
      { type: 'p', html: 'Brownsk rörelse finns överallt där små partiklar svävar i en vätska, till exempel fettdropparna i mjölk. Den är skälet till att en droppe bläck så småningom sprider sig i ett glas vatten även utan omrörning, och den sätter en gräns för hur stilla mycket små föremål kan hållas. Mätningar av rörelsen används för att bestämma hur stora partiklarna i en vätska är: små partiklar vandrar snabbare än stora.' }
    ]
  },
  {
    id: 'undulator',
    term: 'Undulator',
    former: ['undulator', 'undulatorn', 'undulatorer', 'undulatorerna'],
    kort: 'En lång rad magneter med omväxlande riktning som tvingar en stråle snabba elektroner att slingra sig fram. Varje sväng får elektronerna att sända ut strålning, oftast röntgenstrålning.',
    relaterade: ['frielektronlaser', 'partikelaccelerator', 'foton'],
    body: [
      { type: 'p', html: 'Tänk dig en slalombana för elektroner. En undulator är en rad magneter där nord- och sydändar växlar om varannan gång, ofta flera meter lång. En elektron som susar igenom känner av en magnetisk kraft som pekar åt ena hållet, sedan åt andra hållet, och så vidare. Den följer därför en flack sicksackbana i stället för en rak linje. Namnet kommer från latinets <em>unda</em>, våg.' },
      { type: 'p', html: 'En laddning som byter riktning har en acceleration, och en laddning med acceleration sänder ut elektromagnetisk strålning. Det är samma princip som får elektronerna i en radioantenn att skicka ut radiovågor. I en undulator rör sig elektronerna nästan med ljusets hastighet, och då trycks strålningen ihop till mycket korta våglängder och samlas i en smal kägla rakt framåt. Med elektroner på några miljarder elektronvolt hamnar våglängden i röntgenområdet, ungefär lika lång som en atom är bred.' },
      { type: 'p', html: 'Undulatorer sitter i synkrotronljuskällor, som MAX&nbsp;IV i Lund, och i frielektronlasrar. I en frielektronlaser är undulatorn så lång att elektronerna hinner påverkas av sin egen strålning och börjar röra sig i takt. Då förstärks strålningen kraftigt, och resultatet blir röntgenblixtar som är miljarder gånger ljusstarkare än från ett vanligt röntgenrör.' }
    ]
  },
  {
    id: 'forstarkt-spontan-emission',
    term: 'Förstärkt spontan emission',
    former: ['förstärkt spontan emission', 'förstärkta spontana emissionen', 'stimulerad emission', 'stimulerade emissionen'],
    kort: 'När ljus från en atom får andra atomer att sända ut likadant ljus i samma riktning, så att signalen växer lavinartat. Det är samma förstärkning som i en laser, men utan speglar.',
    relaterade: ['laser', 'exciterat-tillstand', 'foton'],
    body: [
      { type: 'p', html: 'En atom som fått extra energi, en exciterad atom, gör sig förr eller senare av med den genom att sända ut en foton. Oftast sker det spontant, vid en slumpmässig tidpunkt och i en slumpmässig riktning. En glödlampa eller ett lysrör lyser på det sättet: miljarder atomer som var för sig skickar ut ljus åt alla håll.' },
      { type: 'p', html: 'Men om en foton med precis rätt energi passerar en exciterad atom kan den få atomen att sända ut sin foton genast, med samma energi och i samma riktning. Det kallas stimulerad emission, och Albert Einstein förutsade fenomenet redan 1917. Nu finns det två likadana fotoner i stället för en. Om det finns många exciterade atomer längs vägen kan varje foton ge upphov till fler, och ljuset förstärks som en lavin. Det kräver att fler atomer är exciterade än i grundtillståndet, annars äts fotonerna upp av atomer som tar upp dem i stället.' },
      { type: 'p', html: 'I en laser studsar ljuset fram och tillbaka mellan två speglar för att hinna förstärkas många gånger. Förstärkt spontan emission är samma lavin men i en enda passage, utan speglar. Den startar med några slumpvis utsända fotoner och kräver därför en mycket stor andel exciterade atomer på en gång. För röntgenstrålning går det bara att nå med extremt intensiva pulser, och därför används fenomenet för att kontrollera hur starka sådana pulser verkligen är.' }
    ]
  },
  {
    id: 'antiferromagnetism',
    term: 'Antiferromagnetism',
    former: ['antiferromagnetism', 'antiferromagnetismen', 'antiferromagnet', 'antiferromagneten', 'antiferromagneter', 'antiferromagnetisk', 'antiferromagnetiskt', 'antiferromagnetiska'],
    kort: 'En sorts magnetisk ordning där grannatomernas små magneter pekar åt motsatta håll, så att de tar ut varandra. Materialet som helhet blir då inte magnetiskt, fast varje atom är det.',
    relaterade: ['spinn', 'supraledare', 'kuprat'],
    body: [
      { type: 'p', html: 'Elektroner har ett spinn, som gör varje elektron till en pytteliten magnet. I ett vanligt magnetiskt material som järn, en ferromagnet, pekar de flesta av dessa små magneter åt samma håll, och deras fält läggs ihop till ett fält som går att känna. I en antiferromagnet gör grannarna tvärtom: den ena pekar upp, nästa ned, nästa upp igen, som ett schackbräde av nordändar och sydändar. Fälten tar ut varandra, och utifrån märks nästan ingen magnetism alls.' },
      { type: 'p', html: 'Ordningen uppstår eftersom det för vissa material kostar mindre energi om grannarnas spinn pekar åt olika håll. Precis som för en ferromagnet håller ordningen bara när det är tillräckligt kallt. Blir det för varmt skakar värmerörelsen sönder mönstret. Ordningen kan också förstöras på andra sätt, till exempel genom att man byter ut några av atomerna i materialet.' },
      { type: 'p', html: 'Även när den ordnade magnetismen är borta kan små områden för ett ögonblick ordna sig i det gamla mönstret, för att sedan lösas upp igen och dyka upp någon annanstans. Sådana kortlivade, flimrande mönster kallas spinnfluktuationer. I kopparoxider som blir supraledande vid hög temperatur är de huvudmisstänkta för att vara det lim som får elektronerna att bilda par.' }
    ]
  },
  {
    id: 'magnetoresistans',
    term: 'Magnetoresistans',
    former: ['magnetoresistans', 'magnetoresistansen', 'magnetoresistanser', 'magnetoresistiv', 'magnetoresistiva'],
    kort: 'Att resistansen i ett material ändras när man lägger på ett magnetfält. Hur stor ändringen blir avslöjar mycket om hur elektronerna rör sig och vad de krockar med.',
    relaterade: ['halleffekten', 'spinntronik', 'spinn'],
    body: [
      { type: 'p', html: 'En elektron som rör sig genom ett magnetfält känner en kraft åt sidan, vinkelrätt mot både fältet och rörelsen. Banan böjs därför av till en båge. I en ledare betyder det att elektronerna inte längre åker rakt fram i strömmens riktning mellan krockarna, utan svänger av åt sidan. Då tar det längre tid för dem att ta sig fram, och resistansen ökar. Det är magnetoresistans.' },
      { type: 'p', html: 'Effekten är oftast liten, men den är ett känsligt mätverktyg. Hur mycket resistansen ökar beror på hur långt elektronerna hinner innan de krockar med något, alltså hur stor del av en båge de hinner gå. Det beror också på om krockarna är vanligare för elektroner som rör sig åt vissa håll. Genom att mäta magnetoresistansen vid olika temperaturer och fältstyrkor kan forskare därför ta reda på vad elektronerna egentligen studsar mot.' },
      { type: 'p', html: 'I vissa skiktade material, där tunna lager av magnetiska och omagnetiska metaller växlar, kan resistansen ändras mycket kraftigt med magnetfältet. Den effekten kallas jättemagnetoresistans, och den gjorde det möjligt att läsa av de små magnetiserade områdena på hårddiskar.' }
    ]
  },
  {
    id: 'kuprat',
    term: 'Kuprat',
    former: ['kuprat', 'kupraten', 'kuprater', 'kupraterna'],
    kort: 'En kopparoxid med lager av koppar- och syreatomer. Vissa kuprater blir supraledande vid förvånansvärt höga temperaturer, ända upp mot −140 °C.',
    relaterade: ['supraledare', 'antiferromagnetism', 'cooperpar', 'dopning'],
    body: [
      { type: 'p', html: 'En kuprat är ett keramiskt material som innehåller koppar och syre, ofta tillsammans med ämnen som lantan, barium eller yttrium. Atomerna sitter i platta lager av koppar och syre med andra atomer emellan, ungefär som skivorna i en smörgås. Det är i koppar-syre-lagren som det intressanta händer.' },
      { type: 'p', html: 'Utan tillsatser leder en kuprat knappt ström alls. Den är en isolator och dessutom antiferromagnetisk. Byter man ut några av atomerna så att materialet får några extra elektroner, eller förlorar några, börjar det leda ström, och under en viss temperatur blir det supraledande. Vissa kuprater blir supraledande redan när de kyls med flytande kväve, som kokar vid 77&nbsp;kelvin (−196&nbsp;°C). Det är långt varmare än de flesta andra supraledare tål.' },
      { type: 'p', html: 'Att kuprater kan bli supraledande upptäcktes 1986, och upptäckten belönades med Nobelpriset i fysik året därpå. Varför de blir supraledande vid så höga temperaturer är fortfarande inte helt utrett. Den vanliga förklaringen för supraledare, där vibrationer i kristallgittret parar ihop elektronerna, räcker inte. Många forskare tror att magnetiska fluktuationer bland elektronernas spinn spelar huvudrollen.' }
    ]
  },
  {
    id: 'dolda-variabler',
    term: 'Dolda variabler',
    former: ['dolda variabler', 'dolda variablerna', 'dold variabel', 'dolda variabeln', 'gömda variabler'],
    kort: 'Tänkta egenskaper som en partikel skulle bära med sig och som i förväg bestämmer vad en mätning ger. Finns de, är slumpen i kvantfysiken bara skenbar, precis som slumpen i en slantsingling.',
    relaterade: ['determinism', 'bells-olikhet', 'kvantmekanik'],
    body: [
      { type: 'p', html: 'Kasta en tärning, så säger du att varje sida har chansen en på sex. Men tärningen följer helt vanliga rörelselagar. Om du visste exakt hur den släpptes, hur den snurrade och hur bordet ser ut, kunde du räkna ut vilken sida som hamnar uppåt. Slumpen beror på allt du inte vet. De okända detaljerna kan kallas dolda variabler: de finns där, de bestämmer utfallet, men du ser dem inte.' },
      { type: 'p', html: 'Kvantmekaniken ger bara sannolikheter. En foton som når ett polarisationsfilter går igenom med en viss sannolikhet, och teorin säger ingenting om vad just den här fotonen kommer att göra. Frågan är om det är som med tärningen, så att varje foton bär på dolda egenskaper som redan avgjort saken, eller om slumpen är äkta och utfallet inte bestäms förrän mätningen görs. Albert Einstein, Erwin Schrödinger och David Bohm prövade alla tanken på dolda variabler, och Bohm byggde 1952 en hel teori som ger samma förutsägelser som vanlig kvantmekanik.' },
      { type: 'p', html: 'År 1964 visade John Bell att en viss sort, dolda variabler som bara påverkas av det som finns i närheten, leder till förutsägelser som skiljer sig från kvantmekanikens. Experiment med sammanflätade fotonpar har sedan gett kvantmekaniken rätt. Dolda variabler är alltså inte helt uteslutna, men de måste i så fall hänga ihop över stora avstånd på ett sätt som ingen klassisk tärning gör. Vilken bild som är den rätta är fortfarande en öppen fråga.' },
    ]
  },
  {
    id: 'determinism',
    term: 'Determinism',
    former: ['determinism', 'determinismen', 'deterministisk', 'deterministiska', 'deterministiskt', 'indeterminism', 'indeterminismen', 'indeterministisk', 'indeterministiska', 'indeterministiskt'],
    kort: 'Uppfattningen att allt som händer är helt bestämt av hur det var innan. Motsatsen, indeterminism, innebär att naturen har en äkta slump inbyggd.',
    relaterade: ['dolda-variabler', 'kvantmekanik'],
    body: [
      { type: 'p', html: 'Newtons rörelselagar ser deterministiska ut. Vet du var en planet befinner sig och hur snabbt den rör sig i dag kan du räkna ut var den är om hundra år. Den franske matematikern Pierre-Simon de Laplace drog slutsatsen till sin spets år 1814: en tänkt varelse som kände alla partiklars lägen och hastigheter skulle kunna förutsäga hela framtiden och räkna ut hela det förflutna.' },
      { type: 'p', html: 'Med kvantmekaniken på 1920-talet kom en ny sorts osäkerhet. Teorin ger bara sannolikheter för vad en mätning visar, och många fysiker drog slutsatsen att naturen själv är indeterministisk, alltså att utfallet inte är bestämt förrän det inträffar. Andra menade att sannolikheterna bara visar att teorin är ofullständig. Redan före kvantmekaniken hävdade några fysiker, bland dem Erwin Schrödinger, att även den klassiska fysikens lagar i grunden är statistiska.' },
      { type: 'p', html: 'Frågan är inte bara filosofisk. Ett slumptal ur en kvantprocess, till exempel om en foton går igenom en halvgenomskinlig spegel eller studsar, används i dag när man behöver slump som ingen kan förutsäga, som i kryptering. Om naturen ytterst är deterministisk eller inte har ändå ingen kunnat avgöra med ett experiment.' },
    ]
  },
  {
    id: 'malus-lag',
    term: 'Malus lag',
    former: ['malus lag'],
    kort: 'Ett samband för hur mycket polariserat ljus som går igenom ett polarisationsfilter: andelen är cosinus i kvadrat av vinkeln mellan ljusets polarisationsriktning och filtrets riktning.',
    relaterade: ['polarisation', 'foton'],
    body: [
      { type: 'p', html: 'Håll två polaroidglasögon framför varandra och vrid det ena. När filtren är parallella ser du igenom dem nästan som genom ett. När du vrider blir det mörkare, och när filtren står vinkelräta mot varandra släpps nästan inget ljus igenom alls. Den franske fysikern Étienne-Louis Malus beskrev hur ljuset avtar år 1809.' },
      { type: 'p', html: 'Sambandet säger att intensiteten efter filtret är <em>I</em>&nbsp;=&nbsp;<em>I</em><sub>0</sub>&nbsp;·&nbsp;cos<sup>2</sup>&nbsp;<em>α</em>, där <em>I</em><sub>0</sub> är intensiteten före filtret och <em>α</em> är vinkeln mellan ljusets polarisationsriktning och filtrets genomsläppsriktning. Vid 0° går allt igenom, vid 45° hälften och vid 90° ingenting. Skälet är att filtret bara släpper igenom den del av ljusvågens svängning som ligger längs filtrets riktning.' },
      { type: 'p', html: 'Med kvantfysikens ögon består ljuset av fotoner, och en foton kan inte delas. Då betyder sambandet att varje foton släpps igenom med sannolikheten cos<sup>2</sup>&nbsp;<em>α</em>. Vid 60° går alltså var fjärde foton igenom, men ingen kan säga i förväg vilka. Den slumpen har gjort Malus lag till ett klassiskt exempel i diskussionen om huruvida naturen är slumpmässig på riktigt.' },
    ]
  },
  {
    id: 'termisk-jamvikt',
    term: 'Termisk jämvikt',
    former: ['termisk jämvikt', 'termiska jämvikten'],
    kort: 'Det läge två föremål hamnar i när de har fått samma temperatur och inte längre utbyter någon värme netto. Då händer ingenting mer, sett utifrån.',
    relaterade: ['absoluta-nollpunkten', 'entropi', 'planckska-tidsskalan'],
    body: [
      { type: 'p', html: 'Ställ en kopp varmt te på bordet och vänta. Teet svalnar, först snabbt och sedan allt långsammare, tills det har samma temperatur som rummet. Då slutar det svalna. Teet och rummet är i termisk jämvikt: värme går fortfarande fram och tillbaka mellan dem i smått, men lika mycket åt båda hållen, så att ingenting förändras netto.' },
      { type: 'p', html: 'Bakom ligger att värme alltid går från varmt till kallt av sig själv. Så länge det finns en temperaturskillnad flyttas energi, och när skillnaden är borta finns det ingenting som driver processen längre. I jämvikt är energin i ett ämne också fördelad på ett bestämt sätt mellan atomernas möjliga energinivåer: de låga nivåerna är vanligast, och hur många som ligger på de högre nivåerna bestäms av temperaturen. Varmare betyder fler partiklar högt upp.' },
      { type: 'p', html: 'Hur lång tid det tar att nå jämvikt beror nästan alltid på detaljerna: hur stor ytan är, hur bra materialet leder värme och om luften rör sig. Därför går det oftast att snabba upp förloppet med en fläkt eller ett isbad. Men inom kvantmekaniken finns en nedre gräns för tiden som ingen teknik kan komma runt, och den beror bara på temperaturen.' }
    ]
  },
  {
    id: 'planckska-tidsskalan',
    term: 'Planckska tidsskalan',
    former: ['planckska tidsskalan', 'planckisk tidsskala', 'planckska tidsskalor'],
    kort: 'Den tid man får när Plancks konstant delas med Boltzmanns konstant gånger temperaturen. Den har länge misstänkts sätta gränsen för hur fort ett system kan nå termisk jämvikt, och halva den tiden är nu bevisad som undre gräns.',
    relaterade: ['termisk-jamvikt', 'kvantmekanik', 'heisenberggransen'],
    body: [
      { type: 'p', html: 'I fysiken finns ett par naturkonstanter som dyker upp överallt. Plancks konstant, <em>h</em>, kopplar ihop energin i ett ljuspaket med ljusets frekvens, <em>E</em>&nbsp;=&nbsp;<em>hf</em>. Boltzmanns konstant, <em>k</em><sub>B</sub>, kopplar ihop temperatur med energi: den talar om hur mycket rörelseenergi atomerna i ett ämne ungefär har vid en viss temperatur. Delar man den reducerade Plancks konstant, <em>h</em>/2π, med Boltzmanns konstant gånger temperaturen blir enheten sekunder. Den tiden kallas den planckska tidsskalan.' },
      { type: 'p', html: 'Tiden är mycket kort. Vid rumstemperatur är den omkring 26&nbsp;femtosekunder, alltså 26 miljondelar av en miljarddels sekund. Den blir längre ju kallare det är, eftersom värmerörelsens energi då blir mindre: vid 1&nbsp;kelvin är den knappt 8&nbsp;pikosekunder. Fysiker har sett den dyka upp i mätningar på metaller och supraledande material, i simuleringar av kaotiska kvantsystem och i teoretiska räkningar, och misstänkt att den är en hastighetsgräns för hur fort ett system kan nå jämvikt. Det som nu har bevisats är en gräns på halva den tiden, <em>ħ</em>/(2<em>k</em><sub>B</sub><em>T</em>), alltså omkring 13&nbsp;femtosekunder vid rumstemperatur.' },
      { type: 'p', html: 'Namnet kan förväxlas med plancktiden, men de har inget med varandra att göra. Plancktiden, omkring 5&nbsp;·&nbsp;10<sup>−44</sup>&nbsp;sekunder, byggs av Plancks konstant, ljusets hastighet och gravitationskonstanten och anger var gravitationen tros kräva en kvantteori. Den planckska tidsskalan handlar i stället om värme och temperatur.' }
    ]
  },
  {
    id: 'heisenberggransen',
    term: 'Heisenberggränsen',
    former: ['heisenberggränsen', 'heisenberggräns'],
    kort: 'Den yttersta gräns som kvantmekaniken sätter för hur noggrant något kan mätas med en given mängd resurser, till exempel en viss tid eller ett visst antal partiklar.',
    relaterade: ['standardkvantgransen', 'obestamdhetsrelationen', 'kvantmekanik'],
    body: [
      { type: 'p', html: 'Alla mätningar har brus. Med vanliga instrument kan man pressa ned bruset genom att mäta längre eller med fler partiklar, men kvantmekaniken sätter en gräns för hur långt det går. Den gränsen kallas heisenberggränsen, efter Werner Heisenberg, som formulerade obestämdhetsrelationen.' },
      { type: 'p', html: 'Ett enkelt exempel är att mäta en energi. En energi i ett kvantsystem visar sig som hur fort systemets tillstånd vrider sig i tiden. Två system med nästan samma energi börjar i samma tillstånd och glider sakta isär, ungefär som två klockor som går nästan lika fort. Ju mindre energiskillnaden är, desto längre tid tar det innan skillnaden märks. Heisenberggränsen säger hur fort det kan gå i bästa fall: hur mycket två tillstånd hinner skilja sig åt växer högst i takt med energiskillnaden gånger tiden, delad med Plancks konstant.' },
      { type: 'p', html: 'När många partiklar används i en mätning förbättras noggrannheten i bästa fall i takt med antalet partiklar, inte bara i takt med roten ur antalet, som är vad man klarar med oberoende partiklar. Mäter partiklarna samtidigt kräver det att de är sammanflätade. Gränsen används också som ett verktyg för att bevisa andra saker, till exempel hur fort ett system kan nå termisk jämvikt.' }
    ]
  },
  {
    id: 'sveptunnelmikroskop',
    term: 'Sveptunnelmikroskop',
    former: ['sveptunnelmikroskop', 'sveptunnelmikroskopet', 'sveptunnelmikroskopen', 'sveptunnelmikroskopi', 'sveptunnelmikroskopin', 'tunnelmikroskop', 'tunnelmikroskopet'],
    kort: 'Ett mikroskop utan lins, där en vass metallnål förs över en yta på mindre än en nanometers avstånd. Strömmen av elektroner som tunnlar mellan nålen och ytan avslöjar var atomerna sitter.',
    relaterade: ['tunneleffekt', 'spinn', 'magnetisk-resonans'],
    body: [
      { type: 'p', html: 'Föreställ dig att du ska rita av ett landskap i becksvart mörker med bara en käpp. Du för käppen över marken och känner efter var den är hög och var den är låg. Ett sveptunnelmikroskop gör ungefär så med en yta, fast käppen är en metallnål så vass att den kan sluta i en enda atom, och den rör aldrig riktigt vid ytan.' },
      { type: 'p', html: 'Nålen hålls i stället en bråkdel av en nanometer ovanför ytan, och en liten spänning läggs mellan dem. Enligt den klassiska fysiken kan inga elektroner ta sig över glappet, men kvantmekaniken tillåter att de tunnlar igenom. Strömmen blir då mycket känslig för avståndet: flyttas nålen en tiondels nanometer närmare ytan blir strömmen ungefär tio gånger större. Genom att svepa nålen fram och tillbaka och hela tiden mäta strömmen bygger datorn upp en karta där varje atom syns som en liten kulle. Mikroskopet uppfanns av Gerd Binnig och Heinrich Rohrer vid IBM i Zürich, som fick Nobelpriset i fysik 1986.' },
      { type: 'p', html: 'Nålen kan också användas som verktyg. Genom att sänka den lite och dra går det att skjuta enskilda atomer på plats, och med en magnetisk nål och radiosignaler går det att mäta och vända spinnet i en enda atom. Instrumenten är därför ofta byggda för att fungera i vakuum och vid temperaturer strax över absoluta nollpunkten, där atomerna ligger stilla och värmerörelsen inte stör.' }
    ]
  },
  {
    id: 'magnetisk-resonans',
    term: 'Magnetisk resonans',
    former: ['magnetisk resonans', 'magnetiska resonansen'],
    kort: 'Ett sätt att vända spinnet hos atomkärnor eller elektroner med en radiovåg. Det fungerar bara när vågens frekvens passar exakt till det energisteg spinnet ska ta i ett magnetfält.',
    relaterade: ['spinn', 'hyperfinstruktur', 'sveptunnelmikroskop'],
    body: [
      { type: 'p', html: 'Tänk på en gunga. Den kommer högt bara om du knuffar i rätt takt, och knuffar du i fel takt händer nästan ingenting. Magnetisk resonans bygger på samma idé. Elektroner och många atomkärnor har spinn, som gör dem till små magneter. I ett yttre magnetfält kan en sådan magnet bara peka på vissa bestämda sätt, och varje läge har sin egen energi.' },
      { type: 'p', html: 'För att flytta spinnet från ett läge till ett annat måste det få precis rätt mängd energi. En radiovåg med frekvensen <em>f</em> levererar energin i portioner som är <em>h</em>&nbsp;·&nbsp;<em>f</em> stora, där <em>h</em> är Plancks konstant. Bara när portionen är lika stor som energisteget vänds spinnet, och det är den frekvensen som kallas resonansfrekvensen. Den beror på hur starkt magnetfältet är och på vilken partikel det gäller. Elektroner har mycket starkare magnetism än kärnor och vänds därför av betydligt högre frekvenser: elektronspinnresonans ligger oftast på gigahertz, kärnmagnetisk resonans på megahertz.' },
      { type: 'p', html: 'Kärnmagnetisk resonans kallas ofta NMR, efter engelskans <em>nuclear magnetic resonance</em>. Kemister använder den för att ta reda på hur molekyler är byggda, och på sjukhuset är den grunden för magnetkameran, som lyssnar på vätekärnorna i kroppens vatten och fett. Normalt behövs väldigt många kärnor för att signalen ska gå att mäta. Med ett sveptunnelmikroskop har forskare på senare år lyckats göra magnetisk resonans på enskilda atomer.' }
    ]
  },
  {
    id: 'dvarggalax',
    term: 'Dvärggalax',
    former: ['dvärggalax', 'dvärggalaxen', 'dvärggalaxer', 'dvärggalaxerna', 'ultraljussvag dvärggalax', 'ultraljussvaga dvärggalaxer', 'ultraljussvaga dvärggalaxerna'],
    kort: 'En liten galax med allt från några hundra till tiotals miljarder stjärnor. Många av dem kretsar kring en större galax, som månar kring en planet, och de minsta består nästan bara av mörk materia.',
    relaterade: ['vintergatan', 'mork-materia', 'klotformig-stjarnhop', 'magnitud'],
    body: [
      { type: 'p', html: 'Vintergatan har hundratals miljarder stjärnor, men de flesta galaxer i universum är betydligt mindre. En dvärggalax kan ha tiotals miljarder stjärnor, som Stora magellanska molnet, eller bara några hundra. Många av dem kretsar kring en större galax, ungefär som månar kring en planet, och kallas då satellitgalaxer. Runt Vintergatan är flera tiotal kända, och de flesta är så ljussvaga att de bara syns som en svag ansamling av stjärnor i mycket djupa teleskopbilder.' },
      { type: 'p', html: 'De allra minsta kallas ultraljussvaga dvärggalaxer. Alla deras stjärnor tillsammans lyser mindre än hundratusen solar, ibland bara som några hundra. Ändå är de inte bara stora stjärnhopar. När astronomer mäter hur snabbt stjärnorna rör sig visar det sig att de far runt mycket fortare än stjärnornas egen massa skulle kunna hålla ihop. Något osynligt håller dem på plats, och det något är mörk materia. Ingen annan sorts galax innehåller så mycket mörk materia i förhållande till sina stjärnor.' },
      { type: 'p', html: 'Det gör dem till ett viktigt test av teorierna om mörk materia. Hur många små galaxer som bildas runt en stor galax, och hur täta de blir, beror på vad den mörka materian är för något. Därför försöker astronomer räkna alla Vintergatans följeslagare, och nya teleskop som tar djupare bilder av hela himlen väntas hitta hundratals som ännu inte är kända.' }
    ]
  },
  {
    id: 'klotformig-stjarnhop',
    term: 'Klotformig stjärnhop',
    former: ['klotformig stjärnhop', 'klotformiga stjärnhopen', 'klotformiga stjärnhopar', 'klotformiga stjärnhoparna', 'klotformig hop', 'klotformiga hopar'],
    kort: 'Ett tätt, runt klot av tiotusentals till miljontals stjärnor som föddes samtidigt. Vintergatan har omkring 150 sådana, och de hör till de äldsta sakerna i galaxen.',
    relaterade: ['dvarggalax', 'vintergatan', 'magnitud'],
    body: [
      { type: 'p', html: 'Riktar man en kikare mot vissa ställen på himlen syns en suddig, rund fläck. I ett större teleskop löses den upp i ett myller av stjärnor som tätnar mot mitten, så tätt att stjärnorna i centrum smälter ihop till ett ljust sken. Det är en klotformig stjärnhop: tiotusentals till miljontals stjärnor som hålls ihop av sin egen gravitation i ett klot som ofta bara är några tiotal ljusår stort.' },
      { type: 'p', html: 'Stjärnorna i en hop föddes nästan samtidigt ur samma gasmoln, och därför har de samma ålder och ungefär samma sammansättning. Det gör hoparna till utmärkta klockor. Många av Vintergatans omkring 150&nbsp;klotformiga hopar är över tio miljarder år gamla, och de innehåller ofta mycket lite av de tyngre grundämnen som bildas inne i stjärnor och sprids när de dör.' },
      { type: 'p', html: 'En klotformig hop och en liten dvärggalax kan se nästan likadana ut i en bild. Skillnaden syns i stjärnornas rörelser och sammansättning. En hop har ingen mörk materia som håller ihop den, och dess stjärnor har nästan exakt samma halt av järn. Somliga hopar föddes inte i Vintergatan alls, utan i små dvärggalaxer som Vintergatan sedan har slukat. Hoparna blev kvar och kretsar nu kring vår galax.' }
    ]
  },
  {
    id: 'schwingereffekten',
    term: 'Schwingereffekten',
    former: ['schwingereffekten', 'schwingereffekt', 'schwingermekanismen', 'schwingergränsen', 'schwingergräns', 'schwingerfältet'],
    kort: 'Att ett mycket starkt elektriskt fält kan skapa par av partiklar och antipartiklar, till exempel en elektron och en positron, ur tomma rymden. Fältet som krävs är så starkt att effekten aldrig har setts direkt.',
    relaterade: ['kvantelektrodynamik', 'vakuumfluktuation', 'positron', 'tunneleffekt', 'falskt-vakuum'],
    body: [
      { type: 'p', html: 'Tänk dig två metallplattor med en stor spänning emellan och helt tomt mellan dem: ingen luft, inga elektroner, ingenting. Enligt kvantelektrodynamiken kan det ändå dyka upp partiklar där, om fältet är tillräckligt starkt. Fältet ger då energi till ett par av en partikel och dess antipartikel, oftast en elektron och en positron, och paret blir verkligt. Förutsägelsen gjordes av Fritz Sauter 1931 och räknades ut noggrant av Julian Schwinger 1951, och därför heter fenomenet Schwingereffekten.' },
      { type: 'p', html: 'Problemet är energin. Ett elektron–positronpar kostar drygt en miljon elektronvolt, och fältet kan bara ge den energin genom att dra isär de två laddningarna en bit. I ett fält på en miljon volt per meter måste de hamna omkring en meter från varandra, och det går bara genom tunneleffekten, som för så långa sträckor är så osannolik att den i praktiken aldrig sker. Först vid omkring 10<sup>18</sup>&nbsp;volt per meter, den så kallade Schwingergränsen, blir sträckan så kort att par bildas i märkbar mängd. Ett sådant fält går inte att bygga i dag, inte ens med de starkaste lasrarna.' },
      { type: 'p', html: 'Därför letar forskare efter andra vägar. I material som grafen har en liknande effekt setts, där elektroner och hål bildas i stället för elektroner och positroner, eftersom det kräver mycket mindre energi. Man bygger också modeller av förloppet med kalla atomer, där atomernas läge får spela partiklarnas och fältets roll. Sådana försök ger inte riktiga positroner, men de låter forskarna följa förloppet steg för steg.' }
    ]
  },
  {
    id: 'falskt-vakuum',
    term: 'Falskt vakuum',
    former: ['falskt vakuum', 'falska vakuumet', 'falska vakuum', 'falskt vakuumtillstånd', 'falskt vakuumsönderfall'],
    kort: 'Ett tillstånd som ser ut som det lugnaste möjliga, men som inte har den lägsta energin. Det kan hålla sig stabilt länge men till slut falla ner till det verkliga lägsta tillståndet.',
    relaterade: ['schwingereffekten', 'tunneleffekt', 'higgsbosonen'],
    body: [
      { type: 'p', html: 'Föreställ dig en kula som ligger i en liten grop högt upp på en bergssluttning. Den ligger still och verkar ha hittat ro, men längre ned finns en djupare dal. Om kulan på något sätt tog sig över kanten på gropen skulle den rulla ned och hamna lägre. Gropen är ett falskt vakuum: ett tillstånd som är stabilt för stunden men som inte har den lägsta energin. Dalen nedanför kallas det sanna vakuumet.' },
      { type: 'p', html: 'I kvantfysiken behöver kulan inte klättra över kanten. Den kan tunnla igenom den, alltså plötsligt befinna sig på andra sidan utan att någonsin ha haft energi nog att ta sig över. Det kan ta så lång tid att det i praktiken aldrig händer, men när det väl sker börjar sönderfallet ofta på ett enda ställe, som en liten bubbla av det sanna vakuumet som sedan växer.' },
      { type: 'p', html: 'Begreppet dyker upp på flera ställen i fysiken. Ett elektriskt fält så starkt att det skapar partikelpar ur tomma rymden kan beskrivas som ett falskt vakuum som sönderfaller. Fysiker diskuterar också om Higgsfältet, som ger partiklarna deras massa, ligger i ett falskt vakuum, och liknande idéer används för att beskriva universums allra första ögonblick.' }
    ]
  },
  {
    id: 'kvantgasmikroskop',
    term: 'Kvantgasmikroskop',
    former: ['kvantgasmikroskop', 'kvantgasmikroskopet', 'kvantgasmikroskopen', 'kvantgasmikroskopi', 'kvantgasmikroskopin'],
    kort: 'Ett mikroskop som tar bilder av ultrakalla atomer fångade i ljus och kan se var varje enskild atom befinner sig.',
    relaterade: ['bose-einstein-kondensat', 'laserkylning'],
    body: [
      { type: 'p', html: 'Atomer är alldeles för små för att ses i ett vanligt ljusmikroskop, och i en vanlig gas rör de sig dessutom hundratals meter per sekund. Kyler man dem till en liten bråkdel av en grad över absoluta nollpunkten står de däremot nästan stilla. Då kan man fånga dem i ett mönster av laserljus, ett slags äggkartong av ljus där varje fack rymmer en eller några atomer, med ungefär en halv mikrometer mellan facken.' },
      { type: 'p', html: 'Ett kvantgasmikroskop är en kraftfull lins placerad mycket nära atomerna. När man belyser dem skickar varje atom ut ljus, som linsen samlar in till en kamera. Bilden visar då ljusprickar där atomerna sitter, och med rätt teknik går det att se hur många atomer som satt i varje enskilt fack.' },
      { type: 'p', html: 'Det gör mikroskopet till ett viktigt verktyg för att bygga modeller av fysik som är svår att studera direkt. Forskarna låter atomerna hoppa mellan facken enligt bestämda regler, väntar en stund och tar en bild. Genom att upprepa försöket många gånger med olika väntetider kan de följa hur hela systemet utvecklas, atom för atom. Bilden förstör dock tillståndet, så varje bild kräver ett nytt försök från början.' }
    ]
  },
  {
    id: 'interferometri',
    term: 'Interferometri',
    former: ['interferometri', 'interferometrin', 'interferometrisk', 'interferometriska', 'interferometriskt'],
    kort: 'Att låta ljusvågor eller radiovågor samverka för att mäta något mycket noggrant. I astronomin kombineras ljuset från flera teleskop så att de tillsammans ser lika skarpt som ett enda teleskop stort som avståndet mellan dem.',
    relaterade: ['interferometer', 'interferens', 'vaglangd', 'koherens'],
    body: [
      { type: 'p', html: 'När två vågor möts adderas de. Ligger vågtopparna i fas förstärker de varandra, ligger en topp mot en dal släcker de ut varandra. Det kallas interferens, och mönstret som uppstår är mycket känsligt för hur långt vågorna har färdats. Interferometri är alla de mätmetoder som utnyttjar det, från laboratoriets interferometrar som mäter längder på bråkdelar av en våglängd till detektorerna som fångar gravitationsvågor.' },
      { type: 'p', html: 'I astronomin används idén för att få skarpare bilder. Hur små detaljer ett teleskop kan se beror på hur stort det är jämfört med våglängden: ju större spegel, desto skarpare bild. Ett teleskop går inte att bygga hur stort som helst, men ljuset från flera teleskop som står långt isär kan föras samman och fås att interferera. Då ser de tillsammans ungefär lika små detaljer som ett enda teleskop vars storlek är avståndet mellan dem.' },
      { type: 'p', html: 'Det kräver att ljusets väg genom varje teleskop hålls lika lång med en noggrannhet på en bråkdel av en våglängd, för synligt och infrarött ljus långt under en tusendels millimeter. Very Large Telescope i Chile kombinerar på det sättet ljuset från fyra teleskop med åtta meter stora speglar. Med radiovågor går det att gå mycket längre: Event Horizon Telescope kopplar ihop radioteleskop över hela jorden och tog 2019 den första bilden av skuggan av ett svart hål.' }
    ]
  },
  {
    id: 'excentricitet',
    term: 'Excentricitet',
    former: ['excentricitet', 'excentriciteten', 'excentriciteter', 'excentriciteterna'],
    kort: 'Ett tal mellan 0 och 1 som anger hur utdragen en ellipsbana är. 0 betyder en perfekt cirkel, och ju närmare 1 talet kommer, desto längre och smalare blir ellipsen.',
    relaterade: ['astronomisk-enhet', 'svart-hal', 'komet'],
    body: [
      { type: 'p', html: 'Planeter, månar, kometer och stjärnor som kretsar kring något tungt följer nästan aldrig en perfekt cirkel. Banan är en ellips, en tillplattad cirkel där det tunga föremålet inte sitter i mitten utan i en av ellipsens två brännpunkter. Excentriciteten är ett mått på hur tillplattad ellipsen är. Den skrivs ofta med bokstaven <em>e</em> och ligger mellan 0 och 1.' },
      { type: 'p', html: 'Är excentriciteten 0 är banan en cirkel, och avståndet till centrum är detsamma hela varvet. Jordens bana har excentriciteten 0,017, så jorden är bara drygt tre procent närmare solen i början av januari än i början av juli. Halleys komet har 0,97: den dyker ner innanför Venus bana och svänger sedan ut bortom Neptunus. Ju närmare 1 talet kommer, desto större blir skillnaden mellan det närmaste och det största avståndet.' },
      { type: 'p', html: 'I en utdragen bana varierar också farten kraftigt. Enligt Keplers andra lag sveper linjen mellan föremålet och centrum över lika stora ytor på lika långa tider, så föremålet rusar fram när det är nära och kryper fram långt ute. Med excentriciteten 0,98 är det största avståndet ungefär hundra gånger så stort som det minsta, och farten närmast centrum är lika många gånger större än farten längst ut.' }
    ]
  },
  {
    id: 'hillsmekanismen',
    term: 'Hillsmekanismen',
    former: ['hillsmekanismen', 'hillsmekanism'],
    kort: 'Det som händer när en dubbelstjärna kommer för nära ett supermassivt svart hål: paret slits isär, den ena stjärnan fångas in i en bana runt hålet och den andra slungas i väg med extremt hög fart.',
    relaterade: ['svart-hal', 'vintergatan', 'excentricitet', 'tidvattenkraft'],
    body: [
      { type: 'p', html: 'Många stjärnor är inte ensamma utan har en partner, och de två kretsar runt varandra. Kommer ett sådant par för nära ett supermassivt svart hål drar hålet olika hårt i de två stjärnorna, eftersom den ena är närmare än den andra. Skillnaden kan bli större än kraften som håller ihop paret, och då slits det isär. Den amerikanske astronomen Jack Hills beskrev förloppet 1988, och det har fått hans namn.' },
      { type: 'p', html: 'När paret slits isär fördelas rörelseenergin ojämnt. Den ena stjärnan förlorar energi och fastnar i en bana runt hålet, ofta en mycket utdragen ellips. Den andra får motsvarande energi och slungas ut, ibland med över tusen kilometer per sekund. Det räcker för att lämna galaxen helt, och sådana stjärnor kallas hyperhastighetsstjärnor. Astronomer har hittat flera i Vintergatans utkanter som är på väg bort från centrum.' },
      { type: 'p', html: 'Stjärnor kan knappast bildas mycket nära ett supermassivt svart hål, eftersom gasmolnen slits sönder innan de hinner dra ihop sig. Hillsmekanismen är därför ett av de bästa sätten att förklara varför det ändå finns stjärnor i snäva banor runt hålet i Vintergatans centrum, och varför deras banor ofta är så utdragna.' }
    ]
  },
  {
    id: 'tidvattenkraft',
    term: 'Tidvattenkraft',
    former: ['tidvattenkraft', 'tidvattenkraften', 'tidvattenkrafter', 'tidvattenkrafterna'],
    kort: 'Den sträckande kraft som uppstår när gravitationen drar olika hårt i olika delar av ett föremål. Den ger tidvatten i haven och kan slita sönder stjärnor nära ett svart hål.',
    relaterade: ['svart-hal', 'hillsmekanismen', 'neutronstjarna'],
    body: [
      { type: 'p', html: 'Gravitationen blir svagare ju längre bort man kommer. Månen drar därför lite hårdare i den sida av jorden som vetter mot den än i jordens mitt, och lite svagare i den sida som vetter bort. Skillnaden sträcker ut jorden en aning längs linjen mot månen. Den fasta berggrunden ger knappt efter, men haven gör det, och två vattenbulor uppstår, en på var sida. När jorden roterar under dem får vi högvatten och lågvatten ungefär två gånger per dygn.' },
      { type: 'p', html: 'Tidvattenkraften växer mycket snabbt när avståndet minskar, ungefär som en genom avståndet i kubik. Den blir också större ju större föremålet som sträcks är. Nära ett svart hål, där gravitationen ändras kraftigt på korta avstånd, kan den därför bli starkare än den gravitation som håller ihop en stjärna. Stjärnan slits då sönder, och gasen från den bildar ett lysande moln runt hålet.' },
      { type: 'p', html: 'Hur nära en stjärna kan komma utan att slitas isär beror på hur tät den är. En stor, gles jättestjärna klarar sig sämre än en liten, tät stjärna som solen. Samma kraft kan också slita isär ett par av stjärnor som kretsar runt varandra, medan var och en av stjärnorna överlever.' }
    ]
  },
  {
    id: 'meson',
    term: 'Meson',
    former: ['meson', 'mesonen', 'mesoner', 'mesonerna', 'b-meson', 'b-mesonen', 'b-mesoner', 'b-mesonerna'],
    kort: 'En partikel som består av en kvark och en antikvark. Mesoner bildas i partikelkrockar och i kosmisk strålning och faller sönder efter en mycket kort stund.',
    relaterade: ['kvark', 'pion', 'stark-vaxelverkan', 'antimateria'],
    body: [
      { type: 'p', html: 'Protoner och neutroner är byggda av tre kvarkar. En meson är enklare: den består av bara två, en kvark och en antikvark, som hålls ihop av den starka kraften. Det finns många sorter, eftersom kvarkarna finns i sex varianter och kan paras ihop på många sätt. Den lättaste är pionen, som består av upp- och nedkvarkar. En B-meson innehåller en bottenkvark, eller en bottenantikvark, tillsammans med en lättare kvark, och väger drygt fem gånger så mycket som en proton.' },
      { type: 'p', html: 'Ingen meson är stabil. Kvarken och antikvarken kan förinta varandra, eller så byter en av kvarkarna sort genom den svaga växelverkan, och då blir mesonen andra, lättare partiklar. De flesta mesoner lever bara några hundramiljondels sekund eller mycket kortare. En B-meson lever i genomsnitt omkring en och en halv biljondels sekund.' },
      { type: 'p', html: 'Mesoner bildas hela tiden när kosmisk strålning träffar atmosfären, och i stora mängder i partikelacceleratorer. Fysiker studerar hur de sönderfaller för att pröva standardmodellen. Ett sällsynt sönderfall kan påverkas av tunga partiklar som ingen ännu har sett, och om det sker oftare eller mer sällan än teorin säger kan det vara ett tecken på ny fysik.' }
    ]
  },
  {
    id: 'blind-analys',
    term: 'Blind analys',
    former: ['blind analys', 'blinda analysen', 'blinda analyser', 'blinda analyserna'],
    kort: 'Ett sätt att analysera mätdata där forskarna bestämmer alla regler innan de får se resultatet, så att deras förhoppningar inte kan styra slutsatsen.',
    relaterade: ['statistisk-signifikans', 'wimp'],
    body: [
      { type: 'p', html: 'Tänk dig att du väger dig varje morgon och hoppas att vikten har gått ned. Visar vågen ett ovanligt högt värde letar du kanske efter ett fel: stod den snett, hade du skor på dig? Visar den ett lågt värde godtar du det direkt. Utan att vilja det har du då gjort resultatet bättre än det är. Forskare riskerar samma sak när de bestämmer vilka mätningar som ska räknas och vilka som ska sorteras bort.' },
      { type: 'p', html: 'I en blind analys döljs därför den del av mätdata där det intressanta resultatet kan finnas. Forskarna bestämmer först alla urval, alla korrigeringar och hur statistiken ska räknas, och prövar metoden på data där inget nytt väntas. Först när allt är fastlagt tittar de på resultatet, och efter det får reglerna inte ändras. Ett annat knep är att blanda in påhittade händelser i data, så att ingen vet vilka händelser som är äkta förrän analysen är klar. Det kallas på engelska <em>salting</em>, ungefär att salta data.' },
      { type: 'p', html: 'Metoden används mycket i partikelfysiken och i jakten på mörk materia, där man letar efter några få händelser bland tusentals vanliga. Om en analys inte har kunnat göras blind skriver forskarna det öppet, eftersom läsaren då ska väga in risken att valen i analysen har påverkat resultatet.' }
    ]
  },
  {
    id: 'statistisk-signifikans',
    term: 'Statistisk signifikans',
    former: ['statistisk signifikans', 'statistiska signifikansen', 'signifikans', 'signifikansen', 'tre sigma', 'fem sigma', 'sigma'],
    kort: 'Ett mått på hur sällan slumpen ensam skulle ge ett lika avvikande mätresultat, om det man letar efter inte fanns. Inom partikelfysiken anges den i standardavvikelser, och fem standardavvikelser krävs för att kalla något en upptäckt.',
    relaterade: ['standardmodellen', 'higgsbosonen'],
    body: [
      { type: 'p', html: 'Kastar du en tärning sex gånger och får tre sexor kan det vara en fuskad tärning, men det kan också vara ren tur. Fysiker har samma problem. När de letar efter en ny partikel eller ett sällsynt sönderfall ser de ofta en liten topp i mätdata, och frågan är om toppen är verklig eller om bakgrunden råkade fluktuera uppåt just där.' },
      { type: 'p', html: 'Signifikansen svarar på den frågan. Man räknar ut hur ofta slumpen ensam skulle ge en topp minst lika stor som den man ser, om det man letar efter inte fanns. Svaret anges i standardavvikelser, ofta skrivet med den grekiska bokstaven sigma. Tre sigma betyder att slumpen skulle ge en sådan topp ungefär en gång på 740. Fem sigma betyder ungefär en gång på 3,5&nbsp;miljoner.' },
      { type: 'p', html: 'Inom partikelfysiken räcker tre sigma för att tala om belägg, och fem sigma krävs för att tala om en upptäckt. Gränsen är hög av goda skäl: många experiment letar på många ställen samtidigt, och då dyker slumptoppar upp ganska ofta. Flera resultat på tre sigma har försvunnit när mer data samlats in. Higgsbosonen tillkännagavs 2012 först när två experiment oberoende av varandra hade nått fem sigma.' }
    ]
  },
  {
    id: 'leptokvark',
    term: 'Leptokvark',
    former: ['leptokvark', 'leptokvarken', 'leptokvarkar', 'leptokvarkarna'],
    kort: 'En tänkt partikel som skulle kunna förvandla en kvark till en lepton, till exempel en elektron eller en myon, och tvärtom. Ingen har ännu hittat någon.',
    relaterade: ['kvark', 'lepton', 'standardmodellen'],
    body: [
      { type: 'p', html: 'Materiens byggstenar delas in i två familjer. Kvarkarna bygger upp protoner och neutroner, och leptonerna är bland annat elektronen, myonen och neutrinerna. I standardmodellen, den teori som beskriver alla kända partiklar, finns ingen partikel som kan förvandla en kvark direkt till en lepton. De två familjerna lever sina egna liv.' },
      { type: 'p', html: 'En leptokvark skulle vara en sådan bro. Den förekommer i flera teorier som försöker gå längre än standardmodellen, bland annat i försök att förklara varför kvarkar och leptoner kommer i lika många generationer. Om leptokvarkar finns är de antagligen mycket tunga, kanske så tunga att de inte kan skapas i de partikelacceleratorer som finns i dag.' },
      { type: 'p', html: 'Därför letar fysiker efter dem indirekt. En tung partikel som inte kan bildas kan ändå påverka sällsynta sönderfall genom att för ett ögonblick delta i processen. Sker ett sönderfall oftare eller mer sällan än standardmodellen förutsäger kan det vara ett tecken på leptokvarkar eller något annat nytt. Hittills stämmer mätningarna med standardmodellen, och det sätter gränser för hur leptokvarkar skulle kunna se ut.' }
    ]
  },
  {
    id: 'sjalvorganisering',
    term: 'Självorganisering',
    former: ['självorganisering', 'självorganiseringen', 'självorganiserar', 'självorganiserande', 'självorganiserad', 'självorganiserade'],
    kort: 'När en ordnad helhet uppstår ur att många delar bara reagerar på sina närmaste grannar, utan att någon styr eller har en ritning över helheten.',
    relaterade: ['kollektiv-rorelse', 'aktiv-materia'],
    body: [
      { type: 'p', html: 'Tänk på en publikvåg på en arena. Ingen dirigent står och pekar ut vem som ska resa sig. Varje åskådare gör bara en sak: ställer sig upp när grannen bredvid gör det och sätter sig igen strax efter. Ändå vandrar en tydlig våg runt hela arenan, som om den vore planerad. Det kallas självorganisering: en ordning som uppstår inifrån, ur enkla lokala regler, i stället för att styras utifrån.' },
      { type: 'p', html: 'Naturen är full av exempel. Fiskstim och fågelflockar vänder som en kropp fast varje djur bara ser några få grannar. Sanddyner bildar regelbundna mönster av vind och sandkorn. Bin bygger regelbundna vaxkakor utan att något enskilt bi har en ritning över hela kakan. I alla fallen finns det många delar, var och en reagerar bara på sin närmaste omgivning, och helheten får egenskaper som ingen enskild del har.' },
      { type: 'p', html: 'För fysiker är det lockande att beskriva sådana system med enkla modeller. Man ger varje del några få regler, låter en dator räkna och ser om samma mönster dyker upp som i naturen. Det svåra är att gå baklänges: att ur det färdiga mönstret lista ut vilka regler delarna faktiskt följer, eftersom helt olika regler ibland kan ge mönster som ser nästan likadana ut.' }
    ]
  },
  {
    id: 'kollektiv-rorelse',
    term: 'Kollektiv rörelse',
    former: ['kollektiv rörelse', 'kollektiva rörelsen', 'kollektiva rörelser', 'kollektiva rörelserna'],
    kort: 'Samordnad rörelse i en stor grupp, som ett fiskstim, en fågelflock eller en folkmassa, där gruppen rör sig som en helhet fast varje individ bara reagerar på sina grannar.',
    relaterade: ['sjalvorganisering', 'aktiv-materia'],
    body: [
      { type: 'p', html: 'En flock med tusentals starar kan svänga över himlen som ett enda moln som byter form, och ett fiskstim kan vika undan för en rovfisk på en bråkdels sekund. Ingen fågel eller fisk ser hela gruppen. Var och en håller bara koll på några få grannar i närheten, och ändå blir rörelsen samordnad. Det kallas kollektiv rörelse.' },
      { type: 'p', html: 'Fysiker beskriver ofta sådan rörelse med modeller där varje djur är en partikel som driver sig själv framåt. Partikeln följer några enkla regler: håll lagom avstånd, simma eller flyg åt ungefär samma håll som grannarna och dra dig mot gruppen om du hamnar för långt ut. Lägger man till lite slump, eftersom inget djur är perfekt, räcker det ofta för att en dator ska skapa flockar och stim som liknar de riktiga. Ett av de mest kända exemplen är en modell som den ungerske fysikern Tamás Vicsek och hans kolleger publicerade 1995.' },
      { type: 'p', html: 'De öppna frågorna gäller vad djuren faktiskt gör. Hur många grannar följer en fisk eller en fågel? Är det de närmaste, eller de som syns tydligast? Sådant går inte att läsa ut direkt ur en film av ett stim, och därför gör forskare försök där de själva styr en del av gruppen, till exempel med robotfiskar eller projicerade fiskar som ett riktigt djur får simma tillsammans med. Samma frågor är intressanta för den som vill bygga svärmar av drönare eller robotar som ska samarbeta utan en central styrning.' }
    ]
  },
  {
    id: 'kol-14',
    term: 'Kol-14',
    former: ['kol-14', 'radiokol', 'radiokolet', 'kol-14-atomerna', 'kol-14-atomer', 'kol-14-halten', 'kol-14-halt'],
    kort: 'En radioaktiv form av grundämnet kol, med två neutroner fler än vanligt kol. Den bildas hela tiden i atmosfären och har halveringstiden omkring 5 700 år.',
    relaterade: ['isotop', 'halveringstid', 'radioaktivt-sonderfall', 'kosmisk-stralning', 'bombpulsen', 'suesseffekten'],
    body: [
      { type: 'p', html: 'Nästan allt kol omkring oss är kol-12, med sex protoner och sex neutroner i kärnan. En mycket liten del, ungefär en atom på en biljon, är kol-14, som har åtta neutroner. Det är för många för att kärnan ska vara stabil, och förr eller senare omvandlas en av neutronerna till en proton. Då blir atomen kväve-14, och en elektron och en antineutrino skickas ut. Halveringstiden är omkring 5&nbsp;700&nbsp;år.' },
      { type: 'p', html: 'Att det alls finns kol-14 kvar beror på att det nybildas hela tiden. Högt uppe i atmosfären slår den kosmiska strålningen loss neutroner, och när en sådan neutron träffar en kväveatom kan kärnan ta upp den och skicka ut en proton. Kvar blir kol-14. Det reagerar med syre till koldioxid, blandas i luften och tas upp av växter i fotosyntesen, och via maten hamnar det i alla levande varelser.' },
      { type: 'p', html: 'Så länge en organism lever fylls kol-14 på i samma takt som det sönderfaller. När den dör upphör påfyllningen, och halten sjunker med halveringstiden. Genom att mäta hur mycket som är kvar går det att bestämma åldern på trä, ben och tyg upp till omkring 50&nbsp;000&nbsp;år. Metoden kallas kol-14-datering eller radiokoldatering.' }
    ]
  },
  {
    id: 'bombpulsen',
    term: 'Bombpulsen',
    former: ['bombpulsen', 'bombpuls'],
    kort: 'Den kraftiga ökningen av kol-14 i luften som kärnvapenproven ovan jord orsakade kring 1960. Halten på norra halvklotet ungefär fördubblades och har sedan dess sjunkit.',
    relaterade: ['kol-14', 'suesseffekten', 'isotop'],
    body: [
      { type: 'p', html: 'En kärnvapenexplosion frigör väldigt många neutroner. När provsprängningar gjordes ovan jord reagerade neutronerna med kvävet i luften på samma sätt som neutronerna från den kosmiska strålningen gör, och det bildades kol-14. Under några få år i slutet av 1950-talet och början av 1960-talet ungefär fördubblades halten kol-14 i luften på norra halvklotet. Toppen nåddes 1963–1964, och efter provstoppsavtalet 1963, då USA, Sovjetunionen och Storbritannien slutade provspränga i atmosfären, började halten sjunka.' },
      { type: 'p', html: 'Nedgången beror inte på radioaktivt sönderfall, som är alldeles för långsamt. Det som händer är att det extra kolet blandas in i haven och i växtligheten, och att koldioxid från fossila bränslen späder ut det som är kvar i luften. Under de första decennierna halverades överskottet ungefär var tolfte år.' },
      { type: 'p', html: 'Bombpulsen har blivit ett användbart verktyg. Eftersom halten ändrades så snabbt och så tydligt fungerar den som en tidsmarkör: mäter man kol-14 i ett blad, en årsring eller en vävnad som bildats efter 1955 går det ofta att avgöra vilket år kolet togs upp. Forskare använder den också för att se hur snabbt kol rör sig mellan luften, haven och växterna.' }
    ]
  },
  {
    id: 'suesseffekten',
    term: 'Suesseffekten',
    former: ['suesseffekten', 'suesseffekt'],
    kort: 'Att andelen kol-14 i luften sjunker när koldioxid från fossila bränslen släpps ut. Fossilt kol är så gammalt att allt dess kol-14 hunnit sönderfalla, så det späder ut luften.',
    relaterade: ['kol-14', 'bombpulsen', 'isotop'],
    body: [
      { type: 'p', html: 'Kol, olja och naturgas är rester av växter och plankton som levde för många miljoner år sedan. Kol-14 har halveringstiden omkring 5&nbsp;700&nbsp;år, så efter några hundra tusen år finns det praktiskt taget inget kvar. När fossila bränslen eldas släpps alltså koldioxid ut som saknar kol-14.' },
      { type: 'p', html: 'Den koldioxiden blandas med resten av luften, och då minskar andelen kol-14, ungefär som när man häller vatten i saft. Effekten upptäcktes av den österrikisk-amerikanske forskaren Hans Suess på 1950-talet, när han såg att trä från 1900-talet innehöll mindre kol-14 än trä från tiden före industrialiseringen.' },
      { type: 'p', html: 'I dag märks effekten tydligt. Kring 2021–2022 sjönk halten kol-14 i ren luft på norra halvklotet under nivån från tiden före kärnvapenproven, och den fortsätter att sjunka. Det ställer till det för kol-14-datering, eftersom färskt material nu kan se äldre ut än det är.' }
    ]
  },
  {
    id: 'acceleratormasspektrometri',
    term: 'Acceleratormasspektrometri',
    former: ['acceleratormasspektrometri', 'acceleratormasspektrometrin'],
    kort: 'En metod att räkna sällsynta atomer, till exempel kol-14, en och en. Atomerna görs till joner, accelereras och sorteras efter massa, så att även mycket små prov räcker.',
    relaterade: ['kol-14', 'isotop'],
    body: [
      { type: 'p', html: 'Det äldre sättet att mäta kol-14 är att vänta på sönderfallen och räkna dem. Eftersom halveringstiden är så lång sönderfaller bara en bråkdel av atomerna under en mätning, och därför behövs stora prov och lång tid.' },
      { type: 'p', html: 'Acceleratormasspektrometri räknar i stället atomerna direkt. Provet förbränns, kolet görs om till grafit och skjuts ut som negativt laddade joner. En accelerator ger jonerna hög fart, och magneter böjer av dem olika mycket beroende på massan, ungefär som när vinden blåser lätta och tunga föremål olika långt. Kol-14 hamnar på ett annat ställe än kol-12 och kol-13 och kan räknas för sig.' },
      { type: 'p', html: 'Eftersom atomerna räknas direkt, i stället för att man väntar på de få som hinner sönderfalla, räcker det ofta med några milligram material. Metoden används för att datera arkeologiska fynd, för att följa kol i naturen och för att mäta andra sällsynta isotoper, till exempel i is och berggrund.' }
    ]
  },
  {
    id: 'thomsonproblemet',
    term: 'Thomsonproblemet',
    former: ['thomsonproblemet', 'thomsonproblem'],
    kort: 'Frågan om hur ett antal lika laddningar lägger sig på ytan av ett klot när de stöter bort varandra. Svaret är den placering som ger lägst sammanlagd elektrisk lägesenergi.',
    relaterade: ['plumpuddingmodellen', 'superfluid', 'nanoskala'],
    body: [
      { type: 'p', html: 'Tänk dig några elektroner som kan glida fritt på ytan av en ballong men inte lämna den. De stöter bort varandra och flyttar sig tills de inte kommer längre. Var hamnar de? Det är Thomsonproblemet, uppkallat efter fysikern J.&nbsp;J. Thomson, som funderade på liknande frågor när han 1904 försökte förstå hur atomen är byggd.' },
      { type: 'p', html: 'För få laddningar är svaret lätt att gissa. Två hamnar på var sin sida av klotet, tre bildar en liksidig triangel och fyra sitter i hörnen av en tetraeder, en pyramid med fyra trekantiga sidor. Men ju fler laddningar det blir, desto fler nästan lika bra placeringar finns det, och snart går det inte att pröva alla. Datorer kan hitta mycket bra lösningar för tusentals laddningar, men bara för ett fåtal små antal är det matematiskt bevisat att lösningen är den bästa.' },
      { type: 'p', html: 'Med många laddningar ser mönstret ut som ett nät av sexhörningar, där varje laddning har sex grannar. Ett klot kan ändå inte täckas helt med sexhörningar, så några laddningar måste ha fem grannar, precis som femhörningarna på en fotboll. Samma problem dyker upp i naturen, till exempel i hur proteinerna i skalet på vissa virus ordnar sig.' }
    ]
  },
  {
    id: 'plumpuddingmodellen',
    term: 'Plumpuddingmodellen',
    former: ['plumpuddingmodellen', 'plumpuddingmodell', 'thomsons atommodell'],
    kort: 'J.\u00a0J. Thomsons atommodell från början av 1900-talet. Atomen tänktes vara ett klot av utspridd positiv laddning med elektronerna inbäddade som russin i en kaka.',
    relaterade: ['thomsonproblemet'],
    body: [
      { type: 'p', html: 'När J.&nbsp;J. Thomson upptäckte elektronen 1897 visste man plötsligt att atomen innehåller små negativt laddade partiklar. Men atomen som helhet är neutral, så någonstans måste det finnas lika mycket positiv laddning. Thomsons förslag var att den positiva laddningen var jämnt utspridd över hela atomen, som en deg, och att elektronerna satt inbäddade i den som russin. Den engelska efterrätten plum pudding gav modellen dess namn.' },
      { type: 'p', html: 'Modellen höll bara några år. År 1909 sköt Hans Geiger och Ernest Marsden alfapartiklar mot en tunn guldfolie i Ernest Rutherfords laboratorium. De flesta for rakt igenom, men några studsade tillbaka. Det gick inte ihop med en utspridd positiv laddning, och Rutherford drog slutsatsen att den positiva laddningen sitter samlad i en liten kärna i mitten av atomen.' },
      { type: 'p', html: 'Även om modellen var fel lämnade den ett spår. Frågan om hur lika laddningar ordnar sig på ett klot, Thomsonproblemet, är fortfarande ett levande forskningsområde inom matematik och fysik.' }
    ]
  },
  {
    id: 'fargtemperatur',
    term: 'Färgtemperatur',
    former: ['färgtemperatur', 'färgtemperaturen', 'färgtemperaturer', 'färgtemperaturerna'],
    kort: 'Ett sätt att beskriva en ljuskällas färg med en temperatur: den temperatur en idealiskt svart kropp skulle behöva ha för att lysa i samma färg.',
    relaterade: ['svartkroppsstralning', 'spektrum'],
    body: [
      { type: 'p', html: 'Värm en järnspik i en låga, så börjar den så småningom glöda: först mörkrött, sedan orange, gult och till sist nästan vitt. Färgen följer temperaturen. En idealiserad kropp som bara strålar på grund av sin temperatur kallas en svartkropp, och för en sådan räcker det att veta temperaturen för att veta exakt vilken färg den har. Färgtemperaturen vänder på det: man tittar på en ljuskälla och frågar vilken temperatur en svartkropp skulle behöva ha för att lysa i just den färgen.' },
      { type: 'p', html: 'Måttet används mest för lampor. Varmvitt ljus, som från en gammal glödlampa, har en färgtemperatur på omkring 3&nbsp;000&nbsp;K, och kallvitt kontorsljus omkring 6&nbsp;000&nbsp;K. En lysdiod med färgtemperaturen 6&nbsp;000&nbsp;K är förstås inte så varm, den bara ger ljus i samma färg som en så varm svartkropp. Lite förvirrande kallas lågt värde för ”varmt” ljus, eftersom rödaktigt ljus känns varmt för oss, fast det motsvarar den lägre temperaturen.' },
      { type: 'p', html: 'Astronomer använder samma mått för stjärnor, eftersom de flesta stjärnor strålar nästan som svartkroppar. Men begreppet fungerar bara för färger som en svartkropp faktiskt kan ha: rött, orange, vitt och blåaktigt. En grön eller rosa ljuskälla har ingen meningsfull färgtemperatur, eftersom ingen svartkropp, hur varm den än är, lyser grönt eller rosa.' }
    ]
  },
  {
    id: 'randfordunkling',
    term: 'Randfördunkling',
    former: ['randfördunkling', 'randfördunklingen'],
    kort: 'Att en stjärnas skiva ser mörkare och ofta rödare ut mot kanten än i mitten, eftersom man där ser in i stjärnans svalare yttre lager.',
    relaterade: ['vit-dvarg'],
    body: [
      { type: 'p', html: 'Den som tittar på solen genom ett solfilter ser att skivan inte är jämnt ljus. Mitten är ljusast, och mot kanten blir den gradvis mörkare och lite mer gulröd. Det kallas randfördunkling, och det gäller i stort sett alla stjärnor.' },
      { type: 'p', html: 'Förklaringen är att en stjärna inte har någon skarp yta. Ljuset som når oss kommer från ett lager av gas där det kan ta sig ut utan att stoppas. Tittar man rakt in mot skivans mitt ser man djupt ner, där gasen är varm och lyser starkt. Mot kanten går siktlinjen snett genom atmosfären, så man ser bara de yttre lagren, som är svalare. Svalare gas lyser svagare och rödare, och därför blir kanten mörkare.' },
      { type: 'p', html: 'Randfördunklingen är viktig när astronomer studerar exoplaneter som passerar framför sin stjärna. Planeten skymmer olika mycket ljus beroende på om den passerar nära mitten eller nära kanten, och det måste räknas med för att planetens storlek ska bli rätt.' }
    ]
  },
  {
    id: 'triangulering',
    term: 'Triangulering',
    former: ['triangulering', 'trianguleringen', 'triangulera', 'triangulerar', 'triangulerade'],
    kort: 'Att räkna ut avståndet till en punkt genom att se den från två olika ställen och mäta vinklarna, med geometrin hos en triangel.',
    relaterade: ['svavning'],
    body: [
      { type: 'p', html: 'Håll upp en tumme framför ansiktet och blunda växelvis med vänster och höger öga. Tummen hoppar i sidled mot bakgrunden, och den hoppar mer ju närmare ansiktet den är. Hjärnan använder just den skillnaden mellan ögonens bilder för att bedöma avstånd. Det är triangulering: två observationspunkter med känt avstånd emellan, en punkt som ska mätas, och tillsammans bildar de en triangel.' },
      { type: 'p', html: 'Känner man en sida i triangeln, baslinjen mellan de två observationspunkterna, och vinklarna vid dess ändar, går de övriga sidorna att räkna ut med trigonometri. Så har lantmätare kartlagt hela länder, och så mäter astronomer avståndet till närliggande stjärnor, med jordens bana runt solen som baslinje.' },
      { type: 'p', html: 'Många 3D-skannrar bygger på samma idé, men byter ut det ena ögat mot en projektor. Projektorn lyser med en ljuspunkt, en linje eller ett randmönster, och en kamera vid sidan av ser var ljuset hamnar på föremålet. Ju längre fram ytan ligger, desto mer förskjuts ljuset i kamerans bild, och ur förskjutningen beräknas djupet punkt för punkt.' }
    ]
  },
  {
    id: 'svavning',
    term: 'Svävning',
    former: ['svävning', 'svävningen', 'svävningar', 'svävningarna', 'svävningsfrekvens', 'svävningsfrekvensen'],
    kort: 'Ett pulserande ljud, eller en svängning vars utslag växer och avtar, som uppstår när två vågor med nästan samma frekvens läggs ihop.',
    relaterade: ['interferens', 'amplitudmodulering'],
    body: [
      { type: 'p', html: 'Slå an två gitarrsträngar som nästan, men inte riktigt, är stämda till samma ton. Ljudet blir inte jämnt utan pulserar: starkt, svagt, starkt, svagt. När strängarna stäms närmare varandra kommer pulserna allt glesare, och när de är helt rätt stämda försvinner de. Pulserna kallas svävning, och gitarrister använder dem för att stämma instrumentet.' },
      { type: 'p', html: 'Förklaringen är att vågor läggs ihop. Ibland är de två vågorna i takt, så att topp hamnar på topp och ljudet blir starkt. Eftersom den ena svänger lite fortare glider de sedan isär, tills topp hamnar på dal och de nästan släcker ut varandra. Sedan kommer de i takt igen. Antalet pulser per sekund, svävningsfrekvensen, är skillnaden mellan de två frekvenserna. Toner på 440&nbsp;Hz och 443&nbsp;Hz ger tre pulser per sekund.' },
      { type: 'p', html: 'Svävning finns för alla sorters vågor och svängningar, inte bara för ljud. Två toner med ultraljud som ligger nära varandra kan till exempel ge en svävning som ligger inom det hörbara området, även om ingen av tonerna själv går att höra.' }
    ]
  },
  {
    id: 'amplitudmodulering',
    term: 'Amplitudmodulering',
    former: ['amplitudmodulering', 'amplitudmoduleringen', 'amplitudmodulerad', 'amplitudmodulerat', 'amplitudmodulerade', 'bärvåg', 'bärvågen', 'bärvågor', 'bärvågorna'],
    kort: 'Ett sätt att skicka en signal, till exempel tal, med hjälp av en snabb bärvåg vars utslag får växa och avta i takt med signalen. Förkortas AM.',
    relaterade: ['svavning'],
    body: [
      { type: 'p', html: 'Tal och musik består av svängningar på några hundra till några tusen hertz. Sådana långsamma svängningar går inte att sända direkt som radiovågor över långa avstånd. Lösningen är att ta en våg med mycket högre frekvens, en bärvåg, och låta talet styra hur stort dess utslag är. När talet är starkt blir bärvågens utslag stort, när det är svagt blir utslaget litet. Bärvågen svänger lika snabbt hela tiden, men dess höjd ritar av talets form.' },
      { type: 'p', html: 'Det kallas amplitudmodulering, eftersom det är amplituden, utslaget, som förändras. Det är så AM-radio fungerar. Mottagaren gör det omvända: den följer hur bärvågens utslag växer och avtar och får tillbaka den ursprungliga signalen. Det steget kallas demodulering.' },
      { type: 'p', html: 'Samma princip kan användas med andra slags vågor än radiovågor. Tal kan till exempel läggas på en bärvåg av ultraljud, som är för hög för att höras, och plockas fram igen hos mottagaren. Ett annat vanligt sätt att lägga en signal på en bärvåg är att låta frekvensen variera i stället för amplituden, och det kallas frekvensmodulering, FM.' }
    ]
  },
  {
    id: 'autorotation',
    term: 'Autorotation',
    former: ['autorotation', 'autorotationen'],
    kort: 'När luften som strömmar förbi ett fallande föremål med vingar får det att snurra av sig självt, så att snurrandet bromsar fallet. Så faller lönnfrön och helikoptrar utan motorkraft.',
    body: [
      { type: 'p', html: 'Släpp ett lönnfrö med en vinge från en balkong. Först faller det nästan som en sten, men efter en kort stund börjar det snurra, och sedan singlar det ned mycket långsammare. Ingenting driver fröet runt. Det är luften som strömmar förbi när fröet faller som sätter fart på snurrandet, och det kallas autorotation, ungefär självrotation.' },
      { type: 'p', html: 'Vingen fungerar som ett rotorblad på en helikopter. När den snurrar möter den luften snett, och luften trycker då på vingen med en kraft som dels håller igång rotationen, dels pekar uppåt och bromsar fallet. Fröet når därför en jämn fart som är mycket lägre än för ett frö som inte snurrar, och vinden hinner föra det längre bort från trädet.' },
      { type: 'p', html: 'Helikopterpiloter övar autorotation för det fall att motorn stannar. Rotorn får då snurra fritt, driven av luften som strömmar upp genom den när helikoptern sjunker, och piloten kan landa under kontroll. Ingenjörer studerar också lönnfrön för att bygga små flygande sensorer och drönare som kan singla ned långsamt.' }
    ]
  },
  {
    id: 'brun-dvarg',
    term: 'Brun dvärg',
    former: ['brun dvärg', 'bruna dvärgen', 'bruna dvärgar', 'bruna dvärgarna', 'y-dvärg', 'y-dvärgen', 'y-dvärgar', 'y-dvärgarna'],
    kort: 'Ett klot av gas som är för lätt för att bli en stjärna men tyngre än en vanlig planet. Den tänder aldrig någon varaktig vätefusion och svalnar långsamt under hela sitt liv.',
    relaterade: ['vit-dvarg', 'solmassa', 'vintergatan', 'parallax'],
    body: [
      { type: 'p', html: 'En stjärna föds när ett moln av gas drar ihop sig under sin egen tyngd. Trycket och temperaturen i mitten stiger, och om klotet är tungt nog blir det till slut så hett att väteatomernas kärnor börjar slås samman till helium. Då har en stjärna tänts, och den kan lysa i miljarder år. Men alla gasklot blir inte tillräckligt tunga. Under ungefär 80 gånger Jupiters massa, ungefär en trettondel av solens, blir det aldrig varmt nog i mitten. Resultatet är en brun dvärg.' },
      { type: 'p', html: 'En brun dvärg lyser ändå, men bara av värmen den fick när den drog ihop sig. Den är som en kokplatta som stängts av: den strålar ut sin värme och blir kallare och mörkare år för år. Unga bruna dvärgar kan ha en yta på över 2&nbsp;000&nbsp;°C, medan de äldsta och lättaste har svalnat till rumstemperatur eller ännu lägre. Astronomer delar in dem i typer efter temperaturen. De kallaste kallas Y-dvärgar, och deras yta håller ofta bara några hundra kelvin.' },
      { type: 'p', html: 'Eftersom de är så kalla sänder bruna dvärgar ut nästan allt sitt ljus som infraröd strålning, och i atmosfären absorberar vatten, metan och ammoniak stora delar av spektrumet. De är därför mycket svåra att se, och de flesta kända Y-dvärgar ligger nära solen, inom omkring hundra ljusår. Rymdteleskop som är byggda för infrarött ljus har börjat hitta dem längre bort. Bruna dvärgar är intressanta också för att de liknar jätteplaneter: en kall brun dvärg och en ensam gasjätte kan vara nästan omöjliga att skilja åt.' }
    ]
  },
  {
    id: 'egenrorelse',
    term: 'Egenrörelse',
    former: ['egenrörelse', 'egenrörelsen', 'egenrörelser', 'egenrörelserna'],
    kort: 'Hur snabbt en stjärna eller ett annat föremål i Vintergatan glider över himlen, mätt som en vinkel per år. Avlägsna galaxer har i praktiken ingen egenrörelse alls.',
    relaterade: ['parallax', 'vintergatan', 'parsec', 'brun-dvarg'],
    body: [
      { type: 'p', html: 'Stjärnbilderna ser likadana ut år efter år, men de är inte fastnaglade. Alla stjärnor i Vintergatan rör sig runt galaxens centrum, var och en med sin egen fart och riktning, och eftersom solen också rör sig ändras stjärnornas lägen mot varandra långsamt. Den rörelsen över himlen kallas egenrörelse. Den mäts som en vinkel per år, oftast i bågsekunder eller tusendels bågsekunder per år. En bågsekund är en 3&nbsp;600-del av en grad.' },
      { type: 'p', html: 'Vinklarna är små. Barnards stjärna, som har den största egenrörelse som är känd, flyttar sig drygt tio bågsekunder per år. Det betyder att den behöver omkring 180 år för att flytta sig lika långt som fullmånens bredd på himlen. De flesta stjärnor flyttar sig bara några tusendels bågsekunder per år, och det krävs noggranna mätningar med flera års mellanrum för att se rörelsen.' },
      { type: 'p', html: 'Egenrörelsen är bara den del av rörelsen som går tvärs synlinjen. Om avståndet är känt kan den räknas om till en fart, eftersom farten är avståndet gånger vinkelhastigheten. Mätningen är också ett bra sätt att sortera ut vad som ligger nära. En galax miljoner eller miljarder ljusår bort rör sig visserligen snabbt, men den är så långt bort att den står stilla på himlen. Ett föremål som har flyttat sig mellan två bilder måste därför ligga i vår egen galax.' }
    ]
  },
  {
    id: 'astrometri',
    term: 'Astrometri',
    former: ['astrometri', 'astrometrin', 'astrometrisk', 'astrometriska', 'astrometriskt'],
    kort: 'Konsten att mäta exakt var på himlen en stjärna står och hur den flyttar sig. Ur de mätningarna får astronomerna stjärnans avstånd, rörelse och ibland osynliga följeslagare.',
    relaterade: ['parallax', 'egenrorelse', 'bagsekund', 'vilande-svart-hal'],
    body: [
      { type: 'p', html: 'Astrometri är den äldsta grenen av astronomin. Redan för tusentals år sedan ritade människor upp var stjärnorna stod på himlen. I dag handlar det om att mäta vinklar så små att de är svåra att föreställa sig: rymdteleskopet Gaia kan avgöra en stjärnas läge på några hundradels millibågsekunder när. En millibågsekund är ungefär den vinkel ett mynt upptar sett från några tusen kilometers avstånd.' },
      { type: 'p', html: 'Mäter man samma stjärna många gånger under flera år syns tre sorters rörelse. Stjärnan gör ett litet årligt hopp fram och tillbaka eftersom jorden går runt solen. Det är parallaxen, som ger avståndet. Stjärnan glider också sakta i en rak linje över himlen, eftersom den och solen rör sig olika genom galaxen. Det är egenrörelsen. Och har stjärnan en följeslagare går den dessutom i en liten slinga runt de två stjärnornas gemensamma tyngdpunkt.' },
      { type: 'p', html: 'Den tredje rörelsen gör astrometrin till ett verktyg för att hitta saker som inte syns. Ur slingans storlek, stjärnans avstånd och hur lång tid ett varv tar går det med Keplers tredje lag att räkna ut hur tung följeslagaren är, om man vet hur tung stjärnan själv är. På det sättet har astronomer hittat både planeter runt andra stjärnor och svarta hål som inte sänder ut något ljus alls.' }
    ]
  },
  {
    id: 'vilande-svart-hal',
    term: 'Vilande svart hål',
    former: ['vilande svart hål', 'vilande svarta hål', 'vilande svarta hålet', 'vilande svarta hålen'],
    kort: 'Ett svart hål som inte slukar någon gas att tala om och därför inte syns genom någon strålning. Det kan bara hittas genom hur dess tyngdkraft påverkar något annat, till exempel en stjärna som kretsar runt det.',
    relaterade: ['svart-hal', 'astrometri', 'vit-dvarg'],
    body: [
      { type: 'p', html: 'Ett svart hål släpper inte ut något ljus. Ändå har astronomer hittat många, eftersom de ofta har en granne. Om en stjärna ligger så nära ett svart hål att gas dras över från stjärnan, virvlar gasen runt hålet, gnids mot sig själv och blir miljontals grader varm innan den faller in. Den heta gasen strålar starkt, framför allt i röntgenområdet, och det är den strålningen teleskopen ser.' },
      { type: 'p', html: 'Ett vilande svart hål saknar sådan gas. Grannstjärnan ligger för långt bort för att något ska dras över, så hålet syns inte alls. Det enda som avslöjar det är tyngdkraften: grannstjärnan går i en bana runt något som inte syns. Om stjärnans bana visar att det osynliga väger flera gånger mer än solen, och mer än en neutronstjärna kan väga, återstår bara ett svart hål.' },
      { type: 'p', html: 'Vilande svarta hål är troligen mycket vanligare än de som lyser, men de är så svåra att se att bara en liten del av dem har hittats. Astronomerna tror att Vintergatan innehåller många miljoner svarta hål som blivit kvar när tunga stjärnor dött. De vilande svarta hål som är kända är några tiotal, och de flesta av dem har hittats av rymdteleskopet Gaia, som följer hur stjärnor rör sig över himlen.' }
    ]
  },
  {
    id: 'parallax',
    term: 'Parallax',
    former: ['parallax', 'parallaxen', 'parallaxer', 'parallaxerna', 'parallaxmätning', 'parallaxmätningen', 'parallaxmätningar'],
    kort: 'Den lilla förflyttning en närbelägen stjärna tycks göra mot bakgrunden när jorden rör sig runt solen. Ju närmare stjärnan är, desto större är förflyttningen, så parallaxen ger avståndet direkt.',
    relaterade: ['parsec', 'egenrorelse', 'ljusar'],
    body: [
      { type: 'p', html: 'Håll upp en tumme på armlängds avstånd och titta på den växelvis med höger och vänster öga. Tummen tycks hoppa fram och tillbaka mot det som finns längre bort. Det beror på att ögonen ser tummen från två olika platser. Flytta tummen närmare ansiktet, och hoppet blir större. Det skenbara hoppet kallas parallax, och hjärnan använder det hela tiden för att bedöma avstånd.' },
      { type: 'p', html: 'Astronomer gör samma sak, fast ögonen är jorden på två sidor om solen. På ett halvår flyttar sig jorden omkring 300 miljoner kilometer, och en närbelägen stjärna tycks då ha flyttat sig en aning mot de mycket avlägsnare stjärnorna och galaxerna bakom. Vinkeln är minimal: även för de närmaste stjärnorna är den mindre än en bågsekund, en 3&nbsp;600-del av en grad. Eftersom jordbanans storlek är känd ger vinkeln ändå avståndet med ren geometri, utan några antaganden om hur stjärnan fungerar.' },
      { type: 'p', html: 'Därför är parallaxen grunden för alla avståndsmätningar i rymden. Avståndsenheten parsec är definierad efter den: en stjärna med parallaxen en bågsekund ligger en parsec bort. Rymdteleskopet Gaia har mätt parallaxer för mer än en miljard stjärnor. För föremål som ligger mycket långt bort blir vinkeln till slut för liten att mäta, och då får astronomerna i stället uppskatta avståndet på andra sätt, till exempel genom att jämföra hur ljusstarkt föremålet ser ut med hur ljusstarka liknande föremål är.' }
    ]
  },
  {
    id: 'ljusdygn',
    term: 'Ljusdygn',
    former: ['ljusdygn', 'ljusdygnet', 'ljusdygnen'],
    kort: 'Den sträcka ljuset hinner på ett dygn: nästan 26 miljarder kilometer. Precis som ljusåret är det ett längdmått, inte ett tidsmått.',
    relaterade: ['ljusar', 'astronomisk-enhet', 'heliosfar'],
    body: [
      { type: 'p', html: 'Ljuset är det snabbaste som finns. I vakuum färdas det 299&nbsp;792&nbsp;458 meter varje sekund, så långt att det på en sekund skulle hinna drygt sju varv runt jorden. Får ljuset färdas ett helt dygn, 86&nbsp;400 sekunder, blir sträckan ungefär 25,9 miljarder kilometer. Den sträckan kallas ett ljusdygn.' },
      { type: 'p', html: 'På samma sätt finns ljussekunder, ljusminuter och ljustimmar. Månen ligger drygt en ljussekund bort, solen ungefär åtta ljusminuter bort och Neptunus omkring fyra ljustimmar bort. Måtten är praktiska eftersom de samtidigt säger hur länge man får vänta på en radiosignal. Radiovågor är, precis som ljus, elektromagnetisk strålning och går lika fort som ljuset.' },
      { type: 'p', html: 'Ett ljusdygn är ändå litet i rymdens skala. Den närmaste stjärnan efter solen ligger mer än 1&nbsp;500 ljusdygn bort. Ingen rymdsond har kommit längre än Voyager 1, som passerade ett ljusdygn från jorden den 18 november 2026, mer än 49 år efter uppskjutningen.' }
    ]
  },
  {
    id: 'heliosfar',
    term: 'Heliosfär',
    former: ['heliosfär', 'heliosfären', 'heliosfärer'],
    kort: 'Den jättelika bubbla som solvinden blåser upp kring solsystemet. Utanför den börjar den interstellära rymden, rymden mellan stjärnorna.',
    relaterade: ['ljusdygn'],
    body: [
      { type: 'p', html: 'Solen kastar hela tiden ut laddade partiklar, mest protoner och elektroner, åt alla håll. Strömmen kallas solvinden och har med sig solens magnetfält. Den rusar ut i rymden med flera hundra kilometer i sekunden och fyller ett enormt område kring solen. Det området kallas heliosfären, efter grekiskans <em>helios</em>, sol.' },
      { type: 'p', html: 'Rymden mellan stjärnorna är inte helt tom. Där finns en tunn gas och ett svagt magnetfält som hör till Vintergatan. Långt bortom Neptunus och Pluto bromsas solvinden först tvärt, ungefär som när vattnet från en kran sprider sig i en diskho: strålen är snabb nära kranen, men en bit ut saktar den plötsligt in i en tydlig ring. Ännu längre ut, där solvindens tryck och gasens tryck tar ut varandra, går heliosfärens gräns, som kallas heliopausen.' },
      { type: 'p', html: 'Heliosfären skyddar solsystemet mot en del av den kosmiska strålningen, laddade partiklar med mycket hög energi som kommer från resten av galaxen. Rymdsonderna Voyager 1 och Voyager 2 passerade heliopausen 2012 respektive 2018 och är de enda farkoster som har mätt hur gränsen ser ut på plats.' }
    ]
  },
  {
    id: 'radioisotopgenerator',
    term: 'Radioisotopgenerator',
    former: ['radioisotopgenerator', 'radioisotopgeneratorn', 'radioisotopgeneratorer', 'radioisotopgeneratorerna'],
    kort: 'En strömkälla som gör om värmen från ett radioaktivt ämne till elektricitet. Den används i rymdsonder som är för långt från solen för att solpaneler ska räcka.',
    relaterade: ['radioaktivt-sonderfall', 'halveringstid'],
    body: [
      { type: 'p', html: 'Långt ute i solsystemet är solljuset för svagt för solpaneler. Rymdsonder som ska dit tar därför med sig sin egen värmekälla: en klump av ett radioaktivt ämne, oftast plutonium-238. När atomkärnorna sönderfaller sänder de ut strålning som bromsas i materialet och värmer upp det. Klumpen håller sig varm år efter år, utan att något behöver tändas eller fyllas på.' },
      { type: 'p', html: 'Värmen görs om till elektricitet utan några rörliga delar. Mellan den varma plutoniumklumpen och den kalla rymden sitter termoelement, par av olika metaller eller halvledare som ger en elektrisk spänning när den ena änden är varmare än den andra. Det är samma princip som i vissa termometrar, fast i stor skala.' },
      { type: 'p', html: 'Effekten minskar långsamt. Plutonium-238 har en halveringstid på knappt 88 år, så det finns hela tiden mindre kvar av ämnet, och termoelementen slits också. Rymdsonderna Voyager 1 och Voyager 2 har haft sina generatorer igång sedan 1977 och tappar i dag ungefär 4&nbsp;watt effekt per år, vilket tvingar teamet att stänga av instrument efter hand.' }
    ]
  },
  {
    id: 'gravitationsslunga',
    term: 'Gravitationsslunga',
    former: ['gravitationsslunga', 'gravitationsslungan', 'gravitationsslungor', 'gravitationsslungorna'],
    kort: 'Ett sätt att få en rymdsond att byta fart och riktning genom att låta den passera nära en planet. Planetens gravitation böjer banan, och sonden får med sig en del av planetens fart.',
    relaterade: ['heliosfar'],
    body: [
      { type: 'p', html: 'En rymdsond har bara med sig lite bränsle. För att ändå komma långt kan den låna fart av planeterna. Sonden styrs så att den passerar nära en planet, och planetens gravitation drar i den och böjer av banan. Sett från planeten lämnar sonden planeten med samma fart som den kom med, bara i en annan riktning.' },
      { type: 'p', html: 'Men planeten rör sig själv runt solen. Sett från solen kan sonden därför komma ut ur passagen betydligt snabbare än den kom in, om den passerar bakom planeten i dess färdriktning. Det liknar en tennisboll som studsar mot en racket som slås framåt: bollen får med sig en del av racketens fart. Planeten bromsas samtidigt en aning, men den är så tung att ändringen inte går att märka.' },
      { type: 'p', html: 'Tekniken gjorde Voyager-sonderna möjliga. I slutet av 1970-talet stod Jupiter, Saturnus, Uranus och Neptunus så att en sond kunde slungas från den ena planeten till nästa. Ett sådant läge återkommer bara ungefär vart 175:e år. I dag används gravitationsslungor på nästan alla resor till de yttre planeterna, och även för att bromsa sonder på väg in mot solen.' }
    ]
  },
  {
    id: 'kvantgravitation',
    term: 'Kvantgravitation',
    former: ['kvantgravitation', 'kvantgravitationen', 'kvantgravitationsteori', 'kvantgravitationsteorin', 'kvantgravitationsteorier'],
    kort: 'En teori som ännu inte finns men som många fysiker letar efter: en beskrivning av gravitationen som följer kvantfysikens regler. Den behövs för att förstå vad som händer i svarta hål och i universums allra första ögonblick.',
    relaterade: ['rumtid', 'lorentzinvarians', 'planckskalan'],
    body: [
      { type: 'p', html: 'Fysiken vilar i dag på två stora teorier. Kvantfysiken beskriver atomer, ljus och elementarpartiklar, och den har klarat varje prov den utsatts för. Den allmänna relativitetsteorin beskriver gravitationen som en krökning av rum och tid, och den förutsäger allt från planeternas banor till gravitationsvågor. Problemet är att de två teorierna talar olika språk. I kvantfysiken kommer energin i bestämda portioner och mycket är osäkert, medan relativitetsteorin behandlar rum och tid som en jämn, sammanhängande yta.' },
      { type: 'p', html: 'I vardagen gör det ingenting, eftersom gravitationen mellan enskilda partiklar är alldeles för svag för att märkas. Men i mitten av ett svart hål, eller i universums första bråkdel av en sekund, är både massorna och avstånden sådana att båda teorierna behövs på en gång. Där ger relativitetsteorin orimliga svar, som oändligt stora tätheter, och den går inte att foga ihop med kvantfysiken. En teori för kvantgravitation ska lösa det.' },
      { type: 'p', html: 'Det finns flera förslag, bland annat strängteorin och slingkvantgravitationen, men inget av dem har kunnat prövas direkt. Effekterna väntas bli tydliga först vid ofantligt höga energier. Därför letar forskare efter små spår som skulle kunna synas redan nu, till exempel att ljus eller neutriner beter sig en aning annorlunda efter en mycket lång färd. Hittills har inga sådana spår hittats.' }
    ]
  },
  {
    id: 'planckskalan',
    term: 'Planckskalan',
    former: ['planckskalan', 'planckskala', 'planckenergin', 'planckenergi', 'plancklängden', 'plancklängd'],
    kort: 'De extrema energier och små avstånd där gravitationen tros bli lika viktig som kvantfysiken. Energin är så hög att ingen partikelaccelerator kommer i närheten, och längden är mycket mindre än en atomkärna.',
    relaterade: ['kvantgravitation', 'rumtid'],
    body: [
      { type: 'p', html: 'Max Planck lade märke till att tre naturkonstanter, ljusets hastighet <em>c</em>, gravitationskonstanten <em>G</em> och Plancks konstant <em>h</em>, kan kombineras så att de ger en längd, en tid och en energi. Längden är omkring 1,6&nbsp;·&nbsp;10<sup>−35</sup>&nbsp;meter. En proton är ungefär hundra miljarder miljarder gånger större. Energin är omkring 10<sup>19</sup>&nbsp;GeV. De här värdena kallas tillsammans planckskalan.' },
      { type: 'p', html: 'Planckskalan är den skala där fysikerna tror att gravitationen inte längre går att beskriva utan kvantfysik. Vid så små avstånd kan rummet självt tänkas vara kornigt, ungefär som en bild som ser jämn ut på avstånd men består av pixlar när man går nära.' },
      { type: 'p', html: 'Energin vid planckskalan är omkring tio miljarder miljarder gånger en protons viloenergi, och nästan en biljard gånger mer än i kollisionerna i partikelacceleratorn LHC. Därför prövas idéerna indirekt, med mätningar som är så noggranna att även en mycket liten effekt skulle synas.' }
    ]
  },
  {
    id: 'fotomultiplikatorror',
    term: 'Fotomultiplikatorrör',
    former: ['fotomultiplikatorrör', 'fotomultiplikatorröret', 'fotomultiplikatorrören', 'fotomultiplikator', 'fotomultiplikatorn', 'fotomultiplikatorer'],
    kort: 'En ljusdetektor som är så känslig att den kan registrera en enda foton. Ljuset slår loss en elektron, och elektronen förstärks sedan i flera steg till en mätbar strömpuls.',
    relaterade: ['foton', 'tjerenkovstralning', 'neutrino'],
    body: [
      { type: 'p', html: 'Ett fotomultiplikatorrör är ett lufttomt glasrör. Längst fram sitter en tunn, ljuskänslig beläggning. När en foton träffar beläggningen kan fotonen slå loss en elektron, precis som i den fotoelektriska effekten. En enda elektron är för lite för att mäta, så röret förstärker den.' },
      { type: 'p', html: 'Inne i röret sitter en rad metallplattor med allt högre spänning. Elektronen accelereras mot den första plattan och slår loss några nya elektroner där. De accelereras mot nästa platta och slår loss ännu fler. Efter tio till tolv steg har en enda elektron blivit miljontals, och de ger en kort strömpuls som går att mäta.' },
      { type: 'p', html: 'Därför används fotomultiplikatorrör där ljuset är extremt svagt: i neutrinoteleskop som fångar det blå tjerenkovljuset i vatten eller is, i medicinska kameror och i mätningar av radioaktivitet. Nackdelen är att rören är känsliga för magnetfält och inte tål starkt ljus medan spänningen är på.' }
    ]
  },
  {
    id: 'svag-infangning',
    term: 'Svag infångning',
    former: ['svag infångning', 'svaga infångningen', 'svag stabilitetsinfångning', 'weak stability capture'],
    kort: 'Ett sätt för en rymdsond att fångas av en himlakropp utan stor inbromsning. Sonden kommer fram så långsamt att himlakroppens och solens gravitation tillsammans håller kvar den en tid.',
    relaterade: ['gravitationsslunga', 'gravitationsforlust'],
    body: [
      { type: 'p', html: 'Den vanliga vägen in i en omloppsbana är att komma fram i hög fart och sedan bromsa hårt med raketmotorer. Utan inbromsning far sonden förbi, eftersom den har för mycket rörelseenergi för att planetens gravitation ska kunna hålla kvar den. Inbromsningen kräver mycket bränsle, och bränsle är tungt att skjuta upp.' },
      { type: 'p', html: 'Vid svag infångning planeras resan i stället så att sonden kommer fram nästan i samma fart och riktning som planeten själv. Då rör den sig långsamt i förhållande till planeten, och i området där planetens och solens gravitation är ungefär lika starka kan sonden hänga kvar och gå några oregelbundna varv runt planeten. Det liknar en kula som rullat upp på kanten av en grop och stannar där en stund i stället för att rulla förbi.' },
      { type: 'p', html: 'Infångningen är bara tillfällig. Efter några varv drar solen loss sonden igen, om den inte bromsas med motorerna medan den fortfarande är kvar. Den bromsningen kräver ändå mycket mindre bränsle än vanligt. Metoden har använts av rymdsonder på väg till månen, och 2026 fångades den europeisk-japanska sonden BepiColombo på det sättet av Merkurius, första gången vid en annan planet.' }
    ]
  },
  {
    id: 'gravitationsforlust',
    term: 'Gravitationsförlust',
    former: ['gravitationsförlust', 'gravitationsförlusten', 'gravitationsförluster', 'gravitationsförlusterna'],
    kort: 'Det bränsle en raket eller rymdsond slösar bort när motorerna arbetar på ett ställe i banan där de gör mindre nytta, ofta för att gravitationen samtidigt drar i farkosten.',
    relaterade: ['svag-infangning', 'gravitationsslunga'],
    body: [
      { type: 'p', html: 'En raket som lyfter från jorden måste först bära sin egen tyngd. Så länge den stiger långsamt går en stor del av motorernas kraft bara åt till att hålla emot tyngdkraften, i stället för att öka farten. Det bränslet är förlorat för själva resan, och därför försöker raketer komma upp i fart så snabbt de kan.' },
      { type: 'p', html: 'För en rymdsond som ska bromsa in i en bana runt en planet finns en liknande förlust. Rörelseenergin är <em>m</em>&nbsp;·&nbsp;<em>v</em><sup>2</sup>/2, och en liten fartändring ändrar den ungefär med <em>m</em>&nbsp;·&nbsp;<em>v</em>&nbsp;·&nbsp;Δ<em>v</em>. Samma mängd bränsle tar alltså bort mest energi där farten är störst, och det är när sonden är som närmast planeten. Bromsar sonden länge hinner den glida bort från den punkten, och bromsningen gör mindre nytta.' },
      { type: 'p', html: 'Därför delar man ofta upp en stor bromsning i flera kortare, som var och en görs när sonden passerar närmast planeten. Det tar längre tid, men sparar bränsle. Det ger också möjlighet att mäta banan efter varje bromsning och justera nästa.' }
    ]
  },
  {
    id: 'sakert-lage',
    term: 'Säkert läge',
    former: ['säkert läge', 'säkra läget'],
    kort: 'Ett skyddsläge som en rymdsond går in i av sig själv när något oväntat händer. Den stänger av allt som inte är nödvändigt, vänder sig så att den får ström och väntar på besked från jorden.',
    relaterade: [],
    body: [
      { type: 'p', html: 'En rymdsond långt ute i solsystemet kan inte styras i realtid. Radiosignalerna tar flera minuter, ibland timmar, att nå fram, och ibland är kontakten bruten för att sonden vänt sig bort från jorden. Sonden måste därför själv kunna känna igen när något går fel och skydda sig.' },
      { type: 'p', html: 'När datorn ombord upptäcker något oväntat, till exempel en motor som inte beter sig som den ska eller ett värde som ligger utanför det tillåtna, avbryter den det pågående arbetet. Instrument som inte behövs stängs av, solpanelerna riktas mot solen så att batterierna laddas, och antennen riktas så att sonden kan höras från jorden. Det påminner om när en dator startar i felsäkert läge.' },
      { type: 'p', html: 'Sedan får teknikerna på jorden ta reda på vad som hände och skicka nya kommandon. Säkert läge är alltså inget haveri, utan ett tecken på att sonden skyddat sig som den är byggd för. De flesta rymdsonder hamnar där några gånger under sin livstid.' }
    ]
  },
  {
    id: 'ljusgitter',
    term: 'Ljusgitter',
    former: ['ljusgitter', 'ljusgittret', 'ljusgittren'],
    kort: 'Ett regelbundet mönster av ljusa och mörka områden som bildas där laserstrålar möts, och där ultrakalla atomer kan fångas, ibland en och en, som ägg i en äggkartong. Kallas ibland optiskt gitter, men det ordet används oftare om diffraktionsgitter.',
    relaterade: ['kvantgasmikroskop', 'laserkylning', 'bose-einstein-kondensat', 'qubit'],
    body: [
      { type: 'p', html: 'När två laserstrålar möts lägger sig vågorna ovanpå varandra. På vissa ställen samverkar de och ljuset blir starkt, på andra tar de ut varandra och det blir mörkt. Möts strålarna rakt mot varandra uppstår en stående våg, där de ljusa ränderna ligger en halv våglängd isär. Med flera strålar i olika riktningar blir mönstret ett rutnät i två eller tre dimensioner, med några hundra nanometers mellanrum.' },
      { type: 'p', html: 'Ljuset påverkar atomerna. Beroende på ljusets våglängd dras de mot de ljusa fläckarna eller trycks bort mot de mörka. Är atomerna tillräckligt kalla, en liten bråkdel av en grad över absoluta nollpunkten, har de för lite rörelseenergi för att ta sig ur sina gropar, och de blir liggande i mönstret som ägg i en äggkartong. Genom att ändra laserljusets styrka kan forskarna göra groparna djupare eller grundare och styra hur lätt atomerna tunnlar mellan dem.' },
      { type: 'p', html: 'Ljusgitter används för att efterlikna hur elektroner rör sig i ett fast material, i de noggrannaste atomuren och som grund för kvantdatorer där varje atom är en qubit. Ordet gitter används i optiken också om en glasskiva med tätt liggande spår som delar upp ljus i färger. Det är något helt annat, därför kallas fällan för atomer här ljusgitter.' }
    ]
  },
  {
    id: 'kvantgrind',
    term: 'Kvantgrind',
    former: ['kvantgrind', 'kvantgrinden', 'kvantgrindar', 'kvantgrindarna', 'logisk kvantgrind', 'logiska kvantgrindar'],
    kort: 'En räkneoperation i en kvantdator. Den ändrar tillståndet hos en eller några qubitar på ett bestämt sätt, och kvantdatorns program byggs av många sådana operationer efter varandra.',
    relaterade: ['qubit', 'kvantdator', 'kvantsammanflatning', 'superposition'],
    body: [
      { type: 'p', html: 'I en vanlig dator bearbetas bitarna av logiska grindar, små kretsar som till exempel ger utsignalen 1 bara om båda insignalerna är 1. Alla beräkningar, från en miniräknare till en spelkonsol, byggs av sådana grindar, i en modern processor flera miljarder.' },
      { type: 'p', html: 'En kvantgrind gör samma sak med qubitar, men den måste respektera kvantfysiken. En grind på en enda qubit kan till exempel vrida den från 0 till en superposition av 0 och 1. En grind på två qubitar kan ändra den ena qubiten beroende på den andras tillstånd, och det är så qubitar blir sammanflätade. Till skillnad från de flesta vanliga grindar kan en kvantgrind alltid köras baklänges, ingen information får gå förlorad på vägen.' },
      { type: 'p', html: 'Hur bra en kvantdator är beror till stor del på hur ofta grindarna gör rätt. Ett fel på en procent i varje grind låter lite, men efter hundra grindar efter varandra har felen hunnit samlas så mycket att svaret inte går att lita på. Därför jagar forskarna grindar som gör rätt i mer än 99,9&nbsp;procent av fallen, och felrättning som kan laga de fel som ändå blir.' }
    ]
  },
  {
    id: 'klustertillstand',
    term: 'Klustertillstånd',
    former: ['klustertillstånd', 'klustertillståndet', 'klustertillstånden'],
    kort: 'Ett rutnät eller en kedja av qubitar där varje qubit är sammanflätad med sina grannar. Det kan användas som råmaterial i en kvantdator som räknar genom att mäta.',
    relaterade: ['qubit', 'kvantsammanflatning', 'kvantgrind', 'kvantdator'],
    body: [
      { type: 'p', html: 'Tänk dig ett rutat papper där varje ruta är en qubit, och där varje qubit är sammanflätad med sina närmaste grannar. Det är ett klustertillstånd. Man bygger det genom att först sätta alla qubitar i en superposition av 0 och 1 och sedan låta varje par av grannar gå igenom samma kvantgrind, som kopplar ihop dem.' },
      { type: 'p', html: 'Det märkliga är vad man sedan kan göra med det. En vanlig kvantdator räknar genom att låta många grindar verka på qubitarna efter varandra. Med ett klustertillstånd gör man allt sammanflätande först, och räknar sedan bara genom att mäta qubitarna en i taget. Valet av hur varje qubit mäts styr vilken beräkning som utförs, och för varje mätning flyttas informationen ett steg vidare genom rutnätet. Idén lades fram 2001 och kallas mätbaserad eller enkelriktad kvantberäkning, eftersom klustret förbrukas medan man räknar.' },
      { type: 'p', html: 'Fördelen är att den svåra delen, sammanflätningen, kan göras på en gång för alla qubitar, medan resten bara kräver mätningar på en qubit i taget. Klustertillstånd har byggts av ljuspartiklar, joner och atomer, och de används också för att pröva metoder som skyddar beräkningen mot fel.' }
    ]
  },
  {
    id: 'yukawakoppling',
    term: 'Yukawakoppling',
    former: ['yukawakoppling', 'yukawakopplingen', 'yukawakopplingar', 'yukawakopplingarna'],
    kort: 'Ett tal som anger hur starkt en materiepartikel växelverkar med higgsfältet. Ju större talet är, desto tyngre är partikeln.',
    relaterade: ['higgsbosonen', 'standardmodellen', 'partikelgeneration', 'fermion'],
    body: [
      { type: 'p', html: 'Tänk dig att du springer genom en tom sal och sedan genom en sal full av folk. I den fulla salen går det trögare, eftersom du hela tiden stöter på någon. Higgsfältet fyller hela rymden ungefär som folket i salen, och partiklar som växelverkar med det blir tröga, alltså får massa. Liknelsen haltar på flera sätt, men den fångar huvudsaken: hur stor massa en partikel får beror på hur starkt den känner av fältet. Det talet kallas partikelns yukawakoppling, efter den japanske fysikern Hideki Yukawa.' },
      { type: 'p', html: 'Varje kvark och varje laddad lepton har sin egen yukawakoppling, och massan är proportionell mot den. Toppkvarken, den tyngsta kända elementarpartikeln, har en koppling nära 1. Toppkvarkens koppling är ungefär 340&nbsp;000 gånger så stor som elektronens. Teorin säger ingenting om varför talen är just så stora; de är mätvärden som måste stoppas in för hand.' },
      { type: 'p', html: 'Kopplingen avgör också hur ofta higgsbosonen sönderfaller till en viss partikel och dess antipartikel. Sannolikheten växer med kopplingen i kvadrat, alltså med massan i kvadrat. Därför sönderfaller higgsbosonen ofta till tunga bottenkvarkar men mycket sällan till lätta myoner, och nästan aldrig till elektroner. Genom att räkna hur ofta de olika sönderfallen sker kan forskarna kontrollera att massorna verkligen kommer från higgsfältet.' }
    ]
  },
  {
    id: 'partikelgeneration',
    term: 'Partikelgeneration',
    former: ['partikelgeneration', 'partikelgenerationen', 'partikelgenerationer', 'partikelgenerationerna'],
    kort: 'En av de tre familjer som materiens elementarpartiklar är ordnade i. Varje generation är en kopia av den föregående med samma laddningar, men kvarkarna och de laddade leptonerna är tyngre.',
    relaterade: ['standardmodellen', 'kvark', 'lepton', 'yukawakoppling'],
    body: [
      { type: 'p', html: 'Allt omkring dig är byggt av tre sorters elementarpartiklar: uppkvarkar och nedkvarkar, som bildar protoner och neutroner, och elektroner. Tillsammans med elektronneutrinon kallas de den första generationen. Men naturen har gjort två kopior till. Den andra generationen består av charmkvarken, särkvarken, myonen och myonneutrinon, och den tredje av toppkvarken, bottenkvarken, tauleptonen och tauneutrinon.' },
      { type: 'p', html: 'Partiklarna i en högre generation har samma elektriska laddning och påverkas av krafterna på samma sätt som sina motsvarigheter i den första. Det som skiljer är massan. Myonen är ungefär 207&nbsp;gånger så tung som elektronen, och tauleptonen ungefär 17&nbsp;gånger så tung som myonen. De tyngre kvarkarna och laddade leptonerna sönderfaller snabbt till lättare, och därför består vanlig materia bara av den första generationen.' },
      { type: 'p', html: 'Varför det finns just tre generationer vet ingen. Mätningar av hur Z-bosonen sönderfaller visar att det inte finns någon fjärde generation med en lätt neutrino. Inom standardmodellen är det bara kopplingen till higgsfältet som skiljer generationerna åt, och därför är det viktigt att mäta den för alla tre.' }
    ]
  },
  {
    id: 'invariant-massa',
    term: 'Invariant massa',
    former: ['invariant massa', 'invarianta massan', 'invarianta massor', 'invarianta massorna'],
    kort: 'Den massa som ett system av partiklar har tillsammans, uträknad ur deras sammanlagda energi och rörelsemängd. Kom partiklarna från samma sönderfall är den lika med den sönderfallna partikelns massa.',
    relaterade: ['higgsbosonen', 'myon', 'statistisk-signifikans'],
    body: [
      { type: 'p', html: 'När en partikel sönderfaller försvinner den, och kvar blir några nya partiklar som far iväg åt olika håll. Hur kan man i efterhand veta vad det var som sönderföll? Svaret är att energin och rörelsemängden bevaras. Mäter man alla de nya partiklarnas energi och rörelsemängd och lägger ihop dem, kan man räkna baklänges till massan hos det som fanns innan.' },
      { type: 'p', html: 'Den uträknade massan kallas invariant, eftersom den blir densamma vem som än mäter, oavsett hur fort mätaren själv rör sig. Det gör den användbar i partikelacceleratorer, där sönderfallen sker i alla möjliga riktningar och hastigheter. Sambandet kommer från relativitetsteorin: för ett system med den sammanlagda energin <em>E</em> och rörelsemängden <em>p</em> gäller (<em>mc</em><sup>2</sup>)<sup>2</sup>&nbsp;=&nbsp;<em>E</em><sup>2</sup>&nbsp;−&nbsp;(<em>pc</em>)<sup>2</sup>.' },
      { type: 'p', html: 'I praktiken ritar forskarna ett diagram över hur många partikelpar som fått en viss invariant massa. Par från processer där paret kan få vilken massa som helst ger en jämn bakgrund, medan par från samma sorts partikel hopar sig vid den partikelns massa och bildar en topp. Så hittades higgsbosonen 2012, som en topp vid omkring 125&nbsp;GeV/<em>c</em><sup>2</sup>.' }
    ]
  },
  {
    id: 'ytspanning',
    term: 'Ytspänning',
    former: ['ytspänning', 'ytspänningen', 'ytspänningar', 'ytspänningarna'],
    kort: 'En vätskeyta beter sig som ett tunt, spänt membran. Det beror på att molekylerna i vätskan drar i varandra, och det är därför droppar blir runda och kan fastna på ytor.',
    relaterade: ['laplacetryck', 'webers-tal', 'viskositet'],
    body: [
      { type: 'p', html: 'Lägg försiktigt ett gem på en vattenyta, så kan det bli liggande trots att stål är mycket tätare än vatten. Skräddare, de långbenta insekter som springer på dammar, utnyttjar samma sak. Vattenytan beter sig som ett tunt, spänt membran, och den egenskapen kallas ytspänning.' },
      { type: 'p', html: 'Förklaringen finns i molekylerna. Inne i vätskan dras varje molekyl lika mycket åt alla håll av sina grannar. En molekyl i ytan har grannar bara på ena sidan och dras därför inåt. Vätskan strävar efter att göra ytan så liten som möjligt, och därför blir en fritt svävande droppe klotrund: ett klot har minst yta för en given volym. Ytspänningen mäts i newton per meter, alltså kraft per längd av ytans kant. För vatten i rumstemperatur är den omkring 0,072&nbsp;N/m.' },
      { type: 'p', html: 'Kraften från ytspänningen växer med längden på droppens kant, men tyngden växer med volymen. För stora droppar vinner tyngden, och de rinner av. För små droppar vinner ytspänningen, och de kan sitta fast som klister. Det är därför små insekter har svårt att bli av med vätskedroppar, och därför fuktar vatten med diskmedel bättre: diskmedlet sänker ytspänningen.' }
    ]
  },
  {
    id: 'laplacetryck',
    term: 'Laplacetryck',
    former: ['laplacetryck', 'laplacetrycket'],
    kort: 'Tryckskillnaden mellan insidan och utsidan av en krökt vätskeyta, till exempel i en droppe eller en bubbla. Ju mindre droppen är och ju mer krökt ytan är, desto större är tryckskillnaden.',
    relaterade: ['ytspanning'],
    body: [
      { type: 'p', html: 'Blås upp en ballong, så märker du att gummit trycker på luften inuti. Trycket inne i ballongen är högre än utanför. En vätskedroppe fungerar på samma sätt, fast det är ytspänningen som är ”gummit”. Den krökta ytan trycker inåt, och därför är trycket inne i droppen högre än i luften runt omkring. Tryckskillnaden kallas laplacetryck, efter den franske matematikern och fysikern Pierre-Simon de Laplace.' },
      { type: 'p', html: 'För en klotrund droppe med radien <em>r</em> är tryckskillnaden 2<em>γ</em>/<em>r</em>, där <em>γ</em> är ytspänningen. Ju mindre droppen är, desto större blir alltså trycket inuti. En vattendroppe med radien en millimeter har ett övertryck på bara omkring 140&nbsp;Pa, men en droppe med en tusendel så stor radie har tusen gånger högre övertryck.' },
      { type: 'p', html: 'Är en vätskeyta olika mycket krökt på olika ställen blir trycket olika stort där, och då trycks vätskan från det kraftigt krökta stället mot det mindre krökta. Det kan användas för att flytta droppar utan pumpar: växter, fåglar och insekter har former som utnyttjar det, och ingenjörer gör likadant i små kanaler för vätskor.' }
    ]
  },
  {
    id: 'webers-tal',
    term: 'Webers tal',
    former: ['webers tal', 'webertal', 'webertalet'],
    kort: 'Ett tal utan enhet som jämför en droppes tröghet med vätskans ytspänning. Är talet mycket mindre än 1 håller ytspänningen ihop droppen till en kula, är det mycket större än 1 kan droppen deformeras eller slitas sönder.',
    relaterade: ['ytspanning', 'laplacetryck'],
    body: [
      { type: 'p', html: 'När en droppe sätts i rörelse med en knuff, slår i en yta eller skjuts iväg, får den rörelseenergi och kan samtidigt tryckas ihop, sträckas ut eller börja vicka. Ytspänningen strävar efter att dra ihop den till en rund kula igen. Webers tal avgör vilket som vinner: droppens tröghet, som gör att den fortsätter att deformeras, eller ytspänningen, som återställer formen.' },
      { type: 'p', html: 'Talet räknas ut som <em>We</em>&nbsp;=&nbsp;<em>ρ</em>&nbsp;·&nbsp;<em>v</em><sup>2</sup>&nbsp;·&nbsp;<em>D</em>&nbsp;/&nbsp;<em>γ</em>, där <em>ρ</em> är vätskans densitet, <em>v</em> droppens fart, <em>D</em> dess diameter och <em>γ</em> ytspänningen. Alla enheter tar ut varandra, så talet saknar enhet. En stor droppe som rör sig snabbt får ett stort webertal, en liten och långsam droppe ett litet.' },
      { type: 'p', html: 'Talet används överallt där droppar och strålar förekommer: i bläckstråleskrivare, i bränsleinsprutning i motorer, när regndroppar slår mot marken och när forskare studerar hur djur och växter skjuter iväg vätska. Det har fått sitt namn efter den tyske ingenjören Moritz Weber.' }
    ]
  },
  {
    id: 'resilin',
    term: 'Resilin',
    former: ['resilin', 'resilinet'],
    kort: 'Ett gummiliknande protein hos insekter. Det kan töjas ut och studsa tillbaka nästan utan att förlora energi, och insekter använder det som fjäder i vingar, ben och munverktyg.',
    relaterade: [],
    body: [
      { type: 'p', html: 'Insekternas skal är hårt och stelt, men på vissa ställen behöver kroppen vara fjädrande. Där finns resilin, ett protein som beter sig ungefär som ett mycket bra gummi. Det kan töjas ut eller tryckas ihop och sedan återta sin form, och nästan all energi som lagrades när det formades om kommer tillbaka.' },
      { type: 'p', html: 'Det gör resilin användbart som fjäder. En loppa spänner långsamt ett resilinparti med sina muskler och släpper sedan loss energin på en gång, och då går hoppet mycket fortare än musklerna själva kunde ha klarat. Samma princip, att spänna långsamt och släppa snabbt, finns i en pilbåge och en katapult. Resilin finns också i insekters vingfästen, där det hjälper till att hålla vingslagen igång.' },
      { type: 'p', html: 'Materialforskare har försökt framställa resilin på konstgjord väg, eftersom ett så elastiskt material skulle kunna användas till exempel i medicinska implantat.' }
    ]
  },
  {
    id: 'metallicitet',
    term: 'Metallicitet',
    former: ['metallicitet', 'metalliciteten', 'metalliciteter', 'metallrik', 'metallrika', 'metallrikaste', 'metallfattig', 'metallfattiga'],
    kort: 'Hur stor del av en stjärna som består av grundämnen tyngre än väte och helium. Astronomer kallar alla sådana ämnen för metaller, även kol och syre.',
    relaterade: ['klotformig-stjarnhop', 'vintergatan', 'stjarnbildningsutbrott'],
    body: [
      { type: 'p', html: 'Strax efter big bang fanns nästan bara väte och helium. Nästan alla tyngre grundämnen, som kol, syre, kisel och järn, har bildats senare: i stjärnornas inre, när stjärnor exploderar och när neutronstjärnor krockar. De sprids ut i rymden när stjärnor exploderar eller blåser bort sina yttre lager. Astronomer slår ihop alla dessa ämnen till en grupp och kallar dem ”metaller”, fast en kemist bara skulle kalla en del av dem det. Metalliciteten säger hur mycket av en stjärna som består av metaller i den betydelsen.' },
      { type: 'p', html: 'Metalliciteten mäts i stjärnans ljus. Varje grundämne absorberar ljus vid sina egna våglängder, och mörka linjer i stjärnans spektrum visar hur mycket som finns. Oftast jämför man järnhalten med solens och anger den som en logaritm, [Fe/H]. Värdet 0 betyder samma järnhalt som solen, −1 en tiondel och −2 en hundradel.' },
      { type: 'p', html: 'Eftersom varje generation stjärnor lämnar efter sig lite mer metaller i gasen, föds nya stjärnor oftast med högre metallicitet än gamla. Metalliciteten fungerar därför som en grov klocka. De mest metallfattiga stjärnor som hittats i Vintergatan har mindre än en tiotusendel av solens järnhalt. Klockan går dock olika fort i olika galaxer: i en liten galax bildas stjärnor långsammare, så där kan en stjärna vara lika gammal som en stjärna i Vintergatan men ha lägre metallicitet.' }
    ]
  },
  {
    id: 'stjarnbildningsutbrott',
    term: 'Stjärnbildningsutbrott',
    former: ['stjärnbildningsutbrott', 'stjärnbildningsutbrottet', 'stjärnbildningsutbrotten'],
    kort: 'En kort period då en galax bildar nya stjärnor mycket snabbare än vanligt, ofta för att gasen pressats ihop när två galaxer krockat.',
    relaterade: ['metallicitet', 'klotformig-stjarnhop', 'vintergatan'],
    body: [
      { type: 'p', html: 'Stjärnor föds i kalla moln av gas och stoft. Om ett moln blir tillräckligt tätt drar gravitationen ihop det, och i de tätaste klumparna blir trycket och temperaturen så höga att fusion tänds. I en lugn galax som Vintergatan bildas i dag varje år nya stjärnor med en sammanlagd massa av ett par solmassor.' },
      { type: 'p', html: 'När två gasrika galaxer krockar ändras det. Gasmolnen kolliderar, förlorar rörelse och samlas mot galaxernas centrum, och gasen pressas ihop. Då kan stjärnbildningen öka tiofalt eller mer under någon eller några hundra miljoner år, vilket är kort i en galax liv. Det kallas ett stjärnbildningsutbrott, på engelska <em>starburst</em>. Galaxer mitt i ett sådant utbrott lyser starkt av unga, heta stjärnor och av stoft som värms av dem.' },
      { type: 'p', html: 'Utbrott i Vintergatans förflutna är svåra att se, eftersom åldern på enskilda gamla stjärnor sällan går att bestämma bättre än på tio procent när. Klotformiga stjärnhopar hjälper, eftersom alla stjärnor i en hop föddes samtidigt och hopens ålder därför går att mäta noggrannare. Föds flera hopar på en gång avslöjar de att ett utbrott har ägt rum.' }
    ]
  },
  {
    id: 'dynamisk-friktion',
    term: 'Dynamisk friktion',
    former: ['dynamisk friktion', 'dynamiska friktionen'],
    kort: 'Att en tung kropp som rör sig genom ett hav av stjärnor eller mörk materia bromsas, eftersom dess gravitation drar ihop materia bakom den som sedan drar den bakåt.',
    relaterade: ['stjarnbildningsutbrott', 'klotformig-stjarnhop', 'mork-materia'],
    body: [
      { type: 'p', html: 'Vanlig friktion uppstår när två ytor gnider mot varandra. Dynamisk friktion har inget med ytor att göra. Tänk dig en tung båt som glider fram genom ett fält av flytande bollar som dras mot båten. När båten har passerat har bollarna hunnit samlas i ett tätare stråk bakom den, och det stråket drar i båten bakåt. I rymden är det gravitationen som drar, och bollarna är stjärnor, gas och mörk materia.' },
      { type: 'p', html: 'Ju tyngre kroppen är, desto mer materia samlar den bakom sig och desto starkare bromsas den. En liten galax eller en tung stjärnhop som kretsar kring en större galax förlorar därför energi och sjunker gradvis in mot centrum, ungefär som en satellit i en låg bana som bromsas av atmosfären. En lätt stjärna märker nästan ingenting.' },
      { type: 'p', html: 'Effekten räknades ut av astrofysikern Subrahmanyan Chandrasekhar på 1940-talet. Den förklarar varför stora galaxer till slut slukar sina små följeslagare, och varför supermassiva svarta hål i två galaxer som slås ihop kan sjunka in mot den nya galaxens mitt och mötas där.' }
    ]
  },
  {
    id: 'forkastning',
    term: 'Förkastning',
    former: ['förkastning', 'förkastningen', 'förkastningar', 'förkastningarna', 'förkastningszon', 'förkastningszonen', 'förkastningszoner', 'förkastningslinje', 'förkastningslinjen', 'futagawaförkastningen'],
    kort: 'En spricka i berggrunden där de två sidorna har förskjutits i förhållande till varandra. När sidorna plötsligt glider i förhållande till varandra uppstår ett jordskalv.',
    relaterade: ['p-vag', 's-vag', 'rayleighvag'],
    body: [
      { type: 'p', html: 'Jordskorpan är inte ett helt stycke utan genomkorsad av sprickor. Längs en del av dem har berget på ena sidan flyttat sig i förhållande till berget på den andra, ibland några centimeter, ibland många kilometer under miljontals år. En sådan spricka kallas en förkastning. Ofta är det inte en enda spricka utan ett helt stråk av dem, en förkastningszon.' },
      { type: 'p', html: 'Sidorna glider sällan jämnt. Friktionen hindrar dem från att glida medan krafterna från jordskorpans rörelser byggs upp, ungefär som när man försöker skjuta en tung byrå över ett golv: först händer ingenting, sedan rycker den plötsligt iväg. När spänningen i berget blir större än vad friktionen klarar glider sidorna på några sekunder, och en del av energin som lagrats i det spända berget sänds ut som vågor. Resten blir främst värme. Det är ett jordskalv.' },
      { type: 'p', html: 'Förkastningar delas in efter hur sidorna rör sig. Ibland glider sidorna förbi varandra vågrätt, som San Andreas-förkastningen i Kalifornien. Vid en normalförkastning dras berget isär och ena sidan sjunker, och vid en omvänd förkastning pressas berget ihop och ena sidan skjuts upp över den andra. Många förkastningar rör sig på flera sätt samtidigt, både i sidled och i höjdled. Vid kraftiga skalv kan brottet nå ända upp till markytan, och då syns förkastningen som en ny kant eller spricka i landskapet.' }
    ]
  },
  {
    id: 'p-vag',
    term: 'P-våg',
    former: ['p-våg', 'p-vågen', 'p-vågor', 'p-vågorna'],
    kort: 'Den snabbaste av jordskalvens vågor. Den är en tryckvåg där berget pressas ihop och dras isär i samma riktning som vågen färdas, precis som luften i en ljudvåg.',
    relaterade: ['s-vag', 'forkastning', 'rayleighvag'],
    body: [
      { type: 'p', html: 'När berget brister vid ett jordskalv sänds vågor ut åt alla håll genom jorden. De första som når fram till en mätstation är P-vågorna. Bokstaven P kommer av latinets <em>primae</em>, de första. I en P-våg pressas berget ihop och dras isär om vartannat, och rörelsen sker i samma riktning som vågen färdas. Det är en longitudinell våg, av samma slag som en ljudvåg i luft eller en puls som skickas längs en hoptryckt spiralfjäder.' },
      { type: 'p', html: 'P-vågor kan färdas genom både fast berg, vätskor och gaser, eftersom alla ämnen trycker tillbaka när de pressas ihop. I jordskorpans berg rör de sig med omkring 6&nbsp;kilometer per sekund, ungefär sjutton gånger fortare än ljudet i luft. När P-vågen når markytan kan en del av den till och med höras som ett muller strax innan skakningen.' },
      { type: 'p', html: 'Att P-vågen kommer först utnyttjas i varningssystem för jordskalv. Mätstationer nära skalvet registrerar den, och en varning kan skickas ut några sekunder innan de kraftigare vågorna når längre bort. Sekunderna räcker till att börja bromsa tåg, stoppa hissar och söka skydd under ett bord.' }
    ]
  },
  {
    id: 's-vag',
    term: 'S-våg',
    former: ['s-våg', 's-vågen', 's-vågor', 's-vågorna'],
    kort: 'Den våg från ett jordskalv som kommer fram näst efter P-vågen. Berget svänger vinkelrätt mot den riktning vågen färdas.',
    relaterade: ['p-vag', 'forkastning', 'rayleighvag'],
    body: [
      { type: 'p', html: 'Efter P-vågen kommer S-vågen, som har fått sin bokstav av latinets <em>secundae</em>, de andra. I en S-våg pressas berget inte ihop. I stället förskjuts varje bit av berget fram och tillbaka vinkelrätt mot vågens riktning, ungefär som när man skakar ena änden av ett rep upp och ned och en puls vandrar längs repet. Det är en transversell våg.' },
      { type: 'p', html: 'En S-våg kräver att materialet håller emot när det skjuvas, alltså när ena skiktet förskjuts i förhållande till skiktet bredvid. Det gör fast berg, men inte en vätska. S-vågor kan därför inte gå genom jordens flytande yttre kärna, och just den upptäckten var en av de viktigaste ledtrådarna till att kärnan är flytande. I berget färdas S-vågorna med knappt 60&nbsp;procent av P-vågornas fart, i lösa avlagringar betydligt långsammare än så.' },
      { type: 'p', html: 'Tidsskillnaden mellan P-vågen och S-vågen används för att räkna ut hur långt bort ett skalv inträffade: ju längre vågorna har färdats, desto mer hinner den snabbare P-vågen dra ifrån. Med avståndet från tre eller fler stationer går det att bestämma var skalvet skedde. S-vågorna ger dessutom ofta kraftigare skakningar än P-vågorna.' }
    ]
  },
  {
    id: 'monostabil',
    term: 'Monostabil',
    former: ['monostabil', 'monostabila', 'monostabilt', 'monostabilitet', 'monostabiliteten'],
    kort: 'En kropp som bara kan ligga still i ett enda läge. Lägger man den på något annat sätt välter eller rullar den av sig själv tills den hamnat där.',
    relaterade: ['platonska-kroppar', 'gomboc', 'masscentrum'],
    body: [
      { type: 'p', html: 'De flesta föremål kan ligga still på flera sätt. En bok kan ligga platt eller stå på kanten, och en tärning blir liggande på vilken av sina sex sidor som helst. En monostabil kropp har bara ett enda stabilt läge. Ett välkänt exempel är leksaksfiguren med rund botten och en tung vikt längst ned, som alltid reser sig när man knuffar omkull den.' },
      { type: 'p', html: 'Det som avgör saken är tyngdpunkten. Ett föremål ligger still om lodlinjen rakt ned från tyngdpunkten går genom den yta som föremålet vilar på. Hamnar lodlinjen utanför kanten vrider tyngdkraften föremålet över kanten, och det faller till ett nytt läge där tyngdpunkten ligger lägre. En monostabil kropp är formad, eller har vikten placerad, så att det bara finns ett enda läge där den ligger stabilt. Från alla andra lägen leder rörelsen dit, så kroppen hittar rätt utan att någon behöver hjälpa till.' },
      { type: 'p', html: 'Egenskapen är användbar inom tekniken. En landare som sätts ned på en annan himlakropp behöver hamna rätt upp av sig själv. Vissa sköldpaddor har skal med en form som gör det lättare för dem att vända sig om de hamnat på rygg. Matematiskt är frågan svår: det är fortfarande okänt hur få plana sidor en monostabil kropp av homogent material kan ha.' }
    ]
  },
  {
    id: 'platonska-kroppar',
    term: 'Platonska kroppar',
    former: ['platonska kroppar', 'platonska kropparna', 'platonsk kropp', 'platonska kroppen'],
    kort: 'De fem konvexa kroppar där alla sidor är likadana regelbundna månghörningar och lika många sidor möts i varje hörn: tetraedern, kuben, oktaedern, dodekaedern och ikosaedern.',
    relaterade: ['monostabil'],
    body: [
      { type: 'p', html: 'En tärning är en kub: sex kvadrater som möts tre och tre i varje hörn. Kuben är en av de platonska kropparna. De andra är tetraedern med fyra liksidiga trianglar, oktaedern med åtta, ikosaedern med tjugo och dodekaedern med tolv regelbundna femhörningar. Rollspelstärningar finns i alla fem formerna.' },
      { type: 'p', html: 'Det finns bara fem, och det går att förstå varför. I ett hörn måste minst tre sidor mötas, och vinklarna i hörnet måste tillsammans bli mindre än 360°. Blir summan exakt 360° ligger sidorna platt, och blir den större går hörnet inte att vika ihop. Liksidiga trianglar har vinklar på 60°, så tre, fyra eller fem av dem får plats i ett hörn, men inte sex. Kvadraternas 90° tillåter bara tre, och femhörningarnas 108° också bara tre. Sexhörningar har 120°, så tre av dem blir redan 360°, och månghörningar med fler hörn har ännu större vinklar. Det ger exakt fem möjligheter.' },
      { type: 'p', html: 'Kropparna har fått namn efter den grekiske filosofen Platon, som kopplade fyra av dem till de fyra element man då trodde att världen var byggd av, och den femte, dodekaedern, till hela världsalltet. I naturen dyker formerna upp i kristaller, i vissa virus som har formen av en ikosaeder och i molekyler. Kolatomen binder till exempel ofta fyra grannar som sitter i hörnen av en tetraeder.' }
    ]
  },
  {
    id: 'gomboc',
    term: 'Gömböc',
    former: ['gömböc', 'gömböcen', 'gömböcer'],
    kort: 'En kropp av helt homogent material som ändå bara har ett stabilt läge. Hur man än lägger den rullar den tillbaka till samma ställning.',
    relaterade: ['monostabil'],
    body: [
      { type: 'p', html: 'En leksak som alltid reser sig har oftast en tung vikt i botten. Gömböcen klarar samma sak utan någon vikt: den är gjord av ett och samma material rakt igenom, och det är bara formen som gör jobbet. Den liknar ett ägg med en spetsig topp och mjukt böjda kanter, och lagd på ett bord vaggar och rullar den alltid tillbaka till samma läge.' },
      { type: 'p', html: 'En gömböc har exakt ett stabilt och exakt ett instabilt jämviktsläge. Det stabila är det läge den hamnar i. Det instabila är när den balanserar på toppen, där minsta knuff får den att falla. Länge var det oklart om en sådan kropp ens kunde finnas, men 2006 presenterade de ungerska forskarna Gábor Domokos och Péter Várkonyi en. Formen måste vara mycket exakt: en liten avvikelse ger fler jämviktslägen.' },
      { type: 'p', html: 'Gömböcens form påminner om skalet hos vissa sköldpaddor, som kan vända sig när de hamnat på rygg. I Budapest står en gömböc som stor staty.' }
    ]
  },
  {
    id: 'epr-styrning',
    term: 'EPR-styrning',
    former: ['epr-styrning', 'epr-styrningen', 'kvantstyrning', 'kvantstyrningen', 'styrningstest', 'styrningstestet', 'styrningstester'],
    kort: 'När två partiklar är sammanflätade kan den som mäter på den ena påverka vilka tillstånd den andra hamnar i, på ett sätt som inte går att förklara med att partiklarna haft bestämda egenskaper från början. Det kan visas med ett test där bara den ena parten behöver lita på sin egen mätutrustning.',
    relaterade: ['kvantsammanflatning', 'bells-olikhet', 'detektionskryphal', 'polarisation'],
    body: [
      { type: 'p', html: 'Tänk dig två fotoner som skapats tillsammans och är sammanflätade. Alice får den ena och Bob den andra. Alice kan välja mellan olika sätt att mäta sin foton, till exempel olika riktningar för polarisationen. Beroende på vilket sätt hon väljer hamnar Bobs foton i olika uppsättningar av tillstånd. Det kallas styrning: Alice styr, på avstånd, vilka tillstånd Bobs foton kan befinna sig i.' },
      { type: 'p', html: 'Alice kan ändå inte skicka meddelanden till Bob på det här sättet. Tittar Bob bara på sina egna mätresultat ser de likadana ut, vad Alice än gör. Först när de två jämför sina listor efteråt syns det att resultaten hänger ihop på ett sätt som ingen förklaring med vanliga, förutbestämda egenskaper kan ge. Ordet styrning kommer från Erwin Schrödinger, som använde det 1935 i ett svar på Einstein, Podolsky och Rosens berömda artikel om sammanflätade partiklar. Därav namnet EPR-styrning.' },
      { type: 'p', html: 'Det praktiska med ett styrningstest är att bara Bob behöver lita på sin utrustning. Klarar resultaten testet vet han att fotonerna verkligen var sammanflätade, även om Alice skulle försöka lura honom. Det gör styrning användbar när man vill dela hemliga krypteringsnycklar eller ta fram äkta slumptal med någon vars utrustning man inte kan kontrollera, till exempel på en satellit.' }
    ]
  },
  {
    id: 'detektionskryphal',
    term: 'Detektionskryphål',
    former: ['detektionskryphålet', 'detektionskryphål', 'detektionskryphålen'],
    kort: 'Möjligheten att resultatet i ett kvanttest beror på att bara en del av partiklarna registreras. De som missas kan ha fallit bort på ett sätt som får resultatet att se kvantmekaniskt ut, genom fusk eller av naturliga skäl. Kryphålet stängs med detektorer som fångar tillräckligt stor andel av partiklarna.',
    relaterade: ['epr-styrning', 'bells-olikhet', 'kvantsammanflatning'],
    body: [
      { type: 'p', html: 'Inga detektorer är perfekta. När man skickar fotoner genom fibrer, linser och stråldelare försvinner en del på vägen, och en del detektorer reagerar inte på alla fotoner som träffar dem. I de flesta försök är det bara ett irritationsmoment. Men i tester som ska bevisa att två partiklar är sammanflätade blir det ett allvarligt problem.' },
      { type: 'p', html: 'Tänk dig någon som vill lura ett sådant test. Hon får säga ”jag missade fotonen” när hon vill. Då kan hon i förväg gissa vilken mätning hon kommer att bli ombedd att göra, och bara rapportera ett resultat när gissningen var rätt. Resten skyller hon på detektorn. De resultat som blir kvar kan då se ut precis som om partiklarna vore sammanflätade, fast de inte är det. Det kallas detektionskryphålet, eftersom fusket gömmer sig i de missade partiklarna.' },
      { type: 'p', html: 'För att stänga kryphålet måste detektorerna fånga en tillräckligt stor andel av partiklarna, så stor att fusk med gissningar inte längre går ihop. Hur stor andelen måste vara beror på testet. I ett styrningstest, där bara den ena parten inte är betrodd, går gränsen vid hälften av partiklarna när den parten har två mätningar att välja mellan, eftersom en gissning blir rätt ungefär varannan gång. I det enklaste belltestet, där ingen är betrodd, krävs mer än två tredjedelar. Försök med supraledande detektorer, som kan fånga över nio av tio fotoner, har gjort det möjligt att stänga kryphålet.' }
    ]
  },
  {
    id: 'tribologi',
    term: 'Tribologi',
    former: ['tribologi', 'tribologin', 'tribolog', 'tribologen', 'tribologer', 'tribologerna'],
    kort: 'Läran om vad som händer när ytor glider eller rullar mot varandra: friktion, slitage och smörjning. Den förklarar allt från varför is är hal till hur länge ett kullager håller.',
    relaterade: ['verklig-kontaktarea', 'triboelektricitet'],
    body: [
      { type: 'p', html: 'Varje gång du går, cyklar eller bromsar bilen är det tribologi som avgör hur det går. Ordet kommer från grekiskans <em>tribein</em>, att gnida. Tribologin handlar om tre saker som hänger ihop: friktionen, alltså kraften som motverkar att ytorna glider, slitaget, alltså hur material nöts bort, och smörjningen, alltså hur man med olja, fett eller vatten kan minska båda.' },
      { type: 'p', html: 'Det låter enkelt, men friktion är svår att förutsäga. I skolan räknar man med att friktionskraften är friktionstalet gånger normalkraften, och friktionstalet slår man upp i en tabell. I verkligheten beror det på hur ytorna ser ut på mycket liten skala, på temperaturen, på fukten i luften och ibland på elektriska laddningar som bildas när ytorna gnids mot varandra. Därför mäter tribologer friktion i noga kontrollerade försök och tittar på ytorna med mikroskop som ser detaljer mindre än en tusendels millimeter.' },
      { type: 'p', html: 'Kunskapen har stor betydelse i samhället. En stor del av den energi som går åt i bilar och maskiner försvinner som värme i friktion, och slitage gör att delar måste bytas. Samtidigt behövs friktion: utan den skulle däck, skosulor och bromsar inte fungera. Tribologi används för att konstruera allt från konstgjorda höftleder till skidor och de maskiner som tillverkar datorchip.' }
    ]
  },
  {
    id: 'verklig-kontaktarea',
    term: 'Verklig kontaktarea',
    former: ['verklig kontaktarea', 'verkliga kontaktarean', 'verklig kontaktyta', 'verkliga kontaktytan'],
    kort: 'Den del av två ytor som faktiskt rör vid varandra. Den är oftast mycket mindre än den yta man ser, eftersom även släta ytor bara nuddar varandra i små toppar.',
    relaterade: ['tribologi'],
    body: [
      { type: 'p', html: 'Ställ en bok på ett bord. Det ser ut som om hela bokens undersida ligger mot bordet, men så är det inte. Båda ytorna är fulla av små kullar och dalar, så små att man inte ser dem, och det är bara de högsta topparna som faktiskt nuddar varandra. Den sammanlagda arean av alla dessa beröringspunkter kallas den verkliga kontaktarean, och den kan vara bara en liten bråkdel av den yta man ser.' },
      { type: 'p', html: 'Den verkliga kontaktarean förklarar en gammal iakttagelse om friktion: friktionskraften beror på hur hårt ytorna pressas ihop, men knappt på hur stor yta som ligger an. Friktionen uppstår i kontaktpunkterna och växer med den verkliga kontaktarean. Trycker man hårdare plattas topparna till, fler toppar kommer i kontakt och den verkliga kontaktarean växer i takt med kraften. En liten och en stor kloss av samma material med samma tyngd får därför ungefär lika stor verklig kontaktarea, och samma friktion.' },
      { type: 'p', html: 'Att mäta den verkliga kontaktarean är svårt, eftersom den gömmer sig mellan två ytor. Ett sätt är att göra den ena ytan av glas och belägga den med färgmolekyler som lyser mycket starkare där de kläms fast mellan ytorna. Med ett känsligt mikroskop kan man då se kontaktpunkterna som lysande fläckar och mäta deras area.' }
    ]
  },
  {
    id: 'atomkraftmikroskop',
    term: 'Atomkraftmikroskop',
    former: ['atomkraftmikroskop', 'atomkraftmikroskopet', 'atomkraftmikroskopen', 'atomkraftsmikroskop', 'atomkraftsmikroskopet'],
    kort: 'Ett mikroskop som inte bildar sin bild med ljus utan känner sig fram över en yta med en mycket vass nål. Det kan mäta höjdskillnader mindre än en miljondels millimeter.',
    relaterade: ['verklig-kontaktarea'],
    body: [
      { type: 'p', html: 'Tänk dig att du blundar och för fingret över en yta för att känna hur den ser ut. Ett atomkraftmikroskop gör samma sak, men med en nål vars spets bara är några miljondels millimeter bred. Nålen sitter längst ut på en tunn, böjlig arm som bara är några tiondels millimeter lång. När nålen förs fram och tillbaka över provet böjs armen upp och ner efter ytans kullar och dalar.' },
      { type: 'p', html: 'För att mäta hur mycket armen böjs riktas en laserstråle mot dess baksida. Den reflekterade strålen träffar en ljuskänslig detektor, och minsta böjning av armen flyttar ljusfläcken. Rad för rad byggs på så sätt en karta av ytans höjd. Ofta får armen svänga upp och ner medan den förs över ytan, så att nålen bara knackar lätt på provet i stället för att skrapa på det.' },
      { type: 'p', html: 'Eftersom bilden inte bildas med ljus begränsas mikroskopet inte av ljusets våglängd. Det kan avbilda enskilda molekyler, proteiner och virus och mäta ytors ojämnhet ned till bråkdelar av en nanometer. Det används för att undersöka allt från halvledarchip och glas till levande celler.' }
    ]
  },
  {
    id: 'maskininlarning',
    term: 'Maskininlärning',
    former: ['maskininlärning', 'maskininlärningen', 'maskininlärningsmetod', 'maskininlärningsmetoden', 'maskininlärningsmetoder', 'maskininlärningsmodell', 'maskininlärningsmodellen', 'maskininlärningsmodeller', 'slumpskog', 'slumpskogen', 'slumpskogar', 'beslutsträd', 'beslutsträdet', 'beslutsträden'],
    kort: 'Datorprogram som hittar mönster i data genom att tränas på många exempel där svaret redan är känt, i stället för att följa regler som någon skrivit för hand.',
    relaterade: ['neuralt-natverk'],
    body: [
      { type: 'p', html: 'Tänk dig att du ska lära en dator att avgöra om en frukt är ett äpple eller ett päron. Du kan försöka skriva regler om färg, form och vikt, men snart hittar du undantag. Med maskininlärning gör man i stället tvärtom: datorn får mätvärden för tusentals frukter där svaret redan är känt, och programmet letar själv fram de mönster som skiljer dem åt. Sedan prövas det på frukter som det aldrig har sett, för att se hur ofta det gissar rätt.' },
      { type: 'p', html: 'Det finns många sorters maskininlärning. Ett beslutsträd är en serie ja-eller-nej-frågor, ungefär som leken Tjugo frågor: är frukten tyngre än 150&nbsp;gram? Är den grön? En slumpskog består av hundratals sådana träd, där varje träd har tränats på ett slumpvis urval av exemplen och egenskaperna. Träden röstar, och majoriteten avgör. Fördelen är att man i efterhand kan se vilka egenskaper som betydde mest för svaret. Neurala nätverk är en annan sort, som ofta gissar bättre men är svårare att tolka.' },
      { type: 'p', html: 'Inom fysiken används maskininlärning för att sortera mätdata från partikeldetektorer och teleskop och för att leta efter nya material. Men en modell hittar samband, inte orsaker. Att två saker ofta förekommer tillsammans betyder inte att den ena orsakar den andra, och en modell som tränats på skeva exempel lär sig skeva svar. Därför måste resultaten prövas med riktiga försök.' }
    ]
  },
  {
    id: 'luktreceptor',
    term: 'Luktreceptor',
    former: ['luktreceptor', 'luktreceptorn', 'luktreceptorer', 'luktreceptorerna'],
    kort: 'Ett protein i ytan på nervcellerna i näsan som reagerar när en doftmolekyl fäster vid det. Människan har omkring 400 olika sorter.',
    relaterade: ['maskininlarning'],
    body: [
      { type: 'p', html: 'Högst upp i näshålan finns ett litet område, ungefär lika stort som ett frimärke, med flera miljoner nervceller. I varje nervcells yta sitter proteiner som kallas luktreceptorer. När en doftmolekyl följer med luften in och fäster vid en receptor ändrar receptorn form, och det sätter i gång en kedja av kemiska reaktioner som till slut skickar en elektrisk signal till hjärnan.' },
      { type: 'p', html: 'Människan har omkring 400 fungerande sorter av luktreceptorer, och varje nervcell har bara en sort. Ändå kan vi skilja på väldigt många fler dofter än 400. Det beror på att varje receptor reagerar på flera olika doftämnen, och att varje doftämne får flera olika receptorer att reagera. Hjärnan läser av mönstret av vilka receptorer som är aktiva, ungefär som ett ord byggs av en kombination av bokstäver.' },
      { type: 'p', html: 'Generna för luktreceptorerna hittades 1991 av Richard Axel och Linda Buck, som fick Nobelpriset i fysiologi eller medicin 2004 för upptäckten av luktreceptorerna och för hur luktsinnet är organiserat. Fortfarande vet man bara för en liten del av receptorerna vilka doftämnen de reagerar på. Det är också omstritt vad receptorn egentligen känner av: om det bara är molekylens form, eller om även hur molekylen svänger och hur elektronerna är fördelade spelar roll.' }
    ]
  },
  {
    id: 'tathetsfunktionalteori',
    term: 'Täthetsfunktionalteori',
    former: ['täthetsfunktionalteori', 'täthetsfunktionalteorin', 'täthetsfunktionalberäkning', 'täthetsfunktionalberäkningar', 'täthetsfunktionalberäkningarna'],
    kort: 'En kvantmekanisk beräkningsmetod som räknar ut hur elektronerna fördelar sig i en molekyl eller ett material, och därmed dess form, energi och egenskaper.',
    relaterade: ['kvantmekanik', 'molekylorbital'],
    body: [
      { type: 'p', html: 'Allt som en molekyl gör, hur den ser ut, hur stark den är och hur den reagerar med andra ämnen, bestäms av dess elektroner. I princip går det att räkna ut med kvantmekanikens ekvationer. Problemet är att varje elektron påverkar alla andra. Redan med några tiotal elektroner blir en exakt räkning, där man håller reda på hur alla elektronerna rör sig samtidigt, så stor att ingen dator i världen skulle hinna med den.' },
      { type: 'p', html: 'Täthetsfunktionalteorin löser det med ett knep. I stället för att hålla reda på varje elektron räknar man bara på elektrontätheten: hur mycket elektron det finns i varje punkt i rummet. Det har visats att molekylens lägsta energi i princip kan bestämmas enbart ur tätheten. Det gör beräkningarna enormt mycket enklare. Priset är att en del av elektronernas samspel måste uppskattas med ungefärliga formler, och olika formler ger lite olika svar.' },
      { type: 'p', html: 'Metoden används i dag för att räkna fram egenskaper hos allt från läkemedel till nya material för batterier och solceller. Med den kan man till exempel hitta den form som ger molekylen lägst energi och räkna ut hur dess atomer svänger. Walter Kohn fick Nobelpriset i kemi 1998 för att ha utvecklat metoden.' }
    ]
  },
  {
    id: 'synaps',
    term: 'Synaps',
    former: ['synaps', 'synapsen', 'synapser', 'synapserna'],
    kort: 'Kontaktstället mellan två nervceller, där en signal går över från den ena till den andra. Synapser som används ofta blir starkare, och det är en av grunderna för att vi kan lära oss och minnas.',
    relaterade: ['neuralt-natverk'],
    body: [
      { type: 'p', html: 'Hjärnan består av omkring 86&nbsp;miljarder nervceller. Varje nervcell har långa utskott som når fram till andra nervceller, och där de möts finns en synaps. Nervcellerna sitter oftast inte ihop där, utan det finns en mycket smal spalt mellan dem. När en elektrisk signal når fram till spalten släpper den första cellen ut små mängder signalämnen som tar sig över till nästa cell och kan få den att skicka en egen signal vidare.' },
      { type: 'p', html: 'Synapserna är inte lika starka. Vissa för signalen vidare lätt, andra knappt alls, och styrkan kan ändras. Används en koppling ofta blir den starkare, och kopplingar som sällan används blir svagare. Hur mycket en synaps förändras beror på hur aktiva de två nervcellerna på var sin sida är i förhållande till varandra, till exempel vilken av dem som skickar sin signal först. På det sättet sparas erfarenheter i hjärnan som ett mönster av starka och svaga kopplingar.' },
      { type: 'p', html: 'Idén har lånats av datavetenskapen. I ett neuralt nätverk motsvaras synapserna av tal, vikter, som ändras när nätverket tränas. Forskare har också försökt bygga fysiska föremål som fungerar på liknande sätt, till exempel elektriska komponenter vars motstånd ändras med strömmen som gått igenom dem och fjädrar vars styvhet ändras när de skakas.' }
    ]
  },
  {
    id: 'oovervakad-inlarning',
    term: 'Oövervakad inlärning',
    former: ['oövervakad inlärning', 'oövervakade inlärningen', 'oövervakad maskininlärning'],
    kort: 'När ett system lär sig hitta mönster i data utan att någon talar om vilka svar som är rätt. Systemet får bara själva datan och måste upptäcka strukturen på egen hand.',
    relaterade: ['maskininlarning', 'neuralt-natverk'],
    body: [
      { type: 'p', html: 'Tänk dig att du får en hög med tusen fotografier av djur, utan några namn på. Ingen har sagt vilka som är katter och vilka som är hundar. Ändå skulle du snart kunna sortera dem i högar efter vad som liknar vad. Det är oövervakad inlärning: att hitta grupper och samband i något utan facit.' },
      { type: 'p', html: 'Motsatsen kallas övervakad inlärning. Där får systemet både exemplen och de rätta svaren, till exempel tusen bilder som var och en är märkt katt eller hund, och lär sig genom att jämföra sina gissningar med svaren. Det fungerar bra, men kräver att någon först har märkt alla exempel. Oövervakad inlärning klarar sig utan det och används för att hitta mönster som ingen visste fanns, till exempel grupper av stjärnor med liknande rörelser eller kunder med liknande köpvanor.' },
      { type: 'p', html: 'Levande varelser lär sig ofta på det här sättet: de anpassar sig efter det de utsätts för utan att någon rättar dem. Därför försöker forskare också bygga material och mekanismer som lär sig oövervakat, genom att deras egenskaper ändras av sig själva efter de krafter och signaler som omgivningen ger.' }
    ]
  },
  {
    id: 'verkningstvarsnitt',
    term: 'Verkningstvärsnitt',
    former: ['verkningstvärsnitt', 'verkningstvärsnittet', 'verkningstvärsnitten'],
    kort: 'Ett mått på hur sannolikt det är att en partikel reagerar med en annan när den passerar. Det anges som en tänkt träffyta: ju större yta, desto lättare är det att träffa.',
    relaterade: ['neutrino', 'statistisk-signifikans'],
    body: [
      { type: 'p', html: 'Tänk dig att du kastar små kulor i blindo mot en vägg där det hänger några tavlor. Hur ofta du träffar en tavla beror på hur stor yta tavlorna täcker. Fysiker beskriver sannolikheten att en partikel ska reagera med en atomkärna på samma sätt: de låtsas att kärnan har en träffyta, och om partikeln passerar genom den ytan sker reaktionen. Den tänkta ytan kallas verkningstvärsnitt.' },
      { type: 'p', html: 'Ytan behöver inte ha något att göra med hur stor kärnan verkligen är. Den beror på vilken reaktion det gäller och på partikelns energi. För neutriner är verkningstvärsnitten extremt små. När en neutrino från solen fångas av en argonkärna är det omkring 10<sup>−41</sup>&nbsp;cm<sup>2</sup>, och för många andra neutrinoreaktioner är det ännu mindre. Därför kan de flesta neutriner passera genom hela jorden utan att reagera en enda gång. Ett sätt att ändå se dem är att bygga mycket stora detektorer och vänta länge.' },
      { type: 'p', html: 'Verkningstvärsnittet gör det möjligt att räkna ut hur många reaktioner man ska vänta sig. Antalet blir ungefär flödet av partiklar gånger verkningstvärsnittet gånger antalet atomkärnor i målet gånger tiden man mäter. Omvänt kan man mäta antalet reaktioner och räkna baklänges till verkningstvärsnittet, och på så sätt pröva teoretiska beräkningar av hur atomkärnor är uppbyggda.' }
    ]
  },
];


// Engelsk översättning (data/en/begrepp.js) läggs ovanpå när sidan visas på engelska.
if (window.I18N) window.I18N.overlay('begrepp');
