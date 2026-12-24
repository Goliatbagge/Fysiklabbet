---
id: ma3c-6.S
title: Sammanfattning
course: Matematik fortsättning nivå 1c
chapter: Trigonometri och triangelsatserna
chapterNumber: 6
section: '6.S'
---

# Sammanfattning: Trigonometri och triangelsatserna

Det här kapitlet började med trigonometri i rätvinkliga trianglar. Med enhetscirkeln har
du sedan definierat sinus, cosinus och tangens för alla vinklar och löst trigonometriska
ekvationer. Till sist har du använt areasatsen, sinussatsen och cosinussatsen för att
räkna i trianglar som saknar rät vinkel.

## Begrepp att kunna

**Rätvinkliga trianglar**

- **hypotenusa**: sidan mitt emot den räta vinkeln. Den är alltid längst.
- **kateter**: de två andra sidorna.
- **motstående katet**: kateten mitt emot vinkeln $v$.
- **närliggande katet**: kateten som bildar vinkeln $v$ tillsammans med hypotenusan.
- **inversa funktioner**, $\sin^{-1}$, $\cos^{-1}$ och $\tan^{-1}$: de ger en vinkel när
  sinus-, cosinus- eller tangensvärdet är känt. De skrivs också arcsin, arccos och arctan.

**Enhetscirkeln**

- **enhetscirkeln**: cirkeln med radien $1$ och medelpunkten i origo.
- **positiv vinkel**: en vinkel som vrids moturs från den positiva *x*-axeln.
- **negativ vinkel**: en vinkel som vrids medurs.
- **kvadranter**: de fyra delar som axlarna delar in koordinatsystemet i. De räknas moturs.
- **period**: vinkeln man vrider innan värdena upprepas.
- **trigonometrisk ekvation**: en ekvation där den obekanta vinkeln står i sinus, cosinus
  eller tangens.

**Trianglar utan rät vinkel**

- **mellanliggande vinkel**: vinkeln där två sidor möts. Vinkeln $C$ ligger mellan sidorna
  $a$ och $b$.
- **motstående vinkel**: vinkeln mitt emot en sida. Vinkeln $A$ ligger mitt emot sidan $a$.
- **triangelsatserna**: gemensamt namn för areasatsen, sinussatsen och cosinussatsen.
- **höjdvinkel**: vinkeln mellan en vågrät linje och siktlinjen upp mot en punkt.

## Formler

::: formel "Tangens, sinus och cosinus i en rätvinklig triangel"
- $\tan v = \dfrac{\text{motstående katet}}{\text{närliggande katet}}$
- $\sin v = \dfrac{\text{motstående katet}}{\text{hypotenusa}}$
- $\cos v = \dfrac{\text{närliggande katet}}{\text{hypotenusa}}$
:::

::: formel "Sinus, cosinus och tangens i enhetscirkeln"
Vinkeln $v$ ger en punkt $(x, y)$ på enhetscirkeln. Då är

- $\cos v = x$
- $\sin v = y$
- $\tan v = \dfrac{\sin v}{\cos v}$, om $\cos v \neq 0$.
:::

::: formel "Perioden för sinus, cosinus och tangens"
$$
\sin(v + 360^\circ) = \sin v
$$

$$
\cos(v + 360^\circ) = \cos v
$$

$$
\tan(v + 180^\circ) = \tan v
$$
:::

::: formel "Areasatsen"
$$
T = \frac{ab\sin C}{2} = \frac{ac\sin B}{2} = \frac{bc\sin A}{2}
$$
:::

::: formel "Sinussatsen"
$$
\frac{a}{\sin A} = \frac{b}{\sin B} = \frac{c}{\sin C}
$$

Sambandet gäller också upp och ned:

$$
\frac{\sin A}{a} = \frac{\sin B}{b} = \frac{\sin C}{c}
$$
:::

::: formel "Cosinussatsen"
$$
c^2 = a^2 + b^2 - 2ab\cos C
$$

$$
a^2 = b^2 + c^2 - 2bc\cos A
$$

$$
b^2 = a^2 + c^2 - 2ac\cos B
$$
:::

## Samband och metoder

**Räkna i rätvinkliga trianglar**

- **Välj funktion** efter vilka två sidor som är kända eller sökta.
- **En sida:** är hypotenusan $12\ \mathrm{cm}$ och vinkeln $v = 35^\circ$ ger
  $\sin 35^\circ = \dfrac{a}{12}$ den motstående kateten
  $a = 12 \cdot \sin 35^\circ = 6{,}882\ldots \approx 6{,}9\ \mathrm{cm}$.
- **En vinkel:** är den motstående kateten $3\ \mathrm{cm}$ och den närliggande
  $5\ \mathrm{cm}$ är $\tan v = \dfrac{3}{5}$ och
  $v = \tan^{-1}\left(\dfrac{3}{5}\right) = 30{,}963\ldots^\circ \approx 31{,}0^\circ$.
- **Ingen rät vinkel?** Rita en höjd. Den delar triangeln i två rätvinkliga trianglar.
  Triangelsatserna ger ofta svaret snabbare.

**Läsa av i enhetscirkeln**

- **Tecknen:** cosinus är negativt till vänster om *y*-axeln, och sinus är negativt under
  *x*-axeln. Tangens är positivt när sinus och cosinus har samma tecken.
- **Vinkeln $-v$** ger spegelbilden i *x*-axeln: $\cos(-v) = \cos v$ och
  $\sin(-v) = -\sin v$.
- **Vinkeln $180^\circ - v$** ger spegelbilden i *y*-axeln:
  $\sin(180^\circ - v) = \sin v$ och $\cos(180^\circ - v) = -\cos v$.
- **Vinkeln $180^\circ + v$** ligger ett halvt varv bort. Sinus och cosinus byter
  tecken, men tangens är densamma.
- **Hela varv** ändrar ingenting. Vinkeln $410^\circ$ ger samma punkt som
  $410^\circ - 360^\circ = 50^\circ$.

**Lösa trigonometriska ekvationer**

Vi söker alla lösningar i intervallet $0^\circ \leq v \leq 360^\circ$. Räknaren ger en vinkel,
$v_1$. Symmetrin i enhetscirkeln ger den andra, $v_2$.

- **Sinus:** punkterna ligger lika högt, så $v_2 = 180^\circ - v_1$.
  Ekvationen $\sin v = 0{,}6$ ger $v_1 = 36{,}869\ldots^\circ$ och
  $v_2 = 180^\circ - 36{,}869\ldots^\circ = 143{,}130\ldots^\circ$. Lösningarna är
  $v \approx 36{,}9^\circ$ och $v \approx 143{,}1^\circ$.
- **Cosinus:** punkterna ligger rakt under varandra, så $v_2 = 360^\circ - v_1$.
  Ekvationen $\cos v = -0{,}3$ ger $v_1 = 107{,}457\ldots^\circ$ och
  $v_2 = 360^\circ - 107{,}457\ldots^\circ = 252{,}542\ldots^\circ$. Lösningarna är
  $v \approx 107{,}5^\circ$ och $v \approx 252{,}5^\circ$.
- **Tangens:** punkterna ligger på samma linje genom origo, så $v_2 = v_1 + 180^\circ$.
  Ekvationen $\tan v = 1{,}5$ ger $v_1 = 56{,}309\ldots^\circ$ och
  $v_2 = 56{,}309\ldots^\circ + 180^\circ = 236{,}309\ldots^\circ$. Lösningarna är
  $v \approx 56{,}3^\circ$ och $v \approx 236{,}3^\circ$.
- **Negativ vinkel från räknaren:** ekvationen $\sin v = -0{,}3$ ger $v_1 = -17{,}457\ldots^\circ$. Lägg
  till ett helt varv: $-17{,}457\ldots^\circ + 360^\circ = 342{,}542\ldots^\circ$. Den andra
  lösningen är $180^\circ - (-17{,}457\ldots^\circ) = 197{,}457\ldots^\circ$. För en negativ
  vinkel från $\tan^{-1}$ lägger du till $180^\circ$ tills du har alla lösningar i
  intervallet.
- **Ingen lösning:** $\sin v = a$ och $\cos v = a$ saknar lösning när $a > 1$ eller
  $a < -1$. Ekvationen $\tan v = a$ har alltid lösningar, eftersom $\tan v$ är lutningen hos
  linjen genom origo och punkten.
- **Både sinus och cosinus:** dividera med $\cos v$ om det inte kan vara noll.
  Ekvationen $3\sin v = 4\cos v$ ger $\tan v = \dfrac{4}{3}$.

**Välja triangelsats**

| Vi vet | Vi söker | Sats |
| --- | --- | --- |
| två sidor och vinkeln mellan dem | arean | areasatsen |
| två sidor och vinkeln mellan dem | den tredje sidan | cosinussatsen |
| alla tre sidorna | en vinkel | cosinussatsen |
| en sida och två vinklar | en sida till | sinussatsen |
| två sidor och vinkeln mitt emot en av dem | en vinkel | sinussatsen |

**Använda areasatsen**

- **Arean:** sätt in de två sidorna och vinkeln mellan dem. Satsen gäller också när vinkeln
  är trubbig, eftersom $\sin(180^\circ - C) = \sin C$.
- **Vinkeln:** en triangel har arean $18\ \mathrm{cm^2}$, och två av sidorna är
  $5\ \mathrm{cm}$ och $9\ \mathrm{cm}$. Då är

$$
18 = \frac{5 \cdot 9 \cdot \sin C}{2}
$$

$$
\sin C = 0{,}8
$$

Det finns två möjliga vinklar: $C_1 = \sin^{-1}(0{,}8) = 53{,}130\ldots^\circ \approx 53{,}1^\circ$
och $C_2 = 180^\circ - 53{,}130\ldots^\circ = 126{,}869\ldots^\circ \approx 126{,}9^\circ$. Båda
ger en triangel med rätt area.

**Använda sinussatsen**

- **En sida:** i en triangel är $A = 48^\circ$, $B = 71^\circ$ och $b = 9\ \mathrm{cm}$. Då
  är $\dfrac{a}{\sin 48^\circ} = \dfrac{9}{\sin 71^\circ}$, som ger
  $a = \dfrac{9 \cdot \sin 48^\circ}{\sin 71^\circ} = 7{,}073\ldots \approx 7{,}1\ \mathrm{cm}$.
- **En vinkel:** i en triangel är $B = 35^\circ$, $a = 9\ \mathrm{cm}$ och
  $b = 6\ \mathrm{cm}$. Då är $\dfrac{\sin A}{9} = \dfrac{\sin 35^\circ}{6}$, som ger

$$
\sin A = \frac{9 \cdot \sin 35^\circ}{6} = 0{,}860\ldots
$$

$$
A_1 = 59{,}357\ldots^\circ \approx 59{,}4^\circ
$$

$$
A_2 = 180^\circ - 59{,}357\ldots^\circ = 120{,}642\ldots^\circ \approx 120{,}6^\circ
$$

Pröva båda med vinkelsumman. Här är både $35^\circ + 59{,}4^\circ$ och
$35^\circ + 120{,}6^\circ$ mindre än $180^\circ$, så det finns två trianglar.

- **En triangel:** bara den ena vinkeln går ihop med vinkelsumman.
- **Ingen triangel:** sinusvärdet blir större än $1$.

**Använda cosinussatsen**

- **En sida:** i en triangel är $a = 5\ \mathrm{cm}$, $b = 7\ \mathrm{cm}$ och
  $C = 110^\circ$. Då är

$$
c^2 = 5^2 + 7^2 - 2 \cdot 5 \cdot 7 \cdot \cos 110^\circ = 97{,}941\ldots
$$

$$
c = \sqrt{97{,}941\ldots} = 9{,}896\ldots \approx 9{,}9
$$

Sidan $c$ är cirka $9{,}9\ \mathrm{cm}$.

- **En vinkel:** i en triangel är $a = 4\ \mathrm{cm}$, $b = 5\ \mathrm{cm}$ och
  $c = 8\ \mathrm{cm}$. Då är

$$
8^2 = 4^2 + 5^2 - 2 \cdot 4 \cdot 5 \cdot \cos C
$$

$$
64 = 41 - 40\cos C
$$

$$
23 = -40\cos C
$$

$$
\cos C = -0{,}575
$$

$$
C = \cos^{-1}(-0{,}575) = 125{,}099\ldots^\circ \approx 125{,}1^\circ
$$

- **Bara en vinkel:** mellan $0^\circ$ och $180^\circ$ har varje vinkel sitt eget
  cosinusvärde. Är värdet negativt är vinkeln trubbig, och är det positivt är den spetsig.
- **Rät vinkel:** $\cos 90^\circ = 0$, så formeln blir Pythagoras sats.

**Räkna i flera steg**

1. Rita en figur och skriv ut allt som är känt.
2. Börja i en triangel där du vet tre mått, varav minst en sida.
3. Använd det du räknat ut i nästa triangel. Räkna vidare med oavrundade värden, och
   avrunda först i svaret.

- **Arean ur tre sidor:** cosinussatsen ger en vinkel, och sedan ger areasatsen arean.
- **Höjder:** ligger två höjdvinklar i samma punkt är vinkeln mellan siktlinjerna
  skillnaden mellan dem.

## Figurer värda att minnas

Den motstående kateten $a$, den närliggande kateten $b$ och hypotenusan $c$ till vinkeln $v$:

::: figur
<svg viewBox="38 24 218 132" width="255" height="154" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="En rätvinklig triangel med den lodräta kateten a, den vågräta kateten b, hypotenusan c och vinkeln v nere till höger."><polygon points="60,40 60,130 240,130" fill="#dbe9c6" stroke="#1f2530" stroke-width="1.5" stroke-linejoin="round"/><polyline points="60,118 72,118 72,130" fill="none" stroke="#1f2530" stroke-width="1.2"/><path d="M210,130 A30,30 0 0 1 213.2,116.6" fill="none" stroke="#1f2530" stroke-width="1.3"/><text x="48" y="90" font-size="17" text-anchor="middle" fill="#1f2530"><tspan font-style="italic">a</tspan></text><text x="150" y="150" font-size="17" text-anchor="middle" fill="#1f2530"><tspan font-style="italic">b</tspan></text><text x="158" y="74" font-size="17" text-anchor="start" fill="#1f2530"><tspan font-style="italic">c</tspan></text><text x="199" y="125" font-size="17" text-anchor="middle" fill="#1f2530"><tspan font-style="italic">v</tspan></text></svg>
:::

Punkten för vinkeln $v$ på enhetscirkeln har *x*-koordinaten $\cos v$ och *y*-koordinaten
$\sin v$. Det gäller för alla vinklar:

::: figur
<svg viewBox="34 14 262 242" width="307" height="283" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="Enhetscirkeln med en sträcka från origo till punkten med koordinaterna x och y i första kvadranten. Sträckan har längden 1 och bildar vinkeln v med den positiva x-axeln. Triangelns vågräta katet är cos v och den lodräta kateten är sin v."><circle cx="150" cy="140" r="92" fill="none" stroke="#1f2530" stroke-width="1.5"/><line x1="40" y1="140" x2="262" y2="140" stroke="#1f2530" stroke-width="1.4"/><polygon points="270,140 261,135.5 261,144.5" fill="#1f2530"/><line x1="150" y1="252" x2="150" y2="26" stroke="#1f2530" stroke-width="1.4"/><polygon points="150,18 145.5,27 154.5,27" fill="#1f2530"/><text x="266" y="160" font-size="17" text-anchor="middle" fill="#1f2530"><tspan font-style="italic">x</tspan></text><text x="136" y="30" font-size="17" text-anchor="middle" fill="#1f2530"><tspan font-style="italic">y</tspan></text><line x1="150" y1="140" x2="220.5" y2="80.9" stroke="#1f2530" stroke-width="1.8"/><polyline points="211.5,140 211.5,131 220.5,131" fill="none" stroke="#1f2530" stroke-width="1.2"/><line x1="150" y1="140" x2="220.5" y2="140" stroke="#2563c9" stroke-width="3"/><line x1="220.5" y1="140" x2="220.5" y2="80.9" stroke="#2f6b34" stroke-width="3"/><path d="M176,140 A26,26 0 0 0 169.9,123.3" fill="none" stroke="#1f2530" stroke-width="1.3"/><text x="188" y="130" font-size="17" text-anchor="middle" fill="#1f2530"><tspan font-style="italic">v</tspan></text><text x="177" y="104" font-size="17" text-anchor="end" fill="#1f2530">1</text><circle cx="220.5" cy="80.9" r="4" fill="#1f2530"/><text x="186" y="160" font-size="17" text-anchor="middle" fill="#2563c9">cos <tspan font-style="italic">v</tspan></text><text x="247" y="116" font-size="17" text-anchor="start" fill="#2f6b34">sin <tspan font-style="italic">v</tspan></text><text x="228.5" y="72.9" font-size="17" text-anchor="start" fill="#1f2530">(<tspan font-style="italic">x</tspan>, <tspan font-style="italic">y</tspan>)</text></svg>
:::

Kvadranten avgör tecknen:

::: figur
<svg viewBox="8 14 284 242" width="332" height="283" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="Enhetscirkeln med de fyra kvadranterna. I första kvadranten är cosinus och sinus positiva. I andra är cosinus negativt och sinus positivt. I tredje är båda negativa. I fjärde är cosinus positivt och sinus negativt."><circle cx="150" cy="140" r="92" fill="none" stroke="#1f2530" stroke-width="1.5"/><line x1="40" y1="140" x2="262" y2="140" stroke="#1f2530" stroke-width="1.4"/><polygon points="270,140 261,135.5 261,144.5" fill="#1f2530"/><line x1="150" y1="252" x2="150" y2="26" stroke="#1f2530" stroke-width="1.4"/><polygon points="150,18 145.5,27 154.5,27" fill="#1f2530"/><text x="266" y="160" font-size="17" text-anchor="middle" fill="#1f2530"><tspan font-style="italic">x</tspan></text><text x="136" y="30" font-size="17" text-anchor="middle" fill="#1f2530"><tspan font-style="italic">y</tspan></text><text x="190" y="100" font-size="17" text-anchor="middle" fill="#2563c9">cos +</text><text x="190" y="120" font-size="17" text-anchor="middle" fill="#2f6b34">sin +</text><text x="108" y="100" font-size="17" text-anchor="middle" fill="#2563c9">cos −</text><text x="108" y="120" font-size="17" text-anchor="middle" fill="#2f6b34">sin +</text><text x="108" y="168" font-size="17" text-anchor="middle" fill="#2563c9">cos −</text><text x="108" y="188" font-size="17" text-anchor="middle" fill="#2f6b34">sin −</text><text x="190" y="168" font-size="17" text-anchor="middle" fill="#2563c9">cos +</text><text x="190" y="188" font-size="17" text-anchor="middle" fill="#2f6b34">sin −</text><text x="222" y="66" font-size="17" text-anchor="start" fill="#1f2530">första</text><text x="78" y="66" font-size="17" text-anchor="end" fill="#1f2530">andra</text><text x="78" y="226" font-size="17" text-anchor="end" fill="#1f2530">tredje</text><text x="222" y="226" font-size="17" text-anchor="start" fill="#1f2530">fjärde</text></svg>
:::

Ekvationen $\sin v = 0{,}5$ har två lösningar, eftersom den vågräta linjen skär cirkeln i två
punkter:

::: figur
<svg viewBox="14 14 298 242" width="349" height="283" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="Enhetscirkeln med en vågrät linje vid y = 0,5. Linjen skär cirkeln i två punkter. Vinklarna, räknade moturs från den positiva x-axeln, är 30 grader och 150 grader."><circle cx="150" cy="140" r="92" fill="none" stroke="#1f2530" stroke-width="1.5"/><line x1="40" y1="140" x2="262" y2="140" stroke="#1f2530" stroke-width="1.4"/><polygon points="270,140 261,135.5 261,144.5" fill="#1f2530"/><line x1="150" y1="252" x2="150" y2="26" stroke="#1f2530" stroke-width="1.4"/><polygon points="150,18 145.5,27 154.5,27" fill="#1f2530"/><text x="266" y="160" font-size="17" text-anchor="middle" fill="#1f2530"><tspan font-style="italic">x</tspan></text><text x="136" y="30" font-size="17" text-anchor="middle" fill="#1f2530"><tspan font-style="italic">y</tspan></text><line x1="58" y1="94" x2="240" y2="94" stroke="#c8324a" stroke-width="1.5" stroke-dasharray="5 4"/><line x1="150" y1="140" x2="229.7" y2="94" stroke="#1f2530" stroke-width="1.8"/><line x1="150" y1="140" x2="70.3" y2="94" stroke="#2563c9" stroke-width="1.8"/><path d="M194,140 A44,44 0 0 0 188.1,118" fill="none" stroke="#1f2530" stroke-width="1.4"/><path d="M174,140 A24,24 0 0 0 129.2,128" fill="none" stroke="#2563c9" stroke-width="1.4"/><text x="213" y="133" font-size="17" text-anchor="middle" fill="#1f2530">30°</text><text x="62" y="84" font-size="17" text-anchor="end" fill="#2563c9">150°</text><circle cx="229.7" cy="94" r="4" fill="#c8324a"/><circle cx="70.3" cy="94" r="4" fill="#c8324a"/><text x="246" y="99" font-size="17" text-anchor="start" fill="#c8324a"><tspan font-style="italic">y</tspan> = 0,5</text></svg>
:::

Ekvationen $\cos v = 0{,}5$ löses i stället med en lodrät linje:

::: figur
<svg viewBox="34 14 244 242" width="285" height="283" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="Enhetscirkeln med en lodrät linje vid x = 0,5. Linjen skär cirkeln i två punkter. Vinklarna, räknade moturs från den positiva x-axeln, är 60 grader och 300 grader."><circle cx="150" cy="140" r="92" fill="none" stroke="#1f2530" stroke-width="1.5"/><line x1="40" y1="140" x2="262" y2="140" stroke="#1f2530" stroke-width="1.4"/><polygon points="270,140 261,135.5 261,144.5" fill="#1f2530"/><line x1="150" y1="252" x2="150" y2="26" stroke="#1f2530" stroke-width="1.4"/><polygon points="150,18 145.5,27 154.5,27" fill="#1f2530"/><text x="266" y="160" font-size="17" text-anchor="middle" fill="#1f2530"><tspan font-style="italic">x</tspan></text><text x="136" y="30" font-size="17" text-anchor="middle" fill="#1f2530"><tspan font-style="italic">y</tspan></text><line x1="196" y1="32" x2="196" y2="246" stroke="#c8324a" stroke-width="1.5" stroke-dasharray="5 4"/><line x1="150" y1="140" x2="196" y2="60.3" stroke="#1f2530" stroke-width="1.8"/><line x1="150" y1="140" x2="196" y2="219.7" stroke="#2563c9" stroke-width="1.8"/><path d="M192,140 A42,42 0 0 0 171,103.6" fill="none" stroke="#1f2530" stroke-width="1.4"/><path d="M172,140 A22,22 0 1 0 161,159.1" fill="none" stroke="#2563c9" stroke-width="1.4"/><text x="206" y="62" font-size="17" text-anchor="start" fill="#1f2530">60°</text><text x="206" y="231" font-size="17" text-anchor="start" fill="#2563c9">300°</text><circle cx="196" cy="60.3" r="4" fill="#c8324a"/><circle cx="196" cy="219.7" r="4" fill="#c8324a"/><text x="204" y="38" font-size="17" text-anchor="start" fill="#c8324a"><tspan font-style="italic">x</tspan> = 0,5</text></svg>
:::

Tangens är lutningen hos linjen genom origo och punkten. Linjen skär cirkeln i två punkter med
ett halvt varv emellan:

::: figur
<svg viewBox="-12 14 290 242" width="339" height="283" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="Enhetscirkeln med en rät linje genom origo. Linjen skär cirkeln i två punkter mitt emot varandra. Den ena hör till vinkeln v och den andra till vinkeln v plus 180 grader."><circle cx="150" cy="140" r="92" fill="none" stroke="#1f2530" stroke-width="1.5"/><line x1="40" y1="140" x2="262" y2="140" stroke="#1f2530" stroke-width="1.4"/><polygon points="270,140 261,135.5 261,144.5" fill="#1f2530"/><line x1="150" y1="252" x2="150" y2="26" stroke="#1f2530" stroke-width="1.4"/><polygon points="150,18 145.5,27 154.5,27" fill="#1f2530"/><text x="266" y="160" font-size="17" text-anchor="middle" fill="#1f2530"><tspan font-style="italic">x</tspan></text><text x="136" y="30" font-size="17" text-anchor="middle" fill="#1f2530"><tspan font-style="italic">y</tspan></text><line x1="54.3" y1="207" x2="245.7" y2="73" stroke="#c8324a" stroke-width="2"/><path d="M192,140 A42,42 0 0 0 184.4,115.9" fill="none" stroke="#1f2530" stroke-width="1.4"/><path d="M174,140 A24,24 0 1 0 130.3,153.8" fill="none" stroke="#2563c9" stroke-width="1.4"/><text x="206" y="130" font-size="17" text-anchor="middle" fill="#1f2530"><tspan font-style="italic">v</tspan></text><text x="59" y="187" font-size="17" text-anchor="end" fill="#2563c9"><tspan font-style="italic">v</tspan> + 180°</text><circle cx="225.4" cy="87.2" r="4" fill="#1f2530"/><circle cx="74.6" cy="192.8" r="4" fill="#2563c9"/><text x="243.4" y="105.2" font-size="17" text-anchor="start" fill="#1f2530">(<tspan font-style="italic">x</tspan>, <tspan font-style="italic">y</tspan>)</text></svg>
:::

I triangelsatserna ligger varje sida mitt emot vinkeln med samma bokstav:

::: figur
<svg viewBox="8 -10 244 176" width="285" height="206" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="Triangeln ABC. Varje sida har samma färg som vinkeln mitt emot: sidan a och vinkeln A, sidan b och vinkeln B, sidan c och vinkeln C."><line x1="30" y1="140" x2="230" y2="140" stroke="#2563c9" stroke-width="2.8"/><line x1="136.1" y1="13.6" x2="230" y2="140" stroke="#c8324a" stroke-width="2.8"/><line x1="30" y1="140" x2="136.1" y2="13.6" stroke="#2f6b34" stroke-width="2.8"/><path d="M120.6,32 A24,24 0 0 0 150.4,32.9" fill="none" stroke="#2563c9" stroke-width="2.2"/><path d="M56,140 A26,26 0 0 0 46.7,120.1" fill="none" stroke="#c8324a" stroke-width="2.2"/><path d="M213.3,117.5 A28,28 0 0 0 202,140" fill="none" stroke="#2f6b34" stroke-width="2.2"/><text x="136.1" y="5.6" font-size="17" text-anchor="middle" fill="#2563c9"><tspan font-style="italic">A</tspan></text><text x="19" y="156" font-size="17" text-anchor="middle" fill="#c8324a"><tspan font-style="italic">B</tspan></text><text x="241" y="156" font-size="17" text-anchor="middle" fill="#2f6b34"><tspan font-style="italic">C</tspan></text><text x="130" y="160" font-size="17" text-anchor="middle" fill="#2563c9"><tspan font-style="italic">a</tspan></text><text x="189.5" y="78" font-size="17" text-anchor="start" fill="#c8324a"><tspan font-style="italic">b</tspan></text><text x="76.9" y="77.7" font-size="17" text-anchor="end" fill="#2f6b34"><tspan font-style="italic">c</tspan></text></svg>
:::

Två sidor och vinkeln mitt emot en av dem kan ge två trianglar. Här är vinkeln $B$ och sidorna
$a$ och $b$ lika i båda:

::: figur
<svg viewBox="6 8 276 176" width="323" height="206" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="Vinkeln B och sidan a ligger fast. Sidan b går från hörnet C och når den vågräta linjen från B i två punkter, A₁ och A₂. Båda ger en triangel."><line x1="30" y1="150" x2="276" y2="150" stroke="#1f2530" stroke-width="1.8"/><line x1="30" y1="150" x2="179.7" y2="33" stroke="#2563c9" stroke-width="3"/><path d="M106.5,150 A138,138 0 0 0 252.9,150" fill="none" stroke="#8a8f98" stroke-width="1.6" stroke-dasharray="5 4"/><line x1="179.7" y1="33" x2="252.9" y2="150" stroke="#c8324a" stroke-width="3"/><line x1="179.7" y1="33" x2="106.5" y2="150" stroke="#c8324a" stroke-width="3"/><path d="M60,150 A30,30 0 0 0 53.6,131.5" fill="none" stroke="#1f2530" stroke-width="1.6"/><text x="18" y="167" font-size="17" text-anchor="middle" fill="#1f2530"><tspan font-style="italic">B</tspan></text><text x="179.7" y="24" font-size="17" text-anchor="middle" fill="#1f2530"><tspan font-style="italic">C</tspan></text><text x="256.9" y="172" font-size="17" text-anchor="middle" fill="#1f2530"><tspan font-style="italic">A</tspan>₁</text><text x="100.5" y="172" font-size="17" text-anchor="middle" fill="#1f2530"><tspan font-style="italic">A</tspan>₂</text><text x="99.3" y="90.4" font-size="17" text-anchor="end" fill="#2563c9"><tspan font-style="italic">a</tspan></text><text x="224" y="92.7" font-size="17" text-anchor="start" fill="#c8324a"><tspan font-style="italic">b</tspan></text><text x="128.3" y="102.9" font-size="17" text-anchor="end" fill="#c8324a"><tspan font-style="italic">b</tspan></text></svg>
:::

## Inför provet

- Kan du bestämma sidor och vinklar i en rätvinklig triangel med tangens, sinus och cosinus?
- Vet du hur punkten på enhetscirkeln hänger ihop med sinus och cosinus?
- Kan du avgöra vilket tecken sinus, cosinus och tangens har i varje kvadrant?
- Kan du bestämma sinus och cosinus för $-v$, $180^\circ - v$ och $180^\circ + v$ när du vet
  värdena för $v$?
- Kan du lösa en trigonometrisk ekvation och hitta båda lösningarna mellan $0^\circ$ och
  $360^\circ$?
- Vet du vad du gör när räknaren ger en negativ vinkel?
- Kan du avgöra när en ekvation saknar lösning?
- Kan du förklara varför tangens har perioden $180^\circ$ men sinus och cosinus $360^\circ$?
- Kan du skriva om en ekvation med både sinus och cosinus till en tangensekvation?
- Kan du beräkna arean av en triangel med areasatsen?
- Kan du bestämma sidor och vinklar med sinussatsen?
- Kan du avgöra om det finns en, två eller ingen triangel?
- Kan du bestämma en sida och en vinkel med cosinussatsen?
- Kan du välja rätt sats efter vad som är känt i triangeln?
- Kan du lösa ett problem i flera steg utan att avrunda för tidigt?
