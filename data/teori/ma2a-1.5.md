---
id: ma2a-1.5
title: 'Ekvationer av typen *x*² = *a*'
course: Matematik nivå 2a
chapter: Algebra och andragradsekvationer
chapterNumber: 1
section: '1.5'
---

# Ekvationer av typen $x^2 = a$

En andragradsekvation är en ekvation där den högsta potensen av $x$ är
$x^2$. Den enklaste sorten har bara en $x^2$-term och ett tal, till exempel
$x^2 = 49$. Den löses genom att man drar roten ur båda led.

## Två lösningar

Både $7^2 = 49$ och $(-7)^2 = 49$. Ekvationen $x^2 = 49$ har därför två
lösningar, $x = 7$ och $x = -7$. Det skrivs kort $x = \pm 7$, där $\pm$
läses "plus eller minus".

::: formel "Lösningar till $x^2 = a$"
- Om $a > 0$ finns två lösningar: $x = \pm\sqrt{a}$
- Om $a = 0$ finns en lösning: $x = 0$
- Om $a < 0$ saknar ekvationen lösning, eftersom ingen kvadrat är negativ.
:::

Står det fler termer i ekvationen, som i $3x^2 - 12 = 0$, får man först
$x^2$ ensamt med samma metod som i en vanlig ekvation. Sedan drar man roten
ur båda led.

::: exempel "Exempel 1 — Dra roten ur båda led"
hjälpmedel: utan
**Lös ekvationerna.<br>a)&nbsp;$x^2 = 49$&emsp;&emsp;b)&nbsp;$3x^2 - 12 = 0$**

::: handskrift
typ: ma2a-xkvadrat
:::

::: textlosning
**a)** Vi drar roten ur båda led. Både 7 och $-7$ i kvadrat blir 49:

$$
x = \pm\sqrt{49}
$$

$$
x = \pm 7
$$

**Svar:** $x = \pm 7$

**b)** Först får vi $x^2$ ensamt. Vi adderar 12 i båda led:

$$
3x^2 - 12 + 12 = 0 + 12
$$

$$
3x^2 = 12
$$

Vi dividerar båda led med 3:

$$
\dfrac{3x^2}{3} = \dfrac{12}{3}
$$

$$
x^2 = 4
$$

Vi drar roten ur båda led:

$$
x = \pm\sqrt{4}
$$

$$
x = \pm 2
$$

**Svar:** $x = \pm 2$
:::
:::

::: exempel "Exempel 2 — Rötter som inte går jämnt upp"
hjälpmedel: räknare
**Lös ekvationerna. Svara med två decimaler där det behövs.<br>a)&nbsp;$x^2 = 20$&emsp;&emsp;b)&nbsp;$x^2 + 9 = 0$**

::: handskrift
typ: ma2a-xkvadratrot
:::

::: textlosning
**a)** Vi drar roten ur båda led. $\sqrt{20}$ går inte jämnt upp, så vi använder räknaren:

$$
x = \pm\sqrt{20}
$$

$$
x \approx \pm 4{,}47
$$

**Svar:** $x \approx \pm 4{,}47$

**b)** Vi subtraherar 9 i båda led:

$$
x^2 + 9 - 9 = 0 - 9
$$

$$
x^2 = -9
$$

Ingen kvadrat är negativ, så det finns inget tal som i kvadrat blir $-9$.

**Svar:** Ekvationen saknar lösning.
:::
:::

## Bara den positiva lösningen är rimlig

I tillämpningar är det ofta en längd, en tid eller en fart man söker. Då
har ekvationen fortfarande två lösningar, men den negativa är inte rimlig.
Skriv båda lösningarna och förklara varför du bara svarar med den ena.

::: exempel "Exempel 3 — Från area till sida"
hjälpmedel: räknare
::: variant standard
**En kvadratisk tomt har sidan $s$ meter. Arean är $A = s^2$ kvadratmeter.<br>Arean är 625 m². Hur lång är sidan?**

::: handskrift
typ: ma2a-kvadratyta
variant: standard
:::

::: textlosning
Vi sätter in $A = 625$:

$$ 625 = s^2 $$

Vi drar roten ur båda led. Ekvationen har två lösningar:

$$ s = \pm\sqrt{625} $$

$$ s = \pm 25 $$

En sida kan inte vara negativ, så bara $s = 25$ är ett rimligt svar.

**Svar:** Sidan är 25 m.
:::
:::

::: variant barn
**En förskola bygger en kvadratisk sandlåda med sidan $s$ meter. Arean är $A = s^2$ kvadratmeter.<br>Arean är 6,25 m². Hur lång är sidan?**

::: handskrift
typ: ma2a-kvadratyta
variant: barn
:::

::: textlosning
Vi sätter in $A = 6{,}25$:

$$ 6{,}25 = s^2 $$

Vi drar roten ur båda led. Ekvationen har två lösningar:

$$ s = \pm\sqrt{6{,}25} $$

$$ s = \pm 2{,}5 $$

En sida kan inte vara negativ, så bara $s = 2{,}5$ är ett rimligt svar.

**Svar:** Sidan är 2,5 m.
:::
:::

::: variant bygg
**Ett kvadratiskt golv har sidan $s$ meter. Arean är $A = s^2$ kvadratmeter.<br>Arean är 30,25 m². Hur lång är sidan?**

::: handskrift
typ: ma2a-kvadratyta
variant: bygg
:::

::: textlosning
Vi sätter in $A = 30{,}25$:

$$ 30{,}25 = s^2 $$

Vi drar roten ur båda led. Ekvationen har två lösningar:

$$ s = \pm\sqrt{30{,}25} $$

$$ s = \pm 5{,}5 $$

En sida kan inte vara negativ, så bara $s = 5{,}5$ är ett rimligt svar.

**Svar:** Sidan är 5,5 m.
:::
:::

::: variant el
**I ett värmeelement med resistansen 20 Ω är effekten $P = 20 \cdot I^2$, där $P$ är effekten i watt och $I$ är strömmen i ampere.<br>Effekten är 500 W. Hur stor är strömmen?**

::: handskrift
typ: ma2a-kvadratyta
variant: el
:::

::: textlosning
Vi sätter in $P = 500$:

$$ 500 = 20 \cdot I^2 $$

Vi dividerar båda led med 20:

$$ \dfrac{500}{20} = \dfrac{20 \cdot I^2}{20} $$

$$ 25 = I^2 $$

Vi drar roten ur båda led. Ekvationen har två lösningar:

$$ I = \pm\sqrt{25} $$

$$ I = \pm 5 $$

Vi söker strömmens storlek, som är positiv, så bara $I = 5$ är ett rimligt svar.

**Svar:** Strömmen är 5 A.
:::
:::

::: variant fordon
**På torr asfalt är en bils bromssträcka ungefär $s = 0{,}005 \cdot v^2$, där $s$ är bromssträckan i meter och $v$ är farten i km/h.<br>Bromssträckan var 32 m. Hur fort körde bilen?**

::: handskrift
typ: ma2a-kvadratyta
variant: fordon
:::

::: textlosning
Vi sätter in $s = 32$:

$$ 32 = 0{,}005 \cdot v^2 $$

Vi dividerar båda led med 0,005:

$$ \dfrac{32}{0{,}005} = \dfrac{0{,}005 \cdot v^2}{0{,}005} $$

$$ 6\,400 = v^2 $$

Vi drar roten ur båda led. Ekvationen har två lösningar:

$$ v = \pm\sqrt{6\,400} $$

$$ v = \pm 80 $$

Farten är positiv, så bara $v = 80$ är ett rimligt svar.

**Svar:** Bilen körde 80 km/h.
:::
:::

::: variant frisor
**En frisörsalong har ett kvadratiskt golv med sidan $s$ meter. Arean är $A = s^2$ kvadratmeter.<br>Arean är 20,25 m². Hur lång är sidan?**

::: handskrift
typ: ma2a-kvadratyta
variant: frisor
:::

::: textlosning
Vi sätter in $A = 20{,}25$:

$$ 20{,}25 = s^2 $$

Vi drar roten ur båda led. Ekvationen har två lösningar:

$$ s = \pm\sqrt{20{,}25} $$

$$ s = \pm 4{,}5 $$

En sida kan inte vara negativ, så bara $s = 4{,}5$ är ett rimligt svar.

**Svar:** Sidan är 4,5 m.
:::
:::

::: variant handel
**En butik har en kvadratisk säljyta med sidan $s$ meter. Arean är $A = s^2$ kvadratmeter.<br>Arean är 144 m². Hur lång är sidan?**

::: handskrift
typ: ma2a-kvadratyta
variant: handel
:::

::: textlosning
Vi sätter in $A = 144$:

$$ 144 = s^2 $$

Vi drar roten ur båda led. Ekvationen har två lösningar:

$$ s = \pm\sqrt{144} $$

$$ s = \pm 12 $$

En sida kan inte vara negativ, så bara $s = 12$ är ett rimligt svar.

**Svar:** Sidan är 12 m.
:::
:::

::: variant hotell
**Ett hotell har en kvadratisk pool med sidan $s$ meter. Poolens yta är $A = s^2$ kvadratmeter.<br>Arean är 64 m². Hur lång är sidan?**

::: handskrift
typ: ma2a-kvadratyta
variant: hotell
:::

::: textlosning
Vi sätter in $A = 64$:

$$ 64 = s^2 $$

Vi drar roten ur båda led. Ekvationen har två lösningar:

$$ s = \pm\sqrt{64} $$

$$ s = \pm 8 $$

En sida kan inte vara negativ, så bara $s = 8$ är ett rimligt svar.

**Svar:** Sidan är 8 m.
:::
:::

::: variant industri
**En kvadratisk stålplåt har sidan $s$ meter. Arean är $A = s^2$ kvadratmeter.<br>Arean är 0,49 m². Hur lång är sidan?**

::: handskrift
typ: ma2a-kvadratyta
variant: industri
:::

::: textlosning
Vi sätter in $A = 0{,}49$:

$$ 0{,}49 = s^2 $$

Vi drar roten ur båda led. Ekvationen har två lösningar:

$$ s = \pm\sqrt{0{,}49} $$

$$ s = \pm 0{,}7 $$

En sida kan inte vara negativ, så bara $s = 0{,}7$ är ett rimligt svar.

**Svar:** Sidan är 0,7 m.
:::
:::

::: variant natur
**En kvadratisk hage har sidan $s$ meter. Arean är $A = s^2$ kvadratmeter.<br>Arean är 2 500 m². Hur lång är sidan?**

::: handskrift
typ: ma2a-kvadratyta
variant: natur
:::

::: textlosning
Vi sätter in $A = 2\,500$:

$$ 2\,500 = s^2 $$

Vi drar roten ur båda led. Ekvationen har två lösningar:

$$ s = \pm\sqrt{2\,500} $$

$$ s = \pm 50 $$

En sida kan inte vara negativ, så bara $s = 50$ är ett rimligt svar.

**Svar:** Sidan är 50 m.
:::
:::

::: variant restaurang
**En kvadratisk bakplåt har sidan $s$ centimeter. Arean är $A = s^2$ kvadratcentimeter.<br>Arean är 1 600 cm². Hur lång är sidan?**

::: handskrift
typ: ma2a-kvadratyta
variant: restaurang
:::

::: textlosning
Vi sätter in $A = 1\,600$:

$$ 1\,600 = s^2 $$

Vi drar roten ur båda led. Ekvationen har två lösningar:

$$ s = \pm\sqrt{1\,600} $$

$$ s = \pm 40 $$

En sida kan inte vara negativ, så bara $s = 40$ är ett rimligt svar.

**Svar:** Sidan är 40 cm.
:::
:::

::: variant vvs
**Ett kvadratiskt badrumsgolv har sidan $s$ meter. Arean är $A = s^2$ kvadratmeter.<br>Arean är 6,76 m². Hur lång är sidan?**

::: handskrift
typ: ma2a-kvadratyta
variant: vvs
:::

::: textlosning
Vi sätter in $A = 6{,}76$:

$$ 6{,}76 = s^2 $$

Vi drar roten ur båda led. Ekvationen har två lösningar:

$$ s = \pm\sqrt{6{,}76} $$

$$ s = \pm 2{,}6 $$

En sida kan inte vara negativ, så bara $s = 2{,}6$ är ett rimligt svar.

**Svar:** Sidan är 2,6 m.
:::
:::

::: variant vard
**Ett kvadratiskt sårförband har sidan $s$ centimeter. Arean är $A = s^2$ kvadratcentimeter.<br>Arean är 100 cm². Hur lång är sidan?**

::: handskrift
typ: ma2a-kvadratyta
variant: vard
:::

::: textlosning
Vi sätter in $A = 100$:

$$ 100 = s^2 $$

Vi drar roten ur båda led. Ekvationen har två lösningar:

$$ s = \pm\sqrt{100} $$

$$ s = \pm 10 $$

En sida kan inte vara negativ, så bara $s = 10$ är ett rimligt svar.

**Svar:** Sidan är 10 cm.
:::
:::
:::

::: sammanfattning "Sammanfattning"
::: sampunkt "Två lösningar"
- $x^2 = 49$ ger $x = \pm\sqrt{49} = \pm 7$.
- Både $7^2$ och $(-7)^2$ är 49.
:::

::: sampunkt "Antal lösningar"
- $a > 0$: två lösningar.
- $a = 0$: en lösning, $x = 0$.
- $a < 0$: ingen lösning.
:::

::: sampunkt "Fler termer"
- Få $x^2$ ensamt först: $3x^2 - 12 = 0$ ger $x^2 = 4$.
- Dra sedan roten ur båda led.
:::

::: sampunkt "I tillämpningar"
- Skriv båda lösningarna.
- En längd eller fart är positiv: svara med den positiva.
:::
:::
