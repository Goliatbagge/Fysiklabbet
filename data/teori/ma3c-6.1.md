---
id: ma3c-6.1
title: Trigonometri i rätvinkliga trianglar
course: Matematik fortsättning nivå 1c
chapter: Trigonometri och triangelsatserna
chapterNumber: 6
section: '6.1'
---

# Trigonometri i rätvinkliga trianglar

Vi repeterar från Matematik nivå 1c. I en rätvinklig triangel kallas sidan mitt
emot den räta vinkeln **hypotenusa**. De två kortare sidorna kallas
**kateter**. Katetern mitt emot vinkeln $v$ kallas **motstående katet**,
och katetern som tillsammans med hypotenusan bildar vinkeln $v$ kallas
**närliggande katet**. Med hjälp av dessa tre sidor definieras de
trigonometriska funktionerna tangens, sinus och cosinus.

::: formel "Trigonometriska funktioner"
::: figur
<svg viewBox="36 28 212 128" width="288" height="174" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="En rätvinklig triangel med den lodräta kateten a, den vågräta kateten b, hypotenusan c och vinkeln v nere till höger."><polygon points="60,40 60,130 240,130" fill="none" stroke="#1f2530" stroke-width="1.5"/><polyline points="60.0,118.0 72.0,118.0 72.0,130.0" fill="none" stroke="#1f2530" stroke-width="1.2"/><path d="M218.0,130.0 A22,22 0 0 1 220.3,120.2" fill="none" stroke="#1f2530" stroke-width="1.3"/><text x="48" y="90" font-size="14" text-anchor="end" fill="#1f2530"><tspan font-style="italic">a</tspan></text><text x="150" y="148" font-size="14" text-anchor="middle" fill="#1f2530"><tspan font-style="italic">b</tspan></text><text x="158" y="76" font-size="14" fill="#1f2530"><tspan font-style="italic">c</tspan></text><text x="196" y="124" font-size="13" text-anchor="end" fill="#1f2530"><tspan font-style="italic">v</tspan></text></svg>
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

Om vi i stället känner ett förhållande mellan två sidor och vill bestämma
vinkeln $v$ vänder vi på sambanden ovan med de **inversa trigonometriska
funktionerna**.

::: formel "Inversa trigonometriska funktioner"
$$
\tan v = \frac{a}{b} \quad\Leftrightarrow\quad v = \tan^{-1}\left(\frac{a}{b}\right) = \arctan\left(\frac{a}{b}\right)
$$

$$
\sin v = \frac{a}{c} \quad\Leftrightarrow\quad v = \sin^{-1}\left(\frac{a}{c}\right) = \arcsin\left(\frac{a}{c}\right)
$$

$$
\cos v = \frac{b}{c} \quad\Leftrightarrow\quad v = \cos^{-1}\left(\frac{b}{c}\right) = \arccos\left(\frac{b}{c}\right)
$$

De inversa funktionerna hittar du på räknaren som $\tan^{-1}$, $\sin^{-1}$
och $\cos^{-1}$ (ofta genom att trycka `shift`/`2nd` följt av
tan-, sin- eller cos-knappen).
:::

Känner vi en vinkel och en sida i en rätvinklig triangel kan vi alltså
bestämma en annan sida med tangens, sinus eller cosinus. Känner vi i
stället två sidor kan vi bestämma vinkeln med en invers funktion.

::: exempel "Exempel 1 — Bestäm en sida med sinus (Grund)"
hjälpmedel: räknare
**Bestäm längden av sidan $a$. Avrunda till en decimal.**

::: figur
<svg viewBox="26 16 212 142" width="310" height="208" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="En rätvinklig triangel med lodräta kateten 6,1 centimeter, vinkeln 41 grader nere till höger och den okända hypotenusan a."><polygon points="90,150 90,28 230,150" fill="#b5d68f" stroke="#1f2530" stroke-width="1.5"/><polyline points="90.0,138.0 102.0,138.0 102.0,150.0" fill="none" stroke="#1f2530" stroke-width="1.2"/><path d="M208.0,150.0 A22,22 0 0 1 213.4,135.6" fill="none" stroke="#1f2530" stroke-width="1.3"/><text x="78" y="93" font-size="13" text-anchor="end" fill="#1f2530">6,1 cm</text><text x="199" y="139" font-size="12" text-anchor="end" fill="#1f2530">41°</text><text x="172" y="78" font-size="13" fill="#1f2530"><tspan font-style="italic">a</tspan></text></svg>
:::

::: handskrift
typ: sinussida
:::

::: textlosning
Till vinkeln 41° har vi motstående katet och vi ska bestämma hypotenusan.
Vi använder alltså sinus för vinkeln. Kom ihåg:

$$
\sin v = \frac{\text{motstående katet}}{\text{hypotenusa}}
$$

$$
\sin 41^\circ = \frac{6{,}1\ \text{cm}}{a}
$$

Nu står $a$ i nämnaren. Först multiplicerar vi båda led med $a$, så att
$a$ kommer upp ur nämnaren:

$$
a \cdot \sin 41^\circ = 6{,}1\ \text{cm}
$$

Sedan dividerar vi båda led med $\sin 41^\circ$:

$$
a = \frac{6{,}1\ \text{cm}}{\sin 41^\circ} = 9{,}297\ldots\ \text{cm} \approx 9{,}3\ \text{cm}
$$

**Svar:** 9,3 cm
:::
:::

::: exempel "Exempel 2 — Bestäm en vinkel med tangens (Grund)"
hjälpmedel: räknare
**Bestäm vinkeln $v$. Avrunda till hela grader.**

::: figur
<svg viewBox="26 8 190 168" width="278" height="246" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="En rätvinklig triangel med lodräta kateten 2,3 millimeter, vågräta kateten 1,8 millimeter och den okända vinkeln v nere till höger."><polygon points="90,150 90,16 195,150" fill="#b5d68f" stroke="#1f2530" stroke-width="1.5"/><polyline points="90.0,138.0 102.0,138.0 102.0,150.0" fill="none" stroke="#1f2530" stroke-width="1.2"/><path d="M175.0,150.0 A20,20 0 0 1 182.7,134.3" fill="none" stroke="#1f2530" stroke-width="1.3"/><text x="78" y="87" font-size="13" text-anchor="end" fill="#1f2530">2,3 mm</text><text x="142" y="168" font-size="13" text-anchor="middle" fill="#1f2530">1,8 mm</text><text x="168" y="138" font-size="13" text-anchor="end" fill="#1f2530"><tspan font-style="italic">v</tspan></text></svg>
:::

::: handskrift
typ: tangensvinkel
:::

::: textlosning
Till vinkeln $v$ har vi motstående katet och närliggande katet. Vi
använder alltså tangens för vinkeln. Kom ihåg:

$$
\tan v = \frac{\text{motstående katet}}{\text{närliggande katet}}
$$

$$
\tan v = \frac{2{,}3\ \text{mm}}{1{,}8\ \text{mm}} \quad\Leftrightarrow\quad v = \tan^{-1}\left(\frac{2{,}3}{1{,}8}\right) = 51{,}952\ldots^\circ \approx 52^\circ
$$

**Svar:** 52°
:::
:::

::: sammanfattning "Sammanfattning"

::: sampunkt "Sidorna i en rätvinklig triangel"
- **Hypotenusan** är sidan mitt emot den räta vinkeln, den längsta sidan.
- **Kateterna** är de två kortare sidorna.
- **Motstående katet** ligger mitt emot vinkeln $v$, **närliggande katet** bildar vinkeln tillsammans med hypotenusan.

::: figur
<svg viewBox="30 16 270 98" width="366" height="133" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="En ratvinklig triangel med vinkeln v nere till hoger. Den lodrata kateten mittemot v ar den motstaende kateten, den vagrata kateten intill v ar den narliggande kateten och den sneda sidan ar hypotenusan."><line x1="130" y1="92" x2="130" y2="22" stroke="#c8324a" stroke-width="2.6"/><line x1="130" y1="92" x2="290" y2="92" stroke="#2563c9" stroke-width="2.6"/><line x1="130" y1="22" x2="290" y2="92" stroke="#1f2530" stroke-width="2.2"/><path d="M 130 83 L 139 83 L 139 92" fill="none" stroke="#1f2530" stroke-width="1.2"/><path d="M 262 92 A 28 28 0 0 1 264.3 80.8" fill="none" stroke="#1f2530" stroke-width="1.4"/><text x="246.9" y="88" text-anchor="middle" font-size="14" fill="#1f2530"><tspan font-style="italic">v</tspan></text><text x="122" y="52" text-anchor="end" font-size="14" fill="#c8324a">motstående</text><text x="122" y="68" text-anchor="end" font-size="14" fill="#c8324a">katet</text><text x="210" y="109" text-anchor="middle" font-size="14" fill="#2563c9">närliggande katet</text><text x="214" y="42" text-anchor="start" font-size="14" fill="#1f2530">hypotenusa</text></svg>
:::
:::

::: sampunkt "De trigonometriska funktionerna"
- $\tan v = \dfrac{\text{motstående katet}}{\text{närliggande katet}}$
- $\sin v = \dfrac{\text{motstående katet}}{\text{hypotenusan}}$
- $\cos v = \dfrac{\text{närliggande katet}}{\text{hypotenusan}}$
:::

::: sampunkt "Inversa funktioner"
- Känner du **två sidor** och söker vinkeln: använd den inversa funktionen.
- $v = \tan^{-1}\left(\dfrac{a}{b}\right)$, $v = \sin^{-1}\left(\dfrac{a}{c}\right)$, $v = \cos^{-1}\left(\dfrac{b}{c}\right)$.
- På räknaren nås de med `shift` eller `2nd` följt av tan-, sin- eller cos-knappen.
:::

::: sampunkt "Välja funktion"
1. Märk ut vilken vinkel du utgår från.
2. Namnge de sidor som är kända eller sökta: motstående, närliggande eller hypotenusa.
3. Välj den funktion som innehåller just de två sidorna.
- $\sin 41^\circ = \dfrac{6{,}1}{a}$ ger $a = \dfrac{6{,}1}{\sin 41^\circ} \approx 9{,}3$ cm.
:::

:::
