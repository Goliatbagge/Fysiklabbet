---
id: ma3c-5.5
title: Beräkna integraler med digitalt hjälpmedel
course: Matematik fortsättning nivå 1c
chapter: Integraler
chapterNumber: 5
section: '5.5'
---

# Beräkna integraler med digitalt hjälpmedel

I GeoGebra kan vi beräkna en integral med ett enda kommando. Det går snabbt, och det
fungerar även när vi inte hittar någon primitiv funktion för hand. Kommandot heter
`Integral`:

::: tips "Kommandon i GeoGebra"
| Vi vill | Vi skriver |
| --- | --- |
| Beräkna $\int_1^5 (x^2 - 4)\, dx$ | `Integral(`<wbr>`x^2-4, 1, 5)` |
| Få en primitiv funktion till $x^2 - 4$ | `Integral(`<wbr>`x^2-4)` |

- Först står funktionen, sedan den **undre** gränsen och sist den **övre** gränsen.
- Kommatecken skiljer delarna åt. Decimaltal skrivs därför med **punkt**, till exempel
  `0.5`. GeoGebra svarar också med punkt: `25.33` betyder $25{,}33$.
- Efter en **exponent** eller ett **bråk** trycker du på högerpilen (→) på tangentbordet innan du
  skriver vidare. Annars hamnar resten av kommandot i exponenten eller i nämnaren.
- Skriv **utan mellanslag** runt räknetecken och likhetstecken. GeoGebra kan tolka ett
  mellanslag som ett gångertecken.
- Är funktionen $f$ redan inskriven räcker det med `Integral(f, 1, 5)`.
:::

När du har skrivit `Integral(` ritar GeoGebra ett integraltecken. Fortsätt skriva som i
tabellen och tryck på Enter. Då hamnar gränserna på sin plats.

## Närmevärde eller exakt värde

Vad GeoGebra svarar beror på var vi skriver:

- I **standardläget** svarar GeoGebra med decimaler, alltså oftast ett närmevärde.
- I **CAS-fönstret** räknar GeoGebra exakt, med bråk och rötter. Klicka på menyn uppe till
  höger (de tre strecken), välj **Perspektiv** och
  sedan **CAS**.

GeoGebra visar två decimaler från början. Behövs fler väljer du **Inställningar** i samma meny
och ändrar **Antal decimaler**.

I CAS-fönstret skriver vi `exp(x)` för $e^x$. En vanlig bokstav e tolkas där som en variabel.

::: exempel "Exempel 1 — Beräkna en integral (Grund)"
hjälpmedel: geogebra
**Beräkna $\displaystyle\int_1^5 (x^2 - 4)\, dx$ med GeoGebra. Svara<br>a) med tre
värdesiffror&emsp;&emsp;b) exakt.**

::: handskrift
typ: casintegral
:::

::: textlosning
**a)** Här räcker det med decimaler, så vi använder standardläget. Vi skriver
`Integral(x^2-4, 1, 5)`. GeoGebra svarar $25{,}33$.

**Svar:** $25{,}3$

**b)** Vi skriver samma kommando i CAS-fönstret, `Integral(x^2-4, 1, 5)`. GeoGebra svarar

$$
\frac{76}{3}
$$

De två svaren stämmer överens, eftersom $\dfrac{76}{3} = 25{,}33\ldots$

**Svar:** $\dfrac{76}{3}$
:::
:::

::: exempel "Exempel 2 — Bestäm alla primitiva funktioner (Grund)"
hjälpmedel: geogebra
**Bestäm alla primitiva funktioner till $f(x) = x^2 - 4$ med GeoGebra.**

::: handskrift
typ: casprimitiv
:::

::: textlosning
Vi skriver kommandot utan gränser, `Integral(x^2-4)`. I standardläget svarar GeoGebra

$$
\frac{1}{3}x^3 - 4x
$$

Det är bara **en** av de primitiva funktionerna. Vi får alla genom att lägga till en
konstant $C$. (I CAS-fönstret skriver GeoGebra själv ut konstanten och kallar den $c_1$.)

**Svar:** $F(x) = \dfrac{x^3}{3} - 4x + C$
:::
:::

## När det inte går för hand

Många funktioner saknar en primitiv funktion som går att skriva med de funktioner vi känner
till. Ett exempel är $f(x) = \sqrt{x^3 + 1}$. Integralen finns ändå, för området under grafen
har en area. Då räknar GeoGebra ut ett närmevärde.

::: exempel "Exempel 3 — Arean under en graf (Mellan)"
hjälpmedel: geogebra
**Figuren visar grafen till $f(x) = \sqrt{x^3 + 1}$. Beräkna arean av det skuggade området
med GeoGebra. Svara med tre värdesiffror.**

::: figur
<svg viewBox="0 0 258 234" width="310" height="281" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="Grafen till funktionen från exemplet. Den går från punkten (0, 1) till punkten (2, 3). Området mellan grafen och x-axeln från x = 0 till x = 2 är skuggat."><polygon points="45.6,205.2 45.6,161.2 48.1,161.2 50.6,161.2 53,161.2 55.5,161.1 58,161.1 60.5,161 63,160.9 65.5,160.7 67.9,160.5 70.4,160.3 72.9,160 75.4,159.7 77.9,159.3 80.4,158.8 82.8,158.3 85.3,157.6 87.8,157 90.3,156.2 92.8,155.4 95.3,154.5 97.7,153.5 100.2,152.5 102.7,151.3 105.2,150.1 107.7,148.8 110.2,147.5 112.6,146.1 115.1,144.5 117.6,143 120.1,141.3 122.6,139.6 125,137.8 127.5,136 130,134.1 132.5,132.1 135,130.1 137.5,128 139.9,125.9 142.4,123.7 144.9,121.4 147.4,119.1 149.9,116.8 152.4,114.4 154.8,111.9 157.3,109.4 159.8,106.9 162.3,104.3 164.8,101.7 167.3,99 169.7,96.3 172.2,93.5 174.7,90.8 177.2,87.9 179.7,85.1 182.2,82.1 184.6,79.2 187.1,76.2 189.6,73.2 189.6,205.2" fill="#2563c9" fill-opacity="0.2"/><line x1="189.6" y1="205.2" x2="189.6" y2="73.2" stroke="#2563c9" stroke-width="1.4"/><line x1="24" y1="205.2" x2="243.6" y2="205.2" stroke="#1f2530" stroke-width="1.4"/><polygon points="251.6,205.2 243.6,209 243.6,201.4" fill="#1f2530"/><line x1="45.6" y1="233.8" x2="45.6" y2="16" stroke="#1f2530" stroke-width="1.4"/><polygon points="45.6,8 49.4,16 41.8,16" fill="#1f2530"/><text x="247.6" y="226.2" text-anchor="middle" font-size="17" fill="#1f2530"><tspan font-style="italic">x</tspan></text><text x="35.6" y="18" text-anchor="end" font-size="17" fill="#1f2530"><tspan font-style="italic">y</tspan></text><polyline points="45.6,161.2 48.1,161.2 50.6,161.2 53.1,161.2 55.6,161.1 58,161.1 60.5,161 63,160.9 65.5,160.7 68,160.5 70.5,160.3 73,160 75.5,159.7 77.9,159.2 80.4,158.8 82.9,158.2 85.4,157.6 87.9,156.9 90.4,156.2 92.9,155.4 95.4,154.5 97.9,153.5 100.3,152.4 102.8,151.3 105.3,150.1 107.8,148.8 110.3,147.4 112.8,146 115.3,144.5 117.8,142.9 120.2,141.2 122.7,139.5 125.2,137.7 127.7,135.9 130.2,133.9 132.7,132 135.2,129.9 137.7,127.8 140.2,125.7 142.6,123.5 145.1,121.2 147.6,118.9 150.1,116.6 152.6,114.2 155.1,111.7 157.6,109.2 160.1,106.6 162.5,104 165,101.4 167.5,98.7 170,96 172.5,93.2 175,90.4 177.5,87.6 180,84.7 182.5,81.8 184.9,78.8 187.4,75.8 189.9,72.8 192.4,69.7 194.9,66.7 197.4,63.5 199.9,60.4 202.4,57.2 204.8,53.9 207.3,50.7 209.8,47.4 212.3,44.1 214.8,40.7" fill="none" stroke="#2563c9" stroke-width="2.2" stroke-linejoin="round"/><line x1="117.6" y1="202.2" x2="117.6" y2="208.2" stroke="#1f2530" stroke-width="1.4"/><text x="117.6" y="226.2" text-anchor="middle" font-size="17" fill="#1f2530">1</text><line x1="189.6" y1="202.2" x2="189.6" y2="208.2" stroke="#1f2530" stroke-width="1.4"/><text x="189.6" y="226.2" text-anchor="middle" font-size="17" fill="#1f2530">2</text><line x1="42.6" y1="161.2" x2="48.6" y2="161.2" stroke="#1f2530" stroke-width="1.4"/><text x="38.6" y="166.2" text-anchor="end" font-size="17" fill="#1f2530">1</text><line x1="42.6" y1="117.2" x2="48.6" y2="117.2" stroke="#1f2530" stroke-width="1.4"/><text x="38.6" y="122.2" text-anchor="end" font-size="17" fill="#1f2530">2</text><line x1="42.6" y1="73.2" x2="48.6" y2="73.2" stroke="#1f2530" stroke-width="1.4"/><text x="38.6" y="78.2" text-anchor="end" font-size="17" fill="#1f2530">3</text><text x="157.2" y="64.4" text-anchor="end" font-size="17" fill="#2563c9"><tspan font-style="italic">y</tspan> = <tspan font-style="italic">f</tspan>(<tspan font-style="italic">x</tspan>)</text></svg>
:::

::: handskrift
typ: casarea
:::

::: textlosning
Området ligger ovanför $x$-axeln, från $x = 0$ till $x = 2$. Arean är alltså integralen

$$
\int_0^2 \sqrt{x^3 + 1}\, dx
$$

Roten ur skrivs `sqrt`. Vi skriver `Integral(sqrt(x^3+1), 0, 2)` i standardläget. GeoGebra
svarar $3{,}24$.

Vi kontrollerar mot figuren. Området har bredden 2. Höjden är 1 till vänster och 3 till
höger. Arean ska alltså ligga mellan $2 \cdot 1 = 2$ och $2 \cdot 3 = 6$, och det gör den.

**Svar:** Arean är cirka $3{,}24$ areaenheter.
:::
:::

## Bestämma en gräns

Ibland är integralens värde känt och en gräns söks. Då låter vi GeoGebra räkna ut integralen
som en funktion av gränsen, och sedan löser vi en ekvation. Båda raderna skrivs i CAS-fönstret:

::: tips "Lös en ekvation med en integral"
Vi söker talet $a$ så att $\int_0^a 2x\, dx = 16$.

1. `F(a):=`<wbr>`Integral(2x, 0, a)` ger integralen som en funktion av $a$. GeoGebra svarar $F(a) = a^2$.
2. `Lös(F(a)=16, a)` löser ekvationen. GeoGebra svarar $a = -4$ och $a = 4$.

Bokstaven sist talar om vad som söks. Vi väljer själva den lösning som passar uppgiften.
`Lös` ger exakta svar. Vill vi ha svaret med decimaler skriver vi `NLös` i stället.
:::

::: exempel "Exempel 4 — Bestäm en gräns med GeoGebra (Mellan)"
hjälpmedel: geogebra
**Bestäm talet $a > 0$ så att $\displaystyle\int_0^a x \cdot e^x\, dx = 5$. Svara med tre
värdesiffror.**

::: handskrift
typ: casgrans
:::

::: textlosning
Vi söker den övre gränsen $a$. I CAS-fönstret skriver vi först
`F(a):=Integral(x*exp(x), 0, a)` och sedan `NLös(F(a)=5, a)`. GeoGebra svarar

$$
a \approx 1{,}72
$$

Vi kontrollerar genom att beräkna integralen med vårt svar som gräns. I standardläget ger
`Integral(x*e^x, 0, 1.72)` svaret $5{,}02$. Det är nästan 5, som det ska.

**Svar:** $a \approx 1{,}72$
:::
:::

::: sammanfattning "Sammanfattning"

::: sampunkt "Kommandot Integral"
- Integralens värde: `Integral(`<wbr>`x^2-4, 1, 5)`
- Undre gränsen skrivs före den övre.
- En primitiv funktion: `Integral(`<wbr>`x^2-4)`
- Decimaltal skrivs med **punkt**.
- Tryck på högerpilen (→) efter en exponent eller ett bråk.
:::

::: sampunkt "Två lägen"
- **Standardläget** svarar med decimaler: $25{,}33$
- **CAS-fönstret** svarar exakt: $\dfrac{76}{3}$
- Skriv `exp(x)` för $e^x$ i CAS-fönstret.
- Välj läge efter vilket svar uppgiften vill ha.
:::

::: sampunkt "Alla primitiva funktioner"
- Standardläget ger bara **en** primitiv funktion. Lägg till $C$ själv.
- CAS-fönstret skriver ut konstanten som $c_1$.
:::

::: sampunkt "Okänd gräns"
- Två rader i CAS-fönstret: `F(a):=`<wbr>`Integral(2x, 0, a)` och `Lös(F(a)=16, a)`
- `Lös` ger exakta svar, `NLös` decimaler.
- Bokstaven sist är den som söks.
:::

:::
