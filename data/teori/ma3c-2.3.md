---
id: ma3c-2.3
title: Derivatans definition
course: Matematik fortsättning nivå 1c
chapter: Derivatan
chapterNumber: 2
section: '2.3'
---

# Derivatans definition

Tangentens lutning i en punkt kallas **derivata**. Ska vi bestämma
derivatan för en funktion $f(x)$ i punkten där $x = a$ skriver vi $f'(a)$,
vilket utläses "$f$ prim av $a$".

Vi har tidigare konstaterat att en kurvas medellutning över ett intervall
kan beräknas exakt med sekantens lutning. Men hur kan vi bestämma
lutningen exakt i en enda punkt — alltså tangentens lutning?

Vi ritar upp en godtycklig funktion $f(x)$ och vill bestämma lutningen
exakt i punkten med $x$-koordinaten $a$. Vi drar en sekant där den andra
punkten ligger på avståndet $h$ i sidled från den första punkten.
$x$-koordinaten för den andra punkten är då $a + h$. Se figuren nedan.

::: figur
<svg viewBox="20 0 256 200" width="374" height="292" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="Grafen till en godtycklig funktion f av x med en sekant genom punkterna a, f av a och a plus h, f av a plus h. Avståndet mellan punkterna i sidled är h."><line x1="45" y1="175" x2="260" y2="175" stroke="#1f2530" stroke-width="1.6"/><polygon points="270,175 260,170.5 260,179.5" fill="#1f2530"/><line x1="60" y1="188" x2="60" y2="14" stroke="#1f2530" stroke-width="1.6"/><polygon points="60,4 55.5,14 64.5,14" fill="#1f2530"/><text x="265" y="192" font-size="13" text-anchor="end" fill="#1f2530"><tspan font-style="italic">x</tspan></text><text x="68" y="20" font-size="13" text-anchor="start" fill="#1f2530"><tspan font-style="italic">y</tspan></text><path d="M 60,166.9 C 61.83,166.13 67.33,163.63 71,162.3 C 74.67,160.97 78.33,159.85 82,158.9 C 85.67,157.95 89.33,157.25 93,156.6 C 96.67,155.95 100.33,155.47 104,155 C 107.67,154.53 111.33,154.18 115,153.8 C 118.67,153.42 122.33,153.1 126,152.7 C 129.67,152.3 133.33,151.92 137,151.4 C 140.67,150.88 144.33,150.33 148,149.6 C 151.67,148.87 155.33,148.05 159,147 C 162.67,145.95 166.33,144.78 170,143.3 C 173.67,141.82 177.33,140.1 181,138.1 C 184.67,136.1 188.33,133.92 192,131.3 C 195.67,128.68 199.33,125.75 203,122.4 C 206.67,119.05 210.33,115.38 214,111.2 C 217.67,107.02 221.33,102.42 225,97.3 C 228.67,92.18 232.33,86.63 236,80.5 C 239.67,74.37 243.33,67.77 247,60.5 C 250.67,53.23 256.17,40.83 258,36.9" fill="none" stroke="#2563c9" stroke-width="2"/><text x="256" y="20" font-size="13" text-anchor="end" fill="#1f2530"><tspan font-style="italic">f</tspan>(<tspan font-style="italic">x</tspan>)</text><line x1="67" y1="162.7" x2="192" y2="131.3" stroke="#4a7d3a" stroke-width="1.8"/><text x="108" y="145" font-size="12" text-anchor="middle" fill="#1f2530">sekant</text><line x1="82" y1="175" x2="82" y2="158.9" stroke="rgba(31,37,48,0.45)" stroke-width="1.2" stroke-dasharray="4 3"/><line x1="192" y1="175" x2="192" y2="131.3" stroke="rgba(31,37,48,0.45)" stroke-width="1.2" stroke-dasharray="4 3"/><line x1="60" y1="158.9" x2="82" y2="158.9" stroke="rgba(31,37,48,0.45)" stroke-width="1.2" stroke-dasharray="4 3"/><line x1="60" y1="131.3" x2="192" y2="131.3" stroke="rgba(31,37,48,0.45)" stroke-width="1.2" stroke-dasharray="4 3"/><circle cx="82" cy="158.9" r="3" fill="#2563c9"/><circle cx="192" cy="131.3" r="3" fill="#2563c9"/><line x1="82" y1="169" x2="192" y2="169" stroke="#1f2530" stroke-width="1.3"/><line x1="82" y1="165" x2="82" y2="173" stroke="#1f2530" stroke-width="1.3"/><line x1="192" y1="165" x2="192" y2="173" stroke="#1f2530" stroke-width="1.3"/><text x="137" y="163" font-size="13" text-anchor="middle" fill="#1f2530"><tspan font-style="italic">h</tspan></text><text x="82" y="191" font-size="13" text-anchor="middle" fill="#1f2530"><tspan font-style="italic">a</tspan></text><text x="192" y="191" font-size="13" text-anchor="middle" fill="#1f2530"><tspan font-style="italic">a</tspan>+<tspan font-style="italic">h</tspan></text><text x="26" y="162.9" font-size="12" text-anchor="start" fill="#1f2530"><tspan font-style="italic">f</tspan>(<tspan font-style="italic">a</tspan>)</text><text x="26" y="135.3" font-size="12" text-anchor="start" fill="#1f2530"><tspan font-style="italic">f</tspan>(<tspan font-style="italic">a</tspan>+<tspan font-style="italic">h</tspan>)</text></svg>
:::

De två punkterna $(x_1, y_1)$ och $(x_2, y_2)$ på sekanten är alltså
$(a, f(a))$ och $(a + h, f(a + h))$.

Sekantens lutning kan då beräknas enligt

$$
k = \frac{y_2 - y_1}{x_2 - x_1} = \frac{f(a+h) - f(a)}{(a+h) - a} = \frac{f(a+h) - f(a)}{h}
$$

Om vi låter avståndet $h$ mellan punkterna minska och gå mot 0 kommer
sekanten att övergå till en tangent. Lutningen i punkten — derivatan —
får vi alltså genom att beräkna ett gränsvärde då $h$ går mot 0. Detta är
derivatans definition!

::: formel "Derivatans definition"
$$
f'(a) = \lim_{h \to 0} \frac{f(a+h) - f(a)}{h}
\qquad \text{eller} \qquad
f'(x) = \lim_{h \to 0} \frac{f(x+h) - f(x)}{h}
$$
:::

::: tips "Steg för steg"
1. Ställ upp derivatans definition med funktionen $f$ (och eventuellt en
   given punkt $a$).
2. Förenkla täljaren och **faktorisera bort** $h$ ur täljare och nämnare —
   annars går det inte att sätta $h = 0$ (det ger division med 0).
3. Sätt nu $h = 0$ och beräkna gränsvärdet.
:::

::: exempel "Exempel 1 — Derivatans definition (Mellan)"
hjälpmedel: utan
**Funktionen $f(x) = x^2$ är given. Bestäm<br>
a)&nbsp;$f'(5)$&emsp;&emsp;b) tangentens lutning då $x = 5$.**

::: handskrift
typ: derivatafem
:::

::: textlosning
**a)** Vi ställer upp derivatans definition, sätter därefter $a = 5$ och
förenklar.

$$
f'(a) = \lim_{h \to 0} \frac{f(a+h) - f(a)}{h}
$$

$$
f'(5) = \lim_{h \to 0} \frac{f(5+h) - f(5)}{h} = \lim_{h \to 0} \frac{(5+h)^2 - 5^2}{h} = \lim_{h \to 0} \frac{25 + 10h + h^2 - 25}{h} = \lim_{h \to 0} \frac{10h + h^2}{h}
$$

Vi kan inte sätta $h = 0$ direkt eftersom vi då får en division med 0. Vi
faktoriserar täljaren och förkortar bort $h$.

$$
f'(5) = \lim_{h \to 0} \frac{h(10 + h)}{h} = \lim_{h \to 0} (10 + h)
$$

Nu är nämnaren borta, så vi kan sätta $h = 0$ och beräkna gränsvärdet.

$$
f'(5) = \lim_{h \to 0} (10 + h) = 10 + 0 = 10
$$

**Svar:** $f'(5) = 10$

**b)** Tangentens lutning då $x = 5$ är samma sak som derivatan $f'(5)$.
Svaret är alltså detsamma som i a).

**Svar:** Tangentens lutning då $x = 5$ är $10$.
:::
:::

::: fördjupning "Fördjupning — Newtons fluxionsmetod"
**Långt innan någon hade definierat ett gränsvärde kunde Isaac Newton
bestämma tangentens lutning. Hans metod kallas fluxionsmetoden.**

Newton tog fram metoden 1665–1666, när universitetet i Cambridge var
stängt på grund av pesten och han arbetade hemma på gården i Woolsthorpe.
Han skrev ned den i boken *Method of Fluxions* år 1671, men boken trycktes
först 1736, nio år efter hans död.

## Storheter som flyter

Newton tänkte sig att $x$ och $y$ inte är fasta tal utan storheter som
ändras med tiden, ungefär som en punkt som glider längs kurvan. En storhet
som flyter kallade han en **fluent** (av latinets *fluere*, flyta). Den
hastighet som storheten ändras med kallade han dess **fluxion**, och han
skrev den med en prick ovanför bokstaven: $\dot{x}$, som utläses "$x$ prick".

Under en ofantligt kort tid, som Newton kallade $o$, hinner $x$ öka med
$\dot{x} \cdot o$ och $y$ med $\dot{y} \cdot o$. Det motsvarar vårt $h$:
punkten flyttas en mycket liten bit längs kurvan, som i figuren nedan.

::: figur
<svg viewBox="22 14 279 240" width="408" height="351" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="Parabeln y lika med x i kvadrat med en sekant genom punkterna x, y och x plus x prick gånger o, y plus y prick gånger o. Stegen i sidled är x prick gånger o och i höjdled y prick gånger o. En streckad tangent går genom den första punkten."><line x1="32" y1="232" x2="286" y2="232" stroke="#1f2530" stroke-width="1.6"/><polygon points="296,232 286,227.5 286,236.5" fill="#1f2530"/><line x1="40" y1="240" x2="40" y2="28" stroke="#1f2530" stroke-width="1.6"/><polygon points="40,18 35.5,28 44.5,28" fill="#1f2530"/><text x="296" y="249" font-size="13" text-anchor="end" fill="#1f2530"><tspan font-style="italic">x</tspan></text><text x="48" y="26" font-size="13" fill="#1f2530"><tspan font-style="italic">y</tspan></text><polyline points="40,232 42.4,232 44.8,231.9 47.2,231.8 49.6,231.7 52,231.5 54.4,231.3 56.8,231.1 59.2,230.8 61.6,230.4 64,230.1 66.4,229.7 68.8,229.2 71.2,228.8 73.6,228.2 76,227.7 78.4,227.1 80.8,226.5 83.2,225.8 85.6,225.1 88,224.3 90.4,223.5 92.8,222.7 95.2,221.8 97.6,220.9 100,220 102.4,219 104.8,218 107.2,216.9 109.6,215.9 112,214.7 114.4,213.5 116.8,212.3 119.2,211.1 121.6,209.8 124,208.5 126.4,207.1 128.8,205.7 131.2,204.3 133.6,202.8 136,201.3 138.4,199.7 140.8,198.1 143.2,196.5 145.6,194.8 148,193.1 150.4,191.4 152.8,189.6 155.2,187.8 157.6,185.9 160,184 162.4,182.1 164.8,180.1 167.2,178.1 169.6,176 172,173.9 174.4,171.8 176.8,169.6 179.2,167.4 181.6,165.2 184,162.9 186.4,160.6 188.8,158.2 191.2,155.8 193.6,153.4 196,150.9 198.4,148.4 200.8,145.8 203.2,143.2 205.6,140.6 208,137.9 210.4,135.2 212.8,132.5 215.2,129.7 217.6,126.9 220,124 222.4,121.1 224.8,118.2 227.2,115.2 229.6,112.2 232,109.1 234.4,106 236.8,102.9 239.2,99.7 241.6,96.5 244,93.3 246.4,90 248.8,86.7 251.2,83.3 253.6,79.9 256,76.5 258.4,73 260.8,69.5 263.2,65.9 265.6,62.3 268,58.7 270.4,55.1 272.8,51.3 275.2,47.6 277.6,43.8 280,40" fill="none" stroke="#2563c9" stroke-width="2"/><text x="270" y="44" font-size="13" text-anchor="end" fill="#2563c9"><tspan font-style="italic">y</tspan> = <tspan font-style="italic">x</tspan><tspan dy="-5" font-size="9">2</tspan></text><line x1="90.4" y1="232.4" x2="250" y2="123.9" stroke="#1f2530" stroke-width="1.4" stroke-dasharray="5 4"/><text x="254" y="127.9" font-size="12" fill="#1f2530">tangent</text><line x1="106" y1="232.6" x2="258.4" y2="83.2" stroke="#4a7d3a" stroke-width="1.8"/><text x="262.4" y="87.2" font-size="12" fill="#4a7d3a">sekant</text><line x1="142" y1="197.3" x2="232" y2="197.3" stroke="rgba(31,37,48,0.45)" stroke-width="1.3" stroke-dasharray="4 3"/><line x1="232" y1="197.3" x2="232" y2="109.1" stroke="rgba(31,37,48,0.45)" stroke-width="1.3" stroke-dasharray="4 3"/><text x="187" y="213.3" font-size="13" text-anchor="middle" fill="#1f2530"><tspan font-style="italic">ẋ</tspan> · <tspan font-style="italic">o</tspan></text><text x="239" y="157.2" font-size="13" fill="#1f2530"><tspan font-style="italic">ẏ</tspan> · <tspan font-style="italic">o</tspan></text><circle cx="142" cy="197.3" r="3.2" fill="#2563c9"/><circle cx="232" cy="109.1" r="3.2" fill="#2563c9"/><text x="134" y="189.3" font-size="13" text-anchor="end" fill="#1f2530">(<tspan font-style="italic">x</tspan>, <tspan font-style="italic">y</tspan>)</text><text x="222" y="105.1" font-size="13" text-anchor="end" fill="#1f2530">(<tspan font-style="italic">x</tspan> + <tspan font-style="italic">ẋ</tspan> · <tspan font-style="italic">o</tspan>, <tspan font-style="italic">y</tspan> + <tspan font-style="italic">ẏ</tspan> · <tspan font-style="italic">o</tspan>)</text></svg>
:::

När $o$ går mot 0 glider den andra punkten ned mot den första, och
sekanten övergår i tangenten.

## Metoden steg för steg, för $y = x^2$

**Steg 1.** Sätt in de ökade värdena i sambandet $y = x^2$ och utveckla
kvadraten.

$$
y + \dot{y}\,o = (x + \dot{x}\,o)^2 = x^2 + 2x\dot{x}\,o + \dot{x}^2 o^2
$$

**Steg 2.** Dra bort det ursprungliga sambandet, $y = x^2$, i båda led.

$$
\dot{y}\,o = 2x\dot{x}\,o + \dot{x}^2 o^2
$$

**Steg 3.** Dividera båda led med $o$.

$$
\dot{y} = 2x\dot{x} + \dot{x}^2 o
$$

**Steg 4.** Stryk de termer som fortfarande innehåller $o$, eftersom de är
försvinnande små.

$$
\dot{y} = 2x\dot{x}
$$

Kvoten mellan de två fluxionerna är kurvans lutning:
$\dfrac{\dot{y}}{\dot{x}} = 2x$. Då $x = 5$ blir lutningen $10$, samma svar
som derivatans definition gav i Exempel 1 i genomgången.

## Samma räkning som vår, med en svag punkt

Steg 3 och 4 är precis det vi gör när vi förkortar bort $h$ och sedan
sätter $h = 0$. Men Newton gör två saker med $o$ som inte går ihop. I
steg 3 dividerar han med $o$, och det är bara tillåtet om $o$ inte är 0. I
steg 4 stryker han termerna med $o$, som om $o$ ändå vore 0.

Filosofen och biskopen George Berkeley slog ned på just detta i skriften
*The Analyst* år 1734. Han kallade de försvinnande storheterna för "döda
storheters spöken". Kritiken var riktig, och det dröjde till 1800-talet
innan matematikerna kunde reda ut den. Lösningen blev gränsvärdet, som
Augustin-Louis Cauchy och senare Karl Weierstrass gav en exakt
definition: $h$ sätts aldrig lika med 0, utan vi frågar vilket värde
kvoten närmar sig när $h$ går mot 0. Det är därför derivatans definition
skrivs med $\displaystyle\lim_{h \to 0}$.

## Newton och Leibniz

Ungefär samtidigt, och utan att känna till Newtons arbete, kom den tyske
matematikern Gottfried Wilhelm Leibniz fram till samma idéer. Han skrev
derivatan som en kvot, $\dfrac{dy}{dx}$, och publicerade sin metod 1684,
långt innan Newton gav ut sin. Det ledde till en bitter strid om vem som
hade varit först. I dag anses de båda ha kommit fram till metoden var för
sig.

Båda beteckningarna lever kvar. Leibniz $\dfrac{dy}{dx}$ används mest i
matematiken, och Newtons prick används fortfarande i fysiken, där
$\dot{x}$ betyder hur snabbt läget $x$ ändras, alltså hastigheten.
:::

::: sammanfattning "Sammanfattning"

::: sampunkt "Derivata"
- **Derivatan** är tangentens lutning i en punkt, alltså kurvans lutning där.
- Derivatan av $f(x)$ i punkten $x = a$ skrivs $f'(a)$ och utläses "$f$ prim av $a$".
:::

::: sampunkt "Från sekant till tangent"
- Lägg den andra punkten på avståndet $h$ i sidled, alltså i $(a + h,\ f(a+h))$.
- Sekantens lutning blir $\dfrac{f(a+h) - f(a)}{h}$.
- Låter man $h$ gå mot 0 övergår sekanten i tangenten.

::: figur
<svg viewBox="12 0 290 106" width="394" height="144" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="En kurva med en sekant genom punkterna dar x ar a och a + h, och den streckade tangenten i punkten a. Avstandet h mellan punkterna ar markerat. Nar h gar mot 0 overgar sekanten i tangenten."><line x1="20" y1="86" x2="236" y2="86" stroke="#1f2530" stroke-width="1.4" stroke-linecap="butt"/><polygon points="244,86 236,89.6 236,82.4" fill="#1f2530"/><line x1="28" y1="94" x2="28" y2="10" stroke="#1f2530" stroke-width="1.4" stroke-linecap="butt"/><polygon points="28,2 31.6,10 24.4,10" fill="#1f2530"/><text x="22" y="10" text-anchor="end" font-size="14" fill="#1f2530"><tspan font-style="italic">y</tspan></text><text x="236" y="80" text-anchor="middle" font-size="14" fill="#1f2530"><tspan font-style="italic">x</tspan></text><polyline points="28,76.4 29.2,76.4 30.5,76.4 31.7,76.4 33,76.4 34.2,76.3 35.4,76.3 36.7,76.3 37.9,76.2 39.1,76.2 40.4,76.2 41.6,76.1 42.9,76 44.1,76 45.3,75.9 46.6,75.8 47.8,75.8 49,75.7 50.3,75.6 51.5,75.5 52.8,75.4 54,75.3 55.2,75.2 56.5,75.1 57.7,75 58.9,74.9 60.2,74.7 61.4,74.6 62.7,74.5 63.9,74.3 65.1,74.2 66.4,74 67.6,73.9 68.8,73.7 70.1,73.6 71.3,73.4 72.6,73.2 73.8,73 75,72.9 76.3,72.7 77.5,72.5 78.7,72.3 80,72.1 81.2,71.9 82.5,71.7 83.7,71.4 84.9,71.2 86.2,71 87.4,70.8 88.6,70.5 89.9,70.3 91.1,70 92.4,69.8 93.6,69.5 94.8,69.3 96.1,69 97.3,68.7 98.5,68.4 99.8,68.2 101,67.9 102.3,67.6 103.5,67.3 104.7,67 106,66.7 107.2,66.4 108.4,66 109.7,65.7 110.9,65.4 112.2,65.1 113.4,64.7 114.6,64.4 115.9,64 117.1,63.7 118.3,63.3 119.6,63 120.8,62.6 122.1,62.2 123.3,61.9 124.5,61.5 125.8,61.1 127,60.7 128.2,60.3 129.5,59.9 130.7,59.5 132,59.1 133.2,58.7 134.4,58.3 135.7,57.9 136.9,57.4 138.1,57 139.4,56.6 140.6,56.1 141.9,55.7 143.1,55.2 144.3,54.7 145.6,54.3 146.8,53.8 148,53.3 149.3,52.9 150.5,52.4 151.8,51.9 153,51.4 154.2,50.9 155.5,50.4 156.7,49.9 157.9,49.4 159.2,48.9 160.4,48.3 161.7,47.8 162.9,47.3 164.1,46.8 165.4,46.2 166.6,45.7 167.8,45.1 169.1,44.6 170.3,44 171.6,43.4 172.8,42.9 174,42.3 175.3,41.7 176.5,41.1 177.7,40.5 179,39.9 180.2,39.3 181.5,38.7 182.7,38.1 183.9,37.5 185.2,36.9 186.4,36.3 187.6,35.6 188.9,35 190.1,34.4 191.4,33.7 192.6,33.1 193.8,32.4 195.1,31.7 196.3,31.1 197.5,30.4 198.8,29.7 200,29.1 201.3,28.4 202.5,27.7 203.7,27 205,26.3 206.2,25.6 207.4,24.9 208.7,24.2 209.9,23.5 211.2,22.7 212.4,22 213.6,21.3 214.9,20.5 216.1,19.8 217.3,19 218.6,18.3 219.8,17.5 221.1,16.8 222.3,16 223.5,15.2 224.8,14.5 226,13.7" fill="none" stroke="#2563c9" stroke-width="2" stroke-linejoin="round"/><line x1="48" y1="78.9" x2="232" y2="41.2" stroke="#4a7d3a" stroke-width="1.6" stroke-dasharray="5 3"/><line x1="56" y1="83.2" x2="224" y2="20.8" stroke="#c8324a" stroke-width="2"/><line x1="92" y1="69.8" x2="92" y2="86" stroke="#1f2530" stroke-width="1" stroke-dasharray="3 3"/><line x1="196" y1="31.2" x2="196" y2="86" stroke="#1f2530" stroke-width="1" stroke-dasharray="3 3"/><circle cx="92" cy="69.8" r="3.4" fill="#c8324a"/><circle cx="196" cy="31.2" r="3.4" fill="#c8324a"/><text x="92" y="101" text-anchor="middle" font-size="14" fill="#1f2530"><tspan font-style="italic">a</tspan></text><text x="196" y="101" text-anchor="middle" font-size="14" fill="#1f2530"><tspan font-style="italic">a</tspan> + <tspan font-style="italic">h</tspan></text><line x1="110" y1="78" x2="98" y2="78" stroke="#1f2530" stroke-width="1.1" stroke-linecap="butt"/><polygon points="92,78 98,75.2 98,80.8" fill="#1f2530"/><line x1="178" y1="78" x2="190" y2="78" stroke="#1f2530" stroke-width="1.1" stroke-linecap="butt"/><polygon points="196,78 190,80.8 190,75.2" fill="#1f2530"/><line x1="104" y1="78" x2="184" y2="78" stroke="#1f2530" stroke-width="1.1"/><text x="144" y="73" text-anchor="middle" font-size="14" fill="#1f2530"><tspan font-style="italic">h</tspan></text><text x="229" y="24.1" text-anchor="start" font-size="14" fill="#c8324a">sekant</text><text x="235" y="53.2" text-anchor="start" font-size="14" fill="#4a7d3a">tangent</text></svg>
:::
:::

::: sampunkt "Derivatans definition"
- $f'(a) = \lim_{h \to 0} \dfrac{f(a+h) - f(a)}{h}$.
- Skrivs allmänt $f'(x) = \lim_{h \to 0} \dfrac{f(x+h) - f(x)}{h}$.
:::

::: sampunkt "Steg för steg"
1. Ställ upp definitionen med funktionen och den givna punkten.
2. Förenkla täljaren och **faktorisera bort $h$**. Utan det blir det division med 0.
3. Sätt $h = 0$ och beräkna gränsvärdet.
- För $f(x) = x^2$: $\dfrac{10h + h^2}{h} = 10 + h$, alltså $f'(5) = 10$.
:::

:::
