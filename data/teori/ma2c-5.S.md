---
id: ma2c-5.S
title: Sammanfattning
course: Matematik nivå 2c
chapter: Logaritmer
chapterNumber: 5
section: '5.S'
---

# Sammanfattning: Logaritmer

Det här kapitlet handlade om ekvationer där variabeln står i exponenten, och om
logaritmer, som vi behöver för att lösa dem. Du har löst potensekvationer med rötter
och exponentialekvationer grafiskt. Sedan har du lärt dig vad en tiologaritm är,
bevisat de tre logaritmlagarna och använt dem för att lösa ekvationer. Med
logaritmer har du räknat ut hur lång tid en exponentiell förändring tar och
arbetat med pH-skalan. Till sist har du räknat med logaritmer som har andra
baser än 10.

## Begrepp att kunna

**Ekvationer**

- **potensekvation**: en ekvation där variabeln står i basen, till exempel
  $x^3 = 40$.
- **exponentialekvation**: en ekvation där variabeln står i exponenten, till exempel
  $3^x = 40$.
- **logaritmekvation**: en ekvation där variabeln står inuti en logaritm, till exempel
  $\lg x = 4$.
- **falsk rot**: en lösning som dyker upp under räkningen men som inte är en lösning
  till den ursprungliga ekvationen.

**Logaritmer**

- **tiopotens**: en potens med basen 10.
- **tiologaritm**: $\lg a$ är det tal som 10 ska upphöjas till för att det ska bli $a$.
- **logaritmform och potensform**: två sätt att skriva samma sak. $\lg 100 = 2$ är
  logaritmform och $10^2 = 100$ är potensform.
- **logaritmera båda led**: ta tiologaritmen av båda leden i en ekvation.
- **logaritm med basen $a$**: $\log_a b$ är det tal som $a$ ska upphöjas till för att
  det ska bli $b$.

**Exponentiell förändring**

- **exponentiell förändring**: värdet ändras med lika många procent varje gång, till
  exempel varje år.
- **startvärde**: värdet från början, $C$.
- **förändringsfaktor**: talet som värdet multipliceras med varje gång, $a$.
- **halveringstid**: den tid det tar tills hälften är kvar.

**Skalor**

- **logaritmisk skala**: en skala där varje steg betyder att storheten blir tio gånger
  så stor eller tio gånger så liten.
- **pH**: en logaritmisk skala för hur sur en vattenlösning är.

## Formler

::: formel "Potensekvationer"
Ekvationen $x^n = b$, där $n$ är ett positivt heltal:

- Är $n$ **udda** finns alltid en lösning, $x = \sqrt[n]{b}$.
- Är $n$ **jämnt** och $b > 0$ finns två lösningar, $x = \pm\sqrt[n]{b}$.
- Är $n$ **jämnt** och $b < 0$ saknas reella lösningar.
:::

::: formel "Definition av tiologaritm"
$$
\lg a = x \iff 10^x = a
$$

Talet $a$ måste vara större än 0.
:::

::: formel "Skriva ett tal med basen 10"
$$
a = 10^{\lg a}
$$

Talet $a$ måste vara större än 0.
:::

::: formel "Logaritmlagarna"
Första logaritmlagen:

$$
\lg x + \lg y = \lg xy
$$

Andra logaritmlagen:

$$
\lg x - \lg y = \lg \frac{x}{y}
$$

Tredje logaritmlagen:

$$
\lg x^p = p \cdot \lg x
$$

Lagarna gäller när $x > 0$ och $y > 0$.
:::

::: formel "Exponentiell förändring"
$$
y = C \cdot a^x
$$

- *y* = värdet efter $x$ förändringar
- *C* = startvärdet
- *a* = förändringsfaktorn
- *x* = antalet förändringar, ofta tiden
:::

::: formel "pH"
$$
\mathrm{pH} = -\lg c
$$

- *c* = koncentrationen av vätejoner, som talet framför enheten mol/dm³
:::

::: formel "Logaritm med basen $a$"
$$
a^x = b \iff x = \log_a b
$$

- *a* = basen, ett positivt tal som inte är 1
- *b* = talet, som måste vara positivt
:::

::: formel "Grundsambandet"
$$
a^{\log_a b} = b
$$
:::

::: formel "Byte till tiologaritmer"
$$
\log_a b = \frac{\lg b}{\lg a}
$$
:::

::: formel "Logaritmlagarna med basen $a$"
$$
\log_a x + \log_a y = \log_a xy
$$

$$
\log_a x - \log_a y = \log_a \frac{x}{y}
$$

$$
\log_a x^p = p \cdot \log_a x
$$

Lagarna gäller när $x > 0$ och $y > 0$, och när alla logaritmer har samma bas.
:::

## Samband och metoder

**Lösa potensekvationer**

- **Lös ut potensen först** och dra sedan roten ur båda led. $2x^3 = 250$ blir
  $x^3 = 125$, och $x = \sqrt[3]{125} = 5$.
- **Jämn exponent ger två lösningar**, eftersom minustecknen tar ut varandra två och
  två. $x^4 = 81$ har lösningarna $x = \pm 3$.
- **En jämn potens är aldrig negativ.** Därför saknar $x^4 = -81$ reella lösningar.

**Räkna med tiologaritmer**

- **Bestäm utan räknare:** skriv talet som en tiopotens och läs av exponenten.
  $\lg 100\,000 = \lg 10^5 = 5$.
- **Uppskatta:** 700 ligger mellan $10^2$ och $10^3$. Därför ligger $\lg 700$ mellan
  2 och 3.
- **Bara positiva tal har en logaritm**, eftersom en potens med basen 10 aldrig är 0
  och aldrig negativ. Logaritmen själv kan däremot vara negativ:
  $\lg 0{,}001 = -3$.
- **Exakt eller avrundat:** $8 = 10^{\lg 8}$ är exakt. $8 \approx 10^{0{,}90}$ är
  avrundat.
- **Slå ihop logaritmer:** $\lg 5 + \lg 20 = \lg 100 = 2$ och
  $\lg 700 - \lg 7 = \lg 100 = 2$.
- **Det finns ingen lag för $\lg(x + y)$.** Uttrycket är inte lika med $\lg x + \lg y$.
- **Bevisa en logaritmlag:** skriv samma tal som en tiopotens på två sätt.
  Produkten $xy$ är både $10^{\lg x} \cdot 10^{\lg y} = 10^{\lg x + \lg y}$ och
  $10^{\lg xy}$. Baserna är lika, så exponenterna måste vara lika.

**Lösa exponentialekvationer**

- **Grafiskt:** rita $y = \mathrm{VL}$ och $y = \mathrm{HL}$. Skärningspunktens
  *x*-koordinat är lösningen.
- **Med basen 10:** skriv båda led med basen 10 och sätt exponenterna lika.
  $6^x = 20$ blir $10^{x \cdot \lg 6} = 10^{\lg 20}$ och sedan
  $x \cdot \lg 6 = \lg 20$. Lösningen är
  $x = \dfrac{\lg 20}{\lg 6} \approx 1{,}67$.
- **Med tredje logaritmlagen:** lös ut potensen, logaritmera båda led och flytta ner
  exponenten. $4 \cdot 7^x = 60$ löses så här:

$$
7^x = 15
$$

$$
\lg 7^x = \lg 15
$$

$$
x \cdot \lg 7 = \lg 15
$$

$$
x = \frac{\lg 15}{\lg 7} \approx 1{,}39
$$

- **Är svaret rimligt?** 15 ligger mellan $7^1 = 7$ och $7^2 = 49$, så lösningen ska
  ligga mellan 1 och 2.
- **Variabeln i båda leden:** dividera så att det blir en enda potens.
  $2 \cdot 6^x = 5 \cdot 3^x$ blir $\dfrac{6^x}{3^x} = \dfrac{5}{2}$, alltså
  $2^x = 2{,}5$. Lösningen är $x = \dfrac{\lg 2{,}5}{\lg 2} \approx 1{,}32$.

**Lösa logaritmekvationer**

- **En logaritm:** skriv om till potensform. Det som står inuti logaritmen är lika med
  10 upphöjt till det andra ledet. $\lg 2x = 1{,}5$ blir $2x = 10^{1{,}5}$, så
  $x \approx 15{,}8$.
- **Flera logaritmer:** skriv varje led som en enda logaritm och sätt det som står
  inuti lika. $\lg x + \lg 4 = \lg 28$ blir $\lg 4x = \lg 28$. Då är $4x = 28$ och
  $x = 7$.
- **Pröva lösningarna** i den ursprungliga ekvationen. $\lg x + \lg(x + 9) = 1$ blir
  $x(x + 9) = 10$, som har lösningarna $x_1 = -10$ och $x_2 = 1$. Men $\lg(-10)$
  finns inte, så $x_1 = -10$ är en falsk rot. Lösningen är $x = 1$.

**Räkna med exponentiell förändring**

- **Förändringsfaktor:** en ökning med 4 % ger $a = 1{,}04$. En minskning med 15 % ger
  $a = 1 - 0{,}15 = 0{,}85$.
- **Söks förändringsfaktorn** får vi en potensekvation. Ökar ett värde från 1 000 till
  1 331 på 3 år är $1\,331 = 1\,000 \cdot a^3$. Då är $a = \sqrt[3]{1{,}331} = 1{,}1$,
  och ökningen är 10 % per år.
- **Söks tiden** får vi en exponentialekvation. En ort har 8 000 invånare, och antalet
  ökar med 5 % per år. När är antalet 10 000?
  1. **Ställ upp ekvationen:** $10\,000 = 8\,000 \cdot 1{,}05^x$.
  2. **Lös ut potensen:** $1{,}25 = 1{,}05^x$.
  3. **Logaritmera båda led**, $\lg 1{,}25 = \lg 1{,}05^x$, och flytta ner exponenten,
     $\lg 1{,}25 = x \cdot \lg 1{,}05$.
  4. **Lös ut $x$ och tolka svaret:** $x = \dfrac{\lg 1{,}25}{\lg 1{,}05} \approx 4{,}6$.
     Antalet är 10 000 efter cirka 4,6 år.
- **Hela år eller inte?** Betalas ränta ut en gång om året ändras beloppet bara då. Blir
  svaret $x \approx 4{,}6$ är beloppet tillräckligt stort först efter 5 år.
- **Okänt startvärde** divideras bort. Är 20 % kvar är $0{,}20C = C \cdot a^x$, alltså
  $0{,}20 = a^x$.
- **Halveringstid:** räkna tiden i halveringstider. Då är $a = 0{,}5$. Ett ämne har
  halveringstiden 8,0 dygn, och 20 % är kvar. Ekvationen $0{,}20 = 0{,}5^x$ ger
  $x = \dfrac{\lg 0{,}20}{\lg 0{,}5} = 2{,}32\ldots$ halveringstider. Tiden är
  $2{,}32\ldots \cdot 8{,}0$ dygn, alltså cirka 19 dygn.

**Logaritmiska skalor**

- **Från koncentration till pH:** $c = 10^{-3}$ ger
  $\mathrm{pH} = -\lg 10^{-3} = 3$.
- **Från pH till koncentration:** $c = 10^{-\mathrm{pH}}$. Med pH 2,5 är
  $c = 10^{-2{,}5}$, alltså cirka 0,0032 mol/dm³.
- **Lågt pH-värde** betyder sur lösning med många vätejoner.
- **Jämföra:** varje steg betyder tio gånger. Från pH 5 till pH 3 är det två steg, så
  koncentrationen av vätejoner är $10^2 = 100$ gånger så stor vid pH 3.
- **Decibelskalan** för ljud är också logaritmisk, men där är det 10 dB som betyder tio
  gånger så stor ljudintensitet.

**Räkna med andra baser**

- **Bestäm utan räknare:** fråga vad basen ska upphöjas till. $\log_2 64 = 6$, eftersom
  $2^6 = 64$. $\log_5 \dfrac{1}{25} = -2$, eftersom $5^{-2} = \dfrac{1}{25}$.
- **Tiologaritmen** $\lg b$ är samma sak som $\log_{10} b$.
- **Grundsambandet** kräver samma bas i potensen och logaritmen: $4^{\log_4 9} = 9$.
- **Exponentialekvation:** $6^x = 20$ har den exakta lösningen $x = \log_6 20$.
  Närmevärdet fås med tiologaritmer:
  $\log_6 20 = \dfrac{\lg 20}{\lg 6} \approx 1{,}67$.
- **Lagarna gäller för alla baser**, om alla logaritmer har samma bas:
  $\log_8 2 + \log_8 32 = \log_8 64$, som är 2.
- **Logaritmekvation:** skriv om till potensform med samma bas. $\log_3 (x - 1) = 2$
  blir $x - 1 = 3^2$, så $x = 10$.
- **Flera logaritmer:** slå ihop dem först. $\log_6 x + \log_6 4 = 2$ blir
  $\log_6 4x = 2$. Då är $4x = 6^2 = 36$ och $x = 9$.

## Figurer värda att minnas

Ekvationen $2^x = 12$ löst grafiskt. Skärningspunktens *x*-koordinat är lösningen:

::: figur
<svg viewBox="0 0 314 288.4" width="349" height="320" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="Kurvan y = 2 upphöjt till x stiger och skär den vågräta linjen y = 12 i punkten (3,58; 12). En streckad linje går från punkten ned till x-axeln."><line x1="110.8" y1="16" x2="110.8" y2="254" stroke="rgba(31,37,48,0.13)" stroke-width="1"/><line x1="158.8" y1="16" x2="158.8" y2="254" stroke="rgba(31,37,48,0.13)" stroke-width="1"/><line x1="206.8" y1="16" x2="206.8" y2="254" stroke="rgba(31,37,48,0.13)" stroke-width="1"/><line x1="254.8" y1="16" x2="254.8" y2="254" stroke="rgba(31,37,48,0.13)" stroke-width="1"/><line x1="62.8" y1="198" x2="298" y2="198" stroke="rgba(31,37,48,0.13)" stroke-width="1"/><line x1="62.8" y1="142" x2="298" y2="142" stroke="rgba(31,37,48,0.13)" stroke-width="1"/><line x1="62.8" y1="86" x2="298" y2="86" stroke="rgba(31,37,48,0.13)" stroke-width="1"/><line x1="62.8" y1="30" x2="298" y2="30" stroke="rgba(31,37,48,0.13)" stroke-width="1"/><line x1="34" y1="254" x2="302" y2="254" stroke="#1f2530" stroke-width="1.6"/><polygon points="310,254 301,249.5 301,258.5" fill="#1f2530"/><line x1="62.8" y1="262.4" x2="62.8" y2="13" stroke="#1f2530" stroke-width="1.6"/><polygon points="62.8,4 58.3,13 67.3,13" fill="#1f2530"/><text x="308" y="246" font-size="18" text-anchor="end" fill="#1f2530"><tspan font-style="italic">x</tspan></text><text x="71.8" y="15" font-size="18" text-anchor="start" fill="#1f2530"><tspan font-style="italic">y</tspan></text><text x="110.8" y="274" font-size="18" text-anchor="middle" fill="#1f2530">1</text><text x="158.8" y="274" font-size="18" text-anchor="middle" fill="#1f2530">2</text><text x="206.8" y="274" font-size="18" text-anchor="middle" fill="#1f2530">3</text><text x="254.8" y="274" font-size="18" text-anchor="middle" fill="#1f2530">4</text><text x="56.8" y="204" font-size="18" text-anchor="end" fill="#1f2530">4</text><text x="56.8" y="148" font-size="18" text-anchor="end" fill="#1f2530">8</text><text x="56.8" y="36" font-size="18" text-anchor="end" fill="#1f2530">16</text><line x1="62.8" y1="86" x2="298" y2="86" stroke="#4a7d3a" stroke-width="2.3"/><line x1="234.9" y1="86" x2="234.9" y2="254" stroke="#c8324a" stroke-width="1.6" stroke-dasharray="4 3"/><polyline points="38.8,244.1 41.3,243.7 43.8,243.4 46.2,243 48.7,242.6 51.2,242.2 53.7,241.7 56.2,241.3 58.7,240.8 61.1,240.3 63.6,239.8 66.1,239.3 68.6,238.8 71.1,238.2 73.5,237.7 76,237.1 78.5,236.4 81,235.8 83.5,235.1 86,234.4 88.4,233.7 90.9,233 93.4,232.2 95.9,231.4 98.4,230.6 100.8,229.7 103.3,228.9 105.8,227.9 108.3,227 110.8,226 113.3,225 115.7,223.9 118.2,222.8 120.7,221.7 123.2,220.5 125.7,219.3 128.1,218 130.6,216.7 133.1,215.4 135.6,213.9 138.1,212.5 140.6,211 143,209.4 145.5,207.8 148,206.1 150.5,204.3 153,202.5 155.4,200.6 157.9,198.7 160.4,196.7 162.9,194.6 165.4,192.4 167.9,190.2 170.3,187.8 172.8,185.4 175.3,182.9 177.8,180.3 180.3,177.7 182.7,174.9 185.2,172 187.7,169 190.2,165.9 192.7,162.7 195.2,159.3 197.6,155.9 200.1,152.3 202.6,148.6 205.1,144.7 207.6,140.8 210,136.6 212.5,132.3 215,127.9 217.5,123.3 220,118.5 222.5,113.6 224.9,108.5 227.4,103.2 229.9,97.7 232.4,91.9 234.9,86 237.3,79.9 239.8,73.6 242.3,67 244.8,60.1 247.3,53.1 249.8,45.7 252.2,38.1 254.7,30.3 257.2,22.1" fill="none" stroke="#2563c9" stroke-width="2.4" stroke-linejoin="round"/><circle cx="234.9" cy="86" r="4.2" fill="#c8324a"/><text x="228.4" y="73.4" font-size="18" text-anchor="end" fill="#c8324a">(3,58; 12)</text><text x="79.6" y="105.6" font-size="18" text-anchor="start" fill="#4a7d3a"><tspan font-style="italic">y</tspan> = 12</text><text x="158.8" y="175.6" font-size="18" text-anchor="end" fill="#2563c9"><tspan font-style="italic">y</tspan> = 2<tspan font-size="14.5" dy="-6" font-style="italic">x</tspan></text></svg>
:::

$\lg 42$ är det *x*-värde där $10^x = 42$. Det ligger mellan 1 och 2, eftersom 42 ligger
mellan $10^1$ och $10^2$:

::: figur
<svg viewBox="-38 -230 323 258" width="404" height="323" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="Grafen till y = 10 upphöjt till x. Punkterna (1, 10) och (2, 100) är markerade. En streckad linje från 42 på y-axeln når kurvan i en punkt vars x-koordinat är lg 42, mellan 1 och 2."><line x1="-8" y1="0" x2="272" y2="0" stroke="#1f2530" stroke-width="1.5"/><line x1="0" y1="8" x2="0" y2="-212.8" stroke="#1f2530" stroke-width="1.5"/><polygon points="282,0 271,-4.5 271,4.5" fill="#1f2530"/><polygon points="0,-222.79999999999998 -4.5,-211.79999999999998 4.5,-211.79999999999998" fill="#1f2530"/><line x1="0" y1="-79.8" x2="202.9" y2="-79.8" stroke="#c8324a" stroke-width="1.4" stroke-dasharray="5 4"/><line x1="202.9" y1="-79.8" x2="202.9" y2="0" stroke="#c8324a" stroke-width="1.4" stroke-dasharray="5 4"/><line x1="-4" y1="-190" x2="4" y2="-190" stroke="#1f2530" stroke-width="1.3"/><line x1="-4" y1="-19" x2="4" y2="-19" stroke="#1f2530" stroke-width="1.3"/><line x1="125" y1="-4" x2="125" y2="4" stroke="#1f2530" stroke-width="1.3"/><line x1="250" y1="-4" x2="250" y2="4" stroke="#1f2530" stroke-width="1.3"/><polyline points="0.0,-1.9 1.3,-1.9 2.5,-2.0 3.8,-2.0 5.0,-2.1 6.3,-2.1 7.5,-2.2 8.8,-2.2 10.0,-2.3 11.3,-2.3 12.5,-2.4 13.7,-2.4 15.0,-2.5 16.2,-2.6 17.5,-2.6 18.8,-2.7 20.0,-2.7 21.3,-2.8 22.5,-2.9 23.8,-2.9 25.0,-3.0 26.3,-3.1 27.5,-3.2 28.8,-3.2 30.0,-3.3 31.3,-3.4 32.5,-3.5 33.8,-3.5 35.0,-3.6 36.3,-3.7 37.5,-3.8 38.8,-3.9 40.0,-4.0 41.3,-4.1 42.5,-4.2 43.8,-4.3 45.0,-4.4 46.3,-4.5 47.5,-4.6 48.8,-4.7 50.0,-4.8 51.3,-4.9 52.5,-5.0 53.8,-5.1 55.0,-5.2 56.3,-5.4 57.5,-5.5 58.8,-5.6 60.0,-5.7 61.3,-5.9 62.5,-6.0 63.8,-6.1 65.0,-6.3 66.3,-6.4 67.5,-6.6 68.8,-6.7 70.0,-6.9 71.3,-7.1 72.5,-7.2 73.8,-7.4 75.0,-7.6 76.3,-7.7 77.5,-7.9 78.8,-8.1 80.0,-8.3 81.3,-8.5 82.5,-8.7 83.8,-8.9 85.0,-9.1 86.3,-9.3 87.5,-9.5 88.8,-9.7 90.0,-10.0 91.3,-10.2 92.5,-10.4 93.8,-10.7 95.0,-10.9 96.3,-11.2 97.5,-11.4 98.8,-11.7 100.0,-12.0 101.3,-12.3 102.5,-12.6 103.8,-12.8 105.0,-13.1 106.3,-13.5 107.5,-13.8 108.8,-14.1 110.0,-14.4 111.3,-14.7 112.5,-15.1 113.8,-15.4 115.0,-15.8 116.3,-16.2 117.5,-16.5 118.8,-16.9 120.0,-17.3 121.3,-17.7 122.5,-18.1 123.8,-18.6 125.0,-19.0 126.3,-19.4 127.5,-19.9 128.8,-20.4 130.0,-20.8 131.3,-21.3 132.5,-21.8 133.8,-22.3 135.0,-22.8 136.3,-23.4 137.5,-23.9 138.8,-24.5 140.0,-25.0 141.3,-25.6 142.5,-26.2 143.8,-26.8 145.0,-27.5 146.3,-28.1 147.5,-28.8 148.8,-29.4 150.0,-30.1 151.3,-30.8 152.5,-31.5 153.8,-32.3 155.0,-33.0 156.3,-33.8 157.5,-34.6 158.8,-35.4 160.0,-36.2 161.3,-37.0 162.5,-37.9 163.8,-38.8 165.0,-39.7 166.3,-40.6 167.5,-41.6 168.8,-42.5 170.0,-43.5 171.3,-44.5 172.5,-45.6 173.8,-46.6 175.0,-47.7 176.3,-48.8 177.5,-50.0 178.8,-51.1 180.0,-52.3 181.3,-53.5 182.5,-54.8 183.8,-56.1 185.0,-57.4 186.3,-58.7 187.5,-60.1 188.8,-61.5 190.0,-62.9 191.3,-64.4 192.5,-65.9 193.8,-67.4 195.0,-69.0 196.3,-70.6 197.5,-72.2 198.8,-73.9 200.0,-75.6 201.3,-77.4 202.5,-79.2 203.8,-81.1 205.0,-82.9 206.3,-84.9 207.5,-86.8 208.8,-88.9 210.0,-90.9 211.3,-93.1 212.5,-95.2 213.8,-97.4 215.0,-99.7 216.3,-102.0 217.5,-104.4 218.8,-106.8 220.0,-109.3 221.3,-111.9 222.5,-114.5 223.8,-117.2 225.0,-119.9 226.3,-122.7 227.5,-125.5 228.8,-128.5 230.0,-131.4 231.3,-134.5 232.5,-137.6 233.8,-140.8 235.0,-144.1 236.3,-147.5 237.5,-150.9 238.8,-154.4 240.0,-158.0 241.3,-161.7 242.5,-165.5 243.8,-169.3 245.0,-173.3 246.3,-177.3 247.5,-181.4 248.8,-185.7 250.0,-190.0 251.3,-194.4 252.5,-199.0" fill="none" stroke="#2563c9" stroke-width="2.2" stroke-linejoin="round"/><circle cx="125" cy="-19" r="3.6" fill="#2563c9"/><circle cx="250" cy="-190" r="3.6" fill="#2563c9"/><circle cx="202.9" cy="-79.8" r="3.8" fill="#c8324a"/><text x="-9" y="-184.5" font-size="16" text-anchor="end" fill="#1f2530">100</text><text x="-9" y="-74.3" font-size="16" text-anchor="end" fill="#c8324a">42</text><text x="-9" y="-13.5" font-size="16" text-anchor="end" fill="#1f2530">10</text><text x="125" y="21" font-size="16" text-anchor="middle" fill="#1f2530">1</text><text x="250" y="21" font-size="16" text-anchor="middle" fill="#1f2530">2</text><text x="202.9" y="21" font-size="16" text-anchor="middle" fill="#c8324a">lg 42</text><text x="280" y="-10" font-size="16" text-anchor="end" fill="#1f2530"><tspan font-style="italic">x</tspan></text><text x="10" y="-213.8" font-size="16" text-anchor="start" fill="#1f2530"><tspan font-style="italic">y</tspan></text><text x="150" y="-140.6" font-size="16" fill="#2563c9"><tspan font-style="italic">y</tspan> = 10<tspan font-style="italic" font-size="12" dy="-6">x</tspan></text></svg>
:::

Basen, exponenten och talet i potensform och i logaritmform:

::: figur
<svg viewBox="8 0 164 154" width="164" height="154" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="Två rader som säger samma sak. Överst 2 upphöjt till 4 är lika med 16, där 2 är basen, 4 är exponenten och 16 är talet. Under står 2-logaritmen för 16 är lika med 4, med samma tre delar utpekade."><text x="62" y="50" font-size="20" fill="#2f6db3" text-anchor="middle">2</text><text x="74" y="41" font-size="14" fill="#c0392b" text-anchor="middle">4</text><text x="97" y="50" font-size="19" fill="#1f2530" text-anchor="middle">=</text><text x="127" y="50" font-size="20" fill="#1f2530" text-anchor="middle">16</text><text x="38" y="74" font-size="13" fill="#2f6db3" text-anchor="middle">bas</text><line x1="47" y1="63" x2="57" y2="55" stroke="#2f6db3" stroke-width="1.4"/><text x="86" y="13" font-size="13" fill="#c0392b" text-anchor="middle">exponent</text><line x1="80" y1="18" x2="76" y2="27" stroke="#c0392b" stroke-width="1.4"/><text x="127" y="74" font-size="13" fill="#1f2530" text-anchor="middle">tal</text><line x1="127" y1="62" x2="127" y2="55" stroke="#1f2530" stroke-width="1.4"/><text x="38" y="120" font-size="20" fill="#1f2530" text-anchor="middle">log</text><text x="59" y="125" font-size="14" fill="#2f6db3" text-anchor="middle">2</text><text x="79" y="120" font-size="20" fill="#1f2530" text-anchor="middle">16</text><text x="105" y="120" font-size="19" fill="#1f2530" text-anchor="middle">=</text><text x="127" y="120" font-size="20" fill="#c0392b" text-anchor="middle">4</text><text x="49" y="149" font-size="13" fill="#2f6db3" text-anchor="middle">bas</text><line x1="54" y1="137" x2="58" y2="129" stroke="#2f6db3" stroke-width="1.4"/><text x="82" y="149" font-size="13" fill="#1f2530" text-anchor="middle">tal</text><line x1="81" y1="137" x2="80" y2="125" stroke="#1f2530" stroke-width="1.4"/><text x="134" y="149" font-size="13" fill="#c0392b" text-anchor="middle">exponent</text><line x1="131" y1="137" x2="128" y2="125" stroke="#c0392b" stroke-width="1.4"/></svg>
:::

Ett steg uppåt på pH-skalan i figuren ger tio gånger så stor koncentration av
vätejoner:

::: figur
<svg viewBox="0 0 192 274" width="269" height="384" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="En lodrät skala med pH från 3 till 8. Bredvid varje pH-värde står koncentrationen av vätejoner, från 10 upphöjt till minus 3 till 10 upphöjt till minus 8 mol per kubikdecimeter. Surt regn ligger vid 4,3, vanligt regn vid 5,6 och rent vatten vid 7. Ett steg uppåt på skalan ger tio gånger så stor koncentration."><text x="78" y="14" font-size="13" fill="#1f2530" text-anchor="start" font-weight="600">pH</text><text x="108" y="14" font-size="13" fill="#1f2530" text-anchor="start" font-weight="600">Vätejoner</text><text x="108" y="30" font-size="13" fill="#4a5261" text-anchor="start">(mol/dm³)</text><line x1="68" y1="40" x2="68" y2="270" stroke="#1f2530" stroke-width="1.8"/><line x1="63" y1="50" x2="73" y2="50" stroke="#1f2530" stroke-width="1.6"/><text x="79" y="54.5" font-size="13" fill="#1f2530" text-anchor="start">3</text><text x="108" y="54.5" font-size="13" fill="#1f2530" text-anchor="start">10<tspan font-size="10" dy="-5">−3</tspan></text><line x1="63" y1="92" x2="73" y2="92" stroke="#1f2530" stroke-width="1.6"/><text x="79" y="96.5" font-size="13" fill="#1f2530" text-anchor="start">4</text><text x="108" y="96.5" font-size="13" fill="#1f2530" text-anchor="start">10<tspan font-size="10" dy="-5">−4</tspan></text><line x1="63" y1="134" x2="73" y2="134" stroke="#1f2530" stroke-width="1.6"/><text x="79" y="138.5" font-size="13" fill="#1f2530" text-anchor="start">5</text><text x="108" y="138.5" font-size="13" fill="#1f2530" text-anchor="start">10<tspan font-size="10" dy="-5">−5</tspan></text><line x1="63" y1="176" x2="73" y2="176" stroke="#1f2530" stroke-width="1.6"/><text x="79" y="180.5" font-size="13" fill="#1f2530" text-anchor="start">6</text><text x="108" y="180.5" font-size="13" fill="#1f2530" text-anchor="start">10<tspan font-size="10" dy="-5">−6</tspan></text><line x1="63" y1="218" x2="73" y2="218" stroke="#1f2530" stroke-width="1.6"/><text x="79" y="222.5" font-size="13" fill="#1f2530" text-anchor="start">7</text><text x="108" y="222.5" font-size="13" fill="#1f2530" text-anchor="start">10<tspan font-size="10" dy="-5">−7</tspan></text><line x1="63" y1="260" x2="73" y2="260" stroke="#1f2530" stroke-width="1.6"/><text x="79" y="264.5" font-size="13" fill="#1f2530" text-anchor="start">8</text><text x="108" y="264.5" font-size="13" fill="#1f2530" text-anchor="start">10<tspan font-size="10" dy="-5">−8</tspan></text><circle cx="68" cy="104.6" r="4.6" fill="#c0392b"/><text x="58" y="101.6" font-size="13" fill="#c0392b" text-anchor="end">Surt</text><text x="58" y="116.6" font-size="13" fill="#c0392b" text-anchor="end">regn 4,3</text><circle cx="68" cy="159.2" r="4.6" fill="#2f6db3"/><text x="58" y="156.2" font-size="13" fill="#2f6db3" text-anchor="end">Vanligt</text><text x="58" y="171.2" font-size="13" fill="#2f6db3" text-anchor="end">regn 5,6</text><circle cx="68" cy="218" r="4.6" fill="#1f2530"/><text x="58" y="215" font-size="13" fill="#1f2530" text-anchor="end">Rent</text><text x="58" y="230" font-size="13" fill="#1f2530" text-anchor="end">vatten 7</text><path d="M 144 88 C 164 82, 164 60, 150 55.5" fill="none" stroke="#4a5261" stroke-width="1.5"/><polygon points="144,54 153.5,52.5 150,60.5" fill="#4a5261"/><text x="165" y="75.5" font-size="13" fill="#4a5261" text-anchor="start">· 10</text><path d="M 144 130 C 164 124, 164 102, 150 97.5" fill="none" stroke="#4a5261" stroke-width="1.5"/><polygon points="144,96 153.5,94.5 150,102.5" fill="#4a5261"/><text x="165" y="117.5" font-size="13" fill="#4a5261" text-anchor="start">· 10</text></svg>
:::

## Inför provet

- Kan du avgöra om en ekvation är en potensekvation, en exponentialekvation eller en
  logaritmekvation?
- Kan du förklara varför $x^n = b$ har olika många lösningar när $n$ är udda och när $n$
  är jämnt?
- Kan du lösa en exponentialekvation grafiskt?
- Kan du förklara med ord vad $\lg a$ betyder, och varför $a$ måste vara större än 0?
- Kan du bestämma till exempel $\lg 0{,}01$ utan räknare, och uppskatta till exempel
  $\lg 350$?
- Kan du skriva ett tal som en potens med basen 10, både exakt och avrundat?
- Kan du de tre logaritmlagarna, och kan du bevisa dem?
- Kan du lösa en exponentialekvation genom att skriva båda led med basen 10?
- Kan du lösa en exponentialekvation genom att logaritmera båda led?
- Kan du lösa en logaritmekvation genom att skriva om den till potensform?
- Kan du lösa en ekvation med flera logaritmer, och vet du varför lösningarna måste
  prövas?
- Kan du räkna ut både förändringsfaktorn och tiden med $y = C \cdot a^x$, även när
  startvärdet är okänt?
- Kan du räkna med halveringstid?
- Kan du räkna ut ett pH-värde ur en koncentration och en koncentration ur ett pH-värde?
- Kan du förklara vad $\log_a b$ betyder, och bestämma till exempel $\log_2 8$ utan
  räknare?
- Kan du svara exakt med en logaritm och räkna ut närmevärdet med tiologaritmer?
- Kan du lösa logaritmekvationer med andra baser än 10?
