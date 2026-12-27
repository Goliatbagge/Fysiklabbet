---
id: ma1c-1.3
title: Addition och subtraktion av bråk
course: Matematik nivå 1c
chapter: Aritmetik
chapterNumber: 1
section: '1.3'
---

# Addition och subtraktion av bråk

::: video
ankare: genomgang-film
titel: Genomgång: Addition och subtraktion av bråk
youtube: IEagIOgQ-kE
:::

Nämnaren säger hur stora delarna är. En åttondel plus två åttondelar är
tre åttondelar, precis som ett äpple plus två äpplen är tre äpplen. Delar
av olika storlek går däremot inte att räkna ihop direkt. Därför måste bråken
ha **samma nämnare** innan du adderar eller subtraherar dem.

::: formel "Addition och subtraktion av bråk"
Om bråken har

- **samma nämnare**: addera eller subtrahera täljarna och behåll nämnaren.
  Förkorta om det går.
- **olika nämnare**: förläng ett eller flera av bråken så att alla får samma
  nämnare. Räkna sedan som ovan.
:::

::: exempel "Exempel 1 — Samma nämnare (Grund)"
hjälpmedel: utan
**Beräkna<br>a) $\dfrac{1}{13} + \dfrac{2}{13}$&emsp;&emsp;b) $\dfrac{19}{6} - \dfrac{5}{6}$**

::: handskrift
typ: samnamnare
:::

::: textlosning
**a)** Bråken har redan samma nämnare. Vi adderar täljarna och behåller
nämnaren:

$$
\frac{1}{13} + \frac{2}{13} = \frac{1 + 2}{13} = \frac{3}{13}
$$

**Svar:** $\dfrac{3}{13}$

**b)** Vi subtraherar täljarna och behåller nämnaren. Svaret går att förkorta
med 2:

$$
\begin{aligned}
\frac{19}{6} - \frac{5}{6} &= \frac{19 - 5}{6} = \frac{14}{6} \\[6pt]
&= \frac{14/2}{6/2} = \frac{7}{3}
\end{aligned}
$$

**Svar:** $\dfrac{7}{3}$
:::
:::

## Hitta en gemensam nämnare

::: formel "Hitta en gemensam nämnare"
**Metod 1:** Går den minsta nämnaren att multiplicera med ett heltal så att
den blir lika med den största? Förläng då bråket med den minsta nämnaren med
det talet.

**Metod 2:** Fungerar inte metod 1, förläng varje bråk med det andra bråkets
nämnare. Det ger alltid en gemensam nämnare, men inte alltid den *minsta*
gemensamma nämnaren.
:::

::: exempel "Exempel 2 — Olika nämnare (Grund)"
hjälpmedel: utan
**Beräkna<br>a) $\dfrac{3}{5} - \dfrac{7}{20}$&emsp;&emsp;b) $\dfrac{2}{5} + \dfrac{1}{3}$**

::: handskrift
typ: olikanamnare
:::

::: textlosning
**a)** Den minsta nämnaren är 5 och den största är 20. Eftersom
$5 \cdot 4 = 20$ fungerar metod 1: vi förlänger $\dfrac{3}{5}$ med 4.

$$
\begin{aligned}
\frac{3}{5} - \frac{7}{20} &= \frac{3 \cdot 4}{5 \cdot 4} - \frac{7}{20} \\[6pt]
&= \frac{12}{20} - \frac{7}{20} \\[6pt]
&= \frac{12 - 7}{20} = \frac{5}{20} \\[6pt]
&= \frac{5/5}{20/5} = \frac{1}{4}
\end{aligned}
$$

**Svar:** $\dfrac{1}{4}$

**b)** Den minsta nämnaren är 3, men det finns inget heltal som 3 kan
multipliceras med för att bli 5. Metod 1 fungerar alltså inte. Vi använder
metod 2 och förlänger bråken med varandras nämnare, $\dfrac{2}{5}$ med 3 och
$\dfrac{1}{3}$ med 5:

$$
\begin{aligned}
\frac{2}{5} + \frac{1}{3} &= \frac{2 \cdot 3}{5 \cdot 3} + \frac{1 \cdot 5}{3 \cdot 5} \\[6pt]
&= \frac{6}{15} + \frac{5}{15} \\[6pt]
&= \frac{6 + 5}{15} = \frac{11}{15}
\end{aligned}
$$

**Svar:** $\dfrac{11}{15}$
:::
:::

::: formel "Hitta minsta gemensamma nämnaren (MGN)"
1. Skriv nämnarna i varsin kolumn. Fyll på med deras multiplar, alltså
   nämnaren gånger 2, gånger 3, gånger 4 och så vidare.
2. Det första talet som finns i båda kolumnerna är den minsta gemensamma
   nämnaren.

**OBS!** Metoden tar lång tid när nämnarna är stora. Då är det bättre att
primtalsfaktorisera, vilket vi går igenom efter exempel 3.
:::

::: exempel "Exempel 3 — Minsta gemensamma nämnaren (Mellan)"
hjälpmedel: utan
**Bestäm den minsta gemensamma nämnaren till 10 och 6 och beräkna sedan
$\dfrac{7}{10} - \dfrac{1}{6}$.**

::: handskrift
typ: mgn
:::

::: textlosning
Vi skriver upp nämnarna i två kolumner och fyller på med deras multiplar:

| Multiplar av 10 | Multiplar av 6 |
| --- | --- |
| 10 | 6 |
| 20 | 12 |
| **30** | 18 |
| 40 | 24 |
| 50 | **30** |
| 60 | 36 |
| 70 | 42 |
| 80 | 48 |

Det första talet som finns i båda kolumnerna är 30, så
$\text{MGN} = 30$. Eftersom $10 \cdot 3 = 30$ och $6 \cdot 5 = 30$ förlänger
vi med 3 respektive 5 och räknar sedan som vanligt:

$$
\begin{aligned}
\frac{7}{10} - \frac{1}{6} &= \frac{7 \cdot 3}{10 \cdot 3} - \frac{1 \cdot 5}{6 \cdot 5} \\[6pt]
&= \frac{21}{30} - \frac{5}{30} \\[6pt]
&= \frac{21 - 5}{30} = \frac{16}{30} \\[6pt]
&= \frac{16/2}{30/2} = \frac{8}{15}
\end{aligned}
$$

**Svar:** $\dfrac{8}{15}$
:::
:::

## Minsta gemensamma nämnaren med primtalsfaktorisering

Multipeltabellen fungerar fint så länge nämnarna är små. Men vad gör du med
$\dfrac{5}{72} + \dfrac{7}{108}$? Att skriva upp multiplar av 72 och 108
tills de möts tar lång tid, och det är lätt att räkna fel på vägen. Då finns
en metod som alltid går lika fort, oavsett hur stora nämnarna är:
**primtalsfaktorisering**.

### Primtal och faktorträd

Ett **primtal** är ett heltal större än 1 som bara är delbart med 1 och sig
självt: 2, 3, 5, 7, 11, 13, 17, 19 och så vidare. Alla andra heltal större
än 1 kan brytas ner i primtal, ungefär som en molekyl kan brytas ner i
atomer. Att **primtalsfaktorisera** ett tal betyder att skriva det som en
produkt av primtal:

$$
12 = 2 \cdot 2 \cdot 3 \qquad 18 = 2 \cdot 3 \cdot 3
$$

Enklast gör du det med ett **faktorträd**. Dela upp talet i två faktorer,
dela sedan upp varje faktor som inte är ett primtal, och fortsätt tills alla
grenar slutar i primtal. Talet är produkten av primtalen i grenarnas ändar,
se figuren nedan.

::: figur
<svg viewBox="25 12 284 146" width="385" height="198" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="Två faktorträd. 12 delas i 2 och 6, och 6 delas i 2 och 3. 18 delas i 2 och 9, och 9 delas i 3 och 3. Primtalen i grenarnas ändar är inringade. Under träden står 12 = 2 · 2 · 3 och 18 = 2 · 3 · 3."><line x1="64.4" y1="30.5" x2="47.6" y2="53.5" stroke="#1f2530" stroke-width="1.4" stroke-linecap="round"/><line x1="79.6" y1="30.5" x2="96.4" y2="53.5" stroke="#1f2530" stroke-width="1.4" stroke-linecap="round"/><line x1="96.7" y1="74.7" x2="81.3" y2="97.3" stroke="#1f2530" stroke-width="1.4" stroke-linecap="round"/><line x1="111.3" y1="74.7" x2="126.7" y2="97.3" stroke="#1f2530" stroke-width="1.4" stroke-linecap="round"/><text x="72" y="25" font-size="14" text-anchor="middle" fill="#1f2530">12</text><circle cx="40" cy="64" r="11" fill="none" stroke="#2563c9" stroke-width="1.6"/><text x="40" y="69" font-size="14" text-anchor="middle" fill="#2563c9" font-weight="600">2</text><text x="104" y="69" font-size="14" text-anchor="middle" fill="#1f2530">6</text><circle cx="74" cy="108" r="11" fill="none" stroke="#2563c9" stroke-width="1.6"/><text x="74" y="113" font-size="14" text-anchor="middle" fill="#2563c9" font-weight="600">2</text><circle cx="134" cy="108" r="11" fill="none" stroke="#2563c9" stroke-width="1.6"/><text x="134" y="113" font-size="14" text-anchor="middle" fill="#2563c9" font-weight="600">3</text><line x1="224.4" y1="30.5" x2="207.6" y2="53.5" stroke="#1f2530" stroke-width="1.4" stroke-linecap="round"/><line x1="239.6" y1="30.5" x2="256.4" y2="53.5" stroke="#1f2530" stroke-width="1.4" stroke-linecap="round"/><line x1="256.7" y1="74.7" x2="241.3" y2="97.3" stroke="#1f2530" stroke-width="1.4" stroke-linecap="round"/><line x1="271.3" y1="74.7" x2="286.7" y2="97.3" stroke="#1f2530" stroke-width="1.4" stroke-linecap="round"/><text x="232" y="25" font-size="14" text-anchor="middle" fill="#1f2530">18</text><circle cx="200" cy="64" r="11" fill="none" stroke="#2563c9" stroke-width="1.6"/><text x="200" y="69" font-size="14" text-anchor="middle" fill="#2563c9" font-weight="600">2</text><text x="264" y="69" font-size="14" text-anchor="middle" fill="#1f2530">9</text><circle cx="234" cy="108" r="11" fill="none" stroke="#2563c9" stroke-width="1.6"/><text x="234" y="113" font-size="14" text-anchor="middle" fill="#2563c9" font-weight="600">3</text><circle cx="294" cy="108" r="11" fill="none" stroke="#2563c9" stroke-width="1.6"/><text x="294" y="113" font-size="14" text-anchor="middle" fill="#2563c9" font-weight="600">3</text><text x="72" y="154" font-size="14" text-anchor="middle" fill="#1f2530">12 = <tspan fill="#2563c9" font-weight="600">2 · 2 · 3</tspan></text><text x="232" y="154" font-size="14" text-anchor="middle" fill="#1f2530">18 = <tspan fill="#2563c9" font-weight="600">2 · 3 · 3</tspan></text></svg>

Faktorträd för 12 och 18. Grenarna slutar i primtal, som ringas in. Det
spelar ingen roll hur du börjar dela upp: $12 = 2 \cdot 6$ eller
$12 = 3 \cdot 4$ ger samma primtal till slut.
:::

### Bygg nämnaren av primtalsfaktorerna

Nu kommer själva idén. En gemensam nämnare till 12 och 18 måste vara delbar
med **både** 12 och 18.

- Delbar med $12 = 2 \cdot 2 \cdot 3$: då måste talet innehålla minst
  **två tvåor** och **en trea**.
- Delbar med $18 = 2 \cdot 3 \cdot 3$: då måste talet innehålla minst
  **en tvåa** och **två treor**.

Det minsta tal som klarar båda kraven innehåller två tvåor (så många som 12
kräver) och två treor (så många som 18 kräver), och inte en enda faktor
mer. Tabellen visar hur man räknar:

| | Antal tvåor | Antal treor |
| --- | --- | --- |
| $12 = 2 \cdot 2 \cdot 3$ | 2 | 1 |
| $18 = 2 \cdot 3 \cdot 3$ | 1 | 2 |
| **MGN tar flest av varje** | **2** | **2** |

$$
\text{MGN} = 2 \cdot 2 \cdot 3 \cdot 3 = 36
$$

Jämför med metod 2, att bara multiplicera nämnarna: $12 \cdot 18 = 216$.
Det är också en gemensam nämnare, men sex gånger större än nödvändigt.
I produkten $216 = 2 \cdot 2 \cdot 2 \cdot 3 \cdot 3 \cdot 3$ finns de
faktorer som 12 och 18 har gemensamt (en tvåa och en trea) med två gånger.
Då blir täljarna onödigt stora och förkortningen i slutet onödigt
omständlig.

::: formel "Hitta MGN med primtalsfaktorisering"
1. Primtalsfaktorisera varje nämnare, till exempel med ett faktorträd.
2. Ta med varje primtal så många gånger som det förekommer **flest** gånger
   i någon av nämnarna.
3. Multiplicera ihop faktorerna. Produkten är den minsta gemensamma
   nämnaren.

Metoden fungerar för hur många nämnare som helst och hur stora tal som
helst, och den ger alltid den **minsta** gemensamma nämnaren.
:::

**Kontroll mot exempel 3.** Där gav multipeltabellen $\text{MGN} = 30$ till
nämnarna 10 och 6. Med primtalsfaktorisering: $10 = 2 \cdot 5$ och
$6 = 2 \cdot 3$. Tvåan, trean och femman förekommer som flest en gång var, så
$\text{MGN} = 2 \cdot 3 \cdot 5 = 30$. Metoderna ger samma svar.

::: härledning "OBS! Två vanliga fel"
- **Att ta med alla faktorer från båda träden.** Då får du
  $2 \cdot 2 \cdot 3 \cdot 2 \cdot 3 \cdot 3 = 216$, alltså produkten
  av nämnarna. Det är en gemensam nämnare, men inte den minsta. Ett primtal
  som finns i båda nämnarna räknas bara så många gånger som i den nämnare
  där det förekommer **flest** gånger.
- **Att bara ta med de faktorer som är gemensamma.** Då får du
  $2 \cdot 3 = 6$, och 6 är inte delbart med vare sig 12 eller 18. Det
  talet är i stället den största gemensamma delaren, som används när man
  **förkortar** bråk, inte när man ska hitta en gemensam nämnare.
:::

::: exempel "Exempel 4 — Stora nämnare (Mellan)"
hjälpmedel: utan
**Bestäm den minsta gemensamma nämnaren till 72 och 108 med
primtalsfaktorisering och beräkna sedan $\dfrac{5}{72} + \dfrac{7}{108}$.**

::: handskrift
typ: mgnprim
:::

::: textlosning
Vi primtalsfaktoriserar nämnarna med varsitt faktorträd. 72 delas i
$8 \cdot 9$, 8 delas i $2 \cdot 4$ och 4 i $2 \cdot 2$, medan 9 delas i
$3 \cdot 3$:

$$
\begin{aligned}
72 &= 8 \cdot 9 \\
&= 2 \cdot 4 \cdot 3 \cdot 3 \\
&= 2 \cdot 2 \cdot 2 \cdot 3 \cdot 3
\end{aligned}
$$

108 delas i $4 \cdot 27$, 4 delas i $2 \cdot 2$, 27 i $3 \cdot 9$ och 9 i
$3 \cdot 3$:

$$
\begin{aligned}
108 &= 4 \cdot 27 \\
&= 2 \cdot 2 \cdot 3 \cdot 9 \\
&= 2 \cdot 2 \cdot 3 \cdot 3 \cdot 3
\end{aligned}
$$

Tvåan förekommer som flest **tre** gånger (i 72) och trean som flest **tre**
gånger (i 108). MGN får därför tre tvåor och tre treor:

$$
\begin{aligned}
\text{MGN} &= 2 \cdot 2 \cdot 2 \cdot 3 \cdot 3 \cdot 3 \\
&= 216
\end{aligned}
$$

Nu förlänger vi båda bråken så att nämnarna blir 216. Eftersom
$72 \cdot 3 = 216$ och $108 \cdot 2 = 216$ förlänger vi med 3 respektive 2
och räknar sedan som vanligt:

$$
\begin{aligned}
\frac{5}{72} + \frac{7}{108} &= \frac{5 \cdot 3}{72 \cdot 3} + \frac{7 \cdot 2}{108 \cdot 2} \\[6pt]
&= \frac{15}{216} + \frac{14}{216} \\[6pt]
&= \frac{15 + 14}{216} = \frac{29}{216}
\end{aligned}
$$

29 är ett primtal som inte går jämnt upp i 216, så bråket går inte att
förkorta.

**Svar:** $\dfrac{29}{216}$
:::
:::

## Bråkform och blandad form

Ett bråk där täljaren är större än nämnaren är mer än en hel. Ett sådant
bråk kan skrivas på två sätt, i **bråkform** eller i **blandad form**.
Figuren nedan visar fyra tårtor som är delade i fjärdedelar.

::: figur
<svg viewBox="2 2 234 234" width="421" height="421" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="Fyra cirklar indelade i fjärdedelar. Tre cirklar är helt skuggade. Den fjärde cirkeln har tre fjärdedelar skuggade. Den sista fjärdedelen är bara markerad med en streckad kontur."><circle cx="57" cy="57" r="52" fill="#8fb8d8" stroke="#1f2530" stroke-width="1.6"/><line x1="57" y1="5" x2="57" y2="109" stroke="#1f2530" stroke-width="1.3"/><line x1="5" y1="57" x2="109" y2="57" stroke="#1f2530" stroke-width="1.3"/><circle cx="182" cy="57" r="52" fill="#8fb8d8" stroke="#1f2530" stroke-width="1.6"/><line x1="182" y1="5" x2="182" y2="109" stroke="#1f2530" stroke-width="1.3"/><line x1="130" y1="57" x2="234" y2="57" stroke="#1f2530" stroke-width="1.3"/><circle cx="57" cy="182" r="52" fill="#8fb8d8" stroke="#1f2530" stroke-width="1.6"/><line x1="57" y1="130" x2="57" y2="234" stroke="#1f2530" stroke-width="1.3"/><line x1="5" y1="182" x2="109" y2="182" stroke="#1f2530" stroke-width="1.3"/><path d="M 182 182 L 182 130 A 52 52 0 1 0 234 182 Z" fill="#8fb8d8" stroke="#1f2530" stroke-width="1.6"/><path d="M 182 182 L 182 130 A 52 52 0 0 1 234 182 Z" fill="none" stroke="#1f2530" stroke-width="1.3" stroke-dasharray="5 4"/><line x1="182" y1="182" x2="130" y2="182" stroke="#1f2530" stroke-width="1.3"/><line x1="182" y1="182" x2="182" y2="234" stroke="#1f2530" stroke-width="1.3"/></svg>

Tre hela tårtor och tre fjärdedelar är sammanlagt 15 fjärdedelar.
:::

Räknar vi de skuggade fjärdedelarna får vi 15 stycken. I **bråkform** skrivs
det $\dfrac{15}{4}$. Räknar vi i stället hela tårtor får vi 3 hela och 3
fjärdedelar. I **blandad form** skrivs det $3\frac{3}{4}$. De två skrivsätten
betyder samma tal:

$$
\frac{15}{4} = 3 + \frac{3}{4} = 3\frac{3}{4}
$$

Mellan de hela och bråket står ett osynligt plustecken, inte ett
gångertecken: $3\frac{3}{4}$ betyder $3 + \dfrac{3}{4}$. Blandad form är bra
när man vill se hur stort ett tal är. Vid beräkningar används bråkform, så
gör om blandad form till bråkform innan du räknar.

::: exempel "Exempel 5 — Skriv i bråkform (Grund)"
hjälpmedel: utan
**Skriv i bråkform<br>a) $1\frac{4}{5}$&emsp;&emsp;b) $3\frac{1}{7}$**

::: handskrift
typ: brakform
:::

::: textlosning
**a)** En hel är 5 femtedelar. Vi multiplicerar därför talet framför bråket
(1) med nämnaren (5) och adderar täljaren (4). Då får vi antalet femtedelar.
Nämnaren är fortfarande 5:

$$
1\frac{4}{5} = \frac{1 \cdot 5 + 4}{5} = \frac{9}{5}
$$

**Svar:** $\dfrac{9}{5}$

**b)** Tre hela är $3 \cdot 7$ sjundedelar, och så tillkommer 1 sjundedel:

$$
3\frac{1}{7} = \frac{3 \cdot 7 + 1}{7} = \frac{22}{7}
$$

**Svar:** $\dfrac{22}{7}$
:::
:::

::: exempel "Exempel 6 — Skriv i blandad form (Grund)"
hjälpmedel: utan
**Skriv $\dfrac{14}{3}$ i blandad form.**

::: handskrift
typ: blandadform
:::

::: textlosning
En hel är 3 tredjedelar. Den största multipeln av 3 som ryms i 14 är
$4 \cdot 3 = 12$, så 14 tredjedelar räcker till 4 hela. Kvar blir
$14 - 12 = 2$ tredjedelar:

$$
\begin{aligned}
\frac{14}{3} &= \frac{12}{3} + \frac{2}{3} \\[6pt]
&= 4 + \frac{2}{3} = 4\frac{2}{3}
\end{aligned}
$$

**Svar:** $4\frac{2}{3}$
:::
:::

::: sammanfattning "Sammanfattning"

::: sampunkt "Grundregeln"
- **Samma nämnare**: addera eller subtrahera **täljarna** och behåll
  nämnaren. Förkorta om det går.
- **Olika nämnare**: förläng först så att alla bråk får samma nämnare.
- Nämnaren adderas **aldrig**.
:::

::: sampunkt "Hitta en gemensam nämnare"
- **Metod 1**: förläng bråket med den minsta nämnaren så att nämnaren blir
  lika med den största. Fungerar när den största nämnaren är en multipel av
  den minsta.
- **Metod 2**: förläng varje bråk med den **andras** nämnare. Fungerar
  alltid, men ger inte alltid den minsta gemensamma nämnaren.
:::

::: sampunkt "Minsta gemensamma nämnaren"
- **Multipeltabell**: skriv upp nämnarnas multiplar i varsin kolumn. Den
  **första** multipeln som finns i båda är MGN.
- **Primtalsfaktorisering**: faktorisera nämnarna. Ta med varje primtal så
  många gånger som det förekommer **flest** gånger i en nämnare, och
  multiplicera.
- $12 = 2 \cdot 2 \cdot 3$ och $18 = 2 \cdot 3 \cdot 3$ ger
  $\text{MGN} = 2 \cdot 2 \cdot 3 \cdot 3 = 36$.
:::

::: sampunkt "Bråkform och blandad form"
- $\dfrac{15}{4}$ (**bråkform**) och $3\frac{3}{4}$ (**blandad form**) är
  samma tal.
- Vid **beräkningar används bråkform**.
- Till bråkform: $3\frac{3}{4} = \dfrac{3 \cdot 4 + 3}{4} = \dfrac{15}{4}$.
- Till blandad form: $\dfrac{15}{4} = \dfrac{12}{4} + \dfrac{3}{4} = 3\frac{3}{4}$.

::: figur
<svg viewBox="2 2 210 48" width="378" height="86" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="Fyra cirklar delade i fjärdedelar. Tre cirklar är helt skuggade och den fjärde har tre fjärdedelar skuggade, totalt 15 fjärdedelar, alltså 3 hela och 3 fjärdedelar."><path d="M26,26 L26,4 A22,22 0 0 1 48,26 Z" fill="#cfe3f2" stroke="#1f2530" stroke-width="1.2"/><path d="M26,26 L48,26 A22,22 0 0 1 26,48 Z" fill="#cfe3f2" stroke="#1f2530" stroke-width="1.2"/><path d="M26,26 L26,48 A22,22 0 0 1 4,26 Z" fill="#cfe3f2" stroke="#1f2530" stroke-width="1.2"/><path d="M26,26 L4,26 A22,22 0 0 1 26,4 Z" fill="#cfe3f2" stroke="#1f2530" stroke-width="1.2"/><path d="M80,26 L80,4 A22,22 0 0 1 102,26 Z" fill="#cfe3f2" stroke="#1f2530" stroke-width="1.2"/><path d="M80,26 L102,26 A22,22 0 0 1 80,48 Z" fill="#cfe3f2" stroke="#1f2530" stroke-width="1.2"/><path d="M80,26 L80,48 A22,22 0 0 1 58,26 Z" fill="#cfe3f2" stroke="#1f2530" stroke-width="1.2"/><path d="M80,26 L58,26 A22,22 0 0 1 80,4 Z" fill="#cfe3f2" stroke="#1f2530" stroke-width="1.2"/><path d="M134,26 L134,4 A22,22 0 0 1 156,26 Z" fill="#cfe3f2" stroke="#1f2530" stroke-width="1.2"/><path d="M134,26 L156,26 A22,22 0 0 1 134,48 Z" fill="#cfe3f2" stroke="#1f2530" stroke-width="1.2"/><path d="M134,26 L134,48 A22,22 0 0 1 112,26 Z" fill="#cfe3f2" stroke="#1f2530" stroke-width="1.2"/><path d="M134,26 L112,26 A22,22 0 0 1 134,4 Z" fill="#cfe3f2" stroke="#1f2530" stroke-width="1.2"/><path d="M188,26 L188,4 A22,22 0 0 1 210,26 Z" fill="#cfe3f2" stroke="#1f2530" stroke-width="1.2"/><path d="M188,26 L210,26 A22,22 0 0 1 188,48 Z" fill="#cfe3f2" stroke="#1f2530" stroke-width="1.2"/><path d="M188,26 L188,48 A22,22 0 0 1 166,26 Z" fill="#cfe3f2" stroke="#1f2530" stroke-width="1.2"/><path d="M188,26 L166,26 A22,22 0 0 1 188,4 Z" fill="#f7f2e8" stroke="#1f2530" stroke-width="1.2" stroke-dasharray="3 3"/></svg>
:::
:::
:::
