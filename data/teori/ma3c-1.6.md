---
id: ma3c-1.6
title: Gränsvärden
course: Matematik fortsättning nivå 1c
chapter: Rationella uttryck och gränsvärden
chapterNumber: 1
section: '1.6'
---

# Gränsvärden

Vad händer med uttrycket $\dfrac{1}{x}$ när $x$ blir större och större? Vi prövar
med några värden:

| $x$ | 10 | 100 | 1 000 | 10 000 |
| --- | --- | --- | --- | --- |
| $\dfrac{1}{x}$ | 0,1 | 0,01 | 0,001 | 0,0001 |

Värdet kommer närmare och närmare 0. Det blir aldrig exakt 0, men det kommer hur
nära 0 som helst, bara $x$ är tillräckligt stort. Det syns också i grafen:

::: figur
<svg viewBox="4 0 248 146" width="335" height="197" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="Grafen till y = 1/x för positiva x. Kurvan sjunker och kommer allt närmare x-axeln."><line x1="24" y1="122" x2="240" y2="122" stroke="#1f2530" stroke-width="1.4"/><polygon points="248,122 240,125.8 240,118.2" fill="#1f2530"/><line x1="30" y1="128" x2="30" y2="14" stroke="#1f2530" stroke-width="1.4"/><polygon points="30,6 33.8,14 26.2,14" fill="#1f2530"/><line x1="70" y1="119" x2="70" y2="125" stroke="#1f2530" stroke-width="1.1"/><text x="70" y="140" text-anchor="middle" font-size="14" fill="#1f2530">2</text><line x1="110" y1="119" x2="110" y2="125" stroke="#1f2530" stroke-width="1.1"/><text x="110" y="140" text-anchor="middle" font-size="14" fill="#1f2530">4</text><line x1="150" y1="119" x2="150" y2="125" stroke="#1f2530" stroke-width="1.1"/><text x="150" y="140" text-anchor="middle" font-size="14" fill="#1f2530">6</text><line x1="190" y1="119" x2="190" y2="125" stroke="#1f2530" stroke-width="1.1"/><text x="190" y="140" text-anchor="middle" font-size="14" fill="#1f2530">8</text><line x1="230" y1="119" x2="230" y2="125" stroke="#1f2530" stroke-width="1.1"/><text x="230" y="140" text-anchor="middle" font-size="14" fill="#1f2530">10</text><line x1="27" y1="72" x2="33" y2="72" stroke="#1f2530" stroke-width="1.1"/><text x="22" y="77" text-anchor="end" font-size="14" fill="#1f2530">1</text><line x1="27" y1="22" x2="33" y2="22" stroke="#1f2530" stroke-width="1.1"/><text x="22" y="27" text-anchor="end" font-size="14" fill="#1f2530">2</text><text x="242" y="113" text-anchor="middle" font-size="14" fill="#1f2530"><tspan font-style="italic">x</tspan></text><text x="40" y="16" text-anchor="start" font-size="14" fill="#1f2530"><tspan font-style="italic">y</tspan></text><polyline points="41.2,32.7 42.2,39.9 43.1,45.9 44.1,51.2 45.1,55.8 46.1,59.8 47,63.3 48,66.5 49,69.3 50,71.9 50.9,74.2 51.9,76.4 52.9,78.3 53.9,80.1 54.8,81.7 55.8,83.3 56.8,84.7 57.8,86 58.7,87.2 59.7,88.3 60.7,89.4 61.7,90.4 62.6,91.4 63.6,92.2 64.6,93.1 65.6,93.9 66.5,94.6 67.5,95.3 68.5,96 69.4,96.6 70.4,97.3 71.4,97.8 72.4,98.4 73.3,98.9 74.3,99.4 75.3,99.9 76.3,100.4 77.2,100.8 78.2,101.3 79.2,101.7 80.2,102.1 81.1,102.4 82.1,102.8 83.1,103.2 84.1,103.5 85,103.8 86,104.1 87,104.4 88,104.7 88.9,105 89.9,105.3 90.9,105.6 91.8,105.8 92.8,106.1 93.8,106.3 94.8,106.6 95.7,106.8 96.7,107 97.7,107.2 98.7,107.4 99.6,107.6 100.6,107.8 101.6,108 102.6,108.2 103.5,108.4 104.5,108.6 105.5,108.8 106.5,108.9 107.4,109.1 108.4,109.2 109.4,109.4 110.4,109.6 111.3,109.7 112.3,109.8 113.3,110 114.3,110.1 115.2,110.3 116.2,110.4 117.2,110.5 118.1,110.7 119.1,110.8 120.1,110.9 121.1,111 122,111.1 123,111.2 124,111.4 125,111.5 125.9,111.6 126.9,111.7 127.9,111.8 128.9,111.9 129.8,112 130.8,112.1 131.8,112.2 132.8,112.3 133.7,112.4 134.7,112.4 135.7,112.5 136.7,112.6 137.6,112.7 138.6,112.8 139.6,112.9 140.5,113 141.5,113 142.5,113.1 143.5,113.2 144.4,113.3 145.4,113.3 146.4,113.4 147.4,113.5 148.3,113.5 149.3,113.6 150.3,113.7 151.3,113.8 152.2,113.8 153.2,113.9 154.2,113.9 155.2,114 156.1,114.1 157.1,114.1 158.1,114.2 159.1,114.3 160,114.3 161,114.4 162,114.4 163,114.5 163.9,114.5 164.9,114.6 165.9,114.6 166.8,114.7 167.8,114.7 168.8,114.8 169.8,114.8 170.7,114.9 171.7,114.9 172.7,115 173.7,115 174.6,115.1 175.6,115.1 176.6,115.2 177.6,115.2 178.5,115.3 179.5,115.3 180.5,115.4 181.5,115.4 182.4,115.4 183.4,115.5 184.4,115.5 185.4,115.6 186.3,115.6 187.3,115.6 188.3,115.7 189.2,115.7 190.2,115.8 191.2,115.8 192.2,115.8 193.1,115.9 194.1,115.9 195.1,115.9 196.1,116 197,116 198,116 199,116.1 200,116.1 200.9,116.1 201.9,116.2 202.9,116.2 203.9,116.2 204.8,116.3 205.8,116.3 206.8,116.3 207.8,116.4 208.7,116.4 209.7,116.4 210.7,116.5 211.7,116.5 212.6,116.5 213.6,116.6 214.6,116.6 215.5,116.6 216.5,116.6 217.5,116.7 218.5,116.7 219.4,116.7 220.4,116.7 221.4,116.8 222.4,116.8 223.3,116.8 224.3,116.9 225.3,116.9 226.3,116.9 227.2,116.9 228.2,117 229.2,117 230.2,117 231.1,117 232.1,117.1 233.1,117.1 234.1,117.1 235,117.1 236,117.1" fill="none" stroke="#2563c9" stroke-width="2.2" stroke-linejoin="round"/><text x="98" y="58" text-anchor="start" font-size="14" fill="#2563c9"><tspan font-style="italic">y</tspan> =</text><text x="130" y="49" text-anchor="middle" font-size="14" fill="#2563c9">1</text><line x1="124" y1="53.5" x2="136" y2="53.5" stroke="#2563c9" stroke-width="1.2"/><text x="130" y="67" text-anchor="middle" font-size="14" fill="#2563c9"><tspan font-style="italic">x</tspan></text><text x="22" y="140" text-anchor="end" font-size="14" fill="#1f2530">0</text></svg>

Kurvan $y = \dfrac{1}{x}$ närmar sig $x$-axeln när $x$ växer.
:::

Det värde som ett uttryck närmar sig kallas uttryckets **gränsvärde**. När $x$ går mot
oändligheten har $\dfrac{1}{x}$ alltså gränsvärdet 0. Det skriver vi så här:

$$
\lim_{x \to \infty} \frac{1}{x} = 0
$$

Tecknet $\infty$ står för oändligheten. Beteckningen läses "limes då $x$ går mot
oändligheten av ett genom $x$ är lika med noll". Ordet *limes* är latin och betyder
gräns.

Variabeln kan också gå mot ett tal. Vi börjar med det.

## När variabeln går mot ett tal

::: tips "Bestäm gränsvärdet när variabeln går mot ett tal"
Pröva metoderna i den här ordningen:

1. **Sätt in värdet** som $x$ går mot. Det fungerar när uttrycket är definierat där.
2. **Faktorisera och förkorta** först, och sätt sedan in värdet.
3. **Gör två tabeller**, en där $x$ närmar sig talet underifrån och en där $x$ närmar
   sig det ovanifrån. Går uttrycket mot samma tal i båda är det gränsvärdet. Annars
   saknas gränsvärde.
:::

::: exempel "Exempel 1 — Sätt in värdet (Grund)"
hjälpmedel: utan
**Bestäm $\displaystyle\lim_{x \to 2} (x + 5)$.**

::: handskrift
typ: granssattain
:::

::: textlosning
Uttrycket $x + 5$ är definierat för alla $x$, så vi kan sätta in $x = 2$. Då tar vi
samtidigt bort beteckningen lim:

$$
\lim_{x \to 2} (x + 5) = 2 + 5 = 7
$$

**Svar:** 7
:::
:::

::: exempel "Exempel 2 — Uttrycket är inte definierat (Mellan)"
hjälpmedel: utan
**Bestäm $\displaystyle\lim_{x \to 1} \frac{x^2 - 1}{x - 1}$<br>a) med tabeller&emsp;&emsp;b) genom att förkorta.**

::: handskrift
typ: gransforkorta
:::

::: textlosning
Sätter vi in $x = 1$ får vi $\dfrac{0}{0}$. Uttrycket är alltså inte definierat för
$x = 1$, men det kan ändå ha ett gränsvärde.

**a)** Vi låter $x$ närma sig 1, först underifrån och sedan ovanifrån.

Underifrån:

| $x$ | $\dfrac{x^2 - 1}{x - 1}$ |
| --- | --- |
| 0,9 | 1,9 |
| 0,99 | 1,99 |
| 0,999 | 1,999 |

Ovanifrån:

| $x$ | $\dfrac{x^2 - 1}{x - 1}$ |
| --- | --- |
| 1,1 | 2,1 |
| 1,01 | 2,01 |
| 1,001 | 2,001 |

I båda tabellerna närmar sig uttrycket 2.

**Svar:** 2

**b)** Vi faktoriserar täljaren med konjugatregeln:

$$
\lim_{x \to 1} \frac{x^2 - 1}{x - 1} = \lim_{x \to 1} \frac{(x + 1)(x - 1)}{x - 1}
$$

Vi förkortar med $(x - 1)$:

$$
\lim_{x \to 1} \frac{(x + 1)(x - 1)}{x - 1} = \lim_{x \to 1} (x + 1)
$$

Uttrycket $x + 1$ är definierat för $x = 1$, så nu kan vi sätta in värdet:

$$
\lim_{x \to 1} (x + 1) = 1 + 1 = 2
$$

**Svar:** 2
:::
:::

Varför får vi förkorta med $(x - 1)$, när den faktorn är 0 för $x = 1$? Jo, gränsvärdet
handlar bara om vad som händer **nära** 1, inte i själva punkten. För alla andra $x$ än
1 är $\dfrac{x^2 - 1}{x - 1}$ lika med $x + 1$. Grafen är därför linjen $y = x + 1$ med
ett hål där $x = 1$:

::: figur
<svg viewBox="8 0 200 162" width="270" height="219" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="Linjen y = x + 1 med ett hål i punkten (1, 2). En pil går mot hålet längs linjen från vänster och en från höger."><line x1="12" y1="138" x2="188" y2="138" stroke="#1f2530" stroke-width="1.4"/><polygon points="196,138 188,141.8 188,134.2" fill="#1f2530"/><line x1="66" y1="150" x2="66" y2="14" stroke="#1f2530" stroke-width="1.4"/><polygon points="66,6 69.8,14 62.2,14" fill="#1f2530"/><text x="190" y="129" text-anchor="middle" font-size="14" fill="#1f2530"><tspan font-style="italic">x</tspan></text><text x="75" y="16" text-anchor="start" font-size="14" fill="#1f2530"><tspan font-style="italic">y</tspan></text><line x1="100" y1="138" x2="100" y2="75" stroke="#1f2530" stroke-width="1" stroke-dasharray="4 3"/><line x1="66" y1="70" x2="95" y2="70" stroke="#1f2530" stroke-width="1" stroke-dasharray="4 3"/><text x="100" y="155" text-anchor="middle" font-size="14" fill="#1f2530">1</text><text x="58" y="75" text-anchor="end" font-size="14" fill="#1f2530">2</text><line x1="20.099999999999994" y1="149.9" x2="96.6" y2="73.4" stroke="#2563c9" stroke-width="2.2"/><line x1="103.4" y1="66.6" x2="157.8" y2="12.199999999999989" stroke="#2563c9" stroke-width="2.2"/><circle cx="100" cy="70" r="4.4" fill="#ffffff" stroke="#2563c9" stroke-width="2"/><line x1="61.036038969321076" y1="92.23603896932107" x2="79.2" y2="74.1" stroke="#c8324a" stroke-width="2"/><polygon points="84.8,68.4 81.9,76.8 76.5,71.4" fill="#c8324a"/><line x1="140.66396103067893" y1="46.06396103067892" x2="122.5" y2="64.2" stroke="#c8324a" stroke-width="2"/><polygon points="116.9,69.9 119.8,61.5 125.2,66.9" fill="#c8324a"/><text x="139.7" y="88.7" text-anchor="start" font-size="14" fill="#2563c9"><tspan font-style="italic">y</tspan> = <tspan font-style="italic">x</tspan> + 1</text></svg>

Från båda hållen närmar sig $y$-värdet 2, fast punkten $(1, 2)$ inte finns med.
:::

::: exempel "Exempel 3 — Ett uttryck utan gränsvärde (Mellan)"
hjälpmedel: utan
**Bestäm $\displaystyle\lim_{x \to 3} \frac{x + 1}{x - 3}$ om gränsvärdet finns.**

::: handskrift
typ: granssaknas
:::

::: textlosning
Nämnaren är 0 när $x = 3$, så vi kan inte sätta in värdet. Täljaren och nämnaren har
ingen gemensam faktor, så vi kan inte heller förkorta. Då gör vi två tabeller.

Underifrån:

| $x$ | $\dfrac{x + 1}{x - 3}$ |
| --- | --- |
| 2,9 | −39 |
| 2,99 | −399 |
| 2,999 | −3 999 |

Ovanifrån:

| $x$ | $\dfrac{x + 1}{x - 3}$ |
| --- | --- |
| 3,1 | 41 |
| 3,01 | 401 |
| 3,001 | 4 001 |

Underifrån går uttrycket mot minus oändligheten, $-\infty$. Ovanifrån går det mot
oändligheten, $\infty$. Uttrycket närmar sig alltså inte något tal.

**Svar:** Gränsvärde saknas.
:::
:::

Så här ser grafen ut nära $x = 3$:

::: figur
<svg viewBox="8 0 226 102" width="307" height="138" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="Grafen till (x + 1)/(x − 3) nära den lodräta linjen x = 3. Till vänster går kurvan mot minus oändligheten och till höger mot oändligheten."><line x1="12" y1="50" x2="214" y2="50" stroke="#1f2530" stroke-width="1.4" stroke-linecap="butt"/><polygon points="222,50 214,53.6 214,46.4" fill="#1f2530"/><line x1="44" y1="98" x2="44" y2="10" stroke="#1f2530" stroke-width="1.4" stroke-linecap="butt"/><polygon points="44,2 47.6,10 40.4,10" fill="#1f2530"/><text x="220" y="65" text-anchor="middle" font-size="14" fill="#1f2530"><tspan font-style="italic">x</tspan></text><text x="38" y="11" text-anchor="end" font-size="14" fill="#1f2530"><tspan font-style="italic">y</tspan></text><line x1="116" y1="4" x2="116" y2="98" stroke="#1f2530" stroke-width="1.2" stroke-dasharray="4 3"/><polyline points="20,50 20.5,50 21,50.1 21.5,50.1 22.1,50.2 22.6,50.2 23.1,50.2 23.6,50.3 24.1,50.3 24.6,50.4 25.1,50.4 25.7,50.4 26.2,50.5 26.7,50.5 27.2,50.6 27.7,50.6 28.2,50.7 28.7,50.7 29.3,50.7 29.8,50.8 30.3,50.8 30.8,50.9 31.3,50.9 31.8,51 32.3,51 32.9,51.1 33.4,51.1 33.9,51.2 34.4,51.2 34.9,51.3 35.4,51.3 35.9,51.4 36.5,51.4 37,51.5 37.5,51.6 38,51.6 38.5,51.7 39,51.7 39.5,51.8 40.1,51.8 40.6,51.9 41.1,52 41.6,52 42.1,52.1 42.6,52.2 43.1,52.2 43.7,52.3 44.2,52.4 44.7,52.4 45.2,52.5 45.7,52.6 46.2,52.6 46.7,52.7 47.3,52.8 47.8,52.8 48.3,52.9 48.8,53 49.3,53.1 49.8,53.2 50.3,53.2 50.9,53.3 51.4,53.4 51.9,53.5 52.4,53.6 52.9,53.7 53.4,53.7 53.9,53.8 54.5,53.9 55,54 55.5,54.1 56,54.2 56.5,54.3 57,54.4 57.5,54.5 58.1,54.6 58.6,54.7 59.1,54.8 59.6,54.9 60.1,55 60.6,55.1 61.1,55.3 61.7,55.4 62.2,55.5 62.7,55.6 63.2,55.7 63.7,55.9 64.2,56 64.7,56.1 65.3,56.2 65.8,56.4 66.3,56.5 66.8,56.7 67.3,56.8 67.8,57 68.3,57.1 68.9,57.3 69.4,57.4 69.9,57.6 70.4,57.7 70.9,57.9 71.4,58.1 71.9,58.3 72.5,58.4 73,58.6 73.5,58.8 74,59 74.5,59.2 75,59.4 75.5,59.6 76.1,59.8 76.6,60 77.1,60.3 77.6,60.5 78.1,60.7 78.6,61 79.1,61.2 79.7,61.5 80.2,61.8 80.7,62 81.2,62.3 81.7,62.6 82.2,62.9 82.7,63.2 83.3,63.5 83.8,63.9 84.3,64.2 84.8,64.5 85.3,64.9 85.8,65.3 86.3,65.7 86.9,66.1 87.4,66.5 87.9,66.9 88.4,67.3 88.9,67.8 89.4,68.3 89.9,68.8 90.5,69.3 91,69.8 91.5,70.4 92,71 92.5,71.6 93,72.3 93.5,72.9 94.1,73.6 94.6,74.4 95.1,75.1 95.6,75.9 96.1,76.8 96.6,77.7 97.1,78.6 97.7,79.6 98.2,80.7 98.7,81.8 99.2,83 99.7,84.3 100.2,85.6 100.7,87 101.3,88.6 101.8,90.2 102.3,92" fill="none" stroke="#2563c9" stroke-width="2" stroke-linejoin="round"/><polyline points="133.5,4.5 133.9,5.6 134.4,6.6 134.9,7.5 135.4,8.4 135.9,9.2 136.4,10.1 136.9,10.8 137.4,11.6 137.9,12.3 138.4,13 138.9,13.6 139.3,14.2 139.8,14.8 140.3,15.4 140.8,15.9 141.3,16.4 141.8,17 142.3,17.4 142.8,17.9 143.3,18.4 143.8,18.8 144.3,19.2 144.7,19.6 145.2,20 145.7,20.4 146.2,20.8 146.7,21.1 147.2,21.5 147.7,21.8 148.2,22.1 148.7,22.4 149.2,22.7 149.7,23 150.1,23.3 150.6,23.6 151.1,23.9 151.6,24.1 152.1,24.4 152.6,24.6 153.1,24.9 153.6,25.1 154.1,25.3 154.6,25.6 155.1,25.8 155.5,26 156,26.2 156.5,26.4 157,26.6 157.5,26.8 158,27 158.5,27.2 159,27.4 159.5,27.5 160,27.7 160.5,27.9 160.9,28 161.4,28.2 161.9,28.4 162.4,28.5 162.9,28.7 163.4,28.8 163.9,29 164.4,29.1 164.9,29.3 165.4,29.4 165.9,29.5 166.3,29.7 166.8,29.8 167.3,29.9 167.8,30 168.3,30.2 168.8,30.3 169.3,30.4 169.8,30.5 170.3,30.6 170.8,30.7 171.3,30.8 171.7,30.9 172.2,31.1 172.7,31.2 173.2,31.3 173.7,31.4 174.2,31.5 174.7,31.6 175.2,31.6 175.7,31.7 176.2,31.8 176.7,31.9 177.1,32 177.6,32.1 178.1,32.2 178.6,32.3 179.1,32.4 179.6,32.4 180.1,32.5 180.6,32.6 181.1,32.7 181.6,32.8 182.1,32.8 182.5,32.9 183,33 183.5,33 184,33.1 184.5,33.2 185,33.3 185.5,33.3 186,33.4 186.5,33.5 187,33.5 187.5,33.6 187.9,33.7 188.4,33.7 188.9,33.8 189.4,33.8 189.9,33.9 190.4,34 190.9,34 191.4,34.1 191.9,34.1 192.4,34.2 192.9,34.3 193.3,34.3 193.8,34.4 194.3,34.4 194.8,34.5 195.3,34.5 195.8,34.6 196.3,34.6 196.8,34.7 197.3,34.7 197.8,34.8 198.3,34.8 198.7,34.9 199.2,34.9 199.7,35 200.2,35 200.7,35.1 201.2,35.1 201.7,35.2 202.2,35.2 202.7,35.2 203.2,35.3 203.7,35.3 204.1,35.4 204.6,35.4 205.1,35.5 205.6,35.5 206.1,35.5 206.6,35.6 207.1,35.6 207.6,35.7 208.1,35.7 208.6,35.7 209.1,35.8 209.5,35.8 210,35.9 210.5,35.9 211,35.9 211.5,36 212,36" fill="none" stroke="#2563c9" stroke-width="2" stroke-linejoin="round"/><text x="122" y="94" text-anchor="start" font-size="14" fill="#1f2530"><tspan font-style="italic">x</tspan> = 3</text><text x="148" y="18" text-anchor="start" font-size="14" fill="#2563c9">∞</text><text x="94" y="94" text-anchor="end" font-size="14" fill="#2563c9">−∞</text></svg>

Kurvan försvinner nedåt till vänster om $x = 3$ och uppåt till höger om $x = 3$.
:::

Jämför med exempel 2. Får vi $\dfrac{0}{0}$ vid insättningen kan det finnas ett
gränsvärde, och då försöker vi förkorta. Blir bara nämnaren 0 finns det inget
gränsvärde.

## När variabeln går mot oändligheten

Skrivsättet $x \to \infty$ betyder att $x$ blir hur stort som helst, och
$x \to -\infty$ betyder att $x$ är negativt och går mot minus oändligheten. Vi kan
inte sätta in $\infty$ i uttrycket, eftersom $\infty$ inte är något tal. I stället
undersöker vi vad som händer med täljaren och nämnaren.

::: tips "Bestäm gränsvärdet när variabeln går mot oändligheten"
- **Bara nämnaren** går mot oändligheten: kvoten går mot 0.
- **Bara täljaren** går mot oändligheten: kvoten växer utan gräns, så gränsvärde
  saknas.
- **Både täljaren och nämnaren** går mot oändligheten: dividera varje term i täljaren
  och nämnaren med den högsta potensen av $x$ i nämnaren.
:::

Den första regeln känner vi igen från $\dfrac{1}{x}$: delar vi ett bestämt tal med ett
tal som växer utan gräns blir kvoten hur nära 0 som helst. Den andra regeln gäller till
exempel för $\dfrac{x}{4}$, som blir hur stort som helst. Det brukar skrivas
$\displaystyle\lim_{x \to \infty} \frac{x}{4} = \infty$, fast $\infty$ inte är något tal.

::: exempel "Exempel 4 — Bara nämnaren växer (Grund)"
hjälpmedel: utan
**Bestäm $\displaystyle\lim_{x \to \infty} \frac{5}{x}$.**

::: handskrift
typ: gransoandlig
:::

::: textlosning
Täljaren är hela tiden 5, medan nämnaren går mot oändligheten. Då går kvoten mot 0:

$$
\lim_{x \to \infty} \frac{5}{x} = 0
$$

**Svar:** 0
:::
:::

::: exempel "Exempel 5 — Både täljaren och nämnaren växer (Mellan)"
hjälpmedel: utan
**Bestäm $\displaystyle\lim_{x \to \infty} \frac{3x + 2}{x - 1}$.**

::: handskrift
typ: gransbadaoandliga
:::

::: textlosning
Både täljaren och nämnaren går mot oändligheten. Den högsta potensen av $x$ i nämnaren
är $x$. Vi dividerar därför varje term i täljaren och nämnaren med $x$. Det är en
förkortning, så värdet ändras inte:

$$
\lim_{x \to \infty} \frac{3x + 2}{x - 1} = \lim_{x \to \infty} \dfrac{\;\dfrac{3x}{x} + \dfrac{2}{x}\rule[-1em]{0pt}{1em}\;}{\;\dfrac{x}{x} - \dfrac{1}{x}\rule{0pt}{1.7em}\;}
$$

Vi förkortar $\dfrac{3x}{x}$ till 3 och $\dfrac{x}{x}$ till 1. Uttrycket är alltså

$$
\lim_{x \to \infty} \dfrac{\;3 + \dfrac{2}{x}\rule[-1em]{0pt}{1em}\;}{\;1 - \dfrac{1}{x}\rule{0pt}{1.7em}\;}
$$

När $x$ går mot oändligheten går både $\dfrac{2}{x}$ och $\dfrac{1}{x}$ mot 0.
Gränsvärdet är därför

$$
\frac{3 + 0}{1 - 0} = 3
$$

Kontroll med ett stort tal: $x = 1\,001$ ger $\dfrac{3 \cdot 1\,001 + 2}{1\,000} = 3{,}005$,
som är nära 3.

**Svar:** 3
:::
:::

Svaret 3 är kvoten mellan koefficienterna i $3x$ och $x$. När $x$ är mycket stort spelar
konstanttermerna 2 och $-1$ nästan ingen roll jämfört med $x$-termerna.

::: sammanfattning "Sammanfattning"

::: sampunkt "Gränsvärde"
- **Gränsvärde:** det värde som ett uttryck närmar sig.
- $\displaystyle\lim_{x \to a} f(x)$ läses "limes då $x$ går mot $a$ av $f(x)$".
- Uttrycket behöver inte vara definierat för $x = a$.
:::

::: sampunkt "Variabeln går mot ett tal"
1. Sätt in värdet.
2. Ger det $\dfrac{0}{0}$: faktorisera, förkorta och sätt in.
3. Annars: gör tabeller underifrån och ovanifrån.
:::

::: sampunkt "Gränsvärde saknas"
- Uttrycket går mot olika värden underifrån och ovanifrån, eller växer utan gräns.
- $\dfrac{x + 1}{x - 3}$ saknar gränsvärde när $x$ går mot 3:

::: figur
<svg viewBox="8 0 226 102" width="307" height="138" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="Grafen till (x + 1)/(x − 3) nära den lodräta linjen x = 3. Till vänster går kurvan mot minus oändligheten och till höger mot oändligheten."><line x1="12" y1="50" x2="214" y2="50" stroke="#1f2530" stroke-width="1.4" stroke-linecap="butt"/><polygon points="222,50 214,53.6 214,46.4" fill="#1f2530"/><line x1="44" y1="98" x2="44" y2="10" stroke="#1f2530" stroke-width="1.4" stroke-linecap="butt"/><polygon points="44,2 47.6,10 40.4,10" fill="#1f2530"/><text x="220" y="65" text-anchor="middle" font-size="14" fill="#1f2530"><tspan font-style="italic">x</tspan></text><text x="38" y="11" text-anchor="end" font-size="14" fill="#1f2530"><tspan font-style="italic">y</tspan></text><line x1="116" y1="4" x2="116" y2="98" stroke="#1f2530" stroke-width="1.2" stroke-dasharray="4 3"/><polyline points="20,50 20.5,50 21,50.1 21.5,50.1 22.1,50.2 22.6,50.2 23.1,50.2 23.6,50.3 24.1,50.3 24.6,50.4 25.1,50.4 25.7,50.4 26.2,50.5 26.7,50.5 27.2,50.6 27.7,50.6 28.2,50.7 28.7,50.7 29.3,50.7 29.8,50.8 30.3,50.8 30.8,50.9 31.3,50.9 31.8,51 32.3,51 32.9,51.1 33.4,51.1 33.9,51.2 34.4,51.2 34.9,51.3 35.4,51.3 35.9,51.4 36.5,51.4 37,51.5 37.5,51.6 38,51.6 38.5,51.7 39,51.7 39.5,51.8 40.1,51.8 40.6,51.9 41.1,52 41.6,52 42.1,52.1 42.6,52.2 43.1,52.2 43.7,52.3 44.2,52.4 44.7,52.4 45.2,52.5 45.7,52.6 46.2,52.6 46.7,52.7 47.3,52.8 47.8,52.8 48.3,52.9 48.8,53 49.3,53.1 49.8,53.2 50.3,53.2 50.9,53.3 51.4,53.4 51.9,53.5 52.4,53.6 52.9,53.7 53.4,53.7 53.9,53.8 54.5,53.9 55,54 55.5,54.1 56,54.2 56.5,54.3 57,54.4 57.5,54.5 58.1,54.6 58.6,54.7 59.1,54.8 59.6,54.9 60.1,55 60.6,55.1 61.1,55.3 61.7,55.4 62.2,55.5 62.7,55.6 63.2,55.7 63.7,55.9 64.2,56 64.7,56.1 65.3,56.2 65.8,56.4 66.3,56.5 66.8,56.7 67.3,56.8 67.8,57 68.3,57.1 68.9,57.3 69.4,57.4 69.9,57.6 70.4,57.7 70.9,57.9 71.4,58.1 71.9,58.3 72.5,58.4 73,58.6 73.5,58.8 74,59 74.5,59.2 75,59.4 75.5,59.6 76.1,59.8 76.6,60 77.1,60.3 77.6,60.5 78.1,60.7 78.6,61 79.1,61.2 79.7,61.5 80.2,61.8 80.7,62 81.2,62.3 81.7,62.6 82.2,62.9 82.7,63.2 83.3,63.5 83.8,63.9 84.3,64.2 84.8,64.5 85.3,64.9 85.8,65.3 86.3,65.7 86.9,66.1 87.4,66.5 87.9,66.9 88.4,67.3 88.9,67.8 89.4,68.3 89.9,68.8 90.5,69.3 91,69.8 91.5,70.4 92,71 92.5,71.6 93,72.3 93.5,72.9 94.1,73.6 94.6,74.4 95.1,75.1 95.6,75.9 96.1,76.8 96.6,77.7 97.1,78.6 97.7,79.6 98.2,80.7 98.7,81.8 99.2,83 99.7,84.3 100.2,85.6 100.7,87 101.3,88.6 101.8,90.2 102.3,92" fill="none" stroke="#2563c9" stroke-width="2" stroke-linejoin="round"/><polyline points="133.5,4.5 133.9,5.6 134.4,6.6 134.9,7.5 135.4,8.4 135.9,9.2 136.4,10.1 136.9,10.8 137.4,11.6 137.9,12.3 138.4,13 138.9,13.6 139.3,14.2 139.8,14.8 140.3,15.4 140.8,15.9 141.3,16.4 141.8,17 142.3,17.4 142.8,17.9 143.3,18.4 143.8,18.8 144.3,19.2 144.7,19.6 145.2,20 145.7,20.4 146.2,20.8 146.7,21.1 147.2,21.5 147.7,21.8 148.2,22.1 148.7,22.4 149.2,22.7 149.7,23 150.1,23.3 150.6,23.6 151.1,23.9 151.6,24.1 152.1,24.4 152.6,24.6 153.1,24.9 153.6,25.1 154.1,25.3 154.6,25.6 155.1,25.8 155.5,26 156,26.2 156.5,26.4 157,26.6 157.5,26.8 158,27 158.5,27.2 159,27.4 159.5,27.5 160,27.7 160.5,27.9 160.9,28 161.4,28.2 161.9,28.4 162.4,28.5 162.9,28.7 163.4,28.8 163.9,29 164.4,29.1 164.9,29.3 165.4,29.4 165.9,29.5 166.3,29.7 166.8,29.8 167.3,29.9 167.8,30 168.3,30.2 168.8,30.3 169.3,30.4 169.8,30.5 170.3,30.6 170.8,30.7 171.3,30.8 171.7,30.9 172.2,31.1 172.7,31.2 173.2,31.3 173.7,31.4 174.2,31.5 174.7,31.6 175.2,31.6 175.7,31.7 176.2,31.8 176.7,31.9 177.1,32 177.6,32.1 178.1,32.2 178.6,32.3 179.1,32.4 179.6,32.4 180.1,32.5 180.6,32.6 181.1,32.7 181.6,32.8 182.1,32.8 182.5,32.9 183,33 183.5,33 184,33.1 184.5,33.2 185,33.3 185.5,33.3 186,33.4 186.5,33.5 187,33.5 187.5,33.6 187.9,33.7 188.4,33.7 188.9,33.8 189.4,33.8 189.9,33.9 190.4,34 190.9,34 191.4,34.1 191.9,34.1 192.4,34.2 192.9,34.3 193.3,34.3 193.8,34.4 194.3,34.4 194.8,34.5 195.3,34.5 195.8,34.6 196.3,34.6 196.8,34.7 197.3,34.7 197.8,34.8 198.3,34.8 198.7,34.9 199.2,34.9 199.7,35 200.2,35 200.7,35.1 201.2,35.1 201.7,35.2 202.2,35.2 202.7,35.2 203.2,35.3 203.7,35.3 204.1,35.4 204.6,35.4 205.1,35.5 205.6,35.5 206.1,35.5 206.6,35.6 207.1,35.6 207.6,35.7 208.1,35.7 208.6,35.7 209.1,35.8 209.5,35.8 210,35.9 210.5,35.9 211,35.9 211.5,36 212,36" fill="none" stroke="#2563c9" stroke-width="2" stroke-linejoin="round"/><text x="122" y="94" text-anchor="start" font-size="14" fill="#1f2530"><tspan font-style="italic">x</tspan> = 3</text><text x="148" y="18" text-anchor="start" font-size="14" fill="#2563c9">∞</text><text x="94" y="94" text-anchor="end" font-size="14" fill="#2563c9">−∞</text></svg>
:::
:::

::: sampunkt "Variabeln går mot oändligheten"
- **Bara nämnaren** växer: kvoten går mot 0.
- **Bara täljaren** växer: gränsvärde saknas.
- **Båda** växer: dividera varje term med den högsta potensen av $x$ i nämnaren.
- $\displaystyle\lim_{x \to \infty} \frac{3x + 2}{x - 1} = 3$, eftersom $\dfrac{2}{x}$ och $\dfrac{1}{x}$ går mot 0.
:::

:::
