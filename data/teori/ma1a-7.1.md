---
id: ma1a-7.1
title: Omkrets och area
course: Matematik nivå 1a
chapter: Geometri
chapterNumber: 7
section: '7.1'
---

# Omkrets och area

Ett rum ska få nytt golv och nya golvlister. Hur många meter list behövs, och
hur mycket golv ska köpas? Listen följer kanten runt rummet. Golvet täcker
hela ytan.

- **Omkretsen** är sträckan runt hela figuren. Den mäts i till exempel meter
  eller centimeter.
- **Arean** är hur stor yta figuren täcker. Den mäts i till exempel
  kvadratmeter, $\mathrm{m}^2$, eller kvadratcentimeter, $\mathrm{cm}^2$.

## Rektangel

Rektangeln i figuren är 4 cm lång och 3 cm hög. Den är delad i rutor med sidan
1 cm. Varje ruta är 1 kvadratcentimeter.

::: figur
<svg viewBox="-50 -6 264 194" width="295" height="217" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, sans-serif" role="img" aria-label="En rektangel som är 4 cm lång och 3 cm hög. Den är indelad i 3 rader med 4 rutor. Varje ruta är 1 cm². Kanten runt rektangeln är röd.">
<rect x="0" y="0" width="208" height="156" fill="#e9f0dc"/>
<line x1="52" y1="0" x2="52" y2="156" stroke="#8fa07a" stroke-width="1.2"/>
<line x1="104" y1="0" x2="104" y2="156" stroke="#8fa07a" stroke-width="1.2"/>
<line x1="156" y1="0" x2="156" y2="156" stroke="#8fa07a" stroke-width="1.2"/>
<line x1="0" y1="52" x2="208" y2="52" stroke="#8fa07a" stroke-width="1.2"/>
<line x1="0" y1="104" x2="208" y2="104" stroke="#8fa07a" stroke-width="1.2"/>
<rect x="0" y="0" width="208" height="156" fill="none" stroke="#b3261e" stroke-width="4"/>
<text x="26" y="32" font-size="15" text-anchor="middle" fill="#1d2733">1 cm²</text>
<text x="104" y="180" font-size="17" text-anchor="middle" fill="#1d2733">4 cm</text>
<text x="-9" y="84" font-size="17" text-anchor="end" fill="#1d2733">3 cm</text>
</svg>
Omkretsen är längden av den röda kanten. Arean är antalet rutor.
:::

- **Omkretsen** är alla sidor tillsammans: $4 + 3 + 4 + 3 = 14$, alltså 14 cm.
- **Arean** är 3 rader med 4 rutor: $4 \cdot 3 = 12$, alltså $12\ \mathrm{cm}^2$.

Vi slipper alltså räkna rutor. Arean av en rektangel är basen gånger höjden.
Alla mått måste stå i samma enhet innan de multipliceras.

## Triangel

I figuren är en rektangel ritad runt triangeln, med samma bas och samma höjd.
Höjden delar rektangeln i två delar. Triangeln täcker precis hälften av varje
del, så den täcker hälften av hela rektangeln. Därför delar vi med 2.

::: figur
<svg viewBox="-6 -6 232 160" width="259" height="179" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, sans-serif" role="img" aria-label="En triangel ritad inuti en rektangel med samma bas b och samma höjd h. Höjden är streckad från toppen vinkelrätt ned mot basen och delar rektangeln i två delar.">
<polygon points="0,0 220,0 220,120 0,120" fill="#f7f3ea" stroke="#2b3a4a" stroke-width="2" stroke-linejoin="round"/>
<polygon points="0,120 220,120 140,0" fill="#e9f0dc" stroke="#2b3a4a" stroke-width="2" stroke-linejoin="round"/>
<line x1="140" y1="0" x2="140" y2="120" stroke="#2b3a4a" stroke-width="1.6" stroke-dasharray="5 4"/>
<polyline points="149,120 149,111 140,111" fill="none" stroke="#2b3a4a" stroke-width="1.2"/>
<text x="110" y="144" font-size="17" text-anchor="middle" fill="#1d2733">basen <tspan font-style="italic">b</tspan></text>
<text x="148" y="98" font-size="17" text-anchor="middle" fill="#1d2733"><tspan font-style="italic">h</tspan></text>
</svg>
Triangeln är hälften av rektangeln.
:::

Höjden $h$ mäts **vinkelrätt** mot basen, alltså rakt upp från basen till
toppen. Mät inte längs en sned sida.

::: formel "Area av rektangel och triangel"
$$ A_{\text{rektangel}} = b \cdot h \qquad A_{\text{triangel}} = \dfrac{b \cdot h}{2} $$

- $A$ = area
- $b$ = bas
- $h$ = höjd
:::

::: exempel "Exempel 1 — Rektangel och triangel (Grund)"
hjälpmedel: utan
**Figuren visar en rektangel och en triangel.<br>a) Beräkna rektangelns omkrets.<br>b) Beräkna rektangelns area.<br>c) Beräkna triangelns area.**

::: figur
<svg viewBox="-54 -5 236 310" width="264" height="346" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, sans-serif" role="img" aria-label="En rektangel med sidorna 8 cm och 5 cm, och under den en triangel med basen 8 cm och höjden 5 cm. Höjden är streckad från toppen rakt ned mot basen.">
<polygon points="0,0 176,0 176,110 0,110" fill="#e9f0dc" stroke="#2b3a4a" stroke-width="2" stroke-linejoin="round"/>
<text x="88" y="133" font-size="17" text-anchor="middle" fill="#1d2733">8 cm</text>
<text x="-9" y="61" font-size="17" text-anchor="end" fill="#1d2733">5 cm</text>
<polygon points="0,275 176,275 60,165" fill="#e9f0dc" stroke="#2b3a4a" stroke-width="2" stroke-linejoin="round"/>
<line x1="60" y1="165" x2="60" y2="275" stroke="#2b3a4a" stroke-width="1.6" stroke-dasharray="5 4"/>
<polyline points="69,275 69,266 60,266" fill="none" stroke="#2b3a4a" stroke-width="1.2"/>
<text x="88" y="298" font-size="17" text-anchor="middle" fill="#1d2733">8 cm</text>
<text x="67" y="247" font-size="17" text-anchor="start" fill="#1d2733">5 cm</text>
</svg>
:::

::: handskrift
typ: ma1a-rekttri
:::

::: textlosning
**a)** Omkretsen är alla fyra sidorna tillsammans:

$$ 8 + 5 + 8 + 5 = 26 $$

**Svar:** 26 cm

**b)** Arean är basen gånger höjden:

$$ A = 8 \cdot 5 = 40 $$

**Svar:** $40\ \mathrm{cm}^2$

**c)** Arean är basen gånger höjden delat med 2:

$$ A = \dfrac{8 \cdot 5}{2} = \dfrac{40}{2} = 20 $$

Triangeln har samma bas och höjd som rektangeln, så den ska vara hälften så stor. Det stämmer, 20 är hälften av 40.

**Svar:** $20\ \mathrm{cm}^2$
:::
:::

Ibland är arean känd, men en sida eller en höjd är okänd. Sätt då in det du vet i
formeln och lös ekvationen.

::: exempel "Exempel 2 — När arean är känd (Mellan)"
hjälpmedel: utan
**Figuren visar en rektangel och en triangel. Areorna står i figuren.<br>a) Hur hög är rektangeln?<br>b) Hur hög är triangeln?**

::: figur
<svg viewBox="-24 -5 224 260" width="250" height="291" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, sans-serif" role="img" aria-label="En rektangel med basen 9 cm och arean 45 cm², och under den en triangel med basen 12 cm och arean 36 cm². Höjden h är okänd i båda.">
<polygon points="0,0 144,0 144,80 0,80" fill="#e9f0dc" stroke="#2b3a4a" stroke-width="2" stroke-linejoin="round"/>
<text x="72" y="46" font-size="17" text-anchor="middle" fill="#1d2733">45 cm²</text>
<text x="72" y="103" font-size="17" text-anchor="middle" fill="#1d2733">9 cm</text>
<text x="-9" y="46" font-size="17" text-anchor="end" fill="#1d2733"><tspan font-style="italic">h</tspan></text>
<polygon points="0,226 192,226 130,130" fill="#e9f0dc" stroke="#2b3a4a" stroke-width="2" stroke-linejoin="round"/>
<line x1="130" y1="130" x2="130" y2="226" stroke="#2b3a4a" stroke-width="1.6" stroke-dasharray="5 4"/>
<polyline points="139,226 139,217 130,217" fill="none" stroke="#2b3a4a" stroke-width="1.2"/>
<text x="84" y="212" font-size="17" text-anchor="middle" fill="#1d2733">36 cm²</text>
<text x="96" y="249" font-size="17" text-anchor="middle" fill="#1d2733">12 cm</text>
<text x="138" y="200" font-size="17" text-anchor="start" fill="#1d2733"><tspan font-style="italic">h</tspan></text>
</svg>
:::

::: handskrift
typ: ma1a-kandarea
:::

::: textlosning
**a)** Basen gånger höjden är lika med arean:

$$ 9 \cdot h = 45 $$

Vi dividerar båda led med 9:

$$ \dfrac{9 \cdot h}{\mathbf{9}} = \dfrac{45}{\mathbf{9}} $$

$$ h = 5 $$

**Svar:** 5 cm

**b)** Basen gånger höjden delat med 2 är lika med arean:

$$ \dfrac{12 \cdot h}{2} = 36 $$

Vi multiplicerar båda led med 2:

$$ \dfrac{12 \cdot h}{2} \cdot \mathbf{2} = 36 \cdot \mathbf{2} $$

$$ 12 \cdot h = 72 $$

Vi dividerar båda led med 12:

$$ \dfrac{12 \cdot h}{\mathbf{12}} = \dfrac{72}{\mathbf{12}} $$

$$ h = 6 $$

**Svar:** 6 cm
:::
:::

## Sammansatta figurer

Ett rum eller en tomt är inte alltid en enda rektangel. Då finns det två sätt
att räkna ut arean:

- **Lägg ihop:** dela figuren i rektanglar och trianglar, räkna ut varje del
  för sig och addera.
- **Dra bort:** räkna ut en större figur och subtrahera den del som saknas.

::: figur
<svg viewBox="-6 -6 250 124" width="279" height="139" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, sans-serif" role="img" aria-label="Samma L-formade yta två gånger. Till vänster är den delad i två rektanglar, A₁ och A₂. Till höger är hörnet som saknas streckat, så att hela figuren blir en rektangel.">
<polygon points="0,85 102,85 102,34 59.5,34 59.5,0 0,0" fill="#e9f0dc" stroke="#2b3a4a" stroke-width="2" stroke-linejoin="round"/>
<line x1="0" y1="34" x2="59.5" y2="34" stroke="#1f5fa8" stroke-width="2.2" stroke-dasharray="5 4"/>
<text x="51" y="66" font-size="17" text-anchor="middle" fill="#1d2733"><tspan font-style="italic">A</tspan><tspan font-size="12.5" dy="4">1</tspan></text>
<text x="30" y="23" font-size="17" text-anchor="middle" fill="#1d2733"><tspan font-style="italic">A</tspan><tspan font-size="12.5" dy="4">2</tspan></text>
<text x="51" y="109" font-size="17" text-anchor="middle" fill="#1d2733">lägg ihop</text>
<rect x="195.5" y="0" width="42.5" height="34" fill="#f4d9cf"/>
<polygon points="136,85 238,85 238,34 195.5,34 195.5,0 136,0" fill="#e9f0dc" stroke="#2b3a4a" stroke-width="2" stroke-linejoin="round"/>
<polyline points="195.5,0 238,0 238,34" fill="none" stroke="#b3261e" stroke-width="2" stroke-dasharray="5 4"/>
<text x="187" y="109" font-size="17" text-anchor="middle" fill="#1d2733">dra bort</text>
</svg>
Två sätt att räkna ut samma area.
:::

::: exempel "Exempel 3 — En L-formad yta (Mellan)"
hjälpmedel: räknare
::: variant standard
**Amir ska bygga en L-formad altan med måtten i figuren. Trallen kostar 320 kr per $\mathrm{m}^2$.<br>a) Hur stor är arean?<br>b) Vad kostar trallen till hela altanen?**

::: figur
<svg viewBox="-41.5 -28 252.9 199.7" width="283" height="223" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, sans-serif" role="img" aria-label="En L-formad yta. Underkanten är 6 m och vänsterkanten 5 m. Överkanten är 3,5 m, och högerkanten upp till hacket är 3 m.">
<polygon points="0,141.7 170,141.7 170,56.7 99.2,56.7 99.2,0 0,0" fill="#e9f0dc" stroke="#2b3a4a" stroke-width="2" stroke-linejoin="round"/>
<text x="85" y="164.7" font-size="17" text-anchor="middle" fill="#1d2733">6 m</text>
<text x="-9" y="76.8" font-size="17" text-anchor="end" fill="#1d2733">5 m</text>
<text x="49.6" y="-10" font-size="17" text-anchor="middle" fill="#1d2733">3,5 m</text>
<text x="179" y="105.2" font-size="17" text-anchor="start" fill="#1d2733">3 m</text>
</svg>
:::

::: handskrift
typ: ma1a-lyta
variant: standard
:::

::: textlosning
**a)** Vi drar ett vågrätt streck och får två rektanglar. Den nedre är 6 m lång och 3 m hög. Den övre är 3,5 m lång. Höjden får vi genom att subtrahera, $5 - 3 = 2$, alltså 2 m.

$$ A_1 = 6 \cdot 3 = 18 $$

$$ A_2 = 3{,}5 \cdot 2 = 7 $$

$$ A = 18 + 7 = 25 $$

Kontroll: hela rektangeln är $6 \cdot 5 = 30$. Hörnet som saknas är $2{,}5 \cdot 2 = 5$. Vi drar bort det och får $30 - 5 = 25$.

**Svar:** $25\ \mathrm{m}^2$

**b)** Vi multiplicerar arean med priset per kvadratmeter:

$$ 25 \cdot 320 = 8\,000 $$

**Svar:** Trallen kostar 8 000 kr.
:::
:::

::: variant barn
**Förskolan ska lägga konstgräs på en L-formad del av gården med måtten i figuren. Konstgräset kostar 350 kr per $\mathrm{m}^2$.<br>a) Hur stor är arean?<br>b) Vad kostar konstgräset?**

::: figur
<svg viewBox="-41.5 -28 252.9 171.3" width="283" height="191" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, sans-serif" role="img" aria-label="En L-formad yta. Underkanten är 9 m och vänsterkanten 6 m. Överkanten är 4,5 m, och högerkanten upp till hacket är 4 m.">
<polygon points="0,113.3 170,113.3 170,37.8 85,37.8 85,0 0,0" fill="#e9f0dc" stroke="#2b3a4a" stroke-width="2" stroke-linejoin="round"/>
<text x="85" y="136.3" font-size="17" text-anchor="middle" fill="#1d2733">9 m</text>
<text x="-9" y="62.7" font-size="17" text-anchor="end" fill="#1d2733">6 m</text>
<text x="42.5" y="-10" font-size="17" text-anchor="middle" fill="#1d2733">4,5 m</text>
<text x="179" y="81.6" font-size="17" text-anchor="start" fill="#1d2733">4 m</text>
</svg>
:::

::: handskrift
typ: ma1a-lyta
variant: barn
:::

::: textlosning
**a)** Vi drar ett vågrätt streck och får två rektanglar. Den nedre är 9 m lång och 4 m hög. Den övre är 4,5 m lång. Höjden får vi genom att subtrahera, $6 - 4 = 2$, alltså 2 m.

$$ A_1 = 9 \cdot 4 = 36 $$

$$ A_2 = 4{,}5 \cdot 2 = 9 $$

$$ A = 36 + 9 = 45 $$

Kontroll: hela rektangeln är $9 \cdot 6 = 54$. Hörnet som saknas är $4{,}5 \cdot 2 = 9$. Vi drar bort det och får $54 - 9 = 45$.

**Svar:** $45\ \mathrm{m}^2$

**b)** Vi multiplicerar arean med priset per kvadratmeter:

$$ 45 \cdot 350 = 15\,750 $$

**Svar:** Konstgräset kostar 15 750 kr.
:::
:::

::: variant bygg
**Ett L-format rum ska få nytt laminatgolv. Måtten står i figuren. Laminatet kostar 249 kr per $\mathrm{m}^2$.<br>a) Hur stor är arean?<br>b) Vad kostar laminatet till hela rummet, om man bortser från spill?**

::: figur
<svg viewBox="-41.5 -28 252.9 179.4" width="283" height="201" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, sans-serif" role="img" aria-label="En L-formad yta. Underkanten är 7 m och vänsterkanten 5 m. Överkanten är 4,5 m, och högerkanten upp till hacket är 3 m.">
<polygon points="0,121.4 170,121.4 170,48.6 109.3,48.6 109.3,0 0,0" fill="#e9f0dc" stroke="#2b3a4a" stroke-width="2" stroke-linejoin="round"/>
<text x="85" y="144.4" font-size="17" text-anchor="middle" fill="#1d2733">7 m</text>
<text x="-9" y="66.7" font-size="17" text-anchor="end" fill="#1d2733">5 m</text>
<text x="54.6" y="-10" font-size="17" text-anchor="middle" fill="#1d2733">4,5 m</text>
<text x="179" y="91" font-size="17" text-anchor="start" fill="#1d2733">3 m</text>
</svg>
:::

::: handskrift
typ: ma1a-lyta
variant: bygg
:::

::: textlosning
**a)** Vi drar ett vågrätt streck och får två rektanglar. Den nedre är 7 m lång och 3 m hög. Den övre är 4,5 m lång. Höjden får vi genom att subtrahera, $5 - 3 = 2$, alltså 2 m.

$$ A_1 = 7 \cdot 3 = 21 $$

$$ A_2 = 4{,}5 \cdot 2 = 9 $$

$$ A = 21 + 9 = 30 $$

Kontroll: hela rektangeln är $7 \cdot 5 = 35$. Hörnet som saknas är $2{,}5 \cdot 2 = 5$. Vi drar bort det och får $35 - 5 = 30$.

**Svar:** $30\ \mathrm{m}^2$

**b)** Vi multiplicerar arean med priset per kvadratmeter:

$$ 30 \cdot 249 = 7\,470 $$

**Svar:** Laminatet kostar 7 470 kr.
:::
:::

::: variant el
**Leila ska lägga elektrisk golvvärme i ett L-format badrum med måtten i figuren. Golvvärmen ger effekten 100 W per $\mathrm{m}^2$.<br>a) Hur stor är arean?<br>b) Hur stor effekt ger golvvärmen i hela badrummet?**

::: figur
<svg viewBox="-41.5 -28 232.9 208" width="260" height="232" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, sans-serif" role="img" aria-label="En L-formad yta. Underkanten är 3 m och vänsterkanten 3 m. Överkanten är 1,5 m, och högerkanten upp till hacket är 2 m.">
<polygon points="0,150 150,150 150,50 75,50 75,0 0,0" fill="#e9f0dc" stroke="#2b3a4a" stroke-width="2" stroke-linejoin="round"/>
<text x="75" y="173" font-size="17" text-anchor="middle" fill="#1d2733">3 m</text>
<text x="-9" y="81" font-size="17" text-anchor="end" fill="#1d2733">3 m</text>
<text x="37.5" y="-10" font-size="17" text-anchor="middle" fill="#1d2733">1,5 m</text>
<text x="159" y="106" font-size="17" text-anchor="start" fill="#1d2733">2 m</text>
</svg>
:::

::: handskrift
typ: ma1a-lyta
variant: el
:::

::: textlosning
**a)** Vi drar ett vågrätt streck och får två rektanglar. Den nedre är 3 m lång och 2 m hög. Den övre är 1,5 m lång. Höjden får vi genom att subtrahera, $3 - 2 = 1$, alltså 1 m.

$$ A_1 = 3 \cdot 2 = 6 $$

$$ A_2 = 1{,}5 \cdot 1 = 1{,}5 $$

$$ A = 6 + 1{,}5 = 7{,}5 $$

Kontroll: hela rektangeln är $3 \cdot 3 = 9$. Hörnet som saknas är $1{,}5 \cdot 1 = 1{,}5$. Vi drar bort det och får $9 - 1{,}5 = 7{,}5$.

**Svar:** $7{,}5\ \mathrm{m}^2$

**b)** Vi multiplicerar arean med effekten per kvadratmeter:

$$ 7{,}5 \cdot 100 = 750 $$

**Svar:** Effekten är 750 W.
:::
:::

::: variant fordon
**Verkstadens L-formade golv ska målas två gånger med epoxifärg. Måtten står i figuren. Sammanlagt går det åt 0,4 liter färg per $\mathrm{m}^2$.<br>a) Hur stor är arean?<br>b) Hur mycket färg går åt?**

::: figur
<svg viewBox="-50.6 -28 255.7 208" width="286" height="232" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, sans-serif" role="img" aria-label="En L-formad yta. Underkanten är 12 m och vänsterkanten 11 m. Överkanten är 7,5 m, och högerkanten upp till hacket är 7 m.">
<polygon points="0,150 163.6,150 163.6,54.5 102.3,54.5 102.3,0 0,0" fill="#e9f0dc" stroke="#2b3a4a" stroke-width="2" stroke-linejoin="round"/>
<text x="81.8" y="173" font-size="17" text-anchor="middle" fill="#1d2733">12 m</text>
<text x="-9" y="81" font-size="17" text-anchor="end" fill="#1d2733">11 m</text>
<text x="51.1" y="-10" font-size="17" text-anchor="middle" fill="#1d2733">7,5 m</text>
<text x="172.6" y="108.3" font-size="17" text-anchor="start" fill="#1d2733">7 m</text>
</svg>
:::

::: handskrift
typ: ma1a-lyta
variant: fordon
:::

::: textlosning
**a)** Vi drar ett vågrätt streck och får två rektanglar. Den nedre är 12 m lång och 7 m hög. Den övre är 7,5 m lång. Höjden får vi genom att subtrahera, $11 - 7 = 4$, alltså 4 m.

$$ A_1 = 12 \cdot 7 = 84 $$

$$ A_2 = 7{,}5 \cdot 4 = 30 $$

$$ A = 84 + 30 = 114 $$

Kontroll: hela rektangeln är $12 \cdot 11 = 132$. Hörnet som saknas är $4{,}5 \cdot 4 = 18$. Vi drar bort det och får $132 - 18 = 114$.

**Svar:** $114\ \mathrm{m}^2$

**b)** Vi multiplicerar arean med mängden färg per kvadratmeter:

$$ 114 \cdot 0{,}4 = 45{,}6 $$

**Svar:** Det går åt 45,6 liter färg.
:::
:::

::: variant frisor
**Salongen ska få nytt vinylgolv. Lokalen är L-formad med måtten i figuren. Vinylgolvet kostar 280 kr per $\mathrm{m}^2$.<br>a) Hur stor är arean?<br>b) Vad kostar vinylgolvet?**

::: figur
<svg viewBox="-41.5 -28 252.9 164.3" width="283" height="184" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, sans-serif" role="img" aria-label="En L-formad yta. Underkanten är 8 m och vänsterkanten 5 m. Överkanten är 4,5 m, och högerkanten upp till hacket är 3 m.">
<polygon points="0,106.3 170,106.3 170,42.5 95.6,42.5 95.6,0 0,0" fill="#e9f0dc" stroke="#2b3a4a" stroke-width="2" stroke-linejoin="round"/>
<text x="85" y="129.3" font-size="17" text-anchor="middle" fill="#1d2733">8 m</text>
<text x="-9" y="59.1" font-size="17" text-anchor="end" fill="#1d2733">5 m</text>
<text x="47.8" y="-10" font-size="17" text-anchor="middle" fill="#1d2733">4,5 m</text>
<text x="179" y="80.4" font-size="17" text-anchor="start" fill="#1d2733">3 m</text>
</svg>
:::

::: handskrift
typ: ma1a-lyta
variant: frisor
:::

::: textlosning
**a)** Vi drar ett vågrätt streck och får två rektanglar. Den nedre är 8 m lång och 3 m hög. Den övre är 4,5 m lång. Höjden får vi genom att subtrahera, $5 - 3 = 2$, alltså 2 m.

$$ A_1 = 8 \cdot 3 = 24 $$

$$ A_2 = 4{,}5 \cdot 2 = 9 $$

$$ A = 24 + 9 = 33 $$

Kontroll: hela rektangeln är $8 \cdot 5 = 40$. Hörnet som saknas är $3{,}5 \cdot 2 = 7$. Vi drar bort det och får $40 - 7 = 33$.

**Svar:** $33\ \mathrm{m}^2$

**b)** Vi multiplicerar arean med priset per kvadratmeter:

$$ 33 \cdot 280 = 9\,240 $$

**Svar:** Vinylgolvet kostar 9 240 kr.
:::
:::

::: variant handel
**En butik hyr en L-formad lokal med måtten i figuren. Hyran är 1 800 kr per $\mathrm{m}^2$ och år.<br>a) Hur stor är arean?<br>b) Hur stor är hyran för ett år?**

::: figur
<svg viewBox="-50.6 -28 271.2 177" width="303" height="198" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, sans-serif" role="img" aria-label="En L-formad yta. Underkanten är 20 m och vänsterkanten 14 m. Överkanten är 12,5 m, och högerkanten upp till hacket är 10 m.">
<polygon points="0,119 170,119 170,34 106.3,34 106.3,0 0,0" fill="#e9f0dc" stroke="#2b3a4a" stroke-width="2" stroke-linejoin="round"/>
<text x="85" y="142" font-size="17" text-anchor="middle" fill="#1d2733">20 m</text>
<text x="-9" y="65.5" font-size="17" text-anchor="end" fill="#1d2733">14 m</text>
<text x="53.1" y="-10" font-size="17" text-anchor="middle" fill="#1d2733">12,5 m</text>
<text x="179" y="82.5" font-size="17" text-anchor="start" fill="#1d2733">10 m</text>
</svg>
:::

::: handskrift
typ: ma1a-lyta
variant: handel
:::

::: textlosning
**a)** Vi drar ett vågrätt streck och får två rektanglar. Den nedre är 20 m lång och 10 m hög. Den övre är 12,5 m lång. Höjden får vi genom att subtrahera, $14 - 10 = 4$, alltså 4 m.

$$ A_1 = 20 \cdot 10 = 200 $$

$$ A_2 = 12{,}5 \cdot 4 = 50 $$

$$ A = 200 + 50 = 250 $$

Kontroll: hela rektangeln är $20 \cdot 14 = 280$. Hörnet som saknas är $7{,}5 \cdot 4 = 30$. Vi drar bort det och får $280 - 30 = 250$.

**Svar:** $250\ \mathrm{m}^2$

**b)** Vi multiplicerar arean med hyran per kvadratmeter:

$$ 250 \cdot 1\,800 = 450\,000 $$

**Svar:** Hyran är 450 000 kr för ett år.
:::
:::

::: variant hotell
**Hotellets L-formade lobby ska få ny heltäckningsmatta. Måtten står i figuren. Mattan kostar 450 kr per $\mathrm{m}^2$.<br>a) Hur stor är arean?<br>b) Vad kostar mattan?**

::: figur
<svg viewBox="-41.5 -28 249.6 208" width="279" height="232" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, sans-serif" role="img" aria-label="En L-formad yta. Underkanten är 10 m och vänsterkanten 9 m. Överkanten är 6,5 m, och högerkanten upp till hacket är 5 m.">
<polygon points="0,150 166.7,150 166.7,66.7 108.3,66.7 108.3,0 0,0" fill="#e9f0dc" stroke="#2b3a4a" stroke-width="2" stroke-linejoin="round"/>
<text x="83.3" y="173" font-size="17" text-anchor="middle" fill="#1d2733">10 m</text>
<text x="-9" y="81" font-size="17" text-anchor="end" fill="#1d2733">9 m</text>
<text x="54.2" y="-10" font-size="17" text-anchor="middle" fill="#1d2733">6,5 m</text>
<text x="175.7" y="114.3" font-size="17" text-anchor="start" fill="#1d2733">5 m</text>
</svg>
:::

::: handskrift
typ: ma1a-lyta
variant: hotell
:::

::: textlosning
**a)** Vi drar ett vågrätt streck och får två rektanglar. Den nedre är 10 m lång och 5 m hög. Den övre är 6,5 m lång. Höjden får vi genom att subtrahera, $9 - 5 = 4$, alltså 4 m.

$$ A_1 = 10 \cdot 5 = 50 $$

$$ A_2 = 6{,}5 \cdot 4 = 26 $$

$$ A = 50 + 26 = 76 $$

Kontroll: hela rektangeln är $10 \cdot 9 = 90$. Hörnet som saknas är $3{,}5 \cdot 4 = 14$. Vi drar bort det och får $90 - 14 = 76$.

**Svar:** $76\ \mathrm{m}^2$

**b)** Vi multiplicerar arean med priset per kvadratmeter:

$$ 76 \cdot 450 = 34\,200 $$

**Svar:** Mattan kostar 34 200 kr.
:::
:::

::: variant industri
**En L-formad detalj skärs ut ur en stålplåt som är 2 mm tjock. Måtten står i figuren. Plåten väger 15,7 kg per $\mathrm{m}^2$.<br>a) Hur stor är arean?<br>b) Hur mycket väger detaljen?**

::: figur
<svg viewBox="-41.5 -28 232.9 208" width="260" height="232" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, sans-serif" role="img" aria-label="En L-formad yta. Underkanten är 2 m och vänsterkanten 2 m. Överkanten är 0,5 m, och högerkanten upp till hacket är 1 m.">
<polygon points="0,150 150,150 150,75 37.5,75 37.5,0 0,0" fill="#e9f0dc" stroke="#2b3a4a" stroke-width="2" stroke-linejoin="round"/>
<text x="75" y="173" font-size="17" text-anchor="middle" fill="#1d2733">2 m</text>
<text x="-9" y="81" font-size="17" text-anchor="end" fill="#1d2733">2 m</text>
<text x="18.8" y="-10" font-size="17" text-anchor="middle" fill="#1d2733">0,5 m</text>
<text x="159" y="118.5" font-size="17" text-anchor="start" fill="#1d2733">1 m</text>
</svg>
:::

::: handskrift
typ: ma1a-lyta
variant: industri
:::

::: textlosning
**a)** Vi drar ett vågrätt streck och får två rektanglar. Den nedre är 2 m lång och 1 m hög. Den övre är 0,5 m lång. Höjden får vi genom att subtrahera, $2 - 1 = 1$, alltså 1 m.

$$ A_1 = 2 \cdot 1 = 2 $$

$$ A_2 = 0{,}5 \cdot 1 = 0{,}5 $$

$$ A = 2 + 0{,}5 = 2{,}5 $$

Kontroll: hela rektangeln är $2 \cdot 2 = 4$. Hörnet som saknas är $1{,}5 \cdot 1 = 1{,}5$. Vi drar bort det och får $4 - 1{,}5 = 2{,}5$.

**Svar:** $2{,}5\ \mathrm{m}^2$

**b)** Vi multiplicerar arean med vikten per kvadratmeter:

$$ 2{,}5 \cdot 15{,}7 = 39{,}25 $$

**Svar:** Detaljen väger 39,25 kg.
:::
:::

::: variant natur
**Ett L-format odlingsland ska kalkas. Måtten står i figuren. Det behövs 0,2 kg kalk per $\mathrm{m}^2$.<br>a) Hur stor är arean?<br>b) Hur mycket kalk behövs?**

::: figur
<svg viewBox="-41.5 -28 252.9 185.5" width="283" height="207" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, sans-serif" role="img" aria-label="En L-formad yta. Underkanten är 12 m och vänsterkanten 9 m. Överkanten är 7,5 m, och högerkanten upp till hacket är 5 m.">
<polygon points="0,127.5 170,127.5 170,56.7 106.3,56.7 106.3,0 0,0" fill="#e9f0dc" stroke="#2b3a4a" stroke-width="2" stroke-linejoin="round"/>
<text x="85" y="150.5" font-size="17" text-anchor="middle" fill="#1d2733">12 m</text>
<text x="-9" y="69.8" font-size="17" text-anchor="end" fill="#1d2733">9 m</text>
<text x="53.1" y="-10" font-size="17" text-anchor="middle" fill="#1d2733">7,5 m</text>
<text x="179" y="98.1" font-size="17" text-anchor="start" fill="#1d2733">5 m</text>
</svg>
:::

::: handskrift
typ: ma1a-lyta
variant: natur
:::

::: textlosning
**a)** Vi drar ett vågrätt streck och får två rektanglar. Den nedre är 12 m lång och 5 m hög. Den övre är 7,5 m lång. Höjden får vi genom att subtrahera, $9 - 5 = 4$, alltså 4 m.

$$ A_1 = 12 \cdot 5 = 60 $$

$$ A_2 = 7{,}5 \cdot 4 = 30 $$

$$ A = 60 + 30 = 90 $$

Kontroll: hela rektangeln är $12 \cdot 9 = 108$. Hörnet som saknas är $4{,}5 \cdot 4 = 18$. Vi drar bort det och får $108 - 18 = 90$.

**Svar:** $90\ \mathrm{m}^2$

**b)** Vi multiplicerar arean med mängden kalk per kvadratmeter:

$$ 90 \cdot 0{,}2 = 18 $$

**Svar:** Det behövs 18 kg kalk.
:::
:::

::: variant restaurang
**En restaurang hyr en L-formad uteservering av kommunen. Måtten står i figuren. Hyran är 150 kr per $\mathrm{m}^2$ och månad.<br>a) Hur stor är arean?<br>b) Hur stor är hyran för en månad?**

::: figur
<svg viewBox="-41.5 -28 252.9 143" width="283" height="160" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, sans-serif" role="img" aria-label="En L-formad yta. Underkanten är 12 m och vänsterkanten 6 m. Överkanten är 6,5 m, och högerkanten upp till hacket är 4 m.">
<polygon points="0,85 170,85 170,28.3 92.1,28.3 92.1,0 0,0" fill="#e9f0dc" stroke="#2b3a4a" stroke-width="2" stroke-linejoin="round"/>
<text x="85" y="108" font-size="17" text-anchor="middle" fill="#1d2733">12 m</text>
<text x="-9" y="48.5" font-size="17" text-anchor="end" fill="#1d2733">6 m</text>
<text x="46" y="-10" font-size="17" text-anchor="middle" fill="#1d2733">6,5 m</text>
<text x="179" y="62.7" font-size="17" text-anchor="start" fill="#1d2733">4 m</text>
</svg>
:::

::: handskrift
typ: ma1a-lyta
variant: restaurang
:::

::: textlosning
**a)** Vi drar ett vågrätt streck och får två rektanglar. Den nedre är 12 m lång och 4 m hög. Den övre är 6,5 m lång. Höjden får vi genom att subtrahera, $6 - 4 = 2$, alltså 2 m.

$$ A_1 = 12 \cdot 4 = 48 $$

$$ A_2 = 6{,}5 \cdot 2 = 13 $$

$$ A = 48 + 13 = 61 $$

Kontroll: hela rektangeln är $12 \cdot 6 = 72$. Hörnet som saknas är $5{,}5 \cdot 2 = 11$. Vi drar bort det och får $72 - 11 = 61$.

**Svar:** $61\ \mathrm{m}^2$

**b)** Vi multiplicerar arean med hyran per kvadratmeter:

$$ 61 \cdot 150 = 9\,150 $$

**Svar:** Hyran är 9 150 kr för en månad.
:::
:::

::: variant vvs
**Theo ska lägga vattenburen golvvärme i ett L-format rum med måtten i figuren. Det går åt 6 m rör per $\mathrm{m}^2$ golv.<br>a) Hur stor är arean?<br>b) Hur många meter rör går åt?**

::: figur
<svg viewBox="-41.5 -28 252.9 185.5" width="283" height="207" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, sans-serif" role="img" aria-label="En L-formad yta. Underkanten är 8 m och vänsterkanten 6 m. Överkanten är 5,5 m, och högerkanten upp till hacket är 4 m.">
<polygon points="0,127.5 170,127.5 170,42.5 116.9,42.5 116.9,0 0,0" fill="#e9f0dc" stroke="#2b3a4a" stroke-width="2" stroke-linejoin="round"/>
<text x="85" y="150.5" font-size="17" text-anchor="middle" fill="#1d2733">8 m</text>
<text x="-9" y="69.8" font-size="17" text-anchor="end" fill="#1d2733">6 m</text>
<text x="58.4" y="-10" font-size="17" text-anchor="middle" fill="#1d2733">5,5 m</text>
<text x="179" y="91" font-size="17" text-anchor="start" fill="#1d2733">4 m</text>
</svg>
:::

::: handskrift
typ: ma1a-lyta
variant: vvs
:::

::: textlosning
**a)** Vi drar ett vågrätt streck och får två rektanglar. Den nedre är 8 m lång och 4 m hög. Den övre är 5,5 m lång. Höjden får vi genom att subtrahera, $6 - 4 = 2$, alltså 2 m.

$$ A_1 = 8 \cdot 4 = 32 $$

$$ A_2 = 5{,}5 \cdot 2 = 11 $$

$$ A = 32 + 11 = 43 $$

Kontroll: hela rektangeln är $8 \cdot 6 = 48$. Hörnet som saknas är $2{,}5 \cdot 2 = 5$. Vi drar bort det och får $48 - 5 = 43$.

**Svar:** $43\ \mathrm{m}^2$

**b)** Vi multiplicerar arean med längden rör per kvadratmeter:

$$ 43 \cdot 6 = 258 $$

**Svar:** Det går åt 258 m rör.
:::
:::

::: variant vard
**Dagrummet på ett äldreboende är L-format med måtten i figuren. Golvet ska torkas. Det tar 0,5 minuter per $\mathrm{m}^2$.<br>a) Hur stor är arean?<br>b) Hur lång tid tar det att torka golvet?**

::: figur
<svg viewBox="-41.5 -28 252.9 190.2" width="283" height="213" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, sans-serif" role="img" aria-label="En L-formad yta. Underkanten är 9 m och vänsterkanten 7 m. Överkanten är 5,5 m, och högerkanten upp till hacket är 5 m.">
<polygon points="0,132.2 170,132.2 170,37.8 103.9,37.8 103.9,0 0,0" fill="#e9f0dc" stroke="#2b3a4a" stroke-width="2" stroke-linejoin="round"/>
<text x="85" y="155.2" font-size="17" text-anchor="middle" fill="#1d2733">9 m</text>
<text x="-9" y="72.1" font-size="17" text-anchor="end" fill="#1d2733">7 m</text>
<text x="51.9" y="-10" font-size="17" text-anchor="middle" fill="#1d2733">5,5 m</text>
<text x="179" y="91" font-size="17" text-anchor="start" fill="#1d2733">5 m</text>
</svg>
:::

::: handskrift
typ: ma1a-lyta
variant: vard
:::

::: textlosning
**a)** Vi drar ett vågrätt streck och får två rektanglar. Den nedre är 9 m lång och 5 m hög. Den övre är 5,5 m lång. Höjden får vi genom att subtrahera, $7 - 5 = 2$, alltså 2 m.

$$ A_1 = 9 \cdot 5 = 45 $$

$$ A_2 = 5{,}5 \cdot 2 = 11 $$

$$ A = 45 + 11 = 56 $$

Kontroll: hela rektangeln är $9 \cdot 7 = 63$. Hörnet som saknas är $3{,}5 \cdot 2 = 7$. Vi drar bort det och får $63 - 7 = 56$.

**Svar:** $56\ \mathrm{m}^2$

**b)** Vi multiplicerar arean med tiden per kvadratmeter:

$$ 56 \cdot 0{,}5 = 28 $$

**Svar:** Det tar 28 minuter.
:::
:::
:::

## Cirkel

- **Diametern** $d$ är sträckan tvärs över cirkeln genom medelpunkten.
- **Radien** $r$ är sträckan från medelpunkten till kanten. Radien är hälften av
  diametern.

::: figur
<svg viewBox="-86 -86 172 172" width="192" height="192" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, sans-serif" role="img" aria-label="En cirkel med medelpunkten markerad. Diametern d går tvärs över cirkeln genom medelpunkten. Radien r går från medelpunkten till kanten.">
<circle cx="0" cy="0" r="80" fill="#e9f0dc" stroke="#2b3a4a" stroke-width="2"/>
<line x1="-80" y1="0" x2="80" y2="0" stroke="#1f5fa8" stroke-width="2.2"/>
<line x1="0" y1="0" x2="51.4" y2="-61.3" stroke="#b3261e" stroke-width="2.2"/>
<circle cx="0" cy="0" r="3.4" fill="#2b3a4a"/>
<text x="-34" y="22" font-size="19" text-anchor="middle" fill="#1f5fa8"><tspan font-style="italic">d</tspan></text>
<text x="12" y="-34" font-size="19" text-anchor="middle" fill="#b3261e"><tspan font-style="italic">r</tspan></text>
</svg>
Diametern är två radier: $d = 2 \cdot r$.
:::

Hur stor cirkeln än är så är omkretsen lite mer än 3 gånger diametern. Talet
heter $\pi$ (pi) och är ungefär 3,14. Räknaren har en egen knapp för $\pi$.
Använd den, och avrunda först i svaret.

::: formel "Cirkelns omkrets och area"
$$ O = \pi \cdot d \qquad A = \pi \cdot r^2 $$

- $O$ = omkrets
- $\pi$ = pi, ungefär 3,14
- $d$ = diameter
- $A$ = area
- $r$ = radie
:::

I formeln för arean betyder $r^2$ radien gånger sig själv, $r \cdot r$.

::: exempel "Exempel 4 — En rund rabatt (Mellan)"
hjälpmedel: räknare
**En rund rabatt har diametern 3 m. Avrunda svaren till en decimal.<br>a) Hur lång plåtkant behövs runt rabatten?<br>b) Hur stor är rabattens area?**

::: figur
<svg viewBox="-84 -84 168 168" width="188" height="188" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, sans-serif" role="img" aria-label="En rund rabatt sedd uppifrån, med blommor och en plåtkant runt om. Diametern, sträckan tvärs över genom mitten, är 3 meter.">
<circle cx="0" cy="0" r="78" fill="#d9c9ae" stroke="#7d868f" stroke-width="6"/>
<circle cx="55.4" cy="23" r="8" fill="#6f9a55"/>
<circle cx="55.4" cy="23" r="4.4" fill="#c2403a"/>
<circle cx="55.4" cy="23" r="1.5" fill="#f6e3a1"/>
<circle cx="42.4" cy="42.4" r="8" fill="#6f9a55"/>
<circle cx="42.4" cy="42.4" r="4.4" fill="#d98a1f"/>
<circle cx="42.4" cy="42.4" r="1.5" fill="#f6e3a1"/>
<circle cx="23" cy="55.4" r="8" fill="#6f9a55"/>
<circle cx="23" cy="55.4" r="4.4" fill="#8a4fa0"/>
<circle cx="23" cy="55.4" r="1.5" fill="#f6e3a1"/>
<circle cx="0" cy="60" r="8" fill="#6f9a55"/>
<circle cx="0" cy="60" r="4.4" fill="#c2403a"/>
<circle cx="0" cy="60" r="1.5" fill="#f6e3a1"/>
<circle cx="-23" cy="55.4" r="8" fill="#6f9a55"/>
<circle cx="-23" cy="55.4" r="4.4" fill="#d98a1f"/>
<circle cx="-23" cy="55.4" r="1.5" fill="#f6e3a1"/>
<circle cx="-42.4" cy="42.4" r="8" fill="#6f9a55"/>
<circle cx="-42.4" cy="42.4" r="4.4" fill="#8a4fa0"/>
<circle cx="-42.4" cy="42.4" r="1.5" fill="#f6e3a1"/>
<circle cx="-55.4" cy="23" r="8" fill="#6f9a55"/>
<circle cx="-55.4" cy="23" r="4.4" fill="#c2403a"/>
<circle cx="-55.4" cy="23" r="1.5" fill="#f6e3a1"/>
<circle cx="-55.4" cy="-23" r="8" fill="#6f9a55"/>
<circle cx="-55.4" cy="-23" r="4.4" fill="#d98a1f"/>
<circle cx="-55.4" cy="-23" r="1.5" fill="#f6e3a1"/>
<circle cx="-42.4" cy="-42.4" r="8" fill="#6f9a55"/>
<circle cx="-42.4" cy="-42.4" r="4.4" fill="#8a4fa0"/>
<circle cx="-42.4" cy="-42.4" r="1.5" fill="#f6e3a1"/>
<circle cx="-23" cy="-55.4" r="8" fill="#6f9a55"/>
<circle cx="-23" cy="-55.4" r="4.4" fill="#c2403a"/>
<circle cx="-23" cy="-55.4" r="1.5" fill="#f6e3a1"/>
<circle cx="0" cy="-60" r="8" fill="#6f9a55"/>
<circle cx="0" cy="-60" r="4.4" fill="#d98a1f"/>
<circle cx="0" cy="-60" r="1.5" fill="#f6e3a1"/>
<circle cx="23" cy="-55.4" r="8" fill="#6f9a55"/>
<circle cx="23" cy="-55.4" r="4.4" fill="#8a4fa0"/>
<circle cx="23" cy="-55.4" r="1.5" fill="#f6e3a1"/>
<circle cx="42.4" cy="-42.4" r="8" fill="#6f9a55"/>
<circle cx="42.4" cy="-42.4" r="4.4" fill="#c2403a"/>
<circle cx="42.4" cy="-42.4" r="1.5" fill="#f6e3a1"/>
<circle cx="55.4" cy="-23" r="8" fill="#6f9a55"/>
<circle cx="55.4" cy="-23" r="4.4" fill="#d98a1f"/>
<circle cx="55.4" cy="-23" r="1.5" fill="#f6e3a1"/>
<circle cx="23.7" cy="29.7" r="8" fill="#6f9a55"/>
<circle cx="23.7" cy="29.7" r="4.4" fill="#8a4fa0"/>
<circle cx="23.7" cy="29.7" r="1.5" fill="#f6e3a1"/>
<circle cx="-1" cy="38" r="8" fill="#6f9a55"/>
<circle cx="-1" cy="38" r="4.4" fill="#c2403a"/>
<circle cx="-1" cy="38" r="1.5" fill="#f6e3a1"/>
<circle cx="-25.2" cy="28.5" r="8" fill="#6f9a55"/>
<circle cx="-25.2" cy="28.5" r="4.4" fill="#d98a1f"/>
<circle cx="-25.2" cy="28.5" r="1.5" fill="#f6e3a1"/>
<circle cx="-12.1" cy="-36" r="8" fill="#6f9a55"/>
<circle cx="-12.1" cy="-36" r="4.4" fill="#8a4fa0"/>
<circle cx="-12.1" cy="-36" r="1.5" fill="#f6e3a1"/>
<line x1="-75" y1="0" x2="75" y2="0" stroke="#1d2733" stroke-width="1.8" stroke-dasharray="6 4"/>
<circle cx="0" cy="0" r="3" fill="#1d2733"/>
<text x="0" y="-10" font-size="17" text-anchor="middle" fill="#1d2733">3 m</text>
</svg>
:::

::: handskrift
typ: ma1a-rabatt
:::

::: textlosning
**a)** Plåtkanten ska gå runt hela rabatten, så vi söker omkretsen:

$$ O = \pi \cdot d = \pi \cdot 3 \approx 9{,}42 $$

**Svar:** Cirka 9,4 m

**b)** Formeln för arean använder radien. Den är hälften av diametern:

$$ r = \dfrac{3}{2} = 1{,}5 $$

$$ A = \pi \cdot r^2 = \pi \cdot 1{,}5^2 \approx 7{,}07 $$

**Svar:** Cirka $7{,}1\ \mathrm{m}^2$
:::
:::

En halvcirkel har halva cirkelns area. Den böjda kanten är halva cirkelns
omkrets.

::: exempel "Exempel 5 — Ett fönster med rund överkant (Avancerad)"
hjälpmedel: räknare
**Ett fönster har formen av en rektangel med en halvcirkel ovanpå. Avrunda svaren till en decimal.<br>a) Hur stor är fönstrets area?<br>b) En list ska sättas runt hela fönstret. Hur lång blir listen?**

::: figur
<svg viewBox="-62 -5 188 248" width="210" height="277" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, sans-serif" role="img" aria-label="Ett fönster: en rektangel som är 1,2 m bred och 1,5 m hög med en halvcirkel ovanpå. Halvcirkelns diameter är lika lång som rektangelns bredd.">
<path d="M0,210 L0,60 A60,60 0 0 1 120,60 L120,210 Z" fill="#dcebf5" stroke="#8a6a45" stroke-width="5" stroke-linejoin="round"/>
<line x1="0" y1="60" x2="120" y2="60" stroke="#2b3a4a" stroke-width="1.8" stroke-dasharray="5 4"/>
<text x="60" y="236" font-size="17" text-anchor="middle" fill="#1d2733">1,2 m</text>
<text x="-11" y="141" font-size="17" text-anchor="end" fill="#1d2733">1,5 m</text>
</svg>
:::

::: handskrift
typ: ma1a-fonster
:::

::: textlosning
**a)** Vi räknar ut rektangeln och halvcirkeln för sig. Halvcirkelns diameter är 1,2 m, så radien är 0,6 m.

$$ A_1 = 1{,}2 \cdot 1{,}5 = 1{,}8 $$

$$ A_2 = \dfrac{\pi \cdot 0{,}6^2}{2} \approx 0{,}565 $$

$$ A = 1{,}8 + 0{,}565 = 2{,}365 $$

**Svar:** Cirka $2{,}4\ \mathrm{m}^2$

**b)** Listen följer den böjda kanten, de två lodräta sidorna och underkanten. Det streckade strecket ligger inne i fönstret och ska inte räknas med. Den böjda kanten är halva cirkelns omkrets:

$$ \dfrac{\pi \cdot 1{,}2}{2} \approx 1{,}885 $$

Vi lägger till de tre raka sidorna:

$$ 1{,}885 + 1{,}5 + 1{,}5 + 1{,}2 = 6{,}085 $$

**Svar:** Cirka 6,1 m
:::
:::

::: sammanfattning "Sammanfattning"
::: sampunkt "Omkrets och area"
- **Omkrets:** sträckan runt figuren, i till exempel m.
- **Area:** ytan figuren täcker, i till exempel $\mathrm{m}^2$.
- Alla mått ska stå i samma enhet.
:::

::: sampunkt "Rektangel och triangel"
- Rektangel: $A = b \cdot h$
- Triangel: $A = \dfrac{b \cdot h}{2}$
- Höjden mäts vinkelrätt mot basen.
:::

::: sampunkt "Cirkel"
- $O = \pi \cdot d$
- $A = \pi \cdot r^2$
- Radien är hälften av diametern.
:::

::: sampunkt "Sammansatta figurer"
- **Lägg ihop:** räkna varje del för sig och addera.
- **Dra bort:** subtrahera den del som saknas.
- Räkna bara med ytterkanten i omkretsen.
:::
:::
