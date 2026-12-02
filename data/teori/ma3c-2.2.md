---
id: ma3c-2.2
title: Tangentens lutning
course: Matematik fortsättning nivå 1c
chapter: Derivatan
chapterNumber: 2
section: '2.2'
---

# Tangentens lutning

Om vi vill veta en kurvas lutning i en viss punkt kan vi rita en linje som
**snuddar** kurvan i just den punkten och beräkna lutningen på den linjen.
En linje som snuddar (eller tangerar) en kurva i en punkt kallas
**tangent**.

Tangentens lutning motsvarar alltså lutningen på kurvan i
tangeringspunkten.

::: figur
<svg viewBox="17 13 181 183" width="265" height="267" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="En kurva med en rät linje som tangerar kurvan i en punkt, markerad med en röd prick. Tangentlinjens lutning är densamma som kurvans lutning i den punkten."><line x1="20.5" y1="115" x2="184" y2="115" stroke="#1f2530" stroke-width="1.6"/><polygon points="194,115 184,110.5 184,119.5" fill="#1f2530"/><line x1="64" y1="191.5" x2="64" y2="31" stroke="#1f2530" stroke-width="1.6"/><polygon points="64,21 59.5,31 68.5,31" fill="#1f2530"/><path d="M 34,40.4 Q 109,171.6 184,40.4" fill="none" stroke="#2563c9" stroke-width="2"/><line x1="25" y1="28.8" x2="130" y2="183.2" stroke="#4a7d3a" stroke-width="2"/><circle cx="46" cy="59.7" r="3.5" fill="#c8324a"/><text x="192" y="133" font-size="13" text-anchor="end" fill="#1f2530"><tspan font-style="italic">x</tspan></text><text x="74" y="26" font-size="13" text-anchor="start" fill="#1f2530"><tspan font-style="italic">y</tspan></text><text x="176" y="30" font-size="13" text-anchor="end" fill="#2563c9"><tspan font-style="italic">f</tspan></text><text x="100" y="165" font-size="12" text-anchor="start" fill="#4a7d3a">Tangent</text></svg>
:::

Tangentens lutning beräknas, precis som sekantens, genom att läsa av två
punkter på linjen $(x_1, y_1)$ och $(x_2, y_2)$ och sätta in dem i formeln
för riktningskoefficienten $k$.

::: formel "Riktningskoefficienten"
$$
k = \frac{\Delta y}{\Delta x} = \frac{y_2 - y_1}{x_2 - x_1} = \frac{f(x_2) - f(x_1)}{x_2 - x_1}
$$
:::

::: formel "Tolka tangentens lutning vid tillämpningar"
Vid tillämpningar står tangentens lutning för **förändringshastigheten vid
en tidpunkt** (lutningen i en punkt). Eftersom lutningen
$k = \dfrac{\Delta y}{\Delta x}$ gäller att enheten på tangentens lutning
vid tillämpningar blir "enheten på $y$-axeln" per "enheten på $x$-axeln".
:::

::: exempel "Exempel 1 — Avläs tangentens lutning i en graf (Mellan)"
hjälpmedel: utan
**En granplanta har höjden $y$ dm efter $x$ år enligt diagrammet nedan. Med
vilken hastighet växer granplantan efter 2 år?**

::: figur
<svg viewBox="8 10 182 122" width="288" height="193" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="Grafen visar en granplantas höjd y i decimeter efter x år: en stigande kurva med en tangentlinje som tangerar kurvan i punkten 2 semikolon 1 komma 4. Två punkter på tangenten, 0 semikolon 0 komma 7 och 2 semikolon 1 komma 4, är markerade. Peka eller tryck på tangenten så visas de avlästa punkternas koordinater." style="overflow:visible"><style>.q22s{cursor:pointer;outline:none}.q22s .q22-ln{transition:stroke-width .18s ease}.q22s:hover .q22-ln,.q22s:focus .q22-ln{stroke-width:3.4}.q22s .q22-pt{transition:transform .18s ease;transform-box:fill-box;transform-origin:center}.q22s:hover .q22-pt,.q22s:focus .q22-pt{transform:scale(1.45)}.q22s .q22-lbl{opacity:0;transition:opacity .18s ease;pointer-events:none}.q22s:hover .q22-lbl,.q22s:focus .q22-lbl{opacity:1}</style><line x1="19.5" y1="96.5" x2="175.3" y2="96.5" stroke="#1f2530" stroke-width="1.6"/><polygon points="185.3,96.5 175.3,92 175.3,101" fill="#1f2530"/><line x1="26.5" y1="105.3" x2="26.5" y2="24.8" stroke="#1f2530" stroke-width="1.6"/><polygon points="26.5,14.8 22,24.8 31,24.8" fill="#1f2530"/><path d="M 26.5,78.1 Q 96.5,41.4 166.5,29.1" fill="none" stroke="#2563c9" stroke-width="2"/><g class="q22s" tabindex="0"><line x1="19.5" y1="74.4" x2="152.5" y2="27.9" stroke="transparent" stroke-width="14"/><line class="q22-ln" x1="19.5" y1="74.4" x2="152.5" y2="27.9" stroke="#4a7d3a" stroke-width="2"/><circle class="q22-pt" cx="26.5" cy="72" r="3" fill="#c8324a"/><circle class="q22-pt" cx="96.5" cy="47.5" r="3" fill="#c8324a"/><g class="q22-lbl" font-size="10.5" fill="#c8324a"><text x="30" y="90" text-anchor="start">(0; 0,7)</text><text x="103" y="64" text-anchor="start">(2; 1,4)</text></g></g><text x="61.5" y="110.5" font-size="11" text-anchor="middle" fill="#1f2530">1</text><text x="96.5" y="110.5" font-size="11" text-anchor="middle" fill="#1f2530">2</text><text x="131.5" y="110.5" font-size="11" text-anchor="middle" fill="#1f2530">3</text><text x="166.5" y="110.5" font-size="11" text-anchor="middle" fill="#1f2530">4</text><text x="18.5" y="65.5" font-size="11" text-anchor="end" fill="#1f2530">1</text><text x="18.5" y="30.5" font-size="11" text-anchor="end" fill="#1f2530">2</text><text x="183" y="124" font-size="12" text-anchor="end" fill="#1f2530"><tspan font-style="italic">x</tspan> (år)</text><text x="36" y="22" font-size="12" text-anchor="start" fill="#1f2530"><tspan font-style="italic">y</tspan> (dm)</text></svg>

Peka eller tryck på tangenten så visas de avlästa punkternas koordinater.
:::

::: handskrift
typ: tangentlutning
:::

::: textlosning
Vi ska ta reda på en förändringshastighet vid en tidpunkt. Vi slår en
tangent i punkten på kurvan där $x = 2$ och beräknar dess lutning.

Vi läser av två punkter på tangenten, till exempel $(0;\ 0{,}7)$ och
$(2;\ 1{,}4)$, och sätter in dem i formeln för $k$.

$$
k = \frac{y_2 - y_1}{x_2 - x_1} = \frac{1{,}4 - 0{,}7}{2 - 0} = \frac{0{,}7}{2} = 0{,}35\ \text{dm/år}
$$

**Svar:** Efter 2 år växer granplantan med $0{,}35$ dm per år.
:::
:::

::: sammanfattning "Sammanfattning"

::: sampunkt "Tangent"
- En **tangent** är en rät linje som snuddar kurvan i en punkt.
- Tangentens lutning är kurvans lutning i **just den punkten**.
- Sekanten ger medellutning över ett intervall, tangenten lutningen i en enda punkt.
:::

::: sampunkt "Beräkna lutningen"
- Samma formel som för sekanten: $k = \dfrac{\Delta y}{\Delta x} = \dfrac{y_2 - y_1}{x_2 - x_1}$.
- Läs av **två punkter på tangenten**, inte på kurvan.
- Välj punkter som ligger långt isär och på tydliga skalstreck, så blir avläsningen säkrare.

::: figur
<svg viewBox="12 2 278 104" width="377" height="141" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="En kurva med en tangent i en punkt. Tva punkter langt isar pa tangenten ar markerade, och ett trappsteg med Delta x och Delta y visar tangentens lutning."><line x1="20" y1="92" x2="236" y2="92" stroke="#1f2530" stroke-width="1.4" stroke-linecap="butt"/><polygon points="244,92 236,95.6 236,88.4" fill="#1f2530"/><line x1="28" y1="100" x2="28" y2="14" stroke="#1f2530" stroke-width="1.4" stroke-linecap="butt"/><polygon points="28,6 31.6,14 24.4,14" fill="#1f2530"/><text x="236" y="86" text-anchor="middle" font-size="14" fill="#1f2530"><tspan font-style="italic">x</tspan></text><text x="22" y="14" text-anchor="end" font-size="14" fill="#1f2530"><tspan font-style="italic">y</tspan></text><polyline points="28,92 29.1,87.1 30.3,85.1 31.4,83.6 32.6,82.3 33.7,81.1 34.8,80.1 36,79.2 37.1,78.3 38.2,77.4 39.4,76.6 40.5,75.9 41.7,75.2 42.8,74.5 43.9,73.8 45.1,73.2 46.2,72.6 47.3,72 48.5,71.4 49.6,70.8 50.8,70.3 51.9,69.7 53,69.2 54.2,68.7 55.3,68.2 56.4,67.7 57.6,67.2 58.7,66.8 59.9,66.3 61,65.8 62.1,65.4 63.3,65 64.4,64.5 65.5,64.1 66.7,63.7 67.8,63.3 68.9,62.9 70.1,62.5 71.2,62.1 72.4,61.7 73.5,61.3 74.6,60.9 75.8,60.5 76.9,60.2 78.1,59.8 79.2,59.4 80.3,59.1 81.5,58.7 82.6,58.4 83.7,58 84.9,57.7 86,57.3 87.2,57 88.3,56.6 89.4,56.3 90.6,56 91.7,55.7 92.8,55.3 94,55 95.1,54.7 96.3,54.4 97.4,54.1 98.5,53.8 99.7,53.5 100.8,53.1 101.9,52.8 103.1,52.5 104.2,52.2 105.4,52 106.5,51.7 107.6,51.4 108.8,51.1 109.9,50.8 111,50.5 112.2,50.2 113.3,49.9 114.5,49.7 115.6,49.4 116.7,49.1 117.9,48.8 119,48.6 120.1,48.3 121.3,48 122.4,47.8 123.6,47.5 124.7,47.2 125.8,47 127,46.7 128.1,46.4 129.2,46.2 130.4,45.9 131.5,45.7 132.7,45.4 133.8,45.2 134.9,44.9 136.1,44.7 137.2,44.4 138.3,44.2 139.5,43.9 140.6,43.7 141.8,43.4 142.9,43.2 144,43 145.2,42.7 146.3,42.5 147.4,42.2 148.6,42 149.7,41.8 150.9,41.5 152,41.3 153.1,41.1 154.3,40.8 155.4,40.6 156.5,40.4 157.7,40.1 158.8,39.9 160,39.7 161.1,39.5 162.2,39.2 163.4,39 164.5,38.8 165.6,38.6 166.8,38.4 167.9,38.1 169,37.9 170.2,37.7 171.3,37.5 172.5,37.3 173.6,37.1 174.7,36.8 175.9,36.6 177,36.4 178.2,36.2 179.3,36 180.4,35.8 181.6,35.6 182.7,35.4 183.8,35.2 185,34.9 186.1,34.7 187.3,34.5 188.4,34.3 189.5,34.1 190.7,33.9 191.8,33.7 192.9,33.5 194.1,33.3 195.2,33.1 196.4,32.9 197.5,32.7 198.6,32.5 199.8,32.3 200.9,32.1 202,31.9 203.2,31.7 204.3,31.5 205.5,31.3 206.6,31.1 207.7,31 208.9,30.8 210,30.6" fill="none" stroke="#2563c9" stroke-width="2" stroke-linejoin="round"/><line x1="34" y1="70.1" x2="222" y2="22.3" stroke="#c8324a" stroke-width="2"/><line x1="52" y1="65.5" x2="200" y2="65.5" stroke="#1f2530" stroke-width="1.2" stroke-dasharray="4 3"/><line x1="200" y1="65.5" x2="200" y2="27.9" stroke="#1f2530" stroke-width="1.2" stroke-dasharray="4 3"/><circle cx="52" cy="65.5" r="3.6" fill="#fdfaf3" stroke="#c8324a" stroke-width="1.8"/><circle cx="200" cy="27.9" r="3.6" fill="#fdfaf3" stroke="#c8324a" stroke-width="1.8"/><circle cx="108" cy="51.3" r="3.4" fill="#c8324a"/><text x="126" y="81.5" text-anchor="middle" font-size="14" fill="#1f2530">Δ<tspan font-style="italic">x</tspan></text><text x="207" y="55.7" text-anchor="start" font-size="14" fill="#1f2530">Δ<tspan font-style="italic">y</tspan></text><text x="226" y="26.3" text-anchor="start" font-size="14" fill="#c8324a">tangent</text></svg>
:::
:::

::: sampunkt "Tolkning vid tillämpningar"
- Tangentens lutning är **förändringshastigheten vid en tidpunkt**.
- Enheten blir enheten på $y$-axeln per enheten på $x$-axeln.
- Frågan "med vilken hastighet växer den efter 2 år" gäller alltså tangenten, inte sekanten.
:::

::: sampunkt "Arbetsgång"
1. Slå en tangent i den punkt på kurvan som frågan gäller.
2. Läs av två punkter på tangentlinjen.
3. Sätt in i formeln för $k$ och svara med enhet.
:::

:::
