/* ==========================================================================
   Ållebergsgymnasiets AI-guide – tips, lathundar och regler för personalen
   ALLT INNEHÅLL FINNS I DEN HÄR FILEN.

   Så lägger du till en lathund:
   1. Kopiera en befintlig post i LATHUNDAR och ge den ett nytt id.
   2. Lägg till id:t i en grupp under rätt roll i ROLLER.
   Text inom [hakparenteser] i en prompt markeras som "byt ut".
   ========================================================================== */

const UPPDATERAD = '1 oktober 2026';

/* Återkommande steg */
const G1 = `Gå till <a href="https://gemini.google.com">gemini.google.com</a> och logga in med jobbkontot (skolmejlen).`;
const G_PROJ = `Koppla datorn till projektorn. Gå till <a href="https://gemini.google.com">gemini.google.com</a> och logga in med jobbkontot.`;
const N1 = `Gå till <a href="https://notebook.google">notebook.google</a>, logga in med jobbkontot och klicka på <b>Skapa ny</b>.`;
const N2 = `Lägg in ditt material som källa: ladda upp en pdf eller ett dokument, välj från Drive, klistra in text eller lägg in en länk till en webbsida eller YouTube-film.`;
const KOLLA = `Läs igenom svaret och rätta det som inte stämmer. Du ansvarar för det du använder.`;
const DOK = `Vill du ha det som fil? Skriv <b>Gör det här till ett Google-dokument</b>. Filen hamnar i din Drive och kan delas eller skrivas ut.`;

/* Verktygen. "tankPa" visas automatiskt på varje lathund som använder verktyget. */
const VERKTYG = {
  gemini:   { namn: 'Gemini', url: 'https://gemini.google.com',
              tankPa: 'Jobbkontot, aldrig ett privat konto. Inga elevnamn, diagnoser eller elevärenden. Granska alltid svaret.' },
  notebook: { namn: 'Notebook', url: 'https://notebook.google',
              tankPa: 'Ladda bara upp eget material, öppna webbsidor, YouTube och myndighetstexter. Aldrig läroboken, inte ens ett fotograferat kapitel.' },
  dokument: { namn: 'Google Dokument', url: 'https://docs.new', tankPa: '' },
  chatgpt:  { namn: 'ChatGPT utan konto', url: 'https://chatgpt.com',
              tankPa: 'Godkänd bara för öppen information. Inga namn eller personuppgifter.' },
  app:      { namn: 'Elevens app', url: '',
              tankPa: 'Eleven använder verktyget själv. Inga personuppgifter.' },
  ingen:    { namn: 'Utan AI', url: '', tankPa: '' }
};

/* ==========================================================================
   LATHUNDARNA
   ========================================================================== */
const LATHUNDAR = {

  /* ---------- Kom igång ---------- */
  'kom-igang-gemini': {
    titel: 'Kom igång med Gemini',
    verktyg: ['gemini'],
    kort: 'Första gången? Börja här.',
    steg: [
      G1,
      `Välj modell i modellväljaren: <b>Flash</b> med <b>Utökat tänkande</b>. Det ger märkbart bättre svar. <b>Pro</b> behövs bara för svår matematik och fysik.`,
      `Skriv vad du vill ha hjälp med i rutan längst ner och tryck <b>Enter</b>.`,
      `Inte nöjd? Skriv en följdfråga, till exempel <i>Kortare</i>, <i>Enklare språk</i> eller <i>Gör det som en tabell</i>.`,
      DOK
    ],
    verktygen: {
      rubrik: 'Verktygen i Gemini',
      intro: `Klicka på <b>Verktyg</b> under skrivrutan och välj ett verktyg innan du skriver din prompt.`,
      lista: [
        { namn: 'Guidad inlärning', ikon: 'larande', lank: 'forhor-guidad',
          text: 'Gemini förklarar steg för steg och ställer frågor tillbaka i stället för att ge färdiga svar. Bra när någon ska lära sig något – och för att förhöra inför prov.' },
        { namn: 'Skapa bild', ikon: 'bild', lank: 'skapa-bild',
          text: 'Gör en bild utifrån din beskrivning, till exempel bildstöd till ett svårt begrepp. Du kan också ladda upp en bild och be Gemini ändra den.' },
        { namn: 'Skapa musik', ikon: 'musik', lank: 'skapa-musik',
          text: 'Gör ett kort musikstycke utifrån en beskrivning av stil, stämning och instrument – till exempel bakgrundsmusik till en film eller en presentation.' },
        { namn: 'Canvas', ikon: 'canvas', lank: 'canvas',
          text: 'En arbetsyta bredvid chatten. Texten hamnar i ett eget dokument som du kan skriva i direkt och be Gemini ändra delar av. Bra för längre texter, planeringar och små övningsappar.' },
        { namn: 'Deep Research', ikon: 'research', lank: 'deep-research',
          text: 'Gemini söker igenom många webbsidor och skriver en rapport med källor. Tar några minuter. Bra när du vill läsa på om ett ämne.' }
      ]
    },
    tips: `Två knappar till som är bra att känna till: <b>mikrofonen</b> (prata i stället för att skriva) och <b>⋮ → Lyssna</b> under ett svar (få svaret uppläst).`
  },

  'kom-igang-notebook': {
    titel: 'Kom igång med Notebook',
    verktyg: ['notebook'],
    kort: 'Ett AI-verktyg som bara utgår från det material du ger det.',
    steg: [
      N1,
      N2 + ' Du kan ha upp till 50 källor.',
      `Ställ frågor i chatten i mitten. Svaren bygger bara på dina källor, och siffran i svaret visar var det står.`,
      `Skapa material i panelen <b>Studio</b> till höger: podd, video, tankekarta, rapporter, frågekort, quiz, infografik och bildspel.`,
      `Döp anteckningsboken (klicka på namnet uppe till vänster), till exempel <i>Hi1 – Första världskriget</i>, så hittar du den igen.`
    ],
    tips: `På varje ruta i Studio finns en penna. Klicka på den för att anpassa: längd, språk, svårighetsgrad och vad materialet ska handla om.`
  },

  /* ---------- Skapa material: Notebook ---------- */
  'skapa-podd': {
    titel: 'Skapa en podd – ljudöversikt',
    verktyg: ['notebook'],
    kort: 'Två röster samtalar om ditt material – på svenska eller elevens språk.',
    passar: 'Elever som läser långsamt, har dyslexi eller lär sig bäst genom att lyssna. Och alla som vill repetera på bussen.',
    steg: [
      N1,
      N2 + ` Det kan vara din egen genomgång, dina anteckningar eller en öppen webbsida.`,
      `I panelen <b>Studio</b> till höger: klicka på pennan på <b>Ljudöversikt</b>.`,
      `Välj format och längd. Börja med <b>Kort</b> (ca 5 minuter) – det räcker oftast.`,
      `Klistra in en prompt nedan i rutan för vad podden ska fokusera på. Klicka på <b>Generera</b>.`,
      `Vänta några minuter – du kan göra annat under tiden. Lyssna sedan igenom podden.`,
      `Klicka på <b>⋮</b> vid podden → <b>Ladda ner</b>. Dela ljudfilen med eleverna på itslearning eller Drive.`
    ],
    prompter: [
      { rubrik: 'Svårt ämne', text: `Lyssnaren är en gymnasieelev som ska ha prov på det här och tycker det är svårt. Gå långsamt. Förklara varje begrepp med ett vardagligt exempel. Upprepa de viktigaste orden. Avsluta med fem saker att komma ihåg.` },
      { rubrik: 'Repetition inför prov', text: `Repetition inför ett prov på [området]. Gå igenom de fem viktigaste begreppen och ställ tre frågor till lyssnaren på slutet – med en kort paus innan svaret.` },
      { rubrik: 'Bara en del', text: `Fokusera bara på [avsnittet om fotosyntesen]. Hoppa över resten av materialet.` },
      { rubrik: 'Debatt', text: `Låt de två rösterna ta varsin sida i frågan [om kärnkraft ska byggas ut]. Använd bara argument från källorna och avsluta utan att utse en vinnare.` }
    ],
    tips: `Formaten: <b>Kort</b> (ca 5 min), <b>Djupdykning</b> (15–20 min), <b>Kritik</b> (granskar materialet) och <b>Debatt</b> (två sidor). Vill du ha podden på ett annat språk: byt utdataspråk under inställningarna innan du genererar – se <a href="#/lathund/podd-modersmal">Podden på modersmålet</a>.`,
    tankPa: 'Lyssna igenom hela podden innan du delar den – rösterna kan säga fel eller överdriva.'
  },

  'skapa-video': {
    titel: 'Skapa en videoöversikt',
    verktyg: ['notebook'],
    kort: 'En berättad videogenomgång av ditt material – med bilder och text, 5–10 minuter.',
    passar: 'Elever som tappar tråden i text men hänger med på en genomgång. Och som repetition, eller till den som varit borta.',
    steg: [
      N1,
      N2 + ` Det kan vara din egen genomgång, dina anteckningar eller en öppen webbsida.`,
      `I panelen <b>Studio</b> till höger: klicka på pennan på <b>Videoöversikt</b>.`,
      `Välj format och utseende. Börja med det kortare formatet om videon ska ses på lektionen.`,
      `Klistra in en prompt nedan i rutan för vad videon ska fokusera på. Klicka på <b>Generera</b>.`,
      `Vänta några minuter – du kan göra annat under tiden. Titta sedan igenom hela videon.`,
      `Klicka på <b>⋮</b> vid videon → <b>Ladda ner</b>. Dela videon med eleverna på itslearning eller Drive.`
    ],
    prompter: [
      { rubrik: 'Första gången', text: `För en elev som ser det här för första gången. Ett begrepp i taget, med ett vardagligt exempel till varje.` },
      { rubrik: 'Repetition inför prov', text: `Repetition inför ett prov på [området]. Gå igenom de fem viktigaste begreppen och avsluta med tre frågor eleven ska kunna svara på.` },
      { rubrik: 'Bara en del', text: `Fokusera bara på [avsnittet om fotosyntesen]. Hoppa över resten av materialet.` },
      { rubrik: 'Enkel svenska', text: `För elever som läser svenska som andraspråk. Korta meningar, vanliga ord, och förklara varje fackterm när den dyker upp.` }
    ],
    tips: `Vill du ha videon på ett annat språk? Byt utdataspråk under inställningarna innan du genererar. Gör gärna en <a href="#/lathund/skapa-tankekarta">tankekarta</a> först och ett <a href="#/lathund/skapa-quiz">quiz</a> efteråt – överblick, förklaring, självtest.`,
    tankPa: 'Titta igenom hela videon innan du delar den – bilder och text kan innehålla fel.'
  },

  'skapa-quiz': {
    titel: 'Skapa ett quiz',
    verktyg: ['notebook'],
    kort: 'Frågor med svarsalternativ – och en förklaring till varje svar.',
    passar: 'Alla. Självtest är den studieteknik som har starkast stöd i forskningen.',
    steg: [
      N1,
      N2,
      `I <b>Studio</b>: klicka på pennan på <b>Quiz</b>. Välj antal frågor och svårighetsgrad, och skriv vad quizet ska handla om.`,
      `Klicka på <b>Generera</b>.`,
      `Kör quizet tillsammans på projektorn. Eller be chatten: <i>Skriv quizfrågorna som text</i> – och klistra in dem i ett dokument.`
    ],
    prompter: [
      { rubrik: 'Skriv i rutan för quizets innehåll', text: `Bara frågor på de viktigaste begreppen. Börja lätt och bli svårare.` }
    ],
    tips: `Fel svar är det som lär. Varje svar får en förklaring med hänvisning till var det står i källan.`
  },

  'skapa-fragekort': {
    titel: 'Skapa frågekort',
    verktyg: ['notebook'],
    kort: '"Kan det" eller "Missade det" – de missade korten kommer tillbaka.',
    steg: [
      N1,
      N2,
      `I <b>Studio</b>: klicka på pennan på <b>Frågekort</b> och skriv vad korten ska handla om.`,
      `Klicka på <b>Generera</b>. Klicka på ett kort för att vända det.`,
      `Eleven svarar högt och klickar <b>Kan det</b> eller <b>Missade det</b>. De missade korten kommer tillbaka.`
    ],
    prompter: [
      { rubrik: 'Anpassa korten', text: `Frågor där svaret är ett begrepp, ett årtal eller ett namn. En kort förklaring på baksidan.` }
    ],
    tips: `Spridd repetition är inbyggd: kör korten tre korta gånger under veckan i stället för en lång gång.`
  },

  'skapa-tankekarta': {
    titel: 'Skapa en tankekarta',
    verktyg: ['notebook'],
    kort: 'Hela momentet som ett klickbart träd – överblick före detaljer.',
    passar: 'Elever som behöver se helheten innan detaljerna. Bra i början av ett nytt moment.',
    steg: [
      N1,
      `Lägg in genomgångarna för momentet som källor.`,
      `I <b>Studio</b>: klicka på <b>Tankekarta</b>.`,
      `Klicka på en gren. Notebook förklarar just den delen i chatten, med hänvisning till källan.`,
      `Visa tankekartan på projektorn när ni börjar ett nytt moment.`
    ],
    tips: `En ordning som fungerar: tankekarta → video → quiz. Överblick, förklaring, självtest.`
  },

  'skapa-studieguide': {
    titel: 'Skapa en studieguide',
    verktyg: ['notebook'],
    kort: 'Begrepp, tänkbara provfrågor och sammanfattning på en sida.',
    steg: [
      N1,
      N2,
      `I <b>Studio</b>: klicka på <b>Rapporter</b> → <b>Studieguide</b>.`,
      `Läs igenom och rätta det som inte stämmer.`,
      `Kopiera texten till ett Google-dokument. Dela det eller skriv ut.`
    ],
    prompter: [
      { rubrik: 'Egen rapport: ordlistan', text: `Lista alla facktermer i källorna. Förklara varje term på enkel svenska i högst två meningar, med ett exempel. Sortera i bokstavsordning. Markera de fem viktigaste.` },
      { rubrik: 'Egen rapport: tredagarsplanen', text: `Gör en läsplan i tre dagar, 30 minuter per dag, för att kunna det här materialet till ett prov. Varje dag: vad jag läser, vad jag testar mig på, och en fråga att svara på utan att titta.` },
      { rubrik: 'Egen rapport: vanliga missförstånd', text: `Vilka fem saker i det här materialet brukar elever blanda ihop? Förklara skillnaden med ett exempel var.` }
    ],
    tips: `Prompterna ovan klistrar du in under <b>Rapporter</b> → <b>Skapa egen</b>.`
  },

  'skapa-infografik': {
    titel: 'Skapa en infografik',
    verktyg: ['notebook'],
    kort: 'En sida med det viktigaste – att skriva ut eller sätta upp.',
    steg: [
      N1,
      N2,
      `I <b>Studio</b>: klicka på pennan på <b>Infografik</b> och skriv vad den ska fokusera på.`,
      `Klicka på <b>Generera</b> och ladda ner bilden.`,
      `Kontrollera all text i bilden. Skriv sedan ut.`
    ],
    prompter: [
      { rubrik: 'Anpassa infografiken', text: `Fokusera på de fem viktigaste begreppen. Enkel svenska och stor text.` }
    ]
  },

  'provpaket': {
    titel: 'Bygg ett provpaket i Notebook',
    verktyg: ['notebook'],
    kort: 'Fyra källor, tre minuter – podd, tankekarta och quiz inför ett prov.',
    passar: 'Elever som behöver hjälp att plugga inför ett prov.',
    steg: [
      N1 + ' Döp den efter kurs och prov, t.ex. <i>Hi1 – Första världskriget – prov v. 41</i>.',
      `Lägg in fyra källor: lärarens genomgång, elevens anteckningar (gärna foto), instuderingsfrågorna (klistra in) och en eller två öppna länkar som läraren tipsat om.`,
      `I <b>Studio</b>: skapa en <b>Tankekarta</b> först – överblick.`,
      `Skapa sedan ett <b>Quiz</b> med fem frågor – självtest.`,
      `Skapa sist en kort <b>Ljudöversikt</b> (podd) som eleven kan lyssna på hemma.`
    ],
    prompter: [
      { rubrik: 'Fråga chatten', text: `Vilka av instuderingsfrågorna kan jag inte besvara med mina anteckningar?` }
    ],
    tips: `Lärarens egna genomgångar får läggas in – fråga läraren, svaret är nästan alltid ja. Anteckningsboken kan återanvändas med nästa elev som läser samma kurs.`
  },

  'var-star-det': {
    titel: '"Var står det?" – chatta med källorna',
    verktyg: ['notebook'],
    kort: 'Eleven ställer frågor till materialet och ser var svaret står.',
    passar: 'Elever som drunknar i material – och för att lära eleven att kontrollera i stället för att lita.',
    steg: [
      N1,
      N2,
      `Låt eleven skriva frågor i chatten i mitten.`,
      `Klicka på siffran i svaret. Då markeras stället i källan där det står.`,
      `Fråga eleven: <i>Hur vet du att det stämmer?</i> – och gå till källan tillsammans.`
    ],
    prompter: [
      { rubrik: 'Exempel på frågor', text: `Vad är skillnaden mellan [begrepp A] och [begrepp B] enligt genomgången? Svara i tre meningar och visa var det står.` },
      { rubrik: '', text: `Vilka av instuderingsfrågorna kan jag inte besvara med mina anteckningar?` },
      { rubrik: '', text: `Sammanfatta bara sidan [2] i fem punkter.` }
    ],
    tips: `Finns svaret inte i källorna säger Notebook det – den hittar inte på.`
  },

  'horforstaelse': {
    titel: 'Skapa en hörförståelse',
    verktyg: ['notebook'],
    kort: 'En podd på målspråket av valfri text – med frågor till.',
    steg: [
      N1,
      `Lägg in en text som källa (egen text eller en öppen webbsida).`,
      `Byt utdataspråk till engelska eller målspråket under inställningarna.`,
      `I <b>Studio</b>: klicka på <b>Ljudöversikt</b> → <b>Generera</b>.`,
      `Skriv prompten nedan i chatten så får du frågor till podden.`,
      `Ladda ner podden (<b>⋮</b> → <b>Ladda ner</b>) och spela upp den i klassrummet.`
    ],
    prompter: [
      { rubrik: 'Frågor till podden', text: `Write ten listening comprehension questions for the audio overview, from easy to hard. Add an answer key at the end.` }
    ]
  },

  /* ---------- Skapa material: Gemini ---------- */
  'skapa-sammanfattning': {
    titel: 'Skapa en sammanfattning',
    verktyg: ['gemini'],
    kort: 'Det viktigaste ur en lång text – på sekunder.',
    steg: [
      G1,
      `Klicka på <b>+</b> och ladda upp dokumentet – eller klistra in texten i rutan.`,
      `Skriv prompten nedan och tryck <b>Enter</b>.`,
      `Jämför med originalet. En sammanfattning kan missa saker – eller hitta på.`,
      DOK
    ],
    prompter: [
      { rubrik: 'Sammanfatta', text: `Sammanfatta det viktigaste i texten i högst tio punkter. Lyft fram begrepp, siffror och beslut. Skriv sist vad som är oklart eller saknas.` },
      { rubrik: 'För elever', text: `Sammanfatta texten för en gymnasieelev i högst en halv sida. Enkel svenska. Avsluta med tre frågor eleven ska kunna svara på.` }
    ],
    tips: `Har du flera texter om samma sak? Använd hellre <a href="#/lathund/skapa-studieguide">Notebook</a> – där ser du var varje påstående står.`,
    tankPa: 'Bara öppen eller intern information. Inte läroboken.'
  },

  'skapa-presentation': {
    titel: 'Skapa en presentation',
    verktyg: ['gemini'],
    kort: 'Gemini bygger redigerbara bilder i Google Presentationer.',
    steg: [
      G1,
      `Har du underlag? Klicka på <b>+</b> och välj ett dokument från Drive, till exempel din genomgång.`,
      `Skriv prompten nedan och tryck <b>Enter</b>.`,
      `Gemini skapar presentationen. Öppna den i Google Presentationer.`,
      `Redigera: korta texten, byt bilder och lägg till egna exempel.`
    ],
    prompter: [
      { rubrik: 'Presentationen', text: `Skapa en presentation i Google Presentationer med 8 bilder om [ämne] för [kurs och årskurs]. En rubrik och högst fyra punkter per bild. Sist en bild med tre diskussionsfrågor.` },
      { rubrik: 'Med din egen stil', text: `Använd presentationen [namn på befintlig presentation] som mall för utseendet.` }
    ],
    tips: `Redan inne i en presentation? Öppna <a href="https://slides.new">slides.new</a> och klicka på Gemini-ikonen uppe till höger. Där kan du be om nya bilder i sidopanelen medan du jobbar.`
  },

  'gemini-i-dokument': {
    titel: 'Använd Gemini direkt i Dokument',
    verktyg: ['gemini', 'dokument'],
    kort: 'Be om hjälp i sidopanelen medan du skriver – utan att byta flik.',
    steg: [
      `Öppna ett Google-dokument – eller skapa ett nytt på <a href="https://docs.new">docs.new</a>.`,
      `Klicka på Gemini-ikonen uppe till höger. En sidopanel öppnas.`,
      `Skriv vad du vill ha hjälp med, till exempel <i>Gör en tabell med veckans planering</i>.`,
      `Klicka på <b>Infoga</b> för att lägga in svaret i dokumentet.`
    ],
    tips: `Samma sak fungerar i Google Presentationer (<a href="https://slides.new">slides.new</a>) och Kalkylark.`
  },

  'forenkla-text': {
    titel: 'Förenkla en text',
    verktyg: ['gemini'],
    kort: 'Samma fakta, enklare språk – plus ordlista.',
    passar: 'Elever som läser långsamt, har språkstörning eller svenska som andraspråk. Och för instruktioner som är skrivna för lärare.',
    steg: [
      G1,
      `Klistra in texten: en instruktion, din egen text eller en myndighetstext.`,
      `Lägg till prompten nedan och tryck <b>Enter</b>.`,
      `Jämför med originalet. Har något fallit bort?`,
      `Ge eleven texten. Tips: <b>⋮ → Lyssna</b> under svaret läser upp den.`
    ],
    prompter: [
      { rubrik: 'Förenkla', text: `Skriv om texten för en gymnasieelev som läser långsamt. Korta meningar, ett budskap per mening. Behåll alla fakta och alla begrepp – förenkla språket, inte innehållet. Fetmarkera nyckelbegreppen. Avsluta med en ordlista med de 8 svåraste orden, förklarade med ett exempel var.` },
      { rubrik: 'Tre nivåer', text: `Skriv texten i tre versioner: lätt, medel och svår. Samma innehåll i alla tre.` },
      { rubrik: 'Svenska som andraspråk', text: `Bearbeta texten till ungefär nivå B1: kortare meningar, vanligare ord – men behåll allt innehåll. Lista sedan orden du bytte ut, med korta förklaringar.` }
    ],
    tankPa: 'Inte lärobokens kapitel – det räknas som kopiering.'
  },

  'lattlast-text': {
    titel: 'Gör en lättläst text',
    verktyg: ['gemini'],
    kort: 'Det viktigaste, med vanliga ord och en sak per rad.',
    passar: 'Elever med intellektuell funktionsnedsättning, och information till vårdnadshavare som inte läser svenska så bra.',
    steg: [
      G1,
      `Klistra in texten och prompten nedan. Tryck <b>Enter</b>.`,
      `Kontrollera att det viktigaste är med.`,
      `Kombinera gärna med <b>⋮ → Lyssna</b> så att texten läses upp.`
    ],
    prompter: [
      { rubrik: 'Lättläst', text: `Skriv om texten på lättläst svenska. Korta meningar och vanliga ord. En sak per rad. Högst tio meningar – ta bara med det viktigaste.` }
    ]
  },

  'skapa-ordlista': {
    titel: 'Gör en ordlista',
    verktyg: ['gemini'],
    kort: 'Svåra ord med förklaring – gärna på elevens modersmål.',
    passar: 'Elever med svenska som andraspråk eller språkstörning.',
    steg: [
      G1,
      `Klistra in texten och prompten nedan. Byt ut språket.`,
      `Tryck <b>Enter</b>. Kontrollera förklaringarna.`,
      DOK
    ],
    prompter: [
      { rubrik: 'Tvåspråkig ordlista', text: `Gör en ordlista till texten: 10 svåra ord. Tabell med ordet, förklaring på enkel svenska, ordet på [arabiska] och en exempelmening.` }
    ],
    tips: `Be gärna en elev eller kollega som talar språket titta på översättningen.`
  },

  'skapa-bild': {
    titel: 'Skapa en bild',
    verktyg: ['gemini'],
    kort: 'Bildstöd till ett svårt begrepp – på sekunder.',
    passar: 'Elever med svenska som andraspråk eller språkstörning, och alla som behöver se för att förstå.',
    steg: [
      G1,
      `Skriv prompten nedan och tryck <b>Enter</b>.`,
      `Granska bilden – AI-bilder kan ha konstiga detaljer eller felstavad text.`,
      `Be om ändringar om det behövs: <i>Ta bort texten</i>, <i>Enklare</i>, <i>Fler färger</i>.`,
      `Ladda ner bilden och lägg in den i din presentation eller ditt dokument.`
    ],
    prompter: [
      { rubrik: 'Bildstöd', text: `Skapa en enkel bild utan text som visar vad [statens roll] betyder. Förklara bilden i tre korta meningar.` },
      { rubrik: 'Matematik', text: `Skapa en enkel bild som visar en balansvåg med 2x på ena sidan och 10 på andra.` }
    ],
    tankPa: 'Skriv att bilden är AI-genererad när du använder den.'
  },

  'skapa-musik': {
    titel: 'Skapa musik',
    verktyg: ['gemini'],
    kort: 'Ett kort musikstycke utifrån din beskrivning – till film, presentation eller lektionsstart.',
    steg: [
      G1,
      `Klicka på <b>Verktyg</b> under skrivrutan och välj <b>Skapa musik</b>.`,
      `Beskriv musiken: stil, stämning, instrument och tempo. Använd en prompt nedan.`,
      `Tryck <b>Enter</b> och vänta en stund. Lyssna på resultatet.`,
      `Inte nöjd? Skriv till exempel <i>Lugnare</i>, <i>Utan sång</i> eller <i>Mer piano</i>.`,
      `Ladda ner ljudfilen och lägg in den i din film eller presentation.`
    ],
    prompter: [
      { rubrik: 'Bakgrundsmusik', text: `Lugn instrumental bakgrundsmusik till en instruktionsfilm om [ämne]. Piano och mjuka stråkar, långsamt tempo, ingen sång.` },
      { rubrik: 'Lektionsstart', text: `En kort, glad och energisk jingel som kan spelas när lektionen börjar. Trummor och gitarr, ingen sång.` },
      { rubrik: 'Minnessång', text: `En kort, glad sång på svenska som hjälper gymnasieelever att komma ihåg [de fem viktigaste begreppen i fotosyntesen]. Enkel refräng som är lätt att sjunga med i.` }
    ],
    tips: `Musik kan öppna en diskussion med eleverna: en AI-låt gick upp på första plats på Spotifys svenska topplista men stoppades från Sverigetopplistan. Vem har gjort låten – och var går gränsen?`,
    tankPa: 'Be inte om musik som låter som en viss artist eller en känd låt. Skriv att musiken är AI-genererad när du använder den.'
  },

  'canvas': {
    titel: 'Skriv och bygg i Canvas',
    verktyg: ['gemini'],
    kort: 'En arbetsyta bredvid chatten – för längre texter och små övningsappar.',
    passar: 'När du vill jobba vidare i en text i stället för att få nya svar i chatten. Och när du vill bygga en enkel interaktiv övning.',
    steg: [
      G1,
      `Klicka på <b>Verktyg</b> under skrivrutan och välj <b>Canvas</b>.`,
      `Skriv en prompt nedan och tryck <b>Enter</b>. Texten öppnas som ett eget dokument till höger om chatten.`,
      `Skriv och ändra direkt i dokumentet – eller markera en del och be Gemini ändra just den, till exempel <i>Gör det här stycket enklare</i>.`,
      `Klar? Klicka på <b>Dela</b> och välj <b>Exportera till Dokument</b>. Då hamnar texten i din Drive.`
    ],
    prompter: [
      { rubrik: 'Planering', text: `Skriv en planering för ett moment om [ämne] i [kurs], fyra veckor med två lektioner per vecka. Mål, innehåll och en övning per lektion. Tabell.` },
      { rubrik: 'Längre text', text: `Skriv en uppgiftsinstruktion för [uppgift] till elever i [kurs]. Rubriker: Syfte, Vad du ska göra, Hur du redovisar, Bedömning. Enkel svenska.` },
      { rubrik: 'Övningsapp', text: `Skapa en interaktiv övning som webbsida: tio frågor om [ämne] med fyra svarsalternativ. Visa direkt om svaret är rätt och förklara kort. Visa antal rätt i slutet. Stor text och tydliga knappar.` }
    ],
    tips: `När Gemini bygger en övningsapp visas den direkt i Canvas – testa den där och visa den på projektorn. Be om ändringar i chatten: <i>Lägg till fem frågor till</i>, <i>Blanda frågorna</i>.`,
    tankPa: 'Delar du en övningsapp med en länk kan alla som har länken öppna den. Dela bara sådant som får vara öppet.'
  },

  'skapa-exempel': {
    titel: 'Skapa verklighetsnära exempel',
    verktyg: ['gemini'],
    kort: 'Exempel och case från verkligheten till ditt moment.',
    steg: [
      G1,
      `Välj en prompt nedan och byt ut det som står inom hakparentes.`,
      `Tryck <b>Enter</b>. Be om fler eller andra: <i>Ge mig fem till, mer kopplade till fordon</i>.`,
      KOLLA
    ],
    prompter: [
      { rubrik: 'Verklighetsnära exempel', text: `Du är en pedagogisk gymnasielärare i [matematik]. Ge mig fem verklighetsanknutna exempel på [sammansatta funktioner]. Anpassa dem till elever på [programmet].` },
      { rubrik: 'Case från yrkeslivet', text: `Skapa ett case från [yrke/bransch] för elever på [programmet]: en kort situation, ett problem som ska lösas och tre frågor eleverna ska diskutera. Inget facit i elevversionen – lägg ett lärarfacit sist.` },
      { rubrik: 'Felscenario', text: `Skapa ett felsökningsscenario för [maskin/fordon/anläggning]. Symptom: [beskriv]. Ge tre troliga orsaker rangordnade från vanligast – och vad en tekniker skulle mäta för att skilja dem åt.` }
    ]
  },

  'skapa-provversion': {
    titel: 'Skapa en ny version av ett prov',
    verktyg: ['gemini'],
    kort: 'Samma svårighet, nya uppgifter – inför omprov eller uppsamling.',
    steg: [
      G1,
      `Välj modell: <b>Pro</b> om det är matematik eller fysik, annars <b>Flash</b> med <b>Utökat tänkande</b>.`,
      `Klicka på <b>+</b> och ladda upp ditt eget prov – eller klistra in uppgifterna.`,
      `Klistra in prompten nedan och tryck <b>Enter</b>.`,
      `Lös uppgifterna själv. Kontrollera svårighetsgrad och facit.`,
      DOK
    ],
    prompter: [
      { rubrik: 'Ny provversion', text: `Skapa nya uppgifter som uppgift för uppgift matchar originalet: nya kontexter och värden, samma typ av resonemang, samma svårighetsgrad. Heltal byts mot heltal, bråk mot bråk. Lägg ett facit sist.` }
    ],
    tankPa: 'Bara ditt eget prov – inte uppgifter ur läromedel.'
  },

  'skapa-ovningsblad': {
    titel: 'Skapa övningsuppgifter på olika nivåer',
    verktyg: ['gemini'],
    kort: 'Färdighetsträning för alla i klassen – med facit.',
    steg: [
      G1,
      `Klistra in prompten nedan och byt ut det som står inom hakparentes.`,
      `Tryck <b>Enter</b>. Räkna några uppgifter själv och kontrollera facit.`,
      DOK
    ],
    prompter: [
      { rubrik: 'Tre nivåer', text: `Skapa övningsuppgifter om [moment] för [kurs]. Tre nivåer: grundläggande, medel och utmanande – fem uppgifter per nivå. Lägg facit med kort lösning sist, på en egen sida.` },
      { rubrik: 'Exit ticket', text: `Skapa en exit ticket om [dagens moment]: tre frågor – en som testar ett begrepp, en att räkna eller förklara, och en där eleven skriver vad som var svårast.` }
    ]
  },

  'skapa-checklista': {
    titel: 'Skapa en checklista för ett arbetsmoment',
    verktyg: ['gemini'],
    kort: 'Numrerade steg med säkerhetsstegen markerade.',
    steg: [
      G1,
      `Klistra in prompten nedan och byt ut momentet.`,
      `Tryck <b>Enter</b>.`,
      `Granska mot era rutiner och föreskrifter. AI kan ha fel om säkerhet.`,
      DOK
    ],
    prompter: [
      { rubrik: 'Checklista', text: `Gör en checklista för arbetsmomentet [byta bromsbelägg] för elever på [programmet]. Numrerade steg, högst 12. Markera säkerhetsstegen med ⚠. Sist: tre kontrollfrågor eleven ska kunna svara på.` }
    ],
    tankPa: 'Säkerhet, gränsvärden, doser och åtdragningsmoment: kontrollera alltid mot originalkällan.'
  },

  'foreskrift-begriplig': {
    titel: 'Förklara en föreskrift på begriplig svenska',
    verktyg: ['gemini'],
    kort: 'AFS, Boverkets byggregler eller Socialstyrelsen – med exempel från yrket.',
    steg: [
      G1,
      `Klistra in avsnittet ur föreskriften. Lagar och myndighetsföreskrifter är fria att använda.`,
      `Lägg till prompten nedan och tryck <b>Enter</b>.`,
      `Jämför med originalet. Ge eleverna båda versionerna.`
    ],
    prompter: [
      { rubrik: 'Föreskriften', text: `Förklara kraven i texten med ett exempel från [yrke]. Behåll originalets formulering i en ruta bredvid så att eleven ser båda.` }
    ],
    tankPa: 'Standarder (SS/SEK, AMA), tillverkarens manualer och Vårdhandboken är skyddade – de får inte laddas upp.'
  },

  'skapa-dilemma': {
    titel: 'Skapa ett dilemma till diskussion',
    verktyg: ['gemini'],
    kort: 'En situation utan självklart svar – med diskussionsfrågor.',
    steg: [
      G1,
      `Välj en prompt nedan och byt ut temat.`,
      `Tryck <b>Enter</b>. Be om ett nytt om det första inte passar.`,
      `Läs igenom innan du använder det med eleverna.`
    ],
    prompter: [
      { rubrik: 'Etiskt dilemma', text: `Skapa ett etiskt dilemma om [tema] där det inte finns ett enkelt rätt svar. Vilka principer står mot varandra? Avsluta med tre diskussionsfrågor till en gymnasieklass.` },
      { rubrik: 'Från yrkeslivet', text: `Skapa ett etiskt dilemma inom [vård/barnomsorg/försäljning] där det inte finns ett självklart rätt svar. Ange vilka principer eller intressen som står mot varandra och tre diskussionsfrågor.` },
      { rubrik: 'Till mentorstiden', text: `Skapa ett kort dilemma för gymnasieelever om [rykten i en gruppchatt]. Två till tre meningar, inga namn på riktiga personer. Avsluta med tre frågor att diskutera i par.` }
    ]
  },

  /* ---------- Använd AI med eleverna ---------- */
  'rollspel': {
    titel: 'Kör ett rollspel på projektorn',
    verktyg: ['gemini'],
    kort: 'AI:n spelar kunden, den anhöriga eller föräldern – klassen styr repliken.',
    passar: 'Att träna det svåra samtalet – utan publik och utan risk – innan det sker på riktigt.',
    steg: [
      G_PROJ,
      `Klistra in en prompt nedan och tryck <b>Enter</b>. AI:n inleder samtalet.`,
      `Låt en elev eller klassen föreslå varje replik. Du skriver – eller använd mikrofonen.`,
      `Avsluta med att skriva: <i>Kliv ur rollen. Ge mig feedback på hur jag bemötte dig: tre saker som var bra och två att förbättra.</i>`,
      `Prata i klassen: Vad fungerade? Vad hade du sagt i verkligheten?`
    ],
    prompter: [
      { rubrik: 'Anhörigsamtalet', text: `Agera som en stressad och kritisk anhörig till en boende på ett särskilt boende. Din mamma har fått ett blåmärke ingen berättat om. Jag är undersköterska och möter dig i korridoren. Inled – och ge dig inte förrän jag både lyssnat och gett korrekt information.` },
      { rubrik: 'Föräldrasamtalet', text: `Agera som en förälder på ett bokat möte på fritidshemmet. Du är orolig för att ditt barn ofta är ensamt på gården. Jag är pedagog. Inled samtalet, och reagera på hur jag bemöter dig.` },
      { rubrik: 'Den arga kunden', text: `Agera som en mycket arg kund i en supportchatt hos en e-handel. Du har fått fel vara i fel storlek, två veckor för sent. Jag är kundservice. Inled – gärna med versaler – och lugna dig bara om jag faktiskt löser något.` },
      { rubrik: 'Kundmottagningen', text: `Rollspel: jag är kundmottagare i en verkstad. Du är kund, stressad och missnöjd för att reparationen blev dyrare och tog längre tid än vi sagt. Inled. Jag ska förklara det tekniska så att du förstår.` },
      { rubrik: 'Förhandlingen', text: `Agera som motpart i en förhandling om [sak]. Du är påläst och ger dig inte för lätt. Jag inleder. Håll dig till din position tills jag ger ett skäl som håller.` },
      { rubrik: 'Brukaren med det dolda behovet', text: `Du är Agda, 88 år, som får hjälp med stödstrumpor vid ett hemtjänstbesök. Ditt egentliga problem är ensamhet och oro för minnet – ta upp det bara om jag ställer öppna frågor. Jag börjar.` }
    ],
    tankPa: 'Hitta på fallet. Använd aldrig riktiga brukare, kunder eller barn från APL – inte ens utan namn.'
  },

  'felsokning': {
    titel: 'Felsök mot en maskin som AI:n spelar',
    verktyg: ['gemini'],
    kort: 'AI:n är bilen, pumpen eller styrsystemet – och avslöjar aldrig felet.',
    passar: 'Att träna systematisk felsökning, även på fel som verkstaden inte kan iscensätta.',
    steg: [
      G1,
      `Skriv prompten <b>innan</b> du slår på projektorn – felet ska vara hemligt.`,
      `Tryck <b>Enter</b>. Slå sedan på projektorn.`,
      `Klassen ställer frågor om felkoder, mätvärden och observationer. Du skriver.`,
      `När klassen tror att de hittat felet: skriv <i>Är felet [gissning]? Förklara sedan hur en tekniker hade hittat det snabbast.</i>`
    ],
    prompter: [
      { rubrik: 'Fordon', text: `Du är bilens styrdon och alla dess givare. Felet är: [avbrott i kamaxelgivarens signalkabel]. Svara bara på mina frågor om felkoder, mätvärden och observationer – avslöja aldrig felet. Jag börjar med att koppla in felkodsläsaren.` },
      { rubrik: 'El', text: `Agera som styrsystemet för en pumpmotor. Felet är: [hemligt fel]. Jag är elektriker och felsöker varför motorn inte startar. Svara bara på mina frågor om mätvärden och status på komponenter. Jag börjar: "Har motorskyddet löst ut?"` },
      { rubrik: 'Valfri maskin', text: `Agera som styrsystemet i [maskin/anläggning]. Felet är: [hemligt fel]. Jag felsöker. Svara bara på mina frågor om mätvärden och status – avslöja inte felet.` }
    ]
  },

  'arbetsdag': {
    titel: 'En arbetsdag som inte går som planerat',
    verktyg: ['gemini'],
    kort: 'AI:n spelar "verkligheten" – ett problem i taget.',
    passar: 'Att träna prioritering och riskmedvetenhet.',
    steg: [
      G_PROJ,
      `Klistra in prompten nedan och byt ut planen.`,
      `Klassen bestämmer vad som ska göras när varje nytt problem dyker upp.`,
      `Avsluta: <i>Sammanfatta vilka beslut vi fattade och vad en erfaren arbetsledare hade gjort annorlunda.</i>`
    ],
    prompter: [
      { rubrik: 'Bygg', text: `Jag är arbetsledare för ett litet team som ska resa stommen till ett garage. Min plan: 1) syll 2) väggreglar 3) hammarband. Agera som "verkligheten" – leverans, väder, beställare – ett problem i taget. Jag börjar med att kontrollera leveransen.` },
      { rubrik: 'Valfritt yrke', text: `Jag är [yrke] och har en plan för dagen: [plan]. Agera som "verkligheten" – ge mig ett oväntat problem i taget och vänta på hur jag hanterar det.` }
    ]
  },

  'forhor-guidad': {
    titel: 'Låt AI:n förhöra – Guidad inlärning',
    verktyg: ['gemini'],
    kort: 'Ledtrådar och frågor i stället för färdiga svar.',
    passar: 'Elever som läser om och om igen utan att det fastnar – eller som vill "bara ha svaret".',
    steg: [
      G1,
      `Klicka på <b>Verktyg</b> under skrivrutan och välj <b>Guidad inlärning</b>.`,
      `Skriv prompten nedan och tryck <b>Enter</b>.`,
      `Låt eleven svara – tillsammans på projektorn eller med eleven bredvid dig.`,
      `Testa gärna att be om svaret direkt. AI:n håller emot och ger ledtrådar i stället.`
    ],
    prompter: [
      { rubrik: 'Förhör inför prov', text: `Jag har prov på [cellandning och fotosyntes] på fredag. Förhör mig: en fråga i taget, börja enkelt. Efter tio frågor: säg vilka tre saker jag behöver repetera mest.` },
      { rubrik: 'En uppgift', text: `Jag ska lösa [3x + 7 = 22]. Ge mig inte svaret. Ställ en fråga i taget.` },
      { rubrik: 'Inför teoriprov eller APL', text: `Skapa tio frågor som en handledare på [arbetsplats] skulle kunna ställa en elev första veckan – om säkerhet, rutiner och yrkesbegrepp. En i taget, vänta på mitt svar, ge feedback.` }
    ],
    tips: `Du behöver egentligen bara nämna ämnet. Guidad inlärning ger ledtrådar automatiskt.`
  },

  'granska-ai-svar': {
    titel: 'Granska ett AI-svar tillsammans',
    verktyg: ['gemini'],
    kort: 'Hallucinationsjakt – källkritik på riktigt.',
    steg: [
      G_PROJ,
      `Ställ en fråga där AI ofta gör fel: lokalhistoria, en smal detalj, siffror eller källor. Se prompten nedan.`,
      `Låt klassen kontrollera påståendena och källorna mot riktiga källor.`,
      `Prata om: Hur lät svaret? Hur märktes det att något var fel?`
    ],
    prompter: [
      { rubrik: 'Hallucinationsjakt', text: `Berätta om [Falköpings historia under 1800-talet] och ange tre källor med länkar.` },
      { rubrik: 'Källkritisk sortering', text: `Här är ett påstående: [påstående]. Dela upp det i vad som går att belägga, vad som är tolkning och vad som är obelagt. Säg uttryckligen var du är osäker.` },
      { rubrik: 'Hälsopåstående', text: `Här är ett påstående om kost eller träning från sociala medier: [påstående]. Vad går att belägga, vad är överdrivet och vad är rent felaktigt? Ange vad du är osäker på.` }
    ]
  },

  'respons-elevtext': {
    titel: 'Ge respons utan att skriva om',
    verktyg: ['gemini'],
    kort: 'Eleven får respons – texten förblir elevens.',
    passar: 'Respons på egen dokumentation, labbrapport eller argumenterande text – innan eleven reviderar själv.',
    steg: [
      `Fråga eleven om det är okej. Ta bort namn och annat som pekar ut eleven.`,
      G1,
      `Klistra in texten och en prompt nedan. Tryck <b>Enter</b>.`,
      `Låt eleven välja vad hen vill ändra – och ändra själv.`
    ],
    prompter: [
      { rubrik: 'Respons utan omskrivning', text: `Ge respons på min text: struktur, tydlighet och språk. Peka ut vad som saknas eller är otydligt. Skriv INTE om texten.` },
      { rubrik: 'Labbrapport', text: `Ge respons på min labbrapport: hänger metod, resultat och slutsats ihop logiskt? Peka ut vad som saknas eller är otydligt. Skriv INTE om texten.` },
      { rubrik: 'Tes och argument', text: `Ge respons på min text: hänger tesen, argumenten och belägget ihop? Peka ut vad som saknas. Skriv INTE om texten.` },
      { rubrik: 'Tre och tre', text: `Ge tre styrkor och tre saker att förbättra i min text, med exempel. Skriv inte om något.` },
      { rubrik: 'Utmana resonemanget', text: `Leta efter svagheter i mitt resonemang. Ställ motfrågor i stället för att förbättra texten åt mig.` }
    ],
    tankPa: 'AI:ns respons är aldrig bedömning. Betyget sätter du.'
  },

  'samtal-malsprak': {
    titel: 'Samtalsträning på målspråket',
    verktyg: ['gemini', 'chatgpt'],
    kort: 'AI:n blir samtalspartner – en fråga i taget.',
    steg: [
      `På projektorn: öppna <a href="https://gemini.google.com">gemini.google.com</a> med ditt jobbkonto. Eleverna själva: <a href="https://chatgpt.com">chatgpt.com</a> fungerar utan konto.`,
      `Klistra in prompten nedan och byt ut ämnet.`,
      `Eleven svarar – skriftligt eller med mikrofonen.`,
      `Vill eleven ha mer eller mindre hjälp: lägg till en av stödnivåerna nedan.`
    ],
    prompter: [
      { rubrik: 'Samtalspartner', text: `Let's have a conversation about [topic]. Ask me one question at a time and wait for my answer. Correct my mistakes at the end, not during the conversation.` },
      { rubrik: 'Stödnivåer', text: `Mild: Explain and show me an example.
Medium: Give me hints, not the answer.
Stark: Ask me counter-questions instead of explaining.` },
      { rubrik: 'Glosor och grammatik', text: `Quiz me on [chapter/vocabulary]. One question at a time. When we're done: analyse my mistakes and teach me the rule behind each one.` }
    ]
  },

  'sokratisk': {
    titel: 'Sokratisk samtalspartner',
    verktyg: ['gemini'],
    kort: 'AI:n förklarar inte – den frågar.',
    steg: [
      G_PROJ,
      `Klistra in en prompt nedan och byt ut temat.`,
      `Låt klassen eller en elev svara. Du skriver.`,
      `Avsluta utan AI: <i>Vad tror du nu – och varför?</i>`
    ],
    prompter: [
      { rubrik: 'Följdfrågor', text: `Agera samtalspartner om [tema]. Ställ följdfrågor på mitt resonemang – förklara inte, fråga. En fråga i taget.` },
      { rubrik: 'Det starkaste motargumentet', text: `Jag argumenterar för [tes]. Ge mig det starkaste motargumentet – inte det svagaste. Peka sedan ut vilket antagande min tes vilar på.` },
      { rubrik: 'Tre perspektiv', text: `Beskriv [händelse] ur tre olika aktörers perspektiv. Ange för varje aktör vilka intressen de hade och vad de sannolikt tonade ner.` }
    ]
  },

  /* ---------- Planera och utveckla ---------- */
  'ai-anpassa-uppgift': {
    titel: 'Gör om en uppgift så att AI inte går att fuska med',
    verktyg: ['gemini'],
    kort: 'Eleverna lär sig mer med AI – men kan inte fuska.',
    steg: [
      `Välj en verklig uppgift ur din kurs – helst en inlämning du oroat dig för.`,
      G1,
      `Klistra in eller bifoga uppgiften (<b>+</b>) tillsammans med en prompt nedan.`,
      `Redigera svaret tills det stämmer med din tanke om uppgiften. Du är chefen, AI:n är assistenten.`
    ],
    prompter: [
      { rubrik: 'Kort version', text: `Här är en uppgift från min kurs: [klistra in eller bifoga fil]
Hur kan jag göra denna mer AI-anpassad, så att eleverna kan använda AI för att lära sig mer, men inte för att fuska?` },
      { rubrik: 'Utförlig version', text: `Här är en uppgift från min kurs och dess syfte: [klistra in]
1. Vilket arbete i uppgiften ÄR det kunnande som ska visas? Vad händer med det arbetet om AI gör det?
2. Föreslå en AI-nivå (utan AI / AI som stöd / AI som partner / AI leder) och motivera utifrån punkt 1.
3. Skriv en elevtext på högst tre meningar: vad AI får göra, vad eleven själv måste stå för, och hur användningen redovisas.` }
    ],
    tips: `Testet: det arbete som ÄR kunnandet får aldrig lämnas över till AI. Och kom ihåg: oövervakade inlämningar används inte som betygsunderlag.`
  },

  'deep-research': {
    titel: 'Läs på om ett ämne med Deep Research',
    verktyg: ['gemini'],
    kort: 'En rapport med källor du kan följa upp.',
    steg: [
      G1,
      `Klicka på <b>Verktyg</b> och välj <b>Deep Research</b>.`,
      `Skriv prompten nedan och tryck <b>Enter</b>.`,
      `Gemini visar en plan. Klicka på <b>Starta research</b>. Det tar några minuter.`,
      `Öppna de viktigaste källorna och kontrollera att de säger det rapporten påstår.`,
      `Exportera rapporten till Google Dokument om du vill spara den.`
    ],
    prompter: [
      { rubrik: 'Forskningsläget', text: `Sammanställ vad forskningen säger om [retrieval practice för elever med ADHD], med källor från de senaste fem åren. Börja med en sammanfattning på fem punkter.` }
    ]
  },

  'skriv-mejl': {
    titel: 'Skriv eller förbättra ett mejl',
    verktyg: ['gemini'],
    kort: 'Rätt ton på sekunder – du står för innehållet.',
    steg: [
      G1,
      `Skriv ett snabbt utkast med dina egna ord – eller bara stödord. Skriv <b>inga namn</b>.`,
      `Lägg till en prompt nedan och tryck <b>Enter</b>.`,
      `Läs igenom och ändra så att det låter som du.`,
      `Kopiera texten till mejlet och lägg till namnen där.`
    ],
    prompter: [
      { rubrik: 'Förbättra', text: `Förbättra mejlet: tydligt, vänligt och kort. Behåll mitt innehåll. Här är mitt utkast: [utkast]` },
      { rubrik: 'Svårt mejl', text: `Hjälp mig svara sakligt och lugnt på ett upprört mejl från en vårdnadshavare. Bekräfta oron, förklara hur det ligger till och föreslå ett nästa steg. Kortfattat. Huvuddragen: [utan namn eller känsliga detaljer]` }
    ],
    tankPa: 'Namn och känsliga uppgifter lägger du till själv i mejlprogrammet – inte i Gemini.'
  },

  'infobrev': {
    titel: 'Skriv ett informationsbrev eller veckobrev',
    verktyg: ['gemini'],
    kort: 'Till vårdnadshavare eller elever – tydligt och vänligt.',
    steg: [
      G1,
      `Välj en prompt nedan och klistra in dina fakta eller ditt utkast.`,
      `Tryck <b>Enter</b>. Kontrollera datum, tider och platser.`,
      DOK
    ],
    prompter: [
      { rubrik: 'Informationsbrev', text: `Skriv ett informationsbrev till vårdnadshavare om [ämne]. Högst en halv sida, vänlig ton, viktiga datum i en punktlista. Använd bara de här fakta: [klistra in]` },
      { rubrik: 'Behåll mitt innehåll', text: `Här är mitt utkast till ett veckobrev: [text]. Gör tonen mer professionell och positiv – men behåll mitt innehåll, och lista efteråt vad du ändrade och varför.` }
    ],
    tips: `Behöver brevet finnas på fler språk? Se <a href="#/lathund/oversatt">Översätt information</a>.`
  },

  'oversatt': {
    titel: 'Översätt information',
    verktyg: ['gemini'],
    kort: 'Information till vårdnadshavare eller elever på deras språk.',
    steg: [
      G1,
      `Klistra in texten och prompten nedan. Byt ut språket.`,
      `Tryck <b>Enter</b>.`,
      `Be gärna någon som talar språket läsa igenom innan du skickar.`
    ],
    prompter: [
      { rubrik: 'Översätt', text: `Översätt texten till [språk]. Enkel och vänlig ton. Behåll datum, tider och platser exakt. Lista efteråt ord som kan vara svåra att översätta.` },
      { rubrik: 'Läs en källa på engelska', text: `Översätt denna text till svenska. Behåll facktermerna och skriv den engelska termen inom parentes första gången.` }
    ],
    tankPa: 'Ingen konfidentiell information, till exempel om en enskild elev.'
  },

  'korrekturlas': {
    titel: 'Korrekturläs en text',
    verktyg: ['gemini'],
    kort: 'Stavning och grammatik – utan att stilen ändras.',
    steg: [
      G1,
      `Klistra in texten och prompten nedan. Tryck <b>Enter</b>.`,
      `Gå igenom listan över ändringar och välj vilka du vill ha.`
    ],
    prompter: [
      { rubrik: 'Korrektur', text: `Rätta stavning, grammatik och skiljetecken i texten. Ändra inte innehållet eller stilen. Lista sedan vad du ändrade.` }
    ]
  },

  'gor-dokument': {
    titel: 'Få svaret som Google-dokument eller kalkylark',
    verktyg: ['gemini'],
    kort: 'Från chatten till en riktig fil du kan dela.',
    steg: [
      `Be Gemini om det du vill ha, till exempel en checklista, en planering eller en tabell.`,
      `När du är nöjd: skriv en av prompterna nedan.`,
      `Gemini skapar filen. Klicka för att öppna den.`,
      `Filen ligger i din Drive. Klicka på <b>Dela</b> för att ge eleven eller kollegan tillgång.`
    ],
    prompter: [
      { rubrik: 'Dokument', text: `Gör det här till ett Google-dokument med kryssrutor.` },
      { rubrik: 'Kalkylark', text: `Gör tabellen till ett Google-kalkylark.` },
      { rubrik: 'Annat format', text: `Gör det här till en pdf.` }
    ],
    tips: `Det enklaste sättet att få något från din skärm till elevens: dela ett Google-dokument.`
  },

  'kalkylark': {
    titel: 'Gör ett kalkylark eller en formel',
    verktyg: ['gemini'],
    kort: 'Färdiga kalkylark och formler du inte orkar klura ut själv.',
    steg: [
      G1,
      `Beskriv vad kalkylarket ska göra med en prompt nedan.`,
      `Tryck <b>Enter</b>. Gemini skapar ett Google-kalkylark – eller ger dig formeln.`,
      `Testa med några egna värden att det räknar rätt.`
    ],
    prompter: [
      { rubrik: 'Nytt kalkylark', text: `Skapa ett Google-kalkylark för [syfte] med kolumnerna [kolumner]. Lägg in formler som räknar ut [summa/medelvärde] automatiskt.` },
      { rubrik: 'En formel', text: `Skriv en formel i Google Kalkylark som [räknar hur många celler i kolumn B som innehåller ordet "klar"]. Förklara formeln kort.` }
    ],
    tankPa: 'Inga elevnamn eller betyg i kalkylark som du laddar upp till Gemini.'
  },

  'protokoll': {
    titel: 'Strukturera mötesanteckningar',
    verktyg: ['gemini'],
    kort: 'Från snabba anteckningar till protokoll med beslut och att göra.',
    steg: [
      G1,
      `Klistra in dina anteckningar och prompten nedan.`,
      `Tryck <b>Enter</b>. Kontrollera att inget har lagts till.`,
      DOK
    ],
    prompter: [
      { rubrik: 'Protokoll', text: `Här är mina anteckningar från mötet: [anteckningar]. Strukturera dem som ett protokoll: beslut, att göra med ansvarig roll och datum, och nästa möte. Lägg inte till något som inte står i anteckningarna.` },
      { rubrik: 'Dagordning', text: `Gör en dagordning för ett möte på [60] minuter om [ämnen]. Tid för varje punkt, och markera vilka punkter som är beslut och vilka som är information.` }
    ],
    tankPa: 'Interna anteckningar går bra. Personalärenden och elevärenden går aldrig.'
  },

  /* ---------- Specialpedagogik och stöd ---------- */
  'pass-med-eleven': {
    titel: 'Ett pass med eleven – 20 minuter',
    verktyg: ['ingen', 'gemini'],
    kort: 'Jag → AI → Jag. Passet börjar och slutar i elevens eget huvud.',
    steg: [
      `<b>Var fastnar det? (3 min)</b> Eleven berättar. Ingen AI ännu. Fråga: <i>Vad har du redan gjort?</i>`,
      `<b>Välj ett verktyg – bara ett (2 min).</b> Förhör, dela upp, planera, förenkla, podd eller quiz. Välj det eleven själv tror på.`,
      `<b>Eleven styr (10 min).</b> Du håller i kontot, eleven skriver eller pratar.`,
      `<b>Utan AI (5 min).</b> <i>Förklara för mig det du nyss lärde dig.</i> Bestäm nästa lilla steg.`
    ],
    tips: `Hjärnaktiviteten sjunker när AI används från start – och ökar när den används efter eget tänkande.`
  },

  'dela-upp-uppgiften': {
    titel: 'Dela upp en uppgift i små steg',
    verktyg: ['gemini'],
    kort: 'Från stor uppgift till checklista med "klar när".',
    passar: 'Elever som läser uppgiften tre gånger och ändå inte vet var de ska börja.',
    steg: [
      G1,
      `Klistra in uppgiftsinstruktionen och prompten nedan. Tryck <b>Enter</b>.`,
      `Låt eleven stryka, ändra ordning och sätta egna tider. Då blir listan elevens.`,
      `Skriv: <b>Gör checklistan till ett Google-dokument med kryssrutor.</b>`,
      `Dela dokumentet med eleven på itslearning eller Drive – då finns listan i mobilen.`
    ],
    prompter: [
      { rubrik: 'Checklista', text: `Här är en uppgift jag ska göra: [klistra in instruktionen]. Gör en checklista med högst 8 steg. Varje steg ska ta högst 20 minuter, börja med det lättaste, och för varje steg skriv vad "klar" betyder. Lägg till hur lång tid allt tar totalt.` }
    ]
  },

  'veckoplan': {
    titel: 'Planera veckan',
    verktyg: ['gemini'],
    kort: 'Prov, jobb och träning i samma schema – med korta pass.',
    passar: 'Elever som har två prov, ett jobb och träning – och pluggar allt kvällen före.',
    steg: [
      G1,
      `Eleven berättar om veckan, du skriver in den i prompten nedan.`,
      `Tryck <b>Enter</b>. Justera tillsammans med eleven.`,
      `Skriv: <b>Gör planen till ett Google-dokument.</b> Dela det med eleven på itslearning eller Drive.`
    ],
    prompter: [
      { rubrik: 'Pluggplan', text: `Gör en pluggplan för nästa vecka. Prov: [matte torsdag, historia fredag]. Jag jobbar [tisdag 16–20] och tränar [måndag och onsdag 18–19.30]. Jag orkar högst 25 minuter i sträck, sedan paus. Sprid ut repetitionen på flera dagar, lägg det svåraste tidigt, och lämna kvällen före provet fri. Skriv som en tabell och lägg till en rad: "Om jag missar en dag gör jag så här."` }
    ]
  },

  'forsta-steget': {
    titel: 'Hitta första steget',
    verktyg: ['gemini'],
    kort: 'När ingenting händer: ett steg på tio minuter. Bara ett.',
    steg: [
      G1,
      `Skriv prompten nedan tillsammans med eleven. Byt ut uppgiften.`,
      `Gör steget direkt – medan eleven sitter kvar.`
    ],
    prompter: [
      { rubrik: 'Första steget', text: `Jag ska [skriva en labbrapport] men kommer inte igång. Ge mig ett första steg som tar högst tio minuter. Bara ett.` }
    ]
  },

  'forklara-intresse': {
    titel: 'Förklara med elevens intresse',
    verktyg: ['gemini'],
    kort: 'Fotboll, bilar, hästar eller spel – och sedan utan liknelsen.',
    passar: 'Elever som säger "jag fattar ingenting" – men kan allt om sitt intresse.',
    steg: [
      `Fråga eleven vad hen är intresserad av.`,
      G1,
      `Låt eleven skriva prompten nedan och svara på frågorna.`,
      `Viktigast: sista steget, där samma sak förklaras utan liknelsen. Provet är utan liknelse.`
    ],
    prompter: [
      { rubrik: 'Förklara med intresset', text: `Förklara vad [en ekvation] är med hjälp av [fotboll]. Högst 6 meningar. Ställ sedan tre frågor till mig, en i taget, och rätta mina svar. Sist: förklara samma sak en gång till, men nu utan [fotboll].` }
    ]
  },

  'prat-till-struktur': {
    titel: 'Från prat till struktur',
    verktyg: ['gemini'],
    kort: 'Eleven pratar in – får en disposition – skriver texten själv.',
    passar: 'Elever som kan berätta allt muntligt men får tomt papper när det ska skrivas.',
    steg: [
      G1,
      `Klicka på <b>mikrofonen</b> i skrivrutan. Eleven pratar om ämnet i 2–3 minuter.`,
      `Lägg till prompten nedan och tryck <b>Enter</b>.`,
      `Eleven skriver texten själv utifrån dispositionen.`,
      `När texten är klar: be om respons – se <a href="#/lathund/respons-elevtext">Ge respons utan att skriva om</a>.`
    ],
    prompter: [
      { rubrik: 'Disposition', text: `Här är mina tankar om [ämne]. Ordna dem i en disposition med rubriker och stödord. Skriv inte texten – använd bara det jag sagt. Markera var jag verkar sakna något.` }
    ],
    tankPa: 'AI:n ordnar, eleven formulerar. Texten som lämnas in är elevens.'
  },

  'foto-utrakning': {
    titel: 'Hitta felet i en uträkning',
    verktyg: ['gemini'],
    kort: 'Eleven fotar sin lösning – Gemini pekar ut felet utan att ge svaret.',
    steg: [
      `Eleven fotar sin uträkning med mobilen eller datorn.`,
      G1,
      `Klicka på <b>+</b> och ladda upp bilden.`,
      `Lägg till prompten nedan och tryck <b>Enter</b>.`,
      `Eleven rättar själv.`
    ],
    prompter: [
      { rubrik: 'Hitta felet', text: `Säg inte rätt svar. Peka ut på vilken rad jag tänkte fel och ställ en fråga som hjälper mig hitta felet.` },
      { rubrik: 'Fler uppgifter', text: `Ge mig fem uppgifter till av samma typ, med andra tal. En i taget. Rätta och säg var jag tänkte fel.` }
    ]
  },

  'instruktion-fem-fragor': {
    titel: 'Gör instruktionen tydlig – fem frågor',
    verktyg: ['gemini'],
    kort: 'Samma tabell varje gång: vad, hur, hur mycket, när, klar när.',
    passar: 'Elever som behöver tydliga instruktioner, till exempel elever med autism.',
    steg: [
      G1,
      `Klistra in prompten och sedan din instruktion. Tryck <b>Enter</b>.`,
      `Fyll i det som står "Fråga läraren".`,
      `Använd samma format varje gång – det är förutsägbarheten som hjälper.`
    ],
    prompter: [
      { rubrik: 'Fem frågor', text: `Gör om instruktionen till en tabell: Vad ska jag göra? Hur? Hur mycket? När ska det vara klart? Hur vet jag att jag är klar? Står det inte – skriv "Fråga läraren".` }
    ]
  },

  'forbered-nya': {
    titel: 'Förbered eleven på något nytt',
    verktyg: ['gemini'],
    kort: 'Studiebesök, prov, vikarie eller praktik – vad händer, när och i vilken ordning.',
    steg: [
      G1,
      `Välj en prompt nedan och skriv in fakta: tider, plats och vad som ska hända.`,
      `Tryck <b>Enter</b>. Kontrollera att inget har lagts till.`,
      `Ge eleven texten i god tid.`
    ],
    prompter: [
      { rubrik: 'Lugn beskrivning', text: `Skriv en lugn beskrivning av [studiebesöket på fredag]. Använd bara de här fakta: [tider, plats, vad vi gör]. Tider i en lista.` },
      { rubrik: 'Berättelse i jag-form', text: `Skriv en kort berättelse i jag-form om [första dagen på praktiken]. Använd bara de här fakta: [fakta]. Korta meningar: vad som händer, vad jag gör, vem jag kan fråga.` }
    ]
  },

  'ikapp-sida': {
    titel: 'Hjälp en elev ikapp efter frånvaro',
    verktyg: ['notebook'],
    kort: 'En halv sida: det viktigaste, vad som kan vänta och var eleven ska börja.',
    steg: [
      N1,
      `Lägg in veckans genomgångar och instruktioner som källor.`,
      `I <b>Studio</b>: klicka på <b>Rapporter</b> → <b>Skapa egen</b> och klistra in prompten nedan.`,
      `Lägg gärna till en kort podd (<b>Ljudöversikt</b> → <b>Kort</b>) av samma källor.`,
      `Kopiera rapporten till ett Google-dokument och dela med eleven på itslearning eller Drive.`
    ],
    prompter: [
      { rubrik: 'Ikapp-sidan', text: `En elev har missat den här veckan. Gör en halv sida: de tre viktigaste sakerna att kunna, vad som kan vänta och vilken uppgift eleven ska börja med.` }
    ]
  },

  'inspelning-anteckningar': {
    titel: 'Gör anteckningar av en inspelad genomgång',
    verktyg: ['notebook'],
    kort: 'Eleven slipper anteckna – och kan läsa det du sa.',
    passar: 'Elever som har svårt att skriva, och elever med hörselnedsättning.',
    steg: [
      `Spela in din genomgång med mobilen.`,
      N1,
      `Ladda upp ljudfilen som källa. Klicka på källan – då syns det du sa som text.`,
      `Skriv prompten nedan i chatten.`,
      `Kopiera anteckningarna till ett Google-dokument och dela med eleven på itslearning eller Drive.`
    ],
    prompter: [
      { rubrik: 'Anteckningar', text: `Gör anteckningar från inspelningen: rubriker, de viktigaste begreppen med en kort förklaring och fem frågor att kunna svara på.` }
    ],
    tankPa: 'Spela bara in din egen genomgång – inte elevernas röster.'
  },

  'filmen-som-text': {
    titel: 'Gör en film till text',
    verktyg: ['notebook'],
    kort: 'Lägg in YouTube-länken – eleven får innehållet skriftligt.',
    passar: 'Elever med hörselnedsättning, och elever som behöver läsa i sin egen takt.',
    steg: [
      N1,
      `Klistra in YouTube-länken som källa. Notebook läser filmens tal som text.`,
      `Skriv prompten nedan i chatten.`,
      `Kopiera svaret till ett dokument och ge eleven det före eller efter filmen.`
    ],
    prompter: [
      { rubrik: 'Filmen som text', text: `Sammanfatta filmen i punktform med rubriker. Förklara de viktigaste begreppen på enkel svenska.` }
    ]
  },

  'upplasning': {
    titel: 'Få en text uppläst',
    verktyg: ['gemini'],
    kort: 'Gemini läser upp sina svar – till exempel en förenklad text.',
    steg: [
      G1,
      `Be Gemini om texten, till exempel en förenklad version (se <a href="#/lathund/forenkla-text">Förenkla en text</a>).`,
      `Klicka på <b>⋮</b> under svaret → <b>Lyssna</b>.`,
      `Eleven kan också ställa frågor med <b>mikrofonen</b> – och få svaret uppläst.`
    ]
  },

  'stavningsstod': {
    titel: 'Stavningsstöd',
    verktyg: ['gemini'],
    kort: 'Rättar stavningen utan att skriva om elevens text.',
    steg: [
      G1,
      `Eleven klistrar in sin text och prompten nedan.`,
      `Gå igenom listan med orden som rättades – tillsammans.`
    ],
    prompter: [
      { rubrik: 'Bara stavning', text: `Rätta bara stavning och skiljetecken. Ändra inga ord eller meningar. Lista sedan orden du rättade.` }
    ]
  },

  'meningsstartare': {
    titel: 'Ge eleven meningsstartare',
    verktyg: ['gemini'],
    kort: 'Färdiga början på meningar – eleven skriver klart själv.',
    passar: 'Elever med svenska som andraspråk, och elever som inte vet hur de ska börja.',
    steg: [
      G1,
      `Skriv prompten nedan och byt ut uppgiften.`,
      `Ge eleven listan. Eleven väljer och skriver klart meningarna själv.`
    ],
    prompter: [
      { rubrik: 'Meningsstartare', text: `Jag ska [jämföra två ideologier]. Ge mig sex meningsstartare. Skriv inte min text.` }
    ]
  },

  'podd-modersmal': {
    titel: 'Podden på modersmålet',
    verktyg: ['notebook'],
    kort: 'Samma källor, två språk – först modersmålet, sedan svenska.',
    passar: 'Elever med svenska som andraspråk.',
    steg: [
      N1,
      N2,
      `Öppna inställningarna och välj elevens modersmål som utdataspråk.`,
      `I <b>Studio</b>: skapa en <b>Ljudöversikt</b>.`,
      `Byt tillbaka till svenska och skapa en ljudöversikt till.`,
      `Ladda ner båda (<b>⋮</b> → <b>Ladda ner</b>). Eleven lyssnar först på modersmålet, sedan på svenska.`
    ]
  },

  'beskriv-bilden': {
    titel: 'Beskriv en bild i ord',
    verktyg: ['gemini'],
    kort: 'Fota tavlan, ett papper eller en bild – Gemini beskriver den.',
    passar: 'Elever med synnedsättning.',
    steg: [
      `Fota tavlan, papperet eller bilden.`,
      G1,
      `Klicka på <b>+</b>, ladda upp bilden och lägg till prompten nedan.`,
      `Klicka på <b>⋮</b> under svaret → <b>Lyssna</b> så läses beskrivningen upp.`
    ],
    prompter: [
      { rubrik: 'Beskriv bilden', text: `Beskriv bilden för en elev som inte kan se den. Börja med helheten, sedan detaljerna uppifrån och ner. Läs upp all text som står i bilden.` }
    ]
  },

  'upplasningsvanligt': {
    titel: 'Gör materialet uppläsningsvänligt',
    verktyg: ['gemini'],
    kort: 'Tabeller och spalter blir obegripliga med talsyntes – det här fixar det.',
    passar: 'Elever med synnedsättning som använder talsyntes eller skärmläsare.',
    steg: [
      G1,
      `Klistra in texten (eller ladda upp dokumentet med <b>+</b>) och prompten nedan.`,
      `Tryck <b>Enter</b>. Kontrollera att inget har fallit bort.`,
      DOK
    ],
    prompter: [
      { rubrik: 'Uppläsningsvänligt', text: `Gör om texten till ren text utan tabeller och spalter. Använd tydliga rubriker och korta stycken. Beskriv bilderna med ord.` }
    ]
  },

  'be-my-ai': {
    titel: 'Be My AI – bilden uppläst i mobilen',
    verktyg: ['app'],
    kort: 'Eleven fotar och får bilden beskriven och uppläst. Gratis.',
    passar: 'Elever med synnedsättning.',
    steg: [
      `Eleven laddar ner appen <b>Be My Eyes</b> (App Store eller Google Play).`,
      `Öppna <b>Be My AI</b> i appen.`,
      `Fota det eleven vill veta något om.`,
      `Eleven får bilden beskriven och uppläst – och kan ställa följdfrågor, till exempel <i>Vad står det på skylten?</i>`
    ],
    tankPa: 'Kan ha fel. Vid viktiga saker kan eleven ringa en frivillig i samma app.'
  },

  'teckensprak': {
    titel: 'Text till teckenspråk',
    verktyg: ['app'],
    kort: 'En animerad figur tecknar en svensk text på svenskt teckenspråk.',
    passar: 'Elever med hörselnedsättning som har teckenspråk som förstaspråk.',
    steg: [
      `Gå till <a href="https://rylo.com/sign/translate">rylo.com/sign/translate</a>. Ingen inloggning behövs.`,
      `Välj <b>Swedish</b> på båda sidor.`,
      `Skriv eller prata in en text, till exempel en instruktion.`,
      `En animerad figur tecknar texten.`
    ],
    tankPa: 'Betaversion. Låt en teckenspråkig elev eller tolk bedöma kvaliteten innan du använder det på riktigt.'
  },

  'live-transcribe': {
    titel: 'Texta tal i realtid',
    verktyg: ['app'],
    kort: 'Live Transcribe textar det du säger – eleven läser i mobilen.',
    passar: 'Elever med hörselnedsättning.',
    steg: [
      `Eleven installerar <b>Live Transcribe</b> (Transkribering och aviseringar) från Google Play. Gratis, bara för Android.`,
      `Välj <b>svenska</b>.`,
      `Lägg mobilen nära den som pratar – på bänken eller vid katedern.`,
      `Eleven läser det du säger i realtid.`
    ]
  },

  'magic-todo': {
    titel: 'Magic ToDo – dela upp i små steg',
    verktyg: ['app'],
    kort: 'Gratis, ingen inloggning. Klicka på ett steg så delas det upp ännu mer.',
    passar: 'Elever som har svårt att komma igång och planera.',
    steg: [
      `Gå till <a href="https://goblin.tools">goblin.tools</a> och välj <b>Magic ToDo</b>.`,
      `Skriv uppgiften, till exempel <i>Skriva labbrapport om pendeln</i>.`,
      `Välj med chilifrukterna hur små stegen ska bli.`,
      `Klicka på ett steg som känns stort – då delas det upp ännu mer.`
    ]
  },

  'steg-med-bilder': {
    titel: 'Instruktion steg för steg med bilder',
    verktyg: ['gemini'],
    kort: 'Korta steg, ett verb per rad – och en bild till varje.',
    passar: 'Elever med intellektuell funktionsnedsättning eller språkstörning.',
    steg: [
      G1,
      `Klistra in instruktionen och prompten nedan.`,
      `Tryck <b>Enter</b>. Granska bilderna – byt ut de som blev konstiga.`,
      `Lägg in stegen och bilderna i ett dokument och skriv ut.`
    ],
    prompter: [
      { rubrik: 'Steg med bilder', text: `Gör om instruktionen till högst sex korta steg. Ett steg per rad, börja med ett verb. Skapa sedan en enkel bild utan text till varje steg.` }
    ]
  },

  'svarsalternativ': {
    titel: 'Frågor med svarsalternativ',
    verktyg: ['gemini'],
    kort: 'Eleven väljer i stället för att formulera – och får direkt veta om det blev rätt.',
    passar: 'Elever med intellektuell funktionsnedsättning, och elever som behöver en snabb vinst.',
    steg: [
      G1,
      `Klistra in texten och prompten nedan.`,
      `Låt eleven svara – med dig bredvid.`
    ],
    prompter: [
      { rubrik: 'Fem frågor', text: `Ställ fem enkla frågor om texten, en i taget. Ge tre svarsalternativ till varje fråga. Säg om jag svarar rätt och förklara kort.` }
    ]
  },

  'dela-utan-elevkonto': {
    titel: 'Ge eleven materialet – utan elevkonto',
    verktyg: ['notebook'],
    kort: 'Eleverna har inga AI-konton. Så får de ändå det du skapat.',
    steg: [
      `<b>Podd:</b> <b>⋮</b> → <b>Ladda ner</b> → dela ljudfilen på itslearning eller Drive.`,
      `<b>Video:</b> <b>⋮</b> → <b>Ladda ner</b> → dela videon på itslearning eller Drive.`,
      `<b>Studieguide, ordlista, plan:</b> kopiera till ett Google-dokument → dela på itslearning eller Drive, eller skriv ut.`,
      `<b>Quiz och frågekort:</b> kör tillsammans på skärmen – eller kopiera frågorna till ett dokument.`
    ],
    tips: `Tankekarta, quiz och chatten fungerar bäst live: eleven klickar och svarar, du håller i kontot.`
  },

  'stodmaterial-notebook': {
    titel: 'Samla Skolverkets stödmaterial i en anteckningsbok',
    verktyg: ['notebook'],
    kort: 'Fråga materialet om extra anpassningar – och se var det står.',
    steg: [
      N1,
      `Lägg in Skolverkets allmänna råd om extra anpassningar och särskilt stöd, era egna rutiner och stödmaterial från <a href="https://www.spsm.se">spsm.se</a>.`,
      `Ställ frågor i chatten, till exempel prompten nedan.`,
      `Gör gärna en podd av materialet till nya kollegor.`
    ],
    prompter: [
      { rubrik: 'Fråga materialet', text: `Vilka extra anpassningar nämns för läs- och skrivsvårigheter? Var står det?` }
    ],
    tankPa: 'Bara generella frågor. Utredningar, åtgärdsprogram och kartläggningar av enskilda elever är konfidentiella.'
  },

  'elevblad': {
    titel: 'Gör ett färdigt elevblad',
    verktyg: ['gemini'],
    kort: 'Checklistor och träningsblad på minuter.',
    steg: [
      G1,
      `Välj en prompt nedan och anpassa den.`,
      `Tryck <b>Enter</b> och kontrollera bladet.`,
      `Gemini gör det som Google-dokument – skriv ut eller dela.`
    ],
    prompter: [
      { rubrik: 'Komma igång', text: `Gör en checklista för en elev som ska komma igång med ett större arbete: 8 punkter, enkel svenska, kryssrutor, som Google-dokument.` },
      { rubrik: 'Träna ett ord', text: `Gör tio meningar som tränar ordet [eftersom] i ett textstycke om [klimat].` }
    ]
  },

  /* ---------- SYV ---------- */
  'syv-presentation': {
    titel: 'Skapa en presentation inför ett val',
    verktyg: ['gemini'],
    kort: 'Högskola, yrkeshögskola eller jobb – en färdig presentation att redigera.',
    steg: [
      G1,
      `Klistra in prompten nedan och anpassa målgrupp och innehåll.`,
      `Gemini skapar presentationen. Öppna den i Google Presentationer.`,
      `Kontrollera alla datum, regler och poäng mot antagning.se och studera.nu.`,
      `Lägg till era egna datum och kontaktuppgifter.`
    ],
    prompter: [
      { rubrik: 'Söka till högskolan', text: `Skapa en presentation i Google Presentationer med 8 bilder för elever i åk 3 om hur man söker till högskolan: behörighet, meritvärde, högskoleprovet, viktiga datum och var man hittar mer. En rubrik och högst fyra punkter per bild.` },
      { rubrik: 'Vägar efter gymnasiet', text: `Skapa en presentation i Google Presentationer med 6 bilder för elever på [programmet] om vägar efter gymnasiet: jobba direkt, yrkeshögskola, högskola och folkhögskola. För varje väg: vad det är, hur lång tid det tar och ett exempel från programmets område.` }
    ],
    tankPa: 'Regler, datum och poäng ändras – och AI kan ha fel. Kontrollera alltid mot originalkällan.'
  },

  'syv-yrkespodd': {
    titel: 'Skapa en podd om ett yrke eller en utbildning',
    verktyg: ['notebook'],
    kort: 'Eleven lyssnar sig in i ett yrke – utifrån öppna källor du valt.',
    steg: [
      N1,
      `Lägg in öppna källor om yrket eller utbildningen: Arbetsförmedlingens yrkesbeskrivning, utbildningens webbsida, en YouTube-film med någon som jobbar i yrket.`,
      `I <b>Studio</b>: klicka på pennan på <b>Ljudöversikt</b>, välj <b>Kort</b> och klistra in prompten nedan.`,
      `Klicka på <b>Generera</b>. Lyssna igenom.`,
      `<b>⋮</b> → <b>Ladda ner</b>. Dela med eleven eller klassen på itslearning eller Drive.`
    ],
    prompter: [
      { rubrik: 'Anpassa podden', text: `Lyssnaren är en gymnasieelev som funderar på yrket. Berätta vad man gör en vanlig dag, vilken utbildning som krävs, hur arbetsmarknaden ser ut och vilka egenskaper som är bra att ha. Säg tydligt om något inte står i källorna.` }
    ]
  },

  'syv-intervju': {
    titel: 'Träna anställningsintervju',
    verktyg: ['gemini'],
    kort: 'AI:n är rekryteraren – eleven tränar utan publik.',
    steg: [
      G1,
      `Klistra in prompten nedan och byt ut yrket och arbetsplatsen.`,
      `Eleven svarar – skriftligt eller med mikrofonen. Du sitter bredvid.`,
      `Prata efteråt: Vilken fråga var svårast? Vad säger du nästa gång?`
    ],
    prompter: [
      { rubrik: 'Intervjun', text: `Agera som rekryterare för jobbet som [yrke] på [typ av arbetsplats]. Intervjua mig: en fråga i taget, vänta på mitt svar. Efter sex frågor: kliv ur rollen och ge mig feedback – tre styrkor och två saker att träna på.` }
    ],
    tankPa: 'Eleven svarar som sig själv men skriver inte sitt namn eller andra personuppgifter.'
  },

  'syv-cv': {
    titel: 'Respons på CV eller personligt brev',
    verktyg: ['gemini'],
    kort: 'Eleven får respons – och skriver om själv.',
    steg: [
      `Eleven tar bort namn, adress, telefonnummer och personnummer ur texten.`,
      G1,
      `Klistra in texten och en prompt nedan.`,
      `Eleven väljer vad hen vill ändra – och skriver om själv.`
    ],
    prompter: [
      { rubrik: 'Respons', text: `Ge respons på mitt personliga brev till jobbet som [yrke]. Vad är bra, vad saknas och vad skulle en arbetsgivare fastna för? Skriv inte om texten.` },
      { rubrik: 'Hitta styrkorna', text: `Ställ fem frågor till mig, en i taget, som hjälper mig hitta konkreta exempel på mina styrkor att skriva om i ett personligt brev.` }
    ]
  },

  'syv-utforska': {
    titel: 'Utforska yrken utifrån intressen',
    verktyg: ['gemini'],
    kort: 'En startpunkt för samtalet – inte en vägledning.',
    steg: [
      G1,
      `Klistra in prompten nedan tillsammans med eleven.`,
      `Eleven svarar på frågorna.`,
      `Använd förslagen som underlag för ert samtal. Kontrollera utbildningsvägarna på utbildningsinfo.se och antagning.se.`
    ],
    prompter: [
      { rubrik: 'Utforska', text: `Jag gillar [intressen] och är bra på [styrkor]. Ställ fem frågor till mig, en i taget, om vad jag tycker om att göra. Föreslå sedan sex yrken – blanda yrken med olika lång utbildning – och berätta kort vad man gör i varje.` }
    ],
    tankPa: 'AI:ns förslag kan vara snäva eller stereotypa. Det är du som vägleder.'
  },

  'syv-arbetsmarknad': {
    titel: 'Sammanfatta en rapport om arbetsmarknaden',
    verktyg: ['notebook'],
    kort: 'Fråga en lång prognos – och se var svaret står.',
    steg: [
      N1,
      `Ladda upp rapporten som källa, till exempel Arbetsförmedlingens yrkesprognoser eller en rapport från SCB.`,
      `Skriv prompten nedan i chatten.`,
      `Klicka på siffrorna i svaret och kontrollera i rapporten.`
    ],
    prompter: [
      { rubrik: 'Fråga rapporten', text: `Vilka yrken som elever på [programmet] kan nå har goda chanser till jobb de närmaste fem åren? Svara i en tabell och visa var det står.` }
    ]
  },

  'syv-checklista': {
    titel: 'Checklista inför ansökan',
    verktyg: ['gemini'],
    kort: 'Alla steg från nu till antagningsbesked – månad för månad.',
    steg: [
      G1,
      `Klistra in prompten nedan.`,
      `Kontrollera alla datum mot antagning.se.`,
      `Skriv: <b>Gör checklistan till ett Google-dokument med kryssrutor.</b> Dela med klassen på itslearning eller Drive.`
    ],
    prompter: [
      { rubrik: 'Checklista', text: `Gör en checklista för en elev i åk 3 som ska söka till högskolan i vår. Alla steg från nu till antagningsbesked, med månad för varje steg. Enkel svenska och kryssrutor.` }
    ],
    tankPa: 'Datum ändras från år till år. Kontrollera alltid mot antagning.se.'
  },

  'syv-lektion': {
    titel: 'Planera en lektion eller gruppvägledning',
    verktyg: ['gemini'],
    kort: 'Ett färdigt upplägg med övningar och tidsplan.',
    steg: [
      G1,
      `Klistra in prompten nedan och anpassa klass och tema.`,
      `Tryck <b>Enter</b>. Be om ändringar: <i>Kortare</i>, <i>Mer rörelse</i>, <i>En övning till</i>.`,
      DOK
    ],
    prompter: [
      { rubrik: 'Lektionsupplägg', text: `Planera ett 60-minuterspass för en klass i åk [2] på [programmet] om [att välja efter gymnasiet]. Två övningar där eleverna pratar med varandra och en exit ticket. Tidsplan i tabell.` }
    ]
  },

  'syv-samtalsfragor': {
    titel: 'Förbered frågor till vägledningssamtal',
    verktyg: ['gemini'],
    kort: 'Öppna frågor – från lätta till mer reflekterande.',
    steg: [
      G1,
      `Klistra in prompten nedan. Beskriv situationen generellt – aldrig en enskild elev.`,
      `Välj de frågor som passar dig och ditt sätt att samtala.`
    ],
    prompter: [
      { rubrik: 'Samtalsfrågor', text: `Ge mig tio öppna frågor till ett vägledningssamtal med en elev som är osäker på vad hen vill göra efter gymnasiet. Sortera dem från lätta att svara på till mer reflekterande.` }
    ],
    tankPa: '"En elev i åk 2 som funderar på att byta program" räcker alltid. Inga uppgifter om en verklig elev.'
  },

  /* ---------- Mentor ---------- */
  'mentorstid': {
    titel: 'Planera en mentorstid',
    verktyg: ['gemini'],
    kort: 'Uppstart, en övning där alla får säga något, och ett avslut.',
    steg: [
      G1,
      `Klistra in prompten nedan och byt ut tema och klass.`,
      `Tryck <b>Enter</b>. Ändra det som inte passar din klass.`,
      DOK
    ],
    prompter: [
      { rubrik: 'Mentorstid', text: `Planera 30 minuters mentorstid för en klass i åk [1] om [stress inför proven]. En uppstart, en övning där alla får säga något, och ett avslut. Tidsplan i tabell.` },
      { rubrik: 'Klassråd', text: `Gör en dagordning till ett klassråd på 20 minuter. Punkter: [punkter]. Lägg till en punkt där alla får komma med förslag.` }
    ]
  },

  'utvecklingssamtal': {
    titel: 'Förbered ett utvecklingssamtal',
    verktyg: ['gemini'],
    kort: 'En samtalsmall med öppna frågor – samma för alla elever.',
    steg: [
      G1,
      `Klistra in prompten nedan.`,
      `Gemini gör mallen som Google-dokument. Skriv ut en per elev.`,
      `Anteckningarna om eleven skriver du för hand eller i skolans system – inte i Gemini.`
    ],
    prompter: [
      { rubrik: 'Samtalsmall', text: `Gör en samtalsmall för ett utvecklingssamtal med en gymnasieelev: fem öppna frågor om trivsel, studier och framtid, och en ruta för överenskomna nästa steg. Som Google-dokument.` }
    ],
    tankPa: 'Mallen gör du i Gemini. Allt om den enskilda eleven stannar utanför AI.'
  },

  'studieteknik-lektion': {
    titel: 'Lär klassen studieteknik som fungerar',
    verktyg: ['gemini', 'notebook'],
    kort: 'Självtest och spridd repetition slår omläsning – visa hur.',
    steg: [
      G1,
      `Klistra in prompten nedan och få ett färdigt upplägg.`,
      `Förbered ett exempel: skapa frågekort i Notebook på ett kommande prov (se <a href="#/lathund/skapa-fragekort">Skapa frågekort</a>).`,
      `Visa på projektorn hur eleverna kan förhöra sig själva.`
    ],
    prompter: [
      { rubrik: 'Lektionen', text: `Planera ett 30-minuterspass om studieteknik för gymnasieelever: självtest och spridd repetition jämfört med omläsning och understrykning. En kort förklaring, en övning där eleverna testar självtest, och en veckoplan de fyller i.` }
    ]
  },

  /* ---------- Elevhälsan ---------- */
  'eh-material': {
    titel: 'Gör informationsmaterial om hälsa',
    verktyg: ['notebook'],
    kort: 'Från 1177 och UMO till en sida, en podd eller en infografik.',
    steg: [
      N1,
      `Lägg in öppna källor som länkar: 1177, UMO, Folkhälsomyndigheten.`,
      `Skriv prompten nedan i chatten – eller skapa en <b>Infografik</b> eller <b>Ljudöversikt</b> i Studio.`,
      `Kontrollera innehållet mot källorna.`,
      `Kopiera till ett dokument, skriv ut eller dela.`
    ],
    prompter: [
      { rubrik: 'Informationsblad', text: `Gör en text för gymnasieelever om [sömn] utifrån källorna. Högst en sida, enkel svenska, fem konkreta råd och var man kan få hjälp.` }
    ]
  },

  'eh-lektion': {
    titel: 'Planera ett pass om hälsa',
    verktyg: ['gemini'],
    kort: 'Stress, sömn, relationer eller alkohol – med övningar.',
    steg: [
      G1,
      `Klistra in prompten nedan och byt ut tema och klass.`,
      `Tryck <b>Enter</b>. Kontrollera fakta mot 1177 eller UMO.`,
      DOK
    ],
    prompter: [
      { rubrik: 'Lektionsupplägg', text: `Planera ett 40-minuterspass för en gymnasieklass om [stress]. En kort faktadel, en övning i par och var man kan få hjälp på skolan och utanför. Tidsplan i tabell.` }
    ]
  }
};

/* ==========================================================================
   ROLLERNA – vilka lathundar som visas för vem, och i vilka grupper.
   ========================================================================== */
const ROLLER = [
  {
    id: 'larare', namn: 'Lärare', farg: '#2E6DB4',
    ikon: 'M4 5h16v10H4z M9 19h6 M12 15v4',
    intro: 'Skapa material, använd AI med eleverna utan elevkonton och spara tid i planeringen.',
    grupper: [
      { rubrik: 'Skapa material till eleverna', lathundar: ['skapa-podd', 'skapa-presentation', 'skapa-sammanfattning', 'skapa-quiz', 'skapa-fragekort', 'skapa-video', 'skapa-tankekarta', 'skapa-studieguide', 'skapa-infografik', 'skapa-ovningsblad', 'skapa-provversion', 'skapa-exempel', 'skapa-dilemma', 'skapa-bild', 'skapa-checklista', 'foreskrift-begriplig', 'horforstaelse', 'canvas', 'skapa-musik'] },
      { rubrik: 'Använd AI med eleverna – utan elevkonton', lathundar: ['forhor-guidad', 'rollspel', 'felsokning', 'arbetsdag', 'granska-ai-svar', 'sokratisk', 'respons-elevtext', 'samtal-malsprak'] },
      { rubrik: 'Anpassa för elever i behov av stöd', lathundar: ['forenkla-text', 'skapa-ordlista', 'instruktion-fem-fragor', 'dela-upp-uppgiften', 'inspelning-anteckningar', 'upplasning'], fler: { text: 'Alla stödverktyg, sorterade efter elevens behov', roll: 'specialpedagog' } },
      { rubrik: 'Planera och spara tid', lathundar: ['ai-anpassa-uppgift', 'deep-research', 'skriv-mejl', 'infobrev', 'oversatt', 'gor-dokument', 'gemini-i-dokument'] }
    ]
  },
  {
    id: 'specialpedagog', namn: 'Specialpedagog', farg: '#7A4FA3',
    ikon: 'M12 3a4 4 0 1 1 0 8a4 4 0 0 1 0-8z M5 21c0-4 3-7 7-7s7 3 7 7',
    intro: 'Studieteknik och stöd – sorterat efter elevens behov. Mycket fungerar med eleven bredvid dig.',
    grupper: [
      { rubrik: 'Med eleven bredvid dig', lathundar: ['pass-med-eleven', 'forhor-guidad', 'dela-upp-uppgiften', 'veckoplan', 'forklara-intresse', 'prat-till-struktur', 'forsta-steget'] },
      { rubrik: 'Inför ett prov', lathundar: ['provpaket', 'skapa-podd', 'skapa-quiz', 'skapa-fragekort', 'skapa-studieguide', 'var-star-det', 'dela-utan-elevkonto'] },
      { rubrik: 'Svårt att läsa', lathundar: ['skapa-podd', 'skapa-video', 'forenkla-text', 'upplasning'] },
      { rubrik: 'Svårt att skriva', lathundar: ['inspelning-anteckningar', 'prat-till-struktur', 'stavningsstod', 'respons-elevtext'] },
      { rubrik: 'Svårt med svenska språket', lathundar: ['skapa-ordlista', 'podd-modersmal', 'meningsstartare', 'skapa-bild'] },
      { rubrik: 'Ska komma ikapp efter frånvaro', lathundar: ['ikapp-sida'] },
      { rubrik: 'Svårt att komma igång och planera', lathundar: ['dela-upp-uppgiften', 'veckoplan', 'forsta-steget', 'magic-todo'] },
      { rubrik: 'Behöver tydliga instruktioner', lathundar: ['instruktion-fem-fragor', 'forbered-nya', 'skapa-tankekarta'] },
      { rubrik: 'Svårt med matematiken', lathundar: ['forhor-guidad', 'foto-utrakning', 'forklara-intresse'] },
      { rubrik: 'Synnedsättning', lathundar: ['beskriv-bilden', 'upplasningsvanligt', 'upplasning', 'be-my-ai'] },
      { rubrik: 'Hörselnedsättning', lathundar: ['filmen-som-text', 'inspelning-anteckningar', 'teckensprak', 'live-transcribe'] },
      { rubrik: 'Intellektuell funktionsnedsättning', lathundar: ['lattlast-text', 'steg-med-bilder', 'svarsalternativ', 'forbered-nya'] },
      { rubrik: 'För ditt eget arbete', lathundar: ['stodmaterial-notebook', 'elevblad', 'deep-research'] }
    ]
  },
  {
    id: 'syv', namn: 'Studie- och yrkesvägledare', farg: '#2F8F6B',
    ikon: 'M12 3l9 4-9 4-9-4z M6 9v5c0 2 3 4 6 4s6-2 6-4V9',
    intro: 'Material om yrken och utbildningar, träning inför intervjuer och förberedelser för vägledningen.',
    grupper: [
      { rubrik: 'Information och material', lathundar: ['syv-presentation', 'syv-yrkespodd', 'syv-arbetsmarknad', 'syv-checklista', 'infobrev', 'oversatt', 'lattlast-text'] },
      { rubrik: 'Med eleven', lathundar: ['syv-intervju', 'syv-cv', 'syv-utforska'] },
      { rubrik: 'Förbered och planera', lathundar: ['syv-lektion', 'syv-samtalsfragor', 'deep-research', 'skriv-mejl'] }
    ]
  },
  {
    id: 'mentor', namn: 'Mentor', farg: '#C2702A',
    ikon: 'M8 11a3 3 0 1 0 0-6a3 3 0 0 0 0 6z M16 11a3 3 0 1 0 0-6a3 3 0 0 0 0 6z M2 20c0-3 3-5 6-5s6 2 6 5 M14 15c3 0 8 1 8 5',
    intro: 'Mentorstid, kontakt med vårdnadshavare och stöd till elever som behöver planera.',
    grupper: [
      { rubrik: 'Mentorstiden', lathundar: ['mentorstid', 'skapa-dilemma', 'studieteknik-lektion'] },
      { rubrik: 'Kontakt med hemmet', lathundar: ['infobrev', 'skriv-mejl', 'oversatt', 'lattlast-text'] },
      { rubrik: 'Stöd till eleven', lathundar: ['utvecklingssamtal', 'veckoplan', 'dela-upp-uppgiften', 'forsta-steget', 'magic-todo'] }
    ]
  },
  {
    id: 'elevhalsa', namn: 'Elevhälsan', farg: '#B23A5B',
    ikon: 'M12 20s-7-4.5-7-10a4 4 0 0 1 7-2.5A4 4 0 0 1 19 10c0 5.5-7 10-7 10z',
    intro: 'Kurator, skolsköterska och elevhälsoteam: informationsmaterial och lektionspass – aldrig elevärenden.',
    varning: 'Elevärenden, journaler, samtalsanteckningar och allt om enskilda elever är konfidentiellt. Det får aldrig in i någon AI-tjänst – inte heller utan namn om eleven går att känna igen.',
    grupper: [
      { rubrik: 'Material till elever', lathundar: ['eh-material', 'skapa-podd', 'skapa-infografik', 'lattlast-text', 'oversatt'] },
      { rubrik: 'Planera och spara tid', lathundar: ['eh-lektion', 'deep-research', 'skriv-mejl', 'infobrev', 'skapa-presentation'] }
    ]
  },
  {
    id: 'ledning', namn: 'Ledning och administration', farg: '#4A5568',
    ikon: 'M4 21V7l8-4 8 4v14 M9 21v-6h6v6 M8 10h.01 M12 10h.01 M16 10h.01',
    intro: 'Rektorer, administratörer och övrig personal: text, möten, presentationer och kalkylark.',
    grupper: [
      { rubrik: 'Text och kommunikation', lathundar: ['skriv-mejl', 'infobrev', 'oversatt', 'korrekturlas', 'skapa-sammanfattning'] },
      { rubrik: 'Möten och presentationer', lathundar: ['protokoll', 'skapa-presentation', 'gemini-i-dokument', 'canvas'] },
      { rubrik: 'Underlag och kalkyler', lathundar: ['kalkylark', 'gor-dokument', 'deep-research'] }
    ]
  }
];
