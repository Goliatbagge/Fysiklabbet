---
id: ma3c-4.7
title: Extremvärdesproblem med digitalt hjälpmedel
course: Matematik fortsättning nivå 1c
chapter: Kurvor och extremvärden
chapterNumber: 4
section: '4.7'
---

# Extremvärdesproblem med digitalt hjälpmedel

I förra avsnittet deriverade vi för hand. Nu låter vi GeoGebra hitta extrempunkten.
Det sparar tid när funktionen är krånglig att derivera eller när ekvationen
$f'(x) = 0$ är svår att lösa.

Det viktigaste måste vi fortfarande göra själva: ställa upp funktionen, bestämma vilka
värden variabeln kan ha och tolka svaret.

::: tips "Så gör du i GeoGebra"
1. Teckna en funktion med **en** variabel och bestäm vilka värden variabeln kan ha.
2. Skriv in funktionen, till exempel `f(x)=x+9/x`.
3. Skriv `Extrempunkt(`<wbr>`f, 0, 10)` om variabeln ligger mellan 0 och 10.
4. Titta på grafen. Är punkten den högsta eller den lägsta i intervallet?
5. Läs av punkten. Den första koordinaten är variabelns värde och den andra är
   funktionens värde.

- Skriv **utan mellanslag** runt räknetecken och likhetstecken. GeoGebra kan tolka ett
  mellanslag som ett gångertecken.
- Efter en **exponent** eller ett **bråk** trycker du på högerpilen (→) på tangentbordet
  innan du skriver vidare. Annars hamnar resten i exponenten eller i nämnaren.
:::

Verktyget **Extrempunkt** i verktygsfältet gör samma sak när vi klickar på grafen.
GeoGebra avrundar till två decimaler. Behövs fler ändrar vi avrundningen i
inställningarna.

::: exempel "Exempel 1 — Cylinder med största volym (Avancerad)"
hjälpmedel: geogebra
**En cylinder ska tillverkas så att summan av höjden och diametern är 50 cm. Vilken
radie ska cylindern ha för att volymen ska bli så stor som möjligt? Använd GeoGebra.**

::: figur
<svg viewBox="24 10 178 149" width="205" height="171" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="En cylinder med radien r och höjden h."><path d="M30,30 L30,142 A60,14 0 0 0 150,142 L150,30" fill="rgba(37,99,201,0.13)" stroke="#1f2530" stroke-width="1.8" stroke-linejoin="round"/><path d="M30,142 A60,14 0 0 1 150,142" fill="none" stroke="rgba(31,37,48,0.45)" stroke-width="1.3" stroke-dasharray="5 4"/><ellipse cx="90" cy="30" rx="60" ry="14" fill="#c3cede" stroke="#1f2530" stroke-width="1.8"/><circle cx="90" cy="142" r="2.4" fill="#1f2530"/><line x1="90" y1="142" x2="150" y2="142" stroke="#c8324a" stroke-width="2"/><text x="120" y="121" font-size="17" text-anchor="middle" fill="#c8324a"><tspan font-style="italic">r</tspan></text><line x1="164" y1="38" x2="164" y2="134" stroke="#1f2530" stroke-width="1.4"/><polygon points="164,30 160,39 168,39" fill="#1f2530"/><polygon points="164,142 160,133 168,133" fill="#1f2530"/><text x="172" y="92" font-size="17" text-anchor="start" fill="#1f2530"><tspan font-style="italic">h</tspan></text></svg>
:::

::: handskrift
typ: cylindervolym
:::

::: textlosning
Vi kallar radien $r$ cm och höjden $h$ cm. Cylinderns volym är

$$
V = \pi r^2 h
$$

Här finns två variabler. Diametern är $2r$, och summan av höjden och diametern är 50.
Vi löser ut $h$.

$$
\begin{aligned}
h + 2r &= 50 \\
h &= 50 - 2r
\end{aligned}
$$

Vi sätter in $h = 50 - 2r$ i $V = \pi r^2 h$.

$$
V(r) = \pi r^2(50 - 2r)
$$

Både radien och höjden måste vara positiva. Därför är $r > 0$ och $50 - 2r > 0$,
alltså $0 < r < 25$.

Vi skriver in `V(r)=pi*r^2*(50-2r)` och sedan `Extrempunkt(`<wbr>`V, 0, 25)`.
GeoGebra svarar

$$
(16{,}67;\ 14\,544{,}41)
$$

Grafen visar att punkten är den högsta i intervallet.

::: figur
<svg viewBox="0 0 298 238.8" width="358" height="287" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="Grafen till cylinderns volym V som funktion av radien r mellan 0 och 25 cm. Volymen är 0 i båda ändarna och störst i punkten (16,67; 14 544,41)."><line x1="102" y1="24" x2="102" y2="212.8" stroke="rgba(31,37,48,0.13)" stroke-width="1"/><line x1="142" y1="24" x2="142" y2="212.8" stroke="rgba(31,37,48,0.13)" stroke-width="1"/><line x1="182" y1="24" x2="182" y2="212.8" stroke="rgba(31,37,48,0.13)" stroke-width="1"/><line x1="222" y1="24" x2="222" y2="212.8" stroke="rgba(31,37,48,0.13)" stroke-width="1"/><line x1="262" y1="24" x2="262" y2="212.8" stroke="rgba(31,37,48,0.13)" stroke-width="1"/><line x1="62" y1="153.8" x2="278" y2="153.8" stroke="rgba(31,37,48,0.13)" stroke-width="1"/><line x1="62" y1="94.8" x2="278" y2="94.8" stroke="rgba(31,37,48,0.13)" stroke-width="1"/><line x1="62" y1="35.8" x2="278" y2="35.8" stroke="rgba(31,37,48,0.13)" stroke-width="1"/><line x1="62" y1="212.8" x2="282" y2="212.8" stroke="#1f2530" stroke-width="1.6"/><polygon points="288,212.8 279,208.3 279,217.3" fill="#1f2530"/><line x1="62" y1="212.8" x2="62" y2="20" stroke="#1f2530" stroke-width="1.6"/><polygon points="62,14 57.5,23 66.5,23" fill="#1f2530"/><text x="287" y="203.8" font-size="17" text-anchor="end" fill="#1f2530"><tspan font-style="italic">r</tspan></text><text x="72" y="25" font-size="17" text-anchor="start" fill="#1f2530"><tspan font-style="italic">V</tspan></text><text x="287" y="231.8" font-size="17" text-anchor="end" fill="#1f2530">cm</text><text x="52" y="25" font-size="17" text-anchor="end" fill="#1f2530">cm³</text><text x="102" y="231.8" font-size="17" text-anchor="middle" fill="#1f2530">5</text><text x="142" y="231.8" font-size="17" text-anchor="middle" fill="#1f2530">10</text><text x="56" y="159.8" font-size="17" text-anchor="end" fill="#1f2530">5 000</text><text x="56" y="100.8" font-size="17" text-anchor="end" fill="#1f2530">10 000</text><text x="56" y="41.8" font-size="17" text-anchor="end" fill="#1f2530">15 000</text><line x1="195.4" y1="212.8" x2="195.4" y2="41.2" stroke="#1f2530" stroke-width="1.2" stroke-dasharray="5 4"/><polyline points="62,212.8 64.5,212.6 67,212.1 69.5,211.2 72,210 74.5,208.6 77,206.8 79.5,204.7 82,202.4 84.5,199.8 87,197 89.5,193.9 92,190.6 94.5,187.2 97,183.5 99.5,179.7 102,175.7 104.5,171.6 107,167.3 109.5,163 112,158.5 114.5,153.9 117,149.3 119.5,144.6 122,139.8 124.5,135 127,130.2 129.5,125.4 132,120.6 134.5,115.8 137,111 139.5,106.3 142,101.6 144.5,97 147,92.5 149.5,88.1 152,83.8 154.5,79.6 157,75.6 159.5,71.7 162,68 164.5,64.5 167,61.1 169.5,58 172,55.1 174.5,52.4 177,50 179.5,47.9 182,46 184.5,44.4 187,43.1 189.5,42.1 192,41.5 194.5,41.2 197,41.3 199.5,41.7 202,42.5 204.5,43.7 207,45.3 209.5,47.4 212,49.9 214.5,52.8 217,56.2 219.5,60.1 222,64.5 224.5,69.4 227,74.8 229.5,80.8 232,87.3 234.5,94.3 237,101.9 239.5,110.1 242,119 244.5,128.4 247,138.5 249.5,149.2 252,160.5 254.5,172.6 257,185.3 259.5,198.7 262,212.8" fill="none" stroke="#2563c9" stroke-width="2.4" stroke-linejoin="round"/><circle cx="195.3" cy="41.2" r="3.6" fill="#c8324a"/><text x="195.4" y="231.8" font-size="17" text-anchor="middle" fill="#c8324a">16,67</text><text x="190" y="26.5" font-size="17" text-anchor="middle" fill="#c8324a">(16,67; 14 544,41)</text></svg>
:::

Den första koordinaten är radien, och det är den som efterfrågas. Den andra
koordinaten är den största volymen, cirka $14\,544\ \mathrm{cm}^3$.

**Svar:** Radien ska vara cirka 16,7 cm.
:::
:::

GeoGebra kan också ge ett exakt svar. Kommandot `Lös(`<wbr>`V'(r)=0)` ger
derivatans nollställen, $r = 0$ och $r = \dfrac{50}{3}$.

## Punkten måste ligga i intervallet

Extrempunkten som GeoGebra hittar är inte alltid svaret på frågan. Två saker behöver
kontrolleras:

- En extrempunkt **utanför intervallet** räknas inte.
- Det största eller minsta värdet kan finnas i en av intervallets **ändpunkter**.

Därför ska du alltid titta på grafen, även när kommandot har gett ett svar.

::: exempel "Exempel 2 — Hundgård med lite stängsel (Avancerad)"
hjälpmedel: geogebra
**En rektangulär hundgård ska ha arean $60\ \mathrm{m}^2$. Den byggs mot en husvägg, så
där behövs inget stängsel. Väggen är 8 meter lång, och hundgården får inte vara längre
än väggen. Hur många meter stängsel behövs som minst? Använd GeoGebra.**

::: figur
<svg viewBox="20 4 240 184" width="276" height="212" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="En rektangulär hundgård mot en husvägg som är 8 meter lång. Sidan längs väggen är x, de två andra sidorna är y och arean är 60 kvadratmeter."><rect x="30" y="44" width="220" height="24" fill="rgba(31,37,48,0.14)"/><line x1="30" y1="44" x2="30" y2="56" stroke="rgba(31,37,48,0.45)" stroke-width="1"/><line x1="41" y1="56" x2="41" y2="68" stroke="rgba(31,37,48,0.45)" stroke-width="1"/><line x1="52" y1="44" x2="52" y2="56" stroke="rgba(31,37,48,0.45)" stroke-width="1"/><line x1="63" y1="56" x2="63" y2="68" stroke="rgba(31,37,48,0.45)" stroke-width="1"/><line x1="74" y1="44" x2="74" y2="56" stroke="rgba(31,37,48,0.45)" stroke-width="1"/><line x1="85" y1="56" x2="85" y2="68" stroke="rgba(31,37,48,0.45)" stroke-width="1"/><line x1="96" y1="44" x2="96" y2="56" stroke="rgba(31,37,48,0.45)" stroke-width="1"/><line x1="107" y1="56" x2="107" y2="68" stroke="rgba(31,37,48,0.45)" stroke-width="1"/><line x1="118" y1="44" x2="118" y2="56" stroke="rgba(31,37,48,0.45)" stroke-width="1"/><line x1="129" y1="56" x2="129" y2="68" stroke="rgba(31,37,48,0.45)" stroke-width="1"/><line x1="140" y1="44" x2="140" y2="56" stroke="rgba(31,37,48,0.45)" stroke-width="1"/><line x1="151" y1="56" x2="151" y2="68" stroke="rgba(31,37,48,0.45)" stroke-width="1"/><line x1="162" y1="44" x2="162" y2="56" stroke="rgba(31,37,48,0.45)" stroke-width="1"/><line x1="173" y1="56" x2="173" y2="68" stroke="rgba(31,37,48,0.45)" stroke-width="1"/><line x1="184" y1="44" x2="184" y2="56" stroke="rgba(31,37,48,0.45)" stroke-width="1"/><line x1="195" y1="56" x2="195" y2="68" stroke="rgba(31,37,48,0.45)" stroke-width="1"/><line x1="206" y1="44" x2="206" y2="56" stroke="rgba(31,37,48,0.45)" stroke-width="1"/><line x1="217" y1="56" x2="217" y2="68" stroke="rgba(31,37,48,0.45)" stroke-width="1"/><line x1="228" y1="44" x2="228" y2="56" stroke="rgba(31,37,48,0.45)" stroke-width="1"/><line x1="239" y1="56" x2="239" y2="68" stroke="rgba(31,37,48,0.45)" stroke-width="1"/><line x1="30" y1="56" x2="250" y2="56" stroke="rgba(31,37,48,0.45)" stroke-width="1"/><line x1="30" y1="68" x2="250" y2="68" stroke="#1f2530" stroke-width="2"/><line x1="38" y1="30" x2="242" y2="30" stroke="#1f2530" stroke-width="1.3"/><polygon points="30,30 39,26 39,34" fill="#1f2530"/><polygon points="250,30 241,26 241,34" fill="#1f2530"/><text x="140" y="23" font-size="17" text-anchor="middle" fill="#1f2530">8 m</text><rect x="50" y="68" width="180" height="90" fill="rgba(74,125,58,0.13)"/><polyline points="50,68 50,158 230,158 230,68" fill="none" stroke="#7a4f22" stroke-width="2.4" stroke-linejoin="round"/><circle cx="50" cy="158" r="3" fill="#7a4f22"/><circle cx="80" cy="158" r="3" fill="#7a4f22"/><circle cx="110" cy="158" r="3" fill="#7a4f22"/><circle cx="140" cy="158" r="3" fill="#7a4f22"/><circle cx="170" cy="158" r="3" fill="#7a4f22"/><circle cx="200" cy="158" r="3" fill="#7a4f22"/><circle cx="230" cy="158" r="3" fill="#7a4f22"/><circle cx="50" cy="98" r="3" fill="#7a4f22"/><circle cx="230" cy="98" r="3" fill="#7a4f22"/><circle cx="50" cy="128" r="3" fill="#7a4f22"/><circle cx="230" cy="128" r="3" fill="#7a4f22"/><text x="34" y="119" font-size="17" text-anchor="middle" fill="#1f2530"><tspan font-style="italic">y</tspan></text><text x="246" y="119" font-size="17" text-anchor="middle" fill="#1f2530"><tspan font-style="italic">y</tspan></text><text x="140" y="182" font-size="17" text-anchor="middle" fill="#1f2530"><tspan font-style="italic">x</tspan></text><text x="140" y="119" font-size="17" text-anchor="middle" fill="#4a7d3a">60 m²</text></svg>
:::

::: handskrift
typ: hundgard
:::

::: textlosning
Vi kallar sidan längs väggen $x$ meter och de två andra sidorna $y$ meter. Stängslets
längd är

$$
S = x + 2y
$$

Arean är $60\ \mathrm{m}^2$, och vi löser ut $y$.

$$
\begin{aligned}
x \cdot y &= 60 \\[4pt]
y &= \frac{60}{x}
\end{aligned}
$$

Vi sätter in $y = \dfrac{60}{x}$ i $S = x + 2y$.

$$
\begin{aligned}
S(x) &= x + 2 \cdot \frac{60}{x} \\[6pt]
&= x + \frac{120}{x}
\end{aligned}
$$

Hundgården får inte vara längre än väggen, så $0 < x \leq 8$.

Vi skriver in `S(x)=x+120/x` och sedan `Extrempunkt(`<wbr>`S, 0, 8)`. GeoGebra
svarar med ett frågetecken. Det finns alltså ingen extrempunkt i intervallet.

::: figur
<svg viewBox="0 0 288.6 255.2" width="346" height="306" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="Grafen till stängslets längd S som funktion av sidan x. Mellan 0 och 8 meter avtar grafen hela vägen till punkten (8, 23). Minimipunkten (10,95; 21,91) ligger utanför intervallet."><line x1="103" y1="24" x2="103" y2="229.2" stroke="rgba(31,37,48,0.13)" stroke-width="1"/><line x1="172" y1="24" x2="172" y2="229.2" stroke="rgba(31,37,48,0.13)" stroke-width="1"/><line x1="241" y1="24" x2="241" y2="229.2" stroke="rgba(31,37,48,0.13)" stroke-width="1"/><line x1="34" y1="191.2" x2="268.6" y2="191.2" stroke="rgba(31,37,48,0.13)" stroke-width="1"/><line x1="34" y1="153.2" x2="268.6" y2="153.2" stroke="rgba(31,37,48,0.13)" stroke-width="1"/><line x1="34" y1="115.2" x2="268.6" y2="115.2" stroke="rgba(31,37,48,0.13)" stroke-width="1"/><line x1="34" y1="77.2" x2="268.6" y2="77.2" stroke="rgba(31,37,48,0.13)" stroke-width="1"/><line x1="34" y1="39.2" x2="268.6" y2="39.2" stroke="rgba(31,37,48,0.13)" stroke-width="1"/><line x1="34" y1="229.2" x2="272.6" y2="229.2" stroke="#1f2530" stroke-width="1.6"/><polygon points="278.6,229.2 269.6,224.7 269.6,233.7" fill="#1f2530"/><line x1="34" y1="229.2" x2="34" y2="20" stroke="#1f2530" stroke-width="1.6"/><polygon points="34,14 29.5,23 38.5,23" fill="#1f2530"/><text x="277.6" y="220.2" font-size="17" text-anchor="end" fill="#1f2530"><tspan font-style="italic">x</tspan></text><text x="44" y="25" font-size="17" text-anchor="start" fill="#1f2530"><tspan font-style="italic">S</tspan></text><text x="277.6" y="248.2" font-size="17" text-anchor="end" fill="#1f2530">m</text><text x="24" y="25" font-size="17" text-anchor="end" fill="#1f2530">m</text><text x="103" y="248.2" font-size="17" text-anchor="middle" fill="#1f2530">5</text><text x="241" y="248.2" font-size="17" text-anchor="middle" fill="#1f2530">15</text><text x="28" y="197.2" font-size="17" text-anchor="end" fill="#1f2530">10</text><text x="28" y="159.2" font-size="17" text-anchor="end" fill="#1f2530">20</text><text x="28" y="121.2" font-size="17" text-anchor="end" fill="#1f2530">30</text><text x="28" y="83.2" font-size="17" text-anchor="end" fill="#1f2530">40</text><text x="28" y="45.2" font-size="17" text-anchor="end" fill="#1f2530">50</text><line x1="144.4" y1="229.2" x2="144.4" y2="39.2" stroke="#1f2530" stroke-width="1.2" stroke-dasharray="5 4"/><polyline points="67.8,33.8 70.3,45.8 72.8,56.1 75.2,65.2 77.7,73.1 80.2,80.2 82.6,86.4 85.1,92 87.6,97 90,101.5 92.5,105.5 95,109.2 97.5,112.6 99.9,115.6 102.4,118.4 104.9,120.9 107.3,123.2 109.8,125.3 112.3,127.3 114.8,129 117.2,130.7 119.7,132.2 122.2,133.5 124.6,134.8 127.1,136 129.6,137 132,138 134.5,138.9 137,139.7 139.5,140.5 141.9,141.2 144.4,141.8" fill="none" stroke="#2563c9" stroke-width="2.4" stroke-linejoin="round"/><polyline points="144.4,141.8 146.9,142.4 149.4,142.9 151.8,143.3 154.3,143.8 156.8,144.1 159.3,144.5 161.7,144.8 164.2,145 166.7,145.2 169.2,145.4 171.7,145.6 174.1,145.7 176.6,145.8 179.1,145.9 181.6,145.9 184.1,145.9 186.5,145.9 189,145.9 191.5,145.9 194,145.8 196.4,145.7 198.9,145.6 201.4,145.5 203.9,145.4 206.4,145.2 208.8,145.1 211.3,144.9 213.8,144.7 216.3,144.5 218.8,144.3 221.2,144 223.7,143.8 226.2,143.5 228.7,143.3 231.1,143 233.6,142.7 236.1,142.4 238.6,142.1 241.1,141.8 243.5,141.5 246,141.1 248.5,140.8 251,140.5 253.4,140.1 255.9,139.7 258.4,139.4 260.9,139 263.4,138.6 265.8,138.2" fill="none" stroke="#8a94a3" stroke-width="2.4" stroke-dasharray="6 5" stroke-linejoin="round"/><circle cx="185.2" cy="145.9" r="3.6" fill="#5b6472"/><circle cx="144.4" cy="141.8" r="3.6" fill="#c8324a"/><text x="144.4" y="247.9" font-size="17" text-anchor="middle" fill="#c8324a">8</text><text x="151.3" y="126.9" font-size="17" text-anchor="start" fill="#c8324a">(8; 23)</text><text x="154.1" y="172.9" font-size="17" text-anchor="start" fill="#5b6472">(10,95; 21,91)</text></svg>
:::

Grafen avtar hela vägen fram till $x = 8$. Minimipunkten ligger utanför intervallet, där
$x \approx 10{,}95$. Det minsta värdet finns därför i ändpunkten $x = 8$.

$$
S(8) = 8 + \frac{120}{8} = 8 + 15 = 23
$$

**Svar:** Det behövs minst 23 meter stängsel.
:::
:::

::: sammanfattning "Sammanfattning"

::: sampunkt "Före GeoGebra"
- Teckna en funktion med **en** variabel för det som ska bli störst eller minst.
- Bestäm vilka värden variabeln kan ha.
- Cylinder med $h + 2r = 50$: $V(r) = \pi r^2(50 - 2r)$, där $0 < r < 25$.
:::

::: sampunkt "I GeoGebra"
- Skriv in funktionen, till exempel `V(r)=`<wbr>`pi*r^2*(50-2r)`.
- `Extrempunkt(`<wbr>`V, 0, 25)` ger extrempunkten mellan 0 och 25.
- `Lös(`<wbr>`V'(r)=0)` ger derivatans nollställen exakt.
:::

::: sampunkt "Läs av punkten"
- GeoGebra svarar $(16{,}67;\ 14\,544{,}41)$.
- **Första** koordinaten är variabelns värde: radien är cirka 16,7 cm.
- **Andra** koordinaten är funktionens värde: volymen är cirka $14\,544\ \mathrm{cm}^3$.
:::

::: sampunkt "Kontrollera med grafen"
- En extrempunkt utanför intervallet räknas inte.
- Ett **frågetecken** betyder att ingen extrempunkt finns i intervallet.
- Jämför med värdena i **ändpunkterna**.
:::

:::
