---
id: ma1c-2.9
title: Enkla andra- och tredjegradsekvationer
course: Matematik nivå 1c
chapter: Algebra och ekvationer
chapterNumber: 2
section: '2.9'
---

# Enkla andra- och tredjegradsekvationer

Den högsta exponenten på variabeln avgör en ekvations **grad**. Är den
högsta exponenten 2, som i $x^2 + 7 = 11$, kallas ekvationen
**andragradsekvation**. Är den högsta exponenten 3, som i $x^3 - 8 = 1$,
kallas den **tredjegradsekvation**. I det här avsnittet löser vi sådana
ekvationer när de bara innehåller en enda variabelterm. De kallas **enkla
andra- och tredjegradsekvationer**.

## Två lösningar, en eller ingen

Ekvationen $x^2 = 9$ frågar vilka tal som blir 9 när de multipliceras med
sig själva. Det finns två sådana tal, eftersom minus gånger minus blir plus:

$$
\begin{aligned}
3 \cdot 3 &= 9 \\
(-3) \cdot (-3) &= 9
\end{aligned}
$$

Lösningarna är alltså $x = 3$ och $x = -3$. Vi skriver dem tillsammans som
$x = \pm 3$, vilket läses "plus minus 3". Samtidigt ser vi att ett tal
gånger sig självt aldrig kan bli negativt. Därför saknar $x^2 = -9$ reella
lösningar.

När exponenten är 3 blir det annorlunda. Tre minustecken multiplicerade med
varandra ger minus:

$$
\begin{aligned}
2 \cdot 2 \cdot 2 &= 8 \\
(-2) \cdot (-2) \cdot (-2) &= -8
\end{aligned}
$$

Därför har $x^3 = 8$ bara lösningen $x = 2$, och $x^3 = -8$ har bara
lösningen $x = -2$.

::: formel "Lösa enkla andragradsekvationer"
Ekvationen $x^2 = a$, där $a \geq 0$, har lösningarna

$$
x = \pm\sqrt{a}
$$

Om $a < 0$ saknas reella lösningar.
:::

::: formel "Lösa enkla tredjegradsekvationer"
Ekvationen $x^3 = a$ har exakt en reell lösning, oavsett vilket tal $a$ är:

$$
x = \sqrt[3]{a}
$$
:::

::: tips "Så löser du"
1. **Få variabeltermen ensam** i ena ledet. Addera eller subtrahera bort
   de tal som står bredvid den.
2. **Dividera bort koefficienten** framför $x^2$ eller $x^3$.
3. **Dra roten.** Jämn exponent ger $\pm$, udda ger inte det. Är talet
   under kvadratroten negativt saknas reella lösningar.
:::

::: exempel "Exempel 1 — Dra roten ur båda led (Grund)"
hjälpmedel: räknare
**Lös<br>a)&nbsp;$x^2 = 64$&emsp;&emsp;b)&nbsp;$x^2 = 10$&emsp;&emsp;c)&nbsp;$x^2 = -9$&emsp;&emsp;d)&nbsp;$x^3 = 343$&emsp;&emsp;e)&nbsp;$x^3 = -27$&emsp;&emsp;f)&nbsp;$3x^2 - 2{,}31 = 17{,}97$**

::: handskrift
typ: enklagrad
:::

::: textlosning
**a)** Vi drar roten ur båda led. Glöm inte den negativa lösningen:

$$
x = \pm\sqrt{64}
$$

$$
x = \pm 8
$$

**Svar:** $x = \pm 8$, alternativt $x_1 = 8$ och $x_2 = -8$

**b)** Vi drar roten ur båda led:

$$
x = \pm\sqrt{10}
$$

Roten ur 10 går inte jämnt ut, så vi slår den på räknaren:

$$
x = \pm 3{,}162\ldots \approx \pm 3{,}16
$$

**Svar:** $x = \pm\sqrt{10} \approx \pm 3{,}16$

**c)** Vi försöker göra likadant:

$$
x = \pm\sqrt{-9}
$$

Men inget reellt tal gånger sig självt blir $-9$. Roten ur ett negativt tal
finns alltså inte bland de reella talen.

**Svar:** Saknar reella lösningar.

**d)** Tredjegradsekvationen har bara en lösning:

$$
x = \sqrt[3]{343} = 7
$$

**Svar:** $x = 7$

**e)** Tredjeroten ur ett negativt tal går utmärkt (minus gånger minus
gånger minus ger minus):

$$
x = \sqrt[3]{-27} = -3
$$

**Svar:** $x = -3$

**f)** Vi börjar med att lösa ut $x^2$. Därefter gör vi som vanligt.
Adderar 2,31 till båda led:

$$
3x^2 - 2{,}31 + 2{,}31 = 17{,}97 + 2{,}31
$$

$$
3x^2 = 20{,}28
$$

Dividerar med 3 i båda led:

$$
\frac{3x^2}{3} = \frac{20{,}28}{3}
$$

$$
x^2 = 6{,}76
$$

Drar roten ur båda led:

$$
x = \pm\sqrt{6{,}76}
$$

$$
x = \pm 2{,}6
$$

**Svar:** $x = \pm 2{,}6$
:::
:::

::: exempel "Exempel 2 — Kvadraten och kuben (Grund)"
hjälpmedel: räknare
**Bestäm sidan hos en<br>a) kvadrat med arean $4\,096\ \mathrm{cm^2}$&emsp;&emsp;b) kub med volymen $4\,096\ \mathrm{cm^3}$**

::: handskrift
typ: kvadratkub
:::

::: textlosning
**a)** Kvadratens area $A$ är sidan gånger sidan. Vi låter $x$ vara sidan i
centimeter. Då är $A = x \cdot x = x^2$. Se figur:

::: figur
<svg viewBox="14 4 102 102" width="138" height="138" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="En kvadrat med sidan x. Arean A är lika med x i kvadrat."><rect x="20" y="8" width="74" height="74" fill="#cfe3f2" stroke="#1f2530" stroke-width="1.4"/><text x="57" y="50" font-size="14" text-anchor="middle" fill="#1f2530"><tspan font-style="italic">A</tspan> = <tspan font-style="italic">x</tspan><tspan font-size="10" dy="-5">2</tspan></text><text x="102" y="50" font-size="14" fill="#1f2530"><tspan font-style="italic">x</tspan></text><text x="57" y="98" font-size="14" text-anchor="middle" fill="#1f2530"><tspan font-style="italic">x</tspan></text></svg>
:::

Arean är $4\,096\ \mathrm{cm^2}$, vilket ger

$$
x^2 = 4\,096
$$

$$
x = \pm\sqrt{4\,096}
$$

$$
x = \pm 64
$$

En sida kan inte vara negativ, så vi förkastar lösningen $-64$.

**Svar:** 64 cm

**b)** Kubens volym $V$ är sidan gånger sidan gånger sidan. Med sidan $x$ cm
är $V = x \cdot x \cdot x = x^3$. Se figur:

::: figur
<svg viewBox="20 6 146 136" width="198" height="185" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="En kub med sidan x. Volymen V är lika med x upphöjt till 3."><polygon points="28,42 56,16 140,16 112,42" fill="#e3eef7" stroke="#1f2530" stroke-width="1.3"/><polygon points="112,42 140,16 140,96 112,122" fill="#bcd6ea" stroke="#1f2530" stroke-width="1.3"/><rect x="28" y="42" width="84" height="80" fill="#cfe3f2" stroke="#1f2530" stroke-width="1.4"/><text x="70" y="86" font-size="14" text-anchor="middle" fill="#1f2530"><tspan font-style="italic">V</tspan> = <tspan font-style="italic">x</tspan><tspan font-size="10" dy="-5">3</tspan></text><text x="148" y="60" font-size="14" fill="#1f2530"><tspan font-style="italic">x</tspan></text><text x="126" y="118" font-size="14" fill="#1f2530"><tspan font-style="italic">x</tspan></text><text x="70" y="134" font-size="14" text-anchor="middle" fill="#1f2530"><tspan font-style="italic">x</tspan></text></svg>
:::

Volymen är $4\,096\ \mathrm{cm^3}$, vilket ger

$$
x^3 = 4\,096
$$

$$
x = \sqrt[3]{4\,096} = 16
$$

Här finns bara en lösning, så det finns ingen negativ lösning att förkasta.

**Svar:** 16 cm
:::
:::

::: exempel "Exempel 3 — En parentes i kvadrat (Mellan)"
hjälpmedel: utan
**Lös ekvationen $(x-5)^2 = 36$**

::: handskrift
typ: parenteskvadrat
:::

::: textlosning
Parentesen $(x-5)$ är ett enda tal som står i kvadrat. Vilket tal i
kvadrat blir 36? Både 6 och $-6$. Vi drar därför roten ur båda led och
sätter ut $\pm$:

$$
x - 5 = \pm\sqrt{36}
$$

$$
x - 5 = \pm 6
$$

Nu löser vi ut $x$ och låter $\pm$ stå kvar. Adderar 5 till båda led:

$$
x - 5 + 5 = 5 \pm 6
$$

$$
x = 5 \pm 6
$$

Tecknet $\pm$ betyder att det finns två lösningar, en med minus och en med
plus:

$$
x_1 = 5 - 6 = -1
$$

$$
x_2 = 5 + 6 = 11
$$

Kontroll: $(-1 - 5)^2 = (-6)^2 = 36$ och $(11 - 5)^2 = 6^2 = 36$.

**Svar:** $x_1 = -1$ och $x_2 = 11$
:::
:::

::: sammanfattning "Sammanfattning"

::: sampunkt "Ekvationens grad"
- Den **högsta exponenten** på variabeln avgör graden.
- $x^2 + 7 = 11$ är en **andragradsekvation**,
  $x^3 - 8 = 1$ en **tredjegradsekvation**.
- Innehåller de bara **en** variabelterm kallas de **enkla**.
:::

::: sampunkt "Enkla andragradsekvationer"
- $x^2 = a$ har lösningarna $x = \pm\sqrt{a}$ om $a \geq 0$.
- **Glöm inte minuslösningen.** Det är den vanligaste missen.
- Är $a < 0$ saknas reella lösningar, eftersom en kvadrat aldrig kan bli
  negativ.

::: figur
<svg viewBox="8 4 214 118" width="254" height="140" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="Parabeln y lika med x i kvadrat och den vågräta linjen y lika med a. De skär varandra i två punkter, vid x lika med minus roten ur a och x lika med roten ur a."><line x1="12.8" y1="100" x2="167" y2="100" stroke="#1f2530" stroke-width="1.5" stroke-linecap="butt"/><polygon points="176,100 167,104 167,96" fill="#1f2530"/><line x1="92" y1="106.9" x2="92" y2="14.7" stroke="#1f2530" stroke-width="1.5" stroke-linecap="butt"/><polygon points="92,5.7 96,14.7 88,14.7" fill="#1f2530"/><text x="174" y="117" font-size="16" text-anchor="end" fill="#1f2530"><tspan font-style="italic">x</tspan></text><text x="100" y="15.7" font-size="16" fill="#1f2530"><tspan font-style="italic">y</tspan></text><polyline points="26.7,14.9 27.9,18 29.1,21.1 30.3,24.1 31.6,27.1 32.8,29.9 34,32.8 35.2,35.5 36.4,38.3 37.6,40.9 38.8,43.5 40,46.1 41.2,48.5 42.4,51 43.6,53.3 44.9,55.6 46.1,57.9 47.3,60.1 48.5,62.2 49.7,64.3 50.9,66.3 52.1,68.2 53.3,70.1 54.5,72 55.7,73.7 56.9,75.5 58.2,77.1 59.4,78.7 60.6,80.3 61.8,81.8 63,83.2 64.2,84.6 65.4,85.9 66.6,87.1 67.8,88.3 69,89.5 70.2,90.5 71.4,91.6 72.7,92.5 73.9,93.4 75.1,94.3 76.3,95.1 77.5,95.8 78.7,96.5 79.9,97.1 81.1,97.6 82.3,98.1 83.5,98.6 84.7,98.9 86,99.3 87.2,99.5 88.4,99.7 89.6,99.9 90.8,100 92,100 93.2,100 94.4,99.9 95.6,99.7 96.8,99.5 98,99.3 99.3,98.9 100.5,98.6 101.7,98.1 102.9,97.6 104.1,97.1 105.3,96.5 106.5,95.8 107.7,95.1 108.9,94.3 110.1,93.4 111.3,92.5 112.6,91.6 113.8,90.5 115,89.5 116.2,88.3 117.4,87.1 118.6,85.9 119.8,84.6 121,83.2 122.2,81.8 123.4,80.3 124.6,78.7 125.8,77.1 127.1,75.5 128.3,73.7 129.5,72 130.7,70.1 131.9,68.2 133.1,66.3 134.3,64.3 135.5,62.2 136.7,60.1 137.9,57.9 139.1,55.6 140.4,53.3 141.6,51 142.8,48.5 144,46.1 145.2,43.5 146.4,40.9 147.6,38.3 148.8,35.5 150,32.8 151.2,29.9 152.4,27.1 153.7,24.1 154.9,21.1 156.1,18 157.3,14.9" fill="none" stroke="#2563c9" stroke-width="2.2"/><line x1="17.6" y1="54" x2="166.4" y2="54" stroke="#c8324a" stroke-width="2"/><line x1="44" y1="54" x2="44" y2="100" stroke="#1f2530" stroke-width="1.3" stroke-dasharray="5 4"/><line x1="140" y1="54" x2="140" y2="100" stroke="#1f2530" stroke-width="1.3" stroke-dasharray="5 4"/><circle cx="44" cy="54" r="3.4" fill="#1f2530"/><circle cx="140" cy="54" r="3.4" fill="#1f2530"/><text x="170.4" y="59" font-size="16" fill="#c8324a"><tspan font-style="italic">y</tspan> = <tspan font-style="italic">a</tspan></text><text x="44" y="118" font-size="16" text-anchor="middle" fill="#1f2530">−√<tspan font-style="italic">a</tspan></text><text x="140" y="118" font-size="16" text-anchor="middle" fill="#1f2530">√<tspan font-style="italic">a</tspan></text></svg>
:::
:::

::: sampunkt "Enkla tredjegradsekvationer"
- $x^3 = a$ har lösningen $x = \sqrt[3]{a}$, för **alla** $a$.
- Bara **en** lösning, och den kan mycket väl vara negativ:
  $x^3 = -27$ ger $x = -3$.
:::

::: sampunkt "Så löser du"
1. Få variabeltermen **ensam** i ena ledet.
2. Dividera bort koefficienten.
3. Dra roten. Jämn exponent ger $\pm$, udda ger inte det.
:::

::: sampunkt "Sidan ur arean eller volymen"
- Kvadratens sida ur arean: $s = \sqrt{A}$.
- Kubens sida ur volymen: $s = \sqrt[3]{V}$.
- Här väljs bara den **positiva** lösningen, eftersom en sida inte kan
  vara negativ.
:::
:::
