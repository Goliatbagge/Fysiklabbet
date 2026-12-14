---
id: ma2a-3.4
title: Andragradsfunktioner med digitala verktyg
course: Matematik nivå 2a
chapter: Andragradsfunktioner
chapterNumber: 3
section: '3.4'
---

# Andragradsfunktioner med digitala verktyg

Ekvationer och funktioner med krångliga tal löses snabbast med ett
digitalt verktyg, till exempel GeoGebra eller en grafräknare. Verktyget
ritar grafen och räknar ut nollställen, extrempunkter och
skärningspunkter. Din uppgift är att välja rätt kommando, tolka det
verktyget visar och svara på frågan.

::: formel "Kommandon i GeoGebra"
Skriv först in funktionen, till exempel $f(x) = 2x^2 - 5x - 4$.

- **Nollställen(f)** ger var grafen skär $x$-axeln, alltså lösningarna
  till $f(x) = 0$.
- **Extrempunkt(f)** ger parabelns maximi- eller minimipunkt.
- **Skärning(f, g)** ger punkterna där graferna till $f$ och $g$ möts.
  Med $g(x) = 5$ får du lösningarna till $f(x) = 5$.
- **f(3)** ger funktionsvärdet när $x = 3$.
:::

En andragradsekvation som inte har formen $f(x) = 0$ skrivs om först,
eller löses med Skärning. Ekvationen $x^2 = 3x + 5$ kan till exempel
skrivas $x^2 - 3x - 5 = 0$.

::: tips "Så redovisar du"
Ett svar från ett digitalt verktyg ska gå att följa. Skriv

- vilken funktion du skrev in,
- vilket kommando du använde och vad det gav,
- svaret, avrundat så som frågan begär och med enhet.

Verktyget visar oftast avrundade värden. Skriv då $\approx$, inte $=$.
:::

::: exempel "Exempel 1 — Lös en andragradsekvation"
hjälpmedel: geogebra
**Lös ekvationen $2x^2 - 5x - 4 = 0$ med ett digitalt verktyg. Svara med två decimaler.**

::: handskrift
typ: ma2a-ggbnollst
:::

::: textlosning
Vi skriver in $f(x) = 2x^2 - 5x - 4$ i GeoGebra. Lösningarna till ekvationen
är funktionens nollställen. Kommandot Nollställen(f) ger punkterna
$(-0{,}64;\ 0)$ och $(3{,}14;\ 0)$.

**Svar:** $x_1 \approx -0{,}64$ och $x_2 \approx 3{,}14$
:::
:::

::: exempel "Exempel 2 — Vinsten och priset"
hjälpmedel: geogebra
::: variant standard
**Ett kafé säljer smoothies. Vinsten i kronor per dag när en smoothie kostar $x$ kr är $V(x) = -2x^2 + 180x - 2\,550$.<br>a) Vilket pris ger den största vinsten, och hur stor är den?<br>b) Inom vilket prisintervall går verksamheten med vinst? Avrunda till hela kronor.**

::: handskrift
typ: ma2a-ggbvinst
variant: standard
:::

::: textlosning
a) Vi skriver in $V(x) = -2x^2 + 180x - 2\,550$ i GeoGebra. Grafen är en parabel som vänder nedåt, så den har en maximipunkt. Kommandot Extrempunkt(V) ger punkten $(45, 1\,500)$.

**Svar:** Priset 45 kr ger den största vinsten, 1 500 kr per dag.

b) Verksamheten går med vinst när $V(x) > 0$, alltså mellan nollställena. Kommandot Nollställen(V) ger

$$ x_1 \approx 17{,}6 \quad \text{och} \quad x_2 \approx 72{,}4 $$

Mellan nollställena ligger grafen ovanför $x$-axeln.

**Svar:** Priser mellan cirka 18 kr och 72 kr ger vinst.
:::
:::

::: variant barn
**Ett fritidsföretag ordnar dagläger för barn. Vinsten i kronor per dag när avgiften är $x$ kr per barn är $V(x) = -x^2 + 300x - 16\,500$.<br>a) Vilket pris ger den största vinsten, och hur stor är den?<br>b) Inom vilket prisintervall går verksamheten med vinst? Avrunda till hela kronor.**

::: handskrift
typ: ma2a-ggbvinst
variant: barn
:::

::: textlosning
a) Vi skriver in $V(x) = -x^2 + 300x - 16\,500$ i GeoGebra. Grafen är en parabel som vänder nedåt, så den har en maximipunkt. Kommandot Extrempunkt(V) ger punkten $(150, 6\,000)$.

**Svar:** Priset 150 kr ger den största vinsten, 6 000 kr per dag.

b) Verksamheten går med vinst när $V(x) > 0$, alltså mellan nollställena. Kommandot Nollställen(V) ger

$$ x_1 \approx 72{,}5 \quad \text{och} \quad x_2 \approx 227{,}5 $$

Mellan nollställena ligger grafen ovanför $x$-axeln.

**Svar:** Priser mellan cirka 73 kr och 227 kr ger vinst.
:::
:::

::: variant bygg
**En byggfirma hyr ut ställningar. Vinsten i kronor per månad när hyran är $x$ kr per dag är $V(x) = -3x^2 + 2\,400x - 390\,000$.<br>a) Vilket pris ger den största vinsten, och hur stor är den?<br>b) Inom vilket prisintervall går verksamheten med vinst? Avrunda till hela kronor.**

::: handskrift
typ: ma2a-ggbvinst
variant: bygg
:::

::: textlosning
a) Vi skriver in $V(x) = -3x^2 + 2\,400x - 390\,000$ i GeoGebra. Grafen är en parabel som vänder nedåt, så den har en maximipunkt. Kommandot Extrempunkt(V) ger punkten $(400, 90\,000)$.

**Svar:** Priset 400 kr ger den största vinsten, 90 000 kr per månad.

b) Verksamheten går med vinst när $V(x) > 0$, alltså mellan nollställena. Kommandot Nollställen(V) ger

$$ x_1 \approx 226{,}8 \quad \text{och} \quad x_2 \approx 573{,}2 $$

Mellan nollställena ligger grafen ovanför $x$-axeln.

**Svar:** Priser mellan cirka 227 kr och 573 kr ger vinst.
:::
:::

::: variant el
**Ett elföretag gör kontroller av elen i villor. Vinsten i kronor per månad när en kontroll kostar $x$ kr är $V(x) = -x^2 + 1\,200x - 260\,000$.<br>a) Vilket pris ger den största vinsten, och hur stor är den?<br>b) Inom vilket prisintervall går verksamheten med vinst? Avrunda till hela kronor.**

::: handskrift
typ: ma2a-ggbvinst
variant: el
:::

::: textlosning
a) Vi skriver in $V(x) = -x^2 + 1\,200x - 260\,000$ i GeoGebra. Grafen är en parabel som vänder nedåt, så den har en maximipunkt. Kommandot Extrempunkt(V) ger punkten $(600, 100\,000)$.

**Svar:** Priset 600 kr ger den största vinsten, 100 000 kr per månad.

b) Verksamheten går med vinst när $V(x) > 0$, alltså mellan nollställena. Kommandot Nollställen(V) ger

$$ x_1 \approx 283{,}8 \quad \text{och} \quad x_2 \approx 916{,}2 $$

Mellan nollställena ligger grafen ovanför $x$-axeln.

**Svar:** Priser mellan cirka 284 kr och 916 kr ger vinst.
:::
:::

::: variant fordon
**En verkstad byter däck. Vinsten i kronor per vecka när ett däckbyte kostar $x$ kr är $V(x) = -2x^2 + 1\,600x - 270\,000$.<br>a) Vilket pris ger den största vinsten, och hur stor är den?<br>b) Inom vilket prisintervall går verksamheten med vinst? Avrunda till hela kronor.**

::: handskrift
typ: ma2a-ggbvinst
variant: fordon
:::

::: textlosning
a) Vi skriver in $V(x) = -2x^2 + 1\,600x - 270\,000$ i GeoGebra. Grafen är en parabel som vänder nedåt, så den har en maximipunkt. Kommandot Extrempunkt(V) ger punkten $(400, 50\,000)$.

**Svar:** Priset 400 kr ger den största vinsten, 50 000 kr per vecka.

b) Verksamheten går med vinst när $V(x) > 0$, alltså mellan nollställena. Kommandot Nollställen(V) ger

$$ x_1 \approx 241{,}9 \quad \text{och} \quad x_2 \approx 558{,}1 $$

Mellan nollställena ligger grafen ovanför $x$-axeln.

**Svar:** Priser mellan cirka 242 kr och 558 kr ger vinst.
:::
:::

::: variant frisor
**En salong klipper herrar. Vinsten i kronor per månad när en klippning kostar $x$ kr är $V(x) = -x^2 + 700x - 77\,500$.<br>a) Vilket pris ger den största vinsten, och hur stor är den?<br>b) Inom vilket prisintervall går verksamheten med vinst? Avrunda till hela kronor.**

::: handskrift
typ: ma2a-ggbvinst
variant: frisor
:::

::: textlosning
a) Vi skriver in $V(x) = -x^2 + 700x - 77\,500$ i GeoGebra. Grafen är en parabel som vänder nedåt, så den har en maximipunkt. Kommandot Extrempunkt(V) ger punkten $(350, 45\,000)$.

**Svar:** Priset 350 kr ger den största vinsten, 45 000 kr per månad.

b) Verksamheten går med vinst när $V(x) > 0$, alltså mellan nollställena. Kommandot Nollställen(V) ger

$$ x_1 \approx 137{,}9 \quad \text{och} \quad x_2 \approx 562{,}1 $$

Mellan nollställena ligger grafen ovanför $x$-axeln.

**Svar:** Priser mellan cirka 138 kr och 562 kr ger vinst.
:::
:::

::: variant handel
**En butik säljer mössor. Vinsten i kronor per månad när en mössa kostar $x$ kr är $V(x) = -4x^2 + 1\,200x - 60\,000$.<br>a) Vilket pris ger den största vinsten, och hur stor är den?<br>b) Inom vilket prisintervall går verksamheten med vinst? Avrunda till hela kronor.**

::: handskrift
typ: ma2a-ggbvinst
variant: handel
:::

::: textlosning
a) Vi skriver in $V(x) = -4x^2 + 1\,200x - 60\,000$ i GeoGebra. Grafen är en parabel som vänder nedåt, så den har en maximipunkt. Kommandot Extrempunkt(V) ger punkten $(150, 30\,000)$.

**Svar:** Priset 150 kr ger den största vinsten, 30 000 kr per månad.

b) Verksamheten går med vinst när $V(x) > 0$, alltså mellan nollställena. Kommandot Nollställen(V) ger

$$ x_1 \approx 63{,}4 \quad \text{och} \quad x_2 \approx 236{,}6 $$

Mellan nollställena ligger grafen ovanför $x$-axeln.

**Svar:** Priser mellan cirka 63 kr och 237 kr ger vinst.
:::
:::

::: variant hotell
**Ett hotell hyr ut dubbelrum. Vinsten i kronor per månad när ett rum kostar $x$ kr per natt är $V(x) = -x^2 + 2\,400x - 1\,020\,000$.<br>a) Vilket pris ger den största vinsten, och hur stor är den?<br>b) Inom vilket prisintervall går verksamheten med vinst? Avrunda till hela kronor.**

::: handskrift
typ: ma2a-ggbvinst
variant: hotell
:::

::: textlosning
a) Vi skriver in $V(x) = -x^2 + 2\,400x - 1\,020\,000$ i GeoGebra. Grafen är en parabel som vänder nedåt, så den har en maximipunkt. Kommandot Extrempunkt(V) ger punkten $(1\,200, 420\,000)$.

**Svar:** Priset 1 200 kr ger den största vinsten, 420 000 kr per månad.

b) Verksamheten går med vinst när $V(x) > 0$, alltså mellan nollställena. Kommandot Nollställen(V) ger

$$ x_1 \approx 551{,}9 \quad \text{och} \quad x_2 \approx 1\,848{,}1 $$

Mellan nollställena ligger grafen ovanför $x$-axeln.

**Svar:** Priser mellan cirka 552 kr och 1 848 kr ger vinst.
:::
:::

::: variant industri
**En fabrik tillverkar en reservdel. Vinsten i kronor per vecka när en reservdel kostar $x$ kr är $V(x) = -50x^2 + 4\,000x - 50\,000$.<br>a) Vilket pris ger den största vinsten, och hur stor är den?<br>b) Inom vilket prisintervall går verksamheten med vinst? Avrunda till hela kronor.**

::: handskrift
typ: ma2a-ggbvinst
variant: industri
:::

::: textlosning
a) Vi skriver in $V(x) = -50x^2 + 4\,000x - 50\,000$ i GeoGebra. Grafen är en parabel som vänder nedåt, så den har en maximipunkt. Kommandot Extrempunkt(V) ger punkten $(40, 30\,000)$.

**Svar:** Priset 40 kr ger den största vinsten, 30 000 kr per vecka.

b) Verksamheten går med vinst när $V(x) > 0$, alltså mellan nollställena. Kommandot Nollställen(V) ger

$$ x_1 \approx 15{,}5 \quad \text{och} \quad x_2 \approx 64{,}5 $$

Mellan nollställena ligger grafen ovanför $x$-axeln.

**Svar:** Priser mellan cirka 16 kr och 64 kr ger vinst.
:::
:::

::: variant natur
**En gård håller ridlektioner. Vinsten i kronor per månad när en lektion kostar $x$ kr är $V(x) = -2x^2 + 1\,200x - 120\,000$.<br>a) Vilket pris ger den största vinsten, och hur stor är den?<br>b) Inom vilket prisintervall går verksamheten med vinst? Avrunda till hela kronor.**

::: handskrift
typ: ma2a-ggbvinst
variant: natur
:::

::: textlosning
a) Vi skriver in $V(x) = -2x^2 + 1\,200x - 120\,000$ i GeoGebra. Grafen är en parabel som vänder nedåt, så den har en maximipunkt. Kommandot Extrempunkt(V) ger punkten $(300, 60\,000)$.

**Svar:** Priset 300 kr ger den största vinsten, 60 000 kr per månad.

b) Verksamheten går med vinst när $V(x) > 0$, alltså mellan nollställena. Kommandot Nollställen(V) ger

$$ x_1 \approx 126{,}8 \quad \text{och} \quad x_2 \approx 473{,}2 $$

Mellan nollställena ligger grafen ovanför $x$-axeln.

**Svar:** Priser mellan cirka 127 kr och 473 kr ger vinst.
:::
:::

::: variant restaurang
**En restaurang säljer lunch. Vinsten i kronor per vecka när en lunch kostar $x$ kr är $V(x) = -10x^2 + 2\,200x - 101\,000$.<br>a) Vilket pris ger den största vinsten, och hur stor är den?<br>b) Inom vilket prisintervall går verksamheten med vinst? Avrunda till hela kronor.**

::: handskrift
typ: ma2a-ggbvinst
variant: restaurang
:::

::: textlosning
a) Vi skriver in $V(x) = -10x^2 + 2\,200x - 101\,000$ i GeoGebra. Grafen är en parabel som vänder nedåt, så den har en maximipunkt. Kommandot Extrempunkt(V) ger punkten $(110, 20\,000)$.

**Svar:** Priset 110 kr ger den största vinsten, 20 000 kr per vecka.

b) Verksamheten går med vinst när $V(x) > 0$, alltså mellan nollställena. Kommandot Nollställen(V) ger

$$ x_1 \approx 65{,}3 \quad \text{och} \quad x_2 \approx 154{,}7 $$

Mellan nollställena ligger grafen ovanför $x$-axeln.

**Svar:** Priser mellan cirka 65 kr och 155 kr ger vinst.
:::
:::

::: variant vvs
**En VVS-firma gör service på värmepumpar. Vinsten i kronor per månad när en service kostar $x$ kr är $V(x) = -x^2 + 1\,800x - 610\,000$.<br>a) Vilket pris ger den största vinsten, och hur stor är den?<br>b) Inom vilket prisintervall går verksamheten med vinst? Avrunda till hela kronor.**

::: handskrift
typ: ma2a-ggbvinst
variant: vvs
:::

::: textlosning
a) Vi skriver in $V(x) = -x^2 + 1\,800x - 610\,000$ i GeoGebra. Grafen är en parabel som vänder nedåt, så den har en maximipunkt. Kommandot Extrempunkt(V) ger punkten $(900, 200\,000)$.

**Svar:** Priset 900 kr ger den största vinsten, 200 000 kr per månad.

b) Verksamheten går med vinst när $V(x) > 0$, alltså mellan nollställena. Kommandot Nollställen(V) ger

$$ x_1 \approx 452{,}8 \quad \text{och} \quad x_2 \approx 1\,347{,}2 $$

Mellan nollställena ligger grafen ovanför $x$-axeln.

**Svar:** Priser mellan cirka 453 kr och 1 347 kr ger vinst.
:::
:::

::: variant vard
**Ett företag håller kurser i hjärt-lungräddning. Vinsten i kronor per månad när en kursplats kostar $x$ kr är $V(x) = -2x^2 + 2\,000x - 400\,000$.<br>a) Vilket pris ger den största vinsten, och hur stor är den?<br>b) Inom vilket prisintervall går verksamheten med vinst? Avrunda till hela kronor.**

::: handskrift
typ: ma2a-ggbvinst
variant: vard
:::

::: textlosning
a) Vi skriver in $V(x) = -2x^2 + 2\,000x - 400\,000$ i GeoGebra. Grafen är en parabel som vänder nedåt, så den har en maximipunkt. Kommandot Extrempunkt(V) ger punkten $(500, 100\,000)$.

**Svar:** Priset 500 kr ger den största vinsten, 100 000 kr per månad.

b) Verksamheten går med vinst när $V(x) > 0$, alltså mellan nollställena. Kommandot Nollställen(V) ger

$$ x_1 \approx 276{,}4 \quad \text{och} \quad x_2 \approx 723{,}6 $$

Mellan nollställena ligger grafen ovanför $x$-axeln.

**Svar:** Priser mellan cirka 276 kr och 724 kr ger vinst.
:::
:::
:::

::: exempel "Exempel 3 — En boll kastas"
hjälpmedel: geogebra
**En boll kastas snett uppåt. Höjden i meter efter $t$ sekunder är $h(t) = -4{,}9t^2 + 12t + 1{,}5$. Svara med en decimal.<br>a) Hur högt kommer bollen?<br>b) När är bollen 6 m över marken?<br>c) När slår bollen i marken?**

::: handskrift
typ: ma2a-ggbboll
:::

::: textlosning
Vi skriver in $h(t) = -4{,}9t^2 + 12t + 1{,}5$ i GeoGebra. GeoGebra
använder $x$ i stället för $t$, så vi skriver $h(x) = -4{,}9x^2 + 12x + 1{,}5$.

a) Parabeln vänder nedåt. Kommandot Extrempunkt(h) ger punkten
$(1{,}22;\ 8{,}85)$.

**Svar:** 8,8 m

b) Vi skriver in $g(x) = 6$. Kommandot Skärning(h, g) ger punkterna
$(0{,}46;\ 6)$ och $(1{,}99;\ 6)$. Bollen är 6 m upp två gånger, på väg upp
och på väg ned.

**Svar:** Efter 0,5 s och efter 2,0 s

c) Kommandot Nollställen(h) ger $x \approx -0{,}12$ och $x \approx 2{,}57$.
Tiden räknas från kastet, så den negativa lösningen är inte rimlig.

**Svar:** Efter 2,6 s
:::
:::

::: sammanfattning "Sammanfattning"
::: sampunkt "Kommandon"
- Nollställen(f): lösningarna till $f(x) = 0$.
- Extrempunkt(f): maximi- eller minimipunkten.
- Skärning(f, g): där graferna möts.
:::

::: sampunkt "Ekvationer"
- Skriv om till $f(x) = 0$, eller
- använd Skärning med $g(x)$ lika med högerledet.
:::

::: sampunkt "Redovisning"
- Funktionen du skrev in.
- Kommandot och vad det gav.
- Svaret med $\approx$, avrundning och enhet.
:::

::: sampunkt "Tolka svaret"
- Är lösningen rimlig i sammanhanget?
- En negativ tid eller längd stryks.
- Mellan nollställena är en nedåtvänd parabel positiv.
:::
:::
