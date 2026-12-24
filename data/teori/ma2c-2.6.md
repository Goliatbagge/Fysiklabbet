---
id: ma2c-2.6
title: Antal lösningar till en andragradsekvation
course: Matematik nivå 2c
chapter: Algebra och andragradsekvationer
chapterNumber: 2
section: '2.6'
---

# Antal lösningar till en andragradsekvation

En andragradsekvation kan ha två lösningar, en lösning eller ingen reell
lösning alls. Vi kan ta reda på vilket utan att lösa ekvationen helt.
*pq*-formeln säger att $x^2 + px + q = 0$ har lösningarna

$$
x = -\frac{p}{2} \pm \sqrt{\left(\frac{p}{2}\right)^2 - q}
$$

Uttrycket under rottecknet, $\left(\dfrac{p}{2}\right)^2 - q$, kallas
**diskriminant**. Om diskriminanten är positiv, 0 eller negativ avgör hur
många lösningar ekvationen har.

## Tre fall

**Positiv diskriminant.** För ekvationen $x^2 - 2x - 3 = 0$ ger
*pq*-formeln

$$
x = 1 \pm \sqrt{1^2 + 3} = 1 \pm \sqrt{4} = 1 \pm 2
$$

Diskriminanten är 4. Minus och plus ger olika tal, så ekvationen har **två
lösningar**, $x_1 = -1$ och $x_2 = 3$.

**Diskriminanten är 0.** För ekvationen $x^2 - 2x + 1 = 0$ ger
*pq*-formeln

$$
x = 1 \pm \sqrt{1^2 - 1} = 1 \pm \sqrt{0} = 1 \pm 0
$$

Minus och plus ger samma tal, så ekvationen har **en lösning**, $x = 1$.
Den kallas en **dubbelrot**.

**Negativ diskriminant.** För ekvationen $x^2 - 2x + 5 = 0$ ger
*pq*-formeln

$$
x = 1 \pm \sqrt{1^2 - 5} = 1 \pm \sqrt{-4}
$$

Diskriminanten är $-4$. Ett reellt tal i kvadrat är aldrig negativt, så
inget reellt tal kan vara roten ur $-4$. Ekvationen **saknar reella
lösningar**. Ofta säger man bara att den saknar lösningar.

Vi sammanfattar de tre fallen:

| Diskriminanten är | Ekvationen har |
| --- | --- |
| positiv | två lösningar |
| 0 | en lösning (dubbelrot) |
| negativ | inga reella lösningar |

## Antalet lösningar syns i grafen

På $x$-axeln är $y = 0$. Lösningarna till $x^2 + px + q = 0$ är därför
$x$-koordinaterna för de punkter där grafen till $y = x^2 + px + q$ möter
$x$-axeln. Figuren visar graferna till de tre ekvationerna ovan.

::: figur
<svg class="dia-bred" viewBox="0 0 534 222" width="664" height="276" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="Tre parabler med samma form på olika höjd. Den första skär x-axeln i minus 1 och 3, den andra nuddar x-axeln i 1 och den tredje ligger helt ovanför x-axeln."><line x1="5.4" y1="102" x2="156.9" y2="102" stroke="#1f2530" stroke-width="1.4"/><polygon points="162.9,102 154.9,98.4 154.9,105.6" fill="#1f2530"/><line x1="60" y1="145.2" x2="60" y2="17.4" stroke="#1f2530" stroke-width="1.4"/><polygon points="60,11.4 56.4,19.4 63.6,19.4" fill="#1f2530"/><text x="162.9" y="94" font-size="14" text-anchor="end" fill="#1f2530" font-style="italic">x</text><text x="68" y="18.4" font-size="14" fill="#1f2530" font-style="italic">y</text><polyline points="5.3,17.4 7.8,25.4 10.3,33.2 12.9,40.6 15.4,47.8 17.9,54.7 20.4,61.4 23,67.8 25.5,73.9 28,79.7 30.5,85.3 33,90.6 35.6,95.6 38.1,100.4 40.6,104.8 43.1,109.1 45.7,113 48.2,116.7 50.7,120 53.2,123.2 55.8,126 58.3,128.6 60.8,130.9 63.3,132.9 65.9,134.7 68.4,136.2 70.9,137.4 73.4,138.4 76,139.1 78.5,139.5 81,139.6 83.5,139.5 86,139.1 88.6,138.4 91.1,137.4 93.6,136.2 96.1,134.7 98.7,132.9 101.2,130.9 103.7,128.6 106.2,126 108.8,123.2 111.3,120 113.8,116.7 116.3,113 118.9,109.1 121.4,104.8 123.9,100.4 126.4,95.6 129,90.6 131.5,85.3 134,79.7 136.5,73.9 139,67.8 141.6,61.4 144.1,54.7 146.6,47.8 149.1,40.6 151.7,33.2 154.2,25.4 156.7,17.4" fill="none" stroke="#2563c9" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"/><circle cx="39" cy="102" r="3.6" fill="#c0392b"/><text x="32" y="119" font-size="14" text-anchor="end" fill="#c0392b">−1</text><circle cx="123" cy="102" r="3.6" fill="#c0392b"/><text x="130" y="119" font-size="14" text-anchor="start" fill="#c0392b">3</text><text x="81" y="170" font-size="14" text-anchor="middle" fill="#1f2530"><tspan font-style="italic">y</tspan> = <tspan font-style="italic">x</tspan><tspan font-size="9.5" dy="-5">2</tspan><tspan dy="5"> − 2</tspan><tspan font-style="italic">x</tspan> − 3</text><text x="81" y="190.3" font-size="14" text-anchor="middle" fill="#1f2530">Diskriminant 4</text><text x="81" y="210.6" font-size="14" text-anchor="middle" fill="#1f2530" font-weight="600">två lösningar</text><line x1="183.4" y1="102" x2="334.9" y2="102" stroke="#1f2530" stroke-width="1.4"/><polygon points="340.9,102 332.9,98.4 332.9,105.6" fill="#1f2530"/><line x1="238" y1="145.2" x2="238" y2="17.4" stroke="#1f2530" stroke-width="1.4"/><polygon points="238,11.4 234.4,19.4 241.6,19.4" fill="#1f2530"/><text x="340.9" y="94" font-size="14" text-anchor="end" fill="#1f2530" font-style="italic">x</text><text x="246" y="18.4" font-size="14" fill="#1f2530" font-style="italic">y</text><polyline points="196,17.4 198.1,22.9 200.2,28.3 202.3,33.5 204.4,38.5 206.5,43.3 208.6,47.9 210.7,52.3 212.8,56.5 214.9,60.5 217,64.4 219.1,68.1 221.2,71.5 223.3,74.8 225.4,77.9 227.5,80.9 229.6,83.6 231.7,86.1 233.8,88.5 235.9,90.6 238,92.6 240.1,94.4 242.2,96 244.3,97.4 246.4,98.6 248.5,99.7 250.6,100.5 252.7,101.2 254.8,101.6 256.9,101.9 259,102 261.1,101.9 263.2,101.6 265.3,101.2 267.4,100.5 269.5,99.7 271.6,98.6 273.7,97.4 275.8,96 277.9,94.4 280,92.6 282.1,90.6 284.2,88.5 286.3,86.1 288.4,83.6 290.5,80.9 292.6,77.9 294.7,74.8 296.8,71.5 298.9,68.1 301,64.4 303.1,60.5 305.2,56.5 307.3,52.3 309.4,47.9 311.5,43.3 313.6,38.5 315.7,33.5 317.8,28.3 319.9,22.9 322,17.4" fill="none" stroke="#2563c9" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"/><circle cx="259" cy="102" r="3.6" fill="#c0392b"/><text x="259" y="122" font-size="14" text-anchor="middle" fill="#c0392b">1</text><text x="259" y="170" font-size="14" text-anchor="middle" fill="#1f2530"><tspan font-style="italic">y</tspan> = <tspan font-style="italic">x</tspan><tspan font-size="9.5" dy="-5">2</tspan><tspan dy="5"> − 2</tspan><tspan font-style="italic">x</tspan> + 1</text><text x="259" y="190.3" font-size="14" text-anchor="middle" fill="#1f2530">Diskriminant 0</text><text x="259" y="210.6" font-size="14" text-anchor="middle" fill="#1f2530" font-weight="600">en lösning</text><line x1="361.4" y1="102" x2="512.9" y2="102" stroke="#1f2530" stroke-width="1.4"/><polygon points="518.9,102 510.9,98.4 510.9,105.6" fill="#1f2530"/><line x1="416" y1="145.2" x2="416" y2="17.4" stroke="#1f2530" stroke-width="1.4"/><polygon points="416,11.4 412.4,19.4 419.6,19.4" fill="#1f2530"/><text x="518.9" y="94" font-size="14" text-anchor="end" fill="#1f2530" font-style="italic">x</text><text x="424" y="18.4" font-size="14" fill="#1f2530" font-style="italic">y</text><polyline points="390,17.4 391.6,20.5 393.2,23.5 394.7,26.3 396.3,29.1 397.9,31.8 399.4,34.3 401,36.8 402.6,39.1 404.1,41.4 405.7,43.5 407.3,45.5 408.8,47.5 410.4,49.3 412,51 413.5,52.7 415.1,54.2 416.7,55.6 418.2,56.9 419.8,58.1 421.3,59.2 422.9,60.2 424.5,61.1 426,61.8 427.6,62.5 429.2,63.1 430.7,63.6 432.3,63.9 433.9,64.2 435.4,64.3 437,64.4 438.6,64.3 440.1,64.2 441.7,63.9 443.3,63.6 444.8,63.1 446.4,62.5 448,61.8 449.5,61.1 451.1,60.2 452.7,59.2 454.2,58.1 455.8,56.9 457.3,55.6 458.9,54.2 460.5,52.7 462,51 463.6,49.3 465.2,47.5 466.7,45.5 468.3,43.5 469.9,41.4 471.4,39.1 473,36.8 474.6,34.3 476.1,31.8 477.7,29.1 479.3,26.3 480.8,23.5 482.4,20.5 484,17.4" fill="none" stroke="#2563c9" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"/><text x="437" y="170" font-size="14" text-anchor="middle" fill="#1f2530"><tspan font-style="italic">y</tspan> = <tspan font-style="italic">x</tspan><tspan font-size="9.5" dy="-5">2</tspan><tspan dy="5"> − 2</tspan><tspan font-style="italic">x</tspan> + 5</text><text x="437" y="190.3" font-size="14" text-anchor="middle" fill="#1f2530">Diskriminant −4</text><text x="437" y="210.6" font-size="14" text-anchor="middle" fill="#1f2530" font-weight="600">inga reella lösningar</text></svg><svg class="dia-smal" viewBox="0 0 210 660" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="Tre parabler med samma form på olika höjd. Den första skär x-axeln i minus 1 och 3, den andra nuddar x-axeln i 1 och den tredje ligger helt ovanför x-axeln." style="max-width:400px;width:100%;height:auto;display:none"><line x1="13.6" y1="104" x2="187" y2="104" stroke="#1f2530" stroke-width="1.4"/><polygon points="193,104 185,100.4 185,107.6" fill="#1f2530"/><line x1="78" y1="147.2" x2="78" y2="19.4" stroke="#1f2530" stroke-width="1.4"/><polygon points="78,13.4 74.4,21.4 81.6,21.4" fill="#1f2530"/><text x="193" y="96" font-size="14" text-anchor="end" fill="#1f2530" font-style="italic">x</text><text x="86" y="20.4" font-size="14" fill="#1f2530" font-style="italic">y</text><polyline points="18.1,19.4 20.8,27.4 23.6,35.2 26.4,42.6 29.1,49.8 31.9,56.7 34.7,63.4 37.4,69.8 40.2,75.9 43,81.7 45.7,87.3 48.5,92.6 51.2,97.6 54,102.4 56.8,106.8 59.5,111.1 62.3,115 65.1,118.7 67.8,122 70.6,125.2 73.4,128 76.1,130.6 78.9,132.9 81.7,134.9 84.4,136.7 87.2,138.2 89.9,139.4 92.7,140.4 95.5,141.1 98.2,141.5 101,141.6 103.8,141.5 106.5,141.1 109.3,140.4 112.1,139.4 114.8,138.2 117.6,136.7 120.3,134.9 123.1,132.9 125.9,130.6 128.6,128 131.4,125.2 134.2,122 136.9,118.7 139.7,115 142.5,111.1 145.2,106.8 148,102.4 150.8,97.6 153.5,92.6 156.3,87.3 159,81.7 161.8,75.9 164.6,69.8 167.3,63.4 170.1,56.7 172.9,49.8 175.6,42.6 178.4,35.2 181.2,27.4 183.9,19.4" fill="none" stroke="#2563c9" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"/><circle cx="55" cy="104" r="3.6" fill="#c0392b"/><text x="48" y="121" font-size="14" text-anchor="end" fill="#c0392b">−1</text><circle cx="147" cy="104" r="3.6" fill="#c0392b"/><text x="154" y="121" font-size="14" text-anchor="start" fill="#c0392b">3</text><text x="101" y="172" font-size="14" text-anchor="middle" fill="#1f2530"><tspan font-style="italic">y</tspan> = <tspan font-style="italic">x</tspan><tspan font-size="9.5" dy="-5">2</tspan><tspan dy="5"> − 2</tspan><tspan font-style="italic">x</tspan> − 3</text><text x="101" y="192.3" font-size="14" text-anchor="middle" fill="#1f2530">Diskriminant 4</text><text x="101" y="212.6" font-size="14" text-anchor="middle" fill="#1f2530" font-weight="600">två lösningar</text><line x1="13.6" y1="324" x2="187" y2="324" stroke="#1f2530" stroke-width="1.4"/><polygon points="193,324 185,320.4 185,327.6" fill="#1f2530"/><line x1="78" y1="367.2" x2="78" y2="239.4" stroke="#1f2530" stroke-width="1.4"/><polygon points="78,233.4 74.4,241.4 81.6,241.4" fill="#1f2530"/><text x="193" y="316" font-size="14" text-anchor="end" fill="#1f2530" font-style="italic">x</text><text x="86" y="240.4" font-size="14" fill="#1f2530" font-style="italic">y</text><polyline points="32,239.4 34.3,244.9 36.6,250.3 38.9,255.5 41.2,260.5 43.5,265.3 45.8,269.9 48.1,274.3 50.4,278.5 52.7,282.5 55,286.4 57.3,290.1 59.6,293.5 61.9,296.8 64.2,299.9 66.5,302.9 68.8,305.6 71.1,308.1 73.4,310.5 75.7,312.6 78,314.6 80.3,316.4 82.6,318 84.9,319.4 87.2,320.6 89.5,321.7 91.8,322.5 94.1,323.2 96.4,323.6 98.7,323.9 101,324 103.3,323.9 105.6,323.6 107.9,323.2 110.2,322.5 112.5,321.7 114.8,320.6 117.1,319.4 119.4,318 121.7,316.4 124,314.6 126.3,312.6 128.6,310.5 130.9,308.1 133.2,305.6 135.5,302.9 137.8,299.9 140.1,296.8 142.4,293.5 144.7,290.1 147,286.4 149.3,282.5 151.6,278.5 153.9,274.3 156.2,269.9 158.5,265.3 160.8,260.5 163.1,255.5 165.4,250.3 167.7,244.9 170,239.4" fill="none" stroke="#2563c9" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"/><circle cx="101" cy="324" r="3.6" fill="#c0392b"/><text x="101" y="344" font-size="14" text-anchor="middle" fill="#c0392b">1</text><text x="101" y="392" font-size="14" text-anchor="middle" fill="#1f2530"><tspan font-style="italic">y</tspan> = <tspan font-style="italic">x</tspan><tspan font-size="9.5" dy="-5">2</tspan><tspan dy="5"> − 2</tspan><tspan font-style="italic">x</tspan> + 1</text><text x="101" y="412.3" font-size="14" text-anchor="middle" fill="#1f2530">Diskriminant 0</text><text x="101" y="432.6" font-size="14" text-anchor="middle" fill="#1f2530" font-weight="600">en lösning</text><line x1="13.6" y1="544" x2="187" y2="544" stroke="#1f2530" stroke-width="1.4"/><polygon points="193,544 185,540.4 185,547.6" fill="#1f2530"/><line x1="78" y1="587.2" x2="78" y2="459.4" stroke="#1f2530" stroke-width="1.4"/><polygon points="78,453.4 74.4,461.4 81.6,461.4" fill="#1f2530"/><text x="193" y="536" font-size="14" text-anchor="end" fill="#1f2530" font-style="italic">x</text><text x="86" y="460.4" font-size="14" fill="#1f2530" font-style="italic">y</text><polyline points="49.6,459.4 51.3,462.5 53,465.5 54.7,468.3 56.4,471.1 58.1,473.8 59.9,476.3 61.6,478.8 63.3,481.1 65,483.4 66.7,485.5 68.4,487.5 70.1,489.5 71.9,491.3 73.6,493 75.3,494.7 77,496.2 78.7,497.6 80.4,498.9 82.1,500.1 83.9,501.2 85.6,502.2 87.3,503.1 89,503.8 90.7,504.5 92.4,505.1 94.1,505.6 95.9,505.9 97.6,506.2 99.3,506.3 101,506.4 102.7,506.3 104.4,506.2 106.1,505.9 107.9,505.6 109.6,505.1 111.3,504.5 113,503.8 114.7,503.1 116.4,502.2 118.1,501.2 119.9,500.1 121.6,498.9 123.3,497.6 125,496.2 126.7,494.7 128.4,493 130.1,491.3 131.9,489.5 133.6,487.5 135.3,485.5 137,483.4 138.7,481.1 140.4,478.8 142.1,476.3 143.9,473.8 145.6,471.1 147.3,468.3 149,465.5 150.7,462.5 152.4,459.4" fill="none" stroke="#2563c9" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"/><text x="101" y="612" font-size="14" text-anchor="middle" fill="#1f2530"><tspan font-style="italic">y</tspan> = <tspan font-style="italic">x</tspan><tspan font-size="9.5" dy="-5">2</tspan><tspan dy="5"> − 2</tspan><tspan font-style="italic">x</tspan> + 5</text><text x="101" y="632.3" font-size="14" text-anchor="middle" fill="#1f2530">Diskriminant −4</text><text x="101" y="652.6" font-size="14" text-anchor="middle" fill="#1f2530" font-weight="600">inga reella lösningar</text></svg>
:::

I *abc*-formeln står $b^2 - 4ac$ under rottecknet. Även det uttrycket kallas
diskriminant, och de tre fallen är desamma.

::: exempel "Exempel 1 — Ange antalet lösningar (Grund)"
hjälpmedel: utan
**Hur många reella lösningar har ekvationen?<br>a)&nbsp;$x^2 + 12x - 13 = 0$&emsp;&emsp;b)&nbsp;$x^2 + 5x + 8 = 0$**

::: handskrift
typ: diskriminanten
:::

::: textlosning
**a)** *pq*-formeln ger

$$
x = -6 \pm \sqrt{6^2 + 13}
$$

$$
x = -6 \pm \sqrt{36 + 13}
$$

$$
x = -6 \pm \sqrt{49}
$$

Diskriminanten är 49. Den är **positiv**, så minus och plus ger olika tal.

**Svar:** Två lösningar

**b)** *pq*-formeln ger

$$
x = -2{,}5 \pm \sqrt{2{,}5^2 - 8}
$$

$$
x = -2{,}5 \pm \sqrt{6{,}25 - 8}
$$

$$
x = -2{,}5 \pm \sqrt{-1{,}75}
$$

Diskriminanten är $-1{,}75$. Den är **negativ**, så roten är inget reellt
tal.

**Svar:** Inga reella lösningar
:::
:::

::: exempel "Exempel 2 — Bestäm en konstant (Mellan)"
hjälpmedel: utan
**I ekvationen $x^2 - 8x + a = 0$ är $a$ en konstant.<br>a) För vilket värde på $a$ har ekvationen exakt en lösning?<br>b) För vilka värden på $a$ saknar ekvationen reella lösningar?**

::: handskrift
typ: dubbelrot
:::

::: textlosning
Antalet lösningar beror på diskriminanten. *pq*-formeln ger

$$
x = 4 \pm \sqrt{4^2 - a}
$$

$$
x = 4 \pm \sqrt{16 - a}
$$

Diskriminanten är alltså $16 - a$.

**a)** Ekvationen har exakt en lösning när diskriminanten är 0:

$$
16 - a = 0
$$

Vi adderar $a$ till båda led:

$$
16 - a + a = 0 + a
$$

$$
16 = a
$$

**Svar:** $a = 16$

**b)** Ekvationen saknar reella lösningar när diskriminanten är negativ:

$$
16 - a < 0
$$

Vi adderar $a$ till båda led:

$$
16 - a + a < 0 + a
$$

$$
16 < a
$$

Att 16 är mindre än $a$ är samma sak som att $a$ är större än 16.

**Svar:** $a > 16$
:::
:::

::: sammanfattning "Sammanfattning"

::: sampunkt "Diskriminanten"
- Uttrycket **under rottecknet** i *pq*-formeln:
  $\left(\dfrac{p}{2}\right)^{2} - q$.
- I *abc*-formeln: $b^2 - 4ac$.
:::

::: sampunkt "Tre fall"
- **Positiv:** två lösningar.
- **0:** en lösning, en **dubbelrot**.
- **Negativ:** inga reella lösningar.
:::

::: sampunkt "Bestäm en konstant"
- $x^2 - 8x + a = 0$ har diskriminanten $16 - a$.
- **En lösning:** $16 - a = 0$, alltså $a = 16$.
- **Inga reella lösningar:** $16 - a < 0$, alltså $a > 16$.
:::

::: sampunkt "Diskriminanten och grafen"
- Antalet lösningar är antalet punkter där parabeln möter $x$-axeln.

::: figur
<svg class="dia-bred" style="--sam-fig-h: 9em" viewBox="0 0 344 94" width="503" height="137" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="Positiv diskriminant: parabeln skär x-axeln två gånger. Diskriminanten noll: parabeln nuddar x-axeln en gång. Negativ diskriminant: parabeln skär inte x-axeln."><line x1="8.2" y1="46" x2="95.8" y2="46" stroke="#1f2530" stroke-width="1.4"/><polygon points="101.8,46 93.8,42.4 93.8,49.6" fill="#1f2530"/><polyline points="11.1,9 12.6,12.7 14,16.3 15.5,19.8 17,23.2 18.4,26.4 19.9,29.5 21.3,32.5 22.8,35.3 24.3,38.1 25.7,40.7 27.2,43.1 28.7,45.5 30.1,47.7 31.6,49.8 33.1,51.8 34.5,53.6 36,55.3 37.4,56.9 38.9,58.3 40.4,59.7 41.8,60.9 43.3,61.9 44.8,62.9 46.2,63.7 47.7,64.4 49.1,65 50.6,65.4 52.1,65.7 53.5,65.9 55,66 56.5,65.9 57.9,65.7 59.4,65.4 60.9,65 62.3,64.4 63.8,63.7 65.2,62.9 66.7,61.9 68.2,60.9 69.6,59.7 71.1,58.3 72.6,56.9 74,55.3 75.5,53.6 76.9,51.8 78.4,49.8 79.9,47.7 81.3,45.5 82.8,43.1 84.3,40.7 85.7,38.1 87.2,35.3 88.7,32.5 90.1,29.5 91.6,26.4 93,23.2 94.5,19.8 96,16.3 97.4,12.7 98.9,9" fill="none" stroke="#2563c9" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"/><circle cx="29" cy="46" r="3.6" fill="#c0392b"/><circle cx="81" cy="46" r="3.6" fill="#c0392b"/><text x="55" y="86" font-size="13" text-anchor="middle" fill="#1f2530">Positiv</text><line x1="124.2" y1="46" x2="211.8" y2="46" stroke="#1f2530" stroke-width="1.4"/><polygon points="217.8,46 209.8,42.4 209.8,49.6" fill="#1f2530"/><polyline points="135.6,9 136.8,11.4 138,13.8 139.2,16 140.4,18.2 141.5,20.3 142.7,22.3 143.9,24.3 145.1,26.1 146.2,27.9 147.4,29.6 148.6,31.2 149.8,32.7 151,34.1 152.1,35.5 153.3,36.8 154.5,37.9 155.7,39.1 156.9,40.1 158,41 159.2,41.9 160.4,42.7 161.6,43.4 162.7,44 163.9,44.5 165.1,45 166.3,45.3 167.5,45.6 168.6,45.8 169.8,46 171,46 172.2,46 173.4,45.8 174.5,45.6 175.7,45.3 176.9,45 178.1,44.5 179.3,44 180.4,43.4 181.6,42.7 182.8,41.9 184,41 185.1,40.1 186.3,39.1 187.5,37.9 188.7,36.8 189.9,35.5 191,34.1 192.2,32.7 193.4,31.2 194.6,29.6 195.8,27.9 196.9,26.1 198.1,24.3 199.3,22.3 200.5,20.3 201.6,18.2 202.8,16 204,13.8 205.2,11.4 206.4,9" fill="none" stroke="#2563c9" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"/><circle cx="171" cy="46" r="3.6" fill="#c0392b"/><text x="171" y="86" font-size="13" text-anchor="middle" fill="#1f2530">Noll</text><line x1="240.2" y1="46" x2="327.8" y2="46" stroke="#1f2530" stroke-width="1.4"/><polygon points="333.8,46 325.8,42.4 325.8,49.6" fill="#1f2530"/><polyline points="263,9 263.8,10.1 264.6,11.2 265.4,12.2 266.2,13.2 267,14.2 267.8,15.1 268.6,16 269.4,16.9 270.2,17.7 271,18.4 271.8,19.2 272.6,19.9 273.4,20.5 274.2,21.2 275,21.8 275.8,22.3 276.6,22.8 277.4,23.3 278.2,23.7 279,24.1 279.8,24.5 280.6,24.8 281.4,25.1 282.2,25.3 283,25.5 283.8,25.7 284.6,25.8 285.4,25.9 286.2,26 287,26 287.8,26 288.6,25.9 289.4,25.8 290.2,25.7 291,25.5 291.8,25.3 292.6,25.1 293.4,24.8 294.2,24.5 295,24.1 295.8,23.7 296.6,23.3 297.4,22.8 298.2,22.3 299,21.7 299.8,21.2 300.6,20.5 301.4,19.9 302.2,19.2 303,18.4 303.8,17.7 304.6,16.9 305.4,16 306.2,15.1 307,14.2 307.8,13.2 308.6,12.2 309.4,11.2 310.2,10.1 311,9" fill="none" stroke="#2563c9" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"/><text x="287" y="86" font-size="13" text-anchor="middle" fill="#1f2530">Negativ</text></svg><svg class="dia-smal" viewBox="0 0 150 258" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="Positiv diskriminant: parabeln skär x-axeln två gånger. Diskriminanten noll: parabeln nuddar x-axeln en gång. Negativ diskriminant: parabeln skär inte x-axeln." style="max-width:400px;width:100%;height:auto;display:none"><line x1="18" y1="46" x2="124" y2="46" stroke="#1f2530" stroke-width="1.4"/><polygon points="130,46 122,42.4 122,49.6" fill="#1f2530"/><polyline points="26.7,9 28.3,12.7 29.9,16.3 31.5,19.8 33,23.2 34.6,26.4 36.2,29.5 37.8,32.5 39.3,35.3 40.9,38.1 42.5,40.7 44.1,43.1 45.6,45.5 47.2,47.7 48.8,49.8 50.4,51.8 51.9,53.6 53.5,55.3 55.1,56.9 56.7,58.3 58.2,59.7 59.8,60.9 61.4,61.9 63,62.9 64.5,63.7 66.1,64.4 67.7,65 69.3,65.4 70.8,65.7 72.4,65.9 74,66 75.6,65.9 77.2,65.7 78.7,65.4 80.3,65 81.9,64.4 83.5,63.7 85,62.9 86.6,61.9 88.2,60.9 89.8,59.7 91.3,58.3 92.9,56.9 94.5,55.3 96.1,53.6 97.6,51.8 99.2,49.8 100.8,47.7 102.4,45.5 103.9,43.1 105.5,40.7 107.1,38.1 108.7,35.3 110.2,32.5 111.8,29.5 113.4,26.4 115,23.2 116.5,19.8 118.1,16.3 119.7,12.7 121.3,9" fill="none" stroke="#2563c9" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"/><circle cx="46" cy="46" r="3.6" fill="#c0392b"/><circle cx="102" cy="46" r="3.6" fill="#c0392b"/><text x="74" y="87" font-size="13" text-anchor="middle" fill="#1f2530">Positiv</text><line x1="18" y1="148" x2="124" y2="148" stroke="#1f2530" stroke-width="1.4"/><polygon points="130,148 122,144.4 122,151.6" fill="#1f2530"/><polyline points="35.9,111 37.2,113.4 38.5,115.8 39.7,118 41,120.2 42.3,122.3 43.5,124.3 44.8,126.3 46.1,128.1 47.3,129.9 48.6,131.6 49.9,133.2 51.1,134.7 52.4,136.1 53.7,137.5 55,138.8 56.2,139.9 57.5,141.1 58.8,142.1 60,143 61.3,143.9 62.6,144.7 63.8,145.4 65.1,146 66.4,146.5 67.7,147 68.9,147.3 70.2,147.6 71.5,147.8 72.7,148 74,148 75.3,148 76.5,147.8 77.8,147.6 79.1,147.3 80.3,147 81.6,146.5 82.9,146 84.2,145.4 85.4,144.7 86.7,143.9 88,143 89.2,142.1 90.5,141.1 91.8,139.9 93,138.8 94.3,137.5 95.6,136.1 96.9,134.7 98.1,133.2 99.4,131.6 100.7,129.9 101.9,128.1 103.2,126.3 104.5,124.3 105.7,122.3 107,120.2 108.3,118 109.5,115.8 110.8,113.4 112.1,111" fill="none" stroke="#2563c9" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"/><circle cx="74" cy="148" r="3.6" fill="#c0392b"/><text x="74" y="169" font-size="13" text-anchor="middle" fill="#1f2530">Noll</text><line x1="18" y1="230" x2="124" y2="230" stroke="#1f2530" stroke-width="1.4"/><polygon points="130,230 122,226.4 122,233.6" fill="#1f2530"/><polyline points="48.2,193 49,194.1 49.9,195.2 50.8,196.2 51.6,197.2 52.5,198.2 53.3,199.1 54.2,200 55.1,200.9 55.9,201.7 56.8,202.4 57.7,203.2 58.5,203.9 59.4,204.5 60.2,205.2 61.1,205.8 62,206.3 62.8,206.8 63.7,207.3 64.5,207.7 65.4,208.1 66.3,208.5 67.1,208.8 68,209.1 68.8,209.3 69.7,209.5 70.6,209.7 71.4,209.8 72.3,209.9 73.1,210 74,210 74.9,210 75.7,209.9 76.6,209.8 77.4,209.7 78.3,209.5 79.2,209.3 80,209.1 80.9,208.8 81.7,208.5 82.6,208.1 83.5,207.7 84.3,207.3 85.2,206.8 86,206.3 86.9,205.8 87.8,205.2 88.6,204.5 89.5,203.9 90.3,203.2 91.2,202.4 92.1,201.7 92.9,200.9 93.8,200 94.7,199.1 95.5,198.2 96.4,197.2 97.2,196.2 98.1,195.2 99,194.1 99.8,193" fill="none" stroke="#2563c9" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"/><text x="74" y="251" font-size="13" text-anchor="middle" fill="#1f2530">Negativ</text></svg>
:::
:::
:::
