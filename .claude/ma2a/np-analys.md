# Nationella prov i Matematik 2a: analys och jämförelse med 2b, 2c och 1a

Underlag för kursen "Matematik nivå 2a" på Fysiklabbet. Skrivet 2026-12-13.

**Material som lästs:** alla 13 frisläppta prov i `NP/Matematik nivå 2a/` (ht12, vt13, ht13, vt14, ht14, vt15, ht15, vt16, ht16, vt17, ht17, vt18, vt22): delprov B, C och D, bedömningsanvisningarna (poäng per uppgift, förmågor, kravgränser, bedömda elevlösningar) och, för ht12 och vt13, det muntliga delprovet (Del A). Jämförelse: Ma 2b och Ma 2c ht15, vt17 och vt22, och analysen av Ma 1a (`.claude/ma1a/np-analys.md`). Texten extraherades med `pdftotext`; figurer som bara finns som bild (grafer, koordinatsystem, tabeller med prislistor) har tolkats via uppgiftstexten och bedömningsanvisningarnas svar.

Uppgifterna återberättas kort och citeras inte. Hänvisningar skrivs *prov delprov uppgift*, till exempel *vt17 D24*. **Ingen uppgift i de 13 proven är markerad som sekretessbelagd**; alla uppgifter finns med i häftena.

---

## 1. Provets upplägg

### Delprov, tider och hjälpmedel

| Delprov | ht12 och vt13 | ht13 till vt22 |
|---|---|---|
| A, muntligt | Ingår. Eleven väljer eller tilldelas en av fyra uppgifter, löser den skriftligt (i huvudsak algebraiskt, utan grafritande funktioner) och redovisar muntligt i cirka 5 minuter för en liten grupp. Bedöms med matris för kommunikativ förmåga, 3/1/3 poäng. | **Ingår inte** |
| B, utan digitala verktyg | Endast svar, i häftet | samma |
| C, utan digitala verktyg | Fullständiga lösningar | samma |
| B och C tillsammans | 120 minuter | 120 minuter |
| D, digitala verktyg | 120 minuter, fullständiga lösningar utom där "Endast svar krävs" står | samma; vt22 skriver dessutom ut att flera uppgifter kräver digitala verktyg |

Formelblad och linjal är tillåtna på alla delprov. Till skillnad från Ma 1a har delprov C aldrig varit en stor undersökningsuppgift: C är från början en serie vanliga uppgifter utan räknare, med fullständiga lösningar. Det innebär att **ungefär 55 till 60 procent av poängen tas utan räknare** (B + C), mot cirka 40 procent i Ma 1a.

**Det muntliga delprovet (ht12, vt13)** hade fyra korta uppgifter per prov: andragradsfunktion med avstånd i figur, skolmateriel (ekvationssystem), magisk kvadrat med uttryck och maxpuls som linjärt samband (ht12); skärningspunkt mellan två linjer, rätvinklig triangel med Pythagoras och andragradsekvation, inkast som andragradsfunktion, smyckeköp som ekvationssystem (vt13). Uppgifterna är alltså vanliga 2a-uppgifter, och det som bedöms är redovisningens struktur, förklaringarna och terminologin. Inget delprov A finns från ht13.

### Poäng och kravgränser

| Prov | Max (E/C/A) | E | D (varav ≥C) | C (varav ≥C) | B (varav A) | A (varav A) |
|---|---|---|---|---|---|---|
| ht12 | 63 (24/21/18), med Del A | 17 | 25 (7) | 32 (12) | 42 (6) | 50 (11) |
| vt13 | 66 (26/22/18), med Del A | 19 | 28 (7) | 35 (13) | 45 (6) | 53 (11) |
| ht13 | 53 (22/18/13) | 14 | 22 (6) | 29 (10) | 37 (4) | 43 (7) |
| vt14 | 54 (22/18/14) | 14 | 22 (6) | 28 (10) | 36 (5) | 43 (8) |
| ht14 | 54 (22/19/13) | 14 | 23 (6) | 30 (11) | 38 (5) | 45 (8) |
| vt15 | 55 (22/19/14) | 13 | 22 (6) | 29 (11) | 37 (4) | 44 (7) |
| ht15 | 55 (23/20/12) | 14 | 23 (6) | 31 (11) | 38 (4) | 44 (7) |
| vt16 | 53 (22/18/13) | 14 | 22 (6) | 28 (10) | 36 (4) | 42 (7) |
| ht16 | 55 (22/19/14) | 14 | 22 (6) | 29 (11) | 37 (4) | 43 (7) |
| vt17 | 55 (23/19/13) | 14 | 22 (6) | 29 (11) | 37 (4) | 43 (6) |
| ht17 | 54 (22/19/13) | 13 | 21 (6) | 28 (10) | 36 (4) | 42 (6) |
| vt18 | 55 (22/20/13) | 14 | 23 (7) | 30 (12) | 38 (4) | 44 (7) |
| vt22 | 55 (23/20/12) | 15 | 23 (6) | 30 (11) | 38 (4) | 44 (7) |

**Poäng per delprov** (E/C/A, summerat ur provhäftena):

| Prov | B | C | D |
|---|---|---|---|
| ht12 | 11/5/3 (19) | 4/2/5 (11) | 6/13/7 (26) |
| vt13 | 9/3/2 (14) | 9/6/5 (20) | 5/12/8 (25) |
| ht13 | 9/4/3 (16) | 8/3/5 (16) | 5/11/5 (21) |
| vt14 | 10/2/1 (13) | 8/7/5 (20) | 4/9/8 (21) |
| ht14 | 8/7/2 (17) | 6/4/4 (14) | 8/8/7 (23) |
| vt15 | 7/4/3 (14) | 8/8/4 (20) | 7/7/7 (21) |
| ht15 | 7/7/4 (18) | 7/8/5 (20) | 9/5/3 (17) |
| vt16 | 8/4/4 (16) | 9/7/6 (22) | 5/7/3 (15) |
| ht16 | 7/7/2 (16) | 10/4/8 (22) | 5/8/4 (17) |
| vt17 | 6/7/2 (15) | 9/2/5 (16) | 8/10/6 (24) |
| ht17 | 7/8/6 (21) | 6/3/3 (12) | 9/8/4 (21) |
| vt18 | 7/4/5 (16) | 5/7/3 (15) | 10/9/5 (24) |
| vt22 | 11/6/4 (21) | 4/7/2 (13) | 8/7/6 (21) |

Sedan ht13 är provet mycket stabilt: 53 till 55 poäng, varav cirka **22 E (40 %), 19 C (35 %) och 13 A (24 %)**. E-gränsen ligger på 13 till 15 poäng, alltså cirka 25 procent av maxpoängen, och A kräver cirka 43 poäng varav 7 A-poäng. Som jämförelse har Ma 2b och 2c 57 till 58 poäng med cirka 21/20/17: 2a har fler E-poäng och 3 till 5 färre A-poäng.

Inom varje delprov är uppgifterna ordnade efter stigande svårighet. B1 till B3, C1 och C2 samt D1 till D3 är nästan alltid rena E-uppgifter; de sista 2 till 3 uppgifterna i varje delprov ger A-poäng. Den sista D-uppgiften är i 12 av 13 prov ett modelleringsproblem värt 3 eller 4 A-poäng.

### Typiska uppgiftstyper per delprov

- **Delprov B (utan räknare, endast svar):** 7 till 11 uppgifter, 13 till 21 poäng. Läs av nollställen, symmetrilinje, största värde eller värdemängd i en given parabel (11 av 13 prov), skriv linjens ekvation ur en graf eller ange en parallell linje (12 av 13), förenkla med kvadreringsregeln, oftast (x + 5)² − 10x eller liknande (10 av 13), fyll i parentesen så att konjugatregeln stämmer, lös x² = 64 och x⁵ = 21 exakt, beräkna f(4), lös en exponentialekvation med hjälp av en ritad graf till 1,5^x, 2^x eller 3^x (8 av 13), mönster av prickar med uttryck för figur *n*, para ihop ekvation, uttryck och funktion. **A-uppgifterna i B** är korta men kräver förståelse: lös f(a + 1) = −2 med hjälp av grafen (7 prov), förenkla 8^(x/3)-summor och potenser med rationella exponenter, villkor för oändligt många lösningar, olikheter som h(x) ≤ f(x) < g(x) läst ur grafer.
- **Delprov C (utan räknare, fullständiga lösningar):** 5 till 9 uppgifter, 11 till 22 poäng. **Alltid** först en andragradsekvation med algebraisk metod (2/0/0) och nästan alltid därefter ett linjärt ekvationssystem med algebraisk metod (2/0/0). Sedan maxarea för en hage mot en mur eller sjö, rät linje genom två punkter, en logikuppgift (implikation eller ekvivalens), bevis med konjugatregeln och en eller två A-uppgifter med parametrar: för vilka *m* skär inte linjen parabeln, för vilka *c* har ekvationen en enda rot, visa att ett uttryck alltid är ett heltal.
- **Delprov D (med räknare):** 6 till 11 uppgifter, 15 till 26 poäng. Linje genom två punkter (6 prov som första uppgift), potens- eller exponentialekvation med räknare (x³ = 834, 1,3^x = 75), ekvationssystem i kontext där eleven ska tolka vad *x* står för och lösa (6 prov), exponentiell modell ur två värden (lägenhet, klocka, tigrar, blåvalar), andragradsfunktion i kontext (bro, ozon, brännboll, byggnad), vinst- och intäktsfunktioner, anpassning av rät linje till punkter. Sist ett större A-problem: bestäm en parabel ur bredd och höjd eller ställ upp en andragradsekvation ur en areavillkor.

### Återanvända ankaruppgifter

Många uppgifter återkommer ordagrant eller nästan ordagrant mellan prov (och mellan 2a, 2b och 2c, se avsnitt 4):

- Rektangel där längden är 10 cm längre än bredden och arean 80 cm² (*ht14 D19, ht15 D22, vt18 D20*).
- Två tal med summan 51 och produkten 152,96 (*ht14 D21, ht17 D23*).
- Studiemedel mot KPI, anpassa en rät linje (*ht15 D24, ht17 D24*).
- Bensinbolagens påslag som exponentialfunktion (*ht15 D21, vt18 D17*).
- Linjerna *y* = *ax* − 2 och *y* = *x* − 1 skär varandra i första kvadranten, vilka *a* (*ht12 D24, vt14 D26*).
- Differensen mellan två tal är 1, visa att skillnaden mellan kvadraterna är lika med summan (*vt14 C18, vt22 C15*).
- Fyrhörning med lika långa sidor kontra kvadrat, varför inte ekvivalens (*vt17 C12, ht17 C13*).
- Parabel genom (−1, 0), (0, 2) och (4, 0): bestäm *c* och maximipunktens *x* (*ht17 B2, vt22 B2*).
- (x + 5)² − 10x (*ht13 B3, ht14 B9, vt22 B3*), (x − 4)² = 2(x − 4) (*ht14 C11, vt16 C11*).
- Potensfunktionen *y* = 0,5 · 1/x bland sex grafer (*vt16 B5, ht17 B5*), lösa ekvationer med grafen till 3^x (*ht17 B8, vt18 B3*).
- Prickmönster, uttryck för figur *n* (*ht12 B7, vt14 B7*), hage mot mur eller sjö med maxarea (*vt13 D19, ht13 C12*, varianter i *ht16 B5* och *vt22 B7*).
- Träning där distansen ökar lika mycket varje vecka och sista veckan är tre gånger första (*ht15 C15, vt16 D19*).

---

## 2. Innehållskarta

Antalet är förekomster över alla 13 prov (en uppgift med deluppgifter räknas en gång, en uppgift kan räknas i två områden; det muntliga delprovet är inte medräknat). Områdena står i fallande frekvens.

### Andragradsfunktioner: cirka 57 uppgifter
Kursens tyngsta område tillsammans med räta linjer, och det område där A-poängen oftast ligger. Svårighet: E (avläsa nollställen och symmetrilinje) till A (bestämma funktion ur villkor, parametrar).
- Avläsning i graf: nollställen, symmetrilinje, extrempunkt, största värde (*vt17 B1, ht14 B1, vt18 B2* med ordet som saknas: nollställen, symmetrilinje, minimipunkt).
- Värdemängd ur graf eller i kontext (*ht17 B4, ht16 B5*: hundgårdens area).
- Maxarea, alltid med en sida mot mur eller sjö: (*vt13 D19, ht13 C12, vt15 C11, ht16 B5, vt22 B7*), C-nivå (1/3/0).
- Modell i kontext: temperatur under en natt (*ht12 D18*), ozonskiktet (*vt13 D21*), brännboll (*ht13 D20*), blomsterbåge (*vt14 C14*), Sandöbron och segelbåten (*ht12 D22*), byggnadens bredd och höjd (*vt22 D21*).
- Vinst och intäkt: mobilskal (*ht15 D20*), isglass där priset höjs (*vt17 D20*, symmetri i vinstfunktionen).
- A: bestäm en parabel ur bredd och höjd (passbit *vt16 D22*, Storsjöodjuret *vt18 D26*, gardiner *ht14 D24*), ur nollställe och maximum (*vt17 C13*), skulpturens vattenstråle (*ht16 D23*), pilkastet (*ht17 D25*); skissa en graf som uppfyller villkor (*vt17 B6*); villkor för att *h* = *f* − 3*g* ska vara en andragradsfunktion (*ht15 C17*); hur många skärningspunkter med *x*-axeln (*vt18 D22*, *ht16 D21*).

### Räta linjer och linjära funktioner: cirka 57 uppgifter
Svårighet: E (*k* och *m* ur graf, linje genom två punkter) till A (villkor på *k*, linjer som skär i ett område).
- Linjens ekvation ur graf eller ur punkt och lutning (*vt13 B1, ht17 B1, vt18 B1*), parallell linje (*ht12 B1, vt16 B1, vt22 B1*), skärning med axlarna (*vt22 B1*).
- Linje genom två punkter, E i D (*ht12 D17, vt13 D15, ht13 D15, vt14 D20, vt17 D16, vt22 D18*) och i C (*ht14 C10*).
- Ligger punkten på linjen (*ht13 D17*: *y* = −500, *ht16 D18*: (200, 600), *vt17 D16*).
- Linjär modell i ord: clownens avgift (*ht14 B2*), kajakhyra (*vt16 B4*), gymmaskinens viktskivor (*vt17 B7*), skidstavar med definitionsmängd (*vt14 D24*), kg och pund (*ht16 D19*, tolka 2,2).
- Anpassa rät linje till mätpunkter: längdhopp mot 100 m (*ht12 D23*, med kommentar om modellens begränsning), Facebook (*vt13 C9*), studiemedel och KPI (*ht15 D24, ht17 D24*), jätteknölkallan (*ht14 D22*).
- Area mellan linje och axlar: triangel under *y* = *kx* + 5 som funktion av *k* (*ht16 C15*, A), area 10 ae mellan *x* = 1 och *x* = 4 (*ht12 C16*, A), likbent triangel (*vt14 C16*), triangel med arean 36 ae (*vt22 C16*).
- A: *f*(*x* + 2) = *f*(*x*) + 6 (*vt14 C19, vt15 D21*), *f*(*a* + *b*) = *f*(*a*) + *f*(*b*) (*vt16 C14*), vilka riktningskoefficienter är möjliga (*vt22 D27, vt13 C14*), linjen flyttas i *x*- och *y*-led (*vt18 D19*).

### Andragradsekvationer: cirka 38 uppgifter
Svårighet: E (algebraisk lösning av en "snäll" ekvation) till A (parametrar, en enda rot).
- **C-uppgift 1 i varje prov**: x² − 8x − 9 = 0 och liknande, med heltalsrötter (2/0/0). Bedömningen ger noll poäng vid teckenfel vid insättning i formeln.
- Ofullständiga: x² = 64, x(x − 5) = 0, x² − 6x = 0, (2x − 10)(10 + 2x) = 0 (B, E).
- Faktor gemensam: (x − 4)² = 2(x − 4) (*ht14 C11, vt16 C11*), (5987 − x)² − 2(5987 − x) = 0 (*vt22 B6*, A).
- Ange en ekvation med lösningarna ±4 (*ht16 B4*), bestäm *a* i x² − *a* = 0 (*vt16 B3*).
- I kontext med räknare: rektangel med arean 80 cm², summa och produkt, 2x(x − 4) = 714 (*vt17 D21*), skärning mellan parabel och linje (*vt18 D23*), *f*(2*a*) = *a* (*ht13 D21*).
- A: en enda rot (*vt18 C16*, *vt15 C13*), två nollställen för *f*(*x*) = *ax*² − *a*²*x* + 2 (*ht17 C16*), utred antal lösningar (*ht16 D21*, C).

### Potenser, rationella exponenter och potensekvationer: cirka 34 uppgifter
Svårighet: E (x³ = 320, x⁵ = 21 exakt) till A (förenkla summor av potenser).
- Potensekvationer exakt utan räknare: x⁷ = 21, x^(1/2) = 2, (x + 1)³ = 28 med intervall (*ht15 B6*), (x + 1)⁴ = 3.
- Med räknare: x³ = 834 med två decimaler (*vt14 D21*), x⁴ = 963 (*ht15 D23*).
- Beräkna 25^(1/2) (*ht12 B4*), vilka uttryck är lika med 4 (*ht14 B6*).
- Potensfunktioner: välj graf och skriv om 0,5 · 1/x som *C* · *x*^*a* (*vt16 B5, ht17 B5*); Beaufortskalan *v* = 0,8365 · *B*^1,5 (*vt15 D19, vt22 D22*, B uttryckt i T är A).
- A: 9^(x/3) · 4 = 12, 8^(1/x) fem gånger = 10, 3^(9x) tre gånger = 27 (*vt14 C17, ht15 B9, vt15 B5*), 2^(n−4) · 2^(2n+1) / 2^(−2n−2) = 2^15 (*vt17 C15*), förenkla (9a)^(1/2) · 2a² ... (*vt15 B8*), (x^(1/3) − 5)^(1/5) (*vt16 C15*), system med tiopotenser (*ht15 C16b*).

### Exponentialfunktioner och exponentialekvationer: cirka 31 uppgifter
Lösning genom prövning eller grafiskt, aldrig med logaritmer. Svårighet: E till C, A i grafiska B-uppgifter.
- Lös med hjälp av ritad graf: 1,5^x = 3 (*ht13 B9*), 2^x (*vt14 B9*), 3^x − 2 = 0 och 3^(x+1) = 8 (*ht17 B8, vt18 B3*); A-varianter som 1,5^x · 1,5^(−2x) = 3.
- Välj rätt modell eller ekvation: 158 = 81 · *a*^15 (*ht16 D20*), bankkontot 4500 · 1,03^x = 6000 (*ht17 D18*), teckna en ekvation för sms-ökningen (*vt15 B6*), vilken graf visar konstant procentuell förändring (*vt17 C10, vt15 D20*).
- Förändringsfaktor ur två värden och prognos: lägenhet (*ht12 D20*), klänning (*vt17 D19*), tigrar (*vt22 D23*), blåvalar (*vt15 D20*), omsättningen ska fördubblas på tre år (*ht13 D18b*), vildsvin som fördubblas vart tredje år (*vt13 D20*).
- Grafisk lösning med räknare: 50 · 1,02^x = x + 160 (*ht16 D22*), 2,5^x = 1 − 3 · 2,5^x (*vt18 D25*), fonden mellan 3 och 5 procent (*vt14 D25*).
- A: speldatorns värde per år när minskningen är 5 % per månad (*vt18 B8*), *y*-skärning för en exponentialfunktion ur graf, exakt (*vt22 C17*), *h* = *g* − *f* är exponentiell (*ht16 C17*).

### Kvadrerings- och konjugatregeln, förenkling och faktorisering: cirka 31 uppgifter
- Förenkla (x + 5)² − 10x, (y − 6)² + 12y, 8y + (4 − y)² (B, E nästan varje prov).
- Fyll i parentesen: ( )(x − 5) = x² − 25, (7x + 3y)( ) = 49x² + 42xy + 9y² (*vt17 B4*, C), faktorisera 25x² − 16y² (*ht15 B4*).
- Vilka uttryck beskriver den gråa arean (*vt14 B8*), förenklat uttryck för den nya hagens sida (*ht12 C14*).
- Konjugatregeln som räknetrick: 4444² − 4443² (*vt17 B8*), visa att räknaren har fel för 123456789-uttrycket (*ht14 C13*), 4,88-uttrycket (*ht16 C16*, A).
- Minsta värde för 2(x + 1)² − x(x + 4) (*vt18 C14*), *A* och *B* i 7(*A* − 3x)(*A* + 3x) = 28 − *Bx*² (*ht15 C14*).
- A: (√(2x + 1) + √(2x − 1))(√(2x + 1) − √(2x − 1)) (*ht14 B9, vt16 B8*), *x*² + 2*xy* + *y*² = 9 är två linjer (*ht13 D22*), tre på varandra följande heltal (*vt17 C14*).

### Linjära ekvationssystem: cirka 29 uppgifter
- **C-uppgift 2 i nästan varje prov**: lös algebraiskt (2/0/0), ibland med en felsökning av en påbörjad lösning (*vt16 C10, vt22 C13*: har eleven löst ut *y* rätt, är det givna paret en lösning).
- Grafiskt: vilket koordinatsystem visar systemet och markera lösningen (*vt17 B3*), rita den andra linjen så att lösningen blir (2, 4) (*ht13 B6*), ange ett system med lösningen (10, 4) (*ht16 B8*).
- I kontext med givet system, tolka variabeln och lös: lördagsgodis, lägenheter med 2 eller 3 rum, akvariefiskar, gåvokort, äpplen, omkörning på E4 (*ht13 D16, ht14 D16, vt15 D17, ht17 D21, vt18 C12, vt22 D24*).
- Ställa upp själv: läsk och godis (*vt13 D18*), appar i två prisklasser (*vt14 D23*), surfplatta och högtalare med rabatt (*vt17 D18*), armband med tenntråd och renskinn (*vt16 D21*), biografmenyer (*vt18 D24*, 0/4/0).
- A: oändligt många lösningar (*ht12 B8, vt18 B10*), bestäm *a* och *b* så att systemet har en given lösning (*ht13 D19*), system med tiopotenser (*ht15 C16*).

### Funktionsbegreppet: cirka 27 uppgifter
- *f*(*x*)-notation: beräkna *f*(3), *f*(4); bestäm *a* om *f*(*a*) = −1 i en graf (*vt13 B7, vt17 B5*); tolka *f*(4) = 1 eller *f*(30) − *g*(30) i kontext (*ht12 D18, ht14 D20*).
- Definitions- och värdemängd: välj bland alternativ (*ht13 B8, vt16 B2*), i kontext (*ht15 B3*: bortklippt hörn, *ht16 B5*, *vt14 D24*), med symboler (*vt18 B5*), rita en graf som uppfyller villkor (*ht12 B10*).
- Ekvation, uttryck eller funktion: välj vilka som är ekvationer (*vt15 B4*), sortera sex representationer (*ht17 B6*).
- Graftransformationer: rita *g*(*x*) = −*f*(*x*) (*ht15 B10*), för vilka *x* är 2*f*(*x*) < *f*(*x*) (*vt14 B10*).
- **A-uppgift som återkommer i 8 prov:** lös *f*(*a* + 1) = −2, *f*(*a* + 4) = −1, 2*f*(*a* + 5) = 6 eller *f*(*a* − 3) = 1,5 med hjälp av en graf (*vt13 B7, ht13 B8, ht14 C15, vt16 B7, ht16 B10, vt18 B9, vt22 B10*), och med räknare *f*(*x* + 3) = −2 (*vt22 D26*, C).
- Olikheter ur grafer: *g*(*x*) < 3, både *f* > 0 och *g* > 0 (*vt15 B7, ht15 B7, ht17 B10*).

### Geometri och analytisk geometri som verktyg: cirka 25 uppgifter
Ingen trigonometri och inga vektorer i något prov, trots att det centrala innehållet nämner dem (de är knutna till karaktärsämnena, och provet är gemensamt för alla yrkesprogram). Geometrin är area och volym som leder till ekvationer.
- Pythagoras sats och avstånd: rätvinklig triangel i koordinatsystem (*ht13 C14*, A), *z* > *y* i två trianglar (*ht17 D22*), avståndet mellan två punkter och cirkel som tangerar *y*-axeln (*vt18 D21*), avstånd och mittpunkt (*vt22 B5*), längden av sträckan *S* uttryckt i *a* (*vt22 D28*, A), cirklar som tangerar axlarna (*vt15 C14*, A).
- Area och volym i A-problem: dike (*vt13 D23*), studsmatta med säkerhetszon (*ht13 D23*), fågelbad i betong (*vt14 D28*), betongfat med två lika stora fack (*ht14 D23*), anslagstavla med ram (*vt15 D22*), tavla med passepartout (*vt17 D24*), kvadrat under parabel (*vt14 D27*).

### Logik och matematisk argumentation: cirka 18 uppgifter
- Implikation och ekvivalens (cirka 10): Elins och Sannas utsagor om *x* > 2 och *x*² > 4 (*ht12 C15*), *x* = 2 och *x*² = 4 (*vt15 D18*), Pythagoras sats och rätvinklig triangel samt Samir i Stockholm (*ht14 D18*), kompisarna Siiri, Ellen och Mirja (*vt16 D18*), kvadrat och fyrhörning (*vt17 C12, ht17 C13*), triangel med två 45°-vinklar (*vt18 D18*), välj symbol (*vt13 B6*). Nästan alltid E (1 till 2 poäng).
- Generella bevis (cirka 8): differens 1 och kvadrater (*vt14 C18, vt22 C15*), tre på varandra följande heltal (*vt17 C14*), visa att grafen går genom (0, −2) oavsett *b* (*vt15 C13*), visa att skärningspunkten ligger på *y*-axeln (*ht17 C15*).

### Mönster och talföljder: cirka 7 uppgifter
Prickar, kvadrater och cirklar med uttryck för figur *n* (*ht12 B7, vt14 B7, ht15 B8, ht17 B9*); figur 4 eller 5 är E, uttrycket C eller A. Aritmetisk ökning per vecka (*ht15 C15, vt16 D19*), viktskivor (*vt17 B7*).

### Statistik: 3 uppgifter, bara i vt22
Normalfördelningskurva: avläs medelvärdet och välj kurvan med minst standardavvikelse (*vt22 B4*), lådagram som slås ihop med nya resultat (*vt22 B11*, A), fyra timlöner med givet medelvärde, median och variationsbredd (*vt22 D25*, C). Statistiken kom in med den reviderade ämnesplanen och finns inte i något äldre 2a-prov. Inga beräkningar av standardavvikelse förekommer.

### Privatekonomi och budget som eget innehåll: cirka 8 uppgifter
Budgetering är centralt innehåll (T1) men prövas sällan som eget område: lön och arbetsgivaravgift mot en budget på 350 000 kr (*ht13 D18*), mobilabonnemang (*ht12 D19*), rabattkort mot enkelbiljett (*ht13 C11*), göra köket själv eller anlita hantverkare (*ht15 D25*, A), break-even för makroner (*vt16 D17*), bankkonto med ränta (*ht17 D18*). Privatekonomin är främst en kontext för linjära och exponentiella modeller, inte ett område med egna metoder.

---

## 3. Kontexter

Ungefär hälften av uppgifterna har en vardags- eller yrkeskontext, nästan alla i delprov D och i C-uppgifterna efter de två första. Delprov B är till största delen kontextfritt. Lärarinformationen säger att delar som är knutna till karaktärsämnet inte prövas, eftersom provet är gemensamt för alla yrkesprogram. Yrken nämns därför sällan (rörmokaren Hjördis i *ht13 D18* och snickerifirman i *vt16 D22* är de enda), och programnamn förekommer inte alls.

| Sammanhang | Exempel |
|---|---|
| Konsumtion och handel | Pärlor med fast avgift, godis, läsk, appar, äpplen, biografmenyer, surfplatta med rabatt, gåvokort, akvariefiskar, mobilabonnemang, busskort, kajakhyra, clown till barnkalas |
| Privatekonomi och företagande | Lägenhet och bostadsrätt som ökar i värde, räntefond, bankkonto, aktie, studiemedel och KPI, arbetsgivaravgift och budget, makronföretag (break-even), isglass och mobilskal (vinstmaximering), köksrenovering |
| Bygg, hantverk och trä | Hage mot mur eller sjö, dike, fågelbad och fat i betong, studsmatta, passbitar ovanför fönster, prydnadsföremål i trä, anslagstavlor med ram, inramning, gardiner, armband av renskinn, blomsterbåge |
| Natur och samhälle | Kanadagäss, vildsvin, blåvalar, tigrar, jätteknölkallan, ozonskiktet, temperatur under natten, kaffe som svalnar, Beaufortskalan och stormar, Facebook och sms, guldpris, bensinpåslag |
| Sport och hälsa | Brännboll, inkast, pilkast, längdhopp och 100 m, löpband och simning, gym och skivstång (kg och pund), maxpuls |
| Byggnader och konst | Sandöbron, skulpturen på Nacka strand, Municipal Asphalt Plant, världens dyraste klocka, Marilyn Monroes klänning |
| Resor | Omkörning på vägen mellan två städer |

Några mönster:

- **Andragradsfunktionen bärs av en form:** en bro, en båge, en vattenstråle, en byggnadsfasad, en kastbana eller en passbit. Kontexten ger bredd och höjd, och eleven ska lägga in ett koordinatsystem själv (A).
- **Exponentialfunktionen bärs av två mätvärden och en tid:** värdeökning, population eller pris, med frågan "när" eller "hur mycket år X".
- **Ekvationssystemet bärs av ett köp med två sorters varor**, ofta med systemet givet så att eleven ska tolka variablerna.
- **Linjära funktioner bärs av fast avgift plus pris per enhet**, samma struktur som i Ma 1a.

---

## 4. Jämförelse med 2b och 2c, och med 1a

### 2a mot 2b och 2c

**Delad stomme.** 2a, 2b och 2c har samma format (B och C utan räknare 120 minuter, D med räknare 120 minuter) och delar många uppgifter. I vt17 är 21 av de 24 uppgifterna i 2a identiska med uppgifter i 2b och 2c (andragradsfunktionens graf, linjära system i koordinatsystem, gymmaskinen, 4444² − 4443², bostadsrätten, de tre påbörjade lösningarna, nollstället och maximum, tre på varandra följande heltal, linjen genom (63, 125), isglassen och inramningen). I vt22 delar 2a med 2b och 2c bland annat normalfördelningskurvorna, avstånd och mittpunkt, hagen, symmetrilinjen *x* = 3, Emmas och Sannas ekvationssystem, Fionas kvadrater, exponentialgrafen, Municipal Asphalt Plant, tigrarna, omkörningen, timlönerna och sträckan *S*. ht15 delar på samma sätt rät linje, faktorisering, maximipunkten, mobilskalen, bensinpåslaget och studiemedlet.

**Det 2b och 2c har som 2a saknar:**
- Geometriska satser: randvinkelsatsen och cirklar (*2b/2c vt17 B6, 2b/2c ht15 20*), likformighet med parallell sträcka (*2b/2c vt17 14*), bisektriser (*2b/2c vt22 12*).
- Statistik redan före 2021: normalfördelning med kontroll av kanelsnäckor och skruvar (*2b/2c vt17 9, ht15 10*), spridningsdiagram och korrelation (*2b vt22 9*).
- Logaritmer (*2b ht15 14*: lg(lg(8 − x)) = 0; 2c vt22) och komplexa tal (*x* = *i*√3 som lösning, *2b/2c ht15 5*, *vt17 7*).
- Rotekvationer (2c: √(11 − x) − √(x + 2) = 3).
- Trigonometri i rätvinklig triangel (*2b/2c ht15, vt22*: triangel med sidorna 5,6 och 1,8 cm).
- Fler A-poäng (16 till 18 mot 12 till 14) och större andel kontextfria resonemangsuppgifter.

**Det 2a har i stället:** fler och enklare E-uppgifter om räta linjer och avläsning i grafer, mer potensräkning med rationella exponenter, fler uppgifter med givet ekvationssystem i vardagskontext och de rena logikuppgifterna (som 2b och 2c också har, men i 2a väger de relativt tyngre). Exponentialekvationer löses i 2a bara grafiskt eller genom prövning.

### 2a mot 1a (vad är nytt i 2a)

Ma 1a är i huvudsak vardagsräkning (procent, enheter, privatekonomi) med bokstäver främst som formler i kontext. 2a är en **algebra- och funktionskurs**: kontexten finns kvar, men nästan varje uppgift kräver att eleven hanterar ett algebraiskt uttryck, en ekvation eller en graf.

| Nytt i 2a | Förberett i 1a |
|---|---|
| Andragradsekvationer med formel och faktorisering, nollproduktmetoden | Inget (1a vt22 har (2x − 5)(x + 3) = 2x² − 9, som blir linjär) |
| Kvadrerings- och konjugatregeln, förenkling och faktorisering | Faktorisering av 5x + 25 (1a vt22) |
| Räta linjens ekvation *y* = *kx* + *m*, linje genom två punkter, parallella linjer | Linjära modeller med startavgift plus pris per enhet |
| Linjära ekvationssystem, algebraiskt och grafiskt | Två erbjudanden, när kostar de lika (grafiskt) |
| Andragradsfunktioner: nollställen, symmetrilinje, extrempunkt, maxarea | Inget |
| Potenser med rationella exponenter och potensekvationer | Tiopotenser |
| Exponentialekvationer grafiskt och genom prövning, förändringsfaktor ur två värden | Förändringsfaktor och *C* · *a*^*x* som färdig modell |
| Definitions- och värdemängd, *f*(*a* + 1) ur graf | *f*(*x*)-notation (bara 1a vt22) |
| Implikation och ekvivalens | Inget |
| Normalfördelning, lådagram, median (vt22) | Diagramtolkning |

Det som försvinner från 1a är procent och promille som eget område, enhetsbyten, recept och skala, sannolikhet (ingen sannolikhetsuppgift alls i 2a) och diagramgranskning.

Kravgränserna är jämförbara (E cirka 25 procent av maxpoängen), men 2a har relativt fler A-poäng (24 procent mot drygt 20 procent i 1a) och betydligt mer räknande utan räknare.

---

## 5. Rekommendationer för kursbygget

### Kapitelstruktur som följer provens tyngdpunkter

1. Algebra: kvadrerings- och konjugatregeln, förenkling, faktorisering, potenser med rationella exponenter, potensekvationer.
2. Räta linjer: *k* och *m*, linje genom två punkter, parallella linjer, linjära modeller och anpassning till mätpunkter, area under en linje.
3. Linjära ekvationssystem: grafiskt, substitution, addition, system i kontext, antal lösningar.
4. Funktionsbegreppet: *f*(*x*), definitions- och värdemängd, representationer, ekvation kontra uttryck kontra funktion, avläsning och olikheter ur grafer.
5. Andragradsekvationer och andragradsfunktioner: ofullständiga ekvationer, formeln, nollproduktmetoden, graf och symmetri, extrempunkt, maxarea, vinst, bestämma en funktion ur villkor.
6. Exponentialfunktioner: förändringsfaktor, modell ur två värden, grafisk lösning och prövning.
7. Logik och argumentation: implikation, ekvivalens, generella bevis med algebra.
8. Statistik (enligt den reviderade planen): normalfördelning, medelvärde, median, lådagram, standardavvikelse som spridningsmått.

### Uppgiftstyper som måste finnas

1. Lös en andragradsekvation algebraiskt med heltalsrötter (provets C1, varje gång), och de ofullständiga formerna x² = *a*, x(x − *a*) = 0, (x − 4)² = 2(x − 4).
2. Lös ett linjärt ekvationssystem algebraiskt (C2), granska en påbörjad lösning och pröva om ett talpar är en lösning.
3. Linjens ekvation ur graf, ur punkt och lutning och ur två punkter; avgör om en punkt ligger på linjen; parallella linjer.
4. Läs av nollställen, symmetrilinje, extrempunkt och värdemängd ur en parabel; använd symmetrin (nollställena ger symmetrilinjen och tvärtom).
5. Förenkla med kvadrerings- och konjugatregeln och fyll i parenteser; använd konjugatregeln som räknetrick (4444² − 4443²).
6. Potensekvationer exakt (x⁵ = 21, (x + 1)³ = 28) och med räknare; skriv om potenser med rationella exponenter.
7. Lös exponentialekvationer med hjälp av en ritad graf utan räknare, och med graf eller prövning med räknare.
8. Exponentiell modell ur två värden: förändringsfaktor, procent per år, prognos, när nås ett värde.
9. Ekvationssystem i vardagskontext: tolka variablerna i ett givet system, ställ upp och lös.
10. Maxarea med en sida mot mur eller sjö, och vinstmaximering med intäkt minus kostnad.
11. *f*(*x*)-notation, definitions- och värdemängd i kontext, *f*(*a* + 1) ur graf, olikheter ur grafer.
12. Implikation och ekvivalens med vardagliga och matematiska utsagor, med motivering.
13. Anpassa en rät linje till mätpunkter, tolka *k* i sammanhanget och kommentera modellens begränsning.
14. Mönster med uttryck för figur *n*.
15. Bestäm en andragradsfunktion ur bredd och höjd (lägg in koordinatsystemet själv).
16. Statistik: avläs medelvärde och jämför spridning i normalfördelningskurvor, tolka lådagram, resonera med medelvärde, median och variationsbredd.

### Utan räknare (märk `hjälpmedel: utan`)

B och C ger mer än hälften av poängen, så kursen behöver **många uppgifter utan räknare**. Allt detta förekommer i B eller C och ska tränas så: andragradsekvationer med heltalsrötter, linjära ekvationssystem, förenkling och faktorisering, potensekvationer med exakt svar, beräkning av potenser med rationella exponenter (25^(1/2), 8^(−1/3)), linjens ekvation genom två punkter med "snälla" koordinater, avläsning av funktionsvärden, nollställen och värdemängd, exponentialekvationer med hjälp av ritad graf, maxarea med enkla tal, bevis och logik. Talen är alltid valda så att allt går att räkna i huvudet eller med kort uppställning.

**Vanligaste typuppgifterna i B (i fallande ordning):** avläsning i parabel (11 prov), linjens ekvation eller parallell linje ur graf (12), förenkling med kvadreringsregeln (10), potensekvation med exakt svar (11), exponentialekvation med hjälp av graf (8), konjugatregeln i parentes (7), *f*(*a* + 1) ur graf (7, A), mönster (4), välj rätt ekvation, graf eller definitionsmängd bland alternativ (8).

### Med räknare (märk `hjälpmedel: räknare` eller `geogebra`)

**Vanligaste typuppgifterna i D:** linje genom två punkter med "stökiga" tal (6 prov som första uppgift), potens- eller exponentialekvation med decimaler (5), ekvationssystem i kontext (8), exponentiell modell ur två värden (9), andragradsfunktion i kontext med tolkning av *f*(0) eller *f*(4) (6), rektangel eller talpar som leder till en andragradsekvation (4), grafisk lösning av en ekvation som inte går att lösa algebraiskt (50 · 1,02^x = x + 160), anpassning av rät linje till punkter (4) och ett avslutande modelleringsproblem (12). GeoGebra eller grafräknare är naturligt för de grafiska lösningarna; bedömningen kräver att eleven redovisar hur verktyget använts.

### Nivåkalibrering

- **Grund (E):** en eller två operationer, med graf eller formel given. Läs av nollställen och symmetrilinje, ange *k* och *m*, linje genom två punkter, lös x² = 64, en andragradsekvation med heltalsrötter, ett ekvationssystem med heltal, förenkla (x + 5)² − 10x, x³ = 320, lös 3^x = 9 med grafen, tolka vad *x* betyder i ett givet ekvationssystem, implikation eller ekvivalens i en vardaglig utsaga. Detta ger cirka 40 procent av provets poäng och ska kunna klaras av de flesta.
- **Mellan (C):** flera steg eller ett omvänt tänkande. Maxarea med en sida mot muren (1/3/0), vinstfunktion, ställ upp ett ekvationssystem själv, exponentiell modell ur två värden och prognos, värdemängd ur en graf, (7x + 3y)( ) = 49x² + 42xy + 9y², konjugatregeln som räknetrick, bestäm en parabel ur nollställe och maximum, anpassa en linje och tolka *k*, definitionsmängd i kontext, potensekvation med parentes. Kräv en motivering i vartannat svar, eftersom bedömningen ger C-poäng för kommunikation.
- **Avancerad (A):** kalibrera mot de sista uppgifterna i varje delprov:
  - parametrar: för vilka *m*, *k*, *a* eller *c* skär graferna varandra noll, en eller två gånger, eller har ekvationen en enda rot;
  - funktionsförståelse: *f*(*a* + 1) ur graf, *f*(*x* + 2) − *f*(*x*) = 3, *f*(*a* + *b*) = *f*(*a*) + *f*(*b*);
  - potensalgebra: summor av likadana potenser (9^(x/3) · 4 = 12), förenkling med rationella exponenter, systemet med tiopotenser;
  - generalisering och bevis: uttryck för figur *n*, tre på varandra följande heltal, kvadrater av tal med differensen 1, linjer som skär i första kvadranten;
  - modellering i fyra steg: bestäm en parabel ur en bild med mått, eller ställ upp en andragradsekvation ur ett areavillkor (dike, studsmatta, betongfat, inramning, anslagstavla).

  A-uppgifterna i 2a är ofta algebraiska utan kontext (B och C) eller långa modelleringsproblem i vardagsdräkt (sista D-uppgiften); båda sorterna behöver finnas.

### Övrigt att tänka på

- **Formatet att kalibrera mot:** ht13 till vt18 visar det stabila formatet och vt22 det senaste innehållet (statistik, avstånd och mittpunkt). Gy25-kursen nivå 2a bör ha övningar i båda.
- **Det som inte behöver tas med** utifrån proven: trigonometri, vektorer, logaritmer, komplexa tal, rotekvationer, geometriska satser och sannolikhet. (Kontrollera mot Gy25-planen; trigonometri och vektorer står i det gamla centrala innehållet men prövas aldrig.)
- **Delad struktur med 2b och 2c:** eftersom proven delar så många uppgifter kan 2a byggas som en egen kurs med egna avsnitt för algebra, linjer, system och funktioner, och eventuellt dela vissa avsnitt (andragradsfunktioner, exponentialfunktioner, normalfördelning) med en framtida 2b/2c, på samma sätt som 1b härleds ur 1c på sajten. Nivån i 2a:s Grund ska dock ligga lägre.
- **Sajtens digitaliserade prov** (`data/np/<prov-id>.js`) kan användas direkt för 2a; vt22 är det senaste och innehåller statistiken, så det är det naturliga första provet att digitalisera, följt av vt18 och vt17.
