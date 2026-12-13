---
id: ma2a-1.1
title: Uttryck, ekvationer och formler i arbetslivet
course: Matematik nivå 2a
chapter: Algebra och andragradsekvationer
chapterNumber: 1
section: '1.1'
---

# Uttryck, ekvationer och formler i arbetslivet

I nivå 1a använde du uttryck, ekvationer och formler för att räkna på lön,
material och tid. I nivå 2a bygger allt vidare på de verktygen: du kommer
att multiplicera parenteser, lösa ekvationer i flera steg och skriva om
formler. Det här avsnittet repeterar grunderna och tar dem ett steg längre.

## Förenkla uttryck

Ett uttryck förenklas genom att man multiplicerar in i parenteser och slår
ihop termer av samma slag. Termer av samma slag har samma variabel med
samma exponent: $3x$ och $-4x$ kan slås ihop, men $x^2$ och $x$ kan inte det.

::: formel "Räkneregler för uttryck"
- Multiplicera in: $a(b + c) = ab + ac$
- Minus framför en parentes byter tecken på varje term: $-(b + c) = -b - c$
- Slå ihop termer av samma slag: $5x + 2x = 7x$ och $3x^2 - x^2 = 2x^2$
:::

::: exempel "Exempel 1 — Multiplicera in och slå ihop"
hjälpmedel: utan
**Förenkla uttrycken.<br>a)&nbsp;$3(2x + 5) - 4x$&emsp;&emsp;b)&nbsp;$x(x + 5) - 3x$**

::: handskrift
typ: ma2a-forenkla
:::

::: textlosning
**a)** Vi multiplicerar in 3 i parentesen och slår sedan ihop $x$-termerna:

$$
3(2x + 5) - 4x = 6x + 15 - 4x = 2x + 15
$$

**Svar:** $2x + 15$

**b)** Vi multiplicerar in $x$ i parentesen. $x \cdot x = x^2$ och $x \cdot 5 = 5x$:

$$
x(x + 5) - 3x = x^2 + 5x - 3x = x^2 + 2x
$$

$x^2$ och $2x$ är inte termer av samma slag, så uttrycket går inte att förenkla mer.

**Svar:** $x^2 + 2x$
:::
:::

## Lösa ekvationer

En ekvation löses genom att man gör samma sak i båda led tills $x$ står
ensamt. Med parenteser och flera termer är det lättast att arbeta i en
bestämd ordning.

::: formel "Ekvationslösning steg för steg"
1. Multiplicera in i parenteserna.
2. Samla alla $x$-termer i ett led.
3. Ta bort termen som står bredvid $x$-termen.
4. Dividera med talet framför $x$, eller multiplicera med nämnaren.
5. Pröva lösningen genom att sätta in den i den ursprungliga ekvationen.
:::

::: exempel "Exempel 2 — Ekvationer i flera steg"
hjälpmedel: utan
**Lös ekvationerna.<br>a)&nbsp;$4(x - 3) = x + 9$&emsp;&emsp;b)&nbsp;$\dfrac{x}{5} + 3 = 7$**

::: handskrift
typ: ma2a-ekvflera
:::

::: textlosning
**a)** Vi multiplicerar in 4 i parentesen:

$$
4x - 12 = x + 9
$$

Vi subtraherar $x$ i båda led, så att $x$ bara står i vänstra ledet:

$$
4x - 12 - x = x + 9 - x
$$

$$
3x - 12 = 9
$$

Vi adderar 12 i båda led:

$$
3x - 12 + 12 = 9 + 12
$$

$$
3x = 21
$$

Vi dividerar båda led med 3:

$$
\dfrac{3x}{3} = \dfrac{21}{3}
$$

$$
x = 7
$$

Prövning: vänstra ledet blir $4(7 - 3) = 16$ och högra ledet $7 + 9 = 16$. Det stämmer.

**Svar:** $x = 7$

**b)** Vi subtraherar 3 i båda led:

$$
\dfrac{x}{5} + 3 - 3 = 7 - 3
$$

$$
\dfrac{x}{5} = 4
$$

$x$ divideras med 5, så vi multiplicerar båda led med 5:

$$
\dfrac{x}{5} \cdot 5 = 4 \cdot 5
$$

$$
x = 20
$$

**Svar:** $x = 20$
:::
:::

## Formler i arbetslivet

Många priser och tider består av en fast del och en del som växer med
antalet: en framkörningsavgift plus ett timpris, en ställtid plus en tid per
detalj. Formeln har då formen

$$
y = m + k \cdot x
$$

där $m$ är den fasta delen och $k$ är det som tillkommer för varje enhet av
$x$. Vill man veta $x$ när $y$ är känt löser man ut $x$ ur formeln, på
samma sätt som när man löser en ekvation: först tar man bort termen $m$,
sedan faktorn $k$.

::: exempel "Exempel 3 — Lös ut och räkna"
hjälpmedel: räknare
::: variant standard
**En taxiresa kostar $K = 45 + 14s$ kronor, där $s$ är sträckan i kilometer.<br>a)&nbsp;Lös ut $s$ ur formeln.<br>b)&nbsp;Hur lång var en resa som kostade 395 kr?**

::: handskrift
typ: ma2a-formellosut
variant: standard
:::

::: textlosning
**a)** Vi vill ha $s$ ensamt. Först subtraherar vi 45 i båda led:

$$
K - 45 = 45 + 14s - 45
$$

$$
K - 45 = 14s
$$

Sedan dividerar vi båda led med 14:

$$
dfrac{K - 45}{14} = dfrac{14s}{14}
$$

$$
dfrac{K - 45}{14} = s
$$

**Svar:** $s = dfrac{K - 45}{14}$

**b)** Vi sätter in $K = 395$ i formeln för $s$. Bråkstrecket fungerar som en parentes, så subtraktionen i täljaren räknas först:

$$
s = dfrac{395 - 45}{14} = dfrac{350}{14} = 25
$$

**Svar:** Resan var 25 km lång.
:::
:::

::: variant barn
**En fritidsgård räknar ut kostnaden för en dagsresa med formeln $K = 1\,800 + 350n$, där $K$ är kostnaden i kronor och $n$ är antalet deltagare. Bussen kostar 1 800 kr och varje deltagare 350 kr i inträde och mat.<br>a)&nbsp;Lös ut $n$ ur formeln.<br>b)&nbsp;Resan får kosta 8 800 kr. Hur många deltagare kan följa med?**

::: handskrift
typ: ma2a-formellosut
variant: barn
:::

::: textlosning
**a)** Vi vill ha $n$ ensamt. Först subtraherar vi 1 800 i båda led:

$$
K - 1\,800 = 1\,800 + 350n - 1\,800
$$

$$
K - 1\,800 = 350n
$$

Sedan dividerar vi båda led med 350:

$$
dfrac{K - 1\,800}{350} = dfrac{350n}{350}
$$

$$
dfrac{K - 1\,800}{350} = n
$$

**Svar:** $n = dfrac{K - 1\,800}{350}$

**b)** Vi sätter in $K = 8\,800$ i formeln för $n$. Bråkstrecket fungerar som en parentes, så subtraktionen i täljaren räknas först:

$$
n = dfrac{8\,800 - 1\,800}{350} = dfrac{7\,000}{350} = 20
$$

**Svar:** 20 deltagare kan följa med.
:::
:::

::: variant bygg
**Att hyra en minigrävare kostar $K = 800 + 950d$ kronor, där $d$ är antalet dygn. Transporten till bygget kostar 800 kr och hyran 950 kr per dygn.<br>a)&nbsp;Lös ut $d$ ur formeln.<br>b)&nbsp;Hyran blev 5 550 kr. Hur många dygn hyrdes grävaren?**

::: handskrift
typ: ma2a-formellosut
variant: bygg
:::

::: textlosning
**a)** Vi vill ha $d$ ensamt. Först subtraherar vi 800 i båda led:

$$
K - 800 = 800 + 950d - 800
$$

$$
K - 800 = 950d
$$

Sedan dividerar vi båda led med 950:

$$
dfrac{K - 800}{950} = dfrac{950d}{950}
$$

$$
dfrac{K - 800}{950} = d
$$

**Svar:** $d = dfrac{K - 800}{950}$

**b)** Vi sätter in $K = 5\,550$ i formeln för $d$. Bråkstrecket fungerar som en parentes, så subtraktionen i täljaren räknas först:

$$
d = dfrac{5\,550 - 800}{950} = dfrac{4\,750}{950} = 5
$$

**Svar:** Grävaren hyrdes i 5 dygn.
:::
:::

::: variant el
**En elektriker tar betalt enligt formeln $K = 495 + 640t$, där $K$ är kostnaden i kronor och $t$ är arbetstiden i timmar. 495 kr är framkörningsavgiften.<br>a)&nbsp;Lös ut $t$ ur formeln.<br>b)&nbsp;En faktura var på 2 415 kr. Hur många timmar arbetade elektrikern?**

::: handskrift
typ: ma2a-formellosut
variant: el
:::

::: textlosning
**a)** Vi vill ha $t$ ensamt. Först subtraherar vi 495 i båda led:

$$
K - 495 = 495 + 640t - 495
$$

$$
K - 495 = 640t
$$

Sedan dividerar vi båda led med 640:

$$
dfrac{K - 495}{640} = dfrac{640t}{640}
$$

$$
dfrac{K - 495}{640} = t
$$

**Svar:** $t = dfrac{K - 495}{640}$

**b)** Vi sätter in $K = 2\,415$ i formeln för $t$. Bråkstrecket fungerar som en parentes, så subtraktionen i täljaren räknas först:

$$
t = dfrac{2\,415 - 495}{640} = dfrac{1\,920}{640} = 3
$$

**Svar:** Elektrikern arbetade 3 timmar.
:::
:::

::: variant fordon
**En bärgningsfirma tar betalt enligt formeln $K = 1\,200 + 35s$, där $K$ är kostnaden i kronor och $s$ är hur många kilometer bilen bogseras. 1 200 kr är grundavgiften.<br>a)&nbsp;Lös ut $s$ ur formeln.<br>b)&nbsp;En bärgning kostade 2 950 kr. Hur långt bogserades bilen?**

::: handskrift
typ: ma2a-formellosut
variant: fordon
:::

::: textlosning
**a)** Vi vill ha $s$ ensamt. Först subtraherar vi 1 200 i båda led:

$$
K - 1\,200 = 1\,200 + 35s - 1\,200
$$

$$
K - 1\,200 = 35s
$$

Sedan dividerar vi båda led med 35:

$$
dfrac{K - 1\,200}{35} = dfrac{35s}{35}
$$

$$
dfrac{K - 1\,200}{35} = s
$$

**Svar:** $s = dfrac{K - 1\,200}{35}$

**b)** Vi sätter in $K = 2\,950$ i formeln för $s$. Bråkstrecket fungerar som en parentes, så subtraktionen i täljaren räknas först:

$$
s = dfrac{2\,950 - 1\,200}{35} = dfrac{1\,750}{35} = 50
$$

**Svar:** Bilen bogserades 50 km.
:::
:::

::: variant frisor
**En salong tar betalt för färgning enligt formeln $P = 690 + 3m$, där $P$ är priset i kronor och $m$ är hur många gram färg som går åt.<br>a)&nbsp;Lös ut $m$ ur formeln.<br>b)&nbsp;En färgning kostade 900 kr. Hur mycket färg gick åt?**

::: handskrift
typ: ma2a-formellosut
variant: frisor
:::

::: textlosning
**a)** Vi vill ha $m$ ensamt. Först subtraherar vi 690 i båda led:

$$
P - 690 = 690 + 3m - 690
$$

$$
P - 690 = 3m
$$

Sedan dividerar vi båda led med 3:

$$
dfrac{P - 690}{3} = dfrac{3m}{3}
$$

$$
dfrac{P - 690}{3} = m
$$

**Svar:** $m = dfrac{P - 690}{3}$

**b)** Vi sätter in $P = 900$ i formeln för $m$. Bråkstrecket fungerar som en parentes, så subtraktionen i täljaren räknas först:

$$
m = dfrac{900 - 690}{3} = dfrac{210}{3} = 70
$$

**Svar:** Det gick åt 70 g färg.
:::
:::

::: variant handel
**En säljare har månadslönen $L = 18\,000 + 0{,}05F$, där $L$ är lönen i kronor och $F$ är hur mycket säljaren har sålt för under månaden, i kronor.<br>a)&nbsp;Lös ut $F$ ur formeln.<br>b)&nbsp;Säljaren fick 25 500 kr i lön en månad. Hur mycket sålde säljaren för?**

::: handskrift
typ: ma2a-formellosut
variant: handel
:::

::: textlosning
**a)** Vi vill ha $F$ ensamt. Först subtraherar vi 18 000 i båda led:

$$
L - 18\,000 = 18\,000 + 0{,}05F - 18\,000
$$

$$
L - 18\,000 = 0{,}05F
$$

Sedan dividerar vi båda led med 0,05:

$$
dfrac{L - 18\,000}{0{,}05} = dfrac{0{,}05F}{0{,}05}
$$

$$
dfrac{L - 18\,000}{0{,}05} = F
$$

**Svar:** $F = dfrac{L - 18\,000}{0{,}05}$

**b)** Vi sätter in $L = 25\,500$ i formeln för $F$. Bråkstrecket fungerar som en parentes, så subtraktionen i täljaren räknas först:

$$
F = dfrac{25\,500 - 18\,000}{0{,}05} = dfrac{7\,500}{0{,}05} = 150\,000
$$

**Svar:** Säljaren sålde för 150 000 kr.
:::
:::

::: variant hotell
**Ett hotell tar betalt för en konferens enligt formeln $K = 3\,500 + 495n$, där $K$ är kostnaden i kronor och $n$ är antalet deltagare. Lokalen kostar 3 500 kr.<br>a)&nbsp;Lös ut $n$ ur formeln.<br>b)&nbsp;En konferens kostade 15 875 kr. Hur många deltagare var det?**

::: handskrift
typ: ma2a-formellosut
variant: hotell
:::

::: textlosning
**a)** Vi vill ha $n$ ensamt. Först subtraherar vi 3 500 i båda led:

$$
K - 3\,500 = 3\,500 + 495n - 3\,500
$$

$$
K - 3\,500 = 495n
$$

Sedan dividerar vi båda led med 495:

$$
dfrac{K - 3\,500}{495} = dfrac{495n}{495}
$$

$$
dfrac{K - 3\,500}{495} = n
$$

**Svar:** $n = dfrac{K - 3\,500}{495}$

**b)** Vi sätter in $K = 15\,875$ i formeln för $n$. Bråkstrecket fungerar som en parentes, så subtraktionen i täljaren räknas först:

$$
n = dfrac{15\,875 - 3\,500}{495} = dfrac{12\,375}{495} = 25
$$

**Svar:** Det var 25 deltagare.
:::
:::

::: variant industri
**Tiden för en order i en maskin är $T = 45 + 0{,}8n$, där $T$ är tiden i minuter och $n$ är antalet detaljer. Ställtiden är 45 minuter och cykeltiden 0,8 minuter.<br>a)&nbsp;Lös ut $n$ ur formeln.<br>b)&nbsp;En order tog 285 minuter. Hur många detaljer tillverkades?**

::: handskrift
typ: ma2a-formellosut
variant: industri
:::

::: textlosning
**a)** Vi vill ha $n$ ensamt. Först subtraherar vi 45 i båda led:

$$
T - 45 = 45 + 0{,}8n - 45
$$

$$
T - 45 = 0{,}8n
$$

Sedan dividerar vi båda led med 0,8:

$$
dfrac{T - 45}{0{,}8} = dfrac{0{,}8n}{0{,}8}
$$

$$
dfrac{T - 45}{0{,}8} = n
$$

**Svar:** $n = dfrac{T - 45}{0{,}8}$

**b)** Vi sätter in $T = 285$ i formeln för $n$. Bråkstrecket fungerar som en parentes, så subtraktionen i täljaren räknas först:

$$
n = dfrac{285 - 45}{0{,}8} = dfrac{240}{0{,}8} = 300
$$

**Svar:** Det tillverkades 300 detaljer.
:::
:::

::: variant natur
**En maskinstation tar betalt för plöjning enligt formeln $K = 1\,200 + 850A$, där $K$ är kostnaden i kronor och $A$ är arean i hektar. 1 200 kr är framkörningen.<br>a)&nbsp;Lös ut $A$ ur formeln.<br>b)&nbsp;Plöjningen kostade 9 700 kr. Hur stor area plöjdes?**

::: handskrift
typ: ma2a-formellosut
variant: natur
:::

::: textlosning
**a)** Vi vill ha $A$ ensamt. Först subtraherar vi 1 200 i båda led:

$$
K - 1\,200 = 1\,200 + 850A - 1\,200
$$

$$
K - 1\,200 = 850A
$$

Sedan dividerar vi båda led med 850:

$$
dfrac{K - 1\,200}{850} = dfrac{850A}{850}
$$

$$
dfrac{K - 1\,200}{850} = A
$$

**Svar:** $A = dfrac{K - 1\,200}{850}$

**b)** Vi sätter in $K = 9\,700$ i formeln för $A$. Bråkstrecket fungerar som en parentes, så subtraktionen i täljaren räknas först:

$$
A = dfrac{9\,700 - 1\,200}{850} = dfrac{8\,500}{850} = 10
$$

**Svar:** Det plöjdes 10 hektar.
:::
:::

::: variant restaurang
**En cateringfirma tar betalt enligt formeln $K = 1\,500 + 185n$, där $K$ är kostnaden i kronor och $n$ är antalet gäster. 1 500 kr är leverans och uppdukning.<br>a)&nbsp;Lös ut $n$ ur formeln.<br>b)&nbsp;En beställning kostade 10 750 kr. Hur många gäster var det?**

::: handskrift
typ: ma2a-formellosut
variant: restaurang
:::

::: textlosning
**a)** Vi vill ha $n$ ensamt. Först subtraherar vi 1 500 i båda led:

$$
K - 1\,500 = 1\,500 + 185n - 1\,500
$$

$$
K - 1\,500 = 185n
$$

Sedan dividerar vi båda led med 185:

$$
dfrac{K - 1\,500}{185} = dfrac{185n}{185}
$$

$$
dfrac{K - 1\,500}{185} = n
$$

**Svar:** $n = dfrac{K - 1\,500}{185}$

**b)** Vi sätter in $K = 10\,750$ i formeln för $n$. Bråkstrecket fungerar som en parentes, så subtraktionen i täljaren räknas först:

$$
n = dfrac{10\,750 - 1\,500}{185} = dfrac{9\,250}{185} = 50
$$

**Svar:** Det var 50 gäster.
:::
:::

::: variant vvs
**En rörmokare tar betalt enligt formeln $K = 595 + 720t$, där $K$ är kostnaden i kronor och $t$ är arbetstiden i timmar. 595 kr är framkörningsavgiften.<br>a)&nbsp;Lös ut $t$ ur formeln.<br>b)&nbsp;En faktura var på 3 475 kr. Hur många timmar arbetade rörmokaren?**

::: handskrift
typ: ma2a-formellosut
variant: vvs
:::

::: textlosning
**a)** Vi vill ha $t$ ensamt. Först subtraherar vi 595 i båda led:

$$
K - 595 = 595 + 720t - 595
$$

$$
K - 595 = 720t
$$

Sedan dividerar vi båda led med 720:

$$
dfrac{K - 595}{720} = dfrac{720t}{720}
$$

$$
dfrac{K - 595}{720} = t
$$

**Svar:** $t = dfrac{K - 595}{720}$

**b)** Vi sätter in $K = 3\,475$ i formeln för $t$. Bråkstrecket fungerar som en parentes, så subtraktionen i täljaren räknas först:

$$
t = dfrac{3\,475 - 595}{720} = dfrac{2\,880}{720} = 4
$$

**Svar:** Rörmokaren arbetade 4 timmar.
:::
:::

::: variant vard
**En patient får först en dos på 200 ml och sedan dropp med 125 ml per timme. Den totala volymen är $V = 200 + 125t$, där $V$ är volymen i milliliter och $t$ är tiden i timmar.<br>a)&nbsp;Lös ut $t$ ur formeln.<br>b)&nbsp;Hur länge har droppet gått när patienten har fått 950 ml?**

::: handskrift
typ: ma2a-formellosut
variant: vard
:::

::: textlosning
**a)** Vi vill ha $t$ ensamt. Först subtraherar vi 200 i båda led:

$$
V - 200 = 200 + 125t - 200
$$

$$
V - 200 = 125t
$$

Sedan dividerar vi båda led med 125:

$$
dfrac{V - 200}{125} = dfrac{125t}{125}
$$

$$
dfrac{V - 200}{125} = t
$$

**Svar:** $t = dfrac{V - 200}{125}$

**b)** Vi sätter in $V = 950$ i formeln för $t$. Bråkstrecket fungerar som en parentes, så subtraktionen i täljaren räknas först:

$$
t = dfrac{950 - 200}{125} = dfrac{750}{125} = 6
$$

**Svar:** Droppet har gått i 6 timmar.
:::
:::
:::

Kontrollera alltid svaret genom att sätta in det i den ursprungliga
formeln. Ger formeln tillbaka det kända värdet är svaret rätt.

::: sammanfattning "Sammanfattning"
::: sampunkt "Förenkla"
- Multiplicera in: $a(b + c) = ab + ac$.
- Minus före en parentes byter tecken på varje term.
- Slå bara ihop termer av samma slag: $x^2$ och $x$ är olika.
:::

::: sampunkt "Lösa ekvationer"
- Gör samma sak i båda led.
- Parenteser först, sedan samla $x$ i ett led.
- Pröva genom att sätta in lösningen.
:::

::: sampunkt "Bråk i ekvationer"
- $\dfrac{x}{5} = 4$: multiplicera båda led med 5.
- $3x = 21$: dividera båda led med 3.
:::

::: sampunkt "Formler med fast del"
- $y = m + k \cdot x$: fast del $m$, $k$ per enhet.
- Lös ut $x$: först $-m$, sedan $/k$.
- $x = \dfrac{y - m}{k}$
:::
:::
