# Brief: kapitelsammanfattningar + repetitionsspel

Varje fysikkapitel avslutas med ett avsnitt **Sammanfattning** (teori-md)
och ett **repetitionsspel** (innehållspaket till `fysik-repetition.html`).
Denna brief styr både format och kvalitet. Den beskriver mallen efter
korrekturläsningen i december 2026. Referensexempel: `data/teori/fy2-5.S.md`
(sammanfattning) och `data/repetition/fy2-5.js` (spelpaket). Kapitlet har
också en enhetskoll (`fysik-enhetskoll.html`): ändras beteckningar, enheter
eller formler i kapitlet ska alla tre följa med.

## Källmaterial

Läs ALLA kapitlets teorifiler (`data/teori/fyN-K.*.md`) innan du skriver.
Sammanfattningen och spelet ska spegla EXAKT genomgångens beteckningar,
enheter och formelskrivning (synk-regeln i CLAUDE.md). Hitta aldrig på
stoff som inte finns i kapitlet.

## Del 1: Sammanfattningen — `data/teori/fyN-K.S.md`

Frontmatter (obligatorisk, exakta fält):

```
---
id: fy1-2.S
title: Sammanfattning
course: Fysik nivå 1
chapter: Rörelse
chapterNumber: 2
section: '2.S'
---
```

Struktur (rubrikerna ska vara dessa, i denna ordning; hoppa över en rubrik
bara om kapitlet saknar sådant innehåll):

```
# Sammanfattning: <Kapitelnamn>

2–3 meningars ingress: vad kapitlet handlade om och vad man ska kunna.

## Begrepp att kunna

Grupperade per avsnitt eller område, med en fet mellanrubrik per grupp:

**Avstånd i rymden**

- **begrepp**: förklaring på en rad (kolon, aldrig tankstreck).

## Formler och tabeller

Ett ::: formel-block per formel, med formelns namn som titel. Beteckningarna
i en lista direkt under ("- *r* = avståndet (m)"), i formelns ordning och
utan "där" före. Bara formler som genomgången har som formelruta.

Sedan tabellerna, var och en med fet mellanrubrik, de som kapitlet behöver:
"Samband som du härleder själv" (Börja med | Då får du),
"Samma bokstav, olika betydelse", "Räkna om enheter" och kapitlets egna
tabeller.

## Samband och metoder

Fet mellanrubrik per område, punktlista med det som inte är rena formler:
metoder steg för steg, diagramtolkning, teckenkonventioner, vanliga fällor.
Avsluta området med "Prova i simuleringen <a class="artikel-lank"
href="…">Namnet</a>." när det finns en simulering.

## Figurer värda att minnas   (valfri)

::: figur-block, var och en med en ledtext före. En figur som är kopierad ur
ett avsnitt hålls identisk med originalet: ändras den ena, ändra den andra.
Rita en egen figur när avsnittets är för detaljerad. Texten ska vara minst
10,5 px på en 390 px bred skärm; annars behövs större text eller en egen
mobilform (dia-bred/dia-smal, se fy2-3.11.md).

## Inför provet

Checklista "Kan du …?" som täcker hela kapitlet, 10–20 punkter
efter kapitlets storlek.
```

Avancerade exempel (avsnitt K.A) hör aldrig till sammanfattningen, spelet
eller enhetskollen.

Typografiregler (från CLAUDE.md — gäller fullt ut):
- md-filer: ENKLA backslash i KaTeX (`\frac`), inline-math `$…$` på EN källrad.
- Variabel + värde + enhet alltid i math-block: `$g = 9{,}82\ \mathrm{m/s^2}$`.
- `F_G` med stort G; decimalkomma; NBSP i värde+enhet i löptext; inga emojis;
  aldrig title case; exakt noll skrivs `0`; inga tankstreck.
- Samma ord som genomgången: protontal och nukleontal, periodtid, nordända
  och sydända.
- Skriv `F_G`, `F_\text{drag}` — build-skriptet gör subscripts upright.

## Del 2: Spelpaketet — `data/repetition/fyN-K.js`

```js
// Repetitionsspel för Fysik nivå 1, kapitel 2: Rörelse.
// Format och regler: .claude/repetition-brief.md
window.REPETITION = window.REPETITION || {};
window.REPETITION['fy1-2'] = {
    course: 'Fysik nivå 1',      // eller 'Fysik nivå 2'
    courseCode: 'fy1',           // 'fy1' | 'fy2'
    chapter: 'Rörelse',          // exakt kapitelnamn ur data/katalog.js
    chapterNumber: 2,
    intro: 'En mening om vad spelet repeterar.',
    stations: [ /* 6–12 stationer, se typerna nedan */ ],
};
```

⚠️ JS-fil ⇒ ALLA backslash i KaTeX dubblas (`$\\dfrac{\\Delta s}{\\Delta t}$`).
Text-fält är "Rich text": vanlig text blandad med `$…$`-segment.
Decimalkomma i KaTeX: `9{,}82`.

### Stationstyper

6–12 stationer beroende på kapitlets storlek, så att varje avsnitt finns
med. Använd helst alla fem typerna. Ordna pedagogiskt: begreppen först
(oftast en `lucka` med titeln "Vilket ord menas?"), sedan formler och
tillämpningar med `par`, `sortera`, `ordna` och `lucka` blandat, och alltid
`blixt` ("Sant eller falskt?") sist.

**par** — para ihop vänsterkort med brickor (dra eller klicka):
```js
{ type: 'par', title: 'Para ihop formel och betydelse',
  instruktion: 'Dra rätt beskrivning till varje formel.',
  pairs: [ { a: '$v_m = \\dfrac{\\Delta s}{\\Delta t}$', b: 'Medelhastighet' }, … ] }
```
4–8 par. `a` = det fasta kortet (gärna formel), `b` = brickan.

**sortera** — dra brickor till rätt låda:
```js
{ type: 'sortera', title: 'Vektor eller skalär?',
  instruktion: 'Sortera storheterna i rätt låda.',
  bins: [ { name: 'Vektor', items: ['hastighet', …] },
          { name: 'Skalär', items: ['tid', …] } ] }
```
2–4 lådor, totalt 6–8 brickor.

**ordna** — ordna brickor i rätt följd (position 1 överst):
```js
{ type: 'ordna', title: 'Ordna efter fart',
  instruktion: 'Ordna hastigheterna från långsammast till snabbast.',
  etikettStart: 'långsammast', etikettSlut: 'snabbast',
  items: ['18 km/h', '10 m/s', …] }   // i KORREKT ordning — blandas av motorn
```
4–7 brickor. Bra för storleksordning, processteg, spektrum, energikedjor och
leden i en härledning. Instruktionen slutar alltid: "Dra brickorna till rätt
plats (eller klicka på två för att byta plats) och tryck sedan på Kontrollera
ordningen."

**lucka** — fyll luckan i påståenden/formler med rätt bricka:
```js
{ type: 'lucka', title: 'Vad ger diagrammet?',
  instruktion: 'Dra rätt storhet till varje lucka.',
  formler: [ { fore: 'Lutningen i ett $s$-$t$-diagram ger', efter: '.', svar: 'hastigheten' }, … ],
  distraktorer: ['tiden', 'medelfarten'] }
```
4–7 rader + 1–3 distraktorer. `fore`/`efter` får vara tomma strängar.

**blixt** — sant eller falskt, ett påstående i taget:
```js
{ type: 'blixt', title: 'Sant eller falskt?',
  instruktion: 'Avgör om påståendet stämmer.',
  pastaenden: [ { text: 'Vid fritt fall i vakuum faller alla föremål lika fort.',
                 sant: true, varfor: 'Utan luftmotstånd får alla föremål accelerationen $g$.' }, … ] }
```
8–13 påståenden, blanda sanna/falska. `varfor` = 1 menings förklaring
(börja INTE med "Rätt!"/"Fel!" — motorn sätter etiketten).

### Kvalitetsregler för spelinnehållet
- Inget svar får avslöjas av formuleringen eller ordningen.
- Brickor inom en station måste vara entydiga — bara EN bricka får passa
  per plats (kontrollera särskilt par/lucka: inga två svar som båda vore rätt).
- Korta brickor (max ~6 ord); formler hellre än prosa.
- Samma typografiregler som ovan (inga emojis, decimalkomma, kursiva
  variabler via `$…$`, enheter rakt).
- Täck kapitlets KÄRNA — det man måste kunna på provet, inte kuriosa.
