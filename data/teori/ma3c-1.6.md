---
id: ma3c-1.6
title: Gränsvärden
course: Matematik fortsättning nivå 1c
chapter: Rationella uttryck och gränsvärden
chapterNumber: 1
section: '1.6'
---

# Gränsvärden

::: härledning "Introduktion — gränsvärde"
Vi undersöker värdet hos uttrycket $\dfrac{1}{x}$ när $x$ blir större och
större.

$$
\frac{1}{10} = 0{,}1 \qquad \frac{1}{100} = 0{,}01 \qquad
\frac{1}{1000} = 0{,}001 \qquad \frac{1}{10\,000} = 0{,}0001
$$

Vi ser att när $x$ ökar, kommer värdet av $\dfrac{1}{x}$ närmare och närmare
0. Talet 0 är den gräns som värdet går mot — men det når aldrig fram dit.
Vi säger att **gränsvärdet är 0**.
:::

Ett värde som ett uttryck närmar sig kallas **gränsvärde**. I exemplet ovan
gäller alltså att gränsvärdet när $x$ går mot oändligheten ($\infty$) för
$\dfrac{1}{x}$ är lika med 0. Detta skrivs

$$
\lim_{x \to \infty} \frac{1}{x} = 0
$$

Beteckningen $\lim_{x \to \infty}$ utläses "limes då $x$ går mot
oändligheten" eller "gränsvärdet då $x$ går mot oändligheten" (ordet kommer
av det latinska *limes*, som betyder just "gräns" — jämför med engelskans
*limit*).

Gränsvärden kan bestämmas med olika metoder beroende på hur uttrycket ser ut
och på om variabeln går mot ett tal eller mot en oändlighet.

## Gränsvärde då variabeln går mot ett tal

::: tips "Bestämma gränsvärde då variabeln går mot ett tal"
1. **Metod 1:** Sätt in det värde som $x$ går mot direkt och beräkna.
2. **Metod 2:** Faktorisera och förkorta uttrycket, och sätt sedan in
   värdet som $x$ går mot.
3. **Metod 3:** Gör två tabeller och närma dig värdet som $x$ går mot
   underifrån ("från vänster") respektive ovanifrån ("från höger"). Går de
   mot samma gränsvärde är det uttryckets gränsvärde. Går de mot olika
   värden saknas gränsvärde.

Metoderna är sorterade efter hur effektiva de är. Fungerar inte metod 1, gå
vidare till metod 2. Fungerar inte metod 2, gå vidare till metod 3.
:::

::: exempel "Exempel 1 — Sätta in värdet direkt (Grund)"
hjälpmedel: utan
**Bestäm $\displaystyle\lim_{x \to 2} (x + 5)$.**

::: handskrift
typ: granssattain
:::

::: textlosning
Uttrycket $x + 5$ är definierat för alla $x$, så metod 1 fungerar: vi sätter
in $x = 2$ direkt (samtidigt som limes-beteckningen tas bort) och beräknar.

$$
\lim_{x \to 2} (x + 5) = 2 + 5 = 7
$$

**Svar:** $7$
:::
:::

::: exempel "Exempel 2 — Förkorta uttrycket (Mellan)"
hjälpmedel: utan
**Bestäm $\displaystyle\lim_{x \to 1} \frac{x^2 - 1}{x - 1}$ a) med tabeller
b) genom att förkorta uttrycket.**

::: handskrift
typ: gransforkorta
:::

::: textlosning
Metod 1 fungerar inte: sätter vi in $x = 1$ får vi $\dfrac{0}{0}$, och
uttrycket är inte definierat där.

**a)** Vi gör två tabeller och närmar oss värdet 1 underifrån respektive
ovanifrån.

| Underifrån $x$ | $\dfrac{x^2 - 1}{x - 1}$ | Ovanifrån $x$ | $\dfrac{x^2 - 1}{x - 1}$ |
| --- | --- | --- | --- |
| 0,9 | 1,9 | 1,1 | 2,1 |
| 0,99 | 1,99 | 1,01 | 2,01 |
| 0,999 | 1,999 | 1,001 | 2,001 |

Både underifrån och ovanifrån närmar sig uttrycket värdet 2 när $x$ går mot
1, så

$$
\lim_{x \to 1} \frac{x^2 - 1}{x - 1} = 2
$$

**b)** Vi faktoriserar täljaren med konjugatregeln och förkortar bort den
gemensamma faktorn $(x - 1)$.

$$
\lim_{x \to 1} \frac{x^2 - 1}{x - 1} = \lim_{x \to 1} \frac{(x + 1)(x - 1)}{x - 1} = \lim_{x \to 1} (x + 1)
$$

Nu är uttrycket definierat vid $x = 1$, så vi sätter in värdet (samtidigt
som limes-beteckningen tas bort) och beräknar.

$$
\lim_{x \to 1} (x + 1) = 1 + 1 = 2
$$

**Svar:** $2$
:::
:::

::: exempel "Exempel 3 — Gränsvärde saknas (Mellan)"
hjälpmedel: utan
**Bestäm $\displaystyle\lim_{x \to 3} \frac{x + 1}{x - 3}$.**

::: handskrift
typ: granssaknas
:::

::: textlosning
Metod 1 fungerar inte eftersom nämnaren blir 0 vid $x = 3$. Vi kan inte
heller förkorta uttrycket enligt metod 2 — varken täljaren eller nämnaren
går att faktorisera. Då återstår metod 3: två tabeller där $x$ närmar sig 3
underifrån respektive ovanifrån.

| Underifrån $x$ | $\dfrac{x + 1}{x - 3}$ | Ovanifrån $x$ | $\dfrac{x + 1}{x - 3}$ |
| --- | --- | --- | --- |
| 2,9 | −39 | 3,1 | 41 |
| 2,99 | −399 | 3,01 | 401 |
| 2,999 | −3999 | 3,001 | 4001 |

Underifrån växer uttrycket mot $-\infty$, medan det ovanifrån växer mot
$+\infty$. Eftersom vi får **olika** gränsvärden underifrån och ovanifrån
saknas gränsvärde.

**Svar:** Gränsvärde saknas.
:::
:::

## Gränsvärde då variabeln går mot en oändlighet

Går enbart täljaren i ett uttryck mot en oändlighet är täljaren alltid
oändligt mycket större än nämnaren, hur stor nämnaren än är — gränsvärdet
blir då en oändlighet. Går i stället enbart nämnaren mot en oändlighet blir
nämnaren oändligt mycket större än täljaren, och kvoten går mot 0. Går
**både** täljaren och nämnaren mot en oändlighet måste uttrycket först
förenklas: konstanttermer kan strykas eftersom de försvinner i jämförelse
med en oändlighet (att hälla en tesked vatten i havet gör fortfarande havet
"oändligt" mycket större). Därefter kan uttrycket förkortas och
gränsvärdet bestämmas.

::: tips "Bestämma gränsvärde då variabeln går mot en oändlighet"
Om en variabel $x$ går mot

- den positiva oändligheten skrivs det $x \to \infty$ eller $x \to +\infty$
- den negativa oändligheten skrivs det $x \to -\infty$

Ett uttryck med en oändlighet

- enbart i täljaren ger en oändlighet som gränsvärde
- enbart i nämnaren ger 0 som gränsvärde
- i både täljaren och nämnaren förenklas genom att konstanttermer stryks.
  Därefter görs en förkortning och gränsvärdet kan bestämmas.
:::

::: exempel "Exempel 4 — Oändlighet i nämnaren (Grund)"
hjälpmedel: utan
**Bestäm $\displaystyle\lim_{x \to \infty} \frac{5}{x}$.**

::: handskrift
typ: gransoandlig
:::

::: textlosning
Vi har ett gränsvärde med en oändlighet enbart i nämnaren. Gränsvärdet blir
då 0.

**Svar:** $0$
:::
:::

::: exempel "Exempel 5 — Oändlighet i både täljare och nämnare (Mellan)"
hjälpmedel: utan
**Bestäm $\displaystyle\lim_{x \to \infty} \frac{3x + 2}{x - 1}$.**

::: handskrift
typ: gransbadaoandliga
:::

::: textlosning
Vi har ett gränsvärde med oändligheter i både täljaren och nämnaren. Vi
stryker konstanttermerna, förkortar och beräknar.

$$
\lim_{x \to \infty} \frac{3x + 2}{x - 1} = \lim_{x \to \infty} \frac{3x}{x} = \lim_{x \to \infty} 3 = 3
$$

**Svar:** $3$
:::
:::

::: sammanfattning "Sammanfattning"

::: sampunkt "Gränsvärde"
- Ett **gränsvärde** är det värde ett uttryck närmar sig, utan att nödvändigtvis nå det.
- Skrivs $\lim_{x \to a} f(x)$ och utläses "limes då $x$ går mot $a$".
- $\lim_{x \to \infty} \dfrac{1}{x} = 0$, eftersom $\dfrac{1}{x}$ blir hur litet som helst.
:::

::: sampunkt "Variabeln går mot ett tal"
1. Sätt in värdet direkt och beräkna.
2. Fungerar det inte: faktorisera, förkorta och sätt sedan in värdet.
3. Fungerar inte heller det: gör två tabeller och närma dig värdet underifrån och ovanifrån.
- Metoderna prövas i denna ordning. Ta bort limes-beteckningen i samma steg som värdet sätts in.
:::

::: sampunkt "När gränsvärde saknas"
- Ger tabellerna **olika** värden underifrån och ovanifrån saknas gränsvärde.
- $\dfrac{x + 1}{x - 3}$ går mot $-\infty$ underifrån och mot $+\infty$ ovanifrån vid $x = 3$, alltså saknas gränsvärde.
- Formen $\dfrac{0}{0}$ betyder inte att gränsvärdet saknas, bara att metod 1 inte duger.

::: figur
<svg viewBox="8 0 226 102" width="307" height="138" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="Grafen till (x + 1)/(x - 3) nara den lodrata asymptoten x = 3. Till vanster gar kurvan mot minus oandligheten, till hoger mot plus oandligheten."><line x1="12" y1="50" x2="214" y2="50" stroke="#1f2530" stroke-width="1.4" stroke-linecap="butt"/><polygon points="222,50 214,53.6 214,46.4" fill="#1f2530"/><line x1="44" y1="98" x2="44" y2="10" stroke="#1f2530" stroke-width="1.4" stroke-linecap="butt"/><polygon points="44,2 47.6,10 40.4,10" fill="#1f2530"/><text x="220" y="65" text-anchor="middle" font-size="14" fill="#1f2530"><tspan font-style="italic">x</tspan></text><text x="38" y="11" text-anchor="end" font-size="14" fill="#1f2530"><tspan font-style="italic">y</tspan></text><line x1="116" y1="4" x2="116" y2="98" stroke="#1f2530" stroke-width="1.2" stroke-dasharray="4 3"/><polyline points="20,50 20.5,50 21,50.1 21.5,50.1 22.1,50.2 22.6,50.2 23.1,50.2 23.6,50.3 24.1,50.3 24.6,50.4 25.1,50.4 25.7,50.4 26.2,50.5 26.7,50.5 27.2,50.6 27.7,50.6 28.2,50.7 28.7,50.7 29.3,50.7 29.8,50.8 30.3,50.8 30.8,50.9 31.3,50.9 31.8,51 32.3,51 32.9,51.1 33.4,51.1 33.9,51.2 34.4,51.2 34.9,51.3 35.4,51.3 35.9,51.4 36.5,51.4 37,51.5 37.5,51.6 38,51.6 38.5,51.7 39,51.7 39.5,51.8 40.1,51.8 40.6,51.9 41.1,52 41.6,52 42.1,52.1 42.6,52.2 43.1,52.2 43.7,52.3 44.2,52.4 44.7,52.4 45.2,52.5 45.7,52.6 46.2,52.6 46.7,52.7 47.3,52.8 47.8,52.8 48.3,52.9 48.8,53 49.3,53.1 49.8,53.2 50.3,53.2 50.9,53.3 51.4,53.4 51.9,53.5 52.4,53.6 52.9,53.7 53.4,53.7 53.9,53.8 54.5,53.9 55,54 55.5,54.1 56,54.2 56.5,54.3 57,54.4 57.5,54.5 58.1,54.6 58.6,54.7 59.1,54.8 59.6,54.9 60.1,55 60.6,55.1 61.1,55.3 61.7,55.4 62.2,55.5 62.7,55.6 63.2,55.7 63.7,55.9 64.2,56 64.7,56.1 65.3,56.2 65.8,56.4 66.3,56.5 66.8,56.7 67.3,56.8 67.8,57 68.3,57.1 68.9,57.3 69.4,57.4 69.9,57.6 70.4,57.7 70.9,57.9 71.4,58.1 71.9,58.3 72.5,58.4 73,58.6 73.5,58.8 74,59 74.5,59.2 75,59.4 75.5,59.6 76.1,59.8 76.6,60 77.1,60.3 77.6,60.5 78.1,60.7 78.6,61 79.1,61.2 79.7,61.5 80.2,61.8 80.7,62 81.2,62.3 81.7,62.6 82.2,62.9 82.7,63.2 83.3,63.5 83.8,63.9 84.3,64.2 84.8,64.5 85.3,64.9 85.8,65.3 86.3,65.7 86.9,66.1 87.4,66.5 87.9,66.9 88.4,67.3 88.9,67.8 89.4,68.3 89.9,68.8 90.5,69.3 91,69.8 91.5,70.4 92,71 92.5,71.6 93,72.3 93.5,72.9 94.1,73.6 94.6,74.4 95.1,75.1 95.6,75.9 96.1,76.8 96.6,77.7 97.1,78.6 97.7,79.6 98.2,80.7 98.7,81.8 99.2,83 99.7,84.3 100.2,85.6 100.7,87 101.3,88.6 101.8,90.2 102.3,92" fill="none" stroke="#2563c9" stroke-width="2" stroke-linejoin="round"/><polyline points="133.5,4.5 133.9,5.6 134.4,6.6 134.9,7.5 135.4,8.4 135.9,9.2 136.4,10.1 136.9,10.8 137.4,11.6 137.9,12.3 138.4,13 138.9,13.6 139.3,14.2 139.8,14.8 140.3,15.4 140.8,15.9 141.3,16.4 141.8,17 142.3,17.4 142.8,17.9 143.3,18.4 143.8,18.8 144.3,19.2 144.7,19.6 145.2,20 145.7,20.4 146.2,20.8 146.7,21.1 147.2,21.5 147.7,21.8 148.2,22.1 148.7,22.4 149.2,22.7 149.7,23 150.1,23.3 150.6,23.6 151.1,23.9 151.6,24.1 152.1,24.4 152.6,24.6 153.1,24.9 153.6,25.1 154.1,25.3 154.6,25.6 155.1,25.8 155.5,26 156,26.2 156.5,26.4 157,26.6 157.5,26.8 158,27 158.5,27.2 159,27.4 159.5,27.5 160,27.7 160.5,27.9 160.9,28 161.4,28.2 161.9,28.4 162.4,28.5 162.9,28.7 163.4,28.8 163.9,29 164.4,29.1 164.9,29.3 165.4,29.4 165.9,29.5 166.3,29.7 166.8,29.8 167.3,29.9 167.8,30 168.3,30.2 168.8,30.3 169.3,30.4 169.8,30.5 170.3,30.6 170.8,30.7 171.3,30.8 171.7,30.9 172.2,31.1 172.7,31.2 173.2,31.3 173.7,31.4 174.2,31.5 174.7,31.6 175.2,31.6 175.7,31.7 176.2,31.8 176.7,31.9 177.1,32 177.6,32.1 178.1,32.2 178.6,32.3 179.1,32.4 179.6,32.4 180.1,32.5 180.6,32.6 181.1,32.7 181.6,32.8 182.1,32.8 182.5,32.9 183,33 183.5,33 184,33.1 184.5,33.2 185,33.3 185.5,33.3 186,33.4 186.5,33.5 187,33.5 187.5,33.6 187.9,33.7 188.4,33.7 188.9,33.8 189.4,33.8 189.9,33.9 190.4,34 190.9,34 191.4,34.1 191.9,34.1 192.4,34.2 192.9,34.3 193.3,34.3 193.8,34.4 194.3,34.4 194.8,34.5 195.3,34.5 195.8,34.6 196.3,34.6 196.8,34.7 197.3,34.7 197.8,34.8 198.3,34.8 198.7,34.9 199.2,34.9 199.7,35 200.2,35 200.7,35.1 201.2,35.1 201.7,35.2 202.2,35.2 202.7,35.2 203.2,35.3 203.7,35.3 204.1,35.4 204.6,35.4 205.1,35.5 205.6,35.5 206.1,35.5 206.6,35.6 207.1,35.6 207.6,35.7 208.1,35.7 208.6,35.7 209.1,35.8 209.5,35.8 210,35.9 210.5,35.9 211,35.9 211.5,36 212,36" fill="none" stroke="#2563c9" stroke-width="2" stroke-linejoin="round"/><text x="122" y="94" text-anchor="start" font-size="14" fill="#1f2530"><tspan font-style="italic">x</tspan> = 3</text><text x="148" y="18" text-anchor="start" font-size="14" fill="#2563c9">+∞</text><text x="94" y="94" text-anchor="end" font-size="14" fill="#2563c9">−∞</text></svg>
:::
:::

::: sampunkt "Variabeln går mot en oändlighet"
- Oändlighet enbart i **täljaren** ger en oändlighet som gränsvärde.
- Oändlighet enbart i **nämnaren** ger gränsvärdet 0.
- Oändlighet i **båda**: stryk konstanttermerna, förkorta och beräkna.
- $\lim_{x \to \infty} \dfrac{3x + 2}{x - 1} = \lim_{x \to \infty} \dfrac{3x}{x} = 3$.
:::

:::
