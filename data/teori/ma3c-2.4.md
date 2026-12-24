---
id: ma3c-2.4
title: Använda derivata
course: Matematik fortsättning nivå 1c
chapter: Derivatan
chapterNumber: 2
section: '2.4'
---

# Använda derivata

Vi vet att derivatan i en punkt är tangentens lutning där. I det här avsnittet
använder vi derivatan för att beskriva hur snabbt något ändras: en bils
sträcka, en temperatur eller en persons längd. Vi bestämmer också derivatan ur
en graf, ur en tabell och med GeoGebra.

## Tolka derivatan

En graf som lutar mycket visar något som ändras snabbt. Derivatan är därför en
**förändringshastighet**. Den talar om hur snabbt funktionens värde ändras just
i den punkten, alltså hur mycket det ändras per enhet på $x$-axeln.

Enheten visar vad derivatan betyder. Lutningen är en ändring i $y$-led
delad med en ändring i $x$-led, så derivatans enhet blir enheten för
funktionen per enheten för variabeln.

::: formel "Tolka $f(a)$ och $f'(a)$"
- $f(a)$ är funktionens **värde** då $x = a$. Enheten är funktionens enhet.
- $f'(a)$ är hur snabbt värdet **ändras** då $x = a$. Enheten är funktionens enhet per variabelns enhet.
:::

::: exempel "Exempel 1 — Tolka derivatan (Grund)"
hjälpmedel: utan
**En bil har kört $s(t)$ km efter $t$ timmar. Tolka med ord vad det betyder att<br>
a)&nbsp;$s(2) = 120$&emsp;&emsp;b)&nbsp;$s'(2) = 90$**

::: handskrift
typ: tolkaderivatabil
:::

::: textlosning
**a)** $s(2)$ är funktionens värde då $t = 2$. Funktionen är sträckan i
kilometer och $t$ är tiden i timmar.

**Svar:** Efter 2 timmar har bilen kört 120 km.

**b)** $s'(2)$ är derivatan då $t = 2$. Enheten är funktionens enhet, km, per
variabelns enhet, h. Det blir km/h, som är en hastighet.

**Svar:** Efter 2 timmar kör bilen med hastigheten 90 km/h.
:::
:::

Bilens medelhastighet under de 2 timmarna är $\dfrac{120}{2} = 60$ km/h. Derivatan är
i stället hastigheten just efter 2 timmar, det som hastighetsmätaren visar då.

## Derivatans tecken

Tecknet på derivatan visar om funktionen ökar eller minskar.

::: figur
<svg viewBox="4 4 252 174" width="365" height="252" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="Grafen till en funktion f som först stiger och sedan sjunker. Tre röda tangenter: till vänster lutar tangenten uppåt och derivatan är positiv, i toppen är tangenten vågrät och derivatan är noll, till höger lutar tangenten nedåt och derivatan är negativ."><line x1="8" y1="158" x2="245" y2="158" stroke="#1f2530" stroke-width="1.6"/><polygon points="254,158 244,153.5 244,162.5" fill="#1f2530"/><line x1="18" y1="170" x2="18" y2="17" stroke="#1f2530" stroke-width="1.6"/><polygon points="18,8 13.5,18 22.5,18" fill="#1f2530"/><text x="250" y="175" font-size="14" text-anchor="end" fill="#1f2530"><tspan font-style="italic">x</tspan></text><text x="26" y="20" font-size="14" fill="#1f2530"><tspan font-style="italic">y</tspan></text><polyline points="14.2,147.3 17.6,140.8 20.9,134.5 24.3,128.4 27.7,122.5 31,116.7 34.4,111.2 37.8,105.8 41.1,100.6 44.5,95.6 47.9,90.8 51.2,86.2 54.6,81.8 58,77.6 61.3,73.5 64.7,69.7 68.1,66 71.4,62.5 74.8,59.2 78.1,56.1 81.5,53.2 84.9,50.5 88.2,47.9 91.6,45.6 95,43.4 98.3,41.4 101.7,39.6 105.1,38 108.4,36.6 111.8,35.4 115.2,34.4 118.5,33.5 121.9,32.8 125.3,32.4 128.6,32.1 132,32 135.4,32.1 138.7,32.4 142.1,32.8 145.5,33.5 148.8,34.4 152.2,35.4 155.6,36.6 158.9,38 162.3,39.6 165.7,41.4 169,43.4 172.4,45.6 175.8,47.9 179.1,50.5 182.5,53.2 185.9,56.1 189.2,59.2 192.6,62.5 195.9,66 199.3,69.7 202.7,73.5 206,77.6 209.4,81.8 212.8,86.2 216.1,90.8 219.5,95.6 222.9,100.6 226.2,105.8 229.6,111.2 233,116.7 236.3,122.5 239.7,128.4 243.1,134.5 246.4,140.8 249.8,147.3" fill="none" stroke="#2563c9" stroke-width="2.2" stroke-linejoin="round"/><line x1="30.1" y1="112.8" x2="81.9" y2="47.2" stroke="#c8324a" stroke-width="2.2"/><line x1="95.9" y1="32" x2="168.1" y2="32" stroke="#c8324a" stroke-width="2.2"/><line x1="182.1" y1="47.2" x2="233.9" y2="112.8" stroke="#c8324a" stroke-width="2.2"/><circle cx="56" cy="80" r="3.6" fill="#2563c9"/><circle cx="132" cy="32" r="3.6" fill="#2563c9"/><circle cx="208" cy="80" r="3.6" fill="#2563c9"/><text x="69" y="98" font-size="14" fill="#1f2530"><tspan font-style="italic">f</tspan> ′(<tspan font-style="italic">x</tspan>) > 0</text><text x="132" y="54" font-size="14" text-anchor="middle" fill="#1f2530"><tspan font-style="italic">f</tspan> ′(<tspan font-style="italic">x</tspan>) = 0</text><text x="195" y="98" font-size="14" text-anchor="end" fill="#1f2530"><tspan font-style="italic">f</tspan> ′(<tspan font-style="italic">x</tspan>) &lt; 0</text></svg>
:::

- $f'(a) > 0$: tangenten lutar uppåt åt höger, och värdet **ökar** då $x = a$.
- $f'(a) < 0$: tangenten lutar nedåt åt höger, och värdet **minskar** då $x = a$.
- $f'(a) = 0$: tangenten är vågrät. Just då varken ökar eller minskar värdet.

Är en temperaturs derivata $-3$ °C/h sjunker temperaturen med 3 °C per timme.
Ordet *sjunker* ersätter minustecknet, så vi skriver inte "sjunker med
$-3$ °C per timme".

::: exempel "Exempel 2 — Derivatan ur en graf (Mellan)"
hjälpmedel: utan
**En drönare ska landa. Grafen visar höjden $h(t)$ m, där $t$ är tiden i
sekunder. Den röda linjen är tangent till grafen då $t = 4$.<br>
a) Bestäm $h'(4)$.<br>
b) Tolka med ord vad $h'(4)$ betyder.**

::: figur
<svg class="dia-bred" viewBox="4 -8 252 206" width="353" height="288" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="Drönarens höjd h i meter som funktion av tiden t i sekunder. Grafen börjar i 50 m och sjunker allt långsammare till 0 m efter 10 s. En röd tangent rör grafen då t = 4 och går genom punkterna (2, 30) och (7, 0)."><line x1="53" y1="26" x2="53" y2="176" stroke="rgba(31,37,48,0.14)" stroke-width="1"/><line x1="72" y1="26" x2="72" y2="176" stroke="rgba(31,37,48,0.14)" stroke-width="1"/><line x1="91" y1="26" x2="91" y2="176" stroke="rgba(31,37,48,0.14)" stroke-width="1"/><line x1="110" y1="26" x2="110" y2="176" stroke="rgba(31,37,48,0.14)" stroke-width="1"/><line x1="129" y1="26" x2="129" y2="176" stroke="rgba(31,37,48,0.14)" stroke-width="1"/><line x1="148" y1="26" x2="148" y2="176" stroke="rgba(31,37,48,0.14)" stroke-width="1"/><line x1="167" y1="26" x2="167" y2="176" stroke="rgba(31,37,48,0.14)" stroke-width="1"/><line x1="186" y1="26" x2="186" y2="176" stroke="rgba(31,37,48,0.14)" stroke-width="1"/><line x1="205" y1="26" x2="205" y2="176" stroke="rgba(31,37,48,0.14)" stroke-width="1"/><line x1="224" y1="26" x2="224" y2="176" stroke="rgba(31,37,48,0.14)" stroke-width="1"/><line x1="34" y1="146" x2="224" y2="146" stroke="rgba(31,37,48,0.14)" stroke-width="1"/><line x1="34" y1="116" x2="224" y2="116" stroke="rgba(31,37,48,0.14)" stroke-width="1"/><line x1="34" y1="86" x2="224" y2="86" stroke="rgba(31,37,48,0.14)" stroke-width="1"/><line x1="34" y1="56" x2="224" y2="56" stroke="rgba(31,37,48,0.14)" stroke-width="1"/><line x1="34" y1="26" x2="224" y2="26" stroke="rgba(31,37,48,0.14)" stroke-width="1"/><line x1="26" y1="176" x2="237" y2="176" stroke="#1f2530" stroke-width="1.6"/><polygon points="246,176 236,171.5 236,180.5" fill="#1f2530"/><line x1="34" y1="184" x2="34" y2="5" stroke="#1f2530" stroke-width="1.6"/><polygon points="34,-4 29.5,6 38.5,6" fill="#1f2530"/><text x="242" y="168" font-size="14" text-anchor="end" fill="#1f2530"><tspan font-style="italic">t</tspan></text><text x="246" y="193" font-size="14" text-anchor="end" fill="#1f2530">s</text><text x="42" y="7" font-size="14" fill="#1f2530"><tspan font-style="italic">h</tspan></text><text x="27" y="7" font-size="14" text-anchor="end" fill="#1f2530">m</text><text x="72" y="193" font-size="13" text-anchor="middle" fill="#1f2530">2</text><text x="110" y="193" font-size="13" text-anchor="middle" fill="#1f2530">4</text><text x="148" y="193" font-size="13" text-anchor="middle" fill="#1f2530">6</text><text x="186" y="193" font-size="13" text-anchor="middle" fill="#1f2530">8</text><text x="28" y="150.5" font-size="13" text-anchor="end" fill="#1f2530">10</text><text x="28" y="120.5" font-size="13" text-anchor="end" fill="#1f2530">20</text><text x="28" y="90.5" font-size="13" text-anchor="end" fill="#1f2530">30</text><text x="28" y="60.5" font-size="13" text-anchor="end" fill="#1f2530">40</text><text x="28" y="30.5" font-size="13" text-anchor="end" fill="#1f2530">50</text><polyline points="34,26 36.7,30.3 39.4,34.4 42.1,38.6 44.9,42.7 47.6,46.7 50.3,50.6 53,54.5 55.7,58.3 58.4,62.1 61.1,65.8 63.9,69.4 66.6,73 69.3,76.5 72,80 74.7,83.4 77.4,86.7 80.1,90 82.9,93.2 85.6,96.4 88.3,99.5 91,102.5 93.7,105.5 96.4,108.4 99.1,111.2 101.9,114 104.6,116.7 107.3,119.4 110,122 112.7,124.5 115.4,127 118.1,129.4 120.9,131.8 123.6,134.1 126.3,136.3 129,138.5 131.7,140.6 134.4,142.7 137.1,144.7 139.9,146.6 142.6,148.4 145.3,150.3 148,152 150.7,153.7 153.4,155.3 156.1,156.9 158.9,158.4 161.6,159.8 164.3,161.2 167,162.5 169.7,163.8 172.4,164.9 175.1,166.1 177.9,167.2 180.6,168.2 183.3,169.1 186,170 188.7,170.8 191.4,171.6 194.1,172.3 196.9,172.9 199.6,173.5 202.3,174 205,174.5 207.7,174.9 210.4,175.2 213.1,175.5 215.9,175.7 218.6,175.9 221.3,176 224,176" fill="none" stroke="#2563c9" stroke-width="2.2" stroke-linejoin="round"/><line x1="39.7" y1="55.4" x2="178.4" y2="186.8" stroke="#c8324a" stroke-width="2"/><circle cx="110" cy="122" r="3.6" fill="#2563c9"/><text x="67.3" y="62" font-size="14" text-anchor="start" fill="#2563c9"><tspan font-style="italic">h</tspan>(<tspan font-style="italic">t</tspan>)</text><text x="121.4" y="110" font-size="14" fill="#c8324a">tangent</text></svg>
<svg class="dia-smal" viewBox="4 -8 200 206" width="200" height="206" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" style="display:none" role="img" aria-label="Drönarens höjd h i meter som funktion av tiden t i sekunder. Grafen börjar i 50 m och sjunker allt långsammare till 0 m efter 10 s. En röd tangent rör grafen då t = 4 och går genom punkterna (2, 30) och (7, 0)."><line x1="42" y1="26" x2="42" y2="176" stroke="rgba(31,37,48,0.14)" stroke-width="1"/><line x1="58" y1="26" x2="58" y2="176" stroke="rgba(31,37,48,0.14)" stroke-width="1"/><line x1="74" y1="26" x2="74" y2="176" stroke="rgba(31,37,48,0.14)" stroke-width="1"/><line x1="90" y1="26" x2="90" y2="176" stroke="rgba(31,37,48,0.14)" stroke-width="1"/><line x1="106" y1="26" x2="106" y2="176" stroke="rgba(31,37,48,0.14)" stroke-width="1"/><line x1="122" y1="26" x2="122" y2="176" stroke="rgba(31,37,48,0.14)" stroke-width="1"/><line x1="138" y1="26" x2="138" y2="176" stroke="rgba(31,37,48,0.14)" stroke-width="1"/><line x1="154" y1="26" x2="154" y2="176" stroke="rgba(31,37,48,0.14)" stroke-width="1"/><line x1="170" y1="26" x2="170" y2="176" stroke="rgba(31,37,48,0.14)" stroke-width="1"/><line x1="186" y1="26" x2="186" y2="176" stroke="rgba(31,37,48,0.14)" stroke-width="1"/><line x1="26" y1="146" x2="186" y2="146" stroke="rgba(31,37,48,0.14)" stroke-width="1"/><line x1="26" y1="116" x2="186" y2="116" stroke="rgba(31,37,48,0.14)" stroke-width="1"/><line x1="26" y1="86" x2="186" y2="86" stroke="rgba(31,37,48,0.14)" stroke-width="1"/><line x1="26" y1="56" x2="186" y2="56" stroke="rgba(31,37,48,0.14)" stroke-width="1"/><line x1="26" y1="26" x2="186" y2="26" stroke="rgba(31,37,48,0.14)" stroke-width="1"/><line x1="18" y1="176" x2="193" y2="176" stroke="#1f2530" stroke-width="1.6"/><polygon points="202,176 192,171.5 192,180.5" fill="#1f2530"/><line x1="26" y1="184" x2="26" y2="5" stroke="#1f2530" stroke-width="1.6"/><polygon points="26,-4 21.5,6 30.5,6" fill="#1f2530"/><text x="198" y="168" font-size="14" text-anchor="end" fill="#1f2530"><tspan font-style="italic">t</tspan></text><text x="202" y="193" font-size="14" text-anchor="end" fill="#1f2530">s</text><text x="34" y="7" font-size="14" fill="#1f2530"><tspan font-style="italic">h</tspan></text><text x="19" y="7" font-size="14" text-anchor="end" fill="#1f2530">m</text><text x="58" y="193" font-size="13" text-anchor="middle" fill="#1f2530">2</text><text x="90" y="193" font-size="13" text-anchor="middle" fill="#1f2530">4</text><text x="122" y="193" font-size="13" text-anchor="middle" fill="#1f2530">6</text><text x="154" y="193" font-size="13" text-anchor="middle" fill="#1f2530">8</text><text x="20" y="150.5" font-size="13" text-anchor="end" fill="#1f2530">10</text><text x="20" y="120.5" font-size="13" text-anchor="end" fill="#1f2530">20</text><text x="20" y="90.5" font-size="13" text-anchor="end" fill="#1f2530">30</text><text x="20" y="60.5" font-size="13" text-anchor="end" fill="#1f2530">40</text><text x="20" y="30.5" font-size="13" text-anchor="end" fill="#1f2530">50</text><polyline points="26,26 28.3,30.3 30.6,34.4 32.9,38.6 35.1,42.7 37.4,46.7 39.7,50.6 42,54.5 44.3,58.3 46.6,62.1 48.9,65.8 51.1,69.4 53.4,73 55.7,76.5 58,80 60.3,83.4 62.6,86.7 64.9,90 67.1,93.2 69.4,96.4 71.7,99.5 74,102.5 76.3,105.5 78.6,108.4 80.9,111.2 83.1,114 85.4,116.7 87.7,119.4 90,122 92.3,124.5 94.6,127 96.9,129.4 99.1,131.8 101.4,134.1 103.7,136.3 106,138.5 108.3,140.6 110.6,142.7 112.9,144.7 115.1,146.6 117.4,148.4 119.7,150.3 122,152 124.3,153.7 126.6,155.3 128.9,156.9 131.1,158.4 133.4,159.8 135.7,161.2 138,162.5 140.3,163.8 142.6,164.9 144.9,166.1 147.1,167.2 149.4,168.2 151.7,169.1 154,170 156.3,170.8 158.6,171.6 160.9,172.3 163.1,172.9 165.4,173.5 167.7,174 170,174.5 172.3,174.9 174.6,175.2 176.9,175.5 179.1,175.7 181.4,175.9 183.7,176 186,176" fill="none" stroke="#2563c9" stroke-width="2.2" stroke-linejoin="round"/><line x1="30.8" y1="55.4" x2="147.6" y2="186.8" stroke="#c8324a" stroke-width="2"/><circle cx="90" cy="122" r="3.6" fill="#2563c9"/><text x="54" y="62" font-size="14" text-anchor="start" fill="#2563c9"><tspan font-style="italic">h</tspan>(<tspan font-style="italic">t</tspan>)</text><text x="99.6" y="110" font-size="14" fill="#c8324a">tangent</text></svg>
:::

::: handskrift
typ: derivatagraf
:::

::: textlosning
**a)** Derivatan $h'(4)$ är tangentens lutning. Vi läser av två punkter på
tangenten som ligger i rutnätets korsningar: $(2, 30)$ och $(7, 0)$.

$$
h'(4) = \frac{\Delta h}{\Delta t} = \frac{0 - 30}{7 - 2} = \frac{-30}{5} = -6
$$

Höjden är i meter och tiden i sekunder, så enheten är m/s.

**Svar:** $h'(4) = -6\ \mathrm{m/s}$

**b)** Derivatan är negativ, så höjden minskar.

**Svar:** Efter 4 sekunder sjunker drönaren med hastigheten 6 m/s.
:::
:::

## Uppskatta derivatan ur en tabell

Har vi bara mätvärden kan vi inte rita tangenten. Då använder vi en sekant i
stället. Bäst blir uppskattningen om sekantens två punkter ligger lika långt
från $x = a$, en på varje sida. Sekanten får då nästan samma lutning som
tangenten, som i figuren nedan.

::: figur
<svg viewBox="8 6 240 170" width="336" height="238" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="En kurva med en röd tangent i punkten där x = a och en grön sekant genom två punkter på kurvan som ligger lika långt från a, en på varje sida. Sekanten och tangenten är nästan parallella."><line x1="14" y1="152" x2="237" y2="152" stroke="#1f2530" stroke-width="1.6"/><polygon points="246,152 236,147.5 236,156.5" fill="#1f2530"/><line x1="24" y1="164" x2="24" y2="19" stroke="#1f2530" stroke-width="1.6"/><polygon points="24,10 19.5,20 28.5,20" fill="#1f2530"/><text x="242" y="169" font-size="14" text-anchor="end" fill="#1f2530"><tspan font-style="italic">x</tspan></text><text x="32" y="20" font-size="14" fill="#1f2530"><tspan font-style="italic">y</tspan></text><line x1="80.4" y1="140.4" x2="80.4" y2="152" stroke="rgba(31,37,48,0.45)" stroke-width="1.2" stroke-dasharray="3 3"/><line x1="141.5" y1="119.6" x2="141.5" y2="152" stroke="rgba(31,37,48,0.45)" stroke-width="1.2" stroke-dasharray="3 3"/><line x1="202.6" y1="60.7" x2="202.6" y2="152" stroke="rgba(31,37,48,0.45)" stroke-width="1.2" stroke-dasharray="3 3"/><polyline points="24,143 26.9,143 29.7,143 32.6,143 35.4,143 38.3,143 41.1,142.9 44,142.9 46.8,142.8 49.7,142.8 52.5,142.7 55.4,142.6 58.2,142.4 61.1,142.3 63.9,142.1 66.8,141.9 69.7,141.6 72.5,141.4 75.4,141 78.2,140.7 81.1,140.3 83.9,139.9 86.8,139.4 89.6,138.9 92.5,138.4 95.3,137.8 98.2,137.1 101,136.4 103.9,135.6 106.8,134.8 109.6,133.9 112.5,133 115.3,132 118.2,130.9 121,129.8 123.9,128.6 126.7,127.3 129.6,126 132.4,124.6 135.3,123.1 138.1,121.5 141,119.9 143.8,118.1 146.7,116.3 149.6,114.4 152.4,112.4 155.3,110.3 158.1,108.1 161,105.9 163.8,103.5 166.7,101 169.5,98.5 172.4,95.8 175.2,93 178.1,90.1 180.9,87.1 183.8,84 186.7,80.8 189.5,77.5 192.4,74.1 195.2,70.5 198.1,66.8 200.9,63 203.8,59.1 206.6,55 209.5,50.8 212.3,46.5 215.2,42 218,37.4 220.9,32.7 223.8,27.9" fill="none" stroke="#2563c9" stroke-width="2.2" stroke-linejoin="round"/><line x1="99.2" y1="144.9" x2="226.1" y2="68.9" stroke="#c8324a" stroke-width="2" stroke-dasharray="5 4"/><line x1="63.9" y1="151.1" x2="221.4" y2="48.4" stroke="#4a7d3a" stroke-width="2"/><circle cx="80.4" cy="140.4" r="3.6" fill="#2563c9"/><circle cx="141.5" cy="119.6" r="3.6" fill="#2563c9"/><circle cx="202.6" cy="60.7" r="3.6" fill="#2563c9"/><text x="141.5" y="169" font-size="14" text-anchor="middle" fill="#1f2530"><tspan font-style="italic">a</tspan></text><text x="167.3" y="77.7" font-size="14" text-anchor="end" fill="#4a7d3a">sekant</text><text x="149" y="136" font-size="14" fill="#c8324a">tangent</text></svg>
:::

::: exempel "Exempel 3 — Uppskatta derivatan (Mellan)"
hjälpmedel: utan
**Tabellen visar hur lång Alex var vid olika åldrar. Längden är $L(x)$ cm då
Alex är $x$ år.**

| $x$ (år) | 10 | 12 | 14 | 16 |
|---|---|---|---|---|
| $L(x)$ (cm) | 139 | 149 | 163 | 173 |

**a) Uppskatta $L'(14)$.**
**b) Tolka med ord vad $L'(14)$ betyder.**

::: handskrift
typ: derivatatabell
:::

::: textlosning
**a)** Åldrarna 12 och 16 år ligger lika långt från 14 år. Sekanten mellan dem
har nästan samma lutning som tangenten då $x = 14$.

$$
L'(14) \approx \frac{L(16) - L(12)}{16 - 12} = \frac{173 - 149}{16 - 12} = \frac{24}{4} = 6
$$

Längden är i centimeter och åldern i år, så enheten är cm/år.

**Svar:** $L'(14) \approx 6\ \mathrm{cm/år}$

**b)** Derivatan är positiv, så längden ökar.

**Svar:** När Alex är 14 år växer Alex med ungefär 6 cm per år.
:::
:::

## Beräkna derivatan med GeoGebra

När funktionen är given som en formel kan GeoGebra beräkna derivatan.

::: tips "Derivatan i GeoGebra"
1. Skriv in funktionen, till exempel `f(x)=0.3x^2-5`, och tryck Enter. GeoGebra använder **punkt** som decimaltecken.
2. Skriv `f'(5)` på nästa rad för derivatan då $x = 5$.
3. Skriv `f'(x)` för en formel för derivatan. GeoGebra ritar också derivatans graf.
4. Skriv `Lös(f'(x)=4.2)` för att få det $x$ där derivatan är 4,2.

- Skriv **utan mellanslag** runt räknetecken och likhetstecken. GeoGebra kan tolka ett
  mellanslag som ett gångertecken.
- Efter en **exponent** trycker du på högerpilen (→) på tangentbordet innan du skriver
  vidare. Annars hamnar resten i exponenten.
:::

::: exempel "Exempel 4 — Beräkna derivatan med GeoGebra (Mellan)"
hjälpmedel: geogebra
**En vårdag är temperaturen $f(x)$ °C, där $x$ är tiden i timmar efter klockan
06.00 och $f(x) = 0{,}3x^2 - 5$ för $0 \leq x \leq 8$.<br>
a) Beräkna $f'(5)$ med GeoGebra.<br>
b) Tolka med ord vad $f'(5)$ betyder.<br>
c) Vid vilket klockslag ökar temperaturen med 4,2 °C per timme?**

::: handskrift
typ: casderivata
:::

::: textlosning
**a)** Vi skriver in `f(x)=0.3x^2-5` och sedan `f'(5)`. GeoGebra svarar 3.
Enheten är funktionens enhet, °C, per variabelns enhet, h.

**Svar:** $f'(5) = 3$ °C/h

**b)** Tiden räknas från klockan 06.00, så $x = 5$ är klockan 11.00. Derivatan
är positiv, så temperaturen ökar.

**Svar:** Klockan 11.00 ökar temperaturen med 3 °C per timme.

**c)** Att temperaturen ökar med 4,2 °C per timme betyder att derivatan är 4,2.
Vi löser ekvationen

$$
f'(x) = 4{,}2
$$

med `Lös(f'(x)=4.2)`. GeoGebra svarar $x = 7$. Sju timmar efter klockan 06.00
är klockan 13.00.

**Svar:** Klockan 13.00
:::
:::

::: sammanfattning "Sammanfattning"

::: sampunkt "Tolka derivatan"
- $f(a)$ är funktionens **värde** då $x = a$.
- $f'(a)$ är hur snabbt värdet **ändras** just då.
- Enheten är funktionens enhet **per** variabelns enhet, till exempel km/h eller °C/h.
- $s(2) = 120$ är en sträcka, $s'(2) = 90$ är en hastighet.
:::

::: sampunkt "Derivatans tecken"
- Positiv derivata: värdet ökar. Negativ: värdet minskar.

::: figur
<svg class="sam-skala" style="--sam-fig-h: 9.5em" viewBox="4 4 252 181" width="290" height="208" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="Grafen till en funktion f som först stiger och sedan sjunker. Tre röda tangenter: till vänster lutar tangenten uppåt och derivatan är positiv, i toppen är tangenten vågrät och derivatan är noll, till höger lutar tangenten nedåt och derivatan är negativ."><line x1="8" y1="158" x2="245" y2="158" stroke="#1f2530" stroke-width="1.6"/><polygon points="254,158 244,153.5 244,162.5" fill="#1f2530"/><line x1="18" y1="170" x2="18" y2="17" stroke="#1f2530" stroke-width="1.6"/><polygon points="18,8 13.5,18 22.5,18" fill="#1f2530"/><text x="250" y="177" font-size="17" text-anchor="end" fill="#1f2530"><tspan font-style="italic">x</tspan></text><text x="26" y="20" font-size="17" fill="#1f2530"><tspan font-style="italic">y</tspan></text><polyline points="14.2,147.3 17.6,140.8 20.9,134.5 24.3,128.4 27.7,122.5 31,116.7 34.4,111.2 37.8,105.8 41.1,100.6 44.5,95.6 47.9,90.8 51.2,86.2 54.6,81.8 58,77.6 61.3,73.5 64.7,69.7 68.1,66 71.4,62.5 74.8,59.2 78.1,56.1 81.5,53.2 84.9,50.5 88.2,47.9 91.6,45.6 95,43.4 98.3,41.4 101.7,39.6 105.1,38 108.4,36.6 111.8,35.4 115.2,34.4 118.5,33.5 121.9,32.8 125.3,32.4 128.6,32.1 132,32 135.4,32.1 138.7,32.4 142.1,32.8 145.5,33.5 148.8,34.4 152.2,35.4 155.6,36.6 158.9,38 162.3,39.6 165.7,41.4 169,43.4 172.4,45.6 175.8,47.9 179.1,50.5 182.5,53.2 185.9,56.1 189.2,59.2 192.6,62.5 195.9,66 199.3,69.7 202.7,73.5 206,77.6 209.4,81.8 212.8,86.2 216.1,90.8 219.5,95.6 222.9,100.6 226.2,105.8 229.6,111.2 233,116.7 236.3,122.5 239.7,128.4 243.1,134.5 246.4,140.8 249.8,147.3" fill="none" stroke="#2563c9" stroke-width="2.2" stroke-linejoin="round"/><line x1="30.1" y1="112.8" x2="81.9" y2="47.2" stroke="#c8324a" stroke-width="2.2"/><line x1="95.9" y1="32" x2="168.1" y2="32" stroke="#c8324a" stroke-width="2.2"/><line x1="182.1" y1="47.2" x2="233.9" y2="112.8" stroke="#c8324a" stroke-width="2.2"/><circle cx="56" cy="80" r="3.6" fill="#2563c9"/><circle cx="132" cy="32" r="3.6" fill="#2563c9"/><circle cx="208" cy="80" r="3.6" fill="#2563c9"/><text x="68" y="100" font-size="17" fill="#1f2530"><tspan font-style="italic">f</tspan> ′ > 0</text><text x="132" y="56" font-size="17" text-anchor="middle" fill="#1f2530"><tspan font-style="italic">f</tspan> ′ = 0</text><text x="196" y="100" font-size="17" text-anchor="end" fill="#1f2530"><tspan font-style="italic">f</tspan> ′ &lt; 0</text></svg>
:::
:::

::: sampunkt "Ur en graf eller en tabell"
- **Graf med tangent:** läs av två punkter på tangenten och beräkna lutningen.
- **Tabell:** ta en sekant mellan punkterna på var sin sida om $x = a$, lika långt från $a$. Dess lutning är ungefär $f'(a)$.
:::

::: sampunkt "I GeoGebra"
- Skriv in $f(x)$ med **punkt** som decimaltecken.
- `f'(5)` ger derivatan då $x = 5$.
- `f'(x)` ger en formel för derivatan.
- `Lös(f'(x)=3)` ger det $x$ där derivatan är 3.
:::

:::
