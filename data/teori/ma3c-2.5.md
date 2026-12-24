---
id: ma3c-2.5
title: Deriverbarhet och absolutbelopp
course: Matematik fortsättning nivå 1c
chapter: Derivatan
chapterNumber: 2
section: '2.5'
---

<!-- Delarna om kontinuitet och deriverbarhet finns också i ma3b-2.7
     (1b-versionen utan absolutbelopp). Ändras de här ska samma ändring
     göras där. -->

# Deriverbarhet och absolutbelopp

Derivatan i en punkt är tangentens lutning. Men det finns punkter där en graf
inte har någon tangent, och där finns ingen derivata heller. Här undersöker vi
hur grafen ser ut i sådana punkter. En av graferna får vi med hjälp av
absolutbelopp.

## Kontinuerlig och diskontinuerlig funktion

::: tips "Kontinuerlig och diskontinuerlig funktion"
- En funktion är **kontinuerlig** i en punkt om grafen hänger ihop där. Är den
  kontinuerlig överallt kan grafen ritas utan att pennan lyfts.
- En funktion är **diskontinuerlig** i en punkt om grafen inte hänger ihop där.
  Grafen har då till exempel ett **hopp** eller ett **språng**.
:::

::: figur
<svg class="dia-bred" viewBox="0 4 420 180" width="588" height="252" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="Två grafer. Hopp: den vänstra delen slutar i en fylld prick och den högra börjar i en öppen ring på en större höjd. Språng: grafen går mot minus oändligheten till vänster om y-axeln och mot plus oändligheten till höger."><text x="100" y="20" font-size="14" text-anchor="middle" fill="#1f2530">Hopp</text><line x1="13.5" y1="158" x2="159.6" y2="158" stroke="#1f2530" stroke-width="1.6"/><polygon points="168.6,158 158.6,153.5 158.6,162.5" fill="#1f2530"/><line x1="30" y1="171.2" x2="30" y2="38.3" stroke="#1f2530" stroke-width="1.6"/><polygon points="30,29.3 25.5,39.3 34.5,39.3" fill="#1f2530"/><text x="168.6" y="175" font-size="14" text-anchor="end" fill="#1f2530"><tspan font-style="italic">x</tspan></text><text x="38" y="39.3" font-size="14" fill="#1f2530"><tspan font-style="italic">y</tspan></text><polyline points="20.1,135.1 21.2,134.7 22.3,134.3 23.4,133.9 24.4,133.5 25.5,133.2 26.6,132.8 27.7,132.4 28.8,132 29.9,131.6 30.9,131.3 32,130.9 33.1,130.5 34.2,130.1 35.3,129.8 36.4,129.4 37.4,129 38.5,128.6 39.6,128.2 40.7,127.9 41.8,127.5 42.9,127.1 44,126.7 45,126.3 46.1,126 47.2,125.6 48.3,125.2 49.4,124.8 50.5,124.4 51.5,124.1 52.6,123.7 53.7,123.3 54.8,122.9 55.9,122.5 57,122.2 58,121.8 59.1,121.4 60.2,121 61.3,120.6 62.4,120.3 63.5,119.9 64.6,119.5 65.6,119.1 66.7,118.7 67.8,118.4 68.9,118 70,117.6 71.1,117.2 72.1,116.8 73.2,116.5 74.3,116.1 75.4,115.7 76.5,115.3 77.6,115 78.7,114.6 79.7,114.2 80.8,113.8 81.9,113.4 83,113.1 84.1,112.7 85.2,112.3 86.2,111.9 87.3,111.5 88.4,111.2 89.5,110.8 90.6,110.4 91.7,110 92.7,109.6 93.8,109.3 94.9,108.9 96,108.5" fill="none" stroke="#2563c9" stroke-width="2.2" stroke-linejoin="round"/><polyline points="98,72.2 98.8,72.2 99.7,72.1 100.6,72.1 101.4,72.1 102.3,72 103.2,72 104.1,71.9 104.9,71.8 105.8,71.8 106.7,71.7 107.5,71.6 108.4,71.5 109.3,71.4 110.1,71.3 111,71.2 111.9,71.1 112.7,70.9 113.6,70.8 114.5,70.7 115.3,70.5 116.2,70.3 117.1,70.2 117.9,70 118.8,69.8 119.7,69.7 120.5,69.5 121.4,69.3 122.3,69.1 123.1,68.9 124,68.6 124.9,68.4 125.7,68.2 126.6,67.9 127.5,67.7 128.3,67.4 129.2,67.2 130.1,66.9 130.9,66.7 131.8,66.4 132.7,66.1 133.5,65.8 134.4,65.5 135.3,65.2 136.1,64.9 137,64.6 137.9,64.2 138.7,63.9 139.6,63.6 140.5,63.2 141.4,62.9 142.2,62.5 143.1,62.1 144,61.7 144.8,61.4 145.7,61 146.6,60.6 147.4,60.2 148.3,59.8 149.2,59.4 150,58.9 150.9,58.5 151.8,58.1 152.6,57.6 153.5,57.2 154.4,56.7 155.2,56.3 156.1,55.8 157,55.3 157.8,54.8 158.7,54.3" fill="none" stroke="#2563c9" stroke-width="2.2" stroke-linejoin="round"/><circle cx="96" cy="108.5" r="3.6" fill="#2563c9"/><circle cx="96" cy="72.2" r="3.6" fill="#fff" stroke="#2563c9" stroke-width="2"/><text x="322" y="20" font-size="14" text-anchor="middle" fill="#1f2530">Språng</text><line x1="231.6" y1="103" x2="402.6" y2="103" stroke="#1f2530" stroke-width="1.6"/><polygon points="411.6,103 401.6,98.5 401.6,107.5" fill="#1f2530"/><line x1="318" y1="173.2" x2="318" y2="36.4" stroke="#1f2530" stroke-width="1.6"/><polygon points="318,27.4 313.5,37.4 322.5,37.4" fill="#1f2530"/><text x="411.6" y="120" font-size="14" text-anchor="end" fill="#1f2530"><tspan font-style="italic">x</tspan></text><text x="310" y="37.4" font-size="14" text-anchor="end" fill="#1f2530"><tspan font-style="italic">y</tspan></text><polyline points="235.2,111.6 236.2,111.7 237.3,111.8 238.3,111.9 239.3,112.1 240.3,112.2 241.4,112.3 242.4,112.4 243.4,112.6 244.5,112.7 245.5,112.8 246.5,113 247.5,113.1 248.6,113.3 249.6,113.4 250.6,113.6 251.7,113.7 252.7,113.9 253.7,114.1 254.7,114.3 255.8,114.5 256.8,114.6 257.8,114.8 258.9,115.1 259.9,115.3 260.9,115.5 261.9,115.7 263,116 264,116.2 265,116.5 266.1,116.7 267.1,117 268.1,117.3 269.1,117.6 270.2,117.9 271.2,118.2 272.2,118.6 273.3,118.9 274.3,119.3 275.3,119.7 276.3,120.1 277.4,120.5 278.4,121 279.4,121.5 280.5,122 281.5,122.5 282.5,123.1 283.5,123.7 284.6,124.3 285.6,125 286.6,125.7 287.7,126.5 288.7,127.3 289.7,128.2 290.7,129.2 291.8,130.2 292.8,131.3 293.8,132.5 294.9,133.8 295.9,135.2 296.9,136.8 297.9,138.5 299,140.5 300,142.6 301,145 302.1,147.7 303.1,150.8 304.1,154.3 305.1,158.4 306.2,163.3 307.2,169" fill="none" stroke="#2563c9" stroke-width="2.2" stroke-linejoin="round"/><polyline points="328.8,37 329.8,42.7 330.9,47.6 331.9,51.7 332.9,55.2 333.9,58.3 335,61 336,63.4 337,65.5 338.1,67.5 339.1,69.2 340.1,70.8 341.1,72.2 342.2,73.5 343.2,74.7 344.2,75.8 345.3,76.8 346.3,77.8 347.3,78.7 348.3,79.5 349.4,80.3 350.4,81 351.4,81.7 352.5,82.3 353.5,82.9 354.5,83.5 355.5,84 356.6,84.5 357.6,85 358.6,85.5 359.7,85.9 360.7,86.3 361.7,86.7 362.7,87.1 363.8,87.4 364.8,87.8 365.8,88.1 366.9,88.4 367.9,88.7 368.9,89 369.9,89.3 371,89.5 372,89.8 373,90 374.1,90.3 375.1,90.5 376.1,90.7 377.1,90.9 378.2,91.2 379.2,91.4 380.2,91.5 381.3,91.7 382.3,91.9 383.3,92.1 384.3,92.3 385.4,92.4 386.4,92.6 387.4,92.7 388.5,92.9 389.5,93 390.5,93.2 391.5,93.3 392.6,93.4 393.6,93.6 394.6,93.7 395.7,93.8 396.7,93.9 397.7,94.1 398.7,94.2 399.8,94.3 400.8,94.4" fill="none" stroke="#2563c9" stroke-width="2.2" stroke-linejoin="round"/></svg>
<svg class="dia-smal" style="display:none" viewBox="0 4 212 356" width="212" height="356" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="Två grafer. Hopp: den vänstra delen slutar i en fylld prick och den högra börjar i en öppen ring på en större höjd. Språng: grafen går mot minus oändligheten till vänster om y-axeln och mot plus oändligheten till höger."><text x="100" y="20" font-size="14" text-anchor="middle" fill="#1f2530">Hopp</text><line x1="13.5" y1="158" x2="159.6" y2="158" stroke="#1f2530" stroke-width="1.6"/><polygon points="168.6,158 158.6,153.5 158.6,162.5" fill="#1f2530"/><line x1="30" y1="171.2" x2="30" y2="38.3" stroke="#1f2530" stroke-width="1.6"/><polygon points="30,29.3 25.5,39.3 34.5,39.3" fill="#1f2530"/><text x="168.6" y="175" font-size="14" text-anchor="end" fill="#1f2530"><tspan font-style="italic">x</tspan></text><text x="38" y="39.3" font-size="14" fill="#1f2530"><tspan font-style="italic">y</tspan></text><polyline points="20.1,135.1 21.2,134.7 22.3,134.3 23.4,133.9 24.4,133.5 25.5,133.2 26.6,132.8 27.7,132.4 28.8,132 29.9,131.6 30.9,131.3 32,130.9 33.1,130.5 34.2,130.1 35.3,129.8 36.4,129.4 37.4,129 38.5,128.6 39.6,128.2 40.7,127.9 41.8,127.5 42.9,127.1 44,126.7 45,126.3 46.1,126 47.2,125.6 48.3,125.2 49.4,124.8 50.5,124.4 51.5,124.1 52.6,123.7 53.7,123.3 54.8,122.9 55.9,122.5 57,122.2 58,121.8 59.1,121.4 60.2,121 61.3,120.6 62.4,120.3 63.5,119.9 64.6,119.5 65.6,119.1 66.7,118.7 67.8,118.4 68.9,118 70,117.6 71.1,117.2 72.1,116.8 73.2,116.5 74.3,116.1 75.4,115.7 76.5,115.3 77.6,115 78.7,114.6 79.7,114.2 80.8,113.8 81.9,113.4 83,113.1 84.1,112.7 85.2,112.3 86.2,111.9 87.3,111.5 88.4,111.2 89.5,110.8 90.6,110.4 91.7,110 92.7,109.6 93.8,109.3 94.9,108.9 96,108.5" fill="none" stroke="#2563c9" stroke-width="2.2" stroke-linejoin="round"/><polyline points="98,72.2 98.8,72.2 99.7,72.1 100.6,72.1 101.4,72.1 102.3,72 103.2,72 104.1,71.9 104.9,71.8 105.8,71.8 106.7,71.7 107.5,71.6 108.4,71.5 109.3,71.4 110.1,71.3 111,71.2 111.9,71.1 112.7,70.9 113.6,70.8 114.5,70.7 115.3,70.5 116.2,70.3 117.1,70.2 117.9,70 118.8,69.8 119.7,69.7 120.5,69.5 121.4,69.3 122.3,69.1 123.1,68.9 124,68.6 124.9,68.4 125.7,68.2 126.6,67.9 127.5,67.7 128.3,67.4 129.2,67.2 130.1,66.9 130.9,66.7 131.8,66.4 132.7,66.1 133.5,65.8 134.4,65.5 135.3,65.2 136.1,64.9 137,64.6 137.9,64.2 138.7,63.9 139.6,63.6 140.5,63.2 141.4,62.9 142.2,62.5 143.1,62.1 144,61.7 144.8,61.4 145.7,61 146.6,60.6 147.4,60.2 148.3,59.8 149.2,59.4 150,58.9 150.9,58.5 151.8,58.1 152.6,57.6 153.5,57.2 154.4,56.7 155.2,56.3 156.1,55.8 157,55.3 157.8,54.8 158.7,54.3" fill="none" stroke="#2563c9" stroke-width="2.2" stroke-linejoin="round"/><circle cx="96" cy="108.5" r="3.6" fill="#2563c9"/><circle cx="96" cy="72.2" r="3.6" fill="#fff" stroke="#2563c9" stroke-width="2"/><text x="106" y="196" font-size="14" text-anchor="middle" fill="#1f2530">Språng</text><line x1="15.6" y1="279" x2="186.6" y2="279" stroke="#1f2530" stroke-width="1.6"/><polygon points="195.6,279 185.6,274.5 185.6,283.5" fill="#1f2530"/><line x1="102" y1="349.2" x2="102" y2="212.4" stroke="#1f2530" stroke-width="1.6"/><polygon points="102,203.4 97.5,213.4 106.5,213.4" fill="#1f2530"/><text x="195.6" y="296" font-size="14" text-anchor="end" fill="#1f2530"><tspan font-style="italic">x</tspan></text><text x="94" y="213.4" font-size="14" text-anchor="end" fill="#1f2530"><tspan font-style="italic">y</tspan></text><polyline points="19.2,287.6 20.2,287.7 21.3,287.8 22.3,287.9 23.3,288.1 24.3,288.2 25.4,288.3 26.4,288.4 27.4,288.6 28.5,288.7 29.5,288.8 30.5,289 31.5,289.1 32.6,289.3 33.6,289.4 34.6,289.6 35.7,289.7 36.7,289.9 37.7,290.1 38.7,290.3 39.8,290.5 40.8,290.6 41.8,290.8 42.9,291.1 43.9,291.3 44.9,291.5 45.9,291.7 47,292 48,292.2 49,292.5 50.1,292.7 51.1,293 52.1,293.3 53.1,293.6 54.2,293.9 55.2,294.2 56.2,294.6 57.3,294.9 58.3,295.3 59.3,295.7 60.3,296.1 61.4,296.5 62.4,297 63.4,297.5 64.5,298 65.5,298.5 66.5,299.1 67.5,299.7 68.6,300.3 69.6,301 70.6,301.7 71.7,302.5 72.7,303.3 73.7,304.2 74.7,305.2 75.8,306.2 76.8,307.3 77.8,308.5 78.9,309.8 79.9,311.2 80.9,312.8 81.9,314.5 83,316.5 84,318.6 85,321 86.1,323.7 87.1,326.8 88.1,330.3 89.1,334.4 90.2,339.3 91.2,345" fill="none" stroke="#2563c9" stroke-width="2.2" stroke-linejoin="round"/><polyline points="112.8,213 113.8,218.7 114.9,223.6 115.9,227.7 116.9,231.2 117.9,234.3 119,237 120,239.4 121,241.5 122.1,243.5 123.1,245.2 124.1,246.8 125.1,248.2 126.2,249.5 127.2,250.7 128.2,251.8 129.3,252.8 130.3,253.8 131.3,254.7 132.3,255.5 133.4,256.3 134.4,257 135.4,257.7 136.5,258.3 137.5,258.9 138.5,259.5 139.5,260 140.6,260.5 141.6,261 142.6,261.5 143.7,261.9 144.7,262.3 145.7,262.7 146.7,263.1 147.8,263.4 148.8,263.8 149.8,264.1 150.9,264.4 151.9,264.7 152.9,265 153.9,265.3 155,265.5 156,265.8 157,266 158.1,266.3 159.1,266.5 160.1,266.7 161.1,266.9 162.2,267.2 163.2,267.4 164.2,267.5 165.3,267.7 166.3,267.9 167.3,268.1 168.3,268.3 169.4,268.4 170.4,268.6 171.4,268.7 172.5,268.9 173.5,269 174.5,269.2 175.5,269.3 176.6,269.4 177.6,269.6 178.6,269.7 179.7,269.8 180.7,269.9 181.7,270.1 182.7,270.2 183.8,270.3 184.8,270.4" fill="none" stroke="#2563c9" stroke-width="2.2" stroke-linejoin="round"/></svg>
:::

Vid ett **hopp** ändras funktionsvärdet plötsligt till ett annat värde. Den
fyllda pricken hör till grafen, men det gör inte den öppna ringen. Ett exempel
är en parkeringsavgift som räknas per påbörjad timme. Priset är detsamma en
stund och hoppar sedan upp till nästa nivå.

Vid ett **språng** går grafen mot $+\infty$ eller $-\infty$ när $x$ närmar sig
punkten. Det händer till exempel för $f(x) = \dfrac{1}{x}$ då $x = 0$. Där blir
nämnaren 0, så funktionen är inte definierad.

## Absolutbelopp

Ett tals avstånd till 0 på tallinjen kallas talets **absolutbelopp**.
Absolutbeloppet av $a$ skrivs $|a|$. Till exempel är $|2| = 2$ och $|{-}3| = 3$,
eftersom $2$ ligger 2 steg från 0 och $-3$ ligger 3 steg från 0.

::: formel "Absolutbelopp"
$$
|a| = \begin{cases} a & \text{om } a \geq 0 \\ -a & \text{om } a < 0 \end{cases}
$$

- $|a|$ = avståndet mellan $a$ och 0 på tallinjen
- $|a - b|$ = avståndet mellan $a$ och $b$ på tallinjen
:::

Den nedre raden byter tecken på ett negativt tal, så att det blir positivt:
$|{-}3| = -(-3) = 3$. Ett absolutbelopp är alltså aldrig negativt. Därför saknar
en ekvation som $|x| = -2$ lösning.

::: exempel "Exempel 1 — Beräkna absolutbelopp (Grund)"
hjälpmedel: utan
**Beräkna $|x^3 + 5|$ för $x = -2$.**

::: handskrift
typ: absolutbelopp
:::

::: textlosning
Vi sätter in $x = -2$ och beräknar det som står innanför beloppstecknen först.

$$
|(-2)^3 + 5| = |{-}8 + 5| = |{-}3| = 3
$$

**Svar:** $3$
:::
:::

::: exempel "Exempel 2 — Lös en ekvation med absolutbelopp (Mellan)"
hjälpmedel: utan
**Lös ekvationen $|x - 7| = 10$.**

::: handskrift
typ: absolutekvation
:::

::: textlosning
Avståndet mellan $x - 7$ och 0 ska vara 10. Då är $x - 7$ antingen $10$ eller
$-10$, så vi får två ekvationer.

**Första ekvationen**

$$
x - 7 = 10
$$

$$
x - 7 \mathbin{\boldsymbol{+}} \boldsymbol{7} = 10 \mathbin{\boldsymbol{+}} \boldsymbol{7}
$$

$$
x_1 = 17
$$

**Andra ekvationen**

$$
x - 7 = -10
$$

$$
x - 7 \mathbin{\boldsymbol{+}} \boldsymbol{7} = -10 \mathbin{\boldsymbol{+}} \boldsymbol{7}
$$

$$
x_2 = -3
$$

Kontroll: $|17 - 7| = |10| = 10$ och $|{-}3 - 7| = |{-}10| = 10$.

**Svar:** $x_1 = 17$ och $x_2 = -3$
:::
:::

Lösningarna är de två tal som ligger 10 steg från 7 på tallinjen, ett åt varje
håll.

### Grafen till $f(x) = |x|$

Vi gör en värdetabell och ritar grafen.

| $x$ | $-2$ | $-1$ | $0$ | $1$ | $2$ |
| --- | --- | --- | --- | --- | --- |
| $\lvert x \rvert$ | $2$ | $1$ | $0$ | $1$ | $2$ |

::: figur
<svg viewBox="4 0 246 164" width="344" height="230" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="Grafen till f av x lika med absolutbeloppet av x. Den är formad som ett V med ett hörn i origo."><line x1="26" y1="31.1" x2="26" y2="140" stroke="rgba(31,37,48,0.14)" stroke-width="1"/><text x="26" y="157" font-size="14" text-anchor="middle" fill="#1f2530">−3</text><line x1="59" y1="31.1" x2="59" y2="140" stroke="rgba(31,37,48,0.14)" stroke-width="1"/><text x="59" y="157" font-size="14" text-anchor="middle" fill="#1f2530">−2</text><line x1="92" y1="31.1" x2="92" y2="140" stroke="rgba(31,37,48,0.14)" stroke-width="1"/><text x="92" y="157" font-size="14" text-anchor="middle" fill="#1f2530">−1</text><line x1="158" y1="31.1" x2="158" y2="140" stroke="rgba(31,37,48,0.14)" stroke-width="1"/><line x1="16.1" y1="107" x2="233.9" y2="107" stroke="rgba(31,37,48,0.14)" stroke-width="1"/><text x="158" y="157" font-size="14" text-anchor="middle" fill="#1f2530">1</text><line x1="191" y1="31.1" x2="191" y2="140" stroke="rgba(31,37,48,0.14)" stroke-width="1"/><line x1="16.1" y1="74" x2="233.9" y2="74" stroke="rgba(31,37,48,0.14)" stroke-width="1"/><text x="191" y="157" font-size="14" text-anchor="middle" fill="#1f2530">2</text><line x1="224" y1="31.1" x2="224" y2="140" stroke="rgba(31,37,48,0.14)" stroke-width="1"/><line x1="16.1" y1="41" x2="233.9" y2="41" stroke="rgba(31,37,48,0.14)" stroke-width="1"/><text x="224" y="157" font-size="14" text-anchor="middle" fill="#1f2530">3</text><line x1="8" y1="140" x2="237" y2="140" stroke="#1f2530" stroke-width="1.6"/><polygon points="246,140 236,135.5 236,144.5" fill="#1f2530"/><line x1="125" y1="150" x2="125" y2="15" stroke="#1f2530" stroke-width="1.6"/><polygon points="125,6 120.5,16 129.5,16" fill="#1f2530"/><text x="246" y="157" font-size="14" text-anchor="end" fill="#1f2530"><tspan font-style="italic">x</tspan></text><text x="134" y="17" font-size="14" fill="#1f2530"><tspan font-style="italic">y</tspan></text><polyline points="16.1,31.1 125,140" fill="none" stroke="#2563c9" stroke-width="2.2" stroke-linejoin="round"/><polyline points="125,140 233.9,31.1" fill="none" stroke="#2563c9" stroke-width="2.2" stroke-linejoin="round"/><circle cx="125" cy="140" r="3.6" fill="#2563c9"/><text x="166.3" y="128.1" font-size="14" fill="#2563c9"><tspan font-style="italic">f</tspan>(<tspan font-style="italic">x</tspan>) = |<tspan font-style="italic">x</tspan>|</text></svg>
:::

Grafen består av linjen $y = -x$ till vänster om origo och linjen $y = x$ till
höger. De möts i origo, så funktionen är kontinuerlig där. Men grafen byter
riktning tvärt och bildar ett **hörn**. En sådan punkt kallas **hörnpunkt**.

## Deriverbarhet

En funktion är **deriverbar** i en punkt om den har en derivata där. Då har
grafen en tangent med en bestämd lutning i punkten.

::: tips "När är en funktion inte deriverbar?"
En funktion är **inte** deriverbar i en punkt där
1. den inte är definierad, till exempel där grafen har ett **språng**
2. den är diskontinuerlig, till exempel där grafen har ett **hopp**
3. grafen har ett **hörn**
:::

En funktion som är deriverbar i en punkt är alltså alltid kontinuerlig där. Men
det omvända gäller inte: i ett hörn är funktionen kontinuerlig men inte
deriverbar.

::: förklaring "Förklaring — Varför ett hörn inte är deriverbart"
Vi använder derivatans definition på grafen med hörnet i origo. Där är
$f(0) = 0$, så ändringskvoten är

$$
\frac{f(0 + h) - f(0)}{h} = \frac{f(h)}{h}
$$

::: figur
<svg viewBox="-4 0 258 164" width="335" height="213" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="Grafen med hörnet i origo. Den vänstra delen har lutningen −1 och den högra lutningen 1, markerat med streckade trappsteg."><line x1="8" y1="140" x2="237" y2="140" stroke="#1f2530" stroke-width="1.6"/><polygon points="246,140 236,135.5 236,144.5" fill="#1f2530"/><line x1="125" y1="150" x2="125" y2="15" stroke="#1f2530" stroke-width="1.6"/><polygon points="125,6 120.5,16 129.5,16" fill="#1f2530"/><text x="246" y="157" font-size="15" text-anchor="end" fill="#1f2530"><tspan font-style="italic">x</tspan></text><text x="134" y="17" font-size="15" fill="#1f2530"><tspan font-style="italic">y</tspan></text><line x1="45.8" y1="60.8" x2="85.4" y2="60.8" stroke="rgba(31,37,48,0.45)" stroke-width="1.4" stroke-dasharray="4 3"/><line x1="85.4" y1="60.8" x2="85.4" y2="100.4" stroke="rgba(31,37,48,0.45)" stroke-width="1.4" stroke-dasharray="4 3"/><line x1="164.6" y1="100.4" x2="204.2" y2="100.4" stroke="rgba(31,37,48,0.45)" stroke-width="1.4" stroke-dasharray="4 3"/><line x1="204.2" y1="100.4" x2="204.2" y2="60.8" stroke="rgba(31,37,48,0.45)" stroke-width="1.4" stroke-dasharray="4 3"/><polyline points="16.1,31.1 125,140" fill="none" stroke="#2563c9" stroke-width="2.2" stroke-linejoin="round"/><polyline points="125,140 233.9,31.1" fill="none" stroke="#c8324a" stroke-width="2.2" stroke-linejoin="round"/><circle cx="125" cy="140" r="3.6" fill="#1f2530"/><text x="38" y="125.2" font-size="15" text-anchor="middle" fill="#2563c9">lutning −1</text><text x="212" y="125.2" font-size="15" text-anchor="middle" fill="#c8324a">lutning 1</text></svg>
:::

**Från höger** är $h > 0$ och grafen är linjen $y = x$. Då är $f(h) = h$ och
kvoten är

$$
\frac{h}{h} = 1
$$

**Från vänster** är $h < 0$ och grafen är linjen $y = -x$. Då är $f(h) = -h$ och
kvoten är

$$
\frac{-h}{h} = -1
$$

Kvoten är $1$ från höger och $-1$ från vänster, hur nära 0 vi än väljer $h$. Då
saknas gränsvärdet när $h \to 0$, så funktionen har ingen derivata i $x = 0$.
:::

Hörnet i grafen till ett absolutbelopp ligger där uttrycket innanför
beloppstecknen byter tecken. Grafen till $f(x) = |x - 3|$ har till exempel
hörnet i punkten $(3, 0)$, så den funktionen är inte deriverbar i $x = 3$.

::: exempel "Exempel 3 — Avläs deriverbarhet ur en graf (Grund)"
hjälpmedel: utan
**Figuren visar grafen till en funktion $f$. För vilka värden på $x$ är $f$ inte
deriverbar?**

::: figur
<svg viewBox="8 0 260 156" width="338" height="203" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="Grafen till en funktion. En rät linje stiger till punkten (−3, 4). Där börjar en rund båge som går ned till lägsta punkten (−1, 2) och upp till en öppen ring i (1, 4). Till höger börjar grafen i en fylld prick i (1, 2) och stiger."><line x1="21" y1="20" x2="21" y2="130" stroke="rgba(31,37,48,0.14)" stroke-width="1"/><line x1="46" y1="20" x2="46" y2="130" stroke="rgba(31,37,48,0.14)" stroke-width="1"/><line x1="71" y1="20" x2="71" y2="130" stroke="rgba(31,37,48,0.14)" stroke-width="1"/><line x1="96" y1="20" x2="96" y2="130" stroke="rgba(31,37,48,0.14)" stroke-width="1"/><line x1="121" y1="20" x2="121" y2="130" stroke="rgba(31,37,48,0.14)" stroke-width="1"/><line x1="171" y1="20" x2="171" y2="130" stroke="rgba(31,37,48,0.14)" stroke-width="1"/><line x1="196" y1="20" x2="196" y2="130" stroke="rgba(31,37,48,0.14)" stroke-width="1"/><line x1="221" y1="20" x2="221" y2="130" stroke="rgba(31,37,48,0.14)" stroke-width="1"/><line x1="246" y1="20" x2="246" y2="130" stroke="rgba(31,37,48,0.14)" stroke-width="1"/><line x1="16" y1="105" x2="253.5" y2="105" stroke="rgba(31,37,48,0.14)" stroke-width="1"/><line x1="16" y1="80" x2="253.5" y2="80" stroke="rgba(31,37,48,0.14)" stroke-width="1"/><line x1="16" y1="55" x2="253.5" y2="55" stroke="rgba(31,37,48,0.14)" stroke-width="1"/><line x1="16" y1="30" x2="253.5" y2="30" stroke="rgba(31,37,48,0.14)" stroke-width="1"/><text x="21" y="147" font-size="15.2" text-anchor="middle" fill="#1f2530">−5</text><text x="46" y="147" font-size="15.2" text-anchor="middle" fill="#1f2530">−4</text><text x="71" y="147" font-size="15.2" text-anchor="middle" fill="#1f2530">−3</text><text x="96" y="147" font-size="15.2" text-anchor="middle" fill="#1f2530">−2</text><text x="121" y="147" font-size="15.2" text-anchor="middle" fill="#1f2530">−1</text><text x="171" y="147" font-size="15.2" text-anchor="middle" fill="#1f2530">1</text><text x="196" y="147" font-size="15.2" text-anchor="middle" fill="#1f2530">2</text><text x="221" y="147" font-size="15.2" text-anchor="middle" fill="#1f2530">3</text><text x="140" y="109.5" font-size="15.2" text-anchor="end" fill="#1f2530">1</text><text x="140" y="59.5" font-size="15.2" text-anchor="end" fill="#1f2530">3</text><line x1="12" y1="130" x2="255" y2="130" stroke="#1f2530" stroke-width="1.6"/><polygon points="264,130 254,125.5 254,134.5" fill="#1f2530"/><line x1="146" y1="140" x2="146" y2="13" stroke="#1f2530" stroke-width="1.6"/><polygon points="146,4 141.5,14 150.5,14" fill="#1f2530"/><text x="264" y="147" font-size="15.2" text-anchor="end" fill="#1f2530"><tspan font-style="italic">x</tspan></text><text x="155" y="15" font-size="15.2" fill="#1f2530"><tspan font-style="italic">y</tspan></text><polyline points="21,80 71,30" fill="none" stroke="#2563c9" stroke-width="2.2" stroke-linejoin="round"/><polyline points="71,30 72.4,32.8 73.8,35.5 75.2,38.1 76.6,40.6 78,43.1 79.4,45.4 80.8,47.7 82.2,49.9 83.6,52.1 85,54.1 86.4,56.1 87.8,58 89.2,59.8 90.7,61.6 92.1,63.2 93.5,64.8 94.9,66.3 96.3,67.8 97.7,69.1 99.1,70.4 100.5,71.6 101.9,72.7 103.3,73.7 104.7,74.7 106.1,75.6 107.5,76.4 108.9,77.1 110.3,77.7 111.7,78.3 113.1,78.8 114.5,79.2 115.9,79.5 117.3,79.7 118.7,79.9 120.1,80 121.5,80 122.9,79.9 124.3,79.8 125.7,79.6 127.1,79.2 128.5,78.9 129.9,78.4 131.4,77.9 132.8,77.2 134.2,76.5 135.6,75.8 137,74.9 138.4,74 139.8,72.9 141.2,71.9 142.6,70.7 144,69.4 145.4,68.1 146.8,66.7 148.2,65.2 149.6,63.6 151,62 152.4,60.3 153.8,58.5 155.2,56.6 156.6,54.6 158,52.6 159.4,50.5 160.8,48.3 162.2,46 163.6,43.6 165,41.2 166.4,38.7 167.8,36.1 169.3,33.4" fill="none" stroke="#2563c9" stroke-width="2.2" stroke-linejoin="round"/><polyline points="171,80 172.1,80 173.1,80 174.2,79.9 175.3,79.8 176.4,79.7 177.4,79.6 178.5,79.4 179.6,79.3 180.6,79.1 181.7,78.9 182.8,78.6 183.9,78.3 184.9,78.1 186,77.8 187.1,77.4 188.1,77.1 189.2,76.7 190.3,76.3 191.4,75.9 192.4,75.4 193.5,74.9 194.6,74.4 195.6,73.9 196.7,73.4 197.8,72.8 198.9,72.2 199.9,71.6 201,71 202.1,70.3 203.1,69.7 204.2,69 205.3,68.2 206.4,67.5 207.4,66.7 208.5,65.9 209.6,65.1 210.6,64.3 211.7,63.4 212.8,62.5 213.9,61.6 214.9,60.7 216,59.8 217.1,58.8 218.1,57.8 219.2,56.8 220.3,55.7 221.4,54.6 222.4,53.6 223.5,52.4 224.6,51.3 225.6,50.1 226.7,49 227.8,47.8 228.9,46.5 229.9,45.3 231,44 232.1,42.7 233.1,41.4 234.2,40 235.3,38.7 236.4,37.3 237.4,35.9 238.5,34.4 239.6,33 240.6,31.5 241.7,30 242.8,28.5 243.9,26.9 244.9,25.3 246,23.8" fill="none" stroke="#2563c9" stroke-width="2.2" stroke-linejoin="round"/><circle cx="171" cy="30" r="3.6" fill="#fff" stroke="#2563c9" stroke-width="2"/><circle cx="171" cy="80" r="3.6" fill="#2563c9"/></svg>
:::

::: handskrift
typ: deriverbarhet
:::

::: textlosning
Vi följer grafen från vänster till höger och letar efter hörn, hopp och språng.

Då $x = -3$ hänger grafen ihop men byter riktning tvärt. Där har den ett hörn.

Då $x = -1$ har grafen sin lägsta punkt på bågen. Den är rund, och tangenten är
vågrät. Där är $f$ alltså deriverbar.

Då $x = 1$ slutar grafen i en öppen ring och fortsätter från en fylld prick på
en annan höjd. Där har den ett hopp.

**Svar:** $x = -3$ och $x = 1$
:::
:::

Ibland har en funktion olika uttryck i olika intervall. Då är det i skarven
mellan uttrycken som grafen kan ha ett hopp eller ett hörn. Vi undersöker först
om grafen hänger ihop i skarven och sedan om lutningen är densamma från båda
hållen.

::: exempel "Exempel 4 — Undersök en skarv (Avancerad)"
hjälpmedel: utan
**Funktionen $f$ ges av**

$$
f(x) = \begin{cases} x^2 + 1 & x \leq 2 \\ 7 - x & x > 2 \end{cases}
$$

**a) Är $f$ kontinuerlig i $x = 2$?**
**b) Är $f$ deriverbar i $x = 2$?**

::: handskrift
typ: skarvpunkt
:::

::: textlosning
**a)** Grafen hänger ihop om båda uttrycken ger samma värde då $x = 2$.

$$
2^2 + 1 = 5 \qquad \text{och} \qquad 7 - 2 = 5
$$

**Svar:** Ja, båda uttrycken ger värdet 5.

**b)** Vi jämför lutningen från vänster med lutningen från höger.

**Från vänster** gäller $f(x) = x^2 + 1$. Vi ställer upp ändringskvoten, där
$f(2) = 5$.

$$
\frac{f(2 + h) - f(2)}{h} = \frac{(2 + h)^2 + 1 - 5}{h}
$$

$$
= \frac{4 + 4h + h^2 + 1 - 5}{h} = \frac{4h + h^2}{h}
$$

$$
= \frac{h(4 + h)}{h} = 4 + h
$$

När $h \to 0$ går kvoten mot 4, så lutningen från vänster är 4.

**Från höger** är grafen den räta linjen $y = 7 - x$, med lutningen $-1$.

Lutningarna är olika, så grafen har ett hörn i punkten $(2, 5)$.

**Svar:** Nej, lutningen är 4 från vänster och $-1$ från höger.
:::
:::

Så här ser grafen ut. Den hänger ihop i skarven men har ett hörn där.

::: figur
<svg viewBox="8 0 258 198" width="361" height="277" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="Grafen till f. En parabelbåge stiger till punkten (2, 5), där den möter en rät linje som sjunker. Grafen har ett hörn i punkten."><line x1="22" y1="22" x2="22" y2="172" stroke="rgba(31,37,48,0.14)" stroke-width="1"/><line x1="98" y1="22" x2="98" y2="172" stroke="rgba(31,37,48,0.14)" stroke-width="1"/><line x1="136" y1="22" x2="136" y2="172" stroke="rgba(31,37,48,0.14)" stroke-width="1"/><line x1="174" y1="22" x2="174" y2="172" stroke="rgba(31,37,48,0.14)" stroke-width="1"/><line x1="212" y1="22" x2="212" y2="172" stroke="rgba(31,37,48,0.14)" stroke-width="1"/><line x1="250" y1="22" x2="250" y2="172" stroke="rgba(31,37,48,0.14)" stroke-width="1"/><line x1="14.4" y1="147" x2="250" y2="147" stroke="rgba(31,37,48,0.14)" stroke-width="1"/><line x1="14.4" y1="122" x2="250" y2="122" stroke="rgba(31,37,48,0.14)" stroke-width="1"/><line x1="14.4" y1="97" x2="250" y2="97" stroke="rgba(31,37,48,0.14)" stroke-width="1"/><line x1="14.4" y1="72" x2="250" y2="72" stroke="rgba(31,37,48,0.14)" stroke-width="1"/><line x1="14.4" y1="47" x2="250" y2="47" stroke="rgba(31,37,48,0.14)" stroke-width="1"/><line x1="14.4" y1="22" x2="250" y2="22" stroke="rgba(31,37,48,0.14)" stroke-width="1"/><text x="22" y="189" font-size="13" text-anchor="middle" fill="#1f2530">−1</text><text x="98" y="189" font-size="13" text-anchor="middle" fill="#1f2530">1</text><text x="136" y="189" font-size="13" text-anchor="middle" fill="#1f2530">2</text><text x="174" y="189" font-size="13" text-anchor="middle" fill="#1f2530">3</text><text x="212" y="189" font-size="13" text-anchor="middle" fill="#1f2530">4</text><text x="54" y="126.5" font-size="13" text-anchor="end" fill="#1f2530">2</text><text x="54" y="101.5" font-size="13" text-anchor="end" fill="#1f2530">3</text><text x="54" y="76.5" font-size="13" text-anchor="end" fill="#1f2530">4</text><text x="54" y="51.5" font-size="13" text-anchor="end" fill="#1f2530">5</text><text x="54" y="26.5" font-size="13" text-anchor="end" fill="#1f2530">6</text><line x1="12" y1="172" x2="253" y2="172" stroke="#1f2530" stroke-width="1.6"/><polygon points="262,172 252,167.5 252,176.5" fill="#1f2530"/><line x1="60" y1="182" x2="60" y2="15" stroke="#1f2530" stroke-width="1.6"/><polygon points="60,6 55.5,16 64.5,16" fill="#1f2530"/><text x="262" y="189" font-size="14" text-anchor="end" fill="#1f2530"><tspan font-style="italic">x</tspan></text><text x="69" y="17" font-size="14" fill="#1f2530"><tspan font-style="italic">y</tspan></text><polyline points="16.3,113.9 18,116.5 19.7,118.9 21.4,121.2 23.1,123.5 24.9,125.6 26.6,127.6 28.3,129.6 30,131.4 31.7,133.1 33.4,134.8 35.1,136.3 36.8,137.7 38.5,139 40.2,140.2 42,141.4 43.7,142.4 45.4,143.3 47.1,144.1 48.8,144.8 50.5,145.4 52.2,145.9 53.9,146.4 55.6,146.7 57.3,146.9 59.1,147 60.8,147 62.5,146.9 64.2,146.7 65.9,146.4 67.6,146 69.3,145.5 71,144.9 72.7,144.2 74.4,143.4 76.2,142.5 77.9,141.5 79.6,140.4 81.3,139.2 83,137.8 84.7,136.4 86.4,134.9 88.1,133.3 89.8,131.6 91.5,129.8 93.3,127.9 95,125.8 96.7,123.7 98.4,121.5 100.1,119.2 101.8,116.8 103.5,114.2 105.2,111.6 106.9,108.9 108.6,106 110.4,103.1 112.1,100.1 113.8,96.9 115.5,93.7 117.2,90.4 118.9,86.9 120.6,83.4 122.3,79.8 124,76 125.7,72.2 127.5,68.2 129.2,64.2 130.9,60 132.6,55.8 134.3,51.4 136,47" fill="none" stroke="#2563c9" stroke-width="2.2" stroke-linejoin="round"/><polyline points="136,47 242.4,117" fill="none" stroke="#2563c9" stroke-width="2.2" stroke-linejoin="round"/><circle cx="136" cy="47" r="3.6" fill="#2563c9"/><text x="125.4" y="132" font-size="14" fill="#2563c9"><tspan font-style="italic">y</tspan> = <tspan font-style="italic">x</tspan>² + 1</text><text x="179.7" y="58.3" font-size="14" fill="#2563c9"><tspan font-style="italic">y</tspan> = 7 − <tspan font-style="italic">x</tspan></text></svg>
:::

::: sammanfattning "Sammanfattning"

::: sampunkt "Kontinuerlig"
- **Kontinuerlig** i en punkt: grafen hänger ihop där.
- **Diskontinuerlig** i en punkt: grafen har till exempel ett hopp eller ett språng.
- **Hopp:** en öppen ring och en fylld prick på olika höjd.
- **Språng:** grafen går mot $+\infty$ eller $-\infty$, till exempel där en nämnare blir 0.
:::

::: sampunkt "Absolutbelopp"
- $|a|$ är avståndet mellan $a$ och 0. Det är aldrig negativt.
- $|a| = a$ om $a \geq 0$ och $|a| = -a$ om $a < 0$.
- $|x - 7| = 10$ ger två ekvationer: $x - 7 = 10$ och $x - 7 = -10$.
- Grafen till $|x|$ är ett V med ett hörn i origo.
:::

::: sampunkt "Inte deriverbar"
En funktion är inte deriverbar i ett språng, ett hopp eller ett hörn.

::: figur
<svg class="sam-skala" style="--sam-fig-h: 8.6em" viewBox="0 0 272 104" width="299" height="114" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="Tre grafer som inte är deriverbara i en punkt: ett språng, ett hopp och ett hörn."><text x="44" y="15" font-size="18" text-anchor="middle" fill="#1f2530">språng</text><text x="140" y="15" font-size="18" text-anchor="middle" fill="#1f2530">hopp</text><text x="228" y="15" font-size="18" text-anchor="middle" fill="#1f2530">hörn</text><line x1="2.2" y1="63" x2="78.2" y2="63" stroke="#1f2530" stroke-width="1.6"/><polygon points="87.2,63 77.2,58.5 77.2,67.5" fill="#1f2530"/><line x1="43" y1="96.2" x2="43" y2="36.3" stroke="#1f2530" stroke-width="1.6"/><polygon points="43,27.3 38.5,37.3 47.5,37.3" fill="#1f2530"/><polyline points="3.9,67.1 4.4,67.1 4.9,67.2 5.4,67.2 5.8,67.3 6.3,67.3 6.8,67.4 7.3,67.5 7.8,67.5 8.3,67.6 8.8,67.6 9.2,67.7 9.7,67.8 10.2,67.8 10.7,67.9 11.2,68 11.7,68.1 12.2,68.2 12.6,68.2 13.1,68.3 13.6,68.4 14.1,68.5 14.6,68.6 15.1,68.7 15.6,68.8 16,68.9 16.5,69 17,69.1 17.5,69.2 18,69.4 18.5,69.5 19,69.6 19.4,69.7 19.9,69.9 20.4,70 20.9,70.2 21.4,70.4 21.9,70.5 22.4,70.7 22.8,70.9 23.3,71.1 23.8,71.3 24.3,71.5 24.8,71.7 25.3,72 25.8,72.2 26.2,72.5 26.7,72.8 27.2,73.1 27.7,73.4 28.2,73.7 28.7,74.1 29.2,74.5 29.6,74.9 30.1,75.3 30.6,75.8 31.1,76.4 31.6,76.9 32.1,77.5 32.6,78.2 33,79 33.5,79.8 34,80.7 34.5,81.7 35,82.8 35.5,84.1 36,85.6 36.4,87.2 36.9,89.2 37.4,91.5 37.9,94.2" fill="none" stroke="#2563c9" stroke-width="2.2" stroke-linejoin="round"/><polyline points="48.1,31.8 48.6,34.5 49.1,36.8 49.6,38.8 50,40.4 50.5,41.9 51,43.2 51.5,44.3 52,45.3 52.5,46.2 53,47 53.4,47.8 53.9,48.5 54.4,49.1 54.9,49.6 55.4,50.2 55.9,50.7 56.4,51.1 56.8,51.5 57.3,51.9 57.8,52.3 58.3,52.6 58.8,52.9 59.3,53.2 59.8,53.5 60.2,53.8 60.7,54 61.2,54.3 61.7,54.5 62.2,54.7 62.7,54.9 63.2,55.1 63.6,55.3 64.1,55.5 64.6,55.6 65.1,55.8 65.6,56 66.1,56.1 66.6,56.3 67,56.4 67.5,56.5 68,56.6 68.5,56.8 69,56.9 69.5,57 70,57.1 70.4,57.2 70.9,57.3 71.4,57.4 71.9,57.5 72.4,57.6 72.9,57.7 73.4,57.8" fill="none" stroke="#2563c9" stroke-width="2.2" stroke-linejoin="round"/><line x1="98.3" y1="96" x2="171.5" y2="96" stroke="#1f2530" stroke-width="1.6"/><polygon points="180.5,96 170.5,91.5 170.5,100.5" fill="#1f2530"/><line x1="107" y1="103" x2="107" y2="36.8" stroke="#1f2530" stroke-width="1.6"/><polygon points="107,27.8 102.5,37.8 111.5,37.8" fill="#1f2530"/><polyline points="101.8,83.8 102.3,83.6 102.9,83.4 103.5,83.2 104,83 104.6,82.8 105.2,82.6 105.8,82.4 106.3,82.2 106.9,82 107.5,81.8 108.1,81.6 108.7,81.4 109.2,81.2 109.8,81 110.4,80.8 111,80.6 111.5,80.4 112.1,80.2 112.7,80 113.3,79.8 113.8,79.6 114.4,79.4 115,79.2 115.5,79 116.1,78.8 116.7,78.6 117.3,78.4 117.8,78.2 118.4,78 119,77.8 119.6,77.6 120.2,77.4 120.7,77.2 121.3,77 121.9,76.8 122.5,76.6 123,76.4 123.6,76.2 124.2,76 124.8,75.8 125.3,75.6 125.9,75.4 126.5,75.2 127,75 127.6,74.8 128.2,74.6 128.8,74.4 129.3,74.2 129.9,74 130.5,73.8 131.1,73.6 131.7,73.4 132.2,73.2 132.8,73 133.4,72.8 133.9,72.6 134.5,72.4 135.1,72.2 135.7,72 136.3,71.8 136.8,71.6 137.4,71.4 138,71.2 138.6,71 139.1,70.8 139.7,70.6 140.3,70.4 140.8,70.2 141.4,70 142,69.8" fill="none" stroke="#2563c9" stroke-width="2.2" stroke-linejoin="round"/><polyline points="143.1,50.5 143.5,50.5 144,50.5 144.4,50.4 144.9,50.4 145.3,50.4 145.8,50.4 146.3,50.3 146.7,50.3 147.2,50.3 147.7,50.2 148.1,50.2 148.6,50.1 149,50.1 149.5,50 149.9,50 150.4,49.9 150.9,49.8 151.3,49.8 151.8,49.7 152.3,49.6 152.7,49.5 153.2,49.4 153.6,49.3 154.1,49.2 154.6,49.1 155,49 155.5,48.9 155.9,48.8 156.4,48.7 156.8,48.6 157.3,48.5 157.8,48.4 158.2,48.2 158.7,48.1 159.2,48 159.6,47.8 160.1,47.7 160.5,47.6 161,47.4 161.4,47.3 161.9,47.1 162.4,46.9 162.8,46.8 163.3,46.6 163.8,46.4 164.2,46.3 164.7,46.1 165.1,45.9 165.6,45.7 166.1,45.5 166.5,45.4 167,45.2 167.4,45 167.9,44.8 168.3,44.5 168.8,44.3 169.3,44.1 169.7,43.9 170.2,43.7 170.7,43.5 171.1,43.2 171.6,43 172,42.8 172.5,42.5 172.9,42.3 173.4,42 173.9,41.8 174.3,41.5 174.8,41.3 175.3,41" fill="none" stroke="#2563c9" stroke-width="2.2" stroke-linejoin="round"/><circle cx="142" cy="69.8" r="3.6" fill="#2563c9"/><circle cx="142" cy="50.5" r="3.6" fill="#fff" stroke="#2563c9" stroke-width="2"/><line x1="187.4" y1="86" x2="260.9" y2="86" stroke="#1f2530" stroke-width="1.6"/><polygon points="269.9,86 259.9,81.5 259.9,90.5" fill="#1f2530"/><line x1="227" y1="92.6" x2="227" y2="52.1" stroke="#1f2530" stroke-width="1.6"/><polygon points="227,43.1 222.5,53.1 231.5,53.1" fill="#1f2530"/><polyline points="194,53 227,86" fill="none" stroke="#2563c9" stroke-width="2.2" stroke-linejoin="round"/><polyline points="227,86 260,53" fill="none" stroke="#2563c9" stroke-width="2.2" stroke-linejoin="round"/><circle cx="227" cy="86" r="3.6" fill="#2563c9"/></svg>
:::

- Deriverbar i en punkt betyder alltid kontinuerlig där, men inte tvärtom.
:::

::: sampunkt "Undersök en skarv"
1. Ger båda uttrycken samma värde i skarven? Då är funktionen **kontinuerlig** där.
2. Är lutningen dessutom densamma från vänster och höger? Då är den **deriverbar** där.
- Lutningen får vi med ändringskvoten eller, för en rät linje, som linjens $k$-värde.
:::

:::
