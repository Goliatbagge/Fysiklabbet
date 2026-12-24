---
id: ma3c-3.7
title: Tillämpningar av derivata med digitala hjälpmedel
course: Matematik fortsättning nivå 1c
chapter: Deriveringsregler
chapterNumber: 3
section: '3.7'
---

# Tillämpningar av derivata med digitala hjälpmedel

Hittills har vi löst tillämpningsuppgifter för hand, med deriveringsreglerna. Nu låter
vi GeoGebra derivera och lösa ekvationerna. Det sparar tid när funktionen är
krånglig. Två saker måste vi fortfarande göra själva: komma fram till vad som ska
beräknas och tolka svaret.

## Använda GeoGebra

::: tips "Kommandon i GeoGebra"
Skriv först in funktionen på en egen rad, till exempel `f(x)=x^2-5x`. Sedan kan vi
använda namnet $f$:

| Vi vill | Vi skriver |
| --- | --- |
| Beräkna ett funktionsvärde | `f(3)` |
| Beräkna derivatans värde | `f'(3)` |
| Få en formel för derivatan | `f'(x)` |
| Lösa en ekvation exakt | `Lös(`<wbr>`ekvation)` |
| Lösa en ekvation med decimaler | `NLös(`<wbr>`ekvation)` |
| Få en parabels högsta eller lägsta punkt | `Extrempunkt(`<wbr>`f)` |

- Decimaltal skrivs med **punkt**.
- Skriv **utan mellanslag** runt räknetecken och likhetstecken. GeoGebra kan tolka ett
  mellanslag som ett gångertecken.
- Efter en **exponent** trycker du på högerpilen (→) innan du skriver vidare. Annars hamnar
  resten i exponenten.
:::

## Översätta frågan

Säg att $f(t)$ är antalet djur efter $t$ veckor. Ordet **hastighet** eller **hur
snabbt** i en fråga betyder att den handlar om derivatan:

| Frågan | Vad vi beräknar |
| --- | --- |
| Hur många är djuren efter 4 veckor? | $f(4)$ |
| Hur snabbt ökar antalet efter 4 veckor? | $f'(4)$ |
| När är djuren 100? | $f(t) = 100$ |
| När ökar antalet med 100 djur per vecka? | $f'(t) = 100$ |

::: exempel "Exempel 1 — Tillväxthastigheten hos en kaninpopulation (Mellan)"
hjälpmedel: geogebra
**Antalet kaniner i en population är $N(t) = 30 \cdot 1{,}84^t$, där $t$ är tiden i
veckor. Använd GeoGebra.<br>a) Hur stor är tillväxthastigheten efter 4 veckor?<br>b)
Efter hur lång tid är tillväxthastigheten 100 kaniner per vecka?**

::: handskrift
typ: caskaniner
:::

::: textlosning
**a)** Tillväxthastigheten är derivatan, och tiden är 4 veckor. Vi ska alltså beräkna
$N'(4)$.

Vi skriver in funktionen, `N(t)=30*1.84^t`, och sedan `N'(4)` på nästa rad. GeoGebra
svarar

$$
N'(4) \approx 209{,}68
$$

Derivatans enhet är kaniner per vecka.

**Svar:** Cirka 210 kaniner per vecka

**b)** Nu är tillväxthastigheten känd och tiden söks. Vi får en ekvation:

$$
N'(t) = 100
$$

Funktionen är redan inskriven, så vi skriver `NLös(N'(t)=100)`. GeoGebra svarar

$$
t \approx 2{,}79
$$

Det är rimligt. Populationen växer allt snabbare, så 100 kaniner per vecka nås före
210 kaniner per vecka.

**Svar:** Efter cirka 2,8 veckor
:::
:::

## Var är lutningen minst?

Derivatan $f'(x)$ är lutningen hos grafen till $f$. Grafen har därför sin **minsta
lutning** där derivatan har sitt **minsta värde**, som i figuren:

::: figur
<svg class="dia-bred" viewBox="4 2 412 202" width="556" height="273" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="Två grafer. Till grafen till f är tangenten ritad i den punkt där x = 2, och där är lutningen minst. Grafen till derivatan är en parabel som har sitt minsta värde för samma x, x = 2."><line x1="10" y1="142" x2="176.4" y2="142" stroke="#1f2530" stroke-width="1.4"/><polygon points="184.4,142 176.4,145.8 176.4,138.2" fill="#1f2530"/><line x1="26" y1="193.2" x2="26" y2="14" stroke="#1f2530" stroke-width="1.4"/><polygon points="26,6 29.8,14 22.2,14" fill="#1f2530"/><polyline points="15.8,179.6 17.6,171.7 19.5,164.2 21.4,157.3 23.2,150.8 25.1,144.8 27,139.2 28.8,134 30.7,129.2 32.6,124.9 34.4,120.9 36.3,117.4 38.2,114.2 40,111.3 41.9,108.8 43.8,106.6 45.6,104.7 47.5,103.1 49.4,101.9 51.3,100.9 53.1,100.1 55,99.6 56.9,99.4 58.7,99.3 60.6,99.5 62.5,99.9 64.3,100.5 66.2,101.3 68.1,102.2 69.9,103.2 71.8,104.4 73.7,105.8 75.5,107.2 77.4,108.7 79.3,110.3 81.1,112 83,113.8 84.9,115.6 86.7,117.4 88.6,119.3 90.5,121.1 92.3,123 94.2,124.9 96.1,126.7 98,128.5 99.8,130.2 101.7,131.8 103.6,133.4 105.4,134.9 107.3,136.3 109.2,137.5 111,138.7 112.9,139.7 114.8,140.5 116.6,141.1 118.5,141.6 120.4,141.9 122.2,142 124.1,141.9 126,141.5 127.8,140.9 129.7,140 131.6,138.8 133.4,137.4 135.3,135.7 137.2,133.7 139,131.3 140.9,128.6 142.8,125.6 144.7,122.2 146.5,118.4 148.4,114.3 150.3,109.7 152.1,104.7 154,99.4 155.9,93.5 157.7,87.3 159.6,80.5 161.5,73.3 163.3,65.6 165.2,57.4" fill="none" stroke="#2563c9" stroke-width="2.2" stroke-linejoin="round"/><line x1="90" y1="138.5" x2="90" y2="145.5" stroke="#1f2530" stroke-width="1.2"/><text x="180.4" y="132" text-anchor="middle" font-size="14" fill="#1f2530"><tspan font-style="italic">x</tspan></text><text x="36" y="13" text-anchor="start" font-size="14" fill="#1f2530"><tspan font-style="italic">y</tspan></text><line x1="54.8" y1="85.5" x2="125.2" y2="155.9" stroke="#c8324a" stroke-width="2"/><circle cx="90" cy="120.7" r="3.8" fill="#c8324a"/><text x="88" y="160" text-anchor="middle" font-size="14" fill="#1f2530">2</text><text x="125.2" y="175.8" text-anchor="middle" font-size="14" fill="#c8324a">minsta lutningen</text><text x="153.2" y="47.6" text-anchor="middle" font-size="14" fill="#2563c9"><tspan font-style="italic">y</tspan> = <tspan font-style="italic">f</tspan>(<tspan font-style="italic">x</tspan>)</text><line x1="222" y1="142" x2="388.4" y2="142" stroke="#1f2530" stroke-width="1.4"/><polygon points="396.4,142 388.4,145.8 388.4,138.2" fill="#1f2530"/><line x1="238" y1="193.2" x2="238" y2="14" stroke="#1f2530" stroke-width="1.4"/><polygon points="238,6 241.8,14 234.2,14" fill="#1f2530"/><polyline points="231,16.3 232.7,24.1 234.5,31.7 236.3,39.1 238.1,46.3 239.8,53.3 241.6,60.1 243.4,66.7 245.2,73.1 246.9,79.3 248.7,85.3 250.5,91.1 252.3,96.7 254,102.1 255.8,107.4 257.6,112.4 259.4,117.2 261.2,121.9 262.9,126.3 264.7,130.5 266.5,134.6 268.3,138.4 270,142.1 271.8,145.5 273.6,148.8 275.4,151.8 277.1,154.7 278.9,157.3 280.7,159.8 282.5,162.1 284.2,164.1 286,166 287.8,167.7 289.6,169.2 291.3,170.5 293.1,171.5 294.9,172.4 296.7,173.1 298.4,173.6 300.2,173.9 302,174 303.8,173.9 305.6,173.6 307.3,173.1 309.1,172.4 310.9,171.5 312.7,170.5 314.4,169.2 316.2,167.7 318,166 319.8,164.1 321.5,162.1 323.3,159.8 325.1,157.3 326.9,154.7 328.6,151.8 330.4,148.8 332.2,145.5 334,142.1 335.7,138.4 337.5,134.6 339.3,130.5 341.1,126.3 342.8,121.9 344.6,117.2 346.4,112.4 348.2,107.4 350,102.1 351.7,96.7 353.5,91.1 355.3,85.3 357.1,79.3 358.8,73.1 360.6,66.7 362.4,60.1 364.2,53.3 365.9,46.3 367.7,39.1 369.5,31.7 371.3,24.1 373,16.3" fill="none" stroke="#2563c9" stroke-width="2.2" stroke-linejoin="round"/><line x1="302" y1="138.5" x2="302" y2="145.5" stroke="#1f2530" stroke-width="1.2"/><text x="392.4" y="132" text-anchor="middle" font-size="14" fill="#1f2530"><tspan font-style="italic">x</tspan></text><text x="248" y="13" text-anchor="start" font-size="14" fill="#1f2530"><tspan font-style="italic">y</tspan></text><circle cx="302" cy="174" r="3.8" fill="#c8324a"/><text x="302" y="133" text-anchor="middle" font-size="14" fill="#1f2530">2</text><text x="302" y="194" text-anchor="middle" font-size="14" fill="#c8324a">minsta värdet</text><text x="302" y="36.4" text-anchor="middle" font-size="14" fill="#2563c9"><tspan font-style="italic">y</tspan> = <tspan font-style="italic">f</tspan> ′(<tspan font-style="italic">x</tspan>)</text></svg><svg class="dia-smal" viewBox="4 2 200 404" width="240" height="485" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="Två grafer. Till grafen till f är tangenten ritad i den punkt där x = 2, och där är lutningen minst. Grafen till derivatan är en parabel som har sitt minsta värde för samma x, x = 2." style="display:none"><line x1="10" y1="142" x2="176.4" y2="142" stroke="#1f2530" stroke-width="1.4"/><polygon points="184.4,142 176.4,145.8 176.4,138.2" fill="#1f2530"/><line x1="26" y1="193.2" x2="26" y2="14" stroke="#1f2530" stroke-width="1.4"/><polygon points="26,6 29.8,14 22.2,14" fill="#1f2530"/><polyline points="15.8,179.6 17.6,171.7 19.5,164.2 21.4,157.3 23.2,150.8 25.1,144.8 27,139.2 28.8,134 30.7,129.2 32.6,124.9 34.4,120.9 36.3,117.4 38.2,114.2 40,111.3 41.9,108.8 43.8,106.6 45.6,104.7 47.5,103.1 49.4,101.9 51.3,100.9 53.1,100.1 55,99.6 56.9,99.4 58.7,99.3 60.6,99.5 62.5,99.9 64.3,100.5 66.2,101.3 68.1,102.2 69.9,103.2 71.8,104.4 73.7,105.8 75.5,107.2 77.4,108.7 79.3,110.3 81.1,112 83,113.8 84.9,115.6 86.7,117.4 88.6,119.3 90.5,121.1 92.3,123 94.2,124.9 96.1,126.7 98,128.5 99.8,130.2 101.7,131.8 103.6,133.4 105.4,134.9 107.3,136.3 109.2,137.5 111,138.7 112.9,139.7 114.8,140.5 116.6,141.1 118.5,141.6 120.4,141.9 122.2,142 124.1,141.9 126,141.5 127.8,140.9 129.7,140 131.6,138.8 133.4,137.4 135.3,135.7 137.2,133.7 139,131.3 140.9,128.6 142.8,125.6 144.7,122.2 146.5,118.4 148.4,114.3 150.3,109.7 152.1,104.7 154,99.4 155.9,93.5 157.7,87.3 159.6,80.5 161.5,73.3 163.3,65.6 165.2,57.4" fill="none" stroke="#2563c9" stroke-width="2.2" stroke-linejoin="round"/><line x1="90" y1="138.5" x2="90" y2="145.5" stroke="#1f2530" stroke-width="1.2"/><text x="180.4" y="132" text-anchor="middle" font-size="14" fill="#1f2530"><tspan font-style="italic">x</tspan></text><text x="36" y="13" text-anchor="start" font-size="14" fill="#1f2530"><tspan font-style="italic">y</tspan></text><line x1="54.8" y1="85.5" x2="125.2" y2="155.9" stroke="#c8324a" stroke-width="2"/><circle cx="90" cy="120.7" r="3.8" fill="#c8324a"/><text x="88" y="160" text-anchor="middle" font-size="14" fill="#1f2530">2</text><text x="125.2" y="175.8" text-anchor="middle" font-size="14" fill="#c8324a">minsta lutningen</text><text x="153.2" y="47.6" text-anchor="middle" font-size="14" fill="#2563c9"><tspan font-style="italic">y</tspan> = <tspan font-style="italic">f</tspan>(<tspan font-style="italic">x</tspan>)</text><line x1="10" y1="346" x2="176.4" y2="346" stroke="#1f2530" stroke-width="1.4"/><polygon points="184.4,346 176.4,349.8 176.4,342.2" fill="#1f2530"/><line x1="26" y1="397.2" x2="26" y2="218" stroke="#1f2530" stroke-width="1.4"/><polygon points="26,210 29.8,218 22.2,218" fill="#1f2530"/><polyline points="19,220.3 20.7,228.1 22.5,235.7 24.3,243.1 26.1,250.3 27.8,257.3 29.6,264.1 31.4,270.7 33.2,277.1 34.9,283.3 36.7,289.3 38.5,295.1 40.3,300.7 42,306.1 43.8,311.4 45.6,316.4 47.4,321.2 49.2,325.9 50.9,330.3 52.7,334.5 54.5,338.6 56.3,342.4 58,346.1 59.8,349.5 61.6,352.8 63.4,355.8 65.1,358.7 66.9,361.3 68.7,363.8 70.5,366.1 72.2,368.1 74,370 75.8,371.7 77.6,373.2 79.3,374.5 81.1,375.5 82.9,376.4 84.7,377.1 86.4,377.6 88.2,377.9 90,378 91.8,377.9 93.6,377.6 95.3,377.1 97.1,376.4 98.9,375.5 100.7,374.5 102.4,373.2 104.2,371.7 106,370 107.8,368.1 109.5,366.1 111.3,363.8 113.1,361.3 114.9,358.7 116.6,355.8 118.4,352.8 120.2,349.5 122,346.1 123.7,342.4 125.5,338.6 127.3,334.5 129.1,330.3 130.8,325.9 132.6,321.2 134.4,316.4 136.2,311.4 138,306.1 139.7,300.7 141.5,295.1 143.3,289.3 145.1,283.3 146.8,277.1 148.6,270.7 150.4,264.1 152.2,257.3 153.9,250.3 155.7,243.1 157.5,235.7 159.3,228.1 161,220.3" fill="none" stroke="#2563c9" stroke-width="2.2" stroke-linejoin="round"/><line x1="90" y1="342.5" x2="90" y2="349.5" stroke="#1f2530" stroke-width="1.2"/><text x="180.4" y="336" text-anchor="middle" font-size="14" fill="#1f2530"><tspan font-style="italic">x</tspan></text><text x="36" y="217" text-anchor="start" font-size="14" fill="#1f2530"><tspan font-style="italic">y</tspan></text><circle cx="90" cy="378" r="3.8" fill="#c8324a"/><text x="90" y="337" text-anchor="middle" font-size="14" fill="#1f2530">2</text><text x="90" y="398" text-anchor="middle" font-size="14" fill="#c8324a">minsta värdet</text><text x="90" y="240.4" text-anchor="middle" font-size="14" fill="#2563c9"><tspan font-style="italic">y</tspan> = <tspan font-style="italic">f</tspan> ′(<tspan font-style="italic">x</tspan>)</text></svg>
:::

En negativ lutning är mindre än noll. Den minsta lutningen finns alltså där grafen
sjunker som brantast, om den sjunker någonstans.

::: exempel "Exempel 2 — Minsta lutningen (Mellan)"
hjälpmedel: geogebra
**För vilket värde på $x$ har grafen till $f(x) = x^3 - 3x^2 - 4x$ sin minsta lutning?
Använd GeoGebra.**

::: handskrift
typ: minstalutning
:::

::: textlosning
Grafens lutning är derivatan. Vi söker alltså det $x$ där $f'(x)$ har sitt minsta värde.

Vi skriver in `f(x)=x^3-3x^2-4x` och sedan `f'(x)`. GeoGebra svarar

$$
f'(x) = 3x^2 - 6x - 4
$$

Derivatan är en andragradsfunktion. Koefficienten framför $x^2$ är positiv, så grafen
till $f'(x)$ är en parabel med en minimipunkt. Vi skriver `Extrempunkt(f')` och får
punkten

$$
(1;\ -7)
$$

Derivatans minsta värde är alltså $-7$, och det har den då $x = 1$.

**Svar:** $x = 1$
:::
:::

## Skriva en modell med basen *e*

En exponentialfunktion kan skrivas $y = C \cdot a^x$, där $C$ är startvärdet och $a$ är
förändringsfaktorn. Samma funktion kan också skrivas med basen $e$. Då blir den enklare
att derivera, och många modeller i naturvetenskapen skrivs så.

::: formel "Exponentialfunktion med basen $e$"
$$
C \cdot a^x = Ce^{kx}
$$

- $C$ = startvärdet
- $a$ = förändringsfaktorn
- $k = \ln a$

::: härledning "Härledning — varför $k = \ln a$"
Enligt potenslagarna är

$$
e^{kx} = \left(e^k\right)^x
$$

De två funktionerna är alltså lika för alla $x$ om

$$
e^k = a
$$

Vi logaritmerar båda led:

$$
\ln e^k = \ln a
$$

Exponenten flyttas ned:

$$
k \cdot \ln e = \ln a
$$

Eftersom $\ln e = 1$ är

$$
k = \ln a
$$
:::
:::

Är $k$ positivt så ökar funktionen, och är $k$ negativt så minskar den.

::: exempel "Exempel 3 — Kattungens vikt med basen *e* (Mellan)"
hjälpmedel: räknare
**En kattunge väger 100 gram, och vikten ökar med 5 % per dag. Ställ upp en
exponentialfunktion med basen $e$ för vikten $V(t)$ gram efter $t$ dagar.**

::: handskrift
typ: kattungemodell
:::

::: textlosning
Startvärdet är 100. Vikten ökar med 5 %, så förändringsfaktorn är 1,05:

$$
V(t) = 100 \cdot 1{,}05^t
$$

Med basen $e$ har funktionen formen

$$
V(t) = 100 \cdot e^{kt}
$$

De två uttrycken är lika om

$$
e^k = 1{,}05
$$

Vi logaritmerar båda led:

$$
\ln e^k = \ln 1{,}05
$$

Exponenten flyttas ned:

$$
k \cdot \ln e = \ln 1{,}05
$$

Eftersom $\ln e = 1$ är

$$
k = \ln 1{,}05 = 0{,}04879\ldots \approx 0{,}0488
$$

Vi sparar fyra decimaler, eftersom en liten avrundning i exponenten kan ge ett stort fel.

Kontroll: $e^{0{,}0488} \approx 1{,}05$. Det stämmer.

**Svar:** $V(t) = 100 \cdot e^{0{,}0488t}$
:::
:::

::: sammanfattning "Sammanfattning"

::: sampunkt "I GeoGebra"
- Skriv först in funktionen på en egen rad. Decimaltal skrivs med **punkt**.
- `f(3)` ger funktionsvärdet och `f'(3)` derivatans värde.
- `Lös(ekvation)` svarar exakt, `NLös(ekvation)` svarar med decimaler.
:::

::: sampunkt "Översätt frågan"
- Hur mycket efter 4 veckor? $f(4)$
- Hur snabbt efter 4 veckor? $f'(4)$
- När är hastigheten 100 per vecka? Lös $f'(t) = 100$.
:::

::: sampunkt "Minsta lutningen"
- Lutningen är derivatan. Den minsta lutningen är **derivatans minsta värde**.
- Är derivatan en andragradsfunktion ger `Extrempunkt(f')` punkten.
:::

::: sampunkt "Modell med basen *e*"
- $C \cdot a^x = Ce^{kx}$ med $k = \ln a$.
- $100 \cdot 1{,}05^t$ $= 100 \cdot e^{0{,}0488t}$, eftersom $\ln 1{,}05 \approx 0{,}0488$.
- $k > 0$: funktionen ökar. $k < 0$: den minskar.
:::

:::
