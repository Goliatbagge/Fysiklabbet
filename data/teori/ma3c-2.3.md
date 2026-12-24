---
id: ma3c-2.3
title: Derivatans definition
course: Matematik fortsättning nivå 1c
chapter: Derivatan
chapterNumber: 2
section: '2.3'
---

# Derivatans definition

En kurvas medellutning i ett intervall kan vi beräkna exakt med en sekant. Men
när vi har bestämt tangentens lutning har vi läst av två punkter i en figur, och
då blir svaret bara så noggrant som avläsningen. I det här avsnittet bestämmer
vi tangentens lutning exakt.

Tangentens lutning i en punkt kallas **derivatan** i punkten. Derivatan av
funktionen $f(x)$ i punkten där $x = a$ skrivs $f'(a)$, vilket utläses
"$f$ prim av $a$".

## Från sekant till tangent

Vi ritar grafen till en funktion $f$ och vill bestämma lutningen i punkten där
$x = a$. Vi drar en sekant där den andra punkten ligger på avståndet $h$ i sidled
från den första. Den andra punktens $x$-koordinat är då $a + h$, som i figuren
nedan.

::: figur
<svg class="dia-bred" viewBox="6 8 332 254" width="442" height="338" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="Grafen till en funktion f med en grön sekant genom punkterna (a, f(a)) och (a + h, f(a + h)). Avståndet mellan punkterna är h i sidled och f(a + h) − f(a) i höjdled."><line x1="44" y1="236" x2="303" y2="236" stroke="#1f2530" stroke-width="1.6"/><polygon points="312,236 302,231.5 302,240.5" fill="#1f2530"/><line x1="60" y1="250" x2="60" y2="25" stroke="#1f2530" stroke-width="1.6"/><polygon points="60,16 55.5,26 64.5,26" fill="#1f2530"/><text x="310" y="253" font-size="14" text-anchor="end" fill="#1f2530"><tspan font-style="italic">x</tspan></text><text x="69" y="25" font-size="14" fill="#1f2530"><tspan font-style="italic">y</tspan></text><line x1="60" y1="187.7" x2="230" y2="187.7" stroke="rgba(31,37,48,0.45)" stroke-width="1.2" stroke-dasharray="4 3"/><line x1="60" y1="109.6" x2="230" y2="109.6" stroke="rgba(31,37,48,0.45)" stroke-width="1.2" stroke-dasharray="4 3"/><line x1="110" y1="187.7" x2="110" y2="236" stroke="rgba(31,37,48,0.45)" stroke-width="1.2" stroke-dasharray="4 3"/><line x1="230" y1="109.6" x2="230" y2="236" stroke="rgba(31,37,48,0.45)" stroke-width="1.2" stroke-dasharray="4 3"/><polyline points="55,203.8 58.2,202.6 61.4,201.5 64.6,200.5 67.8,199.5 71,198.5 74.2,197.5 77.4,196.6 80.6,195.7 83.8,194.8 87,193.9 90.2,193.1 93.4,192.2 96.6,191.4 99.8,190.5 103,189.6 106.2,188.8 109.4,187.9 112.6,187 115.8,186.1 119,185.1 122.2,184.2 125.4,183.2 128.6,182.1 131.8,181.1 135,179.9 138.2,178.8 141.4,177.6 144.6,176.3 147.8,175 151,173.6 154.2,172.2 157.4,170.6 160.6,169.1 163.8,167.4 167,165.7 170.2,163.8 173.4,161.9 176.6,159.9 179.8,157.8 183,155.6 186.2,153.3 189.4,150.9 192.6,148.4 195.8,145.8 199,143 202.2,140.2 205.4,137.2 208.6,134 211.8,130.8 215,127.4 218.2,123.9 221.4,120.2 224.6,116.4 227.8,112.4 231,108.3 234.2,104 237.4,99.6 240.6,95 243.8,90.2 247,85.3 250.2,80.1 253.4,74.8 256.6,69.3 259.8,63.6 263,57.8 266.2,51.7 269.4,45.4 272.6,39 275.8,32.3 279,25.4" fill="none" stroke="#2563c9" stroke-width="2.2" stroke-linejoin="round"/><line x1="55" y1="223.5" x2="295" y2="67.3" stroke="#4a7d3a" stroke-width="2"/><circle cx="110" cy="187.7" r="3.6" fill="#2563c9"/><circle cx="230" cy="109.6" r="3.6" fill="#2563c9"/><text x="271" y="33.7" font-size="14" text-anchor="end" fill="#2563c9"><tspan font-style="italic">y</tspan> = <tspan font-style="italic">f</tspan>(<tspan font-style="italic">x</tspan>)</text><text x="299" y="71.7" font-size="14" fill="#4a7d3a">sekant</text><text x="170" y="203.7" font-size="14" text-anchor="middle" fill="#1f2530"><tspan font-style="italic">h</tspan></text><text x="237" y="164.7" font-size="14" fill="#1f2530"><tspan font-style="italic">f</tspan>(<tspan font-style="italic">a</tspan> + <tspan font-style="italic">h</tspan>) − <tspan font-style="italic">f</tspan>(<tspan font-style="italic">a</tspan>)</text><text x="110" y="253" font-size="14" text-anchor="middle" fill="#1f2530"><tspan font-style="italic">a</tspan></text><text x="230" y="253" font-size="14" text-anchor="middle" fill="#1f2530"><tspan font-style="italic">a</tspan> + <tspan font-style="italic">h</tspan></text><text x="54" y="192.7" font-size="14" text-anchor="end" fill="#1f2530"><tspan font-style="italic">f</tspan>(<tspan font-style="italic">a</tspan>)</text><text x="54" y="114.6" font-size="14" text-anchor="end" fill="#1f2530"><tspan font-style="italic">f</tspan>(<tspan font-style="italic">a</tspan> + <tspan font-style="italic">h</tspan>)</text></svg>
<svg class="dia-smal" viewBox="0 6 236 240" width="236" height="240" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" style="display:none" role="img" aria-label="Grafen till en funktion f med en grön sekant genom punkterna (a, f(a)) och (a + h, f(a + h)). Avståndet mellan punkterna är h i sidled."><line x1="42" y1="226" x2="221" y2="226" stroke="#1f2530" stroke-width="1.6"/><polygon points="230,226 220,221.5 220,230.5" fill="#1f2530"/><line x1="52" y1="236" x2="52" y2="23" stroke="#1f2530" stroke-width="1.6"/><polygon points="52,14 47.5,24 56.5,24" fill="#1f2530"/><text x="230" y="243" font-size="14" text-anchor="end" fill="#1f2530"><tspan font-style="italic">x</tspan></text><text x="60" y="22" font-size="14" fill="#1f2530"><tspan font-style="italic">y</tspan></text><line x1="52" y1="180.6" x2="181.2" y2="180.6" stroke="rgba(31,37,48,0.45)" stroke-width="1.2" stroke-dasharray="4 3"/><line x1="52" y1="107" x2="181.2" y2="107" stroke="rgba(31,37,48,0.45)" stroke-width="1.2" stroke-dasharray="4 3"/><line x1="90" y1="180.6" x2="90" y2="226" stroke="rgba(31,37,48,0.45)" stroke-width="1.2" stroke-dasharray="4 3"/><line x1="181.2" y1="107" x2="181.2" y2="226" stroke="rgba(31,37,48,0.45)" stroke-width="1.2" stroke-dasharray="4 3"/><polyline points="48.2,195.7 50.6,194.6 53.1,193.5 55.5,192.6 58,191.6 60.4,190.7 62.9,189.8 65.3,188.9 67.7,188 70.2,187.2 72.6,186.4 75.1,185.6 77.5,184.7 80,183.9 82.4,183.1 84.8,182.3 87.3,181.5 89.7,180.7 92.2,179.8 94.6,178.9 97.1,178 99.5,177.1 101.9,176.2 104.4,175.2 106.8,174.2 109.3,173.1 111.7,172 114.2,170.9 116.6,169.7 119,168.4 121.5,167.1 123.9,165.7 126.4,164.3 128.8,162.8 131.3,161.2 133.7,159.5 136.1,157.8 138.6,156 141,154.1 143.5,152.1 145.9,150 148.4,147.8 150.8,145.5 153.2,143.1 155.7,140.6 158.1,138 160.6,135.2 163,132.4 165.5,129.4 167.9,126.3 170.3,123.1 172.8,119.7 175.2,116.2 177.7,112.6 180.1,108.8 182.6,104.8 185,100.8 187.4,96.5 189.9,92.1 192.3,87.6 194.8,82.8 197.2,77.9 199.7,72.9 202.1,67.6 204.5,62.2 207,56.6 209.4,50.8 211.9,44.8 214.3,38.7 216.8,32.3 219.2,25.7" fill="none" stroke="#2563c9" stroke-width="2.2" stroke-linejoin="round"/><line x1="48.2" y1="214.3" x2="226.8" y2="70.3" stroke="#4a7d3a" stroke-width="2"/><circle cx="90" cy="180.6" r="3.6" fill="#2563c9"/><circle cx="181.2" cy="107" r="3.6" fill="#2563c9"/><text x="210.4" y="33.9" font-size="14" text-anchor="end" fill="#2563c9"><tspan font-style="italic">y</tspan> = <tspan font-style="italic">f</tspan>(<tspan font-style="italic">x</tspan>)</text><text x="190.7" y="123.4" font-size="14" fill="#4a7d3a">sekant</text><text x="135.6" y="196.6" font-size="14" text-anchor="middle" fill="#1f2530"><tspan font-style="italic">h</tspan></text><text x="90" y="243" font-size="14" text-anchor="middle" fill="#1f2530"><tspan font-style="italic">a</tspan></text><text x="181.2" y="243" font-size="14" text-anchor="middle" fill="#1f2530"><tspan font-style="italic">a</tspan> + <tspan font-style="italic">h</tspan></text><text x="47" y="185.6" font-size="14" text-anchor="end" fill="#1f2530"><tspan font-style="italic">f</tspan>(<tspan font-style="italic">a</tspan>)</text><text x="47" y="112" font-size="14" text-anchor="end" fill="#1f2530"><tspan font-style="italic">f</tspan>(<tspan font-style="italic">a</tspan> + <tspan font-style="italic">h</tspan>)</text></svg>
:::

Sekanten går genom punkterna $(a, f(a))$ och $(a + h, f(a + h))$. Dess lutning är

$$
k = \frac{y_2 - y_1}{x_2 - x_1} = \frac{f(a+h) - f(a)}{(a+h) - a} = \frac{f(a+h) - f(a)}{h}
$$

Nu låter vi $h$ gå mot 0. Den andra punkten glider då längs kurvan in mot den
första, och sekanten vrider sig tills den övergår i tangenten. Tangentens
lutning, alltså derivatan, är därför **gränsvärdet** av sekantens lutning när $h$
går mot 0.

::: formel "Derivatans definition"
$$
f'(a) = \lim_{h \to 0} \frac{f(a+h) - f(a)}{h}
\qquad \text{eller} \qquad
f'(x) = \lim_{h \to 0} \frac{f(x+h) - f(x)}{h}
$$
:::

De två formerna säger samma sak, men de används till olika saker:

- $f'(a)$ är ett **tal**: lutningen i en bestämd punkt.
- $f'(x)$ är en ny **funktion**, som ger lutningen för vilket $x$ som helst. Den
  kallas derivatan av $f$.

::: tips "Steg för steg"
1. Ställ upp derivatans definition och sätt in funktionen, och punkten om den är
   given.
2. Förenkla täljaren tills alla termer som är kvar innehåller $h$.
3. Bryt ut $h$ i täljaren och förkorta bort det. Först då försvinner $h$ ur
   nämnaren.
4. Sätt in $h = 0$ och beräkna gränsvärdet.
:::

::: exempel "Exempel 1 — Derivatan i en punkt (Grund)"
hjälpmedel: utan
**Funktionen $f(x) = x^2$ är given. Bestäm<br>
a)&nbsp;$f'(5)$&emsp;&emsp;b) tangentens lutning då $x = 5$.**

::: handskrift
typ: derivatafem
:::

::: textlosning
**a)** Vi ställer upp derivatans definition och sätter in $a = 5$.

$$
f'(5) = \lim_{h \to 0} \frac{f(5+h) - f(5)}{h}
$$

Funktionen är $f(x) = x^2$, så $f(5+h) = (5+h)^2$ och $f(5) = 5^2$.

$$
f'(5) = \lim_{h \to 0} \frac{(5+h)^2 - 5^2}{h}
$$

Vi utvecklar med kvadreringsregeln och förenklar täljaren.

$$
f'(5) = \lim_{h \to 0} \frac{25 + 10h + h^2 - 25}{h} = \lim_{h \to 0} \frac{10h + h^2}{h}
$$

Vi kan inte sätta in $h = 0$ än, för då blir både täljaren och nämnaren 0. Vi
bryter ut $h$ i täljaren och förkortar.

$$
f'(5) = \lim_{h \to 0} \frac{h(10 + h)}{h} = \lim_{h \to 0} (10 + h)
$$

Nu finns det inget $h$ i nämnaren, så vi kan sätta in $h = 0$.

$$
f'(5) = 10 + 0 = 10
$$

**Svar:** $f'(5) = 10$

**b)** Tangentens lutning då $x = 5$ är samma sak som derivatan $f'(5)$, som vi
beräknade i a).

**Svar:** Tangentens lutning är 10.
:::
:::

::: förklaring "Förklaring — Varför får vi sätta in $h = 0$ på slutet?"
I sekantens lutning får $h$ inte vara 0. Då skulle de två punkterna vara samma
punkt, och genom en enda punkt går det ingen bestämd sekant. I uträkningen märks
det genom att nämnaren blir 0.

När vi har förkortat vet vi att sekantens lutning i Exempel 1 är exakt $10 + h$ för
varje $h$ som inte är 0. Vi kan se vad som händer när $h$ blir mindre:

| $h$ | Sekantens lutning, $10 + h$ |
| --- | --- |
| $1$ | $11$ |
| $0{,}1$ | $10{,}1$ |
| $0{,}01$ | $10{,}01$ |
| $0{,}001$ | $10{,}001$ |

Lutningen kommer hur nära 10 som helst, så gränsvärdet är 10. Det är samma värde
som uttrycket $10 + h$ får när $h = 0$. Därför kan vi beräkna gränsvärdet genom
att sätta in $h = 0$, men bara i det förkortade uttrycket.
:::

Bestämmer vi i stället $f'(x)$ behöver vi bara använda definitionen en gång.
Sedan kan vi sätta in vilket $x$ vi vill.

::: exempel "Exempel 2 — En formel för derivatan (Mellan)"
hjälpmedel: utan
**Funktionen $f(x) = 3x^2 - 4x + 1$ är given.<br>
a) Bestäm $f'(x)$ med derivatans definition.<br>
b) Bestäm tangentens lutning i punkten där $x = -1$.<br>
c) För vilket värde på $x$ har tangenten lutningen 2?**

::: handskrift
typ: derivataformel
:::

::: textlosning
**a)** Vi ställer upp derivatans definition.

$$
f'(x) = \lim_{h \to 0} \frac{f(x+h) - f(x)}{h}
$$

Vi bestämmer $f(x+h)$ för sig genom att byta ut varje $x$ mot $x + h$.

$$
f(x+h) = 3(x+h)^2 - 4(x+h) + 1
$$

$$
f(x+h) = 3(x^2 + 2xh + h^2) - 4(x+h) + 1
$$

$$
f(x+h) = 3x^2 + 6xh + 3h^2 - 4x - 4h + 1
$$

Nu förenklar vi täljaren, $f(x+h) - f(x)$. Hela $f(x)$ ska subtraheras, så vi
skriver den inom parentes.

$$
\begin{aligned}
&f(x+h) - f(x) \\
&\quad = 3x^2 + 6xh + 3h^2 - 4x - 4h + 1 \\
&\qquad - (3x^2 - 4x + 1) \\
&\quad = 3x^2 + 6xh + 3h^2 - 4x - 4h + 1 \\
&\qquad - 3x^2 + 4x - 1
\end{aligned}
$$

Alla termer utan $h$ tar ut varandra.

$$
f(x+h) - f(x) = 6xh + 3h^2 - 4h
$$

Vi sätter in täljaren i derivatans definition.

$$
f'(x) = \lim_{h \to 0} \frac{6xh + 3h^2 - 4h}{h}
$$

Vi bryter ut $h$, förkortar och sätter in $h = 0$.

$$
f'(x) = \lim_{h \to 0} \frac{h(6x + 3h - 4)}{h} = \lim_{h \to 0} (6x + 3h - 4) = 6x - 4
$$

**Svar:** $f'(x) = 6x - 4$

**b)** Vi sätter in $x = -1$ i derivatan $f'(x) = 6x - 4$.

$$
f'(-1) = 6 \cdot (-1) - 4 = -6 - 4 = -10
$$

Lutningen är negativ, så tangenten lutar nedåt åt höger.

**Svar:** Tangentens lutning är $-10$.

**c)** Tangentens lutning är derivatan, så vi löser ekvationen $f'(x) = 2$.

$$
6x - 4 = 2
$$

$$
6x - 4 \mathbin{\boldsymbol{+}} \boldsymbol{4} = 2 \mathbin{\boldsymbol{+}} \boldsymbol{4}
$$

$$
6x = 6
$$

$$
\frac{6x}{\boldsymbol{6}} = \frac{6}{\boldsymbol{6}}
$$

$$
x = 1
$$

**Svar:** $x = 1$
:::
:::

I nästa exempel står $x$ i en nämnare. Metoden är densamma, men täljaren måste
först skrivas som ett enda bråk.

::: exempel "Exempel 3 — Derivatan av ett rationellt uttryck (Avancerad)"
hjälpmedel: utan
**Bestäm $f'(2)$ med derivatans definition om $f(x) = \dfrac{3}{x + 1}$.**

::: handskrift
typ: derivatarationell
:::

::: textlosning
Vi ställer upp derivatans definition och sätter in $a = 2$.

$$
f'(2) = \lim_{h \to 0} \frac{f(2+h) - f(2)}{h}
$$

Vi beräknar funktionsvärdena för sig.

$$
f(2+h) = \frac{3}{(2+h) + 1} = \frac{3}{3+h}
$$

$$
f(2) = \frac{3}{2+1} = 1
$$

Täljaren i definitionen är $f(2+h) - f(2)$. Vi skriver den som ett enda bråk
genom att skriva 1 med nämnaren $3 + h$.

$$
f(2+h) - f(2) = \frac{3}{3+h} - 1 = \frac{3}{3+h} - \frac{3+h}{3+h}
$$

$$
f(2+h) - f(2) = \frac{3 - (3+h)}{3+h} = \frac{-h}{3+h}
$$

Att dividera med $h$ är samma sak som att multiplicera med $\dfrac{1}{h}$. Då kan
vi förkorta bort $h$.

$$
f'(2) = \lim_{h \to 0} \frac{-h}{3+h} \cdot \frac{1}{h} = \lim_{h \to 0} \frac{-1}{3+h}
$$

Nämnaren $3 + h$ är inte 0 när $h = 0$, så nu kan vi sätta in $h = 0$.

$$
f'(2) = \frac{-1}{3 + 0} = -\frac{1}{3}
$$

**Svar:** $f'(2) = -\dfrac{1}{3}$
:::
:::

::: fördjupning "Fördjupning — Newtons fluxionsmetod"
**Långt innan någon hade definierat ett gränsvärde kunde Isaac Newton
bestämma tangentens lutning. Hans metod kallas fluxionsmetoden.**

Newton tog fram metoden 1665–1666, när universitetet i Cambridge var
stängt på grund av pesten och han arbetade hemma på gården i Woolsthorpe.
Han skrev ned den i boken *Method of Fluxions* år 1671, men boken trycktes
först 1736, nio år efter hans död.

## Storheter som flyter

Newton tänkte sig att $x$ och $y$ inte är fasta tal utan storheter som
ändras med tiden, ungefär som en punkt som glider längs kurvan. En storhet
som flyter kallade han en **fluent** (av latinets *fluere*, flyta). Den
hastighet som storheten ändras med kallade han dess **fluxion**, och han
skrev den med en prick ovanför bokstaven: $\dot{x}$, som utläses "$x$ prick".

Under en ofantligt kort tid, som Newton kallade $o$, hinner $x$ öka med
$\dot{x} \cdot o$ och $y$ med $\dot{y} \cdot o$. Det motsvarar vårt $h$:
punkten flyttas en mycket liten bit längs kurvan, som i figuren nedan.

::: figur
<svg class="dia-bred" viewBox="10 10 346 246" width="433" height="308" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="Parabeln y = x² med en grön sekant genom punkten (x, y) och en andra punkt på kurvan. Steget mellan punkterna är ẋ gånger o i sidled och ẏ gånger o i höjdled. En röd streckad tangent går genom den första punkten."><line x1="18" y1="232" x2="311" y2="232" stroke="#1f2530" stroke-width="1.6"/><polygon points="320,232 310,227.5 310,236.5" fill="#1f2530"/><line x1="30" y1="242" x2="30" y2="27" stroke="#1f2530" stroke-width="1.6"/><polygon points="30,18 25.5,28 34.5,28" fill="#1f2530"/><text x="318" y="249" font-size="15" text-anchor="end" fill="#1f2530"><tspan font-style="italic">x</tspan></text><text x="39" y="28" font-size="15" fill="#1f2530"><tspan font-style="italic">y</tspan></text><polyline points="30,232 33.4,232 36.7,231.8 40.1,231.6 43.5,231.3 46.9,231 50.2,230.5 53.6,230 57,229.4 60.3,228.7 63.7,227.9 67.1,227 70.5,226.1 73.8,225.1 77.2,224 80.6,222.8 83.9,221.5 87.3,220.2 90.7,218.7 94.1,217.2 97.4,215.6 100.8,214 104.2,212.2 107.5,210.4 110.9,208.4 114.3,206.4 117.7,204.3 121,202.2 124.4,199.9 127.8,197.6 131.1,195.2 134.5,192.7 137.9,190.1 141.3,187.4 144.6,184.7 148,181.9 151.4,179 154.7,176 158.1,172.9 161.5,169.8 164.9,166.5 168.2,163.2 171.6,159.8 175,156.3 178.3,152.8 181.7,149.1 185.1,145.4 188.5,141.6 191.8,137.7 195.2,133.8 198.6,129.7 201.9,125.6 205.3,121.4 208.7,117.1 212.1,112.7 215.4,108.2 218.8,103.7 222.2,99.1 225.5,94.3 228.9,89.6 232.3,84.7 235.7,79.7 239,74.7 242.4,69.6 245.8,64.4 249.1,59.1 252.5,53.8 255.9,48.3 259.3,42.8 262.6,37.2 266,31.5" fill="none" stroke="#2563c9" stroke-width="2.2" stroke-linejoin="round"/><line x1="80" y1="230.3" x2="275" y2="96.9" stroke="#c8324a" stroke-width="1.7" stroke-dasharray="5 4"/><line x1="96" y1="230.3" x2="260" y2="56.1" stroke="#4a7d3a" stroke-width="2"/><line x1="125" y1="199.5" x2="230" y2="199.5" stroke="rgba(31,37,48,0.45)" stroke-width="1.3" stroke-dasharray="4 3"/><line x1="230" y1="199.5" x2="230" y2="88" stroke="rgba(31,37,48,0.45)" stroke-width="1.3" stroke-dasharray="4 3"/><circle cx="125" cy="199.5" r="3.6" fill="#2563c9"/><circle cx="230" cy="88" r="3.6" fill="#2563c9"/><text x="257" y="33.5" font-size="15" text-anchor="end" fill="#2563c9"><tspan font-style="italic">y</tspan> = <tspan font-style="italic">x</tspan>²</text><text x="279" y="101.9" font-size="15" fill="#c8324a">tangent</text><text x="266" y="70.1" font-size="15" fill="#4a7d3a">sekant</text><text x="177.5" y="217.5" font-size="15" text-anchor="middle" fill="#1f2530"><tspan font-style="italic">ẋ</tspan> · <tspan font-style="italic">o</tspan></text><text x="237" y="167.8" font-size="15" fill="#1f2530"><tspan font-style="italic">ẏ</tspan> · <tspan font-style="italic">o</tspan></text><text x="117" y="190.5" font-size="15" text-anchor="end" fill="#1f2530">(<tspan font-style="italic">x</tspan>, <tspan font-style="italic">y</tspan>)</text><text x="220" y="82" font-size="15" text-anchor="end" fill="#1f2530">(<tspan font-style="italic">x</tspan> + <tspan font-style="italic">ẋ</tspan> · <tspan font-style="italic">o</tspan>, <tspan font-style="italic">y</tspan> + <tspan font-style="italic">ẏ</tspan> · <tspan font-style="italic">o</tspan>)</text></svg>
<svg class="dia-smal" viewBox="8 10 194 220" width="194" height="220" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" style="display:none" role="img" aria-label="Parabeln y = x² med en grön sekant genom punkten (x, y) och en andra punkt på kurvan. Steget mellan punkterna är ẋ gånger o i sidled och ẏ gånger o i höjdled. En röd streckad tangent går genom den första punkten."><line x1="12" y1="214" x2="191" y2="214" stroke="#1f2530" stroke-width="1.6"/><polygon points="200,214 190,209.5 190,218.5" fill="#1f2530"/><line x1="20" y1="222" x2="20" y2="27" stroke="#1f2530" stroke-width="1.6"/><polygon points="20,18 15.5,28 24.5,28" fill="#1f2530"/><text x="200" y="230" font-size="14" text-anchor="end" fill="#1f2530"><tspan font-style="italic">x</tspan></text><text x="28" y="26" font-size="14" fill="#1f2530"><tspan font-style="italic">y</tspan></text><polyline points="20,214 22.1,214 24.3,213.9 26.4,213.7 28.5,213.4 30.6,213.1 32.8,212.7 34.9,212.3 37,211.7 39.1,211.1 41.3,210.5 43.4,209.7 45.5,208.9 47.6,208 49.8,207.1 51.9,206.1 54,205 56.1,203.8 58.3,202.6 60.4,201.3 62.5,199.9 64.6,198.4 66.8,196.9 68.9,195.3 71,193.7 73.1,192 75.3,190.2 77.4,188.3 79.5,186.4 81.6,184.3 83.8,182.3 85.9,180.1 88,177.9 90.1,175.6 92.3,173.2 94.4,170.8 96.5,168.3 98.7,165.7 100.8,163.1 102.9,160.4 105,157.6 107.2,154.7 109.3,151.8 111.4,148.8 113.5,145.7 115.7,142.6 117.8,139.4 119.9,136.1 122,132.7 124.2,129.3 126.3,125.8 128.4,122.3 130.5,118.6 132.7,114.9 134.8,111.2 136.9,107.3 139,103.4 141.2,99.4 143.3,95.4 145.4,91.2 147.5,87 149.7,82.8 151.8,78.4 153.9,74 156,69.6 158.2,65 160.3,60.4 162.4,55.7 164.5,50.9 166.7,46.1 168.8,41.2" fill="none" stroke="#2563c9" stroke-width="2.2" stroke-linejoin="round"/><line x1="51" y1="212.6" x2="178.1" y2="95.7" stroke="#c8324a" stroke-width="1.7" stroke-dasharray="5 4"/><line x1="60.9" y1="212.6" x2="178.1" y2="45.3" stroke="#4a7d3a" stroke-width="2"/><line x1="78.9" y1="186.9" x2="144" y2="186.9" stroke="rgba(31,37,48,0.45)" stroke-width="1.3" stroke-dasharray="4 3"/><line x1="144" y1="186.9" x2="144" y2="94" stroke="rgba(31,37,48,0.45)" stroke-width="1.3" stroke-dasharray="4 3"/><circle cx="78.9" cy="186.9" r="3.6" fill="#2563c9"/><circle cx="144" cy="94" r="3.6" fill="#2563c9"/><text x="161.8" y="43.2" font-size="14" text-anchor="end" fill="#2563c9"><tspan font-style="italic">y</tspan> = <tspan font-style="italic">x</tspan>²</text><text x="200" y="135.7" font-size="14" text-anchor="end" fill="#c8324a">tangent</text><text x="134" y="97" font-size="14" text-anchor="end" fill="#4a7d3a">sekant</text><text x="107.5" y="203.9" font-size="14" text-anchor="middle" fill="#1f2530"><tspan font-style="italic">ẋ</tspan> · <tspan font-style="italic">o</tspan></text><text x="149" y="178.9" font-size="14" fill="#1f2530"><tspan font-style="italic">ẏ</tspan> · <tspan font-style="italic">o</tspan></text><text x="71.9" y="179.9" font-size="14" text-anchor="end" fill="#1f2530">(<tspan font-style="italic">x</tspan>, <tspan font-style="italic">y</tspan>)</text></svg>
:::

När $o$ går mot 0 glider den andra punkten ned mot den första, och
sekanten övergår i tangenten.

## Metoden steg för steg, för $y = x^2$

**Steg 1.** Sätt in de ökade värdena i sambandet $y = x^2$ och utveckla
kvadraten.

$$
y + \dot{y}\,o = (x + \dot{x}\,o)^2 = x^2 + 2x\dot{x}\,o + \dot{x}^2 o^2
$$

**Steg 2.** Dra bort det ursprungliga sambandet, $y = x^2$, i båda led.

$$
\dot{y}\,o = 2x\dot{x}\,o + \dot{x}^2 o^2
$$

**Steg 3.** Dividera båda led med $o$.

$$
\dot{y} = 2x\dot{x} + \dot{x}^2 o
$$

**Steg 4.** Stryk de termer som fortfarande innehåller $o$, eftersom de är
försvinnande små.

$$
\dot{y} = 2x\dot{x}
$$

Kvoten mellan de två fluxionerna är kurvans lutning:
$\dfrac{\dot{y}}{\dot{x}} = 2x$. Då $x = 5$ blir lutningen $10$, samma svar
som derivatans definition gav i Exempel 1 i genomgången.

## Samma räkning som vår, med en svag punkt

Steg 3 och 4 är precis det vi gör när vi förkortar bort $h$ och sedan
sätter in $h = 0$. Men Newton gör två saker med $o$ som inte går ihop. I
steg 3 dividerar han med $o$, och det är bara tillåtet om $o$ inte är 0. I
steg 4 stryker han termerna med $o$, som om $o$ ändå vore 0.

Filosofen och biskopen George Berkeley slog ned på just detta i skriften
*The Analyst* år 1734. Han undrade om de försvinnande storheterna var spöken
av storheter som inte längre finns. Kritiken var riktig, och det dröjde till
1800-talet innan matematikerna kunde reda ut den. Lösningen blev gränsvärdet,
som Augustin-Louis Cauchy och senare Karl Weierstrass gav en exakt
definition. Då räcker det att fråga vilket värde kvoten närmar sig när $h$ går
mot 0, utan att någonsin dividera med 0. Det är därför derivatans definition
skrivs med $\displaystyle\lim_{h \to 0}$.

## Newton och Leibniz

Ungefär samtidigt, och utan att känna till Newtons arbete, kom den tyske
matematikern Gottfried Wilhelm Leibniz fram till samma idéer. Han skrev
derivatan som en kvot, $\dfrac{dy}{dx}$, och publicerade sin metod 1684,
långt innan Newton gav ut sin. Det ledde till en bitter strid om vem som
hade varit först. I dag anses de båda ha kommit fram till metoden var för
sig.

Båda beteckningarna lever kvar vid sidan av $f'(x)$, som Joseph-Louis Lagrange
införde på 1700-talet. Newtons prick används fortfarande i fysiken, där
$\dot{x}$ betyder hur snabbt läget $x$ ändras, alltså hastigheten.
:::

::: sammanfattning "Sammanfattning"

::: sampunkt "Derivata"
- **Derivatan** i en punkt är tangentens lutning där, alltså kurvans lutning.
- $f'(a)$, "$f$ prim av $a$", är ett tal: lutningen då $x = a$.
- $f'(x)$ är en funktion som ger lutningen för vilket $x$ som helst.
:::

::: sampunkt "Från sekant till tangent"
- Sekantens lutning är $\dfrac{f(a+h) - f(a)}{h}$.
- När $h$ går mot 0 övergår sekanten i tangenten.

::: figur
<svg class="sam-skala" style="--sam-fig-h: 9.5em" viewBox="4 2 206 140" width="278" height="189" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="En kurva med en grön sekant genom punkterna där x = a och x = a + h, och en röd streckad tangent i punkten där x = a. När h går mot 0 övergår sekanten i tangenten."><line x1="12" y1="122" x2="195" y2="122" stroke="#1f2530" stroke-width="1.6"/><polygon points="204,122 194,117.5 194,126.5" fill="#1f2530"/><line x1="22" y1="130" x2="22" y2="15" stroke="#1f2530" stroke-width="1.6"/><polygon points="22,6 17.5,16 26.5,16" fill="#1f2530"/><text x="204" y="138" font-size="14" text-anchor="end" fill="#1f2530"><tspan font-style="italic">x</tspan></text><text x="30" y="17" font-size="14" fill="#1f2530"><tspan font-style="italic">y</tspan></text><line x1="67.6" y1="105.7" x2="67.6" y2="122" stroke="rgba(31,37,48,0.45)" stroke-width="1.2" stroke-dasharray="3 3"/><line x1="151.2" y1="60.4" x2="151.2" y2="122" stroke="rgba(31,37,48,0.45)" stroke-width="1.2" stroke-dasharray="3 3"/><polyline points="22,112.2 26.1,112.1 30.2,112 34.3,111.7 38.3,111.4 42.4,110.9 46.5,110.3 50.6,109.7 54.7,108.9 58.8,108 62.9,107 66.9,105.9 71,104.7 75.1,103.5 79.2,102.1 83.3,100.6 87.4,98.9 91.4,97.2 95.5,95.4 99.6,93.5 103.7,91.5 107.8,89.4 111.9,87.1 116,84.8 120,82.4 124.1,79.8 128.2,77.2 132.3,74.5 136.4,71.6 140.5,68.7 144.6,65.6 148.6,62.4 152.7,59.2 156.8,55.8 160.9,52.4 165,48.8 169.1,45.1 173.1,41.3 177.2,37.4 181.3,33.5 185.4,29.4" fill="none" stroke="#2563c9" stroke-width="2.2" stroke-linejoin="round"/><line x1="29.6" y1="116.5" x2="193" y2="70.3" stroke="#c8324a" stroke-width="1.8" stroke-dasharray="5 3"/><line x1="42.9" y1="119.1" x2="189.2" y2="39.8" stroke="#4a7d3a" stroke-width="2"/><circle cx="67.6" cy="105.7" r="3.6" fill="#2563c9"/><circle cx="151.2" cy="60.4" r="3.6" fill="#2563c9"/><text x="67.6" y="138" font-size="14" text-anchor="middle" fill="#1f2530"><tspan font-style="italic">a</tspan></text><text x="151.2" y="138" font-size="14" text-anchor="middle" fill="#1f2530"><tspan font-style="italic">a</tspan> + <tspan font-style="italic">h</tspan></text><text x="137.2" y="58.4" font-size="14" text-anchor="end" fill="#4a7d3a">sekant</text><text x="157.2" y="101.1" font-size="14" fill="#c8324a">tangent</text></svg>
:::
:::

::: sampunkt "Derivatans definition"
I punkten där $x = a$:

$$
f'(a) = \lim_{h \to 0} \frac{f(a+h) - f(a)}{h}
$$

För vilket $x$ som helst:

$$
f'(x) = \lim_{h \to 0} \frac{f(x+h) - f(x)}{h}
$$
:::

::: sampunkt "Steg för steg"
1. Ställ upp definitionen och förenkla täljaren.
2. **Bryt ut $h$** och förkorta. Innan dess ger $h = 0$ division med 0.
3. Sätt in $h = 0$.
- För $f(x) = x^2$: $\dfrac{10h + h^2}{h} = 10 + h$, alltså $f'(5) = 10$.
:::

:::
