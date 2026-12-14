---
id: ma2a-5.3
title: Standardavvikelse
course: Matematik nivå 2a
chapter: Statistik
chapterNumber: 5
section: '5.3'
---

# Standardavvikelse med digitala verktyg

Variationsbredd och kvartilavstånd är två spridningsmått. Ett tredje, och
det som används mest, är **standardavvikelsen**. Den anger hur mycket
värdena **i genomsnitt** avviker från medelvärdet.

- Stor standardavvikelse: värdena är utspridda.
- Liten standardavvikelse: värdena ligger samlade nära medelvärdet.
- Är alla värden lika stora är standardavvikelsen 0.

Standardavvikelsen är viktig i yrkeslivet. Den som tillverkar, väger
eller mäter vill att resultatet ska bli **jämnt**: skruvar med samma
diameter, portioner med samma vikt, tider som går att planera efter. En
liten standardavvikelse betyder jämn kvalitet.

::: formel "Standardavvikelse"
**Totalundersökning**: alla i gruppen undersöks. Standardavvikelsen
betecknas $\sigma$ (sigma).

**Stickprovsundersökning**: bara en del av gruppen undersöks.
Standardavvikelsen betecknas $s$.

Står det inte i uppgiften att det är ett stickprov räknar vi med att
det är en totalundersökning och använder $\sigma$.
:::

## Avvikelser från medelvärdet

Datamängderna 16, 17, 17, 17, 18 och 2, 4, 12, 24, 43 har båda
medelvärdet 17. En **avvikelse** är ett värde minus medelvärdet.

| Värde | Avvikelse | Värde | Avvikelse |
|---|---|---|---|
| 16 | $16 - 17 = -1$ | 2 | $2 - 17 = -15$ |
| 17 | $17 - 17 = 0$ | 4 | $4 - 17 = -13$ |
| 17 | $17 - 17 = 0$ | 12 | $12 - 17 = -5$ |
| 17 | $17 - 17 = 0$ | 24 | $24 - 17 = 7$ |
| 18 | $18 - 17 = 1$ | 43 | $43 - 17 = 26$ |

I den första datamängden är avvikelserna mellan 0 och 1, så
standardavvikelsen blir ett tal mellan 0 och 1. I den andra är
avvikelserna mellan 5 och 26, och standardavvikelsen blir mycket större.

## Med digitala verktyg

Standardavvikelsen räknas ut med ett digitalt verktyg.

- **GeoGebra**: välj *Kalkylblad*, skriv in värdena i en kolumn och
  markera dem. Välj *Envariabelanalys* och sedan "Visa statistik". Där
  står medelvärdet, $\sigma$ och $s$.
- **Kalkylprogram** (till exempel Excel): `=STDAV.P(A1:A8)` ger $\sigma$
  och `=STDAV.S(A1:A8)` ger $s$. `=MEDEL(A1:A8)` ger medelvärdet.

::: kuriosa "Vad räknar verktyget ut?"
Verktyget kvadrerar varje avvikelse, tar medelvärdet av kvadraterna och
drar roten ur. Vid ett stickprov delas summan med $n - 1$ i stället för
med $n$. Formlerna ingår inte i kursen.

$$
\sigma = \sqrt{\frac{(x_1 - \bar{x})^2 + (x_2 - \bar{x})^2 + \ldots + (x_n - \bar{x})^2}{n}}
$$
:::

::: exempel "Exempel 1 — Vilken har störst spridning?"
hjälpmedel: utan
**Datamängd A är 46, 48, 50, 52, 54 och datamängd B är 30, 40, 50, 60, 70. Vilken har störst standardavvikelse? Motivera utan att räkna ut standardavvikelserna.**

::: handskrift
typ: ma2a-stdjamfor
:::

::: textlosning
Båda datamängderna har medelvärdet 50, eftersom värdena ligger
symmetriskt kring 50.

I A avviker värdena högst 4 från medelvärdet. I B avviker de upp till 20.
Värdena i B ligger alltså längre från medelvärdet.

**Svar:** B har störst standardavvikelse, eftersom värdena avviker mer från medelvärdet.
:::
:::

::: exempel "Exempel 2 — Vem är jämnast?"
hjälpmedel: geogebra
::: variant standard
**Åtta elever i en klass sprang 100 m. Tiderna i sekunder var 13,8, 14,5, 15,1, 14,2, 16,0, 14,9, 15,4, 14,7.<br>a) Beräkna medelvärdet och standardavvikelsen.<br>b) I en annan klass var standardavvikelsen 1,1 s. I vilken klass var tiderna jämnast?**

::: handskrift
typ: ma2a-stdvariant
variant: standard
:::

::: textlosning
a) Värdena skrivs in i GeoGebras kalkylblad, markeras och analyseras med *Envariabelanalys*. Under "Visa statistik" läser vi av medelvärdet och standardavvikelsen. Det är alla de åtta värdena som undersöks, så vi läser av $\sigma$.

$$ \text{medelvärde} \approx 14{,}83\ \mathrm{s} $$

$$ \sigma \approx 0{,}65\ \mathrm{s} $$

**Svar:** Medelvärdet är cirka 14,83 s och standardavvikelsen cirka 0,65 s.

b) Mindre standardavvikelse betyder att värdena ligger närmare medelvärdet. Jämför 0,65 s med 1,1 s.

**Svar:** I den första klassen, eftersom standardavvikelsen är minst där.
:::
:::

::: variant barn
**På en förskoleavdelning sov de åtta barnen så här många timmar en natt: 11,0, 10,5, 12,0, 11,5, 10,0, 11,5, 12,5, 11,0.<br>a) Beräkna medelvärdet och standardavvikelsen.<br>b) På en annan avdelning var standardavvikelsen 0,5 h. På vilken avdelning var sömntiden jämnast?**

::: handskrift
typ: ma2a-stdvariant
variant: barn
:::

::: textlosning
a) Värdena skrivs in i GeoGebras kalkylblad, markeras och analyseras med *Envariabelanalys*. Under "Visa statistik" läser vi av medelvärdet och standardavvikelsen. Det är alla de åtta värdena som undersöks, så vi läser av $\sigma$.

$$ \text{medelvärde} = 11{,}25\ \mathrm{h} $$

$$ \sigma = 0{,}75\ \mathrm{h} $$

**Svar:** Medelvärdet är 11,25 h och standardavvikelsen cirka 0,75 h.

b) Mindre standardavvikelse betyder att värdena ligger närmare medelvärdet. Jämför 0,75 h med 0,5 h.

**Svar:** På den andra avdelningen, eftersom standardavvikelsen är minst där.
:::
:::

::: variant bygg
**En lärling kapade åtta reglar som skulle vara 2 400 mm långa. Längderna i mm blev 2 398, 2 403, 2 401, 2 395, 2 404, 2 399, 2 402 och 2 398.<br>a) Beräkna medelvärdet och standardavvikelsen.<br>b) Reglar från kapsågen har standardavvikelsen 1,2 mm. Vilka reglar har jämnast längd?**

::: handskrift
typ: ma2a-stdvariant
variant: bygg
:::

::: textlosning
a) Värdena skrivs in i GeoGebras kalkylblad, markeras och analyseras med *Envariabelanalys*. Under "Visa statistik" läser vi av medelvärdet och standardavvikelsen. Det är alla de åtta värdena som undersöks, så vi läser av $\sigma$.

$$ \text{medelvärde} = 2\,400{,}0\ \mathrm{mm} $$

$$ \sigma \approx 2{,}8\ \mathrm{mm} $$

**Svar:** Medelvärdet är 2 400,0 mm och standardavvikelsen cirka 2,8 mm.

b) Mindre standardavvikelse betyder att värdena ligger närmare medelvärdet. Jämför 2,8 mm med 1,2 mm.

**Svar:** Kapsågens reglar, eftersom standardavvikelsen är minst där.
:::
:::

::: variant el
**En elektriker mätte spänningen i åtta uttag i ett hus. Spänningen i volt var 229, 232, 231, 228, 235, 230, 233 och 230.<br>a) Beräkna medelvärdet och standardavvikelsen.<br>b) I ett annat hus var standardavvikelsen 3,5 V. I vilket hus var spänningen jämnast?**

::: handskrift
typ: ma2a-stdvariant
variant: el
:::

::: textlosning
a) Värdena skrivs in i GeoGebras kalkylblad, markeras och analyseras med *Envariabelanalys*. Under "Visa statistik" läser vi av medelvärdet och standardavvikelsen. Det är alla de åtta värdena som undersöks, så vi läser av $\sigma$.

$$ \text{medelvärde} = 231{,}0\ \mathrm{V} $$

$$ \sigma \approx 2{,}1\ \mathrm{V} $$

**Svar:** Medelvärdet är 231,0 V och standardavvikelsen cirka 2,1 V.

b) Mindre standardavvikelse betyder att värdena ligger närmare medelvärdet. Jämför 2,1 V med 3,5 V.

**Svar:** I det första huset, eftersom standardavvikelsen är minst där.
:::
:::

::: variant fordon
**En lastbilsförare skrev upp bränsleförbrukningen under åtta körningar. Förbrukningen i liter per 100 km var 6,8, 7,2, 6,5, 7,9, 7,1, 6,9, 7,4, 7,0.<br>a) Beräkna medelvärdet och standardavvikelsen.<br>b) För en annan förare var standardavvikelsen 0,9 l/100 km. Vilken förare hade jämnast förbrukning?**

::: handskrift
typ: ma2a-stdvariant
variant: fordon
:::

::: textlosning
a) Värdena skrivs in i GeoGebras kalkylblad, markeras och analyseras med *Envariabelanalys*. Under "Visa statistik" läser vi av medelvärdet och standardavvikelsen. Det är alla de åtta värdena som undersöks, så vi läser av $\sigma$.

$$ \text{medelvärde} = 7{,}10\ \mathrm{l/100\ km} $$

$$ \sigma \approx 0{,}39\ \mathrm{l/100\ km} $$

**Svar:** Medelvärdet är 7,10 l/100 km och standardavvikelsen cirka 0,39 l/100 km.

b) Mindre standardavvikelse betyder att värdena ligger närmare medelvärdet. Jämför 0,39 l/100 km med 0,9 l/100 km.

**Svar:** Den första föraren, eftersom standardavvikelsen är minst där.
:::
:::

::: variant frisor
**En frisör tog tid på åtta herrklippningar. Tiderna i minuter var 28, 32, 30, 35, 27, 31, 29 och 33.<br>a) Beräkna medelvärdet och standardavvikelsen.<br>b) För en kollega var standardavvikelsen 4,2 min. Vem har jämnast tider?**

::: handskrift
typ: ma2a-stdvariant
variant: frisor
:::

::: textlosning
a) Värdena skrivs in i GeoGebras kalkylblad, markeras och analyseras med *Envariabelanalys*. Under "Visa statistik" läser vi av medelvärdet och standardavvikelsen. Det är alla de åtta värdena som undersöks, så vi läser av $\sigma$.

$$ \text{medelvärde} \approx 30{,}6\ \mathrm{min} $$

$$ \sigma \approx 2{,}5\ \mathrm{min} $$

**Svar:** Medelvärdet är cirka 30,6 min och standardavvikelsen cirka 2,5 min.

b) Mindre standardavvikelse betyder att värdena ligger närmare medelvärdet. Jämför 2,5 min med 4,2 min.

**Svar:** Den första frisören, eftersom standardavvikelsen är minst där.
:::
:::

::: variant handel
**En butik räknade antalet kunder under åtta timmar en lördag. Antalet kunder per timme var 42, 38, 51, 45, 36, 48, 40 och 44.<br>a) Beräkna medelvärdet och standardavvikelsen.<br>b) I en annan butik var standardavvikelsen 8,5 kunder. I vilken butik var kundflödet jämnast?**

::: handskrift
typ: ma2a-stdvariant
variant: handel
:::

::: textlosning
a) Värdena skrivs in i GeoGebras kalkylblad, markeras och analyseras med *Envariabelanalys*. Under "Visa statistik" läser vi av medelvärdet och standardavvikelsen. Det är alla de åtta värdena som undersöks, så vi läser av $\sigma$.

$$ \text{medelvärde} = 43{,}0\ \mathrm{kunder} $$

$$ \sigma \approx 4{,}7\ \mathrm{kunder} $$

**Svar:** Medelvärdet är 43,0 kunder och standardavvikelsen cirka 4,7 kunder.

b) Mindre standardavvikelse betyder att värdena ligger närmare medelvärdet. Jämför 4,7 kunder med 8,5 kunder.

**Svar:** I den första butiken, eftersom standardavvikelsen är minst där.
:::
:::

::: variant hotell
**En städare på ett hotell tog tid på städningen av åtta rum. Tiderna i minuter var 24, 27, 22, 30, 25, 26, 23 och 28.<br>a) Beräkna medelvärdet och standardavvikelsen.<br>b) För en annan städare var standardavvikelsen 4,5 min. Vem har jämnast tider?**

::: handskrift
typ: ma2a-stdvariant
variant: hotell
:::

::: textlosning
a) Värdena skrivs in i GeoGebras kalkylblad, markeras och analyseras med *Envariabelanalys*. Under "Visa statistik" läser vi av medelvärdet och standardavvikelsen. Det är alla de åtta värdena som undersöks, så vi läser av $\sigma$.

$$ \text{medelvärde} \approx 25{,}6\ \mathrm{min} $$

$$ \sigma \approx 2{,}5\ \mathrm{min} $$

**Svar:** Medelvärdet är cirka 25,6 min och standardavvikelsen cirka 2,5 min.

b) Mindre standardavvikelse betyder att värdena ligger närmare medelvärdet. Jämför 2,5 min med 4,5 min.

**Svar:** Den första städaren, eftersom standardavvikelsen är minst där.
:::
:::

::: variant industri
**En operatör mätte diametern på åtta axlar från en svarv. Diametern i mm var 25,02, 24,98, 25,01, 25,00, 24,97, 25,03, 24,99, 25,00.<br>a) Beräkna medelvärdet och standardavvikelsen.<br>b) För en annan svarv var standardavvikelsen 0,04 mm. Vilken svarv ger jämnast axlar?**

::: handskrift
typ: ma2a-stdvariant
variant: industri
:::

::: textlosning
a) Värdena skrivs in i GeoGebras kalkylblad, markeras och analyseras med *Envariabelanalys*. Under "Visa statistik" läser vi av medelvärdet och standardavvikelsen. Det är alla de åtta värdena som undersöks, så vi läser av $\sigma$.

$$ \text{medelvärde} = 25{,}000\ \mathrm{mm} $$

$$ \sigma \approx 0{,}019\ \mathrm{mm} $$

**Svar:** Medelvärdet är 25,000 mm och standardavvikelsen cirka 0,019 mm.

b) Mindre standardavvikelse betyder att värdena ligger närmare medelvärdet. Jämför 0,019 mm med 0,04 mm.

**Svar:** Den första svarven, eftersom standardavvikelsen är minst där.
:::
:::

::: variant natur
**På en gård vägdes åtta ägg. Vikterna i gram var 58, 62, 55, 64, 60, 59, 61 och 57.<br>a) Beräkna medelvärdet och standardavvikelsen.<br>b) På en annan gård var standardavvikelsen 1,5 g. På vilken gård var äggen jämnast i vikt?**

::: handskrift
typ: ma2a-stdvariant
variant: natur
:::

::: textlosning
a) Värdena skrivs in i GeoGebras kalkylblad, markeras och analyseras med *Envariabelanalys*. Under "Visa statistik" läser vi av medelvärdet och standardavvikelsen. Det är alla de åtta värdena som undersöks, så vi läser av $\sigma$.

$$ \text{medelvärde} = 59{,}5\ \mathrm{g} $$

$$ \sigma \approx 2{,}7\ \mathrm{g} $$

**Svar:** Medelvärdet är 59,5 g och standardavvikelsen cirka 2,7 g.

b) Mindre standardavvikelse betyder att värdena ligger närmare medelvärdet. Jämför 2,7 g med 1,5 g.

**Svar:** På den andra gården, eftersom standardavvikelsen är minst där.
:::
:::

::: variant restaurang
**En kock vägde åtta portioner pasta. Vikterna i gram var 248, 262, 255, 240, 251, 258, 245 och 253.<br>a) Beräkna medelvärdet och standardavvikelsen.<br>b) För en annan kock var standardavvikelsen 3,5 g. Vilken kock lägger upp jämnast portioner?**

::: handskrift
typ: ma2a-stdvariant
variant: restaurang
:::

::: textlosning
a) Värdena skrivs in i GeoGebras kalkylblad, markeras och analyseras med *Envariabelanalys*. Under "Visa statistik" läser vi av medelvärdet och standardavvikelsen. Det är alla de åtta värdena som undersöks, så vi läser av $\sigma$.

$$ \text{medelvärde} = 251{,}5\ \mathrm{g} $$

$$ \sigma \approx 6{,}7\ \mathrm{g} $$

**Svar:** Medelvärdet är 251,5 g och standardavvikelsen cirka 6,7 g.

b) Mindre standardavvikelse betyder att värdena ligger närmare medelvärdet. Jämför 6,7 g med 3,5 g.

**Svar:** Den andra kocken, eftersom standardavvikelsen är minst där.
:::
:::

::: variant vvs
**En rörmokare mätte vattenflödet i åtta duschar i ett hus. Flödet i liter per minut var 9,5, 10,2, 8,8, 11,0, 9,9, 10,4, 9,1, 10,1.<br>a) Beräkna medelvärdet och standardavvikelsen.<br>b) I ett annat hus var standardavvikelsen 0,3 l/min. I vilket hus var flödet jämnast?**

::: handskrift
typ: ma2a-stdvariant
variant: vvs
:::

::: textlosning
a) Värdena skrivs in i GeoGebras kalkylblad, markeras och analyseras med *Envariabelanalys*. Under "Visa statistik" läser vi av medelvärdet och standardavvikelsen. Det är alla de åtta värdena som undersöks, så vi läser av $\sigma$.

$$ \text{medelvärde} \approx 9{,}88\ \mathrm{l/min} $$

$$ \sigma \approx 0{,}67\ \mathrm{l/min} $$

**Svar:** Medelvärdet är cirka 9,88 l/min och standardavvikelsen cirka 0,67 l/min.

b) Mindre standardavvikelse betyder att värdena ligger närmare medelvärdet. Jämför 0,67 l/min med 0,3 l/min.

**Svar:** I det andra huset, eftersom standardavvikelsen är minst där.
:::
:::

::: variant vard
**En undersköterska mätte vilopulsen hos åtta patienter. Pulsen i slag per minut var 64, 72, 58, 80, 69, 75, 66 och 71.<br>a) Beräkna medelvärdet och standardavvikelsen.<br>b) På en annan avdelning var standardavvikelsen 12 slag/min. På vilken avdelning var pulsen jämnast?**

::: handskrift
typ: ma2a-stdvariant
variant: vard
:::

::: textlosning
a) Värdena skrivs in i GeoGebras kalkylblad, markeras och analyseras med *Envariabelanalys*. Under "Visa statistik" läser vi av medelvärdet och standardavvikelsen. Det är alla de åtta värdena som undersöks, så vi läser av $\sigma$.

$$ \text{medelvärde} \approx 69{,}4\ \mathrm{slag/min} $$

$$ \sigma \approx 6{,}4\ \mathrm{slag/min} $$

**Svar:** Medelvärdet är cirka 69,4 slag/min och standardavvikelsen cirka 6,4 slag/min.

b) Mindre standardavvikelse betyder att värdena ligger närmare medelvärdet. Jämför 6,4 slag/min med 12 slag/min.

**Svar:** På den första avdelningen, eftersom standardavvikelsen är minst där.
:::
:::
:::

::: exempel "Exempel 3 — Stickprov"
hjälpmedel: geogebra
**Ett bageri bakar 200 limpor om dagen. För att kontrollera vikten väger bagaren 6 av dagens limpor: 498, 505, 492, 510, 501 och 496 g. Bestäm standardavvikelsen.**

::: handskrift
typ: ma2a-stickprov
:::

::: textlosning
Bagaren väger bara 6 av 200 limpor. Det är ett **stickprov**, så vi
läser av $s$ i GeoGebra.

$$
s = 6{,}470\ldots \approx 6{,}5\ \mathrm{g}
$$

**Svar:** Cirka 6,5 g

(Om alla 200 limpor hade vägts hade vi läst av $\sigma$ i stället. För
just de här sex värdena är $\sigma \approx 5{,}9\ \mathrm{g}$.)
:::
:::

::: sammanfattning "Sammanfattning"
::: sampunkt "Standardavvikelse"
- Hur mycket värdena i genomsnitt avviker från medelvärdet.
- Liten: jämnt, samlat. Stor: utspritt.
- Alla värden lika: 0.
:::

::: sampunkt "Två beteckningar"
- $\sigma$: totalundersökning, alla undersöks.
- $s$: stickprov, en del undersöks.
- Inget sägs: använd $\sigma$.
:::

::: sampunkt "GeoGebra"
- Kalkylblad, markera värdena.
- *Envariabelanalys*, "Visa statistik".
- Läs av medelvärdet och $\sigma$ eller $s$.
:::

::: sampunkt "Jämföra spridning"
- Samma medelvärde, olika spridning är vanligt.
- Minst standardavvikelse: jämnast resultat.
:::
:::
