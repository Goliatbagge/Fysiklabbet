---
id: ma3c-6.1
title: Trigonometri i rätvinkliga trianglar
course: Matematik fortsättning nivå 1c
chapter: Trigonometri och triangelsatserna
chapterNumber: 6
section: '6.1'
---

# Trigonometri i rätvinkliga trianglar

Vi börjar med att repetera trigonometrin från Matematik nivå 1c. I en
rätvinklig triangel kallas sidan mitt emot den räta vinkeln **hypotenusa**.
De två kortare sidorna kallas **kateter**. Kateten mitt emot vinkeln $v$ är
**motstående katet**, och kateten som bildar vinkeln $v$ tillsammans med
hypotenusan är **närliggande katet**.

Kvoterna mellan sidorna har egna namn: tangens, sinus och cosinus.

::: formel "Trigonometriska funktioner"
::: figur
<svg viewBox="38 24 218 132" width="255" height="154" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="En rätvinklig triangel med den lodräta kateten a, den vågräta kateten b, hypotenusan c och vinkeln v nere till höger."><polygon points="60,40 60,130 240,130" fill="#dbe9c6" stroke="#1f2530" stroke-width="1.5" stroke-linejoin="round"/><polyline points="60,118 72,118 72,130" fill="none" stroke="#1f2530" stroke-width="1.2"/><path d="M210,130 A30,30 0 0 1 213.2,116.6" fill="none" stroke="#1f2530" stroke-width="1.3"/><text x="48" y="90" font-size="17" text-anchor="middle" fill="#1f2530"><tspan font-style="italic">a</tspan></text><text x="150" y="150" font-size="17" text-anchor="middle" fill="#1f2530"><tspan font-style="italic">b</tspan></text><text x="158" y="74" font-size="17" text-anchor="start" fill="#1f2530"><tspan font-style="italic">c</tspan></text><text x="199" y="125" font-size="17" text-anchor="middle" fill="#1f2530"><tspan font-style="italic">v</tspan></text></svg>
:::

$$
\tan v = \frac{\text{motstående katet}}{\text{närliggande katet}} = \frac{a}{b}
$$

$$
\sin v = \frac{\text{motstående katet}}{\text{hypotenusa}} = \frac{a}{c}
$$

$$
\cos v = \frac{\text{närliggande katet}}{\text{hypotenusa}} = \frac{b}{c}
$$
:::

Känner vi en vinkel och en sida kan vi bestämma en annan sida med tangens,
sinus eller cosinus. Känner vi i stället två sidor kan vi bestämma en vinkel.
Då används de **inversa funktionerna**.

::: formel "Inversa trigonometriska funktioner"
- Om $\tan v = \dfrac{a}{b}$ är $v = \tan^{-1}\left(\dfrac{a}{b}\right)$
- Om $\sin v = \dfrac{a}{c}$ är $v = \sin^{-1}\left(\dfrac{a}{c}\right)$
- Om $\cos v = \dfrac{b}{c}$ är $v = \cos^{-1}\left(\dfrac{b}{c}\right)$

De inversa funktionerna skrivs också arctan, arcsin och arccos.
:::

På räknaren når du ofta de inversa funktionerna genom att först trycka på
`shift` eller `2nd`. Kontrollera att räknaren är inställd på grader:
$\sin 30^\circ$ ska bli $0{,}5$.

::: exempel "Exempel 1 — Bestäm en sida med sinus (Grund)"
hjälpmedel: räknare
**Bestäm längden av sidan $a$. Avrunda till en decimal.**

::: figur
<svg viewBox="22 16 220 142" width="257" height="166" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="En rätvinklig triangel. Den lodräta kateten är 6,1 centimeter, vinkeln nere till höger är 41 grader och hypotenusan är märkt a."><polygon points="90,150 90,28.3 230,150" fill="#dbe9c6" stroke="#1f2530" stroke-width="1.5" stroke-linejoin="round"/><polyline points="90,138 102,138 102,150" fill="none" stroke="#1f2530" stroke-width="1.2"/><path d="M204,150 A26,26 0 0 1 210.4,132.9" fill="none" stroke="#1f2530" stroke-width="1.3"/><text x="80" y="95" font-size="17" text-anchor="end" fill="#1f2530">6,1 cm</text><text x="182" y="142" font-size="17" text-anchor="middle" fill="#1f2530">41°</text><text x="170" y="80" font-size="17" text-anchor="start" fill="#1f2530"><tspan font-style="italic">a</tspan></text></svg>
:::

::: handskrift
typ: sinussida
:::

::: textlosning
Vi känner motstående katet till vinkeln 41° och söker hypotenusan. Kvoten
mellan dem är sinus:

$$
\sin v = \frac{\text{motstående katet}}{\text{hypotenusa}}
$$

$$
\sin 41^\circ = \frac{6{,}1}{a}
$$

Nu står $a$ i nämnaren. Först multiplicerar vi båda led med $a$, så att
$a$ kommer upp ur nämnaren:

$$
a \cdot \sin 41^\circ = 6{,}1
$$

Sedan dividerar vi båda led med $\sin 41^\circ$:

$$
a = \frac{6{,}1}{\sin 41^\circ} = 9{,}297\ldots\ \text{cm} \approx 9{,}3\ \text{cm}
$$

Hypotenusan ska vara triangelns längsta sida, och 9,3 cm är längre än
6,1 cm. Det stämmer.

**Svar:** 9,3 cm
:::
:::

::: exempel "Exempel 2 — Bestäm en vinkel med tangens (Grund)"
hjälpmedel: räknare
**Bestäm vinkeln $v$. Avrunda till hela grader.**

::: figur
<svg viewBox="22 6 186 172" width="218" height="201" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="En rätvinklig triangel. Den lodräta kateten är 2,3 millimeter, den vågräta kateten är 1,8 millimeter och vinkeln nere till höger är märkt v."><polygon points="90,150 90,15.8 195,150" fill="#dbe9c6" stroke="#1f2530" stroke-width="1.5" stroke-linejoin="round"/><polyline points="90,138 102,138 102,150" fill="none" stroke="#1f2530" stroke-width="1.2"/><path d="M171,150 A24,24 0 0 1 180.2,131.1" fill="none" stroke="#1f2530" stroke-width="1.3"/><text x="80" y="89" font-size="17" text-anchor="end" fill="#1f2530">2,3 mm</text><text x="142" y="170" font-size="17" text-anchor="middle" fill="#1f2530">1,8 mm</text><text x="162" y="139" font-size="17" text-anchor="middle" fill="#1f2530"><tspan font-style="italic">v</tspan></text></svg>
:::

::: handskrift
typ: tangensvinkel
:::

::: textlosning
Vi känner motstående katet och närliggande katet till vinkeln $v$. Kvoten
mellan dem är tangens:

$$
\tan v = \frac{\text{motstående katet}}{\text{närliggande katet}}
$$

$$
\tan v = \frac{2{,}3}{1{,}8} = 1{,}277\ldots
$$

Vinkeln får vi med den inversa funktionen:

$$
v = \tan^{-1}(1{,}277\ldots) = 51{,}952\ldots^\circ \approx 52^\circ
$$

Kateterna är nästan lika långa, så vinkeln ska ligga nära 45°. Det stämmer.

**Svar:** 52°
:::
:::

## Trianglar utan rät vinkel

Tangens, sinus och cosinus är kvoter mellan sidorna i en *rätvinklig*
triangel. Saknar triangeln en rät vinkel kan vi rita en höjd. Den delar
triangeln i två rätvinkliga trianglar, och i dem kan vi räkna som vanligt.

::: exempel "Exempel 3 — Dela upp triangeln med en höjd (Mellan)"
hjälpmedel: räknare
**I triangeln $ABC$ är $AB = 7{,}0$ cm, $AC = 9{,}0$ cm och vinkeln vid $A$
är 40°. Bestäm längden av sidan $BC$. Avrunda till en decimal.**

::: figur
<svg viewBox="6 14 238 142" width="278" height="166" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="Triangeln ABC. Sidan AB är 7,0 centimeter, sidan AC är 9,0 centimeter och vinkeln vid A är 40 grader."><polygon points="34,128 214,128 141.2,38" fill="#dbe9c6" stroke="#1f2530" stroke-width="1.5" stroke-linejoin="round"/><path d="M64,128 A30,30 0 0 0 57,108.7" fill="none" stroke="#1f2530" stroke-width="1.3"/><text x="80" y="121" font-size="17" text-anchor="middle" fill="#1f2530">40°</text><text x="20" y="134" font-size="17" text-anchor="middle" fill="#1f2530"><tspan font-style="italic">A</tspan></text><text x="228" y="134" font-size="17" text-anchor="middle" fill="#1f2530"><tspan font-style="italic">C</tspan></text><text x="141.2" y="29" font-size="17" text-anchor="middle" fill="#1f2530"><tspan font-style="italic">B</tspan></text><text x="78" y="74" font-size="17" text-anchor="end" fill="#1f2530">7,0 cm</text><text x="124" y="150" font-size="17" text-anchor="middle" fill="#1f2530">9,0 cm</text></svg>
:::

::: handskrift
typ: delamedhojd
:::

::: textlosning
Vi ritar höjden $h$ från $B$ ned till sidan $AC$. Den delar $AC$ i två delar,
som vi kallar $x$ och $y$:

::: figur
<svg viewBox="6 14 238 142" width="278" height="166" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="Samma triangel med höjden h från B ned till punkten D på sidan AC. Sträckan AD är märkt x och sträckan DC är märkt y."><polygon points="34,128 214,128 141.2,38" fill="#dbe9c6" stroke="#1f2530" stroke-width="1.5" stroke-linejoin="round"/><path d="M64,128 A30,30 0 0 0 57,108.7" fill="none" stroke="#1f2530" stroke-width="1.3"/><text x="80" y="121" font-size="17" text-anchor="middle" fill="#1f2530">40°</text><text x="20" y="134" font-size="17" text-anchor="middle" fill="#1f2530"><tspan font-style="italic">A</tspan></text><text x="228" y="134" font-size="17" text-anchor="middle" fill="#1f2530"><tspan font-style="italic">C</tspan></text><text x="141.2" y="29" font-size="17" text-anchor="middle" fill="#1f2530"><tspan font-style="italic">B</tspan></text><line x1="141.2" y1="38" x2="141.2" y2="128" stroke="#1f2530" stroke-width="1.3" stroke-dasharray="5 4"/><polyline points="151.2,128 151.2,118 141.2,118" fill="none" stroke="#1f2530" stroke-width="1.2"/><text x="78" y="74" font-size="17" text-anchor="end" fill="#1f2530">7,0 cm</text><text x="131.2" y="96" font-size="17" text-anchor="middle" fill="#1f2530"><tspan font-style="italic">h</tspan></text><text x="87.6" y="148" font-size="17" text-anchor="middle" fill="#1f2530"><tspan font-style="italic">x</tspan></text><text x="177.6" y="148" font-size="17" text-anchor="middle" fill="#1f2530"><tspan font-style="italic">y</tspan></text></svg>
:::

I den vänstra triangeln är 7,0 cm hypotenusa. Höjden $h$ är motstående katet
till vinkeln 40°, och $x$ är närliggande katet.

$$
\sin 40^\circ = \frac{h}{7{,}0}
$$

Vi multiplicerar båda led med 7,0:

$$
h = 7{,}0 \cdot \sin 40^\circ = 4{,}499\ldots
$$

På samma sätt får vi $x$ med cosinus:

$$
\cos 40^\circ = \frac{x}{7{,}0}
$$

$$
x = 7{,}0 \cdot \cos 40^\circ = 5{,}362\ldots
$$

Hela sidan $AC$ är 9,0 cm, så resten av den är

$$
y = 9{,}0 - 5{,}362\ldots = 3{,}637\ldots
$$

I den högra triangeln känner vi nu båda kateterna, $h$ och $y$. Sidan $BC$ är
hypotenusan, och Pythagoras sats ger

$$
BC^2 = h^2 + y^2 = 4{,}499\ldots^2 + 3{,}637\ldots^2 = 33{,}478\ldots
$$

$$
BC = \sqrt{33{,}478\ldots} = 5{,}786\ldots\ \text{cm} \approx 5{,}8\ \text{cm}
$$

**Svar:** 5,8 cm
:::
:::

Metoden fungerar alltid, men den tar flera steg. Längre fram i kapitlet
kommer areasatsen, sinussatsen och cosinussatsen. De bygger på samma höjd
och ger svaret direkt.

::: sammanfattning "Sammanfattning"

::: sampunkt "Sidorna i en rätvinklig triangel"
- **Hypotenusan** ligger mitt emot den räta vinkeln och är den längsta sidan.
- **Motstående katet** ligger mitt emot vinkeln $v$.
- **Närliggande katet** bildar vinkeln $v$ tillsammans med hypotenusan.

::: figur
<svg viewBox="24 10 270 110" width="316" height="129" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="En rätvinklig triangel med vinkeln v nere till höger. Den lodräta kateten mitt emot v är motstående katet, den vågräta kateten vid v är närliggande katet och den sneda sidan är hypotenusan."><line x1="130" y1="92" x2="130" y2="22" stroke="#c8324a" stroke-width="2.8"/><line x1="130" y1="92" x2="286" y2="92" stroke="#2563c9" stroke-width="2.8"/><line x1="130" y1="22" x2="286" y2="92" stroke="#1f2530" stroke-width="2.2"/><polyline points="130,82 140,82 140,92" fill="none" stroke="#1f2530" stroke-width="1.2"/><path d="M254,92 A32,32 0 0 1 256.8,78.9" fill="none" stroke="#1f2530" stroke-width="1.3"/><text x="243" y="88" font-size="17" text-anchor="middle" fill="#1f2530"><tspan font-style="italic">v</tspan></text><text x="121" y="52" font-size="17" text-anchor="end" fill="#c8324a">motstående</text><text x="121" y="70" font-size="17" text-anchor="end" fill="#c8324a">katet</text><text x="208" y="112" font-size="17" text-anchor="middle" fill="#2563c9">närliggande katet</text><text x="196" y="38" font-size="17" text-anchor="start" fill="#1f2530">hypotenusa</text></svg>
:::
:::

::: sampunkt "Tangens, sinus och cosinus"
- $\tan v = \dfrac{\text{motstående}}{\text{närliggande}}$
- $\sin v = \dfrac{\text{motstående}}{\text{hypotenusa}}$
- $\cos v = \dfrac{\text{närliggande}}{\text{hypotenusa}}$
:::

::: sampunkt "Bestämma en sida eller en vinkel"
1. Avgör vilka två sidor som är kända eller sökta.
2. Välj den funktion som innehåller just de två sidorna.
3. Söker du en **sida**: lös ut den. Står den i nämnaren multiplicerar du först med den.
4. Söker du en **vinkel**: använd $\tan^{-1}$, $\sin^{-1}$ eller $\cos^{-1}$.
:::

::: sampunkt "Triangel utan rät vinkel"
- Rita en **höjd**. Den delar triangeln i två rätvinkliga trianglar.
- Räkna med sinus, cosinus, tangens och Pythagoras sats i dem.
- Avrunda först i svaret.
:::

:::
