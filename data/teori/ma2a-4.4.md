---
id: ma2a-4.4
title: Potensekvationer
course: Matematik nivå 2a
chapter: Potenser och exponentialekvationer
chapterNumber: 4
section: '4.4'
---

# Potensekvationer

En kub har volymen 125 cm³. Hur lång är kanten? Kalla kanten $x$. Volymen är
$x \cdot x \cdot x$, så vi får ekvationen

$$
x^3 = 125
$$

En ekvation där $x$ står i basen och exponenten är ett känt tal kallas **potensekvation**. Du
har redan löst potensekvationer med exponenten 2, till exempel $x^2 = 49$. Nu gör vi samma
sak med andra exponenter.

## Dra roten ur båda led

Ekvationen $x^2 = 49$ löste vi genom att dra kvadratroten ur båda led. I $x^3 = 125$ är
exponenten 3, så vi drar **tredjeroten** ur båda led:

$$
x = \sqrt[\scriptstyle 3]{125} = 5
$$

Kubens kant är 5 cm. Kontroll: $5^3 = 5 \cdot 5 \cdot 5 = 125$.

Roten går också att skriva som en potens, $x = 125^{1/3}$. Då ser vi varför det fungerar. Vi
upphöjer båda led till $1/3$, och lagen för en potens av en potens ger

$$
\left(x^3\right)^{1/3} = x^{3 \cdot (1/3)} = x^1 = x
$$

## Hur många lösningar?

Det beror på om exponenten är udda eller jämn. Jämför $x^3 = 8$ och $x^4 = 16$. Talet 2 är en
lösning till båda, eftersom $2^3 = 8$ och $2^4 = 16$. Vi prövar också $-2$:

$$
(-2)^3 = (-2) \cdot (-2) \cdot (-2) = -8
$$

$$
(-2)^4 = (-2) \cdot (-2) \cdot (-2) \cdot (-2) = 16
$$

Alltså har $x^3 = 8$ bara lösningen 2, men $x^4 = 16$ har två lösningar, 2 och $-2$.

Vi kan se det i graferna till potensfunktionerna $y = x^3$ och $y = x^4$. Nu tar vi med negativa $x$ också:

::: figur
<svg viewBox="0 0 271 158" width="352" height="205" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, sans-serif" role="img" aria-label="Två diagram. Grafen till y = x³ skär linjen y = 8 en gång, i x = 2. Grafen till y = x⁴ skär linjen y = 16 två gånger, i x = −2 och x = 2."><line x1="4" y1="84" x2="125.4" y2="84" stroke="#1f2933" stroke-width="1.4"/><polygon points="131.4,84 123.4,80 123.4,88" fill="#1f2933"/><line x1="67.7" y1="154" x2="67.7" y2="30" stroke="#1f2933" stroke-width="1.4"/><polygon points="67.7,23 63.7,31 71.7,31" fill="#1f2933"/><line x1="6.5" y1="44" x2="128.9" y2="44" stroke="#b8480f" stroke-width="1.6"/><path d="M 11.6 144 L 13 139.6 L 14.4 135.4 L 15.8 131.5 L 17.2 127.7 L 18.6 124.2 L 20 120.8 L 21.4 117.7 L 22.8 114.7 L 24.2 111.9 L 25.6 109.3 L 27 106.9 L 28.4 104.6 L 29.8 102.5 L 31.2 100.5 L 32.6 98.6 L 34 97 L 35.4 95.4 L 36.8 94 L 38.3 92.7 L 39.7 91.5 L 41.1 90.4 L 42.5 89.5 L 43.9 88.6 L 45.3 87.8 L 46.7 87.2 L 48.1 86.6 L 49.5 86.1 L 50.9 85.6 L 52.3 85.2 L 53.7 84.9 L 55.1 84.7 L 56.5 84.5 L 57.9 84.3 L 59.3 84.2 L 60.7 84.1 L 62.1 84.1 L 63.5 84 L 64.9 84 L 66.3 84 L 67.7 84 L 69.1 84 L 70.5 84 L 71.9 84 L 73.3 83.9 L 74.7 83.9 L 76.1 83.8 L 77.5 83.7 L 78.9 83.5 L 80.3 83.3 L 81.7 83.1 L 83.1 82.8 L 84.5 82.4 L 85.9 81.9 L 87.3 81.4 L 88.7 80.8 L 90.1 80.2 L 91.5 79.4 L 92.9 78.5 L 94.3 77.6 L 95.7 76.5 L 97.1 75.3 L 98.6 74 L 100 72.6 L 101.4 71 L 102.8 69.4 L 104.2 67.5 L 105.6 65.5 L 107 63.4 L 108.4 61.1 L 109.8 58.7 L 111.2 56.1 L 112.6 53.3 L 114 50.3 L 115.4 47.2 L 116.8 43.8 L 118.2 40.3 L 119.6 36.5 L 121 32.6 L 122.4 28.4 L 123.8 24" fill="none" stroke="#1f5fa8" stroke-width="2.2" stroke-linejoin="round"/><line x1="116.7" y1="44" x2="116.7" y2="84" stroke="#5b6673" stroke-width="1.2" stroke-dasharray="4 3"/><circle cx="116.7" cy="44" r="3.4" fill="#0f1620"/><text x="116.7" y="99" font-size="14" text-anchor="middle" fill="#1f2933">2</text><text x="6.5" y="39" font-size="13" fill="#b8480f"><tspan font-style="italic">y</tspan> = 8</text><text x="21.2" y="132" font-size="13" text-anchor="end" fill="#1f5fa8"></text><text x="67.7" y="15" font-size="15" text-anchor="middle" fill="#1f2933"><tspan font-style="italic">x</tspan><tspan dy="-5" font-size="11">3</tspan><tspan dy="5"> = 8</tspan></text><line x1="140" y1="124" x2="261.4" y2="124" stroke="#1f2933" stroke-width="1.4"/><polygon points="267.4,124 259.4,120 259.4,128" fill="#1f2933"/><line x1="203.7" y1="154" x2="203.7" y2="30" stroke="#1f2933" stroke-width="1.4"/><polygon points="203.7,23 199.7,31 207.7,31" fill="#1f2933"/><line x1="142.4" y1="44" x2="264.9" y2="44" stroke="#b8480f" stroke-width="1.6"/><path d="M 151.9 24 L 153.2 33.6 L 154.5 42.5 L 155.8 50.8 L 157.1 58.4 L 158.4 65.4 L 159.7 71.8 L 161 77.7 L 162.3 83 L 163.5 87.9 L 164.8 92.4 L 166.1 96.4 L 167.4 100 L 168.7 103.2 L 170 106.1 L 171.3 108.7 L 172.6 111 L 173.9 113.1 L 175.2 114.8 L 176.5 116.4 L 177.8 117.8 L 179.1 118.9 L 180.4 119.9 L 181.7 120.7 L 183 121.4 L 184.3 122 L 185.6 122.5 L 186.9 122.9 L 188.2 123.2 L 189.5 123.4 L 190.7 123.6 L 192 123.7 L 193.3 123.8 L 194.6 123.9 L 195.9 123.9 L 197.2 124 L 198.5 124 L 199.8 124 L 201.1 124 L 202.4 124 L 203.7 124 L 205 124 L 206.3 124 L 207.6 124 L 208.9 124 L 210.2 124 L 211.5 123.9 L 212.8 123.9 L 214.1 123.8 L 215.4 123.7 L 216.7 123.6 L 217.9 123.4 L 219.2 123.2 L 220.5 122.9 L 221.8 122.5 L 223.1 122 L 224.4 121.4 L 225.7 120.7 L 227 119.9 L 228.3 118.9 L 229.6 117.7 L 230.9 116.4 L 232.2 114.8 L 233.5 113.1 L 234.8 111 L 236.1 108.7 L 237.4 106.1 L 238.7 103.2 L 240 100 L 241.3 96.4 L 242.6 92.4 L 243.9 87.9 L 245.1 83 L 246.4 77.7 L 247.7 71.8 L 249 65.4 L 250.3 58.4 L 251.6 50.8 L 252.9 42.5 L 254.2 33.6 L 255.5 24" fill="none" stroke="#1f5fa8" stroke-width="2.2" stroke-linejoin="round"/><line x1="154.7" y1="44" x2="154.7" y2="124" stroke="#5b6673" stroke-width="1.2" stroke-dasharray="4 3"/><circle cx="154.7" cy="44" r="3.4" fill="#0f1620"/><text x="151.7" y="139" font-size="14" text-anchor="middle" fill="#1f2933">−2</text><line x1="252.7" y1="44" x2="252.7" y2="124" stroke="#5b6673" stroke-width="1.2" stroke-dasharray="4 3"/><circle cx="252.7" cy="44" r="3.4" fill="#0f1620"/><text x="252.7" y="139" font-size="14" text-anchor="middle" fill="#1f2933">2</text><text x="207.7" y="59" font-size="13" fill="#b8480f"><tspan font-style="italic">y</tspan> = 16</text><text x="203.7" y="15" font-size="15" text-anchor="middle" fill="#1f2933"><tspan font-style="italic">x</tspan><tspan dy="-5" font-size="11">4</tspan><tspan dy="5"> = 16</tspan></text></svg>
Lösningarna är $x$-värdena där grafen skär linjen.
:::

- Är exponenten **udda** ger ett negativt tal ett negativt svar. Därför har $x^3 = -8$
  lösningen $x = -2$, och vi kan skriva $\sqrt[\scriptstyle 3]{-8} = -2$.
- Är exponenten **jämn** blir svaret aldrig negativt. Därför saknar $x^4 = -16$ lösning.

::: formel "Lösningar till $x^n = a$"
Exponenten $n$ är ett positivt heltal.

- $n$ är udda: en lösning, $x = \sqrt[\scriptstyle n]{a}$
- $n$ är jämnt och $a$ är positivt: två lösningar, $x = \pm\sqrt[\scriptstyle n]{a}$
- $n$ är jämnt och $a$ är negativt: ekvationen saknar lösning

Är $a = 0$ finns bara lösningen $x = 0$.
:::

::: formel "Lösa en potensekvation"
1. Gör samma sak i båda led tills potensen står ensam.
2. Dra roten ur båda led. Skriv $\pm$ framför rottecknet om exponenten är jämn.
3. Kontrollera genom att sätta in lösningarna.
:::

::: exempel "Exempel 1 — Udda och jämn exponent (Grund)"
hjälpmedel: utan
**Lös ekvationerna.<br>a)&nbsp;$x^5 = 32$&emsp;&emsp;b)&nbsp;$x^4 = 81$**

::: handskrift
typ: ma2a-potekv1
:::

::: textlosning
**a)** Vi drar femteroten ur båda led. Exponenten 5 är udda, så det finns bara en lösning:

$$
x = \sqrt[\scriptstyle 5]{32}
$$

$$
x = 2
$$

Kontroll: $2^5 = 2 \cdot 2 \cdot 2 \cdot 2 \cdot 2 = 32$.

**Svar:** $x = 2$

**b)** Vi drar fjärderoten ur båda led. Exponenten 4 är jämn, så det finns två lösningar:

$$
x = \pm\sqrt[\scriptstyle 4]{81}
$$

$$
x = \pm 3
$$

Kontroll: $3^4 = 81$ och $(-3)^4 = 81$.

**Svar:** $x = \pm 3$
:::
:::

## Exakt svar eller närmevärde

Alla rötter blir inte heltal. Lösningen till $x^3 = 50$ är $x = \sqrt[\scriptstyle 3]{50}$.
Eftersom $3^3 = 27$ och $4^3 = 64$ ligger den mellan 3 och 4.

- **Exakt svar:** Låt roten stå kvar, $\sqrt[\scriptstyle 3]{50}$ eller $50^{1/3}$.
- **Närmevärde:** Räkna ut roten med räknare, $x \approx 3{,}68$.

::: tips "Högre rötter på räknaren"
Skriv roten som en potens, och sätt exponenten inom parentes: `50^(1/3)`. Utan parentesen
räknar räknaren ut $50^1$ först och dividerar sedan med 3.
:::

::: exempel "Exempel 2 — Svara exakt (Mellan)"
hjälpmedel: utan
**Lös ekvationerna. Svara exakt.<br>a)&nbsp;$x^5 - 4 = 17$&emsp;&emsp;b)&nbsp;$2x^4 = 20$**

::: handskrift
typ: ma2a-potekv2
:::

::: textlosning
**a)** Vi adderar 4 i båda led, så att potensen står ensam:

$$
x^5 - 4 \mathbin{\mathbf{+}} \mathbf{4} = 17 \mathbin{\mathbf{+}} \mathbf{4}
$$

$$
x^5 = 21
$$

Vi drar femteroten ur båda led. Exponenten 5 är udda, så det finns bara en lösning:

$$
x = \sqrt[\scriptstyle 5]{21}
$$

Inget heltal upphöjt till 5 blir 21. Därför låter vi roten stå kvar.

**Svar:** $x = \sqrt[\scriptstyle 5]{21}$. Det går också att svara $x = 21^{1/5}$.

**b)** Vi dividerar båda led med 2:

$$
\dfrac{2x^4}{\mathbf{2}} = \dfrac{20}{\mathbf{2}}
$$

$$
x^4 = 10
$$

Vi drar fjärderoten ur båda led. Exponenten 4 är jämn, så det finns två lösningar:

$$
x = \pm\sqrt[\scriptstyle 4]{10}
$$

**Svar:** $x = \pm\sqrt[\scriptstyle 4]{10}$. Det går också att svara $x = \pm 10^{1/4}$.
:::
:::

::: exempel "Exempel 3 — En parentes i basen (Avancerad)"
hjälpmedel: utan
**Lös ekvationen $2(x + 1)^4 = 32$.**

::: handskrift
typ: ma2a-potparentes
:::

::: textlosning
Hela parentesen är basen. Vi dividerar först båda led med 2, så att potensen står ensam:

$$
\dfrac{2(x + 1)^4}{\mathbf{2}} = \dfrac{32}{\mathbf{2}}
$$

$$
(x + 1)^4 = 16
$$

Vi drar fjärderoten ur båda led. Exponenten är jämn, så vi skriver $\pm$:

$$
x + 1 = \pm\sqrt[\scriptstyle 4]{16}
$$

$$
x + 1 = \pm 2
$$

Det är två ekvationer. I båda subtraherar vi 1 i båda led. Den första är

$$
x + 1 = 2
$$

$$
x + 1 \mathbin{\mathbf{-}} \mathbf{1} = 2 \mathbin{\mathbf{-}} \mathbf{1}
$$

$$
x_1 = 1
$$

Den andra är

$$
x + 1 = -2
$$

$$
x + 1 \mathbin{\mathbf{-}} \mathbf{1} = -2 \mathbin{\mathbf{-}} \mathbf{1}
$$

$$
x_2 = -3
$$

Kontroll: $2 \cdot (1 + 1)^4 = 2 \cdot 2^4 = 32$ och $2 \cdot (-3 + 1)^4 = 2 \cdot (-2)^4 = 32$.

**Svar:** $x_1 = 1$ och $x_2 = -3$
:::
:::

## Exponenter i bråkform

I ekvationen $x^{1/2} = 6$ är exponenten ett bråk. Målet är detsamma: exponenten på $x$
ska bli 1. Exponenterna multipliceras när en potens upphöjs, och $\dfrac{1}{2} \cdot 2 = 1$.
Därför upphöjer vi båda led till 2.

Är exponenten $\dfrac{3}{2}$ upphöjer vi till $\dfrac{2}{3}$, eftersom

$$
\dfrac{3}{2} \cdot \dfrac{2}{3} = \dfrac{6}{6} = 1
$$

::: formel "Exponent i bråkform"
Vänd på bråket i exponenten och upphöj båda led till det:

$$
x^{m/n} = a \quad \text{ger} \quad x = a^{n/m}
$$

Här är $x$ och $a$ positiva tal, så det finns bara en lösning.
:::

::: exempel "Exempel 4 — Vänd på bråket (Mellan)"
hjälpmedel: utan
**Lös ekvationerna.<br>a)&nbsp;$x^{1/2} = 6$&emsp;&emsp;b)&nbsp;$x^{3/2} = 8$**

::: handskrift
typ: ma2a-potbrak
:::

::: textlosning
**a)** Vi upphöjer båda led till 2:

$$
\left(x^{1/2}\right)^{\mathbf{2}} = 6^{\mathbf{2}}
$$

$$
x = 36
$$

Kontroll: $36^{1/2} = \sqrt{36} = 6$.

**Svar:** $x = 36$

**b)** Vi vänder på $3/2$ och upphöjer båda led till $2/3$:

$$
\left(x^{3/2}\right)^{\mathbf{2/3}} = 8^{\mathbf{2/3}}
$$

$$
x = 8^{2/3}
$$

Nämnaren 3 betyder tredjeroten, och täljaren 2 att roten ska upphöjas till 2:

$$
x = \left(\sqrt[\scriptstyle 3]{8}\right)^2
$$

$$
x = 2^2 = 4
$$

Kontroll: $4^{3/2} = \left(\sqrt{4}\right)^3 = 2^3 = 8$.

**Svar:** $x = 4$
:::
:::

Exponenten kan också stå i decimalform. I $x^{1{,}5} = 20$ upphöjer vi båda led till 1 delat
med exponenten, eftersom $1{,}5 \cdot \dfrac{1}{1{,}5} = 1$. På räknaren skriver vi
`20^(1/1.5)` och får $x \approx 7{,}37$.

## Potensekvationer i formler

När en formel innehåller en potens leder frågan ”hur stor?” ofta till en potensekvation. Är
exponenten jämn passar oftast bara den positiva lösningen, eftersom längder och farter inte är
negativa.

::: exempel "Exempel 5 — Räkna baklänges i en formel (Mellan)"
hjälpmedel: räknare
::: variant standard
**En uppblåst badboll är ett klot. Volymen är ungefär $V = 4{,}2 \cdot r^3$, där $V$ är volymen i liter och $r$ är radien i decimeter. Hur stor är radien när bollen innehåller 42 liter luft? Avrunda till en decimal.**

::: handskrift
typ: ma2a-potmodell
variant: standard
:::

::: textlosning
Vi sätter in $V = 42$ i formeln:

$$
4{,}2 \cdot r^3 = 42
$$

Vi dividerar båda led med 4,2, så att potensen står ensam:

$$
\dfrac{4{,}2 \cdot r^3}{\mathbf{4{,}2}} = \dfrac{42}{\mathbf{4{,}2}}
$$

$$
r^3 = 10
$$

Vi drar tredjeroten ur båda led. Exponenten 3 är udda, så det finns bara en lösning:

$$
r = \sqrt[\scriptstyle 3]{10}
$$

Räknaren visar 2,154…, som avrundas till 2,2.

Kontroll: $4{,}2 \cdot 2{,}154^3 \approx 42$.

**Svar:** Cirka 2,2 dm
:::
:::

::: variant barn
**En förskola ska bygga en låda till utklädningskläder. Lådan är lika djup som hög och dubbelt så lång som hög. Volymen är $V = 2x^3$, där $V$ är volymen i liter och $x$ är höjden i decimeter. Hur hög blir lådan om den ska rymma 180 liter? Avrunda till en decimal.**

::: handskrift
typ: ma2a-potmodell
variant: barn
:::

::: textlosning
Vi sätter in $V = 180$ i formeln:

$$
2x^3 = 180
$$

Vi dividerar båda led med 2, så att potensen står ensam:

$$
\dfrac{2x^3}{\mathbf{2}} = \dfrac{180}{\mathbf{2}}
$$

$$
x^3 = 90
$$

Vi drar tredjeroten ur båda led. Exponenten 3 är udda, så det finns bara en lösning:

$$
x = \sqrt[\scriptstyle 3]{90}
$$

Räknaren visar 4,481…, som avrundas till 4,5.

Kontroll: $2 \cdot 4{,}481^3 \approx 180$.

**Svar:** Cirka 4,5 dm
:::
:::

::: variant bygg
**Ett betongfundament har kvadratisk botten och är 1,5 gånger så högt som brett. Volymen är $V = 1{,}5x^3$, där $V$ är volymen i liter och $x$ är bredden i decimeter. Hur brett blir fundamentet om betongen räcker till 300 liter? Avrunda till en decimal.**

::: handskrift
typ: ma2a-potmodell
variant: bygg
:::

::: textlosning
Vi sätter in $V = 300$ i formeln:

$$
1{,}5x^3 = 300
$$

Vi dividerar båda led med 1,5, så att potensen står ensam:

$$
\dfrac{1{,}5x^3}{\mathbf{1{,}5}} = \dfrac{300}{\mathbf{1{,}5}}
$$

$$
x^3 = 200
$$

Vi drar tredjeroten ur båda led. Exponenten 3 är udda, så det finns bara en lösning:

$$
x = \sqrt[\scriptstyle 3]{200}
$$

Räknaren visar 5,848…, som avrundas till 5,8.

Kontroll: $1{,}5 \cdot 5{,}848^3 \approx 300$.

**Svar:** Cirka 5,8 dm
:::
:::

::: variant el
**Ett litet vindkraftverk ger ungefär effekten $P = 0{,}8 \cdot v^3$, där $P$ är effekten i watt och $v$ är vindens fart i meter per sekund. Hur stor är vindens fart när effekten är 1 000 W? Avrunda till en decimal.**

::: handskrift
typ: ma2a-potmodell
variant: el
:::

::: textlosning
Vi sätter in $P = 1\,000$ i formeln:

$$
0{,}8 \cdot v^3 = 1\,000
$$

Vi dividerar båda led med 0,8, så att potensen står ensam:

$$
\dfrac{0{,}8 \cdot v^3}{\mathbf{0{,}8}} = \dfrac{1\,000}{\mathbf{0{,}8}}
$$

$$
v^3 = 1\,250
$$

Vi drar tredjeroten ur båda led. Exponenten 3 är udda, så det finns bara en lösning:

$$
v = \sqrt[\scriptstyle 3]{1\,250}
$$

Räknaren visar 10,772…, som avrundas till 10,8.

Kontroll: $0{,}8 \cdot 10{,}772^3 \approx 1\,000$.

**Svar:** Cirka 10,8 m/s
:::
:::

::: variant fordon
**Motorn i en bil måste övervinna luftmotståndet. Effekten som går åt till det är ungefär $P = 0{,}4 \cdot v^3$, där $P$ är effekten i watt och $v$ är bilens fart i meter per sekund. Hur stor är farten när effekten är 10 000 W? Avrunda till en decimal.**

::: handskrift
typ: ma2a-potmodell
variant: fordon
:::

::: textlosning
Vi sätter in $P = 10\,000$ i formeln:

$$
0{,}4 \cdot v^3 = 10\,000
$$

Vi dividerar båda led med 0,4, så att potensen står ensam:

$$
\dfrac{0{,}4 \cdot v^3}{\mathbf{0{,}4}} = \dfrac{10\,000}{\mathbf{0{,}4}}
$$

$$
v^3 = 25\,000
$$

Vi drar tredjeroten ur båda led. Exponenten 3 är udda, så det finns bara en lösning:

$$
v = \sqrt[\scriptstyle 3]{25\,000}
$$

Räknaren visar 29,240…, som avrundas till 29,2.

Kontroll: $0{,}4 \cdot 29{,}240^3 \approx 10\,000$.

**Svar:** Cirka 29,2 m/s
:::
:::

::: variant frisor
**En salong tappar upp hårinpackning i burkar som är lika höga som breda. Volymen är ungefär $V = 0{,}8 \cdot d^3$, där $V$ är volymen i milliliter och $d$ är burkens diameter i centimeter. Hur stor är diametern på en burk som rymmer 60 ml? Avrunda till en decimal.**

::: handskrift
typ: ma2a-potmodell
variant: frisor
:::

::: textlosning
Vi sätter in $V = 60$ i formeln:

$$
0{,}8 \cdot d^3 = 60
$$

Vi dividerar båda led med 0,8, så att potensen står ensam:

$$
\dfrac{0{,}8 \cdot d^3}{\mathbf{0{,}8}} = \dfrac{60}{\mathbf{0{,}8}}
$$

$$
d^3 = 75
$$

Vi drar tredjeroten ur båda led. Exponenten 3 är udda, så det finns bara en lösning:

$$
d = \sqrt[\scriptstyle 3]{75}
$$

Räknaren visar 4,217…, som avrundas till 4,2.

Kontroll: $0{,}8 \cdot 4{,}217^3 \approx 60$.

**Svar:** Cirka 4,2 cm
:::
:::

::: variant handel
**En kartong har kvadratisk botten och är hälften så hög som bred. Volymen är $V = 0{,}5x^3$, där $V$ är volymen i liter och $x$ är bredden i decimeter. Hur bred är en kartong som rymmer 20 liter? Avrunda till en decimal.**

::: handskrift
typ: ma2a-potmodell
variant: handel
:::

::: textlosning
Vi sätter in $V = 20$ i formeln:

$$
0{,}5x^3 = 20
$$

Vi dividerar båda led med 0,5, så att potensen står ensam:

$$
\dfrac{0{,}5x^3}{\mathbf{0{,}5}} = \dfrac{20}{\mathbf{0{,}5}}
$$

$$
x^3 = 40
$$

Vi drar tredjeroten ur båda led. Exponenten 3 är udda, så det finns bara en lösning:

$$
x = \sqrt[\scriptstyle 3]{40}
$$

Räknaren visar 3,419…, som avrundas till 3,4.

Kontroll: $0{,}5 \cdot 3{,}419^3 \approx 20$.

**Svar:** Cirka 3,4 dm
:::
:::

::: variant hotell
**I en hotellobby ska det stå runda krukor som är lika höga som breda. Volymen är ungefär $V = 0{,}8 \cdot d^3$, där $V$ är volymen i liter och $d$ är krukans diameter i decimeter. Hur stor är diametern på en kruka som rymmer 40 liter? Avrunda till en decimal.**

::: handskrift
typ: ma2a-potmodell
variant: hotell
:::

::: textlosning
Vi sätter in $V = 40$ i formeln:

$$
0{,}8 \cdot d^3 = 40
$$

Vi dividerar båda led med 0,8, så att potensen står ensam:

$$
\dfrac{0{,}8 \cdot d^3}{\mathbf{0{,}8}} = \dfrac{40}{\mathbf{0{,}8}}
$$

$$
d^3 = 50
$$

Vi drar tredjeroten ur båda led. Exponenten 3 är udda, så det finns bara en lösning:

$$
d = \sqrt[\scriptstyle 3]{50}
$$

Räknaren visar 3,684…, som avrundas till 3,7.

Kontroll: $0{,}8 \cdot 3{,}684^3 \approx 40$.

**Svar:** Cirka 3,7 dm
:::
:::

::: variant industri
**En fabrik tillverkar stålkulor till kullager. Massan är ungefär $m = 4{,}1 \cdot d^3$, där $m$ är massan i gram och $d$ är kulans diameter i centimeter. Hur stor är diametern på en kula som väger 246 g? Avrunda till en decimal.**

::: handskrift
typ: ma2a-potmodell
variant: industri
:::

::: textlosning
Vi sätter in $m = 246$ i formeln:

$$
4{,}1 \cdot d^3 = 246
$$

Vi dividerar båda led med 4,1, så att potensen står ensam:

$$
\dfrac{4{,}1 \cdot d^3}{\mathbf{4{,}1}} = \dfrac{246}{\mathbf{4{,}1}}
$$

$$
d^3 = 60
$$

Vi drar tredjeroten ur båda led. Exponenten 3 är udda, så det finns bara en lösning:

$$
d = \sqrt[\scriptstyle 3]{60}
$$

Räknaren visar 3,914…, som avrundas till 3,9.

Kontroll: $4{,}1 \cdot 3{,}914^3 \approx 246$.

**Svar:** Cirka 3,9 cm
:::
:::

::: variant natur
**En fiskodlare använder ett samband mellan laxens längd och massa. Massan är ungefär $m = 0{,}01 \cdot L^3$, där $m$ är massan i gram och $L$ är längden i centimeter. Hur lång är en lax som väger 5 000 g? Avrunda till en decimal.**

::: handskrift
typ: ma2a-potmodell
variant: natur
:::

::: textlosning
Vi sätter in $m = 5\,000$ i formeln:

$$
0{,}01 \cdot L^3 = 5\,000
$$

Vi dividerar båda led med 0,01, så att potensen står ensam:

$$
\dfrac{0{,}01 \cdot L^3}{\mathbf{0{,}01}} = \dfrac{5\,000}{\mathbf{0{,}01}}
$$

$$
L^3 = 500\,000
$$

Vi drar tredjeroten ur båda led. Exponenten 3 är udda, så det finns bara en lösning:

$$
L = \sqrt[\scriptstyle 3]{500\,000}
$$

Räknaren visar 79,370…, som avrundas till 79,4.

Kontroll: $0{,}01 \cdot 79{,}370^3 \approx 5\,000$.

**Svar:** Cirka 79,4 cm
:::
:::

::: variant restaurang
**Ett kök rullar köttbullar. Massan är ungefär $m = 0{,}5 \cdot d^3$, där $m$ är massan i gram och $d$ är köttbullens diameter i centimeter. Hur stor blir diametern om varje köttbulle ska väga 15 g? Avrunda till en decimal.**

::: handskrift
typ: ma2a-potmodell
variant: restaurang
:::

::: textlosning
Vi sätter in $m = 15$ i formeln:

$$
0{,}5 \cdot d^3 = 15
$$

Vi dividerar båda led med 0,5, så att potensen står ensam:

$$
\dfrac{0{,}5 \cdot d^3}{\mathbf{0{,}5}} = \dfrac{15}{\mathbf{0{,}5}}
$$

$$
d^3 = 30
$$

Vi drar tredjeroten ur båda led. Exponenten 3 är udda, så det finns bara en lösning:

$$
d = \sqrt[\scriptstyle 3]{30}
$$

Räknaren visar 3,107…, som avrundas till 3,1.

Kontroll: $0{,}5 \cdot 3{,}107^3 \approx 15$.

**Svar:** Cirka 3,1 cm
:::
:::

::: variant vvs
**En ackumulatortank är en cylinder som är dubbelt så hög som bred. Volymen är ungefär $V = 1{,}6 \cdot d^3$, där $V$ är volymen i liter och $d$ är tankens diameter i decimeter. Hur stor är diametern på en tank som rymmer 480 liter? Avrunda till en decimal.**

::: handskrift
typ: ma2a-potmodell
variant: vvs
:::

::: textlosning
Vi sätter in $V = 480$ i formeln:

$$
1{,}6 \cdot d^3 = 480
$$

Vi dividerar båda led med 1,6, så att potensen står ensam:

$$
\dfrac{1{,}6 \cdot d^3}{\mathbf{1{,}6}} = \dfrac{480}{\mathbf{1{,}6}}
$$

$$
d^3 = 300
$$

Vi drar tredjeroten ur båda led. Exponenten 3 är udda, så det finns bara en lösning:

$$
d = \sqrt[\scriptstyle 3]{300}
$$

Räknaren visar 6,694…, som avrundas till 6,7.

Kontroll: $1{,}6 \cdot 6{,}694^3 \approx 480$.

**Svar:** Cirka 6,7 dm
:::
:::

::: variant vard
**En sjuksköterska undersöker en urinblåsa med ultraljud. Volymen är ungefär $V = 0{,}5 \cdot d^3$, där $V$ är volymen i milliliter och $d$ är blåsans diameter i centimeter. Hur stor är diametern när blåsan innehåller 300 ml? Avrunda till en decimal.**

::: handskrift
typ: ma2a-potmodell
variant: vard
:::

::: textlosning
Vi sätter in $V = 300$ i formeln:

$$
0{,}5 \cdot d^3 = 300
$$

Vi dividerar båda led med 0,5, så att potensen står ensam:

$$
\dfrac{0{,}5 \cdot d^3}{\mathbf{0{,}5}} = \dfrac{300}{\mathbf{0{,}5}}
$$

$$
d^3 = 600
$$

Vi drar tredjeroten ur båda led. Exponenten 3 är udda, så det finns bara en lösning:

$$
d = \sqrt[\scriptstyle 3]{600}
$$

Räknaren visar 8,434…, som avrundas till 8,4.

Kontroll: $0{,}5 \cdot 8{,}434^3 \approx 300$.

**Svar:** Cirka 8,4 cm
:::
:::
:::

::: sammanfattning "Sammanfattning"
::: sampunkt "Potensekvation"
- $x$ står i basen: $x^3 = 125$
- Gör så att potensen står ensam.
- Dra sedan roten ur båda led.
:::

::: sampunkt "Antal lösningar"
- Udda exponent: en lösning.
- Jämn exponent: $\pm$, två lösningar.
- $x^4 = -16$ saknar lösning.
:::

::: sampunkt "Svara"
- Exakt: $x = \sqrt[\scriptstyle 5]{21} = 21^{1/5}$
- Räknare: `21^(1/5)` ger $x \approx 1{,}84$.
:::

::: sampunkt "Exponent i bråkform"
- Vänd på bråket och upphöj båda led.
- $x^{3/2} = 8$ ger $x = 8^{2/3} = 4$.
:::
:::
