---
id: ma3c-5.S
title: Sammanfattning
course: Matematik fortsättning nivå 1c
chapter: Integraler
chapterNumber: 5
section: '5.S'
---

# Sammanfattning: Integraler

Det här kapitlet handlade om primitiva funktioner och integraler. Du har gått baklänges från
en derivata till funktionen och använt det för att beräkna areor exakt. Du har också beräknat
arean mellan två kurvor, använt GeoGebra och tolkat vad en integral betyder i olika
tillämpningar.

## Begrepp att kunna

**Primitiva funktioner**

- **primitiv funktion**, $F(x)$: en funktion som har derivatan $f(x)$. Den kallas ibland
  antiderivata.
- **integrera**: att ta fram en primitiv funktion. Det är motsatsen till att derivera.
- **integrationskonstanten**, $C$: konstanten som läggs till när samtliga primitiva
  funktioner söks.
- **villkor**: ett känt värde på den primitiva funktionen, till exempel $F(1) = 4$. Med
  villkoret kan $C$ bestämmas.

**Integraler**

- **bestämd integral**, $\int_a^b f(x)\, dx$: ett tal, som är arean under grafen när grafen
  ligger ovanför $x$-axeln.
- **integraltecknet**, $\int$: ett utdraget S, som i ordet summa.
- **undre** och **övre integrationsgräns**, $a$ och $b$: de $x$-värden där området börjar och
  slutar.
- **integranden**, $f(x)$: funktionen som integreras.
- **areaenhet**, a.e.: enheten för en area i ett koordinatsystem. En integral
  skrivs utan enhet, utom i tillämpningar.

**Tillämpningar**

- **förändringshastighet**, $f'(t)$: hur snabbt något ändras.
- **förändring**, $f(b) - f(a)$: hur mycket något har ändrats från $t = a$ till $t = b$.

## Formler

::: formel "Primitiv funktion"
$F(x)$ är en primitiv funktion till $f(x)$ om $F'(x) = f(x)$. Samtliga primitiva funktioner
skrivs

$$
F(x) + C
$$

- $C$ = en konstant, som kan vara vilket tal som helst
:::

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
:::

::: formel "Sträcka, hastighet och acceleration"
**Derivera:** $s(t) \rightarrow v(t) \rightarrow a(t)$

**Integrera:** $a(t) \rightarrow v(t) \rightarrow s(t)$

- $s(t)$ = sträckan
- $v(t)$ = hastigheten
- $a(t)$ = accelerationen
:::

::: formel "Integralens tecken"
- Området ligger **ovanför** $x$-axeln: integralen är lika med arean.
- Området ligger **under** $x$-axeln: integralen är arean med minustecken framför.
- Området har delar på **båda** sidor: integralen är arean ovanför minus arean under.
:::

::: formel "Integralkalkylens fundamentalsats"
$$
\int_a^b f(x)\, dx = \Big[F(x)\Big]_a^b = F(b) - F(a)
$$

- $F(x)$ = en primitiv funktion till $f(x)$
:::

::: formel "Area mellan två kurvor"
$$
A = \int_a^b \big(f(x) - g(x)\big)\, dx
$$

- $f(x)$ = den övre funktionen
- $g(x)$ = den undre funktionen
:::

::: formel "Integralen av en förändringshastighet"
$$
\int_a^b f'(t)\, dt = f(b) - f(a)
$$

- $f'(t)$ = förändringshastigheten
- $f(b) - f(a)$ = förändringen från $t = a$ till $t = b$
:::

::: formel "Enheten för en integral"
Integralens enhet är enheten på $y$-axeln gånger enheten på $x$-axeln.
:::

## Samband och metoder

Funktionen $f(x) = 3x^2 - 12$ är exempel i flera av metoderna här nedanför.

**Ta fram en primitiv funktion**

- **En term i taget.** En koefficient framför funktionen står kvar. En primitiv funktion till
  $f(x) = 3x^2 - 12$ är

$$
F(x) = \frac{3x^3}{3} - 12x = x^3 - 12x
$$

- **Kontrollera genom att derivera.** $F'(x) = 3x^2 - 12$, som är $f(x)$.
- **En eller samtliga?** Söks **en** primitiv funktion räcker $x^3 - 12x$. Söks **samtliga**
  är svaret $x^3 - 12x + C$. Konstanten försvinner när man deriverar.
- **Skriv om till potenser först** när $x$ står i nämnaren eller under ett rottecken.
  Parenteser utvecklar du, och bråk delar du upp i termer:

| Funktion | Som potens | Primitiv funktion |
|:---:|:---:|:---:|
| $\dfrac{6}{x^2}$ | $6x^{-2}$ | $\dfrac{6x^{-1}}{-1} = -\dfrac{6}{x}$ |
| $\sqrt{x}$ | $x^{\frac{1}{2}}$ | $\dfrac{2}{3} \cdot x^{\frac{3}{2}}$ |

- **Regeln för potenser** går inte att använda på $\dfrac{1}{x} = x^{-1}$, eftersom nämnaren
  $n + 1$ då blir 0.

**Bestämma konstanten $C$ med ett villkor**

Den primitiva funktionen till $f(x) = 3x^2 - 12$ ska uppfylla villkoret $F(1) = 4$:

1. **Ta fram samtliga primitiva funktioner:** $F(x) = x^3 - 12x + C$.
2. **Sätt in villkoret** och lös ut $C$:

$$
\begin{aligned}
1^3 - 12 \cdot 1 + C &= 4 \\
-11 + C &= 4 \\
C &= 15
\end{aligned}
$$

3. **Skriv upp funktionen:** $F(x) = x^3 - 12x + 15$. Det är den enda av graferna som går
   genom punkten $(1,\ 4)$.

**Från acceleration till sträcka**

En cykel har hastigheten 5 m/s när $t = 0$ och accelerationen $a(t) = 0{,}6t$ m/s². Varje gång
vi integrerar får vi en ny konstant och behöver ett villkor:

1. **Hastigheten:** $v(t) = 0{,}3t^2 + C$. Villkoret $v(0) = 5$ ger $C = 5$.
2. **Sträckan:** $s(t) = 0{,}1t^3 + 5t + D$. Villkoret $s(0) = 0$ ger $D = 0$.

**Från rektanglar till en integral**

- En smal rektangel under grafen har höjden $f(x)$, bredden $\Delta x$ och arean
  $f(x) \cdot \Delta x$.
- Summan av rektanglarna är ungefär arean under grafen. När $\Delta x$ går mot 0 blir summan
  en integral, som ger den exakta arean.
- **Är grafen en rät linje** kan integralen beräknas utan primitiv funktion. Dela området i
  rektanglar och trianglar.

**Beräkna en integral**

1. **Skriv en primitiv funktion inom klammer** med gränserna.
2. **Sätt in den övre gränsen** och subtrahera värdet för den undre gränsen. Skriv båda
   värdena inom parentes när de har flera termer.
3. **Ta bort parenteserna.** Minustecknet ändrar tecknet på alla termer i den andra
   parentesen.

$$
\begin{aligned}
&\int_1^3 (3x^2 - 12)\, dx \\
&= \Big[x^3 - 12x\Big]_1^3 \\
&= (3^3 - 12 \cdot 3) - (1^3 - 12 \cdot 1) \\
&= (27 - 36) - (1 - 12) \\
&= -9 + 11 = 2
\end{aligned}
$$

- **Konstanten $C$ behövs inte.** Den finns med i båda värdena och försvinner i
  subtraktionen: $(F(b) + C) - (F(a) + C) = F(b) - F(a)$.
- **Den undre gränsen 0** ger inte alltid värdet 0. Till exempel är $e^0 = 1$.
- **Söks en gräns** beräknar du integralen med bokstaven kvar och löser ekvationen. Välj den
  lösning som passar villkoret i uppgiften.

**Skilja på integral och area**

Grafen till $f(x) = 3x^2 - 12$ skär $x$-axeln där $x = 2$. Mellan $x = 1$ och $x = 3$ ligger
området därför på båda sidor om axeln:

- **Från 1 till 2**, under axeln: integralen är $-5$, så arean är 5 a.e.
- **Från 2 till 3**, ovanför axeln: integralen är 7, så arean är 7 a.e.
- **Integralen** från 1 till 3 är $7 - 5 = 2$, precis som i beräkningen ovan.
- **Områdenas sammanlagda area** är $7 + 5 = 12$ a.e.

**Beräkna arean mellan två kurvor**

Kurvan $y = 6x - x^2$ och linjen $y = 2x$ innesluter ett område:

1. **Gränserna.** Sätt funktionerna lika med varandra. $6x - x^2 = 2x$ ger $4x - x^2 = 0$,
   alltså $x(4 - x) = 0$. Gränserna är $x = 0$ och $x = 4$.
2. **Överst.** Pröva ett $x$-värde mellan gränserna. För $x = 1$ är kurvans värde
   $6 \cdot 1 - 1^2 = 5$ och linjens värde $2 \cdot 1 = 2$. Kurvan ligger överst.
3. **Integralen.** Ta den övre funktionen minus den undre och förenkla innan du integrerar:

$$
\begin{aligned}
A &= \int_0^4 (6x - x^2 - 2x)\, dx \\
&= \int_0^4 (4x - x^2)\, dx \\
&= \left[2x^2 - \frac{x^3}{3}\right]_0^4 \\
&= \left(2 \cdot 4^2 - \frac{4^3}{3}\right) - 0 \\
&= 32 - \frac{64}{3} = \frac{96}{3} - \frac{64}{3} = \frac{32}{3}
\end{aligned}
$$

Arean är $\dfrac{32}{3}$ a.e.

- **Parentes runt den undre funktionen** behövs när den har flera termer:
  $x^2 - (x - 2) = x^2 - x + 2$.
- **Under $x$-axeln** gäller samma formel. Det är bara skillnaden mellan kurvorna som räknas.
- **Byter kurvorna plats** delar du området där. Beräkna varje del för sig och lägg ihop
  areorna.

**Tolka en integral**

- **Enheten** visar vad integralen är: m/s gånger s ger m, alltså en sträcka, och kr/månad
  gånger månad ger kr, alltså ett belopp.
- **Gränserna** visar vilken tid det gäller.

**Förändring och slutvärde**

I en tank finns 10 liter vatten. Mer vatten rinner in med hastigheten $V'(t) = 12 - 2t$
liter/min:

1. **Förändringen** under de första 4 minuterna är integralen:

$$
\int_0^4 (12 - 2t)\, dt = \Big[12t - t^2\Big]_0^4 = (48 - 16) - 0 = 32
$$

2. **Slutvärdet** är värdet från början plus förändringen: $10 + 32 = 42$ liter.

**Negativ hastighet**

En negativ hastighet betyder att något rör sig bakåt. En leksaksbil har hastigheten
$v(t) = 4 - 2t$ m/s:

- **Hur långt från starten?** Integralen från 0 till 3 ger svaret:

$$
\int_0^3 (4 - 2t)\, dt = \Big[4t - t^2\Big]_0^3 = (12 - 9) - 0 = 3
$$

- **Hur långt sammanlagt?** Bilen vänder när $v(t) = 0$, alltså när $t = 2$. Integralen från 0
  till 2 är 4 och integralen från 2 till 3 är $-1$. Bilen kör 4 m framåt och 1 m bakåt,
  sammanlagt $4 + 1 = 5$ m.

**Integraler med GeoGebra**

| Vi vill | Vi skriver |
| --- | --- |
| Beräkna $\int_1^3 (3x^2 - 12)\, dx$ | `Integral(`<wbr>`3x^2-12, 1, 3)` |
| Få en primitiv funktion | `Integral(`<wbr>`3x^2-12)` |
| Bestämma var $f$ och $g$ skär varandra | `NLös(`<wbr>`f(x)=g(x))` |
| Beräkna arean mellan $f$ och $g$ från 0 till 4 | `IntegralMellan(`<wbr>`f, g, 0, 4)` |

- **Standardläget** svarar med decimaler. **CAS-fönstret** svarar exakt. Där skrivs $e^x$ som
  `exp(x)`.
- **Tryck på högerpilen** (→) efter en exponent eller ett bråk innan du skriver vidare.
- **Konstanten $C$** lägger du till själv i standardläget. CAS-fönstret skriver ut den som
  $c_1$.
- **Den övre funktionen skrivs först** i `IntegralMellan`. Blir svaret negativt står
  funktionerna i fel ordning.
- **En okänd gräns** kräver två rader i CAS-fönstret: `F(a):=`<wbr>`Integral(2x, 0, a)` och
  `Lös(F(a)=16, a)`. `Lös` ger exakta svar och `NLös` ger decimaler.

## Figurer värda att minnas

Arean under en graf täcks av smala rektanglar. Med fler och smalare rektanglar kommer summan
närmare den exakta arean:

::: figur
<svg class="dia-bred" viewBox="0 0 500 178" width="655" height="233" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="Området under grafen till f mellan x = a och x = b, till vänster täckt av fyra breda rektanglar som sticker upp ovanför grafen, till höger av arton smala rektanglar som nästan följer grafen."><polygon points="66.4,149.2 66.4,125.1 68.9,124.5 71.4,123.8 73.9,123.1 76.4,122.3 78.9,121.5 81.4,120.6 83.8,119.7 86.3,118.8 88.8,117.8 91.3,116.8 93.8,115.7 96.3,114.6 98.8,113.4 101.3,112.2 103.8,111 106.3,109.7 108.8,108.4 111.3,107 113.8,105.6 116.2,104.1 118.7,102.6 121.2,101.1 123.7,99.5 126.2,97.9 128.7,96.2 131.2,94.5 133.7,92.7 136.2,90.9 138.7,89.1 141.2,87.2 143.7,85.3 146.2,83.3 148.6,81.3 151.1,79.2 153.6,77.1 156.1,75 158.6,72.8 161.1,70.5 163.6,68.3 166.1,66 168.6,63.6 171.1,61.2 173.6,58.7 176.1,56.3 178.6,53.7 181,51.2 183.5,48.5 186,45.9 188.5,43.2 191,40.4 193.5,37.6 196,34.8 196,149.2" fill="#2563c9" fill-opacity="0.2"/><rect x="66.4" y="113.4" width="32.4" height="35.8" fill="#c8324a" fill-opacity="0.13" stroke="#c8324a" stroke-width="1.2"/><rect x="98.8" y="94.5" width="32.4" height="54.7" fill="#c8324a" fill-opacity="0.13" stroke="#c8324a" stroke-width="1.2"/><rect x="131.2" y="68.3" width="32.4" height="80.9" fill="#c8324a" fill-opacity="0.13" stroke="#c8324a" stroke-width="1.2"/><rect x="163.6" y="34.8" width="32.4" height="114.4" fill="#c8324a" fill-opacity="0.13" stroke="#c8324a" stroke-width="1.2"/><line x1="16" y1="149.2" x2="224.8" y2="149.2" stroke="#1f2530" stroke-width="1.4"/><polygon points="232.8,149.2 224.8,153 224.8,145.4" fill="#1f2530"/><line x1="30.4" y1="157.6" x2="30.4" y2="12" stroke="#1f2530" stroke-width="1.4"/><polygon points="30.4,4 34.2,12 26.6,12" fill="#1f2530"/><text x="228.8" y="168.2" text-anchor="middle" font-size="15" fill="#1f2530"><tspan font-style="italic">x</tspan></text><text x="20.4" y="14" text-anchor="end" font-size="15" fill="#1f2530"><tspan font-style="italic">y</tspan></text><polyline points="30.4,129.6 32.9,129.6 35.4,129.5 37.9,129.4 40.4,129.3 42.9,129.1 45.4,128.8 47.9,128.5 50.4,128.2 52.9,127.9 55.4,127.4 57.9,127 60.4,126.5 62.9,125.9 65.4,125.4 67.9,124.7 70.4,124.1 72.9,123.4 75.4,122.6 77.9,121.8 80.4,121 82.9,120.1 85.4,119.1 87.9,118.2 90.4,117.2 92.9,116.1 95.4,115 97.9,113.9 100.4,112.7 102.9,111.4 105.4,110.2 107.9,108.8 110.4,107.5 112.9,106.1 115.4,104.6 117.9,103.1 120.4,101.6 122.9,100 125.4,98.4 127.9,96.7 130.4,95 132.9,93.3 135.4,91.5 137.9,89.7 140.4,87.8 142.9,85.9 145.4,83.9 147.9,81.9 150.4,79.8 152.9,77.7 155.4,75.6 157.9,73.4 160.4,71.2 162.9,68.9 165.4,66.6 167.9,64.2 170.4,61.8 172.9,59.4 175.4,56.9 177.9,54.4 180.4,51.8 182.9,49.2 185.4,46.6 187.9,43.9 190.4,41.1 192.9,38.3 195.4,35.5 197.9,32.6 200.4,29.7 202.9,26.7 205.4,23.7 207.9,20.7 210.4,17.6" fill="none" stroke="#2563c9" stroke-width="2.2" stroke-linejoin="round"/><text x="66.4" y="168.2" text-anchor="middle" font-size="15" fill="#1f2530"><tspan font-style="italic">a</tspan></text><text x="196" y="168.2" text-anchor="middle" font-size="15" fill="#1f2530"><tspan font-style="italic">b</tspan></text><text x="104.2" y="27.4" text-anchor="middle" font-size="15" fill="#2563c9"><tspan font-style="italic">y</tspan> = <tspan font-style="italic">f</tspan>(<tspan font-style="italic">x</tspan>)</text><line x1="131.2" y1="158.2" x2="163.6" y2="158.2" stroke="#1f2530" stroke-width="1.2"/><line x1="131.2" y1="155.2" x2="131.2" y2="161.2" stroke="#1f2530" stroke-width="1.2"/><line x1="163.6" y1="155.2" x2="163.6" y2="161.2" stroke="#1f2530" stroke-width="1.2"/><text x="147.4" y="173.2" text-anchor="middle" font-size="15" fill="#1f2530">Δ<tspan font-style="italic">x</tspan></text><polygon points="327.2,149.2 327.2,125.1 329.7,124.5 332.2,123.8 334.7,123.1 337.2,122.3 339.7,121.5 342.2,120.6 344.6,119.7 347.1,118.8 349.6,117.8 352.1,116.8 354.6,115.7 357.1,114.6 359.6,113.4 362.1,112.2 364.6,111 367.1,109.7 369.6,108.4 372.1,107 374.6,105.6 377,104.1 379.5,102.6 382,101.1 384.5,99.5 387,97.9 389.5,96.2 392,94.5 394.5,92.7 397,90.9 399.5,89.1 402,87.2 404.5,85.3 407,83.3 409.4,81.3 411.9,79.2 414.4,77.1 416.9,75 419.4,72.8 421.9,70.5 424.4,68.3 426.9,66 429.4,63.6 431.9,61.2 434.4,58.7 436.9,56.3 439.4,53.7 441.8,51.2 444.3,48.5 446.8,45.9 449.3,43.2 451.8,40.4 454.3,37.6 456.8,34.8 456.8,149.2" fill="#2563c9" fill-opacity="0.2"/><rect x="327.2" y="123.1" width="7.2" height="26.1" fill="#c8324a" fill-opacity="0.13" stroke="#c8324a" stroke-width="1.2"/><rect x="334.4" y="120.8" width="7.2" height="28.4" fill="#c8324a" fill-opacity="0.13" stroke="#c8324a" stroke-width="1.2"/><rect x="341.6" y="118.1" width="7.2" height="31.1" fill="#c8324a" fill-opacity="0.13" stroke="#c8324a" stroke-width="1.2"/><rect x="348.8" y="115.1" width="7.2" height="34.1" fill="#c8324a" fill-opacity="0.13" stroke="#c8324a" stroke-width="1.2"/><rect x="356" y="111.7" width="7.2" height="37.5" fill="#c8324a" fill-opacity="0.13" stroke="#c8324a" stroke-width="1.2"/><rect x="363.2" y="107.9" width="7.2" height="41.3" fill="#c8324a" fill-opacity="0.13" stroke="#c8324a" stroke-width="1.2"/><rect x="370.4" y="103.8" width="7.2" height="45.4" fill="#c8324a" fill-opacity="0.13" stroke="#c8324a" stroke-width="1.2"/><rect x="377.6" y="99.3" width="7.2" height="49.9" fill="#c8324a" fill-opacity="0.13" stroke="#c8324a" stroke-width="1.2"/><rect x="384.8" y="94.5" width="7.2" height="54.7" fill="#c8324a" fill-opacity="0.13" stroke="#c8324a" stroke-width="1.2"/><rect x="392" y="89.3" width="7.2" height="59.9" fill="#c8324a" fill-opacity="0.13" stroke="#c8324a" stroke-width="1.2"/><rect x="399.2" y="83.7" width="7.2" height="65.5" fill="#c8324a" fill-opacity="0.13" stroke="#c8324a" stroke-width="1.2"/><rect x="406.4" y="77.8" width="7.2" height="71.4" fill="#c8324a" fill-opacity="0.13" stroke="#c8324a" stroke-width="1.2"/><rect x="413.6" y="71.5" width="7.2" height="77.7" fill="#c8324a" fill-opacity="0.13" stroke="#c8324a" stroke-width="1.2"/><rect x="420.8" y="64.9" width="7.2" height="84.3" fill="#c8324a" fill-opacity="0.13" stroke="#c8324a" stroke-width="1.2"/><rect x="428" y="57.9" width="7.2" height="91.3" fill="#c8324a" fill-opacity="0.13" stroke="#c8324a" stroke-width="1.2"/><rect x="435.2" y="50.6" width="7.2" height="98.6" fill="#c8324a" fill-opacity="0.13" stroke="#c8324a" stroke-width="1.2"/><rect x="442.4" y="42.9" width="7.2" height="106.3" fill="#c8324a" fill-opacity="0.13" stroke="#c8324a" stroke-width="1.2"/><rect x="449.6" y="34.8" width="7.2" height="114.4" fill="#c8324a" fill-opacity="0.13" stroke="#c8324a" stroke-width="1.2"/><line x1="276.8" y1="149.2" x2="485.6" y2="149.2" stroke="#1f2530" stroke-width="1.4"/><polygon points="493.6,149.2 485.6,153 485.6,145.4" fill="#1f2530"/><line x1="291.2" y1="157.6" x2="291.2" y2="12" stroke="#1f2530" stroke-width="1.4"/><polygon points="291.2,4 295,12 287.4,12" fill="#1f2530"/><text x="489.6" y="168.2" text-anchor="middle" font-size="15" fill="#1f2530"><tspan font-style="italic">x</tspan></text><text x="281.2" y="14" text-anchor="end" font-size="15" fill="#1f2530"><tspan font-style="italic">y</tspan></text><polyline points="291.2,129.6 293.7,129.6 296.1,129.5 298.6,129.4 301.1,129.3 303.5,129.1 306,128.8 308.5,128.6 310.9,128.3 313.4,127.9 315.9,127.5 318.3,127.1 320.8,126.6 323.3,126 325.7,125.5 328.2,124.9 330.7,124.2 333.1,123.5 335.6,122.8 338,122 340.5,121.2 343,120.3 345.4,119.4 347.9,118.5 350.4,117.5 352.8,116.5 355.3,115.4 357.8,114.3 360.2,113.1 362.7,111.9 365.2,110.7 367.6,109.4 370.1,108.1 372.6,106.7 375,105.3 377.5,103.9 380,102.4 382.4,100.8 384.9,99.3 387.4,97.6 389.8,96 392.3,94.3 394.8,92.5 397.2,90.7 399.7,88.9 402.2,87 404.6,85.1 407.1,83.2 409.6,81.2 412,79.1 414.5,77.1 417,74.9 419.4,72.8 421.9,70.6 424.4,68.3 426.8,66 429.3,63.7 431.7,61.3 434.2,58.9 436.7,56.4 439.1,53.9 441.6,51.4 444.1,48.8 446.5,46.2 449,43.5 451.5,40.8 453.9,38 456.4,35.3 458.9,32.4 461.3,29.5 463.8,26.6 466.3,23.7 468.7,20.6 471.2,17.6" fill="none" stroke="#2563c9" stroke-width="2.2" stroke-linejoin="round"/><text x="327.2" y="168.2" text-anchor="middle" font-size="15" fill="#1f2530"><tspan font-style="italic">a</tspan></text><text x="456.8" y="168.2" text-anchor="middle" font-size="15" fill="#1f2530"><tspan font-style="italic">b</tspan></text><text x="365" y="27.4" text-anchor="middle" font-size="15" fill="#2563c9"><tspan font-style="italic">y</tspan> = <tspan font-style="italic">f</tspan>(<tspan font-style="italic">x</tspan>)</text></svg><svg class="dia-smal" viewBox="0 0 239 372" width="311" height="484" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" style="display:none" role="img" aria-label="Området under grafen till f mellan x = a och x = b, till vänster täckt av fyra breda rektanglar som sticker upp ovanför grafen, till höger av arton smala rektanglar som nästan följer grafen."><polygon points="66.4,149.2 66.4,125.1 68.9,124.5 71.4,123.8 73.9,123.1 76.4,122.3 78.9,121.5 81.4,120.6 83.8,119.7 86.3,118.8 88.8,117.8 91.3,116.8 93.8,115.7 96.3,114.6 98.8,113.4 101.3,112.2 103.8,111 106.3,109.7 108.8,108.4 111.3,107 113.8,105.6 116.2,104.1 118.7,102.6 121.2,101.1 123.7,99.5 126.2,97.9 128.7,96.2 131.2,94.5 133.7,92.7 136.2,90.9 138.7,89.1 141.2,87.2 143.7,85.3 146.2,83.3 148.6,81.3 151.1,79.2 153.6,77.1 156.1,75 158.6,72.8 161.1,70.5 163.6,68.3 166.1,66 168.6,63.6 171.1,61.2 173.6,58.7 176.1,56.3 178.6,53.7 181,51.2 183.5,48.5 186,45.9 188.5,43.2 191,40.4 193.5,37.6 196,34.8 196,149.2" fill="#2563c9" fill-opacity="0.2"/><rect x="66.4" y="113.4" width="32.4" height="35.8" fill="#c8324a" fill-opacity="0.13" stroke="#c8324a" stroke-width="1.2"/><rect x="98.8" y="94.5" width="32.4" height="54.7" fill="#c8324a" fill-opacity="0.13" stroke="#c8324a" stroke-width="1.2"/><rect x="131.2" y="68.3" width="32.4" height="80.9" fill="#c8324a" fill-opacity="0.13" stroke="#c8324a" stroke-width="1.2"/><rect x="163.6" y="34.8" width="32.4" height="114.4" fill="#c8324a" fill-opacity="0.13" stroke="#c8324a" stroke-width="1.2"/><line x1="16" y1="149.2" x2="224.8" y2="149.2" stroke="#1f2530" stroke-width="1.4"/><polygon points="232.8,149.2 224.8,153 224.8,145.4" fill="#1f2530"/><line x1="30.4" y1="157.6" x2="30.4" y2="12" stroke="#1f2530" stroke-width="1.4"/><polygon points="30.4,4 34.2,12 26.6,12" fill="#1f2530"/><text x="228.8" y="168.2" text-anchor="middle" font-size="15" fill="#1f2530"><tspan font-style="italic">x</tspan></text><text x="20.4" y="14" text-anchor="end" font-size="15" fill="#1f2530"><tspan font-style="italic">y</tspan></text><polyline points="30.4,129.6 32.9,129.6 35.4,129.5 37.9,129.4 40.4,129.3 42.9,129.1 45.4,128.8 47.9,128.5 50.4,128.2 52.9,127.9 55.4,127.4 57.9,127 60.4,126.5 62.9,125.9 65.4,125.4 67.9,124.7 70.4,124.1 72.9,123.4 75.4,122.6 77.9,121.8 80.4,121 82.9,120.1 85.4,119.1 87.9,118.2 90.4,117.2 92.9,116.1 95.4,115 97.9,113.9 100.4,112.7 102.9,111.4 105.4,110.2 107.9,108.8 110.4,107.5 112.9,106.1 115.4,104.6 117.9,103.1 120.4,101.6 122.9,100 125.4,98.4 127.9,96.7 130.4,95 132.9,93.3 135.4,91.5 137.9,89.7 140.4,87.8 142.9,85.9 145.4,83.9 147.9,81.9 150.4,79.8 152.9,77.7 155.4,75.6 157.9,73.4 160.4,71.2 162.9,68.9 165.4,66.6 167.9,64.2 170.4,61.8 172.9,59.4 175.4,56.9 177.9,54.4 180.4,51.8 182.9,49.2 185.4,46.6 187.9,43.9 190.4,41.1 192.9,38.3 195.4,35.5 197.9,32.6 200.4,29.7 202.9,26.7 205.4,23.7 207.9,20.7 210.4,17.6" fill="none" stroke="#2563c9" stroke-width="2.2" stroke-linejoin="round"/><text x="66.4" y="168.2" text-anchor="middle" font-size="15" fill="#1f2530"><tspan font-style="italic">a</tspan></text><text x="196" y="168.2" text-anchor="middle" font-size="15" fill="#1f2530"><tspan font-style="italic">b</tspan></text><text x="104.2" y="27.4" text-anchor="middle" font-size="15" fill="#2563c9"><tspan font-style="italic">y</tspan> = <tspan font-style="italic">f</tspan>(<tspan font-style="italic">x</tspan>)</text><line x1="131.2" y1="158.2" x2="163.6" y2="158.2" stroke="#1f2530" stroke-width="1.2"/><line x1="131.2" y1="155.2" x2="131.2" y2="161.2" stroke="#1f2530" stroke-width="1.2"/><line x1="163.6" y1="155.2" x2="163.6" y2="161.2" stroke="#1f2530" stroke-width="1.2"/><text x="147.4" y="173.2" text-anchor="middle" font-size="15" fill="#1f2530">Δ<tspan font-style="italic">x</tspan></text><polygon points="66.4,342.8 66.4,318.7 68.9,318.1 71.4,317.4 73.9,316.7 76.4,315.9 78.9,315.1 81.4,314.2 83.8,313.3 86.3,312.4 88.8,311.4 91.3,310.4 93.8,309.3 96.3,308.2 98.8,307 101.3,305.8 103.8,304.6 106.3,303.3 108.8,302 111.3,300.6 113.8,299.2 116.2,297.7 118.7,296.2 121.2,294.7 123.7,293.1 126.2,291.5 128.7,289.8 131.2,288.1 133.7,286.3 136.2,284.5 138.7,282.7 141.2,280.8 143.7,278.9 146.2,276.9 148.6,274.9 151.1,272.8 153.6,270.7 156.1,268.6 158.6,266.4 161.1,264.1 163.6,261.9 166.1,259.6 168.6,257.2 171.1,254.8 173.6,252.3 176.1,249.9 178.6,247.3 181,244.8 183.5,242.1 186,239.5 188.5,236.8 191,234 193.5,231.2 196,228.4 196,342.8" fill="#2563c9" fill-opacity="0.2"/><rect x="66.4" y="316.7" width="7.2" height="26.1" fill="#c8324a" fill-opacity="0.13" stroke="#c8324a" stroke-width="1.2"/><rect x="73.6" y="314.4" width="7.2" height="28.4" fill="#c8324a" fill-opacity="0.13" stroke="#c8324a" stroke-width="1.2"/><rect x="80.8" y="311.7" width="7.2" height="31.1" fill="#c8324a" fill-opacity="0.13" stroke="#c8324a" stroke-width="1.2"/><rect x="88" y="308.7" width="7.2" height="34.1" fill="#c8324a" fill-opacity="0.13" stroke="#c8324a" stroke-width="1.2"/><rect x="95.2" y="305.3" width="7.2" height="37.5" fill="#c8324a" fill-opacity="0.13" stroke="#c8324a" stroke-width="1.2"/><rect x="102.4" y="301.5" width="7.2" height="41.3" fill="#c8324a" fill-opacity="0.13" stroke="#c8324a" stroke-width="1.2"/><rect x="109.6" y="297.4" width="7.2" height="45.4" fill="#c8324a" fill-opacity="0.13" stroke="#c8324a" stroke-width="1.2"/><rect x="116.8" y="292.9" width="7.2" height="49.9" fill="#c8324a" fill-opacity="0.13" stroke="#c8324a" stroke-width="1.2"/><rect x="124" y="288.1" width="7.2" height="54.7" fill="#c8324a" fill-opacity="0.13" stroke="#c8324a" stroke-width="1.2"/><rect x="131.2" y="282.9" width="7.2" height="59.9" fill="#c8324a" fill-opacity="0.13" stroke="#c8324a" stroke-width="1.2"/><rect x="138.4" y="277.3" width="7.2" height="65.5" fill="#c8324a" fill-opacity="0.13" stroke="#c8324a" stroke-width="1.2"/><rect x="145.6" y="271.4" width="7.2" height="71.4" fill="#c8324a" fill-opacity="0.13" stroke="#c8324a" stroke-width="1.2"/><rect x="152.8" y="265.1" width="7.2" height="77.7" fill="#c8324a" fill-opacity="0.13" stroke="#c8324a" stroke-width="1.2"/><rect x="160" y="258.5" width="7.2" height="84.3" fill="#c8324a" fill-opacity="0.13" stroke="#c8324a" stroke-width="1.2"/><rect x="167.2" y="251.5" width="7.2" height="91.3" fill="#c8324a" fill-opacity="0.13" stroke="#c8324a" stroke-width="1.2"/><rect x="174.4" y="244.2" width="7.2" height="98.6" fill="#c8324a" fill-opacity="0.13" stroke="#c8324a" stroke-width="1.2"/><rect x="181.6" y="236.5" width="7.2" height="106.3" fill="#c8324a" fill-opacity="0.13" stroke="#c8324a" stroke-width="1.2"/><rect x="188.8" y="228.4" width="7.2" height="114.4" fill="#c8324a" fill-opacity="0.13" stroke="#c8324a" stroke-width="1.2"/><line x1="16" y1="342.8" x2="224.8" y2="342.8" stroke="#1f2530" stroke-width="1.4"/><polygon points="232.8,342.8 224.8,346.6 224.8,339" fill="#1f2530"/><line x1="30.4" y1="351.2" x2="30.4" y2="205.6" stroke="#1f2530" stroke-width="1.4"/><polygon points="30.4,197.6 34.2,205.6 26.6,205.6" fill="#1f2530"/><text x="228.8" y="361.8" text-anchor="middle" font-size="15" fill="#1f2530"><tspan font-style="italic">x</tspan></text><text x="20.4" y="207.6" text-anchor="end" font-size="15" fill="#1f2530"><tspan font-style="italic">y</tspan></text><polyline points="30.4,323.2 32.9,323.2 35.4,323.1 37.9,323 40.4,322.9 42.9,322.7 45.4,322.4 47.9,322.1 50.4,321.8 52.9,321.4 55.4,321 57.9,320.6 60.4,320.1 62.9,319.5 65.4,319 67.9,318.3 70.4,317.7 72.9,317 75.4,316.2 77.9,315.4 80.4,314.6 82.9,313.7 85.4,312.7 87.9,311.8 90.4,310.8 92.9,309.7 95.4,308.6 97.9,307.4 100.4,306.3 102.9,305 105.4,303.8 107.9,302.4 110.4,301.1 112.9,299.7 115.4,298.2 117.9,296.7 120.4,295.2 122.9,293.6 125.4,292 127.9,290.3 130.4,288.6 132.9,286.9 135.4,285.1 137.9,283.3 140.4,281.4 142.9,279.4 145.4,277.5 147.9,275.5 150.4,273.4 152.9,271.3 155.4,269.2 157.9,267 160.4,264.8 162.9,262.5 165.4,260.2 167.9,257.8 170.4,255.4 172.9,253 175.4,250.5 177.9,248 180.4,245.4 182.9,242.8 185.4,240.2 187.9,237.4 190.4,234.7 192.9,231.9 195.4,229.1 197.9,226.2 200.4,223.3 202.9,220.3 205.4,217.3 207.9,214.3 210.4,211.2" fill="none" stroke="#2563c9" stroke-width="2.2" stroke-linejoin="round"/><text x="66.4" y="361.8" text-anchor="middle" font-size="15" fill="#1f2530"><tspan font-style="italic">a</tspan></text><text x="196" y="361.8" text-anchor="middle" font-size="15" fill="#1f2530"><tspan font-style="italic">b</tspan></text><text x="104.2" y="221" text-anchor="middle" font-size="15" fill="#2563c9"><tspan font-style="italic">y</tspan> = <tspan font-style="italic">f</tspan>(<tspan font-style="italic">x</tspan>)</text></svg>
:::

Området $A$ ligger ovanför $x$-axeln och räknas som positivt i integralen från $a$ till $b$.
Området $B$ ligger under och räknas som negativt:

::: figur
<svg viewBox="0 0 282 198" width="338" height="238" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="Grafen till f skär x-axeln i x = a, i en punkt till och i x = b. Området A ligger ovanför x-axeln och området B under den."><polygon points="49.6,87.6 49.6,87.6 52.1,79.1 54.6,71.4 57,64.4 59.5,58 62,52.3 64.5,47.2 67,42.7 69.4,38.8 71.9,35.5 74.4,32.8 76.9,30.6 79.4,28.9 81.9,27.7 84.3,26.9 86.8,26.7 89.3,26.9 91.8,27.5 94.3,28.4 96.7,29.8 99.2,31.6 101.7,33.6 104.2,36 106.7,38.7 109.1,41.7 111.6,45 114.1,48.5 116.6,52.2 119.1,56.1 121.6,60.2 124,64.5 126.5,68.9 129,73.4 131.5,78.1 134,82.8 136.4,87.6 136.4,87.6" fill="#2563c9" fill-opacity="0.2"/><polygon points="136.4,87.6 136.4,87.6 138.9,92.4 141.3,97.2 143.8,102 146.2,106.8 148.7,111.6 151.1,116.3 153.6,121 156,125.6 158.4,130.1 160.9,134.4 163.3,138.6 165.8,142.7 168.2,146.6 170.7,150.3 173.1,153.7 175.6,157 178,160 180.5,162.7 182.9,165.1 185.3,167.2 187.8,169 190.2,170.4 192.7,171.5 195.1,172.2 197.6,172.5 200,172.4 202.5,171.8 204.9,170.8 207.4,169.3 209.8,167.3 212.3,164.7 214.7,161.7 217.1,158.1 219.6,153.9 222,149.2 224.5,143.8 226.9,137.8 229.4,131.1 231.8,123.8 234.3,115.8 236.7,107.2 239.2,97.7 241.6,87.6 241.6,87.6" fill="#c8324a" fill-opacity="0.2"/><line x1="8" y1="87.6" x2="267.2" y2="87.6" stroke="#1f2530" stroke-width="1.4"/><polygon points="275.2,87.6 267.2,91.4 267.2,83.8" fill="#1f2530"/><line x1="24" y1="192" x2="24" y2="12" stroke="#1f2530" stroke-width="1.4"/><polygon points="24,4 27.8,12 20.2,12" fill="#1f2530"/><text x="271.2" y="108.6" text-anchor="middle" font-size="17" fill="#1f2530"><tspan font-style="italic">x</tspan></text><text x="14" y="14" text-anchor="end" font-size="17" fill="#1f2530"><tspan font-style="italic">y</tspan></text><polyline points="43.8,110.1 46.3,99.9 48.8,90.6 51.3,81.9 53.7,74 56.2,66.7 58.7,60.1 61.1,54.2 63.6,48.9 66.1,44.2 68.5,40.2 71,36.7 73.5,33.7 76,31.3 78.4,29.4 80.9,28.1 83.4,27.2 85.8,26.7 88.3,26.7 90.8,27.2 93.2,28 95.7,29.2 98.2,30.8 100.7,32.7 103.1,35 105.6,37.5 108.1,40.4 110.5,43.5 113,46.9 115.5,50.5 117.9,54.3 120.4,58.3 122.9,62.5 125.4,66.8 127.8,71.3 130.3,75.9 132.8,80.5 135.2,85.3 137.7,90.1 140.2,94.9 142.6,99.8 145.1,104.7 147.6,109.5 150.1,114.3 152.5,119 155,123.7 157.5,128.3 159.9,132.7 162.4,137.1 164.9,141.2 167.4,145.2 169.8,149 172.3,152.6 174.8,155.9 177.2,159 179.7,161.9 182.2,164.4 184.6,166.6 187.1,168.5 189.6,170.1 192.1,171.3 194.5,172.1 197,172.5 199.5,172.4 201.9,172 204.4,171 206.9,169.6 209.3,167.7 211.8,165.2 214.3,162.2 216.8,158.7 219.2,154.6 221.7,149.8 224.2,144.5 226.6,138.5 229.1,131.9 231.6,124.6 234,116.6 236.5,107.9 239,98.4 241.5,88.2 243.9,77.2 246.4,65.5" fill="none" stroke="#2563c9" stroke-width="2.2" stroke-linejoin="round"/><text x="55.6" y="108.6" text-anchor="middle" font-size="17" fill="#1f2530"><tspan font-style="italic">a</tspan></text><text x="249.6" y="108.6" text-anchor="middle" font-size="17" fill="#1f2530"><tspan font-style="italic">b</tspan></text><text x="91.2" y="72.8" text-anchor="middle" font-size="17" fill="#1f2530"><tspan font-style="italic">A</tspan></text><text x="190.4" y="128.6" text-anchor="middle" font-size="17" fill="#1f2530"><tspan font-style="italic">B</tspan></text><text x="129.6" y="39" text-anchor="start" font-size="17" fill="#2563c9"><tspan font-style="italic">y</tspan> = <tspan font-style="italic">f</tspan>(<tspan font-style="italic">x</tspan>)</text></svg>
:::

Arean mellan två kurvor är integralen av den övre funktionen minus den undre:

::: figur
<svg viewBox="0 0 294 246" width="353" height="295" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="Två kurvor. Kurvan f(x) ligger över kurvan g(x). Området mellan dem från x = a till x = b är skuggat och har arean A."><polygon points="75.2,82.3 77.5,79.8 79.8,77.4 82,75 84.3,72.8 86.6,70.6 88.9,68.5 91.2,66.4 93.4,64.5 95.7,62.6 98,60.8 100.3,59.1 102.6,57.5 104.8,56 107.1,54.5 109.4,53.1 111.7,51.8 114,50.6 116.2,49.5 118.5,48.4 120.8,47.4 123.1,46.5 125.4,45.7 127.6,45 129.9,44.3 132.2,43.8 134.5,43.3 136.8,42.8 139,42.5 141.3,42.3 143.6,42.1 145.9,42 148.2,42 150.4,42.1 152.7,42.2 155,42.5 157.3,42.8 159.6,43.2 161.8,43.7 164.1,44.2 166.4,44.9 168.7,45.6 171,46.4 173.2,47.3 175.5,48.2 177.8,49.3 180.1,50.4 182.4,51.6 184.6,52.9 186.9,54.3 189.2,55.7 191.5,57.3 193.8,58.9 196,60.6 198.3,62.3 200.6,64.2 202.9,66.1 205.2,68.1 207.4,70.2 209.7,72.4 212,74.7 212,132 209.7,132.5 207.4,133 205.2,133.5 202.9,134 200.6,134.5 198.3,135 196,135.5 193.8,136 191.5,136.5 189.2,137 186.9,137.5 184.6,138 182.4,138.5 180.1,139 177.8,139.5 175.5,140 173.2,140.5 171,141 168.7,141.5 166.4,142 164.1,142.5 161.8,143 159.6,143.5 157.3,144 155,144.5 152.7,145 150.4,145.5 148.2,146 145.9,146.5 143.6,147 141.3,147.5 139,148.1 136.8,148.6 134.5,149.1 132.2,149.6 129.9,150.1 127.6,150.6 125.4,151.1 123.1,151.6 120.8,152.1 118.5,152.6 116.2,153.1 114,153.6 111.7,154.1 109.4,154.6 107.1,155.1 104.8,155.6 102.6,156.1 100.3,156.6 98,157.1 95.7,157.6 93.4,158.1 91.2,158.6 88.9,159.1 86.6,159.6 84.3,160.1 82,160.6 79.8,161.1 77.5,161.6 75.2,162.1" fill="#2563c9" fill-opacity="0.2"/><line x1="75.2" y1="207.6" x2="75.2" y2="162.1" stroke="#1f2530" stroke-width="1.1" stroke-dasharray="4 3" opacity="0.7"/><line x1="212" y1="207.6" x2="212" y2="132" stroke="#1f2530" stroke-width="1.1" stroke-dasharray="4 3" opacity="0.7"/><line x1="75.2" y1="162.1" x2="75.2" y2="82.3" stroke="#2563c9" stroke-width="1.4"/><line x1="212" y1="132" x2="212" y2="74.7" stroke="#2563c9" stroke-width="1.4"/><line x1="14" y1="207.6" x2="276" y2="207.6" stroke="#1f2530" stroke-width="1.4"/><polygon points="284,207.6 276,211.4 276,203.8" fill="#1f2530"/><line x1="32" y1="240" x2="32" y2="14" stroke="#1f2530" stroke-width="1.4"/><polygon points="32,6 35.8,14 28.2,14" fill="#1f2530"/><text x="280" y="228.6" text-anchor="middle" font-size="17" fill="#1f2530"><tspan font-style="italic">x</tspan></text><text x="22" y="17" text-anchor="end" font-size="17" fill="#1f2530"><tspan font-style="italic">y</tspan></text><polyline points="39.2,132.7 41.7,128.5 44.2,124.5 46.8,120.5 49.3,116.6 51.8,112.8 54.3,109.1 56.8,105.5 59.4,102 61.9,98.6 64.4,95.3 66.9,92.1 69.4,89 72,86 74.5,83.1 77,80.3 79.5,77.6 82,75 84.6,72.5 87.1,70.1 89.6,67.8 92.1,65.6 94.6,63.5 97.2,61.5 99.7,59.6 102.2,57.8 104.7,56 107.2,54.4 109.8,52.9 112.3,51.5 114.8,50.2 117.3,48.9 119.8,47.8 122.4,46.8 124.9,45.9 127.4,45 129.9,44.3 132.4,43.7 135,43.2 137.5,42.7 140,42.4 142.5,42.2 145,42 147.6,42 150.1,42.1 152.6,42.2 155.1,42.5 157.6,42.8 160.2,43.3 162.7,43.9 165.2,44.5 167.7,45.3 170.2,46.1 172.8,47.1 175.3,48.1 177.8,49.3 180.3,50.5 182.8,51.9 185.4,53.3 187.9,54.9 190.4,56.5 192.9,58.3 195.4,60.1 198,62 200.5,64.1 203,66.2 205.5,68.5 208,70.8 210.6,73.2 213.1,75.8 215.6,78.4 218.1,81.1 220.6,83.9 223.2,86.9 225.7,89.9 228.2,93 230.7,96.3 233.2,99.6 235.8,103 238.3,106.5 240.8,110.1" fill="none" stroke="#2563c9" stroke-width="2.2" stroke-linejoin="round"/><polyline points="32,171.6 34.7,171 37.5,170.4 40.2,169.8 43,169.2 45.7,168.6 48.5,168 51.2,167.4 54,166.8 56.7,166.2 59.4,165.6 62.2,165 64.9,164.4 67.7,163.7 70.4,163.1 73.2,162.5 75.9,161.9 78.7,161.3 81.4,160.7 84.2,160.1 86.9,159.5 89.6,158.9 92.4,158.3 95.1,157.7 97.9,157.1 100.6,156.5 103.4,155.9 106.1,155.3 108.9,154.7 111.6,154.1 114.4,153.5 117.1,152.9 119.8,152.3 122.6,151.7 125.3,151.1 128.1,150.5 130.8,149.9 133.6,149.3 136.3,148.7 139.1,148 141.8,147.4 144.5,146.8 147.3,146.2 150,145.6 152.8,145 155.5,144.4 158.3,143.8 161,143.2 163.8,142.6 166.5,142 169.3,141.4 172,140.8 174.7,140.2 177.5,139.6 180.2,139 183,138.4 185.7,137.8 188.5,137.2 191.2,136.6 194,136 196.7,135.4 199.4,134.8 202.2,134.2 204.9,133.6 207.7,133 210.4,132.3 213.2,131.7 215.9,131.1 218.7,130.5 221.4,129.9 224.2,129.3 226.9,128.7 229.6,128.1 232.4,127.5 235.1,126.9 237.9,126.3 240.6,125.7 243.4,125.1 246.1,124.5 248.9,123.9 251.6,123.3" fill="none" stroke="#4a7d3a" stroke-width="2.2" stroke-linejoin="round"/><text x="226" y="72.7" text-anchor="start" font-size="17" fill="#2563c9"><tspan font-style="italic">f</tspan>(<tspan font-style="italic">x</tspan>)</text><text x="243.6" y="114.3" text-anchor="start" font-size="17" fill="#4a7d3a"><tspan font-style="italic">g</tspan>(<tspan font-style="italic">x</tspan>)</text><line x1="75.2" y1="204.6" x2="75.2" y2="210.6" stroke="#1f2530" stroke-width="1.4"/><text x="75.2" y="228.6" text-anchor="middle" font-size="17" fill="#1f2530"><tspan font-style="italic">a</tspan></text><line x1="212" y1="204.6" x2="212" y2="210.6" stroke="#1f2530" stroke-width="1.4"/><text x="212" y="228.6" text-anchor="middle" font-size="17" fill="#1f2530"><tspan font-style="italic">b</tspan></text><text x="143.6" y="111" text-anchor="middle" font-size="17" fill="#1f2530"><tspan font-style="italic">A</tspan></text></svg>
:::

## Inför provet

- Kan du förklara vad en primitiv funktion är och kontrollera den genom att derivera?
- Vet du skillnaden mellan en och samtliga primitiva funktioner?
- Kan du ta fram primitiva funktioner till potenser, konstanter och $e^{kx}$?
- Kan du skriva om en funktion till potenser när $x$ står i nämnaren eller under ett
  rottecken?
- Kan du bestämma $C$ med hjälp av ett villkor?
- Kan du gå från acceleration till hastighet och från hastighet till sträcka?
- Kan du förklara hur en summa av smala rektanglar blir en integral?
- Kan du beräkna en integral ur en graf med rektanglar och trianglar?
- Kan du avgöra integralens tecken, och vet du skillnaden mellan integralen och arean?
- Kan du beräkna en integral med en primitiv funktion och sätta ut parenteserna rätt?
- Kan du förklara varför $C$ försvinner i en bestämd integral?
- Kan du bestämma en okänd gräns när integralens värde är givet?
- Kan du beräkna arean mellan två kurvor, även när du själv måste bestämma gränserna?
- Vet du när området måste delas upp?
- Kan du beräkna integraler med GeoGebra, både som närmevärde och exakt?
- Kan du tolka en integral i ord med hjälp av enheten och gränserna?
- Kan du skilja på förändringen och värdet efteråt?
- Kan du avgöra hur långt något har rört sig när hastigheten är negativ en del av tiden?
