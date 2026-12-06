---
id: ma1a-5.4
title: Ränta och amortering i kalkylprogram
course: Matematik nivå 1a
chapter: Privatekonomi
chapterNumber: 5
section: '5.4'
---

# Ränta och amortering i kalkylprogram

Ett lån på 5 år har 60 månader, och varje månad har sin egen skuld, sin
egen ränta och sin egen månadskostnad. Att räkna ut allt för hand tar lång
tid. I ett **kalkylprogram**, till exempel Excel eller Google Kalkylark,
skriver man formeln en gång och kopierar den sedan. Programmet räknar ut
resten, och ändras ett tal räknas allt om direkt.

## Celler och formler

Ett kalkylblad är uppbyggt av rutor som kallas **celler**. Kolumnerna har
bokstäver och raderna har nummer. Cellen i kolumn B på rad 3 heter B3.

En **formel** börjar alltid med ett likhetstecken. Formeln `=B2*1,05`
betyder: ta värdet i cell B2 och multiplicera med 1,05. B2 är en
**cellreferens**: formeln hämtar talet som står i den cellen. I ett svenskt
kalkylprogram skrivs decimaltal med komma.

| Räknesätt | Tecken | Exempel |
|---|---|---|
| addition | + | `=B2+500` |
| subtraktion | - | `=B2-D2` |
| multiplikation | * | `=B2*1,05` |
| division | / | `=C2/12` |

När en formel kopieras nedåt, till exempel genom att man drar i
**fyllnadshandtaget** i cellens nedre högra hörn, flyttar cellreferenserna
med. Står det `=B2*1,05` i B3 blir det `=B3*1,05` i B4 och
`=B4*1,05` i B5. Varje rad räknar alltså med raden ovanför.

## En lånetabell steg för steg

I avsnitt 5.3 lånade Ella 120 000 kr till en bil, med räntan 6 % per år och
rak amortering i 5 år. I kalkylbladet nedan görs en lånetabell för hela
lånet, månad för månad. Klicka fram stegen ett i taget.

::: minisim
typ: kalkylblad
scen: ma1a-lan
:::

Tabellen visar det som är svårt att se när man räknar en månad i taget:
räntan minskar med 10 kr varje månad, eftersom skulden blir mindre, och
därför blir också månadskostnaden lägre. Summan längst ned visar att Ella
betalar 138 300 kr totalt, alltså 18 300 kr i ränta.

Banken kan också räkna ut ett **annuitetslån**. Då är månadskostnaden lika
stor varje månad. I början är det mesta av månadskostnaden ränta och
lite amortering, och i slutet är det tvärtom.

::: exempel "Exempel 1 — Formlerna i lånetabellen"
hjälpmedel: räknare
::: variant standard
**Noah lånar 90 000 kr till en begagnad bil. Räntan är 7,2 % per år, och lånet ska betalas tillbaka med lika stor amortering varje månad i 3 år. Lånet ska följas i en lånetabell i ett kalkylprogram, som bladet nedan.<br>a) Vilken formel ska stå i B3, så att den visar skulden den andra månaden?<br>b) Vilka formler ska stå i C2 och D2?<br>c) Vilket belopp visar D3?**

|   | A | B | C | D |
|---|---|---|---|---|
| 1 | Månad | Skuld | Ränta | Månadskostnad |
| 2 | 1 | 90000 | | |
| 3 | 2 | | | |
| 4 | 3 | | | |

::: handskrift
typ: ma1a-lanformler
variant: standard
:::

::: textlosning
**a)** 3 år är $3 \cdot 12 = 36$ månader. Lånet delas lika på alla månaderna, så amorteringen är

$$
\dfrac{90\,000\ \mathrm{kr}}{36} = 2\,500\ \mathrm{kr}
$$

Varje månad minskar skulden med amorteringen. Skulden i B3 är skulden i B2 minus 2 500 kr.

**Svar:** `=B2-2500`

**b)** Räntan för en månad är räntesatsen gånger skulden, delat med 12. Räntesatsen 7,2 % är 0,072 i decimalform. Månadskostnaden är räntan plus amorteringen.

**Svar:** C2: `=B2*0,072/12`&emsp;&emsp;D2: `=C2+2500`

**c)** D3 visar månadskostnaden den andra månaden. Skulden är då

$$
90\,000\ \mathrm{kr} - 2\,500\ \mathrm{kr} = 87\,500\ \mathrm{kr}
$$

Räntan för den månaden är

$$
\dfrac{0{,}072 \cdot 87\,500\ \mathrm{kr}}{12} = 525\ \mathrm{kr}
$$

och månadskostnaden

$$
525\ \mathrm{kr} + 2\,500\ \mathrm{kr} = 3\,025\ \mathrm{kr}
$$

**Svar:** 3 025 kr
:::
:::

::: variant barn
**Sara har fått jobb på en förskola utanför stan och lånar 48 000 kr till en begagnad bil. Räntan är 7,5 % per år, och lånet ska betalas tillbaka med lika stor amortering varje månad i 4 år. Lånet ska följas i en lånetabell i ett kalkylprogram, som bladet nedan.<br>a) Vilken formel ska stå i B3, så att den visar skulden den andra månaden?<br>b) Vilka formler ska stå i C2 och D2?<br>c) Vilket belopp visar D3?**

|   | A | B | C | D |
|---|---|---|---|---|
| 1 | Månad | Skuld | Ränta | Månadskostnad |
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

Varje månad minskar skulden med amorteringen. Skulden i B3 är skulden i B2 minus 1 000 kr.

**Svar:** `=B2-1000`

**b)** Räntan för en månad är räntesatsen gånger skulden, delat med 12. Räntesatsen 7,5 % är 0,075 i decimalform. Månadskostnaden är räntan plus amorteringen.

**Svar:** C2: `=B2*0,075/12`&emsp;&emsp;D2: `=C2+1000`

**c)** D3 visar månadskostnaden den andra månaden. Skulden är då

$$
48\,000\ \mathrm{kr} - 1\,000\ \mathrm{kr} = 47\,000\ \mathrm{kr}
$$

Räntan för den månaden är

$$
\dfrac{0{,}075 \cdot 47\,000\ \mathrm{kr}}{12} = 293{,}75\ \mathrm{kr}
$$

och månadskostnaden

$$
293{,}75\ \mathrm{kr} + 1\,000\ \mathrm{kr} = 1\,293{,}75\ \mathrm{kr}
$$

**Svar:** 1 293,75 kr
:::
:::

::: variant bygg
**En byggfirma lånar 180 000 kr till en begagnad minigrävare. Räntan är 6 % per år, och lånet ska betalas tillbaka med lika stor amortering varje månad i 5 år. Lånet ska följas i en lånetabell i ett kalkylprogram, som bladet nedan.<br>a) Vilken formel ska stå i B3, så att den visar skulden den andra månaden?<br>b) Vilka formler ska stå i C2 och D2?<br>c) Vilket belopp visar D3?**

|   | A | B | C | D |
|---|---|---|---|---|
| 1 | Månad | Skuld | Ränta | Månadskostnad |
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

Varje månad minskar skulden med amorteringen. Skulden i B3 är skulden i B2 minus 3 000 kr.

**Svar:** `=B2-3000`

**b)** Räntan för en månad är räntesatsen gånger skulden, delat med 12. Räntesatsen 6 % är 0,06 i decimalform. Månadskostnaden är räntan plus amorteringen.

**Svar:** C2: `=B2*0,06/12`&emsp;&emsp;D2: `=C2+3000`

**c)** D3 visar månadskostnaden den andra månaden. Skulden är då

$$
180\,000\ \mathrm{kr} - 3\,000\ \mathrm{kr} = 177\,000\ \mathrm{kr}
$$

Räntan för den månaden är

$$
\dfrac{0{,}06 \cdot 177\,000\ \mathrm{kr}}{12} = 885\ \mathrm{kr}
$$

och månadskostnaden

$$
885\ \mathrm{kr} + 3\,000\ \mathrm{kr} = 3\,885\ \mathrm{kr}
$$

**Svar:** 3 885 kr
:::
:::

::: variant el
**En elfirma lånar 144 000 kr till en servicebil. Räntan är 6 % per år, och lånet ska betalas tillbaka med lika stor amortering varje månad i 4 år. Lånet ska följas i en lånetabell i ett kalkylprogram, som bladet nedan.<br>a) Vilken formel ska stå i B3, så att den visar skulden den andra månaden?<br>b) Vilka formler ska stå i C2 och D2?<br>c) Vilket belopp visar D3?**

|   | A | B | C | D |
|---|---|---|---|---|
| 1 | Månad | Skuld | Ränta | Månadskostnad |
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

Varje månad minskar skulden med amorteringen. Skulden i B3 är skulden i B2 minus 3 000 kr.

**Svar:** `=B2-3000`

**b)** Räntan för en månad är räntesatsen gånger skulden, delat med 12. Räntesatsen 6 % är 0,06 i decimalform. Månadskostnaden är räntan plus amorteringen.

**Svar:** C2: `=B2*0,06/12`&emsp;&emsp;D2: `=C2+3000`

**c)** D3 visar månadskostnaden den andra månaden. Skulden är då

$$
144\,000\ \mathrm{kr} - 3\,000\ \mathrm{kr} = 141\,000\ \mathrm{kr}
$$

Räntan för den månaden är

$$
\dfrac{0{,}06 \cdot 141\,000\ \mathrm{kr}}{12} = 705\ \mathrm{kr}
$$

och månadskostnaden

$$
705\ \mathrm{kr} + 3\,000\ \mathrm{kr} = 3\,705\ \mathrm{kr}
$$

**Svar:** 3 705 kr
:::
:::

::: variant fordon
**Ett åkeri lånar 720 000 kr till en begagnad lastbil. Räntan är 6 % per år, och lånet ska betalas tillbaka med lika stor amortering varje månad i 6 år. Lånet ska följas i en lånetabell i ett kalkylprogram, som bladet nedan.<br>a) Vilken formel ska stå i B3, så att den visar skulden den andra månaden?<br>b) Vilka formler ska stå i C2 och D2?<br>c) Vilket belopp visar D3?**

|   | A | B | C | D |
|---|---|---|---|---|
| 1 | Månad | Skuld | Ränta | Månadskostnad |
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

Varje månad minskar skulden med amorteringen. Skulden i B3 är skulden i B2 minus 10 000 kr.

**Svar:** `=B2-10000`

**b)** Räntan för en månad är räntesatsen gånger skulden, delat med 12. Räntesatsen 6 % är 0,06 i decimalform. Månadskostnaden är räntan plus amorteringen.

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
**En frisörsalong lånar 60 000 kr till nya frisörstolar och en tvättplats. Räntan är 7,2 % per år, och lånet ska betalas tillbaka med lika stor amortering varje månad i 2 år. Lånet ska följas i en lånetabell i ett kalkylprogram, som bladet nedan.<br>a) Vilken formel ska stå i B3, så att den visar skulden den andra månaden?<br>b) Vilka formler ska stå i C2 och D2?<br>c) Vilket belopp visar D3?**

|   | A | B | C | D |
|---|---|---|---|---|
| 1 | Månad | Skuld | Ränta | Månadskostnad |
| 2 | 1 | 60000 | | |
| 3 | 2 | | | |
| 4 | 3 | | | |

::: handskrift
typ: ma1a-lanformler
variant: frisor
:::

::: textlosning
**a)** 2 år är $2 \cdot 12 = 24$ månader. Lånet delas lika på alla månaderna, så amorteringen är

$$
\dfrac{60\,000\ \mathrm{kr}}{24} = 2\,500\ \mathrm{kr}
$$

Varje månad minskar skulden med amorteringen. Skulden i B3 är skulden i B2 minus 2 500 kr.

**Svar:** `=B2-2500`

**b)** Räntan för en månad är räntesatsen gånger skulden, delat med 12. Räntesatsen 7,2 % är 0,072 i decimalform. Månadskostnaden är räntan plus amorteringen.

**Svar:** C2: `=B2*0,072/12`&emsp;&emsp;D2: `=C2+2500`

**c)** D3 visar månadskostnaden den andra månaden. Skulden är då

$$
60\,000\ \mathrm{kr} - 2\,500\ \mathrm{kr} = 57\,500\ \mathrm{kr}
$$

Räntan för den månaden är

$$
\dfrac{0{,}072 \cdot 57\,500\ \mathrm{kr}}{12} = 345\ \mathrm{kr}
$$

och månadskostnaden

$$
345\ \mathrm{kr} + 2\,500\ \mathrm{kr} = 2\,845\ \mathrm{kr}
$$

**Svar:** 2 845 kr
:::
:::

::: variant handel
**En butik lånar 72 000 kr till ett nytt kassasystem. Räntan är 6 % per år, och lånet ska betalas tillbaka med lika stor amortering varje månad i 3 år. Lånet ska följas i en lånetabell i ett kalkylprogram, som bladet nedan.<br>a) Vilken formel ska stå i B3, så att den visar skulden den andra månaden?<br>b) Vilka formler ska stå i C2 och D2?<br>c) Vilket belopp visar D3?**

|   | A | B | C | D |
|---|---|---|---|---|
| 1 | Månad | Skuld | Ränta | Månadskostnad |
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

Varje månad minskar skulden med amorteringen. Skulden i B3 är skulden i B2 minus 2 000 kr.

**Svar:** `=B2-2000`

**b)** Räntan för en månad är räntesatsen gånger skulden, delat med 12. Räntesatsen 6 % är 0,06 i decimalform. Månadskostnaden är räntan plus amorteringen.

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
**Ett vandrarhem lånar 240 000 kr till nya sängar och madrasser. Räntan är 6 % per år, och lånet ska betalas tillbaka med lika stor amortering varje månad i 5 år. Lånet ska följas i en lånetabell i ett kalkylprogram, som bladet nedan.<br>a) Vilken formel ska stå i B3, så att den visar skulden den andra månaden?<br>b) Vilka formler ska stå i C2 och D2?<br>c) Vilket belopp visar D3?**

|   | A | B | C | D |
|---|---|---|---|---|
| 1 | Månad | Skuld | Ränta | Månadskostnad |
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

Varje månad minskar skulden med amorteringen. Skulden i B3 är skulden i B2 minus 4 000 kr.

**Svar:** `=B2-4000`

**b)** Räntan för en månad är räntesatsen gånger skulden, delat med 12. Räntesatsen 6 % är 0,06 i decimalform. Månadskostnaden är räntan plus amorteringen.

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
**En verkstad lånar 960 000 kr till en begagnad CNC-svarv. Räntan är 6 % per år, och lånet ska betalas tillbaka med lika stor amortering varje månad i 8 år. Lånet ska följas i en lånetabell i ett kalkylprogram, som bladet nedan.<br>a) Vilken formel ska stå i B3, så att den visar skulden den andra månaden?<br>b) Vilka formler ska stå i C2 och D2?<br>c) Vilket belopp visar D3?**

|   | A | B | C | D |
|---|---|---|---|---|
| 1 | Månad | Skuld | Ränta | Månadskostnad |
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

Varje månad minskar skulden med amorteringen. Skulden i B3 är skulden i B2 minus 10 000 kr.

**Svar:** `=B2-10000`

**b)** Räntan för en månad är räntesatsen gånger skulden, delat med 12. Räntesatsen 6 % är 0,06 i decimalform. Månadskostnaden är räntan plus amorteringen.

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
**En lantbrukare lånar 600 000 kr till en begagnad traktor. Räntan är 6 % per år, och lånet ska betalas tillbaka med lika stor amortering varje månad i 10 år. Lånet ska följas i en lånetabell i ett kalkylprogram, som bladet nedan.<br>a) Vilken formel ska stå i B3, så att den visar skulden den andra månaden?<br>b) Vilka formler ska stå i C2 och D2?<br>c) Vilket belopp visar D3?**

|   | A | B | C | D |
|---|---|---|---|---|
| 1 | Månad | Skuld | Ränta | Månadskostnad |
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

Varje månad minskar skulden med amorteringen. Skulden i B3 är skulden i B2 minus 5 000 kr.

**Svar:** `=B2-5000`

**b)** Räntan för en månad är räntesatsen gånger skulden, delat med 12. Räntesatsen 6 % är 0,06 i decimalform. Månadskostnaden är räntan plus amorteringen.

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
**En restaurang lånar 300 000 kr till en ny kombiugn och en diskmaskin. Räntan är 7,2 % per år, och lånet ska betalas tillbaka med lika stor amortering varje månad i 5 år. Lånet ska följas i en lånetabell i ett kalkylprogram, som bladet nedan.<br>a) Vilken formel ska stå i B3, så att den visar skulden den andra månaden?<br>b) Vilka formler ska stå i C2 och D2?<br>c) Vilket belopp visar D3?**

|   | A | B | C | D |
|---|---|---|---|---|
| 1 | Månad | Skuld | Ränta | Månadskostnad |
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

Varje månad minskar skulden med amorteringen. Skulden i B3 är skulden i B2 minus 5 000 kr.

**Svar:** `=B2-5000`

**b)** Räntan för en månad är räntesatsen gånger skulden, delat med 12. Räntesatsen 7,2 % är 0,072 i decimalform. Månadskostnaden är räntan plus amorteringen.

**Svar:** C2: `=B2*0,072/12`&emsp;&emsp;D2: `=C2+5000`

**c)** D3 visar månadskostnaden den andra månaden. Skulden är då

$$
300\,000\ \mathrm{kr} - 5\,000\ \mathrm{kr} = 295\,000\ \mathrm{kr}
$$

Räntan för den månaden är

$$
\dfrac{0{,}072 \cdot 295\,000\ \mathrm{kr}}{12} = 1\,770\ \mathrm{kr}
$$

och månadskostnaden

$$
1\,770\ \mathrm{kr} + 5\,000\ \mathrm{kr} = 6\,770\ \mathrm{kr}
$$

**Svar:** 6 770 kr
:::
:::

::: variant vvs
**En VVS-firma lånar 216 000 kr till en servicebil. Räntan är 6 % per år, och lånet ska betalas tillbaka med lika stor amortering varje månad i 6 år. Lånet ska följas i en lånetabell i ett kalkylprogram, som bladet nedan.<br>a) Vilken formel ska stå i B3, så att den visar skulden den andra månaden?<br>b) Vilka formler ska stå i C2 och D2?<br>c) Vilket belopp visar D3?**

|   | A | B | C | D |
|---|---|---|---|---|
| 1 | Månad | Skuld | Ränta | Månadskostnad |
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

Varje månad minskar skulden med amorteringen. Skulden i B3 är skulden i B2 minus 3 000 kr.

**Svar:** `=B2-3000`

**b)** Räntan för en månad är räntesatsen gånger skulden, delat med 12. Räntesatsen 6 % är 0,06 i decimalform. Månadskostnaden är räntan plus amorteringen.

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
**Omar jobbar i hemtjänsten och lånar 60 000 kr till en begagnad bil. Räntan är 7,8 % per år, och lånet ska betalas tillbaka med lika stor amortering varje månad i 5 år. Lånet ska följas i en lånetabell i ett kalkylprogram, som bladet nedan.<br>a) Vilken formel ska stå i B3, så att den visar skulden den andra månaden?<br>b) Vilka formler ska stå i C2 och D2?<br>c) Vilket belopp visar D3?**

|   | A | B | C | D |
|---|---|---|---|---|
| 1 | Månad | Skuld | Ränta | Månadskostnad |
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

Varje månad minskar skulden med amorteringen. Skulden i B3 är skulden i B2 minus 1 000 kr.

**Svar:** `=B2-1000`

**b)** Räntan för en månad är räntesatsen gånger skulden, delat med 12. Räntesatsen 7,8 % är 0,078 i decimalform. Månadskostnaden är räntan plus amorteringen.

**Svar:** C2: `=B2*0,078/12`&emsp;&emsp;D2: `=C2+1000`

**c)** D3 visar månadskostnaden den andra månaden. Skulden är då

$$
60\,000\ \mathrm{kr} - 1\,000\ \mathrm{kr} = 59\,000\ \mathrm{kr}
$$

Räntan för den månaden är

$$
\dfrac{0{,}078 \cdot 59\,000\ \mathrm{kr}}{12} = 383{,}50\ \mathrm{kr}
$$

och månadskostnaden

$$
383{,}50\ \mathrm{kr} + 1\,000\ \mathrm{kr} = 1\,383{,}50\ \mathrm{kr}
$$

**Svar:** 1 383,50 kr
:::
:::
:::

::: exempel "Exempel 2 — En sparplan"
hjälpmedel: räknare
::: variant standard
**Wilma har 10 000 kr på ett sparkonto med räntan 3 % per år. I slutet av varje år sätter hon in 6 000 kr till. Wilma gör en sparplan i ett kalkylprogram, som bladet nedan.<br>a) Vilken formel ska stå i B3?<br>b) Formeln i B3 kopieras nedåt. Vilken formel står då i B6?<br>c) Hur mycket finns det efter 2 år?**

|   | A | B |
|---|---|---|
| 1 | År | Behållning |
| 2 | 0 | 10000 |
| 3 | 1 | |
| 4 | 2 | |

::: handskrift
typ: ma1a-sparplan
variant: standard
:::

::: textlosning
**a)** Räntan är 3 %, så varje år multipliceras beloppet med förändringsfaktorn 1,03. Sedan läggs 6 000 kr till.

**Svar:** `=B2*1,03+6000`

**b)** När formeln kopieras en rad nedåt ökar radnumret i cellreferensen med ett. I B6 hämtar formeln därför värdet i B5.

**Svar:** `=B5*1,03+6000`

**c)** Efter 2 år står behållningen i B4. B3 visar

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
**Hugo jobbar extra som fritidsledare och har 12 000 kr på ett sparkonto med räntan 2,5 % per år. I slutet av varje år sätter han in 5 000 kr till. Hugo gör en sparplan i ett kalkylprogram, som bladet nedan.<br>a) Vilken formel ska stå i B3?<br>b) Formeln i B3 kopieras nedåt. Vilken formel står då i B6?<br>c) Hur mycket finns det efter 2 år?**

|   | A | B |
|---|---|---|
| 1 | År | Behållning |
| 2 | 0 | 12000 |
| 3 | 1 | |
| 4 | 2 | |

::: handskrift
typ: ma1a-sparplan
variant: barn
:::

::: textlosning
**a)** Räntan är 2,5 %, så varje år multipliceras beloppet med förändringsfaktorn 1,025. Sedan läggs 5 000 kr till.

**Svar:** `=B2*1,025+5000`

**b)** När formeln kopieras en rad nedåt ökar radnumret i cellreferensen med ett. I B6 hämtar formeln därför värdet i B5.

**Svar:** `=B5*1,025+5000`

**c)** Efter 2 år står behållningen i B4. B3 visar

$$
1{,}025 \cdot 12\,000\ \mathrm{kr} + 5\,000\ \mathrm{kr} = 17\,300\ \mathrm{kr}
$$

och B4 visar

$$
1{,}025 \cdot 17\,300\ \mathrm{kr} + 5\,000\ \mathrm{kr} = 22\,732{,}50\ \mathrm{kr}
$$

**Svar:** 22 732,50 kr
:::
:::

::: variant bygg
**Elsa sparar till verktyg och en släpvagn för att kunna starta en egen byggfirma. Hon har 30 000 kr på ett sparkonto med räntan 3 % per år, och i slutet av varje år sätter hon in 12 000 kr till. Elsa gör en sparplan i ett kalkylprogram, som bladet nedan.<br>a) Vilken formel ska stå i B3?<br>b) Formeln i B3 kopieras nedåt. Vilken formel står då i B6?<br>c) Hur mycket finns det efter 2 år?**

|   | A | B |
|---|---|---|
| 1 | År | Behållning |
| 2 | 0 | 30000 |
| 3 | 1 | |
| 4 | 2 | |

::: handskrift
typ: ma1a-sparplan
variant: bygg
:::

::: textlosning
**a)** Räntan är 3 %, så varje år multipliceras beloppet med förändringsfaktorn 1,03. Sedan läggs 12 000 kr till.

**Svar:** `=B2*1,03+12000`

**b)** När formeln kopieras en rad nedåt ökar radnumret i cellreferensen med ett. I B6 hämtar formeln därför värdet i B5.

**Svar:** `=B5*1,03+12000`

**c)** Efter 2 år står behållningen i B4. B3 visar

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
**Ahmed sparar till en buffert inför att han startar en egen elfirma. Han har 25 000 kr i en fond som antas växa med 4 % per år, och i slutet av varje år sätter han in 10 000 kr till. Ahmed gör en sparplan i ett kalkylprogram, som bladet nedan.<br>a) Vilken formel ska stå i B3?<br>b) Formeln i B3 kopieras nedåt. Vilken formel står då i B6?<br>c) Hur mycket finns det efter 2 år?**

|   | A | B |
|---|---|---|
| 1 | År | Behållning |
| 2 | 0 | 25000 |
| 3 | 1 | |
| 4 | 2 | |

::: handskrift
typ: ma1a-sparplan
variant: el
:::

::: textlosning
**a)** Fonden antas växa med 4 % per år, så varje år multipliceras beloppet med förändringsfaktorn 1,04. Sedan läggs 10 000 kr till.

**Svar:** `=B2*1,04+10000`

**b)** När formeln kopieras en rad nedåt ökar radnumret i cellreferensen med ett. I B6 hämtar formeln därför värdet i B5.

**Svar:** `=B5*1,04+10000`

**c)** Efter 2 år står behållningen i B4. B3 visar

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
**Linnea sparar till körkort för tung lastbil. Hon har 20 000 kr på ett sparkonto med räntan 3 % per år, och i slutet av varje år sätter hon in 8 000 kr till. Linnea gör en sparplan i ett kalkylprogram, som bladet nedan.<br>a) Vilken formel ska stå i B3?<br>b) Formeln i B3 kopieras nedåt. Vilken formel står då i B6?<br>c) Hur mycket finns det efter 2 år?**

|   | A | B |
|---|---|---|
| 1 | År | Behållning |
| 2 | 0 | 20000 |
| 3 | 1 | |
| 4 | 2 | |

::: handskrift
typ: ma1a-sparplan
variant: fordon
:::

::: textlosning
**a)** Räntan är 3 %, så varje år multipliceras beloppet med förändringsfaktorn 1,03. Sedan läggs 8 000 kr till.

**Svar:** `=B2*1,03+8000`

**b)** När formeln kopieras en rad nedåt ökar radnumret i cellreferensen med ett. I B6 hämtar formeln därför värdet i B5.

**Svar:** `=B5*1,03+8000`

**c)** Efter 2 år står behållningen i B4. B3 visar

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
**Theo drömmer om en egen salong. Han har 40 000 kr i en fond som antas växa med 6 % per år, och i slutet av varje år sätter han in 12 000 kr till. Theo gör en sparplan i ett kalkylprogram, som bladet nedan.<br>a) Vilken formel ska stå i B3?<br>b) Formeln i B3 kopieras nedåt. Vilken formel står då i B6?<br>c) Hur mycket finns det efter 2 år?**

|   | A | B |
|---|---|---|
| 1 | År | Behållning |
| 2 | 0 | 40000 |
| 3 | 1 | |
| 4 | 2 | |

::: handskrift
typ: ma1a-sparplan
variant: frisor
:::

::: textlosning
**a)** Fonden antas växa med 6 % per år, så varje år multipliceras beloppet med förändringsfaktorn 1,06. Sedan läggs 12 000 kr till.

**Svar:** `=B2*1,06+12000`

**b)** När formeln kopieras en rad nedåt ökar radnumret i cellreferensen med ett. I B6 hämtar formeln därför värdet i B5.

**Svar:** `=B5*1,06+12000`

**c)** Efter 2 år står behållningen i B4. B3 visar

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
**Amanda jobbar i en butik och sparar till en kontantinsats för en lägenhet. Hon har 15 000 kr på ett sparkonto med räntan 3 % per år, och i slutet av varje år sätter hon in 9 000 kr till. Amanda gör en sparplan i ett kalkylprogram, som bladet nedan.<br>a) Vilken formel ska stå i B3?<br>b) Formeln i B3 kopieras nedåt. Vilken formel står då i B6?<br>c) Hur mycket finns det efter 2 år?**

|   | A | B |
|---|---|---|
| 1 | År | Behållning |
| 2 | 0 | 15000 |
| 3 | 1 | |
| 4 | 2 | |

::: handskrift
typ: ma1a-sparplan
variant: handel
:::

::: textlosning
**a)** Räntan är 3 %, så varje år multipliceras beloppet med förändringsfaktorn 1,03. Sedan läggs 9 000 kr till.

**Svar:** `=B2*1,03+9000`

**b)** När formeln kopieras en rad nedåt ökar radnumret i cellreferensen med ett. I B6 hämtar formeln därför värdet i B5.

**Svar:** `=B5*1,03+9000`

**c)** Efter 2 år står behållningen i B4. B3 visar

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
**Leo jobbar i en hotellreception och sparar till en guideutbildning utomlands. Han har 8 000 kr på ett sparkonto med räntan 2 % per år, och i slutet av varje år sätter han in 6 000 kr till. Leo gör en sparplan i ett kalkylprogram, som bladet nedan.<br>a) Vilken formel ska stå i B3?<br>b) Formeln i B3 kopieras nedåt. Vilken formel står då i B6?<br>c) Hur mycket finns det efter 2 år?**

|   | A | B |
|---|---|---|
| 1 | År | Behållning |
| 2 | 0 | 8000 |
| 3 | 1 | |
| 4 | 2 | |

::: handskrift
typ: ma1a-sparplan
variant: hotell
:::

::: textlosning
**a)** Räntan är 2 %, så varje år multipliceras beloppet med förändringsfaktorn 1,02. Sedan läggs 6 000 kr till.

**Svar:** `=B2*1,02+6000`

**b)** När formeln kopieras en rad nedåt ökar radnumret i cellreferensen med ett. I B6 hämtar formeln därför värdet i B5.

**Svar:** `=B5*1,02+6000`

**c)** Efter 2 år står behållningen i B4. B3 visar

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
**Elin är CNC-operatör och sparar i en fond som antas växa med 5 % per år. Hon har 20 000 kr i fonden, och i slutet av varje år sätter hon in 12 000 kr till. Elin gör en sparplan i ett kalkylprogram, som bladet nedan.<br>a) Vilken formel ska stå i B3?<br>b) Formeln i B3 kopieras nedåt. Vilken formel står då i B6?<br>c) Hur mycket finns det efter 2 år?**

|   | A | B |
|---|---|---|
| 1 | År | Behållning |
| 2 | 0 | 20000 |
| 3 | 1 | |
| 4 | 2 | |

::: handskrift
typ: ma1a-sparplan
variant: industri
:::

::: textlosning
**a)** Fonden antas växa med 5 % per år, så varje år multipliceras beloppet med förändringsfaktorn 1,05. Sedan läggs 12 000 kr till.

**Svar:** `=B2*1,05+12000`

**b)** När formeln kopieras en rad nedåt ökar radnumret i cellreferensen med ett. I B6 hämtar formeln därför värdet i B5.

**Svar:** `=B5*1,05+12000`

**c)** Efter 2 år står behållningen i B4. B3 visar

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
**Erik sparar till en egen skogsmaskin. Han har 50 000 kr på ett sparkonto med räntan 3 % per år, och i slutet av varje år sätter han in 20 000 kr till. Erik gör en sparplan i ett kalkylprogram, som bladet nedan.<br>a) Vilken formel ska stå i B3?<br>b) Formeln i B3 kopieras nedåt. Vilken formel står då i B6?<br>c) Hur mycket finns det efter 2 år?**

|   | A | B |
|---|---|---|
| 1 | År | Behållning |
| 2 | 0 | 50000 |
| 3 | 1 | |
| 4 | 2 | |

::: handskrift
typ: ma1a-sparplan
variant: natur
:::

::: textlosning
**a)** Räntan är 3 %, så varje år multipliceras beloppet med förändringsfaktorn 1,03. Sedan läggs 20 000 kr till.

**Svar:** `=B2*1,03+20000`

**b)** När formeln kopieras en rad nedåt ökar radnumret i cellreferensen med ett. I B6 hämtar formeln därför värdet i B5.

**Svar:** `=B5*1,03+20000`

**c)** Efter 2 år står behållningen i B4. B3 visar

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
**Nadia drömmer om ett eget café. Hon har 30 000 kr i en fond som antas växa med 4 % per år, och i slutet av varje år sätter hon in 15 000 kr till. Nadia gör en sparplan i ett kalkylprogram, som bladet nedan.<br>a) Vilken formel ska stå i B3?<br>b) Formeln i B3 kopieras nedåt. Vilken formel står då i B6?<br>c) Hur mycket finns det efter 2 år?**

|   | A | B |
|---|---|---|
| 1 | År | Behållning |
| 2 | 0 | 30000 |
| 3 | 1 | |
| 4 | 2 | |

::: handskrift
typ: ma1a-sparplan
variant: restaurang
:::

::: textlosning
**a)** Fonden antas växa med 4 % per år, så varje år multipliceras beloppet med förändringsfaktorn 1,04. Sedan läggs 15 000 kr till.

**Svar:** `=B2*1,04+15000`

**b)** När formeln kopieras en rad nedåt ökar radnumret i cellreferensen med ett. I B6 hämtar formeln därför värdet i B5.

**Svar:** `=B5*1,04+15000`

**c)** Efter 2 år står behållningen i B4. B3 visar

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
**Oskar är fastighetsskötare och sparar till en buffert. Han har 15 000 kr på ett sparkonto med räntan 3 % per år, och i slutet av varje år sätter han in 10 000 kr till. Oskar gör en sparplan i ett kalkylprogram, som bladet nedan.<br>a) Vilken formel ska stå i B3?<br>b) Formeln i B3 kopieras nedåt. Vilken formel står då i B6?<br>c) Hur mycket finns det efter 2 år?**

|   | A | B |
|---|---|---|
| 1 | År | Behållning |
| 2 | 0 | 15000 |
| 3 | 1 | |
| 4 | 2 | |

::: handskrift
typ: ma1a-sparplan
variant: vvs
:::

::: textlosning
**a)** Räntan är 3 %, så varje år multipliceras beloppet med förändringsfaktorn 1,03. Sedan läggs 10 000 kr till.

**Svar:** `=B2*1,03+10000`

**b)** När formeln kopieras en rad nedåt ökar radnumret i cellreferensen med ett. I B6 hämtar formeln därför värdet i B5.

**Svar:** `=B5*1,03+10000`

**c)** Efter 2 år står behållningen i B4. B3 visar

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
**Fatima är undersköterska och sparar till sjuksköterskeutbildningen. Hon har 10 000 kr på ett sparkonto med räntan 2,5 % per år, och i slutet av varje år sätter hon in 6 000 kr till. Fatima gör en sparplan i ett kalkylprogram, som bladet nedan.<br>a) Vilken formel ska stå i B3?<br>b) Formeln i B3 kopieras nedåt. Vilken formel står då i B6?<br>c) Hur mycket finns det efter 2 år?**

|   | A | B |
|---|---|---|
| 1 | År | Behållning |
| 2 | 0 | 10000 |
| 3 | 1 | |
| 4 | 2 | |

::: handskrift
typ: ma1a-sparplan
variant: vard
:::

::: textlosning
**a)** Räntan är 2,5 %, så varje år multipliceras beloppet med förändringsfaktorn 1,025. Sedan läggs 6 000 kr till.

**Svar:** `=B2*1,025+6000`

**b)** När formeln kopieras en rad nedåt ökar radnumret i cellreferensen med ett. I B6 hämtar formeln därför värdet i B5.

**Svar:** `=B5*1,025+6000`

**c)** Efter 2 år står behållningen i B4. B3 visar

$$
1{,}025 \cdot 10\,000\ \mathrm{kr} + 6\,000\ \mathrm{kr} = 16\,250\ \mathrm{kr}
$$

och B4 visar

$$
1{,}025 \cdot 16\,250\ \mathrm{kr} + 6\,000\ \mathrm{kr} = 22\,656{,}25\ \mathrm{kr}
$$

**Svar:** 22 656,25 kr
:::
:::
:::

## Lås en cell med dollartecken

Ofta skriver man räntesatsen i en egen cell, så att den är lätt att ändra.
Då får formeln inte flytta med till nästa rad när den kopieras, för där
finns ingen räntesats. Man **låser** cellen med dollartecken: `$D$2`
betyder alltid cell D2, hur formeln än kopieras. Dollartecknet före D låser
kolumnen och dollartecknet före 2 låser raden.

::: exempel "Exempel 3 — Räntesatsen i en egen cell"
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

En fördel med att räntesatsen står i en egen cell är att det räcker att
ändra ett enda tal om banken höjer räntan. Alla rader räknas då om direkt.

::: sammanfattning "Sammanfattning"
::: sampunkt "Celler och formler"
- Cellen i kolumn B på rad 3 heter B3.
- En formel börjar med =.
- Gånger skrivs *, delat med skrivs /.
:::

::: sampunkt "Kopiera nedåt"
- Cellreferenserna flyttar med.
- `=B2*1,05` i B3 blir `=B3*1,05` i B4.
- Varje rad räknar med raden ovanför.
:::

::: sampunkt "Lånetabell"
- Skuld: `=B2-2000` (minus amorteringen).
- Ränta: `=B2*0,06/12`.
- Månadskostnad: `=C2+2000`.
:::

::: sampunkt "Låsa en cell"
- `$D$2` flyttar inte med vid kopiering.
- Bra för en räntesats i en egen cell.
- Ändra räntan på ett ställe.
:::
:::
