---
id: ma1c-2.13
title: Mönster och formler
course: Matematik nivå 1c
chapter: Algebra och ekvationer
chapterNumber: 2
section: '2.13'
---

# Mönster och formler

Tal som står i en bestämd ordning bildar en **talföljd**. Talen i talföljden
kallas **element**. Ett exempel är talföljden
7, 9, 11, 13, 15, …

Elementen betecknas $a_{{n}}$, där $n$ är **ordningsnumret**. Här är
$a_1 = 7$, $a_2 = 9$, $a_3 = 11$ och så vidare.

Vilket är det hundrade elementet? Vi kan börja med 7 och addera 2 om och om
igen. En sådan regel, som går från ett element till nästa, kallas
**rekursiv**. Med en **sluten formel** får vi i stället elementet direkt ur
ordningsnumret $n$.

## Hitta en sluten formel

Skillnaden mellan två element som följer på varandra kallas **differens**. I
talföljden ovan är differensen 2 överallt. Talen i tvåans tabell, $2n$, ökar
också med 2 för varje steg. Därför jämför vi talföljden med $2n$:

| $n$ | 1 | 2 | 3 | 4 | 5 |
| --- | --- | --- | --- | --- | --- |
| $2n$ | 2 | 4 | 6 | 8 | 10 |
| $a_{{n}}$ | 7 | 9 | 11 | 13 | 15 |

Varje element är 5 större än talet ovanför, så den slutna formeln är
$a_{{n}} = 2n + 5$. Det hundrade elementet är $a_{100} = 2 \cdot 100 + 5 = 205$.

::: formel "Sluten formel när differensen är konstant"
$$
a_{{n}} = kn + m
$$

- $k$ = differens
- $m$ = konstant som väljs så att $n = 1$ ger det första elementet
:::

Minskar talen är differensen negativ. Talföljden 10, 7, 4, 1, … har till
exempel $k = -3$ och formeln $a_{{n}} = -3n + 13$, som också kan skrivas
$a_{{n}} = 13 - 3n$.

::: exempel "Exempel 1 — Hitta en sluten formel (Grund)"
hjälpmedel: utan
**Vi har talföljden 3, 7, 11, 15, 19, …<br>a) Ange en sluten formel för talföljden.<br>b) Vilket är det 100:e talet i talföljden?**

::: handskrift
typ: slutenformel
:::

::: textlosning
**a)** Varje tal är 4 större än det föregående. Differensen är alltså 4, och
termen $4n$ ska finnas med i formeln. Vi testar vad $4n$ ger för $n = 1$:

$$
4 \cdot 1 = 4
$$

Det första elementet är 3, så 4 är 1 för mycket. Vi subtraherar därför 1 i
formeln:

$$
a_{{n}} = 4n - 1
$$

Kontroll med de tre första elementen:

$$
a_1 = 4 \cdot 1 - 1 = 4 - 1 = 3 \quad \text{Stämmer!}
$$

$$
a_2 = 4 \cdot 2 - 1 = 8 - 1 = 7 \quad \text{Stämmer!}
$$

$$
a_3 = 4 \cdot 3 - 1 = 12 - 1 = 11 \quad \text{Stämmer!}
$$

**Svar:** $a_{{n}} = 4n - 1$

**b)** Vi sätter in $n = 100$ i den slutna formeln $a_{{n}} = 4n - 1$:

$$
a_{100} = 4 \cdot 100 - 1 = 400 - 1 = 399
$$

**Svar:** 399
:::
:::

::: exempel "Exempel 2 — Prickmönstret (Mellan)"
hjälpmedel: utan
**Figurerna nedan byggs av prickar.<br>a) Ange en sluten formel för antalet prickar i figur $n$.<br>b) Hur många prickar finns det i figur 1 000?<br>c) Vilken figur har 100 prickar?**

::: figur
<svg class="dia-bred" viewBox="34 14 274 80" width="400" height="117" xmlns="http://www.w3.org/2000/svg" role="img" font-family="Poppins, system-ui, sans-serif" aria-label="Tre figurer av prickar. Figur 1 har en rad med tre prickar och en prick ovanpå mitten, totalt fyra prickar. Figur 2 har en rad med fem prickar och två prickar ovanpå mitten, totalt sju. Figur 3 har en rad med sju prickar och tre prickar ovanpå mitten, totalt tio."><circle cx="46" cy="64" r="4" fill="#1f2530"/><circle cx="60" cy="64" r="4" fill="#1f2530"/><circle cx="74" cy="64" r="4" fill="#1f2530"/><circle cx="60" cy="50" r="4" fill="#1f2530"/><text x="60" y="88" font-size="13" text-anchor="middle" fill="#1f2530">Figur 1</text><circle cx="108" cy="64" r="4" fill="#1f2530"/><circle cx="122" cy="64" r="4" fill="#1f2530"/><circle cx="136" cy="64" r="4" fill="#1f2530"/><circle cx="150" cy="64" r="4" fill="#1f2530"/><circle cx="164" cy="64" r="4" fill="#1f2530"/><circle cx="136" cy="50" r="4" fill="#1f2530"/><circle cx="136" cy="36" r="4" fill="#1f2530"/><text x="136" y="88" font-size="13" text-anchor="middle" fill="#1f2530">Figur 2</text><circle cx="210" cy="64" r="4" fill="#1f2530"/><circle cx="224" cy="64" r="4" fill="#1f2530"/><circle cx="238" cy="64" r="4" fill="#1f2530"/><circle cx="252" cy="64" r="4" fill="#1f2530"/><circle cx="266" cy="64" r="4" fill="#1f2530"/><circle cx="280" cy="64" r="4" fill="#1f2530"/><circle cx="294" cy="64" r="4" fill="#1f2530"/><circle cx="252" cy="50" r="4" fill="#1f2530"/><circle cx="252" cy="36" r="4" fill="#1f2530"/><circle cx="252" cy="22" r="4" fill="#1f2530"/><text x="252" y="88" font-size="13" text-anchor="middle" fill="#1f2530">Figur 3</text></svg><svg class="dia-smal" viewBox="34 14 274 85" xmlns="http://www.w3.org/2000/svg" role="img" font-family="Poppins, system-ui, sans-serif" aria-label="Tre figurer av prickar. Figur 1 har en rad med tre prickar och en prick ovanpå mitten, totalt fyra prickar. Figur 2 har en rad med fem prickar och två prickar ovanpå mitten, totalt sju. Figur 3 har en rad med sju prickar och tre prickar ovanpå mitten, totalt tio." style="max-width:400px;width:100%;height:auto;display:none"><circle cx="46" cy="64" r="4" fill="#1f2530"/><circle cx="60" cy="64" r="4" fill="#1f2530"/><circle cx="74" cy="64" r="4" fill="#1f2530"/><circle cx="60" cy="50" r="4" fill="#1f2530"/><text x="60" y="89.7" font-size="17.7" text-anchor="middle" fill="#1f2530">Figur 1</text><circle cx="108" cy="64" r="4" fill="#1f2530"/><circle cx="122" cy="64" r="4" fill="#1f2530"/><circle cx="136" cy="64" r="4" fill="#1f2530"/><circle cx="150" cy="64" r="4" fill="#1f2530"/><circle cx="164" cy="64" r="4" fill="#1f2530"/><circle cx="136" cy="50" r="4" fill="#1f2530"/><circle cx="136" cy="36" r="4" fill="#1f2530"/><text x="136" y="89.7" font-size="17.7" text-anchor="middle" fill="#1f2530">Figur 2</text><circle cx="210" cy="64" r="4" fill="#1f2530"/><circle cx="224" cy="64" r="4" fill="#1f2530"/><circle cx="238" cy="64" r="4" fill="#1f2530"/><circle cx="252" cy="64" r="4" fill="#1f2530"/><circle cx="266" cy="64" r="4" fill="#1f2530"/><circle cx="280" cy="64" r="4" fill="#1f2530"/><circle cx="294" cy="64" r="4" fill="#1f2530"/><circle cx="252" cy="50" r="4" fill="#1f2530"/><circle cx="252" cy="36" r="4" fill="#1f2530"/><circle cx="252" cy="22" r="4" fill="#1f2530"/><text x="252" y="89.7" font-size="17.7" text-anchor="middle" fill="#1f2530">Figur 3</text></svg>
:::

::: handskrift
typ: prickmonster
:::

::: textlosning
**a)** Vi räknar prickarna i varje figur:

$$
a_1 = 4
\qquad
a_2 = 7
\qquad
a_3 = 10
$$

Antalet prickar ökar med 3 för varje figur, så termen $3n$ ska finnas med i
formeln. För $n = 1$ ger den

$$
3 \cdot 1 = 3
$$

Figur 1 har 4 prickar, så 3 är 1 för lite. Vi adderar därför 1 i formeln:

$$
a_{{n}} = 3n + 1
$$

Kontroll:

$$
a_1 = 3 \cdot 1 + 1 = 3 + 1 = 4 \quad \text{Stämmer!}
$$

$$
a_2 = 3 \cdot 2 + 1 = 6 + 1 = 7 \quad \text{Stämmer!}
$$

$$
a_3 = 3 \cdot 3 + 1 = 9 + 1 = 10 \quad \text{Stämmer!}
$$

Formeln syns också i figuren. Från pricken i mitten går tre armar, åt
vänster, åt höger och uppåt. I figur $n$ har varje arm $n$ prickar. Det blir
$3n$ prickar i armarna och 1 i mitten.

**Svar:** $a_{{n}} = 3n + 1$

**b)** Vi sätter in $n = 1\,000$ i formeln $a_{{n}} = 3n + 1$:

$$
a_{1000} = 3 \cdot 1\,000 + 1 = 3\,001
$$

**Svar:** 3 001 prickar

**c)** Nu är antalet prickar känt, och figurens nummer $n$ söks. Formeln
$a_{{n}} = 3n + 1$ blir en ekvation:

$$
3n + 1 = 100
$$

Vi subtraherar 1 från båda led:

$$
3n + 1 \mathbin{\boldsymbol{-}} \boldsymbol{1} = 100 \mathbin{\boldsymbol{-}} \boldsymbol{1}
$$

$$
3n = 99
$$

Vi dividerar båda led med 3:

$$
\frac{3n}{\boldsymbol{3}} = \frac{99}{\boldsymbol{3}}
$$

$$
n = 33
$$

**Svar:** Figur 33
:::
:::

## När differensen inte är konstant

Ökar antalet olika mycket från figur till figur går det inte att använda
$a_{{n}} = kn + m$. Titta då på hur figurerna är byggda, och uttryck varje del
med figurens nummer $n$.

::: exempel "Exempel 3 — Kvadraten med en extra prick (Mellan)"
hjälpmedel: utan
**Figurerna nedan byggs av prickar.<br>a) Ange en sluten formel för antalet prickar i figur $n$.<br>b) Hur många prickar finns det i figur 20?**

::: figur
<svg class="dia-bred" viewBox="30 14 274 80" width="400" height="117" xmlns="http://www.w3.org/2000/svg" role="img" font-family="Poppins, system-ui, sans-serif" aria-label="Tre figurer av prickar. Figur 1 är en prick med en prick ovanpå, totalt två. Figur 2 är en kvadrat med två gånger två prickar och en prick ovanpå, totalt fem. Figur 3 är en kvadrat med tre gånger tre prickar och en prick ovanpå, totalt tio."><circle cx="60" cy="64" r="4" fill="#1f2530"/><circle cx="60" cy="50" r="4" fill="#1f2530"/><text x="60" y="88" font-size="13" text-anchor="middle" fill="#1f2530">Figur 1</text><circle cx="153" cy="64" r="4" fill="#1f2530"/><circle cx="167" cy="64" r="4" fill="#1f2530"/><circle cx="153" cy="50" r="4" fill="#1f2530"/><circle cx="167" cy="50" r="4" fill="#1f2530"/><circle cx="160" cy="36" r="4" fill="#1f2530"/><text x="160" y="88" font-size="13" text-anchor="middle" fill="#1f2530">Figur 2</text><circle cx="260" cy="64" r="4" fill="#1f2530"/><circle cx="274" cy="64" r="4" fill="#1f2530"/><circle cx="288" cy="64" r="4" fill="#1f2530"/><circle cx="260" cy="50" r="4" fill="#1f2530"/><circle cx="274" cy="50" r="4" fill="#1f2530"/><circle cx="288" cy="50" r="4" fill="#1f2530"/><circle cx="260" cy="36" r="4" fill="#1f2530"/><circle cx="274" cy="36" r="4" fill="#1f2530"/><circle cx="288" cy="36" r="4" fill="#1f2530"/><circle cx="274" cy="22" r="4" fill="#1f2530"/><text x="274" y="88" font-size="13" text-anchor="middle" fill="#1f2530">Figur 3</text></svg><svg class="dia-smal" viewBox="30 14 274 85" xmlns="http://www.w3.org/2000/svg" role="img" font-family="Poppins, system-ui, sans-serif" aria-label="Tre figurer av prickar. Figur 1 är en prick med en prick ovanpå, totalt två. Figur 2 är en kvadrat med två gånger två prickar och en prick ovanpå, totalt fem. Figur 3 är en kvadrat med tre gånger tre prickar och en prick ovanpå, totalt tio." style="max-width:400px;width:100%;height:auto;display:none"><circle cx="60" cy="64" r="4" fill="#1f2530"/><circle cx="60" cy="50" r="4" fill="#1f2530"/><text x="60" y="89.7" font-size="17.7" text-anchor="middle" fill="#1f2530">Figur 1</text><circle cx="153" cy="64" r="4" fill="#1f2530"/><circle cx="167" cy="64" r="4" fill="#1f2530"/><circle cx="153" cy="50" r="4" fill="#1f2530"/><circle cx="167" cy="50" r="4" fill="#1f2530"/><circle cx="160" cy="36" r="4" fill="#1f2530"/><text x="160" y="89.7" font-size="17.7" text-anchor="middle" fill="#1f2530">Figur 2</text><circle cx="260" cy="64" r="4" fill="#1f2530"/><circle cx="274" cy="64" r="4" fill="#1f2530"/><circle cx="288" cy="64" r="4" fill="#1f2530"/><circle cx="260" cy="50" r="4" fill="#1f2530"/><circle cx="274" cy="50" r="4" fill="#1f2530"/><circle cx="288" cy="50" r="4" fill="#1f2530"/><circle cx="260" cy="36" r="4" fill="#1f2530"/><circle cx="274" cy="36" r="4" fill="#1f2530"/><circle cx="288" cy="36" r="4" fill="#1f2530"/><circle cx="274" cy="22" r="4" fill="#1f2530"/><text x="274" y="89.7" font-size="17.7" text-anchor="middle" fill="#1f2530">Figur 3</text></svg>
:::

::: handskrift
typ: kvadratmonster
:::

::: textlosning
**a)** Vi räknar prickarna i varje figur:

$$
a_1 = 2
\qquad
a_2 = 5
\qquad
a_3 = 10
$$

Antalet ökar först med 3 och sedan med 5. Differensen är inte konstant, så
vi tittar på hur figurerna är byggda.

Figur 3 är en kvadrat med 3 rader och 3 prickar i varje rad, och dessutom en
prick ovanpå. Figur 2 är byggd på samma sätt, med 2 rader och 2 prickar i
varje rad. Figur $n$ har alltså $n \cdot n = n^2$ prickar i kvadraten och 1
ovanpå:

$$
a_{{n}} = n^2 + 1
$$

Kontroll:

$$
a_1 = 1^2 + 1 = 2 \quad \text{Stämmer!}
$$

$$
a_2 = 2^2 + 1 = 5 \quad \text{Stämmer!}
$$

$$
a_3 = 3^2 + 1 = 10 \quad \text{Stämmer!}
$$

**Svar:** $a_{{n}} = n^2 + 1$

**b)** Vi sätter in $n = 20$ i formeln $a_{{n}} = n^2 + 1$:

$$
a_{20} = 20^2 + 1 = 400 + 1 = 401
$$

**Svar:** 401 prickar
:::
:::

::: sammanfattning "Sammanfattning"

::: sampunkt "Talföljd"
- Tal i en bestämd ordning. Talen kallas **element**.
- $a_{{n}}$ är elementet med **ordningsnumret** $n$.
- En **sluten formel** ger $a_{{n}}$ direkt ur $n$, utan att gå via de
  föregående elementen.
:::

::: sampunkt "Konstant differens"
- Formeln är $a_{{n}} = kn + m$.
- $k$ är **differensen** mellan två element i rad.
- $3, 7, 11, \ldots$ har $k = 4$. För $n = 1$ är $4n = 4$, ett för mycket.
  Alltså är $a_{{n}} = 4n - 1$.
:::

::: sampunkt "Kontrollera och använd"
- Testa formeln på **minst två** element, till exempel $a_1$ och $a_3$.
- Känner du $n$: sätt in och räkna ut $a_{{n}}$.
- Känner du $a_{{n}}$: lös ekvationen, till exempel $3n + 1 = 100$.
:::

::: sampunkt "Mönster med figurer"
- Räkna antalet i varje figur och skriv upp talföljden.
- Differensen är det som **läggs till** i varje steg.
- Är differensen inte konstant: se hur figuren är byggd, till exempel en
  kvadrat med $n^2$ prickar.
:::
:::
