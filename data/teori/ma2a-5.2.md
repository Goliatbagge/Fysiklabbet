---
id: ma2a-5.2
title: Spridningsmått, percentiler och lådagram
course: Matematik nivå 2a
chapter: Statistik
chapterNumber: 5
section: '5.2'
---

# Spridningsmått, percentiler och lådagram

Lägesmåtten säger var värdena ligger, men inte hur utspridda de är. Till det behövs
**spridningsmått**, och de är nya i den här kursen. Du får också lära dig att läsa av ett **lådagram**
och att använda **percentiler**.

Amina och Erik kastar fem pilar var. Figuren visar poängen. Båda har medelvärdet 20, men Aminas
poäng ligger tätt och Eriks är utspridda.

::: figur
<svg viewBox="-5 -57 251 172" width="346" height="237" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="Två tallinjer med poängen för fem kast. Aminas poäng är 16, 18, 20, 22 och 24. Eriks poäng är 4, 12, 20, 28 och 36. Medelvärdet är 20 för båda.">
<text x="0" y="-42" font-size="14" text-anchor="start" fill="#1d2733" font-weight="600">Amina</text>
<line x1="100" y1="0" x2="100" y2="-30" stroke="#c2410c" stroke-width="2" stroke-dasharray="5 3"/>
<line x1="0" y1="0" x2="234" y2="0" stroke="#2b3a4a" stroke-width="1.6"/>
<polygon points="242,0 233,-4.5 233,4.5" fill="#2b3a4a"/>
<line x1="0" y1="-4" x2="0" y2="4" stroke="#2b3a4a" stroke-width="1.6"/>
<text x="0" y="19" font-size="14" text-anchor="middle" fill="#1d2733">0</text>
<line x1="50" y1="-4" x2="50" y2="4" stroke="#2b3a4a" stroke-width="1.6"/>
<text x="50" y="19" font-size="14" text-anchor="middle" fill="#1d2733">10</text>
<line x1="100" y1="-4" x2="100" y2="4" stroke="#2b3a4a" stroke-width="1.6"/>
<text x="100" y="19" font-size="14" text-anchor="middle" fill="#1d2733">20</text>
<line x1="150" y1="-4" x2="150" y2="4" stroke="#2b3a4a" stroke-width="1.6"/>
<text x="150" y="19" font-size="14" text-anchor="middle" fill="#1d2733">30</text>
<line x1="200" y1="-4" x2="200" y2="4" stroke="#2b3a4a" stroke-width="1.6"/>
<text x="200" y="19" font-size="14" text-anchor="middle" fill="#1d2733">40</text>
<circle cx="80" cy="-9" r="4.4" fill="#1f5fae" fill-opacity="0.75"/>
<circle cx="90" cy="-9" r="4.4" fill="#1f5fae" fill-opacity="0.75"/>
<circle cx="100" cy="-9" r="4.4" fill="#1f5fae" fill-opacity="0.75"/>
<circle cx="110" cy="-9" r="4.4" fill="#1f5fae" fill-opacity="0.75"/>
<circle cx="120" cy="-9" r="4.4" fill="#1f5fae" fill-opacity="0.75"/>
<text x="242" y="-9" font-size="14" text-anchor="end" fill="#1d2733">poäng</text>
<text x="0" y="50" font-size="14" text-anchor="start" fill="#1d2733" font-weight="600">Erik</text>
<line x1="100" y1="92" x2="100" y2="62" stroke="#c2410c" stroke-width="2" stroke-dasharray="5 3"/>
<line x1="0" y1="92" x2="234" y2="92" stroke="#2b3a4a" stroke-width="1.6"/>
<polygon points="242,92 233,87.5 233,96.5" fill="#2b3a4a"/>
<line x1="0" y1="88" x2="0" y2="96" stroke="#2b3a4a" stroke-width="1.6"/>
<text x="0" y="111" font-size="14" text-anchor="middle" fill="#1d2733">0</text>
<line x1="50" y1="88" x2="50" y2="96" stroke="#2b3a4a" stroke-width="1.6"/>
<text x="50" y="111" font-size="14" text-anchor="middle" fill="#1d2733">10</text>
<line x1="100" y1="88" x2="100" y2="96" stroke="#2b3a4a" stroke-width="1.6"/>
<text x="100" y="111" font-size="14" text-anchor="middle" fill="#1d2733">20</text>
<line x1="150" y1="88" x2="150" y2="96" stroke="#2b3a4a" stroke-width="1.6"/>
<text x="150" y="111" font-size="14" text-anchor="middle" fill="#1d2733">30</text>
<line x1="200" y1="88" x2="200" y2="96" stroke="#2b3a4a" stroke-width="1.6"/>
<text x="200" y="111" font-size="14" text-anchor="middle" fill="#1d2733">40</text>
<circle cx="20" cy="83" r="4.4" fill="#1f5fae" fill-opacity="0.75"/>
<circle cx="60" cy="83" r="4.4" fill="#1f5fae" fill-opacity="0.75"/>
<circle cx="100" cy="83" r="4.4" fill="#1f5fae" fill-opacity="0.75"/>
<circle cx="140" cy="83" r="4.4" fill="#1f5fae" fill-opacity="0.75"/>
<circle cx="180" cy="83" r="4.4" fill="#1f5fae" fill-opacity="0.75"/>
<text x="242" y="83" font-size="14" text-anchor="end" fill="#1d2733">poäng</text>
</svg>

Den streckade linjen visar medelvärdet, 20 poäng.
:::

::: formel "Variationsbredd"
**Variationsbredden** är skillnaden mellan det största och det minsta värdet:

$$
\text{största värdet} - \text{minsta värdet}
$$
:::

Aminas variationsbredd är $24 - 16 = 8$ poäng och Eriks är $36 - 4 = 32$ poäng.

Variationsbredden bygger bara på två av värdena. Ett enda extremvärde kan därför ändra den mycket.

## Kvartiler

**Kvartilerna** delar värdena i fyra ungefär lika stora delar. Skriv först värdena i
storleksordning och bestäm medianen. Dela sedan värdena i en nedre och en övre halva.

- **Udda antal:** medianen är ett av värdena. Den räknas inte med i någon av halvorna.
- **Jämnt antal:** halvorna är lika stora och alla värden är med.

::: figur
<svg viewBox="-3 -51 238 176" width="328" height="243" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="Överst sju värden: 2, 4, 5 i nedre halvan, 8 i mitten och 9, 13, 14 i övre halvan. Underst åtta värden: 3, 5, 7, 8 i nedre halvan och 10, 13, 15, 20 i övre halvan.">
<text x="0" y="-36" font-size="14" text-anchor="start" fill="#1d2733" font-weight="600">Udda antal: mitten är 8</text>
<rect x="0" y="-22" width="81" height="30" rx="5" fill="#cfe0f3" stroke="#1f5fae" stroke-width="1.4"/>
<text x="40.5" y="26" font-size="14" text-anchor="middle" fill="#1f5fae">nedre halvan</text>
<rect x="116" y="-22" width="81" height="30" rx="5" fill="#cfe0f3" stroke="#1f5fae" stroke-width="1.4"/>
<text x="156.5" y="26" font-size="14" text-anchor="middle" fill="#1f5fae">övre halvan</text>
<text x="13.5" y="-1" font-size="14" text-anchor="middle" fill="#1d2733">2</text>
<text x="40.5" y="-1" font-size="14" text-anchor="middle" fill="#1d2733">4</text>
<text x="67.5" y="-1" font-size="14" text-anchor="middle" fill="#1d2733">5</text>
<text x="98.5" y="-1" font-size="14" text-anchor="middle" fill="#c2410c" font-weight="700">8</text>
<text x="129.5" y="-1" font-size="14" text-anchor="middle" fill="#1d2733">9</text>
<text x="156.5" y="-1" font-size="14" text-anchor="middle" fill="#1d2733">13</text>
<text x="183.5" y="-1" font-size="14" text-anchor="middle" fill="#1d2733">14</text>
<text x="0" y="60" font-size="14" text-anchor="start" fill="#1d2733" font-weight="600">Jämnt antal: två lika halvor</text>
<rect x="0" y="74" width="108" height="30" rx="5" fill="#cfe0f3" stroke="#1f5fae" stroke-width="1.4"/>
<text x="54" y="122" font-size="14" text-anchor="middle" fill="#1f5fae">nedre halvan</text>
<rect x="122" y="74" width="108" height="30" rx="5" fill="#cfe0f3" stroke="#1f5fae" stroke-width="1.4"/>
<text x="176" y="122" font-size="14" text-anchor="middle" fill="#1f5fae">övre halvan</text>
<text x="13.5" y="95" font-size="14" text-anchor="middle" fill="#1d2733">3</text>
<text x="40.5" y="95" font-size="14" text-anchor="middle" fill="#1d2733">5</text>
<text x="67.5" y="95" font-size="14" text-anchor="middle" fill="#1d2733">7</text>
<text x="94.5" y="95" font-size="14" text-anchor="middle" fill="#1d2733">8</text>
<text x="135.5" y="95" font-size="14" text-anchor="middle" fill="#1d2733">10</text>
<text x="162.5" y="95" font-size="14" text-anchor="middle" fill="#1d2733">13</text>
<text x="189.5" y="95" font-size="14" text-anchor="middle" fill="#1d2733">15</text>
<text x="216.5" y="95" font-size="14" text-anchor="middle" fill="#1d2733">20</text>
</svg>
:::

::: formel "Kvartiler och kvartilavstånd"
- **Nedre kvartilen** $Q_1$ är medianen av den nedre halvan.
- **Övre kvartilen** $Q_3$ är medianen av den övre halvan.
- **Kvartilavståndet** är $Q_3 - Q_1$.
:::

Mellan $Q_1$ och $Q_3$ ligger ungefär hälften av värdena, de som är närmast mitten.
Kvartilavståndet påverkas därför lite eller inte alls av ett extremvärde.

::: exempel "Exempel 1 — Median och kvartiler (Grund)"
hjälpmedel: utan
**Bestäm medianen, kvartilerna och kvartilavståndet för värdena<br>a) 9, 4, 14, 2, 8, 5 och 13&emsp;&emsp;b) 3, 5, 7, 8, 10, 13, 15 och 20**

::: handskrift
typ: ma2a-kvartiler
:::

::: textlosning
**a)** Vi skriver värdena i storleksordning:

2, 4, 5, **8**, 9, 13, 14

Antalet är udda. Medianen är värdet i mitten, 8. Den räknas inte med i halvorna.

Nedre halvan är 2, **4**, 5. Mitten är $Q_1 = 4$.

Övre halvan är 9, **13**, 14. Mitten är $Q_3 = 13$.

Kvartilavståndet är

$$
Q_3 - Q_1 = 13 - 4 = 9
$$

**Svar:** Medianen är 8, $Q_1 = 4$, $Q_3 = 13$ och kvartilavståndet 9.

**b)** Värdena står redan i storleksordning. Antalet är jämnt, så medianen är medelvärdet av de två mittersta:

$$
\dfrac{8 + 10}{2} = 9
$$

Nedre halvan är 3, **5, 7,** 8. Två värden står i mitten:

$$
Q_1 = \dfrac{5 + 7}{2} = 6
$$

Övre halvan är 10, **13, 15,** 20. Två värden står i mitten:

$$
Q_3 = \dfrac{13 + 15}{2} = 14
$$

Kvartilavståndet är

$$
Q_3 - Q_1 = 14 - 6 = 8
$$

**Svar:** Medianen är 9, $Q_1 = 6$, $Q_3 = 14$ och kvartilavståndet 8.
:::
:::

## Lådagram

Ett **lådagram** visar fem värden på en tallinje: det minsta värdet, $Q_1$, medianen, $Q_3$ och det
största värdet. Figuren visar värdena i exempel 1b.

::: figur
<svg viewBox="-14 -86 250 112" width="345" height="155" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="Lådagram på en tallinje från 0 till 20. Minsta värdet är 3, nedre kvartilen 6, medianen 9, övre kvartilen 14 och största värdet 20.">
<line x1="0" y1="0" x2="0" y2="-63" stroke="rgba(31,37,48,0.17)" stroke-width="1"/>
<line x1="21" y1="0" x2="21" y2="-63" stroke="rgba(31,37,48,0.17)" stroke-width="1"/>
<line x1="42" y1="0" x2="42" y2="-63" stroke="rgba(31,37,48,0.17)" stroke-width="1"/>
<line x1="63" y1="0" x2="63" y2="-63" stroke="rgba(31,37,48,0.17)" stroke-width="1"/>
<line x1="84" y1="0" x2="84" y2="-63" stroke="rgba(31,37,48,0.17)" stroke-width="1"/>
<line x1="105" y1="0" x2="105" y2="-63" stroke="rgba(31,37,48,0.17)" stroke-width="1"/>
<line x1="126" y1="0" x2="126" y2="-63" stroke="rgba(31,37,48,0.17)" stroke-width="1"/>
<line x1="147" y1="0" x2="147" y2="-63" stroke="rgba(31,37,48,0.17)" stroke-width="1"/>
<line x1="168" y1="0" x2="168" y2="-63" stroke="rgba(31,37,48,0.17)" stroke-width="1"/>
<line x1="189" y1="0" x2="189" y2="-63" stroke="rgba(31,37,48,0.17)" stroke-width="1"/>
<line x1="210" y1="0" x2="210" y2="-63" stroke="rgba(31,37,48,0.17)" stroke-width="1"/>
<line x1="31.5" y1="-46" x2="63" y2="-46" stroke="#2b3a4a" stroke-width="2"/>
<line x1="147" y1="-46" x2="210" y2="-46" stroke="#2b3a4a" stroke-width="2"/>
<line x1="31.5" y1="-54" x2="31.5" y2="-38" stroke="#2b3a4a" stroke-width="2"/>
<line x1="210" y1="-54" x2="210" y2="-38" stroke="#2b3a4a" stroke-width="2"/>
<rect x="63" y="-59" width="84" height="26" fill="#cfe0f3" stroke="#1f5fae" stroke-width="2"/>
<line x1="94.5" y1="-59" x2="94.5" y2="-33" stroke="#c2410c" stroke-width="2.6"/>
<text x="31.5" y="-71" font-size="14" text-anchor="middle" fill="#1d2733">minsta</text>
<text x="63" y="-18" font-size="14" text-anchor="middle" fill="#1d2733"><tspan font-style="italic">Q</tspan>₁</text>
<text x="94.5" y="-71" font-size="14" text-anchor="middle" fill="#c2410c">median</text>
<text x="147" y="-18" font-size="14" text-anchor="middle" fill="#1d2733"><tspan font-style="italic">Q</tspan>₃</text>
<text x="210" y="-71" font-size="14" text-anchor="middle" fill="#1d2733">största</text>
<line x1="0" y1="0" x2="224" y2="0" stroke="#2b3a4a" stroke-width="1.6"/>
<polygon points="232,0 223,-4.5 223,4.5" fill="#2b3a4a"/>
<line x1="0" y1="-4" x2="0" y2="4" stroke="#2b3a4a" stroke-width="1.6"/>
<text x="0" y="20" font-size="14" text-anchor="middle" fill="#1d2733">0</text>
<line x1="21" y1="-4" x2="21" y2="4" stroke="#2b3a4a" stroke-width="1.6"/>
<text x="21" y="20" font-size="14" text-anchor="middle" fill="#1d2733">2</text>
<line x1="42" y1="-4" x2="42" y2="4" stroke="#2b3a4a" stroke-width="1.6"/>
<text x="42" y="20" font-size="14" text-anchor="middle" fill="#1d2733">4</text>
<line x1="63" y1="-4" x2="63" y2="4" stroke="#2b3a4a" stroke-width="1.6"/>
<text x="63" y="20" font-size="14" text-anchor="middle" fill="#1d2733">6</text>
<line x1="84" y1="-4" x2="84" y2="4" stroke="#2b3a4a" stroke-width="1.6"/>
<text x="84" y="20" font-size="14" text-anchor="middle" fill="#1d2733">8</text>
<line x1="105" y1="-4" x2="105" y2="4" stroke="#2b3a4a" stroke-width="1.6"/>
<text x="105" y="20" font-size="14" text-anchor="middle" fill="#1d2733">10</text>
<line x1="126" y1="-4" x2="126" y2="4" stroke="#2b3a4a" stroke-width="1.6"/>
<text x="126" y="20" font-size="14" text-anchor="middle" fill="#1d2733">12</text>
<line x1="147" y1="-4" x2="147" y2="4" stroke="#2b3a4a" stroke-width="1.6"/>
<text x="147" y="20" font-size="14" text-anchor="middle" fill="#1d2733">14</text>
<line x1="168" y1="-4" x2="168" y2="4" stroke="#2b3a4a" stroke-width="1.6"/>
<text x="168" y="20" font-size="14" text-anchor="middle" fill="#1d2733">16</text>
<line x1="189" y1="-4" x2="189" y2="4" stroke="#2b3a4a" stroke-width="1.6"/>
<text x="189" y="20" font-size="14" text-anchor="middle" fill="#1d2733">18</text>
<line x1="210" y1="-4" x2="210" y2="4" stroke="#2b3a4a" stroke-width="1.6"/>
<text x="210" y="20" font-size="14" text-anchor="middle" fill="#1d2733">20</text>
</svg>

Lådan går från 6 till 14. Strecket i lådan är medianen, 9.
:::

De fem värdena delar lådagrammet i fyra delar. Varje del innehåller **ungefär 25 % av värdena**.

- En lång del betyder att värdena är utspridda, inte att de är fler.
- **Lådans längd** är kvartilavståndet.
- **Hela lådagrammets längd** är variationsbredden.

::: exempel "Exempel 2 — Jämföra två lådagram (Mellan)"
hjälpmedel: utan
::: variant standard
**Lådagrammen visar restiden med två busslinjer, A och B, under en månad.<br>a) Bestäm medianen för linje A och för linje B.<br>b) Bestäm kvartilavståndet för linje A och för linje B.<br>c) För vilken linje varierar restiden mest? Motivera.<br>d) Ungefär hur många procent av resorna med linje B tog minst 24 minuter?**

::: figur
<svg viewBox="-9 -128 245 154" width="338" height="213" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="Två lådagram. Linje A: minsta värdet 24, nedre kvartilen 26, medianen 28, övre kvartilen 30 och största värdet 34 minuter. Linje B: minsta värdet 20, nedre kvartilen 24, medianen 30, övre kvartilen 34 och största värdet 38 minuter.">
<line x1="0" y1="0" x2="0" y2="-111" stroke="rgba(31,37,48,0.17)" stroke-width="1"/>
<line x1="20" y1="0" x2="20" y2="-111" stroke="rgba(31,37,48,0.17)" stroke-width="1"/>
<line x1="40" y1="0" x2="40" y2="-111" stroke="rgba(31,37,48,0.17)" stroke-width="1"/>
<line x1="60" y1="0" x2="60" y2="-111" stroke="rgba(31,37,48,0.17)" stroke-width="1"/>
<line x1="80" y1="0" x2="80" y2="-111" stroke="rgba(31,37,48,0.17)" stroke-width="1"/>
<line x1="100" y1="0" x2="100" y2="-111" stroke="rgba(31,37,48,0.17)" stroke-width="1"/>
<line x1="120" y1="0" x2="120" y2="-111" stroke="rgba(31,37,48,0.17)" stroke-width="1"/>
<line x1="140" y1="0" x2="140" y2="-111" stroke="rgba(31,37,48,0.17)" stroke-width="1"/>
<line x1="160" y1="0" x2="160" y2="-111" stroke="rgba(31,37,48,0.17)" stroke-width="1"/>
<line x1="180" y1="0" x2="180" y2="-111" stroke="rgba(31,37,48,0.17)" stroke-width="1"/>
<line x1="40" y1="-92" x2="60" y2="-92" stroke="#2b3a4a" stroke-width="2"/>
<line x1="100" y1="-92" x2="140" y2="-92" stroke="#2b3a4a" stroke-width="2"/>
<line x1="40" y1="-100" x2="40" y2="-84" stroke="#2b3a4a" stroke-width="2"/>
<line x1="140" y1="-100" x2="140" y2="-84" stroke="#2b3a4a" stroke-width="2"/>
<rect x="60" y="-105" width="40" height="26" fill="#cfe0f3" stroke="#1f5fae" stroke-width="2"/>
<line x1="80" y1="-105" x2="80" y2="-79" stroke="#c2410c" stroke-width="2.6"/>
<text x="0" y="-113" font-size="14" text-anchor="start" fill="#1d2733" font-weight="600">Linje A</text>
<line x1="0" y1="-34" x2="40" y2="-34" stroke="#2b3a4a" stroke-width="2"/>
<line x1="140" y1="-34" x2="180" y2="-34" stroke="#2b3a4a" stroke-width="2"/>
<line x1="0" y1="-42" x2="0" y2="-26" stroke="#2b3a4a" stroke-width="2"/>
<line x1="180" y1="-42" x2="180" y2="-26" stroke="#2b3a4a" stroke-width="2"/>
<rect x="40" y="-47" width="100" height="26" fill="#cfe0f3" stroke="#1f5fae" stroke-width="2"/>
<line x1="100" y1="-47" x2="100" y2="-21" stroke="#c2410c" stroke-width="2.6"/>
<text x="0" y="-55" font-size="14" text-anchor="start" fill="#1d2733" font-weight="600">Linje B</text>
<line x1="0" y1="0" x2="224" y2="0" stroke="#2b3a4a" stroke-width="1.6"/>
<polygon points="232,0 223,-4.5 223,4.5" fill="#2b3a4a"/>
<line x1="0" y1="-4" x2="0" y2="4" stroke="#2b3a4a" stroke-width="1.6"/>
<text x="0" y="20" font-size="14" text-anchor="middle" fill="#1d2733">20</text>
<line x1="20" y1="-4" x2="20" y2="4" stroke="#2b3a4a" stroke-width="1.6"/>
<text x="20" y="20" font-size="14" text-anchor="middle" fill="#1d2733">22</text>
<line x1="40" y1="-4" x2="40" y2="4" stroke="#2b3a4a" stroke-width="1.6"/>
<text x="40" y="20" font-size="14" text-anchor="middle" fill="#1d2733">24</text>
<line x1="60" y1="-4" x2="60" y2="4" stroke="#2b3a4a" stroke-width="1.6"/>
<text x="60" y="20" font-size="14" text-anchor="middle" fill="#1d2733">26</text>
<line x1="80" y1="-4" x2="80" y2="4" stroke="#2b3a4a" stroke-width="1.6"/>
<text x="80" y="20" font-size="14" text-anchor="middle" fill="#1d2733">28</text>
<line x1="100" y1="-4" x2="100" y2="4" stroke="#2b3a4a" stroke-width="1.6"/>
<text x="100" y="20" font-size="14" text-anchor="middle" fill="#1d2733">30</text>
<line x1="120" y1="-4" x2="120" y2="4" stroke="#2b3a4a" stroke-width="1.6"/>
<text x="120" y="20" font-size="14" text-anchor="middle" fill="#1d2733">32</text>
<line x1="140" y1="-4" x2="140" y2="4" stroke="#2b3a4a" stroke-width="1.6"/>
<text x="140" y="20" font-size="14" text-anchor="middle" fill="#1d2733">34</text>
<line x1="160" y1="-4" x2="160" y2="4" stroke="#2b3a4a" stroke-width="1.6"/>
<text x="160" y="20" font-size="14" text-anchor="middle" fill="#1d2733">36</text>
<line x1="180" y1="-4" x2="180" y2="4" stroke="#2b3a4a" stroke-width="1.6"/>
<text x="180" y="20" font-size="14" text-anchor="middle" fill="#1d2733">38</text>
<text x="232" y="-9" font-size="14" text-anchor="end" fill="#1d2733">tid</text>
<text x="232" y="20" font-size="14" text-anchor="end" fill="#1d2733">min</text>
</svg>
:::

::: handskrift
typ: ma2a-ladjamfor
variant: standard
:::

::: textlosning
**a)** Medianen är det röda strecket inne i lådan. Vi läser av det på axeln: 28 för A och 30 för B.

**Svar:** 28 minuter för linje A och 30 minuter för linje B

**b)** Lådan går från $Q_1$ till $Q_3$. Kvartilavståndet är lådans längd, $Q_3 - Q_1$.

A: $30 - 26 = 4$

B: $34 - 24 = 10$

**Svar:** 4 minuter för linje A och 10 minuter för linje B

**c)** Kvartilavståndet är störst för B, 10 mot 4. Variationsbredden är också störst för B:

A: $34 - 24 = 10$

B: $38 - 20 = 18$

**Svar:** Linje B, eftersom både kvartilavståndet och variationsbredden är störst där.

**d)** 24 är nedre kvartilen för B. Till höger om den ligger tre av de fyra delarna. Varje del innehåller ungefär 25 % av värdena:

$$
3 \cdot 25\ \% = 75\ \%
$$

**Svar:** Ungefär 75 %
:::
:::

::: variant barn
**Lådagrammen visar åldern på besökarna på två fritidsgårdar, A och B.<br>a) Bestäm medianen för gård A och för gård B.<br>b) Bestäm kvartilavståndet för gård A och för gård B.<br>c) På vilken gård varierar åldern mest? Motivera.<br>d) Ungefär hur många procent av besökarna på gård B är minst 12 år?**

::: figur
<svg viewBox="-9 -128 245 154" width="338" height="213" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="Två lådagram. Gård A: minsta värdet 12, nedre kvartilen 13, medianen 14, övre kvartilen 15 och största värdet 17 år. Gård B: minsta värdet 10, nedre kvartilen 12, medianen 15, övre kvartilen 17 och största värdet 19 år.">
<line x1="0" y1="0" x2="0" y2="-111" stroke="rgba(31,37,48,0.17)" stroke-width="1"/>
<line x1="20" y1="0" x2="20" y2="-111" stroke="rgba(31,37,48,0.17)" stroke-width="1"/>
<line x1="40" y1="0" x2="40" y2="-111" stroke="rgba(31,37,48,0.17)" stroke-width="1"/>
<line x1="60" y1="0" x2="60" y2="-111" stroke="rgba(31,37,48,0.17)" stroke-width="1"/>
<line x1="80" y1="0" x2="80" y2="-111" stroke="rgba(31,37,48,0.17)" stroke-width="1"/>
<line x1="100" y1="0" x2="100" y2="-111" stroke="rgba(31,37,48,0.17)" stroke-width="1"/>
<line x1="120" y1="0" x2="120" y2="-111" stroke="rgba(31,37,48,0.17)" stroke-width="1"/>
<line x1="140" y1="0" x2="140" y2="-111" stroke="rgba(31,37,48,0.17)" stroke-width="1"/>
<line x1="160" y1="0" x2="160" y2="-111" stroke="rgba(31,37,48,0.17)" stroke-width="1"/>
<line x1="180" y1="0" x2="180" y2="-111" stroke="rgba(31,37,48,0.17)" stroke-width="1"/>
<line x1="40" y1="-92" x2="60" y2="-92" stroke="#2b3a4a" stroke-width="2"/>
<line x1="100" y1="-92" x2="140" y2="-92" stroke="#2b3a4a" stroke-width="2"/>
<line x1="40" y1="-100" x2="40" y2="-84" stroke="#2b3a4a" stroke-width="2"/>
<line x1="140" y1="-100" x2="140" y2="-84" stroke="#2b3a4a" stroke-width="2"/>
<rect x="60" y="-105" width="40" height="26" fill="#cfe0f3" stroke="#1f5fae" stroke-width="2"/>
<line x1="80" y1="-105" x2="80" y2="-79" stroke="#c2410c" stroke-width="2.6"/>
<text x="0" y="-113" font-size="14" text-anchor="start" fill="#1d2733" font-weight="600">Gård A</text>
<line x1="0" y1="-34" x2="40" y2="-34" stroke="#2b3a4a" stroke-width="2"/>
<line x1="140" y1="-34" x2="180" y2="-34" stroke="#2b3a4a" stroke-width="2"/>
<line x1="0" y1="-42" x2="0" y2="-26" stroke="#2b3a4a" stroke-width="2"/>
<line x1="180" y1="-42" x2="180" y2="-26" stroke="#2b3a4a" stroke-width="2"/>
<rect x="40" y="-47" width="100" height="26" fill="#cfe0f3" stroke="#1f5fae" stroke-width="2"/>
<line x1="100" y1="-47" x2="100" y2="-21" stroke="#c2410c" stroke-width="2.6"/>
<text x="0" y="-55" font-size="14" text-anchor="start" fill="#1d2733" font-weight="600">Gård B</text>
<line x1="0" y1="0" x2="224" y2="0" stroke="#2b3a4a" stroke-width="1.6"/>
<polygon points="232,0 223,-4.5 223,4.5" fill="#2b3a4a"/>
<line x1="0" y1="-4" x2="0" y2="4" stroke="#2b3a4a" stroke-width="1.6"/>
<text x="0" y="20" font-size="14" text-anchor="middle" fill="#1d2733">10</text>
<line x1="20" y1="-4" x2="20" y2="4" stroke="#2b3a4a" stroke-width="1.6"/>
<text x="20" y="20" font-size="14" text-anchor="middle" fill="#1d2733">11</text>
<line x1="40" y1="-4" x2="40" y2="4" stroke="#2b3a4a" stroke-width="1.6"/>
<text x="40" y="20" font-size="14" text-anchor="middle" fill="#1d2733">12</text>
<line x1="60" y1="-4" x2="60" y2="4" stroke="#2b3a4a" stroke-width="1.6"/>
<text x="60" y="20" font-size="14" text-anchor="middle" fill="#1d2733">13</text>
<line x1="80" y1="-4" x2="80" y2="4" stroke="#2b3a4a" stroke-width="1.6"/>
<text x="80" y="20" font-size="14" text-anchor="middle" fill="#1d2733">14</text>
<line x1="100" y1="-4" x2="100" y2="4" stroke="#2b3a4a" stroke-width="1.6"/>
<text x="100" y="20" font-size="14" text-anchor="middle" fill="#1d2733">15</text>
<line x1="120" y1="-4" x2="120" y2="4" stroke="#2b3a4a" stroke-width="1.6"/>
<text x="120" y="20" font-size="14" text-anchor="middle" fill="#1d2733">16</text>
<line x1="140" y1="-4" x2="140" y2="4" stroke="#2b3a4a" stroke-width="1.6"/>
<text x="140" y="20" font-size="14" text-anchor="middle" fill="#1d2733">17</text>
<line x1="160" y1="-4" x2="160" y2="4" stroke="#2b3a4a" stroke-width="1.6"/>
<text x="160" y="20" font-size="14" text-anchor="middle" fill="#1d2733">18</text>
<line x1="180" y1="-4" x2="180" y2="4" stroke="#2b3a4a" stroke-width="1.6"/>
<text x="180" y="20" font-size="14" text-anchor="middle" fill="#1d2733">19</text>
<text x="232" y="-9" font-size="14" text-anchor="end" fill="#1d2733">ålder</text>
<text x="232" y="20" font-size="14" text-anchor="end" fill="#1d2733">år</text>
</svg>
:::

::: handskrift
typ: ma2a-ladjamfor
variant: barn
:::

::: textlosning
**a)** Medianen är det röda strecket inne i lådan. Vi läser av det på axeln: 14 för A och 15 för B.

**Svar:** 14 år för gård A och 15 år för gård B

**b)** Lådan går från $Q_1$ till $Q_3$. Kvartilavståndet är lådans längd, $Q_3 - Q_1$.

A: $15 - 13 = 2$

B: $17 - 12 = 5$

**Svar:** 2 år för gård A och 5 år för gård B

**c)** Kvartilavståndet är störst för B, 5 mot 2. Variationsbredden är också störst för B:

A: $17 - 12 = 5$

B: $19 - 10 = 9$

**Svar:** På gård B, eftersom både kvartilavståndet och variationsbredden är störst där.

**d)** 12 är nedre kvartilen för B. Till höger om den ligger tre av de fyra delarna. Varje del innehåller ungefär 25 % av värdena:

$$
3 \cdot 25\ \% = 75\ \%
$$

**Svar:** Ungefär 75 %
:::
:::

::: variant bygg
**Lådagrammen visar leveranstiden för virke från två leverantörer, A och B.<br>a) Bestäm medianen för leverantör A och för leverantör B.<br>b) Bestäm kvartilavståndet för leverantör A och för leverantör B.<br>c) För vilken leverantör varierar leveranstiden mest? Motivera.<br>d) Ungefär hur många procent av leveranserna från B tog minst 3 dagar?**

::: figur
<svg viewBox="-9 -128 245 154" width="338" height="213" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="Två lådagram. Leverantör A: minsta värdet 3, nedre kvartilen 4, medianen 5, övre kvartilen 6 och största värdet 8 dagar. Leverantör B: minsta värdet 1, nedre kvartilen 3, medianen 6, övre kvartilen 8 och största värdet 10 dagar.">
<line x1="0" y1="0" x2="0" y2="-111" stroke="rgba(31,37,48,0.17)" stroke-width="1"/>
<line x1="20" y1="0" x2="20" y2="-111" stroke="rgba(31,37,48,0.17)" stroke-width="1"/>
<line x1="40" y1="0" x2="40" y2="-111" stroke="rgba(31,37,48,0.17)" stroke-width="1"/>
<line x1="60" y1="0" x2="60" y2="-111" stroke="rgba(31,37,48,0.17)" stroke-width="1"/>
<line x1="80" y1="0" x2="80" y2="-111" stroke="rgba(31,37,48,0.17)" stroke-width="1"/>
<line x1="100" y1="0" x2="100" y2="-111" stroke="rgba(31,37,48,0.17)" stroke-width="1"/>
<line x1="120" y1="0" x2="120" y2="-111" stroke="rgba(31,37,48,0.17)" stroke-width="1"/>
<line x1="140" y1="0" x2="140" y2="-111" stroke="rgba(31,37,48,0.17)" stroke-width="1"/>
<line x1="160" y1="0" x2="160" y2="-111" stroke="rgba(31,37,48,0.17)" stroke-width="1"/>
<line x1="180" y1="0" x2="180" y2="-111" stroke="rgba(31,37,48,0.17)" stroke-width="1"/>
<line x1="40" y1="-92" x2="60" y2="-92" stroke="#2b3a4a" stroke-width="2"/>
<line x1="100" y1="-92" x2="140" y2="-92" stroke="#2b3a4a" stroke-width="2"/>
<line x1="40" y1="-100" x2="40" y2="-84" stroke="#2b3a4a" stroke-width="2"/>
<line x1="140" y1="-100" x2="140" y2="-84" stroke="#2b3a4a" stroke-width="2"/>
<rect x="60" y="-105" width="40" height="26" fill="#cfe0f3" stroke="#1f5fae" stroke-width="2"/>
<line x1="80" y1="-105" x2="80" y2="-79" stroke="#c2410c" stroke-width="2.6"/>
<text x="0" y="-113" font-size="14" text-anchor="start" fill="#1d2733" font-weight="600">Leverantör A</text>
<line x1="0" y1="-34" x2="40" y2="-34" stroke="#2b3a4a" stroke-width="2"/>
<line x1="140" y1="-34" x2="180" y2="-34" stroke="#2b3a4a" stroke-width="2"/>
<line x1="0" y1="-42" x2="0" y2="-26" stroke="#2b3a4a" stroke-width="2"/>
<line x1="180" y1="-42" x2="180" y2="-26" stroke="#2b3a4a" stroke-width="2"/>
<rect x="40" y="-47" width="100" height="26" fill="#cfe0f3" stroke="#1f5fae" stroke-width="2"/>
<line x1="100" y1="-47" x2="100" y2="-21" stroke="#c2410c" stroke-width="2.6"/>
<text x="0" y="-55" font-size="14" text-anchor="start" fill="#1d2733" font-weight="600">Leverantör B</text>
<line x1="0" y1="0" x2="224" y2="0" stroke="#2b3a4a" stroke-width="1.6"/>
<polygon points="232,0 223,-4.5 223,4.5" fill="#2b3a4a"/>
<line x1="0" y1="-4" x2="0" y2="4" stroke="#2b3a4a" stroke-width="1.6"/>
<text x="0" y="20" font-size="14" text-anchor="middle" fill="#1d2733">1</text>
<line x1="20" y1="-4" x2="20" y2="4" stroke="#2b3a4a" stroke-width="1.6"/>
<text x="20" y="20" font-size="14" text-anchor="middle" fill="#1d2733">2</text>
<line x1="40" y1="-4" x2="40" y2="4" stroke="#2b3a4a" stroke-width="1.6"/>
<text x="40" y="20" font-size="14" text-anchor="middle" fill="#1d2733">3</text>
<line x1="60" y1="-4" x2="60" y2="4" stroke="#2b3a4a" stroke-width="1.6"/>
<text x="60" y="20" font-size="14" text-anchor="middle" fill="#1d2733">4</text>
<line x1="80" y1="-4" x2="80" y2="4" stroke="#2b3a4a" stroke-width="1.6"/>
<text x="80" y="20" font-size="14" text-anchor="middle" fill="#1d2733">5</text>
<line x1="100" y1="-4" x2="100" y2="4" stroke="#2b3a4a" stroke-width="1.6"/>
<text x="100" y="20" font-size="14" text-anchor="middle" fill="#1d2733">6</text>
<line x1="120" y1="-4" x2="120" y2="4" stroke="#2b3a4a" stroke-width="1.6"/>
<text x="120" y="20" font-size="14" text-anchor="middle" fill="#1d2733">7</text>
<line x1="140" y1="-4" x2="140" y2="4" stroke="#2b3a4a" stroke-width="1.6"/>
<text x="140" y="20" font-size="14" text-anchor="middle" fill="#1d2733">8</text>
<line x1="160" y1="-4" x2="160" y2="4" stroke="#2b3a4a" stroke-width="1.6"/>
<text x="160" y="20" font-size="14" text-anchor="middle" fill="#1d2733">9</text>
<line x1="180" y1="-4" x2="180" y2="4" stroke="#2b3a4a" stroke-width="1.6"/>
<text x="180" y="20" font-size="14" text-anchor="middle" fill="#1d2733">10</text>
<text x="232" y="-9" font-size="14" text-anchor="end" fill="#1d2733">tid</text>
<text x="232" y="20" font-size="14" text-anchor="end" fill="#1d2733">dagar</text>
</svg>
:::

::: handskrift
typ: ma2a-ladjamfor
variant: bygg
:::

::: textlosning
**a)** Medianen är det röda strecket inne i lådan. Vi läser av det på axeln: 5 för A och 6 för B.

**Svar:** 5 dagar för leverantör A och 6 dagar för leverantör B

**b)** Lådan går från $Q_1$ till $Q_3$. Kvartilavståndet är lådans längd, $Q_3 - Q_1$.

A: $6 - 4 = 2$

B: $8 - 3 = 5$

**Svar:** 2 dagar för leverantör A och 5 dagar för leverantör B

**c)** Kvartilavståndet är störst för B, 5 mot 2. Variationsbredden är också störst för B:

A: $8 - 3 = 5$

B: $10 - 1 = 9$

**Svar:** Leverantör B, eftersom både kvartilavståndet och variationsbredden är störst där.

**d)** 3 är nedre kvartilen för B. Till höger om den ligger tre av de fyra delarna. Varje del innehåller ungefär 25 % av värdena:

$$
3 \cdot 25\ \% = 75\ \%
$$

**Svar:** Ungefär 75 %
:::
:::

::: variant el
**Lådagrammen visar hur länge batteriet höll i brandvarnare från två tillverkare, A och B.<br>a) Bestäm medianen för tillverkare A och för tillverkare B.<br>b) Bestäm kvartilavståndet för tillverkare A och för tillverkare B.<br>c) För vilken tillverkare varierar tiden mest? Motivera.<br>d) Ungefär hur många procent av batterierna från B höll i minst 6 år?**

::: figur
<svg viewBox="-9 -128 245 154" width="338" height="213" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="Två lådagram. Tillverkare A: minsta värdet 6, nedre kvartilen 7, medianen 8, övre kvartilen 9 och största värdet 11 år. Tillverkare B: minsta värdet 4, nedre kvartilen 6, medianen 9, övre kvartilen 11 och största värdet 13 år.">
<line x1="0" y1="0" x2="0" y2="-111" stroke="rgba(31,37,48,0.17)" stroke-width="1"/>
<line x1="20" y1="0" x2="20" y2="-111" stroke="rgba(31,37,48,0.17)" stroke-width="1"/>
<line x1="40" y1="0" x2="40" y2="-111" stroke="rgba(31,37,48,0.17)" stroke-width="1"/>
<line x1="60" y1="0" x2="60" y2="-111" stroke="rgba(31,37,48,0.17)" stroke-width="1"/>
<line x1="80" y1="0" x2="80" y2="-111" stroke="rgba(31,37,48,0.17)" stroke-width="1"/>
<line x1="100" y1="0" x2="100" y2="-111" stroke="rgba(31,37,48,0.17)" stroke-width="1"/>
<line x1="120" y1="0" x2="120" y2="-111" stroke="rgba(31,37,48,0.17)" stroke-width="1"/>
<line x1="140" y1="0" x2="140" y2="-111" stroke="rgba(31,37,48,0.17)" stroke-width="1"/>
<line x1="160" y1="0" x2="160" y2="-111" stroke="rgba(31,37,48,0.17)" stroke-width="1"/>
<line x1="180" y1="0" x2="180" y2="-111" stroke="rgba(31,37,48,0.17)" stroke-width="1"/>
<line x1="40" y1="-92" x2="60" y2="-92" stroke="#2b3a4a" stroke-width="2"/>
<line x1="100" y1="-92" x2="140" y2="-92" stroke="#2b3a4a" stroke-width="2"/>
<line x1="40" y1="-100" x2="40" y2="-84" stroke="#2b3a4a" stroke-width="2"/>
<line x1="140" y1="-100" x2="140" y2="-84" stroke="#2b3a4a" stroke-width="2"/>
<rect x="60" y="-105" width="40" height="26" fill="#cfe0f3" stroke="#1f5fae" stroke-width="2"/>
<line x1="80" y1="-105" x2="80" y2="-79" stroke="#c2410c" stroke-width="2.6"/>
<text x="0" y="-113" font-size="14" text-anchor="start" fill="#1d2733" font-weight="600">Tillverkare A</text>
<line x1="0" y1="-34" x2="40" y2="-34" stroke="#2b3a4a" stroke-width="2"/>
<line x1="140" y1="-34" x2="180" y2="-34" stroke="#2b3a4a" stroke-width="2"/>
<line x1="0" y1="-42" x2="0" y2="-26" stroke="#2b3a4a" stroke-width="2"/>
<line x1="180" y1="-42" x2="180" y2="-26" stroke="#2b3a4a" stroke-width="2"/>
<rect x="40" y="-47" width="100" height="26" fill="#cfe0f3" stroke="#1f5fae" stroke-width="2"/>
<line x1="100" y1="-47" x2="100" y2="-21" stroke="#c2410c" stroke-width="2.6"/>
<text x="0" y="-55" font-size="14" text-anchor="start" fill="#1d2733" font-weight="600">Tillverkare B</text>
<line x1="0" y1="0" x2="224" y2="0" stroke="#2b3a4a" stroke-width="1.6"/>
<polygon points="232,0 223,-4.5 223,4.5" fill="#2b3a4a"/>
<line x1="0" y1="-4" x2="0" y2="4" stroke="#2b3a4a" stroke-width="1.6"/>
<text x="0" y="20" font-size="14" text-anchor="middle" fill="#1d2733">4</text>
<line x1="20" y1="-4" x2="20" y2="4" stroke="#2b3a4a" stroke-width="1.6"/>
<text x="20" y="20" font-size="14" text-anchor="middle" fill="#1d2733">5</text>
<line x1="40" y1="-4" x2="40" y2="4" stroke="#2b3a4a" stroke-width="1.6"/>
<text x="40" y="20" font-size="14" text-anchor="middle" fill="#1d2733">6</text>
<line x1="60" y1="-4" x2="60" y2="4" stroke="#2b3a4a" stroke-width="1.6"/>
<text x="60" y="20" font-size="14" text-anchor="middle" fill="#1d2733">7</text>
<line x1="80" y1="-4" x2="80" y2="4" stroke="#2b3a4a" stroke-width="1.6"/>
<text x="80" y="20" font-size="14" text-anchor="middle" fill="#1d2733">8</text>
<line x1="100" y1="-4" x2="100" y2="4" stroke="#2b3a4a" stroke-width="1.6"/>
<text x="100" y="20" font-size="14" text-anchor="middle" fill="#1d2733">9</text>
<line x1="120" y1="-4" x2="120" y2="4" stroke="#2b3a4a" stroke-width="1.6"/>
<text x="120" y="20" font-size="14" text-anchor="middle" fill="#1d2733">10</text>
<line x1="140" y1="-4" x2="140" y2="4" stroke="#2b3a4a" stroke-width="1.6"/>
<text x="140" y="20" font-size="14" text-anchor="middle" fill="#1d2733">11</text>
<line x1="160" y1="-4" x2="160" y2="4" stroke="#2b3a4a" stroke-width="1.6"/>
<text x="160" y="20" font-size="14" text-anchor="middle" fill="#1d2733">12</text>
<line x1="180" y1="-4" x2="180" y2="4" stroke="#2b3a4a" stroke-width="1.6"/>
<text x="180" y="20" font-size="14" text-anchor="middle" fill="#1d2733">13</text>
<text x="232" y="-9" font-size="14" text-anchor="end" fill="#1d2733">tid</text>
<text x="232" y="20" font-size="14" text-anchor="end" fill="#1d2733">år</text>
</svg>
:::

::: handskrift
typ: ma2a-ladjamfor
variant: el
:::

::: textlosning
**a)** Medianen är det röda strecket inne i lådan. Vi läser av det på axeln: 8 för A och 9 för B.

**Svar:** 8 år för tillverkare A och 9 år för tillverkare B

**b)** Lådan går från $Q_1$ till $Q_3$. Kvartilavståndet är lådans längd, $Q_3 - Q_1$.

A: $9 - 7 = 2$

B: $11 - 6 = 5$

**Svar:** 2 år för tillverkare A och 5 år för tillverkare B

**c)** Kvartilavståndet är störst för B, 5 mot 2. Variationsbredden är också störst för B:

A: $11 - 6 = 5$

B: $13 - 4 = 9$

**Svar:** Tillverkare B, eftersom både kvartilavståndet och variationsbredden är störst där.

**d)** 6 är nedre kvartilen för B. Till höger om den ligger tre av de fyra delarna. Varje del innehåller ungefär 25 % av värdena:

$$
3 \cdot 25\ \% = 75\ \%
$$

**Svar:** Ungefär 75 %
:::
:::

::: variant fordon
**Lådagrammen visar bromssträckan med två sorters däck, A och B, på våt väg.<br>a) Bestäm medianen för däck A och för däck B.<br>b) Bestäm kvartilavståndet för däck A och för däck B.<br>c) Med vilket däck varierar bromssträckan mest? Motivera.<br>d) Ungefär hur många procent av bromssträckorna med däck B var minst 26 meter?**

::: figur
<svg viewBox="-9 -128 245 154" width="338" height="213" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="Två lådagram. Däck A: minsta värdet 26, nedre kvartilen 28, medianen 30, övre kvartilen 32 och största värdet 36 meter. Däck B: minsta värdet 22, nedre kvartilen 26, medianen 32, övre kvartilen 36 och största värdet 40 meter.">
<line x1="0" y1="0" x2="0" y2="-111" stroke="rgba(31,37,48,0.17)" stroke-width="1"/>
<line x1="20" y1="0" x2="20" y2="-111" stroke="rgba(31,37,48,0.17)" stroke-width="1"/>
<line x1="40" y1="0" x2="40" y2="-111" stroke="rgba(31,37,48,0.17)" stroke-width="1"/>
<line x1="60" y1="0" x2="60" y2="-111" stroke="rgba(31,37,48,0.17)" stroke-width="1"/>
<line x1="80" y1="0" x2="80" y2="-111" stroke="rgba(31,37,48,0.17)" stroke-width="1"/>
<line x1="100" y1="0" x2="100" y2="-111" stroke="rgba(31,37,48,0.17)" stroke-width="1"/>
<line x1="120" y1="0" x2="120" y2="-111" stroke="rgba(31,37,48,0.17)" stroke-width="1"/>
<line x1="140" y1="0" x2="140" y2="-111" stroke="rgba(31,37,48,0.17)" stroke-width="1"/>
<line x1="160" y1="0" x2="160" y2="-111" stroke="rgba(31,37,48,0.17)" stroke-width="1"/>
<line x1="180" y1="0" x2="180" y2="-111" stroke="rgba(31,37,48,0.17)" stroke-width="1"/>
<line x1="40" y1="-92" x2="60" y2="-92" stroke="#2b3a4a" stroke-width="2"/>
<line x1="100" y1="-92" x2="140" y2="-92" stroke="#2b3a4a" stroke-width="2"/>
<line x1="40" y1="-100" x2="40" y2="-84" stroke="#2b3a4a" stroke-width="2"/>
<line x1="140" y1="-100" x2="140" y2="-84" stroke="#2b3a4a" stroke-width="2"/>
<rect x="60" y="-105" width="40" height="26" fill="#cfe0f3" stroke="#1f5fae" stroke-width="2"/>
<line x1="80" y1="-105" x2="80" y2="-79" stroke="#c2410c" stroke-width="2.6"/>
<text x="0" y="-113" font-size="14" text-anchor="start" fill="#1d2733" font-weight="600">Däck A</text>
<line x1="0" y1="-34" x2="40" y2="-34" stroke="#2b3a4a" stroke-width="2"/>
<line x1="140" y1="-34" x2="180" y2="-34" stroke="#2b3a4a" stroke-width="2"/>
<line x1="0" y1="-42" x2="0" y2="-26" stroke="#2b3a4a" stroke-width="2"/>
<line x1="180" y1="-42" x2="180" y2="-26" stroke="#2b3a4a" stroke-width="2"/>
<rect x="40" y="-47" width="100" height="26" fill="#cfe0f3" stroke="#1f5fae" stroke-width="2"/>
<line x1="100" y1="-47" x2="100" y2="-21" stroke="#c2410c" stroke-width="2.6"/>
<text x="0" y="-55" font-size="14" text-anchor="start" fill="#1d2733" font-weight="600">Däck B</text>
<line x1="0" y1="0" x2="224" y2="0" stroke="#2b3a4a" stroke-width="1.6"/>
<polygon points="232,0 223,-4.5 223,4.5" fill="#2b3a4a"/>
<line x1="0" y1="-4" x2="0" y2="4" stroke="#2b3a4a" stroke-width="1.6"/>
<text x="0" y="20" font-size="14" text-anchor="middle" fill="#1d2733">22</text>
<line x1="20" y1="-4" x2="20" y2="4" stroke="#2b3a4a" stroke-width="1.6"/>
<text x="20" y="20" font-size="14" text-anchor="middle" fill="#1d2733">24</text>
<line x1="40" y1="-4" x2="40" y2="4" stroke="#2b3a4a" stroke-width="1.6"/>
<text x="40" y="20" font-size="14" text-anchor="middle" fill="#1d2733">26</text>
<line x1="60" y1="-4" x2="60" y2="4" stroke="#2b3a4a" stroke-width="1.6"/>
<text x="60" y="20" font-size="14" text-anchor="middle" fill="#1d2733">28</text>
<line x1="80" y1="-4" x2="80" y2="4" stroke="#2b3a4a" stroke-width="1.6"/>
<text x="80" y="20" font-size="14" text-anchor="middle" fill="#1d2733">30</text>
<line x1="100" y1="-4" x2="100" y2="4" stroke="#2b3a4a" stroke-width="1.6"/>
<text x="100" y="20" font-size="14" text-anchor="middle" fill="#1d2733">32</text>
<line x1="120" y1="-4" x2="120" y2="4" stroke="#2b3a4a" stroke-width="1.6"/>
<text x="120" y="20" font-size="14" text-anchor="middle" fill="#1d2733">34</text>
<line x1="140" y1="-4" x2="140" y2="4" stroke="#2b3a4a" stroke-width="1.6"/>
<text x="140" y="20" font-size="14" text-anchor="middle" fill="#1d2733">36</text>
<line x1="160" y1="-4" x2="160" y2="4" stroke="#2b3a4a" stroke-width="1.6"/>
<text x="160" y="20" font-size="14" text-anchor="middle" fill="#1d2733">38</text>
<line x1="180" y1="-4" x2="180" y2="4" stroke="#2b3a4a" stroke-width="1.6"/>
<text x="180" y="20" font-size="14" text-anchor="middle" fill="#1d2733">40</text>
<text x="232" y="-9" font-size="14" text-anchor="end" fill="#1d2733">sträcka</text>
<text x="232" y="20" font-size="14" text-anchor="end" fill="#1d2733">m</text>
</svg>
:::

::: handskrift
typ: ma2a-ladjamfor
variant: fordon
:::

::: textlosning
**a)** Medianen är det röda strecket inne i lådan. Vi läser av det på axeln: 30 för A och 32 för B.

**Svar:** 30 meter för däck A och 32 meter för däck B

**b)** Lådan går från $Q_1$ till $Q_3$. Kvartilavståndet är lådans längd, $Q_3 - Q_1$.

A: $32 - 28 = 4$

B: $36 - 26 = 10$

**Svar:** 4 meter för däck A och 10 meter för däck B

**c)** Kvartilavståndet är störst för B, 10 mot 4. Variationsbredden är också störst för B:

A: $36 - 26 = 10$

B: $40 - 22 = 18$

**Svar:** Däck B, eftersom både kvartilavståndet och variationsbredden är störst där.

**d)** 26 är nedre kvartilen för B. Till höger om den ligger tre av de fyra delarna. Varje del innehåller ungefär 25 % av värdena:

$$
3 \cdot 25\ \% = 75\ \%
$$

**Svar:** Ungefär 75 %
:::
:::

::: variant frisor
**Lådagrammen visar väntetiden för kunder utan bokad tid på två salonger, A och B.<br>a) Bestäm medianen för salong A och för salong B.<br>b) Bestäm kvartilavståndet för salong A och för salong B.<br>c) På vilken salong varierar väntetiden mest? Motivera.<br>d) Ungefär hur många procent av kunderna på salong B väntade minst 10 minuter?**

::: figur
<svg viewBox="-9 -128 245 154" width="338" height="213" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="Två lådagram. Salong A: minsta värdet 10, nedre kvartilen 15, medianen 20, övre kvartilen 25 och största värdet 35 minuter. Salong B: minsta värdet 0, nedre kvartilen 10, medianen 25, övre kvartilen 35 och största värdet 45 minuter.">
<line x1="0" y1="0" x2="0" y2="-111" stroke="rgba(31,37,48,0.17)" stroke-width="1"/>
<line x1="20" y1="0" x2="20" y2="-111" stroke="rgba(31,37,48,0.17)" stroke-width="1"/>
<line x1="40" y1="0" x2="40" y2="-111" stroke="rgba(31,37,48,0.17)" stroke-width="1"/>
<line x1="60" y1="0" x2="60" y2="-111" stroke="rgba(31,37,48,0.17)" stroke-width="1"/>
<line x1="80" y1="0" x2="80" y2="-111" stroke="rgba(31,37,48,0.17)" stroke-width="1"/>
<line x1="100" y1="0" x2="100" y2="-111" stroke="rgba(31,37,48,0.17)" stroke-width="1"/>
<line x1="120" y1="0" x2="120" y2="-111" stroke="rgba(31,37,48,0.17)" stroke-width="1"/>
<line x1="140" y1="0" x2="140" y2="-111" stroke="rgba(31,37,48,0.17)" stroke-width="1"/>
<line x1="160" y1="0" x2="160" y2="-111" stroke="rgba(31,37,48,0.17)" stroke-width="1"/>
<line x1="180" y1="0" x2="180" y2="-111" stroke="rgba(31,37,48,0.17)" stroke-width="1"/>
<line x1="40" y1="-92" x2="60" y2="-92" stroke="#2b3a4a" stroke-width="2"/>
<line x1="100" y1="-92" x2="140" y2="-92" stroke="#2b3a4a" stroke-width="2"/>
<line x1="40" y1="-100" x2="40" y2="-84" stroke="#2b3a4a" stroke-width="2"/>
<line x1="140" y1="-100" x2="140" y2="-84" stroke="#2b3a4a" stroke-width="2"/>
<rect x="60" y="-105" width="40" height="26" fill="#cfe0f3" stroke="#1f5fae" stroke-width="2"/>
<line x1="80" y1="-105" x2="80" y2="-79" stroke="#c2410c" stroke-width="2.6"/>
<text x="0" y="-113" font-size="14" text-anchor="start" fill="#1d2733" font-weight="600">Salong A</text>
<line x1="0" y1="-34" x2="40" y2="-34" stroke="#2b3a4a" stroke-width="2"/>
<line x1="140" y1="-34" x2="180" y2="-34" stroke="#2b3a4a" stroke-width="2"/>
<line x1="0" y1="-42" x2="0" y2="-26" stroke="#2b3a4a" stroke-width="2"/>
<line x1="180" y1="-42" x2="180" y2="-26" stroke="#2b3a4a" stroke-width="2"/>
<rect x="40" y="-47" width="100" height="26" fill="#cfe0f3" stroke="#1f5fae" stroke-width="2"/>
<line x1="100" y1="-47" x2="100" y2="-21" stroke="#c2410c" stroke-width="2.6"/>
<text x="0" y="-55" font-size="14" text-anchor="start" fill="#1d2733" font-weight="600">Salong B</text>
<line x1="0" y1="0" x2="224" y2="0" stroke="#2b3a4a" stroke-width="1.6"/>
<polygon points="232,0 223,-4.5 223,4.5" fill="#2b3a4a"/>
<line x1="0" y1="-4" x2="0" y2="4" stroke="#2b3a4a" stroke-width="1.6"/>
<text x="0" y="20" font-size="14" text-anchor="middle" fill="#1d2733">0</text>
<line x1="20" y1="-4" x2="20" y2="4" stroke="#2b3a4a" stroke-width="1.6"/>
<text x="20" y="20" font-size="14" text-anchor="middle" fill="#1d2733">5</text>
<line x1="40" y1="-4" x2="40" y2="4" stroke="#2b3a4a" stroke-width="1.6"/>
<text x="40" y="20" font-size="14" text-anchor="middle" fill="#1d2733">10</text>
<line x1="60" y1="-4" x2="60" y2="4" stroke="#2b3a4a" stroke-width="1.6"/>
<text x="60" y="20" font-size="14" text-anchor="middle" fill="#1d2733">15</text>
<line x1="80" y1="-4" x2="80" y2="4" stroke="#2b3a4a" stroke-width="1.6"/>
<text x="80" y="20" font-size="14" text-anchor="middle" fill="#1d2733">20</text>
<line x1="100" y1="-4" x2="100" y2="4" stroke="#2b3a4a" stroke-width="1.6"/>
<text x="100" y="20" font-size="14" text-anchor="middle" fill="#1d2733">25</text>
<line x1="120" y1="-4" x2="120" y2="4" stroke="#2b3a4a" stroke-width="1.6"/>
<text x="120" y="20" font-size="14" text-anchor="middle" fill="#1d2733">30</text>
<line x1="140" y1="-4" x2="140" y2="4" stroke="#2b3a4a" stroke-width="1.6"/>
<text x="140" y="20" font-size="14" text-anchor="middle" fill="#1d2733">35</text>
<line x1="160" y1="-4" x2="160" y2="4" stroke="#2b3a4a" stroke-width="1.6"/>
<text x="160" y="20" font-size="14" text-anchor="middle" fill="#1d2733">40</text>
<line x1="180" y1="-4" x2="180" y2="4" stroke="#2b3a4a" stroke-width="1.6"/>
<text x="180" y="20" font-size="14" text-anchor="middle" fill="#1d2733">45</text>
<text x="232" y="-9" font-size="14" text-anchor="end" fill="#1d2733">tid</text>
<text x="232" y="20" font-size="14" text-anchor="end" fill="#1d2733">min</text>
</svg>
:::

::: handskrift
typ: ma2a-ladjamfor
variant: frisor
:::

::: textlosning
**a)** Medianen är det röda strecket inne i lådan. Vi läser av det på axeln: 20 för A och 25 för B.

**Svar:** 20 minuter för salong A och 25 minuter för salong B

**b)** Lådan går från $Q_1$ till $Q_3$. Kvartilavståndet är lådans längd, $Q_3 - Q_1$.

A: $25 - 15 = 10$

B: $35 - 10 = 25$

**Svar:** 10 minuter för salong A och 25 minuter för salong B

**c)** Kvartilavståndet är störst för B, 25 mot 10. Variationsbredden är också störst för B:

A: $35 - 10 = 25$

B: $45 - 0 = 45$

**Svar:** På salong B, eftersom både kvartilavståndet och variationsbredden är störst där.

**d)** 10 är nedre kvartilen för B. Till höger om den ligger tre av de fyra delarna. Varje del innehåller ungefär 25 % av värdena:

$$
3 \cdot 25\ \% = 75\ \%
$$

**Svar:** Ungefär 75 %
:::
:::

::: variant handel
**Lådagrammen visar åldern på kunderna i två butiker, A och B.<br>a) Bestäm medianen för butik A och för butik B.<br>b) Bestäm kvartilavståndet för butik A och för butik B.<br>c) I vilken butik varierar åldern mest? Motivera.<br>d) Ungefär hur många procent av kunderna i butik B är minst 25 år?**

::: figur
<svg viewBox="-9 -128 245 154" width="338" height="213" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="Två lådagram. Butik A: minsta värdet 25, nedre kvartilen 30, medianen 35, övre kvartilen 40 och största värdet 50 år. Butik B: minsta värdet 15, nedre kvartilen 25, medianen 40, övre kvartilen 50 och största värdet 60 år.">
<line x1="0" y1="0" x2="0" y2="-111" stroke="rgba(31,37,48,0.17)" stroke-width="1"/>
<line x1="20" y1="0" x2="20" y2="-111" stroke="rgba(31,37,48,0.17)" stroke-width="1"/>
<line x1="40" y1="0" x2="40" y2="-111" stroke="rgba(31,37,48,0.17)" stroke-width="1"/>
<line x1="60" y1="0" x2="60" y2="-111" stroke="rgba(31,37,48,0.17)" stroke-width="1"/>
<line x1="80" y1="0" x2="80" y2="-111" stroke="rgba(31,37,48,0.17)" stroke-width="1"/>
<line x1="100" y1="0" x2="100" y2="-111" stroke="rgba(31,37,48,0.17)" stroke-width="1"/>
<line x1="120" y1="0" x2="120" y2="-111" stroke="rgba(31,37,48,0.17)" stroke-width="1"/>
<line x1="140" y1="0" x2="140" y2="-111" stroke="rgba(31,37,48,0.17)" stroke-width="1"/>
<line x1="160" y1="0" x2="160" y2="-111" stroke="rgba(31,37,48,0.17)" stroke-width="1"/>
<line x1="180" y1="0" x2="180" y2="-111" stroke="rgba(31,37,48,0.17)" stroke-width="1"/>
<line x1="40" y1="-92" x2="60" y2="-92" stroke="#2b3a4a" stroke-width="2"/>
<line x1="100" y1="-92" x2="140" y2="-92" stroke="#2b3a4a" stroke-width="2"/>
<line x1="40" y1="-100" x2="40" y2="-84" stroke="#2b3a4a" stroke-width="2"/>
<line x1="140" y1="-100" x2="140" y2="-84" stroke="#2b3a4a" stroke-width="2"/>
<rect x="60" y="-105" width="40" height="26" fill="#cfe0f3" stroke="#1f5fae" stroke-width="2"/>
<line x1="80" y1="-105" x2="80" y2="-79" stroke="#c2410c" stroke-width="2.6"/>
<text x="0" y="-113" font-size="14" text-anchor="start" fill="#1d2733" font-weight="600">Butik A</text>
<line x1="0" y1="-34" x2="40" y2="-34" stroke="#2b3a4a" stroke-width="2"/>
<line x1="140" y1="-34" x2="180" y2="-34" stroke="#2b3a4a" stroke-width="2"/>
<line x1="0" y1="-42" x2="0" y2="-26" stroke="#2b3a4a" stroke-width="2"/>
<line x1="180" y1="-42" x2="180" y2="-26" stroke="#2b3a4a" stroke-width="2"/>
<rect x="40" y="-47" width="100" height="26" fill="#cfe0f3" stroke="#1f5fae" stroke-width="2"/>
<line x1="100" y1="-47" x2="100" y2="-21" stroke="#c2410c" stroke-width="2.6"/>
<text x="0" y="-55" font-size="14" text-anchor="start" fill="#1d2733" font-weight="600">Butik B</text>
<line x1="0" y1="0" x2="224" y2="0" stroke="#2b3a4a" stroke-width="1.6"/>
<polygon points="232,0 223,-4.5 223,4.5" fill="#2b3a4a"/>
<line x1="0" y1="-4" x2="0" y2="4" stroke="#2b3a4a" stroke-width="1.6"/>
<text x="0" y="20" font-size="14" text-anchor="middle" fill="#1d2733">15</text>
<line x1="20" y1="-4" x2="20" y2="4" stroke="#2b3a4a" stroke-width="1.6"/>
<text x="20" y="20" font-size="14" text-anchor="middle" fill="#1d2733">20</text>
<line x1="40" y1="-4" x2="40" y2="4" stroke="#2b3a4a" stroke-width="1.6"/>
<text x="40" y="20" font-size="14" text-anchor="middle" fill="#1d2733">25</text>
<line x1="60" y1="-4" x2="60" y2="4" stroke="#2b3a4a" stroke-width="1.6"/>
<text x="60" y="20" font-size="14" text-anchor="middle" fill="#1d2733">30</text>
<line x1="80" y1="-4" x2="80" y2="4" stroke="#2b3a4a" stroke-width="1.6"/>
<text x="80" y="20" font-size="14" text-anchor="middle" fill="#1d2733">35</text>
<line x1="100" y1="-4" x2="100" y2="4" stroke="#2b3a4a" stroke-width="1.6"/>
<text x="100" y="20" font-size="14" text-anchor="middle" fill="#1d2733">40</text>
<line x1="120" y1="-4" x2="120" y2="4" stroke="#2b3a4a" stroke-width="1.6"/>
<text x="120" y="20" font-size="14" text-anchor="middle" fill="#1d2733">45</text>
<line x1="140" y1="-4" x2="140" y2="4" stroke="#2b3a4a" stroke-width="1.6"/>
<text x="140" y="20" font-size="14" text-anchor="middle" fill="#1d2733">50</text>
<line x1="160" y1="-4" x2="160" y2="4" stroke="#2b3a4a" stroke-width="1.6"/>
<text x="160" y="20" font-size="14" text-anchor="middle" fill="#1d2733">55</text>
<line x1="180" y1="-4" x2="180" y2="4" stroke="#2b3a4a" stroke-width="1.6"/>
<text x="180" y="20" font-size="14" text-anchor="middle" fill="#1d2733">60</text>
<text x="232" y="-9" font-size="14" text-anchor="end" fill="#1d2733">ålder</text>
<text x="232" y="20" font-size="14" text-anchor="end" fill="#1d2733">år</text>
</svg>
:::

::: handskrift
typ: ma2a-ladjamfor
variant: handel
:::

::: textlosning
**a)** Medianen är det röda strecket inne i lådan. Vi läser av det på axeln: 35 för A och 40 för B.

**Svar:** 35 år för butik A och 40 år för butik B

**b)** Lådan går från $Q_1$ till $Q_3$. Kvartilavståndet är lådans längd, $Q_3 - Q_1$.

A: $40 - 30 = 10$

B: $50 - 25 = 25$

**Svar:** 10 år för butik A och 25 år för butik B

**c)** Kvartilavståndet är störst för B, 25 mot 10. Variationsbredden är också störst för B:

A: $50 - 25 = 25$

B: $60 - 15 = 45$

**Svar:** I butik B, eftersom både kvartilavståndet och variationsbredden är störst där.

**d)** 25 är nedre kvartilen för B. Till höger om den ligger tre av de fyra delarna. Varje del innehåller ungefär 25 % av värdena:

$$
3 \cdot 25\ \% = 75\ \%
$$

**Svar:** Ungefär 75 %
:::
:::

::: variant hotell
**Lådagrammen visar hur många nätter gästerna stannade på två hotell, A och B.<br>a) Bestäm medianen för hotell A och för hotell B.<br>b) Bestäm kvartilavståndet för hotell A och för hotell B.<br>c) På vilket hotell varierar antalet nätter mest? Motivera.<br>d) Ungefär hur många procent av gästerna på hotell B stannade minst 3 nätter?**

::: figur
<svg viewBox="-9 -128 245 154" width="338" height="213" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="Två lådagram. Hotell A: minsta värdet 3, nedre kvartilen 4, medianen 5, övre kvartilen 6 och största värdet 8 nätter. Hotell B: minsta värdet 1, nedre kvartilen 3, medianen 6, övre kvartilen 8 och största värdet 10 nätter.">
<line x1="0" y1="0" x2="0" y2="-111" stroke="rgba(31,37,48,0.17)" stroke-width="1"/>
<line x1="20" y1="0" x2="20" y2="-111" stroke="rgba(31,37,48,0.17)" stroke-width="1"/>
<line x1="40" y1="0" x2="40" y2="-111" stroke="rgba(31,37,48,0.17)" stroke-width="1"/>
<line x1="60" y1="0" x2="60" y2="-111" stroke="rgba(31,37,48,0.17)" stroke-width="1"/>
<line x1="80" y1="0" x2="80" y2="-111" stroke="rgba(31,37,48,0.17)" stroke-width="1"/>
<line x1="100" y1="0" x2="100" y2="-111" stroke="rgba(31,37,48,0.17)" stroke-width="1"/>
<line x1="120" y1="0" x2="120" y2="-111" stroke="rgba(31,37,48,0.17)" stroke-width="1"/>
<line x1="140" y1="0" x2="140" y2="-111" stroke="rgba(31,37,48,0.17)" stroke-width="1"/>
<line x1="160" y1="0" x2="160" y2="-111" stroke="rgba(31,37,48,0.17)" stroke-width="1"/>
<line x1="180" y1="0" x2="180" y2="-111" stroke="rgba(31,37,48,0.17)" stroke-width="1"/>
<line x1="40" y1="-92" x2="60" y2="-92" stroke="#2b3a4a" stroke-width="2"/>
<line x1="100" y1="-92" x2="140" y2="-92" stroke="#2b3a4a" stroke-width="2"/>
<line x1="40" y1="-100" x2="40" y2="-84" stroke="#2b3a4a" stroke-width="2"/>
<line x1="140" y1="-100" x2="140" y2="-84" stroke="#2b3a4a" stroke-width="2"/>
<rect x="60" y="-105" width="40" height="26" fill="#cfe0f3" stroke="#1f5fae" stroke-width="2"/>
<line x1="80" y1="-105" x2="80" y2="-79" stroke="#c2410c" stroke-width="2.6"/>
<text x="0" y="-113" font-size="14" text-anchor="start" fill="#1d2733" font-weight="600">Hotell A</text>
<line x1="0" y1="-34" x2="40" y2="-34" stroke="#2b3a4a" stroke-width="2"/>
<line x1="140" y1="-34" x2="180" y2="-34" stroke="#2b3a4a" stroke-width="2"/>
<line x1="0" y1="-42" x2="0" y2="-26" stroke="#2b3a4a" stroke-width="2"/>
<line x1="180" y1="-42" x2="180" y2="-26" stroke="#2b3a4a" stroke-width="2"/>
<rect x="40" y="-47" width="100" height="26" fill="#cfe0f3" stroke="#1f5fae" stroke-width="2"/>
<line x1="100" y1="-47" x2="100" y2="-21" stroke="#c2410c" stroke-width="2.6"/>
<text x="0" y="-55" font-size="14" text-anchor="start" fill="#1d2733" font-weight="600">Hotell B</text>
<line x1="0" y1="0" x2="224" y2="0" stroke="#2b3a4a" stroke-width="1.6"/>
<polygon points="232,0 223,-4.5 223,4.5" fill="#2b3a4a"/>
<line x1="0" y1="-4" x2="0" y2="4" stroke="#2b3a4a" stroke-width="1.6"/>
<text x="0" y="20" font-size="14" text-anchor="middle" fill="#1d2733">1</text>
<line x1="20" y1="-4" x2="20" y2="4" stroke="#2b3a4a" stroke-width="1.6"/>
<text x="20" y="20" font-size="14" text-anchor="middle" fill="#1d2733">2</text>
<line x1="40" y1="-4" x2="40" y2="4" stroke="#2b3a4a" stroke-width="1.6"/>
<text x="40" y="20" font-size="14" text-anchor="middle" fill="#1d2733">3</text>
<line x1="60" y1="-4" x2="60" y2="4" stroke="#2b3a4a" stroke-width="1.6"/>
<text x="60" y="20" font-size="14" text-anchor="middle" fill="#1d2733">4</text>
<line x1="80" y1="-4" x2="80" y2="4" stroke="#2b3a4a" stroke-width="1.6"/>
<text x="80" y="20" font-size="14" text-anchor="middle" fill="#1d2733">5</text>
<line x1="100" y1="-4" x2="100" y2="4" stroke="#2b3a4a" stroke-width="1.6"/>
<text x="100" y="20" font-size="14" text-anchor="middle" fill="#1d2733">6</text>
<line x1="120" y1="-4" x2="120" y2="4" stroke="#2b3a4a" stroke-width="1.6"/>
<text x="120" y="20" font-size="14" text-anchor="middle" fill="#1d2733">7</text>
<line x1="140" y1="-4" x2="140" y2="4" stroke="#2b3a4a" stroke-width="1.6"/>
<text x="140" y="20" font-size="14" text-anchor="middle" fill="#1d2733">8</text>
<line x1="160" y1="-4" x2="160" y2="4" stroke="#2b3a4a" stroke-width="1.6"/>
<text x="160" y="20" font-size="14" text-anchor="middle" fill="#1d2733">9</text>
<line x1="180" y1="-4" x2="180" y2="4" stroke="#2b3a4a" stroke-width="1.6"/>
<text x="180" y="20" font-size="14" text-anchor="middle" fill="#1d2733">10</text>
<text x="232" y="-9" font-size="14" text-anchor="end" fill="#1d2733">tid</text>
<text x="232" y="20" font-size="14" text-anchor="end" fill="#1d2733">nätter</text>
</svg>
:::

::: handskrift
typ: ma2a-ladjamfor
variant: hotell
:::

::: textlosning
**a)** Medianen är det röda strecket inne i lådan. Vi läser av det på axeln: 5 för A och 6 för B.

**Svar:** 5 nätter för hotell A och 6 nätter för hotell B

**b)** Lådan går från $Q_1$ till $Q_3$. Kvartilavståndet är lådans längd, $Q_3 - Q_1$.

A: $6 - 4 = 2$

B: $8 - 3 = 5$

**Svar:** 2 nätter för hotell A och 5 nätter för hotell B

**c)** Kvartilavståndet är störst för B, 5 mot 2. Variationsbredden är också störst för B:

A: $8 - 3 = 5$

B: $10 - 1 = 9$

**Svar:** På hotell B, eftersom både kvartilavståndet och variationsbredden är störst där.

**d)** 3 är nedre kvartilen för B. Till höger om den ligger tre av de fyra delarna. Varje del innehåller ungefär 25 % av värdena:

$$
3 \cdot 25\ \% = 75\ \%
$$

**Svar:** Ungefär 75 %
:::
:::

::: variant industri
**Lådagrammen visar tiden det tog att tillverka en detalj i två maskiner, A och B.<br>a) Bestäm medianen för maskin A och för maskin B.<br>b) Bestäm kvartilavståndet för maskin A och för maskin B.<br>c) I vilken maskin varierar tiden mest? Motivera.<br>d) Ungefär hur många procent av detaljerna från maskin B tog minst 44 sekunder?**

::: figur
<svg viewBox="-9 -128 245 154" width="338" height="213" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="Två lådagram. Maskin A: minsta värdet 44, nedre kvartilen 46, medianen 48, övre kvartilen 50 och största värdet 54 sekunder. Maskin B: minsta värdet 40, nedre kvartilen 44, medianen 50, övre kvartilen 54 och största värdet 58 sekunder.">
<line x1="0" y1="0" x2="0" y2="-111" stroke="rgba(31,37,48,0.17)" stroke-width="1"/>
<line x1="20" y1="0" x2="20" y2="-111" stroke="rgba(31,37,48,0.17)" stroke-width="1"/>
<line x1="40" y1="0" x2="40" y2="-111" stroke="rgba(31,37,48,0.17)" stroke-width="1"/>
<line x1="60" y1="0" x2="60" y2="-111" stroke="rgba(31,37,48,0.17)" stroke-width="1"/>
<line x1="80" y1="0" x2="80" y2="-111" stroke="rgba(31,37,48,0.17)" stroke-width="1"/>
<line x1="100" y1="0" x2="100" y2="-111" stroke="rgba(31,37,48,0.17)" stroke-width="1"/>
<line x1="120" y1="0" x2="120" y2="-111" stroke="rgba(31,37,48,0.17)" stroke-width="1"/>
<line x1="140" y1="0" x2="140" y2="-111" stroke="rgba(31,37,48,0.17)" stroke-width="1"/>
<line x1="160" y1="0" x2="160" y2="-111" stroke="rgba(31,37,48,0.17)" stroke-width="1"/>
<line x1="180" y1="0" x2="180" y2="-111" stroke="rgba(31,37,48,0.17)" stroke-width="1"/>
<line x1="40" y1="-92" x2="60" y2="-92" stroke="#2b3a4a" stroke-width="2"/>
<line x1="100" y1="-92" x2="140" y2="-92" stroke="#2b3a4a" stroke-width="2"/>
<line x1="40" y1="-100" x2="40" y2="-84" stroke="#2b3a4a" stroke-width="2"/>
<line x1="140" y1="-100" x2="140" y2="-84" stroke="#2b3a4a" stroke-width="2"/>
<rect x="60" y="-105" width="40" height="26" fill="#cfe0f3" stroke="#1f5fae" stroke-width="2"/>
<line x1="80" y1="-105" x2="80" y2="-79" stroke="#c2410c" stroke-width="2.6"/>
<text x="0" y="-113" font-size="14" text-anchor="start" fill="#1d2733" font-weight="600">Maskin A</text>
<line x1="0" y1="-34" x2="40" y2="-34" stroke="#2b3a4a" stroke-width="2"/>
<line x1="140" y1="-34" x2="180" y2="-34" stroke="#2b3a4a" stroke-width="2"/>
<line x1="0" y1="-42" x2="0" y2="-26" stroke="#2b3a4a" stroke-width="2"/>
<line x1="180" y1="-42" x2="180" y2="-26" stroke="#2b3a4a" stroke-width="2"/>
<rect x="40" y="-47" width="100" height="26" fill="#cfe0f3" stroke="#1f5fae" stroke-width="2"/>
<line x1="100" y1="-47" x2="100" y2="-21" stroke="#c2410c" stroke-width="2.6"/>
<text x="0" y="-55" font-size="14" text-anchor="start" fill="#1d2733" font-weight="600">Maskin B</text>
<line x1="0" y1="0" x2="224" y2="0" stroke="#2b3a4a" stroke-width="1.6"/>
<polygon points="232,0 223,-4.5 223,4.5" fill="#2b3a4a"/>
<line x1="0" y1="-4" x2="0" y2="4" stroke="#2b3a4a" stroke-width="1.6"/>
<text x="0" y="20" font-size="14" text-anchor="middle" fill="#1d2733">40</text>
<line x1="20" y1="-4" x2="20" y2="4" stroke="#2b3a4a" stroke-width="1.6"/>
<text x="20" y="20" font-size="14" text-anchor="middle" fill="#1d2733">42</text>
<line x1="40" y1="-4" x2="40" y2="4" stroke="#2b3a4a" stroke-width="1.6"/>
<text x="40" y="20" font-size="14" text-anchor="middle" fill="#1d2733">44</text>
<line x1="60" y1="-4" x2="60" y2="4" stroke="#2b3a4a" stroke-width="1.6"/>
<text x="60" y="20" font-size="14" text-anchor="middle" fill="#1d2733">46</text>
<line x1="80" y1="-4" x2="80" y2="4" stroke="#2b3a4a" stroke-width="1.6"/>
<text x="80" y="20" font-size="14" text-anchor="middle" fill="#1d2733">48</text>
<line x1="100" y1="-4" x2="100" y2="4" stroke="#2b3a4a" stroke-width="1.6"/>
<text x="100" y="20" font-size="14" text-anchor="middle" fill="#1d2733">50</text>
<line x1="120" y1="-4" x2="120" y2="4" stroke="#2b3a4a" stroke-width="1.6"/>
<text x="120" y="20" font-size="14" text-anchor="middle" fill="#1d2733">52</text>
<line x1="140" y1="-4" x2="140" y2="4" stroke="#2b3a4a" stroke-width="1.6"/>
<text x="140" y="20" font-size="14" text-anchor="middle" fill="#1d2733">54</text>
<line x1="160" y1="-4" x2="160" y2="4" stroke="#2b3a4a" stroke-width="1.6"/>
<text x="160" y="20" font-size="14" text-anchor="middle" fill="#1d2733">56</text>
<line x1="180" y1="-4" x2="180" y2="4" stroke="#2b3a4a" stroke-width="1.6"/>
<text x="180" y="20" font-size="14" text-anchor="middle" fill="#1d2733">58</text>
<text x="232" y="-9" font-size="14" text-anchor="end" fill="#1d2733">tid</text>
<text x="232" y="20" font-size="14" text-anchor="end" fill="#1d2733">s</text>
</svg>
:::

::: handskrift
typ: ma2a-ladjamfor
variant: industri
:::

::: textlosning
**a)** Medianen är det röda strecket inne i lådan. Vi läser av det på axeln: 48 för A och 50 för B.

**Svar:** 48 sekunder för maskin A och 50 sekunder för maskin B

**b)** Lådan går från $Q_1$ till $Q_3$. Kvartilavståndet är lådans längd, $Q_3 - Q_1$.

A: $50 - 46 = 4$

B: $54 - 44 = 10$

**Svar:** 4 sekunder för maskin A och 10 sekunder för maskin B

**c)** Kvartilavståndet är störst för B, 10 mot 4. Variationsbredden är också störst för B:

A: $54 - 44 = 10$

B: $58 - 40 = 18$

**Svar:** I maskin B, eftersom både kvartilavståndet och variationsbredden är störst där.

**d)** 44 är nedre kvartilen för B. Till höger om den ligger tre av de fyra delarna. Varje del innehåller ungefär 25 % av värdena:

$$
3 \cdot 25\ \% = 75\ \%
$$

**Svar:** Ungefär 75 %
:::
:::

::: variant natur
**Lådagrammen visar höjden på tomatplantor av två sorter, A och B, efter sex veckor.<br>a) Bestäm medianen för sort A och för sort B.<br>b) Bestäm kvartilavståndet för sort A och för sort B.<br>c) För vilken sort varierar höjden mest? Motivera.<br>d) Ungefär hur många procent av plantorna av sort B är minst 18 cm höga?**

::: figur
<svg viewBox="-9 -128 245 154" width="338" height="213" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="Två lådagram. Sort A: minsta värdet 18, nedre kvartilen 22, medianen 26, övre kvartilen 30 och största värdet 38 cm. Sort B: minsta värdet 10, nedre kvartilen 18, medianen 30, övre kvartilen 38 och största värdet 46 cm.">
<line x1="0" y1="0" x2="0" y2="-111" stroke="rgba(31,37,48,0.17)" stroke-width="1"/>
<line x1="20" y1="0" x2="20" y2="-111" stroke="rgba(31,37,48,0.17)" stroke-width="1"/>
<line x1="40" y1="0" x2="40" y2="-111" stroke="rgba(31,37,48,0.17)" stroke-width="1"/>
<line x1="60" y1="0" x2="60" y2="-111" stroke="rgba(31,37,48,0.17)" stroke-width="1"/>
<line x1="80" y1="0" x2="80" y2="-111" stroke="rgba(31,37,48,0.17)" stroke-width="1"/>
<line x1="100" y1="0" x2="100" y2="-111" stroke="rgba(31,37,48,0.17)" stroke-width="1"/>
<line x1="120" y1="0" x2="120" y2="-111" stroke="rgba(31,37,48,0.17)" stroke-width="1"/>
<line x1="140" y1="0" x2="140" y2="-111" stroke="rgba(31,37,48,0.17)" stroke-width="1"/>
<line x1="160" y1="0" x2="160" y2="-111" stroke="rgba(31,37,48,0.17)" stroke-width="1"/>
<line x1="180" y1="0" x2="180" y2="-111" stroke="rgba(31,37,48,0.17)" stroke-width="1"/>
<line x1="40" y1="-92" x2="60" y2="-92" stroke="#2b3a4a" stroke-width="2"/>
<line x1="100" y1="-92" x2="140" y2="-92" stroke="#2b3a4a" stroke-width="2"/>
<line x1="40" y1="-100" x2="40" y2="-84" stroke="#2b3a4a" stroke-width="2"/>
<line x1="140" y1="-100" x2="140" y2="-84" stroke="#2b3a4a" stroke-width="2"/>
<rect x="60" y="-105" width="40" height="26" fill="#cfe0f3" stroke="#1f5fae" stroke-width="2"/>
<line x1="80" y1="-105" x2="80" y2="-79" stroke="#c2410c" stroke-width="2.6"/>
<text x="0" y="-113" font-size="14" text-anchor="start" fill="#1d2733" font-weight="600">Sort A</text>
<line x1="0" y1="-34" x2="40" y2="-34" stroke="#2b3a4a" stroke-width="2"/>
<line x1="140" y1="-34" x2="180" y2="-34" stroke="#2b3a4a" stroke-width="2"/>
<line x1="0" y1="-42" x2="0" y2="-26" stroke="#2b3a4a" stroke-width="2"/>
<line x1="180" y1="-42" x2="180" y2="-26" stroke="#2b3a4a" stroke-width="2"/>
<rect x="40" y="-47" width="100" height="26" fill="#cfe0f3" stroke="#1f5fae" stroke-width="2"/>
<line x1="100" y1="-47" x2="100" y2="-21" stroke="#c2410c" stroke-width="2.6"/>
<text x="0" y="-55" font-size="14" text-anchor="start" fill="#1d2733" font-weight="600">Sort B</text>
<line x1="0" y1="0" x2="224" y2="0" stroke="#2b3a4a" stroke-width="1.6"/>
<polygon points="232,0 223,-4.5 223,4.5" fill="#2b3a4a"/>
<line x1="0" y1="-4" x2="0" y2="4" stroke="#2b3a4a" stroke-width="1.6"/>
<text x="0" y="20" font-size="14" text-anchor="middle" fill="#1d2733">10</text>
<line x1="20" y1="-4" x2="20" y2="4" stroke="#2b3a4a" stroke-width="1.6"/>
<text x="20" y="20" font-size="14" text-anchor="middle" fill="#1d2733">14</text>
<line x1="40" y1="-4" x2="40" y2="4" stroke="#2b3a4a" stroke-width="1.6"/>
<text x="40" y="20" font-size="14" text-anchor="middle" fill="#1d2733">18</text>
<line x1="60" y1="-4" x2="60" y2="4" stroke="#2b3a4a" stroke-width="1.6"/>
<text x="60" y="20" font-size="14" text-anchor="middle" fill="#1d2733">22</text>
<line x1="80" y1="-4" x2="80" y2="4" stroke="#2b3a4a" stroke-width="1.6"/>
<text x="80" y="20" font-size="14" text-anchor="middle" fill="#1d2733">26</text>
<line x1="100" y1="-4" x2="100" y2="4" stroke="#2b3a4a" stroke-width="1.6"/>
<text x="100" y="20" font-size="14" text-anchor="middle" fill="#1d2733">30</text>
<line x1="120" y1="-4" x2="120" y2="4" stroke="#2b3a4a" stroke-width="1.6"/>
<text x="120" y="20" font-size="14" text-anchor="middle" fill="#1d2733">34</text>
<line x1="140" y1="-4" x2="140" y2="4" stroke="#2b3a4a" stroke-width="1.6"/>
<text x="140" y="20" font-size="14" text-anchor="middle" fill="#1d2733">38</text>
<line x1="160" y1="-4" x2="160" y2="4" stroke="#2b3a4a" stroke-width="1.6"/>
<text x="160" y="20" font-size="14" text-anchor="middle" fill="#1d2733">42</text>
<line x1="180" y1="-4" x2="180" y2="4" stroke="#2b3a4a" stroke-width="1.6"/>
<text x="180" y="20" font-size="14" text-anchor="middle" fill="#1d2733">46</text>
<text x="232" y="-9" font-size="14" text-anchor="end" fill="#1d2733">höjd</text>
<text x="232" y="20" font-size="14" text-anchor="end" fill="#1d2733">cm</text>
</svg>
:::

::: handskrift
typ: ma2a-ladjamfor
variant: natur
:::

::: textlosning
**a)** Medianen är det röda strecket inne i lådan. Vi läser av det på axeln: 26 för A och 30 för B.

**Svar:** 26 cm för sort A och 30 cm för sort B

**b)** Lådan går från $Q_1$ till $Q_3$. Kvartilavståndet är lådans längd, $Q_3 - Q_1$.

A: $30 - 22 = 8$

B: $38 - 18 = 20$

**Svar:** 8 cm för sort A och 20 cm för sort B

**c)** Kvartilavståndet är störst för B, 20 mot 8. Variationsbredden är också störst för B:

A: $38 - 18 = 20$

B: $46 - 10 = 36$

**Svar:** Sort B, eftersom både kvartilavståndet och variationsbredden är störst där.

**d)** 18 är nedre kvartilen för B. Till höger om den ligger tre av de fyra delarna. Varje del innehåller ungefär 25 % av värdena:

$$
3 \cdot 25\ \% = 75\ \%
$$

**Svar:** Ungefär 75 %
:::
:::

::: variant restaurang
**Lådagrammen visar tiden från beställning till servering på två restauranger, A och B.<br>a) Bestäm medianen för restaurang A och för restaurang B.<br>b) Bestäm kvartilavståndet för restaurang A och för restaurang B.<br>c) På vilken restaurang varierar tiden mest? Motivera.<br>d) Ungefär hur många procent av gästerna på restaurang B väntade minst 11 minuter?**

::: figur
<svg viewBox="-9 -128 245 154" width="338" height="213" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="Två lådagram. Restaurang A: minsta värdet 11, nedre kvartilen 14, medianen 17, övre kvartilen 20 och största värdet 26 minuter. Restaurang B: minsta värdet 5, nedre kvartilen 11, medianen 20, övre kvartilen 26 och största värdet 32 minuter.">
<line x1="0" y1="0" x2="0" y2="-111" stroke="rgba(31,37,48,0.17)" stroke-width="1"/>
<line x1="20" y1="0" x2="20" y2="-111" stroke="rgba(31,37,48,0.17)" stroke-width="1"/>
<line x1="40" y1="0" x2="40" y2="-111" stroke="rgba(31,37,48,0.17)" stroke-width="1"/>
<line x1="60" y1="0" x2="60" y2="-111" stroke="rgba(31,37,48,0.17)" stroke-width="1"/>
<line x1="80" y1="0" x2="80" y2="-111" stroke="rgba(31,37,48,0.17)" stroke-width="1"/>
<line x1="100" y1="0" x2="100" y2="-111" stroke="rgba(31,37,48,0.17)" stroke-width="1"/>
<line x1="120" y1="0" x2="120" y2="-111" stroke="rgba(31,37,48,0.17)" stroke-width="1"/>
<line x1="140" y1="0" x2="140" y2="-111" stroke="rgba(31,37,48,0.17)" stroke-width="1"/>
<line x1="160" y1="0" x2="160" y2="-111" stroke="rgba(31,37,48,0.17)" stroke-width="1"/>
<line x1="180" y1="0" x2="180" y2="-111" stroke="rgba(31,37,48,0.17)" stroke-width="1"/>
<line x1="40" y1="-92" x2="60" y2="-92" stroke="#2b3a4a" stroke-width="2"/>
<line x1="100" y1="-92" x2="140" y2="-92" stroke="#2b3a4a" stroke-width="2"/>
<line x1="40" y1="-100" x2="40" y2="-84" stroke="#2b3a4a" stroke-width="2"/>
<line x1="140" y1="-100" x2="140" y2="-84" stroke="#2b3a4a" stroke-width="2"/>
<rect x="60" y="-105" width="40" height="26" fill="#cfe0f3" stroke="#1f5fae" stroke-width="2"/>
<line x1="80" y1="-105" x2="80" y2="-79" stroke="#c2410c" stroke-width="2.6"/>
<text x="0" y="-113" font-size="14" text-anchor="start" fill="#1d2733" font-weight="600">Restaurang A</text>
<line x1="0" y1="-34" x2="40" y2="-34" stroke="#2b3a4a" stroke-width="2"/>
<line x1="140" y1="-34" x2="180" y2="-34" stroke="#2b3a4a" stroke-width="2"/>
<line x1="0" y1="-42" x2="0" y2="-26" stroke="#2b3a4a" stroke-width="2"/>
<line x1="180" y1="-42" x2="180" y2="-26" stroke="#2b3a4a" stroke-width="2"/>
<rect x="40" y="-47" width="100" height="26" fill="#cfe0f3" stroke="#1f5fae" stroke-width="2"/>
<line x1="100" y1="-47" x2="100" y2="-21" stroke="#c2410c" stroke-width="2.6"/>
<text x="0" y="-55" font-size="14" text-anchor="start" fill="#1d2733" font-weight="600">Restaurang B</text>
<line x1="0" y1="0" x2="224" y2="0" stroke="#2b3a4a" stroke-width="1.6"/>
<polygon points="232,0 223,-4.5 223,4.5" fill="#2b3a4a"/>
<line x1="0" y1="-4" x2="0" y2="4" stroke="#2b3a4a" stroke-width="1.6"/>
<text x="0" y="20" font-size="14" text-anchor="middle" fill="#1d2733">5</text>
<line x1="20" y1="-4" x2="20" y2="4" stroke="#2b3a4a" stroke-width="1.6"/>
<text x="20" y="20" font-size="14" text-anchor="middle" fill="#1d2733">8</text>
<line x1="40" y1="-4" x2="40" y2="4" stroke="#2b3a4a" stroke-width="1.6"/>
<text x="40" y="20" font-size="14" text-anchor="middle" fill="#1d2733">11</text>
<line x1="60" y1="-4" x2="60" y2="4" stroke="#2b3a4a" stroke-width="1.6"/>
<text x="60" y="20" font-size="14" text-anchor="middle" fill="#1d2733">14</text>
<line x1="80" y1="-4" x2="80" y2="4" stroke="#2b3a4a" stroke-width="1.6"/>
<text x="80" y="20" font-size="14" text-anchor="middle" fill="#1d2733">17</text>
<line x1="100" y1="-4" x2="100" y2="4" stroke="#2b3a4a" stroke-width="1.6"/>
<text x="100" y="20" font-size="14" text-anchor="middle" fill="#1d2733">20</text>
<line x1="120" y1="-4" x2="120" y2="4" stroke="#2b3a4a" stroke-width="1.6"/>
<text x="120" y="20" font-size="14" text-anchor="middle" fill="#1d2733">23</text>
<line x1="140" y1="-4" x2="140" y2="4" stroke="#2b3a4a" stroke-width="1.6"/>
<text x="140" y="20" font-size="14" text-anchor="middle" fill="#1d2733">26</text>
<line x1="160" y1="-4" x2="160" y2="4" stroke="#2b3a4a" stroke-width="1.6"/>
<text x="160" y="20" font-size="14" text-anchor="middle" fill="#1d2733">29</text>
<line x1="180" y1="-4" x2="180" y2="4" stroke="#2b3a4a" stroke-width="1.6"/>
<text x="180" y="20" font-size="14" text-anchor="middle" fill="#1d2733">32</text>
<text x="232" y="-9" font-size="14" text-anchor="end" fill="#1d2733">tid</text>
<text x="232" y="20" font-size="14" text-anchor="end" fill="#1d2733">min</text>
</svg>
:::

::: handskrift
typ: ma2a-ladjamfor
variant: restaurang
:::

::: textlosning
**a)** Medianen är det röda strecket inne i lådan. Vi läser av det på axeln: 17 för A och 20 för B.

**Svar:** 17 minuter för restaurang A och 20 minuter för restaurang B

**b)** Lådan går från $Q_1$ till $Q_3$. Kvartilavståndet är lådans längd, $Q_3 - Q_1$.

A: $20 - 14 = 6$

B: $26 - 11 = 15$

**Svar:** 6 minuter för restaurang A och 15 minuter för restaurang B

**c)** Kvartilavståndet är störst för B, 15 mot 6. Variationsbredden är också störst för B:

A: $26 - 11 = 15$

B: $32 - 5 = 27$

**Svar:** På restaurang B, eftersom både kvartilavståndet och variationsbredden är störst där.

**d)** 11 är nedre kvartilen för B. Till höger om den ligger tre av de fyra delarna. Varje del innehåller ungefär 25 % av värdena:

$$
3 \cdot 25\ \% = 75\ \%
$$

**Svar:** Ungefär 75 %
:::
:::

::: variant vvs
**Lådagrammen visar tiden från felanmälan till färdig reparation i två bostadsområden, A och B.<br>a) Bestäm medianen för område A och för område B.<br>b) Bestäm kvartilavståndet för område A och för område B.<br>c) I vilket område varierar tiden mest? Motivera.<br>d) Ungefär hur många procent av reparationerna i område B tog minst 4 dagar?**

::: figur
<svg viewBox="-9 -128 245 154" width="338" height="213" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="Två lådagram. Område A: minsta värdet 4, nedre kvartilen 6, medianen 8, övre kvartilen 10 och största värdet 14 dagar. Område B: minsta värdet 0, nedre kvartilen 4, medianen 10, övre kvartilen 14 och största värdet 18 dagar.">
<line x1="0" y1="0" x2="0" y2="-111" stroke="rgba(31,37,48,0.17)" stroke-width="1"/>
<line x1="20" y1="0" x2="20" y2="-111" stroke="rgba(31,37,48,0.17)" stroke-width="1"/>
<line x1="40" y1="0" x2="40" y2="-111" stroke="rgba(31,37,48,0.17)" stroke-width="1"/>
<line x1="60" y1="0" x2="60" y2="-111" stroke="rgba(31,37,48,0.17)" stroke-width="1"/>
<line x1="80" y1="0" x2="80" y2="-111" stroke="rgba(31,37,48,0.17)" stroke-width="1"/>
<line x1="100" y1="0" x2="100" y2="-111" stroke="rgba(31,37,48,0.17)" stroke-width="1"/>
<line x1="120" y1="0" x2="120" y2="-111" stroke="rgba(31,37,48,0.17)" stroke-width="1"/>
<line x1="140" y1="0" x2="140" y2="-111" stroke="rgba(31,37,48,0.17)" stroke-width="1"/>
<line x1="160" y1="0" x2="160" y2="-111" stroke="rgba(31,37,48,0.17)" stroke-width="1"/>
<line x1="180" y1="0" x2="180" y2="-111" stroke="rgba(31,37,48,0.17)" stroke-width="1"/>
<line x1="40" y1="-92" x2="60" y2="-92" stroke="#2b3a4a" stroke-width="2"/>
<line x1="100" y1="-92" x2="140" y2="-92" stroke="#2b3a4a" stroke-width="2"/>
<line x1="40" y1="-100" x2="40" y2="-84" stroke="#2b3a4a" stroke-width="2"/>
<line x1="140" y1="-100" x2="140" y2="-84" stroke="#2b3a4a" stroke-width="2"/>
<rect x="60" y="-105" width="40" height="26" fill="#cfe0f3" stroke="#1f5fae" stroke-width="2"/>
<line x1="80" y1="-105" x2="80" y2="-79" stroke="#c2410c" stroke-width="2.6"/>
<text x="0" y="-113" font-size="14" text-anchor="start" fill="#1d2733" font-weight="600">Område A</text>
<line x1="0" y1="-34" x2="40" y2="-34" stroke="#2b3a4a" stroke-width="2"/>
<line x1="140" y1="-34" x2="180" y2="-34" stroke="#2b3a4a" stroke-width="2"/>
<line x1="0" y1="-42" x2="0" y2="-26" stroke="#2b3a4a" stroke-width="2"/>
<line x1="180" y1="-42" x2="180" y2="-26" stroke="#2b3a4a" stroke-width="2"/>
<rect x="40" y="-47" width="100" height="26" fill="#cfe0f3" stroke="#1f5fae" stroke-width="2"/>
<line x1="100" y1="-47" x2="100" y2="-21" stroke="#c2410c" stroke-width="2.6"/>
<text x="0" y="-55" font-size="14" text-anchor="start" fill="#1d2733" font-weight="600">Område B</text>
<line x1="0" y1="0" x2="224" y2="0" stroke="#2b3a4a" stroke-width="1.6"/>
<polygon points="232,0 223,-4.5 223,4.5" fill="#2b3a4a"/>
<line x1="0" y1="-4" x2="0" y2="4" stroke="#2b3a4a" stroke-width="1.6"/>
<text x="0" y="20" font-size="14" text-anchor="middle" fill="#1d2733">0</text>
<line x1="20" y1="-4" x2="20" y2="4" stroke="#2b3a4a" stroke-width="1.6"/>
<text x="20" y="20" font-size="14" text-anchor="middle" fill="#1d2733">2</text>
<line x1="40" y1="-4" x2="40" y2="4" stroke="#2b3a4a" stroke-width="1.6"/>
<text x="40" y="20" font-size="14" text-anchor="middle" fill="#1d2733">4</text>
<line x1="60" y1="-4" x2="60" y2="4" stroke="#2b3a4a" stroke-width="1.6"/>
<text x="60" y="20" font-size="14" text-anchor="middle" fill="#1d2733">6</text>
<line x1="80" y1="-4" x2="80" y2="4" stroke="#2b3a4a" stroke-width="1.6"/>
<text x="80" y="20" font-size="14" text-anchor="middle" fill="#1d2733">8</text>
<line x1="100" y1="-4" x2="100" y2="4" stroke="#2b3a4a" stroke-width="1.6"/>
<text x="100" y="20" font-size="14" text-anchor="middle" fill="#1d2733">10</text>
<line x1="120" y1="-4" x2="120" y2="4" stroke="#2b3a4a" stroke-width="1.6"/>
<text x="120" y="20" font-size="14" text-anchor="middle" fill="#1d2733">12</text>
<line x1="140" y1="-4" x2="140" y2="4" stroke="#2b3a4a" stroke-width="1.6"/>
<text x="140" y="20" font-size="14" text-anchor="middle" fill="#1d2733">14</text>
<line x1="160" y1="-4" x2="160" y2="4" stroke="#2b3a4a" stroke-width="1.6"/>
<text x="160" y="20" font-size="14" text-anchor="middle" fill="#1d2733">16</text>
<line x1="180" y1="-4" x2="180" y2="4" stroke="#2b3a4a" stroke-width="1.6"/>
<text x="180" y="20" font-size="14" text-anchor="middle" fill="#1d2733">18</text>
<text x="232" y="-9" font-size="14" text-anchor="end" fill="#1d2733">tid</text>
<text x="232" y="20" font-size="14" text-anchor="end" fill="#1d2733">dagar</text>
</svg>
:::

::: handskrift
typ: ma2a-ladjamfor
variant: vvs
:::

::: textlosning
**a)** Medianen är det röda strecket inne i lådan. Vi läser av det på axeln: 8 för A och 10 för B.

**Svar:** 8 dagar för område A och 10 dagar för område B

**b)** Lådan går från $Q_1$ till $Q_3$. Kvartilavståndet är lådans längd, $Q_3 - Q_1$.

A: $10 - 6 = 4$

B: $14 - 4 = 10$

**Svar:** 4 dagar för område A och 10 dagar för område B

**c)** Kvartilavståndet är störst för B, 10 mot 4. Variationsbredden är också störst för B:

A: $14 - 4 = 10$

B: $18 - 0 = 18$

**Svar:** I område B, eftersom både kvartilavståndet och variationsbredden är störst där.

**d)** 4 är nedre kvartilen för B. Till höger om den ligger tre av de fyra delarna. Varje del innehåller ungefär 25 % av värdena:

$$
3 \cdot 25\ \% = 75\ \%
$$

**Svar:** Ungefär 75 %
:::
:::

::: variant vard
**Lådagrammen visar väntetiden på två vårdcentraler, A och B.<br>a) Bestäm medianen för vårdcentral A och för vårdcentral B.<br>b) Bestäm kvartilavståndet för vårdcentral A och för vårdcentral B.<br>c) På vilken vårdcentral varierar väntetiden mest? Motivera.<br>d) Ungefär hur många procent av patienterna på vårdcentral B väntade minst 15 minuter?**

::: figur
<svg viewBox="-9 -128 245 154" width="338" height="213" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="Två lådagram. Vårdcentral A: minsta värdet 15, nedre kvartilen 20, medianen 25, övre kvartilen 30 och största värdet 40 minuter. Vårdcentral B: minsta värdet 5, nedre kvartilen 15, medianen 30, övre kvartilen 40 och största värdet 50 minuter.">
<line x1="0" y1="0" x2="0" y2="-111" stroke="rgba(31,37,48,0.17)" stroke-width="1"/>
<line x1="20" y1="0" x2="20" y2="-111" stroke="rgba(31,37,48,0.17)" stroke-width="1"/>
<line x1="40" y1="0" x2="40" y2="-111" stroke="rgba(31,37,48,0.17)" stroke-width="1"/>
<line x1="60" y1="0" x2="60" y2="-111" stroke="rgba(31,37,48,0.17)" stroke-width="1"/>
<line x1="80" y1="0" x2="80" y2="-111" stroke="rgba(31,37,48,0.17)" stroke-width="1"/>
<line x1="100" y1="0" x2="100" y2="-111" stroke="rgba(31,37,48,0.17)" stroke-width="1"/>
<line x1="120" y1="0" x2="120" y2="-111" stroke="rgba(31,37,48,0.17)" stroke-width="1"/>
<line x1="140" y1="0" x2="140" y2="-111" stroke="rgba(31,37,48,0.17)" stroke-width="1"/>
<line x1="160" y1="0" x2="160" y2="-111" stroke="rgba(31,37,48,0.17)" stroke-width="1"/>
<line x1="180" y1="0" x2="180" y2="-111" stroke="rgba(31,37,48,0.17)" stroke-width="1"/>
<line x1="40" y1="-92" x2="60" y2="-92" stroke="#2b3a4a" stroke-width="2"/>
<line x1="100" y1="-92" x2="140" y2="-92" stroke="#2b3a4a" stroke-width="2"/>
<line x1="40" y1="-100" x2="40" y2="-84" stroke="#2b3a4a" stroke-width="2"/>
<line x1="140" y1="-100" x2="140" y2="-84" stroke="#2b3a4a" stroke-width="2"/>
<rect x="60" y="-105" width="40" height="26" fill="#cfe0f3" stroke="#1f5fae" stroke-width="2"/>
<line x1="80" y1="-105" x2="80" y2="-79" stroke="#c2410c" stroke-width="2.6"/>
<text x="0" y="-113" font-size="14" text-anchor="start" fill="#1d2733" font-weight="600">Vårdcentral A</text>
<line x1="0" y1="-34" x2="40" y2="-34" stroke="#2b3a4a" stroke-width="2"/>
<line x1="140" y1="-34" x2="180" y2="-34" stroke="#2b3a4a" stroke-width="2"/>
<line x1="0" y1="-42" x2="0" y2="-26" stroke="#2b3a4a" stroke-width="2"/>
<line x1="180" y1="-42" x2="180" y2="-26" stroke="#2b3a4a" stroke-width="2"/>
<rect x="40" y="-47" width="100" height="26" fill="#cfe0f3" stroke="#1f5fae" stroke-width="2"/>
<line x1="100" y1="-47" x2="100" y2="-21" stroke="#c2410c" stroke-width="2.6"/>
<text x="0" y="-55" font-size="14" text-anchor="start" fill="#1d2733" font-weight="600">Vårdcentral B</text>
<line x1="0" y1="0" x2="224" y2="0" stroke="#2b3a4a" stroke-width="1.6"/>
<polygon points="232,0 223,-4.5 223,4.5" fill="#2b3a4a"/>
<line x1="0" y1="-4" x2="0" y2="4" stroke="#2b3a4a" stroke-width="1.6"/>
<text x="0" y="20" font-size="14" text-anchor="middle" fill="#1d2733">5</text>
<line x1="20" y1="-4" x2="20" y2="4" stroke="#2b3a4a" stroke-width="1.6"/>
<text x="20" y="20" font-size="14" text-anchor="middle" fill="#1d2733">10</text>
<line x1="40" y1="-4" x2="40" y2="4" stroke="#2b3a4a" stroke-width="1.6"/>
<text x="40" y="20" font-size="14" text-anchor="middle" fill="#1d2733">15</text>
<line x1="60" y1="-4" x2="60" y2="4" stroke="#2b3a4a" stroke-width="1.6"/>
<text x="60" y="20" font-size="14" text-anchor="middle" fill="#1d2733">20</text>
<line x1="80" y1="-4" x2="80" y2="4" stroke="#2b3a4a" stroke-width="1.6"/>
<text x="80" y="20" font-size="14" text-anchor="middle" fill="#1d2733">25</text>
<line x1="100" y1="-4" x2="100" y2="4" stroke="#2b3a4a" stroke-width="1.6"/>
<text x="100" y="20" font-size="14" text-anchor="middle" fill="#1d2733">30</text>
<line x1="120" y1="-4" x2="120" y2="4" stroke="#2b3a4a" stroke-width="1.6"/>
<text x="120" y="20" font-size="14" text-anchor="middle" fill="#1d2733">35</text>
<line x1="140" y1="-4" x2="140" y2="4" stroke="#2b3a4a" stroke-width="1.6"/>
<text x="140" y="20" font-size="14" text-anchor="middle" fill="#1d2733">40</text>
<line x1="160" y1="-4" x2="160" y2="4" stroke="#2b3a4a" stroke-width="1.6"/>
<text x="160" y="20" font-size="14" text-anchor="middle" fill="#1d2733">45</text>
<line x1="180" y1="-4" x2="180" y2="4" stroke="#2b3a4a" stroke-width="1.6"/>
<text x="180" y="20" font-size="14" text-anchor="middle" fill="#1d2733">50</text>
<text x="232" y="-9" font-size="14" text-anchor="end" fill="#1d2733">tid</text>
<text x="232" y="20" font-size="14" text-anchor="end" fill="#1d2733">min</text>
</svg>
:::

::: handskrift
typ: ma2a-ladjamfor
variant: vard
:::

::: textlosning
**a)** Medianen är det röda strecket inne i lådan. Vi läser av det på axeln: 25 för A och 30 för B.

**Svar:** 25 minuter för vårdcentral A och 30 minuter för vårdcentral B

**b)** Lådan går från $Q_1$ till $Q_3$. Kvartilavståndet är lådans längd, $Q_3 - Q_1$.

A: $30 - 20 = 10$

B: $40 - 15 = 25$

**Svar:** 10 minuter för vårdcentral A och 25 minuter för vårdcentral B

**c)** Kvartilavståndet är störst för B, 25 mot 10. Variationsbredden är också störst för B:

A: $40 - 15 = 25$

B: $50 - 5 = 45$

**Svar:** På vårdcentral B, eftersom både kvartilavståndet och variationsbredden är störst där.

**d)** 15 är nedre kvartilen för B. Till höger om den ligger tre av de fyra delarna. Varje del innehåller ungefär 25 % av värdena:

$$
3 \cdot 25\ \% = 75\ \%
$$

**Svar:** Ungefär 75 %
:::
:::
:::

## Percentiler

Percentiler delar värdena i hundra delar i stället för fyra.

::: formel "Percentiler"
Den 90:e **percentilen**, $p_{90}$, är det värde som 90 % av värdena är mindre än.

Kvartilerna och medianen är också percentiler:

$$
Q_1 = p_{25}
$$

$$
\text{medianen} = p_{50}
$$

$$
Q_3 = p_{75}
$$
:::

Percentiler används till exempel för löner och för barns längd. Ett barn vars längd är $p_{90}$ är
längre än 90 % av alla barn i samma ålder. Ungefär 10 % är längre.

::: exempel "Exempel 3 — Percentiler (Mellan)"
hjälpmedel: utan
**I en friidrottsklubb hoppade 20 ungdomar längdhopp. Här är längderna i cm:<br>312, 330, 338, 345, 351, 356, 360, 362, 368, 371,<br>375, 380, 384, 390, 396, 402, 418, 441, 452, 470<br>a) Elias hopp är den 75:e percentilen. Vad betyder det?<br>b) Hur långt måste ett hopp minst vara för att höra till de 10 % längsta?**

::: handskrift
typ: ma2a-percentil
:::

::: textlosning
**a)** Den 75:e percentilen är det värde som 75 % av värdena är mindre än.

**Svar:** 75 % av hoppen är kortare än Elias hopp.

**b)** Vi beräknar hur många hopp som är 10 % av 20:

$$
0{,}10 \cdot 20 = 2
$$

De två längsta hoppen är 452 cm och 470 cm. Det kortaste av dem är gränsen.

**Svar:** 452 cm
:::
:::

## Räkna baklänges med variationsbredden

Medelvärdet, medianen och variationsbredden kan tillsammans räcka för att hitta värden som saknas.
Då behövs ofta en ekvation.

::: exempel "Exempel 4 — Lättaste och tyngsta hunden (Avancerad)"
hjälpmedel: utan
**Fyra hundar har medelvikten 24 kg. Medianen är 22 kg och variationsbredden 20 kg. Hur mycket väger den lättaste och den tyngsta hunden?**

::: handskrift
typ: ma2a-hundar
:::

::: textlosning
Medelvärdet ger hur mycket alla fyra väger tillsammans:

$$
4 \cdot 24 = 96
$$

Medianen är medelvärdet av de två mittersta. Tillsammans väger de

$$
2 \cdot 22 = 44
$$

Den lättaste och den tyngsta väger tillsammans

$$
96 - 44 = 52
$$

Vi kallar den lättaste hundens vikt $x$ kg. Variationsbredden är 20 kg, så den tyngsta väger $x + 20$ kg:

$$
x + (x + 20) = 52
$$

$$
2x + 20 = 52
$$

Vi subtraherar 20 i båda led:

$$
2x + 20 \mathbin{\mathbf{-}} \mathbf{20} = 52 \mathbin{\mathbf{-}} \mathbf{20}
$$

$$
2x = 32
$$

Vi dividerar båda led med 2:

$$
\dfrac{2x}{\mathbf{2}} = \dfrac{32}{\mathbf{2}}
$$

$$
x = 16
$$

Den tyngsta väger $16 + 20 = 36$ kg.

Kontroll: $16 + 44 + 36 = 96$

**Svar:** Den lättaste väger 16 kg och den tyngsta 36 kg.
:::
:::

::: sammanfattning "Sammanfattning"
::: sampunkt "Variationsbredd"
- Största värdet minus minsta värdet.
- Kan ändras mycket av ett extremvärde.
:::

::: sampunkt "Kvartiler"
- $Q_1$: medianen av den nedre halvan.
- $Q_3$: medianen av den övre halvan.
- Udda antal: medianen är inte med i halvorna.
- Kvartilavståndet är $Q_3 - Q_1$.
:::

::: sampunkt "Lådagram"
- Minsta värdet, $Q_1$, medianen, $Q_3$ och största värdet.
- Varje del innehåller ungefär 25 % av värdena.
- Lådans längd är kvartilavståndet.
:::

::: sampunkt "Percentiler"
- $p_{90}$: 90 % av värdena är mindre.
- $Q_1 = p_{25}$ och $Q_3 = p_{75}$.
- Medianen är $p_{50}$.
:::
:::
