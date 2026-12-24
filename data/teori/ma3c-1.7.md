---
id: ma3c-1.7
title: Symbolhanterande hjälpmedel
course: Matematik fortsättning nivå 1c
chapter: Rationella uttryck och gränsvärden
chapterNumber: 1
section: '1.7'
---

# Symbolhanterande hjälpmedel

En vanlig räknare räknar bara med tal. Ett **symbolhanterande hjälpmedel**
räknar också med bokstavsuttryck. Det kan till exempel förenkla och
faktorisera uttryck, lösa ekvationer exakt och bestämma gränsvärden.

GeoGebra är ett symbolhanterande hjälpmedel. Vi skriver ett kommando i
inmatningsfältet, till exempel `Faktorisera(x^2-9)`, och trycker på Enter.
Svaret visas på raden under kommandot.

::: tips "Kommandon i GeoGebra"
| Uppgift | Kommando |
| --- | --- |
| Förenkla ett uttryck | **Förenkla**(<wbr>uttryck) |
| Multiplicera ihop parenteser | **Utveckla**(<wbr>uttryck) |
| Faktorisera ett polynom | **Faktorisera**(<wbr>polynom) |
| Lösa en ekvation exakt | **Lös**(<wbr>ekvation) |
| Lösa en ekvation med decimaler | **NLös**(<wbr>ekvation) |
| Bestämma ett gränsvärde | **Gränsvärde**(<wbr>uttryck, värde) |

- När du har skrivit de första bokstäverna i ett kommando visar GeoGebra en lista med
  förslag att välja bland.
- Skriv **utan mellanslag** runt räknetecken och likhetstecken. GeoGebra kan tolka ett
  mellanslag som ett gångertecken.
- Efter en **exponent** eller ett **bråk** trycker du på högerpilen (→) på tangentbordet
  innan du skriver vidare. Annars hamnar resten i exponenten eller i nämnaren.
:::

::: exempel "Exempel 1 — Utveckla ett uttryck (Grund)"
hjälpmedel: geogebra
**Utveckla $(x + 3)(x - 1)(x + 5)$ med symbolhanterande hjälpmedel.**

::: handskrift
typ: casutveckla
:::

::: textlosning
Vi använder kommandot *Utveckla*, skriver uttrycket i parentesen och trycker
på Enter.

$$
\begin{aligned}
&\text{Utveckla}\big((x + 3)(x - 1)(x + 5)\big) \\[2pt]
&=\ x^3 + 7x^2 + 7x - 15
\end{aligned}
$$

Vi kontrollerar konstanttermen för hand. Den är produkten av talen i
parenteserna: $3 \cdot (-1) \cdot 5 = -15$. Det stämmer.

**Svar:** $x^3 + 7x^2 + 7x - 15$
:::
:::

::: exempel "Exempel 2 — Faktorisera ett polynom (Grund)"
hjälpmedel: geogebra
**Faktorisera $x^3 + 7x^2 + 7x - 15$ med symbolhanterande hjälpmedel.**

::: handskrift
typ: casfaktorisera
:::

::: textlosning
Vi använder kommandot *Faktorisera* och skriver polynomet i parentesen.

$$
\begin{aligned}
&\text{Faktorisera}(x^3 + 7x^2 + 7x - 15) \\[2pt]
&=\ (x - 1)(x + 3)(x + 5)
\end{aligned}
$$

Det är samma polynom som i exempel 1. Faktorisera gör alltså tvärtemot vad
Utveckla gör.

**Svar:** $(x - 1)(x + 3)(x + 5)$
:::
:::

::: exempel "Exempel 3 — Lös en tredjegradsekvation (Grund)"
hjälpmedel: geogebra
**Lös ekvationen $x^3 - x^2 - 3x + 3 = 0$ med symbolhanterande hjälpmedel.
Svara<br>a)&nbsp;med två decimaler&emsp;&emsp;b)&nbsp;exakt.**

::: handskrift
typ: castredjegrad
:::

::: textlosning
**a)** Svaret ska ha decimaler, så vi använder kommandot *NLös*. Bokstaven N
står för numerisk, det vill säga med tal i decimalform.

$$
\begin{aligned}
&\text{NLös}(x^3 - x^2 - 3x + 3 = 0) \\[2pt]
&\approx\ \{x = -1{,}73,\ x = 1,\ x = 1{,}73\}
\end{aligned}
$$

**Svar:** $x_1 \approx -1{,}73$, $x_2 = 1$ och $x_3 \approx 1{,}73$

**b)** Svaret ska vara exakt, så vi använder kommandot *Lös*.

$$
\begin{aligned}
&\text{Lös}(x^3 - x^2 - 3x + 3 = 0) \\[2pt]
&=\ \{x = -\sqrt{3},\ x = 1,\ x = \sqrt{3}\}
\end{aligned}
$$

**Svar:** $x_1 = -\sqrt{3}$, $x_2 = 1$ och $x_3 = \sqrt{3}$
:::
:::

Till höger om lösningarna i GeoGebra finns en knapp med tecknet $\approx$
eller $=$. Med den växlar vi mellan exakt svar och decimaler, utan att skriva
om kommandot.

::: härledning "Tips om GeoGebra: läsa och skriva"
**Decimaler**

GeoGebra skriver decimalpunkt i stället för decimalkomma: 1.73 betyder 1,73.
Även vi måste skriva punkt när vi matar in decimaltal. Från början visas två
decimaler. Antalet ändras under **Inställningar** i menyn, i rutan **Antal
decimaler**.

**Namn framför svaren**

GeoGebra sätter ett eget namn framför varje rad, till exempel `l1 =` eller
`g(x) =`. Namnet hör inte till svaret.

**Bråk och oändligheten**

Bråk skrivs med snedstreck. Oändlighetstecknet $\infty$ får vi
genom att skriva `infinity`.
:::

::: exempel "Exempel 4 — Funktionsvärde och ekvation (Grund)"
hjälpmedel: geogebra
**Funktionen $f(x) = x^3 - 4x^2$ är given. Bestäm med symbolhanterande
hjälpmedel<br>a)&nbsp;$f(7)$<br>b)&nbsp;lösningen till ekvationen $f(x) = 7$ med två decimaler.**

::: handskrift
typ: casfunktion
:::

::: textlosning
**a)** Först skriver vi in funktionen på en egen rad. Sedan skriver vi $f(7)$
på nästa rad.

$$
\begin{aligned}
&f(x) = x^3 - 4x^2 \\[2pt]
&f(7) \\[2pt]
&=\ 147
\end{aligned}
$$

**Svar:** $f(7) = 147$

**b)** Funktionen är redan inskriven, så ekvationen kan skrivas $f(x) = 7$.
Svaret ska ha decimaler, och därför använder vi *NLös*.

$$
\begin{aligned}
&\text{NLös}(f(x) = 7) \\[2pt]
&\approx\ \{x = 4{,}37\}
\end{aligned}
$$

**Svar:** $x \approx 4{,}37$
:::
:::

Vissa ekvationer har ingen lösning som går att skriva på ett enkelt sätt med
rottecken. Då svarar GeoGebra med decimaler även när vi använder kommandot
*Lös*. Ekvationen i exempel 4b är en sådan.

::: exempel "Exempel 5 — Bestäm ett gränsvärde (Grund)"
hjälpmedel: geogebra
**Bestäm $\displaystyle\lim_{x \to \infty} \frac{3x + 2}{x - 1}$ med
symbolhanterande hjälpmedel.**

::: handskrift
typ: casgransvarde
:::

::: textlosning
Vi använder kommandot *Gränsvärde*. I parentesen skriver vi först uttrycket,
sedan ett kommatecken och sist det som $x$ går mot.

$$
\begin{aligned}
&\text{Gränsvärde}\!\left(\frac{3x + 2}{x - 1},\ \infty\right) \\[2pt]
&=\ 3
\end{aligned}
$$

**Svar:** $3$
:::
:::

::: förklaring "Förklaring — Fler bokstäver än *x*"
Står det en konstant i uttrycket, till exempel $a$ i
$\dfrac{ax^2 + 3x}{2x^2 - 5}$, fungerar inte det vanliga inmatningsfältet.
GeoGebra ger då $a$ ett talvärde och räknar med det talet.

I GeoGebras **CAS-fönster** räknar programmet med $a$ som en bokstav. Klicka på
menyknappen (de tre strecken uppe till höger), välj **Perspektiv** och sedan
**CAS**. Kommandona är desamma som förut, men tänk på detta:

- Ska vi lösa ut $x$ ur en ekvation med flera bokstäver anger vi det sist i
  parentesen: `Lös(x^2=a, x)`.
- En funktion skrivs in med kolon före likhetstecknet: `f(x):=x^3-4x^2`.

Förkortningen CAS kommer från engelskans *computer algebra system*, ett
datorprogram som räknar med bokstavsuttryck.
:::

::: sammanfattning "Sammanfattning"

::: sampunkt "Vad hjälpmedlet gör"
- Ett **symbolhanterande hjälpmedel** räknar med bokstavsuttryck, inte bara med tal.
- GeoGebra är ett sådant hjälpmedel.
- Kommandot skrivs i inmatningsfältet, och svaret visas på raden under.
:::

::: sampunkt "Uttryck och gränsvärden"
- **Förenkla**(uttryck) förenklar.
- **Utveckla**(uttryck) multiplicerar ihop parenteser.
- **Faktorisera**(polynom) skriver polynomet som en produkt.
- **Gränsvärde**(uttryck, värde) ger gränsvärdet. Skriv infinity för $\infty$.
:::

::: sampunkt "Ekvationer"
- **Lös**(ekvation) ger exakta svar, till exempel $x = \sqrt{3}$.
- **NLös**(ekvation) ger svar med decimaler, till exempel $x \approx 1{,}73$.
- Knappen $\approx$ eller $=$ växlar mellan de två formerna.
:::

::: sampunkt "Funktioner"
- Skriv först in funktionen på en egen rad, till exempel $f(x) = x^3 - 4x^2$.
- Skriv sedan $f(7)$ för att få funktionsvärdet.
- Skriv NLös($f(x) = 7$) för att lösa ekvationen $f(x) = 7$.
:::

:::
