---
id: ma3c-3.2
title: Derivatan av polynomfunktioner
course: Matematik fortsättning nivå 1c
chapter: Deriveringsregler
chapterNumber: 3
section: '3.2'
---

# Derivatan av polynomfunktioner

En polynomfunktion har ett polynom som funktionsuttryck, till exempel
$f(x) = x^2 + 4x - 7$. Varje term för sig kan vi redan derivera:

- $x^2$ har derivatan $2x$.
- $4x$ har derivatan $4$.
- $-7$ har derivatan $0$.

Lägger vi ihop de tre derivatorna får vi $f'(x) = 2x + 4$. Det är samma svar som
derivatans definition ger, och så är det för alla polynom.

::: formel "Derivatan av ett polynom"
Ett polynom deriveras **term för term**:

Om

$$
f(x) = g(x) + u(x)
$$

är

$$
f'(x) = g'(x) + u'(x)
$$

- $g(x)$ och $u(x)$ = polynomets termer

Regeln gäller på samma sätt för en differens och för fler än två termer.

::: härledning "Härledning — Varför term för term fungerar"
Vi sätter in $f(x) = g(x) + u(x)$ i ändringskvoten och samlar det som hör till
$g$ och det som hör till $u$ i var sitt bråk:

$$
\begin{aligned}
&\frac{f(x+h) - f(x)}{h} \\
&= \frac{g(x+h) + u(x+h) - \big(g(x) + u(x)\big)}{h} \\
&= \frac{g(x+h) - g(x)}{h} + \frac{u(x+h) - u(x)}{h}
\end{aligned}
$$

När $h$ går mot 0 går det första bråket mot $g'(x)$ och det andra mot $u'(x)$.
Därför är $f'(x) = g'(x) + u'(x)$.
:::

::: härledning "Härledning — Derivatan av $x^2 + 4x - 7$ med definitionen"
Ändringskvotens täljare är $f(x+h) - f(x)$. Vi utvecklar först $f(x+h)$:

$$
\begin{aligned}
&f(x+h) \\
&= (x+h)^2 + 4(x+h) - 7 \\
&= x^2 + 2xh + h^2 + 4x + 4h - 7
\end{aligned}
$$

När vi subtraherar $f(x) = x^2 + 4x - 7$ försvinner alla termer utan $h$:

$$
f(x+h) - f(x) = 2xh + h^2 + 4h
$$

Nu kan vi bryta ut $h$ och förkorta:

$$
\begin{aligned}
f'(x) &= \lim_{h \to 0} \frac{2xh + h^2 + 4h}{h} \\
&= \lim_{h \to 0} \frac{h(2x + h + 4)}{h} \\
&= \lim_{h \to 0} (2x + h + 4) \\
&= 2x + 4
\end{aligned}
$$

Det är samma svar som när vi deriverade term för term.
:::
:::

Regeln gäller **termer**, inte faktorer. Är funktionen skriven som en produkt eller
en potens av en parentes, till exempel $x(4x - 3)$ eller $(2x - 3)^2$, måste den
först utvecklas så att den blir en summa av termer.

::: exempel "Exempel 1 — Derivera term för term (Mellan)"
hjälpmedel: utan
**Derivera<br>a)&nbsp;$f(x) = 3x^7 - 5x^2 + 8$&emsp;&emsp;b)&nbsp;$f(x) = \dfrac{4x^3}{3} - \dfrac{x}{5}$&emsp;&emsp;c)&nbsp;$f(x) = (2x - 3)^2$**

::: handskrift
typ: derivtermvis
:::

::: textlosning
**a)** Vi deriverar varje term för sig. Konstanten 8 har derivatan 0.

$$
f'(x) = 7 \cdot 3x^6 - 2 \cdot 5x = 21x^6 - 10x
$$

**Svar:** $f'(x) = 21x^6 - 10x$

**b)** Vi deriverar täljarna och behåller nämnarna. Täljaren $x$ har derivatan 1.

$$
f'(x) = \frac{3 \cdot 4x^2}{3} - \frac{1}{5}
$$

Trean i täljaren och trean i nämnaren förkortas bort:

$$
f'(x) = 4x^2 - \frac{1}{5}
$$

**Svar:** $f'(x) = 4x^2 - \dfrac{1}{5}$

**c)** Vi utvecklar parentesen med andra kvadreringsregeln:

$$
\begin{aligned}
f(x) &= (2x)^2 - 2 \cdot 2x \cdot 3 + 3^2 \\
&= 4x^2 - 12x + 9
\end{aligned}
$$

Nu kan vi derivera term för term:

$$
f'(x) = 2 \cdot 4x - 12 = 8x - 12
$$

**Svar:** $f'(x) = 8x - 12$
:::
:::

## Tangentens lutning i en punkt

Tangentens lutning i en punkt är derivatans värde där. Vi deriverar först och
sätter sedan in punktens $x$-värde i derivatan.

::: exempel "Exempel 2 — Tangentens lutning (Grund)"
hjälpmedel: utan
**Bestäm lutningen för tangenten till kurvan $y = 3x^2 - x$ i punkten där $x = -2$.**

::: handskrift
typ: derivvardeneg
:::

::: textlosning
Vi deriverar först:

$$
y' = 2 \cdot 3x - 1 = 6x - 1
$$

Sedan sätter vi in $x = -2$ i derivatan, med $-2$ inom parentes:

$$
y'(-2) = 6 \cdot (-2) - 1 = -12 - 1 = -13
$$

**Svar:** Tangenten har lutningen $-13$.
:::
:::

## Punkter där lutningen är given

Ibland är lutningen given, och vi söker punkten. Då sätter vi derivatan lika med
lutningen och löser ekvationen. Lösningen är punktens $x$-koordinat.

::: exempel "Exempel 3 — Punkt med given lutning (Mellan)"
hjälpmedel: utan
**I vilken punkt på kurvan $y = 2x^2 - 8x + 3$ har tangenten lutningen 4?**

::: handskrift
typ: derivgivenlutning
:::

::: textlosning
Vi deriverar:

$$
y' = 2 \cdot 2x - 8 = 4x - 8
$$

Lutningen ska vara 4, så vi sätter derivatan lika med 4 och löser ekvationen:

$$
4x - 8 = 4
$$

$$
4x - 8 + 8 = 4 + 8
$$

$$
4x = 12
$$

$$
\frac{4x}{4} = \frac{12}{4}
$$

$$
x = 3
$$

Punkten ligger på kurvan. Därför får vi $y$-koordinaten ur kurvans ekvation,
$y = 2x^2 - 8x + 3$, inte ur derivatan:

$$
\begin{aligned}
y &= 2 \cdot 3^2 - 8 \cdot 3 + 3 \\
&= 18 - 24 + 3 = -3
\end{aligned}
$$

**Svar:** I punkten $(3, -3)$
:::
:::

En **vågrät tangent** har lutningen 0. Söker vi en sådan punkt löser vi alltså
ekvationen $y' = 0$. För kurvan i exemplet blir det $4x - 8 = 0$, som ger $x = 2$ och
$y = 2 \cdot 2^2 - 8 \cdot 2 + 3 = -5$. I figuren är båda tangenterna ritade.

::: figur
<svg viewBox="0 0 277.8 273.4" width="311" height="306" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="Parabeln y = 2x upphöjt till 2 minus 8x plus 3. Tangenten i punkten (3, −3) har lutningen 4, och tangenten i punkten (2, −5) är vågrät."><line x1="87.6" y1="22" x2="87.6" y2="261.4" stroke="rgba(31,37,48,0.13)" stroke-width="1"/><line x1="133.6" y1="22" x2="133.6" y2="261.4" stroke="rgba(31,37,48,0.13)" stroke-width="1"/><line x1="179.6" y1="22" x2="179.6" y2="261.4" stroke="rgba(31,37,48,0.13)" stroke-width="1"/><line x1="225.6" y1="22" x2="225.6" y2="261.4" stroke="rgba(31,37,48,0.13)" stroke-width="1"/><line x1="14" y1="253" x2="257.8" y2="253" stroke="rgba(31,37,48,0.13)" stroke-width="1"/><line x1="14" y1="232" x2="257.8" y2="232" stroke="rgba(31,37,48,0.13)" stroke-width="1"/><line x1="14" y1="211" x2="257.8" y2="211" stroke="rgba(31,37,48,0.13)" stroke-width="1"/><line x1="14" y1="190" x2="257.8" y2="190" stroke="rgba(31,37,48,0.13)" stroke-width="1"/><line x1="14" y1="169" x2="257.8" y2="169" stroke="rgba(31,37,48,0.13)" stroke-width="1"/><line x1="14" y1="148" x2="257.8" y2="148" stroke="rgba(31,37,48,0.13)" stroke-width="1"/><line x1="14" y1="106" x2="257.8" y2="106" stroke="rgba(31,37,48,0.13)" stroke-width="1"/><line x1="14" y1="85" x2="257.8" y2="85" stroke="rgba(31,37,48,0.13)" stroke-width="1"/><line x1="14" y1="64" x2="257.8" y2="64" stroke="rgba(31,37,48,0.13)" stroke-width="1"/><line x1="14" y1="43" x2="257.8" y2="43" stroke="rgba(31,37,48,0.13)" stroke-width="1"/><line x1="14" y1="22" x2="257.8" y2="22" stroke="rgba(31,37,48,0.13)" stroke-width="1"/><line x1="14" y1="127" x2="261.8" y2="127" stroke="#1f2530" stroke-width="1.6"/><polygon points="267.8,127 258.8,122.5 258.8,131.5" fill="#1f2530"/><line x1="41.6" y1="261.4" x2="41.6" y2="18" stroke="#1f2530" stroke-width="1.6"/><polygon points="41.6,12 37.1,21 46.1,21" fill="#1f2530"/><text x="266.8" y="118" font-size="17" text-anchor="end" fill="#1f2530"><tspan font-style="italic">x</tspan></text><text x="51.6" y="23" font-size="17" text-anchor="start" fill="#1f2530"><tspan font-style="italic">y</tspan></text><text x="87.6" y="146" font-size="17" text-anchor="middle" fill="#1f2530">1</text><text x="133.6" y="146" font-size="17" text-anchor="middle" fill="#1f2530">2</text><text x="179.6" y="146" font-size="17" text-anchor="middle" fill="#1f2530">3</text><text x="225.6" y="146" font-size="17" text-anchor="middle" fill="#1f2530">4</text><text x="35.6" y="238" font-size="17" text-anchor="end" fill="#1f2530">−5</text><text x="35.6" y="196" font-size="17" text-anchor="end" fill="#1f2530">−3</text><polyline points="31,23.1 33.5,33.1 36,42.8 38.4,52.2 40.9,61.5 43.4,70.4 45.9,79.2 48.3,87.7 50.8,95.9 53.3,103.9 55.7,111.7 58.2,119.2 60.7,126.5 63.2,133.5 65.6,140.3 68.1,146.8 70.6,153.1 73,159.2 75.5,165 78,170.6 80.5,175.9 82.9,181 85.4,185.9 87.9,190.5 90.3,194.9 92.8,199 95.3,202.9 97.8,206.5 100.2,209.9 102.7,213.1 105.2,216 107.6,218.6 110.1,221.1 112.6,223.2 115.1,225.2 117.5,226.9 120,228.3 122.5,229.5 124.9,230.5 127.4,231.2 129.9,231.7 132.4,232 134.8,232 137.3,231.7 139.8,231.2 142.3,230.5 144.7,229.5 147.2,228.3 149.7,226.9 152.1,225.2 154.6,223.2 157.1,221.1 159.6,218.6 162,216 164.5,213.1 167,209.9 169.4,206.5 171.9,202.9 174.4,199 176.9,194.9 179.3,190.5 181.8,185.9 184.3,181 186.7,175.9 189.2,170.6 191.7,165 194.2,159.2 196.6,153.1 199.1,146.8 201.6,140.3 204,133.5 206.5,126.5 209,119.2 211.5,111.7 213.9,103.9 216.4,95.9 218.9,87.7 221.3,79.2 223.8,70.4 226.3,61.5 228.8,52.2 231.2,42.8 233.7,33.1 236.2,23.1" fill="none" stroke="#2563c9" stroke-width="2.4" stroke-linejoin="round"/><line x1="149.7" y1="244.6" x2="248.6" y2="64" stroke="#c8324a" stroke-width="2"/><line x1="83" y1="232" x2="184.2" y2="232" stroke="#4a7d3a" stroke-width="2"/><circle cx="179.6" cy="190" r="3.6" fill="#c8324a"/><circle cx="133.6" cy="232" r="3.6" fill="#4a7d3a"/><text x="198.9" y="187.6" font-size="17" text-anchor="start" fill="#c8324a"><tspan font-style="italic">k</tspan> = 4</text><text x="188.8" y="238" font-size="17" text-anchor="start" fill="#4a7d3a"><tspan font-style="italic">k</tspan> = 0</text></svg>
:::

::: sammanfattning "Sammanfattning"

::: sampunkt "Term för term"
- Ett polynom deriveras **term för term**. Konstanta termer har derivatan 0.
- Exempel: $f(x) = 3x^7 - 5x^2 + 8$ ger $f'(x) = 21x^6 - 10x$.
- Tal i nämnaren behålls: $f(x) = \dfrac{x^3}{6}$ ger $f'(x) = \dfrac{3x^2}{6} = \dfrac{x^2}{2}$.
:::

::: sampunkt "Parenteser"
- Regeln gäller termer, inte faktorer. **Utveckla parenteserna först.**
- Exempel: $(2x - 3)^2 = 4x^2 - 12x + 9$ har derivatan $8x - 12$.
:::

::: sampunkt "Tangentens lutning i en punkt"
1. Derivera funktionen.
2. Sätt in punktens $x$-värde i derivatan.
- Exempel: $y = 3x^2 - x$ ger $y' = 6x - 1$ och $y'(-2) = -13$.
:::

::: sampunkt "Punkt med given lutning"
1. Sätt derivatan lika med lutningen och lös ut $x$.
2. Beräkna $y$ med **kurvans** ekvation.
- En vågrät tangent har lutningen 0: lös $f'(x) = 0$.
:::

:::
