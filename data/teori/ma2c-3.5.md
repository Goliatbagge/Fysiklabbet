---
id: ma2c-3.5
title: Problemlösning med grafritande hjälpmedel
course: Matematik nivå 2c
chapter: Andragradsfunktioner
chapterNumber: 3
section: '3.5'
---

# Problemlösning med grafritande hjälpmedel

Många problem kan lösas genom att vi ritar grafen till den funktion som
beskriver situationen och läser av svaret i grafen. Ett grafritande
hjälpmedel, till exempel GeoGebra, ritar grafen och tar fram punkternas
koordinater. Vår uppgift är att bestämma vilken punkt frågan gäller.

::: tips "Vilken punkt gäller frågan?"
- **När är värdet 0?** Vi söker ett nollställe och använder verktyget
  *Nollställen*.
- **Vilket är det största eller minsta värdet?** Vi söker grafens
  extrempunkt och använder verktyget *Extrempunkt*.
- **När är värdet ett bestämt tal, till exempel 50?** Vi ritar linjen
  $y = 50$ och tar fram punkterna där den skär grafen med verktyget
  *Skärning mellan två objekt*.
:::

Syns inte hela grafen när den ritas ändrar vi skalan på axlarna. En raket
som når 80 meter upp hamnar till exempel utanför bilden om $y$-axeln
slutar vid 10.

::: exempel "Exempel 1 — Nyårsraketen (Mellan)"
hjälpmedel: geogebra
**En nyårsraket skjuts upp från marken. Dess höjd är
$h(t) = 40t - 4{,}9t^2$ meter efter $t$ sekunder.<br>a) Hur lång tid tar det innan raketen landar?<br>b) Hur högt når raketen som högst?<br>c) När är raketen på höjden 50 meter?**

::: handskrift
typ: nyarsraket
:::

::: textlosning
Vi ritar grafen till $h(t) = 40t - 4{,}9t^2$ i GeoGebra. Tiden $t$ läses av
på den vågräta axeln och höjden $h$ på den lodräta.

::: figur
<svg viewBox="2 14 258 246" width="323" height="308" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="Grafen till raketens höjd är en parabel från origo. Maximipunkten är cirka (4,1; 81,6) och det högra nollstället cirka 8,2. Linjen y = 50 skär grafen i punkterna A och B."><line x1="60" y1="42.5" x2="60" y2="236" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="78" y1="42.5" x2="78" y2="236" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="96" y1="42.5" x2="96" y2="236" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="114" y1="42.5" x2="114" y2="236" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="132" y1="42.5" x2="132" y2="236" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="150" y1="42.5" x2="150" y2="236" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="168" y1="42.5" x2="168" y2="236" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="186" y1="42.5" x2="186" y2="236" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="204" y1="42.5" x2="204" y2="236" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="42" y1="214.5" x2="204" y2="214.5" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="42" y1="193" x2="204" y2="193" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="42" y1="171.5" x2="204" y2="171.5" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="42" y1="150" x2="204" y2="150" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="42" y1="128.5" x2="204" y2="128.5" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="42" y1="107" x2="204" y2="107" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="42" y1="85.5" x2="204" y2="85.5" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="42" y1="64" x2="204" y2="64" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="42" y1="42.5" x2="204" y2="42.5" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="42" y1="236" x2="222" y2="236" stroke="#1f2530" stroke-width="1.6"/><polygon points="228,236 219,231.5 219,240.5" fill="#1f2530"/><line x1="42" y1="236" x2="42" y2="24.5" stroke="#1f2530" stroke-width="1.6"/><polygon points="42,18.5 37.5,27.5 46.5,27.5" fill="#1f2530"/><text x="227" y="227" font-size="16" text-anchor="end" fill="#1f2530"><tspan font-style="italic">t</tspan></text><text x="228" y="256" font-size="15" text-anchor="end" fill="#1f2530">s</text><text x="52" y="27.5" font-size="16" text-anchor="start" fill="#1f2530"><tspan font-style="italic">h</tspan></text><text x="33" y="27.5" font-size="15" text-anchor="end" fill="#1f2530">m</text><line x1="78" y1="232.5" x2="78" y2="239.5" stroke="#1f2530" stroke-width="1.2"/><text x="78" y="255" font-size="15" text-anchor="middle" fill="#1f2530">2</text><line x1="114" y1="232.5" x2="114" y2="239.5" stroke="#1f2530" stroke-width="1.2"/><text x="114" y="255" font-size="15" text-anchor="middle" fill="#1f2530">4</text><line x1="150" y1="232.5" x2="150" y2="239.5" stroke="#1f2530" stroke-width="1.2"/><text x="150" y="255" font-size="15" text-anchor="middle" fill="#1f2530">6</text><line x1="186" y1="232.5" x2="186" y2="239.5" stroke="#1f2530" stroke-width="1.2"/><text x="186" y="255" font-size="15" text-anchor="middle" fill="#1f2530">8</text><line x1="38.5" y1="193" x2="45.5" y2="193" stroke="#1f2530" stroke-width="1.2"/><text x="35" y="198.3" font-size="15" text-anchor="end" fill="#1f2530">20</text><line x1="38.5" y1="150" x2="45.5" y2="150" stroke="#1f2530" stroke-width="1.2"/><text x="35" y="155.3" font-size="15" text-anchor="end" fill="#1f2530">40</text><line x1="38.5" y1="107" x2="45.5" y2="107" stroke="#1f2530" stroke-width="1.2"/><text x="35" y="112.3" font-size="15" text-anchor="end" fill="#1f2530">60</text><line x1="38.5" y1="64" x2="45.5" y2="64" stroke="#1f2530" stroke-width="1.2"/><text x="35" y="69.3" font-size="15" text-anchor="end" fill="#1f2530">80</text><line x1="42" y1="128.5" x2="212" y2="128.5" stroke="#4a7d3a" stroke-width="2"/><polyline points="42,236 44.5,224.3 47,213 49.5,202.1 52,191.6 54.5,181.5 56.9,171.9 59.4,162.6 61.9,153.7 64.4,145.2 66.9,137.2 69.4,129.5 71.9,122.3 74.4,115.4 76.9,108.9 79.4,102.9 81.8,97.2 84.3,92 86.8,87.2 89.3,82.7 91.8,78.7 94.3,75.1 96.8,71.8 99.3,69 101.8,66.6 104.3,64.6 106.8,63 109.2,61.8 111.7,60.9 114.2,60.5 116.7,60.5 119.2,60.9 121.7,61.8 124.2,63 126.7,64.6 129.2,66.6 131.7,69 134.1,71.8 136.6,75.1 139.1,78.7 141.6,82.7 144.1,87.2 146.6,92 149.1,97.2 151.6,102.9 154.1,108.9 156.6,115.4 159.1,122.3 161.5,129.5 164,137.2 166.5,145.2 169,153.7 171.5,162.6 174,171.9 176.5,181.5 179,191.6 181.5,202.1 184,213 186.4,224.3 188.9,236" fill="none" stroke="#2563c9" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"/><circle cx="69.7" cy="128.5" r="4" fill="#c8324a"/><circle cx="161.2" cy="128.5" r="4" fill="#c8324a"/><circle cx="115.5" cy="60.5" r="4" fill="#c8324a"/><circle cx="188.9" cy="236" r="4" fill="#c8324a"/><text x="63.7" y="121.5" font-size="16" text-anchor="end" fill="#c8324a">A</text><text x="168.2" y="121.5" font-size="16" text-anchor="start" fill="#c8324a">B</text><text x="115.5" y="51.5" font-size="16" text-anchor="middle" fill="#c8324a">(4,1; 81,6)</text><text x="191.9" y="208" font-size="16" text-anchor="start" fill="#c8324a">(8,2; 0)</text><text x="214" y="121.5" font-size="16" text-anchor="middle" fill="#4a7d3a"><tspan font-style="italic">y</tspan> = 50</text></svg>
:::

**a)** Raketen landar när höjden är 0, alltså i ett nollställe. Vi använder
verktyget *Nollställen*. Nollstället $t = 0$ är starten, så landningen är
nollstället till höger, $t \approx 8{,}2$.

**Svar:** Efter cirka 8,2 sekunder

**b)** Raketen är som högst i grafens maximipunkt. Verktyget *Extrempunkt*
ger punkten $(4{,}1;\ 81{,}6)$. Den första koordinaten är tiden och den andra är
höjden. Frågan gäller höjden.

**Svar:** Cirka 81,6 meter

**c)** Vi söker tiden när $h(t) = 50$. Därför ritar vi linjen $y = 50$, den
gröna linjen i figuren. Verktyget *Skärning mellan två objekt* ger punkterna
$A \approx (1{,}5;\ 50)$ och $B \approx (6{,}6;\ 50)$.

Raketen är alltså på höjden 50 meter två gånger, en gång på väg upp och en
gång på väg ned.

**Svar:** Efter cirka 1,5 sekunder och efter cirka 6,6 sekunder
:::
:::

::: exempel "Exempel 2 — Hagen vid muren (Avancerad)"
hjälpmedel: geogebra
**En rektangulär hage ska byggas mot en mur, se figuren. Muren är hagens
ena sida. Till de tre andra sidorna finns 52 meter stängsel, och allt ska
användas. Vilka mått ska hagen ha för att arean ska bli så stor som
möjligt?**

::: figur
<svg viewBox="8 4 224 134" width="280" height="168" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="En rektangulär hage sedd uppifrån. Muren är hagens ena sida och stängslet går längs de tre andra sidorna."><rect x="40" y="50" width="160" height="80" fill="#cfe0b4"/><path d="M62,70 l-3,-7 M62,70 l0,-9 M62,70 l3,-7" stroke="#6f9148" stroke-width="1.4" fill="none"/><path d="M96,118 l-3,-7 M96,118 l0,-9 M96,118 l3,-7" stroke="#6f9148" stroke-width="1.4" fill="none"/><path d="M146,74 l-3,-7 M146,74 l0,-9 M146,74 l3,-7" stroke="#6f9148" stroke-width="1.4" fill="none"/><path d="M180,112 l-3,-7 M180,112 l0,-9 M180,112 l3,-7" stroke="#6f9148" stroke-width="1.4" fill="none"/><path d="M72,104 l-3,-7 M72,104 l0,-9 M72,104 l3,-7" stroke="#6f9148" stroke-width="1.4" fill="none"/><path d="M172,90 l-3,-7 M172,90 l0,-9 M172,90 l3,-7" stroke="#6f9148" stroke-width="1.4" fill="none"/><rect x="16" y="26" width="208" height="24" fill="#c79a83" stroke="#1f2530" stroke-width="1.3"/><line x1="16" y1="34" x2="224" y2="34" stroke="#8b5a4a" stroke-width="1"/><line x1="16" y1="42" x2="224" y2="42" stroke="#8b5a4a" stroke-width="1"/><line x1="36" y1="26" x2="36" y2="34" stroke="#8b5a4a" stroke-width="1"/><line x1="56" y1="26" x2="56" y2="34" stroke="#8b5a4a" stroke-width="1"/><line x1="76" y1="26" x2="76" y2="34" stroke="#8b5a4a" stroke-width="1"/><line x1="96" y1="26" x2="96" y2="34" stroke="#8b5a4a" stroke-width="1"/><line x1="116" y1="26" x2="116" y2="34" stroke="#8b5a4a" stroke-width="1"/><line x1="136" y1="26" x2="136" y2="34" stroke="#8b5a4a" stroke-width="1"/><line x1="156" y1="26" x2="156" y2="34" stroke="#8b5a4a" stroke-width="1"/><line x1="176" y1="26" x2="176" y2="34" stroke="#8b5a4a" stroke-width="1"/><line x1="196" y1="26" x2="196" y2="34" stroke="#8b5a4a" stroke-width="1"/><line x1="216" y1="26" x2="216" y2="34" stroke="#8b5a4a" stroke-width="1"/><line x1="46" y1="34" x2="46" y2="42" stroke="#8b5a4a" stroke-width="1"/><line x1="66" y1="34" x2="66" y2="42" stroke="#8b5a4a" stroke-width="1"/><line x1="86" y1="34" x2="86" y2="42" stroke="#8b5a4a" stroke-width="1"/><line x1="106" y1="34" x2="106" y2="42" stroke="#8b5a4a" stroke-width="1"/><line x1="126" y1="34" x2="126" y2="42" stroke="#8b5a4a" stroke-width="1"/><line x1="146" y1="34" x2="146" y2="42" stroke="#8b5a4a" stroke-width="1"/><line x1="166" y1="34" x2="166" y2="42" stroke="#8b5a4a" stroke-width="1"/><line x1="186" y1="34" x2="186" y2="42" stroke="#8b5a4a" stroke-width="1"/><line x1="206" y1="34" x2="206" y2="42" stroke="#8b5a4a" stroke-width="1"/><line x1="36" y1="42" x2="36" y2="50" stroke="#8b5a4a" stroke-width="1"/><line x1="56" y1="42" x2="56" y2="50" stroke="#8b5a4a" stroke-width="1"/><line x1="76" y1="42" x2="76" y2="50" stroke="#8b5a4a" stroke-width="1"/><line x1="96" y1="42" x2="96" y2="50" stroke="#8b5a4a" stroke-width="1"/><line x1="116" y1="42" x2="116" y2="50" stroke="#8b5a4a" stroke-width="1"/><line x1="136" y1="42" x2="136" y2="50" stroke="#8b5a4a" stroke-width="1"/><line x1="156" y1="42" x2="156" y2="50" stroke="#8b5a4a" stroke-width="1"/><line x1="176" y1="42" x2="176" y2="50" stroke="#8b5a4a" stroke-width="1"/><line x1="196" y1="42" x2="196" y2="50" stroke="#8b5a4a" stroke-width="1"/><line x1="216" y1="42" x2="216" y2="50" stroke="#8b5a4a" stroke-width="1"/><path d="M40,50 V130 H200 V50" fill="none" stroke="#7a5230" stroke-width="2.6"/><rect x="37.3" y="127.3" width="5.4" height="5.4" fill="#7a5230" stroke="#1f2530" stroke-width="0.8"/><rect x="57.3" y="127.3" width="5.4" height="5.4" fill="#7a5230" stroke="#1f2530" stroke-width="0.8"/><rect x="77.3" y="127.3" width="5.4" height="5.4" fill="#7a5230" stroke="#1f2530" stroke-width="0.8"/><rect x="97.3" y="127.3" width="5.4" height="5.4" fill="#7a5230" stroke="#1f2530" stroke-width="0.8"/><rect x="117.3" y="127.3" width="5.4" height="5.4" fill="#7a5230" stroke="#1f2530" stroke-width="0.8"/><rect x="137.3" y="127.3" width="5.4" height="5.4" fill="#7a5230" stroke="#1f2530" stroke-width="0.8"/><rect x="157.3" y="127.3" width="5.4" height="5.4" fill="#7a5230" stroke="#1f2530" stroke-width="0.8"/><rect x="177.3" y="127.3" width="5.4" height="5.4" fill="#7a5230" stroke="#1f2530" stroke-width="0.8"/><rect x="197.3" y="127.3" width="5.4" height="5.4" fill="#7a5230" stroke="#1f2530" stroke-width="0.8"/><rect x="37.3" y="67.3" width="5.4" height="5.4" fill="#7a5230" stroke="#1f2530" stroke-width="0.8"/><rect x="197.3" y="67.3" width="5.4" height="5.4" fill="#7a5230" stroke="#1f2530" stroke-width="0.8"/><rect x="37.3" y="87.3" width="5.4" height="5.4" fill="#7a5230" stroke="#1f2530" stroke-width="0.8"/><rect x="197.3" y="87.3" width="5.4" height="5.4" fill="#7a5230" stroke="#1f2530" stroke-width="0.8"/><rect x="37.3" y="107.3" width="5.4" height="5.4" fill="#7a5230" stroke="#1f2530" stroke-width="0.8"/><rect x="197.3" y="107.3" width="5.4" height="5.4" fill="#7a5230" stroke="#1f2530" stroke-width="0.8"/><text x="120" y="19" font-size="16" text-anchor="middle" fill="#1f2530">Mur</text><text x="120" y="96" font-size="16" text-anchor="middle" fill="#1f2530">Hage</text></svg>
:::

::: handskrift
typ: hagenvidmuren
:::

::: textlosning
Vi börjar med att teckna arean som en funktion. De två sidor som går ut
från muren är lika långa. Vi kallar deras längd $x$ meter. De använder
$2x$ meter av stängslet, så till sidan längs muren återstår $52 - 2x$ meter.

::: figur
<svg viewBox="8 4 224 156" width="280" height="195" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="Hagen mot muren. De två sidor som går ut från muren är x och sidan längs muren är 52 minus 2x."><rect x="40" y="50" width="160" height="80" fill="#cfe0b4"/><path d="M62,70 l-3,-7 M62,70 l0,-9 M62,70 l3,-7" stroke="#6f9148" stroke-width="1.4" fill="none"/><path d="M96,118 l-3,-7 M96,118 l0,-9 M96,118 l3,-7" stroke="#6f9148" stroke-width="1.4" fill="none"/><path d="M146,74 l-3,-7 M146,74 l0,-9 M146,74 l3,-7" stroke="#6f9148" stroke-width="1.4" fill="none"/><path d="M180,112 l-3,-7 M180,112 l0,-9 M180,112 l3,-7" stroke="#6f9148" stroke-width="1.4" fill="none"/><path d="M72,104 l-3,-7 M72,104 l0,-9 M72,104 l3,-7" stroke="#6f9148" stroke-width="1.4" fill="none"/><path d="M172,90 l-3,-7 M172,90 l0,-9 M172,90 l3,-7" stroke="#6f9148" stroke-width="1.4" fill="none"/><rect x="16" y="26" width="208" height="24" fill="#c79a83" stroke="#1f2530" stroke-width="1.3"/><line x1="16" y1="34" x2="224" y2="34" stroke="#8b5a4a" stroke-width="1"/><line x1="16" y1="42" x2="224" y2="42" stroke="#8b5a4a" stroke-width="1"/><line x1="36" y1="26" x2="36" y2="34" stroke="#8b5a4a" stroke-width="1"/><line x1="56" y1="26" x2="56" y2="34" stroke="#8b5a4a" stroke-width="1"/><line x1="76" y1="26" x2="76" y2="34" stroke="#8b5a4a" stroke-width="1"/><line x1="96" y1="26" x2="96" y2="34" stroke="#8b5a4a" stroke-width="1"/><line x1="116" y1="26" x2="116" y2="34" stroke="#8b5a4a" stroke-width="1"/><line x1="136" y1="26" x2="136" y2="34" stroke="#8b5a4a" stroke-width="1"/><line x1="156" y1="26" x2="156" y2="34" stroke="#8b5a4a" stroke-width="1"/><line x1="176" y1="26" x2="176" y2="34" stroke="#8b5a4a" stroke-width="1"/><line x1="196" y1="26" x2="196" y2="34" stroke="#8b5a4a" stroke-width="1"/><line x1="216" y1="26" x2="216" y2="34" stroke="#8b5a4a" stroke-width="1"/><line x1="46" y1="34" x2="46" y2="42" stroke="#8b5a4a" stroke-width="1"/><line x1="66" y1="34" x2="66" y2="42" stroke="#8b5a4a" stroke-width="1"/><line x1="86" y1="34" x2="86" y2="42" stroke="#8b5a4a" stroke-width="1"/><line x1="106" y1="34" x2="106" y2="42" stroke="#8b5a4a" stroke-width="1"/><line x1="126" y1="34" x2="126" y2="42" stroke="#8b5a4a" stroke-width="1"/><line x1="146" y1="34" x2="146" y2="42" stroke="#8b5a4a" stroke-width="1"/><line x1="166" y1="34" x2="166" y2="42" stroke="#8b5a4a" stroke-width="1"/><line x1="186" y1="34" x2="186" y2="42" stroke="#8b5a4a" stroke-width="1"/><line x1="206" y1="34" x2="206" y2="42" stroke="#8b5a4a" stroke-width="1"/><line x1="36" y1="42" x2="36" y2="50" stroke="#8b5a4a" stroke-width="1"/><line x1="56" y1="42" x2="56" y2="50" stroke="#8b5a4a" stroke-width="1"/><line x1="76" y1="42" x2="76" y2="50" stroke="#8b5a4a" stroke-width="1"/><line x1="96" y1="42" x2="96" y2="50" stroke="#8b5a4a" stroke-width="1"/><line x1="116" y1="42" x2="116" y2="50" stroke="#8b5a4a" stroke-width="1"/><line x1="136" y1="42" x2="136" y2="50" stroke="#8b5a4a" stroke-width="1"/><line x1="156" y1="42" x2="156" y2="50" stroke="#8b5a4a" stroke-width="1"/><line x1="176" y1="42" x2="176" y2="50" stroke="#8b5a4a" stroke-width="1"/><line x1="196" y1="42" x2="196" y2="50" stroke="#8b5a4a" stroke-width="1"/><line x1="216" y1="42" x2="216" y2="50" stroke="#8b5a4a" stroke-width="1"/><path d="M40,50 V130 H200 V50" fill="none" stroke="#7a5230" stroke-width="2.6"/><rect x="37.3" y="127.3" width="5.4" height="5.4" fill="#7a5230" stroke="#1f2530" stroke-width="0.8"/><rect x="57.3" y="127.3" width="5.4" height="5.4" fill="#7a5230" stroke="#1f2530" stroke-width="0.8"/><rect x="77.3" y="127.3" width="5.4" height="5.4" fill="#7a5230" stroke="#1f2530" stroke-width="0.8"/><rect x="97.3" y="127.3" width="5.4" height="5.4" fill="#7a5230" stroke="#1f2530" stroke-width="0.8"/><rect x="117.3" y="127.3" width="5.4" height="5.4" fill="#7a5230" stroke="#1f2530" stroke-width="0.8"/><rect x="137.3" y="127.3" width="5.4" height="5.4" fill="#7a5230" stroke="#1f2530" stroke-width="0.8"/><rect x="157.3" y="127.3" width="5.4" height="5.4" fill="#7a5230" stroke="#1f2530" stroke-width="0.8"/><rect x="177.3" y="127.3" width="5.4" height="5.4" fill="#7a5230" stroke="#1f2530" stroke-width="0.8"/><rect x="197.3" y="127.3" width="5.4" height="5.4" fill="#7a5230" stroke="#1f2530" stroke-width="0.8"/><rect x="37.3" y="67.3" width="5.4" height="5.4" fill="#7a5230" stroke="#1f2530" stroke-width="0.8"/><rect x="197.3" y="67.3" width="5.4" height="5.4" fill="#7a5230" stroke="#1f2530" stroke-width="0.8"/><rect x="37.3" y="87.3" width="5.4" height="5.4" fill="#7a5230" stroke="#1f2530" stroke-width="0.8"/><rect x="197.3" y="87.3" width="5.4" height="5.4" fill="#7a5230" stroke="#1f2530" stroke-width="0.8"/><rect x="37.3" y="107.3" width="5.4" height="5.4" fill="#7a5230" stroke="#1f2530" stroke-width="0.8"/><rect x="197.3" y="107.3" width="5.4" height="5.4" fill="#7a5230" stroke="#1f2530" stroke-width="0.8"/><text x="120" y="19" font-size="16" text-anchor="middle" fill="#1f2530">Mur</text><text x="120" y="96" font-size="16" text-anchor="middle" fill="#1f2530">Hage</text><text x="25" y="97" font-size="16" text-anchor="middle" fill="#2563c9"><tspan font-style="italic">x</tspan></text><text x="215" y="97" font-size="16" text-anchor="middle" fill="#2563c9"><tspan font-style="italic">x</tspan></text><text x="120" y="153" font-size="16" text-anchor="middle" fill="#2563c9">52 − 2<tspan font-style="italic">x</tspan></text></svg>
:::

Rektangelns area är basen gånger höjden:

$$
A(x) = x(52 - 2x)
$$

Båda sidorna måste vara längre än 0 meter. Därför är $x > 0$ och
$52 - 2x > 0$, det vill säga $0 < x < 26$. Vi ritar grafen till $A$ för de
värdena på $x$.

::: figur
<svg viewBox="8 14 238 236" width="298" height="295" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="Grafen till hagens area är en parabel med nollställena 0 och 26 och maximipunkten (13, 338)."><line x1="75.5" y1="44" x2="75.5" y2="226" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="105" y1="44" x2="105" y2="226" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="134.5" y1="44" x2="134.5" y2="226" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="164" y1="44" x2="164" y2="226" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="193.5" y1="44" x2="193.5" y2="226" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="46" y1="200" x2="211.2" y2="200" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="46" y1="174" x2="211.2" y2="174" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="46" y1="148" x2="211.2" y2="148" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="46" y1="122" x2="211.2" y2="122" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="46" y1="96" x2="211.2" y2="96" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="46" y1="70" x2="211.2" y2="70" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="46" y1="44" x2="211.2" y2="44" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="46" y1="226" x2="229.2" y2="226" stroke="#1f2530" stroke-width="1.6"/><polygon points="235.2,226 226.2,221.5 226.2,230.5" fill="#1f2530"/><line x1="46" y1="226" x2="46" y2="26" stroke="#1f2530" stroke-width="1.6"/><polygon points="46,20 41.5,29 50.5,29" fill="#1f2530"/><text x="234.2" y="217" font-size="16" text-anchor="end" fill="#1f2530"><tspan font-style="italic">x</tspan></text><text x="235.2" y="246" font-size="15" text-anchor="end" fill="#1f2530">m</text><text x="56" y="29" font-size="16" text-anchor="start" fill="#1f2530"><tspan font-style="italic">A</tspan></text><text x="37" y="29" font-size="15" text-anchor="end" fill="#1f2530">m²</text><line x1="75.5" y1="222.5" x2="75.5" y2="229.5" stroke="#1f2530" stroke-width="1.2"/><text x="75.5" y="245" font-size="15" text-anchor="middle" fill="#1f2530">5</text><line x1="105" y1="222.5" x2="105" y2="229.5" stroke="#1f2530" stroke-width="1.2"/><text x="105" y="245" font-size="15" text-anchor="middle" fill="#1f2530">10</text><line x1="134.5" y1="222.5" x2="134.5" y2="229.5" stroke="#1f2530" stroke-width="1.2"/><text x="134.5" y="245" font-size="15" text-anchor="middle" fill="#1f2530">15</text><line x1="164" y1="222.5" x2="164" y2="229.5" stroke="#1f2530" stroke-width="1.2"/><text x="164" y="245" font-size="15" text-anchor="middle" fill="#1f2530">20</text><line x1="193.5" y1="222.5" x2="193.5" y2="229.5" stroke="#1f2530" stroke-width="1.2"/><text x="193.5" y="245" font-size="15" text-anchor="middle" fill="#1f2530">25</text><line x1="42.5" y1="174" x2="49.5" y2="174" stroke="#1f2530" stroke-width="1.2"/><text x="39" y="179.3" font-size="15" text-anchor="end" fill="#1f2530">100</text><line x1="42.5" y1="122" x2="49.5" y2="122" stroke="#1f2530" stroke-width="1.2"/><text x="39" y="127.3" font-size="15" text-anchor="end" fill="#1f2530">200</text><line x1="42.5" y1="70" x2="49.5" y2="70" stroke="#1f2530" stroke-width="1.2"/><text x="39" y="75.3" font-size="15" text-anchor="end" fill="#1f2530">300</text><polyline points="46,226 48.5,214.8 50.9,204.1 53.4,193.6 55.9,183.6 58.4,173.9 60.8,164.5 63.3,155.6 65.8,147 68.3,138.8 70.7,130.9 73.2,123.4 75.7,116.3 78.2,109.5 80.6,103.1 83.1,97.1 85.6,91.4 88.1,86.1 90.5,81.1 93,76.6 95.5,72.4 98,68.5 100.4,65.1 102.9,61.9 105.4,59.2 107.9,56.8 110.3,54.8 112.8,53.2 115.3,51.9 117.8,51 120.2,50.4 122.7,50.2 125.2,50.4 127.6,51 130.1,51.9 132.6,53.2 135.1,54.8 137.5,56.8 140,59.2 142.5,61.9 145,65.1 147.4,68.5 149.9,72.4 152.4,76.6 154.9,81.1 157.3,86.1 159.8,91.4 162.3,97.1 164.8,103.1 167.2,109.5 169.7,116.3 172.2,123.4 174.7,130.9 177.1,138.8 179.6,147 182.1,155.6 184.6,164.5 187,173.9 189.5,183.6 192,193.6 194.5,204.1 196.9,214.8 199.4,226" fill="none" stroke="#2563c9" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"/><line x1="122.7" y1="226" x2="122.7" y2="50.2" stroke="#c8324a" stroke-width="1.4" stroke-dasharray="5 4"/><circle cx="122.7" cy="50.2" r="4" fill="#c8324a"/><text x="132.7" y="47.2" font-size="16" text-anchor="start" fill="#c8324a">(13, 338)</text></svg>
:::

Arean är som störst i grafens maximipunkt. Verktyget *Extrempunkt* ger
punkten $(13, 338)$. Den största arean är alltså $338\ \mathrm{m}^2$, och den
får vi när $x = 13$.

Sidorna som går ut från muren är 13 meter. Sidan längs muren är

$$
52 - 2x = 52 - 2 \cdot 13 = 26
$$

Kontroll: stängslet räcker precis, $13 + 26 + 13 = 52$, och arean är
$13 \cdot 26 = 338$.

**Svar:** Sidan längs muren ska vara 26 meter och de två andra sidorna 13 meter.
:::
:::

::: sammanfattning "Sammanfattning"

::: sampunkt "Arbetsgång"
1. **Teckna** den funktion som beskriver situationen.
2. **Rita** grafen och anpassa axlarnas skala.
3. **Ta fram** den punkt som frågan gäller.
4. **Tolka** punktens koordinater och svara med enhet.
:::

::: sampunkt "Verktyg i GeoGebra"
- **Nollställen**: när värdet är 0, till exempel när en raket landar.
- **Extrempunkt**: det största eller minsta värdet.
- **Skärning mellan två objekt**: när värdet är ett bestämt tal. Rita
  först linjen, till exempel $y = 50$.
:::

::: sampunkt "Rätt koordinat"
- **Första** koordinaten är det vi väljer eller mäter längs $x$-axeln, till
  exempel tiden.
- **Andra** koordinaten är funktionens värde, till exempel höjden.
- ”När” frågar efter den första, ”hur högt” efter den andra.
:::

::: sampunkt "Rimliga värden"
- Vilka $x$ är möjliga? En tid är inte negativ, och en sida är längre än
  0 meter.
- Skär linjen grafen i **två** punkter kan båda vara svar: en gång på väg
  upp och en på väg ned.
:::
:::
