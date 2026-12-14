---
id: ma2a-4.4
title: Potensekvationer
course: Matematik nivå 2a
chapter: Potenser och exponentialekvationer
chapterNumber: 4
section: '4.4'
---

# Potensekvationer

En **potensekvation** har den obekanta i basen, till exempel $x^3 = 125$
eller $x^4 = 81$. Den löses genom att man tar roten ur båda led, alltså
upphöjer båda led till ett genom exponenten. Med potenslagen
$\left(x^n\right)^{\frac{1}{n}} = x^{n \cdot \frac{1}{n}} = x^1 = x$ blir
$x$ ensamt.

::: formel "Lösa potensekvationer"
$$
x^n = b \quad \Longleftrightarrow \quad x = b^{\frac{1}{n}}
$$

- $n$ udda: en lösning. $x^3 = -8$ ger $x = -2$.
- $n$ jämnt och $b > 0$: två lösningar, $x = \pm b^{\frac{1}{n}}$.
  Både $3^4$ och $(-3)^4$ blir 81.
- $n$ jämnt och $b < 0$: ingen lösning, eftersom en jämn potens aldrig
  är negativ.
:::

Är exponenten ett bråk gör man tvärtom. $x^{\frac{1}{2}} = 6$ löses genom
att båda led kvadreras: $x = 6^2 = 36$.

::: tips "Exakt svar eller räknare"
- Utan räknare skrivs svaret exakt, ofta som en potens:
  $x^5 = 21$ ger $x = 21^{\frac{1}{5}}$.
- Med räknare: $x^3 = 834$ ger $x = 834^{\frac{1}{3}} \approx 9{,}41$.
  Skriv 834 ^ (1 / 3) med parentes kring bråket.
- Står en konstant framför potensen: dividera först, så att potensen
  står ensam.
:::

::: exempel "Exempel 1 — Udda och jämn exponent"
hjälpmedel: utan
**Lös ekvationerna<br>a)&nbsp;$x^3 = 125$&emsp;&emsp;b)&nbsp;$x^4 = 81$**

::: handskrift
typ: ma2a-potekv1
:::

::: textlosning
a) Vi upphöjer båda led till $\dfrac{1}{3}$:

$$
x = 125^{\frac{1}{3}}
$$

$5^3 = 125$, så

$$
x = 5
$$

**Svar:** $x = 5$

b) Exponenten är jämn, så det finns två lösningar:

$$
x = \pm 81^{\frac{1}{4}}
$$

$3^4 = 81$, så

$$
x = \pm 3
$$

**Svar:** $x = \pm 3$
:::
:::

::: exempel "Exempel 2 — Exakta svar"
hjälpmedel: utan
**Lös ekvationerna. Svara exakt.<br>a)&nbsp;$x^5 = 21$&emsp;&emsp;b)&nbsp;$x^{\frac{1}{2}} = 6$&emsp;&emsp;c)&nbsp;$(x + 1)^3 = 27$**

::: handskrift
typ: ma2a-potekv2
:::

::: textlosning
a) Vi upphöjer båda led till $\dfrac{1}{5}$. 21 är ingen femtepotens av
ett heltal, så svaret skrivs som en potens:

$$
x = 21^{\frac{1}{5}}
$$

**Svar:** $x = 21^{\frac{1}{5}}$

b) Vi kvadrerar båda led:

$$
\left(x^{\frac{1}{2}}\right)^2 = 6^2
$$

$$
x = 36
$$

**Svar:** $x = 36$

c) Hela parentesen är basen. Vi upphöjer båda led till $\dfrac{1}{3}$,
och $3^3 = 27$:

$$
x + 1 = 3
$$

Vi subtraherar 1 i båda led:

$$
x = 2
$$

**Svar:** $x = 2$
:::
:::

::: exempel "Exempel 3 — En potensekvation i en tillämpning"
hjälpmedel: räknare
::: variant standard
**En kubformad förvaringslåda ska ha volymen $50\ \mathrm{dm^3}$. Volymen är $V = s^3$, där $s$ är sidan i dm. Hur lång ska sidan vara? Svara med två värdesiffror.**

::: handskrift
typ: ma2a-potmodell
variant: standard
:::

::: textlosning
Vi sätter in $V = 50$ i formeln:

$$ s^3 = 50 $$

Vi tar tredje roten ur båda led, alltså upphöjer till $\dfrac{1}{3}$:

$$ s = 50^{\frac{1}{3}} $$

$$ s \approx 3{,}68 $$

**Svar:** 3,7 dm
:::
:::

::: variant barn
**En kvadratisk sandlåda på förskolan ska ha arean $6\ \mathrm{m^2}$. Arean är $A = s^2$, där $s$ är sidan i meter. Hur lång ska sidan vara? Svara med två värdesiffror.**

::: handskrift
typ: ma2a-potmodell
variant: barn
:::

::: textlosning
Vi sätter in $A = 6$ i formeln:

$$ s^2 = 6 $$

Vi drar roten ur båda led:

$$ s = \pm\sqrt{6} $$

$$ s \approx \pm 2{,}45 $$

En sida kan inte vara negativ.

**Svar:** 2,4 m
:::
:::

::: variant bygg
**En kubformad betongsockel ska ha volymen $0{,}2\ \mathrm{m^3}$. Volymen är $V = s^3$, där $s$ är sidan i meter. Hur lång ska sidan vara? Svara med två värdesiffror.**

::: handskrift
typ: ma2a-potmodell
variant: bygg
:::

::: textlosning
Vi sätter in $V = 0{,}2$ i formeln:

$$ s^3 = 0{,}2 $$

Vi tar tredje roten ur båda led, alltså upphöjer till $\dfrac{1}{3}$:

$$ s = 0{,}2^{\frac{1}{3}} $$

$$ s \approx 0{,}585 $$

**Svar:** 0,58 m
:::
:::

::: variant el
**Effekten i ett värmeelement är $P = 20 \cdot I^2$, där $P$ är effekten i watt och $I$ strömmen i ampere. Effekten ska vara $300\ \mathrm{W}$. Hur stor ska strömmen vara? Svara med två värdesiffror.**

::: handskrift
typ: ma2a-potmodell
variant: el
:::

::: textlosning
Vi sätter in $P = 300$ i formeln:

$$ 20 \cdot I^2 = 300 $$

Vi dividerar båda led med 20:

$$ I^2 = 15 $$

Vi drar roten ur båda led:

$$ I = \pm\sqrt{15} $$

$$ I \approx \pm 3{,}87 $$

Vi söker strömmens storlek, som är positiv.

**Svar:** 3,9 A
:::
:::

::: variant fordon
**Bromssträckan för en bil på torr asfalt är ungefär $s = 0{,}005 \cdot v^2$, där $s$ är sträckan i meter och $v$ farten i km/h. Bromssträckan var $40\ \mathrm{m}$. Hur stor var farten? Svara med två värdesiffror.**

::: handskrift
typ: ma2a-potmodell
variant: fordon
:::

::: textlosning
Vi sätter in $s = 40$ i formeln:

$$ 0{,}005 \cdot v^2 = 40 $$

Vi dividerar båda led med 0,005:

$$ v^2 = 8\,000 $$

Vi drar roten ur båda led:

$$ v = \pm\sqrt{8\,000} $$

$$ v \approx \pm 89{,}4 $$

Farten är positiv.

**Svar:** 89 km/h
:::
:::

::: variant frisor
**En kvadratisk matta i salongen ska ha arean $4{,}5\ \mathrm{m^2}$. Arean är $A = s^2$, där $s$ är sidan i meter. Hur lång ska sidan vara? Svara med två värdesiffror.**

::: handskrift
typ: ma2a-potmodell
variant: frisor
:::

::: textlosning
Vi sätter in $A = 4{,}5$ i formeln:

$$ s^2 = 4{,}5 $$

Vi drar roten ur båda led:

$$ s = \pm\sqrt{4{,}5} $$

$$ s \approx \pm 2{,}12 $$

En sida kan inte vara negativ.

**Svar:** 2,1 m
:::
:::

::: variant handel
**En kubformad kartong ska ha volymen $30\ \mathrm{dm^3}$. Volymen är $V = s^3$, där $s$ är sidan i dm. Hur lång ska sidan vara? Svara med två värdesiffror.**

::: handskrift
typ: ma2a-potmodell
variant: handel
:::

::: textlosning
Vi sätter in $V = 30$ i formeln:

$$ s^3 = 30 $$

Vi tar tredje roten ur båda led, alltså upphöjer till $\dfrac{1}{3}$:

$$ s = 30^{\frac{1}{3}} $$

$$ s \approx 3{,}11 $$

**Svar:** 3,1 dm
:::
:::

::: variant hotell
**En kvadratisk pool vid hotellet ska ha arean $40\ \mathrm{m^2}$. Arean är $A = s^2$, där $s$ är sidan i meter. Hur lång ska sidan vara? Svara med två värdesiffror.**

::: handskrift
typ: ma2a-potmodell
variant: hotell
:::

::: textlosning
Vi sätter in $A = 40$ i formeln:

$$ s^2 = 40 $$

Vi drar roten ur båda led:

$$ s = \pm\sqrt{40} $$

$$ s \approx \pm 6{,}32 $$

En sida kan inte vara negativ.

**Svar:** 6,3 m
:::
:::

::: variant industri
**En kubformad tank ska ha volymen $2\ \mathrm{m^3}$. Volymen är $V = s^3$, där $s$ är sidan i meter. Hur lång ska sidan vara? Svara med två värdesiffror.**

::: handskrift
typ: ma2a-potmodell
variant: industri
:::

::: textlosning
Vi sätter in $V = 2$ i formeln:

$$ s^3 = 2 $$

Vi tar tredje roten ur båda led, alltså upphöjer till $\dfrac{1}{3}$:

$$ s = 2^{\frac{1}{3}} $$

$$ s \approx 1{,}26 $$

**Svar:** 1,3 m
:::
:::

::: variant natur
**En gädda väger ungefär $m = 0{,}01 \cdot L^3$ gram, där $L$ är längden i cm. En gädda väger $800\ \mathrm{g}$. Hur lång är den? Svara med två värdesiffror.**

::: handskrift
typ: ma2a-potmodell
variant: natur
:::

::: textlosning
Vi sätter in $m = 800$ i formeln:

$$ 0{,}01 \cdot L^3 = 800 $$

Vi dividerar båda led med 0,01:

$$ L^3 = 80\,000 $$

Vi tar tredje roten ur båda led, alltså upphöjer till $\dfrac{1}{3}$:

$$ L = 80\,000^{\frac{1}{3}} $$

$$ L \approx 43{,}1 $$

**Svar:** 43 cm
:::
:::

::: variant restaurang
**Ett kubformat kylrum ska ha volymen $12\ \mathrm{m^3}$. Volymen är $V = s^3$, där $s$ är sidan i meter. Hur lång ska sidan vara? Svara med två värdesiffror.**

::: handskrift
typ: ma2a-potmodell
variant: restaurang
:::

::: textlosning
Vi sätter in $V = 12$ i formeln:

$$ s^3 = 12 $$

Vi tar tredje roten ur båda led, alltså upphöjer till $\dfrac{1}{3}$:

$$ s = 12^{\frac{1}{3}} $$

$$ s \approx 2{,}29 $$

**Svar:** 2,3 m
:::
:::

::: variant vvs
**En kubformad bufferttank ska ha volymen $1{,}5\ \mathrm{m^3}$. Volymen är $V = s^3$, där $s$ är sidan i meter. Hur lång ska sidan vara? Svara med två värdesiffror.**

::: handskrift
typ: ma2a-potmodell
variant: vvs
:::

::: textlosning
Vi sätter in $V = 1{,}5$ i formeln:

$$ s^3 = 1{,}5 $$

Vi tar tredje roten ur båda led, alltså upphöjer till $\dfrac{1}{3}$:

$$ s = 1{,}5^{\frac{1}{3}} $$

$$ s \approx 1{,}14 $$

**Svar:** 1,1 m
:::
:::

::: variant vard
**Ett kvadratiskt vilorum ska ha arean $12\ \mathrm{m^2}$. Arean är $A = s^2$, där $s$ är sidan i meter. Hur lång ska sidan vara? Svara med två värdesiffror.**

::: handskrift
typ: ma2a-potmodell
variant: vard
:::

::: textlosning
Vi sätter in $A = 12$ i formeln:

$$ s^2 = 12 $$

Vi drar roten ur båda led:

$$ s = \pm\sqrt{12} $$

$$ s \approx \pm 3{,}46 $$

En sida kan inte vara negativ.

**Svar:** 3,5 m
:::
:::
:::

::: sammanfattning "Sammanfattning"
::: sampunkt "Metoden"
- $x^n = b$ ger $x = b^{\frac{1}{n}}$.
- Dividera först bort en konstant.
- $x^{\frac{1}{2}} = 6$: kvadrera, $x = 36$.
:::

::: sampunkt "Antal lösningar"
- Udda $n$: en lösning.
- Jämnt $n$, $b > 0$: $x = \pm b^{\frac{1}{n}}$.
- Jämnt $n$, $b < 0$: ingen lösning.
:::

::: sampunkt "Exakt eller räknare"
- Exakt: $x = 21^{\frac{1}{5}}$
- Räknare: 834 ^ (1 / 3)
:::

::: sampunkt "I tillämpningar"
- Sätt in värdet i formeln.
- En negativ längd eller fart stryks.
- Avrunda först i svaret.
:::
:::
