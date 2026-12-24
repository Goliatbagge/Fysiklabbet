---
id: ma2a-6.S
title: Sammanfattning
course: Matematik nivå 2a
chapter: Geometri och matematikens historia
chapterNumber: 6
section: '6.S'
---

# Sammanfattning: Geometri och matematikens historia

Kapitlet började med Pythagoras sats. Du har räknat ut sidor, svarat exakt och avgjort om en
vinkel är 90°, större eller mindre. I ett koordinatsystem gav satsen avståndsformeln. Sedan
har du räknat ut okända mått när arean eller volymen är känd. Till sist har du sett varifrån
en del av matematiken i kursen kommer.

## Begrepp att kunna

**Trianglar**

- **rätvinklig triangel**: en triangel där en vinkel är 90°.
- **katet**: en av de två sidor som bildar den räta vinkeln.
- **hypotenusa**: sidan mitt emot den räta vinkeln. Den är alltid längst.
- **exakt svar**: ett svar som inte är avrundat, till exempel $\sqrt{33}$ cm.

**Koordinatsystem**

- **längdenhet**, l.e.: lika lång som steget från 0 till 1 på axlarna.
- **mittpunkt**: punkten mitt på en sträcka.
- **avståndet i kvadrat**: $d^2$, alltså avståndet innan vi drar roten ur.

**Volymer**

- **basyta**: kroppens botten. På ett tält är det triangeln på framsidan.
- **tredjeroten** ur 8 är 2, eftersom $2^3 = 8$. Den skrivs $\sqrt[\scriptstyle 3]{8}$.

**Historia**

- **bevis**: ett resonemang som visar att något alltid gäller.
- **algebra**: ordet kommer från titeln på al-Khwarizmis bok om ekvationer.
- **algoritm**: en metod som följs steg för steg. Ordet kommer från al-Khwarizmis namn.

## Regler och metoder

::: formel "Pythagoras sats"
$$
a^2 + b^2 = c^2
$$

- $a$ och $b$ = kateter
- $c$ = hypotenusa

Satsen gäller bara i rätvinkliga trianglar.
:::

::: formel "Räkna ut en sida"
I en rätvinklig triangel är hypotenusan 7 cm och den ena kateten 4 cm. Hur lång är den andra
kateten?

1. Sätt in sidorna. Hypotenusan ska stå ensam i sitt led: $x^2 + 4^2 = 7^2$
2. Lös ekvationen: $x^2 + 16 = 49$ ger $x^2 = 33$.
3. Dra roten ur båda led: $x = \pm\sqrt{33}$
4. Välj den positiva lösningen, eftersom en längd inte kan vara negativ. Den andra kateten är
   $\sqrt{33}$ cm.

**Exakt eller avrundat?** Det exakta svaret är $\sqrt{33}$ cm. Avrundat är det 5,7 cm.
:::

::: formel "Vinkeln mitt emot den längsta sidan"
Räkna ut $a^2 + b^2$ med de två kortaste sidorna och $c^2$ med den längsta. Jämför:

- **$c^2 = a^2 + b^2$:** vinkeln är 90°. Sidorna 20, 21 och 29 ger $400 + 441 = 841$ och
  $29^2 = 841$.
- **$c^2 > a^2 + b^2$:** vinkeln är större än 90°. Sidorna 4, 6 och 8 ger $16 + 36 = 52$ och
  $8^2 = 64$.
- **$c^2 < a^2 + b^2$:** vinkeln är mindre än 90°. Sidorna 6, 7 och 9 ger $36 + 49 = 85$ och
  $9^2 = 81$.
:::

::: formel "När två sidor är okända"
I en rätvinklig triangel är den ena kateten 2 cm längre än den andra. Hypotenusan är 10 cm.

1. **Skriv båda sidorna med $x$.** Kateterna är $x$ cm och $x + 2$ cm.
2. **Använd Pythagoras sats:** $x^2 + (x + 2)^2 = 10^2$
3. **Utveckla parentesen** med första kvadreringsregeln, och slå ihop:

$$
\begin{aligned}
x^2 + x^2 + 4x + 4 &= 100 \\
2x^2 + 4x - 96 &= 0 \\
x^2 + 2x - 48 &= 0
\end{aligned}
$$

4. **Lös ekvationen.** *pq*-formeln ger $x = -1 \pm \sqrt{49}$, alltså $x_1 = 6$ och
   $x_2 = -8$.
5. **Välj den positiva lösningen.** Kateterna är 6 cm och 8 cm.

   Kontroll: $6^2 + 8^2 = 36 + 64 = 100$ och $10^2 = 100$.

:::

::: formel "När hypotenusan är en av de okända"
Den ena kateten är 8 cm. Hypotenusan är 2 cm längre än den andra kateten. Kateten är $x$ cm och
hypotenusan $x + 2$ cm. Då finns $x^2$ i båda leden och försvinner:

$$
\begin{aligned}
x^2 + 8^2 &= (x + 2)^2 \\
x^2 + 64 &= x^2 + 4x + 4 \\
64 &= 4x + 4 \\
15 &= x
\end{aligned}
$$

Kateten är 15 cm och hypotenusan $15 + 2 = 17$ cm.
:::

::: formel "Avståndet mellan två punkter"
$$
d = \sqrt{(x_2 - x_1)^2 + (y_2 - y_1)^2}
$$

Vi räknar ut avståndet mellan $(-4, 1)$ och $(1, -2)$. Negativa tal sätts inom parentes:

$$
\begin{aligned}
d &= \sqrt{(1 - (-4))^2 + (-2 - 1)^2} \\
d &= \sqrt{5^2 + (-3)^2} \\
d &= \sqrt{25 + 9} = \sqrt{34}
\end{aligned}
$$

Avståndet är $\sqrt{34}$ l.e., alltså ungefär 5,8 l.e.
:::

::: formel "Mittpunkten på en sträcka"
$$
x_\mathrm{m} = \dfrac{x_1 + x_2}{2}
$$

$$
y_\mathrm{m} = \dfrac{y_1 + y_2}{2}
$$

- **Mellan $(-4, 1)$ och $(1, -2)$:** $x_\mathrm{m} = \dfrac{-4 + 1}{2} = -1{,}5$ och
  $y_\mathrm{m} = \dfrac{1 + (-2)}{2} = -0{,}5$. Mittpunkten är $(-1{,}5;\ -0{,}5)$.
- **Mittpunkten är känd:** gå lika långt en gång till. Från $(2, 1)$ till mittpunkten $(5, 3)$
  är det 3 steg åt höger och 2 steg uppåt. Den andra ändpunkten är $(5 + 3, 3 + 2) = (8, 5)$.
:::

::: formel "Använd avståndet i kvadrat"
$$
d^2 = (x_2 - x_1)^2 + (y_2 - y_1)^2
$$

**Är en triangel rätvinklig?** Hörnen är $A = (1, 1)$, $B = (2, 4)$ och $C = (8, 2)$.

- $AB^2 = 1^2 + 3^2 = 10$
- $BC^2 = 6^2 + (-2)^2 = 40$
- $AC^2 = 7^2 + 1^2 = 50$

$10 + 40 = 50$, så triangeln är rätvinklig. Den räta vinkeln är mitt emot den längsta sidan
$AC$, alltså vid $B$.

**En okänd koordinat:** punkten $(x, 3)$ ligger 5 l.e. från $(2, -1)$.

$$
\begin{aligned}
5^2 &= (x - 2)^2 + (3 - (-1))^2 \\
25 &= (x - 2)^2 + 16 \\
9 &= (x - 2)^2
\end{aligned}
$$

Då är $x - 2 = \pm 3$, alltså $x_1 = 5$ och $x_2 = -1$. Båda passar, för en koordinat får vara
negativ.
:::

::: formel "Areor"
- Rektangel: $A = b \cdot h$
- Triangel: $A = \dfrac{b \cdot h}{2}$
- Cirkel: $A = \pi \cdot r^2$
:::

::: formel "Volymer"
- Rätblock, cylinder och tält: basytans area gånger höjden, $V = B \cdot h$
- Cylinder: $V = \pi \cdot r^2 \cdot h$
- Kon: $V = \dfrac{\pi \cdot r^2 \cdot h}{3}$
- Klot: $V = \dfrac{4 \cdot \pi \cdot r^3}{3}$

**Enheter:** 1 cm³ är 1 ml, 1 dm³ är 1 liter och 1 m³ är 1 000 liter.
:::

::: formel "Räkna ut ett okänt mått"
En kaffeburk är en cylinder. Den är 16 cm hög och rymmer 1,5 liter. Hur stor är diametern?

1. **Rita och kalla det okända måttet $x$ eller $r$.** Här är det radien $r$ cm.
2. **Använd samma längdenhet överallt.** Höjden är i centimeter, så volymen ska vara i
   kubikcentimeter: 1,5 liter är 1 500 cm³.
3. **Sätt volymen lika med det värde du vet:** $\pi \cdot r^2 \cdot 16 = 1\,500$
4. **Lös ekvationen.** Dividera med $\pi \cdot 16$ och dra roten ur båda led:

$$
\begin{aligned}
r^2 &= \dfrac{1\,500}{\pi \cdot 16} = 29{,}84\ldots \\
r &= \pm 5{,}462\ldots
\end{aligned}
$$

5. **Stryk det som inte passar och svara på frågan.** En radie kan inte vara negativ.
   Diametern är $2 \cdot 5{,}462\ldots \approx 11$ cm.
:::

::: formel "Vilken sorts ekvation blir det?"
- **Bara $x$:** dividera. $3x = 12$ ger $x = 4$.
- **Bara $x^2$:** dra roten ur båda led. En låda med kvadratisk botten är 5 dm hög och rymmer
  180 liter. $5x^2 = 180$ ger $x^2 = 36$ och $x = \pm 6$. Bottnens sida är 6 dm.
- **Bara $x^3$:** dra tredjeroten ur båda led. En kub rymmer 27 liter. $x^3 = 27$ ger $x = 3$, så
  kanten är 3 dm. Exponenten är udda, så det finns bara en lösning.
- **Både $x^2$ och $x$:** *pq*-formeln. En kvadrat med sidan $x$ m och en rektangel med sidorna
  $x$ m och 6 m har tillsammans arean 40 m². $x^2 + 6x = 40$ ger $x_1 = 4$ och $x_2 = -10$.
  Kvadratens sida är 4 m.
:::

::: formel "Matematikens historia"
- **Babylonierna, cirka 1800 f.Kr.:** löste andragradsproblem på lertavlor. Lösningen stod som
  ett recept i ord. De kände till sambandet i Pythagoras sats långt före Pythagoras. De räknade med basen 60, som vi fortfarande gör med tid: 1 h 45 min är
  $1 + \dfrac{45}{60} = 1{,}75$ h.
- **Grekerna, från cirka 500 f.Kr.:** det nya var **beviset**. En regel ska följa logiskt av något
  som redan är känt. Euklides bevisade sats efter sats.
- **al-Khwarizmi, Bagdad, cirka 820:** skrev om allmänna metoder för att lösa ekvationer. Han
  förklarade dem med figurer och räknade bara med positiva lösningar.
- **Descartes, 1637:** visade att en kurva kan beskrivas med en ekvation. Därför kan vi läsa
  av lösningen till ett ekvationssystem i en graf.
:::

## Lätt att göra fel

- **Fel hypotenusa:** hypotenusan ligger mitt emot den räta vinkeln, även när den är vågrät i
  figuren.
- **Fel räknesätt:** är hypotenusan 7 och en katet 4 blir det $7^2 - 4^2 = 33$, inte
  $7^2 + 4^2 = 65$.
- **Roten dragen term för term:** $\sqrt{3^2 + 4^2} = \sqrt{25} = 5$, inte $3 + 4 = 7$.
- **Mittentermen saknas:** $(x + 2)^2$ är $x^2 + 4x + 4$, inte $x^2 + 4$.
- **Minus och minus:** $1 - (-4) = 1 + 4 = 5$, inte $-3$.
- **Skillnad eller medelvärde:** till avståndet tar du skillnader, till mittpunkten medelvärden.
- **Glömt att dra roten ur:** $d^2 = 34$ betyder att avståndet är $\sqrt{34}$, inte 34.
- **Struken lösning:** en längd kan inte vara negativ, men en koordinat kan vara det.
- **Radie eller diameter:** läs om det är radien eller diametern som söks.
- **Olika enheter:** räkna inte med centimeter och liter i samma formel. Gör om först.

## Figurer värda att minnas

Sidorna $a$ och $b$ är lika långa i alla tre trianglarna. När vinkeln mellan dem blir större blir
$c$ längre:

::: figur
<svg viewBox="-4 -63 328 157" width="426" height="204" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="Tre trianglar där sidorna a och b är lika långa. Är vinkeln mellan dem mindre än 90 grader är c² mindre än a² + b². Är vinkeln 90 grader är de lika. Är vinkeln större än 90 grader är c² större."><path d="M30,0 A17 17 0 0 0 21.5,-14.72" fill="none" stroke="#1f2530" stroke-width="1.4"/><polygon points="13,0 87,0 42,-50.23" fill="#1f5fa8" fill-opacity="0.10" stroke="#1f2530" stroke-width="2" stroke-linejoin="round"/><line x1="87" y1="0" x2="42" y2="-50.23" stroke="#b8480f" stroke-width="3"/><text x="50" y="18" font-size="15" text-anchor="middle" fill="#1f2530"><tspan font-style="italic">a</tspan></text><text x="17.97" y="-25.61" font-size="15" text-anchor="middle" fill="#1f2530"><tspan font-style="italic">b</tspan></text><text x="72.69" y="-29.45" font-size="15" text-anchor="middle" fill="#b8480f" font-weight="600"><tspan font-style="italic">c</tspan></text><text x="50" y="44" font-size="15" text-anchor="middle" fill="#1f2530"><tspan font-style="italic">c</tspan>² &lt; <tspan font-style="italic">a</tspan>² + <tspan font-style="italic">b</tspan>²</text><text x="50" y="68" font-size="15" text-anchor="middle" fill="#1f2530" font-weight="600">Mindre</text><text x="50" y="87" font-size="15" text-anchor="middle" fill="#1f2530" font-weight="600">än 90°</text><path d="M135,0 V-11 H124" fill="none" stroke="#1f2530" stroke-width="1.4"/><polygon points="124,0 198,0 124,-58" fill="#1f5fa8" fill-opacity="0.10" stroke="#1f2530" stroke-width="2" stroke-linejoin="round"/><line x1="198" y1="0" x2="124" y2="-58" stroke="#b8480f" stroke-width="3"/><text x="161" y="18" font-size="15" text-anchor="middle" fill="#1f2530"><tspan font-style="italic">a</tspan></text><text x="113" y="-24" font-size="15" text-anchor="middle" fill="#1f2530"><tspan font-style="italic">b</tspan></text><text x="167.79" y="-34.66" font-size="15" text-anchor="middle" fill="#b8480f" font-weight="600"><tspan font-style="italic">c</tspan></text><text x="161" y="44" font-size="15" text-anchor="middle" fill="#1f2530"><tspan font-style="italic">c</tspan>² = <tspan font-style="italic">a</tspan>² + <tspan font-style="italic">b</tspan>²</text><text x="161" y="68" font-size="15" text-anchor="middle" fill="#1f2530" font-weight="600">Exakt</text><text x="161" y="87" font-size="15" text-anchor="middle" fill="#1f2530" font-weight="600">90°</text><path d="M266,0 A17 17 0 0 0 239.99,-14.42" fill="none" stroke="#1f2530" stroke-width="1.4"/><polygon points="249,0 323,0 218.26,-49.19" fill="#1f5fa8" fill-opacity="0.10" stroke="#1f2530" stroke-width="2" stroke-linejoin="round"/><line x1="323" y1="0" x2="218.26" y2="-49.19" stroke="#b8480f" stroke-width="3"/><text x="286" y="18" font-size="15" text-anchor="middle" fill="#1f2530"><tspan font-style="italic">a</tspan></text><text x="224.3" y="-13.76" font-size="15" text-anchor="middle" fill="#1f2530"><tspan font-style="italic">b</tspan></text><text x="275.31" y="-31.55" font-size="15" text-anchor="middle" fill="#b8480f" font-weight="600"><tspan font-style="italic">c</tspan></text><text x="274" y="44" font-size="15" text-anchor="middle" fill="#1f2530"><tspan font-style="italic">c</tspan>² &gt; <tspan font-style="italic">a</tspan>² + <tspan font-style="italic">b</tspan>²</text><text x="274" y="68" font-size="15" text-anchor="middle" fill="#1f2530" font-weight="600">Större</text><text x="274" y="87" font-size="15" text-anchor="middle" fill="#1f2530" font-weight="600">än 90°</text></svg>
:::

Avståndet $d$ är hypotenusan i en rätvinklig triangel. $M$ är mittpunkten:

::: figur
<svg viewBox="-160 -84 262 184" width="354" height="248" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="Ett koordinatsystem med en rätvinklig triangel. Hypotenusan d går från punkten (−4, 1) till (1, −2). Den lodräta kateten är 3 och den vågräta är 5. Mittpunkten M ligger mitt på hypotenusan."><line x1="-150" y1="90" x2="-150" y2="-60" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="-120" y1="90" x2="-120" y2="-60" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="-90" y1="90" x2="-90" y2="-60" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="-60" y1="90" x2="-60" y2="-60" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="-30" y1="90" x2="-30" y2="-60" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="0" y1="90" x2="0" y2="-60" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="30" y1="90" x2="30" y2="-60" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="-150" y1="90" x2="30" y2="90" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="-150" y1="60" x2="30" y2="60" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="-150" y1="30" x2="30" y2="30" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="-150" y1="0" x2="30" y2="0" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="-150" y1="-30" x2="30" y2="-30" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="-150" y1="-60" x2="30" y2="-60" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="-150" y1="0" x2="38" y2="0" stroke="#1f2530" stroke-width="1.6"/><polygon points="46,0 36,-4.5 36,4.5" fill="#1f2530"/><line x1="0" y1="90" x2="0" y2="-68" stroke="#1f2530" stroke-width="1.6"/><polygon points="0,-76 -4.5,-66 4.5,-66" fill="#1f2530"/><text x="46" y="-9" font-size="15" text-anchor="end" fill="#1f2530"><tspan font-style="italic">x</tspan></text><text x="9" y="-67" font-size="15" text-anchor="start" fill="#1f2530"><tspan font-style="italic">y</tspan></text><polygon points="-120,-30 -120,60 30,60" fill="#1f5fa8" fill-opacity="0.12"/><path d="M-120,49 h11 v11" fill="none" stroke="#b8480f" stroke-width="1.4"/><line x1="-120" y1="-30" x2="-120" y2="60" stroke="#b8480f" stroke-width="2.4"/><line x1="-120" y1="60" x2="30" y2="60" stroke="#b8480f" stroke-width="2.4"/><line x1="-120" y1="-30" x2="30" y2="60" stroke="#1f5fa8" stroke-width="2.8"/><circle cx="-120" cy="-30" r="4.4" fill="#1f2530"/><circle cx="30" cy="60" r="4.4" fill="#1f2530"/><circle cx="-45" cy="15" r="4.4" fill="#1f2530"/><text x="-134" y="20" font-size="15" text-anchor="middle" fill="#b8480f" font-weight="600">3</text><text x="-45" y="79" font-size="15" text-anchor="middle" fill="#b8480f" font-weight="600">5</text><text x="-73.5" y="-12.6" font-size="15" text-anchor="middle" fill="#1f5fa8" font-weight="600"><tspan font-style="italic">d</tspan></text><text x="-52" y="35" font-size="15" text-anchor="end" fill="#1f2530"><tspan font-style="italic">M</tspan></text><text x="-128" y="-42" font-size="15" text-anchor="start" fill="#1f2530">(−4, 1)</text><text x="40" y="65" font-size="15" text-anchor="start" fill="#1f2530">(1, −2)</text><text x="30" y="17" font-size="13" text-anchor="middle" fill="#1f2530">1</text><text x="-7" y="-25.5" font-size="13" text-anchor="end" fill="#1f2530">1</text></svg>

$d = \sqrt{5^2 + 3^2} = \sqrt{34}$
:::

Två punkter på linjen $y = 3$ ligger 5 l.e. från $A$:

::: figur
<svg viewBox="-64 -134 254 196" width="343" height="265" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="Ett koordinatsystem med punkten A i (2, −1) och en streckad linje där y = 3. Punkterna (−1, 3) och (5, 3) på linjen ligger båda på avståndet 5 från A."><line x1="-56" y1="56" x2="-56" y2="-112" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="-28" y1="56" x2="-28" y2="-112" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="0" y1="56" x2="0" y2="-112" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="28" y1="56" x2="28" y2="-112" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="56" y1="56" x2="56" y2="-112" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="84" y1="56" x2="84" y2="-112" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="112" y1="56" x2="112" y2="-112" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="140" y1="56" x2="140" y2="-112" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="168" y1="56" x2="168" y2="-112" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="-56" y1="56" x2="168" y2="56" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="-56" y1="28" x2="168" y2="28" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="-56" y1="0" x2="168" y2="0" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="-56" y1="-28" x2="168" y2="-28" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="-56" y1="-56" x2="168" y2="-56" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="-56" y1="-84" x2="168" y2="-84" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="-56" y1="-112" x2="168" y2="-112" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="-56" y1="0" x2="176" y2="0" stroke="#1f2530" stroke-width="1.6"/><polygon points="184,0 174,-4.5 174,4.5" fill="#1f2530"/><line x1="0" y1="56" x2="0" y2="-120" stroke="#1f2530" stroke-width="1.6"/><polygon points="0,-128 -4.5,-118 4.5,-118" fill="#1f2530"/><text x="184" y="-9" font-size="15" text-anchor="end" fill="#1f2530"><tspan font-style="italic">x</tspan></text><text x="9" y="-119" font-size="15" text-anchor="start" fill="#1f2530"><tspan font-style="italic">y</tspan></text><line x1="-56" y1="-84" x2="168" y2="-84" stroke="#b8480f" stroke-width="2" stroke-dasharray="6 4"/><line x1="56" y1="28" x2="140" y2="-84" stroke="#1f5fa8" stroke-width="2.8"/><line x1="56" y1="28" x2="-28" y2="-84" stroke="#1f5fa8" stroke-width="2.8"/><circle cx="56" cy="28" r="4.4" fill="#1f2530"/><circle cx="140" cy="-84" r="4.4" fill="#1f2530"/><circle cx="-28" cy="-84" r="4.4" fill="#1f2530"/><text x="-30" y="-95" font-size="15" text-anchor="middle" fill="#1f2530">(−1, 3)</text><text x="140" y="-95" font-size="15" text-anchor="middle" fill="#1f2530">(5, 3)</text><text x="66" y="41" font-size="15" text-anchor="start" fill="#1f2530"><tspan font-style="italic">A</tspan> = (2, −1)</text><text x="110" y="-18" font-size="15" text-anchor="middle" fill="#1f5fa8" font-weight="600">5</text><text x="29" y="-30" font-size="15" text-anchor="middle" fill="#1f5fa8" font-weight="600">5</text><text x="56" y="-93" font-size="15" text-anchor="middle" fill="#b8480f"><tspan font-style="italic">y</tspan> = 3</text><text x="28" y="17" font-size="13" text-anchor="middle" fill="#1f2530">1</text><text x="-7" y="-23.5" font-size="13" text-anchor="end" fill="#1f2530">1</text></svg>
:::

Volymen är basytans area gånger höjden. Basytan är mörkblå:

::: figur
<svg viewBox="-4 -95 344 141" width="409" height="167" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="Tre kroppar: ett rätblock, en cylinder och ett liggande prisma med en triangel som basyta. Basytan är mörkblå och höjden h är utsatt."><polygon points="0,0 56,0 84,-20 28,-20" fill="#8fc0ea" stroke="none" stroke-width="0" stroke-linejoin="round"/><line x1="0" y1="0" x2="28" y2="-20" stroke="#2b3a4a" stroke-width="1.3" stroke-dasharray="5 4"/><line x1="28" y1="-20" x2="84" y2="-20" stroke="#2b3a4a" stroke-width="1.3" stroke-dasharray="5 4"/><line x1="28" y1="-20" x2="28" y2="-80" stroke="#2b3a4a" stroke-width="1.3" stroke-dasharray="5 4"/><polygon points="0,0 56,0 56,-60 0,-60" fill="#e3eefa" stroke="#2b3a4a" stroke-width="2" stroke-linejoin="round" fill-opacity="0.4"/><polygon points="56,0 84,-20 84,-80 56,-60" fill="#d2e2f3" stroke="#2b3a4a" stroke-width="2" stroke-linejoin="round" fill-opacity="0.4"/><polygon points="0,-60 56,-60 84,-80 28,-80" fill="#f3f8fd" stroke="#2b3a4a" stroke-width="2" stroke-linejoin="round" fill-opacity="0.4"/><line x1="96" y1="-26" x2="96" y2="-74" stroke="#1f2530" stroke-width="1.3"/><polygon points="96,-20 99.5,-28 92.5,-28" fill="#1f2530" stroke="none" stroke-width="0" stroke-linejoin="round"/><polygon points="96,-80 92.5,-72 99.5,-72" fill="#1f2530" stroke="none" stroke-width="0" stroke-linejoin="round"/><text x="103" y="-45" font-size="16" text-anchor="start" fill="#1f2530"><tspan font-style="italic">h</tspan></text><ellipse cx="164" cy="-10" rx="32" ry="10" fill="#8fc0ea"/><path d="M132 -80 V-10 A32 10 0 0 0 196 -10 V-80" fill="#e3eefa" fill-opacity="0.4" stroke="#2b3a4a" stroke-width="2"/><path d="M132 -10 A32 10 0 0 1 196 -10" fill="none" stroke="#2b3a4a" stroke-width="1.3" stroke-dasharray="5 4"/><ellipse cx="164" cy="-80" rx="32" ry="10" fill="#f3f8fd" stroke="#2b3a4a" stroke-width="2"/><line x1="208" y1="-16" x2="208" y2="-74" stroke="#1f2530" stroke-width="1.3"/><polygon points="208,-10 211.5,-18 204.5,-18" fill="#1f2530" stroke="none" stroke-width="0" stroke-linejoin="round"/><polygon points="208,-80 204.5,-72 211.5,-72" fill="#1f2530" stroke="none" stroke-width="0" stroke-linejoin="round"/><text x="215" y="-39" font-size="16" text-anchor="start" fill="#1f2530"><tspan font-style="italic">h</tspan></text><polygon points="268,-58 290,0 332,-20 310,-78" fill="#d2e2f3" stroke="#2b3a4a" stroke-width="2" stroke-linejoin="round"/><polygon points="246,0 290,0 268,-58" fill="#8fc0ea" stroke="#2b3a4a" stroke-width="2" stroke-linejoin="round"/><line x1="304.4" y1="3.4" x2="330.6" y2="-9" stroke="#1f2530" stroke-width="1.3"/><polygon points="299,6 307.7,5.7 304.7,-0.6" fill="#1f2530" stroke="none" stroke-width="0" stroke-linejoin="round"/><polygon points="336,-11.6 327.3,-11.3 330.3,-5" fill="#1f2530" stroke="none" stroke-width="0" stroke-linejoin="round"/><text x="325" y="16" font-size="16" text-anchor="middle" fill="#1f2530"><tspan font-style="italic">h</tspan></text><text x="38" y="38" font-size="16" text-anchor="middle" fill="#1f2530">Rätblock</text><text x="164" y="38" font-size="16" text-anchor="middle" fill="#1f2530">Cylinder</text><text x="284" y="38" font-size="16" text-anchor="middle" fill="#1f2530">Tält</text></svg>
:::

al-Khwarizmis metod för $x^2 + 6x = 40$. Hörnet som saknas har arean $3 \cdot 3 = 9$:

::: figur
<svg viewBox="-24 -26 182.55 184.55" width="246" height="249" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="En kvadrat med sidan x har en rektangel med bredden 3 på två av sidorna. I hörnet saknas en kvadrat med sidan 3 för att figuren ska bli en stor kvadrat med sidan x plus 3."><rect x="0" y="0" width="108" height="108" fill="#dce9f7"/><rect x="108" y="0" width="44.55" height="108" fill="#f8e0c8"/><rect x="0" y="108" width="108" height="44.55" fill="#f8e0c8"/><path d="M0,0 H152.55 V108 H108 V152.55 H0 Z" fill="none" stroke="#1f2530" stroke-width="1.8" stroke-linejoin="round"/><line x1="108" y1="0" x2="108" y2="108" stroke="#1f2530" stroke-width="1.6"/><line x1="0" y1="108" x2="108" y2="108" stroke="#1f2530" stroke-width="1.6"/><line x1="152.55" y1="108" x2="152.55" y2="152.55" stroke="#5b6672" stroke-width="1.6" stroke-dasharray="5 4"/><line x1="108" y1="152.55" x2="152.55" y2="152.55" stroke="#5b6672" stroke-width="1.6" stroke-dasharray="5 4"/><text x="54" y="-9" font-size="15" text-anchor="middle" fill="#1f2530"><tspan font-style="italic">x</tspan></text><text x="130.28" y="-9" font-size="15" text-anchor="middle" fill="#1f2530">3</text><text x="-12" y="59" font-size="15" text-anchor="middle" fill="#1f2530"><tspan font-style="italic">x</tspan></text><text x="-12" y="135.28" font-size="15" text-anchor="middle" fill="#1f2530">3</text><text x="54" y="59" font-size="15" text-anchor="middle" fill="#1f5fa8"><tspan font-style="italic">x</tspan>²</text><text x="130.28" y="59" font-size="15" text-anchor="middle" fill="#b8480f">3<tspan font-style="italic">x</tspan></text><text x="54" y="135.28" font-size="15" text-anchor="middle" fill="#b8480f">3<tspan font-style="italic">x</tspan></text><text x="130.28" y="135.28" font-size="15" text-anchor="middle" fill="#5b6672">9</text></svg>

$x^2 + 6x + 9 = 49$, alltså $(x + 3)^2 = 49$ och $x = 4$. Den negativa lösningen är $x = -10$.
:::

## Inför provet

- Kan du räkna ut en katet och en hypotenusa, och svara exakt?
- Kan du förklara varför du stryker den negativa lösningen?
- Kan du avgöra om en vinkel är 90°, större eller mindre när du vet triangelns sidor?
- Kan du ställa upp och lösa en ekvation när två av sidorna är okända?
- Kan du förklara varför Pythagoras sats gäller?
- Kan du räkna ut avståndet mellan två punkter, också med negativa koordinater?
- Kan du bestämma mittpunkten på en sträcka, och den andra ändpunkten när mittpunkten är känd?
- Kan du undersöka om en triangel i ett koordinatsystem är rätvinklig?
- Kan du bestämma en okänd koordinat när avståndet är känt?
- Kan du skriva en area eller en volym med $x$ och lösa ekvationen?
- Kan du räkna ut diametern på en cylinder och radien i ett klot när du vet volymen?
- Kan du se vilken sorts ekvation det blir och välja rätt metod?
- Kan du berätta vad babylonierna, grekerna, al-Khwarizmi och Descartes bidrog med?
