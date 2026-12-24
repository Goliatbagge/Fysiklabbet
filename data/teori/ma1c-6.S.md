---
id: ma1c-6.S
title: Sammanfattning
course: Matematik nivå 1c
chapter: Trigonometri
chapterNumber: 6
section: '6.S'
---

# Sammanfattning: Trigonometri

Det här kapitlet handlade om trigonometri i rätvinkliga trianglar och om
vektorer. Du har lärt dig beräkna sidor och vinklar med tangens, sinus,
cosinus och deras inversa funktioner, och att bestämma sträckor och
vinklar i ett koordinatsystem. Du har också lärt dig skillnaden mellan
vektorer och skalärer, hur en vektors längd beräknas och hur vektorer
adderas, subtraheras och multipliceras med ett tal, både grafiskt och i
koordinatform.

## Begrepp att kunna

**Trianglar och geometri**

- **hypotenusa**: den längsta sidan i en rätvinklig triangel, mitt emot
  den räta vinkeln.
- **katet**: en av de två kortare sidorna i en rätvinklig triangel.
- **motstående katet**: kateten mitt emot den aktuella vinkeln.
- **närliggande katet**: kateten som tillsammans med hypotenusan bildar
  den aktuella vinkeln.
- **tangens, sinus och cosinus (tan, sin och cos)**: förhållandet mellan
  två av sidorna i en rätvinklig triangel för en given vinkel.
- **inversa funktioner ($\tan^{-1}$, $\sin^{-1}$ och $\cos^{-1}$)**: ger
  vinkeln när förhållandet mellan två sidor är känt. De skrivs också
  arctan, arcsin och arccos.
- **linje**: saknar ändpunkter.
- **stråle**: har en ändpunkt.
- **sträcka**: har två ändpunkter och en bestämd längd.
- **bisektris**: delar en vinkel i två lika stora vinklar.
- **l.e. och a.e.**: längdenheter och areaenheter. De används när
  uppgiften saknar enhet.

**Vektorer**

- **vektor**: en storhet med både storlek och riktning, till exempel
  hastighet, kraft och acceleration. Den betecknas $\vec{u}$.
- **skalär**: en storhet med bara storlek, till exempel massa, tid och
  temperatur.
- **vektorns längd**: skrivs $|\vec{u}|$ och utläses ”absolutbeloppet av
  $u$”.
- **parallella vektorer**: har samma lutning. De kan ha olika längd eller
  motsatt riktning.
- **motsatta vektorer**: är lika långa men har motsatt riktning. Den
  motsatta vektorn till $\vec{v}$ skrivs $-\vec{v}$.
- **resultant**: summan av två eller flera vektorer.
- **koordinatform**: vektorn skriven med sina koordinater,
  $\vec{u} = (a,\ b)$. Förflyttningen i *x*-led står först och
  förflyttningen i *y*-led sist.

## Formler

::: formel "Trigonometriska funktioner"
$$
\tan v = \frac{\text{motstående katet}}{\text{närliggande katet}} = \frac{a}{b}
$$

$$
\sin v = \frac{\text{motstående katet}}{\text{hypotenusa}} = \frac{a}{c}
$$

$$
\cos v = \frac{\text{närliggande katet}}{\text{hypotenusa}} = \frac{b}{c}
$$

- $v$ = spetsig vinkel i en rätvinklig triangel
- $a$ = motstående katet till $v$
- $b$ = närliggande katet till $v$
- $c$ = hypotenusa
:::

::: formel "Inversa funktioner"
$$
v = \tan^{-1}\left(\frac{a}{b}\right)
$$

$$
v = \sin^{-1}\left(\frac{a}{c}\right)
$$

$$
v = \cos^{-1}\left(\frac{b}{c}\right)
$$
:::

::: formel "Pythagoras sats"
$$
a^2 + b^2 = c^2
$$

- $a$ = ena kateten
- $b$ = andra kateten
- $c$ = hypotenusa
:::

::: formel "Triangelns area"
$$
A = \frac{b \cdot h}{2}
$$

- $A$ = area
- $b$ = bas
- $h$ = höjd mot basen
:::

::: formel "Vektorer i koordinatform"
För vektorerna $\vec{u} = (a,\ b)$ och $\vec{v} = (c,\ d)$ och talet $k$
gäller

$$
|\vec{u}| = \sqrt{a^2 + b^2}
$$

$$
\vec{u} + \vec{v} = (a + c,\ b + d)
$$

$$
\vec{u} - \vec{v} = (a - c,\ b - d)
$$

$$
k\vec{u} = (k \cdot a,\ k \cdot b)
$$
:::

## Samband och metoder

**Beräkna sidor och vinklar**

- **Rita en skiss** och markera hypotenusan, motstående katet och
  närliggande katet innan du väljer funktion.
- **Välj funktion efter sidorna.** Tangens innehåller de två kateterna,
  sinus motstående katet och hypotenusan, cosinus närliggande katet och
  hypotenusan.
- **Söks en vinkel** används den inversa funktionen: $\tan^{-1}$,
  $\sin^{-1}$ eller $\cos^{-1}$.
- **Står den sökta sidan i nämnaren:** multiplicera båda led med den, och
  dividera sedan.
- **Sinus och cosinus för en spetsig vinkel är alltid mindre än 1**,
  eftersom hypotenusan är längst. Tangens kan bli större än 1.
- **Triangelns area när höjden saknas:** rita höjden, så bildas en
  rätvinklig triangel. Beräkna höjden med trigonometri och sätt in den i
  areaformeln.

**Koordinatsystem**

- **Avståndet mellan två punkter** är hypotenusan i en rätvinklig
  triangel med kateterna $\Delta x$ och $\Delta y$. Det beräknas med
  Pythagoras sats.
- **Vinkeln mot *x*-axeln** ligger vid den vågräta kateten:
  $\tan v = \dfrac{\Delta y}{\Delta x}$.
- **Vinkeln mot *y*-axeln** ligger vid den lodräta kateten:
  $\tan v = \dfrac{\Delta x}{\Delta y}$.
- $\Delta x$ och $\Delta y$ är här kateternas längder och räknas som
  positiva.

**Vektorer**

- **En vektor får parallellförflyttas.** Storleken och riktningen avgör
  vilken vektor det är, inte platsen.
- **Addition:** låt den ena vektorn börja där den andra slutar.
  Resultanten går från den första vektorns start till den sistas spets.
  Det kallas polygonmetoden.
- **Subtraktion:** vänd den vektor som ska dras bort och addera,
  $\vec{u} - \vec{v} = \vec{u} + (-\vec{v})$.
- **Multiplikation med ett tal** ändrar längden. Är talet negativt blir
  riktningen den motsatta.
- **Vektorn från $A$ till $B$** är slutpunktens koordinater minus
  startpunktens.
- **Koordinaterna är kateter** när längden beräknas. Skriv negativa
  koordinater inom parentes, till exempel $(-5)^2 = 25$.

## Figurer värda att minnas

Den rätvinkliga triangeln med kateterna $a$ och $b$, hypotenusan $c$ och
vinkeln $v$ är grunden för tangens, sinus, cosinus och Pythagoras sats:

::: figur
<svg viewBox="36 28 212 128" width="288" height="174" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="En rätvinklig triangel med den lodräta kateten a, den vågräta kateten b, hypotenusan c och vinkeln v nere till höger."><polygon points="60,40 60,130 240,130" fill="none" stroke="#1f2530" stroke-width="1.5"/><polyline points="60.0,118.0 72.0,118.0 72.0,130.0" fill="none" stroke="#1f2530" stroke-width="1.2"/><path d="M218.0,130.0 A22,22 0 0 1 220.3,120.2" fill="none" stroke="#1f2530" stroke-width="1.3"/><text x="48" y="90" font-size="14" text-anchor="end" fill="#1f2530"><tspan font-style="italic">a</tspan></text><text x="150" y="148" font-size="14" text-anchor="middle" fill="#1f2530"><tspan font-style="italic">b</tspan></text><text x="158" y="76" font-size="14" fill="#1f2530"><tspan font-style="italic">c</tspan></text><text x="196" y="124" font-size="13" text-anchor="end" fill="#1f2530"><tspan font-style="italic">v</tspan></text></svg>
:::

Vektorerna $\vec{u} = (5,\ 1)$ och $\vec{v} = (2,\ 3)$ adderas med
polygonmetoden. Resultanten är $\vec{w} = (7,\ 4)$:

::: figur
<svg viewBox="-6 -6 228 156" width="308" height="211" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="Vektorn u går 5 rutor åt höger och 1 ruta uppåt. Vektorn v börjar vid spetsen av u och går 2 rutor åt höger och 3 rutor uppåt. Resultanten w går från startpunkten av u till spetsen av v, 7 rutor åt höger och 4 rutor uppåt."><line x1="0" y1="0" x2="0" y2="144" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="24" y1="0" x2="24" y2="144" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="48" y1="0" x2="48" y2="144" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="72" y1="0" x2="72" y2="144" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="96" y1="0" x2="96" y2="144" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="120" y1="0" x2="120" y2="144" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="144" y1="0" x2="144" y2="144" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="168" y1="0" x2="168" y2="144" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="192" y1="0" x2="192" y2="144" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="216" y1="0" x2="216" y2="144" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0" y1="0" x2="216" y2="0" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0" y1="24" x2="216" y2="24" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0" y1="48" x2="216" y2="48" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0" y1="72" x2="216" y2="72" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0" y1="96" x2="216" y2="96" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0" y1="120" x2="216" y2="120" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0" y1="144" x2="216" y2="144" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="24" y1="120" x2="192" y2="120" stroke="#1f2530" stroke-width="1.2" stroke-dasharray="5 4"/><line x1="192" y1="120" x2="192" y2="24" stroke="#1f2530" stroke-width="1.2" stroke-dasharray="5 4"/><line x1="24" y1="120" x2="134.2" y2="98" stroke="#1f2530" stroke-width="2.2" stroke-linecap="butt"/><polygon points="144,96 135.1,102.4 133.3,93.5" fill="#1f2530"/><line x1="144" y1="96" x2="186.5" y2="32.3" stroke="#1f2530" stroke-width="2.2" stroke-linecap="butt"/><polygon points="192,24 190.2,34.8 182.7,29.8" fill="#1f2530"/><line x1="24" y1="120" x2="183.3" y2="29" stroke="#c8324a" stroke-width="2.2" stroke-linecap="butt"/><polygon points="192,24 185.6,32.9 181.1,25.1" fill="#c8324a"/><circle cx="24" cy="120" r="3" fill="#1f2530"/><line x1="144" y1="116" x2="144" y2="124" stroke="#1f2530" stroke-width="1.4"/><line x1="188" y1="96" x2="196" y2="96" stroke="#1f2530" stroke-width="1.4"/><text x="84" y="137" font-size="14" text-anchor="middle" fill="#1f2530">5</text><text x="168" y="137" font-size="14" text-anchor="middle" fill="#1f2530">2</text><text x="199" y="113" font-size="14" fill="#1f2530">1</text><text x="199" y="65" font-size="14" fill="#1f2530">3</text><text x="112" y="92" font-size="15" text-anchor="middle" fill="#2563c9"><tspan font-style="italic">u</tspan></text><line x1="106.5" y1="77" x2="114.5" y2="77" stroke="#2563c9" stroke-width="1.1"/><polygon points="118.5,77 113.5,74.8 113.5,79.2" fill="#2563c9"/><text x="179" y="78" font-size="15" text-anchor="middle" fill="#2563c9"><tspan font-style="italic">v</tspan></text><line x1="173.5" y1="63" x2="181.5" y2="63" stroke="#2563c9" stroke-width="1.1"/><polygon points="185.5,63 180.5,60.8 180.5,65.2" fill="#2563c9"/><text x="84" y="60" font-size="15" text-anchor="middle" fill="#c8324a"><tspan font-style="italic">w</tspan></text><line x1="77.5" y1="45" x2="87.5" y2="45" stroke="#c8324a" stroke-width="1.1"/><polygon points="91.5,45 86.5,42.8 86.5,47.2" fill="#c8324a"/></svg>
:::

## Inför provet

- Kan du peka ut hypotenusan, motstående katet och närliggande katet till
  en given vinkel?
- Kan du välja mellan tangens, sinus och cosinus utifrån vilka sidor och
  vinklar som är kända?
- Kan du beräkna en okänd sida, även när den står i nämnaren?
- Kan du bestämma en vinkel med $\tan^{-1}$, $\sin^{-1}$ eller
  $\cos^{-1}$?
- Kan du beräkna arean av en triangel genom att först bestämma höjden med
  trigonometri?
- Kan du bestämma avståndet mellan två punkter i ett koordinatsystem, och
  vinkeln mellan sträckan och en axel?
- Kan du förklara skillnaden mellan en vektor och en skalär och ge
  exempel?
- Kan du avgöra om två vektorer är lika, motsatta eller parallella?
- Kan du addera och subtrahera vektorer grafiskt?
- Vet du vad som händer med en vektor när den multipliceras med ett
  positivt eller negativt tal?
- Kan du skriva en vektor i koordinatform och räkna med koordinaterna?
- Kan du beräkna en vektors längd, både ur ett rutnät och ur
  koordinatformen?
