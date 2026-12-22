# Lösningsfilmer till nationella prov

Animerade lösningar steg för steg, 1920×1080, för YouTube och sajten.
Första filmen: NP Ma 1c VT 2022 uppgift 18 (oktober 2026). Varje film
finns i två versioner:

- **Musikversion:** musik och ljudeffekter, undertexter i bild.
- **Röstversion:** rösten Nils ("Nils - Warm" i ElevenLabs röstbibliotek,
  id `Pl7pcT0MQ5oC83oklshh`), inget annat ljud. Nils gäller från NP Ma 2c
  VT 2022 uppgift 1 (användarens beslut 2026-10-28); den första filmen,
  Ma 1c VT 2022 uppgift 18, har den klonade rösten "Sam". Varje film har
  en egen mapp under `.shots/np-video/` (till exempel `ma2c-vt2022-u1/`)
  med egen kopia av skripten nedan. Manuset skrivs av agenten
  [`rostmanus`](agents/rostmanus.md), som också har reglerna för vad
  rösten säger och när.

## Bilden: regler

Reglerna kommer från användarens granskning 2026-10-22 och gäller båda
versionerna om inget annat sägs.

0. **Insättningarna följer genomgångsfilmernas regler** (användarkrav
   2026-11-30 och 2026-12-01, se checklistan i
   [`genomgangsvideor.md`](genomgangsvideor.md)). Klammern står före
   insättningen, med värdena i den ordning de kommer i formeln. Ett
   tidigare uträknat värde får "(från a)", och rösten påminner om det.
   Konstanter skrivs med likhetstecken (g = 9,82 m/s²).

1. **Formeln skrivs först allmänt, sedan med index, sedan med tal.**
   Varje formel som tillämpas visas i sin allmänna form innan värdena
   sätts in, och har formeln en form med beteckningarna för just den här
   uppgiftens storheter visas den som eget led emellan:
   `k = Δy/Δx = (y₂ − y₁)/(x₂ − x₁)`, och först på raden under
   `= (30 − 10)/(12 − 2) = 20/10 = 2`. Insättningsraden börjar med `=`
   rakt under det första likhetstecknet. Eleven ska se var varje tal
   kommer ifrån. Samma sak för till exempel `F = m · a`, Pythagoras sats
   och *pq*-formeln.
2. **Visa vilket tal som är vilket index.** När en formel med index
   (*x*₁, *y*₁, *x*₂, *y*₂) tas fram skrivs indexen i blått under
   koordinaterna i uppgiftstexten, i samma ögonblick som formeln med
   index visas. Samma princip som regel 3q för pennlösningarna i
   CLAUDE.md. Exempel: `indexEtiketter()` i `video.html`, som hittar talen
   i KaTeX-texten och placerar etiketterna under dem.
3. **En titelbild med uppgiftsnumret inleder filmen**, och den är tyst i
   röstversionen.
4. **Röstversionen har inga inbrända undertexter.** De skrivs för
   musikversionen och säger något annat än rösten.
   `capture-rost.js` döljer dem (`.cap`).
5. **Röstversionen har inga ljudeffekter och ingen musik.** Rösten är
   det enda ljudet.
6. **Bilden står aldrig still mitt i en rörelse.** När en replik behöver
   mer tid än steget fryser bilden. Kontrollera stillbilderna
   (`node capture-rost.js stills`, se nedan) och flytta pausen med
   `still` i manuset om något är halvritat.
7. **Ett tyst parti spelas upp snabbare, det klipps inte.** Har talet
   strukits över en del av animationen, spelas den delen upp fyra gånger
   snabbare (ett segment med `"tal": ""` och `"fart": 4` i manuset).
   Annars blir det sekunder av stillastående tystnad. Ett hårt klipp
   skulle få saker att försvinna eller hoppa.
8. **Figuren får inte lura ögat utan att det sägs.** Har axlarna olika
   skala är det rösten (eller en undertext) som säger det, se punkt 4
   under "Rösten följer bilden" i `rostmanus`.
9. **Kända formler härleds inte.** En formel som eleven ska kunna
   (kvadreringsreglerna, konjugatregeln, *pq*-formeln, Pythagoras sats,
   formler från formelbladet) visas och tillämpas, men filmen visar inte
   varför den gäller: ingen ruta "Varför gäller regeln?", ingen
   inmultiplicering som bevisar regeln. Vi löser uppgiften, vi går inte
   igenom teorin (användarkrav 2026-10-28, NP Ma 2c VT 2022 uppgift 1 b).
   En figur som visar vad som händer i just den här uppgiften är däremot
   tillåten, som kvadraten med sidan x + 5 i samma uppgifts a, där de två
   rektanglarna stryks när 10x och −10x tar ut varandra.
10. **Väggen: operationen på båda led står efter ett lodrätt streck.**
    När vi gör samma sak på båda sidor om en ekvation (adderar,
    subtraherar, multiplicerar, dividerar, kvadrerar, logaritmerar)
    skrivs operationen i blått till höger om raden, efter ett lodrätt
    blått streck, precis som läget Väggen i pennlösningarna. Väggarna i
    rader som följer på varandra står rakt under varandra: hela kedjan
    får väggen hos den bredaste raden (användarkrav 2026-10-29). Det sköts
    centralt i `video.html`: CSS-regeln `.row .op` ritar strecket och
    `alignWalls()` radar upp dem. Skriv operationen med `OP('…')` och lägg
    aldrig en egen `.row .op`-regel med annan marginal i `konf.py`, för då
    hamnar strecket mot talet. Granska att väggen inte krockar med en
    spalt till höger.
11. **Prövningen sätts in i den ursprungliga ekvationen.**
    `VL = 3 − √√(2 · 43 − 5)`, `= 3 − √√81 = 3 − √9`, `= 3 − 3 = 0 = HL ✓`.
    Inte en kedja inifrån och ut (2 · 43 − 5 = 81, √81 = 9 …), där eleven
    inte ser vilken ekvation som prövas (användarkrav 2026-10-29, uppgift
    6 b).
12. **Formeln skrivs som i formelbladet.** Avståndsformeln är
    `d = √((x₂ − x₁)² + (y₂ − y₁)²)`, aldrig med Δx och Δy, eftersom det
    är den form eleven har framför sig på provet (användarkrav
    2026-10-29, uppgift 27). Samma sak för alla formler som står i
    formelbladet.
13. **Lika vinklar markeras med ett streck på respektive båge.** Två
    vinklar som är lika stora (vertikalvinklar, likbelägna vinklar,
    basvinklarna i en likbent triangel) får var sitt litet streck tvärs
    över bågen, mitt på den. Ett andra par lika vinklar får två streck.
    Gäller filmer, teorifigurer och pennscener (användarkrav 2026-10-29,
    uppgift 28; se även "Geometrifigurer" i CLAUDE.md).
14. **Visa räknaren när räknaren används.** När en uträkning görs på
    räknare ska animeringen visa hur den slås på och hur talen knappas
    in (referens: `raknare()` i `ma1c-vt2022-u22/mitt.js`). Då ser
    eleven att räknaren ska användas och att det inte är huvudräkning
    (användarkrav 2026-10-30).
15. **Bara ett rutnät bakom ett koordinatsystem.** Har koordinatsystemet
    ett eget rutnät suddas bakgrundens rutnät bakom det, med en kant som
    tonar ut: `rutfri(x, y, w, h, a, b)` i `ma1c-bas1.js` (för en
    uppgiftsfigur `rutfri(F.x, F.y, F.w, F.h, F.a, F.b)`). Två rutnät på
    varandra blir grötigt (användarkrav 2026-10-30).

16. **Välj den direkta metoden.** Ska en primitiv funktion väljas bland
    alternativ tar vi fram den primitiva funktionen med regeln, i stället
    för att derivera alternativen ett i taget. En exponentialfunktion som
    3^(2x) deriveras direkt med regeln för a^(kx) (f'(x) = k · a^(kx) · ln a),
    utan omskrivning till 9^x (användarkrav 2026-11-01, NP Ma 3c VT 2022
    uppgift 1 och 6).
17. **Svaret skrivs utan negativ exponent.** 4x^(−2) skrivs även som
    4/x² i sista ledet och på svarskortet (uppgift 6 b).
18. **En sorts logaritm per lösning.** Finns ln redan i uttrycket
    (derivatan av 2^x) logaritmerar vi med ln, inte lg (uppgift 25).
19. **Absolutbelopp förklaras på två sätt.** Först avståndet till noll
    på tallinjen, sedan "absolutbeloppet tar bort ett eventuellt
    minustecken" (uppgift 4).
20. **Inget tonar ut medan rösten talar om det.** Ligger stillbilden
    (`still` eller standardpausen) inom 0,45 s före en rads `b`, står raden
    halvt uttonad under hela repliken. Sätt `still` tidigare
    (uppgift 18, raden med tangentens ekvation).
21. **Måttlinjer längs samma sida ligger på samma linje.** Två mått längs
    en sida (AD och DC på AC) ritas parallella med sidan och på samma
    avstånd från den (uppgift 24).
22. **Vid förkortning skrivs en liten etta ovanför och under det som
    stryks.** När 2i förkortas bort i (b · 2i)/2i stryks det i täljaren
    och nämnaren, och en liten etta skrivs ovanför det strukna i
    täljaren och under det strukna i nämnaren. Då ser eleven att täljare
    och nämnare delas med 2i och att 1 blir kvar, inte att faktorn
    "försvinner" eller blir 0. Rösten säger "två i delat med två i är
    ett". Gäller all förkortning av bråk framöver (användarkrav
    2026-11-07, NP Ma 4 VT 2022 uppgift 13; mallen `CO`/`CU` i
    `ma4-vt2022-u13/mitt.js`).
23. **Den primitiva funktionen tas fram i två steg.** Först med bråken
    utskrivna, [4x⁴/4 + kx − 3x³/3], sedan förkortad, [x⁴ + kx − x³]
    (uppgift 21).
24. **Det som nästa del bygger på står kvar i bild.** När en fas tonar
    ut och nästa börjar, ska resultaten som nästa fas använder stå kvar
    överst, till exempel cos v = ±1/3 och sin v = ±√8/3 när
    enhetscirkeln ska avgöra tecknen (uppgift 16).
25. **Skissa hela kurvan, även det som ligger utanför rutnätet.** Ligger
    en gren strax utanför uppgiftens koordinatsystem ritas den ändå, med
    asymptoterna förlängda dit (uppgift 4).

26. **Räknaren tänds först när bilden har stått still klart.** Ligger en
    replik med `still` (eller standardpausen) medan räknaren knappas in,
    fryser bilden med en halvskriven inmatning ("10*316.43"). Låt
    räknaren börja efter förra repliken stillbild, eller flytta `still`
    före räknaren (NP Ma 1b VT 2022 uppgift 28).
27. **Räknarens resultat står kvar tills svaret kommer.** Att värdet
    också skrivs i formeln är inget skäl att tona bort räknaren. Låt den
    stå kvar till svarskortet (`win(t, start, T.svar, …)`), så att eleven
    hinner se var talet kom ifrån (användarkrav 2026-11-15, NP Ma 3b VT
    2022 uppgift 20).
28. **Visa mellanleden när y löses ut.** Ett hopp från
    600x + 400y = 60 000 direkt till y = 150 − 1,5x göms bakom ett ⟺.
    Visa stegen med väggen (−600x, sedan /400) i en ledig del av bilden,
    också när raden sedan sammanfattas med ⟺ (användarkrav 2026-11-15,
    NP Ma 3b VT 2022 uppgift 24, raderna `D1`–`D3` i `mitt.js`). Gäller
    varje omskrivning som gör mer än en operation.
29. **Ett uttryck som ställs upp ur texten förklaras term för term,** och
    ett värde som sätts in i en ekvation sägs och visas med den
    ekvationen först (regel 48 och 49 i `rostmanus`).

## Härledda b-prov (Ma 1b, 2b, 3b)

B-provet delar de flesta uppgifterna med c-provet samma termin (Ma 1b VT
2022: 26 av 32, se `KARTA` i `data/np/ma1b-vt2022.js`). De delade filmerna
görs inte om, men de kan inte heller länkas rakt av: **sidhuvudet
"Nationellt prov · Matematik 1c · Uppgift N" syns under hela filmen**, och
uppgiftsnumret skiljer sig ofta mellan proven. Rösten nämner varken kurs
eller nummer. Därför:

- `bash klona_1b.sh <b-nr> <c-nr>` kopierar c-filmens färdiga `video.html`
  (kurs och nummer byts), rösten och `warp.json`. Filmen renderas om med
  `ko_ma1b.sh`; ingen ny röst, ingen ny tidslinje. Kontrollera efteråt att
  längden är exakt densamma som c-filmens och att en bildruta mitt i
  filmen bara skiljer sig i sidhuvudet.
- Provets egna uppgifter byggs som vanligt (`bygg_ma1b.py`,
  `forbered_ma1b.sh`). `bygg_ma1b.py` läser även `ma1b-figurer.js`, en
  kopia av b-provets figurfil, och `figSvg` letar där först.
- Gör likadant för 2b och 3b: kopiera skripten och byt kurs.

## Fällor i byggandet (lärdomar från Ma 1b VT 2022)

- **Skriv och ändra `mitt.js`, `konf.py` och `manus.json` med Write/Edit,
  aldrig med heredoc eller `sed`.** Ett heredoc-skript som ersätter
  KaTeX-källa halverade bakstrecken (`\\mathrel` blev `\mathrel`, `\\,`
  blev `\,`) tre gånger på en kväll, och `sed` med `\\` i mönstret
  träffade inte alls utan att säga det. Behövs ett skript: skriv det som
  fil och kör filen.
- **`lika(ny, ref)` kräver att likhetstecknet i referensraden är en egen
  del.** Raden `y = 420 000 · 0,85⁰` måste skrivas `[{ tex: 'y' }, { tex:
  '{}= …' }]`; med en enda del fick sidan ett JS-fel (`ox` av undefined)
  och `capture.js` stannade på väntan efter `READY`.
- **Ett färgat relationstecken skrivs `\mathrel{${Z('>')}}`.** Utan
  `\mathrel` blir `>` en vanlig symbol och minustecknet efter det binärt:
  "x> − 25".
- **Grader skrivs `\ \mathrm{^\circ C}` i KaTeX.** `\,^{\circ}` gav ett
  renderingsfel (röd källtext i bilden), `\text{°C}` ett snett gradtecken.
- **Ett negativt tal först i ett uttryck efter `\quad` skrivs `{-7}`**,
  annars kan KaTeX sätta minuset med luft som ett binärt tecken.
- **Mät högerspalten mot 1 890 px.** En textrad som är lagom i
  vänsterspalten spiller ut över kanten i en spalt som börjar vid
  1 100 px. Granska stillbilden med svarskortet, där allt står framme.
- **Två spalter: placera dem efter den bredaste raden**, inte efter den
  första. "Efter 2 år: 420 000 · 0,85 · 0,85 = 420 000 · 0,85²" krockade
  med högerspalten.
- **En stillbild med "browser is already running" har inte tagits.**
  Många renderingar samtidigt kan krocka om Chrome-profilen. Kör om
  kommandot; läs alltid `cap.log` innan en gammal stillbild granskas.
- **Dela inte en kort mening på två ankare som ligger långt isär.** "Då
  ger lika stora steg i vindhastighet," / "lika stora ändringar i
  temperatur" låg på två händelser 2,6 s isär, men första halvan tog bara
  ett par sekunder att säga. `tidsvarp.py` förlänger ett segment som är
  för kort men kortar aldrig ett som är för långt, så resten blev en lång
  paus mitt i meningen (uppgift 24, påpekat 2026-11-14). Lägg hela
  meningen i ett segment och låt raden komma fram medan den sägs. Dela
  bara när första halvan är minst lika lång som avståndet till nästa
  ankare.
- **Decimaler läses siffra för siffra, och `verify-rostmanus.js` körs
  före rendering.** "Noll komma åttiofem" och "komma fyrtiotre" stod i
  åtta filmer innan det upptäcktes (2026-11-14), eftersom tabellen i
  rostmanus.md själv hade exemplet "noll komma tjugofem".
- **Välj den lösning eleven känner igen från genomgången.** Procentuell
  ändring ur index räknas som skillnaden mot basårets 100: 615 − 100 =
  515, alltså 515 %. Omvägen via förändringsfaktorn (515/100 = 5,15)
  gav en film som var onödigt krånglig (uppgift 5, påpekat 2026-11-14).
- **Granska kontaktarket, inte bara slutbilden.** Felen ovan (halvskriven
  räknare, avklippt textrad, KaTeX-fel) syntes bara i enskilda
  stillbilder.

## Verktygskedjan (röstversionen)

Filerna ligger i `.shots/np-video/` (inte versionshanterad, eftersom
`.shots/` är i `.gitignore`). Nyckeln ligger i användarvariabeln
`ELEVENLABS_API_KEY`. Nyckeln behöver Text to Speech, Voices (läsa) och
Forced Alignment.

| Steg | Kommando | Vad det gör |
|---|---|---|
| 1 | (agenten `rostmanus`) | skriver `manus.json` med `tal`, `ankare`, `still`, `fart` |
| 2 | `node capture.js stills 1` | skriver `timeline.json` (händelsetiderna i `T`) ur `video.html` |
| 3 | `python rost.py [id …]` | genererar `rost/<id>.mp3` med `eleven_v4`, mäter längd och tystnad före |
| 4 | `python mix_rost.py prov` | `prov-manus.mp3`: alla repliker efter varandra, för att lyssna |
| 5 | `python tidsvarp.py` | räknar ut stillbilderna (`warp.json`) och var varje replik hamnar |
| 6 | `node capture-rost.js stills` | stillbilder vid varje paus (`stills-rost/`), granska dem |
| 7 | `node capture-rost.js video 60` | `frames-rost.mp4` |
| 8 | `python mix_rost.py` och `python mix_rost.py mux` | ljudet och den färdiga filmen |

För ett helt prov finns genvägar per kurs: `bygg_<kurs>.py` (bygger
`video.html` ur filmens `konf.py` + `mitt.js`), `forbered_<kurs>.sh <nr>`
(steg 2–6 i ett svep; `-` som andra argument hoppar över rösten),
`ark_<kurs>.sh <nr>` (stillbilderna som kontaktark) och
`rendera_alla_<kurs>.sh` (renderingsslinga i bakgrunden, flera kan gå
samtidigt). Från Ma 4 (2026-11-02) renderar slingan bara filmer vars mapp
har filen `.klar`, som sätts när stillbilderna är granskade. Annars
renderas halvfärdiga filmer i onödan.

Ändras `video.html` ska steg 2 göras om innan steg 5. Steg 3 kostar
krediter hos ElevenLabs. Generera bara de repliker som ändrats genom att
ange deras id.
