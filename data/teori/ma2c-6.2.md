---
id: ma2c-6.2
title: Spridningsmått, lådagram och percentiler
course: Matematik nivå 2c
chapter: Statistik
chapterNumber: 6
section: '6.2'
---

# Spridningsmått, lådagram och percentiler

Två klasser skriver samma prov, och båda får medelvärdet 20 poäng. I den
ena klassen har nästan alla mellan 18 och 22 poäng. I den andra varierar
resultaten från 3 till 38 poäng. Ett lägesmått visar inte den skillnaden.
Därför behövs också ett **spridningsmått**, som beskriver hur utspridda
värdena är.

Det enklaste spridningsmåttet är **variationsbredden**. Den anger hur
mycket det skiljer mellan det största och det minsta värdet.

::: formel "Variationsbredd"
$$
\text{variationsbredd} = \text{största värdet} - \text{minsta värdet}
$$
:::

Variationsbredden bygger bara på två av värdena. Ett enda ovanligt stort
eller litet värde kan därför ändra den mycket.

## Kvartiler

Medianen delar värdena i två halvor. Delar vi varje halva en gång till får
vi fyra delar med ungefär lika många värden i varje. Gränserna mellan
delarna kallas **kvartiler**:

- **Nedre kvartilen** $Q_1$ är medianen av den undre halvan.
- **Medianen** kallas ibland den andra kvartilen, $Q_2$.
- **Övre kvartilen** $Q_3$ är medianen av den övre halvan.

Värdena måste först stå i storleksordning. Sedan beror indelningen på om
antalet värden är udda eller jämnt.

**Udda antal:** Medianen är ett av värdena, och det värdet räknas inte med
i någon av halvorna. Här är medianen 8:

$$
\underbrace{2,\ \mathbf{5},\ 6}_{\displaystyle Q_1 = 5}\ ,\ \ 8,\ \ \underbrace{9,\ \mathbf{12},\ 14}_{\displaystyle Q_3 = 12}
$$

**Jämnt antal:** Värdena delas i två lika stora halvor. Är det två värden i
mitten av en halva tar vi medelvärdet av dem. Här är medianen
$\dfrac{8 + 9}{2} = 8{,}5$:

$$
\underbrace{2,\ \mathbf{5},\ \mathbf{6},\ 8}_{\displaystyle Q_1 = 5{,}5}\ ,\ \ \underbrace{9,\ \mathbf{12},\ \mathbf{14},\ 20}_{\displaystyle Q_3 = 13}
$$

Skillnaden mellan kvartilerna är också ett spridningsmått, som kallas
**kvartilavstånd**. Det anger hur utspridd den mittersta hälften av värdena
är och påverkas inte av enstaka ovanligt stora eller små värden.

::: formel "Kvartilavstånd"
$$
\text{kvartilavstånd} = \text{övre kvartil} - \text{nedre kvartil} = Q_3 - Q_1
$$
:::

## Lådagram

Ett **lådagram** visar spridningen i en bild. Det ritas med hjälp av fem
värden: minsta värdet, nedre kvartilen, medianen, övre kvartilen och största
värdet.

::: figur
<svg class="dia-bred" viewBox="0 0 320 130" width="467" height="190" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="Ett lådagram med minsta värdet, nedre kvartilen Q1, medianen Q2, övre kvartilen Q3 och största värdet. Var och en av de fyra delarna innehåller ungefär 25 procent av värdena."><line x1="24" y1="76" x2="98" y2="76" stroke="#1f2530" stroke-width="1.6"/><line x1="228" y1="76" x2="296" y2="76" stroke="#1f2530" stroke-width="1.6"/><line x1="24" y1="67" x2="24" y2="85" stroke="#1f2530" stroke-width="1.8"/><line x1="296" y1="67" x2="296" y2="85" stroke="#1f2530" stroke-width="1.8"/><rect x="98" y="58" width="130" height="36" fill="#8fb8d8" stroke="#1f2530" stroke-width="1.6"/><line x1="166" y1="58" x2="166" y2="94" stroke="#1f2530" stroke-width="2.2"/><text x="24" y="33" font-size="14" text-anchor="middle" fill="#1f2530">Minsta</text><text x="24" y="50" font-size="14" text-anchor="middle" fill="#1f2530">värdet</text><text x="98" y="16" font-size="14" text-anchor="middle" fill="#1f2530">Nedre</text><text x="98" y="33" font-size="14" text-anchor="middle" fill="#1f2530">kvartil</text><text x="98" y="50" font-size="14" text-anchor="middle" fill="#1f2530"><tspan font-style="italic">Q</tspan>₁</text><text x="166" y="33" font-size="14" text-anchor="middle" fill="#1f2530">Median</text><text x="166" y="50" font-size="14" text-anchor="middle" fill="#1f2530"><tspan font-style="italic">Q</tspan>₂</text><text x="228" y="16" font-size="14" text-anchor="middle" fill="#1f2530">Övre</text><text x="228" y="33" font-size="14" text-anchor="middle" fill="#1f2530">kvartil</text><text x="228" y="50" font-size="14" text-anchor="middle" fill="#1f2530"><tspan font-style="italic">Q</tspan>₃</text><text x="296" y="33" font-size="14" text-anchor="middle" fill="#1f2530">Största</text><text x="296" y="50" font-size="14" text-anchor="middle" fill="#1f2530">värdet</text><line x1="27" y1="106" x2="95" y2="106" stroke="#2563c9" stroke-width="1.6"/><text x="61" y="123" font-size="14" text-anchor="middle" fill="#2563c9">25 %</text><line x1="101" y1="106" x2="163" y2="106" stroke="#2563c9" stroke-width="1.6"/><text x="132" y="123" font-size="14" text-anchor="middle" fill="#2563c9">25 %</text><line x1="169" y1="106" x2="225" y2="106" stroke="#2563c9" stroke-width="1.6"/><text x="197" y="123" font-size="14" text-anchor="middle" fill="#2563c9">25 %</text><line x1="231" y1="106" x2="293" y2="106" stroke="#2563c9" stroke-width="1.6"/><text x="262" y="123" font-size="14" text-anchor="middle" fill="#2563c9">25 %</text></svg><svg class="dia-smal" style="display:none" viewBox="0 0 236 168" width="236" height="168" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="Ett lådagram med minsta värdet, nedre kvartilen Q1, medianen Q2, övre kvartilen Q3 och största värdet. Var och en av de fyra delarna innehåller ungefär 25 procent av värdena."><line x1="14" y1="76" x2="66" y2="76" stroke="#1f2530" stroke-width="1.6"/><line x1="170" y1="76" x2="222" y2="76" stroke="#1f2530" stroke-width="1.6"/><line x1="14" y1="67" x2="14" y2="85" stroke="#1f2530" stroke-width="1.8"/><line x1="222" y1="67" x2="222" y2="85" stroke="#1f2530" stroke-width="1.8"/><rect x="66" y="58" width="104" height="36" fill="#8fb8d8" stroke="#1f2530" stroke-width="1.6"/><line x1="118" y1="58" x2="118" y2="94" stroke="#1f2530" stroke-width="2.2"/><text x="66" y="16" font-size="14" text-anchor="middle" fill="#1f2530">Nedre</text><text x="66" y="33" font-size="14" text-anchor="middle" fill="#1f2530">kvartil</text><text x="66" y="51" font-size="14" text-anchor="middle" fill="#1f2530"><tspan font-style="italic">Q</tspan>₁</text><text x="170" y="16" font-size="14" text-anchor="middle" fill="#1f2530">Övre</text><text x="170" y="33" font-size="14" text-anchor="middle" fill="#1f2530">kvartil</text><text x="170" y="51" font-size="14" text-anchor="middle" fill="#1f2530"><tspan font-style="italic">Q</tspan>₃</text><text x="118" y="33" font-size="14" text-anchor="middle" fill="#1f2530">Median</text><text x="118" y="51" font-size="14" text-anchor="middle" fill="#1f2530"><tspan font-style="italic">Q</tspan>₂</text><line x1="17" y1="106" x2="63" y2="106" stroke="#2563c9" stroke-width="1.6"/><text x="40" y="124" font-size="14" text-anchor="middle" fill="#2563c9">25 %</text><line x1="69" y1="106" x2="115" y2="106" stroke="#2563c9" stroke-width="1.6"/><text x="92" y="124" font-size="14" text-anchor="middle" fill="#2563c9">25 %</text><line x1="121" y1="106" x2="167" y2="106" stroke="#2563c9" stroke-width="1.6"/><text x="144" y="124" font-size="14" text-anchor="middle" fill="#2563c9">25 %</text><line x1="173" y1="106" x2="219" y2="106" stroke="#2563c9" stroke-width="1.6"/><text x="196" y="124" font-size="14" text-anchor="middle" fill="#2563c9">25 %</text><text x="4" y="146" font-size="14" text-anchor="start" fill="#1f2530">Minsta</text><text x="4" y="162" font-size="14" text-anchor="start" fill="#1f2530">värdet</text><text x="232" y="146" font-size="14" text-anchor="end" fill="#1f2530">Största</text><text x="232" y="162" font-size="14" text-anchor="end" fill="#1f2530">värdet</text><line x1="14" y1="76" x2="14" y2="130" stroke="#8a8f98" stroke-width="1" stroke-dasharray="3 3"/><line x1="222" y1="76" x2="222" y2="130" stroke="#8a8f98" stroke-width="1" stroke-dasharray="3 3"/></svg>
:::

Lådan går från nedre till övre kvartilen, så lådans bredd är
kvartilavståndet. Linjerna på sidorna kallas ibland pinnar och går ut till det
minsta och det största värdet. Hela lådagrammets bredd är alltså
variationsbredden.

::: tips "Så läser du ett lådagram"
Varje del innehåller ungefär en fjärdedel av värdena, oavsett hur bred den
är. Bredden visar i stället spridningen:

- En **bred** del betyder att värdena där är utspridda.
- En **smal** del betyder att värdena där ligger tätt.
:::

::: exempel "Exempel 1 — Två middagar (Mellan)"
hjälpmedel: utan
**Adriana ordnar två middagar med 15 gäster på varje. Här är gästernas åldrar:**

**Släktmiddag:** 1, 3, 4, 8, 15, 27, 30, 33, 36, 41, 42, 44, 46, 72, 72<br>**Kompismiddag:** 28, 30, 31, 31, 32, 32, 33, 33, 34, 34, 34, 34, 35, 35, 36

**a) Bestäm medianen, kvartilerna, variationsbredden och kvartilavståndet för varje middag.<br>b) Rita ett lådagram för varje middag på samma tallinje.<br>c) Ungefär hur stor andel av gästerna på släktmiddagen är äldre än 8 år? Använd lådagrammet.<br>d) Jämför åldrarna på de två middagarna.**

::: handskrift
typ: ladagram
:::

::: textlosning
**a)** Åldrarna står redan i storleksordning. Det är 15 värden, så medianen
är det åttonde värdet. Det räknas inte med i någon av halvorna, som får sju
värden var. Kvartilerna är det mittersta värdet i varje halva.

Släktmiddagen:

- Undre halvan: 1, 3, 4, **8**, 15, 27, 30
- Medianen: **33**
- Övre halvan: 36, 41, 42, **44**, 46, 72, 72

$$
\text{variationsbredd} = 72 - 1 = 71
$$

$$
\text{kvartilavstånd} = 44 - 8 = 36
$$

**Svar:** Släktmiddagen: median 33 år, $Q_1 = 8$ år, $Q_3 = 44$ år, variationsbredd 71 år och kvartilavstånd 36 år.

Kompismiddagen:

- Undre halvan: 28, 30, 31, **31**, 32, 32, 33
- Medianen: **33**
- Övre halvan: 34, 34, 34, **34**, 35, 35, 36

$$
\text{variationsbredd} = 36 - 28 = 8
$$

$$
\text{kvartilavstånd} = 34 - 31 = 3
$$

**Svar:** Kompismiddagen: median 33 år, $Q_1 = 31$ år, $Q_3 = 34$ år, variationsbredd 8 år och kvartilavstånd 3 år.

**b)** Vi ritar en tallinje. För varje middag markerar vi de fem värdena
med lodräta streck, ritar lådan mellan kvartilerna och drar linjer ut till
det minsta och det största värdet.

::: figur
<svg class="dia-bred" viewBox="0 0 326 204" width="440" height="275" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="Två lådagram på samma tallinje från 0 till 80 år. Släktmiddagen: minst 1, nedre kvartil 8, median 33, övre kvartil 44, störst 72. Kompismiddagen: minst 28, nedre kvartil 31, median 33, övre kvartil 34, störst 36."><line x1="18" y1="24" x2="18" y2="74" stroke="#d6cfc0" stroke-width="1"/><line x1="18" y1="100" x2="18" y2="160" stroke="#d6cfc0" stroke-width="1"/><line x1="53" y1="24" x2="53" y2="74" stroke="#d6cfc0" stroke-width="1"/><line x1="53" y1="100" x2="53" y2="160" stroke="#d6cfc0" stroke-width="1"/><line x1="88" y1="24" x2="88" y2="74" stroke="#d6cfc0" stroke-width="1"/><line x1="88" y1="100" x2="88" y2="160" stroke="#d6cfc0" stroke-width="1"/><line x1="123" y1="24" x2="123" y2="74" stroke="#d6cfc0" stroke-width="1"/><line x1="123" y1="100" x2="123" y2="160" stroke="#d6cfc0" stroke-width="1"/><line x1="158" y1="24" x2="158" y2="74" stroke="#d6cfc0" stroke-width="1"/><line x1="158" y1="100" x2="158" y2="160" stroke="#d6cfc0" stroke-width="1"/><line x1="193" y1="24" x2="193" y2="74" stroke="#d6cfc0" stroke-width="1"/><line x1="193" y1="100" x2="193" y2="160" stroke="#d6cfc0" stroke-width="1"/><line x1="228" y1="24" x2="228" y2="74" stroke="#d6cfc0" stroke-width="1"/><line x1="228" y1="100" x2="228" y2="160" stroke="#d6cfc0" stroke-width="1"/><line x1="263" y1="24" x2="263" y2="74" stroke="#d6cfc0" stroke-width="1"/><line x1="263" y1="100" x2="263" y2="160" stroke="#d6cfc0" stroke-width="1"/><line x1="298" y1="24" x2="298" y2="74" stroke="#d6cfc0" stroke-width="1"/><text x="18" y="16" font-size="14" text-anchor="start" fill="#1f2530" font-weight="600">Släktmiddag</text><line x1="21.5" y1="46" x2="46" y2="46" stroke="#1f2530" stroke-width="1.6"/><line x1="172" y1="46" x2="270" y2="46" stroke="#1f2530" stroke-width="1.6"/><line x1="21.5" y1="37" x2="21.5" y2="55" stroke="#1f2530" stroke-width="1.8"/><line x1="270" y1="37" x2="270" y2="55" stroke="#1f2530" stroke-width="1.8"/><rect x="46" y="29" width="126" height="34" fill="#8fb8d8" stroke="#1f2530" stroke-width="1.6"/><line x1="133.5" y1="29" x2="133.5" y2="63" stroke="#1f2530" stroke-width="2.2"/><text x="18" y="93" font-size="14" text-anchor="start" fill="#1f2530" font-weight="600">Kompismiddag</text><line x1="116" y1="123" x2="126.5" y2="123" stroke="#1f2530" stroke-width="1.6"/><line x1="137" y1="123" x2="144" y2="123" stroke="#1f2530" stroke-width="1.6"/><line x1="116" y1="114" x2="116" y2="132" stroke="#1f2530" stroke-width="1.8"/><line x1="144" y1="114" x2="144" y2="132" stroke="#1f2530" stroke-width="1.8"/><rect x="126.5" y="106" width="10.5" height="34" fill="#8fb8d8" stroke="#1f2530" stroke-width="1.6"/><line x1="133.5" y1="106" x2="133.5" y2="140" stroke="#1f2530" stroke-width="2.2"/><line x1="11" y1="160" x2="314" y2="160" stroke="#1f2530" stroke-width="1.6"/><polygon points="322,160 312,155.5 312,164.5" fill="#1f2530"/><line x1="18" y1="156" x2="18" y2="164" stroke="#1f2530" stroke-width="1.2"/><text x="18" y="180" font-size="14" text-anchor="middle" fill="#1f2530">0</text><line x1="53" y1="156" x2="53" y2="164" stroke="#1f2530" stroke-width="1.2"/><text x="53" y="180" font-size="14" text-anchor="middle" fill="#1f2530">10</text><line x1="88" y1="156" x2="88" y2="164" stroke="#1f2530" stroke-width="1.2"/><text x="88" y="180" font-size="14" text-anchor="middle" fill="#1f2530">20</text><line x1="123" y1="156" x2="123" y2="164" stroke="#1f2530" stroke-width="1.2"/><text x="123" y="180" font-size="14" text-anchor="middle" fill="#1f2530">30</text><line x1="158" y1="156" x2="158" y2="164" stroke="#1f2530" stroke-width="1.2"/><text x="158" y="180" font-size="14" text-anchor="middle" fill="#1f2530">40</text><line x1="193" y1="156" x2="193" y2="164" stroke="#1f2530" stroke-width="1.2"/><text x="193" y="180" font-size="14" text-anchor="middle" fill="#1f2530">50</text><line x1="228" y1="156" x2="228" y2="164" stroke="#1f2530" stroke-width="1.2"/><text x="228" y="180" font-size="14" text-anchor="middle" fill="#1f2530">60</text><line x1="263" y1="156" x2="263" y2="164" stroke="#1f2530" stroke-width="1.2"/><text x="263" y="180" font-size="14" text-anchor="middle" fill="#1f2530">70</text><line x1="298" y1="156" x2="298" y2="164" stroke="#1f2530" stroke-width="1.2"/><text x="298" y="180" font-size="14" text-anchor="middle" fill="#1f2530">80</text><text x="322" y="149" font-size="14" text-anchor="end" fill="#1f2530">Ålder</text><text x="322" y="198" font-size="14" text-anchor="end" fill="#1f2530">år</text></svg><svg class="dia-smal" style="display:none" viewBox="0 0 236 204" width="236" height="204" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="Två lådagram på samma tallinje från 0 till 80 år. Släktmiddagen: minst 1, nedre kvartil 8, median 33, övre kvartil 44, störst 72. Kompismiddagen: minst 28, nedre kvartil 31, median 33, övre kvartil 34, störst 36."><line x1="14" y1="24" x2="14" y2="74" stroke="#d6cfc0" stroke-width="1"/><line x1="14" y1="100" x2="14" y2="160" stroke="#d6cfc0" stroke-width="1"/><line x1="63" y1="24" x2="63" y2="74" stroke="#d6cfc0" stroke-width="1"/><line x1="63" y1="100" x2="63" y2="160" stroke="#d6cfc0" stroke-width="1"/><line x1="112" y1="24" x2="112" y2="74" stroke="#d6cfc0" stroke-width="1"/><line x1="112" y1="100" x2="112" y2="160" stroke="#d6cfc0" stroke-width="1"/><line x1="161" y1="24" x2="161" y2="74" stroke="#d6cfc0" stroke-width="1"/><line x1="161" y1="100" x2="161" y2="160" stroke="#d6cfc0" stroke-width="1"/><line x1="210" y1="24" x2="210" y2="74" stroke="#d6cfc0" stroke-width="1"/><text x="14" y="16" font-size="14" text-anchor="start" fill="#1f2530" font-weight="600">Släktmiddag</text><line x1="16.4" y1="46" x2="33.6" y2="46" stroke="#1f2530" stroke-width="1.6"/><line x1="121.8" y1="46" x2="190.4" y2="46" stroke="#1f2530" stroke-width="1.6"/><line x1="16.4" y1="37" x2="16.4" y2="55" stroke="#1f2530" stroke-width="1.8"/><line x1="190.4" y1="37" x2="190.4" y2="55" stroke="#1f2530" stroke-width="1.8"/><rect x="33.6" y="29" width="88.2" height="34" fill="#8fb8d8" stroke="#1f2530" stroke-width="1.6"/><line x1="94.9" y1="29" x2="94.9" y2="63" stroke="#1f2530" stroke-width="2.2"/><text x="14" y="93" font-size="14" text-anchor="start" fill="#1f2530" font-weight="600">Kompismiddag</text><line x1="82.6" y1="123" x2="90" y2="123" stroke="#1f2530" stroke-width="1.6"/><line x1="97.3" y1="123" x2="102.2" y2="123" stroke="#1f2530" stroke-width="1.6"/><line x1="82.6" y1="114" x2="82.6" y2="132" stroke="#1f2530" stroke-width="1.8"/><line x1="102.2" y1="114" x2="102.2" y2="132" stroke="#1f2530" stroke-width="1.8"/><rect x="90" y="106" width="7.3" height="34" fill="#8fb8d8" stroke="#1f2530" stroke-width="1.6"/><line x1="94.9" y1="106" x2="94.9" y2="140" stroke="#1f2530" stroke-width="2.2"/><line x1="7" y1="160" x2="224" y2="160" stroke="#1f2530" stroke-width="1.6"/><polygon points="232,160 222,155.5 222,164.5" fill="#1f2530"/><line x1="14" y1="156" x2="14" y2="164" stroke="#1f2530" stroke-width="1.2"/><text x="14" y="180" font-size="14" text-anchor="middle" fill="#1f2530">0</text><line x1="63" y1="156" x2="63" y2="164" stroke="#1f2530" stroke-width="1.2"/><text x="63" y="180" font-size="14" text-anchor="middle" fill="#1f2530">20</text><line x1="112" y1="156" x2="112" y2="164" stroke="#1f2530" stroke-width="1.2"/><text x="112" y="180" font-size="14" text-anchor="middle" fill="#1f2530">40</text><line x1="161" y1="156" x2="161" y2="164" stroke="#1f2530" stroke-width="1.2"/><text x="161" y="180" font-size="14" text-anchor="middle" fill="#1f2530">60</text><line x1="210" y1="156" x2="210" y2="164" stroke="#1f2530" stroke-width="1.2"/><text x="210" y="180" font-size="14" text-anchor="middle" fill="#1f2530">80</text><text x="232" y="149" font-size="14" text-anchor="end" fill="#1f2530">Ålder</text><text x="232" y="198" font-size="14" text-anchor="end" fill="#1f2530">år</text></svg>
:::

**c)** 8 år är den nedre kvartilen. Till höger om den ligger tre av de fyra
delarna, och varje del innehåller ungefär 25 % av gästerna:

$$
3 \cdot 25\ \% = 75\ \%
$$

Det stämmer bra med listan, där 11 av 15 gäster är äldre än 8 år.

**Svar:** Ungefär 75 %

**d)** Medianen är densamma, så lägesmåttet skiljer inte middagarna åt. Det
gör spridningsmåtten: både variationsbredden och kvartilavståndet är mycket
större på släktmiddagen.

**Svar:** Medianåldern är 33 år på båda middagarna, men åldrarna är mycket mer utspridda på släktmiddagen.
:::
:::

## Percentiler

När antalet värden är stort kan materialet delas in i hundradelar i stället
för fjärdedelar. Gränserna kallas **percentiler**. Den 80:e percentilen
skrivs $p_{80}$.

::: formel "Percentil"
$p_{80}$ är det värde som 80 % av värdena är mindre än. De övriga 20 % är större.
:::

Kvartilerna är tre av percentilerna: nedre kvartilen är $p_{25}$, medianen är
$p_{50}$ och övre kvartilen är $p_{75}$. Percentiler används till exempel när
barnets längd och vikt jämförs med andra barns på vårdcentralen, och när
resultatet på ett stort prov ska jämföras med alla andras. I nästa avsnitt
beräknar vi percentiler med GeoGebra.

::: exempel "Exempel 2 — Löptestet (Grund)"
hjälpmedel: utan
**På ett löptest sprang 800 ungdomar så långt de kunde på 12 minuter. Resultatet hade $p_{30} = 1\,900\ \mathrm{m}$ och $p_{90} = 2\,600\ \mathrm{m}$.<br>a) Förklara vad $p_{90} = 2\,600\ \mathrm{m}$ betyder.<br>b) Hur långt måste man minst springa för att tillhöra de 10 % bästa?<br>c) Hur många av ungdomarna sprang mellan 1 900 m och 2 600 m?**

::: handskrift
typ: percentiler
:::

::: textlosning
**a)** Percentilen anger hur många procent av värdena som är mindre.

**Svar:** 90 % av ungdomarna sprang kortare än 2 600 m, och 10 % sprang längre.

**b)** De 10 % bästa är de som har 90 % av ungdomarna under sig. Gränsen är
alltså $p_{90}$.

**Svar:** 2 600 m

**c)** Under 2 600 m ligger 90 % och under 1 900 m ligger 30 %. Mellan dem
ligger

$$
90\ \% - 30\ \% = 60\ \%
$$

$$
0{,}60 \cdot 800 = 480
$$

**Svar:** 480 ungdomar
:::
:::

::: sammanfattning "Sammanfattning"

::: sampunkt "Spridningsmått"
- Ett spridningsmått beskriver hur utspridda värdena är.
- **Variationsbredd** = största värdet minus minsta värdet.
- **Kvartilavstånd** = övre kvartil minus nedre kvartil, $Q_3 - Q_1$.
- Kvartilavståndet påverkas inte av enstaka ovanliga värden.
:::

::: sampunkt "Kvartiler"
- Skriv värdena i storleksordning och bestäm medianen.
- $Q_1$ är medianen av den undre halvan och $Q_3$ medianen av den övre.
- Vid ett udda antal värden räknas medianen inte med i halvorna.
:::

::: sampunkt "Lådagram"
- Ritas med minsta värdet, $Q_1$, medianen, $Q_3$ och största värdet.
- Varje del innehåller ungefär 25 % av värdena.
- Bred del: utspridda värden. Smal del: värdena ligger tätt.

::: figur
<svg class="dia-bred" viewBox="0 4 276 78" width="403" height="114" xmlns="http://www.w3.org/2000/svg" role="img" font-family="Poppins, system-ui, sans-serif" aria-label="Ett lådagram med minsta värdet, nedre kvartilen Q1, medianen, övre kvartilen Q3 och största värdet. Var och en av de fyra delarna innehåller ungefär 25 procent av värdena."><line x1="30" y1="43" x2="82" y2="43" stroke="#1f2530" stroke-width="1.6"/><line x1="180" y1="43" x2="246" y2="43" stroke="#1f2530" stroke-width="1.6"/><line x1="30" y1="36" x2="30" y2="50" stroke="#1f2530" stroke-width="1.8"/><line x1="246" y1="36" x2="246" y2="50" stroke="#1f2530" stroke-width="1.8"/><rect x="82" y="30" width="98" height="26" fill="#2563c9" fill-opacity="0.14" stroke="#1f2530" stroke-width="1.8"/><line x1="122" y1="30" x2="122" y2="56" stroke="#1f2530" stroke-width="2.2"/><text x="30" y="20" font-size="13" text-anchor="middle" fill="#1f2530">Minsta</text><text x="82" y="20" font-size="13" text-anchor="middle" fill="#1f2530"><tspan font-style="italic">Q</tspan>₁</text><text x="122" y="20" font-size="13" text-anchor="middle" fill="#1f2530">Median</text><text x="180" y="20" font-size="13" text-anchor="middle" fill="#1f2530"><tspan font-style="italic">Q</tspan>₃</text><text x="246" y="20" font-size="13" text-anchor="middle" fill="#1f2530">Största</text><text x="56" y="76" font-size="13" text-anchor="middle" fill="#2563c9">25 %</text><text x="102" y="76" font-size="13" text-anchor="middle" fill="#2563c9">25 %</text><text x="151" y="76" font-size="13" text-anchor="middle" fill="#2563c9">25 %</text><text x="213" y="76" font-size="13" text-anchor="middle" fill="#2563c9">25 %</text></svg><svg class="dia-smal" style="display:none" viewBox="0 0 224 80" width="224" height="80" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="Ett lådagram med minsta värdet, nedre kvartilen Q1, medianen, övre kvartilen Q3 och största värdet. Var och en av de fyra delarna innehåller ungefär 25 procent av värdena."><line x1="26" y1="42" x2="66" y2="42" stroke="#1f2530" stroke-width="1.6"/><line x1="152" y1="42" x2="196" y2="42" stroke="#1f2530" stroke-width="1.6"/><line x1="26" y1="33" x2="26" y2="51" stroke="#1f2530" stroke-width="1.8"/><line x1="196" y1="33" x2="196" y2="51" stroke="#1f2530" stroke-width="1.8"/><rect x="66" y="28" width="86" height="28" fill="#8fb8d8" stroke="#1f2530" stroke-width="1.6"/><line x1="108" y1="28" x2="108" y2="56" stroke="#1f2530" stroke-width="2.2"/><text x="26" y="16" font-size="14" text-anchor="middle" fill="#1f2530">Minsta</text><text x="66" y="16" font-size="14" text-anchor="middle" fill="#1f2530"><tspan font-style="italic">Q</tspan>₁</text><text x="108" y="16" font-size="14" text-anchor="middle" fill="#1f2530">Median</text><text x="152" y="16" font-size="14" text-anchor="middle" fill="#1f2530"><tspan font-style="italic">Q</tspan>₃</text><text x="196" y="16" font-size="14" text-anchor="middle" fill="#1f2530">Största</text><text x="46" y="74" font-size="14" text-anchor="middle" fill="#2563c9">25 %</text><text x="87" y="74" font-size="14" text-anchor="middle" fill="#2563c9">25 %</text><text x="130" y="74" font-size="14" text-anchor="middle" fill="#2563c9">25 %</text><text x="174" y="74" font-size="14" text-anchor="middle" fill="#2563c9">25 %</text></svg>
:::
:::

::: sampunkt "Percentiler"
- Percentiler delar ett stort material i hundradelar.
- 80 % av värdena är mindre än $p_{80}$, och 20 % är större.
- $Q_1 = p_{25}$, medianen är $p_{50}$ och $Q_3 = p_{75}$.
- De 10 % största värdena ligger över $p_{90}$.
:::

:::
