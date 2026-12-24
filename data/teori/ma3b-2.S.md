---
id: ma3b-2.S
title: Sammanfattning
course: Matematik fortsättning nivå 1b
chapter: Linjär optimering och derivatan
chapterNumber: 2
section: '2.S'
---

<!-- Egen sammanfattning för Matematik fortsättning nivå 1b (ma3b-2.S):
     linjär optimering i stället för absolutbelopp (ingår inte i nivå 1b).
     Övrigt innehåll är detsamma som i ma3c-2.S; ändras gemensamt innehåll
     där ska samma ändring göras här (allt annat delas via MA3B_ALIAS i
     data/katalog.js). -->

# Sammanfattning: Linjär optimering och derivatan

Det här kapitlet började med linjär optimering. Du har beskrivit områden med olikheter
och bestämt det största eller minsta värdet av en målfunktion i ett sådant område. Sedan
handlade kapitlet om hur snabbt något ändras. Du har beräknat en kurvas medellutning med
en sekant och läst av lutningen i en punkt med en tangent. Du har också bestämt
tangentens lutning exakt med derivatans definition och använt derivatan för att tolka
grafer, tabeller och formler. Till sist har du undersökt i vilka punkter en funktion inte
är deriverbar.

## Begrepp att kunna

**Olikheter och linjär optimering**

- **halvplan**: den del av koordinatsystemet som ligger på ena sidan om en rät linje.
- **gränslinje**: linjen som begränsar ett område.
- **system av olikheter**: flera olikheter som ska gälla samtidigt.
- **ett områdes hörnpunkter**: punkterna där områdets gränslinjer möts.
- **bivillkor**: begränsningarna i ett problem, skrivna som olikheter.
- **tillåtet område**: området där alla bivillkoren gäller.
- **målfunktion**: den storhet som ska bli så stor eller så liten som möjligt.
- **nivålinje**: en linje där målfunktionen har samma värde i alla punkter.
- **linjär optimering**: att bestämma det största eller minsta värdet av en målfunktion
  i det tillåtna området, när både målfunktionen och bivillkoren är linjära.

**Sekant och tangent**

- **sekant**: en rät linje genom två punkter på en kurva.
- **medellutning**: kurvans lutning i genomsnitt mellan två punkter. Den är lika med
  sekantens lutning.
- **ändringskvot**: ändringen i funktionsvärde dividerad med ändringen i $x$.
- **genomsnittlig förändringshastighet**: hur mycket $y$ i genomsnitt ändras när $x$
  ökar med 1.
- **tangent**: en rät linje som går genom en punkt på kurvan och har samma lutning
  som kurvan har där.
- **tangeringspunkt**: den punkt på kurvan där tangenten är dragen.
- **förändringshastighet i en punkt**: hur snabbt $y$ ändras vid ett visst värde på
  $x$. Den är lika med tangentens lutning.

**Derivata**

- **gränsvärde**: det värde som ett uttryck närmar sig, till exempel när $h$ går mot 0.
- **derivatan i en punkt**: tangentens lutning i punkten. Derivatan där $x = a$ skrivs
  $f'(a)$ och utläses "$f$ prim av $a$".
- **derivatan av $f$**: funktionen $f'(x)$, som ger tangentens lutning för vilket $x$
  som helst.

**Deriverbarhet**

- **kontinuerlig**: en funktion är kontinuerlig i en punkt om grafen hänger ihop där.
- **diskontinuerlig**: en funktion är diskontinuerlig i en punkt om grafen inte hänger
  ihop där.
- **hopp**: funktionsvärdet ändras plötsligt till ett annat värde. I grafen finns en
  fylld prick och en öppen ring på olika höjd.
- **språng**: grafen går mot $+\infty$ eller $-\infty$ när $x$ närmar sig punkten.
- **hörn**: en punkt där grafen hänger ihop men byter riktning tvärt. Punkten kallas
  också **hörnpunkt**.
- **deriverbar**: en funktion är deriverbar i en punkt om den har en derivata där.

## Formler

::: formel "Räta linjens ekvation"
$$
y = kx + m
$$

- *k* = lutning
- *m* = $y$-värdet där linjen skär $y$-axeln
:::

::: formel "Olikhet med två variabler"
- $y > kx + m$ är halvplanet **ovanför** linjen $y = kx + m$.
- $y < kx + m$ är halvplanet **under** linjen.
- $x > a$ är halvplanet **till höger om** den lodräta linjen $x = a$.
- $x < a$ är halvplanet **till vänster om** linjen.
:::

::: formel "Lutning för en sekant eller en tangent"
$$
k = \frac{\Delta y}{\Delta x} = \frac{y_2 - y_1}{x_2 - x_1}
$$

- *k* = linjens lutning
- $(x_1, y_1)$ och $(x_2, y_2)$ = två punkter på linjen
:::

::: formel "Ändringskvot"
$$
k = \frac{f(x_2) - f(x_1)}{x_2 - x_1}
$$

- *k* = sekantens lutning
- $f(x_2)$ och $f(x_1)$ = funktionsvärden i sekantens två punkter
:::

::: formel "Derivatans definition"
$$
f'(a) = \lim_{h \to 0} \frac{f(a+h) - f(a)}{h}
\qquad \text{eller} \qquad
f'(x) = \lim_{h \to 0} \frac{f(x+h) - f(x)}{h}
$$

- $f'(a)$ = derivatan i punkten där $x = a$, ett tal
- *h* = avståndet i sidled mellan sekantens två punkter
- $f'(x)$ = derivatan för vilket $x$ som helst, en funktion
:::

## Samband och metoder

**Olikheter och områden**

- **Rita gränslinjen:** beräkna var den skär axlarna. För $2x + 5y \leq 20$ är
  gränslinjen $2x + 5y = 20$. Den går genom $(0, 4)$ och $(10, 0)$.
- **Vågrät eller lodrät linje:** $y = 4$ är vågrät och $x = 1$ är lodrät.
- **Streckad eller heldragen:** vid $<$ och $>$ hör linjen inte till området och ritas
  streckad. Vid $\leq$ och $\geq$ hör den till området och ritas heldragen.
- **Vilken sida?** Sätt in en testpunkt som inte ligger på linjen, oftast origo. I
  $2x + 5y \leq 20$ ger origo $0 \leq 20$, som stämmer. Skugga alltså den sida där origo
  ligger. Går linjen genom origo väljs en annan punkt, till exempel $(1, 0)$.
- **Vänd olikhetstecknet** när båda led multipliceras eller divideras med ett negativt
  tal. $-2y < 6$ blir $y > -3$.
- **Flera olikheter:** området är den del där alla gäller samtidigt. $x \geq 0$ och
  $y \geq 0$ betyder att det ligger i första kvadranten.
- **Beräkna en hörnpunkt** med ett ekvationssystem. $2x + 5y = 20$ och $x + y = 7$ har
  lösningen $x = 5$ och $y = 2$, så hörnpunkten är $(5, 2)$. En skärningspunkt är en
  hörnpunkt bara om den uppfyller alla olikheterna.
- **Bestäm olikheterna ur en figur:** bestäm varje gränslinjes ekvation. Avgör sedan på
  vilken sida området ligger och om linjen är streckad eller heldragen.

**Linjär optimering**

- **Arbetsgång:** inför variabler, ställ upp bivillkoren och målfunktionen och rita det
  tillåtna området. Bestäm hörnpunkterna, beräkna målfunktionens värde i varje hörnpunkt
  och svara på frågan.
- **Högst blir $\leq$ och minst blir $\geq$.** Glöm inte $x \geq 0$ och $y \geq 0$ när
  variablerna är antal.
- **Hörnpunktsmetoden:** är området begränsat finns målfunktionens största och minsta värde
  i en hörnpunkt. Bivillkoren $x \geq 0$, $y \geq 0$, $2x + 5y \leq 20$ och $x + y \leq 7$
  ger ett område med fyra hörnpunkter:

| Hörnpunkt | $V = 30x + 50y$ |
| --- | --- |
| $(0, 0)$ | $30 \cdot 0 + 50 \cdot 0 = 0$ |
| $(7, 0)$ | $30 \cdot 7 + 50 \cdot 0 = 210$ |
| $(5, 2)$ | $30 \cdot 5 + 50 \cdot 2 = 250$ |
| $(0, 4)$ | $30 \cdot 0 + 50 \cdot 4 = 200$ |

- **Det största värdet** är alltså 250, i $(5, 2)$, och det minsta är 0, i $(0, 0)$.
- **Varför i ett hörn?** Nivålinjerna är parallella. Flyttas nivålinjen åt det håll där
  målfunktionen ökar är det sista den når av området ett hörn eller en hel kant.
- **Två hörn med samma bästa värde:** då ger alla punkter på kanten mellan dem samma värde.
- **Obegränsat område:** då kan det största värdet saknas, men en kostnad har fortfarande
  sitt minsta värde i ett hörn.
- **Antal måste vara heltal.** Är hörnpunktens koordinater inte heltal räcker det inte att
  avrunda. Pröva flera heltalspunkter i området och jämför.

**Sekantens och tangentens lutning**

- **Två punkter på linjen:** sätt in dem i samma ordning i täljare och nämnare. En
  tangent går genom $(1, 2)$ och $(5, 14)$. Den har lutningen
  $\dfrac{14 - 2}{5 - 1} = \dfrac{12}{4} = 3$.
- **Tangentens punkter** behöver inte ligga på kurvan, bara på tangenten. Avläsningen
  blir säkrast om de ligger långt från varandra.
- **Ändringskvoten ur en funktion:** för $f(x) = x^2 + 2x$ är $f(1) = 3$ och
  $f(4) = 24$. Mellan $x = 1$ och $x = 4$ är ändringskvoten
  $\dfrac{24 - 3}{4 - 1} = \dfrac{21}{3} = 7$.
- **Sekant eller tangent?** "Hur snabbt ökade det i genomsnitt?" besvaras med en
  sekant. "Hur snabbt ökar det just då?" besvaras med en tangent.
- **Enheten** är enheten på $y$-axeln per enheten på $x$-axeln. Mäts $y$ i liter och
  $x$ i minuter är enheten liter per minut.

**Derivatans definition**

- **Från sekant till tangent:** när $h$ går mot 0 glider sekantens ena punkt mot den
  andra. Sekanten övergår då i tangenten, och sekantens lutning går mot tangentens.
- **Fyra steg:** ställ upp definitionen, förenkla täljaren, bryt ut $h$ och förkorta,
  och sätt sist in $h = 0$. För $f(x) = x^2 + 2x$ är $f(1) = 3$, så

$$
f'(1) = \lim_{h \to 0} \frac{(1 + h)^2 + 2(1 + h) - 3}{h}
$$

$$
f'(1) = \lim_{h \to 0} \frac{4h + h^2}{h} = \lim_{h \to 0} \frac{h(4 + h)}{h} = \lim_{h \to 0} (4 + h) = 4
$$

- **Sätt inte in $h = 0$ för tidigt.** Före förkortningen blir både täljaren och
  nämnaren 0.
- **Har funktionen en nämnare** skrivs täljaren först som ett enda bråk. För
  $f(x) = \dfrac{3}{x}$ är $f(1 + h) - f(1) = \dfrac{3}{1 + h} - 3$, som blir
  $\dfrac{-3h}{1 + h}$. När $h$ har förkortats bort ger $h = 0$ att $f'(1) = -3$.

**Använda derivatan**

- **Värde eller ändring?** $f(a)$ är funktionens värde, och $f'(a)$ är hur snabbt värdet
  ändras. I en tunna finns $V(t)$ liter vatten efter $t$ minuter. $V(5) = 40$ betyder
  att det finns 40 liter efter 5 minuter. $V'(5) = -2$ betyder att vattnet då minskar
  med 2 liter per minut.
- **Tecknet:** är $f'(a) > 0$ ökar värdet, och är $f'(a) < 0$ minskar det. Är
  $f'(a) = 0$ är tangenten vågrät.
- **Minustecknet blir ett ord:** skriv "minskar med 2", inte "minskar med $-2$".
- **Ur en graf:** läs av två punkter på tangenten och beräkna dess lutning.
- **Ur en tabell:** använd en sekant mellan två punkter som ligger lika långt från
  $x = a$, en på varje sida. Är $f(3) = 11$ och $f(7) = 31$ är
  $f'(5) \approx \dfrac{31 - 11}{7 - 3} = \dfrac{20}{4} = 5$.

**Derivatan i GeoGebra**

- **Skriv in funktionen** med punkt som decimaltecken, till exempel
  `f(x)=0.5x^2+3x`.
- **Derivatan i en punkt:** `f'(4)` ger 7.
- **En formel för derivatan:** skriv `f'(x)`.
- **När är derivatan 5?** `Lös(f'(x)=5)` ger $x = 2$.

**Deriverbarhet**

- **Inte deriverbar:** en funktion är inte deriverbar i en punkt där grafen har ett
  språng, ett hopp eller ett hörn. Den är inte heller deriverbar där den inte är
  definierad.
- **Där nämnaren är 0** är funktionen inte definierad. $f(x) = \dfrac{1}{x - 4}$ är
  därför inte deriverbar i $x = 4$.
- **Deriverbar medför kontinuerlig,** men inte tvärtom. I ett hörn är funktionen
  kontinuerlig men inte deriverbar.
- **Varför inte i ett hörn?** Ändringskvoten går mot olika värden från vänster och från
  höger. Då saknas gränsvärdet.
- **Undersök en skarv:** ger båda uttrycken samma värde i skarven är funktionen
  kontinuerlig där. Är lutningen dessutom densamma från vänster och från höger är den
  deriverbar där.
- **Exempel på en skarv:** $f(x) = x^2$ för $x \leq 3$ och $f(x) = 6x - 9$ för $x > 3$.
  Båda uttrycken ger värdet 9 i $x = 3$. Från vänster är ändringskvoten
  $\dfrac{(3 + h)^2 - 9}{h} = 6 + h$, som går mot 6. Från höger är lutningen också 6.
  Funktionen är alltså deriverbar i $x = 3$.

## Figurer värda att minnas

Figuren visar det tillåtna området och nivålinjen genom det bästa hörnet:

::: figur
<svg viewBox="10 0 262 186" width="367" height="260" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="Ett skuggat område i första kvadranten med hörnpunkterna (0, 0), (7, 0), (5, 2) och (0, 4). En streckad nivålinje går genom hörnet (5, 2) och ligger annars utanför området."><polygon points="34,160 209,160 159,110 34,60" fill="#2563c9" fill-opacity="0.16" stroke="#2563c9" stroke-width="2"/><line x1="24" y1="160" x2="257" y2="160" stroke="#1f2530" stroke-width="1.6"/><polygon points="266,160 256,155.5 256,164.5" fill="#1f2530"/><line x1="34" y1="170" x2="34" y2="17" stroke="#1f2530" stroke-width="1.6"/><polygon points="34,8 29.5,18 38.5,18" fill="#1f2530"/><text x="260" y="178" font-size="14" text-anchor="middle" fill="#1f2530"><tspan font-style="italic">x</tspan></text><text x="43" y="20" font-size="14" text-anchor="start" fill="#1f2530"><tspan font-style="italic">y</tspan></text><line x1="34" y1="35" x2="242.3" y2="160" stroke="#b8641c" stroke-width="2" stroke-dasharray="6 4"/><circle cx="34" cy="160" r="3.6" fill="#1f2530"/><circle cx="209" cy="160" r="3.6" fill="#1f2530"/><circle cx="159" cy="110" r="3.6" fill="#b8641c"/><circle cx="34" cy="60" r="3.6" fill="#1f2530"/><text x="28" y="65" font-size="14" text-anchor="end" fill="#1f2530">4</text><text x="209" y="178" font-size="14" text-anchor="middle" fill="#1f2530">7</text><text x="167" y="104" font-size="14" text-anchor="start" fill="#1f2530">(5, 2)</text><text x="101.5" y="137.5" font-size="14" text-anchor="middle" fill="#1f2530">tillåtet område</text><text x="101.5" y="63.5" font-size="14" text-anchor="start" fill="#b8641c">nivålinje</text></svg>
:::

Figuren visar sekanten och tangenten. När $h$ går mot 0 övergår sekanten i tangenten:

::: figur
<svg viewBox="14 6 268 198" width="375" height="277" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="En blå kurva med en grön sekant genom punkterna där x = a och x = a + h, och en röd tangent i punkten där x = a. Avståndet i sidled mellan punkterna är h."><line x1="20" y1="180" x2="269" y2="180" stroke="#1f2530" stroke-width="1.6"/><polygon points="278,180 268,175.5 268,184.5" fill="#1f2530"/><line x1="30" y1="190" x2="30" y2="17" stroke="#1f2530" stroke-width="1.6"/><polygon points="30,8 25.5,18 34.5,18" fill="#1f2530"/><text x="272" y="197" font-size="14" text-anchor="middle" fill="#1f2530"><tspan font-style="italic">x</tspan></text><text x="38" y="20" font-size="14" text-anchor="start" fill="#1f2530"><tspan font-style="italic">y</tspan></text><line x1="82.8" y1="180" x2="82.8" y2="155.4" stroke="rgba(31,37,48,0.55)" stroke-width="1.2" stroke-dasharray="4 3"/><line x1="206" y1="180" x2="206" y2="68" stroke="rgba(31,37,48,0.55)" stroke-width="1.2" stroke-dasharray="4 3"/><polyline points="21.2,163.8 24.3,163.9 27.4,164 30.4,164 33.5,164 36.6,163.9 39.7,163.7 42.8,163.5 45.8,163.2 48.9,162.9 52,162.5 55.1,162.1 58.2,161.5 61.2,161 64.3,160.3 67.4,159.7 70.5,158.9 73.6,158.1 76.6,157.3 79.7,156.3 82.8,155.4 85.9,154.3 89,153.2 92,152.1 95.1,150.9 98.2,149.6 101.3,148.3 104.4,146.9 107.4,145.4 110.5,143.9 113.6,142.3 116.7,140.7 119.8,139 122.8,137.3 125.9,135.5 129,133.6 132.1,131.7 135.2,129.7 138.2,127.7 141.3,125.6 144.4,123.4 147.5,121.2 150.6,119 153.6,116.6 156.7,114.2 159.8,111.8 162.9,109.3 166,106.7 169,104.1 172.1,101.4 175.2,98.7 178.3,95.9 181.4,93 184.4,90.1 187.5,87.1 190.6,84.1 193.7,81 196.8,77.8 199.8,74.6 202.9,71.3 206,68 209.1,64.6 212.2,61.2 215.2,57.7 218.3,54.1 221.4,50.5 224.5,46.8 227.6,43 230.6,39.2 233.7,35.4 236.8,31.5" fill="none" stroke="#2563c9" stroke-width="2.2" stroke-linejoin="round"/><line x1="63" y1="169.4" x2="247.8" y2="38.4" stroke="#4a7d3a" stroke-width="2.2"/><line x1="36.6" y1="170.5" x2="254.4" y2="99.2" stroke="#c8324a" stroke-width="2.2"/><circle cx="82.8" cy="155.4" r="3.6" fill="#2563c9"/><circle cx="206" cy="68" r="3.6" fill="#2563c9"/><line x1="88.8" y1="169" x2="200" y2="169" stroke="#1f2530" stroke-width="1.3"/><polygon points="82.8,169 89.8,165.8 89.8,172.2" fill="#1f2530"/><polygon points="206,169 199,165.8 199,172.2" fill="#1f2530"/><text x="144.4" y="163" font-size="14" text-anchor="middle" fill="#1f2530"><tspan font-style="italic">h</tspan></text><text x="82.8" y="196" font-size="14" text-anchor="middle" fill="#1f2530"><tspan font-style="italic">a</tspan></text><text x="206" y="196" font-size="14" text-anchor="middle" fill="#1f2530"><tspan font-style="italic">a</tspan> + <tspan font-style="italic">h</tspan></text><text x="131.2" y="101" font-size="14" text-anchor="end" fill="#4a7d3a">sekant</text><text x="213" y="134" font-size="14" text-anchor="start" fill="#c8324a">tangent</text></svg>
:::

Derivatans tecken visar om grafen stiger eller sjunker:

::: figur
<svg viewBox="4 4 252 174" width="365" height="252" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="Grafen till en funktion f som först stiger och sedan sjunker. Tre röda tangenter: till vänster lutar tangenten uppåt och derivatan är positiv, i toppen är tangenten vågrät och derivatan är noll, till höger lutar tangenten nedåt och derivatan är negativ."><line x1="8" y1="158" x2="245" y2="158" stroke="#1f2530" stroke-width="1.6"/><polygon points="254,158 244,153.5 244,162.5" fill="#1f2530"/><line x1="18" y1="170" x2="18" y2="17" stroke="#1f2530" stroke-width="1.6"/><polygon points="18,8 13.5,18 22.5,18" fill="#1f2530"/><text x="250" y="175" font-size="14" text-anchor="end" fill="#1f2530"><tspan font-style="italic">x</tspan></text><text x="26" y="20" font-size="14" fill="#1f2530"><tspan font-style="italic">y</tspan></text><polyline points="14.2,147.3 17.6,140.8 20.9,134.5 24.3,128.4 27.7,122.5 31,116.7 34.4,111.2 37.8,105.8 41.1,100.6 44.5,95.6 47.9,90.8 51.2,86.2 54.6,81.8 58,77.6 61.3,73.5 64.7,69.7 68.1,66 71.4,62.5 74.8,59.2 78.1,56.1 81.5,53.2 84.9,50.5 88.2,47.9 91.6,45.6 95,43.4 98.3,41.4 101.7,39.6 105.1,38 108.4,36.6 111.8,35.4 115.2,34.4 118.5,33.5 121.9,32.8 125.3,32.4 128.6,32.1 132,32 135.4,32.1 138.7,32.4 142.1,32.8 145.5,33.5 148.8,34.4 152.2,35.4 155.6,36.6 158.9,38 162.3,39.6 165.7,41.4 169,43.4 172.4,45.6 175.8,47.9 179.1,50.5 182.5,53.2 185.9,56.1 189.2,59.2 192.6,62.5 195.9,66 199.3,69.7 202.7,73.5 206,77.6 209.4,81.8 212.8,86.2 216.1,90.8 219.5,95.6 222.9,100.6 226.2,105.8 229.6,111.2 233,116.7 236.3,122.5 239.7,128.4 243.1,134.5 246.4,140.8 249.8,147.3" fill="none" stroke="#2563c9" stroke-width="2.2" stroke-linejoin="round"/><line x1="30.1" y1="112.8" x2="81.9" y2="47.2" stroke="#c8324a" stroke-width="2.2"/><line x1="95.9" y1="32" x2="168.1" y2="32" stroke="#c8324a" stroke-width="2.2"/><line x1="182.1" y1="47.2" x2="233.9" y2="112.8" stroke="#c8324a" stroke-width="2.2"/><circle cx="56" cy="80" r="3.6" fill="#2563c9"/><circle cx="132" cy="32" r="3.6" fill="#2563c9"/><circle cx="208" cy="80" r="3.6" fill="#2563c9"/><text x="69" y="98" font-size="14" fill="#1f2530"><tspan font-style="italic">f</tspan> ′(<tspan font-style="italic">x</tspan>) > 0</text><text x="132" y="54" font-size="14" text-anchor="middle" fill="#1f2530"><tspan font-style="italic">f</tspan> ′(<tspan font-style="italic">x</tspan>) = 0</text><text x="195" y="98" font-size="14" text-anchor="end" fill="#1f2530"><tspan font-style="italic">f</tspan> ′(<tspan font-style="italic">x</tspan>) &lt; 0</text></svg>
:::

Tre graftyper där funktionen inte är deriverbar i en punkt:

::: figur
<svg viewBox="0 0 272 104" width="408" height="156" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="Tre grafer som inte är deriverbara i en punkt: ett språng, ett hopp och ett hörn."><text x="44" y="15" font-size="13" text-anchor="middle" fill="#1f2530">språng</text><text x="140" y="15" font-size="13" text-anchor="middle" fill="#1f2530">hopp</text><text x="228" y="15" font-size="13" text-anchor="middle" fill="#1f2530">hörn</text><line x1="2.2" y1="63" x2="78.2" y2="63" stroke="#1f2530" stroke-width="1.6"/><polygon points="87.2,63 77.2,58.5 77.2,67.5" fill="#1f2530"/><line x1="43" y1="96.2" x2="43" y2="36.3" stroke="#1f2530" stroke-width="1.6"/><polygon points="43,27.3 38.5,37.3 47.5,37.3" fill="#1f2530"/><polyline points="3.9,67.1 4.4,67.1 4.9,67.2 5.4,67.2 5.8,67.3 6.3,67.3 6.8,67.4 7.3,67.5 7.8,67.5 8.3,67.6 8.8,67.6 9.2,67.7 9.7,67.8 10.2,67.8 10.7,67.9 11.2,68 11.7,68.1 12.2,68.2 12.6,68.2 13.1,68.3 13.6,68.4 14.1,68.5 14.6,68.6 15.1,68.7 15.6,68.8 16,68.9 16.5,69 17,69.1 17.5,69.2 18,69.4 18.5,69.5 19,69.6 19.4,69.7 19.9,69.9 20.4,70 20.9,70.2 21.4,70.4 21.9,70.5 22.4,70.7 22.8,70.9 23.3,71.1 23.8,71.3 24.3,71.5 24.8,71.7 25.3,72 25.8,72.2 26.2,72.5 26.7,72.8 27.2,73.1 27.7,73.4 28.2,73.7 28.7,74.1 29.2,74.5 29.6,74.9 30.1,75.3 30.6,75.8 31.1,76.4 31.6,76.9 32.1,77.5 32.6,78.2 33,79 33.5,79.8 34,80.7 34.5,81.7 35,82.8 35.5,84.1 36,85.6 36.4,87.2 36.9,89.2 37.4,91.5 37.9,94.2" fill="none" stroke="#2563c9" stroke-width="2.2" stroke-linejoin="round"/><polyline points="48.1,31.8 48.6,34.5 49.1,36.8 49.6,38.8 50,40.4 50.5,41.9 51,43.2 51.5,44.3 52,45.3 52.5,46.2 53,47 53.4,47.8 53.9,48.5 54.4,49.1 54.9,49.6 55.4,50.2 55.9,50.7 56.4,51.1 56.8,51.5 57.3,51.9 57.8,52.3 58.3,52.6 58.8,52.9 59.3,53.2 59.8,53.5 60.2,53.8 60.7,54 61.2,54.3 61.7,54.5 62.2,54.7 62.7,54.9 63.2,55.1 63.6,55.3 64.1,55.5 64.6,55.6 65.1,55.8 65.6,56 66.1,56.1 66.6,56.3 67,56.4 67.5,56.5 68,56.6 68.5,56.8 69,56.9 69.5,57 70,57.1 70.4,57.2 70.9,57.3 71.4,57.4 71.9,57.5 72.4,57.6 72.9,57.7 73.4,57.8" fill="none" stroke="#2563c9" stroke-width="2.2" stroke-linejoin="round"/><line x1="98.3" y1="96" x2="171.5" y2="96" stroke="#1f2530" stroke-width="1.6"/><polygon points="180.5,96 170.5,91.5 170.5,100.5" fill="#1f2530"/><line x1="107" y1="103" x2="107" y2="36.8" stroke="#1f2530" stroke-width="1.6"/><polygon points="107,27.8 102.5,37.8 111.5,37.8" fill="#1f2530"/><polyline points="101.8,83.8 102.3,83.6 102.9,83.4 103.5,83.2 104,83 104.6,82.8 105.2,82.6 105.8,82.4 106.3,82.2 106.9,82 107.5,81.8 108.1,81.6 108.7,81.4 109.2,81.2 109.8,81 110.4,80.8 111,80.6 111.5,80.4 112.1,80.2 112.7,80 113.3,79.8 113.8,79.6 114.4,79.4 115,79.2 115.5,79 116.1,78.8 116.7,78.6 117.3,78.4 117.8,78.2 118.4,78 119,77.8 119.6,77.6 120.2,77.4 120.7,77.2 121.3,77 121.9,76.8 122.5,76.6 123,76.4 123.6,76.2 124.2,76 124.8,75.8 125.3,75.6 125.9,75.4 126.5,75.2 127,75 127.6,74.8 128.2,74.6 128.8,74.4 129.3,74.2 129.9,74 130.5,73.8 131.1,73.6 131.7,73.4 132.2,73.2 132.8,73 133.4,72.8 133.9,72.6 134.5,72.4 135.1,72.2 135.7,72 136.3,71.8 136.8,71.6 137.4,71.4 138,71.2 138.6,71 139.1,70.8 139.7,70.6 140.3,70.4 140.8,70.2 141.4,70 142,69.8" fill="none" stroke="#2563c9" stroke-width="2.2" stroke-linejoin="round"/><polyline points="143.1,50.5 143.5,50.5 144,50.5 144.4,50.4 144.9,50.4 145.3,50.4 145.8,50.4 146.3,50.3 146.7,50.3 147.2,50.3 147.7,50.2 148.1,50.2 148.6,50.1 149,50.1 149.5,50 149.9,50 150.4,49.9 150.9,49.8 151.3,49.8 151.8,49.7 152.3,49.6 152.7,49.5 153.2,49.4 153.6,49.3 154.1,49.2 154.6,49.1 155,49 155.5,48.9 155.9,48.8 156.4,48.7 156.8,48.6 157.3,48.5 157.8,48.4 158.2,48.2 158.7,48.1 159.2,48 159.6,47.8 160.1,47.7 160.5,47.6 161,47.4 161.4,47.3 161.9,47.1 162.4,46.9 162.8,46.8 163.3,46.6 163.8,46.4 164.2,46.3 164.7,46.1 165.1,45.9 165.6,45.7 166.1,45.5 166.5,45.4 167,45.2 167.4,45 167.9,44.8 168.3,44.5 168.8,44.3 169.3,44.1 169.7,43.9 170.2,43.7 170.7,43.5 171.1,43.2 171.6,43 172,42.8 172.5,42.5 172.9,42.3 173.4,42 173.9,41.8 174.3,41.5 174.8,41.3 175.3,41" fill="none" stroke="#2563c9" stroke-width="2.2" stroke-linejoin="round"/><circle cx="142" cy="69.8" r="3.6" fill="#2563c9"/><circle cx="142" cy="50.5" r="3.6" fill="#fff" stroke="#2563c9" stroke-width="2"/><line x1="187.4" y1="86" x2="260.9" y2="86" stroke="#1f2530" stroke-width="1.6"/><polygon points="269.9,86 259.9,81.5 259.9,90.5" fill="#1f2530"/><line x1="227" y1="92.6" x2="227" y2="52.1" stroke="#1f2530" stroke-width="1.6"/><polygon points="227,43.1 222.5,53.1 231.5,53.1" fill="#1f2530"/><polyline points="194,53 227,86" fill="none" stroke="#2563c9" stroke-width="2.2" stroke-linejoin="round"/><polyline points="227,86 260,53" fill="none" stroke="#2563c9" stroke-width="2.2" stroke-linejoin="round"/><circle cx="227" cy="86" r="3.6" fill="#2563c9"/></svg>
:::

Grafen har ett hörn i origo, med lutningen $-1$ till vänster och $1$ till höger:

::: figur
<svg viewBox="-10 -20 227 148" width="308" height="201" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="En graf som består av två räta linjer som möts i origo och bildar ett hörn. Två streckade trappsteg visar lutningen minus 1 till vänster om origo och lutningen 1 till höger om origo."><line x1="14" y1="0" x2="14" y2="103.6" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="42" y1="0" x2="42" y2="103.6" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="70" y1="0" x2="70" y2="103.6" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="126" y1="0" x2="126" y2="103.6" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="154" y1="0" x2="154" y2="103.6" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="182" y1="0" x2="182" y2="103.6" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0" y1="75.6" x2="199" y2="75.6" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0" y1="47.6" x2="199" y2="47.6" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0" y1="19.6" x2="199" y2="19.6" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0" y1="103.6" x2="205" y2="103.6" stroke="#1f2530" stroke-width="1.6"/><polygon points="213,103.6 203,99.1 203,108.1" fill="#1f2530"/><line x1="98" y1="118" x2="98" y2="-8" stroke="#1f2530" stroke-width="1.6"/><polygon points="98,-16 93.5,-6 102.5,-6" fill="#1f2530"/><text x="14" y="119.6" font-size="12" text-anchor="middle" fill="#1f2530">−3</text><text x="42" y="119.6" font-size="12" text-anchor="middle" fill="#1f2530">−2</text><text x="70" y="119.6" font-size="12" text-anchor="middle" fill="#1f2530">−1</text><text x="126" y="119.6" font-size="12" text-anchor="middle" fill="#1f2530">1</text><text x="154" y="119.6" font-size="12" text-anchor="middle" fill="#1f2530">2</text><text x="182" y="119.6" font-size="12" text-anchor="middle" fill="#1f2530">3</text><text x="92" y="79.6" font-size="12" text-anchor="end" fill="#1f2530">1</text><text x="92" y="51.6" font-size="12" text-anchor="end" fill="#1f2530">2</text><text x="92" y="23.6" font-size="12" text-anchor="end" fill="#1f2530">3</text><text x="211" y="121.6" font-size="14" text-anchor="end" fill="#1f2530"><tspan font-style="italic">x</tspan></text><text x="107" y="-6" font-size="14" text-anchor="start" fill="#1f2530"><tspan font-style="italic">y</tspan></text><path d="M14,19.6 L98,103.6 L182,19.6" fill="none" stroke="#2563c9" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="miter"/><line x1="126" y1="75.6" x2="154" y2="75.6" stroke="rgba(31,37,48,0.55)" stroke-width="1.3" stroke-dasharray="4 3"/><line x1="154" y1="75.6" x2="154" y2="47.6" stroke="rgba(31,37,48,0.55)" stroke-width="1.3" stroke-dasharray="4 3"/><text x="160" y="64" font-size="13" text-anchor="start" fill="#1f2530"><tspan font-style="italic">k</tspan> = 1</text><line x1="42" y1="47.6" x2="70" y2="47.6" stroke="rgba(31,37,48,0.55)" stroke-width="1.3" stroke-dasharray="4 3"/><line x1="70" y1="47.6" x2="70" y2="75.6" stroke="rgba(31,37,48,0.55)" stroke-width="1.3" stroke-dasharray="4 3"/><text x="36" y="64" font-size="13" text-anchor="end" fill="#1f2530"><tspan font-style="italic">k</tspan> = −1</text></svg>
:::

## Inför provet

- Kan du rita området som en olikhet eller ett system av olikheter beskriver, och
  avgöra om gränslinjen ska vara streckad eller heldragen?
- Kan du bestämma olikheterna till ett område i en figur?
- Kan du beräkna ett områdes hörnpunkter med ekvationssystem?
- Kan du ställa upp bivillkor och målfunktion ur en text och lösa problemet med
  hörnpunktsmetoden?
- Kan du förklara varför det bästa värdet finns i ett hörn, och vad det betyder att två
  hörn ger samma värde?
- Kan du förklara skillnaden mellan en sekant och en tangent?
- Kan du beräkna lutningen för en sekant eller en tangent ur två punkter?
- Kan du beräkna en ändringskvot ur en funktion?
- Kan du avgöra om en fråga gäller en genomsnittlig förändringshastighet eller
  förändringshastigheten i en punkt, och ange rätt enhet?
- Kan du bestämma $f'(a)$ och $f'(x)$ med derivatans definition?
- Kan du förklara varför $h = 0$ inte får sättas in förrän $h$ har förkortats bort?
- Kan du förklara skillnaden mellan $f(a)$, $f'(a)$ och $f'(x)$?
- Kan du tolka en derivata med ord och enhet, också när den är negativ?
- Kan du bestämma en derivata ur en graf och uppskatta den ur en tabell?
- Kan du beräkna en derivata i GeoGebra, och ta reda på för vilket $x$ den har ett visst
  värde?
- Kan du avgöra ur en graf var en funktion är diskontinuerlig och var den inte är
  deriverbar?
- Kan du förklara varför en deriverbar funktion alltid är kontinuerlig men inte
  tvärtom, och varför derivatan saknas i ett hörn?
- Kan du undersöka om en funktion är kontinuerlig och deriverbar i en skarv?
