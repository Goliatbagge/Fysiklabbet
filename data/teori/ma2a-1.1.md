---
id: ma2a-1.1
title: Uttryck, ekvationer och formler i arbetslivet
course: Matematik nivå 2a
chapter: Algebra och andragradsekvationer
chapterNumber: 1
section: '1.1'
---

# Uttryck, ekvationer och formler i arbetslivet

Att hyra ett partytält kostar 400 kr för leveransen och 150 kr per dygn. Hur många dygn
räcker 1 300 kr till? Sådana frågor löser du med en formel eller en ekvation. I det här avsnittet
repeterar vi uttryck, ekvationer och formler från nivå 1a och tar dem ett steg längre.

## Förenkla uttryck

Termer med samma variabel och samma exponent är **likadana termer**. De går att slå ihop:
$3x$ och $-4x$ blir $-x$. Men $x^2$ och $x$ är inte likadana termer.

Du har multiplicerat in ett tal i en parentes. En variabel multipliceras in på samma sätt.
Rektangeln i figuren har höjden $x$ och bredden $x + 5$. Den består av två delar med
areorna $x \cdot x = x^2$ och $x \cdot 5 = 5x$:

::: figur
<svg viewBox="4 4 258 124" width="297" height="143" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, sans-serif" role="img" aria-label="En rektangel med höjden x och bredden x + 5, delad i två delar. Den vänstra delen är en kvadrat med sidan x och arean x i kvadrat. Den högra delen har bredden 5 och höjden x, och arean 5x."><rect x="30" y="32" width="90" height="90" fill="#dce9f7"/><rect x="120" y="32" width="134" height="90" fill="#f8e0c8"/><rect x="30" y="32" width="224" height="90" fill="none" stroke="#1f2933" stroke-width="1.6"/><line x1="120" y1="32" x2="120" y2="122" stroke="#1f2933" stroke-width="1.6"/><text x="75" y="24" font-size="17" text-anchor="middle" fill="#1f5fa8"><tspan font-style="italic">x</tspan></text><text x="187" y="24" font-size="17" text-anchor="middle" fill="#b8480f">5</text><text x="17" y="82" font-size="17" text-anchor="middle" fill="#1f2933"><tspan font-style="italic">x</tspan></text><text x="75" y="83" font-size="17" text-anchor="middle" fill="#1f5fa8"><tspan font-style="italic">x</tspan><tspan font-size="12" dy="-6">2</tspan></text><text x="187" y="83" font-size="17" text-anchor="middle" fill="#b8480f">5<tspan font-style="italic">x</tspan></text></svg>
Hela arean är $x(x + 5) = x^2 + 5x$.
:::

::: formel "Förenkla uttryck med parenteser"
**1.** Multiplicera in. Det som står framför parentesen multipliceras med **varje** term:

$$
a(b + c) = ab + ac
$$

Står det ett minustecken framför parentesen byter alla termer i den tecken:

$$
-(b + c) = -b - c
$$

**2.** Slå ihop likadana termer:

$$
3x^2 - x^2 + 5x + 2x = 2x^2 + 7x
$$
:::

Har termerna tal framför $x$ multipliceras talen för sig: $2x \cdot 3x = 6x^2$, eftersom
$2 \cdot 3 = 6$ och $x \cdot x = x^2$.

::: exempel "Exempel 1 — Multiplicera in och slå ihop (Grund)"
hjälpmedel: utan
**Förenkla uttrycken.<br>a)&nbsp;$3(2x + 5) - 4x$&emsp;&emsp;b)&nbsp;$x(x + 5) - 3x$**

::: handskrift
typ: ma2a-forenkla
:::

::: textlosning
**a)** Vi multiplicerar in 3 i parentesen och slår sedan ihop $x$-termerna, $6x - 4x = 2x$:

$$
3(2x + 5) - 4x = 6x + 15 - 4x = 2x + 15
$$

**Svar:** $2x + 15$

**b)** Vi multiplicerar in $x$ i parentesen och slår sedan ihop $x$-termerna, $5x - 3x = 2x$:

$$
x(x + 5) - 3x = x^2 + 5x - 3x = x^2 + 2x
$$

$x^2$ och $2x$ är inte likadana termer, så uttrycket går inte att förenkla mer.

**Svar:** $x^2 + 2x$
:::
:::

## Ekvationer i flera steg

En ekvation löser du genom att göra samma sak i båda led tills $x$ står ensamt.

::: formel "Lösa en ekvation steg för steg"
1. Multiplicera in om det finns parenteser.
2. Finns $x$ i båda led: ta bort den minsta $x$-termen i båda led.
3. Ta bort termen utan $x$ från ledet där $x$ står.
4. Är $x$ delat med ett tal: multiplicera båda led med det talet.
5. Dividera båda led med talet framför $x$.
6. Kontrollera genom att sätta in lösningen i den ursprungliga ekvationen.
:::

::: exempel "Exempel 2 — Ekvationer i flera steg (Mellan)"
hjälpmedel: utan
**Lös ekvationerna.<br>a)&nbsp;$4(x - 3) = x + 9$&emsp;&emsp;b)&nbsp;$\dfrac{2x}{3} + 1 = 9$**

::: handskrift
typ: ma2a-ekvflera
:::

::: textlosning
**a)** Vi multiplicerar in 4 i parentesen:

$$
4x - 12 = x + 9
$$

Den minsta $x$-termen är $x$. Vi subtraherar $x$ i båda led:

$$
4x - 12 \mathbin{\mathbf{-}} \boldsymbol{x} = x + 9 \mathbin{\mathbf{-}} \boldsymbol{x}
$$

$$
3x - 12 = 9
$$

Vi adderar 12 i båda led:

$$
3x - 12 \mathbin{\mathbf{+}} \mathbf{12} = 9 \mathbin{\mathbf{+}} \mathbf{12}
$$

$$
3x = 21
$$

Vi dividerar båda led med 3:

$$
\dfrac{3x}{\mathbf{3}} = \dfrac{21}{\mathbf{3}}
$$

$$
x = 7
$$

Kontroll: vänsterledet blir $4(7 - 3) = 4 \cdot 4 = 16$ och högerledet $7 + 9 = 16$. Leden är lika.

**Svar:** $x = 7$

**b)** Vi subtraherar 1 i båda led:

$$
\dfrac{2x}{3} + 1 \mathbin{\mathbf{-}} \mathbf{1} = 9 \mathbin{\mathbf{-}} \mathbf{1}
$$

$$
\dfrac{2x}{3} = 8
$$

$2x$ är delat med 3. Vi multiplicerar båda led med 3:

$$
\dfrac{2x}{3} \mathbin{\boldsymbol{\cdot}} \mathbf{3} = 8 \mathbin{\boldsymbol{\cdot}} \mathbf{3}
$$

$$
2x = 24
$$

Vi dividerar båda led med 2:

$$
\dfrac{2x}{\mathbf{2}} = \dfrac{24}{\mathbf{2}}
$$

$$
x = 12
$$

Kontroll: vänsterledet blir $\dfrac{2 \cdot 12}{3} + 1 = 8 + 1 = 9$, lika med högerledet.

**Svar:** $x = 12$
:::
:::

## Flera bråk och $x$ i nämnaren

Finns det flera bråk i ekvationen blir det enklare om alla nämnare försvinner på en gång.
Multiplicera då varje term med ett tal som alla nämnarna går att dela med. För nämnarna 2
och 5 passar 10, eftersom $\dfrac{10}{2} = 5$ och $\dfrac{10}{5} = 2$.

Står $x$ i nämnaren multiplicerar du båda led med $x$, precis som när du löser ut en
variabel som står i nämnaren.

::: exempel "Exempel 3 — Ekvationer med bråk (Avancerad)"
hjälpmedel: utan
**Lös ekvationerna.<br>a)&nbsp;$\dfrac{x}{2} + \dfrac{x}{5} = 14$&emsp;&emsp;b)&nbsp;$\dfrac{20}{x} = 4$**

::: handskrift
typ: ma2a-ekvbrak
:::

::: textlosning
**a)** Både 2 och 5 går att dela 10 med. Vi multiplicerar varje term med 10:

$$
\dfrac{x}{2} \mathbin{\boldsymbol{\cdot}} \mathbf{10} + \dfrac{x}{5} \mathbin{\boldsymbol{\cdot}} \mathbf{10} = 14 \mathbin{\boldsymbol{\cdot}} \mathbf{10}
$$

$$
5x + 2x = 140
$$

$$
7x = 140
$$

Vi dividerar båda led med 7:

$$
\dfrac{7x}{\mathbf{7}} = \dfrac{140}{\mathbf{7}}
$$

$$
x = 20
$$

Kontroll: vänsterledet blir $\dfrac{20}{2} + \dfrac{20}{5} = 10 + 4 = 14$, lika med högerledet.

**Svar:** $x = 20$

**b)** $x$ står i nämnaren. Vi multiplicerar båda led med $x$:

$$
\dfrac{20}{x} \mathbin{\boldsymbol{\cdot}} \boldsymbol{x} = 4 \mathbin{\boldsymbol{\cdot}} \boldsymbol{x}
$$

$$
20 = 4x
$$

Vi dividerar båda led med 4:

$$
\dfrac{20}{\mathbf{4}} = \dfrac{4x}{\mathbf{4}}
$$

$$
5 = x
$$

Kontroll: vänsterledet blir $\dfrac{20}{5} = 4$, lika med högerledet.

**Svar:** $x = 5$
:::
:::

## Formler i arbetslivet

Många kostnader har en fast del och en del som växer. För partytältet är leveransen,
400 kr, den fasta delen. Sedan kostar varje dygn 150 kr. Figuren visar kostnaden för
3 dygn:

::: figur
<svg viewBox="4 6 254 116" width="292" height="133" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, sans-serif" role="img" aria-label="Priset för ett partytält i 3 dygn som en stapel av delar: 400 kronor för leveransen och sedan 150 kronor för vart och ett av de tre dygnen. Tillsammans 850 kronor."><rect x="10" y="34" width="92" height="44" fill="#f8e0c8" stroke="#1f2933" stroke-width="1.6"/><text x="56" y="62" font-size="17" text-anchor="middle" fill="#b8480f">400</text><rect x="102" y="34" width="50" height="44" fill="#dce9f7" stroke="#1f2933" stroke-width="1.6"/><text x="127" y="62" font-size="17" text-anchor="middle" fill="#1f5fa8">150</text><rect x="152" y="34" width="50" height="44" fill="#dce9f7" stroke="#1f2933" stroke-width="1.6"/><text x="177" y="62" font-size="17" text-anchor="middle" fill="#1f5fa8">150</text><rect x="202" y="34" width="50" height="44" fill="#dce9f7" stroke="#1f2933" stroke-width="1.6"/><text x="227" y="62" font-size="17" text-anchor="middle" fill="#1f5fa8">150</text><text x="56" y="24" font-size="17" text-anchor="middle" fill="#b8480f">leverans</text><text x="177" y="24" font-size="17" text-anchor="middle" fill="#1f5fa8">3 dygn</text><path d="M 10 88 v 7 h 242 v -7" fill="none" stroke="#1f2933" stroke-width="1.4"/><text x="131" y="115" font-size="17" text-anchor="middle" fill="#1f2933">850 kr</text></svg>
:::

För $d$ dygn är kostnaden $K = 400 + 150d$ kronor. Det är samma slags formel som
$y = kx + m$: den fasta delen 400 är startvärdet $m$, och 150 är lutningen $k$.

Vet du kostnaden och söker antalet dygn löser du ut $d$. Då gör du som i en ekvation: ta
först bort den fasta delen och dividera sedan med talet framför variabeln. Så många
dygn räcker 1 300 kr till:

$$
d = \dfrac{K - 400}{150} = \dfrac{1\,300 - 400}{150} = \dfrac{900}{150} = 6
$$

::: exempel "Exempel 4 — Lös ut och räkna (Mellan)"
hjälpmedel: räknare
::: variant standard
**En klätterhall tar 250 kr i medlemsavgift och 90 kr för varje besök. Kostnaden är $K = 250 + 90n$ kronor, där $n$ är antalet besök.<br>a) Lös ut $n$ ur formeln.<br>b) Hur många besök räcker 1 330 kr till?**

::: handskrift
typ: ma2a-formellosut
variant: standard
:::

::: textlosning
**a)** Vi vill ha $n$ ensamt. Först subtraherar vi 250 i båda led:

$$
K \mathbin{\mathbf{-}} \mathbf{250} = 250 + 90n \mathbin{\mathbf{-}} \mathbf{250}
$$

$$
K - 250 = 90n
$$

Sedan dividerar vi båda led med 90. Hela vänsterledet ska divideras:

$$
\dfrac{K - 250}{\mathbf{90}} = \dfrac{90n}{\mathbf{90}}
$$

$$
\dfrac{K - 250}{90} = n
$$

**Svar:** $n = \dfrac{K - 250}{90}$

**b)** Vi sätter in $K = 1\,330$ i formeln från a), $n = \dfrac{K - 250}{90}$, och räknar ut täljaren först:

$$
n = \dfrac{1\,330 - 250}{90} = \dfrac{1\,080}{90} = 12
$$

Kontroll: $250 + 90 \cdot 12 = 250 + 1\,080 = 1\,330$ stämmer.

**Svar:** 12 besök
:::
:::

::: variant barn
**Ett fritidshem ska till badhuset. Kostnaden är $K = 600 + 45n$ kronor, där 600 kr är lönen till en badvakt, 45 kr är inträdet för ett barn och $n$ är antalet barn.<br>a) Lös ut $n$ ur formeln.<br>b) Hur många barn kan följa med för 1 680 kr?**

::: handskrift
typ: ma2a-formellosut
variant: barn
:::

::: textlosning
**a)** Vi vill ha $n$ ensamt. Först subtraherar vi 600 i båda led:

$$
K \mathbin{\mathbf{-}} \mathbf{600} = 600 + 45n \mathbin{\mathbf{-}} \mathbf{600}
$$

$$
K - 600 = 45n
$$

Sedan dividerar vi båda led med 45. Hela vänsterledet ska divideras:

$$
\dfrac{K - 600}{\mathbf{45}} = \dfrac{45n}{\mathbf{45}}
$$

$$
\dfrac{K - 600}{45} = n
$$

**Svar:** $n = \dfrac{K - 600}{45}$

**b)** Vi sätter in $K = 1\,680$ i formeln från a), $n = \dfrac{K - 600}{45}$, och räknar ut täljaren först:

$$
n = \dfrac{1\,680 - 600}{45} = \dfrac{1\,080}{45} = 24
$$

Kontroll: $600 + 45 \cdot 24 = 600 + 1\,080 = 1\,680$ stämmer.

**Svar:** 24 barn
:::
:::

::: variant bygg
**Ett byggföretag hyr en container för avfall. Kostnaden är $K = 1\,500 + 120d$ kronor, där 1 500 kr är transporten, 120 kr är hyran för ett dygn och $d$ är antalet dygn.<br>a) Lös ut $d$ ur formeln.<br>b) Fakturan blev 2 940 kr. Hur många dygn hyrdes containern?**

::: handskrift
typ: ma2a-formellosut
variant: bygg
:::

::: textlosning
**a)** Vi vill ha $d$ ensamt. Först subtraherar vi 1 500 i båda led:

$$
K \mathbin{\mathbf{-}} \mathbf{1\,500} = 1\,500 + 120d \mathbin{\mathbf{-}} \mathbf{1\,500}
$$

$$
K - 1\,500 = 120d
$$

Sedan dividerar vi båda led med 120. Hela vänsterledet ska divideras:

$$
\dfrac{K - 1\,500}{\mathbf{120}} = \dfrac{120d}{\mathbf{120}}
$$

$$
\dfrac{K - 1\,500}{120} = d
$$

**Svar:** $d = \dfrac{K - 1\,500}{120}$

**b)** Vi sätter in $K = 2\,940$ i formeln från a), $d = \dfrac{K - 1\,500}{120}$, och räknar ut täljaren först:

$$
d = \dfrac{2\,940 - 1\,500}{120} = \dfrac{1\,440}{120} = 12
$$

Kontroll: $1\,500 + 120 \cdot 12 = 1\,500 + 1\,440 = 2\,940$ stämmer.

**Svar:** 12 dygn
:::
:::

::: variant el
**En trumma med grov jordkabel väger $m = 14 + 2l$ kilogram. Den tomma trumman väger 14 kg, kabeln väger 2 kg per meter och $l$ är kabelns längd i meter.<br>a) Lös ut $l$ ur formeln.<br>b) Trumman väger 164 kg. Hur många meter kabel finns det på den?**

::: handskrift
typ: ma2a-formellosut
variant: el
:::

::: textlosning
**a)** Vi vill ha $l$ ensamt. Först subtraherar vi 14 i båda led:

$$
m \mathbin{\mathbf{-}} \mathbf{14} = 14 + 2l \mathbin{\mathbf{-}} \mathbf{14}
$$

$$
m - 14 = 2l
$$

Sedan dividerar vi båda led med 2. Hela vänsterledet ska divideras:

$$
\dfrac{m - 14}{\mathbf{2}} = \dfrac{2l}{\mathbf{2}}
$$

$$
\dfrac{m - 14}{2} = l
$$

**Svar:** $l = \dfrac{m - 14}{2}$

**b)** Vi sätter in $m = 164$ i formeln från a), $l = \dfrac{m - 14}{2}$, och räknar ut täljaren först:

$$
l = \dfrac{164 - 14}{2} = \dfrac{150}{2} = 75
$$

Kontroll: $14 + 2 \cdot 75 = 14 + 150 = 164$ stämmer.

**Svar:** 75 m
:::
:::

::: variant fordon
**En lastbil som kör pallar väger $m = 9\,500 + 750n$ kilogram. Den tomma lastbilen väger 9 500 kg, varje pall väger 750 kg och $n$ är antalet pallar.<br>a) Lös ut $n$ ur formeln.<br>b) Lastbilen väger 21 500 kg. Hur många pallar är lastade?**

::: handskrift
typ: ma2a-formellosut
variant: fordon
:::

::: textlosning
**a)** Vi vill ha $n$ ensamt. Först subtraherar vi 9 500 i båda led:

$$
m \mathbin{\mathbf{-}} \mathbf{9\,500} = 9\,500 + 750n \mathbin{\mathbf{-}} \mathbf{9\,500}
$$

$$
m - 9\,500 = 750n
$$

Sedan dividerar vi båda led med 750. Hela vänsterledet ska divideras:

$$
\dfrac{m - 9\,500}{\mathbf{750}} = \dfrac{750n}{\mathbf{750}}
$$

$$
\dfrac{m - 9\,500}{750} = n
$$

**Svar:** $n = \dfrac{m - 9\,500}{750}$

**b)** Vi sätter in $m = 21\,500$ i formeln från a), $n = \dfrac{m - 9\,500}{750}$, och räknar ut täljaren först:

$$
n = \dfrac{21\,500 - 9\,500}{750} = \dfrac{12\,000}{750} = 16
$$

Kontroll: $9\,500 + 750 \cdot 16 = 9\,500 + 12\,000 = 21\,500$ stämmer.

**Svar:** 16 pallar
:::
:::

::: variant frisor
**En frisör hyr en stol i en salong. Hyran för en månad är $K = 2\,500 + 60n$ kronor, där 2 500 kr är den fasta hyran, 60 kr är avgiften för en kund och $n$ är antalet kunder.<br>a) Lös ut $n$ ur formeln.<br>b) En månad blev hyran 7 900 kr. Hur många kunder hade frisören?**

::: handskrift
typ: ma2a-formellosut
variant: frisor
:::

::: textlosning
**a)** Vi vill ha $n$ ensamt. Först subtraherar vi 2 500 i båda led:

$$
K \mathbin{\mathbf{-}} \mathbf{2\,500} = 2\,500 + 60n \mathbin{\mathbf{-}} \mathbf{2\,500}
$$

$$
K - 2\,500 = 60n
$$

Sedan dividerar vi båda led med 60. Hela vänsterledet ska divideras:

$$
\dfrac{K - 2\,500}{\mathbf{60}} = \dfrac{60n}{\mathbf{60}}
$$

$$
\dfrac{K - 2\,500}{60} = n
$$

**Svar:** $n = \dfrac{K - 2\,500}{60}$

**b)** Vi sätter in $K = 7\,900$ i formeln från a), $n = \dfrac{K - 2\,500}{60}$, och räknar ut täljaren först:

$$
n = \dfrac{7\,900 - 2\,500}{60} = \dfrac{5\,400}{60} = 90
$$

Kontroll: $2\,500 + 60 \cdot 90 = 2\,500 + 5\,400 = 7\,900$ stämmer.

**Svar:** 90 kunder
:::
:::

::: variant handel
**En webbutik skickar paket med ett fraktföretag. Kostnaden för en dag är $K = 450 + 35n$ kronor, där 450 kr är avgiften för hämtningen, 35 kr är priset för ett paket och $n$ är antalet paket.<br>a) Lös ut $n$ ur formeln.<br>b) En dag kostade frakten 3 250 kr. Hur många paket skickades?**

::: handskrift
typ: ma2a-formellosut
variant: handel
:::

::: textlosning
**a)** Vi vill ha $n$ ensamt. Först subtraherar vi 450 i båda led:

$$
K \mathbin{\mathbf{-}} \mathbf{450} = 450 + 35n \mathbin{\mathbf{-}} \mathbf{450}
$$

$$
K - 450 = 35n
$$

Sedan dividerar vi båda led med 35. Hela vänsterledet ska divideras:

$$
\dfrac{K - 450}{\mathbf{35}} = \dfrac{35n}{\mathbf{35}}
$$

$$
\dfrac{K - 450}{35} = n
$$

**Svar:** $n = \dfrac{K - 450}{35}$

**b)** Vi sätter in $K = 3\,250$ i formeln från a), $n = \dfrac{K - 450}{35}$, och räknar ut täljaren först:

$$
n = \dfrac{3\,250 - 450}{35} = \dfrac{2\,800}{35} = 80
$$

Kontroll: $450 + 35 \cdot 80 = 450 + 2\,800 = 3\,250$ stämmer.

**Svar:** 80 paket
:::
:::

::: variant hotell
**Ett hotell ordnar en guidad båttur för sina gäster. Kostnaden är $K = 4\,200 + 85n$ kronor, där 4 200 kr är hyran för båten, 85 kr är fikat för en gäst och $n$ är antalet gäster.<br>a) Lös ut $n$ ur formeln.<br>b) En båttur kostade 7 600 kr. Hur många gäster var med?**

::: handskrift
typ: ma2a-formellosut
variant: hotell
:::

::: textlosning
**a)** Vi vill ha $n$ ensamt. Först subtraherar vi 4 200 i båda led:

$$
K \mathbin{\mathbf{-}} \mathbf{4\,200} = 4\,200 + 85n \mathbin{\mathbf{-}} \mathbf{4\,200}
$$

$$
K - 4\,200 = 85n
$$

Sedan dividerar vi båda led med 85. Hela vänsterledet ska divideras:

$$
\dfrac{K - 4\,200}{\mathbf{85}} = \dfrac{85n}{\mathbf{85}}
$$

$$
\dfrac{K - 4\,200}{85} = n
$$

**Svar:** $n = \dfrac{K - 4\,200}{85}$

**b)** Vi sätter in $K = 7\,600$ i formeln från a), $n = \dfrac{K - 4\,200}{85}$, och räknar ut täljaren först:

$$
n = \dfrac{7\,600 - 4\,200}{85} = \dfrac{3\,400}{85} = 40
$$

Kontroll: $4\,200 + 85 \cdot 40 = 4\,200 + 3\,400 = 7\,600$ stämmer.

**Svar:** 40 gäster
:::
:::

::: variant industri
**En härdugn startas. Temperaturen är $T = 20 + 15t$ grader Celsius, där 20 °C är temperaturen från början, 15 °C är ökningen per minut och $t$ är antalet minuter.<br>a) Lös ut $t$ ur formeln.<br>b) Efter hur många minuter är temperaturen 500 °C?**

::: handskrift
typ: ma2a-formellosut
variant: industri
:::

::: textlosning
**a)** Vi vill ha $t$ ensamt. Först subtraherar vi 20 i båda led:

$$
T \mathbin{\mathbf{-}} \mathbf{20} = 20 + 15t \mathbin{\mathbf{-}} \mathbf{20}
$$

$$
T - 20 = 15t
$$

Sedan dividerar vi båda led med 15. Hela vänsterledet ska divideras:

$$
\dfrac{T - 20}{\mathbf{15}} = \dfrac{15t}{\mathbf{15}}
$$

$$
\dfrac{T - 20}{15} = t
$$

**Svar:** $t = \dfrac{T - 20}{15}$

**b)** Vi sätter in $T = 500$ i formeln från a), $t = \dfrac{T - 20}{15}$, och räknar ut täljaren först:

$$
t = \dfrac{500 - 20}{15} = \dfrac{480}{15} = 32
$$

Kontroll: $20 + 15 \cdot 32 = 20 + 480 = 500$ stämmer.

**Svar:** 32 minuter
:::
:::

::: variant natur
**En lantbrukare köper kraftfoder. Kostnaden är $K = 600 + 2\,800m$ kronor, där 600 kr är körningen, 2 800 kr är priset för ett ton foder och $m$ är vikten i ton.<br>a) Lös ut $m$ ur formeln.<br>b) En leverans kostade 14 600 kr. Hur många ton foder var det?**

::: handskrift
typ: ma2a-formellosut
variant: natur
:::

::: textlosning
**a)** Vi vill ha $m$ ensamt. Först subtraherar vi 600 i båda led:

$$
K \mathbin{\mathbf{-}} \mathbf{600} = 600 + 2\,800m \mathbin{\mathbf{-}} \mathbf{600}
$$

$$
K - 600 = 2\,800m
$$

Sedan dividerar vi båda led med 2 800. Hela vänsterledet ska divideras:

$$
\dfrac{K - 600}{\mathbf{2\,800}} = \dfrac{2\,800m}{\mathbf{2\,800}}
$$

$$
\dfrac{K - 600}{2\,800} = m
$$

**Svar:** $m = \dfrac{K - 600}{2\,800}$

**b)** Vi sätter in $K = 14\,600$ i formeln från a), $m = \dfrac{K - 600}{2\,800}$, och räknar ut täljaren först:

$$
m = \dfrac{14\,600 - 600}{2\,800} = \dfrac{14\,000}{2\,800} = 5
$$

Kontroll: $600 + 2\,800 \cdot 5 = 600 + 14\,000 = 14\,600$ stämmer.

**Svar:** 5 ton
:::
:::

::: variant restaurang
**Ett kafé hyr en kaffemaskin. Kostnaden för en månad är $K = 750 + 2n$ kronor, där 750 kr är hyran, 2 kr är kostnaden för kaffet i en kopp och $n$ är antalet koppar.<br>a) Lös ut $n$ ur formeln.<br>b) En månad kostade maskinen 3 150 kr. Hur många koppar kaffe gjordes?**

::: handskrift
typ: ma2a-formellosut
variant: restaurang
:::

::: textlosning
**a)** Vi vill ha $n$ ensamt. Först subtraherar vi 750 i båda led:

$$
K \mathbin{\mathbf{-}} \mathbf{750} = 750 + 2n \mathbin{\mathbf{-}} \mathbf{750}
$$

$$
K - 750 = 2n
$$

Sedan dividerar vi båda led med 2. Hela vänsterledet ska divideras:

$$
\dfrac{K - 750}{\mathbf{2}} = \dfrac{2n}{\mathbf{2}}
$$

$$
\dfrac{K - 750}{2} = n
$$

**Svar:** $n = \dfrac{K - 750}{2}$

**b)** Vi sätter in $K = 3\,150$ i formeln från a), $n = \dfrac{K - 750}{2}$, och räknar ut täljaren först:

$$
n = \dfrac{3\,150 - 750}{2} = \dfrac{2\,400}{2} = 1\,200
$$

Kontroll: $750 + 2 \cdot 1\,200 = 750 + 2\,400 = 3\,150$ stämmer.

**Svar:** 1 200 koppar
:::
:::

::: variant vvs
**En rörmokare fyller på vatten i ett värmesystem. Volymen är $V = 40 + 12t$ liter, där 40 liter finns i systemet från början, 12 liter fylls på varje minut och $t$ är antalet minuter.<br>a) Lös ut $t$ ur formeln.<br>b) Efter hur många minuter finns det 340 liter i systemet?**

::: handskrift
typ: ma2a-formellosut
variant: vvs
:::

::: textlosning
**a)** Vi vill ha $t$ ensamt. Först subtraherar vi 40 i båda led:

$$
V \mathbin{\mathbf{-}} \mathbf{40} = 40 + 12t \mathbin{\mathbf{-}} \mathbf{40}
$$

$$
V - 40 = 12t
$$

Sedan dividerar vi båda led med 12. Hela vänsterledet ska divideras:

$$
\dfrac{V - 40}{\mathbf{12}} = \dfrac{12t}{\mathbf{12}}
$$

$$
\dfrac{V - 40}{12} = t
$$

**Svar:** $t = \dfrac{V - 40}{12}$

**b)** Vi sätter in $V = 340$ i formeln från a), $t = \dfrac{V - 40}{12}$, och räknar ut täljaren först:

$$
t = \dfrac{340 - 40}{12} = \dfrac{300}{12} = 25
$$

Kontroll: $40 + 12 \cdot 25 = 40 + 300 = 340$ stämmer.

**Svar:** 25 minuter
:::
:::

::: variant vard
**Ett trygghetslarm kostar $K = 500 + 250n$ kronor, där 500 kr är avgiften för installationen, 250 kr är avgiften för en månad och $n$ är antalet månader.<br>a) Lös ut $n$ ur formeln.<br>b) Efter hur många månader har larmet kostat 3 500 kr?**

::: handskrift
typ: ma2a-formellosut
variant: vard
:::

::: textlosning
**a)** Vi vill ha $n$ ensamt. Först subtraherar vi 500 i båda led:

$$
K \mathbin{\mathbf{-}} \mathbf{500} = 500 + 250n \mathbin{\mathbf{-}} \mathbf{500}
$$

$$
K - 500 = 250n
$$

Sedan dividerar vi båda led med 250. Hela vänsterledet ska divideras:

$$
\dfrac{K - 500}{\mathbf{250}} = \dfrac{250n}{\mathbf{250}}
$$

$$
\dfrac{K - 500}{250} = n
$$

**Svar:** $n = \dfrac{K - 500}{250}$

**b)** Vi sätter in $K = 3\,500$ i formeln från a), $n = \dfrac{K - 500}{250}$, och räknar ut täljaren först:

$$
n = \dfrac{3\,500 - 500}{250} = \dfrac{3\,000}{250} = 12
$$

Kontroll: $500 + 250 \cdot 12 = 500 + 3\,000 = 3\,500$ stämmer.

**Svar:** 12 månader
:::
:::
:::

Innehåller formeln en parentes behöver du inte alltid multiplicera in. Hela parentesen kan
ses som ett enda tal, som du dividerar med.

::: exempel "Exempel 5 — En formel med parentes (Avancerad)"
hjälpmedel: utan
**Arean av en parallelltrapets är $A = \dfrac{h(a + b)}{2}$, där $a$ och $b$ är de parallella sidorna och $h$ är höjden.<br>a) Lös ut $h$ ur formeln.<br>b) Beräkna höjden när arean är 30 cm² och sidorna är $a = 4$ cm och $b = 8$ cm.**

::: figur
<svg viewBox="0 4 230 142" width="265" height="163" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, sans-serif" role="img" aria-label="En parallelltrapets. De parallella sidorna heter a och b. Höjden h är ritad vinkelrätt mellan dem."><polygon points="24,122 206,122 160,32 66,32" fill="#e9f0dc" stroke="#1f2933" stroke-width="2" stroke-linejoin="round"/><line x1="96" y1="32" x2="96" y2="122" stroke="#1f2933" stroke-width="1.6" stroke-dasharray="5 4"/><path d="M 96 112 h 10 v 10" fill="none" stroke="#1f2933" stroke-width="1.2"/><text x="113" y="24" font-size="17" text-anchor="middle" fill="#1f2933"><tspan font-style="italic">a</tspan></text><text x="115" y="141" font-size="17" text-anchor="middle" fill="#1f2933"><tspan font-style="italic">b</tspan></text><text x="110" y="82" font-size="17" text-anchor="start" fill="#1f2933"><tspan font-style="italic">h</tspan></text></svg>
:::

::: handskrift
typ: ma2a-trapets
:::

::: textlosning
**a)** Högerledet är delat med 2. Vi multiplicerar båda led med 2:

$$
A \mathbin{\boldsymbol{\cdot}} \mathbf{2} = \dfrac{h(a + b)}{2} \mathbin{\boldsymbol{\cdot}} \mathbf{2}
$$

$$
2A = h(a + b)
$$

$h$ multipliceras med parentesen. Vi dividerar båda led med $(a + b)$:

$$
\dfrac{2A}{\boldsymbol{a + b}} = \dfrac{h(a + b)}{\boldsymbol{a + b}}
$$

$$
\dfrac{2A}{a + b} = h
$$

**Svar:** $h = \dfrac{2A}{a + b}$

**b)** Vi sätter in $A = 30$, $a = 4$ och $b = 8$ i formeln från a), $h = \dfrac{2A}{a + b}$:

$$
h = \dfrac{2 \cdot 30}{4 + 8} = \dfrac{60}{12} = 5
$$

Kontroll: $\dfrac{5 \cdot (4 + 8)}{2} = \dfrac{60}{2} = 30$ stämmer.

**Svar:** Höjden är 5 cm.
:::
:::

::: sammanfattning "Sammanfattning"
::: sampunkt "Förenkla"
- Multiplicera in: $a(b + c) = ab + ac$
- $x(x + 5) = x^2 + 5x$
- Minus framför: alla termer byter tecken.
- Slå ihop likadana termer. $x^2$ och $x$ är inte likadana.
:::

::: sampunkt "Ekvationer"
- Gör samma sak i båda led.
- Multiplicera in och samla $x$ i ena ledet.
- Ta bort termen utan $x$, och dividera sedan med talet framför $x$.
- Kontrollera genom att sätta in lösningen.
:::

::: sampunkt "Ekvationer med bråk"
- $\dfrac{x}{3} = 8$: multiplicera båda led med 3.
- Flera bråk: multiplicera varje term med ett tal som alla nämnarna går att dela med.
- $x$ i nämnaren: multiplicera båda led med $x$.
:::

::: sampunkt "Lösa ut ur en formel"
- $K = 400 + 150d$: fast del 400 och 150 per dygn.
- Ta bort den fasta delen, och dividera sedan.
- $d = \dfrac{K - 400}{150}$
:::
:::
