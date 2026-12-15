---
id: ma2a-6.2
title: Avstånd i koordinatsystem
course: Matematik nivå 2a
chapter: Geometri och matematikens historia
chapterNumber: 6
section: '6.2'
---

# Avstånd i koordinatsystem

Ritningar, kartor och styrda maskiner använder koordinatsystem. När två
punkter är kända går det att räkna ut hur långt det är mellan dem, utan
att mäta.

## Avståndet mellan två punkter

Ligger punkterna på samma vågräta eller lodräta linje räcker det att ta
skillnaden. Från $(2,\ 3)$ till $(7,\ 3)$ är avståndet $7 - 2 = 5$. Är sträckan
sned ritar man en rätvinklig triangel och använder Pythagoras sats.

::: formel "Avståndsformeln"
Avståndet $d$ mellan punkterna $(x_1,\ y_1)$ och $(x_2,\ y_2)$ är

$$
d = \sqrt{(x_2 - x_1)^2 + (y_2 - y_1)^2}
$$

::: härledning "Härledning — avståndsformeln"
Sträckan $d$ är hypotenusa i en rätvinklig triangel.

::: figur
<svg viewBox="-15 -197 288 212" width="391" height="288" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="Två punkter i ett koordinatsystem, den ena med koordinaterna x 1, y 1 och den andra med x 2, y 2. Avståndet d är hypotenusa i en rätvinklig triangel med kateterna x 2 minus x 1 och y 2 minus y 1."><line x1="-12" y1="0" x2="262" y2="0" stroke="#1f2530" stroke-width="1.5"/><polygon points="270,0 260,-4.5 260,4.5" fill="#1f2530"/><line x1="0" y1="12" x2="0" y2="-182" stroke="#1f2530" stroke-width="1.5"/><polygon points="0,-190 -4.5,-180 4.5,-180" fill="#1f2530"/><text x="270" y="-9" font-size="14" text-anchor="end" fill="#1f2530"><tspan font-style="italic">x</tspan></text><text x="9" y="-182" font-size="14" text-anchor="start" fill="#1f2530"><tspan font-style="italic">y</tspan></text><polygon points="50,-45 200,-45 200,-145" fill="#e9f0dc"/><line x1="50" y1="-45" x2="200" y2="-45" stroke="#2b3a4a" stroke-width="1.6" stroke-dasharray="6 4"/><line x1="200" y1="-45" x2="200" y2="-145" stroke="#2b3a4a" stroke-width="1.6" stroke-dasharray="6 4"/><line x1="50" y1="-45" x2="200" y2="-145" stroke="#2563c9" stroke-width="2.2"/><polyline points="189,-45 189,-56 200,-56" fill="none" stroke="#2b3a4a" stroke-width="1.3"/><circle cx="50" cy="-45" r="3.6" fill="#1f2530"/><circle cx="200" cy="-145" r="3.6" fill="#1f2530"/><text x="125" y="-26" font-size="14" text-anchor="middle" fill="#1f2530"><tspan font-style="italic">x</tspan>₂ − <tspan font-style="italic">x</tspan>₁</text><text x="208" y="-90" font-size="14" text-anchor="start" fill="#1f2530"><tspan font-style="italic">y</tspan>₂ − <tspan font-style="italic">y</tspan>₁</text><text x="116" y="-103" font-size="14" text-anchor="end" fill="#2563c9"><tspan font-style="italic">d</tspan></text><text x="46" y="-58" font-size="14" text-anchor="middle" fill="#1f2530">(<tspan font-style="italic">x</tspan>₁, <tspan font-style="italic">y</tspan>₁)</text><text x="200" y="-155" font-size="14" text-anchor="middle" fill="#1f2530">(<tspan font-style="italic">x</tspan>₂, <tspan font-style="italic">y</tspan>₂)</text></svg>
:::

Den vågräta kateten är skillnaden mellan *x*-koordinaterna, $x_2 - x_1$.
Den lodräta kateten är skillnaden mellan *y*-koordinaterna, $y_2 - y_1$.
Pythagoras sats ger

$$
d^2 = (x_2 - x_1)^2 + (y_2 - y_1)^2
$$

Ett avstånd är positivt, så vi tar den positiva roten:

$$
d = \sqrt{(x_2 - x_1)^2 + (y_2 - y_1)^2}
$$
:::
:::

Det spelar ingen roll vilken punkt som kallas 1 och vilken som kallas 2.
Skillnaden byter tecken, men kvadraten blir densamma: $3^2 = (-3)^2$.

## Mittpunkten

Punkten mitt emellan två andra punkter har ett *x* mitt emellan deras
*x*-koordinater och ett *y* mitt emellan deras *y*-koordinater. Mitt
emellan två tal ligger deras medelvärde.

::: formel "Mittpunkten"
Mittpunkten $(x_m,\ y_m)$ mellan punkterna $(x_1,\ y_1)$ och $(x_2,\ y_2)$ har koordinaterna

$$
x_m = \dfrac{x_1 + x_2}{2} \qquad y_m = \dfrac{y_1 + y_2}{2}
$$
:::

Lägg märke till skillnaden: minus i avståndsformeln, plus i formeln för
mittpunkten.

::: exempel "Exempel 1 — Avstånd och mittpunkt"
hjälpmedel: utan
**Punkterna $A = (-3,\ 1)$ och $B = (5,\ 7)$ är markerade i koordinatsystemet.<br>a) Bestäm avståndet mellan $A$ och $B$.<br>b) Bestäm mittpunkten på sträckan $AB$.**

::: figur
<svg viewBox="-115 -235 298 272" width="404" height="369" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="Koordinatsystem med punkterna A i minus 3, 1 och B i 5, 7, förbundna med en sträcka."><line x1="-104" y1="26" x2="-104" y2="-208" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="-78" y1="26" x2="-78" y2="-208" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="-52" y1="26" x2="-52" y2="-208" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="-26" y1="26" x2="-26" y2="-208" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0" y1="26" x2="0" y2="-208" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="26" y1="26" x2="26" y2="-208" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="52" y1="26" x2="52" y2="-208" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="78" y1="26" x2="78" y2="-208" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="104" y1="26" x2="104" y2="-208" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="130" y1="26" x2="130" y2="-208" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="156" y1="26" x2="156" y2="-208" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="-104" y1="26" x2="156" y2="26" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="-104" y1="0" x2="156" y2="0" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="-104" y1="-26" x2="156" y2="-26" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="-104" y1="-52" x2="156" y2="-52" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="-104" y1="-78" x2="156" y2="-78" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="-104" y1="-104" x2="156" y2="-104" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="-104" y1="-130" x2="156" y2="-130" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="-104" y1="-156" x2="156" y2="-156" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="-104" y1="-182" x2="156" y2="-182" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="-104" y1="-208" x2="156" y2="-208" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="-112" y1="0" x2="172" y2="0" stroke="#1f2530" stroke-width="1.6"/><polygon points="180,0 170,-4.5 170,4.5" fill="#1f2530"/><line x1="0" y1="34" x2="0" y2="-218" stroke="#1f2530" stroke-width="1.6"/><polygon points="0,-226 -4.5,-216 4.5,-216" fill="#1f2530"/><line x1="-78" y1="-26" x2="130" y2="-182" stroke="#2563c9" stroke-width="2.2"/><text x="180" y="-8" font-size="14" text-anchor="end" fill="#1f2530"><tspan font-style="italic">x</tspan></text><text x="9" y="-220" font-size="14" text-anchor="start" fill="#1f2530"><tspan font-style="italic">y</tspan></text><text x="26" y="16" font-size="12" text-anchor="middle" fill="#1f2530">1</text><text x="-6" y="-22" font-size="12" text-anchor="end" fill="#1f2530">1</text><circle cx="-78" cy="-26" r="3.6" fill="#1f2530"/><text x="-86" y="-30" font-size="14" text-anchor="end" fill="#1f2530">A</text><circle cx="130" cy="-182" r="3.6" fill="#1f2530"/><text x="138" y="-186" font-size="14" text-anchor="start" fill="#1f2530">B</text></svg>
:::

::: handskrift
typ: ma2a-avstand
:::

::: textlosning
**a)** Vi använder avståndsformeln,
$d = \sqrt{(x_2 - x_1)^2 + (y_2 - y_1)^2}$. Det negativa värdet $-3$ sätts in
med parentes:

$$
d = \sqrt{(5 - (-3))^2 + (7 - 1)^2}
$$

$$
d = \sqrt{8^2 + 6^2} = \sqrt{64 + 36}
$$

$$
d = \sqrt{100} = 10
$$

**Svar:** 10 längdenheter

**b)** Vi tar medelvärdet av *x*-koordinaterna och av *y*-koordinaterna:

$$
x_m = \dfrac{-3 + 5}{2} = \dfrac{2}{2} = 1
$$

$$
y_m = \dfrac{1 + 7}{2} = \dfrac{8}{2} = 4
$$

**Svar:** $(1,\ 4)$
:::
:::

::: exempel "Exempel 2 — Avstånd på en ritning"
hjälpmedel: räknare
::: variant standard
**På en karta över en park är en enhet 1 m i verkligheten. En lekplats finns i punkten $(2,\ 1)$ och en fontän i punkten $(9,\ 6)$.<br>a) Hur långt är det raka avståndet mellan punkterna? Svara med en decimal.<br>b) En bänk ska placeras mitt emellan punkterna. Bestäm platsens koordinater.**

::: handskrift
typ: ma2a-ritning
variant: standard
:::

::: textlosning
**a)** Avståndsformeln med $(x_1,\ y_1) = (2,\ 1)$ och $(x_2,\ y_2) = (9,\ 6)$:

$$ d = \sqrt{(9 - 2)^2 + (6 - 1)^2} $$

$$ d = \sqrt{7^2 + 5^2} = \sqrt{74} \approx 8{,}6 $$

**Svar:** 8,6 m

**b)** Mittpunkten är medelvärdet av *x*-koordinaterna och medelvärdet av *y*-koordinaterna:

$$ x_m = \dfrac{2 + 9}{2} = 5{,}5 $$

$$ y_m = \dfrac{1 + 6}{2} = 3{,}5 $$

**Svar:** $(5{,}5;\ 3{,}5)$
:::
:::

::: variant barn
**På en ritning över en förskolegård är en enhet 1 m i verkligheten. Gungan finns i punkten $(1,\ 2)$ och rutschkanan i punkten $(7,\ 6)$.<br>a) Hur långt är det raka avståndet mellan punkterna? Svara med en decimal.<br>b) En bänk ska placeras mitt emellan punkterna. Bestäm platsens koordinater.**

::: handskrift
typ: ma2a-ritning
variant: barn
:::

::: textlosning
**a)** Avståndsformeln med $(x_1,\ y_1) = (1,\ 2)$ och $(x_2,\ y_2) = (7,\ 6)$:

$$ d = \sqrt{(7 - 1)^2 + (6 - 2)^2} $$

$$ d = \sqrt{6^2 + 4^2} = \sqrt{52} \approx 7{,}2 $$

**Svar:** 7,2 m

**b)** Mittpunkten är medelvärdet av *x*-koordinaterna och medelvärdet av *y*-koordinaterna:

$$ x_m = \dfrac{1 + 7}{2} = 4 $$

$$ y_m = \dfrac{2 + 6}{2} = 4 $$

**Svar:** $(4,\ 4)$
:::
:::

::: variant bygg
**På en byggritning är en enhet 1 m i verkligheten. En stolpe finns i punkten $(2,\ 3)$ och en annan stolpe i punkten $(10,\ 8)$.<br>a) Hur långt är det raka avståndet mellan punkterna? Svara med en decimal.<br>b) En tredje stolpe ska placeras mitt emellan punkterna. Bestäm platsens koordinater.**

::: handskrift
typ: ma2a-ritning
variant: bygg
:::

::: textlosning
**a)** Avståndsformeln med $(x_1,\ y_1) = (2,\ 3)$ och $(x_2,\ y_2) = (10,\ 8)$:

$$ d = \sqrt{(10 - 2)^2 + (8 - 3)^2} $$

$$ d = \sqrt{8^2 + 5^2} = \sqrt{89} \approx 9{,}4 $$

**Svar:** 9,4 m

**b)** Mittpunkten är medelvärdet av *x*-koordinaterna och medelvärdet av *y*-koordinaterna:

$$ x_m = \dfrac{2 + 10}{2} = 6 $$

$$ y_m = \dfrac{3 + 8}{2} = 5{,}5 $$

**Svar:** $(6;\ 5{,}5)$
:::
:::

::: variant el
**På en elritning är en enhet 1 m i verkligheten. En elcentral finns i punkten $(1,\ 1)$ och ett vägguttag i punkten $(8,\ 5)$.<br>a) Hur långt är det raka avståndet mellan punkterna? Svara med en decimal.<br>b) En kopplingsdosa ska placeras mitt emellan punkterna. Bestäm platsens koordinater.**

::: handskrift
typ: ma2a-ritning
variant: el
:::

::: textlosning
**a)** Avståndsformeln med $(x_1,\ y_1) = (1,\ 1)$ och $(x_2,\ y_2) = (8,\ 5)$:

$$ d = \sqrt{(8 - 1)^2 + (5 - 1)^2} $$

$$ d = \sqrt{7^2 + 4^2} = \sqrt{65} \approx 8{,}1 $$

**Svar:** 8,1 m

**b)** Mittpunkten är medelvärdet av *x*-koordinaterna och medelvärdet av *y*-koordinaterna:

$$ x_m = \dfrac{1 + 8}{2} = 4{,}5 $$

$$ y_m = \dfrac{1 + 5}{2} = 3 $$

**Svar:** $(4{,}5;\ 3)$
:::
:::

::: variant fordon
**På en karta är en enhet 1 km i verkligheten. Ett lager finns i punkten $(3,\ 2)$ och en kund i punkten $(12,\ 6)$.<br>a) Hur långt är det raka avståndet mellan punkterna? Svara med en decimal.<br>b) En laddstation ska byggas mitt emellan punkterna. Bestäm platsens koordinater.**

::: handskrift
typ: ma2a-ritning
variant: fordon
:::

::: textlosning
**a)** Avståndsformeln med $(x_1,\ y_1) = (3,\ 2)$ och $(x_2,\ y_2) = (12,\ 6)$:

$$ d = \sqrt{(12 - 3)^2 + (6 - 2)^2} $$

$$ d = \sqrt{9^2 + 4^2} = \sqrt{97} \approx 9{,}8 $$

**Svar:** 9,8 km

**b)** Mittpunkten är medelvärdet av *x*-koordinaterna och medelvärdet av *y*-koordinaterna:

$$ x_m = \dfrac{3 + 12}{2} = 7{,}5 $$

$$ y_m = \dfrac{2 + 6}{2} = 4 $$

**Svar:** $(7{,}5;\ 4)$
:::
:::

::: variant frisor
**På en planritning av en salong är en enhet 1 m i verkligheten. En taklampa finns i punkten $(1,\ 2)$ och en annan taklampa i punkten $(6,\ 5)$.<br>a) Hur långt är det raka avståndet mellan punkterna? Svara med en decimal.<br>b) En tredje lampa ska sitta mitt emellan punkterna. Bestäm platsens koordinater.**

::: handskrift
typ: ma2a-ritning
variant: frisor
:::

::: textlosning
**a)** Avståndsformeln med $(x_1,\ y_1) = (1,\ 2)$ och $(x_2,\ y_2) = (6,\ 5)$:

$$ d = \sqrt{(6 - 1)^2 + (5 - 2)^2} $$

$$ d = \sqrt{5^2 + 3^2} = \sqrt{34} \approx 5{,}8 $$

**Svar:** 5,8 m

**b)** Mittpunkten är medelvärdet av *x*-koordinaterna och medelvärdet av *y*-koordinaterna:

$$ x_m = \dfrac{1 + 6}{2} = 3{,}5 $$

$$ y_m = \dfrac{2 + 5}{2} = 3{,}5 $$

**Svar:** $(3{,}5;\ 3{,}5)$
:::
:::

::: variant handel
**På en planritning av en butik är en enhet 1 m i verkligheten. Ingången finns i punkten $(2,\ 1)$ och kassan i punkten $(8,\ 4)$.<br>a) Hur långt är det raka avståndet mellan punkterna? Svara med en decimal.<br>b) En kampanjhylla ska placeras mitt emellan punkterna. Bestäm platsens koordinater.**

::: handskrift
typ: ma2a-ritning
variant: handel
:::

::: textlosning
**a)** Avståndsformeln med $(x_1,\ y_1) = (2,\ 1)$ och $(x_2,\ y_2) = (8,\ 4)$:

$$ d = \sqrt{(8 - 2)^2 + (4 - 1)^2} $$

$$ d = \sqrt{6^2 + 3^2} = \sqrt{45} \approx 6{,}7 $$

**Svar:** 6,7 m

**b)** Mittpunkten är medelvärdet av *x*-koordinaterna och medelvärdet av *y*-koordinaterna:

$$ x_m = \dfrac{2 + 8}{2} = 5 $$

$$ y_m = \dfrac{1 + 4}{2} = 2{,}5 $$

**Svar:** $(5;\ 2{,}5)$
:::
:::

::: variant hotell
**På en karta över hotellets trädgård är en enhet 1 m i verkligheten. En stolpe till en ljusslinga finns i punkten $(2,\ 2)$ och en annan stolpe i punkten $(11,\ 7)$.<br>a) Hur långt är det raka avståndet mellan punkterna? Svara med en decimal.<br>b) En stödstolpe ska placeras mitt emellan punkterna. Bestäm platsens koordinater.**

::: handskrift
typ: ma2a-ritning
variant: hotell
:::

::: textlosning
**a)** Avståndsformeln med $(x_1,\ y_1) = (2,\ 2)$ och $(x_2,\ y_2) = (11,\ 7)$:

$$ d = \sqrt{(11 - 2)^2 + (7 - 2)^2} $$

$$ d = \sqrt{9^2 + 5^2} = \sqrt{106} \approx 10{,}3 $$

**Svar:** 10,3 m

**b)** Mittpunkten är medelvärdet av *x*-koordinaterna och medelvärdet av *y*-koordinaterna:

$$ x_m = \dfrac{2 + 11}{2} = 6{,}5 $$

$$ y_m = \dfrac{2 + 7}{2} = 4{,}5 $$

**Svar:** $(6{,}5;\ 4{,}5)$
:::
:::

::: variant industri
**På en ritning av en plåt är en enhet 1 cm i verkligheten. Ett borrhål finns i punkten $(3,\ 2)$ och ett annat borrhål i punkten $(9,\ 7)$.<br>a) Hur långt är det raka avståndet mellan punkterna? Svara med en decimal.<br>b) Ett tredje hål ska borras mitt emellan punkterna. Bestäm platsens koordinater.**

::: handskrift
typ: ma2a-ritning
variant: industri
:::

::: textlosning
**a)** Avståndsformeln med $(x_1,\ y_1) = (3,\ 2)$ och $(x_2,\ y_2) = (9,\ 7)$:

$$ d = \sqrt{(9 - 3)^2 + (7 - 2)^2} $$

$$ d = \sqrt{6^2 + 5^2} = \sqrt{61} \approx 7{,}8 $$

**Svar:** 7,8 cm

**b)** Mittpunkten är medelvärdet av *x*-koordinaterna och medelvärdet av *y*-koordinaterna:

$$ x_m = \dfrac{3 + 9}{2} = 6 $$

$$ y_m = \dfrac{2 + 7}{2} = 4{,}5 $$

**Svar:** $(6;\ 4{,}5)$
:::
:::

::: variant natur
**På en karta över en hage är en enhet 1 m i verkligheten. En hörnstolpe finns i punkten $(10,\ 20)$ och nästa hörnstolpe i punkten $(70,\ 60)$.<br>a) Hur långt är det raka avståndet mellan punkterna? Svara med en decimal.<br>b) En grind ska placeras mitt emellan punkterna. Bestäm platsens koordinater.**

::: handskrift
typ: ma2a-ritning
variant: natur
:::

::: textlosning
**a)** Avståndsformeln med $(x_1,\ y_1) = (10,\ 20)$ och $(x_2,\ y_2) = (70,\ 60)$:

$$ d = \sqrt{(70 - 10)^2 + (60 - 20)^2} $$

$$ d = \sqrt{60^2 + 40^2} = \sqrt{5\,200} \approx 72{,}1 $$

**Svar:** 72,1 m

**b)** Mittpunkten är medelvärdet av *x*-koordinaterna och medelvärdet av *y*-koordinaterna:

$$ x_m = \dfrac{10 + 70}{2} = 40 $$

$$ y_m = \dfrac{20 + 60}{2} = 40 $$

**Svar:** $(40,\ 40)$
:::
:::

::: variant restaurang
**På en planritning av ett kök är en enhet 1 m i verkligheten. Spisen finns i punkten $(1,\ 2)$ och diskbänken i punkten $(7,\ 4)$.<br>a) Hur långt är det raka avståndet mellan punkterna? Svara med en decimal.<br>b) Ett arbetsbord ska placeras mitt emellan punkterna. Bestäm platsens koordinater.**

::: handskrift
typ: ma2a-ritning
variant: restaurang
:::

::: textlosning
**a)** Avståndsformeln med $(x_1,\ y_1) = (1,\ 2)$ och $(x_2,\ y_2) = (7,\ 4)$:

$$ d = \sqrt{(7 - 1)^2 + (4 - 2)^2} $$

$$ d = \sqrt{6^2 + 2^2} = \sqrt{40} \approx 6{,}3 $$

**Svar:** 6,3 m

**b)** Mittpunkten är medelvärdet av *x*-koordinaterna och medelvärdet av *y*-koordinaterna:

$$ x_m = \dfrac{1 + 7}{2} = 4 $$

$$ y_m = \dfrac{2 + 4}{2} = 3 $$

**Svar:** $(4,\ 3)$
:::
:::

::: variant vvs
**På en rörritning är en enhet 1 m i verkligheten. En pump finns i punkten $(2,\ 1)$ och ett element i punkten $(7,\ 8)$.<br>a) Hur långt är det raka avståndet mellan punkterna? Svara med en decimal.<br>b) En ventil ska placeras mitt emellan punkterna. Bestäm platsens koordinater.**

::: handskrift
typ: ma2a-ritning
variant: vvs
:::

::: textlosning
**a)** Avståndsformeln med $(x_1,\ y_1) = (2,\ 1)$ och $(x_2,\ y_2) = (7,\ 8)$:

$$ d = \sqrt{(7 - 2)^2 + (8 - 1)^2} $$

$$ d = \sqrt{5^2 + 7^2} = \sqrt{74} \approx 8{,}6 $$

**Svar:** 8,6 m

**b)** Mittpunkten är medelvärdet av *x*-koordinaterna och medelvärdet av *y*-koordinaterna:

$$ x_m = \dfrac{2 + 7}{2} = 4{,}5 $$

$$ y_m = \dfrac{1 + 8}{2} = 4{,}5 $$

**Svar:** $(4{,}5;\ 4{,}5)$
:::
:::

::: variant vard
**På en planritning av ett vårdboende är en enhet 1 m i verkligheten. Expeditionen finns i punkten $(2,\ 3)$ och ett vårdrum i punkten $(12,\ 8)$.<br>a) Hur långt är det raka avståndet mellan punkterna? Svara med en decimal.<br>b) En larmsändare ska sitta mitt emellan punkterna. Bestäm platsens koordinater.**

::: handskrift
typ: ma2a-ritning
variant: vard
:::

::: textlosning
**a)** Avståndsformeln med $(x_1,\ y_1) = (2,\ 3)$ och $(x_2,\ y_2) = (12,\ 8)$:

$$ d = \sqrt{(12 - 2)^2 + (8 - 3)^2} $$

$$ d = \sqrt{10^2 + 5^2} = \sqrt{125} \approx 11{,}2 $$

**Svar:** 11,2 m

**b)** Mittpunkten är medelvärdet av *x*-koordinaterna och medelvärdet av *y*-koordinaterna:

$$ x_m = \dfrac{2 + 12}{2} = 7 $$

$$ y_m = \dfrac{3 + 8}{2} = 5{,}5 $$

**Svar:** $(7;\ 5{,}5)$
:::
:::
:::

::: exempel "Exempel 3 — Är triangeln rätvinklig?"
hjälpmedel: utan
**En triangel har hörnen $A = (1,\ 2)$, $B = (5,\ 4)$ och $C = (3,\ 8)$. Undersök om triangeln är rätvinklig.**

::: figur
<svg viewBox="-37 -261 246 298" width="334" height="404" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="Triangel i ett koordinatsystem med hörnen A i 1, 2, B i 5, 4 och C i 3, 8."><line x1="-26" y1="26" x2="-26" y2="-234" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0" y1="26" x2="0" y2="-234" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="26" y1="26" x2="26" y2="-234" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="52" y1="26" x2="52" y2="-234" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="78" y1="26" x2="78" y2="-234" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="104" y1="26" x2="104" y2="-234" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="130" y1="26" x2="130" y2="-234" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="156" y1="26" x2="156" y2="-234" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="182" y1="26" x2="182" y2="-234" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="-26" y1="26" x2="182" y2="26" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="-26" y1="0" x2="182" y2="0" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="-26" y1="-26" x2="182" y2="-26" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="-26" y1="-52" x2="182" y2="-52" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="-26" y1="-78" x2="182" y2="-78" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="-26" y1="-104" x2="182" y2="-104" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="-26" y1="-130" x2="182" y2="-130" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="-26" y1="-156" x2="182" y2="-156" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="-26" y1="-182" x2="182" y2="-182" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="-26" y1="-208" x2="182" y2="-208" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="-26" y1="-234" x2="182" y2="-234" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="-34" y1="0" x2="198" y2="0" stroke="#1f2530" stroke-width="1.6"/><polygon points="206,0 196,-4.5 196,4.5" fill="#1f2530"/><line x1="0" y1="34" x2="0" y2="-244" stroke="#1f2530" stroke-width="1.6"/><polygon points="0,-252 -4.5,-242 4.5,-242" fill="#1f2530"/><polygon points="26,-52 130,-104 78,-208" fill="rgba(37,99,201,0.10)" stroke="#2563c9" stroke-width="2.2" stroke-linejoin="round"/><text x="206" y="-8" font-size="14" text-anchor="end" fill="#1f2530"><tspan font-style="italic">x</tspan></text><text x="9" y="-246" font-size="14" text-anchor="start" fill="#1f2530"><tspan font-style="italic">y</tspan></text><text x="26" y="16" font-size="12" text-anchor="middle" fill="#1f2530">1</text><text x="-6" y="-22" font-size="12" text-anchor="end" fill="#1f2530">1</text><circle cx="26" cy="-52" r="3.6" fill="#1f2530"/><text x="18" y="-48" font-size="14" text-anchor="end" fill="#1f2530">A</text><circle cx="130" cy="-104" r="3.6" fill="#1f2530"/><text x="138" y="-99" font-size="14" text-anchor="start" fill="#1f2530">B</text><circle cx="78" cy="-208" r="3.6" fill="#1f2530"/><text x="86" y="-212" font-size="14" text-anchor="start" fill="#1f2530">C</text></svg>
:::

::: handskrift
typ: ma2a-hornkoord
:::

::: textlosning
Vi beräknar sidornas kvadrater med $d^2 = (x_2 - x_1)^2 + (y_2 - y_1)^2$. Då
slipper vi rötterna.

$$
AB^2 = (5 - 1)^2 + (4 - 2)^2 = 16 + 4 = 20
$$

$$
BC^2 = (3 - 5)^2 + (8 - 4)^2 = 4 + 16 = 20
$$

$$
AC^2 = (3 - 1)^2 + (8 - 2)^2 = 4 + 36 = 40
$$

$AC$ är den längsta sidan. Vi jämför med summan av de två andra sidornas
kvadrater:

$$
AB^2 + BC^2 = 20 + 20 = 40 = AC^2
$$

Sidorna uppfyller Pythagoras sats, så vinkeln mitt emot $AC$ är rät.

**Svar:** Ja, den räta vinkeln är vid $B$.
:::
:::

::: sammanfattning "Sammanfattning"
::: sampunkt "Avståndsformeln"
- $d = \sqrt{(x_2 - x_1)^2 + (y_2 - y_1)^2}$
- Pythagoras sats med skillnaderna i *x*-led och *y*-led som kateter.
:::

::: sampunkt "Mittpunkten"
- $x_m = \dfrac{x_1 + x_2}{2}$
- $y_m = \dfrac{y_1 + y_2}{2}$
- Medelvärdet av koordinaterna.
:::

::: sampunkt "Negativa koordinater"
- Sätt in med parentes: $5 - (-3) = 8$.
- Punkternas ordning spelar ingen roll.
:::

::: sampunkt "Rätvinklig triangel?"
- Räkna ut de tre sidornas kvadrater.
- Är de två minsta tillsammans lika med den största är vinkeln rät.
:::
:::
