---
id: ma3c-1.7
title: Symbolhanterande hjälpmedel
course: Matematik fortsättning nivå 1c
chapter: Rationella uttryck och gränsvärden
chapterNumber: 1
section: '1.7'
---

# Symbolhanterande hjälpmedel

En räknare som inte bara kan hantera numeriska beräkningar (beräkningar med
tal), utan också kan hantera algebraiska uttryck (bokstavsuttryck),
kallas **symbolhanterande hjälpmedel**. Geogebra är ett exempel på ett
sådant hjälpmedel.

Symbolhanterande hjälpmedel kan till exempel användas för att förenkla uttryck,
faktorisera uttryck, lösa ekvationer och bestämma gränsvärden.

::: tips "Kommandon i Geogebra"
| Uppgift | Kommando i Geogebra |
| --- | --- |
| Förenkla uttryck | Förenkla( Funktion ) |
| Faktorisera uttryck | Faktorisera( Polynom ) |
| Lösa ekvationer numeriskt (skriver ut decimaler) | NLös( Ekvation ) |
| Lösa ekvationer exakt (skriver ut symboler) | Lös( Ekvation ) |
| Bestämma funktionsvärde | Definiera $f(x) = \ldots$ och skriv sedan till exempel $f(3)$ |
| Beräkna gränsvärde | Gränsvärde( Funktion, Värde ) |
:::

::: exempel "Exempel 1 — Förenkla ett uttryck (Grund)"
hjälpmedel: geogebra
**Förenkla $(x + 3)(x - 1)(x + 5)$ med symbolhanterande hjälpmedel.**

::: handskrift
typ: casutveckla
:::

::: textlosning
Kommandot *Utveckla* är nära besläktat med *Förenkla* i tabellen ovan — det
multiplicerar ut parenteserna och skriver om uttrycket i utvecklad
(expanderad) form. I Geogebras inmatningsfält skriver vi "utv" och väljer
*Utveckla( Uttryck )* i menyn *Utveckla*. Vi skriver in uttrycket och slår
Enter.

$$
\begin{aligned}
&\text{Utveckla}\big((x + 3)(x - 1)(x + 5)\big) \\
&\rightarrow\ x^3 + 7x^2 + 7x - 15
\end{aligned}
$$

**Svar:** $x^3 + 7x^2 + 7x - 15$
:::
:::

::: exempel "Exempel 2 — Faktorisera ett uttryck (Grund)"
hjälpmedel: geogebra
**Faktorisera $x^3 + 7x^2 + 7x - 15$ med symbolhanterande hjälpmedel.**

::: handskrift
typ: casfaktorisera
:::

::: textlosning
I Geogebras inmatningsfält skriver vi "fakt" och väljer
*Faktorisera( Polynom )* i menyn *Faktorisera*. Vi definierar en funktion med
uttrycket i kommandot och slår Enter.

$$
\begin{aligned}
&f(x) = \text{Faktorisera}(x^3 + 7x^2 + 7x - 15) \\
&=\ (x - 1)(x + 3)(x + 5)
\end{aligned}
$$

**Svar:** $(x - 1)(x + 3)(x + 5)$
:::
:::

::: exempel "Exempel 3 — Lös en tredjegradsekvation (Grund)"
hjälpmedel: geogebra
**Lös ekvationen $x^3 - x^2 - 3x + 3 = 0$ med symbolhanterande hjälpmedel.
Svara<br>a) med två decimaler&emsp;&emsp;b) exakt.**

::: handskrift
typ: castredjegrad
:::

::: textlosning
**a)** I Geogebras inmatningsfält skriver vi "nlös" och väljer
*NLös( Ekvation )* i menyn *NLös*. Vi skriver in ekvationen och slår Enter.

$$
\begin{aligned}
&l_1 = \text{NLös}(x^3 - x^2 - 3x + 3 = 0) \\
&\approx\ \{x = -1{,}73205,\ x = 1,\ x = 1{,}73205\}
\end{aligned}
$$

**Svar:** $x_1 \approx -1{,}73$, $x_2 = 1$ och $x_3 \approx 1{,}73$

**b)** I stället skriver vi "lös" och väljer *Lös( Ekvation )* i menyn *Lös*.

$$
\begin{aligned}
&l_1 = \text{Lös}(x^3 - x^2 - 3x + 3 = 0) \\
&=\ \{x = -\sqrt{3},\ x = 1,\ x = \sqrt{3}\}
\end{aligned}
$$

**Svar:** $x_1 = -\sqrt{3}$, $x_2 = 1$ och $x_3 = \sqrt{3}$
:::
:::

Observera att man i Geogebra enkelt kan växla mellan exakt och ungefärlig
form med knapparna "$=$" och "$\approx$" utan att skriva om hela
kommandot.

::: exempel "Exempel 4 — Funktionsvärde och ekvationslösning (Grund)"
hjälpmedel: geogebra
**Funktionen $f(x) = x^3 - 4x^2$ är given. Med symbolhanterande hjälpmedel,
bestäm<br>a) $f(7)$&emsp;&emsp;b) lösningen till $f(x) = 7$.**

::: handskrift
typ: casfunktion
:::

::: textlosning
**a)** Vi definierar funktionen genom att skriva $f(x) = x^3 - 4x^2$ i
Geogebras inmatningsfält. Därefter skriver vi $f(7)$ på raden under och får
vårt värde.

$$
\begin{aligned}
&f(x) = x^3 - 4x^2 \\[2pt]
&f(7) \\[2pt]
&=\ 147
\end{aligned}
$$

**Svar:** $147$

**b)** Vi definierar funktionen precis som i a). På raden under väljer vi
kommandot *Lös( Ekvation )* och skriver $f(x) = 7$ (eller bara $f = 7$) i
parentesen.

$$
\begin{aligned}
&\text{Lös}(f = 7) \\
&=\ \{x = 4{,}36705\}
\end{aligned}
$$

**Svar:** $x \approx 4{,}37$
:::
:::

::: exempel "Exempel 5 — Gränsvärde (Grund)"
hjälpmedel: geogebra
**Bestäm $\displaystyle\lim_{x \to \infty} \frac{3x + 2}{x - 1}$ med
symbolhanterande hjälpmedel.**

::: handskrift
typ: casgransvarde
:::

::: textlosning
I Geogebras inmatningsfält skriver vi "grän" och väljer
*Gränsvärde( Funktion, Värde )* i menyn *Gränsvärde*. Vi skriver in
uttrycket och det värde som variabeln går mot, och slår Enter.

$$
\begin{aligned}
&\text{Gränsvärde}\!\left(\frac{3x + 2}{x - 1},\ \infty\right) \\
&\rightarrow\ 3
\end{aligned}
$$

Oändlighetstecknet $\infty$ hittar du bland tangentbordets specialtecken,
eller genom att skriva "infinity".

**Svar:** $3$
:::
:::

::: sammanfattning "Sammanfattning"

::: sampunkt "Vad hjälpmedlet gör"
- Ett **symbolhanterande hjälpmedel** räknar inte bara med tal utan också med bokstavsuttryck.
- Geogebra är ett sådant verktyg och klarar förenkling, faktorisering, ekvationer och gränsvärden.
:::

::: sampunkt "Kommandon"
- Utveckla( Uttryck ) och Förenkla( Funktion ) skriver om uttrycket.
- Faktorisera( Polynom ) ger faktorerna.
- Gränsvärde( Funktion, Värde ) ger gränsvärdet. Skriv "infinity" för $\infty$.
:::

::: sampunkt "Exakt eller närmevärde"
- **Lös( Ekvation )** ger **exakt** svar med symboler, till exempel $x = \sqrt{3}$.
- **NLös( Ekvation )** ger ett **numeriskt** svar med decimaler.
- Knapparna $=$ och $\approx$ växlar mellan formerna utan att kommandot skrivs om.
:::

::: sampunkt "Funktioner"
- Definiera funktionen på en egen rad, till exempel $f(x) = x^3 - 4x^2$.
- Skriv sedan $f(7)$ för funktionsvärdet.
- Skriv Lös($f = 7$) för att lösa ekvationen $f(x) = 7$.
- Avrunda själv till lämpligt antal decimaler i svaret.
:::

:::
