---
id: ma3c-1.4
title: Addition och subtraktion av rationella uttryck
course: Matematik fortsättning nivå 1c
chapter: Rationella uttryck och gränsvärden
chapterNumber: 1
section: '1.4'
---

# Addition och subtraktion av rationella uttryck

Rationella uttryck adderas och subtraheras på samma sätt som vanliga bråk.
Termerna måste ha **samma nämnare**. I det här avsnittet övar vi först på det,
och sedan löser vi ekvationer som innehåller rationella uttryck.

## Addera och subtrahera rationella uttryck

Har termerna samma nämnare adderar eller subtraherar vi täljarna och behåller
nämnaren. Har de olika nämnare förlänger vi dem först, så att nämnarna blir lika.
Vi gör termerna **liknämniga**.

::: exempel "Exempel 1 — Samma nämnare och olika nämnare (Mellan)"
hjälpmedel: utan
**Förenkla så långt som möjligt<br>a)&nbsp;$\dfrac{5x^2}{x - 2} + \dfrac{7}{x - 2}$&emsp;&emsp;b)&nbsp;$\dfrac{8x}{x + 3} - \dfrac{5x - 9}{x}$**

::: handskrift
typ: forenklarationella
:::

::: textlosning
**a)** Termerna har samma nämnare, så vi adderar täljarna:

$$
\frac{5x^2}{x - 2} + \frac{7}{x - 2} = \frac{5x^2 + 7}{x - 2}
$$

Täljaren $5x^2 + 7$ går inte att faktorisera, så uttrycket kan inte förkortas.

**Svar:** $\dfrac{5x^2 + 7}{x - 2}$

**b)** Här är nämnarna olika. Vi förlänger den första termen med $x$ och den andra
med $(x + 3)$. Då får båda nämnaren $x(x + 3)$:

$$
\frac{8x}{x + 3} - \frac{5x - 9}{x} = \frac{8x \cdot x}{x(x + 3)} - \frac{(5x - 9)(x + 3)}{x(x + 3)}
$$

Nu kan vi skriva allt på ett gemensamt bråkstreck:

$$
\frac{8x^2 - (5x - 9)(x + 3)}{x(x + 3)}
$$

Nu förenklar vi täljaren. **Hela** produkten ska subtraheras, så den får stå kvar
i en parentes när vi har utvecklat den:

$$
8x^2 - (5x - 9)(x + 3) = 8x^2 - (5x^2 + 15x - 9x - 27)
$$

Minustecknet framför parentesen gör att alla tecken i den ändras när parentesen
tas bort:

$$
8x^2 - 5x^2 - 15x + 9x + 27 = 3x^2 - 6x + 27
$$

Vi bryter ut 3 för att se om bråket kan förkortas:

$$
3x^2 - 6x + 27 = 3(x^2 - 2x + 9)
$$

Kan $x^2 - 2x + 9$ också faktoriseras? Vi undersöker nollställena:

$$
x^2 - 2x + 9 = 0
$$

*pq*-formeln med $p = -2$ och $q = 9$ ger

$$
x = 1 \pm \sqrt{1 - 9}
$$

$$
x = 1 \pm \sqrt{-8}
$$

Talet under rottecknet är negativt, så reella nollställen saknas. Uttrycket
$x^2 - 2x + 9$ kan därför inte faktoriseras, och bråket kan inte förkortas.

**Svar:** $\dfrac{3(x^2 - 2x + 9)}{x(x + 3)}$
:::
:::

### Välj den minsta gemensamma nämnaren

Det går alltid att förlänga varje term med den andra termens nämnare. Men ibland
har nämnarna redan en faktor gemensam, och då räcker det med en mindre nämnare.
Den **minsta gemensamma nämnaren (MGN)** innehåller alla faktorer som finns i
nämnarna, men inga onödiga. För att se faktorerna måste vi faktorisera nämnarna
först.

::: tips "Så adderar och subtraherar du"
1. **Faktorisera nämnarna** och bestäm MGN.
2. **Förläng** varje term så att nämnaren blir MGN.
3. **Skriv allt på ett bråkstreck.** Sätt parentes om en täljare som subtraheras.
4. **Förenkla täljaren** och faktorisera den. Förkorta om det går.
:::

::: exempel "Exempel 2 — Faktorisera nämnarna först (Mellan)"
hjälpmedel: utan
**Förenkla $\dfrac{3}{x - 5} - \dfrac{30}{x^2 - 25}$ så långt som möjligt.**

::: handskrift
typ: mgnfaktorisera
:::

::: textlosning
Nämnaren $x^2 - 25$ kan faktoriseras med konjugatregeln:

$$
\frac{3}{x - 5} - \frac{30}{x^2 - 25} = \frac{3}{x - 5} - \frac{30}{(x + 5)(x - 5)}
$$

Den andra nämnaren innehåller redan faktorn $(x - 5)$. MGN är därför
$(x + 5)(x - 5)$, och bara den första termen behöver förlängas, med $(x + 5)$:

$$
\frac{3(x + 5)}{(x + 5)(x - 5)} - \frac{30}{(x + 5)(x - 5)}
$$

Vi skriver allt på ett bråkstreck:

$$
\frac{3(x + 5) - 30}{(x + 5)(x - 5)}
$$

Nu förenklar vi täljaren och bryter ut 3:

$$
3(x + 5) - 30 = 3x + 15 - 30
$$

$$
3x + 15 - 30 = 3x - 15 = 3(x - 5)
$$

Faktorn $(x - 5)$ finns i både täljaren och nämnaren. Vi förkortar med den:

$$
\frac{3(x - 5)}{(x + 5)(x - 5)} = \frac{3}{x + 5}
$$

**Svar:** $\dfrac{3}{x + 5}$
:::
:::

## Lösa ekvationer med rationella uttryck

Ett rationellt uttryck är inte definierat när nämnaren är 0. I en ekvation tar vi
därför först reda på vilka värden på $x$ som gör någon nämnare till 0. De värdena
kan aldrig vara lösningar. Sedan löser vi ekvationen med någon av de här två
metoderna.

::: tips "Två metoder för ekvationer med rationella uttryck"
1. **Multiplicera med MGN.** Multiplicera varje term i båda led med MGN. Då kan
   alla nämnare förkortas bort.
2. **Gör liknämnigt.** Skriv termerna på ett gemensamt bråkstreck. Multiplicera
   sedan båda led med nämnaren.

Kontrollera till sist att lösningarna är tillåtna.
:::

Varför måste lösningarna kontrolleras? När vi multiplicerar båda led med ett
uttryck som innehåller $x$ kan det uttrycket vara 0 för något $x$. Då blir båda led
0, även om de inte var lika från början. Den nya ekvationen kan alltså ha en rot som
inte löser den ursprungliga ekvationen. En sådan rot kallas en **falsk rot**, och den
förkastas.

::: exempel "Exempel 3 — Lös ekvationerna (Mellan)"
hjälpmedel: utan
**Lös ekvationerna<br>a)&nbsp;$\dfrac{x}{2} - \dfrac{x}{8} = 24$&emsp;&emsp;b)&nbsp;$\dfrac{1}{3} + \dfrac{2}{x - 3} = 1$&emsp;&emsp;c)&nbsp;$\dfrac{x}{x - 1} = \dfrac{2x}{x^2 - 1}$**

::: handskrift
typ: rationellaekvationer
:::

::: textlosning
**a)** Ingen nämnare innehåller $x$, så alla värden på $x$ är tillåtna.

*Metod 1: Multiplicera med MGN.* MGN till 2 och 8 är 8. Vi multiplicerar båda led
med 8:

$$
\frac{x \cdot \boldsymbol{8}}{2} - \frac{x \cdot \boldsymbol{8}}{8} = 24 \cdot \boldsymbol{8}
$$

$$
4x - x = 192
$$

$$
3x = 192
$$

Vi dividerar båda led med 3:

$$
\frac{3x}{\boldsymbol{3}} = \frac{192}{\boldsymbol{3}}
$$

$$
x = 64
$$

*Metod 2: Gör liknämnigt.* Vi förlänger den första termen med 4:

$$
\frac{4x}{8} - \frac{x}{8} = 24
$$

$$
\frac{3x}{8} = 24
$$

Vi multiplicerar båda led med 8:

$$
\frac{3x \cdot \boldsymbol{8}}{8} = 24 \cdot \boldsymbol{8}
$$

$$
3x = 192
$$

Det är samma ekvation som i metod 1, så även nu blir $x = 64$.

Kontroll av $x = 64$:

$$
\mathrm{VL} = \frac{64}{2} - \frac{64}{8} = 32 - 8 = 24 = \mathrm{HL}
$$

Det stämmer.

**Svar:** $x = 64$

**b)** Nämnaren $x - 3$ är 0 när $x = 3$, så $x \neq 3$. Vi multiplicerar båda led
med MGN, som är $3(x - 3)$:

$$
\frac{1 \cdot \boldsymbol{3(x - 3)}}{3} + \frac{2 \cdot \boldsymbol{3(x - 3)}}{x - 3} = 1 \cdot \boldsymbol{3(x - 3)}
$$

I den första termen förkortar vi med 3 och i den andra med $(x - 3)$:

$$
x - 3 + 6 = 3(x - 3)
$$

$$
x + 3 = 3x - 9
$$

Vi subtraherar $x$ från båda led:

$$
3 = 2x - 9
$$

Vi adderar 9 till båda led:

$$
12 = 2x
$$

Vi dividerar båda led med 2:

$$
x = 6
$$

Värdet 6 är tillåtet, eftersom $x \neq 3$.

Kontroll av $x = 6$:

$$
\mathrm{VL} = \frac{1}{3} + \frac{2}{6 - 3} = \frac{1}{3} + \frac{2}{3} = 1 = \mathrm{HL}
$$

Det stämmer.

**Svar:** $x = 6$

**c)** Vi faktoriserar nämnaren $x^2 - 1$ med konjugatregeln:

$$
\frac{x}{x - 1} = \frac{2x}{(x + 1)(x - 1)}
$$

Nämnarna är 0 när $x = 1$ och när $x = -1$, så $x \neq 1$ och $x \neq -1$. Vi
multiplicerar båda led med MGN, som är $(x + 1)(x - 1)$:

$$
\frac{x \cdot \boldsymbol{(x + 1)(x - 1)}}{x - 1} = \frac{2x \cdot \boldsymbol{(x + 1)(x - 1)}}{(x + 1)(x - 1)}
$$

Vi förkortar:

$$
x(x + 1) = 2x
$$

$$
x^2 + x = 2x
$$

Vi subtraherar $2x$ från båda led:

$$
x^2 - x = 0
$$

Vi bryter ut $x$:

$$
x(x - 1) = 0
$$

Nollproduktmetoden ger

$$
x_1 = 0
$$

$$
x_2 = 1
$$

Men $x = 1$ är inte tillåtet, för då är nämnarna 0. Det är en falsk rot, som
förkastas.

Kontroll av $x = 0$: $\mathrm{VL} = \dfrac{0}{0 - 1} = 0$ och $\mathrm{HL} = \dfrac{2 \cdot 0}{0 - 1} = 0$. Det stämmer.

**Svar:** $x = 0$
:::
:::

I c) är det frestande att börja med att dividera båda led med $x$. Men då försvinner
lösningen $x = 0$. Dividera aldrig med ett uttryck som kan vara 0. Samla i stället
allt i ena ledet och faktorisera.

::: sammanfattning "Sammanfattning"

::: sampunkt "Addera och subtrahera"
- **Samma nämnare:** addera eller subtrahera täljarna och behåll nämnaren.
- **Olika nämnare:** förläng först, så att termerna blir liknämniga.
- Sätt **parentes** om en täljare som subtraheras, så att alla tecken i den ändras.
:::

::: sampunkt "Minsta gemensamma nämnaren"
- **MGN** innehåller alla faktorer i nämnarna, men inga onödiga.
- Faktorisera nämnarna först: MGN till $x - 5$ och $x^2 - 25$ är $(x + 5)(x - 5)$.
- Faktorisera täljaren till sist och förkorta om det går.
:::

::: sampunkt "Två metoder för ekvationer"
1. **Multiplicera med MGN:** alla nämnare förkortas bort.
2. **Gör liknämnigt:** skriv på ett bråkstreck och multiplicera båda led med nämnaren.
:::

::: sampunkt "Tillåtna värden"
- Värden på $x$ som gör en nämnare till 0 är aldrig lösningar. Bestäm dem först.
- En **falsk rot** löser den nya ekvationen men inte den ursprungliga. Den förkastas.
- Dividera aldrig båda led med ett uttryck som kan vara 0.
:::

:::
