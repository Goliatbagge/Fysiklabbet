---
id: ma1b-3.4
title: KPI och index
course: Matematik nivå 1b
chapter: Procentuella förändringar
chapterNumber: 3
section: '3.4'
---

# KPI och index

Hur mycket dyrare har det blivit att leva sedan dina föräldrar var unga?
För att kunna jämföra priser, löner och andra värden mellan olika år
används **indextal**. Ett år väljs till **basår** och får indextalet 100.
Alla andra års värden anges sedan i förhållande till basåret.

::: formel "Indextal"
$$
\text{index} = \frac{\text{värdet}}{\text{värdet under basåret}} \cdot 100
$$
:::

Ett indextal är alltså en procentuell jämförelse med basåret, skriven
utan procenttecken:

- Index **100** betyder samma värde som under basåret.
- Index **175** betyder att värdet är 75 % *högre* än under basåret.
- Index **91** betyder att värdet är 9 % *lägre* än under basåret.

Sambandet mellan indextal och förändringsfaktor är nära: divideras
indextalet med 100 fås förändringsfaktorn från basåret. Index 175
motsvarar förändringsfaktorn 1,75.

::: exempel "Exempel 1 — Bestäm indextal (Grund)"
hjälpmedel: utan
**Priset på en biobiljett var 80 kr år 2010 och 140 kr år 2023.<br>a) Bestäm biljettprisets indextal år 2023, med 2010 som basår.<br>b) Med hur många procent har priset ökat sedan basåret?**

::: handskrift
typ: indextal
:::

::: textlosning
**a)** Basåret är 2010, så basårets pris 80 kr motsvarar index 100.
Insättning i formeln för indextal ger

$$
\text{index} = \frac{140}{80} \cdot 100 = 1{,}75 \cdot 100 = 175
$$

**Svar:** Index 175

**b)** Basåret har alltid index 100. Indextalet 175 ligger
$175 - 100 = 75$ enheter över basåret, vilket betyder att priset är 75 %
högre än år 2010.

**Svar:** Priset har ökat med 75 %
:::
:::

## Konsumentprisindex (KPI)

Det mest använda indextalet i Sverige är **konsumentprisindex**, som
förkortas **KPI**. Statistikmyndigheten SCB mäter varje månad priset på
en stor ”varukorg” med sådant som hushållen faktiskt köper, till exempel mat,
hyra, kläder, el och resor. Priset räknas om till ett indextal. När KPI
stiger säger vi att det råder **inflation**: pengarna räcker till mindre,
eftersom samma varor kostar mer.

Tabellen visar KPI med 1980 som basår.

| År | KPI (basår 1980) |
|---|---|
| 1980 | 100 |
| 1990 | 207,8 |
| 2000 | 260,7 |
| 2010 | 303,5 |
| 2020 | 335,9 |
| 2023 | 403,7 |
| 2025 | 418,0 |

Källa: SCB, Statistikdatabasen, tabellen ”Konsumentprisindex (KPI)
fastställda årsmedeltal, totalt, 1980=100”. Värdena är avrundade till en
decimal.

Tabellen läses så här: år 2023 var den allmänna prisnivån cirka 304 %
högre än år 1980. Det som kostade 100 kr år 1980 kostade alltså i
genomsnitt knappt 404 kr år 2023.

Med KPI kan vi räkna om ett belopp från ett års penningvärde till ett
annat. Kvoten mellan de två årens indextal är förändringsfaktorn mellan
åren:

::: formel "Omräkning med index"
$$
\text{nytt belopp} = \text{gammalt belopp} \cdot
\frac{\text{index nya året}}{\text{index gamla året}}
$$
:::

::: exempel "Exempel 2 — Räkna om med KPI (Mellan)"
hjälpmedel: räknare
**En anställd hade månadslönen 21 500 kr år 2010. Vad motsvarar den
lönen i 2023 års penningvärde? KPI var 303,5 år 2010 och 403,7 år
2023.**

::: handskrift
typ: kpiomrakning
:::

::: textlosning
Förändringsfaktorn mellan åren är kvoten mellan indextalen:

$$
\frac{403{,}7}{303{,}5} = 1{,}3301\ldots
$$

Prisnivån var alltså cirka 33 % högre år 2023 än år 2010. Lönen räknas
om med samma faktor:

$$
21\,500 \cdot \frac{403{,}7}{303{,}5} = 28\,598{,}1\ldots\ \mathrm{kr}
\approx 28\,600\ \mathrm{kr}
$$

**Svar:** Cirka 28 600 kr
:::
:::

En lön jämförs ofta med KPI. Stiger lönen långsammare än KPI räcker den till
mindre än förut, och **köpkraften** minskar. Ändringen i köpkraft fås genom att
lönens förändringsfaktor divideras med prisnivåns. Lönen räknad i köpkraft
kallas **reallön**.

## Byta basår

Vilket år som helst kan vara basår. Sedan 2026 använder SCB 2020 som basår i
stället för 1980. Då räknas varje gammalt indextal om, så att år 2020 får index
100. Vi dividerar med 2020 års gamla indextal och multiplicerar med 100.

::: stegvis
| År | Basår 1980 | Basår 2020 |
|---|---|---|
| 2020 | 335,9 | $\dfrac{335{,}9}{335{,}9} \cdot 100$ $= 100$ |
| 2000 | 260,7 | $\dfrac{260{,}7}{335{,}9} \cdot 100$ $\approx 77{,}6$ |
| 2023 | 403,7 | $\dfrac{403{,}7}{335{,}9} \cdot 100$ $\approx 120{,}2$ |
:::

Alla indextal divideras med samma tal. Därför är kvoten mellan två års
indextal densamma vilket basår vi än väljer, och en omräkning med KPI ger
samma svar. Båda indextalen måste bara ha samma basår.

::: sammanfattning "Sammanfattning"

::: sampunkt "Indextal"
- Ett sätt att jämföra värden mellan **olika år**.
- Ett år väljs till **basår** och får indextalet **100**.
- Indextalet är
  $\dfrac{\text{värdet}}{\text{basårets värde}} \cdot 100$.
:::

::: sampunkt "Tolka indextalet"
- Index **175**: 75 % **högre** än basåret.
- Index **91**: 9 % **lägre** än basåret.
- Dividera indextalet med 100, så får du **förändringsfaktorn** från
  basåret. Index 175 motsvarar 1,75.
:::

::: sampunkt "Konsumentprisindex"
- **KPI** mäter priset på en varukorg med det hushållen faktiskt köper:
  mat, hyra, kläder, el, resor.
- Mäts varje månad av SCB.
- Stiger KPI råder **inflation**: pengarna räcker till mindre.
- **Reallön**: lönen räknad i köpkraft.
:::

::: sampunkt "Räkna om mellan år"
- Multiplicera beloppet med
  $\dfrac{\text{index nya året}}{\text{index gamla året}}$.
- Kvoten mellan årens indextal är **förändringsfaktorn** mellan dem.
- Kvoten är densamma vilket basår som än används.
:::
:::
