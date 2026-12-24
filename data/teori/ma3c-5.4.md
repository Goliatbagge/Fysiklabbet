---
id: ma3c-5.4
title: Integralkalkylens fundamentalsats
course: Matematik fortsättning nivå 1c
chapter: Integraler
chapterNumber: 5
section: '5.4'
---

# Integralkalkylens fundamentalsats

Består området av rektanglar och trianglar kan vi räkna ut integralen med hjälp av grafen.
För en böjd graf behövs en annan metod. Då använder vi primitiva funktioner.

Vi tar en bil som exempel. Efter $t$ sekunder är hastigheten $v(t) = 2t$ m/s. Hur långt kör
bilen från $t = 1$ till $t = 3$?

**Med en primitiv funktion.** Sträckan är en primitiv funktion till hastigheten, här
$s(t) = t^2$. Från $t = 1$ till $t = 3$ kör bilen alltså

$$
s(3) - s(1) = 3^2 - 1^2 = 9 - 1 = 8 \text{ meter}
$$

**Med arean.** Den smala rektangeln i figuren har arean $v \cdot \Delta t$, hastigheten gånger
tiden. Det är sträckan under den korta tiden $\Delta t$. Hela sträckan är alla sådana
rektanglar tillsammans, alltså arean under grafen:

::: figur
<svg viewBox="0 0 296 265" width="370" height="331" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="Grafen till v(t) = 2t, en rät linje från origo. Området under grafen från t = 1 till t = 3 är skuggat. En smal rektangel i området har bredden Δt och höjden v."><polygon points="108,242 108,182 110.5,179.3 113,176.7 115.5,174 118,171.3 120.4,168.7 122.9,166 125.4,163.3 127.9,160.7 130.4,158 132.9,155.3 135.4,152.7 137.9,150 140.4,147.3 142.8,144.7 145.3,142 147.8,139.3 150.3,136.7 152.8,134 155.3,131.3 157.8,128.7 160.3,126 162.8,123.3 165.2,120.7 167.7,118 170.2,115.3 172.7,112.7 175.2,110 177.7,107.3 180.2,104.7 182.7,102 185.2,99.3 187.6,96.7 190.1,94 192.6,91.3 195.1,88.7 197.6,86 200.1,83.3 202.6,80.7 205.1,78 207.6,75.3 210,72.7 212.5,70 215,67.3 217.5,64.7 220,62 220,242" fill="#2563c9" fill-opacity="0.2"/><line x1="108" y1="242" x2="108" y2="182" stroke="#2563c9" stroke-width="1.4"/><line x1="220" y1="242" x2="220" y2="62" stroke="#2563c9" stroke-width="1.4"/><rect x="164" y="116" width="11.2" height="126" fill="#c8324a" fill-opacity="0.35" stroke="#c8324a" stroke-width="1.2"/><line x1="38" y1="242" x2="281.6" y2="242" stroke="#1f2530" stroke-width="1.4"/><polygon points="289.6,242 281.6,245.8 281.6,238.2" fill="#1f2530"/><line x1="52" y1="252.5" x2="52" y2="14" stroke="#1f2530" stroke-width="1.4"/><polygon points="52,6 55.8,14 48.2,14" fill="#1f2530"/><text x="285.6" y="233" text-anchor="middle" font-size="16" fill="#1f2530"><tspan font-style="italic">t</tspan></text><text x="285.6" y="262" text-anchor="middle" font-size="16" fill="#1f2530">s</text><text x="61" y="16" text-anchor="start" font-size="16" fill="#1f2530"><tspan font-style="italic">v</tspan></text><text x="43" y="16" text-anchor="end" font-size="16" fill="#1f2530">m/s</text><polyline points="52,242 54.5,239.3 57,236.7 59.5,234 62,231.3 64.5,228.6 67,226 69.5,223.3 72,220.6 74.5,217.9 77,215.3 79.5,212.6 82,209.9 84.5,207.2 86.9,204.6 89.4,201.9 91.9,199.2 94.4,196.5 96.9,193.9 99.4,191.2 101.9,188.5 104.4,185.8 106.9,183.2 109.4,180.5 111.9,177.8 114.4,175.1 116.9,172.5 119.4,169.8 121.9,167.1 124.4,164.4 126.9,161.8 129.4,159.1 131.9,156.4 134.4,153.7 136.9,151.1 139.4,148.4 141.9,145.7 144.4,143 146.9,140.4 149.4,137.7 151.9,135 154.4,132.3 156.8,129.7 159.3,127 161.8,124.3 164.3,121.6 166.8,119 169.3,116.3 171.8,113.6 174.3,110.9 176.8,108.3 179.3,105.6 181.8,102.9 184.3,100.2 186.8,97.6 189.3,94.9 191.8,92.2 194.3,89.5 196.8,86.9 199.3,84.2 201.8,81.5 204.3,78.8 206.8,76.2 209.3,73.5 211.8,70.8 214.3,68.1 216.8,65.5 219.3,62.8 221.8,60.1 224.3,57.4 226.7,54.8 229.2,52.1 231.7,49.4 234.2,46.7 236.7,44.1 239.2,41.4 241.7,38.7 244.2,36 246.7,33.4 249.2,30.7 251.7,28 254.2,25.3 256.7,22.7 259.2,20" fill="none" stroke="#2563c9" stroke-width="2.2" stroke-linejoin="round"/><line x1="108" y1="239" x2="108" y2="245" stroke="#1f2530" stroke-width="1.4"/><text x="108" y="262" text-anchor="middle" font-size="16" fill="#1f2530">1</text><line x1="220" y1="239" x2="220" y2="245" stroke="#1f2530" stroke-width="1.4"/><text x="220" y="262" text-anchor="middle" font-size="16" fill="#1f2530">3</text><text x="169.6" y="262" text-anchor="middle" font-size="16" fill="#c8324a">Δ<tspan font-style="italic">t</tspan></text><line x1="49" y1="182" x2="55" y2="182" stroke="#1f2530" stroke-width="1.4"/><text x="45" y="187" text-anchor="end" font-size="16" fill="#1f2530">2</text><line x1="49" y1="122" x2="55" y2="122" stroke="#1f2530" stroke-width="1.4"/><text x="45" y="127" text-anchor="end" font-size="16" fill="#1f2530">4</text><line x1="49" y1="62" x2="55" y2="62" stroke="#1f2530" stroke-width="1.4"/><text x="45" y="67" text-anchor="end" font-size="16" fill="#1f2530">6</text><text x="127.6" y="62" text-anchor="start" font-size="16" fill="#2563c9"><tspan font-style="italic">v</tspan>(<tspan font-style="italic">t</tspan>) = 2<tspan font-style="italic">t</tspan></text></svg>
:::

Området är en rektangel med arean $2 \cdot 2 = 4$ och en triangel med arean
$\dfrac{2 \cdot 4}{2} = 4$. Tillsammans blir det 8, samma svar som med den primitiva
funktionen:

$$
\int_1^3 2t\, dt = s(3) - s(1) = 8
$$

Sambandet gäller inte bara för hastigheter. En integral är alltid skillnaden mellan två värden
på en primitiv funktion:

::: formel "Integralkalkylens fundamentalsats"
$$
\int_a^b f(x)\, dx = \Big[F(x)\Big]_a^b = F(b) - F(a)
$$

- $F(x)$ = en primitiv funktion till $f(x)$

::: härledning "Härledning — integralkalkylens fundamentalsats"
Vi går från $x = a$ till $x = b$ i små steg med bredden $\Delta x$.

Lutningen på grafen till $F$ är $F'(x) = f(x)$. När $x$ ökar med det lilla steget $\Delta x$
ökar därför $F(x)$ med ungefär lutningen gånger steget:

$$
\Delta F \approx f(x) \cdot \Delta x
$$

Det är också arean av en smal rektangel under grafen till $f$.

Vi lägger ihop alla små ökningar från $x = a$ till $x = b$. Tillsammans är de hela ökningen
av $F$:

$$
F(b) - F(a) \approx \sum f(x) \cdot \Delta x
$$

När $\Delta x$ går mot 0 blir högerledet integralen, och sambandet blir exakt:

$$
F(b) - F(a) = \int_a^b f(x)\, dx
$$
:::
:::

::: tips "Beräkna en integral"
1. Ta fram en primitiv funktion $F(x)$. Skriv den inom klammer med gränserna.
2. Sätt in den **övre** gränsen.
3. Subtrahera det du får med den **undre** gränsen. Skriv det inom **parentes**.
:::

::: exempel "Exempel 1 — Beräkna integraler (Grund)"
hjälpmedel: utan
**Beräkna<br>a)&nbsp;$\displaystyle\int_1^2 3x^2\, dx$&emsp;&emsp;b)&nbsp;$\displaystyle\int_1^5 (x^2 - 4)\, dx$.**

::: handskrift
typ: berknaintegraler
:::

::: textlosning
**a)** En primitiv funktion till $3x^2$ är $x^3$:

$$
\int_1^2 3x^2\, dx = \Big[x^3\Big]_1^2
$$

Vi sätter in den övre gränsen 2 och subtraherar värdet för den undre gränsen 1:

$$
2^3 - 1^3 = 8 - 1 = 7
$$

**Svar:** $7$

**b)** En primitiv funktion till $x^2 - 4$ är $\dfrac{x^3}{3} - 4x$:

$$
\int_1^5 (x^2 - 4)\, dx = \left[\frac{x^3}{3} - 4x\right]_1^5
$$

Vi sätter in gränserna. Den primitiva funktionen har två termer, så båda värdena skrivs
inom parentes:

$$
\left(\frac{5^3}{3} - 4 \cdot 5\right) - \left(\frac{1^3}{3} - 4 \cdot 1\right)
$$

$$
\left(\frac{125}{3} - 20\right) - \left(\frac{1}{3} - 4\right)
$$

Vi tar bort parenteserna. Minustecknet framför den andra parentesen ändrar tecknet på båda
termerna:

$$
\frac{125}{3} - 20 - \frac{1}{3} + 4
$$

$$
\frac{124}{3} - 16
$$

Vi skriver 16 som $\dfrac{48}{3}$:

$$
\frac{124}{3} - \frac{48}{3} = \frac{76}{3}
$$

**Svar:** $\dfrac{76}{3}$
:::
:::

## Konstanten $C$ behövs inte

En funktion har många primitiva funktioner. I en integral får vi samma värde vilken av dem vi
än väljer. Tar vi med $C$ i exempel 1a försvinner den:

$$
\Big[x^3 + C\Big]_1^2 = (2^3 + C) - (1^3 + C) = 8 + C - 1 - C = 7
$$

Därför väljer vi den enklaste primitiva funktionen, den med $C = 0$.

::: exempel "Exempel 2 — Negativ undre gräns (Mellan)"
hjälpmedel: utan
**Beräkna $\displaystyle\int_{-1}^{2} (3 - 2x)\, dx$.**

::: handskrift
typ: integralnegativ
:::

::: textlosning
En primitiv funktion till $3 - 2x$ är $3x - x^2$:

$$
\int_{-1}^{2} (3 - 2x)\, dx = \Big[3x - x^2\Big]_{-1}^{2}
$$

Vi sätter in gränserna. Talet $-1$ får en egen parentes:

$$
\left(3 \cdot 2 - 2^2\right) - \left(3 \cdot (-1) - (-1)^2\right)
$$

Eftersom $(-1)^2 = 1$ får vi

$$
(6 - 4) - (-3 - 1)
$$

$$
2 - (-4) = 2 + 4 = 6
$$

**Svar:** $6$
:::
:::

::: exempel "Exempel 3 — En integral med *e* (Mellan)"
hjälpmedel: utan
**Beräkna $\displaystyle\int_0^1 4e^{2x}\, dx$. Svara exakt.**

::: handskrift
typ: integralexp
:::

::: textlosning
En primitiv funktion får vi genom att dividera med 2, talet framför $x$ i exponenten:

$$
\int_0^1 4e^{2x}\, dx = \left[\frac{4e^{2x}}{2}\right]_0^1
$$

Vi förkortar:

$$
\Big[2e^{2x}\Big]_0^1
$$

Vi sätter in gränserna:

$$
2e^{2 \cdot 1} - 2e^{2 \cdot 0} = 2e^2 - 2e^0
$$

Den undre gränsen 0 ger inte värdet 0, eftersom $e^0 = 1$:

$$
2e^2 - 2 \cdot 1 = 2e^2 - 2
$$

**Svar:** $2e^2 - 2$
:::
:::

::: exempel "Exempel 4 — Bestäm en gräns (Mellan)"
hjälpmedel: utan
**Bestäm talet $a > 1$ så att $\displaystyle\int_1^a 2x\, dx = 24$.**

::: handskrift
typ: integralgrans
:::

::: textlosning
Vi beräknar integralen med $a$ som övre gräns:

$$
\int_1^a 2x\, dx = \Big[x^2\Big]_1^a = a^2 - 1^2 = a^2 - 1
$$

Integralen ska vara 24:

$$
a^2 - 1 = 24
$$

Vi adderar 1 till båda led:

$$
a^2 = 25
$$

Vi drar roten ur båda led:

$$
a = \pm\sqrt{25}
$$

$$
a = \pm 5
$$

Eftersom $a > 1$ är bara den positiva lösningen möjlig.

**Svar:** $a = 5$
:::
:::

::: sammanfattning "Sammanfattning"

::: sampunkt "Fundamentalsatsen"
- $\int_a^b f(x)\, dx = \Big[F(x)\Big]_a^b = F(b) - F(a)$
- $F$ är en primitiv funktion till $f$.
- Metoden kallas **integralkalkylens fundamentalsats**.
:::

::: sampunkt "Beräkna en integral"
1. Skriv en primitiv funktion inom klammer med gränserna.
2. Sätt in den **övre** gränsen.
3. Subtrahera värdet för den **undre** gränsen.
- $\int_1^2 3x^2\, dx = \Big[x^3\Big]_1^2 = 2^3 - 1^3 = 7$
:::

::: sampunkt "Glöm inte parentesen"
- Sätt parentes runt värdet för den undre gränsen när det har flera termer.
- Minustecknet ändrar tecknet på alla termer i parentesen.
- $-\left(\dfrac{1}{3} - 4\right) = -\dfrac{1}{3} + 4$
:::

::: sampunkt "Tänk på"
- Konstanten $C$ behövs inte. Den försvinner i subtraktionen.
- Den undre gränsen 0 ger inte alltid värdet 0. Till exempel är $e^0 = 1$.
- Integralen av hastigheten är sträckan.
:::

:::
