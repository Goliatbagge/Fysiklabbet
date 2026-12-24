---
id: ma3c-5.2
title: Primitiva funktioner med villkor
course: Matematik fortsättning nivå 1c
chapter: Integraler
chapterNumber: 5
section: '5.2'
---

# Primitiva funktioner med villkor

Samtliga primitiva funktioner till $f(x) = 2x$ skrivs $F(x) = x^2 + C$. Vet vi dessutom ett
värde på $F(x)$ kan vi bestämma $C$. Det kända värdet kallas ett **villkor**.

Villkoret $F(2) = 1$ betyder att grafen till $F$ går genom punkten $(2,\ 1)$. Bara en av
graferna gör det:

::: figur
<svg viewBox="0 0 248 268" width="335" height="362" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="Fyra av graferna till x² + C. Bara grafen med C = −3 går genom punkten (2, 1)."><line x1="6" y1="176" x2="222" y2="176" stroke="#1f2530" stroke-width="1.4"/><polygon points="230,176 222,179.8 222,172.2" fill="#1f2530"/><line x1="118" y1="262" x2="118" y2="14" stroke="#1f2530" stroke-width="1.4"/><polygon points="118,6 121.8,14 114.2,14" fill="#1f2530"/><text x="226" y="193" text-anchor="middle" font-size="14" fill="#1f2530"><tspan font-style="italic">x</tspan></text><text x="108" y="16" text-anchor="end" font-size="14" fill="#1f2530"><tspan font-style="italic">y</tspan></text><polyline points="24.0,14.1 25.6,17.2 27.1,20.3 28.7,23.3 30.3,26.2 31.8,29.1 33.4,32.0 35.0,34.7 36.5,37.5 38.1,40.2 39.7,42.8 41.2,45.4 42.8,47.9 44.4,50.4 45.9,52.8 47.5,55.2 49.1,57.5 50.6,59.8 52.2,62.0 53.8,64.2 55.3,66.3 56.9,68.3 58.5,70.3 60.0,72.3 61.6,74.2 63.2,76.1 64.7,77.9 66.3,79.6 67.9,81.3 69.4,82.9 71.0,84.5 72.6,86.1 74.1,87.6 75.7,89.0 77.3,90.4 78.8,91.7 80.4,93.0 82.0,94.2 83.5,95.4 85.1,96.5 86.7,97.6 88.2,98.6 89.8,99.6 91.4,100.5 92.9,101.3 94.5,102.1 96.1,102.9 97.6,103.6 99.2,104.2 100.8,104.8 102.3,105.4 103.9,105.9 105.5,106.3 107.0,106.7 108.6,107.1 110.2,107.3 111.7,107.6 113.3,107.8 114.9,107.9 116.4,108.0 118.0,108.0 119.6,108.0 121.1,107.9 122.7,107.8 124.3,107.6 125.8,107.3 127.4,107.1 129.0,106.7 130.5,106.3 132.1,105.9 133.7,105.4 135.2,104.8 136.8,104.2 138.4,103.6 139.9,102.9 141.5,102.1 143.1,101.3 144.6,100.5 146.2,99.6 147.8,98.6 149.3,97.6 150.9,96.5 152.5,95.4 154.0,94.2 155.6,93.0 157.2,91.7 158.7,90.4 160.3,89.0 161.9,87.6 163.4,86.1 165.0,84.5 166.6,82.9 168.1,81.3 169.7,79.6 171.3,77.9 172.8,76.1 174.4,74.2 176.0,72.3 177.5,70.3 179.1,68.3 180.7,66.3 182.2,64.2 183.8,62.0 185.4,59.8 186.9,57.5 188.5,55.2 190.1,52.8 191.6,50.4 193.2,47.9 194.8,45.4 196.3,42.8 197.9,40.2 199.5,37.5 201.0,34.7 202.6,32.0 204.2,29.1 205.7,26.2 207.3,23.3 208.9,20.3 210.4,17.2 212.0,14.1" fill="none" stroke="#9aa3b0" stroke-width="1.6" stroke-linejoin="round"/><polyline points="24.0,65.1 25.6,68.2 27.1,71.3 28.7,74.3 30.3,77.2 31.8,80.1 33.4,83.0 35.0,85.7 36.5,88.5 38.1,91.2 39.7,93.8 41.2,96.4 42.8,98.9 44.4,101.4 45.9,103.8 47.5,106.2 49.1,108.5 50.6,110.8 52.2,113.0 53.8,115.2 55.3,117.3 56.9,119.3 58.5,121.3 60.0,123.3 61.6,125.2 63.2,127.1 64.7,128.9 66.3,130.6 67.9,132.3 69.4,133.9 71.0,135.5 72.6,137.1 74.1,138.6 75.7,140.0 77.3,141.4 78.8,142.7 80.4,144.0 82.0,145.2 83.5,146.4 85.1,147.5 86.7,148.6 88.2,149.6 89.8,150.6 91.4,151.5 92.9,152.3 94.5,153.1 96.1,153.9 97.6,154.6 99.2,155.2 100.8,155.8 102.3,156.4 103.9,156.9 105.5,157.3 107.0,157.7 108.6,158.1 110.2,158.3 111.7,158.6 113.3,158.8 114.9,158.9 116.4,159.0 118.0,159.0 119.6,159.0 121.1,158.9 122.7,158.8 124.3,158.6 125.8,158.3 127.4,158.1 129.0,157.7 130.5,157.3 132.1,156.9 133.7,156.4 135.2,155.8 136.8,155.2 138.4,154.6 139.9,153.9 141.5,153.1 143.1,152.3 144.6,151.5 146.2,150.6 147.8,149.6 149.3,148.6 150.9,147.5 152.5,146.4 154.0,145.2 155.6,144.0 157.2,142.7 158.7,141.4 160.3,140.0 161.9,138.6 163.4,137.1 165.0,135.5 166.6,133.9 168.1,132.3 169.7,130.6 171.3,128.9 172.8,127.1 174.4,125.2 176.0,123.3 177.5,121.3 179.1,119.3 180.7,117.3 182.2,115.2 183.8,113.0 185.4,110.8 186.9,108.5 188.5,106.2 190.1,103.8 191.6,101.4 193.2,98.9 194.8,96.4 196.3,93.8 197.9,91.2 199.5,88.5 201.0,85.7 202.6,83.0 204.2,80.1 205.7,77.2 207.3,74.3 208.9,71.3 210.4,68.2 212.0,65.1" fill="none" stroke="#9aa3b0" stroke-width="1.6" stroke-linejoin="round"/><polyline points="78.0,261.0 76.7,259.8 75.3,258.6 73.9,257.4 72.6,256.1 71.3,254.8 69.9,253.4 68.5,252.0 67.2,250.6 65.8,249.1 64.5,247.6 63.1,246.0 61.8,244.4 60.5,242.8 59.1,241.1 57.8,239.4 56.4,237.7 55.0,235.9 53.7,234.1 52.3,232.2 51.0,230.3 49.7,228.4 48.3,226.4 46.9,224.4 45.6,222.3 44.3,220.2 42.9,218.1 41.5,215.9 40.2,213.7 38.8,211.4 37.5,209.1 36.1,206.8 34.8,204.5 33.5,202.0 32.1,199.6 30.8,197.1 29.4,194.6 28.0,192.0 26.7,189.4 25.3,186.8 24.0,184.1" fill="none" stroke="#9aa3b0" stroke-width="1.6" stroke-linejoin="round"/><polyline points="158.0,261.0 159.3,259.8 160.7,258.6 162.1,257.4 163.4,256.1 164.8,254.8 166.1,253.4 167.4,252.0 168.8,250.6 170.2,249.1 171.5,247.6 172.8,246.0 174.2,244.4 175.6,242.8 176.9,241.1 178.3,239.4 179.6,237.7 180.9,235.9 182.3,234.1 183.7,232.2 185.0,230.3 186.3,228.4 187.7,226.4 189.1,224.4 190.4,222.3 191.8,220.2 193.1,218.1 194.4,215.9 195.8,213.7 197.2,211.4 198.5,209.1 199.9,206.8 201.2,204.5 202.6,202.0 203.9,199.6 205.3,197.1 206.6,194.6 208.0,192.0 209.3,189.4 210.7,186.8 212.0,184.1" fill="none" stroke="#9aa3b0" stroke-width="1.6" stroke-linejoin="round"/><polyline points="24.0,133.1 25.6,136.2 27.1,139.3 28.7,142.3 30.3,145.2 31.8,148.1 33.4,151.0 35.0,153.7 36.5,156.5 38.1,159.2 39.7,161.8 41.2,164.4 42.8,166.9 44.4,169.4 45.9,171.8 47.5,174.2 49.1,176.5 50.6,178.8 52.2,181.0 53.8,183.2 55.3,185.3 56.9,187.3 58.5,189.3 60.0,191.3 61.6,193.2 63.2,195.1 64.7,196.9 66.3,198.6 67.9,200.3 69.4,201.9 71.0,203.5 72.6,205.1 74.1,206.6 75.7,208.0 77.3,209.4 78.8,210.7 80.4,212.0 82.0,213.2 83.5,214.4 85.1,215.5 86.7,216.6 88.2,217.6 89.8,218.6 91.4,219.5 92.9,220.3 94.5,221.1 96.1,221.9 97.6,222.6 99.2,223.2 100.8,223.8 102.3,224.4 103.9,224.9 105.5,225.3 107.0,225.7 108.6,226.1 110.2,226.3 111.7,226.6 113.3,226.8 114.9,226.9 116.4,227.0 118.0,227.0 119.6,227.0 121.1,226.9 122.7,226.8 124.3,226.6 125.8,226.3 127.4,226.1 129.0,225.7 130.5,225.3 132.1,224.9 133.7,224.4 135.2,223.8 136.8,223.2 138.4,222.6 139.9,221.9 141.5,221.1 143.1,220.3 144.6,219.5 146.2,218.6 147.8,217.6 149.3,216.6 150.9,215.5 152.5,214.4 154.0,213.2 155.6,212.0 157.2,210.7 158.7,209.4 160.3,208.0 161.9,206.6 163.4,205.1 165.0,203.5 166.6,201.9 168.1,200.3 169.7,198.6 171.3,196.9 172.8,195.1 174.4,193.2 176.0,191.3 177.5,189.3 179.1,187.3 180.7,185.3 182.2,183.2 183.8,181.0 185.4,178.8 186.9,176.5 188.5,174.2 190.1,171.8 191.6,169.4 193.2,166.9 194.8,164.4 196.3,161.8 197.9,159.2 199.5,156.5 201.0,153.7 202.6,151.0 204.2,148.1 205.7,145.2 207.3,142.3 208.9,139.3 210.4,136.2 212.0,133.1" fill="none" stroke="#2563c9" stroke-width="2.4" stroke-linejoin="round"/><line x1="198" y1="159" x2="198" y2="176" stroke="#1f2530" stroke-width="1.2" stroke-dasharray="4 3"/><line x1="198" y1="159" x2="118" y2="159" stroke="#1f2530" stroke-width="1.2" stroke-dasharray="4 3"/><circle cx="198" cy="159" r="4.5" fill="#c8324a"/><text x="211" y="164" text-anchor="start" font-size="14" fill="#c8324a">(2, 1)</text><text x="194" y="193" text-anchor="end" font-size="14" fill="#1f2530">2</text><text x="111" y="164" text-anchor="end" font-size="14" fill="#1f2530">1</text><text x="125" y="242.3" text-anchor="start" font-size="14" fill="#2563c9"><tspan font-style="italic">C</tspan> = −3</text></svg>
:::

Vi räknar fram $C$ genom att sätta in $x = 2$ och låta $F(x)$ vara 1:

$$
\begin{aligned}
2^2 + C &= 1 \\
4 + C &= 1 \\
C &= -3
\end{aligned}
$$

Den primitiva funktion som uppfyller villkoret är alltså $F(x) = x^2 - 3$.

::: tips "Bestämma konstanten $C$"
1. Ta fram **samtliga** primitiva funktioner, med $C$.
2. Sätt in villkorets $x$-värde och låt uttrycket vara lika med det givna värdet.
3. Lös ut $C$.
4. Skriv upp $F(x)$ med värdet på $C$.
:::

::: exempel "Exempel 1 — Bestäm konstanten *C* (Mellan)"
hjälpmedel: utan
**Bestäm den primitiva funktion till $f(x) = x^3 + 12x$ som uppfyller villkoret
$F(1) = 7$.**

::: handskrift
typ: konstantenc
:::

::: textlosning
Vi tar fram samtliga primitiva funktioner, en term i taget:

$$
F(x) = \frac{x^4}{4} + \frac{12x^2}{2} + C
$$

Vi förenklar:

$$
F(x) = \frac{x^4}{4} + 6x^2 + C
$$

Villkoret $F(1) = 7$ betyder att uttrycket är 7 när $x = 1$:

$$
\frac{1^4}{4} + 6 \cdot 1^2 + C = 7
$$

Vi räknar ut termerna:

$$
0{,}25 + 6 + C = 7
$$

$$
6{,}25 + C = 7
$$

Vi subtraherar 6,25 från båda led:

$$
C = 0{,}75
$$

Kontroll: $F(1) = 0{,}25 + 6 + 0{,}75 = 7$. Det stämmer.

**Svar:** $F(x) = \dfrac{x^4}{4} + 6x^2 + 0{,}75$
:::
:::

## Sträcka, hastighet och acceleration

Hastigheten är sträckans derivata, och accelerationen är hastighetens derivata. Åt andra
hållet är alltså sträckan en primitiv funktion till hastigheten, och hastigheten en
primitiv funktion till accelerationen.

Att ta fram en primitiv funktion kallas att **integrera**. Det är motsatsen till att
derivera. Konstanten $C$ kallas därför också **integrationskonstanten**.

::: formel "Sträcka, hastighet och acceleration"
**Derivera:**

$$
s(t) \ \rightarrow\ v(t) \ \rightarrow\ a(t)
$$

**Integrera:**

$$
a(t) \ \rightarrow\ v(t) \ \rightarrow\ s(t)
$$

- $s(t)$ = sträckan
- $v(t)$ = hastigheten
- $a(t)$ = accelerationen
:::

När vi integrerar får vi en ny konstant att bestämma. Villkoret är ofta vad som gäller vid
starten, när $t = 0$: hur långt föremålet har kommit eller hur fort det rör sig då.

::: exempel "Exempel 2 — Sträcka ur en hastighetsfunktion (Mellan)"
hjälpmedel: utan
**En bil startar från stillastående. Efter $t$ sekunder är hastigheten
$v(t) = 0{,}3t^2$ m/s. Hur långt kör bilen under de första 10 sekunderna?**

::: handskrift
typ: strackaurhast
:::

::: textlosning
Sträckan $s(t)$ är en primitiv funktion till hastigheten. Vi integrerar:

$$
s(t) = \frac{0{,}3t^3}{3} + C
$$

Vi förenklar:

$$
s(t) = 0{,}1t^3 + C
$$

Vid starten har bilen inte kört någon sträcka. Villkoret är alltså $s(0) = 0$:

$$
0{,}1 \cdot 0^3 + C = 0
$$

$$
C = 0
$$

Sträckan är $s(t) = 0{,}1t^3$. Vi sätter in $t = 10$:

$$
s(10) = 0{,}1 \cdot 10^3 = 0{,}1 \cdot 1\,000 = 100
$$

Hastigheten är i meter per sekund och tiden i sekunder, så sträckan är i meter.

Rimlighet: efter 10 sekunder är hastigheten $v(10) = 0{,}3 \cdot 10^2 = 30$ m/s. Hade bilen
kört så fort hela tiden hade den hunnit 300 m, så 100 m är rimligt.

**Svar:** $100$ m
:::
:::

Känner vi accelerationen och söker sträckan integrerar vi två gånger. Varje gång får vi en
ny konstant och behöver ett villkor. Den andra konstanten kallar vi $D$, så att de inte
blandas ihop.

::: exempel "Exempel 3 — Från acceleration till sträcka (Mellan)"
hjälpmedel: utan
**Ett tåg kör med hastigheten 10 m/s när föraren börjar öka farten. Efter $t$ sekunder är
accelerationen $a(t) = 0{,}12t$ m/s².<br>a) Bestäm hastigheten $v(t)$.<br>b) Hur långt kör tåget under de första 10 sekunderna?**

::: handskrift
typ: accstracka
:::

::: textlosning
**a)** Hastigheten är en primitiv funktion till accelerationen. Vi integrerar:

$$
v(t) = \frac{0{,}12t^2}{2} + C = 0{,}06t^2 + C
$$

När $t = 0$ är hastigheten 10 m/s. Villkoret är $v(0) = 10$:

$$
0{,}06 \cdot 0^2 + C = 10
$$

$$
C = 10
$$

**Svar:** $v(t) = 0{,}06t^2 + 10$

**b)** Sträckan är en primitiv funktion till hastigheten. Vi integrerar
$v(t) = 0{,}06t^2 + 10$:

$$
s(t) = \frac{0{,}06t^3}{3} + 10t + D = 0{,}02t^3 + 10t + D
$$

Vi mäter sträckan från platsen där farten börjar öka. Villkoret är $s(0) = 0$:

$$
0{,}02 \cdot 0^3 + 10 \cdot 0 + D = 0
$$

$$
D = 0
$$

Sträckan är $s(t) = 0{,}02t^3 + 10t$. Vi sätter in $t = 10$:

$$
s(10) = 0{,}02 \cdot 10^3 + 10 \cdot 10 = 20 + 100 = 120
$$

Rimlighet: med farten 10 m/s hela tiden hade tåget kört 100 m. Farten ökar, så sträckan
ska vara lite längre.

**Svar:** $120$ m
:::
:::

::: sammanfattning "Sammanfattning"

::: sampunkt "Villkor"
- Ett **villkor** är ett känt värde på den primitiva funktionen, till exempel $F(2) = 1$.
- Bara en av graferna till $F(x) + C$ går genom punkten $(2,\ 1)$.
- Att ta fram en primitiv funktion kallas att **integrera**.
:::

::: sampunkt "Bestämma C"
1. Ta fram samtliga primitiva funktioner, med $C$.
2. Sätt in villkoret och lös ut $C$.
- $F(x) = x^2 + C$ och $F(2) = 1$ ger $4 + C = 1$, så $C = -3$.
:::

::: sampunkt "Rörelse"
- Derivera: $s(t) \rightarrow v(t) \rightarrow a(t)$
- Integrera: $a(t) \rightarrow v(t) \rightarrow s(t)$
- Villkoret är ofta läget eller hastigheten när $t = 0$.
:::

::: sampunkt "Sträcka ur hastighet"
- $v(t) = 0{,}3t^2$ ger $s(t) = 0{,}1t^3 + C$.
- $s(0) = 0$ ger $C = 0$.
- $s(10) = 0{,}1 \cdot 10^3 = 100$, alltså 100 m.
:::

:::
