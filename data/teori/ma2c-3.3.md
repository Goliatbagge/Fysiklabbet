---
id: ma2c-3.3
title: Andragradsfunktioner och modellering
course: Matematik nivå 2c
chapter: Andragradsfunktioner
chapterNumber: 3
section: '3.3'
---

# Andragradsfunktioner och modellering

I de förra avsnitten hade vi funktionen och bestämde grafens delar. Nu gör
vi tvärtom: vi har grafen, eller några mått på den, och ska bestämma
funktionen.

En andragradsfunktion med nollställena $x_1$ och $x_2$ kan skrivas i
**faktorform**:

$$
f(x) = k(x - x_1)(x - x_2)
$$

Sätter vi in $x = x_1$ blir den första parentesen 0, och då är hela
produkten 0. Sätter vi in $x = x_2$ blir den andra parentesen 0. Därför är
$x_1$ och $x_2$ funktionens nollställen.

Alla parabler som skär $x$-axeln i samma två punkter har samma parenteser.
Konstanten $k$ skiljer dem åt. För att bestämma den behöver vi ytterligare
en punkt på grafen.

::: tips "Bestämma andragradsfunktionen utifrån dess graf"
**Metod 1: nollställen och en punkt.**
Sätt in nollställena i faktorformen $f(x) = k(x - x_1)(x - x_2)$. Bestäm
sedan $k$ med en punkt på grafen som inte är ett nollställe. Vänder grafen
på $x$-axeln finns bara ett nollställe, en dubbelrot, och då är
$x_1 = x_2$. Metoden är enklast när nollställena är kända.

**Metod 2: tre punkter.**
Alla andragradsfunktioner kan skrivas i **utvecklad form**,
$f(x) = ax^2 + bx + c$. Sätt in tre punkter på grafen. Det ger ett
ekvationssystem med tre ekvationer, där $a$, $b$ och $c$ är de obekanta.
Metoden kräver mer räkning men fungerar även när nollställena är okända
eller saknas.
:::

::: exempel "Exempel 1 — Nollställen och en punkt (Mellan)"
hjälpmedel: utan
**Figuren visar grafen till en andragradsfunktion $f(x)$. Bestäm $f(x)$
och svara på formen $f(x) = ax^2 + bx + c$.**

::: figur
<svg viewBox="8 -2 166 312" width="216" height="406" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="En parabel med nollställen i minus 1 och 3 som går genom punkten 1 komma minus 8, där punkten är markerad."><line x1="18" y1="16" x2="18" y2="293.2" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="40" y1="16" x2="40" y2="293.2" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="84" y1="16" x2="84" y2="293.2" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="106" y1="16" x2="106" y2="293.2" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="128" y1="16" x2="128" y2="293.2" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="150" y1="16" x2="150" y2="293.2" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="18" y1="280" x2="158.8" y2="280" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="18" y1="258" x2="158.8" y2="258" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="18" y1="236" x2="158.8" y2="236" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="18" y1="214" x2="158.8" y2="214" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="18" y1="192" x2="158.8" y2="192" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="18" y1="170" x2="158.8" y2="170" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="18" y1="148" x2="158.8" y2="148" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="18" y1="126" x2="158.8" y2="126" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="18" y1="82" x2="158.8" y2="82" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="18" y1="60" x2="158.8" y2="60" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="18" y1="38" x2="158.8" y2="38" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="18" y1="16" x2="158.8" y2="16" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="14" y1="104" x2="163.8" y2="104" stroke="#1f2530" stroke-width="1.6"/><polygon points="169.8,104 160.8,99.5 160.8,108.5" fill="#1f2530"/><line x1="62" y1="297.2" x2="62" y2="11" stroke="#1f2530" stroke-width="1.6"/><polygon points="62,5 57.5,14 66.5,14" fill="#1f2530"/><text x="169.8" y="122" font-size="15" text-anchor="end" fill="#1f2530"><tspan font-style="italic">x</tspan></text><text x="71" y="13" font-size="15" text-anchor="start" fill="#1f2530"><tspan font-style="italic">y</tspan></text><polyline points="30.1,16 32.6,39.5 35,61.8 37.5,83.1 39.9,103.3 42.4,122.4 44.8,140.4 47.3,157.3 49.7,173.1 52.2,187.8 54.6,201.5 57.1,214 59.5,225.5 62,235.8 64.4,245.1 66.9,253.3 69.3,260.4 71.8,266.4 74.2,271.3 76.7,275.1 79.1,277.8 81.6,279.5 84,280 86.4,279.5 88.9,277.8 91.3,275.1 93.8,271.3 96.2,266.4 98.7,260.4 101.1,253.3 103.6,245.1 106,235.8 108.5,225.5 110.9,214 113.4,201.5 115.8,187.8 118.3,173.1 120.7,157.3 123.2,140.4 125.6,122.4 128.1,103.3 130.5,83.1 133,61.8 135.4,39.5 137.9,16" fill="none" stroke="#2563c9" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"/><line x1="40" y1="100.5" x2="40" y2="107.5" stroke="#1f2530" stroke-width="1.2"/><text x="29" y="122" font-size="14" text-anchor="middle" fill="#1f2530">−1</text><line x1="128" y1="100.5" x2="128" y2="107.5" stroke="#1f2530" stroke-width="1.2"/><text x="139" y="122" font-size="14" text-anchor="middle" fill="#1f2530">3</text><line x1="58.5" y1="60" x2="65.5" y2="60" stroke="#1f2530" stroke-width="1.2"/><text x="55" y="64.9" font-size="14" text-anchor="end" fill="#1f2530">2</text><line x1="58.5" y1="16" x2="65.5" y2="16" stroke="#1f2530" stroke-width="1.2"/><text x="55" y="20.9" font-size="14" text-anchor="end" fill="#1f2530">4</text><line x1="58.5" y1="280" x2="65.5" y2="280" stroke="#1f2530" stroke-width="1.2"/><text x="55" y="284.9" font-size="14" text-anchor="end" fill="#1f2530">−8</text><line x1="58.5" y1="192" x2="65.5" y2="192" stroke="#1f2530" stroke-width="1.2"/><text x="86" y="196.9" font-size="14" text-anchor="end" fill="#1f2530">−4</text><circle cx="40" cy="104" r="3.4" fill="#1f2530"/><circle cx="128" cy="104" r="3.4" fill="#1f2530"/><circle cx="84" cy="280" r="4" fill="#c8324a"/><text x="106" y="293" font-size="15" text-anchor="start" fill="#c8324a">(1, −8)</text></svg>
:::

::: handskrift
typ: faktorformk
:::

::: textlosning
Vi ser i figuren att funktionen har nollställena $x_1 = -1$ och
$x_2 = 3$, och att grafen går genom punkten $(1, -8)$. Vi skriver
funktionen i faktorform:

$$
f(x) = k(x - (-1))(x - 3)
$$

$$
f(x) = k(x + 1)(x - 3) \ \ \ (1)
$$

Punkten $(1, -8)$ betyder att $f(x) = -8$ när $x = 1$. Insättning i (1),
$f(x) = k(x + 1)(x - 3)$, ger

$$
-8 = k(1 + 1)(1 - 3)
$$

$$
-8 = k \cdot 2 \cdot (-2)
$$

$$
-8 = -4k
$$

Vi dividerar båda led med $-4$:

$$
\frac{-8}{-4} = \frac{-4k}{-4}
$$

$$
k = 2
$$

Vi sätter in $k = 2$ i (1), $f(x) = k(x + 1)(x - 3)$, och utvecklar sedan
uttrycket:

$$
f(x) = 2(x + 1)(x - 3)
$$

$$
f(x) = 2(x^2 - 3x + x - 3)
$$

$$
f(x) = 2(x^2 - 2x - 3)
$$

$$
f(x) = 2x^2 - 4x - 6
$$

**Svar:** $f(x) = 2x^2 - 4x - 6$
:::
:::

::: exempel "Exempel 2 — Tre punkter (Avancerad)"
hjälpmedel: utan
**Figuren visar grafen till en andragradsfunktion $f(x)$ som saknar
nollställen och som går genom punkterna $(-2, 1)$, $(-1, 2)$ och $(0, 5)$.
Bestäm $f(x)$.**

::: figur
<svg viewBox="8 6 246 280" width="310" height="353" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="En parabel utan nollställen med minimipunkt i minus 2 komma 1, genom punkterna minus 2 komma 1, minus 1 komma 2 och 0 komma 5."><line x1="20" y1="24.4" x2="20" y2="262" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="64" y1="24.4" x2="64" y2="262" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="108" y1="24.4" x2="108" y2="262" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="152" y1="24.4" x2="152" y2="262" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="13.4" y1="218" x2="235.6" y2="218" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="13.4" y1="174" x2="235.6" y2="174" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="13.4" y1="130" x2="235.6" y2="130" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="13.4" y1="86" x2="235.6" y2="86" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="13.4" y1="42" x2="235.6" y2="42" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="9.4" y1="262" x2="242.6" y2="262" stroke="#1f2530" stroke-width="1.6"/><polygon points="248.6,262 239.6,257.5 239.6,266.5" fill="#1f2530"/><line x1="196" y1="266" x2="196" y2="17.4" stroke="#1f2530" stroke-width="1.6"/><polygon points="196,11.4 191.5,20.4 200.5,20.4" fill="#1f2530"/><text x="248.6" y="280" font-size="15" text-anchor="end" fill="#1f2530"><tspan font-style="italic">x</tspan></text><text x="205" y="19.4" font-size="15" text-anchor="start" fill="#1f2530"><tspan font-style="italic">y</tspan></text><polyline points="15.7,24.4 18.2,34.7 20.7,44.8 23.2,54.5 25.7,64 28.2,73.2 30.7,82.1 33.2,90.7 35.7,99.1 38.2,107.1 40.6,114.9 43.1,122.4 45.6,129.6 48.1,136.5 50.6,143.2 53.1,149.6 55.6,155.6 58.1,161.4 60.6,166.9 63.1,172.2 65.6,177.1 68.1,181.8 70.6,186.2 73.1,190.3 75.6,194.1 78.1,197.6 80.6,200.9 83.1,203.9 85.5,206.5 88,208.9 90.5,211.1 93,212.9 95.5,214.5 98,215.7 100.5,216.7 103,217.4 105.5,217.9 108,218 110.5,217.9 113,217.4 115.5,216.7 118,215.7 120.5,214.5 123,212.9 125.5,211.1 128,208.9 130.5,206.5 132.9,203.9 135.4,200.9 137.9,197.6 140.4,194.1 142.9,190.3 145.4,186.2 147.9,181.8 150.4,177.1 152.9,172.2 155.4,166.9 157.9,161.4 160.4,155.6 162.9,149.6 165.4,143.2 167.9,136.5 170.4,129.6 172.9,122.4 175.4,114.9 177.8,107.1 180.3,99.1 182.8,90.7 185.3,82.1 187.8,73.2 190.3,64 192.8,54.5 195.3,44.8 197.8,34.7 200.3,24.4" fill="none" stroke="#2563c9" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"/><line x1="20" y1="258.5" x2="20" y2="265.5" stroke="#1f2530" stroke-width="1.2"/><text x="20" y="280" font-size="14" text-anchor="middle" fill="#1f2530">−4</text><line x1="64" y1="258.5" x2="64" y2="265.5" stroke="#1f2530" stroke-width="1.2"/><text x="64" y="280" font-size="14" text-anchor="middle" fill="#1f2530">−3</text><line x1="108" y1="258.5" x2="108" y2="265.5" stroke="#1f2530" stroke-width="1.2"/><text x="108" y="280" font-size="14" text-anchor="middle" fill="#1f2530">−2</text><line x1="152" y1="258.5" x2="152" y2="265.5" stroke="#1f2530" stroke-width="1.2"/><text x="152" y="280" font-size="14" text-anchor="middle" fill="#1f2530">−1</text><line x1="192.5" y1="218" x2="199.5" y2="218" stroke="#1f2530" stroke-width="1.2"/><text x="189" y="222.9" font-size="14" text-anchor="end" fill="#1f2530">1</text><line x1="192.5" y1="174" x2="199.5" y2="174" stroke="#1f2530" stroke-width="1.2"/><text x="189" y="178.9" font-size="14" text-anchor="end" fill="#1f2530">2</text><line x1="192.5" y1="130" x2="199.5" y2="130" stroke="#1f2530" stroke-width="1.2"/><text x="189" y="134.9" font-size="14" text-anchor="end" fill="#1f2530">3</text><circle cx="108" cy="218" r="4" fill="#c8324a"/><circle cx="152" cy="174" r="4" fill="#c8324a"/><circle cx="196" cy="42" r="4" fill="#c8324a"/><text x="108" y="239" font-size="15" text-anchor="middle" fill="#c8324a">(−2, 1)</text><text x="143" y="175" font-size="15" text-anchor="end" fill="#c8324a">(−1, 2)</text><text x="205" y="56" font-size="15" text-anchor="start" fill="#c8324a">(0, 5)</text></svg>
:::

::: handskrift
typ: trepunkter
:::

::: textlosning
Funktionen saknar nollställen, så faktorformen går inte att använda. Vi
skriver funktionen i utvecklad form, $f(x) = ax^2 + bx + c$, och sätter in
de tre punkterna. Det ger ett ekvationssystem:

$$
\begin{cases}
a \cdot (-2)^2 + b \cdot (-2) + c = 1 \\
a \cdot (-1)^2 + b \cdot (-1) + c = 2 \\
a \cdot 0^2 + b \cdot 0 + c = 5
\end{cases}
$$

Vi förenklar ekvationerna:

$$
\begin{cases}
4a - 2b + c = 1 & (1) \\
a - b + c = 2 & (2) \\
c = 5
\end{cases}
$$

Den tredje ekvationen ger $c = 5$ direkt. Insättning av $c = 5$ i
ekvation (1), $4a - 2b + c = 1$, och (2), $a - b + c = 2$, ger

$$
\begin{cases}
4a - 2b + 5 = 1 & (3) \\
a - b + 5 = 2 & (4)
\end{cases}
$$

Vi använder substitutionsmetoden. Ur ekvation (4), $a - b + 5 = 2$, fås

$$
a = b - 3 \ \ \ (5)
$$

Detta i ekvation (3), $4a - 2b + 5 = 1$, ger

$$
4(b - 3) - 2b + 5 = 1
$$

$$
4b - 12 - 2b + 5 = 1
$$

$$
2b - 7 = 1
$$

$$
2b = 8
$$

$$
b = 4
$$

Detta i ekvation (5), $a = b - 3$, ger

$$
a = 4 - 3 = 1
$$

Insättning av $a = 1$, $b = 4$ och $c = 5$ i $f(x) = ax^2 + bx + c$ ger

$$
f(x) = x^2 + 4x + 5
$$

**Svar:** $f(x) = x^2 + 4x + 5$
:::
:::

::: exempel "Exempel 3 — Fontänen i Seoul (Avancerad)"
hjälpmedel: räknare
**I en fontän i Seoul sprutar en vattenstråle upp ur ett munstycke i
vattenytan. Strålen träffar vattnet ungefär $2{,}3\ \mathrm{m}$ från munstycket och når
som högst ungefär $3{,}1\ \mathrm{m}$ över vattenytan. Strålens bana har samma form
som grafen till en andragradsfunktion. Bestäm en funktion som beskriver
strålens bana. (Nationellt prov i Matematik 2c, vårterminen 2013.)**

::: figur
<svg viewBox="20 24 250 306" width="295" height="361" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="En vattenstråle sprutar upp ur ett munstycke i vattenytan och landar 2,3 meter bort. Strålen når som högst 3,1 meter över vattenytan."><rect x="24" y="258" width="242" height="34" rx="3" fill="#cfe3f2"/><line x1="24" y1="258" x2="266" y2="258" stroke="#5a93bd" stroke-width="2"/><path d="M 53,270 L 57,251 L 67,251 L 71,270 Z" fill="#59616e" stroke="#1f2530" stroke-width="1.2"/><polyline points="62,258 64.1,247 66.1,236.2 68.2,225.8 70.3,215.6 72.3,205.7 74.4,196.1 76.5,186.7 78.6,177.6 80.6,168.9 82.7,160.4 84.8,152.1 86.8,144.2 88.9,136.5 91,129.1 93,122 95.1,115.2 97.2,108.6 99.3,102.3 101.3,96.3 103.4,90.6 105.5,85.2 107.5,80 109.6,75.1 111.7,70.5 113.8,66.2 115.8,62.1 117.9,58.4 120,54.9 122,51.7 124.1,48.8 126.2,46.1 128.2,43.7 130.3,41.6 132.4,39.8 134.4,38.3 136.5,37 138.6,36.1 140.7,35.4 142.7,34.9 144.8,34.8 146.9,34.9 148.9,35.4 151,36.1 153.1,37 155.1,38.3 157.2,39.8 159.3,41.6 161.4,43.7 163.4,46.1 165.5,48.8 167.6,51.7 169.6,54.9 171.7,58.4 173.8,62.1 175.8,66.2 177.9,70.5 180,75.1 182.1,80 184.1,85.2 186.2,90.6 188.3,96.3 190.3,102.3 192.4,108.6 194.5,115.2 196.5,122 198.6,129.1 200.7,136.5 202.8,144.2 204.8,152.1 206.9,160.4 209,168.9 211,177.6 213.1,186.7 215.2,196.1 217.3,205.7 219.3,215.6 221.4,225.8 223.5,236.2 225.5,247 227.6,258" fill="none" stroke="#8fc1e6" stroke-width="9" stroke-linecap="round" stroke-linejoin="round" opacity="0.75"/><polyline points="62,258 64.1,247 66.1,236.2 68.2,225.8 70.3,215.6 72.3,205.7 74.4,196.1 76.5,186.7 78.6,177.6 80.6,168.9 82.7,160.4 84.8,152.1 86.8,144.2 88.9,136.5 91,129.1 93,122 95.1,115.2 97.2,108.6 99.3,102.3 101.3,96.3 103.4,90.6 105.5,85.2 107.5,80 109.6,75.1 111.7,70.5 113.8,66.2 115.8,62.1 117.9,58.4 120,54.9 122,51.7 124.1,48.8 126.2,46.1 128.2,43.7 130.3,41.6 132.4,39.8 134.4,38.3 136.5,37 138.6,36.1 140.7,35.4 142.7,34.9 144.8,34.8 146.9,34.9 148.9,35.4 151,36.1 153.1,37 155.1,38.3 157.2,39.8 159.3,41.6 161.4,43.7 163.4,46.1 165.5,48.8 167.6,51.7 169.6,54.9 171.7,58.4 173.8,62.1 175.8,66.2 177.9,70.5 180,75.1 182.1,80 184.1,85.2 186.2,90.6 188.3,96.3 190.3,102.3 192.4,108.6 194.5,115.2 196.5,122 198.6,129.1 200.7,136.5 202.8,144.2 204.8,152.1 206.9,160.4 209,168.9 211,177.6 213.1,186.7 215.2,196.1 217.3,205.7 219.3,215.6 221.4,225.8 223.5,236.2 225.5,247 227.6,258" fill="none" stroke="#3f8cc7" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/><path d="M 210.6,255 q 4,-11 -3,-17 M 230.6,255 q 3,-12 11,-15 M 221.6,255 q -2,-9 -7,-13" fill="none" stroke="#3f8cc7" stroke-width="1.8" stroke-linecap="round"/><ellipse cx="227.6" cy="261" rx="20" ry="4" fill="none" stroke="#5a93bd" stroke-width="1.4"/><line x1="144.8" y1="48.8" x2="144.8" y2="249" stroke="#1f2530" stroke-width="1.4"/><polygon points="144.8,40.8 140.3,50.8 149.3,50.8" fill="#1f2530"/><polygon points="144.8,257 140.3,247 149.3,247" fill="#1f2530"/><line x1="71" y1="306" x2="218.6" y2="306" stroke="#1f2530" stroke-width="1.4"/><polygon points="62,306 72,301.5 72,310.5" fill="#1f2530"/><polygon points="227.6,306 217.6,301.5 217.6,310.5" fill="#1f2530"/><line x1="62" y1="274" x2="62" y2="312" stroke="#1f2530" stroke-width="1.4" stroke-dasharray="4 3"/><line x1="227.6" y1="268" x2="227.6" y2="312" stroke="#1f2530" stroke-width="1.4" stroke-dasharray="4 3"/><text x="153.8" y="150" font-size="16" fill="#1f2530">3,1 m</text><text x="144.8" y="326" font-size="16" text-anchor="middle" fill="#1f2530">2,3 m</text></svg>
:::

::: handskrift
typ: fontanen
:::

::: textlosning
Vi ritar in strålen i ett koordinatsystem. Vi får själva välja var origo
ska ligga, och räkningen blir enkel om origo ligger i munstycket. Då är
nollställena $x = 0$ och $x = 2{,}3$. Maximipunkten ligger mitt emellan dem,
i $x = \dfrac{0 + 2{,}3}{2} = 1{,}15$, och där är $y = 3{,}1$.

::: figur
<svg viewBox="14 4 242 268" width="305" height="338" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="En parabel genom origo och punkten 2,3 på x-axeln. Maximipunkten har x-koordinaten 1,15 och y-koordinaten 3,1."><line x1="108" y1="21.6" x2="108" y2="246" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="174" y1="21.6" x2="174" y2="246" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="42" y1="180" x2="236.7" y2="180" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="42" y1="114" x2="236.7" y2="114" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="42" y1="48" x2="236.7" y2="48" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="38" y1="246" x2="243.7" y2="246" stroke="#1f2530" stroke-width="1.6"/><polygon points="249.7,246 240.7,241.5 240.7,250.5" fill="#1f2530"/><line x1="42" y1="250" x2="42" y2="14.6" stroke="#1f2530" stroke-width="1.6"/><polygon points="42,8.6 37.5,17.6 46.5,17.6" fill="#1f2530"/><text x="249.7" y="264" font-size="15" text-anchor="end" fill="#1f2530"><tspan font-style="italic">x</tspan></text><text x="51" y="16.6" font-size="15" text-anchor="start" fill="#1f2530"><tspan font-style="italic">y</tspan></text><polyline points="42,246 44.5,232.8 47,220 49.5,207.7 52,195.9 54.4,184.4 56.9,173.4 59.4,162.9 61.9,152.7 64.4,143.1 66.9,133.8 69.4,125 71.9,116.7 74.4,108.8 76.8,101.3 79.3,94.2 81.8,87.6 84.3,81.5 86.8,75.8 89.3,70.5 91.8,65.6 94.3,61.2 96.7,57.3 99.2,53.8 101.7,50.7 104.2,48.1 106.7,45.9 109.2,44.1 111.7,42.8 114.2,41.9 116.7,41.5 119.1,41.5 121.6,41.9 124.1,42.8 126.6,44.1 129.1,45.9 131.6,48.1 134.1,50.7 136.6,53.8 139.1,57.3 141.5,61.2 144,65.6 146.5,70.5 149,75.8 151.5,81.5 154,87.6 156.5,94.2 159,101.3 161.4,108.8 163.9,116.7 166.4,125 168.9,133.8 171.4,143.1 173.9,152.7 176.4,162.9 178.9,173.4 181.4,184.4 183.8,195.9 186.3,207.7 188.8,220 191.3,232.8 193.8,246" fill="none" stroke="#2563c9" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"/><line x1="108" y1="242.5" x2="108" y2="249.5" stroke="#1f2530" stroke-width="1.2"/><text x="108" y="264" font-size="14" text-anchor="middle" fill="#1f2530">1</text><line x1="174" y1="242.5" x2="174" y2="249.5" stroke="#1f2530" stroke-width="1.2"/><text x="174" y="264" font-size="14" text-anchor="middle" fill="#1f2530">2</text><line x1="38.5" y1="180" x2="45.5" y2="180" stroke="#1f2530" stroke-width="1.2"/><text x="35" y="184.9" font-size="14" text-anchor="end" fill="#1f2530">1</text><line x1="38.5" y1="114" x2="45.5" y2="114" stroke="#1f2530" stroke-width="1.2"/><text x="35" y="118.9" font-size="14" text-anchor="end" fill="#1f2530">2</text><line x1="38.5" y1="48" x2="45.5" y2="48" stroke="#1f2530" stroke-width="1.2"/><text x="35" y="52.9" font-size="14" text-anchor="end" fill="#1f2530">3</text><circle cx="42" cy="246" r="4" fill="#c8324a"/><circle cx="193.8" cy="246" r="4" fill="#c8324a"/><circle cx="117.9" cy="41.4" r="4" fill="#c8324a"/><text x="117.9" y="31.4" font-size="15" text-anchor="middle" fill="#c8324a">(1,15; 3,1)</text><text x="39" y="266" font-size="15" text-anchor="middle" fill="#c8324a">(0, 0)</text><text x="200.8" y="237" font-size="15" text-anchor="start" fill="#c8324a">(2,3; 0)</text></svg>
:::

Vi skriver funktionen i faktorform med $x_1 = 0$ och $x_2 = 2{,}3$:

$$
f(x) = k(x - 0)(x - 2{,}3)
$$

$$
f(x) = kx(x - 2{,}3) \ \ \ (1)
$$

Insättning av maximipunkten $(1{,}15;\ 3{,}1)$ i (1), $f(x) = kx(x - 2{,}3)$, ger

$$
3{,}1 = k \cdot 1{,}15(1{,}15 - 2{,}3)
$$

$$
3{,}1 = k \cdot 1{,}15 \cdot (-1{,}15)
$$

$$
3{,}1 = -1{,}3225k
$$

Vi dividerar båda led med $-1{,}3225$:

$$
k = \frac{3{,}1}{-1{,}3225} = -2{,}344\ldots
$$

Vi avrundar $k$ till två decimaler. Insättning i (1), $f(x) = kx(x - 2{,}3)$, ger funktionen. Talet $k$ är
negativt, vilket stämmer med att banan har en topp.

**Svar:** $f(x) = -2{,}34x(x - 2{,}3)$
:::
:::

## Undersök faktorformen själv

Undersök hur konstanterna i faktorformen $y = k(x - p)(x - q)$ påverkar
parabeln. Här kallas nollställena $p$ och $q$. Från början visas funktionen
i exempel 1, $y = 2(x + 1)(x - 3)$. Pröva till exempel detta:

- Ändra bara $k$. Vilka två punkter på grafen ligger kvar?
- Gör $k$ negativt. Vad händer med extrempunkten?
- Ändra $p$ tills parabeln vänder på $x$-axeln. Vad gäller då för $p$ och $q$?

::: graf
titel: y = k(x - p)(x - q)
uttryck: k*(x - p)*(x - q)
ekvation: y = {k}(x - {p})(x - {q})
k: 2, -3, 3, 0.5
p: -1, -5, 5, 1
q: 3, -5, 5, 1
x: -6, 6
y: -9, 5
:::

::: sammanfattning "Sammanfattning"

::: sampunkt "Två sätt att hitta funktionen"
- **Metod 1**: nollställen och en punkt. Enklast när nollställena är
  kända.
- **Metod 2**: tre punkter. Mer räkning, men fungerar även när
  nollställen saknas.
:::

::: sampunkt "Metod 1: faktorform"
- $f(x) = k(x - x_1)(x - x_2)$, där $x_1$ och $x_2$ är nollställena.
- Bestäm $k$ med **en punkt till** på grafen, som inte är ett
  nollställe.
- Vänder grafen på $x$-axeln (en **dubbelrot**) är $x_1 = x_2$.
:::

::: sampunkt "Metod 2: utvecklad form"
- $f(x) = ax^2 + bx + c$.
- Sätt in **tre** punkter. Det ger ett ekvationssystem med $a$, $b$ och
  $c$ som obekanta.
- Punkten där $x = 0$ ger $c$ direkt.
:::

::: sampunkt "Modellering"
- Välj **origo** så att räkningen blir enkel, till exempel där en
  vattenstråle startar.
- Nollställena är då start och nedslag. Maximipunkten ligger **mitt
  emellan** dem.
:::
:::
