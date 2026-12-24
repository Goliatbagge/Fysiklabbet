---
id: ma2a-2.4
title: Grafisk lösning av ekvationssystem
course: Matematik nivå 2a
chapter: Räta linjer och ekvationssystem
chapterNumber: 2
section: '2.4'
---

# Grafisk lösning av ekvationssystem

I avsnitt 2.1 räknade vi ut när två erbjudanden kostar lika mycket. I ett koordinatsystem möts deras
linjer då i en punkt. Den punkten stämmer i båda formlerna. Här lär du dig att hitta en sådan punkt genom att rita, för hand och med GeoGebra. Du får också
se att det inte alltid finns någon.

## Två ekvationer samtidigt

Ekvationen $y = x + 2$ har två obekanta tal, $x$ och $y$. Den har oändligt många lösningar, för
varje punkt på linjen stämmer. Detsamma gäller $y = -2x + 8$. Men finns det något $x$ som
ger samma $y$ i båda?

| $x$ | $0$ | $1$ | $2$ | $3$ |
|---|---|---|---|---|
| $y = x + 2$ | $2$ | $3$ | $\mathbf{4}$ | $5$ |
| $y = -2x + 8$ | $8$ | $6$ | $\mathbf{4}$ | $2$ |

Ja, när $x = 2$ är $y = 4$ i båda. I figuren är det punkten $(2, 4)$, där linjerna skär varandra. Den kallas
**skärningspunkt**.

::: figur
<svg viewBox="-28 -314 286 336" width="352" height="414" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="Linjerna y = x + 2 och y = −2x + 8 i samma koordinatsystem. De skär varandra i punkten (2, 4)."><line x1="0" y1="0" x2="0" y2="-288" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="36" y1="0" x2="36" y2="-288" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="72" y1="0" x2="72" y2="-288" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="108" y1="0" x2="108" y2="-288" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="144" y1="0" x2="144" y2="-288" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="180" y1="0" x2="180" y2="-288" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0" y1="0" x2="180" y2="0" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0" y1="-36" x2="180" y2="-36" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0" y1="-72" x2="180" y2="-72" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0" y1="-108" x2="180" y2="-108" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0" y1="-144" x2="180" y2="-144" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0" y1="-180" x2="180" y2="-180" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0" y1="-216" x2="180" y2="-216" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0" y1="-252" x2="180" y2="-252" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0" y1="-288" x2="180" y2="-288" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0" y1="0" x2="198" y2="0" stroke="#1f2530" stroke-width="1.6"/><polygon points="207,0 197,-4.5 197,4.5" fill="#1f2530"/><line x1="0" y1="0" x2="0" y2="-300" stroke="#1f2530" stroke-width="1.6"/><polygon points="0,-309 -4.5,-299 4.5,-299" fill="#1f2530"/><text x="206" y="-9" font-size="16" text-anchor="end" fill="#1f2530"><tspan font-style="italic">x</tspan></text><text x="9" y="-298" font-size="16" text-anchor="start" fill="#1f2530"><tspan font-style="italic">y</tspan></text><text x="36" y="17" font-size="14" text-anchor="middle" fill="#1f2530">1</text><text x="72" y="17" font-size="14" text-anchor="middle" fill="#1f2530">2</text><text x="108" y="17" font-size="14" text-anchor="middle" fill="#1f2530">3</text><text x="144" y="17" font-size="14" text-anchor="middle" fill="#1f2530">4</text><text x="180" y="17" font-size="14" text-anchor="middle" fill="#1f2530">5</text><text x="-6" y="-31" font-size="14" text-anchor="end" fill="#1f2530">1</text><text x="-6" y="-67" font-size="14" text-anchor="end" fill="#1f2530">2</text><text x="-6" y="-103" font-size="14" text-anchor="end" fill="#1f2530">3</text><text x="-6" y="-139" font-size="14" text-anchor="end" fill="#1f2530">4</text><text x="-6" y="-175" font-size="14" text-anchor="end" fill="#1f2530">5</text><text x="-6" y="-211" font-size="14" text-anchor="end" fill="#1f2530">6</text><text x="-6" y="-247" font-size="14" text-anchor="end" fill="#1f2530">7</text><text x="-6" y="-283" font-size="14" text-anchor="end" fill="#1f2530">8</text><line x1="0" y1="-72" x2="180" y2="-252" stroke="#1f5fa8" stroke-width="2.6"/><line x1="0" y1="-288" x2="144" y2="0" stroke="#c8324a" stroke-width="2.6"/><circle cx="72" cy="-144" r="5" fill="#1f2530"/><text x="85" y="-138" font-size="14" text-anchor="start" fill="#1f2530">(2, 4)</text><text x="186" y="-247" font-size="14" text-anchor="start" fill="#1f5fa8"><tspan font-style="italic">y</tspan> = <tspan font-style="italic">x</tspan> + 2</text><text x="136" y="-40" font-size="14" text-anchor="start" fill="#c8324a"><tspan font-style="italic">y</tspan> = −2<tspan font-style="italic">x</tspan> + 8</text></svg>
:::

::: formel "Ekvationssystem"
Två ekvationer som ska stämma samtidigt kallas ett **ekvationssystem**. De skrivs med en klammer framför:

$$
\begin{cases}
y = x + 2 \\
y = -2x + 8
\end{cases}
$$

**Lösningen** är det $x$ och det $y$ som stämmer i båda ekvationerna. Här är den $x = 2$ och $y = 4$.
:::

::: formel "Lös ett ekvationssystem grafiskt"
**1.** Rita båda linjerna i samma koordinatsystem.

**2.** Läs av skärningspunkten. Det första talet är $x$ och det andra är $y$.

**3.** Kontrollera genom att sätta in punkten i **båda** ekvationerna.
:::

Kontrollen är viktig, för det är lätt att läsa av lite fel.

::: exempel "Exempel 1 — Rita linjerna (Grund)"
hjälpmedel: utan
**Lös ekvationssystemet grafiskt.**

$$
\begin{cases}
y = 2x - 1 \\
y = -x + 5
\end{cases}
$$

::: handskrift
typ: ma2a-sysgrafiskt
:::

::: textlosning
Den första linjen har $m = -1$ och $k = 2$. Vi börjar i $(0, -1)$ och går 2 steg uppåt för varje steg åt höger.

Den andra linjen har $m = 5$ och $k = -1$. Vi börjar i $(0, 5)$ och går 1 steg nedåt för varje steg åt höger.

Linjerna skär varandra i punkten $(2, 3)$. Vi kontrollerar den i båda ekvationerna:

$$
2 \cdot 2 - 1 = 3
$$

$$
-2 + 5 = 3
$$

Båda ger $y = 3$, så punkten stämmer.

**Svar:** $x = 2$ och $y = 3$
:::
:::

::: exempel "Exempel 2 — Från figur till ekvationssystem (Mellan)"
hjälpmedel: utan
**Figuren visar två linjer.<br>a)&nbsp;Vilket ekvationssystem visar figuren?<br>b)&nbsp;Vilken lösning har systemet?**

::: figur
<svg viewBox="-119 -164 241 191" width="297" height="235" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="Två linjer. Linje A skär y-axeln i 4 och går 1 steg uppåt när man går 1 steg åt höger. Linje B skär y-axeln i 1 och går 1 steg nedåt när man går 2 steg åt höger."><line x1="-115" y1="23" x2="-115" y2="-138" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="-92" y1="23" x2="-92" y2="-138" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="-69" y1="23" x2="-69" y2="-138" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="-46" y1="23" x2="-46" y2="-138" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="-23" y1="23" x2="-23" y2="-138" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0" y1="23" x2="0" y2="-138" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="23" y1="23" x2="23" y2="-138" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="46" y1="23" x2="46" y2="-138" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="69" y1="23" x2="69" y2="-138" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="92" y1="23" x2="92" y2="-138" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="-115" y1="23" x2="92" y2="23" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="-115" y1="0" x2="92" y2="0" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="-115" y1="-23" x2="92" y2="-23" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="-115" y1="-46" x2="92" y2="-46" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="-115" y1="-69" x2="92" y2="-69" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="-115" y1="-92" x2="92" y2="-92" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="-115" y1="-115" x2="92" y2="-115" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="-115" y1="-138" x2="92" y2="-138" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="-115" y1="0" x2="110" y2="0" stroke="#1f2530" stroke-width="1.6"/><polygon points="119,0 109,-4.5 109,4.5" fill="#1f2530"/><line x1="0" y1="23" x2="0" y2="-150" stroke="#1f2530" stroke-width="1.6"/><polygon points="0,-159 -4.5,-149 4.5,-149" fill="#1f2530"/><text x="118" y="-9" font-size="16" text-anchor="end" fill="#1f2530"><tspan font-style="italic">x</tspan></text><text x="9" y="-148" font-size="16" text-anchor="start" fill="#1f2530"><tspan font-style="italic">y</tspan></text><text x="-69" y="17" font-size="14" text-anchor="middle" fill="#1f2530">−3</text><text x="-46" y="17" font-size="14" text-anchor="middle" fill="#1f2530">−2</text><text x="-23" y="17" font-size="14" text-anchor="middle" fill="#1f2530">−1</text><text x="23" y="17" font-size="14" text-anchor="middle" fill="#1f2530">1</text><text x="46" y="17" font-size="14" text-anchor="middle" fill="#1f2530">2</text><text x="-6" y="-41" font-size="14" text-anchor="end" fill="#1f2530">2</text><text x="-6" y="-64" font-size="14" text-anchor="end" fill="#1f2530">3</text><text x="-6" y="-110" font-size="14" text-anchor="end" fill="#1f2530">5</text><text x="-6" y="-133" font-size="14" text-anchor="end" fill="#1f2530">6</text><text x="7" y="-82" font-size="14" text-anchor="start" fill="#1f2530">4</text><text x="7" y="-28" font-size="14" text-anchor="start" fill="#1f2530">1</text><text x="-89" y="17" font-size="14" text-anchor="middle" fill="#1f2530">−4</text><line x1="-115" y1="23" x2="46" y2="-138" stroke="#1f5fa8" stroke-width="2.6"/><line x1="-115" y1="-80.5" x2="92" y2="23" stroke="#c8324a" stroke-width="2.6"/><text x="54" y="-124" font-size="16" text-anchor="start" fill="#1f5fa8" font-weight="600">A</text><text x="-109" y="-89.5" font-size="16" text-anchor="start" fill="#c8324a" font-weight="600">B</text></svg>
:::

::: handskrift
typ: ma2a-sysavlas
:::

::: textlosning
**a)** Linje A skär *y*-axeln i 4, så $m = 4$. När vi går 1 steg åt höger går linjen 1 steg uppåt, så $k = 1$. Ekvationen är $y = x + 4$.

Linje B skär *y*-axeln i 1, så $m = 1$. När vi går 2 steg åt höger går linjen 1 steg nedåt:

$$
k = \dfrac{-1}{2} = -0{,}5
$$

Ekvationen är $y = -0{,}5x + 1$.

**Svar:**

$$
\begin{cases}
y = x + 4 \\
y = -0{,}5x + 1
\end{cases}
$$

**b)** Linjerna skär varandra i punkten $(-2, 2)$. Vi kontrollerar den i båda ekvationerna:

$$
-2 + 4 = 2
$$

$$
-0{,}5 \cdot (-2) + 1 = 1 + 1 = 2
$$

**Svar:** $x = -2$ och $y = 2$
:::
:::

## Hur många lösningar finns det?

Två räta linjer kan ligga på tre olika sätt:

::: figur
<svg viewBox="-8 -100 340 150" width="418" height="184" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="Tre fall. En lösning: linjerna skär varandra i en punkt. Ingen lösning: linjerna är parallella. Oändligt många lösningar: linjerna ligger på varandra."><line x1="0" y1="0" x2="92" y2="0" stroke="#1f2530" stroke-width="1.5"/><polygon points="99,0 90,-4 90,4" fill="#1f2530"/><line x1="0" y1="0" x2="0" y2="-90" stroke="#1f2530" stroke-width="1.5"/><polygon points="0,-97 -4,-88 4,-88" fill="#1f2530"/><line x1="0" y1="-15" x2="84" y2="-78" stroke="#1f5fa8" stroke-width="2.6"/><line x1="0" y1="-76" x2="84" y2="-20" stroke="#c8324a" stroke-width="2.6"/><circle cx="43.06" cy="-47.3" r="4.6" fill="#1f2530"/><text x="46" y="24" font-size="16" text-anchor="middle" fill="#1f2530" font-weight="600">En</text><text x="46" y="43" font-size="16" text-anchor="middle" fill="#1f2530" font-weight="600">lösning</text><line x1="115" y1="0" x2="207" y2="0" stroke="#1f2530" stroke-width="1.5"/><polygon points="214,0 205,-4 205,4" fill="#1f2530"/><line x1="115" y1="0" x2="115" y2="-90" stroke="#1f2530" stroke-width="1.5"/><polygon points="115,-97 111,-88 119,-88" fill="#1f2530"/><line x1="115" y1="-38" x2="199" y2="-88" stroke="#1f5fa8" stroke-width="2.6"/><line x1="115" y1="-10" x2="199" y2="-60" stroke="#c8324a" stroke-width="2.6"/><text x="161" y="24" font-size="16" text-anchor="middle" fill="#1f2530" font-weight="600">Ingen</text><text x="161" y="43" font-size="16" text-anchor="middle" fill="#1f2530" font-weight="600">lösning</text><line x1="230" y1="0" x2="322" y2="0" stroke="#1f2530" stroke-width="1.5"/><polygon points="329,0 320,-4 320,4" fill="#1f2530"/><line x1="230" y1="0" x2="230" y2="-90" stroke="#1f2530" stroke-width="1.5"/><polygon points="230,-97 226,-88 234,-88" fill="#1f2530"/><line x1="230" y1="-20" x2="314" y2="-74" stroke="#1f5fa8" stroke-width="6"/><line x1="230" y1="-20" x2="314" y2="-74" stroke="#c8324a" stroke-width="2.6" stroke-dasharray="9 7"/><text x="276" y="24" font-size="16" text-anchor="middle" fill="#1f2530" font-weight="600">Oändligt</text><text x="276" y="43" font-size="16" text-anchor="middle" fill="#1f2530" font-weight="600">många</text></svg>
:::

::: formel "Antal lösningar"
Skriv först båda ekvationerna som $y = kx + m$. Jämför sedan $k$ och $m$.

- **Olika $k$**: linjerna skär varandra i en punkt. Systemet har **en** lösning.
- **Samma $k$ men olika $m$**: linjerna är parallella. Systemet har **ingen** lösning.
- **Samma $k$ och samma $m$**: det är samma linje. Systemet har **oändligt många** lösningar.
:::

::: exempel "Exempel 3 — Hur många lösningar? (Mellan)"
hjälpmedel: utan
**Hur många lösningar har ekvationssystemet?**

$$
\text{a)}\quad \begin{cases}
y = 3x + 1 \\
y = 3x - 2
\end{cases}
$$

$$
\text{b)}\quad \begin{cases}
y = 2x + 4 \\
2y = 4x + 8
\end{cases}
$$

$$
\text{c)}\quad \begin{cases}
y = 2x + 4 \\
y = -2x + 4
\end{cases}
$$

::: handskrift
typ: ma2a-antallosn
:::

::: textlosning
**a)** Båda linjerna har $k = 3$, men $m$ är olika. Linjerna är parallella och skär aldrig varandra.

**Svar:** Ingen lösning

**b)** I den andra ekvationen står $2y$. Vi dividerar båda led med 2, så att $y$ står ensamt:

$$
\dfrac{2y}{\mathbf{2}} = \dfrac{4x + 8}{\mathbf{2}}
$$

$$
y = 2x + 4
$$

Nu ser vi att båda ekvationerna är samma linje. Varje punkt på linjen är en lösning.

**Svar:** Oändligt många lösningar

**c)** Linjerna har $k = 2$ och $k = -2$. När $k$ är olika skär linjerna varandra i en punkt. Här är det $(0, 4)$, eftersom båda har $m = 4$.

**Svar:** En lösning
:::
:::

## Skärningspunkten med GeoGebra

När talen är stora är det svårt att rita för hand. Då är GeoGebra till hjälp.

::: formel "Skärningspunkten i GeoGebra"
**1.** Skriv in båda formlerna, till exempel `f(x)=2x-1` och `g(x)=-x+5`. Skriv stora tal utan mellanslag.

**2.** Skriv `Skärning(f, g)`. GeoGebra svarar med punkten, här $(2, 3)$.

**3.** Tänk efter vad de två talen betyder i uppgiften.
:::

Syns inte linjerna? Zooma ut tills du ser båda.

::: exempel "Exempel 4 — När är de lika? (Mellan)"
hjälpmedel: geogebra
::: variant standard
**Lo har 5 400 kr på sitt konto och tar ut 250 kr varje vecka. Kim har 1 200 kr och sätter in 350 kr varje vecka. Efter $x$ veckor har de $y$ kr.<br>a)&nbsp;Skriv en formel för Los konto och en för Kims konto.<br>b)&nbsp;Efter hur många veckor har de lika mycket, och hur mycket har de då? Använd GeoGebra.**

::: handskrift
typ: ma2a-skarning
variant: standard
:::

::: textlosning
**a)** För Los konto minskar $y$ med 250 varje gång $x$ ökar med 1, så där är $k = -250$. För Kims konto ökar $y$ med 350.

**Svar:** Systemet är

$$
\begin{cases}
y = -250x + 5\,400 \\
y = 350x + 1\,200
\end{cases}
$$

**b)** Vi skriver in formlerna och kommandot i GeoGebra:

`f(x)=-250x+5400`<br>`g(x)=350x+1200`<br>`Skärning(f, g)`

GeoGebra ger punkten $(7, 3\,650)$. Talet 7 är antalet veckor och talet 3 650 är beloppet i kronor.

Kontroll: $-250 \cdot 7 + 5\,400 = 3\,650$ och $350 \cdot 7 + 1\,200 = 3\,650$.

**Svar:** Efter 7 veckor har båda 3 650 kr.
:::
:::

::: variant barn
**I en kommun finns två förskolor. Förskola A har 96 barn och får 4 färre varje år. Förskola B har 40 barn och får 4 fler varje år. Efter $x$ år är antalet barn $y$.<br>a)&nbsp;Skriv en formel för förskola A och en för förskola B.<br>b)&nbsp;Efter hur många år har de lika många barn, och hur många är det då? Använd GeoGebra.**

::: handskrift
typ: ma2a-skarning
variant: barn
:::

::: textlosning
**a)** För förskola A minskar $y$ med 4 varje gång $x$ ökar med 1, så där är $k = -4$. För förskola B ökar $y$ med 4.

**Svar:** Systemet är

$$
\begin{cases}
y = -4x + 96 \\
y = 4x + 40
\end{cases}
$$

**b)** Vi skriver in formlerna och kommandot i GeoGebra:

`f(x)=-4x+96`<br>`g(x)=4x+40`<br>`Skärning(f, g)`

GeoGebra ger punkten $(7, 68)$. Talet 7 är antalet år och talet 68 är antalet barn.

Kontroll: $-4 \cdot 7 + 96 = 68$ och $4 \cdot 7 + 40 = 68$.

**Svar:** Efter 7 år har båda 68 barn.
:::
:::

::: variant bygg
**På en byggarbetsplats ligger två högar med grus. Ur hög A tar man 12 ton om dagen. Till hög B kör man 8 ton om dagen. Från början är hög A 160 ton och hög B 40 ton. Efter $x$ dagar är mängden $y$ ton.<br>a)&nbsp;Skriv en formel för hög A och en för hög B.<br>b)&nbsp;Efter hur många dagar är högarna lika stora, och hur stora är de då? Använd GeoGebra.**

::: handskrift
typ: ma2a-skarning
variant: bygg
:::

::: textlosning
**a)** För hög A minskar $y$ med 12 varje gång $x$ ökar med 1, så där är $k = -12$. För hög B ökar $y$ med 8.

**Svar:** Systemet är

$$
\begin{cases}
y = -12x + 160 \\
y = 8x + 40
\end{cases}
$$

**b)** Vi skriver in formlerna och kommandot i GeoGebra:

`f(x)=-12x+160`<br>`g(x)=8x+40`<br>`Skärning(f, g)`

GeoGebra ger punkten $(6, 88)$. Talet 6 är antalet dagar och talet 88 är mängden i ton.

Kontroll: $-12 \cdot 6 + 160 = 88$ och $8 \cdot 6 + 40 = 88$.

**Svar:** Efter 6 dagar är båda högarna 88 ton.
:::
:::

::: variant el
**Batteri A innehåller 80 kWh och laddas ur med 6 kWh per timme. Batteri B innehåller 10 kWh och laddas med 8 kWh per timme. Efter $x$ timmar är energin $y$ kWh.<br>a)&nbsp;Skriv en formel för batteri A och en för batteri B.<br>b)&nbsp;Efter hur många timmar innehåller batterierna lika mycket energi, och hur mycket är det då? Använd GeoGebra.**

::: handskrift
typ: ma2a-skarning
variant: el
:::

::: textlosning
**a)** För batteri A minskar $y$ med 6 varje gång $x$ ökar med 1, så där är $k = -6$. För batteri B ökar $y$ med 8.

**Svar:** Systemet är

$$
\begin{cases}
y = -6x + 80 \\
y = 8x + 10
\end{cases}
$$

**b)** Vi skriver in formlerna och kommandot i GeoGebra:

`f(x)=-6x+80`<br>`g(x)=8x+10`<br>`Skärning(f, g)`

GeoGebra ger punkten $(5, 50)$. Talet 5 är antalet timmar och talet 50 är energin i kilowattimmar.

Kontroll: $-6 \cdot 5 + 80 = 50$ och $8 \cdot 5 + 10 = 50$.

**Svar:** Efter 5 timmar innehåller båda batterierna 50 kWh.
:::
:::

::: variant fordon
**En personbil är 550 km från Malmö och kör mot staden i 90 km/h. En lastbil är 40 km från Malmö och kör åt andra hållet på samma väg, i 80 km/h. Efter $x$ timmar är avståndet till Malmö $y$ km.<br>a)&nbsp;Skriv en formel för personbilen och en för lastbilen.<br>b)&nbsp;Efter hur många timmar möts de, och hur långt från Malmö är de då? Använd GeoGebra.**

::: handskrift
typ: ma2a-skarning
variant: fordon
:::

::: textlosning
**a)** För personbilen minskar $y$ med 90 varje gång $x$ ökar med 1, så där är $k = -90$. För lastbilen ökar $y$ med 80.

**Svar:** Systemet är

$$
\begin{cases}
y = -90x + 550 \\
y = 80x + 40
\end{cases}
$$

**b)** Vi skriver in formlerna och kommandot i GeoGebra:

`f(x)=-90x+550`<br>`g(x)=80x+40`<br>`Skärning(f, g)`

GeoGebra ger punkten $(3, 280)$. Talet 3 är antalet timmar och talet 280 är avståndet i kilometer.

Kontroll: $-90 \cdot 3 + 550 = 280$ och $80 \cdot 3 + 40 = 280$.

**Svar:** Efter 3 timmar möts de 280 km från Malmö.
:::
:::

::: variant frisor
**Kunderna i en salong bokar tid på telefon eller på nätet. En månad görs 180 bokningar på telefon och 40 på nätet. Telefonbokningarna minskar med 12 varje månad och nätbokningarna ökar med 16. Efter $x$ månader är antalet bokningar $y$.<br>a)&nbsp;Skriv en formel för telefonbokningarna och en för nätbokningarna.<br>b)&nbsp;Efter hur många månader är de lika många, och hur många är de då? Använd GeoGebra.**

::: handskrift
typ: ma2a-skarning
variant: frisor
:::

::: textlosning
**a)** För telefonbokningarna minskar $y$ med 12 varje gång $x$ ökar med 1, så där är $k = -12$. För nätbokningarna ökar $y$ med 16.

**Svar:** Systemet är

$$
\begin{cases}
y = -12x + 180 \\
y = 16x + 40
\end{cases}
$$

**b)** Vi skriver in formlerna och kommandot i GeoGebra:

`f(x)=-12x+180`<br>`g(x)=16x+40`<br>`Skärning(f, g)`

GeoGebra ger punkten $(5, 120)$. Talet 5 är antalet månader och talet 120 är antalet bokningar.

Kontroll: $-12 \cdot 5 + 180 = 120$ och $16 \cdot 5 + 40 = 120$.

**Svar:** Efter 5 månader är det 120 av varje sort.
:::
:::

::: variant handel
**En klädkedja säljer för 420 tusen kronor i månaden i butiken och för 140 tusen kronor på nätet. Försäljningen i butiken minskar med 15 tusen kronor varje månad. På nätet ökar den med 20 tusen kronor. Efter $x$ månader är försäljningen $y$ tusen kronor.<br>a)&nbsp;Skriv en formel för butiken och en för näthandeln.<br>b)&nbsp;Efter hur många månader säljer de för lika mycket, och hur mycket är det då? Använd GeoGebra.**

::: handskrift
typ: ma2a-skarning
variant: handel
:::

::: textlosning
**a)** För butiken minskar $y$ med 15 varje gång $x$ ökar med 1, så där är $k = -15$. För näthandeln ökar $y$ med 20.

**Svar:** Systemet är

$$
\begin{cases}
y = -15x + 420 \\
y = 20x + 140
\end{cases}
$$

**b)** Vi skriver in formlerna och kommandot i GeoGebra:

`f(x)=-15x+420`<br>`g(x)=20x+140`<br>`Skärning(f, g)`

GeoGebra ger punkten $(8, 300)$. Talet 8 är antalet månader och talet 300 är försäljningen i tusen kronor.

Kontroll: $-15 \cdot 8 + 420 = 300$ och $20 \cdot 8 + 140 = 300$.

**Svar:** Efter 8 månader säljer båda för 300 tusen kronor.
:::
:::

::: variant hotell
**Ett hotell har två sorters gäster. En månad bor 310 affärsresenärer och 130 turister på hotellet. Affärsresenärerna blir 10 färre varje månad och turisterna 20 fler. Efter $x$ månader är antalet gäster $y$.<br>a)&nbsp;Skriv en formel för affärsresenärerna och en för turisterna.<br>b)&nbsp;Efter hur många månader är de lika många, och hur många är de då? Använd GeoGebra.**

::: handskrift
typ: ma2a-skarning
variant: hotell
:::

::: textlosning
**a)** För affärsresenärerna minskar $y$ med 10 varje gång $x$ ökar med 1, så där är $k = -10$. För turisterna ökar $y$ med 20.

**Svar:** Systemet är

$$
\begin{cases}
y = -10x + 310 \\
y = 20x + 130
\end{cases}
$$

**b)** Vi skriver in formlerna och kommandot i GeoGebra:

`f(x)=-10x+310`<br>`g(x)=20x+130`<br>`Skärning(f, g)`

GeoGebra ger punkten $(6, 250)$. Talet 6 är antalet månader och talet 250 är antalet gäster.

Kontroll: $-10 \cdot 6 + 310 = 250$ och $20 \cdot 6 + 130 = 250$.

**Svar:** Efter 6 månader är det 250 av varje sort.
:::
:::

::: variant industri
**Ugn A är 860 °C och svalnar med 30 °C per minut. Ugn B är 20 °C och värms med 40 °C per minut. Efter $x$ minuter är temperaturen $y$ °C.<br>a)&nbsp;Skriv en formel för ugn A och en för ugn B.<br>b)&nbsp;Efter hur många minuter är ugnarna lika varma, och hur varma är de då? Använd GeoGebra.**

::: handskrift
typ: ma2a-skarning
variant: industri
:::

::: textlosning
**a)** För ugn A minskar $y$ med 30 varje gång $x$ ökar med 1, så där är $k = -30$. För ugn B ökar $y$ med 40.

**Svar:** Systemet är

$$
\begin{cases}
y = -30x + 860 \\
y = 40x + 20
\end{cases}
$$

**b)** Vi skriver in formlerna och kommandot i GeoGebra:

`f(x)=-30x+860`<br>`g(x)=40x+20`<br>`Skärning(f, g)`

GeoGebra ger punkten $(12, 500)$. Talet 12 är antalet minuter och talet 500 är temperaturen i grader Celsius.

Kontroll: $-30 \cdot 12 + 860 = 500$ och $40 \cdot 12 + 20 = 500$.

**Svar:** Efter 12 minuter är båda ugnarna 500 °C.
:::
:::

::: variant natur
**Två fiskdammar rensas i tur och ordning. Vattnet i damm A är 90 cm djupt och sjunker 4 cm per dygn. Vattnet i damm B är 20 cm djupt och stiger 3 cm per dygn. Efter $x$ dygn är djupet $y$ cm.<br>a)&nbsp;Skriv en formel för damm A och en för damm B.<br>b)&nbsp;Efter hur många dygn är dammarna lika djupa, och hur djupa är de då? Använd GeoGebra.**

::: handskrift
typ: ma2a-skarning
variant: natur
:::

::: textlosning
**a)** För damm A minskar $y$ med 4 varje gång $x$ ökar med 1, så där är $k = -4$. För damm B ökar $y$ med 3.

**Svar:** Systemet är

$$
\begin{cases}
y = -4x + 90 \\
y = 3x + 20
\end{cases}
$$

**b)** Vi skriver in formlerna och kommandot i GeoGebra:

`f(x)=-4x+90`<br>`g(x)=3x+20`<br>`Skärning(f, g)`

GeoGebra ger punkten $(10, 50)$. Talet 10 är antalet dygn och talet 50 är djupet i centimeter.

Kontroll: $-4 \cdot 10 + 90 = 50$ och $3 \cdot 10 + 20 = 50$.

**Svar:** Efter 10 dygn är båda dammarna 50 cm djupa.
:::
:::

::: variant restaurang
**En restaurang säljer 150 luncher i veckan som äts på plats och 60 som hämtas. Luncherna på plats blir 4 färre varje vecka och hämtluncherna 6 fler. Efter $x$ veckor är antalet luncher $y$.<br>a)&nbsp;Skriv en formel för luncherna på plats och en för hämtluncherna.<br>b)&nbsp;Efter hur många veckor är de lika många, och hur många är de då? Använd GeoGebra.**

::: handskrift
typ: ma2a-skarning
variant: restaurang
:::

::: textlosning
**a)** För luncherna på plats minskar $y$ med 4 varje gång $x$ ökar med 1, så där är $k = -4$. För hämtluncherna ökar $y$ med 6.

**Svar:** Systemet är

$$
\begin{cases}
y = -4x + 150 \\
y = 6x + 60
\end{cases}
$$

**b)** Vi skriver in formlerna och kommandot i GeoGebra:

`f(x)=-4x+150`<br>`g(x)=6x+60`<br>`Skärning(f, g)`

GeoGebra ger punkten $(9, 114)$. Talet 9 är antalet veckor och talet 114 är antalet luncher.

Kontroll: $-4 \cdot 9 + 150 = 114$ och $6 \cdot 9 + 60 = 114$.

**Svar:** Efter 9 veckor är det 114 av varje sort.
:::
:::

::: variant vvs
**I ett pannrum står två vattentankar. Tank A är 75 °C och svalnar med 2 °C per timme. Tank B är 25 °C och värms med 8 °C per timme. Efter $x$ timmar är temperaturen $y$ °C.<br>a)&nbsp;Skriv en formel för tank A och en för tank B.<br>b)&nbsp;Efter hur många timmar är tankarna lika varma, och hur varma är de då? Använd GeoGebra.**

::: handskrift
typ: ma2a-skarning
variant: vvs
:::

::: textlosning
**a)** För tank A minskar $y$ med 2 varje gång $x$ ökar med 1, så där är $k = -2$. För tank B ökar $y$ med 8.

**Svar:** Systemet är

$$
\begin{cases}
y = -2x + 75 \\
y = 8x + 25
\end{cases}
$$

**b)** Vi skriver in formlerna och kommandot i GeoGebra:

`f(x)=-2x+75`<br>`g(x)=8x+25`<br>`Skärning(f, g)`

GeoGebra ger punkten $(5, 65)$. Talet 5 är antalet timmar och talet 65 är temperaturen i grader Celsius.

Kontroll: $-2 \cdot 5 + 75 = 65$ och $8 \cdot 5 + 25 = 65$.

**Svar:** Efter 5 timmar är båda tankarna 65 °C.
:::
:::

::: variant vard
**En vårdcentral får 140 telefonsamtal och 35 digitala ärenden om dagen. Samtalen blir 5 färre för varje månad och de digitala ärendena 10 fler. Efter $x$ månader är antalet per dag $y$.<br>a)&nbsp;Skriv en formel för telefonsamtalen och en för de digitala ärendena.<br>b)&nbsp;Efter hur många månader är de lika många, och hur många är de då? Använd GeoGebra.**

::: handskrift
typ: ma2a-skarning
variant: vard
:::

::: textlosning
**a)** För telefonsamtalen minskar $y$ med 5 varje gång $x$ ökar med 1, så där är $k = -5$. För de digitala ärendena ökar $y$ med 10.

**Svar:** Systemet är

$$
\begin{cases}
y = -5x + 140 \\
y = 10x + 35
\end{cases}
$$

**b)** Vi skriver in formlerna och kommandot i GeoGebra:

`f(x)=-5x+140`<br>`g(x)=10x+35`<br>`Skärning(f, g)`

GeoGebra ger punkten $(7, 105)$. Talet 7 är antalet månader och talet 105 är antalet per dag.

Kontroll: $-5 \cdot 7 + 140 = 105$ och $10 \cdot 7 + 35 = 105$.

**Svar:** Efter 7 månader är det 105 av varje sort per dag.
:::
:::
:::

::: sammanfattning "Sammanfattning"
::: sampunkt "Ekvationssystem"
- Två ekvationer som ska stämma samtidigt.
- Lösningen är det $x$ och det $y$ som stämmer i båda.
- I grafen är det linjernas **skärningspunkt**.
:::

::: sampunkt "Lös grafiskt"
- Rita båda linjerna i samma koordinatsystem.
- Läs av skärningspunkten: $(2, 3)$ betyder $x = 2$ och $y = 3$
- Kontrollera i båda ekvationerna.
:::

::: sampunkt "Antal lösningar"
- Olika $k$: en lösning.
- Samma $k$, olika $m$: ingen lösning.
- Samma $k$, samma $m$: oändligt många.
- Skriv om till $y = kx + m$ först.
:::

::: sampunkt "Med GeoGebra"
- Skriv in formlerna som `f(x)` och `g(x)`.
- Kommandot `Skärning(f, g)` ger punkten.
- Säg vad $x$ och $y$ betyder i uppgiften.
:::
:::
