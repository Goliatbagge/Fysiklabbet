---
id: ma1c-2.11
title: Olikheter
course: Matematik nivå 1c
chapter: Algebra och ekvationer
chapterNumber: 2
section: '2.11'
---

# Olikheter

När två led är lika har vi en **ekvation** (likhet) som skrivs med
likhetstecken, =. När två led är olika har vi en **olikhet** som skrivs med
olikhetstecken. Det finns flera olikhetstecken.

::: formel "Olikhetstecken"
| Tecken | Betydelse (läst från vänster till höger) |
| --- | --- |
| < | mindre än |
| > | större än |
| ≤ | mindre än eller lika med |
| ≥ | större än eller lika med |

Exempel: $3x - 4 = 2$ är en <u>ekvation</u>. $3x - 4 < 2$ är en <u>olikhet</u>.
:::

Tolkningen av olikhetstecknen gäller om vi läser från vänster till höger.
Vi utläser alltså $3 < 5$ som "3 är mindre än 5".

En kom ihåg-regel är att olikhetstecknet "gapar åt" det *större* värdet. En
annan är att man ser det som en pil som pekar på det *mindre* värdet.

::: formel "Lösa olikheter"
Olikheter löses på samma sätt som ekvationer, men olikhetstecknet **vänds**
vid *division eller multiplikation med negativa tal*. Olikheter av andra
graden löser vi genom att undersöka gränsfallet (se exemplet nedan).

::: härledning "Undersökning — Olikhetstecknets vändning"
Vi vet att $5 > 3$.

Om vi multiplicerar eller dividerar med ett negativt tal, till exempel (−1), får
vi

$$
5 \cdot (-1) > 3 \cdot (-1)
$$

$$
-5 > -3
$$

Men detta är ju falskt eftersom −5 är *mindre* än −3. Alltså måste
olikhetstecknet vändas, det vill säga $-5 < -3$, vid multiplikation och division
med negativa tal.
:::
:::

::: exempel "Exempel 1 — Lös olikheterna (Mellan)"
hjälpmedel: utan
**Lös<br>a)&nbsp;$3x - 5 < 22$&emsp;&emsp;b)&nbsp;$7(6 - x) \leq 105$&emsp;&emsp;c)&nbsp;$\dfrac{6a}{5} > 3a - 18$**

::: handskrift
typ: losolikhet
:::

::: textlosning
**a)** Vi adderar 5 till båda led:

$$
3x - 5 + 5 < 22 + 5
$$

$$
3x < 27
$$

Vi dividerar båda led med 3:

$$
\frac{3x}{3} < \frac{27}{3}
$$

$$
x < 9
$$

**Svar:** $x < 9$

**b)** Vi utvecklar parentesen:

$$
42 - 7x \leq 105
$$

Vi subtraherar 42 från båda led:

$$
42 - 7x - 42 \leq 105 - 42
$$

$$
-7x \leq 63
$$

Vi dividerar med (−7) i båda led. Eftersom vi dividerar med ett negativt
tal ska olikhetstecknet vändas:

$$
\frac{-7x}{-7} \geq \frac{63}{-7}
$$

$$
x \geq -9
$$

**Svar:** $x \geq -9$

**c)** Vi multiplicerar båda led med 5 (vilket motsvarar täljaren = kvoten
· nämnaren):

$$
5 \cdot \frac{6a}{5} > 5 \cdot (3a - 18)
$$

$$
6a > 5(3a - 18)
$$

$$
6a > 15a - 90
$$

Vi har variabeltermer på båda sidor. Vi tar bort $a$-termen från VL och
löser sedan som vanligt. Subtraherar $6a$ från båda led:

$$
0 > 9a - 90
$$

Adderar 90 till båda led:

$$
90 > 9a
$$

Dividerar med 9:

$$
\frac{90}{9} > \frac{9a}{9}
$$

$$
10 > a
$$

När vi svarar med en olikhet vill vi som regel ha variabeln till vänster
om olikhetstecknet. När vi nu vänder på "10" och "$a$" måste också
olikhetstecknet vändas, det vill säga $a < 10$.

**Svar:** $a < 10$
:::
:::

::: exempel "Exempel 2 — Olikheter av andra graden (Mellan)"
hjälpmedel: utan
**Lös<br>a)&nbsp;$x^2 < 4$&emsp;&emsp;b)&nbsp;$x^2 > 4$**

::: handskrift
typ: andragradsolikhet
:::

::: textlosning
**a)** Att lösa olikheter av andra graden gör vi på ett annat sätt. Vi
undersöker vad som gäller på gränsen av intervallet.

På gränsen av intervallet är $x^2 = 4$, där lösningen är
$x = \pm\sqrt{4} = \pm 2$.

Vi ritar en tallinje och placerar punkter vid $x = -2$ och $x = 2$. För
att $x^2 < 4$ gäller nu att $x$ måste vara *mellan* −2 och 2, vilket vi
kan åskådliggöra med en sträcka däremellan:

::: figur
<svg viewBox="20 16 424 38" width="664" height="60" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="En tallinje från minus 6 till 6 med öppna ringar vid minus 2 och 2 och en markerad sträcka mellan dem: lösningen är alla tal mellan minus 2 och 2."><line x1="32" y1="28" x2="428" y2="28" stroke="#1f2530" stroke-width="1.4"/><line x1="38" y1="24" x2="38" y2="32" stroke="#1f2530" stroke-width="1.2"/><text x="38" y="46" font-size="12" text-anchor="middle" fill="#1f2530">−6</text><line x1="70" y1="24" x2="70" y2="32" stroke="#1f2530" stroke-width="1.2"/><text x="70" y="46" font-size="12" text-anchor="middle" fill="#1f2530">−5</text><line x1="102" y1="24" x2="102" y2="32" stroke="#1f2530" stroke-width="1.2"/><text x="102" y="46" font-size="12" text-anchor="middle" fill="#1f2530">−4</text><line x1="134" y1="24" x2="134" y2="32" stroke="#1f2530" stroke-width="1.2"/><text x="134" y="46" font-size="12" text-anchor="middle" fill="#1f2530">−3</text><line x1="166" y1="24" x2="166" y2="32" stroke="#1f2530" stroke-width="1.2"/><text x="166" y="46" font-size="12" text-anchor="middle" fill="#1f2530">−2</text><line x1="198" y1="24" x2="198" y2="32" stroke="#1f2530" stroke-width="1.2"/><text x="198" y="46" font-size="12" text-anchor="middle" fill="#1f2530">−1</text><line x1="230" y1="24" x2="230" y2="32" stroke="#1f2530" stroke-width="1.2"/><text x="230" y="46" font-size="12" text-anchor="middle" fill="#1f2530">0</text><line x1="262" y1="24" x2="262" y2="32" stroke="#1f2530" stroke-width="1.2"/><text x="262" y="46" font-size="12" text-anchor="middle" fill="#1f2530">1</text><line x1="294" y1="24" x2="294" y2="32" stroke="#1f2530" stroke-width="1.2"/><text x="294" y="46" font-size="12" text-anchor="middle" fill="#1f2530">2</text><line x1="326" y1="24" x2="326" y2="32" stroke="#1f2530" stroke-width="1.2"/><text x="326" y="46" font-size="12" text-anchor="middle" fill="#1f2530">3</text><line x1="358" y1="24" x2="358" y2="32" stroke="#1f2530" stroke-width="1.2"/><text x="358" y="46" font-size="12" text-anchor="middle" fill="#1f2530">4</text><line x1="390" y1="24" x2="390" y2="32" stroke="#1f2530" stroke-width="1.2"/><text x="390" y="46" font-size="12" text-anchor="middle" fill="#1f2530">5</text><line x1="422" y1="24" x2="422" y2="32" stroke="#1f2530" stroke-width="1.2"/><text x="422" y="46" font-size="12" text-anchor="middle" fill="#1f2530">6</text><line x1="172" y1="28" x2="288" y2="28" stroke="#2563c9" stroke-width="3.5" stroke-linecap="butt"/><circle cx="166" cy="28" r="5.5" fill="#f7f2e8" stroke="#2563c9" stroke-width="2"/><circle cx="294" cy="28" r="5.5" fill="#f7f2e8" stroke="#2563c9" stroke-width="2"/></svg>
:::

Detta intervall beskrivs av $-2 < x < 2$.

**Svar:** $-2 < x < 2$

**b)** Vi studerar gränsen av intervallet, som återigen är $x^2 = 4$ där
lösningen är $x = \pm\sqrt{4} = \pm 2$. På motsvarande sätt som i
a-uppgiften placerar vi punkter vid $x = -2$ och $x = 2$.

För att $x^2 > 4$ gäller nu att $x$ måste vara *större än 2* eller
*mindre än −2*, vilket kan åskådliggöras med strålarna nedan:

::: figur
<svg viewBox="20 16 424 38" width="664" height="60" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="En tallinje från minus 6 till 6 med öppna ringar vid minus 2 och 2 och markerade strålar utåt från dem: lösningen är alla tal mindre än minus 2 eller större än 2."><line x1="32" y1="28" x2="428" y2="28" stroke="#1f2530" stroke-width="1.4"/><line x1="38" y1="24" x2="38" y2="32" stroke="#1f2530" stroke-width="1.2"/><text x="38" y="46" font-size="12" text-anchor="middle" fill="#1f2530">−6</text><line x1="70" y1="24" x2="70" y2="32" stroke="#1f2530" stroke-width="1.2"/><text x="70" y="46" font-size="12" text-anchor="middle" fill="#1f2530">−5</text><line x1="102" y1="24" x2="102" y2="32" stroke="#1f2530" stroke-width="1.2"/><text x="102" y="46" font-size="12" text-anchor="middle" fill="#1f2530">−4</text><line x1="134" y1="24" x2="134" y2="32" stroke="#1f2530" stroke-width="1.2"/><text x="134" y="46" font-size="12" text-anchor="middle" fill="#1f2530">−3</text><line x1="166" y1="24" x2="166" y2="32" stroke="#1f2530" stroke-width="1.2"/><text x="166" y="46" font-size="12" text-anchor="middle" fill="#1f2530">−2</text><line x1="198" y1="24" x2="198" y2="32" stroke="#1f2530" stroke-width="1.2"/><text x="198" y="46" font-size="12" text-anchor="middle" fill="#1f2530">−1</text><line x1="230" y1="24" x2="230" y2="32" stroke="#1f2530" stroke-width="1.2"/><text x="230" y="46" font-size="12" text-anchor="middle" fill="#1f2530">0</text><line x1="262" y1="24" x2="262" y2="32" stroke="#1f2530" stroke-width="1.2"/><text x="262" y="46" font-size="12" text-anchor="middle" fill="#1f2530">1</text><line x1="294" y1="24" x2="294" y2="32" stroke="#1f2530" stroke-width="1.2"/><text x="294" y="46" font-size="12" text-anchor="middle" fill="#1f2530">2</text><line x1="326" y1="24" x2="326" y2="32" stroke="#1f2530" stroke-width="1.2"/><text x="326" y="46" font-size="12" text-anchor="middle" fill="#1f2530">3</text><line x1="358" y1="24" x2="358" y2="32" stroke="#1f2530" stroke-width="1.2"/><text x="358" y="46" font-size="12" text-anchor="middle" fill="#1f2530">4</text><line x1="390" y1="24" x2="390" y2="32" stroke="#1f2530" stroke-width="1.2"/><text x="390" y="46" font-size="12" text-anchor="middle" fill="#1f2530">5</text><line x1="422" y1="24" x2="422" y2="32" stroke="#1f2530" stroke-width="1.2"/><text x="422" y="46" font-size="12" text-anchor="middle" fill="#1f2530">6</text><line x1="36" y1="28" x2="160" y2="28" stroke="#2563c9" stroke-width="3.5" stroke-linecap="butt"/><polygon points="24,28 36,23 36,33" fill="#2563c9"/><line x1="300" y1="28" x2="424" y2="28" stroke="#2563c9" stroke-width="3.5" stroke-linecap="butt"/><polygon points="436,28 424,23 424,33" fill="#2563c9"/><circle cx="166" cy="28" r="5.5" fill="#f7f2e8" stroke="#2563c9" stroke-width="2"/><circle cx="294" cy="28" r="5.5" fill="#f7f2e8" stroke="#2563c9" stroke-width="2"/></svg>
:::

Dessa intervall beskrivs av $x < -2$ och $x > 2$.

**Svar:** $x < -2$ och $x > 2$.
:::
:::

## Olikheter i ett koordinatsystem

En olikhet kan också ha två variabler, *x* och *y*. Då beskriver den inte
ett intervall på en tallinje, utan ett **område** i ett koordinatsystem:
alla punkter $(x, y)$ vars koordinater gör att olikheten stämmer.

Linjen $y = 2$ i figuren nedan är vågrät, eftersom alla punkter på den har
*y*-koordinaten 2. Ovanför linjen är *y* större än 2, och under linjen är
*y* mindre än 2. Olikheten $y > 2$ beskriver alltså hela området ovanför
linjen.

::: figur
<svg viewBox="-95 -165 259 234" width="352" height="318" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="Den streckade vågräta linjen y lika med 2 delar koordinatsystemet i två delar. Området ovanför linjen är skuggat och beskrivs av y större än 2. Under linjen är y mindre än 2."><line x1="-78" y1="65" x2="-78" y2="-143" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="-52" y1="65" x2="-52" y2="-143" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="-26" y1="65" x2="-26" y2="-143" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="26" y1="65" x2="26" y2="-143" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="52" y1="65" x2="52" y2="-143" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="78" y1="65" x2="78" y2="-143" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="104" y1="65" x2="104" y2="-143" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="130" y1="65" x2="130" y2="-143" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="-91" y1="52" x2="143" y2="52" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="-91" y1="26" x2="143" y2="26" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="-91" y1="-26" x2="143" y2="-26" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="-91" y1="-52" x2="143" y2="-52" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="-91" y1="-78" x2="143" y2="-78" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="-91" y1="-104" x2="143" y2="-104" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="-91" y1="-130" x2="143" y2="-130" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><polygon points="-91.0,-52.0 143.0,-52.0 143.0,-143.0 -91.0,-143.0" fill="rgba(37,99,201,0.16)" stroke="none"/><line x1="-91" y1="0" x2="153" y2="0" stroke="#1f2530" stroke-width="1.6"/><polygon points="161,0 151,-4.5 151,4.5" fill="#1f2530"/><line x1="0" y1="65" x2="0" y2="-153" stroke="#1f2530" stroke-width="1.6"/><polygon points="0,-161 -4.5,-151 4.5,-151" fill="#1f2530"/><text x="159" y="19" font-size="14" text-anchor="end" fill="#1f2530"><tspan font-style="italic">x</tspan></text><text x="9" y="-155" font-size="14" text-anchor="start" fill="#1f2530"><tspan font-style="italic">y</tspan></text><line x1="-78" y1="-3.5" x2="-78" y2="3.5" stroke="#1f2530" stroke-width="1.2"/><text x="-78" y="16" font-size="12" text-anchor="middle" fill="#1f2530">−3</text><line x1="-52" y1="-3.5" x2="-52" y2="3.5" stroke="#1f2530" stroke-width="1.2"/><text x="-52" y="16" font-size="12" text-anchor="middle" fill="#1f2530">−2</text><line x1="-26" y1="-3.5" x2="-26" y2="3.5" stroke="#1f2530" stroke-width="1.2"/><text x="-26" y="16" font-size="12" text-anchor="middle" fill="#1f2530">−1</text><line x1="26" y1="-3.5" x2="26" y2="3.5" stroke="#1f2530" stroke-width="1.2"/><text x="26" y="16" font-size="12" text-anchor="middle" fill="#1f2530">1</text><line x1="52" y1="-3.5" x2="52" y2="3.5" stroke="#1f2530" stroke-width="1.2"/><text x="52" y="16" font-size="12" text-anchor="middle" fill="#1f2530">2</text><line x1="78" y1="-3.5" x2="78" y2="3.5" stroke="#1f2530" stroke-width="1.2"/><text x="78" y="16" font-size="12" text-anchor="middle" fill="#1f2530">3</text><line x1="104" y1="-3.5" x2="104" y2="3.5" stroke="#1f2530" stroke-width="1.2"/><text x="104" y="16" font-size="12" text-anchor="middle" fill="#1f2530">4</text><line x1="130" y1="-3.5" x2="130" y2="3.5" stroke="#1f2530" stroke-width="1.2"/><text x="130" y="16" font-size="12" text-anchor="middle" fill="#1f2530">5</text><line x1="-3.5" y1="52" x2="3.5" y2="52" stroke="#1f2530" stroke-width="1.2"/><text x="-6" y="56" font-size="12" text-anchor="end" fill="#1f2530">−2</text><line x1="-3.5" y1="26" x2="3.5" y2="26" stroke="#1f2530" stroke-width="1.2"/><text x="-6" y="30" font-size="12" text-anchor="end" fill="#1f2530">−1</text><line x1="-3.5" y1="-26" x2="3.5" y2="-26" stroke="#1f2530" stroke-width="1.2"/><text x="-6" y="-22" font-size="12" text-anchor="end" fill="#1f2530">1</text><line x1="-3.5" y1="-52" x2="3.5" y2="-52" stroke="#1f2530" stroke-width="1.2"/><text x="-6" y="-48" font-size="12" text-anchor="end" fill="#1f2530">2</text><line x1="-3.5" y1="-78" x2="3.5" y2="-78" stroke="#1f2530" stroke-width="1.2"/><text x="-6" y="-74" font-size="12" text-anchor="end" fill="#1f2530">3</text><line x1="-3.5" y1="-104" x2="3.5" y2="-104" stroke="#1f2530" stroke-width="1.2"/><text x="-6" y="-100" font-size="12" text-anchor="end" fill="#1f2530">4</text><line x1="-3.5" y1="-130" x2="3.5" y2="-130" stroke="#1f2530" stroke-width="1.2"/><text x="-6" y="-126" font-size="12" text-anchor="end" fill="#1f2530">5</text><line x1="-91.0" y1="-52.0" x2="143.0" y2="-52.0" stroke="#2563c9" stroke-width="2" stroke-dasharray="7 5"/><text x="83.2" y="-58.5" font-size="13" text-anchor="start" fill="#2563c9"><tspan font-style="italic">y</tspan> = 2</text><text x="-57.2" y="-93.6" font-size="14" text-anchor="start" fill="#2563c9"><tspan font-style="italic">y</tspan> &gt; 2</text><text x="-57.2" y="-23.4" font-size="14" text-anchor="start" fill="#b8641c"><tspan font-style="italic">y</tspan> &lt; 2</text></svg>

Området $y > 2$. Linjen är streckad, eftersom punkterna på linjen har
$y = 2$ och inte hör till området.
:::

::: formel "Områden i ett koordinatsystem"
- Vågrät linje, till exempel $y = 2$: området **ovanför** är $y > 2$, området **under** är $y < 2$.
- Lodrät linje, till exempel $x = 5$: området **till höger** är $x > 5$, området **till vänster** är $x < 5$.
- Linjen $y = x$, där koordinaterna är lika: **ovanför** den är $y > x$, **under** den är $y < x$.
- Vid $\leq$ och $\geq$ hör linjen till området och ritas **heldragen**. Vid $<$ och $>$ hör den inte dit och ritas **streckad**.
:::

Ska flera olikheter gälla samtidigt är området den del av koordinatsystemet
där **alla** olikheterna stämmer, alltså där områdena överlappar varandra.
En punkt ligger i området om dess koordinater uppfyller varje olikhet. Det
prövar vi genom att sätta in koordinaterna, en olikhet i taget.

::: exempel "Exempel 3 — Beskriv ett område med olikheter (Mellan)"
hjälpmedel: utan
**Det skuggade området i figuren begränsas av linjerna $y = 1$, $x = 5$ och $y = x$.<br>a) Teckna de olikheter som tillsammans beskriver området.<br>b) Avgör om punkterna $(4, 2)$ och $(2, 3)$ ligger i området.**

::: figur
<svg viewBox="-46 -204 249 250" width="338" height="339" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="Ett skuggat triangulärt område med hörnen 1 komma 1, 5 komma 1 och 5 komma 5. Det begränsas av den vågräta linjen y lika med 1, den lodräta linjen x lika med 5 och linjen y lika med x. Alla tre linjerna är heldragna."><line x1="-28" y1="42" x2="-28" y2="-182" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="28" y1="42" x2="28" y2="-182" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="56" y1="42" x2="56" y2="-182" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="84" y1="42" x2="84" y2="-182" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="112" y1="42" x2="112" y2="-182" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="140" y1="42" x2="140" y2="-182" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="168" y1="42" x2="168" y2="-182" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="-42" y1="28" x2="182" y2="28" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="-42" y1="-28" x2="182" y2="-28" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="-42" y1="-56" x2="182" y2="-56" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="-42" y1="-84" x2="182" y2="-84" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="-42" y1="-112" x2="182" y2="-112" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="-42" y1="-140" x2="182" y2="-140" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="-42" y1="-168" x2="182" y2="-168" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><polygon points="28.0,-28.0 140.0,-28.0 140.0,-140.0" fill="rgba(37,99,201,0.16)" stroke="none"/><line x1="-42" y1="0" x2="192" y2="0" stroke="#1f2530" stroke-width="1.6"/><polygon points="200,0 190,-4.5 190,4.5" fill="#1f2530"/><line x1="0" y1="42" x2="0" y2="-192" stroke="#1f2530" stroke-width="1.6"/><polygon points="0,-200 -4.5,-190 4.5,-190" fill="#1f2530"/><text x="198" y="19" font-size="14" text-anchor="end" fill="#1f2530"><tspan font-style="italic">x</tspan></text><text x="9" y="-194" font-size="14" text-anchor="start" fill="#1f2530"><tspan font-style="italic">y</tspan></text><line x1="-28" y1="-3.5" x2="-28" y2="3.5" stroke="#1f2530" stroke-width="1.2"/><text x="-28" y="16" font-size="12" text-anchor="middle" fill="#1f2530">−1</text><line x1="28" y1="-3.5" x2="28" y2="3.5" stroke="#1f2530" stroke-width="1.2"/><text x="28" y="16" font-size="12" text-anchor="middle" fill="#1f2530">1</text><line x1="56" y1="-3.5" x2="56" y2="3.5" stroke="#1f2530" stroke-width="1.2"/><text x="56" y="16" font-size="12" text-anchor="middle" fill="#1f2530">2</text><line x1="84" y1="-3.5" x2="84" y2="3.5" stroke="#1f2530" stroke-width="1.2"/><text x="84" y="16" font-size="12" text-anchor="middle" fill="#1f2530">3</text><line x1="112" y1="-3.5" x2="112" y2="3.5" stroke="#1f2530" stroke-width="1.2"/><text x="112" y="16" font-size="12" text-anchor="middle" fill="#1f2530">4</text><line x1="140" y1="-3.5" x2="140" y2="3.5" stroke="#1f2530" stroke-width="1.2"/><line x1="168" y1="-3.5" x2="168" y2="3.5" stroke="#1f2530" stroke-width="1.2"/><text x="168" y="16" font-size="12" text-anchor="middle" fill="#1f2530">6</text><line x1="-3.5" y1="28" x2="3.5" y2="28" stroke="#1f2530" stroke-width="1.2"/><text x="-6" y="32" font-size="12" text-anchor="end" fill="#1f2530">−1</text><line x1="-3.5" y1="-28" x2="3.5" y2="-28" stroke="#1f2530" stroke-width="1.2"/><text x="-6" y="-24" font-size="12" text-anchor="end" fill="#1f2530">1</text><line x1="-3.5" y1="-56" x2="3.5" y2="-56" stroke="#1f2530" stroke-width="1.2"/><text x="-6" y="-52" font-size="12" text-anchor="end" fill="#1f2530">2</text><line x1="-3.5" y1="-84" x2="3.5" y2="-84" stroke="#1f2530" stroke-width="1.2"/><text x="-6" y="-80" font-size="12" text-anchor="end" fill="#1f2530">3</text><line x1="-3.5" y1="-112" x2="3.5" y2="-112" stroke="#1f2530" stroke-width="1.2"/><text x="-6" y="-108" font-size="12" text-anchor="end" fill="#1f2530">4</text><line x1="-3.5" y1="-140" x2="3.5" y2="-140" stroke="#1f2530" stroke-width="1.2"/><text x="-6" y="-136" font-size="12" text-anchor="end" fill="#1f2530">5</text><line x1="-3.5" y1="-168" x2="3.5" y2="-168" stroke="#1f2530" stroke-width="1.2"/><text x="-6" y="-164" font-size="12" text-anchor="end" fill="#1f2530">6</text><line x1="-42.0" y1="-28.0" x2="179.2" y2="-28.0" stroke="#1f2530" stroke-width="2"/><line x1="140.0" y1="42.0" x2="140.0" y2="-179.2" stroke="#1f2530" stroke-width="2"/><line x1="-39.2" y1="39.2" x2="176.4" y2="-176.4" stroke="#1f2530" stroke-width="2"/><text x="156.8" y="-33.0" font-size="13" text-anchor="start" fill="#1f2530"><tspan font-style="italic">y</tspan> = 1</text><text x="135.8" y="-170.8" font-size="13" text-anchor="end" fill="#1f2530"><tspan font-style="italic">x</tspan> = 5</text><text x="155.4" y="-128.8" font-size="13" text-anchor="start" fill="#1f2530"><tspan font-style="italic">y</tspan> = <tspan font-style="italic">x</tspan></text></svg>
:::

::: handskrift
typ: omradeolikheter
:::

::: textlosning
**a)** Vi tar en gränslinje i taget och avgör på vilken sida om den
området ligger.

Linjen $y = 1$ är vågrät. Området ligger ovanför den, där *y* är större än
1. Linjen är heldragen och hör till området, så det ger $y \geq 1$.

Linjen $x = 5$ är lodrät. Området ligger till vänster om den, där *x* är
mindre än 5. Det ger $x \leq 5$.

Längs linjen $y = x$ är koordinaterna lika. Området ligger under linjen,
där *y* är mindre än *x*. Punkten $(5, 2)$ ligger till exempel under
linjen, och där är $2 < 5$. Det ger $y \leq x$.

**Svar:** $\begin{cases} y \geq 1 \\ x \leq 5 \\ y \leq x \end{cases}$

**b)** Vi sätter in punktens koordinater i varje olikhet. Punkten ligger i
området bara om alla tre stämmer.

Punkten $(4, 2)$: $2 \geq 1$, $4 \leq 5$ och $2 \leq 4$. Alla tre stämmer.

Punkten $(2, 3)$: $3 \geq 1$ och $2 \leq 5$ stämmer, men $3 \leq 2$
stämmer inte. Punkten ligger ovanför linjen $y = x$.

**Svar:** $(4, 2)$ ligger i området, men inte $(2, 3)$.
:::
:::

::: sammanfattning "Sammanfattning"

::: sampunkt "Olikhetstecknen"
- $<$ mindre än, $>$ större än.
- $\leq$ mindre än eller lika med, $\geq$ större än eller lika med.
- Tecknet **gapar åt det större** värdet, eller pekar på det mindre som med
  en pil.

::: figur
<svg viewBox="2 4 278 86" width="352" height="109" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="Tva tallinjer. Pa den ovre ar alla tal mindre an 2 markerade, med en tom ring vid 2 eftersom 2 inte ingar. Pa den undre ar alla tal storre an eller lika med 2 markerade, med en ifylld ring vid 2 eftersom 2 ingar."><line x1="70" y1="18" x2="267" y2="18" stroke="#1f2530" stroke-width="1.4" stroke-linecap="butt"/><polygon points="276,18 267,22 267,14" fill="#1f2530"/><line x1="82" y1="14" x2="82" y2="22" stroke="#1f2530" stroke-width="1.2"/><text x="82" y="36" font-size="14" text-anchor="middle" fill="#1f2530">−1</text><line x1="110" y1="14" x2="110" y2="22" stroke="#1f2530" stroke-width="1.2"/><text x="110" y="36" font-size="14" text-anchor="middle" fill="#1f2530">0</text><line x1="138" y1="14" x2="138" y2="22" stroke="#1f2530" stroke-width="1.2"/><text x="138" y="36" font-size="14" text-anchor="middle" fill="#1f2530">1</text><line x1="166" y1="14" x2="166" y2="22" stroke="#1f2530" stroke-width="1.2"/><text x="166" y="36" font-size="14" text-anchor="middle" fill="#1f2530">2</text><line x1="194" y1="14" x2="194" y2="22" stroke="#1f2530" stroke-width="1.2"/><text x="194" y="36" font-size="14" text-anchor="middle" fill="#1f2530">3</text><line x1="222" y1="14" x2="222" y2="22" stroke="#1f2530" stroke-width="1.2"/><text x="222" y="36" font-size="14" text-anchor="middle" fill="#1f2530">4</text><line x1="250" y1="14" x2="250" y2="22" stroke="#1f2530" stroke-width="1.2"/><text x="250" y="36" font-size="14" text-anchor="middle" fill="#1f2530">5</text><line x1="160" y1="18" x2="73" y2="18" stroke="#2563c9" stroke-width="3.5" stroke-linecap="butt"/><polygon points="62,18 73,13 73,23" fill="#2563c9"/><circle cx="166" cy="18" r="5" fill="#f7f2e8" stroke="#2563c9" stroke-width="2"/><text x="52" y="23" font-size="15" text-anchor="end" fill="#1f2530"><tspan font-style="italic">x</tspan> &lt; 2</text><line x1="70" y1="66" x2="267" y2="66" stroke="#1f2530" stroke-width="1.4" stroke-linecap="butt"/><polygon points="276,66 267,70 267,62" fill="#1f2530"/><line x1="82" y1="62" x2="82" y2="70" stroke="#1f2530" stroke-width="1.2"/><text x="82" y="84" font-size="14" text-anchor="middle" fill="#1f2530">−1</text><line x1="110" y1="62" x2="110" y2="70" stroke="#1f2530" stroke-width="1.2"/><text x="110" y="84" font-size="14" text-anchor="middle" fill="#1f2530">0</text><line x1="138" y1="62" x2="138" y2="70" stroke="#1f2530" stroke-width="1.2"/><text x="138" y="84" font-size="14" text-anchor="middle" fill="#1f2530">1</text><line x1="166" y1="62" x2="166" y2="70" stroke="#1f2530" stroke-width="1.2"/><text x="166" y="84" font-size="14" text-anchor="middle" fill="#1f2530">2</text><line x1="194" y1="62" x2="194" y2="70" stroke="#1f2530" stroke-width="1.2"/><text x="194" y="84" font-size="14" text-anchor="middle" fill="#1f2530">3</text><line x1="222" y1="62" x2="222" y2="70" stroke="#1f2530" stroke-width="1.2"/><text x="222" y="84" font-size="14" text-anchor="middle" fill="#1f2530">4</text><line x1="250" y1="62" x2="250" y2="70" stroke="#1f2530" stroke-width="1.2"/><text x="250" y="84" font-size="14" text-anchor="middle" fill="#1f2530">5</text><line x1="172" y1="66" x2="247" y2="66" stroke="#2563c9" stroke-width="3.5" stroke-linecap="butt"/><polygon points="258,66 247,71 247,61" fill="#2563c9"/><circle cx="166" cy="66" r="5" fill="#2563c9" stroke="#2563c9" stroke-width="2"/><text x="52" y="71" font-size="15" text-anchor="end" fill="#1f2530"><tspan font-style="italic">x</tspan> ≥ 2</text></svg>
:::
:::

::: sampunkt "Ekvation eller olikhet"
- $3x - 4 = 2$ är en **ekvation**, med ett bestämt svar.
- $3x - 4 < 2$ är en **olikhet**, med ett helt **intervall** av
  lösningar.
:::

::: sampunkt "Lösningen går som för ekvationer"
- Samma operationer i båda led, precis som vanligt.
:::

::: sampunkt "Den avgörande regeln"
- **Olikhetstecknet vänds vid multiplikation eller division med ett
  negativt tal.**
- Varför: $5 > 3$, men multiplicerat med $-1$ blir det
  $-5 < -3$.
- Att bara **flytta** termer vänder däremot ingenting.
:::

::: sampunkt "Andragradsolikheter"
- Lös **gränsfallet** som en vanlig ekvation, alltså med likhetstecken.
- Undersök sedan vilket intervall som uppfyller olikheten, till exempel
  genom att testa ett värde i varje del.
:::

::: sampunkt "Områden i ett koordinatsystem"
- $y > 2$: området **ovanför** den vågräta linjen $y = 2$.
- $x < 5$: området **till vänster om** den lodräta linjen $x = 5$.
- Heldragen linje vid $\leq$ och $\geq$, streckad vid $<$ och $>$.
- Flera olikheter: området där **alla** stämmer.

::: figur
<svg viewBox="2 0 198 140" width="238" height="168" class="sam-skala" style="--sam-fig-h: 6.5em" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="Ett koordinatsystem med den heldragna vagrata linjen y lika med 2 och den streckade lodrata linjen x lika med 5. Omradet ovanfor y lika med 2 och till vanster om x lika med 5 ar skuggat och beskrivs av y storre an eller lika med 2 och x mindre an 5."><g stroke="rgba(31,37,48,0.15)" stroke-width="1"><line x1="10" y1="4" x2="10" y2="138"/><line x1="54" y1="4" x2="54" y2="138"/><line x1="76" y1="4" x2="76" y2="138"/><line x1="98" y1="4" x2="98" y2="138"/><line x1="120" y1="4" x2="120" y2="138"/><line x1="164" y1="4" x2="164" y2="138"/><line x1="186" y1="4" x2="186" y2="138"/><line x1="4" y1="24" x2="190" y2="24"/><line x1="4" y1="46" x2="190" y2="46"/><line x1="4" y1="90" x2="190" y2="90"/><line x1="4" y1="134" x2="190" y2="134"/></g><polygon points="4,4 142,4 142,68 4,68" fill="rgba(37,99,201,0.16)"/><line x1="4" y1="112" x2="186" y2="112" stroke="#1f2530" stroke-width="1.6"/><polygon points="196,112 185,107 185,117" fill="#1f2530"/><line x1="32" y1="138" x2="32" y2="13" stroke="#1f2530" stroke-width="1.6"/><polygon points="32,3 27,14 37,14" fill="#1f2530"/><text x="197" y="131" font-size="16" text-anchor="end" fill="#1f2530"><tspan font-style="italic">x</tspan></text><text x="40" y="17" font-size="16" text-anchor="start" fill="#1f2530"><tspan font-style="italic">y</tspan></text><line x1="4" y1="68" x2="190" y2="68" stroke="#2563c9" stroke-width="2.2"/><line x1="142" y1="4" x2="142" y2="138" stroke="#2563c9" stroke-width="2.2" stroke-dasharray="7 5"/><text x="196" y="87" font-size="15" text-anchor="end" fill="#2563c9"><tspan font-style="italic">y</tspan> = 2</text><text x="148" y="21" font-size="15" text-anchor="start" fill="#2563c9"><tspan font-style="italic">x</tspan> = 5</text><text x="92" y="32" font-size="16" text-anchor="middle" fill="#2563c9"><tspan font-style="italic">y</tspan> ≥ 2</text><text x="92" y="56" font-size="16" text-anchor="middle" fill="#2563c9"><tspan font-style="italic">x</tspan> &lt; 5</text></svg>
:::
:::
:::
