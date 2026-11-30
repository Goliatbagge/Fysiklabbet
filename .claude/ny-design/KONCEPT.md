# Ny visuell identitet: "Fält och skala"

Fysiklabbet ska se ut som ett väl genomtänkt instrument, inte som ännu en
AI-byggd landningssida. Två bilder bär identiteten, och båda kommer direkt ur
ämnet:

1. **Fältet.** Fältlinjer, nivåkurvor och grafer ritade med tunn bläckpenna.
   Startsidans hjälte är ett levande elektriskt fält: laddningarna går att dra,
   och muspekaren eller fingret är en provladdning som visar kraftens riktning.
   Fältlinjerna följer sajtens egen regel: pilspetsen sitter mitt på linjen.
2. **Skalan.** Graderingen på en linjal eller ett mätinstrument: korta streck
   var 8:e pixel, långa var 40:e. Den ligger som underkant på sidhuvudet på
   varje sida och som avdelare mellan startsidans sektioner. Det är sajtens
   igenkänningstecken, lika konsekvent som en logotyp.

## Palett

| Namn | Värde | Används till |
|---|---|---|
| Kalk | `#F4F5F1` | Sidans botten. Svalt, nästan vitt, aldrig krämgult. |
| Kalk, upphöjd | `#E8EAE4` | Paneler, flikar, inaktiva knappar |
| Vitt | `#FFFFFF` | Kort, menyer, exempelrutor |
| Bläck | `#121614` | Text, linjer, mörka ytor |
| Bläck, mjukt | `#3B4440` | Sekundär text |
| Bläck, dämpat | `#5C6560` | Etiketter (kontrast 5,3:1 mot Kalk) |
| Mätvisare (cinnoberröd) | `#C23A15` | Accent: aktiva markeringar, positiv laddning, länkar (4,9:1) |
| Kobolt | `#1F3FBF` | Andra accent: negativ laddning, fokusram, matematik |
| Signal | `#DCEA3E` | Sparsam markeringsfärg med bläcktext, aldrig text i sig själv |

Inga gradienter, ingen glaseffekt, inga glödande fläckar. Ytor skiljs åt med
hårfina linjer (1 px bläck med låg täckning), inte med mjuka skuggor.

## Typografi

- **Rubriker: Red Hat Display, vikt 900 för stora rubriker och 700–800 för
  mindre** (ägarens val 2026-11-20, efter att Archivo i bred skärning kändes
  tillplattad på höjden). Tydliga, runda och höga versaler som syns på håll.
  Rubrikerna är raka och enfärgade, utan ett kursivt ord i accentfärg.
  Spärrningen är −0,02 em i stora rubriker och tätare än så aldrig.
  Ingen font-stretch på rubrikerna.
- **Brödtext och gränssnitt: Schibsted Grotesk.** En nordisk tidningsgrotesk,
  byggd för långa texter. Brödtexten i teorin blir minst lika läsbar som förut.
- **Mätvärden: Martian Mono**, endast för tal (datum, avsnittsnummer,
  avläsningar), i vanlig gemen stil utan glest teckenavstånd. Inga
  versala maskinskriftsetiketter ovanför rubriker.

## Former

- Hörnradie 3 px på knappar och kort, rak kant på sektioner. Inga pillerformer
  utom för reglage som är runda av naturen.
- Kursvalet byggs som ett **periodiskt system**: varje nivå är en kvadratisk
  ruta med antalet avsnitt i hörnet (som atomnumret) och nivåbeteckningen stort
  i mitten. Fysik är cinnoberröd, Matematik kobolt, Matematik fortsättning
  signalgul.
- Funktionerna (pennlösningar, simuleringar, prov, övningar, verktyg) ligger i
  ett linjerat rutnät som ett datablad, med hårfina avgränsningslinjer i stället
  för flytande kort.

## Principer

- Lugnt i grunden, modigt i detaljerna: stora tunga rubriker, en färg i taget.
- Rörelse bara där den förklarar något (fältet), aldrig dekorativ. Fältet ritas
  om bara när något ändras, pausar när det inte syns och står still vid
  reducerad rörelse.
- Teorisidornas läsbarhet går före allt: blockrutorna behåller sina färger,
  formler och figurer rörs inte.

## Tillägg efter första granskningen (2026-11-20)

- **Mobilmenyn:** på skärmar under 600 px står logga och knappen Meny på en
  rad och sökrutan under. Menyn fälls ut som ett ark under sidhuvudet, med
  skalan som underkant. Knappen läggs in av `sidhuvud.js`, som laddas på alla
  sidor med huvudmenyn. Utan skriptet radbryts menyn som förut.
- **Teorins rutor:** samma fyra familjer som förut (grönt för formel och tips,
  cinnober för demo, härledning, kuriosa och förklaring, kobolt för
  fördjupning, vitt för exempel och sammanfattning), med tunn kant, liten
  hörnradie och en tjockare linje i överkant i rutans egen färg.
- **Fältet i hjälten** ritas bara om när något ändras. Pilspetsarna sitter vid
  en fast båglängd från laddningen och följer sin linje medan man drar.
- **Sidfoten:** "Skapad av Sam Skoglund" med länk till om.html.
