---
id: ma1a-5.4
title: Ränta och amortering i kalkylprogram
course: Matematik nivå 1a
chapter: Privatekonomi
chapterNumber: 5
section: '5.4'
---

# Ränta och amortering i kalkylprogram

Ett lån på 5 år har 60 månader. Varje månad har sin egen skuld, sin egen
ränta och sin egen månadskostnad. Att räkna ut allt för hand tar lång tid. I
ett **kalkylprogram**, till exempel Excel eller Google Kalkylark, skriver vi
formeln en gång och kopierar den sedan. Programmet räknar ut resten. Ändrar
vi ett tal räknas allt om direkt.

## Celler och formler

Ett kalkylblad består av rutor som kallas **celler**. Kolumnerna har
bokstäver och raderna har nummer. Cellen i kolumn B på rad 3 heter B3.

En **formel** börjar alltid med ett likhetstecken. Formeln `=B2*1,05`
betyder: ta värdet i cell B2 och multiplicera med 1,05. B2 är en
**cellreferens**. Den säger i vilken cell formeln ska hämta talet.

| Räknesätt | Tecken | Exempel |
|---|---|---|
| addition | + | `=B2+500` |
| subtraktion | - | `=B2-D2` |
| multiplikation | * | `=B2*1,05` |
| division | / | `=C2/12` |

Skriv stora tal utan mellanslag, 90000 och inte 90 000. Decimaltal skrivs med
komma i ett svenskt kalkylprogram.

## Kopiera en formel nedåt

I cellens nedre högra hörn finns **fyllnadshandtaget**. Drar vi i det
kopieras formeln till cellerna under. Då ändras cellreferensen, så att den
går en rad nedåt för varje rad vi kopierar.

::: figur
<svg viewBox="0 0 304 192" width="361" height="228" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, sans-serif" role="img" aria-label="Ett kalkylblad med kolumnerna A och B. I B2 står 1000. I B3 står formeln =B2*1,05. När den kopieras nedåt blir den =B3*1,05 i B4 och =B4*1,05 i B5."><rect x="8" y="6" width="218" height="180" fill="#ffffff"/><rect x="8" y="6" width="218" height="30" fill="#e9edf0"/><rect x="8" y="6" width="32" height="180" fill="#e9edf0"/><rect x="92" y="66" width="134" height="30" fill="#fbe3d0"/><line x1="8" y1="6" x2="226" y2="6" stroke="#b6b9bc" stroke-width="1"/><line x1="8" y1="36" x2="226" y2="36" stroke="#b6b9bc" stroke-width="1"/><line x1="8" y1="66" x2="226" y2="66" stroke="#b6b9bc" stroke-width="1"/><line x1="8" y1="96" x2="226" y2="96" stroke="#b6b9bc" stroke-width="1"/><line x1="8" y1="126" x2="226" y2="126" stroke="#b6b9bc" stroke-width="1"/><line x1="8" y1="156" x2="226" y2="156" stroke="#b6b9bc" stroke-width="1"/><line x1="8" y1="186" x2="226" y2="186" stroke="#b6b9bc" stroke-width="1"/><line x1="8" y1="6" x2="8" y2="186" stroke="#b6b9bc" stroke-width="1"/><line x1="40" y1="6" x2="40" y2="186" stroke="#b6b9bc" stroke-width="1"/><line x1="92" y1="6" x2="92" y2="186" stroke="#b6b9bc" stroke-width="1"/><line x1="226" y1="6" x2="226" y2="186" stroke="#b6b9bc" stroke-width="1"/><text x="66" y="27" font-size="16" text-anchor="middle" font-weight="500" fill="#1f2933">A</text><text x="159" y="27" font-size="16" text-anchor="middle" font-weight="500" fill="#1f2933">B</text><text x="24" y="57" font-size="16" text-anchor="middle" font-weight="500" fill="#5b6470">1</text><text x="24" y="87" font-size="16" text-anchor="middle" font-weight="500" fill="#5b6470">2</text><text x="24" y="117" font-size="16" text-anchor="middle" font-weight="500" fill="#5b6470">3</text><text x="24" y="147" font-size="16" text-anchor="middle" font-weight="500" fill="#5b6470">4</text><text x="24" y="177" font-size="16" text-anchor="middle" font-weight="500" fill="#5b6470">5</text><text x="66" y="57" font-size="16" text-anchor="middle" font-weight="500" fill="#1f2933">År</text><text x="159" y="57" font-size="16" text-anchor="middle" font-weight="500" fill="#1f2933">Belopp</text><text x="66" y="87" font-size="16" text-anchor="middle" font-weight="500" fill="#1f2933">0</text><text x="66" y="117" font-size="16" text-anchor="middle" font-weight="500" fill="#1f2933">1</text><text x="66" y="147" font-size="16" text-anchor="middle" font-weight="500" fill="#1f2933">2</text><text x="66" y="177" font-size="16" text-anchor="middle" font-weight="500" fill="#1f2933">3</text><text x="159" y="87" font-size="16" text-anchor="middle" font-weight="600" fill="#b8480f">1000</text><text x="159" y="117" font-size="16" text-anchor="middle" font-weight="600" fill="#1f2933">=<tspan fill="#b8480f">B2</tspan>*1,05</text><text x="159" y="147" font-size="16" text-anchor="middle" font-weight="500" fill="#1f2933">=<tspan fill="#1f2933">B3</tspan>*1,05</text><text x="159" y="177" font-size="16" text-anchor="middle" font-weight="500" fill="#1f2933">=<tspan fill="#1f2933">B4</tspan>*1,05</text><rect x="92" y="96" width="134" height="30" fill="none" stroke="#1f5fa8" stroke-width="2.6"/><rect x="221" y="121" width="10" height="10" fill="#1f5fa8"/><text x="236" y="117" font-size="16" text-anchor="start" font-weight="600" fill="#1f5fa8">kopiera</text><line x1="264" y1="128" x2="264" y2="176" stroke="#1f5fa8" stroke-width="2.6"/><polygon points="258,175 264,185 270,175" fill="#1f5fa8"/></svg>

Alla formlerna gör samma sak: de tar värdet i cellen ovanför gånger 1,05.
:::

B3 visar 1050, som är 1,05 gånger 1000. B4 visar sedan 1,05 gånger 1050, och så
vidare. Det är precis så ränta på ränta fungerar.

::: exempel "Exempel 1 — En sparplan (Grund)"
hjälpmedel: räknare
::: variant standard
**Julia sparar till en resa. Hon har 10 000 kr på ett sparkonto med räntan 3 % per år, och i slutet av varje år sätter hon in 6 000 kr till. Julia gör en sparplan i ett kalkylprogram, som bladet nedan.<br>a) Vilken formel ska stå i B3?<br>b) Formeln i B3 kopieras nedåt. Vilken formel står då i B6?<br>c) Hur mycket pengar finns det efter 2 år?**

|   | A | B |
|---|---|---|
| 1 | År | Belopp |
| 2 | 0 | 10000 |
| 3 | 1 | |
| 4 | 2 | |

::: handskrift
typ: ma1a-sparplan
variant: standard
:::

::: textlosning
**a)** Räntan är 3 %, så förändringsfaktorn är

$$
100\ \% + 3\ \% = 103\ \% = 1{,}03
$$

Beloppet i B3 är beloppet i B2 gånger 1,03, plus 6 000 kr.

**Svar:** `=B2*1,03+6000`

**b)** Formeln hämtar alltid värdet i cellen ovanför. Ovanför B6 ligger B5.

**Svar:** `=B5*1,03+6000`

**c)** År 2 står på rad 4, så svaret är det som B4 visar. B3 visar

$$
1{,}03 \cdot 10\,000\ \mathrm{kr} + 6\,000\ \mathrm{kr} = 16\,300\ \mathrm{kr}
$$

och B4 visar

$$
1{,}03 \cdot 16\,300\ \mathrm{kr} + 6\,000\ \mathrm{kr} = 22\,789\ \mathrm{kr}
$$

**Svar:** 22 789 kr
:::
:::

::: variant barn
**Hugo jobbar extra som fritidsledare och sparar till en dator. Han har 12 000 kr på ett sparkonto med räntan 2 % per år, och i slutet av varje år sätter han in 5 000 kr till. Hugo gör en sparplan i ett kalkylprogram, som bladet nedan.<br>a) Vilken formel ska stå i B3?<br>b) Formeln i B3 kopieras nedåt. Vilken formel står då i B6?<br>c) Hur mycket pengar finns det efter 2 år?**

|   | A | B |
|---|---|---|
| 1 | År | Belopp |
| 2 | 0 | 12000 |
| 3 | 1 | |
| 4 | 2 | |

::: handskrift
typ: ma1a-sparplan
variant: barn
:::

::: textlosning
**a)** Räntan är 2 %, så förändringsfaktorn är

$$
100\ \% + 2\ \% = 102\ \% = 1{,}02
$$

Beloppet i B3 är beloppet i B2 gånger 1,02, plus 5 000 kr.

**Svar:** `=B2*1,02+5000`

**b)** Formeln hämtar alltid värdet i cellen ovanför. Ovanför B6 ligger B5.

**Svar:** `=B5*1,02+5000`

**c)** År 2 står på rad 4, så svaret är det som B4 visar. B3 visar

$$
1{,}02 \cdot 12\,000\ \mathrm{kr} + 5\,000\ \mathrm{kr} = 17\,240\ \mathrm{kr}
$$

och B4 visar

$$
1{,}02 \cdot 17\,240\ \mathrm{kr} + 5\,000\ \mathrm{kr} = 22\,584{,}80\ \mathrm{kr}
$$

**Svar:** 22 584,80 kr
:::
:::

::: variant bygg
**Kevin är betongarbetare och sparar till en sommarstuga. Han har 30 000 kr på ett sparkonto med räntan 3 % per år, och i slutet av varje år sätter han in 12 000 kr till. Kevin gör en sparplan i ett kalkylprogram, som bladet nedan.<br>a) Vilken formel ska stå i B3?<br>b) Formeln i B3 kopieras nedåt. Vilken formel står då i B6?<br>c) Hur mycket pengar finns det efter 2 år?**

|   | A | B |
|---|---|---|
| 1 | År | Belopp |
| 2 | 0 | 30000 |
| 3 | 1 | |
| 4 | 2 | |

::: handskrift
typ: ma1a-sparplan
variant: bygg
:::

::: textlosning
**a)** Räntan är 3 %, så förändringsfaktorn är

$$
100\ \% + 3\ \% = 103\ \% = 1{,}03
$$

Beloppet i B3 är beloppet i B2 gånger 1,03, plus 12 000 kr.

**Svar:** `=B2*1,03+12000`

**b)** Formeln hämtar alltid värdet i cellen ovanför. Ovanför B6 ligger B5.

**Svar:** `=B5*1,03+12000`

**c)** År 2 står på rad 4, så svaret är det som B4 visar. B3 visar

$$
1{,}03 \cdot 30\,000\ \mathrm{kr} + 12\,000\ \mathrm{kr} = 42\,900\ \mathrm{kr}
$$

och B4 visar

$$
1{,}03 \cdot 42\,900\ \mathrm{kr} + 12\,000\ \mathrm{kr} = 56\,187\ \mathrm{kr}
$$

**Svar:** 56 187 kr
:::
:::

::: variant el
**Samira är elmontör och sparar till en motorcykel. Hon har 25 000 kr i en fond som antas växa med 4 % per år, och i slutet av varje år sätter hon in 10 000 kr till. Samira gör en sparplan i ett kalkylprogram, som bladet nedan.<br>a) Vilken formel ska stå i B3?<br>b) Formeln i B3 kopieras nedåt. Vilken formel står då i B6?<br>c) Hur mycket pengar finns det efter 2 år?**

|   | A | B |
|---|---|---|
| 1 | År | Belopp |
| 2 | 0 | 25000 |
| 3 | 1 | |
| 4 | 2 | |

::: handskrift
typ: ma1a-sparplan
variant: el
:::

::: textlosning
**a)** Fonden antas växa med 4 %, så förändringsfaktorn är

$$
100\ \% + 4\ \% = 104\ \% = 1{,}04
$$

Beloppet i B3 är beloppet i B2 gånger 1,04, plus 10 000 kr.

**Svar:** `=B2*1,04+10000`

**b)** Formeln hämtar alltid värdet i cellen ovanför. Ovanför B6 ligger B5.

**Svar:** `=B5*1,04+10000`

**c)** År 2 står på rad 4, så svaret är det som B4 visar. B3 visar

$$
1{,}04 \cdot 25\,000\ \mathrm{kr} + 10\,000\ \mathrm{kr} = 36\,000\ \mathrm{kr}
$$

och B4 visar

$$
1{,}04 \cdot 36\,000\ \mathrm{kr} + 10\,000\ \mathrm{kr} = 47\,440\ \mathrm{kr}
$$

**Svar:** 47 440 kr
:::
:::

::: variant fordon
**Linnea är lastbilschaufför och sparar till en husvagn. Hon har 20 000 kr på ett sparkonto med räntan 3 % per år, och i slutet av varje år sätter hon in 8 000 kr till. Linnea gör en sparplan i ett kalkylprogram, som bladet nedan.<br>a) Vilken formel ska stå i B3?<br>b) Formeln i B3 kopieras nedåt. Vilken formel står då i B6?<br>c) Hur mycket pengar finns det efter 2 år?**

|   | A | B |
|---|---|---|
| 1 | År | Belopp |
| 2 | 0 | 20000 |
| 3 | 1 | |
| 4 | 2 | |

::: handskrift
typ: ma1a-sparplan
variant: fordon
:::

::: textlosning
**a)** Räntan är 3 %, så förändringsfaktorn är

$$
100\ \% + 3\ \% = 103\ \% = 1{,}03
$$

Beloppet i B3 är beloppet i B2 gånger 1,03, plus 8 000 kr.

**Svar:** `=B2*1,03+8000`

**b)** Formeln hämtar alltid värdet i cellen ovanför. Ovanför B6 ligger B5.

**Svar:** `=B5*1,03+8000`

**c)** År 2 står på rad 4, så svaret är det som B4 visar. B3 visar

$$
1{,}03 \cdot 20\,000\ \mathrm{kr} + 8\,000\ \mathrm{kr} = 28\,600\ \mathrm{kr}
$$

och B4 visar

$$
1{,}03 \cdot 28\,600\ \mathrm{kr} + 8\,000\ \mathrm{kr} = 37\,458\ \mathrm{kr}
$$

**Svar:** 37 458 kr
:::
:::

::: variant frisor
**Theo är frisör och sparar till en lägenhet. Han har 40 000 kr i en fond som antas växa med 6 % per år, och i slutet av varje år sätter han in 12 000 kr till. Theo gör en sparplan i ett kalkylprogram, som bladet nedan.<br>a) Vilken formel ska stå i B3?<br>b) Formeln i B3 kopieras nedåt. Vilken formel står då i B6?<br>c) Hur mycket pengar finns det efter 2 år?**

|   | A | B |
|---|---|---|
| 1 | År | Belopp |
| 2 | 0 | 40000 |
| 3 | 1 | |
| 4 | 2 | |

::: handskrift
typ: ma1a-sparplan
variant: frisor
:::

::: textlosning
**a)** Fonden antas växa med 6 %, så förändringsfaktorn är

$$
100\ \% + 6\ \% = 106\ \% = 1{,}06
$$

Beloppet i B3 är beloppet i B2 gånger 1,06, plus 12 000 kr.

**Svar:** `=B2*1,06+12000`

**b)** Formeln hämtar alltid värdet i cellen ovanför. Ovanför B6 ligger B5.

**Svar:** `=B5*1,06+12000`

**c)** År 2 står på rad 4, så svaret är det som B4 visar. B3 visar

$$
1{,}06 \cdot 40\,000\ \mathrm{kr} + 12\,000\ \mathrm{kr} = 54\,400\ \mathrm{kr}
$$

och B4 visar

$$
1{,}06 \cdot 54\,400\ \mathrm{kr} + 12\,000\ \mathrm{kr} = 69\,664\ \mathrm{kr}
$$

**Svar:** 69 664 kr
:::
:::

::: variant handel
**Amanda jobbar i en butik och sparar till ett bröllop. Hon har 15 000 kr på ett sparkonto med räntan 3 % per år, och i slutet av varje år sätter hon in 9 000 kr till. Amanda gör en sparplan i ett kalkylprogram, som bladet nedan.<br>a) Vilken formel ska stå i B3?<br>b) Formeln i B3 kopieras nedåt. Vilken formel står då i B6?<br>c) Hur mycket pengar finns det efter 2 år?**

|   | A | B |
|---|---|---|
| 1 | År | Belopp |
| 2 | 0 | 15000 |
| 3 | 1 | |
| 4 | 2 | |

::: handskrift
typ: ma1a-sparplan
variant: handel
:::

::: textlosning
**a)** Räntan är 3 %, så förändringsfaktorn är

$$
100\ \% + 3\ \% = 103\ \% = 1{,}03
$$

Beloppet i B3 är beloppet i B2 gånger 1,03, plus 9 000 kr.

**Svar:** `=B2*1,03+9000`

**b)** Formeln hämtar alltid värdet i cellen ovanför. Ovanför B6 ligger B5.

**Svar:** `=B5*1,03+9000`

**c)** År 2 står på rad 4, så svaret är det som B4 visar. B3 visar

$$
1{,}03 \cdot 15\,000\ \mathrm{kr} + 9\,000\ \mathrm{kr} = 24\,450\ \mathrm{kr}
$$

och B4 visar

$$
1{,}03 \cdot 24\,450\ \mathrm{kr} + 9\,000\ \mathrm{kr} = 34\,183{,}50\ \mathrm{kr}
$$

**Svar:** 34 183,50 kr
:::
:::

::: variant hotell
**Leo jobbar i en hotellreception och sparar till en guideutbildning utomlands. Han har 8 000 kr på ett sparkonto med räntan 2 % per år, och i slutet av varje år sätter han in 6 000 kr till. Leo gör en sparplan i ett kalkylprogram, som bladet nedan.<br>a) Vilken formel ska stå i B3?<br>b) Formeln i B3 kopieras nedåt. Vilken formel står då i B6?<br>c) Hur mycket pengar finns det efter 2 år?**

|   | A | B |
|---|---|---|
| 1 | År | Belopp |
| 2 | 0 | 8000 |
| 3 | 1 | |
| 4 | 2 | |

::: handskrift
typ: ma1a-sparplan
variant: hotell
:::

::: textlosning
**a)** Räntan är 2 %, så förändringsfaktorn är

$$
100\ \% + 2\ \% = 102\ \% = 1{,}02
$$

Beloppet i B3 är beloppet i B2 gånger 1,02, plus 6 000 kr.

**Svar:** `=B2*1,02+6000`

**b)** Formeln hämtar alltid värdet i cellen ovanför. Ovanför B6 ligger B5.

**Svar:** `=B5*1,02+6000`

**c)** År 2 står på rad 4, så svaret är det som B4 visar. B3 visar

$$
1{,}02 \cdot 8\,000\ \mathrm{kr} + 6\,000\ \mathrm{kr} = 14\,160\ \mathrm{kr}
$$

och B4 visar

$$
1{,}02 \cdot 14\,160\ \mathrm{kr} + 6\,000\ \mathrm{kr} = 20\,443{,}20\ \mathrm{kr}
$$

**Svar:** 20 443,20 kr
:::
:::

::: variant industri
**Elin är CNC-operatör och sparar till en båt. Hon har 20 000 kr i en fond som antas växa med 5 % per år, och i slutet av varje år sätter hon in 12 000 kr till. Elin gör en sparplan i ett kalkylprogram, som bladet nedan.<br>a) Vilken formel ska stå i B3?<br>b) Formeln i B3 kopieras nedåt. Vilken formel står då i B6?<br>c) Hur mycket pengar finns det efter 2 år?**

|   | A | B |
|---|---|---|
| 1 | År | Belopp |
| 2 | 0 | 20000 |
| 3 | 1 | |
| 4 | 2 | |

::: handskrift
typ: ma1a-sparplan
variant: industri
:::

::: textlosning
**a)** Fonden antas växa med 5 %, så förändringsfaktorn är

$$
100\ \% + 5\ \% = 105\ \% = 1{,}05
$$

Beloppet i B3 är beloppet i B2 gånger 1,05, plus 12 000 kr.

**Svar:** `=B2*1,05+12000`

**b)** Formeln hämtar alltid värdet i cellen ovanför. Ovanför B6 ligger B5.

**Svar:** `=B5*1,05+12000`

**c)** År 2 står på rad 4, så svaret är det som B4 visar. B3 visar

$$
1{,}05 \cdot 20\,000\ \mathrm{kr} + 12\,000\ \mathrm{kr} = 33\,000\ \mathrm{kr}
$$

och B4 visar

$$
1{,}05 \cdot 33\,000\ \mathrm{kr} + 12\,000\ \mathrm{kr} = 46\,650\ \mathrm{kr}
$$

**Svar:** 46 650 kr
:::
:::

::: variant natur
**Erik är skogvaktare och sparar till en ny bil. Han har 50 000 kr på ett sparkonto med räntan 3 % per år, och i slutet av varje år sätter han in 20 000 kr till. Erik gör en sparplan i ett kalkylprogram, som bladet nedan.<br>a) Vilken formel ska stå i B3?<br>b) Formeln i B3 kopieras nedåt. Vilken formel står då i B6?<br>c) Hur mycket pengar finns det efter 2 år?**

|   | A | B |
|---|---|---|
| 1 | År | Belopp |
| 2 | 0 | 50000 |
| 3 | 1 | |
| 4 | 2 | |

::: handskrift
typ: ma1a-sparplan
variant: natur
:::

::: textlosning
**a)** Räntan är 3 %, så förändringsfaktorn är

$$
100\ \% + 3\ \% = 103\ \% = 1{,}03
$$

Beloppet i B3 är beloppet i B2 gånger 1,03, plus 20 000 kr.

**Svar:** `=B2*1,03+20000`

**b)** Formeln hämtar alltid värdet i cellen ovanför. Ovanför B6 ligger B5.

**Svar:** `=B5*1,03+20000`

**c)** År 2 står på rad 4, så svaret är det som B4 visar. B3 visar

$$
1{,}03 \cdot 50\,000\ \mathrm{kr} + 20\,000\ \mathrm{kr} = 71\,500\ \mathrm{kr}
$$

och B4 visar

$$
1{,}03 \cdot 71\,500\ \mathrm{kr} + 20\,000\ \mathrm{kr} = 93\,645\ \mathrm{kr}
$$

**Svar:** 93 645 kr
:::
:::

::: variant restaurang
**Nadia drömmer om ett eget café. Hon har 30 000 kr i en fond som antas växa med 4 % per år, och i slutet av varje år sätter hon in 15 000 kr till. Nadia gör en sparplan i ett kalkylprogram, som bladet nedan.<br>a) Vilken formel ska stå i B3?<br>b) Formeln i B3 kopieras nedåt. Vilken formel står då i B6?<br>c) Hur mycket pengar finns det efter 2 år?**

|   | A | B |
|---|---|---|
| 1 | År | Belopp |
| 2 | 0 | 30000 |
| 3 | 1 | |
| 4 | 2 | |

::: handskrift
typ: ma1a-sparplan
variant: restaurang
:::

::: textlosning
**a)** Fonden antas växa med 4 %, så förändringsfaktorn är

$$
100\ \% + 4\ \% = 104\ \% = 1{,}04
$$

Beloppet i B3 är beloppet i B2 gånger 1,04, plus 15 000 kr.

**Svar:** `=B2*1,04+15000`

**b)** Formeln hämtar alltid värdet i cellen ovanför. Ovanför B6 ligger B5.

**Svar:** `=B5*1,04+15000`

**c)** År 2 står på rad 4, så svaret är det som B4 visar. B3 visar

$$
1{,}04 \cdot 30\,000\ \mathrm{kr} + 15\,000\ \mathrm{kr} = 46\,200\ \mathrm{kr}
$$

och B4 visar

$$
1{,}04 \cdot 46\,200\ \mathrm{kr} + 15\,000\ \mathrm{kr} = 63\,048\ \mathrm{kr}
$$

**Svar:** 63 048 kr
:::
:::

::: variant vvs
**Oskar är fastighetsskötare och sparar till en buffert. Han har 15 000 kr på ett sparkonto med räntan 3 % per år, och i slutet av varje år sätter han in 10 000 kr till. Oskar gör en sparplan i ett kalkylprogram, som bladet nedan.<br>a) Vilken formel ska stå i B3?<br>b) Formeln i B3 kopieras nedåt. Vilken formel står då i B6?<br>c) Hur mycket pengar finns det efter 2 år?**

|   | A | B |
|---|---|---|
| 1 | År | Belopp |
| 2 | 0 | 15000 |
| 3 | 1 | |
| 4 | 2 | |

::: handskrift
typ: ma1a-sparplan
variant: vvs
:::

::: textlosning
**a)** Räntan är 3 %, så förändringsfaktorn är

$$
100\ \% + 3\ \% = 103\ \% = 1{,}03
$$

Beloppet i B3 är beloppet i B2 gånger 1,03, plus 10 000 kr.

**Svar:** `=B2*1,03+10000`

**b)** Formeln hämtar alltid värdet i cellen ovanför. Ovanför B6 ligger B5.

**Svar:** `=B5*1,03+10000`

**c)** År 2 står på rad 4, så svaret är det som B4 visar. B3 visar

$$
1{,}03 \cdot 15\,000\ \mathrm{kr} + 10\,000\ \mathrm{kr} = 25\,450\ \mathrm{kr}
$$

och B4 visar

$$
1{,}03 \cdot 25\,450\ \mathrm{kr} + 10\,000\ \mathrm{kr} = 36\,213{,}50\ \mathrm{kr}
$$

**Svar:** 36 213,50 kr
:::
:::

::: variant vard
**Fatima är undersköterska och sparar till ett nytt kök. Hon har 10 000 kr på ett sparkonto med räntan 2 % per år, och i slutet av varje år sätter hon in 6 000 kr till. Fatima gör en sparplan i ett kalkylprogram, som bladet nedan.<br>a) Vilken formel ska stå i B3?<br>b) Formeln i B3 kopieras nedåt. Vilken formel står då i B6?<br>c) Hur mycket pengar finns det efter 2 år?**

|   | A | B |
|---|---|---|
| 1 | År | Belopp |
| 2 | 0 | 10000 |
| 3 | 1 | |
| 4 | 2 | |

::: handskrift
typ: ma1a-sparplan
variant: vard
:::

::: textlosning
**a)** Räntan är 2 %, så förändringsfaktorn är

$$
100\ \% + 2\ \% = 102\ \% = 1{,}02
$$

Beloppet i B3 är beloppet i B2 gånger 1,02, plus 6 000 kr.

**Svar:** `=B2*1,02+6000`

**b)** Formeln hämtar alltid värdet i cellen ovanför. Ovanför B6 ligger B5.

**Svar:** `=B5*1,02+6000`

**c)** År 2 står på rad 4, så svaret är det som B4 visar. B3 visar

$$
1{,}02 \cdot 10\,000\ \mathrm{kr} + 6\,000\ \mathrm{kr} = 16\,200\ \mathrm{kr}
$$

och B4 visar

$$
1{,}02 \cdot 16\,200\ \mathrm{kr} + 6\,000\ \mathrm{kr} = 22\,524\ \mathrm{kr}
$$

**Svar:** 22 524 kr
:::
:::
:::

## En lånetabell steg för steg

I avsnitt 5.3 lånade Ella 120 000 kr till en bil, med räntan 6 % per år och
rak amortering i 5 år. I kalkylbladet nedan görs en lånetabell för hela
lånet, månad för månad. Klicka fram stegen ett i taget.

::: minisim
typ: kalkylblad
scen: ma1a-lan
:::

Räntan minskar med 10 kr varje månad, eftersom skulden minskar. Därför minskar
också månadskostnaden. Summan längst ned visar att Ella betalar 138 300 kr
totalt. Räntan är det hon betalar utöver lånet:

$$
138\,300\ \mathrm{kr} - 120\,000\ \mathrm{kr} = 18\,300\ \mathrm{kr}
$$

::: formel "Formlerna i en lånetabell"
Exemplet är Ellas lån. Skulden står i kolumn B, räntan i C och månadskostnaden
i D. Den första månaden står på rad 2.

- **Skulden nästa månad:** skulden minus amorteringen. I B3 står `=B2-2000`.
- **Räntan för en månad:** skulden gånger räntesatsen, delat med 12. I C2 står
  `=B2*0,06/12`.
- **Månadskostnaden:** räntan plus amorteringen. I D2 står `=C2+2000`.
- **Summan** av alla celler från D2 till och med D61: `=SUMMA(D2:D61)`. I
  Google Kalkylark heter funktionen SUM.
:::

Med ett **annuitetslån** är månadskostnaden lika stor varje månad. I början är
räntan som störst och amorteringen som minst. Vid ett sådant lån räcker det att
multiplicera månadskostnaden med antalet månader för att få det man betalar totalt.

::: exempel "Exempel 2 — Formlerna i lånetabellen (Mellan)"
hjälpmedel: räknare
::: variant standard
**Noah lånar 108 000 kr till en begagnad båt. Räntan är 8 % per år, och lånet ska betalas tillbaka med lika stor amortering varje månad i 3 år. Bladet nedan visar början på en lånetabell i ett kalkylprogram.<br>a) Vilken formel ska stå i B3, så att den visar skulden den andra månaden?<br>b) Vilka formler ska stå i C2 och D2?<br>c) Vilket belopp visar D3?**

|   | A | B | C | D |
|---|---|---|---|---|
| 1 | Månad | Skuld | Ränta | Kostnad |
| 2 | 1 | 108000 | | |
| 3 | 2 | | | |
| 4 | 3 | | | |

::: handskrift
typ: ma1a-lanformler
variant: standard
:::

::: textlosning
**a)** 3 år är $3 \cdot 12 = 36$ månader. Lånet delas lika på alla månaderna, så amorteringen är

$$
\dfrac{108\,000\ \mathrm{kr}}{36} = 3\,000\ \mathrm{kr}
$$

Skulden i B3 är skulden i B2 minus amorteringen.

**Svar:** `=B2-3000`

**b)** Räntesatsen 8 % är 0,08 i decimalform. Räntan för ett år är skulden gånger räntesatsen, och för en månad delar vi med 12. Månadskostnaden är räntan plus amorteringen.

**Svar:** C2: `=B2*0,08/12`&emsp;&emsp;D2: `=C2+3000`

**c)** D3 visar månadskostnaden den andra månaden. Skulden är då

$$
108\,000\ \mathrm{kr} - 3\,000\ \mathrm{kr} = 105\,000\ \mathrm{kr}
$$

Räntan för den månaden är

$$
\dfrac{0{,}08 \cdot 105\,000\ \mathrm{kr}}{12} = 700\ \mathrm{kr}
$$

och månadskostnaden

$$
700\ \mathrm{kr} + 3\,000\ \mathrm{kr} = 3\,700\ \mathrm{kr}
$$

**Svar:** 3 700 kr
:::
:::

::: variant barn
**En förskola lånar 48 000 kr till en lådcykel för utflykter. Räntan är 6 % per år, och lånet ska betalas tillbaka med lika stor amortering varje månad i 4 år. Bladet nedan visar början på en lånetabell i ett kalkylprogram.<br>a) Vilken formel ska stå i B3, så att den visar skulden den andra månaden?<br>b) Vilka formler ska stå i C2 och D2?<br>c) Vilket belopp visar D3?**

|   | A | B | C | D |
|---|---|---|---|---|
| 1 | Månad | Skuld | Ränta | Kostnad |
| 2 | 1 | 48000 | | |
| 3 | 2 | | | |
| 4 | 3 | | | |

::: handskrift
typ: ma1a-lanformler
variant: barn
:::

::: textlosning
**a)** 4 år är $4 \cdot 12 = 48$ månader. Lånet delas lika på alla månaderna, så amorteringen är

$$
\dfrac{48\,000\ \mathrm{kr}}{48} = 1\,000\ \mathrm{kr}
$$

Skulden i B3 är skulden i B2 minus amorteringen.

**Svar:** `=B2-1000`

**b)** Räntesatsen 6 % är 0,06 i decimalform. Räntan för ett år är skulden gånger räntesatsen, och för en månad delar vi med 12. Månadskostnaden är räntan plus amorteringen.

**Svar:** C2: `=B2*0,06/12`&emsp;&emsp;D2: `=C2+1000`

**c)** D3 visar månadskostnaden den andra månaden. Skulden är då

$$
48\,000\ \mathrm{kr} - 1\,000\ \mathrm{kr} = 47\,000\ \mathrm{kr}
$$

Räntan för den månaden är

$$
\dfrac{0{,}06 \cdot 47\,000\ \mathrm{kr}}{12} = 235\ \mathrm{kr}
$$

och månadskostnaden

$$
235\ \mathrm{kr} + 1\,000\ \mathrm{kr} = 1\,235\ \mathrm{kr}
$$

**Svar:** 1 235 kr
:::
:::

::: variant bygg
**En byggfirma lånar 180 000 kr till en saxlift. Räntan är 8 % per år, och lånet ska betalas tillbaka med lika stor amortering varje månad i 5 år. Bladet nedan visar början på en lånetabell i ett kalkylprogram.<br>a) Vilken formel ska stå i B3, så att den visar skulden den andra månaden?<br>b) Vilka formler ska stå i C2 och D2?<br>c) Vilket belopp visar D3?**

|   | A | B | C | D |
|---|---|---|---|---|
| 1 | Månad | Skuld | Ränta | Kostnad |
| 2 | 1 | 180000 | | |
| 3 | 2 | | | |
| 4 | 3 | | | |

::: handskrift
typ: ma1a-lanformler
variant: bygg
:::

::: textlosning
**a)** 5 år är $5 \cdot 12 = 60$ månader. Lånet delas lika på alla månaderna, så amorteringen är

$$
\dfrac{180\,000\ \mathrm{kr}}{60} = 3\,000\ \mathrm{kr}
$$

Skulden i B3 är skulden i B2 minus amorteringen.

**Svar:** `=B2-3000`

**b)** Räntesatsen 8 % är 0,08 i decimalform. Räntan för ett år är skulden gånger räntesatsen, och för en månad delar vi med 12. Månadskostnaden är räntan plus amorteringen.

**Svar:** C2: `=B2*0,08/12`&emsp;&emsp;D2: `=C2+3000`

**c)** D3 visar månadskostnaden den andra månaden. Skulden är då

$$
180\,000\ \mathrm{kr} - 3\,000\ \mathrm{kr} = 177\,000\ \mathrm{kr}
$$

Räntan för den månaden är

$$
\dfrac{0{,}08 \cdot 177\,000\ \mathrm{kr}}{12} = 1\,180\ \mathrm{kr}
$$

och månadskostnaden

$$
1\,180\ \mathrm{kr} + 3\,000\ \mathrm{kr} = 4\,180\ \mathrm{kr}
$$

**Svar:** 4 180 kr
:::
:::

::: variant el
**En elfirma lånar 144 000 kr för att bygga om sitt lager. Räntan är 8 % per år, och lånet ska betalas tillbaka med lika stor amortering varje månad i 4 år. Bladet nedan visar början på en lånetabell i ett kalkylprogram.<br>a) Vilken formel ska stå i B3, så att den visar skulden den andra månaden?<br>b) Vilka formler ska stå i C2 och D2?<br>c) Vilket belopp visar D3?**

|   | A | B | C | D |
|---|---|---|---|---|
| 1 | Månad | Skuld | Ränta | Kostnad |
| 2 | 1 | 144000 | | |
| 3 | 2 | | | |
| 4 | 3 | | | |

::: handskrift
typ: ma1a-lanformler
variant: el
:::

::: textlosning
**a)** 4 år är $4 \cdot 12 = 48$ månader. Lånet delas lika på alla månaderna, så amorteringen är

$$
\dfrac{144\,000\ \mathrm{kr}}{48} = 3\,000\ \mathrm{kr}
$$

Skulden i B3 är skulden i B2 minus amorteringen.

**Svar:** `=B2-3000`

**b)** Räntesatsen 8 % är 0,08 i decimalform. Räntan för ett år är skulden gånger räntesatsen, och för en månad delar vi med 12. Månadskostnaden är räntan plus amorteringen.

**Svar:** C2: `=B2*0,08/12`&emsp;&emsp;D2: `=C2+3000`

**c)** D3 visar månadskostnaden den andra månaden. Skulden är då

$$
144\,000\ \mathrm{kr} - 3\,000\ \mathrm{kr} = 141\,000\ \mathrm{kr}
$$

Räntan för den månaden är

$$
\dfrac{0{,}08 \cdot 141\,000\ \mathrm{kr}}{12} = 940\ \mathrm{kr}
$$

och månadskostnaden

$$
940\ \mathrm{kr} + 3\,000\ \mathrm{kr} = 3\,940\ \mathrm{kr}
$$

**Svar:** 3 940 kr
:::
:::

::: variant fordon
**En bilverkstad lånar 720 000 kr till en lackeringsbox. Räntan är 6 % per år, och lånet ska betalas tillbaka med lika stor amortering varje månad i 6 år. Bladet nedan visar början på en lånetabell i ett kalkylprogram.<br>a) Vilken formel ska stå i B3, så att den visar skulden den andra månaden?<br>b) Vilka formler ska stå i C2 och D2?<br>c) Vilket belopp visar D3?**

|   | A | B | C | D |
|---|---|---|---|---|
| 1 | Månad | Skuld | Ränta | Kostnad |
| 2 | 1 | 720000 | | |
| 3 | 2 | | | |
| 4 | 3 | | | |

::: handskrift
typ: ma1a-lanformler
variant: fordon
:::

::: textlosning
**a)** 6 år är $6 \cdot 12 = 72$ månader. Lånet delas lika på alla månaderna, så amorteringen är

$$
\dfrac{720\,000\ \mathrm{kr}}{72} = 10\,000\ \mathrm{kr}
$$

Skulden i B3 är skulden i B2 minus amorteringen.

**Svar:** `=B2-10000`

**b)** Räntesatsen 6 % är 0,06 i decimalform. Räntan för ett år är skulden gånger räntesatsen, och för en månad delar vi med 12. Månadskostnaden är räntan plus amorteringen.

**Svar:** C2: `=B2*0,06/12`&emsp;&emsp;D2: `=C2+10000`

**c)** D3 visar månadskostnaden den andra månaden. Skulden är då

$$
720\,000\ \mathrm{kr} - 10\,000\ \mathrm{kr} = 710\,000\ \mathrm{kr}
$$

Räntan för den månaden är

$$
\dfrac{0{,}06 \cdot 710\,000\ \mathrm{kr}}{12} = 3\,550\ \mathrm{kr}
$$

och månadskostnaden

$$
3\,550\ \mathrm{kr} + 10\,000\ \mathrm{kr} = 13\,550\ \mathrm{kr}
$$

**Svar:** 13 550 kr
:::
:::

::: variant frisor
**En frisörsalong lånar 48 000 kr till en ny reception och soffor för väntande kunder. Räntan är 6 % per år, och lånet ska betalas tillbaka med lika stor amortering varje månad i 2 år. Bladet nedan visar början på en lånetabell i ett kalkylprogram.<br>a) Vilken formel ska stå i B3, så att den visar skulden den andra månaden?<br>b) Vilka formler ska stå i C2 och D2?<br>c) Vilket belopp visar D3?**

|   | A | B | C | D |
|---|---|---|---|---|
| 1 | Månad | Skuld | Ränta | Kostnad |
| 2 | 1 | 48000 | | |
| 3 | 2 | | | |
| 4 | 3 | | | |

::: handskrift
typ: ma1a-lanformler
variant: frisor
:::

::: textlosning
**a)** 2 år är $2 \cdot 12 = 24$ månader. Lånet delas lika på alla månaderna, så amorteringen är

$$
\dfrac{48\,000\ \mathrm{kr}}{24} = 2\,000\ \mathrm{kr}
$$

Skulden i B3 är skulden i B2 minus amorteringen.

**Svar:** `=B2-2000`

**b)** Räntesatsen 6 % är 0,06 i decimalform. Räntan för ett år är skulden gånger räntesatsen, och för en månad delar vi med 12. Månadskostnaden är räntan plus amorteringen.

**Svar:** C2: `=B2*0,06/12`&emsp;&emsp;D2: `=C2+2000`

**c)** D3 visar månadskostnaden den andra månaden. Skulden är då

$$
48\,000\ \mathrm{kr} - 2\,000\ \mathrm{kr} = 46\,000\ \mathrm{kr}
$$

Räntan för den månaden är

$$
\dfrac{0{,}06 \cdot 46\,000\ \mathrm{kr}}{12} = 230\ \mathrm{kr}
$$

och månadskostnaden

$$
230\ \mathrm{kr} + 2\,000\ \mathrm{kr} = 2\,230\ \mathrm{kr}
$$

**Svar:** 2 230 kr
:::
:::

::: variant handel
**En cykelbutik lånar 72 000 kr till ett larm och nya säkerhetsdörrar. Räntan är 6 % per år, och lånet ska betalas tillbaka med lika stor amortering varje månad i 3 år. Bladet nedan visar början på en lånetabell i ett kalkylprogram.<br>a) Vilken formel ska stå i B3, så att den visar skulden den andra månaden?<br>b) Vilka formler ska stå i C2 och D2?<br>c) Vilket belopp visar D3?**

|   | A | B | C | D |
|---|---|---|---|---|
| 1 | Månad | Skuld | Ränta | Kostnad |
| 2 | 1 | 72000 | | |
| 3 | 2 | | | |
| 4 | 3 | | | |

::: handskrift
typ: ma1a-lanformler
variant: handel
:::

::: textlosning
**a)** 3 år är $3 \cdot 12 = 36$ månader. Lånet delas lika på alla månaderna, så amorteringen är

$$
\dfrac{72\,000\ \mathrm{kr}}{36} = 2\,000\ \mathrm{kr}
$$

Skulden i B3 är skulden i B2 minus amorteringen.

**Svar:** `=B2-2000`

**b)** Räntesatsen 6 % är 0,06 i decimalform. Räntan för ett år är skulden gånger räntesatsen, och för en månad delar vi med 12. Månadskostnaden är räntan plus amorteringen.

**Svar:** C2: `=B2*0,06/12`&emsp;&emsp;D2: `=C2+2000`

**c)** D3 visar månadskostnaden den andra månaden. Skulden är då

$$
72\,000\ \mathrm{kr} - 2\,000\ \mathrm{kr} = 70\,000\ \mathrm{kr}
$$

Räntan för den månaden är

$$
\dfrac{0{,}06 \cdot 70\,000\ \mathrm{kr}}{12} = 350\ \mathrm{kr}
$$

och månadskostnaden

$$
350\ \mathrm{kr} + 2\,000\ \mathrm{kr} = 2\,350\ \mathrm{kr}
$$

**Svar:** 2 350 kr
:::
:::

::: variant hotell
**Ett hotell lånar 240 000 kr till en ny bastu. Räntan är 6 % per år, och lånet ska betalas tillbaka med lika stor amortering varje månad i 5 år. Bladet nedan visar början på en lånetabell i ett kalkylprogram.<br>a) Vilken formel ska stå i B3, så att den visar skulden den andra månaden?<br>b) Vilka formler ska stå i C2 och D2?<br>c) Vilket belopp visar D3?**

|   | A | B | C | D |
|---|---|---|---|---|
| 1 | Månad | Skuld | Ränta | Kostnad |
| 2 | 1 | 240000 | | |
| 3 | 2 | | | |
| 4 | 3 | | | |

::: handskrift
typ: ma1a-lanformler
variant: hotell
:::

::: textlosning
**a)** 5 år är $5 \cdot 12 = 60$ månader. Lånet delas lika på alla månaderna, så amorteringen är

$$
\dfrac{240\,000\ \mathrm{kr}}{60} = 4\,000\ \mathrm{kr}
$$

Skulden i B3 är skulden i B2 minus amorteringen.

**Svar:** `=B2-4000`

**b)** Räntesatsen 6 % är 0,06 i decimalform. Räntan för ett år är skulden gånger räntesatsen, och för en månad delar vi med 12. Månadskostnaden är räntan plus amorteringen.

**Svar:** C2: `=B2*0,06/12`&emsp;&emsp;D2: `=C2+4000`

**c)** D3 visar månadskostnaden den andra månaden. Skulden är då

$$
240\,000\ \mathrm{kr} - 4\,000\ \mathrm{kr} = 236\,000\ \mathrm{kr}
$$

Räntan för den månaden är

$$
\dfrac{0{,}06 \cdot 236\,000\ \mathrm{kr}}{12} = 1\,180\ \mathrm{kr}
$$

och månadskostnaden

$$
1\,180\ \mathrm{kr} + 4\,000\ \mathrm{kr} = 5\,180\ \mathrm{kr}
$$

**Svar:** 5 180 kr
:::
:::

::: variant industri
**En verkstad lånar 960 000 kr till en truck och lagerhyllor. Räntan är 6 % per år, och lånet ska betalas tillbaka med lika stor amortering varje månad i 8 år. Bladet nedan visar början på en lånetabell i ett kalkylprogram.<br>a) Vilken formel ska stå i B3, så att den visar skulden den andra månaden?<br>b) Vilka formler ska stå i C2 och D2?<br>c) Vilket belopp visar D3?**

|   | A | B | C | D |
|---|---|---|---|---|
| 1 | Månad | Skuld | Ränta | Kostnad |
| 2 | 1 | 960000 | | |
| 3 | 2 | | | |
| 4 | 3 | | | |

::: handskrift
typ: ma1a-lanformler
variant: industri
:::

::: textlosning
**a)** 8 år är $8 \cdot 12 = 96$ månader. Lånet delas lika på alla månaderna, så amorteringen är

$$
\dfrac{960\,000\ \mathrm{kr}}{96} = 10\,000\ \mathrm{kr}
$$

Skulden i B3 är skulden i B2 minus amorteringen.

**Svar:** `=B2-10000`

**b)** Räntesatsen 6 % är 0,06 i decimalform. Räntan för ett år är skulden gånger räntesatsen, och för en månad delar vi med 12. Månadskostnaden är räntan plus amorteringen.

**Svar:** C2: `=B2*0,06/12`&emsp;&emsp;D2: `=C2+10000`

**c)** D3 visar månadskostnaden den andra månaden. Skulden är då

$$
960\,000\ \mathrm{kr} - 10\,000\ \mathrm{kr} = 950\,000\ \mathrm{kr}
$$

Räntan för den månaden är

$$
\dfrac{0{,}06 \cdot 950\,000\ \mathrm{kr}}{12} = 4\,750\ \mathrm{kr}
$$

och månadskostnaden

$$
4\,750\ \mathrm{kr} + 10\,000\ \mathrm{kr} = 14\,750\ \mathrm{kr}
$$

**Svar:** 14 750 kr
:::
:::

::: variant natur
**En lantbrukare lånar 600 000 kr till en begagnad skördetröska. Räntan är 6 % per år, och lånet ska betalas tillbaka med lika stor amortering varje månad i 10 år. Bladet nedan visar början på en lånetabell i ett kalkylprogram.<br>a) Vilken formel ska stå i B3, så att den visar skulden den andra månaden?<br>b) Vilka formler ska stå i C2 och D2?<br>c) Vilket belopp visar D3?**

|   | A | B | C | D |
|---|---|---|---|---|
| 1 | Månad | Skuld | Ränta | Kostnad |
| 2 | 1 | 600000 | | |
| 3 | 2 | | | |
| 4 | 3 | | | |

::: handskrift
typ: ma1a-lanformler
variant: natur
:::

::: textlosning
**a)** 10 år är $10 \cdot 12 = 120$ månader. Lånet delas lika på alla månaderna, så amorteringen är

$$
\dfrac{600\,000\ \mathrm{kr}}{120} = 5\,000\ \mathrm{kr}
$$

Skulden i B3 är skulden i B2 minus amorteringen.

**Svar:** `=B2-5000`

**b)** Räntesatsen 6 % är 0,06 i decimalform. Räntan för ett år är skulden gånger räntesatsen, och för en månad delar vi med 12. Månadskostnaden är räntan plus amorteringen.

**Svar:** C2: `=B2*0,06/12`&emsp;&emsp;D2: `=C2+5000`

**c)** D3 visar månadskostnaden den andra månaden. Skulden är då

$$
600\,000\ \mathrm{kr} - 5\,000\ \mathrm{kr} = 595\,000\ \mathrm{kr}
$$

Räntan för den månaden är

$$
\dfrac{0{,}06 \cdot 595\,000\ \mathrm{kr}}{12} = 2\,975\ \mathrm{kr}
$$

och månadskostnaden

$$
2\,975\ \mathrm{kr} + 5\,000\ \mathrm{kr} = 7\,975\ \mathrm{kr}
$$

**Svar:** 7 975 kr
:::
:::

::: variant restaurang
**En restaurang lånar 300 000 kr för att bygga en uteservering. Räntan är 6 % per år, och lånet ska betalas tillbaka med lika stor amortering varje månad i 5 år. Bladet nedan visar början på en lånetabell i ett kalkylprogram.<br>a) Vilken formel ska stå i B3, så att den visar skulden den andra månaden?<br>b) Vilka formler ska stå i C2 och D2?<br>c) Vilket belopp visar D3?**

|   | A | B | C | D |
|---|---|---|---|---|
| 1 | Månad | Skuld | Ränta | Kostnad |
| 2 | 1 | 300000 | | |
| 3 | 2 | | | |
| 4 | 3 | | | |

::: handskrift
typ: ma1a-lanformler
variant: restaurang
:::

::: textlosning
**a)** 5 år är $5 \cdot 12 = 60$ månader. Lånet delas lika på alla månaderna, så amorteringen är

$$
\dfrac{300\,000\ \mathrm{kr}}{60} = 5\,000\ \mathrm{kr}
$$

Skulden i B3 är skulden i B2 minus amorteringen.

**Svar:** `=B2-5000`

**b)** Räntesatsen 6 % är 0,06 i decimalform. Räntan för ett år är skulden gånger räntesatsen, och för en månad delar vi med 12. Månadskostnaden är räntan plus amorteringen.

**Svar:** C2: `=B2*0,06/12`&emsp;&emsp;D2: `=C2+5000`

**c)** D3 visar månadskostnaden den andra månaden. Skulden är då

$$
300\,000\ \mathrm{kr} - 5\,000\ \mathrm{kr} = 295\,000\ \mathrm{kr}
$$

Räntan för den månaden är

$$
\dfrac{0{,}06 \cdot 295\,000\ \mathrm{kr}}{12} = 1\,475\ \mathrm{kr}
$$

och månadskostnaden

$$
1\,475\ \mathrm{kr} + 5\,000\ \mathrm{kr} = 6\,475\ \mathrm{kr}
$$

**Svar:** 6 475 kr
:::
:::

::: variant vvs
**En VVS-firma lånar 216 000 kr för att inreda ett badrum som kunderna kan titta på. Räntan är 6 % per år, och lånet ska betalas tillbaka med lika stor amortering varje månad i 6 år. Bladet nedan visar början på en lånetabell i ett kalkylprogram.<br>a) Vilken formel ska stå i B3, så att den visar skulden den andra månaden?<br>b) Vilka formler ska stå i C2 och D2?<br>c) Vilket belopp visar D3?**

|   | A | B | C | D |
|---|---|---|---|---|
| 1 | Månad | Skuld | Ränta | Kostnad |
| 2 | 1 | 216000 | | |
| 3 | 2 | | | |
| 4 | 3 | | | |

::: handskrift
typ: ma1a-lanformler
variant: vvs
:::

::: textlosning
**a)** 6 år är $6 \cdot 12 = 72$ månader. Lånet delas lika på alla månaderna, så amorteringen är

$$
\dfrac{216\,000\ \mathrm{kr}}{72} = 3\,000\ \mathrm{kr}
$$

Skulden i B3 är skulden i B2 minus amorteringen.

**Svar:** `=B2-3000`

**b)** Räntesatsen 6 % är 0,06 i decimalform. Räntan för ett år är skulden gånger räntesatsen, och för en månad delar vi med 12. Månadskostnaden är räntan plus amorteringen.

**Svar:** C2: `=B2*0,06/12`&emsp;&emsp;D2: `=C2+3000`

**c)** D3 visar månadskostnaden den andra månaden. Skulden är då

$$
216\,000\ \mathrm{kr} - 3\,000\ \mathrm{kr} = 213\,000\ \mathrm{kr}
$$

Räntan för den månaden är

$$
\dfrac{0{,}06 \cdot 213\,000\ \mathrm{kr}}{12} = 1\,065\ \mathrm{kr}
$$

och månadskostnaden

$$
1\,065\ \mathrm{kr} + 3\,000\ \mathrm{kr} = 4\,065\ \mathrm{kr}
$$

**Svar:** 4 065 kr
:::
:::

::: variant vard
**En fysioterapeut lånar 60 000 kr till nya träningsredskap. Räntan är 6 % per år, och lånet ska betalas tillbaka med lika stor amortering varje månad i 5 år. Bladet nedan visar början på en lånetabell i ett kalkylprogram.<br>a) Vilken formel ska stå i B3, så att den visar skulden den andra månaden?<br>b) Vilka formler ska stå i C2 och D2?<br>c) Vilket belopp visar D3?**

|   | A | B | C | D |
|---|---|---|---|---|
| 1 | Månad | Skuld | Ränta | Kostnad |
| 2 | 1 | 60000 | | |
| 3 | 2 | | | |
| 4 | 3 | | | |

::: handskrift
typ: ma1a-lanformler
variant: vard
:::

::: textlosning
**a)** 5 år är $5 \cdot 12 = 60$ månader. Lånet delas lika på alla månaderna, så amorteringen är

$$
\dfrac{60\,000\ \mathrm{kr}}{60} = 1\,000\ \mathrm{kr}
$$

Skulden i B3 är skulden i B2 minus amorteringen.

**Svar:** `=B2-1000`

**b)** Räntesatsen 6 % är 0,06 i decimalform. Räntan för ett år är skulden gånger räntesatsen, och för en månad delar vi med 12. Månadskostnaden är räntan plus amorteringen.

**Svar:** C2: `=B2*0,06/12`&emsp;&emsp;D2: `=C2+1000`

**c)** D3 visar månadskostnaden den andra månaden. Skulden är då

$$
60\,000\ \mathrm{kr} - 1\,000\ \mathrm{kr} = 59\,000\ \mathrm{kr}
$$

Räntan för den månaden är

$$
\dfrac{0{,}06 \cdot 59\,000\ \mathrm{kr}}{12} = 295\ \mathrm{kr}
$$

och månadskostnaden

$$
295\ \mathrm{kr} + 1\,000\ \mathrm{kr} = 1\,295\ \mathrm{kr}
$$

**Svar:** 1 295 kr
:::
:::
:::

## Lås en cell med dollartecken

Ofta skriver vi räntesatsen i en egen cell. Då behöver vi bara ändra på ett
ställe om banken höjer räntan, och alla rader räknas om direkt. Men när formeln
kopieras nedåt får den cellreferensen inte ändras. Vi **låser** den med
dollartecken: `$D$2` betyder alltid cell D2. Det första dollartecknet låser
kolumnen och det andra låser raden.

Säg att förändringsfaktorn för momsen, 1,25, står i cell E1 och att priserna
utan moms står i kolumn B:

| Formel i C2 | Kopierad till C3 | Rätt? |
|---|---|---|
| `=B2*E1` | `=B3*E2` | Nej, E2 är tom |
| `=B2*$E$1` | `=B3*$E$1` | Ja |

::: exempel "Exempel 3 — Räntesatsen i en egen cell (Mellan)"
hjälpmedel: utan
**Alva gör en lånetabell för ett lån på 50 000 kr. Hon skriver räntesatsen 6 % som 0,06 i cell D2 och formeln `=B2*D2/12` i C2, som visar rätt ränta, 250 kr. När hon kopierar formeln nedåt visar C3 och C4 bara 0.<br>a) Vilken formel står i C3, och varför visar den 0?<br>b) Hur ska formeln i C2 skrivas för att kunna kopieras?<br>c) Vilket belopp visar C3 när formeln är rättad?**

|   | A | B | C | D |
|---|---|---|---|---|
| 1 | Månad | Skuld | Ränta | Räntesats |
| 2 | 1 | 50000 | 250 | 0,06 |
| 3 | 2 | 49000 | 0 | |
| 4 | 3 | 48000 | 0 | |

::: handskrift
typ: ma1a-lascell
:::

::: textlosning
**a)** När formeln kopieras en rad nedåt ökar alla radnummer med ett. B2 blir B3, vilket är rätt, men D2 blir D3. Cell D3 är tom, och en tom cell räknas som 0.

**Svar:** `=B3*D3/12`. Cell D3 är tom, så räntan blir 0.

**b)** Cellen med räntesatsen låses med dollartecken, så att formeln alltid hämtar räntesatsen i D2.

**Svar:** `=B2*$D$2/12`

**c)** I C3 står nu `=B3*$D$2/12`. Räntan för ett år är 6 % av 49 000 kr. 1 % av 49 000 kr är 490 kr, så

$$
6 \cdot 490\ \mathrm{kr} = 2\,940\ \mathrm{kr}
$$

och för en månad

$$
\dfrac{2\,940\ \mathrm{kr}}{12} = 245\ \mathrm{kr}
$$

**Svar:** 245 kr
:::
:::

::: sammanfattning "Sammanfattning"
::: sampunkt "Celler och formler"
- Cellen i kolumn B på rad 3 heter B3.
- En formel börjar med ett likhetstecken.
- Gånger skrivs *, delat med skrivs /.
- Summan av D2 till och med D61: `=SUMMA(D2:D61)`.
:::

::: sampunkt "Kopiera nedåt"
- Cellreferensen går en rad nedåt för varje rad.
- `=B2*1,05` i B3 blir `=B3*1,05` i B4.
- Sparplan: `=B2*1,03+6000`.
:::

::: sampunkt "Lånetabell"
- Skuld i B3: `=B2-2000`.
- Ränta i C2: `=B2*0,06/12`.
- Månadskostnad i D2: `=C2+2000`.
:::

::: sampunkt "Låsa en cell"
- `$D$2` ändras inte när formeln kopieras.
- Passar för en räntesats i en egen cell.
- Ändra räntan på ett enda ställe.
:::
:::
