---
id: ma1a-7.7
title: Vektorer i arbetslivet
course: Matematik nivå 1a
chapter: Geometri
chapterNumber: 7
section: '7.7'
---

# Vektorer i arbetslivet

Den som drar en pall, spänner ett stag eller bogserar en bil behöver
veta två saker om kraften: hur stor den är och åt vilket håll den
verkar. En storhet som har både storlek och riktning kallas **vektor**.

## Vektorer och skalärer

En **skalär** har bara en storlek, till exempel en massa på 5 kg
eller en tid på 3 s. En **vektor** har också en riktning. Kraft,
hastighet och förflyttning är vektorer. Krafter mäts i **newton** (N).

En vektor ritas som en pil. Pilens längd visar storleken och pilen
pekar i vektorns riktning. Två lika långa pilar med olika riktning är
olika vektorer.

::: figur
<svg viewBox="-9 -25 364.3 70.8" width="532" height="103" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, sans-serif" role="img" aria-label="Tre kraftpilar. En pil på 200 newton åt höger är dubbelt så lång som en pil på 100 newton åt höger. En tredje pil på 100 newton är lika lång men pekar snett uppåt.">
<line x1="0" y1="0" x2="109" y2="0" stroke="#b23a2a" stroke-width="3" stroke-linecap="butt"/><polygon points="120,0 109,5.5 109,-5.5" fill="#b23a2a"/>
<text x="60" y="-10" font-size="13" text-anchor="middle" fill="#b23a2a">200 N</text>
<line x1="170" y1="30" x2="219" y2="30" stroke="#b23a2a" stroke-width="3" stroke-linecap="butt"/><polygon points="230,30 219,35.5 219,24.5" fill="#b23a2a"/>
<text x="200" y="20" font-size="13" text-anchor="middle" fill="#b23a2a">100 N</text>
<line x1="290" y1="30" x2="321.5" y2="-7.5" stroke="#b23a2a" stroke-width="3" stroke-linecap="butt"/><polygon points="328.6,-16 325.7,-4 317.3,-11.1" fill="#b23a2a"/>
<text x="318" y="40" font-size="13" text-anchor="start" fill="#b23a2a">100 N</text>
</svg>
:::

## Krafter längs samma linje

När flera krafter verkar på samma föremål kan de ersättas med en enda
kraft, **den resulterande kraften** $F_R$.

::: formel "Resulterande kraft längs en linje"
- Krafter åt samma håll: lägg ihop dem.
- Krafter åt motsatt håll: dra den mindre från den större. $F_R$ får den störres riktning.
:::

::: exempel "Exempel 1 — Två som drar"
hjälpmedel: utan
**Två personer drar i en låda med 300 N och 200 N.<br>a) Hur stor är den resulterande kraften om de drar åt samma håll?<br>b) Hur stor är den resulterande kraften om de drar åt var sitt håll, och åt vilket håll verkar den?**

::: figur
<svg viewBox="-13 -48 536.3 52" width="664" height="64" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, sans-serif" role="img" aria-label="Två lådor. I den vänstra dras lådan åt höger med två krafter, 300 newton och 200 newton. I den högra dras lådan åt höger med 300 newton och åt vänster med 200 newton. Pilarnas längder är i skala med krafterna.">
<line x1="-10" y1="0" x2="220" y2="0" stroke="#2b3a4a" stroke-width="1.6" stroke-linecap="butt"/>
<polygon points="0,0 60,0 60,-44 0,-44" fill="#e6d3b3" stroke="#2b3a4a" stroke-width="2" stroke-linejoin="round"/>
<line x1="60" y1="-32" x2="139" y2="-32" stroke="#b23a2a" stroke-width="3" stroke-linecap="butt"/><polygon points="150,-32 139,-26.5 139,-37.5" fill="#b23a2a"/>
<text x="156" y="-28" font-size="13" text-anchor="start" fill="#b23a2a">300 N</text>
<line x1="60" y1="-14" x2="109" y2="-14" stroke="#b23a2a" stroke-width="3" stroke-linecap="butt"/><polygon points="120,-14 109,-8.5 109,-19.5" fill="#b23a2a"/>
<text x="126" y="-10" font-size="13" text-anchor="start" fill="#b23a2a">200 N</text>
<line x1="250" y1="0" x2="490" y2="0" stroke="#2b3a4a" stroke-width="1.6" stroke-linecap="butt"/>
<polygon points="330,0 390,0 390,-44 330,-44" fill="#e6d3b3" stroke="#2b3a4a" stroke-width="2" stroke-linejoin="round"/>
<line x1="390" y1="-22" x2="469" y2="-22" stroke="#b23a2a" stroke-width="3" stroke-linecap="butt"/><polygon points="480,-22 469,-16.5 469,-27.5" fill="#b23a2a"/>
<text x="486" y="-18" font-size="13" text-anchor="start" fill="#b23a2a">300 N</text>
<line x1="330" y1="-22" x2="281" y2="-22" stroke="#b23a2a" stroke-width="3" stroke-linecap="butt"/><polygon points="270,-22 281,-27.5 281,-16.5" fill="#b23a2a"/>
<text x="264" y="-18" font-size="13" text-anchor="end" fill="#b23a2a">200 N</text>
</svg>
:::

::: handskrift
typ: ma1a-krafter
:::

::: textlosning
**a)** Krafterna verkar åt samma håll och läggs ihop:

$$ F_R = 300 + 200 = 500\ \mathrm{N} $$

**Svar:** 500 N

**b)** Krafterna verkar åt motsatt håll. Vi drar den mindre från den större:

$$ F_R = 300 - 200 = 100\ \mathrm{N} $$

**Svar:** 100 N åt höger, samma håll som kraften 300 N
:::
:::

## Komposanter

En kraft som drar snett kan delas upp i två delar, **komposanter**: en
vågrät $F_x$ och en lodrät $F_y$. Den vågräta drar föremålet framåt och
den lodräta lyfter det en aning. Kraften och komposanterna bildar en
rätvinklig triangel där kraften är hypotenusan.

::: formel "Komposanter"
Kraften $F$ bildar vinkeln $\alpha$ med det vågräta:

$$ F_x = F \cdot \cos \alpha \qquad F_y = F \cdot \sin \alpha $$
:::

::: exempel "Exempel 2 — Kraften delas upp"
hjälpmedel: räknare
::: variant standard
**Sara drar en resväska efter sig. Handtaget bildar vinkeln 40° med marken och hon drar med kraften 60 N.<br>a) Hur stor är den vågräta komposanten $F_x$, som drar framåt?<br>b) Hur stor är den lodräta komposanten $F_y$, som lyfter?**

::: figur
<svg viewBox="-23 -119.9 252 123.9" width="368" height="181" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, sans-serif" role="img" aria-label="En låda som dras med kraften 60 newton snett uppåt, med vinkeln 40 grader mot underlaget. Kraften är delad i en vågrät komposant F x och en lodrät komposant F y, ritade streckade.">
<line x1="-20" y1="0" x2="226" y2="0" stroke="#2b3a4a" stroke-width="1.6" stroke-linecap="butt"/>
<polygon points="0,0 56,0 56,-40 0,-40" fill="#e6d3b3" stroke="#2b3a4a" stroke-width="2" stroke-linejoin="round"/>
<line x1="155.6" y1="-20" x2="155.6" y2="-103.6" stroke="#2b3a4a" stroke-width="1" stroke-dasharray="5 4" stroke-linecap="butt"/>
<line x1="56" y1="-103.6" x2="155.6" y2="-103.6" stroke="#2b3a4a" stroke-width="1" stroke-dasharray="5 4" stroke-linecap="butt"/>
<line x1="56" y1="-20" x2="144.6" y2="-20" stroke="#2563c9" stroke-width="2.4" stroke-linecap="butt" stroke-dasharray="6 4"/><polygon points="155.6,-20 144.6,-14.5 144.6,-25.5" fill="#2563c9"/>
<line x1="56" y1="-20" x2="56" y2="-92.6" stroke="#2563c9" stroke-width="2.4" stroke-linecap="butt" stroke-dasharray="6 4"/><polygon points="56,-103.6 61.5,-92.6 50.5,-92.6" fill="#2563c9"/>
<line x1="56" y1="-20" x2="147.2" y2="-96.5" stroke="#b23a2a" stroke-width="3" stroke-linecap="butt"/><polygon points="155.6,-103.6 150.7,-92.3 143.6,-100.7" fill="#b23a2a"/>
<path d="M86 -20 A30 30 0 0 0 79 -39.3" fill="none" stroke="#2b3a4a" stroke-width="1.4"/>
<text x="99.2" y="-31.7" font-size="13" text-anchor="middle" fill="#1d2733">40°</text>
<text x="163.6" y="-107.6" font-size="13" text-anchor="start" fill="#b23a2a"><tspan font-style="italic">F</tspan> = 60 N</text>
<text x="105.8" y="-2" font-size="13" text-anchor="middle" fill="#2563c9"><tspan font-style="italic">F</tspan><tspan font-size="10" dy="3">x</tspan></text>
<text x="48" y="-57.8" font-size="13" text-anchor="end" fill="#2563c9"><tspan font-style="italic">F</tspan><tspan font-size="10" dy="3">y</tspan></text>
</svg>
:::

::: handskrift
typ: ma1a-komposant
variant: standard
:::

::: textlosning
**a)** Den vågräta komposanten är närliggande katet till 40°, och kraften är hypotenusan:

$$ F_x = F \cdot \cos \alpha = 60 \cdot \cos 40^\circ \approx 45{,}96\ \mathrm{N} $$

**Svar:** Cirka 46 N

**b)** Den lodräta komposanten är motstående katet:

$$ F_y = F \cdot \sin \alpha = 60 \cdot \sin 40^\circ \approx 38{,}57\ \mathrm{N} $$

**Svar:** Cirka 39 N
:::
:::

::: variant barn
**En förskollärare drar en pulka med två barn. Snöret bildar vinkeln 30° med marken och kraften är 80 N.<br>a) Hur stor är den vågräta komposanten $F_x$, som drar framåt?<br>b) Hur stor är den lodräta komposanten $F_y$, som lyfter?**

::: figur
<svg viewBox="-23 -101.4 252.2 105.4" width="369" height="154" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, sans-serif" role="img" aria-label="En låda som dras med kraften 80 newton snett uppåt, med vinkeln 30 grader mot underlaget. Kraften är delad i en vågrät komposant F x och en lodrät komposant F y, ritade streckade.">
<line x1="-20" y1="0" x2="226" y2="0" stroke="#2b3a4a" stroke-width="1.6" stroke-linecap="butt"/>
<polygon points="0,0 56,0 56,-40 0,-40" fill="#e6d3b3" stroke="#2b3a4a" stroke-width="2" stroke-linejoin="round"/>
<line x1="168.6" y1="-20" x2="168.6" y2="-85" stroke="#2b3a4a" stroke-width="1" stroke-dasharray="5 4" stroke-linecap="butt"/>
<line x1="56" y1="-85" x2="168.6" y2="-85" stroke="#2b3a4a" stroke-width="1" stroke-dasharray="5 4" stroke-linecap="butt"/>
<line x1="56" y1="-20" x2="157.6" y2="-20" stroke="#2563c9" stroke-width="2.4" stroke-linecap="butt" stroke-dasharray="6 4"/><polygon points="168.6,-20 157.6,-14.5 157.6,-25.5" fill="#2563c9"/>
<line x1="56" y1="-20" x2="56" y2="-74" stroke="#2563c9" stroke-width="2.4" stroke-linecap="butt" stroke-dasharray="6 4"/><polygon points="56,-85 61.5,-74 50.5,-74" fill="#2563c9"/>
<line x1="56" y1="-20" x2="159.1" y2="-79.5" stroke="#b23a2a" stroke-width="3" stroke-linecap="butt"/><polygon points="168.6,-85 161.8,-74.7 156.3,-84.3" fill="#b23a2a"/>
<path d="M86 -20 A30 30 0 0 0 82 -35" fill="none" stroke="#2b3a4a" stroke-width="1.4"/>
<text x="100.4" y="-27.9" font-size="13" text-anchor="middle" fill="#1d2733">30°</text>
<text x="176.6" y="-89" font-size="13" text-anchor="start" fill="#b23a2a"><tspan font-style="italic">F</tspan> = 80 N</text>
<text x="112.3" y="-2" font-size="13" text-anchor="middle" fill="#2563c9"><tspan font-style="italic">F</tspan><tspan font-size="10" dy="3">x</tspan></text>
<text x="48" y="-48.5" font-size="13" text-anchor="end" fill="#2563c9"><tspan font-style="italic">F</tspan><tspan font-size="10" dy="3">y</tspan></text>
</svg>
:::

::: handskrift
typ: ma1a-komposant
variant: barn
:::

::: textlosning
**a)** Den vågräta komposanten är närliggande katet till 30°, och kraften är hypotenusan:

$$ F_x = F \cdot \cos \alpha = 80 \cdot \cos 30^\circ \approx 69{,}28\ \mathrm{N} $$

**Svar:** Cirka 69 N

**b)** Den lodräta komposanten är motstående katet:

$$ F_y = F \cdot \sin \alpha = 80 \cdot \sin 30^\circ = 40\ \mathrm{N} $$

**Svar:** 40 N
:::
:::

::: variant bygg
**En byggarbetare drar en storsäck med sand med ett rep. Repet bildar vinkeln 35° med marken och kraften är 200 N.<br>a) Hur stor är den vågräta komposanten $F_x$, som drar framåt?<br>b) Hur stor är den lodräta komposanten $F_y$, som lyfter?**

::: figur
<svg viewBox="-23 -110.9 253.2 114.9" width="370" height="168" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, sans-serif" role="img" aria-label="En låda som dras med kraften 200 newton snett uppåt, med vinkeln 35 grader mot underlaget. Kraften är delad i en vågrät komposant F x och en lodrät komposant F y, ritade streckade.">
<line x1="-20" y1="0" x2="226" y2="0" stroke="#2b3a4a" stroke-width="1.6" stroke-linecap="butt"/>
<polygon points="0,0 56,0 56,-40 0,-40" fill="#e6d3b3" stroke="#2b3a4a" stroke-width="2" stroke-linejoin="round"/>
<line x1="162.5" y1="-20" x2="162.5" y2="-94.6" stroke="#2b3a4a" stroke-width="1" stroke-dasharray="5 4" stroke-linecap="butt"/>
<line x1="56" y1="-94.6" x2="162.5" y2="-94.6" stroke="#2b3a4a" stroke-width="1" stroke-dasharray="5 4" stroke-linecap="butt"/>
<line x1="56" y1="-20" x2="151.5" y2="-20" stroke="#2563c9" stroke-width="2.4" stroke-linecap="butt" stroke-dasharray="6 4"/><polygon points="162.5,-20 151.5,-14.5 151.5,-25.5" fill="#2563c9"/>
<line x1="56" y1="-20" x2="56" y2="-83.6" stroke="#2563c9" stroke-width="2.4" stroke-linecap="butt" stroke-dasharray="6 4"/><polygon points="56,-94.6 61.5,-83.6 50.5,-83.6" fill="#2563c9"/>
<line x1="56" y1="-20" x2="153.5" y2="-88.3" stroke="#b23a2a" stroke-width="3" stroke-linecap="butt"/><polygon points="162.5,-94.6 156.6,-83.8 150.3,-92.8" fill="#b23a2a"/>
<path d="M86 -20 A30 30 0 0 0 80.6 -37.2" fill="none" stroke="#2b3a4a" stroke-width="1.4"/>
<text x="99.9" y="-29.8" font-size="13" text-anchor="middle" fill="#1d2733">35°</text>
<text x="170.5" y="-98.6" font-size="13" text-anchor="start" fill="#b23a2a"><tspan font-style="italic">F</tspan> = 200 N</text>
<text x="109.2" y="-2" font-size="13" text-anchor="middle" fill="#2563c9"><tspan font-style="italic">F</tspan><tspan font-size="10" dy="3">x</tspan></text>
<text x="48" y="-53.3" font-size="13" text-anchor="end" fill="#2563c9"><tspan font-style="italic">F</tspan><tspan font-size="10" dy="3">y</tspan></text>
</svg>
:::

::: handskrift
typ: ma1a-komposant
variant: bygg
:::

::: textlosning
**a)** Den vågräta komposanten är närliggande katet till 35°, och kraften är hypotenusan:

$$ F_x = F \cdot \cos \alpha = 200 \cdot \cos 35^\circ \approx 163{,}8\ \mathrm{N} $$

**Svar:** Cirka 160 N

**b)** Den lodräta komposanten är motstående katet:

$$ F_y = F \cdot \sin \alpha = 200 \cdot \sin 35^\circ \approx 114{,}7\ \mathrm{N} $$

**Svar:** Cirka 110 N
:::
:::

::: variant el
**En elektriker drar en kabeltrumma med ett rep. Repet bildar vinkeln 20° med golvet och kraften är 150 N.<br>a) Hur stor är den vågräta komposanten $F_x$, som drar framåt?<br>b) Hur stor är den lodräta komposanten $F_y$, som lyfter?**

::: figur
<svg viewBox="-23 -80.8 268.8 84.8" width="393" height="124" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, sans-serif" role="img" aria-label="En låda som dras med kraften 150 newton snett uppåt, med vinkeln 20 grader mot underlaget. Kraften är delad i en vågrät komposant F x och en lodrät komposant F y, ritade streckade.">
<line x1="-20" y1="0" x2="226" y2="0" stroke="#2b3a4a" stroke-width="1.6" stroke-linecap="butt"/>
<polygon points="0,0 56,0 56,-40 0,-40" fill="#e6d3b3" stroke="#2b3a4a" stroke-width="2" stroke-linejoin="round"/>
<line x1="178.2" y1="-20" x2="178.2" y2="-64.5" stroke="#2b3a4a" stroke-width="1" stroke-dasharray="5 4" stroke-linecap="butt"/>
<line x1="56" y1="-64.5" x2="178.2" y2="-64.5" stroke="#2b3a4a" stroke-width="1" stroke-dasharray="5 4" stroke-linecap="butt"/>
<line x1="56" y1="-20" x2="167.2" y2="-20" stroke="#2563c9" stroke-width="2.4" stroke-linecap="butt" stroke-dasharray="6 4"/><polygon points="178.2,-20 167.2,-14.5 167.2,-25.5" fill="#2563c9"/>
<line x1="56" y1="-20" x2="56" y2="-53.5" stroke="#2563c9" stroke-width="2.4" stroke-linecap="butt" stroke-dasharray="6 4"/><polygon points="56,-64.5 61.5,-53.5 50.5,-53.5" fill="#2563c9"/>
<line x1="56" y1="-20" x2="167.8" y2="-60.7" stroke="#b23a2a" stroke-width="3" stroke-linecap="butt"/><polygon points="178.2,-64.5 169.7,-55.5 165.9,-65.9" fill="#b23a2a"/>
<path d="M86 -20 A30 30 0 0 0 84.2 -30.3" fill="none" stroke="#2b3a4a" stroke-width="1.4"/>
<text x="101.3" y="-24" font-size="13" text-anchor="middle" fill="#1d2733">20°</text>
<text x="186.2" y="-68.5" font-size="13" text-anchor="start" fill="#b23a2a"><tspan font-style="italic">F</tspan> = 150 N</text>
<text x="117.1" y="-2" font-size="13" text-anchor="middle" fill="#2563c9"><tspan font-style="italic">F</tspan><tspan font-size="10" dy="3">x</tspan></text>
<text x="48" y="-38.2" font-size="13" text-anchor="end" fill="#2563c9"><tspan font-style="italic">F</tspan><tspan font-size="10" dy="3">y</tspan></text>
</svg>
:::

::: handskrift
typ: ma1a-komposant
variant: el
:::

::: textlosning
**a)** Den vågräta komposanten är närliggande katet till 20°, och kraften är hypotenusan:

$$ F_x = F \cdot \cos \alpha = 150 \cdot \cos 20^\circ \approx 141\ \mathrm{N} $$

**Svar:** Cirka 140 N

**b)** Den lodräta komposanten är motstående katet:

$$ F_y = F \cdot \sin \alpha = 150 \cdot \sin 20^\circ \approx 51{,}3\ \mathrm{N} $$

**Svar:** Cirka 51 N
:::
:::

::: variant fordon
**En bärgare drar en bil med en vajer. Vajern bildar vinkeln 15° med vägen och kraften är 900 N.<br>a) Hur stor är den vågräta komposanten $F_x$, som drar framåt?<br>b) Hur stor är den lodräta komposanten $F_y$, som lyfter?**

::: figur
<svg viewBox="-23 -70 272.2 74" width="398" height="108" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, sans-serif" role="img" aria-label="En låda som dras med kraften 900 newton snett uppåt, med vinkeln 15 grader mot underlaget. Kraften är delad i en vågrät komposant F x och en lodrät komposant F y, ritade streckade.">
<line x1="-20" y1="0" x2="226" y2="0" stroke="#2b3a4a" stroke-width="1.6" stroke-linecap="butt"/>
<polygon points="0,0 56,0 56,-40 0,-40" fill="#e6d3b3" stroke="#2b3a4a" stroke-width="2" stroke-linejoin="round"/>
<line x1="181.6" y1="-20" x2="181.6" y2="-53.6" stroke="#2b3a4a" stroke-width="1" stroke-dasharray="5 4" stroke-linecap="butt"/>
<line x1="56" y1="-53.6" x2="181.6" y2="-53.6" stroke="#2b3a4a" stroke-width="1" stroke-dasharray="5 4" stroke-linecap="butt"/>
<line x1="56" y1="-20" x2="170.6" y2="-20" stroke="#2563c9" stroke-width="2.4" stroke-linecap="butt" stroke-dasharray="6 4"/><polygon points="181.6,-20 170.6,-14.5 170.6,-25.5" fill="#2563c9"/>
<line x1="56" y1="-20" x2="56" y2="-42.6" stroke="#2563c9" stroke-width="2.4" stroke-linecap="butt" stroke-dasharray="6 4"/><polygon points="56,-53.6 61.5,-42.6 50.5,-42.6" fill="#2563c9"/>
<line x1="56" y1="-20" x2="170.9" y2="-50.8" stroke="#b23a2a" stroke-width="3" stroke-linecap="butt"/><polygon points="181.6,-53.6 172.4,-45.5 169.5,-56.1" fill="#b23a2a"/>
<path d="M86 -20 A30 30 0 0 0 85 -27.8" fill="none" stroke="#2b3a4a" stroke-width="1.4"/>
<text x="101.6" y="-22" font-size="13" text-anchor="middle" fill="#1d2733">15°</text>
<text x="189.6" y="-57.6" font-size="13" text-anchor="start" fill="#b23a2a"><tspan font-style="italic">F</tspan> = 900 N</text>
<text x="118.8" y="-2" font-size="13" text-anchor="middle" fill="#2563c9"><tspan font-style="italic">F</tspan><tspan font-size="10" dy="3">x</tspan></text>
<text x="48" y="-32.8" font-size="13" text-anchor="end" fill="#2563c9"><tspan font-style="italic">F</tspan><tspan font-size="10" dy="3">y</tspan></text>
</svg>
:::

::: handskrift
typ: ma1a-komposant
variant: fordon
:::

::: textlosning
**a)** Den vågräta komposanten är närliggande katet till 15°, och kraften är hypotenusan:

$$ F_x = F \cdot \cos \alpha = 900 \cdot \cos 15^\circ \approx 869{,}3\ \mathrm{N} $$

**Svar:** Cirka 870 N

**b)** Den lodräta komposanten är motstående katet:

$$ F_y = F \cdot \sin \alpha = 900 \cdot \sin 15^\circ \approx 232{,}9\ \mathrm{N} $$

**Svar:** Cirka 230 N
:::
:::

::: variant frisor
**En frisör drar en rullvagn med produkter. Handtaget bildar vinkeln 35° med golvet och kraften är 45 N.<br>a) Hur stor är den vågräta komposanten $F_x$, som drar framåt?<br>b) Hur stor är den lodräta komposanten $F_y$, som lyfter?**

::: figur
<svg viewBox="-23 -110.9 252 114.9" width="368" height="168" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, sans-serif" role="img" aria-label="En låda som dras med kraften 45 newton snett uppåt, med vinkeln 35 grader mot underlaget. Kraften är delad i en vågrät komposant F x och en lodrät komposant F y, ritade streckade.">
<line x1="-20" y1="0" x2="226" y2="0" stroke="#2b3a4a" stroke-width="1.6" stroke-linecap="butt"/>
<polygon points="0,0 56,0 56,-40 0,-40" fill="#e6d3b3" stroke="#2b3a4a" stroke-width="2" stroke-linejoin="round"/>
<line x1="162.5" y1="-20" x2="162.5" y2="-94.6" stroke="#2b3a4a" stroke-width="1" stroke-dasharray="5 4" stroke-linecap="butt"/>
<line x1="56" y1="-94.6" x2="162.5" y2="-94.6" stroke="#2b3a4a" stroke-width="1" stroke-dasharray="5 4" stroke-linecap="butt"/>
<line x1="56" y1="-20" x2="151.5" y2="-20" stroke="#2563c9" stroke-width="2.4" stroke-linecap="butt" stroke-dasharray="6 4"/><polygon points="162.5,-20 151.5,-14.5 151.5,-25.5" fill="#2563c9"/>
<line x1="56" y1="-20" x2="56" y2="-83.6" stroke="#2563c9" stroke-width="2.4" stroke-linecap="butt" stroke-dasharray="6 4"/><polygon points="56,-94.6 61.5,-83.6 50.5,-83.6" fill="#2563c9"/>
<line x1="56" y1="-20" x2="153.5" y2="-88.3" stroke="#b23a2a" stroke-width="3" stroke-linecap="butt"/><polygon points="162.5,-94.6 156.6,-83.8 150.3,-92.8" fill="#b23a2a"/>
<path d="M86 -20 A30 30 0 0 0 80.6 -37.2" fill="none" stroke="#2b3a4a" stroke-width="1.4"/>
<text x="99.9" y="-29.8" font-size="13" text-anchor="middle" fill="#1d2733">35°</text>
<text x="170.5" y="-98.6" font-size="13" text-anchor="start" fill="#b23a2a"><tspan font-style="italic">F</tspan> = 45 N</text>
<text x="109.2" y="-2" font-size="13" text-anchor="middle" fill="#2563c9"><tspan font-style="italic">F</tspan><tspan font-size="10" dy="3">x</tspan></text>
<text x="48" y="-53.3" font-size="13" text-anchor="end" fill="#2563c9"><tspan font-style="italic">F</tspan><tspan font-size="10" dy="3">y</tspan></text>
</svg>
:::

::: handskrift
typ: ma1a-komposant
variant: frisor
:::

::: textlosning
**a)** Den vågräta komposanten är närliggande katet till 35°, och kraften är hypotenusan:

$$ F_x = F \cdot \cos \alpha = 45 \cdot \cos 35^\circ \approx 36{,}86\ \mathrm{N} $$

**Svar:** Cirka 37 N

**b)** Den lodräta komposanten är motstående katet:

$$ F_y = F \cdot \sin \alpha = 45 \cdot \sin 35^\circ \approx 25{,}81\ \mathrm{N} $$

**Svar:** Cirka 26 N
:::
:::

::: variant handel
**En lagerarbetare drar en lastad pallyftare. Handtaget bildar vinkeln 30° med golvet och kraften är 300 N.<br>a) Hur stor är den vågräta komposanten $F_x$, som drar framåt?<br>b) Hur stor är den lodräta komposanten $F_y$, som lyfter?**

::: figur
<svg viewBox="-23 -101.4 259.3 105.4" width="379" height="154" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, sans-serif" role="img" aria-label="En låda som dras med kraften 300 newton snett uppåt, med vinkeln 30 grader mot underlaget. Kraften är delad i en vågrät komposant F x och en lodrät komposant F y, ritade streckade.">
<line x1="-20" y1="0" x2="226" y2="0" stroke="#2b3a4a" stroke-width="1.6" stroke-linecap="butt"/>
<polygon points="0,0 56,0 56,-40 0,-40" fill="#e6d3b3" stroke="#2b3a4a" stroke-width="2" stroke-linejoin="round"/>
<line x1="168.6" y1="-20" x2="168.6" y2="-85" stroke="#2b3a4a" stroke-width="1" stroke-dasharray="5 4" stroke-linecap="butt"/>
<line x1="56" y1="-85" x2="168.6" y2="-85" stroke="#2b3a4a" stroke-width="1" stroke-dasharray="5 4" stroke-linecap="butt"/>
<line x1="56" y1="-20" x2="157.6" y2="-20" stroke="#2563c9" stroke-width="2.4" stroke-linecap="butt" stroke-dasharray="6 4"/><polygon points="168.6,-20 157.6,-14.5 157.6,-25.5" fill="#2563c9"/>
<line x1="56" y1="-20" x2="56" y2="-74" stroke="#2563c9" stroke-width="2.4" stroke-linecap="butt" stroke-dasharray="6 4"/><polygon points="56,-85 61.5,-74 50.5,-74" fill="#2563c9"/>
<line x1="56" y1="-20" x2="159.1" y2="-79.5" stroke="#b23a2a" stroke-width="3" stroke-linecap="butt"/><polygon points="168.6,-85 161.8,-74.7 156.3,-84.3" fill="#b23a2a"/>
<path d="M86 -20 A30 30 0 0 0 82 -35" fill="none" stroke="#2b3a4a" stroke-width="1.4"/>
<text x="100.4" y="-27.9" font-size="13" text-anchor="middle" fill="#1d2733">30°</text>
<text x="176.6" y="-89" font-size="13" text-anchor="start" fill="#b23a2a"><tspan font-style="italic">F</tspan> = 300 N</text>
<text x="112.3" y="-2" font-size="13" text-anchor="middle" fill="#2563c9"><tspan font-style="italic">F</tspan><tspan font-size="10" dy="3">x</tspan></text>
<text x="48" y="-48.5" font-size="13" text-anchor="end" fill="#2563c9"><tspan font-style="italic">F</tspan><tspan font-size="10" dy="3">y</tspan></text>
</svg>
:::

::: handskrift
typ: ma1a-komposant
variant: handel
:::

::: textlosning
**a)** Den vågräta komposanten är närliggande katet till 30°, och kraften är hypotenusan:

$$ F_x = F \cdot \cos \alpha = 300 \cdot \cos 30^\circ \approx 259{,}8\ \mathrm{N} $$

**Svar:** Cirka 260 N

**b)** Den lodräta komposanten är motstående katet:

$$ F_y = F \cdot \sin \alpha = 300 \cdot \sin 30^\circ = 150\ \mathrm{N} $$

**Svar:** 150 N
:::
:::

::: variant hotell
**En hotellvärd drar en bagagevagn. Handtaget bildar vinkeln 40° med golvet och kraften är 90 N.<br>a) Hur stor är den vågräta komposanten $F_x$, som drar framåt?<br>b) Hur stor är den lodräta komposanten $F_y$, som lyfter?**

::: figur
<svg viewBox="-23 -119.9 252 123.9" width="368" height="181" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, sans-serif" role="img" aria-label="En låda som dras med kraften 90 newton snett uppåt, med vinkeln 40 grader mot underlaget. Kraften är delad i en vågrät komposant F x och en lodrät komposant F y, ritade streckade.">
<line x1="-20" y1="0" x2="226" y2="0" stroke="#2b3a4a" stroke-width="1.6" stroke-linecap="butt"/>
<polygon points="0,0 56,0 56,-40 0,-40" fill="#e6d3b3" stroke="#2b3a4a" stroke-width="2" stroke-linejoin="round"/>
<line x1="155.6" y1="-20" x2="155.6" y2="-103.6" stroke="#2b3a4a" stroke-width="1" stroke-dasharray="5 4" stroke-linecap="butt"/>
<line x1="56" y1="-103.6" x2="155.6" y2="-103.6" stroke="#2b3a4a" stroke-width="1" stroke-dasharray="5 4" stroke-linecap="butt"/>
<line x1="56" y1="-20" x2="144.6" y2="-20" stroke="#2563c9" stroke-width="2.4" stroke-linecap="butt" stroke-dasharray="6 4"/><polygon points="155.6,-20 144.6,-14.5 144.6,-25.5" fill="#2563c9"/>
<line x1="56" y1="-20" x2="56" y2="-92.6" stroke="#2563c9" stroke-width="2.4" stroke-linecap="butt" stroke-dasharray="6 4"/><polygon points="56,-103.6 61.5,-92.6 50.5,-92.6" fill="#2563c9"/>
<line x1="56" y1="-20" x2="147.2" y2="-96.5" stroke="#b23a2a" stroke-width="3" stroke-linecap="butt"/><polygon points="155.6,-103.6 150.7,-92.3 143.6,-100.7" fill="#b23a2a"/>
<path d="M86 -20 A30 30 0 0 0 79 -39.3" fill="none" stroke="#2b3a4a" stroke-width="1.4"/>
<text x="99.2" y="-31.7" font-size="13" text-anchor="middle" fill="#1d2733">40°</text>
<text x="163.6" y="-107.6" font-size="13" text-anchor="start" fill="#b23a2a"><tspan font-style="italic">F</tspan> = 90 N</text>
<text x="105.8" y="-2" font-size="13" text-anchor="middle" fill="#2563c9"><tspan font-style="italic">F</tspan><tspan font-size="10" dy="3">x</tspan></text>
<text x="48" y="-57.8" font-size="13" text-anchor="end" fill="#2563c9"><tspan font-style="italic">F</tspan><tspan font-size="10" dy="3">y</tspan></text>
</svg>
:::

::: handskrift
typ: ma1a-komposant
variant: hotell
:::

::: textlosning
**a)** Den vågräta komposanten är närliggande katet till 40°, och kraften är hypotenusan:

$$ F_x = F \cdot \cos \alpha = 90 \cdot \cos 40^\circ \approx 68{,}94\ \mathrm{N} $$

**Svar:** Cirka 69 N

**b)** Den lodräta komposanten är motstående katet:

$$ F_y = F \cdot \sin \alpha = 90 \cdot \sin 40^\circ \approx 57{,}85\ \mathrm{N} $$

**Svar:** Cirka 58 N
:::
:::

::: variant industri
**En vinsch drar en tung låda över verkstadsgolvet. Vajern bildar vinkeln 25° med golvet och kraften är 1 200 N.<br>a) Hur stor är den vågräta komposanten $F_x$, som drar framåt?<br>b) Hur stor är den lodräta komposanten $F_y$, som lyfter?**

::: figur
<svg viewBox="-23 -91.3 275.1 95.3" width="402" height="139" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, sans-serif" role="img" aria-label="En låda som dras med kraften 1 200 newton snett uppåt, med vinkeln 25 grader mot underlaget. Kraften är delad i en vågrät komposant F x och en lodrät komposant F y, ritade streckade.">
<line x1="-20" y1="0" x2="226" y2="0" stroke="#2b3a4a" stroke-width="1.6" stroke-linecap="butt"/>
<polygon points="0,0 56,0 56,-40 0,-40" fill="#e6d3b3" stroke="#2b3a4a" stroke-width="2" stroke-linejoin="round"/>
<line x1="173.8" y1="-20" x2="173.8" y2="-74.9" stroke="#2b3a4a" stroke-width="1" stroke-dasharray="5 4" stroke-linecap="butt"/>
<line x1="56" y1="-74.9" x2="173.8" y2="-74.9" stroke="#2b3a4a" stroke-width="1" stroke-dasharray="5 4" stroke-linecap="butt"/>
<line x1="56" y1="-20" x2="162.8" y2="-20" stroke="#2563c9" stroke-width="2.4" stroke-linecap="butt" stroke-dasharray="6 4"/><polygon points="173.8,-20 162.8,-14.5 162.8,-25.5" fill="#2563c9"/>
<line x1="56" y1="-20" x2="56" y2="-63.9" stroke="#2563c9" stroke-width="2.4" stroke-linecap="butt" stroke-dasharray="6 4"/><polygon points="56,-74.9 61.5,-63.9 50.5,-63.9" fill="#2563c9"/>
<line x1="56" y1="-20" x2="163.9" y2="-70.3" stroke="#b23a2a" stroke-width="3" stroke-linecap="butt"/><polygon points="173.8,-74.9 166.2,-65.3 161.5,-75.3" fill="#b23a2a"/>
<path d="M86 -20 A30 30 0 0 0 83.2 -32.7" fill="none" stroke="#2b3a4a" stroke-width="1.4"/>
<text x="100.9" y="-26" font-size="13" text-anchor="middle" fill="#1d2733">25°</text>
<text x="181.8" y="-78.9" font-size="13" text-anchor="start" fill="#b23a2a"><tspan font-style="italic">F</tspan> = 1 200 N</text>
<text x="114.9" y="-2" font-size="13" text-anchor="middle" fill="#2563c9"><tspan font-style="italic">F</tspan><tspan font-size="10" dy="3">x</tspan></text>
<text x="48" y="-43.5" font-size="13" text-anchor="end" fill="#2563c9"><tspan font-style="italic">F</tspan><tspan font-size="10" dy="3">y</tspan></text>
</svg>
:::

::: handskrift
typ: ma1a-komposant
variant: industri
:::

::: textlosning
**a)** Den vågräta komposanten är närliggande katet till 25°, och kraften är hypotenusan:

$$ F_x = F \cdot \cos \alpha = 1\,200 \cdot \cos 25^\circ \approx 1\,087{,}6\ \mathrm{N} $$

**Svar:** Cirka 1 100 N

**b)** Den lodräta komposanten är motstående katet:

$$ F_y = F \cdot \sin \alpha = 1\,200 \cdot \sin 25^\circ \approx 507{,}1\ \mathrm{N} $$

**Svar:** Cirka 510 N
:::
:::

::: variant natur
**En häst drar en stock ur skogen. Draglinan bildar vinkeln 20° med marken och kraften är 1 500 N.<br>a) Hur stor är den vågräta komposanten $F_x$, som drar framåt?<br>b) Hur stor är den lodräta komposanten $F_y$, som lyfter?**

::: figur
<svg viewBox="-23 -80.8 279.4 84.8" width="408" height="124" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, sans-serif" role="img" aria-label="En låda som dras med kraften 1 500 newton snett uppåt, med vinkeln 20 grader mot underlaget. Kraften är delad i en vågrät komposant F x och en lodrät komposant F y, ritade streckade.">
<line x1="-20" y1="0" x2="226" y2="0" stroke="#2b3a4a" stroke-width="1.6" stroke-linecap="butt"/>
<polygon points="0,0 56,0 56,-40 0,-40" fill="#e6d3b3" stroke="#2b3a4a" stroke-width="2" stroke-linejoin="round"/>
<line x1="178.2" y1="-20" x2="178.2" y2="-64.5" stroke="#2b3a4a" stroke-width="1" stroke-dasharray="5 4" stroke-linecap="butt"/>
<line x1="56" y1="-64.5" x2="178.2" y2="-64.5" stroke="#2b3a4a" stroke-width="1" stroke-dasharray="5 4" stroke-linecap="butt"/>
<line x1="56" y1="-20" x2="167.2" y2="-20" stroke="#2563c9" stroke-width="2.4" stroke-linecap="butt" stroke-dasharray="6 4"/><polygon points="178.2,-20 167.2,-14.5 167.2,-25.5" fill="#2563c9"/>
<line x1="56" y1="-20" x2="56" y2="-53.5" stroke="#2563c9" stroke-width="2.4" stroke-linecap="butt" stroke-dasharray="6 4"/><polygon points="56,-64.5 61.5,-53.5 50.5,-53.5" fill="#2563c9"/>
<line x1="56" y1="-20" x2="167.8" y2="-60.7" stroke="#b23a2a" stroke-width="3" stroke-linecap="butt"/><polygon points="178.2,-64.5 169.7,-55.5 165.9,-65.9" fill="#b23a2a"/>
<path d="M86 -20 A30 30 0 0 0 84.2 -30.3" fill="none" stroke="#2b3a4a" stroke-width="1.4"/>
<text x="101.3" y="-24" font-size="13" text-anchor="middle" fill="#1d2733">20°</text>
<text x="186.2" y="-68.5" font-size="13" text-anchor="start" fill="#b23a2a"><tspan font-style="italic">F</tspan> = 1 500 N</text>
<text x="117.1" y="-2" font-size="13" text-anchor="middle" fill="#2563c9"><tspan font-style="italic">F</tspan><tspan font-size="10" dy="3">x</tspan></text>
<text x="48" y="-38.2" font-size="13" text-anchor="end" fill="#2563c9"><tspan font-style="italic">F</tspan><tspan font-size="10" dy="3">y</tspan></text>
</svg>
:::

::: handskrift
typ: ma1a-komposant
variant: natur
:::

::: textlosning
**a)** Den vågräta komposanten är närliggande katet till 20°, och kraften är hypotenusan:

$$ F_x = F \cdot \cos \alpha = 1\,500 \cdot \cos 20^\circ \approx 1\,409{,}5\ \mathrm{N} $$

**Svar:** Cirka 1 400 N

**b)** Den lodräta komposanten är motstående katet:

$$ F_y = F \cdot \sin \alpha = 1\,500 \cdot \sin 20^\circ \approx 513\ \mathrm{N} $$

**Svar:** Cirka 510 N
:::
:::

::: variant restaurang
**En kock drar en tralla med backar. Handtaget bildar vinkeln 30° med golvet och kraften är 70 N.<br>a) Hur stor är den vågräta komposanten $F_x$, som drar framåt?<br>b) Hur stor är den lodräta komposanten $F_y$, som lyfter?**

::: figur
<svg viewBox="-23 -101.4 252.2 105.4" width="369" height="154" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, sans-serif" role="img" aria-label="En låda som dras med kraften 70 newton snett uppåt, med vinkeln 30 grader mot underlaget. Kraften är delad i en vågrät komposant F x och en lodrät komposant F y, ritade streckade.">
<line x1="-20" y1="0" x2="226" y2="0" stroke="#2b3a4a" stroke-width="1.6" stroke-linecap="butt"/>
<polygon points="0,0 56,0 56,-40 0,-40" fill="#e6d3b3" stroke="#2b3a4a" stroke-width="2" stroke-linejoin="round"/>
<line x1="168.6" y1="-20" x2="168.6" y2="-85" stroke="#2b3a4a" stroke-width="1" stroke-dasharray="5 4" stroke-linecap="butt"/>
<line x1="56" y1="-85" x2="168.6" y2="-85" stroke="#2b3a4a" stroke-width="1" stroke-dasharray="5 4" stroke-linecap="butt"/>
<line x1="56" y1="-20" x2="157.6" y2="-20" stroke="#2563c9" stroke-width="2.4" stroke-linecap="butt" stroke-dasharray="6 4"/><polygon points="168.6,-20 157.6,-14.5 157.6,-25.5" fill="#2563c9"/>
<line x1="56" y1="-20" x2="56" y2="-74" stroke="#2563c9" stroke-width="2.4" stroke-linecap="butt" stroke-dasharray="6 4"/><polygon points="56,-85 61.5,-74 50.5,-74" fill="#2563c9"/>
<line x1="56" y1="-20" x2="159.1" y2="-79.5" stroke="#b23a2a" stroke-width="3" stroke-linecap="butt"/><polygon points="168.6,-85 161.8,-74.7 156.3,-84.3" fill="#b23a2a"/>
<path d="M86 -20 A30 30 0 0 0 82 -35" fill="none" stroke="#2b3a4a" stroke-width="1.4"/>
<text x="100.4" y="-27.9" font-size="13" text-anchor="middle" fill="#1d2733">30°</text>
<text x="176.6" y="-89" font-size="13" text-anchor="start" fill="#b23a2a"><tspan font-style="italic">F</tspan> = 70 N</text>
<text x="112.3" y="-2" font-size="13" text-anchor="middle" fill="#2563c9"><tspan font-style="italic">F</tspan><tspan font-size="10" dy="3">x</tspan></text>
<text x="48" y="-48.5" font-size="13" text-anchor="end" fill="#2563c9"><tspan font-style="italic">F</tspan><tspan font-size="10" dy="3">y</tspan></text>
</svg>
:::

::: handskrift
typ: ma1a-komposant
variant: restaurang
:::

::: textlosning
**a)** Den vågräta komposanten är närliggande katet till 30°, och kraften är hypotenusan:

$$ F_x = F \cdot \cos \alpha = 70 \cdot \cos 30^\circ \approx 60{,}62\ \mathrm{N} $$

**Svar:** Cirka 61 N

**b)** Den lodräta komposanten är motstående katet:

$$ F_y = F \cdot \sin \alpha = 70 \cdot \sin 30^\circ = 35\ \mathrm{N} $$

**Svar:** 35 N
:::
:::

::: variant vvs
**En rörmokare drar en bunt rör med ett rep. Repet bildar vinkeln 40° med golvet och kraften är 180 N.<br>a) Hur stor är den vågräta komposanten $F_x$, som drar framåt?<br>b) Hur stor är den lodräta komposanten $F_y$, som lyfter?**

::: figur
<svg viewBox="-23 -119.9 252 123.9" width="368" height="181" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, sans-serif" role="img" aria-label="En låda som dras med kraften 180 newton snett uppåt, med vinkeln 40 grader mot underlaget. Kraften är delad i en vågrät komposant F x och en lodrät komposant F y, ritade streckade.">
<line x1="-20" y1="0" x2="226" y2="0" stroke="#2b3a4a" stroke-width="1.6" stroke-linecap="butt"/>
<polygon points="0,0 56,0 56,-40 0,-40" fill="#e6d3b3" stroke="#2b3a4a" stroke-width="2" stroke-linejoin="round"/>
<line x1="155.6" y1="-20" x2="155.6" y2="-103.6" stroke="#2b3a4a" stroke-width="1" stroke-dasharray="5 4" stroke-linecap="butt"/>
<line x1="56" y1="-103.6" x2="155.6" y2="-103.6" stroke="#2b3a4a" stroke-width="1" stroke-dasharray="5 4" stroke-linecap="butt"/>
<line x1="56" y1="-20" x2="144.6" y2="-20" stroke="#2563c9" stroke-width="2.4" stroke-linecap="butt" stroke-dasharray="6 4"/><polygon points="155.6,-20 144.6,-14.5 144.6,-25.5" fill="#2563c9"/>
<line x1="56" y1="-20" x2="56" y2="-92.6" stroke="#2563c9" stroke-width="2.4" stroke-linecap="butt" stroke-dasharray="6 4"/><polygon points="56,-103.6 61.5,-92.6 50.5,-92.6" fill="#2563c9"/>
<line x1="56" y1="-20" x2="147.2" y2="-96.5" stroke="#b23a2a" stroke-width="3" stroke-linecap="butt"/><polygon points="155.6,-103.6 150.7,-92.3 143.6,-100.7" fill="#b23a2a"/>
<path d="M86 -20 A30 30 0 0 0 79 -39.3" fill="none" stroke="#2b3a4a" stroke-width="1.4"/>
<text x="99.2" y="-31.7" font-size="13" text-anchor="middle" fill="#1d2733">40°</text>
<text x="163.6" y="-107.6" font-size="13" text-anchor="start" fill="#b23a2a"><tspan font-style="italic">F</tspan> = 180 N</text>
<text x="105.8" y="-2" font-size="13" text-anchor="middle" fill="#2563c9"><tspan font-style="italic">F</tspan><tspan font-size="10" dy="3">x</tspan></text>
<text x="48" y="-57.8" font-size="13" text-anchor="end" fill="#2563c9"><tspan font-style="italic">F</tspan><tspan font-size="10" dy="3">y</tspan></text>
</svg>
:::

::: handskrift
typ: ma1a-komposant
variant: vvs
:::

::: textlosning
**a)** Den vågräta komposanten är närliggande katet till 40°, och kraften är hypotenusan:

$$ F_x = F \cdot \cos \alpha = 180 \cdot \cos 40^\circ \approx 137{,}9\ \mathrm{N} $$

**Svar:** Cirka 140 N

**b)** Den lodräta komposanten är motstående katet:

$$ F_y = F \cdot \sin \alpha = 180 \cdot \sin 40^\circ \approx 115{,}7\ \mathrm{N} $$

**Svar:** Cirka 120 N
:::
:::

::: variant vard
**En undersköterska drar en tvättvagn. Handtaget bildar vinkeln 25° med golvet och kraften är 50 N.<br>a) Hur stor är den vågräta komposanten $F_x$, som drar framåt?<br>b) Hur stor är den lodräta komposanten $F_y$, som lyfter?**

::: figur
<svg viewBox="-23 -91.3 257.5 95.3" width="376" height="139" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, sans-serif" role="img" aria-label="En låda som dras med kraften 50 newton snett uppåt, med vinkeln 25 grader mot underlaget. Kraften är delad i en vågrät komposant F x och en lodrät komposant F y, ritade streckade.">
<line x1="-20" y1="0" x2="226" y2="0" stroke="#2b3a4a" stroke-width="1.6" stroke-linecap="butt"/>
<polygon points="0,0 56,0 56,-40 0,-40" fill="#e6d3b3" stroke="#2b3a4a" stroke-width="2" stroke-linejoin="round"/>
<line x1="173.8" y1="-20" x2="173.8" y2="-74.9" stroke="#2b3a4a" stroke-width="1" stroke-dasharray="5 4" stroke-linecap="butt"/>
<line x1="56" y1="-74.9" x2="173.8" y2="-74.9" stroke="#2b3a4a" stroke-width="1" stroke-dasharray="5 4" stroke-linecap="butt"/>
<line x1="56" y1="-20" x2="162.8" y2="-20" stroke="#2563c9" stroke-width="2.4" stroke-linecap="butt" stroke-dasharray="6 4"/><polygon points="173.8,-20 162.8,-14.5 162.8,-25.5" fill="#2563c9"/>
<line x1="56" y1="-20" x2="56" y2="-63.9" stroke="#2563c9" stroke-width="2.4" stroke-linecap="butt" stroke-dasharray="6 4"/><polygon points="56,-74.9 61.5,-63.9 50.5,-63.9" fill="#2563c9"/>
<line x1="56" y1="-20" x2="163.9" y2="-70.3" stroke="#b23a2a" stroke-width="3" stroke-linecap="butt"/><polygon points="173.8,-74.9 166.2,-65.3 161.5,-75.3" fill="#b23a2a"/>
<path d="M86 -20 A30 30 0 0 0 83.2 -32.7" fill="none" stroke="#2b3a4a" stroke-width="1.4"/>
<text x="100.9" y="-26" font-size="13" text-anchor="middle" fill="#1d2733">25°</text>
<text x="181.8" y="-78.9" font-size="13" text-anchor="start" fill="#b23a2a"><tspan font-style="italic">F</tspan> = 50 N</text>
<text x="114.9" y="-2" font-size="13" text-anchor="middle" fill="#2563c9"><tspan font-style="italic">F</tspan><tspan font-size="10" dy="3">x</tspan></text>
<text x="48" y="-43.5" font-size="13" text-anchor="end" fill="#2563c9"><tspan font-style="italic">F</tspan><tspan font-size="10" dy="3">y</tspan></text>
</svg>
:::

::: handskrift
typ: ma1a-komposant
variant: vard
:::

::: textlosning
**a)** Den vågräta komposanten är närliggande katet till 25°, och kraften är hypotenusan:

$$ F_x = F \cdot \cos \alpha = 50 \cdot \cos 25^\circ \approx 45{,}32\ \mathrm{N} $$

**Svar:** Cirka 45 N

**b)** Den lodräta komposanten är motstående katet:

$$ F_y = F \cdot \sin \alpha = 50 \cdot \sin 25^\circ \approx 21{,}13\ \mathrm{N} $$

**Svar:** Cirka 21 N
:::
:::
:::

## Två krafter i rät vinkel

Verkar två krafter vinkelrätt mot varandra blir den resulterande
kraften diagonalen i den rektangel de spänner upp. Storleken räknas ut
med Pythagoras sats och riktningen med tangens.

::: exempel "Exempel 3 — Två rep i rät vinkel"
hjälpmedel: räknare
**En låda dras med två rep. Det ena drar 300 N österut och det andra 400 N norrut.<br>a) Hur stor är den resulterande kraften?<br>b) Vilken vinkel bildar den resulterande kraften med riktningen österut?**

::: figur
<svg viewBox="-45.3 -146.4 207.2 170.2" width="303" height="249" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, sans-serif" role="img" aria-label="En låda sedd uppifrån. Ett rep drar med 300 newton österut och ett annat med 400 newton norrut. Den resulterande kraften F R är streckad och går snett mellan dem, med vinkeln alfa mot österut.">
<circle cx="0" cy="0" r="10" fill="#e6d3b3" stroke="#2b3a4a" stroke-width="2"/>
<line x1="90" y1="0" x2="90" y2="-120" stroke="#2b3a4a" stroke-width="1" stroke-dasharray="5 4" stroke-linecap="butt"/>
<line x1="0" y1="-120" x2="90" y2="-120" stroke="#2b3a4a" stroke-width="1" stroke-dasharray="5 4" stroke-linecap="butt"/>
<line x1="0" y1="0" x2="79" y2="0" stroke="#b23a2a" stroke-width="3" stroke-linecap="butt"/><polygon points="90,0 79,5.5 79,-5.5" fill="#b23a2a"/>
<text x="45" y="18" font-size="13" text-anchor="middle" fill="#b23a2a">300 N</text>
<line x1="0" y1="0" x2="0" y2="-109" stroke="#b23a2a" stroke-width="3" stroke-linecap="butt"/><polygon points="0,-120 5.5,-109 -5.5,-109" fill="#b23a2a"/>
<text x="-8" y="-56" font-size="13" text-anchor="end" fill="#b23a2a">400 N</text>
<line x1="0" y1="0" x2="83.4" y2="-111.2" stroke="#b23a2a" stroke-width="3" stroke-linecap="butt" stroke-dasharray="6 4"/><polygon points="90,-120 87.8,-107.9 79,-114.5" fill="#b23a2a"/>
<circle cx="0" cy="0" r="2.6" fill="#2b3a4a"/>
<text x="98" y="-122" font-size="13" text-anchor="start" fill="#b23a2a"><tspan font-style="italic">F</tspan><tspan font-size="10" dy="3">R</tspan></text>
<path d="M26 0 A26 26 0 0 0 15.6 -20.8" fill="none" stroke="#2b3a4a" stroke-width="1.4"/>
<text x="35.8" y="-13.9" font-size="13" text-anchor="middle" fill="#1d2733"><tspan font-style="italic">α</tspan></text>
<text x="130" y="4" font-size="13" text-anchor="start" fill="#1d2733">öster</text>
<text x="0" y="-134" font-size="13" text-anchor="middle" fill="#1d2733">norr</text>
</svg>
:::

::: handskrift
typ: ma1a-resultant
:::

::: textlosning
**a)** Krafterna är kateter och $F_R$ hypotenusa:

$$ F_R^2 = 300^2 + 400^2 = 90\,000 + 160\,000 = 250\,000 $$

$$ F_R = \sqrt{250\,000} = 500 $$

**Svar:** 500 N

**b)** 400 N är motstående katet och 300 N närliggande katet till vinkeln:

$$ \alpha = \tan^{-1}\left(\dfrac{400}{300}\right) \approx 53{,}13^\circ $$

**Svar:** Cirka 53°
:::
:::

::: sammanfattning "Sammanfattning"
::: sampunkt "Vektor"
- Har storlek och riktning.
- Ritas som en pil.
- Kraft, hastighet och förflyttning.
:::

::: sampunkt "Längs en linje"
- Samma håll: addera.
- Motsatt håll: subtrahera.
- $F_R$ får den störres riktning.
:::

::: sampunkt "Komposanter"
- $F_x = F \cdot \cos \alpha$
- $F_y = F \cdot \sin \alpha$
- $\alpha$ är vinkeln mot det vågräta.
:::

::: sampunkt "Rät vinkel"
- $F_R^2 = F_1^2 + F_2^2$
- Riktningen med $\tan^{-1}$.
:::
:::
