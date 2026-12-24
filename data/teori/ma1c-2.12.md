---
id: ma1c-2.12
title: Använda formler
course: Matematik nivå 1c
chapter: Algebra och ekvationer
chapterNumber: 2
section: '2.12'
---

# Använda formler

Något som kan mätas eller beräknas kallas **storhet**. Längd, tid, massa,
hastighet och kostnad är exempel på storheter. En ekvation som beskriver ett
samband mellan olika storheter kallas **formel**. Med en formel kan vi beräkna
en storhet när vi känner till de andra.

Formeln $K = 60 + 20x$ ger till exempel kostnaden $K$ kr för en taxiresa på
$x\ \mathrm{km}$. Talet 60 är en **fast kostnad**, som är densamma för alla resor.
Termen $20x$ är den **rörliga kostnaden**, 20 kr för varje kilometer. En resa
på 5 km kostar $60 + 20 \cdot 5 = 160$ kr.

## Lösa ut en variabel

I formeln $v = \dfrac{s}{t}$ står hastigheten $v$ ensam i ena ledet. Söker vi i
stället tiden $t$ behöver vi skriva om formeln så att $t$ står ensam. Det
kallas att **lösa ut** $t$. En formel är en ekvation, så vi gör som vid
ekvationslösning: samma operation i båda led, tills variabeln är ensam.

::: formel "Beräkna med en formel"
1. Lös ut den sökta variabeln.
2. Skriv upp de givna värdena, i enheter som passar ihop.
3. Sätt in värdena, beräkna och svara med enhet.
:::

Det går också bra att sätta in värdena först och sedan lösa ekvationen, som i
exempel 2b. Att lösa ut först är en vinst när formeln ska användas flera
gånger, eller när svaret ska vara en formel.

**Enheterna passar ihop** när samma längdenhet och samma tidsenhet används
överallt. Är hastigheten given i km/h ska sträckan vara i kilometer och tiden i
timmar. 15 minuter är då $\dfrac{15}{60} = 0{,}25$ timmar.

::: exempel "Exempel 1 — Hur lång tid tar resan? (Mellan)"
hjälpmedel: utan
**Medelhastigheten $v$ för en resa på sträckan $s$ som tar tiden $t$ ges av
formeln $v = \dfrac{s}{t}$. Lös ut $t$ och beräkna hur lång tid det tar att åka
35 mil med medelhastigheten 70 km/h.**

::: handskrift
typ: hastighetsformel
:::

::: textlosning
Vi börjar med att lösa ut $t$ ur formeln. Tiden $t$ står i nämnaren, så vi
multiplicerar först båda led med $t$ och dividerar sedan båda led med $v$:

$$
v = \frac{s}{t}
\quad\Longleftrightarrow\quad
v \cdot t = s
\quad\Longleftrightarrow\quad
t = \frac{s}{v}
$$

Sedan skriver vi upp de värden vi har. Hastigheten är given i km/h, så
sträckan måste anges i kilometer. En mil är 10 km:

$$
\left[\begin{array}{l}
s = 35\ \text{mil} = 350\ \mathrm{km} \\
v = 70\ \mathrm{km/h}
\end{array}\right]
$$

Insättning av värdena i formeln ger

$$
t = \frac{s}{v} = \frac{350}{70} = 5\ \text{timmar}
$$

Kontroll: på 5 timmar med 70 km/h hinner man $70 \cdot 5 = 350$ km.

**Svar:** 5 timmar
:::
:::

::: exempel "Exempel 2 — Hyrbilen (Mellan)"
hjälpmedel: utan
**Att hyra en bil under ett år har en fast kostnad på 21 000 kr och en rörlig
kostnad på 2,5 kr/km. Den totala kostnaden $H$ kr när man kör $m$ kilometer är
därför $H = 21\,000 + 2{,}5m$.<br>a) Vad blir den totala kostnaden om man kör 2 000 mil under året?<br>b) Hur många mil kan man köra för 30 000 kr?**

::: handskrift
typ: hyrbil
:::

::: textlosning
**a)** I formeln är $m$ antalet *kilometer*, men sträckan är given i mil.
Sträckan 2 000 mil är 20 000 km, så $m = 20\,000$. Insättning i formeln ger

$$
H = 21\,000 + 2{,}5 \cdot 20\,000 = 21\,000 + 50\,000 = 71\,000\ \mathrm{kr}
$$

**Svar:** 71 000 kr

**b)** Nu är kostnaden känd och sträckan söks. Insättning av $H = 30\,000$ i
formeln ger en ekvation:

$$
30\,000 = 21\,000 + 2{,}5m
$$

Vi subtraherar 21 000 från båda led:

$$
30\,000 - 21\,000 = 21\,000 + 2{,}5m - 21\,000
$$

$$
9\,000 = 2{,}5m
$$

Vi dividerar båda led med 2,5:

$$
\frac{9\,000}{2{,}5} = \frac{2{,}5m}{2{,}5}
$$

$$
3\,600 = m
$$

Sträckan är alltså 3 600 km, som är 360 mil.

**Svar:** 360 mil
:::
:::

::: exempel "Exempel 3 — Skriv en egen formel (Mellan)"
hjälpmedel: utan
**En teatergrupp hyr en lokal för 800 kr och säljer biljetter för 50 kr
styck.<br>a) Skriv en formel för vinsten $V$ kr när gruppen säljer $x$ biljetter.<br>b) Lös ut $x$ ur formeln.<br>c) Hur många biljetter måste säljas för att vinsten ska bli 2 700 kr?**

::: handskrift
typ: biljettvinst
:::

::: textlosning
**a)** Varje biljett ger 50 kr, så $x$ biljetter ger $50x$ kr. Hyran på 800 kr
betalas en gång. Vinsten är inkomsterna minus hyran.

**Svar:** $V = 50x - 800$

**b)** Vi vill få $x$ ensamt i ena ledet:

$$
V = 50x - 800
$$

Vi adderar 800 till båda led:

$$
V + 800 = 50x - 800 + 800
$$

$$
V + 800 = 50x
$$

Vi dividerar båda led med 50. Hela vänsterledet ska divideras:

$$
\frac{V + 800}{50} = \frac{50x}{50}
$$

$$
\frac{V + 800}{50} = x
$$

**Svar:** $x = \dfrac{V + 800}{50}$

**c)** Vi sätter in $V = 2\,700$ i formeln från b), $x = \dfrac{V + 800}{50}$:

$$
x = \frac{2\,700 + 800}{50} = \frac{3\,500}{50} = 70
$$

Kontroll: 70 biljetter ger $50 \cdot 70 = 3\,500$ kr, och $3\,500 - 800 = 2\,700$.

**Svar:** 70 biljetter
:::
:::

::: sammanfattning "Sammanfattning"

::: sampunkt "Storhet och formel"
- En **storhet** är något som kan mätas eller beräknas: längd, tid, massa,
  hastighet, kostnad.
- En **formel** är en ekvation som beskriver ett samband mellan storheter.
:::

::: sampunkt "Lösa ut en variabel"
- Gör samma operation i båda led tills variabeln står ensam.
- $v = \dfrac{s}{t}$ ger $v \cdot t = s$ och sedan $t = \dfrac{s}{v}$.
- Du kan lösa ut först och sedan sätta in värden, eller tvärtom.
:::

::: sampunkt "Enheterna måste stämma"
- Räkna om **innan** du sätter in: med km/h ska sträckan vara i km och tiden i
  timmar.
- 35 mil är $350\ \mathrm{km}$, och 15 min är $0{,}25\ \mathrm{h}$.
- Svara med **enhet**.
:::

::: sampunkt "Formler med fast och rörlig del"
- $H = 21\,000 + 2{,}5m$: den fasta kostnaden är 21 000 kr, och den rörliga
  är 2,5 kr för varje kilometer.
- Känner du $m$: sätt in och räkna ut $H$.
- Känner du $H$: sätt in och lös ekvationen.
:::
:::
