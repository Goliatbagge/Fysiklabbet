---
id: ma1a-7.1
title: Omkrets och area
course: Matematik nivå 1a
chapter: Geometri
chapterNumber: 7
section: '7.1'
---

# Omkrets och area

Hur lång list behövs runt ett golv, och hur mycket golv ska man köpa?
Listen räknas ut med **omkretsen**, sträckan runt hela figuren. Golvet
räknas ut med **arean**, hur stor yta figuren täcker. Omkrets mäts i
meter eller centimeter, area i kvadratmeter ($\mathrm{m}^2$) eller kvadratcentimeter
($\mathrm{cm}^2$).

## Rektangel och triangel

::: formel "Area av rektangel och triangel"
$$ A_{\text{rektangel}} = b \cdot h \qquad A_{\text{triangel}} = \dfrac{b \cdot h}{2} $$

där
- $b$ = bas
- $h$ = höjd
:::

En triangel är en halv rektangel. Därför delar man med 2. Höjden ska
mätas **vinkelrätt** mot basen, från toppen rakt ned, inte längs en
sned sida.

::: figur
<svg viewBox="-4 -4 188 127.9" width="275" height="187" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, sans-serif" role="img" aria-label="En triangel med basen b längs underkanten. Höjden h går streckad från toppen rakt ned mot basen och bildar en rät vinkel med den.">
<polygon points="0,100 180,100 120,0" fill="#e9f0dc" stroke="#2b3a4a" stroke-width="2" stroke-linejoin="round"/>
<line x1="120" y1="0" x2="120" y2="100" stroke="#2b3a4a" stroke-width="1.4" stroke-dasharray="5 4" stroke-linecap="butt"/>
<polyline points="129,100 129,91 120,91" fill="none" stroke="#2b3a4a" stroke-width="1.2"/>
<text x="90" y="118" font-size="13" text-anchor="middle" fill="#1d2733">basen <tspan font-style="italic">b</tspan></text>
<text x="127" y="54" font-size="13" text-anchor="start" fill="#1d2733">höjden <tspan font-style="italic">h</tspan></text>
</svg>
:::

Omkretsen får man genom att lägga ihop alla sidor.

::: exempel "Exempel 1 — Rektangel och triangel"
hjälpmedel: utan
**Figuren visar en rektangel och en triangel.<br>a) Beräkna rektangelns omkrets.<br>b) Beräkna rektangelns area.<br>c) Beräkna triangelns area.**

::: figur
<svg viewBox="-37.8 -4 431.8 127.9" width="631" height="187" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, sans-serif" role="img" aria-label="En rektangel med sidorna 8 cm och 5 cm, och en triangel med basen 8 cm och höjden 5 cm. Höjden är ritad streckad från toppen rakt ned mot basen.">
<polygon points="0,0 160,0 160,100 0,100" fill="#e9f0dc" stroke="#2b3a4a" stroke-width="2" stroke-linejoin="round"/>
<text x="80" y="118" font-size="13" text-anchor="middle" fill="#1d2733">8 cm</text>
<text x="-7" y="54" font-size="13" text-anchor="end" fill="#1d2733">5 cm</text>
<polygon points="230,100 390,100 290,0" fill="#e9f0dc" stroke="#2b3a4a" stroke-width="2" stroke-linejoin="round"/>
<line x1="290" y1="0" x2="290" y2="100" stroke="#2b3a4a" stroke-width="1.4" stroke-dasharray="5 4" stroke-linecap="butt"/>
<polyline points="299,100 299,91 290,91" fill="none" stroke="#2b3a4a" stroke-width="1.2"/>
<text x="310" y="118" font-size="13" text-anchor="middle" fill="#1d2733">8 cm</text>
<text x="284" y="64" font-size="13" text-anchor="end" fill="#1d2733">5 cm</text>
</svg>
:::

::: handskrift
typ: ma1a-rekttri
:::

::: textlosning
**a)** Omkretsen är alla fyra sidorna tillsammans:

$$ 8 + 5 + 8 + 5 = 26 $$

**Svar:** 26 cm

**b)** Arean är basen gånger höjden:

$$ A = 8 \cdot 5 = 40 $$

**Svar:** $40\ \mathrm{cm}^2$

**c)** Triangeln har samma bas och höjd, så den är hälften så stor:

$$ A = \dfrac{8 \cdot 5}{2} = \dfrac{40}{2} = 20 $$

**Svar:** $20\ \mathrm{cm}^2$
:::
:::

## Sammansatta figurer

Ett rum, en altan eller en tomt är sällan en enda rektangel. Då delar man
figuren i rektanglar och trianglar, räknar ut varje del för sig och
lägger ihop.

::: exempel "Exempel 2 — En L-formad yta"
hjälpmedel: räknare
::: variant standard
**Amir ska bygga en L-formad altan med måtten i figuren. Trallen kostar 320 kr per $\mathrm{m}^2$.<br>a) Hur stor är arean?<br>b) Vad kostar trallen till hela altanen?**

::: figur
<svg viewBox="-31.8 -20.4 267.5 214.2" width="391" height="313" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, sans-serif" role="img" aria-label="En L-formad yta. Underkanten är 6 m och vänsterkanten 5 m. Överkanten är 3,5 m, och högerkanten upp till hacket är 3 m.">
<polygon points="0,170 204,170 204,68 119,68 119,0 0,0" fill="#e9f0dc" stroke="#2b3a4a" stroke-width="2" stroke-linejoin="round"/>
<text x="102" y="188" font-size="13" text-anchor="middle" fill="#1d2733">6 m</text>
<text x="-7" y="89" font-size="13" text-anchor="end" fill="#1d2733">5 m</text>
<text x="59.5" y="-8" font-size="13" text-anchor="middle" fill="#1d2733">3,5 m</text>
<text x="211" y="123" font-size="13" text-anchor="start" fill="#1d2733">3 m</text>
</svg>
:::

::: handskrift
typ: ma1a-lyta
variant: standard
:::

::: textlosning
**a)** Vi delar ytan i två rektanglar med ett vågrätt streck. Den nedre rektangeln är 6 m lång och 5 − 2 = 3 m hög. Den övre är 3,5 m lång och 2 m hög.

$$ A_1 = 6 \cdot 3 = 18\ \mathrm{m}^2 $$

$$ A_2 = 3{,}5 \cdot 2 = 7\ \mathrm{m}^2 $$

$$ A = 18 + 7 = 25\ \mathrm{m}^2 $$

**Svar:** $25\ \mathrm{m}^2$

**b)** Vi multiplicerar arean med priset per kvadratmeter:

$$ 25 \cdot 320 = 8\,000 $$

**Svar:** Trallen kostar 8 000 kr.
:::
:::

::: variant barn
**Förskolan ska lägga konstgräs på en L-formad del av gården med måtten i figuren. Konstgräset kostar 350 kr per $\mathrm{m}^2$.<br>a) Hur stor är arean?<br>b) Vad kostar konstgräset?**

::: figur
<svg viewBox="-31.8 -20.4 293.5 197.6" width="429" height="289" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, sans-serif" role="img" aria-label="En L-formad yta. Underkanten är 9 m och vänsterkanten 6 m. Överkanten är 5 m, och högerkanten upp till hacket är 4 m.">
<polygon points="0,153.3 230,153.3 230,51.1 127.8,51.1 127.8,0 0,0" fill="#e9f0dc" stroke="#2b3a4a" stroke-width="2" stroke-linejoin="round"/>
<text x="115" y="171.3" font-size="13" text-anchor="middle" fill="#1d2733">9 m</text>
<text x="-7" y="80.7" font-size="13" text-anchor="end" fill="#1d2733">6 m</text>
<text x="63.9" y="-8" font-size="13" text-anchor="middle" fill="#1d2733">5 m</text>
<text x="237" y="106.2" font-size="13" text-anchor="start" fill="#1d2733">4 m</text>
</svg>
:::

::: handskrift
typ: ma1a-lyta
variant: barn
:::

::: textlosning
**a)** Vi delar ytan i två rektanglar med ett vågrätt streck. Den nedre rektangeln är 9 m lång och 6 − 2 = 4 m hög. Den övre är 5 m lång och 2 m hög.

$$ A_1 = 9 \cdot 4 = 36\ \mathrm{m}^2 $$

$$ A_2 = 5 \cdot 2 = 10\ \mathrm{m}^2 $$

$$ A = 36 + 10 = 46\ \mathrm{m}^2 $$

**Svar:** $46\ \mathrm{m}^2$

**b)** Vi multiplicerar arean med priset per kvadratmeter:

$$ 46 \cdot 350 = 16\,100 $$

**Svar:** Konstgräset kostar 16 100 kr.
:::
:::

::: variant bygg
**Ett L-format rum ska få nytt laminatgolv. Måtten står i figuren. Laminatet kostar 249 kr per $\mathrm{m}^2$.<br>a) Hur stor är arean?<br>b) Vad kostar laminatet till hela rummet?**

::: figur
<svg viewBox="-31.8 -20.4 293.5 203.9" width="429" height="298" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, sans-serif" role="img" aria-label="En L-formad yta. Underkanten är 7,2 m och vänsterkanten 5 m. Överkanten är 4,2 m, och högerkanten upp till hacket är 3 m.">
<polygon points="0,159.7 230,159.7 230,63.9 134.2,63.9 134.2,0 0,0" fill="#e9f0dc" stroke="#2b3a4a" stroke-width="2" stroke-linejoin="round"/>
<text x="115" y="177.7" font-size="13" text-anchor="middle" fill="#1d2733">7,2 m</text>
<text x="-7" y="83.9" font-size="13" text-anchor="end" fill="#1d2733">5 m</text>
<text x="67.1" y="-8" font-size="13" text-anchor="middle" fill="#1d2733">4,2 m</text>
<text x="237" y="115.8" font-size="13" text-anchor="start" fill="#1d2733">3 m</text>
</svg>
:::

::: handskrift
typ: ma1a-lyta
variant: bygg
:::

::: textlosning
**a)** Vi delar ytan i två rektanglar med ett vågrätt streck. Den nedre rektangeln är 7,2 m lång och 5 − 2 = 3 m hög. Den övre är 4,2 m lång och 2 m hög.

$$ A_1 = 7{,}2 \cdot 3 = 21{,}6\ \mathrm{m}^2 $$

$$ A_2 = 4{,}2 \cdot 2 = 8{,}4\ \mathrm{m}^2 $$

$$ A = 21{,}6 + 8{,}4 = 30\ \mathrm{m}^2 $$

**Svar:** $30\ \mathrm{m}^2$

**b)** Vi multiplicerar arean med priset per kvadratmeter:

$$ 30 \cdot 249 = 7\,470 $$

**Svar:** Laminatet kostar 7 470 kr.
:::
:::

::: variant el
**Leila ska lägga elektrisk golvvärme i ett L-format badrum med måtten i figuren. Golvvärmen ska ge 100 W per $\mathrm{m}^2$.<br>a) Hur stor är arean?<br>b) Hur stor effekt ska golvvärmen ha?**

::: figur
<svg viewBox="-41.6 -20.4 295.7 214.2" width="432" height="313" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, sans-serif" role="img" aria-label="En L-formad yta. Underkanten är 3 m och vänsterkanten 2,4 m. Överkanten är 1,8 m, och högerkanten upp till hacket är 1,5 m.">
<polygon points="0,170 212.5,170 212.5,63.8 127.5,63.8 127.5,0 0,0" fill="#e9f0dc" stroke="#2b3a4a" stroke-width="2" stroke-linejoin="round"/>
<text x="106.3" y="188" font-size="13" text-anchor="middle" fill="#1d2733">3 m</text>
<text x="-7" y="89" font-size="13" text-anchor="end" fill="#1d2733">2,4 m</text>
<text x="63.8" y="-8" font-size="13" text-anchor="middle" fill="#1d2733">1,8 m</text>
<text x="219.5" y="120.9" font-size="13" text-anchor="start" fill="#1d2733">1,5 m</text>
</svg>
:::

::: handskrift
typ: ma1a-lyta
variant: el
:::

::: textlosning
**a)** Vi delar ytan i två rektanglar med ett vågrätt streck. Den nedre rektangeln är 3 m lång och 2,4 − 0,9 = 1,5 m hög. Den övre är 1,8 m lång och 0,9 m hög.

$$ A_1 = 3 \cdot 1{,}5 = 4{,}5\ \mathrm{m}^2 $$

$$ A_2 = 1{,}8 \cdot 0{,}9 = 1{,}62\ \mathrm{m}^2 $$

$$ A = 4{,}5 + 1{,}62 = 6{,}12\ \mathrm{m}^2 $$

**Svar:** $6{,}12\ \mathrm{m}^2$

**b)** Vi multiplicerar arean med åtgången per kvadratmeter:

$$ 6{,}12 \cdot 100 = 612 $$

**Svar:** Golvvärmen ska ha effekten 612 W.
:::
:::

::: variant fordon
**Verkstadens L-formade golv ska målas med epoxifärg. Måtten står i figuren. Det går åt 0,4 liter färg per $\mathrm{m}^2$.<br>a) Hur stor är arean?<br>b) Hur mycket färg går åt?**

::: figur
<svg viewBox="-38.8 -20.4 274.5 214.2" width="401" height="313" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, sans-serif" role="img" aria-label="En L-formad yta. Underkanten är 12 m och vänsterkanten 10 m. Överkanten är 8 m, och högerkanten upp till hacket är 7 m.">
<polygon points="0,170 204,170 204,51 136,51 136,0 0,0" fill="#e9f0dc" stroke="#2b3a4a" stroke-width="2" stroke-linejoin="round"/>
<text x="102" y="188" font-size="13" text-anchor="middle" fill="#1d2733">12 m</text>
<text x="-7" y="89" font-size="13" text-anchor="end" fill="#1d2733">10 m</text>
<text x="68" y="-8" font-size="13" text-anchor="middle" fill="#1d2733">8 m</text>
<text x="211" y="114.5" font-size="13" text-anchor="start" fill="#1d2733">7 m</text>
</svg>
:::

::: handskrift
typ: ma1a-lyta
variant: fordon
:::

::: textlosning
**a)** Vi delar ytan i två rektanglar med ett vågrätt streck. Den nedre rektangeln är 12 m lång och 10 − 3 = 7 m hög. Den övre är 8 m lång och 3 m hög.

$$ A_1 = 12 \cdot 7 = 84\ \mathrm{m}^2 $$

$$ A_2 = 8 \cdot 3 = 24\ \mathrm{m}^2 $$

$$ A = 84 + 24 = 108\ \mathrm{m}^2 $$

**Svar:** $108\ \mathrm{m}^2$

**b)** Vi multiplicerar arean med åtgången per kvadratmeter:

$$ 108 \cdot 0{,}4 = 43{,}2 $$

**Svar:** Det går åt 43,2 liter färg.
:::
:::

::: variant frisor
**Salongen ska få nytt vinylgolv. Lokalen är L-formad med måtten i figuren. Vinylgolvet kostar 280 kr per $\mathrm{m}^2$.<br>a) Hur stor är arean?<br>b) Vad kostar vinylgolvet?**

::: figur
<svg viewBox="-31.8 -20.4 300 214.2" width="438" height="313" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, sans-serif" role="img" aria-label="En L-formad yta. Underkanten är 8 m och vänsterkanten 6 m. Överkanten är 5 m, och högerkanten upp till hacket är 3,5 m.">
<polygon points="0,170 226.7,170 226.7,70.8 141.7,70.8 141.7,0 0,0" fill="#e9f0dc" stroke="#2b3a4a" stroke-width="2" stroke-linejoin="round"/>
<text x="113.3" y="188" font-size="13" text-anchor="middle" fill="#1d2733">8 m</text>
<text x="-7" y="89" font-size="13" text-anchor="end" fill="#1d2733">6 m</text>
<text x="70.8" y="-8" font-size="13" text-anchor="middle" fill="#1d2733">5 m</text>
<text x="233.7" y="124.4" font-size="13" text-anchor="start" fill="#1d2733">3,5 m</text>
</svg>
:::

::: handskrift
typ: ma1a-lyta
variant: frisor
:::

::: textlosning
**a)** Vi delar ytan i två rektanglar med ett vågrätt streck. Den nedre rektangeln är 8 m lång och 6 − 2,5 = 3,5 m hög. Den övre är 5 m lång och 2,5 m hög.

$$ A_1 = 8 \cdot 3{,}5 = 28\ \mathrm{m}^2 $$

$$ A_2 = 5 \cdot 2{,}5 = 12{,}5\ \mathrm{m}^2 $$

$$ A = 28 + 12{,}5 = 40{,}5\ \mathrm{m}^2 $$

**Svar:** $40{,}5\ \mathrm{m}^2$

**b)** Vi multiplicerar arean med priset per kvadratmeter:

$$ 40{,}5 \cdot 280 = 11\,340 $$

**Svar:** Vinylgolvet kostar 11 340 kr.
:::
:::

::: variant handel
**En butik hyr en L-formad lokal med måtten i figuren. Hyran är 1 800 kr per $\mathrm{m}^2$ och år.<br>a) Hur stor är arean?<br>b) Hur stor är hyran för ett år?**

::: figur
<svg viewBox="-38.8 -20.4 304.2 214.2" width="445" height="313" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, sans-serif" role="img" aria-label="En L-formad yta. Underkanten är 20 m och vänsterkanten 15 m. Överkanten är 12 m, och högerkanten upp till hacket är 10 m.">
<polygon points="0,170 226.7,170 226.7,56.7 136,56.7 136,0 0,0" fill="#e9f0dc" stroke="#2b3a4a" stroke-width="2" stroke-linejoin="round"/>
<text x="113.3" y="188" font-size="13" text-anchor="middle" fill="#1d2733">20 m</text>
<text x="-7" y="89" font-size="13" text-anchor="end" fill="#1d2733">15 m</text>
<text x="68" y="-8" font-size="13" text-anchor="middle" fill="#1d2733">12 m</text>
<text x="233.7" y="117.3" font-size="13" text-anchor="start" fill="#1d2733">10 m</text>
</svg>
:::

::: handskrift
typ: ma1a-lyta
variant: handel
:::

::: textlosning
**a)** Vi delar ytan i två rektanglar med ett vågrätt streck. Den nedre rektangeln är 20 m lång och 15 − 5 = 10 m hög. Den övre är 12 m lång och 5 m hög.

$$ A_1 = 20 \cdot 10 = 200\ \mathrm{m}^2 $$

$$ A_2 = 12 \cdot 5 = 60\ \mathrm{m}^2 $$

$$ A = 200 + 60 = 260\ \mathrm{m}^2 $$

**Svar:** $260\ \mathrm{m}^2$

**b)** Vi multiplicerar arean med priset per kvadratmeter:

$$ 260 \cdot 1\,800 = 468\,000 $$

**Svar:** Hyran är 468 000 kr per år.
:::
:::

::: variant hotell
**Hotellets L-formade lobby ska få ny heltäckningsmatta. Måtten står i figuren. Mattan kostar 450 kr per $\mathrm{m}^2$.<br>a) Hur stor är arean?<br>b) Vad kostar mattan?**

::: figur
<svg viewBox="-31.8 -20.4 276 214.2" width="403" height="313" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, sans-serif" role="img" aria-label="En L-formad yta. Underkanten är 10 m och vänsterkanten 8 m. Överkanten är 6 m, och högerkanten upp till hacket är 5 m.">
<polygon points="0,170 212.5,170 212.5,63.8 127.5,63.8 127.5,0 0,0" fill="#e9f0dc" stroke="#2b3a4a" stroke-width="2" stroke-linejoin="round"/>
<text x="106.3" y="188" font-size="13" text-anchor="middle" fill="#1d2733">10 m</text>
<text x="-7" y="89" font-size="13" text-anchor="end" fill="#1d2733">8 m</text>
<text x="63.8" y="-8" font-size="13" text-anchor="middle" fill="#1d2733">6 m</text>
<text x="219.5" y="120.9" font-size="13" text-anchor="start" fill="#1d2733">5 m</text>
</svg>
:::

::: handskrift
typ: ma1a-lyta
variant: hotell
:::

::: textlosning
**a)** Vi delar ytan i två rektanglar med ett vågrätt streck. Den nedre rektangeln är 10 m lång och 8 − 3 = 5 m hög. Den övre är 6 m lång och 3 m hög.

$$ A_1 = 10 \cdot 5 = 50\ \mathrm{m}^2 $$

$$ A_2 = 6 \cdot 3 = 18\ \mathrm{m}^2 $$

$$ A = 50 + 18 = 68\ \mathrm{m}^2 $$

**Svar:** $68\ \mathrm{m}^2$

**b)** Vi multiplicerar arean med priset per kvadratmeter:

$$ 68 \cdot 450 = 30\,600 $$

**Svar:** Mattan kostar 30 600 kr.
:::
:::

::: variant industri
**En L-formad detalj skärs ut ur 2 mm stålplåt. Måtten står i figuren. Plåten väger 15,7 kg per $\mathrm{m}^2$.<br>a) Hur stor är arean?<br>b) Hur mycket väger detaljen?**

::: figur
<svg viewBox="-41.6 -20.4 313.2 197.6" width="458" height="289" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, sans-serif" role="img" aria-label="En L-formad yta. Underkanten är 1,2 m och vänsterkanten 0,8 m. Överkanten är 0,7 m, och högerkanten upp till hacket är 0,5 m.">
<polygon points="0,153.3 230,153.3 230,57.5 134.2,57.5 134.2,0 0,0" fill="#e9f0dc" stroke="#2b3a4a" stroke-width="2" stroke-linejoin="round"/>
<text x="115" y="171.3" font-size="13" text-anchor="middle" fill="#1d2733">1,2 m</text>
<text x="-7" y="80.7" font-size="13" text-anchor="end" fill="#1d2733">0,8 m</text>
<text x="67.1" y="-8" font-size="13" text-anchor="middle" fill="#1d2733">0,7 m</text>
<text x="237" y="109.4" font-size="13" text-anchor="start" fill="#1d2733">0,5 m</text>
</svg>
:::

::: handskrift
typ: ma1a-lyta
variant: industri
:::

::: textlosning
**a)** Vi delar ytan i två rektanglar med ett vågrätt streck. Den nedre rektangeln är 1,2 m lång och 0,8 − 0,3 = 0,5 m hög. Den övre är 0,7 m lång och 0,3 m hög.

$$ A_1 = 1{,}2 \cdot 0{,}5 = 0{,}6\ \mathrm{m}^2 $$

$$ A_2 = 0{,}7 \cdot 0{,}3 = 0{,}21\ \mathrm{m}^2 $$

$$ A = 0{,}6 + 0{,}21 = 0{,}81\ \mathrm{m}^2 $$

**Svar:** $0{,}81\ \mathrm{m}^2$

**b)** Vi multiplicerar arean med åtgången per kvadratmeter:

$$ 0{,}81 \cdot 15{,}7 = 12{,}717 \approx 12{,}7 $$

**Svar:** Detaljen väger cirka 12,7 kg.
:::
:::

::: variant natur
**Ett L-format odlingsland ska kalkas. Måtten står i figuren. Det behövs 0,2 kg kalk per $\mathrm{m}^2$.<br>a) Hur stor är arean?<br>b) Hur mycket kalk behövs?**

::: figur
<svg viewBox="-31.8 -20.4 290.2 214.2" width="424" height="313" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, sans-serif" role="img" aria-label="En L-formad yta. Underkanten är 12 m och vänsterkanten 9 m. Överkanten är 7 m, och högerkanten upp till hacket är 5 m.">
<polygon points="0,170 226.7,170 226.7,75.6 132.2,75.6 132.2,0 0,0" fill="#e9f0dc" stroke="#2b3a4a" stroke-width="2" stroke-linejoin="round"/>
<text x="113.3" y="188" font-size="13" text-anchor="middle" fill="#1d2733">12 m</text>
<text x="-7" y="89" font-size="13" text-anchor="end" fill="#1d2733">9 m</text>
<text x="66.1" y="-8" font-size="13" text-anchor="middle" fill="#1d2733">7 m</text>
<text x="233.7" y="126.8" font-size="13" text-anchor="start" fill="#1d2733">5 m</text>
</svg>
:::

::: handskrift
typ: ma1a-lyta
variant: natur
:::

::: textlosning
**a)** Vi delar ytan i två rektanglar med ett vågrätt streck. Den nedre rektangeln är 12 m lång och 9 − 4 = 5 m hög. Den övre är 7 m lång och 4 m hög.

$$ A_1 = 12 \cdot 5 = 60\ \mathrm{m}^2 $$

$$ A_2 = 7 \cdot 4 = 28\ \mathrm{m}^2 $$

$$ A = 60 + 28 = 88\ \mathrm{m}^2 $$

**Svar:** $88\ \mathrm{m}^2$

**b)** Vi multiplicerar arean med åtgången per kvadratmeter:

$$ 88 \cdot 0{,}2 = 17{,}6 $$

**Svar:** Det behövs 17,6 kg kalk.
:::
:::

::: variant restaurang
**En restaurang hyr en L-formad uteservering av kommunen. Måtten står i figuren. Hyran är 150 kr per $\mathrm{m}^2$ och månad.<br>a) Hur stor är arean?<br>b) Hur stor är hyran för en månad?**

::: figur
<svg viewBox="-31.8 -20.4 293.5 159.2" width="429" height="233" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, sans-serif" role="img" aria-label="En L-formad yta. Underkanten är 12 m och vänsterkanten 6 m. Överkanten är 7 m, och högerkanten upp till hacket är 4 m.">
<polygon points="0,115 230,115 230,38.3 134.2,38.3 134.2,0 0,0" fill="#e9f0dc" stroke="#2b3a4a" stroke-width="2" stroke-linejoin="round"/>
<text x="115" y="133" font-size="13" text-anchor="middle" fill="#1d2733">12 m</text>
<text x="-7" y="61.5" font-size="13" text-anchor="end" fill="#1d2733">6 m</text>
<text x="67.1" y="-8" font-size="13" text-anchor="middle" fill="#1d2733">7 m</text>
<text x="237" y="80.7" font-size="13" text-anchor="start" fill="#1d2733">4 m</text>
</svg>
:::

::: handskrift
typ: ma1a-lyta
variant: restaurang
:::

::: textlosning
**a)** Vi delar ytan i två rektanglar med ett vågrätt streck. Den nedre rektangeln är 12 m lång och 6 − 2 = 4 m hög. Den övre är 7 m lång och 2 m hög.

$$ A_1 = 12 \cdot 4 = 48\ \mathrm{m}^2 $$

$$ A_2 = 7 \cdot 2 = 14\ \mathrm{m}^2 $$

$$ A = 48 + 14 = 62\ \mathrm{m}^2 $$

**Svar:** $62\ \mathrm{m}^2$

**b)** Vi multiplicerar arean med priset per kvadratmeter:

$$ 62 \cdot 150 = 9\,300 $$

**Svar:** Hyran är 9 300 kr per månad.
:::
:::

::: variant vvs
**Theo ska lägga vattenburen golvvärme i ett L-format rum med måtten i figuren. Det går åt 5 m rör per $\mathrm{m}^2$ golv.<br>a) Hur stor är arean?<br>b) Hur många meter rör går åt?**

::: figur
<svg viewBox="-31.8 -20.4 290.2 214.2" width="424" height="313" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, sans-serif" role="img" aria-label="En L-formad yta. Underkanten är 8 m och vänsterkanten 6 m. Överkanten är 5 m, och högerkanten upp till hacket är 4 m.">
<polygon points="0,170 226.7,170 226.7,56.7 141.7,56.7 141.7,0 0,0" fill="#e9f0dc" stroke="#2b3a4a" stroke-width="2" stroke-linejoin="round"/>
<text x="113.3" y="188" font-size="13" text-anchor="middle" fill="#1d2733">8 m</text>
<text x="-7" y="89" font-size="13" text-anchor="end" fill="#1d2733">6 m</text>
<text x="70.8" y="-8" font-size="13" text-anchor="middle" fill="#1d2733">5 m</text>
<text x="233.7" y="117.3" font-size="13" text-anchor="start" fill="#1d2733">4 m</text>
</svg>
:::

::: handskrift
typ: ma1a-lyta
variant: vvs
:::

::: textlosning
**a)** Vi delar ytan i två rektanglar med ett vågrätt streck. Den nedre rektangeln är 8 m lång och 6 − 2 = 4 m hög. Den övre är 5 m lång och 2 m hög.

$$ A_1 = 8 \cdot 4 = 32\ \mathrm{m}^2 $$

$$ A_2 = 5 \cdot 2 = 10\ \mathrm{m}^2 $$

$$ A = 32 + 10 = 42\ \mathrm{m}^2 $$

**Svar:** $42\ \mathrm{m}^2$

**b)** Vi multiplicerar arean med åtgången per kvadratmeter:

$$ 42 \cdot 5 = 210 $$

**Svar:** Det går åt 210 m rör.
:::
:::

::: variant vard
**Dagrummet på ett äldreboende är L-format med måtten i figuren. Golvet ska torkas. Det tar 0,5 minuter per $\mathrm{m}^2$.<br>a) Hur stor är arean?<br>b) Hur lång tid tar det att torka golvet?**

::: figur
<svg viewBox="-31.8 -20.4 282.1 214.2" width="412" height="313" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, sans-serif" role="img" aria-label="En L-formad yta. Underkanten är 9 m och vänsterkanten 7 m. Överkanten är 5 m, och högerkanten upp till hacket är 4 m.">
<polygon points="0,170 218.6,170 218.6,72.9 121.4,72.9 121.4,0 0,0" fill="#e9f0dc" stroke="#2b3a4a" stroke-width="2" stroke-linejoin="round"/>
<text x="109.3" y="188" font-size="13" text-anchor="middle" fill="#1d2733">9 m</text>
<text x="-7" y="89" font-size="13" text-anchor="end" fill="#1d2733">7 m</text>
<text x="60.7" y="-8" font-size="13" text-anchor="middle" fill="#1d2733">5 m</text>
<text x="225.6" y="125.4" font-size="13" text-anchor="start" fill="#1d2733">4 m</text>
</svg>
:::

::: handskrift
typ: ma1a-lyta
variant: vard
:::

::: textlosning
**a)** Vi delar ytan i två rektanglar med ett vågrätt streck. Den nedre rektangeln är 9 m lång och 7 − 3 = 4 m hög. Den övre är 5 m lång och 3 m hög.

$$ A_1 = 9 \cdot 4 = 36\ \mathrm{m}^2 $$

$$ A_2 = 5 \cdot 3 = 15\ \mathrm{m}^2 $$

$$ A = 36 + 15 = 51\ \mathrm{m}^2 $$

**Svar:** $51\ \mathrm{m}^2$

**b)** Vi multiplicerar arean med åtgången per kvadratmeter:

$$ 51 \cdot 0{,}5 = 25{,}5 $$

**Svar:** Det tar 25,5 minuter.
:::
:::
:::

## Cirkel

Avståndet från cirkelns medelpunkt till kanten är **radien** $r$. Sträckan
tvärs över cirkeln genom medelpunkten är **diametern** $d$, och den är
dubbelt så lång som radien.

::: figur
<svg viewBox="-66 -66 132 153.9" width="193" height="225" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, sans-serif" role="img" aria-label="En cirkel med medelpunkten markerad. En sträcka går genom medelpunkten tvärs över cirkeln. Halva sträckan är radien r och hela är diametern d, som är 2 r.">
<circle cx="0" cy="0" r="62" fill="#e9f0dc" stroke="#2b3a4a" stroke-width="2"/>
<line x1="-62" y1="0" x2="62" y2="0" stroke="#2b3a4a" stroke-width="1.6" stroke-linecap="butt"/>
<circle cx="0" cy="0" r="2.6" fill="#2b3a4a"/>
<text x="-31" y="-7" font-size="13" text-anchor="middle" fill="#1d2733"><tspan font-style="italic">r</tspan></text>
<text x="0" y="82" font-size="13" text-anchor="middle" fill="#1d2733">diametern <tspan font-style="italic">d</tspan> = 2<tspan font-style="italic">r</tspan></text>
</svg>
:::

Hur stor cirkeln än är så är omkretsen lite drygt 3 gånger diametern.
Talet heter $\pi$ (pi) och är ungefär 3,14. Räknaren har en egen knapp
för $\pi$.

::: formel "Cirkelns omkrets och area"
$$ O = \pi \cdot d \qquad A = \pi \cdot r^2 $$

där
- $d$ = diameter
- $r$ = radie
- $\pi \approx 3{,}14$
:::

::: exempel "Exempel 3 — En rund rabatt"
hjälpmedel: räknare
**En rund rabatt har diametern 3,0 m.<br>a) Hur lång plåtkant behövs runt rabatten?<br>b) Hur stor är rabattens area?**

::: figur
<svg viewBox="-64 -64 128 128" width="187" height="187" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, sans-serif" role="img" aria-label="En rund rabatt sedd uppifrån. Diametern, sträckan tvärs över genom mitten, är 3,0 meter.">
<circle cx="0" cy="0" r="60" fill="#e9f0dc" stroke="#2b3a4a" stroke-width="2"/>
<line x1="-60" y1="0" x2="60" y2="0" stroke="#2b3a4a" stroke-width="1.4" stroke-dasharray="5 4" stroke-linecap="butt"/>
<text x="0" y="-8" font-size="13" text-anchor="middle" fill="#1d2733">3,0 m</text>
</svg>
:::

::: handskrift
typ: ma1a-rabatt
:::

::: textlosning
**a)** Plåtkanten ska gå runt hela rabatten. Det är omkretsen:

$$ O = \pi \cdot 3{,}0 \approx 9{,}42 $$

Diametern är given med två värdesiffror, så vi avrundar till två.

**Svar:** Cirka 9,4 m

**b)** Radien är halva diametern, $r = 1{,}5\ \mathrm{m}$:

$$ A = \pi \cdot 1{,}5^2 = \pi \cdot 2{,}25 \approx 7{,}07 $$

**Svar:** Cirka $7{,}1\ \mathrm{m}^2$
:::
:::

::: sammanfattning "Sammanfattning"
::: sampunkt "Omkrets och area"
- Omkrets: sträckan runt figuren, i m eller cm.
- Area: ytan figuren täcker, i $\mathrm{m}^2$ eller $\mathrm{cm}^2$.
:::

::: sampunkt "Rektangel och triangel"
- Rektangel: $A = b \cdot h$
- Triangel: $A = \dfrac{b \cdot h}{2}$
- Höjden mäts vinkelrätt mot basen.
:::

::: sampunkt "Cirkel"
- $O = \pi \cdot d$
- $A = \pi \cdot r^2$
- $d = 2r$ och $\pi \approx 3{,}14$
:::

::: sampunkt "Sammansatta figurer"
- Dela i rektanglar och trianglar.
- Räkna varje del för sig.
- Lägg ihop delarna.
:::
:::
