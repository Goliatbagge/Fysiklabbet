---
id: ma3c-4.4
title: Andraderivatan och funktionens graf
course: Matematik fortsättning nivå 1c
chapter: Kurvor och extremvärden
chapterNumber: 4
section: '4.4'
---

# Andraderivatan och funktionens graf

Derivatan $f'(x)$ är också en funktion, och den går att derivera en gång till.
Derivatan av derivatan kallas **andraderivatan**. Den skrivs $f''(x)$ och
utläses "$f$ bis av $x$".

$$
\begin{aligned}
f(x) &= x^3 - 6x^2 + 7x \\
f'(x) &= 3x^2 - 12x + 7 \\
f''(x) &= 6x - 12
\end{aligned}
$$

Derivatan visar hur snabbt funktionen ändras. På samma sätt visar andraderivatan
hur snabbt derivatan ändras, alltså om grafens lutning ökar eller minskar. Det
avgör åt vilket håll kurvan böjer sig.

## Konvex och konkav kurva

Följ kurvorna i figuren från vänster till höger och se hur tangentens lutning
ändras.

::: figur
<svg viewBox="6 10 290 152" width="361" height="189" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="Två kurvor med tre tangenter var. Den vänstra är konvex: tangenternas lutning är först negativ, sedan noll och sedan positiv. Den högra är konkav: lutningen är först positiv, sedan noll och sedan negativ."><polyline points="16.5,17.5 19,24.3 21.5,30.8 23.9,37 26.4,43 28.9,48.6 31.4,53.9 33.9,59 36.3,63.8 38.8,68.3 41.3,72.5 43.8,76.4 46.3,80 48.7,83.3 51.2,86.3 53.7,89.1 56.2,91.5 58.6,93.7 61.1,95.6 63.6,97.2 66.1,98.5 68.6,99.5 71,100.2 73.5,100.7 76,100.8 78.5,100.7 81,100.2 83.4,99.5 85.9,98.5 88.4,97.2 90.9,95.6 93.4,93.7 95.8,91.5 98.3,89.1 100.8,86.3 103.3,83.3 105.8,80 108.2,76.4 110.7,72.5 113.2,68.3 115.7,63.8 118.1,59 120.6,53.9 123.1,48.6 125.6,43 128.1,37 130.5,30.8 133,24.3 135.5,17.5" fill="none" stroke="#2563c9" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/><line x1="20.1" y1="31.5" x2="46.9" y2="85.1" stroke="#c8324a" stroke-width="2"/><circle cx="33.5" cy="58.3" r="4" fill="#c8324a"/><line x1="44" y1="100.8" x2="108" y2="100.8" stroke="#c8324a" stroke-width="2"/><circle cx="76" cy="100.8" r="4" fill="#c8324a"/><line x1="105.1" y1="85.1" x2="131.9" y2="31.5" stroke="#c8324a" stroke-width="2"/><circle cx="118.5" cy="58.3" r="4" fill="#c8324a"/><text x="76" y="134" text-anchor="middle" font-size="16" fill="#1f2530"><tspan font-weight="600">Konvex</tspan></text><text x="76" y="154" text-anchor="middle" font-size="15" fill="#c8324a">lutningen ökar</text><polyline points="164.5,102.5 167,95.7 169.5,89.2 171.9,83 174.4,77 176.9,71.4 179.4,66.1 181.9,61 184.3,56.2 186.8,51.7 189.3,47.5 191.8,43.6 194.3,40 196.7,36.7 199.2,33.7 201.7,30.9 204.2,28.5 206.6,26.3 209.1,24.4 211.6,22.8 214.1,21.5 216.6,20.5 219,19.8 221.5,19.3 224,19.2 226.5,19.3 229,19.8 231.4,20.5 233.9,21.5 236.4,22.8 238.9,24.4 241.4,26.3 243.8,28.5 246.3,30.9 248.8,33.7 251.3,36.7 253.8,40 256.2,43.6 258.7,47.5 261.2,51.7 263.7,56.2 266.1,61 268.6,66.1 271.1,71.4 273.6,77 276.1,83 278.5,89.2 281,95.7 283.5,102.5" fill="none" stroke="#2563c9" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/><line x1="168.1" y1="88.5" x2="194.9" y2="34.9" stroke="#c8324a" stroke-width="2"/><circle cx="181.5" cy="61.7" r="4" fill="#c8324a"/><line x1="192" y1="19.2" x2="256" y2="19.2" stroke="#c8324a" stroke-width="2"/><circle cx="224" cy="19.2" r="4" fill="#c8324a"/><line x1="253.1" y1="34.9" x2="279.9" y2="88.5" stroke="#c8324a" stroke-width="2"/><circle cx="266.5" cy="61.7" r="4" fill="#c8324a"/><text x="224" y="134" text-anchor="middle" font-size="16" fill="#1f2530"><tspan font-weight="600">Konkav</tspan></text><text x="224" y="154" text-anchor="middle" font-size="15" fill="#c8324a">lutningen minskar</text></svg>
:::

- Till vänster är lutningen först negativ, sedan noll och till sist positiv. Den
  **ökar** hela tiden. En sådan kurva böjer sig uppåt och kallas **konvex**.
- Till höger är lutningen först positiv, sedan noll och till sist negativ. Den
  **minskar** hela tiden. En sådan kurva böjer sig nedåt och kallas **konkav**.

När lutningen $f'(x)$ ökar är dess derivata $f''(x)$ positiv, och när lutningen
minskar är $f''(x)$ negativ.

::: tips "Andraderivatans tecken"
- Är $f''(x) > 0$ i ett helt intervall är kurvan **konvex** där, som en glad mun.
- Är $f''(x) < 0$ i ett helt intervall är kurvan **konkav** där, som en sur mun.
:::

Vi säger också att funktionen är konvex eller konkav i intervallet.

## Inflexionspunkt

En punkt där kurvan går från konkav till konvex, eller tvärtom, kallas
**inflexionspunkt**. Där byter andraderivatan tecken.

::: figur
<svg viewBox="10 4 280 178" width="348" height="221" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="En kurva som först är konkav och sedan konvex. Där den byter ligger inflexionspunkten. Andraderivatan är negativ till vänster om punkten, noll i punkten och positiv till höger."><polyline points="43.4,156.1 45.9,144.5 48.4,133.7 50.8,123.6 53.3,114.1 55.8,105.3 58.3,97.1 60.8,89.6 63.2,82.6 65.7,76.3 68.2,70.5 70.7,65.3 73.1,60.7 75.6,56.5 78.1,52.9 80.6,49.7 83.1,47.1 85.5,44.8 88,43.1 90.5,41.7 93,40.7 95.5,40.2 97.9,40 100.4,40.2 102.9,40.7 105.4,41.5 107.9,42.6 110.3,44 112.8,45.7 115.3,47.7 117.8,49.8 120.3,52.2 122.7,54.8 125.2,57.6 127.7,60.6 130.2,63.7 132.6,66.9 135.1,70.3 137.6,73.8 140.1,77.3 142.6,80.9 145,84.6 147.5,88.3 150,92" fill="none" stroke="#2563c9" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/><polyline points="150,92 152.5,95.7 155,99.4 157.4,103.1 159.9,106.7 162.4,110.2 164.9,113.7 167.4,117.1 169.8,120.3 172.3,123.4 174.8,126.4 177.3,129.2 179.7,131.8 182.2,134.2 184.7,136.3 187.2,138.3 189.7,140 192.1,141.4 194.6,142.5 197.1,143.3 199.6,143.8 202.1,144 204.5,143.8 207,143.3 209.5,142.3 212,140.9 214.5,139.2 216.9,136.9 219.4,134.3 221.9,131.1 224.4,127.5 226.9,123.3 229.3,118.7 231.8,113.5 234.3,107.7 236.8,101.4 239.2,94.4 241.7,86.9 244.2,78.7 246.7,69.9 249.2,60.4 251.6,50.3 254.1,39.5 256.6,27.9" fill="none" stroke="#c8324a" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/><circle cx="150" cy="92" r="4" fill="#1f2530"/><text x="98" y="22" text-anchor="middle" font-size="16" fill="#2563c9">Konkav</text><text x="100" y="122" text-anchor="middle" font-size="15" fill="#2563c9"><tspan font-style="italic">f</tspan> ″(<tspan font-style="italic">x</tspan>) &lt; 0</text><text x="202" y="172" text-anchor="middle" font-size="16" fill="#c8324a">Konvex</text><text x="201" y="74" text-anchor="middle" font-size="15" fill="#c8324a"><tspan font-style="italic">f</tspan> ″(<tspan font-style="italic">x</tspan>) &gt; 0</text><text x="184" y="31" text-anchor="middle" font-size="15" fill="#1f2530">Inflexionspunkt</text><line x1="160" y1="37" x2="152" y2="83" stroke="#1f2530" stroke-width="1.2"/></svg>
:::

De andraderivator vi arbetar med här kan bara byta tecken där de är noll. Därför
söker vi inflexionspunkter genom att lösa ekvationen $f''(x) = 0$. Men det räcker
inte att andraderivatan är noll. Den måste också **byta tecken**. Jämför
funktionerna $y = x^3$ och $y = x^4$.

::: figur
<svg viewBox="4 2 292 192" width="363" height="239" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="Graferna till y lika med x upphöjt till 3 och y lika med x upphöjt till 4. Den första går från konkav till konvex i origo. Den andra är konvex på båda sidor om origo."><line x1="14" y1="82" x2="134" y2="82" stroke="#1f2530" stroke-width="1.5"/><polygon points="142,82 133,77.5 133,86.5" fill="#1f2530"/><line x1="76" y1="142" x2="76" y2="16" stroke="#1f2530" stroke-width="1.5"/><polygon points="76,8 71.5,17 80.5,17" fill="#1f2530"/><polyline points="29,141 31.4,132.2 33.9,124.3 36.4,117.3 38.8,111.1 41.3,105.7 43.8,101 46.2,97 48.7,93.5 51.2,90.7 53.6,88.4 56.1,86.5 58.6,85 61,83.9 63.5,83.1 66,82.6 68.4,82.2 70.9,82.1 73.4,82 75.8,82 78.3,82 80.7,81.9 83.2,81.8 85.7,81.5 88.1,81 90.6,80.2 93.1,79.2 95.5,77.8 98,76 100.5,73.7 102.9,70.9 105.4,67.6 107.9,63.6 110.3,59 112.8,53.7 115.3,47.7 117.7,40.8 120.2,33 122.7,24.4 125.1,14.7" fill="none" stroke="#2563c9" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/><circle cx="76" cy="82" r="4" fill="#c8324a"/><text x="138" y="100" text-anchor="middle" font-size="16" fill="#1f2530"><tspan font-style="italic">x</tspan></text><text x="88" y="20" text-anchor="middle" font-size="16" fill="#1f2530"><tspan font-style="italic">y</tspan></text><text x="76" y="166" text-anchor="middle" font-size="16" fill="#2563c9"><tspan font-style="italic">y</tspan> = <tspan font-style="italic">x</tspan><tspan dy="-6" font-size="11">3</tspan></text><text x="76" y="186" text-anchor="middle" font-size="14" fill="#c8324a">inflexionspunkt</text><line x1="162" y1="82" x2="282" y2="82" stroke="#1f2530" stroke-width="1.5"/><polygon points="290,82 281,77.5 281,86.5" fill="#1f2530"/><line x1="224" y1="142" x2="224" y2="16" stroke="#1f2530" stroke-width="1.5"/><polygon points="224,8 219.5,17 228.5,17" fill="#1f2530"/><polyline points="176.5,13.5 179,26.8 181.5,38.1 184,47.6 186.5,55.4 189,61.8 191.5,67 194,71.1 196.5,74.3 199,76.7 201.5,78.6 204,79.8 206.5,80.7 209,81.3 211.5,81.7 214,81.9 216.5,82 219,82 221.5,82 224,82 226.5,82 229,82 231.5,82 234,81.9 236.5,81.7 239,81.3 241.5,80.7 244,79.8 246.5,78.6 249,76.7 251.5,74.3 254,71.1 256.5,67 259,61.8 261.5,55.4 264,47.6 266.5,38.1 269,26.8 271.5,13.5" fill="none" stroke="#2563c9" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/><circle cx="224" cy="82" r="4" fill="#c8324a"/><text x="286" y="100" text-anchor="middle" font-size="16" fill="#1f2530"><tspan font-style="italic">x</tspan></text><text x="236" y="20" text-anchor="middle" font-size="16" fill="#1f2530"><tspan font-style="italic">y</tspan></text><text x="224" y="166" text-anchor="middle" font-size="16" fill="#2563c9"><tspan font-style="italic">y</tspan> = <tspan font-style="italic">x</tspan><tspan dy="-6" font-size="11">4</tspan></text><text x="224" y="186" text-anchor="middle" font-size="14" fill="#c8324a">minimipunkt</text></svg>
:::

- $y = x^3$ har andraderivatan $y'' = 6x$. Den är noll när $x = 0$, negativ till
  vänster och positiv till höger. Origo är en inflexionspunkt.
- $y = x^4$ har andraderivatan $y'' = 12x^2$. Den är också noll när $x = 0$, men
  den är positiv på båda sidor. Kurvan är konvex hela vägen, så origo är ingen
  inflexionspunkt.

::: tips "Så bestämmer du inflexionspunkten"
1. Derivera två gånger, så att du får $f''(x)$.
2. Lös ekvationen $f''(x) = 0$.
3. Kontrollera att $f''(x)$ har olika tecken på de två sidorna om lösningen.
4. Sätt in lösningen i funktionen $f(x)$ för att få $y$-koordinaten.
:::

::: exempel "Exempel 1 — Inflexionspunkt och konvex kurva (Mellan)"
hjälpmedel: utan
**Funktionen $f(x) = x^3 - 6x^2 + 7x$ är given.<br>a) Bestäm koordinaterna för grafens inflexionspunkt.<br>b) I vilket intervall är grafen konvex?**

::: handskrift
typ: inflexionspunkt
:::

::: textlosning
**a)** Vi deriverar två gånger.

$$
\begin{aligned}
f'(x) &= 3x^2 - 12x + 7 \\
f''(x) &= 6x - 12
\end{aligned}
$$

Sedan söker vi andraderivatans nollställe.

$$
\begin{aligned}
6x - 12 &= 0 \\
6x &= 12 \\
x &= 2
\end{aligned}
$$

Byter andraderivatan tecken där? Vi beräknar den för ett $x$-värde på varje sida
om $x = 2$.

$$
\begin{aligned}
f''(1) &= 6 \cdot 1 - 12 = -6 < 0 \\
f''(3) &= 6 \cdot 3 - 12 = 6 > 0
\end{aligned}
$$

Tecknen fyller vi i en teckentabell.

| $x$ | | $2$ | |
|:---:|:---:|:---:|:---:|
| $f''(x)$ | $-$ | $0$ | $+$ |
| $f(x)$ | konkav | | konvex |

Andraderivatan byter tecken, så grafen har en inflexionspunkt där $x = 2$. Vi får
$y$-koordinaten genom att sätta in $x = 2$ i funktionen
$f(x) = x^3 - 6x^2 + 7x$.

$$
\begin{aligned}
f(2) &= 2^3 - 6 \cdot 2^2 + 7 \cdot 2 \\
&= 8 - 24 + 14 = -2
\end{aligned}
$$

**Svar:** $(2, -2)$

**b)** Grafen är konvex där $f''(x) > 0$. I teckentabellen ser vi att det gäller
till höger om $x = 2$.

**Svar:** $x > 2$
:::
:::

## Ökar allt snabbare eller allt långsammare

Förstaderivatan visar om en funktion växer eller avtar, och andraderivatan visar
hur kurvan böjer sig. De två är oberoende av varandra, så det finns fyra
möjligheter.

::: figur
<svg viewBox="4 2 292 250" width="387" height="332" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="Fyra kurvor. Växande och konvex: ökar allt snabbare. Växande och konkav: ökar allt långsammare. Avtagande och konkav: minskar allt snabbare. Avtagande och konvex: minskar allt långsammare."><polyline points="36,78 38.5,77.9 41,77.7 43.5,77.4 46,76.9 48.5,76.3 51,75.6 53.5,74.7 56,73.8 58.5,72.6 61,71.4 63.5,70 66,68.4 68.5,66.8 71,65 73.5,63.1 76,61 78.5,58.8 81,56.5 83.5,54 86,51.4 88.5,48.7 91,45.9 93.5,42.9 96,39.8 98.5,36.5 101,33.1 103.5,29.6 106,25.9 108.5,22.2 111,18.2 113.5,14.2 116,10" fill="none" stroke="#c8324a" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/><text x="76" y="100" text-anchor="middle" font-size="15" fill="#1f2530">Ökar</text><text x="76" y="119" text-anchor="middle" font-size="15" fill="#1f2530">allt snabbare</text><polyline points="184,78 186.5,73.8 189,69.8 191.5,65.8 194,62.1 196.5,58.4 199,54.9 201.5,51.5 204,48.3 206.5,45.1 209,42.1 211.5,39.3 214,36.6 216.5,34 219,31.5 221.5,29.2 224,27 226.5,24.9 229,23 231.5,21.2 234,19.6 236.5,18 239,16.6 241.5,15.4 244,14.3 246.5,13.3 249,12.4 251.5,11.7 254,11.1 256.5,10.6 259,10.3 261.5,10.1 264,10" fill="none" stroke="#2563c9" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/><text x="224" y="100" text-anchor="middle" font-size="15" fill="#1f2530">Ökar</text><text x="224" y="119" text-anchor="middle" font-size="15" fill="#1f2530">allt långsammare</text><polyline points="36,136 38.5,136.1 41,136.3 43.5,136.6 46,137.1 48.5,137.7 51,138.4 53.5,139.3 56,140.3 58.5,141.4 61,142.6 63.5,144 66,145.6 68.5,147.2 71,149 73.5,150.9 76,153 78.5,155.2 81,157.5 83.5,160 86,162.6 88.5,165.3 91,168.1 93.5,171.1 96,174.3 98.5,177.5 101,180.9 103.5,184.4 106,188.1 108.5,191.8 111,195.8 113.5,199.8 116,204" fill="none" stroke="#2563c9" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/><text x="76" y="226" text-anchor="middle" font-size="15" fill="#1f2530">Minskar</text><text x="76" y="245" text-anchor="middle" font-size="15" fill="#1f2530">allt snabbare</text><polyline points="184,136 186.5,140.2 189,144.2 191.5,148.2 194,151.9 196.5,155.6 199,159.1 201.5,162.5 204,165.8 206.5,168.9 209,171.9 211.5,174.7 214,177.4 216.5,180 219,182.5 221.5,184.8 224,187 226.5,189.1 229,191 231.5,192.8 234,194.4 236.5,196 239,197.4 241.5,198.6 244,199.8 246.5,200.7 249,201.6 251.5,202.3 254,202.9 256.5,203.4 259,203.7 261.5,203.9 264,204" fill="none" stroke="#c8324a" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/><text x="224" y="226" text-anchor="middle" font-size="15" fill="#1f2530">Minskar</text><text x="224" y="245" text-anchor="middle" font-size="15" fill="#1f2530">allt långsammare</text></svg>
:::

| $f'(x)$ | $f''(x)$ | Funktionen |
|:---:|:---:|:---|
| $+$ | $+$ | ökar allt snabbare |
| $+$ | $-$ | ökar allt långsammare |
| $-$ | $-$ | minskar allt snabbare |
| $-$ | $+$ | minskar allt långsammare |

Går en växande kurva från konvex till konkav ökar funktionen först allt snabbare
och sedan allt långsammare. Den ökar alltså **snabbast i inflexionspunkten**.

Tänk till exempel på ett rykte på en skola. Först sprids det allt snabbare, för
allt fler känner till det och kan berätta vidare. Sedan sprids det allt
långsammare, för de flesta har redan hört det. Inflexionspunkten visar när ryktet
spreds som snabbast.

## Läs av graferna

Figuren visar graferna till en funktion, dess derivata och dess andraderivata
under varandra, med samma $x$-axel.

::: figur
<svg viewBox="10 2 272 382" width="338" height="475" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="Graferna till f, dess derivata och dess andraderivata under varandra med samma x-axel. Där x = 2 har f en inflexionspunkt, derivatan en minimipunkt och andraderivatan ett nollställe."><line x1="136" y1="14" x2="136" y2="372" stroke="rgba(31,37,48,0.45)" stroke-width="1.2" stroke-dasharray="4 4"/><line x1="20" y1="96" x2="260" y2="96" stroke="#1f2530" stroke-width="1.5"/><polygon points="268,96 259,91.5 259,100.5" fill="#1f2530"/><line x1="56" y1="118" x2="56" y2="16" stroke="#1f2530" stroke-width="1.5"/><polygon points="56,8 51.5,17 60.5,17" fill="#1f2530"/><polyline points="44,128.7 46.5,121 49,113.8 51.4,107.1 53.9,100.8 56.4,95.1 58.9,89.8 61.4,85 63.8,80.6 66.3,76.6 68.8,73 71.3,69.8 73.8,67 76.2,64.5 78.7,62.4 81.2,60.6 83.7,59.1 86.2,58 88.6,57.1 91.1,56.5 93.6,56.1 96.1,56 98.6,56.1 101,56.5 103.5,57 106,57.7 108.5,58.6 111,59.7 113.4,60.9 115.9,62.2 118.4,63.7 120.9,65.2 123.4,66.8 125.8,68.5 128.3,70.3 130.8,72.1 133.3,74 135.8,75.8 138.2,77.7 140.7,79.5 143.2,81.3 145.7,83.1 148.2,84.8 150.6,86.5 153.1,88.1 155.6,89.5 158.1,90.9 160.6,92.1 163,93.2 165.5,94.1 168,94.9 170.5,95.5 173,95.8 175.4,96 177.9,95.9 180.4,95.6 182.9,95.1 185.4,94.2 187.8,93.1 190.3,91.7 192.8,90 195.3,87.9 197.8,85.5 200.2,82.8 202.7,79.6 205.2,76.1 207.7,72.2 210.2,67.9 212.6,63.1 215.1,58 217.6,52.3 220.1,46.2 222.6,39.6 225,32.5 227.5,24.9 230,16.7" fill="none" stroke="#2563c9" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/><circle cx="136" cy="76" r="4" fill="#c8324a"/><text x="264" y="113" text-anchor="middle" font-size="16" fill="#1f2530"><tspan font-style="italic">x</tspan></text><text x="96" y="36" text-anchor="middle" font-size="16" fill="#2563c9"><tspan font-style="italic">f</tspan>(<tspan font-style="italic">x</tspan>)</text><line x1="20" y1="222" x2="260" y2="222" stroke="#1f2530" stroke-width="1.5"/><polygon points="268,222 259,217.5 259,226.5" fill="#1f2530"/><line x1="56" y1="250" x2="56" y2="148" stroke="#1f2530" stroke-width="1.5"/><polygon points="56,140 51.5,149 60.5,149" fill="#1f2530"/><polyline points="48.8,147 51.3,152.3 53.8,157.5 56.3,162.5 58.8,167.4 61.3,172.2 63.7,176.7 66.2,181.2 68.7,185.4 71.2,189.5 73.7,193.5 76.2,197.3 78.7,201 81.2,204.4 83.7,207.8 86.2,211 88.7,214 91.2,216.9 93.6,219.6 96.1,222.1 98.6,224.5 101.1,226.8 103.6,228.9 106.1,230.8 108.6,232.6 111.1,234.2 113.6,235.7 116.1,237 118.6,238.2 121.1,239.2 123.5,240.1 126,240.8 128.5,241.3 131,241.7 133.5,241.9 136,242 138.5,241.9 141,241.7 143.5,241.3 146,240.8 148.5,240.1 150.9,239.2 153.4,238.2 155.9,237 158.4,235.7 160.9,234.2 163.4,232.6 165.9,230.8 168.4,228.9 170.9,226.8 173.4,224.5 175.9,222.1 178.4,219.6 180.8,216.9 183.3,214 185.8,211 188.3,207.8 190.8,204.4 193.3,201 195.8,197.3 198.3,193.5 200.8,189.5 203.3,185.4 205.8,181.2 208.3,176.7 210.7,172.2 213.2,167.4 215.7,162.5 218.2,157.5 220.7,152.3 223.2,147" fill="none" stroke="#7b3fa0" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/><circle cx="136" cy="242" r="4" fill="#c8324a"/><text x="264" y="239" text-anchor="middle" font-size="16" fill="#1f2530"><tspan font-style="italic">x</tspan></text><text x="108" y="172" text-anchor="middle" font-size="16" fill="#7b3fa0"><tspan font-style="italic">f</tspan> ′(<tspan font-style="italic">x</tspan>)</text><line x1="20" y1="326" x2="260" y2="326" stroke="#1f2530" stroke-width="1.5"/><polygon points="268,326 259,321.5 259,330.5" fill="#1f2530"/><line x1="56" y1="378" x2="56" y2="276" stroke="#1f2530" stroke-width="1.5"/><polygon points="56,268 51.5,277 60.5,277" fill="#1f2530"/><polyline points="38,399.5 40.5,397.6 43,395.8 45.5,393.9 48,392 50.5,390.1 53,388.3 55.5,386.4 58,384.5 60.4,382.7 62.9,380.8 65.4,378.9 67.9,377.1 70.4,375.2 72.9,373.3 75.4,371.4 77.9,369.6 80.4,367.7 82.9,365.8 85.4,364 87.9,362.1 90.4,360.2 92.9,358.4 95.4,356.5 97.9,354.6 100.3,352.7 102.8,350.9 105.3,349 107.8,347.1 110.3,345.3 112.8,343.4 115.3,341.5 117.8,339.6 120.3,337.8 122.8,335.9 125.3,334 127.8,332.2 130.3,330.3 132.8,328.4 135.3,326.6 137.8,324.7 140.2,322.8 142.7,320.9 145.2,319.1 147.7,317.2 150.2,315.3 152.7,313.5 155.2,311.6 157.7,309.7 160.2,307.9 162.7,306 165.2,304.1 167.7,302.2 170.2,300.4 172.7,298.5 175.2,296.6 177.7,294.8 180.1,292.9 182.6,291 185.1,289.1 187.6,287.3 190.1,285.4 192.6,283.5 195.1,281.7 197.6,279.8 200.1,277.9 202.6,276.1 205.1,274.2 207.6,272.3 210.1,270.4 212.6,268.6 215.1,266.7 217.6,264.8 220,263 222.5,261.1 225,259.2 227.5,257.4 230,255.5 232.5,253.6 235,251.7 237.5,249.9 240,248" fill="none" stroke="#1f7a5a" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/><circle cx="136" cy="326" r="4" fill="#c8324a"/><text x="264" y="343" text-anchor="middle" font-size="16" fill="#1f2530"><tspan font-style="italic">x</tspan></text><text x="98" y="290" text-anchor="middle" font-size="16" fill="#1f7a5a"><tspan font-style="italic">f</tspan> ″(<tspan font-style="italic">x</tspan>)</text><text x="143" y="113" text-anchor="start" font-size="16" fill="#1f2530">2</text><text x="143" y="216" text-anchor="start" font-size="16" fill="#1f2530">2</text><text x="143" y="344" text-anchor="start" font-size="16" fill="#1f2530">2</text></svg>
:::

Till vänster om $x = 2$ är grafen till $f(x)$ konkav. Lutningen minskar, så
grafen till $f'(x)$ sjunker, och $f''(x)$ är negativ. Till höger är det tvärtom.
Inflexionspunkten där $x = 2$ syns alltså på tre sätt:

- Grafen till $f(x)$ går från konkav till konvex.
- Grafen till $f'(x)$ har en extrempunkt.
- Grafen till $f''(x)$ skär $x$-axeln.

För en **tredjegradsfunktion** finns ytterligare ett sätt. Dess graf är symmetrisk
kring inflexionspunkten. Har grafen en maximipunkt och en minimipunkt ligger
inflexionspunkten därför mitt emellan dem.

::: exempel "Exempel 2 — Inflexionspunkten ur en graf (Avancerad)"
hjälpmedel: utan
**Figuren visar grafen till en tredjegradsfunktion $f(x)$, som har extrempunkter
där $x = -1$ och $x = 1$, och grafen till derivatan $g'(x)$ av en annan funktion.
Derivatan har sin minimipunkt där $x = 1$.<br>a) Bestäm $x$-koordinaten för inflexionspunkten på grafen till $f(x)$.<br>b) Bestäm $x$-koordinaten för inflexionspunkten på grafen till $g(x)$.<br>c) I vilket intervall är grafen till $g(x)$ konkav?**

::: figur
<svg class="dia-bred" viewBox="0 0 528 232" width="634" height="278" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="Två grafer. Den ena är grafen till f av x, en tredjegradsfunktion med en maximipunkt där x = minus 1 och en minimipunkt där x = 1. Den andra är grafen till derivatan g-prim av x, en parabel med minimipunkt där x = 1."><line x1="14" y1="18" x2="14" y2="222" stroke="rgba(31,37,48,0.13)" stroke-width="1"/><line x1="48" y1="18" x2="48" y2="222" stroke="rgba(31,37,48,0.13)" stroke-width="1"/><line x1="82" y1="18" x2="82" y2="222" stroke="rgba(31,37,48,0.13)" stroke-width="1"/><line x1="150" y1="18" x2="150" y2="222" stroke="rgba(31,37,48,0.13)" stroke-width="1"/><line x1="184" y1="18" x2="184" y2="222" stroke="rgba(31,37,48,0.13)" stroke-width="1"/><line x1="218" y1="18" x2="218" y2="222" stroke="rgba(31,37,48,0.13)" stroke-width="1"/><line x1="14" y1="222" x2="218" y2="222" stroke="rgba(31,37,48,0.13)" stroke-width="1"/><line x1="14" y1="188" x2="218" y2="188" stroke="rgba(31,37,48,0.13)" stroke-width="1"/><line x1="14" y1="120" x2="218" y2="120" stroke="rgba(31,37,48,0.13)" stroke-width="1"/><line x1="14" y1="86" x2="218" y2="86" stroke="rgba(31,37,48,0.13)" stroke-width="1"/><line x1="14" y1="52" x2="218" y2="52" stroke="rgba(31,37,48,0.13)" stroke-width="1"/><line x1="14" y1="18" x2="218" y2="18" stroke="rgba(31,37,48,0.13)" stroke-width="1"/><line x1="8" y1="154" x2="230" y2="154" stroke="#1f2530" stroke-width="1.5"/><polygon points="238,154 229,149.5 229,158.5" fill="#1f2530"/><line x1="116" y1="226" x2="116" y2="10" stroke="#1f2530" stroke-width="1.5"/><polygon points="116,2 111.5,11 120.5,11" fill="#1f2530"/><text x="234" y="172" text-anchor="middle" font-size="16" fill="#1f2530"><tspan font-style="italic">x</tspan></text><text x="128" y="13" text-anchor="middle" font-size="16" fill="#1f2530"><tspan font-style="italic">y</tspan></text><line x1="14" y1="151" x2="14" y2="157" stroke="#1f2530" stroke-width="1.2"/><line x1="48" y1="151" x2="48" y2="157" stroke="#1f2530" stroke-width="1.2"/><line x1="82" y1="151" x2="82" y2="157" stroke="#1f2530" stroke-width="1.2"/><line x1="150" y1="151" x2="150" y2="157" stroke="#1f2530" stroke-width="1.2"/><line x1="184" y1="151" x2="184" y2="157" stroke="#1f2530" stroke-width="1.2"/><line x1="218" y1="151" x2="218" y2="157" stroke="#1f2530" stroke-width="1.2"/><line x1="113" y1="222" x2="119" y2="222" stroke="#1f2530" stroke-width="1.2"/><line x1="113" y1="188" x2="119" y2="188" stroke="#1f2530" stroke-width="1.2"/><line x1="113" y1="120" x2="119" y2="120" stroke="#1f2530" stroke-width="1.2"/><line x1="113" y1="86" x2="119" y2="86" stroke="#1f2530" stroke-width="1.2"/><line x1="113" y1="52" x2="119" y2="52" stroke="#1f2530" stroke-width="1.2"/><line x1="113" y1="18" x2="119" y2="18" stroke="#1f2530" stroke-width="1.2"/><text x="150" y="172" text-anchor="middle" font-size="15" fill="#1f2530">1</text><text x="109" y="125" text-anchor="end" font-size="15" fill="#1f2530">1</text><polyline points="45.3,213.8 47.8,190.2 50.2,168.7 52.7,149.3 55.2,132 57.7,116.6 60.2,103.1 62.6,91.3 65.1,81.3 67.6,72.8 70.1,66 72.6,60.6 75.1,56.5 77.5,53.8 80,52.4 82.5,52 85,52.8 87.5,54.5 89.9,57.1 92.4,60.6 94.9,64.8 97.4,69.7 99.9,75.2 102.4,81.3 104.8,87.7 107.3,94.5 109.8,101.6 112.3,108.9 114.8,116.3 117.2,123.7 119.7,131.1 122.2,138.4 124.7,145.5 127.2,152.3 129.6,158.7 132.1,164.8 134.6,170.3 137.1,175.2 139.6,179.4 142.1,182.9 144.5,185.5 147,187.2 149.5,188 152,187.6 154.5,186.2 156.9,183.5 159.4,179.4 161.9,174 164.4,167.2 166.9,158.7 169.4,148.7 171.8,136.9 174.3,123.4 176.8,108 179.3,90.7 181.8,71.3 184.2,49.8 186.7,26.2" fill="none" stroke="#2563c9" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/><text x="153.4" y="40.1" text-anchor="middle" font-size="16" fill="#2563c9"><tspan font-style="italic">y</tspan> = <tspan font-style="italic">f</tspan>(<tspan font-style="italic">x</tspan>)</text><line x1="296" y1="18" x2="296" y2="222" stroke="rgba(31,37,48,0.13)" stroke-width="1"/><line x1="330" y1="18" x2="330" y2="222" stroke="rgba(31,37,48,0.13)" stroke-width="1"/><line x1="398" y1="18" x2="398" y2="222" stroke="rgba(31,37,48,0.13)" stroke-width="1"/><line x1="432" y1="18" x2="432" y2="222" stroke="rgba(31,37,48,0.13)" stroke-width="1"/><line x1="466" y1="18" x2="466" y2="222" stroke="rgba(31,37,48,0.13)" stroke-width="1"/><line x1="500" y1="18" x2="500" y2="222" stroke="rgba(31,37,48,0.13)" stroke-width="1"/><line x1="296" y1="222" x2="500" y2="222" stroke="rgba(31,37,48,0.13)" stroke-width="1"/><line x1="296" y1="188" x2="500" y2="188" stroke="rgba(31,37,48,0.13)" stroke-width="1"/><line x1="296" y1="154" x2="500" y2="154" stroke="rgba(31,37,48,0.13)" stroke-width="1"/><line x1="296" y1="86" x2="500" y2="86" stroke="rgba(31,37,48,0.13)" stroke-width="1"/><line x1="296" y1="52" x2="500" y2="52" stroke="rgba(31,37,48,0.13)" stroke-width="1"/><line x1="296" y1="18" x2="500" y2="18" stroke="rgba(31,37,48,0.13)" stroke-width="1"/><line x1="290" y1="120" x2="512" y2="120" stroke="#1f2530" stroke-width="1.5"/><polygon points="520,120 511,115.5 511,124.5" fill="#1f2530"/><line x1="364" y1="226" x2="364" y2="10" stroke="#1f2530" stroke-width="1.5"/><polygon points="364,2 359.5,11 368.5,11" fill="#1f2530"/><text x="516" y="138" text-anchor="middle" font-size="16" fill="#1f2530"><tspan font-style="italic">x</tspan></text><text x="376" y="13" text-anchor="middle" font-size="16" fill="#1f2530"><tspan font-style="italic">y</tspan></text><line x1="296" y1="117" x2="296" y2="123" stroke="#1f2530" stroke-width="1.2"/><line x1="330" y1="117" x2="330" y2="123" stroke="#1f2530" stroke-width="1.2"/><line x1="398" y1="117" x2="398" y2="123" stroke="#1f2530" stroke-width="1.2"/><line x1="432" y1="117" x2="432" y2="123" stroke="#1f2530" stroke-width="1.2"/><line x1="466" y1="117" x2="466" y2="123" stroke="#1f2530" stroke-width="1.2"/><line x1="500" y1="117" x2="500" y2="123" stroke="#1f2530" stroke-width="1.2"/><line x1="361" y1="222" x2="367" y2="222" stroke="#1f2530" stroke-width="1.2"/><line x1="361" y1="188" x2="367" y2="188" stroke="#1f2530" stroke-width="1.2"/><line x1="361" y1="154" x2="367" y2="154" stroke="#1f2530" stroke-width="1.2"/><line x1="361" y1="86" x2="367" y2="86" stroke="#1f2530" stroke-width="1.2"/><line x1="361" y1="52" x2="367" y2="52" stroke="#1f2530" stroke-width="1.2"/><line x1="361" y1="18" x2="367" y2="18" stroke="#1f2530" stroke-width="1.2"/><text x="398" y="138" text-anchor="middle" font-size="15" fill="#1f2530">1</text><text x="357" y="91" text-anchor="end" font-size="15" fill="#1f2530">1</text><polyline points="323.2,23.4 325.7,34.2 328.2,44.6 330.7,54.7 333.2,64.4 335.7,73.7 338.2,82.7 340.7,91.3 343.1,99.5 345.6,107.4 348.1,114.9 350.6,122 353.1,128.8 355.6,135.2 358.1,141.2 360.6,146.9 363.1,152.2 365.6,157.1 368.1,161.7 370.6,165.9 373.1,169.7 375.6,173.2 378.1,176.3 380.5,179 383,181.4 385.5,183.4 388,185.1 390.5,186.4 393,187.3 395.5,187.8 398,188 400.5,187.8 403,187.3 405.5,186.4 408,185.1 410.5,183.4 413,181.4 415.5,179 417.9,176.3 420.4,173.2 422.9,169.7 425.4,165.9 427.9,161.7 430.4,157.1 432.9,152.2 435.4,146.9 437.9,141.2 440.4,135.2 442.9,128.8 445.4,122 447.9,114.9 450.4,107.4 452.9,99.5 455.3,91.3 457.8,82.7 460.3,73.7 462.8,64.4 465.3,54.7 467.8,44.6 470.3,34.2 472.8,23.4" fill="none" stroke="#2563c9" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/><text x="416.7" y="69" text-anchor="middle" font-size="16" fill="#2563c9"><tspan font-style="italic">y</tspan> = <tspan font-style="italic">g</tspan> ′(<tspan font-style="italic">x</tspan>)</text></svg><svg class="dia-smal" viewBox="0 0 246 468" width="295" height="562" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="Två grafer. Den ena är grafen till f av x, en tredjegradsfunktion med en maximipunkt där x = minus 1 och en minimipunkt där x = 1. Den andra är grafen till derivatan g-prim av x, en parabel med minimipunkt där x = 1." style="display:none"><line x1="14" y1="18" x2="14" y2="222" stroke="rgba(31,37,48,0.13)" stroke-width="1"/><line x1="48" y1="18" x2="48" y2="222" stroke="rgba(31,37,48,0.13)" stroke-width="1"/><line x1="82" y1="18" x2="82" y2="222" stroke="rgba(31,37,48,0.13)" stroke-width="1"/><line x1="150" y1="18" x2="150" y2="222" stroke="rgba(31,37,48,0.13)" stroke-width="1"/><line x1="184" y1="18" x2="184" y2="222" stroke="rgba(31,37,48,0.13)" stroke-width="1"/><line x1="218" y1="18" x2="218" y2="222" stroke="rgba(31,37,48,0.13)" stroke-width="1"/><line x1="14" y1="222" x2="218" y2="222" stroke="rgba(31,37,48,0.13)" stroke-width="1"/><line x1="14" y1="188" x2="218" y2="188" stroke="rgba(31,37,48,0.13)" stroke-width="1"/><line x1="14" y1="120" x2="218" y2="120" stroke="rgba(31,37,48,0.13)" stroke-width="1"/><line x1="14" y1="86" x2="218" y2="86" stroke="rgba(31,37,48,0.13)" stroke-width="1"/><line x1="14" y1="52" x2="218" y2="52" stroke="rgba(31,37,48,0.13)" stroke-width="1"/><line x1="14" y1="18" x2="218" y2="18" stroke="rgba(31,37,48,0.13)" stroke-width="1"/><line x1="8" y1="154" x2="230" y2="154" stroke="#1f2530" stroke-width="1.5"/><polygon points="238,154 229,149.5 229,158.5" fill="#1f2530"/><line x1="116" y1="226" x2="116" y2="10" stroke="#1f2530" stroke-width="1.5"/><polygon points="116,2 111.5,11 120.5,11" fill="#1f2530"/><text x="234" y="172" text-anchor="middle" font-size="16" fill="#1f2530"><tspan font-style="italic">x</tspan></text><text x="128" y="13" text-anchor="middle" font-size="16" fill="#1f2530"><tspan font-style="italic">y</tspan></text><line x1="14" y1="151" x2="14" y2="157" stroke="#1f2530" stroke-width="1.2"/><line x1="48" y1="151" x2="48" y2="157" stroke="#1f2530" stroke-width="1.2"/><line x1="82" y1="151" x2="82" y2="157" stroke="#1f2530" stroke-width="1.2"/><line x1="150" y1="151" x2="150" y2="157" stroke="#1f2530" stroke-width="1.2"/><line x1="184" y1="151" x2="184" y2="157" stroke="#1f2530" stroke-width="1.2"/><line x1="218" y1="151" x2="218" y2="157" stroke="#1f2530" stroke-width="1.2"/><line x1="113" y1="222" x2="119" y2="222" stroke="#1f2530" stroke-width="1.2"/><line x1="113" y1="188" x2="119" y2="188" stroke="#1f2530" stroke-width="1.2"/><line x1="113" y1="120" x2="119" y2="120" stroke="#1f2530" stroke-width="1.2"/><line x1="113" y1="86" x2="119" y2="86" stroke="#1f2530" stroke-width="1.2"/><line x1="113" y1="52" x2="119" y2="52" stroke="#1f2530" stroke-width="1.2"/><line x1="113" y1="18" x2="119" y2="18" stroke="#1f2530" stroke-width="1.2"/><text x="150" y="172" text-anchor="middle" font-size="15" fill="#1f2530">1</text><text x="109" y="125" text-anchor="end" font-size="15" fill="#1f2530">1</text><polyline points="45.3,213.8 47.8,190.2 50.2,168.7 52.7,149.3 55.2,132 57.7,116.6 60.2,103.1 62.6,91.3 65.1,81.3 67.6,72.8 70.1,66 72.6,60.6 75.1,56.5 77.5,53.8 80,52.4 82.5,52 85,52.8 87.5,54.5 89.9,57.1 92.4,60.6 94.9,64.8 97.4,69.7 99.9,75.2 102.4,81.3 104.8,87.7 107.3,94.5 109.8,101.6 112.3,108.9 114.8,116.3 117.2,123.7 119.7,131.1 122.2,138.4 124.7,145.5 127.2,152.3 129.6,158.7 132.1,164.8 134.6,170.3 137.1,175.2 139.6,179.4 142.1,182.9 144.5,185.5 147,187.2 149.5,188 152,187.6 154.5,186.2 156.9,183.5 159.4,179.4 161.9,174 164.4,167.2 166.9,158.7 169.4,148.7 171.8,136.9 174.3,123.4 176.8,108 179.3,90.7 181.8,71.3 184.2,49.8 186.7,26.2" fill="none" stroke="#2563c9" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/><text x="153.4" y="40.1" text-anchor="middle" font-size="16" fill="#2563c9"><tspan font-style="italic">y</tspan> = <tspan font-style="italic">f</tspan>(<tspan font-style="italic">x</tspan>)</text><line x1="14" y1="254" x2="14" y2="458" stroke="rgba(31,37,48,0.13)" stroke-width="1"/><line x1="48" y1="254" x2="48" y2="458" stroke="rgba(31,37,48,0.13)" stroke-width="1"/><line x1="116" y1="254" x2="116" y2="458" stroke="rgba(31,37,48,0.13)" stroke-width="1"/><line x1="150" y1="254" x2="150" y2="458" stroke="rgba(31,37,48,0.13)" stroke-width="1"/><line x1="184" y1="254" x2="184" y2="458" stroke="rgba(31,37,48,0.13)" stroke-width="1"/><line x1="218" y1="254" x2="218" y2="458" stroke="rgba(31,37,48,0.13)" stroke-width="1"/><line x1="14" y1="458" x2="218" y2="458" stroke="rgba(31,37,48,0.13)" stroke-width="1"/><line x1="14" y1="424" x2="218" y2="424" stroke="rgba(31,37,48,0.13)" stroke-width="1"/><line x1="14" y1="390" x2="218" y2="390" stroke="rgba(31,37,48,0.13)" stroke-width="1"/><line x1="14" y1="322" x2="218" y2="322" stroke="rgba(31,37,48,0.13)" stroke-width="1"/><line x1="14" y1="288" x2="218" y2="288" stroke="rgba(31,37,48,0.13)" stroke-width="1"/><line x1="14" y1="254" x2="218" y2="254" stroke="rgba(31,37,48,0.13)" stroke-width="1"/><line x1="8" y1="356" x2="230" y2="356" stroke="#1f2530" stroke-width="1.5"/><polygon points="238,356 229,351.5 229,360.5" fill="#1f2530"/><line x1="82" y1="462" x2="82" y2="246" stroke="#1f2530" stroke-width="1.5"/><polygon points="82,238 77.5,247 86.5,247" fill="#1f2530"/><text x="234" y="374" text-anchor="middle" font-size="16" fill="#1f2530"><tspan font-style="italic">x</tspan></text><text x="94" y="249" text-anchor="middle" font-size="16" fill="#1f2530"><tspan font-style="italic">y</tspan></text><line x1="14" y1="353" x2="14" y2="359" stroke="#1f2530" stroke-width="1.2"/><line x1="48" y1="353" x2="48" y2="359" stroke="#1f2530" stroke-width="1.2"/><line x1="116" y1="353" x2="116" y2="359" stroke="#1f2530" stroke-width="1.2"/><line x1="150" y1="353" x2="150" y2="359" stroke="#1f2530" stroke-width="1.2"/><line x1="184" y1="353" x2="184" y2="359" stroke="#1f2530" stroke-width="1.2"/><line x1="218" y1="353" x2="218" y2="359" stroke="#1f2530" stroke-width="1.2"/><line x1="79" y1="458" x2="85" y2="458" stroke="#1f2530" stroke-width="1.2"/><line x1="79" y1="424" x2="85" y2="424" stroke="#1f2530" stroke-width="1.2"/><line x1="79" y1="390" x2="85" y2="390" stroke="#1f2530" stroke-width="1.2"/><line x1="79" y1="322" x2="85" y2="322" stroke="#1f2530" stroke-width="1.2"/><line x1="79" y1="288" x2="85" y2="288" stroke="#1f2530" stroke-width="1.2"/><line x1="79" y1="254" x2="85" y2="254" stroke="#1f2530" stroke-width="1.2"/><text x="116" y="374" text-anchor="middle" font-size="15" fill="#1f2530">1</text><text x="75" y="327" text-anchor="end" font-size="15" fill="#1f2530">1</text><polyline points="41.2,259.4 43.7,270.2 46.2,280.6 48.7,290.7 51.2,300.4 53.7,309.7 56.2,318.7 58.7,327.3 61.1,335.5 63.6,343.4 66.1,350.9 68.6,358 71.1,364.8 73.6,371.2 76.1,377.2 78.6,382.9 81.1,388.2 83.6,393.1 86.1,397.7 88.6,401.9 91.1,405.7 93.6,409.2 96.1,412.3 98.5,415 101,417.4 103.5,419.4 106,421.1 108.5,422.4 111,423.3 113.5,423.8 116,424 118.5,423.8 121,423.3 123.5,422.4 126,421.1 128.5,419.4 131,417.4 133.5,415 135.9,412.3 138.4,409.2 140.9,405.7 143.4,401.9 145.9,397.7 148.4,393.1 150.9,388.2 153.4,382.9 155.9,377.2 158.4,371.2 160.9,364.8 163.4,358 165.9,350.9 168.4,343.4 170.9,335.5 173.3,327.3 175.8,318.7 178.3,309.7 180.8,300.4 183.3,290.7 185.8,280.6 188.3,270.2 190.8,259.4" fill="none" stroke="#2563c9" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/><text x="134.7" y="305" text-anchor="middle" font-size="16" fill="#2563c9"><tspan font-style="italic">y</tspan> = <tspan font-style="italic">g</tspan> ′(<tspan font-style="italic">x</tspan>)</text></svg>
:::

::: handskrift
typ: inflexionurgraf
:::

::: textlosning
**a)** Grafen till en tredjegradsfunktion är symmetrisk kring sin inflexionspunkt.
Den ligger alltså mitt emellan extrempunkterna.

$$
x = \frac{-1 + 1}{2} = 0
$$

I figuren ser vi att det stämmer. Grafen är konkav till vänster om $y$-axeln och
konvex till höger.

**Svar:** $x = 0$

**b)** Andraderivatan $g''(x)$ är lutningen hos grafen till $g'(x)$. Den är noll i
minimipunkten, där $x = 1$. Till vänster sjunker grafen till $g'(x)$, så $g''(x)$
är negativ, och till höger stiger den, så $g''(x)$ är positiv. Andraderivatan
byter alltså tecken där $x = 1$.

**Svar:** $x = 1$

**c)** Grafen till $g(x)$ är konkav där $g''(x) < 0$, alltså där grafen till
$g'(x)$ sjunker. Det gör den till vänster om minimipunkten.

**Svar:** $x < 1$
:::
:::

::: sammanfattning "Sammanfattning"

::: sampunkt "Andraderivatans tecken"
- **Andraderivatan** $f''(x)$ är derivatan av $f'(x)$. Den visar hur lutningen
  ändras.
- $f''(x) > 0$: lutningen ökar och kurvan är **konvex**, som en glad mun.
- $f''(x) < 0$: lutningen minskar och kurvan är **konkav**, som en sur mun.
:::

::: sampunkt "Inflexionspunkt"
- Kurvan går från konkav till konvex eller tvärtom.
- $f''(x) = 0$ **och** $f''(x)$ byter tecken.
- $y = x^4$ har $y'' = 0$ i origo men inget teckenbyte, så origo är ingen
  inflexionspunkt.
:::

::: figur
<svg viewBox="38 20 224 92" width="279" height="114" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="En kurva som först är konkav och sedan konvex. Däremellan ligger inflexionspunkten."><polyline points="43.4,107.9 45.9,100.4 48.4,93.3 50.8,86.6 53.3,80.4 55.8,74.7 58.3,69.3 60.8,64.4 63.2,59.9 65.7,55.7 68.2,52 70.7,48.6 73.1,45.5 75.6,42.8 78.1,40.4 80.6,38.4 83.1,36.6 85.5,35.2 88,34 90.5,33.1 93,32.5 95.5,32.1 97.9,32 100.4,32.1 102.9,32.4 105.4,33 107.9,33.7 110.3,34.6 112.8,35.7 115.3,37 117.8,38.4 120.3,40 122.7,41.7 125.2,43.5 127.7,45.5 130.2,47.5 132.6,49.6 135.1,51.8 137.6,54.1 140.1,56.4 142.6,58.8 145,61.2 147.5,63.6 150,66" fill="none" stroke="#2563c9" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/><polyline points="150,66 152.5,68.4 155,70.8 157.4,73.2 159.9,75.6 162.4,77.9 164.9,80.2 167.4,82.4 169.8,84.5 172.3,86.5 174.8,88.5 177.3,90.3 179.7,92 182.2,93.6 184.7,95 187.2,96.3 189.7,97.4 192.1,98.3 194.6,99 197.1,99.6 199.6,99.9 202.1,100 204.5,99.9 207,99.5 209.5,98.9 212,98 214.5,96.8 216.9,95.4 219.4,93.6 221.9,91.6 224.4,89.2 226.9,86.5 229.3,83.4 231.8,80 234.3,76.3 236.8,72.1 239.2,67.6 241.7,62.7 244.2,57.3 246.7,51.6 249.2,45.4 251.6,38.7 254.1,31.6 256.6,24.1" fill="none" stroke="#c8324a" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/><circle cx="150" cy="66" r="4" fill="#1f2530"/><text x="98" y="74" text-anchor="middle" font-size="16" fill="#2563c9">konkav</text><text x="203" y="67" text-anchor="middle" font-size="16" fill="#c8324a">konvex</text><text x="190" y="34" text-anchor="middle" font-size="15" fill="#1f2530">inflexionspunkt</text><line x1="162" y1="40" x2="153" y2="58" stroke="#1f2530" stroke-width="1.2"/></svg>
:::

::: sampunkt "Så gör du"
1. Derivera två gånger och lös $f''(x) = 0$.
2. Kontrollera att $f''(x)$ byter tecken.
3. Sätt in $x$ i $f(x)$ för att få $y$-koordinaten.
:::

::: sampunkt "Tolka och läsa av"
- En växande funktion ökar allt snabbare där den är konvex och allt långsammare
  där den är konkav.
- Där $f(x)$ har en inflexionspunkt har grafen till $f'(x)$ en extrempunkt.
- För en tredjegradsfunktion ligger inflexionspunkten mitt emellan extrempunkterna.
:::

:::
