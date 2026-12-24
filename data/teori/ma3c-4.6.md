---
id: ma3c-4.6
title: Extremvärdesproblem
course: Matematik fortsättning nivå 1c
chapter: Kurvor och extremvärden
chapterNumber: 4
section: '4.6'
---

# Extremvärdesproblem

Vilket biljettpris ger störst intäkt? Hur ska en låda se ut för att materialet ska
räcka så långt som möjligt? Uppgifter där vi söker ett största eller ett minsta
värde kallas **extremvärdesproblem** eller **optimeringsproblem**.

Beräkningarna är desamma som i de tidigare avsnitten. Det nya är att vi ofta måste
ställa upp funktionen själva, och att svaret ska tolkas i sitt sammanhang.

::: tips "Så gör du"
1. Teckna en funktion för det som ska bli så stort eller så litet som möjligt.
   Den får bara innehålla **en** variabel.
2. Bestäm vilka värden variabeln kan ha.
3. Derivera funktionen och sök derivatans nollställen.
4. Avgör om du har hittat ett största eller ett minsta värde, till exempel med
   andraderivatan.
5. Svara på frågan. Gäller den $x$-värdet, funktionsvärdet eller båda? Glöm inte
   enheten.
:::

Ett problem i verkligheten gäller sällan för alla $x$. En sträcka kan till exempel
inte vara negativ. Därför behövs steg 2: en lösning som inte är möjlig ska
strykas.

::: exempel "Exempel 1 — Maximal intäkt (Mellan)"
hjälpmedel: utan
**Per anordnar en fest. Med biljettpriset $x$ kr blir intäkten $I(x)$ kr, där
$I(x) = 300x - 2x^2$ och $0 \leq x \leq 150$.<br>a) Vilket biljettpris ger den största intäkten, och hur stor är den?<br>b) Skriv $I(x)$ i faktorform och förklara vad faktorerna betyder.**

::: handskrift
typ: maximalintakt
:::

::: textlosning
**a)** Vi deriverar funktionen.

$$
I'(x) = 300 - 4x
$$

Sedan söker vi derivatans nollställe.

$$
\begin{aligned}
300 - 4x &= 0 \\
300 &= 4x \\
x &= 75
\end{aligned}
$$

Andraderivatan visar om det är ett maximum.

$$
I''(x) = -4 < 0
$$

Andraderivatan är negativ för alla $x$. Kurvan är alltså konkav hela vägen, och
intäkten är störst när $x = 75$. Vi beräknar den med $I(x) = 300x - 2x^2$.

$$
\begin{aligned}
I(75) &= 300 \cdot 75 - 2 \cdot 75^2 \\
&= 22\,500 - 11\,250 = 11\,250
\end{aligned}
$$

**Svar:** Biljettpriset 75 kr ger den största intäkten, 11 250 kr.

**b)** Vi bryter ut $x$.

$$
I(x) = 300x - 2x^2 = x(300 - 2x)
$$

Intäkten är biljettpriset gånger antalet sålda biljetter. Biljettpriset är $x$, så
faktorn $300 - 2x$ är antalet sålda biljetter. Är inträdet gratis kommer 300
personer. För varje krona som priset höjs säljs 2 biljetter färre.

**Svar:** $I(x) = x(300 - 2x)$, där $x$ är biljettpriset i kronor och $300 - 2x$ är
antalet sålda biljetter.
:::
:::

## Ställa upp funktionen

I nästa exempel är funktionen inte given. Rita då en figur och skriv ut måtten med
hjälp av variabeln.

::: exempel "Exempel 2 — Maximal area (Mellan)"
hjälpmedel: utan
**Vanja har köpt 60 meter stängsel för att göra en rektangulär hästhage. En av
hagens sidor är en mur, så där behövs inget stängsel. Se figuren.<br>a) Teckna en funktion för hagens area.<br>b) Hur stor kan hagens area som mest bli?**

::: figur
<svg viewBox="12 8 280 168" width="328" height="197" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="En rektangulär hage mot en mur. De två sidor som går ut från muren är x och den tredje sidan är 60 minus 2x."><rect x="20" y="14" width="260" height="20" fill="rgba(31,37,48,0.14)"/><line x1="20" y1="14" x2="20" y2="24" stroke="rgba(31,37,48,0.45)" stroke-width="1"/><line x1="33" y1="24" x2="33" y2="34" stroke="rgba(31,37,48,0.45)" stroke-width="1"/><line x1="46" y1="14" x2="46" y2="24" stroke="rgba(31,37,48,0.45)" stroke-width="1"/><line x1="59" y1="24" x2="59" y2="34" stroke="rgba(31,37,48,0.45)" stroke-width="1"/><line x1="72" y1="14" x2="72" y2="24" stroke="rgba(31,37,48,0.45)" stroke-width="1"/><line x1="85" y1="24" x2="85" y2="34" stroke="rgba(31,37,48,0.45)" stroke-width="1"/><line x1="98" y1="14" x2="98" y2="24" stroke="rgba(31,37,48,0.45)" stroke-width="1"/><line x1="111" y1="24" x2="111" y2="34" stroke="rgba(31,37,48,0.45)" stroke-width="1"/><line x1="124" y1="14" x2="124" y2="24" stroke="rgba(31,37,48,0.45)" stroke-width="1"/><line x1="137" y1="24" x2="137" y2="34" stroke="rgba(31,37,48,0.45)" stroke-width="1"/><line x1="150" y1="14" x2="150" y2="24" stroke="rgba(31,37,48,0.45)" stroke-width="1"/><line x1="163" y1="24" x2="163" y2="34" stroke="rgba(31,37,48,0.45)" stroke-width="1"/><line x1="176" y1="14" x2="176" y2="24" stroke="rgba(31,37,48,0.45)" stroke-width="1"/><line x1="189" y1="24" x2="189" y2="34" stroke="rgba(31,37,48,0.45)" stroke-width="1"/><line x1="202" y1="14" x2="202" y2="24" stroke="rgba(31,37,48,0.45)" stroke-width="1"/><line x1="215" y1="24" x2="215" y2="34" stroke="rgba(31,37,48,0.45)" stroke-width="1"/><line x1="228" y1="14" x2="228" y2="24" stroke="rgba(31,37,48,0.45)" stroke-width="1"/><line x1="241" y1="24" x2="241" y2="34" stroke="rgba(31,37,48,0.45)" stroke-width="1"/><line x1="254" y1="14" x2="254" y2="24" stroke="rgba(31,37,48,0.45)" stroke-width="1"/><line x1="267" y1="24" x2="267" y2="34" stroke="rgba(31,37,48,0.45)" stroke-width="1"/><line x1="280" y1="14" x2="280" y2="24" stroke="rgba(31,37,48,0.45)" stroke-width="1"/><line x1="20" y1="24" x2="280" y2="24" stroke="rgba(31,37,48,0.45)" stroke-width="1"/><line x1="20" y1="34" x2="280" y2="34" stroke="#1f2530" stroke-width="2"/><rect x="62" y="34" width="176" height="108" fill="rgba(74,125,58,0.13)"/><polyline points="62,34 62,142 238,142 238,34" fill="none" stroke="#7a4f22" stroke-width="2.4" stroke-linejoin="round"/><circle cx="62" cy="142" r="3" fill="#7a4f22"/><circle cx="97.2" cy="142" r="3" fill="#7a4f22"/><circle cx="132.4" cy="142" r="3" fill="#7a4f22"/><circle cx="167.60000000000002" cy="142" r="3" fill="#7a4f22"/><circle cx="202.8" cy="142" r="3" fill="#7a4f22"/><circle cx="238" cy="142" r="3" fill="#7a4f22"/><circle cx="62" cy="70" r="3" fill="#7a4f22"/><circle cx="238" cy="70" r="3" fill="#7a4f22"/><circle cx="62" cy="106" r="3" fill="#7a4f22"/><circle cx="238" cy="106" r="3" fill="#7a4f22"/><text x="46" y="93" text-anchor="middle" font-size="17" fill="#1f2530"><tspan font-style="italic">x</tspan></text><text x="254" y="93" text-anchor="middle" font-size="17" fill="#1f2530"><tspan font-style="italic">x</tspan></text><text x="150" y="164" text-anchor="middle" font-size="17" fill="#1f2530">60 − 2<tspan font-style="italic">x</tspan></text><text x="150" y="93" text-anchor="middle" font-size="17" fill="#4a7d3a">Hage</text><text x="37" y="54" text-anchor="middle" font-size="16" fill="#1f2530">Mur</text></svg>
:::

::: handskrift
typ: hageoptimering
:::

::: textlosning
**a)** Vi låter de två sidor som går ut från muren vara $x$ meter. De använder
tillsammans $2x$ meter av stängslet. Då återstår $(60 - 2x)$ meter till den tredje
sidan. Arean i kvadratmeter blir

$$
A(x) = x(60 - 2x) = 60x - 2x^2
$$

Båda måtten måste vara positiva. Därför är $x > 0$ och $60 - 2x > 0$, alltså
$0 < x < 30$.

**Svar:** $A(x) = 60x - 2x^2$, där $0 < x < 30$

**b)** Vi deriverar funktionen och söker derivatans nollställe.

$$
\begin{aligned}
A'(x) &= 60 - 4x \\
60 - 4x &= 0 \\
60 &= 4x \\
x &= 15
\end{aligned}
$$

Lösningen ligger i intervallet $0 < x < 30$. Andraderivatan visar om det är ett
maximum.

$$
A''(x) = -4 < 0
$$

Andraderivatan är negativ för alla $x$, så arean är störst när $x = 15$. Vi
beräknar den med $A(x) = 60x - 2x^2$.

$$
\begin{aligned}
A(15) &= 60 \cdot 15 - 2 \cdot 15^2 \\
&= 900 - 450 = 450
\end{aligned}
$$

**Svar:** Hagens area kan som mest bli $450\ \mathrm{m}^2$.
:::
:::

## Två variabler blir en

Ibland behövs två variabler för att beskriva situationen. Då finns det också ett
villkor som binder ihop dem, till exempel att volymen är given. Lös ut den ena
variabeln ur villkoret och sätt in den i funktionen. Sedan är det bara en variabel
kvar, och vi kan derivera som vanligt.

::: exempel "Exempel 3 — Så lite material som möjligt (Avancerad)"
hjälpmedel: utan
**En låda utan lock ska ha kvadratisk botten och volymen $32\ \mathrm{dm}^3$. Vilka
mått ska lådan ha för att materialet ska få så liten area som möjligt?**

::: figur
<svg viewBox="32 14 224 138" width="262" height="162" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="En låda utan lock med kvadratisk botten. Bottnens sida är x och höjden är h."><polygon points="60,56 112,22 242,22 190,56" fill="rgba(122,79,34,0.10)"/><polygon points="60,56 190,56 190,121 60,121" fill="rgba(196,142,82,0.34)" stroke="#1f2530" stroke-width="1.8" stroke-linejoin="round"/><polygon points="190,56 242,22 242,87 190,121" fill="rgba(196,142,82,0.55)" stroke="#1f2530" stroke-width="1.8" stroke-linejoin="round"/><polygon points="60,56 112,22 242,22 190,56" fill="rgba(122,79,34,0.22)" stroke="#1f2530" stroke-width="1.8" stroke-linejoin="round"/><line x1="112" y1="22" x2="112" y2="56" stroke="rgba(31,37,48,0.5)" stroke-width="1.2"/><text x="125" y="142" text-anchor="middle" font-size="17" fill="#1f2530"><tspan font-style="italic">x</tspan></text><text x="230" y="121" text-anchor="middle" font-size="17" fill="#1f2530"><tspan font-style="italic">x</tspan></text><text x="47" y="93.5" text-anchor="middle" font-size="17" fill="#1f2530"><tspan font-style="italic">h</tspan></text></svg>
:::

::: handskrift
typ: ladamaterial
:::

::: textlosning
Lådan består av en botten med arean $x^2$ och fyra sidor som var och en har arean
$x \cdot h$, där måtten är i decimeter. Materialets area är

$$
A = x^2 + 4xh
$$

Här finns två variabler. Volymen ger ett samband mellan dem, och vi löser ut $h$.

$$
\begin{aligned}
x^2 \cdot h &= 32 \\
h &= \frac{32}{x^2}
\end{aligned}
$$

Vi sätter in $h = \dfrac{32}{x^2}$ i $A = x^2 + 4xh$.

$$
\begin{aligned}
A(x) &= x^2 + 4x \cdot \frac{32}{x^2} \\
&= x^2 + \frac{128}{x}
\end{aligned}
$$

Bottnens sida är positiv, så $x > 0$. Vi skriver $\dfrac{128}{x}$ som $128x^{-1}$ och
deriverar.

$$
\begin{aligned}
A'(x) &= 2x - 128x^{-2} \\
&= 2x - \frac{128}{x^2}
\end{aligned}
$$

Sedan söker vi derivatans nollställe.

$$
\begin{aligned}
2x - \frac{128}{x^2} &= 0 \\
2x &= \frac{128}{x^2} \\
2x^3 &= 128 \\
x^3 &= 64 \\
x &= \sqrt[3]{64} = 4
\end{aligned}
$$

Vi deriverar $A'(x) = 2x - 128x^{-2}$ en gång till.

$$
A''(x) = 2 + 256x^{-3} = 2 + \frac{256}{x^3}
$$

Andraderivatan är positiv för alla $x > 0$. Kurvan är alltså konvex hela vägen, och
arean är minst när $x = 4$. Till sist beräknar vi höjden med $h = \dfrac{32}{x^2}$.

$$
h = \frac{32}{4^2} = \frac{32}{16} = 2
$$

**Svar:** Bottnen ska vara 4 dm gånger 4 dm och höjden 2 dm.
:::
:::

::: sammanfattning "Sammanfattning"

::: sampunkt "Så gör du"
1. Teckna en funktion med **en** variabel för det som ska bli störst eller minst.
2. Bestäm vilka värden variabeln kan ha.
3. Derivera och sök derivatans nollställen.
4. Avgör om det är ett största eller ett minsta värde.
5. Svara på frågan, med enhet.
:::

::: sampunkt "Ställa upp funktionen"
- Rita en figur och skriv ut måtten med hjälp av variabeln.
- Hage mot en mur med 60 m stängsel: $A(x) = x(60 - 2x)$, där $0 < x < 30$.

::: figur
<svg viewBox="12 8 276 118" width="323" height="138" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="En rektangulär hage mot en mur. De två sidor som går ut från muren är x och den tredje sidan är 60 minus 2x."><rect x="20" y="14" width="260" height="20" fill="rgba(31,37,48,0.14)"/><line x1="20" y1="14" x2="20" y2="24" stroke="rgba(31,37,48,0.45)" stroke-width="1"/><line x1="33" y1="24" x2="33" y2="34" stroke="rgba(31,37,48,0.45)" stroke-width="1"/><line x1="46" y1="14" x2="46" y2="24" stroke="rgba(31,37,48,0.45)" stroke-width="1"/><line x1="59" y1="24" x2="59" y2="34" stroke="rgba(31,37,48,0.45)" stroke-width="1"/><line x1="72" y1="14" x2="72" y2="24" stroke="rgba(31,37,48,0.45)" stroke-width="1"/><line x1="85" y1="24" x2="85" y2="34" stroke="rgba(31,37,48,0.45)" stroke-width="1"/><line x1="98" y1="14" x2="98" y2="24" stroke="rgba(31,37,48,0.45)" stroke-width="1"/><line x1="111" y1="24" x2="111" y2="34" stroke="rgba(31,37,48,0.45)" stroke-width="1"/><line x1="124" y1="14" x2="124" y2="24" stroke="rgba(31,37,48,0.45)" stroke-width="1"/><line x1="137" y1="24" x2="137" y2="34" stroke="rgba(31,37,48,0.45)" stroke-width="1"/><line x1="150" y1="14" x2="150" y2="24" stroke="rgba(31,37,48,0.45)" stroke-width="1"/><line x1="163" y1="24" x2="163" y2="34" stroke="rgba(31,37,48,0.45)" stroke-width="1"/><line x1="176" y1="14" x2="176" y2="24" stroke="rgba(31,37,48,0.45)" stroke-width="1"/><line x1="189" y1="24" x2="189" y2="34" stroke="rgba(31,37,48,0.45)" stroke-width="1"/><line x1="202" y1="14" x2="202" y2="24" stroke="rgba(31,37,48,0.45)" stroke-width="1"/><line x1="215" y1="24" x2="215" y2="34" stroke="rgba(31,37,48,0.45)" stroke-width="1"/><line x1="228" y1="14" x2="228" y2="24" stroke="rgba(31,37,48,0.45)" stroke-width="1"/><line x1="241" y1="24" x2="241" y2="34" stroke="rgba(31,37,48,0.45)" stroke-width="1"/><line x1="254" y1="14" x2="254" y2="24" stroke="rgba(31,37,48,0.45)" stroke-width="1"/><line x1="267" y1="24" x2="267" y2="34" stroke="rgba(31,37,48,0.45)" stroke-width="1"/><line x1="280" y1="14" x2="280" y2="24" stroke="rgba(31,37,48,0.45)" stroke-width="1"/><line x1="20" y1="24" x2="280" y2="24" stroke="rgba(31,37,48,0.45)" stroke-width="1"/><line x1="20" y1="34" x2="280" y2="34" stroke="#1f2530" stroke-width="2"/><rect x="62" y="34" width="176" height="62" fill="rgba(74,125,58,0.13)"/><polyline points="62,34 62,96 238,96 238,34" fill="none" stroke="#7a4f22" stroke-width="2.4" stroke-linejoin="round"/><circle cx="62" cy="96" r="3" fill="#7a4f22"/><circle cx="97.2" cy="96" r="3" fill="#7a4f22"/><circle cx="132.4" cy="96" r="3" fill="#7a4f22"/><circle cx="167.60000000000002" cy="96" r="3" fill="#7a4f22"/><circle cx="202.8" cy="96" r="3" fill="#7a4f22"/><circle cx="238" cy="96" r="3" fill="#7a4f22"/><circle cx="62" cy="54.66666666666667" r="3" fill="#7a4f22"/><circle cx="238" cy="54.66666666666667" r="3" fill="#7a4f22"/><circle cx="62" cy="75.33333333333334" r="3" fill="#7a4f22"/><circle cx="238" cy="75.33333333333334" r="3" fill="#7a4f22"/><text x="46" y="70" text-anchor="middle" font-size="17" fill="#1f2530"><tspan font-style="italic">x</tspan></text><text x="254" y="70" text-anchor="middle" font-size="17" fill="#1f2530"><tspan font-style="italic">x</tspan></text><text x="150" y="118" text-anchor="middle" font-size="17" fill="#1f2530">60 − 2<tspan font-style="italic">x</tspan></text><text x="150" y="70" text-anchor="middle" font-size="17" fill="#4a7d3a">Hage</text></svg>
:::
:::

::: sampunkt "Två variabler"
- Lös ut den ena variabeln ur villkoret och sätt in den i funktionen.
- Låda utan lock, volym $32\ \mathrm{dm}^3$: $h = \dfrac{32}{x^2}$ insatt i $A = x^2 + 4xh$ ger
  $A(x) = x^2 + \dfrac{128}{x}$.
:::

::: sampunkt "Störst eller minst?"
- $f''(x) < 0$ för alla möjliga $x$: nollstället ger det **största** värdet.
- $f''(x) > 0$ för alla möjliga $x$: nollstället ger det **minsta** värdet.
- I ett slutet intervall jämför du också med värdena i ändpunkterna.
:::

:::
