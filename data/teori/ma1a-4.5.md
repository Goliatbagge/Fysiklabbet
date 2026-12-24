---
id: ma1a-4.5
title: Förändringar i flera steg och tillbaka till ursprunget
course: Matematik nivå 1a
chapter: Procent
chapterNumber: 4
section: '4.5'
---

# Förändringar i flera steg och tillbaka till ursprunget

Ett tält kostar 800 kr. Först sänks priset med 50 %, och sedan sänks det med
50 % till. Blir tältet gratis?

Nej, för den andra sänkningen räknas på det **nya** priset:

- Efter den första sänkningen kostar tältet
  $0{,}50 \cdot 800\ \mathrm{kr} = 400\ \mathrm{kr}$.
- Efter den andra sänkningen kostar det
  $0{,}50 \cdot 400\ \mathrm{kr} = 200\ \mathrm{kr}$.

::: figur
<svg viewBox="0 0 300 214" width="335" height="239" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, sans-serif" role="img" aria-label="Tre staplar. Från början kostar tältet 800 kronor. Efter den första sänkningen kostar det 400 kronor, hälften så mycket. Efter den andra sänkningen kostar det 200 kronor, hälften av 400 kronor."><text x="14" y="20" font-size="17" text-anchor="start" font-weight="600" fill="#1f5fa8">från början: 800 kr</text><rect x="14" y="30" width="272" height="32" fill="#8fb8e3" stroke="#1f2933" stroke-width="1.8"/><text x="14" y="90" font-size="17" text-anchor="start" font-weight="600" fill="#1f5fa8">efter första sänkningen: 400 kr</text><rect x="150" y="100" width="136" height="32" fill="none" stroke="#1f2933" stroke-width="1.8" stroke-dasharray="5 4"/><rect x="14" y="100" width="136" height="32" fill="#8fb8e3" stroke="#1f2933" stroke-width="1.8"/><text x="218" y="122" font-size="17" text-anchor="middle" font-weight="600" fill="#b8480f">−50 %</text><text x="14" y="160" font-size="17" text-anchor="start" font-weight="600" fill="#1f5fa8">efter andra sänkningen: 200 kr</text><rect x="82" y="170" width="68" height="32" fill="none" stroke="#1f2933" stroke-width="1.8" stroke-dasharray="5 4"/><rect x="14" y="170" width="68" height="32" fill="#8fb8e3" stroke="#1f2933" stroke-width="1.8"/><text x="116" y="192" font-size="17" text-anchor="middle" font-weight="600" fill="#b8480f">−50 %</text></svg>

Varje sänkning tar bort hälften av det pris som gäller just då.
:::

## Flera förändringar efter varandra

För tältet multiplicerade vi med 0,50 två gånger. Vi kan göra allt på en
gång om vi multiplicerar faktorerna med varandra först:

$$
0{,}50 \cdot 0{,}50 \cdot 800\ \mathrm{kr} = 0{,}25 \cdot 800\ \mathrm{kr} = 200\ \mathrm{kr}
$$

Talet 0,25 kallas den **totala förändringsfaktorn**. Priset är nu 25 % av det
gamla, så den totala sänkningen är $100\ \% - 25\ \% = 75\ \%$. Att lägga ihop
procenten, 50 % och 50 %, ger alltså fel svar.

::: formel "Total förändringsfaktor"
Vid flera förändringar efter varandra multiplicerar vi förändringsfaktorerna
med varandra. Då får vi den totala förändringsfaktorn.

**nya värdet = total förändringsfaktor · gamla värdet**

Ökar ett värde med 10 % och minskar sedan med 20 % är den totala
förändringsfaktorn $1{,}10 \cdot 0{,}80 = 0{,}88 = 88\ \%$. Värdet har
alltså minskat med 12 %.
:::

::: exempel "Exempel 1 — Två förändringar efter varandra (Mellan)"
hjälpmedel: räknare
::: variant standard
**En tröja kostar 500 kr. På rean sänks priset med 20 %, och sista veckan sänks reapriset med ytterligare 10 %.<br>a) Vad kostar tröjan sista veckan?<br>b) Hur många procent har priset sänkts totalt?**

::: handskrift
typ: ma1a-tvasteg
variant: standard
:::

::: textlosning
**a)** Förändringsfaktorerna är

$$
\begin{gathered}
100\ \% - 20\ \% = 80\ \% = 0{,}80
\\[0.4em]
100\ \% - 10\ \% = 90\ \% = 0{,}90
\end{gathered}
$$

De 20 procenten räknas på värdet från början, 500 kr. De 10 procenten räknas på det nya värdet, 400 kr. Därför multiplicerar vi faktorerna med varandra. Den totala förändringsfaktorn är

$$
0{,}80 \cdot 0{,}90 = 0{,}72
$$

Värdet efter båda förändringarna är

$$
0{,}72 \cdot 500\ \mathrm{kr} = 360\ \mathrm{kr}
$$

Kontroll, ett steg i taget: $0{,}80 \cdot 500 = 400$ och $0{,}90 \cdot 400 = 360$.

**Svar:** 360 kr

**b)** Den totala förändringen räknas på värdet från början, 500 kr. Det är 100 %. Den totala förändringsfaktorn är $0{,}72 = 72\ \%$:

$$
100\ \% - 72\ \% = 28\ \%
$$

**Svar:** Minskning med 28 %
:::
:::

::: variant barn
**En förskola har 20 000 kr per år till lekmaterial. Ett år ökar summan med 20 %, och året efter minskar den med 10 %.<br>a) Hur mycket pengar har förskolan till lekmaterial efter båda förändringarna?<br>b) Hur många procent har summan förändrats totalt?**

::: handskrift
typ: ma1a-tvasteg
variant: barn
:::

::: textlosning
**a)** Förändringsfaktorerna är

$$
\begin{gathered}
100\ \% + 20\ \% = 120\ \% = 1{,}20
\\[0.4em]
100\ \% - 10\ \% = 90\ \% = 0{,}90
\end{gathered}
$$

De 20 procenten räknas på värdet från början, 20 000 kr. De 10 procenten räknas på det nya värdet, 24 000 kr. Därför multiplicerar vi faktorerna med varandra. Den totala förändringsfaktorn är

$$
1{,}20 \cdot 0{,}90 = 1{,}08
$$

Värdet efter båda förändringarna är

$$
1{,}08 \cdot 20\,000\ \mathrm{kr} = 21\,600\ \mathrm{kr}
$$

Kontroll, ett steg i taget: $1{,}20 \cdot 20\,000 = 24\,000$ och $0{,}90 \cdot 24\,000 = 21\,600$.

**Svar:** 21 600 kr

**b)** Den totala förändringen räknas på värdet från början, 20 000 kr. Det är 100 %. Den totala förändringsfaktorn är $1{,}08 = 108\ \%$:

$$
108\ \% - 100\ \% = 8\ \%
$$

**Svar:** Ökning med 8 %
:::
:::

::: variant bygg
**Ett ton armeringsjärn kostar 12 000 kr. Priset ökar med 30 % ett år och minskar med 10 % året efter.<br>a) Vad kostar ett ton efter båda förändringarna?<br>b) Hur många procent har priset förändrats totalt?**

::: handskrift
typ: ma1a-tvasteg
variant: bygg
:::

::: textlosning
**a)** Förändringsfaktorerna är

$$
\begin{gathered}
100\ \% + 30\ \% = 130\ \% = 1{,}30
\\[0.4em]
100\ \% - 10\ \% = 90\ \% = 0{,}90
\end{gathered}
$$

De 30 procenten räknas på värdet från början, 12 000 kr. De 10 procenten räknas på det nya värdet, 15 600 kr. Därför multiplicerar vi faktorerna med varandra. Den totala förändringsfaktorn är

$$
1{,}30 \cdot 0{,}90 = 1{,}17
$$

Värdet efter båda förändringarna är

$$
1{,}17 \cdot 12\,000\ \mathrm{kr} = 14\,040\ \mathrm{kr}
$$

Kontroll, ett steg i taget: $1{,}30 \cdot 12\,000 = 15\,600$ och $0{,}90 \cdot 15\,600 = 14\,040$.

**Svar:** 14 040 kr

**b)** Den totala förändringen räknas på värdet från början, 12 000 kr. Det är 100 %. Den totala förändringsfaktorn är $1{,}17 = 117\ \%$:

$$
117\ \% - 100\ \% = 17\ \%
$$

**Svar:** Ökning med 17 %
:::
:::

::: variant el
**Ett företag betalar 150 öre per kWh för elen. Priset höjs med 30 % på hösten och sänks med 20 % på våren.<br>a) Vilket blir priset per kWh efter båda förändringarna?<br>b) Hur många procent har priset förändrats totalt?**

::: handskrift
typ: ma1a-tvasteg
variant: el
:::

::: textlosning
**a)** Förändringsfaktorerna är

$$
\begin{gathered}
100\ \% + 30\ \% = 130\ \% = 1{,}30
\\[0.4em]
100\ \% - 20\ \% = 80\ \% = 0{,}80
\end{gathered}
$$

De 30 procenten räknas på värdet från början, 150 öre. De 20 procenten räknas på det nya värdet, 195 öre. Därför multiplicerar vi faktorerna med varandra. Den totala förändringsfaktorn är

$$
1{,}30 \cdot 0{,}80 = 1{,}04
$$

Värdet efter båda förändringarna är

$$
1{,}04 \cdot 150\ \mathrm{öre} = 156\ \mathrm{öre}
$$

Kontroll, ett steg i taget: $1{,}30 \cdot 150 = 195$ och $0{,}80 \cdot 195 = 156$.

**Svar:** 156 öre

**b)** Den totala förändringen räknas på värdet från början, 150 öre. Det är 100 %. Den totala förändringsfaktorn är $1{,}04 = 104\ \%$:

$$
104\ \% - 100\ \% = 4\ \%
$$

**Svar:** Ökning med 4 %
:::
:::

::: variant fordon
**En begagnad lastbil är värd 600 000 kr. Värdet minskar med 20 % det första året och med 15 % det andra året.<br>a) Vad är lastbilen värd efter två år?<br>b) Hur många procent har värdet minskat totalt?**

::: handskrift
typ: ma1a-tvasteg
variant: fordon
:::

::: textlosning
**a)** Förändringsfaktorerna är

$$
\begin{gathered}
100\ \% - 20\ \% = 80\ \% = 0{,}80
\\[0.4em]
100\ \% - 15\ \% = 85\ \% = 0{,}85
\end{gathered}
$$

De 20 procenten räknas på värdet från början, 600 000 kr. De 15 procenten räknas på det nya värdet, 480 000 kr. Därför multiplicerar vi faktorerna med varandra. Den totala förändringsfaktorn är

$$
0{,}80 \cdot 0{,}85 = 0{,}68
$$

Värdet efter båda förändringarna är

$$
0{,}68 \cdot 600\,000\ \mathrm{kr} = 408\,000\ \mathrm{kr}
$$

Kontroll, ett steg i taget: $0{,}80 \cdot 600\,000 = 480\,000$ och $0{,}85 \cdot 480\,000 = 408\,000$.

**Svar:** 408 000 kr

**b)** Den totala förändringen räknas på värdet från början, 600 000 kr. Det är 100 %. Den totala förändringsfaktorn är $0{,}68 = 68\ \%$:

$$
100\ \% - 68\ \% = 32\ \%
$$

**Svar:** Minskning med 32 %
:::
:::

::: variant frisor
**En salong köper hårprodukter för 8 000 kr i månaden. Salongen får fler kunder, och kostnaden ökar med 20 %. Sedan byter salongen grossist, och då minskar kostnaden med 5 %.<br>a) Hur stor är kostnaden i månaden efter båda förändringarna?<br>b) Hur många procent har kostnaden förändrats totalt?**

::: handskrift
typ: ma1a-tvasteg
variant: frisor
:::

::: textlosning
**a)** Förändringsfaktorerna är

$$
\begin{gathered}
100\ \% + 20\ \% = 120\ \% = 1{,}20
\\[0.4em]
100\ \% - 5\ \% = 95\ \% = 0{,}95
\end{gathered}
$$

De 20 procenten räknas på värdet från början, 8 000 kr. De 5 procenten räknas på det nya värdet, 9 600 kr. Därför multiplicerar vi faktorerna med varandra. Den totala förändringsfaktorn är

$$
1{,}20 \cdot 0{,}95 = 1{,}14
$$

Värdet efter båda förändringarna är

$$
1{,}14 \cdot 8\,000\ \mathrm{kr} = 9\,120\ \mathrm{kr}
$$

Kontroll, ett steg i taget: $1{,}20 \cdot 8\,000 = 9\,600$ och $0{,}95 \cdot 9\,600 = 9\,120$.

**Svar:** 9 120 kr

**b)** Den totala förändringen räknas på värdet från början, 8 000 kr. Det är 100 %. Den totala förändringsfaktorn är $1{,}14 = 114\ \%$:

$$
114\ \% - 100\ \% = 14\ \%
$$

**Svar:** Ökning med 14 %
:::
:::

::: variant handel
**En butik säljer en jacka för 2 000 kr. På rean sänker butiken priset med 30 %, och sista veckan sänks reapriset med ytterligare 20 %.<br>a) Vad kostar jackan sista veckan?<br>b) Hur många procent har priset sänkts totalt?**

::: handskrift
typ: ma1a-tvasteg
variant: handel
:::

::: textlosning
**a)** Förändringsfaktorerna är

$$
\begin{gathered}
100\ \% - 30\ \% = 70\ \% = 0{,}70
\\[0.4em]
100\ \% - 20\ \% = 80\ \% = 0{,}80
\end{gathered}
$$

De 30 procenten räknas på värdet från början, 2 000 kr. De 20 procenten räknas på det nya värdet, 1 400 kr. Därför multiplicerar vi faktorerna med varandra. Den totala förändringsfaktorn är

$$
0{,}70 \cdot 0{,}80 = 0{,}56
$$

Värdet efter båda förändringarna är

$$
0{,}56 \cdot 2\,000\ \mathrm{kr} = 1\,120\ \mathrm{kr}
$$

Kontroll, ett steg i taget: $0{,}70 \cdot 2\,000 = 1\,400$ och $0{,}80 \cdot 1\,400 = 1\,120$.

**Svar:** 1 120 kr

**b)** Den totala förändringen räknas på värdet från början, 2 000 kr. Det är 100 %. Den totala förändringsfaktorn är $0{,}56 = 56\ \%$:

$$
100\ \% - 56\ \% = 44\ \%
$$

**Svar:** Minskning med 44 %
:::
:::

::: variant hotell
**En skiduthyrning tar 1 200 kr för en veckas hyra av skidor. Under sportlovet höjs priset med 40 %, och den som bokar på nätet får 25 % rabatt på sportlovspriset.<br>a) Vad betalar den som bokar på nätet under sportlovet?<br>b) Hur många procent har priset förändrats totalt?**

::: handskrift
typ: ma1a-tvasteg
variant: hotell
:::

::: textlosning
**a)** Förändringsfaktorerna är

$$
\begin{gathered}
100\ \% + 40\ \% = 140\ \% = 1{,}40
\\[0.4em]
100\ \% - 25\ \% = 75\ \% = 0{,}75
\end{gathered}
$$

De 40 procenten räknas på värdet från början, 1 200 kr. De 25 procenten räknas på det nya värdet, 1 680 kr. Därför multiplicerar vi faktorerna med varandra. Den totala förändringsfaktorn är

$$
1{,}40 \cdot 0{,}75 = 1{,}05
$$

Värdet efter båda förändringarna är

$$
1{,}05 \cdot 1\,200\ \mathrm{kr} = 1\,260\ \mathrm{kr}
$$

Kontroll, ett steg i taget: $1{,}40 \cdot 1\,200 = 1\,680$ och $0{,}75 \cdot 1\,680 = 1\,260$.

**Svar:** 1 260 kr

**b)** Den totala förändringen räknas på värdet från början, 1 200 kr. Det är 100 %. Den totala förändringsfaktorn är $1{,}05 = 105\ \%$:

$$
105\ \% - 100\ \% = 5\ \%
$$

**Svar:** Ökning med 5 %
:::
:::

::: variant industri
**En fabrik tillverkar 2 000 detaljer per dag. Med en ny maskin ökar antalet med 20 %. Under en vecka med underhåll minskar det sedan med 15 %.<br>a) Hur många detaljer tillverkas per dag under underhållsveckan?<br>b) Hur många procent har antalet förändrats jämfört med före den nya maskinen?**

::: handskrift
typ: ma1a-tvasteg
variant: industri
:::

::: textlosning
**a)** Förändringsfaktorerna är

$$
\begin{gathered}
100\ \% + 20\ \% = 120\ \% = 1{,}20
\\[0.4em]
100\ \% - 15\ \% = 85\ \% = 0{,}85
\end{gathered}
$$

De 20 procenten räknas på värdet från början, 2 000 detaljer. De 15 procenten räknas på det nya värdet, 2 400 detaljer. Därför multiplicerar vi faktorerna med varandra. Den totala förändringsfaktorn är

$$
1{,}20 \cdot 0{,}85 = 1{,}02
$$

Värdet efter båda förändringarna är

$$
1{,}02 \cdot 2\,000\ \text{detaljer} = 2\,040\ \text{detaljer}
$$

Kontroll, ett steg i taget: $1{,}20 \cdot 2\,000 = 2\,400$ och $0{,}85 \cdot 2\,400 = 2\,040$.

**Svar:** 2 040 detaljer

**b)** Den totala förändringen räknas på värdet från början, 2 000 detaljer. Det är 100 %. Den totala förändringsfaktorn är $1{,}02 = 102\ \%$:

$$
102\ \% - 100\ \% = 2\ \%
$$

**Svar:** Ökning med 2 %
:::
:::

::: variant natur
**I en skog finns 4 000 m³ virke. Under ett år växer virket med 4 %. Sedan gallras skogen, och 25 % av virket avverkas.<br>a) Hur mycket virke finns kvar efter gallringen?<br>b) Hur många procent har virket minskat totalt?**

::: handskrift
typ: ma1a-tvasteg
variant: natur
:::

::: textlosning
**a)** Förändringsfaktorerna är

$$
\begin{gathered}
100\ \% + 4\ \% = 104\ \% = 1{,}04
\\[0.4em]
100\ \% - 25\ \% = 75\ \% = 0{,}75
\end{gathered}
$$

De 4 procenten räknas på värdet från början, 4 000 m³. De 25 procenten räknas på det nya värdet, 4 160 m³. Därför multiplicerar vi faktorerna med varandra. Den totala förändringsfaktorn är

$$
1{,}04 \cdot 0{,}75 = 0{,}78
$$

Värdet efter båda förändringarna är

$$
0{,}78 \cdot 4\,000\ \mathrm{m}^3 = 3\,120\ \mathrm{m}^3
$$

Kontroll, ett steg i taget: $1{,}04 \cdot 4\,000 = 4\,160$ och $0{,}75 \cdot 4\,160 = 3\,120$.

**Svar:** 3 120 m³

**b)** Den totala förändringen räknas på värdet från början, 4 000 m³. Det är 100 %. Den totala förändringsfaktorn är $0{,}78 = 78\ \%$:

$$
100\ \% - 78\ \% = 22\ \%
$$

**Svar:** Minskning med 22 %
:::
:::

::: variant restaurang
**Ett café betalar 200 kr för ett kilo kaffebönor. Priset höjs med 20 % ett år och med ytterligare 10 % året efter.<br>a) Vad kostar ett kilo efter båda höjningarna?<br>b) Hur många procent har priset höjts totalt?**

::: handskrift
typ: ma1a-tvasteg
variant: restaurang
:::

::: textlosning
**a)** Förändringsfaktorerna är

$$
\begin{gathered}
100\ \% + 20\ \% = 120\ \% = 1{,}20
\\[0.4em]
100\ \% + 10\ \% = 110\ \% = 1{,}10
\end{gathered}
$$

De 20 procenten räknas på värdet från början, 200 kr. De 10 procenten räknas på det nya värdet, 240 kr. Därför multiplicerar vi faktorerna med varandra. Den totala förändringsfaktorn är

$$
1{,}20 \cdot 1{,}10 = 1{,}32
$$

Värdet efter båda förändringarna är

$$
1{,}32 \cdot 200\ \mathrm{kr} = 264\ \mathrm{kr}
$$

Kontroll, ett steg i taget: $1{,}20 \cdot 200 = 240$ och $1{,}10 \cdot 240 = 264$.

**Svar:** 264 kr

**b)** Den totala förändringen räknas på värdet från början, 200 kr. Det är 100 %. Den totala förändringsfaktorn är $1{,}32 = 132\ \%$:

$$
132\ \% - 100\ \% = 32\ \%
$$

**Svar:** Ökning med 32 %
:::
:::

::: variant vvs
**Ett hus köper 20 000 kWh per år för uppvärmningen. Efter en tilläggsisolering minskar den köpta energin med 15 %. När huset sedan får en värmepump minskar den med ytterligare 60 %.<br>a) Hur mycket energi köper huset per år efter båda åtgärderna?<br>b) Hur många procent har den köpta energin minskat totalt?**

::: handskrift
typ: ma1a-tvasteg
variant: vvs
:::

::: textlosning
**a)** Förändringsfaktorerna är

$$
\begin{gathered}
100\ \% - 15\ \% = 85\ \% = 0{,}85
\\[0.4em]
100\ \% - 60\ \% = 40\ \% = 0{,}40
\end{gathered}
$$

De 15 procenten räknas på värdet från början, 20 000 kWh. De 60 procenten räknas på det nya värdet, 17 000 kWh. Därför multiplicerar vi faktorerna med varandra. Den totala förändringsfaktorn är

$$
0{,}85 \cdot 0{,}40 = 0{,}34
$$

Värdet efter båda förändringarna är

$$
0{,}34 \cdot 20\,000\ \mathrm{kWh} = 6\,800\ \mathrm{kWh}
$$

Kontroll, ett steg i taget: $0{,}85 \cdot 20\,000 = 17\,000$ och $0{,}40 \cdot 17\,000 = 6\,800$.

**Svar:** 6 800 kWh

**b)** Den totala förändringen räknas på värdet från början, 20 000 kWh. Det är 100 %. Den totala förändringsfaktorn är $0{,}34 = 34\ \%$:

$$
100\ \% - 34\ \% = 66\ \%
$$

**Svar:** Minskning med 66 %
:::
:::

::: variant vard
**En vårdavdelning använder 5 000 par engångshandskar i månaden. Under ett utbrott av vinterkräksjuka ökar antalet med 60 %. När utbrottet är över minskar det med 30 %.<br>a) Hur många par används i månaden efter båda förändringarna?<br>b) Hur många procent har antalet förändrats totalt?**

::: handskrift
typ: ma1a-tvasteg
variant: vard
:::

::: textlosning
**a)** Förändringsfaktorerna är

$$
\begin{gathered}
100\ \% + 60\ \% = 160\ \% = 1{,}60
\\[0.4em]
100\ \% - 30\ \% = 70\ \% = 0{,}70
\end{gathered}
$$

De 60 procenten räknas på värdet från början, 5 000 par. De 30 procenten räknas på det nya värdet, 8 000 par. Därför multiplicerar vi faktorerna med varandra. Den totala förändringsfaktorn är

$$
1{,}60 \cdot 0{,}70 = 1{,}12
$$

Värdet efter båda förändringarna är

$$
1{,}12 \cdot 5\,000\ \text{par} = 5\,600\ \text{par}
$$

Kontroll, ett steg i taget: $1{,}60 \cdot 5\,000 = 8\,000$ och $0{,}70 \cdot 8\,000 = 5\,600$.

**Svar:** 5 600 par

**b)** Den totala förändringen räknas på värdet från början, 5 000 par. Det är 100 %. Den totala förändringsfaktorn är $1{,}12 = 112\ \%$:

$$
112\ \% - 100\ \% = 12\ \%
$$

**Svar:** Ökning med 12 %
:::
:::
:::

### Samma förändring flera gånger

En hyra höjs med 3 % varje år. Varje höjning har förändringsfaktorn 1,03, så
efter fyra år är den totala förändringsfaktorn

$$
1{,}03 \cdot 1{,}03 \cdot 1{,}03 \cdot 1{,}03 = 1{,}03^4 \approx 1{,}126 = 112{,}6\ \%
$$

Hyran har ökat med cirka 12,6 %. Det är lite mer än $4 \cdot 3\ \% = 12\ \%$,
eftersom varje höjning räknas på en högre hyra än den förra.

::: formel "Samma förändring flera gånger"
Skriv förändringsfaktorn upphöjd till antalet gånger. En ökning med 3 %
fyra gånger har den totala förändringsfaktorn $1{,}03^4$.
:::

::: exempel "Exempel 2 — Samma förändring flera gånger (Mellan)"
hjälpmedel: räknare
::: variant standard
**En elcykel är värd 24 000 kr när den är ny. Värdet minskar med 15 % varje år. Vad är elcykeln värd efter fyra år? Avrunda till hela kronor.**

::: handskrift
typ: ma1a-upprepad
variant: standard
:::

::: textlosning
Förändringsfaktorn är

$$
100\ \% - 15\ \% = 85\ \% = 0{,}85
$$

De 15 procenten räknas varje gång på det värde som gäller just då. Värdet ändras fyra gånger, så faktorn ska vara med fyra gånger. Den totala förändringsfaktorn är $0{,}85^4$:

$$
0{,}85^4 \cdot 24\,000\ \mathrm{kr} \approx 12\,528\ \mathrm{kr}
$$

På räknaren: `0.85^4*24000`

**Svar:** Cirka 12 528 kr
:::
:::

::: variant barn
**En förskola köper frukt för 18 000 kr per år. Kostnaden ökar med 4 % varje år. Hur stor är kostnaden efter tre år? Avrunda till hela kronor.**

::: handskrift
typ: ma1a-upprepad
variant: barn
:::

::: textlosning
Förändringsfaktorn är

$$
100\ \% + 4\ \% = 104\ \% = 1{,}04
$$

De 4 procenten räknas varje gång på det värde som gäller just då. Värdet ändras tre gånger, så faktorn ska vara med tre gånger. Den totala förändringsfaktorn är $1{,}04^3$:

$$
1{,}04^3 \cdot 18\,000\ \mathrm{kr} \approx 20\,248\ \mathrm{kr}
$$

På räknaren: `1.04^3*18000`

**Svar:** Cirka 20 248 kr
:::
:::

::: variant bygg
**En kubikmeter betong kostar 2 100 kr. Priset ökar med 5 % varje år. Vad kostar en kubikmeter efter fyra år? Avrunda till hela kronor.**

::: handskrift
typ: ma1a-upprepad
variant: bygg
:::

::: textlosning
Förändringsfaktorn är

$$
100\ \% + 5\ \% = 105\ \% = 1{,}05
$$

De 5 procenten räknas varje gång på det värde som gäller just då. Värdet ändras fyra gånger, så faktorn ska vara med fyra gånger. Den totala förändringsfaktorn är $1{,}05^4$:

$$
1{,}05^4 \cdot 2\,100\ \mathrm{kr} \approx 2\,553\ \mathrm{kr}
$$

På räknaren: `1.05^4*2100`

**Svar:** Cirka 2 553 kr
:::
:::

::: variant el
**En verkstad betalar 14 000 kr per år i elnätsavgift. Avgiften höjs med 6 % varje år. Hur stor är avgiften efter tre år? Avrunda till hela kronor.**

::: handskrift
typ: ma1a-upprepad
variant: el
:::

::: textlosning
Förändringsfaktorn är

$$
100\ \% + 6\ \% = 106\ \% = 1{,}06
$$

De 6 procenten räknas varje gång på det värde som gäller just då. Värdet ändras tre gånger, så faktorn ska vara med tre gånger. Den totala förändringsfaktorn är $1{,}06^3$:

$$
1{,}06^3 \cdot 14\,000\ \mathrm{kr} \approx 16\,674\ \mathrm{kr}
$$

På räknaren: `1.06^3*14000`

**Svar:** Cirka 16 674 kr
:::
:::

::: variant fordon
**En verkstad tar 1 100 kr per timme. Timpriset höjs med 4 % varje år. Vilket är timpriset efter fyra år? Avrunda till hela kronor.**

::: handskrift
typ: ma1a-upprepad
variant: fordon
:::

::: textlosning
Förändringsfaktorn är

$$
100\ \% + 4\ \% = 104\ \% = 1{,}04
$$

De 4 procenten räknas varje gång på det värde som gäller just då. Värdet ändras fyra gånger, så faktorn ska vara med fyra gånger. Den totala förändringsfaktorn är $1{,}04^4$:

$$
1{,}04^4 \cdot 1\,100\ \mathrm{kr} \approx 1\,287\ \mathrm{kr}
$$

På räknaren: `1.04^4*1100`

**Svar:** Cirka 1 287 kr
:::
:::

::: variant frisor
**En salong betalar 14 000 kr i månadshyra för lokalen. Hyran höjs med 3 % varje år. Vad är månadshyran efter fem år? Avrunda till hela kronor.**

::: handskrift
typ: ma1a-upprepad
variant: frisor
:::

::: textlosning
Förändringsfaktorn är

$$
100\ \% + 3\ \% = 103\ \% = 1{,}03
$$

De 3 procenten räknas varje gång på det värde som gäller just då. Värdet ändras fem gånger, så faktorn ska vara med fem gånger. Den totala förändringsfaktorn är $1{,}03^5$:

$$
1{,}03^5 \cdot 14\,000\ \mathrm{kr} \approx 16\,230\ \mathrm{kr}
$$

På räknaren: `1.03^5*14000`

**Svar:** Cirka 16 230 kr
:::
:::

::: variant handel
**En webbutik får 2 500 beställningar i månaden. Antalet ökar med 8 % varje månad. Hur många beställningar får webbutiken i månaden efter fyra månader? Avrunda till ett heltal.**

::: handskrift
typ: ma1a-upprepad
variant: handel
:::

::: textlosning
Förändringsfaktorn är

$$
100\ \% + 8\ \% = 108\ \% = 1{,}08
$$

De 8 procenten räknas varje gång på det värde som gäller just då. Värdet ändras fyra gånger, så faktorn ska vara med fyra gånger. Den totala förändringsfaktorn är $1{,}08^4$:

$$
1{,}08^4 \cdot 2\,500\ \text{beställningar} \approx 3\,401\ \text{beställningar}
$$

På räknaren: `1.08^4*2500`

**Svar:** Cirka 3 401 beställningar
:::
:::

::: variant hotell
**Ett dubbelrum kostar 1 300 kr per natt. Priset höjs med 4 % varje år. Vad kostar rummet per natt efter tre år? Avrunda till hela kronor.**

::: handskrift
typ: ma1a-upprepad
variant: hotell
:::

::: textlosning
Förändringsfaktorn är

$$
100\ \% + 4\ \% = 104\ \% = 1{,}04
$$

De 4 procenten räknas varje gång på det värde som gäller just då. Värdet ändras tre gånger, så faktorn ska vara med tre gånger. Den totala förändringsfaktorn är $1{,}04^3$:

$$
1{,}04^3 \cdot 1\,300\ \mathrm{kr} \approx 1\,462\ \mathrm{kr}
$$

På räknaren: `1.04^3*1300`

**Svar:** Cirka 1 462 kr
:::
:::

::: variant industri
**En fabrik köper en maskin för 850 000 kr. Värdet minskar med 15 % varje år. Vad är maskinen värd efter tre år? Avrunda till hela kronor.**

::: handskrift
typ: ma1a-upprepad
variant: industri
:::

::: textlosning
Förändringsfaktorn är

$$
100\ \% - 15\ \% = 85\ \% = 0{,}85
$$

De 15 procenten räknas varje gång på det värde som gäller just då. Värdet ändras tre gånger, så faktorn ska vara med tre gånger. Den totala förändringsfaktorn är $0{,}85^3$:

$$
0{,}85^3 \cdot 850\,000\ \mathrm{kr} \approx 522\,006\ \mathrm{kr}
$$

På räknaren: `0.85^3*850000`

**Svar:** Cirka 522 006 kr
:::
:::

::: variant natur
**En lantbrukare köper en traktor för 950 000 kr. Värdet minskar med 12 % varje år. Vad är traktorn värd efter fyra år? Avrunda till hela kronor.**

::: handskrift
typ: ma1a-upprepad
variant: natur
:::

::: textlosning
Förändringsfaktorn är

$$
100\ \% - 12\ \% = 88\ \% = 0{,}88
$$

De 12 procenten räknas varje gång på det värde som gäller just då. Värdet ändras fyra gånger, så faktorn ska vara med fyra gånger. Den totala förändringsfaktorn är $0{,}88^4$:

$$
0{,}88^4 \cdot 950\,000\ \mathrm{kr} \approx 569\,711\ \mathrm{kr}
$$

På räknaren: `0.88^4*950000`

**Svar:** Cirka 569 711 kr
:::
:::

::: variant restaurang
**En restaurang slänger 60 kg mat i veckan. Restaurangen arbetar för att minska matsvinnet, och det minskar med 10 % varje månad. Hur mycket mat slängs i veckan efter fem månader? Avrunda till hela kilogram.**

::: handskrift
typ: ma1a-upprepad
variant: restaurang
:::

::: textlosning
Förändringsfaktorn är

$$
100\ \% - 10\ \% = 90\ \% = 0{,}90
$$

De 10 procenten räknas varje gång på det värde som gäller just då. Värdet ändras fem gånger, så faktorn ska vara med fem gånger. Den totala förändringsfaktorn är $0{,}90^5$:

$$
0{,}90^5 \cdot 60\ \mathrm{kg} \approx 35\ \mathrm{kg}
$$

På räknaren: `0.90^5*60`

**Svar:** Cirka 35 kg
:::
:::

::: variant vvs
**Fjärrvärmen för ett flerbostadshus kostar 180 000 kr per år. Priset höjs med 6 % varje år. Vad kostar fjärrvärmen per år efter tre år? Avrunda till hela kronor.**

::: handskrift
typ: ma1a-upprepad
variant: vvs
:::

::: textlosning
Förändringsfaktorn är

$$
100\ \% + 6\ \% = 106\ \% = 1{,}06
$$

De 6 procenten räknas varje gång på det värde som gäller just då. Värdet ändras tre gånger, så faktorn ska vara med tre gånger. Den totala förändringsfaktorn är $1{,}06^3$:

$$
1{,}06^3 \cdot 180\,000\ \mathrm{kr} \approx 214\,383\ \mathrm{kr}
$$

På räknaren: `1.06^3*180000`

**Svar:** Cirka 214 383 kr
:::
:::

::: variant vard
**I en kommun har 1 200 personer hemtjänst. Antalet ökar med 3 % varje år. Hur många personer har hemtjänst efter fem år? Avrunda till ett heltal.**

::: handskrift
typ: ma1a-upprepad
variant: vard
:::

::: textlosning
Förändringsfaktorn är

$$
100\ \% + 3\ \% = 103\ \% = 1{,}03
$$

De 3 procenten räknas varje gång på det värde som gäller just då. Värdet ändras fem gånger, så faktorn ska vara med fem gånger. Den totala förändringsfaktorn är $1{,}03^5$:

$$
1{,}03^5 \cdot 1\,200\ \text{personer} \approx 1\,391\ \text{personer}
$$

På räknaren: `1.03^5*1200`

**Svar:** Cirka 1 391 personer
:::
:::
:::

## Tillbaka till ursprunget

I avsnitt 4.4 räknade vi baklänges från priset med moms till priset utan moms.
Vi delade med förändringsfaktorn. På samma sätt kan vi räkna baklänges från
vilken förändring som helst.

En jacka kostar 500 kr efter en höjning med 25 %. Vad kostade den innan? Det
gamla priset gånger 1,25 är 500 kr. För att komma tillbaka delar vi därför
med 1,25:

$$
\dfrac{500\ \mathrm{kr}}{1{,}25} = 400\ \mathrm{kr}
$$

::: figur
<svg viewBox="0 0 300 150" width="335" height="168" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, sans-serif" role="img" aria-label="Två rutor, gamla värdet 400 kronor och nya värdet 500 kronor. En pil från det gamla till det nya värdet är märkt gånger 1,25. En pil tillbaka är märkt delat med 1,25."><rect x="4" y="46" width="94" height="58" rx="6" fill="#8fb8e3" stroke="#1f2933" stroke-width="1.8"/><text x="51" y="70" font-size="16" text-anchor="middle" font-weight="600" fill="#1f2933">gamla</text><text x="51" y="92" font-size="16" text-anchor="middle" font-weight="600" fill="#1f2933">400 kr</text><rect x="202" y="46" width="94" height="58" rx="6" fill="#f2b48a" stroke="#1f2933" stroke-width="1.8"/><text x="249" y="70" font-size="16" text-anchor="middle" font-weight="600" fill="#1f2933">nya</text><text x="249" y="92" font-size="16" text-anchor="middle" font-weight="600" fill="#1f2933">500 kr</text><line x1="104" y1="62" x2="187" y2="62" stroke="#1f5fa8" stroke-width="2.6"/><polygon points="186,56 196,62 186,68" fill="#1f5fa8"/><text x="150" y="46" font-size="17" text-anchor="middle" font-weight="600" fill="#1f5fa8">· 1,25</text><line x1="196" y1="88" x2="113" y2="88" stroke="#b8480f" stroke-width="2.6"/><polygon points="114,82 104,88 114,94" fill="#b8480f"/><text x="150" y="116" font-size="16" text-anchor="middle" font-weight="600" fill="#b8480f">delat med</text><text x="150" y="137" font-size="17" text-anchor="middle" font-weight="600" fill="#b8480f">1,25</text></svg>

Framåt multiplicerar vi med förändringsfaktorn. Bakåt delar vi med den.
:::

Det går inte att dra bort 25 % från 500 kr. Då räknar vi på det nya priset
och får 375 kr, men höjningen räknades på det gamla priset.

::: formel "Värdet före förändringen"
$$
\text{gamla värdet} = \dfrac{\text{nya värdet}}{\text{förändringsfaktorn}}
$$

Har värdet ändrats flera gånger delar vi med den totala förändringsfaktorn.
Ett pris som först höjts med 10 % och sedan med 20 % har
$1{,}10 \cdot 1{,}20 = 1{,}32$. Är det nya priset 660 kr var det gamla
$\dfrac{660\ \mathrm{kr}}{1{,}32} = 500\ \mathrm{kr}$.
:::

::: exempel "Exempel 3 — Värdet före förändringen (Mellan)"
hjälpmedel: räknare
::: variant standard
**Efter en höjning med 8 % kostar ett gymkort 3 240 kr per år. Vad kostade gymkortet före höjningen?**

::: handskrift
typ: ma1a-ursprung
variant: standard
:::

::: textlosning
Förändringsfaktorn är

$$
100\ \% + 8\ \% = 108\ \% = 1{,}08
$$

Procenten räknas på det gamla värdet, som vi inte känner. Det gamla värdet gånger 1,08 är 3 240 kr. Då får vi det gamla värdet genom att dela med 1,08:

$$
\text{gamla värdet} = \dfrac{3\,240\ \mathrm{kr}}{1{,}08} = 3\,000\ \mathrm{kr}
$$

Kontroll: $1{,}08 \cdot 3\,000\ \mathrm{kr} = 3\,240\ \mathrm{kr}$.

**Svar:** 3 000 kr
:::
:::

::: variant barn
**Efter en löneökning med 4 % tjänar en barnskötare 28 600 kr i månaden. Vad var lönen före ökningen?**

::: handskrift
typ: ma1a-ursprung
variant: barn
:::

::: textlosning
Förändringsfaktorn är

$$
100\ \% + 4\ \% = 104\ \% = 1{,}04
$$

Procenten räknas på det gamla värdet, som vi inte känner. Det gamla värdet gånger 1,04 är 28 600 kr. Då får vi det gamla värdet genom att dela med 1,04:

$$
\text{gamla värdet} = \dfrac{28\,600\ \mathrm{kr}}{1{,}04} = 27\,500\ \mathrm{kr}
$$

Kontroll: $1{,}04 \cdot 27\,500\ \mathrm{kr} = 28\,600\ \mathrm{kr}$.

**Svar:** 27 500 kr
:::
:::

::: variant bygg
**Efter en höjning med 15 % kostar en pall isolering 4 600 kr. Vad kostade pallen före höjningen?**

::: handskrift
typ: ma1a-ursprung
variant: bygg
:::

::: textlosning
Förändringsfaktorn är

$$
100\ \% + 15\ \% = 115\ \% = 1{,}15
$$

Procenten räknas på det gamla värdet, som vi inte känner. Det gamla värdet gånger 1,15 är 4 600 kr. Då får vi det gamla värdet genom att dela med 1,15:

$$
\text{gamla värdet} = \dfrac{4\,600\ \mathrm{kr}}{1{,}15} = 4\,000\ \mathrm{kr}
$$

Kontroll: $1{,}15 \cdot 4\,000\ \mathrm{kr} = 4\,600\ \mathrm{kr}$.

**Svar:** 4 000 kr
:::
:::

::: variant el
**Efter en sänkning med 20 % kostar en solcellspanel 1 840 kr. Vad kostade panelen före sänkningen?**

::: handskrift
typ: ma1a-ursprung
variant: el
:::

::: textlosning
Förändringsfaktorn är

$$
100\ \% - 20\ \% = 80\ \% = 0{,}80
$$

Procenten räknas på det gamla värdet, som vi inte känner. Det gamla värdet gånger 0,80 är 1 840 kr. Då får vi det gamla värdet genom att dela med 0,80:

$$
\text{gamla värdet} = \dfrac{1\,840\ \mathrm{kr}}{0{,}80} = 2\,300\ \mathrm{kr}
$$

Kontroll: $0{,}80 \cdot 2\,300\ \mathrm{kr} = 1\,840\ \mathrm{kr}$.

**Svar:** 2 300 kr
:::
:::

::: variant fordon
**En bil har minskat i värde med 30 % och är nu värd 168 000 kr. Vad var bilen värd från början?**

::: handskrift
typ: ma1a-ursprung
variant: fordon
:::

::: textlosning
Förändringsfaktorn är

$$
100\ \% - 30\ \% = 70\ \% = 0{,}70
$$

Procenten räknas på det gamla värdet, som vi inte känner. Det gamla värdet gånger 0,70 är 168 000 kr. Då får vi det gamla värdet genom att dela med 0,70:

$$
\text{gamla värdet} = \dfrac{168\,000\ \mathrm{kr}}{0{,}70} = 240\,000\ \mathrm{kr}
$$

Kontroll: $0{,}70 \cdot 240\,000\ \mathrm{kr} = 168\,000\ \mathrm{kr}$.

**Svar:** 240 000 kr
:::
:::

::: variant frisor
**Efter en höjning med 6 % kostar en permanent 1 590 kr. Vad kostade den före höjningen?**

::: handskrift
typ: ma1a-ursprung
variant: frisor
:::

::: textlosning
Förändringsfaktorn är

$$
100\ \% + 6\ \% = 106\ \% = 1{,}06
$$

Procenten räknas på det gamla värdet, som vi inte känner. Det gamla värdet gånger 1,06 är 1 590 kr. Då får vi det gamla värdet genom att dela med 1,06:

$$
\text{gamla värdet} = \dfrac{1\,590\ \mathrm{kr}}{1{,}06} = 1\,500\ \mathrm{kr}
$$

Kontroll: $1{,}06 \cdot 1\,500\ \mathrm{kr} = 1\,590\ \mathrm{kr}$.

**Svar:** 1 500 kr
:::
:::

::: variant handel
**På rean kostar en klänning 840 kr efter 30 % rabatt. Vad är det ordinarie priset?**

::: handskrift
typ: ma1a-ursprung
variant: handel
:::

::: textlosning
Förändringsfaktorn är

$$
100\ \% - 30\ \% = 70\ \% = 0{,}70
$$

Procenten räknas på det gamla värdet, som vi inte känner. Det gamla värdet gånger 0,70 är 840 kr. Då får vi det gamla värdet genom att dela med 0,70:

$$
\text{gamla värdet} = \dfrac{840\ \mathrm{kr}}{0{,}70} = 1\,200\ \mathrm{kr}
$$

Kontroll: $0{,}70 \cdot 1\,200\ \mathrm{kr} = 840\ \mathrm{kr}$.

**Svar:** 1 200 kr
:::
:::

::: variant hotell
**Med 25 % rabatt kostar en hotellnatt 975 kr. Vad kostar natten utan rabatt?**

::: handskrift
typ: ma1a-ursprung
variant: hotell
:::

::: textlosning
Förändringsfaktorn är

$$
100\ \% - 25\ \% = 75\ \% = 0{,}75
$$

Procenten räknas på det gamla värdet, som vi inte känner. Det gamla värdet gånger 0,75 är 975 kr. Då får vi det gamla värdet genom att dela med 0,75:

$$
\text{gamla värdet} = \dfrac{975\ \mathrm{kr}}{0{,}75} = 1\,300\ \mathrm{kr}
$$

Kontroll: $0{,}75 \cdot 1\,300\ \mathrm{kr} = 975\ \mathrm{kr}$.

**Svar:** 1 300 kr
:::
:::

::: variant industri
**I ett fabrikslager står 560 pallar. Det är 12 % fler än förra månaden. Hur många pallar stod i lagret förra månaden?**

::: handskrift
typ: ma1a-ursprung
variant: industri
:::

::: textlosning
Förändringsfaktorn är

$$
100\ \% + 12\ \% = 112\ \% = 1{,}12
$$

Procenten räknas på det gamla värdet, som vi inte känner. Det gamla värdet gånger 1,12 är 560 pallar. Då får vi det gamla värdet genom att dela med 1,12:

$$
\text{gamla värdet} = \dfrac{560\ \text{pallar}}{1{,}12} = 500\ \text{pallar}
$$

Kontroll: $1{,}12 \cdot 500\ \text{pallar} = 560\ \text{pallar}$.

**Svar:** 500 pallar
:::
:::

::: variant natur
**Efter en torr sommar blev potatisskörden 10 % mindre än vanligt, 31 500 kg per hektar. Hur stor är en vanlig skörd per hektar?**

::: handskrift
typ: ma1a-ursprung
variant: natur
:::

::: textlosning
Förändringsfaktorn är

$$
100\ \% - 10\ \% = 90\ \% = 0{,}90
$$

Procenten räknas på det gamla värdet, som vi inte känner. Det gamla värdet gånger 0,90 är 31 500 kg. Då får vi det gamla värdet genom att dela med 0,90:

$$
\text{gamla värdet} = \dfrac{31\,500\ \mathrm{kg}}{0{,}90} = 35\,000\ \mathrm{kg}
$$

Kontroll: $0{,}90 \cdot 35\,000\ \mathrm{kg} = 31\,500\ \mathrm{kg}$.

**Svar:** 35 000 kg
:::
:::

::: variant restaurang
**Efter en höjning med 15 % betalar en restaurang 138 kr för ett kilo smör. Vad kostade smöret före höjningen?**

::: handskrift
typ: ma1a-ursprung
variant: restaurang
:::

::: textlosning
Förändringsfaktorn är

$$
100\ \% + 15\ \% = 115\ \% = 1{,}15
$$

Procenten räknas på det gamla värdet, som vi inte känner. Det gamla värdet gånger 1,15 är 138 kr. Då får vi det gamla värdet genom att dela med 1,15:

$$
\text{gamla värdet} = \dfrac{138\ \mathrm{kr}}{1{,}15} = 120\ \mathrm{kr}
$$

Kontroll: $1{,}15 \cdot 120\ \mathrm{kr} = 138\ \mathrm{kr}$.

**Svar:** 120 kr
:::
:::

::: variant vvs
**Efter en höjning med 8 % kostar en varmvattenberedare 9 720 kr. Vad kostade den före höjningen?**

::: handskrift
typ: ma1a-ursprung
variant: vvs
:::

::: textlosning
Förändringsfaktorn är

$$
100\ \% + 8\ \% = 108\ \% = 1{,}08
$$

Procenten räknas på det gamla värdet, som vi inte känner. Det gamla värdet gånger 1,08 är 9 720 kr. Då får vi det gamla värdet genom att dela med 1,08:

$$
\text{gamla värdet} = \dfrac{9\,720\ \mathrm{kr}}{1{,}08} = 9\,000\ \mathrm{kr}
$$

Kontroll: $1{,}08 \cdot 9\,000\ \mathrm{kr} = 9\,720\ \mathrm{kr}$.

**Svar:** 9 000 kr
:::
:::

::: variant vard
**Efter en löneökning med 3 % tjänar en undersköterska 31 930 kr i månaden. Vad var lönen före ökningen?**

::: handskrift
typ: ma1a-ursprung
variant: vard
:::

::: textlosning
Förändringsfaktorn är

$$
100\ \% + 3\ \% = 103\ \% = 1{,}03
$$

Procenten räknas på det gamla värdet, som vi inte känner. Det gamla värdet gånger 1,03 är 31 930 kr. Då får vi det gamla värdet genom att dela med 1,03:

$$
\text{gamla värdet} = \dfrac{31\,930\ \mathrm{kr}}{1{,}03} = 31\,000\ \mathrm{kr}
$$

Kontroll: $1{,}03 \cdot 31\,000\ \mathrm{kr} = 31\,930\ \mathrm{kr}$.

**Svar:** 31 000 kr
:::
:::
:::

## Upp och ned igen

Vad händer om ett pris höjs och sedan sänks med lika många procent?

::: exempel "Exempel 4 — Upp och ned igen (Mellan)"
hjälpmedel: utan
**a) Ett pris höjs med 20 % och sänks sedan med 20 %. Hur många procent har priset förändrats totalt?<br>b) Ett annat pris sänks med 20 %. Med hur många procent måste det nya priset höjas för att bli lika stort som från början?**

::: handskrift
typ: ma1a-uppned
:::

::: textlosning
**a)** Höjningen har förändringsfaktorn 1,20 och sänkningen 0,80. Den totala förändringsfaktorn är

$$
1{,}20 \cdot 0{,}80 = 0{,}96 = 96\ \%
$$

Vi jämför med de 100 % vi hade från början:

$$
100\ \% - 96\ \% = 4\ \%
$$

**Svar:** Minskning med 4 %

**b)** Säg att priset är 100 kr från början. Efter sänkningen är det 80 kr. Det ska alltså höjas från 80 kr till 100 kr, och höjningen räknas på 80 kr. Förändringsfaktorn är det nya värdet delat med det gamla:

$$
\dfrac{100}{80} = \dfrac{10}{8} = 1{,}25 = 125\ \%
$$

$$
125\ \% - 100\ \% = 25\ \%
$$

Kontroll: 25 % av 80 kr är 20 kr, och $80 + 20 = 100$.

**Svar:** Med 25 %
:::
:::

Figuren visar vad som händer i a) om priset är 100 kr från början.

::: figur
<svg viewBox="0 0 300 214" width="335" height="239" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, sans-serif" role="img" aria-label="Tre staplar. Från början är priset 100 kronor. Höjningen med 20 procent är 20 kronor och ger priset 120 kronor. Sänkningen med 20 procent är 24 kronor och ger priset 96 kronor."><text x="14" y="20" font-size="17" text-anchor="start" font-weight="600" fill="#1f5fa8">från början: 100 kr</text><rect x="14" y="30" width="220" height="32" fill="#8fb8e3" stroke="#1f2933" stroke-width="1.8"/><text x="14" y="90" font-size="17" text-anchor="start" font-weight="600" fill="#1f5fa8">efter höjningen: 120 kr</text><rect x="14" y="100" width="220" height="32" fill="#8fb8e3" stroke="#1f2933" stroke-width="1.8"/><rect x="234.00000000000003" y="100" width="44" height="32" fill="#f2b48a" stroke="#1f2933" stroke-width="1.8"/><text x="256" y="122" font-size="17" text-anchor="middle" font-weight="600" fill="#1f2933">+20</text><text x="14" y="160" font-size="17" text-anchor="start" font-weight="600" fill="#1f5fa8">efter sänkningen: 96 kr</text><rect x="225.20000000000002" y="170" width="52.8" height="32" fill="none" stroke="#1f2933" stroke-width="1.8" stroke-dasharray="5 4"/><rect x="14" y="170" width="211.2" height="32" fill="#8fb8e3" stroke="#1f2933" stroke-width="1.8"/><text x="251.60000000000002" y="192" font-size="17" text-anchor="middle" font-weight="600" fill="#b8480f">−24</text></svg>

Höjningen är 20 % av 100 kr. Sänkningen är 20 % av 120 kr, och det är mer.
:::

::: sammanfattning "Sammanfattning"
::: sampunkt "Flera förändringar"
- Varje förändring räknas på det nya värdet.
- **Total förändringsfaktor:** multiplicera faktorerna med varandra.
- +10 % och sedan −20 %: 1,10 · 0,80 = 0,88.
:::

::: sampunkt "Total förändring i procent"
- Skriv den totala faktorn i procentform och jämför med 100 %.
- 0,88 = 88 %: minskning med 12 %.
- Lägg aldrig ihop procenten: +20 % och −20 % ger −4 %.
:::

::: sampunkt "Samma förändring flera gånger"
- Faktorn upphöjd till antalet gånger.
- 3 % per år i 4 år: $1{,}03^4 \approx 1{,}126$.
- Det är en ökning med cirka 12,6 %.
:::

::: sampunkt "Tillbaka till ursprunget"
- Dela det nya värdet med förändringsfaktorn.
- 500 kr efter +25 %: $\dfrac{500\ \mathrm{kr}}{1{,}25} = 400\ \mathrm{kr}$.
- Kontrollera: 1,25 · 400 = 500.
:::
:::
