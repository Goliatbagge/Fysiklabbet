---
id: ma1c-5.4
title: Den klassiska sannolikhetsdefinitionen
course: Matematik nivå 1c
chapter: Statistik och sannolikhetslära
chapterNumber: 5
section: '5.4'
---

# Den klassiska sannolikhetsdefinitionen

::: förklaring "Introduktion — Fyra sanna osannolikheter"
Två enäggstvillingar i Ohio i USA adopterades till olika familjer när de
var några veckor gamla. Båda adoptivfamiljerna gav sin pojke namnet James.
Bröderna träffades först 1979, när de var 39 år, och upptäckte då att båda
hade gift sig med en kvinna som hette Linda, skilt sig och gift om sig med
en kvinna som hette Betty. Den ene hade en son som hette James Alan, den
andre en son som hette James Allan, och båda hade haft en hund som hette
Toy. Tvillingarna blev sedan en del av en stor forskningsstudie om
tvillingar som vuxit upp åtskilda, vid University of Minnesota.

Violet Jessop arbetade ombord på de tre systerfartygen Olympic, Titanic
och Britannic, och var med när alla tre råkade ut för olyckor. År 1911 var hon ombord på Olympic när fartyget kolliderade med
krigsfartyget HMS Hawke. År 1912 räddade hon sig i livbåt nummer 16 när
Titanic sjönk, och år 1916 överlevde hon när Britannic, som då användes
som sjukhusfartyg, gick på en mina och sjönk.

Tsutomu Yamaguchi var på tjänsteresa i Hiroshima den 6 augusti 1945 när
atombomben föll där. Han skadades, men tog sig hem till Nagasaki, och
befann sig där när nästa atombomb föll tre dagar senare. Han överlevde
båda och dog först 2010, 93 år gammal. År 2009 erkände den japanska
staten officiellt att han hade överlevt båda bombningarna.

Roy Cleveland Sullivan, född 7 februari 1912, död 28 september 1983, var
en amerikansk skogvaktare i Shenandoah nationalpark i Virginia. Mellan
1942 och 1977 träffades han av blixten vid sju olika tillfällen och
överlevde varje gång. Han fick smeknamnet "Den mänskliga blixtledaren"
(The Human Lightning Rod), och står i Guinness rekordbok som den person
som träffats av blixten flest gånger.

Att något av detta skulle hända just dig är mycket osannolikt. Men det
finns drygt åtta miljarder människor på jorden, och varje dag händer det
något i livet för var och en av dem.

**Slutsats: Det är väldigt sannolikt att osannolika saker sker!**
:::

**Sannolikheten** för en händelse är ett mått på hur troligt det är att
händelsen inträffar. Den anges i decimal-, procent- eller bråkform.

Ett försök där slumpen avgör resultatet, till exempel ett tärningskast,
kallas **slumpförsök**. Varje möjligt resultat kallas **utfall**, och
mängden av alla möjliga utfall kallas **utfallsrum**. De utfall som
stämmer in på händelsen kallas **gynnsamma utfall**. Figuren nedan visar
utfallsrummet för ett kast med en tärning och de gynnsamma utfallen för
händelsen "jämnt tal":

::: figur
<svg viewBox="4 2 322 131" width="350" height="142" xmlns="http://www.w3.org/2000/svg" font-family="Segoe UI, Helvetica, Arial, sans-serif" role="img" aria-label="Tärningens sex sidor i en ram som visar utfallsrummet. Sidorna 2, 4 och 6 är blå och utgör de gynnsamma utfallen för händelsen jämnt tal."><rect x="8" y="28" width="314" height="62" rx="8" fill="#faf7ef" stroke="#1f2530" stroke-width="1.4"/><text x="8" y="18" font-size="18.5" fill="#1f2530">Utfallsrum: alla möjliga utfall</text><rect x="19" y="38" width="42" height="42" rx="8" fill="#ffffff" stroke="#1f2530" stroke-width="1.4"/><circle cx="40" cy="59" r="3.9" fill="#1f2530"/><rect x="69" y="38" width="42" height="42" rx="8" fill="#bcd9ef" stroke="#1d5fa8" stroke-width="2.4"/><circle cx="78.5" cy="47.5" r="3.9" fill="#1f2530"/><circle cx="101.5" cy="70.5" r="3.9" fill="#1f2530"/><line x1="90" y1="82" x2="90" y2="106" stroke="#1d5fa8" stroke-width="1.6"/><rect x="119" y="38" width="42" height="42" rx="8" fill="#ffffff" stroke="#1f2530" stroke-width="1.4"/><circle cx="128.5" cy="47.5" r="3.9" fill="#1f2530"/><circle cx="140" cy="59" r="3.9" fill="#1f2530"/><circle cx="151.5" cy="70.5" r="3.9" fill="#1f2530"/><rect x="169" y="38" width="42" height="42" rx="8" fill="#bcd9ef" stroke="#1d5fa8" stroke-width="2.4"/><circle cx="178.5" cy="47.5" r="3.9" fill="#1f2530"/><circle cx="201.5" cy="47.5" r="3.9" fill="#1f2530"/><circle cx="178.5" cy="70.5" r="3.9" fill="#1f2530"/><circle cx="201.5" cy="70.5" r="3.9" fill="#1f2530"/><line x1="190" y1="82" x2="190" y2="106" stroke="#1d5fa8" stroke-width="1.6"/><rect x="219" y="38" width="42" height="42" rx="8" fill="#ffffff" stroke="#1f2530" stroke-width="1.4"/><circle cx="228.5" cy="47.5" r="3.9" fill="#1f2530"/><circle cx="251.5" cy="47.5" r="3.9" fill="#1f2530"/><circle cx="240" cy="59" r="3.9" fill="#1f2530"/><circle cx="228.5" cy="70.5" r="3.9" fill="#1f2530"/><circle cx="251.5" cy="70.5" r="3.9" fill="#1f2530"/><rect x="269" y="38" width="42" height="42" rx="8" fill="#bcd9ef" stroke="#1d5fa8" stroke-width="2.4"/><circle cx="278.5" cy="47.5" r="3.9" fill="#1f2530"/><circle cx="301.5" cy="47.5" r="3.9" fill="#1f2530"/><circle cx="278.5" cy="59" r="3.9" fill="#1f2530"/><circle cx="301.5" cy="59" r="3.9" fill="#1f2530"/><circle cx="278.5" cy="70.5" r="3.9" fill="#1f2530"/><circle cx="301.5" cy="70.5" r="3.9" fill="#1f2530"/><line x1="290" y1="82" x2="290" y2="106" stroke="#1d5fa8" stroke-width="1.6"/><line x1="90" y1="106" x2="290" y2="106" stroke="#1d5fa8" stroke-width="1.6"/><text x="190" y="127" font-size="18.5" text-anchor="middle" fill="#1d5fa8">Gynnsamma utfall: jämnt tal</text></svg>
:::

Sannolikheten för en händelse skrivs $P(\text{händelse})$ ($P$ från
engelskans *probability*, som betyder "sannolikhet").

Om alla utfall är lika sannolika har vi en **likformig
sannolikhetsfördelning**. Då kan sannolikheten för en händelse beräknas
med **den klassiska sannolikhetsdefinitionen**.

::: formel "Den klassiska sannolikhetsdefinitionen"
Vid likformig sannolikhetsfördelning är sannolikheten för en händelse

$$
P(\text{händelse}) = \frac{\text{antalet gynnsamma utfall}}{\text{antalet möjliga utfall}}
$$
:::

Vid ett kast med en tärning har händelsen "jämnt tal" tre gynnsamma
utfall (2, 4 och 6) av sex möjliga:

$$
P(\text{jämnt tal}) = \frac{3}{6} = \frac{1}{2} = 0{,}5 = 50\ \%
$$

Vid slantsingling är utfallen krona och klave lika sannolika. Vid
straffläggning i fotboll är sannolikheten för mål inte lika stor som
sannolikheten för miss. Formeln ovan gäller alltså för slantsingling, men
inte för straffläggning.

I decimalform är en sannolikhet alltid ett tal från 0 till 1:

- Sannolikheten 0 betyder att händelsen är omöjlig. Sannolikheten att slå
  en sjua med en vanlig tärning är 0.
- Sannolikheten 1 betyder att händelsen säkert inträffar. Sannolikheten
  att dra en vit strumpa ur en låda med enbart vita strumpor är 1.

::: exempel "Exempel 1 — Tre klassiska sannolikheter (Grund)"
hjälpmedel: räknare
**Vad är sannolikheten att<br>a) få klave vid slantsingling?<br>b) slå minst 5 med en vanlig tärning?<br>c) dra ett klätt hjärter (knekt, dam eller kung) ur en kortlek med 52 kort?**

::: handskrift
typ: klassisksannolikhet
:::

::: textlosning
**a)** Ett utfall är gynnsamt (klave) och två utfall är möjliga (krona
och klave):

$$
P(\text{klave}) = \frac{\text{antalet gynnsamma utfall}}{\text{antalet möjliga utfall}} = \frac{1}{2} = 0{,}5 = 50\ \%
$$

**Svar:** 50 %

**b)** "Minst 5" betyder 5 eller mer. Två utfall är gynnsamma (femma och
sexa) och sex utfall är möjliga (1, 2, 3, 4, 5 och 6):

$$
P(\text{minst 5}) = \frac{2}{6} = \frac{1}{3} \approx 0{,}33 = 33\ \%
$$

**Svar:** $\dfrac{1}{3} \approx 33\ \%$

**c)** Tre utfall är gynnsamma (hjärter knekt, hjärter dam och hjärter
kung) och 52 utfall är möjliga (alla kort i kortleken):

$$
P(\text{klätt hjärter}) = \frac{3}{52} \approx 0{,}058 = 5{,}8\ \%
$$

**Svar:** $\dfrac{3}{52} \approx 5{,}8\ \%$
:::
:::

## Sannolikheter med två föremål

En uppgift med två föremål, till exempel *två* tärningar eller *två* mynt,
är oftast enklast att lösa genom att rita upp hela *utfallsrummet*, alltså
alla möjliga kombinationer.

::: exempel "Exempel 2 — Två tärningar (Mellan)"
hjälpmedel: utan
**Du kastar två tärningar. Vad är sannolikheten att få<br>a) minst
summan 10?&emsp;&emsp;b) en summa större än 10?**

::: handskrift
typ: tvatarningar
:::

::: textlosning
Vi ritar upp utfallsrummet. Varje ruta är ett möjligt utfall, och talet i
rutan är summan av tärningarna. De gynnsamma utfallen i a) är markerade
(de som ger summan 10, 11 eller 12):

::: figur
<svg viewBox="34 8 187 226" width="254" height="307" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="Utfallsrummet för summan av två tärningar: en tabell med tärning 1 längs underkanten och tärning 2 längs vänsterkanten, där varje ruta visar summan av de två tärningarna. De sex rutorna med summa 10, 11 eller 12 i övre högra hörnet är skuggade."><rect x="36" y="30" width="26" height="156" fill="rgba(31,37,48,0.055)"/><rect x="62" y="186" width="156" height="26" fill="rgba(31,37,48,0.055)"/><rect x="140" y="30" width="26" height="26" fill="#cfe3f2"/><rect x="166" y="56" width="26" height="26" fill="#cfe3f2"/><rect x="166" y="30" width="26" height="26" fill="#cfe3f2"/><rect x="192" y="82" width="26" height="26" fill="#cfe3f2"/><rect x="192" y="56" width="26" height="26" fill="#cfe3f2"/><rect x="192" y="30" width="26" height="26" fill="#cfe3f2"/><line x1="62" y1="30" x2="62" y2="212" stroke="rgba(31,37,48,0.22)" stroke-width="1"/><line x1="36" y1="30" x2="218" y2="30" stroke="rgba(31,37,48,0.22)" stroke-width="1"/><line x1="88" y1="30" x2="88" y2="212" stroke="rgba(31,37,48,0.22)" stroke-width="1"/><line x1="36" y1="56" x2="218" y2="56" stroke="rgba(31,37,48,0.22)" stroke-width="1"/><line x1="114" y1="30" x2="114" y2="212" stroke="rgba(31,37,48,0.22)" stroke-width="1"/><line x1="36" y1="82" x2="218" y2="82" stroke="rgba(31,37,48,0.22)" stroke-width="1"/><line x1="140" y1="30" x2="140" y2="212" stroke="rgba(31,37,48,0.22)" stroke-width="1"/><line x1="36" y1="108" x2="218" y2="108" stroke="rgba(31,37,48,0.22)" stroke-width="1"/><line x1="166" y1="30" x2="166" y2="212" stroke="rgba(31,37,48,0.22)" stroke-width="1"/><line x1="36" y1="134" x2="218" y2="134" stroke="rgba(31,37,48,0.22)" stroke-width="1"/><line x1="192" y1="30" x2="192" y2="212" stroke="rgba(31,37,48,0.22)" stroke-width="1"/><line x1="36" y1="160" x2="218" y2="160" stroke="rgba(31,37,48,0.22)" stroke-width="1"/><line x1="218" y1="30" x2="218" y2="212" stroke="rgba(31,37,48,0.22)" stroke-width="1"/><line x1="36" y1="186" x2="218" y2="186" stroke="rgba(31,37,48,0.22)" stroke-width="1"/><line x1="36" y1="30" x2="36" y2="186" stroke="rgba(31,37,48,0.22)" stroke-width="1"/><line x1="36" y1="186" x2="62" y2="186" stroke="rgba(31,37,48,0.22)" stroke-width="1"/><line x1="62" y1="212" x2="218" y2="212" stroke="rgba(31,37,48,0.22)" stroke-width="1"/><rect x="62" y="30" width="156" height="156" fill="none" stroke="#1f2530" stroke-width="1.4"/><text x="75" y="178" font-size="14" text-anchor="middle" fill="#1f2530">2</text><text x="75" y="152" font-size="14" text-anchor="middle" fill="#1f2530">3</text><text x="75" y="126" font-size="14" text-anchor="middle" fill="#1f2530">4</text><text x="75" y="100" font-size="14" text-anchor="middle" fill="#1f2530">5</text><text x="75" y="74" font-size="14" text-anchor="middle" fill="#1f2530">6</text><text x="75" y="48" font-size="14" text-anchor="middle" fill="#1f2530">7</text><text x="101" y="178" font-size="14" text-anchor="middle" fill="#1f2530">3</text><text x="101" y="152" font-size="14" text-anchor="middle" fill="#1f2530">4</text><text x="101" y="126" font-size="14" text-anchor="middle" fill="#1f2530">5</text><text x="101" y="100" font-size="14" text-anchor="middle" fill="#1f2530">6</text><text x="101" y="74" font-size="14" text-anchor="middle" fill="#1f2530">7</text><text x="101" y="48" font-size="14" text-anchor="middle" fill="#1f2530">8</text><text x="127" y="178" font-size="14" text-anchor="middle" fill="#1f2530">4</text><text x="127" y="152" font-size="14" text-anchor="middle" fill="#1f2530">5</text><text x="127" y="126" font-size="14" text-anchor="middle" fill="#1f2530">6</text><text x="127" y="100" font-size="14" text-anchor="middle" fill="#1f2530">7</text><text x="127" y="74" font-size="14" text-anchor="middle" fill="#1f2530">8</text><text x="127" y="48" font-size="14" text-anchor="middle" fill="#1f2530">9</text><text x="153" y="178" font-size="14" text-anchor="middle" fill="#1f2530">5</text><text x="153" y="152" font-size="14" text-anchor="middle" fill="#1f2530">6</text><text x="153" y="126" font-size="14" text-anchor="middle" fill="#1f2530">7</text><text x="153" y="100" font-size="14" text-anchor="middle" fill="#1f2530">8</text><text x="153" y="74" font-size="14" text-anchor="middle" fill="#1f2530">9</text><text x="153" y="48" font-size="14" text-anchor="middle" fill="#1f2530">10</text><text x="179" y="178" font-size="14" text-anchor="middle" fill="#1f2530">6</text><text x="179" y="152" font-size="14" text-anchor="middle" fill="#1f2530">7</text><text x="179" y="126" font-size="14" text-anchor="middle" fill="#1f2530">8</text><text x="179" y="100" font-size="14" text-anchor="middle" fill="#1f2530">9</text><text x="179" y="74" font-size="14" text-anchor="middle" fill="#1f2530">10</text><text x="179" y="48" font-size="14" text-anchor="middle" fill="#1f2530">11</text><text x="205" y="178" font-size="14" text-anchor="middle" fill="#1f2530">7</text><text x="205" y="152" font-size="14" text-anchor="middle" fill="#1f2530">8</text><text x="205" y="126" font-size="14" text-anchor="middle" fill="#1f2530">9</text><text x="205" y="100" font-size="14" text-anchor="middle" fill="#1f2530">10</text><text x="205" y="74" font-size="14" text-anchor="middle" fill="#1f2530">11</text><text x="205" y="48" font-size="14" text-anchor="middle" fill="#1f2530">12</text><text x="49" y="178" font-size="13" font-weight="600" text-anchor="middle" fill="#1f2530">1</text><text x="49" y="152" font-size="13" font-weight="600" text-anchor="middle" fill="#1f2530">2</text><text x="49" y="126" font-size="13" font-weight="600" text-anchor="middle" fill="#1f2530">3</text><text x="49" y="100" font-size="13" font-weight="600" text-anchor="middle" fill="#1f2530">4</text><text x="49" y="74" font-size="13" font-weight="600" text-anchor="middle" fill="#1f2530">5</text><text x="49" y="48" font-size="13" font-weight="600" text-anchor="middle" fill="#1f2530">6</text><text x="75" y="204" font-size="13" font-weight="600" text-anchor="middle" fill="#1f2530">1</text><text x="101" y="204" font-size="13" font-weight="600" text-anchor="middle" fill="#1f2530">2</text><text x="127" y="204" font-size="13" font-weight="600" text-anchor="middle" fill="#1f2530">3</text><text x="153" y="204" font-size="13" font-weight="600" text-anchor="middle" fill="#1f2530">4</text><text x="179" y="204" font-size="13" font-weight="600" text-anchor="middle" fill="#1f2530">5</text><text x="205" y="204" font-size="13" font-weight="600" text-anchor="middle" fill="#1f2530">6</text><text x="36" y="20" font-size="14" text-anchor="start" fill="#1f2530">tärning 2</text><text x="140" y="230" font-size="14" text-anchor="middle" fill="#1f2530">tärning 1</text></svg>
:::

**a)** Sex utfall är gynnsamma och $6 \cdot 6 = 36$ utfall är möjliga:

$$
P(\text{minst 10}) = \frac{6}{36} = \frac{1}{6} \approx 0{,}17 = 17\ \%
$$

**Svar:** $\dfrac{1}{6} \approx 17\ \%$

**b)** "Större än 10" betyder summan 11 eller 12. Nu räknas alltså *inte*
summan 10 med. I utfallsrummet ovan ger tre utfall summan 11 eller 12:

$$
P(\text{större än 10}) = \frac{3}{36} = \frac{1}{12} \approx 0{,}083 = 8{,}3\ \%
$$

**Svar:** $\dfrac{1}{12} \approx 8{,}3\ \%$
:::
:::

::: sammanfattning "Sammanfattning"

::: sampunkt "Grundbegrepp"
- **Utfall**: resultatet av ett slumpförsök.
- **Utfallsrum**: alla möjliga utfall.
- **Gynnsamma utfall**: de utfall som stämmer in på händelsen.
- Sannolikheten skrivs $P(\text{händelse})$, efter engelskans
  *probability*.
:::

::: sampunkt "Den klassiska sannolikhetsdefinitionen"
$$
P(\text{händelse}) = \frac{\text{antalet gynnsamma utfall}}{\text{antalet möjliga utfall}}
$$

- Gäller **bara** vid **likformig sannolikhetsfördelning**, alltså när
  alla utfall är lika sannolika.
- Gäller för slantsingling, men **inte** för straffläggning.
:::

::: sampunkt "Skalan"
- Anges i decimal-, procent- eller bråkform, alltid mellan 0 och 1.
- $P = 0$ betyder att händelsen är **omöjlig**.
- $P = 1$ betyder att händelsen **säkert** inträffar.
:::

::: sampunkt "Två föremål"
- Vid två tärningar eller två mynt: **rita upp hela utfallsrummet**.
- Två tärningar ger $6 \cdot 6 = 36$ utfall. Räkna sedan de gynnsamma.
- Tänk på skillnaden mellan "minst 10" och "större än 10".
:::
:::
