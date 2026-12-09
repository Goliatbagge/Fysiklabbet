---
id: ma1a-8.1
title: Sannolikhet och utfallsrum
course: Matematik nivå 1a
chapter: Sannolikhet och statistik
chapterNumber: 8
section: '8.1'
---

# Sannolikhet och utfallsrum

Hur troligt är det att bussen är sen, att ett frö gror eller att en vara
kommer tillbaka? Sannolikhet är ett tal som säger hur troligt något är.
Det används för att planera: hur många frön ska man så, hur många
plattor ska man beställa extra?

## Utfall och utfallsrum

När man slår en tärning kallas resultatet ett **utfall**. Alla möjliga
utfall tillsammans är **utfallsrummet**. För en tärning är utfallsrummet
1, 2, 3, 4, 5 och 6. De utfall som stämmer med det man frågar efter kallas
**gynnsamma utfall**.

Är alla utfall lika troliga räknar man ut sannolikheten så här:

::: formel "Sannolikhet"
$$ P(\text{händelse}) = \frac{\text{antalet gynnsamma utfall}}{\text{antalet möjliga utfall}} $$

$P$ kommer från engelskans *probability*, som betyder sannolikhet.
:::

Sannolikheten är alltid ett tal mellan 0 och 1. Den kan skrivas i
bråkform, decimalform eller procentform: $\dfrac{1}{4} = 0{,}25 = 25\ \%$.

- $P = 0$ betyder att händelsen är omöjlig.
- $P = 1$ betyder att händelsen är säker.

::: exempel "Exempel 1 — Tärning och godispåse"
hjälpmedel: utan
**a) Du slår en vanlig tärning. Hur stor är sannolikheten att du får minst 5?<br>b) En påse innehåller 5 röda, 3 gröna och 2 gula karameller. Du tar en utan att titta. Hur stor är sannolikheten att den är röd?**

::: handskrift
typ: ma1a-tarning
:::

::: textlosning
**a)** Gynnsamma utfall är 5 och 6, alltså 2 stycken. Möjliga utfall är 6:

$$ P(\text{minst 5}) = \dfrac{2}{6} = \dfrac{1}{3} \approx 0{,}33 $$

**Svar:** $\dfrac{1}{3}$, cirka 33 %

**b)** Det finns 5 röda av $5 + 3 + 2 = 10$ karameller:

$$ P(\text{röd}) = \dfrac{5}{10} = 0{,}5 = 50\ \% $$

**Svar:** 0,5, alltså 50 %
:::
:::

## Sannolikhet ur erfarenhet

Ofta är utfallen inte lika troliga. Hur ofta bussen är sen eller hur
många frön som gror kan man inte räkna ut i förväg. Då uppskattar man
sannolikheten med hur ofta det har hänt tidigare:

::: formel "Sannolikhet ur erfarenhet"
$$ P(\text{händelse}) \approx \frac{\text{antalet gånger det hände}}{\text{antalet försök}} $$

Av ett stort antal nya försök kan man räkna med ungefär
$P \cdot \text{antalet försök}$ gånger.
:::

Ju fler försök uppskattningen bygger på, desto säkrare är den.

::: exempel "Exempel 2 — Hur ofta händer det?"
hjälpmedel: räknare
::: variant standard
**Under 200 resor till jobbet var bussen försenad 30 gånger.<br>a) Uppskatta sannolikheten att bussen är försenad en viss dag.<br>b) Hur många av nästa månads 20 resor kan man räkna med blir försenade?**

::: handskrift
typ: ma1a-relfrek
variant: standard
:::

::: textlosning
**a)** Sannolikheten uppskattas med hur stor andel av gångerna det hände:

$$ P(\text{försenad}) = \dfrac{30}{200} = 0{,}15 = 15\ \% $$

**Svar:** 0,15, alltså 15 %

**b)** Det väntade antalet är sannolikheten gånger antalet:

$$ 0{,}15 \cdot 20 = 3 $$

**Svar:** Cirka 3 resor
:::
:::

::: variant barn
**En förskola planerade 120 utedagar med utflykt. 18 av dem fick ställas in på grund av ösregn.<br>a) Uppskatta sannolikheten att en planerad utflykt ställs in.<br>b) Nästa termin planeras 40 utflykter. Hur många kan man räkna med får ställas in?**

::: handskrift
typ: ma1a-relfrek
variant: barn
:::

::: textlosning
**a)** Sannolikheten uppskattas med hur stor andel av gångerna det hände:

$$ P(\text{inställd}) = \dfrac{18}{120} = 0{,}15 = 15\ \% $$

**Svar:** 0,15, alltså 15 %

**b)** Det väntade antalet är sannolikheten gånger antalet:

$$ 0{,}15 \cdot 40 = 6 $$

**Svar:** Cirka 6 utflykter
:::
:::

::: variant bygg
**Vid förra jobbet var 24 av 800 kakelplattor trasiga eller felbrända.<br>a) Uppskatta sannolikheten att en platta är trasig.<br>b) Nästa jobb kräver 1 200 plattor. Hur många trasiga kan man räkna med?**

::: handskrift
typ: ma1a-relfrek
variant: bygg
:::

::: textlosning
**a)** Sannolikheten uppskattas med hur stor andel av gångerna det hände:

$$ P(\text{trasig}) = \dfrac{24}{800} = 0{,}03 = 3\ \% $$

**Svar:** 0,03, alltså 3 %

**b)** Det väntade antalet är sannolikheten gånger antalet:

$$ 0{,}03 \cdot 1\,200 = 36 $$

**Svar:** Cirka 36 plattor
:::
:::

::: variant el
**Av 400 LED-drivdon från en leverantör gick 8 sönder under garantitiden.<br>a) Uppskatta sannolikheten att ett drivdon går sönder under garantitiden.<br>b) En ny fastighet får 250 drivdon. Hur många kan man räkna med går sönder under garantitiden?**

::: handskrift
typ: ma1a-relfrek
variant: el
:::

::: textlosning
**a)** Sannolikheten uppskattas med hur stor andel av gångerna det hände:

$$ P(\text{sönder}) = \dfrac{8}{400} = 0{,}02 = 2\ \% $$

**Svar:** 0,02, alltså 2 %

**b)** Det väntade antalet är sannolikheten gånger antalet:

$$ 0{,}02 \cdot 250 = 5 $$

**Svar:** Cirka 5 drivdon
:::
:::

::: variant fordon
**Av 300 bilar som verkstaden förberett för besiktning fick 60 ändå en anmärkning.<br>a) Uppskatta sannolikheten att en förberedd bil får en anmärkning.<br>b) Nästa månad förbereds 45 bilar. Hur många kan man räkna med får en anmärkning?**

::: handskrift
typ: ma1a-relfrek
variant: fordon
:::

::: textlosning
**a)** Sannolikheten uppskattas med hur stor andel av gångerna det hände:

$$ P(\text{anmärkning}) = \dfrac{60}{300} = 0{,}2 = 20\ \% $$

**Svar:** 0,2, alltså 20 %

**b)** Det väntade antalet är sannolikheten gånger antalet:

$$ 0{,}2 \cdot 45 = 9 $$

**Svar:** Cirka 9 bilar
:::
:::

::: variant frisor
**Av 400 bokade tider förra månaden uteblev kunden 20 gånger.<br>a) Uppskatta sannolikheten att en kund uteblir.<br>b) Nästa vecka finns 60 bokningar. Hur många kan man räkna med att kunden uteblir?**

::: handskrift
typ: ma1a-relfrek
variant: frisor
:::

::: textlosning
**a)** Sannolikheten uppskattas med hur stor andel av gångerna det hände:

$$ P(\text{uteblir}) = \dfrac{20}{400} = 0{,}05 = 5\ \% $$

**Svar:** 0,05, alltså 5 %

**b)** Det väntade antalet är sannolikheten gånger antalet:

$$ 0{,}05 \cdot 60 = 3 $$

**Svar:** Cirka 3 bokningar
:::
:::

::: variant handel
**Av 600 sålda par skor lämnades 48 tillbaka.<br>a) Uppskatta sannolikheten att ett sålt par lämnas tillbaka.<br>b) Butiken räknar med att sälja 250 par i nästa kampanj. Hur många returer kan man räkna med?**

::: handskrift
typ: ma1a-relfrek
variant: handel
:::

::: textlosning
**a)** Sannolikheten uppskattas med hur stor andel av gångerna det hände:

$$ P(\text{retur}) = \dfrac{48}{600} = 0{,}08 = 8\ \% $$

**Svar:** 0,08, alltså 8 %

**b)** Det väntade antalet är sannolikheten gånger antalet:

$$ 0{,}08 \cdot 250 = 20 $$

**Svar:** Cirka 20 par
:::
:::

::: variant hotell
**Av 500 bokningar kom gästen inte 40 gånger och avbokade inte heller.<br>a) Uppskatta sannolikheten att en gäst uteblir.<br>b) En helg finns 150 bokningar. Hur många gäster kan man räkna med uteblir?**

::: handskrift
typ: ma1a-relfrek
variant: hotell
:::

::: textlosning
**a)** Sannolikheten uppskattas med hur stor andel av gångerna det hände:

$$ P(\text{uteblir}) = \dfrac{40}{500} = 0{,}08 = 8\ \% $$

**Svar:** 0,08, alltså 8 %

**b)** Det väntade antalet är sannolikheten gånger antalet:

$$ 0{,}08 \cdot 150 = 12 $$

**Svar:** Cirka 12 gäster
:::
:::

::: variant industri
**Vid en kontroll var 36 av 1 200 svarvade detaljer felaktiga.<br>a) Uppskatta sannolikheten att en detalj är felaktig.<br>b) Nästa order är 5 000 detaljer. Hur många felaktiga kan man räkna med?**

::: handskrift
typ: ma1a-relfrek
variant: industri
:::

::: textlosning
**a)** Sannolikheten uppskattas med hur stor andel av gångerna det hände:

$$ P(\text{fel}) = \dfrac{36}{1\,200} = 0{,}03 = 3\ \% $$

**Svar:** 0,03, alltså 3 %

**b)** Det väntade antalet är sannolikheten gånger antalet:

$$ 0{,}03 \cdot 5\,000 = 150 $$

**Svar:** Cirka 150 detaljer
:::
:::

::: variant natur
**Vid ett groningsprov grodde 340 av 400 frön.<br>a) Uppskatta sannolikheten att ett frö gror.<br>b) Hur många plantor kan man räkna med om man sår 2 000 frön?**

::: handskrift
typ: ma1a-relfrek
variant: natur
:::

::: textlosning
**a)** Sannolikheten uppskattas med hur stor andel av gångerna det hände:

$$ P(\text{gror}) = \dfrac{340}{400} = 0{,}85 = 85\ \% $$

**Svar:** 0,85, alltså 85 %

**b)** Det väntade antalet är sannolikheten gånger antalet:

$$ 0{,}85 \cdot 2\,000 = 1\,700 $$

**Svar:** Cirka 1 700 plantor
:::
:::

::: variant restaurang
**Av 250 bordsbokningar uteblev gästerna 15 gånger.<br>a) Uppskatta sannolikheten att gästerna uteblir från en bokning.<br>b) En lördag finns 50 bokningar. Hur många kan man räkna med uteblir?**

::: handskrift
typ: ma1a-relfrek
variant: restaurang
:::

::: textlosning
**a)** Sannolikheten uppskattas med hur stor andel av gångerna det hände:

$$ P(\text{uteblir}) = \dfrac{15}{250} = 0{,}06 = 6\ \% $$

**Svar:** 0,06, alltså 6 %

**b)** Det väntade antalet är sannolikheten gånger antalet:

$$ 0{,}06 \cdot 50 = 3 $$

**Svar:** Cirka 3 bokningar
:::
:::

::: variant vvs
**Vid provtryckning läckte 6 av 200 pressade kopplingar.<br>a) Uppskatta sannolikheten att en koppling läcker.<br>b) Nästa jobb har 300 kopplingar. Hur många kan man räkna med läcker vid provtryckningen?**

::: handskrift
typ: ma1a-relfrek
variant: vvs
:::

::: textlosning
**a)** Sannolikheten uppskattas med hur stor andel av gångerna det hände:

$$ P(\text{läcker}) = \dfrac{6}{200} = 0{,}03 = 3\ \% $$

**Svar:** 0,03, alltså 3 %

**b)** Det väntade antalet är sannolikheten gånger antalet:

$$ 0{,}03 \cdot 300 = 9 $$

**Svar:** Cirka 9 kopplingar
:::
:::

::: variant vard
**I en studie blev 45 av 300 patienter illamående av ett läkemedel.<br>a) Uppskatta sannolikheten att en patient blir illamående.<br>b) På en avdelning får 40 patienter läkemedlet. Hur många kan man räkna med blir illamående?**

::: handskrift
typ: ma1a-relfrek
variant: vard
:::

::: textlosning
**a)** Sannolikheten uppskattas med hur stor andel av gångerna det hände:

$$ P(\text{illamående}) = \dfrac{45}{300} = 0{,}15 = 15\ \% $$

**Svar:** 0,15, alltså 15 %

**b)** Det väntade antalet är sannolikheten gånger antalet:

$$ 0{,}15 \cdot 40 = 6 $$

**Svar:** Cirka 6 patienter
:::
:::
:::

## Två tärningar

Slår man två tärningar finns det $6 \cdot 6 = 36$ möjliga utfall. Det
enklaste är att rita upp hela utfallsrummet i en tabell och räkna rutorna.

::: exempel "Exempel 3 — Summan av två tärningar"
hjälpmedel: utan
**Du slår två tärningar. Tabellen visar summan för alla 36 utfall. Hur stor är sannolikheten att summan blir<br>a)&nbsp;7&emsp;&emsp;b)&nbsp;4**

::: figur
<svg viewBox="-3 -14.4 216 254.2" width="316" height="372" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, sans-serif" role="img" aria-label="Utfallsrummet för två tärningar: en tabell med tärning 1 längs underkanten och tärning 2 längs vänsterkanten. Varje ruta visar summan av de två tärningarna, från 2 i nedre vänstra hörnet till 12 i övre högra.">
<rect x="0" y="6" width="30" height="180" fill="rgba(31,37,48,0.055)"/>
<rect x="30" y="186" width="180" height="30" fill="rgba(31,37,48,0.055)"/>
<line x1="30" y1="6" x2="30" y2="216" stroke="rgba(31,37,48,0.22)" stroke-width="1"/>
<line x1="0" y1="6" x2="210" y2="6" stroke="rgba(31,37,48,0.22)" stroke-width="1"/>
<line x1="60" y1="6" x2="60" y2="216" stroke="rgba(31,37,48,0.22)" stroke-width="1"/>
<line x1="0" y1="36" x2="210" y2="36" stroke="rgba(31,37,48,0.22)" stroke-width="1"/>
<line x1="90" y1="6" x2="90" y2="216" stroke="rgba(31,37,48,0.22)" stroke-width="1"/>
<line x1="0" y1="66" x2="210" y2="66" stroke="rgba(31,37,48,0.22)" stroke-width="1"/>
<line x1="120" y1="6" x2="120" y2="216" stroke="rgba(31,37,48,0.22)" stroke-width="1"/>
<line x1="0" y1="96" x2="210" y2="96" stroke="rgba(31,37,48,0.22)" stroke-width="1"/>
<line x1="150" y1="6" x2="150" y2="216" stroke="rgba(31,37,48,0.22)" stroke-width="1"/>
<line x1="0" y1="126" x2="210" y2="126" stroke="rgba(31,37,48,0.22)" stroke-width="1"/>
<line x1="180" y1="6" x2="180" y2="216" stroke="rgba(31,37,48,0.22)" stroke-width="1"/>
<line x1="0" y1="156" x2="210" y2="156" stroke="rgba(31,37,48,0.22)" stroke-width="1"/>
<line x1="210" y1="6" x2="210" y2="216" stroke="rgba(31,37,48,0.22)" stroke-width="1"/>
<line x1="0" y1="186" x2="210" y2="186" stroke="rgba(31,37,48,0.22)" stroke-width="1"/>
<line x1="0" y1="6" x2="0" y2="186" stroke="rgba(31,37,48,0.22)" stroke-width="1"/>
<line x1="30" y1="216" x2="210" y2="216" stroke="rgba(31,37,48,0.22)" stroke-width="1"/>
<rect x="30" y="6" width="180" height="180" fill="none" stroke="#1f2530" stroke-width="1.4"/>
<text x="45" y="176" font-size="14" text-anchor="middle" fill="#1d2733">2</text>
<text x="45" y="146" font-size="14" text-anchor="middle" fill="#1d2733">3</text>
<text x="45" y="116" font-size="14" text-anchor="middle" fill="#1d2733">4</text>
<text x="45" y="86" font-size="14" text-anchor="middle" fill="#1d2733">5</text>
<text x="45" y="56" font-size="14" text-anchor="middle" fill="#1d2733">6</text>
<text x="45" y="26" font-size="14" text-anchor="middle" fill="#1d2733">7</text>
<text x="75" y="176" font-size="14" text-anchor="middle" fill="#1d2733">3</text>
<text x="75" y="146" font-size="14" text-anchor="middle" fill="#1d2733">4</text>
<text x="75" y="116" font-size="14" text-anchor="middle" fill="#1d2733">5</text>
<text x="75" y="86" font-size="14" text-anchor="middle" fill="#1d2733">6</text>
<text x="75" y="56" font-size="14" text-anchor="middle" fill="#1d2733">7</text>
<text x="75" y="26" font-size="14" text-anchor="middle" fill="#1d2733">8</text>
<text x="105" y="176" font-size="14" text-anchor="middle" fill="#1d2733">4</text>
<text x="105" y="146" font-size="14" text-anchor="middle" fill="#1d2733">5</text>
<text x="105" y="116" font-size="14" text-anchor="middle" fill="#1d2733">6</text>
<text x="105" y="86" font-size="14" text-anchor="middle" fill="#1d2733">7</text>
<text x="105" y="56" font-size="14" text-anchor="middle" fill="#1d2733">8</text>
<text x="105" y="26" font-size="14" text-anchor="middle" fill="#1d2733">9</text>
<text x="135" y="176" font-size="14" text-anchor="middle" fill="#1d2733">5</text>
<text x="135" y="146" font-size="14" text-anchor="middle" fill="#1d2733">6</text>
<text x="135" y="116" font-size="14" text-anchor="middle" fill="#1d2733">7</text>
<text x="135" y="86" font-size="14" text-anchor="middle" fill="#1d2733">8</text>
<text x="135" y="56" font-size="14" text-anchor="middle" fill="#1d2733">9</text>
<text x="135" y="26" font-size="14" text-anchor="middle" fill="#1d2733">10</text>
<text x="165" y="176" font-size="14" text-anchor="middle" fill="#1d2733">6</text>
<text x="165" y="146" font-size="14" text-anchor="middle" fill="#1d2733">7</text>
<text x="165" y="116" font-size="14" text-anchor="middle" fill="#1d2733">8</text>
<text x="165" y="86" font-size="14" text-anchor="middle" fill="#1d2733">9</text>
<text x="165" y="56" font-size="14" text-anchor="middle" fill="#1d2733">10</text>
<text x="165" y="26" font-size="14" text-anchor="middle" fill="#1d2733">11</text>
<text x="195" y="176" font-size="14" text-anchor="middle" fill="#1d2733">7</text>
<text x="195" y="146" font-size="14" text-anchor="middle" fill="#1d2733">8</text>
<text x="195" y="116" font-size="14" text-anchor="middle" fill="#1d2733">9</text>
<text x="195" y="86" font-size="14" text-anchor="middle" fill="#1d2733">10</text>
<text x="195" y="56" font-size="14" text-anchor="middle" fill="#1d2733">11</text>
<text x="195" y="26" font-size="14" text-anchor="middle" fill="#1d2733">12</text>
<text x="15" y="176" font-size="13" text-anchor="middle" fill="#1d2733">1</text>
<text x="45" y="206" font-size="13" text-anchor="middle" fill="#1d2733">1</text>
<text x="15" y="146" font-size="13" text-anchor="middle" fill="#1d2733">2</text>
<text x="75" y="206" font-size="13" text-anchor="middle" fill="#1d2733">2</text>
<text x="15" y="116" font-size="13" text-anchor="middle" fill="#1d2733">3</text>
<text x="105" y="206" font-size="13" text-anchor="middle" fill="#1d2733">3</text>
<text x="15" y="86" font-size="13" text-anchor="middle" fill="#1d2733">4</text>
<text x="135" y="206" font-size="13" text-anchor="middle" fill="#1d2733">4</text>
<text x="15" y="56" font-size="13" text-anchor="middle" fill="#1d2733">5</text>
<text x="165" y="206" font-size="13" text-anchor="middle" fill="#1d2733">5</text>
<text x="15" y="26" font-size="13" text-anchor="middle" fill="#1d2733">6</text>
<text x="195" y="206" font-size="13" text-anchor="middle" fill="#1d2733">6</text>
<text x="0" y="-2" font-size="13" text-anchor="start" fill="#1d2733">tärning 2</text>
<text x="120" y="234" font-size="13" text-anchor="middle" fill="#1d2733">tärning 1</text>
</svg>
:::

::: handskrift
typ: ma1a-tvatarn
:::

::: textlosning
**a)** Summan 7 står i 6 rutor, på diagonalen från övre vänstra hörnet:

::: figur
<svg viewBox="-3 -14.4 216 254.2" width="316" height="372" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, sans-serif" role="img" aria-label="Utfallsrummet för två tärningar med summan i varje ruta. De sex rutorna med summan 7 ligger på en diagonal från övre vänstra till nedre högra hörnet och är skuggade.">
<rect x="0" y="6" width="30" height="180" fill="rgba(31,37,48,0.055)"/>
<rect x="30" y="186" width="180" height="30" fill="rgba(31,37,48,0.055)"/>
<rect x="30" y="6" width="30" height="30" fill="#cfe3f2"/>
<rect x="60" y="36" width="30" height="30" fill="#cfe3f2"/>
<rect x="90" y="66" width="30" height="30" fill="#cfe3f2"/>
<rect x="120" y="96" width="30" height="30" fill="#cfe3f2"/>
<rect x="150" y="126" width="30" height="30" fill="#cfe3f2"/>
<rect x="180" y="156" width="30" height="30" fill="#cfe3f2"/>
<line x1="30" y1="6" x2="30" y2="216" stroke="rgba(31,37,48,0.22)" stroke-width="1"/>
<line x1="0" y1="6" x2="210" y2="6" stroke="rgba(31,37,48,0.22)" stroke-width="1"/>
<line x1="60" y1="6" x2="60" y2="216" stroke="rgba(31,37,48,0.22)" stroke-width="1"/>
<line x1="0" y1="36" x2="210" y2="36" stroke="rgba(31,37,48,0.22)" stroke-width="1"/>
<line x1="90" y1="6" x2="90" y2="216" stroke="rgba(31,37,48,0.22)" stroke-width="1"/>
<line x1="0" y1="66" x2="210" y2="66" stroke="rgba(31,37,48,0.22)" stroke-width="1"/>
<line x1="120" y1="6" x2="120" y2="216" stroke="rgba(31,37,48,0.22)" stroke-width="1"/>
<line x1="0" y1="96" x2="210" y2="96" stroke="rgba(31,37,48,0.22)" stroke-width="1"/>
<line x1="150" y1="6" x2="150" y2="216" stroke="rgba(31,37,48,0.22)" stroke-width="1"/>
<line x1="0" y1="126" x2="210" y2="126" stroke="rgba(31,37,48,0.22)" stroke-width="1"/>
<line x1="180" y1="6" x2="180" y2="216" stroke="rgba(31,37,48,0.22)" stroke-width="1"/>
<line x1="0" y1="156" x2="210" y2="156" stroke="rgba(31,37,48,0.22)" stroke-width="1"/>
<line x1="210" y1="6" x2="210" y2="216" stroke="rgba(31,37,48,0.22)" stroke-width="1"/>
<line x1="0" y1="186" x2="210" y2="186" stroke="rgba(31,37,48,0.22)" stroke-width="1"/>
<line x1="0" y1="6" x2="0" y2="186" stroke="rgba(31,37,48,0.22)" stroke-width="1"/>
<line x1="30" y1="216" x2="210" y2="216" stroke="rgba(31,37,48,0.22)" stroke-width="1"/>
<rect x="30" y="6" width="180" height="180" fill="none" stroke="#1f2530" stroke-width="1.4"/>
<text x="45" y="176" font-size="14" text-anchor="middle" fill="#1d2733">2</text>
<text x="45" y="146" font-size="14" text-anchor="middle" fill="#1d2733">3</text>
<text x="45" y="116" font-size="14" text-anchor="middle" fill="#1d2733">4</text>
<text x="45" y="86" font-size="14" text-anchor="middle" fill="#1d2733">5</text>
<text x="45" y="56" font-size="14" text-anchor="middle" fill="#1d2733">6</text>
<text x="45" y="26" font-size="14" text-anchor="middle" fill="#1d2733">7</text>
<text x="75" y="176" font-size="14" text-anchor="middle" fill="#1d2733">3</text>
<text x="75" y="146" font-size="14" text-anchor="middle" fill="#1d2733">4</text>
<text x="75" y="116" font-size="14" text-anchor="middle" fill="#1d2733">5</text>
<text x="75" y="86" font-size="14" text-anchor="middle" fill="#1d2733">6</text>
<text x="75" y="56" font-size="14" text-anchor="middle" fill="#1d2733">7</text>
<text x="75" y="26" font-size="14" text-anchor="middle" fill="#1d2733">8</text>
<text x="105" y="176" font-size="14" text-anchor="middle" fill="#1d2733">4</text>
<text x="105" y="146" font-size="14" text-anchor="middle" fill="#1d2733">5</text>
<text x="105" y="116" font-size="14" text-anchor="middle" fill="#1d2733">6</text>
<text x="105" y="86" font-size="14" text-anchor="middle" fill="#1d2733">7</text>
<text x="105" y="56" font-size="14" text-anchor="middle" fill="#1d2733">8</text>
<text x="105" y="26" font-size="14" text-anchor="middle" fill="#1d2733">9</text>
<text x="135" y="176" font-size="14" text-anchor="middle" fill="#1d2733">5</text>
<text x="135" y="146" font-size="14" text-anchor="middle" fill="#1d2733">6</text>
<text x="135" y="116" font-size="14" text-anchor="middle" fill="#1d2733">7</text>
<text x="135" y="86" font-size="14" text-anchor="middle" fill="#1d2733">8</text>
<text x="135" y="56" font-size="14" text-anchor="middle" fill="#1d2733">9</text>
<text x="135" y="26" font-size="14" text-anchor="middle" fill="#1d2733">10</text>
<text x="165" y="176" font-size="14" text-anchor="middle" fill="#1d2733">6</text>
<text x="165" y="146" font-size="14" text-anchor="middle" fill="#1d2733">7</text>
<text x="165" y="116" font-size="14" text-anchor="middle" fill="#1d2733">8</text>
<text x="165" y="86" font-size="14" text-anchor="middle" fill="#1d2733">9</text>
<text x="165" y="56" font-size="14" text-anchor="middle" fill="#1d2733">10</text>
<text x="165" y="26" font-size="14" text-anchor="middle" fill="#1d2733">11</text>
<text x="195" y="176" font-size="14" text-anchor="middle" fill="#1d2733">7</text>
<text x="195" y="146" font-size="14" text-anchor="middle" fill="#1d2733">8</text>
<text x="195" y="116" font-size="14" text-anchor="middle" fill="#1d2733">9</text>
<text x="195" y="86" font-size="14" text-anchor="middle" fill="#1d2733">10</text>
<text x="195" y="56" font-size="14" text-anchor="middle" fill="#1d2733">11</text>
<text x="195" y="26" font-size="14" text-anchor="middle" fill="#1d2733">12</text>
<text x="15" y="176" font-size="13" text-anchor="middle" fill="#1d2733">1</text>
<text x="45" y="206" font-size="13" text-anchor="middle" fill="#1d2733">1</text>
<text x="15" y="146" font-size="13" text-anchor="middle" fill="#1d2733">2</text>
<text x="75" y="206" font-size="13" text-anchor="middle" fill="#1d2733">2</text>
<text x="15" y="116" font-size="13" text-anchor="middle" fill="#1d2733">3</text>
<text x="105" y="206" font-size="13" text-anchor="middle" fill="#1d2733">3</text>
<text x="15" y="86" font-size="13" text-anchor="middle" fill="#1d2733">4</text>
<text x="135" y="206" font-size="13" text-anchor="middle" fill="#1d2733">4</text>
<text x="15" y="56" font-size="13" text-anchor="middle" fill="#1d2733">5</text>
<text x="165" y="206" font-size="13" text-anchor="middle" fill="#1d2733">5</text>
<text x="15" y="26" font-size="13" text-anchor="middle" fill="#1d2733">6</text>
<text x="195" y="206" font-size="13" text-anchor="middle" fill="#1d2733">6</text>
<text x="0" y="-2" font-size="13" text-anchor="start" fill="#1d2733">tärning 2</text>
<text x="120" y="234" font-size="13" text-anchor="middle" fill="#1d2733">tärning 1</text>
</svg>
:::

$$ P(\text{summan 7}) = \dfrac{6}{36} = \dfrac{1}{6} \approx 0{,}17 $$

**Svar:** $\dfrac{1}{6}$, cirka 17 %

**b)** Summan 4 får man med 1 och 3, 2 och 2 samt 3 och 1, alltså 3 rutor:

$$ P(\text{summan 4}) = \dfrac{3}{36} = \dfrac{1}{12} \approx 0{,}083 $$

**Svar:** $\dfrac{1}{12}$, cirka 8 %
:::
:::

Summan 7 är den vanligaste. Summorna är alltså inte lika troliga, och
därför räknar man rutorna och inte summorna.

::: sammanfattning "Sammanfattning"
::: sampunkt "Begreppen"
- Utfall: ett möjligt resultat.
- Utfallsrum: alla möjliga utfall.
- Gynnsamma utfall: de som stämmer med frågan.
:::

::: sampunkt "Lika troliga utfall"
- $P = \dfrac{\text{gynnsamma}}{\text{möjliga}}$
- Tärning: 6 utfall. Två tärningar: 36 utfall.
:::

::: sampunkt "Ur erfarenhet"
- $P \approx \dfrac{\text{antalet gånger det hände}}{\text{antalet försök}}$
- Väntat antal: $P \cdot \text{antalet försök}$
:::

::: sampunkt "Skalan"
- Alltid mellan 0 och 1.
- 0 är omöjligt, 1 är säkert.
- $\dfrac{1}{4} = 0{,}25 = 25\ \%$
:::
:::
