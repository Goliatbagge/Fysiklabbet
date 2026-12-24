---
id: ma1a-8.2
title: Träddiagram, beroende och oberoende händelser
course: Matematik nivå 1a
chapter: Sannolikhet och statistik
chapterNumber: 8
section: '8.2'
---

# Träddiagram, beroende och oberoende händelser

Ofta händer saker i flera steg: två trafikljus på väg till jobbet, två leveranser eller
två lotter. Ett **träddiagram** visar alla sätt som det kan gå på. Med det räknar man ut
hur troligt varje sätt är.

## Träddiagram

Lova kastar två bollar mot en korg. För varje boll är sannolikheten 0,6 att hon träffar
och 0,4 att hon missar. I träddiagrammet nedan ritas varje steg med **grenar**, en gren
för varje sak som kan hända. Sannolikheten står vid grenen.

::: figur
<svg viewBox="-4 -131 262 234" width="380" height="339" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, sans-serif" role="img" aria-label="Ett träddiagram för två bollar. I varje steg är sannolikheten 0,6 för träff och 0,4 för miss. Vid vägarnas slut står 0,36, 0,24, 0,24 och 0,16. Vägen träff och träff är röd.">
<line x1="0" y1="0" x2="67.7" y2="-62" stroke="#c2410c" stroke-width="2.6" stroke-linecap="butt"/>
<text x="23.7" y="-36.6" font-size="15" text-anchor="middle" fill="#c2410c" font-weight="600">0,6</text>
<text x="73.7" y="-56.8" font-size="15" text-anchor="start" fill="#1d2733">träff</text>
<line x1="0" y1="0" x2="67.7" y2="62" stroke="#2b3a4a" stroke-width="1.6" stroke-linecap="butt"/>
<text x="23.7" y="47.4" font-size="15" text-anchor="middle" fill="#1d2733">0,4</text>
<text x="73.7" y="67.2" font-size="15" text-anchor="start" fill="#1d2733">miss</text>
<line x1="108" y1="-62" x2="177.6" y2="-93" stroke="#c2410c" stroke-width="2.6" stroke-linecap="butt"/>
<text x="137.3" y="-84.4" font-size="15" text-anchor="middle" fill="#c2410c" font-weight="600">0,6</text>
<text x="183.6" y="-87.8" font-size="15" text-anchor="start" fill="#1d2733">träff</text>
<line x1="108" y1="-62" x2="177.6" y2="-31" stroke="#2b3a4a" stroke-width="1.6" stroke-linecap="butt"/>
<text x="137.3" y="-28.8" font-size="15" text-anchor="middle" fill="#1d2733">0,4</text>
<text x="183.6" y="-25.8" font-size="15" text-anchor="start" fill="#1d2733">miss</text>
<line x1="109.9" y1="62" x2="177.6" y2="31" stroke="#2b3a4a" stroke-width="1.6" stroke-linecap="butt"/>
<text x="138.1" y="39.6" font-size="15" text-anchor="middle" fill="#1d2733">0,6</text>
<text x="183.6" y="36.2" font-size="15" text-anchor="start" fill="#1d2733">träff</text>
<line x1="109.9" y1="62" x2="177.6" y2="93" stroke="#2b3a4a" stroke-width="1.6" stroke-linecap="butt"/>
<text x="138.1" y="95.2" font-size="15" text-anchor="middle" fill="#1d2733">0,4</text>
<text x="183.6" y="98.2" font-size="15" text-anchor="start" fill="#1d2733">miss</text>
<text x="224.8" y="-87.8" font-size="15" text-anchor="start" fill="#c2410c" font-weight="600">0,36</text>
<text x="224.8" y="-25.8" font-size="15" text-anchor="start" fill="#1d2733" font-weight="600">0,24</text>
<text x="224.8" y="36.2" font-size="15" text-anchor="start" fill="#1d2733" font-weight="600">0,24</text>
<text x="224.8" y="98.2" font-size="15" text-anchor="start" fill="#1d2733" font-weight="600">0,16</text>
<text x="88.3" y="-117" font-size="15" text-anchor="middle" fill="#5b6b7a">boll 1</text>
<text x="198.2" y="-117" font-size="15" text-anchor="middle" fill="#5b6b7a">boll 2</text>
</svg>

En väg går från start till slut. Den röda vägen är träff med båda bollarna. Längst till höger
står sannolikheten för hela vägen.
:::

Varför blir den röda vägen 0,36? Tänk dig att Lova gör det här 100 gånger. Då kan man
räkna med att hon träffar med den första bollen cirka 60 gånger. Av de 60 gångerna träffar
hon även med den andra bollen cirka $0{,}6 \cdot 60 = 36$ gånger. Det är 36 gånger av 100, alltså
$\dfrac{36}{100} = 0{,}36$. Samma svar får man med $0{,}6 \cdot 0{,}6$.

::: formel "Räkna i ett träddiagram"
1. **Grenarna från samma punkt** är tillsammans 1:
$$
0{,}6 + 0{,}4 = 1
$$
2. **Längs en väg** multiplicerar man. Träff med båda bollarna:
$$
0{,}6 \cdot 0{,}6 = 0{,}36
$$
3. **Flera vägar** som passar adderar man. En träff och en miss kan ske på två sätt,
   träff och sedan miss eller miss och sedan träff:
$$
0{,}24 + 0{,}24 = 0{,}48
$$
:::

Alla vägar tillsammans blir också 1. Det är en bra kontroll:
$0{,}36 + 0{,}24 + 0{,}24 + 0{,}16 = 1$.

::: exempel "Exempel 1 — Gissa på två frågor (Mellan)"
hjälpmedel: utan
**I en frågesport har varje fråga fem svarsalternativ, och bara ett är rätt. Du gissar på två frågor. Hur stor är sannolikheten att<br>a) båda svaren är rätt<br>b) bara ett av svaren är rätt?**

::: handskrift
typ: ma1a-gissa
:::

::: textlosning
Ett av fem svar är rätt. Sannolikheten är därför $\dfrac{1}{5}$ för rätt och $\dfrac{4}{5}$ för fel på varje fråga:

::: figur
<svg viewBox="-4 -161 232.6 294" width="337" height="426" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, sans-serif" role="img" aria-label="Ett träddiagram för två frågor. Sannolikheten är en femtedel för rätt och fyra femtedelar för fel på varje fråga. Vägen rätt och rätt är röd. Vägarna rätt och fel samt fel och rätt är blå.">
<line x1="0" y1="-1.5" x2="74" y2="-79.5" stroke="#c2410c" stroke-width="2.6" stroke-linecap="butt"/>
<line x1="0" y1="1.5" x2="74" y2="-76.5" stroke="#1d5fa8" stroke-width="2.6" stroke-linecap="butt"/>
<text x="22.4" y="-56.8" font-size="15" text-anchor="middle" fill="#1d2733">1</text>
<line x1="16.4" y1="-52.8" x2="28.5" y2="-52.8" stroke="#1d2733" stroke-width="1.4" stroke-linecap="butt"/>
<text x="22.4" y="-37.8" font-size="15" text-anchor="middle" fill="#1d2733">5</text>
<text x="80" y="-72.8" font-size="15" text-anchor="start" fill="#1d2733">rätt</text>
<line x1="0" y1="0" x2="74" y2="78" stroke="#1d5fa8" stroke-width="2.6" stroke-linecap="butt"/>
<text x="22.4" y="48.8" font-size="15" text-anchor="middle" fill="#1d5fa8" font-weight="600">4</text>
<line x1="16.4" y1="52.8" x2="28.5" y2="52.8" stroke="#1d5fa8" stroke-width="1.4" stroke-linecap="butt"/>
<text x="22.4" y="67.8" font-size="15" text-anchor="middle" fill="#1d5fa8" font-weight="600">5</text>
<text x="80" y="83.2" font-size="15" text-anchor="start" fill="#1d2733">fel</text>
<line x1="110" y1="-78" x2="184" y2="-117" stroke="#c2410c" stroke-width="2.6" stroke-linecap="butt"/>
<text x="136.8" y="-120.8" font-size="15" text-anchor="middle" fill="#c2410c" font-weight="600">1</text>
<line x1="130.8" y1="-116.8" x2="142.9" y2="-116.8" stroke="#c2410c" stroke-width="1.4" stroke-linecap="butt"/>
<text x="136.8" y="-101.8" font-size="15" text-anchor="middle" fill="#c2410c" font-weight="600">5</text>
<text x="190" y="-111.8" font-size="15" text-anchor="start" fill="#1d2733">rätt</text>
<line x1="110" y1="-78" x2="184" y2="-39" stroke="#1d5fa8" stroke-width="2.6" stroke-linecap="butt"/>
<text x="136.8" y="-43.2" font-size="15" text-anchor="middle" fill="#1d5fa8" font-weight="600">4</text>
<line x1="130.8" y1="-39.2" x2="142.9" y2="-39.2" stroke="#1d5fa8" stroke-width="1.4" stroke-linecap="butt"/>
<text x="136.8" y="-24.2" font-size="15" text-anchor="middle" fill="#1d5fa8" font-weight="600">5</text>
<text x="190" y="-33.8" font-size="15" text-anchor="start" fill="#1d2733">fel</text>
<line x1="103.2" y1="78" x2="184" y2="39" stroke="#1d5fa8" stroke-width="2.6" stroke-linecap="butt"/>
<text x="134.1" y="34.7" font-size="15" text-anchor="middle" fill="#1d5fa8" font-weight="600">1</text>
<line x1="128" y1="38.7" x2="140.1" y2="38.7" stroke="#1d5fa8" stroke-width="1.4" stroke-linecap="butt"/>
<text x="134.1" y="53.7" font-size="15" text-anchor="middle" fill="#1d5fa8" font-weight="600">5</text>
<text x="190" y="44.2" font-size="15" text-anchor="start" fill="#1d2733">rätt</text>
<line x1="103.2" y1="78" x2="184" y2="117" stroke="#2b3a4a" stroke-width="1.6" stroke-linecap="butt"/>
<text x="134.1" y="113.3" font-size="15" text-anchor="middle" fill="#1d2733">4</text>
<line x1="128" y1="117.3" x2="140.1" y2="117.3" stroke="#1d2733" stroke-width="1.4" stroke-linecap="butt"/>
<text x="134.1" y="132.3" font-size="15" text-anchor="middle" fill="#1d2733">5</text>
<text x="190" y="122.2" font-size="15" text-anchor="start" fill="#1d2733">fel</text>
<text x="91.5" y="-147" font-size="15" text-anchor="middle" fill="#5b6b7a">fråga 1</text>
<text x="201.5" y="-147" font-size="15" text-anchor="middle" fill="#5b6b7a">fråga 2</text>
</svg>
:::

**a)** Vi följer den röda vägen och multiplicerar:

$$
P(\text{båda rätt}) = \dfrac{1}{5} \cdot \dfrac{1}{5} = \dfrac{1}{25} = 0{,}04 = 4\ \%
$$

**Svar:** 4 %

**b)** Två vägar passar, de blå: rätt och sedan fel, eller fel och sedan rätt. Varje väg har
sannolikheten $\dfrac{1}{5} \cdot \dfrac{4}{5} = \dfrac{4}{25}$. Vi adderar vägarna:

$$
P(\text{ett rätt}) = \dfrac{4}{25} + \dfrac{4}{25} = \dfrac{8}{25} = 0{,}32 = 32\ \%
$$

**Svar:** 32 %
:::
:::

## Oberoende händelser

Två händelser är **oberoende** om den ena inte påverkar den andra. Om du slår en tärning två
gånger minns den inte första kastet. Sannolikheten för en sexa är
$\dfrac{1}{6}$ båda gångerna. I träddiagrammet står då samma sannolikheter i andra steget, vilken gren man än kommer från.

::: formel "Oberoende händelser"
Sannolikheten att båda händer är den enas sannolikhet gånger den andras. Med Lovas två
bollar:

$$
P(\text{två träffar}) = 0{,}6 \cdot 0{,}6 = 0{,}36
$$

Det fungerar på samma sätt med fler steg. Med tre bollar:

$$
P(\text{tre träffar}) = 0{,}6 \cdot 0{,}6 \cdot 0{,}6 = 0{,}216
$$
:::

::: exempel "Exempel 2 — Två steg i arbetet (Mellan)"
hjälpmedel: utan
::: variant standard
**På väg till jobbet passerar Amir två trafikljus. Det första visar grönt med sannolikheten 0,6 och det andra med sannolikheten 0,7. Ljusen påverkar inte varandra.<br>Hur stor är sannolikheten att<br>a) Amir får grönt vid båda ljusen<br>b) Amir får rött vid båda ljusen?**

::: handskrift
typ: ma1a-tradjobb
variant: standard
:::

::: textlosning
Vi ritar ett träddiagram. Grenarna från samma punkt ska tillsammans bli 1, så sannolikheten för ”rött” är $1 - 0{,}6 = 0{,}4$ i första steget och $1 - 0{,}7 = 0{,}3$ i andra:

::: figur
<svg viewBox="-4 -131 247.8 234" width="359" height="339" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, sans-serif" role="img" aria-label="Ett träddiagram i två steg. Första steget, ljus 1: grönt med sannolikheten 0,6 och rött med 0,4. Andra steget, ljus 2: grönt med 0,7 och rött med 0,3. Den översta vägen är röd och den nedersta blå.">
<line x1="0" y1="0" x2="74" y2="-62" stroke="#c2410c" stroke-width="2.6" stroke-linecap="butt"/>
<text x="27.5" y="-37" font-size="15" text-anchor="middle" fill="#c2410c" font-weight="600">0,6</text>
<text x="80" y="-56.8" font-size="15" text-anchor="start" fill="#1d2733">grönt</text>
<line x1="0" y1="0" x2="74" y2="62" stroke="#1d5fa8" stroke-width="2.6" stroke-linecap="butt"/>
<text x="27.5" y="47.8" font-size="15" text-anchor="middle" fill="#1d5fa8" font-weight="600">0,4</text>
<text x="80" y="67.2" font-size="15" text-anchor="start" fill="#1d2733">rött</text>
<line x1="123.4" y1="-62" x2="197.4" y2="-93" stroke="#c2410c" stroke-width="2.6" stroke-linecap="butt"/>
<text x="155.3" y="-84.4" font-size="15" text-anchor="middle" fill="#c2410c" font-weight="600">0,7</text>
<text x="203.4" y="-87.8" font-size="15" text-anchor="start" fill="#1d2733">grönt</text>
<line x1="123.4" y1="-62" x2="197.4" y2="-31" stroke="#2b3a4a" stroke-width="1.6" stroke-linecap="butt"/>
<text x="155.3" y="-28.8" font-size="15" text-anchor="middle" fill="#1d2733">0,3</text>
<text x="203.4" y="-25.8" font-size="15" text-anchor="start" fill="#1d2733">rött</text>
<line x1="111.2" y1="62" x2="197.4" y2="31" stroke="#2b3a4a" stroke-width="1.6" stroke-linecap="butt"/>
<text x="149.9" y="39.7" font-size="15" text-anchor="middle" fill="#1d2733">0,7</text>
<text x="203.4" y="36.2" font-size="15" text-anchor="start" fill="#1d2733">grönt</text>
<line x1="111.2" y1="62" x2="197.4" y2="93" stroke="#1d5fa8" stroke-width="2.6" stroke-linecap="butt"/>
<text x="149.9" y="95.1" font-size="15" text-anchor="middle" fill="#1d5fa8" font-weight="600">0,3</text>
<text x="203.4" y="98.2" font-size="15" text-anchor="start" fill="#1d2733">rött</text>
<text x="98.2" y="-117" font-size="15" text-anchor="middle" fill="#5b6b7a">ljus 1</text>
<text x="221.6" y="-117" font-size="15" text-anchor="middle" fill="#5b6b7a">ljus 2</text>
</svg>
:::

**a)** Vi följer den röda vägen och multiplicerar:

$$
P(\text{två gröna}) = 0{,}6 \cdot 0{,}7 = 0{,}42 = 42\ \%
$$

**Svar:** 42 %

**b)** Vi följer den blå vägen:

$$
P(\text{två röda}) = 0{,}4 \cdot 0{,}3 = 0{,}12 = 12\ \%
$$

**Svar:** 12 %
:::
:::

::: variant barn
**Ett fritidshem planerar en utflykt på två dagar. Enligt prognosen blir det uppehåll med sannolikheten 0,8 på torsdagen och 0,6 på fredagen. Vi antar att dagarna inte påverkar varandra.<br>Hur stor är sannolikheten att<br>a) det blir uppehåll båda dagarna<br>b) det regnar båda dagarna?**

::: handskrift
typ: ma1a-tradjobb
variant: barn
:::

::: textlosning
Vi ritar ett träddiagram. Grenarna från samma punkt ska tillsammans bli 1, så sannolikheten för ”regn” är $1 - 0{,}8 = 0{,}2$ i första steget och $1 - 0{,}6 = 0{,}4$ i andra:

::: figur
<svg viewBox="-4 -131 262 234" width="380" height="339" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, sans-serif" role="img" aria-label="Ett träddiagram i två steg. Första steget, torsdag: uppehåll med sannolikheten 0,8 och regn med 0,2. Andra steget, fredag: uppehåll med 0,6 och regn med 0,4. Den översta vägen är röd och den nedersta blå.">
<line x1="0" y1="0" x2="60.1" y2="-62" stroke="#c2410c" stroke-width="2.6" stroke-linecap="butt"/>
<text x="19.2" y="-36.1" font-size="15" text-anchor="middle" fill="#c2410c" font-weight="600">0,8</text>
<text x="66.1" y="-56.8" font-size="15" text-anchor="start" fill="#1d2733">uppehåll</text>
<line x1="0" y1="0" x2="60.1" y2="62" stroke="#1d5fa8" stroke-width="2.6" stroke-linecap="butt"/>
<text x="19.2" y="46.9" font-size="15" text-anchor="middle" fill="#1d5fa8" font-weight="600">0,2</text>
<text x="66.1" y="67.2" font-size="15" text-anchor="start" fill="#1d2733">regn</text>
<line x1="130.5" y1="-62" x2="190.6" y2="-93" stroke="#c2410c" stroke-width="2.6" stroke-linecap="butt"/>
<text x="154.3" y="-84.4" font-size="15" text-anchor="middle" fill="#c2410c" font-weight="600">0,6</text>
<text x="196.6" y="-87.8" font-size="15" text-anchor="start" fill="#1d2733">uppehåll</text>
<line x1="130.5" y1="-62" x2="190.6" y2="-31" stroke="#2b3a4a" stroke-width="1.6" stroke-linecap="butt"/>
<text x="154.3" y="-28.8" font-size="15" text-anchor="middle" fill="#1d2733">0,4</text>
<text x="196.6" y="-25.8" font-size="15" text-anchor="start" fill="#1d2733">regn</text>
<line x1="103.5" y1="62" x2="190.6" y2="31" stroke="#2b3a4a" stroke-width="1.6" stroke-linecap="butt"/>
<text x="142.8" y="39.7" font-size="15" text-anchor="middle" fill="#1d2733">0,6</text>
<text x="196.6" y="36.2" font-size="15" text-anchor="start" fill="#1d2733">uppehåll</text>
<line x1="103.5" y1="62" x2="190.6" y2="93" stroke="#1d5fa8" stroke-width="2.6" stroke-linecap="butt"/>
<text x="142.8" y="95.1" font-size="15" text-anchor="middle" fill="#1d5fa8" font-weight="600">0,4</text>
<text x="196.6" y="98.2" font-size="15" text-anchor="start" fill="#1d2733">regn</text>
<text x="94.8" y="-117" font-size="15" text-anchor="middle" fill="#5b6b7a">torsdag</text>
<text x="225.3" y="-117" font-size="15" text-anchor="middle" fill="#5b6b7a">fredag</text>
</svg>
:::

**a)** Vi följer den röda vägen och multiplicerar:

$$
P(\text{två dagar uppehåll}) = 0{,}8 \cdot 0{,}6 = 0{,}48 = 48\ \%
$$

**Svar:** 48 %

**b)** Vi följer den blå vägen:

$$
P(\text{två dagar regn}) = 0{,}2 \cdot 0{,}4 = 0{,}08 = 8\ \%
$$

**Svar:** 8 %
:::
:::

::: variant bygg
**Före en gjutning ska både armeringen och betongen levereras. Armeringen kommer i tid med sannolikheten 0,9 och betongen med sannolikheten 0,7. Leveranserna påverkar inte varandra.<br>Hur stor är sannolikheten att<br>a) båda leveranserna kommer i tid<br>b) båda leveranserna är sena?**

::: handskrift
typ: ma1a-tradjobb
variant: bygg
:::

::: textlosning
Vi ritar ett träddiagram. Grenarna från samma punkt ska tillsammans bli 1, så sannolikheten för ”sen” är $1 - 0{,}9 = 0{,}1$ i första steget och $1 - 0{,}7 = 0{,}3$ i andra:

::: figur
<svg viewBox="-4 -131 236.9 234" width="343" height="339" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, sans-serif" role="img" aria-label="Ett träddiagram i två steg. Första steget, armering: i tid med sannolikheten 0,9 och sen med 0,1. Andra steget, betong: i tid med 0,7 och sen med 0,3. Den översta vägen är röd och den nedersta blå.">
<line x1="0" y1="0" x2="74" y2="-62" stroke="#c2410c" stroke-width="2.6" stroke-linecap="butt"/>
<text x="27.5" y="-37" font-size="15" text-anchor="middle" fill="#c2410c" font-weight="600">0,9</text>
<text x="80" y="-56.8" font-size="15" text-anchor="start" fill="#1d2733">i tid</text>
<line x1="0" y1="0" x2="74" y2="62" stroke="#1d5fa8" stroke-width="2.6" stroke-linecap="butt"/>
<text x="27.5" y="47.8" font-size="15" text-anchor="middle" fill="#1d5fa8" font-weight="600">0,1</text>
<text x="80" y="67.2" font-size="15" text-anchor="start" fill="#1d2733">sen</text>
<line x1="112.3" y1="-62" x2="186.3" y2="-93" stroke="#c2410c" stroke-width="2.6" stroke-linecap="butt"/>
<text x="144.2" y="-84.4" font-size="15" text-anchor="middle" fill="#c2410c" font-weight="600">0,7</text>
<text x="192.3" y="-87.8" font-size="15" text-anchor="start" fill="#1d2733">i tid</text>
<line x1="112.3" y1="-62" x2="186.3" y2="-31" stroke="#2b3a4a" stroke-width="1.6" stroke-linecap="butt"/>
<text x="144.2" y="-28.8" font-size="15" text-anchor="middle" fill="#1d2733">0,3</text>
<text x="192.3" y="-25.8" font-size="15" text-anchor="start" fill="#1d2733">sen</text>
<line x1="109.7" y1="62" x2="186.3" y2="31" stroke="#2b3a4a" stroke-width="1.6" stroke-linecap="butt"/>
<text x="143" y="39.7" font-size="15" text-anchor="middle" fill="#1d2733">0,7</text>
<text x="192.3" y="36.2" font-size="15" text-anchor="start" fill="#1d2733">i tid</text>
<line x1="109.7" y1="62" x2="186.3" y2="93" stroke="#1d5fa8" stroke-width="2.6" stroke-linecap="butt"/>
<text x="143" y="95.1" font-size="15" text-anchor="middle" fill="#1d5fa8" font-weight="600">0,3</text>
<text x="192.3" y="98.2" font-size="15" text-anchor="start" fill="#1d2733">sen</text>
<text x="92.6" y="-117" font-size="15" text-anchor="middle" fill="#5b6b7a">armering</text>
<text x="204.9" y="-117" font-size="15" text-anchor="middle" fill="#5b6b7a">betong</text>
</svg>
:::

**a)** Vi följer den röda vägen och multiplicerar:

$$
P(\text{båda i tid}) = 0{,}9 \cdot 0{,}7 = 0{,}63 = 63\ \%
$$

**Svar:** 63 %

**b)** Vi följer den blå vägen:

$$
P(\text{båda sena}) = 0{,}1 \cdot 0{,}3 = 0{,}03 = 3\ \%
$$

**Svar:** 3 %
:::
:::

::: variant el
**Ett gammalt inbrottslarm har en sensor och en siren. Sensorn fungerar med sannolikheten 0,9 och sirenen med sannolikheten 0,8. De påverkar inte varandra.<br>Hur stor är sannolikheten att<br>a) både sensorn och sirenen fungerar<br>b) både sensorn och sirenen är trasiga?**

::: handskrift
typ: ma1a-tradjobb
variant: el
:::

::: textlosning
Vi ritar ett träddiagram. Grenarna från samma punkt ska tillsammans bli 1, så sannolikheten för ”trasig” är $1 - 0{,}9 = 0{,}1$ i första steget och $1 - 0{,}8 = 0{,}2$ i andra:

::: figur
<svg viewBox="-4 -131 248.5 234" width="360" height="339" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, sans-serif" role="img" aria-label="Ett träddiagram i två steg. Första steget, sensor: hel med sannolikheten 0,9 och trasig med 0,1. Andra steget, siren: hel med 0,8 och trasig med 0,2. Den översta vägen är röd och den nedersta blå.">
<line x1="0" y1="0" x2="74" y2="-62" stroke="#c2410c" stroke-width="2.6" stroke-linecap="butt"/>
<text x="27.5" y="-37" font-size="15" text-anchor="middle" fill="#c2410c" font-weight="600">0,9</text>
<text x="80" y="-56.8" font-size="15" text-anchor="start" fill="#1d2733">hel</text>
<line x1="0" y1="0" x2="74" y2="62" stroke="#1d5fa8" stroke-width="2.6" stroke-linecap="butt"/>
<text x="27.5" y="47.8" font-size="15" text-anchor="middle" fill="#1d5fa8" font-weight="600">0,1</text>
<text x="80" y="67.2" font-size="15" text-anchor="start" fill="#1d2733">trasig</text>
<line x1="107" y1="-62" x2="197.8" y2="-93" stroke="#c2410c" stroke-width="2.6" stroke-linecap="butt"/>
<text x="148.2" y="-84.2" font-size="15" text-anchor="middle" fill="#c2410c" font-weight="600">0,8</text>
<text x="203.8" y="-87.8" font-size="15" text-anchor="start" fill="#1d2733">hel</text>
<line x1="107" y1="-62" x2="197.8" y2="-31" stroke="#2b3a4a" stroke-width="1.6" stroke-linecap="butt"/>
<text x="148.2" y="-29" font-size="15" text-anchor="middle" fill="#1d2733">0,2</text>
<text x="203.8" y="-25.8" font-size="15" text-anchor="start" fill="#1d2733">trasig</text>
<line x1="123.8" y1="62" x2="197.8" y2="31" stroke="#2b3a4a" stroke-width="1.6" stroke-linecap="butt"/>
<text x="155.6" y="39.6" font-size="15" text-anchor="middle" fill="#1d2733">0,8</text>
<text x="203.8" y="36.2" font-size="15" text-anchor="start" fill="#1d2733">hel</text>
<line x1="123.8" y1="62" x2="197.8" y2="93" stroke="#1d5fa8" stroke-width="2.6" stroke-linecap="butt"/>
<text x="155.6" y="95.2" font-size="15" text-anchor="middle" fill="#1d5fa8" font-weight="600">0,2</text>
<text x="203.8" y="98.2" font-size="15" text-anchor="start" fill="#1d2733">trasig</text>
<text x="98.4" y="-117" font-size="15" text-anchor="middle" fill="#5b6b7a">sensor</text>
<text x="222.1" y="-117" font-size="15" text-anchor="middle" fill="#5b6b7a">siren</text>
</svg>
:::

**a)** Vi följer den röda vägen och multiplicerar:

$$
P(\text{båda hela}) = 0{,}9 \cdot 0{,}8 = 0{,}72 = 72\ \%
$$

**Svar:** 72 %

**b)** Vi följer den blå vägen:

$$
P(\text{båda trasiga}) = 0{,}1 \cdot 0{,}2 = 0{,}02 = 2\ \%
$$

**Svar:** 2 %
:::
:::

::: variant fordon
**Ett paket lastas om på vägen till kunden. Den första bilen kommer i tid med sannolikheten 0,9 och den andra med sannolikheten 0,6. Bilarna påverkar inte varandra.<br>Hur stor är sannolikheten att<br>a) båda bilarna kommer i tid<br>b) båda bilarna är sena?**

::: handskrift
typ: ma1a-tradjobb
variant: fordon
:::

::: textlosning
Vi ritar ett träddiagram. Grenarna från samma punkt ska tillsammans bli 1, så sannolikheten för ”sen” är $1 - 0{,}9 = 0{,}1$ i första steget och $1 - 0{,}6 = 0{,}4$ i andra:

::: figur
<svg viewBox="-4 -131 227.1 234" width="329" height="339" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, sans-serif" role="img" aria-label="Ett träddiagram i två steg. Första steget, bil 1: i tid med sannolikheten 0,9 och sen med 0,1. Andra steget, bil 2: i tid med 0,6 och sen med 0,4. Den översta vägen är röd och den nedersta blå.">
<line x1="0" y1="0" x2="74" y2="-62" stroke="#c2410c" stroke-width="2.6" stroke-linecap="butt"/>
<text x="27.5" y="-37" font-size="15" text-anchor="middle" fill="#c2410c" font-weight="600">0,9</text>
<text x="80" y="-56.8" font-size="15" text-anchor="start" fill="#1d2733">i tid</text>
<line x1="0" y1="0" x2="74" y2="62" stroke="#1d5fa8" stroke-width="2.6" stroke-linecap="butt"/>
<text x="27.5" y="47.8" font-size="15" text-anchor="middle" fill="#1d5fa8" font-weight="600">0,1</text>
<text x="80" y="67.2" font-size="15" text-anchor="start" fill="#1d2733">sen</text>
<line x1="112.3" y1="-62" x2="186.3" y2="-93" stroke="#c2410c" stroke-width="2.6" stroke-linecap="butt"/>
<text x="144.2" y="-84.4" font-size="15" text-anchor="middle" fill="#c2410c" font-weight="600">0,6</text>
<text x="192.3" y="-87.8" font-size="15" text-anchor="start" fill="#1d2733">i tid</text>
<line x1="112.3" y1="-62" x2="186.3" y2="-31" stroke="#2b3a4a" stroke-width="1.6" stroke-linecap="butt"/>
<text x="144.2" y="-28.8" font-size="15" text-anchor="middle" fill="#1d2733">0,4</text>
<text x="192.3" y="-25.8" font-size="15" text-anchor="start" fill="#1d2733">sen</text>
<line x1="109.7" y1="62" x2="186.3" y2="31" stroke="#2b3a4a" stroke-width="1.6" stroke-linecap="butt"/>
<text x="143" y="39.7" font-size="15" text-anchor="middle" fill="#1d2733">0,6</text>
<text x="192.3" y="36.2" font-size="15" text-anchor="start" fill="#1d2733">i tid</text>
<line x1="109.7" y1="62" x2="186.3" y2="93" stroke="#1d5fa8" stroke-width="2.6" stroke-linecap="butt"/>
<text x="143" y="95.1" font-size="15" text-anchor="middle" fill="#1d5fa8" font-weight="600">0,4</text>
<text x="192.3" y="98.2" font-size="15" text-anchor="start" fill="#1d2733">sen</text>
<text x="92.6" y="-117" font-size="15" text-anchor="middle" fill="#5b6b7a">bil 1</text>
<text x="204.9" y="-117" font-size="15" text-anchor="middle" fill="#5b6b7a">bil 2</text>
</svg>
:::

**a)** Vi följer den röda vägen och multiplicerar:

$$
P(\text{båda i tid}) = 0{,}9 \cdot 0{,}6 = 0{,}54 = 54\ \%
$$

**Svar:** 54 %

**b)** Vi följer den blå vägen:

$$
P(\text{båda sena}) = 0{,}1 \cdot 0{,}4 = 0{,}04 = 4\ \%
$$

**Svar:** 4 %
:::
:::

::: variant frisor
**En salong har beställt hårfärg och schampo från olika företag. Hårfärgen kommer i tid med sannolikheten 0,9 och schampot med sannolikheten 0,7. Leveranserna påverkar inte varandra.<br>Hur stor är sannolikheten att<br>a) båda leveranserna kommer i tid<br>b) båda leveranserna är sena?**

::: handskrift
typ: ma1a-tradjobb
variant: frisor
:::

::: textlosning
Vi ritar ett träddiagram. Grenarna från samma punkt ska tillsammans bli 1, så sannolikheten för ”sen” är $1 - 0{,}9 = 0{,}1$ i första steget och $1 - 0{,}7 = 0{,}3$ i andra:

::: figur
<svg viewBox="-4 -131 242.9 234" width="352" height="339" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, sans-serif" role="img" aria-label="Ett träddiagram i två steg. Första steget, hårfärg: i tid med sannolikheten 0,9 och sen med 0,1. Andra steget, schampo: i tid med 0,7 och sen med 0,3. Den översta vägen är röd och den nedersta blå.">
<line x1="0" y1="0" x2="74" y2="-62" stroke="#c2410c" stroke-width="2.6" stroke-linecap="butt"/>
<text x="27.5" y="-37" font-size="15" text-anchor="middle" fill="#c2410c" font-weight="600">0,9</text>
<text x="80" y="-56.8" font-size="15" text-anchor="start" fill="#1d2733">i tid</text>
<line x1="0" y1="0" x2="74" y2="62" stroke="#1d5fa8" stroke-width="2.6" stroke-linecap="butt"/>
<text x="27.5" y="47.8" font-size="15" text-anchor="middle" fill="#1d5fa8" font-weight="600">0,1</text>
<text x="80" y="67.2" font-size="15" text-anchor="start" fill="#1d2733">sen</text>
<line x1="112.3" y1="-62" x2="186.3" y2="-93" stroke="#c2410c" stroke-width="2.6" stroke-linecap="butt"/>
<text x="144.2" y="-84.4" font-size="15" text-anchor="middle" fill="#c2410c" font-weight="600">0,7</text>
<text x="192.3" y="-87.8" font-size="15" text-anchor="start" fill="#1d2733">i tid</text>
<line x1="112.3" y1="-62" x2="186.3" y2="-31" stroke="#2b3a4a" stroke-width="1.6" stroke-linecap="butt"/>
<text x="144.2" y="-28.8" font-size="15" text-anchor="middle" fill="#1d2733">0,3</text>
<text x="192.3" y="-25.8" font-size="15" text-anchor="start" fill="#1d2733">sen</text>
<line x1="109.7" y1="62" x2="186.3" y2="31" stroke="#2b3a4a" stroke-width="1.6" stroke-linecap="butt"/>
<text x="143" y="39.7" font-size="15" text-anchor="middle" fill="#1d2733">0,7</text>
<text x="192.3" y="36.2" font-size="15" text-anchor="start" fill="#1d2733">i tid</text>
<line x1="109.7" y1="62" x2="186.3" y2="93" stroke="#1d5fa8" stroke-width="2.6" stroke-linecap="butt"/>
<text x="143" y="95.1" font-size="15" text-anchor="middle" fill="#1d5fa8" font-weight="600">0,3</text>
<text x="192.3" y="98.2" font-size="15" text-anchor="start" fill="#1d2733">sen</text>
<text x="92.6" y="-117" font-size="15" text-anchor="middle" fill="#5b6b7a">hårfärg</text>
<text x="204.9" y="-117" font-size="15" text-anchor="middle" fill="#5b6b7a">schampo</text>
</svg>
:::

**a)** Vi följer den röda vägen och multiplicerar:

$$
P(\text{båda i tid}) = 0{,}9 \cdot 0{,}7 = 0{,}63 = 63\ \%
$$

**Svar:** 63 %

**b)** Vi följer den blå vägen:

$$
P(\text{båda sena}) = 0{,}1 \cdot 0{,}3 = 0{,}03 = 3\ \%
$$

**Svar:** 3 %
:::
:::

::: variant handel
**Till en kampanj ska två varor levereras från olika företag. Den ena kommer i tid med sannolikheten 0,8 och den andra med sannolikheten 0,7. Leveranserna påverkar inte varandra.<br>Hur stor är sannolikheten att<br>a) båda varorna kommer i tid<br>b) båda varorna är sena?**

::: handskrift
typ: ma1a-tradjobb
variant: handel
:::

::: textlosning
Vi ritar ett träddiagram. Grenarna från samma punkt ska tillsammans bli 1, så sannolikheten för ”sen” är $1 - 0{,}8 = 0{,}2$ i första steget och $1 - 0{,}7 = 0{,}3$ i andra:

::: figur
<svg viewBox="-4 -131 232.9 234" width="338" height="339" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, sans-serif" role="img" aria-label="Ett träddiagram i två steg. Första steget, vara 1: i tid med sannolikheten 0,8 och sen med 0,2. Andra steget, vara 2: i tid med 0,7 och sen med 0,3. Den översta vägen är röd och den nedersta blå.">
<line x1="0" y1="0" x2="74" y2="-62" stroke="#c2410c" stroke-width="2.6" stroke-linecap="butt"/>
<text x="27.5" y="-37" font-size="15" text-anchor="middle" fill="#c2410c" font-weight="600">0,8</text>
<text x="80" y="-56.8" font-size="15" text-anchor="start" fill="#1d2733">i tid</text>
<line x1="0" y1="0" x2="74" y2="62" stroke="#1d5fa8" stroke-width="2.6" stroke-linecap="butt"/>
<text x="27.5" y="47.8" font-size="15" text-anchor="middle" fill="#1d5fa8" font-weight="600">0,2</text>
<text x="80" y="67.2" font-size="15" text-anchor="start" fill="#1d2733">sen</text>
<line x1="112.3" y1="-62" x2="186.3" y2="-93" stroke="#c2410c" stroke-width="2.6" stroke-linecap="butt"/>
<text x="144.2" y="-84.4" font-size="15" text-anchor="middle" fill="#c2410c" font-weight="600">0,7</text>
<text x="192.3" y="-87.8" font-size="15" text-anchor="start" fill="#1d2733">i tid</text>
<line x1="112.3" y1="-62" x2="186.3" y2="-31" stroke="#2b3a4a" stroke-width="1.6" stroke-linecap="butt"/>
<text x="144.2" y="-28.8" font-size="15" text-anchor="middle" fill="#1d2733">0,3</text>
<text x="192.3" y="-25.8" font-size="15" text-anchor="start" fill="#1d2733">sen</text>
<line x1="109.7" y1="62" x2="186.3" y2="31" stroke="#2b3a4a" stroke-width="1.6" stroke-linecap="butt"/>
<text x="143" y="39.7" font-size="15" text-anchor="middle" fill="#1d2733">0,7</text>
<text x="192.3" y="36.2" font-size="15" text-anchor="start" fill="#1d2733">i tid</text>
<line x1="109.7" y1="62" x2="186.3" y2="93" stroke="#1d5fa8" stroke-width="2.6" stroke-linecap="butt"/>
<text x="143" y="95.1" font-size="15" text-anchor="middle" fill="#1d5fa8" font-weight="600">0,3</text>
<text x="192.3" y="98.2" font-size="15" text-anchor="start" fill="#1d2733">sen</text>
<text x="92.6" y="-117" font-size="15" text-anchor="middle" fill="#5b6b7a">vara 1</text>
<text x="204.9" y="-117" font-size="15" text-anchor="middle" fill="#5b6b7a">vara 2</text>
</svg>
:::

**a)** Vi följer den röda vägen och multiplicerar:

$$
P(\text{båda i tid}) = 0{,}8 \cdot 0{,}7 = 0{,}56 = 56\ \%
$$

**Svar:** 56 %

**b)** Vi följer den blå vägen:

$$
P(\text{båda sena}) = 0{,}2 \cdot 0{,}3 = 0{,}06 = 6\ \%
$$

**Svar:** 6 %
:::
:::

::: variant hotell
**En grupp gäster ska hämtas på flygplatsen. Flyget landar i tid med sannolikheten 0,8 och hotellets buss är där i tid med sannolikheten 0,9. De påverkar inte varandra.<br>Hur stor är sannolikheten att<br>a) både flyget och bussen är i tid<br>b) både flyget och bussen är sena?**

::: handskrift
typ: ma1a-tradjobb
variant: hotell
:::

::: textlosning
Vi ritar ett träddiagram. Grenarna från samma punkt ska tillsammans bli 1, så sannolikheten för ”sen” är $1 - 0{,}8 = 0{,}2$ i första steget och $1 - 0{,}9 = 0{,}1$ i andra:

::: figur
<svg viewBox="-4 -131 227.9 234" width="331" height="339" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, sans-serif" role="img" aria-label="Ett träddiagram i två steg. Första steget, flyg: i tid med sannolikheten 0,8 och sen med 0,2. Andra steget, buss: i tid med 0,9 och sen med 0,1. Den översta vägen är röd och den nedersta blå.">
<line x1="0" y1="0" x2="74" y2="-62" stroke="#c2410c" stroke-width="2.6" stroke-linecap="butt"/>
<text x="27.5" y="-37" font-size="15" text-anchor="middle" fill="#c2410c" font-weight="600">0,8</text>
<text x="80" y="-56.8" font-size="15" text-anchor="start" fill="#1d2733">i tid</text>
<line x1="0" y1="0" x2="74" y2="62" stroke="#1d5fa8" stroke-width="2.6" stroke-linecap="butt"/>
<text x="27.5" y="47.8" font-size="15" text-anchor="middle" fill="#1d5fa8" font-weight="600">0,2</text>
<text x="80" y="67.2" font-size="15" text-anchor="start" fill="#1d2733">sen</text>
<line x1="112.3" y1="-62" x2="186.3" y2="-93" stroke="#c2410c" stroke-width="2.6" stroke-linecap="butt"/>
<text x="144.2" y="-84.4" font-size="15" text-anchor="middle" fill="#c2410c" font-weight="600">0,9</text>
<text x="192.3" y="-87.8" font-size="15" text-anchor="start" fill="#1d2733">i tid</text>
<line x1="112.3" y1="-62" x2="186.3" y2="-31" stroke="#2b3a4a" stroke-width="1.6" stroke-linecap="butt"/>
<text x="144.2" y="-28.8" font-size="15" text-anchor="middle" fill="#1d2733">0,1</text>
<text x="192.3" y="-25.8" font-size="15" text-anchor="start" fill="#1d2733">sen</text>
<line x1="109.7" y1="62" x2="186.3" y2="31" stroke="#2b3a4a" stroke-width="1.6" stroke-linecap="butt"/>
<text x="143" y="39.7" font-size="15" text-anchor="middle" fill="#1d2733">0,9</text>
<text x="192.3" y="36.2" font-size="15" text-anchor="start" fill="#1d2733">i tid</text>
<line x1="109.7" y1="62" x2="186.3" y2="93" stroke="#1d5fa8" stroke-width="2.6" stroke-linecap="butt"/>
<text x="143" y="95.1" font-size="15" text-anchor="middle" fill="#1d5fa8" font-weight="600">0,1</text>
<text x="192.3" y="98.2" font-size="15" text-anchor="start" fill="#1d2733">sen</text>
<text x="92.6" y="-117" font-size="15" text-anchor="middle" fill="#5b6b7a">flyg</text>
<text x="204.9" y="-117" font-size="15" text-anchor="middle" fill="#5b6b7a">buss</text>
</svg>
:::

**a)** Vi följer den röda vägen och multiplicerar:

$$
P(\text{båda i tid}) = 0{,}8 \cdot 0{,}9 = 0{,}72 = 72\ \%
$$

**Svar:** 72 %

**b)** Vi följer den blå vägen:

$$
P(\text{båda sena}) = 0{,}2 \cdot 0{,}1 = 0{,}02 = 2\ \%
$$

**Svar:** 2 %
:::
:::

::: variant industri
**I en fabrik står två maskiner efter varandra. Den första är i drift med sannolikheten 0,8 och den andra med sannolikheten 0,9. De påverkar inte varandra.<br>Hur stor är sannolikheten att<br>a) båda maskinerna är i drift<br>b) båda maskinerna står stilla?**

::: handskrift
typ: ma1a-tradjobb
variant: industri
:::

::: textlosning
Vi ritar ett träddiagram. Grenarna från samma punkt ska tillsammans bli 1, så sannolikheten för ”stopp” är $1 - 0{,}8 = 0{,}2$ i första steget och $1 - 0{,}9 = 0{,}1$ i andra:

::: figur
<svg viewBox="-4 -131 261.2 234" width="379" height="339" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, sans-serif" role="img" aria-label="Ett träddiagram i två steg. Första steget, maskin 1: i drift med sannolikheten 0,8 och stopp med 0,2. Andra steget, maskin 2: i drift med 0,9 och stopp med 0,1. Den översta vägen är röd och den nedersta blå.">
<line x1="0" y1="0" x2="74" y2="-62" stroke="#c2410c" stroke-width="2.6" stroke-linecap="butt"/>
<text x="27.5" y="-37" font-size="15" text-anchor="middle" fill="#c2410c" font-weight="600">0,8</text>
<text x="80" y="-56.8" font-size="15" text-anchor="start" fill="#1d2733">i drift</text>
<line x1="0" y1="0" x2="74" y2="62" stroke="#1d5fa8" stroke-width="2.6" stroke-linecap="butt"/>
<text x="27.5" y="47.8" font-size="15" text-anchor="middle" fill="#1d5fa8" font-weight="600">0,2</text>
<text x="80" y="67.2" font-size="15" text-anchor="start" fill="#1d2733">stopp</text>
<line x1="122.2" y1="-62" x2="198.9" y2="-93" stroke="#c2410c" stroke-width="2.6" stroke-linecap="butt"/>
<text x="155.6" y="-84.3" font-size="15" text-anchor="middle" fill="#c2410c" font-weight="600">0,9</text>
<text x="204.9" y="-87.8" font-size="15" text-anchor="start" fill="#1d2733">i drift</text>
<line x1="122.2" y1="-62" x2="198.9" y2="-31" stroke="#2b3a4a" stroke-width="1.6" stroke-linecap="butt"/>
<text x="155.6" y="-28.9" font-size="15" text-anchor="middle" fill="#1d2733">0,1</text>
<text x="204.9" y="-25.8" font-size="15" text-anchor="start" fill="#1d2733">stopp</text>
<line x1="124.9" y1="62" x2="198.9" y2="31" stroke="#2b3a4a" stroke-width="1.6" stroke-linecap="butt"/>
<text x="156.7" y="39.6" font-size="15" text-anchor="middle" fill="#1d2733">0,9</text>
<text x="204.9" y="36.2" font-size="15" text-anchor="start" fill="#1d2733">i drift</text>
<line x1="124.9" y1="62" x2="198.9" y2="93" stroke="#1d5fa8" stroke-width="2.6" stroke-linecap="butt"/>
<text x="156.7" y="95.2" font-size="15" text-anchor="middle" fill="#1d5fa8" font-weight="600">0,1</text>
<text x="204.9" y="98.2" font-size="15" text-anchor="start" fill="#1d2733">stopp</text>
<text x="98.9" y="-117" font-size="15" text-anchor="middle" fill="#5b6b7a">maskin 1</text>
<text x="223.8" y="-117" font-size="15" text-anchor="middle" fill="#5b6b7a">maskin 2</text>
</svg>
:::

**a)** Vi följer den röda vägen och multiplicerar:

$$
P(\text{båda i drift}) = 0{,}8 \cdot 0{,}9 = 0{,}72 = 72\ \%
$$

**Svar:** 72 %

**b)** Vi följer den blå vägen:

$$
P(\text{båda stopp}) = 0{,}2 \cdot 0{,}1 = 0{,}02 = 2\ \%
$$

**Svar:** 2 %
:::
:::

::: variant natur
**Hö ska torka ute i två dagar. Enligt prognosen blir det torrt med sannolikheten 0,7 den första dagen och 0,8 den andra. Vi antar att dagarna inte påverkar varandra.<br>Hur stor är sannolikheten att<br>a) båda dagarna blir torra<br>b) det regnar båda dagarna?**

::: handskrift
typ: ma1a-tradjobb
variant: natur
:::

::: textlosning
Vi ritar ett träddiagram. Grenarna från samma punkt ska tillsammans bli 1, så sannolikheten för ”regn” är $1 - 0{,}7 = 0{,}3$ i första steget och $1 - 0{,}8 = 0{,}2$ i andra:

::: figur
<svg viewBox="-4 -131 239.3 234" width="347" height="339" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, sans-serif" role="img" aria-label="Ett träddiagram i två steg. Första steget, dag 1: torrt med sannolikheten 0,7 och regn med 0,3. Andra steget, dag 2: torrt med 0,8 och regn med 0,2. Den översta vägen är röd och den nedersta blå.">
<line x1="0" y1="0" x2="74" y2="-62" stroke="#c2410c" stroke-width="2.6" stroke-linecap="butt"/>
<text x="27.5" y="-37" font-size="15" text-anchor="middle" fill="#c2410c" font-weight="600">0,7</text>
<text x="80" y="-56.8" font-size="15" text-anchor="start" fill="#1d2733">torrt</text>
<line x1="0" y1="0" x2="74" y2="62" stroke="#1d5fa8" stroke-width="2.6" stroke-linecap="butt"/>
<text x="27.5" y="47.8" font-size="15" text-anchor="middle" fill="#1d5fa8" font-weight="600">0,3</text>
<text x="80" y="67.2" font-size="15" text-anchor="start" fill="#1d2733">regn</text>
<line x1="116.4" y1="-62" x2="191.4" y2="-93" stroke="#c2410c" stroke-width="2.6" stroke-linecap="butt"/>
<text x="148.8" y="-84.3" font-size="15" text-anchor="middle" fill="#c2410c" font-weight="600">0,8</text>
<text x="197.4" y="-87.8" font-size="15" text-anchor="start" fill="#1d2733">torrt</text>
<line x1="116.4" y1="-62" x2="191.4" y2="-31" stroke="#2b3a4a" stroke-width="1.6" stroke-linecap="butt"/>
<text x="148.8" y="-28.9" font-size="15" text-anchor="middle" fill="#1d2733">0,2</text>
<text x="197.4" y="-25.8" font-size="15" text-anchor="start" fill="#1d2733">regn</text>
<line x1="117.4" y1="62" x2="191.4" y2="31" stroke="#2b3a4a" stroke-width="1.6" stroke-linecap="butt"/>
<text x="149.3" y="39.6" font-size="15" text-anchor="middle" fill="#1d2733">0,8</text>
<text x="197.4" y="36.2" font-size="15" text-anchor="start" fill="#1d2733">torrt</text>
<line x1="117.4" y1="62" x2="191.4" y2="93" stroke="#1d5fa8" stroke-width="2.6" stroke-linecap="butt"/>
<text x="149.3" y="95.2" font-size="15" text-anchor="middle" fill="#1d5fa8" font-weight="600">0,2</text>
<text x="197.4" y="98.2" font-size="15" text-anchor="start" fill="#1d2733">regn</text>
<text x="95.2" y="-117" font-size="15" text-anchor="middle" fill="#5b6b7a">dag 1</text>
<text x="212.6" y="-117" font-size="15" text-anchor="middle" fill="#5b6b7a">dag 2</text>
</svg>
:::

**a)** Vi följer den röda vägen och multiplicerar:

$$
P(\text{två torra dagar}) = 0{,}7 \cdot 0{,}8 = 0{,}56 = 56\ \%
$$

**Svar:** 56 %

**b)** Vi följer den blå vägen:

$$
P(\text{två dagar regn}) = 0{,}3 \cdot 0{,}2 = 0{,}06 = 6\ \%
$$

**Svar:** 6 %
:::
:::

::: variant restaurang
**Före lunchen ska fisken och grönsakerna levereras. Fisken kommer i tid med sannolikheten 0,9 och grönsakerna med sannolikheten 0,8. Leveranserna påverkar inte varandra.<br>Hur stor är sannolikheten att<br>a) båda leveranserna kommer i tid<br>b) båda leveranserna är sena?**

::: handskrift
typ: ma1a-tradjobb
variant: restaurang
:::

::: textlosning
Vi ritar ett träddiagram. Grenarna från samma punkt ska tillsammans bli 1, så sannolikheten för ”sen” är $1 - 0{,}9 = 0{,}1$ i första steget och $1 - 0{,}8 = 0{,}2$ i andra:

::: figur
<svg viewBox="-4 -131 245.9 234" width="356" height="339" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, sans-serif" role="img" aria-label="Ett träddiagram i två steg. Första steget, fisk: i tid med sannolikheten 0,9 och sen med 0,1. Andra steget, grönsaker: i tid med 0,8 och sen med 0,2. Den översta vägen är röd och den nedersta blå.">
<line x1="0" y1="0" x2="74" y2="-62" stroke="#c2410c" stroke-width="2.6" stroke-linecap="butt"/>
<text x="27.5" y="-37" font-size="15" text-anchor="middle" fill="#c2410c" font-weight="600">0,9</text>
<text x="80" y="-56.8" font-size="15" text-anchor="start" fill="#1d2733">i tid</text>
<line x1="0" y1="0" x2="74" y2="62" stroke="#1d5fa8" stroke-width="2.6" stroke-linecap="butt"/>
<text x="27.5" y="47.8" font-size="15" text-anchor="middle" fill="#1d5fa8" font-weight="600">0,1</text>
<text x="80" y="67.2" font-size="15" text-anchor="start" fill="#1d2733">sen</text>
<line x1="112.3" y1="-62" x2="186.3" y2="-93" stroke="#c2410c" stroke-width="2.6" stroke-linecap="butt"/>
<text x="144.2" y="-84.4" font-size="15" text-anchor="middle" fill="#c2410c" font-weight="600">0,8</text>
<text x="192.3" y="-87.8" font-size="15" text-anchor="start" fill="#1d2733">i tid</text>
<line x1="112.3" y1="-62" x2="186.3" y2="-31" stroke="#2b3a4a" stroke-width="1.6" stroke-linecap="butt"/>
<text x="144.2" y="-28.8" font-size="15" text-anchor="middle" fill="#1d2733">0,2</text>
<text x="192.3" y="-25.8" font-size="15" text-anchor="start" fill="#1d2733">sen</text>
<line x1="109.7" y1="62" x2="186.3" y2="31" stroke="#2b3a4a" stroke-width="1.6" stroke-linecap="butt"/>
<text x="143" y="39.7" font-size="15" text-anchor="middle" fill="#1d2733">0,8</text>
<text x="192.3" y="36.2" font-size="15" text-anchor="start" fill="#1d2733">i tid</text>
<line x1="109.7" y1="62" x2="186.3" y2="93" stroke="#1d5fa8" stroke-width="2.6" stroke-linecap="butt"/>
<text x="143" y="95.1" font-size="15" text-anchor="middle" fill="#1d5fa8" font-weight="600">0,2</text>
<text x="192.3" y="98.2" font-size="15" text-anchor="start" fill="#1d2733">sen</text>
<text x="92.6" y="-117" font-size="15" text-anchor="middle" fill="#5b6b7a">fisk</text>
<text x="204.9" y="-117" font-size="15" text-anchor="middle" fill="#5b6b7a">grönsaker</text>
</svg>
:::

**a)** Vi följer den röda vägen och multiplicerar:

$$
P(\text{båda i tid}) = 0{,}9 \cdot 0{,}8 = 0{,}72 = 72\ \%
$$

**Svar:** 72 %

**b)** Vi följer den blå vägen:

$$
P(\text{båda sena}) = 0{,}1 \cdot 0{,}2 = 0{,}02 = 2\ \%
$$

**Svar:** 2 %
:::
:::

::: variant vvs
**En VVS-firma har lämnat pris på två olika jobb. Firman får det första jobbet med sannolikheten 0,4 och det andra med sannolikheten 0,7. Jobben påverkar inte varandra.<br>Hur stor är sannolikheten att<br>a) firman får båda jobben<br>b) firman inte får något av jobben?**

::: handskrift
typ: ma1a-tradjobb
variant: vvs
:::

::: textlosning
Vi ritar ett träddiagram. Grenarna från samma punkt ska tillsammans bli 1, så sannolikheten för ”får inte” är $1 - 0{,}4 = 0{,}6$ i första steget och $1 - 0{,}7 = 0{,}3$ i andra:

::: figur
<svg viewBox="-4 -131 262 234" width="380" height="339" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, sans-serif" role="img" aria-label="Ett träddiagram i två steg. Första steget, jobb 1: får med sannolikheten 0,4 och får inte med 0,6. Andra steget, jobb 2: får med 0,7 och får inte med 0,3. Den översta vägen är röd och den nedersta blå.">
<line x1="0" y1="0" x2="70.8" y2="-62" stroke="#c2410c" stroke-width="2.6" stroke-linecap="butt"/>
<text x="25.6" y="-36.8" font-size="15" text-anchor="middle" fill="#c2410c" font-weight="600">0,4</text>
<text x="76.8" y="-56.8" font-size="15" text-anchor="start" fill="#1d2733">får</text>
<line x1="0" y1="0" x2="70.8" y2="62" stroke="#1d5fa8" stroke-width="2.6" stroke-linecap="butt"/>
<text x="25.6" y="47.6" font-size="15" text-anchor="middle" fill="#1d5fa8" font-weight="600">0,6</text>
<text x="76.8" y="67.2" font-size="15" text-anchor="start" fill="#1d2733">får inte</text>
<line x1="101.3" y1="-62" x2="201.3" y2="-93" stroke="#c2410c" stroke-width="2.6" stroke-linecap="butt"/>
<text x="147.6" y="-84.1" font-size="15" text-anchor="middle" fill="#c2410c" font-weight="600">0,7</text>
<text x="207.3" y="-87.8" font-size="15" text-anchor="start" fill="#1d2733">får</text>
<line x1="101.3" y1="-62" x2="201.3" y2="-31" stroke="#2b3a4a" stroke-width="1.6" stroke-linecap="butt"/>
<text x="147.6" y="-29.1" font-size="15" text-anchor="middle" fill="#1d2733">0,3</text>
<text x="207.3" y="-25.8" font-size="15" text-anchor="start" fill="#1d2733">får inte</text>
<line x1="130.5" y1="62" x2="201.3" y2="31" stroke="#2b3a4a" stroke-width="1.6" stroke-linecap="butt"/>
<text x="160.5" y="39.6" font-size="15" text-anchor="middle" fill="#1d2733">0,7</text>
<text x="207.3" y="36.2" font-size="15" text-anchor="start" fill="#1d2733">får</text>
<line x1="130.5" y1="62" x2="201.3" y2="93" stroke="#1d5fa8" stroke-width="2.6" stroke-linecap="butt"/>
<text x="160.5" y="95.2" font-size="15" text-anchor="middle" fill="#1d5fa8" font-weight="600">0,3</text>
<text x="207.3" y="98.2" font-size="15" text-anchor="start" fill="#1d2733">får inte</text>
<text x="100.1" y="-117" font-size="15" text-anchor="middle" fill="#5b6b7a">jobb 1</text>
<text x="230.6" y="-117" font-size="15" text-anchor="middle" fill="#5b6b7a">jobb 2</text>
</svg>
:::

**a)** Vi följer den röda vägen och multiplicerar:

$$
P(\text{båda jobben}) = 0{,}4 \cdot 0{,}7 = 0{,}28 = 28\ \%
$$

**Svar:** 28 %

**b)** Vi följer den blå vägen:

$$
P(\text{inget jobb}) = 0{,}6 \cdot 0{,}3 = 0{,}18 = 18\ \%
$$

**Svar:** 18 %
:::
:::

::: variant vard
**Två extrapass på en avdelning ska fyllas samma dag. Ali kan ta ett pass med sannolikheten 0,6 och Sara med sannolikheten 0,7. De påverkar inte varandra.<br>Hur stor är sannolikheten att<br>a) både Ali och Sara kan<br>b) varken Ali eller Sara kan?**

::: handskrift
typ: ma1a-tradjobb
variant: vard
:::

::: textlosning
Vi ritar ett träddiagram. Grenarna från samma punkt ska tillsammans bli 1, så sannolikheten för ”kan inte” är $1 - 0{,}6 = 0{,}4$ i första steget och $1 - 0{,}7 = 0{,}3$ i andra:

::: figur
<svg viewBox="-4 -131 262 234" width="380" height="339" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, sans-serif" role="img" aria-label="Ett träddiagram i två steg. Första steget, Ali: kan med sannolikheten 0,6 och kan inte med 0,4. Andra steget, Sara: kan med 0,7 och kan inte med 0,3. Den översta vägen är röd och den nedersta blå.">
<line x1="0" y1="0" x2="64.8" y2="-62" stroke="#c2410c" stroke-width="2.6" stroke-linecap="butt"/>
<text x="22" y="-36.5" font-size="15" text-anchor="middle" fill="#c2410c" font-weight="600">0,6</text>
<text x="70.8" y="-56.8" font-size="15" text-anchor="start" fill="#1d2733">kan</text>
<line x1="0" y1="0" x2="64.8" y2="62" stroke="#1d5fa8" stroke-width="2.6" stroke-linecap="butt"/>
<text x="22" y="47.3" font-size="15" text-anchor="middle" fill="#1d5fa8" font-weight="600">0,4</text>
<text x="70.8" y="67.2" font-size="15" text-anchor="start" fill="#1d2733">kan inte</text>
<line x1="101.3" y1="-62" x2="195.3" y2="-93" stroke="#c2410c" stroke-width="2.6" stroke-linecap="butt"/>
<text x="144.3" y="-84.2" font-size="15" text-anchor="middle" fill="#c2410c" font-weight="600">0,7</text>
<text x="201.3" y="-87.8" font-size="15" text-anchor="start" fill="#1d2733">kan</text>
<line x1="101.3" y1="-62" x2="195.3" y2="-31" stroke="#2b3a4a" stroke-width="1.6" stroke-linecap="butt"/>
<text x="144.3" y="-29" font-size="15" text-anchor="middle" fill="#1d2733">0,3</text>
<text x="201.3" y="-25.8" font-size="15" text-anchor="start" fill="#1d2733">kan inte</text>
<line x1="130.5" y1="62" x2="195.3" y2="31" stroke="#2b3a4a" stroke-width="1.6" stroke-linecap="butt"/>
<text x="157" y="39.6" font-size="15" text-anchor="middle" fill="#1d2733">0,7</text>
<text x="201.3" y="36.2" font-size="15" text-anchor="start" fill="#1d2733">kan</text>
<line x1="130.5" y1="62" x2="195.3" y2="93" stroke="#1d5fa8" stroke-width="2.6" stroke-linecap="butt"/>
<text x="157" y="95.2" font-size="15" text-anchor="middle" fill="#1d5fa8" font-weight="600">0,3</text>
<text x="201.3" y="98.2" font-size="15" text-anchor="start" fill="#1d2733">kan inte</text>
<text x="97.1" y="-117" font-size="15" text-anchor="middle" fill="#5b6b7a">Ali</text>
<text x="227.6" y="-117" font-size="15" text-anchor="middle" fill="#5b6b7a">Sara</text>
</svg>
:::

**a)** Vi följer den röda vägen och multiplicerar:

$$
P(\text{båda kan}) = 0{,}6 \cdot 0{,}7 = 0{,}42 = 42\ \%
$$

**Svar:** 42 %

**b)** Vi följer den blå vägen:

$$
P(\text{ingen kan}) = 0{,}4 \cdot 0{,}3 = 0{,}12 = 12\ \%
$$

**Svar:** 12 %
:::
:::
:::

## Beroende händelser

Två händelser är **beroende** om den ena påverkar den andra. I en påse finns 3 röda och 4
gula karameller. Du tar en röd och äter upp den. Då har påsen ändrats innan du tar nästa:

::: figur
<svg viewBox="-4 -20 286 192" width="400" height="269" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, sans-serif" role="img" aria-label="Två påsar med karameller. I den första finns 3 röda och 4 gula. I den andra har en röd tagits bort, så där finns 2 röda och 4 gula.">
<text x="58" y="-4" font-size="15" text-anchor="middle" fill="#1d2733" font-weight="600">Första gången</text>
<text x="218" y="-4" font-size="15" text-anchor="middle" fill="#1d2733" font-weight="600">Andra gången</text>
<path d="M8 16 Q-6 70 4 122 Q58 134 112 122 Q122 70 108 16 Z" fill="#eaf2f8" stroke="#7d93a6" stroke-width="1.8"/>
<path d="M8 16 l8 -6 l9 6 l9 -6 l9 6 l9 -6 l9 6 l9 -6 l9 6 l9 -6 l9 6 l6 -6 l5 6" fill="none" stroke="#7d93a6" stroke-width="1.8" stroke-linejoin="round"/>
<g transform="translate(32 108) rotate(-8)"><path d="M-9 0 L-17 -6 L-15 0 L-17 6 Z M9 0 L17 -6 L15 0 L17 6 Z" fill="#c0392b" fill-opacity="0.75"/><ellipse cx="0" cy="0" rx="10" ry="7.5" fill="#c0392b"/><path d="M-5 -3.5 Q0 -6 5 -3.5" fill="none" stroke="#fff" stroke-opacity="0.75" stroke-width="1.6"/></g>
<g transform="translate(70 112) rotate(6)"><path d="M-9 0 L-17 -6 L-15 0 L-17 6 Z M9 0 L17 -6 L15 0 L17 6 Z" fill="#e0a526" fill-opacity="0.75"/><ellipse cx="0" cy="0" rx="10" ry="7.5" fill="#e0a526"/><path d="M-5 -3.5 Q0 -6 5 -3.5" fill="none" stroke="#fff" stroke-opacity="0.75" stroke-width="1.6"/></g>
<g transform="translate(93 98) rotate(-20)"><path d="M-9 0 L-17 -6 L-15 0 L-17 6 Z M9 0 L17 -6 L15 0 L17 6 Z" fill="#c0392b" fill-opacity="0.75"/><ellipse cx="0" cy="0" rx="10" ry="7.5" fill="#c0392b"/><path d="M-5 -3.5 Q0 -6 5 -3.5" fill="none" stroke="#fff" stroke-opacity="0.75" stroke-width="1.6"/></g>
<g transform="translate(30 80) rotate(14)"><path d="M-9 0 L-17 -6 L-15 0 L-17 6 Z M9 0 L17 -6 L15 0 L17 6 Z" fill="#e0a526" fill-opacity="0.75"/><ellipse cx="0" cy="0" rx="10" ry="7.5" fill="#e0a526"/><path d="M-5 -3.5 Q0 -6 5 -3.5" fill="none" stroke="#fff" stroke-opacity="0.75" stroke-width="1.6"/></g>
<g transform="translate(64 84) rotate(-10)"><path d="M-9 0 L-17 -6 L-15 0 L-17 6 Z M9 0 L17 -6 L15 0 L17 6 Z" fill="#e0a526" fill-opacity="0.75"/><ellipse cx="0" cy="0" rx="10" ry="7.5" fill="#e0a526"/><path d="M-5 -3.5 Q0 -6 5 -3.5" fill="none" stroke="#fff" stroke-opacity="0.75" stroke-width="1.6"/></g>
<g transform="translate(94 68) rotate(12)"><path d="M-9 0 L-17 -6 L-15 0 L-17 6 Z M9 0 L17 -6 L15 0 L17 6 Z" fill="#e0a526" fill-opacity="0.75"/><ellipse cx="0" cy="0" rx="10" ry="7.5" fill="#e0a526"/><path d="M-5 -3.5 Q0 -6 5 -3.5" fill="none" stroke="#fff" stroke-opacity="0.75" stroke-width="1.6"/></g>
<g transform="translate(48 56) rotate(-6)"><path d="M-9 0 L-17 -6 L-15 0 L-17 6 Z M9 0 L17 -6 L15 0 L17 6 Z" fill="#c0392b" fill-opacity="0.75"/><ellipse cx="0" cy="0" rx="10" ry="7.5" fill="#c0392b"/><path d="M-5 -3.5 Q0 -6 5 -3.5" fill="none" stroke="#fff" stroke-opacity="0.75" stroke-width="1.6"/></g>
<path d="M168 16 Q154 70 164 122 Q218 134 272 122 Q282 70 268 16 Z" fill="#eaf2f8" stroke="#7d93a6" stroke-width="1.8"/>
<path d="M168 16 l8 -6 l9 6 l9 -6 l9 6 l9 -6 l9 6 l9 -6 l9 6 l9 -6 l9 6 l6 -6 l5 6" fill="none" stroke="#7d93a6" stroke-width="1.8" stroke-linejoin="round"/>
<g transform="translate(192 108) rotate(-8)"><path d="M-9 0 L-17 -6 L-15 0 L-17 6 Z M9 0 L17 -6 L15 0 L17 6 Z" fill="#c0392b" fill-opacity="0.75"/><ellipse cx="0" cy="0" rx="10" ry="7.5" fill="#c0392b"/><path d="M-5 -3.5 Q0 -6 5 -3.5" fill="none" stroke="#fff" stroke-opacity="0.75" stroke-width="1.6"/></g>
<g transform="translate(230 112) rotate(6)"><path d="M-9 0 L-17 -6 L-15 0 L-17 6 Z M9 0 L17 -6 L15 0 L17 6 Z" fill="#e0a526" fill-opacity="0.75"/><ellipse cx="0" cy="0" rx="10" ry="7.5" fill="#e0a526"/><path d="M-5 -3.5 Q0 -6 5 -3.5" fill="none" stroke="#fff" stroke-opacity="0.75" stroke-width="1.6"/></g>
<g transform="translate(253 98) rotate(-20)"><path d="M-9 0 L-17 -6 L-15 0 L-17 6 Z M9 0 L17 -6 L15 0 L17 6 Z" fill="#c0392b" fill-opacity="0.75"/><ellipse cx="0" cy="0" rx="10" ry="7.5" fill="#c0392b"/><path d="M-5 -3.5 Q0 -6 5 -3.5" fill="none" stroke="#fff" stroke-opacity="0.75" stroke-width="1.6"/></g>
<g transform="translate(190 80) rotate(14)"><path d="M-9 0 L-17 -6 L-15 0 L-17 6 Z M9 0 L17 -6 L15 0 L17 6 Z" fill="#e0a526" fill-opacity="0.75"/><ellipse cx="0" cy="0" rx="10" ry="7.5" fill="#e0a526"/><path d="M-5 -3.5 Q0 -6 5 -3.5" fill="none" stroke="#fff" stroke-opacity="0.75" stroke-width="1.6"/></g>
<g transform="translate(224 84) rotate(-10)"><path d="M-9 0 L-17 -6 L-15 0 L-17 6 Z M9 0 L17 -6 L15 0 L17 6 Z" fill="#e0a526" fill-opacity="0.75"/><ellipse cx="0" cy="0" rx="10" ry="7.5" fill="#e0a526"/><path d="M-5 -3.5 Q0 -6 5 -3.5" fill="none" stroke="#fff" stroke-opacity="0.75" stroke-width="1.6"/></g>
<g transform="translate(254 68) rotate(12)"><path d="M-9 0 L-17 -6 L-15 0 L-17 6 Z M9 0 L17 -6 L15 0 L17 6 Z" fill="#e0a526" fill-opacity="0.75"/><ellipse cx="0" cy="0" rx="10" ry="7.5" fill="#e0a526"/><path d="M-5 -3.5 Q0 -6 5 -3.5" fill="none" stroke="#fff" stroke-opacity="0.75" stroke-width="1.6"/></g>
<text x="58" y="148" font-size="15" text-anchor="middle" fill="#1d2733">3 av 7 är röda</text>
<text x="218" y="148" font-size="15" text-anchor="middle" fill="#1d2733">2 av 6 är röda</text>
</svg>

Sannolikheten för röd ändras från $\dfrac{3}{7}$ till $\dfrac{2}{6}$.
:::

Hade du lagt tillbaka karamellen hade påsen sett likadan ut båda gångerna. Då är
händelserna oberoende.

::: tips "Beroende eller oberoende?"
Fråga dig: ändras sannolikheten i andra steget av det som hände i första steget?

- **Lägger tillbaka:** oberoende. Räkna med samma tal i båda stegen.
- **Lägger inte tillbaka:** beroende. Räkna med det som finns kvar.
:::

::: exempel "Exempel 3 — Utan att lägga tillbaka (Mellan)"
hjälpmedel: utan
**I en låda ligger 5 batterier. 2 av dem är slut, men det syns inte. Du tar två batterier. Hur stor är sannolikheten att<br>a) båda är slut<br>b) ett är slut och ett är helt?**

::: handskrift
typ: ma1a-batterier
:::

::: textlosning
Efter det första batteriet finns 4 kvar i lådan. Var det första slut finns 1 som är slut och
3 hela kvar. Var det första helt finns 2 som är slut och 2 hela kvar:

::: figur
<svg viewBox="-4 -161 240.3 294" width="348" height="426" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, sans-serif" role="img" aria-label="Ett träddiagram för två batterier. Första batteriet är slut med sannolikheten två femtedelar och helt med tre femtedelar. Efter ett som är slut: slut en fjärdedel, helt tre fjärdedelar. Efter ett helt: slut två fjärdedelar, helt två fjärdedelar. Vägen slut och slut är röd. Vägarna slut och helt samt helt och slut är blå.">
<line x1="0" y1="-1.5" x2="74" y2="-79.5" stroke="#c2410c" stroke-width="2.6" stroke-linecap="butt"/>
<line x1="0" y1="1.5" x2="74" y2="-76.5" stroke="#1d5fa8" stroke-width="2.6" stroke-linecap="butt"/>
<text x="22.4" y="-56.8" font-size="15" text-anchor="middle" fill="#1d2733">2</text>
<line x1="16.4" y1="-52.8" x2="28.5" y2="-52.8" stroke="#1d2733" stroke-width="1.4" stroke-linecap="butt"/>
<text x="22.4" y="-37.8" font-size="15" text-anchor="middle" fill="#1d2733">5</text>
<text x="80" y="-72.8" font-size="15" text-anchor="start" fill="#1d2733">slut</text>
<line x1="0" y1="0" x2="74" y2="78" stroke="#1d5fa8" stroke-width="2.6" stroke-linecap="butt"/>
<text x="22.4" y="48.8" font-size="15" text-anchor="middle" fill="#1d5fa8" font-weight="600">3</text>
<line x1="16.4" y1="52.8" x2="28.5" y2="52.8" stroke="#1d5fa8" stroke-width="1.4" stroke-linecap="butt"/>
<text x="22.4" y="67.8" font-size="15" text-anchor="middle" fill="#1d5fa8" font-weight="600">5</text>
<text x="80" y="83.2" font-size="15" text-anchor="start" fill="#1d2733">helt</text>
<line x1="110.6" y1="-78" x2="186.1" y2="-117" stroke="#c2410c" stroke-width="2.6" stroke-linecap="butt"/>
<text x="138.3" y="-120.9" font-size="15" text-anchor="middle" fill="#c2410c" font-weight="600">1</text>
<line x1="132.2" y1="-116.9" x2="144.3" y2="-116.9" stroke="#c2410c" stroke-width="1.4" stroke-linecap="butt"/>
<text x="138.3" y="-101.9" font-size="15" text-anchor="middle" fill="#c2410c" font-weight="600">4</text>
<text x="192.1" y="-111.8" font-size="15" text-anchor="start" fill="#1d2733">slut</text>
<line x1="110.6" y1="-78" x2="186.1" y2="-39" stroke="#1d5fa8" stroke-width="2.6" stroke-linecap="butt"/>
<text x="138.3" y="-43.1" font-size="15" text-anchor="middle" fill="#1d5fa8" font-weight="600">3</text>
<line x1="132.2" y1="-39.1" x2="144.3" y2="-39.1" stroke="#1d5fa8" stroke-width="1.4" stroke-linecap="butt"/>
<text x="138.3" y="-24.1" font-size="15" text-anchor="middle" fill="#1d5fa8" font-weight="600">4</text>
<text x="192.1" y="-33.8" font-size="15" text-anchor="start" fill="#1d2733">helt</text>
<line x1="112" y1="78" x2="186.1" y2="39" stroke="#1d5fa8" stroke-width="2.6" stroke-linecap="butt"/>
<text x="138.9" y="35.2" font-size="15" text-anchor="middle" fill="#1d5fa8" font-weight="600">2</text>
<line x1="132.8" y1="39.2" x2="144.9" y2="39.2" stroke="#1d5fa8" stroke-width="1.4" stroke-linecap="butt"/>
<text x="138.9" y="54.2" font-size="15" text-anchor="middle" fill="#1d5fa8" font-weight="600">4</text>
<text x="192.1" y="44.2" font-size="15" text-anchor="start" fill="#1d2733">slut</text>
<line x1="112" y1="78" x2="186.1" y2="117" stroke="#2b3a4a" stroke-width="1.6" stroke-linecap="butt"/>
<text x="138.9" y="112.8" font-size="15" text-anchor="middle" fill="#1d2733">2</text>
<line x1="132.8" y1="116.8" x2="144.9" y2="116.8" stroke="#1d2733" stroke-width="1.4" stroke-linecap="butt"/>
<text x="138.9" y="131.8" font-size="15" text-anchor="middle" fill="#1d2733">4</text>
<text x="192.1" y="122.2" font-size="15" text-anchor="start" fill="#1d2733">helt</text>
<text x="92.5" y="-147" font-size="15" text-anchor="middle" fill="#5b6b7a">batteri 1</text>
<text x="204.6" y="-147" font-size="15" text-anchor="middle" fill="#5b6b7a">batteri 2</text>
</svg>
:::

**a)** Vi följer den röda vägen och multiplicerar:

$$
P(\text{båda slut}) = \dfrac{2}{5} \cdot \dfrac{1}{4} = \dfrac{2}{20} = 0{,}1 = 10\ \%
$$

**Svar:** 10 %

**b)** De två blå vägarna passar. Vi räknar ut dem var för sig:

$$
P(\text{slut och sedan helt}) = \dfrac{2}{5} \cdot \dfrac{3}{4} = \dfrac{6}{20}
$$

$$
P(\text{helt och sedan slut}) = \dfrac{3}{5} \cdot \dfrac{2}{4} = \dfrac{6}{20}
$$

Vi adderar vägarna:

$$
P(\text{ett av varje}) = \dfrac{6}{20} + \dfrac{6}{20} = \dfrac{12}{20} = 0{,}6 = 60\ \%
$$

**Svar:** 60 %
:::
:::

::: sammanfattning "Sammanfattning"

::: sampunkt "Träddiagram"
- En **gren** för varje sak som kan hända, med sannolikheten bredvid.
- En **väg** går från start till slut.

::: figur
<svg style="--sam-fig-h: 11em" viewBox="-4 -105 218 208" width="316" height="302" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, sans-serif" role="img" aria-label="Träddiagrammet för två bollar med sannolikheten för varje väg. Vägen träff och träff är röd, 0,36.">
<line x1="0" y1="0" x2="45.7" y2="-62" stroke="#c2410c" stroke-width="2.6" stroke-linecap="butt"/>
<text x="10.4" y="-34.7" font-size="15" text-anchor="middle" fill="#c2410c" font-weight="600">0,6</text>
<text x="51.7" y="-56.8" font-size="15" text-anchor="start" fill="#1d2733">träff</text>
<line x1="0" y1="0" x2="45.7" y2="62" stroke="#2b3a4a" stroke-width="1.6" stroke-linecap="butt"/>
<text x="10.4" y="45.5" font-size="15" text-anchor="middle" fill="#1d2733">0,4</text>
<text x="51.7" y="67.2" font-size="15" text-anchor="start" fill="#1d2733">miss</text>
<line x1="86" y1="-62" x2="133.6" y2="-93" stroke="#c2410c" stroke-width="2.6" stroke-linecap="butt"/>
<text x="102" y="-84.1" font-size="15" text-anchor="middle" fill="#c2410c" font-weight="600">0,6</text>
<text x="139.6" y="-87.8" font-size="15" text-anchor="start" fill="#1d2733">träff</text>
<line x1="86" y1="-62" x2="133.6" y2="-31" stroke="#2b3a4a" stroke-width="1.6" stroke-linecap="butt"/>
<text x="102" y="-29.1" font-size="15" text-anchor="middle" fill="#1d2733">0,4</text>
<text x="139.6" y="-25.8" font-size="15" text-anchor="start" fill="#1d2733">miss</text>
<line x1="87.9" y1="62" x2="133.6" y2="31" stroke="#2b3a4a" stroke-width="1.6" stroke-linecap="butt"/>
<text x="102.6" y="40" font-size="15" text-anchor="middle" fill="#1d2733">0,6</text>
<text x="139.6" y="36.2" font-size="15" text-anchor="start" fill="#1d2733">träff</text>
<line x1="87.9" y1="62" x2="133.6" y2="93" stroke="#2b3a4a" stroke-width="1.6" stroke-linecap="butt"/>
<text x="102.6" y="94.8" font-size="15" text-anchor="middle" fill="#1d2733">0,4</text>
<text x="139.6" y="98.2" font-size="15" text-anchor="start" fill="#1d2733">miss</text>
<text x="180.8" y="-87.8" font-size="15" text-anchor="start" fill="#c2410c" font-weight="600">0,36</text>
<text x="180.8" y="-25.8" font-size="15" text-anchor="start" fill="#1d2733" font-weight="600">0,24</text>
<text x="180.8" y="36.2" font-size="15" text-anchor="start" fill="#1d2733" font-weight="600">0,24</text>
<text x="180.8" y="98.2" font-size="15" text-anchor="start" fill="#1d2733" font-weight="600">0,16</text>
</svg>
:::
:::

::: sampunkt "Räkna i trädet"
- **Grenarna från samma punkt** är tillsammans 1.
- **Längs en väg:** multiplicera.
- **Flera vägar som passar:** addera.
- Kontroll: alla vägar tillsammans blir 1.
:::

::: sampunkt "Oberoende"
- Den ena händelsen påverkar **inte** den andra.
- Till exempel två tärningskast, eller när man lägger tillbaka.
- Samma sannolikheter i båda stegen.
:::

::: sampunkt "Beroende"
- Den ena händelsen **påverkar** den andra.
- Till exempel när man inte lägger tillbaka.
- Räkna med det som finns kvar: först $\dfrac{3}{7}$, sedan $\dfrac{2}{6}$.
:::
:::
