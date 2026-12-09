---
id: ma1a-8.3
title: Komplementhändelse, spel och risk
course: Matematik nivå 1a
chapter: Sannolikhet och statistik
chapterNumber: 8
section: '8.3'
---

# Komplementhändelse, spel och risk

Hur stor är chansen att minst en av tre lotter vinner? Hur troligt är
det att minst en gäst inte dyker upp? Frågor med ”minst en” blir enkla
om man vänder på dem och räknar på det som **inte** händer.

## Komplementhändelse

**Komplementhändelsen** till en händelse är att händelsen inte inträffar.
Händelsen och komplementet täcker alla utfall, så tillsammans har de
sannolikheten 1.

::: formel "Komplementhändelse"
$$ P(\text{inte } A) = 1 - P(A) $$
:::

”Minst en” är komplementet till ”ingen”. Det är därför lättare att
räkna ut sannolikheten för ”ingen” och dra bort den från 1:

$$ P(\text{minst en}) = 1 - P(\text{ingen}) $$

::: exempel "Exempel 1 — Vänd på frågan"
hjälpmedel: utan
**a) Sannolikheten att det regnar i morgon är 0,35. Hur stor är sannolikheten att det inte regnar?<br>b) Du slår en tärning två gånger. Hur stor är sannolikheten att du får minst en sexa?**

::: handskrift
typ: ma1a-komplement
:::

::: textlosning
**a)**

$$ P(\text{inte regn}) = 1 - 0{,}35 = 0{,}65 $$

**Svar:** 0,65, alltså 65 %

**b)** Komplementet till ”minst en sexa” är ”ingen sexa”. Varje kast blir
inte en sexa med sannolikheten $\dfrac{5}{6}$:

$$ P(\text{ingen sexa}) = \frac{5}{6} \cdot \frac{5}{6} = \frac{25}{36} $$

$$ P(\text{minst en sexa}) = 1 - \frac{25}{36} = \frac{11}{36} \approx 0{,}31 $$

**Svar:** $\dfrac{11}{36}$, cirka 31 %
:::
:::

Lägg märke till att svaret i b) **inte** är $\dfrac{1}{6} + \dfrac{1}{6}$.
Då hade båda sexorna räknats två gånger.

## Minst en gång i arbetet

Samma sak händer om och om igen: varje bokning kan bli en uteblivande
gäst, varje detalj kan bli felaktig. Det är troligare än man tror att
det händer minst en gång.

::: exempel "Exempel 2 — Minst en gång"
hjälpmedel: räknare
::: variant standard
**En skraplott ger vinst med sannolikheten 0,2. Elin köper 3 lotter.<br>Hur stor är sannolikheten att hon vinner på minst en lott?**

::: handskrift
typ: ma1a-minsten
variant: standard
:::

::: textlosning
”Minst en” är komplementhändelsen till ”ingen”. Varje gång är sannolikheten att det inte händer $1 - 0{,}2 = 0{,}8$. Att det inte händer någon av de 3 gångerna:

$$ P(\text{ingen vinst}) = 0{,}8^{3} = 0{,}512 $$

Komplementet:

$$ P(\text{minst en vinst}) = 1 - 0{,}512 = 0{,}488 $$

**Svar:** Cirka 49 %
:::
:::

::: variant barn
**På förskolan glömmer ett barn regnkläderna en viss dag med sannolikheten 0,1. Gruppen har 12 barn. Vi antar att barnen inte påverkar varandra.<br>Hur stor är sannolikheten att minst ett barn glömmer regnkläderna, så att det behövs extra kläder?**

::: handskrift
typ: ma1a-minsten
variant: barn
:::

::: textlosning
”Minst en” är komplementhändelsen till ”ingen”. Varje gång är sannolikheten att det inte händer $1 - 0{,}1 = 0{,}9$. Att det inte händer någon av de 12 gångerna:

$$ P(\text{ingen glömmer}) = 0{,}9^{12} \approx 0{,}2824 $$

Komplementet:

$$ P(\text{minst en glömmer}) = 1 - 0{,}2824 = 0{,}7176 $$

**Svar:** Cirka 72 %
:::
:::

::: variant bygg
**En dag i oktober regnar det med sannolikheten 0,3. Ett jobb med fasadmålning tar 3 dagar. Vi antar att dagarna inte påverkar varandra.<br>Hur stor är sannolikheten att det regnar minst en av dagarna?**

::: handskrift
typ: ma1a-minsten
variant: bygg
:::

::: textlosning
”Minst en” är komplementhändelsen till ”ingen”. Varje gång är sannolikheten att det inte händer $1 - 0{,}3 = 0{,}7$. Att det inte händer någon av de 3 gångerna:

$$ P(\text{inget regn}) = 0{,}7^{3} = 0{,}343 $$

Komplementet:

$$ P(\text{minst en regndag}) = 1 - 0{,}343 = 0{,}657 $$

**Svar:** Cirka 66 %
:::
:::

::: variant el
**Ett sjukhus har två reservaggregat. Vart och ett startar vid ett strömavbrott med sannolikheten 0,9, oberoende av det andra.<br>Hur stor är sannolikheten att minst ett aggregat startar?**

::: handskrift
typ: ma1a-minsten
variant: el
:::

::: textlosning
”Minst en” är komplementhändelsen till ”ingen”. Varje gång är sannolikheten att det inte händer $1 - 0{,}9 = 0{,}1$. Att det inte händer någon av de 2 gångerna:

$$ P(\text{inget startar}) = 0{,}1^{2} = 0{,}01 $$

Komplementet:

$$ P(\text{minst ett startar}) = 1 - 0{,}01 = 0{,}99 $$

**Svar:** 99 %
:::
:::

::: variant fordon
**Under en lång körning punkteras ett däck med sannolikheten 0,01. Bilen har 4 däck, och däcken påverkar inte varandra.<br>Hur stor är sannolikheten att minst ett däck punkteras?**

::: handskrift
typ: ma1a-minsten
variant: fordon
:::

::: textlosning
”Minst en” är komplementhändelsen till ”ingen”. Varje gång är sannolikheten att det inte händer $1 - 0{,}01 = 0{,}99$. Att det inte händer någon av de 4 gångerna:

$$ P(\text{ingen punktering}) = 0{,}99^{4} \approx 0{,}9606 $$

Komplementet:

$$ P(\text{minst en punktering}) = 1 - 0{,}9606 = 0{,}0394 $$

**Svar:** Cirka 3,9 %
:::
:::

::: variant frisor
**En kund avbokar sent med sannolikheten 0,1. En dag finns 6 bokningar.<br>Hur stor är sannolikheten att minst en kund avbokar sent den dagen?**

::: handskrift
typ: ma1a-minsten
variant: frisor
:::

::: textlosning
”Minst en” är komplementhändelsen till ”ingen”. Varje gång är sannolikheten att det inte händer $1 - 0{,}1 = 0{,}9$. Att det inte händer någon av de 6 gångerna:

$$ P(\text{ingen avbokning}) = 0{,}9^{6} \approx 0{,}5314 $$

Komplementet:

$$ P(\text{minst en avbokning}) = 1 - 0{,}5314 = 0{,}4686 $$

**Svar:** Cirka 47 %
:::
:::

::: variant handel
**En kund lämnar tillbaka en sorts jacka med sannolikheten 0,02. Butiken säljer 30 jackor en vecka.<br>Hur stor är sannolikheten att minst en jacka lämnas tillbaka?**

::: handskrift
typ: ma1a-minsten
variant: handel
:::

::: textlosning
”Minst en” är komplementhändelsen till ”ingen”. Varje gång är sannolikheten att det inte händer $1 - 0{,}02 = 0{,}98$. Att det inte händer någon av de 30 gångerna:

$$ P(\text{ingen retur}) = 0{,}98^{30} \approx 0{,}5455 $$

Komplementet:

$$ P(\text{minst en retur}) = 1 - 0{,}5455 = 0{,}4545 $$

**Svar:** Cirka 45 %
:::
:::

::: variant hotell
**En gäst uteblir utan att avboka med sannolikheten 0,05. En natt finns 20 bokningar.<br>Hur stor är sannolikheten att minst en gäst uteblir?**

::: handskrift
typ: ma1a-minsten
variant: hotell
:::

::: textlosning
”Minst en” är komplementhändelsen till ”ingen”. Varje gång är sannolikheten att det inte händer $1 - 0{,}05 = 0{,}95$. Att det inte händer någon av de 20 gångerna:

$$ P(\text{ingen uteblir}) = 0{,}95^{20} \approx 0{,}3585 $$

Komplementet:

$$ P(\text{minst en uteblir}) = 1 - 0{,}3585 = 0{,}6415 $$

**Svar:** Cirka 64 %
:::
:::

::: variant industri
**En detalj blir felaktig med sannolikheten 0,02. En leverans innehåller 10 detaljer.<br>Hur stor är sannolikheten att minst en detalj i leveransen är felaktig?**

::: handskrift
typ: ma1a-minsten
variant: industri
:::

::: textlosning
”Minst en” är komplementhändelsen till ”ingen”. Varje gång är sannolikheten att det inte händer $1 - 0{,}02 = 0{,}98$. Att det inte händer någon av de 10 gångerna:

$$ P(\text{inget fel}) = 0{,}98^{10} \approx 0{,}8171 $$

Komplementet:

$$ P(\text{minst ett fel}) = 1 - 0{,}8171 = 0{,}1829 $$

**Svar:** Cirka 18 %
:::
:::

::: variant natur
**Ett frö gror med sannolikheten 0,8. I varje kruka sås 3 frön.<br>Hur stor är sannolikheten att minst ett frö gror i en kruka?**

::: handskrift
typ: ma1a-minsten
variant: natur
:::

::: textlosning
”Minst en” är komplementhändelsen till ”ingen”. Varje gång är sannolikheten att det inte händer $1 - 0{,}8 = 0{,}2$. Att det inte händer någon av de 3 gångerna:

$$ P(\text{inget gror}) = 0{,}2^{3} = 0{,}008 $$

Komplementet:

$$ P(\text{minst ett gror}) = 1 - 0{,}008 = 0{,}992 $$

**Svar:** 99,2 %
:::
:::

::: variant restaurang
**Gästerna uteblir från en bordsbokning med sannolikheten 0,1. En kväll finns 8 bokningar.<br>Hur stor är sannolikheten att minst ett bokat bord blir tomt?**

::: handskrift
typ: ma1a-minsten
variant: restaurang
:::

::: textlosning
”Minst en” är komplementhändelsen till ”ingen”. Varje gång är sannolikheten att det inte händer $1 - 0{,}1 = 0{,}9$. Att det inte händer någon av de 8 gångerna:

$$ P(\text{ingen uteblir}) = 0{,}9^{8} \approx 0{,}4305 $$

Komplementet:

$$ P(\text{minst en uteblir}) = 1 - 0{,}4305 = 0{,}5695 $$

**Svar:** Cirka 57 %
:::
:::

::: variant vvs
**En fastighet har två cirkulationspumpar. Var och en fungerar en vinterdag med sannolikheten 0,95, oberoende av den andra.<br>Hur stor är sannolikheten att minst en pump fungerar?**

::: handskrift
typ: ma1a-minsten
variant: vvs
:::

::: textlosning
”Minst en” är komplementhändelsen till ”ingen”. Varje gång är sannolikheten att det inte händer $1 - 0{,}95 = 0{,}05$. Att det inte händer någon av de 2 gångerna:

$$ P(\text{ingen fungerar}) = 0{,}05^{2} = 0{,}0025 $$

Komplementet:

$$ P(\text{minst en fungerar}) = 1 - 0{,}0025 = 0{,}9975 $$

**Svar:** Cirka 99,8 %
:::
:::

::: variant vard
**Ett snabbtest visar fel resultat med sannolikheten 0,05. En patient testas 4 gånger, och testen påverkar inte varandra.<br>Hur stor är sannolikheten att minst ett test visar fel?**

::: handskrift
typ: ma1a-minsten
variant: vard
:::

::: textlosning
”Minst en” är komplementhändelsen till ”ingen”. Varje gång är sannolikheten att det inte händer $1 - 0{,}05 = 0{,}95$. Att det inte händer någon av de 4 gångerna:

$$ P(\text{inget fel}) = 0{,}95^{4} \approx 0{,}8145 $$

Komplementet:

$$ P(\text{minst ett fel}) = 1 - 0{,}8145 = 0{,}1855 $$

**Svar:** Cirka 19 %
:::
:::
:::

## Spel och risk

I ett lotteri eller ett spel betalas bara en del av insatserna tillbaka
som vinster. Resten går till den som ordnar spelet. Räknar man på hela
lotteriet ser man hur mycket en spelare förlorar i genomsnitt.

En **risk** är sannolikheten att något dåligt händer. Risker jämförs ofta
genom att man räknar ut hur stor andel som drabbas i varje grupp.

::: exempel "Exempel 3 — Lotteriet"
hjälpmedel: utan
**En förening säljer 1 000 lotter för 10 kr styck. Vinsterna är 1 vinst på 2 000 kr, 5 vinster på 500 kr och 20 vinster på 100 kr.<br>a) Hur stor är sannolikheten att en lott ger vinst?<br>b) Hur många procent av pengarna som lotterna kostar betalas tillbaka som vinster?**

::: handskrift
typ: ma1a-lotteri
:::

::: textlosning
**a)** Antalet vinstlotter är $1 + 5 + 20 = 26$:

$$ P(\text{vinst}) = \frac{26}{1\,000} = 0{,}026 = 2{,}6\ \% $$

**Svar:** 0,026, alltså 2,6 %

**b)** Vinsterna är sammanlagt

$$ 2\,000 + 5 \cdot 500 + 20 \cdot 100 = 2\,000 + 2\,500 + 2\,000 = 6\,500 $$

Lotterna kostar sammanlagt $1\,000 \cdot 10 = 10\,000$ kr. Andelen som betalas tillbaka:

$$ \frac{6\,500}{10\,000} = 0{,}65 = 65\ \% $$

**Svar:** 65 %
:::
:::

I genomsnitt får man alltså tillbaka 6,50 kr för varje lott som kostar
10 kr. Den som köper många lotter förlorar i längden.

::: sammanfattning "Sammanfattning"
::: sampunkt "Komplementhändelse"
- Att händelsen inte inträffar.
- $P(\text{inte } A) = 1 - P(A)$
:::

::: sampunkt "Minst en"
- Komplementet till ”ingen”.
- $P(\text{minst en}) = 1 - P(\text{ingen})$
- Addera inte sannolikheterna.
:::

::: sampunkt "Spel"
- Bara en del av insatserna blir vinster.
- I längden förlorar spelaren.
:::

::: sampunkt "Risk"
- Sannolikheten att något dåligt händer.
- Jämför andelen som drabbas i varje grupp.
:::
:::
