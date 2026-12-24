---
id: ma2c-3.2
title: Andragradsekvationer och andragradsfunktioner
course: Matematik nivå 2c
chapter: Andragradsfunktioner
chapterNumber: 3
section: '3.2'
---

# Andragradsekvationer och andragradsfunktioner

I förra avsnittet läste vi av en andragradsfunktions nollställen,
extrempunkt och symmetrilinje i grafen. Nu ska vi bestämma dem
**algebraiskt**, alltså genom beräkningar.

::: tips "Bestämma nollställen, symmetrilinje och extrempunkt algebraiskt"
Vi bestämmer en andragradsfunktions

- **nollställen** genom att sätta funktionsuttrycket lika med 0 och lösa
  ekvationen. Lösningarna är nollställena.
- **symmetrilinje** genom att beräkna nollställenas medelvärde,
  $x_s = \dfrac{x_1 + x_2}{2}$. Den är också talet framför rottecknet i
  *pq*-formeln, $x_s = -\dfrac{p}{2}$. Det gäller även när nollställen
  saknas.
- **extrempunkt** genom att sätta in symmetrilinjens $x$-värde i
  funktionsuttrycket. Symmetrilinjen ger extrempunktens $x$-koordinat
  och funktionsvärdet där ger $y$-koordinaten.
:::

## Symmetrilinjen och *pq*-formeln

Varför är symmetrilinjen talet framför rottecknet? Vi tittar på
*pq*-formeln:

$$
x = -\frac{p}{2} \pm \sqrt{\left(\frac{p}{2}\right)^2 - q}
$$

Från talet $-\dfrac{p}{2}$ går vi lika långt åt vänster som åt höger för
att komma till de två nollställena. Talet ligger alltså mitt emellan dem,
och där går symmetrilinjen, som den blå parabeln i figuren visar.

::: figur
<svg viewBox="4 4 294 236" width="373" height="300" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="Två parabler med samma lodräta symmetrilinje. Den ena skär x-axeln i x1 och x2, som ligger lika långt från symmetrilinjen på var sin sida. Den andra är samma parabel flyttad uppåt så att den inte når x-axeln."><line x1="8" y1="150" x2="286" y2="150" stroke="#1f2530" stroke-width="1.6"/><polygon points="294,150 285,145.5 285,154.5" fill="#1f2530"/><text x="292" y="168" font-size="14" text-anchor="end" fill="#1f2530"><tspan font-style="italic">x</tspan></text><line x1="150" y1="12.8" x2="150" y2="231.2" stroke="#c8324a" stroke-width="1.6" stroke-dasharray="5 4"/><polyline points="60.3,17.1 62.8,21.2 65.3,25.1 67.8,29 70.3,32.7 72.8,36.3 75.3,39.8 77.7,43.1 80.2,46.4 82.7,49.5 85.2,52.6 87.7,55.5 90.2,58.3 92.7,61 95.2,63.5 97.7,66 100.2,68.3 102.7,70.6 105.2,72.7 107.6,74.7 110.1,76.6 112.6,78.3 115.1,80 117.6,81.5 120.1,83 122.6,84.3 125.1,85.5 127.6,86.6 130.1,87.5 132.6,88.4 135.1,89.1 137.5,89.8 140,90.3 142.5,90.7 145,91 147.5,91.1 150,91.2 152.5,91.1 155,91 157.5,90.7 160,90.3 162.5,89.8 164.9,89.1 167.4,88.4 169.9,87.5 172.4,86.6 174.9,85.5 177.4,84.3 179.9,83 182.4,81.5 184.9,80 187.4,78.3 189.9,76.6 192.4,74.7 194.8,72.7 197.3,70.6 199.8,68.3 202.3,66 204.8,63.5 207.3,61 209.8,58.3 212.3,55.5 214.8,52.6 217.3,49.5 219.8,46.4 222.3,43.1 224.7,39.8 227.2,36.3 229.7,32.7 232.2,29 234.7,25.1 237.2,21.2 239.7,17.1" fill="none" stroke="#6b7280" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/><polyline points="9.6,24.6 12.1,30.9 14.6,37.2 17.1,43.3 19.5,49.3 22,55.3 24.5,61 27,66.7 29.5,72.3 32,77.8 34.4,83.1 36.9,88.3 39.4,93.4 41.9,98.4 44.4,103.3 46.9,108.1 49.4,112.8 51.8,117.3 54.3,121.8 56.8,126.1 59.3,130.3 61.8,134.4 64.3,138.3 66.8,142.2 69.2,146 71.7,149.6 74.2,153.1 76.7,156.5 79.2,159.8 81.7,163 84.1,166.1 86.6,169 89.1,171.9 91.6,174.6 94.1,177.2 96.6,179.7 99.1,182.1 101.5,184.4 104,186.5 106.5,188.6 109,190.5 111.5,192.3 114,194 116.5,195.6 118.9,197.1 121.4,198.5 123.9,199.7 126.4,200.9 128.9,201.9 131.4,202.8 133.8,203.6 136.3,204.3 138.8,204.8 141.3,205.3 143.8,205.6 146.3,205.9 148.8,206 151.2,206 153.7,205.9 156.2,205.6 158.7,205.3 161.2,204.8 163.7,204.3 166.2,203.6 168.6,202.8 171.1,201.9 173.6,200.9 176.1,199.7 178.6,198.5 181.1,197.1 183.5,195.6 186,194 188.5,192.3 191,190.5 193.5,188.6 196,186.5 198.5,184.4 200.9,182.1 203.4,179.7 205.9,177.2 208.4,174.6 210.9,171.9 213.4,169 215.9,166.1 218.3,163 220.8,159.8 223.3,156.5 225.8,153.1 228.3,149.6 230.8,146 233.2,142.2 235.7,138.3 238.2,134.4 240.7,130.3 243.2,126.1 245.7,121.8 248.2,117.3 250.6,112.8 253.1,108.1 255.6,103.3 258.1,98.4 260.6,93.4 263.1,88.3 265.6,83.1 268,77.8 270.5,72.3 273,66.7 275.5,61 278,55.3 280.5,49.3 282.9,43.3 285.4,37.2 287.9,30.9 290.4,24.6" fill="none" stroke="#2563c9" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"/><circle cx="72" cy="150" r="3.4" fill="#1f2530"/><circle cx="228" cy="150" r="3.4" fill="#1f2530"/><line x1="74" y1="136" x2="148" y2="136" stroke="#1f2530" stroke-width="1.3"/><polygon points="73,136 80,132.5 80,139.5" fill="#1f2530"/><polygon points="149,136 142,132.5 142,139.5" fill="#1f2530"/><line x1="152" y1="136" x2="226" y2="136" stroke="#1f2530" stroke-width="1.3"/><polygon points="151,136 158,132.5 158,139.5" fill="#1f2530"/><polygon points="227,136 220,132.5 220,139.5" fill="#1f2530"/><text x="111" y="128" font-size="14" text-anchor="middle" fill="#1f2530">lika långt</text><text x="189" y="128" font-size="14" text-anchor="middle" fill="#1f2530">lika långt</text><text x="64" y="168" font-size="15" text-anchor="end" fill="#1f2530"><tspan font-style="italic">x</tspan><tspan dy="4" font-size="10.5">1</tspan></text><text x="236" y="168" font-size="15" text-anchor="start" fill="#1f2530"><tspan font-style="italic">x</tspan><tspan dy="4" font-size="10.5">2</tspan></text><text x="157" y="168" font-size="15" text-anchor="start" fill="#c8324a"><tspan font-style="italic">x</tspan><tspan dy="4" font-size="10.5">s</tspan></text></svg>
:::

Den grå parabeln i figuren är samma parabel med en större konstantterm.
Den är flyttad rakt uppåt, så symmetrilinjen är densamma, trots att den grå
parabeln saknar nollställen. Därför ger $-\dfrac{p}{2}$ symmetrilinjen även
när talet under rottecknet är negativt.

*pq*-formeln gäller ekvationer på formen $x^2 + px + q = 0$. Är talet
framför $x^2$ något annat än 1 dividerar vi först båda led med det.

::: exempel "Exempel 1 — Bestäm allt algebraiskt (Mellan)"
hjälpmedel: utan
**Vi har funktionen $f(x) = 3x^2 - 12x + 9$. Ange funktionens<br>a) nollställen&emsp;&emsp;b) symmetrilinje&emsp;&emsp;c) extrempunkt<br>d) extrempunktens karaktär&emsp;&emsp;e) största eller minsta värde**

::: handskrift
typ: algebraisktparabel
:::

::: textlosning
**a)** Vi sätter funktionsuttrycket lika med 0 och löser ekvationen:

$$
3x^2 - 12x + 9 = 0
$$

Vi dividerar båda led med 3, så att $x^2$ står ensamt:

$$
\frac{3x^2 - 12x + 9}{3} = \frac{0}{3}
$$

$$
x^2 - 4x + 3 = 0
$$

*pq*-formeln med $p = -4$ och $q = 3$ ger

$$
x = 2 \pm \sqrt{2^2 - 3} = 2 \pm \sqrt{1} = 2 \pm 1
$$

$$
x_1 = 2 - 1 = 1
$$

$$
x_2 = 2 + 1 = 3
$$

**Svar:** $x = 1$ och $x = 3$

**b)** Symmetrilinjen ligger mitt emellan nollställena. Vi beräknar
deras medelvärde:

$$
x_s = \frac{1 + 3}{2} = \frac{4}{2} = 2
$$

**Svar:** $x_s = 2$

**c)** Extrempunkten ligger på symmetrilinjen och har alltså samma
$x$-koordinat, det vill säga $x = 2$. Insättning av $x = 2$ i funktionen
$f(x) = 3x^2 - 12x + 9$ ger

$$
f(2) = 3 \cdot 2^2 - 12 \cdot 2 + 9 = 12 - 24 + 9 = -3
$$

Extrempunktens $y$-koordinat är alltså $-3$.

**Svar:** $(2, -3)$

**d)** Karaktären avgörs av andragradstermens tecken. Funktionen
$f(x) = 3x^2 - 12x + 9$ har den **positiva** andragradstermen $3x^2$, så
parabeln är en ”glad mun”. Den har en dal, och extrempunkten är därför
en minimipunkt.

**Svar:** Minimipunkt

**e)** Extrempunkten är en minimipunkt, så funktionen har ett **minsta
värde**. Det är minimipunktens $y$-koordinat. Minimipunkten är $(2, -3)$,
alltså är det minsta värdet $-3$.

**Svar:** Minsta värdet är $-3$
:::
:::

::: exempel "Exempel 2 — Symmetrilinje utan nollställen (Mellan)"
hjälpmedel: utan
**Bestäm symmetrilinjen till $f(x) = x^2 + 6x + 10$.**

::: handskrift
typ: symmetriutan
:::

::: textlosning
Vi sätter funktionsuttrycket lika med 0:

$$
x^2 + 6x + 10 = 0
$$

*pq*-formeln med $p = 6$ och $q = 10$ ger

$$
x = -3 \pm \sqrt{3^2 - 10} = -3 \pm \sqrt{-1}
$$

Talet under rottecknet är negativt, så ekvationen saknar reella lösningar.
Funktionen har alltså inga nollställen. Andragradstermen är positiv, så
hela grafen ligger ovanför $x$-axeln.

Symmetrilinjen är ändå talet framför rottecknet, som här är $-3$.

**Svar:** $x_s = -3$
:::
:::

::: sammanfattning "Sammanfattning"

::: sampunkt "Nollställen algebraiskt"
- Sätt **funktionsuttrycket lika med 0** och lös ekvationen.
- Lösningarna **är** nollställena.
- Är talet framför $x^2$ inte 1: dividera båda led med det innan du
  använder *pq*-formeln.
:::

::: sampunkt "Symmetrilinje"
- Ligger **mitt emellan nollställena**: $x_s = \dfrac{x_1 + x_2}{2}$.
- Är också **talet framför rottecknet** i *pq*-formeln:
  $x_s = -\dfrac{p}{2}$. Det gäller även när nollställen saknas.
:::

::: sampunkt "Extrempunkt"
- $x$-koordinaten är **symmetrilinjens** värde $x_s$.
- $y$-koordinaten är $f(x_s)$: sätt in $x_s$ i **funktionsuttrycket**.
- Svara med **båda** koordinaterna, till exempel $(2, -3)$.
:::

::: sampunkt "Karaktär och extremvärde"
- **Positiv** andragradsterm ger minimipunkt, **negativ** ger
  maximipunkt.
- Extrempunkten är en **punkt** med två koordinater. Det största eller
  minsta **värdet** är bara $y$-koordinaten.
:::
:::
