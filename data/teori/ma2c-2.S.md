---
id: ma2c-2.S
title: Sammanfattning
course: Matematik nivå 2c
chapter: Algebra och andragradsekvationer
chapterNumber: 2
section: '2.S'
---

# Sammanfattning: Algebra och andragradsekvationer

Det här kapitlet handlade om andragradsuttryck och andragradsekvationer. Du har
utvecklat och faktoriserat uttryck med kvadreringsreglerna och konjugatregeln
och förkortat rationella uttryck. Sedan har du löst andragradsekvationer med
nollproduktmetoden, *pq*-formeln och *abc*-formeln, avgjort hur många lösningar
en ekvation har och använt andragradsekvationer i problemlösning. Till sist har
du löst rotekvationer.

## Begrepp att kunna

**Uttryck**

- **utveckla**: multiplicera ihop parenteser, så att uttrycket blir en summa av
  termer.
- **mittentermen** eller **den dubbla produkten**: termen $2ab$ i
  kvadreringsreglerna.
- **konjugat**: två uttryck med samma termer, där bara tecknet mellan termerna
  skiljer. $x + 8$ och $x - 8$ är konjugat till varandra.
- **faktorisera**: skriva ett uttryck som en multiplikation.
- **rationellt uttryck**: ett bråk där täljaren och nämnaren är polynom.

**Ekvationer**

- **koefficient**: talet som en variabel multipliceras med. I $x^2 - 5x + 6$ är
  koefficienten framför $x$ talet $-5$, och koefficienten framför $x^2$ är 1.
- **konstantterm**: termen utan variabel. I $x^2 - 5x + 6$ är den 6.
- **fullständig andragradsekvation**: en ekvation med både en $x^2$-term, en
  $x$-term och en konstantterm.
- **rot**: en lösning till en ekvation.
- **diskriminant**: uttrycket under rottecknet i *pq*-formeln eller
  *abc*-formeln. Den avgör hur många lösningar ekvationen har.
- **dubbelrot**: den enda lösningen när diskriminanten är 0.
- **förkasta en lösning**: stryka en lösning som inte är möjlig i problemet.

**Rotekvationer**

- **rotekvation**: en ekvation där variabeln står under ett rottecken.
- **falsk rot**: en lösning till den kvadrerade ekvationen som inte är en
  lösning till den ursprungliga.
- **variabelsubstitution**: att byta ut ett uttryck, till exempel $\sqrt{x}$, mot
  en ny variabel.

## Formler

::: formel "Kvadreringsreglerna"
$$
(a + b)^2 = a^2 + 2ab + b^2
$$

$$
(a - b)^2 = a^2 - 2ab + b^2
$$
:::

::: formel "Konjugatregeln"
$$
(a + b)(a - b) = a^2 - b^2
$$
:::

När du faktoriserar används reglerna baklänges, från högerledet till
vänsterledet.

::: formel "Nollproduktmetoden"
Om $a \cdot b = 0$ så är $a = 0$ eller $b = 0$.
:::

::: formel "*pq*-formeln"
Ekvationen

$$
x^2 + px + q = 0
$$

har lösningarna

$$
x = -\frac{p}{2} \pm \sqrt{\left(\frac{p}{2}\right)^2 - q}
$$

*p* = koefficienten framför $x$

*q* = konstanttermen
:::

::: formel "*abc*-formeln"
Om $a \neq 0$ har ekvationen

$$
ax^2 + bx + c = 0
$$

lösningarna

$$
x = -\frac{b}{2a} \pm \frac{\sqrt{b^2 - 4ac}}{2a}
$$

*a* = koefficienten framför $x^2$

*b* = koefficienten framför $x$

*c* = konstanttermen
:::

::: formel "Diskriminanten"
I *pq*-formeln är diskriminanten $\left(\dfrac{p}{2}\right)^2 - q$. I
*abc*-formeln är den $b^2 - 4ac$.

| Diskriminanten är | Ekvationen har |
| --- | --- |
| positiv | två lösningar |
| 0 | en lösning (dubbelrot) |
| negativ | inga reella lösningar |
:::

## Samband och metoder

**Utveckla uttryck**

- **Kvadreringsreglerna:** $(x + 5)^2 = x^2 + 10x + 25$ och
  $(x - 5)^2 = x^2 - 10x + 25$. Framför sista termen står det alltid plus.
- **Glöm inte mittentermen:** $(a + b)^2$ är inte $a^2 + b^2$. Pröva med tal:
  $(1 + 2)^2 = 9$, men $1^2 + 2^2 = 5$.
- **Hela termen upphöjs till 2:** $(4x)^2 = 16x^2$, inte $4x^2$.
- **Konjugatregeln:** $(2x + 3)(2x - 3) = 4x^2 - 9$.
- **Tal eller minustecken framför:** utveckla först inom parentes.
  $-(x - 4)^2$ blir $-(x^2 - 8x + 16)$ och sedan $-x^2 + 8x - 16$.
- **Huvudräkning:** $49 \cdot 51 = (50 - 1)(50 + 1)$, som är
  $50^2 - 1^2 = 2\,499$.

**Faktorisera uttryck**

- **Bryt ut först** och undersök sedan om någon regel passar.
  $3x^2 - 12$ blir $3(x^2 - 4)$ och sedan $3(x + 2)(x - 2)$.
- **Två termer:** "Kvadrat minus kvadrat är konjugat!"
  $x^2 - 36 = (x + 6)(x - 6)$. En summa av två kvadrater, som $x^2 + 36$, går
  inte att faktorisera med reglerna.
- **Tre termer:** när den första och den sista är kvadrater kan en
  kvadreringsregel passa. $x^2 - 14x + 49 = (x - 7)^2$, eftersom den dubbla
  produkten är $2 \cdot x \cdot 7 = 14x$.
- **Kontrollera mittentermen:** $x^2 + 10x + 16$ börjar och slutar med kvadrater,
  men den dubbla produkten är $2 \cdot x \cdot 4 = 8x$. Då passar ingen
  kvadreringsregel.

**Förkorta rationella uttryck**

- **Faktorisera täljaren och nämnaren först.** Sedan förkortar du med de faktorer
  som finns i båda:

$$
\frac{x^2 - 4}{3x + 6} = \frac{(x + 2)(x - 2)}{3(x + 2)} = \frac{x - 2}{3}
$$

- **Bara faktorer förkortas, aldrig termer.** I $\dfrac{x + 6}{6}$ får du inte
  förkorta med 6, eftersom 6 är en term i täljaren och inte en faktor.
- **Fel ordning i parentesen?** Bryt ut ett negativt tal:
  $12 - 4x = -4(x - 3)$.
- **Nämnaren får aldrig vara 0.** Uttrycket $\dfrac{x^2 - 4}{3x + 6}$ är inte
  definierat för $x = -2$.

**Välja metod till en andragradsekvation**

- **Ingen $x$-term**, som $x^2 = 49$: dra roten ur båda led, $x = \pm 7$.
- **Ingen konstantterm**, som $x^2 - 8x = 0$: bryt ut $x$ och använd
  nollproduktmetoden.
- **Redan faktoriserad**, som $(x - 2)(x + 9) = 0$: använd nollproduktmetoden
  direkt.
- **Fullständig**, som $x^2 + 2x - 15 = 0$: använd *pq*-formeln.
- **Fullständig, men koefficienten framför $x^2$ är inte 1**, som
  $2x^2 + x - 3 = 0$: använd *abc*-formeln, eller dividera båda led med
  koefficienten och använd *pq*-formeln.

**Nollproduktmetoden**

- **Samla allt i ena ledet och faktorisera.** $x^2 = 8x$ blir $x^2 - 8x = 0$ och
  sedan $x(x - 8) = 0$. Lösningarna är $x_1 = 0$ och $x_2 = 8$.
- **Dividera inte med $x$.** Då försvinner lösningen $x = 0$.
- **Ena ledet måste vara 0.** I $x(x - 4) = 12$ går det inte att sätta
  faktorerna lika med 12. Multiplicera in $x$, samla allt i ena ledet och använd
  *pq*-formeln.
- **Högre grad:** $x^3 - 25x = 0$ blir $x(x + 5)(x - 5) = 0$. Lösningarna är
  $x_1 = 0$, $x_2 = -5$ och $x_3 = 5$.
- **Från rötter till ekvation:** skriv en faktor för varje rot. Rötterna 2 och
  $-9$ ger $(x - 2)(x + 9) = 0$.

***pq*-formeln och *abc*-formeln**

- ***pq*-formeln** kräver att ena ledet är 0 och att koefficienten framför $x^2$
  är 1. Är den något annat dividerar du båda led med den.
- **Läs av med tecken.** I $x^2 + 2x - 15 = 0$ är $p = 2$ och $q = -15$. Formeln ger
  $x = -1 \pm \sqrt{1^2 + 15} = -1 \pm 4$. Lösningarna är $x_1 = -5$ och
  $x_2 = 3$.
- ***abc*-formeln** kräver bara att ena ledet är 0. I $2x^2 + x - 3 = 0$ är
  $a = 2$, $b = 1$ och $c = -3$. Formeln ger
  $x = -\dfrac{1}{4} \pm \dfrac{\sqrt{1^2 + 24}}{4}$, alltså
  $x = -\dfrac{1}{4} \pm \dfrac{5}{4}$. Lösningarna är $x_1 = -\dfrac{3}{2}$ och $x_2 = 1$.
- **Kontrollera** genom att sätta in lösningarna i den ursprungliga ekvationen.

**Antalet lösningar**

- **Räkna ut diskriminanten.** För $x^2 + 6x + 10 = 0$ är den
  $3^2 - 10 = -1$. Den är negativ, och $\sqrt{-1}$ är inget reellt tal. Ekvationen
  saknar reella lösningar.
- **Bestämma en konstant:** $x^2 - 6x + a = 0$ har diskriminanten $9 - a$. Den är
  0 när $a = 9$, och då har ekvationen en lösning. Den är negativ när $a > 9$, och
  då saknar ekvationen reella lösningar.
- **I grafen:** antalet lösningar är antalet punkter där parabeln möter
  *x*-axeln.

**Problemlösning**

- **Inför en variabel och ställ upp en ekvation.** En rektangel har arean
  $60\ \mathrm{cm}^2$, och den ena sidan är 4 cm längre än den andra. Är den
  kortare sidan $x$ cm blir ekvationen $x(x + 4) = 60$, som har lösningarna
  $x_1 = -10$ och $x_2 = 6$.
- **Pröva varje lösning mot texten.** En längd kan inte vara negativ, så
  $x_1 = -10$ förkastas. Sidorna är 6 cm och 10 cm.
- **En positiv lösning kan också vara omöjlig.** En gång genom en trädgård kan
  inte vara bredare än trädgården.
- **Ibland är båda lösningarna svar.** En boll som kastas uppåt kan passera samma
  höjd två gånger.
- **Svara på frågan.** Gäller den omkretsen räcker det inte med $x$.

**Rotekvationer**

- **Lös ut termen med rotuttrycket, kvadrera båda led och lös ekvationen.** Kvadrerar
  du båda led i $\sqrt{x + 1} = x - 1$ får du $x + 1 = x^2 - 2x + 1$, som har
  lösningarna $x_1 = 0$ och $x_2 = 3$.
- **Kontrollera varje lösning i den ursprungliga ekvationen.** $x = 3$ ger 2 i båda
  led och stämmer. $x = 0$ ger 1 i vänstra ledet och $-1$ i högra, så $x = 0$ är en
  falsk rot.
- **Varför blir det falska rötter?** Talen 1 och $-1$ är olika men har samma
  kvadrat. Kvadreringen kan därför göra två olika led lika.
- **Variabelsubstitution:** finns både $x$ och $\sqrt{x}$ i ekvationen sätter du
  $\sqrt{x} = t$ och $x = t^2$. Då blir $x - 2\sqrt{x} - 3 = 0$ till
  $t^2 - 2t - 3 = 0$, med lösningarna $t_1 = -1$ och $t_2 = 3$.
- **Negativa $t$ förkastas,** eftersom $\sqrt{x}$ aldrig är negativ. Kvar är
  $t = 3$, som ger $x = 3^2 = 9$. Kontrollera även den lösningen.

## Figurer värda att minnas

Kvadraten har sidan $a + b$ och arean $(a + b)^2$:

::: figur
<svg viewBox="4 2 196 196" width="240" height="240" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="En kvadrat med sidan a plus b, delad i fyra delar. De fyra delarna är en kvadrat med arean a i kvadrat, en mindre kvadrat med arean b i kvadrat och två lika stora rektanglar med arean a gånger b."><rect x="28" y="26" width="108" height="108" fill="#cfe3f2" stroke="#1f2530" stroke-width="1.3"/><rect x="136" y="26" width="60" height="108" fill="#f6e0db" stroke="#1f2530" stroke-width="1.3"/><rect x="28" y="134" width="108" height="60" fill="#f6e0db" stroke="#1f2530" stroke-width="1.3"/><rect x="136" y="134" width="60" height="60" fill="#cfe3f2" stroke="#1f2530" stroke-width="1.3"/><text x="82" y="18" font-size="16" text-anchor="middle" fill="#1f2530"><tspan font-style="italic">a</tspan></text><text x="166" y="18" font-size="16" text-anchor="middle" fill="#1f2530"><tspan font-style="italic">b</tspan></text><text x="21" y="86" font-size="16" text-anchor="end" fill="#1f2530"><tspan font-style="italic">a</tspan></text><text x="21" y="166" font-size="16" text-anchor="end" fill="#1f2530"><tspan font-style="italic">b</tspan></text><text x="82" y="86" font-size="16" text-anchor="middle" fill="#1f2530"><tspan font-style="italic">a</tspan><tspan dy="-6" font-size="12">2</tspan></text><text x="166" y="86" font-size="16" text-anchor="middle" fill="#1f2530"><tspan font-style="italic">ab</tspan></text><text x="82" y="166" font-size="16" text-anchor="middle" fill="#1f2530"><tspan font-style="italic">ab</tspan></text><text x="166" y="166" font-size="16" text-anchor="middle" fill="#1f2530"><tspan font-style="italic">b</tspan><tspan dy="-6" font-size="12">2</tspan></text></svg>

De två rektanglarna är mittentermen $2ab$.
:::

Diskriminanten avgör hur många gånger parabeln möter *x*-axeln:

::: figur
<svg class="dia-bred" viewBox="0 0 534 222" width="664" height="276" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="Tre parabler med samma form på olika höjd. Den första skär x-axeln i minus 1 och 3, den andra nuddar x-axeln i 1 och den tredje ligger helt ovanför x-axeln."><line x1="5.4" y1="102" x2="156.9" y2="102" stroke="#1f2530" stroke-width="1.4"/><polygon points="162.9,102 154.9,98.4 154.9,105.6" fill="#1f2530"/><line x1="60" y1="145.2" x2="60" y2="17.4" stroke="#1f2530" stroke-width="1.4"/><polygon points="60,11.4 56.4,19.4 63.6,19.4" fill="#1f2530"/><text x="162.9" y="94" font-size="14" text-anchor="end" fill="#1f2530" font-style="italic">x</text><text x="68" y="18.4" font-size="14" fill="#1f2530" font-style="italic">y</text><polyline points="5.3,17.4 7.8,25.4 10.3,33.2 12.9,40.6 15.4,47.8 17.9,54.7 20.4,61.4 23,67.8 25.5,73.9 28,79.7 30.5,85.3 33,90.6 35.6,95.6 38.1,100.4 40.6,104.8 43.1,109.1 45.7,113 48.2,116.7 50.7,120 53.2,123.2 55.8,126 58.3,128.6 60.8,130.9 63.3,132.9 65.9,134.7 68.4,136.2 70.9,137.4 73.4,138.4 76,139.1 78.5,139.5 81,139.6 83.5,139.5 86,139.1 88.6,138.4 91.1,137.4 93.6,136.2 96.1,134.7 98.7,132.9 101.2,130.9 103.7,128.6 106.2,126 108.8,123.2 111.3,120 113.8,116.7 116.3,113 118.9,109.1 121.4,104.8 123.9,100.4 126.4,95.6 129,90.6 131.5,85.3 134,79.7 136.5,73.9 139,67.8 141.6,61.4 144.1,54.7 146.6,47.8 149.1,40.6 151.7,33.2 154.2,25.4 156.7,17.4" fill="none" stroke="#2563c9" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"/><circle cx="39" cy="102" r="3.6" fill="#c0392b"/><text x="32" y="119" font-size="14" text-anchor="end" fill="#c0392b">−1</text><circle cx="123" cy="102" r="3.6" fill="#c0392b"/><text x="130" y="119" font-size="14" text-anchor="start" fill="#c0392b">3</text><text x="81" y="170" font-size="14" text-anchor="middle" fill="#1f2530"><tspan font-style="italic">y</tspan> = <tspan font-style="italic">x</tspan><tspan font-size="9.5" dy="-5">2</tspan><tspan dy="5"> − 2</tspan><tspan font-style="italic">x</tspan> − 3</text><text x="81" y="190.3" font-size="14" text-anchor="middle" fill="#1f2530">Diskriminant 4</text><text x="81" y="210.6" font-size="14" text-anchor="middle" fill="#1f2530" font-weight="600">två lösningar</text><line x1="183.4" y1="102" x2="334.9" y2="102" stroke="#1f2530" stroke-width="1.4"/><polygon points="340.9,102 332.9,98.4 332.9,105.6" fill="#1f2530"/><line x1="238" y1="145.2" x2="238" y2="17.4" stroke="#1f2530" stroke-width="1.4"/><polygon points="238,11.4 234.4,19.4 241.6,19.4" fill="#1f2530"/><text x="340.9" y="94" font-size="14" text-anchor="end" fill="#1f2530" font-style="italic">x</text><text x="246" y="18.4" font-size="14" fill="#1f2530" font-style="italic">y</text><polyline points="196,17.4 198.1,22.9 200.2,28.3 202.3,33.5 204.4,38.5 206.5,43.3 208.6,47.9 210.7,52.3 212.8,56.5 214.9,60.5 217,64.4 219.1,68.1 221.2,71.5 223.3,74.8 225.4,77.9 227.5,80.9 229.6,83.6 231.7,86.1 233.8,88.5 235.9,90.6 238,92.6 240.1,94.4 242.2,96 244.3,97.4 246.4,98.6 248.5,99.7 250.6,100.5 252.7,101.2 254.8,101.6 256.9,101.9 259,102 261.1,101.9 263.2,101.6 265.3,101.2 267.4,100.5 269.5,99.7 271.6,98.6 273.7,97.4 275.8,96 277.9,94.4 280,92.6 282.1,90.6 284.2,88.5 286.3,86.1 288.4,83.6 290.5,80.9 292.6,77.9 294.7,74.8 296.8,71.5 298.9,68.1 301,64.4 303.1,60.5 305.2,56.5 307.3,52.3 309.4,47.9 311.5,43.3 313.6,38.5 315.7,33.5 317.8,28.3 319.9,22.9 322,17.4" fill="none" stroke="#2563c9" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"/><circle cx="259" cy="102" r="3.6" fill="#c0392b"/><text x="259" y="122" font-size="14" text-anchor="middle" fill="#c0392b">1</text><text x="259" y="170" font-size="14" text-anchor="middle" fill="#1f2530"><tspan font-style="italic">y</tspan> = <tspan font-style="italic">x</tspan><tspan font-size="9.5" dy="-5">2</tspan><tspan dy="5"> − 2</tspan><tspan font-style="italic">x</tspan> + 1</text><text x="259" y="190.3" font-size="14" text-anchor="middle" fill="#1f2530">Diskriminant 0</text><text x="259" y="210.6" font-size="14" text-anchor="middle" fill="#1f2530" font-weight="600">en lösning</text><line x1="361.4" y1="102" x2="512.9" y2="102" stroke="#1f2530" stroke-width="1.4"/><polygon points="518.9,102 510.9,98.4 510.9,105.6" fill="#1f2530"/><line x1="416" y1="145.2" x2="416" y2="17.4" stroke="#1f2530" stroke-width="1.4"/><polygon points="416,11.4 412.4,19.4 419.6,19.4" fill="#1f2530"/><text x="518.9" y="94" font-size="14" text-anchor="end" fill="#1f2530" font-style="italic">x</text><text x="424" y="18.4" font-size="14" fill="#1f2530" font-style="italic">y</text><polyline points="390,17.4 391.6,20.5 393.2,23.5 394.7,26.3 396.3,29.1 397.9,31.8 399.4,34.3 401,36.8 402.6,39.1 404.1,41.4 405.7,43.5 407.3,45.5 408.8,47.5 410.4,49.3 412,51 413.5,52.7 415.1,54.2 416.7,55.6 418.2,56.9 419.8,58.1 421.3,59.2 422.9,60.2 424.5,61.1 426,61.8 427.6,62.5 429.2,63.1 430.7,63.6 432.3,63.9 433.9,64.2 435.4,64.3 437,64.4 438.6,64.3 440.1,64.2 441.7,63.9 443.3,63.6 444.8,63.1 446.4,62.5 448,61.8 449.5,61.1 451.1,60.2 452.7,59.2 454.2,58.1 455.8,56.9 457.3,55.6 458.9,54.2 460.5,52.7 462,51 463.6,49.3 465.2,47.5 466.7,45.5 468.3,43.5 469.9,41.4 471.4,39.1 473,36.8 474.6,34.3 476.1,31.8 477.7,29.1 479.3,26.3 480.8,23.5 482.4,20.5 484,17.4" fill="none" stroke="#2563c9" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"/><text x="437" y="170" font-size="14" text-anchor="middle" fill="#1f2530"><tspan font-style="italic">y</tspan> = <tspan font-style="italic">x</tspan><tspan font-size="9.5" dy="-5">2</tspan><tspan dy="5"> − 2</tspan><tspan font-style="italic">x</tspan> + 5</text><text x="437" y="190.3" font-size="14" text-anchor="middle" fill="#1f2530">Diskriminant −4</text><text x="437" y="210.6" font-size="14" text-anchor="middle" fill="#1f2530" font-weight="600">inga reella lösningar</text></svg><svg class="dia-smal" viewBox="0 0 210 660" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="Tre parabler med samma form på olika höjd. Den första skär x-axeln i minus 1 och 3, den andra nuddar x-axeln i 1 och den tredje ligger helt ovanför x-axeln." style="max-width:400px;width:100%;height:auto;display:none"><line x1="13.6" y1="104" x2="187" y2="104" stroke="#1f2530" stroke-width="1.4"/><polygon points="193,104 185,100.4 185,107.6" fill="#1f2530"/><line x1="78" y1="147.2" x2="78" y2="19.4" stroke="#1f2530" stroke-width="1.4"/><polygon points="78,13.4 74.4,21.4 81.6,21.4" fill="#1f2530"/><text x="193" y="96" font-size="14" text-anchor="end" fill="#1f2530" font-style="italic">x</text><text x="86" y="20.4" font-size="14" fill="#1f2530" font-style="italic">y</text><polyline points="18.1,19.4 20.8,27.4 23.6,35.2 26.4,42.6 29.1,49.8 31.9,56.7 34.7,63.4 37.4,69.8 40.2,75.9 43,81.7 45.7,87.3 48.5,92.6 51.2,97.6 54,102.4 56.8,106.8 59.5,111.1 62.3,115 65.1,118.7 67.8,122 70.6,125.2 73.4,128 76.1,130.6 78.9,132.9 81.7,134.9 84.4,136.7 87.2,138.2 89.9,139.4 92.7,140.4 95.5,141.1 98.2,141.5 101,141.6 103.8,141.5 106.5,141.1 109.3,140.4 112.1,139.4 114.8,138.2 117.6,136.7 120.3,134.9 123.1,132.9 125.9,130.6 128.6,128 131.4,125.2 134.2,122 136.9,118.7 139.7,115 142.5,111.1 145.2,106.8 148,102.4 150.8,97.6 153.5,92.6 156.3,87.3 159,81.7 161.8,75.9 164.6,69.8 167.3,63.4 170.1,56.7 172.9,49.8 175.6,42.6 178.4,35.2 181.2,27.4 183.9,19.4" fill="none" stroke="#2563c9" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"/><circle cx="55" cy="104" r="3.6" fill="#c0392b"/><text x="48" y="121" font-size="14" text-anchor="end" fill="#c0392b">−1</text><circle cx="147" cy="104" r="3.6" fill="#c0392b"/><text x="154" y="121" font-size="14" text-anchor="start" fill="#c0392b">3</text><text x="101" y="172" font-size="14" text-anchor="middle" fill="#1f2530"><tspan font-style="italic">y</tspan> = <tspan font-style="italic">x</tspan><tspan font-size="9.5" dy="-5">2</tspan><tspan dy="5"> − 2</tspan><tspan font-style="italic">x</tspan> − 3</text><text x="101" y="192.3" font-size="14" text-anchor="middle" fill="#1f2530">Diskriminant 4</text><text x="101" y="212.6" font-size="14" text-anchor="middle" fill="#1f2530" font-weight="600">två lösningar</text><line x1="13.6" y1="324" x2="187" y2="324" stroke="#1f2530" stroke-width="1.4"/><polygon points="193,324 185,320.4 185,327.6" fill="#1f2530"/><line x1="78" y1="367.2" x2="78" y2="239.4" stroke="#1f2530" stroke-width="1.4"/><polygon points="78,233.4 74.4,241.4 81.6,241.4" fill="#1f2530"/><text x="193" y="316" font-size="14" text-anchor="end" fill="#1f2530" font-style="italic">x</text><text x="86" y="240.4" font-size="14" fill="#1f2530" font-style="italic">y</text><polyline points="32,239.4 34.3,244.9 36.6,250.3 38.9,255.5 41.2,260.5 43.5,265.3 45.8,269.9 48.1,274.3 50.4,278.5 52.7,282.5 55,286.4 57.3,290.1 59.6,293.5 61.9,296.8 64.2,299.9 66.5,302.9 68.8,305.6 71.1,308.1 73.4,310.5 75.7,312.6 78,314.6 80.3,316.4 82.6,318 84.9,319.4 87.2,320.6 89.5,321.7 91.8,322.5 94.1,323.2 96.4,323.6 98.7,323.9 101,324 103.3,323.9 105.6,323.6 107.9,323.2 110.2,322.5 112.5,321.7 114.8,320.6 117.1,319.4 119.4,318 121.7,316.4 124,314.6 126.3,312.6 128.6,310.5 130.9,308.1 133.2,305.6 135.5,302.9 137.8,299.9 140.1,296.8 142.4,293.5 144.7,290.1 147,286.4 149.3,282.5 151.6,278.5 153.9,274.3 156.2,269.9 158.5,265.3 160.8,260.5 163.1,255.5 165.4,250.3 167.7,244.9 170,239.4" fill="none" stroke="#2563c9" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"/><circle cx="101" cy="324" r="3.6" fill="#c0392b"/><text x="101" y="344" font-size="14" text-anchor="middle" fill="#c0392b">1</text><text x="101" y="392" font-size="14" text-anchor="middle" fill="#1f2530"><tspan font-style="italic">y</tspan> = <tspan font-style="italic">x</tspan><tspan font-size="9.5" dy="-5">2</tspan><tspan dy="5"> − 2</tspan><tspan font-style="italic">x</tspan> + 1</text><text x="101" y="412.3" font-size="14" text-anchor="middle" fill="#1f2530">Diskriminant 0</text><text x="101" y="432.6" font-size="14" text-anchor="middle" fill="#1f2530" font-weight="600">en lösning</text><line x1="13.6" y1="544" x2="187" y2="544" stroke="#1f2530" stroke-width="1.4"/><polygon points="193,544 185,540.4 185,547.6" fill="#1f2530"/><line x1="78" y1="587.2" x2="78" y2="459.4" stroke="#1f2530" stroke-width="1.4"/><polygon points="78,453.4 74.4,461.4 81.6,461.4" fill="#1f2530"/><text x="193" y="536" font-size="14" text-anchor="end" fill="#1f2530" font-style="italic">x</text><text x="86" y="460.4" font-size="14" fill="#1f2530" font-style="italic">y</text><polyline points="49.6,459.4 51.3,462.5 53,465.5 54.7,468.3 56.4,471.1 58.1,473.8 59.9,476.3 61.6,478.8 63.3,481.1 65,483.4 66.7,485.5 68.4,487.5 70.1,489.5 71.9,491.3 73.6,493 75.3,494.7 77,496.2 78.7,497.6 80.4,498.9 82.1,500.1 83.9,501.2 85.6,502.2 87.3,503.1 89,503.8 90.7,504.5 92.4,505.1 94.1,505.6 95.9,505.9 97.6,506.2 99.3,506.3 101,506.4 102.7,506.3 104.4,506.2 106.1,505.9 107.9,505.6 109.6,505.1 111.3,504.5 113,503.8 114.7,503.1 116.4,502.2 118.1,501.2 119.9,500.1 121.6,498.9 123.3,497.6 125,496.2 126.7,494.7 128.4,493 130.1,491.3 131.9,489.5 133.6,487.5 135.3,485.5 137,483.4 138.7,481.1 140.4,478.8 142.1,476.3 143.9,473.8 145.6,471.1 147.3,468.3 149,465.5 150.7,462.5 152.4,459.4" fill="none" stroke="#2563c9" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"/><text x="101" y="612" font-size="14" text-anchor="middle" fill="#1f2530"><tspan font-style="italic">y</tspan> = <tspan font-style="italic">x</tspan><tspan font-size="9.5" dy="-5">2</tspan><tspan dy="5"> − 2</tspan><tspan font-style="italic">x</tspan> + 5</text><text x="101" y="632.3" font-size="14" text-anchor="middle" fill="#1f2530">Diskriminant −4</text><text x="101" y="652.6" font-size="14" text-anchor="middle" fill="#1f2530" font-weight="600">inga reella lösningar</text></svg>
:::

## Inför provet

- Kan du kvadreringsreglerna och konjugatregeln utantill?
- Kan du utveckla ett uttryck som har ett tal eller ett minustecken framför
  parentesen?
- Kan du avgöra om du ska bryta ut, använda konjugatregeln eller använda en
  kvadreringsregel när du faktoriserar?
- Vet du hur du kontrollerar att mittentermen stämmer?
- Kan du förkorta ett rationellt uttryck, och vet du varför bara faktorer får
  förkortas?
- Kan du lösa en ekvation med nollproduktmetoden, även när alla termer inte står
  i samma led från början?
- Kan du förklara varför man inte får dividera båda led med $x$?
- Kan du lösa en tredjegradsekvation genom att faktorisera?
- Kan du skriva en ekvation som har två givna rötter?
- Kan du lösa en ekvation med *pq*-formeln, även när koefficienten framför $x^2$
  inte är 1?
- Kan du lösa en ekvation med *abc*-formeln?
- Kan du avgöra hur många lösningar en andragradsekvation har utan att lösa den
  helt?
- Kan du bestämma en konstant så att ekvationen har en lösning eller saknar
  reella lösningar?
- Kan du ställa upp en andragradsekvation ur en text och avgöra vilka lösningar
  som är möjliga?
- Kan du lösa en rotekvation genom att kvadrera båda led?
- Kan du förklara varför falska rötter kan uppstå, och hur du hittar dem?
- Kan du lösa en rotekvation med variabelsubstitution?
