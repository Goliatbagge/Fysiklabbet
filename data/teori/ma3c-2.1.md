---
id: ma3c-2.1
title: Sekantens lutning
course: Matematik fortsättning nivå 1c
chapter: Derivatan
chapterNumber: 2
section: '2.1'
---

# Sekantens lutning

En rät linje har samma lutning överallt. En kurvas lutning kan däremot
variera. En kurvas **medellutning** i ett visst intervall kan beräknas
genom att dra en rät linje mellan punkterna i intervallets ändpunkter. En
linje mellan två punkter på en kurva kallas **sekant**.

Sekantens lutning (**riktningskoefficient**, **ändringskvot** eller
***k*-värde**) beräknas på samma sätt som för vilken rät linje som helst. Vi
läser av två punkter på linjen, $(x_1, y_1)$ och $(x_2, y_2)$, och sätter
in koordinaterna i formeln för riktningskoefficienten $k$.

::: formel "Riktningskoefficienten"
$$
k = \frac{\Delta y}{\Delta x} = \frac{y_2 - y_1}{x_2 - x_1} = \frac{f(x_2) - f(x_1)}{x_2 - x_1}
$$
:::

::: formel "Tolka sekantens lutning vid tillämpningar"
Vid tillämpningar står sekantens lutning för en **genomsnittlig
förändringshastighet**. Eftersom $k = \dfrac{\Delta y}{\Delta x}$ gäller
att enheten på sekantens lutning vid tillämpningar blir "enheten på
$y$-axeln" per "enheten på $x$-axeln".
:::

Vi tillämpar detta i två exempel.

::: exempel "Exempel 1 — Sekantens lutning som förändringshastighet (Grund)"
hjälpmedel: utan
**En granplanta har höjden $y$ dm efter $x$ år enligt diagrammet
nedan.<br>a) Beräkna sekantens lutning mellan $x = 0$ och $x = 2$.
<br>b) Tolka svaret i a) med ord.**

::: figur
<svg viewBox="14 30 216 161" width="316" height="235" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="Diagram som visar granplantans höjd y dm efter x år: en tillväxtkurva med en sekant genom punkterna där x lika med 0 och x lika med 2. Peka eller tryck på sekanten så visas de avlästa punkternas koordinater." style="overflow:visible"><style>.q21s{cursor:pointer;outline:none}.q21s .q21-ln{transition:stroke-width .18s ease}.q21s:hover .q21-ln,.q21s:focus .q21-ln{stroke-width:3.4}.q21s .q21-pt{transition:transform .18s ease;transform-box:fill-box;transform-origin:center}.q21s:hover .q21-pt,.q21s:focus .q21-pt{transform:scale(1.4)}.q21s .q21-lbl{opacity:0;transition:opacity .18s ease;pointer-events:none}.q21s:hover .q21-lbl,.q21s:focus .q21-lbl{opacity:1}</style><line x1="96" y1="170" x2="96" y2="45" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="152" y1="170" x2="152" y2="45" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="208" y1="170" x2="208" y2="45" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="40" y1="142" x2="218" y2="142" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="40" y1="114" x2="218" y2="114" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="40" y1="86" x2="218" y2="86" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="40" y1="58" x2="218" y2="58" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="40" y1="170" x2="218" y2="170" stroke="#1f2530" stroke-width="1.6"/><polygon points="226,170 216,165.5 216,174.5" fill="#1f2530"/><line x1="40" y1="170" x2="40" y2="45" stroke="#1f2530" stroke-width="1.6"/><polygon points="40,37 35.5,47 44.5,47" fill="#1f2530"/><text x="224" y="158" font-size="13" text-anchor="end" fill="#1f2530"><tspan font-style="italic">x</tspan> (år)</text><text x="48" y="44" font-size="13" text-anchor="start" fill="#1f2530"><tspan font-style="italic">y</tspan> (dm)</text><text x="96" y="184" font-size="11" text-anchor="middle" fill="#1f2530">1</text><text x="152" y="184" font-size="11" text-anchor="middle" fill="#1f2530">2</text><text x="208" y="184" font-size="11" text-anchor="middle" fill="#1f2530">3</text><text x="32" y="146" font-size="11" text-anchor="end" fill="#1f2530">0,5</text><text x="32" y="118" font-size="11" text-anchor="end" fill="#1f2530">1</text><text x="32" y="90" font-size="11" text-anchor="end" fill="#1f2530">1,5</text><text x="32" y="62" font-size="11" text-anchor="end" fill="#1f2530">2</text><polyline points="40,170 45.6,152.3 54,142 68,130.4 96,114 124,101.4 152,90.8 180,81.5 208,73" fill="none" stroke="#2563c9" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><g class="q21s" tabindex="0"><line x1="40" y1="170" x2="196" y2="59.7" stroke="transparent" stroke-width="14"/><line class="q21-ln" x1="40" y1="170" x2="196" y2="59.7" stroke="#c8324a" stroke-width="2"/><circle class="q21-pt" cx="40" cy="170" r="3.5" fill="#c8324a"/><circle class="q21-pt" cx="152" cy="90.8" r="3.5" fill="#c8324a"/><g class="q21-lbl" font-size="11" fill="#c8324a"><text x="44" y="183" text-anchor="start">(0; 0)</text><rect x="100" y="73" width="50" height="14" rx="4" fill="#f3eee4"/><text x="146" y="84" text-anchor="end">(2; 1,4)</text></g></g></svg>

Peka eller tryck på sekanten så visas de avlästa punkternas koordinater.
:::

::: handskrift
typ: sekantlutning
:::

::: textlosning
**a)** Vi drar en sekant mellan punkterna på grafen där $x = 0$ och
$x = 2$ och läser av deras koordinater: $(0, 0)$ och $(2; 1,4)$. Vi sätter
in koordinaterna i formeln för riktningskoefficienten $k$.

$$
k = \frac{y_2 - y_1}{x_2 - x_1} = \frac{1,4 - 0}{2 - 0} = \frac{1,4}{2} = 0,7
$$

**Svar:** $k = 0,7$

**b)** Sekantens lutning står för hur mycket granen i genomsnitt har vuxit
per år under de två första åren. Enheten på $y$-axeln är dm och enheten
på $x$-axeln är år, så enheten på $k$-värdet blir dm per år.

**Svar:** Granen har i genomsnitt vuxit med $0{,}7\ \text{dm/år}$ de två
första åren.
:::
:::

::: exempel "Exempel 2 — Ändringskvoten för en andragradsfunktion (Grund)"
hjälpmedel: utan
**Beräkna ändringskvoten mellan $x = 3$ och $x = 5$ för $f(x) = x^2$.**

::: handskrift
typ: andringskvot
:::

::: textlosning
Ändringskvoten är detsamma som sekantens lutning. Vi ställer upp formeln
för riktningskoefficienten och sätter in värden. Kom ihåg att
funktionsvärdet $f(x)$ står för en $y$-koordinat.

$$
k = \frac{f(x_2) - f(x_1)}{x_2 - x_1} = \frac{f(5) - f(3)}{5 - 3} = \frac{5^2 - 3^2}{5 - 3} = \frac{25 - 9}{2} = \frac{16}{2} = 8
$$

**Svar:** $k = 8$
:::
:::

::: sammanfattning "Sammanfattning"

::: sampunkt "Sekant"
- En rät linje har samma lutning överallt, en kurva kan ha olika lutning i olika punkter.
- En **sekant** är en rät linje mellan två punkter på kurvan.
- Sekantens lutning är kurvans **medellutning** i intervallet mellan punkterna.

::: figur
<svg viewBox="12 2 270 104" width="366" height="141" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="En kurva och en sekant genom tva punkter pa kurvan. Ett trappsteg med Delta x vagratt och Delta y lodratt visar sekantens lutning."><line x1="20" y1="92" x2="236" y2="92" stroke="#1f2530" stroke-width="1.4" stroke-linecap="butt"/><polygon points="244,92 236,95.6 236,88.4" fill="#1f2530"/><line x1="28" y1="100" x2="28" y2="14" stroke="#1f2530" stroke-width="1.4" stroke-linecap="butt"/><polygon points="28,6 31.6,14 24.4,14" fill="#1f2530"/><text x="236" y="86" text-anchor="middle" font-size="14" fill="#1f2530"><tspan font-style="italic">x</tspan></text><text x="22" y="14" text-anchor="end" font-size="14" fill="#1f2530"><tspan font-style="italic">y</tspan></text><polyline points="28,92 29.1,87.1 30.3,85.1 31.4,83.6 32.6,82.3 33.7,81.1 34.8,80.1 36,79.2 37.1,78.3 38.2,77.4 39.4,76.6 40.5,75.9 41.7,75.2 42.8,74.5 43.9,73.8 45.1,73.2 46.2,72.6 47.3,72 48.5,71.4 49.6,70.8 50.8,70.3 51.9,69.7 53,69.2 54.2,68.7 55.3,68.2 56.4,67.7 57.6,67.2 58.7,66.8 59.9,66.3 61,65.8 62.1,65.4 63.3,65 64.4,64.5 65.5,64.1 66.7,63.7 67.8,63.3 68.9,62.9 70.1,62.5 71.2,62.1 72.4,61.7 73.5,61.3 74.6,60.9 75.8,60.5 76.9,60.2 78.1,59.8 79.2,59.4 80.3,59.1 81.5,58.7 82.6,58.4 83.7,58 84.9,57.7 86,57.3 87.2,57 88.3,56.6 89.4,56.3 90.6,56 91.7,55.7 92.8,55.3 94,55 95.1,54.7 96.3,54.4 97.4,54.1 98.5,53.8 99.7,53.5 100.8,53.1 101.9,52.8 103.1,52.5 104.2,52.2 105.4,52 106.5,51.7 107.6,51.4 108.8,51.1 109.9,50.8 111,50.5 112.2,50.2 113.3,49.9 114.5,49.7 115.6,49.4 116.7,49.1 117.9,48.8 119,48.6 120.1,48.3 121.3,48 122.4,47.8 123.6,47.5 124.7,47.2 125.8,47 127,46.7 128.1,46.4 129.2,46.2 130.4,45.9 131.5,45.7 132.7,45.4 133.8,45.2 134.9,44.9 136.1,44.7 137.2,44.4 138.3,44.2 139.5,43.9 140.6,43.7 141.8,43.4 142.9,43.2 144,43 145.2,42.7 146.3,42.5 147.4,42.2 148.6,42 149.7,41.8 150.9,41.5 152,41.3 153.1,41.1 154.3,40.8 155.4,40.6 156.5,40.4 157.7,40.1 158.8,39.9 160,39.7 161.1,39.5 162.2,39.2 163.4,39 164.5,38.8 165.6,38.6 166.8,38.4 167.9,38.1 169,37.9 170.2,37.7 171.3,37.5 172.5,37.3 173.6,37.1 174.7,36.8 175.9,36.6 177,36.4 178.2,36.2 179.3,36 180.4,35.8 181.6,35.6 182.7,35.4 183.8,35.2 185,34.9 186.1,34.7 187.3,34.5 188.4,34.3 189.5,34.1 190.7,33.9 191.8,33.7 192.9,33.5 194.1,33.3 195.2,33.1 196.4,32.9 197.5,32.7 198.6,32.5 199.8,32.3 200.9,32.1 202,31.9 203.2,31.7 204.3,31.5 205.5,31.3 206.6,31.1 207.7,31 208.9,30.8 210,30.6" fill="none" stroke="#2563c9" stroke-width="2" stroke-linejoin="round"/><line x1="34" y1="75.4" x2="218" y2="26.4" stroke="#c8324a" stroke-width="2"/><line x1="48" y1="71.6" x2="188" y2="71.6" stroke="#1f2530" stroke-width="1.2" stroke-dasharray="4 3"/><line x1="188" y1="71.6" x2="188" y2="34.4" stroke="#1f2530" stroke-width="1.2" stroke-dasharray="4 3"/><circle cx="48" cy="71.6" r="3.4" fill="#c8324a"/><circle cx="188" cy="34.4" r="3.4" fill="#c8324a"/><text x="118" y="87.6" text-anchor="middle" font-size="14" fill="#1f2530">Δ<tspan font-style="italic">x</tspan></text><text x="194" y="58" text-anchor="start" font-size="14" fill="#1f2530">Δ<tspan font-style="italic">y</tspan></text><text x="222" y="30.4" text-anchor="start" font-size="14" fill="#c8324a">sekant</text></svg>
:::
:::

::: sampunkt "Riktningskoefficienten"
- $k = \dfrac{\Delta y}{\Delta x} = \dfrac{y_2 - y_1}{x_2 - x_1} = \dfrac{f(x_2) - f(x_1)}{x_2 - x_1}$.
- Samma sak kallas också **ändringskvot** eller *k*-värde.
- Funktionsvärdet $f(x)$ är en $y$-koordinat.
:::

::: sampunkt "Tolkning vid tillämpningar"
- Sekantens lutning är en **genomsnittlig förändringshastighet**.
- Enheten blir enheten på $y$-axeln per enheten på $x$-axeln.
- Höjd i dm mot tid i år ger alltså dm per år.
:::

::: sampunkt "Arbetsgång"
1. Läs av eller beräkna punkterna vid intervallets ändpunkter.
2. Sätt in i formeln för $k$.
3. Tolka svaret med rätt enhet och i uppgiftens sammanhang.
- För $f(x) = x^2$ mellan $x = 3$ och $x = 5$: $k = \dfrac{25 - 9}{5 - 3} = 8$.
:::

:::
