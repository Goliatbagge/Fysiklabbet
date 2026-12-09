---
id: ma1a-7.6
title: Trigonometri i rätvinkliga trianglar
course: Matematik nivå 1a
chapter: Geometri
chapterNumber: 7
section: '7.6'
---

# Trigonometri i rätvinkliga trianglar

Pythagoras sats binder ihop tre sidor. Ofta vet man i stället en vinkel,
till exempel hur mycket ett tak lutar, och vill veta en sida. Eller så
vet man två sidor och vill veta vinkeln. Då används **trigonometri**.

## Sidornas namn

Sidorna i en rätvinklig triangel får namn efter vinkeln $\alpha$ som
man räknar med.

::: figur
<svg viewBox="-4 -141.5 303.4 167.3" width="443" height="245" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, sans-serif" role="img" aria-label="En rätvinklig triangel med vinkeln alfa nere till vänster. Den sneda sidan är hypotenusan. Den lodräta sidan mitt emot alfa är motstående katet. Den vågräta sidan som går ut från alfa är närliggande katet.">
<polygon points="0,0 220,0 220,-137.5" fill="#e9f0dc" stroke="#2b3a4a" stroke-width="2" stroke-linejoin="round"/>
<polyline points="210,0 210,-10 220,-10" fill="none" stroke="#2b3a4a" stroke-width="1.2"/>
<path d="M28 0 A28 28 0 0 0 23.7 -14.8" fill="none" stroke="#2b3a4a" stroke-width="1.4"/>
<text x="42.3" y="-8.1" font-size="13" text-anchor="middle" fill="#1d2733"><tspan font-style="italic">α</tspan></text>
<text x="110" y="20" font-size="13" text-anchor="middle" fill="#1d2733">närliggande katet</text>
<text x="228" y="-72.7" font-size="13" text-anchor="start" fill="#1d2733">motstående</text>
<text x="228" y="-56.7" font-size="13" text-anchor="start" fill="#1d2733">katet</text>
<text x="103.6" y="-74.9" font-size="13" text-anchor="end" fill="#1d2733">hypotenusa</text>
</svg>
:::

- **Hypotenusan** är den sneda sidan, mitt emot den räta vinkeln.
- **Motstående katet** ligger mitt emot vinkeln $\alpha$.
- **Närliggande katet** går ut från vinkeln $\alpha$.

::: formel "Tangens, sinus och cosinus"
$$ \tan \alpha = \dfrac{\text{motstående katet}}{\text{närliggande katet}} $$

$$ \sin \alpha = \dfrac{\text{motstående katet}}{\text{hypotenusa}} \qquad \cos \alpha = \dfrac{\text{närliggande katet}}{\text{hypotenusa}} $$
:::

Välj den formel som innehåller de två sidor du vet eller söker. Räknaren
ska stå i grader (DEG) när du räknar med trigonometri.

## Räkna ut en sida

När vinkeln och en sida är kända kan formlerna skrivas om:

::: formel "En sida ur en vinkel"
$$ \text{motstående katet} = \text{närliggande katet} \cdot \tan \alpha $$

$$ \text{motstående katet} = \text{hypotenusa} \cdot \sin \alpha $$

$$ \text{närliggande katet} = \text{hypotenusa} \cdot \cos \alpha $$
:::

## Räkna ut en vinkel

När två sidor är kända räknar man först ut kvoten och sedan vinkeln med
räknarens knappar $\tan^{-1}$, $\sin^{-1}$ eller $\cos^{-1}$. De ger den
vinkel som hör till kvoten.

::: exempel "Exempel 1 — En sida och en vinkel"
hjälpmedel: räknare
**a) Bestäm sidan $x$ i den vänstra triangeln.<br>b) Bestäm vinkeln $\alpha$ i den högra triangeln.**

::: figur
<svg viewBox="-4 -116 422.6 139.9" width="618" height="204" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, sans-serif" role="img" aria-label="Två rätvinkliga trianglar. I den vänstra är vinkeln 35 grader, den närliggande kateten 8,0 cm och den motstående kateten x. I den högra är den motstående kateten 3,0 cm, hypotenusan 5,0 cm och vinkeln alfa okänd.">
<polygon points="0,0 160,0 160,-112" fill="#e9f0dc" stroke="#2b3a4a" stroke-width="2" stroke-linejoin="round"/>
<polyline points="150,0 150,-10 160,-10" fill="none" stroke="#2b3a4a" stroke-width="1.2"/>
<path d="M26 0 A26 26 0 0 0 21.3 -14.9" fill="none" stroke="#2b3a4a" stroke-width="1.4"/>
<text x="42" y="-9.2" font-size="13" text-anchor="middle" fill="#1d2733">35°</text>
<text x="80" y="18" font-size="13" text-anchor="middle" fill="#1d2733">8,0 cm</text>
<text x="168" y="-52" font-size="13" text-anchor="start" fill="#1d2733"><tspan font-style="italic">x</tspan></text>
<polygon points="250,0 370,0 370,-90" fill="#e9f0dc" stroke="#2b3a4a" stroke-width="2" stroke-linejoin="round"/>
<polyline points="360,0 360,-10 370,-10" fill="none" stroke="#2b3a4a" stroke-width="1.2"/>
<path d="M276 0 A26 26 0 0 0 270.8 -15.6" fill="none" stroke="#2b3a4a" stroke-width="1.4"/>
<text x="289.8" y="-9.3" font-size="13" text-anchor="middle" fill="#1d2733"><tspan font-style="italic">α</tspan></text>
<text x="378" y="-41" font-size="13" text-anchor="start" fill="#1d2733">3,0 cm</text>
<text x="302.8" y="-50.6" font-size="13" text-anchor="end" fill="#1d2733">5,0 cm</text>
</svg>
:::

::: handskrift
typ: ma1a-trigsida
:::

::: textlosning
**a)** $x$ är motstående katet till 35°, och den närliggande kateten är känd:

$$ x = 8{,}0 \cdot \tan 35^\circ \approx 5{,}602 $$

**Svar:** Cirka 5,6 cm

**b)** Den motstående kateten och hypotenusan är kända. Då används sinus:

$$ \sin \alpha = \dfrac{3{,}0}{5{,}0} = 0{,}6 $$

$$ \alpha = \sin^{-1}(0{,}6) \approx 36{,}87^\circ $$

**Svar:** Cirka 37°
:::
:::

## Lutningar i arbetet

En lutning anges ofta som höjd på en viss vågrät längd. Höjden är den
motstående kateten och längden den närliggande, så vinkeln räknas ut med
tangens. Många lutningar har gränser i regler och föreskrifter.

::: exempel "Exempel 2 — Hur mycket lutar det?"
hjälpmedel: räknare
::: variant standard
**En ramp till en entré stiger 0,40 m på 5,0 m räknat vågrätt. En ramp för rullstolar får luta högst 4,8°.<br>a) Hur många grader lutar rampen?<br>b) Uppfyller rampen kravet?**

::: figur
<svg viewBox="-4 -36.4 283.6 60.3" width="414" height="88" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, sans-serif" role="img" aria-label="En rätvinklig triangel som visar lutningen. Höjden är 0,40 m och den vågräta längden 5,0 m. Vinkeln alfa är lutningen mot det vågräta. Lutningen är förstorad i figuren.">
<polygon points="0,0 230,0 230,-32.3" fill="#e9f0dc" stroke="#2b3a4a" stroke-width="2" stroke-linejoin="round"/>
<polyline points="220,0 220,-10 230,-10" fill="none" stroke="#2b3a4a" stroke-width="1.2"/>
<path d="M26 0 A26 26 0 0 0 25.7 -3.6" fill="none" stroke="#2b3a4a" stroke-width="1.4"/>
<text x="39.9" y="1.2" font-size="13" text-anchor="middle" fill="#1d2733"><tspan font-style="italic">α</tspan></text>
<text x="115" y="18" font-size="13" text-anchor="middle" fill="#1d2733">5,0 m</text>
<text x="238" y="-12.2" font-size="13" text-anchor="start" fill="#1d2733">0,40 m</text>
<text x="113.3" y="-24" font-size="13" text-anchor="end" fill="#1d2733"></text>
</svg>
:::

::: handskrift
typ: ma1a-lutning
variant: standard
:::

::: textlosning
**a)** Höjden är den motstående kateten och den vågräta längden den närliggande. Då används tangens:

$$ \tan \alpha = \dfrac{0{,}40}{5{,}0} $$

$$ \alpha = \tan^{-1}\left(\dfrac{0{,}40}{5{,}0}\right) \approx 4{,}574^\circ $$

**Svar:** Cirka 4,6°

**b)** 4,6° är mindre än 4,8°.

**Svar:** Ja, rampen lutar högst 4,8°.
:::
:::

::: variant barn
**En pulkabacke på förskolans gård är 2,5 m hög och 12 m lång räknat vågrätt. För de minsta barnen får backen luta högst 15°.<br>a) Hur många grader lutar backen?<br>b) Uppfyller backen kravet?**

::: figur
<svg viewBox="-4 -51.9 276.6 75.8" width="404" height="111" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, sans-serif" role="img" aria-label="En rätvinklig triangel som visar lutningen. Höjden är 2,5 m och den vågräta längden 12 m. Vinkeln alfa är lutningen mot det vågräta.">
<polygon points="0,0 230,0 230,-47.9" fill="#e9f0dc" stroke="#2b3a4a" stroke-width="2" stroke-linejoin="round"/>
<polyline points="220,0 220,-10 230,-10" fill="none" stroke="#2b3a4a" stroke-width="1.2"/>
<path d="M26 0 A26 26 0 0 0 25.5 -5.3" fill="none" stroke="#2b3a4a" stroke-width="1.4"/>
<text x="39.8" y="-0.1" font-size="13" text-anchor="middle" fill="#1d2733"><tspan font-style="italic">α</tspan></text>
<text x="115" y="18" font-size="13" text-anchor="middle" fill="#1d2733">12 m</text>
<text x="238" y="-20" font-size="13" text-anchor="start" fill="#1d2733">2,5 m</text>
<text x="112.6" y="-31.7" font-size="13" text-anchor="end" fill="#1d2733"></text>
</svg>
:::

::: handskrift
typ: ma1a-lutning
variant: barn
:::

::: textlosning
**a)** Höjden är den motstående kateten och den vågräta längden den närliggande. Då används tangens:

$$ \tan \alpha = \dfrac{2{,}5}{12} $$

$$ \alpha = \tan^{-1}\left(\dfrac{2{,}5}{12}\right) \approx 11{,}77^\circ $$

**Svar:** Cirka 12°

**b)** 12° är mindre än 15°.

**Svar:** Ja, backen lutar högst 15°.
:::
:::

::: variant bygg
**Taknocken på ett hus ligger 2,8 m över vindsbjälklaget. Från ytterväggen in till nocken är det 4,0 m vågrätt. Takpannor av betong kräver att taket lutar minst 14°.<br>a) Hur många grader lutar taket?<br>b) Uppfyller taket kravet?**

::: figur
<svg viewBox="-4 -165 276.6 188.9" width="404" height="276" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, sans-serif" role="img" aria-label="En rätvinklig triangel som visar lutningen. Höjden är 2,8 m och den vågräta längden 4,0 m. Vinkeln alfa är lutningen mot det vågräta.">
<polygon points="0,0 230,0 230,-161" fill="#e9f0dc" stroke="#2b3a4a" stroke-width="2" stroke-linejoin="round"/>
<polyline points="220,0 220,-10 230,-10" fill="none" stroke="#2b3a4a" stroke-width="1.2"/>
<path d="M26 0 A26 26 0 0 0 21.3 -14.9" fill="none" stroke="#2b3a4a" stroke-width="1.4"/>
<text x="38.1" y="-8" font-size="13" text-anchor="middle" fill="#1d2733"><tspan font-style="italic">α</tspan></text>
<text x="115" y="18" font-size="13" text-anchor="middle" fill="#1d2733">4,0 m</text>
<text x="238" y="-76.5" font-size="13" text-anchor="start" fill="#1d2733">2,8 m</text>
<text x="108.1" y="-86.3" font-size="13" text-anchor="end" fill="#1d2733"></text>
</svg>
:::

::: handskrift
typ: ma1a-lutning
variant: bygg
:::

::: textlosning
**a)** Höjden är den motstående kateten och den vågräta längden den närliggande. Då används tangens:

$$ \tan \alpha = \dfrac{2{,}8}{4{,}0} $$

$$ \alpha = \tan^{-1}\left(\dfrac{2{,}8}{4{,}0}\right) \approx 34{,}99^\circ $$

**Svar:** Cirka 35°

**b)** 35° är mer än 14°.

**Svar:** Ja, taket lutar minst 14°.
:::
:::

::: variant el
**En solpanel monteras på ett platt tak. Bakkanten är 0,60 m högre än framkanten, och avståndet mellan dem är 1,0 m vågrätt. Installatören vill att panelen lutar minst 30°.<br>a) Hur många grader lutar panelen?<br>b) Uppfyller panelen kravet?**

::: figur
<svg viewBox="-4 -142 283.6 165.9" width="414" height="242" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, sans-serif" role="img" aria-label="En rätvinklig triangel som visar lutningen. Höjden är 0,60 m och den vågräta längden 1,0 m. Vinkeln alfa är lutningen mot det vågräta.">
<polygon points="0,0 230,0 230,-138" fill="#e9f0dc" stroke="#2b3a4a" stroke-width="2" stroke-linejoin="round"/>
<polyline points="220,0 220,-10 230,-10" fill="none" stroke="#2b3a4a" stroke-width="1.2"/>
<path d="M26 0 A26 26 0 0 0 22.3 -13.4" fill="none" stroke="#2b3a4a" stroke-width="1.4"/>
<text x="38.5" y="-6.7" font-size="13" text-anchor="middle" fill="#1d2733"><tspan font-style="italic">α</tspan></text>
<text x="115" y="18" font-size="13" text-anchor="middle" fill="#1d2733">1,0 m</text>
<text x="238" y="-65" font-size="13" text-anchor="start" fill="#1d2733">0,60 m</text>
<text x="108.8" y="-75.3" font-size="13" text-anchor="end" fill="#1d2733"></text>
</svg>
:::

::: handskrift
typ: ma1a-lutning
variant: el
:::

::: textlosning
**a)** Höjden är den motstående kateten och den vågräta längden den närliggande. Då används tangens:

$$ \tan \alpha = \dfrac{0{,}60}{1{,}0} $$

$$ \alpha = \tan^{-1}\left(\dfrac{0{,}60}{1{,}0}\right) \approx 30{,}96^\circ $$

**Svar:** Cirka 31°

**b)** 31° är mer än 30°.

**Svar:** Ja, panelen lutar minst 30°.
:::
:::

::: variant fordon
**En ramp läggs upp till ett lastbilsflak. Flaket är 1,1 m högt och rampen når marken 2,8 m från bilen. Tillverkaren av en truck tillåter högst 15° lutning.<br>a) Hur många grader lutar rampen?<br>b) Uppfyller rampen kravet?**

::: figur
<svg viewBox="-4 -94.4 276.6 118.2" width="404" height="173" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, sans-serif" role="img" aria-label="En rätvinklig triangel som visar lutningen. Höjden är 1,1 m och den vågräta längden 2,8 m. Vinkeln alfa är lutningen mot det vågräta.">
<polygon points="0,0 230,0 230,-90.4" fill="#e9f0dc" stroke="#2b3a4a" stroke-width="2" stroke-linejoin="round"/>
<polyline points="220,0 220,-10 230,-10" fill="none" stroke="#2b3a4a" stroke-width="1.2"/>
<path d="M26 0 A26 26 0 0 0 24.2 -9.5" fill="none" stroke="#2b3a4a" stroke-width="1.4"/>
<text x="39.3" y="-3.4" font-size="13" text-anchor="middle" fill="#1d2733"><tspan font-style="italic">α</tspan></text>
<text x="115" y="18" font-size="13" text-anchor="middle" fill="#1d2733">2,8 m</text>
<text x="238" y="-41.2" font-size="13" text-anchor="start" fill="#1d2733">1,1 m</text>
<text x="110.6" y="-52.3" font-size="13" text-anchor="end" fill="#1d2733"></text>
</svg>
:::

::: handskrift
typ: ma1a-lutning
variant: fordon
:::

::: textlosning
**a)** Höjden är den motstående kateten och den vågräta längden den närliggande. Då används tangens:

$$ \tan \alpha = \dfrac{1{,}1}{2{,}8} $$

$$ \alpha = \tan^{-1}\left(\dfrac{1{,}1}{2{,}8}\right) \approx 21{,}45^\circ $$

**Svar:** Cirka 21°

**b)** 21° är mer än 15°.

**Svar:** Nej, rampen lutar mer än 15°.
:::
:::

::: variant frisor
**En ramp vid salongens entré stiger 0,12 m på 1,6 m räknat vågrätt. En ramp för rullstolar får luta högst 4,8°.<br>a) Hur många grader lutar rampen?<br>b) Uppfyller rampen kravet?**

::: figur
<svg viewBox="-4 -36.4 283.6 60.3" width="414" height="88" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, sans-serif" role="img" aria-label="En rätvinklig triangel som visar lutningen. Höjden är 0,12 m och den vågräta längden 1,6 m. Vinkeln alfa är lutningen mot det vågräta. Lutningen är förstorad i figuren.">
<polygon points="0,0 230,0 230,-32.3" fill="#e9f0dc" stroke="#2b3a4a" stroke-width="2" stroke-linejoin="round"/>
<polyline points="220,0 220,-10 230,-10" fill="none" stroke="#2b3a4a" stroke-width="1.2"/>
<path d="M26 0 A26 26 0 0 0 25.7 -3.6" fill="none" stroke="#2b3a4a" stroke-width="1.4"/>
<text x="39.9" y="1.2" font-size="13" text-anchor="middle" fill="#1d2733"><tspan font-style="italic">α</tspan></text>
<text x="115" y="18" font-size="13" text-anchor="middle" fill="#1d2733">1,6 m</text>
<text x="238" y="-12.2" font-size="13" text-anchor="start" fill="#1d2733">0,12 m</text>
<text x="113.3" y="-24" font-size="13" text-anchor="end" fill="#1d2733"></text>
</svg>
:::

::: handskrift
typ: ma1a-lutning
variant: frisor
:::

::: textlosning
**a)** Höjden är den motstående kateten och den vågräta längden den närliggande. Då används tangens:

$$ \tan \alpha = \dfrac{0{,}12}{1{,}6} $$

$$ \alpha = \tan^{-1}\left(\dfrac{0{,}12}{1{,}6}\right) \approx 4{,}289^\circ $$

**Svar:** Cirka 4,3°

**b)** 4,3° är mindre än 4,8°.

**Svar:** Ja, rampen lutar högst 4,8°.
:::
:::

::: variant handel
**Ett rullband i ett köpcentrum stiger 3,5 m på 25 m räknat vågrätt. Ett rullband för kundvagnar får luta högst 12°.<br>a) Hur många grader lutar rullbandet?<br>b) Uppfyller rullbandet kravet?**

::: figur
<svg viewBox="-4 -36.4 276.6 60.3" width="404" height="88" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, sans-serif" role="img" aria-label="En rätvinklig triangel som visar lutningen. Höjden är 3,5 m och den vågräta längden 25 m. Vinkeln alfa är lutningen mot det vågräta. Lutningen är förstorad i figuren.">
<polygon points="0,0 230,0 230,-32.3" fill="#e9f0dc" stroke="#2b3a4a" stroke-width="2" stroke-linejoin="round"/>
<polyline points="220,0 220,-10 230,-10" fill="none" stroke="#2b3a4a" stroke-width="1.2"/>
<path d="M26 0 A26 26 0 0 0 25.7 -3.6" fill="none" stroke="#2b3a4a" stroke-width="1.4"/>
<text x="39.9" y="1.2" font-size="13" text-anchor="middle" fill="#1d2733"><tspan font-style="italic">α</tspan></text>
<text x="115" y="18" font-size="13" text-anchor="middle" fill="#1d2733">25 m</text>
<text x="238" y="-12.2" font-size="13" text-anchor="start" fill="#1d2733">3,5 m</text>
<text x="113.3" y="-24" font-size="13" text-anchor="end" fill="#1d2733"></text>
</svg>
:::

::: handskrift
typ: ma1a-lutning
variant: handel
:::

::: textlosning
**a)** Höjden är den motstående kateten och den vågräta längden den närliggande. Då används tangens:

$$ \tan \alpha = \dfrac{3{,}5}{25} $$

$$ \alpha = \tan^{-1}\left(\dfrac{3{,}5}{25}\right) \approx 7{,}97^\circ $$

**Svar:** Cirka 8,0°

**b)** 8,0° är mindre än 12°.

**Svar:** Ja, rullbandet lutar högst 12°.
:::
:::

::: variant hotell
**Varje steg i hotellets trappa är 18 cm högt och 28 cm djupt. En bekväm trappa lutar högst 35°.<br>a) Hur många grader lutar trappan?<br>b) Uppfyller trappan kravet?**

::: figur
<svg viewBox="-4 -151.9 279.8 175.7" width="409" height="257" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, sans-serif" role="img" aria-label="En rätvinklig triangel som visar lutningen. Höjden är 18 cm och den vågräta längden 28 cm. Vinkeln alfa är lutningen mot det vågräta.">
<polygon points="0,0 230,0 230,-147.9" fill="#e9f0dc" stroke="#2b3a4a" stroke-width="2" stroke-linejoin="round"/>
<polyline points="220,0 220,-10 230,-10" fill="none" stroke="#2b3a4a" stroke-width="1.2"/>
<path d="M26 0 A26 26 0 0 0 21.9 -14.1" fill="none" stroke="#2b3a4a" stroke-width="1.4"/>
<text x="38.4" y="-7.3" font-size="13" text-anchor="middle" fill="#1d2733"><tspan font-style="italic">α</tspan></text>
<text x="115" y="18" font-size="13" text-anchor="middle" fill="#1d2733">28 cm</text>
<text x="238" y="-69.9" font-size="13" text-anchor="start" fill="#1d2733">18 cm</text>
<text x="108.5" y="-80" font-size="13" text-anchor="end" fill="#1d2733"></text>
</svg>
:::

::: handskrift
typ: ma1a-lutning
variant: hotell
:::

::: textlosning
**a)** Höjden är den motstående kateten och den vågräta längden den närliggande. Då används tangens:

$$ \tan \alpha = \dfrac{18}{28} $$

$$ \alpha = \tan^{-1}\left(\dfrac{18}{28}\right) \approx 32{,}74^\circ $$

**Svar:** Cirka 33°

**b)** 33° är mindre än 35°.

**Svar:** Ja, trappan lutar högst 35°.
:::
:::

::: variant industri
**Ett transportband för grus stiger 1,2 m på 4,0 m räknat vågrätt. Gruset glider tillbaka om bandet lutar mer än 18°, så bandet får luta högst 18°.<br>a) Hur många grader lutar bandet?<br>b) Uppfyller bandet kravet?**

::: figur
<svg viewBox="-4 -73 276.6 96.9" width="404" height="142" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, sans-serif" role="img" aria-label="En rätvinklig triangel som visar lutningen. Höjden är 1,2 m och den vågräta längden 4,0 m. Vinkeln alfa är lutningen mot det vågräta.">
<polygon points="0,0 230,0 230,-69" fill="#e9f0dc" stroke="#2b3a4a" stroke-width="2" stroke-linejoin="round"/>
<polyline points="220,0 220,-10 230,-10" fill="none" stroke="#2b3a4a" stroke-width="1.2"/>
<path d="M26 0 A26 26 0 0 0 24.9 -7.5" fill="none" stroke="#2b3a4a" stroke-width="1.4"/>
<text x="39.6" y="-1.8" font-size="13" text-anchor="middle" fill="#1d2733"><tspan font-style="italic">α</tspan></text>
<text x="115" y="18" font-size="13" text-anchor="middle" fill="#1d2733">4,0 m</text>
<text x="238" y="-30.5" font-size="13" text-anchor="start" fill="#1d2733">1,2 m</text>
<text x="111.6" y="-42" font-size="13" text-anchor="end" fill="#1d2733"></text>
</svg>
:::

::: handskrift
typ: ma1a-lutning
variant: industri
:::

::: textlosning
**a)** Höjden är den motstående kateten och den vågräta längden den närliggande. Då används tangens:

$$ \tan \alpha = \dfrac{1{,}2}{4{,}0} $$

$$ \alpha = \tan^{-1}\left(\dfrac{1{,}2}{4{,}0}\right) \approx 16{,}7^\circ $$

**Svar:** Cirka 17°

**b)** 17° är mindre än 18°.

**Svar:** Ja, bandet lutar högst 18°.
:::
:::

::: variant natur
**En skogsbilväg stiger 9,0 m på 80 m räknat vågrätt. En lastad timmerbil klarar en lutning på högst 5°.<br>a) Hur många grader lutar vägen?<br>b) Uppfyller vägen kravet?**

::: figur
<svg viewBox="-4 -36.4 276.6 60.3" width="404" height="88" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, sans-serif" role="img" aria-label="En rätvinklig triangel som visar lutningen. Höjden är 9,0 m och den vågräta längden 80 m. Vinkeln alfa är lutningen mot det vågräta. Lutningen är förstorad i figuren.">
<polygon points="0,0 230,0 230,-32.3" fill="#e9f0dc" stroke="#2b3a4a" stroke-width="2" stroke-linejoin="round"/>
<polyline points="220,0 220,-10 230,-10" fill="none" stroke="#2b3a4a" stroke-width="1.2"/>
<path d="M26 0 A26 26 0 0 0 25.7 -3.6" fill="none" stroke="#2b3a4a" stroke-width="1.4"/>
<text x="39.9" y="1.2" font-size="13" text-anchor="middle" fill="#1d2733"><tspan font-style="italic">α</tspan></text>
<text x="115" y="18" font-size="13" text-anchor="middle" fill="#1d2733">80 m</text>
<text x="238" y="-12.2" font-size="13" text-anchor="start" fill="#1d2733">9,0 m</text>
<text x="113.3" y="-24" font-size="13" text-anchor="end" fill="#1d2733"></text>
</svg>
:::

::: handskrift
typ: ma1a-lutning
variant: natur
:::

::: textlosning
**a)** Höjden är den motstående kateten och den vågräta längden den närliggande. Då används tangens:

$$ \tan \alpha = \dfrac{9{,}0}{80} $$

$$ \alpha = \tan^{-1}\left(\dfrac{9{,}0}{80}\right) \approx 6{,}419^\circ $$

**Svar:** Cirka 6,4°

**b)** 6,4° är mer än 5°.

**Svar:** Nej, vägen lutar mer än 5°.
:::
:::

::: variant restaurang
**Vid restaurangens varuintag går en ramp upp till lastkajen. Den stiger 0,50 m på 3,0 m räknat vågrätt. Rullvagnarna med backar får köras på högst 8° lutning.<br>a) Hur många grader lutar rampen?<br>b) Uppfyller rampen kravet?**

::: figur
<svg viewBox="-4 -42.3 283.6 66.2" width="414" height="97" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, sans-serif" role="img" aria-label="En rätvinklig triangel som visar lutningen. Höjden är 0,50 m och den vågräta längden 3,0 m. Vinkeln alfa är lutningen mot det vågräta.">
<polygon points="0,0 230,0 230,-38.3" fill="#e9f0dc" stroke="#2b3a4a" stroke-width="2" stroke-linejoin="round"/>
<polyline points="220,0 220,-10 230,-10" fill="none" stroke="#2b3a4a" stroke-width="1.2"/>
<path d="M26 0 A26 26 0 0 0 25.6 -4.3" fill="none" stroke="#2b3a4a" stroke-width="1.4"/>
<text x="39.9" y="0.7" font-size="13" text-anchor="middle" fill="#1d2733"><tspan font-style="italic">α</tspan></text>
<text x="115" y="18" font-size="13" text-anchor="middle" fill="#1d2733">3,0 m</text>
<text x="238" y="-15.2" font-size="13" text-anchor="start" fill="#1d2733">0,50 m</text>
<text x="113" y="-27" font-size="13" text-anchor="end" fill="#1d2733"></text>
</svg>
:::

::: handskrift
typ: ma1a-lutning
variant: restaurang
:::

::: textlosning
**a)** Höjden är den motstående kateten och den vågräta längden den närliggande. Då används tangens:

$$ \tan \alpha = \dfrac{0{,}50}{3{,}0} $$

$$ \alpha = \tan^{-1}\left(\dfrac{0{,}50}{3{,}0}\right) \approx 9{,}462^\circ $$

**Svar:** Cirka 9,5°

**b)** 9,5° är mer än 8°.

**Svar:** Nej, rampen lutar mer än 8°.
:::
:::

::: variant vvs
**Ett avloppsrör faller 0,30 m på 15 m räknat vågrätt. Röret ska luta minst 0,6° för att vattnet ska rinna bra.<br>a) Hur många grader lutar röret?<br>b) Uppfyller röret kravet?**

::: figur
<svg viewBox="-4 -36.4 283.6 60.3" width="414" height="88" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, sans-serif" role="img" aria-label="En rätvinklig triangel som visar lutningen. Höjden är 0,30 m och den vågräta längden 15 m. Vinkeln alfa är lutningen mot det vågräta. Lutningen är förstorad i figuren.">
<polygon points="0,0 230,0 230,-32.3" fill="#e9f0dc" stroke="#2b3a4a" stroke-width="2" stroke-linejoin="round"/>
<polyline points="220,0 220,-10 230,-10" fill="none" stroke="#2b3a4a" stroke-width="1.2"/>
<path d="M26 0 A26 26 0 0 0 25.7 -3.6" fill="none" stroke="#2b3a4a" stroke-width="1.4"/>
<text x="39.9" y="1.2" font-size="13" text-anchor="middle" fill="#1d2733"><tspan font-style="italic">α</tspan></text>
<text x="115" y="18" font-size="13" text-anchor="middle" fill="#1d2733">15 m</text>
<text x="238" y="-12.2" font-size="13" text-anchor="start" fill="#1d2733">0,30 m</text>
<text x="113.3" y="-24" font-size="13" text-anchor="end" fill="#1d2733"></text>
</svg>
:::

::: handskrift
typ: ma1a-lutning
variant: vvs
:::

::: textlosning
**a)** Höjden är den motstående kateten och den vågräta längden den närliggande. Då används tangens:

$$ \tan \alpha = \dfrac{0{,}30}{15} $$

$$ \alpha = \tan^{-1}\left(\dfrac{0{,}30}{15}\right) \approx 1{,}146^\circ $$

**Svar:** Cirka 1,1°

**b)** 1,1° är mer än 0,6°.

**Svar:** Ja, röret lutar minst 0,6°.
:::
:::

::: variant vard
**Rampen ut till avdelningens altan stiger 0,35 m på 3,5 m räknat vågrätt. En ramp för rullstolar får luta högst 4,8°.<br>a) Hur många grader lutar rampen?<br>b) Uppfyller rampen kravet?**

::: figur
<svg viewBox="-4 -36.4 283.6 60.3" width="414" height="88" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, sans-serif" role="img" aria-label="En rätvinklig triangel som visar lutningen. Höjden är 0,35 m och den vågräta längden 3,5 m. Vinkeln alfa är lutningen mot det vågräta. Lutningen är förstorad i figuren.">
<polygon points="0,0 230,0 230,-32.3" fill="#e9f0dc" stroke="#2b3a4a" stroke-width="2" stroke-linejoin="round"/>
<polyline points="220,0 220,-10 230,-10" fill="none" stroke="#2b3a4a" stroke-width="1.2"/>
<path d="M26 0 A26 26 0 0 0 25.7 -3.6" fill="none" stroke="#2b3a4a" stroke-width="1.4"/>
<text x="39.9" y="1.2" font-size="13" text-anchor="middle" fill="#1d2733"><tspan font-style="italic">α</tspan></text>
<text x="115" y="18" font-size="13" text-anchor="middle" fill="#1d2733">3,5 m</text>
<text x="238" y="-12.2" font-size="13" text-anchor="start" fill="#1d2733">0,35 m</text>
<text x="113.3" y="-24" font-size="13" text-anchor="end" fill="#1d2733"></text>
</svg>
:::

::: handskrift
typ: ma1a-lutning
variant: vard
:::

::: textlosning
**a)** Höjden är den motstående kateten och den vågräta längden den närliggande. Då används tangens:

$$ \tan \alpha = \dfrac{0{,}35}{3{,}5} $$

$$ \alpha = \tan^{-1}\left(\dfrac{0{,}35}{3{,}5}\right) \approx 5{,}711^\circ $$

**Svar:** Cirka 5,7°

**b)** 5,7° är mer än 4,8°.

**Svar:** Nej, rampen lutar mer än 4,8°.
:::
:::
:::

::: exempel "Exempel 3 — Stegen mot väggen"
hjälpmedel: räknare
**En stege som är 5,0 m lång står mot en vägg. Den bildar vinkeln 70° med marken.<br>a) Hur långt från väggen står stegens fot?<br>b) Hur högt upp på väggen når stegen?**

::: figur
<svg viewBox="-23 -176.7 119.9 200.6" width="175" height="293" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, sans-serif" role="img" aria-label="En stege som är 5,0 meter lång lutar mot en vägg och bildar vinkeln 70 grader med marken. Avståndet från stegens fot till väggen och höjden upp på väggen är okända.">
<line x1="-20" y1="0" x2="88.1" y2="0" stroke="#2b3a4a" stroke-width="2" stroke-linecap="butt"/>
<line x1="58.1" y1="8" x2="58.1" y2="-173.7" stroke="#7a6a58" stroke-width="3" stroke-linecap="butt"/>
<line x1="0" y1="0" x2="58.1" y2="-159.7" stroke="#8a5a2a" stroke-width="3.2" stroke-linecap="butt"/>
<polyline points="48.1,0 48.1,-10 58.1,-10" fill="none" stroke="#2b3a4a" stroke-width="1.2"/>
<path d="M24 0 A24 24 0 0 0 8.2 -22.6" fill="none" stroke="#2b3a4a" stroke-width="1.4"/>
<text x="32.8" y="-18.9" font-size="13" text-anchor="middle" fill="#1d2733">70°</text>
<text x="35.1" y="18" font-size="13" text-anchor="middle" fill="#1d2733">fot till vägg</text>
<text x="68.1" y="-75.9" font-size="13" text-anchor="start" fill="#1d2733">höjd</text>
<text x="13.1" y="-75.9" font-size="13" text-anchor="end" fill="#1d2733">5,0 m</text>
</svg>
:::

::: handskrift
typ: ma1a-stegcos
:::

::: textlosning
Stegen är hypotenusan.

**a)** Avståndet till väggen är närliggande katet till 70°:

$$ 5{,}0 \cdot \cos 70^\circ \approx 1{,}710 $$

**Svar:** Cirka 1,7 m

**b)** Höjden är motstående katet till 70°:

$$ 5{,}0 \cdot \sin 70^\circ \approx 4{,}698 $$

**Svar:** Cirka 4,7 m
:::
:::

::: sammanfattning "Sammanfattning"
::: sampunkt "Sidorna"
- Hypotenusa: den sneda sidan.
- Motstående katet: mitt emot $\alpha$.
- Närliggande katet: går ut från $\alpha$.
:::

::: sampunkt "Formlerna"
- $\tan \alpha = \dfrac{\text{mot}}{\text{när}}$
- $\sin \alpha = \dfrac{\text{mot}}{\text{hyp}}$
- $\cos \alpha = \dfrac{\text{när}}{\text{hyp}}$
:::

::: sampunkt "En sida"
- Vinkel och en sida kända: multiplicera.
- Till exempel mot = när · $\tan \alpha$.
:::

::: sampunkt "En vinkel"
- Räkna ut kvoten.
- Använd $\tan^{-1}$, $\sin^{-1}$ eller $\cos^{-1}$.
- Räknaren i grader.
:::
:::
