---
id: ma1a-8.1
title: Sannolikhet och utfallsrum
course: Matematik nivå 1a
chapter: Sannolikhet och statistik
chapterNumber: 8
section: '8.1'
---

# Sannolikhet och utfallsrum

Hur troligt är det att bussen blir försenad eller att ett frö gror?
**Sannolikheten** är ett tal som säger hur troligt något är. Med hjälp av den kan
man planera, till exempel hur många frön man ska så eller hur många extra
kakelplattor man ska beställa.

## Utfall och utfallsrum

När man slår en tärning avgör slumpen vad som händer. Varje möjligt resultat kallas
ett **utfall**. Alla möjliga utfall tillsammans kallas **utfallsrummet**. För en
tärning är utfallsrummet 1, 2, 3, 4, 5 och 6.

En **händelse** är det man frågar efter, till exempel att få ett jämnt tal. De utfall
som passar in på händelsen kallas **gynnsamma utfall**. I figuren nedan är de
markerade:

::: figur
<svg viewBox="0 0 300 54" width="450" height="81" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, sans-serif" role="img" aria-label="Sex tärningssidor med 1 till 6 prickar. Sidorna med 2, 4 och 6 prickar är markerade.">
<rect x="4" y="6" width="42" height="42" rx="8" fill="#ffffff" stroke="#1f2530" stroke-width="1.4"/>
<circle cx="25" cy="27" r="3.9" fill="#1f2530"/>
<rect x="54" y="6" width="42" height="42" rx="8" fill="#fbe08a" stroke="#b45309" stroke-width="2.6"/>
<circle cx="64" cy="16" r="3.9" fill="#1f2530"/>
<circle cx="86" cy="38" r="3.9" fill="#1f2530"/>
<rect x="104" y="6" width="42" height="42" rx="8" fill="#ffffff" stroke="#1f2530" stroke-width="1.4"/>
<circle cx="114" cy="16" r="3.9" fill="#1f2530"/>
<circle cx="125" cy="27" r="3.9" fill="#1f2530"/>
<circle cx="136" cy="38" r="3.9" fill="#1f2530"/>
<rect x="154" y="6" width="42" height="42" rx="8" fill="#fbe08a" stroke="#b45309" stroke-width="2.6"/>
<circle cx="164" cy="16" r="3.9" fill="#1f2530"/>
<circle cx="186" cy="38" r="3.9" fill="#1f2530"/>
<circle cx="164" cy="38" r="3.9" fill="#1f2530"/>
<circle cx="186" cy="16" r="3.9" fill="#1f2530"/>
<rect x="204" y="6" width="42" height="42" rx="8" fill="#ffffff" stroke="#1f2530" stroke-width="1.4"/>
<circle cx="214" cy="16" r="3.9" fill="#1f2530"/>
<circle cx="236" cy="38" r="3.9" fill="#1f2530"/>
<circle cx="214" cy="38" r="3.9" fill="#1f2530"/>
<circle cx="236" cy="16" r="3.9" fill="#1f2530"/>
<circle cx="225" cy="27" r="3.9" fill="#1f2530"/>
<rect x="254" y="6" width="42" height="42" rx="8" fill="#fbe08a" stroke="#b45309" stroke-width="2.6"/>
<circle cx="264" cy="16" r="3.9" fill="#1f2530"/>
<circle cx="286" cy="38" r="3.9" fill="#1f2530"/>
<circle cx="264" cy="38" r="3.9" fill="#1f2530"/>
<circle cx="286" cy="16" r="3.9" fill="#1f2530"/>
<circle cx="264" cy="27" r="3.9" fill="#1f2530"/>
<circle cx="286" cy="27" r="3.9" fill="#1f2530"/>
</svg>

Utfallsrummet för en tärning. Tre av de sex utfallen är jämna tal.
:::

Sidorna på en tärning är lika troliga. Då kan vi räkna ut sannolikheten:

::: formel "Sannolikhet när alla utfall är lika troliga"
Dela antalet gynnsamma utfall med antalet möjliga utfall:

$$
P = \dfrac{\text{gynnsamma utfall}}{\text{möjliga utfall}}
$$

Sannolikheten att få ett jämnt tal med en tärning är

$$
P(\text{jämnt tal}) = \dfrac{3}{6} = 0{,}5 = 50\ \%
$$
:::

Bokstaven $P$ kommer från det engelska ordet *probability*, som betyder sannolikhet.
I parentesen står händelsen.

Sannolikheten är alltid ett tal från 0 till 1. Den kan skrivas som bråk, i
decimalform eller i procent, som i figuren nedan:

::: figur
<svg viewBox="0 0 300 92" width="400" height="123" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, sans-serif" role="img" aria-label="En skala från 0 till 1. Vid 0 står omöjligt, vid 0,5 varannan gång och vid 1 säkert.">
<line x1="30" y1="42" x2="270" y2="42" stroke="#1f2530" stroke-width="2"/>
<line x1="30" y1="33" x2="30" y2="51" stroke="#1f2530" stroke-width="2"/>
<line x1="90" y1="37" x2="90" y2="47" stroke="#1f2530" stroke-width="2"/>
<line x1="150" y1="33" x2="150" y2="51" stroke="#1f2530" stroke-width="2"/>
<line x1="210" y1="37" x2="210" y2="47" stroke="#1f2530" stroke-width="2"/>
<line x1="270" y1="33" x2="270" y2="51" stroke="#1f2530" stroke-width="2"/>
<text x="4" y="22" font-size="15" fill="#b45309">omöjligt</text>
<text x="150" y="22" font-size="15" text-anchor="middle" fill="#b45309">varannan gång</text>
<text x="294" y="22" font-size="15" text-anchor="end" fill="#b45309">säkert</text>
<text x="30" y="68" font-size="15" text-anchor="middle" fill="#1f2530">0</text>
<text x="150" y="68" font-size="15" text-anchor="middle" fill="#1f2530">0,5</text>
<text x="270" y="68" font-size="15" text-anchor="middle" fill="#1f2530">1</text>
<text x="30" y="86" font-size="14" text-anchor="middle" fill="#4b5563">0 %</text>
<text x="150" y="86" font-size="14" text-anchor="middle" fill="#4b5563">50 %</text>
<text x="270" y="86" font-size="14" text-anchor="middle" fill="#4b5563">100 %</text>
</svg>

Sannolikheten 0 betyder att händelsen är omöjlig. Sannolikheten 1 betyder att den är
säker.
:::

::: exempel "Exempel 1 — Tärning och godispåse (Grund)"
hjälpmedel: utan
**a) Du slår en vanlig tärning. Hur stor är sannolikheten att du får minst 5?<br>b) En påse innehåller 5 röda, 3 gröna och 2 gula karameller. Du tar en utan att titta. Hur stor är sannolikheten att den är röd?**

::: handskrift
typ: ma1a-tarning
:::

::: textlosning
**a)** Minst 5 betyder 5 eller mer. Gynnsamma utfall är 5 och 6, alltså 2 stycken.
Antalet möjliga utfall är 6:

$$
P(\text{minst 5}) = \dfrac{2}{6} = \dfrac{1}{3} \approx 0{,}33
$$

**Svar:** $\dfrac{1}{3}$, cirka 33 %

**b)** Det finns $5 + 3 + 2 = 10$ karameller, och 5 av dem är röda:

$$
P(\text{röd}) = \dfrac{5}{10} = 0{,}5 = 50\ \%
$$

**Svar:** 50 %
:::
:::

## Sannolikhet ur erfarenhet

Ett häftstift kan landa på två sätt, men de är inte lika troliga. Då går det inte att
dela gynnsamma utfall med möjliga utfall. I stället kan vi kasta häftstiftet många
gånger och räkna hur det landar, som i figuren nedan:

::: figur
<svg viewBox="0 0 300 128" width="400" height="171" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, sans-serif" role="img" aria-label="Två häftstift på ett bord. Det ena står på huvudet med spetsen rakt upp. Det andra ligger på sidan med spetsen mot bordet.">
<rect x="10" y="98" width="280" height="6" rx="2" fill="#c9a777"/>
<ellipse cx="78" cy="98" rx="30" ry="3" fill="#a88655"/>
<path d="M76 88 L78 34 L80 88 Z" fill="#7b8592" stroke="#4b5563" stroke-width="0.8"/>
<path d="M50 90 A28 7 0 0 1 106 90 A28 8 0 0 1 50 90 Z" fill="#d9a520" stroke="#7a5b10" stroke-width="1.4"/>
<path d="M58 89 A20 4 0 0 1 82 86" fill="none" stroke="#f7dd8a" stroke-width="2" stroke-linecap="round"/>
<ellipse cx="224" cy="98" rx="30" ry="2.4" fill="#a88655"/>
<g transform="translate(214 74.2) rotate(31.8)">
<path d="M2 -2 L46 0 L2 2 Z" fill="#7b8592" stroke="#4b5563" stroke-width="0.8"/>
<path d="M0 -28 A9 28 0 0 0 0 28 A4 28 0 0 0 0 -28 Z" fill="#d9a520" stroke="#7a5b10" stroke-width="1.4"/>
</g>
<text x="78" y="123" font-size="15" text-anchor="middle" fill="#1f2530">spetsen uppåt</text>
<text x="222" y="123" font-size="15" text-anchor="middle" fill="#1f2530">på sidan</text>
</svg>

Vid 100 kast hamnade spetsen uppåt 60 gånger.
:::

::: formel "Uppskatta en sannolikhet"
1. **Räkna ut andelen gånger det hände.** Spetsen hamnade uppåt 60 gånger av 100:
$$
\dfrac{60}{100} = 0{,}6 = 60\ \%
$$
   Sannolikheten är alltså cirka 60 %.
2. **Räkna ut hur många gånger man kan vänta sig.** Multiplicera sannolikheten med
   antalet nya försök. Vid 40 nya kast hamnar spetsen uppåt cirka
   $0{,}6 \cdot 40 = 24$ gånger.
:::

Det är en uppskattning. Det kan också bli 22 eller 27 gånger. Ju fler försök
uppskattningen bygger på, desto säkrare är den.

::: exempel "Exempel 2 — Hur ofta händer det? (Mellan)"
hjälpmedel: räknare
::: variant standard
**Under 200 resor till jobbet var bussen försenad 30 gånger.<br>a) Uppskatta sannolikheten att bussen är försenad.<br>b) Hur många av de nästa 20 resorna kan man räkna med blir försenade?**

::: handskrift
typ: ma1a-relfrek
variant: standard
:::

::: textlosning
**a)** Vi räknar ut andelen försenade resor:

$$
\dfrac{30}{200} = 0{,}15 = 15\ \%
$$

**Svar:** Cirka 15 %

**b)** Vi multiplicerar sannolikheten med antalet:

$$
0{,}15 \cdot 20 = 3
$$

**Svar:** Cirka 3 resor
:::
:::

::: variant barn
**En förskola planerade 120 utflykter. Av dem ställdes 18 in på grund av regn.<br>a) Uppskatta sannolikheten att en utflykt ställs in.<br>b) Hur många av nästa termins 40 utflykter kan man räkna med ställs in?**

::: handskrift
typ: ma1a-relfrek
variant: barn
:::

::: textlosning
**a)** Vi räknar ut andelen inställda utflykter:

$$
\dfrac{18}{120} = 0{,}15 = 15\ \%
$$

**Svar:** Cirka 15 %

**b)** Vi multiplicerar sannolikheten med antalet:

$$
0{,}15 \cdot 40 = 6
$$

**Svar:** Cirka 6 utflykter
:::
:::

::: variant bygg
**Vid förra jobbet gick 24 av 800 kakelplattor sönder.<br>a) Uppskatta sannolikheten att en platta går sönder.<br>b) Nästa jobb kräver 1 200 plattor. Hur många kan man räkna med går sönder?**

::: handskrift
typ: ma1a-relfrek
variant: bygg
:::

::: textlosning
**a)** Vi räknar ut andelen trasiga plattor:

$$
\dfrac{24}{800} = 0{,}03 = 3\ \%
$$

**Svar:** Cirka 3 %

**b)** Vi multiplicerar sannolikheten med antalet:

$$
0{,}03 \cdot 1\,200 = 36
$$

**Svar:** Cirka 36 plattor
:::
:::

::: variant el
**Av 400 LED-lampor i en fastighet gick 8 sönder under garantitiden.<br>a) Uppskatta sannolikheten att en lampa går sönder under garantitiden.<br>b) En ny fastighet får 250 lampor av samma sort. Hur många kan man räkna med går sönder under garantitiden?**

::: handskrift
typ: ma1a-relfrek
variant: el
:::

::: textlosning
**a)** Vi räknar ut andelen trasiga lampor:

$$
\dfrac{8}{400} = 0{,}02 = 2\ \%
$$

**Svar:** Cirka 2 %

**b)** Vi multiplicerar sannolikheten med antalet:

$$
0{,}02 \cdot 250 = 5
$$

**Svar:** Cirka 5 lampor
:::
:::

::: variant fordon
**Av 300 bilar som lämnades in för service behövde 60 nya bromsbelägg.<br>a) Uppskatta sannolikheten att en bil behöver nya bromsbelägg.<br>b) Nästa månad är 45 bilar bokade för service. Hur många kan man räkna med behöver nya bromsbelägg?**

::: handskrift
typ: ma1a-relfrek
variant: fordon
:::

::: textlosning
**a)** Vi räknar ut andelen bilar med nya belägg:

$$
\dfrac{60}{300} = 0{,}2 = 20\ \%
$$

**Svar:** Cirka 20 %

**b)** Vi multiplicerar sannolikheten med antalet:

$$
0{,}2 \cdot 45 = 9
$$

**Svar:** Cirka 9 bilar
:::
:::

::: variant frisor
**Vid 20 av 400 bokade tider kom kunden inte.<br>a) Uppskatta sannolikheten att en kund inte kommer.<br>b) Nästa vecka finns 60 bokade tider. Vid hur många av dem kan man räkna med att kunden inte kommer?**

::: handskrift
typ: ma1a-relfrek
variant: frisor
:::

::: textlosning
**a)** Vi räknar ut andelen missade tider:

$$
\dfrac{20}{400} = 0{,}05 = 5\ \%
$$

**Svar:** Cirka 5 %

**b)** Vi multiplicerar sannolikheten med antalet:

$$
0{,}05 \cdot 60 = 3
$$

**Svar:** Cirka 3 tider
:::
:::

::: variant handel
**Av 600 sålda par skor lämnades 48 tillbaka.<br>a) Uppskatta sannolikheten att ett sålt par lämnas tillbaka.<br>b) Butiken räknar med att sälja 250 par nästa månad. Hur många par kan man räkna med lämnas tillbaka?**

::: handskrift
typ: ma1a-relfrek
variant: handel
:::

::: textlosning
**a)** Vi räknar ut andelen återlämnade par:

$$
\dfrac{48}{600} = 0{,}08 = 8\ \%
$$

**Svar:** Cirka 8 %

**b)** Vi multiplicerar sannolikheten med antalet:

$$
0{,}08 \cdot 250 = 20
$$

**Svar:** Cirka 20 par
:::
:::

::: variant hotell
**Av 500 hotellgäster ville 40 ha glutenfri frukost.<br>a) Uppskatta sannolikheten att en gäst vill ha glutenfri frukost.<br>b) I helgen kommer 150 gäster. Hur många kan man räkna med vill ha glutenfri frukost?**

::: handskrift
typ: ma1a-relfrek
variant: hotell
:::

::: textlosning
**a)** Vi räknar ut andelen glutenfria frukostar:

$$
\dfrac{40}{500} = 0{,}08 = 8\ \%
$$

**Svar:** Cirka 8 %

**b)** Vi multiplicerar sannolikheten med antalet:

$$
0{,}08 \cdot 150 = 12
$$

**Svar:** Cirka 12 gäster
:::
:::

::: variant industri
**Vid en kontroll var 36 av 1 200 svarvade detaljer felaktiga.<br>a) Uppskatta sannolikheten att en detalj är felaktig.<br>b) Nästa order är på 5 000 detaljer. Hur många felaktiga kan man räkna med?**

::: handskrift
typ: ma1a-relfrek
variant: industri
:::

::: textlosning
**a)** Vi räknar ut andelen felaktiga detaljer:

$$
\dfrac{36}{1\,200} = 0{,}03 = 3\ \%
$$

**Svar:** Cirka 3 %

**b)** Vi multiplicerar sannolikheten med antalet:

$$
0{,}03 \cdot 5\,000 = 150
$$

**Svar:** Cirka 150 detaljer
:::
:::

::: variant natur
**I ett test sattes 400 frön i jord. Av dem grodde 340.<br>a) Uppskatta sannolikheten att ett frö gror.<br>b) Nu sås 2 000 frön av samma sort. Hur många kan man räkna med gror?**

::: handskrift
typ: ma1a-relfrek
variant: natur
:::

::: textlosning
**a)** Vi räknar ut andelen frön som grodde:

$$
\dfrac{340}{400} = 0{,}85 = 85\ \%
$$

**Svar:** Cirka 85 %

**b)** Vi multiplicerar sannolikheten med antalet:

$$
0{,}85 \cdot 2\,000 = 1\,700
$$

**Svar:** Cirka 1 700 frön
:::
:::

::: variant restaurang
**Av 250 sålda luncher var 40 vegetariska.<br>a) Uppskatta sannolikheten att en gäst väljer den vegetariska lunchen.<br>b) I morgon väntas 150 lunchgäster. Hur många kan man räkna med väljer vegetariskt?**

::: handskrift
typ: ma1a-relfrek
variant: restaurang
:::

::: textlosning
**a)** Vi räknar ut andelen vegetariska luncher:

$$
\dfrac{40}{250} = 0{,}16 = 16\ \%
$$

**Svar:** Cirka 16 %

**b)** Vi multiplicerar sannolikheten med antalet:

$$
0{,}16 \cdot 150 = 24
$$

**Svar:** Cirka 24 gäster
:::
:::

::: variant vvs
**Av 200 jobb hos en VVS-firma gällde 30 en droppande kran.<br>a) Uppskatta sannolikheten att ett jobb gäller en droppande kran.<br>b) Nästa vecka har firman 40 jobb. Hur många av dem kan man räkna med gäller en droppande kran?**

::: handskrift
typ: ma1a-relfrek
variant: vvs
:::

::: textlosning
**a)** Vi räknar ut andelen jobb med droppande kran:

$$
\dfrac{30}{200} = 0{,}15 = 15\ \%
$$

**Svar:** Cirka 15 %

**b)** Vi multiplicerar sannolikheten med antalet:

$$
0{,}15 \cdot 40 = 6
$$

**Svar:** Cirka 6 jobb
:::
:::

::: variant vard
**I en studie blev 45 av 300 patienter illamående av ett läkemedel.<br>a) Uppskatta sannolikheten att en patient blir illamående av läkemedlet.<br>b) På en avdelning får 40 patienter läkemedlet. Hur många kan man räkna med blir illamående?**

::: handskrift
typ: ma1a-relfrek
variant: vard
:::

::: textlosning
**a)** Vi räknar ut andelen illamående patienter:

$$
\dfrac{45}{300} = 0{,}15 = 15\ \%
$$

**Svar:** Cirka 15 %

**b)** Vi multiplicerar sannolikheten med antalet:

$$
0{,}15 \cdot 40 = 6
$$

**Svar:** Cirka 6 patienter
:::
:::
:::

## Två tärningar

Tänk dig att du slår en röd och en blå tärning. För vart och ett av de 6 utfallen på den
röda finns det 6 utfall på den blå. Det blir $6 \cdot 6 = 36$ möjliga utfall. Rita upp
dem i en tabell och räkna rutorna.

::: exempel "Exempel 3 — Summan av två tärningar (Mellan)"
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
**a)** Summan 7 står i 6 rutor:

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

$$
P(\text{summan 7}) = \dfrac{6}{36} = \dfrac{1}{6} \approx 0{,}17
$$

**Svar:** $\dfrac{1}{6}$, cirka 17 %

**b)** Summan 4 får man med 1 och 3, med 2 och 2 och med 3 och 1. Det är 3 rutor:

$$
P(\text{summan 4}) = \dfrac{3}{36} = \dfrac{1}{12} \approx 0{,}08
$$

**Svar:** $\dfrac{1}{12}$, cirka 8 %
:::
:::

Summorna är inte lika troliga. Därför räknar man rutorna och inte summorna.

::: sammanfattning "Sammanfattning"

::: sampunkt "Begreppen"
- **Utfall**: ett möjligt resultat.
- **Utfallsrummet**: alla möjliga utfall.
- **Händelse**: det man frågar efter.
- **Gynnsamma utfall**: de som passar in på händelsen.
:::

::: sampunkt "Lika troliga utfall"
- $P = \dfrac{\text{gynnsamma utfall}}{\text{möjliga utfall}}$
- Jämnt tal med en tärning: $\dfrac{3}{6} = 50\ \%$
- Två tärningar har $6 \cdot 6 = 36$ utfall. Räkna rutorna.
:::

::: sampunkt "Ur erfarenhet"
- Andelen gånger det hände är en uppskattning av sannolikheten.
- 60 av 100 kast ger cirka 60 %.
- På 40 nya kast väntar vi oss cirka $0{,}6 \cdot 40 = 24$.
:::

::: sampunkt "Skalan"
- Sannolikheten är alltid från 0 till 1.
- 0 är omöjligt och 1 är säkert.
- $\dfrac{1}{4} = 0{,}25 = 25\ \%$
:::
:::
