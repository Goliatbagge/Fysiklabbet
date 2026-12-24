---
id: ma2a-2.S
title: Sammanfattning
course: Matematik nivå 2a
chapter: Räta linjer och ekvationssystem
chapterNumber: 2
section: '2.S'
---

# Sammanfattning: Räta linjer och ekvationssystem

Kapitlet började med linjära samband, där en fast och en rörlig del ger en rät linje.
Sedan har du tagit fram linjens ekvation ur en tabell, en graf och två punkter. Du har
löst ekvationssystem på tre sätt: grafiskt, med substitutionsmetoden och med
additionsmetoden. Till sist har du använt ekvationssystem för att lösa problem, och räknat
ut när ett företag går med vinst.

## Begrepp att kunna

**Räta linjer**

- **linjärt samband**: ett samband där $y$ ändras lika mycket varje gång $x$ ökar med 1.
  Grafen är en rät linje.
- **lutning**, $k$: ändringen i $y$ när $x$ ökar med 1. Talet kallas också
  **riktningskoefficient**.
- **startvärde**, $m$: $y$ när $x = 0$. Där skär linjen *y*-axeln.
- **parallella linjer**: linjer med samma $k$. Har de olika $m$ skär de aldrig varandra.
- **modell**: en förenklad bild av verkligheten, till exempel en linje som går nära
  mätvärdena.

**Ekvationssystem**

- **ekvationssystem**: två ekvationer som ska stämma samtidigt.
- **lösning**: det $x$ och det $y$ som stämmer i båda ekvationerna.
- **skärningspunkt**: punkten där två linjer skär varandra. Den visar lösningen.
- **substitution**: utbyte. En variabel byts ut mot ett uttryck.
- **ta ut varandra**: $+3y$ och $-3y$ blir 0 när de adderas.

**Företagsekonomi**

- **fast kostnad**: lika stor hur mycket man än säljer, till exempel hyran.
- **rörlig kostnad**: beror på hur mycket man säljer, till exempel materialet.
- **intäkt**: pengarna som kommer in när man säljer.
- **vinst**: intäkten minus den totala kostnaden. Är talet negativt är det en
  **förlust**.
- **nollpunkt**: det antal där intäkten är lika stor som kostnaden. Vinsten är 0.
- **täckningsbidrag**: priset minus den rörliga kostnaden per vara.

## Regler och metoder

::: formel "Räta linjens ekvation"
$$
y = kx + m
$$

- **Lutningen:** $k = \dfrac{\Delta y}{\Delta x}$, alltså ändringen i $y$ delad med
  ändringen i $x$.
- **Åt vilket håll?** Positivt $k$: uppåt åt höger. Negativt $k$: nedåt åt höger.
  $k = 0$: vågrät linje.
- **Ligger en punkt på linjen?** Sätt in punktens $x$. Punkten $(4, 7)$ ligger på
  $y = 3x - 5$, eftersom $3 \cdot 4 - 5 = 7$.
:::

::: formel "Från tabell till formel"
| $x$ | $0$ | $4$ | $8$ | $12$ |
|---|---|---|---|---|
| $y$ | $30$ | $50$ | $70$ | $90$ |

1. Läs av $m$ där $x = 0$. Här är $m = 30$.
2. När $x$ ökar med 4 ökar $y$ med 20. Dela ändringarna: $k = \dfrac{20}{4} = 5$
3. Skriv formeln: $y = 5x + 30$
4. Kontrollera med ett annat värde: $5 \cdot 12 + 30 = 90$ stämmer med tabellen.
:::

::: formel "Från graf till formel"
1. Läs av $m$ där linjen skär *y*-axeln.
2. Välj två punkter där linjen går genom hörn i rutnätet.
3. Räkna ut ändringarna med **talen på axlarna**, inte med antalet rutor. En ruta kan
   vara 10 åt höger och 50 uppåt.
4. Dela: $k = \dfrac{\Delta y}{\Delta x}$. Går linjen nedåt är $\Delta y$ negativt.
:::

::: formel "Från två punkter till en ekvation"
Linjen genom $(x_1, y_1)$ och $(x_2, y_2)$ har lutningen

$$
k = \dfrac{y_2 - y_1}{x_2 - x_1}
$$

Vi tar fram ekvationen för linjen genom $(1, 7)$ och $(4, 1)$:

1. Räkna ut $k$: $\dfrac{1 - 7}{4 - 1} = \dfrac{-6}{3} = -2$
2. Sätt in en av punkterna i $y = -2x + m$. Punkten $(1, 7)$ ger $7 = -2 \cdot 1 + m$.
3. Lös ekvationen: $m = 9$
4. Skriv ekvationen: $y = -2x + 9$
5. Kontrollera med den andra punkten: $-2 \cdot 4 + 9 = 1$ stämmer med $(4, 1)$.

**Parallell med en given linje:** då vet du redan $k$. Börja med steg 2.
:::

::: formel "Skärning med axlarna och lösa ut *y*"
- **På *y*-axeln är $x = 0$.** Linjen $y = 3x - 6$ skär *y*-axeln i $(0, -6)$.
- **På *x*-axeln är $y = 0$.** Sätt in det: $0 = 3x - 6$ ger $x = 2$. Linjen skär
  *x*-axeln i $(2, 0)$.
- **Lös ut $y$** när $k$ och $m$ inte syns: $4x + 2y = 12$ ger $2y = 12 - 4x$. Dividera
  varje term med 2: $y = 6 - 2x$. Lutningen är $-2$.
:::

::: formel "Anpassa en linje till mätvärden"
- **För hand:** dra en linje nära alla punkterna. Läs av två punkter **på linjen**, långt
  från varandra, och räkna ut $k$ och $m$.
- **I GeoGebra:** skriv kommandot och punkterna i en lista.

  `RegressionLin({(1, 3),` `(2, 4), (4, 9)})`
- Modellen är säkrast där det finns mätvärden.
:::

::: formel "Jämföra två erbjudanden"
A kostar $y = 40x + 200$ kr och B kostar $y = 60x + 80$ kr för $x$ timmar.

1. Sätt högerleden lika: $40x + 200 = 60x + 80$
2. Lös ekvationen: $120 = 20x$ ger $x = 6$. Vid 6 timmar kostar båda 440 kr.
3. A har lägst pris per timme och är billigast när tiden är längre än 6 timmar.
:::

::: formel "Lösa ett ekvationssystem grafiskt"
$$
\begin{cases}
y = x - 1 \\
y = -2x + 8
\end{cases}
$$

1. Rita båda linjerna i samma koordinatsystem.
2. Läs av skärningspunkten. Den är $(3, 2)$, så $x = 3$ och $y = 2$.
3. Kontrollera i **båda** ekvationerna: $3 - 1 = 2$ och $-2 \cdot 3 + 8 = 2$.

**I GeoGebra:** skriv `f(x)=x-1` och `g(x)=-2x+8`. Kommandot `Skärning(f, g)` ger punkten.
:::

::: formel "Hur många lösningar?"
Skriv båda ekvationerna som $y = kx + m$ och jämför:

- **Olika $k$:** en lösning.
- **Samma $k$ men olika $m$:** ingen lösning.
- **Samma $k$ och samma $m$:** oändligt många lösningar.

När du räknar kan båda variablerna försvinna. Blir det något **falskt**, som $0 = 5$, finns
ingen lösning. Blir det något **sant**, som $0 = 0$, finns oändligt många lösningar.
:::

::: formel "Substitutionsmetoden"
$$
\begin{cases} y = x - 4 & (1) \\ 2x + 3y = 13 & (2) \end{cases}
$$

1. Lös ut en variabel, om ingen redan står ensam. Här står $y$ ensamt i ekvation (1).
2. Byt ut $y$ i den **andra** ekvationen. Skriv parentes: $2x + 3(x - 4) = 13$
3. Lös ekvationen: $5x - 12 = 13$ ger $x = 5$.
4. Sätt in $x = 5$ i ekvation (1), $y = x - 4$. Det ger $y = 1$.
5. Kontrollera i ekvation (2): $2 \cdot 5 + 3 \cdot 1 = 13$ stämmer.
:::

::: formel "Additionsmetoden"
$$
\begin{cases} 4x + 3y = 17 & (1) \\ 2x - y = 1 & (2) \end{cases}
$$

1. En variabel ska ha samma tal framför sig i båda ekvationerna, men olika tecken.
   Multiplicera varje term i ekvation (2) med 3: $6x - 3y = 3$
2. Addera ekvationerna. $+3y$ och $-3y$ tar ut varandra:

$$
\begin{array}{rcr} 4x + 3y & = & 17 \\ {} + \quad 6x - 3y & = & 3 \\ \hline 10x & = & 20 \end{array}
$$

3. Lös ekvationen: $x = 2$
4. Sätt in $x = 2$ i ekvation (2), $2x - y = 1$. Då är $4 - y = 1$ och $y = 3$.
5. Kontrollera i ekvation (1): $4 \cdot 2 + 3 \cdot 3 = 17$ stämmer.

**Samma tecken**, som $+2y$ och $+2y$: multiplicera den ena ekvationen med $-1$.
:::

::: formel "Välj metod"
- **Substitution:** en variabel står ensam, som i $y = 3x - 2$, eller är lätt att lösa ut,
  som $y$ i $4x + y = 10$.
- **Addition:** båda variablerna har tal framför sig, som i $2x + 5y = 9$, eller termerna
  tar ut varandra.
- **Grafiskt:** du har en figur, eller får använda GeoGebra.
:::

::: formel "Lösa ett problem med ett ekvationssystem"
En grupp på 26 personer hyr 11 kanoter. En del kanoter är för 2 personer och resten för 3.
Alla kanoter blir fulla. Hur många kanoter är det av varje sort?

1. **Bestäm vad $x$ och $y$ står för.** Låt $x$ vara antalet kanoter för 2 personer och
   $y$ antalet kanoter för 3 personer.
2. **Leta upp två saker som texten säger.** Den säger hur många kanoterna är och hur många
   personerna är.
3. **Skriv en ekvation för varje sak:**

$$
\begin{cases} x + y = 11 & (1) \\ 2x + 3y = 26 & (2) \end{cases}
$$

4. **Lös ekvationssystemet.** Multiplicera ekvation (1) med $-2$, så blir den
   $-2x - 2y = -22$. Addera den och ekvation (2). Det ger $y = 4$. Då ger ekvation (1)
   att $x = 7$.
5. **Kontrollera och svara:** $7 + 4 = 11$ kanoter och $2 \cdot 7 + 3 \cdot 4 = 26$
   personer. Det är 7 kanoter för 2 personer och 4 kanoter för 3 personer.

Ett antal är ett helt tal och kan inte vara negativt.
:::

::: formel "Kostnad, intäkt och vinst"
$$
K = F + r \cdot x
$$

$$
I = p \cdot x
$$

$$
V = I - K
$$

- $K$ = total kostnad (kr)
- $F$ = fast kostnad (kr)
- $r$ = rörlig kostnad per vara (kr)
- $x$ = antal varor
- $I$ = intäkt (kr)
- $p$ = pris per vara (kr)
- $V$ = vinst (kr)
:::

::: formel "Nollpunkt och täckningsbidrag"
En förening säljer våfflor på en marknad. Platsen kostar 900 kr. Varje våffla kostar 10 kr
att göra och säljs för 40 kr.

- **Formler:** $K = 900 + 10x$ och $I = 40x$
- **Nollpunkten:** sätt $I = K$, alltså $40x = 900 + 10x$. Det ger $30x = 900$ och
  $x = 30$. Det är 30 våfflor.
- **Täckningsbidraget:** $40 - 10 = 30$ kr per våffla. Det ger nollpunkten direkt:
  $\dfrac{900}{30} = 30$
- **En viss vinst:** $V = 40x - (900 + 10x)$, alltså $V = 30x - 900$. Ska vinsten bli
  600 kr är $30x - 900 = 600$ och $x = 50$. Det är 50 våfflor.
- **Inget helt tal?** Avrunda uppåt. Får du $x = 15{,}4$ måste man sälja minst 16 varor
  för att gå med vinst.
:::

## Lätt att göra fel

- **Fel $k$ ur en tabell:** om $x$ ökar med 4 och $y$ med 20 är $k$ inte 20. Dela med 4.
- **Rutor i stället för tal:** en ruta på axeln är sällan 1 i en graf från arbetslivet.
- **Upp och ned:** $k$ är ändringen i $y$ delad med ändringen i $x$, inte tvärtom.
- **Olika ordning:** börja med samma punkt uppe och nere när du räknar ut $k$.
- **Fel axel:** på *x*-axeln är det $y$ som är 0.
- **Parentesen saknas:** $3x - (2 - x)$ är $3x - 2 + x$. Båda termerna byter tecken.
- **Samma ekvation igen:** uttrycket ska sättas in i den **andra** ekvationen.
- **Bara ena ledet:** $2x - y = 1$ gånger 3 är $6x - 3y = 3$, inte $6x - 3y = 1$.
- **Halva svaret:** ett ekvationssystem har både ett $x$ och ett $y$.
- **”4 mer än”:** $x$ är 4 mer än $y$ skrivs $x = y + 4$, inte $x + 4 = y$.
- **Bara en del av kostnaden:** vinsten är intäkten minus **både** den fasta och den
  rörliga kostnaden.

## Figurer värda att minnas

Linjen skär *y*-axeln i $m = 1$. Den går 3 steg uppåt när den går 2 steg åt höger:

::: figur
<svg viewBox="-62 -208 210 242" width="262" height="302" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="En rät linje som skär y-axeln i 1. Ett trappsteg går från punkten (0, 1) 2 steg åt höger och 3 steg uppåt till punkten (2, 4) på linjen."><line x1="-30" y1="30" x2="-30" y2="-180" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="0" y1="30" x2="0" y2="-180" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="30" y1="30" x2="30" y2="-180" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="60" y1="30" x2="60" y2="-180" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="90" y1="30" x2="90" y2="-180" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="120" y1="30" x2="120" y2="-180" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="-30" y1="30" x2="120" y2="30" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="-30" y1="0" x2="120" y2="0" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="-30" y1="-30" x2="120" y2="-30" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="-30" y1="-60" x2="120" y2="-60" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="-30" y1="-90" x2="120" y2="-90" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="-30" y1="-120" x2="120" y2="-120" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="-30" y1="-150" x2="120" y2="-150" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="-30" y1="-180" x2="120" y2="-180" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="-30" y1="0" x2="136" y2="0" stroke="#1f2530" stroke-width="1.6"/><polygon points="144,0 134,-4.5 134,4.5" fill="#1f2530"/><line x1="0" y1="30" x2="0" y2="-196" stroke="#1f2530" stroke-width="1.6"/><polygon points="0,-204 -4.5,-194 4.5,-194" fill="#1f2530"/><text x="144" y="-9" font-size="15" text-anchor="end" fill="#1f2530"><tspan font-style="italic">x</tspan></text><text x="9" y="-195" font-size="15" text-anchor="start" fill="#1f2530"><tspan font-style="italic">y</tspan></text><text x="30" y="17" font-size="13" text-anchor="middle" fill="#1f2530">1</text><text x="60" y="17" font-size="13" text-anchor="middle" fill="#1f2530">2</text><text x="90" y="17" font-size="13" text-anchor="middle" fill="#1f2530">3</text><text x="120" y="17" font-size="13" text-anchor="middle" fill="#1f2530">4</text><text x="-7" y="-55.5" font-size="13" text-anchor="end" fill="#1f2530">2</text><text x="-7" y="-85.5" font-size="13" text-anchor="end" fill="#1f2530">3</text><text x="-7" y="-115.5" font-size="13" text-anchor="end" fill="#1f2530">4</text><text x="-7" y="-145.5" font-size="13" text-anchor="end" fill="#1f2530">5</text><text x="-7" y="-175.5" font-size="13" text-anchor="end" fill="#1f2530">6</text><line x1="-30" y1="15" x2="99.999" y2="-180" stroke="#1f5fa8" stroke-width="2.6"/><line x1="0" y1="-30" x2="60" y2="-30" stroke="#b8480f" stroke-width="2" stroke-dasharray="5 4"/><line x1="60" y1="-30" x2="60" y2="-120" stroke="#b8480f" stroke-width="2" stroke-dasharray="5 4"/><text x="30" y="-14" font-size="15" text-anchor="middle" fill="#b8480f" font-weight="600">2</text><text x="68" y="-70" font-size="15" text-anchor="start" fill="#b8480f" font-weight="600">3</text><circle cx="0" cy="-30" r="4.2" fill="#1f2530"/><circle cx="60" cy="-120" r="4.2" fill="#1f2530"/><text x="-10" y="-25.5" font-size="15" text-anchor="end" fill="#1f5fa8" font-weight="600"><tspan font-style="italic">m</tspan> = 1</text></svg>

$k = \dfrac{3}{2} = 1{,}5$ och $y = 1{,}5x + 1$
:::

Två linjer kan ligga på tre sätt:

::: figur
<svg viewBox="-8 -100 340 150" width="418" height="184" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="Tre fall. En lösning: linjerna skär varandra i en punkt. Ingen lösning: linjerna är parallella. Oändligt många lösningar: linjerna ligger på varandra."><line x1="0" y1="0" x2="92" y2="0" stroke="#1f2530" stroke-width="1.5"/><polygon points="99,0 90,-4 90,4" fill="#1f2530"/><line x1="0" y1="0" x2="0" y2="-90" stroke="#1f2530" stroke-width="1.5"/><polygon points="0,-97 -4,-88 4,-88" fill="#1f2530"/><line x1="0" y1="-15" x2="84" y2="-78" stroke="#1f5fa8" stroke-width="2.6"/><line x1="0" y1="-76" x2="84" y2="-20" stroke="#c8324a" stroke-width="2.6"/><circle cx="43.06" cy="-47.3" r="4.6" fill="#1f2530"/><text x="46" y="24" font-size="16" text-anchor="middle" fill="#1f2530" font-weight="600">En</text><text x="46" y="43" font-size="16" text-anchor="middle" fill="#1f2530" font-weight="600">lösning</text><line x1="115" y1="0" x2="207" y2="0" stroke="#1f2530" stroke-width="1.5"/><polygon points="214,0 205,-4 205,4" fill="#1f2530"/><line x1="115" y1="0" x2="115" y2="-90" stroke="#1f2530" stroke-width="1.5"/><polygon points="115,-97 111,-88 119,-88" fill="#1f2530"/><line x1="115" y1="-38" x2="199" y2="-88" stroke="#1f5fa8" stroke-width="2.6"/><line x1="115" y1="-10" x2="199" y2="-60" stroke="#c8324a" stroke-width="2.6"/><text x="161" y="24" font-size="16" text-anchor="middle" fill="#1f2530" font-weight="600">Ingen</text><text x="161" y="43" font-size="16" text-anchor="middle" fill="#1f2530" font-weight="600">lösning</text><line x1="230" y1="0" x2="322" y2="0" stroke="#1f2530" stroke-width="1.5"/><polygon points="329,0 320,-4 320,4" fill="#1f2530"/><line x1="230" y1="0" x2="230" y2="-90" stroke="#1f2530" stroke-width="1.5"/><polygon points="230,-97 226,-88 234,-88" fill="#1f2530"/><line x1="230" y1="-20" x2="314" y2="-74" stroke="#1f5fa8" stroke-width="6"/><line x1="230" y1="-20" x2="314" y2="-74" stroke="#c8324a" stroke-width="2.6" stroke-dasharray="9 7"/><text x="276" y="24" font-size="16" text-anchor="middle" fill="#1f2530" font-weight="600">Oändligt</text><text x="276" y="43" font-size="16" text-anchor="middle" fill="#1f2530" font-weight="600">många</text></svg>
:::

Föreningens kostnad och intäkt. Linjerna skär varandra i nollpunkten, 30 våfflor och
1 200 kr:

::: figur
<svg viewBox="-46 -242 284 284" width="354" height="354" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="Två linjer i samma koordinatsystem. K börjar i 900 och I börjar i 0. De skär varandra i nollpunkten, 30 våfflor och 1 200 kronor. Till vänster om nollpunkten är det förlust, till höger är det vinst."><polygon points="0,0 0,-79.2 108,-105.6" fill="#f6d5cf"/><polygon points="108,-105.6 216,-132 216,-211.2" fill="#d3e8d4"/><line x1="0" y1="0" x2="0" y2="-211.2" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="36" y1="0" x2="36" y2="-211.2" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="72" y1="0" x2="72" y2="-211.2" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="108" y1="0" x2="108" y2="-211.2" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="144" y1="0" x2="144" y2="-211.2" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="180" y1="0" x2="180" y2="-211.2" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="216" y1="0" x2="216" y2="-211.2" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="0" y1="0" x2="216" y2="0" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="0" y1="-26.4" x2="216" y2="-26.4" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="0" y1="-52.8" x2="216" y2="-52.8" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="0" y1="-79.2" x2="216" y2="-79.2" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="0" y1="-105.6" x2="216" y2="-105.6" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="0" y1="-132" x2="216" y2="-132" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="0" y1="-158.4" x2="216" y2="-158.4" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="0" y1="-184.8" x2="216" y2="-184.8" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="0" y1="-211.2" x2="216" y2="-211.2" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="0" y1="0" x2="228" y2="0" stroke="#1f2530" stroke-width="1.6"/><polygon points="236,0 226,-4.5 226,4.5" fill="#1f2530"/><line x1="0" y1="0" x2="0" y2="-223" stroke="#1f2530" stroke-width="1.6"/><polygon points="0,-231 -4.5,-221 4.5,-221" fill="#1f2530"/><text x="236" y="-9" font-size="15" text-anchor="end" fill="#1f2530"><tspan font-style="italic">x</tspan></text><text x="236" y="35" font-size="13" text-anchor="end" fill="#1f2530">våfflor</text><text x="9" y="-224" font-size="15" text-anchor="start" fill="#1f2530"><tspan font-style="italic">y</tspan></text><text x="-9" y="-224" font-size="13" text-anchor="end" fill="#1f2530">kr</text><text x="0" y="18" font-size="13" text-anchor="middle" fill="#1f2530">0</text><text x="36" y="18" font-size="13" text-anchor="middle" fill="#1f2530">10</text><text x="72" y="18" font-size="13" text-anchor="middle" fill="#1f2530">20</text><text x="108" y="18" font-size="13" text-anchor="middle" fill="#1f2530">30</text><text x="144" y="18" font-size="13" text-anchor="middle" fill="#1f2530">40</text><text x="180" y="18" font-size="13" text-anchor="middle" fill="#1f2530">50</text><text x="216" y="18" font-size="13" text-anchor="middle" fill="#1f2530">60</text><text x="-7" y="-48.3" font-size="13" text-anchor="end" fill="#1f2530">600</text><text x="-7" y="-101.1" font-size="13" text-anchor="end" fill="#1f2530">1 200</text><text x="-7" y="-153.9" font-size="13" text-anchor="end" fill="#1f2530">1 800</text><text x="-7" y="-206.7" font-size="13" text-anchor="end" fill="#1f2530">2 400</text><line x1="108" y1="0" x2="108" y2="-105.6" stroke="#1f2530" stroke-width="1.2" stroke-dasharray="4 4"/><line x1="0" y1="-105.6" x2="108" y2="-105.6" stroke="#1f2530" stroke-width="1.2" stroke-dasharray="4 4"/><line x1="0" y1="-79.2" x2="216" y2="-132" stroke="#b3261e" stroke-width="2.4"/><text x="221.4" y="-127" font-size="15" text-anchor="start" fill="#b3261e" font-weight="600"><tspan font-style="italic">K</tspan></text><line x1="0" y1="0" x2="216" y2="-211.2" stroke="#2563c9" stroke-width="2.4"/><text x="221.4" y="-206.2" font-size="15" text-anchor="start" fill="#2563c9" font-weight="600"><tspan font-style="italic">I</tspan></text><circle cx="108" cy="-105.6" r="4" fill="#1f2530"/><text x="116" y="-85.6" font-size="14" text-anchor="start" fill="#1f2530">nollpunkt</text><text x="8" y="-61.6" font-size="14" text-anchor="start" fill="#1f2530">förlust</text><text x="210" y="-145.2" font-size="14" text-anchor="end" fill="#1f2530">vinst</text></svg>
:::

## Inför provet

- Kan du skriva en formel ur en tabell, även när $x$ ökar med mer än 1?
- Kan du läsa av $k$ och $m$ i en graf där axlarna har olika skala?
- Kan du avgöra om en punkt ligger på en linje?
- Kan du räkna ut var en linje skär axlarna?
- Kan du lösa ut $y$ ur en ekvation och läsa av $k$ och $m$?
- Kan du ta fram linjens ekvation ur två punkter, och för en linje som är parallell med en
  annan linje?
- Kan du anpassa en linje till mätvärden, för hand och i GeoGebra?
- Kan du räkna ut när två erbjudanden kostar lika mycket, och säga vilket som sedan är
  billigast?
- Kan du lösa ett ekvationssystem grafiskt, med substitutionsmetoden och med
  additionsmetoden?
- Kan du välja den metod som passar bäst?
- Kan du avgöra om ett ekvationssystem har en, ingen eller oändligt många lösningar?
- Kan du ställa upp ett ekvationssystem ur en text, lösa det och kontrollera svaret?
- Kan du skriva formler för kostnad, intäkt och vinst?
- Kan du bestämma nollpunkten i en graf och genom att räkna, med eller utan
  täckningsbidraget?
