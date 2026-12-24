---
id: ma2a-3.S
title: Sammanfattning
course: Matematik nivå 2a
chapter: Andragradsfunktioner
chapterNumber: 3
section: '3.S'
---

# Sammanfattning: Andragradsfunktioner

Kapitlet började med funktioner. Du har räknat ut funktionsvärden, satt in uttryck som
$a + 1$ och beskrivit vilka värden $x$ och $y$ kan ha. Sedan har du arbetat med
andragradsfunktioner. Du har tagit fram nollställen, symmetrilinje och extrempunkt, både
ur grafen och med räkning. Till sist har du använt extrempunkten för att hitta det
största eller minsta värdet i verkliga situationer, för hand och med GeoGebra.

## Begrepp att kunna

**Funktioner**

- **funktion**: en regel som ger exakt ett värde på $y$ för varje värde på $x$.
- **funktionsvärde**: värdet som funktionen ger. $f(5)$ är funktionsvärdet för $x = 5$.
- **definitionsmängd**: alla värden på $x$ som får sättas in.
- **värdemängd**: alla värden på $y$ som funktionen kan ge.

**Andragradsfunktioner**

- **andragradsfunktion**: en funktion som kan skrivas $f(x) = ax^2 + bx + c$, där $a$
  inte är 0.
- **parabel**: grafen till en andragradsfunktion.
- **nollställe**: ett $x$ där $f(x) = 0$. Där möter grafen *x*-axeln.
- **symmetrilinje**: den lodräta linje som delar parabeln i två likadana halvor. Den
  skrivs $x = x_s$.
- **extrempunkt**: parabelns högsta eller lägsta punkt. Den ligger på symmetrilinjen.
- **maximipunkt**: den högsta punkten. Dess $y$-värde är funktionens **största värde**.
- **minimipunkt**: den lägsta punkten. Dess $y$-värde är funktionens **minsta värde**.
- **spegelpunkter**: två punkter på parabeln med samma $y$-värde. De ligger lika långt
  från symmetrilinjen.

## Regler och metoder

::: formel "Räkna med en funktion"
Vi använder funktionen $f(x) = 3x + 4$.

- **Funktionsvärde:** $f(5) = 3 \cdot 5 + 4 = 19$. Grafen går genom punkten $(5, 19)$.
- **Lös $f(x) = 10$:** ekvationen är $3x + 4 = 10$. Den har lösningen $x = 2$.
- **Sätt in ett uttryck:** $a + 1$ sätts in inom parentes.

  $f(a + 1) = 3(a + 1) + 4 = 3a + 3 + 4 = 3a + 7$
- **Lös $f(a + 1) = 19$:** ekvationen är $3a + 7 = 19$. Den har lösningen $a = 4$.

  Kontroll: då är $a + 1 = 5$, och $f(5) = 19$.
:::

::: formel "Läs av i en graf"
- **$f(4)$:** gå från 4 på *x*-axeln till grafen och sedan till *y*-axeln.
- **$f(x) = -3$:** gå från $-3$ på *y*-axeln till grafen och sedan till *x*-axeln.
  Lösningarna är alla $x$ där grafen har $y = -3$.
- **$f(a + 1) = -3$:** har grafen $y = -3$ bara där $x = 2$ måste $a + 1 = 2$. Då är
  $a = 1$.
:::

::: formel "Definitionsmängd och värdemängd"
- **Definitionsmängden:** se på *x*-axeln var grafen börjar och slutar.
- **Värdemängden:** se på *y*-axeln hur lågt och hur högt grafen når.
- **Ringar:** en ifylld ring är med ($\leq$). En tom ring är inte med ($<$).
- **En hel parabel**, där alla $x$ får sättas in: extrempunkten ger värdemängden.
  - Minimipunkten $(3, -4)$ ger $f(x) \geq -4$.
  - Maximipunkten $(3, 6)$ ger $f(x) \leq 6$.
- **I verkligheten** finns gränser. Ett stearinljus är 24 cm långt och blir 2 cm kortare
  varje timme. Längden är $L(t) = 24 - 2t$. Ljuset räcker i 12 timmar, så
  $0 \leq t \leq 12$ och $0 \leq L(t) \leq 24$.
:::

::: formel "Vad *a* och *c* betyder"
I funktionen $f(x) = ax^2 + bx + c$ gäller:

- **$a$ är positivt:** parabeln öppnar sig uppåt och har en minimipunkt.
- **$a$ är negativt:** parabeln öppnar sig nedåt och har en maximipunkt.
- **Talet $c$:** grafen skär *y*-axeln där $y = c$, eftersom $f(0) = c$.
:::

::: formel "Räkna ut parabelns delar"
Vi bestämmer nollställen, symmetrilinje och extrempunkt för $f(x) = -2x^2 - 8x + 10$:

1. **Nollställena:** lös ekvationen $f(x) = 0$. Vi dividerar båda led med $-2$, och då
   blir $-2x^2 - 8x + 10 = 0$ i stället $x^2 + 4x - 5 = 0$. *pq*-formeln ger

$$
\begin{aligned}
x &= -\dfrac{4}{2} \pm \sqrt{\left(\frac{4}{2}\right)^2 - (-5)} \\
x &= -2 \pm \sqrt{9} \\
x &= -2 \pm 3
\end{aligned}
$$

Nollställena är $x_1 = 1$ och $x_2 = -5$.

2. **Symmetrilinjen** ligger mitt emellan nollställena:

$$
x_s = \dfrac{x_1 + x_2}{2} = \dfrac{1 + (-5)}{2} = -2
$$

3. **Extrempunkten:** sätt in $x_s$ i den **ursprungliga funktionen**.

$$
f(-2) = -2 \cdot (-2)^2 - 8 \cdot (-2) + 10
$$

$$
f(-2) = -8 + 16 + 10 = 18
$$

4. **Högst eller lägst?** Talet framför $x^2$ är negativt. Punkten $(-2, 18)$ är alltså en
   maximipunkt, och det största värdet är 18.
:::

::: formel "Två, ett eller inget nollställe"
Talet under rottecknet i *pq*-formeln avgör:

- **Positivt:** två nollställen. $x^2 - 6x + 5 = 0$ ger $x = 3 \pm \sqrt{4}$, alltså
  $x_1 = 5$ och $x_2 = 1$. Grafen skär *x*-axeln på två ställen.
- **Noll:** ett nollställe. $x^2 - 6x + 9 = 0$ ger $x = 3 \pm \sqrt{0}$, alltså $x = 3$.
  Grafen nuddar *x*-axeln.
- **Negativt:** inget nollställe. $x^2 - 6x + 10 = 0$ ger $x = 3 \pm \sqrt{-1}$, och
  ekvationen saknar lösning. Grafen möter inte *x*-axeln.
:::

::: formel "Symmetrilinjen utan nollställen"
Symmetrilinjen finns alltid. Funktionen $f(x) = x^2 - 6x + 10$ saknar nollställen, men vi
kan räkna på två sätt:

- **Med *pq*-formeln:** symmetrilinjen är talet före $\pm$.

$$
x_s = -\dfrac{p}{2} = -\dfrac{-6}{2} = 3
$$

- **Med spegelpunkter:** $f(0) = 10$. Vi söker det andra $x$ som ger värdet 10.

$$
\begin{aligned}
x^2 - 6x + 10 &= 10 \\
x^2 - 6x &= 0 \\
x(x - 6) &= 0
\end{aligned}
$$

Lösningarna är $x = 0$ och $x = 6$. Mitt emellan dem ligger $x_s = 3$.

Det minsta värdet är $f(3) = 3^2 - 6 \cdot 3 + 10 = 1$.
:::

::: formel "Hitta det största värdet i ett problem"
En camping hyr ut 60 platser per natt när priset är 200 kr. För varje gång priset höjs
med 10 kr hyrs 2 platser färre ut. Vilket pris ger störst intäkt?

1. **Bestäm vad $x$ står för.** Låt $x$ vara antalet höjningar.
2. **Skriv en funktion.** Priset är $200 + 10x$ kronor och antalet platser är $60 - 2x$.
   Intäkten är priset gånger antalet:

$$
I(x) = (200 + 10x)(60 - 2x)
$$

3. **Bestäm nollställena.** $200 + 10x = 0$ ger $x_1 = -20$, och $60 - 2x = 0$ ger
   $x_2 = 30$.
4. **Räkna ut symmetrilinjen:**

$$
x_s = \dfrac{-20 + 30}{2} = 5
$$

5. **Är det ett största värde?** Termen med $x^2$ är $10x \cdot (-2x) = -20x^2$. Talet
   framför $x^2$ är negativt, så parabeln har en maximipunkt.
6. **Svara på frågan.** Efter 5 höjningar är priset $200 + 10 \cdot 5 = 250$ kr. Då hyrs
   $60 - 2 \cdot 5 = 50$ platser ut, och intäkten är $250 \cdot 50 = 12\,500$ kr.

Kontroll: 4 höjningar ger $240 \cdot 52 = 12\,480$ kr och 6 höjningar ger
$260 \cdot 48 = 12\,480$ kr. Båda är mindre.
:::

::: formel "Parabel ur bredd och höjd"
Ett valv är 4 m brett vid golvet och 6 m högt på mitten.

1. Lägg origo vid den ena foten och *x*-axeln längs golvet. Nollställena är 0 och 4.
2. Med bredden $b$ kan funktionen skrivas $y = k \cdot x(x - b)$. Här blir det

$$
y = k \cdot x(x - 4)
$$

3. Sätt in punkten mitt på valvet, $(2, 6)$, och lös ut $k$:

$$
\begin{aligned}
6 &= k \cdot 2 \cdot (2 - 4) \\
6 &= -4k \\
-1{,}5 &= k
\end{aligned}
$$

Valvets form är $y = -1{,}5x(x - 4)$. Talet $k$ är negativt, eftersom valvet har en högsta
punkt.
:::

::: formel "Med GeoGebra"
- `Rot(f)`: nollställena, alltså lösningarna till $f(x) = 0$.
- `Extrempunkt(f)`: maximipunkten eller minimipunkten.
- `Skärning(f, g)`: punkterna där graferna möts. Med `g(x)=4` får du lösningarna till
  $f(x) = 4$.
- `d(x)=h(x)-g(x)`: avståndet i höjdled mellan graferna när $h$ ligger överst. Sedan ger
  `Extrempunkt(d)` det största avståndet.

**I redovisningen** skriver du vad du matade in, vad GeoGebra gav och ditt svar. Skriv
$\approx$ när svaret är avrundat.
:::

## Lätt att göra fel

- **Negativt tal utan parentes:** med $f(x) = x^2$ är $f(-3) = (-3)^2 = 9$, inte $-9$.
- **Uttryck utan parentes:** med $f(x) = 3x + 4$ är $f(a + 1) = 3(a + 1) + 4$, inte
  $3a + 1 + 4$.
- **$f(4)$ eller $f(x) = 4$:** i $f(4)$ är det $x$ som är 4. I $f(x) = 4$ är det
  funktionsvärdet.
- **Värdemängden ur ändpunkterna:** det lägsta eller högsta stället kan ligga mitt på
  grafen.
- **Fel tecken på $x_s$:** i $x^2 - 6x + 10$ är $p = -6$. Symmetrilinjen är $x = 3$, inte
  $x = -3$.
- **Insatt i fel uttryck:** sätter du in $x = -2$ i $x^2 + 4x - 5$ får du $-9$. Det största
  värdet för $f(x) = -2x^2 - 8x + 10$ är 18.
- **Struket ett nollställe för tidigt:** ett nollställe som är orimligt i verkligheten
  behövs ändå för att räkna ut symmetrilinjen.
- **Svarat på fel fråga:** läs om det är $x$ eller funktionsvärdet som söks. På campingen
  är $x$ antalet höjningar, men frågan gäller priset.

## Figurer värda att minnas

Alla delar av parabeln $f(x) = x^2 - 6x + 5$:

::: figur
<svg viewBox="-34 -203 284 343" width="369" height="446" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="Grafen till f(x) = x² − 6x + 5. Den skär y-axeln i 5 och x-axeln i 1 och 5, som är märkta nollställen. Symmetrilinjen x = 3 är streckad. Minimipunkten är 3, minus 4. Punkterna 0, 5 och 6, 5 är spegelpunkter."><line x1="0" y1="112" x2="0" y2="-168" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="28" y1="112" x2="28" y2="-168" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="56" y1="112" x2="56" y2="-168" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="84" y1="112" x2="84" y2="-168" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="112" y1="112" x2="112" y2="-168" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="140" y1="112" x2="140" y2="-168" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="168" y1="112" x2="168" y2="-168" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="196" y1="112" x2="196" y2="-168" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="0" y1="112" x2="196" y2="112" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="0" y1="84" x2="196" y2="84" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="0" y1="56" x2="196" y2="56" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="0" y1="28" x2="196" y2="28" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="0" y1="0" x2="196" y2="0" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="0" y1="-28" x2="196" y2="-28" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="0" y1="-56" x2="196" y2="-56" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="0" y1="-84" x2="196" y2="-84" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="0" y1="-112" x2="196" y2="-112" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="0" y1="-140" x2="196" y2="-140" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="0" y1="-168" x2="196" y2="-168" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="0" y1="0" x2="208" y2="0" stroke="#1f2530" stroke-width="1.6"/><polygon points="216,0 206,-4.5 206,4.5" fill="#1f2530"/><line x1="0" y1="120" x2="0" y2="-180" stroke="#1f2530" stroke-width="1.6"/><polygon points="0,-188 -4.5,-178 4.5,-178" fill="#1f2530"/><text x="216" y="-9" font-size="15" text-anchor="end" fill="#1f2530"><tspan font-style="italic">x</tspan></text><text x="9" y="-180" font-size="15" text-anchor="start" fill="#1f2530"><tspan font-style="italic">y</tspan></text><line x1="84" y1="112" x2="84" y2="-12.6" stroke="#1f7a4d" stroke-width="2" stroke-dasharray="6 4"/><line x1="84" y1="-32.2" x2="84" y2="-117.6" stroke="#1f7a4d" stroke-width="2" stroke-dasharray="6 4"/><line x1="84" y1="-138.6" x2="84" y2="-168" stroke="#1f7a4d" stroke-width="2" stroke-dasharray="6 4"/><line x1="0" y1="-140" x2="168" y2="-140" stroke="#7a4ba0" stroke-width="1.6" stroke-dasharray="2 4"/><path d="M-4.48,-167.6 L-2.27,-153.79 L-0.06,-140.34 L2.16,-127.23 L4.37,-114.47 L6.58,-102.07 L8.79,-90.01 L11,-78.3 L13.22,-66.94 L15.43,-55.93 L17.64,-45.27 L19.85,-34.96 L22.06,-25 L24.28,-15.39 L26.49,-6.13 L28.7,2.78 L30.91,11.35 L33.12,19.56 L35.34,27.42 L37.55,34.94 L39.76,42.1 L41.97,48.92 L44.18,55.38 L46.4,61.5 L48.61,67.26 L50.82,72.68 L53.03,77.75 L55.24,82.47 L57.46,86.84 L59.67,90.86 L61.88,94.53 L64.09,97.85 L66.3,100.82 L68.52,103.44 L70.73,105.71 L72.94,107.63 L75.15,109.2 L77.36,110.43 L79.58,111.3 L81.79,111.83 L84,112 L86.21,111.83 L88.42,111.3 L90.64,110.43 L92.85,109.2 L95.06,107.63 L97.27,105.71 L99.48,103.44 L101.7,100.82 L103.91,97.85 L106.12,94.53 L108.33,90.86 L110.54,86.84 L112.76,82.47 L114.97,77.75 L117.18,72.68 L119.39,67.26 L121.6,61.5 L123.82,55.38 L126.03,48.92 L128.24,42.1 L130.45,34.94 L132.66,27.42 L134.88,19.56 L137.09,11.35 L139.3,2.78 L141.51,-6.13 L143.72,-15.39 L145.94,-25 L148.15,-34.96 L150.36,-45.27 L152.57,-55.93 L154.78,-66.94 L157,-78.3 L159.21,-90.01 L161.42,-102.07 L163.63,-114.47 L165.84,-127.23 L168.06,-140.34 L170.27,-153.79 L172.48,-167.6" fill="none" stroke="#2563c9" stroke-width="2.4" stroke-linejoin="round"/><text x="19" y="18" font-size="14" text-anchor="middle" fill="#1f2530">1</text><text x="56" y="18" font-size="14" text-anchor="middle" fill="#1f2530">2</text><text x="93" y="18" font-size="14" text-anchor="middle" fill="#1f2530">3</text><text x="114" y="18" font-size="14" text-anchor="middle" fill="#1f2530">4</text><text x="149" y="18" font-size="14" text-anchor="middle" fill="#1f2530">5</text><text x="168" y="18" font-size="14" text-anchor="middle" fill="#1f2530">6</text><text x="196" y="18" font-size="14" text-anchor="middle" fill="#1f2530">7</text><text x="-7" y="116.8" font-size="14" text-anchor="end" fill="#1f2530">−4</text><text x="-7" y="88.8" font-size="14" text-anchor="end" fill="#1f2530">−3</text><text x="-7" y="60.8" font-size="14" text-anchor="end" fill="#1f2530">−2</text><text x="-7" y="32.8" font-size="14" text-anchor="end" fill="#1f2530">−1</text><text x="-7" y="-23.2" font-size="14" text-anchor="end" fill="#1f2530">1</text><text x="-7" y="-51.2" font-size="14" text-anchor="end" fill="#1f2530">2</text><text x="-7" y="-79.2" font-size="14" text-anchor="end" fill="#1f2530">3</text><text x="-7" y="-107.2" font-size="14" text-anchor="end" fill="#1f2530">4</text><text x="-7" y="-135.2" font-size="14" text-anchor="end" fill="#1f2530">5</text><text x="-7" y="-163.2" font-size="14" text-anchor="end" fill="#1f2530">6</text><circle cx="28" cy="0" r="4.4" fill="#b8480f"/><circle cx="140" cy="0" r="4.4" fill="#b8480f"/><circle cx="84" cy="112" r="4.4" fill="#1f7a4d"/><circle cx="0" cy="-140" r="4.4" fill="#7a4ba0"/><circle cx="168" cy="-140" r="4.4" fill="#7a4ba0"/><text x="84" y="-188" font-size="14" text-anchor="middle" fill="#1f7a4d">symmetrilinje</text><text x="84" y="-123" font-size="14" text-anchor="middle" fill="#7a4ba0">spegelpunkter</text><text x="84" y="-16.8" font-size="14" text-anchor="middle" fill="#b8480f">nollställen</text><text x="84" y="133" font-size="14" text-anchor="middle" fill="#1f7a4d">minimipunkt</text></svg>

Symmetrilinjen ligger mitt emellan nollställena, och mitt emellan spegelpunkterna.
:::

När en parabel öppnar sig nedåt är funktionen positiv mellan nollställena:

::: figur
<svg viewBox="-34 -148 262 250" width="354" height="338" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="En parabel som öppnar sig nedåt med nollställena 1 och 5. Mellan nollställena ligger grafen ovanför x-axeln, och där är funktionen positiv. Utanför ligger den under x-axeln, och där är funktionen negativ."><path d="M30,0 L30.00,0.00 L32.00,-7.87 L34.00,-15.47 L36.00,-22.80 L38.00,-29.87 L40.00,-36.67 L42.00,-43.20 L44.00,-49.47 L46.00,-55.47 L48.00,-61.20 L50.00,-66.67 L52.00,-71.87 L54.00,-76.80 L56.00,-81.47 L58.00,-85.87 L60.00,-90.00 L62.00,-93.87 L64.00,-97.47 L66.00,-100.80 L68.00,-103.87 L70.00,-106.67 L72.00,-109.20 L74.00,-111.47 L76.00,-113.47 L78.00,-115.20 L80.00,-116.67 L82.00,-117.87 L84.00,-118.80 L86.00,-119.47 L88.00,-119.87 L90.00,-120.00 L92.00,-119.87 L94.00,-119.47 L96.00,-118.80 L98.00,-117.87 L100.00,-116.67 L102.00,-115.20 L104.00,-113.47 L106.00,-111.47 L108.00,-109.20 L110.00,-106.67 L112.00,-103.87 L114.00,-100.80 L116.00,-97.47 L118.00,-93.87 L120.00,-90.00 L122.00,-85.87 L124.00,-81.47 L126.00,-76.80 L128.00,-71.87 L130.00,-66.67 L132.00,-61.20 L134.00,-55.47 L136.00,-49.47 L138.00,-43.20 L140.00,-36.67 L142.00,-29.87 L144.00,-22.80 L146.00,-15.47 L148.00,-7.87 L150.00,0.00 Z" fill="#dcecd6"/><line x1="0" y1="90" x2="0" y2="-120" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="30" y1="90" x2="30" y2="-120" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="60" y1="90" x2="60" y2="-120" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="90" y1="90" x2="90" y2="-120" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="120" y1="90" x2="120" y2="-120" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="150" y1="90" x2="150" y2="-120" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="180" y1="90" x2="180" y2="-120" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="0" y1="90" x2="180" y2="90" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="0" y1="60" x2="180" y2="60" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="0" y1="30" x2="180" y2="30" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="0" y1="0" x2="180" y2="0" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="0" y1="-30" x2="180" y2="-30" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="0" y1="-60" x2="180" y2="-60" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="0" y1="-90" x2="180" y2="-90" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="0" y1="-120" x2="180" y2="-120" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="0" y1="0" x2="192" y2="0" stroke="#1f2530" stroke-width="1.6"/><polygon points="200,0 190,-4.5 190,4.5" fill="#1f2530"/><line x1="0" y1="98" x2="0" y2="-132" stroke="#1f2530" stroke-width="1.6"/><polygon points="0,-140 -4.5,-130 4.5,-130" fill="#1f2530"/><text x="200" y="-9" font-size="15" text-anchor="end" fill="#1f2530"><tspan font-style="italic">x</tspan></text><text x="9" y="-132" font-size="15" text-anchor="start" fill="#1f2530"><tspan font-style="italic">y</tspan></text><path d="M10.62,90.04 L12.6,79.67 L14.59,69.56 L16.57,59.72 L18.56,50.13 L20.54,40.81 L22.53,31.75 L24.51,22.96 L26.5,14.43 L28.48,6.15 L30.46,-1.85 L32.45,-9.6 L34.43,-17.08 L36.42,-24.3 L38.4,-31.26 L40.39,-37.95 L42.37,-44.39 L44.36,-50.56 L46.34,-56.46 L48.33,-62.11 L50.31,-67.49 L52.29,-72.61 L54.28,-77.47 L56.26,-82.06 L58.25,-86.39 L60.23,-90.46 L62.22,-94.27 L64.2,-97.81 L66.19,-101.1 L68.17,-104.12 L70.16,-106.87 L72.14,-109.37 L74.12,-111.6 L76.11,-113.57 L78.09,-115.27 L80.08,-116.72 L82.06,-117.9 L84.05,-118.82 L86.03,-119.47 L88.02,-119.87 L90,-120 L91.98,-119.87 L93.97,-119.47 L95.95,-118.82 L97.94,-117.9 L99.92,-116.72 L101.91,-115.27 L103.89,-113.57 L105.88,-111.6 L107.86,-109.37 L109.84,-106.87 L111.83,-104.12 L113.81,-101.1 L115.8,-97.81 L117.78,-94.27 L119.77,-90.46 L121.75,-86.39 L123.74,-82.06 L125.72,-77.47 L127.71,-72.61 L129.69,-67.49 L131.67,-62.11 L133.66,-56.46 L135.64,-50.56 L137.63,-44.39 L139.61,-37.95 L141.6,-31.26 L143.58,-24.3 L145.57,-17.08 L147.55,-9.6 L149.53,-1.85 L151.52,6.15 L153.5,14.43 L155.49,22.96 L157.47,31.75 L159.46,40.81 L161.44,50.13 L163.43,59.72 L165.41,69.56 L167.4,79.67 L169.38,90.04" fill="none" stroke="#2563c9" stroke-width="2.4" stroke-linejoin="round"/><text x="39" y="18" font-size="14" text-anchor="middle" fill="#1f2530">1</text><text x="60" y="18" font-size="14" text-anchor="middle" fill="#1f2530">2</text><text x="90" y="18" font-size="14" text-anchor="middle" fill="#1f2530">3</text><text x="120" y="18" font-size="14" text-anchor="middle" fill="#1f2530">4</text><text x="141" y="18" font-size="14" text-anchor="middle" fill="#1f2530">5</text><text x="180" y="18" font-size="14" text-anchor="middle" fill="#1f2530">6</text><text x="-7" y="94.8" font-size="14" text-anchor="end" fill="#1f2530">−3</text><text x="-7" y="64.8" font-size="14" text-anchor="end" fill="#1f2530">−2</text><text x="-7" y="34.8" font-size="14" text-anchor="end" fill="#1f2530">−1</text><text x="-7" y="-25.2" font-size="14" text-anchor="end" fill="#1f2530">1</text><text x="-7" y="-55.2" font-size="14" text-anchor="end" fill="#1f2530">2</text><text x="-7" y="-85.2" font-size="14" text-anchor="end" fill="#1f2530">3</text><text x="-7" y="-115.2" font-size="14" text-anchor="end" fill="#1f2530">4</text><circle cx="30" cy="0" r="4.4" fill="#b8480f"/><circle cx="150" cy="0" r="4.4" fill="#b8480f"/><text x="90" y="-42" font-size="14" text-anchor="middle" fill="#2d6a2f" font-weight="600"><tspan font-style="italic">f</tspan>(<tspan font-style="italic">x</tspan>) &gt; 0</text><text x="90" y="48" font-size="14" text-anchor="middle" fill="#b8480f" font-weight="600"><tspan font-style="italic">f</tspan>(<tspan font-style="italic">x</tspan>) &lt; 0 utanför</text></svg>

Grafen till $f(x) = -x^2 + 6x - 5$
:::

Definitionsmängden läses av på *x*-axeln och värdemängden på *y*-axeln:

::: figur
<svg viewBox="-36 -88 264 218" width="356" height="294" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="En graf som börjar i en ifylld ring i punkten 2, minus 2, går ned till sin lägsta punkt 3, minus 3 och upp till en tom ring i punkten 5, 1. Definitionsmängden är markerad på x-axeln från 2 till 5. Värdemängden är markerad på y-axeln från minus 3 till 1."><line x1="0" y1="120" x2="0" y2="-60" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="30" y1="120" x2="30" y2="-60" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="60" y1="120" x2="60" y2="-60" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="90" y1="120" x2="90" y2="-60" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="120" y1="120" x2="120" y2="-60" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="150" y1="120" x2="150" y2="-60" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="180" y1="120" x2="180" y2="-60" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="0" y1="120" x2="180" y2="120" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="0" y1="90" x2="180" y2="90" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="0" y1="60" x2="180" y2="60" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="0" y1="30" x2="180" y2="30" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="0" y1="0" x2="180" y2="0" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="0" y1="-30" x2="180" y2="-30" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="0" y1="-60" x2="180" y2="-60" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="0" y1="0" x2="192" y2="0" stroke="#1f2530" stroke-width="1.6"/><polygon points="200,0 190,-4.5 190,4.5" fill="#1f2530"/><line x1="0" y1="128" x2="0" y2="-72" stroke="#1f2530" stroke-width="1.6"/><polygon points="0,-80 -4.5,-70 4.5,-70" fill="#1f2530"/><text x="200" y="-9" font-size="15" text-anchor="end" fill="#1f2530"><tspan font-style="italic">x</tspan></text><text x="9" y="-72" font-size="15" text-anchor="start" fill="#1f2530"><tspan font-style="italic">y</tspan></text><line x1="60" y1="0" x2="60" y2="60" stroke="#b8480f" stroke-width="1.4" stroke-dasharray="4 4"/><line x1="150" y1="0" x2="150" y2="-30" stroke="#b8480f" stroke-width="1.4" stroke-dasharray="4 4"/><line x1="0" y1="-30" x2="150" y2="-30" stroke="#1f7a4d" stroke-width="1.4" stroke-dasharray="4 4"/><line x1="0" y1="90" x2="90" y2="90" stroke="#1f7a4d" stroke-width="1.4" stroke-dasharray="4 4"/><line x1="60" y1="0" x2="150" y2="0" stroke="#b8480f" stroke-width="5"/><line x1="0" y1="90" x2="0" y2="-30" stroke="#1f7a4d" stroke-width="5"/><path d="M60,60 L61.13,62.21 L62.25,64.33 L63.37,66.37 L64.5,68.32 L65.63,70.2 L66.75,71.98 L67.88,73.68 L69,75.3 L70.13,76.83 L71.25,78.28 L72.38,79.65 L73.5,80.93 L74.63,82.12 L75.75,83.23 L76.88,84.26 L78,85.2 L79.13,86.06 L80.25,86.83 L81.38,87.52 L82.5,88.13 L83.63,88.65 L84.75,89.08 L85.88,89.43 L87,89.7 L88.13,89.88 L89.25,89.98 L90.38,90 L91.5,89.92 L92.63,89.77 L93.75,89.53 L94.88,89.21 L96,88.8 L97.13,88.31 L98.25,87.73 L99.38,87.07 L100.5,86.33 L101.63,85.5 L102.75,84.58 L103.88,83.58 L105,82.5 L106.13,81.33 L107.25,80.08 L108.38,78.75 L109.5,77.33 L110.63,75.82 L111.75,74.23 L112.88,72.56 L114,70.8 L115.13,68.96 L116.25,67.03 L117.38,65.02 L118.5,62.92 L119.63,60.75 L120.75,58.48 L121.88,56.13 L123,53.7 L124.13,51.18 L125.25,48.58 L126.38,45.9 L127.5,43.13 L128.63,40.27 L129.75,37.33 L130.88,34.31 L132,31.2 L133.13,28.01 L134.25,24.73 L135.38,21.37 L136.5,17.93 L137.63,14.4 L138.75,10.78 L139.88,7.08 L141,3.3 L142.13,-0.57 L143.25,-4.52 L144.38,-8.55 L145.5,-12.67 L146.63,-16.88 L147.75,-21.17 L148.88,-25.54 L150,-30" fill="none" stroke="#2563c9" stroke-width="2.4" stroke-linejoin="round"/><circle cx="60" cy="60" r="4.4" fill="#2563c9"/><circle cx="150" cy="-30" r="4.4" fill="#fbf8f1" stroke="#2563c9" stroke-width="2"/><text x="30" y="18" font-size="14" text-anchor="middle" fill="#1f2530">1</text><text x="90" y="18" font-size="14" text-anchor="middle" fill="#1f2530">3</text><text x="120" y="18" font-size="14" text-anchor="middle" fill="#1f2530">4</text><text x="-7" y="124.8" font-size="14" text-anchor="end" fill="#1f2530">−4</text><text x="-7" y="64.8" font-size="14" text-anchor="end" fill="#1f2530">−2</text><text x="-7" y="34.8" font-size="14" text-anchor="end" fill="#1f2530">−1</text><text x="-7" y="-55.2" font-size="14" text-anchor="end" fill="#1f2530">2</text><text x="56" y="20" font-size="14" text-anchor="end" fill="#b8480f" font-weight="700">2</text><text x="156" y="20" font-size="14" text-anchor="start" fill="#b8480f" font-weight="700">5</text><text x="-9" y="-25" font-size="14" text-anchor="end" fill="#1f7a4d" font-weight="700">1</text><text x="-9" y="95" font-size="14" text-anchor="end" fill="#1f7a4d" font-weight="700">−3</text></svg>

$2 \leq x < 5$ och $-3 \leq f(x) < 1$
:::

Avståndet i höjdled mellan två grafer är $d(x) = h(x) - g(x)$:

::: figur
<svg viewBox="-30 -250 206 276" width="255" height="342" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="En parabel h som öppnar sig nedåt och en rät linje g. De möts där x = 0 och x = 4. Avståndet d mellan graferna är störst där x = 2. Där är h lika med 7 och g lika med 3, så avståndet är 4."><line x1="0" y1="0" x2="0" y2="-224" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="28" y1="0" x2="28" y2="-224" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="56" y1="0" x2="56" y2="-224" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="84" y1="0" x2="84" y2="-224" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="112" y1="0" x2="112" y2="-224" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="140" y1="0" x2="140" y2="-224" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="0" y1="0" x2="140" y2="0" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="0" y1="-28" x2="140" y2="-28" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="0" y1="-56" x2="140" y2="-56" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="0" y1="-84" x2="140" y2="-84" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="0" y1="-112" x2="140" y2="-112" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="0" y1="-140" x2="140" y2="-140" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="0" y1="-168" x2="140" y2="-168" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="0" y1="-196" x2="140" y2="-196" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="0" y1="-224" x2="140" y2="-224" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="0" y1="0" x2="152" y2="0" stroke="#1f2530" stroke-width="1.6"/><polygon points="160,0 150,-4.5 150,4.5" fill="#1f2530"/><line x1="0" y1="0" x2="0" y2="-236" stroke="#1f2530" stroke-width="1.6"/><polygon points="0,-244 -4.5,-234 4.5,-234" fill="#1f2530"/><text x="160" y="-9" font-size="15" text-anchor="end" fill="#1f2530"><tspan font-style="italic">x</tspan></text><text x="9" y="-236" font-size="15" text-anchor="start" fill="#1f2530"><tspan font-style="italic">y</tspan></text><path d="M0,-28 L1.75,-36.64 L3.5,-45.06 L5.25,-53.27 L7,-61.25 L8.75,-69.02 L10.5,-76.56 L12.25,-83.89 L14,-91 L15.75,-97.89 L17.5,-104.56 L19.25,-111.02 L21,-117.25 L22.75,-123.27 L24.5,-129.06 L26.25,-134.64 L28,-140 L29.75,-145.14 L31.5,-150.06 L33.25,-154.77 L35,-159.25 L36.75,-163.52 L38.5,-167.56 L40.25,-171.39 L42,-175 L43.75,-178.39 L45.5,-181.56 L47.25,-184.52 L49,-187.25 L50.75,-189.77 L52.5,-192.06 L54.25,-194.14 L56,-196 L57.75,-197.64 L59.5,-199.06 L61.25,-200.27 L63,-201.25 L64.75,-202.02 L66.5,-202.56 L68.25,-202.89 L70,-203 L71.75,-202.89 L73.5,-202.56 L75.25,-202.02 L77,-201.25 L78.75,-200.27 L80.5,-199.06 L82.25,-197.64 L84,-196 L85.75,-194.14 L87.5,-192.06 L89.25,-189.77 L91,-187.25 L92.75,-184.52 L94.5,-181.56 L96.25,-178.39 L98,-175 L99.75,-171.39 L101.5,-167.56 L103.25,-163.52 L105,-159.25 L106.75,-154.77 L108.5,-150.06 L110.25,-145.14 L112,-140 L113.75,-134.64 L115.5,-129.06 L117.25,-123.27 L119,-117.25 L120.75,-111.02 L122.5,-104.56 L124.25,-97.89 L126,-91 L127.75,-83.89 L129.5,-76.56 L131.25,-69.02 L133,-61.25 L134.75,-53.27 L136.5,-45.06 L138.25,-36.64 L140,-28" fill="none" stroke="#2563c9" stroke-width="2.4" stroke-linejoin="round"/><line x1="0" y1="-28" x2="140" y2="-168" stroke="#b8480f" stroke-width="2.4"/><line x1="56" y1="-92" x2="56" y2="-188" stroke="#1f7a4d" stroke-width="2"/><polygon points="56,-196 51.5,-186 60.5,-186" fill="#1f7a4d"/><polygon points="56,-84 51.5,-94 60.5,-94" fill="#1f7a4d"/><text x="28" y="18" font-size="14" text-anchor="middle" fill="#1f2530">1</text><text x="56" y="18" font-size="14" text-anchor="middle" fill="#1f2530">2</text><text x="84" y="18" font-size="14" text-anchor="middle" fill="#1f2530">3</text><text x="112" y="18" font-size="14" text-anchor="middle" fill="#1f2530">4</text><text x="140" y="18" font-size="14" text-anchor="middle" fill="#1f2530">5</text><text x="-7" y="-23.2" font-size="14" text-anchor="end" fill="#1f2530">1</text><text x="-7" y="-51.2" font-size="14" text-anchor="end" fill="#1f2530">2</text><text x="-7" y="-79.2" font-size="14" text-anchor="end" fill="#1f2530">3</text><text x="-7" y="-107.2" font-size="14" text-anchor="end" fill="#1f2530">4</text><text x="-7" y="-135.2" font-size="14" text-anchor="end" fill="#1f2530">5</text><text x="-7" y="-163.2" font-size="14" text-anchor="end" fill="#1f2530">6</text><text x="-7" y="-191.2" font-size="14" text-anchor="end" fill="#1f2530">7</text><text x="-7" y="-219.2" font-size="14" text-anchor="end" fill="#1f2530">8</text><text x="64" y="-135" font-size="16" text-anchor="start" fill="#1f7a4d" font-weight="700"><tspan font-style="italic">d</tspan></text><text x="19" y="-142" font-size="16" text-anchor="end" fill="#2563c9" font-weight="700"><tspan font-style="italic">h</tspan></text><text x="146" y="-163" font-size="16" text-anchor="start" fill="#b8480f" font-weight="700"><tspan font-style="italic">g</tspan></text></svg>

Avståndet är störst där $x = 2$. Där är $d(2) = 7 - 3 = 4$.
:::

## Inför provet

- Kan du räkna ut ett funktionsvärde, också när talet är negativt?
- Kan du sätta in ett uttryck som $a + 1$ i en funktion och lösa en ekvation som
  $f(a + 1) = 19$?
- Kan du läsa av $f(4)$ i en graf och lösa $f(x) = -3$ med hjälp av grafen?
- Kan du ange definitionsmängd och värdemängd ur en graf, ur en extrempunkt och i en
  verklig situation?
- Kan du se på formeln åt vilket håll parabeln öppnar sig och var den skär *y*-axeln?
- Kan du räkna ut nollställen, symmetrilinje och extrempunkt?
- Kan du avgöra om funktionen har två, ett eller inget nollställe?
- Kan du bestämma symmetrilinjen när funktionen saknar nollställen?
- Kan du använda symmetrin för att hitta en spegelpunkt?
- Kan du skriva en funktion ur en text och bestämma det största eller minsta värdet?
- Kan du ta fram funktionen för en parabel när du vet bredden och höjden?
- Kan du avgöra för vilka $x$ en funktion är positiv?
- Kan du lösa andragradsekvationer och hitta extrempunkter med GeoGebra, och redovisa hur
  du gjorde?
- Kan du bestämma avståndet mellan två grafer?
