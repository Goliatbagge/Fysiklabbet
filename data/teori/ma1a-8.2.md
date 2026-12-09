---
id: ma1a-8.2
title: Träddiagram, beroende och oberoende händelser
course: Matematik nivå 1a
chapter: Sannolikhet och statistik
chapterNumber: 8
section: '8.2'
---

# Träddiagram, beroende och oberoende händelser

Ofta händer saker i flera steg: två trafikljus, två frön, två
leveranser. Ett **träddiagram** visar alla vägar steg för steg, och gör
det enkelt att räkna ut sannolikheten för hela förloppet.

## Träddiagram

Varje steg ritas som grenar. På varje gren står sannolikheten för just
det utfallet. Grenarna från samma punkt tillsammans har sannolikheten 1.

::: formel "Räkna i ett träddiagram"
- **Längs en väg multipliceras** sannolikheterna.
- **Flera vägar som ger samma resultat adderas.**
:::

::: exempel "Exempel 1 — Två slantar"
hjälpmedel: utan
**Du singlar en slant två gånger. Hur stor är sannolikheten att du får<br>a)&nbsp;två krona&emsp;&emsp;b)&nbsp;en krona och en klave**

::: handskrift
typ: ma1a-tvamynt
:::

::: textlosning
Vi ritar ett träddiagram. Varje gren har sannolikheten $\dfrac{1}{2}$:

::: figur
<svg viewBox="-3 -115.2 312.6 235.5" width="457" height="344" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, sans-serif" role="img" aria-label="Ett träddiagram för två slantsinglingar. Varje gren har sannolikheten en halv. Fyra vägar: krona-krona, krona-klave, klave-krona och klave-klave.">
<line x1="0" y1="0" x2="108" y2="-66" stroke="#2b3a4a" stroke-width="1.6" stroke-linecap="butt"/>
<text x="43.8" y="-51.7" font-size="12" text-anchor="middle" fill="#2563c9">1</text>
<text x="43.8" y="-36.7" font-size="12" text-anchor="middle" fill="#2563c9">2</text>
<line x1="38.6" y1="-47.7" x2="49.1" y2="-47.7" stroke="#2563c9" stroke-width="1.2"/>
<text x="114" y="-61" font-size="13" text-anchor="start" fill="#1d2733">krona</text>
<line x1="0" y1="0" x2="108" y2="66" stroke="#2b3a4a" stroke-width="1.6" stroke-linecap="butt"/>
<text x="43.8" y="47.7" font-size="12" text-anchor="middle" fill="#2563c9">1</text>
<text x="43.8" y="62.7" font-size="12" text-anchor="middle" fill="#2563c9">2</text>
<line x1="38.6" y1="51.7" x2="49.1" y2="51.7" stroke="#2563c9" stroke-width="1.2"/>
<text x="114" y="71" font-size="13" text-anchor="start" fill="#1d2733">klave</text>
<line x1="154.6" y1="-66" x2="268" y2="-99" stroke="#2b3a4a" stroke-width="1.6" stroke-linecap="butt"/>
<text x="205.7" y="-103.6" font-size="12" text-anchor="middle" fill="#2563c9">1</text>
<text x="205.7" y="-88.6" font-size="12" text-anchor="middle" fill="#2563c9">2</text>
<line x1="200.5" y1="-99.6" x2="211" y2="-99.6" stroke="#2563c9" stroke-width="1.2"/>
<text x="274" y="-94" font-size="13" text-anchor="start" fill="#1d2733">krona</text>
<line x1="154.6" y1="-66" x2="268" y2="-33" stroke="#2b3a4a" stroke-width="1.6" stroke-linecap="butt"/>
<text x="205.7" y="-32.4" font-size="12" text-anchor="middle" fill="#2563c9">1</text>
<text x="205.7" y="-17.4" font-size="12" text-anchor="middle" fill="#2563c9">2</text>
<line x1="200.5" y1="-28.4" x2="211" y2="-28.4" stroke="#2563c9" stroke-width="1.2"/>
<text x="274" y="-28" font-size="13" text-anchor="start" fill="#1d2733">klave</text>
<line x1="151.3" y1="66" x2="268" y2="33" stroke="#2b3a4a" stroke-width="1.6" stroke-linecap="butt"/>
<text x="204.2" y="28.4" font-size="12" text-anchor="middle" fill="#2563c9">1</text>
<text x="204.2" y="43.4" font-size="12" text-anchor="middle" fill="#2563c9">2</text>
<line x1="199" y1="32.4" x2="209.5" y2="32.4" stroke="#2563c9" stroke-width="1.2"/>
<text x="274" y="38" font-size="13" text-anchor="start" fill="#1d2733">krona</text>
<line x1="151.3" y1="66" x2="268" y2="99" stroke="#2b3a4a" stroke-width="1.6" stroke-linecap="butt"/>
<text x="204.2" y="99.6" font-size="12" text-anchor="middle" fill="#2563c9">1</text>
<text x="204.2" y="114.6" font-size="12" text-anchor="middle" fill="#2563c9">2</text>
<line x1="199" y1="103.6" x2="209.5" y2="103.6" stroke="#2563c9" stroke-width="1.2"/>
<text x="274" y="104" font-size="13" text-anchor="start" fill="#1d2733">klave</text>
</svg>
:::

**a)** Vägen krona och krona:

$$ \frac{1}{2} \cdot \frac{1}{2} = \frac{1}{4} = 0{,}25 $$

**Svar:** $\dfrac{1}{4}$, alltså 25 %

**b)** Två vägar ger en av varje: krona och klave samt klave och krona. Vi adderar dem:

$$ \frac{1}{4} + \frac{1}{4} = \frac{2}{4} = \frac{1}{2} = 0{,}5 $$

**Svar:** $\dfrac{1}{2}$, alltså 50 %
:::
:::

## Oberoende händelser

Två händelser är **oberoende** om den ena inte påverkar den andra. Det
första fröet gror eller inte, och det påverkar inte om det andra gör det.
Då står samma sannolikheter i andra steget, vilken gren man än kom ifrån.

::: exempel "Exempel 2 — Två steg i arbetet"
hjälpmedel: räknare
::: variant standard
**På väg till jobbet passerar Amir två trafikljus. Det första visar grönt med sannolikheten 0,6 och det andra med sannolikheten 0,5. Ljusen påverkar inte varandra.<br>Hur stor är sannolikheten att<br>a) Amir får grönt vid båda ljusen<br>b) Amir får rött vid båda ljusen?**

::: handskrift
typ: ma1a-tradjobb
variant: standard
:::

::: textlosning
Vi ritar ett träddiagram. Sannolikheterna från samma punkt ska tillsammans bli 1:

::: figur
<svg viewBox="-3 -106.4 311.6 216.2" width="455" height="316" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, sans-serif" role="img" aria-label="Ett träddiagram i två steg. Första steget: grönt med sannolikheten 0,6 och rött med 0,4. Andra steget, efter båda grenarna: grönt med 0,5 och rött med 0,5.">
<line x1="0" y1="0" x2="108" y2="-66" stroke="#2b3a4a" stroke-width="1.6" stroke-linecap="butt"/>
<text x="47" y="-40.5" font-size="13" text-anchor="middle" fill="#2563c9">0,6</text>
<text x="114" y="-61" font-size="13" text-anchor="start" fill="#1d2733">grönt</text>
<line x1="0" y1="0" x2="108" y2="66" stroke="#2b3a4a" stroke-width="1.6" stroke-linecap="butt"/>
<text x="47" y="48.5" font-size="13" text-anchor="middle" fill="#2563c9">0,4</text>
<text x="114" y="71" font-size="13" text-anchor="start" fill="#1d2733">rött</text>
<line x1="153.6" y1="-66" x2="268" y2="-99" stroke="#2b3a4a" stroke-width="1.6" stroke-linecap="butt"/>
<text x="207.4" y="-90.1" font-size="13" text-anchor="middle" fill="#2563c9">0,5</text>
<text x="274" y="-94" font-size="13" text-anchor="start" fill="#1d2733">grönt</text>
<line x1="153.6" y1="-66" x2="268" y2="-33" stroke="#2b3a4a" stroke-width="1.6" stroke-linecap="butt"/>
<text x="207.4" y="-33.9" font-size="13" text-anchor="middle" fill="#2563c9">0,5</text>
<text x="274" y="-28" font-size="13" text-anchor="start" fill="#1d2733">rött</text>
<line x1="143" y1="66" x2="268" y2="33" stroke="#2b3a4a" stroke-width="1.6" stroke-linecap="butt"/>
<text x="202.4" y="41.9" font-size="13" text-anchor="middle" fill="#2563c9">0,5</text>
<text x="274" y="38" font-size="13" text-anchor="start" fill="#1d2733">grönt</text>
<line x1="143" y1="66" x2="268" y2="99" stroke="#2b3a4a" stroke-width="1.6" stroke-linecap="butt"/>
<text x="202.4" y="98.1" font-size="13" text-anchor="middle" fill="#2563c9">0,5</text>
<text x="274" y="104" font-size="13" text-anchor="start" fill="#1d2733">rött</text>
</svg>
:::

**a)** Vi följer den översta vägen och multiplicerar sannolikheterna längs den:

$$ 0{,}6 \cdot 0{,}5 = 0{,}3 = 30\ \% $$

**Svar:** 0,3, alltså 30 %

**b)** Nu följer vi den nedersta vägen:

$$ 0{,}4 \cdot 0{,}5 = 0{,}2 = 20\ \% $$

**Svar:** 0,2, alltså 20 %
:::
:::

::: variant barn
**Fritids planerar ett tvådagarsläger. Enligt prognosen blir det uppehåll med sannolikheten 0,7 på fredagen och 0,6 på lördagen. Vi antar att dagarna inte påverkar varandra.<br>Hur stor är sannolikheten att<br>a) det blir uppehåll båda dagarna<br>b) det regnar båda dagarna?**

::: handskrift
typ: ma1a-tradjobb
variant: barn
:::

::: textlosning
Vi ritar ett träddiagram. Sannolikheterna från samma punkt ska tillsammans bli 1:

::: figur
<svg viewBox="-3 -106.4 329.7 216.2" width="482" height="316" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, sans-serif" role="img" aria-label="Ett träddiagram i två steg. Första steget: uppehåll med sannolikheten 0,7 och regn med 0,3. Andra steget, efter båda grenarna: uppehåll med 0,6 och regn med 0,4.">
<line x1="0" y1="0" x2="108" y2="-66" stroke="#2b3a4a" stroke-width="1.6" stroke-linecap="butt"/>
<text x="47" y="-40.5" font-size="13" text-anchor="middle" fill="#2563c9">0,7</text>
<text x="114" y="-61" font-size="13" text-anchor="start" fill="#1d2733">uppehåll</text>
<line x1="0" y1="0" x2="108" y2="66" stroke="#2b3a4a" stroke-width="1.6" stroke-linecap="butt"/>
<text x="47" y="48.5" font-size="13" text-anchor="middle" fill="#2563c9">0,3</text>
<text x="114" y="71" font-size="13" text-anchor="start" fill="#1d2733">regn</text>
<line x1="171.7" y1="-66" x2="268" y2="-99" stroke="#2b3a4a" stroke-width="1.6" stroke-linecap="butt"/>
<text x="215.8" y="-90.2" font-size="13" text-anchor="middle" fill="#2563c9">0,6</text>
<text x="274" y="-94" font-size="13" text-anchor="start" fill="#1d2733">uppehåll</text>
<line x1="171.7" y1="-66" x2="268" y2="-33" stroke="#2b3a4a" stroke-width="1.6" stroke-linecap="butt"/>
<text x="215.8" y="-33.8" font-size="13" text-anchor="middle" fill="#2563c9">0,4</text>
<text x="274" y="-28" font-size="13" text-anchor="start" fill="#1d2733">regn</text>
<line x1="148.3" y1="66" x2="268" y2="33" stroke="#2b3a4a" stroke-width="1.6" stroke-linecap="butt"/>
<text x="205" y="41.9" font-size="13" text-anchor="middle" fill="#2563c9">0,6</text>
<text x="274" y="38" font-size="13" text-anchor="start" fill="#1d2733">uppehåll</text>
<line x1="148.3" y1="66" x2="268" y2="99" stroke="#2b3a4a" stroke-width="1.6" stroke-linecap="butt"/>
<text x="205" y="98.1" font-size="13" text-anchor="middle" fill="#2563c9">0,4</text>
<text x="274" y="104" font-size="13" text-anchor="start" fill="#1d2733">regn</text>
</svg>
:::

**a)** Vi följer den översta vägen och multiplicerar sannolikheterna längs den:

$$ 0{,}7 \cdot 0{,}6 = 0{,}42 = 42\ \% $$

**Svar:** 0,42, alltså 42 %

**b)** Nu följer vi den nedersta vägen:

$$ 0{,}3 \cdot 0{,}4 = 0{,}12 = 12\ \% $$

**Svar:** 0,12, alltså 12 %
:::
:::

::: variant bygg
**En gjutning kräver två torra dagar i rad. En dag i juni regnar det med sannolikheten 0,3. Vi antar att dagarna inte påverkar varandra.<br>Hur stor är sannolikheten att<br>a) båda dagarna blir torra<br>b) det regnar båda dagarna?**

::: handskrift
typ: ma1a-tradjobb
variant: bygg
:::

::: textlosning
Vi ritar ett träddiagram. Sannolikheterna från samma punkt ska tillsammans bli 1:

::: figur
<svg viewBox="-3 -106.4 306.3 216.2" width="448" height="316" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, sans-serif" role="img" aria-label="Ett träddiagram i två steg. Första steget: torrt med sannolikheten 0,7 och regn med 0,3. Andra steget, efter båda grenarna: torrt med 0,7 och regn med 0,3.">
<line x1="0" y1="0" x2="108" y2="-66" stroke="#2b3a4a" stroke-width="1.6" stroke-linecap="butt"/>
<text x="47" y="-40.5" font-size="13" text-anchor="middle" fill="#2563c9">0,7</text>
<text x="114" y="-61" font-size="13" text-anchor="start" fill="#1d2733">torrt</text>
<line x1="0" y1="0" x2="108" y2="66" stroke="#2b3a4a" stroke-width="1.6" stroke-linecap="butt"/>
<text x="47" y="48.5" font-size="13" text-anchor="middle" fill="#2563c9">0,3</text>
<text x="114" y="71" font-size="13" text-anchor="start" fill="#1d2733">regn</text>
<line x1="147.5" y1="-66" x2="268" y2="-99" stroke="#2b3a4a" stroke-width="1.6" stroke-linecap="butt"/>
<text x="204.6" y="-90.1" font-size="13" text-anchor="middle" fill="#2563c9">0,7</text>
<text x="274" y="-94" font-size="13" text-anchor="start" fill="#1d2733">torrt</text>
<line x1="147.5" y1="-66" x2="268" y2="-33" stroke="#2b3a4a" stroke-width="1.6" stroke-linecap="butt"/>
<text x="204.6" y="-33.9" font-size="13" text-anchor="middle" fill="#2563c9">0,3</text>
<text x="274" y="-28" font-size="13" text-anchor="start" fill="#1d2733">regn</text>
<line x1="148.3" y1="66" x2="268" y2="33" stroke="#2b3a4a" stroke-width="1.6" stroke-linecap="butt"/>
<text x="205" y="41.9" font-size="13" text-anchor="middle" fill="#2563c9">0,7</text>
<text x="274" y="38" font-size="13" text-anchor="start" fill="#1d2733">torrt</text>
<line x1="148.3" y1="66" x2="268" y2="99" stroke="#2b3a4a" stroke-width="1.6" stroke-linecap="butt"/>
<text x="205" y="98.1" font-size="13" text-anchor="middle" fill="#2563c9">0,3</text>
<text x="274" y="104" font-size="13" text-anchor="start" fill="#1d2733">regn</text>
</svg>
:::

**a)** Vi följer den översta vägen och multiplicerar sannolikheterna längs den:

$$ 0{,}7 \cdot 0{,}7 = 0{,}49 = 49\ \% $$

**Svar:** 0,49, alltså 49 %

**b)** Nu följer vi den nedersta vägen:

$$ 0{,}3 \cdot 0{,}3 = 0{,}09 = 9\ \% $$

**Svar:** 0,09, alltså 9 %
:::
:::

::: variant el
**Ett inbrottslarm har en sensor och en siren. Sensorn fungerar med sannolikheten 0,95 och sirenen med sannolikheten 0,98. De påverkar inte varandra.<br>Hur stor är sannolikheten att<br>a) både sensorn och sirenen fungerar<br>b) båda är trasiga?**

::: handskrift
typ: ma1a-tradjobb
variant: el
:::

::: textlosning
Vi ritar ett träddiagram. Sannolikheterna från samma punkt ska tillsammans bli 1:

::: figur
<svg viewBox="-3 -106.4 328.9 216.2" width="481" height="316" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, sans-serif" role="img" aria-label="Ett träddiagram i två steg. Första steget: fungerar med sannolikheten 0,95 och fel med 0,05. Andra steget, efter båda grenarna: fungerar med 0,98 och fel med 0,02.">
<line x1="0" y1="0" x2="108" y2="-66" stroke="#2b3a4a" stroke-width="1.6" stroke-linecap="butt"/>
<text x="46" y="-42.1" font-size="13" text-anchor="middle" fill="#2563c9">0,95</text>
<text x="114" y="-61" font-size="13" text-anchor="start" fill="#1d2733">fungerar</text>
<line x1="0" y1="0" x2="108" y2="66" stroke="#2b3a4a" stroke-width="1.6" stroke-linecap="butt"/>
<text x="46" y="50.1" font-size="13" text-anchor="middle" fill="#2563c9">0,05</text>
<text x="114" y="71" font-size="13" text-anchor="start" fill="#1d2733">fel</text>
<line x1="170.9" y1="-66" x2="268" y2="-99" stroke="#2b3a4a" stroke-width="1.6" stroke-linecap="butt"/>
<text x="215.1" y="-91.3" font-size="13" text-anchor="middle" fill="#2563c9">0,98</text>
<text x="274" y="-94" font-size="13" text-anchor="start" fill="#1d2733">fungerar</text>
<line x1="170.9" y1="-66" x2="268" y2="-33" stroke="#2b3a4a" stroke-width="1.6" stroke-linecap="butt"/>
<text x="215.1" y="-32.7" font-size="13" text-anchor="middle" fill="#2563c9">0,02</text>
<text x="274" y="-28" font-size="13" text-anchor="start" fill="#1d2733">fel</text>
<line x1="136" y1="66" x2="268" y2="33" stroke="#2b3a4a" stroke-width="1.6" stroke-linecap="butt"/>
<text x="198.9" y="41.2" font-size="13" text-anchor="middle" fill="#2563c9">0,98</text>
<text x="274" y="38" font-size="13" text-anchor="start" fill="#1d2733">fungerar</text>
<line x1="136" y1="66" x2="268" y2="99" stroke="#2b3a4a" stroke-width="1.6" stroke-linecap="butt"/>
<text x="198.9" y="98.8" font-size="13" text-anchor="middle" fill="#2563c9">0,02</text>
<text x="274" y="104" font-size="13" text-anchor="start" fill="#1d2733">fel</text>
</svg>
:::

**a)** Vi följer den översta vägen och multiplicerar sannolikheterna längs den:

$$ 0{,}95 \cdot 0{,}98 = 0{,}931 = 93{,}1\ \% $$

**Svar:** 0,931, alltså 93,1 %

**b)** Nu följer vi den nedersta vägen:

$$ 0{,}05 \cdot 0{,}02 = 0{,}001 = 0{,}1\ \% $$

**Svar:** 0,001, alltså 0,1 %
:::
:::

::: variant fordon
**En leverans lastas om på vägen. Den första bilen kommer fram i tid med sannolikheten 0,9 och den andra med sannolikheten 0,85. De påverkar inte varandra.<br>Hur stor är sannolikheten att<br>a) båda bilarna kommer i tid<br>b) båda bilarna är sena?**

::: handskrift
typ: ma1a-tradjobb
variant: fordon
:::

::: textlosning
Vi ritar ett träddiagram. Sannolikheterna från samma punkt ska tillsammans bli 1:

::: figur
<svg viewBox="-3 -106.4 301.9 216.2" width="441" height="316" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, sans-serif" role="img" aria-label="Ett träddiagram i två steg. Första steget: i tid med sannolikheten 0,9 och sen med 0,1. Andra steget, efter båda grenarna: i tid med 0,85 och sen med 0,15.">
<line x1="0" y1="0" x2="108" y2="-66" stroke="#2b3a4a" stroke-width="1.6" stroke-linecap="butt"/>
<text x="47" y="-40.5" font-size="13" text-anchor="middle" fill="#2563c9">0,9</text>
<text x="114" y="-61" font-size="13" text-anchor="start" fill="#1d2733">i tid</text>
<line x1="0" y1="0" x2="108" y2="66" stroke="#2b3a4a" stroke-width="1.6" stroke-linecap="butt"/>
<text x="47" y="48.5" font-size="13" text-anchor="middle" fill="#2563c9">0,1</text>
<text x="114" y="71" font-size="13" text-anchor="start" fill="#1d2733">sen</text>
<line x1="143.9" y1="-66" x2="268" y2="-99" stroke="#2b3a4a" stroke-width="1.6" stroke-linecap="butt"/>
<text x="202.7" y="-90.9" font-size="13" text-anchor="middle" fill="#2563c9">0,85</text>
<text x="274" y="-94" font-size="13" text-anchor="start" fill="#1d2733">i tid</text>
<line x1="143.9" y1="-66" x2="268" y2="-33" stroke="#2b3a4a" stroke-width="1.6" stroke-linecap="butt"/>
<text x="202.7" y="-33.1" font-size="13" text-anchor="middle" fill="#2563c9">0,15</text>
<text x="274" y="-28" font-size="13" text-anchor="start" fill="#1d2733">sen</text>
<line x1="141.7" y1="66" x2="268" y2="33" stroke="#2b3a4a" stroke-width="1.6" stroke-linecap="butt"/>
<text x="201.6" y="41.1" font-size="13" text-anchor="middle" fill="#2563c9">0,85</text>
<text x="274" y="38" font-size="13" text-anchor="start" fill="#1d2733">i tid</text>
<line x1="141.7" y1="66" x2="268" y2="99" stroke="#2b3a4a" stroke-width="1.6" stroke-linecap="butt"/>
<text x="201.6" y="98.9" font-size="13" text-anchor="middle" fill="#2563c9">0,15</text>
<text x="274" y="104" font-size="13" text-anchor="start" fill="#1d2733">sen</text>
</svg>
:::

**a)** Vi följer den översta vägen och multiplicerar sannolikheterna längs den:

$$ 0{,}9 \cdot 0{,}85 = 0{,}765 = 76{,}5\ \% $$

**Svar:** 0,765, alltså 76,5 %

**b)** Nu följer vi den nedersta vägen:

$$ 0{,}1 \cdot 0{,}15 = 0{,}015 = 1{,}5\ \% $$

**Svar:** 0,015, alltså 1,5 %
:::
:::

::: variant frisor
**Två kunder har bokat tid samma eftermiddag. Var och en kommer med sannolikheten 0,95. Kunderna påverkar inte varandra.<br>Hur stor är sannolikheten att<br>a) båda kunderna kommer<br>b) båda kunderna uteblir?**

::: handskrift
typ: ma1a-tradjobb
variant: frisor
:::

::: textlosning
Vi ritar ett träddiagram. Sannolikheterna från samma punkt ska tillsammans bli 1:

::: figur
<svg viewBox="-3 -106.4 327.8 216.2" width="479" height="316" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, sans-serif" role="img" aria-label="Ett träddiagram i två steg. Första steget: kommer med sannolikheten 0,95 och uteblir med 0,05. Andra steget, efter båda grenarna: kommer med 0,95 och uteblir med 0,05.">
<line x1="0" y1="0" x2="108" y2="-66" stroke="#2b3a4a" stroke-width="1.6" stroke-linecap="butt"/>
<text x="46" y="-42.1" font-size="13" text-anchor="middle" fill="#2563c9">0,95</text>
<text x="114" y="-61" font-size="13" text-anchor="start" fill="#1d2733">kommer</text>
<line x1="0" y1="0" x2="108" y2="66" stroke="#2b3a4a" stroke-width="1.6" stroke-linecap="butt"/>
<text x="46" y="50.1" font-size="13" text-anchor="middle" fill="#2563c9">0,05</text>
<text x="114" y="71" font-size="13" text-anchor="start" fill="#1d2733">uteblir</text>
<line x1="169.8" y1="-66" x2="268" y2="-99" stroke="#2b3a4a" stroke-width="1.6" stroke-linecap="butt"/>
<text x="214.6" y="-91.3" font-size="13" text-anchor="middle" fill="#2563c9">0,95</text>
<text x="274" y="-94" font-size="13" text-anchor="start" fill="#1d2733">kommer</text>
<line x1="169.8" y1="-66" x2="268" y2="-33" stroke="#2b3a4a" stroke-width="1.6" stroke-linecap="butt"/>
<text x="214.6" y="-32.7" font-size="13" text-anchor="middle" fill="#2563c9">0,05</text>
<text x="274" y="-28" font-size="13" text-anchor="start" fill="#1d2733">uteblir</text>
<line x1="159" y1="66" x2="268" y2="33" stroke="#2b3a4a" stroke-width="1.6" stroke-linecap="butt"/>
<text x="209.7" y="40.9" font-size="13" text-anchor="middle" fill="#2563c9">0,95</text>
<text x="274" y="38" font-size="13" text-anchor="start" fill="#1d2733">kommer</text>
<line x1="159" y1="66" x2="268" y2="99" stroke="#2b3a4a" stroke-width="1.6" stroke-linecap="butt"/>
<text x="209.7" y="99.1" font-size="13" text-anchor="middle" fill="#2563c9">0,05</text>
<text x="274" y="104" font-size="13" text-anchor="start" fill="#1d2733">uteblir</text>
</svg>
:::

**a)** Vi följer den översta vägen och multiplicerar sannolikheterna längs den:

$$ 0{,}95 \cdot 0{,}95 = 0{,}9025 = 90{,}25\ \% $$

**Svar:** 0,9025, alltså 90,25 %

**b)** Nu följer vi den nedersta vägen:

$$ 0{,}05 \cdot 0{,}05 = 0{,}0025 = 0{,}25\ \% $$

**Svar:** 0,0025, alltså 0,25 %
:::
:::

::: variant handel
**Inför en kampanj ska två leverantörer leverera. Den ena levererar i tid med sannolikheten 0,9 och den andra med sannolikheten 0,8. De påverkar inte varandra.<br>Hur stor är sannolikheten att<br>a) båda leveranserna kommer i tid<br>b) båda leveranserna är sena?**

::: handskrift
typ: ma1a-tradjobb
variant: handel
:::

::: textlosning
Vi ritar ett träddiagram. Sannolikheterna från samma punkt ska tillsammans bli 1:

::: figur
<svg viewBox="-3 -106.4 301.9 216.2" width="441" height="316" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, sans-serif" role="img" aria-label="Ett träddiagram i två steg. Första steget: i tid med sannolikheten 0,9 och sen med 0,1. Andra steget, efter båda grenarna: i tid med 0,8 och sen med 0,2.">
<line x1="0" y1="0" x2="108" y2="-66" stroke="#2b3a4a" stroke-width="1.6" stroke-linecap="butt"/>
<text x="47" y="-40.5" font-size="13" text-anchor="middle" fill="#2563c9">0,9</text>
<text x="114" y="-61" font-size="13" text-anchor="start" fill="#1d2733">i tid</text>
<line x1="0" y1="0" x2="108" y2="66" stroke="#2b3a4a" stroke-width="1.6" stroke-linecap="butt"/>
<text x="47" y="48.5" font-size="13" text-anchor="middle" fill="#2563c9">0,1</text>
<text x="114" y="71" font-size="13" text-anchor="start" fill="#1d2733">sen</text>
<line x1="143.9" y1="-66" x2="268" y2="-99" stroke="#2b3a4a" stroke-width="1.6" stroke-linecap="butt"/>
<text x="202.9" y="-90.1" font-size="13" text-anchor="middle" fill="#2563c9">0,8</text>
<text x="274" y="-94" font-size="13" text-anchor="start" fill="#1d2733">i tid</text>
<line x1="143.9" y1="-66" x2="268" y2="-33" stroke="#2b3a4a" stroke-width="1.6" stroke-linecap="butt"/>
<text x="202.9" y="-33.9" font-size="13" text-anchor="middle" fill="#2563c9">0,2</text>
<text x="274" y="-28" font-size="13" text-anchor="start" fill="#1d2733">sen</text>
<line x1="141.7" y1="66" x2="268" y2="33" stroke="#2b3a4a" stroke-width="1.6" stroke-linecap="butt"/>
<text x="201.8" y="42" font-size="13" text-anchor="middle" fill="#2563c9">0,8</text>
<text x="274" y="38" font-size="13" text-anchor="start" fill="#1d2733">i tid</text>
<line x1="141.7" y1="66" x2="268" y2="99" stroke="#2b3a4a" stroke-width="1.6" stroke-linecap="butt"/>
<text x="201.8" y="98" font-size="13" text-anchor="middle" fill="#2563c9">0,2</text>
<text x="274" y="104" font-size="13" text-anchor="start" fill="#1d2733">sen</text>
</svg>
:::

**a)** Vi följer den översta vägen och multiplicerar sannolikheterna längs den:

$$ 0{,}9 \cdot 0{,}8 = 0{,}72 = 72\ \% $$

**Svar:** 0,72, alltså 72 %

**b)** Nu följer vi den nedersta vägen:

$$ 0{,}1 \cdot 0{,}2 = 0{,}02 = 2\ \% $$

**Svar:** 0,02, alltså 2 %
:::
:::

::: variant hotell
**En grupp gäster ska hämtas på flygplatsen. Flyget landar i tid med sannolikheten 0,8 och bussen är på plats i tid med sannolikheten 0,95. De påverkar inte varandra.<br>Hur stor är sannolikheten att<br>a) både flyget och bussen är i tid<br>b) både flyget och bussen är sena?**

::: handskrift
typ: ma1a-tradjobb
variant: hotell
:::

::: textlosning
Vi ritar ett träddiagram. Sannolikheterna från samma punkt ska tillsammans bli 1:

::: figur
<svg viewBox="-3 -106.4 301.9 216.2" width="441" height="316" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, sans-serif" role="img" aria-label="Ett träddiagram i två steg. Första steget: i tid med sannolikheten 0,8 och sen med 0,2. Andra steget, efter båda grenarna: i tid med 0,95 och sen med 0,05.">
<line x1="0" y1="0" x2="108" y2="-66" stroke="#2b3a4a" stroke-width="1.6" stroke-linecap="butt"/>
<text x="47" y="-40.5" font-size="13" text-anchor="middle" fill="#2563c9">0,8</text>
<text x="114" y="-61" font-size="13" text-anchor="start" fill="#1d2733">i tid</text>
<line x1="0" y1="0" x2="108" y2="66" stroke="#2b3a4a" stroke-width="1.6" stroke-linecap="butt"/>
<text x="47" y="48.5" font-size="13" text-anchor="middle" fill="#2563c9">0,2</text>
<text x="114" y="71" font-size="13" text-anchor="start" fill="#1d2733">sen</text>
<line x1="143.9" y1="-66" x2="268" y2="-99" stroke="#2b3a4a" stroke-width="1.6" stroke-linecap="butt"/>
<text x="202.7" y="-90.9" font-size="13" text-anchor="middle" fill="#2563c9">0,95</text>
<text x="274" y="-94" font-size="13" text-anchor="start" fill="#1d2733">i tid</text>
<line x1="143.9" y1="-66" x2="268" y2="-33" stroke="#2b3a4a" stroke-width="1.6" stroke-linecap="butt"/>
<text x="202.7" y="-33.1" font-size="13" text-anchor="middle" fill="#2563c9">0,05</text>
<text x="274" y="-28" font-size="13" text-anchor="start" fill="#1d2733">sen</text>
<line x1="141.7" y1="66" x2="268" y2="33" stroke="#2b3a4a" stroke-width="1.6" stroke-linecap="butt"/>
<text x="201.6" y="41.1" font-size="13" text-anchor="middle" fill="#2563c9">0,95</text>
<text x="274" y="38" font-size="13" text-anchor="start" fill="#1d2733">i tid</text>
<line x1="141.7" y1="66" x2="268" y2="99" stroke="#2b3a4a" stroke-width="1.6" stroke-linecap="butt"/>
<text x="201.6" y="98.9" font-size="13" text-anchor="middle" fill="#2563c9">0,05</text>
<text x="274" y="104" font-size="13" text-anchor="start" fill="#1d2733">sen</text>
</svg>
:::

**a)** Vi följer den översta vägen och multiplicerar sannolikheterna längs den:

$$ 0{,}8 \cdot 0{,}95 = 0{,}76 = 76\ \% $$

**Svar:** 0,76, alltså 76 %

**b)** Nu följer vi den nedersta vägen:

$$ 0{,}2 \cdot 0{,}05 = 0{,}01 = 1\ \% $$

**Svar:** 0,01, alltså 1 %
:::
:::

::: variant industri
**En produktionslinje har två maskiner efter varandra. Den första är i drift med sannolikheten 0,95 och den andra med sannolikheten 0,9. De påverkar inte varandra.<br>Hur stor är sannolikheten att<br>a) båda maskinerna är i drift, så att linjen går<br>b) båda maskinerna står still?**

::: handskrift
typ: ma1a-tradjobb
variant: industri
:::

::: textlosning
Vi ritar ett träddiagram. Sannolikheterna från samma punkt ska tillsammans bli 1:

::: figur
<svg viewBox="-3 -106.4 312.8 216.2" width="457" height="316" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, sans-serif" role="img" aria-label="Ett träddiagram i två steg. Första steget: i drift med sannolikheten 0,95 och stopp med 0,05. Andra steget, efter båda grenarna: i drift med 0,9 och stopp med 0,1.">
<line x1="0" y1="0" x2="108" y2="-66" stroke="#2b3a4a" stroke-width="1.6" stroke-linecap="butt"/>
<text x="46" y="-42.1" font-size="13" text-anchor="middle" fill="#2563c9">0,95</text>
<text x="114" y="-61" font-size="13" text-anchor="start" fill="#1d2733">i drift</text>
<line x1="0" y1="0" x2="108" y2="66" stroke="#2b3a4a" stroke-width="1.6" stroke-linecap="butt"/>
<text x="46" y="50.1" font-size="13" text-anchor="middle" fill="#2563c9">0,05</text>
<text x="114" y="71" font-size="13" text-anchor="start" fill="#1d2733">stopp</text>
<line x1="152.5" y1="-66" x2="268" y2="-99" stroke="#2b3a4a" stroke-width="1.6" stroke-linecap="butt"/>
<text x="206.9" y="-90.1" font-size="13" text-anchor="middle" fill="#2563c9">0,9</text>
<text x="274" y="-94" font-size="13" text-anchor="start" fill="#1d2733">i drift</text>
<line x1="152.5" y1="-66" x2="268" y2="-33" stroke="#2b3a4a" stroke-width="1.6" stroke-linecap="butt"/>
<text x="206.9" y="-33.9" font-size="13" text-anchor="middle" fill="#2563c9">0,1</text>
<text x="274" y="-28" font-size="13" text-anchor="start" fill="#1d2733">stopp</text>
<line x1="154.8" y1="66" x2="268" y2="33" stroke="#2b3a4a" stroke-width="1.6" stroke-linecap="butt"/>
<text x="208" y="41.9" font-size="13" text-anchor="middle" fill="#2563c9">0,9</text>
<text x="274" y="38" font-size="13" text-anchor="start" fill="#1d2733">i drift</text>
<line x1="154.8" y1="66" x2="268" y2="99" stroke="#2b3a4a" stroke-width="1.6" stroke-linecap="butt"/>
<text x="208" y="98.1" font-size="13" text-anchor="middle" fill="#2563c9">0,1</text>
<text x="274" y="104" font-size="13" text-anchor="start" fill="#1d2733">stopp</text>
</svg>
:::

**a)** Vi följer den översta vägen och multiplicerar sannolikheterna längs den:

$$ 0{,}95 \cdot 0{,}9 = 0{,}855 = 85{,}5\ \% $$

**Svar:** 0,855, alltså 85,5 %

**b)** Nu följer vi den nedersta vägen:

$$ 0{,}05 \cdot 0{,}1 = 0{,}005 = 0{,}5\ \% $$

**Svar:** 0,005, alltså 0,5 %
:::
:::

::: variant natur
**I en kruka sås två frön. Varje frö gror med sannolikheten 0,8. Fröna påverkar inte varandra.<br>Hur stor är sannolikheten att<br>a) båda fröna gror<br>b) inget av fröna gror?**

::: handskrift
typ: ma1a-tradjobb
variant: natur
:::

::: textlosning
Vi ritar ett träddiagram. Sannolikheterna från samma punkt ska tillsammans bli 1:

::: figur
<svg viewBox="-3 -106.4 317.8 216.2" width="464" height="316" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, sans-serif" role="img" aria-label="Ett träddiagram i två steg. Första steget: gror med sannolikheten 0,8 och gror ej med 0,2. Andra steget, efter båda grenarna: gror med 0,8 och gror ej med 0,2.">
<line x1="0" y1="0" x2="108" y2="-66" stroke="#2b3a4a" stroke-width="1.6" stroke-linecap="butt"/>
<text x="47" y="-40.5" font-size="13" text-anchor="middle" fill="#2563c9">0,8</text>
<text x="114" y="-61" font-size="13" text-anchor="start" fill="#1d2733">gror</text>
<line x1="0" y1="0" x2="108" y2="66" stroke="#2b3a4a" stroke-width="1.6" stroke-linecap="butt"/>
<text x="47" y="48.5" font-size="13" text-anchor="middle" fill="#2563c9">0,2</text>
<text x="114" y="71" font-size="13" text-anchor="start" fill="#1d2733">gror ej</text>
<line x1="146.3" y1="-66" x2="268" y2="-99" stroke="#2b3a4a" stroke-width="1.6" stroke-linecap="butt"/>
<text x="204" y="-90.1" font-size="13" text-anchor="middle" fill="#2563c9">0,8</text>
<text x="274" y="-94" font-size="13" text-anchor="start" fill="#1d2733">gror</text>
<line x1="146.3" y1="-66" x2="268" y2="-33" stroke="#2b3a4a" stroke-width="1.6" stroke-linecap="butt"/>
<text x="204" y="-33.9" font-size="13" text-anchor="middle" fill="#2563c9">0,2</text>
<text x="274" y="-28" font-size="13" text-anchor="start" fill="#1d2733">gror ej</text>
<line x1="159.8" y1="66" x2="268" y2="33" stroke="#2b3a4a" stroke-width="1.6" stroke-linecap="butt"/>
<text x="210.4" y="41.8" font-size="13" text-anchor="middle" fill="#2563c9">0,8</text>
<text x="274" y="38" font-size="13" text-anchor="start" fill="#1d2733">gror</text>
<line x1="159.8" y1="66" x2="268" y2="99" stroke="#2b3a4a" stroke-width="1.6" stroke-linecap="butt"/>
<text x="210.4" y="98.2" font-size="13" text-anchor="middle" fill="#2563c9">0,2</text>
<text x="274" y="104" font-size="13" text-anchor="start" fill="#1d2733">gror ej</text>
</svg>
:::

**a)** Vi följer den översta vägen och multiplicerar sannolikheterna längs den:

$$ 0{,}8 \cdot 0{,}8 = 0{,}64 = 64\ \% $$

**Svar:** 0,64, alltså 64 %

**b)** Nu följer vi den nedersta vägen:

$$ 0{,}2 \cdot 0{,}2 = 0{,}04 = 4\ \% $$

**Svar:** 0,04, alltså 4 %
:::
:::

::: variant restaurang
**Inför en lunch ska fisken och grönsakerna levereras. Fisken kommer i tid med sannolikheten 0,95 och grönsakerna med sannolikheten 0,8. De påverkar inte varandra.<br>Hur stor är sannolikheten att<br>a) båda leveranserna kommer i tid<br>b) båda leveranserna är sena?**

::: handskrift
typ: ma1a-tradjobb
variant: restaurang
:::

::: textlosning
Vi ritar ett träddiagram. Sannolikheterna från samma punkt ska tillsammans bli 1:

::: figur
<svg viewBox="-3 -106.4 301.9 216.2" width="441" height="316" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, sans-serif" role="img" aria-label="Ett träddiagram i två steg. Första steget: i tid med sannolikheten 0,95 och sen med 0,05. Andra steget, efter båda grenarna: i tid med 0,8 och sen med 0,2.">
<line x1="0" y1="0" x2="108" y2="-66" stroke="#2b3a4a" stroke-width="1.6" stroke-linecap="butt"/>
<text x="46" y="-42.1" font-size="13" text-anchor="middle" fill="#2563c9">0,95</text>
<text x="114" y="-61" font-size="13" text-anchor="start" fill="#1d2733">i tid</text>
<line x1="0" y1="0" x2="108" y2="66" stroke="#2b3a4a" stroke-width="1.6" stroke-linecap="butt"/>
<text x="46" y="50.1" font-size="13" text-anchor="middle" fill="#2563c9">0,05</text>
<text x="114" y="71" font-size="13" text-anchor="start" fill="#1d2733">sen</text>
<line x1="143.9" y1="-66" x2="268" y2="-99" stroke="#2b3a4a" stroke-width="1.6" stroke-linecap="butt"/>
<text x="202.9" y="-90.1" font-size="13" text-anchor="middle" fill="#2563c9">0,8</text>
<text x="274" y="-94" font-size="13" text-anchor="start" fill="#1d2733">i tid</text>
<line x1="143.9" y1="-66" x2="268" y2="-33" stroke="#2b3a4a" stroke-width="1.6" stroke-linecap="butt"/>
<text x="202.9" y="-33.9" font-size="13" text-anchor="middle" fill="#2563c9">0,2</text>
<text x="274" y="-28" font-size="13" text-anchor="start" fill="#1d2733">sen</text>
<line x1="141.7" y1="66" x2="268" y2="33" stroke="#2b3a4a" stroke-width="1.6" stroke-linecap="butt"/>
<text x="201.8" y="42" font-size="13" text-anchor="middle" fill="#2563c9">0,8</text>
<text x="274" y="38" font-size="13" text-anchor="start" fill="#1d2733">i tid</text>
<line x1="141.7" y1="66" x2="268" y2="99" stroke="#2b3a4a" stroke-width="1.6" stroke-linecap="butt"/>
<text x="201.8" y="98" font-size="13" text-anchor="middle" fill="#2563c9">0,2</text>
<text x="274" y="104" font-size="13" text-anchor="start" fill="#1d2733">sen</text>
</svg>
:::

**a)** Vi följer den översta vägen och multiplicerar sannolikheterna längs den:

$$ 0{,}95 \cdot 0{,}8 = 0{,}76 = 76\ \% $$

**Svar:** 0,76, alltså 76 %

**b)** Nu följer vi den nedersta vägen:

$$ 0{,}05 \cdot 0{,}2 = 0{,}01 = 1\ \% $$

**Svar:** 0,01, alltså 1 %
:::
:::

::: variant vvs
**En avloppspump styrs av en nivåvakt. Nivåvakten fungerar med sannolikheten 0,9 och pumpen startar med sannolikheten 0,99. De påverkar inte varandra.<br>Hur stor är sannolikheten att<br>a) både nivåvakten och pumpen fungerar<br>b) båda är trasiga?**

::: handskrift
typ: ma1a-tradjobb
variant: vvs
:::

::: textlosning
Vi ritar ett träddiagram. Sannolikheterna från samma punkt ska tillsammans bli 1:

::: figur
<svg viewBox="-3 -106.4 328.9 216.2" width="481" height="316" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, sans-serif" role="img" aria-label="Ett träddiagram i två steg. Första steget: fungerar med sannolikheten 0,9 och fel med 0,1. Andra steget, efter båda grenarna: fungerar med 0,99 och fel med 0,01.">
<line x1="0" y1="0" x2="108" y2="-66" stroke="#2b3a4a" stroke-width="1.6" stroke-linecap="butt"/>
<text x="47" y="-40.5" font-size="13" text-anchor="middle" fill="#2563c9">0,9</text>
<text x="114" y="-61" font-size="13" text-anchor="start" fill="#1d2733">fungerar</text>
<line x1="0" y1="0" x2="108" y2="66" stroke="#2b3a4a" stroke-width="1.6" stroke-linecap="butt"/>
<text x="47" y="48.5" font-size="13" text-anchor="middle" fill="#2563c9">0,1</text>
<text x="114" y="71" font-size="13" text-anchor="start" fill="#1d2733">fel</text>
<line x1="170.9" y1="-66" x2="268" y2="-99" stroke="#2b3a4a" stroke-width="1.6" stroke-linecap="butt"/>
<text x="215.1" y="-91.3" font-size="13" text-anchor="middle" fill="#2563c9">0,99</text>
<text x="274" y="-94" font-size="13" text-anchor="start" fill="#1d2733">fungerar</text>
<line x1="170.9" y1="-66" x2="268" y2="-33" stroke="#2b3a4a" stroke-width="1.6" stroke-linecap="butt"/>
<text x="215.1" y="-32.7" font-size="13" text-anchor="middle" fill="#2563c9">0,01</text>
<text x="274" y="-28" font-size="13" text-anchor="start" fill="#1d2733">fel</text>
<line x1="136" y1="66" x2="268" y2="33" stroke="#2b3a4a" stroke-width="1.6" stroke-linecap="butt"/>
<text x="198.9" y="41.2" font-size="13" text-anchor="middle" fill="#2563c9">0,99</text>
<text x="274" y="38" font-size="13" text-anchor="start" fill="#1d2733">fungerar</text>
<line x1="136" y1="66" x2="268" y2="99" stroke="#2b3a4a" stroke-width="1.6" stroke-linecap="butt"/>
<text x="198.9" y="98.8" font-size="13" text-anchor="middle" fill="#2563c9">0,01</text>
<text x="274" y="104" font-size="13" text-anchor="start" fill="#1d2733">fel</text>
</svg>
:::

**a)** Vi följer den översta vägen och multiplicerar sannolikheterna längs den:

$$ 0{,}9 \cdot 0{,}99 = 0{,}891 = 89{,}1\ \% $$

**Svar:** 0,891, alltså 89,1 %

**b)** Nu följer vi den nedersta vägen:

$$ 0{,}1 \cdot 0{,}01 = 0{,}001 = 0{,}1\ \% $$

**Svar:** 0,001, alltså 0,1 %
:::
:::

::: variant vard
**Ett snabbtest visar rätt resultat med sannolikheten 0,9. En patient testas två gånger, och testen påverkar inte varandra.<br>Hur stor är sannolikheten att<br>a) båda testen visar rätt<br>b) båda testen visar fel?**

::: handskrift
typ: ma1a-tradjobb
variant: vard
:::

::: textlosning
Vi ritar ett träddiagram. Sannolikheterna från samma punkt ska tillsammans bli 1:

::: figur
<svg viewBox="-3 -106.4 300 216.2" width="438" height="316" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, sans-serif" role="img" aria-label="Ett träddiagram i två steg. Första steget: rätt med sannolikheten 0,9 och fel med 0,1. Andra steget, efter båda grenarna: rätt med 0,9 och fel med 0,1.">
<line x1="0" y1="0" x2="108" y2="-66" stroke="#2b3a4a" stroke-width="1.6" stroke-linecap="butt"/>
<text x="47" y="-40.5" font-size="13" text-anchor="middle" fill="#2563c9">0,9</text>
<text x="114" y="-61" font-size="13" text-anchor="start" fill="#1d2733">rätt</text>
<line x1="0" y1="0" x2="108" y2="66" stroke="#2b3a4a" stroke-width="1.6" stroke-linecap="butt"/>
<text x="47" y="48.5" font-size="13" text-anchor="middle" fill="#2563c9">0,1</text>
<text x="114" y="71" font-size="13" text-anchor="start" fill="#1d2733">fel</text>
<line x1="142" y1="-66" x2="268" y2="-99" stroke="#2b3a4a" stroke-width="1.6" stroke-linecap="butt"/>
<text x="202" y="-90" font-size="13" text-anchor="middle" fill="#2563c9">0,9</text>
<text x="274" y="-94" font-size="13" text-anchor="start" fill="#1d2733">rätt</text>
<line x1="142" y1="-66" x2="268" y2="-33" stroke="#2b3a4a" stroke-width="1.6" stroke-linecap="butt"/>
<text x="202" y="-34" font-size="13" text-anchor="middle" fill="#2563c9">0,1</text>
<text x="274" y="-28" font-size="13" text-anchor="start" fill="#1d2733">fel</text>
<line x1="136" y1="66" x2="268" y2="33" stroke="#2b3a4a" stroke-width="1.6" stroke-linecap="butt"/>
<text x="199.1" y="42" font-size="13" text-anchor="middle" fill="#2563c9">0,9</text>
<text x="274" y="38" font-size="13" text-anchor="start" fill="#1d2733">rätt</text>
<line x1="136" y1="66" x2="268" y2="99" stroke="#2b3a4a" stroke-width="1.6" stroke-linecap="butt"/>
<text x="199.1" y="98" font-size="13" text-anchor="middle" fill="#2563c9">0,1</text>
<text x="274" y="104" font-size="13" text-anchor="start" fill="#1d2733">fel</text>
</svg>
:::

**a)** Vi följer den översta vägen och multiplicerar sannolikheterna längs den:

$$ 0{,}9 \cdot 0{,}9 = 0{,}81 = 81\ \% $$

**Svar:** 0,81, alltså 81 %

**b)** Nu följer vi den nedersta vägen:

$$ 0{,}1 \cdot 0{,}1 = 0{,}01 = 1\ \% $$

**Svar:** 0,01, alltså 1 %
:::
:::
:::

## Beroende händelser

Två händelser är **beroende** om den ena påverkar den andra. Tar man
något utan att lägga tillbaka det, ändras det som finns kvar. Då ändras
också sannolikheterna i andra steget.

::: exempel "Exempel 3 — Utan att lägga tillbaka"
hjälpmedel: utan
**I en låda ligger 10 batterier. 3 av dem är urladdade. Du tar två batterier utan att lägga tillbaka något. Hur stor är sannolikheten att<br>a) båda är urladdade<br>b) båda fungerar?**

::: handskrift
typ: ma1a-batterier
:::

::: textlosning
Efter första draget finns 9 batterier kvar. Har du tagit ett urladdat
finns 2 urladdade kvar, annars 3:

::: figur
<svg viewBox="-3 -115 328.9 235" width="481" height="343" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, sans-serif" role="img" aria-label="Ett träddiagram för två batterier som tas utan återläggning. Första: urladdat 3 tiondelar, fungerar 7 tiondelar. Efter ett urladdat: urladdat 2 niondelar, fungerar 7 niondelar. Efter ett som fungerar: urladdat 3 niondelar, fungerar 6 niondelar.">
<line x1="0" y1="0" x2="108" y2="-66" stroke="#2b3a4a" stroke-width="1.6" stroke-linecap="butt"/>
<text x="42.9" y="-53.1" font-size="12" text-anchor="middle" fill="#2563c9">3</text>
<text x="42.9" y="-38.1" font-size="12" text-anchor="middle" fill="#2563c9">10</text>
<line x1="34.5" y1="-49.1" x2="51.4" y2="-49.1" stroke="#2563c9" stroke-width="1.2"/>
<text x="114" y="-61" font-size="13" text-anchor="start" fill="#1d2733">urladdat</text>
<line x1="0" y1="0" x2="108" y2="66" stroke="#2b3a4a" stroke-width="1.6" stroke-linecap="butt"/>
<text x="42.9" y="49.1" font-size="12" text-anchor="middle" fill="#2563c9">7</text>
<text x="42.9" y="64.1" font-size="12" text-anchor="middle" fill="#2563c9">10</text>
<line x1="34.5" y1="53.1" x2="51.4" y2="53.1" stroke="#2563c9" stroke-width="1.2"/>
<text x="114" y="71" font-size="13" text-anchor="start" fill="#1d2733">fungerar</text>
<line x1="170" y1="-66" x2="268" y2="-99" stroke="#2b3a4a" stroke-width="1.6" stroke-linecap="butt"/>
<text x="212.6" y="-103.3" font-size="12" text-anchor="middle" fill="#2563c9">2</text>
<text x="212.6" y="-88.3" font-size="12" text-anchor="middle" fill="#2563c9">9</text>
<line x1="207.4" y1="-99.3" x2="217.9" y2="-99.3" stroke="#2563c9" stroke-width="1.2"/>
<text x="274" y="-94" font-size="13" text-anchor="start" fill="#1d2733">urladdat</text>
<line x1="170" y1="-66" x2="268" y2="-33" stroke="#2b3a4a" stroke-width="1.6" stroke-linecap="butt"/>
<text x="212.6" y="-32.7" font-size="12" text-anchor="middle" fill="#2563c9">7</text>
<text x="212.6" y="-17.7" font-size="12" text-anchor="middle" fill="#2563c9">9</text>
<line x1="207.4" y1="-28.7" x2="217.9" y2="-28.7" stroke="#2563c9" stroke-width="1.2"/>
<text x="274" y="-28" font-size="13" text-anchor="start" fill="#1d2733">fungerar</text>
<line x1="170.9" y1="66" x2="268" y2="33" stroke="#2b3a4a" stroke-width="1.6" stroke-linecap="butt"/>
<text x="213.1" y="28.7" font-size="12" text-anchor="middle" fill="#2563c9">3</text>
<text x="213.1" y="43.7" font-size="12" text-anchor="middle" fill="#2563c9">9</text>
<line x1="207.8" y1="32.7" x2="218.3" y2="32.7" stroke="#2563c9" stroke-width="1.2"/>
<text x="274" y="38" font-size="13" text-anchor="start" fill="#1d2733">urladdat</text>
<line x1="170.9" y1="66" x2="268" y2="99" stroke="#2b3a4a" stroke-width="1.6" stroke-linecap="butt"/>
<text x="213.1" y="99.3" font-size="12" text-anchor="middle" fill="#2563c9">6</text>
<text x="213.1" y="114.3" font-size="12" text-anchor="middle" fill="#2563c9">9</text>
<line x1="207.8" y1="103.3" x2="218.3" y2="103.3" stroke="#2563c9" stroke-width="1.2"/>
<text x="274" y="104" font-size="13" text-anchor="start" fill="#1d2733">fungerar</text>
</svg>
:::

**a)** Den översta vägen:

$$ \frac{3}{10} \cdot \frac{2}{9} = \frac{6}{90} = \frac{1}{15} \approx 0{,}067 $$

**Svar:** $\dfrac{1}{15}$, cirka 7 %

**b)** Den nedersta vägen:

$$ \frac{7}{10} \cdot \frac{6}{9} = \frac{42}{90} = \frac{7}{15} \approx 0{,}47 $$

**Svar:** $\dfrac{7}{15}$, cirka 47 %
:::
:::

::: sammanfattning "Sammanfattning"
::: sampunkt "Träddiagram"
- Ett steg i taget, en gren per utfall.
- Grenarna från samma punkt blir tillsammans 1.
:::

::: sampunkt "Räkna"
- Längs en väg: multiplicera.
- Flera vägar med samma resultat: addera.
:::

::: sampunkt "Oberoende"
- Den ena påverkar inte den andra.
- Samma sannolikheter i varje steg.
:::

::: sampunkt "Beroende"
- Utan att lägga tillbaka ändras det som finns kvar.
- Räkna om täljare och nämnare i andra steget.
:::
:::
