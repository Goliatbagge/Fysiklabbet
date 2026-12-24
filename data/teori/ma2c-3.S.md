---
id: ma2c-3.S
title: Sammanfattning
course: Matematik nivå 2c
chapter: Andragradsfunktioner
chapterNumber: 3
section: '3.S'
---

# Sammanfattning: Andragradsfunktioner

Det här kapitlet handlade om andragradsfunktioner och deras grafer, som kallas
parabler. Du har läst av nollställen, symmetrilinje och extrempunkt i en graf
och sedan räknat ut dem. Du har också gått åt andra hållet och bestämt funktionen
ur dess graf. Till sist har du löst ekvationer, olikheter och problem genom att
rita grafer i GeoGebra.

## Begrepp att kunna

**Funktionen**

- **andragradsfunktion**: en funktion som kan skrivas $f(x) = ax^2 + bx + c$, där
  $a \neq 0$. Variabelns största exponent är 2.
- **andragradsterm**: termen med $x^2$, till exempel $3x^2$.
- **konstantterm**: termen utan variabel, alltså $c$.
- **utvecklad form**: $f(x) = ax^2 + bx + c$.
- **faktorform**: $f(x) = k(x - x_1)(x - x_2)$, där $x_1$ och $x_2$ är
  nollställena.

**Grafen**

- **parabel**: grafen till en andragradsfunktion.
- **maximipunkt**: parabelns topp. Där har funktionen sitt största värde.
- **minimipunkt**: parabelns dal. Där har funktionen sitt minsta värde.
- **extrempunkt**: gemensamt namn för maximipunkt och minimipunkt.
- **karaktär**: vilken av de två sorterna extrempunkten är.
- **största och minsta värde**: extrempunktens *y*-koordinat.
- **symmetrilinje**: den lodräta linje som parabeln är symmetrisk kring. Den går
  genom extrempunkten, och dess läge i *x*-led skrivs $x_s$.
- **nollställe**: ett *x*-värde där funktionens värde är 0. Där skär eller nuddar
  grafen *x*-axeln.

**Grafisk lösning**

- **skärningspunkt**: en punkt där två grafer möts. Där har de samma *x*-värde och
  samma *y*-värde.
- **intervall**: alla tal mellan två gränser, eller alla tal på ena sidan om en
  gräns.

## Formler

::: formel "Andragradsfunktionen på två former"
**Utvecklad form:**

$$
f(x) = ax^2 + bx + c \qquad (a \neq 0)
$$

*a*, *b* och *c* = konstanter

**Faktorform:**

$$
f(x) = k(x - x_1)(x - x_2)
$$

*k* = konstant, samma tal som *a* i den utvecklade formen

$x_1$ och $x_2$ = funktionens nollställen

Nuddar grafen *x*-axeln är nollstället en dubbelrot, och då är $x_1 = x_2$.
Saknas nollställen går faktorformen inte att använda.
:::

::: formel "Symmetrilinje"
$$
x_s = \frac{x_1 + x_2}{2}
$$

$x_1$ och $x_2$ = funktionens nollställen

$$
x_s = -\frac{p}{2}
$$

*p* = talet framför $x$ när ekvationen är skriven $x^2 + px + q = 0$

Den andra formeln gäller även när nollställen saknas.
:::

::: formel "Extrempunkt"
$$
(x_s,\ f(x_s))
$$

$x_s$ = symmetrilinjens *x*-värde

$f(x_s)$ = funktionens största eller minsta värde
:::

## Samband och metoder

**Läsa av grafen**

- **Topp eller dal?** Är andragradstermen positiv har parabeln en minimipunkt
  (”glad mun”). Är den negativ har parabeln en maximipunkt (”sur mun”).
- **Skärning med *y*-axeln:** den visas av konstanttermen. Grafen till
  $f(x) = 2x^2 + 4x - 16$ skär *y*-axeln i $(0, -16)$.
- **Antal nollställen:** en andragradsfunktion har två, ett eller inget
  nollställe.
- **Symmetrin:** två punkter på parabeln med samma *y*-koordinat ligger lika långt
  från symmetrilinjen, på var sin sida om den.

**Räkna ut grafens delar**

Vi tar $f(x) = 2x^2 + 4x - 16$ som exempel.

- **Nollställen:** sätt funktionsuttrycket lika med 0 och lös ekvationen. Före
  *pq*-formeln divideras båda led med talet framför $x^2$. Division med 2 ger
  $x^2 + 2x - 8 = 0$, och *pq*-formeln ger $x = -1 \pm \sqrt{1^2 + 8}$,
  alltså $x = -1 \pm 3$.
  Nollställena är $x_1 = -4$ och $x_2 = 2$.
- **Symmetrilinje:** ta nollställenas medelvärde,
  $x_s = \dfrac{-4 + 2}{2} = -1$. Det är samma tal som står framför rottecknet i
  *pq*-formeln.
- **Varför talet framför rottecknet?** Från $-\dfrac{p}{2}$ går vi lika långt åt
  vänster som åt höger för att komma till nollställena. Talet ligger alltså mitt
  emellan dem.
- **Extrempunkt:** sätt in $x_s$ i funktionsuttrycket. Med $x_s = -1$ blir
  $f(-1) = 2 - 4 - 16 = -18$, så punkten är $(-1, -18)$.
- **Största eller minsta värde:** andragradstermen $2x^2$ är positiv, så $(-1, -18)$
  är en minimipunkt. Funktionens minsta värde är $-18$.

**Bestämma funktionen ur grafen**

- **Nollställen och en punkt till:** använd faktorformen. Nollställena 1 och 5 ger
  $f(x) = k(x - 1)(x - 5)$. Går grafen genom $(2, 6)$ är
  $6 = k \cdot 1 \cdot (-3)$, så $k = -2$. Funktionen är
  $f(x) = -2(x - 1)(x - 5)$, som i utvecklad form blir
  $f(x) = -2x^2 + 12x - 10$.
- **Tre punkter:** använd den utvecklade formen. Punkterna $(0, 4)$, $(1, 3)$ och
  $(2, 6)$ ger tre ekvationer. Den första ger $c = 4$. De andra två blir
  $a + b = -1$ och $4a + 2b = 2$, som ger $a = 2$ och $b = -3$. Funktionen är
  $f(x) = 2x^2 - 3x + 4$.
- **Välja metod:** faktorformen är enklast när nollställena är kända. Tre punkter
  fungerar även när nollställen saknas.
- **Modellera en verklig bana:** välj origo så att räkningen blir enkel, till
  exempel där en vattenstråle startar. Då är 0 ett av nollställena.

**Ekvationer och olikheter med grafer**

- **Ekvation:** rita $y = \mathrm{VL}$ och $y = \mathrm{HL}$. Skärningspunkternas
  *x*-koordinater är lösningarna. Är högra ledet 0 räcker det att rita
  $y = \mathrm{VL}$ och ta fram nollställena.
- **Antal lösningar:** en andragradsekvation har två lösningar, en lösning eller
  ingen lösning, lika många som graferna har gemensamma punkter.
- **Olikhet:** ta fram skärningspunkterna. Deras *x*-koordinater är gränserna.
  $f(x) < g(x)$ gäller där grafen till $f$ ligger under grafen till $g$, och
  $f(x) > g(x)$ där den ligger över.
- **Ett eller två intervall:** graferna till $y = x^2 - 3$ och $y = 6$ skär varandra
  där $x = -3$ och $x = 3$. Därför har $x^2 - 3 < 6$ lösningen $-3 < x < 3$, och
  $x^2 - 3 > 6$ har lösningen $x < -3$ **eller** $x > 3$. Vi skriver ”eller”,
  eftersom inget tal kan ligga i båda intervallen.
- **Ingår gränserna?** Med $\leq$ och $\geq$ ingår de, med $<$ och $>$ ingår de
  inte. $x^2 - 3 \leq 6$ har lösningen $-3 \leq x \leq 3$.

**Lösa problem med GeoGebra**

- **Arbetsgång:** teckna funktionen, rita grafen, ta fram den punkt som frågan
  gäller och svara med enhet.
- **Vilken punkt?** En boll har höjden $h(t) = 20t - 5t^2$ meter efter $t$
  sekunder. Frågan avgör vilket verktyg som passar:
  - **När är värdet 0?** *Nollställen* ger $t = 0$ och $t = 4$. Bollen landar efter
    4 sekunder.
  - **Vilket är det största värdet?** *Extrempunkt* ger $(2, 20)$. Bollen når som
    högst 20 meter.
  - **När är värdet 15?** Rita $y = 15$. *Skärning mellan två objekt* ger $(1, 15)$
    och $(3, 15)$. Bollen är på höjden 15 meter efter 1 sekund och efter 3 sekunder.
- **Rätt koordinat:** ”när” frågar efter den första koordinaten, ”hur högt” efter
  den andra.
- **Möjliga värden:** en tid är inte negativ, och en sida är längre än 0 meter.

## Figurer värda att minnas

Tecknet på andragradstermen avgör om parabeln har en dal eller en topp:

::: figur
<svg class="dia-bred" viewBox="6 4 574 214" width="631" height="235" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="Två parabler. Den vänstra öppnar sig uppåt och har en minimipunkt längst ned. Den högra öppnar sig nedåt och har en maximipunkt högst upp. Båda skär x-axeln i två nollställen, och en streckad symmetrilinje går lodrätt genom extrempunkten, mitt emellan nollställena."><line x1="17.6" y1="112" x2="263.2" y2="112" stroke="#1f2530" stroke-width="1.6"/><polygon points="269.2,112 260.2,107.5 260.2,116.5" fill="#1f2530"/><line x1="36" y1="209.6" x2="36" y2="21.6" stroke="#1f2530" stroke-width="1.6"/><polygon points="36,15.6 31.5,24.6 40.5,24.6" fill="#1f2530"/><text x="269.2" y="130" font-size="15" text-anchor="end" fill="#1f2530"><tspan font-style="italic">x</tspan></text><text x="45" y="23.6" font-size="15" text-anchor="start" fill="#1f2530"><tspan font-style="italic">y</tspan></text><polyline points="48.6,52.2 51.1,59.3 53.6,66.2 56,73 58.5,79.5 61,85.9 63.5,92.1 65.9,98.1 68.4,103.9 70.9,109.6 73.4,115 75.9,120.3 78.3,125.3 80.8,130.2 83.3,134.9 85.8,139.4 88.2,143.7 90.7,147.8 93.2,151.8 95.7,155.5 98.2,159.1 100.6,162.5 103.1,165.7 105.6,168.7 108.1,171.5 110.5,174.1 113,176.5 115.5,178.8 118,180.9 120.5,182.7 122.9,184.4 125.4,185.9 127.9,187.2 130.4,188.4 132.8,189.3 135.3,190.1 137.8,190.6 140.3,191 142.8,191.2 145.2,191.2 147.7,191 150.2,190.6 152.7,190.1 155.2,189.3 157.6,188.4 160.1,187.2 162.6,185.9 165.1,184.4 167.5,182.7 170,180.9 172.5,178.8 175,176.5 177.5,174.1 179.9,171.5 182.4,168.7 184.9,165.7 187.4,162.5 189.8,159.1 192.3,155.5 194.8,151.8 197.3,147.8 199.8,143.7 202.2,139.4 204.7,134.9 207.2,130.2 209.7,125.3 212.1,120.3 214.6,115 217.1,109.6 219.6,103.9 222.1,98.1 224.5,92.1 227,85.9 229.5,79.5 232,73 234.4,66.2 236.9,59.3 239.4,52.2" fill="none" stroke="#2563c9" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"/><line x1="144" y1="27.4" x2="144" y2="211" stroke="#c8324a" stroke-width="1.4" stroke-dasharray="5 4"/><circle cx="72" cy="112" r="3.4" fill="#1f2530"/><circle cx="216" cy="112" r="3.4" fill="#1f2530"/><circle cx="144" cy="191.2" r="4.2" fill="#c8324a"/><text x="151" y="37.4" font-size="14" text-anchor="start" fill="#c8324a">symmetrilinje</text><text x="174" y="200.2" font-size="14" text-anchor="start" fill="#c8324a">minimipunkt</text><text x="80" y="104" font-size="14" text-anchor="start" fill="#1f2530">nollställe</text><text x="208" y="104" font-size="14" text-anchor="end" fill="#1f2530">nollställe</text><line x1="317.6" y1="134" x2="563.2" y2="134" stroke="#1f2530" stroke-width="1.6"/><polygon points="569.2,134 560.2,129.5 560.2,138.5" fill="#1f2530"/><line x1="336" y1="210" x2="336" y2="22" stroke="#1f2530" stroke-width="1.6"/><polygon points="336,16 331.5,25 340.5,25" fill="#1f2530"/><text x="569.2" y="152" font-size="15" text-anchor="end" fill="#1f2530"><tspan font-style="italic">x</tspan></text><text x="345" y="24" font-size="15" text-anchor="start" fill="#1f2530"><tspan font-style="italic">y</tspan></text><polyline points="348.6,193.8 351.1,186.7 353.6,179.8 356,173 358.5,166.5 361,160.1 363.5,153.9 365.9,147.9 368.4,142.1 370.9,136.4 373.4,131 375.9,125.7 378.3,120.7 380.8,115.8 383.3,111.1 385.8,106.6 388.2,102.3 390.7,98.2 393.2,94.2 395.7,90.5 398.2,86.9 400.6,83.5 403.1,80.3 405.6,77.3 408.1,74.5 410.5,71.9 413,69.5 415.5,67.2 418,65.1 420.5,63.3 422.9,61.6 425.4,60.1 427.9,58.8 430.4,57.6 432.8,56.7 435.3,55.9 437.8,55.4 440.3,55 442.8,54.8 445.2,54.8 447.7,55 450.2,55.4 452.7,55.9 455.2,56.7 457.6,57.6 460.1,58.8 462.6,60.1 465.1,61.6 467.5,63.3 470,65.1 472.5,67.2 475,69.5 477.5,71.9 479.9,74.5 482.4,77.3 484.9,80.3 487.4,83.5 489.8,86.9 492.3,90.5 494.8,94.2 497.3,98.2 499.8,102.3 502.2,106.6 504.7,111.1 507.2,115.8 509.7,120.7 512.1,125.7 514.6,131 517.1,136.4 519.6,142.1 522.1,147.9 524.5,153.9 527,160.1 529.5,166.5 532,173 534.4,179.8 536.9,186.7 539.4,193.8" fill="none" stroke="#2563c9" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"/><line x1="444" y1="27.8" x2="444" y2="195.2" stroke="#c8324a" stroke-width="1.4" stroke-dasharray="5 4"/><circle cx="372" cy="134" r="3.4" fill="#1f2530"/><circle cx="516" cy="134" r="3.4" fill="#1f2530"/><circle cx="444" cy="54.8" r="4.2" fill="#c8324a"/><text x="451" y="32.8" font-size="14" text-anchor="start" fill="#c8324a">symmetrilinje</text><text x="474" y="58.8" font-size="14" text-anchor="start" fill="#c8324a">maximipunkt</text><text x="380" y="152" font-size="14" text-anchor="start" fill="#1f2530">nollställe</text><text x="508" y="152" font-size="14" text-anchor="end" fill="#1f2530">nollställe</text></svg><svg class="dia-smal" viewBox="0 0 292 462" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="Två parabler. Den övre öppnar sig uppåt och har en minimipunkt längst ned. Den nedre öppnar sig nedåt och har en maximipunkt högst upp. Båda skär x-axeln i två nollställen, och en streckad symmetrilinje går lodrätt genom extrempunkten, mitt emellan nollställena." style="max-width:400px;width:100%;height:auto;display:none"><line x1="17.6" y1="112" x2="263.2" y2="112" stroke="#1f2530" stroke-width="1.6"/><polygon points="269.2,112 260.2,107.5 260.2,116.5" fill="#1f2530"/><line x1="36" y1="209.6" x2="36" y2="21.6" stroke="#1f2530" stroke-width="1.6"/><polygon points="36,15.6 31.5,24.6 40.5,24.6" fill="#1f2530"/><text x="269.2" y="130" font-size="15" text-anchor="end" fill="#1f2530"><tspan font-style="italic">x</tspan></text><text x="45" y="23.6" font-size="15" text-anchor="start" fill="#1f2530"><tspan font-style="italic">y</tspan></text><polyline points="48.6,52.2 51.1,59.3 53.6,66.2 56,73 58.5,79.5 61,85.9 63.5,92.1 65.9,98.1 68.4,103.9 70.9,109.6 73.4,115 75.9,120.3 78.3,125.3 80.8,130.2 83.3,134.9 85.8,139.4 88.2,143.7 90.7,147.8 93.2,151.8 95.7,155.5 98.2,159.1 100.6,162.5 103.1,165.7 105.6,168.7 108.1,171.5 110.5,174.1 113,176.5 115.5,178.8 118,180.9 120.5,182.7 122.9,184.4 125.4,185.9 127.9,187.2 130.4,188.4 132.8,189.3 135.3,190.1 137.8,190.6 140.3,191 142.8,191.2 145.2,191.2 147.7,191 150.2,190.6 152.7,190.1 155.2,189.3 157.6,188.4 160.1,187.2 162.6,185.9 165.1,184.4 167.5,182.7 170,180.9 172.5,178.8 175,176.5 177.5,174.1 179.9,171.5 182.4,168.7 184.9,165.7 187.4,162.5 189.8,159.1 192.3,155.5 194.8,151.8 197.3,147.8 199.8,143.7 202.2,139.4 204.7,134.9 207.2,130.2 209.7,125.3 212.1,120.3 214.6,115 217.1,109.6 219.6,103.9 222.1,98.1 224.5,92.1 227,85.9 229.5,79.5 232,73 234.4,66.2 236.9,59.3 239.4,52.2" fill="none" stroke="#2563c9" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"/><line x1="144" y1="27.4" x2="144" y2="211" stroke="#c8324a" stroke-width="1.4" stroke-dasharray="5 4"/><circle cx="72" cy="112" r="3.4" fill="#1f2530"/><circle cx="216" cy="112" r="3.4" fill="#1f2530"/><circle cx="144" cy="191.2" r="4.2" fill="#c8324a"/><text x="151" y="37.4" font-size="14" text-anchor="start" fill="#c8324a">symmetrilinje</text><text x="174" y="200.2" font-size="14" text-anchor="start" fill="#c8324a">minimipunkt</text><text x="80" y="104" font-size="14" text-anchor="start" fill="#1f2530">nollställe</text><text x="208" y="104" font-size="14" text-anchor="end" fill="#1f2530">nollställe</text><line x1="17.6" y1="366" x2="263.2" y2="366" stroke="#1f2530" stroke-width="1.6"/><polygon points="269.2,366 260.2,361.5 260.2,370.5" fill="#1f2530"/><line x1="36" y1="442" x2="36" y2="254" stroke="#1f2530" stroke-width="1.6"/><polygon points="36,248 31.5,257 40.5,257" fill="#1f2530"/><text x="269.2" y="384" font-size="15" text-anchor="end" fill="#1f2530"><tspan font-style="italic">x</tspan></text><text x="45" y="256" font-size="15" text-anchor="start" fill="#1f2530"><tspan font-style="italic">y</tspan></text><polyline points="48.6,425.8 51.1,418.7 53.6,411.8 56,405 58.5,398.5 61,392.1 63.5,385.9 65.9,379.9 68.4,374.1 70.9,368.4 73.4,363 75.9,357.7 78.3,352.7 80.8,347.8 83.3,343.1 85.8,338.6 88.2,334.3 90.7,330.2 93.2,326.2 95.7,322.5 98.2,318.9 100.6,315.5 103.1,312.3 105.6,309.3 108.1,306.5 110.5,303.9 113,301.5 115.5,299.2 118,297.1 120.5,295.3 122.9,293.6 125.4,292.1 127.9,290.8 130.4,289.6 132.8,288.7 135.3,287.9 137.8,287.4 140.3,287 142.8,286.8 145.2,286.8 147.7,287 150.2,287.4 152.7,287.9 155.2,288.7 157.6,289.6 160.1,290.8 162.6,292.1 165.1,293.6 167.5,295.3 170,297.1 172.5,299.2 175,301.5 177.5,303.9 179.9,306.5 182.4,309.3 184.9,312.3 187.4,315.5 189.8,318.9 192.3,322.5 194.8,326.2 197.3,330.2 199.8,334.3 202.2,338.6 204.7,343.1 207.2,347.8 209.7,352.7 212.1,357.7 214.6,363 217.1,368.4 219.6,374.1 222.1,379.9 224.5,385.9 227,392.1 229.5,398.5 232,405 234.4,411.8 236.9,418.7 239.4,425.8" fill="none" stroke="#2563c9" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"/><line x1="144" y1="259.8" x2="144" y2="427.2" stroke="#c8324a" stroke-width="1.4" stroke-dasharray="5 4"/><circle cx="72" cy="366" r="3.4" fill="#1f2530"/><circle cx="216" cy="366" r="3.4" fill="#1f2530"/><circle cx="144" cy="286.8" r="4.2" fill="#c8324a"/><text x="151" y="264.8" font-size="14" text-anchor="start" fill="#c8324a">symmetrilinje</text><text x="174" y="290.8" font-size="14" text-anchor="start" fill="#c8324a">maximipunkt</text><text x="80" y="384" font-size="14" text-anchor="start" fill="#1f2530">nollställe</text><text x="208" y="384" font-size="14" text-anchor="end" fill="#1f2530">nollställe</text></svg>
:::

En andragradsfunktion har två, ett eller inget nollställe:

::: figur
<svg class="dia-bred" viewBox="0 0 528 216" width="660" height="270" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="Tre parabler med minimipunkt. Den första skär x-axeln i två punkter och har två nollställen. Den andra nuddar x-axeln i en punkt och har ett nollställe. Den tredje ligger helt ovanför x-axeln och har inget nollställe."><line x1="8" y1="92" x2="145" y2="92" stroke="#1f2530" stroke-width="1.6"/><polygon points="151,92 142,87.5 142,96.5" fill="#1f2530"/><line x1="18" y1="144" x2="18" y2="13" stroke="#1f2530" stroke-width="1.6"/><polygon points="18,7 13.5,16 22.5,16" fill="#1f2530"/><text x="151" y="109" font-size="14" text-anchor="end" fill="#1f2530"><tspan font-style="italic">x</tspan></text><text x="27" y="15" font-size="14" text-anchor="start" fill="#1f2530"><tspan font-style="italic">y</tspan></text><polyline points="32,21.5 34.5,32 37,41.9 39.5,51.3 41.9,60.3 44.4,68.7 46.9,76.6 49.4,84 51.8,90.9 54.3,97.3 56.8,103.1 59.3,108.5 61.7,113.3 64.2,117.7 66.7,121.5 69.2,124.8 71.6,127.6 74.1,129.9 76.6,131.7 79.1,133 81.5,133.7 84,134 86.5,133.7 88.9,133 91.4,131.7 93.9,129.9 96.4,127.6 98.8,124.8 101.3,121.5 103.8,117.7 106.3,113.3 108.7,108.5 111.2,103.1 113.7,97.3 116.2,90.9 118.6,84 121.1,76.6 123.6,68.7 126.1,60.3 128.5,51.3 131,41.9 133.5,32 136,21.5" fill="none" stroke="#2563c9" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"/><circle cx="52.3" cy="92" r="3.4" fill="#1f2530"/><circle cx="115.7" cy="92" r="3.4" fill="#1f2530"/><text x="82" y="168" font-size="14.5" text-anchor="middle" fill="#1f2530">Två nollställen</text><text x="82" y="188" font-size="13" text-anchor="middle" fill="#1f2530"><tspan font-style="italic">f</tspan><tspan dx="1.5">(</tspan><tspan font-style="italic">x</tspan>) = 0</text><text x="82" y="206" font-size="13" text-anchor="middle" fill="#1f2530">har två lösningar</text><line x1="188" y1="92" x2="325" y2="92" stroke="#1f2530" stroke-width="1.6"/><polygon points="331,92 322,87.5 322,96.5" fill="#1f2530"/><line x1="198" y1="144" x2="198" y2="13" stroke="#1f2530" stroke-width="1.6"/><polygon points="198,7 193.5,16 202.5,16" fill="#1f2530"/><text x="331" y="109" font-size="14" text-anchor="end" fill="#1f2530"><tspan font-style="italic">x</tspan></text><text x="207" y="15" font-size="14" text-anchor="start" fill="#1f2530"><tspan font-style="italic">y</tspan></text><polyline points="222.9,21.5 224.9,28.4 227,34.9 229,41.1 231.1,46.9 233.1,52.3 235.2,57.5 237.3,62.2 239.3,66.6 241.4,70.7 243.4,74.4 245.5,77.7 247.5,80.7 249.6,83.4 251.7,85.7 253.7,87.6 255.8,89.2 257.8,90.4 259.9,91.3 261.9,91.8 264,92 266.1,91.8 268.1,91.3 270.2,90.4 272.2,89.2 274.3,87.6 276.3,85.7 278.4,83.4 280.5,80.7 282.5,77.7 284.6,74.4 286.6,70.7 288.7,66.6 290.7,62.2 292.8,57.5 294.9,52.3 296.9,46.9 299,41.1 301,34.9 303.1,28.4 305.1,21.5" fill="none" stroke="#2563c9" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"/><circle cx="264" cy="92" r="3.8" fill="#1f2530"/><text x="262" y="168" font-size="14.5" text-anchor="middle" fill="#1f2530">Ett nollställe</text><text x="262" y="188" font-size="13" text-anchor="middle" fill="#1f2530"><tspan font-style="italic">f</tspan><tspan dx="1.5">(</tspan><tspan font-style="italic">x</tspan>) = 0</text><text x="262" y="206" font-size="13" text-anchor="middle" fill="#1f2530">har en lösning</text><line x1="368" y1="92" x2="505" y2="92" stroke="#1f2530" stroke-width="1.6"/><polygon points="511,92 502,87.5 502,96.5" fill="#1f2530"/><line x1="378" y1="144" x2="378" y2="13" stroke="#1f2530" stroke-width="1.6"/><polygon points="378,7 373.5,16 382.5,16" fill="#1f2530"/><text x="511" y="109" font-size="14" text-anchor="end" fill="#1f2530"><tspan font-style="italic">x</tspan></text><text x="387" y="15" font-size="14" text-anchor="start" fill="#1f2530"><tspan font-style="italic">y</tspan></text><polyline points="411.7,21.5 413.3,25.7 414.9,29.8 416.5,33.6 418.2,37.2 419.8,40.5 421.4,43.7 423,46.6 424.6,49.3 426.2,51.8 427.8,54.1 429.5,56.2 431.1,58 432.7,59.7 434.3,61.1 435.9,62.3 437.5,63.3 439.2,64 440.8,64.6 442.4,64.9 444,65 445.6,64.9 447.2,64.6 448.8,64 450.5,63.3 452.1,62.3 453.7,61.1 455.3,59.7 456.9,58 458.5,56.2 460.2,54.1 461.8,51.8 463.4,49.3 465,46.6 466.6,43.7 468.2,40.5 469.8,37.2 471.5,33.6 473.1,29.8 474.7,25.7 476.3,21.5" fill="none" stroke="#2563c9" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"/><text x="442" y="168" font-size="14.5" text-anchor="middle" fill="#1f2530">Inget nollställe</text><text x="442" y="188" font-size="13" text-anchor="middle" fill="#1f2530"><tspan font-style="italic">f</tspan><tspan dx="1.5">(</tspan><tspan font-style="italic">x</tspan>) = 0</text><text x="442" y="206" font-size="13" text-anchor="middle" fill="#1f2530">saknar lösning</text></svg><svg class="dia-smal" viewBox="0 0 300 450" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="Tre parabler med minimipunkt. Den första skär x-axeln i två punkter och har två nollställen. Den andra nuddar x-axeln i en punkt och har ett nollställe. Den tredje ligger helt ovanför x-axeln och har inget nollställe." style="max-width:400px;width:100%;height:auto;display:none"><line x1="8" y1="92" x2="145" y2="92" stroke="#1f2530" stroke-width="1.6"/><polygon points="151,92 142,87.5 142,96.5" fill="#1f2530"/><line x1="18" y1="144" x2="18" y2="13" stroke="#1f2530" stroke-width="1.6"/><polygon points="18,7 13.5,16 22.5,16" fill="#1f2530"/><text x="151" y="109" font-size="14" text-anchor="end" fill="#1f2530"><tspan font-style="italic">x</tspan></text><text x="27" y="15" font-size="14" text-anchor="start" fill="#1f2530"><tspan font-style="italic">y</tspan></text><polyline points="32,21.5 34.5,32 37,41.9 39.5,51.3 41.9,60.3 44.4,68.7 46.9,76.6 49.4,84 51.8,90.9 54.3,97.3 56.8,103.1 59.3,108.5 61.7,113.3 64.2,117.7 66.7,121.5 69.2,124.8 71.6,127.6 74.1,129.9 76.6,131.7 79.1,133 81.5,133.7 84,134 86.5,133.7 88.9,133 91.4,131.7 93.9,129.9 96.4,127.6 98.8,124.8 101.3,121.5 103.8,117.7 106.3,113.3 108.7,108.5 111.2,103.1 113.7,97.3 116.2,90.9 118.6,84 121.1,76.6 123.6,68.7 126.1,60.3 128.5,51.3 131,41.9 133.5,32 136,21.5" fill="none" stroke="#2563c9" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"/><circle cx="52.3" cy="92" r="3.4" fill="#1f2530"/><circle cx="115.7" cy="92" r="3.4" fill="#1f2530"/><text x="172" y="64" font-size="15" text-anchor="start" fill="#1f2530">Två nollställen</text><text x="172" y="86" font-size="14" text-anchor="start" fill="#1f2530"><tspan font-style="italic">f</tspan><tspan dx="1.5">(</tspan><tspan font-style="italic">x</tspan>) = 0</text><text x="172" y="105" font-size="14" text-anchor="start" fill="#1f2530">har två lösningar</text><line x1="8" y1="242" x2="145" y2="242" stroke="#1f2530" stroke-width="1.6"/><polygon points="151,242 142,237.5 142,246.5" fill="#1f2530"/><line x1="18" y1="294" x2="18" y2="163" stroke="#1f2530" stroke-width="1.6"/><polygon points="18,157 13.5,166 22.5,166" fill="#1f2530"/><text x="151" y="259" font-size="14" text-anchor="end" fill="#1f2530"><tspan font-style="italic">x</tspan></text><text x="27" y="165" font-size="14" text-anchor="start" fill="#1f2530"><tspan font-style="italic">y</tspan></text><polyline points="42.9,171.5 44.9,178.4 47,184.9 49,191.1 51.1,196.9 53.1,202.3 55.2,207.5 57.3,212.2 59.3,216.6 61.4,220.7 63.4,224.4 65.5,227.7 67.5,230.7 69.6,233.4 71.7,235.7 73.7,237.6 75.8,239.2 77.8,240.4 79.9,241.3 81.9,241.8 84,242 86.1,241.8 88.1,241.3 90.2,240.4 92.2,239.2 94.3,237.6 96.3,235.7 98.4,233.4 100.5,230.7 102.5,227.7 104.6,224.4 106.6,220.7 108.7,216.6 110.7,212.2 112.8,207.5 114.9,202.3 116.9,196.9 119,191.1 121,184.9 123.1,178.4 125.1,171.5" fill="none" stroke="#2563c9" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"/><circle cx="84" cy="242" r="3.8" fill="#1f2530"/><text x="172" y="214" font-size="15" text-anchor="start" fill="#1f2530">Ett nollställe</text><text x="172" y="236" font-size="14" text-anchor="start" fill="#1f2530"><tspan font-style="italic">f</tspan><tspan dx="1.5">(</tspan><tspan font-style="italic">x</tspan>) = 0</text><text x="172" y="255" font-size="14" text-anchor="start" fill="#1f2530">har en lösning</text><line x1="8" y1="392" x2="145" y2="392" stroke="#1f2530" stroke-width="1.6"/><polygon points="151,392 142,387.5 142,396.5" fill="#1f2530"/><line x1="18" y1="444" x2="18" y2="313" stroke="#1f2530" stroke-width="1.6"/><polygon points="18,307 13.5,316 22.5,316" fill="#1f2530"/><text x="151" y="409" font-size="14" text-anchor="end" fill="#1f2530"><tspan font-style="italic">x</tspan></text><text x="27" y="315" font-size="14" text-anchor="start" fill="#1f2530"><tspan font-style="italic">y</tspan></text><polyline points="51.7,321.5 53.3,325.7 54.9,329.8 56.5,333.6 58.2,337.2 59.8,340.5 61.4,343.7 63,346.6 64.6,349.3 66.2,351.8 67.8,354.1 69.5,356.2 71.1,358 72.7,359.7 74.3,361.1 75.9,362.3 77.5,363.3 79.2,364 80.8,364.6 82.4,364.9 84,365 85.6,364.9 87.2,364.6 88.8,364 90.5,363.3 92.1,362.3 93.7,361.1 95.3,359.7 96.9,358 98.5,356.2 100.2,354.1 101.8,351.8 103.4,349.3 105,346.6 106.6,343.7 108.2,340.5 109.8,337.2 111.5,333.6 113.1,329.8 114.7,325.7 116.3,321.5" fill="none" stroke="#2563c9" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"/><text x="172" y="364" font-size="15" text-anchor="start" fill="#1f2530">Inget nollställe</text><text x="172" y="386" font-size="14" text-anchor="start" fill="#1f2530"><tspan font-style="italic">f</tspan><tspan dx="1.5">(</tspan><tspan font-style="italic">x</tspan>) = 0</text><text x="172" y="405" font-size="14" text-anchor="start" fill="#1f2530">saknar lösning</text></svg>
:::

Symmetrilinjen ligger mitt emellan nollställena, i talet framför rottecknet i
*pq*-formeln:

::: figur
<svg viewBox="4 4 294 236" width="373" height="300" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="Två parabler med samma lodräta symmetrilinje. Den ena skär x-axeln i x1 och x2, som ligger lika långt från symmetrilinjen på var sin sida. Den andra är samma parabel flyttad uppåt så att den inte når x-axeln."><line x1="8" y1="150" x2="286" y2="150" stroke="#1f2530" stroke-width="1.6"/><polygon points="294,150 285,145.5 285,154.5" fill="#1f2530"/><text x="292" y="168" font-size="14" text-anchor="end" fill="#1f2530"><tspan font-style="italic">x</tspan></text><line x1="150" y1="12.8" x2="150" y2="231.2" stroke="#c8324a" stroke-width="1.6" stroke-dasharray="5 4"/><polyline points="60.3,17.1 62.8,21.2 65.3,25.1 67.8,29 70.3,32.7 72.8,36.3 75.3,39.8 77.7,43.1 80.2,46.4 82.7,49.5 85.2,52.6 87.7,55.5 90.2,58.3 92.7,61 95.2,63.5 97.7,66 100.2,68.3 102.7,70.6 105.2,72.7 107.6,74.7 110.1,76.6 112.6,78.3 115.1,80 117.6,81.5 120.1,83 122.6,84.3 125.1,85.5 127.6,86.6 130.1,87.5 132.6,88.4 135.1,89.1 137.5,89.8 140,90.3 142.5,90.7 145,91 147.5,91.1 150,91.2 152.5,91.1 155,91 157.5,90.7 160,90.3 162.5,89.8 164.9,89.1 167.4,88.4 169.9,87.5 172.4,86.6 174.9,85.5 177.4,84.3 179.9,83 182.4,81.5 184.9,80 187.4,78.3 189.9,76.6 192.4,74.7 194.8,72.7 197.3,70.6 199.8,68.3 202.3,66 204.8,63.5 207.3,61 209.8,58.3 212.3,55.5 214.8,52.6 217.3,49.5 219.8,46.4 222.3,43.1 224.7,39.8 227.2,36.3 229.7,32.7 232.2,29 234.7,25.1 237.2,21.2 239.7,17.1" fill="none" stroke="#6b7280" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/><polyline points="9.6,24.6 12.1,30.9 14.6,37.2 17.1,43.3 19.5,49.3 22,55.3 24.5,61 27,66.7 29.5,72.3 32,77.8 34.4,83.1 36.9,88.3 39.4,93.4 41.9,98.4 44.4,103.3 46.9,108.1 49.4,112.8 51.8,117.3 54.3,121.8 56.8,126.1 59.3,130.3 61.8,134.4 64.3,138.3 66.8,142.2 69.2,146 71.7,149.6 74.2,153.1 76.7,156.5 79.2,159.8 81.7,163 84.1,166.1 86.6,169 89.1,171.9 91.6,174.6 94.1,177.2 96.6,179.7 99.1,182.1 101.5,184.4 104,186.5 106.5,188.6 109,190.5 111.5,192.3 114,194 116.5,195.6 118.9,197.1 121.4,198.5 123.9,199.7 126.4,200.9 128.9,201.9 131.4,202.8 133.8,203.6 136.3,204.3 138.8,204.8 141.3,205.3 143.8,205.6 146.3,205.9 148.8,206 151.2,206 153.7,205.9 156.2,205.6 158.7,205.3 161.2,204.8 163.7,204.3 166.2,203.6 168.6,202.8 171.1,201.9 173.6,200.9 176.1,199.7 178.6,198.5 181.1,197.1 183.5,195.6 186,194 188.5,192.3 191,190.5 193.5,188.6 196,186.5 198.5,184.4 200.9,182.1 203.4,179.7 205.9,177.2 208.4,174.6 210.9,171.9 213.4,169 215.9,166.1 218.3,163 220.8,159.8 223.3,156.5 225.8,153.1 228.3,149.6 230.8,146 233.2,142.2 235.7,138.3 238.2,134.4 240.7,130.3 243.2,126.1 245.7,121.8 248.2,117.3 250.6,112.8 253.1,108.1 255.6,103.3 258.1,98.4 260.6,93.4 263.1,88.3 265.6,83.1 268,77.8 270.5,72.3 273,66.7 275.5,61 278,55.3 280.5,49.3 282.9,43.3 285.4,37.2 287.9,30.9 290.4,24.6" fill="none" stroke="#2563c9" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"/><circle cx="72" cy="150" r="3.4" fill="#1f2530"/><circle cx="228" cy="150" r="3.4" fill="#1f2530"/><line x1="74" y1="136" x2="148" y2="136" stroke="#1f2530" stroke-width="1.3"/><polygon points="73,136 80,132.5 80,139.5" fill="#1f2530"/><polygon points="149,136 142,132.5 142,139.5" fill="#1f2530"/><line x1="152" y1="136" x2="226" y2="136" stroke="#1f2530" stroke-width="1.3"/><polygon points="151,136 158,132.5 158,139.5" fill="#1f2530"/><polygon points="227,136 220,132.5 220,139.5" fill="#1f2530"/><text x="111" y="128" font-size="14" text-anchor="middle" fill="#1f2530">lika långt</text><text x="189" y="128" font-size="14" text-anchor="middle" fill="#1f2530">lika långt</text><text x="64" y="168" font-size="15" text-anchor="end" fill="#1f2530"><tspan font-style="italic">x</tspan><tspan dy="4" font-size="10.5">1</tspan></text><text x="236" y="168" font-size="15" text-anchor="start" fill="#1f2530"><tspan font-style="italic">x</tspan><tspan dy="4" font-size="10.5">2</tspan></text><text x="157" y="168" font-size="15" text-anchor="start" fill="#c8324a"><tspan font-style="italic">x</tspan><tspan dy="4" font-size="10.5">s</tspan></text></svg>

Den grå parabeln är flyttad rakt uppåt. Den saknar nollställen men har samma
symmetrilinje.
:::

I en olikhet är skärningspunkternas *x*-koordinater gränserna:

::: figur
<svg viewBox="2 0 186 100" width="252" height="136" xmlns="http://www.w3.org/2000/svg" role="img" font-family="Poppins, system-ui, sans-serif" aria-label="En parabel f och en rät linje g som skär varandra i x₁ och x₂. Mellan skärningspunkterna ligger parabeln under linjen, och det intervallet är markerat på x-axeln."><line x1="6.8" y1="74" x2="168.8" y2="74" stroke="#1f2530" stroke-width="1.4"/><polygon points="174.8,74 166.8,70.4 166.8,77.6" fill="#1f2530" stroke="#1f2530" stroke-width="0.8" stroke-linejoin="round"/><line x1="62" y1="94.8" x2="62" y2="9.8" stroke="#1f2530" stroke-width="1.4"/><polygon points="62,3.8 58.4,11.8 65.6,11.8" fill="#1f2530" stroke="#1f2530" stroke-width="0.8" stroke-linejoin="round"/><line x1="32.3" y1="69" x2="32.3" y2="74" stroke="#1f2530" stroke-width="1.2" stroke-dasharray="4 3"/><line x1="139.7" y1="40" x2="139.7" y2="74" stroke="#1f2530" stroke-width="1.2" stroke-dasharray="4 3"/><line x1="32.3" y1="74" x2="139.7" y2="74" stroke="#2563c9" stroke-width="4.5" stroke-linecap="butt"/><polyline points="14,48 15.6,50.1 17.2,52.2 18.8,54.2 20.4,56.2 22,58.1 23.6,60 25.2,61.8 26.8,63.5 28.4,65.2 30,66.8 31.6,68.3 33.2,69.8 34.8,71.3 36.4,72.7 38,74 39.6,75.3 41.2,76.5 42.8,77.6 44.4,78.7 46,79.8 47.6,80.8 49.2,81.7 50.8,82.6 52.4,83.4 54,84.1 55.6,84.8 57.2,85.4 58.8,86 60.4,86.5 62,87 63.6,87.4 65.2,87.8 66.8,88 68.4,88.3 70,88.4 71.6,88.6 73.2,88.6 74.8,88.6 76.4,88.6 78,88.4 79.6,88.3 81.2,88 82.8,87.8 84.4,87.4 86,87 87.6,86.5 89.2,86 90.8,85.4 92.4,84.8 94,84.1 95.6,83.4 97.2,82.6 98.8,81.7 100.4,80.8 102,79.8 103.6,78.7 105.2,77.6 106.8,76.5 108.4,75.3 110,74 111.6,72.7 113.2,71.3 114.8,69.8 116.4,68.3 118,66.8 119.6,65.2 121.2,63.5 122.8,61.8 124.4,60 126,58.1 127.6,56.2 129.2,54.2 130.8,52.2 132.4,50.1 134,48 135.6,45.8 137.2,43.6 138.8,41.2 140.4,38.9 142,36.4 143.6,34 145.2,31.4 146.8,28.8 148.4,26.2 150,23.4 151.6,20.7 153.2,17.8 154.8,15 156.4,12 158,9" fill="none" stroke="#2563c9" stroke-width="2" stroke-linejoin="round"/><line x1="11.6" y1="74.7" x2="167.6" y2="32.4" stroke="#4a7d3a" stroke-width="2"/><circle cx="32.3" cy="69" r="3" fill="#1f2530"/><circle cx="139.7" cy="40" r="3" fill="#1f2530"/><text x="165.2" y="10.7" font-size="14" text-anchor="start" fill="#2563c9"><tspan font-style="italic">f</tspan></text><text x="173.6" y="37.4" font-size="14" text-anchor="start" fill="#4a7d3a"><tspan font-style="italic">g</tspan></text><text x="32.3" y="92" font-size="14" text-anchor="middle" fill="#1f2530"><tspan font-style="italic">x</tspan>₁</text><text x="139.7" y="92" font-size="14" text-anchor="middle" fill="#1f2530"><tspan font-style="italic">x</tspan>₂</text><text x="172.8" y="92" font-size="14" text-anchor="end" fill="#1f2530"><tspan font-style="italic">x</tspan></text></svg>

Mellan $x_1$ och $x_2$ ligger grafen till $f$ under grafen till $g$. Där är
$f(x) < g(x)$.
:::

## Inför provet

- Kan du förklara vad en andragradsfunktion, en andragradsterm, en konstantterm och
  en parabel är?
- Kan du avgöra om grafen har en maximipunkt eller en minimipunkt utan att rita den?
- Kan du ur en graf läsa av nollställen, symmetrilinje, extrempunkt och största
  eller minsta värde?
- Kan du räkna ut nollställena, symmetrilinjen och extrempunkten?
- Kan du bestämma symmetrilinjen när funktionen saknar nollställen, och förklara
  varför metoden fungerar?
- Vet du skillnaden mellan extrempunkten och funktionens största eller minsta värde?
- Kan du bestämma funktionen ur nollställena och en punkt till på grafen?
- Kan du bestämma funktionen ur tre punkter genom att lösa ett ekvationssystem?
- Kan du lösa en andragradsekvation grafiskt?
- Kan du lösa en olikhet grafiskt, skriva svaret som ett eller två intervall och
  avgöra om gränserna ingår?
- Kan du avgöra om en fråga gäller ett nollställe, en extrempunkt eller en
  skärningspunkt?
- Kan du teckna en funktion som beskriver en verklig situation och använda dess graf
  för att besvara frågan?
