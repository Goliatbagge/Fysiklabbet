---
id: ma1a-7.6
title: Trigonometri i rätvinkliga trianglar
course: Matematik nivå 1a
chapter: Geometri
chapterNumber: 7
section: '7.6'
---

# Trigonometri i rätvinkliga trianglar

Hur många grader lutar taket? Hur långt är det att klättra uppför en vägg
som lutar? I båda fallen finns det en rätvinklig triangel där man räknar med både en vinkel
och sidor. Det kallas **trigonometri**.

Med Pythagoras sats behöver man känna till två sidor för att räkna ut den
tredje. Med trigonometri räcker det med en sida och en vinkel. Man kan också
räkna ut en vinkel när man vet två sidor.

## Sidornas namn

Hypotenusan är som förut den längsta sidan, mitt emot den räta vinkeln. De
två kateterna får namn efter var de ligger, sett från den vinkel man räknar
med. I figuren heter vinkeln $\alpha$ (alfa).

::: figur
<svg viewBox="-20 -125 318 157" width="355" height="175" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, sans-serif" role="img" aria-label="En rätvinklig triangel med vinkeln alfa nere till vänster. Den vågräta sidan vid alfa är närliggande katet. Den lodräta sidan mitt emot alfa är motstående katet. Den sneda sidan är hypotenusan.">
<polygon points="0,0 190,0 190,-119" fill="#e9f0dc" stroke="#2b3a4a" stroke-width="2" stroke-linejoin="round"/>
<polyline points="181,0 181,-9 190,-9" fill="none" stroke="#2b3a4a" stroke-width="1.2"/>
<path d="M22.4 0 A22.4 22.4 0 0 0 19 -11.9" fill="none" stroke="#2b3a4a" stroke-width="1.4"/>
<text x="33.3" y="-3.6" font-size="17" text-anchor="middle" fill="#1d2733"><tspan font-style="italic">α</tspan></text>
<text x="95" y="24" font-size="17" text-anchor="middle" fill="#1d2733">närliggande katet</text>
<text x="199" y="-62" font-size="17" text-anchor="start" fill="#1d2733">motstående</text>
<text x="199" y="-42" font-size="17" text-anchor="start" fill="#1d2733">katet</text>
<text x="80" y="-68" font-size="17" text-anchor="end" fill="#1d2733">hypotenusa</text>
</svg>
Sidornas namn, sett från vinkeln $\alpha$.
:::

- **Motstående katet** ligger mitt emot vinkeln.
- **Närliggande katet** ligger intill vinkeln.

Räknar man i stället med den andra spetsiga vinkeln, $\beta$ (beta), byter
kateterna namn med varandra. Börja därför alltid med att se efter vilken vinkel
det gäller.

::: figur
<svg viewBox="-20 -125 318 157" width="355" height="175" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, sans-serif" role="img" aria-label="Samma triangel, men med vinkeln beta uppe till höger. Nu är den lodräta sidan närliggande katet och den vågräta sidan motstående katet. Hypotenusan är densamma.">
<polygon points="0,0 190,0 190,-119" fill="#e9f0dc" stroke="#2b3a4a" stroke-width="2" stroke-linejoin="round"/>
<polyline points="181,0 181,-9 190,-9" fill="none" stroke="#2b3a4a" stroke-width="1.2"/>
<path d="M190 -93 A26 26 0 0 1 168 -105.2" fill="none" stroke="#2b3a4a" stroke-width="1.4"/>
<text x="170.1" y="-77.1" font-size="17" text-anchor="middle" fill="#1d2733"><tspan font-style="italic">β</tspan></text>
<text x="95" y="24" font-size="17" text-anchor="middle" fill="#1d2733">motstående katet</text>
<text x="199" y="-62" font-size="17" text-anchor="start" fill="#1d2733">närliggande</text>
<text x="199" y="-42" font-size="17" text-anchor="start" fill="#1d2733">katet</text>
<text x="80" y="-68" font-size="17" text-anchor="end" fill="#1d2733">hypotenusa</text>
</svg>
Samma triangel, sett från vinkeln $\beta$.
:::

## Samma vinkel ger samma tal

Figuren visar en ramp från sidan. Efter 4 m är höjden 2 m, och efter 8 m är
höjden 4 m.

::: figur
<svg viewBox="-6 -106 250 162" width="279" height="181" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, sans-serif" role="img" aria-label="En ramp ritad som en rätvinklig triangel. Efter 4 m vågrätt är höjden 2 m. Efter 8 m vågrätt är höjden 4 m. Vinkeln alfa är densamma.">
<polygon points="0,0 200,0 200,-100" fill="#e9f0dc" stroke="#2b3a4a" stroke-width="2" stroke-linejoin="round"/>
<line x1="100" y1="0" x2="100" y2="-50" stroke="#2b3a4a" stroke-width="2"/>
<polyline points="91,0 91,-9 100,-9" fill="none" stroke="#2b3a4a" stroke-width="1.2"/>
<polyline points="191,0 191,-9 200,-9" fill="none" stroke="#2b3a4a" stroke-width="1.2"/>
<path d="M29.1 0 A29.1 29.1 0 0 0 26 -13" fill="none" stroke="#2b3a4a" stroke-width="1.4"/>
<text x="40.2" y="-3.5" font-size="17" text-anchor="middle" fill="#1d2733"><tspan font-style="italic">α</tspan></text>
<text x="108" y="-19" font-size="17" text-anchor="start" fill="#1d2733">2 m</text>
<text x="209" y="-44" font-size="17" text-anchor="start" fill="#1d2733">4 m</text>
<line x1="0" y1="12" x2="0" y2="24" stroke="#2b3a4a" stroke-width="1.6"/>
<line x1="100" y1="12" x2="100" y2="24" stroke="#2b3a4a" stroke-width="1.6"/>
<line x1="0" y1="18" x2="30" y2="18" stroke="#2b3a4a" stroke-width="1.6"/>
<line x1="70" y1="18" x2="100" y2="18" stroke="#2b3a4a" stroke-width="1.6"/>
<text x="50" y="24" font-size="17" text-anchor="middle" fill="#1d2733">4 m</text>
<line x1="0" y1="38" x2="0" y2="50" stroke="#2b3a4a" stroke-width="1.6"/>
<line x1="200" y1="38" x2="200" y2="50" stroke="#2b3a4a" stroke-width="1.6"/>
<line x1="0" y1="44" x2="80" y2="44" stroke="#2b3a4a" stroke-width="1.6"/>
<line x1="120" y1="44" x2="200" y2="44" stroke="#2b3a4a" stroke-width="1.6"/>
<text x="100" y="50" font-size="17" text-anchor="middle" fill="#1d2733">8 m</text>
</svg>
Två trianglar med samma vinkel $\alpha$.
:::

Dela höjden med längden på båda ställena:

$$ \dfrac{2}{4} = 0{,}5 \qquad \dfrac{4}{8} = 0{,}5 $$

Det blir samma tal. Det beror på att trianglarna är likformiga. Talet beror
alltså bara på vinkeln och inte på hur stor triangeln är. Det kallas
**tangens** för vinkeln och skrivs $\tan \alpha$. Här är $\tan \alpha = 0{,}5$.

På samma sätt får man **sinus** och **cosinus** genom att dela en katet med
hypotenusan.

::: formel "Tangens, sinus och cosinus"
$$ \tan \alpha = \dfrac{\text{motstående katet}}{\text{närliggande katet}} $$

$$ \sin \alpha = \dfrac{\text{motstående katet}}{\text{hypotenusan}} $$

$$ \cos \alpha = \dfrac{\text{närliggande katet}}{\text{hypotenusan}} $$
:::

Räknaren ger talet för andra vinklar. Den måste vara inställd på grader (DEG).
Prova med $\tan 45^\circ$. Då ska räknaren visa 1.

## Räkna ut en sida

::: formel "Räkna ut en sida"
1. **Namnge sidorna.** Utgå från vinkeln du vet. Vilken sida är känd, och vilken söker du?
2. **Välj** den formel där just de två sidorna finns med.
3. **Sätt in** det du vet och lös ekvationen.
:::

::: exempel "Exempel 1 — Räkna ut en katet (Grund)"
hjälpmedel: räknare
**Beräkna $x$ i trianglarna. Avrunda till en decimal.**

::: figur
<svg viewBox="-32 -125 264 357.7" width="295" height="400" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, sans-serif" role="img" aria-label="Två rätvinkliga trianglar. I triangel a är vinkeln 35 grader, närliggande katet 8 cm och motstående katet x. I triangel b är vinkeln 40 grader, hypotenusan 12 cm och närliggande katet x.">
<polygon points="0,0 170,0 170,-119" fill="#e9f0dc" stroke="#2b3a4a" stroke-width="2" stroke-linejoin="round"/>
<polyline points="161,0 161,-9 170,-9" fill="none" stroke="#2b3a4a" stroke-width="1.2"/>
<path d="M26 0 A26 26 0 0 0 21.3 -14.9" fill="none" stroke="#2b3a4a" stroke-width="1.4"/>
<text x="43.3" y="-7.6" font-size="17" text-anchor="middle" fill="#1d2733">35°</text>
<text x="-6" y="-105" font-size="17" text-anchor="end" fill="#1d2733">a)</text>
<text x="85" y="24" font-size="17" text-anchor="middle" fill="#1d2733">8 cm</text>
<text x="179" y="-53.5" font-size="17" text-anchor="start" fill="#1d2733"><tspan font-style="italic">x</tspan></text>
<polygon points="0,200.6 170,200.6 170,58" fill="#e9f0dc" stroke="#2b3a4a" stroke-width="2" stroke-linejoin="round"/>
<polyline points="161,200.6 161,191.6 170,191.6" fill="none" stroke="#2b3a4a" stroke-width="1.2"/>
<path d="M22 200.6 A22 22 0 0 0 16.9 186.5" fill="none" stroke="#2b3a4a" stroke-width="1.4"/>
<text x="38.9" y="192.5" font-size="17" text-anchor="middle" fill="#1d2733">40°</text>
<text x="-6" y="72" font-size="17" text-anchor="end" fill="#1d2733">b)</text>
<text x="85" y="224.6" font-size="17" text-anchor="middle" fill="#1d2733"><tspan font-style="italic">x</tspan></text>
<text x="76.6" y="123.7" font-size="17" text-anchor="end" fill="#1d2733">12 cm</text>
</svg>
:::

::: handskrift
typ: ma1a-trigsida
:::

::: textlosning
**a)** Sidan 8 cm är närliggande katet till 35°, och $x$ är motstående katet. Båda finns med i formeln för tangens:

$$ \tan 35^\circ = \dfrac{x}{8} $$

Vi multiplicerar båda led med 8:

$$ \tan 35^\circ \mathbin{\boldsymbol{\cdot}} \boldsymbol{8} = \dfrac{x}{8} \mathbin{\boldsymbol{\cdot}} \boldsymbol{8} $$

$$ 8 \cdot \tan 35^\circ = x $$

$$ x \approx 5{,}60 $$

**Svar:** Cirka 5,6 cm

**b)** Sidan 12 cm är hypotenusan, och $x$ är närliggande katet till 40°. Då är det cosinus vi ska använda:

$$ \cos 40^\circ = \dfrac{x}{12} $$

Vi multiplicerar båda led med 12:

$$ \cos 40^\circ \mathbin{\boldsymbol{\cdot}} \boldsymbol{12} = \dfrac{x}{12} \mathbin{\boldsymbol{\cdot}} \boldsymbol{12} $$

$$ 12 \cdot \cos 40^\circ = x $$

$$ x \approx 9{,}19 $$

Kontroll: hypotenusan är längst, och 9,19 är mindre än 12. Det stämmer.

**Svar:** Cirka 9,2 cm
:::
:::

I exemplet stod $x$ i täljaren. Söker man hypotenusan hamnar $x$ i nämnaren. Då
behövs ett steg till: först multiplicerar man båda led med $x$.

::: exempel "Exempel 2 — När sidan står i nämnaren (Mellan)"
hjälpmedel: räknare
**En klättervägg lutar. Den är 6 m hög och bildar vinkeln 70° med marken. Hur långt är det att klättra från marken till toppen? Avrunda till en decimal.**

::: figur
<svg viewBox="-32 -178 165.1 186" width="185" height="208" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, sans-serif" role="img" aria-label="En klättervägg sedd från sidan. Väggen lutar och bildar vinkeln 70 grader med marken. Den är 6 m hög. Sträckan x går längs väggen från marken till toppen.">
<line x1="-30" y1="0" x2="105.1" y2="0" stroke="#7d766a" stroke-width="3"/>
<polygon points="0,-1.5 61.1,-1.5 61.1,-168" fill="#dfe6ea" stroke="#2b3a4a" stroke-width="1.6" stroke-linejoin="round"/>
<line x1="0" y1="-1.5" x2="61.1" y2="-168" stroke="#8a6a45" stroke-width="5"/>
<circle cx="0.4" cy="-15.7" r="3.6" fill="#1f5fa8" stroke="#2b3a4a" stroke-width=".8"/>
<circle cx="5.5" cy="-29.7" r="3.6" fill="#4f9a5b" stroke="#2b3a4a" stroke-width=".8"/>
<circle cx="10.6" cy="-43.7" r="3.6" fill="#c9a227" stroke="#2b3a4a" stroke-width=".8"/>
<circle cx="15.7" cy="-57.7" r="3.6" fill="#e07b39" stroke="#2b3a4a" stroke-width=".8"/>
<circle cx="20.8" cy="-71.7" r="3.6" fill="#1f5fa8" stroke="#2b3a4a" stroke-width=".8"/>
<circle cx="25.9" cy="-85.7" r="3.6" fill="#4f9a5b" stroke="#2b3a4a" stroke-width=".8"/>
<circle cx="31" cy="-99.7" r="3.6" fill="#c9a227" stroke="#2b3a4a" stroke-width=".8"/>
<circle cx="36.1" cy="-113.7" r="3.6" fill="#e07b39" stroke="#2b3a4a" stroke-width=".8"/>
<circle cx="41.2" cy="-127.7" r="3.6" fill="#1f5fa8" stroke="#2b3a4a" stroke-width=".8"/>
<circle cx="46.3" cy="-141.7" r="3.6" fill="#4f9a5b" stroke="#2b3a4a" stroke-width=".8"/>
<circle cx="51.4" cy="-155.7" r="3.6" fill="#c9a227" stroke="#2b3a4a" stroke-width=".8"/>
<polyline points="52.1,-1.5 52.1,-10.5 61.1,-10.5" fill="none" stroke="#2b3a4a" stroke-width="1.2"/>
<path d="M22 -1.5 A22 22 0 0 0 7.5 -22.2" fill="none" stroke="#2b3a4a" stroke-width="1.4"/>
<text x="33.9" y="-19.2" font-size="17" text-anchor="middle" fill="#1d2733">70°</text>
<text x="10.6" y="-90" font-size="17" text-anchor="end" fill="#1d2733"><tspan font-style="italic">x</tspan></text>
<line x1="65.1" y1="-168" x2="97.1" y2="-168" stroke="#2b3a4a" stroke-width="1" stroke-dasharray="3 3"/>
<line x1="91.1" y1="-164" x2="91.1" y2="-5" stroke="#2b3a4a" stroke-width="1.4"/>
<polygon points="91.1,-168 87.1,-160 95.1,-160" fill="#2b3a4a"/><polygon points="91.1,-2 87.1,-10 95.1,-10" fill="#2b3a4a"/>
<text x="101.1" y="-78" font-size="17" text-anchor="start" fill="#1d2733">6 m</text>
</svg>
:::

::: handskrift
typ: ma1a-trignamnare
:::

::: textlosning
Sträckan $x$ längs väggen är hypotenusan. Höjden 6 m är motstående katet till 70°. Då är det sinus vi ska använda:

$$ \sin 70^\circ = \dfrac{6}{x} $$

$x$ står i nämnaren. Vi multiplicerar båda led med $x$:

$$ \sin 70^\circ \mathbin{\boldsymbol{\cdot}} \boldsymbol{x} = \dfrac{6}{x} \mathbin{\boldsymbol{\cdot}} \boldsymbol{x} $$

$$ x \cdot \sin 70^\circ = 6 $$

Vi dividerar båda led med $\sin 70^\circ$:

$$ \dfrac{x \cdot \sin 70^\circ}{\boldsymbol{\sin 70^\circ}} = \dfrac{6}{\boldsymbol{\sin 70^\circ}} $$

$$ x = \dfrac{6}{\sin 70^\circ} \approx 6{,}39 $$

Kontroll: hypotenusan ska vara längre än höjden 6 m. Det stämmer.

**Svar:** Cirka 6,4 m
:::
:::

## Räkna ut en vinkel

När två sidor är kända är det vinkeln som söks. Räknaren har knappar som går
åt andra hållet, från talet till vinkeln. De heter $\tan^{-1}$, $\sin^{-1}$ och
$\cos^{-1}$. Till exempel är $\tan 45^\circ = 1$, och därför är
$\tan^{-1}(1) = 45^\circ$.

::: formel "Räkna ut en vinkel"
1. **Namnge de två sidorna du vet,** sett från vinkeln du söker.
2. **Välj** den formel där de två sidorna finns med och sätt in dem.
3. **Räkna ut vinkeln** med $\tan^{-1}$, $\sin^{-1}$ eller $\cos^{-1}$.
:::

::: exempel "Exempel 3 — Räkna ut en vinkel (Grund)"
hjälpmedel: räknare
**Beräkna vinkeln $\alpha$. Avrunda till en decimal.**

::: figur
<svg viewBox="-4 -141 235.3 147" width="263" height="164" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, sans-serif" role="img" aria-label="En rätvinklig triangel. Motstående katet till vinkeln alfa är 3 cm och hypotenusan är 5 cm.">
<polygon points="0,0 180,0 180,-135" fill="#e9f0dc" stroke="#2b3a4a" stroke-width="2" stroke-linejoin="round"/>
<polyline points="171,0 171,-9 180,-9" fill="none" stroke="#2b3a4a" stroke-width="1.2"/>
<path d="M22 0 A22 22 0 0 0 17.6 -13.2" fill="none" stroke="#2b3a4a" stroke-width="1.4"/>
<text x="32.5" y="-4.8" font-size="17" text-anchor="middle" fill="#1d2733"><tspan font-style="italic">α</tspan></text>
<text x="189" y="-61.5" font-size="17" text-anchor="start" fill="#1d2733">3 cm</text>
<text x="82" y="-73.5" font-size="17" text-anchor="end" fill="#1d2733">5 cm</text>
</svg>
:::

::: handskrift
typ: ma1a-trigvinkel
:::

::: textlosning
Sidan 3 cm är motstående katet till $\alpha$, och 5 cm är hypotenusan. Då är det sinus vi ska använda:

$$ \sin \alpha = \dfrac{3}{5} $$

$$ \alpha = \sin^{-1}\left(\dfrac{3}{5}\right) \approx 36{,}87^\circ $$

**Svar:** Cirka 36,9°
:::
:::

## Lutningar i arbetet

Hur mycket något lutar anges ofta som en vinkel mot det vågräta. Den kan vara
svår att mäta direkt. Då mäter man i stället höjden och den vågräta längden.
De är motstående och närliggande katet, så vinkeln räknas ut med tangens.

::: exempel "Exempel 4 — Hur mycket lutar det? (Mellan)"
hjälpmedel: räknare
::: variant standard
**Elin bygger en cykelramp av en träskiva. Rampen är 0,6 m hög och 1,4 m lång, mätt längs marken. Rampen ska luta högst 25°.<br>a) Hur många grader lutar rampen? Avrunda till en decimal.<br>b) Är kravet på lutningen uppfyllt?**

::: figur
<svg viewBox="-4 -89.6 255.3 121.6" width="285" height="136" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, sans-serif" role="img" aria-label="En rätvinklig triangel som visar lutningen från sidan. Höjden är 0,6 m och den vågräta längden 1,4 m. Vinkeln alfa är lutningen.">
<polygon points="0,0 195,0 195,-83.6" fill="#e9f0dc" stroke="#2b3a4a" stroke-width="2" stroke-linejoin="round"/>
<polyline points="186,0 186,-9 195,-9" fill="none" stroke="#2b3a4a" stroke-width="1.2"/>
<path d="M34.6 0 A34.6 34.6 0 0 0 31.8 -13.6" fill="none" stroke="#2b3a4a" stroke-width="1.4"/>
<text x="45.8" y="-3.4" font-size="17" text-anchor="middle" fill="#1d2733"><tspan font-style="italic">α</tspan></text>
<text x="97.5" y="24" font-size="17" text-anchor="middle" fill="#1d2733">1,4 m</text>
<text x="204" y="-35.8" font-size="17" text-anchor="start" fill="#1d2733">0,6 m</text>
</svg>
:::

::: handskrift
typ: ma1a-lutning
variant: standard
:::

::: textlosning
**a)** Höjden, 0,6 m, är motstående katet till vinkeln. Den vågräta längden, 1,4 m, är närliggande katet. Då är det tangens vi ska använda:

$$ \tan \alpha = \dfrac{0{,}6}{1{,}4} $$

$$ \alpha = \tan^{-1}\left(\dfrac{0{,}6}{1{,}4}\right) \approx 23{,}20^\circ $$

**Svar:** Cirka 23,2°

**b)** 23,2° är mindre än 25°, och kravet är högst 25°.

**Svar:** Ja, kravet är uppfyllt
:::
:::

::: variant barn
**En pulkabacke på förskolans gård är 2,6 m hög och 9,5 m lång, mätt vågrätt. Personalen vill att backen lutar högst 18°.<br>a) Hur många grader lutar backen? Avrunda till en decimal.<br>b) Är kravet på lutningen uppfyllt?**

::: figur
<svg viewBox="-4 -59.4 255.3 91.4" width="285" height="102" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, sans-serif" role="img" aria-label="En rätvinklig triangel som visar lutningen från sidan. Höjden är 2,6 m och den vågräta längden 9,5 m. Vinkeln alfa är lutningen.">
<polygon points="0,0 195,0 195,-53.4" fill="#e9f0dc" stroke="#2b3a4a" stroke-width="2" stroke-linejoin="round"/>
<polyline points="186,0 186,-9 195,-9" fill="none" stroke="#2b3a4a" stroke-width="1.2"/>
<path d="M56.1 0 A56.1 56.1 0 0 0 54.1 -14.8" fill="none" stroke="#2b3a4a" stroke-width="1.4"/>
<text x="67.7" y="-3.1" font-size="17" text-anchor="middle" fill="#1d2733"><tspan font-style="italic">α</tspan></text>
<text x="97.5" y="24" font-size="17" text-anchor="middle" fill="#1d2733">9,5 m</text>
<text x="204" y="-20.7" font-size="17" text-anchor="start" fill="#1d2733">2,6 m</text>
</svg>
:::

::: handskrift
typ: ma1a-lutning
variant: barn
:::

::: textlosning
**a)** Höjden, 2,6 m, är motstående katet till vinkeln. Den vågräta längden, 9,5 m, är närliggande katet. Då är det tangens vi ska använda:

$$ \tan \alpha = \dfrac{2{,}6}{9{,}5} $$

$$ \alpha = \tan^{-1}\left(\dfrac{2{,}6}{9{,}5}\right) \approx 15{,}31^\circ $$

**Svar:** Cirka 15,3°

**b)** 15,3° är mindre än 18°, och kravet är högst 18°.

**Svar:** Ja, kravet är uppfyllt
:::
:::

::: variant bygg
**Taket på ett garage stiger 1,6 m från väggen till nocken. Avståndet mellan väggen och nocken är 4,2 m, mätt vågrätt. Betongpannorna som ska läggas kräver att taket lutar minst 14°.<br>a) Hur många grader lutar taket? Avrunda till en decimal.<br>b) Är kravet på lutningen uppfyllt?**

::: figur
<svg viewBox="-4 -80.3 255.3 112.3" width="285" height="125" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, sans-serif" role="img" aria-label="En rätvinklig triangel som visar lutningen från sidan. Höjden är 1,6 m och den vågräta längden 4,2 m. Vinkeln alfa är lutningen.">
<polygon points="0,0 195,0 195,-74.3" fill="#e9f0dc" stroke="#2b3a4a" stroke-width="2" stroke-linejoin="round"/>
<polyline points="186,0 186,-9 195,-9" fill="none" stroke="#2b3a4a" stroke-width="1.2"/>
<path d="M39.4 0 A39.4 39.4 0 0 0 36.8 -14" fill="none" stroke="#2b3a4a" stroke-width="1.4"/>
<text x="50.7" y="-3.3" font-size="17" text-anchor="middle" fill="#1d2733"><tspan font-style="italic">α</tspan></text>
<text x="97.5" y="24" font-size="17" text-anchor="middle" fill="#1d2733">4,2 m</text>
<text x="204" y="-31.1" font-size="17" text-anchor="start" fill="#1d2733">1,6 m</text>
</svg>
:::

::: handskrift
typ: ma1a-lutning
variant: bygg
:::

::: textlosning
**a)** Höjden, 1,6 m, är motstående katet till vinkeln. Den vågräta längden, 4,2 m, är närliggande katet. Då är det tangens vi ska använda:

$$ \tan \alpha = \dfrac{1{,}6}{4{,}2} $$

$$ \alpha = \tan^{-1}\left(\dfrac{1{,}6}{4{,}2}\right) \approx 20{,}85^\circ $$

**Svar:** Cirka 20,9°

**b)** 20,9° är mer än 14°, och kravet är minst 14°.

**Svar:** Ja, kravet är uppfyllt
:::
:::

::: variant el
**En strålkastare på marken lyser snett upp mot en skylt på en vägg. Skylten sitter 4,8 m över marken. Strålkastaren står 6,5 m från väggen. Elektrikern vill att ljusstrålen lutar minst 30°.<br>a) Hur många grader lutar ljusstrålen? Avrunda till en decimal.<br>b) Är kravet på lutningen uppfyllt?**

::: figur
<svg viewBox="-4 -131.5 230.3 163.5" width="257" height="183" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, sans-serif" role="img" aria-label="En rätvinklig triangel som visar lutningen från sidan. Höjden är 4,8 m och den vågräta längden 6,5 m. Vinkeln alfa är lutningen.">
<polygon points="0,0 170,0 170,-125.5" fill="#e9f0dc" stroke="#2b3a4a" stroke-width="2" stroke-linejoin="round"/>
<polyline points="161,0 161,-9 170,-9" fill="none" stroke="#2b3a4a" stroke-width="1.2"/>
<path d="M22 0 A22 22 0 0 0 17.7 -13.1" fill="none" stroke="#2b3a4a" stroke-width="1.4"/>
<text x="32.5" y="-4.7" font-size="17" text-anchor="middle" fill="#1d2733"><tspan font-style="italic">α</tspan></text>
<text x="85" y="24" font-size="17" text-anchor="middle" fill="#1d2733">6,5 m</text>
<text x="179" y="-56.8" font-size="17" text-anchor="start" fill="#1d2733">4,8 m</text>
</svg>
:::

::: handskrift
typ: ma1a-lutning
variant: el
:::

::: textlosning
**a)** Höjden, 4,8 m, är motstående katet till vinkeln. Den vågräta längden, 6,5 m, är närliggande katet. Då är det tangens vi ska använda:

$$ \tan \alpha = \dfrac{4{,}8}{6{,}5} $$

$$ \alpha = \tan^{-1}\left(\dfrac{4{,}8}{6{,}5}\right) \approx 36{,}44^\circ $$

**Svar:** Cirka 36,4°

**b)** 36,4° är mer än 30°, och kravet är minst 30°.

**Svar:** Ja, kravet är uppfyllt
:::
:::

::: variant fordon
**Nedfarten till ett parkeringsgarage går 2,6 m nedåt. Den är 16 m lång, mätt vågrätt. Enligt beställaren får nedfarten luta högst 8°.<br>a) Hur många grader lutar nedfarten? Avrunda till en decimal.<br>b) Är kravet på lutningen uppfyllt?**

::: figur
<svg viewBox="-4 -37.7 255.3 69.7" width="285" height="78" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, sans-serif" role="img" aria-label="En rätvinklig triangel som visar lutningen från sidan. Höjden är 2,6 m och den vågräta längden 16 m. Vinkeln alfa är lutningen.">
<polygon points="0,0 195,0 195,-31.7" fill="#e9f0dc" stroke="#2b3a4a" stroke-width="2" stroke-linejoin="round"/>
<polyline points="186,0 186,-9 195,-9" fill="none" stroke="#2b3a4a" stroke-width="1.2"/>
<path d="M99.6 0 A99.6 99.6 0 0 0 98.3 -16" fill="none" stroke="#2b3a4a" stroke-width="1.4"/>
<text x="111.5" y="-3" font-size="17" text-anchor="middle" fill="#1d2733"><tspan font-style="italic">α</tspan></text>
<text x="97.5" y="24" font-size="17" text-anchor="middle" fill="#1d2733">16 m</text>
<text x="204" y="-9.8" font-size="17" text-anchor="start" fill="#1d2733">2,6 m</text>
</svg>
:::

::: handskrift
typ: ma1a-lutning
variant: fordon
:::

::: textlosning
**a)** Höjden, 2,6 m, är motstående katet till vinkeln. Den vågräta längden, 16 m, är närliggande katet. Då är det tangens vi ska använda:

$$ \tan \alpha = \dfrac{2{,}6}{16} $$

$$ \alpha = \tan^{-1}\left(\dfrac{2{,}6}{16}\right) \approx 9{,}23^\circ $$

**Svar:** Cirka 9,2°

**b)** 9,2° är mer än 8°, och kravet är högst 8°.

**Svar:** Nej, kravet är inte uppfyllt
:::
:::

::: variant frisor
**I salongen finns en lutande hylla för hårprodukter. Bakkanten är 12 cm högre än framkanten. Avståndet mellan kanterna är 35 cm, mätt vågrätt. Hyllan får luta högst 20°, annars glider flaskorna.<br>a) Hur många grader lutar hyllan? Avrunda till en decimal.<br>b) Är kravet på lutningen uppfyllt?**

::: figur
<svg viewBox="-4 -72.9 259.5 104.9" width="290" height="117" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, sans-serif" role="img" aria-label="En rätvinklig triangel som visar lutningen från sidan. Höjden är 12 cm och den vågräta längden 35 cm. Vinkeln alfa är lutningen.">
<polygon points="0,0 195,0 195,-66.9" fill="#e9f0dc" stroke="#2b3a4a" stroke-width="2" stroke-linejoin="round"/>
<polyline points="186,0 186,-9 195,-9" fill="none" stroke="#2b3a4a" stroke-width="1.2"/>
<path d="M44.1 0 A44.1 44.1 0 0 0 41.7 -14.3" fill="none" stroke="#2b3a4a" stroke-width="1.4"/>
<text x="55.6" y="-3.3" font-size="17" text-anchor="middle" fill="#1d2733"><tspan font-style="italic">α</tspan></text>
<text x="97.5" y="24" font-size="17" text-anchor="middle" fill="#1d2733">35 cm</text>
<text x="204" y="-27.4" font-size="17" text-anchor="start" fill="#1d2733">12 cm</text>
</svg>
:::

::: handskrift
typ: ma1a-lutning
variant: frisor
:::

::: textlosning
**a)** Höjden, 12 cm, är motstående katet till vinkeln. Den vågräta längden, 35 cm, är närliggande katet. Då är det tangens vi ska använda:

$$ \tan \alpha = \dfrac{12}{35} $$

$$ \alpha = \tan^{-1}\left(\dfrac{12}{35}\right) \approx 18{,}92^\circ $$

**Svar:** Cirka 18,9°

**b)** 18,9° är mindre än 20°, och kravet är högst 20°.

**Svar:** Ja, kravet är uppfyllt
:::
:::

::: variant handel
**Butikens fruktdisk lutar mot kunderna. Bakkanten är 25 cm högre än framkanten. Avståndet mellan kanterna är 60 cm, mätt vågrätt. Disken ska luta högst 25°, annars rullar frukten ned.<br>a) Hur många grader lutar disken? Avrunda till en decimal.<br>b) Är kravet på lutningen uppfyllt?**

::: figur
<svg viewBox="-4 -87.2 259.5 119.2" width="290" height="133" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, sans-serif" role="img" aria-label="En rätvinklig triangel som visar lutningen från sidan. Höjden är 25 cm och den vågräta längden 60 cm. Vinkeln alfa är lutningen.">
<polygon points="0,0 195,0 195,-81.2" fill="#e9f0dc" stroke="#2b3a4a" stroke-width="2" stroke-linejoin="round"/>
<polyline points="186,0 186,-9 195,-9" fill="none" stroke="#2b3a4a" stroke-width="1.2"/>
<path d="M35.7 0 A35.7 35.7 0 0 0 32.9 -13.7" fill="none" stroke="#2b3a4a" stroke-width="1.4"/>
<text x="47" y="-3.4" font-size="17" text-anchor="middle" fill="#1d2733"><tspan font-style="italic">α</tspan></text>
<text x="97.5" y="24" font-size="17" text-anchor="middle" fill="#1d2733">60 cm</text>
<text x="204" y="-34.6" font-size="17" text-anchor="start" fill="#1d2733">25 cm</text>
</svg>
:::

::: handskrift
typ: ma1a-lutning
variant: handel
:::

::: textlosning
**a)** Höjden, 25 cm, är motstående katet till vinkeln. Den vågräta längden, 60 cm, är närliggande katet. Då är det tangens vi ska använda:

$$ \tan \alpha = \dfrac{25}{60} $$

$$ \alpha = \tan^{-1}\left(\dfrac{25}{60}\right) \approx 22{,}62^\circ $$

**Svar:** Cirka 22,6°

**b)** 22,6° är mindre än 25°, och kravet är högst 25°.

**Svar:** Ja, kravet är uppfyllt
:::
:::

::: variant hotell
**Hotellet ska bygga en ny rak trappa till frukostmatsalen. Trappan är 2,8 m hög och 4,6 m lång, mätt längs golvet. Hotellet vill att trappan lutar högst 35°.<br>a) Hur många grader lutar trappan? Avrunda till en decimal.<br>b) Är kravet på lutningen uppfyllt?**

::: figur
<svg viewBox="-4 -109.5 230.3 141.5" width="257" height="158" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, sans-serif" role="img" aria-label="En rätvinklig triangel som visar lutningen från sidan. Höjden är 2,8 m och den vågräta längden 4,6 m. Vinkeln alfa är lutningen.">
<polygon points="0,0 170,0 170,-103.5" fill="#e9f0dc" stroke="#2b3a4a" stroke-width="2" stroke-linejoin="round"/>
<polyline points="161,0 161,-9 170,-9" fill="none" stroke="#2b3a4a" stroke-width="1.2"/>
<path d="M23.1 0 A23.1 23.1 0 0 0 19.8 -12" fill="none" stroke="#2b3a4a" stroke-width="1.4"/>
<text x="34" y="-3.5" font-size="17" text-anchor="middle" fill="#1d2733"><tspan font-style="italic">α</tspan></text>
<text x="85" y="24" font-size="17" text-anchor="middle" fill="#1d2733">4,6 m</text>
<text x="179" y="-45.7" font-size="17" text-anchor="start" fill="#1d2733">2,8 m</text>
</svg>
:::

::: handskrift
typ: ma1a-lutning
variant: hotell
:::

::: textlosning
**a)** Höjden, 2,8 m, är motstående katet till vinkeln. Den vågräta längden, 4,6 m, är närliggande katet. Då är det tangens vi ska använda:

$$ \tan \alpha = \dfrac{2{,}8}{4{,}6} $$

$$ \alpha = \tan^{-1}\left(\dfrac{2{,}8}{4{,}6}\right) \approx 31{,}33^\circ $$

**Svar:** Cirka 31,3°

**b)** 31,3° är mindre än 35°, och kravet är högst 35°.

**Svar:** Ja, kravet är uppfyllt
:::
:::

::: variant industri
**I en fabrik glider paket nedför en rak ränna. Rännan börjar 1,3 m högre upp än den slutar. Den är 2,4 m lång, mätt längs golvet. Rännan ska luta minst 25°, annars stannar paketen.<br>a) Hur många grader lutar rännan? Avrunda till en decimal.<br>b) Är kravet på lutningen uppfyllt?**

::: figur
<svg viewBox="-4 -111.6 255.3 143.6" width="285" height="161" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, sans-serif" role="img" aria-label="En rätvinklig triangel som visar lutningen från sidan. Höjden är 1,3 m och den vågräta längden 2,4 m. Vinkeln alfa är lutningen.">
<polygon points="0,0 195,0 195,-105.6" fill="#e9f0dc" stroke="#2b3a4a" stroke-width="2" stroke-linejoin="round"/>
<polyline points="186,0 186,-9 195,-9" fill="none" stroke="#2b3a4a" stroke-width="1.2"/>
<path d="M26.5 0 A26.5 26.5 0 0 0 23.3 -12.6" fill="none" stroke="#2b3a4a" stroke-width="1.4"/>
<text x="37.6" y="-3.5" font-size="17" text-anchor="middle" fill="#1d2733"><tspan font-style="italic">α</tspan></text>
<text x="97.5" y="24" font-size="17" text-anchor="middle" fill="#1d2733">2,4 m</text>
<text x="204" y="-46.8" font-size="17" text-anchor="start" fill="#1d2733">1,3 m</text>
</svg>
:::

::: handskrift
typ: ma1a-lutning
variant: industri
:::

::: textlosning
**a)** Höjden, 1,3 m, är motstående katet till vinkeln. Den vågräta längden, 2,4 m, är närliggande katet. Då är det tangens vi ska använda:

$$ \tan \alpha = \dfrac{1{,}3}{2{,}4} $$

$$ \alpha = \tan^{-1}\left(\dfrac{1{,}3}{2{,}4}\right) \approx 28{,}44^\circ $$

**Svar:** Cirka 28,4°

**b)** 28,4° är mer än 25°, och kravet är minst 25°.

**Svar:** Ja, kravet är uppfyllt
:::
:::

::: variant natur
**En gräsklädd slänt är 3,5 m hög och 11 m lång, mätt vågrätt. Åkgräsklipparen får enligt tillverkaren köras där marken lutar högst 15°.<br>a) Hur många grader lutar slänten? Avrunda till en decimal.<br>b) Är kravet på lutningen uppfyllt?**

::: figur
<svg viewBox="-4 -68 255.3 100" width="285" height="112" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, sans-serif" role="img" aria-label="En rätvinklig triangel som visar lutningen från sidan. Höjden är 3,5 m och den vågräta längden 11 m. Vinkeln alfa är lutningen.">
<polygon points="0,0 195,0 195,-62" fill="#e9f0dc" stroke="#2b3a4a" stroke-width="2" stroke-linejoin="round"/>
<polyline points="186,0 186,-9 195,-9" fill="none" stroke="#2b3a4a" stroke-width="1.2"/>
<path d="M47.8 0 A47.8 47.8 0 0 0 45.5 -14.5" fill="none" stroke="#2b3a4a" stroke-width="1.4"/>
<text x="59.3" y="-3.2" font-size="17" text-anchor="middle" fill="#1d2733"><tspan font-style="italic">α</tspan></text>
<text x="97.5" y="24" font-size="17" text-anchor="middle" fill="#1d2733">11 m</text>
<text x="204" y="-25" font-size="17" text-anchor="start" fill="#1d2733">3,5 m</text>
</svg>
:::

::: handskrift
typ: ma1a-lutning
variant: natur
:::

::: textlosning
**a)** Höjden, 3,5 m, är motstående katet till vinkeln. Den vågräta längden, 11 m, är närliggande katet. Då är det tangens vi ska använda:

$$ \tan \alpha = \dfrac{3{,}5}{11} $$

$$ \alpha = \tan^{-1}\left(\dfrac{3{,}5}{11}\right) \approx 17{,}65^\circ $$

**Svar:** Cirka 17,7°

**b)** 17,7° är mer än 15°, och kravet är högst 15°.

**Svar:** Nej, kravet är inte uppfyllt
:::
:::

::: variant restaurang
**I restaurangens kyl rullar läskburkar fram på en lutande hylla. Bakkanten är 9 cm högre än framkanten. Avståndet mellan kanterna är 50 cm, mätt vågrätt. Hyllan ska luta minst 12°, annars stannar burkarna.<br>a) Hur många grader lutar hyllan? Avrunda till en decimal.<br>b) Är kravet på lutningen uppfyllt?**

::: figur
<svg viewBox="-4 -41.1 250.3 73.1" width="280" height="82" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, sans-serif" role="img" aria-label="En rätvinklig triangel som visar lutningen från sidan. Höjden är 9 cm och den vågräta längden 50 cm. Vinkeln alfa är lutningen.">
<polygon points="0,0 195,0 195,-35.1" fill="#e9f0dc" stroke="#2b3a4a" stroke-width="2" stroke-linejoin="round"/>
<polyline points="186,0 186,-9 195,-9" fill="none" stroke="#2b3a4a" stroke-width="1.2"/>
<path d="M89 0 A89 89 0 0 0 87.6 -15.8" fill="none" stroke="#2b3a4a" stroke-width="1.4"/>
<text x="100.8" y="-3" font-size="17" text-anchor="middle" fill="#1d2733"><tspan font-style="italic">α</tspan></text>
<text x="97.5" y="24" font-size="17" text-anchor="middle" fill="#1d2733">50 cm</text>
<text x="204" y="-11.6" font-size="17" text-anchor="start" fill="#1d2733">9 cm</text>
</svg>
:::

::: handskrift
typ: ma1a-lutning
variant: restaurang
:::

::: textlosning
**a)** Höjden, 9 cm, är motstående katet till vinkeln. Den vågräta längden, 50 cm, är närliggande katet. Då är det tangens vi ska använda:

$$ \tan \alpha = \dfrac{9}{50} $$

$$ \alpha = \tan^{-1}\left(\dfrac{9}{50}\right) \approx 10{,}20^\circ $$

**Svar:** Cirka 10,2°

**b)** 10,2° är mindre än 12°, och kravet är minst 12°.

**Svar:** Nej, kravet är inte uppfyllt
:::
:::

::: variant vvs
**En solfångare som värmer vatten monteras på ett platt tak. Bakkanten är 1,3 m högre än framkanten. Avståndet mellan kanterna är 1,6 m, mätt längs taket. Montören vill att solfångaren lutar minst 35°.<br>a) Hur många grader lutar solfångaren? Avrunda till en decimal.<br>b) Är kravet på lutningen uppfyllt?**

::: figur
<svg viewBox="-4 -144.1 230.3 176.1" width="257" height="197" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, sans-serif" role="img" aria-label="En rätvinklig triangel som visar lutningen från sidan. Höjden är 1,3 m och den vågräta längden 1,6 m. Vinkeln alfa är lutningen.">
<polygon points="0,0 170,0 170,-138.1" fill="#e9f0dc" stroke="#2b3a4a" stroke-width="2" stroke-linejoin="round"/>
<polyline points="161,0 161,-9 170,-9" fill="none" stroke="#2b3a4a" stroke-width="1.2"/>
<path d="M22 0 A22 22 0 0 0 17.1 -13.9" fill="none" stroke="#2b3a4a" stroke-width="1.4"/>
<text x="32.2" y="-5.4" font-size="17" text-anchor="middle" fill="#1d2733"><tspan font-style="italic">α</tspan></text>
<text x="85" y="24" font-size="17" text-anchor="middle" fill="#1d2733">1,6 m</text>
<text x="179" y="-63.1" font-size="17" text-anchor="start" fill="#1d2733">1,3 m</text>
</svg>
:::

::: handskrift
typ: ma1a-lutning
variant: vvs
:::

::: textlosning
**a)** Höjden, 1,3 m, är motstående katet till vinkeln. Den vågräta längden, 1,6 m, är närliggande katet. Då är det tangens vi ska använda:

$$ \tan \alpha = \dfrac{1{,}3}{1{,}6} $$

$$ \alpha = \tan^{-1}\left(\dfrac{1{,}3}{1{,}6}\right) \approx 39{,}09^\circ $$

**Svar:** Cirka 39,1°

**b)** 39,1° är mer än 35°, och kravet är minst 35°.

**Svar:** Ja, kravet är uppfyllt
:::
:::

::: variant vard
**En kilformad kudde läggs i en säng så att patienten ligger med överkroppen högre. Kudden är 18 cm hög och 62 cm lång, mätt längs madrassen. Personalen vill att kudden lutar minst 15°.<br>a) Hur många grader lutar kudden? Avrunda till en decimal.<br>b) Är kravet på lutningen uppfyllt?**

::: figur
<svg viewBox="-4 -62.6 259.5 94.6" width="290" height="106" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, sans-serif" role="img" aria-label="En rätvinklig triangel som visar lutningen från sidan. Höjden är 18 cm och den vågräta längden 62 cm. Vinkeln alfa är lutningen.">
<polygon points="0,0 195,0 195,-56.6" fill="#e9f0dc" stroke="#2b3a4a" stroke-width="2" stroke-linejoin="round"/>
<polyline points="186,0 186,-9 195,-9" fill="none" stroke="#2b3a4a" stroke-width="1.2"/>
<path d="M52.7 0 A52.7 52.7 0 0 0 50.6 -14.7" fill="none" stroke="#2b3a4a" stroke-width="1.4"/>
<text x="64.2" y="-3.1" font-size="17" text-anchor="middle" fill="#1d2733"><tspan font-style="italic">α</tspan></text>
<text x="97.5" y="24" font-size="17" text-anchor="middle" fill="#1d2733">62 cm</text>
<text x="204" y="-22.3" font-size="17" text-anchor="start" fill="#1d2733">18 cm</text>
</svg>
:::

::: handskrift
typ: ma1a-lutning
variant: vard
:::

::: textlosning
**a)** Höjden, 18 cm, är motstående katet till vinkeln. Den vågräta längden, 62 cm, är närliggande katet. Då är det tangens vi ska använda:

$$ \tan \alpha = \dfrac{18}{62} $$

$$ \alpha = \tan^{-1}\left(\dfrac{18}{62}\right) \approx 16{,}19^\circ $$

**Svar:** Cirka 16,2°

**b)** 16,2° är mer än 15°, och kravet är minst 15°.

**Svar:** Ja, kravet är uppfyllt
:::
:::
:::

::: sammanfattning "Sammanfattning"
::: sampunkt "Sidornas namn"
- **Hypotenusan:** den längsta sidan, mitt emot den räta vinkeln.
- **Motstående katet:** mitt emot vinkeln man räknar med.
- **Närliggande katet:** intill vinkeln man räknar med.
:::

::: sampunkt "Formlerna"
- $\tan \alpha = \dfrac{\text{motstående}}{\text{närliggande}}$
- $\sin \alpha = \dfrac{\text{motstående}}{\text{hypotenusan}}$
- $\cos \alpha = \dfrac{\text{närliggande}}{\text{hypotenusan}}$
:::

::: sampunkt "Räkna ut en sida"
- Välj formeln med den kända och den sökta sidan.
- Sätt in och lös ekvationen.
- Står $x$ i nämnaren: multiplicera först båda led med $x$.
:::

::: sampunkt "Räkna ut en vinkel"
- Välj formeln med de två kända sidorna.
- Använd $\tan^{-1}$, $\sin^{-1}$ eller $\cos^{-1}$.
- Räknaren ska stå på grader (DEG).
:::
:::
