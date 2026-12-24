---
id: ma1a-7.2
title: Volym och begränsningsarea
course: Matematik nivå 1a
chapter: Geometri
chapterNumber: 7
section: '7.2'
---

# Volym och begränsningsarea

Hur mycket ryms i en tank, och hur mycket färg går åt för att måla en
låda? Två olika mått behövs:

- **Volymen** är hur stor plats en kropp tar, eller hur mycket den rymmer.
  Den mäts i till exempel kubikmeter, $\mathrm{m}^3$, eller liter.
- **Begränsningsarean** är arean av alla kroppens ytor tillsammans. Den mäts i
  till exempel kvadratmeter, $\mathrm{m}^2$.

En **kropp** är ett föremål med tre mått: längd, bredd och höjd.

## Volym av rätblock och cylinder

Tänk dig en låda som är 4 dm lång, 3 dm bred och 2 dm hög. På botten får det
plats $4 \cdot 3 = 12$ kuber med sidan 1 dm. Det är ett lager. Lådan är 2 dm hög,
så den rymmer 2 lager: $12 \cdot 2 = 24$ kuber, alltså $24\ \mathrm{dm}^3$ eller 24
liter.

Kroppens botten kallas **basytan**. Volymen är basytans area gånger höjden. Det
gäller också för en **cylinder**, till exempel en rund burk. Där är basytan en
cirkel med arean $\pi \cdot r^2$.

::: figur
<svg viewBox="-24 -32 282 154" width="381" height="208" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, sans-serif" role="img" aria-label="Ett rätblock med längden l, bredden b och höjden h, och en cylinder med radien r och höjden h. Basytan i botten är mörkare blå.">
<polygon points="0,74 86,74 120,50 34,50" fill="#a9d0f0" stroke="none" stroke-width="0" stroke-linejoin="round"/>
<polygon points="0,0 86,0 86,74 0,74" fill="#e3eefa" fill-opacity="0.45"/>
<line x1="0" y1="74" x2="34" y2="50" stroke="#2b3a4a" stroke-width="1.2" stroke-dasharray="4 3"/>
<line x1="34" y1="50" x2="120" y2="50" stroke="#2b3a4a" stroke-width="1.2" stroke-dasharray="4 3"/>
<line x1="34" y1="50" x2="34" y2="-24" stroke="#2b3a4a" stroke-width="1.2" stroke-dasharray="4 3"/>
<polygon points="0,0 86,0 86,74 0,74" fill="none" stroke="#2b3a4a" stroke-width="1.8" stroke-linejoin="round"/>
<polygon points="0,0 34,-24 120,-24 86,0" fill="none" stroke="#2b3a4a" stroke-width="1.8" stroke-linejoin="round"/>
<polygon points="86,0 120,-24 120,50 86,74" fill="none" stroke="#2b3a4a" stroke-width="1.8" stroke-linejoin="round"/>
<text x="43" y="92" font-size="14" text-anchor="middle" fill="#1d2733"><tspan font-style="italic">l</tspan></text>
<text x="110" y="72" font-size="14" text-anchor="start" fill="#1d2733"><tspan font-style="italic">b</tspan></text>
<text x="-8" y="42" font-size="14" text-anchor="end" fill="#1d2733"><tspan font-style="italic">h</tspan></text>
<ellipse cx="200" cy="74" rx="38" ry="10" fill="#a9d0f0" stroke="none" stroke-width="0"/>
<path d="M162 0 L162 74 A38 10 0 0 0 238 74 L238 0" fill="none" stroke="#2b3a4a" stroke-width="1.8" stroke-linejoin="round"/>
<path d="M162 74 A38 10 0 0 1 238 74" fill="none" stroke="#2b3a4a" stroke-width="1.2" stroke-linejoin="round" stroke-dasharray="4 3"/>
<ellipse cx="200" cy="0" rx="38" ry="10" fill="#e3eefa" stroke="#2b3a4a" stroke-width="1.8"/>
<line x1="200" y1="74" x2="238" y2="74" stroke="#2b3a4a" stroke-width="1.4"/>
<circle cx="200" cy="74" r="2.4" fill="#2b3a4a"/>
<text x="219" y="61" font-size="14" text-anchor="middle" fill="#1d2733"><tspan font-style="italic">r</tspan></text>
<text x="246" y="42" font-size="14" text-anchor="start" fill="#1d2733"><tspan font-style="italic">h</tspan></text>
<text x="51" y="116" font-size="14" text-anchor="middle" fill="#1d2733">Rätblock</text>
<text x="200" y="116" font-size="14" text-anchor="middle" fill="#1d2733">Cylinder</text>
</svg>

Den mörkblå ytan är basytan. Volymen är basytans area gånger höjden.
:::

::: formel "Volym av rätblock och cylinder"
$$ V_{\text{rätblock}} = l \cdot b \cdot h \qquad V_{\text{cylinder}} = \pi \cdot r^2 \cdot h $$

- $V$ = volym
- $l$ = längd
- $b$ = bredd
- $h$ = höjd
- $r$ = radie
:::

En **kub** är ett rätblock där alla sidor är lika långa.

Alla mått måste stå i samma enhet innan de multipliceras. Ska svaret vara i liter
räknar vi i decimeter, och ska det vara i milliliter räknar vi i centimeter:

$$ 1\ \mathrm{dm}^3 = 1\ \text{liter} \qquad 1\ \mathrm{cm}^3 = 1\ \mathrm{ml} $$

::: exempel "Exempel 1 — Hur många liter rymmer cylindern? (Mellan)"
hjälpmedel: räknare
::: variant standard
**En regnvattentunna har formen av en cylinder. Den är 60 cm i diameter och 90 cm hög invändigt.<br>Hur många liter rymmer tunnan? Avrunda till hela liter.**

::: figur
<svg viewBox="-61.3 -47.9 184.7 205.8" width="268" height="298" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, sans-serif" role="img" aria-label="En regnvattentunna har formen av en cylinder. Den är 60 cm i diameter och 90 cm hög invändigt.">
<ellipse cx="0" cy="129.5" rx="57.3" ry="14.9" fill="#dbe7cb" stroke="none" stroke-width="0"/>
<path d="M-41.3 0 L-41.3 124 A41.3 9.9 0 0 0 41.3 124 L41.3 0 Z" fill="#8fb08a" stroke="#2b3a4a" stroke-width="1.8" stroke-linejoin="round"/>
<path d="M-41.3 37.2 A41.3 9.9 0 0 0 41.3 37.2 L41.3 42.2 A41.3 9.9 0 0 1 -41.3 42.2 Z" fill="#7da078" stroke="#2b3a4a" stroke-width="1" stroke-linejoin="round"/>
<path d="M-41.3 81.8 A41.3 9.9 0 0 0 41.3 81.8 L41.3 86.8 A41.3 9.9 0 0 1 -41.3 86.8 Z" fill="#7da078" stroke="#2b3a4a" stroke-width="1" stroke-linejoin="round"/>
<path d="M-29.8 10.4 L-29.8 127.5 L-20.7 129.1 L-20.7 11.9 Z" fill="#ffffff" fill-opacity="0.35"/>
<ellipse cx="0" cy="0" rx="41.3" ry="9.9" fill="#cfe0ca" stroke="#2b3a4a" stroke-width="1.8"/>
<ellipse cx="0" cy="0" rx="36.4" ry="8.1" fill="#a9d0f0" stroke="#5b95c4" stroke-width="1.2"/>
<line x1="-41.3" y1="0" x2="-41.3" y2="-27.9" stroke="#5b6b7a" stroke-width="1" stroke-dasharray="3 3"/>
<line x1="41.3" y1="0" x2="41.3" y2="-27.9" stroke="#5b6b7a" stroke-width="1" stroke-dasharray="3 3"/>
<line x1="-34.3" y1="-23.9" x2="34.3" y2="-23.9" stroke="#2b3a4a" stroke-width="1.4"/>
<polygon points="-41.3,-23.9 -33.3,-27.4 -33.3,-20.4" fill="#2b3a4a" stroke="none" stroke-width="0" stroke-linejoin="round"/>
<polygon points="41.3,-23.9 33.3,-27.4 33.3,-20.4" fill="#2b3a4a" stroke="none" stroke-width="0" stroke-linejoin="round"/>
<text x="0" y="-30.9" font-size="14" text-anchor="middle" fill="#1d2733">60 cm</text>
<line x1="41.3" y1="0" x2="65.3" y2="0" stroke="#5b6b7a" stroke-width="1" stroke-dasharray="3 3"/>
<line x1="41.3" y1="124" x2="65.3" y2="124" stroke="#5b6b7a" stroke-width="1" stroke-dasharray="3 3"/>
<line x1="61.3" y1="7" x2="61.3" y2="117" stroke="#2b3a4a" stroke-width="1.4"/>
<polygon points="61.3,0 57.8,8 64.8,8" fill="#2b3a4a" stroke="none" stroke-width="0" stroke-linejoin="round"/>
<polygon points="61.3,124 57.8,116 64.8,116" fill="#2b3a4a" stroke="none" stroke-width="0" stroke-linejoin="round"/>
<text x="69.3" y="67" font-size="14" text-anchor="start" fill="#1d2733">90 cm</text>
</svg>
:::

::: handskrift
typ: ma1a-cylinder
variant: standard
:::

::: textlosning
En kubikdecimeter är en liter. Därför skriver vi måtten i decimeter först. Diametern är 6 dm. Höjden är 9 dm.

Radien är hälften av diametern:

$$ r = \dfrac{6}{2} = 3 $$

Vi sätter in radien och höjden i formeln:

$$ V = \pi \cdot r^2 \cdot h = \pi \cdot 3^2 \cdot 9 \approx 254{,}47 $$

**Svar:** Tunnan rymmer cirka 254 liter.
:::
:::

::: variant barn
**En rund plaskpool på förskolans gård är 140 cm i diameter. Vattnet ska vara 20 cm djupt.<br>Hur många liter vatten behövs? Avrunda till hela liter.**

::: figur
<svg viewBox="-86 -65.2 234 123.9" width="300" height="159" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, sans-serif" role="img" aria-label="En rund plaskpool på förskolans gård är 140 cm i diameter. Vattnet ska vara 20 cm djupt.">
<ellipse cx="0" cy="27.6" rx="82" ry="20.8" fill="#dbe7cb" stroke="none" stroke-width="0"/>
<path d="M-66 -11.3 L-66 18.9 A66 15.8 0 0 0 66 18.9 L66 -11.3 Z" fill="#f4c95d" stroke="#2b3a4a" stroke-width="1.8" stroke-linejoin="round"/>
<ellipse cx="0" cy="-11.3" rx="66" ry="15.8" fill="#fbe6b0" stroke="#2b3a4a" stroke-width="1.8"/>
<path d="M-65 0 L-65 18.9 A65 15.8 0 0 0 65 18.9 L65 0 Z" fill="#a9d0f0" stroke="none" stroke-width="0" stroke-linejoin="round"/>
<ellipse cx="0" cy="0" rx="65" ry="15.8" fill="#cfe4f7" stroke="#5b95c4" stroke-width="1.2"/>
<path d="M-66 -11.3 L-66 18.9 A66 15.8 0 0 0 66 18.9 L66 -11.3" fill="none" stroke="#2b3a4a" stroke-width="1.8" stroke-linejoin="round"/>
<ellipse cx="0" cy="-11.3" rx="66" ry="15.8" fill="none" stroke="#e39b2d" stroke-width="4"/>
<ellipse cx="0" cy="-11.3" rx="66" ry="15.8" fill="none" stroke="#2b3a4a" stroke-width="1"/>
<line x1="-66" y1="-11.3" x2="-66" y2="-45.2" stroke="#5b6b7a" stroke-width="1" stroke-dasharray="3 3"/>
<line x1="66" y1="-11.3" x2="66" y2="-45.2" stroke="#5b6b7a" stroke-width="1" stroke-dasharray="3 3"/>
<line x1="-59" y1="-41.2" x2="59" y2="-41.2" stroke="#2b3a4a" stroke-width="1.4"/>
<polygon points="-66,-41.2 -58,-44.7 -58,-37.7" fill="#2b3a4a" stroke="none" stroke-width="0" stroke-linejoin="round"/>
<polygon points="66,-41.2 58,-44.7 58,-37.7" fill="#2b3a4a" stroke="none" stroke-width="0" stroke-linejoin="round"/>
<text x="0" y="-48.2" font-size="14" text-anchor="middle" fill="#1d2733">140 cm</text>
<line x1="66" y1="0" x2="90" y2="0" stroke="#5b6b7a" stroke-width="1" stroke-dasharray="3 3"/>
<line x1="66" y1="18.9" x2="90" y2="18.9" stroke="#5b6b7a" stroke-width="1" stroke-dasharray="3 3"/>
<line x1="86" y1="7" x2="86" y2="11.9" stroke="#2b3a4a" stroke-width="1.4"/>
<polygon points="86,0 82.5,8 89.5,8" fill="#2b3a4a" stroke="none" stroke-width="0" stroke-linejoin="round"/>
<polygon points="86,18.9 82.5,10.9 89.5,10.9" fill="#2b3a4a" stroke="none" stroke-width="0" stroke-linejoin="round"/>
<text x="94" y="14.4" font-size="14" text-anchor="start" fill="#1d2733">20 cm</text>
</svg>
:::

::: handskrift
typ: ma1a-cylinder
variant: barn
:::

::: textlosning
En kubikdecimeter är en liter. Därför skriver vi måtten i decimeter först. Diametern är 14 dm. Vattendjupet är 2 dm.

Radien är hälften av diametern:

$$ r = \dfrac{14}{2} = 7 $$

Vi sätter in radien och höjden i formeln:

$$ V = \pi \cdot r^2 \cdot h = \pi \cdot 7^2 \cdot 2 \approx 307{,}88 $$

**Svar:** Det behövs cirka 308 liter.
:::
:::

::: variant bygg
**En pelare gjuts i ett pappersrör som är 40 cm i diameter och 120 cm högt invändigt.<br>Hur många liter betong rymmer röret? Avrunda till hela liter.**

::: figur
<svg viewBox="-40.7 -43 143.3 195.9" width="208" height="284" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, sans-serif" role="img" aria-label="En pelare gjuts i ett pappersrör som är 40 cm i diameter och 120 cm högt invändigt.">
<ellipse cx="0" cy="126.7" rx="36.7" ry="10" fill="#e6d9c3" stroke="none" stroke-width="0"/>
<path d="M-20.7 0 L-20.7 124 A20.7 5 0 0 0 20.7 124 L20.7 0 Z" fill="#d2b48c" stroke="#2b3a4a" stroke-width="1.8" stroke-linejoin="round"/>
<path d="M-20.7 12.7 Q0 28.1 20.7 24.7" fill="none" stroke="#b3946a" stroke-width="1" stroke-linejoin="round"/>
<path d="M-20.7 33.3 Q0 48.8 20.7 45.3" fill="none" stroke="#b3946a" stroke-width="1" stroke-linejoin="round"/>
<path d="M-20.7 54 Q0 69.4 20.7 66" fill="none" stroke="#b3946a" stroke-width="1" stroke-linejoin="round"/>
<path d="M-20.7 74.7 Q0 90.1 20.7 86.7" fill="none" stroke="#b3946a" stroke-width="1" stroke-linejoin="round"/>
<path d="M-20.7 95.3 Q0 110.8 20.7 107.3" fill="none" stroke="#b3946a" stroke-width="1" stroke-linejoin="round"/>
<path d="M-14.9 6.7 L-14.9 124.3 L-10.3 125.1 L-10.3 7.5 Z" fill="#ffffff" fill-opacity="0.35"/>
<ellipse cx="0" cy="0" rx="20.7" ry="5" fill="#e8d7bb" stroke="#2b3a4a" stroke-width="1.8"/>
<ellipse cx="0" cy="0" rx="18.6" ry="4.2" fill="#b9bec4" stroke="#7a838c" stroke-width="1.2"/>
<line x1="-20.7" y1="0" x2="-20.7" y2="-23" stroke="#5b6b7a" stroke-width="1" stroke-dasharray="3 3"/>
<line x1="20.7" y1="0" x2="20.7" y2="-23" stroke="#5b6b7a" stroke-width="1" stroke-dasharray="3 3"/>
<line x1="-13.7" y1="-19" x2="13.7" y2="-19" stroke="#2b3a4a" stroke-width="1.4"/>
<polygon points="-20.7,-19 -12.7,-22.5 -12.7,-15.5" fill="#2b3a4a" stroke="none" stroke-width="0" stroke-linejoin="round"/>
<polygon points="20.7,-19 12.7,-22.5 12.7,-15.5" fill="#2b3a4a" stroke="none" stroke-width="0" stroke-linejoin="round"/>
<text x="0" y="-26" font-size="14" text-anchor="middle" fill="#1d2733">40 cm</text>
<line x1="20.7" y1="0" x2="44.7" y2="0" stroke="#5b6b7a" stroke-width="1" stroke-dasharray="3 3"/>
<line x1="20.7" y1="124" x2="44.7" y2="124" stroke="#5b6b7a" stroke-width="1" stroke-dasharray="3 3"/>
<line x1="40.7" y1="7" x2="40.7" y2="117" stroke="#2b3a4a" stroke-width="1.4"/>
<polygon points="40.7,0 37.2,8 44.2,8" fill="#2b3a4a" stroke="none" stroke-width="0" stroke-linejoin="round"/>
<polygon points="40.7,124 37.2,116 44.2,116" fill="#2b3a4a" stroke="none" stroke-width="0" stroke-linejoin="round"/>
<text x="48.7" y="67" font-size="14" text-anchor="start" fill="#1d2733">120 cm</text>
</svg>
:::

::: handskrift
typ: ma1a-cylinder
variant: bygg
:::

::: textlosning
En kubikdecimeter är en liter. Därför skriver vi måtten i decimeter först. Diametern är 4 dm. Höjden är 12 dm.

Radien är hälften av diametern:

$$ r = \dfrac{4}{2} = 2 $$

Vi sätter in radien och höjden i formeln:

$$ V = \pi \cdot r^2 \cdot h = \pi \cdot 2^2 \cdot 12 \approx 150{,}80 $$

**Svar:** Röret rymmer cirka 151 liter.
:::
:::

::: variant el
**En elektrisk varmvattenberedare har en cylinderformad tank. Den är 40 cm i diameter och 140 cm hög invändigt.<br>Hur många liter rymmer tanken? Avrunda till hela liter.**

::: figur
<svg viewBox="-37.7 -42.3 137.4 194.5" width="199" height="282" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, sans-serif" role="img" aria-label="En elektrisk varmvattenberedare har en cylinderformad tank. Den är 40 cm i diameter och 140 cm hög invändigt.">
<line x1="-7.1" y1="128.3" x2="-7.1" y2="142.3" stroke="#b5673a" stroke-width="4"/>
<line x1="7.1" y1="128.3" x2="7.1" y2="142.3" stroke="#5b95c4" stroke-width="4"/>
<path d="M-17.7 0 L-17.7 124 A17.7 4.3 0 0 0 17.7 124 L17.7 0 Z" fill="#eef2f5" stroke="#2b3a4a" stroke-width="1.8" stroke-linejoin="round"/>
<path d="M-12.8 6.2 L-12.8 123.8 L-8.9 124.5 L-8.9 6.8 Z" fill="#ffffff" fill-opacity="0.8"/>
<ellipse cx="0" cy="0" rx="17.7" ry="4.3" fill="#f8fafb" stroke="#2b3a4a" stroke-width="1.8"/>
<rect x="-9" y="76.9" width="18" height="12" rx="2" fill="#5b6b7a"/>
<circle cx="0" cy="82.9" r="3" fill="#f4c95d"/>
<line x1="-17.7" y1="0" x2="-17.7" y2="-22.3" stroke="#5b6b7a" stroke-width="1" stroke-dasharray="3 3"/>
<line x1="17.7" y1="0" x2="17.7" y2="-22.3" stroke="#5b6b7a" stroke-width="1" stroke-dasharray="3 3"/>
<line x1="-10.7" y1="-18.3" x2="10.7" y2="-18.3" stroke="#2b3a4a" stroke-width="1.4"/>
<polygon points="-17.7,-18.3 -9.7,-21.8 -9.7,-14.8" fill="#2b3a4a" stroke="none" stroke-width="0" stroke-linejoin="round"/>
<polygon points="17.7,-18.3 9.7,-21.8 9.7,-14.8" fill="#2b3a4a" stroke="none" stroke-width="0" stroke-linejoin="round"/>
<text x="0" y="-25.3" font-size="14" text-anchor="middle" fill="#1d2733">40 cm</text>
<line x1="17.7" y1="0" x2="41.7" y2="0" stroke="#5b6b7a" stroke-width="1" stroke-dasharray="3 3"/>
<line x1="17.7" y1="124" x2="41.7" y2="124" stroke="#5b6b7a" stroke-width="1" stroke-dasharray="3 3"/>
<line x1="37.7" y1="7" x2="37.7" y2="117" stroke="#2b3a4a" stroke-width="1.4"/>
<polygon points="37.7,0 34.2,8 41.2,8" fill="#2b3a4a" stroke="none" stroke-width="0" stroke-linejoin="round"/>
<polygon points="37.7,124 34.2,116 41.2,116" fill="#2b3a4a" stroke="none" stroke-width="0" stroke-linejoin="round"/>
<text x="45.7" y="67" font-size="14" text-anchor="start" fill="#1d2733">140 cm</text>
</svg>
:::

::: handskrift
typ: ma1a-cylinder
variant: el
:::

::: textlosning
En kubikdecimeter är en liter. Därför skriver vi måtten i decimeter först. Diametern är 4 dm. Höjden är 14 dm.

Radien är hälften av diametern:

$$ r = \dfrac{4}{2} = 2 $$

Vi sätter in radien och höjden i formeln:

$$ V = \pi \cdot r^2 \cdot h = \pi \cdot 2^2 \cdot 14 \approx 175{,}93 $$

**Svar:** Tanken rymmer cirka 176 liter.
:::
:::

::: variant fordon
**På en verkstad samlas spillolja i ett cylinderformat fat. Fatet är 60 cm i diameter och 80 cm högt invändigt.<br>Hur många liter rymmer fatet? Avrunda till hela liter.**

::: figur
<svg viewBox="-66.5 -49.2 195 208.3" width="283" height="302" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, sans-serif" role="img" aria-label="På en verkstad samlas spillolja i ett cylinderformat fat. Fatet är 60 cm i diameter och 80 cm högt invändigt.">
<ellipse cx="0" cy="130.1" rx="62.5" ry="16.2" fill="#e2e5e8" stroke="none" stroke-width="0"/>
<path d="M-46.5 0 L-46.5 124 A46.5 11.2 0 0 0 46.5 124 L46.5 0 Z" fill="#4f86b5" stroke="#2b3a4a" stroke-width="1.8" stroke-linejoin="round"/>
<path d="M-46.5 39.7 A46.5 11.2 0 0 0 46.5 39.7 L46.5 44.7 A46.5 11.2 0 0 1 -46.5 44.7 Z" fill="#7eaad0" stroke="#2b3a4a" stroke-width="1" stroke-linejoin="round"/>
<path d="M-46.5 81.8 A46.5 11.2 0 0 0 46.5 81.8 L46.5 86.8 A46.5 11.2 0 0 1 -46.5 86.8 Z" fill="#7eaad0" stroke="#2b3a4a" stroke-width="1" stroke-linejoin="round"/>
<path d="M-33.5 11.4 L-33.5 128.4 L-23.3 130.2 L-23.3 13 Z" fill="#ffffff" fill-opacity="0.25"/>
<ellipse cx="0" cy="0" rx="46.5" ry="11.2" fill="#7eaad0" stroke="#2b3a4a" stroke-width="1.8"/>
<ellipse cx="20.9" cy="0" rx="6" ry="1.8" fill="#2b3a4a" stroke="#2b3a4a" stroke-width="1.8"/>
<ellipse cx="-23.3" cy="0" rx="3.7" ry="1.1" fill="#2b3a4a" stroke="#2b3a4a" stroke-width="1.8"/>
<line x1="-46.5" y1="0" x2="-46.5" y2="-29.2" stroke="#5b6b7a" stroke-width="1" stroke-dasharray="3 3"/>
<line x1="46.5" y1="0" x2="46.5" y2="-29.2" stroke="#5b6b7a" stroke-width="1" stroke-dasharray="3 3"/>
<line x1="-39.5" y1="-25.2" x2="39.5" y2="-25.2" stroke="#2b3a4a" stroke-width="1.4"/>
<polygon points="-46.5,-25.2 -38.5,-28.7 -38.5,-21.7" fill="#2b3a4a" stroke="none" stroke-width="0" stroke-linejoin="round"/>
<polygon points="46.5,-25.2 38.5,-28.7 38.5,-21.7" fill="#2b3a4a" stroke="none" stroke-width="0" stroke-linejoin="round"/>
<text x="0" y="-32.2" font-size="14" text-anchor="middle" fill="#1d2733">60 cm</text>
<line x1="46.5" y1="0" x2="70.5" y2="0" stroke="#5b6b7a" stroke-width="1" stroke-dasharray="3 3"/>
<line x1="46.5" y1="124" x2="70.5" y2="124" stroke="#5b6b7a" stroke-width="1" stroke-dasharray="3 3"/>
<line x1="66.5" y1="7" x2="66.5" y2="117" stroke="#2b3a4a" stroke-width="1.4"/>
<polygon points="66.5,0 63,8 70,8" fill="#2b3a4a" stroke="none" stroke-width="0" stroke-linejoin="round"/>
<polygon points="66.5,124 63,116 70,116" fill="#2b3a4a" stroke="none" stroke-width="0" stroke-linejoin="round"/>
<text x="74.5" y="67" font-size="14" text-anchor="start" fill="#1d2733">80 cm</text>
</svg>
:::

::: handskrift
typ: ma1a-cylinder
variant: fordon
:::

::: textlosning
En kubikdecimeter är en liter. Därför skriver vi måtten i decimeter först. Diametern är 6 dm. Höjden är 8 dm.

Radien är hälften av diametern:

$$ r = \dfrac{6}{2} = 3 $$

Vi sätter in radien och höjden i formeln:

$$ V = \pi \cdot r^2 \cdot h = \pi \cdot 3^2 \cdot 8 \approx 226{,}19 $$

**Svar:** Fatet rymmer cirka 226 liter.
:::
:::

::: variant frisor
**En rund balja för fotbad är 40 cm i diameter. Vattnet ska vara 20 cm djupt.<br>Hur många liter vatten behövs? Avrunda till hela liter.**

::: figur
<svg viewBox="-86 -73.6 234 179.5" width="300" height="230" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, sans-serif" role="img" aria-label="En rund balja för fotbad är 40 cm i diameter. Vattnet ska vara 20 cm djupt.">
<ellipse cx="0" cy="74.7" rx="82" ry="20.8" fill="#ece3d2" stroke="none" stroke-width="0"/>
<path d="M-66 -19.8 L-66 66 A66 15.8 0 0 0 66 66 L66 -19.8 Z" fill="#e7b9c4" stroke="#2b3a4a" stroke-width="1.8" stroke-linejoin="round"/>
<ellipse cx="0" cy="-19.8" rx="66" ry="15.8" fill="#f6dfe5" stroke="#2b3a4a" stroke-width="1.8"/>
<path d="M-65 0 L-65 66 A65 15.8 0 0 0 65 66 L65 0 Z" fill="#a9d0f0" stroke="none" stroke-width="0" stroke-linejoin="round"/>
<ellipse cx="0" cy="0" rx="65" ry="15.8" fill="#cfe4f7" stroke="#5b95c4" stroke-width="1.2"/>
<path d="M-66 -19.8 L-66 66 A66 15.8 0 0 0 66 66 L66 -19.8" fill="none" stroke="#2b3a4a" stroke-width="1.8" stroke-linejoin="round"/>
<ellipse cx="0" cy="-19.8" rx="66" ry="15.8" fill="none" stroke="#c98797" stroke-width="4"/>
<ellipse cx="0" cy="-19.8" rx="66" ry="15.8" fill="none" stroke="#2b3a4a" stroke-width="1"/>
<line x1="-66" y1="-19.8" x2="-66" y2="-53.6" stroke="#5b6b7a" stroke-width="1" stroke-dasharray="3 3"/>
<line x1="66" y1="-19.8" x2="66" y2="-53.6" stroke="#5b6b7a" stroke-width="1" stroke-dasharray="3 3"/>
<line x1="-59" y1="-49.6" x2="59" y2="-49.6" stroke="#2b3a4a" stroke-width="1.4"/>
<polygon points="-66,-49.6 -58,-53.1 -58,-46.1" fill="#2b3a4a" stroke="none" stroke-width="0" stroke-linejoin="round"/>
<polygon points="66,-49.6 58,-53.1 58,-46.1" fill="#2b3a4a" stroke="none" stroke-width="0" stroke-linejoin="round"/>
<text x="0" y="-56.6" font-size="14" text-anchor="middle" fill="#1d2733">40 cm</text>
<line x1="66" y1="0" x2="90" y2="0" stroke="#5b6b7a" stroke-width="1" stroke-dasharray="3 3"/>
<line x1="66" y1="66" x2="90" y2="66" stroke="#5b6b7a" stroke-width="1" stroke-dasharray="3 3"/>
<line x1="86" y1="7" x2="86" y2="59" stroke="#2b3a4a" stroke-width="1.4"/>
<polygon points="86,0 82.5,8 89.5,8" fill="#2b3a4a" stroke="none" stroke-width="0" stroke-linejoin="round"/>
<polygon points="86,66 82.5,58 89.5,58" fill="#2b3a4a" stroke="none" stroke-width="0" stroke-linejoin="round"/>
<text x="94" y="38" font-size="14" text-anchor="start" fill="#1d2733">20 cm</text>
</svg>
:::

::: handskrift
typ: ma1a-cylinder
variant: frisor
:::

::: textlosning
En kubikdecimeter är en liter. Därför skriver vi måtten i decimeter först. Diametern är 4 dm. Vattendjupet är 2 dm.

Radien är hälften av diametern:

$$ r = \dfrac{4}{2} = 2 $$

Vi sätter in radien och höjden i formeln:

$$ V = \pi \cdot r^2 \cdot h = \pi \cdot 2^2 \cdot 2 \approx 25{,}13 $$

**Svar:** Det behövs cirka 25 liter.
:::
:::

::: variant handel
**En butik ställer fram läsk i en rund kyltunna med is. Tunnan är 40 cm i diameter och 50 cm hög invändigt.<br>Hur många liter rymmer tunnan? Avrunda till hela liter.**

::: figur
<svg viewBox="-69.6 -49.9 201.2 209.8" width="292" height="304" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, sans-serif" role="img" aria-label="En butik ställer fram läsk i en rund kyltunna med is. Tunnan är 40 cm i diameter och 50 cm hög invändigt.">
<ellipse cx="0" cy="130.5" rx="65.6" ry="16.9" fill="#e2e5e8" stroke="none" stroke-width="0"/>
<path d="M-49.6 0 L-49.6 124 A49.6 11.9 0 0 0 49.6 124 L49.6 0 Z" fill="#c94f4a" stroke="#2b3a4a" stroke-width="1.8" stroke-linejoin="round"/>
<path d="M-49.6 42.2 A49.6 11.9 0 0 0 49.6 42.2 L49.6 79.4 A49.6 11.9 0 0 1 -49.6 79.4 Z" fill="#f7efe6" stroke="#2b3a4a" stroke-width="1" stroke-linejoin="round"/>
<path d="M-35.7 11.9 L-35.7 128.9 L-24.8 130.8 L-24.8 13.7 Z" fill="#ffffff" fill-opacity="0.25"/>
<ellipse cx="0" cy="0" rx="49.6" ry="11.9" fill="#e9eef2" stroke="#2b3a4a" stroke-width="1.8"/>
<ellipse cx="0" cy="0" rx="44.6" ry="10" fill="#dcebf6" stroke="#5b95c4" stroke-width="1.2"/>
<ellipse cx="-28" cy="-1" rx="7" ry="3" fill="#7fb069" stroke="#2b3a4a" stroke-width="1.2"/>
<ellipse cx="-8" cy="-8" rx="7" ry="3" fill="#f4c95d" stroke="#2b3a4a" stroke-width="1.2"/>
<ellipse cx="12" cy="1" rx="7" ry="3" fill="#e58a4e" stroke="#2b3a4a" stroke-width="1.2"/>
<ellipse cx="31" cy="-5" rx="7" ry="3" fill="#7eaad0" stroke="#2b3a4a" stroke-width="1.2"/>
<line x1="-49.6" y1="0" x2="-49.6" y2="-29.9" stroke="#5b6b7a" stroke-width="1" stroke-dasharray="3 3"/>
<line x1="49.6" y1="0" x2="49.6" y2="-29.9" stroke="#5b6b7a" stroke-width="1" stroke-dasharray="3 3"/>
<line x1="-42.6" y1="-25.9" x2="42.6" y2="-25.9" stroke="#2b3a4a" stroke-width="1.4"/>
<polygon points="-49.6,-25.9 -41.6,-29.4 -41.6,-22.4" fill="#2b3a4a" stroke="none" stroke-width="0" stroke-linejoin="round"/>
<polygon points="49.6,-25.9 41.6,-29.4 41.6,-22.4" fill="#2b3a4a" stroke="none" stroke-width="0" stroke-linejoin="round"/>
<text x="0" y="-32.9" font-size="14" text-anchor="middle" fill="#1d2733">40 cm</text>
<line x1="49.6" y1="0" x2="73.6" y2="0" stroke="#5b6b7a" stroke-width="1" stroke-dasharray="3 3"/>
<line x1="49.6" y1="124" x2="73.6" y2="124" stroke="#5b6b7a" stroke-width="1" stroke-dasharray="3 3"/>
<line x1="69.6" y1="7" x2="69.6" y2="117" stroke="#2b3a4a" stroke-width="1.4"/>
<polygon points="69.6,0 66.1,8 73.1,8" fill="#2b3a4a" stroke="none" stroke-width="0" stroke-linejoin="round"/>
<polygon points="69.6,124 66.1,116 73.1,116" fill="#2b3a4a" stroke="none" stroke-width="0" stroke-linejoin="round"/>
<text x="77.6" y="67" font-size="14" text-anchor="start" fill="#1d2733">50 cm</text>
</svg>
:::

::: handskrift
typ: ma1a-cylinder
variant: handel
:::

::: textlosning
En kubikdecimeter är en liter. Därför skriver vi måtten i decimeter först. Diametern är 4 dm. Höjden är 5 dm.

Radien är hälften av diametern:

$$ r = \dfrac{4}{2} = 2 $$

Vi sätter in radien och höjden i formeln:

$$ V = \pi \cdot r^2 \cdot h = \pi \cdot 2^2 \cdot 5 \approx 62{,}83 $$

**Svar:** Tunnan rymmer cirka 63 liter.
:::
:::

::: variant hotell
**Ett hotell har en rund badtunna som är 160 cm i diameter invändigt. Vattnet ska vara 70 cm djupt.<br>Hur många liter vatten behövs? Avrunda till hela liter.**

::: figur
<svg viewBox="-86 -53.8 234 151.4" width="300" height="194" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, sans-serif" role="img" aria-label="Ett hotell har en rund badtunna som är 160 cm i diameter invändigt. Vattnet ska vara 70 cm djupt.">
<ellipse cx="0" cy="66.5" rx="82" ry="20.8" fill="#dbe7cb" stroke="none" stroke-width="0"/>
<path d="M-66 0 L-66 57.8 A66 15.8 0 0 0 66 57.8 L66 0 Z" fill="#c89a6b" stroke="#2b3a4a" stroke-width="1.8" stroke-linejoin="round"/>
<line x1="-63.8" y1="4.1" x2="-63.8" y2="61.8" stroke="#9c7148" stroke-width="1"/>
<line x1="-57.2" y1="7.9" x2="-57.2" y2="65.7" stroke="#9c7148" stroke-width="1"/>
<line x1="-46.7" y1="11.2" x2="-46.7" y2="69" stroke="#9c7148" stroke-width="1"/>
<line x1="-33" y1="13.7" x2="-33" y2="71.5" stroke="#9c7148" stroke-width="1"/>
<line x1="-17.1" y1="15.3" x2="-17.1" y2="73.1" stroke="#9c7148" stroke-width="1"/>
<line x1="0" y1="15.8" x2="0" y2="73.6" stroke="#9c7148" stroke-width="1"/>
<line x1="17.1" y1="15.3" x2="17.1" y2="73.1" stroke="#9c7148" stroke-width="1"/>
<line x1="33" y1="13.7" x2="33" y2="71.5" stroke="#9c7148" stroke-width="1"/>
<line x1="46.7" y1="11.2" x2="46.7" y2="69" stroke="#9c7148" stroke-width="1"/>
<line x1="57.2" y1="7.9" x2="57.2" y2="65.7" stroke="#9c7148" stroke-width="1"/>
<line x1="63.8" y1="4.1" x2="63.8" y2="61.8" stroke="#9c7148" stroke-width="1"/>
<path d="M-66 6.9 A66 15.8 0 0 0 66 6.9 L66 10.9 A66 15.8 0 0 1 -66 10.9 Z" fill="#6c7681" stroke="#2b3a4a" stroke-width="1" stroke-linejoin="round"/>
<path d="M-66 42.7 A66 15.8 0 0 0 66 42.7 L66 46.7 A66 15.8 0 0 1 -66 46.7 Z" fill="#6c7681" stroke="#2b3a4a" stroke-width="1" stroke-linejoin="round"/>
<ellipse cx="0" cy="0" rx="66" ry="15.8" fill="#dcb68b" stroke="#2b3a4a" stroke-width="1.8"/>
<ellipse cx="0" cy="1" rx="59.4" ry="13.3" fill="#a9d0f0" stroke="#5b95c4" stroke-width="1.2"/>
<line x1="-66" y1="0" x2="-66" y2="-33.8" stroke="#5b6b7a" stroke-width="1" stroke-dasharray="3 3"/>
<line x1="66" y1="0" x2="66" y2="-33.8" stroke="#5b6b7a" stroke-width="1" stroke-dasharray="3 3"/>
<line x1="-59" y1="-29.8" x2="59" y2="-29.8" stroke="#2b3a4a" stroke-width="1.4"/>
<polygon points="-66,-29.8 -58,-33.3 -58,-26.3" fill="#2b3a4a" stroke="none" stroke-width="0" stroke-linejoin="round"/>
<polygon points="66,-29.8 58,-33.3 58,-26.3" fill="#2b3a4a" stroke="none" stroke-width="0" stroke-linejoin="round"/>
<text x="0" y="-36.8" font-size="14" text-anchor="middle" fill="#1d2733">160 cm</text>
<line x1="66" y1="0" x2="90" y2="0" stroke="#5b6b7a" stroke-width="1" stroke-dasharray="3 3"/>
<line x1="66" y1="57.8" x2="90" y2="57.8" stroke="#5b6b7a" stroke-width="1" stroke-dasharray="3 3"/>
<line x1="86" y1="7" x2="86" y2="50.8" stroke="#2b3a4a" stroke-width="1.4"/>
<polygon points="86,0 82.5,8 89.5,8" fill="#2b3a4a" stroke="none" stroke-width="0" stroke-linejoin="round"/>
<polygon points="86,57.8 82.5,49.8 89.5,49.8" fill="#2b3a4a" stroke="none" stroke-width="0" stroke-linejoin="round"/>
<text x="94" y="33.9" font-size="14" text-anchor="start" fill="#1d2733">70 cm</text>
</svg>
:::

::: handskrift
typ: ma1a-cylinder
variant: hotell
:::

::: textlosning
En kubikdecimeter är en liter. Därför skriver vi måtten i decimeter först. Diametern är 16 dm. Vattendjupet är 7 dm.

Radien är hälften av diametern:

$$ r = \dfrac{16}{2} = 8 $$

Vi sätter in radien och höjden i formeln:

$$ V = \pi \cdot r^2 \cdot h = \pi \cdot 8^2 \cdot 7 \approx 1\,407{,}43 $$

**Svar:** Det behövs cirka 1 407 liter.
:::
:::

::: variant industri
**I en fabrik blandas lim i en cylinderformad tank. Tanken är 100 cm i diameter och 120 cm hög invändigt.<br>Hur många liter rymmer tanken? Avrunda till hela liter.**

::: figur
<svg viewBox="-71.7 -50.4 205.3 210.8" width="298" height="306" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, sans-serif" role="img" aria-label="I en fabrik blandas lim i en cylinderformad tank. Tanken är 100 cm i diameter och 120 cm hög invändigt.">
<rect x="-40.2" y="130.2" width="8" height="22.2" fill="#8b96a1" stroke="#2b3a4a" stroke-width="1.2"/>
<rect x="32.2" y="130.2" width="8" height="22.2" fill="#8b96a1" stroke="#2b3a4a" stroke-width="1.2"/>
<rect x="-4" y="134.4" width="8" height="18" fill="#8b96a1" stroke="#2b3a4a" stroke-width="1.2"/>
<path d="M-51.7 0 L-51.7 124 A51.7 12.4 0 0 0 51.7 124 L51.7 0 Z" fill="#cdd5dc" stroke="#2b3a4a" stroke-width="1.8" stroke-linejoin="round"/>
<path d="M-37.2 12.3 L-37.2 129.2 L-25.8 131.2 L-25.8 14.2 Z" fill="#ffffff" fill-opacity="0.6"/>
<ellipse cx="0" cy="0" rx="51.7" ry="12.4" fill="#e4e9ed" stroke="#2b3a4a" stroke-width="1.8"/>
<line x1="0" y1="-14" x2="0" y2="0" stroke="#2b3a4a" stroke-width="4"/>
<rect x="-10" y="-24" width="20" height="13" rx="2" fill="#5b95c4" stroke="#2b3a4a" stroke-width="1.2"/>
<line x1="-51.7" y1="0" x2="-51.7" y2="-30.4" stroke="#5b6b7a" stroke-width="1" stroke-dasharray="3 3"/>
<line x1="51.7" y1="0" x2="51.7" y2="-30.4" stroke="#5b6b7a" stroke-width="1" stroke-dasharray="3 3"/>
<line x1="-44.7" y1="-26.4" x2="44.7" y2="-26.4" stroke="#2b3a4a" stroke-width="1.4"/>
<polygon points="-51.7,-26.4 -43.7,-29.9 -43.7,-22.9" fill="#2b3a4a" stroke="none" stroke-width="0" stroke-linejoin="round"/>
<polygon points="51.7,-26.4 43.7,-29.9 43.7,-22.9" fill="#2b3a4a" stroke="none" stroke-width="0" stroke-linejoin="round"/>
<text x="0" y="-33.4" font-size="14" text-anchor="middle" fill="#1d2733">100 cm</text>
<line x1="51.7" y1="0" x2="75.7" y2="0" stroke="#5b6b7a" stroke-width="1" stroke-dasharray="3 3"/>
<line x1="51.7" y1="124" x2="75.7" y2="124" stroke="#5b6b7a" stroke-width="1" stroke-dasharray="3 3"/>
<line x1="71.7" y1="7" x2="71.7" y2="117" stroke="#2b3a4a" stroke-width="1.4"/>
<polygon points="71.7,0 68.2,8 75.2,8" fill="#2b3a4a" stroke="none" stroke-width="0" stroke-linejoin="round"/>
<polygon points="71.7,124 68.2,116 75.2,116" fill="#2b3a4a" stroke="none" stroke-width="0" stroke-linejoin="round"/>
<text x="79.7" y="67" font-size="14" text-anchor="start" fill="#1d2733">120 cm</text>
</svg>
:::

::: handskrift
typ: ma1a-cylinder
variant: industri
:::

::: textlosning
En kubikdecimeter är en liter. Därför skriver vi måtten i decimeter först. Diametern är 10 dm. Höjden är 12 dm.

Radien är hälften av diametern:

$$ r = \dfrac{10}{2} = 5 $$

Vi sätter in radien och höjden i formeln:

$$ V = \pi \cdot r^2 \cdot h = \pi \cdot 5^2 \cdot 12 \approx 942{,}48 $$

**Svar:** Tanken rymmer cirka 942 liter.
:::
:::

::: variant natur
**Hästarna i en hage dricker ur ett runt vattenkar som är 120 cm i diameter. Vattnet är 50 cm djupt när karet är fyllt.<br>Hur många liter vatten finns i karet? Avrunda till hela liter.**

::: figur
<svg viewBox="-86 -64.8 234 159.7" width="300" height="205" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, sans-serif" role="img" aria-label="Hästarna i en hage dricker ur ett runt vattenkar som är 120 cm i diameter. Vattnet är 50 cm djupt när karet är fyllt.">
<ellipse cx="0" cy="63.7" rx="82" ry="20.8" fill="#cfe0b8" stroke="none" stroke-width="0"/>
<path d="M-66 -11 L-66 55 A66 15.8 0 0 0 66 55 L66 -11 Z" fill="#b9c2c9" stroke="#2b3a4a" stroke-width="1.8" stroke-linejoin="round"/>
<ellipse cx="0" cy="-11" rx="66" ry="15.8" fill="#dfe5ea" stroke="#2b3a4a" stroke-width="1.8"/>
<path d="M-65 0 L-65 55 A65 15.8 0 0 0 65 55 L65 0 Z" fill="#a9d0f0" stroke="none" stroke-width="0" stroke-linejoin="round"/>
<ellipse cx="0" cy="0" rx="65" ry="15.8" fill="#cfe4f7" stroke="#5b95c4" stroke-width="1.2"/>
<path d="M-66 -11 L-66 55 A66 15.8 0 0 0 66 55 L66 -11" fill="none" stroke="#2b3a4a" stroke-width="1.8" stroke-linejoin="round"/>
<ellipse cx="0" cy="-11" rx="66" ry="15.8" fill="none" stroke="#8b96a1" stroke-width="4"/>
<ellipse cx="0" cy="-11" rx="66" ry="15.8" fill="none" stroke="#2b3a4a" stroke-width="1"/>
<path d="M-78 67.7 l3 -11 l3 11 l3 -8 l3 8" fill="none" stroke="#6d9a4f" stroke-width="1.6" stroke-linejoin="round"/>
<line x1="-66" y1="-11" x2="-66" y2="-44.8" stroke="#5b6b7a" stroke-width="1" stroke-dasharray="3 3"/>
<line x1="66" y1="-11" x2="66" y2="-44.8" stroke="#5b6b7a" stroke-width="1" stroke-dasharray="3 3"/>
<line x1="-59" y1="-40.8" x2="59" y2="-40.8" stroke="#2b3a4a" stroke-width="1.4"/>
<polygon points="-66,-40.8 -58,-44.3 -58,-37.3" fill="#2b3a4a" stroke="none" stroke-width="0" stroke-linejoin="round"/>
<polygon points="66,-40.8 58,-44.3 58,-37.3" fill="#2b3a4a" stroke="none" stroke-width="0" stroke-linejoin="round"/>
<text x="0" y="-47.8" font-size="14" text-anchor="middle" fill="#1d2733">120 cm</text>
<line x1="66" y1="0" x2="90" y2="0" stroke="#5b6b7a" stroke-width="1" stroke-dasharray="3 3"/>
<line x1="66" y1="55" x2="90" y2="55" stroke="#5b6b7a" stroke-width="1" stroke-dasharray="3 3"/>
<line x1="86" y1="7" x2="86" y2="48" stroke="#2b3a4a" stroke-width="1.4"/>
<polygon points="86,0 82.5,8 89.5,8" fill="#2b3a4a" stroke="none" stroke-width="0" stroke-linejoin="round"/>
<polygon points="86,55 82.5,47 89.5,47" fill="#2b3a4a" stroke="none" stroke-width="0" stroke-linejoin="round"/>
<text x="94" y="32.5" font-size="14" text-anchor="start" fill="#1d2733">50 cm</text>
</svg>
:::

::: handskrift
typ: ma1a-cylinder
variant: natur
:::

::: textlosning
En kubikdecimeter är en liter. Därför skriver vi måtten i decimeter först. Diametern är 12 dm. Vattendjupet är 5 dm.

Radien är hälften av diametern:

$$ r = \dfrac{12}{2} = 6 $$

Vi sätter in radien och höjden i formeln:

$$ V = \pi \cdot r^2 \cdot h = \pi \cdot 6^2 \cdot 5 \approx 565{,}49 $$

**Svar:** Det finns cirka 565 liter.
:::
:::

::: variant restaurang
**En stor gryta i ett restaurangkök är 40 cm i diameter och 40 cm hög invändigt.<br>Hur många liter rymmer grytan? Avrunda till hela liter.**

::: figur
<svg viewBox="-82 -52.9 239 215.8" width="300" height="271" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, sans-serif" role="img" aria-label="En stor gryta i ett restaurangkök är 40 cm i diameter och 40 cm hög invändigt.">
<path d="M-62 24.8 h-11 v14 h11" fill="none" stroke="#2b3a4a" stroke-width="4" stroke-linejoin="round"/>
<path d="M62 24.8 h11 v14 h-11" fill="none" stroke="#2b3a4a" stroke-width="4" stroke-linejoin="round"/>
<path d="M-62 0 L-62 124 A62 14.9 0 0 0 62 124 L62 0 Z" fill="#cdd5dc" stroke="#2b3a4a" stroke-width="1.8" stroke-linejoin="round"/>
<path d="M-44.6 14.2 L-44.6 130.8 L-31 133.2 L-31 16.4 Z" fill="#ffffff" fill-opacity="0.6"/>
<ellipse cx="0" cy="0" rx="62" ry="14.9" fill="#e9edf0" stroke="#2b3a4a" stroke-width="1.8"/>
<ellipse cx="0" cy="0" rx="57" ry="12.8" fill="#eef2f5" stroke="#8b96a1" stroke-width="1.2"/>
<line x1="-62" y1="0" x2="-62" y2="-32.9" stroke="#5b6b7a" stroke-width="1" stroke-dasharray="3 3"/>
<line x1="62" y1="0" x2="62" y2="-32.9" stroke="#5b6b7a" stroke-width="1" stroke-dasharray="3 3"/>
<line x1="-55" y1="-28.9" x2="55" y2="-28.9" stroke="#2b3a4a" stroke-width="1.4"/>
<polygon points="-62,-28.9 -54,-32.4 -54,-25.4" fill="#2b3a4a" stroke="none" stroke-width="0" stroke-linejoin="round"/>
<polygon points="62,-28.9 54,-32.4 54,-25.4" fill="#2b3a4a" stroke="none" stroke-width="0" stroke-linejoin="round"/>
<text x="0" y="-35.9" font-size="14" text-anchor="middle" fill="#1d2733">40 cm</text>
<line x1="62" y1="0" x2="99" y2="0" stroke="#5b6b7a" stroke-width="1" stroke-dasharray="3 3"/>
<line x1="62" y1="124" x2="99" y2="124" stroke="#5b6b7a" stroke-width="1" stroke-dasharray="3 3"/>
<line x1="95" y1="7" x2="95" y2="117" stroke="#2b3a4a" stroke-width="1.4"/>
<polygon points="95,0 91.5,8 98.5,8" fill="#2b3a4a" stroke="none" stroke-width="0" stroke-linejoin="round"/>
<polygon points="95,124 91.5,116 98.5,116" fill="#2b3a4a" stroke="none" stroke-width="0" stroke-linejoin="round"/>
<text x="103" y="67" font-size="14" text-anchor="start" fill="#1d2733">40 cm</text>
</svg>
:::

::: handskrift
typ: ma1a-cylinder
variant: restaurang
:::

::: textlosning
En kubikdecimeter är en liter. Därför skriver vi måtten i decimeter först. Diametern är 4 dm. Höjden är 4 dm.

Radien är hälften av diametern:

$$ r = \dfrac{4}{2} = 2 $$

Vi sätter in radien och höjden i formeln:

$$ V = \pi \cdot r^2 \cdot h = \pi \cdot 2^2 \cdot 4 \approx 50{,}27 $$

**Svar:** Grytan rymmer cirka 50 liter.
:::
:::

::: variant vvs
**En ackumulatortank lagrar varmvatten till elementen i ett hus. Tanken är 80 cm i diameter och 150 cm hög invändigt.<br>Hur många liter rymmer tanken? Avrunda till hela liter.**

::: figur
<svg viewBox="-53.1 -45.9 168.1 201.9" width="244" height="293" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, sans-serif" role="img" aria-label="En ackumulatortank lagrar varmvatten till elementen i ett hus. Tanken är 80 cm i diameter och 150 cm hög invändigt.">
<rect x="-49.1" y="18.6" width="17" height="7" fill="#c94f4a" stroke="#2b3a4a" stroke-width="1.2"/>
<rect x="-49.1" y="99.2" width="17" height="7" fill="#5b95c4" stroke="#2b3a4a" stroke-width="1.2"/>
<ellipse cx="0" cy="128.4" rx="49.1" ry="12.9" fill="#e2e5e8" stroke="none" stroke-width="0"/>
<path d="M-33.1 0 L-33.1 124 A33.1 7.9 0 0 0 33.1 124 L33.1 0 Z" fill="#5b6b7a" stroke="#2b3a4a" stroke-width="1.8" stroke-linejoin="round"/>
<path d="M-23.8 9 L-23.8 126.2 L-16.5 127.5 L-16.5 10.1 Z" fill="#ffffff" fill-opacity="0.2"/>
<ellipse cx="0" cy="0" rx="33.1" ry="7.9" fill="#8b96a1" stroke="#2b3a4a" stroke-width="1.8"/>
<circle cx="0" cy="37.2" r="8" fill="#ffffff" stroke="#2b3a4a" stroke-width="1.4"/>
<line x1="0" y1="37.2" x2="4" y2="32.2" stroke="#c94f4a" stroke-width="1.6"/>
<line x1="-33.1" y1="0" x2="-33.1" y2="-25.9" stroke="#5b6b7a" stroke-width="1" stroke-dasharray="3 3"/>
<line x1="33.1" y1="0" x2="33.1" y2="-25.9" stroke="#5b6b7a" stroke-width="1" stroke-dasharray="3 3"/>
<line x1="-26.1" y1="-21.9" x2="26.1" y2="-21.9" stroke="#2b3a4a" stroke-width="1.4"/>
<polygon points="-33.1,-21.9 -25.1,-25.4 -25.1,-18.4" fill="#2b3a4a" stroke="none" stroke-width="0" stroke-linejoin="round"/>
<polygon points="33.1,-21.9 25.1,-25.4 25.1,-18.4" fill="#2b3a4a" stroke="none" stroke-width="0" stroke-linejoin="round"/>
<text x="0" y="-28.9" font-size="14" text-anchor="middle" fill="#1d2733">80 cm</text>
<line x1="33.1" y1="0" x2="57.1" y2="0" stroke="#5b6b7a" stroke-width="1" stroke-dasharray="3 3"/>
<line x1="33.1" y1="124" x2="57.1" y2="124" stroke="#5b6b7a" stroke-width="1" stroke-dasharray="3 3"/>
<line x1="53.1" y1="7" x2="53.1" y2="117" stroke="#2b3a4a" stroke-width="1.4"/>
<polygon points="53.1,0 49.6,8 56.6,8" fill="#2b3a4a" stroke="none" stroke-width="0" stroke-linejoin="round"/>
<polygon points="53.1,124 49.6,116 56.6,116" fill="#2b3a4a" stroke="none" stroke-width="0" stroke-linejoin="round"/>
<text x="61.1" y="67" font-size="14" text-anchor="start" fill="#1d2733">150 cm</text>
</svg>
:::

::: handskrift
typ: ma1a-cylinder
variant: vvs
:::

::: textlosning
En kubikdecimeter är en liter. Därför skriver vi måtten i decimeter först. Diametern är 8 dm. Höjden är 15 dm.

Radien är hälften av diametern:

$$ r = \dfrac{8}{2} = 4 $$

Vi sätter in radien och höjden i formeln:

$$ V = \pi \cdot r^2 \cdot h = \pi \cdot 4^2 \cdot 15 \approx 753{,}98 $$

**Svar:** Tanken rymmer cirka 754 liter.
:::
:::

::: variant vard
**På en vårdavdelning samlas smutstvätt i en rund behållare. Den är 40 cm i diameter och 70 cm hög invändigt.<br>Hur många liter rymmer behållaren? Avrunda till hela liter.**

::: figur
<svg viewBox="-55.4 -46.5 172.9 203" width="251" height="294" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, sans-serif" role="img" aria-label="På en vårdavdelning samlas smutstvätt i en rund behållare. Den är 40 cm i diameter och 70 cm hög invändigt.">
<circle cx="-21.3" cy="137.2" r="5" fill="#2b3a4a"/>
<circle cx="0" cy="138.5" r="5" fill="#2b3a4a"/>
<circle cx="21.3" cy="137.2" r="5" fill="#2b3a4a"/>
<path d="M-35.4 0 L-35.4 124 A35.4 8.5 0 0 0 35.4 124 L35.4 0 Z" fill="#dfe9ee" stroke="#2b3a4a" stroke-width="1.8" stroke-linejoin="round"/>
<path d="M-35.4 31 A35.4 8.5 0 0 0 35.4 31 L35.4 43 A35.4 8.5 0 0 1 -35.4 43 Z" fill="#5b95c4" stroke="#2b3a4a" stroke-width="1" stroke-linejoin="round"/>
<path d="M-25.5 9.4 L-25.5 126.6 L-17.7 128 L-17.7 10.7 Z" fill="#ffffff" fill-opacity="0.6"/>
<ellipse cx="0" cy="0" rx="35.4" ry="8.5" fill="#b9ccd6" stroke="#2b3a4a" stroke-width="1.8"/>
<path d="M-24.8 2 q8 -12 18 -5 q12 -10 20 0 q9 -6 11.6 4" fill="#ffffff" stroke="#2b3a4a" stroke-width="1.2" stroke-linejoin="round"/>
<line x1="-35.4" y1="0" x2="-35.4" y2="-26.5" stroke="#5b6b7a" stroke-width="1" stroke-dasharray="3 3"/>
<line x1="35.4" y1="0" x2="35.4" y2="-26.5" stroke="#5b6b7a" stroke-width="1" stroke-dasharray="3 3"/>
<line x1="-28.4" y1="-22.5" x2="28.4" y2="-22.5" stroke="#2b3a4a" stroke-width="1.4"/>
<polygon points="-35.4,-22.5 -27.4,-26 -27.4,-19" fill="#2b3a4a" stroke="none" stroke-width="0" stroke-linejoin="round"/>
<polygon points="35.4,-22.5 27.4,-26 27.4,-19" fill="#2b3a4a" stroke="none" stroke-width="0" stroke-linejoin="round"/>
<text x="0" y="-29.5" font-size="14" text-anchor="middle" fill="#1d2733">40 cm</text>
<line x1="35.4" y1="0" x2="59.4" y2="0" stroke="#5b6b7a" stroke-width="1" stroke-dasharray="3 3"/>
<line x1="35.4" y1="124" x2="59.4" y2="124" stroke="#5b6b7a" stroke-width="1" stroke-dasharray="3 3"/>
<line x1="55.4" y1="7" x2="55.4" y2="117" stroke="#2b3a4a" stroke-width="1.4"/>
<polygon points="55.4,0 51.9,8 58.9,8" fill="#2b3a4a" stroke="none" stroke-width="0" stroke-linejoin="round"/>
<polygon points="55.4,124 51.9,116 58.9,116" fill="#2b3a4a" stroke="none" stroke-width="0" stroke-linejoin="round"/>
<text x="63.4" y="67" font-size="14" text-anchor="start" fill="#1d2733">70 cm</text>
</svg>
:::

::: handskrift
typ: ma1a-cylinder
variant: vard
:::

::: textlosning
En kubikdecimeter är en liter. Därför skriver vi måtten i decimeter först. Diametern är 4 dm. Höjden är 7 dm.

Radien är hälften av diametern:

$$ r = \dfrac{4}{2} = 2 $$

Vi sätter in radien och höjden i formeln:

$$ V = \pi \cdot r^2 \cdot h = \pi \cdot 2^2 \cdot 7 \approx 87{,}96 $$

**Svar:** Behållaren rymmer cirka 88 liter.
:::
:::
:::

Ibland är volymen känd, men höjden är okänd. Sätt då in det du vet i formeln och
lös ekvationen.

::: exempel "Exempel 2 — När volymen är känd (Mellan)"
hjälpmedel: räknare
**Figuren visar ett rätblock och en cylinder. Volymerna står i figuren.<br>a) Hur högt är rätblocket?<br>b) Hur hög är cylindern? Avrunda till en decimal.**

::: figur
<svg viewBox="-38 -36 220 300" width="275" height="375" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, sans-serif" role="img" aria-label="I a: ett rätblock med längden 5 dm, bredden 4 dm och okänd höjd h. Det rymmer 60 liter. I b: en cylinder med radien 2 dm och okänd höjd h. Den rymmer 90 liter.">
<text x="-34" y="-18" font-size="14" text-anchor="start" fill="#1d2733">a)</text>
<polygon points="0,0 40.8,-28.6 125.8,-28.6 85,0" fill="#e3eefa" stroke="#2b3a4a" stroke-width="1.8" stroke-linejoin="round"/>
<polygon points="0,0 85,0 85,51 0,51" fill="#a9d0f0" stroke="#2b3a4a" stroke-width="1.8" stroke-linejoin="round"/>
<polygon points="85,0 125.8,-28.6 125.8,22.4 85,51" fill="#8dbde6" stroke="#2b3a4a" stroke-width="1.8" stroke-linejoin="round"/>
<text x="42.5" y="69" font-size="14" text-anchor="middle" fill="#1d2733">5 dm</text>
<text x="113.4" y="51.7" font-size="14" text-anchor="start" fill="#1d2733">4 dm</text>
<text x="-8" y="30.5" font-size="14" text-anchor="end" fill="#1d2733"><tspan font-style="italic">h</tspan></text>
<text x="42.5" y="30.5" font-size="14" text-anchor="middle" fill="#1d2733">60 liter</text>
<text x="-34" y="114" font-size="14" text-anchor="start" fill="#1d2733">b)</text>
<path d="M26 122 L26 243.7 A34 8.5 0 0 0 94 243.7 L94 122 Z" fill="#a9d0f0" stroke="#2b3a4a" stroke-width="1.8" stroke-linejoin="round"/>
<ellipse cx="60" cy="122" rx="34" ry="8.5" fill="#e3eefa" stroke="#2b3a4a" stroke-width="1.8"/>
<line x1="60" y1="122" x2="94" y2="122" stroke="#2b3a4a" stroke-width="1.4"/>
<circle cx="60" cy="122" r="2.4" fill="#2b3a4a"/>
<line x1="77" y1="120" x2="106" y2="108" stroke="#5b6b7a" stroke-width="1"/>
<text x="110" y="110" font-size="14" text-anchor="start" fill="#1d2733">2 dm</text>
<text x="102" y="187.9" font-size="14" text-anchor="start" fill="#1d2733"><tspan font-style="italic">h</tspan></text>
<text x="60" y="187.9" font-size="14" text-anchor="middle" fill="#1d2733">90 liter</text>
</svg>
:::

::: handskrift
typ: ma1a-kandvolym
:::

::: textlosning
**a)** 60 liter är $60\ \mathrm{dm}^3$. Längden gånger bredden gånger höjden är lika med volymen:

$$ 5 \cdot 4 \cdot h = 60 $$

$$ 20 \cdot h = 60 $$

Vi dividerar båda led med 20:

$$ \dfrac{20 \cdot h}{\mathbf{20}} = \dfrac{60}{\mathbf{20}} $$

$$ h = 3 $$

**Svar:** 3 dm

**b)** 90 liter är $90\ \mathrm{dm}^3$. Vi sätter in volymen och radien i formeln:

$$ \pi \cdot 2^2 \cdot h = 90 $$

$$ \pi \cdot 4 \cdot h = 90 $$

Vi dividerar båda led med $\pi \cdot 4$:

$$ \dfrac{\pi \cdot 4 \cdot h}{\boldsymbol{\pi \cdot 4}} = \dfrac{90}{\boldsymbol{\pi \cdot 4}} $$

$$ h = \dfrac{90}{\pi \cdot 4} \approx 7{,}16 $$

På räknaren måste hela nämnaren stå i parentes: $90 / (\pi \cdot 4)$.

**Svar:** Cirka 7,2 dm
:::
:::

## Volym av kon och klot

En **kon** har en rund botten och en spets, som en strut eller en sandhög. Ett
**klot** är runt åt alla håll, som en boll.

::: figur
<svg viewBox="-52 -18 300 162" width="405" height="219" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, sans-serif" role="img" aria-label="En kon med radien r och höjden h. Den står i en streckad cylinder med samma radie och höjd. Bredvid ett klot med radien r.">
<path d="M-44 0 L-44 92 M44 0 L44 92" fill="none" stroke="#8b96a1" stroke-width="1.2" stroke-linejoin="round" stroke-dasharray="4 3"/>
<ellipse cx="0" cy="0" rx="44" ry="11" fill="none" stroke="#8b96a1" stroke-width="1.2" stroke-dasharray="4 3"/>
<path d="M-44 92 L0 0 L44 92 A44 11 0 0 1 -44 92 Z" fill="#e3eefa" stroke="#2b3a4a" stroke-width="1.8" stroke-linejoin="round"/>
<path d="M-44 92 A44 11 0 0 1 44 92" fill="none" stroke="#2b3a4a" stroke-width="1.2" stroke-linejoin="round" stroke-dasharray="4 3"/>
<line x1="0" y1="0" x2="0" y2="92" stroke="#2b3a4a" stroke-width="1.4" stroke-dasharray="4 3"/>
<line x1="0" y1="92" x2="44" y2="92" stroke="#2b3a4a" stroke-width="1.4"/>
<circle cx="0" cy="92" r="2.4" fill="#2b3a4a"/>
<text x="-6" y="66.2" font-size="14" text-anchor="end" fill="#1d2733"><tspan font-style="italic">h</tspan></text>
<text x="22" y="116" font-size="14" text-anchor="middle" fill="#1d2733"><tspan font-style="italic">r</tspan></text>
<circle cx="190" cy="48" r="50" fill="#e3eefa" stroke="#2b3a4a" stroke-width="1.8"/>
<ellipse cx="190" cy="48" rx="50" ry="13" fill="none" stroke="#2b3a4a" stroke-width="1.2" stroke-dasharray="4 3"/>
<line x1="190" y1="48" x2="228.2" y2="15.8" stroke="#2b3a4a" stroke-width="1.4"/>
<circle cx="190" cy="48" r="2.4" fill="#2b3a4a"/>
<text x="200" y="26" font-size="14" text-anchor="middle" fill="#1d2733"><tspan font-style="italic">r</tspan></text>
<text x="0" y="136" font-size="14" text-anchor="middle" fill="#1d2733">Kon</text>
<text x="190" y="136" font-size="14" text-anchor="middle" fill="#1d2733">Klot</text>
</svg>

Konen har samma radie och höjd som den streckade cylindern. Den rymmer en tredjedel så mycket.
:::

En kon rymmer precis en tredjedel av en cylinder med samma radie och höjd. Därför
delar vi med 3 i formeln för konen.

::: formel "Volym av kon och klot"
$$ V_{\text{kon}} = \dfrac{\pi \cdot r^2 \cdot h}{3} \qquad V_{\text{klot}} = \dfrac{4 \cdot \pi \cdot r^3}{3} $$

- $V$ = volym
- $r$ = radie
- $h$ = höjd
:::

I formeln för klotet betyder $r^3$ detsamma som $r \cdot r \cdot r$.

::: exempel "Exempel 3 — Sandhögen och bollen (Mellan)"
hjälpmedel: räknare
**Avrunda svaren till en decimal.<br>a) En sandhög har formen av en kon. Hur många kubikmeter sand är det?<br>b) Hur många liter luft rymmer bollen?**

::: figur
<svg viewBox="-6 -8 236 252" width="307" height="328" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, sans-serif" role="img" aria-label="I a: en konformad sandhög med diametern 4 meter och höjden 1,5 meter. I b: en boll med radien 11 centimeter.">
<text x="0" y="6" font-size="14" text-anchor="start" fill="#1d2733">a)</text>
<ellipse cx="74" cy="65" rx="84" ry="18" fill="#dbe7cb" stroke="none" stroke-width="0"/>
<path d="M6 62 L74 11 L142 62 A68 13 0 0 1 6 62 Z" fill="#e6c88f" stroke="#2b3a4a" stroke-width="1.8" stroke-linejoin="round"/>
<path d="M74 11 L142 62 A68 13 0 0 1 86 75 Z" fill="#cfab69" fill-opacity="0.55"/>
<circle cx="54" cy="54" r="1.2" fill="#a5813f"/>
<circle cx="40" cy="66" r="1.2" fill="#a5813f"/>
<circle cx="66" cy="66" r="1.2" fill="#a5813f"/>
<circle cx="82" cy="48" r="1.2" fill="#a5813f"/>
<circle cx="96" cy="64" r="1.2" fill="#a5813f"/>
<circle cx="60" cy="40" r="1.2" fill="#a5813f"/>
<circle cx="110" cy="67" r="1.2" fill="#a5813f"/>
<circle cx="78" cy="32" r="1.2" fill="#a5813f"/>
<line x1="74" y1="11" x2="74" y2="62" stroke="#2b3a4a" stroke-width="1.2" stroke-dasharray="4 3"/>
<line x1="13" y1="102" x2="135" y2="102" stroke="#2b3a4a" stroke-width="1.4"/>
<polygon points="6,102 14,98.5 14,105.5" fill="#2b3a4a" stroke="none" stroke-width="0" stroke-linejoin="round"/>
<polygon points="142,102 134,98.5 134,105.5" fill="#2b3a4a" stroke="none" stroke-width="0" stroke-linejoin="round"/>
<text x="74" y="119" font-size="14" text-anchor="middle" fill="#1d2733">4 m</text>
<line x1="6" y1="62" x2="6" y2="106" stroke="#5b6b7a" stroke-width="1" stroke-dasharray="3 3"/>
<line x1="142" y1="62" x2="142" y2="106" stroke="#5b6b7a" stroke-width="1" stroke-dasharray="3 3"/>
<line x1="164" y1="18" x2="164" y2="55" stroke="#2b3a4a" stroke-width="1.4"/>
<polygon points="164,11 160.5,19 167.5,19" fill="#2b3a4a" stroke="none" stroke-width="0" stroke-linejoin="round"/>
<polygon points="164,62 160.5,54 167.5,54" fill="#2b3a4a" stroke="none" stroke-width="0" stroke-linejoin="round"/>
<text x="172" y="41.5" font-size="14" text-anchor="start" fill="#1d2733">1,5 m</text>
<line x1="74" y1="11" x2="168" y2="11" stroke="#5b6b7a" stroke-width="1" stroke-dasharray="3 3"/>
<line x1="142" y1="62" x2="168" y2="62" stroke="#5b6b7a" stroke-width="1" stroke-dasharray="3 3"/>
<text x="0" y="144" font-size="14" text-anchor="start" fill="#1d2733">b)</text>
<ellipse cx="74" cy="234" rx="39.6" ry="6" fill="#ddd3bf" stroke="none" stroke-width="0"/>
<circle cx="74" cy="190" r="44" fill="#f2a65a" stroke="#2b3a4a" stroke-width="1.8"/>
<path d="M30 190 A44 13 0 0 0 118 190" fill="none" stroke="#9c5f22" stroke-width="1.4" stroke-linejoin="round"/>
<path d="M74 146 A13 44 0 0 0 74 234" fill="none" stroke="#9c5f22" stroke-width="1.4" stroke-linejoin="round"/>
<line x1="74" y1="190" x2="118" y2="190" stroke="#2b3a4a" stroke-width="1.6"/>
<circle cx="74" cy="190" r="2.6" fill="#2b3a4a"/>
<line x1="96" y1="187" x2="132" y2="164" stroke="#5b6b7a" stroke-width="1"/>
<text x="136" y="164" font-size="14" text-anchor="start" fill="#1d2733"><tspan font-style="italic">r</tspan> = 11 cm</text>
</svg>
:::

::: handskrift
typ: ma1a-konklot
:::

::: textlosning
**a)** Diametern är 4 m. Radien är hälften, alltså 2 m. Vi sätter in radien och höjden i formeln för en kon:

$$ V = \dfrac{\pi \cdot 2^2 \cdot 1{,}5}{3} \approx 6{,}28 $$

**Svar:** Cirka $6{,}3\ \mathrm{m}^3$

**b)** Svaret ska vara i liter, så vi räknar i decimeter. Radien är 11 cm, alltså 1,1 dm. Vi sätter in den i formeln för ett klot:

$$ V = \dfrac{4 \cdot \pi \cdot 1{,}1^3}{3} \approx 5{,}58 $$

**Svar:** Cirka 5,6 liter
:::
:::

## Begränsningsarea

När något ska målas, kläs in eller isoleras är det ytorna som räknas. Räkna ut
arean av varje yta för sig och lägg ihop. Ett rätblock har sex ytor, och de är två
och två lika stora: botten och lock, två långsidor och två kortsidor.

::: exempel "Exempel 4 — Måla en låda (Mellan)"
hjälpmedel: utan
**En trälåda utan lock ska målas på utsidan, även på undersidan.<br>a) Hur många ytor ska målas?<br>b) Hur stor är arean som ska målas?**

::: figur
<svg viewBox="-52 -39.7 230.6 121.7" width="300" height="158" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, sans-serif" role="img" aria-label="En låda utan lock. Den är 60 cm lång, 40 cm bred och 30 cm hög.">
<polygon points="0,0 44.6,-31.7 44.6,0" fill="#a88455" stroke="#2b3a4a" stroke-width="1.8" stroke-linejoin="round"/>
<polygon points="44.6,-31.7 152.6,-31.7 108,0 44.6,0" fill="#c19c6b" stroke="#2b3a4a" stroke-width="1.8" stroke-linejoin="round"/>
<polygon points="0,0 44.6,-31.7 152.6,-31.7 108,0" fill="none" stroke="#2b3a4a" stroke-width="1.8" stroke-linejoin="round"/>
<polygon points="0,0 108,0 108,54 0,54" fill="#ddbb8b" stroke="#2b3a4a" stroke-width="1.8" stroke-linejoin="round"/>
<polygon points="108,0 152.6,-31.7 152.6,22.3 108,54" fill="#cba673" stroke="#2b3a4a" stroke-width="1.8" stroke-linejoin="round"/>
<line x1="0" y1="18" x2="108" y2="18" stroke="#a88455" stroke-width="1"/>
<line x1="108" y1="18" x2="152.6" y2="-13.7" stroke="#a88455" stroke-width="1"/>
<line x1="0" y1="36" x2="108" y2="36" stroke="#a88455" stroke-width="1"/>
<line x1="108" y1="36" x2="152.6" y2="4.3" stroke="#a88455" stroke-width="1"/>
<text x="54" y="73" font-size="14" text-anchor="middle" fill="#1d2733">60 cm</text>
<text x="-7" y="32" font-size="14" text-anchor="end" fill="#1d2733">30 cm</text>
<text x="138.3" y="54.2" font-size="14" text-anchor="start" fill="#1d2733">40 cm</text>
</svg>
:::

::: handskrift
typ: ma1a-lada
:::

::: textlosning
**a)** Ett rätblock har sex ytor. Lådan saknar lock:

$$ 6 - 1 = 5 $$

**Svar:** 5 ytor

**b)** Vi räknar ut botten, de två långsidorna och de två kortsidorna:

$$ \text{Botten:}\quad 60 \cdot 40 = 2\,400 $$

$$ \text{Långsidor:}\quad 2 \cdot 60 \cdot 30 = 3\,600 $$

$$ \text{Kortsidor:}\quad 2 \cdot 40 \cdot 30 = 2\,400 $$

Vi lägger ihop ytorna:

$$ 2\,400 + 3\,600 + 2\,400 = 8\,400 $$

**Svar:** $8\,400\ \mathrm{cm}^2$
:::
:::

En cylinder har tre ytor: botten, lock och den böjda ytan runt om, som kallas
**mantelytan**. Klipp upp mantelytan och platta ut den, så blir den en rektangel.
Rektangeln är lika lång som cirkelns omkrets, $\pi \cdot d$, och lika hög som
cylindern.

::: figur
<svg viewBox="-6 -2 262 124" width="354" height="167" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, sans-serif" role="img" aria-label="En burk med diametern d. Den böjda ytan är utvecklad till en rektangel med längden pi gånger d och höjden h.">
<path d="M2 10 L2 72 A24 5.8 0 0 0 50 72 L50 10 Z" fill="#f2a65a" stroke="#2b3a4a" stroke-width="1.8" stroke-linejoin="round"/>
<ellipse cx="26" cy="10" rx="24" ry="5.8" fill="#dfe5ea" stroke="#2b3a4a" stroke-width="1.8"/>
<ellipse cx="26" cy="10" rx="20.6" ry="4.7" fill="none" stroke="#8b96a1" stroke-width="1.1"/>
<path d="M56 41 h12" fill="none" stroke="#2b3a4a" stroke-width="1.6" stroke-linejoin="round"/>
<polygon points="76,41 67,37 67,45" fill="#2b3a4a" stroke="none" stroke-width="0" stroke-linejoin="round"/>
<polygon points="84,10 234.8,10 234.8,72 84,72" fill="#f2a65a" stroke="#2b3a4a" stroke-width="1.8" stroke-linejoin="round"/>
<text x="159.4" y="46" font-size="16" text-anchor="middle" fill="#1d2733">mantelytan</text>
<text x="159.4" y="91" font-size="16" text-anchor="middle" fill="#1d2733">π · <tspan font-style="italic">d</tspan></text>
<text x="241.8" y="46" font-size="16" text-anchor="start" fill="#1d2733"><tspan font-style="italic">h</tspan></text>
<line x1="9" y1="97" x2="43" y2="97" stroke="#2b3a4a" stroke-width="1.4"/>
<polygon points="2,97 10,93.5 10,100.5" fill="#2b3a4a" stroke="none" stroke-width="0" stroke-linejoin="round"/>
<polygon points="50,97 42,93.5 42,100.5" fill="#2b3a4a" stroke="none" stroke-width="0" stroke-linejoin="round"/>
<text x="26" y="116" font-size="16" text-anchor="middle" fill="#1d2733"><tspan font-style="italic">d</tspan></text>
<line x1="2" y1="72" x2="2" y2="101" stroke="#5b6b7a" stroke-width="1" stroke-dasharray="3 3"/>
<line x1="50" y1="72" x2="50" y2="101" stroke="#5b6b7a" stroke-width="1" stroke-dasharray="3 3"/>
</svg>

Mantelytan blir en rektangel när den plattas ut.
:::

::: formel "Mantelytan på en cylinder"
$$ A = \pi \cdot d \cdot h $$

- $A$ = mantelytans area
- $d$ = diameter
- $h$ = höjd
:::

::: exempel "Exempel 5 — Etiketten på burken (Grund)"
hjälpmedel: räknare
**Etiketten på en konservburk täcker hela mantelytan.<br>a) Hur lång är etiketten? Avrunda till en decimal.<br>b) Hur stor area har etiketten? Avrunda till hela kvadratcentimeter.**

::: figur
<svg viewBox="4 -20 176 178" width="238" height="240" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, sans-serif" role="img" aria-label="En konservburk med diametern 10 cm och höjden 12 cm. Etiketten täcker hela den böjda ytan.">
<path d="M15 30 L15 138 A45 10.8 0 0 0 105 138 L105 30 Z" fill="#c94f4a" stroke="#2b3a4a" stroke-width="1.8" stroke-linejoin="round"/>
<ellipse cx="60" cy="30" rx="45" ry="10.8" fill="#dfe5ea" stroke="#2b3a4a" stroke-width="1.8"/>
<ellipse cx="60" cy="30" rx="38.7" ry="8.9" fill="none" stroke="#8b96a1" stroke-width="1.1"/>
<path d="M16 70 A45 11 0 0 0 104 70 l0 36 A45 11 0 0 1 16 106 Z" fill="#f7efe6"/>
<circle cx="44" cy="98" r="8" fill="#e58a4e" stroke="#2b3a4a" stroke-width="1.2"/>
<line x1="44" y1="90" x2="46" y2="86" stroke="#6d9a4f" stroke-width="2"/>
<circle cx="60" cy="101" r="8" fill="#e58a4e" stroke="#2b3a4a" stroke-width="1.2"/>
<line x1="60" y1="93" x2="62" y2="89" stroke="#6d9a4f" stroke-width="2"/>
<circle cx="76" cy="98" r="8" fill="#e58a4e" stroke="#2b3a4a" stroke-width="1.2"/>
<line x1="76" y1="90" x2="78" y2="86" stroke="#6d9a4f" stroke-width="2"/>
<line x1="15" y1="30" x2="15" y2="0" stroke="#5b6b7a" stroke-width="1" stroke-dasharray="3 3"/>
<line x1="105" y1="30" x2="105" y2="0" stroke="#5b6b7a" stroke-width="1" stroke-dasharray="3 3"/>
<line x1="22" y1="4" x2="98" y2="4" stroke="#2b3a4a" stroke-width="1.4"/>
<polygon points="15,4 23,0.5 23,7.5" fill="#2b3a4a" stroke="none" stroke-width="0" stroke-linejoin="round"/>
<polygon points="105,4 97,0.5 97,7.5" fill="#2b3a4a" stroke="none" stroke-width="0" stroke-linejoin="round"/>
<text x="60" y="-3" font-size="14" text-anchor="middle" fill="#1d2733">10 cm</text>
<line x1="105" y1="30" x2="129" y2="30" stroke="#5b6b7a" stroke-width="1" stroke-dasharray="3 3"/>
<line x1="105" y1="138" x2="129" y2="138" stroke="#5b6b7a" stroke-width="1" stroke-dasharray="3 3"/>
<line x1="125" y1="37" x2="125" y2="131" stroke="#2b3a4a" stroke-width="1.4"/>
<polygon points="125,30 121.5,38 128.5,38" fill="#2b3a4a" stroke="none" stroke-width="0" stroke-linejoin="round"/>
<polygon points="125,138 121.5,130 128.5,130" fill="#2b3a4a" stroke="none" stroke-width="0" stroke-linejoin="round"/>
<text x="133" y="89" font-size="14" text-anchor="start" fill="#1d2733">12 cm</text>
</svg>
:::

::: handskrift
typ: ma1a-mantel
:::

::: textlosning
**a)** Etiketten går ett varv runt burken. Den är lika lång som omkretsen:

$$ O = \pi \cdot d = \pi \cdot 10 \approx 31{,}42 $$

**Svar:** Cirka 31,4 cm

**b)** Mantelytan är omkretsen gånger höjden:

$$ A = \pi \cdot d \cdot h = \pi \cdot 10 \cdot 12 \approx 376{,}99 $$

**Svar:** Cirka $377\ \mathrm{cm}^2$
:::
:::

::: sammanfattning "Sammanfattning"
::: sampunkt "Rätblock och cylinder"
- **Volym:** basytans area gånger höjden.
- Rätblock: $V = l \cdot b \cdot h$
- Cylinder: $V = \pi \cdot r^2 \cdot h$
- Alla mått ska stå i samma enhet.
:::

::: sampunkt "Kon och klot"
- Kon: $V = \dfrac{\pi \cdot r^2 \cdot h}{3}$
- Klot: $V = \dfrac{4 \cdot \pi \cdot r^3}{3}$
:::

::: sampunkt "Liter"
- $1\ \mathrm{dm}^3 = 1$ liter
- $1\ \mathrm{cm}^3 = 1\ \mathrm{ml}$
- Räkna i dm för att få liter.
:::

::: sampunkt "Begränsningsarea"
- Arean av alla ytor tillsammans.
- Rätblock: sex ytor, två och två lika stora.
- Cylinderns **mantelyta:** $A = \pi \cdot d \cdot h$
:::
:::
