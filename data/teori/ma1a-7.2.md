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
låda? Det första är **volymen**, hur mycket plats kroppen tar. Det andra
är **begränsningsarean**, den sammanlagda arean av alla ytor som
begränsar kroppen.

## Volym

I avsnitt 2.2 räknade vi ut volymen av ett rätblock: längden gånger
bredden gånger höjden. Det är samma sak som **basytans area gånger
höjden**. Samma tanke gäller för en cylinder, där basytan är en cirkel.

::: formel "Volym av rätblock och cylinder"
$$ V_{\text{rätblock}} = l \cdot b \cdot h \qquad V_{\text{cylinder}} = \pi \cdot r^2 \cdot h $$

där
- $l$ = längd
- $b$ = bredd
- $h$ = höjd
- $r$ = radie
:::

Kom ihåg sambanden mellan volymenheterna:
$1\ \mathrm{dm}^3 = 1\ \text{liter}$ och $1\ \mathrm{cm}^3 = 1\ \mathrm{ml}$.
Vill man ha svaret i liter lönar det sig att räkna i decimeter.

::: exempel "Exempel 1 — Hur mycket rymmer cylindern?"
hjälpmedel: räknare
::: variant standard
**En regnvattentunna har formen av en cylinder. Innerdiametern är 60 cm och höjden 90 cm.<br>Hur många liter vatten rymmer tunnan?**

::: figur
<svg viewBox="-59 -35.9 159.8 146.4" width="234" height="214" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, sans-serif" role="img" aria-label="En cylinder. Diametern tvärs över ovansidan är 60 cm och höjden är 90 cm.">
<path d="M-55 0 L-55 90 A55 16.5 0 0 0 55 90 L55 0 Z" fill="#e9f0dc" stroke="#2b3a4a" stroke-width="2" stroke-linejoin="round"/>
<path d="M-55 90 A55 16.5 0 0 1 55 90" fill="none" stroke="#2b3a4a" stroke-width="1.3" stroke-dasharray="5 4"/>
<ellipse cx="0" cy="0" rx="55" ry="16.5" fill="#f4f8ec" stroke="#2b3a4a" stroke-width="2"/>
<line x1="-55" y1="0" x2="55" y2="0" stroke="#2b3a4a" stroke-width="1.4" stroke-dasharray="5 4" stroke-linecap="butt"/>
<text x="0" y="-23.5" font-size="13" text-anchor="middle" fill="#1d2733">60 cm</text>
<text x="63" y="49" font-size="13" text-anchor="start" fill="#1d2733">90 cm</text>
</svg>
:::

::: handskrift
typ: ma1a-cylinder
variant: standard
:::

::: textlosning
En kubikdecimeter är en liter. Därför skriver vi måtten i decimeter. Radien är halva diametern, $r = 3\ \mathrm{dm}$, och höjden är $h = 9\ \mathrm{dm}$.

$$ V = \pi \cdot r^2 \cdot h = \pi \cdot 3^2 \cdot 9 \approx 254{,}5\ \mathrm{dm}^3 $$

Måtten är givna med två värdesiffror, så vi avrundar svaret till två.

**Svar:** Tunnan rymmer cirka 250 liter.
:::
:::

::: variant barn
**En rund plaskpool på förskolans gård har diametern 2,4 m. Vattnet ska vara 0,30 m djupt.<br>Hur många liter vatten behövs?**

::: figur
<svg viewBox="-59 -35.9 156.6 96.4" width="229" height="141" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, sans-serif" role="img" aria-label="En cylinder. Diametern tvärs över ovansidan är 2,4 m och höjden är 0,3 m.">
<path d="M-55 0 L-55 40 A55 16.5 0 0 0 55 40 L55 0 Z" fill="#e9f0dc" stroke="#2b3a4a" stroke-width="2" stroke-linejoin="round"/>
<path d="M-55 40 A55 16.5 0 0 1 55 40" fill="none" stroke="#2b3a4a" stroke-width="1.3" stroke-dasharray="5 4"/>
<ellipse cx="0" cy="0" rx="55" ry="16.5" fill="#f4f8ec" stroke="#2b3a4a" stroke-width="2"/>
<line x1="-55" y1="0" x2="55" y2="0" stroke="#2b3a4a" stroke-width="1.4" stroke-dasharray="5 4" stroke-linecap="butt"/>
<text x="0" y="-23.5" font-size="13" text-anchor="middle" fill="#1d2733">2,4 m</text>
<text x="63" y="24" font-size="13" text-anchor="start" fill="#1d2733">0,3 m</text>
</svg>
:::

::: handskrift
typ: ma1a-cylinder
variant: barn
:::

::: textlosning
En kubikdecimeter är en liter. Därför skriver vi måtten i decimeter. Radien är halva diametern, $r = 12\ \mathrm{dm}$, och höjden är $h = 3\ \mathrm{dm}$.

$$ V = \pi \cdot r^2 \cdot h = \pi \cdot 12^2 \cdot 3 \approx 1\,357{,}2\ \mathrm{dm}^3 $$

Måtten är givna med två värdesiffror, så vi avrundar svaret till två.

**Svar:** Det behövs cirka 1 400 liter vatten.
:::
:::

::: variant bygg
**En plint till en altan gjuts i ett plintrör, en cylinder med innerdiametern 30 cm och höjden 120 cm.<br>Hur många liter betong går åt till en plint?**

::: figur
<svg viewBox="-59 -35.9 166.8 176.4" width="244" height="258" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, sans-serif" role="img" aria-label="En cylinder. Diametern tvärs över ovansidan är 30 cm och höjden är 120 cm.">
<path d="M-55 0 L-55 120 A55 16.5 0 0 0 55 120 L55 0 Z" fill="#e9f0dc" stroke="#2b3a4a" stroke-width="2" stroke-linejoin="round"/>
<path d="M-55 120 A55 16.5 0 0 1 55 120" fill="none" stroke="#2b3a4a" stroke-width="1.3" stroke-dasharray="5 4"/>
<ellipse cx="0" cy="0" rx="55" ry="16.5" fill="#f4f8ec" stroke="#2b3a4a" stroke-width="2"/>
<line x1="-55" y1="0" x2="55" y2="0" stroke="#2b3a4a" stroke-width="1.4" stroke-dasharray="5 4" stroke-linecap="butt"/>
<text x="0" y="-23.5" font-size="13" text-anchor="middle" fill="#1d2733">30 cm</text>
<text x="63" y="64" font-size="13" text-anchor="start" fill="#1d2733">120 cm</text>
</svg>
:::

::: handskrift
typ: ma1a-cylinder
variant: bygg
:::

::: textlosning
En kubikdecimeter är en liter. Därför skriver vi måtten i decimeter. Radien är halva diametern, $r = 1{,}5\ \mathrm{dm}$, och höjden är $h = 12\ \mathrm{dm}$.

$$ V = \pi \cdot r^2 \cdot h = \pi \cdot 1{,}5^2 \cdot 12 \approx 84{,}8\ \mathrm{dm}^3 $$

Måtten är givna med två värdesiffror, så vi avrundar svaret till två.

**Svar:** Det går åt cirka 85 liter betong.
:::
:::

::: variant el
**Tanken i en varmvattenberedare är en cylinder med innerdiametern 50 cm och höjden 150 cm.<br>Hur många liter vatten rymmer tanken?**

::: figur
<svg viewBox="-59 -35.9 166.8 176.4" width="244" height="258" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, sans-serif" role="img" aria-label="En cylinder. Diametern tvärs över ovansidan är 50 cm och höjden är 150 cm.">
<path d="M-55 0 L-55 120 A55 16.5 0 0 0 55 120 L55 0 Z" fill="#e9f0dc" stroke="#2b3a4a" stroke-width="2" stroke-linejoin="round"/>
<path d="M-55 120 A55 16.5 0 0 1 55 120" fill="none" stroke="#2b3a4a" stroke-width="1.3" stroke-dasharray="5 4"/>
<ellipse cx="0" cy="0" rx="55" ry="16.5" fill="#f4f8ec" stroke="#2b3a4a" stroke-width="2"/>
<line x1="-55" y1="0" x2="55" y2="0" stroke="#2b3a4a" stroke-width="1.4" stroke-dasharray="5 4" stroke-linecap="butt"/>
<text x="0" y="-23.5" font-size="13" text-anchor="middle" fill="#1d2733">50 cm</text>
<text x="63" y="64" font-size="13" text-anchor="start" fill="#1d2733">150 cm</text>
</svg>
:::

::: handskrift
typ: ma1a-cylinder
variant: el
:::

::: textlosning
En kubikdecimeter är en liter. Därför skriver vi måtten i decimeter. Radien är halva diametern, $r = 2{,}5\ \mathrm{dm}$, och höjden är $h = 15\ \mathrm{dm}$.

$$ V = \pi \cdot r^2 \cdot h = \pi \cdot 2{,}5^2 \cdot 15 \approx 294{,}5\ \mathrm{dm}^3 $$

Måtten är givna med två värdesiffror, så vi avrundar svaret till två.

**Svar:** Tanken rymmer cirka 290 liter.
:::
:::

::: variant fordon
**Dieseltanken på en lastbil är en liggande cylinder med innerdiametern 60 cm och längden 120 cm.<br>Hur många liter diesel rymmer tanken?**

::: figur
<svg viewBox="-59 -35.9 166.8 176.4" width="244" height="258" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, sans-serif" role="img" aria-label="En cylinder. Diametern tvärs över ovansidan är 60 cm och höjden är 120 cm.">
<path d="M-55 0 L-55 120 A55 16.5 0 0 0 55 120 L55 0 Z" fill="#e9f0dc" stroke="#2b3a4a" stroke-width="2" stroke-linejoin="round"/>
<path d="M-55 120 A55 16.5 0 0 1 55 120" fill="none" stroke="#2b3a4a" stroke-width="1.3" stroke-dasharray="5 4"/>
<ellipse cx="0" cy="0" rx="55" ry="16.5" fill="#f4f8ec" stroke="#2b3a4a" stroke-width="2"/>
<line x1="-55" y1="0" x2="55" y2="0" stroke="#2b3a4a" stroke-width="1.4" stroke-dasharray="5 4" stroke-linecap="butt"/>
<text x="0" y="-23.5" font-size="13" text-anchor="middle" fill="#1d2733">60 cm</text>
<text x="63" y="64" font-size="13" text-anchor="start" fill="#1d2733">120 cm</text>
</svg>
:::

::: handskrift
typ: ma1a-cylinder
variant: fordon
:::

::: textlosning
En kubikdecimeter är en liter. Därför skriver vi måtten i decimeter. Radien är halva diametern, $r = 3\ \mathrm{dm}$, och höjden är $h = 12\ \mathrm{dm}$.

$$ V = \pi \cdot r^2 \cdot h = \pi \cdot 3^2 \cdot 12 \approx 339{,}3\ \mathrm{dm}^3 $$

Måtten är givna med två värdesiffror, så vi avrundar svaret till två.

**Svar:** Tanken rymmer cirka 340 liter.
:::
:::

::: variant frisor
**En rund burk med hårvax har innerdiametern 7,0 cm och höjden 2,6 cm.<br>Hur många milliliter vax rymmer burken?**

::: figur
<svg viewBox="-59 -35.9 162.6 96.4" width="238" height="141" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, sans-serif" role="img" aria-label="En cylinder. Diametern tvärs över ovansidan är 7 cm och höjden är 2,6 cm.">
<path d="M-55 0 L-55 40 A55 16.5 0 0 0 55 40 L55 0 Z" fill="#e9f0dc" stroke="#2b3a4a" stroke-width="2" stroke-linejoin="round"/>
<path d="M-55 40 A55 16.5 0 0 1 55 40" fill="none" stroke="#2b3a4a" stroke-width="1.3" stroke-dasharray="5 4"/>
<ellipse cx="0" cy="0" rx="55" ry="16.5" fill="#f4f8ec" stroke="#2b3a4a" stroke-width="2"/>
<line x1="-55" y1="0" x2="55" y2="0" stroke="#2b3a4a" stroke-width="1.4" stroke-dasharray="5 4" stroke-linecap="butt"/>
<text x="0" y="-23.5" font-size="13" text-anchor="middle" fill="#1d2733">7 cm</text>
<text x="63" y="24" font-size="13" text-anchor="start" fill="#1d2733">2,6 cm</text>
</svg>
:::

::: handskrift
typ: ma1a-cylinder
variant: frisor
:::

::: textlosning
En kubikcentimeter är en milliliter. Måtten är redan i centimeter. Radien är halva diametern, $r = 3{,}5\ \mathrm{cm}$, och höjden är $h = 2{,}6\ \mathrm{cm}$.

$$ V = \pi \cdot r^2 \cdot h = \pi \cdot 3{,}5^2 \cdot 2{,}6 \approx 100{,}1\ \mathrm{cm}^3 $$

Måtten är givna med två värdesiffror, så vi avrundar svaret till två.

**Svar:** Burken rymmer cirka 100 ml.
:::
:::

::: variant handel
**En konservburk har innerdiametern 7,4 cm och höjden 10,0 cm.<br>Hur många milliliter rymmer burken?**

::: figur
<svg viewBox="-59 -35.9 159.8 146.4" width="234" height="214" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, sans-serif" role="img" aria-label="En cylinder. Diametern tvärs över ovansidan är 7,4 cm och höjden är 10 cm.">
<path d="M-55 0 L-55 90 A55 16.5 0 0 0 55 90 L55 0 Z" fill="#e9f0dc" stroke="#2b3a4a" stroke-width="2" stroke-linejoin="round"/>
<path d="M-55 90 A55 16.5 0 0 1 55 90" fill="none" stroke="#2b3a4a" stroke-width="1.3" stroke-dasharray="5 4"/>
<ellipse cx="0" cy="0" rx="55" ry="16.5" fill="#f4f8ec" stroke="#2b3a4a" stroke-width="2"/>
<line x1="-55" y1="0" x2="55" y2="0" stroke="#2b3a4a" stroke-width="1.4" stroke-dasharray="5 4" stroke-linecap="butt"/>
<text x="0" y="-23.5" font-size="13" text-anchor="middle" fill="#1d2733">7,4 cm</text>
<text x="63" y="49" font-size="13" text-anchor="start" fill="#1d2733">10 cm</text>
</svg>
:::

::: handskrift
typ: ma1a-cylinder
variant: handel
:::

::: textlosning
En kubikcentimeter är en milliliter. Måtten är redan i centimeter. Radien är halva diametern, $r = 3{,}7\ \mathrm{cm}$, och höjden är $h = 10\ \mathrm{cm}$.

$$ V = \pi \cdot r^2 \cdot h = \pi \cdot 3{,}7^2 \cdot 10 \approx 430{,}1\ \mathrm{cm}^3 $$

Måtten är givna med två värdesiffror, så vi avrundar svaret till två.

**Svar:** Burken rymmer cirka 430 ml.
:::
:::

::: variant hotell
**Hotellets runda bubbelpool har diametern 2,0 m. Vattnet är 0,80 m djupt.<br>Hur många liter vatten finns i poolen?**

::: figur
<svg viewBox="-59 -35.9 156.6 96.4" width="229" height="141" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, sans-serif" role="img" aria-label="En cylinder. Diametern tvärs över ovansidan är 2 m och höjden är 0,8 m.">
<path d="M-55 0 L-55 40 A55 16.5 0 0 0 55 40 L55 0 Z" fill="#e9f0dc" stroke="#2b3a4a" stroke-width="2" stroke-linejoin="round"/>
<path d="M-55 40 A55 16.5 0 0 1 55 40" fill="none" stroke="#2b3a4a" stroke-width="1.3" stroke-dasharray="5 4"/>
<ellipse cx="0" cy="0" rx="55" ry="16.5" fill="#f4f8ec" stroke="#2b3a4a" stroke-width="2"/>
<line x1="-55" y1="0" x2="55" y2="0" stroke="#2b3a4a" stroke-width="1.4" stroke-dasharray="5 4" stroke-linecap="butt"/>
<text x="0" y="-23.5" font-size="13" text-anchor="middle" fill="#1d2733">2 m</text>
<text x="63" y="24" font-size="13" text-anchor="start" fill="#1d2733">0,8 m</text>
</svg>
:::

::: handskrift
typ: ma1a-cylinder
variant: hotell
:::

::: textlosning
En kubikdecimeter är en liter. Därför skriver vi måtten i decimeter. Radien är halva diametern, $r = 10\ \mathrm{dm}$, och höjden är $h = 8\ \mathrm{dm}$.

$$ V = \pi \cdot r^2 \cdot h = \pi \cdot 10^2 \cdot 8 \approx 2\,513{,}3\ \mathrm{dm}^3 $$

Måtten är givna med två värdesiffror, så vi avrundar svaret till två.

**Svar:** Det finns cirka 2 500 liter vatten.
:::
:::

::: variant industri
**En hydraulcylinder har innerdiametern 8,0 cm. Kolven rör sig 40 cm.<br>Hur många liter olja behövs för att fylla cylindern på den sträckan?**

::: figur
<svg viewBox="-59 -35.9 159.8 176.4" width="234" height="258" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, sans-serif" role="img" aria-label="En cylinder. Diametern tvärs över ovansidan är 8 cm och höjden är 40 cm.">
<path d="M-55 0 L-55 120 A55 16.5 0 0 0 55 120 L55 0 Z" fill="#e9f0dc" stroke="#2b3a4a" stroke-width="2" stroke-linejoin="round"/>
<path d="M-55 120 A55 16.5 0 0 1 55 120" fill="none" stroke="#2b3a4a" stroke-width="1.3" stroke-dasharray="5 4"/>
<ellipse cx="0" cy="0" rx="55" ry="16.5" fill="#f4f8ec" stroke="#2b3a4a" stroke-width="2"/>
<line x1="-55" y1="0" x2="55" y2="0" stroke="#2b3a4a" stroke-width="1.4" stroke-dasharray="5 4" stroke-linecap="butt"/>
<text x="0" y="-23.5" font-size="13" text-anchor="middle" fill="#1d2733">8 cm</text>
<text x="63" y="64" font-size="13" text-anchor="start" fill="#1d2733">40 cm</text>
</svg>
:::

::: handskrift
typ: ma1a-cylinder
variant: industri
:::

::: textlosning
En kubikdecimeter är en liter. Därför skriver vi måtten i decimeter. Radien är halva diametern, $r = 0{,}4\ \mathrm{dm}$, och höjden är $h = 4\ \mathrm{dm}$.

$$ V = \pi \cdot r^2 \cdot h = \pi \cdot 0{,}4^2 \cdot 4 \approx 2{,}0\ \mathrm{dm}^3 $$

Måtten är givna med två värdesiffror, så vi avrundar svaret till två.

**Svar:** Det behövs cirka 2,0 liter olja.
:::
:::

::: variant natur
**En vattentank till betesdjuren är en liggande cylinder med innerdiametern 1,0 m och längden 1,6 m.<br>Hur många liter vatten rymmer tanken?**

::: figur
<svg viewBox="-59 -35.9 156.6 146.4" width="229" height="214" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, sans-serif" role="img" aria-label="En cylinder. Diametern tvärs över ovansidan är 1 m och höjden är 1,6 m.">
<path d="M-55 0 L-55 90 A55 16.5 0 0 0 55 90 L55 0 Z" fill="#e9f0dc" stroke="#2b3a4a" stroke-width="2" stroke-linejoin="round"/>
<path d="M-55 90 A55 16.5 0 0 1 55 90" fill="none" stroke="#2b3a4a" stroke-width="1.3" stroke-dasharray="5 4"/>
<ellipse cx="0" cy="0" rx="55" ry="16.5" fill="#f4f8ec" stroke="#2b3a4a" stroke-width="2"/>
<line x1="-55" y1="0" x2="55" y2="0" stroke="#2b3a4a" stroke-width="1.4" stroke-dasharray="5 4" stroke-linecap="butt"/>
<text x="0" y="-23.5" font-size="13" text-anchor="middle" fill="#1d2733">1 m</text>
<text x="63" y="49" font-size="13" text-anchor="start" fill="#1d2733">1,6 m</text>
</svg>
:::

::: handskrift
typ: ma1a-cylinder
variant: natur
:::

::: textlosning
En kubikdecimeter är en liter. Därför skriver vi måtten i decimeter. Radien är halva diametern, $r = 5\ \mathrm{dm}$, och höjden är $h = 16\ \mathrm{dm}$.

$$ V = \pi \cdot r^2 \cdot h = \pi \cdot 5^2 \cdot 16 \approx 1\,256{,}6\ \mathrm{dm}^3 $$

Måtten är givna med två värdesiffror, så vi avrundar svaret till två.

**Svar:** Tanken rymmer cirka 1 300 liter.
:::
:::

::: variant restaurang
**En gryta i storköket har innerdiametern 40 cm och höjden 30 cm.<br>Hur många liter rymmer grytan?**

::: figur
<svg viewBox="-59 -35.9 159.8 146.4" width="234" height="214" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, sans-serif" role="img" aria-label="En cylinder. Diametern tvärs över ovansidan är 40 cm och höjden är 30 cm.">
<path d="M-55 0 L-55 90 A55 16.5 0 0 0 55 90 L55 0 Z" fill="#e9f0dc" stroke="#2b3a4a" stroke-width="2" stroke-linejoin="round"/>
<path d="M-55 90 A55 16.5 0 0 1 55 90" fill="none" stroke="#2b3a4a" stroke-width="1.3" stroke-dasharray="5 4"/>
<ellipse cx="0" cy="0" rx="55" ry="16.5" fill="#f4f8ec" stroke="#2b3a4a" stroke-width="2"/>
<line x1="-55" y1="0" x2="55" y2="0" stroke="#2b3a4a" stroke-width="1.4" stroke-dasharray="5 4" stroke-linecap="butt"/>
<text x="0" y="-23.5" font-size="13" text-anchor="middle" fill="#1d2733">40 cm</text>
<text x="63" y="49" font-size="13" text-anchor="start" fill="#1d2733">30 cm</text>
</svg>
:::

::: handskrift
typ: ma1a-cylinder
variant: restaurang
:::

::: textlosning
En kubikdecimeter är en liter. Därför skriver vi måtten i decimeter. Radien är halva diametern, $r = 2\ \mathrm{dm}$, och höjden är $h = 3\ \mathrm{dm}$.

$$ V = \pi \cdot r^2 \cdot h = \pi \cdot 2^2 \cdot 3 \approx 37{,}7\ \mathrm{dm}^3 $$

Måtten är givna med två värdesiffror, så vi avrundar svaret till två.

**Svar:** Grytan rymmer cirka 38 liter.
:::
:::

::: variant vvs
**Ett vattenrör har innerdiametern 2,0 cm och är 25 m långt.<br>Hur många liter vatten finns i röret?**

::: figur
<svg viewBox="-59 -35.9 153.8 206.4" width="225" height="302" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, sans-serif" role="img" aria-label="En cylinder. Diametern tvärs över ovansidan är 2 cm och höjden är 25 m.">
<path d="M-55 0 L-55 150 A55 16.5 0 0 0 55 150 L55 0 Z" fill="#e9f0dc" stroke="#2b3a4a" stroke-width="2" stroke-linejoin="round"/>
<path d="M-55 150 A55 16.5 0 0 1 55 150" fill="none" stroke="#2b3a4a" stroke-width="1.3" stroke-dasharray="5 4"/>
<ellipse cx="0" cy="0" rx="55" ry="16.5" fill="#f4f8ec" stroke="#2b3a4a" stroke-width="2"/>
<line x1="-55" y1="0" x2="55" y2="0" stroke="#2b3a4a" stroke-width="1.4" stroke-dasharray="5 4" stroke-linecap="butt"/>
<text x="0" y="-23.5" font-size="13" text-anchor="middle" fill="#1d2733">2 cm</text>
<text x="63" y="79" font-size="13" text-anchor="start" fill="#1d2733">25 m</text>
</svg>
:::

::: handskrift
typ: ma1a-cylinder
variant: vvs
:::

::: textlosning
En kubikdecimeter är en liter. Därför skriver vi måtten i decimeter. Radien är halva diametern, $r = 0{,}1\ \mathrm{dm}$, och höjden är $h = 250\ \mathrm{dm}$.

$$ V = \pi \cdot r^2 \cdot h = \pi \cdot 0{,}1^2 \cdot 250 \approx 7{,}9\ \mathrm{dm}^3 $$

Måtten är givna med två värdesiffror, så vi avrundar svaret till två.

**Svar:** Det finns cirka 7,9 liter vatten i röret.
:::
:::

::: variant vard
**En syrgastub är en cylinder med innerdiametern 14 cm och höjden 52 cm.<br>Hur många liter rymmer tuben inuti?**

::: figur
<svg viewBox="-59 -35.9 159.8 176.4" width="234" height="258" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, sans-serif" role="img" aria-label="En cylinder. Diametern tvärs över ovansidan är 14 cm och höjden är 52 cm.">
<path d="M-55 0 L-55 120 A55 16.5 0 0 0 55 120 L55 0 Z" fill="#e9f0dc" stroke="#2b3a4a" stroke-width="2" stroke-linejoin="round"/>
<path d="M-55 120 A55 16.5 0 0 1 55 120" fill="none" stroke="#2b3a4a" stroke-width="1.3" stroke-dasharray="5 4"/>
<ellipse cx="0" cy="0" rx="55" ry="16.5" fill="#f4f8ec" stroke="#2b3a4a" stroke-width="2"/>
<line x1="-55" y1="0" x2="55" y2="0" stroke="#2b3a4a" stroke-width="1.4" stroke-dasharray="5 4" stroke-linecap="butt"/>
<text x="0" y="-23.5" font-size="13" text-anchor="middle" fill="#1d2733">14 cm</text>
<text x="63" y="64" font-size="13" text-anchor="start" fill="#1d2733">52 cm</text>
</svg>
:::

::: handskrift
typ: ma1a-cylinder
variant: vard
:::

::: textlosning
En kubikdecimeter är en liter. Därför skriver vi måtten i decimeter. Radien är halva diametern, $r = 0{,}7\ \mathrm{dm}$, och höjden är $h = 5{,}2\ \mathrm{dm}$.

$$ V = \pi \cdot r^2 \cdot h = \pi \cdot 0{,}7^2 \cdot 5{,}2 \approx 8{,}0\ \mathrm{dm}^3 $$

Måtten är givna med två värdesiffror, så vi avrundar svaret till två.

**Svar:** Tuben rymmer cirka 8,0 liter.
:::
:::
:::

## Kon och klot

En kon är spetsig, som en strut eller en sandhög. Ett klot är runt som
en boll. Formlerna för dem står på formelbladet, och man behöver inte
kunna dem utantill.

::: figur
<svg viewBox="-44 -28.4 383 164.2" width="560" height="240" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, sans-serif" role="img" aria-label="Tre kroppar. En cylinder med radien r och höjden h. En kon med spetsen uppåt, radien r i botten och höjden h från botten till spetsen. Ett klot med radien r.">
<path d="M-40 0 L-40 80 A40 12 0 0 0 40 80 L40 0 Z" fill="#e9f0dc" stroke="#2b3a4a" stroke-width="2" stroke-linejoin="round"/>
<path d="M-40 80 A40 12 0 0 1 40 80" fill="none" stroke="#2b3a4a" stroke-width="1.3" stroke-dasharray="5 4"/>
<ellipse cx="0" cy="0" rx="40" ry="12" fill="#f4f8ec" stroke="#2b3a4a" stroke-width="2"/>
<line x1="0" y1="0" x2="40" y2="0" stroke="#2b3a4a" stroke-width="1.4" stroke-linecap="butt"/>
<circle cx="0" cy="0" r="2.6" fill="#2b3a4a"/>
<text x="20" y="-16" font-size="13" text-anchor="middle" fill="#1d2733"><tspan font-style="italic">r</tspan></text>
<text x="48" y="44" font-size="13" text-anchor="start" fill="#1d2733"><tspan font-style="italic">h</tspan></text>
<text x="0" y="130" font-size="13" text-anchor="middle" fill="#1d2733">Cylinder</text>
<path d="M110 80 L150 0 L190 80 A40 12 0 0 1 110 80 Z" fill="#e9f0dc" stroke="#2b3a4a" stroke-width="2" stroke-linejoin="round"/>
<path d="M110 80 A40 12 0 0 1 190 80" fill="none" stroke="#2b3a4a" stroke-width="1.3" stroke-dasharray="5 4"/>
<line x1="150" y1="0" x2="150" y2="80" stroke="#2b3a4a" stroke-width="1.4" stroke-dasharray="5 4" stroke-linecap="butt"/>
<line x1="150" y1="80" x2="190" y2="80" stroke="#2b3a4a" stroke-width="1.4" stroke-linecap="butt"/>
<circle cx="150" cy="80" r="2.6" fill="#2b3a4a"/>
<text x="144" y="48" font-size="13" text-anchor="end" fill="#1d2733"><tspan font-style="italic">h</tspan></text>
<text x="170" y="106" font-size="13" text-anchor="middle" fill="#1d2733"><tspan font-style="italic">r</tspan></text>
<text x="150" y="130" font-size="13" text-anchor="middle" fill="#1d2733">Kon</text>
<circle cx="290" cy="45" r="45" fill="#e9f0dc" stroke="#2b3a4a" stroke-width="2"/>
<ellipse cx="290" cy="45" rx="45" ry="12" fill="none" stroke="#2b3a4a" stroke-width="1.2" stroke-dasharray="5 4"/>
<line x1="290" y1="45" x2="326.9" y2="19.2" stroke="#2b3a4a" stroke-width="1.4" stroke-linecap="butt"/>
<circle cx="290" cy="45" r="2.6" fill="#2b3a4a"/>
<text x="302" y="27" font-size="13" text-anchor="middle" fill="#1d2733"><tspan font-style="italic">r</tspan></text>
<text x="290" y="130" font-size="13" text-anchor="middle" fill="#1d2733">Klot</text>
</svg>
:::

::: formel "Volym av kon och klot"
$$ V_{\text{kon}} = \dfrac{\pi \cdot r^2 \cdot h}{3} \qquad V_{\text{klot}} = \dfrac{4 \cdot \pi \cdot r^3}{3} $$

där
- $r$ = radie
- $h$ = höjd
:::

En kon rymmer en tredjedel av en cylinder med samma radie och höjd.

::: exempel "Exempel 2 — Sandhögen och bollen"
hjälpmedel: räknare
**a) En sandhög har formen av en kon med diametern 4,0 m och höjden 1,5 m. Hur många kubikmeter sand är det?<br>b) En boll har radien 11 cm. Hur många liter luft rymmer den?**

::: handskrift
typ: ma1a-konklot
:::

::: textlosning
**a)** Radien är halva diametern, $r = 2{,}0\ \mathrm{m}$:

$$ V = \dfrac{\pi \cdot 2{,}0^2 \cdot 1{,}5}{3} \approx 6{,}28 $$

**Svar:** Cirka $6{,}3\ \mathrm{m}^3$

**b)** Vi räknar i decimeter för att få liter direkt, $r = 1{,}1\ \mathrm{dm}$:

$$ V = \dfrac{4 \cdot \pi \cdot 1{,}1^3}{3} \approx 5{,}58 $$

**Svar:** Cirka 5,6 liter
:::
:::

## Begränsningsarea

Begränsningsarean är arean av alla ytor som kroppen har. Man räknar ut
varje yta för sig och lägger ihop. Ett rätblock har sex rektangulära
ytor, och motstående ytor är lika stora.

::: exempel "Exempel 3 — Måla en låda"
hjälpmedel: utan
**En låda utan lock har formen av ett rätblock. Den ska målas på utsidan.<br>a) Hur många ytor ska målas?<br>b) Hur stor area ska målas? Svara i kvadratcentimeter.**

::: figur
<svg viewBox="-44.8 -40.4 272.6 142.3" width="398" height="208" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, sans-serif" role="img" aria-label="En låda utan lock i form av ett rätblock. Den är 60 cm lång, 40 cm djup och 30 cm hög.">
<polygon points="0,0 156,0 156,78 0,78" fill="#e9f0dc" stroke="#2b3a4a" stroke-width="2" stroke-linejoin="round"/>
<polygon points="156,0 208,-36.4 208,41.6 156,78" fill="#dfe8cf" stroke="#2b3a4a" stroke-width="2" stroke-linejoin="round"/>
<polygon points="0,0 52,-36.4 208,-36.4 156,0" fill="#cfdcbb" stroke="#2b3a4a" stroke-width="2" stroke-linejoin="round"/>
<polygon points="4,-1 54,-33.4 205,-33.4 153,-1" fill="#c3d1ad" stroke="#c3d1ad" stroke-width="2" stroke-linejoin="round"/>
<text x="78" y="96" font-size="13" text-anchor="middle" fill="#1d2733">60 cm</text>
<text x="-7" y="43" font-size="13" text-anchor="end" fill="#1d2733">30 cm</text>
<text x="190" y="73.8" font-size="13" text-anchor="start" fill="#1d2733">40 cm</text>
</svg>
:::

::: handskrift
typ: ma1a-lada
:::

::: textlosning
**a)** Ett rätblock har sex ytor. Lådan saknar lock, så det är fem ytor kvar: botten, två långsidor och två kortsidor.

**Svar:** 5 ytor

**b)** Vi räknar ut varje sorts yta:

$$ \text{botten:}\quad 60 \cdot 40 = 2\,400 $$

$$ \text{långsidor:}\quad 2 \cdot 60 \cdot 30 = 3\,600 $$

$$ \text{kortsidor:}\quad 2 \cdot 40 \cdot 30 = 2\,400 $$

$$ 2\,400 + 3\,600 + 2\,400 = 8\,400 $$

**Svar:** $8\,400\ \mathrm{cm}^2$
:::
:::

::: sammanfattning "Sammanfattning"
::: sampunkt "Volym"
- Basytans area gånger höjden.
- Rätblock: $V = l \cdot b \cdot h$
- Cylinder: $V = \pi \cdot r^2 \cdot h$
:::

::: sampunkt "Kon och klot"
- Kon: $V = \dfrac{\pi \cdot r^2 \cdot h}{3}$
- Klot: $V = \dfrac{4 \cdot \pi \cdot r^3}{3}$
- Formlerna står på formelbladet.
:::

::: sampunkt "Liter"
- $1\ \mathrm{dm}^3 = 1$ liter
- $1\ \mathrm{cm}^3 = 1\ \mathrm{ml}$
- Räkna i dm för att få liter.
:::

::: sampunkt "Begränsningsarea"
- Arean av alla ytor tillsammans.
- Räkna varje yta och lägg ihop.
- Rätblock: sex ytor, två och två lika.
:::
:::
