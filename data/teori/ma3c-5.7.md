---
id: ma3c-5.7
title: Tillämpningar av integraler
course: Matematik fortsättning nivå 1c
chapter: Integraler
chapterNumber: 5
section: '5.7'
---

# Tillämpningar av integraler

En integral är en area. I tillämpningar står arean för något annat: en sträcka, en
volym eller en summa pengar.

Figuren visar hastigheten $v(t)$. Under grafen är en smal stapel markerad:

::: figur
<svg viewBox="0 0 356 251.4" width="427" height="302" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="Hastigheten v som funktion av tiden t. En smal stapel under grafen är markerad. Dess höjd är hastigheten v och dess bredd är den korta tiden Δt."><polygon points="94,129.2 97.6,125.1 101.2,121.1 104.8,117.3 108.4,113.6 112,110.1 115.6,106.7 119.2,103.4 122.8,100.2 126.4,97.2 130,94.3 133.6,91.5 137.2,88.8 140.8,86.3 144.4,83.9 148,81.7 151.6,79.5 155.2,77.5 158.8,75.7 162.4,73.9 166,72.3 169.6,70.8 173.2,69.5 176.8,68.2 180.4,67.1 184,66.2 187.6,65.3 191.2,64.6 194.8,64 198.4,63.6 202,63.3 205.6,63.1 209.2,63 212.8,63.1 216.4,63.3 220,63.6 223.6,64 227.2,64.6 230.8,65.3 234.4,66.2 238,67.1 241.6,68.2 245.2,69.5 248.8,70.8 252.4,72.3 256,73.9 259.6,75.7 263.2,77.5 266.8,79.5 270.4,81.7 274,83.9 277.6,86.3 281.2,88.8 284.8,91.5 288.4,94.3 292,97.2 295.6,100.2 299.2,103.4 302.8,106.7 306.4,110.1 310,113.6 310,211.2 306.4,211.2 302.8,211.2 299.2,211.2 295.6,211.2 292,211.2 288.4,211.2 284.8,211.2 281.2,211.2 277.6,211.2 274,211.2 270.4,211.2 266.8,211.2 263.2,211.2 259.6,211.2 256,211.2 252.4,211.2 248.8,211.2 245.2,211.2 241.6,211.2 238,211.2 234.4,211.2 230.8,211.2 227.2,211.2 223.6,211.2 220,211.2 216.4,211.2 212.8,211.2 209.2,211.2 205.6,211.2 202,211.2 198.4,211.2 194.8,211.2 191.2,211.2 187.6,211.2 184,211.2 180.4,211.2 176.8,211.2 173.2,211.2 169.6,211.2 166,211.2 162.4,211.2 158.8,211.2 155.2,211.2 151.6,211.2 148,211.2 144.4,211.2 140.8,211.2 137.2,211.2 133.6,211.2 130,211.2 126.4,211.2 122.8,211.2 119.2,211.2 115.6,211.2 112,211.2 108.4,211.2 104.8,211.2 101.2,211.2 97.6,211.2 94,211.2" fill="#2563c9" fill-opacity="0.13"/><rect x="166" y="68.8" width="18" height="142.4" fill="#2563c9" fill-opacity="0.45" stroke="#2563c9" stroke-width="1.4"/><line x1="40" y1="211.2" x2="338" y2="211.2" stroke="#1f2530" stroke-width="1.4"/><polygon points="346,211.2 338,215 338,207.4" fill="#1f2530"/><line x1="58" y1="245.4" x2="58" y2="14" stroke="#1f2530" stroke-width="1.4"/><polygon points="58,6 61.8,14 54.2,14" fill="#1f2530"/><text x="342" y="202.2" text-anchor="middle" font-size="17" fill="#1f2530"><tspan font-style="italic">t</tspan></text><text x="348" y="232.2" text-anchor="end" font-size="17" fill="#1f2530">s</text><text x="67" y="17" font-size="17" fill="#1f2530"><tspan font-style="italic">v</tspan></text><text x="49" y="17" text-anchor="end" font-size="17" fill="#1f2530">m/s</text><polyline points="79.6,146.7 82.6,142.9 85.6,139.1 88.6,135.4 91.7,131.9 94.7,128.4 97.7,125 100.7,121.7 103.7,118.5 106.7,115.3 109.8,112.3 112.8,109.4 115.8,106.5 118.8,103.7 121.8,101.1 124.8,98.5 127.8,96 130.9,93.6 133.9,91.3 136.9,89.1 139.9,86.9 142.9,84.9 145.9,83 148.9,81.1 152,79.3 155,77.7 158,76.1 161,74.6 164,73.2 167,71.9 170.1,70.6 173.1,69.5 176.1,68.5 179.1,67.5 182.1,66.7 185.1,65.9 188.1,65.2 191.2,64.6 194.2,64.1 197.2,63.7 200.2,63.4 203.2,63.2 206.2,63 209.2,63 212.3,63 215.3,63.2 218.3,63.4 221.3,63.7 224.3,64.1 227.3,64.6 230.3,65.2 233.4,65.9 236.4,66.7 239.4,67.5 242.4,68.5 245.4,69.5 248.4,70.7 251.5,71.9 254.5,73.2 257.5,74.6 260.5,76.1 263.5,77.7 266.5,79.4 269.5,81.2 272.6,83 275.6,85 278.6,87 281.6,89.1 284.6,91.4 287.6,93.7 290.6,96.1 293.7,98.6 296.7,101.1 299.7,103.8 302.7,106.6 305.7,109.4 308.7,112.4 311.8,115.4 314.8,118.6 317.8,121.8 320.8,125.1" fill="none" stroke="#2563c9" stroke-width="2.2" stroke-linejoin="round"/><text x="192" y="152.6" text-anchor="start" font-size="17" fill="#1f2530"><tspan font-style="italic">v</tspan></text><text x="175" y="232.2" text-anchor="middle" font-size="17" fill="#1f2530">Δ<tspan font-style="italic">t</tspan></text><text x="298.4" y="88.3" text-anchor="start" font-size="17" fill="#2563c9"><tspan font-style="italic">v</tspan>(<tspan font-style="italic">t</tspan>)</text></svg>
:::

Stapelns area är höjden gånger bredden, $v \cdot \Delta t$. Hastighet gånger tid är en
**sträcka**. Integralen lägger ihop alla staplar och ger hela sträckan.

Enheterna visar samma sak:

$$
\frac{\text{m}}{\text{s}} \cdot \text{s} = \text{m}
$$

::: formel "Enheten för en integral"
Integralens enhet är enheten på $y$-axeln gånger enheten på $x$-axeln.

| $y$-axeln | $x$-axeln | Integralen |
| --- | --- | --- |
| hastighet (m/s) | tid (s) | sträcka (m) |
| acceleration (m/s²) | tid (s) | ändring av hastigheten (m/s) |
| flöde (liter/min) | tid (min) | volym (liter) |
:::

::: tips "Tolka en integral i ord"
1. **Enheten** visar vad integralen är.
2. **Gränserna** visar vilken tid det gäller.
3. Skriv en mening där båda är med.
:::

::: exempel "Exempel 1 — Tolka en integral (Grund)"
hjälpmedel: utan
**Ett företag omsätter $K(t)$ kr/månad, där $t$ är tiden i månader efter starten.<br>a) Tolka $\displaystyle\int_0^{12} K(t)\, dt = 3\,000\,000$ i ord.<br>b) Teckna en integral som ger omsättningen under företagets andra år.**

::: handskrift
typ: tolkaintegral
:::

::: textlosning
**a)** Vi tar reda på integralens enhet:

$$
\frac{\text{kr}}{\text{månad}} \cdot \text{månad} = \text{kr}
$$

Integralen är alltså ett belopp i kronor. Gränserna 0 och 12 betyder de första 12
månaderna.

**Svar:** Företaget omsatte 3 000 000 kr under det första året.

**b)** Det andra året börjar efter 12 månader och slutar efter 24 månader. Det är
gränserna.

**Svar:** $\int_{12}^{24} K(t)\, dt$
:::
:::

## När vi vet hur snabbt något ändras

Ofta känner vi hur snabbt något ändras, alltså en derivata $f'(t)$. En primitiv
funktion till $f'(t)$ är $f(t)$. Integralen blir därför $f(b) - f(a)$, och det är hur
mycket $f$ har **ändrats**.

::: formel "Integralen av en förändringshastighet"
$$
\int_a^b f'(t)\, dt = f(b) - f(a)
$$

- $f'(t)$ = förändringshastigheten
- $f(b) - f(a)$ = förändringen från $t = a$ till $t = b$
:::

Söker vi värdet efteråt lägger vi till värdet från början.

::: exempel "Exempel 2 — Ändring och slutvärde (Mellan)"
hjälpmedel: utan
**Ett träd är 1,5 m högt när det planteras. Därefter växer det med hastigheten $h'(t) = 0{,}6 - 0{,}02t$ m/år, där $t$ är tiden i år efter planteringen.<br>a) Hur mycket växer trädet under de första 10 åren?<br>b) Hur högt är trädet efter 10 år?**

::: handskrift
typ: tradethojd
:::

::: textlosning
**a)** Vi integrerar förändringshastigheten från 0 till 10:

$$
\int_0^{10} (0{,}6 - 0{,}02t)\, dt
$$

$$
= \left[0{,}6t - 0{,}01t^2\right]_0^{10}
$$

$$
= (0{,}6 \cdot 10 - 0{,}01 \cdot 10^2) - 0
$$

$$
= 6 - 1 = 5
$$

Enheten är $\dfrac{\text{m}}{\text{år}} \cdot \text{år} = \text{m}$.

**Svar:** 5 m

**b)** Trädet var 1,5 m högt från början. Vi lägger till det som trädet har vuxit:

$$
1{,}5 + 5 = 6{,}5
$$

**Svar:** 6,5 m
:::
:::

## Sträcka ur hastighet

I avsnitt 5.2 bestämde vi sträckan med en primitiv funktion och ett villkor. Med en
integral behövs inget villkor. Vi får sträckan mellan två tidpunkter direkt:

$$
\int_{t_1}^{t_2} v(t)\, dt = s(t_2) - s(t_1)
$$

::: exempel "Exempel 3 — Sträckan mellan två tidpunkter (Mellan)"
hjälpmedel: räknare
**En bil startar och har hastigheten $v(t) = 40 - 40e^{-0{,}25t}$ m/s, där $t$ är tiden i sekunder efter starten. Hur långt kör bilen mellan $t = 5{,}0$ s och $t = 12$ s?**

::: handskrift
typ: strackaintegral
:::

::: textlosning
Vi integrerar hastigheten mellan de två tidpunkterna:

$$
s = \int_5^{12} \left(40 - 40e^{-0{,}25t}\right) dt
$$

Vi tar fram en primitiv funktion. Termen $-40e^{-0{,}25t}$ delas med talet framför $t$
i exponenten:

$$
\frac{-40e^{-0{,}25t}}{-0{,}25} = 160e^{-0{,}25t}
$$

$$
s = \left[40t + 160e^{-0{,}25t}\right]_5^{12}
$$

Vi sätter in den övre gränsen 12:

$$
40 \cdot 12 + 160e^{-0{,}25 \cdot 12} = 480 + 160e^{-3}
$$

Vi sätter in den undre gränsen 5:

$$
40 \cdot 5 + 160e^{-0{,}25 \cdot 5} = 200 + 160e^{-1{,}25}
$$

Övre minus undre:

$$
\begin{aligned}
s &= \left(480 + 160e^{-3}\right) \\
&\quad - \left(200 + 160e^{-1{,}25}\right) \\
&\approx 242{,}1
\end{aligned}
$$

Tiderna är givna med två värdesiffror, så vi avrundar till 240 m.

Rimligt: hastigheten är 29 m/s i början och 38 m/s i slutet. På 7 sekunder kör bilen
alltså mellan $29 \cdot 7 = 203$ m och $38 \cdot 7 = 266$ m.

**Svar:** Cirka 240 m
:::
:::

## Negativ hastighet

En negativ hastighet betyder att något rör sig **bakåt**. Den delen av integralen blir
negativ. Integralen av hastigheten visar då hur långt från starten vi har kommit, inte
hur långt vi har kört. Söker vi hela den körda sträckan räknar vi delarna framåt och
bakåt var för sig.

::: exempel "Exempel 4 — Framåt och bakåt (Avancerad)"
hjälpmedel: utan
**En radiostyrd bil kör längs en rak linje. Hastigheten är $v(t) = 6t - 3t^2$ m/s, där $t$ är tiden i sekunder. När hastigheten är negativ kör bilen bakåt.<br>a) Beräkna $\displaystyle\int_0^3 v(t)\, dt$ och tolka resultatet.<br>b) Hur långt har bilen kört sammanlagt under de 3 sekunderna?**

::: figur
<svg viewBox="0 0 321.2 244" width="385" height="293" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="Grafen till v(t) = 6t − 3t². Den ligger över t-axeln mellan t = 0 och t = 2 och under t-axeln mellan t = 2 och t = 3. Områdena mellan grafen och t-axeln är skuggade."><polygon points="52,90 54.4,87 56.8,84.2 59.2,81.4 61.6,78.8 64,76.2 66.4,73.8 68.8,71.5 71.2,69.2 73.6,67.1 76,65 78.4,63 80.8,61.2 83.2,59.4 85.6,57.8 88,56.2 90.4,54.8 92.8,53.4 95.2,52.2 97.6,51 100,50 102.4,49.1 104.8,48.2 107.2,47.4 109.6,46.8 112,46.3 114.4,45.8 116.8,45.4 119.2,45.2 121.6,45 124,45 126.4,45 128.8,45.2 131.2,45.4 133.6,45.8 136,46.3 138.4,46.8 140.8,47.4 143.2,48.2 145.6,49 148,50 150.4,51 152.8,52.2 155.2,53.4 157.6,54.8 160,56.2 162.4,57.8 164.8,59.4 167.2,61.2 169.6,63 172,65 174.4,67.1 176.8,69.2 179.2,71.5 181.6,73.8 184,76.2 186.4,78.8 188.8,81.4 191.2,84.2 193.6,87 196,90 196,90 193.6,90 191.2,90 188.8,90 186.4,90 184,90 181.6,90 179.2,90 176.8,90 174.4,90 172,90 169.6,90 167.2,90 164.8,90 162.4,90 160,90 157.6,90 155.2,90 152.8,90 150.4,90 148,90 145.6,90 143.2,90 140.8,90 138.4,90 136,90 133.6,90 131.2,90 128.8,90 126.4,90 124,90 121.6,90 119.2,90 116.8,90 114.4,90 112,90 109.6,90 107.2,90 104.8,90 102.4,90 100,90 97.6,90 95.2,90 92.8,90 90.4,90 88,90 85.6,90 83.2,90 80.8,90 78.4,90 76,90 73.6,90 71.2,90 68.8,90 66.4,90 64,90 61.6,90 59.2,90 56.8,90 54.4,90 52,90" fill="#2563c9" fill-opacity="0.2"/><polygon points="196,90 197.2,90 198.4,90 199.6,90 200.8,90 202,90 203.2,90 204.4,90 205.6,90 206.8,90 208,90 209.2,90 210.4,90 211.6,90 212.8,90 214,90 215.2,90 216.4,90 217.6,90 218.8,90 220,90 221.2,90 222.4,90 223.6,90 224.8,90 226,90 227.2,90 228.4,90 229.6,90 230.8,90 232,90 233.2,90 234.4,90 235.6,90 236.8,90 238,90 239.2,90 240.4,90 241.6,90 242.8,90 244,90 245.2,90 246.4,90 247.6,90 248.8,90 250,90 251.2,90 252.4,90 253.6,90 254.8,90 256,90 257.2,90 258.4,90 259.6,90 260.8,90 262,90 263.2,90 264.4,90 265.6,90 266.8,90 268,90 268,225 266.8,222 265.6,219.1 264.4,216.1 263.2,213.2 262,210.3 260.8,207.4 259.6,204.6 258.4,201.8 257.2,199 256,196.3 254.8,193.5 253.6,190.8 252.4,188.1 251.2,185.4 250,182.8 248.8,180.2 247.6,177.6 246.4,175.1 245.2,172.5 244,170 242.8,167.5 241.6,165.1 240.4,162.6 239.2,160.2 238,157.8 236.8,155.4 235.6,153.1 234.4,150.8 233.2,148.5 232,146.3 230.8,144 229.6,141.8 228.4,139.6 227.2,137.5 226,135.3 224.8,133.2 223.6,131.1 222.4,129 221.2,127 220,125 218.8,123 217.6,121 216.4,119.1 215.2,117.2 214,115.3 212.8,113.5 211.6,111.6 210.4,109.8 209.2,108 208,106.2 206.8,104.5 205.6,102.8 204.4,101.1 203.2,99.5 202,97.8 200.8,96.2 199.6,94.6 198.4,93 197.2,91.5 196,90" fill="#c8324a" fill-opacity="0.2"/><line x1="268" y1="90" x2="268" y2="225" stroke="#1f2530" stroke-width="1.1" stroke-dasharray="4 3" opacity="0.7"/><line x1="34" y1="90" x2="303.2" y2="90" stroke="#1f2530" stroke-width="1.4"/><polygon points="311.2,90 303.2,93.8 303.2,86.2" fill="#1f2530"/><line x1="52" y1="240" x2="52" y2="14" stroke="#1f2530" stroke-width="1.4"/><polygon points="52,6 55.8,14 48.2,14" fill="#1f2530"/><text x="307.2" y="81" text-anchor="middle" font-size="17" fill="#1f2530"><tspan font-style="italic">t</tspan></text><text x="313.2" y="111" text-anchor="end" font-size="17" fill="#1f2530">s</text><text x="61" y="17" font-size="17" fill="#1f2530"><tspan font-style="italic">v</tspan></text><text x="43" y="17" text-anchor="end" font-size="17" fill="#1f2530">m/s</text><polyline points="52,90 54.8,86.6 57.5,83.3 60.3,80.2 63.1,77.2 65.9,74.3 68.6,71.6 71.4,69 74.2,66.5 76.9,64.2 79.7,62 82.5,60 85.3,58 88,56.2 90.8,54.6 93.6,53 96.4,51.6 99.1,50.4 101.9,49.2 104.7,48.2 107.4,47.4 110.2,46.7 113,46.1 115.8,45.6 118.5,45.3 121.3,45.1 124.1,45 126.8,45.1 129.6,45.3 132.4,45.6 135.2,46.1 137.9,46.7 140.7,47.4 143.5,48.3 146.2,49.3 149,50.4 151.8,51.7 154.6,53.1 157.3,54.6 160.1,56.3 162.9,58.1 165.7,60.1 168.4,62.1 171.2,64.3 174,66.7 176.7,69.1 179.5,71.7 182.3,74.5 185.1,77.4 187.8,80.4 190.6,83.5 193.4,86.8 196.1,90.2 198.9,93.7 201.7,97.4 204.5,101.2 207.2,105.1 210,109.2 212.8,113.4 215.5,117.8 218.3,122.2 221.1,126.8 223.9,131.6 226.6,136.4 229.4,141.4 232.2,146.6 235,151.9 237.7,157.3 240.5,162.8 243.3,168.5 246,174.3 248.8,180.2 251.6,186.3 254.4,192.5 257.1,198.8 259.9,205.3 262.7,211.9 265.4,218.7 268.2,225.5 271,232.5 273.8,239.7" fill="none" stroke="#2563c9" stroke-width="2.2" stroke-linejoin="round"/><line x1="124" y1="87" x2="124" y2="93" stroke="#1f2530" stroke-width="1.4"/><text x="124" y="111" text-anchor="middle" font-size="17" fill="#1f2530">1</text><line x1="196" y1="87" x2="196" y2="93" stroke="#1f2530" stroke-width="1.4"/><text x="188" y="111" text-anchor="middle" font-size="17" fill="#1f2530">2</text><line x1="268" y1="87" x2="268" y2="93" stroke="#1f2530" stroke-width="1.4"/><text x="268" y="81" text-anchor="middle" font-size="17" fill="#1f2530">3</text><line x1="49" y1="45" x2="55" y2="45" stroke="#1f2530" stroke-width="1.4"/><text x="45" y="51" text-anchor="end" font-size="17" fill="#1f2530">3</text><line x1="49" y1="135" x2="55" y2="135" stroke="#1f2530" stroke-width="1.4"/><text x="45" y="141" text-anchor="end" font-size="17" fill="#1f2530">−3</text><line x1="49" y1="180" x2="55" y2="180" stroke="#1f2530" stroke-width="1.4"/><text x="45" y="186" text-anchor="end" font-size="17" fill="#1f2530">−6</text><line x1="49" y1="225" x2="55" y2="225" stroke="#1f2530" stroke-width="1.4"/><text x="45" y="231" text-anchor="end" font-size="17" fill="#1f2530">−9</text></svg>
:::

::: handskrift
typ: framatbakat
:::

::: textlosning
**a)** Vi beräknar integralen:

$$
\int_0^3 (6t - 3t^2)\, dt = \left[3t^2 - t^3\right]_0^3
$$

$$
= (3 \cdot 3^2 - 3^3) - 0
$$

$$
= 27 - 27 = 0
$$

Enheten är meter. Bilen är alltså 0 m från starten.

**Svar:** Integralen är 0. Bilen är tillbaka där den startade.

**b)** Bilen vänder när hastigheten är 0:

$$
6t - 3t^2 = 0
$$

$$
3t(2 - t) = 0
$$

Nollproduktmetoden ger $t = 0$ eller $t = 2$. Bilen vänder när $t = 2$.

**Framåt, från 0 till 2:**

$$
\left[3t^2 - t^3\right]_0^2 = (3 \cdot 2^2 - 2^3) - 0 = 12 - 8 = 4
$$

**Bakåt, från 2 till 3:**

$$
\left[3t^2 - t^3\right]_2^3 = 0 - 4 = -4
$$

Bilen kör 4 m framåt och 4 m bakåt:

$$
4 + 4 = 8
$$

**Svar:** 8 m
:::
:::

::: sammanfattning "Sammanfattning"

::: sampunkt "Enheten visar vad integralen är"
- Enheten är enheten på $y$-axeln **gånger** enheten på $x$-axeln.
- m/s gånger s ger m, alltså en sträcka.
- kr/månad gånger månad ger kr, alltså ett belopp.
- **Gränserna** visar vilken tid det gäller.
:::

::: sampunkt "Förändring"
- $\int_a^b f'(t)\, dt = f(b) - f(a)$
- Integralen av en **förändringshastighet** ger förändringen.
- Värdet efteråt är värdet från början plus förändringen.
:::

::: sampunkt "Rörelse"
- Hastigheten integreras till en **sträcka**.
- Accelerationen integreras till en **ändring av hastigheten**.
- Sträckan mellan $t_1$ och $t_2$ är $\int_{t_1}^{t_2} v(t)\, dt$.
:::

::: sampunkt "Negativ hastighet"
- Bakåt räknas som negativt i integralen.
- Integralen 0 betyder tillbaka vid starten.
- Hela den körda sträckan: dela upp där $v(t) = 0$ och lägg ihop delarna som positiva tal.
:::

:::
