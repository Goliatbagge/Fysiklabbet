---
id: ma2c-3.1
title: Grafen till en andragradsfunktion
course: Matematik nivå 2c
chapter: Andragradsfunktioner
chapterNumber: 3
section: '3.1'
---

# Grafen till en andragradsfunktion

En **andragradsfunktion** är en funktion som kan skrivas på formen

$$ f(x) = ax^2 + bx + c $$

där $a$, $b$ och $c$ är konstanter och $a \neq 0$. Variabelns största
exponent är alltså 2. Två exempel är $f(x) = x^2 - 6$ och
$g(x) = 3x^2 - 5x + 7$. Termerna $x^2$ och $3x^2$ kallas
**andragradstermer**, och termerna utan variabel, $-6$ och $7$, kallas
**konstanttermer**.

Vi kommer oftast att rita grafer med digitala verktyg, men för
förståelsen är det bra att också kunna göra det för hand. Vi ritar
grafen till andragradsfunktionen $f(x) = x^2$.

Först gör vi en värdetabell för att få fram punkter att pricka in. Vi
väljer *x*-värden från $-3$ till $3$. När $x = -3$ är *y*-koordinaten

$$ f(-3) = (-3)^2 = 9 $$

Det negativa talet skrivs inom parentes, så att hela talet kvadreras.
De andra *y*-koordinaterna beräknas på samma sätt.

| $x$ | $y = f(x)$ |
| --- | --- |
| $-3$ | $(-3)^2 = 9$ |
| $-2$ | $(-2)^2 = 4$ |
| $-1$ | $(-1)^2 = 1$ |
| $0$ | $0^2 = 0$ |
| $1$ | $1^2 = 1$ |
| $2$ | $2^2 = 4$ |
| $3$ | $3^2 = 9$ |

Sedan prickar vi in punkterna i ett koordinatsystem och drar en mjuk
kurva genom dem. Då får vi grafen till funktionen.

::: figur
<svg viewBox="4 -8 172 240" width="251" height="351" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="Grafen till f av x lika med x i kvadrat: en parabel genom punkterna minus 3 komma 9, minus 2 komma 4, minus 1 komma 1, origo, 1 komma 1, 2 komma 4 och 3 komma 9."><line x1="20" y1="10" x2="20" y2="210" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="40" y1="10" x2="40" y2="210" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="60" y1="10" x2="60" y2="210" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="100" y1="10" x2="100" y2="210" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="120" y1="10" x2="120" y2="210" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="140" y1="10" x2="140" y2="210" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="10" y1="170" x2="150" y2="170" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="10" y1="130" x2="150" y2="130" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="10" y1="90" x2="150" y2="90" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="10" y1="50" x2="150" y2="50" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="10" y1="10" x2="150" y2="10" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="10" y1="210" x2="158" y2="210" stroke="#1f2530" stroke-width="1.6"/><polygon points="166,210 156,205.5 156,214.5" fill="#1f2530"/><line x1="80" y1="220" x2="80" y2="4" stroke="#1f2530" stroke-width="1.6"/><polygon points="80,-4 75.5,6 84.5,6" fill="#1f2530"/><text x="164" y="228" font-size="13" text-anchor="end" fill="#1f2530"><tspan font-style="italic">x</tspan></text><text x="88" y="4" font-size="13" text-anchor="start" fill="#1f2530"><tspan font-style="italic">y</tspan></text><text x="20" y="224" font-size="11" text-anchor="middle" fill="#1f2530">−3</text><text x="40" y="224" font-size="11" text-anchor="middle" fill="#1f2530">−2</text><text x="60" y="224" font-size="11" text-anchor="middle" fill="#1f2530">−1</text><text x="100" y="224" font-size="11" text-anchor="middle" fill="#1f2530">1</text><text x="120" y="224" font-size="11" text-anchor="middle" fill="#1f2530">2</text><text x="140" y="224" font-size="11" text-anchor="middle" fill="#1f2530">3</text><text x="74" y="174" font-size="11" text-anchor="end" fill="#1f2530">2</text><text x="74" y="134" font-size="11" text-anchor="end" fill="#1f2530">4</text><text x="74" y="94" font-size="11" text-anchor="end" fill="#1f2530">6</text><text x="74" y="54" font-size="11" text-anchor="end" fill="#1f2530">8</text><text x="74" y="14" font-size="11" text-anchor="end" fill="#1f2530">10</text><path d="M 18,17.8 Q 80,402.2 142,17.8" fill="none" stroke="#2563c9" stroke-width="2"/><circle cx="20" cy="30" r="3" fill="#2563c9"/><circle cx="40" cy="130" r="3" fill="#2563c9"/><circle cx="60" cy="190" r="3" fill="#2563c9"/><circle cx="80" cy="210" r="3" fill="#2563c9"/><circle cx="100" cy="190" r="3" fill="#2563c9"/><circle cx="120" cy="130" r="3" fill="#2563c9"/><circle cx="140" cy="30" r="3" fill="#2563c9"/></svg>
:::

## Parabelns delar

Grafen till en andragradsfunktion har formen av en båge och kallas
**parabel**. En parabel har antingen en topp eller en dal:

- I en topp finns grafens **maximipunkt**. Där har funktionen sitt
  **största värde**.
- I en dal finns grafens **minimipunkt**. Där har funktionen sitt
  **minsta värde**.

Det största eller minsta värdet är punktens *y*-koordinat. Ett gemensamt
namn för maximipunkt och minimipunkt är **extrempunkt**. Vilken av de två
sorterna en extrempunkt är kallas punktens **karaktär**.

Parabeln är symmetrisk kring en lodrät linje som kallas
**symmetrilinje**. Den går alltid genom extrempunkten. En symmetrilinje
som skär *x*-axeln vid 3 har ekvationen $x = 3$, som också kan skrivas
$x_s = 3$.

De *x*-värden där funktionens värde är 0 kallas **nollställen**. Där skär
eller nuddar grafen *x*-axeln. Om en graf skär *x*-axeln vid 5 är $x = 5$
ett nollställe.

::: figur
<svg class="dia-bred" viewBox="6 4 574 214" width="631" height="235" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="Två parabler. Den vänstra öppnar sig uppåt och har en minimipunkt längst ned. Den högra öppnar sig nedåt och har en maximipunkt högst upp. Båda skär x-axeln i två nollställen, och en streckad symmetrilinje går lodrätt genom extrempunkten, mitt emellan nollställena."><line x1="17.6" y1="112" x2="263.2" y2="112" stroke="#1f2530" stroke-width="1.6"/><polygon points="269.2,112 260.2,107.5 260.2,116.5" fill="#1f2530"/><line x1="36" y1="209.6" x2="36" y2="21.6" stroke="#1f2530" stroke-width="1.6"/><polygon points="36,15.6 31.5,24.6 40.5,24.6" fill="#1f2530"/><text x="269.2" y="130" font-size="15" text-anchor="end" fill="#1f2530"><tspan font-style="italic">x</tspan></text><text x="45" y="23.6" font-size="15" text-anchor="start" fill="#1f2530"><tspan font-style="italic">y</tspan></text><polyline points="48.6,52.2 51.1,59.3 53.6,66.2 56,73 58.5,79.5 61,85.9 63.5,92.1 65.9,98.1 68.4,103.9 70.9,109.6 73.4,115 75.9,120.3 78.3,125.3 80.8,130.2 83.3,134.9 85.8,139.4 88.2,143.7 90.7,147.8 93.2,151.8 95.7,155.5 98.2,159.1 100.6,162.5 103.1,165.7 105.6,168.7 108.1,171.5 110.5,174.1 113,176.5 115.5,178.8 118,180.9 120.5,182.7 122.9,184.4 125.4,185.9 127.9,187.2 130.4,188.4 132.8,189.3 135.3,190.1 137.8,190.6 140.3,191 142.8,191.2 145.2,191.2 147.7,191 150.2,190.6 152.7,190.1 155.2,189.3 157.6,188.4 160.1,187.2 162.6,185.9 165.1,184.4 167.5,182.7 170,180.9 172.5,178.8 175,176.5 177.5,174.1 179.9,171.5 182.4,168.7 184.9,165.7 187.4,162.5 189.8,159.1 192.3,155.5 194.8,151.8 197.3,147.8 199.8,143.7 202.2,139.4 204.7,134.9 207.2,130.2 209.7,125.3 212.1,120.3 214.6,115 217.1,109.6 219.6,103.9 222.1,98.1 224.5,92.1 227,85.9 229.5,79.5 232,73 234.4,66.2 236.9,59.3 239.4,52.2" fill="none" stroke="#2563c9" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"/><line x1="144" y1="27.4" x2="144" y2="211" stroke="#c8324a" stroke-width="1.4" stroke-dasharray="5 4"/><circle cx="72" cy="112" r="3.4" fill="#1f2530"/><circle cx="216" cy="112" r="3.4" fill="#1f2530"/><circle cx="144" cy="191.2" r="4.2" fill="#c8324a"/><text x="151" y="37.4" font-size="14" text-anchor="start" fill="#c8324a">symmetrilinje</text><text x="174" y="200.2" font-size="14" text-anchor="start" fill="#c8324a">minimipunkt</text><text x="80" y="104" font-size="14" text-anchor="start" fill="#1f2530">nollställe</text><text x="208" y="104" font-size="14" text-anchor="end" fill="#1f2530">nollställe</text><line x1="317.6" y1="134" x2="563.2" y2="134" stroke="#1f2530" stroke-width="1.6"/><polygon points="569.2,134 560.2,129.5 560.2,138.5" fill="#1f2530"/><line x1="336" y1="210" x2="336" y2="22" stroke="#1f2530" stroke-width="1.6"/><polygon points="336,16 331.5,25 340.5,25" fill="#1f2530"/><text x="569.2" y="152" font-size="15" text-anchor="end" fill="#1f2530"><tspan font-style="italic">x</tspan></text><text x="345" y="24" font-size="15" text-anchor="start" fill="#1f2530"><tspan font-style="italic">y</tspan></text><polyline points="348.6,193.8 351.1,186.7 353.6,179.8 356,173 358.5,166.5 361,160.1 363.5,153.9 365.9,147.9 368.4,142.1 370.9,136.4 373.4,131 375.9,125.7 378.3,120.7 380.8,115.8 383.3,111.1 385.8,106.6 388.2,102.3 390.7,98.2 393.2,94.2 395.7,90.5 398.2,86.9 400.6,83.5 403.1,80.3 405.6,77.3 408.1,74.5 410.5,71.9 413,69.5 415.5,67.2 418,65.1 420.5,63.3 422.9,61.6 425.4,60.1 427.9,58.8 430.4,57.6 432.8,56.7 435.3,55.9 437.8,55.4 440.3,55 442.8,54.8 445.2,54.8 447.7,55 450.2,55.4 452.7,55.9 455.2,56.7 457.6,57.6 460.1,58.8 462.6,60.1 465.1,61.6 467.5,63.3 470,65.1 472.5,67.2 475,69.5 477.5,71.9 479.9,74.5 482.4,77.3 484.9,80.3 487.4,83.5 489.8,86.9 492.3,90.5 494.8,94.2 497.3,98.2 499.8,102.3 502.2,106.6 504.7,111.1 507.2,115.8 509.7,120.7 512.1,125.7 514.6,131 517.1,136.4 519.6,142.1 522.1,147.9 524.5,153.9 527,160.1 529.5,166.5 532,173 534.4,179.8 536.9,186.7 539.4,193.8" fill="none" stroke="#2563c9" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"/><line x1="444" y1="27.8" x2="444" y2="195.2" stroke="#c8324a" stroke-width="1.4" stroke-dasharray="5 4"/><circle cx="372" cy="134" r="3.4" fill="#1f2530"/><circle cx="516" cy="134" r="3.4" fill="#1f2530"/><circle cx="444" cy="54.8" r="4.2" fill="#c8324a"/><text x="451" y="32.8" font-size="14" text-anchor="start" fill="#c8324a">symmetrilinje</text><text x="474" y="58.8" font-size="14" text-anchor="start" fill="#c8324a">maximipunkt</text><text x="380" y="152" font-size="14" text-anchor="start" fill="#1f2530">nollställe</text><text x="508" y="152" font-size="14" text-anchor="end" fill="#1f2530">nollställe</text></svg><svg class="dia-smal" viewBox="0 0 292 462" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="Två parabler. Den övre öppnar sig uppåt och har en minimipunkt längst ned. Den nedre öppnar sig nedåt och har en maximipunkt högst upp. Båda skär x-axeln i två nollställen, och en streckad symmetrilinje går lodrätt genom extrempunkten, mitt emellan nollställena." style="max-width:400px;width:100%;height:auto;display:none"><line x1="17.6" y1="112" x2="263.2" y2="112" stroke="#1f2530" stroke-width="1.6"/><polygon points="269.2,112 260.2,107.5 260.2,116.5" fill="#1f2530"/><line x1="36" y1="209.6" x2="36" y2="21.6" stroke="#1f2530" stroke-width="1.6"/><polygon points="36,15.6 31.5,24.6 40.5,24.6" fill="#1f2530"/><text x="269.2" y="130" font-size="15" text-anchor="end" fill="#1f2530"><tspan font-style="italic">x</tspan></text><text x="45" y="23.6" font-size="15" text-anchor="start" fill="#1f2530"><tspan font-style="italic">y</tspan></text><polyline points="48.6,52.2 51.1,59.3 53.6,66.2 56,73 58.5,79.5 61,85.9 63.5,92.1 65.9,98.1 68.4,103.9 70.9,109.6 73.4,115 75.9,120.3 78.3,125.3 80.8,130.2 83.3,134.9 85.8,139.4 88.2,143.7 90.7,147.8 93.2,151.8 95.7,155.5 98.2,159.1 100.6,162.5 103.1,165.7 105.6,168.7 108.1,171.5 110.5,174.1 113,176.5 115.5,178.8 118,180.9 120.5,182.7 122.9,184.4 125.4,185.9 127.9,187.2 130.4,188.4 132.8,189.3 135.3,190.1 137.8,190.6 140.3,191 142.8,191.2 145.2,191.2 147.7,191 150.2,190.6 152.7,190.1 155.2,189.3 157.6,188.4 160.1,187.2 162.6,185.9 165.1,184.4 167.5,182.7 170,180.9 172.5,178.8 175,176.5 177.5,174.1 179.9,171.5 182.4,168.7 184.9,165.7 187.4,162.5 189.8,159.1 192.3,155.5 194.8,151.8 197.3,147.8 199.8,143.7 202.2,139.4 204.7,134.9 207.2,130.2 209.7,125.3 212.1,120.3 214.6,115 217.1,109.6 219.6,103.9 222.1,98.1 224.5,92.1 227,85.9 229.5,79.5 232,73 234.4,66.2 236.9,59.3 239.4,52.2" fill="none" stroke="#2563c9" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"/><line x1="144" y1="27.4" x2="144" y2="211" stroke="#c8324a" stroke-width="1.4" stroke-dasharray="5 4"/><circle cx="72" cy="112" r="3.4" fill="#1f2530"/><circle cx="216" cy="112" r="3.4" fill="#1f2530"/><circle cx="144" cy="191.2" r="4.2" fill="#c8324a"/><text x="151" y="37.4" font-size="14" text-anchor="start" fill="#c8324a">symmetrilinje</text><text x="174" y="200.2" font-size="14" text-anchor="start" fill="#c8324a">minimipunkt</text><text x="80" y="104" font-size="14" text-anchor="start" fill="#1f2530">nollställe</text><text x="208" y="104" font-size="14" text-anchor="end" fill="#1f2530">nollställe</text><line x1="17.6" y1="366" x2="263.2" y2="366" stroke="#1f2530" stroke-width="1.6"/><polygon points="269.2,366 260.2,361.5 260.2,370.5" fill="#1f2530"/><line x1="36" y1="442" x2="36" y2="254" stroke="#1f2530" stroke-width="1.6"/><polygon points="36,248 31.5,257 40.5,257" fill="#1f2530"/><text x="269.2" y="384" font-size="15" text-anchor="end" fill="#1f2530"><tspan font-style="italic">x</tspan></text><text x="45" y="256" font-size="15" text-anchor="start" fill="#1f2530"><tspan font-style="italic">y</tspan></text><polyline points="48.6,425.8 51.1,418.7 53.6,411.8 56,405 58.5,398.5 61,392.1 63.5,385.9 65.9,379.9 68.4,374.1 70.9,368.4 73.4,363 75.9,357.7 78.3,352.7 80.8,347.8 83.3,343.1 85.8,338.6 88.2,334.3 90.7,330.2 93.2,326.2 95.7,322.5 98.2,318.9 100.6,315.5 103.1,312.3 105.6,309.3 108.1,306.5 110.5,303.9 113,301.5 115.5,299.2 118,297.1 120.5,295.3 122.9,293.6 125.4,292.1 127.9,290.8 130.4,289.6 132.8,288.7 135.3,287.9 137.8,287.4 140.3,287 142.8,286.8 145.2,286.8 147.7,287 150.2,287.4 152.7,287.9 155.2,288.7 157.6,289.6 160.1,290.8 162.6,292.1 165.1,293.6 167.5,295.3 170,297.1 172.5,299.2 175,301.5 177.5,303.9 179.9,306.5 182.4,309.3 184.9,312.3 187.4,315.5 189.8,318.9 192.3,322.5 194.8,326.2 197.3,330.2 199.8,334.3 202.2,338.6 204.7,343.1 207.2,347.8 209.7,352.7 212.1,357.7 214.6,363 217.1,368.4 219.6,374.1 222.1,379.9 224.5,385.9 227,392.1 229.5,398.5 232,405 234.4,411.8 236.9,418.7 239.4,425.8" fill="none" stroke="#2563c9" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"/><line x1="144" y1="259.8" x2="144" y2="427.2" stroke="#c8324a" stroke-width="1.4" stroke-dasharray="5 4"/><circle cx="72" cy="366" r="3.4" fill="#1f2530"/><circle cx="216" cy="366" r="3.4" fill="#1f2530"/><circle cx="144" cy="286.8" r="4.2" fill="#c8324a"/><text x="151" y="264.8" font-size="14" text-anchor="start" fill="#c8324a">symmetrilinje</text><text x="174" y="290.8" font-size="14" text-anchor="start" fill="#c8324a">maximipunkt</text><text x="80" y="384" font-size="14" text-anchor="start" fill="#1f2530">nollställe</text><text x="208" y="384" font-size="14" text-anchor="end" fill="#1f2530">nollställe</text></svg>
:::

Symmetrin betyder att två punkter på parabeln med samma *y*-koordinat
ligger lika långt från symmetrilinjen, på var sin sida om den.
Symmetrilinjen går därför mitt emellan punkterna. Till exempel går den
mitt emellan nollställena när det finns två.

En andragradsfunktion kan ha två, ett eller inget nollställe, som
figuren visar.

::: figur
<svg class="dia-bred" viewBox="0 0 528 216" width="660" height="270" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="Tre parabler med minimipunkt. Den första skär x-axeln i två punkter och har två nollställen. Den andra nuddar x-axeln i en punkt och har ett nollställe. Den tredje ligger helt ovanför x-axeln och har inget nollställe."><line x1="8" y1="92" x2="145" y2="92" stroke="#1f2530" stroke-width="1.6"/><polygon points="151,92 142,87.5 142,96.5" fill="#1f2530"/><line x1="18" y1="144" x2="18" y2="13" stroke="#1f2530" stroke-width="1.6"/><polygon points="18,7 13.5,16 22.5,16" fill="#1f2530"/><text x="151" y="109" font-size="14" text-anchor="end" fill="#1f2530"><tspan font-style="italic">x</tspan></text><text x="27" y="15" font-size="14" text-anchor="start" fill="#1f2530"><tspan font-style="italic">y</tspan></text><polyline points="32,21.5 34.5,32 37,41.9 39.5,51.3 41.9,60.3 44.4,68.7 46.9,76.6 49.4,84 51.8,90.9 54.3,97.3 56.8,103.1 59.3,108.5 61.7,113.3 64.2,117.7 66.7,121.5 69.2,124.8 71.6,127.6 74.1,129.9 76.6,131.7 79.1,133 81.5,133.7 84,134 86.5,133.7 88.9,133 91.4,131.7 93.9,129.9 96.4,127.6 98.8,124.8 101.3,121.5 103.8,117.7 106.3,113.3 108.7,108.5 111.2,103.1 113.7,97.3 116.2,90.9 118.6,84 121.1,76.6 123.6,68.7 126.1,60.3 128.5,51.3 131,41.9 133.5,32 136,21.5" fill="none" stroke="#2563c9" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"/><circle cx="52.3" cy="92" r="3.4" fill="#1f2530"/><circle cx="115.7" cy="92" r="3.4" fill="#1f2530"/><text x="82" y="168" font-size="14.5" text-anchor="middle" fill="#1f2530">Två nollställen</text><text x="82" y="188" font-size="13" text-anchor="middle" fill="#1f2530"><tspan font-style="italic">f</tspan><tspan dx="1.5">(</tspan><tspan font-style="italic">x</tspan>) = 0</text><text x="82" y="206" font-size="13" text-anchor="middle" fill="#1f2530">har två lösningar</text><line x1="188" y1="92" x2="325" y2="92" stroke="#1f2530" stroke-width="1.6"/><polygon points="331,92 322,87.5 322,96.5" fill="#1f2530"/><line x1="198" y1="144" x2="198" y2="13" stroke="#1f2530" stroke-width="1.6"/><polygon points="198,7 193.5,16 202.5,16" fill="#1f2530"/><text x="331" y="109" font-size="14" text-anchor="end" fill="#1f2530"><tspan font-style="italic">x</tspan></text><text x="207" y="15" font-size="14" text-anchor="start" fill="#1f2530"><tspan font-style="italic">y</tspan></text><polyline points="222.9,21.5 224.9,28.4 227,34.9 229,41.1 231.1,46.9 233.1,52.3 235.2,57.5 237.3,62.2 239.3,66.6 241.4,70.7 243.4,74.4 245.5,77.7 247.5,80.7 249.6,83.4 251.7,85.7 253.7,87.6 255.8,89.2 257.8,90.4 259.9,91.3 261.9,91.8 264,92 266.1,91.8 268.1,91.3 270.2,90.4 272.2,89.2 274.3,87.6 276.3,85.7 278.4,83.4 280.5,80.7 282.5,77.7 284.6,74.4 286.6,70.7 288.7,66.6 290.7,62.2 292.8,57.5 294.9,52.3 296.9,46.9 299,41.1 301,34.9 303.1,28.4 305.1,21.5" fill="none" stroke="#2563c9" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"/><circle cx="264" cy="92" r="3.8" fill="#1f2530"/><text x="262" y="168" font-size="14.5" text-anchor="middle" fill="#1f2530">Ett nollställe</text><text x="262" y="188" font-size="13" text-anchor="middle" fill="#1f2530"><tspan font-style="italic">f</tspan><tspan dx="1.5">(</tspan><tspan font-style="italic">x</tspan>) = 0</text><text x="262" y="206" font-size="13" text-anchor="middle" fill="#1f2530">har en lösning</text><line x1="368" y1="92" x2="505" y2="92" stroke="#1f2530" stroke-width="1.6"/><polygon points="511,92 502,87.5 502,96.5" fill="#1f2530"/><line x1="378" y1="144" x2="378" y2="13" stroke="#1f2530" stroke-width="1.6"/><polygon points="378,7 373.5,16 382.5,16" fill="#1f2530"/><text x="511" y="109" font-size="14" text-anchor="end" fill="#1f2530"><tspan font-style="italic">x</tspan></text><text x="387" y="15" font-size="14" text-anchor="start" fill="#1f2530"><tspan font-style="italic">y</tspan></text><polyline points="411.7,21.5 413.3,25.7 414.9,29.8 416.5,33.6 418.2,37.2 419.8,40.5 421.4,43.7 423,46.6 424.6,49.3 426.2,51.8 427.8,54.1 429.5,56.2 431.1,58 432.7,59.7 434.3,61.1 435.9,62.3 437.5,63.3 439.2,64 440.8,64.6 442.4,64.9 444,65 445.6,64.9 447.2,64.6 448.8,64 450.5,63.3 452.1,62.3 453.7,61.1 455.3,59.7 456.9,58 458.5,56.2 460.2,54.1 461.8,51.8 463.4,49.3 465,46.6 466.6,43.7 468.2,40.5 469.8,37.2 471.5,33.6 473.1,29.8 474.7,25.7 476.3,21.5" fill="none" stroke="#2563c9" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"/><text x="442" y="168" font-size="14.5" text-anchor="middle" fill="#1f2530">Inget nollställe</text><text x="442" y="188" font-size="13" text-anchor="middle" fill="#1f2530"><tspan font-style="italic">f</tspan><tspan dx="1.5">(</tspan><tspan font-style="italic">x</tspan>) = 0</text><text x="442" y="206" font-size="13" text-anchor="middle" fill="#1f2530">saknar lösning</text></svg><svg class="dia-smal" viewBox="0 0 300 450" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="Tre parabler med minimipunkt. Den första skär x-axeln i två punkter och har två nollställen. Den andra nuddar x-axeln i en punkt och har ett nollställe. Den tredje ligger helt ovanför x-axeln och har inget nollställe." style="max-width:400px;width:100%;height:auto;display:none"><line x1="8" y1="92" x2="145" y2="92" stroke="#1f2530" stroke-width="1.6"/><polygon points="151,92 142,87.5 142,96.5" fill="#1f2530"/><line x1="18" y1="144" x2="18" y2="13" stroke="#1f2530" stroke-width="1.6"/><polygon points="18,7 13.5,16 22.5,16" fill="#1f2530"/><text x="151" y="109" font-size="14" text-anchor="end" fill="#1f2530"><tspan font-style="italic">x</tspan></text><text x="27" y="15" font-size="14" text-anchor="start" fill="#1f2530"><tspan font-style="italic">y</tspan></text><polyline points="32,21.5 34.5,32 37,41.9 39.5,51.3 41.9,60.3 44.4,68.7 46.9,76.6 49.4,84 51.8,90.9 54.3,97.3 56.8,103.1 59.3,108.5 61.7,113.3 64.2,117.7 66.7,121.5 69.2,124.8 71.6,127.6 74.1,129.9 76.6,131.7 79.1,133 81.5,133.7 84,134 86.5,133.7 88.9,133 91.4,131.7 93.9,129.9 96.4,127.6 98.8,124.8 101.3,121.5 103.8,117.7 106.3,113.3 108.7,108.5 111.2,103.1 113.7,97.3 116.2,90.9 118.6,84 121.1,76.6 123.6,68.7 126.1,60.3 128.5,51.3 131,41.9 133.5,32 136,21.5" fill="none" stroke="#2563c9" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"/><circle cx="52.3" cy="92" r="3.4" fill="#1f2530"/><circle cx="115.7" cy="92" r="3.4" fill="#1f2530"/><text x="172" y="64" font-size="15" text-anchor="start" fill="#1f2530">Två nollställen</text><text x="172" y="86" font-size="14" text-anchor="start" fill="#1f2530"><tspan font-style="italic">f</tspan><tspan dx="1.5">(</tspan><tspan font-style="italic">x</tspan>) = 0</text><text x="172" y="105" font-size="14" text-anchor="start" fill="#1f2530">har två lösningar</text><line x1="8" y1="242" x2="145" y2="242" stroke="#1f2530" stroke-width="1.6"/><polygon points="151,242 142,237.5 142,246.5" fill="#1f2530"/><line x1="18" y1="294" x2="18" y2="163" stroke="#1f2530" stroke-width="1.6"/><polygon points="18,157 13.5,166 22.5,166" fill="#1f2530"/><text x="151" y="259" font-size="14" text-anchor="end" fill="#1f2530"><tspan font-style="italic">x</tspan></text><text x="27" y="165" font-size="14" text-anchor="start" fill="#1f2530"><tspan font-style="italic">y</tspan></text><polyline points="42.9,171.5 44.9,178.4 47,184.9 49,191.1 51.1,196.9 53.1,202.3 55.2,207.5 57.3,212.2 59.3,216.6 61.4,220.7 63.4,224.4 65.5,227.7 67.5,230.7 69.6,233.4 71.7,235.7 73.7,237.6 75.8,239.2 77.8,240.4 79.9,241.3 81.9,241.8 84,242 86.1,241.8 88.1,241.3 90.2,240.4 92.2,239.2 94.3,237.6 96.3,235.7 98.4,233.4 100.5,230.7 102.5,227.7 104.6,224.4 106.6,220.7 108.7,216.6 110.7,212.2 112.8,207.5 114.9,202.3 116.9,196.9 119,191.1 121,184.9 123.1,178.4 125.1,171.5" fill="none" stroke="#2563c9" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"/><circle cx="84" cy="242" r="3.8" fill="#1f2530"/><text x="172" y="214" font-size="15" text-anchor="start" fill="#1f2530">Ett nollställe</text><text x="172" y="236" font-size="14" text-anchor="start" fill="#1f2530"><tspan font-style="italic">f</tspan><tspan dx="1.5">(</tspan><tspan font-style="italic">x</tspan>) = 0</text><text x="172" y="255" font-size="14" text-anchor="start" fill="#1f2530">har en lösning</text><line x1="8" y1="392" x2="145" y2="392" stroke="#1f2530" stroke-width="1.6"/><polygon points="151,392 142,387.5 142,396.5" fill="#1f2530"/><line x1="18" y1="444" x2="18" y2="313" stroke="#1f2530" stroke-width="1.6"/><polygon points="18,307 13.5,316 22.5,316" fill="#1f2530"/><text x="151" y="409" font-size="14" text-anchor="end" fill="#1f2530"><tspan font-style="italic">x</tspan></text><text x="27" y="315" font-size="14" text-anchor="start" fill="#1f2530"><tspan font-style="italic">y</tspan></text><polyline points="51.7,321.5 53.3,325.7 54.9,329.8 56.5,333.6 58.2,337.2 59.8,340.5 61.4,343.7 63,346.6 64.6,349.3 66.2,351.8 67.8,354.1 69.5,356.2 71.1,358 72.7,359.7 74.3,361.1 75.9,362.3 77.5,363.3 79.2,364 80.8,364.6 82.4,364.9 84,365 85.6,364.9 87.2,364.6 88.8,364 90.5,363.3 92.1,362.3 93.7,361.1 95.3,359.7 96.9,358 98.5,356.2 100.2,354.1 101.8,351.8 103.4,349.3 105,346.6 106.6,343.7 108.2,340.5 109.8,337.2 111.5,333.6 113.1,329.8 114.7,325.7 116.3,321.5" fill="none" stroke="#2563c9" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"/><text x="172" y="364" font-size="15" text-anchor="start" fill="#1f2530">Inget nollställe</text><text x="172" y="386" font-size="14" text-anchor="start" fill="#1f2530"><tspan font-style="italic">f</tspan><tspan dx="1.5">(</tspan><tspan font-style="italic">x</tspan>) = 0</text><text x="172" y="405" font-size="14" text-anchor="start" fill="#1f2530">saknar lösning</text></svg>
:::

Grafen skär alltid *y*-axeln i en punkt. Där är $x = 0$, och vi får

$$ f(0) = a \cdot 0^2 + b \cdot 0 + c = c $$

Konstanttermen $c$ visar alltså var grafen skär *y*-axeln. För
$g(x) = 3x^2 - 5x + 7$ är det i punkten $(0, 7)$.

::: tips "Parabelns utseende"
Tecknet på andragradstermen (till exempel $x^2$ eller $-3t^2$) avgör åt
vilket håll parabeln öppnar sig.

- **Positiv** andragradsterm: parabeln öppnar sig uppåt och har en
  **minimipunkt**. Minnesregel: ”glad mun”.
- **Negativ** andragradsterm: parabeln öppnar sig nedåt och har en
  **maximipunkt**. Minnesregel: ”sur mun”.
:::

::: exempel "Exempel 1 — Rita och avläs en andragradsfunktion (Grund)"
hjälpmedel: geogebra
**Rita grafen till funktionen $g(x) = -x^2 - 2x + 3$ och bestäm<br>a) funktionens största värde&emsp;&emsp;b) nollställena<br>c) extrempunktens koordinater&emsp;&emsp;d) symmetrilinjens ekvation**

::: handskrift
typ: parabelavlas
:::

::: textlosning
När vi ritar grafen i GeoGebra kan vi skriva $y$ i stället för $g(x)$.
Vi skriver in `y=-x^2-2x+3` i inmatningsfältet, utan mellanslag, och får grafen
i figuren. Tryck på högerpilen (→) efter exponenten 2, så att resten inte hamnar i
exponenten.

::: figur
<svg viewBox="2 6 232 222" width="302" height="289" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="Grafen till g av x lika med minus x i kvadrat minus 2x plus 3: en parabel med toppen i punkten minus 1 komma 4 som skär x-axeln i minus 3 och 1."><line x1="22" y1="25" x2="22" y2="217" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="52" y1="25" x2="52" y2="217" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="82" y1="25" x2="82" y2="217" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="112" y1="25" x2="112" y2="217" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="172" y1="25" x2="172" y2="217" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="202" y1="25" x2="202" y2="217" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="13" y1="196" x2="211" y2="196" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="13" y1="136" x2="211" y2="136" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="13" y1="106" x2="211" y2="106" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="13" y1="76" x2="211" y2="76" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="13" y1="46" x2="211" y2="46" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="9" y1="166" x2="217" y2="166" stroke="#1f2530" stroke-width="1.6"/><polygon points="223,166 214,161.5 214,170.5" fill="#1f2530"/><line x1="142" y1="221" x2="142" y2="19" stroke="#1f2530" stroke-width="1.6"/><polygon points="142,13 137.5,22 146.5,22" fill="#1f2530"/><text x="223" y="184" font-size="15" text-anchor="end" fill="#1f2530"><tspan font-style="italic">x</tspan></text><text x="151" y="21" font-size="15" text-anchor="start" fill="#1f2530"><tspan font-style="italic">y</tspan></text><polyline points="41,214 43.5,202.4 46,191.2 48.5,180.5 51,170.2 53.5,160.2 56,150.7 58.4,141.6 60.9,132.9 63.4,124.6 65.9,116.8 68.4,109.3 70.9,102.3 73.4,95.7 75.9,89.5 78.4,83.7 80.9,78.3 83.4,73.4 85.8,68.8 88.3,64.7 90.8,60.9 93.3,57.6 95.8,54.7 98.3,52.3 100.8,50.2 103.3,48.5 105.8,47.3 108.3,46.5 110.8,46.1 113.2,46.1 115.7,46.5 118.2,47.3 120.7,48.5 123.2,50.2 125.7,52.3 128.2,54.7 130.7,57.6 133.2,60.9 135.7,64.7 138.2,68.8 140.6,73.4 143.1,78.3 145.6,83.7 148.1,89.5 150.6,95.7 153.1,102.3 155.6,109.3 158.1,116.8 160.6,124.6 163.1,132.9 165.6,141.6 168,150.7 170.5,160.2 173,170.2 175.5,180.5 178,191.2 180.5,202.4 183,214" fill="none" stroke="#2563c9" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"/><line x1="22" y1="162.5" x2="22" y2="169.5" stroke="#1f2530" stroke-width="1.2"/><text x="22" y="184" font-size="14" text-anchor="middle" fill="#1f2530">−4</text><line x1="52" y1="162.5" x2="52" y2="169.5" stroke="#1f2530" stroke-width="1.2"/><text x="62" y="184" font-size="14" text-anchor="middle" fill="#1f2530">−3</text><line x1="112" y1="162.5" x2="112" y2="169.5" stroke="#1f2530" stroke-width="1.2"/><text x="112" y="184" font-size="14" text-anchor="middle" fill="#1f2530">−1</text><line x1="172" y1="162.5" x2="172" y2="169.5" stroke="#1f2530" stroke-width="1.2"/><text x="164" y="184" font-size="14" text-anchor="middle" fill="#1f2530">1</text><line x1="202" y1="162.5" x2="202" y2="169.5" stroke="#1f2530" stroke-width="1.2"/><text x="202" y="184" font-size="14" text-anchor="middle" fill="#1f2530">2</text><line x1="138.5" y1="136" x2="145.5" y2="136" stroke="#1f2530" stroke-width="1.2"/><text x="135" y="140.9" font-size="14" text-anchor="end" fill="#1f2530">1</text><line x1="138.5" y1="106" x2="145.5" y2="106" stroke="#1f2530" stroke-width="1.2"/><text x="135" y="110.9" font-size="14" text-anchor="end" fill="#1f2530">2</text><line x1="138.5" y1="76" x2="145.5" y2="76" stroke="#1f2530" stroke-width="1.2"/><text x="135" y="80.9" font-size="14" text-anchor="end" fill="#1f2530">3</text><line x1="138.5" y1="46" x2="145.5" y2="46" stroke="#1f2530" stroke-width="1.2"/><text x="135" y="50.9" font-size="14" text-anchor="end" fill="#1f2530">4</text><circle cx="52" cy="166" r="3.4" fill="#1f2530"/><circle cx="172" cy="166" r="3.4" fill="#1f2530"/><circle cx="112" cy="46" r="4" fill="#c8324a"/><text x="103" y="37" font-size="15" text-anchor="end" fill="#c8324a">(−1, 4)</text></svg>
:::

**a)** Andragradstermen $-x^2$ är negativ, så grafen har en topp. Vi
läser av toppens *y*-koordinat, som är 4. (Är det svårt att läsa av
kan vi använda verktyget Extrempunkt i GeoGebra.)

**Svar:** Största värdet är 4.

**b)** Nollställena finns där grafen skär *x*-axeln, alltså vid
$x = -3$ och $x = 1$. (Är det svårt att läsa av kan vi använda
verktyget Nollställen i GeoGebra.)

**Svar:** $x = -3$ och $x = 1$

**c)** Extrempunkten är här en maximipunkt. Vi läser av att den har
*x*-koordinaten $-1$ och *y*-koordinaten 4.

**Svar:** $(-1, 4)$

**d)** Symmetrilinjen går genom extrempunkten, som har *x*-koordinaten
$-1$. Vi kontrollerar med nollställena: talet mitt emellan $-3$ och $1$
är också $-1$.

**Svar:** $x_s = -1$
:::
:::

## Undersök parabeln själv

Undersök hur konstanterna $a$, $b$ och $c$ i $y = ax^2 + bx + c$
påverkar parabeln. Från början visas grafen i exempel 1,
$y = -x^2 - 2x + 3$. Pröva till exempel detta:

- Ändra $a$ från $-1$ till $1$. Vad händer med extrempunkten?
- Gör $a$ större. Blir parabeln smalare eller bredare?
- Ändra bara $c$. Hur flyttas grafen?
- Ändra bara $b$. Vilken punkt på grafen ligger kvar?

::: graf
titel: y = ax^2 + bx + c
uttryck: a*x^2 + b*x + c
ekvation: y = {a}x^2 + {b}x + {c}
a: -1, -3, 3, 0.5
b: -2, -6, 6, 1
c: 3, -5, 5, 1
x: -6, 6
y: -6, 6
:::

::: sammanfattning "Sammanfattning"

::: sampunkt "Andragradsfunktion"
- Skrivs $f(x) = ax^2 + bx + c$, där $a \neq 0$.
- Grafen kallas **parabel**.
- Grafen skär *y*-axeln i $(0, c)$.
:::

::: sampunkt "Extrempunkt"
- **Maximipunkt**: parabelns topp, med funktionens **största värde**.
- **Minimipunkt**: parabelns dal, med funktionens **minsta värde**.
- Vilken sort det är kallas punktens **karaktär**.
:::

::: sampunkt "Tecknet avgör formen"
- **Positiv** andragradsterm: **minimipunkt**, ”glad mun”.
- **Negativ** andragradsterm: **maximipunkt**, ”sur mun”.
:::

::: sampunkt "Symmetrilinje"
- Lodrät linje genom **extrempunkten**.
- Ligger mitt emellan två punkter med samma *y*-koordinat, till exempel
  nollställena.

::: figur
<svg viewBox="2 2 158 110" width="200" height="139" xmlns="http://www.w3.org/2000/svg" role="img" font-family="Poppins, system-ui, sans-serif" aria-label="Parabeln y lika med x i kvadrat plus 2 x minus 3 med en streckad lodrät symmetrilinje genom minimipunkten. Symmetrilinjen är x s lika med minus 1, och nollställena ligger symmetriskt på var sin sida om den."><line x1="6.5" y1="52" x2="148.7" y2="52" stroke="#1f2530" stroke-width="1.4"/><polygon points="154.7,52 146.7,48.4 146.7,55.6" fill="#1f2530" stroke="#1f2530" stroke-width="0.8" stroke-linejoin="round"/><line x1="104" y1="110.5" x2="104" y2="19" stroke="#1f2530" stroke-width="1.4"/><polygon points="104,13 100.4,21 107.6,21" fill="#1f2530" stroke="#1f2530" stroke-width="0.8" stroke-linejoin="round"/><text x="152.7" y="68" font-size="15" text-anchor="end" fill="#1f2530"><tspan font-style="italic">x</tspan></text><text x="112" y="25" font-size="15" text-anchor="start" fill="#1f2530"><tspan font-style="italic">y</tspan></text><line x1="78" y1="24.7" x2="78" y2="109.2" stroke="#1f2530" stroke-width="1.4" stroke-dasharray="5 4"/><polyline points="15.6,29.1 16.9,32.2 18.2,35.2 19.5,38.2 20.8,41.1 22.1,43.9 23.4,46.7 24.7,49.4 26,52 27.3,54.6 28.6,57.1 29.9,59.5 31.2,61.9 32.5,64.2 33.8,66.4 35.1,68.6 36.4,70.7 37.7,72.8 39,74.8 40.3,76.7 41.6,78.5 42.9,80.3 44.2,82 45.5,83.7 46.8,85.3 48.1,86.8 49.4,88.3 50.7,89.7 52,91 53.3,92.3 54.6,93.5 55.9,94.6 57.2,95.7 58.5,96.7 59.8,97.6 61.1,98.5 62.4,99.3 63.7,100.1 65,100.8 66.3,101.4 67.6,101.9 68.9,102.4 70.2,102.8 71.5,103.2 72.8,103.5 74.1,103.7 75.4,103.9 76.7,104 78,104 79.3,104 80.6,103.9 81.9,103.7 83.2,103.5 84.5,103.2 85.8,102.8 87.1,102.4 88.4,101.9 89.7,101.4 91,100.8 92.3,100.1 93.6,99.3 94.9,98.5 96.2,97.6 97.5,96.7 98.8,95.7 100.1,94.6 101.4,93.5 102.7,92.3 104,91 105.3,89.7 106.6,88.3 107.9,86.8 109.2,85.3 110.5,83.7 111.8,82 113.1,80.3 114.4,78.5 115.7,76.7 117,74.8 118.3,72.8 119.6,70.7 120.9,68.6 122.2,66.4 123.5,64.2 124.8,61.9 126.1,59.5 127.4,57.1 128.7,54.6 130,52 131.3,49.4 132.6,46.7 133.9,43.9 135.2,41.1 136.5,38.2 137.8,35.2 139.1,32.2 140.4,29.1" fill="none" stroke="#2563c9" stroke-width="2" stroke-linejoin="round"/><circle cx="78" cy="104" r="3.6" fill="#c0392b"/><circle cx="26" cy="52" r="3" fill="#1f2530"/><circle cx="130" cy="52" r="3" fill="#1f2530"/><text x="72" y="21.7" font-size="15" text-anchor="end" fill="#1f2530"><tspan font-style="italic">x</tspan><tspan font-size="11" dy="4">s</tspan><tspan dy="-4"> = −1</tspan></text></svg>
:::
:::

::: sampunkt "Nollställen"
- De *x*-värden där $f(x) = 0$.
- Där skär eller nuddar grafen *x*-axeln.
- Det finns **två, ett eller inget** nollställe.
:::

::: sampunkt "Vad konstanterna gör"
- $a$: tecknet ger riktningen, och ju längre från 0, desto smalare
  parabel.
- $b$: flyttar extrempunkten, men inte skärningen med *y*-axeln.
- $c$: flyttar grafen i höjdled.
:::
:::
