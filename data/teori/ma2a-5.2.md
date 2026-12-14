---
id: ma2a-5.2
title: Spridningsmått, percentiler och lådagram
course: Matematik nivå 2a
chapter: Statistik
chapterNumber: 5
section: '5.2'
---

# Spridningsmått, percentiler och lådagram

Två datamängder kan ha samma medelvärde men ändå se helt olika ut: i den
ena ligger alla värden nära varandra, i den andra är de utspridda. Ett
**spridningsmått** beskriver hur utspridda värdena är.

::: formel "Variationsbredd"
$$
\text{variationsbredd} = \text{högsta värdet} - \text{lägsta värdet}
$$

Variationsbredden beror bara på de två mest extrema värdena.
:::

## Kvartiler

Medianen delar värdena i storleksordning i två lika stora halvor.
**Kvartilerna** delar dem i fyra delar med lika många värden i varje.

- **Nedre kvartilen** $Q_1$ är medianen av den nedre halvan.
- **Medianen** kallas ibland $Q_2$.
- **Övre kvartilen** $Q_3$ är medianen av den övre halvan.

Är antalet värden udda räknas medianen inte med i någon av halvorna.

::: formel "Kvartilavstånd"
$$
\text{kvartilavstånd} = Q_3 - Q_1
$$

Kvartilavståndet är bredden på de mittersta 50 % av värdena. Det påverkas
inte av extremvärden.
:::

## Lådagram

Ett **lådagram** ritas ur fem tal: lägsta värdet, $Q_1$, medianen, $Q_3$
och högsta värdet. Lådan går från $Q_1$ till $Q_3$ och har ett streck vid
medianen. Strecken ut från lådan går till lägsta och högsta värdet. Varje
del, de två strecken och lådans två halvor, innehåller 25 % av värdena.

::: figur
<svg viewBox="-7 5 408 69" width="596" height="101" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="Lådagram för värdena: lägsta värdet 3, nedre kvartil 6, median 10, övre kvartil 15 och högsta värdet 22."><line x1="48" y1="20" x2="96" y2="20" stroke="#1f2530" stroke-width="1.5"/><line x1="240" y1="20" x2="352" y2="20" stroke="#1f2530" stroke-width="1.5"/><line x1="48" y1="12" x2="48" y2="28" stroke="#1f2530" stroke-width="1.5"/><line x1="352" y1="12" x2="352" y2="28" stroke="#1f2530" stroke-width="1.5"/><rect x="96" y="8" width="144" height="24" fill="#8fb8d8" stroke="#1f2530" stroke-width="1.5"/><line x1="160" y1="8" x2="160" y2="32" stroke="#1f2530" stroke-width="2"/><line x1="0" y1="50" x2="390" y2="50" stroke="#1f2530" stroke-width="1.4"/><polygon points="398,50 388,45.5 388,54.5" fill="#1f2530"/><line x1="0" y1="46" x2="0" y2="54" stroke="#1f2530" stroke-width="1.2"/><text x="0" y="68" font-size="12" text-anchor="middle" fill="#1f2530">0</text><line x1="32" y1="46" x2="32" y2="54" stroke="#1f2530" stroke-width="1.2"/><text x="32" y="68" font-size="12" text-anchor="middle" fill="#1f2530">2</text><line x1="64" y1="46" x2="64" y2="54" stroke="#1f2530" stroke-width="1.2"/><text x="64" y="68" font-size="12" text-anchor="middle" fill="#1f2530">4</text><line x1="96" y1="46" x2="96" y2="54" stroke="#1f2530" stroke-width="1.2"/><text x="96" y="68" font-size="12" text-anchor="middle" fill="#1f2530">6</text><line x1="128" y1="46" x2="128" y2="54" stroke="#1f2530" stroke-width="1.2"/><text x="128" y="68" font-size="12" text-anchor="middle" fill="#1f2530">8</text><line x1="160" y1="46" x2="160" y2="54" stroke="#1f2530" stroke-width="1.2"/><text x="160" y="68" font-size="12" text-anchor="middle" fill="#1f2530">10</text><line x1="192" y1="46" x2="192" y2="54" stroke="#1f2530" stroke-width="1.2"/><text x="192" y="68" font-size="12" text-anchor="middle" fill="#1f2530">12</text><line x1="224" y1="46" x2="224" y2="54" stroke="#1f2530" stroke-width="1.2"/><text x="224" y="68" font-size="12" text-anchor="middle" fill="#1f2530">14</text><line x1="256" y1="46" x2="256" y2="54" stroke="#1f2530" stroke-width="1.2"/><text x="256" y="68" font-size="12" text-anchor="middle" fill="#1f2530">16</text><line x1="288" y1="46" x2="288" y2="54" stroke="#1f2530" stroke-width="1.2"/><text x="288" y="68" font-size="12" text-anchor="middle" fill="#1f2530">18</text><line x1="320" y1="46" x2="320" y2="54" stroke="#1f2530" stroke-width="1.2"/><text x="320" y="68" font-size="12" text-anchor="middle" fill="#1f2530">20</text><line x1="352" y1="46" x2="352" y2="54" stroke="#1f2530" stroke-width="1.2"/><text x="352" y="68" font-size="12" text-anchor="middle" fill="#1f2530">22</text><line x1="384" y1="46" x2="384" y2="54" stroke="#1f2530" stroke-width="1.2"/><text x="384" y="68" font-size="12" text-anchor="middle" fill="#1f2530">24</text></svg>

Lådagram för 3, 5, 6, 8, 9, 10, 12, 13, 15, 18, 22 (exempel 1).
:::

## Percentiler

**Percentiler** delar värdena i hundradelar. Den 90:e percentilen,
$p_{90}$, är det värde som 90 % av värdena är lägre än. Ligger ett barns
längd på den 75:e percentilen är 75 % av jämnåriga barn kortare.
Kvartilerna är alltså percentiler: $Q_1 = p_{25}$, medianen $= p_{50}$ och
$Q_3 = p_{75}$.

::: exempel "Exempel 1 — Kvartiler och spridningsmått"
hjälpmedel: utan
**Bestäm medianen, kvartilerna, variationsbredden och kvartilavståndet för värdena 3, 5, 6, 8, 9, 10, 12, 13, 15, 18 och 22.**

::: handskrift
typ: ma2a-kvartiler
:::

::: textlosning
Värdena står i storleksordning, och de är 11. Medianen är det sjätte
värdet, 10.

Den nedre halvan är 3, 5, 6, 8, 9. Dess median är $Q_1 = 6$.
Den övre halvan är 12, 13, 15, 18, 22. Dess median är $Q_3 = 15$.

$$
\text{variationsbredd} = 22 - 3 = 19
$$

$$
\text{kvartilavstånd} = 15 - 6 = 9
$$

**Svar:** Medianen 10, $Q_1 = 6$, $Q_3 = 15$, variationsbredden 19 och kvartilavståndet 9.
:::
:::

::: exempel "Exempel 2 — Jämför två lådagram"
hjälpmedel: utan
**Lådagrammen visar resultaten på ett prov i två klasser.**

::: figur
<svg viewBox="-54 5 487 115" width="664" height="157" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="Två lådagram över provresultat. Klass A: lägsta 8, nedre kvartil 14, median 18, övre kvartil 22, högsta 28. Klass B: lägsta 4, nedre kvartil 10, median 19, övre kvartil 26, högsta 30."><line x1="104" y1="20" x2="182" y2="20" stroke="#1f2530" stroke-width="1.5"/><line x1="286" y1="20" x2="364" y2="20" stroke="#1f2530" stroke-width="1.5"/><line x1="104" y1="12" x2="104" y2="28" stroke="#1f2530" stroke-width="1.5"/><line x1="364" y1="12" x2="364" y2="28" stroke="#1f2530" stroke-width="1.5"/><rect x="182" y="8" width="104" height="24" fill="#8fb8d8" stroke="#1f2530" stroke-width="1.5"/><line x1="234" y1="8" x2="234" y2="32" stroke="#1f2530" stroke-width="2"/><text x="-10" y="24.5" font-size="13" text-anchor="end" fill="#1f2530">Klass A</text><line x1="52" y1="66" x2="130" y2="66" stroke="#1f2530" stroke-width="1.5"/><line x1="338" y1="66" x2="390" y2="66" stroke="#1f2530" stroke-width="1.5"/><line x1="52" y1="58" x2="52" y2="74" stroke="#1f2530" stroke-width="1.5"/><line x1="390" y1="58" x2="390" y2="74" stroke="#1f2530" stroke-width="1.5"/><rect x="130" y="54" width="208" height="24" fill="#8fb8d8" stroke="#1f2530" stroke-width="1.5"/><line x1="247" y1="54" x2="247" y2="78" stroke="#1f2530" stroke-width="2"/><text x="-10" y="70.5" font-size="13" text-anchor="end" fill="#1f2530">Klass B</text><line x1="0" y1="96" x2="422" y2="96" stroke="#1f2530" stroke-width="1.4"/><polygon points="430,96 420,91.5 420,100.5" fill="#1f2530"/><line x1="0" y1="92" x2="0" y2="100" stroke="#1f2530" stroke-width="1.2"/><text x="0" y="114" font-size="12" text-anchor="middle" fill="#1f2530">0</text><line x1="52" y1="92" x2="52" y2="100" stroke="#1f2530" stroke-width="1.2"/><text x="52" y="114" font-size="12" text-anchor="middle" fill="#1f2530">4</text><line x1="104" y1="92" x2="104" y2="100" stroke="#1f2530" stroke-width="1.2"/><text x="104" y="114" font-size="12" text-anchor="middle" fill="#1f2530">8</text><line x1="156" y1="92" x2="156" y2="100" stroke="#1f2530" stroke-width="1.2"/><text x="156" y="114" font-size="12" text-anchor="middle" fill="#1f2530">12</text><line x1="208" y1="92" x2="208" y2="100" stroke="#1f2530" stroke-width="1.2"/><text x="208" y="114" font-size="12" text-anchor="middle" fill="#1f2530">16</text><line x1="260" y1="92" x2="260" y2="100" stroke="#1f2530" stroke-width="1.2"/><text x="260" y="114" font-size="12" text-anchor="middle" fill="#1f2530">20</text><line x1="312" y1="92" x2="312" y2="100" stroke="#1f2530" stroke-width="1.2"/><text x="312" y="114" font-size="12" text-anchor="middle" fill="#1f2530">24</text><line x1="364" y1="92" x2="364" y2="100" stroke="#1f2530" stroke-width="1.2"/><text x="364" y="114" font-size="12" text-anchor="middle" fill="#1f2530">28</text><line x1="416" y1="92" x2="416" y2="100" stroke="#1f2530" stroke-width="1.2"/><text x="416" y="114" font-size="12" text-anchor="middle" fill="#1f2530">32</text><text x="430" y="88" font-size="12" text-anchor="end" fill="#1f2530">poäng</text></svg>
:::

**a) Bestäm medianen för båda klasserna.<br>b) Bestäm kvartilavståndet för båda klasserna.<br>c) I vilken klass är spridningen störst?<br>d) Hur stor andel av eleverna i klass A fick minst 14 poäng?**

::: handskrift
typ: ma2a-ladjamfor
:::

::: textlosning
a) Medianen är strecket i lådan.

**Svar:** Klass A 18 poäng och klass B 19 poäng.

b) Lådan går från $Q_1$ till $Q_3$:

$$
\text{klass A: } 22 - 14 = 8 \qquad \text{klass B: } 26 - 10 = 16
$$

**Svar:** Klass A 8 poäng och klass B 16 poäng.

c) Klass B har både större kvartilavstånd, 16 mot 8, och större
variationsbredd, $30 - 4 = 26$ mot $28 - 8 = 20$.

**Svar:** I klass B.

d) 14 poäng är nedre kvartilen i klass A. Under den ligger 25 % av
eleverna, så 75 % fick minst 14 poäng.

**Svar:** 75 %
:::
:::

::: exempel "Exempel 3 — Percentiler"
hjälpmedel: utan
**I en friidrottsklubb hoppade 20 ungdomar längdhopp. Längderna i cm var, i storleksordning,<br>312, 330, 338, 345, 351, 356, 360, 362, 368, 371, 375, 380, 384, 390, 396, 402, 418, 441, 452, 470.<br>a) Elias hopp ligger på den 75:e percentilen. Vad betyder det?<br>b) Hur långt behövde man hoppa för att höra till de 10 % längsta hoppen?**

::: handskrift
typ: ma2a-percentil
:::

::: textlosning
a) Att hoppet ligger på den 75:e percentilen betyder att 75 % av hoppen
är kortare än Elias hopp.

**Svar:** 75 % av ungdomarna hoppade kortare än Elias.

b) 10 % av 20 hopp är

$$
0{,}10 \cdot 20 = 2
$$

De 10 % längsta är alltså de två längsta, 452 cm och 470 cm. Det
näst längsta hoppet, 452 cm, är gränsen.

**Svar:** Minst 452 cm
:::
:::

::: sammanfattning "Sammanfattning"
::: sampunkt "Variationsbredd"
- Högsta minus lägsta.
- Påverkas av extremvärden.
:::

::: sampunkt "Kvartiler"
- $Q_1$: median av nedre halvan.
- $Q_3$: median av övre halvan.
- Kvartilavstånd $= Q_3 - Q_1$.
:::

::: sampunkt "Lådagram"
- Lägsta, $Q_1$, median, $Q_3$, högsta.
- Varje del rymmer 25 %.
- Bredare låda: större spridning.
:::

::: sampunkt "Percentiler"
- $p_{90}$: 90 % av värdena är lägre.
- $Q_1 = p_{25}$, median $= p_{50}$, $Q_3 = p_{75}$.
:::
:::
