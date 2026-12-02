# Hjälpmedel i matematikuppgifterna: kriterier

Varje övning och varje exempel i matematiken är markerad med ett av tre
hjälpmedel, som visas som en liten ikon högst upp vid uppgiften
(`hjalpmedel.js`, infört 2026-12-02 på användarens begäran):

| Markering | Ikon | Betyder |
|---|---|---|
| `utan` | överkryssad räknare | Utan räknare |
| `räknare` | räknare | Med räknare |
| `geogebra` | datorskärm med GeoGebras ellips | Med GeoGebra (grafritande eller symbolhanterande digitalt verktyg) |

Det finns inga färdiga kriterier från Skolverket för enskilda uppgifter.
Kriterierna nedan är framtagna ur **mönstren i de nationella proven**: i
matematikproven skrivs delprov B (och från 2022 även C) utan digitala
verktyg, och delprov D med. De nio proven i `data/np/ma*.js` gicks igenom
uppgift för uppgift (269 uppgifter), och PDF:erna i `NP/` bekräftar samma
mönster bakåt till 2011.

## Vad som står i delproven utan digitala verktyg

- **Algebra och exakta tal**: förenkla, faktorisera, utveckla, lös
  ekvationer med heltal eller enkla bråk som lösning, *pq*-formeln med
  snälla rötter ("med algebraisk metod").
- **Exakta svar**: "svara exakt", "bestäm det exakta värdet", $x = \dfrac{\lg 15}{\lg 8}$
  i stället för ett decimaltal, logaritmlagarna, potenslagarna.
- **Avläsning**: ur en given graf, tabell, figur eller enhetscirkel. Även
  "lös ekvationen grafiskt" när grafen redan står i uppgiften.
- **Begrepp och resonemang**: implikation och ekvivalens, "ge ett exempel
  på", "visa att", derivatans och integralens betydelse, asymptoter.
- **Derivering och integrering med reglerna**, standardvinklar (30°, 45°,
  60° och deras motsvarigheter i alla kvadranter), komplexa tal på
  räkneform, polynomdivision.
- Även "ange i decimalform" står här (ppm och promille), så decimalform i
  sig kräver ingen räknare.

## Vad som står i delprov D

- **Med räknare**: verklighetsnära sammanhang med mätvärden och belopp
  (flera gällande siffror), procent och förändringsfaktorer som upphöjs
  ($1{,}035^{8}$), trigonometri i trianglar med vinklar som inte är
  standardvinklar (sin 42°) och inversen till en kvot, sinus- och
  cosinussatsen, logaritmer och rötter som ska ges som decimaltal, svar
  som ska avrundas ("med en decimal", "tre värdesiffror").
- **Med GeoGebra**: uppgiften kräver ett digitalt verktyg ("använd ett
  digitalt verktyg", "grafritande hjälpmedel"), ekvationer som inte går
  att lösa algebraiskt på kursens nivå (exponentialfunktion och polynom i
  samma ekvation, $f'(x) = g'(x)$ med rötter), numerisk derivata och
  integral, skärningar mellan kurvor av olika slag, regression,
  statistik på stora datamängder, normalfördelningens sannolikheter med
  sannolikhetskalkylator, symbolhanterande hjälpmedel (CAS).

## Reglerna, i den ordning de prövas

1. **Frågan säger "utan räknare"** (eller "utan digitala verktyg",
   "huvudräkning"): `utan`.
1b. **Kunskapsfråga om verktyget eller metoden**: frågan nämner GeoGebra,
   ett kommando eller ett digitalt verktyg men frågar hur något skrivs in,
   vilket kommando eller verktyg som används, vad ett mått i tabellen
   betyder eller hur man går tillväga, utan att be om en beräkning:
   `utan`. Den löses utan hjälpmedel (påpekat 2026-12-02: "Hur skrivs
   talet 7,5 när det matas in i GeoGebra?" var markerad GeoGebra).
1c. **Uppgiften löses med formler i ett kalkylblad** (en formel i en cell
   som dras nedåt, "öppnar ett kalkylark"): `kalkylblad`. Att tolka en
   formel som redan står i uppgiften är ingen kalkylbladsuppgift, och
   GeoGebras kalkylblad räknas som GeoGebra.
2. **Frågan kräver ett digitalt verktyg** (GeoGebra, grafritande,
   symbolhanterande, "lös grafiskt" utan given graf, regression):
   `geogebra`. Verktyget nämnt i förbigående räknas inte ("grafen är
   ritad i GeoGebra", "ett digitalt hjälpmedel visar att …").
3. **Lösningen använder GeoGebra** (NLös, Skärning, Integral, verktyget
   Extrempunkt, kalkylbladets statistik, CAS-läget): `geogebra`. En
   parentes som nämner verktyget som alternativ räknas inte.
4. **Frågan begär ett avrundat decimalsvar** ("en decimal",
   "värdesiffror", "avrunda"): `räknare`. Går före "exakt": "svara exakt
   och med två decimaler" kräver räknare.
5. **Frågan begär exakt svar, algebraisk metod eller avläsning** ur en
   given figur: `utan`.
6. **Lösningen räknar fram ett närmevärde** som inte går att få för hand:
   trigonometri med en icke-standardvinkel som evalueras, en vinkel ur
   inversen, en förändringsfaktor med decimaler upphöjd, lg/ln/rot ur
   ett tal som ger decimaler, eller ≈ i en uträkning med tal som har
   flera gällande siffror: `räknare`. Ett ensamt ≈ efter en enkel kvot
   (5/6 ≈ 83 %) räcker inte.
7. **Många tal med flera gällande siffror** i en beräkningsuppgift:
   `räknare`.
8. **Annars**: `utan`.

Kalibrering: `node .claude/hjalpmedel/np-test.js` låter kriterierna gissa
på proven själva. 2026-12-02 fick 154 av 158 uppgifter i delproven utan
digitala verktyg markeringen `utan` (97 %). De fyra som återstår är
resonemang där lösningen gör ett överslag.

## Arbetsgång

- **Ny övning eller nytt exempel i matematiken**: sätt markeringen själv
  efter kriterierna ovan, eller kör `node .claude/hjalpmedel/stampla.js`,
  som bara fyller i uppgifter som saknar markering, och granska
  förslaget. Stämplingen skriver aldrig över en befintlig markering.
- **Markeringen är fel**: ändra den för hand i uppgiften. Det är
  markeringen i uppgiften som gäller, inte kriterierna.
- **Före commit**: `node .claude/verify-hjalpmedel.js`.
  `--avvikelser` listar uppgifter där markeringen skiljer sig från
  kriteriernas förslag.
- Skriv aldrig "utan räknare" i en fråga och markera den med räknare;
  verifieraren ger fel på motsägelser.
