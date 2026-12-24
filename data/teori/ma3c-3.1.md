---
id: ma3c-3.1
title: Derivatan av enkla potensfunktioner
course: Matematik fortsättning nivå 1c
chapter: Deriveringsregler
chapterNumber: 3
section: '3.1'
---

# Derivatan av enkla potensfunktioner

Det tar tid att använda derivatans definition varje gång en derivata ska
beräknas. I det här kapitlet tar vi därför fram **deriveringsregler**, så att vi
kan skriva upp derivatan direkt. Vi börjar med de enklaste potensfunktionerna
och utgår från derivatans definition:

$$
f'(x) = \lim_{h \to 0} \frac{f(x+h) - f(x)}{h}
$$

Använder vi definitionen på $x$, $x^2$, $x^3$, $x^4$ och $x^5$ får vi

| $f(x)$ | $x$ | $x^2$ | $x^3$ | $x^4$ | $x^5$ |
| --- | --- | --- | --- | --- | --- |
| $f'(x)$ | $1$ | $2x$ | $3x^2$ | $4x^3$ | $5x^4$ |

Derivatorna följer ett mönster. Exponenten **multipliceras ned** framför
potensen, och den nya **exponenten är 1 mindre**. Regeln kallas
**potensregeln**.

::: formel "Derivatan av $f(x) = x^n$"
$$
f(x) = x^n \quad\Rightarrow\quad f'(x) = nx^{n-1}
$$

- $n$ = exponent (ett positivt heltal)

::: härledning "Härledning — Derivatan av $x^2$"
Vi sätter in $f(x) = x^2$ i derivatans definition:

$$
\begin{aligned}
f'(x) &= \lim_{h \to 0} \frac{(x+h)^2 - x^2}{h} \\
&= \lim_{h \to 0} \frac{x^2 + 2xh + h^2 - x^2}{h} \\
&= \lim_{h \to 0} \frac{2xh + h^2}{h} \\
&= \lim_{h \to 0} \frac{h(2x + h)}{h} \\
&= \lim_{h \to 0} (2x + h) = 2x
\end{aligned}
$$

Alltså har $f(x) = x^2$ derivatan $f'(x) = 2x$.
:::

::: härledning "Härledning — Derivatan av $x^n$"
Potensen $(x + h)^n$ är en produkt av $n$ likadana parenteser:

$$
(x + h)^n = (x + h)(x + h) \cdot \ldots \cdot (x + h)
$$

När produkten utvecklas väljer vi antingen $x$ eller $h$ ur varje parentes och
multiplicerar det vi valt.

- Väljer vi $x$ ur alla parenteserna får vi termen $x^n$.
- Väljer vi $h$ ur **en** parentes och $x$ ur de andra får vi $x^{n-1}h$. Det
  kan göras på $n$ sätt, eftersom $h$ kan komma från vilken som helst av de
  $n$ parenteserna. Tillsammans blir det $nx^{n-1}h$.
- I alla andra termer har vi valt $h$ minst två gånger. De innehåller därför
  faktorn $h^2$.

I täljaren $(x+h)^n - x^n$ tar $x^n$ ut $-x^n$. Vi dividerar resten med $h$:

$$
\frac{(x+h)^n - x^n}{h} = nx^{n-1} + \text{termer med faktorn } h
$$

När $h$ går mot 0 går alla termer med faktorn $h$ mot 0, och kvar blir
$f'(x) = nx^{n-1}$.
:::
:::

Derivatan $f'(x) = 2x$ är själv en funktion. Den talar om vilken lutning kurvan
$y = x^2$ har för varje värde på $x$. I figuren är tangenter ritade i tre
punkter.

::: figur
<svg viewBox="0 0 254 286" width="284" height="320" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="Parabeln y = x upphöjt till 2 med tangenter i tre punkter. Tangenten där x = −1 har lutningen −2, tangenten där x = 1 har lutningen 2 och tangenten där x = 2 har lutningen 4."><line x1="30" y1="22" x2="30" y2="274" stroke="rgba(31,37,48,0.13)" stroke-width="1"/><line x1="70" y1="22" x2="70" y2="274" stroke="rgba(31,37,48,0.13)" stroke-width="1"/><line x1="150" y1="22" x2="150" y2="274" stroke="rgba(31,37,48,0.13)" stroke-width="1"/><line x1="190" y1="22" x2="190" y2="274" stroke="rgba(31,37,48,0.13)" stroke-width="1"/><line x1="230" y1="22" x2="230" y2="274" stroke="rgba(31,37,48,0.13)" stroke-width="1"/><line x1="14" y1="206" x2="234" y2="206" stroke="rgba(31,37,48,0.13)" stroke-width="1"/><line x1="14" y1="166" x2="234" y2="166" stroke="rgba(31,37,48,0.13)" stroke-width="1"/><line x1="14" y1="126" x2="234" y2="126" stroke="rgba(31,37,48,0.13)" stroke-width="1"/><line x1="14" y1="86" x2="234" y2="86" stroke="rgba(31,37,48,0.13)" stroke-width="1"/><line x1="14" y1="46" x2="234" y2="46" stroke="rgba(31,37,48,0.13)" stroke-width="1"/><line x1="14" y1="246" x2="238" y2="246" stroke="#1f2530" stroke-width="1.6"/><polygon points="244,246 235,241.5 235,250.5" fill="#1f2530"/><line x1="110" y1="274" x2="110" y2="18" stroke="#1f2530" stroke-width="1.6"/><polygon points="110,12 105.5,21 114.5,21" fill="#1f2530"/><text x="243" y="237" font-size="17" text-anchor="end" fill="#1f2530"><tspan font-style="italic">x</tspan></text><text x="120" y="23" font-size="17" text-anchor="start" fill="#1f2530"><tspan font-style="italic">y</tspan></text><text x="70" y="265" font-size="17" text-anchor="middle" fill="#1f2530">−1</text><text x="150" y="265" font-size="17" text-anchor="middle" fill="#1f2530">1</text><text x="190" y="265" font-size="17" text-anchor="middle" fill="#1f2530">2</text><text x="104" y="92" font-size="17" text-anchor="end" fill="#1f2530">4</text><polyline points="15.6,23.2 18.1,34.8 20.6,46 23.1,57 25.5,67.6 28,78 30.5,88 33,97.7 35.5,107.1 38,116.2 40.4,125 42.9,133.5 45.4,141.7 47.9,149.6 50.4,157.1 52.9,164.4 55.3,171.3 57.8,178 60.3,184.3 62.8,190.3 65.3,196 67.8,201.4 70.3,206.5 72.7,211.3 75.2,215.8 77.7,219.9 80.2,223.8 82.7,227.3 85.2,230.6 87.6,233.5 90.1,236.1 92.6,238.4 95.1,240.4 97.6,242.1 100.1,243.5 102.5,244.6 105,245.4 107.5,245.8 110,246 112.5,245.8 115,245.4 117.5,244.6 119.9,243.5 122.4,242.1 124.9,240.4 127.4,238.4 129.9,236.1 132.4,233.5 134.8,230.6 137.3,227.3 139.8,223.8 142.3,219.9 144.8,215.8 147.3,211.3 149.7,206.5 152.2,201.4 154.7,196 157.2,190.3 159.7,184.3 162.2,178 164.7,171.3 167.1,164.4 169.6,157.1 172.1,149.6 174.6,141.7 177.1,133.5 179.6,125 182,116.2 184.5,107.1 187,97.7 189.5,88 192,78 194.5,67.6 196.9,57 199.4,46 201.9,34.8 204.4,23.2" fill="none" stroke="#2563c9" stroke-width="2.4" stroke-linejoin="round"/><line x1="36" y1="138" x2="92" y2="250" stroke="#c8324a" stroke-width="2"/><line x1="128" y1="250" x2="184" y2="138" stroke="#c8324a" stroke-width="2"/><line x1="168" y1="174" x2="205.2" y2="25.2" stroke="#c8324a" stroke-width="2"/><circle cx="70" cy="206" r="3.6" fill="#c8324a"/><circle cx="150" cy="206" r="3.6" fill="#c8324a"/><circle cx="190" cy="86" r="3.6" fill="#c8324a"/><text x="60" y="222" font-size="17" text-anchor="end" fill="#c8324a"><tspan font-style="italic">k</tspan> = −2</text><text x="160" y="214" font-size="17" text-anchor="start" fill="#c8324a"><tspan font-style="italic">k</tspan> = 2</text><text x="198" y="104" font-size="17" text-anchor="start" fill="#c8324a"><tspan font-style="italic">k</tspan> = 4</text></svg>
:::

Tangenternas lutningar stämmer med $f'(x) = 2x$:

$$
\begin{aligned}
f'(-1) &= 2 \cdot (-1) = -2 \\
f'(1) &= 2 \cdot 1 = 2 \\
f'(2) &= 2 \cdot 2 = 4
\end{aligned}
$$

## Derivatan med en koefficient

Har potensen en koefficient framför sig följer koefficienten med när vi
deriverar. Exponenten multipliceras med koefficienten, och den nya exponenten är
1 mindre:

$$
f(x) = 3x^2 \quad\Rightarrow\quad f'(x) = 2 \cdot 3x^{2-1} = 6x
$$

Så är det eftersom varje $y$-värde på kurvan $y = 3x^2$ är tre gånger så stort som
på kurvan $y = x^2$. Då är också varje ändring av $y$ tre gånger så stor, och
kurvan blir tre gånger så brant överallt.

::: formel "Derivatan av $f(x) = kx^n$"
$$
f(x) = kx^n \quad\Rightarrow\quad f'(x) = nkx^{n-1}
$$

- $k$ = koefficient (ett tal)
- $n$ = exponent (ett positivt heltal)

::: härledning "Härledning — Derivatan av $kx^n$"
Vi sätter in $f(x) = kx^n$ i ändringskvoten. Koefficienten $k$ finns i båda
termerna i täljaren och kan brytas ut:

$$
\begin{aligned}
&\frac{f(x+h) - f(x)}{h} \\
&= \frac{k(x+h)^n - kx^n}{h} \\
&= k \cdot \frac{(x+h)^n - x^n}{h}
\end{aligned}
$$

När $h$ går mot 0 går kvoten efter $k$ mot derivatan av $x^n$, alltså
$nx^{n-1}$. Därför är

$$
f'(x) = k \cdot nx^{n-1} = nkx^{n-1}
$$
:::
:::

Regeln gäller också när exponenten är 1. Eftersom $kx = kx^1$ och $x^0 = 1$ blir
derivatan

$$
f'(x) = 1 \cdot kx^{1-1} = kx^0 = k
$$

::: formel "Derivatan av $f(x) = kx$"
$$
f(x) = kx \quad\Rightarrow\quad f'(x) = k
$$
:::

Det stämmer med grafen: $y = kx$ är en rät linje, och den har lutningen $k$
överallt.

Står det ett tal i nämnaren är även det en koefficient. Funktionen
$f(x) = \dfrac{x^2}{3}$ kan till exempel skrivas $f(x) = \dfrac{1}{3}x^2$, med
koefficienten $\dfrac{1}{3}$. Därför deriverar vi täljaren och **behåller
nämnaren**.

::: formel "Derivatan av $f(x) = \dfrac{g(x)}{a}$"
$$
f(x) = \frac{g(x)}{a} \quad\Rightarrow\quad f'(x) = \frac{g'(x)}{a}
$$

- $g(x)$ = täljaren, en funktion av $x$
- $a$ = nämnaren, ett tal skilt från noll
:::

## Derivatan av konstanta funktioner

En konstant funktion, till exempel $f(x) = 5$, har samma värde för alla $x$.
Grafen är en vågrät linje, och den har lutningen 0 överallt.

::: formel "Derivatan av $f(x) = a$"
$$
f(x) = a \quad\Rightarrow\quad f'(x) = 0
$$

- $a$ = konstant (ett tal)

::: härledning "Härledning — Derivatan av en konstant"
En konstant funktion har värdet $a$ för alla $x$, så både $f(x+h)$ och $f(x)$ är
lika med $a$:

$$
f'(x) = \lim_{h \to 0} \frac{a - a}{h} = \lim_{h \to 0} \frac{0}{h} = 0
$$
:::
:::

## Reglerna samlade

::: formel "Deriveringsregler"
$$
\begin{array}{ll}
f(x) = x^n & f'(x) = nx^{n-1} \\[6pt]
f(x) = kx^n & f'(x) = nkx^{n-1} \\[6pt]
f(x) = kx & f'(x) = k \\[6pt]
f(x) = a & f'(x) = 0 \\[6pt]
f(x) = \dfrac{g(x)}{a} & f'(x) = \dfrac{g'(x)}{a}
\end{array}
$$
:::

Funktionen behöver inte heta $f$. Derivatan av $g(x)$ skrivs $g'(x)$, och
derivatan av $y$ skrivs $y'$.

::: exempel "Exempel 1 — Derivera med deriveringsreglerna (Grund)"
hjälpmedel: utan
**Derivera<br>a)&nbsp;$f(x) = x^7$&emsp;&emsp;b)&nbsp;$y = 3x^5$&emsp;&emsp;c)&nbsp;$f(x) = 27$&emsp;&emsp;d)&nbsp;$g(x) = 12x$&emsp;&emsp;e)&nbsp;$f(x) = \dfrac{x^4}{5}$<br>f)&nbsp;$f(x) = \dfrac{9\pi^2\left(4 + \lg 90\right)^{\sqrt{2}}}{5\lg 2 - \sqrt{3} + 8\pi}$**

::: handskrift
typ: derivregler
:::

::: textlosning
**a)** Vi multiplicerar ned exponenten 7. Den nya exponenten är $7 - 1 = 6$.

$$
f'(x) = 7x^{7-1} = 7x^6
$$

**Svar:** $f'(x) = 7x^6$

**b)** Vi multiplicerar ned exponenten 5 till koefficienten 3. Den nya
exponenten är $5 - 1 = 4$.

$$
y' = 5 \cdot 3x^{5-1} = 15x^4
$$

**Svar:** $y' = 15x^4$

**c)** Uttrycket innehåller inget $x$. Funktionen är konstant, och derivatan
är 0.

**Svar:** $f'(x) = 0$

**d)** Funktionen har formen $kx$ med $k = 12$, så derivatan är koefficienten 12.

**Svar:** $g'(x) = 12$

**e)** Vi deriverar täljaren $x^4$ och behåller nämnaren 5.

$$
f'(x) = \frac{4x^{4-1}}{5} = \frac{4x^3}{5}
$$

**Svar:** $f'(x) = \dfrac{4x^3}{5}$

**f)** Uttrycket ser krångligt ut, men det finns inget $x$ någonstans i det.
$\pi$, $\sqrt{2}$, $\sqrt{3}$, $\lg 2$ och $\lg 90$ är alla bestämda tal, och då
är hela uttrycket ett enda tal. Funktionen är konstant, och derivatan är 0.

**Svar:** $f'(x) = 0$
:::
:::

## Derivatans värde i en punkt

När derivatan är bestämd får vi kurvans lutning i en punkt genom att sätta in
punktens $x$-värde.

::: tips "Bestäm derivatans värde i en punkt"
1. Bestäm derivatan $f'(x)$ med deriveringsreglerna.
2. Sätt in $x = a$ i derivatan och beräkna $f'(a)$.
:::

::: exempel "Exempel 2 — Derivatans värde i en punkt (Grund)"
hjälpmedel: utan
**Bestäm $f'(3)$ för $f(x) = 4x^2$.**

::: handskrift
typ: derivvarde
:::

::: textlosning
Vi deriverar först:

$$
f'(x) = 2 \cdot 4x = 8x
$$

Sedan sätter vi in $x = 3$ i derivatan:

$$
f'(3) = 8 \cdot 3 = 24
$$

**Svar:** $f'(3) = 24$
:::
:::

Kurvan $y = 4x^2$ har alltså lutningen 24 i punkten där $x = 3$. Sätt aldrig in
$x$-värdet före deriveringen. $f(3) = 4 \cdot 3^2 = 36$ är ett tal, och derivatan
av ett tal är 0.

::: sammanfattning "Sammanfattning"

::: sampunkt "Potensregeln"
- $f(x) = x^n$ ger $f'(x) = nx^{n-1}$.
- **Multiplicera ned exponenten** framför och **minska exponenten med 1**.
- Exempel: $f(x) = x^7$ ger $f'(x) = 7x^6$.
:::

::: sampunkt "Med koefficient"
- $f(x) = kx^n$ ger $f'(x) = nkx^{n-1}$. Koefficienten följer med.
- Exempel: $y = 3x^5$ ger $y' = 5 \cdot 3x^4 = 15x^4$.
- $f(x) = kx$ ger $f'(x) = k$. En rät linje har samma lutning överallt.
:::

::: sampunkt "Konstanter och tal i nämnaren"
- $f(x) = a$ ger $f'(x) = 0$. En vågrät linje har lutningen 0.
- Finns det inget $x$ i uttrycket är det en konstant, hur krångligt det än ser ut.
- $f(x) = \dfrac{g(x)}{a}$ ger $f'(x) = \dfrac{g'(x)}{a}$. Derivera täljaren och behåll nämnaren.
:::

::: sampunkt "Derivatans värde i en punkt"
1. Bestäm $f'(x)$ med deriveringsreglerna.
2. Sätt in $x = a$ i derivatan. Då får du kurvans lutning där.
- Exempel: $f(x) = 4x^2$ ger $f'(x) = 8x$ och $f'(3) = 8 \cdot 3 = 24$.
:::

:::
