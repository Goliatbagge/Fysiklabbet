---
id: ma2a-4.5
title: Exponentialfunktioner och förändringsfaktor
course: Matematik nivå 2a
chapter: Potenser och exponentialekvationer
chapterNumber: 4
section: '4.5'
---

# Exponentialfunktioner och förändringsfaktor

När något ökar eller minskar med **samma procent** varje år blir
förändringen allt större i kronor eller antal, eftersom procenten räknas
på ett allt större (eller mindre) värde. Sådana förlopp beskrivs med en
exponentialfunktion.

::: formel "Förändringsfaktor"
$$
\text{ökning med } p\ \% : \ a = 1 + \dfrac{p}{100} \qquad \text{minskning med } p\ \% : \ a = 1 - \dfrac{p}{100}
$$

- Ökning med 6 % ger $a = 1{,}06$.
- Minskning med 15 % ger $a = 0{,}85$.
- $a > 1$ betyder ökning, $0 < a < 1$ betyder minskning.
:::

::: formel "Exponentialfunktion"
$$
y = C \cdot a^x
$$

- $C$ = startvärdet, värdet när $x = 0$
- $a$ = förändringsfaktorn för varje steg
- $x$ = antalet steg, till exempel år
:::

Variabeln $x$ står i exponenten. Det skiljer en exponentialfunktion från
en potensfunktion $y = C \cdot x^a$, där $x$ står i basen.

Dra i reglagen. Med $a > 1$ växer grafen allt snabbare, och med
$0 < a < 1$ avtar den men når aldrig $x$-axeln.

::: graf
titel: y = C \cdot a^x
uttryck: C*a^x
ekvation: y = {C} \cdot {a}^x
C: 2, 0.5, 5, 0.5
a: 1.5, 0.2, 3, 0.1
x: -2, 6
y: -1, 10
:::

## Förändringsfaktor ur två värden

Är startvärdet och ett senare värde kända kan förändringsfaktorn räknas
ut. Har värdet gått från 3 200 till 4 500 på 12 år gäller
$3\,200 \cdot a^{12} = 4\,500$. Det är en potensekvation, och den löses
som i avsnitt 4.4 genom att båda led upphöjs till $\dfrac{1}{12}$.

::: exempel "Exempel 1 — Förändringsfaktorer"
hjälpmedel: utan
**a) Ett pris ökar med 6 %. Vilken är förändringsfaktorn?<br>b) Ett värde minskar med 15 %. Vilken är förändringsfaktorn?<br>c) Förändringsfaktorn är 1,25. Hur många procent är förändringen?<br>d) Förändringsfaktorn är 0,92. Hur många procent är förändringen?**

::: handskrift
typ: ma2a-forfaktor
:::

::: textlosning
a) Det nya priset är 100 % + 6 % = 106 % av det gamla:

$$
a = 1 + 0{,}06 = 1{,}06
$$

**Svar:** 1,06

b) Det som blir kvar är 100 % − 15 % = 85 %:

$$
a = 1 - 0{,}15 = 0{,}85
$$

**Svar:** 0,85

c) $1{,}25 = 1 + 0{,}25$, alltså 25 % mer än förut.

**Svar:** En ökning med 25 %.

d) $0{,}92 = 1 - 0{,}08$, alltså 8 % mindre än förut.

**Svar:** En minskning med 8 %.
:::
:::

::: exempel "Exempel 2 — En exponentiell modell"
hjälpmedel: räknare
::: variant standard
**En lägenhet köptes för 1 800 000 kr. Värdet ökar med 4 % per år.<br>a) Teckna en modell $y = C \cdot a^x$ för lägenhetens värde i kronor efter $x$ år.<br>b) Beräkna lägenhetens värde efter 6 år. Avrunda till tre värdesiffror.**

::: handskrift
typ: ma2a-expmodell
variant: standard
:::

::: textlosning
a) Värdet ökar med 4 % per år, så förändringsfaktorn är

$$ a = 1 + 0{,}04 = 1{,}04 $$

Startvärdet är $C = 1\,800\,000$. Modellen blir

$$ y = 1\,800\,000 \cdot 1{,}04^x $$

där $y$ är lägenhetens värde i kronor och $x$ antalet år.

**Svar:** $y = 1\,800\,000 \cdot 1{,}04^x$

b) Vi sätter in $x = 6$:

$$ y = 1\,800\,000 \cdot 1{,}04^{6} \approx 2\,277\,574 $$

**Svar:** Cirka 2 280 000 kr
:::
:::

::: variant barn
**I en kommuns förskolor går 2 400 barn. Antalet minskar med 2 % per år.<br>a) Teckna en modell $y = C \cdot a^x$ för antalet barn efter $x$ år.<br>b) Beräkna antalet barn efter 5 år. Avrunda till tre värdesiffror.**

::: handskrift
typ: ma2a-expmodell
variant: barn
:::

::: textlosning
a) Värdet minskar med 2 % per år, så förändringsfaktorn är

$$ a = 1 - 0{,}02 = 0{,}98 $$

Startvärdet är $C = 2\,400$. Modellen blir

$$ y = 2\,400 \cdot 0{,}98^x $$

där $y$ är antalet barn och $x$ antalet år.

**Svar:** $y = 2\,400 \cdot 0{,}98^x$

b) Vi sätter in $x = 5$:

$$ y = 2\,400 \cdot 0{,}98^{5} \approx 2\,169 $$

**Svar:** Cirka 2 170 barn
:::
:::

::: variant bygg
**En grävmaskin köptes för 950 000 kr. Värdet minskar med 12 % per år.<br>a) Teckna en modell $y = C \cdot a^x$ för maskinens värde i kronor efter $x$ år.<br>b) Beräkna maskinens värde efter 4 år. Avrunda till tre värdesiffror.**

::: handskrift
typ: ma2a-expmodell
variant: bygg
:::

::: textlosning
a) Värdet minskar med 12 % per år, så förändringsfaktorn är

$$ a = 1 - 0{,}12 = 0{,}88 $$

Startvärdet är $C = 950\,000$. Modellen blir

$$ y = 950\,000 \cdot 0{,}88^x $$

där $y$ är maskinens värde i kronor och $x$ antalet år.

**Svar:** $y = 950\,000 \cdot 0{,}88^x$

b) Vi sätter in $x = 4$:

$$ y = 950\,000 \cdot 0{,}88^{4} \approx 569\,711 $$

**Svar:** Cirka 570 000 kr
:::
:::

::: variant el
**I en kommun finns 850 solcellsanläggningar på villor. Antalet ökar med 18 % per år.<br>a) Teckna en modell $y = C \cdot a^x$ för antalet anläggningar efter $x$ år.<br>b) Beräkna antalet anläggningar efter 5 år. Avrunda till tre värdesiffror.**

::: handskrift
typ: ma2a-expmodell
variant: el
:::

::: textlosning
a) Värdet ökar med 18 % per år, så förändringsfaktorn är

$$ a = 1 + 0{,}18 = 1{,}18 $$

Startvärdet är $C = 850$. Modellen blir

$$ y = 850 \cdot 1{,}18^x $$

där $y$ är antalet anläggningar och $x$ antalet år.

**Svar:** $y = 850 \cdot 1{,}18^x$

b) Vi sätter in $x = 5$:

$$ y = 850 \cdot 1{,}18^{5} \approx 1\,945 $$

**Svar:** Cirka 1 940 anläggningar
:::
:::

::: variant fordon
**En ny bil kostar 320 000 kr. Värdet minskar med 15 % per år.<br>a) Teckna en modell $y = C \cdot a^x$ för bilens värde i kronor efter $x$ år.<br>b) Beräkna bilens värde efter 3 år. Avrunda till tre värdesiffror.**

::: handskrift
typ: ma2a-expmodell
variant: fordon
:::

::: textlosning
a) Värdet minskar med 15 % per år, så förändringsfaktorn är

$$ a = 1 - 0{,}15 = 0{,}85 $$

Startvärdet är $C = 320\,000$. Modellen blir

$$ y = 320\,000 \cdot 0{,}85^x $$

där $y$ är bilens värde i kronor och $x$ antalet år.

**Svar:** $y = 320\,000 \cdot 0{,}85^x$

b) Vi sätter in $x = 3$:

$$ y = 320\,000 \cdot 0{,}85^{3} \approx 196\,520 $$

**Svar:** Cirka 197 000 kr
:::
:::

::: variant frisor
**En frisörsalong har 450 stamkunder. Antalet ökar med 6 % per år.<br>a) Teckna en modell $y = C \cdot a^x$ för antalet stamkunder efter $x$ år.<br>b) Beräkna antalet stamkunder efter 4 år. Avrunda till tre värdesiffror.**

::: handskrift
typ: ma2a-expmodell
variant: frisor
:::

::: textlosning
a) Värdet ökar med 6 % per år, så förändringsfaktorn är

$$ a = 1 + 0{,}06 = 1{,}06 $$

Startvärdet är $C = 450$. Modellen blir

$$ y = 450 \cdot 1{,}06^x $$

där $y$ är antalet stamkunder och $x$ antalet år.

**Svar:** $y = 450 \cdot 1{,}06^x$

b) Vi sätter in $x = 4$:

$$ y = 450 \cdot 1{,}06^{4} \approx 568 $$

**Svar:** Cirka 568 kunder
:::
:::

::: variant handel
**En butik har omsättningen 4,2 miljoner kr per år. Omsättningen ökar med 5 % per år.<br>a) Teckna en modell $y = C \cdot a^x$ för omsättningen i miljoner kronor efter $x$ år.<br>b) Beräkna omsättningen efter 3 år. Avrunda till tre värdesiffror.**

::: handskrift
typ: ma2a-expmodell
variant: handel
:::

::: textlosning
a) Värdet ökar med 5 % per år, så förändringsfaktorn är

$$ a = 1 + 0{,}05 = 1{,}05 $$

Startvärdet är $C = 4{,}2$. Modellen blir

$$ y = 4{,}2 \cdot 1{,}05^x $$

där $y$ är omsättningen i miljoner kronor och $x$ antalet år.

**Svar:** $y = 4{,}2 \cdot 1{,}05^x$

b) Vi sätter in $x = 3$:

$$ y = 4{,}2 \cdot 1{,}05^{3} \approx 4{,}862 $$

**Svar:** Cirka 4,86 miljoner kr
:::
:::

::: variant hotell
**Ett hotell har 12 000 övernattningar per år. Antalet ökar med 8 % per år.<br>a) Teckna en modell $y = C \cdot a^x$ för antalet övernattningar per år efter $x$ år.<br>b) Beräkna antalet övernattningar efter 5 år. Avrunda till tre värdesiffror.**

::: handskrift
typ: ma2a-expmodell
variant: hotell
:::

::: textlosning
a) Värdet ökar med 8 % per år, så förändringsfaktorn är

$$ a = 1 + 0{,}08 = 1{,}08 $$

Startvärdet är $C = 12\,000$. Modellen blir

$$ y = 12\,000 \cdot 1{,}08^x $$

där $y$ är antalet övernattningar per år och $x$ antalet år.

**Svar:** $y = 12\,000 \cdot 1{,}08^x$

b) Vi sätter in $x = 5$:

$$ y = 12\,000 \cdot 1{,}08^{5} \approx 17\,632 $$

**Svar:** Cirka 17 600 övernattningar
:::
:::

::: variant industri
**En svarv köptes för 2 400 000 kr. Värdet minskar med 10 % per år.<br>a) Teckna en modell $y = C \cdot a^x$ för maskinens värde i kronor efter $x$ år.<br>b) Beräkna maskinens värde efter 5 år. Avrunda till tre värdesiffror.**

::: handskrift
typ: ma2a-expmodell
variant: industri
:::

::: textlosning
a) Värdet minskar med 10 % per år, så förändringsfaktorn är

$$ a = 1 - 0{,}1 = 0{,}9 $$

Startvärdet är $C = 2\,400\,000$. Modellen blir

$$ y = 2\,400\,000 \cdot 0{,}9^x $$

där $y$ är maskinens värde i kronor och $x$ antalet år.

**Svar:** $y = 2\,400\,000 \cdot 0{,}9^x$

b) Vi sätter in $x = 5$:

$$ y = 2\,400\,000 \cdot 0{,}9^{5} \approx 1\,417\,176 $$

**Svar:** Cirka 1 420 000 kr
:::
:::

::: variant natur
**I en sjö finns 6 000 abborrar. Antalet minskar med 7 % per år.<br>a) Teckna en modell $y = C \cdot a^x$ för antalet abborrar efter $x$ år.<br>b) Beräkna antalet abborrar efter 6 år. Avrunda till tre värdesiffror.**

::: handskrift
typ: ma2a-expmodell
variant: natur
:::

::: textlosning
a) Värdet minskar med 7 % per år, så förändringsfaktorn är

$$ a = 1 - 0{,}07 = 0{,}93 $$

Startvärdet är $C = 6\,000$. Modellen blir

$$ y = 6\,000 \cdot 0{,}93^x $$

där $y$ är antalet abborrar och $x$ antalet år.

**Svar:** $y = 6\,000 \cdot 0{,}93^x$

b) Vi sätter in $x = 6$:

$$ y = 6\,000 \cdot 0{,}93^{6} \approx 3\,882 $$

**Svar:** Cirka 3 880 abborrar
:::
:::

::: variant restaurang
**Dagens lunch kostar 115 kr. Priset höjs med 3 % per år.<br>a) Teckna en modell $y = C \cdot a^x$ för priset i kronor efter $x$ år.<br>b) Beräkna priset efter 5 år. Avrunda till tre värdesiffror.**

::: handskrift
typ: ma2a-expmodell
variant: restaurang
:::

::: textlosning
a) Värdet ökar med 3 % per år, så förändringsfaktorn är

$$ a = 1 + 0{,}03 = 1{,}03 $$

Startvärdet är $C = 115$. Modellen blir

$$ y = 115 \cdot 1{,}03^x $$

där $y$ är priset i kronor och $x$ antalet år.

**Svar:** $y = 115 \cdot 1{,}03^x$

b) Vi sätter in $x = 5$:

$$ y = 115 \cdot 1{,}03^{5} \approx 133 $$

**Svar:** Cirka 133 kr
:::
:::

::: variant vvs
**Hyran för en lägenhet är 8 500 kr per månad. Den höjs med 3,5 % per år.<br>a) Teckna en modell $y = C \cdot a^x$ för hyran i kronor per månad efter $x$ år.<br>b) Beräkna hyran efter 6 år. Avrunda till tre värdesiffror.**

::: handskrift
typ: ma2a-expmodell
variant: vvs
:::

::: textlosning
a) Värdet ökar med 3,5 % per år, så förändringsfaktorn är

$$ a = 1 + 0{,}035 = 1{,}035 $$

Startvärdet är $C = 8\,500$. Modellen blir

$$ y = 8\,500 \cdot 1{,}035^x $$

där $y$ är hyran i kronor per månad och $x$ antalet år.

**Svar:** $y = 8\,500 \cdot 1{,}035^x$

b) Vi sätter in $x = 6$:

$$ y = 8\,500 \cdot 1{,}035^{6} \approx 10\,449 $$

**Svar:** Cirka 10 400 kr
:::
:::

::: variant vard
**I en kommun bor 3 200 personer som är över 80 år. Antalet ökar med 4 % per år.<br>a) Teckna en modell $y = C \cdot a^x$ för antalet personer över 80 år efter $x$ år.<br>b) Beräkna antalet personer över 80 år efter 8 år. Avrunda till tre värdesiffror.**

::: handskrift
typ: ma2a-expmodell
variant: vard
:::

::: textlosning
a) Värdet ökar med 4 % per år, så förändringsfaktorn är

$$ a = 1 + 0{,}04 = 1{,}04 $$

Startvärdet är $C = 3\,200$. Modellen blir

$$ y = 3\,200 \cdot 1{,}04^x $$

där $y$ är antalet personer över 80 år och $x$ antalet år.

**Svar:** $y = 3\,200 \cdot 1{,}04^x$

b) Vi sätter in $x = 8$:

$$ y = 3\,200 \cdot 1{,}04^{8} \approx 4\,379 $$

**Svar:** Cirka 4 380 personer
:::
:::
:::

::: exempel "Exempel 3 — Förändringsfaktor ur två värden"
hjälpmedel: räknare
**Antalet vilda tigrar i ett område ökade från 3 200 år 2010 till 4 500 år 2022. Anta att ökningen är exponentiell.<br>a) Bestäm förändringsfaktorn per år. Svara med fyra decimaler.<br>b) Hur många tigrar finns det år 2030 enligt modellen? Avrunda till hundratal.**

::: handskrift
typ: ma2a-tigrar
:::

::: textlosning
a) Från 2010 till 2022 är det 12 år. Med startvärdet 3 200 och
förändringsfaktorn $a$ gäller

$$
3\,200 \cdot a^{12} = 4\,500
$$

Vi dividerar båda led med 3 200:

$$
a^{12} = 1{,}40625
$$

Vi upphöjer båda led till $\dfrac{1}{12}$:

$$
a = 1{,}40625^{\frac{1}{12}} \approx 1{,}0288
$$

**Svar:** 1,0288

b) Från 2010 till 2030 är det 20 år. Vi räknar med det oavrundade
värdet på $a$ från räknaren:

$$
y = 3\,200 \cdot a^{20} \approx 5\,648
$$

**Svar:** Cirka 5 600 tigrar
:::
:::

::: sammanfattning "Sammanfattning"
::: sampunkt "Förändringsfaktor"
- Ökning med $p$ %: $a = 1 + \dfrac{p}{100}$
- Minskning med $p$ %: $a = 1 - \dfrac{p}{100}$
- $1{,}06$: plus 6 %. $0{,}85$: minus 15 %.
:::

::: sampunkt "Exponentialfunktion"
- $y = C \cdot a^x$
- $C$ är startvärdet.
- $a$ är förändringsfaktorn.
:::

::: sampunkt "Grafen"
- $a > 1$: växer allt snabbare.
- $0 < a < 1$: avtar.
- Grafen skär $y$-axeln i $C$.
:::

::: sampunkt "Ur två värden"
- $C \cdot a^n = $ senare värde
- Dela med $C$.
- Upphöj till $\dfrac{1}{n}$.
:::
:::
