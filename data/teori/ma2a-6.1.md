---
id: ma2a-6.1
title: Pythagoras sats
course: Matematik nivå 2a
chapter: Geometri och matematikens historia
chapterNumber: 6
section: '6.1'
---

# Pythagoras sats

I en **rätvinklig triangel** är en vinkel 90°. De två sidor som bildar den
räta vinkeln heter **kateter**. Sidan mitt emot den räta vinkeln heter
**hypotenusa**, och den är alltid längst.

::: figur
<svg viewBox="-3 -113 237 139" width="322" height="189" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="En rätvinklig triangel. De två sidor som bildar den räta vinkeln är märkta katet a och katet b. Sidan mitt emot den räta vinkeln är märkt hypotenusa c."><polygon points="0,0 180,0 180,-110" fill="#e9f0dc" stroke="#2b3a4a" stroke-width="2" stroke-linejoin="round"/><polyline points="169,0 169,-11 180,-11" fill="none" stroke="#2b3a4a" stroke-width="1.3"/><text x="90" y="19" font-size="14" text-anchor="middle" fill="#1f2530">katet <tspan font-style="italic">a</tspan></text><text x="188" y="-50" font-size="14" text-anchor="start" fill="#1f2530">katet <tspan font-style="italic">b</tspan></text><text x="85.3" y="-62.7" font-size="14" text-anchor="end" fill="#1f2530">hypotenusa <tspan font-style="italic">c</tspan></text></svg>
:::

Mellan sidorna finns ett samband som har använts av byggare och
lantmätare i tusentals år.

::: formel "Pythagoras sats"
I en rätvinklig triangel med kateterna $a$ och $b$ och hypotenusan $c$ gäller

$$
a^2 + b^2 = c^2
$$

::: härledning "Härledning — Pythagoras sats"
Vi lägger fyra likadana rätvinkliga trianglar så att de bildar en stor
kvadrat med sidan $a + b$. I mitten blir det en fyrhörning där alla sidor
är $c$.

::: figur
<svg viewBox="6 6 194 196" width="284" height="286" xmlns="http://www.w3.org/2000/svg" role="img" font-family="Poppins, system-ui, sans-serif" aria-label="En stor kvadrat med sidan a plus b uppbyggd av fyra rätvinkliga trianglar och en inskriven kvadrat med sidan c."><rect x="20" y="20" width="160" height="160" fill="none" stroke="#1f2530" stroke-width="1.8"/><polygon points="110,20 180,110 90,180 20,90" fill="none" stroke="#1f2530" stroke-width="1.6"/><text x="65" y="14" font-size="13" text-anchor="middle" fill="#1f2530"><tspan font-style="italic">b</tspan></text><text x="145" y="14" font-size="13" text-anchor="middle" fill="#1f2530"><tspan font-style="italic">a</tspan></text><text x="188" y="70" font-size="13" text-anchor="start" fill="#1f2530"><tspan font-style="italic">b</tspan></text><text x="188" y="150" font-size="13" text-anchor="start" fill="#1f2530"><tspan font-style="italic">a</tspan></text><text x="55" y="196" font-size="13" text-anchor="middle" fill="#1f2530"><tspan font-style="italic">a</tspan></text><text x="145" y="196" font-size="13" text-anchor="middle" fill="#1f2530"><tspan font-style="italic">b</tspan></text><text x="12" y="60" font-size="13" text-anchor="end" fill="#1f2530"><tspan font-style="italic">a</tspan></text><text x="12" y="140" font-size="13" text-anchor="end" fill="#1f2530"><tspan font-style="italic">b</tspan></text><text x="133" y="76" font-size="13" text-anchor="middle" fill="#1f2530"><tspan font-style="italic">c</tspan></text><text x="73" y="70" font-size="13" text-anchor="middle" fill="#1f2530"><tspan font-style="italic">c</tspan></text></svg>
:::

Fyrhörningen i mitten är en kvadrat. De två spetsiga vinklarna i en
rätvinklig triangel är tillsammans 90°, eftersom vinkelsumman är 180°. Längs
den stora kvadratens sida möts just de två vinklarna och ett hörn av
fyrhörningen. Tillsammans är de 180°, så hörnet är 90°.

Nu skriver vi den stora kvadratens area på två sätt. Med sidan $a + b$ och
första kvadreringsregeln:

$$
\text{area} = (a + b)^2 = a^2 + 2ab + b^2
$$

Som fyra trianglar och kvadraten i mitten:

$$
\text{area} = 4 \cdot \dfrac{ab}{2} + c^2 = 2ab + c^2
$$

Det är samma area, så uttrycken är lika:

$$
a^2 + 2ab + b^2 = 2ab + c^2
$$

Vi subtraherar $2ab$ i båda led:

$$
a^2 + b^2 = c^2
$$
:::
:::

Satsen används för att räkna ut en sida när de två andra är kända. Börja
alltid med att hitta hypotenusan. Den ska stå ensam i sitt led. När roten
ur dras är det bara den positiva roten som gäller, eftersom en längd är
positiv.

## Omvändningen: är vinkeln rät?

Satsen gäller också åt andra hållet. Passar sidorna i formeln är triangeln
rätvinklig.

::: formel "Pythagoras sats omvänd"
Om sidorna i en triangel uppfyller $a^2 + b^2 = c^2$, där $c$ är den
längsta sidan, så är triangeln rätvinklig.
:::

Det är så man kontrollerar ett hörn på ett bygge: mät två sidor och
avståndet mellan deras ändpunkter, och jämför kvadraterna.

- $a^2 + b^2 = c^2$: vinkeln mitt emot $c$ är 90°.
- $a^2 + b^2 < c^2$: vinkeln är större än 90°.
- $a^2 + b^2 > c^2$: vinkeln är mindre än 90°.

::: exempel "Exempel 1 — Beräkna en sida"
hjälpmedel: utan
**Bestäm $x$. Svara exakt.**

::: figur
<svg viewBox="-3 -119 431 145" width="585" height="197" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="Två rätvinkliga trianglar. I triangel a är kateterna 7 cm och 5 cm och hypotenusan är x. I triangel b är hypotenusan 17 cm, den ena kateten 15 cm och den andra kateten x."><polygon points="0,0 140,0 140,-100" fill="#e9f0dc" stroke="#2b3a4a" stroke-width="2" stroke-linejoin="round"/><polyline points="129,0 129,-11 140,-11" fill="none" stroke="#2b3a4a" stroke-width="1.3"/><text x="70" y="19" font-size="14" text-anchor="middle" fill="#1f2530">7 cm</text><text x="148" y="-45" font-size="14" text-anchor="start" fill="#1f2530">5 cm</text><text x="64.8" y="-57.3" font-size="14" text-anchor="end" fill="#1f2530"><tspan font-style="italic">x</tspan></text><text x="0" y="-104" font-size="14" text-anchor="start" fill="#1f2530">a)</text><polygon points="230,0 410,0 410,-96" fill="#e9f0dc" stroke="#2b3a4a" stroke-width="2" stroke-linejoin="round"/><polyline points="399,0 399,-11 410,-11" fill="none" stroke="#2b3a4a" stroke-width="1.3"/><text x="320" y="19" font-size="14" text-anchor="middle" fill="#1f2530">15 cm</text><text x="418" y="-43" font-size="14" text-anchor="start" fill="#1f2530"><tspan font-style="italic">x</tspan></text><text x="315.8" y="-55.9" font-size="14" text-anchor="end" fill="#1f2530">17 cm</text><text x="230" y="-100" font-size="14" text-anchor="start" fill="#1f2530">b)</text></svg>
:::

::: handskrift
typ: ma2a-pythsida
:::

::: textlosning
**a)** $x$ står mitt emot den räta vinkeln och är hypotenusa:

$$
x^2 = 5^2 + 7^2
$$

$$
x^2 = 25 + 49 = 74
$$

En längd är positiv, så vi tar den positiva roten. $\sqrt{74}$ går inte
jämnt upp, så det exakta svaret skrivs med rottecken:

$$
x = \sqrt{74}
$$

**Svar:** $x = \sqrt{74}$ cm

**b)** Nu är hypotenusan 17 cm, och $x$ är en katet:

$$
x^2 + 15^2 = 17^2
$$

$$
x^2 + 225 = 289
$$

Vi subtraherar 225 i båda led:

$$
x^2 = 64
$$

$$
x = \sqrt{64} = 8
$$

**Svar:** $x = 8$ cm
:::
:::

::: exempel "Exempel 2 — Är hörnet rätt?"
hjälpmedel: räknare
::: variant standard
**Ett trädäck ska vara rektangulärt med sidorna 4 m och 3 m. Som kontroll mäts diagonalen till 5,1 m.<br>a) Undersök om hörnet mellan sidorna är rätt.<br>b) Hur lång ska diagonalen vara för att hörnet ska bli rätt?**

::: figur
<svg viewBox="-3 -133 211 159" width="286" height="216" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="En rektangel med sidorna 4 m och 3 m. Diagonalen är uppmätt till 5,1 m."><rect x="0" y="-130" width="173.3" height="130" fill="#e9f0dc" stroke="#2b3a4a" stroke-width="2"/><line x1="0" y1="0" x2="173.3" y2="-130" stroke="#c8324a" stroke-width="2" stroke-dasharray="7 5"/><text x="86.7" y="19" font-size="14" text-anchor="middle" fill="#1f2530">4 m</text><text x="181.3" y="-60" font-size="14" text-anchor="start" fill="#1f2530">3 m</text><text x="81.9" y="-71.4" font-size="14" text-anchor="end" fill="#c8324a">5,1 m</text></svg>
:::

::: handskrift
typ: ma2a-horn
variant: standard
:::

::: textlosning
**a)** De två sidorna och diagonalen bildar en triangel. Om hörnet är rätt ska sidornas kvadrater tillsammans vara lika med diagonalens kvadrat.

Sidornas kvadrater:

$$ 4^2 + 3^2 = 16 + 9 = 25 $$

Diagonalens kvadrat:

$$ 5{,}1^2 = 26{,}01 $$

Talen är olika: $25 \neq 26{,}01$.

**Svar:** Nej, hörnet är inte rätt.

**b)** Är hörnet rätt är diagonalen $d$ hypotenusa, och Pythagoras sats ger

$$ d^2 = 4^2 + 3^2 = 25 $$

En längd är positiv, så vi tar den positiva roten:

$$ d = \sqrt{25} = 5\ \mathrm{m} $$

**Svar:** Diagonalen ska vara 5 m.
:::
:::

::: variant barn
**Personalen på en förskola bygger en rektangulär sandlåda med sidorna 2,4 m och 1,8 m. Som kontroll mäts diagonalen till 3,1 m.<br>a) Undersök om hörnet mellan sidorna är rätt.<br>b) Hur lång ska diagonalen vara för att hörnet ska bli rätt?**

::: figur
<svg viewBox="-3 -133 222 159" width="301" height="216" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="En rektangel med sidorna 2,4 m och 1,8 m. Diagonalen är uppmätt till 3,1 m."><rect x="0" y="-130" width="173.3" height="130" fill="#e9f0dc" stroke="#2b3a4a" stroke-width="2"/><line x1="0" y1="0" x2="173.3" y2="-130" stroke="#c8324a" stroke-width="2" stroke-dasharray="7 5"/><text x="86.7" y="19" font-size="14" text-anchor="middle" fill="#1f2530">2,4 m</text><text x="181.3" y="-60" font-size="14" text-anchor="start" fill="#1f2530">1,8 m</text><text x="81.9" y="-71.4" font-size="14" text-anchor="end" fill="#c8324a">3,1 m</text></svg>
:::

::: handskrift
typ: ma2a-horn
variant: barn
:::

::: textlosning
**a)** De två sidorna och diagonalen bildar en triangel. Om hörnet är rätt ska sidornas kvadrater tillsammans vara lika med diagonalens kvadrat.

Sidornas kvadrater:

$$ 2{,}4^2 + 1{,}8^2 = 5{,}76 + 3{,}24 = 9 $$

Diagonalens kvadrat:

$$ 3{,}1^2 = 9{,}61 $$

Talen är olika: $9 \neq 9{,}61$.

**Svar:** Nej, hörnet är inte rätt.

**b)** Är hörnet rätt är diagonalen $d$ hypotenusa, och Pythagoras sats ger

$$ d^2 = 2{,}4^2 + 1{,}8^2 = 9 $$

En längd är positiv, så vi tar den positiva roten:

$$ d = \sqrt{9} = 3\ \mathrm{m} $$

**Svar:** Diagonalen ska vara 3 m.
:::
:::

::: variant bygg
**En husgrund ska vara rektangulär med sidorna 8 m och 6 m. Som kontroll mäts diagonalen till 10,1 m.<br>a) Undersök om hörnet mellan sidorna är rätt.<br>b) Hur lång ska diagonalen vara för att hörnet ska bli rätt?**

::: figur
<svg viewBox="-3 -133 211 159" width="286" height="216" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="En rektangel med sidorna 8 m och 6 m. Diagonalen är uppmätt till 10,1 m."><rect x="0" y="-130" width="173.3" height="130" fill="#e9f0dc" stroke="#2b3a4a" stroke-width="2"/><line x1="0" y1="0" x2="173.3" y2="-130" stroke="#c8324a" stroke-width="2" stroke-dasharray="7 5"/><text x="86.7" y="19" font-size="14" text-anchor="middle" fill="#1f2530">8 m</text><text x="181.3" y="-60" font-size="14" text-anchor="start" fill="#1f2530">6 m</text><text x="81.9" y="-71.4" font-size="14" text-anchor="end" fill="#c8324a">10,1 m</text></svg>
:::

::: handskrift
typ: ma2a-horn
variant: bygg
:::

::: textlosning
**a)** De två sidorna och diagonalen bildar en triangel. Om hörnet är rätt ska sidornas kvadrater tillsammans vara lika med diagonalens kvadrat.

Sidornas kvadrater:

$$ 8^2 + 6^2 = 64 + 36 = 100 $$

Diagonalens kvadrat:

$$ 10{,}1^2 = 102{,}01 $$

Talen är olika: $100 \neq 102{,}01$.

**Svar:** Nej, hörnet är inte rätt.

**b)** Är hörnet rätt är diagonalen $d$ hypotenusa, och Pythagoras sats ger

$$ d^2 = 8^2 + 6^2 = 100 $$

En längd är positiv, så vi tar den positiva roten:

$$ d = \sqrt{100} = 10\ \mathrm{m} $$

**Svar:** Diagonalen ska vara 10 m.
:::
:::

::: variant el
**En elektriker sätter ihop en rektangulär ram till ett elskåp med sidorna 80 cm och 60 cm. Som kontroll mäts diagonalen till 103 cm.<br>a) Undersök om hörnet mellan sidorna är rätt.<br>b) Hur lång ska diagonalen vara för att hörnet ska bli rätt?**

::: figur
<svg viewBox="-3 -133 225 159" width="305" height="216" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="En rektangel med sidorna 80 cm och 60 cm. Diagonalen är uppmätt till 103 cm."><rect x="0" y="-130" width="173.3" height="130" fill="#e9f0dc" stroke="#2b3a4a" stroke-width="2"/><line x1="0" y1="0" x2="173.3" y2="-130" stroke="#c8324a" stroke-width="2" stroke-dasharray="7 5"/><text x="86.7" y="19" font-size="14" text-anchor="middle" fill="#1f2530">80 cm</text><text x="181.3" y="-60" font-size="14" text-anchor="start" fill="#1f2530">60 cm</text><text x="81.9" y="-71.4" font-size="14" text-anchor="end" fill="#c8324a">103 cm</text></svg>
:::

::: handskrift
typ: ma2a-horn
variant: el
:::

::: textlosning
**a)** De två sidorna och diagonalen bildar en triangel. Om hörnet är rätt ska sidornas kvadrater tillsammans vara lika med diagonalens kvadrat.

Sidornas kvadrater:

$$ 80^2 + 60^2 = 6\,400 + 3\,600 = 10\,000 $$

Diagonalens kvadrat:

$$ 103^2 = 10\,609 $$

Talen är olika: $10\,000 \neq 10\,609$.

**Svar:** Nej, hörnet är inte rätt.

**b)** Är hörnet rätt är diagonalen $d$ hypotenusa, och Pythagoras sats ger

$$ d^2 = 80^2 + 60^2 = 10\,000 $$

En längd är positiv, så vi tar den positiva roten:

$$ d = \sqrt{10\,000} = 100\ \mathrm{cm} $$

**Svar:** Diagonalen ska vara 100 cm.
:::
:::

::: variant fordon
**Ett rektangulärt lastflak byggs med sidorna 3,6 m och 1,5 m. Som kontroll mäts diagonalen till 4 m.<br>a) Undersök om hörnet mellan sidorna är rätt.<br>b) Hur lång ska diagonalen vara för att hörnet ska bli rätt?**

::: figur
<svg viewBox="-3 -99 279 125" width="379" height="170" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="En rektangel med sidorna 3,6 m och 1,5 m. Diagonalen är uppmätt till 4 m."><rect x="0" y="-95.8" width="230" height="95.8" fill="#e9f0dc" stroke="#2b3a4a" stroke-width="2"/><line x1="0" y1="0" x2="230" y2="-95.8" stroke="#c8324a" stroke-width="2" stroke-dasharray="7 5"/><text x="115" y="19" font-size="14" text-anchor="middle" fill="#1f2530">3,6 m</text><text x="238" y="-42.9" font-size="14" text-anchor="start" fill="#1f2530">1,5 m</text><text x="111.9" y="-55.3" font-size="14" text-anchor="end" fill="#c8324a">4 m</text></svg>
:::

::: handskrift
typ: ma2a-horn
variant: fordon
:::

::: textlosning
**a)** De två sidorna och diagonalen bildar en triangel. Om hörnet är rätt ska sidornas kvadrater tillsammans vara lika med diagonalens kvadrat.

Sidornas kvadrater:

$$ 3{,}6^2 + 1{,}5^2 = 12{,}96 + 2{,}25 = 15{,}21 $$

Diagonalens kvadrat:

$$ 4^2 = 16 $$

Talen är olika: $15{,}21 \neq 16$.

**Svar:** Nej, hörnet är inte rätt.

**b)** Är hörnet rätt är diagonalen $d$ hypotenusa, och Pythagoras sats ger

$$ d^2 = 3{,}6^2 + 1{,}5^2 = 15{,}21 $$

En längd är positiv, så vi tar den positiva roten:

$$ d = \sqrt{15{,}21} = 3{,}9\ \mathrm{m} $$

**Svar:** Diagonalen ska vara 3,9 m.
:::
:::

::: variant frisor
**En salong bygger en rektangulär ram till en spegel med sidorna 160 cm och 120 cm. Som kontroll mäts diagonalen till 203 cm.<br>a) Undersök om hörnet mellan sidorna är rätt.<br>b) Hur lång ska diagonalen vara för att hörnet ska bli rätt?**

::: figur
<svg viewBox="-3 -133 233 159" width="316" height="216" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="En rektangel med sidorna 160 cm och 120 cm. Diagonalen är uppmätt till 203 cm."><rect x="0" y="-130" width="173.3" height="130" fill="#e9f0dc" stroke="#2b3a4a" stroke-width="2"/><line x1="0" y1="0" x2="173.3" y2="-130" stroke="#c8324a" stroke-width="2" stroke-dasharray="7 5"/><text x="86.7" y="19" font-size="14" text-anchor="middle" fill="#1f2530">160 cm</text><text x="181.3" y="-60" font-size="14" text-anchor="start" fill="#1f2530">120 cm</text><text x="81.9" y="-71.4" font-size="14" text-anchor="end" fill="#c8324a">203 cm</text></svg>
:::

::: handskrift
typ: ma2a-horn
variant: frisor
:::

::: textlosning
**a)** De två sidorna och diagonalen bildar en triangel. Om hörnet är rätt ska sidornas kvadrater tillsammans vara lika med diagonalens kvadrat.

Sidornas kvadrater:

$$ 160^2 + 120^2 = 25\,600 + 14\,400 = 40\,000 $$

Diagonalens kvadrat:

$$ 203^2 = 41\,209 $$

Talen är olika: $40\,000 \neq 41\,209$.

**Svar:** Nej, hörnet är inte rätt.

**b)** Är hörnet rätt är diagonalen $d$ hypotenusa, och Pythagoras sats ger

$$ d^2 = 160^2 + 120^2 = 40\,000 $$

En längd är positiv, så vi tar den positiva roten:

$$ d = \sqrt{40\,000} = 200\ \mathrm{cm} $$

**Svar:** Diagonalen ska vara 200 cm.
:::
:::

::: variant handel
**En butik bygger ett rektangulärt podium till skyltfönstret med sidorna 2,4 m och 1 m. Som kontroll mäts diagonalen till 2,7 m.<br>a) Undersök om hörnet mellan sidorna är rätt.<br>b) Hur lång ska diagonalen vara för att hörnet ska bli rätt?**

::: figur
<svg viewBox="-3 -99 268 125" width="364" height="170" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="En rektangel med sidorna 2,4 m och 1 m. Diagonalen är uppmätt till 2,7 m."><rect x="0" y="-95.8" width="230" height="95.8" fill="#e9f0dc" stroke="#2b3a4a" stroke-width="2"/><line x1="0" y1="0" x2="230" y2="-95.8" stroke="#c8324a" stroke-width="2" stroke-dasharray="7 5"/><text x="115" y="19" font-size="14" text-anchor="middle" fill="#1f2530">2,4 m</text><text x="238" y="-42.9" font-size="14" text-anchor="start" fill="#1f2530">1 m</text><text x="111.9" y="-55.3" font-size="14" text-anchor="end" fill="#c8324a">2,7 m</text></svg>
:::

::: handskrift
typ: ma2a-horn
variant: handel
:::

::: textlosning
**a)** De två sidorna och diagonalen bildar en triangel. Om hörnet är rätt ska sidornas kvadrater tillsammans vara lika med diagonalens kvadrat.

Sidornas kvadrater:

$$ 2{,}4^2 + 1^2 = 5{,}76 + 1 = 6{,}76 $$

Diagonalens kvadrat:

$$ 2{,}7^2 = 7{,}29 $$

Talen är olika: $6{,}76 \neq 7{,}29$.

**Svar:** Nej, hörnet är inte rätt.

**b)** Är hörnet rätt är diagonalen $d$ hypotenusa, och Pythagoras sats ger

$$ d^2 = 2{,}4^2 + 1^2 = 6{,}76 $$

En längd är positiv, så vi tar den positiva roten:

$$ d = \sqrt{6{,}76} = 2{,}6\ \mathrm{m} $$

**Svar:** Diagonalen ska vara 2,6 m.
:::
:::

::: variant hotell
**Ett hotell lägger ett rektangulärt dansgolv med sidorna 6 m och 4,5 m. Som kontroll mäts diagonalen till 7,6 m.<br>a) Undersök om hörnet mellan sidorna är rätt.<br>b) Hur lång ska diagonalen vara för att hörnet ska bli rätt?**

::: figur
<svg viewBox="-3 -133 222 159" width="301" height="216" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="En rektangel med sidorna 6 m och 4,5 m. Diagonalen är uppmätt till 7,6 m."><rect x="0" y="-130" width="173.3" height="130" fill="#e9f0dc" stroke="#2b3a4a" stroke-width="2"/><line x1="0" y1="0" x2="173.3" y2="-130" stroke="#c8324a" stroke-width="2" stroke-dasharray="7 5"/><text x="86.7" y="19" font-size="14" text-anchor="middle" fill="#1f2530">6 m</text><text x="181.3" y="-60" font-size="14" text-anchor="start" fill="#1f2530">4,5 m</text><text x="81.9" y="-71.4" font-size="14" text-anchor="end" fill="#c8324a">7,6 m</text></svg>
:::

::: handskrift
typ: ma2a-horn
variant: hotell
:::

::: textlosning
**a)** De två sidorna och diagonalen bildar en triangel. Om hörnet är rätt ska sidornas kvadrater tillsammans vara lika med diagonalens kvadrat.

Sidornas kvadrater:

$$ 6^2 + 4{,}5^2 = 36 + 20{,}25 = 56{,}25 $$

Diagonalens kvadrat:

$$ 7{,}6^2 = 57{,}76 $$

Talen är olika: $56{,}25 \neq 57{,}76$.

**Svar:** Nej, hörnet är inte rätt.

**b)** Är hörnet rätt är diagonalen $d$ hypotenusa, och Pythagoras sats ger

$$ d^2 = 6^2 + 4{,}5^2 = 56{,}25 $$

En längd är positiv, så vi tar den positiva roten:

$$ d = \sqrt{56{,}25} = 7{,}5\ \mathrm{m} $$

**Svar:** Diagonalen ska vara 7,5 m.
:::
:::

::: variant industri
**En svetsare svetsar en rektangulär ram till ett maskinbord med sidorna 150 cm och 80 cm. Som kontroll mäts diagonalen till 172 cm.<br>a) Undersök om hörnet mellan sidorna är rätt.<br>b) Hur lång ska diagonalen vara för att hörnet ska bli rätt?**

::: figur
<svg viewBox="-3 -126 282 152" width="383" height="206" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="En rektangel med sidorna 150 cm och 80 cm. Diagonalen är uppmätt till 172 cm."><rect x="0" y="-122.7" width="230" height="122.7" fill="#e9f0dc" stroke="#2b3a4a" stroke-width="2"/><line x1="0" y1="0" x2="230" y2="-122.7" stroke="#c8324a" stroke-width="2" stroke-dasharray="7 5"/><text x="115" y="19" font-size="14" text-anchor="middle" fill="#1f2530">150 cm</text><text x="238" y="-56.3" font-size="14" text-anchor="start" fill="#1f2530">80 cm</text><text x="111.2" y="-68.4" font-size="14" text-anchor="end" fill="#c8324a">172 cm</text></svg>
:::

::: handskrift
typ: ma2a-horn
variant: industri
:::

::: textlosning
**a)** De två sidorna och diagonalen bildar en triangel. Om hörnet är rätt ska sidornas kvadrater tillsammans vara lika med diagonalens kvadrat.

Sidornas kvadrater:

$$ 150^2 + 80^2 = 22\,500 + 6\,400 = 28\,900 $$

Diagonalens kvadrat:

$$ 172^2 = 29\,584 $$

Talen är olika: $28\,900 \neq 29\,584$.

**Svar:** Nej, hörnet är inte rätt.

**b)** Är hörnet rätt är diagonalen $d$ hypotenusa, och Pythagoras sats ger

$$ d^2 = 150^2 + 80^2 = 28\,900 $$

En längd är positiv, så vi tar den positiva roten:

$$ d = \sqrt{28\,900} = 170\ \mathrm{cm} $$

**Svar:** Diagonalen ska vara 170 cm.
:::
:::

::: variant natur
**En rektangulär rastgård för hundar ska ha sidorna 12 m och 5 m. Som kontroll mäts diagonalen till 13,1 m.<br>a) Undersök om hörnet mellan sidorna är rätt.<br>b) Hur lång ska diagonalen vara för att hörnet ska bli rätt?**

::: figur
<svg viewBox="-3 -99 268 125" width="364" height="170" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="En rektangel med sidorna 12 m och 5 m. Diagonalen är uppmätt till 13,1 m."><rect x="0" y="-95.8" width="230" height="95.8" fill="#e9f0dc" stroke="#2b3a4a" stroke-width="2"/><line x1="0" y1="0" x2="230" y2="-95.8" stroke="#c8324a" stroke-width="2" stroke-dasharray="7 5"/><text x="115" y="19" font-size="14" text-anchor="middle" fill="#1f2530">12 m</text><text x="238" y="-42.9" font-size="14" text-anchor="start" fill="#1f2530">5 m</text><text x="111.9" y="-55.3" font-size="14" text-anchor="end" fill="#c8324a">13,1 m</text></svg>
:::

::: handskrift
typ: ma2a-horn
variant: natur
:::

::: textlosning
**a)** De två sidorna och diagonalen bildar en triangel. Om hörnet är rätt ska sidornas kvadrater tillsammans vara lika med diagonalens kvadrat.

Sidornas kvadrater:

$$ 12^2 + 5^2 = 144 + 25 = 169 $$

Diagonalens kvadrat:

$$ 13{,}1^2 = 171{,}61 $$

Talen är olika: $169 \neq 171{,}61$.

**Svar:** Nej, hörnet är inte rätt.

**b)** Är hörnet rätt är diagonalen $d$ hypotenusa, och Pythagoras sats ger

$$ d^2 = 12^2 + 5^2 = 169 $$

En längd är positiv, så vi tar den positiva roten:

$$ d = \sqrt{169} = 13\ \mathrm{m} $$

**Svar:** Diagonalen ska vara 13 m.
:::
:::

::: variant restaurang
**Ett restaurangkök får en rektangulär bänkskiva med sidorna 210 cm och 72 cm. Som kontroll mäts diagonalen till 224 cm.<br>a) Undersök om hörnet mellan sidorna är rätt.<br>b) Hur lång ska diagonalen vara för att hörnet ska bli rätt?**

::: figur
<svg viewBox="-3 -82 282 108" width="383" height="147" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="En rektangel med sidorna 210 cm och 72 cm. Diagonalen är uppmätt till 224 cm."><rect x="0" y="-78.9" width="230" height="78.9" fill="#e9f0dc" stroke="#2b3a4a" stroke-width="2"/><line x1="0" y1="0" x2="230" y2="-78.9" stroke="#c8324a" stroke-width="2" stroke-dasharray="7 5"/><text x="115" y="19" font-size="14" text-anchor="middle" fill="#1f2530">210 cm</text><text x="238" y="-34.4" font-size="14" text-anchor="start" fill="#1f2530">72 cm</text><text x="112.4" y="-47" font-size="14" text-anchor="end" fill="#c8324a">224 cm</text></svg>
:::

::: handskrift
typ: ma2a-horn
variant: restaurang
:::

::: textlosning
**a)** De två sidorna och diagonalen bildar en triangel. Om hörnet är rätt ska sidornas kvadrater tillsammans vara lika med diagonalens kvadrat.

Sidornas kvadrater:

$$ 210^2 + 72^2 = 44\,100 + 5\,184 = 49\,284 $$

Diagonalens kvadrat:

$$ 224^2 = 50\,176 $$

Talen är olika: $49\,284 \neq 50\,176$.

**Svar:** Nej, hörnet är inte rätt.

**b)** Är hörnet rätt är diagonalen $d$ hypotenusa, och Pythagoras sats ger

$$ d^2 = 210^2 + 72^2 = 49\,284 $$

En längd är positiv, så vi tar den positiva roten:

$$ d = \sqrt{49\,284} = 222\ \mathrm{cm} $$

**Svar:** Diagonalen ska vara 222 cm.
:::
:::

::: variant vvs
**En rektangulär platta till en värmepump gjuts med sidorna 120 cm och 64 cm. Som kontroll mäts diagonalen till 139 cm.<br>a) Undersök om hörnet mellan sidorna är rätt.<br>b) Hur lång ska diagonalen vara för att hörnet ska bli rätt?**

::: figur
<svg viewBox="-3 -126 282 152" width="383" height="206" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="En rektangel med sidorna 120 cm och 64 cm. Diagonalen är uppmätt till 139 cm."><rect x="0" y="-122.7" width="230" height="122.7" fill="#e9f0dc" stroke="#2b3a4a" stroke-width="2"/><line x1="0" y1="0" x2="230" y2="-122.7" stroke="#c8324a" stroke-width="2" stroke-dasharray="7 5"/><text x="115" y="19" font-size="14" text-anchor="middle" fill="#1f2530">120 cm</text><text x="238" y="-56.3" font-size="14" text-anchor="start" fill="#1f2530">64 cm</text><text x="111.2" y="-68.4" font-size="14" text-anchor="end" fill="#c8324a">139 cm</text></svg>
:::

::: handskrift
typ: ma2a-horn
variant: vvs
:::

::: textlosning
**a)** De två sidorna och diagonalen bildar en triangel. Om hörnet är rätt ska sidornas kvadrater tillsammans vara lika med diagonalens kvadrat.

Sidornas kvadrater:

$$ 120^2 + 64^2 = 14\,400 + 4\,096 = 18\,496 $$

Diagonalens kvadrat:

$$ 139^2 = 19\,321 $$

Talen är olika: $18\,496 \neq 19\,321$.

**Svar:** Nej, hörnet är inte rätt.

**b)** Är hörnet rätt är diagonalen $d$ hypotenusa, och Pythagoras sats ger

$$ d^2 = 120^2 + 64^2 = 18\,496 $$

En längd är positiv, så vi tar den positiva roten:

$$ d = \sqrt{18\,496} = 136\ \mathrm{cm} $$

**Svar:** Diagonalen ska vara 136 cm.
:::
:::

::: variant vard
**Utanför ett vårdboende byggs en rektangulär platå till en rullstolsramp med sidorna 2 m och 1,5 m. Som kontroll mäts diagonalen till 2,6 m.<br>a) Undersök om hörnet mellan sidorna är rätt.<br>b) Hur lång ska diagonalen vara för att hörnet ska bli rätt?**

::: figur
<svg viewBox="-3 -133 222 159" width="301" height="216" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="En rektangel med sidorna 2 m och 1,5 m. Diagonalen är uppmätt till 2,6 m."><rect x="0" y="-130" width="173.3" height="130" fill="#e9f0dc" stroke="#2b3a4a" stroke-width="2"/><line x1="0" y1="0" x2="173.3" y2="-130" stroke="#c8324a" stroke-width="2" stroke-dasharray="7 5"/><text x="86.7" y="19" font-size="14" text-anchor="middle" fill="#1f2530">2 m</text><text x="181.3" y="-60" font-size="14" text-anchor="start" fill="#1f2530">1,5 m</text><text x="81.9" y="-71.4" font-size="14" text-anchor="end" fill="#c8324a">2,6 m</text></svg>
:::

::: handskrift
typ: ma2a-horn
variant: vard
:::

::: textlosning
**a)** De två sidorna och diagonalen bildar en triangel. Om hörnet är rätt ska sidornas kvadrater tillsammans vara lika med diagonalens kvadrat.

Sidornas kvadrater:

$$ 2^2 + 1{,}5^2 = 4 + 2{,}25 = 6{,}25 $$

Diagonalens kvadrat:

$$ 2{,}6^2 = 6{,}76 $$

Talen är olika: $6{,}25 \neq 6{,}76$.

**Svar:** Nej, hörnet är inte rätt.

**b)** Är hörnet rätt är diagonalen $d$ hypotenusa, och Pythagoras sats ger

$$ d^2 = 2^2 + 1{,}5^2 = 6{,}25 $$

En längd är positiv, så vi tar den positiva roten:

$$ d = \sqrt{6{,}25} = 2{,}5\ \mathrm{m} $$

**Svar:** Diagonalen ska vara 2,5 m.
:::
:::
:::

::: exempel "Exempel 3 — Två okända sidor"
hjälpmedel: utan
**I en rätvinklig triangel är den ena kateten 2 cm längre än den andra. Hypotenusan är 10 cm. Hur långa är kateterna?**

::: figur
<svg viewBox="-3 -123 181 149" width="246" height="202" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="En rätvinklig triangel. Den ena kateten är x, den andra x plus 2 och hypotenusan är 10 cm."><polygon points="0,0 160,0 160,-120" fill="#e9f0dc" stroke="#2b3a4a" stroke-width="2" stroke-linejoin="round"/><polyline points="149,0 149,-11 160,-11" fill="none" stroke="#2b3a4a" stroke-width="1.3"/><text x="80" y="19" font-size="14" text-anchor="middle" fill="#1f2530"><tspan font-style="italic">x</tspan> + 2</text><text x="168" y="-55" font-size="14" text-anchor="start" fill="#1f2530"><tspan font-style="italic">x</tspan></text><text x="74.6" y="-67.2" font-size="14" text-anchor="end" fill="#1f2530">10 cm</text></svg>
:::

::: handskrift
typ: ma2a-pythekvation
:::

::: textlosning
Låt den kortaste kateten vara $x$ cm. Då är den andra $x + 2$ cm, och
Pythagoras sats ger

$$
x^2 + (x + 2)^2 = 10^2
$$

Första kvadreringsregeln ger $(x + 2)^2 = x^2 + 4x + 4$:

$$
x^2 + x^2 + 4x + 4 = 100
$$

$$
2x^2 + 4x + 4 = 100
$$

Vi subtraherar 100 i båda led:

$$
2x^2 + 4x - 96 = 0
$$

Vi dividerar båda led med 2:

$$
x^2 + 2x - 48 = 0
$$

*pq*-formeln med $p = 2$ och $q = -48$:

$$
x = -1 \pm \sqrt{1^2 + 48}
$$

$$
x = -1 \pm \sqrt{49} = -1 \pm 7
$$

$$
x_1 = 6 \qquad x_2 = -8
$$

En längd kan inte vara negativ, så $x = 6$. Den andra kateten är
$6 + 2 = 8$ cm.

Kontroll: $6^2 + 8^2 = 36 + 64 = 100 = 10^2$.

**Svar:** Kateterna är 6 cm och 8 cm.
:::
:::

::: sammanfattning "Sammanfattning"
::: sampunkt "Pythagoras sats"
- $a^2 + b^2 = c^2$ i en rätvinklig triangel.
- $c$ är hypotenusan, mitt emot den räta vinkeln.
:::

::: sampunkt "Beräkna en sida"
- Hypotenusa: $c^2 = a^2 + b^2$.
- Katet: $a^2 = c^2 - b^2$.
- Bara den positiva roten gäller.
:::

::: sampunkt "Är vinkeln rät?"
- Jämför $a^2 + b^2$ med $c^2$.
- Lika: rätvinklig.
- $c^2$ störst: vinkeln är över 90°.
:::

::: sampunkt "Med okända sidor"
- Skriv kateterna med $x$, till exempel $x$ och $x + 2$.
- Utveckla och lös med *pq*-formeln.
- Stryk negativa längder.
:::
:::
