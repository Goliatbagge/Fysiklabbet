---
id: ma1c-3.3
title: Upprepade procentuella förändringar
course: Matematik nivå 1c
chapter: Procentuella förändringar
chapterNumber: 3
section: '3.3'
---

# Upprepade procentuella förändringar

En vara kostar 200 kr. Priset höjs först med 10 % och sedan med 20 %. Efter
den första höjningen är priset $200 \cdot 1{,}10 = 220\ \mathrm{kr}$. Den andra
höjningen räknas på det nya priset, så priset blir
$220 \cdot 1{,}20 = 264\ \mathrm{kr}$. Vi kan göra båda stegen i en enda
uträkning:

$$
200 \cdot 1{,}10 \cdot 1{,}20 = 200 \cdot 1{,}32 = 264\ \mathrm{kr}
$$

Talet $1{,}10 \cdot 1{,}20 = 1{,}32$ är den **totala förändringsfaktorn**.
Priset har alltså höjts med 32 %, inte med 30 %. När flera förändringar följer
på varandra multiplicerar vi förändringsfaktorerna.

::: formel "Total förändringsfaktor"
$$
\text{total förändringsfaktor}
= \mathit{ff}_1 \cdot \mathit{ff}_2 \cdot \ldots
$$

$\mathit{ff}_1$ = första förändringsfaktorn

$\mathit{ff}_2$ = andra förändringsfaktorn
:::

::: exempel "Exempel 1 — Höjning följd av sänkning (Grund)"
hjälpmedel: räknare
**Ett pris höjs med 15 % för att sedan sänkas med 15 %. Med hur många
procent har det ursprungliga priset ändrats?**

::: handskrift
typ: upprepad
:::

::: textlosning
Vi skriver upp de olika förändringsfaktorerna:

$$
\text{förändringsfaktor}_1 = 1 + 0{,}15 = 1{,}15
$$

$$
\text{förändringsfaktor}_2 = 1 - 0{,}15 = 0{,}85
$$

Total förändringsfaktor:

$$
\text{total förändringsfaktor} = 1{,}15 \cdot 0{,}85 = 0{,}9775
$$

Faktorn är mindre än 1. Den motsvarar en minskning med $1 - 0{,}9775$ $= 0{,}0225$ $= 2{,}25\ \%$.

**Svar:** Det har minskat med 2,25 %.

**OBS!** En ökning med 15 % följd av en minskning med 15 % ger alltså inte en
förändring på 0 %. Minskningen räknas på det höjda priset, så den är större i
kronor än ökningen.
:::
:::

Är förändringen lika stor varje gång är alla förändringsfaktorer lika. Då kan
produkten skrivas som en potens.

::: formel "Samma förändring *n* gånger"
$$
\text{nya värdet} = \text{gamla värdet} \cdot \mathit{ff}^{\,n}
$$

*ff* = förändringsfaktorn

*n* = antalet förändringar
:::

::: exempel "Exempel 2 — Sparkontot (Grund)"
hjälpmedel: räknare
**Axel sätter in 80 000 kr på ett sparkonto med årsräntan 2,5 % och tar
inte ut några pengar. Hur mycket pengar finns på kontot om 18 år?**

::: handskrift
typ: sparkonto
:::

::: textlosning
I det här fallet är förändringsfaktorn densamma för varje år:

$$
\text{förändringsfaktor} = 1 + 0{,}025 = 1{,}025
$$

Beloppet ska *multipliceras* med 1,025 en gång per år, alltså arton gånger. Den
totala förändringsfaktorn är $1{,}025^{18}$:

$$
80\,000 \cdot 1{,}025^{18} = 124\,772{,}697\ldots\ \mathrm{kr} \approx 124\,773\ \mathrm{kr}
$$

**Svar:** 124 773 kr
:::
:::

::: exempel "Exempel 3 — Bestäm den årliga förändringen (Mellan)"
hjälpmedel: räknare
**En bil köptes för 250 000 kr. Tre år senare är den värd 128 000 kr. Värdet
har minskat med lika många procent varje år. Med hur många procent har värdet
minskat per år?**

::: handskrift
typ: arligminskning
:::

::: textlosning
Kalla förändringsfaktorn för ett år $x$. På tre år har värdet multiplicerats
med $x$ tre gånger:

$$
250\,000 \cdot x^3 = 128\,000
$$

Dividerar båda led med 250 000:

$$
\frac{250\,000 \cdot x^3}{250\,000} = \frac{128\,000}{250\,000}
$$

$$
x^3 = 0{,}512
$$

Drar tredjeroten ur båda led:

$$
x = \sqrt[3]{0{,}512}
$$

$$
x = 0{,}8
$$

Faktorn 0,8 motsvarar en minskning med $1 - 0{,}8 = 0{,}2 = 20\ \%$.

Kontroll: $250\,000 \cdot 0{,}8^3 = 128\,000$.

**Svar:** 20 % per år
:::
:::

Lägg märke till att det inte går att dela den totala förändringen med antalet
år. Bilen i exempel 3 har minskat i värde med 48,8 % på tre år, och en
tredjedel av det är bara drygt 16 %.

::: sammanfattning "Sammanfattning"

::: sampunkt "Total förändringsfaktor"
- Vid flera förändringar efter varandra **multipliceras**
  förändringsfaktorerna (*ff*).
- $\text{total }\mathit{ff} = \mathit{ff}_1 \cdot \mathit{ff}_2 \cdot \ldots$
- Procentsatserna får **inte** adderas.
:::

::: sampunkt "Upp och ner blir inte noll"
- $+15\ \%$ följt av $-15\ \%$ ger
  $1{,}15 \cdot 0{,}85 = 0{,}9775$.
- Alltså en **minskning** med 2,25 %, inte oförändrat pris.
- Orsaken: sänkningen räknas på det **höjda** priset.
:::

::: sampunkt "Samma förändring flera gånger"
- Upprepas samma faktor $n$ gånger blir totalen $\mathit{ff}^{\,n}$.
- $\text{nya värdet}$ $= \text{gamla värdet} \cdot \mathit{ff}^{\,n}$
- $80\,000$ kr med 2,5 % ränta i 18 år blir
  $80\,000 \cdot 1{,}025^{18}$ kr.
- Söks *ff*: lös ut $\mathit{ff}^{\,n}$ och dra roten. $x^3 = 0{,}512$ ger
  $x = \sqrt[3]{0{,}512}$ $= 0{,}8$.
:::

::: sampunkt "Från total faktor till procent"
- **Större än 1**: ökningen är faktorn minus 1. Faktorn 1,32 ger
  $1{,}32 - 1 = 0{,}32$ $= 32\ \%$ ökning.
- **Mindre än 1**: minskningen är 1 minus faktorn. Faktorn 0,8 ger
  $1 - 0{,}8 = 0{,}2$ $= 20\ \%$ minskning.
:::
:::
