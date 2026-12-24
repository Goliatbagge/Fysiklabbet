---
id: ma2c-4.S
title: Sammanfattning
course: Matematik nivå 2c
chapter: Geometri
chapterNumber: 4
section: '4.S'
---

# Sammanfattning: Geometri

Det här kapitlet handlade om geometri. Du har beräknat vinklar vid parallella
linjer, i trianglar och i månghörningar. Du har lärt dig skillnaden mellan
implikation och ekvivalens och hur ett bevis skrivs. Sedan har du använt
Pythagoras sats, även i koordinatsystem. Till sist har du jämfört figurer med
hjälp av likformighet och kongruens och använt satser om trianglar och cirklar.

## Begrepp att kunna

**Vinklar och linjer**

- **spets**: punkten där vinkelns två **ben** möts. I $\angle ABC$ är B spetsen.
- **spetsig, rät, trubbig och rak vinkel**: en spetsig vinkel är mindre än 90°, en
  rät vinkel är 90°, en trubbig vinkel är mellan 90° och 180° och en rak vinkel är
  180°.
- **sidovinklar**: ligger bredvid varandra och bildar tillsammans en rak vinkel.
- **vertikalvinklar**: ligger mitt emot varandra när två linjer skär varandra.
- **parallella linjer**: linjer som har samma riktning.
- **transversal**: en linje som skär två eller flera andra linjer.
- **likbelägna vinklar**: sitter på samma plats vid var sin linje.
- **alternatvinklar**: ligger mellan linjerna, på var sin sida om transversalen.
- **bisektris**: en stråle som delar en vinkel i två lika stora delar.

**Trianglar och månghörningar**

- **månghörning**: en sluten figur där alla sidor är raka.
- **vinkelsumma**: summan av alla vinklar i en månghörning.
- **rätvinklig triangel**: har en rät vinkel.
- **hypotenusa**: den längsta sidan i en rätvinklig triangel, mitt emot den räta
  vinkeln.
- **kateter**: de två sidorna som bildar den räta vinkeln.
- **likbent triangel**: har två lika långa sidor. Den tredje sidan är **basen**.
  Vinklarna vid basen är **basvinklar**, och de är lika stora. Vinkeln mitt emot
  basen är **toppvinkel**.
- **liksidig triangel**: har tre lika långa sidor. Alla vinklar är 60°.
- **yttervinkel**: vinkeln mellan en förlängd sida i en triangel och triangelns
  nästa sida.

**Logik och bevis**

- **påstående**: något som är antingen sant eller falskt.
- **implikation**: $A \implies B$ betyder att om $A$ är sant, så är $B$ också sant.
- **omvändning**: implikationen när påståendena byter plats, $B \implies A$. Den kan
  också skrivas $A \impliedby B$.
- **ekvivalens**: $A \iff B$ betyder att implikationen är sann åt båda hållen.
- **motexempel**: ett fall där $A$ är sant men $B$ är falskt.
- **definition**: en överenskommelse om vad ett begrepp betyder.
- **axiom**: en grundsats som vi utgår från utan bevis.
- **sats**: ett påstående som är bevisat.
- **bevis**: ett logiskt resonemang utan luckor som visar att ett påstående gäller i
  alla fall.
- **följdsats**: en sats som följer direkt av en tidigare sats.

**Koordinatgeometri**

- **koordinatgeometri**: att räkna på geometriska figurer i ett koordinatsystem.
- **längdenhet (l.e.)**: avståndet mellan 0 och 1 på axlarna.
- **mittpunkt**: punkten mitt på sträckan mellan två punkter.

**Likformighet och kongruens**

- **likformiga figurer ($\sim$)**: har samma form. De kan vara olika stora, vridna och
  spegelvända.
- **kongruenta figurer ($\cong$)**: har samma form och är lika stora. Den ena får vara
  vriden eller spegelvänd.
- **motsvarande sidor och vinklar**: de som hör ihop i två likformiga eller
  kongruenta figurer.
- **skalfaktor**: förhållandet mellan motsvarande sidor.
- **parallelltransversal**: en linje som är parallell med en av triangelns sidor och
  skär de två andra.
- **topptriangel**: den mindre triangeln som en parallelltransversal skär av.

**Cirkeln**

- **rand**: cirkelns kant.
- **cirkelbåge**: en del av randen.
- **korda**: en sträcka mellan två punkter på randen. En korda genom medelpunkten är
  en diameter.
- **tangent**: en linje som rör cirkeln i en enda punkt.
- **randvinkel**: har spetsen på randen, och vinkelbenen är kordor.
- **medelpunktsvinkel**: har spetsen i medelpunkten, och vinkelbenen är radier.
- **inskriven fyrhörning**: en fyrhörning med alla fyra hörn på cirkelns rand.

## Formler

::: formel "Sidovinklar och vertikalvinklar"
Sidovinklar är tillsammans 180°:

$$
u + v = 180°
$$

Vertikalvinklar är lika stora:

$$
u = w
$$

::: figur
<svg viewBox="-105 -61.6 210 123.1" width="256" height="150" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="Två linjer skär varandra. Vinkeln u och vinkeln v ligger bredvid varandra. Vinkeln w ligger mitt emot u, och u och w är markerade som lika stora."><line x1="-100" y1="0" x2="100" y2="0" stroke="#1f2530" stroke-width="1.7"/><line x1="67.4" y1="-56.6" x2="-67.4" y2="56.6" stroke="#1f2530" stroke-width="1.7"/><path d="M 32,0 A 32 32 0 0 0 24.5,-20.6" fill="none" stroke="#2563c9" stroke-width="1.6"/><line x1="26.3" y1="-9.6" x2="33.8" y2="-12.3" stroke="#2563c9" stroke-width="1.5"/><text x="42.1" y="-9.6" font-size="16" text-anchor="middle" fill="#1f2530"><tspan font-style="italic">u</tspan></text><path d="M 16.9,-14.1 A 22 22 0 0 0 -22,0" fill="none" stroke="#1f2530" stroke-width="1.6"/><text x="-11.3" y="-25.4" font-size="16" text-anchor="middle" fill="#1f2530"><tspan font-style="italic">v</tspan></text><path d="M -32,0 A 32 32 0 0 0 -24.5,20.6" fill="none" stroke="#2563c9" stroke-width="1.6"/><line x1="-26.3" y1="9.6" x2="-33.8" y2="12.3" stroke="#2563c9" stroke-width="1.5"/><text x="-45.3" y="22.2" font-size="16" text-anchor="middle" fill="#1f2530"><tspan font-style="italic">w</tspan></text></svg>
:::
:::

::: formel "Vinklar vid parallella linjer"
$$
v_1 = v_2 \quad \text{(likbelägna vinklar)}
$$

$$
v_1 = v_3 \quad \text{(alternatvinklar)}
$$

Är linjerna inte parallella är vinklarna olika stora.

::: figur
<svg viewBox="-90 -79 209.4 158" width="255" height="193" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="Två parallella linjer L1 och L2 skärs av en transversal. Vinkeln v1 ligger under L1 och till höger om transversalen, v2 på samma plats vid L2, och v3 ovanför L2 och till vänster om transversalen. Alla tre är markerade som lika stora."><line x1="-85" y1="-40" x2="95" y2="-40" stroke="#1f2530" stroke-width="1.7"/><line x1="-85" y1="40" x2="95" y2="40" stroke="#1f2530" stroke-width="1.7"/><line x1="-36.1" y1="-74" x2="36.1" y2="74" stroke="#1f2530" stroke-width="1.7"/><text x="101" y="-35" font-size="16" text-anchor="start" fill="#1f2530">L₁</text><text x="101" y="45" font-size="16" text-anchor="start" fill="#1f2530">L₂</text><path d="M -9,-18.4 A 24 24 0 0 0 4.5,-40" fill="none" stroke="#2563c9" stroke-width="1.6"/><line x1="-2.5" y1="-29.4" x2="4.2" y2="-25.2" stroke="#2563c9" stroke-width="1.5"/><text x="14.3" y="-13.1" font-size="16" text-anchor="middle" fill="#1f2530"><tspan font-style="italic">v</tspan>₁</text><path d="M 30,61.6 A 24 24 0 0 0 43.5,40" fill="none" stroke="#2563c9" stroke-width="1.6"/><line x1="36.5" y1="50.6" x2="43.3" y2="54.8" stroke="#2563c9" stroke-width="1.5"/><text x="53.4" y="66.9" font-size="16" text-anchor="middle" fill="#1f2530"><tspan font-style="italic">v</tspan>₂</text><path d="M 9,18.4 A 24 24 0 0 0 -4.5,40" fill="none" stroke="#2563c9" stroke-width="1.6"/><line x1="2.5" y1="29.4" x2="-4.2" y2="25.2" stroke="#2563c9" stroke-width="1.5"/><text x="-14.4" y="24.6" font-size="16" text-anchor="middle" fill="#1f2530"><tspan font-style="italic">v</tspan>₃</text></svg>
:::
:::

::: formel "Vinkelsumman i en månghörning"
$$
(n - 2) \cdot 180°
$$

*n* = antal hörn

En triangel har vinkelsumman 180° och en fyrhörning 360°.
:::

::: formel "Yttervinkelsatsen"
$$
x = a + c
$$

*x* = yttervinkeln

*a* och *c* = de två motstående vinklarna, som inte ligger intill *x*

::: figur
<svg viewBox="18 12 194 100" width="307" height="158" xmlns="http://www.w3.org/2000/svg" role="img" font-family="Poppins, system-ui, sans-serif" aria-label="En triangel med vinklarna a i toppen, c nere till vänster och b nere till höger. Basen är förlängd åt höger, och mellan förlängningen och triangelns högra sida finns yttervinkeln x."><polygon points="30,100 150,100 90,20" fill="none" stroke="#1f2530" stroke-width="1.8" stroke-linejoin="round"/><line x1="150" y1="100" x2="205" y2="100" stroke="#1f2530" stroke-width="1.8"/><path d="M 81.6,31.2 A 14 14 0 0 0 98.4,31.2" fill="none" stroke="#1f2530" stroke-width="1.1"/><text x="90" y="48" font-size="12" text-anchor="middle" fill="#1f2530"><tspan font-style="italic">a</tspan></text><path d="M 46,100 A 16 16 0 0 0 39.6,87.2" fill="none" stroke="#1f2530" stroke-width="1.1"/><text x="54" y="95" font-size="12" text-anchor="middle" fill="#1f2530"><tspan font-style="italic">c</tspan></text><path d="M 136,100 A 14 14 0 0 1 141.6,88.8" fill="none" stroke="#1f2530" stroke-width="1.1"/><text x="127" y="95" font-size="12" text-anchor="middle" fill="#1f2530"><tspan font-style="italic">b</tspan></text><path d="M 172,100 A 22 22 0 0 0 136.8,82.4" fill="none" stroke="#1f2530" stroke-width="1.1"/><text x="167" y="74" font-size="12" text-anchor="middle" fill="#1f2530"><tspan font-style="italic">x</tspan></text></svg>
:::
:::

::: formel "Heltal i bevis"
$$
\text{Jämnt tal: } 2k
$$

$$
\text{Udda tal: } 2k + 1
$$

Heltal som följer på varandra:

$$
n, \quad n + 1, \quad n + 2, \quad \ldots
$$

*k* och *n* = heltal
:::

::: formel "Pythagoras sats"
$$
a^2 + b^2 = c^2
$$

*a* och *b* = kateterna

*c* = hypotenusan

Satsen gäller åt båda hållen:

$$
a^2 + b^2 = c^2 \iff \text{Triangeln är rätvinklig}
$$

::: figur
<svg viewBox="14 18 190 90" width="241" height="114" xmlns="http://www.w3.org/2000/svg" role="img" font-family="Poppins, system-ui, sans-serif" aria-label="En rätvinklig triangel med kateterna a och b och hypotenusan c mitt emot den räta vinkeln."><polygon points="22,84 182,84 182,22" fill="none" stroke="#1f2530" stroke-width="1.9" stroke-linejoin="round"/><path d="M 171,84 L 171,73 L 182,73" fill="none" stroke="#1f2530" stroke-width="1.1"/><text x="102" y="102" font-size="15" text-anchor="middle" fill="#1f2530"><tspan font-style="italic">b</tspan></text><text x="190" y="58" font-size="15" text-anchor="start" fill="#1f2530"><tspan font-style="italic">a</tspan></text><text x="97.7" y="46.8" font-size="15" text-anchor="middle" fill="#1f2530"><tspan font-style="italic">c</tspan></text></svg>
:::
:::

::: formel "Avståndsformeln"
$$
d = \sqrt{(x_2 - x_1)^2 + (y_2 - y_1)^2}
$$

*d* = avståndet mellan punkterna $(x_1, y_1)$ och $(x_2, y_2)$

::: figur
<svg viewBox="2 6 184 108" width="267" height="157" xmlns="http://www.w3.org/2000/svg" role="img" font-family="Poppins, system-ui, sans-serif" aria-label="Punkterna x 1, y 1 och x 2, y 2 förbundna med sträckan d. Den är hypotenusa i en rätvinklig triangel med kateterna x 2 minus x 1 och y 2 minus y 1."><line x1="28" y1="90" x2="130" y2="90" stroke="#1f2530" stroke-width="1.5" stroke-dasharray="5 4"/><line x1="130" y1="90" x2="130" y2="28" stroke="#1f2530" stroke-width="1.5" stroke-dasharray="5 4"/><path d="M 121,90 L 121,81 L 130,81" fill="none" stroke="#1f2530" stroke-width="1.1"/><line x1="28" y1="90" x2="130" y2="28" stroke="#2563c9" stroke-width="2.2"/><circle cx="28" cy="90" r="3.2" fill="#1f2530"/><circle cx="130" cy="28" r="3.2" fill="#1f2530"/><text x="28" y="108" font-size="13" text-anchor="middle" fill="#1f2530">(<tspan font-style="italic">x</tspan>₁, <tspan font-style="italic">y</tspan>₁)</text><text x="130" y="18" font-size="13" text-anchor="middle" fill="#1f2530">(<tspan font-style="italic">x</tspan>₂, <tspan font-style="italic">y</tspan>₂)</text><text x="94" y="108" font-size="13" text-anchor="middle" fill="#1f2530"><tspan font-style="italic">x</tspan>₂ − <tspan font-style="italic">x</tspan>₁</text><text x="137" y="63" font-size="13" text-anchor="start" fill="#1f2530"><tspan font-style="italic">y</tspan>₂ − <tspan font-style="italic">y</tspan>₁</text><text x="73" y="51" font-size="13" text-anchor="end" fill="#2563c9"><tspan font-style="italic">d</tspan></text></svg>
:::
:::

::: formel "Mittpunktsformeln"
$$
x_m = \frac{x_1 + x_2}{2}
$$

$$
y_m = \frac{y_1 + y_2}{2}
$$

$(x_m, y_m)$ = mittpunkten på sträckan mellan $(x_1, y_1)$ och $(x_2, y_2)$
:::

::: formel "Topptriangelsatsen och transversalsatsen"
Topptriangelsatsen:

$$
\frac{a}{a + b} = \frac{c}{c + d} = \frac{e}{f}
$$

Transversalsatsen:

$$
\frac{a}{b} = \frac{c}{d}
$$

Båda gäller när $DE$ är parallell med $BC$.

::: figur
<svg viewBox="4 4 216 156" width="335" height="242" xmlns="http://www.w3.org/2000/svg" role="img" font-family="Poppins, system-ui, sans-serif" aria-label="Triangeln A B C med en parallelltransversal från punkten D på sidan A B till punkten E på sidan A C. Transversalen är parallell med B C. A D är a, D B är b, A E är c, E C är d, D E är e och B C är f."><polygon points="100,22 68.8,70 140.8,70" fill="rgba(37,99,201,0.10)" stroke="none" stroke-linejoin="round"/><polygon points="100,22 22,142 202,142" fill="none" stroke="#1f2530" stroke-width="1.8" stroke-linejoin="round"/><line x1="68.8" y1="70" x2="140.8" y2="70" stroke="#2563c9" stroke-width="2" stroke-linecap="round"/><text x="100" y="15" font-size="13" text-anchor="middle" fill="#1f2530">A</text><text x="16" y="154" font-size="13" text-anchor="end" fill="#1f2530">B</text><text x="208" y="154" font-size="13" text-anchor="start" fill="#1f2530">C</text><text x="60.8" y="73" font-size="13" text-anchor="end" fill="#1f2530">D</text><text x="148.8" y="73" font-size="13" text-anchor="start" fill="#1f2530">E</text><text x="77.7" y="44.2" font-size="13" text-anchor="end" fill="#1f2530"><tspan font-style="italic">a</tspan></text><text x="38.7" y="104.2" font-size="13" text-anchor="end" fill="#1f2530"><tspan font-style="italic">b</tspan></text><text x="126.5" y="43" font-size="13" text-anchor="start" fill="#1f2530"><tspan font-style="italic">c</tspan></text><text x="177.5" y="103" font-size="13" text-anchor="start" fill="#1f2530"><tspan font-style="italic">d</tspan></text><text x="104.8" y="85" font-size="13" text-anchor="middle" fill="#2563c9"><tspan font-style="italic">e</tspan></text><text x="112" y="136" font-size="13" text-anchor="middle" fill="#1f2530"><tspan font-style="italic">f</tspan></text></svg>
:::
:::

::: formel "Bisektrissatsen"
$$
\frac{AD}{BD} = \frac{AC}{BC}
$$

$CD$ = bisektrisen till vinkeln vid $C$

::: figur
<svg viewBox="6 45.865809292112004 204 124.134190707888" width="316" height="192" xmlns="http://www.w3.org/2000/svg" role="img" font-family="Poppins, system-ui, sans-serif" aria-label="Triangeln A B C. Bisektrisen från C delar vinkeln vid C i två lika stora delar och träffar sidan A B i punkten D."><polygon points="24,150 192,150 128.9,69.9" fill="none" stroke="#1f2530" stroke-width="1.8" stroke-linejoin="round"/><line x1="128.9" y1="69.9" x2="118.8" y2="150" stroke="#2563c9" stroke-width="1.8" stroke-linecap="round"/><path d="M 113,82 A 20 20 0 0 0 126.4,89.7" fill="none" stroke="#c8324a" stroke-width="1.3"/><line x1="120.9" y1="83.7" x2="116.9" y2="90.7" stroke="#c8324a" stroke-width="1.3" stroke-linecap="round"/><path d="M 125.9,93.7 A 24 24 0 0 0 143.7,88.7" fill="none" stroke="#c8324a" stroke-width="1.3"/><line x1="134.2" y1="89.1" x2="136.4" y2="96.8" stroke="#c8324a" stroke-width="1.3" stroke-linecap="round"/><text x="18" y="160" font-size="13" text-anchor="end" fill="#1f2530">A</text><text x="198" y="160" font-size="13" text-anchor="start" fill="#1f2530">B</text><text x="128.9" y="62.9" font-size="13" text-anchor="middle" fill="#1f2530">C</text><text x="119.8" y="165" font-size="13" text-anchor="middle" fill="#1f2530">D</text></svg>
:::
:::

::: formel "Kongruensvillkoren"
Två trianglar är kongruenta om **något** av villkoren gäller:

- **SVS**: två sidor och vinkeln mellan dem är lika.
- **SSS**: alla tre sidorna är lika.
- **VSV**: två vinklar och sidan mellan dem är lika.

::: figur
<svg viewBox="4 4 228 192" width="303" height="255" xmlns="http://www.w3.org/2000/svg" role="img" font-family="Poppins, system-ui, sans-serif" aria-label="Tre par av kongruenta trianglar. SVS: två sidor och vinkeln mellan dem är markerade som lika. SSS: alla tre sidorna är markerade. VSV: två vinklar och sidan mellan dem är markerade."><text x="8" y="40" font-size="15" text-anchor="start" fill="#2563c9">SVS</text><polygon points="87.5,12 62,51.5 127.8,51.5" fill="none" stroke="#1f2530" stroke-width="1.8" stroke-linejoin="round"/><line x1="71" y1="29.3" x2="78.5" y2="34.2" stroke="#1f2530" stroke-width="1.4" stroke-linecap="round"/><line x1="92.9" y1="56" x2="92.9" y2="47" stroke="#1f2530" stroke-width="1.4" stroke-linecap="round"/><line x1="96.9" y1="56" x2="96.9" y2="47" stroke="#1f2530" stroke-width="1.4" stroke-linecap="round"/><path d="M 69.1,40.6 A 13 13 0 0 1 75,51.5" fill="none" stroke="#c8324a" stroke-width="1.3"/><line x1="69.9" y1="47.2" x2="76.9" y2="43.3" stroke="#c8324a" stroke-width="1.3" stroke-linecap="round"/><polygon points="200.3,12 225.8,51.5 160,51.5" fill="none" stroke="#1f2530" stroke-width="1.8" stroke-linejoin="round"/><line x1="209.3" y1="34.2" x2="216.8" y2="29.3" stroke="#1f2530" stroke-width="1.4" stroke-linecap="round"/><line x1="194.9" y1="47" x2="194.9" y2="56" stroke="#1f2530" stroke-width="1.4" stroke-linecap="round"/><line x1="190.9" y1="47" x2="190.9" y2="56" stroke="#1f2530" stroke-width="1.4" stroke-linecap="round"/><path d="M 218.7,40.6 A 13 13 0 0 0 212.8,51.5" fill="none" stroke="#c8324a" stroke-width="1.3"/><line x1="217.9" y1="47.2" x2="210.9" y2="43.3" stroke="#c8324a" stroke-width="1.3" stroke-linecap="round"/><text x="8" y="107.5" font-size="15" text-anchor="start" fill="#2563c9">SSS</text><polygon points="87.5,79.5 62,118.9 127.8,118.9" fill="none" stroke="#1f2530" stroke-width="1.8" stroke-linejoin="round"/><line x1="71" y1="96.8" x2="78.5" y2="101.7" stroke="#1f2530" stroke-width="1.4" stroke-linecap="round"/><line x1="92.9" y1="123.4" x2="92.9" y2="114.4" stroke="#1f2530" stroke-width="1.4" stroke-linecap="round"/><line x1="96.9" y1="123.4" x2="96.9" y2="114.4" stroke="#1f2530" stroke-width="1.4" stroke-linecap="round"/><line x1="113.7" y1="98.8" x2="107.4" y2="105.2" stroke="#1f2530" stroke-width="1.4" stroke-linecap="round"/><line x1="110.8" y1="96" x2="104.5" y2="102.4" stroke="#1f2530" stroke-width="1.4" stroke-linecap="round"/><line x1="107.9" y1="93.2" x2="101.7" y2="99.6" stroke="#1f2530" stroke-width="1.4" stroke-linecap="round"/><polygon points="200.3,79.5 225.8,118.9 160,118.9" fill="none" stroke="#1f2530" stroke-width="1.8" stroke-linejoin="round"/><line x1="209.3" y1="101.7" x2="216.8" y2="96.8" stroke="#1f2530" stroke-width="1.4" stroke-linecap="round"/><line x1="194.9" y1="114.4" x2="194.9" y2="123.4" stroke="#1f2530" stroke-width="1.4" stroke-linecap="round"/><line x1="190.9" y1="114.4" x2="190.9" y2="123.4" stroke="#1f2530" stroke-width="1.4" stroke-linecap="round"/><line x1="180.4" y1="105.2" x2="174.1" y2="98.8" stroke="#1f2530" stroke-width="1.4" stroke-linecap="round"/><line x1="183.3" y1="102.4" x2="177" y2="96" stroke="#1f2530" stroke-width="1.4" stroke-linecap="round"/><line x1="186.1" y1="99.6" x2="179.9" y2="93.2" stroke="#1f2530" stroke-width="1.4" stroke-linecap="round"/><text x="8" y="174.9" font-size="15" text-anchor="start" fill="#2563c9">VSV</text><polygon points="87.5,146.9 62,186.4 127.8,186.4" fill="none" stroke="#1f2530" stroke-width="1.8" stroke-linejoin="round"/><line x1="94.9" y1="190.9" x2="94.9" y2="181.9" stroke="#1f2530" stroke-width="1.4" stroke-linecap="round"/><path d="M 69.1,175.5 A 13 13 0 0 1 75,186.4" fill="none" stroke="#c8324a" stroke-width="1.3"/><line x1="69.9" y1="182.1" x2="76.9" y2="178.3" stroke="#c8324a" stroke-width="1.3" stroke-linecap="round"/><path d="M 118.5,177.3 A 13 13 0 0 0 114.8,186.4" fill="none" stroke="#c8324a" stroke-width="1.3"/><line x1="119.1" y1="184" x2="111.4" y2="181.8" stroke="#c8324a" stroke-width="1.3" stroke-linecap="round"/><line x1="119.9" y1="182.1" x2="112.9" y2="178.2" stroke="#c8324a" stroke-width="1.3" stroke-linecap="round"/><polygon points="200.3,146.9 225.8,186.4 160,186.4" fill="none" stroke="#1f2530" stroke-width="1.8" stroke-linejoin="round"/><line x1="192.9" y1="181.9" x2="192.9" y2="190.9" stroke="#1f2530" stroke-width="1.4" stroke-linecap="round"/><path d="M 218.7,175.5 A 13 13 0 0 0 212.8,186.4" fill="none" stroke="#c8324a" stroke-width="1.3"/><line x1="217.9" y1="182.1" x2="210.9" y2="178.3" stroke="#c8324a" stroke-width="1.3" stroke-linecap="round"/><path d="M 169.3,177.3 A 13 13 0 0 1 173,186.4" fill="none" stroke="#c8324a" stroke-width="1.3"/><line x1="167.9" y1="182.1" x2="174.9" y2="178.2" stroke="#c8324a" stroke-width="1.3" stroke-linecap="round"/><line x1="168.7" y1="184" x2="176.4" y2="181.8" stroke="#c8324a" stroke-width="1.3" stroke-linecap="round"/></svg>
:::
:::

::: formel "Randvinkelsatsen"
$$
y = 2x
$$

*y* = medelpunktsvinkeln

*x* = randvinkeln på samma cirkelbåge

::: figur
<svg viewBox="14 8 112 112" width="190" height="190" xmlns="http://www.w3.org/2000/svg" role="img" font-family="Poppins, system-ui, sans-serif" aria-label="En cirkel där randvinkeln x och medelpunktsvinkeln y står på samma cirkelbåge, som är markerad. Medelpunktsvinkeln är dubbelt så stor som randvinkeln."><circle cx="70" cy="64" r="52" fill="none" stroke="#1f2530" stroke-width="1.7"/><path d="M 27.4,93.8 A 52 52 0 0 0 112.6,93.8" fill="none" stroke="#c0392b" stroke-width="2.8"/><line x1="61" y1="12.8" x2="27.4" y2="93.8" stroke="#1f2530" stroke-width="1.5"/><line x1="61" y1="12.8" x2="112.6" y2="93.8" stroke="#1f2530" stroke-width="1.5"/><line x1="70" y1="64" x2="27.4" y2="93.8" stroke="#1f2530" stroke-width="1.5"/><line x1="70" y1="64" x2="112.6" y2="93.8" stroke="#1f2530" stroke-width="1.5"/><circle cx="70" cy="64" r="2.6" fill="#1f2530"/><path d="M 54.8,27.6 A 16 16 0 0 0 69.6,26.3" fill="none" stroke="#1f2530" stroke-width="1.3"/><text x="63.3" y="44.7" font-size="11" text-anchor="middle" fill="#1f2530"><tspan font-style="italic">x</tspan></text><path d="M 60.2,70.9 A 12 12 0 0 0 79.8,70.9" fill="none" stroke="#1f2530" stroke-width="1.3"/><text x="70" y="93" font-size="11" text-anchor="middle" fill="#1f2530"><tspan font-style="italic">y</tspan></text></svg>
:::
:::

::: formel "Kordasatsen"
$$
a \cdot b = c \cdot d
$$

*a* och *b* = den ena kordans delsträckor

*c* och *d* = den andra kordans delsträckor

::: figur
<svg viewBox="-81 -81 162 162" width="203" height="203" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="En cirkel med två kordor som skär varandra. Den ena kordan delas i delarna a och b, den andra i delarna c och d."><circle cx="0" cy="0" r="78" fill="none" stroke="#1f2530" stroke-width="1.7"/><line x1="-41.3" y1="-66.1" x2="36.6" y2="68.9" stroke="#4a7d3a" stroke-width="2.2"/><line x1="-77.2" y1="10.9" x2="75.7" y2="-18.9" stroke="#2563c9" stroke-width="2.2"/><circle cx="-5.0" cy="-3.2" r="2.8" fill="#1f2530"/><text x="-13.6" y="-34.4" font-size="16" text-anchor="middle" fill="#4a7d3a"><tspan font-style="italic">a</tspan></text><text x="25.3" y="33.1" font-size="16" text-anchor="middle" fill="#4a7d3a"><tspan font-style="italic">b</tspan></text><text x="-39" y="20.4" font-size="16" text-anchor="middle" fill="#2563c9"><tspan font-style="italic">c</tspan></text><text x="33.3" y="-16.1" font-size="16" text-anchor="middle" fill="#2563c9"><tspan font-style="italic">d</tspan></text></svg>
:::
:::

::: formel "Motstående vinklar i en inskriven fyrhörning"
$$
u + v = 180°
$$

$$
x + y = 180°
$$

::: figur
<svg viewBox="-81 -81 162 162" width="203" height="203" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="En fyrhörning med alla fyra hörn på cirkeln. Vinklarna u och v står mitt emot varandra, och vinklarna x och y står mitt emot varandra."><circle cx="0" cy="0" r="78" fill="none" stroke="#1f2530" stroke-width="1.7"/><polygon points="-16.2,-76.3 72.3,-29.2 41.3,66.1 -75,21.5" fill="none" stroke="#1f2530" stroke-width="1.8" stroke-linejoin="round"/><path d="M-2.97 -69.25 A15 15 0 0 1 -23.94 -63.44" fill="none" stroke="#4a7d3a" stroke-width="1.3"/><text x="-9.3" y="-45.5" font-size="16" text-anchor="middle" fill="#4a7d3a"><tspan font-style="italic">u</tspan></text><path d="M27.33 60.77 A15 15 0 0 1 45.97 51.88" fill="none" stroke="#4a7d3a" stroke-width="1.3"/><text x="30.1" y="48.4" font-size="16" text-anchor="middle" fill="#4a7d3a"><tspan font-style="italic">v</tspan></text><path d="M67.69 -14.95 A15 15 0 0 1 59.08 -36.26" fill="none" stroke="#2563c9" stroke-width="1.3"/><text x="48.2" y="-13.7" font-size="16" text-anchor="middle" fill="#2563c9"><tspan font-style="italic">x</tspan></text><path d="M-67.25 8.64 A15 15 0 0 1 -60.97 26.88" fill="none" stroke="#2563c9" stroke-width="1.3"/><text x="-50.4" y="18.8" font-size="16" text-anchor="middle" fill="#2563c9"><tspan font-style="italic">y</tspan></text></svg>
:::
:::

## Samband och metoder

**Beräkna vinklar**

- **Motivera varje steg** i en parentes efter uträkningen, till exempel
  (sidovinklar), (alternatvinklar) eller (vinkelsumma i triangel).
- **Hjälpvinkel:** går det inte att beräkna vinkeln i ett steg, så beräkna först en
  annan vinkel. Är en likbelägen vinkel 110° är sidovinkeln bredvid den
  $180° - 110° = 70°$.
- **Vinklar uttryckta i $x$:** ställ upp en ekvation. Är två sidovinklar $x$ och $2x$
  är $x + 2x = 180°$. Då är $x = 60°$, och vinklarna är 60° och 120°.
- **Är linjerna parallella?** Är två likbelägna vinklar lika stora, eller två
  alternatvinklar, så är linjerna parallella.
- **Likbent triangel:** två lika långa sidor ger två lika stora basvinklar. Är
  toppvinkeln 40° är de $\dfrac{180° - 40°}{2} = 70°$ var. Det gäller också åt andra
  hållet: är två vinklar i en triangel lika stora, så är triangeln likbent.
- **Månghörningar:** dra sträckor från **ett** hörn till de andra. Antalet trianglar
  är två färre än antalet hörn. En sexhörning delas i fyra trianglar, så vinkelsumman är
  $4 \cdot 180° = 720°$.
- **Varför är triangelns vinkelsumma 180°?** Dra en linje genom ett av hörnen,
  parallell med den motstående sidan. Då ligger alla tre vinklarna bredvid varandra vid
  hörnet (alternatvinklar) och bildar en rak vinkel.

**Implikation eller ekvivalens?**

- **Undersök de två hållen var för sig.** Är bara $A \implies B$ sann skriver vi ⟹. Är
  bara $B \implies A$ sann skriver vi ⟸. Är båda sanna skriver vi ⟺.
- **Ett enda motexempel räcker** för att visa att en implikation är falsk.
- **Exempel:** $x = 4 \implies x^2 = 16$ är sann. Omvändningen,
  $x^2 = 16 \implies x = 4$, är falsk. Motexempel: $x = -4$. Därför är det ingen
  ekvivalens.

**Skriva bevis**

- **Varje steg** motiveras med definitioner, axiom eller satser som redan är bevisade.
- **Avsluta** med v.s.v. (vilket skulle visas).
- **Exempel som stämmer är inget bevis.** Beviset ska gälla i alla fall, och därför
  skrivs talen med bokstäver.
- **Olika bokstäver:** handlar beviset om två tal som inte har med varandra att göra
  får de var sin bokstav, till exempel $2k + 1$ och $2m + 1$.
- **Bryt ut** för att visa delbarhet. De udda talen $2k + 1$ och $2m + 1$ har summan
  $2k + 2m + 2$, som är lika med $2(k + m + 1)$. Det är 2 gånger ett heltal, så summan av
  två udda tal är alltid jämn.

**Pythagoras sats och koordinater**

- **Hypotenusan söks:** med kateterna 5 och 12 är $c^2 = 5^2 + 12^2 = 169$, så
  $c = 13$. En sträcka är positiv, så den negativa lösningen stryks.
- **En katet söks:** hypotenusan står ensam på ena sidan om likhetstecknet, så
  $a^2 = c^2 - b^2$. Med hypotenusan 13 och kateten 5 är $a^2 = 13^2 - 5^2 = 144$, så
  $a = 12$.
- **Är triangeln rätvinklig?** Räkna ut $a^2 + b^2$ och $c^2$ var för sig, med den
  längsta sidan som $c$. Sidorna 6, 7 och 9 ger $6^2 + 7^2 = 85$ och $9^2 = 81$.
  Triangeln är inte rätvinklig.
- **Avstånd:** mellan $(-1, 2)$ och $(3, 5)$ är skillnaden $3 - (-1) = 4$ i *x*-led och
  $5 - 2 = 3$ i *y*-led. Avståndet är $d = \sqrt{4^2 + 3^2} = 5$, alltså 5 l.e.
- **Mittpunkt:** ta medelvärdet av koordinaterna. Mitt emellan $(-1, 2)$ och $(3, 5)$ är
  $x_m = \dfrac{-1 + 3}{2} = 1$ och $y_m = \dfrac{2 + 5}{2} = 3{,}5$. Mittpunkten är
  $(1;\ 3{,}5)$.
- **Cirkel:** medelpunkten är mittpunkten på en diameter. Radien är avståndet från
  medelpunkten till en punkt på cirkeln.

**Likformiga figurer**

- **Månghörningar med fler än tre hörn:** båda villkoren måste gälla. Motsvarande
  vinklar är lika stora **och** förhållandet mellan motsvarande sidor är lika.
- **Trianglar:** det räcker med ett av villkoren. Det räcker till och med att två
  vinklar är lika stora, eftersom vinkelsumman är 180°.
- **Motsvarande sidor** i två trianglar står mitt emot lika stora vinklar.
- **Bestäm en sida med ekvation:** den mindre figuren har sidorna 4 och 6. I den större
  är motsvarande sidor 10 och $x$. Då är $\dfrac{x}{6} = \dfrac{10}{4}$. Vi multiplicerar
  båda led med 6 och får $x = \dfrac{10 \cdot 6}{4} = 15$.
- **Bestäm en sida med skalfaktor:** skalfaktorn är $\dfrac{10}{4} = 2{,}5$, så
  $x = 6 \cdot 2{,}5 = 15$. Söks en sida i den mindre figuren divideras med skalfaktorn
  i stället.

**Triangelsatserna**

- **Är någon av baserna $e$ och $f$ med i uppgiften?** Använd topptriangelsatsen. Jämför
  då med **hela** sidan, $a + b$. Med $a = 3$, $b = 6$ och $e = 4$ blir det
  $\dfrac{3}{9} = \dfrac{4}{f}$, så $f = 12$.
- **Är baserna inte med?** Båda satserna fungerar, men transversalsatsen ger oftast
  enklare räkning.
- **Bisektrissatsen:** delen $AD$ ligger vid sidan $AC$, och delen $BD$ vid sidan $BC$.
  Den längre delen ligger vid den längre sidan.

**Kongruenta trianglar**

- **Vinkeln måste ligga mellan sidorna.** Två lika långa sidor och en lika stor vinkel
  som inte ligger mellan dem räcker inte, för den tredje sidan kan då bli kort eller
  lång.
- **Tre lika stora vinklar räcker inte.** Då är trianglarna likformiga, men de kan vara
  olika stora.
- **I ett bevis:** visa först att två trianglar är kongruenta. Då är motsvarande sidor
  lika långa och motsvarande vinklar lika stora.

**Cirkelns satser**

- **Samma båge:** randvinklar på samma cirkelbåge är lika stora, eftersom de är hälften
  av samma medelpunktsvinkel.
- **Halvcirkelbåge:** en randvinkel på en halvcirkelbåge är alltid 90°.
- **Tangent mot radie:** vinkeln mellan en tangent och radien till tangeringspunkten är
  alltid 90°.
- **Två radier och en korda** bildar en likbent triangel, så basvinklarna är lika stora.
- **Kordasatsen:** delas den ena kordan i 3 och 8 och den andra i 4 och $x$ är
  $4 \cdot x = 3 \cdot 8$, så $x = 6$.
- **Bestäm en diameter:** diametern som är vinkelrät mot en korda delar kordan mitt itu.
  En korda som är 16 cm delas i 8 cm och 8 cm. Är det 4 cm från kordans mitt till randen
  är $4 \cdot x = 8 \cdot 8$, så $x = 16$. Diametern är $4 + 16 = 20$ cm.

## Figurer värda att minnas

Trianglar som har egna namn:

::: figur
<svg viewBox="-5 -89 306 120.8" width="373" height="147" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="Tre trianglar. En rätvinklig med en rät vinkel, en likbent med två lika långa sidor och två lika stora vinklar vid basen, och en liksidig där alla sidor är lika långa och alla vinklar lika stora."><polygon points="0,0 84,0 0,-66" fill="none" stroke="#1f2530" stroke-width="1.7" stroke-linejoin="round"/><path d="M 12,0 L 12,-12 L 0,-12" fill="none" stroke="#2563c9" stroke-width="1.5"/><text x="42" y="24" font-size="16" text-anchor="middle" fill="#1f2530">Rätvinklig</text><polygon points="112,0 182,0 147,-84" fill="none" stroke="#1f2530" stroke-width="1.7" stroke-linejoin="round"/><line x1="159.9" y1="-40.1" x2="169.1" y2="-43.9" stroke="#1f2530" stroke-width="1.6"/><line x1="134.1" y1="-40.1" x2="124.9" y2="-43.9" stroke="#1f2530" stroke-width="1.6"/><path d="M 129,0 A 17 17 0 0 0 118.5,-15.7" fill="none" stroke="#2563c9" stroke-width="1.6"/><line x1="122.8" y1="-7.2" x2="129.5" y2="-11.6" stroke="#2563c9" stroke-width="1.5"/><path d="M 175.5,-15.7 A 17 17 0 0 0 165,0" fill="none" stroke="#2563c9" stroke-width="1.6"/><line x1="171.2" y1="-7.2" x2="164.5" y2="-11.6" stroke="#2563c9" stroke-width="1.5"/><text x="147" y="24" font-size="16" text-anchor="middle" fill="#1f2530">Likbent</text><polygon points="212,0 296,0 254,-72.7" fill="none" stroke="#1f2530" stroke-width="1.7" stroke-linejoin="round"/><line x1="254" y1="-5" x2="254" y2="5" stroke="#1f2530" stroke-width="1.6"/><path d="M 229,0 A 17 17 0 0 0 220.5,-14.7" fill="none" stroke="#2563c9" stroke-width="1.6"/><line x1="223.3" y1="-6.5" x2="230.2" y2="-10.5" stroke="#2563c9" stroke-width="1.5"/><line x1="270.7" y1="-33.9" x2="279.3" y2="-38.9" stroke="#1f2530" stroke-width="1.6"/><path d="M 287.5,-14.7 A 17 17 0 0 0 279,0" fill="none" stroke="#2563c9" stroke-width="1.6"/><line x1="284.7" y1="-6.5" x2="277.8" y2="-10.5" stroke="#2563c9" stroke-width="1.5"/><line x1="237.3" y1="-33.9" x2="228.7" y2="-38.9" stroke="#1f2530" stroke-width="1.6"/><path d="M 245.5,-58 A 17 17 0 0 0 262.5,-58" fill="none" stroke="#2563c9" stroke-width="1.6"/><line x1="254" y1="-59.7" x2="254" y2="-51.7" stroke="#2563c9" stroke-width="1.5"/><text x="254" y="24" font-size="16" text-anchor="middle" fill="#1f2530">Liksidig</text></svg>
:::

Vinkeln ligger inte mellan de två markerade sidorna. Då behöver trianglarna inte vara
kongruenta:

::: figur
<svg viewBox="4 30 224 76" width="358" height="122" xmlns="http://www.w3.org/2000/svg" role="img" font-family="Poppins, system-ui, sans-serif" aria-label="Två trianglar som inte är kongruenta. De har en lika stor vinkel, en lika lång sida intill vinkeln och en lika lång sida mitt emot vinkeln. Den tredje sidan är kort i den ena triangeln och lång i den andra."><polygon points="12,96 79.4,39.4 45.4,96" fill="none" stroke="#1f2530" stroke-width="1.8" stroke-linejoin="round"/><line x1="48.6" y1="71.2" x2="42.8" y2="64.3" stroke="#1f2530" stroke-width="1.4" stroke-linecap="round"/><line x1="59.6" y1="63.7" x2="67.3" y2="68.3" stroke="#1f2530" stroke-width="1.4" stroke-linecap="round"/><line x1="57.5" y1="67.1" x2="65.2" y2="71.7" stroke="#1f2530" stroke-width="1.4" stroke-linecap="round"/><path d="M 25,85.1 A 17 17 0 0 1 29,96" fill="none" stroke="#c8324a" stroke-width="1.3"/><line x1="24.2" y1="91.6" x2="31.7" y2="88.8" stroke="#c8324a" stroke-width="1.3" stroke-linecap="round"/><polygon points="116,96 183.4,39.4 217.4,96" fill="none" stroke="#1f2530" stroke-width="1.8" stroke-linejoin="round"/><line x1="152.6" y1="71.2" x2="146.8" y2="64.3" stroke="#1f2530" stroke-width="1.4" stroke-linecap="round"/><line x1="195.5" y1="68.3" x2="203.2" y2="63.7" stroke="#1f2530" stroke-width="1.4" stroke-linecap="round"/><line x1="197.6" y1="71.7" x2="205.3" y2="67.1" stroke="#1f2530" stroke-width="1.4" stroke-linecap="round"/><path d="M 129,85.1 A 17 17 0 0 1 133,96" fill="none" stroke="#c8324a" stroke-width="1.3"/><line x1="128.2" y1="91.6" x2="135.7" y2="88.8" stroke="#c8324a" stroke-width="1.3" stroke-linecap="round"/></svg>
:::

Randvinklar på samma båge är lika stora, och en randvinkel på en halvcirkelbåge är 90°:

::: figur
<svg viewBox="2 2 230 126" width="345" height="189" xmlns="http://www.w3.org/2000/svg" role="img" font-family="Poppins, system-ui, sans-serif" aria-label="Två cirklar. I den vänstra står två lika stora randvinklar på samma cirkelbåge. I den högra är vinkelbenens ändpunkter en diameter, och randvinkeln är 90 grader."><circle cx="56" cy="56" r="50" fill="none" stroke="#1f2530" stroke-width="1.7"/><path d="M 88.1,94.3 A 50 50 0 0 1 23.9,94.3" fill="none" stroke="#c8324a" stroke-width="3"/><line x1="22.5" y1="18.8" x2="88.1" y2="94.3" stroke="#1f2530" stroke-width="1.6" stroke-linecap="round"/><line x1="22.5" y1="18.8" x2="23.9" y2="94.3" stroke="#1f2530" stroke-width="1.6" stroke-linecap="round"/><path d="M 33.7,31.7 A 17 17 0 0 1 22.8,35.8" fill="none" stroke="#1f2530" stroke-width="1.3"/><line x1="27.2" y1="31" x2="30.1" y2="38.4" stroke="#1f2530" stroke-width="1.3" stroke-linecap="round"/><line x1="86.8" y1="16.6" x2="88.1" y2="94.3" stroke="#1f2530" stroke-width="1.6" stroke-linecap="round"/><line x1="86.8" y1="16.6" x2="23.9" y2="94.3" stroke="#1f2530" stroke-width="1.6" stroke-linecap="round"/><path d="M 87.1,33.6 A 17 17 0 0 1 76.1,29.8" fill="none" stroke="#1f2530" stroke-width="1.3"/><line x1="82.6" y1="28.9" x2="79.9" y2="36.5" stroke="#1f2530" stroke-width="1.3" stroke-linecap="round"/><text x="56" y="123" font-size="13" text-anchor="middle" fill="#1f2530">Samma båge</text><circle cx="176" cy="56" r="50" fill="none" stroke="#1f2530" stroke-width="1.7"/><path d="M 226,56 A 50 50 0 0 1 126,56" fill="none" stroke="#c8324a" stroke-width="3"/><line x1="126" y1="56" x2="226" y2="56" stroke="#1f2530" stroke-width="1.3" stroke-linecap="round" stroke-dasharray="5 4"/><circle cx="176" cy="56" r="2.8" fill="#1f2530"/><line x1="199.5" y1="11.9" x2="126" y2="56" stroke="#1f2530" stroke-width="1.6" stroke-linecap="round"/><line x1="199.5" y1="11.9" x2="226" y2="56" stroke="#1f2530" stroke-width="1.6" stroke-linecap="round"/><polyline points="191.8,16.5 196.4,24.2 204.1,19.6" fill="none" stroke="#1f2530" stroke-width="1.2"/><text x="176" y="123" font-size="13" text-anchor="middle" fill="#1f2530">Halvcirkelbåge</text></svg>
:::

En tangent är vinkelrät mot radien, och två radier bildar en likbent triangel med kordan:

::: figur
<svg viewBox="2 2 230 126" width="345" height="189" xmlns="http://www.w3.org/2000/svg" role="img" font-family="Poppins, system-ui, sans-serif" aria-label="Två cirklar. I den vänstra bildar en tangent vinkeln 90 grader med radien till tangeringspunkten. I den högra bildar två radier och en korda en likbent triangel med lika stora basvinklar."><circle cx="56" cy="56" r="50" fill="none" stroke="#1f2530" stroke-width="1.7"/><circle cx="56" cy="56" r="2.8" fill="#1f2530"/><line x1="56" y1="56" x2="97" y2="84.7" stroke="#1f2530" stroke-width="1.6" stroke-linecap="round"/><line x1="79.8" y1="109.3" x2="121" y2="50.3" stroke="#1f2530" stroke-width="1.6" stroke-linecap="round"/><polyline points="89.6,79.5 84.4,86.9 91.8,92.1" fill="none" stroke="#1f2530" stroke-width="1.2"/><text x="46" y="123" font-size="13" text-anchor="middle" fill="#1f2530">Tangent</text><circle cx="176" cy="56" r="50" fill="none" stroke="#1f2530" stroke-width="1.7"/><circle cx="176" cy="56" r="2.8" fill="#1f2530"/><polygon points="176,56 201,99.3 129,73.1" fill="none" stroke="#1f2530" stroke-width="1.8" stroke-linejoin="round"/><line x1="184.6" y1="79.9" x2="192.4" y2="75.4" stroke="#1f2530" stroke-width="1.4" stroke-linecap="round"/><line x1="151" y1="60.3" x2="154" y2="68.8" stroke="#1f2530" stroke-width="1.4" stroke-linecap="round"/><path d="M 194.5,88 A 13 13 0 0 0 188.8,94.9" fill="none" stroke="#1f2530" stroke-width="1.3"/><line x1="194.1" y1="93.5" x2="188" y2="88.4" stroke="#1f2530" stroke-width="1.3" stroke-linecap="round"/><path d="M 141.2,68.7 A 13 13 0 0 1 141.2,77.5" fill="none" stroke="#1f2530" stroke-width="1.3"/><line x1="138" y1="73.1" x2="146" y2="73.1" stroke="#1f2530" stroke-width="1.3" stroke-linecap="round"/><text x="176" y="123" font-size="13" text-anchor="middle" fill="#1f2530">Två radier</text></svg>
:::

## Inför provet

- Kan du använda sidovinklar, vertikalvinklar, likbelägna vinklar och alternatvinklar för
  att beräkna en vinkel, och motivera varje steg?
- Kan du bestämma vinkelsumman i en månghörning och förklara varför den är
  $(n - 2) \cdot 180°$?
- Kan du använda att basvinklarna i en likbent triangel är lika stora?
- Kan du avgöra om det ska stå ⟹, ⟸ eller ⟺ mellan två påståenden?
- Kan du visa att en implikation är falsk med ett motexempel?
- Vet du skillnaden mellan en definition, ett axiom och en sats?
- Kan du bevisa yttervinkelsatsen?
- Kan du genomföra ett bevis om jämna tal, udda tal eller heltal som följer på varandra?
- Kan du använda Pythagoras sats för att beräkna en sida och för att avgöra om en
  triangel är rätvinklig?
- Kan du beräkna avståndet mellan två punkter och sträckans mittpunkt?
- Kan du avgöra om två månghörningar är likformiga, och vet du varför det räcker med ett
  villkor för trianglar?
- Kan du bestämma en okänd sida i likformiga figurer, både med ekvation och med
  skalfaktor?
- Kan du välja mellan topptriangelsatsen och transversalsatsen?
- Kan du använda bisektrissatsen?
- Kan du de tre kongruensvillkoren, och kan du använda dem i ett bevis?
- Kan du använda randvinkelsatsen och dess två följdsatser?
- Kan du använda att en tangent är vinkelrät mot radien och att två radier bildar en
  likbent triangel med en korda?
- Kan du använda kordasatsen och satsen om motstående vinklar i en inskriven fyrhörning?
