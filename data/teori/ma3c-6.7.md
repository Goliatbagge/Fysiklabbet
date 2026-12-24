---
id: ma3c-6.7
title: Cosinussatsen
course: Matematik fortsättning nivå 1c
chapter: Trigonometri och triangelsatserna
chapterNumber: 6
section: '6.7'
---

# Cosinussatsen

Sinussatsen kräver att vi känner till en sida och dess motstående vinkel. Känner vi
bara till två sidor och vinkeln mellan dem, eller de tre sidorna, går den inte att
använda. Då använder vi i stället **cosinussatsen**.

## Pythagoras sats för alla trianglar

I en rätvinklig triangel ger Pythagoras sats sambandet mellan sidorna. Cosinussatsen
ger sambandet mellan sidorna i vilken triangel som helst. Den liknar Pythagoras sats,
men har en term till, där vinkeln ingår.

::: figur
<svg viewBox="8 14 254 170" width="297" height="199" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="Triangeln ABC. Vinkeln C ligger mellan sidorna a och b, och sidan c ligger mitt emot vinkeln C."><line x1="34" y1="156" x2="244" y2="156" stroke="#2563c9" stroke-width="3"/><line x1="34" y1="156" x2="126.3" y2="37.8" stroke="#2f6b34" stroke-width="3"/><line x1="126.3" y1="37.8" x2="244" y2="156" stroke="#c8324a" stroke-width="3"/><path d="M64,156 A30,30 0 0 0 52.5,132.4" fill="none" stroke="#c8324a" stroke-width="2.4"/><text x="76" y="142" font-size="17" text-anchor="middle" fill="#c8324a"><tspan font-style="italic">C</tspan></text><text x="126.3" y="28.8" font-size="17" text-anchor="middle" fill="#1f2530"><tspan font-style="italic">A</tspan></text><text x="256" y="173" font-size="17" text-anchor="middle" fill="#1f2530"><tspan font-style="italic">B</tspan></text><text x="22" y="173" font-size="17" text-anchor="middle" fill="#1f2530"><tspan font-style="italic">C</tspan></text><text x="139" y="178" font-size="17" text-anchor="middle" fill="#2563c9"><tspan font-style="italic">a</tspan></text><text x="73.1" y="97.4" font-size="17" text-anchor="end" fill="#2f6b34"><tspan font-style="italic">b</tspan></text><text x="191.6" y="96.6" font-size="17" text-anchor="start" fill="#c8324a"><tspan font-style="italic">c</tspan></text></svg>

Vinkeln $C$ ligger mellan sidorna $a$ och $b$. Sidan $c$ ligger mitt emot vinkeln.
:::

::: formel "Cosinussatsen"
I triangeln $ABC$ är

$$
c^2 = a^2 + b^2 - 2ab\cos C
$$

På samma sätt är

$$
a^2 = b^2 + c^2 - 2bc\cos A
$$

$$
b^2 = a^2 + c^2 - 2ac\cos B
$$

::: härledning "Bevis — Cosinussatsen"
**Vinkeln $C$ är spetsig.** Vi ritar höjden $h$ från hörnet $A$. Den delar sidan $a$ i
sträckorna $x$ och $a - x$.

::: figur
<svg viewBox="6 8 256 170" width="300" height="199" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="Triangeln ABC med spetsig vinkel C. Höjden h från A delar sidan a i sträckorna x, närmast C, och a minus x, närmast B."><polygon points="103.1,33 30,150 240,150" fill="none" stroke="#1f2530" stroke-width="1.8" stroke-linejoin="round"/><line x1="103.1" y1="33" x2="103.1" y2="150" stroke="#1f2530" stroke-width="1.5" stroke-dasharray="5 4"/><path d="M114.12885846418227 150 v-11 h-11" fill="none" stroke="#1f2530" stroke-width="1.3"/><path d="M54,150 A24,24 0 0 0 42.7,129.6" fill="none" stroke="#1f2530" stroke-width="1.4"/><text x="66" y="140" font-size="17" text-anchor="middle" fill="#1f2530"><tspan font-style="italic">C</tspan></text><text x="103.1" y="25" font-size="17" text-anchor="middle" fill="#1f2530"><tspan font-style="italic">A</tspan></text><text x="18" y="167" font-size="17" text-anchor="middle" fill="#1f2530"><tspan font-style="italic">C</tspan></text><text x="252" y="167" font-size="17" text-anchor="middle" fill="#1f2530"><tspan font-style="italic">B</tspan></text><text x="66.6" y="172" font-size="17" text-anchor="middle" fill="#1f2530"><tspan font-style="italic">x</tspan></text><text x="171.6" y="172" font-size="17" text-anchor="middle" fill="#1f2530"><tspan font-style="italic">a</tspan> − <tspan font-style="italic">x</tspan></text><text x="58.9" y="92.7" font-size="17" text-anchor="end" fill="#1f2530"><tspan font-style="italic">b</tspan></text><text x="177.4" y="90.6" font-size="17" text-anchor="start" fill="#1f2530"><tspan font-style="italic">c</tspan></text><text x="116.1" y="100" font-size="17" text-anchor="middle" fill="#1f2530"><tspan font-style="italic">h</tspan></text></svg>
:::

Den vänstra triangeln är rätvinklig. Pythagoras sats ger

$$
b^2 = h^2 + x^2 \quad (1)
$$

Den högra triangeln är också rätvinklig. Pythagoras sats och kvadreringsregeln ger

$$
c^2 = h^2 + (a - x)^2
$$

$$
c^2 = h^2 + a^2 - 2ax + x^2
$$

Enligt (1), $b^2 = h^2 + x^2$, kan vi byta $h^2 + x^2$ mot $b^2$.

$$
c^2 = a^2 + b^2 - 2ax \quad (2)
$$

I den vänstra triangeln är $x$ närliggande katet till vinkeln $C$, och $b$ är
hypotenusan.

$$
\cos C = \frac{x}{b}
$$

$$
\cos C \cdot \boldsymbol{b} = \frac{x}{b} \cdot \boldsymbol{b}
$$

$$
b\cos C = x
$$

Insättning i (2), $c^2 = a^2 + b^2 - 2ax$, ger

$$
c^2 = a^2 + b^2 - 2ab\cos C
$$

v.s.v.

**Vinkeln $C$ är trubbig.** Då hamnar höjden utanför triangeln.

::: figur
<svg viewBox="6 16 258 162" width="302" height="190" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="Triangeln ABC med trubbig vinkel C. Höjden h från A hamnar utanför triangeln. Avståndet från C till höjdens fotpunkt är x."><polygon points="34.1,38.1 104,150 244,150" fill="none" stroke="#1f2530" stroke-width="1.8" stroke-linejoin="round"/><line x1="34.1" y1="38.1" x2="34.1" y2="150" stroke="#1f2530" stroke-width="1.5" stroke-dasharray="5 4"/><line x1="34.1" y1="150" x2="104" y2="150" stroke="#1f2530" stroke-width="1.5" stroke-dasharray="5 4"/><path d="M45.05065712121697 150 v-11 h-11" fill="none" stroke="#1f2530" stroke-width="1.3"/><path d="M126,150 A22,22 0 0 0 92.3,131.3" fill="none" stroke="#1f2530" stroke-width="1.4"/><text x="130" y="131" font-size="17" text-anchor="middle" fill="#1f2530"><tspan font-style="italic">C</tspan></text><text x="34.1" y="30.1" font-size="17" text-anchor="middle" fill="#1f2530"><tspan font-style="italic">A</tspan></text><text x="106" y="170" font-size="17" text-anchor="middle" fill="#1f2530"><tspan font-style="italic">C</tspan></text><text x="256" y="167" font-size="17" text-anchor="middle" fill="#1f2530"><tspan font-style="italic">B</tspan></text><text x="67" y="170" font-size="17" text-anchor="middle" fill="#1f2530"><tspan font-style="italic">x</tspan></text><text x="178" y="172" font-size="17" text-anchor="middle" fill="#1f2530"><tspan font-style="italic">a</tspan></text><text x="78" y="96" font-size="17" text-anchor="start" fill="#1f2530"><tspan font-style="italic">b</tspan></text><text x="143.3" y="92.1" font-size="17" text-anchor="start" fill="#1f2530"><tspan font-style="italic">c</tspan></text><text x="25.1" y="100" font-size="17" text-anchor="end" fill="#1f2530"><tspan font-style="italic">h</tspan></text></svg>
:::

Den stora rätvinkliga triangeln har nu kateterna $h$ och $a + x$. Samma uträkning som
ovan ger

$$
c^2 = a^2 + b^2 + 2ax \quad (3)
$$

I den lilla rätvinkliga triangeln är vinkeln vid $C$ lika med $180^\circ - C$.
Eftersom $\cos(180^\circ - C) = -\cos C$ är $x = -b\cos C$. Insättning i (3),
$c^2 = a^2 + b^2 + 2ax$, ger samma formel som förut.

**Vinkeln $C$ är rät.** Då är $\cos C = 0$, och formeln blir Pythagoras sats.

De två andra formlerna bevisas på samma sätt, med höjder från de andra hörnen.
:::
:::

Sidan som står ensam i vänstra ledet ligger mitt emot vinkeln i högra ledet. Vinkeln
ligger mellan de två andra sidorna.

Vinkeln avgör hur $c^2$ skiljer sig från $a^2 + b^2$:

- **Spetsig vinkel.** Cosinusvärdet är positivt, och $c^2$ är mindre än $a^2 + b^2$.
- **Rät vinkel.** Cosinusvärdet är $0$, och formeln är Pythagoras sats.
- **Trubbig vinkel.** Cosinusvärdet är negativt, och $c^2$ är större än $a^2 + b^2$.

## När går det att använda satsen?

Cosinussatsen passar när vi vet

- två sidor och vinkeln mellan dem,
- alla tre sidorna.

::: exempel "Exempel 1 — Bestäm en sida (Grund)"
hjälpmedel: räknare
**Bestäm sidan $c$ i triangeln. Avrunda till en decimal.**

::: figur
<svg viewBox="6 22 258 150" width="302" height="176" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="Triangeln ABC. Sidan BC är 19 centimeter, sidan AC är 17 centimeter och vinkeln C mellan dem är 34 grader. Sidan AB är c."><polygon points="84,45.4 30,150 239,150" fill="none" stroke="#1f2530" stroke-width="1.8" stroke-linejoin="round"/><path d="M210.8,131 A34,34 0 0 0 205,150" fill="none" stroke="#1f2530" stroke-width="1.4"/><text x="182" y="141" font-size="17" text-anchor="middle" fill="#1f2530">34°</text><text x="84" y="37.4" font-size="17" text-anchor="middle" fill="#1f2530"><tspan font-style="italic">A</tspan></text><text x="18" y="167" font-size="17" text-anchor="middle" fill="#1f2530"><tspan font-style="italic">B</tspan></text><text x="251" y="167" font-size="17" text-anchor="middle" fill="#1f2530"><tspan font-style="italic">C</tspan></text><text x="134" y="170" font-size="17" text-anchor="middle" fill="#1f2530">19 cm</text><text x="167.1" y="95.4" font-size="17" text-anchor="start" fill="#1f2530">17 cm</text><text x="49" y="99.6" font-size="17" text-anchor="end" fill="#1f2530"><tspan font-style="italic">c</tspan></text></svg>
:::

::: handskrift
typ: cosinussatsensida
:::

::: textlosning
Vinkeln $C = 34^\circ$ ligger mellan de två kända sidorna. Sidan $c$ ligger mitt emot
vinkeln.

$$
c^2 = a^2 + b^2 - 2ab\cos C
$$

$$
c^2 = 19^2 + 17^2 - 2 \cdot 19 \cdot 17 \cdot \cos 34^\circ
$$

$$
c^2 = 114{,}441\ldots
$$

En sida är en längd, så bara den positiva roten gäller.

$$
c = \sqrt{114{,}441\ldots} = 10{,}697\ldots \approx 10{,}7
$$

Rimligt: vinkeln är liten, så sidan mitt emot ska vara kortare än de andra två.

**Svar:** Cirka $10{,}7\ \mathrm{cm}$
:::
:::

Det är säkrast att skriva in hela högra ledet på räknaren på en gång. Räknar man för
hand gäller prioriteringsreglerna: multiplikationen med $\cos 34^\circ$ görs före
subtraktionen.

::: exempel "Exempel 2 — Bestäm alla vinklar (Mellan)"
hjälpmedel: räknare
**Bestäm vinklarna i triangeln. Avrunda till en decimal.**

::: figur
<svg viewBox="14 34 214 130" width="246" height="150" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="Triangeln ABC. Sidan BC är 5 meter, sidan AC är 7 meter och sidan AB är 3,5 meter."><polygon points="56.6,57.6 86,140 211,140" fill="none" stroke="#1f2530" stroke-width="1.8" stroke-linejoin="round"/><text x="54.6" y="49.6" font-size="17" text-anchor="middle" fill="#1f2530"><tspan font-style="italic">A</tspan></text><text x="74" y="157" font-size="17" text-anchor="middle" fill="#1f2530"><tspan font-style="italic">B</tspan></text><text x="222" y="157" font-size="17" text-anchor="middle" fill="#1f2530"><tspan font-style="italic">C</tspan></text><text x="148" y="161" font-size="17" text-anchor="middle" fill="#1f2530">5 m</text><text x="138.1" y="96.8" font-size="17" text-anchor="start" fill="#1f2530">7 m</text><text x="62.3" y="104" font-size="17" text-anchor="end" fill="#1f2530">3,5 m</text></svg>
:::

::: handskrift
typ: cosinussatsenvinklar
:::

::: textlosning
Alla tre sidorna är kända. Vi börjar med vinkeln $A$. Den ligger mitt emot sidan
$a = 5\ \mathrm{m}$.

$$
a^2 = b^2 + c^2 - 2bc\cos A
$$

$$
5^2 = 7^2 + 3{,}5^2 - 2 \cdot 7 \cdot 3{,}5 \cdot \cos A
$$

$$
25 = 61{,}25 - 49\cos A
$$

$$
25 \mathbin{\boldsymbol{-}} \boldsymbol{61{,}25} = 61{,}25 - 49\cos A \mathbin{\boldsymbol{-}} \boldsymbol{61{,}25}
$$

$$
-36{,}25 = -49\cos A
$$

$$
\frac{-36{,}25}{\boldsymbol{-49}} = \frac{-49\cos A}{\boldsymbol{-49}}
$$

$$
\cos A = 0{,}739\ldots
$$

$$
A = \cos^{-1}(0{,}739\ldots) = 42{,}285\ldots^\circ \approx 42{,}3^\circ
$$

Vinkeln $B$ ligger mitt emot sidan $b = 7\ \mathrm{m}$.

$$
b^2 = a^2 + c^2 - 2ac\cos B
$$

$$
7^2 = 5^2 + 3{,}5^2 - 2 \cdot 5 \cdot 3{,}5 \cdot \cos B
$$

$$
49 = 37{,}25 - 35\cos B
$$

$$
49 \mathbin{\boldsymbol{-}} \boldsymbol{37{,}25} = 37{,}25 - 35\cos B \mathbin{\boldsymbol{-}} \boldsymbol{37{,}25}
$$

$$
11{,}75 = -35\cos B
$$

$$
\frac{11{,}75}{\boldsymbol{-35}} = \frac{-35\cos B}{\boldsymbol{-35}}
$$

$$
\cos B = -0{,}335\ldots
$$

$$
B = \cos^{-1}(-0{,}335\ldots) = 109{,}615\ldots^\circ \approx 109{,}6^\circ
$$

Cosinusvärdet är negativt, så vinkeln är trubbig. Det stämmer med figuren.

Den tredje vinkeln får vi med vinkelsumman.

$$
C = 180^\circ - 42{,}285\ldots^\circ - 109{,}615\ldots^\circ = 28{,}098\ldots^\circ \approx 28{,}1^\circ
$$

**Svar:** $A \approx 42{,}3^\circ$, $B \approx 109{,}6^\circ$ och
$C \approx 28{,}1^\circ$
:::
:::

## Cosinussatsen ger bara en vinkel

I exempel 2 kunde vi ha bestämt vinkeln $B$ med sinussatsen när vi visste vinkeln $A$.
Då hade vi fått $\sin B = 0{,}941\ldots$, som ger två vinklar: cirka $70{,}4^\circ$ och
cirka $109{,}6^\circ$. Båda går ihop med vinkelsumman, så vi hade behövt undersöka
triangeln mer för att veta vilken som är rätt.

Cosinussatsen har inte det problemet. Mellan $0^\circ$ och $180^\circ$ har varje vinkel
sitt eget cosinusvärde. Är värdet positivt är vinkeln spetsig, och är det negativt är
vinkeln trubbig. Känner vi till alla tre sidorna är cosinussatsen därför säkrast.

::: sammanfattning "Sammanfattning"

::: sampunkt "Cosinussatsen"
- $c^2 = a^2 + b^2 - 2ab\cos C$
- Vinkeln ligger **mellan** $a$ och $b$, och $c$ ligger mitt emot.

::: figur
<svg viewBox="4 2 176 112" width="238" height="151" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="Triangeln ABC med vinkeln C mellan sidorna a och b och sidan c mitt emot."><line x1="20" y1="92" x2="160" y2="92" stroke="#2563c9" stroke-width="2.6"/><line x1="20" y1="92" x2="79.1" y2="21.5" stroke="#2f6b34" stroke-width="2.6"/><line x1="79.1" y1="21.5" x2="160" y2="92" stroke="#c8324a" stroke-width="2.6"/><path d="M40,92 A20,20 0 0 0 32.9,76.7" fill="none" stroke="#c8324a" stroke-width="2"/><text x="50" y="84" font-size="15" text-anchor="middle" fill="#c8324a"><tspan font-style="italic">C</tspan></text><text x="90" y="108" font-size="15" text-anchor="middle" fill="#2563c9"><tspan font-style="italic">a</tspan></text><text x="44.2" y="58.3" font-size="15" text-anchor="end" fill="#2f6b34"><tspan font-style="italic">b</tspan></text><text x="124.2" y="57.5" font-size="15" text-anchor="start" fill="#c8324a"><tspan font-style="italic">c</tspan></text></svg>
:::
:::

::: sampunkt "När den går att använda"
- Två sidor och vinkeln mellan dem är kända.
- Alla tre sidorna är kända.
- Är vinkeln $90^\circ$ blir formeln Pythagoras sats.
:::

::: sampunkt "Bestämma en sida"
- Sätt in de två sidorna och vinkeln. Räkna ut $c^2$.
- Dra roten ur. Bara den positiva roten gäller.
:::

::: sampunkt "Bestämma en vinkel"
- Sätt in de tre sidorna och lös ut $\cos C$.
- Vinkeln är $\cos^{-1}$ av värdet. Det finns bara **en**.
- Är värdet negativt är vinkeln trubbig.
:::

:::
