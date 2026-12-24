---
id: ma1c-5.7
title: Träddiagram
course: Matematik nivå 1c
chapter: Statistik och sannolikhetslära
chapterNumber: 5
section: '5.7'
---

# Träddiagram

När något slumpmässigt sker i flera steg, till exempel när man drar två
kulor efter varandra, kan stegen ritas som ett **träddiagram**. Varje
streck i trädet är en **gren**, och vid grenen står sannolikheten för det
som grenen leder till. Den som följer grenarna från start ända ut till
slutet har gått en **väg** genom trädet. Varje väg är en kombination av
utfall.

Figuren visar ett lyckohjul som snurras två gånger. Varje gång är
sannolikheten $0{,}2$ för vinst och $0{,}8$ för nit:

::: figur
<svg viewBox="2 -40 197 184" width="250" height="233" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="Träddiagram för två snurr på ett lyckohjul. Från start går en gren till vinst med sannolikheten 0,2 och en gren till nit med 0,8. Från var och en av dem går i det andra snurret en gren till vinst med 0,2 och en till nit med 0,8."><line x1="8" y1="52" x2="64" y2="0" stroke="#0f1620" stroke-width="1.3" stroke-linecap="round"/><line x1="8" y1="52" x2="64" y2="104" stroke="#0f1620" stroke-width="1.3" stroke-linecap="round"/><line x1="104.8" y1="0" x2="156.8" y2="-24" stroke="#0f1620" stroke-width="1.3" stroke-linecap="round"/><line x1="104.8" y1="0" x2="156.8" y2="24" stroke="#0f1620" stroke-width="1.3" stroke-linecap="round"/><line x1="91.2" y1="104" x2="156.8" y2="80" stroke="#0f1620" stroke-width="1.3" stroke-linecap="round"/><line x1="91.2" y1="104" x2="156.8" y2="128" stroke="#0f1620" stroke-width="1.3" stroke-linecap="round"/><circle cx="8" cy="52" r="3" fill="#0f1620"/><text x="36" y="13.5" font-size="14.5" text-anchor="middle" fill="#2563c9">0,2</text><text x="36" y="100.9" font-size="14.5" text-anchor="middle" fill="#2563c9">0,8</text><text x="130.8" y="-20.1" font-size="14.5" text-anchor="middle" fill="#2563c9">0,2</text><text x="130.8" y="30.5" font-size="14.5" text-anchor="middle" fill="#2563c9">0,8</text><text x="124" y="84.8" font-size="14.5" text-anchor="middle" fill="#2563c9">0,2</text><text x="124" y="133.6" font-size="14.5" text-anchor="middle" fill="#2563c9">0,8</text><text x="69" y="5" font-size="15" fill="#0f1620">vinst</text><text x="69" y="109" font-size="15" fill="#0f1620">nit</text><text x="164.8" y="-19" font-size="15" fill="#0f1620">vinst</text><text x="164.8" y="29" font-size="15" fill="#0f1620">nit</text><text x="164.8" y="85" font-size="15" fill="#0f1620">vinst</text><text x="164.8" y="133" font-size="15" fill="#0f1620">nit</text></svg>
:::

::: formel "Räkna i ett träddiagram"
- **Grenar från samma punkt** har tillsammans sannolikheten 1, eftersom
  något av utfallen måste inträffa: $0{,}2 + 0{,}8 = 1$.
- **Längs en väg** multipliceras sannolikheterna, enligt produktregeln.
  Sannolikheten för vinst båda gångerna är $0{,}2 \cdot 0{,}2 = 0{,}04$.
- **Flera vägar** som ger det vi söker adderas. Precis en vinst får vi på
  två sätt: vinst och sedan nit, $0{,}2 \cdot 0{,}8 = 0{,}16$, eller nit
  och sedan vinst, $0{,}8 \cdot 0{,}2 = 0{,}16$. Sannolikheten för precis
  en vinst är alltså $0{,}16 + 0{,}16 = 0{,}32$.
:::

Alla vägar genom trädet har tillsammans sannolikheten 1. Det går att
använda som kontroll: $0{,}04 + 0{,}16 + 0{,}16 + 0{,}64 = 1$.

::: exempel "Exempel 1 — Strumporna i lådan (Mellan)"
hjälpmedel: utan
**I en låda ligger 7 svarta och 3 vita strumpor. Du drar två strumpor
efter varandra utan att titta. Vad är sannolikheten att du<br>
a) med återläggning drar två svarta strumpor?<br>
b) utan återläggning drar två svarta strumpor?<br>
c) utan återläggning drar en svart och en vit strumpa, i vilken ordning
som helst?**

::: handskrift
typ: traddiagram
:::

::: textlosning
**a)** Vi ritar ett träddiagram och skriver sannolikheten vid varje gren.
*Med återläggning* läggs strumpan tillbaka, så sannolikheterna är
desamma i båda dragningarna. Bara en väg ger två svarta strumpor, den
röda vägen i figuren:

::: figur
<svg viewBox="2 -59 206 241" width="261" height="305" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="Träddiagram med återläggning. I båda dragningarna är sannolikheten sju tiondelar för svart och tre tiondelar för vit. Vägen svart och sedan svart är markerad med rött."><line x1="8" y1="62" x2="64" y2="124" stroke="#0f1620" stroke-width="1.3" stroke-linecap="round"/><line x1="105.5" y1="0" x2="157.5" y2="28" stroke="#0f1620" stroke-width="1.3" stroke-linecap="round"/><line x1="89.9" y1="124" x2="157.5" y2="96" stroke="#0f1620" stroke-width="1.3" stroke-linecap="round"/><line x1="89.9" y1="124" x2="157.5" y2="152" stroke="#0f1620" stroke-width="1.3" stroke-linecap="round"/><line x1="8" y1="62" x2="64" y2="0" stroke="#c8324a" stroke-width="2.4" stroke-linecap="round"/><line x1="105.5" y1="0" x2="157.5" y2="-28" stroke="#c8324a" stroke-width="2.4" stroke-linecap="round"/><circle cx="8" cy="62" r="3" fill="#0f1620"/><text x="36" y="-3.8" font-size="14.5" text-anchor="middle" fill="#2563c9">7</text><line x1="26.7" y1="0.7" x2="45.3" y2="0.7" stroke="#2563c9" stroke-width="1.2"/><text x="36" y="15.2" font-size="14.5" text-anchor="middle" fill="#2563c9">10</text><text x="36" y="118.8" font-size="14.5" text-anchor="middle" fill="#2563c9">3</text><line x1="26.7" y1="123.3" x2="45.3" y2="123.3" stroke="#2563c9" stroke-width="1.2"/><text x="36" y="137.8" font-size="14.5" text-anchor="middle" fill="#2563c9">10</text><text x="131.5" y="-43.5" font-size="14.5" text-anchor="middle" fill="#2563c9">7</text><line x1="122.2" y1="-39" x2="140.8" y2="-39" stroke="#2563c9" stroke-width="1.2"/><text x="131.5" y="-24.5" font-size="14.5" text-anchor="middle" fill="#2563c9">10</text><text x="131.5" y="34.5" font-size="14.5" text-anchor="middle" fill="#2563c9">3</text><line x1="122.2" y1="39" x2="140.8" y2="39" stroke="#2563c9" stroke-width="1.2"/><text x="131.5" y="53.5" font-size="14.5" text-anchor="middle" fill="#2563c9">10</text><text x="123.7" y="81.6" font-size="14.5" text-anchor="middle" fill="#2563c9">7</text><line x1="114.4" y1="86.1" x2="133" y2="86.1" stroke="#2563c9" stroke-width="1.2"/><text x="123.7" y="100.6" font-size="14.5" text-anchor="middle" fill="#2563c9">10</text><text x="123.7" y="157.4" font-size="14.5" text-anchor="middle" fill="#2563c9">3</text><line x1="114.4" y1="161.9" x2="133" y2="161.9" stroke="#2563c9" stroke-width="1.2"/><text x="123.7" y="176.4" font-size="14.5" text-anchor="middle" fill="#2563c9">10</text><text x="69" y="5" font-size="15" fill="#0f1620">svart</text><text x="69" y="129" font-size="15" fill="#0f1620">vit</text><text x="165.5" y="-23" font-size="15" fill="#0f1620">svart</text><rect x="158.5" y="-40" width="45.5" height="24" rx="12" fill="none" stroke="#c8324a" stroke-width="1.7"/><text x="165.5" y="33" font-size="15" fill="#0f1620">vit</text><text x="165.5" y="101" font-size="15" fill="#0f1620">svart</text><text x="165.5" y="157" font-size="15" fill="#0f1620">vit</text></svg>
:::

Vi multiplicerar sannolikheterna längs vägen:

$$
P(\text{två svarta}) = \frac{7}{10} \cdot \frac{7}{10} = \frac{49}{100} = 0{,}49 = 49\ \%
$$

**Svar:** 49 %

**b)** *Utan återläggning* ändras sannolikheterna i den andra dragningen,
eftersom det bara är 9 strumpor kvar. Var den första strumpan svart finns
6 svarta och 3 vita kvar. Var den första strumpan vit finns 7 svarta och
2 vita kvar. Då ser träddiagrammet ut så här:

::: figur
<svg viewBox="2 -57 206 237" width="261" height="300" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="Träddiagram utan återläggning. Första dragningen: svart sju tiondelar, vit tre tiondelar. Efter svart: svart sex niondelar, vit tre niondelar. Efter vit: svart sju niondelar, vit två niondelar. Vägen svart och sedan svart är markerad med rött."><line x1="8" y1="62" x2="64" y2="124" stroke="#0f1620" stroke-width="1.3" stroke-linecap="round"/><line x1="105.5" y1="0" x2="157.5" y2="28" stroke="#0f1620" stroke-width="1.3" stroke-linecap="round"/><line x1="89.9" y1="124" x2="157.5" y2="96" stroke="#0f1620" stroke-width="1.3" stroke-linecap="round"/><line x1="89.9" y1="124" x2="157.5" y2="152" stroke="#0f1620" stroke-width="1.3" stroke-linecap="round"/><line x1="8" y1="62" x2="64" y2="0" stroke="#c8324a" stroke-width="2.4" stroke-linecap="round"/><line x1="105.5" y1="0" x2="157.5" y2="-28" stroke="#c8324a" stroke-width="2.4" stroke-linecap="round"/><circle cx="8" cy="62" r="3" fill="#0f1620"/><text x="36" y="-3.8" font-size="14.5" text-anchor="middle" fill="#2563c9">7</text><line x1="26.7" y1="0.7" x2="45.3" y2="0.7" stroke="#2563c9" stroke-width="1.2"/><text x="36" y="15.2" font-size="14.5" text-anchor="middle" fill="#2563c9">10</text><text x="36" y="118.8" font-size="14.5" text-anchor="middle" fill="#2563c9">3</text><line x1="26.7" y1="123.3" x2="45.3" y2="123.3" stroke="#2563c9" stroke-width="1.2"/><text x="36" y="137.8" font-size="14.5" text-anchor="middle" fill="#2563c9">10</text><text x="131.5" y="-41.4" font-size="14.5" text-anchor="middle" fill="#2563c9">6</text><line x1="126.1" y1="-36.9" x2="136.9" y2="-36.9" stroke="#2563c9" stroke-width="1.2"/><text x="131.5" y="-22.4" font-size="14.5" text-anchor="middle" fill="#2563c9">9</text><text x="131.5" y="32.4" font-size="14.5" text-anchor="middle" fill="#2563c9">3</text><line x1="126.1" y1="36.9" x2="136.9" y2="36.9" stroke="#2563c9" stroke-width="1.2"/><text x="131.5" y="51.4" font-size="14.5" text-anchor="middle" fill="#2563c9">9</text><text x="123.7" y="83.3" font-size="14.5" text-anchor="middle" fill="#2563c9">7</text><line x1="118.3" y1="87.8" x2="129.1" y2="87.8" stroke="#2563c9" stroke-width="1.2"/><text x="123.7" y="102.3" font-size="14.5" text-anchor="middle" fill="#2563c9">9</text><text x="123.7" y="155.7" font-size="14.5" text-anchor="middle" fill="#2563c9">2</text><line x1="118.3" y1="160.2" x2="129.1" y2="160.2" stroke="#2563c9" stroke-width="1.2"/><text x="123.7" y="174.7" font-size="14.5" text-anchor="middle" fill="#2563c9">9</text><text x="69" y="5" font-size="15" fill="#0f1620">svart</text><text x="69" y="129" font-size="15" fill="#0f1620">vit</text><text x="165.5" y="-23" font-size="15" fill="#0f1620">svart</text><rect x="158.5" y="-40" width="45.5" height="24" rx="12" fill="none" stroke="#c8324a" stroke-width="1.7"/><text x="165.5" y="33" font-size="15" fill="#0f1620">vit</text><text x="165.5" y="101" font-size="15" fill="#0f1620">svart</text><text x="165.5" y="157" font-size="15" fill="#0f1620">vit</text></svg>
:::

Den röda vägen ger två svarta strumpor. Vi multiplicerar längs vägen:

$$
P(\text{två svarta}) = \frac{7}{10} \cdot \frac{6}{9} = \frac{42}{90} = \frac{7}{15} = 0{,}466\ldots \approx 47\ \%
$$

**Svar:** $\dfrac{7}{15}$ eller cirka 47 %

**c)** Träddiagrammet är detsamma som i b), men nu finns det två vägar som
ger en svart och en vit strumpa: svart först eller vit först. Båda är röda
i figuren:

::: figur
<svg viewBox="2 -57 206 237" width="261" height="300" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="Samma träddiagram utan återläggning. De två vägarna svart och sedan vit samt vit och sedan svart är markerade med rött."><line x1="105.5" y1="0" x2="157.5" y2="-28" stroke="#0f1620" stroke-width="1.3" stroke-linecap="round"/><line x1="89.9" y1="124" x2="157.5" y2="152" stroke="#0f1620" stroke-width="1.3" stroke-linecap="round"/><line x1="8" y1="62" x2="64" y2="0" stroke="#c8324a" stroke-width="2.4" stroke-linecap="round"/><line x1="8" y1="62" x2="64" y2="124" stroke="#c8324a" stroke-width="2.4" stroke-linecap="round"/><line x1="105.5" y1="0" x2="157.5" y2="28" stroke="#c8324a" stroke-width="2.4" stroke-linecap="round"/><line x1="89.9" y1="124" x2="157.5" y2="96" stroke="#c8324a" stroke-width="2.4" stroke-linecap="round"/><circle cx="8" cy="62" r="3" fill="#0f1620"/><text x="36" y="-3.8" font-size="14.5" text-anchor="middle" fill="#2563c9">7</text><line x1="26.7" y1="0.7" x2="45.3" y2="0.7" stroke="#2563c9" stroke-width="1.2"/><text x="36" y="15.2" font-size="14.5" text-anchor="middle" fill="#2563c9">10</text><text x="36" y="118.8" font-size="14.5" text-anchor="middle" fill="#2563c9">3</text><line x1="26.7" y1="123.3" x2="45.3" y2="123.3" stroke="#2563c9" stroke-width="1.2"/><text x="36" y="137.8" font-size="14.5" text-anchor="middle" fill="#2563c9">10</text><text x="131.5" y="-41.4" font-size="14.5" text-anchor="middle" fill="#2563c9">6</text><line x1="126.1" y1="-36.9" x2="136.9" y2="-36.9" stroke="#2563c9" stroke-width="1.2"/><text x="131.5" y="-22.4" font-size="14.5" text-anchor="middle" fill="#2563c9">9</text><text x="131.5" y="32.4" font-size="14.5" text-anchor="middle" fill="#2563c9">3</text><line x1="126.1" y1="36.9" x2="136.9" y2="36.9" stroke="#2563c9" stroke-width="1.2"/><text x="131.5" y="51.4" font-size="14.5" text-anchor="middle" fill="#2563c9">9</text><text x="123.7" y="83.3" font-size="14.5" text-anchor="middle" fill="#2563c9">7</text><line x1="118.3" y1="87.8" x2="129.1" y2="87.8" stroke="#2563c9" stroke-width="1.2"/><text x="123.7" y="102.3" font-size="14.5" text-anchor="middle" fill="#2563c9">9</text><text x="123.7" y="155.7" font-size="14.5" text-anchor="middle" fill="#2563c9">2</text><line x1="118.3" y1="160.2" x2="129.1" y2="160.2" stroke="#2563c9" stroke-width="1.2"/><text x="123.7" y="174.7" font-size="14.5" text-anchor="middle" fill="#2563c9">9</text><text x="69" y="5" font-size="15" fill="#0f1620">svart</text><text x="69" y="129" font-size="15" fill="#0f1620">vit</text><text x="165.5" y="-23" font-size="15" fill="#0f1620">svart</text><text x="165.5" y="33" font-size="15" fill="#0f1620">vit</text><rect x="158.5" y="16" width="29.9" height="24" rx="12" fill="none" stroke="#c8324a" stroke-width="1.7"/><text x="165.5" y="101" font-size="15" fill="#0f1620">svart</text><rect x="158.5" y="84" width="45.5" height="24" rx="12" fill="none" stroke="#c8324a" stroke-width="1.7"/><text x="165.5" y="157" font-size="15" fill="#0f1620">vit</text></svg>
:::

Vi *multiplicerar* längs varje väg och *adderar* sedan de två vägarna:

$$
P(\text{en svart, en vit}) = \frac{7}{10} \cdot \frac{3}{9} + \frac{3}{10} \cdot \frac{7}{9}
= \frac{21}{90} + \frac{21}{90} = \frac{42}{90} = \frac{7}{15} = 0{,}466\ldots \approx 47\ \%
$$

**Svar:** $\dfrac{7}{15}$ eller cirka 47 %
:::
:::

::: sammanfattning "Sammanfattning"

::: sampunkt "Träddiagram"
- Visar något slumpmässigt som sker i **flera steg**.
- En **gren** för varje möjligt utfall i varje steg, med sannolikheten
  bredvid.
- En **väg** från start till slut är en kombination av utfall.
:::

::: sampunkt "Räkna i trädet"
- **Längs en väg**: multiplicera sannolikheterna. Det motsvarar "och".
- **Flera vägar**: addera vägarnas sannolikheter. Det motsvarar "eller".

Två dragningar med återläggning, S = svart och V = vit:

::: figur
<svg style="--sam-fig-h: 9.5em" viewBox="2 -36 198 160" width="251" height="203" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="Träddiagram för två dragningar med återläggning, svart (S) med sannolikheten 0,7 och vit (V) med 0,3. Längs varje väg multipliceras sannolikheterna: SS 0,49, SV 0,21, VS 0,21 och VV 0,09."><line x1="8" y1="44" x2="64" y2="0" stroke="#0f1620" stroke-width="1.3" stroke-linecap="round"/><line x1="8" y1="44" x2="64" y2="88" stroke="#0f1620" stroke-width="1.3" stroke-linecap="round"/><line x1="82" y1="0" x2="135.3" y2="-20" stroke="#0f1620" stroke-width="1.3" stroke-linecap="round"/><line x1="82" y1="0" x2="135.3" y2="20" stroke="#0f1620" stroke-width="1.3" stroke-linecap="round"/><line x1="83.3" y1="88" x2="135.3" y2="68" stroke="#0f1620" stroke-width="1.3" stroke-linecap="round"/><line x1="83.3" y1="88" x2="135.3" y2="108" stroke="#0f1620" stroke-width="1.3" stroke-linecap="round"/><circle cx="8" cy="44" r="3" fill="#0f1620"/><text x="36" y="10.8" font-size="14.5" text-anchor="middle" fill="#2563c9">0,7</text><text x="36" y="87.6" font-size="14.5" text-anchor="middle" fill="#2563c9">0,3</text><text x="108.6" y="-17.3" font-size="14.5" text-anchor="middle" fill="#2563c9">0,7</text><text x="108.6" y="27.7" font-size="14.5" text-anchor="middle" fill="#2563c9">0,3</text><text x="109.3" y="70.6" font-size="14.5" text-anchor="middle" fill="#2563c9">0,7</text><text x="109.3" y="115.8" font-size="14.5" text-anchor="middle" fill="#2563c9">0,3</text><text x="69" y="5" font-size="15" fill="#0f1620">S</text><text x="69" y="93" font-size="15" fill="#0f1620">V</text><text x="143.3" y="-15" font-size="15" fill="#0f1620">SS: 0,49</text><text x="143.3" y="25" font-size="15" fill="#0f1620">SV: 0,21</text><text x="143.3" y="73" font-size="15" fill="#0f1620">VS: 0,21</text><text x="143.3" y="113" font-size="15" fill="#0f1620">VV: 0,09</text></svg>
:::
:::

::: sampunkt "Med eller utan återläggning"
- **Med** återläggning: samma sannolikheter i varje steg.
- **Utan** återläggning: det totala antalet minskar med ett, och antalet
  av den sort som drogs minskar med ett.
:::

::: sampunkt "När ordningen är oviktig"
- "En svart och en vit" kan ske på **två** sätt: svart först eller vit
  först.
- Räkna ut båda vägarna och **addera** dem. Det är lätt att glömma den
  ena.
:::

::: sampunkt "Kontroll"
- Grenarna från **samma punkt** har tillsammans sannolikheten 1.
- **Alla vägar** genom trädet har tillsammans sannolikheten 1.
:::
:::
