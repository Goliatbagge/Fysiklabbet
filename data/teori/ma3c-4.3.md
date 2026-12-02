---
id: ma3c-4.3
title: Största och minsta värde i ett intervall samt kurvkonstruktion
course: Matematik fortsättning nivå 1c
chapter: Kurvor och extremvärden
chapterNumber: 4
section: '4.3'
---

# Största och minsta värde i ett intervall samt kurvkonstruktion

Sedan tidigare vet vi hur vi bestämmer en funktions extrempunkter och deras
karaktär (maximipunkt, minimipunkt eller terrasspunkt).

::: tips "Kom ihåg — bestämma extrempunkter och deras karaktär"
1. Derivera den ursprungliga funktionen, sätt derivatan lika med 0 och lös
   ekvationen. Vi får då fram extrempunkternas $x$-koordinater.
2. Sätt in de $x$-värden vi fick fram i steg 1 i den **ursprungliga**
   funktionen. Vi får då fram extrempunkternas $y$-koordinater.
3. Bestäm extrempunkternas karaktär med hjälp av en teckentabell.
:::

Ibland ska vi bestämma en funktions största eller minsta värde i ett
**slutet intervall**, det vill säga ett intervall där även ändpunkterna
$a \leq x \leq b$ räknas med. Det största eller minsta värdet i intervallet
finns då alltid antingen i en extrempunkt **eller** i en av intervallets
ändpunkter — aldrig någon annanstans.

::: tips "Bestämma största och minsta värdet i ett intervall"
1. Sätt in intervallets ändpunkter i $f(x)$ för att få fram
   $y$-koordinaterna i dessa ändpunkter.
2. Beräkna $y$-koordinaterna i de extrempunkter som ligger inom intervallet,
   enligt metoden för att bestämma extrempunkter med derivata (se
   kom-ihåg-rutan ovan).
3. Det största respektive minsta värdet bland punkterna i steg 1 och 2 är
   funktionens största respektive minsta värde i intervallet.
:::

## Kurvkonstruktion

Vid **kurvkonstruktion** använder vi samma metod som ovan för att bestämma
extrempunkter och deras karaktär. Därefter skissar vi kurvan utifrån
extrempunkternas läge och karaktär — utan att räkna ut fler punkter än
nödvändigt.

::: exempel "Exempel 1 — Största och minsta värde samt kurvkonstruktion (Avancerad)"
hjälpmedel: utan
**Funktionen $f(x) = x^3 - 3x$ är given i intervallet $-2 \leq x \leq 3$.
Bestäm funktionens största och minsta värde i intervallet och skissa sedan
grafen utan digitala hjälpmedel.**

::: handskrift
typ: storstaminsta
:::

::: textlosning
Vi börjar med att bestämma $y$-koordinaterna i intervallets
ändpunkter.

$$
f(-2) = (-2)^3 - 3 \cdot (-2) = -8 + 6 = -2 \qquad \Rightarrow \qquad (-2, -2) \text{ är en ändpunkt}
$$

$$
f(3) = 3^3 - 3 \cdot 3 = 27 - 9 = 18 \qquad \Rightarrow \qquad (3, 18) \text{ är en ändpunkt}
$$

Därefter bestämmer vi $y$-koordinaterna i extrempunkterna. Vi börjar med att
derivera och ta fram de $x$-värden där derivatan (lutningen) är $0$.

$$
f'(x) = 3x^2 - 3
$$

$f'(x) = 0$ ger

$$
3x^2 - 3 = 0 \quad \Leftrightarrow \quad 3x^2 = 3 \quad \Leftrightarrow \quad x^2 = 1 \quad \Leftrightarrow \quad x = \pm\sqrt{1}
$$

vilket ger $x_1 = -1$ och $x_2 = 1$. Vi sätter in dessa $x$-värden i den
ursprungliga funktionen för att få extrempunkternas $y$-koordinater.

$$
f(-1) = (-1)^3 - 3 \cdot (-1) = -1 + 3 = 2 \qquad \Rightarrow \qquad (-1, 2) \text{ är en extrempunkt}
$$

$$
f(1) = 1^3 - 3 \cdot 1 = 1 - 3 = -2 \qquad \Rightarrow \qquad (1, -2) \text{ är en extrempunkt}
$$

Vi jämför nu $y$-värdena i ändpunkterna och i extrempunkterna: $-2$, $18$,
$2$ och $-2$. Det största värdet är $18$ (i ändpunkten $x = 3$) och det
minsta är $-2$ (både i ändpunkten $x = -2$ och i extrempunkten $x = 1$).

**Svar:** Största värdet är $18$. Minsta värdet är $-2$.

Nu skissar vi grafen. Vi har redan fått fram ändpunkterna $(-2, -2)$ och
$(3, 18)$ samt extrempunkterna $(-1, 2)$ och $(1, -2)$. Vi bestämmer
extrempunkternas karaktär med hjälp av en teckentabell. Vi fyller i de
$x$-värden vi har fått fram där derivatan är $0$, och testar sedan tecknet
på $f'(x) = 3x^2 - 3$ i en punkt i vart och ett av de tre delintervallen.

$$
f'(-2) = 3 \cdot (-2)^2 - 3 = 12 - 3 = 9 \quad \Rightarrow \quad + \qquad
f'(0) = 3 \cdot 0^2 - 3 = -3 \quad \Rightarrow \quad - \qquad
f'(2) = 3 \cdot 2^2 - 3 = 12 - 3 = 9 \quad \Rightarrow \quad +
$$

| $x$ | | $-1$ | | $1$ | |
|:---:|:---:|:---:|:---:|:---:|:---:|
| $f'(x)$ | $+$ | $0$ | $-$ | $0$ | $+$ |
| $f(x)$ | $\nearrow$ | $\rightarrow$ | $\searrow$ | $\rightarrow$ | $\nearrow$ |

Teckentabellen visar att kurvan har en **maximipunkt** i $(-1, 2)$ (växande
$\to$ avtagande) och en **minimipunkt** i $(1, -2)$ (avtagande $\to$
växande). Vi förbinder nu de fyra punkterna med en jämn kurva.

::: figur
<svg viewBox="4 0 240 242" width="351" height="354" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="Grafen till f av x lika med x upphöjt till tre minus tre x, ritad på intervallet minus två till tre. Ändpunkterna vid x lika med minus två och x lika med tre är markerade med fyllda svarta punkter, eftersom de ingår i det slutna intervallet. Maximipunkten vid minus ett, två och minimipunkten vid ett, minus två är markerade med fyllda röda punkter.">
<line x1="16" y1="155" x2="206" y2="155" stroke="rgba(31,37,48,0.22)" stroke-width="1" stroke-dasharray="3 3"/>
<line x1="16" y1="105" x2="206" y2="105" stroke="rgba(31,37,48,0.22)" stroke-width="1" stroke-dasharray="3 3"/>
<line x1="16" y1="55" x2="206" y2="55" stroke="rgba(31,37,48,0.22)" stroke-width="1" stroke-dasharray="3 3"/>
<text x="90" y="159" font-size="11" text-anchor="end" fill="#1f2530">5</text>
<text x="90" y="109" font-size="11" text-anchor="end" fill="#1f2530">10</text>
<text x="90" y="59" font-size="11" text-anchor="end" fill="#1f2530">15</text>
<line x1="16" y1="205" x2="206" y2="205" stroke="#1f2530" stroke-width="1.6"/>
<polygon points="216,205 206,200.5 206,209.5" fill="#1f2530"/>
<line x1="100" y1="235" x2="100" y2="23" stroke="#1f2530" stroke-width="1.6"/>
<polygon points="100,13 95.5,23 104.5,23" fill="#1f2530"/>
<text x="222" y="209" font-size="13" text-anchor="start" fill="#1f2530"><tspan font-style="italic">x</tspan></text>
<text x="107" y="18" font-size="13" text-anchor="start" fill="#1f2530"><tspan font-style="italic">y</tspan></text>
<text x="32" y="219" font-size="11" text-anchor="middle" fill="#1f2530">−2</text>
<text x="66" y="219" font-size="11" text-anchor="middle" fill="#1f2530">−1</text>
<text x="90" y="219" font-size="11" text-anchor="end" fill="#1f2530">0</text>
<text x="134" y="219" font-size="11" text-anchor="middle" fill="#1f2530">1</text>
<text x="168" y="219" font-size="11" text-anchor="middle" fill="#1f2530">2</text>
<text x="202" y="219" font-size="11" text-anchor="middle" fill="#1f2530">3</text>
<path d="M 32,225 C 33.42,221.85 37.67,211.3 40.5,206.1 C 43.33,200.9 46.17,196.98 49,193.8 C 51.83,190.62 54.67,188.47 57.5,187 C 60.33,185.53 63.17,185.05 66,185 C 68.83,184.95 71.67,185.65 74.5,186.7 C 77.33,187.75 80.17,189.47 83,191.3 C 85.83,193.13 88.67,195.42 91.5,197.7 C 94.33,199.98 97.17,202.57 100,205 C 102.83,207.43 105.67,210 108.5,212.3 C 111.33,214.6 114.17,216.97 117,218.8 C 119.83,220.63 122.67,222.27 125.5,223.3 C 128.33,224.33 131.17,225.05 134,225 C 136.83,224.95 139.67,224.45 142.5,223 C 145.33,221.55 148.17,219.48 151,216.3 C 153.83,213.12 156.67,209.12 159.5,203.9 C 162.33,198.68 165.17,192.55 168,185 C 170.83,177.45 173.67,168.8 176.5,158.6 C 179.33,148.4 182.17,136.98 185,123.8 C 187.83,110.62 190.67,95.97 193.5,79.5 C 196.33,63.03 200.58,34.08 202,25" fill="none" stroke="#2563c9" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>
<circle cx="32" cy="225" r="3.4" fill="#1f2530"/>
<circle cx="202" cy="25" r="3.4" fill="#1f2530"/>
<circle cx="66" cy="185" r="3.4" fill="#c8324a"/>
<circle cx="134" cy="225" r="3.4" fill="#c8324a"/>
</svg>
:::

*Ändpunkterna $(-2, -2)$ och $(3, 18)$ ingår i det slutna intervallet och
markeras med fyllda svarta punkter, maximipunkten $(-1, 2)$ och minimipunkten $(1, -2)$ med fyllda röda punkter.
Kurvan är växande fram till maximipunkten, avtagande mellan max- och
minimipunkten, och därefter växande igen fram till högra ändpunkten.*
:::
:::

::: sammanfattning "Sammanfattning"

::: sampunkt "Slutet intervall"
- I ett **slutet intervall** $a \leq x \leq b$ räknas även ändpunkterna med.
- Största och minsta värdet finns alltid antingen i en **extrempunkt** eller i en **ändpunkt**, aldrig någon annanstans.
:::

::: sampunkt "Arbetsgång"
1. Sätt in intervallets ändpunkter i $f(x)$ och beräkna deras $y$-värden.
2. Bestäm extrempunkterna inom intervallet på vanligt sätt med derivatan.
3. Jämför alla $y$-värden. Det största respektive minsta är svaret.
- Extrempunkter utanför intervallet räknas inte.
:::

::: sampunkt "Kurvkonstruktion"
- Bestäm extrempunkterna och deras karaktär, samt ändpunkterna.
- Förbind punkterna med en jämn kurva. Räkna inte ut fler punkter än nödvändigt.
- Markera ändpunkterna med fyllda punkter, eftersom de ingår i det slutna intervallet.
:::

::: sampunkt "Typexempel"
- $f(x) = x^3 - 3x$ på $-2 \leq x \leq 3$ har ändpunkterna $(-2, -2)$ och $(3, 18)$.
- Extrempunkterna är maximum i $(-1, 2)$ och minimum i $(1, -2)$.
- Största värdet är 18 i en ändpunkt, minsta värdet är $-2$ i både en ändpunkt och en extrempunkt.

::: figur
<svg viewBox="-16 2 246 108" width="334" height="147" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="Grafen till x upphojt till 3 minus 3x pa intervallet fran minus 2 till 3. Andpunkterna och extrempunkterna ar markerade. Storsta vardet 18 finns i en andpunkt, minsta vardet minus 2 i bade en andpunkt och en minimipunkt."><line x1="4" y1="91.2" x2="218" y2="91.2" stroke="#1f2530" stroke-width="1.4" stroke-linecap="butt"/><polygon points="226,91.2 218,94.8 218,87.6" fill="#1f2530"/><line x1="90" y1="106" x2="90" y2="12" stroke="#1f2530" stroke-width="1.4" stroke-linecap="butt"/><polygon points="90,4 93.6,12 86.4,12" fill="#1f2530"/><text x="222" y="85.2" text-anchor="middle" font-size="14" fill="#1f2530"><tspan font-style="italic">x</tspan></text><line x1="90" y1="12" x2="210" y2="12" stroke="#1f2530" stroke-width="1.1" stroke-dasharray="4 3"/><line x1="10" y1="100" x2="138" y2="100" stroke="#1f2530" stroke-width="1.1" stroke-dasharray="4 3"/><polyline points="10,100 11.3,98.8 12.5,97.6 13.8,96.5 15,95.5 16.3,94.4 17.5,93.5 18.8,92.6 20,91.7 21.3,90.9 22.5,90.1 23.8,89.3 25,88.6 26.3,88 27.5,87.4 28.8,86.8 30,86.3 31.3,85.8 32.5,85.3 33.8,84.9 35,84.5 36.3,84.1 37.5,83.8 38.8,83.5 40,83.3 41.3,83.1 42.5,82.9 43.8,82.7 45,82.6 46.3,82.5 47.5,82.5 48.8,82.4 50,82.4 51.3,82.4 52.5,82.5 53.8,82.5 55,82.6 56.3,82.7 57.5,82.8 58.8,83 60,83.2 61.3,83.3 62.5,83.6 63.8,83.8 65,84 66.3,84.3 67.5,84.6 68.8,84.8 70,85.2 71.3,85.5 72.5,85.8 73.8,86.1 75,86.5 76.3,86.8 77.5,87.2 78.8,87.6 80,88 81.3,88.4 82.5,88.8 83.8,89.2 85,89.6 86.3,90 87.5,90.4 88.8,90.8 90,91.2 91.3,91.6 92.5,92 93.8,92.4 95,92.8 96.3,93.2 97.5,93.6 98.8,94 100,94.4 101.3,94.8 102.5,95.2 103.8,95.6 105,95.9 106.3,96.3 107.5,96.6 108.8,96.9 110,97.3 111.3,97.6 112.5,97.8 113.8,98.1 115,98.4 116.3,98.6 117.5,98.8 118.8,99.1 120,99.2 121.3,99.4 122.5,99.6 123.8,99.7 125,99.8 126.3,99.9 127.5,99.9 128.8,100 130,100 131.3,100 132.5,99.9 133.8,99.9 135,99.8 136.3,99.7 137.5,99.5 138.8,99.3 140,99.1 141.3,98.9 142.5,98.6 143.8,98.3 145,97.9 146.3,97.5 147.5,97.1 148.8,96.6 150,96.2 151.3,95.6 152.5,95 153.8,94.4 155,93.8 156.3,93.1 157.5,92.3 158.8,91.5 160,90.7 161.3,89.8 162.5,88.9 163.8,88 165,86.9 166.3,85.9 167.5,84.8 168.8,83.6 170,82.4 171.3,81.1 172.5,79.8 173.8,78.5 175,77 176.3,75.6 177.5,74 178.8,72.4 180,70.8 181.3,69.1 182.5,67.3 183.8,65.5 185,63.6 186.3,61.7 187.5,59.7 188.8,57.6 190,55.5 191.3,53.3 192.5,51 193.8,48.7 195,46.3 196.3,43.8 197.5,41.3 198.8,38.7 200,36 201.3,33.3 202.5,30.4 203.8,27.5 205,24.6 206.3,21.6 207.5,18.4 208.8,15.3 210,12" fill="none" stroke="#2563c9" stroke-width="2" stroke-linejoin="round"/><circle cx="10" cy="100" r="3.4" fill="#c8324a"/><circle cx="50" cy="82.4" r="3.4" fill="#c8324a"/><circle cx="130" cy="100" r="3.4" fill="#c8324a"/><circle cx="210" cy="12" r="3.4" fill="#c8324a"/><text x="84" y="17" text-anchor="end" font-size="14" fill="#1f2530">18</text><text x="4" y="105" text-anchor="end" font-size="14" fill="#1f2530">−2</text></svg>
:::
:::

:::
