---
id: ma2a-6.4
title: Matematikens historia
course: Matematik nivå 2a
chapter: Geometri och matematikens historia
chapterNumber: 6
section: '6.4'
---

# Matematikens historia

Nästan allt du har räknat på i den här kursen är mycket äldre än skolan.
Andragradsekvationer löstes för nästan 4 000 år sedan, men utan $x$ och
utan likhetstecken. Matematiken har vuxit fram på många platser i världen,
och ofta för att någon behövde mäta mark, bygga, handla eller navigera.

## En tidslinje

- **Cirka 1800 f.Kr., Babylonien (dagens Irak):** Problem som motsvarar andragradsekvationer löses. Sambandet i Pythagoras sats är känt.
- **Cirka 500 f.Kr., Grekiska städer vid Medelhavet:** Pythagoras och hans elever studerar tal och geometri.
- **Cirka 300 f.Kr., Alexandria i Egypten:** Euklides samlar geometrin i *Elementa* och bevisar sats efter sats.
- **Cirka 630, Indien:** Brahmagupta skriver regler för noll och negativa tal.
- **Cirka 820, Bagdad:** al-Khwarizmi skriver en lärobok om att lösa ekvationer.
- **1202, Italien:** Fibonacci skriver en bok som sprider siffrorna 0 till 9 i Europa.
- **1557, England:** Robert Recorde använder likhetstecknet för första gången i en tryckt bok.
- **1614, Skottland:** John Napier publicerar logaritmerna.
- **1637, Nederländerna:** Fransmannen René Descartes ger ut en bok som kopplar ihop geometri och algebra.
- **1884, Stockholm:** Sofia Kovalevskaja blir professor i matematik, som första kvinna i Sverige.

## Babylonierna: ekvationer på lertavlor

Babylonierna skrev med kilar i våt lera. Tavlorna torkade, och därför
finns tusentals kvar. Flera av dem är övningsuppgifter med lösningar, och
några handlar om kvadrater där arean och sidan är kända tillsammans.
Lösningen skrevs som ett recept i ord: ta hälften, multiplicera med sig
själv, lägg till. Det är samma steg som i *pq*-formeln.

Babylonierna räknade med basen 60. Det är därför en timme har 60 minuter
och ett varv 360 grader.

## Grekerna: varför är det sant?

Babylonierna kände till sambandet mellan sidorna i en rätvinklig triangel
mer än tusen år före Pythagoras. Det nya hos grekerna var **beviset**. Det
räcker inte att en regel stämmer i alla exempel man har prövat. Den ska
följa logiskt ur något som redan är känt. Så arbetar matematiker än i dag.

## al-Khwarizmi: algebran får sitt namn

I Bagdad skrev Muhammad ibn Musa al-Khwarizmi en bok med allmänna metoder
för att lösa ekvationer. Ordet *al-jabr* i bokens titel har blivit **algebra**, och
hans eget namn har blivit **algoritm**. Han förklarade metoderna med
figurer av kvadrater och rektanglar. Negativa lösningar räknade han inte
med, eftersom en sida inte kan vara negativ.

## Descartes: geometri blir algebra

Under 1500-talet började bokstäver användas för tal. Fransmannen René
Descartes använde $x$, $y$ och $z$ för det obekanta, och visade att en kurva
kan beskrivas med en ekvation. Ungefär samtidigt kom Pierre de Fermat på
samma idé. Tack vare dem kan vi säga att $y = 2x + 1$ **är** en rät linje,
och lösa ekvationssystem genom att läsa av en graf. Koordinatsystemet kallas
ibland **kartesiskt** efter Descartes.

::: exempel "Exempel 1 — Ett problem från en lertavla"
hjälpmedel: utan
**Ett babyloniskt problem lyder ungefär så här: Jag har lagt ihop arean av en kvadrat och kvadratens sida. Summan är 0,75. Hur lång är sidan?**

::: handskrift
typ: ma2a-lertavla
:::

::: textlosning
Kalla sidan $x$. Arean är $x^2$:

$$
x^2 + x = 0{,}75
$$

Vi subtraherar 0,75 i båda led:

$$
x^2 + x - 0{,}75 = 0
$$

*pq*-formeln med $p = 1$ och $q = -0{,}75$:

$$
x = -0{,}5 \pm \sqrt{0{,}5^2 + 0{,}75}
$$

$$
x = -0{,}5 \pm \sqrt{1} = -0{,}5 \pm 1
$$

$$
x_1 = 0{,}5 \qquad x_2 = -1{,}5
$$

En sida kan inte vara negativ, så $x = 0{,}5$.

Kontroll: $0{,}5^2 + 0{,}5 = 0{,}25 + 0{,}5 = 0{,}75$.

**Svar:** 0,5
:::
:::

::: exempel "Exempel 2 — al-Khwarizmis kvadrat"
hjälpmedel: utan
**al-Khwarizmi löste ekvationen $x^2 + 10x = 39$ med figuren. Den blå kvadraten har arean $x^2$ och de två rektanglarna har arean $5x$ var. De tre delarna är tillsammans 39.<br>a) Hur stor area har hörnet som saknas?<br>b) Lös ekvationen genom att lägga till hörnet.<br>c) Vilken lösning räknade al-Khwarizmi inte med?**

::: figur
<svg viewBox="-20 -23 223 226" width="265" height="268" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="En kvadrat med sidan x har fått en rektangel med bredden 5 på två av sidorna. I hörnet saknas en kvadrat med sidan 5 för att figuren ska bli en stor kvadrat med sidan x plus 5."><rect x="0" y="0" width="75" height="75" fill="#dfe8f4" stroke="#2b3a4a" stroke-width="1.8"/><rect x="75" y="0" width="125" height="75" fill="#f3e2cc" stroke="#2b3a4a" stroke-width="1.8"/><rect x="0" y="75" width="75" height="125" fill="#f3e2cc" stroke="#2b3a4a" stroke-width="1.8"/><rect x="75" y="75" width="125" height="125" fill="none" stroke="#c8324a" stroke-width="1.8" stroke-dasharray="7 5"/><text x="37.5" y="-8" font-size="14" text-anchor="middle" fill="#1f2530"><tspan font-style="italic">x</tspan></text><text x="137.5" y="-8" font-size="14" text-anchor="middle" fill="#1f2530">5</text><text x="-9" y="42.5" font-size="14" text-anchor="end" fill="#1f2530"><tspan font-style="italic">x</tspan></text><text x="-9" y="142.5" font-size="14" text-anchor="end" fill="#1f2530">5</text><text x="37.5" y="42.5" font-size="14" text-anchor="middle" fill="#1f2530"><tspan font-style="italic">x</tspan><tspan font-size="9" dy="-6">2</tspan></text><text x="137.5" y="42.5" font-size="14" text-anchor="middle" fill="#1f2530">5<tspan font-style="italic">x</tspan></text><text x="37.5" y="142.5" font-size="14" text-anchor="middle" fill="#1f2530">5<tspan font-style="italic">x</tspan></text><text x="137.5" y="142.5" font-size="16" text-anchor="middle" fill="#c8324a">?</text></svg>
:::

::: handskrift
typ: ma2a-khwarizmi
:::

::: textlosning
**a)** Hörnet är en kvadrat med sidan 5:

$$
5 \cdot 5 = 25
$$

**Svar:** 25

**b)** Vi lägger till hörnet, alltså adderar vi 25 i båda led:

$$
x^2 + 10x + 25 = 64
$$

Nu är figuren en hel kvadrat med sidan $x + 5$:

$$
(x + 5)^2 = 64
$$

Vi drar roten ur båda led:

$$
x + 5 = \pm\sqrt{64}
$$

$$
x + 5 = \pm 8
$$

Vi subtraherar 5 i båda led:

$$
x = -5 \pm 8
$$

$$
x_1 = 3 \qquad x_2 = -13
$$

**Svar:** $x_1 = 3$, $x_2 = -13$

**c)** I figuren är $x$ en sida, och en sida kan inte vara negativ.

**Svar:** $x = -13$
:::
:::

::: exempel "Exempel 3 — Diagonalen på lertavlan"
hjälpmedel: räknare
**På en lertavla från cirka 1800 f.Kr. finns en kvadrat med sidan 30. Längs diagonalen står talen 1, 24, 51 och 10. De betyder $1 + \dfrac{24}{60} + \dfrac{51}{60^2} + \dfrac{10}{60^3}$.<br>a) Skriv talet i decimalform med sex decimaler.<br>b) Multiplicera talet med kvadratens sida. Svara med två decimaler.<br>c) Jämför med diagonalens längd enligt Pythagoras sats.**

::: figur
<svg viewBox="-3 -173 176 176" width="239" height="239" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="En kvadrat med sidan 30 och båda diagonalerna, som på den babyloniska lertavlan."><polygon points="0,-85 85,-170 170,-85 85,0" fill="#ecdcc0" stroke="#2b3a4a" stroke-width="2"/><line x1="0" y1="-85" x2="170" y2="-85" stroke="#c8324a" stroke-width="2"/><line x1="85" y1="-170" x2="85" y2="0" stroke="#2b3a4a" stroke-width="1.4"/><text x="36" y="-134" font-size="14" text-anchor="end" fill="#1f2530">30</text><text x="92" y="-92" font-size="12" text-anchor="start" fill="#c8324a">diagonalen</text></svg>
:::

::: handskrift
typ: ma2a-diagonal
:::

::: textlosning
**a)** Vi räknar ut nämnarna, $60^2 = 3\,600$ och $60^3 = 216\,000$, och
slår in summan på räknaren:

$$
1 + \dfrac{24}{60} + \dfrac{51}{3\,600} + \dfrac{10}{216\,000} \approx 1{,}414213
$$

**Svar:** 1,414213

**b)** Vi multiplicerar med sidan:

$$
30 \cdot 1{,}414213 \approx 42{,}43
$$

**Svar:** 42,43

**c)** Diagonalen $d$ är hypotenusa, och båda kateterna är 30:

$$
d^2 = 30^2 + 30^2 = 1\,800
$$

$$
d = \sqrt{1\,800} \approx 42{,}43
$$

Talet på tavlan är alltså ett närmevärde till $\sqrt{2} = 1{,}414213\ldots$

**Svar:** Det är samma värde, 42,43. Babylonierna kunde beräkna diagonalen.
:::
:::

::: sammanfattning "Sammanfattning"
::: sampunkt "Babylonierna"
- Cirka 1800 f.Kr., på lertavlor.
- Löste andragradsproblem med recept i ord.
- Basen 60: minuter och grader.
:::

::: sampunkt "Grekerna"
- Pythagoras och Euklides.
- Det nya var **beviset**: att visa varför något alltid gäller.
:::

::: sampunkt "al-Khwarizmi"
- Bagdad, cirka 820.
- Gav oss orden algebra och algoritm.
- Löste ekvationer med figurer.
:::

::: sampunkt "Descartes"
- 1637: ekvationer blir kurvor.
- Använde $x$, $y$ och $z$ för det obekanta.
- Grunden till koordinatsystemet.
:::
:::
