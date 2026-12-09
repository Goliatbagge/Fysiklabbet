# Matematik nivå 1a: arbetsplan

Startad 2026-12-05. Den här filen är styrdokumentet för hela bygget och ska
gå att ta upp i en ny session utan förkunskaper. **Läs den först, arbeta på
nästa ej avklarade etapp, och bocka av i statustabellen sist i filen när en
etapp är klar** (med datum och commit).

**Så startar en ny session ("fortsätt med 1a"):** den delade katalogen
`C:\claude\Fysiklabbet` står ofta på en annan gren med många andra
sessioners ändringar. Arbeta därför i en egen worktree från main:
`git fetch origin` och sedan `git worktree add C:/claude/wt-ma1a-etappN -b
ma1a-etappN origin/main`. Läs den här filen **i worktreen** (det är mains
version som gäller, inte en kopia i den delade katalogen). Committa i
worktreen, lägg commiten ovanpå origin/main och pusha till main när
etappen är klar. Webbläsartester mot en egen server på port 8001, se
"Så blev tekniken".

Underlag i samma mapp:
- `amnesplan.md`: Skolverkets centrala innehåll för nivå 1a, med koder
  (P1–P5, A1–A7, S1–S2, D1–D2, L1–L4) som används nedan.
- `np-analys.md`: analys av alla tolv frisläppta NP i Ma 1a (vt12–vt17,
  vt22) och jämförelse med 1b/1c. **Läs avsnitt 5 (rekommendationer) före
  varje etapp som skriver övningar.**

## 1. Grundbeslut

- **Kurskod `ma1a`**, kursnamn `Matematik nivå 1a`, i ämnet Matematik i
  `data/katalog.js`. Id:n `ma1a-<kap>.<avsnitt>`, filer
  `data/teori/ma1a-*.md`, övningar och exit tickets under samma id.
- **Egen kurs, inte härledd.** Till skillnad från 1b (härledd ur 1c) har 1a
  egna genomgångar: nivån är lägre, sammanhangen yrkesnära och nästan
  varje exempel ska finnas i tolv programvarianter. Ett avsnitt delas med
  1c/1b via alias bara när det saknar tillämpningar och passar nivån
  rakt av (i dag: `ma1c-1.11` Hur du slår på din räknare). Mekanismen blir
  en `MA1A_ALIAS`-karta (`ma1a-id → källid`, källan får vara både ma1c och
  ma1b), samma regler som för 1b: redigera aldrig ett delat avsnitt "för 1a".
- **Nivån ligger under 1c.** Grund ska vara klarbar för en elev på ett
  yrkesprogram (ett eller två steg, tydlig fråga). Mellan och Avancerad
  kalibreras mot C- och A-uppgifterna i NP Ma 1a, som är i vardagsdräkt,
  inte abstrakta. Minst 7 + 7 + 7 övningar per avsnitt som vanligt.
- **Gy25-planen styr innehållet, NP styr nivån och uppgiftstyperna.** NP
  (Gy11) har varken trigonometri eller vektorer, men Gy25-planen nämner dem
  under P1. De tas med i en konkret, yrkesnära form (takvinkel, lutning,
  krafter och komposanter), utan 1c:s abstraktion.
- Alla husets regler gäller fullt ut: pennlösning till varje exempel,
  hjälpmedelsmarkering, `::: sammanfattning` sist, `Svar:` efter varje
  deluppgift, typografi, verifierare. Engelska och norska görs inte
  (pausat/avslutat).

## 2. Programvarianter (det nya)

Varje **tillämpningsuppgift** (exempel i genomgångarna och övningar med ett
sammanhang) finns i en variant per yrkesprogram. Eleven väljer sitt program
en gång och ser sedan sitt programs variant överallt i kursen.

| id | Program | Inriktning i uppgifterna |
|---|---|---|
| `barn` | Barn- och fritidsprogrammet | pedagogik, fritid och stöd |
| `bygg` | Bygg- och anläggningsprogrammet | byggande, renovering och anläggning |
| `el` | El- och energiprogrammet | el, energi, automation och data |
| `fordon` | Fordons- och transportprogrammet | fordon, service och transporter |
| `frisor` | Frisör- och stylistprogrammet | hår, styling och skönhetsyrken |
| `handel` | Försäljnings- och serviceprogrammet | handel, service och kundkontakt |
| `hotell` | Hotell- och turismprogrammet | hotell, turism och värdskap |
| `industri` | Industritekniska programmet | produktion, maskiner och teknik |
| `natur` | Naturbruksprogrammet | djur, växter, skog, mark och naturturism |
| `restaurang` | Restaurang- och livsmedelsprogrammet | mat, servering, bageri och konditori |
| `vvs` | VVS- och fastighetsprogrammet | VVS, fastighet och tekniska system |
| `vard` | Vård- och omsorgsprogrammet | vård, omsorg och människonära arbete |

### Regler för varianterna

1. **Samma matematik, samma svårighet.** Varianterna av en uppgift prövar
   samma sak i samma antal steg, med samma nivå och hjälpmedelsmarkering.
   Talen får skilja sig så att de blir realistiska i yrket (hårfärg i ml,
   betong i m³), men lösningens uppställning är densamma.
2. **Realistiskt och korrekt i yrket.** Priser, mått, doseringar och
   arbetsmoment ska stämma med verkligheten (kontrollera mot källor vid
   tvekan; vård- och eluppgifter får aldrig lära ut något farligt).
2b. **Bara frågor som yrket faktiskt ställer** (användarkrav 2026-12-06).
   Uppgiften ska vara något byggaren, elektrikern eller mekanikern
   verkligen räknar på eller funderar över i jobbet: spill vid
   plattsättning, glykolhalt i kylarvätskan, provisionslön, svinn i
   butiken, ROT-avdrag, bagarprocent, droppmängd, lutning på ett rör.
   Undvik krystad statistik med yrkesord påklistrade ("40 % av kunderna
   färgar håret, hur många?", "35 % av skogen är tall"): sådana uppgifter
   får matten att kännas onödig, vilket är precis tvärtom mot syftet.
   Fråga vid varje variant: skulle någon i yrket någonsin behöva räkna ut
   just det här? Hittar du ingen äkta fråga för momentet i ett program är
   en vardagsuppgift som eleven känner igen bättre än en konstruerad.
3. **Jämställda personer** enligt projektets regel (50/50 kön, blandade
   namn), och inga stereotyper om vem som arbetar i vilket yrke.
4. **Rena räknefärdigheter får ingen variant** (förenkla ett uttryck, lös
   en ekvation utan sammanhang, en ren tallinje). Exit tickets får inga
   varianter: de förhör begreppen.
5. **En neutral grundvariant**, som inte är knuten till något yrke, visas innan eleven
   valt program, och för den som väljer "Inget program".

### Teknik (byggs i etapp 1)

- `data/program-1a.js`: listan ovan (id, namn, inriktning, kort namn).
- **Programväljaren**: en rad överst i 1a-kursens vyer ("Uppgifterna visas
  för: Bygg- och anläggningsprogrammet ▾") och en liten växel vid varje
  uppgift som har varianter. Valet sparas i `localStorage`
  (`ma1aProgram`) och kan sättas med `?program=bygg` i adressen, så att en
  lärare kan dela länkar till sin klass. Gäller katalog, avsnitt,
  presentationsläge, sammanfattningar och övningsblad.
- **Teorin (md):** inuti `::: exempel` ett block per program:
  ```
  ::: exempel "Exempel 2 — Rabatt i flera steg"
  hjälpmedel: räknare
  ::: variant standard
  **frågestam …**
  ::: handskrift
  typ: ma1a-rabatt
  :::
  ::: textlosning
  …
  :::
  :::
  ::: variant bygg
  …
  :::
  :::
  ```
  Rubriken är gemensam och ska vara programneutral. Renderarna visar
  bara den valda varianten; presentationsläget likaså.
- **Pennlösningen** är EN parametriserad layoutfunktion per exempel
  (`layoutMa1aRabatt(cfg, F)`), som får variantens texter och tal via
  `cfg` (`::: handskrift` med `typ:` + `variant:`). Bara rubrikord,
  enheter och tal skiljer sig mellan varianterna, så tolv pennscener blir
  en funktion och tolv datarader.
- **Övningar:** ett nytt fält `varianter` i `data/ovningar.js`:
  ```js
  { level: 2, hjalpmedel: 'räknare', id: …,
    question: `…grundvariant…`, answer: {…}, solution: `…`,
    varianter: {
      bygg: { question: `…`, answer: {…}, solution: `…` },
      … } }
  ```
  Toppnivåns fält är grundvarianten. En variant ärver allt den inte själv
  anger (till exempel `choices` och `correct` vid flerval om bara stammen
  byts).
- **Verifierare:** ny `verify-varianter.js` (alla tolv program finns, samma
  nivå och hjälpmedel, inga tomma fält, inga dubbletter av grundvarianten).
  `verify-rakning`, `verify-svar`, `verify-ovningar-flerval`,
  `verify-hjalpmedel`, `verify-handskrift`, `verify-brak` och
  `verify-sprak` utvidgas så att de granskar varje variant.
- **Kursen är dold tills den lanseras:** ett `dold: true` på kursen gör att
  den saknas i Ämne-menyn, startsidan, sökrutan, sitemapen och
  sammanfattningssidan men går att öppna med direktlänken
  (`katalog.html?id=ma1a`) för granskning.

### Så blev tekniken (etapp 1, 2026-12-05)

Läs detta före varje innehållsetapp; det går före beskrivningen ovan där
de skiljer sig.

- **`data/program-1a.js`** (`window.MA1A_PROGRAM`) har programlistan, läser
  valet (`?program=` vinner och sparas, annars `localStorage.ma1aProgram`,
  annars `standard`) och väljer varianten EN gång när sidan läses in:
  `tillampaTeori(TEORI)` filtrerar `::: variant`-blocken i alla `ma1a-*`,
  `tillampaOvningar(OVNINGAR)` slår ihop grundvarianten med vald variant.
  **Ett programbyte laddar om sidan** (enklast och säkert mot cacharna i
  katalog.html och presentationsläget). Anropas i `katalog.html` direkt
  efter aliasslingan och i `avsnitt.html`.
- **Växlarna fylls av en MutationObserver i program-1a.js:** varje vald
  variant får en tom `<span class="ma1a-variantval">` först i frågestammen
  (i övningarna först i `question`), och kursvyn i katalog.html har
  `<div class="ma1a-programrad">`. Ingen renderare behöver anropa något.
  CSS:en injiceras av filen; växeln döljs i pennlösningens helskärmsklon.
- **Pennscenerna bor i `data/ma1a-penna.js`** (inte i handskrift.js),
  registrerade med `HANDSKRIFT.registrera` och byggda med
  `HANDSKRIFT.verktyg`. Varje scen har en tabell `{ standard: {…}, bygg:
  {…}, … }` och hämtar raden med `variant(tabell, cfg)`. Filen laddas efter
  handskrift.js i katalog.html och avsnitt.html. Referens:
  `ma1a-procentokning` (ma1a-4.3 exempel 1).
- **Generera variantexemplen med ett skript** (scratchpad) ur en tabell,
  så att md-textlösningen och pennscenens tabell får samma tal. Skriv
  skriptet med Write, inte i en bash-heredoc (bakstrecken försvinner).
  **Etapp 2 gjorde så även för övningarna:** en tabell per övning (fråga
  + tal per program) och en lösningsmall per uppgiftstyp, som skriver
  question/answer/solution för alla tretton varianter. Fällor som bet:
  gör om decimalkommat (`{,}`) FÖRE tusentalsmellanrummet (`\,`), annars
  blir `\,` till `\{,}` och KaTeX visar rött; infoga genererad text med
  en funktion som ersättning i `String.replace` (`$&` i `&emsp;`).
  Kontrollera efteråt att inga `.katex-error` finns för något program
  (ladda `?program=<id>`, klicka fram "Som text" och lösningsförslagen).
- **Scener med samma uppställning delar layoutfunktion:** ökning och
  minskning (exempel 1 och 2) registreras båda ur `ffScen(tabell,
  okning)` i `data/ma1a-penna.js`.
- **Undvik breda `\text{…}`-formler** i löptextens displayblock: på 390 px
  bröts den synliga formeln men MathML-kopian gjorde sidan bredare. Skriv
  regler i ord. (Avsnittsrubriken "Förändringsfaktor" gör ändå sidan
  12 px för bred på 390 px; det är ett sajtfel för långa rubrikord som
  också finns i ma1c-3.2 och ma1c-4.11.)
- **Övningarnas `id`-fält behövs inte:** Slumpa uppgifters id räknas fram ur
  avsnitt, nivå och plats (data/uppgiftsbank.js).
- **Verifierare:** `verify-varianter.js` (ny), `verify-handskrift.js`
  granskar varje `variant:` för sig (`typ {program}`), `verify-rakning.js`
  räknar om varje övningsvariant, `verify-exittickets.js` kräver bara exit
  tickets för de avsnitt i en dold kurs som har en md-fil. verify-brak,
  verify-sprak och verify-matte-radbrytning läser råtexten och ser därmed
  alla varianter utan ändring. `verify-ovningar-flerval` räknar bara
  grundvarianten (varianterna ärver choices/correct; verify-varianter
  kontrollerar varianter som byter dem).
- **Webbläsarverifierarna mot en egen server:** arbeta i en egen worktree
  och starta `python .claude/dev-server.py 8001` där;
  `PORT=8001 node .claude/verify-sammanfattning.js ma1a-…`.
  verify-formelklipp har porten hårdkodad (8000); kör en kopia med
  porten utbytt (sed till en tillfällig fil). **Kontrollera först att
  porten är ledig** (`netstat -ano | grep :8001`): i etapp 3a låg en
  gammal server från en tidigare session kvar på 8001 och serverade en
  annan worktree, så att de nya avsnitten visades som "Kommer snart".
  Etapp 3a använde port 8011.
- **Generatorerna (etapp 3a):** `lib.js` med de gemensamma hjälparna
  (talformat, tex, enheter, variantOvning, serialisering av övningar och
  exit tickets), en `genKK.js` per avsnitt som skriver md-filen,
  pennscenernas tabeller, övningarna och exit tickets ur samma tabeller,
  och `ins.js` som lägger in allt. Skripten ligger i sessionens
  scratchpad och försvinner, så kopiera mönstret ur denna beskrivning,
  ur data/ma1a-penna.js och ur ma1a-4.1/4.2. `node data/teori/build.js`
  skriver om data/en/teori/bundle.js och i18n-filerna: återställ dem med
  `git checkout` före commit (engelskan är pausad). Kör aldrig ett
  `node -e` med backticks inuti dubbla citattecken i bash: skalet kör
  dem som kommandon.
- **verify-rakning känner igen procentenheter**
  (`3 % − 2 % = 1 \text{ procentenhet}`) som samma skala som %.
- **Kvar till lanseringen (etapp 16), utöver listan där:** `avsnitt.html`
  slår upp i KATALOG_FLAT och visar därför inte dolda kurser ("Avsnittet
  hittades inte") förrän `dold` tas bort. `data/uppgiftsbank.js`
  (Slumpa uppgifter) måste köra `MA1A_PROGRAM.valjOvning` eller välja
  grundvarianten, och övningsbladens byggskript måste välja variant.
  `courseCode`/`KURSKOD` behöver `ma1a` i data/sok.js,
  data/build-nyheter-og.js och verify-sitemap.js (KATALOG_RE).

## 3. Kursens upplägg

Åtta kapitel, cirka 55 avsnitt. Ordningen följer läroboksbilden i stora
drag (tal → mätning → algebra → procent → ekonomi → funktioner → geometri →
sannolikhet och statistik), men är anpassad: procent och privatekonomi är
NP:s största område och får två egna kapitel, och mätning/enheter (P4–P5)
får ett eget kapitel tidigt eftersom yrkesanknytningen är tydligast där.
Kapitelnamnen och avsnittsindelningen kan justeras i varje etapp, men
**ändra här först och sedan i koden**.

Inom parentes: täckta punkter ur ämnesplanen. (V) = avsnittet har
tillämpningsexempel med programvarianter.

### Kapitel 1: Tal och beräkningar
- 1.1 Positionssystemet och tal i decimalform (V)
- 1.2 Negativa tal och prioriteringsregler
- 1.3 Avrundning, överslag och rimlighet (P2) (V)
- 1.4 Bråk i vardag och arbete (V)
- 1.5 Förhållande och blandningar (P1) (V) — 1:4, recept, betong, färg, hårfärg, saft
- 1.6 Potenser och tiopotenser
- 1.7 Prefix och stora och små tal (V)
- 1.8 Hur du slår på din räknare (D2) — alias `ma1c-1.11`
- 1.S Sammanfattning

### Kapitel 2: Mätning och enheter
- 2.1 Längd, massa och tid (P4) (V)
- 2.2 Area- och volymenheter, liter och kubikmeter (P4) (V)
- 2.3 Sammansatta enheter: hastighet, jämförpris, förbrukning (V)
- 2.4 Mäta, mätverktyg och mätosäkerhet (P4, P2) (V)
- 2.5 Tumregler, tabeller, manualer och mallar (P5) (V)
- 2.6 Mått och tal genom historien (L4)
- 2.S Sammanfattning

### Kapitel 3: Formler och ekvationer
- 3.1 Formler i arbetslivet: sätta in värden (P3, A1) (V)
- 3.2 Teckna och förenkla uttryck (A1)
- 3.3 Parenteser och faktorisering (A1)
- 3.4 Ekvationslösningens grunder (A5)
- 3.5 Ekvationer med parenteser och variabler i båda led (A5)
- 3.6 Problemlösning med ekvationer (L2) (V)
- 3.7 Lösa ut en variabel ur en formel (P3) (V)
- 3.8 Mönster och generella samband (L1) (V)
- 3.S Sammanfattning

### Kapitel 4: Procent
- 4.1 Procent: delen, det hela och andelen (P1) (V)
- 4.2 Promille, ppm och procentenheter (V)
- 4.3 Förändringsfaktor (A7) (V)
- 4.4 Moms, rabatt och påslag (V)
- 4.5 Förändringar i flera steg och tillbaka till ursprunget (V)
- 4.6 Index och KPI (P1) (V)
- 4.S Sammanfattning

### Kapitel 5: Privatekonomi
- 5.1 Lön, skatt och budget (L2) (V)
- 5.2 Sparande och ränta på ränta (V)
- 5.3 Lån, ränta och amortering (V)
- 5.4 Ränta och amortering i kalkylprogram (D1, D2) (V)
- 5.5 Avbetalning, sms-lån och effektiv ränta (L2: kritisk granskning) (V)
- 5.S Sammanfattning

### Kapitel 6: Funktioner och modeller
- 6.1 Koordinatsystem och att tolka grafer (V)
- 6.2 Vad är en funktion? Ord, formel, tabell och graf (A2) (V)
- 6.3 Funktionsvärden och grafisk lösning av *f*(*x*) = *a* (A3) (V)
- 6.4 Proportionalitet (P1) (V)
- 6.5 Linjära funktioner: fast och rörlig kostnad (A4, L3) (V)
- 6.6 Exponentialfunktioner (A6, A7) (V)
- 6.7 Linjär eller exponentiell modell? (L3, L2: hållbar utveckling) (V)
- 6.S Sammanfattning

### Kapitel 7: Geometri
- 7.1 Omkrets och area (V)
- 7.2 Volym och begränsningsarea (V)
- 7.3 Vinklar (P1) (V)
- 7.4 Skala och likformighet (P1) (V)
- 7.5 Pythagoras sats (P1) (V)
- 7.6 Trigonometri i rätvinkliga trianglar (P1) (V) — lutning, takvinkel, ramp
- 7.7 Vektorer i arbetslivet (P1) (V) — krafter, dragning, komposanter
- 7.S Sammanfattning

### Kapitel 8: Sannolikhet och statistik
- 8.1 Sannolikhet och utfallsrum (V)
- 8.2 Träddiagram, beroende och oberoende händelser (S1) (V)
- 8.3 Komplementhändelse, spel och risk (S1) (V)
- 8.4 Tolka och granska tabeller och diagram (L2) (V) — med lägesmått
- 8.5 Undersökningar: urval, felkällor, felmarginal och signifikans (S2) (V)
- 8.6 Korrelation och kausalitet (S2) (V)
- 8.S Sammanfattning

**Täckningskontroll:** P1 (1.5, 4.1, 4.6, 6.4, 7.3–7.7), P2 (1.3, 2.4),
P3 (3.1, 3.7), P4 (2.1–2.4), P5 (2.5), A1 (3.1–3.3), A2 (6.2), A3 (6.3),
A4 (6.5), A5 (3.4–3.5), A6 (6.6), A7 (4.3, 6.6), S1 (8.2–8.3), S2
(8.5–8.6), D1 (5.4), D2 (1.8, 5.4), L1 (3.8), L2 (3.6, 5.1, 5.5, 6.7,
8.4), L3 (6.5, 6.7), L4 (2.6). Alla punkter täckta.

## 4. Etapper

En etapp är lagom för en session. Varje etapp slutar med verifierare,
skärmdumpsgranskning, commit och push till main (kursen är dold, så inget
syns för besökarna förrän lanseringen).

| Etapp | Innehåll |
|---|---|
| 0 | Förarbete: ämnesplan, NP-analys, denna plan. |
| 1 | **Infrastruktur.** Kursen `ma1a` i katalogen (dold), `MA1A_ALIAS`, `data/program-1a.js`, programväljaren i `katalog.html`/`avsnitt.html`/presentationsläget, `::: variant` i renderarna och `data/teori/build.js`, `varianter` i övningsvyn, parametriserade pennscener, `verify-varianter.js` och utvidgning av de andra verifierarna. Testas med ett litet provavsnitt. |
| 2 | **Pilotavsnitt 4.3 Förändringsfaktor**, helt färdigt: teori, 3 exempel varav 2 med tolv varianter och pennscen, 21 övningar (tillämpningarna med varianter), exit tickets, sammanfattning. **Användaren granskar upplägget innan resten byggs.** Mät hur mycket en sådan etapp kostar och justera etappstorleken nedan. |
| 3a | Kapitel 4 Procent: 4.1 och 4.2 |
| 3b | Kapitel 4 Procent: 4.4, 4.5, 4.6 och 4.S |
| 4a | Kapitel 5 Privatekonomi: 5.1, 5.2 och 5.3 |
| 4b | Kapitel 5 Privatekonomi: 5.4, 5.5 och 5.S |
| 5 | Kapitel 1 Tal och beräkningar (del 1: 1.1–1.4) |
| 6 | Kapitel 1 (del 2: 1.5–1.S) |
| 7a | Kapitel 2 Mätning och enheter (del 1: 2.1–2.3) |
| 7b | Kapitel 2 Mätning och enheter (del 2: 2.4–2.6 och 2.S) |
| 8 | Kapitel 3 Formler och ekvationer (del 1: 3.1–3.4) |
| 9 | Kapitel 3 (del 2: 3.5–3.S) |
| 10 | Kapitel 6 Funktioner och modeller (del 1: 6.1–6.4) |
| 11 | Kapitel 6 (del 2: 6.5–6.S) |
| 12 | Kapitel 7 Geometri (del 1: 7.1–7.4) |
| 13 | Kapitel 7 (del 2: 7.5–7.S) |
| 14a | Kapitel 8 Sannolikhet och statistik (del 1: 8.1–8.3) |
| 14b | Kapitel 8 (del 2: 8.4–8.6 och 8.S) |
| 15 | **NP Ma 1a VT 2022** digitaliserat i `data/np/` med pennlösningar (sedan ht16 och vt17 i egna etapper vid behov). |
| 16 | **Lansering:** ta bort `dold`, Ämne-menyn på alla sidor, nivåknapp på startsidan, sökrutan, sitemap och delningssidor (`KURSKOD` i `data/build-nyheter-og.js`), sammanfattningar.html, övningsblad, Slumpa uppgifter, repetitionspaket, välkomstmejlet (pausa automationen i EmailOctopus), UPDATES-rad och CLAUDE.md-avsnitt om 1a och programvarianterna. |

Procent och privatekonomi kommer först efter piloten eftersom de är NP:s
största områden och där programvarianterna gör mest nytta. Ordningen
kapitel 1–3 därefter går att byta om användaren vill.

### Arbetsgång i varje innehållsetapp

1. Läs denna plan, `np-analys.md` (avsnitt 5) och motsvarande 1c-avsnitt
   som inspiration (kopiera inte nivån rakt av).
2. Skriv md-filerna, `node data/teori/build.js`.
3. Pennscenerna (parametriserade för variantexemplen),
   `node .claude/verify-handskrift.js`.
4. Övningarna (7 + 7 + 7, flervalen blandade, `hjalpmedel`, `id`,
   varianter för tillämpningarna) och exit tickets.
5. Verifierare: `verify-varianter`, `verify-rakning`, `verify-svar`,
   `verify-ovningar-flerval`, `verify-exittickets`, `verify-hjalpmedel`,
   `verify-brak`, `verify-matte-radbrytning`, `verify-sprak <filer>`,
   `verify-figur-bounds`, `verify-sammanfattning`, `verify-formelklipp`.
6. Skärmdumpsgranskning på 1290×730 och 390 px, minst två program.
7. Uppdatera statustabellen nedan, committa och pusha till main.

## 5. Beslut (användaren godkände förslagen 2026-12-05)

1. En neutral grundvariant visas tills eleven valt program; eleven
   tvingas inte välja först.
2. Talen får skilja sig mellan programmen, men uträkningen är densamma.
3. Kursen ligger dold (bara direktlänk) tills hela kursen är klar.
4. Piloten görs i procent (4.3 Förändringsfaktor), sedan resten av
   kapitel 4 och kapitel 5, därefter kapitel 1–3 och 6–8.
5. (Efter etapp 1) Programväxeln finns på båda ställena: raden överst i
   kursen OCH en växel vid varje uppgift med varianter, så att en lärare
   snabbt kan jämföra varianterna. Grundvarianten heter "Inget program"
   (inte "Vardag": den är inte knuten till något program, men behöver inte
   vara vardaglig).

## 6. Status

| Etapp | Status | Datum | Commit / kommentar |
|---|---|---|---|
| 0 | Klar | 2026-12-05 | ämnesplan, NP-analys, plan |
| 1 | Klar | 2026-12-05 | bc79f42a: infrastruktur + provavsnitt ma1a-4.3 (exempel 1 i 13 varianter, 2 övningar varav 1 med varianter, 2 exit tickets) |
| 2 | Klar, väntar på användarens granskning | 2026-12-05 | ma1a-4.3: 3 exempel (1 ökning och 2 minskning med 13 varianter och pennscen, 3 faktor → procent utan variant), ruta "Förändringsfaktorn ur två värden", 21 övningar (11 med 13 varianter), 4 exit tickets, sammanfattning med 4 kort. En hel session räckte för ett avsnitt; behåll etappstorlekarna men räkna med att kapitel med 6 avsnitt kan behöva delas i två. |
| 3a | Klar | 2026-12-06 | Användaren godkände piloten 2026-12-06. 4.1 (4 exempel, varav 3 med 13 varianter och pennscen) och 4.2 (3 exempel, varav 2 med varianter), 21 + 21 övningar (8 + 4 med varianter), 4 + 4 exit tickets, sammanfattningar. Två avsnitt i en session gick bra när generatormönstret återanvändes. |
| 3b | Klar | 2026-12-06 | 4.4 Moms, rabatt och påslag (4 exempel, varav 3 med 13 varianter), 4.5 Förändringar i flera steg och tillbaka till ursprunget (3 exempel, varav 2 med varianter), 4.6 Index och KPI (3 exempel, varav 2 med varianter; KPI 1980 = 100 ur SCB:s fastställda årsmedel, tabellen slutar 2025 eftersom SCB bytte basår till 2020 från 2026), 21 + 21 + 21 övningar (8 + 6 + 5 med varianter), 4 + 4 + 4 exit tickets, kapitelsammanfattning 4.S i ma1c-3.S:s form. Kvar att laga sajtbrett: rubrikord som "Sammanfattning" och "Förändringsfaktor" klipps på 390 px (gäller även 1c). |
| 4a | Klar | 2026-12-06 | Etapp 4 delades i 4a och 4b (fem avsnitt plus sammanfattning är för mycket för en session). 5.1 Lön, skatt och budget (3 exempel, varav 2 med 13 varianter: timlön till nettolön, lön med OB-tillägg/övertid/beredskap/provision; budget utan variant), 5.2 Sparande och ränta på ränta (3 exempel, varav 2 med varianter: pengarna växer, spara till ett mål), 5.3 Lån, ränta och amortering (3 exempel, varav 2 med varianter: första månaden vid rak amortering, skulden och månadskostnaden några år senare; räntehöjning utan variant), 21 + 21 + 21 övningar (5 + 3 + 3 med varianter), 4 + 4 + 4 exit tickets. Pennans '^' gäller ett tecken: skriv 1,07^1^0 (hjälparen `upph(n)` i data/ma1a-penna.js). |
| 4b | Klar | 2026-12-06 | 5.4 Ränta och amortering i kalkylprogram (3 exempel, varav 2 med 13 varianter: formlerna i lånetabellen, en sparplan; låst cell med dollartecken utan variant; kalkylbladsscenen `ma1a-lan` med Ellas billån månad för månad; pennan fick glyfen $), 5.5 Avbetalning, sms-lån och effektiv ränta (3 exempel, varav 2 med varianter: dela upp betalningen, två lån att välja mellan; sms-lånet som lånas om utan variant), 23 + 22 övningar (5 + 3 med varianter), 4 + 4 exit tickets, 5.S Sammanfattning för hela kapitel 5. |
| 5 | Klar | 2026-12-06 | 1.1 Positionssystemet och tal i decimalform (3 exempel, varav 2 med 13 varianter: pris per styck, multiplicera decimaltal), 1.2 Negativa tal och prioriteringsregler (3 exempel utan varianter: temperatur, räkna med negativa tal, prioriteringsregler), 1.3 Avrundning, överslag och rimlighet (3 exempel, varav 2 med varianter: överslag, rimlighetsbedömning), 1.4 Bråk i vardag och arbete (3 exempel, varav 2 med varianter: bråkdel av en mängd, tid i bråkform), 21 + 21 + 21 + 21 övningar (3 + 0 + 2 + 2 med varianter), 4 + 4 + 4 + 4 exit tickets, sammanfattningar. `verify-rakning.js` känner nu igen överslag (≈ med lika många tal och högst två värdesiffror i högerledet) och har Saras medvetna fel i 1.4 som undantag. |
| 6 | Klar | 2026-12-07 | 1.5 Förhållande och blandningar (3 exempel, varav 2 med 13 varianter: dela upp en blandning, den ena delen är känd; förkorta och läsa ett förhållande utan variant), 1.6 Potenser och tiopotenser (3 exempel utan varianter: potenser, tiopotenser, tankens volym med räknare), 1.7 Prefix och stora och små tal (3 exempel, varav 1 med varianter: byta prefix; grundpotensform och Sveriges elanvändning utan variant), 21 + 21 + 21 övningar (2 + 0 + 1 med varianter), 4 + 4 + 4 exit tickets, 1.S Sammanfattning för hela kapitel 1. 1.8 är aliaset ma1c-1.11 sedan etapp 1. Generatorerna från etapp 5 låg kvar i en gammal scratchpad (sök efter gen1*.js under Temp\claude) och återanvändes. |
| 7a | Klar | 2026-12-07 | 2.1 Längd, massa och tid (3 exempel, varav 2 med 13 varianter: arbetstiden i decimalform till tidrapporten, mått i olika enheter som adderas; byt enhet utan variant), 2.2 Area- och volymenheter (3 exempel, varav 1 med varianter: hur mycket ett rätblock rymmer i liter eller kubikmeter; byt enhet och fält i hektar utan variant), 2.3 Sammansatta enheter (4 exempel, varav 2 med varianter: jämförpris för två förpackningar och restid i timmar och minuter; km/h och m/s samt bensinförbrukning utan variant), 21 + 21 + 21 övningar (2 + 1 + 1 med varianter), 4 + 4 + 4 exit tickets. verify-rakning.js räknar nu exponenten i m^2 och dm^3 till enheten (förut upphöjdes talet framför). |
| 7b | Klar | 2026-12-07 | 2.4 Mäta, mätverktyg och mätosäkerhet (3 exempel, varav 1 med 13 varianter: inom toleransen? med verkliga toleranser som däcktryck, läkemedelskyl 2–8 °C, eluttag 230 V ± 23 V; avrundade mätvärden och mått som läggs ihop utan variant), 2.5 Tumregler, tabeller, manualer och mallar (3 exempel, varav 1 med varianter: tumregel eller manual ger åtgången och antalet förpackningar avrundas uppåt; frakttabell och stegregeln 1:4 utan variant), 2.6 Mått och tal genom historien (3 exempel utan varianter: tum till cm, ett rum i alnar, romerska siffror), 21 + 21 + 21 övningar (1 + 1 + 0 med varianter), 4 + 4 + 4 exit tickets, 2.S Sammanfattning för hela kapitel 2. Pennans minustecken skrivs '-' (operatorn får luft), inte U+2212. |
| 8 | Klar | 2026-12-07 | 3.1 Formler i arbetslivet: sätta in värden (3 exempel, varav 1 med 13 varianter: en formel med fast del plus pris per enhet, till exempel elektrikerns framkörning och timpris, provisionslön, ställtid och cykeltid, vätskebehov för barn; Fahrenheit med negativa tal och hyrbil med två variabler utan variant), 3.2 Teckna och förenkla uttryck, 3.3 Parenteser och faktorisering (med areafigur för 3(x + 4)), 3.4 Ekvationslösningens grunder (pennscenerna i båda redovisningslägena), alla utan varianter. 21 + 21 + 21 + 21 övningar (3 + 0 + 0 + 0 med varianter), 4 + 4 + 4 + 4 exit tickets. verify-handskrift kräver nu att alla rader i en pennscen börjar på padL, även fortsättningsrader med =. |
| 9 | Klar | 2026-12-07 | 3.5 Ekvationer med parenteser och variabler i båda led (3 exempel utan varianter, pennscenerna i båda redovisningslägena), 3.6 Problemlösning med ekvationer (3 exempel, varav 2 med 13 varianter: en faktura med fast avgift plus pris per enhet och två erbjudanden som kostar lika mycket, till exempel elavtal, konferenspaket och vikarieavtal; hagen med figur utan variant), 3.7 Lösa ut en variabel ur en formel (3 exempel, varav 1 med varianter: lösa ut och räkna, till exempel provision och effekt), 3.8 Mönster och generella samband (3 exempel, varav 1 med varianter: prislista i en tabell som blir en formel; tändsticksmönster och visa att-uppgift utan variant) samt kapitelsammanfattningen 3.S. 21 + 21 + 21 + 21 övningar (0 + 2 + 1 + 1 med varianter), 4 + 4 + 4 + 4 + 4 exit tickets. Teknik: en ekvation som inte ryms skrivs skalad (sc = min(1, 420/bredd)) i stället för att brytas; ekvationsscener börjar på y = 250 med första tanken överst, så att inget bläck hamnar i inställningsrutans mobilzon; tabeller i pennan mäter kolumnbredden ur innehållet (k3tabell). Rättade också ett språkfel i en exit ticket i 4.2 (gånger mindre). |
| 10 | Klar | 2026-12-07 | 6.1 Koordinatsystem och att tolka grafer (3 exempel, varav 1 med 13 varianter: en styckvis rät graf från yrket som läses av i båda riktningarna, med en vågrät del att tolka, till exempel betongpumpning, laddning av elbil och ett dropp; koordinater och välj rätt graf utan variant), 6.2 Vad är en funktion? (3 exempel, varav 1 med varianter: formel ur grundavgift plus pris per enhet, värdetabell och graf; är y en funktion av x och temperaturtabell utan variant), 6.3 Funktionsvärden och grafisk lösning (3 exempel, varav 1 med varianter: läs av f(a) och lös f(x) = b i en kullformad graf, till exempel besökare i ett badhus, solcellseffekt och en pumps verkningsgrad; f(x) = 4x − 3 och lokalhyran K(x) i båda redovisningslägena), 6.4 Proportionalitet (3 exempel, varav 1 med varianter: k ur ett känt par, formel och nytt värde, till exempel fix per kvadratmeter, diesel per km och dos per kilogram; ::: graf för y = kx). 21 + 21 + 21 + 21 övningar (1 + 1 + 1 + 1 med varianter), 4 + 4 + 4 + 4 exit tickets. Teknik: graferna i pennan ritas med mkAxes på papperets rutnät (ett skalsteg per ruta), given graf förritad, styckvis räta grafer dras som raka delar med rule() (curve() rundar av hörnen), enheten skrivs under x-axelns pilspets och efter y-axelns beteckning, grafer som eleven ritar dras i blått med linjal. |
| 11 | Klar | 2026-12-08 | 6.5 Linjära funktioner: fast och rörlig kostnad (3 exempel, varav 2 med 13 varianter: k, m och formel ur två värden från yrket, till exempel arvode per hektar, och en linjär minskning där eleven räknar ut när något tar slut; läs av k och m i en graf utan variant; ::: graf för y = kx + m med trappsteget), 6.6 Exponentialfunktioner (3 exempel, varav 1 med varianter: modell y = C · a^x, värde efter n år och prövning när en gräns passeras, till exempel ett hus värde och en maskins värdeminskning; skriv en formel och tolka förändringsfaktorn utan variant; ::: graf för y = C · a^x), 6.7 Linjär eller exponentiell modell? (3 exempel, varav 1 med varianter: lika mycket mot samma procent, där den linjära leder först och den exponentiella går förbi, till exempel löner och prognoser; skillnader och kvoter i en tabell; två sätt att minska utsläpp, hållbarhet), 6.S kapitelsammanfattning. 21 + 21 + 21 övningar (2 + 1 + 1 med varianter), 4 + 4 + 4 exit tickets. Teknik: rader som inte ryms delas i två och fortsätter vid vänsterkanten, tusentalsmellanrum även i fyrsiffriga axeltal. |
| 12 | Klar | 2026-12-09 | 7.1 Omkrets och area (3 exempel, varav 1 med 13 varianter: en L-formad yta från yrket som delas i två rektanglar, och arean gånger det som går åt per kvadratmeter, till exempel laminat, konstgräs, plåt och tid för att torka ett golv; rektangel och triangel samt en rund rabatt utan variant), 7.2 Volym och begränsningsarea (3 exempel, varav 1 med varianter: en cylinders volym i liter eller milliliter, till exempel plintrör, varmvattenberedare, syrgastub och vatten i ett rör; kon och klot samt en låda utan lock som ska målas utan variant), 7.3 Vinklar (3 exempel, varav 1 med varianter: ett varv delat i lika delar, till exempel hjulbultar, trefas, flänshål och timvisaren mellan två doser; sidovinklar och vertikalvinklar samt vinkelsumman i triangel och fyrhörning utan variant), 7.4 Skala och likformighet (3 exempel, varav 1 med varianter: från ritning eller karta till verkligheten och tillbaka, till exempel planritning 1 : 50, orienteringskarta och en detaljritning; skuggan och trädet samt areaskalan vid en förstoring utan variant). 21 + 21 + 21 + 21 övningar (1 + 1 + 1 + 1 med varianter), 4 + 4 + 4 + 4 exit tickets. Teknik: ytenheter i löptext skrivs som KaTeX (aldrig m² som Unicode), vinkelbågar räknas ur hörnet med lika vinklar markerade med streck, uppgifternas figurer ritas inte av i pennan. |
| 13 | Klar | 2026-12-09 | 7.5 Pythagoras sats (3 exempel, varav 1 med 13 varianter: en sned sida i yrket, hypotenusa eller katet, till exempel stege, stag, ramp, diagonal i en husgrund och tv-skärmens diagonal; två okända sidor och kontrollen av ett rätt hörn utan variant), 7.6 Trigonometri i rätvinkliga trianglar (3 exempel, varav 1 med varianter: lutningen i grader med tangens och en jämförelse med ett krav, till exempel rullstolsramp, takvinkel, solpanel, transportband och fallet i ett avloppsrör; en sida och en vinkel samt stegen mot väggen utan variant), 7.7 Vektorer i arbetslivet (3 exempel, varav 1 med varianter: en sned dragkraft delad i komposanter, till exempel resväska, pulka, pallyftare och häst som drar en stock; krafter längs en linje och två krafter i rät vinkel utan variant), 7.S kapitelsammanfattning. 21 + 21 + 21 övningar (1 + 1 + 1 med varianter), 4 + 4 + 4 exit tickets. Teknik: vinkeln heter α, sidformlerna skrivs som omskrivna formler (motstående katet = hypotenusa · sin α) så att ingen ekvation behöver lösas i båda led, roten tas som en positiv längd, kraftpilar i skala med resultanten streckad. |
| 14a | Klar | 2026-12-09 | Etapp 14 delades i 14a och 14b. 8.1 Sannolikhet och utfallsrum (3 exempel, varav 1 med 13 varianter: sannolikhet ur erfarenhet och väntat antal, till exempel trasiga plattor, uteblivna gäster, returer, groningsprov och biverkningar; tärning och godispåse samt två tärningar med utfallsrummet som tabell utan variant), 8.2 Träddiagram, beroende och oberoende händelser (3 exempel, varav 1 med varianter: två oberoende steg i ett träddiagram, båda lyckas och båda misslyckas, till exempel två torra dagar för en gjutning, sensor och siren, två maskiner i en linje och två frön; två slantar och batterier utan återläggning utan variant), 8.3 Komplementhändelse, spel och risk (3 exempel, varav 1 med varianter: minst en gång med komplementet, till exempel no-show bland bokningar, fel i en leverans, reservaggregat och regn under ett målningsjobb; vänd på frågan och lotteriets återbetalning utan variant). 21 + 21 + 21 övningar (1 + 1 + 1 med varianter), 4 + 4 + 4 exit tickets. Teknik: träddiagram i pennan med `k8trad` och i SVG med `trad()` (scratchpadens k8.js), grenetiketterna läggs vinkelrätt ut från grenen så att de aldrig hamnar på linjen; svarsrader med bråk stryks under nedanför nämnaren (y + 0,7 · F i `underline`). |
| 14b | Klar | 2026-12-09 | 8.4 Tolka och granska tabeller och diagram (3 exempel, varav 1 med 13 varianter: ett avvikande värde och vilket lägesmått som beskriver det typiska, till exempel arbetstider, kundbesök och lönelistor; lägesmått i en tabell och en avhuggen axel utan variant), 8.5 Undersökningar och felmarginal (3 exempel, varav 1 med varianter: andel, felmarginal och intervall ur en enkät bland kunder, patienter eller kollegor; felkällor och signifikans utan variant), 8.6 Samband och orsak (3 exempel, varav 1 med varianter: trendlinje i ett punktdiagram, prognos och om sambandet är ett orsakssamband; glass och drunkning samt brandmän som skensamband utan variant), samt sammanfattningen 8.S. 21 + 21 + 21 övningar (1 + 1 + 1 med varianter), 4 + 4 + 4 exit tickets. Teknik: stapeldiagram och punktdiagram med `stapel()`/`spridning()` i scratchpadens k9.js. |
| 15 | Klar | 2026-12-09 | NP Ma 1a VT 2022 i `data/np/ma1a-vt2022.js`: 31 uppgifter, härledda ur Ma 1c och Ma 1b VT 2022 där uppgifterna är desamma (KARTA, lånade pennscener), 14 egna uppgifter med egna textlösningar och pennscener i `ma1a-vt2022-penna.js`, figurer ur `.claude/np-figs/gen-ma1a-vt2022.js`. Koch-snöflingan (17) och Alis odling (20) saknar 1c:s sista deluppgift; scenerna registreras med flaggor sist i `ma1c-vt2022-penna.js`. Pennlösning till 30 av 30 öppna uppgifter (12 är sekretessbelagd). **Provet är dolt** (`dold: true` i `data/np/index.js`) tills etapp 16. |
| 16 | Klar | 2026-12-09 | Kursen och NP Ma 1a VT 2022 är inte längre dolda. Nivå 1a i Ämne-menyn på 132 sidor, en rad för a-spåret på startsidan, kurskoden ma1a i sökrutan, sitemapen (61 nya delningssidor i katalog/dela/), provsidan, övningsbladssidan, Slumpa uppgifter (a-spåret) och uppgiftsbanken (MA1A_ALIAS), rad i UPDATES, om-sidan, välkomstmejlets källfil och ett avsnitt i CLAUDE.md. Repetitionspaket finns bara för fysiken, och `avsnitt.html` tar bara emot fysikens id:n, så där behövdes inget. |
