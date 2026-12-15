# Matematik nivå 2a: arbetsplan

Startad 2026-12-13. Den här filen är styrdokumentet för hela bygget och ska
gå att ta upp i en ny session utan förkunskaper. **Läs den först, arbeta på
nästa ej avklarade etapp, och bocka av i statustabellen sist i filen när en
etapp är klar** (med datum och commit). **Mejla användaren när en etapp är
klar** (Gmail send_message till den privata adressen): vad som byggts,
siffror (exempel, övningar, exit tickets), commit, direktlänk och nästa
etapp.

**Så startar en ny session ("fortsätt med 2a"):** den delade katalogen
`C:\claude\Fysiklabbet` står ofta på en annan gren med många andra
sessioners ändringar. Arbeta därför i en egen worktree från main:
`git fetch origin` och sedan `git worktree add C:/claude/wt-ma2a-etappN -b
ma2a-etappN origin/main`. Läs den här filen **i worktreen** (mains version
gäller). Committa i worktreen, lägg commiten ovanpå origin/main och pusha
till main när etappen är klar (kursen är dold tills lanseringen).
Webbläsartester mot en egen server på en ledig port (kontrollera med
`netstat -ano | grep :8011` först).

Underlag i samma mapp:
- `amnesplan.md`: Skolverkets centrala innehåll för nivå 2a med koder
  (P1–P2, A1–A8, S1–S2, G1, D1, L1–L3) och en jämförelse med 2b och 2c.
- `np-analys.md`: analys av alla 13 frisläppta NP i Ma 2a (ht12–vt18,
  vt22) med jämförelse mot 2b, 2c och 1a. **Läs rekommendationerna före
  varje etapp som skriver övningar.**
- **Ma 1a-bygget är förebilden.** `.claude/ma1a/PLAN.md` beskriver
  programvarianterna, tekniken ("Så blev tekniken"), generatormönstret och
  alla fällor som redan kostat tid. Läs dess avsnitt 2 innan etapp 1.

## 1. Grundbeslut

- **Kurskod `ma2a`**, kursnamn `Matematik nivå 2a`, i ämnet Matematik i
  `data/katalog.js`, direkt efter 1a-spåret som nästa nivå för
  yrkesprogrammen. Id:n `ma2a-<kap>.<avsnitt>`, filer
  `data/teori/ma2a-*.md`, övningar och exit tickets under samma id.
- **Egen kurs med programvarianter, som 1a.** 2a läses på samma tolv
  yrkesprogram som 1a, och ämnesplanen har samma yrkesrubrik. Varje
  tillämpningsuppgift får en variant per program, med samma regler som i
  1a (avsnitt 2 i `.claude/ma1a/PLAN.md`): samma matematik och svårighet,
  realistiskt i yrket, bara frågor som yrket faktiskt ställer, fristående
  uppgifter.
- **Programvalet är gemensamt för 1a och 2a.** En elev som valt Bygg i 1a
  ska se byggvarianten i 2a utan att välja igen (samma
  `localStorage`-nyckel, samma `?program=`). `data/program-1a.js` görs
  kursoberoende i etapp 1 i stället för att kopieras.
- **Inte härledd ur 2c, men 2c är inspiration.** 2c:s avsnitt om
  ekvationssystem, kvadreringsreglerna, *pq*-formeln, andragradsfunktioner
  och statistik täcker mycket av samma stoff, men nivån och sammanhangen
  är andra: 2a-eleven ska få fler mellansteg, konkreta tal och
  yrkesnära modeller. Ett avsnitt delas via alias (`MA2A_ALIAS`, samma
  regler som `MA1A_ALIAS`) bara när det saknar tillämpningar och passar
  nivån rakt av; prövas avsnitt för avsnitt (kandidat: inget i dag).
- **Mycket utan räknare.** Delprov B och C (utan digitala verktyg) ger mer
  än hälften av provpoängen i 2a, så en stor del av övningarna ska ha
  `hjalpmedel: 'utan'` med tal som går att räkna i huvudet:
  andragradsekvationer med heltalsrötter, ekvationssystem, förenkling,
  exakta potensekvationer, avläsning i grafer och exponentialekvationer
  med en ritad graf. Se `np-analys.md` avsnitt 5.
- **Inte med, trots att proven eller 1a hade det:** logik (implikation och
  ekvivalens) prövades i Gy11-proven men finns inte i Gy25-planen för 2a;
  trigonometri, vektorer och sannolikhet prövas aldrig i 2a-proven.
- **Ingen logaritm.** Exponentialekvationer löses digitalt (grafiskt,
  prövning, ekvationslösare), och potensekvationer med rötter och
  rationella exponenter. Inga regressionsavsnitt, inga bevis av
  geometriska satser utöver motiveringen av Pythagoras sats och av
  kvadrerings- och konjugatreglerna.
- **Nivån kalibreras mot NP Ma 2a**: Grund ska klaras av en
  yrkesprogramselev (ett eller två steg, tydlig fråga), Mellan och
  Avancerad mot C- och A-uppgifterna i proven. Minst 7 + 7 + 7 övningar
  per avsnitt.
- Alla husets regler gäller fullt ut: pennlösning till varje exempel (båda
  redovisningslägena i ekvationsscener), hjälpmedelsmarkering,
  `::: sammanfattning` sist, `Svar:` efter varje deluppgift, `::: graf` i
  avsnitt där parametrar formar en graf, typografi och verifierare.
  Engelska och norska görs inte.

## 2. Programvarianter

Samma tolv program och samma grundvariant ("Inget program") som i 1a.
Tekniken finns redan (`::: variant`, `varianter` i övningarna,
parametriserade pennscener i en egen fil, `verify-varianter.js`). Etapp 1
gör den kursoberoende:

- `data/program-1a.js` filtrerar i dag bara `ma1a-*`. Den ska ta emot en
  lista med kurskoder (`ma1a`, `ma2a`), och programraden i kursvyn visas
  för båda kurserna.
- Pennscenerna för 2a bor i `data/ma2a-penna.js` (samma mönster som
  `data/ma1a-penna.js`), laddad efter handskrift.js i katalog.html och
  avsnitt.html.
- Verifierarna som i dag letar efter `ma1a` (verify-varianter,
  verify-exittickets för dolda kurser, verify-handskrift för `variant:`)
  ska även se `ma2a`.

Vilka avsnitt som får varianter står med (V) i kapitellistan. I 2a är
andelen rent algebraiska avsnitt större än i 1a, så räkna med varianter i
ungefär hälften av avsnitten, oftast ett eller två exempel per avsnitt.

## 3. Kursens upplägg

Sex kapitel, 37 avsnitt plus sammanfattningar. Ordningen följer läroboksbilden i stora
drag (algebra → räta linjer och ekvationssystem → funktioner → potenser →
statistik → geometri), men potenser och exponentialekvationer har brutits
ut till ett eget kapitel eftersom ämnesplanen lyfter dem i tre punkter (A3,
A4, A5). Ändra här först och sedan i koden.

Inom parentes: täckta punkter ur ämnesplanen. (V) = avsnittet har
tillämpningsexempel med programvarianter.

### Kapitel 1: Algebra och andragradsekvationer
- 1.1 Uttryck, ekvationer och formler i arbetslivet (repetition av 1a, P1) (V)
- 1.2 Kvadreringsreglerna (A6), med areafigur som motivering
- 1.3 Konjugatregeln (A6), med motivering
- 1.4 Faktorisering (A6, A8)
- 1.5 Ekvationer av typen *x*² = *a* (A8) (V)
- 1.6 Nollproduktmetoden (A8)
- 1.7 *pq*-formeln (A8)
- 1.8 Problemlösning med andragradsekvationer (A8, L1) (V), bland annat inramning, dike och rektangel med given area
- 1.9 Mönster och generella resonemang med algebra (A6, L1): uttryck för figur *n*, tre tal i följd, varför konjugatregeln ger ett räknetrick
- 1.S Sammanfattning

### Kapitel 2: Räta linjer och ekvationssystem
- 2.1 Linjära samband i arbetslivet: tabell, graf och formel (repetition, P1) (V)
- 2.2 Räta linjens ekvation, lutningen *k* och parallella linjer (A1)
- 2.3 Bestämma en linjär funktion ur två punkter och anpassa en linje till mätpunkter (A1, L2) (V)
- 2.4 Grafisk lösning av ekvationssystem (A2, D1) (V)
- 2.5 Substitutionsmetoden (A2)
- 2.6 Additionsmetoden (A2)
- 2.7 Problemlösning med ekvationssystem (A2, L1) (V)
- 2.8 Företagsekonomi: kostnad, intäkt och nollpunkt (P1, L2) (V)
- 2.S Sammanfattning

### Kapitel 3: Andragradsfunktioner
- 3.1 Funktionsbegreppet: *f*(*x*), *f*(*a* + 1) ur graf, definitionsmängd och värdemängd (V)
- 3.2 Grafen till en andragradsfunktion: nollställen, symmetrilinje och extrempunkt (A7)
- 3.3 Största och minsta värde i tillämpningar: maxarea mot en mur, vinst som intäkt minus kostnad, en parabel ur bredd och höjd (A7, L2) (V)
- 3.4 Andragradsekvationer och funktioner med digitala verktyg (A8, D1) (V)
- 3.S Sammanfattning

### Kapitel 4: Potenser, potensfunktioner och exponentialekvationer
- 4.1 Potenslagarna, med motivering (A4)
- 4.2 Exponenten noll, negativa och rationella exponenter (A4)
- 4.3 Potensfunktioner (A3) (V)
- 4.4 Potensekvationer (A4) (V)
- 4.5 Exponentialfunktioner och förändringsfaktor (repetition, P1) (V)
- 4.6 Exponentialekvationer med digitala verktyg (A5, D1) (V)
- 4.7 Linjär, exponentiell eller potens: välja och granska modeller (L2, L1 hållbar utveckling) (V)
- 4.S Sammanfattning

### Kapitel 5: Statistik
- 5.1 Lägesmått och diagram (S1) (V)
- 5.2 Spridningsmått, percentiler och lådagram (S1) (V)
- 5.3 Standardavvikelse med digitala verktyg (S1, D1) (V)
- 5.4 Normalfördelning (S2) (V)
- 5.5 Granska statistik kritiskt (L1) (V)
- 5.S Sammanfattning

### Kapitel 6: Geometri och matematikens historia
- 6.1 Pythagoras sats och dess omvändning, med motivering (G1) (V)
- 6.2 Pythagoras sats i koordinatsystem: avståndsformeln och mittpunkten (G1)
- 6.3 Geometri som verktyg: area och volym som leder till ekvationer (P1) (V)
- 6.4 Matematikens historia: från babyloniska andragradsekvationer till koordinatsystemet (L3)
- 6.S Sammanfattning

**Täckningskontroll:** P1 (1.1, 2.1, 2.8, 4.5, 6.3), P2 (2.4, 3.4, 4.6,
5.3), A1 (2.2–2.3), A2 (2.4–2.7), A3 (4.3), A4 (4.1, 4.2, 4.4), A5 (4.6),
A6 (1.2–1.4, 1.9), A7 (3.2–3.3), A8 (1.4–1.8, 3.4), S1 (5.1–5.3), S2 (5.4), G1
(6.1–6.2), D1 (2.4, 3.4, 4.6, 5.3), L1 (1.8, 1.9, 2.7, 4.7, 5.5), L2 (2.3, 2.8, 3.3,
4.7), L3 (6.4). Alla punkter täckta.

## 4. Etapper

En etapp är lagom för en session (tre avsnitt, eller två plus en
sammanfattning). Varje etapp slutar med verifierare, skärmdumpsgranskning,
commit, push till main och ett mejl till användaren.

| Etapp | Innehåll |
|---|---|
| 0 | Förarbete: ämnesplan, NP-analys, denna plan. |
| 1 | **Infrastruktur och första avsnittet.** Kursen `ma2a` i katalogen (dold, alla avsnitt som "Kommer snart"), programvarianterna kursoberoende (`data/program-1a.js`, programraden, `data/ma2a-penna.js`, verifierarna), `MA2A_ALIAS`. Avsnitt 1.1 helt färdigt som prov på tekniken. |
| 2 | 1.2, 1.3, 1.4. **Användaren granskar nivån innan resten byggs.** |
| 3 | 1.5, 1.6, 1.7 |
| 4 | 1.8, 1.9 och 1.S |
| 5 | 2.1, 2.2, 2.3 |
| 6 | 2.4, 2.5, 2.6 |
| 7 | 2.7, 2.8 och 2.S |
| 8 | 3.1, 3.2, 3.3 |
| 9 | 3.4, 3.S och 4.1 |
| 10 | 4.2, 4.3, 4.4 |
| 11 | 4.5, 4.6, 4.7 |
| 12 | 4.S, 5.1, 5.2 |
| 13 | 5.3 och 5.4 |
| 14 | 5.5, 5.S och 6.1 |
| 15 | 6.2, 6.3, 6.4 och 6.S |
| 16 | **NP Ma 2a VT 2022** digitaliserat i `data/np/` med pennlösningar, delade uppgifter härledda ur 2b/2c där de är desamma (som `ma1a-vt2022`). Provet dolt till etapp 17. |
| 17 | **Lansering:** ta bort `dold`, nivå 2a i Ämne-menyn på alla sidor, a-spåret på startsidan, sökrutan (`courseCode`/`KURSKOD`), sitemap och delningssidor, sammanfattningar.html, övningsblad, Slumpa uppgifter och uppgiftsbanken, välkomstmejlet (pausa automationen i EmailOctopus), UPDATES-rad och CLAUDE.md-avsnitt. |

### Arbetsgång i varje innehållsetapp

1. Läs denna plan, `np-analys.md` (rekommendationerna) och motsvarande
   2c- eller 1c-avsnitt som inspiration (kopiera inte nivån rakt av).
2. Generatorskript i scratchpad (mönstret från 1a: `lib.js`, en
   generator per avsnitt som skriver md, pennscenernas tabeller, övningar
   och exit tickets ur samma tabeller, och ett inläggningsskript).
3. md-filerna, `node data/teori/build.js` (återställ de engelska
   bundle-filerna med `git checkout` före commit).
4. Pennscenerna, `node .claude/verify-handskrift.js`.
5. Övningar (7 + 7 + 7, flerval blandade, `hjalpmedel`, varianter för
   tillämpningarna) och exit tickets.
6. Verifierare: `verify-varianter`, `verify-rakning`, `verify-svar`,
   `verify-ovningar-flerval`, `verify-exittickets`, `verify-hjalpmedel`,
   `verify-brak`, `verify-matte-radbrytning`, `verify-sprak <filer>`,
   `verify-figur-bounds`, `verify-vinkelbagar`, `verify-kurvor`,
   `verify-sammanfattning`, `verify-formelklipp`, `verify-pres-inbaddning`.
7. Skärmdumpsgranskning på 1290×730 och 390 px, minst två program, båda
   redovisningslägena.
8. Statustabellen nedan, commit, push till main, mejl.

## 5. Beslut

Alla fyra godkända av användaren 2026-12-13 ("Ja, kör etapp 1").

1. Egen kurs med programvarianter (inte härledd ur 2c).
2. Programvalet delas med 1a.
3. Kursen dold tills hela kursen är klar.
4. Ordningen kapitel 1 → 6 som ovan.

## 6. Status

| Etapp | Status | Datum | Commit / kommentar |
|---|---|---|---|
| 0 | Klar | 2026-12-13 | ämnesplan, NP-analys, plan |
| 1 | Klar | 2026-12-13 | kursen dold i katalogen, programvarianter för 1a och 2a, ma2a-1.1 färdigt |
| 2 | Klar | 2026-12-13 | 1.2 kvadreringsreglerna (areafigur), 1.3 konjugatregeln, 1.4 faktorisering; användaren sa "kör etapp 3" utan ändringar |
| 3 | Klar | 2026-12-13 | 1.5 x² = a (13 programvarianter), 1.6 nollproduktmetoden, 1.7 pq-formeln |
| 4 | Klar | 2026-12-13 | 1.8 problemlösning (13 programvarianter), 1.9 mönster och generella resonemang, 1.S. Kapitel 1 klart |
| 5 | Klar | 2026-12-13 | 2.1 linjära samband (13 programvarianter), 2.2 räta linjens ekvation med ::: graf, 2.3 linjen ur två punkter (13 programvarianter) och anpassad linje |
| 6 | Klar | 2026-12-13 | 2.4 grafisk lösning (exempel 3 och två övningar i 13 programvarianter), 2.5 substitutionsmetoden, 2.6 additionsmetoden (rent algebraiska, inga varianter) |
| 7 | Klar | 2026-12-13 | 2.7 problemlösning med ekvationssystem (13 programvarianter), 2.8 kostnad, intäkt och nollpunkt (13 programvarianter), 2.S. Kapitel 2 klart |
| 8 | Klar | 2026-12-14 | 3.1 funktionsbegreppet (13 programvarianter), 3.2 parabelns nollställen, symmetrilinje och extrempunkt (med interaktiv graf), 3.3 största och minsta värde (13 programvarianter) |
| 9 | Klar | 2026-12-14 | 3.4 andragradsekvationer och funktioner med GeoGebra (vinst och pris i 13 programvarianter), 3.S kapitelsammanfattning, 4.1 potenslagarna med motivering. Kapitel 3 klart |
| 10 | Klar | 2026-12-14 | 4.2 exponenten noll, negativa och rationella exponenter (motiverade ur lagarna), 4.3 potensfunktioner med interaktiv graf, 4.4 potensekvationer exakt och med räknare (tillämpning i 13 programvarianter) |
| 11 | Klar | 2026-12-14 | 4.5 förändringsfaktor och exponentialfunktioner med interaktiv graf (modell i 13 programvarianter, förändringsfaktor ur två värden), 4.6 exponentialekvationer grafiskt, genom prövning och i GeoGebra (13 programvarianter), 4.7 välja och granska modeller (tabeller, två prognoser, orimlig modell) |
| 12 | Klar | 2026-12-14 | 4.S kapitelsammanfattning, 5.1 lägesmått och diagram (medelvärde eller median i 13 programvarianter, frekvenstabell), 5.2 spridningsmått, kvartiler, lådagram och percentiler (två lådagram jämförs, variantövning om kvartilavstånd). Kapitel 4 klart |
| 13 | Klar | 2026-12-14 | 5.3 standardavvikelse med GeoGebra och kalkylprogram (vem är jämnast? i 13 programvarianter, stickprov med s), 5.4 normalfördelning (procentsatserna i 13 programvarianter, sannolikhetskalkylatorn, två kurvor jämförs, Galtonbrädan) |
| 14 | Klar | 2026-12-15 | 5.5 Granska statistik kritiskt, 5.S Sammanfattning och 6.1 Pythagoras sats. 42 övningar, 8 exit tickets, 6 pennscener. Programvarianter i 5.5 exempel 2 (missvisande procent) och 6.1 exempel 2 (är hörnet rätt?). |
| 15 | Klar | 2026-12-15 | 6.2 Avstånd i koordinatsystem, 6.3 Geometri som leder till ekvationer, 6.4 Matematikens historia och 6.S. 63 övningar, 12 exit tickets, 9 pennscener. Programvarianter i 6.2 exempel 2 (avstånd på en ritning) och 6.3 exempel 2 (cylinderns diameter). |
| 16 | Klar | 2026-12-15 | NP Ma 2a VT 2022 i `data/np/ma2a-vt2022.js`: 28 uppgifter (55 p), 15 lånade ur Ma 2c och 2b VT 2022 med sina pennscener (KARTA), 13 egna (1, 3, 6, 9, 10, 11, 16, 18, 19, 22, 23, 26, 27) med egna textlösningar, pennscener i `ma2a-vt2022-penna.js` och figurer ur `.claude/np-figs/gen-ma2a-vt2022.js`. Uppgift 19 och 23 finns i 2b och 2c men löses där med logaritmer; här med skärningspunkt i GeoGebra. Länken i `frislappta.js` är inlagd. **Provet är dolt** (`dold: true` i `data/np/index.js`): ta bort raden i etapp 17. |
| 17 | Klar | 2026-12-15 | Lansering. Kursen och NP Ma 2a VT 2022 är inte längre dolda. Nivå 2a i Ämne-menyn på 133 sidor, rutan 2a i a-spåret på startsidan, sökrutan, sitemapen (43 nya delningssidor i katalog/dela/), provsidan, sammanfattningarna, övningsbladssidan, Slumpa uppgifter och uppgiftsbanken, rad i UPDATES, om-sidan, välkomstmejlets källfil och ett avsnitt i CLAUDE.md. Därmed är planens alla etapper klara. |

## 7. Så blev tekniken (etapp 1)

- `data/program-1a.js` har listan `KURSER = ['ma1a', 'ma2a']`; varianterna
  tillämpas på alla id som börjar med någon av dem. Programraden visas för
  båda kurserna i `katalog.html`, och valet (`localStorage.ma1aProgram`)
  delas.
- Pennscenerna ligger i `data/ma2a-penna.js` (laddas efter ma1a-penna.js i
  `katalog.html` och `avsnitt.html`). Genererade tabeller står mellan
  markörerna `GENERERADE TABELLER`, ett block per avsnitt.
- Avsnitten genereras i scratchpad (md, penntabell, övningar, exit tickets
  ur samma tabeller) och läggs in med ett skript som ersätter tidigare
  insättning av samma id. Övningar och exit tickets för 2a står sist i
  `data/ovningar.js` och `data/exittickets.js`.
- Verifierarna `verify-varianter`, `verify-handskrift` och
  `verify-exittickets` känner till 2a, och sedan etapp 2 även
  `verify-figur-bounds` (som fortfarande hoppar över 1a).
- Regelnoter (kvadreringsreglerna, konjugatregeln) skrivs med `medRegel`
  i `data/ma2a-penna.js`: noten ovanför raden, en not per klicksteg.
  Flervalens rätta svar placeras av generatorn på roterande plats.
