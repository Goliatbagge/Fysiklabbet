---
id: ma1a-3.8
title: Mönster och generella samband
course: Matematik nivå 1a
chapter: Formler och ekvationer
chapterNumber: 3
section: '3.8'
---

# Mönster och generella samband

En prislista, en rad med bord som ställs ihop eller figurer som växer: ofta
ökar något med lika mycket i varje steg. Hittar man **mönstret** kan man
skriva en formel som gäller för alla steg. Då behöver man inte räkna steg
för steg för att veta hur det ser ut långt fram.

## Talföljder

En **talföljd** är tal som kommer i en bestämd ordning, till exempel
4, 7, 10, 13, … Varje tal i följden kallas ett **element**. Här ökar talen
med 3 varje gång.

::: formel "Formel för ett mönster som ökar lika mycket varje gång"
Ökar talföljden med lika mycket i varje steg:

1. Ökningen per steg står framför $n$.
2. Lägg till det som behövs för att det första talet ska stämma.
3. Kontrollera formeln med ett annat tal i följden.

Talföljden 4, 7, 10, 13, … ökar med 3 och har formeln $3n + 1$.
:::

::: exempel "Exempel 1 — Stickor i en rad"
hjälpmedel: utan
**Figurerna byggs av stickor.<br>a)&nbsp;Hur många stickor behövs till figur $n$?<br>b)&nbsp;Hur många stickor behövs till figur 20?**

::: figur
<svg viewBox="0 0 256 62" width="442" height="107" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, sans-serif"><g stroke="#a0522d" stroke-width="3.2" stroke-linecap="round"><line x1="10" y1="13" x2="10" y2="33"/><line x1="36" y1="13" x2="36" y2="33"/><line x1="13" y1="10" x2="33" y2="10"/><line x1="13" y1="36" x2="33" y2="36"/><text x="23" y="56" font-size="11" text-anchor="middle" fill="#1d2733" stroke="none">Figur 1</text><line x1="76" y1="13" x2="76" y2="33"/><line x1="102" y1="13" x2="102" y2="33"/><line x1="128" y1="13" x2="128" y2="33"/><line x1="79" y1="10" x2="99" y2="10"/><line x1="79" y1="36" x2="99" y2="36"/><line x1="105" y1="10" x2="125" y2="10"/><line x1="105" y1="36" x2="125" y2="36"/><text x="102" y="56" font-size="11" text-anchor="middle" fill="#1d2733" stroke="none">Figur 2</text><line x1="168" y1="13" x2="168" y2="33"/><line x1="194" y1="13" x2="194" y2="33"/><line x1="220" y1="13" x2="220" y2="33"/><line x1="246" y1="13" x2="246" y2="33"/><line x1="171" y1="10" x2="191" y2="10"/><line x1="171" y1="36" x2="191" y2="36"/><line x1="197" y1="10" x2="217" y2="10"/><line x1="197" y1="36" x2="217" y2="36"/><line x1="223" y1="10" x2="243" y2="10"/><line x1="223" y1="36" x2="243" y2="36"/><text x="207" y="56" font-size="11" text-anchor="middle" fill="#1d2733" stroke="none">Figur 3</text></g></svg>
:::

::: handskrift
typ: ma1a-stickor
:::

::: textlosning
**a)** Vi räknar stickorna i figurerna:

| Figur | 1 | 2 | 3 |
|---|---|---|---|
| Stickor | 4 | 7 | 10 |

Antalet ökar med 3 för varje ny figur, eftersom varje ny ruta behöver 3 nya stickor. Figur $n$ har alltså $3n$ stickor plus något. För figur 1 ska det bli 4, och $3 \cdot 1 = 3$, så det fattas 1:

$$
\text{antal stickor} = 3n + 1
$$

Kontroll med figur 3: $3 \cdot 3 + 1 = 10$. Det stämmer.

**Svar:** $3n + 1$

**b)** Vi sätter in $n = 20$:

$$
3 \cdot 20 + 1 = 60 + 1 = 61
$$

**Svar:** 61 stickor
:::
:::

## Prislistor följer också ett mönster

En prislista där priset ökar lika mycket för varje timme, natt eller styck
är ett sådant mönster. Formeln visar vad som är en fast avgift och vad som
är priset per enhet.

::: exempel "Exempel 2 — Formeln bakom prislistan"
hjälpmedel: utan
::: variant standard
**Tabellen visar vad en taxiresa kostar.**

| Sträcka (km) | 1 | 2 | 3 | 4 |
|---|---|---|---|---|
| Pris (kr) | 62 | 75 | 88 | 101 |

**Bestäm en formel för priset $K$ kronor för $s$ km. Vad kostar en resa på 15 km?**

::: handskrift
typ: ma1a-prislista
variant: standard
:::

::: textlosning
Priset ökar med 13 kr för varje kilometer:

$$
75 - 62 = 13
$$

Den fasta delen är priset för 1 kilometer minus ökningen:

$$
62 - 13 = 49
$$

Formeln för priset $K$ kronor blir

$$
K = 49 + 13 \cdot s
$$

Vi sätter in $s = 15$:

$$
K = 49 + 13 \cdot 15 = 49 + 195 = 244
$$

**Svar:** $K = 49 + 13 \cdot s$. Det kostar 244 kr.
:::
:::

::: variant barn
**Tabellen visar vad fritidsgårdens läger kostar per ungdom.**

| Nätter | 1 | 2 | 3 | 4 |
|---|---|---|---|---|
| Pris (kr) | 550 | 800 | 1 050 | 1 300 |

**Bestäm en formel för priset $K$ kronor för $n$ nätter. Vad kostar ett läger på 6 nätter?**

::: handskrift
typ: ma1a-prislista
variant: barn
:::

::: textlosning
Priset ökar med 250 kr för varje natt:

$$
800 - 550 = 250
$$

Den fasta delen är priset för 1 natt minus ökningen:

$$
550 - 250 = 300
$$

Formeln för priset $K$ kronor blir

$$
K = 300 + 250 \cdot n
$$

Vi sätter in $n = 6$:

$$
K = 300 + 250 \cdot 6 = 300 + 1\,500 = 1\,800
$$

**Svar:** $K = 300 + 250 \cdot n$. Det kostar 1 800 kr.
:::
:::

::: variant bygg
**Tabellen visar vad det kostar att hyra en minigrävare.**

| Tid (h) | 1 | 2 | 3 | 4 |
|---|---|---|---|---|
| Pris (kr) | 1 100 | 1 550 | 2 000 | 2 450 |

**Bestäm en formel för priset $K$ kronor för $t$ timmar. Vad kostar det att hyra grävaren i 8 timmar?**

::: handskrift
typ: ma1a-prislista
variant: bygg
:::

::: textlosning
Priset ökar med 450 kr för varje timme:

$$
1\,550 - 1\,100 = 450
$$

Den fasta delen är priset för 1 timme minus ökningen:

$$
1\,100 - 450 = 650
$$

Formeln för priset $K$ kronor blir

$$
K = 650 + 450 \cdot t
$$

Vi sätter in $t = 8$:

$$
K = 650 + 450 \cdot 8 = 650 + 3\,600 = 4\,250
$$

**Svar:** $K = 650 + 450 \cdot t$. Det kostar 4 250 kr.
:::
:::

::: variant el
**Tabellen visar vad en elektriker tar för jobb av olika längd.**

| Tid (h) | 1 | 2 | 3 | 4 |
|---|---|---|---|---|
| Pris (kr) | 1 135 | 1 775 | 2 415 | 3 055 |

**Bestäm en formel för priset $K$ kronor för $t$ timmar. Vad kostar ett jobb som tar 6 timmar?**

::: handskrift
typ: ma1a-prislista
variant: el
:::

::: textlosning
Priset ökar med 640 kr för varje timme:

$$
1\,775 - 1\,135 = 640
$$

Den fasta delen är priset för 1 timme minus ökningen:

$$
1\,135 - 640 = 495
$$

Formeln för priset $K$ kronor blir

$$
K = 495 + 640 \cdot t
$$

Vi sätter in $t = 6$:

$$
K = 495 + 640 \cdot 6 = 495 + 3\,840 = 4\,335
$$

**Svar:** $K = 495 + 640 \cdot t$. Det kostar 4 335 kr.
:::
:::

::: variant fordon
**Tabellen visar vad en bilverkstad tar för reparationer av olika längd.**

| Tid (h) | 1 | 2 | 3 | 4 |
|---|---|---|---|---|
| Pris (kr) | 1 300 | 2 350 | 3 400 | 4 450 |

**Bestäm en formel för priset $K$ kronor för $t$ timmar. Vad kostar en reparation som tar 5 timmar?**

::: handskrift
typ: ma1a-prislista
variant: fordon
:::

::: textlosning
Priset ökar med 1 050 kr för varje timme:

$$
2\,350 - 1\,300 = 1\,050
$$

Den fasta delen är priset för 1 timme minus ökningen:

$$
1\,300 - 1\,050 = 250
$$

Formeln för priset $K$ kronor blir

$$
K = 250 + 1\,050 \cdot t
$$

Vi sätter in $t = 5$:

$$
K = 250 + 1\,050 \cdot 5 = 250 + 5\,250 = 5\,500
$$

**Svar:** $K = 250 + 1\,050 \cdot t$. Det kostar 5 500 kr.
:::
:::

::: variant frisor
**En salong hyr ut en frisörstol. Tabellen visar vad det kostar per månad beroende på hur många dagar stolen används.**

| Dagar | 1 | 2 | 3 | 4 |
|---|---|---|---|---|
| Pris (kr) | 1 800 | 2 100 | 2 400 | 2 700 |

**Bestäm en formel för priset $K$ kronor för $d$ dagar. Vad kostar stolen en månad då den används 16 dagar?**

::: handskrift
typ: ma1a-prislista
variant: frisor
:::

::: textlosning
Priset ökar med 300 kr för varje dag:

$$
2\,100 - 1\,800 = 300
$$

Den fasta delen är priset för 1 dag minus ökningen:

$$
1\,800 - 300 = 1\,500
$$

Formeln för priset $K$ kronor blir

$$
K = 1\,500 + 300 \cdot d
$$

Vi sätter in $d = 16$:

$$
K = 1\,500 + 300 \cdot 16 = 1\,500 + 4\,800 = 6\,300
$$

**Svar:** $K = 1\,500 + 300 \cdot d$. Det kostar 6 300 kr.
:::
:::

::: variant handel
**Tabellen visar vad en möbelbutik tar för hemleverans.**

| Antal kollin | 1 | 2 | 3 | 4 |
|---|---|---|---|---|
| Pris (kr) | 545 | 695 | 845 | 995 |

**Bestäm en formel för priset $K$ kronor för $n$ kollin. Vad kostar en leverans med 9 kollin?**

::: handskrift
typ: ma1a-prislista
variant: handel
:::

::: textlosning
Priset ökar med 150 kr för varje kolli:

$$
695 - 545 = 150
$$

Den fasta delen är priset för 1 kolli minus ökningen:

$$
545 - 150 = 395
$$

Formeln för priset $K$ kronor blir

$$
K = 395 + 150 \cdot n
$$

Vi sätter in $n = 9$:

$$
K = 395 + 150 \cdot 9 = 395 + 1\,350 = 1\,745
$$

**Svar:** $K = 395 + 150 \cdot n$. Det kostar 1 745 kr.
:::
:::

::: variant hotell
**Tabellen visar vad en vistelse i en stuga på ett hotell kostar, med städning.**

| Nätter | 1 | 2 | 3 | 4 |
|---|---|---|---|---|
| Pris (kr) | 1 500 | 2 700 | 3 900 | 5 100 |

**Bestäm en formel för priset $K$ kronor för $n$ nätter. Vad kostar en vistelse på 7 nätter?**

::: handskrift
typ: ma1a-prislista
variant: hotell
:::

::: textlosning
Priset ökar med 1 200 kr för varje natt:

$$
2\,700 - 1\,500 = 1\,200
$$

Den fasta delen är priset för 1 natt minus ökningen:

$$
1\,500 - 1\,200 = 300
$$

Formeln för priset $K$ kronor blir

$$
K = 300 + 1\,200 \cdot n
$$

Vi sätter in $n = 7$:

$$
K = 300 + 1\,200 \cdot 7 = 300 + 8\,400 = 8\,700
$$

**Svar:** $K = 300 + 1\,200 \cdot n$. Det kostar 8 700 kr.
:::
:::

::: variant industri
**Tabellen visar vad ett företag tar för att laserskära plåtar efter en ritning.**

| Antal plåtar | 1 | 2 | 3 | 4 |
|---|---|---|---|---|
| Pris (kr) | 465 | 530 | 595 | 660 |

**Bestäm en formel för priset $K$ kronor för $n$ plåtar. Vad kostar det att skära 20 plåtar?**

::: handskrift
typ: ma1a-prislista
variant: industri
:::

::: textlosning
Priset ökar med 65 kr för varje plåt:

$$
530 - 465 = 65
$$

Den fasta delen är priset för 1 plåt minus ökningen:

$$
465 - 65 = 400
$$

Formeln för priset $K$ kronor blir

$$
K = 400 + 65 \cdot n
$$

Vi sätter in $n = 20$:

$$
K = 400 + 65 \cdot 20 = 400 + 1\,300 = 1\,700
$$

**Svar:** $K = 400 + 65 \cdot n$. Det kostar 1 700 kr.
:::
:::

::: variant natur
**Tabellen visar vad en maskinstation tar för en traktor med förare.**

| Tid (h) | 1 | 2 | 3 | 4 |
|---|---|---|---|---|
| Pris (kr) | 1 750 | 2 700 | 3 650 | 4 600 |

**Bestäm en formel för priset $K$ kronor för $t$ timmar. Vad kostar ett jobb som tar 7 timmar?**

::: handskrift
typ: ma1a-prislista
variant: natur
:::

::: textlosning
Priset ökar med 950 kr för varje timme:

$$
2\,700 - 1\,750 = 950
$$

Den fasta delen är priset för 1 timme minus ökningen:

$$
1\,750 - 950 = 800
$$

Formeln för priset $K$ kronor blir

$$
K = 800 + 950 \cdot t
$$

Vi sätter in $t = 7$:

$$
K = 800 + 950 \cdot 7 = 800 + 6\,650 = 7\,450
$$

**Svar:** $K = 800 + 950 \cdot t$. Det kostar 7 450 kr.
:::
:::

::: variant restaurang
**Tabellen visar vad det kostar att hyra en festlokal.**

| Tid (h) | 1 | 2 | 3 | 4 |
|---|---|---|---|---|
| Pris (kr) | 2 500 | 3 000 | 3 500 | 4 000 |

**Bestäm en formel för priset $K$ kronor för $t$ timmar. Vad kostar lokalen i 9 timmar?**

::: handskrift
typ: ma1a-prislista
variant: restaurang
:::

::: textlosning
Priset ökar med 500 kr för varje timme:

$$
3\,000 - 2\,500 = 500
$$

Den fasta delen är priset för 1 timme minus ökningen:

$$
2\,500 - 500 = 2\,000
$$

Formeln för priset $K$ kronor blir

$$
K = 2\,000 + 500 \cdot t
$$

Vi sätter in $t = 9$:

$$
K = 2\,000 + 500 \cdot 9 = 2\,000 + 4\,500 = 6\,500
$$

**Svar:** $K = 2\,000 + 500 \cdot t$. Det kostar 6 500 kr.
:::
:::

::: variant vvs
**Tabellen visar vad en rörfirma tar för jobb av olika längd.**

| Tid (h) | 1 | 2 | 3 | 4 |
|---|---|---|---|---|
| Pris (kr) | 1 315 | 2 035 | 2 755 | 3 475 |

**Bestäm en formel för priset $K$ kronor för $t$ timmar. Vad kostar ett jobb som tar 5 timmar?**

::: handskrift
typ: ma1a-prislista
variant: vvs
:::

::: textlosning
Priset ökar med 720 kr för varje timme:

$$
2\,035 - 1\,315 = 720
$$

Den fasta delen är priset för 1 timme minus ökningen:

$$
1\,315 - 720 = 595
$$

Formeln för priset $K$ kronor blir

$$
K = 595 + 720 \cdot t
$$

Vi sätter in $t = 5$:

$$
K = 595 + 720 \cdot 5 = 595 + 3\,600 = 4\,195
$$

**Svar:** $K = 595 + 720 \cdot t$. Det kostar 4 195 kr.
:::
:::

::: variant vard
**Tabellen visar vad hemtjänsten i en kommun kostar per månad.**

| Hemtjänst (h per månad) | 1 | 2 | 3 | 4 |
|---|---|---|---|---|
| Pris (kr) | 535 | 870 | 1 205 | 1 540 |

**Bestäm en formel för priset $K$ kronor för $t$ timmar. Vad kostar en månad med 6 timmars hemtjänst?**

::: handskrift
typ: ma1a-prislista
variant: vard
:::

::: textlosning
Priset ökar med 335 kr för varje timme:

$$
870 - 535 = 335
$$

Den fasta delen är priset för 1 timme minus ökningen:

$$
535 - 335 = 200
$$

Formeln för priset $K$ kronor blir

$$
K = 200 + 335 \cdot t
$$

Vi sätter in $t = 6$:

$$
K = 200 + 335 \cdot 6 = 200 + 2\,010 = 2\,210
$$

**Svar:** $K = 200 + 335 \cdot t$. Det kostar 2 210 kr.
:::
:::
:::

## Generella samband

Med variabler kan man visa att något gäller för **alla** tal, inte bara för
de tal man har prövat. Det kallas ett **generellt samband**.

::: exempel "Exempel 3 — Tre tal i rad"
hjälpmedel: utan
**Visa att summan av tre heltal som följer på varandra alltid är delbar med 3.**

::: handskrift
typ: ma1a-tretal
:::

::: textlosning
Vi prövar först: $4 + 5 + 6 = 15$ och $10 + 11 + 12 = 33$. Båda är delbara med 3. Men det visar bara att det gäller för just de talen.

Låt det första talet vara $n$. Då är de andra $n + 1$ och $n + 2$. Summan är

$$
n + (n + 1) + (n + 2) = 3n + 3
$$

Vi bryter ut 3:

$$
3n + 3 = 3(n + 1)
$$

Summan är 3 gånger ett heltal, alltså är den delbar med 3, vilket heltal $n$ än är.
:::
:::

::: sammanfattning "Sammanfattning"
::: sampunkt "Talföljd"
- Tal i en bestämd ordning: 4, 7, 10, 13, …
- Varje tal kallas ett element.
:::

::: sampunkt "Hitta formeln"
- Ökningen per steg står framför $n$.
- Justera så att det första talet stämmer: $3n + 1$.
- Kontrollera med ett annat tal.
:::

::: sampunkt "Prislistor"
- Ökningen är priset per enhet.
- Första priset minus ökningen är den fasta avgiften.
- $K = 495 + 640t$
:::

::: sampunkt "Generellt samband"
- Gäller för alla tal, inte bara de man prövat.
- Visas med variabler: $n + (n + 1) + (n + 2) = 3(n + 1)$.
:::
:::
