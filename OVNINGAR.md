# Övningar per avsnitt

Varje teori-avsnitt kan ha tillhörande övningar som visas under teori-texten
i katalogen. Övningarna lagras i `data/ovningar.js`:

```js
window.OVNINGAR = {
    'fy1-2.1': [
        { level: 1, question: '<markdown>', solution: '<markdown>' },
        ...
    ],
};
```

> **På sajten visas nivåerna som Grund, Mellan och Avancerad, utan siffra**
> (beslut 2026-11-09). Siffrorna och N1, N2, N3 nedan är interna.

## ⛔ En övning får aldrig vara en kopia av ett exempel

**Övningarna görs EFTER att eleven gått igenom teoriavsnittet, så de ska vara
nya uppgifter.** En övning som har samma situation, samma tal eller bara
byter ett namn eller en enhet jämfört med ett `::: exempel` i genomgången
testar ingenting: eleven kan skriva av exemplets lösning (användarkrav
2026-11-13: uppgift 3 och 4 i `fy1-4.8` var Agnes och Boel på inlines och
tågvagnarna på 10 och 15 ton, ordagrant ur exempel 1 och 2).

- Läs avsnittets exempel innan du skriver övningarna, och välj en annan
  situation, andra tal och gärna en annan obekant (sök en begynnelsehastighet
  i stället för sluthastigheten, en massa i stället för en kraft).
- Samma metod ska förstås övas, men i ett nytt sammanhang.
- Hittar du en kopia i en befintlig övning: byt ut den mot en ny uppgift.
- Nämn bara uppgifter i frågan som tillför något. En detalj som inte används
  i lösningen (en "studsmattedeltagare" som står på marken) förvirrar.


## Nivåer

- **Nivå 1** — Grund. Bara SI-omvandling och insättning i
  en formel (eventuellt efter omformning). Exempel: omvandla minuter → timmar
  och räkna $v = s/t$.
- **Nivå 2** — Mellan. Lösningen kräver kombination av två (eller
  flera) formler i flera steg. Inte alldeles för rätt fram.
- **Nivå 3** — Avancerad. Tre eller fler formler/koncept måste
  kombineras i längre kedjor, eller så krävs trigonometri/vinklar,
  ekvationssystem med två obekanta, algebraisk härledning av en formel,
  modelleringsantaganden, eller ett klassiskt fall där den "uppenbara"
  lösningsstrategin är fel (t.ex. sista sekunden av fritt fall, två
  rörelser som möts, sant medelvärde av kvadratiskt beroende).

Om en uppgift du tänkt klassa som N3 i praktiken bara kräver två formler i
tydlig följd (även om det "känns" lite trixigt), ska den vara N2 — N3 är
reserverat för uppgifter som *kvalitativt* sticker ut i komplexitet. Hellre
ingen N3 än en N3 som egentligen är en lätt N2.

## ⚠️ Vad gör en uppgift till Nivå 3 (LÄS DETTA — vanligt fel)

**Den vanligaste miss-kalibreringen är att skriva N3 som egentligen är N2.**
En *lång linjär kedja* av insättningar (räkna ut A, sätt in i B, sätt in i C,
svara) är **N2 — inte N3** oavsett hur många steg den har. "Tre formler i
följd" räcker INTE för N3.

En uppgift är Nivå 3 om den uppfyller **minst ett** av följande (verifierat
mot `Uppgifter/Fysik 1/Uppgifter Impuls 1 A-nivå Nivå 3.pdf`, ellära s. 346–347):

1. **Ekvationssystem / obekant som inte kan lösas direkt.** Två obekanta,
   andragradsekvation, eller en storhet som bara kan fås genom att ställa
   upp och lösa ekvationer (ej ren insättning). *Ex: känd summa + produkt
   av två resistanser → andragradsekvation.*
2. **Icke-uppenbar struktur som måste genomskådas först.** Bryggkoppling
   (potential mellan två spänningsdelares mittpunkter — serie/parallell-
   förenkling fungerar INTE), flerbatterislinga (två emf i samma slinga,
   Kirchhoffs spänningslag), nollpunkt (var blir kraften/fältet noll).
   *Ex 9101, 9104, 9105, 9106.*
3. **Klassisk fälla** där den naiva metoden ger fel svar. *Ex: en tråd som
   sträcks dubbelt så lång — arean halveras (volymen konstant) så R fyrdubblas;
   projektilrörelse i tvärfält; sista sekunden av fritt fall.*
4. **≥3 olika konceptområden kombineras** (inte tre formler ur *samma*
   område). *Ex 998: inre resistans + R=ρl/A + effekt + värme mcΔT. Ex:
   värmeelement → P=U²/R → E=Pt → mcΔT.*
5. **Resonemang / bevis / "visa att" / design utan färdig mall.** *Ex 9106
   "visa att ingen ström går genom motståndet" (balansvillkor), 9103 "koppla
   5 motstånd så att R_tot = 125 Ω", härledning av en formel.*
6. **Proportionalitets-/kvotresonemang där obekanta måste strykas.** Bilda
   kvot *innan* insättning så att gemensamma okända faktorer försvinner.
   *Ex: elektron vs proton genom samma spänning → v ∝ 1/√m; sten kastad med
   4v₀ → höjd (h ∝ v²).*

**Demoterings-testet:** Fråga "kan en elev lösa detta genom att identifiera
formlerna och sätta in i tur och ordning, utan att fundera på *strukturen*?"
Är svaret ja → det är N2. N3 ska kräva en *insikt* (genomskåda strukturen,
ställa upp ekvationssystem, se fällan, stryka obekanta) innan räkningen ens
kan börja.

**⚠️ Beräkningssvårighet räknas INTE som N3.** Eleverna har digitala
hjälpmedel (CAS/grafräknare), så det är *rutin* att logaritmera fram en
obekant ur en exponent, invertera en funktion, eller lösa en andragrads-
ekvation numeriskt. En uppgift vars enda svårighet är sådan räkning är **N2,
inte N3** — t.ex. "bestäm halveringstiden ur två aktiviteter" (lös ut
exponenten med log) är N2. Det som lyfter till N3 är den *konceptuella/
strukturella insikten som krävs för att ställa upp problemet*, inte hur
jobbig algebran/aritmetiken blir efteråt. (Andragradsekvationen i 7.7 är N3
för att *insikten* "summa + produkt → rötter till $x^2-Sx+P=0$" är poängen —
inte för att lösa ekvationen.) Genuint avancerat inom t.ex. kärnfysik är
flerstegs-korsdomän som *aktivitet → antal kärnor → vägbar massa* (via
Avogadro) eller dos-från-källa-beräkningar — inte att invertera
sönderfallslagen.

A-nivå-genrer i hela PDF:n: bryggkretsar och flerbatterikretsar, två obekanta,
trigonometrisk vektoruppdelning i 2D (x-led/y-led var för sig), nollpunkts-
problem, modellering/uppskattning ("hur många …"), härledningar, fällor.

## Kalibrering mot riktiga läromedel

Svårighetsnivåerna ska matcha riktiga läromedel:

1. **`Uppgifter/Fysik 1/`** — Impuls Fysik 1 uppgifter sorterade på
   E-, C- och A-nivå (★, ★★, ★★★). Konsultera när du är osäker på nivå.
   A-nivå-genrer: möte/inhämtnings-problem, två obekanta, trigonometriska
   vinklar, krångliga geometrier, modelleringsantaganden, "den sista
   sekunden"-fällor, härledningsuppgifter.
2. **`Kursprovsuppgifter/`** — frisläppta kursprov med poängsättning (E/C/A).
   "(2/1/0)" är E-nivå, "(0/2/1)" där A-poäng dominerar är A-nivå.

**Du får ALDRIG kopiera uppgifter** från dessa filer — de är
upphovsrättsskyddade. Inte ens "tydligt omformulerade" varianter av samma
scenario. PDF:erna är **endast** till för att avgöra svårighetsnivå — inte
för att leverera scenarier. Om PDF:n har en akvarie-uppgift ska *inte* din
handla om akvarium. Om PDF:n har en domkraft med $A_1 = 3{,}5\ \mathrm{cm^2}$
och $A_2 = 52\ \mathrm{cm^2}$, ska *inte* din ha snarlika areor.

Tänk: *vilka koncept testar PDF-uppgiften, och vilket helt annat scenario
kan testa samma koncept?* Vattentorn istället för akvarie, bromsok istället
för domkraft, isberg istället för båt. Konceptet är upphovsrättsfritt —
själva scenariot/inramningen är där risken finns både juridiskt och
pedagogiskt.

### Kalibrering Fysik 2 (`Uppgifter/Fysik 2/`)

Tre PDF:er — `Nivå 1.pdf` (★☆☆), `Nivå 2.pdf` (★★☆), `Nivå 3.pdf` (★★★) —
med exempel på respektive nivå för Fysik 2 (Impuls Fysik 2). **Grundprincipen
är densamma som för Fysik 1** (se "Vad gör en uppgift till Nivå 3" ovan):
N3 = konceptuell/strukturell insikt, INTE beräkningstyngd; digitala hjälpmedel
gör log/andragrad/inversering rutin. Men *genrerna* skiljer sig p.g.a.
innehållet. Konkretiserat för Fysik 2:

- **Nivå 1 (Grund):** En formel, direkt insättning (ev. efter omvandling eller
  omformning). T.ex. $\omega = 2\pi/T$, $F = mv^2/r$ (med km/h → m/s),
  $M = F\cdot l$, $v = f\lambda$, pendelns/fjäderns period, $I = P/A$,
  decibel ur formel, $\mathbb{E} = U/d$, $F = BIl$. Även ren begrepps-
  identifikation (centripetalkraftens riktning, "vilka påståenden stämmer").

- **Nivå 2 (Mellan):** 2–3 formler/steg i följd; inte självklart vilka. T.ex.
  centripetalacceleration på ekvatorn ($T \to \omega \to a$), kaströrelse
  "klarar han ravinen?" (jämför falltid och horisontell sträcka),
  momentjämvikt "välter plankan?", växelströmsreaktans + ström,
  fältsuperposition från två ledare, induktion ur flödesgraf,
  Stefan–Boltzmann-effekt, gitter-våglängder, doppler, svävning, stående
  våg i rör. **En *kort/standard* härledning är N2** (t.ex. visa att
  kastbanan är en parabel är ★★☆ i boken — inte ★★★).

- **Nivå 3 (Avancerad):** kräver en *insikt/struktur* innan räkningen. Fysik 2-genrer:
  - **Jämviktssystem med moment OCH kraft samtidigt:** stege mot vägg utan
    väggfriktion, bom/lykta i wire med vinkel, flaggstång (flera ekvationer).
  - **Kombinera ≥2 huvudprinciper:** gravitation + cirkelrörelse
    (geostationär satellit, "hur snabb rotation kastar av föremål"), energi +
    cirkeldynamik (pendel-maxvinkel innan tråd brister), accelererad laddning
    + cirkelbana (*e/m*-bestämning), hastighetsväljare + avböjning
    (masspektrometer → jonmassa).
  - **Kaströrelse med extra villkor:** nå precis över nätet/staketet, kast
    från höjd (andragradare i tiden), två kastvinklar med förklaring.
  - **Avläsa LUTNING/area på en KRÖKT graf:** flöde→inducerad spänning
    (lutning på krökt flödesgraf), RL-strömgraf, pendelns trådkraft-graf.
  - **Kvot-/proportionalitetsresonemang där obekanta stryks:** fjäder med ny
    massa *och* ny konstant *och* ny utdragning, motions-EMK ∝ falltid,
    kulstöt på månen.
  - **Flerlags-kedjor i modern fysik:** svartkropp (Wien + Stefan–Boltzmann +
    invers kvadrat / strålningsjämvikt), foton + utträdesarbete + de Broglie,
    parbildning + annihilation upprepad, röntgen + Bragg.
  - **Icke-triviala härledningar:** konisk pendels periodtid, banklutnings-
    vinkel, inducerad spänning som funktion av tiden.
  - **"Fälla"/insiktsvillkor:** svävningarnas återkomst (123 snabba = 122
    långsamma svängningar), maxvinkel innan brott.

  Nytt jämfört med Fysik 1: cirkelrörelse-*dynamik*, samtidig moment+kraft-
  jämvikt, fältkombinationer (masspektrometer, *e/m*), våginterferens-
  geometri och svartkropps-kedjor. Och: en kort härledning kan vara N2 i
  Fysik 2 (parabelbanan) — det är härledningens *komplexitet* som avgör.

## Antal per avsnitt

Riktlinje: **minst 7 Grund + 7 Mellan + 7 Avancerad** (användarbeslut
2026-11-15, tidigare 3 + 2 + 1). Det är ett golv, inte ett tak: fler
övningar är aldrig en nackdel (användarbeslut 2026-11-10). Undantag får
göras för enstaka mycket introducerande avsnitt som inte bär sju olika
uppgifter på en nivå.

- **Nivåerna kalibreras mot nationella prov och kursprov.** Grund
  motsvarar uppgifter som ger E-poäng, Mellan C-poäng och Avancerad
  A-poäng. Kalibreringen per kurs står i
  `.claude/ovningar-nya/kalibrering/<kurs>.md`. En Avancerad-uppgift får
  inte vara enkel: den ska kräva flera steg utan given väg, en generell
  lösning, modellering eller ett fullständigt resonemang.
- **Uppgifterna är egna.** Skriv aldrig av eller skriv lätt om uppgifter ur
  nationella prov, kursprov, läroböcker eller teorigenomgångens exempel.
- **Figurer, diagram och tabeller** läggs in där de gör uppgiften
  tydligare, ritade med samma omsorg som teorins figurer.
- **Verktyg för påfyllning:** skriv nya uppgifter som ett fragment i
  `.claude/ovningar-nya/<id>.js`, kör
  `node .claude/ovningar-nya/testa.js <id> --bilder` (kontroller och
  skärmdumpar av figurerna) och lägg in dem med
  `node .claude/ovningar-nya/merga.js <id>`. Se filhuvudena.

### Varje övning får ett id i uppgiftsbanken (Slumpa uppgifter)

**Alla övningar ska gå att filtrera fram i verktyget Slumpa uppgifter**
(`slumpa-uppgifter.html`, användarkrav 2026-11-30). Uppgiftsbanken
`data/uppgiftsbank.js` ger varje övning ett id,
`<avsnitt>-<g|m|a><nr>` (`ma1c-2.4-m3` = tredje Mellan-övningen i
`ma1c-2.4`), och verktyget filtrerar på kurs, kapitel och nivå. Id:t
räknas fram ur tre saker, och de måste därför alltid stämma:

1. **Avsnittet**: övningen står under rätt teori-id i `data/ovningar.js`,
   aldrig under ett ma1b-/ma2b-/ma3b-id som finns i aliaskartorna (de
   härledda kurserna får sina övningar via källkursen).
2. **Nivån**: fältet `level` (1 = Grund, 2 = Mellan, 3 = Avancerad) finns
   på varje övning. En övning utan giltig nivå får inget id och kan aldrig
   slumpas fram.
3. **Ordningen**: nya övningar läggs SIST i avsnittets lista (det gör
   `merga.js`). En befintlig övning tas inte bort och flyttas inte, och
   nivån på en befintlig övning ändras bara när den är tydligt fel: varje
   sådan ändring flyttar id:na efter den på samma nivå, och en delad länk
   (`&u=`) pekar då på en annan uppgift. `merga.js` skriver ut varje
   id som ändras.

Kör `node .claude/verify-uppgiftsbank.js` före commit när övningar lagts
till eller ändrats.

### Minst en uppgift per formel

För varje **formel som introduceras i avsnittet** (i en `::: formel`-box
eller som namngiven huvudformel) ska minst en räkneuppgift använda just
den formeln. Två formler → båda ska dyka upp någonstans. För formler som
löses ut åt olika håll (*s* = *v* · *t*, *t* = *s* / *v*) räcker det att
formeln används i någon form — men variera gärna vilken variabel som söks.

### Begreppsavsnitt (utan formler)

För avsnitt som bara innehåller begrepp (t.ex. naturvetenskaplig metod)
ska övningarna i första hand vara **flervalsfrågor** — de auto-rättas. Om
en begreppsfråga blir krystad som flerval får den istället göras som öppen
reflektionsfråga utan auto-rättning.

## Diagram ska ritas, inte beskrivas

Om en uppgift hänvisar till ett rörelsediagram (*s-t*, *v-t*, *a-t*),
energidiagram eller annan figur ska diagrammet **ritas** som inline-SVG
— aldrig beskrivas i ord. Eleven ska *läsa av* punkter från ett rutnät.
Samma princip gäller i teori-texterna under `data/teori/*.md`.

**Verktyg**: helpern `makeDiagram(opts)` i `data/ovningar.js` genererar
konsekvent stylade SVG-diagram (rutnät, axlar med pilar, Poppins, accent-
röd kurva). Anropas från question-strängen med template-literal; data
beskrivs via `paths` och `fills`. Se kommentaren ovanför funktionen.

**Diagrammet ritas i två former**, en bred (500 px) och en smal för
telefon (`dia-bred`/`dia-smal`, växlas vid 600 px i
`styles-laborans.css`), så att axeltalen går att läsa på mobilen. Du
skriver bara den breda. Tillägg med `makeDiagram(…).replace('</svg>', …)`
skrivs i den breda formens koordinater och räknas om till den smala.
Kontrollera nya diagram, särskilt tilläggen, på 390 px också. Skriv inte
egna 500 px breda svg-diagram för hand: de får ingen smal form, och
siffrorna blir 6 px höga på en telefon.

**Markera inte mätpunkter med koordinatetiketter** — eleven får räkna
rutor själv. Använd naturliga rutnätssteg (vart 2 s, vart 5 m/s, …) och
placera ändpunkter nära rutnätskorsningar.

**Avslöja inte metoden i uppgiftstexten.** Skriv *"Beräkna föremålets
förflyttning"* — inte *"Beräkna arean under grafen"*. Att inse att arean
motsvarar förflyttningen är en del av uppgiften. Samma för lutning =
hastighet/acceleration och area i *a-t* = Δ*v*.

**Markera inte arean i uppgiftens diagram** (om svaret är arean). Visa
bara kurvan/linjen — fyllda `fills` avslöjar metoden. Undantag: jämförelse
av två areor kan ha fills för att visa vilka regioner som ska jämföras.

**Lösningsförslaget bör rita om diagrammet** med arean markerad — då
finns den pedagogiska poängen kvar och eleven får visuell bekräftelse.
Anropa `makeDiagram` igen i solution-strängen med samma axlar/skala men
fyllda `fills`.

### Periodisk rörelse → alltid en sinuskurva

Varje uppgift om **harmonisk svängning**, fjäderpendel, plan pendel eller
annan periodisk rörelse ska visa svängningen som en *y*(*t*)-graf — aldrig
bara beskrivas i text eller med formeln $y = A\sin(\omega t)$. Värden som
$\omega = 15\ \mathrm{rad/s}$ eller $A = 5{,}0\ \mathrm{cm}$ i frågetexten
gör inte figuren överflödig; tvärtom är det då eleven har störst nytta av
att *se* vad värdena betyder visuellt.

**Verktyg**: `makeOscillation(opts)` i `data/ovningar.js` ritar sinuskurvan
med valfria amplitud-mått (`showAmplitude`), periodmått (`showPeriod`),
markerad tidpunkt (`markT`) och egen y-axelindelning (`yTicks` — sätt
egna ticks i avläsningsuppgifter så amplituden inte ligger exakt på en
axeltick). Två samtidiga svängningar (typiska för N3-kvotresonemang)
byggs med `makeDiagram` direkt — anropa funktionen med två `paths`,
en heldragen och en streckad.

**Avläsningsuppgifter:** låt eleven *läsa av* från grafen i stället för
att slå in i en formel. *"Vad är amplituden?"* med en y(t)-graf och utan
markerat A-mått är en bättre N1-uppgift än samma fråga med formeln
$y = A\sin(\omega t)$ utskriven — den första testar grafläsning, den andra
testar bara mönsterigenkänning.

## Kraftvektorer ska ritas, inte beskrivas

Om en uppgift hänvisar till kraftvektorer ska de **ritas** som pilar i en
figur, inte beskrivas i text. Att läsa av en vektorbild med vinklar och
beteckningar är kärnfärdighet i mekanik.

**Verktyg**: `makeForceDiagram(opts)` i `data/ovningar.js` genererar
inline-SVG med pilar, beteckningar, valfri storleksetikett, kompass och
kropp. Vinklar i grader, 0 = höger, 90 = upp. Strecka okända krafter med
`dashed: true` och magnitud `'?'`. Se kommentaren ovanför funktionen.

**Resultanten streckas.** En sammansatt kraft (`F_R`, `F_C`) ritas med
streckat skaft och helt pilhuvud, i samma färg som de övriga pilarna.
Annars läses ett diagram med `F_S`, `F_G` och `F_C` som om det verkade tre
krafter på kroppen i stället för två. `makeForceDiagram` och
`makeCircularPath` gör det automatiskt när etiketten är `F_R` eller `F_C`
(`dashed` respektive `fcDash` skriver över). En kraft som faktiskt verkar
(`F_f`) och en acceleration (`a_C`) ritas hela. Samma konvention gäller i
teorins figurer, se "Kraftfigurer" i CLAUDE.md.

**Storlek = pixellängd, inte newton.** Välj proportionellt så dubbelt
så stor kraft → dubbelt så lång pil. Tumregel: 3 px/N för krafter
30–80 N (pilar 90–240 px).

**Beteckningen placeras alltid vid pilspetsen, aldrig på linjen.**
Helpern hanterar placeringen automatiskt — etikett över/under spetsen
för horisontella/sneda vektorer, till höger om spetsen för vertikala.
Etiketten får aldrig korsa själva pilens linje (gäller även egna SVG).

**Avslöja inte svaret i diagrammet.** Okänd kraft → streckad pil med
`magnitude: '?'`, eller utelämna helt.

**Vinklar markeras i figuren, inte beskrivs i text.** Använd
`showAngle: true` per vektor — den ritar streckad horisontalreferens,
båge och gradetikett automatiskt. Använd `angleLabel: 'α'` om du vill
ha en symbol istället för gradtal (algebraiska uppgifter):

```js
{ label: 'F', magnitude: '80 N', angle: 30, length: 220, showAngle: true }
```

Egen inline-SVG-figur: streckad hjälplinje (`stroke-dasharray="5 4"`,
färg `#8a8579`), bågen som `<path d="M r 0 A r r 0 0 0 ...">` i samma
färg, etiketten Poppins 14 px vid bågens mittlinje.

## Kretsscheman ska ritas, inte beskrivas

Om en uppgift handlar om en elektrisk krets — serie, parallell,
blandkoppling, mätarplacering, Kirchhoff-resonemang — ska schemat
**ritas** som inline-SVG, aldrig beskrivas i ord ("ett batteri kopplat
till tre lampor på rad"). Att läsa av ett kopplingsschema är en
kärnfärdighet i kursen och en obligatorisk del av nationella prov.

> **⚠️ Gäller även potentialvandring, bryggkopplingar och flerbatteri-
> kretsar.** Frestelsen att beskriva dessa i text (eftersom de är svårare
> att rita) är just där det blir fel. En potentialvandringsuppgift utan
> schema med jordning och utsatta nodbeteckningar (A, B, C, P, Q) är inte
> komplett — eleven ska *läsa av* var jordningen sitter och vandra i den
> ritade kretsen. Använd `makeBridge(opts)` för bryggor/potentialvandring
> (stödjer jordningssymbol och nodetiketter); se kommentaren ovanför den
> funktionen i `data/ovningar.js`.

**Verktyg**: helpern `makeCircuit(opts)` i `data/ovningar.js` genererar
kopplingsscheman i svensk lärobokstil (IEC-symboler). Komponenter:
resistor (rektangel), glödlampa (cirkel med kryss), batteri (lång + kort
streck), strömbrytare, voltmeter (V i cirkel), amperemeter (A i cirkel).
Stöder serie, parallell (1–N grenar) och en blandkoppling (en
parallellsektion i serie). Se kommentaren ovanför funktionen för
fullständigt API.

**Komponenterna ska sitta jämnt fördelade på ledaren.** Mellanrummet
före första komponenten, mellan varje par och efter sista komponenten
ska vara **lika stort** — då hamnar raden automatiskt centrerad. En
seriekoppling med tre lampor som hamnar förskjutna åt vänster med tomt
utrymme till höger ser obalanserad och ful ut. Hela regeln (som gäller
ALLA kopplingsscheman, även handskrivna i `data/teori`) står i
[CLAUDE.md](CLAUDE.md) under "Kopplingsscheman: jämn fördelning och
centrering"; `node .claude/verify-kopplingsschema.js` mäter efterlevnaden.

`makeCircuit` sköter det med `spreadCenters(x1, x2, bredder)`:
`g = (x2 − x1 − Σ bredder) / (antal + 1)`, applicerad både på
topp-ledningen och inuti varje parallellgren. Parallell-sektionen
räknas som EN komponent med bredden `parallelNaturalW`, så
förgreningsnoderna får samma luft som allt annat. Ändra inte tillbaka
till fasta slot-positioner — det var precis det som gav sneda scheman.

**Storleksvärden** som styr hur stor ytan blir (inte fördelningen):

- `segW = 72` — slotbredd som ramens bredd beräknas från i **rena
  seriekretsar**. Kompakt och läroboksigt.
- `segW = 88` — samma sak i **kretsar med parallel-zon**; ger mer luft
  så förgreningsnoderna inte hamnar trångt mot seriekomponenterna.
- `branchSegW = 60` — antaget inre avstånd när **parallell-zonens
  naturliga bredd** beräknas ur den bredaste grenen.
- `branchEdgeMargin = 36` — luft mellan förgreningsnod och första/sista
  komponent i den bredaste grenen; sätter `parallelNaturalW`.

Helpern väljer automatiskt. Skriver du egen SVG: räkna fram positionerna
med samma formel i stället för att placera på ögonmått.

**Etikettplacering.** Etiketter (L₁, *R*₁, *U* = 12 V) placeras direkt
ovanför sin komponent i topp-ledningen och direkt under komponenten i
en parallellgren under. Aldrig till sidan, aldrig på själva ledningen.

**Variabel kontra etikett.** `makeCircuit` skiljer automatiskt mellan
fysikaliska variabler (renderas kursivt) och komponent-etiketter
(renderas rakt). Lampor (L), amperemetrar (A), voltmetrar (V) och
strömbrytare är *etiketter* — bokstaven identifierar ett objekt, inte
en storhet. Resistorer (R) och spänningskälla (U) är *variabler* —
bokstaven är en fysikalisk storhet. Se typografi-regeln i
[CLAUDE.md](CLAUDE.md) för den allmänna principen.

**Avslöja inte svaret i schemat.** Om uppgiften går ut på att eleven ska
välja var en amperemeter eller voltmeter ska sitta, rita schemat **utan
mätaren**. Lösningsförslaget får sedan visa schemat med mätaren korrekt
inkopplad — då har eleven själv tänkt sig fram till placeringen.

**Anpassa storleken efter komplexitet.** Default-bredden beräknas från
antal komponenter; ange `width` manuellt bara om du har specifika
layoutkrav. För kretsar utan parallellsektion blir resultatet typiskt
300 px brett; en blandkoppling kan bli 380–420 px.

**Symbolanslutning — varje komponenttyp har sin egen konvention.**

- **Batteriet** (lång + kort streck): ledningen **bryts** i gapet mellan
  + och − strecket — batteriet är visuellt ett gap i strömkretsen
  (IEC-konvention). Ledningen avslutas exakt vid varje strecks position
  och fortsätter på andra sidan. Ingen ledningslinje får synas mellan
  strecken. I `makeCircuit` ritas underledningen som två separata
  segment som möter `x ± batGapH` (= ±4 px från batteriets centrum).
- **Strömbrytaren**: två dotnoder definierar var ledningen ansluter;
  själva brytararmen sitter ovanpå (sluten) eller lutar bort (öppen).
  Ledningen är obruten genom brytarens dotnoder.
- **Fyllda symboler** (lampa, resistor, mätare): ritas med `fill="#fff"`
  och `stroke` — topp-ledningens linje ritas under symbolen och
  maskeras naturligt av symbolens fyllning där den passerar genom
  symbolens inre.

**Vanlig bugg när man designar nya symboler:**

1. Mask för bred — vit rektangel täcker mer än symbolen själv och
   skapar synliga glapp på vardera sida (8–10 px tomt mellan ledning
   och symbol). Antingen ingen mask, eller mask som exakt matchar
   symbolens bredd.
2. Ledning genom batteri — ledningen ritas obruten under batteriet, så
   det ser ut som strömmen "kortsluter" själva batteriet. Bryt ledningen
   exakt i gapet mellan + och − strecket.

## ⛔ Varje uppgift står på egna ben

**En uppgift får aldrig syfta på en annan uppgift, ett exempel i teorin
eller en situation som bara beskrivs någon annanstans** (användarkrav
2026-12-10). "En annan slinga spänns från 5,0 m höjd …" förutsätter att
eleven har sett en första slinga, och det har eleven sällan gjort: övningarna visas
en och en i Slumpa uppgifter, programvarianterna byter ut grundtexten, och
eleven kan öppna vilken uppgift som helst först. Felet fanns i 46
programvarianter i Matematik nivå 1a (7.5–7.7), som skrivits om ur
teorins exempel.

- Skriv aldrig "En annan …", "Ett annat …", "samma stege", "rampen" (i
  bestämd form utan att den nämnts) eller "som i förra uppgiften".
- Introducera varje föremål och varje person i uppgiften själv: "En
  lastramp går från flaket på en bil ned till marken", inte "Rampen når
  0,80 m upp".
- Ett jämförande ord utan något att jämföra med ("En mindre
  regnvattentunna") tas bort.
- **Är det inte självklart vilken rätvinklig triangel (eller annan figur)
  situationen bildar, rita den.** En lina från en vägg till marken, en ramp
  från ett flak, ett stag, en båt som korsar en å eller en kraft som drar
  snett uppåt ska ha en figur med de givna måtten och ett "?" för det som
  söks, även på nivå Grund. Referens: figurerna i `ma1a-7.5`–`7.7`.
- `verify-sprak.js` (regeln `uppgift-hanvisar-bakat`) ger fel på en
  frågestam som börjar "En annan", "Ett annat", "Den andra" och liknande.
  Regeln `uppgift-hanvisar-bakat-i-texten` fångar "i förra uppgiften",
  "som ovan" och "i exemplet" var som helst i frågestammen. Samma fel
  fanns i fy1-4.9, fy2-1.8, fy2-1.9, ma2c-3.5 och ma4 (rättat samma dag).
  Resten kräver att du läser uppgiften som om den var den enda eleven ser.

## Figurer ska ritas, inte beskrivas (mekanikscener)

> **⚠️ HUVUDREGEL.** En uppgift om en *rumslig eller geometrisk* uppställning
> — sned kast, hävstång/kraftmoment, tippande kropp, cirkelrörelse, lutning,
> pendel, gunga, loop — ska ha en **figur som illustrerar problemet**, inte
> bara en textbeskrivning. Att läsa av en figur (vinklar, avstånd, riktningar,
> krafter) är en kärnfärdighet och en obligatorisk del av nationella prov.
> Lägg in figuren där det är möjligt; hoppa bara över rent numeriska
> uppgifter utan rumsligt innehåll (t.ex. "$f = 1/T$, beräkna *T*").

> **Figurerna ska vara omsorgsfullt ritade, aldrig amatörmässiga**
> (användarkrav 2026-11-13). Lägg samma arbetsinsats på en övningsfigur som
> på en scen i Labbfolket-filmerna: människor och föremål med riktig form,
> färg och lätt skuggning (gradienter), en miljö som visar var det händer
> (isen och sargen i en ishall, en labbänk, en väg) och små detaljer som ger
> liv (skuggan under kroppen, rörelsestreck bakom en kula). En streckgubbe,
> en rektangel och några raka linjer räcker inte. Pilarna, etiketterna och
> fysiken följer reglerna nedan som vanligt, och gradient-id:n ges ett
> unikt prefix så att två figurer på samma sida inte krockar. Referens:
> skytten på skridskor i `fy1-4.8`, uppgift 2.

**⚠ Stanna upp och fråga: ser uppgiften ut som något?** Innan du publicerar
en ny uppgift, fråga dig om uppgiftens scen har en *visuell representation*.
Använd den här mappningstabellen som checklista:

| Uppgiften nämner … | Då ska figuren visa … | Helper |
| --- | --- | --- |
| harmonisk svängning, fjäderpendel, plan pendel, periodisk rörelse | en sinuskurva $y(t)$ | `makeOscillation` |
| kaströrelse, projektil, skott från höjd | parabel + höjd/vidd-mått | `makeProjectile` |
| moment, hävstång, gungbräda, balk på stöd | hävarm + laster + stöd | `makeLever`, `makeTorqueArm` |
| cirkelrörelse, satellit, karusell | cirkelbana + tangentfart + centripetalpil | `makeCircularPath` |
| lutande väg, doserad kurva, banklutning | lutning + bil + krafter | `makeBankedCurve` |
| stege mot vägg, balk i wire | sned stång + (i lösning) krafter | `makeLadder` |
| pendel, gunga, svängbåge | repupphängning + svängbåge | `makeSwing` |
| backkrön, kulle | konvex båge + krafter | `makeCrest` |
| vertikal loop (bergochdalbana) | cirkel + vagn i topp/botten | `makeLoop` |
| tippande/vältande kropp | låda med kantpivot + tyngdpunkt | `makeTippingBox` |
| krets, koppling, mätarplacering | kopplingsschema | `makeCircuit`, `makeBridge` |
| krafter på en kropp utan rumslig kontext | vektorpilar från gemensam punkt | `makeForceDiagram` |
| *s*-*t*-, *v*-*t*-, *a*-*t*-graf, energidiagram | linjediagram med rutnät | `makeDiagram` |

Att värden som $\omega = 15\ \mathrm{rad/s}$, $A = 4{,}0\ \mathrm{cm}$ eller
$L = 5{,}0\ \mathrm{m}$ står utskrivna i frågetexten gör **inte** figuren
överflödig. Det är just då en illustration av vad värdena *betyder visuellt*
är värdefullast — den binder ihop algebran med fenomenet och bygger
intuition som blir bortrationaliserad om uppgiften bara är text.

**Verktyg** (inline-SVG-helpers i `data/ovningar.js`, samma pappersstil som
`makeForceDiagram`). Anropas från question/solution-strängarna med
`${...}`-interpolation — det är vanlig JS, så **ingen** backslash-dubbling
(helpers genererar SVG, inte KaTeX):

| Helper | Scen | Avsnitt |
| --- | --- | --- |
| `makeProjectile` | kaströrelse: parabel, vinkel, mur/torn (`kind: 'angle'`/`'horizontal'`) | fy2-1.8 |
| `makeConicalPendulum` | konisk pendel: tråd, vinkel, banradie, höjd, krafter | 1.5, 1.8 |
| `makeLever` | hävstång/gungbräda/överhäng på kil eller kant, laster + mått | 1.1, 1.2 |
| `makeTippingBox` | tippande/vältande rätblock med tyngd, tryckkraft, friktion | 1.2 |
| `makeTorqueArm` | kraftmoment-arm/skiftnyckel med vinkel och hävarm | 1.1 |
| `makeCircularPath` | cirkelbana ovanifrån: radie, tangentfart, centripetalpil | 1.3, 1.4 |
| `makeCrest` | backkrön (sidvy) med *N* och *F*_G | 1.4 |
| `makeBankedCurve` | doserad kurva (tvärsnitt) med vinkel och kraftuppdelning | 1.4 |
| `makeLoop` | vertikal loop med vagn, radie, krafter i toppen | 1.7 |
| `makeSwing` | gunga/pendel: svängbåge, utgångsvinkel, fallhöjd, krafter | 1.7 |
| `makeLadder` | stege mot vägg med vinkel och (i lösningen) krafter | 1.1 |
| `makeClock` | analog urtavla (tim-/minutvisare) | 1.3 |

Se kommentaren ovanför varje funktion för fullständigt API.

**Avslöja aldrig svaret i figuren.** Är en vinkel/kraft/sträcka det sökta
ska den ritas med ett **symboliskt** värde (`'α'`, `'?'`, `'d = ?'`) eller
med en *annan* (icke-svars-)vinkel. Det sökta värdet skrivs aldrig ut.
Exempel: doseringsvinkeln (svar $30^\circ$) ritas som `α` vid en godtycklig
lutning; stegens kraftbild ritas **utan** krafter i frågan och **med** i
lösningen (eleven ska själv identifiera krafterna).

**Krafter i fråga kontra lösning.** När poängen är att *genomskåda* vilka
krafter som verkar (stege, dosering) → rita scenen utan kraftpilar i frågan
och lägg den kraftannoterade versionen i lösningsförslaget. När krafterna är
given uppställning (backkrön, gunga i lägsta punkten) får de visas i frågan.

**Etiketter får inte ligga på linjer eller andra figurdelar.** Värden och
beteckningar (mått, krafter, vinklar) ska offsettas **vinkelrätt ut** från
den linje/arm/kropp de hör till — aldrig placeras ovanpå den. Den vita halon
bakom text (`sceneText`) är ett *skyddsnät* för oundvikliga korsningar med
*tunna* hjälplinjer, inte en ursäkt för att lägga text på en tjock arm, balk
eller kontur. Var särskilt försiktig med **diagonala** armar/stegar/trådar:
en enkel lodrät offset hamnar då mitt på linjen — offsetta i stället längs
linjens normal (`(-sin α, -cos α)`-riktningen).

> **Specialfall: scener med parallella fältlinjer.** När du placerar en
> etikett (ström-, laddnings-, massa-text) intill ett objekt i en scen med
> *parallella fältlinjer*, kontrollera att etikettens baslinje hamnar
> **mellan** två närliggande fältlinjer — inte ovanpå någon av dem. För
> horisontellt fält: höj etiketten med ≈ halva fältlinjeavståndet (typiskt
> 14 px) ovanför objektets *cy*. För vertikalt fält: skjut etiketten i
> sidled till mitt emellan två linjer. **Kontrollera alltid med en
> skärmdump (headless Chrome → PNG) innan klart** — det räcker inte att
> det ser bra ut i SVG-källan. Helpern `makeBField` beräknar offseten
> automatiskt från `fieldLineSpacing`; gör likadant i nya helpers.

**Homogena fält → jämn täthet OCH symmetri kring objektet.** Ett homogent
fält (B, E, gravitations-, vatten-) avbildas alltid med **konstant
avstånd** mellan parallella fältlinjer. Tätare linjer betyder starkare
fält, så varierande avstånd i en homogen scen är fysikaliskt missvisande
och estetiskt fult.

När ett centralt objekt (ledare/partikel/laddning) finns i scenen måste
fältlinjerna dessutom vara **symmetriska kring objektet**: lika många
linjer ovanför som nedanför (för horisontellt fält) eller till vänster
som till höger (för vertikalt fält). Annars ser objektet ut att sitta
"snett" i fältet och man kan misstolka det som att fältet är starkare på
ena sidan.

Den vanligaste fällan är att man först fördelar N linjer jämnt över
höjden och *sedan* snäpper en linje till objektets centrum — då bryts
både jämnheten (snäppta linjen rycks ur takten) och symmetrin (eftersom
objektet ofta inte ligger i geometriska mitten av rit-området). Rätt
mönster: beräkna `halfSpan = min(anchor − lo, hi − anchor)` och lägg
*n* linjer på vardera sida om ankaret med konstant `spacing`, där *n*
och `spacing` väljs så att `n · spacing ≤ halfSpan` (krymp spacingen om
*n* < 2 så du alltid får minst 2 linjer per sida). Totalt 2*n + 1 linjer,
jämnt fördelade kring ankaret.

Helpern `makeBField` använder funktionen
`uniformPositions(lo, hi, anchor, targetSpacing)` för detta; skriver du
en egen parallell-fält-helper måste du följa samma princip.

**Pilspetsar på parallella fältlinjer ska ligga i en rät linje
vinkelrätt mot fältriktningen.** För ett homogent fält ritar man flera
parallella fältlinjer (B-, E-, vatten-, gravitations-). Varje linje får
*en* pilspets, och **alla spetsar ska ligga i samma kolumn** (för
horisontellt fält) eller **samma rad** (för vertikalt fält). Annars läser
ögat scenen som ett oordnat virrvarr av enskilda pilar istället för ett
sammanhängande riktat fält.

Om en linje *bryts* runt ett centralt objekt (ledare/partikel/laddning) —
för att linjen annars skulle korsa objektets symbol — placeras spetsen
**på objektets uppströmssida** (sidan fältet *kommer ifrån*), inte
nedströms. För ett fält åt höger: alla spetsar till vänster om objektet.
För ett fält uppåt: alla spetsar under objektet. Detta gör att den brutna
linjens spets ligger i samma kolumn/rad som alla andra linjers spetsar,
utan att hamna inuti gapet kring objektet. Helpern `makeBField` följer
redan regeln; skriver du en egen parallell-fält-helper måste du
implementera samma snäppning.

**Inga onödiga identifieraretiketter på ensamma objekt.** Om figuren bara
innehåller *ett* exemplar av en sorts objekt — en laddning, en ledare, en
massa, ett block — ska du **inte** etikettera den med variabelsymbolen
(`q`, `m`, `I`, …). Värdet och symbolen finns redan i frågetexten och
illustrationens enda objekt är otvetydigt det som åsyftas. En etikett som
"q" intill den enda laddningen tillför bara visuellt brus och konkurrerar
med viktigare etiketter (*v*, *B*, *r*). Skriv ut symbolen **bara** när
flera objekt av samma slag måste särskiljas (`q_1` och `q_2`, `m_1` och
`m_2`, `R_1` och `R_2`). Värden (t.ex. "*m* = 2,0 kg" i en figur) följer
samma regel — utelämna när texten redan ger värdet och objektet är ensamt
i scenen.

**Hastighetsvektorer startar vid objektets KANT, inte vid tyngdpunkten.**
En *v*-pil tecknas alltid utgående från objektets rand i pilens riktning
— aldrig inifrån objektet. Detta är fysikkonvention (hastighet är en
egenskap hos hela kroppen, men vektorn ritas som om den lämnar ytan i
färdriktningen). Skiljer sig från **kraftvektorer**, där angreppspunkten
ligger i tyngdpunkten (CM) och pilen *får* starta inuti kroppen — det är
hela poängen med en angreppspunkt. Helpers i `data/ovningar.js`
(`makeBField`, `makeProjectile`, `makeCircularPath`, `makeCrest`,
`makeLoop`) tillämpar redan denna offset. Skriver du en *ny* hastighets-
eller hastighetskomposant-pil (manuellt i en HTML-sim eller en ny helper)
måste du själv förskjuta startpunkten med objektets radie/halv-bredd
längs vektor-riktningen — annars ser kanten av pilen ut att komma från
mitten av kroppen.

**Pilspetsar på ljus-/vågstrålar sitter PÅ strålen som riktningsmarkör,
inte vid änden.** I optikens och vågläran *avslutas inte* en stråle vid
pilspetsen — strålen fortsätter förbi och slutar geometriskt vid den punkt
som scenen kräver (gränsyta, lyssnare, fokus). Pilspetsen är en
riktningsmarkör som sätts *på* strålen, typiskt vid 50–60 % av strålens
längd. Det skiljer sig från *kraft-pilar* (där pilspetsen markerar
kraftens angreppspunkt eller slut).

Två separata fällor som ofta blandas ihop:

1. **Var sitter pilspetsen?** För ljus-/vågstrålar: vid `t ≈ 0,55` längs
   linjen från `(x_start, y_start)` till `(x_slut, y_slut)`. Strålen ritas
   hela vägen, pilspetsen läggs över strålen som överlagring. Vid en
   gränsyta där flera strålar möts: spetsen för varje stråle ska ligga på
   sin egen stråle, *inte* vid mötespunkten.
2. **Åt vilket håll pekar pilspetsen?** Spetsen ska peka i strålens
   färdriktning — alltså längs `(x_slut - x_start, y_slut - y_start)`.
   Rotation av en "schablon-polygon" är felbenäget eftersom den initial-
   riktningen (uppåt, nedåt, åt höger?) lätt blandas ihop med rotations-
   tecknet i SVG (positiv vinkel = medurs eftersom y växer nedåt).

**Rekommenderat mönster (bygger pilspetsen från riktningen, inte via rotation):**

```js
function arrowHead(x, y, angleRad, color) {
    const size = 8, wing = 4.5;
    const bx = x - size * Math.cos(angleRad);          // bas-mittpunkt bakåt
    const by = y - size * Math.sin(angleRad);
    const px = -Math.sin(angleRad), py = Math.cos(angleRad); // vinkelrätt
    const w1x = bx + wing * px, w1y = by + wing * py;
    const w2x = bx - wing * px, w2y = by - wing * py;
    return `<polygon points="${x},${y} ${w1x},${w1y} ${w2x},${w2y}" fill="${color}"/>`;
}

// Anropas så här för en ljusstråle från (x1,y1) till (x2,y2):
const t = 0.55;
const px = x1 + t*(x2 - x1), py = y1 + t*(y2 - y1);
const ang = Math.atan2(y2 - y1, x2 - x1);
svg += arrowHead(px, py, ang);
```

Pilspetsen sätter sig automatiskt på rätt plats med rätt riktning oavsett
SVG:s y-flip.

**Undantag — kraftvektorer.** För kraft-/hastighetspilar (`makeForceDiagram`,
`sceneArrow`) ska spetsen *avsluta* pilen — där sitter den vid pilens
slutpunkt. Konventionen är annorlunda eftersom själva pilen *är* vektorn,
inte ett spår genom rummet.

**Granskning:** efter rendering, kontrollera via skärmdump att (1) varje
pilspets sitter någonstans *mitt på* sin stråle (eller vid pilens slut för
kraftvektorer), och (2) spetsen pekar i den riktning du *läser* strålen
— om infallsstrålen ska "komma in" från övre vänster ska spetsen vara
riktad mot höger-ner, inte vänster-upp.

**Alla etiketter måste rymmas inom figurens viewBox.** En etikett som
hamnar utanför viewBox klipps i renderingen och blir helt eller delvis
osynlig. Vanliga fällor:

- **Avståndsmått till vänster om en lodrät linje** (t.ex. `AB = 4,0 m`
  vid AB-linjens mittpunkt) sträcker sig vänsterut med `text-anchor="end"`
  och kan hamna i negativ x-koordinat om padX är för liten. Lösning:
  rotera måttet -90° så texten läses längs linjen (klassisk
  teknisk-ritnings-stil) — texten upptar då bara textHöjden i x-led
  istället för hela textbredden.
- **Etiketter till höger om en punkt nära viewBox högerkant** (t.ex.
  "lyssnare (L)") klipps när skalfaktorn skjuter punkten för långt
  åt höger. Lösning: **reservera plats i skalfaktorn för etikett-bredden**.
  Exempel: `scale = Math.min((W - 2*padX - lyssTextRoom) / dBL, ...)`
  där `lyssTextRoom ≈ 90` ger plats för en standard-etikett efter punkten.
- **Etiketter ovanför en punkt nära viewBox överkant** (t.ex. textRows
  som "källa" + ett värde) kan hamna ovan y = 0. Lösning: öka padY eller
  begränsa skala även i y-led.

**Kontrollrutin (obligatorisk):**

1. Bygg figuren och rendera via testsida (t.ex. `.shots/<figur>-test.html`).
2. Skärmdump med `chrome --headless --screenshot` i flera vinkel-/skala-fall.
3. Granska skärmdumpen — varje etikett ska vara **helt synlig** och inte
   röra någon viewBox-kant.
4. Vid klippning: justera scale-formeln (reservera textbredd), padding
   (`padX`, `padY`), eller etikettens orientering (rotera, ändra anchor).

Skala-formler i helpers ska *alltid* räkna med att etiketter sticker ut
utanför sina punkter, inte bara att grafiken själv ryms.

**Kända vinkelvärden i figurer skrivs *bara med värdet* — inte "i = 30°".**
För vinklar gäller en specifik konvention: när vinkelmåttet ritas vid sin
båge inne i figuren ska bara *värdet* stå där (t.ex. `'30°'`, inte
`'i = 30°'`). Variabelnamnet (*i*, *b*, α, α) framgår redan av sammanhanget
— bågen markerar vilken vinkel det är, och frågetexten introducerar
variabelnamnet. Att skriva ut "i = 30°" tar 5–6 gånger så mycket
typografisk plats som "30°" och tvingar etiketten ut från bågen, ofta
rakt på en stråle eller annan linje. Detta gäller alla figurer som ritar
vinklar (`makeRefraction`, men även andra mekanikscener med vinkelmått).

✓ `iLabel: '30°'`, `bLabel: '45°'`
✗ `iLabel: 'i = 30°'`, `bLabel: 'b = 45°'`

Undantag: **okända vinklar** följer den allmänna regeln nedan (bara
variabelnamnet, ingen "= ?").

**Vinkelmått placeras VID bågen, inte utanför strålen.** Etiketten ska
sitta i mellanrummet mellan normalen och strålen, där bågen ritas. Den
ska inte vara skuffad ut i ett "tomt" område utanför strålen, även om
det är mer plats där — det bryter den geometriska kopplingen mellan
båge och vinkelvärde. Helpern ska räkna ut en **adaptiv radie** så att
texten får plats vid bågen utan att skära strålen: utrymmet växer som
$R\cdot\sin(i/2)/\cos(i)$, så vid små vinklar behövs större $R$ för att
samma text ska få plats.

**Okända variabler i figurer skrivs *bara med variabelnamnet*, inte
som "X = ?".** I uppgiftens figur räcker det att variabeln som ska
beräknas är *namngiven* — själva frågetecknet är överflödigt och tar
typografisk plats som ofta kolliderar med strålar, linjer eller andra
etiketter. Det här gäller varje hjälpars `xxxLabel`-parameter, inte bara
brytningsfigurer.

Konkret:

- ✓ `iLabel: 'i'`, `bLabel: 'b'`, `vLabel: 'v'`, `dALLabel: 'AL'`, `hLabel: 'h'`
- ✗ `iLabel: 'i = ?'`, `vLabel: 'v = ?'`, `hLabel: 'h = ?'`

Skillnaden är inte bara estetisk — "v = ?" är ungefär 5–6 gånger så bred
som bara "v" (~35 px vs ~6 px). När etiketten ska placeras nära en sned
stråle eller i en trång vinkelbåge blir den breda versionen oundvikligen
upptryckt på strålen själv, vilket vi vill undvika (se reglerna om
etiketters placering).

**Kända värden** skrivs däremot ut fullständigt: `iLabel: 'i = 30°'`,
`hLabel: 'h = 1,6 m'`. Skillnaden är pedagogisk — kända värden är *data*
som eleven ska använda, okända är *frågor* som eleven ska besvara.

**Etiketter får inte överlappa varandra — kontrollera ALLTID via skärmdump.**
I figurer med flera textelement (källa, lyssnare, värde-mått, beteckning,
medium-namn) är det lätt hänt att två etiketter placeras på samma
`y`-koordinat eller mycket nära varandra. Då hamnar de **ovanpå varandra**
i renderingen, även om deras `text-anchor` skiljer sig (`"start"` vs
`"middle"` vs `"end"`) — bokstäverna ritas ut alldeles intill samma punkt
och blir oläsliga.

Vanliga kollisionsmönster:

- **Värde-mått på en linje** + **storhets-etikett under samma punkt** —
  t.ex. `r = 5,0 m` mitt på avståndslinjen och `P = 8,0 W` strax under
  källan, båda på samma höjd.
- **Två mått-etiketter** för olika sträckor som råkar passera samma
  *y*-rad.
- **Komponent-namn** (källa, lyssnare, A, B) som hamnar på den linje där
  ett värde ska visas.

**Kontrollrutin (obligatorisk innan figuren anses klar):**

1. Öppna sidan i webbläsaren och ta en skärmdump av figuren.
2. Granska skärmdumpen — varje etikett ska vara **separat** och **läsbar**
   utan att överlappa någon annan text eller linje.
3. Om något överlappar — flytta etiketten lodrätt med minst $14$ px
   (en textrad) eller vågrätt med minst $30$ px. Det räcker oftast med
   att skifta `y` ner till `130` eller upp till `78` istället för en
   $115$-höjd som krockar med linjens y=$100$.

Tumregel för layout: håll **olika storheter** på olika *y*-rader, inte
bara olika `text-anchor`. Två etiketter på samma rad är oftast en bugg
även om de teoretiskt borde rymmas — typografin tar mer plats än man
tror.

**Streckade banor måste kröka åt rätt håll.** Hjälplinjer som visar en
*bana* (pendelns svängbåge, en kastbana, en cirkelrörelses spår) ska
följa den fysik figuren beskriver — kröker den åt fel håll blir figuren
direkt missvisande. Vanliga fällor:

- **SVG arc sweep-flag**: `A rx ry 0 large sweep x y`. För en pendelbåge
  som ska gå *nedåt genom lägsta punkten* (från utgångsläge ner till
  lodlinjen och upp på andra sidan) — sweep-flag = 0. För en *övre*
  båge (t.ex. ett krön sett underifrån) — sweep-flag = 1. När du är
  osäker: prova båda och titta på resultatet, ändra `large-arc-flag` om
  bågen blir för stor/liten.
- **Kastbanor**: en parabel ska peka konkav *nedåt* (öppningen ned) —
  tyngdkraften kröker banan mot marken, inte mot himlen.
- **Cirkelbanor sett uppifrån**: streckad cirkel ska ligga i banans plan,
  inte ovanför/under.

Verifiera *alltid* en sådan bana mot fysiken **innan** du anser figuren
klar — öppna sidan, ta en skärmbild och kontrollera att banan börjar och
slutar på rätt punkter OCH kröker åt rätt håll däremellan.

**Fysisk kontakt: hjul tangerar ytan, går aldrig genom den.** Fordon
(bil, vagn, gunga, hjul, kärra) ska sitta så att hjulens *botten* ligger
**på** vägbanan/marken — inte sänkta så att halva hjulet hamnar under
ytan. Konkret i SVG: när bilen byggs i en lokal grupp där `y=0` är
vägbanan ska hjulens centrum ligga vid `cy = -r`, och chassi-botten vid
`y = -r` (chassi placeras *ovanför* hjul-centrum, inte på det). Samma
princip gäller alla figurer där kropp möter yta: foten på en stege,
botten på en låda, en boll som vilar på marken — kontaktpunkten ska
ligga *på* ytan, varken över eller under. Granska alltid en skärmbild
innan du anser figuren klar; det här är en av de vanligaste och mest
synliga grafikbuggarna.

**Granska renderingen.** SVG:erna sanity-testas inte av byggsteget. Öppna
`katalog.html` (eller en tillfällig preview-sida som anropar helpers) och
kontrollera att inget överlappar, att etiketter är läsbara och att geometrin
stämmer — på både bred och smal skärm.

## Hjälpmedel i matematiken: Utan räknare, Med räknare, Med GeoGebra

**Varje matematikövning har fältet `hjalpmedel`**, direkt efter `level:`
(infört 2026-12-02): `'utan'`, `'räknare'` eller `'geogebra'`. Det visas
som en liten ikon bredvid nivån. Exemplen i teorin får samma markering som
raden `hjälpmedel: utan` direkt efter `::: exempel "…"`.

Välj efter vad uppgiften kräver, med de nationella proven som måttstock
(delprov B/C utan digitala verktyg, delprov D med). Kriterierna står i
[`.claude/hjalpmedel/KRITERIER.md`](.claude/hjalpmedel/KRITERIER.md). Kort:

- **Utan räknare**: algebra, exakta svar, heltal och enkla bråk,
  standardvinklar, avläsning ur given graf eller figur, begrepp och bevis.
- **Med räknare**: mätvärden och belopp med flera gällande siffror,
  förändringsfaktorer som upphöjs, trigonometri med andra vinklar än
  standardvinklarna, logaritmer och rötter som decimaltal, avrundade svar.
- **Med GeoGebra**: uppgiften kräver ett digitalt verktyg, ekvationer som
  inte går att lösa algebraiskt på kursens nivå, regression, numerisk
  derivata och integral, statistik på många värden, normalfördelningens
  sannolikheter.

`node .claude/hjalpmedel/stampla.js` fyller i ett förslag i uppgifter som
saknar markering (merga.js kör den själv). Granska förslaget, och kör
`node .claude/verify-hjalpmedel.js` före commit.

## Flervalsfrågor

Anges med `choices` (array av markdown-strängar) och `correct` (0-indexerat
rätt-index). Inget `answer`-fält behövs.

```js
{
    level: 1,
    question: 'Vad menas med en hypotes inom naturvetenskaplig metod?',
    choices: [
        'Ett fenomen som inte kan förklaras.',
        'En gissning som ska testas med experiment.',
        'En lag som aldrig motbevisats.',
        'En sammanfattning av flera teorier.'
    ],
    correct: 1,
    solution: 'En hypotes är en gissning som vi testar...'
}
```

Riktlinjer för distraktorer:
- 3 eller 4 alternativ (max 4)
- Alla rimliga vid första anblick — undvik uppenbart fel alternativ
- Plocka **vanliga elev-missuppfattningar** ("teori = osäker gissning",
  "medelvärdet av farterna = medelfarten")
- Skriv inte "Inget av ovanstående" eller "Alla ovan"

### ⚠️ Rätt svar får ALDRIG systematiskt ligga på samma plats

**Blanda alternativen så att rätt svar hamnar på A, B, C och D ungefär lika
ofta, både inom kursen och inom varje avsnitt.** Den som skriver en uppgift
lägger lätt det rätta svaret först av vana, och då räcker det att eleven
klickar A. Felet har hänt två gånger: i exit tickets (rättat 2026-08-18) och
i övningarna, där 648 av 771 flervalsuppgifter hade rätt svar på A och
fysikkurserna i stället nästan alltid B (påpekat av en lärare 2026-09-30).

- **Sätt `correct` till en annan plats än förra uppgiftens**, och kontrollera
  att avsnittet inte får samma bokstav på alla sina flervalsuppgifter.
- **Hänvisa till alternativens innehåll, inte deras plats.** Skriv
  "alternativet med $h(5) = 15$ m", inte "det sista alternativet". En
  bokstavshänvisning (`**Svar:** Alternativ C`) är tillåten men måste
  stämma med `correct`, och flyttas med om alternativen blandas om.
- **Kör `node .claude/verify-ovningar-flerval.js` före commit.** Den ger fel
  om ett index har över 45 % av rätt svar i en kurs, om alla flervalsuppgifter
  i ett avsnitt har samma bokstav, om "Svar: Alternativ X" inte stämmer med
  `correct` och om lösningen hänvisar till ett alternativ via dess plats.

## Svarsfälten ska passa frågan

**Eleven ska kunna skriva in exakt det frågan ber om, och svarsfälten får
aldrig avslöja hur många lösningar det finns** (användarkrav 2026-12-03).
Felet som utlöste regeln: ma1c-1.6 Avancerad 5 frågade "Bestäm alla par av
positiva heltal $a$ och $b$ …", men sidan visade en ruta för $a$ och en för
$b$. Eleven kunde inte svara på frågan som den var ställd, och rutorna
avslöjade att det bara finns ett par. Samma fel fanns i ett trettiotal
uppgifter till, bland annat "Bestäm alla värden på $a$" med en enda ruta,
$\alpha_1$ och $\alpha_2$ i var sin ruta, och "alla möjliga värden på $C$
och $D$" där bara $C$ rättades.

Välj fälttyp efter frågan (formatet står i huvudet på `data/ovningar.js`):

| Frågan ber om | Fälttyp |
|---|---|
| ett bestämt tal | `value` |
| alla lösningar/värden på EN storhet ("Bestäm alla värden på $a$", "Ange samtliga lösningar", "Vilka tal kan $x$ vara?") | `values: [...]`, även när det bara finns en lösning |
| en ekvation där en falsk rot ska förkastas (rotekvation, logaritm, nämnare) | `values: [...]`, så att en enda ruta inte avslöjar att det bara finns en lösning |
| par, tripler … av tal som hör ihop ("alla par av heltal $a$ och $b$", "alla möjliga värden på $A$, $B$, $C$ och $D$", "alla trianglar") | `tupler: [[...], ...]` med `etiketter` |
| ett intervall eller en olikhet ("För vilka värden på $k$ …") | `olikhet: '...'` |
| något som inte är ett tal (punkter, en funktion, ett resonemang) | ett ordfält med etikett, `{ del: 'a', etikett: 'punkterna' }` |

- **Varje deluppgift får en ruta.** Har en deluppgift ett svarsfält ska alla
  ha det, även "Visa att" och "Förklara": skriv `{ del: 'a' }`.
- **Numrera aldrig lösningsfälten** ($x_1 =$, $x_2 =$): det talar om att
  det finns exakt två. Använd `values`.
- **Rätta aldrig ihörande tal var för sig.** Har uppgiften två lösningar
  $(C, D) = (30°, -0{,}766)$ och $(210°, 0{,}766)$ skulle två separata
  listor godkänna $C = 30°$ med $D = 0{,}766$. Använd `tupler`.
- **Ber frågan uttryckligen om ETT tal** ("ange det minsta av dem som ditt
  numeriska svar") går ett `value` bra, men skriv hellre om frågan och
  använd rätt fälttyp: instruktionen finns bara för att fältet var för
  snålt.
- **`tol` är relativ, aldrig ett antal enheter.** `tol: 0.02` är 2 %, och
  `tol: 1` på svaret 120 m godkänner allt mellan 0 och 240 m. Räknade svar
  ska ha 0.01 till 0.02 (standard 0.02), och ett heltal som är exakt så liten
  marginal att talet bredvid underkänns: högst 0.6 delat med svaret. Ett
  svar som är rätt avrundat godkänns ändå av sidan. Större marginal än 5 %
  är bara för svar som läses av ur en graf, bestäms ur mätvärden eller
  uppskattas, och uppgiften läggs då i `STOR_MARGINAL` i skriptet.
- **Exakta svar i matematiken rättas utan marginal** (2026-12-23: 57° ska
  inte godkännas när svaret är 56°). `exakta-svar.js` avgör det per
  svarsfält, och både katalogen och Slumpa uppgifter använder den. Ett svar
  är exakt när facit är ett ändligt decimaltal som står i svarsraden och
  varken frågan, svarsraden eller lösningen fram till svaret har $\approx$,
  "cirka", "avrunda", "med en decimal" eller liknande, och talet inte läses
  av ur en ritad graf eller kommer från en normalfördelning. Årtal, "Avrunda
  talet …" och "hur många måste minst …" räknas också som exakta. I alla
  andra fall är marginalen kvar (`tol`, annars 2 %, eller 1 % när facit har
  minst fyra siffror).
  - Skriv alltså $\approx$ eller "Cirka" i svarsraden när svaret är
    avrundat, och bara då.
  - Blir bedömningen fel: sätt `exakt: true` eller `exakt: false` i `answer`
    eller i posten i `delsvar`. Det går före regeln.
  - Ett avrundat eller nästan rätt svar på en exakt fråga får ett eget
    besked. Kronor får avrundas till hela kronor.
  - Fysiken rättas alltid med marginal och har inget `exakt`.
  - Kör `node .claude/verify-tolerans.js` före commit. Den provar facit,
    svarsradens tal och ±1 i sista siffran mot båda sidornas rättning
    (`--lista` visar varje exakt svar), och olika skrivsätt av rätta svar:
    "x = 5", "1 1/2", "25 %" för 0,25, "1 000" och äkta minustecken.
- **Kör `node .claude/verify-svarsfalt.js` före commit.** Den ger fel när
  frågan ber om par men fälten rättas var för sig, när frågan ber om alla
  lösningar men fältet tar ett enda tal, och när lösningsfälten är
  numrerade. Medvetna undantag (en gräns i ett fält märkt "$k$ större än")
  står i `UNDANTAG` i skriptet med motivering; listan ska bara krympa.

## Lösningsformat

Lösningsförslagen följer samma stil som exempeluppgifterna i teori-texten:

1. **Identifiera formeln** och lös ut sökt variabel om det behövs:
   $$ v_\mathrm{m} = \frac{s}{t} \quad\Leftrightarrow\quad s = v_\mathrm{m} \cdot t $$

2. **Mätvärden i bracket-block** (`\left[ \begin{array}{l} ... \end{array} \right]`)
   efter SI-omvandling.

3. **Beräkningssteg** i math-block — visa hur värdena sätts in.

4. **Svar** på egen rad: `**Svar:** ...`.

Pedagogiska kommentarer (klassiska elev-misstag, generaliseringar) läggs
efter svaret som `**Generell slutsats:** ...`.

## Variabler i övningstext

Fysikaliska variabler skrivs kursivt: `*v*`, `*t*`, `*s*` i markdown-text
(inte inom math-block — där hanterar KaTeX kursiveringen). I math-block:
`\mathrm{}` för bokstavsindex: `v_\mathrm{m}`, inte `v_m`.

I JS-strängar (template literals): dubbla alla backslash —
`$v_\\mathrm{m} = 5{,}0\\ \\mathrm{m/s}$`. Se [CLAUDE.md](CLAUDE.md)
typografi-avsnittet för fullständig regel.
