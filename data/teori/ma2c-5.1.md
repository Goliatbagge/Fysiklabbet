---
id: ma2c-5.1
title: Exponential- och potensekvationer
course: Matematik nivå 2c
chapter: Logaritmer
chapterNumber: 5
section: '5.1'
---

# Exponential- och potensekvationer

Ekvationerna $x^3 = 50$ och $3^x = 50$ är skrivna med samma tal och samma
variabel, men de löses på helt olika sätt. Det som avgör är **var variabeln
står**.

- I $x^3 = 50$ står variabeln i **basen**. Det är en **potensekvation**.
- I $3^x = 50$ står variabeln i **exponenten**. Det är en
  **exponentialekvation**.

## Potensekvationer

En ekvation där variabeln, oftast $x$, står i **basen** kallas
**potensekvation**. Exponenten är då ett känt tal. För att få $x$ ensamt drar vi
roten ur båda led, eller upphöjer båda led till exponentens invers. Det är samma
sak skrivet på två sätt, eftersom $\sqrt[n]{b} = b^{1/n}$.

::: formel "Lösa potensekvationer"
Ekvationen $x^n = b$, där $n$ är ett positivt heltal, löses så här:

- Är $n$ **udda** finns alltid en lösning, $x = \sqrt[n]{b}$.
- Är $n$ **jämnt** och $b > 0$ finns två lösningar, $x = \pm\sqrt[n]{b}$.
- Är $n$ **jämnt** och $b < 0$ saknas reella lösningar.
:::

Att en jämn exponent ger två lösningar beror på att minustecknen tar ut varandra
två och två. Till exempel är både $2^4$ och $(-2)^4$ lika med 16.

::: exempel "Exempel 1 — Lös potensekvationerna (Grund)"
hjälpmedel: räknare
**Lös ekvationen. Svara med två decimaler.<br>a)&nbsp;$x^7 = 860$&emsp;&emsp;b)&nbsp;$5x^4 = 400$**

::: handskrift
typ: potensekvation2c
:::

::: textlosning
**a)** Variabeln står i basen, så det är en potensekvation. Vi kan lösa den med
potenslagar eller med rottecken.

**Med potenslagar:** Vi upphöjer båda led till exponentens invers,
$\dfrac{1}{7}$:

$$
\left(x^7\right)^{1/7} = 860^{1/7}
$$

$$
x = 860^{1/7}
$$

$$
x = 2{,}625\ldots \approx 2{,}63
$$

**Med rottecken:** Vi drar sjunde roten ur båda led:

$$
x = \sqrt[7]{860}
$$

$$
x = 2{,}625\ldots \approx 2{,}63
$$

Exponenten 7 är udda, så det finns bara en lösning.

**Svar:** $x \approx 2{,}63$

**b)** Vi löser först ut potensen genom att dividera båda led med 5:

$$
\frac{5x^4}{\boldsymbol{5}} = \frac{400}{\boldsymbol{5}}
$$

$$
x^4 = 80
$$

Vi drar fjärde roten ur båda led. Exponenten 4 är jämn, så det finns en positiv
och en negativ lösning. Därför skriver vi $\pm$:

$$
x = \pm\sqrt[4]{80}
$$

$$
x = \pm 2{,}990\ldots \approx \pm 2{,}99
$$

**Svar:** $x \approx \pm 2{,}99$
:::
:::

## Exponentialekvationer

En ekvation där variabeln, oftast $x$, står i **exponenten** kallas
**exponentialekvation**. Ibland ser vi lösningen direkt. Ekvationen $2^x = 8$ har
lösningen $x = 3$, eftersom $2^3 = 8$.

Oftast går det inte så lätt. Vad är till exempel $x$ om $2^x = 12$? Vi vet att
$2^3 = 8$ och $2^4 = 16$, så $x$ måste ligga någonstans mellan 3 och 4. Men att dra
roten ur båda led hjälper inte när $x$ står i exponenten.

I nästa avsnitt inför vi logaritmer, och med dem kan vi lösa sådana ekvationer
med räkning. Tills dess löser vi dem **grafiskt**.

::: tips "Lösa en exponentialekvation grafiskt"
1. Rita graferna till båda leden, $y = \mathrm{VL}$ och $y = \mathrm{HL}$, till exempel i
   GeoGebra.
2. Ta fram **skärningspunkten** med verktyget *Skärning mellan två objekt*.
3. Läs av skärningspunktens $x$-koordinat. Den är lösningen.
:::

::: exempel "Exempel 2 — Lös exponentialekvationerna grafiskt (Grund)"
hjälpmedel: geogebra
**Lös ekvationen grafiskt. Svara med två decimaler.<br>a)&nbsp;$2^x = 12$&emsp;&emsp;b)&nbsp;$80 \cdot 0{,}75^x = 30$**

::: handskrift
typ: grafiskexponential
:::

::: textlosning
**a)** Vi ritar $y = 2^x$ och $y = 12$ och tar fram skärningspunkten.

::: figur
<svg viewBox="0 0 314 288.4" width="349" height="320" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="Kurvan y = 2 upphöjt till x stiger och skär den vågräta linjen y = 12 i punkten (3,58; 12). En streckad linje går från punkten ned till x-axeln."><line x1="110.8" y1="16" x2="110.8" y2="254" stroke="rgba(31,37,48,0.13)" stroke-width="1"/><line x1="158.8" y1="16" x2="158.8" y2="254" stroke="rgba(31,37,48,0.13)" stroke-width="1"/><line x1="206.8" y1="16" x2="206.8" y2="254" stroke="rgba(31,37,48,0.13)" stroke-width="1"/><line x1="254.8" y1="16" x2="254.8" y2="254" stroke="rgba(31,37,48,0.13)" stroke-width="1"/><line x1="62.8" y1="198" x2="298" y2="198" stroke="rgba(31,37,48,0.13)" stroke-width="1"/><line x1="62.8" y1="142" x2="298" y2="142" stroke="rgba(31,37,48,0.13)" stroke-width="1"/><line x1="62.8" y1="86" x2="298" y2="86" stroke="rgba(31,37,48,0.13)" stroke-width="1"/><line x1="62.8" y1="30" x2="298" y2="30" stroke="rgba(31,37,48,0.13)" stroke-width="1"/><line x1="34" y1="254" x2="302" y2="254" stroke="#1f2530" stroke-width="1.6"/><polygon points="310,254 301,249.5 301,258.5" fill="#1f2530"/><line x1="62.8" y1="262.4" x2="62.8" y2="13" stroke="#1f2530" stroke-width="1.6"/><polygon points="62.8,4 58.3,13 67.3,13" fill="#1f2530"/><text x="308" y="246" font-size="18" text-anchor="end" fill="#1f2530"><tspan font-style="italic">x</tspan></text><text x="71.8" y="15" font-size="18" text-anchor="start" fill="#1f2530"><tspan font-style="italic">y</tspan></text><text x="110.8" y="274" font-size="18" text-anchor="middle" fill="#1f2530">1</text><text x="158.8" y="274" font-size="18" text-anchor="middle" fill="#1f2530">2</text><text x="206.8" y="274" font-size="18" text-anchor="middle" fill="#1f2530">3</text><text x="254.8" y="274" font-size="18" text-anchor="middle" fill="#1f2530">4</text><text x="56.8" y="204" font-size="18" text-anchor="end" fill="#1f2530">4</text><text x="56.8" y="148" font-size="18" text-anchor="end" fill="#1f2530">8</text><text x="56.8" y="36" font-size="18" text-anchor="end" fill="#1f2530">16</text><line x1="62.8" y1="86" x2="298" y2="86" stroke="#4a7d3a" stroke-width="2.3"/><line x1="234.9" y1="86" x2="234.9" y2="254" stroke="#c8324a" stroke-width="1.6" stroke-dasharray="4 3"/><polyline points="38.8,244.1 41.3,243.7 43.8,243.4 46.2,243 48.7,242.6 51.2,242.2 53.7,241.7 56.2,241.3 58.7,240.8 61.1,240.3 63.6,239.8 66.1,239.3 68.6,238.8 71.1,238.2 73.5,237.7 76,237.1 78.5,236.4 81,235.8 83.5,235.1 86,234.4 88.4,233.7 90.9,233 93.4,232.2 95.9,231.4 98.4,230.6 100.8,229.7 103.3,228.9 105.8,227.9 108.3,227 110.8,226 113.3,225 115.7,223.9 118.2,222.8 120.7,221.7 123.2,220.5 125.7,219.3 128.1,218 130.6,216.7 133.1,215.4 135.6,213.9 138.1,212.5 140.6,211 143,209.4 145.5,207.8 148,206.1 150.5,204.3 153,202.5 155.4,200.6 157.9,198.7 160.4,196.7 162.9,194.6 165.4,192.4 167.9,190.2 170.3,187.8 172.8,185.4 175.3,182.9 177.8,180.3 180.3,177.7 182.7,174.9 185.2,172 187.7,169 190.2,165.9 192.7,162.7 195.2,159.3 197.6,155.9 200.1,152.3 202.6,148.6 205.1,144.7 207.6,140.8 210,136.6 212.5,132.3 215,127.9 217.5,123.3 220,118.5 222.5,113.6 224.9,108.5 227.4,103.2 229.9,97.7 232.4,91.9 234.9,86 237.3,79.9 239.8,73.6 242.3,67 244.8,60.1 247.3,53.1 249.8,45.7 252.2,38.1 254.7,30.3 257.2,22.1" fill="none" stroke="#2563c9" stroke-width="2.4" stroke-linejoin="round"/><circle cx="234.9" cy="86" r="4.2" fill="#c8324a"/><text x="228.4" y="73.4" font-size="18" text-anchor="end" fill="#c8324a">(3,58; 12)</text><text x="79.6" y="105.6" font-size="18" text-anchor="start" fill="#4a7d3a"><tspan font-style="italic">y</tspan> = 12</text><text x="158.8" y="175.6" font-size="18" text-anchor="end" fill="#2563c9"><tspan font-style="italic">y</tspan> = 2<tspan font-size="14.5" dy="-6" font-style="italic">x</tspan></text></svg>
:::

Skärningspunktens $x$-koordinat är cirka 3,58. Det stämmer med att lösningen
ska ligga mellan 3 och 4.

**Svar:** $x \approx 3{,}58$

**b)** Vi ritar $y = 80 \cdot 0{,}75^x$ och $y = 30$. Basen 0,75 är mindre än 1, så
kurvan faller.

::: figur
<svg viewBox="0 0 316 282" width="351" height="313" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="Kurvan y = 80 gånger 0,75 upphöjt till x faller och skär den vågräta linjen y = 30 i punkten (3,41; 30). En streckad linje går från punkten ned till x-axeln."><line x1="83" y1="16" x2="83" y2="246" stroke="rgba(31,37,48,0.13)" stroke-width="1"/><line x1="118" y1="16" x2="118" y2="246" stroke="rgba(31,37,48,0.13)" stroke-width="1"/><line x1="153" y1="16" x2="153" y2="246" stroke="rgba(31,37,48,0.13)" stroke-width="1"/><line x1="188" y1="16" x2="188" y2="246" stroke="rgba(31,37,48,0.13)" stroke-width="1"/><line x1="223" y1="16" x2="223" y2="246" stroke="rgba(31,37,48,0.13)" stroke-width="1"/><line x1="258" y1="16" x2="258" y2="246" stroke="rgba(31,37,48,0.13)" stroke-width="1"/><line x1="293" y1="16" x2="293" y2="246" stroke="rgba(31,37,48,0.13)" stroke-width="1"/><line x1="48" y1="196" x2="300" y2="196" stroke="rgba(31,37,48,0.13)" stroke-width="1"/><line x1="48" y1="146" x2="300" y2="146" stroke="rgba(31,37,48,0.13)" stroke-width="1"/><line x1="48" y1="96" x2="300" y2="96" stroke="rgba(31,37,48,0.13)" stroke-width="1"/><line x1="48" y1="46" x2="300" y2="46" stroke="rgba(31,37,48,0.13)" stroke-width="1"/><line x1="34" y1="246" x2="304" y2="246" stroke="#1f2530" stroke-width="1.6"/><polygon points="312,246 303,241.5 303,250.5" fill="#1f2530"/><line x1="48" y1="256" x2="48" y2="13" stroke="#1f2530" stroke-width="1.6"/><polygon points="48,4 43.5,13 52.5,13" fill="#1f2530"/><text x="310" y="238" font-size="18" text-anchor="end" fill="#1f2530"><tspan font-style="italic">x</tspan></text><text x="57" y="15" font-size="18" text-anchor="start" fill="#1f2530"><tspan font-style="italic">y</tspan></text><text x="83" y="266" font-size="18" text-anchor="middle" fill="#1f2530">1</text><text x="118" y="266" font-size="18" text-anchor="middle" fill="#1f2530">2</text><text x="188" y="266" font-size="18" text-anchor="middle" fill="#1f2530">4</text><text x="223" y="266" font-size="18" text-anchor="middle" fill="#1f2530">5</text><text x="258" y="266" font-size="18" text-anchor="middle" fill="#1f2530">6</text><text x="293" y="266" font-size="18" text-anchor="middle" fill="#1f2530">7</text><text x="42" y="202" font-size="18" text-anchor="end" fill="#1f2530">20</text><text x="42" y="152" font-size="18" text-anchor="end" fill="#1f2530">40</text><text x="42" y="102" font-size="18" text-anchor="end" fill="#1f2530">60</text><text x="42" y="52" font-size="18" text-anchor="end" fill="#1f2530">80</text><line x1="48" y1="171" x2="300" y2="171" stroke="#4a7d3a" stroke-width="2.3"/><line x1="167.3" y1="171" x2="167.3" y2="246" stroke="#c8324a" stroke-width="1.6" stroke-dasharray="4 3"/><polyline points="48,46 50.5,50.1 53,54.1 55.5,58 58,61.8 60.5,65.5 63,69.2 65.5,72.8 68,76.3 70.5,79.8 73,83.1 75.5,86.5 78,89.7 80.5,92.9 83,96 85.5,99.1 88,102 90.5,105 93,107.8 95.5,110.6 98,113.4 100.5,116.1 103,118.7 105.5,121.3 108,123.9 110.5,126.3 113,128.8 115.5,131.2 118,133.5 120.5,135.8 123,138 125.5,140.2 128,142.4 130.5,144.5 133,146.5 135.5,148.6 138,150.6 140.5,152.5 143,154.4 145.5,156.3 148,158.1 150.5,159.9 153,161.6 155.5,163.3 158,165 160.5,166.7 163,168.3 165.5,169.9 168,171.4 170.5,172.9 173,174.4 175.5,175.9 178,177.3 180.5,178.7 183,180.1 185.5,181.4 188,182.7 190.5,184 193,185.3 195.5,186.5 198,187.7 200.5,188.9 203,190.1 205.5,191.2 208,192.3 210.5,193.4 213,194.5 215.5,195.5 218,196.5 220.5,197.6 223,198.5 225.5,199.5 228,200.5 230.5,201.4 233,202.3 235.5,203.2 238,204 240.5,204.9 243,205.7 245.5,206.6 248,207.4 250.5,208.1 253,208.9 255.5,209.7 258,210.4 260.5,211.1 263,211.8 265.5,212.5 268,213.2 270.5,213.9 273,214.5 275.5,215.2 278,215.8 280.5,216.4 283,217 285.5,217.6 288,218.2 290.5,218.7 293,219.3" fill="none" stroke="#2563c9" stroke-width="2.4" stroke-linejoin="round"/><circle cx="167.3" cy="171" r="4.2" fill="#c8324a"/><text x="172.3" y="161" font-size="18" text-anchor="start" fill="#c8324a">(3,41; 30)</text><text x="60.3" y="191" font-size="18" text-anchor="start" fill="#4a7d3a"><tspan font-style="italic">y</tspan> = 30</text><text x="107.5" y="108.5" font-size="18" text-anchor="start" fill="#2563c9"><tspan font-style="italic">y</tspan> = 80 · 0,75<tspan font-size="14.5" dy="-6" font-style="italic">x</tspan></text></svg>
:::

Skärningspunktens $x$-koordinat är cirka 3,41.

Vi kontrollerar genom att sätta in $x = 3{,}41$ i vänstra ledet:

$$
80 \cdot 0{,}75^{3{,}41} = 29{,}99\ldots \approx 30
$$

Det stämmer.

**Svar:** $x \approx 3{,}41$
:::
:::

## Exponentiell förändring

När något ändras med lika många procent varje år, varje timme eller varje dygn är
förändringen **exponentiell**. Då multipliceras värdet med samma
förändringsfaktor varje gång.

::: formel "Exponentiell förändring"
$$
y = C \cdot a^x
$$

- *y* = värdet efter $x$ förändringar
- *C* = startvärdet
- *a* = förändringsfaktorn
- *x* = antalet förändringar, ofta tiden
:::

En ökning med 8 % ger förändringsfaktorn $1 + 0{,}08 = 1{,}08$. En minskning med
8 % ger $1 - 0{,}08 = 0{,}92$.

Vad som söks avgör vilken sorts ekvation vi får:

- Söks **förändringsfaktorn** $a$ står det obekanta i basen. Vi får en
  potensekvation.
- Söks **tiden** $x$ står det obekanta i exponenten. Vi får en
  exponentialekvation.

::: exempel "Exempel 3 — Aktier (Mellan)"
hjälpmedel: geogebra
**Du köper aktier för 12 000 kr. Fem år senare är de värda 27 000 kr.<br>a) Med hur många procent har värdet i genomsnitt ökat per år?<br>b) Hur lång tid efter köpet är aktierna värda 50 000 kr, om värdet fortsätter att öka på samma sätt?**

::: handskrift
typ: aktierna
:::

::: textlosning
**a)** Värdet ändras med lika många procent per år, så vi använder formeln för
exponentiell förändring:

$$
y = C \cdot a^x
$$

$$
\left[ \begin{array}{l}
y = 27\,000 \\
C = 12\,000 \\
x = 5
\end{array} \right]
$$

Insättning ger en ekvation där förändringsfaktorn $a$ är okänd:

$$
27\,000 = 12\,000 \cdot a^5
$$

Vi dividerar båda led med 12 000:

$$
\frac{27\,000}{\boldsymbol{12\,000}} = \frac{12\,000 \cdot a^5}{\boldsymbol{12\,000}}
$$

$$
2{,}25 = a^5
$$

Det obekanta står i basen, så det är en potensekvation. Vi drar femte roten ur
båda led:

$$
a = \sqrt[5]{2{,}25}
$$

$$
a = 1{,}1760\ldots \approx 1{,}176
$$

Ökningen är den del av förändringsfaktorn som överstiger 1:

$$
1{,}176 - 1 = 0{,}176 = 17{,}6\ \%
$$

**Svar:** Cirka 17,6 % per år

**b)** Nu är värdet 50 000 kr och förändringsfaktorn 1,176, och vi söker tiden
$x$. Vi använder samma formel, $y = C \cdot a^x$:

$$
\left[ \begin{array}{l}
y = 50\,000 \\
C = 12\,000 \\
a = 1{,}176
\end{array} \right]
$$

$$
50\,000 = 12\,000 \cdot 1{,}176^x
$$

Det obekanta står i exponenten, så det är en exponentialekvation. Vi ritar
$y = 50\,000$ och $y = 12\,000 \cdot 1{,}176^x$ och tar fram skärningspunkten.

::: figur
<svg viewBox="0 0 316.9 295.5" width="352" height="328" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="Kurvan y = 12 000 gånger 1,176 upphöjt till x stiger och skär den vågräta linjen y = 50 000 i punkten (8,8; 50 000). En streckad linje går från punkten ned till x-axeln."><line x1="120.3" y1="16" x2="120.3" y2="260.2" stroke="rgba(31,37,48,0.13)" stroke-width="1"/><line x1="162.3" y1="16" x2="162.3" y2="260.2" stroke="rgba(31,37,48,0.13)" stroke-width="1"/><line x1="204.3" y1="16" x2="204.3" y2="260.2" stroke="rgba(31,37,48,0.13)" stroke-width="1"/><line x1="246.3" y1="16" x2="246.3" y2="260.2" stroke="rgba(31,37,48,0.13)" stroke-width="1"/><line x1="288.3" y1="16" x2="288.3" y2="260.2" stroke="rgba(31,37,48,0.13)" stroke-width="1"/><line x1="78.3" y1="186.2" x2="300.9" y2="186.2" stroke="rgba(31,37,48,0.13)" stroke-width="1"/><line x1="78.3" y1="112.2" x2="300.9" y2="112.2" stroke="rgba(31,37,48,0.13)" stroke-width="1"/><line x1="78.3" y1="38.2" x2="300.9" y2="38.2" stroke="rgba(31,37,48,0.13)" stroke-width="1"/><line x1="72" y1="260.2" x2="304.9" y2="260.2" stroke="#1f2530" stroke-width="1.6"/><polygon points="312.9,260.2 303.9,255.7 303.9,264.7" fill="#1f2530"/><line x1="78.3" y1="269.5" x2="78.3" y2="13" stroke="#1f2530" stroke-width="1.6"/><polygon points="78.3,4 73.8,13 82.8,13" fill="#1f2530"/><text x="310.9" y="252.2" font-size="18" text-anchor="end" fill="#1f2530"><tspan font-style="italic">x</tspan></text><text x="87.3" y="15" font-size="18" text-anchor="start" fill="#1f2530"><tspan font-style="italic">y</tspan></text><text x="120.3" y="280.2" font-size="18" text-anchor="middle" fill="#1f2530">2</text><text x="162.3" y="280.2" font-size="18" text-anchor="middle" fill="#1f2530">4</text><text x="204.3" y="280.2" font-size="18" text-anchor="middle" fill="#1f2530">6</text><text x="246.3" y="280.2" font-size="18" text-anchor="middle" fill="#1f2530">8</text><text x="288.3" y="280.2" font-size="18" text-anchor="middle" fill="#1f2530">10</text><text x="72.3" y="192.2" font-size="18" text-anchor="end" fill="#1f2530">20 000</text><text x="72.3" y="118.2" font-size="18" text-anchor="end" fill="#1f2530">40 000</text><text x="72.3" y="44.2" font-size="18" text-anchor="end" fill="#1f2530">60 000</text><line x1="78.3" y1="75.2" x2="300.9" y2="75.2" stroke="#4a7d3a" stroke-width="2.3"/><line x1="263.1" y1="75.2" x2="263.1" y2="260.2" stroke="#c8324a" stroke-width="1.6" stroke-dasharray="4 3"/><polyline points="78.3,215.8 80.8,214.9 83.2,214.1 85.7,213.2 88.2,212.3 90.7,211.4 93.1,210.4 95.6,209.4 98.1,208.5 100.6,207.5 103,206.5 105.5,205.4 108,204.4 110.5,203.3 112.9,202.2 115.4,201.1 117.9,199.9 120.4,198.8 122.8,197.6 125.3,196.4 127.8,195.1 130.3,193.9 132.7,192.6 135.2,191.3 137.7,190 140.2,188.6 142.6,187.2 145.1,185.8 147.6,184.4 150.1,182.9 152.5,181.5 155,179.9 157.5,178.4 159.9,176.8 162.4,175.2 164.9,173.6 167.4,171.9 169.8,170.2 172.3,168.5 174.8,166.7 177.3,164.9 179.7,163 182.2,161.2 184.7,159.3 187.2,157.3 189.6,155.3 192.1,153.3 194.6,151.2 197.1,149.1 199.5,147 202,144.8 204.5,142.6 207,140.3 209.4,138 211.9,135.7 214.4,133.3 216.9,130.8 219.3,128.3 221.8,125.8 224.3,123.2 226.7,120.5 229.2,117.8 231.7,115.1 234.2,112.3 236.6,109.4 239.1,106.5 241.6,103.6 244.1,100.6 246.5,97.5 249,94.3 251.5,91.1 254,87.9 256.4,84.6 258.9,81.2 261.4,77.7 263.9,74.2 266.3,70.6 268.8,67 271.3,63.2 273.8,59.4 276.2,55.6 278.7,51.6 281.2,47.6 283.7,43.5 286.1,39.3 288.6,35.1 291.1,30.7 293.6,26.3" fill="none" stroke="#2563c9" stroke-width="2.4" stroke-linejoin="round"/><circle cx="263.1" cy="75.2" r="4.2" fill="#c8324a"/><text x="253.7" y="62.3" font-size="18" text-anchor="end" fill="#c8324a">(8,8; 50 000)</text><text x="86.7" y="100.4" font-size="18" text-anchor="start" fill="#4a7d3a"><tspan font-style="italic">y</tspan> = 50 000</text><text x="172.8" y="246.1" font-size="18" text-anchor="middle" fill="#2563c9"><tspan font-style="italic">y</tspan> = 12 000 · 1,176<tspan font-size="14.5" dy="-6" font-style="italic">x</tspan></text></svg>
:::

Skärningspunktens $x$-koordinat är cirka 8,8.

Det är rimligt. Efter 5 år är aktierna värda 27 000 kr, och på 4 år till blir det
nästan en fördubbling.

**Svar:** Efter cirka 8,8 år
:::
:::

I nästa exempel är startvärdet inte känt. Det gör ingenting, för vi behöver bara
veta hur stor del av det som är kvar.

::: exempel "Exempel 4 — Läkemedel i blodet (Avancerad)"
hjälpmedel: geogebra
**Mängden av ett läkemedel i blodet minskar med lika många procent varje timme. Efter 5 timmar är 30 % av mängden kvar.<br>a) Med hur många procent minskar mängden varje timme?<br>b) Efter hur lång tid är hälften av mängden kvar?**

::: handskrift
typ: lakemedelblod
:::

::: textlosning
**a)** Vi använder formeln för exponentiell förändring:

$$
y = C \cdot a^x
$$

Startmängden $C$ är okänd, men vi vet att 30 % av den är kvar efter 5 timmar. Då är
$y = 0{,}30C$ när $x = 5$:

$$
0{,}30C = C \cdot a^5
$$

Vi dividerar båda led med $C$, så att startmängden försvinner:

$$
\frac{0{,}30C}{\boldsymbol{C}} = \frac{C \cdot a^5}{\boldsymbol{C}}
$$

$$
0{,}30 = a^5
$$

Vi drar femte roten ur båda led:

$$
a = \sqrt[5]{0{,}30}
$$

$$
a = 0{,}7860\ldots \approx 0{,}786
$$

Varje timme är 78,6 % kvar av det som fanns timmen innan. Minskningen är

$$
1 - 0{,}786 = 0{,}214 = 21{,}4\ \%
$$

**Svar:** Cirka 21,4 % per timme

**b)** Vi räknar i procent av startmängden. Då är startvärdet 100, och hälften är
50. Formeln $y = C \cdot a^x$ ger

$$
50 = 100 \cdot 0{,}786^x
$$

Det är en exponentialekvation. Vi ritar $y = 50$ och $y = 100 \cdot 0{,}786^x$ och
tar fram skärningspunkten.

::: figur
<svg viewBox="0 0 313.3 285.6" width="348" height="317" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="Kurvan y = 100 gånger 0,786 upphöjt till x faller från 100 och skär den vågräta linjen y = 50 i punkten (2,9; 50). En streckad linje går från punkten ned till x-axeln."><line x1="90.1" y1="16" x2="90.1" y2="251.2" stroke="rgba(31,37,48,0.13)" stroke-width="1"/><line x1="127.1" y1="16" x2="127.1" y2="251.2" stroke="rgba(31,37,48,0.13)" stroke-width="1"/><line x1="164.1" y1="16" x2="164.1" y2="251.2" stroke="rgba(31,37,48,0.13)" stroke-width="1"/><line x1="201.1" y1="16" x2="201.1" y2="251.2" stroke="rgba(31,37,48,0.13)" stroke-width="1"/><line x1="238.1" y1="16" x2="238.1" y2="251.2" stroke="rgba(31,37,48,0.13)" stroke-width="1"/><line x1="275.1" y1="16" x2="275.1" y2="251.2" stroke="rgba(31,37,48,0.13)" stroke-width="1"/><line x1="53.1" y1="209.2" x2="297.3" y2="209.2" stroke="rgba(31,37,48,0.13)" stroke-width="1"/><line x1="53.1" y1="167.2" x2="297.3" y2="167.2" stroke="rgba(31,37,48,0.13)" stroke-width="1"/><line x1="53.1" y1="125.2" x2="297.3" y2="125.2" stroke="rgba(31,37,48,0.13)" stroke-width="1"/><line x1="53.1" y1="83.2" x2="297.3" y2="83.2" stroke="rgba(31,37,48,0.13)" stroke-width="1"/><line x1="53.1" y1="41.2" x2="297.3" y2="41.2" stroke="rgba(31,37,48,0.13)" stroke-width="1"/><line x1="42" y1="251.2" x2="301.3" y2="251.2" stroke="#1f2530" stroke-width="1.6"/><polygon points="309.3,251.2 300.3,246.7 300.3,255.7" fill="#1f2530"/><line x1="53.1" y1="259.6" x2="53.1" y2="13" stroke="#1f2530" stroke-width="1.6"/><polygon points="53.1,4 48.6,13 57.6,13" fill="#1f2530"/><text x="307.3" y="243.2" font-size="18" text-anchor="end" fill="#1f2530"><tspan font-style="italic">x</tspan></text><text x="62.1" y="15" font-size="18" text-anchor="start" fill="#1f2530"><tspan font-style="italic">y</tspan></text><text x="90.1" y="271.2" font-size="18" text-anchor="middle" fill="#1f2530">1</text><text x="127.1" y="271.2" font-size="18" text-anchor="middle" fill="#1f2530">2</text><text x="164.1" y="271.2" font-size="18" text-anchor="middle" fill="#1f2530">3</text><text x="201.1" y="271.2" font-size="18" text-anchor="middle" fill="#1f2530">4</text><text x="238.1" y="271.2" font-size="18" text-anchor="middle" fill="#1f2530">5</text><text x="275.1" y="271.2" font-size="18" text-anchor="middle" fill="#1f2530">6</text><text x="47.1" y="215.2" font-size="18" text-anchor="end" fill="#1f2530">20</text><text x="47.1" y="173.2" font-size="18" text-anchor="end" fill="#1f2530">40</text><text x="47.1" y="131.2" font-size="18" text-anchor="end" fill="#1f2530">60</text><text x="47.1" y="89.2" font-size="18" text-anchor="end" fill="#1f2530">80</text><text x="47.1" y="47.2" font-size="18" text-anchor="end" fill="#1f2530">100</text><line x1="53.1" y1="146.2" x2="297.3" y2="146.2" stroke="#4a7d3a" stroke-width="2.3"/><line x1="159.7" y1="146.2" x2="159.7" y2="251.2" stroke="#c8324a" stroke-width="1.6" stroke-dasharray="4 3"/><polyline points="53.1,41.2 55.6,44.6 58.1,47.9 60.6,51.2 63.1,54.4 65.6,57.6 68.1,60.7 70.5,63.7 73,66.8 75.5,69.7 78,72.6 80.5,75.5 83,78.3 85.5,81.1 88,83.9 90.5,86.6 93,89.2 95.5,91.8 98,94.4 100.5,96.9 103,99.4 105.4,101.8 107.9,104.2 110.4,106.6 112.9,108.9 115.4,111.2 117.9,113.5 120.4,115.7 122.9,117.9 125.4,120 127.9,122.1 130.4,124.2 132.9,126.2 135.4,128.3 137.8,130.2 140.3,132.2 142.8,134.1 145.3,136 147.8,137.8 150.3,139.7 152.8,141.4 155.3,143.2 157.8,145 160.3,146.7 162.8,148.3 165.3,150 167.8,151.6 170.3,153.2 172.7,154.8 175.2,156.4 177.7,157.9 180.2,159.4 182.7,160.9 185.2,162.3 187.7,163.7 190.2,165.2 192.7,166.5 195.2,167.9 197.7,169.2 200.2,170.6 202.7,171.9 205.2,173.1 207.6,174.4 210.1,175.6 212.6,176.8 215.1,178 217.6,179.2 220.1,180.4 222.6,181.5 225.1,182.6 227.6,183.7 230.1,184.8 232.6,185.9 235.1,186.9 237.6,188 240,189 242.5,190 245,191 247.5,191.9 250,192.9 252.5,193.8 255,194.8 257.5,195.7 260,196.6 262.5,197.4 265,198.3 267.5,199.2 270,200 272.5,200.8 274.9,201.6 277.4,202.4 279.9,203.2 282.4,204 284.9,204.7 287.4,205.5 289.9,206.2" fill="none" stroke="#2563c9" stroke-width="2.4" stroke-linejoin="round"/><circle cx="159.7" cy="146.2" r="4.2" fill="#c8324a"/><text x="164.1" y="137.8" font-size="18" text-anchor="start" fill="#c8324a">(2,9; 50)</text><text x="66" y="165.1" font-size="18" text-anchor="start" fill="#4a7d3a"><tspan font-style="italic">y</tspan> = 50</text><text x="103.1" y="83.2" font-size="18" text-anchor="start" fill="#2563c9"><tspan font-style="italic">y</tspan> = 100 · 0,786<tspan font-size="14.5" dy="-6" font-style="italic">x</tspan></text></svg>
:::

Skärningspunktens $x$-koordinat är cirka 2,9.

Det är rimligt. Efter 5 timmar är bara 30 % kvar, så hälften måste vara kvar
tidigare än så.

**Svar:** Efter cirka 2,9 timmar
:::
:::

::: sammanfattning "Sammanfattning"

::: sampunkt "Var står variabeln?"
- **Potensekvation:** i **basen**, till exempel $x^3 = 50$.
- **Exponentialekvation:** i **exponenten**, till exempel $3^x = 50$.
:::

::: sampunkt "Lösa potensekvationer"
- Lös först ut potensen, så att du får $x^n = b$.
- **Udda** $n$: $x = \sqrt[n]{b}$
- **Jämnt** $n$ och $b > 0$: $x = \pm\sqrt[n]{b}$
- **Jämnt** $n$ och $b < 0$: saknar reella lösningar
:::

::: sampunkt "Lösa exponentialekvationer grafiskt"
- Rita båda leden och läs av skärningspunktens **$x$-koordinat**.

::: figur
<svg style="--sam-fig-h: 11em" viewBox="0 0 242.8 146.8" width="270" height="163" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="Kurvan y = a upphöjt till x skär den vågräta linjen y = b. Från skärningspunkten går en streckad linje ned till x-axeln."><line x1="6" y1="131.2" x2="230.8" y2="131.2" stroke="#1f2530" stroke-width="1.6"/><polygon points="238.8,131.2 229.8,126.69999999999999 229.8,135.7" fill="#1f2530"/><line x1="24.4" y1="140.8" x2="24.4" y2="13" stroke="#1f2530" stroke-width="1.6"/><polygon points="24.4,4 19.9,13 28.9,13" fill="#1f2530"/><text x="236.8" y="123.2" font-size="18" text-anchor="end" fill="#1f2530"><tspan font-style="italic">x</tspan></text><text x="33.4" y="15" font-size="18" text-anchor="start" fill="#1f2530"><tspan font-style="italic">y</tspan></text><line x1="24.4" y1="67.2" x2="226.8" y2="67.2" stroke="#4a7d3a" stroke-width="2.3"/><line x1="177.1" y1="67.2" x2="177.1" y2="131.2" stroke="#c8324a" stroke-width="1.6" stroke-dasharray="4 3"/><polyline points="6,126.3 8.5,126.2 11,126 13.5,125.8 16,125.6 18.5,125.3 21,125.1 23.5,124.9 26,124.6 28.4,124.4 30.9,124.1 33.4,123.9 35.9,123.6 38.4,123.3 40.9,123 43.4,122.7 45.9,122.4 48.4,122 50.9,121.7 53.4,121.3 55.9,120.9 58.4,120.5 60.9,120.1 63.4,119.7 65.9,119.2 68.3,118.8 70.8,118.3 73.3,117.8 75.8,117.3 78.3,116.8 80.8,116.2 83.3,115.7 85.8,115.1 88.3,114.4 90.8,113.8 93.3,113.1 95.8,112.4 98.3,111.7 100.8,111 103.3,110.2 105.8,109.4 108.3,108.6 110.7,107.7 113.2,106.8 115.7,105.9 118.2,104.9 120.7,103.9 123.2,102.8 125.7,101.7 128.2,100.6 130.7,99.4 133.2,98.2 135.7,97 138.2,95.7 140.7,94.3 143.2,92.9 145.7,91.4 148.2,89.9 150.7,88.3 153.1,86.7 155.6,85 158.1,83.2 160.6,81.4 163.1,79.4 165.6,77.5 168.1,75.4 170.6,73.3 173.1,71 175.6,68.7 178.1,66.3 180.6,63.9 183.1,61.3 185.6,58.6 188.1,55.8 190.6,52.9 193,49.9 195.5,46.8 198,43.6 200.5,40.3 203,36.8 205.5,33.2 208,29.4 210.5,25.5 213,21.5" fill="none" stroke="#2563c9" stroke-width="2.4" stroke-linejoin="round"/><circle cx="177.1" cy="67.2" r="4.2" fill="#c8324a"/><text x="35.9" y="59.5" font-size="18" text-anchor="start" fill="#4a7d3a"><tspan font-style="italic">y</tspan> = <tspan font-style="italic">b</tspan></text><text x="35.9" y="97.9" font-size="18" text-anchor="start" fill="#2563c9"><tspan font-style="italic">y</tspan> = <tspan font-style="italic">a</tspan><tspan font-size="14.5" dy="-6" font-style="italic">x</tspan></text></svg>
:::
:::

::: sampunkt "Exponentiell förändring"
- $y = C \cdot a^x$, där $C$ är **startvärdet** och $a$ är **förändringsfaktorn**.
- Ökning med 5 %: $a = 1{,}05$. Minskning med 5 %: $a = 0{,}95$.
- Söks $a$: **potensekvation**. Söks tiden $x$: **exponentialekvation**.
:::
:::
