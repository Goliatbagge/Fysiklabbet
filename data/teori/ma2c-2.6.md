---
id: ma2c-2.6
title: Antal lösningar till en andragradsekvation
course: Matematik nivå 2c
chapter: Algebra och andragradsekvationer
chapterNumber: 2
section: '2.6'
---

# Antal lösningar till en andragradsekvation

*pq*-formeln säger att ekvationen $x^2 + px + q = 0$ har lösningarna

$$
x = -\frac{p}{2} \pm \sqrt{\left(\frac{p}{2}\right)^2 - q}
$$

Uttrycket under rottecknet, $\left(\dfrac{p}{2}\right)^2 - q$, kallas
**diskriminant**. Genom att undersöka diskriminantens tecken kan vi
avgöra hur många lösningar ekvationen har.

::: härledning "Undersökning — Diskriminantens tecken"
**Positiv diskriminant.** Ekvationen $x^2 + 6x - 7 = 0$ har lösningarna

$$
x = -3 \pm \sqrt{3^2 + 7} = -3 \pm \sqrt{16}
$$

Vi har en **positiv diskriminant** (16) och vi får **två lösningar**
($x = -3 \pm 4$).

**Diskriminanten 0.** Ekvationen $x^2 + 6x + 9 = 0$ har lösningarna

$$
x = -3 \pm \sqrt{3^2 - 9} = -3 \pm \sqrt{0}
$$

Vi har **diskriminanten 0** och vi får **en lösning** ($x = -3$).

**Negativ diskriminant.** Ekvationen $x^2 + 6x + 18 = 0$ har
lösningarna

$$
x = -3 \pm \sqrt{3^2 - 18} = -3 \pm \sqrt{-9}
$$

Vi har en **negativ diskriminant** (−9) och ekvationen **saknar
lösningar** eftersom vi inte kan ta kvadratroten ur ett negativt tal
(inget tal multiplicerat med sig själv blir −9).
:::

Vi sammanfattar undersökningen:

| Om diskriminanten är … | … har ekvationen … |
| --- | --- |
| positiv | två lösningar |
| noll | en lösning |
| negativ | noll lösningar |

::: exempel "Exempel 1 — Ange antalet lösningar (Grund)"
hjälpmedel: utan
**Ange antalet lösningar till<br>a)&nbsp;$x^2 + 12x - 13 = 0$&emsp;&emsp;b)&nbsp;$x^2 + 5x + 8 = 0$**

::: handskrift
typ: diskriminanten
:::

::: textlosning
**a)** *pq*-formeln ger

$$
x = -6 \pm \sqrt{6^2 + 13} = -6 \pm \sqrt{36 + 13} = -6 \pm \sqrt{49}
$$

Diskriminanten (talet under rottecknet) är **positiv** (49). Alltså har
ekvationen **två lösningar**.

**Svar:** 2

**b)** *pq*-formeln ger

$$
x = -2{,}5 \pm \sqrt{2{,}5^2 - 8} = -2{,}5 \pm \sqrt{6{,}25 - 8} = -2{,}5 \pm \sqrt{-1{,}75}
$$

Diskriminanten är **negativ**. Alltså **saknar** ekvationen lösningar.

**Svar:** 0
:::
:::

::: exempel "Exempel 2 — Dubbelrot (Mellan)"
hjälpmedel: utan
**För vilka värden på $a$ gäller att ekvationen $x^2 - 8x + a = 0$ har
en enda lösning (en så kallad dubbelrot)?**

::: handskrift
typ: dubbelrot
:::

::: textlosning
För att ekvationen ska ha en enda lösning ska diskriminanten vara lika
med 0. Vi påbörjar en lösning med *pq*-formeln:

$$
x = 4 \pm \sqrt{4^2 - a}
$$

Vi sätter nu diskriminanten lika med 0 och löser ekvationen:

$$
4^2 - a = 0
$$

$$
16 - a = 0
$$

$$
16 = a
$$

Vi får alltså en enda lösning när $a = 16$.

**Svar:** $a = 16$
:::
:::

::: sammanfattning "Sammanfattning"

::: sampunkt "Diskriminanten"
- Uttrycket **under rottecknet** i *pq*-formeln:
  $\left(\dfrac{p}{2}\right)^{2} - q$.
- I *abc*-formeln är det $b^2 - 4ac$.
- Dess **tecken** avgör hur många lösningar ekvationen har.
:::

::: sampunkt "De tre fallen"
- **Positiv** diskriminant: **två** lösningar.
- **Noll**: **en** lösning, en så kallad **dubbelrot**.
- **Negativ**: **noll** lösningar, eftersom man inte kan dra roten ur ett
  negativt tal.
:::

::: sampunkt "Så gör du"
- Börja lösningen med *pq*-formeln, men räkna bara ut **talet under
  roten**.
- Titta på tecknet. Du behöver inte räkna färdigt.
:::

::: sampunkt "Sökt värde för en dubbelrot"
- Sätt **diskriminanten lika med 0** och lös ut den okända konstanten.
- $x^2 - 8x + a = 0$ ger $4^2 - a = 0$, alltså $a = 16$.
:::

::: sampunkt "Kopplingen till grafen"
- Diskriminanten säger hur många gånger parabeln **skär $x$-axeln**: två,
  en eller ingen.

::: figur
<svg viewBox="0 0 344 94" width="503" height="137" xmlns="http://www.w3.org/2000/svg" role="img" font-family="Poppins, system-ui, sans-serif" aria-label="Tre parabler. Positiv diskriminant: parabeln skar x-axeln tva ganger. Diskriminanten noll: parabeln nuddar x-axeln en gang. Negativ diskriminant: parabeln skar inte x-axeln."><line x1="6" y1="46" x2="100" y2="46" stroke="#1f2530" stroke-width="1.4"/><polygon points="106,46 98,42.4 98,49.6" fill="#1f2530" stroke="#1f2530" stroke-width="0.8" stroke-linejoin="round"/><polyline points="18,30 19.3,32.1 20.5,34.1 21.8,36.1 23.1,38 24.3,39.8 25.6,41.5 26.9,43.2 28.1,44.8 29.4,46.3 30.7,47.8 31.9,49.2 33.2,50.5 34.5,51.7 35.7,52.9 37,54 38.3,55 39.5,56 40.8,56.9 42.1,57.7 43.3,58.4 44.6,59.1 45.9,59.7 47.1,60.3 48.4,60.7 49.7,61.1 50.9,61.4 52.2,61.7 53.5,61.9 54.7,62 56,62 57.3,62 58.5,61.9 59.8,61.7 61.1,61.4 62.3,61.1 63.6,60.7 64.9,60.3 66.1,59.7 67.4,59.1 68.7,58.4 69.9,57.7 71.2,56.9 72.5,56 73.7,55 75,54 76.3,52.9 77.5,51.7 78.8,50.5 80.1,49.2 81.3,47.8 82.6,46.3 83.9,44.8 85.1,43.2 86.4,41.5 87.7,39.8 88.9,38 90.2,36.1 91.5,34.1 92.7,32.1 94,30" fill="none" stroke="#2563c9" stroke-width="2" stroke-linejoin="round"/><circle cx="29.1" cy="46" r="3.4" fill="#c0392b"/><circle cx="82.9" cy="46" r="3.4" fill="#c0392b"/><text x="56" y="86" font-size="13" text-anchor="middle" fill="#1f2530">Positiv</text><line x1="122" y1="46" x2="216" y2="46" stroke="#1f2530" stroke-width="1.4"/><polygon points="222,46 214,42.4 214,49.6" fill="#1f2530" stroke="#1f2530" stroke-width="0.8" stroke-linejoin="round"/><polyline points="134,14 135.3,16.1 136.5,18.1 137.8,20.1 139.1,22 140.3,23.8 141.6,25.5 142.9,27.2 144.1,28.8 145.4,30.3 146.7,31.8 147.9,33.2 149.2,34.5 150.5,35.7 151.7,36.9 153,38 154.3,39 155.5,40 156.8,40.9 158.1,41.7 159.3,42.4 160.6,43.1 161.9,43.7 163.1,44.3 164.4,44.7 165.7,45.1 166.9,45.4 168.2,45.7 169.5,45.9 170.7,46 172,46 173.3,46 174.5,45.9 175.8,45.7 177.1,45.4 178.3,45.1 179.6,44.7 180.9,44.3 182.1,43.7 183.4,43.1 184.7,42.4 185.9,41.7 187.2,40.9 188.5,40 189.7,39 191,38 192.3,36.9 193.5,35.7 194.8,34.5 196.1,33.2 197.3,31.8 198.6,30.3 199.9,28.8 201.1,27.2 202.4,25.5 203.7,23.8 204.9,22 206.2,20.1 207.5,18.1 208.7,16.1 210,14" fill="none" stroke="#2563c9" stroke-width="2" stroke-linejoin="round"/><circle cx="172" cy="46" r="3.4" fill="#c0392b"/><text x="172" y="86" font-size="13" text-anchor="middle" fill="#1f2530">Noll</text><line x1="238" y1="46" x2="332" y2="46" stroke="#1f2530" stroke-width="1.4"/><polygon points="338,46 330,42.4 330,49.6" fill="#1f2530" stroke="#1f2530" stroke-width="0.8" stroke-linejoin="round"/><polyline points="250,2 251.3,4.1 252.5,6.1 253.8,8.1 255.1,10 256.3,11.8 257.6,13.5 258.9,15.2 260.1,16.8 261.4,18.3 262.7,19.8 263.9,21.2 265.2,22.5 266.5,23.7 267.7,24.9 269,26 270.3,27 271.5,28 272.8,28.9 274.1,29.7 275.3,30.4 276.6,31.1 277.9,31.7 279.1,32.3 280.4,32.7 281.7,33.1 282.9,33.4 284.2,33.7 285.5,33.9 286.7,34 288,34 289.3,34 290.5,33.9 291.8,33.7 293.1,33.4 294.3,33.1 295.6,32.7 296.9,32.3 298.1,31.7 299.4,31.1 300.7,30.4 301.9,29.7 303.2,28.9 304.5,28 305.7,27 307,26 308.3,24.9 309.5,23.7 310.8,22.5 312.1,21.2 313.3,19.8 314.6,18.3 315.9,16.8 317.1,15.2 318.4,13.5 319.7,11.8 320.9,10 322.2,8.1 323.5,6.1 324.7,4.1 326,2" fill="none" stroke="#2563c9" stroke-width="2" stroke-linejoin="round"/><text x="288" y="86" font-size="13" text-anchor="middle" fill="#1f2530">Negativ</text></svg>
:::
:::
:::
