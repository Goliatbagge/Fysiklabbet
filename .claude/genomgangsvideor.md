# Genomgångsvideor

Animerade genomgångar av ett teoriavsnitt, 1920×1080, 30 fps, med
berättarrösten Nils (samma röst som lösningsfilmerna, se
[`losningsfilmer.md`](losningsfilmer.md)). Första filmen: Cirkulär rörelse
(`fy2-1.5`), november 2026. Filerna ligger i `.shots/genomgang-video/<avsnitt>/`
(versionshanteras inte).


> ⛔ **ALDRIG PUBLICERA EN FILM SOM SAM INTE HAR KONTROLLERAT** (krav 2026-12-11).
> Ladda upp som **Olistad**, utan spellista, och skicka länken youtu.be/<id>.
> Offentlig, spellista, inbäddning på sajten, UPDATES, planerat.md och push
> görs först efter hans uttryckliga godkännande. Gäller alla filmer.

## Innehållet (användarens beställning 2026-11-12)

- Begreppen och formlerna förklaras noga, så att eleven förstår dem.
- **Inga räkneexempel**: de blir egna videor. **Undantag: avsnitt som
  KOMBINERAR redan kända samband** (energiprincipen med cirkulär rörelse,
  gravitationslagen som centripetalkraft). Där repeteras sambanden kort,
  och sedan bärs filmen av konkreta räkneexempel med siffror i stället för
  allmänna härledningar (användarkrav 2026-11-17, se lärdom 39).
- **Matematik: belysande exempel får ingå i genomgången** (användaren
  2026-12-16, första filmen ma1c-6.1). Håll filmen runt 10 minuter, aldrig
  över 17. Blir den längre med bra exempel: säg till, och dela i två
  filmer, en med teori och korta exempel och en med fler exempel.
- Ingen kuriosa, inga demonstrationer och inga långa härledningar. En kort
  härledning på två eller tre rader (Newtons andra lag ger
  $F_C = m \cdot v^2 / r$) och en snabb bild av varför något gäller
  (Δv pekar inåt) går bra.
- Följ genomgångens beteckningar och sammanfattning. Det som står i
  `::: sammanfattning` ska finnas med.
- Filmen slutar med en sammanfattningsbild (kort i 2 × 2) och logotypen i
  tystnad. Ingen hälsning och ingen avslutningsreplik.

## Kedjan

| Steg | Fil | Vad den gör |
|---|---|---|
| 1 | `manus.json` | segment med `id`, `tal`, `min` (minsta längd i s); tysta övergångar `x1` … mellan scenerna |
| 2 | `python rost.py [id …]` | rösten (kopia från lösningsfilmerna) |
| 2b | (utgår) | Ingen provlyssning: rendera direkt när rösten är gjord (användarbeslut 2026-12-03). `provlyssna.py` behövs inte |
| 3 | `python tider.py` | **tidslinjen räknas ur röstlängderna**: varje segment får max(min, replik + luft). Skriver `tider.js`, `rost/placering.json`, `langd.json` |
| 4 | `video.html` | läser `tider.js`; `S('id')` = segmentets start. Allt animeras i förhållande till sitt segment |
| 5 | `node capture.js stills t1,t2,…` | stillbilder för granskning |
| 6 | `node kontaktark.js` | **kontaktark med en bild var tredje sekund** (`ark/ark-NN.png`, tidsstämpel i hörnet). Gå igenom varje ark mot manuset innan full rendering |
| 7 | `python mix_rost.py`, `node capture.js video 30`, `python mix_rost.py mux` | ljud, bild (cirka 6 bildrutor/s, så 7 minuter film tar cirka 35 minuter) och färdig film |

**Rendera parallellt** (fy2-1.6, 2026-12-02): ett enda headless-Chrome
som bakgrundsjobb tog 1,4 s per bildruta och använde en kärna (cirka 14 %
CPU), så tio minuter film hade tagit sju timmar. `node capture-parallell.js 6 30`
(kopiera från `.shots/genomgang-video/fy2-1.6/`) delar filmen i sex bitar
med varsin webbläsare och ffmpeg (crf 16) och klistrar ihop dem till
`frames.mp4` med `-c copy`. Tio minuter film tog 70 minuter. Kör sedan
`python mix_rost.py mux` som vanligt.

**⛔ Bara EN rendering i taget på datorn** (Sam 2026-12-19, stående
regel). Innan `capture-parallell.js` eller `capture.js video` startas:
kolla att ingen annan rendering går, från någon session, med
`Get-CimInstance Win32_Process -Filter "Name='node.exe'" | Where-Object
CommandLine -match 'capture'` (samt Labbfolkets och reelens
byggskript). Går en rendering: förbered allt annat (röst, tidslinje,
stillbilder, kontaktark) och starta renderingen först när den andra är
klar. Fråga inte Sam om det, vänta bara.

**Mejla Sam när en rendering är klar** (Sam 2026-12-19, stående regel):
ett kort mejl från hans Gmail till hans egen Gmail, ämnet "Renderingen
klar: <film>". Mejlet skickas när filmen ligger uppladdad som olistad,
med länken youtu.be/<id> först, sedan längd, filens plats och nästa steg. Gäller varje
rendering, även omrenderingar.

Skillnaden mot lösningsfilmerna: där står bilden still när repliken är
längre än animationen (`tidsvarp.py`). En genomgång har rörelse som pågår
hela tiden (en boll som snurrar), och en frusen rörelse ser trasig ut.
Därför anpassas tidslinjen efter rösten i stället.

## Checklista innan rösten genereras

Samlad ur användarens återkoppling på `fy2-1.5` och `fy2-1.6` (tre
omarbetningar 2026-11-16 till 2026-12-01). Gå igenom manuset och
bildplanen punkt för punkt, så att filmen blir rätt första gången.
Detaljerna står i lärdomarna nedan.

**Upplägg**
- [ ] Inledningen säger *varför* det här tas upp och vad som kommer (43).
- [ ] Kombinerar avsnittet kända samband? Kort repetition, sedan
      räkneexempel med siffror, inga allmänna härledningar (39).
- [ ] Varje exempel kommer direkt efter det samband det använder (44).

**Formler och storheter**
- [ ] Varje formel med index eller numrerade lägen (E_p1, E_k2, m₁) följs
      av vad indexen står för och vad likheten innebär i ord (49).
- [ ] Rösten säger vilken storhet ett värde gäller när den kan variera:
      "farten V längst ner", inte bara "farten V" (46).
- [ ] Konstanter skrivs med likhetstecken: g = 9,82 m/s², aldrig ≈ (50).

**Insättningar**
- [ ] Varje insättning föregås av en klammer, och rösten presenterar
      värdena ett i taget innan de sätts in (42).
- [ ] Klammerns rader står i den ordning storheterna kommer i formeln (48).
- [ ] Det framräknade värdet sätts in (v), inte en omskrivning av det (v²) (40).
- [ ] Ett tidigare uträknat värde får "(från a)" i klammern, och rösten
      säger "Från A-uppgiften har vi …". Gäller också värden som räknades
      ut i ett tidigare steg men inte längre syns (41).

**Bilden**
- [ ] Föremål och människor har verklighetstrogna proportioner och lägen
      (en gungsits ungefär en halv meter över marken) (51).
- [ ] Verkliga föremål ritas på riktigt: jorden och månen ur texturer,
      aldrig påhittade kontinenter (45).
- [ ] Ingen etikett ligger på ett föremål som rör sig, och ingen text
      sticker utanför bilden: granska kontaktarken (2).

## Lärdomar (rättade fel)

Lägg till en punkt varje gång något behöver göras om.

1. **Ingen tom bild medan rösten talar.** När ett objekt tonar ut och nästa
   tonar in ska tonningarna överlappa. I första filmen tonade den snurrande
   kroppen ut 0,9 s in i repliken "Vi jämför hastigheten i två lägen", men
   de två lägena kom först efter 4 s. Cirkeln stod tom i 3 sekunder. Samma
   fel i lodräta cirkeln: krafterna i det övre läget försvann 4 s innan
   gränsfallets pilar kom. Låt det gamla stå kvar tills det nya tonar in.
2. **Granska mitt i replikerna, inte bara vid segmentens början och slut.**
   Felen ovan syntes inte på stillbilderna, som var tagna några sekunder in
   i varje segment. Gör ett kontaktark med en bild var tredje sekund (eller
   i början, mitten och slutet av varje segment) innan hela filmen
   renderas. En omrendering kostar en halvtimme.
3. **Etiketten står bredvid pilspetsen, inte i pilens förlängning.** I
   förlängningen hamnar den på medelpunkten, på en annan pils etikett
   eller på strängen. Lägg den vinkelrätt ut från pilen, och hos två
   parallella pilar (F_C och a_C sida vid sida) på var sin sida.
4. **Nya HTML-element ärver inte typsnittet.** Sammanfattningskorten fick
   seriftypsnitt eftersom bara `.lay` hade `font-family`. Sätt Poppins på
   varje ny klass som inte är `.lay`.
5. **En bildtext ska tillföra något.** "Skalan på krafterna är vald för att
   synas" var överflödig, eftersom pilarnas längder stämmer med
   ekvationerna (F_S + F_G = F_C). Den togs bort.
6. **Inget kursnamn, ingen nivå och inget avsnittsnummer i filmen**
   (användarkrav 2026-11-14). Innehåll kan flyttas mellan kurser och
   kursnamn kan bytas. Titelbilden säger "Genomgång" och ämnet, rubriken
   bara ämnet. Då håller filmen längre.
7. **Varje algebraiskt steg visas, ett per rad eller led.** I första
   filmen gick (ω · r)²/r direkt till ω² · r, och insättningen av
   v = 2π · r/T i F_C = m · v²/r visades inte alls. Skriv kvadreringen som
   eget led, ha r i nämnaren som eget led och förkortningen med ettor
   (regel 22 i `losningsfilmer.md`); rösten säger "r delat med r är ett".
   En härledning får vara kort men aldrig hoppa.
8. **En formel som används igen visas igen.** Kommer ett uttryck från en
   tidigare bild (a_C = v²/r när F_C tas fram) står formeln som en liten
   påminnelseruta i bilden när den används, och rösten säger varifrån den
   kommer (regel 42 i `rostmanus`). Samma princip som punkt 8 under
   Presentationsläget i CLAUDE.md.
9. **Storhetsnamnen följer användarens ordval, konsekvent i bild och tal.**
   T heter periodtid. Kontrollera att samma storhet inte heter två saker
   (period/periodtid) någonstans i filmen.
10. **Jämförelser och gränsvärden säger vad och när** (regel 43 i
    `rostmanus`): "minsta farten, för att vikten precis ska ta sig runt".
11. **Ingen lång stillastående figur.** Lodräta cirkeln stod still i 14
    sekunder medan rösten beskrev krafterna. Låt något röra sig som hör
    till repliken (vikten som går runt), eller tänd det som nämns.
12. **Rader i en härledningskedja staplas efter uppmätt höjd, aldrig med
    fasta y-värden.** Nästlade bråk är olika höga, och med fasta lägen gick
    nämnaren i en rad in i täljaren på nästa (det såg ut som en trasig
    glyf, "4π" med ett överstruket tecken). Använd `stapla(ids, glapp)` i
    `video.html`, som läser `offsetHeight`, och skriv ut radens nederkant
    i konsolen. Den ska ligga minst 60 px över bildens underkant. Raderna
    som fortsätter med = placeras rakt under likhetstecknet ovanför
    (`underLika`).
13. **En ruta som växer med fler led tar bara plats för det som syns.**
    Dolda led med `opacity: 0` breddar ändå rutan, så att den krockar med
    det som står bredvid. Sätt `grow: true` på raden, så döljs leden med
    `display: none` tills de tänds.
14. **En ny formel som förs upp i formelrutan ska fånga blicken, och rösten
    säger att det är en ny formel** (användarkrav 2026-11-15). När
    ω² · r härleddes längst ned i bild låg blicken kvar där, och ledet som
    tändes i rutan högst upp syntes inte. Rösten sa bara "kvar står omega i
    kvadrat gånger r". Nu: ledet i rutan pulserar (markering + kort
    förstoring, `pulse: true` på ledet), och en egen replik ankrad på det
    ögonblicket säger vad vi fått fram: "En alternativ formel för
    centripetalaccelerationen är alltså omega i kvadrat gånger r." Gäller
    varje resultat som förs upp till en sammanfattande ruta, även F_C med
    periodtid. Regel 45 i `rostmanus`.
15. **Ett föremål som följer en bana roteras med banan, och snöret fästs i
    en synlig punkt** (användarkrav 2026-11-15). Vikten i lodräta cirkeln
    gick runt utan att vridas, så snörets fästpunkt såg ut att vandra runt
    kvadraten. Rita föremålet i ett eget koordinatsystem (`translate` +
    `rotate`) med en ögla mot medelpunkten, och låt snöret sluta i öglan.
    Samma sak för vagnar på en bana, ett hjul som rullar, en pendelkula
    med krok: fundera på hur föremålet sitter fast och rör sig i
    verkligheten, och rita det så.
16. **Ankra bilden i repliken, inte i segmentets början.** Rösten börjar
    0,35 s in i segmentet, och andra meningen efter en `[pause]` kommer
    först när första meningen är slut. Mät tystnaderna i varje mp3
    (`ffmpeg -af silencedetect=n=-38dB:d=0.25`) och ankra med
    `V(id, s)` = röstens start + s sekunder (infört i Kraftmoment,
    `fy2-1.1`). Då tänds det som nämns när det sägs, i stället för på
    gissade tider.
17. **En markering som bygger på ett villkor tonas bort när villkoret
    upphör.** I Kraftmoment låg måttlinjen för hävarmen (hela skaftet,
    vinkelrät kraft) kvar i tio sekunder efter att kraften vridits snett,
    och visade då en felaktig hävarm. Fråga vid varje markering: gäller
    den fortfarande i varje bildruta tills den tonas bort?
18. **Personer på något som lutar.** På gungbrädan låg pappans lår under
    brädan när den lutade. Låret och handtaget följer brädans riktning,
    bålen står upprätt och foten stannar på marken. Kraftpilar som skulle
    gå igenom marken medan brädan lutar tonas bort under rörelsen och
    tillbaka när den står still.
19. **Skriv aldrig KaTeX-källa med en bash-heredoc.** I Mer kraftmoment
    (`fy2-1.2`) blev `$\Mmot = \Mmed$` i en bildtext `\Mmot` efter
    heredocen, och KaTeX skrev ut "Mmot = Mmed" som bokstäver. Skriv
    filerna med Write eller Edit, och granska varje bildtext med matte i
    en stillbild.
20. **En figur som går igenom flera scener ritas en gång, inte en gång per
    scen.** Brädan på bockarna står kvar genom fem scener. Ritas den av
    varje scen tonar den ut och in vid varje scenbyte och blinkar till.
    Rita den med en egen funktion (`scenBrada`) med en tonning över hela
    sträckan, och låt varje scen bara lägga till sina markeringar.
21. **Se upp med etiketter vid pilar som ligger inne i ett föremål.**
    Tyngdkraftens pil i en kloss ligger helt på trät, och etiketten vid
    spetsen hamnade på vridningspunkten. Räkna fram föremålets kant och
    lägg etiketten utanför den, i höjd med pilen.
22. **`capture.js` får en unik `userDataDir` per körning**
    (`process.pid` + tid). En stillbildskörning som hängt sig höll kvar
    katalogen, och den fullständiga renderingen dog direkt med "The
    browser is already running".
23. **Samma bokstav för två storheter: rösten säger "stora" och "lilla".**
    *L* och *l* hörs likadant i talet (påpekat 2026-11-15 efter Mer
    kraftmoment). Innehåller en ekvation eller figur två storheter med
    samma bokstav, säger rösten "stora L" och "lilla l" varje gång från
    det ögonblick den andra finns i bild, också i ett uttryck
    ("F G gånger lilla l G"). Regeln finns redan som punkt 26 i
    `.claude/agents/rostmanus.md`: gå igenom manuset mot den agentens
    regler (eller låt agenten granska det) innan `rost.py` körs.
24. **Låt `rostmanus` granska manuset innan rösten görs, varje gång.** I
    Stabilitet (`fy2-1.3`) hittade agenten tolv fel på en gång: b och h
    som ensamma bokstäver (skrivs **bé** och **hå** i `tal`), "tangens alfa
    lika med" utan "är", "nedåt" i stället för "neråt", "den breda änden"
    som kunde höras som konens breda mitt, och fysik som inte stämde ("får
    en hävarm som vrider", när det är kraftmomentet som vrider). Granskningen
    tar en minut; en omgjord röst kostar mer.
25. **En tyngdpunkt i figuren räknas fram ur figurens egen geometri.** I
    gaffelbygget sattes den gemensamma tyngdpunkten "under nålspetsen" för
    hand, men gafflarna var ritade så att deras mitt låg ovanför spetsen.
    Bilden påstod alltså något som figuren själv motsade. Räkna läget ur
    delarna (som för kranen, där `kranRita` returnerar den gemensamma
    tyngdpunkten), och kontrollera att stödet inte står i vägen när
    föremålet lutar (gafflarna gick igenom klossen de stod på).
26. **Två markeringar av samma vinkel blir en.** När klossen lutats just
    vinkeln α sammanfaller vinkeln mellan kanten och linjen till
    tyngdpunkten med lutningsvinkeln, och två bågar med var sitt α låg ovanpå
    varandra. Tona ut den ena när den andra tonar in.
27. **Zooma in på varje kontakt även i filmerna.** Lindansarens fötter
    svävade 10 px ovanför linan, och det syntes bara i ett beskuret utsnitt
    (punkt 5 under Kraftfigurer i CLAUDE.md gäller också här).
28. **Skriv engångsskript som filer, inte i en heredoc.** En python-heredoc
    med citattecken i ersättningarna bröts av bash ("unexpected EOF"). Lägg
    ersättningarna i en `.py` i filmens mapp (`ankra.py`, `ratta1.py`), som
    också blir en logg över vad som ändrats.

29. **Mät pauserna med `pauser.py` innan bilden ankras** (infört i
    Vinkelhastighet, `fy2-1.4`). Skriptet skriver `pauser.js` med varje
    replikers tystnader, räknade från röstens början. Läs av när andra
    meningen börjar och ankra med `V(id, s)`; gissa aldrig.
30. **Två lägen som avlöser varandra på samma plats får inte visa sina
    etiketter samtidigt.** Halvt och kvarts varv tonade i varandra, och
    "180°" och "90°" (och texterna under cirkeln) låg ovanpå varandra i en
    halv sekund. Låt figurerna överlappa (punkt 1), men tona ut den gamla
    etiketten innan den nya tonar in.
31. **Jämför två föremål på olika radie: lägg dem på var sin sida om
    mitten.** Två säten på samma eker gav två måttlinjer, två banor och
    två pilar ovanpå varandra. På motsatta sidor får varje radie och pil
    egen plats.

32. **Ankra i meningarna med `V2(id, n, s)`, inte med handmätta tider**
    (infört i Energi och gravitation, `fy2-1.6`). `V2` läser `pauser.js` och
    räknar bara tystnader på minst 0,7 s som inte ligger i slutet av
    repliken; kortare tystnader är kommatecken och kolon. En replik med
    flera meningar efter samma `[pause]` (arbetsgången i `o6`) ankras med
    uppmätta tider, eftersom meningarna där bara skiljs av korta tystnader.
33. **Figurer i första utkastet blir för små.** Planeterna, flickan på
    gungan och friläggningarna var alla för små på första kontaktarket, och
    ett höjdmått hamnade utanför bilden (x < 0). Rita figuren så att den
    fyller vänstra halvan (cirka 60–1040 px), och lägg en friläggning
    (krafterna på ett föremål i ett visst läge) i en egen ljus ruta bredvid
    huvudfiguren, inte fritt i bilden.
34. **En radie och en kraft längs samma linje.** Satellitens radie till
    jordens medelpunkt och gravitationskraften låg på samma linje, så att
    pilen och radien ritades ovanpå varandra. Rita radien som en måttlinje
    vid sidan av, med streckade hjälplinjer ut från ändpunkterna.
35. **Två etiketter med samma beteckning (F_G på båda himlakropparna) läggs
    på var sin sida om linjen**, vid sin egen kropp. Krymper avståndet hamnar
    de annars bredvid varandra och läses som en.
36. **`renderInline` slukar en formel som står först följd av ett komma**
    (`$m_1$, $m_2$ = …` visade `$m_1$,` som råtext). Skriv om meningen
    (`$m_1$ och $m_2$`) eller börja raden med ett ord.

37. **⛔ Bokstäver skrivs som versaler i `tal`, aldrig fonetiskt.** I
    Energi och gravitation (`fy2-1.6`) skrev manuset "eff ge", "em ett",
    "ve", "eff ce", "em jot", och rösten läste dem som ord: "ge" blev
    verbet (uttalat "je"), "em" blev "e ämm", "ve" blev "ve e", "ce" blev
    "se e", "jot" blev "jått". Filmen var nästan omöjlig att lyssna på
    (påpekat 2026-11-16). Skriv **F G, F C, F S, M ett, M J, V, G, R, E P**:
    versaler ger bokstavsnamnen med hårt G, som i Cirkulär rörelse
    (`fy2-1.5`), som fungerade. Undantag som provlyssnats: **hå** och **bé**.
    Skriv också om ord som kan höras som något annat ("banans radie" blev
    frukten: skriv "cirkelns radie"), och undvik elliptiska fraser som
    "ett fall från vila höjden h". **Ingen provlyssning längre**
    (användarbeslut 2026-12-03): rösten granskas av rostmanus-agenten, och
    filmen renderas direkt utan att användaren först godkänner rösten.
38. **"Stora" och "lilla" bara när båda bokstäverna står i SAMMA ekvation
    eller bild.** Att G och g båda förekommer i filmen räcker inte:
    gravitationslagen har bara G och lägesenergin bara g, och då säger
    rösten bara "G" (användarkrav 2026-11-16, skärper punkt 23).
39. **Ett kombinationsavsnitt räknas, det härleds inte i allmänhet.**
    Första versionen av `fy2-1.6` härledde allt med bokstäver (gungan i
    toppen, banradien r = G · m_j / v², Newtons måntest) och blev "konstig
    med så mycket generellt". Version 2: kort repetition av
    gravitationslagen och energiprincipen, sedan direkt två räkneexempel
    med siffror (gungan: farten ur energiprincipen, sedan F_C och F_S;
    rymdstationen: F_C ur gravitationslagen, sedan farten). Fråga dig före
    manuset: tillför avsnittet ett nytt samband, eller visar det hur kända
    samband används tillsammans? I det senare fallet ska exemplen bära
    filmen. Varje deluppgift får sin svarsrad, och siffrorna ska vara
    desamma som i teorins exempel när ett sådant används.
40. **Sätt in det värde som räknades fram, inte en omskrivning av det.**
    I `fy2-1.6` (version 2) räknades farten v = 4,4 m/s ut i a), men i b)
    stod `v² = 2 · g · h = 19,64` och v² sattes in i klammern. Det är
    ologiskt för eleven: v är det vi har, så klammern ska ha
    `v = 4,4317… m/s` (oavrundat) och insättningen göras i v²
    (användarkrav 2026-11-17).
41. **⛔ Ett tidigare uträknat värde som inte står i bild påminns det om.**
    När ett led använder ett värde som räknades fram tidigare och som inte
    syns i den aktuella bilden, säger rösten varifrån det kommer innan det
    används: "Sedan tidigare vet vi att farten V är fyra komma fyra tre
    ett sju meter per sekund." Annars ser eleven ett tal dyka upp ur
    ingenting (användarkrav 2026-11-17, gäller alla filmer). Gå igenom
    manuset led för led före röstgenereringen: för varje värde i en
    klammer eller insättning, står det i bild just då? Om inte, en
    påminnelsereplik.
42. **Varje insättning föregås av en klammer, och rösten presenterar
    värdena ett i taget.** Klammern skrivs rad för rad i takt med rösten
    ("G är gravitationskonstanten …", "M är rymdstationens massa …"), och
    först när alla värden står där sätts de in i formeln. Ett tidigare
    uträknat värde får en egen rad i klammern med "(från a)" efter, och
    rösten säger "Från A-uppgiften har vi …". Ett värde som räknas fram
    för insättningen (F_G = m · g = 785,6 N) räknas ut i klammern
    (användarkrav 2026-11-30, `fy2-1.6` version 3). Mekaniken: `KLAM()` i
    `delar/p1-tid.js`, en rad per version som tonar in ovanpå den förra.
43. **Inledningen säger varför.** En repetitionsfilm börjar med en replik
    om varför just de här sambanden repeteras (de används ofta i uppgifter
    om cirkulär rörelse) och vad som kommer (ett exempel efter varje
    samband), med bilder av exemplen på den tomma halvan
    (användarkrav 2026-11-30).
44. **Exemplet direkt efter sitt samband.** Två samband med var sitt
    exempel ordnas samband 1, exempel 1, samband 2, exempel 2, inte båda
    sambanden först (användarkrav 2026-11-30).
45. **Riktiga himlakroppar, aldrig påhittade kontinenter.** Jorden och
    månen ritas ur sajtens texturer (`media/solsystemet/`, Solar System
    Scope, CC BY 4.0: krediteras i YouTube-beskrivningen) med `klot()`
    i `delar/p2-scener.js`. Texturerna bäddas in som data-URI
    (`delar/b2-tex.js`), annars får canvas inte läsa pixlarna i en
    file://-sida (användarkrav 2026-11-30).
46. **Säg vilken storhet ett värde gäller.** "Farten V" räcker inte när
    farten varierar: "farten V längst ner, när föremålet har fallit höjden
    H" (användarkrav 2026-11-30).
47. **Ankra bilden till ord, inte till gissade sekunder.** `rost.py`
    hämtar ordtider från ElevenLabs (`with-timestamps`), `ord.py` skriver
    `ord.js`, och `WD(id, 'ord')` ger tiden när ordet hörs. Det ersätter
    `V(id, sekunder)` för nya repliker.
48. **⛔ Klammerns värden står i formelns ordning.** Till
    F_C = m · v²/r skrivs klammern m, v, r, och rösten presenterar dem i
    samma ordning. Till v = √(F_C · r/m) blir det F_C, r, m. Eleven ska
    kunna läsa formeln och klammern bredvid varandra (användarkrav
    2026-12-01: klammern i gungans b) hade v, m, r).
49. **En formel med index förklaras i ord direkt efteråt.** Efter
    "E P ett plus E K ett är lika med E P två plus E K två" säger rösten
    vad ettan och tvåan står för (två olika lägen) och vad likheten
    innebär ("summan av lägesenergin och rörelseenergin är densamma i alla
    lägen, om vi bortser från energiförluster"), och samma sak står i bild
    under formeln (användarkrav 2026-12-01).
50. **Konstanter med likhetstecken.** g = 9,82 m/s² i klammern, inte
    g ≈ 9,82 (användarkrav 2026-12-01).
51. **Rimliga proportioner i scenen.** Gungsitsen hängde cirka en meter
    över marken i det lägsta läget och såg konstig ut. Räkna med skalan
    (här 330 px = 2,5 m) och placera föremålen som i verkligheten, så
    att en sits hänger ungefär en halv meter över marken (användarkrav
    2026-12-01).
52. **Etiketter och avläsningar läggs utanför det som rör sig.** I den
    koniska pendeln sveper snöret och vikten runt hela konen, så en
    etikett eller avläsning som står fint i en stillbild kan hamna på
    snöret en sekund senare. Lägg dem i ytor som rörelsen aldrig når
    (avläsningen nere till vänster, *h*-måttet vid scenens vänsterkant),
    och granska kontaktarken, inte enstaka stillbilder (fy2-1.7,
    2026-12-02).
53. **En rad som flyttas upp får inte möta en rad som tonar in.** När
    ekvation (1) och (2) flyttades upp för divisionen stod rubrikerna och
    påminnelserutan kvar och rutorna gick ihop. Låt allt som ligger i
    vägen tona ut när förflyttningen börjar (`b: S('d1')`), och låt en ny
    ruta tona in först när förflyttningen är klar (`fly.a + 1`).
54. **Förkortningsrader med ettor behöver extra luft.** Ettorna ovanför
    och under de överstrukna faktorerna sticker ut utanför radens mätta
    höjd, eftersom `over`-versionen ligger absolut ovanpå. Räkna med cirka
    30 px extra ovanför och 70 px under en sådan rad, och granska den i
    stillbild.
55. **Ett led som förkortas står kvar på samma nivå.** Versionen med
    ettor (`over`) lades med sin överkant i originalets överkant, och
    eftersom ettan ovanför gör den högre hoppade hela vänsterledet nedåt
    i förhållande till likhetstecknet (fy2-1.7, användarkrav
    2026-12-03). `e-slut.js` i fy2-1.7 linjerar nu `over`-delen på
    bråkstrecket (`.frac-line`, annars baslinjen). Kopiera den koden till
    nästa film, och jämför en stillbild strax före och strax efter
    förkortningen.
56. **Sammansättningar som rösten betonar fel skrivs med bindestreck:**
    `pendel-längden`, se regel 37d i rostmanus-agenten.
57. **Pilar på ett föremål som landar tonas ut innan de når marken.** En
    nedåtriktad hastighetspil är som längst i landningsögonblicket och
    stack ned genom golvet, både på y-axelns projektion och på kulan från
    bordet (fy2-1.8). Tona pilen efter avståndet mellan pilspetsen och
    marken, så att den är borta innan den når golvet.
58. **Figuren får aldrig stå tom medan rösten talar.** Huvudkastet tonades
    ut i början av ett segment, men nästa figur kom först vid ett ord
    längre in, och i flera sekunder syntes bara marken (fy2-1.8). Låt den
    gamla figuren stå kvar tills den nya tonar in, och leta efter tomma
    rutor i kontaktarket.
59. **Komposanterna ritas i samma angreppspunkt.** Båda komposanterna
    utgår från föremålet, som vektorn de kommer ifrån. Behövs en
    rätvinklig triangel (för cos och sin) parallellförflyttas den ena som
    en streckad kopia till den andras spets, med en kort animation och ett
    tunt streckat spår, och rät vinkel markeras på båda ställena
    (användarkrav 2026-12-03, fy2-1.8, `scenKast` i `p2-scener.js`). Rita
    aldrig den lodräta komposanten direkt i spetsen av den vågräta.
60. **Ett sammanfattningskort med många formler får små underrubriker.**
    Gruppera efter storhet: LÄGE (x och y bredvid varandra), HASTIGHET
    (vₓ och v_y bredvid varandra), FART. Underrubriken är en liten grå
    rubrik i versaler (`KH()` i `p2-scener.js`, fy2-1.8). Blanda aldrig
    läge och hastighet på samma rad (användarkrav 2026-12-03).
61. **"Banans" uttalas som frukten**, och "banan" först i en sats ("Hur
    banan ser ut") också. Bara "banan" efter en preposition ("på banan",
    "i banan") lät rätt i fy2-1.8. Se regel 51 i rostmanus-agenten:
    skriv om utan ordet när det går ("hur bollen rör sig"). sin² α läses
    "sinus kvadrat alfa".
62. **Pilar och etiketter får inte gå ned i marken.** Ett kast från
    marken har accelerationspilar som i början pekar ned genom marken, och
    en etikett vid pilspetsen hamnar under marklinjen. Låt kastet starta
    från en höjd (en mur, `mur()` i fy2-1.9) och zooma in på de första
    stegen, så att pilarna ryms (fy2-1.9, `scenSim`).
63. **En beteckning som följer en rörlig pil ritas på duken.** DOM-etiketter
    räknas ut en gång och står still, så när bollen tar nästa steg står
    "a" kvar vid det gamla läget. Rita den med `g.fillText` i scenen,
    räknad ur pilens spets i varje bildruta (fy2-1.9, `scenSim`).
64. **En kraft längs banans riktning gömmer en streckad bana bakom sig.**
    Luftmotståndet ligger längs hastigheten och därmed längs banan; en
    streckad bana bakom bollen blir då en skugga till pilen. Rita ingen
    bana bakom friläggningen (fy2-1.9, `scenLuft`).
65. **Två etiketter till samma objekt krockar lätt när den ena tillkommer
    senare.** "v" och "vₙ" vid samma pil, "(xₙ, yₙ)" och "aₙ" vid samma
    punkt, "För högt" och "Δt = 0,2 s" vid kedjans topp. Låt den första
    tona ut när den nya kommer, och lägg etiketter som säger samma sak på
    samma plats; granska varje bildruta där en etikett tillkommer.
66. **Slå upp vilken replik en tidpunkt gäller i `tider.js`, gissa aldrig.**
    Användaren angav "7:30" för ett fel uttal, och jag rättade repliken
    som började närmast (z4, 7:35) i stället för den som pågick (z3,
    startade 7:20). En hel rendering gick förlorad (fy2-1.7, 2026-12-03).
    Leta upp repliken vars intervall `[start, start + längd]` innehåller
    tidpunkten, och kontrollera att det påtalade ordet finns i dess text.
67. **Personnamn skrivs som de uttalas i `tal`**: Hookes lag skrivs
    **Hooks lag** (som engelskans hook), medan bilden behåller stavningen.
    Rostmanus-agentens första förslag, `Huks lag`, uttalades fel och
    filmen fick göras om (fy2-2.1, användarkrav 2026-12-04; regeln står
    nu i agentens punkt 36). Ankra bilden med `WD(id, 'Hooks lag')`,
    inte med stavningen i bild.
    Samma sak med agentens bindestreck (`fjäder-kraften`): kontrollera
    ankarorden mot det granskade manuset innan `video.html` byggs.
68. **Fem sammanfattningskort läggs 3 + 2**, med korten 560 px breda,
    440 px höga och texten 34 px. Konsolen skriver "kort spiller" när en
    text inte ryms; åtgärda det innan renderingen (fy2-2.1).
69. **Stativ och föremål som når högt krockar med rubriken.** Rubriken
    går ned till cirka 130 px; låt stativets arm ligga på y = 200 eller
    lägre (fy2-2.1).
70. **Delfilerna delar ett enda globalt namnrum.** `p1-tid.js` har
    tabellhjälparen `TD`, så en konstant `TD` (periodtiden) i
    scenfilen gav "Identifier 'TD' has already been declared" och en
    svart film. Ge scenernas konstanter beskrivande namn (`TDP`) och
    kör `node konsol.js` efter varje bygge: den visar sådana fel direkt.
71. **KaTeX i Python- eller bash-heredoc tappar varannan backslash**
    (`\\dfrac` blev `\dfrac` i JS-källan, och raden renderades fel).
    Skriv rättelseskript med Write, och matcha i dem på delsträngar utan
    backslash. Kontrollera efteråt med grep att inga enkla `\dfrac`,
    `\cdot` eller `\text` finns kvar i `delar/*.js` (fy2-2.2).
72. **Långa härledningskedjor bryts i två rader eller skalas**, och en
    rad som tonas ut får lämna plats åt nästa stapel (`stapla()` per
    scendel). Konsolens radlista ska visa att ingen rad är bredare än
    1880 px och att alla nederkanter ligger högst cirka 1000 px (fy2-2.2).
73. **"Fjäderkraften är störst i vändlägena" är fel för en lodrät fjäder.**
    I det övre vändläget är fjäderkraften som minst; det är den
    *resulterande* kraften som är störst i båda vändlägena. Felet stod i
    första manuset till Harmonisk svängning (fy2-2.3) och hittades av
    rostmanus-agenten. Be agenten granska fysiken också, inte bara uttalet.
74. **Sammanfattningens första kort tänds vid "Vi sammanfattar".** Ankrades
    det på ett ord efter `[pause]` stod duken tom i fem sekunder efter att
    förra scenen tonat ut (fy2-2.3). Ankra första kortet med `V('z1', 0.3)`.
75. **Lärdom 71 gäller även rättelser i en python-heredoc i bash**: `\\omega`
    blev `\omega` i JS-källan och ersättningar med bakstreck matchade inte
    (fy2-2.3). Skriv alltid rättelseskriptet med Write (`ratta1.py`) från
    början, och låt skriptet avbryta när en sträng inte hittas.
76. **Sinus utan "av"** (användarkrav 2026-12-04): "A gånger sinus omega
    T", "cosinus omega T", aldrig "sinus av omega gånger T". Står också i
    rostmanus-agentens uttalstabell.
77. **Svängningens a och A sägs utan "lilla" och "stora"** (användarkrav
    2026-12-04): "A max är lika med omega i kvadrat gånger A". Regel 26 i
    rostmanus.md gäller annars, men inte här.
78. **Frys rörelsen när rösten beskriver ett ögonblick** (användarkrav
    2026-12-04): när rösten säger hur hastighet och acceleration är i
    vändläget eller jämviktsläget stannar animationen (och graferna) i just
    det läget en stund, så att tittaren hinner se pilarna och graferna.
    Markera också jämviktsläget med en streckad linje så att det syns när
    vikten är över eller under det.
79. **Ett formelkort med formel + maxvärde: maxvärdena i en gemensam
    vänsterställd kolumn** (användarkrav 2026-12-04), inte högerställda
    var för sig. Använd ett rutnät med två kolumner.
80. **Den nya scenens första föremål tonar in vid scenbytet `MID('xN')`,
    inte vid ett ord i nästa replik.** I Svängningstid i fjäder (fy2-2.4)
    ankrades första fjädern i tre-fjädrarsscenen vid "Här hänger", sex
    sekunder in i repliken, och duken stod tom däremellan (samma fel som
    1 och 58). Föremål som rösten pekar ut ("den andra", "den tredje") får
    däremot ankras vid ordet.
81. **Lärdom 75 gäller ALLA filer med bakstreck, även miniatyren och
    engångsrättelser i en enda rad** (fy2-2.4: två heredocs till tappade
    bakstreck). Använd aldrig heredoc när ersättningen innehåller `\`;
    skriv skriptet med Write eller ändra med Edit.
82. **Krafternas roll ska stämma i det läge som visas.** Första manuset
    till Plan matematisk pendel (fy2-2.5) sa att spännkraften och F₂ "ändrar
    riktningen" medan figuren visade vändläget, där farten är noll och de
    två krafterna tar ut varandra. Rostmanus-agenten hittade felet, liksom
    att det är den resulterande kraften, inte fjäderkraften, som är −k · y i
    en lodrät fjäder. Läs varje påstående om en kraft mot den bildruta det
    sägs i.
83. **Det som ska visas vid små vinklar syns inte i full skala.** Vid 10°
    ligger sträckan d och bågen y ovanpå varandra under kulan. Visa
    jämförelsen i en förstoringsruta bredvid figuren (`lupp()` i fy2-2.5).
84. **En friläggning i en pendel kräver en kort pendel och stora krafter**
    (lärdom 33 igen). Med 560 px snöre och 190 px krafter blev pilarna en
    klump kring kulan. Med 470 px snöre, kulradie 32 och krafter på 250 px
    gick det att läsa vinkeln α mellan F_G och F₂.
85. **En etikett bredvid en svängande pendel läggs utanför hela svepet.**
    "snöret: försumbar massa" stod där snöret var i stillbilden, men
    pendeln svepte över den (lärdom 52).
86. **En graf som ska stå kvar medan rösten talar länge ska rulla.** Den
    fria svängningens y–t-graf fylldes på 5 s och stod sedan still i 40 s
    (lärdom 11). En rullande graf (4 s fönster) med en ny T-klammer mellan
    varje par av dalar, som tonar ut i kanterna, lever hela scenen (fy2-2.6).
87. **Ett föremål som kommer in sent prövas mot textspalten och mot det som
    redan står där.** Vinglaset och skeden lades ovanpå grafen och nådde
    in i textspalten (x ≥ 1100). Lösningen var att tona bort grafen när
    glaset kommer och låta glaset ta grafens plats, större.
88. **En kon i genomskärning behöver en fyllning.** Högtalarens membran
    ritat som två snittkanter lästes som två streck. Konens insida med en
    svag gradient och några bågar gör den till en kon. Gör högtalaren
    stor (1,25 gånger), annars syns inte spolen i gapet.
89. **Punkter på en kurva som ritas fram dyker upp när kurvan når dem**,
    inte på egna tider: `clamp((2·u − f)/0.08)` där u är ritandelen och f
    punktens läge. Annars står punkterna i luften före kurvan.
90. **En SVG i ett flexkort krymper.** Resonanskurvan i sammanfattnings-
    kortet blev smal tills den fick `flex: 0 0 300px`.
91. **Fritt filmmaterial visas som utdragna bildrutor.** Tacoma-filmen
    (public domain) drogs ut med ffmpeg till jpg i 640×480 och ritades
    bildruta för bildruta i 29,97 fps, med källan på en rad under. ffmpeg
    `drawtext` kraschar på den här datorn (Fontconfig), så översiktsbilder
    görs utan text.
92. **Ett föremål som tonar ut mot kanten maskas, det målas inte över.**
    Repet i Pulser och vågor (fy2-2.7) tonade först ut genom att en
    pappersfärgad gradient målades över änden, men den täckte också
    rutnätet och allt annat i remsan. `rep()` ritar nu på en egen yta och
    tar bort änden med `destination-out`.
93. **`plbl()`/`textlbl()` skapar ett DOM-element: anropa dem en gång vid
    laddningen, aldrig inne i en scenfunktion som körs varje bildruta.**
    Etiketten "membran" skapades om i varje bildruta, placerades aldrig av
    `placePL()` och hamnade i bildens övre vänstra hörn (fy2-2.7).
94. **En replik om en enstaka händelse får händelsen upprepad.** En puls
    som redan passerat medan rösten fortfarande förklarar vad en puls är
    lämnar repet stilla i flera sekunder (lärdom 11). Skicka en ny puls
    när ordet nämns igen.
95. **Delarna i en superposition visas i egna små grafer, inte streckade i
    samma figur.** Med pulserna *y*₁ och *y*₂ streckade på repet hamnade
    etiketterna och pilarna ovanpå de streckade kurvorna hur pulserna än
    breddades (fy2-2.8). Lägg i stället en liten graf per puls ("puls 1
    ensam", "puls 2 ensam") under repet, med en lodrät streckad linje genom
    den markerade punkten i alla tre. Pilen för varje elongation står då i
    sin egen graf.
96. **Låt rostmanus-agenten pröva påståenden som kommer från teorins
    kuriosarutor.** "Aktiv brusreducering tar bort alla frekvenser" stod i
    `fy2-2.8.md` och följde med in i manuset, men det är fel: tekniken
    fungerar bäst på jämna, låga ljud. Faktafel i teorin blir faktafel i
    filmen om ingen kontrollerar dem.
97. **Repet ska röra sig medan rösten beskriver uppställningen.** När
    rösten presenterar två rep eller en ny ände i tio sekunder innan pulsen
    skickas står bilden still (lärdom 11). Skicka en första puls redan när
    uppställningen nämns ("Där dom möts byter vågen medium"), och en andra
    när förloppet förklaras.

98. **⛔ Lärdom 75 och 81 bröts igen** (fy2-2.9): ett python-rättelseskript i
    en bash-heredoc, med `'\\\\dfrac'` i ersättningen, skrev `\dfrac` i
    JS-källan, och tre formler i längdscenen renderades fel. Varje skript
    som skriver bakstreck skrivs med Write, utan undantag, och efter varje
    rättelse körs `grep -nE "[^\\]\\(dfrac|cdot|lambda)" delar/*.js`.
99. **En driven sträng ritas ur den dämpade lösningen, inte genom att
    växla mellan färdiga moder.** `driven(u, kl, φ)` i fy2-2.9 räknar
    y = a · Re[sin(K(1 − u))/sin(K) · e^{iφ}] med K = kl − iδ. Då darrar
    snöret lite mellan resonanserna, växer mjukt när frekvensen närmar sig
    28, 56 och 84 Hz och byter fas utan hopp. Frekvensen styrs med
    nyckeltider som landar exakt på resonanserna (`fFors`).
100. **Mått under en figur behöver fri yta hela vägen ned.** λ/2-måtten
    under snöret hamnade på vibratorlådan; bordet fick sänkas 80 px. Räkna
    ut var måtten ska stå innan apparaten placeras.
101. **En hand som griper ovanifrån behöver ärm, handrygg, knogar och de
    andra fingrarna**, annars läses den som en svamp. Se `finger()` i
    fy2-2.9: ärm snett uppifrån, handrygg, tre böjda fingrar som vilar
    ovanför halsen och pekfingret som trycker ned strängen.
102. **Ett schema intill ett riktigt föremål ritas utan det som strängen
    skulle gå igenom.** Greppbrädan under den schematiska strängen låg i
    vägen för svängningen; schemat visar bara strängen och dess fästen.
103. **En avståndsskala mäts från händelsen, inte från betraktaren.**
    I blixtscenen i fy2-2.10 räknades kilometerskalan från flickan, så att
    "3 km" stod närmast henne och skalan läste baklänges. Nollan ska stå
    där blixten slår ned (`x = BX − k · KMS`).
104. **Korta blixtar och pulser syns inte på kontaktarket.** Ett ark med en
    ruta var tredje sekund missar en blixt på 0,3 s helt, och då ser det ut
    som om den saknas. Låt ljusfenomen ligga kvar minst 1,5 s med svag
    avklingning, och ta stillbilder vid ankartiden i stället för att lita
    på arket.
105. **Förtätningar i en luftpelare måste överdrivas kraftigt.** Med en
    partikelamplitud på 15 px syntes inga förtätningar i pipan; 50 px
    behövdes. Samma sak med en ljudpuls i en räls: ge pulsen en egen
    mörk kärna, inte bara en ljus gradient.
106. **En flaska är ingen halvöppen pipa.** Den svänger som en
    Helmholtzresonator (halsen + volymen), och frekvensen följer inte
    l = λ/4. Teorins exempel med att blåsa över en flaska byttes mot ett
    provrör i manuset, efter rostmanusagentens granskning. Kontrollera
    vardagsexemplen i teorin mot fysiken innan de blir bilder.
107. **Två objekt som byter plats får inte vara synliga samtidigt.**
    Provröret låg kvar när de tre piporna tonade in. Låt det första tona
    ut helt (ankartid + 0,2 s) innan det andra börjar (ankartid + 0,4 s).

108. **`mix_rost.py` har filmens filnamn hårdkodat** (rad 45–46). Kopieras
    skripten från förra filmen får den nya filmen förra filmens namn. Byt
    namnet direkt när mappen sätts upp (fy2-2.11).
109. **Lärdom 80 bröts igen** (fy2-2.11): intensitetsskalan i gränsscenen
    tonade in vid "Det svagaste", fyra sekunder in i repliken, så att
    duken stod tom efter scenbytet. Axlar och andra stommar tonar in vid
    `MID('xN')`; bara markeringarna ankras vid orden.
110. **En förkortningsrad med `\cancel` och ettor får eget glapp under sig.**
    Ettan under den överstrukna nämnaren gick in i raden nedanför (lärdom
    54). Dela då `STAPLA` i grupper som börjar på föregående grupps sista
    rad, `[['U1', 'U2'], 34], [['U2', 'U3'], 46], [['U3', …], 12]`, så att
    bara just det glappet blir större.

111. **⛔ "LG tio", aldrig "LG av tio"** (användarkrav 2026-12-05). Första
    versionen av fy2-2.11 sa "LG av kvoten", "LG av ett" och "LG av den"
    på sex ställen, och filmen fick göras om. lg(I/I₀) läses "LG
    parentesen I delat med I noll". Regeln står i rostmanus-agentens punkt
    19; sök efter "LG av" och "LN av" i manuset innan rösten görs.

112. **En ljudkälla som ska passera lyssnaren måste faktiskt göra det**
    (fy2-2.12). Inledningens ambulans loopade så kort att den vände innan
    den nådde pojken, och tonbytet som repliken beskrev syntes aldrig.
    Räkna ut farten ur passagetiden (vD så att x(AN.forbi) = pojkens x) i
    stället för att välja den på ögonmått.

113. **Vågfronter klipps under rubriken** (fy2-2.12). Fulla cirklar från
    en källa i scenen ritades upp genom rubrikraden. Klipp ritytan till
    y ≥ 130 och x < 1075 (textspalten), i varje funktion som ritar
    utbredande fronter.

114. **Fas en överljudspassage efter repliken** (fy2-2.12). Planets varv
    och Mach-konen räknades först från en godtycklig start, så bangen
    kom under fel replik och planet var ute ur bild halva tiden. Räkna
    baklänges: tiden då konen når varje person är tp + (px + D − XS)/v,
    och välj startfasen så att bangarna faller i "När konen sveper
    förbi …".

115. **Begränsa bågvinkeln på pulser** (fy2-2.12). Fladdermusens
    ultraljudsbågar ritades med fast vinkel och blev jättelika när
    radien växte. Låt vinkeln krympa med radien, w = min(0,42; 70/r),
    så att bågen behåller sin längd och ekot syns.

116. **Två texter som tonar över i varandra får aldrig synas samtidigt**
    (fy2-2.12). "låg frekvens …" och "hög frekvens …" på samma plats
    tonades med u och 1 − u och låg ovanpå varandra mitt i svepet. Ge
    dem var sitt fönster med en tom glipa emellan.

117. **Granska den färdiga filmen, inte bara stillbilderna** (fy2-2.12).
    En etikett som följer ett rörligt föremål (Mach-konen) låg på linjen
    och gick in i textspalten i lägen som stillbilderna inte fångade.
    Lägg etiketten utanför linjen och begränsa x så att den aldrig når
    textspalten (x ≤ 850 för en etikett på ~200 px).

118. **Cirkulära vågor sprids ut från källan när den börjar**, de står inte
    färdiga över hela tanken (fy2-2.13). Rita bara fronter med radie
    R ≤ c · (t − tStart).
119. **Strålar i en böjd bana klipps mot ritytan.** Strålarna vid stranden
    startade mitt i havet och böjdes ut i textspalten. Låt dem starta vid
    ritytans vänsterkant och sluta före högerkanten (fy2-2.13).
120. **Vinkeletiketter på en vågbild får en ljus bricka**, en fylld cirkel
    i papperston bakom bokstaven, eftersom fronterna korsar dem. Det är
    ingen kontur och bryter inte mot no-white-outline-regeln (fy2-2.13).
121. **En funktion som ritar och räknar ut parametrar returnerar dem även
    när den inte ritar** (a ≤ 0). `brytFalt` returnerade undefined vid
    a = 0, och kontaktarket kraschade mitt i filmen (fy2-2.13).
122. **Ett förlopp som rösten beskriver till slutet ska hinna klart inom
    repliken.** Tsunamin nådde land först efter att repliken slutat; tiden
    skalas nu så att vågen når land 2–3 s före repliken slutar (fy2-2.13).
123. **Periodiska rörelser ser stillastående ut på kontaktarket** när
    periodtiden går jämnt upp i 3 s (1,5 s gav identiska rutor). Ta en
    stillbild en halv period senare innan du letar fel.
124. **`sed` med `&` i ersättningen** klistrar in det matchade: `&shy;` i
    miniatyrens rubrik blev hela den gamla titeln. Ändra HTML med Edit.
125. **En slinga över vågfronter räknar från källans avstånd, inte från ett
    fast intervall** (fy2-2.14). `for (m = -40; m < 40; m++)` gav radier
    som alla låg utanför bilden, så toppcirklarna syntes aldrig fast
    förklaringsrutan visades. Börja på `m0 = -floor(r0 / λ) - 1`.
126. **En rubrik i högerspalten tänds med sin första textrad** (fy2-2.14).
    Rubriker på `V(id, 0.1)` stod ensamma 6–8 s medan rösten pratade om
    annat ("Varför?" under hela inledningsfrågan). Sätt rubrikens `a` till
    första radens ankare minus 0,3 s. Undantag: en rubrik som rösten
    säger ("Ska vi bestämma …, gör vi så här" → "Så löser du").
127. **Det rösten räknar upp steg för steg ska synas medan det sägs**
    (fy2-2.14). Under "På mittlinjen … noll … maximilinje ett … en
    våglängd" stod bara rubriken, eftersom sammanfattningsraden ("ett helt
    antal våglängder") kom först i slutet. Lägg korta mellanrader som
    tonar ut när den sammanfattande raden kommer.
128. **Ett bråk ritat på canvas skrivs med vågrätt streck**, aldrig `λ/2`
    (fy2-2.14): täljare och nämnare centrerade över en `fillRect`.
129. **Etiketter ritas efter linjerna i samma scen.** Nod- och
    maximilinjerna gick över brickan "tongenerator" eftersom etiketterna
    ritades först (fy2-2.14).
130. **Sammanfattningskortet "Så löser du" ska ha lika många steg som
    rösten räknar upp.** Rostmanus-granskningen lade till steget "avgör
    nodlinje eller maximilinje och n"; kortet fick det först vid
    kontaktarket (fy2-2.14). Jämför kortet med z-repliken innan stills.
131. **Magnetiska fältlinjer räknas i en 2D-modell och följs utanför
    bild** (fy2-3.1). Med 3D-fältet (1/r²) från punktpoler sluter sig
    linjerna långt utanför bild, och spårningen stannade vid ritytans kant,
    så linjer från nordändan kom aldrig tillbaka till sydändan. Rätt:
    linjeladdningsmodell (B ∝ r/r², sju laddningar per ändyta), följ
    linjen i en ruta som är 1400 px större än ritytan och klipp ritningen
    vid ritytan. Pilen läggs på den synliga delen.
132. **Fältlinjer genom en nollpunkt får en knyck och tas bort**
    (fy2-3.1, två magneter). Mät största riktningsändringen över ±6
    punkter, men hoppa över punkter närmare än 40 px från en magnet:
    linjerna böjer skarpt vid polerna, och utan undantaget försvann
    nästan alla linjer.
133. **Etiketter som måste stå bland fältlinjer får en ruta**
    (`rutText`, papperston med tunn ram i etikettens färg), aldrig en
    halo. "tätt: starkt fält" och "glest: svagt fält" kan inte flyttas
    till fri yta, eftersom de pekar på ett område med linjer (fy2-3.1).
134. **Samma etikett under flera föremål skrivs en gång** med en klammer
    under föremålen. Tre "påverkas inte" bredvid varandra flöt ihop till
    en rad (fy2-3.1).
135. **När rösten räknar upp ämnen eller platser utan att något händer i
    försöket, låt något nytt dyka upp på ordet**: grundämnesrutor Fe, Ni,
    Co ovanför bordet på "järn, nickel och kobolt", en jordglob med
    nordpolen och sydpolen när rösten sparar orden till jordens poler
    (fy2-3.1). Annars står försöksbilden still i en halv minut.
136. **Bilden uppifrån och bilden från sidan räknar fasen från samma
    origo** (fy2-2.13, påpekat av användaren). De plana fronterna räknades
    från listen (x0 + 30) och profilen från tankens kant, så vågtopparna och
    fronterna låg 30 px isär. Rita en front där profilen har en topp: samma
    x0 i båda formlerna, och klipp bort fronterna vänster om källan.
137. **En vågkälla doppas i takt med vågen den skapar, och doppet ska
    synas** (fy2-2.13, användarkrav). Listen och spetsen är längst ned
    (bredast, skuggan närmast, en vit rand av undanträngt vatten) i samma
    ögonblick som en vågtopp lämnar dem: `s = 0,5 + 0,5 cos(ω t − k (x − x0))`.
    En pulsering på sex procent syntes inte alls.
138. **Kolla bokstäver i rösten med faster-whisper**, inte med ElevenLabs
    tal-till-text (nyckeln saknar den behörigheten). "Sinus I" lästes som
    "sinus ett" i z4 men rätt i l1 och l4 (fy2-2.13). Small-modellen räcker:
    `WhisperModel('small', device='cpu', compute_type='int8')`, språk sv.
    Skriv om repliken och generera bara den igen.
139. **En förklaring som eleven ska se får en bild som visar den**
    (fy2-2.13, användarkrav). "Rörelsen når ända ner till botten" fick
    vattenpartiklar: cirklar som dör ut nedåt på djupt vatten och
    tillplattade ellipser som når botten på grunt. Ytpartikeln läggs på
    den ritade ytan vid sin egen x, annars ser den ut att sväva.
140. **Högerhandsregelns hand ritas plant och tydligt, som i en lärobok**
    (fy2-3.2, användarkrav 2026-12-07, `hogerHand` i `p2a-gemensamt.js`).
    Den första versionen, med toningar, handrygg och knogar, gick inte att
    tolka: man såg inte vad som var fingrarnas in- och utsida. Rätt stil:
    platt hudfärg med mörk kontur, handflatan och handleden vid sidan av
    ledaren, tummen rakt längs ledaren och fyra fingrar som rundade kapslar
    lindade framför ledaren med naglarna mot handflatan. Rita handen stor
    (skala 1,2). När handen vrids ett halvt varv pekar armen uppåt: kontrollera
    att den går fri från rubriken och att tummen inte når skivan, och flytta
    fingrarnas böjda pil och strömpilen dit där de inte krockar med handen.
    **Ett väderstreckskors har pilspets åt alla fyra håll**, inte bara norr
    (användarkrav samma dag).
143. **Rösten lägger betoningen fel på lånord**: "magnetarer" uttalades
    "magnEEtarer". Lång vokal räckte inte ("magnetaarer" lät likadant).
    Det som fungerade var bindestreck runt den betonade stavelsen i
    versaler: "magne-TAAR-er" (fy2-3.2, valt bland sex varianter).
    Gör så här: generera korta provljud med 4–6 stavningar i samma mening
    (`uttal.py` i fy2-3.2), låt användaren välja, och generera sedan bara
    den repliken igen innan filmen renderas.
141. **Ett klipp (`g.clip()`) får inte skära av en fältcirkel**: kontrollera
    att `cx ± R` ryms i klipprutan för varje cirkel, och flytta ledaren
    hellre än att låta cirkeln få ett hack (fy2-3.2, både formelscenen och
    flera ledare). Etiketter som rör sig över ett rutnät av symboler (⊗)
    får en platta i bakgrundens ton bakom sig.
142. **Rubriken för ett nytt delmoment får aldrig stå ensam i textspalten
    i flera sekunder.** Låt de gamla raderna ligga kvar tills rubriken
    tänds, för in bilden (handen) redan på rubrikordet, och lägg en rad
    som säger vad rösten frågar ("Hur starkt är fältet …?") medan bilden
    väntar på formeln (fy2-3.2).
144. **Fältlinjer inuti en spole ritas en gång till ovanpå de främre
    varven.** Ritade bara mellan bakre och främre varven skyms de nästan
    helt av lindningen. Rita den inre delen igen efter `spoleRita(…,
    'fram')` med något lägre opacitet (fy2-3.3). Samma fel med klippta
    fältcirklar som i 141 kom tillbaka i slingans sidovy: räkna `cx ± R`
    för den YTTERSTA cirkeln innan scenen byggs.
145. **`lab()` tar ingen opacitet.** En etikett ritad med `lab()` utanför
    `alfa(…)` står kvar med full styrka när scenen tonar ut, och ett
    lösryckt *I* syntes i nästa scen (fy2-3.3). Lägg alltid `lab()` i
    `alfa(a, () => lab(…))`.
146. **Lärdom 142 gäller varje ny rubrik i textspalten, även en
    underrubrik mitt i en scen.** "Bytta roller" stod ensam i sex sekunder
    medan rösten sade just det, och filmen fick renderas om (fy2-3.3). När
    en rubrik byts: lägg en rad på samma ord som rubriken tänds.

118. **Ett eko ritas oberoende av den utgående pulsen** (fy2-2.12).
    Ekot låg i samma slinga som pulsen och hoppades över så snart pulsen
    nått fram, så det syntes aldrig. Användaren saknade ekot som kommer
    tillbaka till fladdermusen.

119. **Ljudeffekter läses ur filmens egen modell** (fy2-2.12, undantag från
    regeln om bara röst, användarens önskemål 2026-12-06). `window.LJUD(t)`
    i scenfilen ger sirenens frekvenskvot och styrka för den lyssnare som
    rösten talar om, `ljud.js` samplar den och `effekter.py` syntetiserar
    effekter.wav, som `mix_rost.py` lägger under rösten. Scenens överdrivna
    kvot pressas ihop (kvot^0,28) så att sirenen låter rimlig.

120. **Miniatyr och beskrivning laddas upp ur filmens EGEN mapp, och
    kontrolleras efteråt** (upptäckt 2026-12-11). fy2-3.2 hade fått
    miniatyren till "Vattenvågor och brytningslagen" och fy2-2.9 både
    miniatyren och beskrivningen från fy2-2.10. Filmen var rätt, så
    ingenting såg trasigt ut. Titta på förhandsvisningen i YouTube Studio
    innan du sparar, och kör `python .claude/verify-yt-miniatyr.py <id>`
    innan filmen bäddas in (jämför YouTube-miniatyren med
    `<id>/yt/miniatyr.jpg`, titelns nummer och beskrivningens länk).

121. **Kryss och prickar viker undan för pilar och etiketter** (fy2-3.4).
    Fältrutnätet låg rakt under kraftpilar, strömpilar och etiketter som
    *F* och *I*, och etiketterna "B in i papperet" stod på översta raden
    kryss. `mjukFri()` i scenfilen tonar bort kryss nära sträckor, punkter
    och rutor (mjukt, så att inget blinkar när partikeln rör sig), och
    etiketterna ovanför fältet står ovanför rutnätets första rad.

122. **En ny textgrupp får inte tändas innan den gamla har tonat ut**
    (fy2-3.4). Komposantlistan släcktes vid ett ankare som låg EFTER
    ankaret där rutan med *F* = *q* · *v* · *B* · sin *α* tändes, så
    rutan låg ovanpå den gamla texten i flera sekunder. Konsolen fångar
    inte överlapp mellan grupper i olika STAPLA-grupper: sätt den gamla
    gruppens slut ur den nya gruppens start (`AN.fsin - 0.6`).

123. **En komposants etikett tonas bort när komposanten sammanfaller med
    vektorn** (fy2-3.4). Vid *α* = 90° hamnade *v* och *v*⊥ ovanpå
    varandra. Samma sak gäller allt annat som kan glida ihop när en vinkel
    animeras.

124. **Text som ritas på canvas kursiverar variablerna** (fy2-3.4).
    "sin α = 0,72" och "F in i papperet" ritades i Poppins rakt igenom.
    Rita variabeln för sig i `italic KaTeX_Math` och resten i Poppins, och
    låt aldrig en rutText bära en formel (stryk den hellre, formeln står
    ändå i textkolumnen).

125. **Sammanfattningskorten ska fyllas** (fy2-3.4). Fem kort i 3 + 2 på
    560 px bredd med 34 px text lämnade en tredjedel tom i varje kort.
    39 px text och formlerna i 1,15 em fyllde dem utan att något spillde.
126b. **Laddningar i en metallisk ledare är elektroner** (fy2-3.4, påpekat
    av användaren). Ørsteds försök visade positiva laddningar som rörde sig
    uppåt i ledaren. Rita elektroner (−) som rör sig MOTSATT strömriktningen
    I, med etiketten "elektroner". Låt `fysikgranskare` granska manus och
    en stillbild ur varje scen innan renderingen; fysikfel i bilden syns
    inte i manuset.
127. **"Parallellt med fältlinjerna", inte "längs fältlinjerna"** (fy2-3.4,
    användarens ordval). Gäller tal, textspalt och etiketter; komposanten
    heter "parallell med fältet".
128. **Håll genomgången till kärnan när användaren ber om det.** Periodtiden
    och cyklotronen ströks ur fy2-3.4 och ur sammanfattningen. Ett avsnitt
    tas bort genom att segmenten stryks ur manus.json och scenens rader,
    ankare, SC-post och SB-gräns tas bort; scenfunktionen anropas inte.
129. **Beteckningslistan under en formel: inget "där", inget "och"**
    (fy2-3.4, användarkrav 2026-12-12). Varje rad börjar direkt med
    beteckningen: "$F$ = magnetisk kraft (N)", "$q$ = laddningens storlek
    (C)". Skriv aldrig "där $F$ = …" på första raden eller "och $q$ = …"
    på de följande, varken i bild eller som standard i nya filmer. Gäller
    filmernas skärmtext; rösten får säga "där" och "och" som vid tavlan.
130. **Scenrubriken ska synas tydligt** (fy2-3.4, påpekat 2026-12-12: den
    syntes knappt). `.head` ligger på `top: 58px; left: 72px`, rubriken
    `.h` i 50 px, vikt 700 och färgen #141a24. Kopiera de måtten till nya
    filmer i stället för de gamla (`top: 40px`, 40 px, vikt 600), som
    hamnade för nära överkanten och försvann under YouTubes spelarlist.
131. **Strömpilar på en ledare ska sticka ut från ledaren** (fy2-3.4,
    påpekat 2026-12-12). Pilspetsarna ska vara klart bredare än ledaren,
    annars syns de inte som pilar: `stromFlode(…, hs)` med `hs` ≈ 2,5 ·
    ledarens bredd (34 vid bredd 14).
132. **Ett villkor som alltid gäller i formeln skrivs in i beteckningen,
    inte med "här"** (fy2-3.4): "$B$ = magnetisk flödestäthet vinkelrätt
    mot rörelsen (T)", inte "…(T), här vinkelrätt mot rörelsen". "Här"
    får villkoret att låta som ett specialfall. Samma sak i rösten.
133. **Den större rubriken (punkt 130) kräver att innehållet börjar på
    y ≥ 190.** Sammanfattningskorten på y 150 krockade med rubriken; de
    ligger nu på 192 och 627 med höjden 415. Ta en stillbild av VARJE
    scen, även sammanfattningen, när rubriken eller sidhuvudet ändras.
134. **Ändras bara slutet: rendera bara svansen.** `node
    capture-parallell.js 4 30 <sekunder>` renderar från den tiden och
    fogar på början av den befintliga frames.mp4 (kodas om exakt till
    rätt bildruta). Spara en kopia av frames.mp4 först.

147. **Rita polerna igen ovanpå ett beräknat fältlinjemönster** (fy2-3.5).
    Strömlinjer som spårats numeriskt kan sticka ut förbi polkanten trots
    x-filtret, eftersom en linje kan vända. Två linjer gick in över S-polen
    och fysikgranskaren såg det i stillbilden. Rita polblocken en gång till
    efter linjerna, så slutar varje linje vid polens kant.
148. **Etiketten under en cirkel ska ha luft till den yttersta cirkeln**
    (fy2-3.5). "ledarens fält" låg på den nedersta pilspetsen. Räkna
    cirkelns underkant (cy + R) mot etikettens kapitälhöjd innan panelen
    byggs.

149. **"repulsion" skrivs `repulsjon` i `tal`** (fy2-3.5, Sam hakade upp
    sig på engelskt uttal i den olistade versionen). Valt bland fem
    provljud (`.shots/genomgang-video/uttal-repulsion/prov.py`). Samma
    arbetssätt som punkt 143: provljud först, användaren väljer, sedan
    bara de replikerna igen. Regeln står också i rostmanus-agenten.

150. **Samma föremål över en scengräns växer, det tonas inte över**
    (fy2-3.6). Introns jordklot (R 240) och nästa scens klot (R 320)
    tonades i varandra, och i övergången syntes två halvgenomskinliga
    klot som en grå skiva. Låt nästa scen ta över föremålet vid gränsen
    och interpolera läge och storlek under drygt en sekund.
151. **Rotationspil: jorden roterar moturs sett ovanifrån nordpolen**
    (fy2-3.6, fysikgranskaren). Med norr uppåt rör sig framsidan åt
    HÖGER. Sätt pilspetsen på den främre (nedre) bågen. En ellips som
    ritas med växande vinkel går åt vänster på framsidan.
152. **Magnetisk avböjning får aldrig gå längs fältet i bilden**
    (fy2-3.6). Partiklar från solen böjdes uppåt och nedåt i ett plan
    där fältet pekar uppåt, alltså längs *B*. Kraften är vinkelrät mot
    *B*: visa avböjningen ut ur bildens plan (partiklarna bromsas och
    tonas bort vid magnetosfären) eller i en vy ovanifrån.
153. **Deklination: välj en plats där dippolbilden stämmer** (fy2-3.6).
    Kompassen i norra Alaska fick västlig deklination av linjen mot
    dippolen, fast den verkliga är östlig. Kiruna (68° N, 20° Ö) ger
    cirka 10° Ö i modellen och i verkligheten.
154. **"Sett från väster" med norr åt höger är fel** (fy2-3.6). Står man
    väster om platsen och tittar österut ligger norr till vänster. Skriv
    "sett från sidan" eller vänd bilden.
155. **Jordklot med en utmärkt plats ska vara vridet så att platsen
    syns** (fy2-3.6). Ringen för Sverige satt på klotets kant medan
    klotet roterade och visade Amerika eller Asien. Lås longituden
    (`klot(C, R, (lon − 90) · DEG, 0)` lägger platsen på högerkanten).
156. **En textruta får inte bli mer allmän än repliken** (fy2-3.7). Rutan
    "Laddningar i rörelse i ett magnetfält påverkas av en magnetisk kraft"
    motsades av filmens eget fall parallellt med fältet. Skriv villkoret
    ("tvärs mot fältet"), och skriv en definition som definition ("… kallas
    inducerad spänning"), inte som "uppstår när …".
157. **Induktion är att skapa en spänning, inte en ström** (fy2-3.7). Ström
    går bara när kretsen är sluten. "Måste röra sig i förhållande till
    varandra" gäller försöket, inte induktion i allmänhet.
158. **"induktion" låter ibland engelskt** (fy2-3.7). `indukschon` och
    `induksjon` i `tal` gav oftast svenskt uttal; kontrollera med
    faster-whisper, som skriver "induction" när det låter engelskt, och
    kontrollera samtidigt att alla "gånger" i formeln hörs.
159. **REGEL: omformning av formler visas med väggen** (Sam 2026-12-15,
    fy2-3.7). När en formel skrivs om med en operation i båda led skrivs
    ett lodrätt blått streck och operationen till höger om raden,
    `q · 𝔼 = q · v · B  | / q`, och resultatet `𝔼 = v · B` på nästa rad.
    Inget mellanled med överstrukna faktorer och ettor: det blir plottrigt.
    Samma sak för `| · l`. Hjälparen `VAGG(op, a)` i fy2-3.7/delar/p1-tid.js.
    Reglerna om ettor (54 och 110) gäller bara när själva förkortningen av
    ett bråk är det som ska visas, till exempel i en insättning.
160. **"amperemeter" skrivs `ampäär-meter` i `tal`** (Sam 2026-12-15,
    fy2-3.7). Annars sägs "amper-meter" med kort e. Ska vara långt, öppet,
    betonat ä. Whisper skriver "ampèrmeter" när det är rätt.
161. **En spole ska sitta ihop med sina sladdar** (Sam 2026-12-15,
    fy2-3.7). Rita sladden som samma tråd som spolens yttersta varv, med
    samma bredd och färg och lodrät tangent i övergången. Zooma in på båda
    ändarna i stillbilden.

162. **Vinkeln ritas mellan det eleven ser, utan förlängning** (Sam
    2026-12-16, fy2-3.6). Inklinationen ritas mellan fältpilen ovanför
    marken och marknivån. En pil förlängs aldrig under marken bara för
    att vinkeln ska kunna ritas på andra sidan.

163. **Yttersta fältlinjen och dess pilspets ska rymmas i scenytan** (Sam
    2026-12-16, fy2-3.6). Kolla högerkanten mot klippytan i en stillbild.

164. **Ändras bara en bit mitt i filmen: rendera bara den.** `node
    capture-parallell.js 6 30 <från> <till>` (fy2-3.6:s version) tar början
    och slutet ur befintliga frames.mp4.

165. **Förladda varje typsnittsvikt som ritas på canvas** (ma1c-6.1). Räknarens
    display använde IBM Plex Mono 500, som inte fanns bland
    `document.fonts.load` i e-slut.js, så de första bildrutorna i varje
    renderingsdel fick ett annat typsnitt. Det syns bara i enstaka
    stillbilder, inte i kontaktarken.
166. **Etiketten till höger om en figur måste sluta före x = 1080**
    (ma1c-6.1). "motstående" gick in i formelrutan, som börjar på 1100.
    Räkna med textens bredd, inte bara figurens högerkant.
167. **En måttskylt får inte ligga på föremålet den mäter** (ma1c-6.2).
    "5,0 m" låg först på stegen. Flytta måttlinjen så långt ut att hela
    skylten går fri, inte bara linjen.
168. **En vinkelbåge i en triangel som ändras ska krympa med den**
    (ma1c-6.2). Vid 84° var bågen bredare än triangeln. Begränsa radien
    till cirka halva den närliggande kateten och göm etiketten när den
    inte längre ryms.
169. **"Stegen" (redskapet) läses som fotsteg när ordet inleder meningen
    eller får satsens betoning** (Sam 2026-12-17, ma1c-6.2). Andra
    stavningar hjälper inte: "steegen" gav samma fel i 12 av 12 tagningar,
    och "stege-en" hörs som "steg ett". Placeringen avgör. "Stegens topp",
    "stegens fot" och "stegens längd" inne i en mening blev rätt varje gång,
    så skriv om meningen. Gäller troligen fler ordpar med olika accent
    (anden, tomten, buren). Mät med `.shots/genomgang-video/uttal-stegen/ton.py`:
    rätt betoning ger ett brant tonfall i första stavelsen, fel ligger högt
    och jämnt. Prova i repliken från filmen, inte bara i en provmening.
170. **Längre repliker mitt i filmen:** låt förskjutningen bli ett helt antal
    bildrutor (höj `min` på sista repliken före nästa kapitel) och kör `node
    capture-parallell.js 6 30 <från> <till> <skift>` (ma1c-6.2:s version),
    så återanvänds svansen ur frames.mp4.

171. **Figuren visar bara den rörelse rösten beskriver** (fy2-3.8). "Vi för
    en magnet mot slingan" ritades först som en magnet som gick fram och
    tillbaka, så att strömmen hade fel riktning mot nästa scen när ordet
    sades. Låt förloppet börja om med `pass()` i stället för att vända.
172. **En kraft på elektronerna ritas från en elektron**, aldrig bredvid
    ledaren: där läses den som kraften på ledaren (fy2-3.8). Samma sak med
    ett fält genom en ring: pilen går genom ringen, inte utanför, för där
    är fältet riktat åt andra hållet.
173. **Whisper skriver "ländslag" för "Lenz lag"** (fy2-3.8). `Lents lag` i
    `tal` är rätt, t:et hörs. Mät tystnaden före s:et om du är osäker, och
    byt inte stavning: sex varianter gav samma ljud.

174. **Ingen ljus platta bakom en etikett** (fy2-3.8, påpekat av Sam: "den
    väldigt synliga transparenta rutan som v står på är ful"). En ruta i
    papperston som ska skilja *v* eller *I* från fältlinjerna döljer
    rutnätet och syns därför som en blek ruta i filmen. Låt i stället
    fältlinjerna få en osynlig lucka där etiketten står (klipp med
    `evenodd` runt etikettens yta, som `magnetFalt(…, hal)` i fy2-3.8), eller
    flytta etiketten bort från linjen. Etiketter ritas utan bakgrund.
175. **Bokstaven N hörs som "en"** (fy2-3.9). Whisper skrev "en" för
    alla stavningar i `tal` (N, Enn, Änn, enn), och "N gånger så stor"
    läses då som "en gång så stor". Låt N stå där formeln syns i bild, men
    formulera om meningar där bokstaven bär betydelsen: "lika många gånger
    så stor som antalet varv".
176. **Ord i en scen skrivs i Poppins, bara beteckningar i KaTeX**
    (fy2-3.9). "tätheten" och "varv" ritades först i KaTeX_Main och såg ut
    som serif mitt i bilden. `mtext` tar beteckningen, `ctext` ordet
    bredvid, med cirka 15 px mellanrum.
177. **En återanvänd formelkonstant måste ha scenens vinkel** (ma1c-6.3).
    `COSF` ("cos *v* = …") stod i rutan för vinkeln *u* i exempel 2.
    Byt beteckningen (`COSF.replace('\\cos v', '\\cos u')`) när en
    gemensam formel används för en annan vinkel, och läs varje formelruta
    mot rubriken ovanför den i kontaktarket.
178. **Rubriken får inte säga mer än innehållet** (ma1c-6.3). "Kontroll:
    kvoten är mindre än 1" gällde bara sinus och cosinus, men filmen hade
    just gått igenom tangens (tan *v* ≈ 3,2 i stegen). Matematikgranskaren
    hittade det; låt alltid en granskare läsa manus och kontaktark.
179. **`$…$` inne i en färgtagg förstörs av renderInline** (ma1c-6.3).
    `OT('vinkeln $v$')` visade `style="color:…"` som text. Skriv två
    taggar: `OT('vinkeln') + ' ' + OT('$v$')`. Tal och enhet i raderna
    binds med `&nbsp;` (annars "5 / cm" över två rader).

180. **En derivata läses med "av": "fi prim av T", "f prim av x"**
    (Sam 2026-12-19, fy2-3.9). "Minus fi prim T" utan "av" lät som två
    lösa ord. Skriv alltid `prim av <variabel>` i `tal`, också för
    andraderivator ("f bis av x") och för N gånger derivatan.
181. **"Inför" (verbet införa) läses som prepositionen inför** (fy2-3.9).
    "Vi inför en ny storhet" fick betoningen på andra stavelsen. Skriv
    "vi för in en ny storhet" i `tal`; bildtexten får behålla "inför".
182. **Formeln som en härledning landar i skrivs med det sökta först**:
    `e = ΔΦ/Δt`, aldrig `ΔΦ/Δt = e` (Sam 2026-12-19, fy2-3.9). Byt led
    i resultatraden även när raden ovanför har den sökta storheten till
    höger.
183. **Undvik ordet "stegen"/"stegens" helt i `tal`** (Sam 2026-12-19,
    ma1c-6.3). Lärdom 169 räckte inte: "Avståndet från väggen till
    stegens fot" inne i en mening lästes ändå som fotsteg, för andra
    filmen i rad. Skriv om så att ordet inte behövs ("till nedre änden",
    "Hypotenusan är fem komma noll meter"); "en stege" i obestämd form
    går bra. Bildtexten får säga stegen. Kan ordet inte undvikas: ta
    flera tagningar och mät med `uttal-stegen/ton.py` (lärdom 169).
184. **Invers funktion läses med "för": "sinus invers för A delat med
    C"** (Sam 2026-12-19, ma1c-6.3), aldrig "sinus invers parentesen A
    delat med C". Samma för cosinus och tangens. Ett ensamt tal läses
    utan "för": "cosinus invers noll komma tre".

183. **Flödeslinjer är en bild av fältet, inget som räknas** (Sam och
    fysikgranskaren 2026-12-19, fy2-3.9). Skriv "flödet motsvarar hur
    många linjer som passerar arean" och "ju fler linjer, desto större
    flöde", aldrig "antalet linjer kallas flöde". *B* är fältets styrka,
    och linjerna ritas tätare där *B* är större.
184. **Låt fysikgranskaren läsa manuset innan rösten görs** (fy2-3.10).
    Granskningen hittade fyra fel före inspelningen (USA har 120 V, inte
    110 V; strömmen är bara i fas med spänningen vid en resistor;
    borstar leder ström, inte spänning; "störst" ska vara "störst
    belopp"). Varje fel efter inspelningen kostar en ny replik.

185. **"släpringar" skrivs `slääp-ringar` i `tal`** (Sam 2026-12-19,
    fy2-3.10). Annars säger rösten "släppringar" med kort ä. Samma knep
    som `ampäär-meter` (160): dubbel vokal och bindestreck efter den
    betonade stavelsen. Whispers bokstavstider visar om vokalen blev
    lång (cirka 0,16 s för ää mot 0,06–0,08 s för en kort vokal).
186. **Läs video-id:t ur sidans kod, aldrig ur en skärmbild** (fy2-3.10).
    Litet l och stort I ser likadana ut, och en länk med fel bokstav
    gick ut i mejlet ("Videon är inte tillgänglig"). Ta id:t ur
    `href="/video/<id>/edit"` i YouTube Studios kanalinnehåll.
187. **Ett färgat index i KaTeX behöver klamrar** (fy2-3.11).
    `N_\textcolor{#7b3fa0}{2}` ger ett KaTeX-fel och en rad som blir
    tusentals pixlar bred. Skriv `N_{\textcolor{#7b3fa0}{2}}`; lägg
    klamrarna i konstanten (`L2 = '{\\textcolor{…}{2}}'`).
188. **`p1b-render.js` bygger redan raderna** (fy2-3.11). Kopieras delarna
    från en tidigare film får `p1-tid.js` inte innehålla ett eget
    `const ROW` eller radbygge, annars stannar sidan med "Identifier
    'ROW' has already been declared".
189. **Kontrollera flödets riktning med högerhandsregeln** (fy2-3.11).
    Strömpilarna i spolen, lindningens riktning och flödespilarna i
    kärnan måste stämma med varandra. I transformatorfilmen gick flödet
    åt fel håll i alla scener, och det syntes tydligast i
    likspänningsscenen där bilden står still. Fysikgranskaren hittade
    det i stillbilderna; be den alltid pröva högerhandsregeln på en
    stillbild med en spole.
190. **Rörliga strömpilar ska inte stanna på ett ledningshörn**
    (fy2-3.11). En pilspets som står på den rundade böjen ser ut att
    peka fel. `flodeOsc` hoppar därför över korta segment (hörnen).
191. **Staplar som visar "lika stora" fylls samtidigt** (fy2-3.11). När
    rösten säger att effekterna är lika ska inte den ena stapeln stå
    halvfull en sekund till.
192. **Koordinatsystemets skalvärden tonas bort när en linje ritas över
    dem, också i filmerna** (ma1c-6.4). En katet längs *y* = 1 och en
    sträcka genom (0, 3) lade sig rakt över talen 1 och 3 på *y*-axeln.
    `koord(t, a, tona)` i `p2b0-koord.js` tar `{ j: alfa }` per skalvärde;
    tona bort talet i samma ögonblick som linjen ritas. Etiketter (*c*,
    punktkoordinater) läggs i fri yta, aldrig intill ett skalvärde.
193. **Låt matematikgranskaren läsa manuset och stillbilderna i
    mattefilmerna också** (ma1c-6.4). Granskningen av manuset hittade att
    exempel 2 beskrevs "på samma sätt" som exempel 1 fast triangeln låg
    åt andra hållet, och granskningen av stillbilderna hittade ett
    skalvärde under sträckan, en svarsrad utan "Cirka" och en rad där
    den negativa roten ströks bara i talet. Allt rättades före
    renderingen.
194. **Kortrubriker i sammanfattningen versaliseras; matte i dem behöver
    undantaget** `.kort .kt .katex { text-transform: none }` och renderas
    med `renderInline` (ma1c-6.4: "VINKELN MOT X-AXELN").

195. **`renderInline` får inte svälja en tagg före `$…$`** (fy2-3.12).
    Mönstret `(\S+ )?\$` tog med `style="color:#c0392b">Magnetfält ` som
    "ordet före formeln" och slog sönder taggen, så att HTML-koden syntes
    på skärmen. Rätt mönster är `([^\s<>]+ )?\$`. Kopiera `c-prim.js`
    från fy2-3.12 eller senare.
196. **En frusen partikel som släpps iväg måste också tonas ut vid
    textkolumnen** (fy2-3.12). Elektronen som stod still medan krafterna
    beskrevs fortsatte åt höger rakt in i textrutan. Tona varje rörlig
    figur med `1 - prog(x, 1000, 1050)`, och visa glimten där en partikel
    träffar skärmen bara när träffpunkten ligger på duken.
197. **Tom duk när en scen bara börjar med en definition** (fy2-3.12).
    Hastighetsväljaren ritades först när kanonen nämndes, sex sekunder in
    i scenen. Visa apparaten svagt (35 %) från scenens början och tänd
    delarna fullt när rösten nämner dem.
198. **Whisper hör inte "jon" pålitligt** (fy2-3.12). Ordet transkriberades
    som "jord", "jorn" och ibland rätt, och olika stavningar till
    ElevenLabs (joon, jo-n, jonn) gav motsägelsefulla resultat. Låt "jon"
    stå och be Sam lyssna särskilt på det ordet.
199. **Etiketter för två nästan lika stora halvcirklar sätts vid
    träffpunkterna, inte bredvid kurvorna** (fy2-3.12). Kurvorna ligger
    bara 15–25 px isär, så en etikett till höger om dem kan inte visa
    vilken kurva den hör till. Sätt den vid sin fläck på plåten, i den
    fria ytan till vänster om väggen.
200. **Lägg kryssfältets rader och kolumner så att pilarna går mellan
    dem** (fy2-3.13). Med ett fält på 300 px och steg 50 hamnar raderna
    25 px från mitten, så en pil genom mitten (F åt vänster, I uppåt)
    går fri utan att kryss tas bort. Att skära hål i fältet runt pilarna
    såg ut som saknade kryss.
201. **Ström ritas bara där en sluten väg finns** (fy2-3.13). I plattan
    med spår stod pilen "I uppåt" kvar i den mittre tungan, som ligger
    helt i fältet och saknar returväg. Tona bort den när de små
    slingorna kommer. Samma sak i magnetbromsen: virvlarna i fenan ska
    synas först när fenan nått magneterna (gate på läget, inte bara på
    tiden).
202. **Flödespilar i en kärna och symbolerna i dess snitt räknas ur
    samma uttryck och samma riktning** (fy2-3.13). Pilarna gick medurs
    (uppåt i benet = ut ur papperet) medan snittet visade ×. Kontrollera
    i en stillbild vilket håll benet går och vad det blir sett ovanifrån.
    ⊙ ritas som ring med prick, aldrig bara en prick.
203. **Kontaktarket avslöjar tidiga stopp** (fy2-3.13). Pendeln med
    dämpning 7,5 stannade inom en halv sväng, så den syntes aldrig
    svänga. Simulera dämpningen i Node och välj ett värde som ger 2–3
    synliga svängar (här 2).

## Efter uppladdningen: in på sajten direkt

När filmen ligger på YouTube bäddas den in överst i sitt avsnitt
(`::: video` med `youtube:` och `ankare: genomgang-film`), får en rad i
`UPDATES` och en punkt i `.claude/nyhetsbrev/planerat.md`, och pushas till
main i samma arbetspass. Fullständig rutin i CLAUDE.md, avsnittet
"Genomgångsfilmer läggs in i sitt avsnitt så snart de finns på YouTube"
(användarkrav 2026-11-16).
