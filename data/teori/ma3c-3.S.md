---
id: ma3c-3.S
title: Sammanfattning
course: Matematik fortsättning nivå 1c
chapter: Deriveringsregler
chapterNumber: 3
section: '3.S'
---

# Sammanfattning: Deriveringsregler

Det här kapitlet handlade om att derivera med regler i stället för med derivatans
definition. Du har deriverat potensfunktioner, polynom och exponentialfunktioner, och
du har mött talet $e$ och den naturliga logaritmen. Sedan har du använt derivatan för
att beräkna hur snabbt något förändras, bestämma konstanter i modeller och ta fram
tangenters ekvationer, både för hand och med GeoGebra.

## Begrepp att kunna

**Funktioner och regler**

- **derivatan** $f'(x)$: en funktion som anger kurvans lutning för varje värde på $x$.
- **deriveringsregel**: ger derivatan direkt, utan derivatans definition.
- **potensfunktion**: variabeln står i basen, till exempel $x^3$.
- **exponentialfunktion**: variabeln står i exponenten, till exempel $3^x$.
- **polynomfunktion**: en funktion $y = p(x)$ där $p(x)$ är ett polynom, till exempel
  $y = x^2 + 4x - 7$.
- **konstant funktion**: har samma värde för alla $x$, till exempel $f(x) = 5$. Grafen är
  en vågrät linje.
- **koefficient**: talet framför potensen eller framför variabeln. I $4x^3$ är
  koefficienten 4, och i exponenten i $e^{5x}$ är den 5.

**Talet *e* och den naturliga logaritmen**

- **talet $e$**: den bas där exponentialfunktionen är sin egen derivata. Talet är
  irrationellt, $e = 2{,}718\ldots \approx 2{,}72$.
- **naturliga logaritmen**, $\ln$: logaritmen med basen $e$. Talet $\ln b$ är det tal som
  $e$ ska upphöjas till för att det ska bli $b$.

**Tillämpningar**

- **förändringshastighet**: hur snabbt något ändras vid en viss tidpunkt. Den är derivatans
  värde där. Växer något kallas den också **tillväxthastighet**.
- **tangeringspunkt**: den punkt på kurvan där tangenten är dragen.
- **vågrät tangent**: en tangent med lutningen 0.
- **startvärde**, $C$, och **förändringsfaktor**, $a$: konstanterna i $y = C \cdot a^x$.

## Formler

::: formel "Derivatan av $f(x) = x^a$"
$$
f(x) = x^a \quad\Rightarrow\quad f'(x) = ax^{a-1}
$$

- $a$ = exponent (ett reellt tal)

Regeln kallas **potensregeln**. Den gäller för alla reella tal $a$ när $x > 0$. Är
exponenten ett positivt heltal gäller den för alla $x$.
:::

::: formel "Koefficient, konstant och tal i nämnaren"
$$
\begin{array}{ll}
f(x) = kx^n & f'(x) = nkx^{n-1} \\[6pt]
f(x) = kx & f'(x) = k \\[6pt]
f(x) = a & f'(x) = 0 \\[6pt]
f(x) = \dfrac{g(x)}{a} & f'(x) = \dfrac{g'(x)}{a}
\end{array}
$$

- $k$ = koefficient
- $n$ = exponent
- $a$ = konstant, som inte får vara 0 när den står i nämnaren
:::

::: formel "Flera termer"
$$
\begin{aligned}
f(x) &= g(x) + u(x) \\
f'(x) &= g'(x) + u'(x)
\end{aligned}
$$

Derivera **term för term**. Det går på samma sätt med en differens och med fler än två
termer.
:::

::: formel "Derivatan av $f(x) = e^x$ och $f(x) = e^{kx}$"
$$
f(x) = e^x \quad\Rightarrow\quad f'(x) = e^x
$$

$$
f(x) = e^{kx} \quad\Rightarrow\quad f'(x) = k \cdot e^{kx}
$$

- $k$ = koefficienten i exponenten
:::

::: formel "Derivatan av $f(x) = a^x$"
$$
f(x) = a^x \quad\Rightarrow\quad f'(x) = a^x \cdot \ln a
$$

- $a$ = basen, ett positivt tal
:::

::: formel "Den naturliga logaritmen"
$$
e^x = b \quad \Longleftrightarrow \quad x = \ln b
$$

$$
e^{\ln b} = b \qquad\quad \ln e = 1 \qquad\quad \ln 1 = 0
$$

- $b$ = ett positivt tal
:::

::: formel "Tangentens ekvation"
Tangenten till kurvan $y = f(x)$ i punkten där $x = a$ har ekvationen

$$
y = kx + m
$$

- $k = f'(a)$
- $m$ bestäms genom att punkten $(a,\ f(a))$ sätts in i $y = kx + m$.
:::

::: formel "Exponentialfunktion med basen $e$"
$$
C \cdot a^x = Ce^{kx}
$$

- $C$ = startvärdet
- $a$ = förändringsfaktorn
- $k = \ln a$
:::

## Samband och metoder

**Derivera potensfunktioner och polynom**

- **Potensregeln:** multiplicera ned exponenten och minska den med 1. $f(x) = 5x^4$ ger
  $f'(x) = 4 \cdot 5x^3$ $= 20x^3$.
- **Konstanter:** finns det inget $x$ i en term är den ett tal och har derivatan 0. Det
  gäller också $\pi^2$, $\sqrt{3}$ och $e$.
- **Parenteser** utvecklas först, eftersom regeln gäller termer och inte faktorer.
  $(x + 3)^2 = x^2 + 6x + 9$ har derivatan $2x + 6$.
- **Derivatans värde i en punkt:** derivera först och sätt sedan in $x$-värdet, med
  negativa tal inom parentes.

**Rötter och variabeln i nämnaren**

- **Skriv om till potenser** innan du deriverar: $\sqrt{x} = x^{\frac{1}{2}}$,
  $\sqrt[3]{x} = x^{\frac{1}{3}}$, $\dfrac{1}{x} = x^{-1}$ och $\dfrac{1}{x^2} = x^{-2}$.
- **Exempel med en rot:** $f(x) = 6\sqrt{x} = 6x^{\frac{1}{2}}$ ger
  $f'(x) = \dfrac{1}{2} \cdot 6x^{-\frac{1}{2}}$ $= \dfrac{3}{\sqrt{x}}$.
- **Variabeln i både täljare och nämnare:** dela upp bråket i termer. Derivera aldrig
  täljaren och nämnaren var för sig.

$$
f(x) = \frac{6x + 5}{x} = \frac{6x}{x} + \frac{5}{x} = 6 + 5x^{-1}
$$

$$
f'(x) = -1 \cdot 5x^{-2} = -\frac{5}{x^2}
$$

**Derivera exponentialfunktioner**

1. **Skriv av** funktionen precis som den står.
2. **Multiplicera med koefficienten** framför variabeln i exponenten.
3. **Är basen inte $e$?** Multiplicera också med $\ln$ av basen.

- $4e^{3x}$ har derivatan $3 \cdot 4e^{3x} = 12e^{3x}$.
- $2 \cdot 5^x$ har derivatan $2 \cdot 5^x \cdot \ln 5$.
- $3 \cdot 2^{4x}$ har derivatan $4 \cdot 3 \cdot 2^{4x} \cdot \ln 2$
  $= 12 \cdot 2^{4x} \cdot \ln 2$.
- **Potensregeln gäller inte** för exponentialfunktioner. Derivatan av $2^x$ är inte
  $x \cdot 2^{x-1}$.
- **Därför gäller regeln för $a^x$:** basen kan skrivas $a = e^{\ln a}$. Då är
  $a^x = e^{\ln a \cdot x}$, och koefficienten i exponenten är $\ln a$.

**Ekvationer med den obekanta i exponenten**

1. Låt potensen stå ensam.
2. Logaritmera båda led. Är basen $e$ väljer du $\ln$.
3. Flytta ner exponenten och använd att $\ln e = 1$.

Till exempel ger $2e^{5x} = 14$

$$
\begin{aligned}
e^{5x} &= 7 \\
\ln e^{5x} &= \ln 7 \\
5x \cdot \ln e &= \ln 7 \\
5x &= \ln 7 \\
x &= \frac{\ln 7}{5} \approx 0{,}39
\end{aligned}
$$

**Hur snabbt något förändras**

- **Funktionen** anger hur mycket eller hur många, och **derivatan** hur snabbt det ändras.
- **Tecknet:** positiv derivata betyder ökning och negativ derivata minskning.
- **Enheten** är funktionens enhet per variabelns enhet, till exempel invånare per år.
- **Exempel:** antalet invånare är $N(t) = 8\,000 \cdot 1{,}03^t$ efter $t$ år.
  Derivatan är $N'(t) = 8\,000 \cdot 1{,}03^t \cdot \ln 1{,}03$, och $N'(10) \approx 320$.
  Efter 10 år ökar antalet med cirka 320 invånare per år.

**Bestämma en konstant i en modell**

- **Sätt in det kända värdet** på funktionen eller på derivatan. Då får du en ekvation för
  konstanten.
- **Exempel:** i modellen $y = 50e^{kt}$ är $y = 80$ när $t = 4$. Då är $80 = 50e^{4k}$, så
  $e^{4k} = 1{,}6$ och $k = \dfrac{\ln 1{,}6}{4}$ $\approx 0{,}1175$.
- **Räkna vidare med det oavrundade värdet.** En liten avrundning i exponenten kan ge ett
  stort fel.

**Tangenten i en given punkt**

Bestäm tangenten till $y = x^2 - 3x + 5$ i punkten där $x = 4$:

1. **Lutningen:** $y' = 2x - 3$, så $k = 2 \cdot 4 - 3 = 5$.
2. **Punktens $y$-koordinat** ur kurvans ekvation: $y = 4^2 - 3 \cdot 4 + 5$ $= 9$.
3. **Sätt in punkten** $(4,\ 9)$ i $y = 5x + m$: $9 = 5 \cdot 4 + m$ ger $m = -11$.

Tangenten har ekvationen $y = 5x - 11$.

**Punkten där lutningen är given**

- **Sätt derivatan lika med lutningen** och lös ut $x$. På kurvan $y = x^2 - 6x + 2$ är
  lutningen 4 när $2x - 6 = 4$, alltså när $x = 5$.
- **Beräkna $y$ med kurvans ekvation**, inte med derivatan: $y = 5^2 - 6 \cdot 5 + 2$
  $= -3$. Punkten är $(5,\ -3)$.
- **Vågrät tangent:** lös $f'(x) = 0$. Här ger $2x - 6 = 0$ att $x = 3$.
- **Parallella linjer** har samma $k$-värde. Ska tangenten vara parallell med en given linje
  är det linjens $k$-värde som är lutningen.

**Derivera och lösa ekvationer med GeoGebra**

- **Skriv in funktionen** på en egen rad, till exempel `f(x)=x^3-4x^2`. Decimaltal
  skrivs med punkt.
- **Värden:** `f(4)` ger funktionens värde och `f'(4)` derivatans värde. `f'(x)` ger en
  formel för derivatan.
- **Ekvationer:** `Lös(ekvation)` svarar exakt och `NLös(ekvation)` med decimaler.
- **Översätt frågan.** Är $f(t)$ antalet djur efter $t$ veckor gäller:
  - Hur många är djuren efter 4 veckor? Beräkna $f(4)$.
  - Hur snabbt ökar antalet efter 4 veckor? Beräkna $f'(4)$.
  - När är djuren 100? Lös $f(t) = 100$.
  - När ökar antalet med 100 djur per vecka? Lös $f'(t) = 100$.
- **Minsta lutningen** hos en graf är derivatans minsta värde. Är derivatan en
  andragradsfunktion med positiv koefficient framför $x^2$ ger `Extrempunkt(f')` den punkten.

**Skriva en modell med basen *e***

- **Räkna ut $k = \ln a$** ur förändringsfaktorn $a$. $200 \cdot 1{,}08^t$ har
  $k = \ln 1{,}08 \approx 0{,}0770$ och kan skrivas $200 \cdot e^{0{,}0770t}$.
- **Tecknet på $k$:** är $k > 0$ ökar funktionen, och är $k < 0$ minskar den.

## Figurer värda att minnas

Tangenten i en punkt har samma lutning som kurvan där. Kurvan $y = x^2 + 4x - 7$ har
derivatan $y' = 2x + 4$, och i punkten $(3,\ 14)$ är lutningen $y'(3) = 10$:

::: figur
<svg viewBox="0 0 224 260" width="302" height="351" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="Kurvan y = x² + 4x − 7 med tangenten i punkten (3, 14). Tangentens ekvation är y = 10x − 16."><line x1="8" y1="184" x2="198" y2="184" stroke="#1f2530" stroke-width="1.4"/><polygon points="206,184 198,187.8 198,180.2" fill="#1f2530"/><line x1="104" y1="256" x2="104" y2="14" stroke="#1f2530" stroke-width="1.4"/><polygon points="104,6 107.8,14 100.2,14" fill="#1f2530"/><text x="200" y="176" text-anchor="middle" font-size="14" fill="#1f2530"><tspan font-style="italic">x</tspan></text><text x="96" y="16" text-anchor="end" font-size="14" fill="#1f2530"><tspan font-style="italic">y</tspan></text><line x1="164" y1="184" x2="164" y2="100" stroke="#1f2530" stroke-width="1.2" stroke-dasharray="4 3"/><text x="164" y="202" text-anchor="middle" font-size="14" fill="#1f2530">3</text><polyline points="-2,184.7 -0.6,187.5 0.9,190.2 2.3,192.9 3.7,195.5 5.2,198.1 6.6,200.6 8,203 9.4,205.4 10.9,207.7 12.3,209.9 13.7,212.1 15.2,214.2 16.6,216.3 18,218.3 19.5,220.2 20.9,222.1 22.3,223.9 23.8,225.7 25.2,227.4 26.6,229 28,230.6 29.5,232.1 30.9,233.6 32.3,235 33.8,236.3 35.2,237.6 36.6,238.8 38.1,239.9 39.5,241 40.9,242 42.4,243 43.8,243.9 45.2,244.7 46.6,245.5 48.1,246.2 49.5,246.8 50.9,247.4 52.4,248 53.8,248.4 55.2,248.8 56.7,249.2 58.1,249.5 59.5,249.7 61,249.9 62.4,250 63.8,250 65.2,250 66.7,249.9 68.1,249.7 69.5,249.5 71,249.3 72.4,248.9 73.8,248.6 75.3,248.1 76.7,247.6 78.1,247 79.6,246.4 81,245.7 82.4,244.9 83.8,244.1 85.3,243.2 86.7,242.3 88.1,241.3 89.6,240.2 91,239.1 92.4,237.9 93.9,236.6 95.3,235.3 96.7,233.9 98.2,232.5 99.6,231 101,229.4 102.4,227.8 103.9,226.1 105.3,224.4 106.7,222.6 108.2,220.7 109.6,218.8 111,216.8 112.5,214.8 113.9,212.7 115.3,210.5 116.8,208.3 118.2,206 119.6,203.6 121,201.2 122.5,198.7 123.9,196.2 125.3,193.6 126.8,190.9 128.2,188.2 129.6,185.4 131.1,182.5 132.5,179.6 133.9,176.7 135.4,173.6 136.8,170.5 138.2,167.4 139.6,164.2 141.1,160.9 142.5,157.5 143.9,154.1 145.4,150.7 146.8,147.2 148.2,143.6 149.7,139.9 151.1,136.2 152.5,132.5 154,128.6 155.4,124.7 156.8,120.8 158.2,116.8 159.7,112.7 161.1,108.6 162.5,104.4 164,100.1 165.4,95.8 166.8,91.4 168.3,86.9 169.7,82.4 171.1,77.9 172.6,73.2 174,68.6 175.4,63.8 176.8,59 178.3,54.1 179.7,49.2 181.1,44.2 182.6,39.1 184,34" fill="none" stroke="#2563c9" stroke-width="2.2" stroke-linejoin="round"/><line x1="115" y1="247" x2="190" y2="22" stroke="#c8324a" stroke-width="1.8"/><circle cx="164" cy="100" r="4" fill="#1f2530"/><text x="134" y="223" text-anchor="start" font-size="14" fill="#c8324a"><tspan font-style="italic">y</tspan> = 10<tspan font-style="italic">x</tspan> − 16</text><text x="155" y="98" text-anchor="end" font-size="14" fill="#1f2530">(3, 14)</text><text x="97" y="148" text-anchor="end" font-size="14" fill="#2563c9"><tspan font-style="italic">y</tspan> = <tspan font-style="italic">x</tspan>² + 4<tspan font-style="italic">x</tspan> − 7</text></svg>
:::

Kurvan $y = e^x$ har i varje punkt en lutning som är lika med punktens $y$-värde. Där
$y = 1$ är lutningen 1, och där $y = 3$ är lutningen 3:

::: figur
<svg viewBox="4 0 212 226" width="286" height="305" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="Grafen till y = e upphöjt till x med två tangenter. I punkten där y = 1 går tangenten ett steg åt höger och ett steg uppåt. I punkten där y = 3 går tangenten ett steg åt höger och tre steg uppåt."><line x1="8" y1="214" x2="204" y2="214" stroke="#1f2530" stroke-width="1.4"/><polygon points="212,214 204,217.8 204,210.2" fill="#1f2530"/><line x1="82" y1="222" x2="82" y2="14" stroke="#1f2530" stroke-width="1.4"/><polygon points="82,6 85.8,14 78.2,14" fill="#1f2530"/><text x="207" y="206" text-anchor="middle" font-size="14" fill="#1f2530"><tspan font-style="italic">x</tspan></text><text x="74" y="16" text-anchor="end" font-size="14" fill="#1f2530"><tspan font-style="italic">y</tspan></text><line x1="82" y1="127" x2="134.7" y2="127" stroke="#1f2530" stroke-width="1" stroke-dasharray="4 3"/><text x="75" y="184" text-anchor="end" font-size="14" fill="#1f2530">1</text><text x="75" y="132" text-anchor="end" font-size="14" fill="#1f2530">3</text><line x1="34" y1="214" x2="146.8" y2="145.8" stroke="#c8324a" stroke-width="1.8"/><line x1="108.3" y1="174.8" x2="188.5" y2="29.6" stroke="#c8324a" stroke-width="1.8"/><polyline points="10,207.5 11.3,207.4 12.5,207.2 13.8,207 15,206.8 16.3,206.6 17.5,206.4 18.8,206.2 20,206 21.3,205.8 22.6,205.6 23.8,205.4 25.1,205.1 26.3,204.9 27.6,204.7 28.8,204.4 30.1,204.2 31.4,203.9 32.6,203.6 33.9,203.4 35.1,203.1 36.4,202.8 37.6,202.5 38.9,202.2 40.1,201.9 41.4,201.6 42.7,201.2 43.9,200.9 45.2,200.5 46.4,200.2 47.7,199.8 48.9,199.4 50.2,199 51.5,198.7 52.7,198.2 54,197.8 55.2,197.4 56.5,197 57.7,196.5 59,196 60.2,195.6 61.5,195.1 62.8,194.6 64,194.1 65.3,193.5 66.5,193 67.8,192.4 69,191.9 70.3,191.3 71.6,190.7 72.8,190.1 74.1,189.4 75.3,188.8 76.6,188.1 77.8,187.4 79.1,186.7 80.3,186 81.6,185.2 82.9,184.5 84.1,183.7 85.4,182.9 86.6,182.1 87.9,181.2 89.1,180.4 90.4,179.5 91.7,178.5 92.9,177.6 94.2,176.6 95.4,175.6 96.7,174.6 97.9,173.6 99.2,172.5 100.4,171.4 101.7,170.3 103,169.1 104.2,167.9 105.5,166.7 106.7,165.5 108,164.2 109.2,162.9 110.5,161.5 111.7,160.1 113,158.7 114.3,157.2 115.5,155.7 116.8,154.2 118,152.6 119.3,150.9 120.5,149.3 121.8,147.6 123.1,145.8 124.3,144 125.6,142.1 126.8,140.2 128.1,138.3 129.3,136.3 130.6,134.2 131.8,132.1 133.1,129.9 134.4,127.7 135.6,125.4 136.9,123 138.1,120.6 139.4,118.1 140.6,115.6 141.9,113 143.2,110.3 144.4,107.6 145.7,104.7 146.9,101.9 148.2,98.9 149.4,95.8 150.7,92.7 151.9,89.5 153.2,86.2 154.5,82.8 155.7,79.3 157,75.7 158.2,72.1 159.5,68.3 160.7,64.4 162,60.5 163.3,56.4 164.5,52.2 165.8,47.9 167,43.5 168.3,39 169.5,34.4 170.8,29.6 172,24.7 173.3,19.7" fill="none" stroke="#2563c9" stroke-width="2.2" stroke-linejoin="round"/><line x1="82" y1="185" x2="130" y2="185" stroke="#1f2530" stroke-width="1.4"/><line x1="130" y1="185" x2="130" y2="156" stroke="#1f2530" stroke-width="1.4"/><line x1="134.7" y1="127" x2="182.7" y2="127" stroke="#1f2530" stroke-width="1.4"/><line x1="182.7" y1="127" x2="182.7" y2="40" stroke="#1f2530" stroke-width="1.4"/><text x="106" y="200" text-anchor="middle" font-size="14" fill="#1f2530">1</text><text x="136" y="175.5" text-anchor="start" font-size="14" fill="#1f2530">1</text><text x="158.7" y="142" text-anchor="middle" font-size="14" fill="#1f2530">1</text><text x="188.7" y="88.5" text-anchor="start" font-size="14" fill="#1f2530">3</text><circle cx="82" cy="185" r="3.6" fill="#1f2530"/><circle cx="134.7" cy="127" r="3.6" fill="#1f2530"/><text x="132.4" y="37.1" text-anchor="middle" font-size="14" fill="#2563c9"><tspan font-style="italic">y</tspan> = <tspan font-style="italic">e</tspan><tspan font-size="10" dy="-5" font-style="italic">x</tspan></text></svg>
:::

Talet $\ln 5$ är det tal som $e$ ska upphöjas till för att det ska bli 5. I grafen till
$y = e^x$ är det $x$-värdet där $y = 5$:

::: figur
<svg viewBox="4 0 214 202" width="289" height="273" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="Grafen till y = e upphöjt till x. En streckad linje går från 5 på y-axeln till kurvan och därifrån ned till x-axeln, vid x = ln 5, ungefär 1,6."><line x1="8" y1="176" x2="204" y2="176" stroke="#1f2530" stroke-width="1.4"/><polygon points="212,176 204,179.8 204,172.2" fill="#1f2530"/><line x1="66" y1="184" x2="66" y2="14" stroke="#1f2530" stroke-width="1.4"/><polygon points="66,6 69.8,14 62.2,14" fill="#1f2530"/><text x="207" y="168" text-anchor="middle" font-size="14" fill="#1f2530"><tspan font-style="italic">x</tspan></text><text x="58" y="16" text-anchor="end" font-size="14" fill="#1f2530"><tspan font-style="italic">y</tspan></text><line x1="118" y1="173" x2="118" y2="179" stroke="#1f2530" stroke-width="1.1"/><text x="118" y="195" text-anchor="middle" font-size="14" fill="#1f2530">1</text><line x1="170" y1="173" x2="170" y2="179" stroke="#1f2530" stroke-width="1.1"/><text x="174" y="195" text-anchor="middle" font-size="14" fill="#1f2530">2</text><line x1="66" y1="51" x2="149.7" y2="51" stroke="#c8324a" stroke-width="1.6" stroke-dasharray="4 3"/><line x1="149.7" y1="51" x2="149.7" y2="176" stroke="#c8324a" stroke-width="1.6" stroke-dasharray="4 3"/><polygon points="149.7,176 145.7,167 153.7,167" fill="#c8324a"/><text x="58" y="150" text-anchor="end" font-size="14" fill="#1f2530">1</text><text x="58" y="56" text-anchor="end" font-size="14" fill="#1f2530">5</text><text x="145.7" y="195" text-anchor="middle" font-size="14" fill="#c8324a">ln 5</text><polyline points="11.4,167.3 12.6,167.1 13.7,166.8 14.9,166.6 16.1,166.4 17.2,166.2 18.4,166 19.6,165.8 20.7,165.5 21.9,165.3 23.1,165 24.3,164.8 25.4,164.5 26.6,164.3 27.8,164 28.9,163.7 30.1,163.5 31.3,163.2 32.4,162.9 33.6,162.6 34.8,162.3 35.9,162 37.1,161.7 38.3,161.3 39.4,161 40.6,160.7 41.8,160.3 43,159.9 44.1,159.6 45.3,159.2 46.5,158.8 47.6,158.4 48.8,158 50,157.6 51.1,157.2 52.3,156.8 53.5,156.4 54.6,155.9 55.8,155.4 57,155 58.1,154.5 59.3,154 60.5,153.5 61.7,153 62.8,152.5 64,151.9 65.2,151.4 66.3,150.8 67.5,150.3 68.7,149.7 69.8,149.1 71,148.5 72.2,147.8 73.3,147.2 74.5,146.6 75.7,145.9 76.8,145.2 78,144.5 79.2,143.8 80.4,143.1 81.5,142.3 82.7,141.5 83.9,140.8 85,140 86.2,139.1 87.4,138.3 88.5,137.4 89.7,136.6 90.9,135.7 92,134.7 93.2,133.8 94.4,132.9 95.5,131.9 96.7,130.9 97.9,129.8 99.1,128.8 100.2,127.7 101.4,126.6 102.6,125.5 103.7,124.4 104.9,123.2 106.1,122 107.2,120.8 108.4,119.5 109.6,118.2 110.7,116.9 111.9,115.6 113.1,114.2 114.2,112.8 115.4,111.3 116.6,109.9 117.8,108.4 118.9,106.8 120.1,105.3 121.3,103.6 122.4,102 123.6,100.3 124.8,98.6 125.9,96.8 127.1,95 128.3,93.2 129.4,91.3 130.6,89.4 131.8,87.4 132.9,85.4 134.1,83.4 135.3,81.2 136.5,79.1 137.6,76.9 138.8,74.6 140,72.3 141.1,70 142.3,67.6 143.5,65.1 144.6,62.6 145.8,60 147,57.4 148.1,54.7 149.3,51.9 150.5,49.1 151.6,46.2 152.8,43.3 154,40.2 155.2,37.2 156.3,34 157.5,30.8 158.7,27.5 159.8,24.1 161,20.6 162.2,17.1 163.3,13.5" fill="none" stroke="#2563c9" stroke-width="2.2" stroke-linejoin="round"/><circle cx="149.7" cy="51" r="3.6" fill="#1f2530"/><text x="146" y="34" text-anchor="end" font-size="14" fill="#2563c9"><tspan font-style="italic">y</tspan> = <tspan font-style="italic">e</tspan><tspan font-size="10.5" dy="-5"><tspan font-style="italic">x</tspan></tspan></text></svg>
:::

Grafen till $f$ har sin minsta lutning där derivatan $f'(x)$ har sitt minsta värde:

::: figur
<svg class="dia-bred" viewBox="4 2 412 202" width="556" height="273" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="Två grafer. Till grafen till f är tangenten ritad i den punkt där x = 2, och där är lutningen minst. Grafen till derivatan är en parabel som har sitt minsta värde för samma x, x = 2."><line x1="10" y1="142" x2="176.4" y2="142" stroke="#1f2530" stroke-width="1.4"/><polygon points="184.4,142 176.4,145.8 176.4,138.2" fill="#1f2530"/><line x1="26" y1="193.2" x2="26" y2="14" stroke="#1f2530" stroke-width="1.4"/><polygon points="26,6 29.8,14 22.2,14" fill="#1f2530"/><polyline points="15.8,179.6 17.6,171.7 19.5,164.2 21.4,157.3 23.2,150.8 25.1,144.8 27,139.2 28.8,134 30.7,129.2 32.6,124.9 34.4,120.9 36.3,117.4 38.2,114.2 40,111.3 41.9,108.8 43.8,106.6 45.6,104.7 47.5,103.1 49.4,101.9 51.3,100.9 53.1,100.1 55,99.6 56.9,99.4 58.7,99.3 60.6,99.5 62.5,99.9 64.3,100.5 66.2,101.3 68.1,102.2 69.9,103.2 71.8,104.4 73.7,105.8 75.5,107.2 77.4,108.7 79.3,110.3 81.1,112 83,113.8 84.9,115.6 86.7,117.4 88.6,119.3 90.5,121.1 92.3,123 94.2,124.9 96.1,126.7 98,128.5 99.8,130.2 101.7,131.8 103.6,133.4 105.4,134.9 107.3,136.3 109.2,137.5 111,138.7 112.9,139.7 114.8,140.5 116.6,141.1 118.5,141.6 120.4,141.9 122.2,142 124.1,141.9 126,141.5 127.8,140.9 129.7,140 131.6,138.8 133.4,137.4 135.3,135.7 137.2,133.7 139,131.3 140.9,128.6 142.8,125.6 144.7,122.2 146.5,118.4 148.4,114.3 150.3,109.7 152.1,104.7 154,99.4 155.9,93.5 157.7,87.3 159.6,80.5 161.5,73.3 163.3,65.6 165.2,57.4" fill="none" stroke="#2563c9" stroke-width="2.2" stroke-linejoin="round"/><line x1="90" y1="138.5" x2="90" y2="145.5" stroke="#1f2530" stroke-width="1.2"/><text x="180.4" y="132" text-anchor="middle" font-size="14" fill="#1f2530"><tspan font-style="italic">x</tspan></text><text x="36" y="13" text-anchor="start" font-size="14" fill="#1f2530"><tspan font-style="italic">y</tspan></text><line x1="54.8" y1="85.5" x2="125.2" y2="155.9" stroke="#c8324a" stroke-width="2"/><circle cx="90" cy="120.7" r="3.8" fill="#c8324a"/><text x="88" y="160" text-anchor="middle" font-size="14" fill="#1f2530">2</text><text x="125.2" y="175.8" text-anchor="middle" font-size="14" fill="#c8324a">minsta lutningen</text><text x="153.2" y="47.6" text-anchor="middle" font-size="14" fill="#2563c9"><tspan font-style="italic">y</tspan> = <tspan font-style="italic">f</tspan>(<tspan font-style="italic">x</tspan>)</text><line x1="222" y1="142" x2="388.4" y2="142" stroke="#1f2530" stroke-width="1.4"/><polygon points="396.4,142 388.4,145.8 388.4,138.2" fill="#1f2530"/><line x1="238" y1="193.2" x2="238" y2="14" stroke="#1f2530" stroke-width="1.4"/><polygon points="238,6 241.8,14 234.2,14" fill="#1f2530"/><polyline points="231,16.3 232.7,24.1 234.5,31.7 236.3,39.1 238.1,46.3 239.8,53.3 241.6,60.1 243.4,66.7 245.2,73.1 246.9,79.3 248.7,85.3 250.5,91.1 252.3,96.7 254,102.1 255.8,107.4 257.6,112.4 259.4,117.2 261.2,121.9 262.9,126.3 264.7,130.5 266.5,134.6 268.3,138.4 270,142.1 271.8,145.5 273.6,148.8 275.4,151.8 277.1,154.7 278.9,157.3 280.7,159.8 282.5,162.1 284.2,164.1 286,166 287.8,167.7 289.6,169.2 291.3,170.5 293.1,171.5 294.9,172.4 296.7,173.1 298.4,173.6 300.2,173.9 302,174 303.8,173.9 305.6,173.6 307.3,173.1 309.1,172.4 310.9,171.5 312.7,170.5 314.4,169.2 316.2,167.7 318,166 319.8,164.1 321.5,162.1 323.3,159.8 325.1,157.3 326.9,154.7 328.6,151.8 330.4,148.8 332.2,145.5 334,142.1 335.7,138.4 337.5,134.6 339.3,130.5 341.1,126.3 342.8,121.9 344.6,117.2 346.4,112.4 348.2,107.4 350,102.1 351.7,96.7 353.5,91.1 355.3,85.3 357.1,79.3 358.8,73.1 360.6,66.7 362.4,60.1 364.2,53.3 365.9,46.3 367.7,39.1 369.5,31.7 371.3,24.1 373,16.3" fill="none" stroke="#2563c9" stroke-width="2.2" stroke-linejoin="round"/><line x1="302" y1="138.5" x2="302" y2="145.5" stroke="#1f2530" stroke-width="1.2"/><text x="392.4" y="132" text-anchor="middle" font-size="14" fill="#1f2530"><tspan font-style="italic">x</tspan></text><text x="248" y="13" text-anchor="start" font-size="14" fill="#1f2530"><tspan font-style="italic">y</tspan></text><circle cx="302" cy="174" r="3.8" fill="#c8324a"/><text x="302" y="133" text-anchor="middle" font-size="14" fill="#1f2530">2</text><text x="302" y="194" text-anchor="middle" font-size="14" fill="#c8324a">minsta värdet</text><text x="302" y="36.4" text-anchor="middle" font-size="14" fill="#2563c9"><tspan font-style="italic">y</tspan> = <tspan font-style="italic">f</tspan> ′(<tspan font-style="italic">x</tspan>)</text></svg><svg class="dia-smal" viewBox="4 2 200 404" width="240" height="485" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="Två grafer. Till grafen till f är tangenten ritad i den punkt där x = 2, och där är lutningen minst. Grafen till derivatan är en parabel som har sitt minsta värde för samma x, x = 2." style="display:none"><line x1="10" y1="142" x2="176.4" y2="142" stroke="#1f2530" stroke-width="1.4"/><polygon points="184.4,142 176.4,145.8 176.4,138.2" fill="#1f2530"/><line x1="26" y1="193.2" x2="26" y2="14" stroke="#1f2530" stroke-width="1.4"/><polygon points="26,6 29.8,14 22.2,14" fill="#1f2530"/><polyline points="15.8,179.6 17.6,171.7 19.5,164.2 21.4,157.3 23.2,150.8 25.1,144.8 27,139.2 28.8,134 30.7,129.2 32.6,124.9 34.4,120.9 36.3,117.4 38.2,114.2 40,111.3 41.9,108.8 43.8,106.6 45.6,104.7 47.5,103.1 49.4,101.9 51.3,100.9 53.1,100.1 55,99.6 56.9,99.4 58.7,99.3 60.6,99.5 62.5,99.9 64.3,100.5 66.2,101.3 68.1,102.2 69.9,103.2 71.8,104.4 73.7,105.8 75.5,107.2 77.4,108.7 79.3,110.3 81.1,112 83,113.8 84.9,115.6 86.7,117.4 88.6,119.3 90.5,121.1 92.3,123 94.2,124.9 96.1,126.7 98,128.5 99.8,130.2 101.7,131.8 103.6,133.4 105.4,134.9 107.3,136.3 109.2,137.5 111,138.7 112.9,139.7 114.8,140.5 116.6,141.1 118.5,141.6 120.4,141.9 122.2,142 124.1,141.9 126,141.5 127.8,140.9 129.7,140 131.6,138.8 133.4,137.4 135.3,135.7 137.2,133.7 139,131.3 140.9,128.6 142.8,125.6 144.7,122.2 146.5,118.4 148.4,114.3 150.3,109.7 152.1,104.7 154,99.4 155.9,93.5 157.7,87.3 159.6,80.5 161.5,73.3 163.3,65.6 165.2,57.4" fill="none" stroke="#2563c9" stroke-width="2.2" stroke-linejoin="round"/><line x1="90" y1="138.5" x2="90" y2="145.5" stroke="#1f2530" stroke-width="1.2"/><text x="180.4" y="132" text-anchor="middle" font-size="14" fill="#1f2530"><tspan font-style="italic">x</tspan></text><text x="36" y="13" text-anchor="start" font-size="14" fill="#1f2530"><tspan font-style="italic">y</tspan></text><line x1="54.8" y1="85.5" x2="125.2" y2="155.9" stroke="#c8324a" stroke-width="2"/><circle cx="90" cy="120.7" r="3.8" fill="#c8324a"/><text x="88" y="160" text-anchor="middle" font-size="14" fill="#1f2530">2</text><text x="125.2" y="175.8" text-anchor="middle" font-size="14" fill="#c8324a">minsta lutningen</text><text x="153.2" y="47.6" text-anchor="middle" font-size="14" fill="#2563c9"><tspan font-style="italic">y</tspan> = <tspan font-style="italic">f</tspan>(<tspan font-style="italic">x</tspan>)</text><line x1="10" y1="346" x2="176.4" y2="346" stroke="#1f2530" stroke-width="1.4"/><polygon points="184.4,346 176.4,349.8 176.4,342.2" fill="#1f2530"/><line x1="26" y1="397.2" x2="26" y2="218" stroke="#1f2530" stroke-width="1.4"/><polygon points="26,210 29.8,218 22.2,218" fill="#1f2530"/><polyline points="19,220.3 20.7,228.1 22.5,235.7 24.3,243.1 26.1,250.3 27.8,257.3 29.6,264.1 31.4,270.7 33.2,277.1 34.9,283.3 36.7,289.3 38.5,295.1 40.3,300.7 42,306.1 43.8,311.4 45.6,316.4 47.4,321.2 49.2,325.9 50.9,330.3 52.7,334.5 54.5,338.6 56.3,342.4 58,346.1 59.8,349.5 61.6,352.8 63.4,355.8 65.1,358.7 66.9,361.3 68.7,363.8 70.5,366.1 72.2,368.1 74,370 75.8,371.7 77.6,373.2 79.3,374.5 81.1,375.5 82.9,376.4 84.7,377.1 86.4,377.6 88.2,377.9 90,378 91.8,377.9 93.6,377.6 95.3,377.1 97.1,376.4 98.9,375.5 100.7,374.5 102.4,373.2 104.2,371.7 106,370 107.8,368.1 109.5,366.1 111.3,363.8 113.1,361.3 114.9,358.7 116.6,355.8 118.4,352.8 120.2,349.5 122,346.1 123.7,342.4 125.5,338.6 127.3,334.5 129.1,330.3 130.8,325.9 132.6,321.2 134.4,316.4 136.2,311.4 138,306.1 139.7,300.7 141.5,295.1 143.3,289.3 145.1,283.3 146.8,277.1 148.6,270.7 150.4,264.1 152.2,257.3 153.9,250.3 155.7,243.1 157.5,235.7 159.3,228.1 161,220.3" fill="none" stroke="#2563c9" stroke-width="2.2" stroke-linejoin="round"/><line x1="90" y1="342.5" x2="90" y2="349.5" stroke="#1f2530" stroke-width="1.2"/><text x="180.4" y="336" text-anchor="middle" font-size="14" fill="#1f2530"><tspan font-style="italic">x</tspan></text><text x="36" y="217" text-anchor="start" font-size="14" fill="#1f2530"><tspan font-style="italic">y</tspan></text><circle cx="90" cy="378" r="3.8" fill="#c8324a"/><text x="90" y="337" text-anchor="middle" font-size="14" fill="#1f2530">2</text><text x="90" y="398" text-anchor="middle" font-size="14" fill="#c8324a">minsta värdet</text><text x="90" y="240.4" text-anchor="middle" font-size="14" fill="#2563c9"><tspan font-style="italic">y</tspan> = <tspan font-style="italic">f</tspan> ′(<tspan font-style="italic">x</tspan>)</text></svg>
:::

## Inför provet

- Kan du derivera potenser, koefficienter, konstanter och polynom med
  deriveringsreglerna?
- Vet du varför en konstant har derivatan 0?
- Kan du skriva om rötter och bråk till potenser innan du deriverar?
- Vet du vad du gör när variabeln finns i både täljaren och nämnaren?
- Kan du skilja på en potensfunktion och en exponentialfunktion?
- Kan du förklara vad som är speciellt med talet $e$?
- Kan du derivera $e^{kx}$ och $a^x$, även med en konstant framför?
- Kan du förklara vad $\ln b$ betyder och lösa en ekvation som $3e^{2x} = 15$?
- Kan du beräkna hur snabbt något förändras vid en viss tidpunkt och tolka tecknet och
  enheten?
- Kan du bestämma en obekant konstant i en modell?
- Kan du bestämma tangentens ekvation i en given punkt?
- Kan du hitta punkten där tangenten har en given lutning eller är vågrät?
- Kan du använda GeoGebra för att beräkna derivatans värde, lösa ekvationer och ta reda på
  var lutningen är minst?
- Kan du skriva om $C \cdot a^x$ med basen $e$?
