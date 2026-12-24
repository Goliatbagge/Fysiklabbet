---
id: ma1c-5.3
title: Korrelation och kausalitet
course: Matematik nivå 1c
chapter: Statistik och sannolikhetslära
chapterNumber: 5
section: '5.3'
---

# Korrelation och kausalitet

Finns det något samband mellan hur långa mammor är och hur långa deras
döttrar blir? Ett sätt att undersöka det är att rita ett
**spridningsdiagram**. Varje punkt i diagrammet nedan är en mamma och hennes
dotter. Längderna är påhittade.

::: figur
<svg viewBox="0 13 240 205" width="348" height="297" xmlns="http://www.w3.org/2000/svg" font-family="'DM Sans', 'Segoe UI', sans-serif" fill="#0f1620" role="img" aria-label="Spridningsdiagram med tio punkter. Mammans längd i centimeter står på x-axeln och dotterns längd på y-axeln. Punkterna är spridda kring en linje som lutar uppåt."><style>.q53m-g{cursor:pointer;outline:none}.q53m-g .q53m-lbl{opacity:0;transition:opacity .18s ease;pointer-events:none}.q53m-g:hover .q53m-lbl,.q53m-g:focus .q53m-lbl{opacity:1}</style><line x1="50.6" y1="46" x2="50.6" y2="196" stroke="#d3d2c8"/><text x="50.6" y="213" font-size="13" text-anchor="middle">150</text><line x1="87.8" y1="46" x2="87.8" y2="196" stroke="#d3d2c8"/><text x="87.8" y="213" font-size="13" text-anchor="middle">160</text><line x1="125.0" y1="46" x2="125.0" y2="196" stroke="#d3d2c8"/><text x="125.0" y="213" font-size="13" text-anchor="middle">170</text><line x1="162.2" y1="46" x2="162.2" y2="172" stroke="#d3d2c8"/><text x="162.2" y="213" font-size="13" text-anchor="middle">180</text><line x1="32" y1="196.0" x2="218" y2="196.0" stroke="#d3d2c8"/><text x="27" y="200.5" font-size="13" text-anchor="end">150</text><line x1="32" y1="158.5" x2="218" y2="158.5" stroke="#d3d2c8"/><text x="27" y="163.0" font-size="13" text-anchor="end">160</text><line x1="32" y1="121.0" x2="218" y2="121.0" stroke="#d3d2c8"/><text x="27" y="125.5" font-size="13" text-anchor="end">170</text><line x1="32" y1="83.5" x2="218" y2="83.5" stroke="#d3d2c8"/><text x="27" y="88.0" font-size="13" text-anchor="end">180</text><line x1="32" y1="46.0" x2="218" y2="46.0" stroke="#d3d2c8"/><text x="27" y="50.5" font-size="13" text-anchor="end">190</text>
<line x1="32" y1="196" x2="225" y2="196" stroke="#0f1620" stroke-width="1.8"/><polygon points="234,196 224,191.5 224,200.5"/><line x1="32" y1="196" x2="32" y2="29" stroke="#0f1620" stroke-width="1.8"/><polygon points="32,20 27.5,30 36.5,30"/><text x="41" y="27" font-size="13">dotterns längd</text><text x="234" y="188" font-size="13" text-anchor="end">mammans längd</text><text x="24" y="27" font-size="13" text-anchor="end">cm</text><text x="234" y="213" font-size="13" text-anchor="end">cm</text>
<circle cx="50.6" cy="158.5" r="3.4" fill="#c8324a"/><circle cx="69.2" cy="177.3" r="3.4" fill="#c8324a"/><circle cx="76.6" cy="139.8" r="3.4" fill="#c8324a"/><circle cx="99.0" cy="136.0" r="3.4" fill="#c8324a"/><circle cx="106.4" cy="128.5" r="3.4" fill="#c8324a"/><circle cx="117.6" cy="151.0" r="3.4" fill="#c8324a"/><circle cx="125.0" cy="83.5" r="3.4" fill="#c8324a"/><circle cx="132.4" cy="106.0" r="3.4" fill="#c8324a"/><circle cx="162.2" cy="91.0" r="3.4" fill="#c8324a"/><circle cx="199.4" cy="76.0" r="3.4" fill="#c8324a"/>
<g class="q53m-g" tabindex="0"><rect x="0" y="0" width="240" height="218" fill="transparent"/><g class="q53m-lbl"><line x1="39.4" y1="173.9" x2="210.6" y2="60.9" stroke="#2563c9" stroke-width="2.2"/></g></g></svg>

Peka eller tryck på diagrammet så visas trendlinjen.
:::

Långa mammor har oftast långa döttrar. När två variabler följs åt på det
sättet har de ett samband, en **korrelation**. Den räta linje som passar bäst
till punkterna kallas **trendlinje**.

::: formel "Beskriv en korrelation"
- **Positiv**: trendlinjen lutar uppåt. När den ena variabeln ökar, ökar också
  den andra.
- **Negativ**: trendlinjen lutar nedåt. När den ena variabeln ökar, minskar den
  andra.
- **Stark**: punkterna ligger nära trendlinjen.
- **Svag**: punkterna är spridda kring trendlinjen.
- **Ingen korrelation**: punkterna följer ingen linje alls.
:::

Punkterna för mammorna och döttrarna är ganska spridda, men de samlas kring en
linje som lutar uppåt. Det är en *svag positiv korrelation*.

Här är tre exempel till:

::: figur
<svg viewBox="0 13 240 149" width="348" height="216" xmlns="http://www.w3.org/2000/svg" font-family="'DM Sans', 'Segoe UI', sans-serif" fill="#0f1620" role="img" aria-label="Spridningsdiagram med fotlängd och skostorlek. Punkterna ligger tätt längs en linje som lutar uppåt: stark positiv korrelation."><style>.q53a-g{cursor:pointer;outline:none}.q53a-g .q53a-lbl{opacity:0;transition:opacity .18s ease;pointer-events:none}.q53a-g:hover .q53a-lbl,.q53a-g:focus .q53a-lbl{opacity:1}</style>
<line x1="10" y1="154" x2="222" y2="154" stroke="#0f1620" stroke-width="1.8"/><polygon points="231,154 221,149.5 221,158.5"/><line x1="10" y1="154" x2="10" y2="29" stroke="#0f1620" stroke-width="1.8"/><polygon points="10,20 5.5,30 14.5,30"/><text x="19" y="27" font-size="13">skostorlek</text><text x="231" y="146" font-size="13" text-anchor="end">fotlängd</text>
<circle cx="24.3" cy="142.0" r="3.4" fill="#c8324a"/><circle cx="38.5" cy="133.3" r="3.4" fill="#c8324a"/><circle cx="52.8" cy="130.0" r="3.4" fill="#c8324a"/><circle cx="67.0" cy="118.0" r="3.4" fill="#c8324a"/><circle cx="81.3" cy="112.5" r="3.4" fill="#c8324a"/><circle cx="95.6" cy="98.4" r="3.4" fill="#c8324a"/><circle cx="109.8" cy="95.1" r="3.4" fill="#c8324a"/><circle cx="124.1" cy="83.1" r="3.4" fill="#c8324a"/><circle cx="138.3" cy="77.6" r="3.4" fill="#c8324a"/><circle cx="152.6" cy="63.5" r="3.4" fill="#c8324a"/><circle cx="166.9" cy="56.9" r="3.4" fill="#c8324a"/><circle cx="181.1" cy="50.4" r="3.4" fill="#c8324a"/><circle cx="195.4" cy="42.7" r="3.4" fill="#c8324a"/>
<g class="q53a-g" tabindex="0"><rect x="0" y="0" width="240" height="162" fill="transparent"/><g class="q53a-lbl"><line x1="13.6" y1="150.1" x2="209.7" y2="32.9" stroke="#2563c9" stroke-width="2.2"/></g></g></svg>

**Stark positiv korrelation**, till exempel fotlängd och skostorlek. Peka eller
tryck på diagrammet så visas trendlinjen.
:::

::: figur
<svg viewBox="0 13 240 149" width="348" height="216" xmlns="http://www.w3.org/2000/svg" font-family="'DM Sans', 'Segoe UI', sans-serif" fill="#0f1620" role="img" aria-label="Spridningsdiagram med frånvaro och provresultat. Punkterna är spridda kring en linje som lutar nedåt: svag negativ korrelation."><style>.q53b-g{cursor:pointer;outline:none}.q53b-g .q53b-lbl{opacity:0;transition:opacity .18s ease;pointer-events:none}.q53b-g:hover .q53b-lbl,.q53b-g:focus .q53b-lbl{opacity:1}</style>
<line x1="10" y1="154" x2="222" y2="154" stroke="#0f1620" stroke-width="1.8"/><polygon points="231,154 221,149.5 221,158.5"/><line x1="10" y1="154" x2="10" y2="29" stroke="#0f1620" stroke-width="1.8"/><polygon points="10,20 5.5,30 14.5,30"/><text x="19" y="27" font-size="13">provresultat</text><text x="231" y="146" font-size="13" text-anchor="end">frånvaro</text>
<circle cx="24.3" cy="52.5" r="3.4" fill="#c8324a"/><circle cx="38.5" cy="68.9" r="3.4" fill="#c8324a"/><circle cx="52.8" cy="58.0" r="3.4" fill="#c8324a"/><circle cx="67.0" cy="77.6" r="3.4" fill="#c8324a"/><circle cx="81.3" cy="62.4" r="3.4" fill="#c8324a"/><circle cx="95.6" cy="90.7" r="3.4" fill="#c8324a"/><circle cx="109.8" cy="77.6" r="3.4" fill="#c8324a"/><circle cx="124.1" cy="99.5" r="3.4" fill="#c8324a"/><circle cx="138.3" cy="85.3" r="3.4" fill="#c8324a"/><circle cx="152.6" cy="110.4" r="3.4" fill="#c8324a"/><circle cx="166.9" cy="96.2" r="3.4" fill="#c8324a"/><circle cx="181.1" cy="116.9" r="3.4" fill="#c8324a"/><circle cx="195.4" cy="103.8" r="3.4" fill="#c8324a"/>
<g class="q53b-g" tabindex="0"><rect x="0" y="0" width="240" height="162" fill="transparent"/><g class="q53b-lbl"><line x1="13.6" y1="53.0" x2="209.7" y2="117.4" stroke="#2563c9" stroke-width="2.2"/></g></g></svg>

**Svag negativ korrelation**, till exempel frånvaro och provresultat. Peka eller
tryck på diagrammet så visas trendlinjen.
:::

::: figur
<svg viewBox="0 13 240 149" width="348" height="216" xmlns="http://www.w3.org/2000/svg" font-family="'DM Sans', 'Segoe UI', sans-serif" fill="#0f1620" role="img" aria-label="Spridningsdiagram med personers längd och husnumret där de bor. Punkterna ligger utan mönster: ingen korrelation.">
<line x1="10" y1="154" x2="222" y2="154" stroke="#0f1620" stroke-width="1.8"/><polygon points="231,154 221,149.5 221,158.5"/><line x1="10" y1="154" x2="10" y2="29" stroke="#0f1620" stroke-width="1.8"/><polygon points="10,20 5.5,30 14.5,30"/><text x="19" y="27" font-size="13">husnummer</text><text x="231" y="146" font-size="13" text-anchor="end">en persons längd</text>
<circle cx="24.3" cy="101.6" r="3.4" fill="#c8324a"/><circle cx="38.5" cy="58.0" r="3.4" fill="#c8324a"/><circle cx="47.4" cy="125.6" r="3.4" fill="#c8324a"/><circle cx="67.0" cy="80.9" r="3.4" fill="#c8324a"/><circle cx="77.7" cy="130.0" r="3.4" fill="#c8324a"/><circle cx="90.2" cy="53.6" r="3.4" fill="#c8324a"/><circle cx="100.9" cy="110.4" r="3.4" fill="#c8324a"/><circle cx="113.4" cy="68.9" r="3.4" fill="#c8324a"/><circle cx="124.1" cy="121.3" r="3.4" fill="#c8324a"/><circle cx="134.8" cy="87.5" r="3.4" fill="#c8324a"/><circle cx="147.3" cy="127.8" r="3.4" fill="#c8324a"/><circle cx="158.0" cy="63.5" r="3.4" fill="#c8324a"/><circle cx="170.4" cy="112.5" r="3.4" fill="#c8324a"/><circle cx="181.1" cy="75.5" r="3.4" fill="#c8324a"/><circle cx="190.0" cy="122.4" r="3.4" fill="#c8324a"/><circle cx="58.1" cy="96.2" r="3.4" fill="#c8324a"/><circle cx="177.6" cy="95.1" r="3.4" fill="#c8324a"/></svg>

**Ingen korrelation**, till exempel hur långa personer är och vilket husnummer
de har.
:::

## Kausalitet

**Kausalitet** betyder orsakssamband: den ena variabeln påverkar den andra.

Vi återgår till mammorna och döttrarna. Är mammans längd en *orsak* till hur
lång dottern blir? Svaret är *ja*, eftersom dottern ärver gener från mamman, och
generna avgör till stor del hur lång hon blir. Alltså råder kausalitet.

Men **en korrelation räcker inte för att visa kausalitet**. När två variabler
*A* och *B* följs åt finns det flera möjliga förklaringar:

- *A* påverkar *B*.
- *B* påverkar *A*. Då går orsaken åt andra hållet.
- En tredje variabel påverkar både *A* och *B*. Då är korrelationen mellan *A*
  och *B* ett **skensamband**.
- Det är en ren slump, särskilt om det finns få mätvärden.

Ett känt skensamband är att det drunknar fler människor när det säljs mycket
glass. Glassen orsakar inga olyckor. Den tredje variabeln är varmt väder, som
får fler att både köpa glass och bada.

::: exempel "Exempel 1 — Livslängd och internet (Grund)"
hjälpmedel: utan
**Diagrammet visar medellivslängden och hur stor andel av befolkningen som
använder internet i 15 länder. Avgör om det råder<br>a) korrelation, och i så
fall vilken typ&emsp;&emsp;b) kausalitet.**

::: figur
<svg viewBox="0 13 210 205" width="305" height="297" xmlns="http://www.w3.org/2000/svg" font-family="'DM Sans', 'Segoe UI', sans-serif" fill="#0f1620" role="img" aria-label="Spridningsdiagram för 15 länder. Andelen av befolkningen som använder internet står på x-axeln, i procent, och medellivslängden i år på y-axeln. Punkterna är spridda kring en linje som lutar uppåt."><line x1="58.8" y1="46" x2="58.8" y2="196" stroke="#d3d2c8"/><text x="58.8" y="213" font-size="13" text-anchor="middle">20</text><line x1="91.6" y1="46" x2="91.6" y2="196" stroke="#d3d2c8"/><text x="91.6" y="213" font-size="13" text-anchor="middle">40</text><line x1="124.4" y1="46" x2="124.4" y2="196" stroke="#d3d2c8"/><text x="124.4" y="213" font-size="13" text-anchor="middle">60</text><line x1="157.2" y1="46" x2="157.2" y2="172" stroke="#d3d2c8"/><text x="157.2" y="213" font-size="13" text-anchor="middle">80</text><line x1="26" y1="196.0" x2="190" y2="196.0" stroke="#d3d2c8"/><text x="21" y="200.5" font-size="13" text-anchor="end">50</text><line x1="26" y1="158.5" x2="190" y2="158.5" stroke="#d3d2c8"/><text x="21" y="163.0" font-size="13" text-anchor="end">60</text><line x1="26" y1="121.0" x2="190" y2="121.0" stroke="#d3d2c8"/><text x="21" y="125.5" font-size="13" text-anchor="end">70</text><line x1="26" y1="83.5" x2="190" y2="83.5" stroke="#d3d2c8"/><text x="21" y="88.0" font-size="13" text-anchor="end">80</text><line x1="26" y1="46.0" x2="190" y2="46.0" stroke="#d3d2c8"/><text x="21" y="50.5" font-size="13" text-anchor="end">90</text>
<line x1="26" y1="196" x2="197" y2="196" stroke="#0f1620" stroke-width="1.8"/><polygon points="206,196 196,191.5 196,200.5"/><line x1="26" y1="196" x2="26" y2="29" stroke="#0f1620" stroke-width="1.8"/><polygon points="26,20 21.5,30 30.5,30"/><text x="35" y="27" font-size="13">medellivslängd</text><text x="206" y="188" font-size="13" text-anchor="end">internet</text><text x="18" y="27" font-size="13" text-anchor="end">år</text><text x="206" y="213" font-size="13" text-anchor="end">%</text>
<circle cx="44.0" cy="177.3" r="3.2" fill="#c8324a"/><circle cx="47.3" cy="158.5" r="3.2" fill="#c8324a"/><circle cx="55.5" cy="132.3" r="3.2" fill="#c8324a"/><circle cx="73.6" cy="143.5" r="3.2" fill="#c8324a"/><circle cx="90.0" cy="181.0" r="3.2" fill="#c8324a"/><circle cx="94.9" cy="106.0" r="3.2" fill="#c8324a"/><circle cx="117.8" cy="113.5" r="3.2" fill="#c8324a"/><circle cx="134.2" cy="117.3" r="3.2" fill="#c8324a"/><circle cx="144.1" cy="117.3" r="3.2" fill="#c8324a"/><circle cx="153.9" cy="139.8" r="3.2" fill="#c8324a"/><circle cx="150.6" cy="91.0" r="3.2" fill="#c8324a"/><circle cx="158.8" cy="102.3" r="3.2" fill="#c8324a"/><circle cx="165.4" cy="68.5" r="3.2" fill="#c8324a"/><circle cx="178.5" cy="94.8" r="3.2" fill="#c8324a"/><circle cx="181.8" cy="72.3" r="3.2" fill="#c8324a"/></svg>

Avrundade värden för år 2022. Källa: Världsbanken.
:::

::: handskrift
typ: korrelation
:::

::: textlosning
**a)** Punkterna ligger spridda kring en linje som lutar uppåt.

**Svar:** Svag positiv korrelation

**b)** Vi frågar oss: är det internet som gör att människor lever längre? Det är
inte troligt. Vi letar därför efter en tredje variabel som kan påverka båda.

I rika länder har fler råd med internet. Rika länder har också oftast bättre
sjukvård, och det ger längre livslängd. Landets rikedom påverkar alltså båda
variablerna.

**Svar:** Nej, det är troligen ett skensamband
:::
:::

::: sammanfattning "Sammanfattning"

::: sampunkt "Korrelation"
- Ett **samband** mellan två variabler.
- Undersöks med ett **spridningsdiagram**.
- **Trendlinjen** är den räta linje som passar bäst till punkterna.
- **Positiv**: linjen lutar uppåt. Ökar den ena ökar den andra.
- **Negativ**: linjen lutar nedåt. Ökar den ena minskar den andra.
:::

::: sampunkt "Stark eller svag"
- **Stark**: punkterna ligger nära trendlinjen.
- **Svag**: punkterna är spridda kring trendlinjen.
- **Ingen korrelation**: punkterna följer ingen linje.

::: figur
<svg class="dia-bred" viewBox="2 2 290 96" width="340" height="113" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="Tre spridningsdiagram. Stark korrelation: punkterna ligger tätt längs en stigande linje. Svag korrelation: punkterna följer en stigande linje men ligger spritt. Ingen korrelation: punkterna ligger utan mönster."><line x1="8" y1="74" x2="82" y2="74" stroke="#1f2530" stroke-width="1.3" stroke-linecap="butt"/><polygon points="90,74 82,77.5 82,70.5" fill="#1f2530"/><line x1="8" y1="74" x2="8" y2="14" stroke="#1f2530" stroke-width="1.3" stroke-linecap="butt"/><polygon points="8,6 11.5,14 4.5,14" fill="#1f2530"/><circle cx="19.4" cy="66.6" r="3" fill="#2563c9"/><circle cx="24" cy="57.3" r="3" fill="#2563c9"/><circle cx="28.5" cy="60.3" r="3" fill="#2563c9"/><circle cx="33" cy="57.4" r="3" fill="#2563c9"/><circle cx="37.6" cy="48.1" r="3" fill="#2563c9"/><circle cx="42.1" cy="46.5" r="3" fill="#2563c9"/><circle cx="46.6" cy="45" r="3" fill="#2563c9"/><circle cx="51.2" cy="36.7" r="3" fill="#2563c9"/><circle cx="55.7" cy="32.9" r="3" fill="#2563c9"/><circle cx="60.2" cy="31.5" r="3" fill="#2563c9"/><circle cx="64.8" cy="26.2" r="3" fill="#2563c9"/><circle cx="69.3" cy="23" r="3" fill="#2563c9"/><circle cx="73.8" cy="18.5" r="3" fill="#2563c9"/><text x="49" y="94" font-size="17" text-anchor="middle" font-weight="600" fill="#1f2530">Stark</text><line x1="106" y1="74" x2="180" y2="74" stroke="#1f2530" stroke-width="1.3" stroke-linecap="butt"/><polygon points="188,74 180,77.5 180,70.5" fill="#1f2530"/><line x1="106" y1="74" x2="106" y2="14" stroke="#1f2530" stroke-width="1.3" stroke-linecap="butt"/><polygon points="106,6 109.5,14 102.5,14" fill="#1f2530"/><circle cx="117.4" cy="66.6" r="3" fill="#2563c9"/><circle cx="122" cy="66.6" r="3" fill="#2563c9"/><circle cx="126.5" cy="49.9" r="3" fill="#2563c9"/><circle cx="131" cy="46.5" r="3" fill="#2563c9"/><circle cx="135.6" cy="66.6" r="3" fill="#2563c9"/><circle cx="140.1" cy="39.6" r="3" fill="#2563c9"/><circle cx="144.6" cy="44.4" r="3" fill="#2563c9"/><circle cx="149.2" cy="22.7" r="3" fill="#2563c9"/><circle cx="153.7" cy="23.5" r="3" fill="#2563c9"/><circle cx="158.2" cy="46.8" r="3" fill="#2563c9"/><circle cx="162.8" cy="27.7" r="3" fill="#2563c9"/><circle cx="167.3" cy="18.5" r="3" fill="#2563c9"/><circle cx="171.8" cy="18.5" r="3" fill="#2563c9"/><text x="147" y="94" font-size="17" text-anchor="middle" font-weight="600" fill="#1f2530">Svag</text><line x1="204" y1="74" x2="278" y2="74" stroke="#1f2530" stroke-width="1.3" stroke-linecap="butt"/><polygon points="286,74 278,77.5 278,70.5" fill="#1f2530"/><line x1="204" y1="74" x2="204" y2="14" stroke="#1f2530" stroke-width="1.3" stroke-linecap="butt"/><polygon points="204,6 207.5,14 200.5,14" fill="#1f2530"/><circle cx="215" cy="44" r="3" fill="#2563c9"/><circle cx="222" cy="20" r="3" fill="#2563c9"/><circle cx="225" cy="63" r="3" fill="#2563c9"/><circle cx="233" cy="34" r="3" fill="#2563c9"/><circle cx="236" cy="55" r="3" fill="#2563c9"/><circle cx="243" cy="16" r="3" fill="#2563c9"/><circle cx="246" cy="42" r="3" fill="#2563c9"/><circle cx="252" cy="65" r="3" fill="#2563c9"/><circle cx="256" cy="28" r="3" fill="#2563c9"/><circle cx="262" cy="50" r="3" fill="#2563c9"/><circle cx="267" cy="18" r="3" fill="#2563c9"/><circle cx="270" cy="62" r="3" fill="#2563c9"/><circle cx="273" cy="37" r="3" fill="#2563c9"/><text x="245" y="94" font-size="17" text-anchor="middle" font-weight="600" fill="#1f2530">Ingen</text></svg><svg class="dia-smal" viewBox="2 2 290 104" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="Tre spridningsdiagram. Stark korrelation: punkterna ligger tätt längs en stigande linje. Svag korrelation: punkterna följer en stigande linje men ligger spritt. Ingen korrelation: punkterna ligger utan mönster." style="max-width:400px;width:100%;height:auto;display:none"><line x1="8" y1="74" x2="82" y2="74" stroke="#1f2530" stroke-width="1.3" stroke-linecap="butt"/><polygon points="90,74 82,77.5 82,70.5" fill="#1f2530"/><line x1="8" y1="74" x2="8" y2="14" stroke="#1f2530" stroke-width="1.3" stroke-linecap="butt"/><polygon points="8,6 11.5,14 4.5,14" fill="#1f2530"/><circle cx="19.4" cy="66.6" r="3" fill="#2563c9"/><circle cx="24" cy="57.3" r="3" fill="#2563c9"/><circle cx="28.5" cy="60.3" r="3" fill="#2563c9"/><circle cx="33" cy="57.4" r="3" fill="#2563c9"/><circle cx="37.6" cy="48.1" r="3" fill="#2563c9"/><circle cx="42.1" cy="46.5" r="3" fill="#2563c9"/><circle cx="46.6" cy="45" r="3" fill="#2563c9"/><circle cx="51.2" cy="36.7" r="3" fill="#2563c9"/><circle cx="55.7" cy="32.9" r="3" fill="#2563c9"/><circle cx="60.2" cy="31.5" r="3" fill="#2563c9"/><circle cx="64.8" cy="26.2" r="3" fill="#2563c9"/><circle cx="69.3" cy="23" r="3" fill="#2563c9"/><circle cx="73.8" cy="18.5" r="3" fill="#2563c9"/><text x="49" y="99.2" font-size="20.2" text-anchor="middle" font-weight="600" fill="#1f2530">Stark</text><line x1="106" y1="74" x2="180" y2="74" stroke="#1f2530" stroke-width="1.3" stroke-linecap="butt"/><polygon points="188,74 180,77.5 180,70.5" fill="#1f2530"/><line x1="106" y1="74" x2="106" y2="14" stroke="#1f2530" stroke-width="1.3" stroke-linecap="butt"/><polygon points="106,6 109.5,14 102.5,14" fill="#1f2530"/><circle cx="117.4" cy="66.6" r="3" fill="#2563c9"/><circle cx="122" cy="66.6" r="3" fill="#2563c9"/><circle cx="126.5" cy="49.9" r="3" fill="#2563c9"/><circle cx="131" cy="46.5" r="3" fill="#2563c9"/><circle cx="135.6" cy="66.6" r="3" fill="#2563c9"/><circle cx="140.1" cy="39.6" r="3" fill="#2563c9"/><circle cx="144.6" cy="44.4" r="3" fill="#2563c9"/><circle cx="149.2" cy="22.7" r="3" fill="#2563c9"/><circle cx="153.7" cy="23.5" r="3" fill="#2563c9"/><circle cx="158.2" cy="46.8" r="3" fill="#2563c9"/><circle cx="162.8" cy="27.7" r="3" fill="#2563c9"/><circle cx="167.3" cy="18.5" r="3" fill="#2563c9"/><circle cx="171.8" cy="18.5" r="3" fill="#2563c9"/><text x="147" y="99.2" font-size="20.2" text-anchor="middle" font-weight="600" fill="#1f2530">Svag</text><line x1="204" y1="74" x2="278" y2="74" stroke="#1f2530" stroke-width="1.3" stroke-linecap="butt"/><polygon points="286,74 278,77.5 278,70.5" fill="#1f2530"/><line x1="204" y1="74" x2="204" y2="14" stroke="#1f2530" stroke-width="1.3" stroke-linecap="butt"/><polygon points="204,6 207.5,14 200.5,14" fill="#1f2530"/><circle cx="215" cy="44" r="3" fill="#2563c9"/><circle cx="222" cy="20" r="3" fill="#2563c9"/><circle cx="225" cy="63" r="3" fill="#2563c9"/><circle cx="233" cy="34" r="3" fill="#2563c9"/><circle cx="236" cy="55" r="3" fill="#2563c9"/><circle cx="243" cy="16" r="3" fill="#2563c9"/><circle cx="246" cy="42" r="3" fill="#2563c9"/><circle cx="252" cy="65" r="3" fill="#2563c9"/><circle cx="256" cy="28" r="3" fill="#2563c9"/><circle cx="262" cy="50" r="3" fill="#2563c9"/><circle cx="267" cy="18" r="3" fill="#2563c9"/><circle cx="270" cy="62" r="3" fill="#2563c9"/><circle cx="273" cy="37" r="3" fill="#2563c9"/><text x="245" y="99.2" font-size="20.2" text-anchor="middle" font-weight="600" fill="#1f2530">Ingen</text></svg>
:::
:::

::: sampunkt "Kausalitet"
- Ett **orsakssamband**: den ena variabeln påverkar den andra.
- Mammans längd påverkar dotterns, eftersom dottern ärver mammans gener.
:::

::: sampunkt "Korrelation är inte kausalitet"
- Orsaken kan gå åt andra hållet.
- **Skensamband**: en **tredje variabel** påverkar båda. Rikedom ger både mer
  internet och längre livslängd.
- Fråga alltid: finns det en annan förklaring?
:::
:::
