---
id: ma2c-6.6
title: Linjär regression
course: Matematik nivå 2c
chapter: Statistik
chapterNumber: 6
section: '6.6'
---

# Linjär regression

::: tips "Repetition från Matematik nivå 1c"
Om två variabler följs åt finns det en **korrelation** mellan dem. Det
syns i ett **spridningsdiagram**, där varje observation är en punkt.

- **Stark** korrelation: punkterna ligger tätt längs en rät linje.
- **Svag** korrelation: punkterna är utspridda kring linjen.
- **Positiv** korrelation: linjen lutar uppåt.
- **Negativ** korrelation: linjen lutar nedåt.
:::

Den räta linje som passar bäst till punkterna kallas **regressionslinje**.
När vi bestämmer linjens ekvation gör vi en **linjär regression**.
Ekvationen blir en modell för sambandet, och med den kan vi uppskatta nya
värden.

Vilken linje passar bäst? Man mäter hur långt varje punkt ligger från linjen
i höjdled och räknar ut kvadraten på varje avstånd. Regressionslinjen är den
linje som ger den minsta summan. Räkningen överlåter vi åt ett digitalt
verktyg.

## Korrelationskoefficienten

Hur stark korrelationen är anges med **korrelationskoefficienten** $r$, ett
tal mellan $-1$ och $1$:

- $r = 1$ om alla punkter ligger på en linje med positiv lutning.
- $r = -1$ om alla punkter ligger på en linje med negativ lutning.
- $r = 0$ om det inte finns någon linjär korrelation alls.

Ju närmare $r$ ligger $1$ eller $-1$, desto starkare är korrelationen.

::: figur
<svg class="dia-bred" viewBox="0 2 470 170" width="649" height="235" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="Tre spridningsdiagram. I det första ligger punkterna tätt längs en stigande linje, r är ungefär 0,98. I det andra är de utspridda kring en fallande linje, r är ungefär minus 0,5. I det tredje finns inget mönster, r är ungefär 0."><path d="M 8,12 V 112 H 140" fill="none" stroke="#1f2530" stroke-width="1.5"/><polygon points="8,4 3.5,13 12.5,13" fill="#1f2530"/><polygon points="148,112 139,107.5 139,116.5" fill="#1f2530"/><circle cx="21.1" cy="92.3" r="3.2" fill="#c8324a"/><circle cx="31.9" cy="82.5" r="3.2" fill="#c8324a"/><circle cx="39.7" cy="73.9" r="3.2" fill="#c8324a"/><circle cx="46.8" cy="77.3" r="3.2" fill="#c8324a"/><circle cx="59.5" cy="75" r="3.2" fill="#c8324a"/><circle cx="65.7" cy="69.2" r="3.2" fill="#c8324a"/><circle cx="74.7" cy="55.2" r="3.2" fill="#c8324a"/><circle cx="83" cy="52.8" r="3.2" fill="#c8324a"/><circle cx="91.5" cy="48.5" r="3.2" fill="#c8324a"/><circle cx="99" cy="45.4" r="3.2" fill="#c8324a"/><circle cx="107.2" cy="44.8" r="3.2" fill="#c8324a"/><circle cx="118.2" cy="37.2" r="3.2" fill="#c8324a"/><circle cx="123.8" cy="25.7" r="3.2" fill="#c8324a"/><text x="74" y="132" font-size="14" text-anchor="middle" fill="#1f2530">Stark positiv</text><text x="74" y="149" font-size="14" text-anchor="middle" fill="#1f2530">korrelation</text><text x="74" y="167" font-size="14" text-anchor="middle" fill="#1f2530"><tspan font-style="italic">r</tspan> ≈ 0,98</text><path d="M 166,12 V 112 H 298" fill="none" stroke="#1f2530" stroke-width="1.5"/><polygon points="166,4 161.5,13 170.5,13" fill="#1f2530"/><polygon points="306,112 297,107.5 297,116.5" fill="#1f2530"/><circle cx="180.1" cy="71.3" r="3.2" fill="#c8324a"/><circle cx="188.3" cy="29.5" r="3.2" fill="#c8324a"/><circle cx="196.2" cy="37.8" r="3.2" fill="#c8324a"/><circle cx="204.5" cy="44.8" r="3.2" fill="#c8324a"/><circle cx="210.8" cy="50.4" r="3.2" fill="#c8324a"/><circle cx="222.2" cy="76.6" r="3.2" fill="#c8324a"/><circle cx="228.8" cy="77.8" r="3.2" fill="#c8324a"/><circle cx="234.8" cy="31.4" r="3.2" fill="#c8324a"/><circle cx="242.6" cy="67" r="3.2" fill="#c8324a"/><circle cx="253.3" cy="49.9" r="3.2" fill="#c8324a"/><circle cx="258.9" cy="82.5" r="3.2" fill="#c8324a"/><circle cx="268.7" cy="57.1" r="3.2" fill="#c8324a"/><circle cx="276.3" cy="90.2" r="3.2" fill="#c8324a"/><circle cx="282.4" cy="73.8" r="3.2" fill="#c8324a"/><text x="232" y="132" font-size="14" text-anchor="middle" fill="#1f2530">Svag negativ</text><text x="232" y="149" font-size="14" text-anchor="middle" fill="#1f2530">korrelation</text><text x="232" y="167" font-size="14" text-anchor="middle" fill="#1f2530"><tspan font-style="italic">r</tspan> ≈ −0,5</text><path d="M 324,12 V 112 H 456" fill="none" stroke="#1f2530" stroke-width="1.5"/><polygon points="324,4 319.5,13 328.5,13" fill="#1f2530"/><polygon points="464,112 455,107.5 455,116.5" fill="#1f2530"/><circle cx="336.2" cy="48.9" r="3.2" fill="#c8324a"/><circle cx="346.6" cy="68.7" r="3.2" fill="#c8324a"/><circle cx="354.5" cy="90.4" r="3.2" fill="#c8324a"/><circle cx="359.8" cy="28.6" r="3.2" fill="#c8324a"/><circle cx="368.8" cy="68.8" r="3.2" fill="#c8324a"/><circle cx="373.7" cy="85.7" r="3.2" fill="#c8324a"/><circle cx="381.8" cy="60.9" r="3.2" fill="#c8324a"/><circle cx="389.9" cy="24.7" r="3.2" fill="#c8324a"/><circle cx="397.3" cy="44.6" r="3.2" fill="#c8324a"/><circle cx="406" cy="73.5" r="3.2" fill="#c8324a"/><circle cx="414.5" cy="44.7" r="3.2" fill="#c8324a"/><circle cx="420.4" cy="56.6" r="3.2" fill="#c8324a"/><circle cx="425.9" cy="69.5" r="3.2" fill="#c8324a"/><circle cx="433.4" cy="82.3" r="3.2" fill="#c8324a"/><circle cx="441.2" cy="52" r="3.2" fill="#c8324a"/><text x="390" y="132" font-size="14" text-anchor="middle" fill="#1f2530">Ingen korrelation</text><text x="390" y="150" font-size="14" text-anchor="middle" fill="#1f2530"><tspan font-style="italic">r</tspan> ≈ 0</text></svg><svg class="dia-smal" style="display:none" viewBox="0 2 260 370" width="286" height="407" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="Tre spridningsdiagram. I det första ligger punkterna tätt längs en stigande linje, r är ungefär 0,98. I det andra är de utspridda kring en fallande linje, r är ungefär minus 0,5. I det tredje finns inget mönster, r är ungefär 0."><path d="M 8,12 V 112 H 140" fill="none" stroke="#1f2530" stroke-width="1.5"/><polygon points="8,4 3.5,13 12.5,13" fill="#1f2530"/><polygon points="148,112 139,107.5 139,116.5" fill="#1f2530"/><circle cx="21.1" cy="92.3" r="3.2" fill="#c8324a"/><circle cx="31.9" cy="82.5" r="3.2" fill="#c8324a"/><circle cx="39.7" cy="73.9" r="3.2" fill="#c8324a"/><circle cx="46.8" cy="77.3" r="3.2" fill="#c8324a"/><circle cx="59.5" cy="75" r="3.2" fill="#c8324a"/><circle cx="65.7" cy="69.2" r="3.2" fill="#c8324a"/><circle cx="74.7" cy="55.2" r="3.2" fill="#c8324a"/><circle cx="83" cy="52.8" r="3.2" fill="#c8324a"/><circle cx="91.5" cy="48.5" r="3.2" fill="#c8324a"/><circle cx="99" cy="45.4" r="3.2" fill="#c8324a"/><circle cx="107.2" cy="44.8" r="3.2" fill="#c8324a"/><circle cx="118.2" cy="37.2" r="3.2" fill="#c8324a"/><circle cx="123.8" cy="25.7" r="3.2" fill="#c8324a"/><text x="158" y="50" font-size="15" text-anchor="start" fill="#1f2530">Stark positiv</text><text x="158" y="69" font-size="15" text-anchor="start" fill="#1f2530">korrelation</text><text x="158" y="90" font-size="15" text-anchor="start" fill="#1f2530"><tspan font-style="italic">r</tspan> ≈ 0,98</text><path d="M 8,140 V 240 H 140" fill="none" stroke="#1f2530" stroke-width="1.5"/><polygon points="8,132 3.5,141 12.5,141" fill="#1f2530"/><polygon points="148,240 139,235.5 139,244.5" fill="#1f2530"/><circle cx="22.1" cy="199.3" r="3.2" fill="#c8324a"/><circle cx="30.3" cy="157.5" r="3.2" fill="#c8324a"/><circle cx="38.2" cy="165.8" r="3.2" fill="#c8324a"/><circle cx="46.5" cy="172.8" r="3.2" fill="#c8324a"/><circle cx="52.8" cy="178.4" r="3.2" fill="#c8324a"/><circle cx="64.2" cy="204.6" r="3.2" fill="#c8324a"/><circle cx="70.8" cy="205.8" r="3.2" fill="#c8324a"/><circle cx="76.8" cy="159.4" r="3.2" fill="#c8324a"/><circle cx="84.6" cy="195" r="3.2" fill="#c8324a"/><circle cx="95.3" cy="177.9" r="3.2" fill="#c8324a"/><circle cx="100.9" cy="210.5" r="3.2" fill="#c8324a"/><circle cx="110.7" cy="185.1" r="3.2" fill="#c8324a"/><circle cx="118.3" cy="218.2" r="3.2" fill="#c8324a"/><circle cx="124.4" cy="201.8" r="3.2" fill="#c8324a"/><text x="158" y="178" font-size="15" text-anchor="start" fill="#1f2530">Svag negativ</text><text x="158" y="197" font-size="15" text-anchor="start" fill="#1f2530">korrelation</text><text x="158" y="218" font-size="15" text-anchor="start" fill="#1f2530"><tspan font-style="italic">r</tspan> ≈ −0,5</text><path d="M 8,268 V 368 H 140" fill="none" stroke="#1f2530" stroke-width="1.5"/><polygon points="8,260 3.5,269 12.5,269" fill="#1f2530"/><polygon points="148,368 139,363.5 139,372.5" fill="#1f2530"/><circle cx="20.2" cy="304.9" r="3.2" fill="#c8324a"/><circle cx="30.6" cy="324.7" r="3.2" fill="#c8324a"/><circle cx="38.5" cy="346.4" r="3.2" fill="#c8324a"/><circle cx="43.8" cy="284.6" r="3.2" fill="#c8324a"/><circle cx="52.8" cy="324.8" r="3.2" fill="#c8324a"/><circle cx="57.7" cy="341.7" r="3.2" fill="#c8324a"/><circle cx="65.8" cy="316.9" r="3.2" fill="#c8324a"/><circle cx="73.9" cy="280.7" r="3.2" fill="#c8324a"/><circle cx="81.3" cy="300.6" r="3.2" fill="#c8324a"/><circle cx="90" cy="329.5" r="3.2" fill="#c8324a"/><circle cx="98.5" cy="300.7" r="3.2" fill="#c8324a"/><circle cx="104.4" cy="312.6" r="3.2" fill="#c8324a"/><circle cx="109.9" cy="325.5" r="3.2" fill="#c8324a"/><circle cx="117.4" cy="338.3" r="3.2" fill="#c8324a"/><circle cx="125.2" cy="308" r="3.2" fill="#c8324a"/><text x="158" y="306" font-size="15" text-anchor="start" fill="#1f2530">Ingen</text><text x="158" y="325" font-size="15" text-anchor="start" fill="#1f2530">korrelation</text><text x="158" y="346" font-size="15" text-anchor="start" fill="#1f2530"><tspan font-style="italic">r</tspan> ≈ 0</text></svg>
:::

## Använda modellen med omdöme

En regressionslinje bygger på mätvärden i ett visst område. Mellan det
minsta och det största *x*-värdet ger den bra uppskattningar om
korrelationen är stark. Utanför mätområdet vet vi inte om sambandet
fortsätter på samma sätt. Att använda modellen där kallas
**extrapolering**, och svaret blir mer osäkert ju längre bort vi går.

En stark korrelation visar inte heller att den ena variabeln orsakar den
andra. Båda kan bero på en tredje variabel.

::: exempel "Exempel 1 — Glassförsäljningen (Mellan)"
hjälpmedel: geogebra
**Tabellen visar medeltemperaturen och ett företags försäljning av glass
under sju veckor.**

| Medeltemperatur (°C) | Försäljning (kr) |
| --- | --- |
| 22,1 | 8 000 |
| 18,5 | 7 500 |
| 26,7 | 9 500 |
| 24,3 | 9 000 |
| 20,6 | 8 300 |
| 27,9 | 10 200 |
| 23,4 | 8 900 |

**a) Rita ett spridningsdiagram med temperaturen på *x*-axeln.<br>b) Bestäm ekvationen för regressionslinjen.<br>c) Bestäm korrelationskoefficienten.<br>d) Uppskatta försäljningen när medeltemperaturen är 30 °C. Är uppskattningen säker?**

::: handskrift
typ: regressionglass
:::

::: textlosning
**a)** Vi startar GeoGebra, klickar på knappen "Växla till kalkylblad" och
skriver temperaturerna i den första kolumnen och försäljningen i den andra.
Vi markerar värdena, klickar på menyn "blå staplar" och väljer
*Tvåvariabels regressionsanalys*. Då visas spridningsdiagrammet, de svarta
punkterna i figuren.

::: figur
<svg class="dia-bred" viewBox="0 2 297.6 217" width="402" height="293" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="Spridningsdiagram med sju punkter. Glassförsäljningen i kronor mot medeltemperaturen i grader Celsius. Den röda regressionslinjen stiger och punkterna ligger nära den."><path d="M 55.6,195 h 5 l 3,-5 l 4,10 l 3,-5 H 287.6" fill="none" stroke="#1f2530" stroke-width="1.5"/><path d="M 55.6,195 v -5 l -5,-3 l 10,-4 l -5,-3 V 14" fill="none" stroke="#1f2530" stroke-width="1.5"/><polygon points="295.6,195 286.6,190.5 286.6,199.5" fill="#1f2530"/><polygon points="55.6,6 51.1,15 60.1,15" fill="#1f2530"/><line x1="81.5" y1="192" x2="81.5" y2="198" stroke="#1f2530"/><text x="81.5" y="213" font-size="14" text-anchor="middle" fill="#1f2530">18</text><line x1="113.8" y1="192" x2="113.8" y2="198" stroke="#1f2530"/><text x="113.8" y="213" font-size="14" text-anchor="middle" fill="#1f2530">20</text><line x1="146.2" y1="192" x2="146.2" y2="198" stroke="#1f2530"/><text x="146.2" y="213" font-size="14" text-anchor="middle" fill="#1f2530">22</text><line x1="178.5" y1="192" x2="178.5" y2="198" stroke="#1f2530"/><text x="178.5" y="213" font-size="14" text-anchor="middle" fill="#1f2530">24</text><line x1="210.9" y1="192" x2="210.9" y2="198" stroke="#1f2530"/><text x="210.9" y="213" font-size="14" text-anchor="middle" fill="#1f2530">26</text><line x1="243.2" y1="192" x2="243.2" y2="198" stroke="#1f2530"/><text x="243.2" y="213" font-size="14" text-anchor="middle" fill="#1f2530">28</text><line x1="52.6" y1="175.8" x2="58.6" y2="175.8" stroke="#1f2530"/><text x="47.6" y="180.7" font-size="14" text-anchor="end" fill="#1f2530">7 000</text><line x1="52.6" y1="137.4" x2="58.6" y2="137.4" stroke="#1f2530"/><text x="47.6" y="142.3" font-size="14" text-anchor="end" fill="#1f2530">8 000</text><line x1="52.6" y1="99.1" x2="58.6" y2="99.1" stroke="#1f2530"/><text x="47.6" y="104" font-size="14" text-anchor="end" fill="#1f2530">9 000</text><line x1="52.6" y1="60.7" x2="58.6" y2="60.7" stroke="#1f2530"/><text x="47.6" y="65.6" font-size="14" text-anchor="end" fill="#1f2530">10 000</text><text x="297.6" y="186" font-size="14" text-anchor="end" fill="#1f2530">temperatur</text><text x="297.6" y="213" font-size="14" text-anchor="end" fill="#1f2530">°C</text><text x="64.6" y="17" font-size="14" text-anchor="start" fill="#1f2530">försäljning</text><text x="46.6" y="17" font-size="14" text-anchor="end" fill="#1f2530">kr</text><path d="M 65.3,173.4 L 275.6,39.4" fill="none" stroke="#c8324a" stroke-width="2"/><circle cx="147.8" cy="137.4" r="3.6" fill="#1f2530"/><circle cx="89.6" cy="156.6" r="3.6" fill="#1f2530"/><circle cx="222.2" cy="79.9" r="3.6" fill="#1f2530"/><circle cx="183.4" cy="99.1" r="3.6" fill="#1f2530"/><circle cx="123.5" cy="125.9" r="3.6" fill="#1f2530"/><circle cx="241.6" cy="53" r="3.6" fill="#1f2530"/><circle cx="168.8" cy="102.9" r="3.6" fill="#1f2530"/></svg><svg class="dia-smal" style="display:none" viewBox="0 2 266.5 217" width="280" height="228" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="Spridningsdiagram med sju punkter. Glassförsäljningen i kronor mot medeltemperaturen i grader Celsius. Den röda regressionslinjen stiger och punkterna ligger nära den."><path d="M 64.5,195 h 5 l 3,-5 l 4,10 l 3,-5 H 256.5" fill="none" stroke="#1f2530" stroke-width="1.5"/><path d="M 64.5,195 v -5 l -5,-3 l 10,-4 l -5,-3 V 14" fill="none" stroke="#1f2530" stroke-width="1.5"/><polygon points="264.5,195 255.5,190.5 255.5,199.5" fill="#1f2530"/><polygon points="64.5,6 60,15 69,15" fill="#1f2530"/><line x1="85.7" y1="192" x2="85.7" y2="198" stroke="#1f2530"/><text x="85.7" y="213" font-size="17" text-anchor="middle" fill="#1f2530">18</text><line x1="138.6" y1="192" x2="138.6" y2="198" stroke="#1f2530"/><text x="138.6" y="213" font-size="17" text-anchor="middle" fill="#1f2530">22</text><line x1="191.6" y1="192" x2="191.6" y2="198" stroke="#1f2530"/><text x="191.6" y="213" font-size="17" text-anchor="middle" fill="#1f2530">26</text><line x1="61.5" y1="175.8" x2="67.5" y2="175.8" stroke="#1f2530"/><text x="56.5" y="181.8" font-size="17" text-anchor="end" fill="#1f2530">7 000</text><line x1="61.5" y1="137.4" x2="67.5" y2="137.4" stroke="#1f2530"/><text x="56.5" y="143.4" font-size="17" text-anchor="end" fill="#1f2530">8 000</text><line x1="61.5" y1="99.1" x2="67.5" y2="99.1" stroke="#1f2530"/><text x="56.5" y="105" font-size="17" text-anchor="end" fill="#1f2530">9 000</text><line x1="61.5" y1="60.7" x2="67.5" y2="60.7" stroke="#1f2530"/><text x="56.5" y="66.6" font-size="17" text-anchor="end" fill="#1f2530">10 000</text><text x="266.5" y="186" font-size="17" text-anchor="end" fill="#1f2530">temperatur</text><text x="266.5" y="213" font-size="17" text-anchor="end" fill="#1f2530">°C</text><text x="73.5" y="17" font-size="17" text-anchor="start" fill="#1f2530">försäljning</text><text x="55.5" y="17" font-size="17" text-anchor="end" fill="#1f2530">kr</text><path d="M 72.4,173.4 L 244.5,39.4" fill="none" stroke="#c8324a" stroke-width="2"/><circle cx="139.9" cy="137.4" r="3.6" fill="#1f2530"/><circle cx="92.3" cy="156.6" r="3.6" fill="#1f2530"/><circle cx="200.8" cy="79.9" r="3.6" fill="#1f2530"/><circle cx="169.1" cy="99.1" r="3.6" fill="#1f2530"/><circle cx="120.1" cy="125.9" r="3.6" fill="#1f2530"/><circle cx="216.7" cy="53" r="3.6" fill="#1f2530"/><circle cx="157.1" cy="102.9" r="3.6" fill="#1f2530"/></svg>
:::

**b)** Vi klickar på rullistan "Regressionsmodell" och väljer "Linjär".
GeoGebra ritar regressionslinjen, den röda linjen i figuren, och visar dess
ekvation:

$$
y = 268{,}6652x + 2\,496{,}1775
$$

Vi avrundar till ett lämpligt antal värdesiffror.

**Svar:** $y = 270x + 2\,500$, där $x$ är medeltemperaturen i °C och $y$ är
försäljningen i kronor.

**c)** Vi klickar på knappen "Visa statistik" och läser av $r$:

$$
r = 0{,}9651 \approx 0{,}97
$$

Rimligt: linjen lutar uppåt och punkterna ligger nära den, så $r$ ska vara
positivt och nära 1.

**Svar:** 0,97

**d)** Vi sätter in $x = 30$ i ekvationen från b), $y = 270x + 2\,500$:

$$
y = 270 \cdot 30 + 2\,500 = 10\,600
$$

Den varmaste veckan i tabellen var medeltemperaturen 27,9 °C. Uppskattningen
är alltså en extrapolering, men 30 °C ligger bara lite utanför mätområdet och
korrelationen är stark.

**Svar:** Cirka 10 600 kr. Uppskattningen är något osäker, eftersom 30 °C
ligger utanför mätområdet.
:::
:::

::: sammanfattning "Sammanfattning"

::: sampunkt "Regressionslinjen"
- Den räta linje som passar bäst till punkterna i ett **spridningsdiagram**.
- Att bestämma dess ekvation $y = kx + m$ kallas **linjär regression**.
- $k$ visar hur mycket $y$ ändras i genomsnitt när $x$ ökar med 1.
:::

::: sampunkt "Korrelationskoefficienten"
- $r$ visar hur stark korrelationen är. Alltid mellan $-1$ och $1$.
- Nära $1$ eller $-1$: **stark** korrelation. Nära $0$: svag eller ingen.
- Positivt $r$: linjen lutar uppåt. Negativt $r$: linjen lutar nedåt.

::: figur
<svg style="--sam-fig-h: 9em" viewBox="2 2 295 106" width="295" height="106" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="Tre spridningsdiagram. När r är 1 ligger punkterna på en linje som lutar uppåt, när r är 0 finns inget mönster och när r är minus 1 ligger punkterna på en linje som lutar nedåt."><path d="M 8,12 V 76 H 86" fill="none" stroke="#1f2530" stroke-width="1.5"/><polygon points="8,4 4,12 12,12" fill="#1f2530"/><polygon points="94,76 86,72 86,80" fill="#1f2530"/><circle cx="20" cy="69" r="3" fill="#2563c9"/><circle cx="28.6" cy="62.1" r="3" fill="#2563c9"/><circle cx="37.1" cy="55.3" r="3" fill="#2563c9"/><circle cx="45.7" cy="48.4" r="3" fill="#2563c9"/><circle cx="54.3" cy="41.6" r="3" fill="#2563c9"/><circle cx="62.9" cy="34.7" r="3" fill="#2563c9"/><circle cx="71.4" cy="27.9" r="3" fill="#2563c9"/><circle cx="80" cy="21" r="3" fill="#2563c9"/><text x="48" y="100" font-size="20" text-anchor="middle" fill="#1f2530"><tspan font-style="italic">r</tspan> = 1</text><path d="M 108,12 V 76 H 186" fill="none" stroke="#1f2530" stroke-width="1.5"/><polygon points="108,4 104,12 112,12" fill="#1f2530"/><polygon points="194,76 186,72 186,80" fill="#1f2530"/><circle cx="121.7" cy="42.9" r="3" fill="#2563c9"/><circle cx="127.2" cy="51.8" r="3" fill="#2563c9"/><circle cx="133.9" cy="41.8" r="3" fill="#2563c9"/><circle cx="136.8" cy="25.6" r="3" fill="#2563c9"/><circle cx="143.7" cy="65.6" r="3" fill="#2563c9"/><circle cx="149.2" cy="63.6" r="3" fill="#2563c9"/><circle cx="152.5" cy="42" r="3" fill="#2563c9"/><circle cx="156.4" cy="33.3" r="3" fill="#2563c9"/><circle cx="161.4" cy="24.2" r="3" fill="#2563c9"/><circle cx="167.2" cy="55.9" r="3" fill="#2563c9"/><circle cx="172.2" cy="48.8" r="3" fill="#2563c9"/><circle cx="177.8" cy="44.3" r="3" fill="#2563c9"/><text x="148" y="100" font-size="20" text-anchor="middle" fill="#1f2530"><tspan font-style="italic">r</tspan> = 0</text><path d="M 208,12 V 76 H 286" fill="none" stroke="#1f2530" stroke-width="1.5"/><polygon points="208,4 204,12 212,12" fill="#1f2530"/><polygon points="294,76 286,72 286,80" fill="#1f2530"/><circle cx="220" cy="21" r="3" fill="#2563c9"/><circle cx="228.6" cy="27.9" r="3" fill="#2563c9"/><circle cx="237.1" cy="34.7" r="3" fill="#2563c9"/><circle cx="245.7" cy="41.6" r="3" fill="#2563c9"/><circle cx="254.3" cy="48.4" r="3" fill="#2563c9"/><circle cx="262.9" cy="55.3" r="3" fill="#2563c9"/><circle cx="271.4" cy="62.1" r="3" fill="#2563c9"/><circle cx="280" cy="69" r="3" fill="#2563c9"/><text x="248" y="100" font-size="20" text-anchor="middle" fill="#1f2530"><tspan font-style="italic">r</tspan> = −1</text></svg>
:::
:::

::: sampunkt "I GeoGebra"
1. Skriv värdena i kalkylbladet och markera dem.
2. Välj menyn "blå staplar" och *Tvåvariabels regressionsanalys*.
3. Välj regressionsmodellen *Linjär*. Ekvationen visas.
4. Läs av $r$ under "Visa statistik".
:::

::: sampunkt "Använda modellen"
- Sätt in $x$ i ekvationen för att uppskatta $y$.
- $y = 270x + 2\,500$ ger $y = 10\,600$ när $x = 30$.
- **Extrapolering**, att gå utanför mätområdet, ger osäkra svar.
- Korrelation visar inte att den ena variabeln orsakar den andra.
:::

:::
