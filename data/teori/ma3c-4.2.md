---
id: ma3c-4.2
title: Derivatans nollställen
course: Matematik fortsättning nivå 1c
chapter: Kurvor och extremvärden
chapterNumber: 4
section: '4.2'
---

# Derivatans nollställen

Vi vet sedan tidigare att tecknet på derivatan $f'(x)$ avgör om en funktion
är växande eller avtagande i ett intervall: $f'(x) > 0$ ger en växande
funktion och $f'(x) < 0$ ger en avtagande funktion. Men vad händer i den
punkt där derivatan är exakt 0, det vill säga där $f'(x) = 0$? Där är kurvans
tangent vågrät, och punkten är antingen en **lokal maximipunkt**, en
**lokal minimipunkt** eller en **terrasspunkt**.

::: tips "Lokal maximipunkt och lokal minimipunkt"
En punkt på en kurva som vänder kallas en lokal extrempunkt. Vänder kurvan
i en

1. "topp" kallas punkten en **lokal maximipunkt**. Funktionsvärdet
   ($y$-värdet) i en lokal maximipunkt kallas **lokalt maximum**.
2. "dal" kallas punkten en **lokal minimipunkt**. Funktionsvärdet
   ($y$-värdet) i en lokal minimipunkt kallas **lokalt minimum**.

::: figur
<svg viewBox="4 -2 268 202" width="392" height="295" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="En kurva som stiger till en lokal maximipunkt, sjunker till en lokal minimipunkt och stiger sedan igen. Peka eller tryck på en extrempunkt så visas den vågräta tangenten och att derivatan är 0 där." style="overflow:visible"><style>.q42s{cursor:pointer;outline:none}.q42s .q42-lbl{opacity:0;transition:opacity .18s ease;pointer-events:none}.q42s:hover .q42-lbl,.q42s:focus .q42-lbl{opacity:1}.q42s .q42-pt{transition:transform .18s ease;transform-box:fill-box;transform-origin:center}.q42s:hover .q42-pt,.q42s:focus .q42-pt{transform:scale(1.5)}</style><line x1="20" y1="100" x2="236" y2="100" stroke="#1f2530" stroke-width="1.6"/><polygon points="248,100 236,95 236,105" fill="#1f2530"/><line x1="132" y1="190" x2="132" y2="18" stroke="#1f2530" stroke-width="1.6"/><polygon points="132,4 127,18 137,18" fill="#1f2530"/><text x="244" y="118" font-size="13" text-anchor="end" fill="#1f2530"><tspan font-style="italic">x</tspan></text><text x="140" y="15" font-size="13" text-anchor="start" fill="#1f2530"><tspan font-style="italic">y</tspan></text><path d="M 40,176.4 C 40.77,173.03 43.07,162.5 44.6,156.2 C 46.13,149.9 47.67,144.08 49.2,138.6 C 50.73,133.12 52.27,128.02 53.8,123.3 C 55.33,118.58 56.87,114.28 58.4,110.3 C 59.93,106.32 61.47,102.7 63,99.4 C 64.53,96.1 66.07,93.17 67.6,90.5 C 69.13,87.83 70.67,85.47 72.2,83.4 C 73.73,81.33 75.27,79.62 76.8,78.1 C 78.33,76.58 79.87,75.32 81.4,74.3 C 82.93,73.28 84.47,72.53 86,72 C 87.53,71.47 89.07,71.22 90.6,71.1 C 92.13,70.98 93.67,71.07 95.2,71.3 C 96.73,71.53 98.27,71.93 99.8,72.5 C 101.33,73.07 102.87,73.83 104.4,74.7 C 105.93,75.57 107.47,76.58 109,77.7 C 110.53,78.82 112.07,80.08 113.6,81.4 C 115.13,82.72 116.67,84.13 118.2,85.6 C 119.73,87.07 121.27,88.63 122.8,90.2 C 124.33,91.77 125.87,93.37 127.4,95 C 128.93,96.63 130.47,98.33 132,100 C 133.53,101.67 135.07,103.37 136.6,105 C 138.13,106.63 139.67,108.23 141.2,109.8 C 142.73,111.37 144.27,112.93 145.8,114.4 C 147.33,115.87 148.87,117.28 150.4,118.6 C 151.93,119.92 153.47,121.18 155,122.3 C 156.53,123.42 158.07,124.43 159.6,125.3 C 161.13,126.17 162.67,126.93 164.2,127.5 C 165.73,128.07 167.27,128.47 168.8,128.7 C 170.33,128.93 171.87,129.02 173.4,128.9 C 174.93,128.78 176.47,128.53 178,128 C 179.53,127.47 181.07,126.72 182.6,125.7 C 184.13,124.68 185.67,123.42 187.2,121.9 C 188.73,120.38 190.27,118.67 191.8,116.6 C 193.33,114.53 194.87,112.17 196.4,109.5 C 197.93,106.83 199.47,103.9 201,100.6 C 202.53,97.3 204.07,93.68 205.6,89.7 C 207.13,85.72 208.67,81.42 210.2,76.7 C 211.73,71.98 213.27,66.88 214.8,61.4 C 216.33,55.92 217.87,50.1 219.4,43.8 C 220.93,37.5 223.23,26.97 224,23.6" fill="none" stroke="#2563c9" stroke-width="2"/><g class="q42s" tabindex="0"><circle cx="92" cy="71" r="16" fill="transparent"/><circle class="q42-pt" cx="92" cy="71" r="3.2" fill="#c8324a"/><g class="q42-lbl"><line x1="62" y1="71" x2="122" y2="71" stroke="#c8324a" stroke-width="1.4" stroke-dasharray="5 4"/><text x="90" y="58" font-size="11.5" text-anchor="middle" fill="#c8324a">derivatan är 0</text></g></g><g class="q42s" tabindex="0"><circle cx="172" cy="129" r="16" fill="transparent"/><circle class="q42-pt" cx="172" cy="129" r="3.2" fill="#c8324a"/><g class="q42-lbl"><line x1="142" y1="129" x2="202" y2="129" stroke="#c8324a" stroke-width="1.4" stroke-dasharray="5 4"/><text x="160" y="150" font-size="11.5" text-anchor="end" fill="#c8324a">derivatan är 0</text></g></g><text x="8" y="34" font-size="12.5" fill="#1f2530">lokal</text><text x="8" y="47" font-size="12.5" fill="#1f2530">maximipunkt</text><text x="182" y="150" font-size="12.5" fill="#1f2530">lokal</text><text x="182" y="163" font-size="12.5" fill="#1f2530">minimipunkt</text></svg>

Peka eller tryck på en extrempunkt så visas den vågräta tangenten.
:::
:::

Ett gemensamt namn för lokala maximi- och minimipunkter är **lokala
extrempunkter**, och funktionsvärdet i en sådan punkt kallas **lokalt
extremvärde**. Ordet "lokal" används eftersom det bara gäller i ett litet
intervall kring punkten — kurvan kan mycket väl ha andra delar med större
eller mindre funktionsvärden. I en lokal extrempunkt är derivatan
(lutningen) lika med 0.

::: formel "Terrasspunkt"
Om en kurva planar ut i en punkt (tangenten blir vågrät) men sedan
fortsätter i samma riktning som innan kallas punkten en **terrasspunkt**.
Även i en terrasspunkt är derivatan (lutningen) lika med 0.
:::

Sammanfattningsvis gäller att om $f'(a) = 0$ så är punkten där $x = a$
antingen en lokal maximipunkt, en lokal minimipunkt eller en
terrasspunkt.

Huruvida en punkt är en maximi-, minimi- eller terrasspunkt kallas
punktens **karaktär**. Karaktären kan alltid bestämmas med hjälp av en
**teckentabell**, där vi undersöker tecknet på $f'(x)$ strax till vänster
och strax till höger om punkten (se exemplet nedan). Är funktionen en
andragradsfunktion kan karaktären bestämmas snabbare, direkt utifrån
tecknet framför $x^2$-termen: en positiv $x^2$-term ger en "glad" kurva
och en minimipunkt, medan en negativ $x^2$-term ger en "sur" kurva och en
maximipunkt.

## Bestämma extrempunkter och deras karaktär

::: tips "Bestämma extrempunkter och deras karaktär"
1. Derivera den ursprungliga funktionen, sätt derivatan lika med 0 och lös
   ekvationen. Det ger extrempunkternas $x$-koordinater.
2. Sätt in $x$-värdena från steg 1 i den **ursprungliga** funktionen. Det
   ger extrempunkternas $y$-koordinater.
3. Bestäm punkternas karaktär med hjälp av en teckentabell.
:::

::: exempel "Exempel 1 — Bestäm lokala extrempunkter och deras karaktär (Mellan)"
hjälpmedel: utan
**Bestäm de lokala extrempunkterna och deras karaktär till funktionen**

::: handskrift
typ: extrempunkterkarak
:::

::: textlosning
$$
f(x) = x^3 - 6x^2 + 9x + 3
$$

Steg 1: Vi deriverar funktionen, sätter derivatan lika med 0 och löser
ekvationen för att få fram extrempunkternas $x$-koordinater.

$$
f'(x) = 3x^2 - 12x + 9
$$

$$
f'(x) = 0 \quad \Rightarrow \quad 3x^2 - 12x + 9 = 0
$$

Vi delar båda led med 3 och löser med $pq$-formeln.

$$
x^2 - 4x + 3 = 0
$$

$$
\begin{aligned}
x &= 2 \pm \sqrt{2^2 - 3} \\
x &= 2 \pm \sqrt{1} \\
x &= 2 \pm 1
\end{aligned}
$$

vilket ger $x_1 = 1$ och $x_2 = 3$.

Steg 2: Vi sätter in $x$-värdena i den ursprungliga funktionen för att få
fram extrempunkternas $y$-koordinater.

$$
f(1) = 1^3 - 6 \cdot 1^2 + 9 \cdot 1 + 3 = 7
$$

$$
f(3) = 3^3 - 6 \cdot 3^2 + 9 \cdot 3 + 3 = 3
$$

Punkterna $(1, 7)$ och $(3, 3)$ har alltså derivatan 0.

Steg 3: Vi bestämmer punkternas karaktär med en teckentabell. Vi sätter in
ett valfritt värde mindre än 1 (till exempel $x = 0$), ett värde mellan 1 och 3
(till exempel $x = 2$) och ett värde större än 3 (till exempel $x = 10$) i derivatan.

$$
f'(0) = 3 \cdot 0^2 - 12 \cdot 0 + 9 = 9 > 0
$$

$$
f'(2) = 3 \cdot 2^2 - 12 \cdot 2 + 9 = -3 < 0
$$

$$
f'(10) = 3 \cdot 10^2 - 12 \cdot 10 + 9 = 189 > 0
$$

| $x$ | $x < 1$ | $x = 1$ | $1 < x < 3$ | $x = 3$ | $x > 3$ |
| --- | --- | --- | --- | --- | --- |
| $f'(x)$ | $+$ | $0$ | $-$ | $0$ | $+$ |
| $f(x)$ | $\nearrow$ | $7$ | $\searrow$ | $3$ | $\nearrow$ |

Derivatans teckenväxling $+ \to 0 \to -$ vid $x = 1$ visar att $(1, 7)$ är
en lokal maximipunkt, och teckenväxlingen $- \to 0 \to +$ vid $x = 3$
visar att $(3, 3)$ är en lokal minimipunkt.

**Svar:** $(1, 7)$ är en lokal maximipunkt och $(3, 3)$ är en lokal
minimipunkt.
:::
:::

::: exempel "Exempel 2 — Extrempunkt till en andragradsfunktion (Grund)"
hjälpmedel: utan
**Bestäm extrempunkten och dess karaktär till funktionen**

::: handskrift
typ: extrempunktandragrad
:::

::: textlosning
$$
f(x) = 3x^2 - 6x + 2
$$

Vi deriverar funktionen, sätter derivatan lika med 0 och löser ekvationen
för att få fram extrempunktens $x$-koordinat.

$$
f'(x) = 6x - 6
$$

$$
f'(x) = 0 \quad \Rightarrow \quad 6x - 6 = 0 \quad \Rightarrow \quad x = 1
$$

Vi sätter in $x = 1$ i den ursprungliga funktionen för att få fram
extrempunktens $y$-koordinat.

$$
f(1) = 3 \cdot 1^2 - 6 \cdot 1 + 2 = -1
$$

Extrempunkten har alltså koordinaterna $(1, -1)$.

Eftersom $f(x)$ är en andragradsfunktion kan vi bestämma karaktären
snabbare, utan teckentabell, genom tecknet framför $x^2$-termen.
Koefficienten framför $x^2$ är 3, som är positiv, vilket ger en "glad"
kurva och därmed en minimipunkt.

**Svar:** $(1, -1)$ är en lokal minimipunkt.
:::
:::

::: sammanfattning "Sammanfattning"

::: sampunkt "Var derivatan är noll"
- Där $f'(x) = 0$ är tangenten vågrät.
- Punkten är då antingen en **lokal maximipunkt**, en **lokal minimipunkt** eller en **terrasspunkt**.
- **Terrasspunkt:** kurvan planar ut men fortsätter sedan i samma riktning.
:::

::: sampunkt "Extrempunkt och extremvärde"
- Maximi- och minimipunkter kallas gemensamt **lokala extrempunkter**.
- Funktionsvärdet i en sådan punkt är det **lokala extremvärdet**.
- Ordet lokal betyder att det bara gäller i ett litet intervall kring punkten.
:::

::: sampunkt "Arbetsgång"
1. Derivera, sätt $f'(x) = 0$ och lös ekvationen. Det ger $x$-koordinaterna.
2. Sätt in $x$-värdena i den **ursprungliga** funktionen. Det ger $y$-koordinaterna.
3. Bestäm punkternas karaktär med en teckentabell.
:::

::: sampunkt "Karaktär"
- Teckenväxling $+ \to 0 \to -$ ger en **maximipunkt**.
- Teckenväxling $- \to 0 \to +$ ger en **minimipunkt**.
- Samma tecken på båda sidor ger en terrasspunkt.
- Genväg för andragradsfunktioner: positiv $x^2$-term ger minimipunkt, negativ ger maximipunkt.

::: figur
<svg viewBox="0 22 272 88" width="369" height="119" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="Tre punkter dar derivatan ar 0 och tangenten vagrat. Maximipunkt med plus fore och minus efter, minimipunkt med minus fore och plus efter, terrasspunkt med plus pa bada sidor."><polyline points="11.6,69.2 12,68.4 12.4,67.7 12.8,67 13.2,66.3 13.6,65.6 14,65 14.4,64.3 14.8,63.6 15.2,63 15.7,62.3 16.1,61.7 16.5,61.1 16.9,60.5 17.3,59.8 17.7,59.3 18.1,58.7 18.5,58.1 18.9,57.5 19.3,57 19.7,56.4 20.1,55.9 20.5,55.3 20.9,54.8 21.3,54.3 21.7,53.8 22.1,53.3 22.5,52.8 22.9,52.3 23.3,51.9 23.7,51.4 24.2,50.9 24.6,50.5 25,50.1 25.4,49.6 25.8,49.2 26.2,48.8 26.6,48.4 27,48 27.4,47.7 27.8,47.3 28.2,46.9 28.6,46.6 29,46.2 29.4,45.9 29.8,45.6 30.2,45.3 30.6,45 31,44.7 31.4,44.4 31.9,44.1 32.3,43.8 32.7,43.6 33.1,43.3 33.5,43.1 33.9,42.8 34.3,42.6 34.7,42.4 35.1,42.2 35.5,42 35.9,41.8 36.3,41.6 36.7,41.5 37.1,41.3 37.5,41.2 37.9,41 38.3,40.9 38.7,40.8 39.1,40.7 39.5,40.6 39.9,40.5 40.4,40.4 40.8,40.3 41.2,40.2 41.6,40.2 42,40.1 42.4,40.1 42.8,40 43.2,40 43.6,40 44,40 44.4,40 44.8,40 45.2,40 45.6,40.1 46,40.1 46.4,40.2 46.8,40.2 47.2,40.3 47.6,40.4 48.1,40.5 48.5,40.6 48.9,40.7 49.3,40.8 49.7,40.9 50.1,41 50.5,41.2 50.9,41.3 51.3,41.5 51.7,41.6 52.1,41.8 52.5,42 52.9,42.2 53.3,42.4 53.7,42.6 54.1,42.8 54.5,43.1 54.9,43.3 55.3,43.6 55.7,43.8 56.2,44.1 56.6,44.4 57,44.7 57.4,45 57.8,45.3 58.2,45.6 58.6,45.9 59,46.2 59.4,46.6 59.8,46.9 60.2,47.3 60.6,47.7 61,48 61.4,48.4 61.8,48.8 62.2,49.2 62.6,49.6 63,50.1 63.4,50.5 63.8,50.9 64.3,51.4 64.7,51.9 65.1,52.3 65.5,52.8 65.9,53.3 66.3,53.8 66.7,54.3 67.1,54.8 67.5,55.3 67.9,55.9 68.3,56.4 68.7,57 69.1,57.5 69.5,58.1 69.9,58.7 70.3,59.3 70.7,59.8 71.1,60.5 71.5,61.1 71.9,61.7 72.4,62.3 72.8,63 73.2,63.6 73.6,64.3 74,65 74.4,65.6 74.8,66.3 75.2,67 75.6,67.7 76,68.4 76.4,69.2" fill="none" stroke="#2563c9" stroke-width="2" stroke-linejoin="round"/><line x1="28" y1="40" x2="60" y2="40" stroke="#c8324a" stroke-width="1.8"/><circle cx="44" cy="40" r="3.4" fill="#c8324a"/><text x="14" y="46" text-anchor="middle" font-size="14" fill="#4a7d3a">+</text><text x="74" y="46" text-anchor="middle" font-size="14" fill="#4a7d3a">−</text><polyline points="103.6,40.8 104,41.6 104.4,42.3 104.8,43 105.2,43.7 105.6,44.4 106,45 106.4,45.7 106.8,46.4 107.2,47 107.7,47.7 108.1,48.3 108.5,48.9 108.9,49.5 109.3,50.2 109.7,50.7 110.1,51.3 110.5,51.9 110.9,52.5 111.3,53 111.7,53.6 112.1,54.1 112.5,54.7 112.9,55.2 113.3,55.7 113.7,56.2 114.1,56.7 114.5,57.2 114.9,57.7 115.3,58.1 115.8,58.6 116.2,59.1 116.6,59.5 117,59.9 117.4,60.4 117.8,60.8 118.2,61.2 118.6,61.6 119,62 119.4,62.3 119.8,62.7 120.2,63.1 120.6,63.4 121,63.8 121.4,64.1 121.8,64.4 122.2,64.7 122.6,65 123,65.3 123.4,65.6 123.9,65.9 124.3,66.2 124.7,66.4 125.1,66.7 125.5,66.9 125.9,67.2 126.3,67.4 126.7,67.6 127.1,67.8 127.5,68 127.9,68.2 128.3,68.4 128.7,68.5 129.1,68.7 129.5,68.8 129.9,69 130.3,69.1 130.7,69.2 131.1,69.3 131.5,69.4 132,69.5 132.4,69.6 132.8,69.7 133.2,69.8 133.6,69.8 134,69.9 134.4,69.9 134.8,70 135.2,70 135.6,70 136,70 136.4,70 136.8,70 137.2,70 137.6,69.9 138,69.9 138.4,69.8 138.8,69.8 139.2,69.7 139.6,69.6 140.1,69.5 140.5,69.4 140.9,69.3 141.3,69.2 141.7,69.1 142.1,69 142.5,68.8 142.9,68.7 143.3,68.5 143.7,68.4 144.1,68.2 144.5,68 144.9,67.8 145.3,67.6 145.7,67.4 146.1,67.2 146.5,66.9 146.9,66.7 147.3,66.4 147.7,66.2 148.2,65.9 148.6,65.6 149,65.3 149.4,65 149.8,64.7 150.2,64.4 150.6,64.1 151,63.8 151.4,63.4 151.8,63.1 152.2,62.7 152.6,62.3 153,62 153.4,61.6 153.8,61.2 154.2,60.8 154.6,60.4 155,59.9 155.4,59.5 155.8,59.1 156.3,58.6 156.7,58.1 157.1,57.7 157.5,57.2 157.9,56.7 158.3,56.2 158.7,55.7 159.1,55.2 159.5,54.7 159.9,54.1 160.3,53.6 160.7,53 161.1,52.5 161.5,51.9 161.9,51.3 162.3,50.7 162.7,50.2 163.1,49.5 163.5,48.9 163.9,48.3 164.4,47.7 164.8,47 165.2,46.4 165.6,45.7 166,45 166.4,44.4 166.8,43.7 167.2,43 167.6,42.3 168,41.6 168.4,40.8" fill="none" stroke="#2563c9" stroke-width="2" stroke-linejoin="round"/><line x1="120" y1="70" x2="152" y2="70" stroke="#c8324a" stroke-width="1.8"/><circle cx="136" cy="70" r="3.4" fill="#c8324a"/><text x="106" y="76" text-anchor="middle" font-size="14" fill="#4a7d3a">−</text><text x="166" y="76" text-anchor="middle" font-size="14" fill="#4a7d3a">+</text><polyline points="193.7,82.6 194.1,81.6 194.5,80.6 195,79.6 195.4,78.7 195.8,77.7 196.3,76.8 196.7,76 197.1,75.1 197.5,74.3 198,73.5 198.4,72.7 198.8,71.9 199.3,71.2 199.7,70.5 200.1,69.8 200.5,69.1 201,68.5 201.4,67.8 201.8,67.2 202.3,66.6 202.7,66.1 203.1,65.5 203.5,65 204,64.5 204.4,64 204.8,63.5 205.3,63 205.7,62.6 206.1,62.2 206.6,61.7 207,61.3 207.4,61 207.8,60.6 208.3,60.2 208.7,59.9 209.1,59.6 209.6,59.3 210,59 210.4,58.7 210.8,58.4 211.3,58.2 211.7,58 212.1,57.7 212.6,57.5 213,57.3 213.4,57.1 213.8,56.9 214.3,56.8 214.7,56.6 215.1,56.5 215.6,56.3 216,56.2 216.4,56.1 216.8,55.9 217.3,55.8 217.7,55.7 218.1,55.7 218.6,55.6 219,55.5 219.4,55.4 219.8,55.4 220.3,55.3 220.7,55.3 221.1,55.2 221.6,55.2 222,55.1 222.4,55.1 222.9,55.1 223.3,55.1 223.7,55.1 224.1,55 224.6,55 225,55 225.4,55 225.9,55 226.3,55 226.7,55 227.1,55 227.6,55 228,55 228.4,55 228.9,55 229.3,55 229.7,55 230.1,55 230.6,55 231,55 231.4,55 231.9,55 232.3,54.9 232.7,54.9 233.1,54.9 233.6,54.9 234,54.9 234.4,54.8 234.9,54.8 235.3,54.7 235.7,54.7 236.2,54.6 236.6,54.6 237,54.5 237.4,54.4 237.9,54.3 238.3,54.3 238.7,54.2 239.2,54.1 239.6,53.9 240,53.8 240.4,53.7 240.9,53.5 241.3,53.4 241.7,53.2 242.2,53.1 242.6,52.9 243,52.7 243.4,52.5 243.9,52.3 244.3,52 244.7,51.8 245.2,51.6 245.6,51.3 246,51 246.4,50.7 246.9,50.4 247.3,50.1 247.7,49.8 248.2,49.4 248.6,49 249,48.7 249.5,48.3 249.9,47.8 250.3,47.4 250.7,47 251.2,46.5 251.6,46 252,45.5 252.5,45 252.9,44.5 253.3,43.9 253.7,43.4 254.2,42.8 254.6,42.2 255,41.5 255.5,40.9 255.9,40.2 256.3,39.5 256.7,38.8 257.2,38.1 257.6,37.3 258,36.5 258.5,35.7 258.9,34.9 259.3,34 259.7,33.2 260.2,32.3 260.6,31.3 261,30.4 261.5,29.4 261.9,28.4 262.3,27.4" fill="none" stroke="#2563c9" stroke-width="2" stroke-linejoin="round"/><line x1="212" y1="55" x2="244" y2="55" stroke="#c8324a" stroke-width="1.8"/><circle cx="228" cy="55" r="3.4" fill="#c8324a"/><text x="204" y="45" text-anchor="middle" font-size="14" fill="#4a7d3a">+</text><text x="252" y="72" text-anchor="middle" font-size="14" fill="#4a7d3a">+</text><text x="44" y="104" text-anchor="middle" font-size="14" fill="#1f2530">maximipunkt</text><text x="136" y="104" text-anchor="middle" font-size="14" fill="#1f2530">minimipunkt</text><text x="228" y="104" text-anchor="middle" font-size="14" fill="#1f2530">terrasspunkt</text></svg>
:::
:::

:::
