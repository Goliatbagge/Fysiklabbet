---
id: ma3c-2.4
title: Använda derivata
course: Matematik fortsättning nivå 1c
chapter: Derivatan
chapterNumber: 2
section: '2.4'
---

# Använda derivata

## Tolka derivata

Sedan tidigare har vi konstaterat att derivatan grafiskt står för en grafs
lutning i en viss punkt (eller tangentens lutning i en viss punkt).

Vid tillämpningar inom till exempel naturvetenskap eller ekonomi står derivatan för
någon form av **förändringshastighet vid en tidpunkt**. Enheten för
derivatan fås genom att ta "enheten för funktionen" per "enheten för
variabeln".

::: exempel "Exempel 1 — Tolka derivatan (Grund)"
hjälpmedel: utan
**En bil färdas $s(t)$ km på $t$ timmar. Tolka<br>
a)&nbsp;$s(2) = 120$&emsp;&emsp;b)&nbsp;$s'(2) = 90$**

::: handskrift
typ: tolkaderivatabil
:::

::: textlosning
**a)** $s$ står för sträckan i kilometer (120 km). $t$ står för tiden i
timmar (2 timmar).

**Svar:** Efter 2 timmar har bilen färdats 120 km.

**b)** Enheten för derivatan är "enheten för funktionen" per "enheten för
variabeln". Enheten för funktionen $s(t)$ är km. Enheten för variabeln $t$
är timme. $s'$ motsvarar alltså km/h.

$s'$ står för momentanhastigheten (90 km/h). $t$ står för tidpunkten (2
timmar).

**Svar:** Efter 2 timmar färdas bilen med hastigheten 90 km/h.
:::
:::

## Beräkna derivata med Geogebra

Vi kan beräkna en derivata med symbolhanterande hjälpmedel, till exempel Geogebra.
Vi definierar då en funktion genom att skriva $f(x) = \ldots$ i
inmatningsfältet och sedan beräkna derivatan genom att skriva $f'(a)$ för
den punkt $x = a$ vi är intresserade av.

::: härledning "OBS — decimaltecken i Geogebra"
I Geogebras inmatningsfält används punkt `.` som decimaltecken, inte komma.
Talet $0{,}3$ skrivs alltså som `0.3` när du matar in en funktion.
:::

::: exempel "Exempel 2 — Beräkna derivata med Geogebra (Grund)"
hjälpmedel: geogebra
**En vårdag ges temperaturen $f(x)$ °C av formeln $f(x) = 0{,}3x^2 - 5$, där
$x$ är tiden i timmar efter 6.00.<br>
a) Beräkna $f'(5)$ med symbolhanterande hjälpmedel.<br>b) Tolka
svaret i a) med ord.**

::: handskrift
typ: casderivata
:::

::: textlosning
**a)** I Geogebras inmatningsfält skriver vi

$$
f(x) = 0.3x^2 - 5
$$

och trycker Enter. I inmatningsfältet under skriver vi sedan $f'(5)$ och
trycker Enter. Vi får då svaret 3. Alltså är $f'(5) = 3$.

**Svar:** $f'(5) = 3$

**b)** Vi hade att $f'(5) = 3$. Enheten för $f$ är °C och enheten för $x$
är h. Enheten på derivatan är alltså °C/h.

Vi tolkar alltså $f'(5) = 3$ som "efter 5 timmar ökar temperaturen med 3
°C/h". Eftersom tiden räknas från klockan 6.00 kan vi också formulera det
som att "klockan 11.00 ökar temperaturen med 3 °C/h".

**Svar:** Efter 5 timmar (klockan 11.00) ökar temperaturen med 3 °C/h.
:::
:::

::: sammanfattning "Sammanfattning"

::: sampunkt "Vad derivatan betyder"
- Grafiskt: grafens lutning i en punkt, alltså tangentens lutning där.
- Vid tillämpningar: en **förändringshastighet vid en tidpunkt**.
- $f(a)$ är värdet i punkten, $f'(a)$ är hur snabbt värdet ändras där. Blanda inte ihop dem.
:::

::: sampunkt "Enheten"
- Enheten för derivatan är enheten för **funktionen** per enheten för **variabeln**.
- Sträcka i km och tid i timmar ger km/h.
- Temperatur i °C och tid i timmar ger °C/h.
:::

::: sampunkt "Tolka i ord"
- $s(2) = 120$ betyder att bilen har färdats $120\ \mathrm{km}$ efter 2 timmar.
- $s'(2) = 90$ betyder att bilen kör med hastigheten $90\ \mathrm{km/h}$ vid tidpunkten 2 timmar.
- Räknas tiden från ett klockslag ska svaret gärna översättas dit, till exempel klockan 11.00.
:::

::: sampunkt "Derivata i Geogebra"
- Definiera funktionen genom att skriva $f(x) = \ldots$ i inmatningsfältet.
- Skriv sedan $f'(a)$ på raden under för derivatan i punkten $x = a$.
- Decimaltecknet är **punkt** i Geogebra: $0{,}3$ skrivs `0.3`.
:::

:::
