---
id: ma3c-6.6
title: Sinussatsen
course: Matematik fortsättning nivå 1c
chapter: Trigonometri och triangelsatserna
chapterNumber: 6
section: '6.6'
---

# Sinussatsen

I en rätvinklig triangel kan vi bestämma sidor och vinklar med sinus, cosinus
och tangens. De flesta trianglar har ingen rät vinkel. Då kan vi ofta använda
**sinussatsen**.

## Sidan och vinkeln mitt emot

Varje sida i en triangel har en **motstående vinkel**. Det är vinkeln mitt emot
sidan. I triangeln $ABC$ är vinkeln $A$ motstående till sidan $a$, vinkeln $B$ till
sidan $b$ och vinkeln $C$ till sidan $c$.

::: figur
<svg viewBox="8 -14 254 198" width="297" height="232" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="Triangeln ABC. Sidan a och vinkeln A mitt emot den är blå. Sidan b och vinkeln B mitt emot den är röda. Sidan c och vinkeln C mitt emot den är gröna."><line x1="34" y1="156" x2="234" y2="156" stroke="#2563c9" stroke-width="3"/><line x1="108.3" y1="16.3" x2="234" y2="156" stroke="#c8324a" stroke-width="3"/><line x1="34" y1="156" x2="108.3" y2="16.3" stroke="#2f6b34" stroke-width="3"/><path d="M96,39.3 A26,26 0 0 0 125.7,35.7" fill="none" stroke="#2563c9" stroke-width="2.4"/><path d="M62,156 A28,28 0 0 0 47.1,131.3" fill="none" stroke="#c8324a" stroke-width="2.4"/><path d="M213.9,133.7 A30,30 0 0 0 204,156" fill="none" stroke="#2f6b34" stroke-width="2.4"/><text x="108.3" y="7.3" font-size="17" text-anchor="middle" fill="#2563c9"><tspan font-style="italic">A</tspan></text><text x="22" y="173" font-size="17" text-anchor="middle" fill="#c8324a"><tspan font-style="italic">B</tspan></text><text x="246" y="173" font-size="17" text-anchor="middle" fill="#2f6b34"><tspan font-style="italic">C</tspan></text><text x="134" y="178" font-size="17" text-anchor="middle" fill="#2563c9"><tspan font-style="italic">a</tspan></text><text x="177.8" y="86.2" font-size="17" text-anchor="start" fill="#c8324a"><tspan font-style="italic">b</tspan></text><text x="63.2" y="87.9" font-size="17" text-anchor="end" fill="#2f6b34"><tspan font-style="italic">c</tspan></text></svg>

Varje sida har samma färg som sin motstående vinkel.
:::

Den längsta sidan ligger alltid mitt emot den största vinkeln, och den kortaste
sidan mitt emot den minsta. Sinussatsen visar exakt hur sidorna och vinklarna hör
ihop.

::: formel "Sinussatsen"
I triangeln $ABC$ är

$$
\frac{a}{\sin A} = \frac{b}{\sin B} = \frac{c}{\sin C}
$$

Sambandet gäller också upp och ned:

$$
\frac{\sin A}{a} = \frac{\sin B}{b} = \frac{\sin C}{c}
$$

::: härledning "Bevis — Sinussatsen"
Areasatsen ger triangelns area på tre sätt. Arean är densamma, så de tre uttrycken
är lika.

$$
\frac{bc\sin A}{2} = \frac{ac\sin B}{2} = \frac{ab\sin C}{2}
$$

Vi multiplicerar alla led med $2$.

$$
bc\sin A = ac\sin B = ab\sin C
$$

Sedan dividerar vi alla led med $abc$.

$$
\frac{bc\sin A}{abc} = \frac{ac\sin B}{abc} = \frac{ab\sin C}{abc}
$$

I det första ledet förkortar vi med $bc$, i det andra med $ac$ och i det tredje med
$ab$.

$$
\frac{\sin A}{a} = \frac{\sin B}{b} = \frac{\sin C}{c}
$$

v.s.v.

Är kvoterna lika är de också lika upp och ned. Det ger den andra formen.
:::
:::

I en uträkning använder vi bara två av de tre kvoterna. Det som söks ska stå i
täljaren, så att ekvationen blir enkel att lösa. Söker vi en sida väljer vi formen
med sidorna i täljaren. Söker vi en vinkel väljer vi formen med sinusvärdena i
täljaren.

## När går det att använda satsen?

Vi behöver känna till en sida **och** dess motstående vinkel. Dessutom behöver vi en
sida eller en vinkel till. Det stämmer när vi vet

- en sida och två vinklar (den tredje vinkeln ges av vinkelsumman $180^\circ$),
- två sidor och vinkeln mitt emot en av dem.

::: exempel "Exempel 1 — Bestäm en sida (Grund)"
hjälpmedel: räknare
**Bestäm sidan $a$ i triangeln. Avrunda till en decimal.**

::: figur
<svg viewBox="6 8 266 164" width="311" height="192" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="Triangeln ABC. Vinkeln B är 30 grader, vinkeln C är 70 grader och sidan AC, mitt emot vinkeln B, är 24 centimeter. Sidan BC är a."><polygon points="215.5,38.9 30,146 254.5,146" fill="none" stroke="#1f2530" stroke-width="1.8" stroke-linejoin="round"/><path d="M60,146 A30,30 0 0 0 56,131" fill="none" stroke="#1f2530" stroke-width="1.4"/><path d="M247.7,127.2 A20,20 0 0 0 234.5,146" fill="none" stroke="#1f2530" stroke-width="1.4"/><text x="80" y="140" font-size="17" text-anchor="middle" fill="#1f2530">30°</text><text x="218" y="136" font-size="17" text-anchor="middle" fill="#1f2530">70°</text><text x="221" y="96" font-size="17" text-anchor="end" fill="#1f2530">24 cm</text><text x="215.5" y="29.9" font-size="17" text-anchor="middle" fill="#1f2530"><tspan font-style="italic">A</tspan></text><text x="18" y="162" font-size="17" text-anchor="middle" fill="#1f2530"><tspan font-style="italic">B</tspan></text><text x="265.5" y="162" font-size="17" text-anchor="middle" fill="#1f2530"><tspan font-style="italic">C</tspan></text><text x="142.3" y="166" font-size="17" text-anchor="middle" fill="#1f2530"><tspan font-style="italic">a</tspan></text></svg>
:::

::: handskrift
typ: sinussatsensida
:::

::: textlosning
Sidan $a$ ligger mitt emot vinkeln $A$. Den får vi med vinkelsumman.

$$
A = 180^\circ - 30^\circ - 70^\circ = 80^\circ
$$

Sidan $b = 24\ \mathrm{cm}$ ligger mitt emot vinkeln $B = 30^\circ$. Vi söker en sida
och har därför sidorna i täljaren.

$$
\frac{a}{\sin A} = \frac{b}{\sin B}
$$

$$
\frac{a}{\sin 80^\circ} = \frac{24}{\sin 30^\circ}
$$

$$
\frac{a}{\sin 80^\circ} \cdot \boldsymbol{\sin 80^\circ} = \frac{24}{\sin 30^\circ} \cdot \boldsymbol{\sin 80^\circ}
$$

$$
a = \frac{24 \cdot \sin 80^\circ}{\sin 30^\circ} = 47{,}270\ldots \approx 47{,}3
$$

Rimligt: $a$ ligger mitt emot den största vinkeln och ska vara den längsta sidan.

**Svar:** Cirka $47{,}3\ \mathrm{cm}$
:::
:::

::: exempel "Exempel 2 — Bestäm en vinkel (Mellan)"
hjälpmedel: räknare
**Bestäm vinkeln $A$ i triangeln. Avrunda till en decimal.**

::: figur
<svg viewBox="6 -8 236 192" width="283" height="230" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="Triangeln ABC. Sidan BC är 7 centimeter, sidan AC är 10 centimeter och vinkeln B är 40 grader. Vinkeln A, mitt emot sidan BC, söks."><polygon points="194.2,20.2 30,158 135,158" fill="none" stroke="#1f2530" stroke-width="1.8" stroke-linejoin="round"/><path d="M58,158 A28,28 0 0 0 51.4,140" fill="none" stroke="#1f2530" stroke-width="1.4"/><text x="77" y="149" font-size="17" text-anchor="middle" fill="#1f2530">40°</text><text x="82" y="178" font-size="17" text-anchor="middle" fill="#1f2530">7 cm</text><text x="173.6" y="100" font-size="17" text-anchor="start" fill="#1f2530">10 cm</text><text x="196.2" y="13.2" font-size="17" text-anchor="middle" fill="#1f2530"><tspan font-style="italic">A</tspan></text><text x="18" y="174" font-size="17" text-anchor="middle" fill="#1f2530"><tspan font-style="italic">B</tspan></text><text x="145" y="174" font-size="17" text-anchor="middle" fill="#1f2530"><tspan font-style="italic">C</tspan></text></svg>
:::

::: handskrift
typ: sinussatsenvinkel
:::

::: textlosning
Vinkeln $A$ ligger mitt emot sidan $a = 7\ \mathrm{cm}$. Vinkeln $B = 40^\circ$ ligger
mitt emot sidan $b = 10\ \mathrm{cm}$. Vi söker en vinkel och har därför sinusvärdena
i täljaren.

$$
\frac{\sin A}{a} = \frac{\sin B}{b}
$$

$$
\frac{\sin A}{7} = \frac{\sin 40^\circ}{10}
$$

$$
\frac{\sin A}{7} \cdot \boldsymbol{7} = \frac{\sin 40^\circ}{10} \cdot \boldsymbol{7}
$$

$$
\sin A = \frac{7 \cdot \sin 40^\circ}{10} = 0{,}449\ldots
$$

Räknaren ger den spetsiga vinkeln.

$$
A_1 = \sin^{-1}(0{,}449\ldots) = 26{,}740\ldots^\circ \approx 26{,}7^\circ
$$

En trubbig vinkel kan ha samma sinusvärde.

$$
A_2 = 180^\circ - 26{,}740\ldots^\circ = 153{,}259\ldots^\circ \approx 153{,}3^\circ
$$

Vi prövar båda med vinkelsumman. Vinkeln $B$ är $40^\circ$.

- $40^\circ + 26{,}7^\circ = 66{,}7^\circ$, som är mindre än $180^\circ$. Det går bra.
- $40^\circ + 153{,}3^\circ = 193{,}3^\circ$, som är mer än $180^\circ$. Den vinkeln är
  omöjlig.

**Svar:** Cirka $26{,}7^\circ$
:::
:::

## En eller två trianglar

När vi känner till två sidor och vinkeln mitt emot en av dem är triangeln inte alltid
bestämd. I figuren ligger vinkeln $B$ och sidan $a$ fast. Sidan $b$ går från hörnet
$C$ och ska nå ned till den vågräta linjen.

::: figur
<svg viewBox="6 8 276 176" width="323" height="206" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="Vinkeln B och sidan a ligger fast. Sidan b går från hörnet C och når den vågräta linjen från B i två punkter, A₁ och A₂. Båda ger en triangel."><line x1="30" y1="150" x2="276" y2="150" stroke="#1f2530" stroke-width="1.8"/><line x1="30" y1="150" x2="179.7" y2="33" stroke="#2563c9" stroke-width="3"/><path d="M106.5,150 A138,138 0 0 0 252.9,150" fill="none" stroke="#8a8f98" stroke-width="1.6" stroke-dasharray="5 4"/><line x1="179.7" y1="33" x2="252.9" y2="150" stroke="#c8324a" stroke-width="3"/><line x1="179.7" y1="33" x2="106.5" y2="150" stroke="#c8324a" stroke-width="3"/><path d="M60,150 A30,30 0 0 0 53.6,131.5" fill="none" stroke="#1f2530" stroke-width="1.6"/><text x="18" y="167" font-size="17" text-anchor="middle" fill="#1f2530"><tspan font-style="italic">B</tspan></text><text x="179.7" y="24" font-size="17" text-anchor="middle" fill="#1f2530"><tspan font-style="italic">C</tspan></text><text x="256.9" y="172" font-size="17" text-anchor="middle" fill="#1f2530"><tspan font-style="italic">A</tspan>₁</text><text x="100.5" y="172" font-size="17" text-anchor="middle" fill="#1f2530"><tspan font-style="italic">A</tspan>₂</text><text x="99.3" y="90.4" font-size="17" text-anchor="end" fill="#2563c9"><tspan font-style="italic">a</tspan></text><text x="224" y="92.7" font-size="17" text-anchor="start" fill="#c8324a"><tspan font-style="italic">b</tspan></text><text x="128.3" y="102.9" font-size="17" text-anchor="end" fill="#c8324a"><tspan font-style="italic">b</tspan></text></svg>

Sidan $b$ når linjen i två punkter. Trianglarna $A_1BC$ och $A_2BC$ har samma vinkel $B$
och samma sidor $a$ och $b$.
:::

När vinkeln $B$ är spetsig beror antalet trianglar på hur lång sidan $b$ är:

- **För kort.** Sidan når inte ned till linjen. Det finns ingen triangel.
- **Precis så lång som avståndet till linjen.** Det finns en triangel, och den är
  rätvinklig.
- **Längre än avståndet, men kortare än $a$.** Det finns två trianglar.
- **Minst lika lång som $a$.** Det finns en triangel. Den andra punkten hamnar i $B$
  eller på andra sidan om $B$.

Är vinkeln $B$ rät eller trubbig finns det högst en triangel, eftersom en triangel inte kan ha två
sådana vinklar.

Du behöver inte kunna listan utantill. Uträkningen visar vilket fall det är. Beräkna
båda vinklarna, som i exempel 2, och pröva dem med vinkelsumman. Når sidan inte ned blir
sinusvärdet större än $1$, och då saknar ekvationen lösning.

::: exempel "Exempel 3 — När det finns två trianglar (Mellan)"
hjälpmedel: räknare
**I triangeln $ABC$ är vinkeln $B = 40^\circ$, sidan $a = 10\ \mathrm{cm}$ och sidan
$b = 7\ \mathrm{cm}$. Bestäm vinkeln $A$. Avrunda till en decimal.**

::: handskrift
typ: sinussatsentva
:::

::: textlosning
Vi söker en vinkel och har därför sinusvärdena i täljaren.

$$
\frac{\sin A}{a} = \frac{\sin B}{b}
$$

$$
\frac{\sin A}{10} = \frac{\sin 40^\circ}{7}
$$

$$
\frac{\sin A}{10} \cdot \boldsymbol{10} = \frac{\sin 40^\circ}{7} \cdot \boldsymbol{10}
$$

$$
\sin A = \frac{10 \cdot \sin 40^\circ}{7} = 0{,}918\ldots
$$

$$
A_1 = \sin^{-1}(0{,}918\ldots) = 66{,}674\ldots^\circ \approx 66{,}7^\circ
$$

$$
A_2 = 180^\circ - 66{,}674\ldots^\circ = 113{,}325\ldots^\circ \approx 113{,}3^\circ
$$

Vi prövar båda med vinkelsumman. Vinkeln $B$ är $40^\circ$.

- $40^\circ + 66{,}7^\circ = 106{,}7^\circ$, som är mindre än $180^\circ$.
- $40^\circ + 113{,}3^\circ = 153{,}3^\circ$, som också är mindre än $180^\circ$.

Båda vinklarna går bra, så det finns två trianglar.

::: figur
<svg viewBox="2 4 224 260" width="280" height="325" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="Två trianglar som båda har vinkeln B lika med 40 grader, sidan a lika med 10 centimeter och sidan b lika med 7 centimeter. I den övre är vinkeln A 66,7 grader, i den undre är den 113,3 grader."><polygon points="24,106 159.6,106 123.6,22.4" fill="none" stroke="#1f2530" stroke-width="1.8" stroke-linejoin="round"/><path d="M44,106 A20,20 0 0 0 39.3,93.1" fill="none" stroke="#1f2530" stroke-width="1.4"/><path d="M151.7,87.6 A20,20 0 0 0 139.6,106" fill="none" stroke="#1f2530" stroke-width="1.4"/><text x="123.6" y="15.4" font-size="15" text-anchor="middle" fill="#1f2530"><tspan font-style="italic">C</tspan></text><text x="13" y="121" font-size="15" text-anchor="middle" fill="#1f2530"><tspan font-style="italic">B</tspan></text><text x="147.6" y="126" font-size="15" text-anchor="start" fill="#1f2530"><tspan font-style="italic">A</tspan> = 66,7°</text><text x="66" y="56" font-size="15" text-anchor="end" fill="#1f2530">10 cm</text><text x="150.6" y="68" font-size="15" text-anchor="start" fill="#1f2530">7 cm</text><polygon points="24,238 87.6,238 123.6,154.4" fill="none" stroke="#1f2530" stroke-width="1.8" stroke-linejoin="round"/><path d="M44,238 A20,20 0 0 0 39.3,225.1" fill="none" stroke="#1f2530" stroke-width="1.4"/><path d="M92.7,226.1 A13,13 0 0 0 74.6,238" fill="none" stroke="#1f2530" stroke-width="1.4"/><text x="123.6" y="147.4" font-size="15" text-anchor="middle" fill="#1f2530"><tspan font-style="italic">C</tspan></text><text x="13" y="253" font-size="15" text-anchor="middle" fill="#1f2530"><tspan font-style="italic">B</tspan></text><text x="75.6" y="258" font-size="15" text-anchor="start" fill="#1f2530"><tspan font-style="italic">A</tspan> = 113,3°</text><text x="66" y="188" font-size="15" text-anchor="end" fill="#1f2530">10 cm</text><text x="114.6" y="200" font-size="15" text-anchor="start" fill="#1f2530">7 cm</text></svg>
:::

**Svar:** Cirka $66{,}7^\circ$ eller cirka $113{,}3^\circ$
:::
:::

::: sammanfattning "Sammanfattning"

::: sampunkt "Sinussatsen"
- $\dfrac{a}{\sin A} = \dfrac{b}{\sin B} = \dfrac{c}{\sin C}$, också upp och ned.
- Varje sida hör ihop med vinkeln mitt emot.

::: figur
<svg viewBox="4 2 176 116" width="238" height="157" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="Triangeln ABC. Sidan a och vinkeln A mitt emot den är blå, sidan b och vinkeln B är röda, sidan c och vinkeln C är gröna."><line x1="20" y1="96" x2="160" y2="96" stroke="#2563c9" stroke-width="2.6"/><line x1="80.1" y1="38" x2="160" y2="96" stroke="#c8324a" stroke-width="2.6"/><line x1="20" y1="96" x2="80.1" y2="38" stroke="#2f6b34" stroke-width="2.6"/><path d="M67.2,50.5 A18,18 0 0 0 94.7,48.5" fill="none" stroke="#2563c9" stroke-width="2"/><path d="M40,96 A20,20 0 0 0 34.4,82.1" fill="none" stroke="#c8324a" stroke-width="2"/><path d="M142.2,83.1 A22,22 0 0 0 138,96" fill="none" stroke="#2f6b34" stroke-width="2"/><text x="80.1" y="33" font-size="15" text-anchor="middle" fill="#2563c9"><tspan font-style="italic">A</tspan></text><text x="11" y="111" font-size="15" text-anchor="middle" fill="#c8324a"><tspan font-style="italic">B</tspan></text><text x="170" y="111" font-size="15" text-anchor="middle" fill="#2f6b34"><tspan font-style="italic">C</tspan></text><text x="90" y="112" font-size="15" text-anchor="middle" fill="#2563c9"><tspan font-style="italic">a</tspan></text><text x="124.2" y="67.3" font-size="15" text-anchor="start" fill="#c8324a"><tspan font-style="italic">b</tspan></text><text x="45.2" y="67.9" font-size="15" text-anchor="end" fill="#2f6b34"><tspan font-style="italic">c</tspan></text></svg>
:::
:::

::: sampunkt "När den går att använda"
- En sida och två vinklar är kända.
- Två sidor och vinkeln mitt emot en av dem är kända.
- Den tredje vinkeln ges av vinkelsumman $180^\circ$.
- Det som söks ska stå i **täljaren**.
:::

::: sampunkt "Bestämma en vinkel"
- Lös ut $\sin A$. Räknaren ger den spetsiga vinkeln $A_1$.
- Den trubbiga vinkeln $A_2 = 180^\circ - A_1$ har samma sinusvärde.
- Pröva båda. Summan av $A$ och den kända vinkeln ska vara mindre än $180^\circ$.
:::

::: sampunkt "Hur många trianglar?"
- Går båda vinklarna bra finns det **två** trianglar.
- Går bara den ena bra finns det **en**.
- Är sinusvärdet större än $1$ finns det **ingen**.
:::

:::
