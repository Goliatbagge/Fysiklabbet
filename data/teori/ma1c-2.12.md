---
id: ma1c-2.12
title: Använda formler
course: Matematik nivå 1c
chapter: Algebra och ekvationer
chapterNumber: 2
section: '2.12'
---

# Använda formler

Något som kan mätas kallas **storhet**. Längd, tid, vikt och hastighet är
exempel på storheter. En ekvation som beskriver ett samband mellan olika
storheter kallas **formel** och fungerar som hjälpmedel för att lösa
problem.

::: exempel "Exempel 1 — Hastighetsformeln (Mellan)"
hjälpmedel: utan
**Formeln för att beräkna hastigheten $v$ utifrån hur lång tid $t$ det tar
att färdas en viss sträcka $s$ är $v = \dfrac{s}{t}$. Lös ut $t$ och
beräkna hur lång tid det tar att åka 35 mil med medelhastigheten
70 km/h.**

::: handskrift
typ: hastighetsformel
:::

::: textlosning
Vi börjar med att lösa ut $t$ från formeln:

$$
v = \frac{s}{t}
\quad\Longleftrightarrow\quad
s = v \cdot t
\quad\Longleftrightarrow\quad
t = \frac{s}{v}
$$

Vi skriver sedan upp de värden vi har. **OBS!** Eftersom hastigheten är
angiven i enheten km/h är det viktigt att vi anger sträckan i km och tiden
i timmar:

$$
\left[\begin{array}{l}
s = 35\ \text{mil} = 350\ \mathrm{km} \\
v = 70\ \mathrm{km/h}
\end{array}\right.
$$

Insättning av värdena i formeln ger

$$
t = \frac{s}{v} = \frac{350}{70} = 5\ \text{timmar}
$$

**Svar:** 5 timmar
:::
:::

::: exempel "Exempel 2 — Hyrbilen (Mellan)"
hjälpmedel: utan
**Den totala kostnaden $H$ kr för att hyra en bil under ett år är en fast
kostnad på 21 000 kr och sedan en rörlig kostnad på 2,5 kr/km. Formeln för
den totala kostnaden om man kör $m$ kilometer är då
$H = 21\,000 + 2{,}5m$.<br>
a) Vad blir kostnaden för bilen om man kör 2 000 mil under året?<br>
b) Hur långt kan du köra för 30 000 kr?**

::: handskrift
typ: hyrbil
:::

::: textlosning
**a)** Enheterna är viktiga! Observera att $m$ står för sträckan i
*kilometer*. Sträckan 2 000 mil motsvarar 20 000 km. Det betyder att
$m = 20\,000$. Insättning av $m = 20\,000$ i formeln ger

$$
H = 21\,000 + 2{,}5 \cdot 20\,000 = 21\,000 + 50\,000 = 71\,000\ \mathrm{kr}
$$

**Svar:** 71 000 kr

**b)** Den totala kostnaden motsvarar 30 000 kr. Insättning av
$H = 30\,000$ i formeln ger

$$
30\,000 = 21\,000 + 2{,}5m
$$

Subtraherar 21 000 från båda led:

$$
9\,000 = 2{,}5m
$$

Dividerar med 2,5 i båda led:

$$
\frac{9\,000}{2{,}5} = \frac{2{,}5m}{2{,}5}
$$

$$
m = 3\,600
$$

Sträckan blir 3 600 km, vilket motsvarar 360 mil.

**Svar:** 360 mil (3 600 km)
:::
:::

::: sammanfattning "Sammanfattning"

::: sampunkt "Storhet och formel"
- En **storhet** är något som kan mätas: längd, tid, vikt, hastighet.
- En **formel** är en ekvation som beskriver ett samband mellan storheter.
:::

::: sampunkt "Lösa ut en variabel"
- Behandla formeln som en ekvation och isolera den variabel du söker.
- $v = \dfrac{s}{t}$ ger $t = \dfrac{s}{v}$.
- Lös ut **innan** du sätter in värdena. Det blir enklare och risken för
  räknefel minskar.
:::

::: sampunkt "Enheterna måste stämma"
- Räkna om till samma enhetssystem innan insättning: 35 mil är $350\ \mathrm{km}$.
- Svara med **enhet**.
:::

::: sampunkt "Formler med fast och rörlig del"
- $H = 21\,000 + 2{,}5m$: konstanttermen är den fasta kostnaden,
  koefficienten den rörliga per enhet.
- **Framåt**: sätt in $m$ och räkna ut $H$.
- **Bakåt**: sätt in $H$ och lös ut $m$.
:::
:::
