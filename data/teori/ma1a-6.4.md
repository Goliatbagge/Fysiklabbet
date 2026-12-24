---
id: ma1a-6.4
title: Proportionalitet
course: Matematik nivå 1a
chapter: Funktioner och modeller
chapterNumber: 6
section: '6.4'
---

# Proportionalitet

Köper man dubbelt så mycket potatis betalar man dubbelt så mycket. Arbetar
man tre gånger så länge får man tre gånger så mycket i lön. När två storheter
hänger ihop på det sättet är de **proportionella** mot varandra.

## Vad är en proportionalitet?

Tabellen visar vad det kostar att köpa $x$ kg potatis i en butik.

::: stegvis "kolumner"
| $x$ (kg) | $2$ | $4$ | $6$ | $8$ |
|---|---|---|---|---|
| $y$ (kr) | $30$ | $60$ | $90$ | $120$ |
:::

Från 2 kg till 4 kg blir vikten dubbelt så stor. Då blir priset också dubbelt
så stort, från 30 kr till 60 kr. Delar vi priset med vikten blir det samma tal
varje gång:

$$
\dfrac{30}{2} = 15 \qquad \dfrac{60}{4} = 15 \qquad \dfrac{90}{6} = 15 \qquad \dfrac{120}{8} = 15
$$

Talet 15 är priset per kilogram. Priset i kronor är alltså 15 gånger vikten i
kilogram, $y = 15x$.

::: formel "Proportionalitet"
$y$ är **proportionell mot** $x$ när $y$ alltid är samma tal gånger $x$:

$$
y = k \cdot x
$$

Talet $k$ kallas **proportionalitets&shy;konstanten**. Den får man genom att dela
$y$ med $x$:

$$
k = \dfrac{y}{x}
$$
:::

Proportionalitetskonstanten har ofta en enhet och en betydelse. Den kan vara ett
pris per kilogram, en förbrukning per mil eller en lön per timme.

::: formel "Är det proportionellt?"
1. **Dela $y$ med $x$** för varje kolumn i tabellen.
2. **Jämför.** Blir det samma tal varje gång är $y$ proportionell mot $x$, och talet är $k$. Blir ett enda annorlunda är $y$ inte proportionell mot $x$.
:::

Att $y$ ökar när $x$ ökar räcker alltså inte. Det ser man i nästa exempel.

::: exempel "Exempel 1 — Är det proportionellt? (Grund)"
hjälpmedel: utan
**Är $y$ proportionell mot $x$? Skriv i så fall en formel för $y$.**

**a)**

| $x$ | $2$ | $4$ | $6$ | $8$ |
|---|---|---|---|---|
| $y$ | $8$ | $16$ | $24$ | $32$ |

**b)**

| $x$ | $2$ | $4$ | $6$ | $8$ |
|---|---|---|---|---|
| $y$ | $8$ | $14$ | $20$ | $26$ |

::: handskrift
typ: ma1a-arprop
:::

::: textlosning
**a)** Vi delar $y$ med $x$ i varje kolumn:

$$
\dfrac{8}{2} = 4 \qquad \dfrac{16}{4} = 4 \qquad \dfrac{24}{6} = 4 \qquad \dfrac{32}{8} = 4
$$

Det blir 4 varje gång. Alltså är $k = 4$.

**Svar:** Ja, $y = 4x$

**b)** Vi börjar med de två första kolumnerna:

$$
\dfrac{8}{2} = 4 \qquad \dfrac{14}{4} = 3{,}5
$$

Det blir olika tal. Då behöver vi inte räkna på fler kolumner. När $x$ blir dubbelt så stort, från 2 till 4, blir $y$ bara 14 och inte 16.

**Svar:** Nej, $y$ är inte proportionell mot $x$.
:::
:::

En fast avgift gör att det inte är proportionellt. Att hyra en elsparkcykel
kostar till exempel 10 kr i startavgift och sedan 3 kr per minut. Då kostar
10 minuter 40 kr, men 20 minuter kostar 70 kr och inte 80 kr.

## Räkna med en proportionalitet

Om man vet att två storheter är proportionella räcker det med ett enda par av
värden för att bestämma $k$. Sedan kan man räkna åt båda hållen.

::: formel "Från ett par av värden till en formel"
4 burkar honung kostar 240 kr. Priset $y$ kr är proportionellt mot antalet burkar $x$.

1. **Bestäm $k$.** Dela $y$ med $x$: $k = \dfrac{240}{4} = 60$. En burk kostar 60 kr.
2. **Skriv formeln** $y = k \cdot x$. Här blir den $y = 60x$.
3. **Är $x$ känt?** Sätt in det och räkna. 7 burkar ger $y = 60 \cdot 7 = 420$, alltså 420 kr.
4. **Är $y$ känt?** Sätt in det och lös ekvationen. För 900 kr blir den $900 = 60x$. Dividera båda led med 60: $x = \dfrac{900}{60} = 15$, alltså 15 burkar.
:::

::: exempel "Exempel 2 — Från ett par av värden till en formel (Mellan)"
hjälpmedel: räknare
::: variant standard
**250 g lösgodis kostar 37,50 kr. Priset $y$ kr är proportionellt mot vikten $x$ g.<br>a) Bestäm proportionalitets&shy;konstanten $k$ och förklara vad den betyder.<br>b) Skriv en formel för $y$.<br>c) Vad kostar 400 g?<br>d) Hur mycket godis får man för 45 kr?**

::: handskrift
typ: ma1a-prop
variant: standard
:::

::: textlosning
**a)** Vi delar $y$ med $x$, alltså priset med vikten:

$$
k = \dfrac{37{,}5}{250} = 0{,}15
$$

**Svar:** $k = 0{,}15\ \mathrm{kr/g}$. Godiset kostar 0,15 kr per gram.

**b)** En proportionalitet skrivs $y = k \cdot x$, och $k = 0{,}15$.

**Svar:** $y = 0{,}15x$

**c)** Här är $x = 400$ känt. Vi sätter in det i formeln $y = 0{,}15x$:

$$
y = 0{,}15 \cdot 400 = 60
$$

**Svar:** 400 g kostar 60 kr.

**d)** Här är $y = 45$ känt. Vi sätter in det i formeln $y = 0{,}15x$ och får en ekvation:

$$
45 = 0{,}15x
$$

Vi dividerar båda led med 0,15:

$$
\dfrac{45}{\mathbf{0{,}15}} = \dfrac{0{,}15x}{\mathbf{0{,}15}}
$$

$$
300 = x
$$

Kontroll: $0{,}15 \cdot 300 = 45$

**Svar:** Man får 300 g.
:::
:::

::: variant barn
**Fritids ska åka till simhallen. Entrén för 8 barn kostar 360 kr. Kostnaden $y$ kr är proportionell mot antalet barn $x$.<br>a) Bestäm proportionalitets&shy;konstanten $k$ och förklara vad den betyder.<br>b) Skriv en formel för $y$.<br>c) Vad kostar entrén för 22 barn?<br>d) Hur många barn kan bada för 675 kr?**

::: handskrift
typ: ma1a-prop
variant: barn
:::

::: textlosning
**a)** Vi delar $y$ med $x$, alltså kostnaden med antalet barn:

$$
k = \dfrac{360}{8} = 45
$$

**Svar:** $k = 45\ \mathrm{kr/barn}$. Entrén kostar 45 kr per barn.

**b)** En proportionalitet skrivs $y = k \cdot x$, och $k = 45$.

**Svar:** $y = 45x$

**c)** Här är $x = 22$ känt. Vi sätter in det i formeln $y = 45x$:

$$
y = 45 \cdot 22 = 990
$$

**Svar:** Entrén kostar 990 kr.

**d)** Här är $y = 675$ känt. Vi sätter in det i formeln $y = 45x$ och får en ekvation:

$$
675 = 45x
$$

Vi dividerar båda led med 45:

$$
\dfrac{675}{\mathbf{45}} = \dfrac{45x}{\mathbf{45}}
$$

$$
15 = x
$$

Kontroll: $45 \cdot 15 = 675$

**Svar:** 15 barn kan bada.
:::
:::

::: variant bygg
**Till 12 m² kakel använder en plattsättare 30 kg fix. Mängden fix $y$ kg är proportionell mot ytan $x$ m².<br>a) Bestäm proportionalitets&shy;konstanten $k$ och förklara vad den betyder.<br>b) Skriv en formel för $y$.<br>c) Hur mycket fix går det åt till 18 m²?<br>d) Hur stor yta räcker 75 kg fix till?**

::: handskrift
typ: ma1a-prop
variant: bygg
:::

::: textlosning
**a)** Vi delar $y$ med $x$, alltså mängden fix med ytan:

$$
k = \dfrac{30}{12} = 2{,}5
$$

**Svar:** $k = 2{,}5\ \mathrm{kg/m}^2$. Det går åt 2,5 kg fix per kvadratmeter.

**b)** En proportionalitet skrivs $y = k \cdot x$, och $k = 2{,}5$.

**Svar:** $y = 2{,}5x$

**c)** Här är $x = 18$ känt. Vi sätter in det i formeln $y = 2{,}5x$:

$$
y = 2{,}5 \cdot 18 = 45
$$

**Svar:** Det går åt 45 kg fix.

**d)** Här är $y = 75$ känt. Vi sätter in det i formeln $y = 2{,}5x$ och får en ekvation:

$$
75 = 2{,}5x
$$

Vi dividerar båda led med 2,5:

$$
\dfrac{75}{\mathbf{2{,}5}} = \dfrac{2{,}5x}{\mathbf{2{,}5}}
$$

$$
30 = x
$$

Kontroll: $2{,}5 \cdot 30 = 75$

**Svar:** Fixet räcker till 30 m².
:::
:::

::: variant el
**En byggfläkt som värmer en lokal använder 7,5 kWh på 2,5 timmar. Energin $y$ kWh är proportionell mot tiden $x$ timmar.<br>a) Bestäm proportionalitets&shy;konstanten $k$ och förklara vad den betyder.<br>b) Skriv en formel för $y$.<br>c) Hur mycket energi använder fläkten på 8 timmar?<br>d) Hur länge kan fläkten gå på 18 kWh?**

::: handskrift
typ: ma1a-prop
variant: el
:::

::: textlosning
**a)** Vi delar $y$ med $x$, alltså energin med tiden:

$$
k = \dfrac{7{,}5}{2{,}5} = 3
$$

**Svar:** $k = 3\ \mathrm{kWh/h}$. Fläkten använder 3 kWh per timme.

**b)** En proportionalitet skrivs $y = k \cdot x$, och $k = 3$.

**Svar:** $y = 3x$

**c)** Här är $x = 8$ känt. Vi sätter in det i formeln $y = 3x$:

$$
y = 3 \cdot 8 = 24
$$

**Svar:** Fläkten använder 24 kWh.

**d)** Här är $y = 18$ känt. Vi sätter in det i formeln $y = 3x$ och får en ekvation:

$$
18 = 3x
$$

Vi dividerar båda led med 3:

$$
\dfrac{18}{\mathbf{3}} = \dfrac{3x}{\mathbf{3}}
$$

$$
6 = x
$$

Kontroll: $3 \cdot 6 = 18$

**Svar:** Fläkten kan gå i 6 timmar.
:::
:::

::: variant fordon
**En lastbil drar 105 liter diesel på 300 km. Mängden diesel $y$ liter är proportionell mot sträckan $x$ km.<br>a) Bestäm proportionalitets&shy;konstanten $k$ och förklara vad den betyder.<br>b) Skriv en formel för $y$.<br>c) Hur mycket diesel går det åt till 840 km?<br>d) Hur långt kan lastbilen köra på 175 liter?**

::: handskrift
typ: ma1a-prop
variant: fordon
:::

::: textlosning
**a)** Vi delar $y$ med $x$, alltså mängden diesel med sträckan:

$$
k = \dfrac{105}{300} = 0{,}35
$$

**Svar:** $k = 0{,}35\ \mathrm{l/km}$. Lastbilen drar 0,35 liter per kilometer.

**b)** En proportionalitet skrivs $y = k \cdot x$, och $k = 0{,}35$.

**Svar:** $y = 0{,}35x$

**c)** Här är $x = 840$ känt. Vi sätter in det i formeln $y = 0{,}35x$:

$$
y = 0{,}35 \cdot 840 = 294
$$

**Svar:** Det går åt 294 liter.

**d)** Här är $y = 175$ känt. Vi sätter in det i formeln $y = 0{,}35x$ och får en ekvation:

$$
175 = 0{,}35x
$$

Vi dividerar båda led med 0,35:

$$
\dfrac{175}{\mathbf{0{,}35}} = \dfrac{0{,}35x}{\mathbf{0{,}35}}
$$

$$
500 = x
$$

Kontroll: $0{,}35 \cdot 500 = 175$

**Svar:** Lastbilen kan köra 500 km.
:::
:::

::: variant frisor
**En kund vill spara ut håret. På 5 månader har det vuxit 6 cm. Hur mycket håret växer, $y$ cm, är proportionellt mot tiden $x$ månader.<br>a) Bestäm proportionalitets&shy;konstanten $k$ och förklara vad den betyder.<br>b) Skriv en formel för $y$.<br>c) Hur mycket växer håret på 8 månader?<br>d) Hur lång tid tar det för håret att växa 18 cm?**

::: handskrift
typ: ma1a-prop
variant: frisor
:::

::: textlosning
**a)** Vi delar $y$ med $x$, alltså antalet centimeter med antalet månader:

$$
k = \dfrac{6}{5} = 1{,}2
$$

**Svar:** $k = 1{,}2\ \mathrm{cm/månad}$. Håret växer 1,2 cm per månad.

**b)** En proportionalitet skrivs $y = k \cdot x$, och $k = 1{,}2$.

**Svar:** $y = 1{,}2x$

**c)** Här är $x = 8$ känt. Vi sätter in det i formeln $y = 1{,}2x$:

$$
y = 1{,}2 \cdot 8 = 9{,}6
$$

**Svar:** Håret växer 9,6 cm.

**d)** Här är $y = 18$ känt. Vi sätter in det i formeln $y = 1{,}2x$ och får en ekvation:

$$
18 = 1{,}2x
$$

Vi dividerar båda led med 1,2:

$$
\dfrac{18}{\mathbf{1{,}2}} = \dfrac{1{,}2x}{\mathbf{1{,}2}}
$$

$$
15 = x
$$

Kontroll: $1{,}2 \cdot 15 = 18$

**Svar:** Det tar 15 månader.
:::
:::

::: variant handel
**I ostdisken kostar en bit lagrad ost på 0,4 kg 76 kr. Priset $y$ kr är proportionellt mot vikten $x$ kg.<br>a) Bestäm proportionalitets&shy;konstanten $k$ och förklara vad den betyder.<br>b) Skriv en formel för $y$.<br>c) Vad kostar en bit på 1,3 kg?<br>d) Hur mycket väger en bit som kostar 57 kr?**

::: handskrift
typ: ma1a-prop
variant: handel
:::

::: textlosning
**a)** Vi delar $y$ med $x$, alltså priset med vikten:

$$
k = \dfrac{76}{0{,}4} = 190
$$

**Svar:** $k = 190\ \mathrm{kr/kg}$. Osten kostar 190 kr per kilogram.

**b)** En proportionalitet skrivs $y = k \cdot x$, och $k = 190$.

**Svar:** $y = 190x$

**c)** Här är $x = 1{,}3$ känt. Vi sätter in det i formeln $y = 190x$:

$$
y = 190 \cdot 1{,}3 = 247
$$

**Svar:** Biten kostar 247 kr.

**d)** Här är $y = 57$ känt. Vi sätter in det i formeln $y = 190x$ och får en ekvation:

$$
57 = 190x
$$

Vi dividerar båda led med 190:

$$
\dfrac{57}{\mathbf{190}} = \dfrac{190x}{\mathbf{190}}
$$

$$
0{,}3 = x
$$

Kontroll: $190 \cdot 0{,}3 = 57$

**Svar:** Biten väger 0,3 kg.
:::
:::

::: variant hotell
**En hotellgäst växlar till sig 150 euro och betalar 1 710 kr. Priset $y$ kr är proportionellt mot antalet euro $x$.<br>a) Bestäm proportionalitets&shy;konstanten $k$ och förklara vad den betyder.<br>b) Skriv en formel för $y$.<br>c) Vad kostar 400 euro?<br>d) Hur många euro får man för 2 280 kr?**

::: handskrift
typ: ma1a-prop
variant: hotell
:::

::: textlosning
**a)** Vi delar $y$ med $x$, alltså priset med antalet euro:

$$
k = \dfrac{1\,710}{150} = 11{,}4
$$

**Svar:** $k = 11{,}4\ \mathrm{kr/euro}$. En euro kostar 11,40 kr.

**b)** En proportionalitet skrivs $y = k \cdot x$, och $k = 11{,}4$.

**Svar:** $y = 11{,}4x$

**c)** Här är $x = 400$ känt. Vi sätter in det i formeln $y = 11{,}4x$:

$$
y = 11{,}4 \cdot 400 = 4\,560
$$

**Svar:** 400 euro kostar 4 560 kr.

**d)** Här är $y = 2\,280$ känt. Vi sätter in det i formeln $y = 11{,}4x$ och får en ekvation:

$$
2\,280 = 11{,}4x
$$

Vi dividerar båda led med 11,4:

$$
\dfrac{2\,280}{\mathbf{11{,}4}} = \dfrac{11{,}4x}{\mathbf{11{,}4}}
$$

$$
200 = x
$$

Kontroll: $11{,}4 \cdot 200 = 2\,280$

**Svar:** Man får 200 euro.
:::
:::

::: variant industri
**En maskin tillverkar 330 detaljer på 2,5 timmar. Antalet detaljer $y$ är proportionellt mot tiden $x$ timmar.<br>a) Bestäm proportionalitets&shy;konstanten $k$ och förklara vad den betyder.<br>b) Skriv en formel för $y$.<br>c) Hur många detaljer blir det på 7,5 timmar?<br>d) Hur lång tid tar det att tillverka 528 detaljer?**

::: handskrift
typ: ma1a-prop
variant: industri
:::

::: textlosning
**a)** Vi delar $y$ med $x$, alltså antalet detaljer med tiden:

$$
k = \dfrac{330}{2{,}5} = 132
$$

**Svar:** $k = 132\ \mathrm{st/h}$. Maskinen tillverkar 132 detaljer per timme.

**b)** En proportionalitet skrivs $y = k \cdot x$, och $k = 132$.

**Svar:** $y = 132x$

**c)** Här är $x = 7{,}5$ känt. Vi sätter in det i formeln $y = 132x$:

$$
y = 132 \cdot 7{,}5 = 990
$$

**Svar:** Det blir 990 detaljer.

**d)** Här är $y = 528$ känt. Vi sätter in det i formeln $y = 132x$ och får en ekvation:

$$
528 = 132x
$$

Vi dividerar båda led med 132:

$$
\dfrac{528}{\mathbf{132}} = \dfrac{132x}{\mathbf{132}}
$$

$$
4 = x
$$

Kontroll: $132 \cdot 4 = 528$

**Svar:** Det tar 4 timmar.
:::
:::

::: variant natur
**En lantbrukare använder 540 kg utsäde till 3 hektar höstvete. Mängden utsäde $y$ kg är proportionell mot arean $x$ hektar.<br>a) Bestäm proportionalitets&shy;konstanten $k$ och förklara vad den betyder.<br>b) Skriv en formel för $y$.<br>c) Hur mycket utsäde går det åt till 8,5 hektar?<br>d) Hur många hektar räcker 1 260 kg utsäde till?**

::: handskrift
typ: ma1a-prop
variant: natur
:::

::: textlosning
**a)** Vi delar $y$ med $x$, alltså mängden utsäde med arean:

$$
k = \dfrac{540}{3} = 180
$$

**Svar:** $k = 180\ \mathrm{kg/ha}$. Det går åt 180 kg utsäde per hektar.

**b)** En proportionalitet skrivs $y = k \cdot x$, och $k = 180$.

**Svar:** $y = 180x$

**c)** Här är $x = 8{,}5$ känt. Vi sätter in det i formeln $y = 180x$:

$$
y = 180 \cdot 8{,}5 = 1\,530
$$

**Svar:** Det går åt 1 530 kg utsäde.

**d)** Här är $y = 1\,260$ känt. Vi sätter in det i formeln $y = 180x$ och får en ekvation:

$$
1\,260 = 180x
$$

Vi dividerar båda led med 180:

$$
\dfrac{1\,260}{\mathbf{180}} = \dfrac{180x}{\mathbf{180}}
$$

$$
7 = x
$$

Kontroll: $180 \cdot 7 = 1\,260$

**Svar:** Utsädet räcker till 7 hektar.
:::
:::

::: variant restaurang
**Till 12 portioner potatisgratäng går det åt 2,4 kg potatis. Mängden potatis $y$ kg är proportionell mot antalet portioner $x$.<br>a) Bestäm proportionalitets&shy;konstanten $k$ och förklara vad den betyder.<br>b) Skriv en formel för $y$.<br>c) Hur mycket potatis går det åt till 70 portioner?<br>d) Hur många portioner räcker 9 kg potatis till?**

::: handskrift
typ: ma1a-prop
variant: restaurang
:::

::: textlosning
**a)** Vi delar $y$ med $x$, alltså mängden potatis med antalet portioner:

$$
k = \dfrac{2{,}4}{12} = 0{,}2
$$

**Svar:** $k = 0{,}2\ \mathrm{kg/portion}$. Det går åt 0,2 kg potatis per portion.

**b)** En proportionalitet skrivs $y = k \cdot x$, och $k = 0{,}2$.

**Svar:** $y = 0{,}2x$

**c)** Här är $x = 70$ känt. Vi sätter in det i formeln $y = 0{,}2x$:

$$
y = 0{,}2 \cdot 70 = 14
$$

**Svar:** Det går åt 14 kg potatis.

**d)** Här är $y = 9$ känt. Vi sätter in det i formeln $y = 0{,}2x$ och får en ekvation:

$$
9 = 0{,}2x
$$

Vi dividerar båda led med 0,2:

$$
\dfrac{9}{\mathbf{0{,}2}} = \dfrac{0{,}2x}{\mathbf{0{,}2}}
$$

$$
45 = x
$$

Kontroll: $0{,}2 \cdot 45 = 9$

**Svar:** Potatisen räcker till 45 portioner.
:::
:::

::: variant vvs
**En kran ger 30 liter vatten på 2,5 minuter. Vattenmängden $y$ liter är proportionell mot tiden $x$ minuter.<br>a) Bestäm proportionalitets&shy;konstanten $k$ och förklara vad den betyder.<br>b) Skriv en formel för $y$.<br>c) Hur mycket vatten ger kranen på 8 minuter?<br>d) Hur lång tid tar det att fylla en balja med 150 liter?**

::: handskrift
typ: ma1a-prop
variant: vvs
:::

::: textlosning
**a)** Vi delar $y$ med $x$, alltså vattenmängden med tiden:

$$
k = \dfrac{30}{2{,}5} = 12
$$

**Svar:** $k = 12\ \mathrm{l/min}$. Kranen ger 12 liter vatten per minut.

**b)** En proportionalitet skrivs $y = k \cdot x$, och $k = 12$.

**Svar:** $y = 12x$

**c)** Här är $x = 8$ känt. Vi sätter in det i formeln $y = 12x$:

$$
y = 12 \cdot 8 = 96
$$

**Svar:** Kranen ger 96 liter.

**d)** Här är $y = 150$ känt. Vi sätter in det i formeln $y = 12x$ och får en ekvation:

$$
150 = 12x
$$

Vi dividerar båda led med 12:

$$
\dfrac{150}{\mathbf{12}} = \dfrac{12x}{\mathbf{12}}
$$

$$
12{,}5 = x
$$

Kontroll: $12 \cdot 12{,}5 = 150$

**Svar:** Det tar 12,5 minuter.
:::
:::

::: variant vard
**Ett barn som väger 12 kg ska få 180 mg av ett febernedsättande läkemedel. Dosen $y$ mg är proportionell mot barnets vikt $x$ kg.<br>a) Bestäm proportionalitets&shy;konstanten $k$ och förklara vad den betyder.<br>b) Skriv en formel för $y$.<br>c) Vilken dos ska ett barn på 18 kg ha?<br>d) Hur mycket väger ett barn som ska ha 225 mg?**

::: handskrift
typ: ma1a-prop
variant: vard
:::

::: textlosning
**a)** Vi delar $y$ med $x$, alltså dosen med vikten:

$$
k = \dfrac{180}{12} = 15
$$

**Svar:** $k = 15\ \mathrm{mg/kg}$. Barnet ska få 15 mg för varje kilogram det väger.

**b)** En proportionalitet skrivs $y = k \cdot x$, och $k = 15$.

**Svar:** $y = 15x$

**c)** Här är $x = 18$ känt. Vi sätter in det i formeln $y = 15x$:

$$
y = 15 \cdot 18 = 270
$$

**Svar:** Dosen är 270 mg.

**d)** Här är $y = 225$ känt. Vi sätter in det i formeln $y = 15x$ och får en ekvation:

$$
225 = 15x
$$

Vi dividerar båda led med 15:

$$
\dfrac{225}{\mathbf{15}} = \dfrac{15x}{\mathbf{15}}
$$

$$
15 = x
$$

Kontroll: $15 \cdot 15 = 225$

**Svar:** Barnet väger 15 kg.
:::
:::
:::

## Grafen till en proportionalitet

När $x = 0$ blir $y = k \cdot 0 = 0$. Grafen går därför alltid genom origo. Varje
gång $x$ ökar med 1 ökar $y$ lika mycket, nämligen med $k$. Därför är grafen en
rät linje.

Figuren visar grafen till $y = 2x$. Trappsteget går 1 steg åt höger och 2 steg
uppåt, eftersom $k = 2$.

::: figur
<svg viewBox="-24 -289 180 313" width="252" height="438" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="Grafen till y lika med 2 x, en rät linje genom origo. Ett trappsteg från punkten 2, 4 går 1 steg åt höger och 2 steg uppåt till punkten 3, 6."><line x1="0" y1="0" x2="0" y2="-260" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="26" y1="0" x2="26" y2="-260" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="52" y1="0" x2="52" y2="-260" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="78" y1="0" x2="78" y2="-260" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="104" y1="0" x2="104" y2="-260" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="130" y1="0" x2="130" y2="-260" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="0" y1="0" x2="130" y2="0" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="0" y1="-26" x2="130" y2="-26" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="0" y1="-52" x2="130" y2="-52" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="0" y1="-78" x2="130" y2="-78" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="0" y1="-104" x2="130" y2="-104" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="0" y1="-130" x2="130" y2="-130" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="0" y1="-156" x2="130" y2="-156" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="0" y1="-182" x2="130" y2="-182" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="0" y1="-208" x2="130" y2="-208" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="0" y1="-234" x2="130" y2="-234" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="0" y1="-260" x2="130" y2="-260" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="0" y1="0" x2="144" y2="0" stroke="#1f2530" stroke-width="1.6"/><polygon points="152,0 142,-4.5 142,4.5" fill="#1f2530"/><line x1="0" y1="0" x2="0" y2="-274" stroke="#1f2530" stroke-width="1.6"/><polygon points="0,-282 -4.5,-272 4.5,-272" fill="#1f2530"/><text x="26" y="17" font-size="13.5" text-anchor="middle" fill="#1f2530">1</text><text x="52" y="17" font-size="13.5" text-anchor="middle" fill="#1f2530">2</text><text x="78" y="17" font-size="13.5" text-anchor="middle" fill="#1f2530">3</text><text x="104" y="17" font-size="13.5" text-anchor="middle" fill="#1f2530">4</text><text x="130" y="17" font-size="13.5" text-anchor="middle" fill="#1f2530">5</text><text x="-6" y="-47.2" font-size="13.5" text-anchor="end" fill="#1f2530">2</text><text x="-6" y="-99.2" font-size="13.5" text-anchor="end" fill="#1f2530">4</text><text x="-6" y="-151.2" font-size="13.5" text-anchor="end" fill="#1f2530">6</text><text x="-6" y="-203.2" font-size="13.5" text-anchor="end" fill="#1f2530">8</text><text x="-6" y="-255.2" font-size="13.5" text-anchor="end" fill="#1f2530">10</text><text x="152" y="-9" font-size="15" text-anchor="end" fill="#1f2530" font-style="italic">x</text><text x="9" y="-274" font-size="15" text-anchor="start" fill="#1f2530" font-style="italic">y</text><line x1="0" y1="0" x2="130" y2="-260" stroke="#2563c9" stroke-width="2.4"/><path d="M52 -104 H78 V-156" fill="none" stroke="#b8480f" stroke-width="2" stroke-dasharray="5 3"/><text x="65" y="-88" font-size="14" text-anchor="middle" fill="#b8480f" font-weight="600">1</text><text x="85" y="-125" font-size="14" text-anchor="start" fill="#b8480f" font-weight="600">2</text><circle cx="0" cy="0" r="4" fill="#2563c9"/><circle cx="52" cy="-104" r="4" fill="#2563c9"/><circle cx="78" cy="-156" r="4" fill="#2563c9"/></svg>
:::

::: formel "Grafen till $y = kx$"
- Grafen är en **rät linje genom origo**.
- Ju större $k$ är, desto brantare är linjen.
- Så bestämmer man $k$: läs av en punkt på linjen. Dela sedan $y$ med $x$.
:::

Dra i reglaget och se hur linjen blir brantare när $k$ blir större. Den går hela
tiden genom origo.

::: graf
titel: y = kx
uttryck: k*x
ekvation: y = {k}x
k: 2, 0, 6, 0.5
x: -1, 8
y: -1, 12
:::

::: exempel "Exempel 3 — Läs av grafen (Mellan)"
hjälpmedel: utan
**Grafen visar priset $y$ kr för $x$ kg äpplen.<br>a) Hur ser man i grafen att priset är proportionellt mot vikten?<br>b) Bestäm $k$ och skriv en formel för $y$.<br>c) Vad kostar 12 kg äpplen?**

::: figur
<svg viewBox="-31 -181 209 205" width="314" height="308" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="Priset y kronor mot vikten x kilogram. Grafen är en rät linje från origo genom punkten 4, 100 till punkten 8, 200."><line x1="0" y1="0" x2="0" y2="-152" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="19" y1="0" x2="19" y2="-152" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="38" y1="0" x2="38" y2="-152" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="57" y1="0" x2="57" y2="-152" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="76" y1="0" x2="76" y2="-152" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="95" y1="0" x2="95" y2="-152" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="114" y1="0" x2="114" y2="-152" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="133" y1="0" x2="133" y2="-152" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="152" y1="0" x2="152" y2="-152" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="0" y1="0" x2="152" y2="0" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="0" y1="-19" x2="152" y2="-19" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="0" y1="-38" x2="152" y2="-38" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="0" y1="-57" x2="152" y2="-57" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="0" y1="-76" x2="152" y2="-76" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="0" y1="-95" x2="152" y2="-95" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="0" y1="-114" x2="152" y2="-114" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="0" y1="-133" x2="152" y2="-133" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="0" y1="-152" x2="152" y2="-152" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="0" y1="0" x2="166" y2="0" stroke="#1f2530" stroke-width="1.6"/><polygon points="174,0 164,-4.5 164,4.5" fill="#1f2530"/><line x1="0" y1="0" x2="0" y2="-166" stroke="#1f2530" stroke-width="1.6"/><polygon points="0,-174 -4.5,-164 4.5,-164" fill="#1f2530"/><text x="19" y="17" font-size="13.5" text-anchor="middle" fill="#1f2530">1</text><text x="38" y="17" font-size="13.5" text-anchor="middle" fill="#1f2530">2</text><text x="57" y="17" font-size="13.5" text-anchor="middle" fill="#1f2530">3</text><text x="76" y="17" font-size="13.5" text-anchor="middle" fill="#1f2530">4</text><text x="95" y="17" font-size="13.5" text-anchor="middle" fill="#1f2530">5</text><text x="114" y="17" font-size="13.5" text-anchor="middle" fill="#1f2530">6</text><text x="133" y="17" font-size="13.5" text-anchor="middle" fill="#1f2530">7</text><text x="-6" y="-33.2" font-size="13.5" text-anchor="end" fill="#1f2530">50</text><text x="-6" y="-71.2" font-size="13.5" text-anchor="end" fill="#1f2530">100</text><text x="-6" y="-109.2" font-size="13.5" text-anchor="end" fill="#1f2530">150</text><text x="-6" y="-147.2" font-size="13.5" text-anchor="end" fill="#1f2530">200</text><text x="174" y="-9" font-size="15" text-anchor="end" fill="#1f2530" font-style="italic">x</text><text x="174" y="17" font-size="13.5" text-anchor="end" fill="#1f2530">kg</text><text x="9" y="-166" font-size="15" text-anchor="start" fill="#1f2530" font-style="italic">y</text><text x="-9" y="-166" font-size="13.5" text-anchor="end" fill="#1f2530">kr</text><line x1="0" y1="0" x2="152" y2="-152" stroke="#2563c9" stroke-width="2.4"/></svg>
:::

::: handskrift
typ: ma1a-propgraf
:::

::: textlosning
**a)** Vi tittar på två saker: om grafen är en rät linje och om den går genom origo. Båda stämmer.

**Svar:** Grafen är en rät linje genom origo.

**b)** Vi letar efter en punkt där linjen går genom ett hörn i rutnätet, för då går den att läsa av exakt. En sådan punkt är $(4, 100)$. Vi delar $y$ med $x$:

$$
k = \dfrac{100}{4} = 25
$$

Äpplena kostar 25 kr per kilogram.

**Svar:** $k = 25\ \mathrm{kr/kg}$ och $y = 25x$

**c)** Grafen slutar vid 8 kg, så priset för 12 kg går inte att läsa av. Vi sätter in $x = 12$ i formeln $y = 25x$:

$$
y = 25 \cdot 12 = 300
$$

**Svar:** 12 kg äpplen kostar 300 kr.
:::
:::

::: sammanfattning "Sammanfattning"
::: sampunkt "Proportionalitet"
- $y$ är proportionell mot $x$ när $y = k \cdot x$.
- $k$ är **proportionalitets&shy;konstanten**.
- Dubbelt så stort $x$ ger dubbelt så stort $y$.
- En fast avgift gör att det inte är proportionellt.
:::

::: sampunkt "Är det proportionellt?"
- Dela $y$ med $x$ i varje kolumn i tabellen.
- Samma tal varje gång: ja, och talet är $k$.
- Ett enda annorlunda tal: nej.
:::

::: sampunkt "Räkna med formeln"
- 4 burkar kostar 240 kr: $k = \dfrac{240}{4} = 60$ och $y = 60x$
- $x$ är känt: $y = 60 \cdot 7 = 420$
- $y$ är känt: $900 = 60x$ ger $x = \dfrac{900}{60} = 15$
:::

::: sampunkt "Grafen"
- En rät linje genom origo.
- Större $k$ ger brantare linje.
- Läs av en punkt i ett hörn i rutnätet. $(4, 100)$ ger $k = \dfrac{100}{4} = 25$.
:::
:::
