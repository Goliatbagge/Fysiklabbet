---
id: ma2c-1.4
title: Problemlösning med ekvationssystem
course: Matematik nivå 2c
chapter: Linjära ekvationssystem
chapterNumber: 1
section: '1.4'
---

# Problemlösning med ekvationssystem

I många problem är det två saker vi inte vet, till exempel priset för en
penna och priset för ett block. Då inför vi en variabel för var och en av
dem. För att kunna räkna ut båda behöver vi **två ekvationer**, och de
hittar vi i texten.

::: tips "Problemlösning med ekvationssystem"
1. Skriv ner vad variablerna betyder.
2. Leta upp två uppgifter i texten och skriv var och en som en ekvation.
3. Lös ekvationssystemet, med substitutionsmetoden eller additionsmetoden.
4. Kontrollera lösningen mot texten och svara på frågan.
:::

::: exempel "Exempel 1: Summa och differens (Grund)"
hjälpmedel: utan
**Två tal har summan 19 och differensen 5. Vilka är talen?**

::: handskrift
typ: summadifferens
:::

::: textlosning
Vi inför variablerna

- $x$ = det större talet
- $y$ = det mindre talet

Summan är det man får när talen adderas, och differensen är det man får när
det mindre talet dras från det större. Det ger ekvationssystemet

$$
\begin{cases}
x + y = 19 & (1) \\
x - y = 5 & (2)
\end{cases}
$$

Termerna $+y$ och $-y$ tar ut varandra när vi adderar ekvationerna:

$$
\begin{array}{rcl}
x + y & = & 19 \\
+\quad x - y & = & 5 \\
\hline
2x & = & 24
\end{array}
$$

Vi dividerar båda led med 2:

$$
\frac{2x}{2} = \frac{24}{2}
$$

$$
x = 12
$$

Detta i ekvation (1), $x + y = 19$, ger

$$
12 + y = 19
$$

Vi subtraherar 12 från båda led:

$$
12 + y - 12 = 19 - 12
$$

$$
y = 7
$$

Kontroll mot texten: $12 + 7 = 19$ och $12 - 7 = 5$. Det stämmer.

**Svar:** Talen är 12 och 7.
:::
:::

::: exempel "Exempel 2: Kor och höns (Mellan)"
hjälpmedel: utan
**En bonde har kor och höns. Totalt har djuren 100 huvuden och 352 ben.
Hur många kor respektive höns har bonden?**

::: handskrift
typ: korochhons
:::

::: textlosning
Vi inför variablerna

- $k$ = antal kor
- $h$ = antal höns

Varje djur har ett huvud. En ko har fyra ben och en höna har två. Det ger en
ekvation för huvudena och en för benen:

$$
\begin{cases}
k + h = 100 & (1) \\
4k + 2h = 352 & (2)
\end{cases}
$$

I ekvation (1) är $h$ lätt att lösa ut, så vi använder
substitutionsmetoden. Vi subtraherar $k$ från båda led i ekvation (1),
$k + h = 100$:

$$
k + h - k = 100 - k
$$

$$
h = 100 - k \qquad (3)
$$

Detta i ekvation (2), $4k + 2h = 352$, ger

$$
4k + 2(100 - k) = 352
$$

$$
4k + 200 - 2k = 352
$$

$$
2k + 200 = 352
$$

Vi subtraherar 200 från båda led:

$$
2k + 200 - 200 = 352 - 200
$$

$$
2k = 152
$$

Vi dividerar båda led med 2:

$$
\frac{2k}{2} = \frac{152}{2}
$$

$$
k = 76
$$

Detta i ekvation (3), $h = 100 - k$, ger

$$
h = 100 - 76 = 24
$$

Kontroll mot texten: $76 + 24 = 100$ huvuden och
$4 \cdot 76 + 2 \cdot 24 = 352$ ben. Det stämmer.

**Svar:** Bonden har 76 kor och 24 höns.
:::
:::

::: exempel "Exempel 3: Två sparkonton (Mellan)"
hjälpmedel: räknare
**Mira sätter in 20 000 kr på två konton. Det ena kontot ger 2 % ränta per
år och det andra ger 5 %. Efter ett år har hon fått sammanlagt 640 kr i
ränta. Hur mycket satte hon in på varje konto?**

::: handskrift
typ: tvakonton
:::

::: textlosning
Vi inför variablerna

- $x$ = antal kronor på kontot med 2 % ränta
- $y$ = antal kronor på kontot med 5 % ränta

Pengarna är sammanlagt 20 000 kr. Räntan är 2 % av $x$ plus 5 % av $y$, och
den är 640 kr. Procentsatserna skrivs som decimaltal:

$$
\begin{cases}
x + y = 20\,000 & (1) \\
0{,}02x + 0{,}05y = 640 & (2)
\end{cases}
$$

Vi löser ut $x$ ur ekvation (1), $x + y = 20\,000$, genom att subtrahera
$y$ från båda led:

$$
x + y - y = 20\,000 - y
$$

$$
x = 20\,000 - y \qquad (3)
$$

Detta i ekvation (2), $0{,}02x + 0{,}05y = 640$, ger

$$
0{,}02(20\,000 - y) + 0{,}05y = 640
$$

$$
400 - 0{,}02y + 0{,}05y = 640
$$

$$
400 + 0{,}03y = 640
$$

Vi subtraherar 400 från båda led:

$$
400 + 0{,}03y - 400 = 640 - 400
$$

$$
0{,}03y = 240
$$

Vi dividerar båda led med 0,03:

$$
\frac{0{,}03y}{0{,}03} = \frac{240}{0{,}03}
$$

$$
y = 8\,000
$$

Detta i ekvation (3), $x = 20\,000 - y$, ger

$$
x = 20\,000 - 8\,000 = 12\,000
$$

Kontroll mot texten: 2 % av 12 000 kr är 240 kr och 5 % av 8 000 kr är
400 kr. Tillsammans blir det 640 kr. Det stämmer.

**Svar:** Mira satte in 12 000 kr på kontot med 2 % ränta och 8 000 kr på
kontot med 5 % ränta.
:::
:::

::: sammanfattning "Sammanfattning"

::: sampunkt "Metoden"
1. Skriv ner vad **variablerna** betyder.
2. Skriv **två uppgifter** i texten som ekvationer.
3. **Lös** ekvationssystemet.
4. **Kontrollera** mot texten och svara på frågan.
:::

::: sampunkt "Från text till ekvation"
- **Summan** är 19: $x + y = 19$
- **Differensen** är 5: $x - y = 5$
- **3 fler** flickor än pojkar: $f = p + 3$
- **3 gånger så många** flickor som pojkar: $f = 3p$
:::

::: sampunkt "Två obekanta, två ekvationer"
- Varje ekvation räknar **en** sak: huvuden för sig och ben för sig,
  kronor för sig och ränta för sig.
- Den andra ekvationen måste säga något **nytt**, inte bara upprepa den
  första.
:::

::: sampunkt "Innan du svarar"
- Är svaret rimligt? Ett antal djur kan inte vara negativt eller ett
  decimaltal.
- Svara med ord och enhet: "Bonden har 76 kor och 24 höns."
:::
:::
