---
id: ma2c-6.1
title: Lägesmått
course: Matematik nivå 2c
chapter: Statistik
chapterNumber: 6
section: '6.1'
---

# Lägesmått

En klass har skrivit ett prov. Hur gick det? Det blir svårt att överblicka
trettio resultat på en gång. Ett enda tal som visar ungefär var värdena ligger
säger mer. Ett sådant tal kallas **lägesmått**. De vanligaste lägesmåtten är
medelvärde, median och typvärde.

::: formel "Medelvärde"
$$
\text{medelvärdet} = \frac{\text{summan av värdena}}{\text{antalet värden}}
$$
:::

**Medianen** är värdet i mitten när alla värden står i storleksordning. Är
antalet värden jämnt står två värden i mitten. Medianen är då medelvärdet av de
två. För värdena 3, 5, 8 och 10 är medianen $\dfrac{5 + 8}{2} = 6{,}5$.

**Typvärdet** är det värde som förekommer flest gånger. Det kan användas även
när materialet inte består av tal, till exempel favoritfärger eller bilmärken.

::: exempel "Exempel 1 — Tre lägesmått (Grund)"
hjälpmedel: utan
**Åldern på personerna i ett klassrum är 16, 17, 61, 16, 16, 18 och 17 år.
Bestäm<br>a) medelvärdet&emsp;&emsp;b) medianen&emsp;&emsp;c) typvärdet**

::: handskrift
typ: lagesmatt
:::

::: textlosning
**a)** Vi adderar åldrarna:

$$
\begin{aligned}
&16 + 17 + 61 + 16 \\
&+ 16 + 18 + 17 \\
&= 161
\end{aligned}
$$

Medelvärdet är summan dividerad med antalet personer, som är 7:

$$
\text{medelvärdet} = \frac{161}{7} = 23
$$

**Svar:** 23 år

**b)** Vi skriver åldrarna i storleksordning. Av sju värden står det fjärde i
mitten, med tre värden på var sida:

$$
16,\ 16,\ 16,\ \boldsymbol{17},\ 17,\ 18,\ 61
$$

**Svar:** 17 år

**c)** Åldern 16 år förekommer tre gånger. Ingen annan ålder förekommer så ofta.

**Svar:** 16 år
:::
:::

## Vilket lägesmått ska man välja?

Medelvärdet beror på storleken hos alla värden. Därför kan ett enda värde som
ligger långt från de andra, ett **extremvärde**, ändra medelvärdet mycket.
Medianen beror bara på vilket värde som står i mitten och påverkas nästan inte
alls.

- **Medelvärdet** passar när värdena är ganska jämnt fördelade.
- **Medianen** passar när fördelningen är **sned**, det vill säga när enstaka
  värden är mycket större eller mycket mindre än de andra.
- **Typvärdet** passar när man vill veta vad som är vanligast, eller när
  materialet inte består av tal.

::: exempel "Exempel 2 — Vilket lägesmått är lämpligast? (Grund)"
hjälpmedel: utan
**Personerna i ett klassrum är 16, 16, 16, 17, 17, 18 och 61 år. Medelvärdet är
23 år och medianen är 17 år. Vilket av de två lägesmåtten beskriver gruppen
bäst? Motivera.**

::: handskrift
typ: lampligtlagesmatt
:::

::: textlosning
Sex av de sju personerna är mellan 16 och 18 år. Åldern 61 år är ett extremvärde
som drar upp medelvärdet till 23 år, och ingen i rummet är i närheten av den
åldern. Medianen, 17 år, är däremot nära åldern hos nästan alla.

**Svar:** Medianen, eftersom extremvärdet 61 drar upp medelvärdet
:::
:::

::: figur
<svg viewBox="0 0 206 126" width="299" height="183" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="En tallinje över ålder från 10 till 60 år med en prick för varje person. Sex prickar ligger samlade vid 16 till 18 år och en ligger ensam vid 61 år. Medianen 17 pekar mitt i samlingen. Medelvärdet 23 pekar på ett område utan prickar."><line x1="4" y1="84" x2="192" y2="84" stroke="#1f2530" stroke-width="1.4"/><polygon points="201,84 191,79.5 191,88.5" fill="#1f2530"/><line x1="8" y1="81" x2="8" y2="87" stroke="#1f2530" stroke-width="1.2"/><text x="10" y="102" font-size="13" text-anchor="middle" fill="#1f2530">10</text><line x1="40" y1="81" x2="40" y2="87" stroke="#1f2530" stroke-width="1.2"/><text x="40" y="102" font-size="13" text-anchor="middle" fill="#1f2530">20</text><line x1="72" y1="81" x2="72" y2="87" stroke="#1f2530" stroke-width="1.2"/><text x="72" y="102" font-size="13" text-anchor="middle" fill="#1f2530">30</text><line x1="104" y1="81" x2="104" y2="87" stroke="#1f2530" stroke-width="1.2"/><text x="104" y="102" font-size="13" text-anchor="middle" fill="#1f2530">40</text><line x1="136" y1="81" x2="136" y2="87" stroke="#1f2530" stroke-width="1.2"/><text x="136" y="102" font-size="13" text-anchor="middle" fill="#1f2530">50</text><line x1="168" y1="81" x2="168" y2="87" stroke="#1f2530" stroke-width="1.2"/><text x="168" y="102" font-size="13" text-anchor="middle" fill="#1f2530">60</text><text x="200" y="120" font-size="13" text-anchor="end" fill="#1f2530">ålder (år)</text><circle cx="27.2" cy="77" r="1.9" fill="#2563c9"/><circle cx="27.2" cy="72" r="1.9" fill="#2563c9"/><circle cx="27.2" cy="67" r="1.9" fill="#2563c9"/><circle cx="30.4" cy="77" r="1.9" fill="#2563c9"/><circle cx="30.4" cy="72" r="1.9" fill="#2563c9"/><circle cx="33.6" cy="77" r="1.9" fill="#2563c9"/><circle cx="171.2" cy="77" r="1.9" fill="#2563c9"/><text x="4" y="14" font-size="13" text-anchor="start" fill="#1f6b3a">median 17</text><line x1="30.4" y1="20" x2="30.4" y2="52" stroke="#1f6b3a" stroke-width="1.5"/><polygon points="30.4,60 26.4,51 34.4,51" fill="#1f6b3a"/><text x="53.6" y="36" font-size="13" text-anchor="start" fill="#b5283f">medelvärde 23</text><line x1="49.6" y1="26" x2="49.6" y2="72" stroke="#b5283f" stroke-width="1.5"/><polygon points="49.6,81 45.6,72 53.6,72" fill="#b5283f"/></svg>

Varje prick är en person i exempel 2. Medelvärdet hamnar i ett område där det
inte finns någon person.
:::

Löner är ett vanligt exempel på en sned fördelning. År 2025 var medellönen i
Sverige 42 900 kr i månaden, medan medianlönen var 38 300 kr, enligt
Statistiska centralbyrån. En mindre grupp med mycket höga löner drar upp
medelvärdet. Hälften av löntagarna tjänar mindre än medianlönen, så medianen
säger mer om vad en vanlig löntagare tjänar.

## Frekvenstabeller

Antalet gånger som ett värde förekommer kallas **frekvens**. Är tolv
elever i en klass 17 år gamla har åldern 17 år frekvensen 12. När samma värden
återkommer många gånger är det enklast att samla dem i en **frekvenstabell**.

::: exempel "Exempel 3 — Lägesmått ur en frekvenstabell (Mellan)"
hjälpmedel: utan
**Eleverna i en klass fick svara på hur många gånger de tränade förra veckan.
Bestäm<br>a) medelvärdet&emsp;&emsp;b) medianen&emsp;&emsp;c) typvärdet**

| Antal pass | 0 | 1 | 2 | 3 | 4 |
| --- | --- | --- | --- | --- | --- |
| **Frekvens** | 3 | 7 | 3 | 8 | 4 |

::: handskrift
typ: frekvenstabell
:::

::: textlosning
**a)** Frekvensen visar hur många elever som har svarat. De 8 elever som tränade
3 gånger har tillsammans tränat $8 \cdot 3 = 24$ gånger. Vi multiplicerar alltså
varje värde med sin frekvens och adderar:

$$
\begin{aligned}
&3 \cdot 0 + 7 \cdot 1 + 3 \cdot 2 \\
&+ 8 \cdot 3 + 4 \cdot 4 \\
&= 0 + 7 + 6 + 24 + 16 \\
&= 53
\end{aligned}
$$

Antalet elever är summan av frekvenserna:

$$
3 + 7 + 3 + 8 + 4 = 25
$$

Medelvärdet är summan dividerad med antalet:

$$
\text{medelvärdet} = \frac{53}{25} = 2{,}12
$$

**Svar:** 2,12 träningspass

**b)** Av 25 svar i storleksordning står nummer 13 i mitten, med 12 svar på var
sida. Vi räknar oss fram genom tabellen:

- svar 1 till 3 är 0 träningspass
- svar 4 till 10 är 1 träningspass
- svar 11 till 13 är 2 träningspass

Svar nummer 13 är alltså 2.

**Svar:** 2 träningspass

**c)** Den högsta frekvensen är 8, och den hör till 3 träningspass.

**Svar:** 3 träningspass
:::
:::

## Räkna baklänges från medelvärdet

Medelvärdet är summan dividerad med antalet. Multiplicerar vi båda led med
antalet får vi ett samband som ger summan när medelvärdet är känt.

::: formel "Summan ur medelvärdet"
$$
\text{summan} = \text{medelvärdet} \cdot \text{antalet}
$$
:::

::: exempel "Exempel 4 — En medlem slutar (Mellan)"
hjälpmedel: utan
**Medelåldern i en kör med 24 medlemmar är 35 år. En medlem som är 58 år slutar.
Vad blir medelåldern i kören då?**

::: handskrift
typ: kormedel
:::

::: textlosning
Vi känner inte till varje medlems ålder, men vi kan räkna ut summan av åldrarna:

$$
\text{summan} = \text{medelvärdet} \cdot \text{antalet} = 35 \cdot 24 = 840
$$

När medlemmen slutar minskar summan med 58, och 23 medlemmar är kvar:

$$
840 - 58 = 782
$$

$$
\text{medelvärdet} = \frac{782}{23} = 34
$$

Det är rimligt att medelåldern sjunker, eftersom den som slutar är äldre än 35 år.

**Svar:** 34 år
:::
:::

## Klasser och histogram

Ibland redovisas inte de exakta värdena utan bara hur många värden som finns i
olika intervall. Intervallen kallas **klasser**. Klassen $30 \leq x < 40$
innehåller alla värden från och med 30 upp till, men inte med, 40.

Klasserna kan redovisas i en tabell eller i ett **histogram**, ett diagram där
staplarna står tätt intill varandra. Stapelns höjd visar frekvensen.

När vi ska beräkna medelvärdet räknar vi som om alla värden i en klass ligger i
klassens mitt, **klassmitten**. Den är medelvärdet av klassens gränser. Klassen
$30 \leq x < 40$ har klassmitten $\dfrac{30 + 40}{2} = 35$. Resultatet blir en
uppskattning, eftersom vi inte känner till de exakta värdena.

::: exempel "Exempel 5 — Medelvärde ur ett histogram (Mellan)"
hjälpmedel: utan
**Histogrammet visar åldern hos personerna i ett väntrum. Beräkna medelåldern
med hjälp av klassmitterna.**

::: figur
<svg viewBox="0 0 208 190" width="302" height="276" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="Histogram över ålder i klasser om tio år från 20 till 100 år. Frekvenserna är i ordning 2, 4, 4, 5, 3, 1, 0 och 1."><line x1="18" y1="126" x2="192" y2="126" stroke="#d5dbe2" stroke-width="0.8"/><line x1="18" y1="104" x2="192" y2="104" stroke="#d5dbe2" stroke-width="0.8"/><line x1="18" y1="82" x2="192" y2="82" stroke="#d5dbe2" stroke-width="0.8"/><line x1="18" y1="60" x2="192" y2="60" stroke="#d5dbe2" stroke-width="0.8"/><line x1="18" y1="38" x2="192" y2="38" stroke="#d5dbe2" stroke-width="0.8"/><rect x="22" y="104" width="21" height="44" fill="#8fb8d8" stroke="#1f2530" stroke-width="1"/><rect x="43" y="60" width="21" height="88" fill="#8fb8d8" stroke="#1f2530" stroke-width="1"/><rect x="64" y="60" width="21" height="88" fill="#8fb8d8" stroke="#1f2530" stroke-width="1"/><rect x="85" y="38" width="21" height="110" fill="#8fb8d8" stroke="#1f2530" stroke-width="1"/><rect x="106" y="82" width="21" height="66" fill="#8fb8d8" stroke="#1f2530" stroke-width="1"/><rect x="127" y="126" width="21" height="22" fill="#8fb8d8" stroke="#1f2530" stroke-width="1"/><rect x="169" y="126" width="21" height="22" fill="#8fb8d8" stroke="#1f2530" stroke-width="1"/><line x1="18" y1="148" x2="198" y2="148" stroke="#1f2530" stroke-width="1.5"/><polygon points="206,148 196,143.5 196,152.5" fill="#1f2530"/><line x1="18" y1="148" x2="18" y2="24" stroke="#1f2530" stroke-width="1.5"/><polygon points="18,15 13.5,25 22.5,25" fill="#1f2530"/><line x1="22" y1="145" x2="22" y2="151" stroke="#1f2530" stroke-width="1.1"/><text x="22" y="166" font-size="13" text-anchor="middle" fill="#1f2530">20</text><line x1="43" y1="145" x2="43" y2="151" stroke="#1f2530" stroke-width="1.1"/><line x1="64" y1="145" x2="64" y2="151" stroke="#1f2530" stroke-width="1.1"/><text x="64" y="166" font-size="13" text-anchor="middle" fill="#1f2530">40</text><line x1="85" y1="145" x2="85" y2="151" stroke="#1f2530" stroke-width="1.1"/><line x1="106" y1="145" x2="106" y2="151" stroke="#1f2530" stroke-width="1.1"/><text x="106" y="166" font-size="13" text-anchor="middle" fill="#1f2530">60</text><line x1="127" y1="145" x2="127" y2="151" stroke="#1f2530" stroke-width="1.1"/><line x1="148" y1="145" x2="148" y2="151" stroke="#1f2530" stroke-width="1.1"/><text x="148" y="166" font-size="13" text-anchor="middle" fill="#1f2530">80</text><line x1="169" y1="145" x2="169" y2="151" stroke="#1f2530" stroke-width="1.1"/><line x1="190" y1="145" x2="190" y2="151" stroke="#1f2530" stroke-width="1.1"/><text x="190" y="166" font-size="13" text-anchor="middle" fill="#1f2530">100</text><text x="12" y="130.5" font-size="13" text-anchor="end" fill="#1f2530">1</text><text x="12" y="108.5" font-size="13" text-anchor="end" fill="#1f2530">2</text><text x="12" y="86.5" font-size="13" text-anchor="end" fill="#1f2530">3</text><text x="12" y="64.5" font-size="13" text-anchor="end" fill="#1f2530">4</text><text x="12" y="42.5" font-size="13" text-anchor="end" fill="#1f2530">5</text><text x="28" y="14" font-size="13" text-anchor="start" fill="#1f2530">frekvens</text><text x="204" y="184" font-size="13" text-anchor="end" fill="#1f2530">ålder (år)</text></svg>
:::

::: handskrift
typ: klassmitt
:::

::: textlosning
Vi läser av frekvenserna i histogrammet och bestämmer klassmitten för varje klass:

| Ålder (år) | Klassmitt | Frekvens |
| --- | --- | --- |
| $20 \leq x < 30$ | 25 | 2 |
| $30 \leq x < 40$ | 35 | 4 |
| $40 \leq x < 50$ | 45 | 4 |
| $50 \leq x < 60$ | 55 | 5 |
| $60 \leq x < 70$ | 65 | 3 |
| $70 \leq x < 80$ | 75 | 1 |
| $80 \leq x < 90$ | 85 | 0 |
| $90 \leq x < 100$ | 95 | 1 |

Summan av åldrarna får vi genom att multiplicera varje klassmitt med sin
frekvens och addera:

$$
\begin{aligned}
&2 \cdot 25 + 4 \cdot 35 + 4 \cdot 45 \\
&+ 5 \cdot 55 + 3 \cdot 65 + 1 \cdot 75 \\
&+ 0 \cdot 85 + 1 \cdot 95 \\
&= 1\,010
\end{aligned}
$$

Antalet personer är summan av frekvenserna:

$$
2 + 4 + 4 + 5 + 3 + 1 + 0 + 1 = 20
$$

$$
\text{medelvärdet} = \frac{1\,010}{20} = 50{,}5
$$

Det är rimligt, eftersom de flesta personerna är mellan 30 och 70 år.

**Svar:** 50,5 år
:::
:::

::: sammanfattning "Sammanfattning"

::: sampunkt "Tre lägesmått"
- **Medelvärde:** summan av värdena dividerad med antalet värden.
- **Median:** värdet i mitten när värdena står i storleksordning. Står två värden i mitten tar man medelvärdet av dem.
- **Typvärde:** det värde som förekommer flest gånger.
:::

::: sampunkt "Välja lägesmått"
- Ett **extremvärde** påverkar medelvärdet mycket men medianen nästan inte alls.
- Medianen passar när fördelningen är **sned**.
- Typvärdet fungerar även när materialet inte består av tal.
:::

::: sampunkt "Frekvens och summa"
- **Frekvens:** antalet gånger ett värde förekommer.
- Multiplicera varje värde med sin frekvens, addera och dividera med summan av frekvenserna.
- Baklänges: summan = medelvärdet · antalet.
:::

::: sampunkt "Klasser och histogram"
- **Klass:** ett intervall, till exempel $30 \leq x < 40$.
- **Klassmitt:** medelvärdet av klassens gränser, här 35.
- Räkna som om alla värden i klassen ligger i klassmitten. Medelvärdet blir en uppskattning.
:::

:::
