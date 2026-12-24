---
id: ma1a-3.8
title: Mönster och generella samband
course: Matematik nivå 1a
chapter: Formler och ekvationer
chapterNumber: 3
section: '3.8'
---

# Mönster och generella samband

En prislista, bord som ställs i rad eller figurer som växer: ofta ökar något
lika mycket i varje steg. Hittar man **mönstret** kan man skriva en formel. Då
slipper man räkna steg för steg för att veta hur det ser ut långt fram.

## Talföljder

En **talföljd** är tal som står i en bestämd ordning, till exempel
4, 7, 10, 13, … Varje tal i följden kallas ett **element**.

Vilket är det hundrade talet? Vi kan addera 3 om och om igen, men en formel går
fortare. Låt $n$ vara talets nummer i ordningen: det första talet har $n = 1$,
det andra $n = 2$ och så vidare. Talen ökar med 3 varje gång, och det gör
$3n$ också:

::: stegvis "kolumner"
| $n$ | 1 | 2 | 3 | 4 |
| --- | --- | --- | --- | --- |
| $3n$ | 3 | 6 | 9 | 12 |
| Talet | 4 | 7 | 10 | 13 |
:::

Varje tal i följden är 1 större än $3n$. Formeln är alltså $3n + 1$, och det
hundrade talet är $3 \cdot 100 + 1 = 301$.

::: formel "Formel när ökningen är lika stor varje gång"
1. Räkna ut hur mycket talen ökar. Det blir talet framför $n$.
2. Sätt in $n = 1$. Lägg till eller dra ifrån så att det blir det första talet.
3. Kontrollera formeln med ett annat tal i följden.
:::

::: exempel "Exempel 1 — Stickor i en rad (Grund)"
hjälpmedel: utan
**Figurerna byggs av stickor.<br>a)&nbsp;Skriv en formel för antalet stickor i figur $n$.<br>b)&nbsp;Hur många stickor behövs till figur 20?**

::: figur
<svg viewBox="0 0 264 70" width="358" height="95" role="img" aria-label="Figur 1 är en ruta av 4 stickor, figur 2 är två rutor i rad av 7 stickor och figur 3 är tre rutor i rad av 10 stickor." font-family="Poppins, sans-serif"><g stroke="#a0522d" stroke-width="3.2" stroke-linecap="round"><line x1="14" y1="15" x2="14" y2="37"/><line x1="42" y1="15" x2="42" y2="37"/><line x1="17" y1="12" x2="39" y2="12"/><line x1="17" y1="40" x2="39" y2="40"/><text x="28" y="62" font-size="15" text-anchor="middle" fill="#0f1620" stroke="none">Figur 1</text><line x1="78" y1="15" x2="78" y2="37"/><line x1="106" y1="15" x2="106" y2="37"/><line x1="134" y1="15" x2="134" y2="37"/><line x1="81" y1="12" x2="103" y2="12"/><line x1="81" y1="40" x2="103" y2="40"/><line x1="109" y1="12" x2="131" y2="12"/><line x1="109" y1="40" x2="131" y2="40"/><text x="106" y="62" font-size="15" text-anchor="middle" fill="#0f1620" stroke="none">Figur 2</text><line x1="166" y1="15" x2="166" y2="37"/><line x1="194" y1="15" x2="194" y2="37"/><line x1="222" y1="15" x2="222" y2="37"/><line x1="250" y1="15" x2="250" y2="37"/><line x1="169" y1="12" x2="191" y2="12"/><line x1="169" y1="40" x2="191" y2="40"/><line x1="197" y1="12" x2="219" y2="12"/><line x1="197" y1="40" x2="219" y2="40"/><line x1="225" y1="12" x2="247" y2="12"/><line x1="225" y1="40" x2="247" y2="40"/><text x="208" y="62" font-size="15" text-anchor="middle" fill="#0f1620" stroke="none">Figur 3</text></g></svg>
:::

::: handskrift
typ: ma1a-stickor
:::

::: textlosning
**a)** Vi räknar stickorna i figurerna:

| Figur | 1 | 2 | 3 |
| --- | --- | --- | --- |
| Stickor | 4 | 7 | 10 |

Varje ny ruta behöver 3 nya stickor, så talet framför $n$ är 3. För figur 1 är $3 \cdot 1 = 3$, men figuren har 4 stickor. Vi lägger till 1. Det är den första stickan längst till vänster.

$$
\text{antal stickor} = 3n + 1
$$

Kontroll med figur 3: $3 \cdot 3 + 1 = 9 + 1 = 10$ stämmer.

**Svar:** $3n + 1$ stickor

**b)** Vi sätter in $n = 20$ i formeln från a), $3n + 1$:

$$
3 \cdot 20 + 1 = 60 + 1 = 61
$$

**Svar:** 61 stickor
:::
:::

## Formeln bakom en prislista

En prislista där priset ökar lika mycket för varje timme, natt eller styck är
också ett mönster. Talet framför variabeln är priset per timme, natt eller styck.
Det som läggs till är en fast avgift, som man betalar en gång.

::: exempel "Exempel 2 — Formeln bakom prislistan (Mellan)"
hjälpmedel: utan
::: variant standard
**Tabellen visar vad det kostar att hyra ett förråd olika länge.**

| Månader | 1 | 2 | 3 | 4 |
| --- | --- | --- | --- | --- |
| Pris (kr) | 700 | 1 100 | 1 500 | 1 900 |

**a)&nbsp;Skriv en formel för priset $K$ kronor för $n$ månader.<br>b)&nbsp;Vad kostar det att hyra förrådet i 7 månader?**

::: handskrift
typ: ma1a-prislista
variant: standard
:::

::: textlosning
**a)** Priset ökar lika mycket för varje månad:

$$
1\,100 - 700 = 400
$$

Talet framför $n$ är alltså 400. Den fasta delen är priset för 1 månad minus ökningen:

$$
700 - 400 = 300
$$

Formeln blir

$$
K = 300 + 400 \cdot n
$$

Kontroll med $n = 4$: $300 + 400 \cdot 4 = 300 + 1\,600 = 1\,900$ stämmer.

**Svar:** $K = 300 + 400 \cdot n$

**b)** Vi sätter in $n = 7$ i formeln från a), $K = 300 + 400 \cdot n$:

$$
K = 300 + 400 \cdot 7 = 300 + 2\,800 = 3\,100
$$

**Svar:** 3 100 kr
:::
:::

::: variant barn
**Tabellen visar vad fritidsgårdens läger kostar per ungdom.**

| Nätter | 1 | 2 | 3 | 4 |
| --- | --- | --- | --- | --- |
| Pris (kr) | 550 | 800 | 1 050 | 1 300 |

**a)&nbsp;Skriv en formel för priset $K$ kronor för $n$ nätter.<br>b)&nbsp;Vad kostar ett läger på 6 nätter?**

::: handskrift
typ: ma1a-prislista
variant: barn
:::

::: textlosning
**a)** Priset ökar lika mycket för varje natt:

$$
800 - 550 = 250
$$

Talet framför $n$ är alltså 250. Den fasta delen är priset för 1 natt minus ökningen:

$$
550 - 250 = 300
$$

Formeln blir

$$
K = 300 + 250 \cdot n
$$

Kontroll med $n = 4$: $300 + 250 \cdot 4 = 300 + 1\,000 = 1\,300$ stämmer.

**Svar:** $K = 300 + 250 \cdot n$

**b)** Vi sätter in $n = 6$ i formeln från a), $K = 300 + 250 \cdot n$:

$$
K = 300 + 250 \cdot 6 = 300 + 1\,500 = 1\,800
$$

**Svar:** 1 800 kr
:::
:::

::: variant bygg
**Tabellen visar vad det kostar att hyra en bordssåg med leverans.**

| Dagar | 1 | 2 | 3 | 4 |
| --- | --- | --- | --- | --- |
| Pris (kr) | 550 | 900 | 1 250 | 1 600 |

**a)&nbsp;Skriv en formel för priset $K$ kronor för $d$ dagar.<br>b)&nbsp;Vad kostar det att hyra sågen i 8 dagar?**

::: handskrift
typ: ma1a-prislista
variant: bygg
:::

::: textlosning
**a)** Priset ökar lika mycket för varje dag:

$$
900 - 550 = 350
$$

Talet framför $d$ är alltså 350. Den fasta delen är priset för 1 dag minus ökningen:

$$
550 - 350 = 200
$$

Formeln blir

$$
K = 200 + 350 \cdot d
$$

Kontroll med $d = 4$: $200 + 350 \cdot 4 = 200 + 1\,400 = 1\,600$ stämmer.

**Svar:** $K = 200 + 350 \cdot d$

**b)** Vi sätter in $d = 8$ i formeln från a), $K = 200 + 350 \cdot d$:

$$
K = 200 + 350 \cdot 8 = 200 + 2\,800 = 3\,000
$$

**Svar:** 3 000 kr
:::
:::

::: variant el
**Tabellen visar vad det kostar att hyra ett elverk med leverans.**

| Dagar | 1 | 2 | 3 | 4 |
| --- | --- | --- | --- | --- |
| Pris (kr) | 1 050 | 1 700 | 2 350 | 3 000 |

**a)&nbsp;Skriv en formel för priset $K$ kronor för $d$ dagar.<br>b)&nbsp;Vad kostar det att hyra elverket i 6 dagar?**

::: handskrift
typ: ma1a-prislista
variant: el
:::

::: textlosning
**a)** Priset ökar lika mycket för varje dag:

$$
1\,700 - 1\,050 = 650
$$

Talet framför $d$ är alltså 650. Den fasta delen är priset för 1 dag minus ökningen:

$$
1\,050 - 650 = 400
$$

Formeln blir

$$
K = 400 + 650 \cdot d
$$

Kontroll med $d = 4$: $400 + 650 \cdot 4 = 400 + 2\,600 = 3\,000$ stämmer.

**Svar:** $K = 400 + 650 \cdot d$

**b)** Vi sätter in $d = 6$ i formeln från a), $K = 400 + 650 \cdot d$:

$$
K = 400 + 650 \cdot 6 = 400 + 3\,900 = 4\,300
$$

**Svar:** 4 300 kr
:::
:::

::: variant fordon
**Tabellen visar vad en bilverkstad tar för en lånebil.**

| Dagar | 1 | 2 | 3 | 4 |
| --- | --- | --- | --- | --- |
| Pris (kr) | 550 | 900 | 1 250 | 1 600 |

**a)&nbsp;Skriv en formel för priset $K$ kronor för $d$ dagar.<br>b)&nbsp;Vad kostar lånebilen i 9 dagar?**

::: handskrift
typ: ma1a-prislista
variant: fordon
:::

::: textlosning
**a)** Priset ökar lika mycket för varje dag:

$$
900 - 550 = 350
$$

Talet framför $d$ är alltså 350. Den fasta delen är priset för 1 dag minus ökningen:

$$
550 - 350 = 200
$$

Formeln blir

$$
K = 200 + 350 \cdot d
$$

Kontroll med $d = 4$: $200 + 350 \cdot 4 = 200 + 1\,400 = 1\,600$ stämmer.

**Svar:** $K = 200 + 350 \cdot d$

**b)** Vi sätter in $d = 9$ i formeln från a), $K = 200 + 350 \cdot d$:

$$
K = 200 + 350 \cdot 9 = 200 + 3\,150 = 3\,350
$$

**Svar:** 3 350 kr
:::
:::

::: variant frisor
**Tabellen visar vad det kostar per månad att hyra en stol i en salong, beroende på hur många dagar stolen används.**

| Dagar | 1 | 2 | 3 | 4 |
| --- | --- | --- | --- | --- |
| Pris (kr) | 1 800 | 2 100 | 2 400 | 2 700 |

**a)&nbsp;Skriv en formel för priset $K$ kronor för $d$ dagar.<br>b)&nbsp;Vad kostar en månad då stolen används 16 dagar?**

::: handskrift
typ: ma1a-prislista
variant: frisor
:::

::: textlosning
**a)** Priset ökar lika mycket för varje dag:

$$
2\,100 - 1\,800 = 300
$$

Talet framför $d$ är alltså 300. Den fasta delen är priset för 1 dag minus ökningen:

$$
1\,800 - 300 = 1\,500
$$

Formeln blir

$$
K = 1\,500 + 300 \cdot d
$$

Kontroll med $d = 4$: $1\,500 + 300 \cdot 4 = 1\,500 + 1\,200 = 2\,700$ stämmer.

**Svar:** $K = 1\,500 + 300 \cdot d$

**b)** Vi sätter in $d = 16$ i formeln från a), $K = 1\,500 + 300 \cdot d$:

$$
K = 1\,500 + 300 \cdot 16 = 1\,500 + 4\,800 = 6\,300
$$

**Svar:** 6 300 kr
:::
:::

::: variant handel
**Tabellen visar vad en möbelbutik tar för hemleverans av olika antal paket.**

| Paket | 1 | 2 | 3 | 4 |
| --- | --- | --- | --- | --- |
| Pris (kr) | 545 | 695 | 845 | 995 |

**a)&nbsp;Skriv en formel för priset $K$ kronor för $n$ paket.<br>b)&nbsp;Vad kostar en leverans med 9 paket?**

::: handskrift
typ: ma1a-prislista
variant: handel
:::

::: textlosning
**a)** Priset ökar lika mycket för varje paket:

$$
695 - 545 = 150
$$

Talet framför $n$ är alltså 150. Den fasta delen är priset för 1 paket minus ökningen:

$$
545 - 150 = 395
$$

Formeln blir

$$
K = 395 + 150 \cdot n
$$

Kontroll med $n = 4$: $395 + 150 \cdot 4 = 395 + 600 = 995$ stämmer.

**Svar:** $K = 395 + 150 \cdot n$

**b)** Vi sätter in $n = 9$ i formeln från a), $K = 395 + 150 \cdot n$:

$$
K = 395 + 150 \cdot 9 = 395 + 1\,350 = 1\,745
$$

**Svar:** 1 745 kr
:::
:::

::: variant hotell
**Tabellen visar vad det kostar att bo i en av hotellets stugor. Städningen ingår i priset.**

| Nätter | 1 | 2 | 3 | 4 |
| --- | --- | --- | --- | --- |
| Pris (kr) | 1 500 | 2 700 | 3 900 | 5 100 |

**a)&nbsp;Skriv en formel för priset $K$ kronor för $n$ nätter.<br>b)&nbsp;Vad kostar en vistelse på 7 nätter?**

::: handskrift
typ: ma1a-prislista
variant: hotell
:::

::: textlosning
**a)** Priset ökar lika mycket för varje natt:

$$
2\,700 - 1\,500 = 1\,200
$$

Talet framför $n$ är alltså 1 200. Den fasta delen är priset för 1 natt minus ökningen:

$$
1\,500 - 1\,200 = 300
$$

Formeln blir

$$
K = 300 + 1\,200 \cdot n
$$

Kontroll med $n = 4$: $300 + 1\,200 \cdot 4 = 300 + 4\,800 = 5\,100$ stämmer.

**Svar:** $K = 300 + 1\,200 \cdot n$

**b)** Vi sätter in $n = 7$ i formeln från a), $K = 300 + 1\,200 \cdot n$:

$$
K = 300 + 1\,200 \cdot 7 = 300 + 8\,400 = 8\,700
$$

**Svar:** 8 700 kr
:::
:::

::: variant industri
**Tabellen visar vad ett företag tar för att laserskära plåtar efter en ritning.**

| Plåtar | 1 | 2 | 3 | 4 |
| --- | --- | --- | --- | --- |
| Pris (kr) | 465 | 530 | 595 | 660 |

**a)&nbsp;Skriv en formel för priset $K$ kronor för $n$ plåtar.<br>b)&nbsp;Vad kostar det att skära 20 plåtar?**

::: handskrift
typ: ma1a-prislista
variant: industri
:::

::: textlosning
**a)** Priset ökar lika mycket för varje plåt:

$$
530 - 465 = 65
$$

Talet framför $n$ är alltså 65. Den fasta delen är priset för 1 plåt minus ökningen:

$$
465 - 65 = 400
$$

Formeln blir

$$
K = 400 + 65 \cdot n
$$

Kontroll med $n = 4$: $400 + 65 \cdot 4 = 400 + 260 = 660$ stämmer.

**Svar:** $K = 400 + 65 \cdot n$

**b)** Vi sätter in $n = 20$ i formeln från a), $K = 400 + 65 \cdot n$:

$$
K = 400 + 65 \cdot 20 = 400 + 1\,300 = 1\,700
$$

**Svar:** 1 700 kr
:::
:::

::: variant natur
**Tabellen visar vad en arborist tar för att fälla träd.**

| Träd | 1 | 2 | 3 | 4 |
| --- | --- | --- | --- | --- |
| Pris (kr) | 2 400 | 3 900 | 5 400 | 6 900 |

**a)&nbsp;Skriv en formel för priset $K$ kronor för $n$ träd.<br>b)&nbsp;Vad kostar det att fälla 6 träd?**

::: handskrift
typ: ma1a-prislista
variant: natur
:::

::: textlosning
**a)** Priset ökar lika mycket för varje träd:

$$
3\,900 - 2\,400 = 1\,500
$$

Talet framför $n$ är alltså 1 500. Den fasta delen är priset för 1 träd minus ökningen:

$$
2\,400 - 1\,500 = 900
$$

Formeln blir

$$
K = 900 + 1\,500 \cdot n
$$

Kontroll med $n = 4$: $900 + 1\,500 \cdot 4 = 900 + 6\,000 = 6\,900$ stämmer.

**Svar:** $K = 900 + 1\,500 \cdot n$

**b)** Vi sätter in $n = 6$ i formeln från a), $K = 900 + 1\,500 \cdot n$:

$$
K = 900 + 1\,500 \cdot 6 = 900 + 9\,000 = 9\,900
$$

**Svar:** 9 900 kr
:::
:::

::: variant restaurang
**Tabellen visar vad det kostar att hyra en festlokal.**

| Tid (h) | 1 | 2 | 3 | 4 |
| --- | --- | --- | --- | --- |
| Pris (kr) | 2 500 | 3 000 | 3 500 | 4 000 |

**a)&nbsp;Skriv en formel för priset $K$ kronor för $t$ timmar.<br>b)&nbsp;Vad kostar det att hyra lokalen i 9 timmar?**

::: handskrift
typ: ma1a-prislista
variant: restaurang
:::

::: textlosning
**a)** Priset ökar lika mycket för varje timme:

$$
3\,000 - 2\,500 = 500
$$

Talet framför $t$ är alltså 500. Den fasta delen är priset för 1 timme minus ökningen:

$$
2\,500 - 500 = 2\,000
$$

Formeln blir

$$
K = 2\,000 + 500 \cdot t
$$

Kontroll med $t = 4$: $2\,000 + 500 \cdot 4 = 2\,000 + 2\,000 = 4\,000$ stämmer.

**Svar:** $K = 2\,000 + 500 \cdot t$

**b)** Vi sätter in $t = 9$ i formeln från a), $K = 2\,000 + 500 \cdot t$:

$$
K = 2\,000 + 500 \cdot 9 = 2\,000 + 4\,500 = 6\,500
$$

**Svar:** 6 500 kr
:::
:::

::: variant vvs
**Tabellen visar vad det kostar att hyra en värmepanna med leverans medan husets egen panna byts.**

| Dygn | 1 | 2 | 3 | 4 |
| --- | --- | --- | --- | --- |
| Pris (kr) | 1 950 | 2 400 | 2 850 | 3 300 |

**a)&nbsp;Skriv en formel för priset $K$ kronor för $d$ dygn.<br>b)&nbsp;Vad kostar det att hyra pannan i 8 dygn?**

::: handskrift
typ: ma1a-prislista
variant: vvs
:::

::: textlosning
**a)** Priset ökar lika mycket för varje dygn:

$$
2\,400 - 1\,950 = 450
$$

Talet framför $d$ är alltså 450. Den fasta delen är priset för 1 dygn minus ökningen:

$$
1\,950 - 450 = 1\,500
$$

Formeln blir

$$
K = 1\,500 + 450 \cdot d
$$

Kontroll med $d = 4$: $1\,500 + 450 \cdot 4 = 1\,500 + 1\,800 = 3\,300$ stämmer.

**Svar:** $K = 1\,500 + 450 \cdot d$

**b)** Vi sätter in $d = 8$ i formeln från a), $K = 1\,500 + 450 \cdot d$:

$$
K = 1\,500 + 450 \cdot 8 = 1\,500 + 3\,600 = 5\,100
$$

**Svar:** 5 100 kr
:::
:::

::: variant vard
**Tabellen visar vad hemtjänsten i en kommun kostar per månad.**

| Tid (h) | 1 | 2 | 3 | 4 |
| --- | --- | --- | --- | --- |
| Pris (kr) | 535 | 870 | 1 205 | 1 540 |

**a)&nbsp;Skriv en formel för priset $K$ kronor för $t$ timmar.<br>b)&nbsp;Vad kostar en månad med 6 timmars hemtjänst?**

::: handskrift
typ: ma1a-prislista
variant: vard
:::

::: textlosning
**a)** Priset ökar lika mycket för varje timme:

$$
870 - 535 = 335
$$

Talet framför $t$ är alltså 335. Den fasta delen är priset för 1 timme minus ökningen:

$$
535 - 335 = 200
$$

Formeln blir

$$
K = 200 + 335 \cdot t
$$

Kontroll med $t = 4$: $200 + 335 \cdot 4 = 200 + 1\,340 = 1\,540$ stämmer.

**Svar:** $K = 200 + 335 \cdot t$

**b)** Vi sätter in $t = 6$ i formeln från a), $K = 200 + 335 \cdot t$:

$$
K = 200 + 335 \cdot 6 = 200 + 2\,010 = 2\,210
$$

**Svar:** 2 210 kr
:::
:::
:::

## När talen minskar

Talföljden 20, 17, 14, 11, … minskar med 3 varje gång. Då är talet framför $n$
lika med $-3$. För $n = 1$ är $-3 \cdot 1 = -3$, och för att det ska bli 20 måste
vi lägga till 23. Formeln är $-3n + 23$, som oftast skrivs $23 - 3n$. Kontroll
med $n = 4$: $23 - 3 \cdot 4 = 23 - 12 = 11$ stämmer.

::: exempel "Exempel 3 — Ljuset som brinner (Mellan)"
hjälpmedel: utan
**Figuren visar samma ljus när det har brunnit i 1, 2 och 3 timmar.<br>a)&nbsp;Skriv en formel för ljusets längd $L$ cm efter $t$ timmar.<br>b)&nbsp;Efter hur många timmar är ljuset 4 cm långt?**

::: figur
<svg viewBox="0 0 264 144" width="358" height="195" role="img" aria-label="Samma ljus vid tre tillfällen: 22 cm efter 1 timme, 19 cm efter 2 timmar och 16 cm efter 3 timmar." font-family="Poppins, sans-serif"><path d="M 42 12.8 C 49 21.8 47 27.8 42 28.8 C 37 27.8 35 21.8 42 12.8 Z" fill="#f2a93b" stroke="#c9741a" stroke-width="1"/><line x1="42" y1="32.8" x2="42" y2="25.8" stroke="#3a2f26" stroke-width="1.8"/><rect x="35" y="32.8" width="14" height="79.2" rx="2" fill="#f3e3c0" stroke="#8a7348" stroke-width="1.3"/><path d="M 22 112 H 62 L 57 120 H 27 Z" fill="#8d99a6" stroke="#4d5863" stroke-width="1.2"/><text x="54" y="77.4" font-size="15" fill="#0f1620">22 cm</text><text x="42" y="137" font-size="15" text-anchor="middle" fill="#0f1620">1 h</text><path d="M 126 23.6 C 133 32.6 131 38.6 126 39.6 C 121 38.6 119 32.6 126 23.6 Z" fill="#f2a93b" stroke="#c9741a" stroke-width="1"/><line x1="126" y1="43.6" x2="126" y2="36.6" stroke="#3a2f26" stroke-width="1.8"/><rect x="119" y="43.6" width="14" height="68.4" rx="2" fill="#f3e3c0" stroke="#8a7348" stroke-width="1.3"/><path d="M 106 112 H 146 L 141 120 H 111 Z" fill="#8d99a6" stroke="#4d5863" stroke-width="1.2"/><text x="138" y="82.8" font-size="15" fill="#0f1620">19 cm</text><text x="126" y="137" font-size="15" text-anchor="middle" fill="#0f1620">2 h</text><path d="M 210 34.4 C 217 43.4 215 49.4 210 50.4 C 205 49.4 203 43.4 210 34.4 Z" fill="#f2a93b" stroke="#c9741a" stroke-width="1"/><line x1="210" y1="54.4" x2="210" y2="47.4" stroke="#3a2f26" stroke-width="1.8"/><rect x="203" y="54.4" width="14" height="57.6" rx="2" fill="#f3e3c0" stroke="#8a7348" stroke-width="1.3"/><path d="M 190 112 H 230 L 225 120 H 195 Z" fill="#8d99a6" stroke="#4d5863" stroke-width="1.2"/><text x="222" y="88.2" font-size="15" fill="#0f1620">16 cm</text><text x="210" y="137" font-size="15" text-anchor="middle" fill="#0f1620">3 h</text></svg>
:::

::: handskrift
typ: ma1a-ljuset
:::

::: textlosning
**a)** Ljuset blir 3 cm kortare varje timme, från 22 cm till 19 cm till 16 cm. Talet framför $t$ är alltså $-3$. En timme tidigare, innan ljuset tändes, var det 3 cm längre än 22 cm:

$$
22 + 3 = 25
$$

Formeln blir

$$
L = 25 - 3 \cdot t
$$

Kontroll med $t = 3$: $25 - 3 \cdot 3 = 25 - 9 = 16$ stämmer.

**Svar:** $L = 25 - 3 \cdot t$

**b)** Vi sätter in $L = 4$ i formeln från a), $L = 25 - 3 \cdot t$, och löser ekvationen:

$$
4 = 25 - 3 \cdot t
$$

Vi subtraherar 25 i båda led:

$$
4 \mathbin{\mathbf{-}} \mathbf{25} = 25 - 3 \cdot t \mathbin{\mathbf{-}} \mathbf{25}
$$

$$
-21 = -3 \cdot t
$$

Sedan dividerar vi båda led med $-3$:

$$
\dfrac{-21}{\mathbf{-3}} = \dfrac{-3 \cdot t}{\mathbf{-3}}
$$

$$
7 = t
$$

Kontroll: $25 - 3 \cdot 7 = 25 - 21 = 4$ stämmer.

**Svar:** Efter 7 timmar
:::
:::

Alla talföljder ändras inte lika mycket varje gång. I talföljden 1, 2, 4, 8, …
fördubblas talen: ökningen är först 1, sedan 2 och sedan 4. Då går det inte att
använda metoden i rutan.

## Generella samband

Lägg ihop tre heltal i rad: $4 + 5 + 6 = 15$ och $10 + 11 + 12 = 33$. Båda
summorna går att dela med 3. Gäller det alltid? Några exempel räcker inte för
att veta det. Med en variabel, som kan vara vilket heltal som helst, kan man visa
att det gäller för **alla** heltal. Det kallas ett **generellt samband**.

::: exempel "Exempel 4 — Tre tal i rad (Avancerad)"
hjälpmedel: utan
**Visa att summan av tre heltal som följer på varandra alltid går att dela med 3.**

::: handskrift
typ: ma1a-tretal
:::

::: textlosning
Låt det första talet vara $n$. Då är nästa tal $n + 1$ och det tredje $n + 2$. Summan är

$$
n + (n + 1) + (n + 2) = 3n + 3
$$

Båda termerna går att dela med 3. Vi bryter ut 3:

$$
3n + 3 = 3(n + 1)
$$

Summan är 3 gånger heltalet $n + 1$. Därför går den alltid att dela med 3, vilket heltal $n$ än är.
:::
:::

::: sammanfattning "Sammanfattning"
::: sampunkt "Talföljd"
- Tal i en bestämd ordning, till exempel 4, 7, 10, 13, …
- Varje tal kallas ett **element**.
- $n$ är talets nummer i ordningen.
:::

::: sampunkt "Hitta formeln"
- Ökningen är talet framför $n$: talen ökar med 3, alltså $3n$.
- Få det första talet att stämma: $3n + 1$.
- Kontrollera med ett annat tal: $3 \cdot 4 + 1 = 13$.
:::

::: sampunkt "Prislistor och minskning"
- Fast avgift: det första priset minus ökningen.
- 700 kr, 1 100 kr, 1 500 kr ger $K = 300 + 400 \cdot n$.
- Minskar talen är talet framför $n$ negativt: 20, 17, 14, … ger $23 - 3n$.
:::

::: sampunkt "Generellt samband"
- Gäller för alla tal, inte bara de man har prövat.
- Visas med en variabel.
- $n + (n + 1) + (n + 2) = 3(n + 1)$ går alltid att dela med 3.
:::
:::
