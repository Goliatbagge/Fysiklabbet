---
id: ma3b-6.4
title: Geometrisk summa
course: Matematik fortsättning nivå 1b
chapter: Geometrisk summa
chapterNumber: 6
section: '6.4'
---

# Geometrisk summa

I de förra avsnitten har vi bestämt enskilda element i geometriska
talföljder, till exempel hur mycket ett belopp har vuxit efter ett visst
antal år. Ofta vill man i stället veta hur mycket **alla elementen blir
tillsammans**. Sätter du in pengar på ett sparkonto varje år är det just
summan av alla insättningarna, med ränta, som står på kontot till slut.

En summa av elementen i en geometrisk talföljd kallas en **geometrisk
summa**. Summan av de $n$ första elementen betecknas $s_{\mathit{n}}$.

::: kuriosa "Schackbrädet och riskornen"
Enligt en gammal berättelse fick schackspelets uppfinnare önska sig en
belöning av kungen. Han bad om ett riskorn på brädets första ruta, två
korn på den andra, fyra på den tredje och så vidare, med dubbelt så
många korn på varje ny ruta. Kungen tyckte att det lät som en blygsam
önskan. Ett schackbräde har 64 rutor, så antalet korn blir

$$
1 + 2 + 4 + 8 + \ldots + 2^{63}
$$

Det är en geometrisk summa med kvoten 2. Med formeln nedan blir summan
$2^{64} - 1$, vilket är ungefär $1{,}8 \cdot 10^{19}$ korn. Det är
hundratals gånger mer ris än vad hela världen skördar på ett år.
:::

::: formel "Geometrisk summa"
Summan av de $n$ första elementen i en geometrisk talföljd är

$$
\begin{aligned}
s_{\mathit{n}} &= a_1 + a_1 k + \ldots + a_1 k^{n-1} \\[4pt]
&= \frac{a_1(k^n - 1)}{k - 1}
\end{aligned}
$$

- $s_{\mathit{n}}$ = summa av de $n$ första elementen
- $a_1$ = första element
- $k$ = kvot ($k \neq 1$)
- $n$ = antal termer

::: härledning "Härledning — Formeln för geometrisk summa"
Vi skriver ut summan, term för term:

$$
\begin{aligned}
s_{\mathit{n}} &= a_1 + a_1 k + a_1 k^2 + \ldots \\
&\quad + a_1 k^{n-1} \quad (1)
\end{aligned}
$$

Vi multiplicerar båda led med kvoten $k$. Varje term flyttar då ett steg
uppåt i talföljden:

$$
\begin{aligned}
k \cdot s_{\mathit{n}} &= a_1 k + a_1 k^2 + \ldots \\
&\quad + a_1 k^{n-1} + a_1 k^n \quad (2)
\end{aligned}
$$

Nästan alla termer finns i båda summorna. Bara $a_1$ i (1) och
$a_1 k^n$ i (2) är ensamma om sitt värde. Därför försvinner alla de andra
termerna när vi subtraherar (1),
$s_{\mathit{n}} = a_1 + a_1 k + \ldots + a_1 k^{n-1}$, från (2):

$$
k \cdot s_{\mathit{n}} - s_{\mathit{n}} = a_1 k^n - a_1
$$

Vi bryter ut $s_{\mathit{n}}$ i vänsterledet och $a_1$ i högerledet:

$$
s_{\mathit{n}}(k - 1) = a_1(k^n - 1)
$$

Till sist dividerar vi båda led med $k - 1$. Det går eftersom
$k \neq 1$, och då är $k - 1 \neq 0$:

$$
s_{\mathit{n}} = \frac{a_1(k^n - 1)}{k - 1}
$$
:::
:::

Formeln gäller för alla kvoter utom $k = 1$.

- Är $0 < k < 1$ blir både $k^n - 1$ och $k - 1$ negativa. De två
  minustecknen tar ut varandra. Man kan också byta tecken i båda parenteserna:
  $s_{\mathit{n}} = \dfrac{a_1(1 - k^n)}{1 - k}$.
- Är $k$ negativ fungerar formeln som vanligt. Skriv parentes runt $k$ när du
  sätter in värdet, till exempel $(-2)^n$.
- Är $k = 1$ är alla termer lika med $a_1$, och då är summan $n \cdot a_1$.

::: tips "Så hittar du $a_1$, $k$ och $n$ i en summa"
1. $a_1$ är summans första term.
2. Kvoten $k$ får du genom att dividera en term med termen före, till
   exempel $k = \dfrac{a_2}{a_1}$.
3. $n$ är antalet termer. Står den sista termen skriven som
   $a_1 \cdot k^{n-1}$ är exponenten $n - 1$, så antalet termer är
   **exponenten plus 1**. Står den sista termen som ett tal löser du
   ekvationen $a_1 \cdot k^{n-1} = \text{sista termen}$.
:::

::: exempel "Exempel 1 — Bestäm summan (Mellan)"
hjälpmedel: räknare
**Bestäm<br>a) summan $3 + 6 + 12 + \ldots + 3 \cdot 2^{9}$<br>b) summan av de 8 första elementen i den geometriska talföljden $200,\ 100,\ 50,\ \ldots$**

::: handskrift
typ: geosumma
:::

::: textlosning
**a)** Första termen är $a_1 = 3$. Kvoten är $k = \dfrac{6}{3} = 2$.
Den sista termen $3 \cdot 2^9$ är $a_{\mathit{n}} = a_1 \cdot k^{n-1}$, så
$n - 1 = 9$. Summan har alltså $n = 10$ termer. Insättning i
$s_{\mathit{n}} = \dfrac{a_1(k^n - 1)}{k - 1}$ ger

$$
s_{10} = \frac{3(2^{10} - 1)}{2 - 1} = \frac{3 \cdot 1\,023}{1} = 3\,069
$$

**Svar:** 3 069

**b)** Första elementet är $a_1 = 200$ och kvoten är
$k = \dfrac{100}{200} = 0{,}5$. Vi ska summera $n = 8$ element.

$$
s_8 = \frac{200(0{,}5^8 - 1)}{0{,}5 - 1} = \frac{-199{,}21875}{-0{,}5} = 398{,}4375
$$

Både täljaren och nämnaren är negativa, så summan blir positiv, precis
som den ska när alla termer är positiva.

**Svar:** 398,4375
:::
:::

::: exempel "Exempel 2 — Hur många termer? (Mellan)"
hjälpmedel: räknare
**Summan $5 + 15 + 45 + \ldots + 98\,415$ är en geometrisk summa.<br>a) Hur många termer har summan?<br>b) Bestäm summan.**

::: handskrift
typ: geotermer
:::

::: textlosning
**a)** Första termen är $a_1 = 5$ och kvoten är $k = \dfrac{15}{5} = 3$.
Den sista termen är $a_{\mathit{n}} = 5 \cdot 3^{n-1}$, och den ska vara 98 415:

$$
5 \cdot 3^{n-1} = 98\,415
$$

Vi dividerar båda led med 5:

$$
3^{n-1} = 19\,683
$$

Den obekanta står i exponenten, så vi logaritmerar båda led. Enligt
logaritmlagen $\lg a^x = x \cdot \lg a$ kan exponenten sedan flyttas ned framför
logaritmen:

$$
\begin{aligned}
\lg 3^{n-1} &= \lg 19\,683 \\
(n - 1) \cdot \lg 3 &= \lg 19\,683
\end{aligned}
$$

Vi dividerar båda led med $\lg 3$:

$$
n - 1 = \frac{\lg 19\,683}{\lg 3} = 9
$$

Vi adderar 1 till båda led:

$$
n = 10
$$

**Svar:** 10 termer

**b)** Nu vet vi att $a_1 = 5$, $k = 3$ och $n = 10$. Insättning i
$s_{\mathit{n}} = \dfrac{a_1(k^n - 1)}{k - 1}$ ger

$$
s_{10} = \frac{5(3^{10} - 1)}{3 - 1} = \frac{5 \cdot 59\,048}{2} = 147\,620
$$

**Svar:** 147 620
:::
:::

## Regelbundet sparande

Anta att du sätter in 5 000 kr på ett sparkonto **i slutet av varje år**,
och att räntan är 2,8 %. Förändringsfaktorn är då 1,028. Varje insättning
växer med ränta från den dag den sätts in. Den första insättningen görs i
slutet av år 1 och hinner växa i 9 år, fram till slutet av år 10. Den
sista insättningen görs i slutet av år 10 och hinner inte växa alls.
Figuren nedan visar hur länge varje insättning växer.

::: figur
<svg viewBox="8 3 284 219" width="400" height="308" font-family="Poppins, system-ui, sans-serif" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Tidslinje över tio år. Insättningarna 1, 2, 3, 9 och 10 görs i slutet av år 1, 2, 3, 9 och 10. En pil från varje insättning till år 10 visar hur länge den växer. Insättning 1 blir 5 000 gånger 1,028 upphöjt till 9, insättning 2 blir 5 000 gånger 1,028 upphöjt till 8, och den sista insättningen, 5 000 kronor, hinner inte växa alls."><line x1="265" y1="14" x2="265" y2="182" stroke="#1f2530" stroke-width="1" stroke-dasharray="3 3" opacity="0.55"/><circle cx="44.5" cy="30" r="3.6" fill="#1f2530"/><line x1="44.5" y1="30" x2="256" y2="30" stroke="#2b5ca8" stroke-width="1.8"/><polygon points="264,30 255,34.5 255,25.5" fill="#2b5ca8"/><text x="44.5" y="21" font-size="13" fill="#1f2530">Insättning 1: 5 000 · 1,028<tspan dy="-5" font-size="11.9">9</tspan></text><circle cx="69" cy="62" r="3.6" fill="#1f2530"/><line x1="69" y1="62" x2="256" y2="62" stroke="#2b5ca8" stroke-width="1.8"/><polygon points="264,62 255,66.5 255,57.5" fill="#2b5ca8"/><text x="69" y="53" font-size="13" fill="#1f2530">Insättning 2: 5 000 · 1,028<tspan dy="-5" font-size="11.9">8</tspan></text><circle cx="93.5" cy="94" r="3.6" fill="#1f2530"/><line x1="93.5" y1="94" x2="256" y2="94" stroke="#2b5ca8" stroke-width="1.8"/><polygon points="264,94 255,98.5 255,89.5" fill="#2b5ca8"/><text x="93.5" y="85" font-size="13" fill="#1f2530">Insättning 3: 5 000 · 1,028<tspan dy="-5" font-size="11.9">7</tspan></text><circle cx="167" cy="108" r="1.4" fill="#1f2530"/><circle cx="167" cy="114" r="1.4" fill="#1f2530"/><circle cx="167" cy="120" r="1.4" fill="#1f2530"/><circle cx="240.5" cy="138" r="3.6" fill="#1f2530"/><line x1="240.5" y1="138" x2="256" y2="138" stroke="#2b5ca8" stroke-width="1.8"/><polygon points="264,138 255,142.5 255,133.5" fill="#2b5ca8"/><text x="231.5" y="142.5" font-size="13" text-anchor="end" fill="#1f2530">Insättning 9: 5 000 · 1,028</text><circle cx="265" cy="162" r="3.6" fill="#1f2530"/><text x="256" y="166.5" font-size="13" text-anchor="end" fill="#1f2530">Insättning 10: 5 000</text><line x1="12" y1="184" x2="280" y2="184" stroke="#1f2530" stroke-width="1.5"/><polygon points="289,184 280,188.5 280,179.5" fill="#1f2530"/><line x1="20" y1="180" x2="20" y2="188" stroke="#1f2530" stroke-width="1.3"/><text x="20" y="203" font-size="13" text-anchor="middle" fill="#1f2530">0</text><line x1="44.5" y1="180" x2="44.5" y2="188" stroke="#1f2530" stroke-width="1.3"/><text x="44.5" y="203" font-size="13" text-anchor="middle" fill="#1f2530">1</text><line x1="69" y1="180" x2="69" y2="188" stroke="#1f2530" stroke-width="1.3"/><text x="69" y="203" font-size="13" text-anchor="middle" fill="#1f2530">2</text><line x1="93.5" y1="180" x2="93.5" y2="188" stroke="#1f2530" stroke-width="1.3"/><text x="93.5" y="203" font-size="13" text-anchor="middle" fill="#1f2530">3</text><line x1="118" y1="180" x2="118" y2="188" stroke="#1f2530" stroke-width="1.3"/><text x="118" y="203" font-size="13" text-anchor="middle" fill="#1f2530">4</text><line x1="142.5" y1="180" x2="142.5" y2="188" stroke="#1f2530" stroke-width="1.3"/><text x="142.5" y="203" font-size="13" text-anchor="middle" fill="#1f2530">5</text><line x1="167" y1="180" x2="167" y2="188" stroke="#1f2530" stroke-width="1.3"/><text x="167" y="203" font-size="13" text-anchor="middle" fill="#1f2530">6</text><line x1="191.5" y1="180" x2="191.5" y2="188" stroke="#1f2530" stroke-width="1.3"/><text x="191.5" y="203" font-size="13" text-anchor="middle" fill="#1f2530">7</text><line x1="216" y1="180" x2="216" y2="188" stroke="#1f2530" stroke-width="1.3"/><text x="216" y="203" font-size="13" text-anchor="middle" fill="#1f2530">8</text><line x1="240.5" y1="180" x2="240.5" y2="188" stroke="#1f2530" stroke-width="1.3"/><text x="240.5" y="203" font-size="13" text-anchor="middle" fill="#1f2530">9</text><line x1="265" y1="180" x2="265" y2="188" stroke="#1f2530" stroke-width="1.3"/><text x="265" y="203" font-size="13" text-anchor="middle" fill="#1f2530">10</text><text x="289" y="218" font-size="13" text-anchor="end" fill="#1f2530">år</text></svg>

Varje pil visar hur många år insättningen växer fram till slutet av år 10.
:::

Direkt efter den tionde insättningen är behållningen summan av alla
insättningarnas värden. Vi skriver den med den sista insättningen först:

$$
\begin{aligned}
&5\,000 + 5\,000 \cdot 1{,}028 \\
&\quad + 5\,000 \cdot 1{,}028^2 + \ldots + 5\,000 \cdot 1{,}028^9
\end{aligned}
$$

Det är en geometrisk summa. Första termen är $a_1 = 5\,000$, kvoten är
förändringsfaktorn $k = 1{,}028$, och antalet termer är $n = 10$, en term
för varje insättning.

::: tips "Regelbundet sparande: håll koll på tidpunkterna"
1. Antalet termer $n$ är lika med **antalet insättningar**.
2. Kvoten $k$ är **förändringsfaktorn**, till exempel $1{,}028$ för
   2,8 % ränta.
3. Första termen $a_1$ är det som den **sista** insättningen har vuxit
   till. Görs den sista insättningen samma dag som du räknar ut
   behållningen har den inte vuxit alls, och då är $a_1$ lika med
   insättningen.
4. Görs insättningarna i **början** av varje år och du räknar ut
   behållningen i slutet av sista året, har varje insättning vuxit ett
   år till. Då är $a_1 = \text{insättningen} \cdot k$.
:::

::: exempel "Exempel 3 — Sparkontot (Mellan)"
hjälpmedel: räknare
**Elin sätter in 5 000 kr på ett sparkonto i slutet av varje år. Räntan är 2,8 %.<br>a) Hur mycket finns på kontot direkt efter den tionde insättningen?<br>b) Hur mycket hade funnits på kontot i slutet av det tionde året om Elin i stället hade satt in pengarna i början av varje år?<br>Svara i kronor och ören.**

::: handskrift
typ: geosparkonto
:::

::: textlosning
**a)** Behållningen är summan av de tio insättningarnas värden, med den
sista insättningen först (se figuren ovan):

$$
\begin{aligned}
&5\,000 + 5\,000 \cdot 1{,}028 \\
&\quad + \ldots + 5\,000 \cdot 1{,}028^9
\end{aligned}
$$

Det är en geometrisk summa med $a_1 = 5\,000$, $k = 1{,}028$ och
$n = 10$. Insättning i $s_{\mathit{n}} = \dfrac{a_1(k^n - 1)}{k - 1}$ ger

$$
s_{10} = \frac{5\,000(1{,}028^{10} - 1)}{1{,}028 - 1} = 56\,794{,}242\ldots \approx 56\,794{,}24
$$

Samma svar fick vi när vi räknade ut behållningen år för år i ett
kalkylblad i Matematik nivå 1b.

**Svar:** 56 794,24 kr

**b)** Nu sätts varje insättning in ett år tidigare. Den sista
insättningen görs i början av år 10 och hinner växa i ett år, så den har
vuxit till

$$
5\,000 \cdot 1{,}028 = 5\,140
$$

Alla de andra insättningarna har också vuxit ett år mer än i a). Summan
är fortfarande geometrisk, med $a_1 = 5\,140$, $k = 1{,}028$ och
$n = 10$:

$$
s_{10} = \frac{5\,140(1{,}028^{10} - 1)}{1{,}028 - 1} = 58\,384{,}481\ldots \approx 58\,384{,}48
$$

Det är 1 590,24 kr mer än i a). Varje insättning har fått växa ett år
längre.

**Svar:** 58 384,48 kr
:::
:::

::: exempel "Exempel 4 — Hur länge måste Elin spara? (Avancerad)"
hjälpmedel: räknare
**Elin fortsätter att sätta in 5 000 kr i slutet av varje år, med räntan 2,8 %. Hur många insättningar behövs för att behållningen direkt efter den sista insättningen ska bli minst 100 000 kr?**

::: handskrift
typ: geospartid
:::

::: textlosning
Efter $n$ insättningar är behållningen en geometrisk summa med
$a_1 = 5\,000$, $k = 1{,}028$ och $n$ termer. Vi tar reda på när den är
lika med 100 000 kr:

$$
\frac{5\,000(1{,}028^n - 1)}{1{,}028 - 1} = 100\,000
$$

Nämnaren är $1{,}028 - 1 = 0{,}028$. Vi multiplicerar båda led med
0,028:

$$
5\,000(1{,}028^n - 1) = 2\,800
$$

Vi dividerar båda led med 5 000:

$$
1{,}028^n - 1 = 0{,}56
$$

Vi adderar 1 till båda led:

$$
1{,}028^n = 1{,}56
$$

Den obekanta står i exponenten, så vi logaritmerar båda led och flyttar
ned exponenten med logaritmlagen $\lg a^x = x \cdot \lg a$:

$$
\begin{aligned}
\lg 1{,}028^n &= \lg 1{,}56 \\
n \cdot \lg 1{,}028 &= \lg 1{,}56
\end{aligned}
$$

Vi dividerar båda led med $\lg 1{,}028$:

$$
n = \frac{\lg 1{,}56}{\lg 1{,}028} = 16{,}10\ldots
$$

Antalet insättningar måste vara ett heltal. Efter 16 insättningar har
behållningen ännu inte nått 100 000 kr, så det behövs en insättning
till. Vi kontrollerar:

$$
\begin{aligned}
s_{16} &= \frac{5\,000(1{,}028^{16} - 1)}{0{,}028} \approx 99\,209 \\[6pt]
s_{17} &= \frac{5\,000(1{,}028^{17} - 1)}{0{,}028} \approx 106\,987
\end{aligned}
$$

**Svar:** 17 insättningar
:::
:::

::: sammanfattning "Sammanfattning"

::: sampunkt "Geometrisk summa"
- Summan av elementen i en geometrisk talföljd.
- $s_{\mathit{n}}$ är summan av de $n$ första elementen.
- Formeln gäller för alla kvoter utom $k = 1$:
  $s_{\mathit{n}} = \dfrac{a_1(k^n - 1)}{k - 1}$.
:::

::: sampunkt "Hitta $a_1$, $k$ och $n$"
- $a_1$ är första termen.
- $k = \dfrac{a_2}{a_1}$, en term dividerad med termen före.
- $n$ är antalet termer: exponenten i sista termen **plus 1**.
:::

::: sampunkt "Okänt antal termer"
- Sätt sista termen lika med $a_1 \cdot k^{n-1}$, eller summan lika med
  formeln.
- Lös ut potensen och logaritmera båda led.
- Antalet termer är ett heltal: avrunda åt rätt håll.
:::

::: sampunkt "Regelbundet sparande"
- Behållningen är en geometrisk summa med $k$ = förändringsfaktorn.
- $n$ = antalet insättningar.
- $a_1$ = det som den sista insättningen har vuxit till.
- Insättning i början av året: varje insättning växer ett år till.
:::
:::
