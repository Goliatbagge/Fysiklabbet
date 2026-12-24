---
id: ma1c-4.9
title: Ekvationslösning med grafritande hjälpmedel
course: Matematik nivå 1c
chapter: Räta linjer och funktioner
chapterNumber: 4
section: '4.9'
---

# Ekvationslösning med grafritande hjälpmedel

När vi löser ekvationer med hjälp av grafer kallas det en **grafisk lösning**.
Vi kan då använda grafritande hjälpmedel, till exempel GeoGebra.

::: formel "Lösa ekvationer med grafritande hjälpmedel"
Vi har en ekvation $\mathrm{VL} = \mathrm{HL}$, där VL är vänsterledet och HL är högerledet.

1. Rita graferna till $y = \mathrm{VL}$ och $y = \mathrm{HL}$ i GeoGebra.
2. Ta fram skärningspunkten. Där är VL och HL lika stora.
3. Läs av skärningspunktens *x*-koordinat. Den är lösningen till
   ekvationen.

Skär graferna varandra i flera punkter har ekvationen en lösning för varje
punkt. Skär de aldrig varandra saknar ekvationen lösning.
:::

::: exempel "Exempel 1 — Grafisk lösning av en ekvation (Grund)"
hjälpmedel: geogebra
**Lös ekvationen $3x - 5 = -x + 3$ med grafritande hjälpmedel.**

::: handskrift
typ: grafiskekv
:::

::: textlosning
$\mathrm{VL} = 3x - 5$ och $\mathrm{HL} = -x + 3$.

I filmen nedan visas hela lösningen i GeoGebra Classic, från inmatningsfältet till skärningspunkten. Stegen står också beskrivna under filmen.

::: video
ankare: geogebra-grafisk-losning
titel: Hela lösningen i GeoGebra Classic, steg för steg.
fil: media/video/geogebra-grafisk-losning.mp4
affisch: media/video/geogebra-grafisk-losning.jpg
källa: Inspelad i GeoGebra Classic
länk: https://www.geogebra.org/classic
:::

Vi klickar i *Inmatningsfältet* uppe till vänster, skriver $y = 3x - 5$
och trycker Enter. Sedan skriver vi $y = -x + 3$ och trycker Enter. Då ritas
de här graferna:

::: figur
<img src="media/bilder/teori/geogebra-grafisk-grafer.jpg" alt="GeoGebra Classic med linjerna f: y = 3x − 5 och g: y = −x + 3 i algebrafönstret till vänster och de två linjerna i ritområdet till höger. Linjerna korsar varandra." width="960" height="480" loading="lazy">

Linjerna får namnen f och g i algebrafönstret.
:::

Vi tar fram skärningspunkten med verktyget *Skärning mellan två objekt*.
Det ligger bland punktverktygen: vi klickar på den andra knappen i
verktygsraden, och en meny fälls ut.

::: figur
<img src="media/bilder/teori/geogebra-grafisk-verktyg.jpg" alt="Punktverktygens meny är utfälld under den andra knappen i verktygsraden, och muspekaren står på Skärning mellan två objekt." width="560" height="400" loading="lazy">

Skärning mellan två objekt är det fjärde verktyget i menyn.
:::

Vi klickar på den ena linjen och sedan på den andra. Skärningspunkten
markeras med bokstaven A, och i algebrafönstret till vänster kan vi läsa av
dess koordinater:

::: figur
<img src="media/bilder/teori/geogebra-grafisk-skarning.jpg" alt="Skärningspunkten A är markerad där linjerna korsar varandra. I algebrafönstret står A = Skärning(f, g) = (2, 1)." width="960" height="480" loading="lazy">

I algebrafönstret står A = Skärning(f, g) = (2, 1).
:::

Vi ser att skärningspunktens *x*-koordinat är 2, så lösningen är $x = 2$.

**Svar:** $x = 2$
:::
:::

::: exempel "Exempel 2 — Decimaltal och en potens (Grund)"
hjälpmedel: geogebra
**Lös ekvationen $0{,}5x^3 + 1{,}2 = 2{,}7$ med grafritande hjälpmedel. Ange lösningen med tre decimaler.**

::: handskrift
typ: grafiskpotens
:::

::: textlosning
$\mathrm{VL} = 0{,}5x^3 + 1{,}2$ och $\mathrm{HL} = 2{,}7$.

Vi ritar graferna $y = 0{,}5x^3 + 1{,}2$ och $y = 2{,}7$. I GeoGebra
skrivs decimaltal med punkt, och upphöjt till skrivs med tecknet `^`.
På ett svenskt tangentbord får du `^` med Skift och tangenten till höger
om Å. Tryck sedan på mellanslag, så att tecknet kommer fram.

Vi skriver alltså `y=0.5x^3+1.2` i *Inmatningsfältet*. När vi har
skrivit `^` hamnar markören uppe i exponenten. Där skriver vi 3, och sedan
trycker vi på högerpilen (→) så att markören kommer ned på raden igen.
Först då skriver vi `+1.2`. Annars hamnar även $+\,1{,}2$ i exponenten.
Vi trycker Enter och skriver sedan `y=2.7` och Enter.

Kurvan och den vågräta linjen skär varandra i en punkt. Vi tar fram
skärningspunkten med verktyget *Skärning mellan två objekt*, som i
exempel 1. I algebrafönstret står `A = (1.44, 2.7)`.

GeoGebra visar bara två decimaler från början, men uppgiften vill ha tre.
Så här ändrar vi antalet decimaler:

1. Klicka på menyknappen med de tre strecken uppe till höger.
2. Välj **Inställningar**.
3. På fliken **Allmänt** finns rutan **Antal decimaler**. Välj
   **3 decimaler**.

Nu står det `A = (1.442, 2.7)` i algebrafönstret. Skärningspunktens
*x*-koordinat är lösningen. Väljer vi 10 decimaler visar GeoGebra
`1.4422495703`, och decimalerna tar aldrig slut. Därför måste lösningen
avrundas, och uppgiften säger att vi ska avrunda till tre decimaler.

Kontroll genom insättning: $x = 1{,}442$ ger

$$ \mathrm{VL} = 0{,}5 \cdot 1{,}442^3 + 1{,}2 \approx 2{,}699 $$

Det är nästan lika med $\mathrm{HL} = 2{,}7$. Den lilla skillnaden kommer av avrundningen.

**Svar:** $x \approx 1{,}442$
:::
:::

::: exempel "Exempel 3 — Grafisk lösning av en olikhet (Mellan)"
hjälpmedel: geogebra
**Lös olikheten $-2x + 5 < x - 4$.**

::: handskrift
typ: grafiskolikhet
:::

::: textlosning
$\mathrm{VL} = -2x + 5$ och $\mathrm{HL} = x - 4$.

Vi gör på motsvarande sätt som med en ekvation och ritar graferna
$y = -2x + 5$ och $y = x - 4$ (vi sätter *y* = framför vänster och höger
led). I filmen nedan visas hela lösningen i GeoGebra Classic. Stegen står
också beskrivna under filmen.

::: video
ankare: geogebra-grafisk-olikhet
titel: Olikheten −2x + 5 < x − 4 löses grafiskt i GeoGebra Classic.
fil: media/video/geogebra-grafisk-olikhet.mp4
affisch: media/video/geogebra-grafisk-olikhet.jpg
källa: Inspelad i GeoGebra Classic
länk: https://www.geogebra.org/classic
:::

Vi skriver $y = -2x + 5$ i *Inmatningsfältet* och trycker Enter, och sedan
$y = x - 4$ och Enter. Linjerna får namnen f och g:

::: figur
<img src="media/bilder/teori/geogebra-olikhet-grafer.jpg" alt="GeoGebra Classic med linjerna f: y = −2x + 5 och g: y = x − 4 i algebrafönstret till vänster och de två linjerna i ritområdet till höger. Linjerna korsar varandra." width="960" height="480" loading="lazy">

Linjen f lutar nedåt och linjen g uppåt.
:::

Med verktyget *Skärning mellan två objekt* (bland punktverktygen, som i
exempel 1) klickar vi på den ena linjen och sedan på den andra:

::: figur
<img src="media/bilder/teori/geogebra-olikhet-skarning.jpg" alt="Skärningspunkten A är markerad där linjerna korsar varandra. I algebrafönstret står A = Skärning(f, g) = (3, −1)." width="960" height="480" loading="lazy">

I algebrafönstret står A = Skärning(f, g) = (3, −1).
:::

Vi ska nu avgöra när $-2x + 5$ är **mindre än** $x - 4$. Det är det när
linjen $y = -2x + 5$ ligger *under*
linjen $y = x - 4$. Det gör den *till höger* om skärningspunkten, det vill säga
när $x > 3$.

::: figur
<img src="media/bilder/teori/geogebra-olikhet-under.jpg" alt="Muspekaren följer linjen f till höger om skärningspunkten A, där f ligger under linjen g." width="960" height="480" loading="lazy">

Till höger om A ligger linjen f under linjen g.
:::

Kontroll med $x = 4$: $\mathrm{VL} = -2 \cdot 4 + 5 = -3$ och $\mathrm{HL} = 4 - 4 = 0$. Eftersom $-3 < 0$ gäller olikheten.

**Svar:** $x > 3$
:::
:::

::: härledning "Tips om GeoGebra: tal och tecken"
**Decimaltal**

Decimaltal i GeoGebra skrivs med punkt i stället för decimalkomma: **7,5
skrivs 7.5**. Linjen $y = 7{,}5x + 3$ skrivs alltså `y=7.5x+3`.

**Mellanslag**

Skriv utan mellanslag runt räknetecken och likhetstecken. GeoGebra kan tolka
ett mellanslag som ett gångertecken.

**Upphöjt till**

Upphöjt till skrivs med tecknet `^`: $x^3$ skrivs `x^3`. Efter `^` står
markören i exponenten, så tryck på högerpilen (→) innan du skriver
resten av uttrycket. Gör likadant efter ett bråk, så att resten inte hamnar i
nämnaren.

**Gånger**

Gånger skrivs med tecknet `*`: $y = 70 \cdot 0{,}96^x$ skrivs
`y=70*0.96^x`.
:::

::: härledning "Tips om GeoGebra: decimaler, variabler och glidare"
**Antal decimaler**

GeoGebra avrundar till två decimaler. Vill du se fler eller färre
decimaler, till exempel i en skärningspunkts koordinater, klickar du på
menyknappen (de tre strecken uppe till höger) och väljer
**Inställningar**. På fliken **Allmänt** väljer du antal i rutan
**Antal decimaler**. Med knappen **Spara inställningar** gäller valet
även nästa gång du öppnar GeoGebra.

**Variabler**

När vi ritar grafer i GeoGebra ska variablerna heta *x* och *y*. I
$y = 13t + 5$ byter vi därför ut *t* mot *x* och skriver `y=13x+5`.
Skärningspunktens *x*-koordinat är då värdet på *t*.

**Glidare**

Skriver vi en annan bokstav än *x* och *y*, till exempel `y=k`, skapar
GeoGebra en **glidare** för *k*. När vi drar i den ändras *k*, och vi ser
direkt vad som händer med grafen.
:::

::: sammanfattning "Sammanfattning"

::: sampunkt "Grafisk lösning"
1. Rita $y = \mathrm{VL}$ och $y = \mathrm{HL}$ som var sin graf.
2. Ta fram **skärningspunkten**.
3. Skärningspunktens ***x*-koordinat** är lösningen.
4. Flera skärningspunkter ger flera lösningar.
:::

::: sampunkt "Olikheter grafiskt"
- Rita båda leden på samma sätt.
- Avläs **vilket intervall** där den ena grafen ligger över eller under
  den andra.
- $-2x + 5 < x - 4$ har skärningen i $x = 3$, och svaret blir
  $x > 3$.

::: figur
<svg viewBox="20 -4 150 116" width="190" height="147" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="Linjerna y lika med minus 2x plus 5 och y lika med x minus 4 skär varandra där x är 3. Till höger om skärningen ligger den blå linjen y lika med x minus 4 överst, så olikheten minus 2x plus 5 mindre än x minus 4 gäller för x större än 3, markerat med rött på x-axeln."><line x1="24.4" y1="64" x2="128.2" y2="64" stroke="#1f2530" stroke-width="1.5" stroke-linecap="butt"/><polygon points="137.2,64 128.2,68 128.2,60" fill="#1f2530"/><line x1="34" y1="110.8" x2="34" y2="9.4" stroke="#1f2530" stroke-width="1.5" stroke-linecap="butt"/><polygon points="34,0.4 38,9.4 30,9.4" fill="#1f2530"/><text x="135.2" y="81" font-size="15" text-anchor="end" fill="#1f2530"><tspan font-style="italic">x</tspan></text><text x="42" y="10.4" font-size="15" fill="#1f2530"><tspan font-style="italic">y</tspan></text><line x1="31.6" y1="-0.8" x2="83.2" y2="102.4" stroke="#1f2530" stroke-width="2.2"/><line x1="44.8" y1="101.2" x2="120.4" y2="25.6" stroke="#2563c9" stroke-width="2.2"/><line x1="70" y1="64" x2="112.8" y2="64" stroke="#c8324a" stroke-width="3.4" stroke-linecap="butt"/><polygon points="122.8,64 112.8,69 112.8,59" fill="#c8324a"/><circle cx="70" cy="64" r="4.5" fill="#f7f2e8" stroke="#c8324a" stroke-width="2"/><line x1="70" y1="76" x2="70" y2="69" stroke="#1f2530" stroke-width="1.3" stroke-dasharray="5 4"/><circle cx="70" cy="76" r="3.4" fill="#1f2530"/><text x="88.2" y="106.4" font-size="15" fill="#1f2530"><tspan font-style="italic">y</tspan> = −2<tspan font-style="italic">x</tspan> + 5</text><text x="114.4" y="23.6" font-size="15" text-anchor="end" fill="#2563c9"><tspan font-style="italic">y</tspan> = <tspan font-style="italic">x</tspan> − 4</text><text x="98.8" y="83" font-size="15" text-anchor="middle" fill="#c8324a"><tspan font-style="italic">x</tspan> &gt; 3</text></svg>
:::
:::

::: sampunkt "GeoGebra: tal och tecken"
- Skriv **punkt** i stället för decimalkomma.
- $y = 7{,}5x + 3$ skrivs `y=7.5x+3`.
- Upphöjt till skrivs `^`: $x^3$ blir `x^3`.
- Gånger skrivs `*`.
- Skriv **utan mellanslag**.
- Fler decimaler: menyn, **Inställningar**, **Antal decimaler**.
:::

::: sampunkt "GeoGebra: variabler"
- Variablerna ska heta *x* och *y* när vi ritar grafer.
- $y = 13t + 5$ skrivs `y=13x+5`.
- Kom ihåg att **tolka tillbaka** svaret till den ursprungliga variabeln.
:::

::: sampunkt "Redovisning"
- Skriv **vilka grafer du ritade** och skärningspunktens koordinater.
- Kontrollera lösningen genom att sätta in den i båda leden.
:::
:::
