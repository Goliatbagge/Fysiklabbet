---
id: ma1c-4.3
title: Från ekvation till graf
course: Matematik nivå 1c
chapter: Räta linjer och funktioner
chapterNumber: 4
section: '4.3'
---

# Från ekvation till graf

I de förra avsnitten beskrev vi samband med en formel, en värdetabell och en
graf. Senare i kursen ritar vi oftast grafer med digitala hjälpmedel, till
exempel GeoGebra. För att förstå vad de gör ska vi nu rita en graf för hand,
direkt ur ekvationen.

::: exempel "Exempel 1: Rita grafen för hand (Grund)"
hjälpmedel: utan
**Rita grafen till ekvationen $y = -2x + 3$.**

::: handskrift
typ: ritagraf
:::

::: textlosning
Vi gör en värdetabell med heltal från $x = -3$ till $x = 3$. Exakt vilka
*x*-värden vi väljer är inte så noga, men en bra tumregel är att ta 0 och
några negativa och positiva tal nära 0:

| $x$ | Beräkning | $y$ |
| --- | --- | --- |
| −3 | $-2 \cdot (-3) + 3$ $= 6 + 3$ | 9 |
| −2 | $-2 \cdot (-2) + 3$ $= 4 + 3$ | 7 |
| −1 | $-2 \cdot (-1) + 3$ $= 2 + 3$ | 5 |
| 0 | $-2 \cdot 0 + 3$ $= 0 + 3$ | 3 |
| 1 | $-2 \cdot 1 + 3$ $= -2 + 3$ | 1 |
| 2 | $-2 \cdot 2 + 3$ $= -4 + 3$ | −1 |
| 3 | $-2 \cdot 3 + 3$ $= -6 + 3$ | −3 |

Varje rad i värdetabellen motsvarar en punkt. Första raden säger att $y = 9$
när $x = -3$, och det ger punkten $(-3, 9)$. På samma sätt ger de andra raderna
punkterna $(-2, 7)$, $(-1, 5)$, $(0, 3)$, $(1, 1)$, $(2, -1)$ och $(3, -3)$.

Vi prickar in punkterna i ett koordinatsystem. För att alla ska få plats måste
*x*-axeln räcka från det minsta till det största *x*-värdet, alltså från −3
till 3, och *y*-axeln från det minsta till det största *y*-värdet, från −3
till 9:

::: figur
<svg viewBox="-8 -21 188.4 322.4" width="224" height="383" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="Ett koordinatsystem med de sju punkterna från värdetabellen inprickade, från minus 3 komma 9 ned till 3 komma minus 3."><line x1="9.2" y1="0" x2="9.2" y2="294.4" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="32.2" y1="0" x2="32.2" y2="294.4" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="55.2" y1="0" x2="55.2" y2="294.4" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="78.2" y1="0" x2="78.2" y2="294.4" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="101.2" y1="0" x2="101.2" y2="294.4" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="124.2" y1="0" x2="124.2" y2="294.4" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="147.2" y1="0" x2="147.2" y2="294.4" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0" y1="285.2" x2="156.4" y2="285.2" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0" y1="262.2" x2="156.4" y2="262.2" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0" y1="239.2" x2="156.4" y2="239.2" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0" y1="216.2" x2="156.4" y2="216.2" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0" y1="193.2" x2="156.4" y2="193.2" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0" y1="170.2" x2="156.4" y2="170.2" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0" y1="147.2" x2="156.4" y2="147.2" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0" y1="124.2" x2="156.4" y2="124.2" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0" y1="101.2" x2="156.4" y2="101.2" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0" y1="78.2" x2="156.4" y2="78.2" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0" y1="55.2" x2="156.4" y2="55.2" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0" y1="32.2" x2="156.4" y2="32.2" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0" y1="9.2" x2="156.4" y2="9.2" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0" y1="216.2" x2="168.4" y2="216.2" stroke="#1f2530" stroke-width="1.6"/><polygon points="177.4,216.2 167.4,211.7 167.4,220.7" fill="#1f2530"/><line x1="78.2" y1="294.4" x2="78.2" y2="-8" stroke="#1f2530" stroke-width="1.6"/><polygon points="78.2,-17 73.7,-7 82.7,-7" fill="#1f2530"/><text x="175.4" y="236.2" font-size="16" text-anchor="end" fill="#1f2530"><tspan font-style="italic">x</tspan></text><text x="87.2" y="-6" font-size="16" fill="#1f2530"><tspan font-style="italic">y</tspan></text><text x="9.2" y="234.2" font-size="14" text-anchor="middle" fill="#1f2530">−3</text><text x="32.2" y="234.2" font-size="14" text-anchor="middle" fill="#1f2530">−2</text><text x="55.2" y="234.2" font-size="14" text-anchor="middle" fill="#1f2530">−1</text><text x="101.2" y="234.2" font-size="14" text-anchor="middle" fill="#1f2530">1</text><text x="147.2" y="234.2" font-size="14" text-anchor="middle" fill="#1f2530">3</text><text x="72.2" y="266.8666666666667" font-size="14" text-anchor="end" fill="#1f2530">−2</text><text x="72.2" y="174.86666666666665" font-size="14" text-anchor="end" fill="#1f2530">2</text><text x="72.2" y="82.86666666666667" font-size="14" text-anchor="end" fill="#1f2530">6</text><text x="72.2" y="36.86666666666667" font-size="14" text-anchor="end" fill="#1f2530">8</text><circle cx="9.2" cy="9.2" r="3.6" fill="#1f2530"/><circle cx="32.2" cy="55.2" r="3.6" fill="#1f2530"/><circle cx="55.2" cy="101.2" r="3.6" fill="#1f2530"/><circle cx="78.2" cy="147.2" r="3.6" fill="#1f2530"/><circle cx="101.2" cy="193.2" r="3.6" fill="#1f2530"/><circle cx="124.2" cy="239.2" r="3.6" fill="#1f2530"/><circle cx="147.2" cy="285.2" r="3.6" fill="#1f2530"/></svg>
:::

Punkterna ligger på en rät linje. Vi drar linjen med linjal och får grafen:

::: figur
<svg viewBox="-8 -21 188.4 322.4" width="224" height="383" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="Samma koordinatsystem med en rät linje genom punkterna: grafen till y lika med minus 2 x plus 3."><line x1="9.2" y1="0" x2="9.2" y2="294.4" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="32.2" y1="0" x2="32.2" y2="294.4" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="55.2" y1="0" x2="55.2" y2="294.4" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="78.2" y1="0" x2="78.2" y2="294.4" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="101.2" y1="0" x2="101.2" y2="294.4" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="124.2" y1="0" x2="124.2" y2="294.4" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="147.2" y1="0" x2="147.2" y2="294.4" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0" y1="285.2" x2="156.4" y2="285.2" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0" y1="262.2" x2="156.4" y2="262.2" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0" y1="239.2" x2="156.4" y2="239.2" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0" y1="216.2" x2="156.4" y2="216.2" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0" y1="193.2" x2="156.4" y2="193.2" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0" y1="170.2" x2="156.4" y2="170.2" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0" y1="147.2" x2="156.4" y2="147.2" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0" y1="124.2" x2="156.4" y2="124.2" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0" y1="101.2" x2="156.4" y2="101.2" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0" y1="78.2" x2="156.4" y2="78.2" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0" y1="55.2" x2="156.4" y2="55.2" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0" y1="32.2" x2="156.4" y2="32.2" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0" y1="9.2" x2="156.4" y2="9.2" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0" y1="216.2" x2="168.4" y2="216.2" stroke="#1f2530" stroke-width="1.6"/><polygon points="177.4,216.2 167.4,211.7 167.4,220.7" fill="#1f2530"/><line x1="78.2" y1="294.4" x2="78.2" y2="-8" stroke="#1f2530" stroke-width="1.6"/><polygon points="78.2,-17 73.7,-7 82.7,-7" fill="#1f2530"/><text x="175.4" y="236.2" font-size="16" text-anchor="end" fill="#1f2530"><tspan font-style="italic">x</tspan></text><text x="87.2" y="-6" font-size="16" fill="#1f2530"><tspan font-style="italic">y</tspan></text><text x="9.2" y="234.2" font-size="14" text-anchor="middle" fill="#1f2530">−3</text><text x="32.2" y="234.2" font-size="14" text-anchor="middle" fill="#1f2530">−2</text><text x="55.2" y="234.2" font-size="14" text-anchor="middle" fill="#1f2530">−1</text><text x="101.2" y="234.2" font-size="14" text-anchor="middle" fill="#1f2530">1</text><text x="147.2" y="234.2" font-size="14" text-anchor="middle" fill="#1f2530">3</text><text x="72.2" y="266.8666666666667" font-size="14" text-anchor="end" fill="#1f2530">−2</text><text x="72.2" y="174.86666666666665" font-size="14" text-anchor="end" fill="#1f2530">2</text><text x="72.2" y="82.86666666666667" font-size="14" text-anchor="end" fill="#1f2530">6</text><text x="72.2" y="36.86666666666667" font-size="14" text-anchor="end" fill="#1f2530">8</text><line x1="4.6" y1="0" x2="151.8" y2="294.4" stroke="#2563c9" stroke-width="2" /><circle cx="9.2" cy="9.2" r="3.6" fill="#1f2530"/><circle cx="32.2" cy="55.2" r="3.6" fill="#1f2530"/><circle cx="55.2" cy="101.2" r="3.6" fill="#1f2530"/><circle cx="78.2" cy="147.2" r="3.6" fill="#1f2530"/><circle cx="101.2" cy="193.2" r="3.6" fill="#1f2530"/><circle cx="124.2" cy="239.2" r="3.6" fill="#1f2530"/><circle cx="147.2" cy="285.2" r="3.6" fill="#1f2530"/></svg>

Grafen till $y = -2x + 3$ är en rät linje som lutar nedåt.
:::
:::
:::

Grafen till en ekvation på formen $y = kx + m$ är alltid en rät linje. Egentligen
räcker det därför med **två punkter** för att rita den. Ta ändå gärna med en
tredje som kontroll: ligger de tre punkterna inte på en rät linje är något
*y*-värde felräknat.

De digitala hjälpmedlen gör samma arbete, fast på ett ögonblick. Dra i reglagen
och se hur talet $k$ framför $x$ och konstanttermen $m$ ändrar linjens utseende.
Med $k = -2$ och $m = 3$ får du tillbaka grafen från exemplet ovan.

::: graf
titel: y = kx + m
uttryck: k*x + m
ekvation: y = {k}x + {m}
lutningstriangel: ja
k: -2, -5, 5, 0.5
m: 3, -10, 10, 1
x: -6, 6
y: -6, 6
:::

När bara $k$ ändras vrider sig linjen kring samma punkt på $y$-axeln. Ändras i
stället $m$ flyttas hela linjen rakt uppåt eller nedåt. Den röda pricken visar
var linjen skär $y$-axeln, och den ligger alltid i höjd med värdet på $m$. Det
streckade trappsteget visar linjens **lutning**: går vi **ett steg åt höger**
längs linjen ändras $y$ med $k$. Är $k$ positivt går vi uppåt, och är $k$
negativt går vi nedåt.

Du kan också dra i rutnätet för att flytta dig i koordinatsystemet, och zooma
med mushjulet eller knapparna uppe till höger.

## Skärning med axlarna

Var en linje skär axlarna går att läsa av i grafen, men avläsningen blir
sällan exakt. Med ekvationen kan vi i stället räkna fram skärningspunkterna
**algebraiskt**. Det bygger på en enkel iakttagelse:

- Varje punkt på *y*-axeln har *x*-koordinaten 0. Linjen skär alltså
  *y*-axeln där $x = 0$.
- Varje punkt på *x*-axeln har *y*-koordinaten 0. Linjen skär alltså
  *x*-axeln där $y = 0$.

::: formel "Skärning med axlarna"
**Skärning med *y*-axeln:** sätt $x = 0$ i ekvationen och räkna ut $y$.

**Skärning med *x*-axeln:** sätt $y = 0$ i ekvationen och lös ut $x$.
:::

I figuren nedan skär linjen $y = 2x - 8$ axlarna i punkterna $(0, -8)$ och
$(4, 0)$. I punkten på *y*-axeln är *x*-koordinaten 0, och i punkten på
*x*-axeln är *y*-koordinaten 0.

::: figur
<svg viewBox="-4 -20 200 288" width="271" height="391" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="Linjen y lika med 2 x minus 8 i ett koordinatsystem. Den skär y-axeln i punkten 0 komma minus 8 och x-axeln i punkten 4 komma 0."><line x1="0" y1="0" x2="0" y2="264" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="22" y1="0" x2="22" y2="264" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="44" y1="0" x2="44" y2="264" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="66" y1="0" x2="66" y2="264" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="88" y1="0" x2="88" y2="264" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="110" y1="0" x2="110" y2="264" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="132" y1="0" x2="132" y2="264" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="154" y1="0" x2="154" y2="264" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="176" y1="0" x2="176" y2="264" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0" y1="264" x2="176" y2="264" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0" y1="242" x2="176" y2="242" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0" y1="220" x2="176" y2="220" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0" y1="198" x2="176" y2="198" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0" y1="176" x2="176" y2="176" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0" y1="154" x2="176" y2="154" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0" y1="132" x2="176" y2="132" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0" y1="110" x2="176" y2="110" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0" y1="88" x2="176" y2="88" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0" y1="66" x2="176" y2="66" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0" y1="44" x2="176" y2="44" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0" y1="22" x2="176" y2="22" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0" y1="0" x2="176" y2="0" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0" y1="66" x2="184" y2="66" stroke="#1f2530" stroke-width="1.6"/><polygon points="192,66 182,61.5 182,70.5" fill="#1f2530"/><line x1="44" y1="264" x2="44" y2="-8" stroke="#1f2530" stroke-width="1.6"/><polygon points="44,-16 39.5,-6 48.5,-6" fill="#1f2530"/><text x="190" y="84" font-size="14" text-anchor="end" fill="#1f2530"><tspan font-style="italic">x</tspan></text><text x="53" y="-6" font-size="14" text-anchor="start" fill="#1f2530"><tspan font-style="italic">y</tspan></text><text x="88" y="82" font-size="12" text-anchor="middle" fill="#1f2530">2</text><text x="38" y="26" font-size="12" text-anchor="end" fill="#1f2530">2</text><text x="38" y="114" font-size="12" text-anchor="end" fill="#1f2530">−2</text><text x="38" y="158" font-size="12" text-anchor="end" fill="#1f2530">−4</text><text x="38" y="202" font-size="12" text-anchor="end" fill="#1f2530">−6</text><line x1="33" y1="264" x2="165" y2="0" stroke="#2563c9" stroke-width="2"/><circle cx="44" cy="242" r="3.6" fill="#1f2530"/><circle cx="132" cy="66" r="3.6" fill="#1f2530"/><text x="54" y="257" font-size="13" text-anchor="start" fill="#1f2530">(0, −8)</text><text x="124" y="57" font-size="13" text-anchor="end" fill="#1f2530">(4, 0)</text><text x="100" y="159" font-size="13" text-anchor="start" fill="#2563c9"><tspan font-style="italic">y</tspan> = 2<tspan font-style="italic">x</tspan> − 8</text></svg>
:::

För en linje på formen $y = kx + m$ ger $x = 0$ alltid $y = m$, så
skärningen med *y*-axeln kan läsas av direkt i ekvationen. Skärningen med
*x*-axeln kräver däremot att vi löser en ekvation.

::: exempel "Exempel 2: Skärning med axlarna (Grund)"
hjälpmedel: utan
**Bestäm algebraiskt var linjen $y = 2x - 8$ skär<br>a) *y*-axeln&emsp;&emsp;b) *x*-axeln**

::: handskrift
typ: axelskarning
:::

::: textlosning
**a)** På *y*-axeln är $x = 0$. Vi sätter in $x = 0$ i ekvationen:

$$
\begin{aligned}
y &= 2 \cdot 0 - 8 \\
y &= 0 - 8 \\
y &= -8
\end{aligned}
$$

Skärningspunkten är $(0, -8)$. Det stämmer med att $m = -8$.

**Svar:** $(0, -8)$

**b)** På *x*-axeln är $y = 0$. Vi sätter in $y = 0$ i ekvationen och löser
ut $x$:

$$
\begin{aligned}
0 &= 2x - 8 \\
0 \mathbin{\boldsymbol{+}} \boldsymbol{8} &= 2x - 8 \mathbin{\boldsymbol{+}} \boldsymbol{8} \\
8 &= 2x \\
\frac{8}{\boldsymbol{2}} &= \frac{2x}{\boldsymbol{2}} \\
4 &= x
\end{aligned}
$$

Skärningspunkten är $(4, 0)$. Kontroll: $2 \cdot 4 - 8 = 0$, så punkten
ligger på linjen.

**Svar:** $(4, 0)$
:::
:::

## Ligger punkten på linjen?

En punkt ligger på en linje om dess koordinater uppfyller linjens
ekvation. Det kan vi pröva utan att rita något: vi sätter in punktens
$x$-koordinat i ekvationen och räknar ut $y$. Blir $y$ samma som punktens
$y$-koordinat ligger punkten på linjen. Blir det något annat ligger
punkten inte på linjen, utan ovanför eller nedanför den.

::: exempel "Exempel 3: Ligger punkten på linjen? (Grund)"
hjälpmedel: utan
**Avgör om punkten ligger på linjen $y = -2x + 3$.<br>a)&nbsp;$(5, -7)$&emsp;&emsp;b)&nbsp;$(-4, 10)$**

::: handskrift
typ: punktpalinje
:::

::: textlosning
**a)** Punkten har $x$-koordinaten 5. Vi sätter in $x = 5$ i ekvationen:

$$
\begin{aligned}
y &= -2 \cdot 5 + 3 \\
y &= -10 + 3 \\
y &= -7
\end{aligned}
$$

Vi får $y = -7$, vilket är samma som punktens $y$-koordinat.

**Svar:** Ja, punkten ligger på linjen.

**b)** Punkten har $x$-koordinaten $-4$. Vi sätter in $x = -4$ i
ekvationen, med det negativa talet inom parentes:

$$
\begin{aligned}
y &= -2 \cdot (-4) + 3 \\
y &= 8 + 3 \\
y &= 11
\end{aligned}
$$

Vi får $y = 11$, men punktens $y$-koordinat är 10. Linjen går alltså
genom $(-4, 11)$, ett steg ovanför punkten.

**Svar:** Nej, punkten ligger inte på linjen.
:::
:::

::: sammanfattning "Sammanfattning"

::: sampunkt "Rita en linje för hand"
1. Välj några enkla $x$-värden kring 0.
2. Räkna ut $y$-värdena och skriv dem i en **värdetabell**.
3. Pricka in **punkterna**. Varje rad är en punkt.
4. Dra en **rät linje** genom dem. Två punkter räcker, en tredje är kontroll.
:::

::: sampunkt "Vad $k$ och $m$ gör"
- **Större eller mindre $k$:** linjen vrids kring sin punkt på $y$-axeln.
- **Större eller mindre $m$:** hela linjen flyttas uppåt eller nedåt.
- Ett steg åt höger längs linjen ändrar $y$ med $k$.
:::

::: sampunkt "Skärning med axlarna"
- ***y*-axeln:** sätt $x = 0$ och räkna ut $y$. För $y = kx + m$ blir det $m$.
- ***x*-axeln:** sätt $y = 0$ och lös ekvationen.
- Skärningspunkterna skrivs $(0,\ y)$ och $(x,\ 0)$.
:::

::: sampunkt "Ligger punkten på linjen?"
- Sätt in punktens $x$-koordinat i ekvationen och räkna ut $y$.
- Blir $y$ lika med punktens $y$-koordinat ligger punkten **på linjen**,
  annars inte.
:::
:::
