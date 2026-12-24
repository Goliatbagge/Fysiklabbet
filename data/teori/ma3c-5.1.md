---
id: ma3c-5.1
title: Primitiva funktioner
course: Matematik fortsättning nivå 1c
chapter: Integraler
chapterNumber: 5
section: '5.1'
---

# Primitiva funktioner

Hittills har vi utgått från en funktion och tagit fram derivatan. Nu går vi åt andra
hållet: vi känner till derivatan och söker funktionen.

Vilken funktion har till exempel derivatan $2x$? Från deriveringsreglerna vet vi att
$x^2$ har derivatan $2x$. Vi säger att $x^2$ är en **primitiv funktion** till $2x$.

::: formel "Primitiv funktion"
$F(x)$ är en primitiv funktion till $f(x)$ om

$$
F'(x) = f(x)
$$
:::

Den primitiva funktionen skrivs alltså med stor bokstav. Utgår vi från en derivata tar vi
i stället bort ett derivatatecken: $f(x)$ är en primitiv funktion till $f'(x)$, och
$f'(x)$ är en primitiv funktion till $f''(x)$. Ibland används också ordet antiderivata.

## En eller samtliga primitiva funktioner

Också $x^2 + 4$ och $x^2 - 4$ har derivatan $2x$, eftersom en konstant har derivatan 0.
Funktionen $f(x) = 2x$ har alltså många primitiva funktioner. I figuren är tre av dem
ritade. I punkterna där $x = 1$ har alla tre graferna lutningen $f(1) = 2$:

::: figur
<svg viewBox="0 0 264 268" width="356" height="362" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="Graferna till x² + 4, x² och x² − 4. Tangenterna i de tre punkterna där x = 1 är parallella."><line x1="6" y1="176" x2="222" y2="176" stroke="#1f2530" stroke-width="1.4"/><polygon points="230,176 222,179.8 222,172.2" fill="#1f2530"/><line x1="118" y1="262" x2="118" y2="14" stroke="#1f2530" stroke-width="1.4"/><polygon points="118,6 121.8,14 114.2,14" fill="#1f2530"/><text x="226" y="193" text-anchor="middle" font-size="14" fill="#1f2530"><tspan font-style="italic">x</tspan></text><text x="108" y="16" text-anchor="end" font-size="14" fill="#1f2530"><tspan font-style="italic">y</tspan></text><line x1="158" y1="91" x2="158" y2="176" stroke="#1f2530" stroke-width="1.2" stroke-dasharray="4 3"/><line x1="158" y1="176" x2="158" y2="227" stroke="#1f2530" stroke-width="1.2" stroke-dasharray="4 3"/><polyline points="24.0,14.1 25.6,17.2 27.1,20.3 28.7,23.3 30.3,26.2 31.8,29.1 33.4,32.0 35.0,34.7 36.5,37.5 38.1,40.2 39.7,42.8 41.2,45.4 42.8,47.9 44.4,50.4 45.9,52.8 47.5,55.2 49.1,57.5 50.6,59.8 52.2,62.0 53.8,64.2 55.3,66.3 56.9,68.3 58.5,70.3 60.0,72.3 61.6,74.2 63.2,76.1 64.7,77.9 66.3,79.6 67.9,81.3 69.4,82.9 71.0,84.5 72.6,86.1 74.1,87.6 75.7,89.0 77.3,90.4 78.8,91.7 80.4,93.0 82.0,94.2 83.5,95.4 85.1,96.5 86.7,97.6 88.2,98.6 89.8,99.6 91.4,100.5 92.9,101.3 94.5,102.1 96.1,102.9 97.6,103.6 99.2,104.2 100.8,104.8 102.3,105.4 103.9,105.9 105.5,106.3 107.0,106.7 108.6,107.1 110.2,107.3 111.7,107.6 113.3,107.8 114.9,107.9 116.4,108.0 118.0,108.0 119.6,108.0 121.1,107.9 122.7,107.8 124.3,107.6 125.8,107.3 127.4,107.1 129.0,106.7 130.5,106.3 132.1,105.9 133.7,105.4 135.2,104.8 136.8,104.2 138.4,103.6 139.9,102.9 141.5,102.1 143.1,101.3 144.6,100.5 146.2,99.6 147.8,98.6 149.3,97.6 150.9,96.5 152.5,95.4 154.0,94.2 155.6,93.0 157.2,91.7 158.7,90.4 160.3,89.0 161.9,87.6 163.4,86.1 165.0,84.5 166.6,82.9 168.1,81.3 169.7,79.6 171.3,77.9 172.8,76.1 174.4,74.2 176.0,72.3 177.5,70.3 179.1,68.3 180.7,66.3 182.2,64.2 183.8,62.0 185.4,59.8 186.9,57.5 188.5,55.2 190.1,52.8 191.6,50.4 193.2,47.9 194.8,45.4 196.3,42.8 197.9,40.2 199.5,37.5 201.0,34.7 202.6,32.0 204.2,29.1 205.7,26.2 207.3,23.3 208.9,20.3 210.4,17.2 212.0,14.1" fill="none" stroke="#2563c9" stroke-width="2.2" stroke-linejoin="round"/><line x1="130" y1="114.8" x2="186" y2="67.2" stroke="#c8324a" stroke-width="1.8"/><circle cx="158" cy="91" r="4" fill="#1f2530"/><text x="220" y="19.11749999999998" text-anchor="start" font-size="14" fill="#2563c9"><tspan font-style="italic">x</tspan>² + 4</text><polyline points="24.0,82.1 25.6,85.2 27.1,88.3 28.7,91.3 30.3,94.2 31.8,97.1 33.4,100.0 35.0,102.7 36.5,105.5 38.1,108.2 39.7,110.8 41.2,113.4 42.8,115.9 44.4,118.4 45.9,120.8 47.5,123.2 49.1,125.5 50.6,127.8 52.2,130.0 53.8,132.2 55.3,134.3 56.9,136.3 58.5,138.3 60.0,140.3 61.6,142.2 63.2,144.1 64.7,145.9 66.3,147.6 67.9,149.3 69.4,150.9 71.0,152.5 72.6,154.1 74.1,155.6 75.7,157.0 77.3,158.4 78.8,159.7 80.4,161.0 82.0,162.2 83.5,163.4 85.1,164.5 86.7,165.6 88.2,166.6 89.8,167.6 91.4,168.5 92.9,169.3 94.5,170.1 96.1,170.9 97.6,171.6 99.2,172.2 100.8,172.8 102.3,173.4 103.9,173.9 105.5,174.3 107.0,174.7 108.6,175.1 110.2,175.3 111.7,175.6 113.3,175.8 114.9,175.9 116.4,176.0 118.0,176.0 119.6,176.0 121.1,175.9 122.7,175.8 124.3,175.6 125.8,175.3 127.4,175.1 129.0,174.7 130.5,174.3 132.1,173.9 133.7,173.4 135.2,172.8 136.8,172.2 138.4,171.6 139.9,170.9 141.5,170.1 143.1,169.3 144.6,168.5 146.2,167.6 147.8,166.6 149.3,165.6 150.9,164.5 152.5,163.4 154.0,162.2 155.6,161.0 157.2,159.7 158.7,158.4 160.3,157.0 161.9,155.6 163.4,154.1 165.0,152.5 166.6,150.9 168.1,149.3 169.7,147.6 171.3,145.9 172.8,144.1 174.4,142.2 176.0,140.3 177.5,138.3 179.1,136.3 180.7,134.3 182.2,132.2 183.8,130.0 185.4,127.8 186.9,125.5 188.5,123.2 190.1,120.8 191.6,118.4 193.2,115.9 194.8,113.4 196.3,110.8 197.9,108.2 199.5,105.5 201.0,102.7 202.6,100.0 204.2,97.1 205.7,94.2 207.3,91.3 208.9,88.3 210.4,85.2 212.0,82.1" fill="none" stroke="#2563c9" stroke-width="2.2" stroke-linejoin="round"/><line x1="130" y1="182.8" x2="186" y2="135.2" stroke="#c8324a" stroke-width="1.8"/><circle cx="158" cy="159" r="4" fill="#1f2530"/><text x="220" y="87.11749999999998" text-anchor="start" font-size="14" fill="#2563c9"><tspan font-style="italic">x</tspan>²</text><polyline points="24.0,150.1 25.6,153.2 27.1,156.3 28.7,159.3 30.3,162.2 31.8,165.1 33.4,168.0 35.0,170.7 36.5,173.5 38.1,176.2 39.7,178.8 41.2,181.4 42.8,183.9 44.4,186.4 45.9,188.8 47.5,191.2 49.1,193.5 50.6,195.8 52.2,198.0 53.8,200.2 55.3,202.3 56.9,204.3 58.5,206.3 60.0,208.3 61.6,210.2 63.2,212.1 64.7,213.9 66.3,215.6 67.9,217.3 69.4,218.9 71.0,220.5 72.6,222.1 74.1,223.6 75.7,225.0 77.3,226.4 78.8,227.7 80.4,229.0 82.0,230.2 83.5,231.4 85.1,232.5 86.7,233.6 88.2,234.6 89.8,235.6 91.4,236.5 92.9,237.3 94.5,238.1 96.1,238.9 97.6,239.6 99.2,240.2 100.8,240.8 102.3,241.4 103.9,241.9 105.5,242.3 107.0,242.7 108.6,243.1 110.2,243.3 111.7,243.6 113.3,243.8 114.9,243.9 116.4,244.0 118.0,244.0 119.6,244.0 121.1,243.9 122.7,243.8 124.3,243.6 125.8,243.3 127.4,243.1 129.0,242.7 130.5,242.3 132.1,241.9 133.7,241.4 135.2,240.8 136.8,240.2 138.4,239.6 139.9,238.9 141.5,238.1 143.1,237.3 144.6,236.5 146.2,235.6 147.8,234.6 149.3,233.6 150.9,232.5 152.5,231.4 154.0,230.2 155.6,229.0 157.2,227.7 158.7,226.4 160.3,225.0 161.9,223.6 163.4,222.1 165.0,220.5 166.6,218.9 168.1,217.3 169.7,215.6 171.3,213.9 172.8,212.1 174.4,210.2 176.0,208.3 177.5,206.3 179.1,204.3 180.7,202.3 182.2,200.2 183.8,198.0 185.4,195.8 186.9,193.5 188.5,191.2 190.1,188.8 191.6,186.4 193.2,183.9 194.8,181.4 196.3,178.8 197.9,176.2 199.5,173.5 201.0,170.7 202.6,168.0 204.2,165.1 205.7,162.2 207.3,159.3 208.9,156.3 210.4,153.2 212.0,150.1" fill="none" stroke="#2563c9" stroke-width="2.2" stroke-linejoin="round"/><line x1="130" y1="250.8" x2="186" y2="203.2" stroke="#c8324a" stroke-width="1.8"/><circle cx="158" cy="227" r="4" fill="#1f2530"/><text x="220" y="149.11749999999998" text-anchor="start" font-size="14" fill="#2563c9"><tspan font-style="italic">x</tspan>² − 4</text><text x="165" y="193" text-anchor="start" font-size="14" fill="#1f2530">1</text></svg>
:::

Väljer vi ett annat $x$ blir lutningen en annan, men den är fortfarande densamma för alla
graferna. Det enda som skiljer dem åt är hur högt de ligger. Därför kan alla primitiva
funktioner till $2x$ skrivas $x^2 + C$, där $C$ är en konstant.

::: formel "Samtliga primitiva funktioner"
Är $F(x)$ en primitiv funktion till $f(x)$ skrivs samtliga primitiva funktioner

$$
F(x) + C
$$

- $C$ = en konstant, som kan vara vilket tal som helst
:::

Läs därför frågan noga. Söks **en** primitiv funktion räcker det med $x^2$. Söks
**samtliga** primitiva funktioner är svaret $x^2 + C$.

::: exempel "Exempel 1 — En och samtliga primitiva funktioner (Grund)"
hjälpmedel: utan
**Ange för funktionen $f(x) = 3x^2$<br>a) en primitiv funktion&emsp;&emsp;b) samtliga primitiva funktioner**

::: handskrift
typ: enprimitiv
:::

::: textlosning
**a)** Vi söker en funktion som har derivatan $3x^2$. Enligt deriveringsreglerna har $x^3$
derivatan $3x^2$.

**Svar:** $F(x) = x^3$

**b)** Vi lägger till konstanten $C$, som försvinner när man deriverar.

**Svar:** $F(x) = x^3 + C$
:::
:::

## Regler för primitiva funktioner

Ibland ser vi direkt vilken den primitiva funktionen är. Annars finns det regler, precis
som när vi deriverar.

::: formel "Regler för primitiva funktioner"
$$
\begin{array}{ll}
f(x) = x^n & F(x) = \dfrac{x^{n+1}}{n+1} \\[1.2em]
f(x) = a & F(x) = ax \\[0.6em]
f(x) = e^{kx} & F(x) = \dfrac{e^{kx}}{k}
\end{array}
$$

- $n$ = exponent, som inte får vara $-1$
- $a$ = konstant
- $k$ = koefficienten i exponenten, som inte får vara 0

::: härledning "Härledning: derivera tillbaka"
Vi deriverar $F(x)$ och kontrollerar att vi får $f(x)$.

**Potensfunktionen:** nämnaren $n + 1$ är bara ett tal. Potensregeln ger

$$
F'(x) = \frac{(n+1) \cdot x^n}{n+1} = x^n
$$

För $n = -1$ blir nämnaren 0. Därför går regeln inte att använda på
$x^{-1} = \dfrac{1}{x}$.

**Konstanten:** $F(x) = ax$ har derivatan $a$.

**Exponentialfunktionen:** nämnaren $k$ är bara ett tal, och $e^{kx}$ har derivatan
$k \cdot e^{kx}$:

$$
F'(x) = \frac{k \cdot e^{kx}}{k} = e^{kx}
$$
:::
:::

::: tips "Reglerna med ord"
- **Potens:** öka exponenten med 1 och dividera med den nya exponenten.
- **Konstant:** multiplicera med $x$.
- **Exponentialfunktion med basen $e$:** skriv av funktionen och dividera med
  koefficienten i exponenten.
:::

En koefficient framför funktionen står kvar, och en funktion med flera termer tar vi term
för term. Det är samma sak som när vi deriverar.

Det går alltid att kontrollera svaret: derivera $F(x)$ och se efter att du får $f(x)$.

::: exempel "Exempel 2 — Bestäm en primitiv funktion (Grund)"
hjälpmedel: utan
**Bestäm en primitiv funktion till<br>a)&nbsp;$f(x) = 5$&emsp;&emsp;b)&nbsp;$f(x) = 14x^2 - 3$&emsp;&emsp;c)&nbsp;$f(x) = e^{4x}$**

::: handskrift
typ: bestamprimitiv
:::

::: textlosning
**a)** Funktionen är en konstant. Vi multiplicerar den med $x$.

**Svar:** $F(x) = 5x$

**b)** Vi tar en term i taget.

I $14x^2$ ökar vi exponenten med 1, till 3, och dividerar med 3. Koefficienten 14 står
kvar. Konstanten $-3$ multiplicerar vi med $x$:

$$
F(x) = \frac{14x^3}{3} - 3x
$$

Kontroll genom derivering:

$$
F'(x) = \frac{3 \cdot 14x^2}{3} - 3 = 14x^2 - 3
$$

Det är $f(x)$, så svaret stämmer.

**Svar:** $F(x) = \dfrac{14x^3}{3} - 3x$

**c)** Koefficienten i exponenten är 4. Vi skriver av funktionen och dividerar med 4:

$$
F(x) = \frac{e^{4x}}{4}
$$

**Svar:** $F(x) = \dfrac{e^{4x}}{4}$
:::
:::

::: exempel "Exempel 3 — Bestäm samtliga primitiva funktioner (Grund)"
hjälpmedel: utan
**Bestäm samtliga primitiva funktioner till<br>a)&nbsp;$f(x) = 6x$&emsp;&emsp;b)&nbsp;$f(x) = 6e^{3x}$**

::: handskrift
typ: samtligaprim3c
:::

::: textlosning
**a)** Termen $6x$ är $6x^1$. Vi ökar exponenten med 1, till 2, och dividerar med 2.
Samtliga primitiva funktioner söks, så vi lägger till $C$:

$$
F(x) = \frac{6x^2}{2} + C = 3x^2 + C
$$

**Svar:** $F(x) = 3x^2 + C$

**b)** Koefficienten 6 står kvar. Vi skriver av funktionen, dividerar med 3, som är
koefficienten i exponenten, och lägger till $C$:

$$
F(x) = \frac{6e^{3x}}{3} + C = 2e^{3x} + C
$$

**Svar:** $F(x) = 2e^{3x} + C$
:::
:::

## Skriv om till potenser först

Regeln för potenser gäller också när exponenten är negativ eller ett bråk, bara den inte
är $-1$. Står $x$ i nämnaren eller under ett rottecken skriver vi därför först om
funktionen till en potens. Parenteser utvecklar vi, och bråk delar vi upp i termer.

::: exempel "Exempel 4 — Nämnare och rottecken (Mellan)"
hjälpmedel: utan
**Bestäm en primitiv funktion till<br>a)&nbsp;$f(x) = \dfrac{10}{x^2}$&emsp;&emsp;b)&nbsp;$f(x) = 3\sqrt{x}$**

::: handskrift
typ: primomskriv
:::

::: textlosning
**a)** Vi skriver om bråket till en potens:

$$
f(x) = \frac{10}{x^2} = 10x^{-2}
$$

Exponenten ökar med 1. Den nya exponenten är $-2 + 1 = -1$, och den dividerar vi med:

$$
F(x) = \frac{10x^{-1}}{-1} = -10x^{-1} = -\frac{10}{x}
$$

**Svar:** $F(x) = -\dfrac{10}{x}$

**b)** Kvadratroten har exponenten $\dfrac{1}{2}$:

$$
f(x) = 3\sqrt{x} = 3x^{\frac{1}{2}}
$$

Den nya exponenten är $\dfrac{1}{2} + 1 = \dfrac{3}{2}$. Att dividera med $\dfrac{3}{2}$
är samma sak som att multiplicera med $\dfrac{2}{3}$:

$$
F(x) = \frac{2}{3} \cdot 3x^{\frac{3}{2}} = 2x^{\frac{3}{2}}
$$

Kontroll: $F'(x) = \dfrac{3}{2} \cdot 2x^{\frac{1}{2}} = 3\sqrt{x}$. Det stämmer.

**Svar:** $F(x) = 2x^{\frac{3}{2}}$
:::
:::

::: sammanfattning "Sammanfattning"

::: sampunkt "Primitiv funktion"
- $F(x)$ är en **primitiv funktion** till $f(x)$ om $F'(x) = f(x)$.
- $f(x)$ är en primitiv funktion till $f'(x)$.
- Kontrollera svaret genom att derivera.
:::

::: sampunkt "En eller samtliga"
- **En** primitiv funktion till $2x$ är $x^2$.
- **Samtliga** skrivs $x^2 + C$, där $C$ är en konstant.
- Konstanten försvinner när man deriverar.
:::

::: sampunkt "Regler"
- $x^n$ ger $\dfrac{x^{n+1}}{n+1}$, om $n$ inte är $-1$.
- Konstanten $a$ ger $ax$.
- $e^{kx}$ ger $\dfrac{e^{kx}}{k}$.
:::

::: sampunkt "Så gör du"
- Koefficienten står kvar, och varje term tas för sig.
- $14x^2 - 3$ ger $\dfrac{14x^3}{3} - 3x$.
- Skriv först om till potenser: $\dfrac{10}{x^2} = 10x^{-2}$ och $\sqrt{x} = x^{\frac{1}{2}}$.
:::

:::
