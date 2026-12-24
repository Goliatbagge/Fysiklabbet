---
id: ma3b-6.S
title: Sammanfattning
course: Matematik fortsättning nivå 1b
chapter: Geometrisk summa
chapterNumber: 6
section: '6.S'
---

# Sammanfattning: Geometrisk summa

Det här kapitlet handlade om talföljder och hur de används i privatekonomin. Du har
beskrivit talföljder och mönster med formler och undersökt geometriska talföljder, där
varje element är det föregående multiplicerat med samma tal. Du har räknat om framtida
belopp till nuvärden och bestämt summan av en geometrisk talföljd med en formel. Till sist
har du använt formeln för att räkna på regelbundet sparande och på annuitetslån.

## Begrepp att kunna

**Talföljder**

- **talföljd**: tal som står i en bestämd ordning.
- **element**: ett av talen i talföljden.
- **ordningsnummer**: elementets plats i talföljden. Elementet med ordningsnummer $n$
  skrivs $a_{\mathit{n}}$.
- **sluten formel**: ger ett element direkt ur ordningsnumret, till exempel
  $a_{\mathit{n}} = 4n - 1$.
- **rekursiv formel**: ger ett element ur det föregående, till exempel
  $a_{\mathit{n}+1} = a_{\mathit{n}} + 4$ med $a_1 = 3$.
- **aritmetisk talföljd**: samma tal läggs till varje gång.
- **differens**: talet som läggs till i en aritmetisk talföljd.
- **geometrisk talföljd**: varje element multipliceras med samma tal.
- **kvot**: talet som man multiplicerar med i en geometrisk talföljd.
- **geometrisk summa**: en summa av elementen i en geometrisk talföljd.

**Ränta och nuvärde**

- **förändringsfaktor**: talet som ett belopp multipliceras med vid en procentuell
  ändring. Räntan 4 % ger förändringsfaktorn 1,04.
- **slutvärde**: vad ett belopp har vuxit till efter ett antal år med ränta.
- **nuvärde**: vad ett framtida belopp är värt i dag.
- **kalkylränta**: räntan man räknar med när framtida belopp räknas om till nuvärden.

**Lån**

- **amortering**: den del av en betalning som betalar tillbaka själva lånet.
- **ränta**: priset för att låna. Räntan räknas på den skuld som finns kvar.
- **rak amortering**: amorteringen är lika stor varje gång, och betalningen minskar.
- **annuitetslån**: betalningen är lika stor varje gång. Räntedelen minskar och
  amorteringen ökar.
- **annuitet**: det belopp som betalas varje gång på ett annuitetslån.

## Formler

::: formel "Aritmetisk talföljd"
$$
a_{\mathit{n}} = a_1 + (n - 1) \cdot d
$$

- $a_{\mathit{n}}$ = element nummer $n$
- $a_1$ = första element
- $n$ = ordningsnummer
- $d$ = differens
:::

::: formel "Geometrisk talföljd"
$$
a_{\mathit{n}} = a_1 \cdot k^{n-1}
$$

- $a_{\mathit{n}}$ = element nummer $n$
- $a_1$ = första element
- $k$ = kvot
- $n$ = ordningsnummer
:::

::: formel "Slutvärde och nuvärde"
$$
B = N \cdot \text{förändringsfaktor}^{\,n}
$$

$$
N = \frac{B}{\text{förändringsfaktor}^{\,n}}
$$

- $B$ = belopp om $n$ år (slutvärde)
- $N$ = belopp i dag (nuvärde)
- $n$ = antal år
:::

::: formel "Geometrisk summa"
$$
s_{\mathit{n}} = \frac{a_1(k^n - 1)}{k - 1}
$$

- $s_{\mathit{n}}$ = summa av de $n$ första elementen
- $a_1$ = första element
- $k$ = kvot ($k \neq 1$)
- $n$ = antal termer
:::

::: formel "Annuitet"
$$
A = \frac{G \cdot k^n \cdot (k - 1)}{k^n - 1}
$$

- $A$ = annuitet
- $G$ = lånebelopp
- $k$ = förändringsfaktor för räntan under en period mellan två betalningar
- $n$ = antal betalningar
:::

## Samband och metoder

**Talföljder och mönster**

- **Aritmetisk eller geometrisk?** Beräkna differenserna mellan elementen. Är de lika är
  talföljden aritmetisk. Är i stället kvoterna lika är den geometrisk. Är varken
  differenserna eller kvoterna lika är talföljden ingetdera.
- **En formel för ett mönster:** räkna antalet i de första figurerna, bestäm $d$ och sätt
  in i formeln. Är antalen $5, 8, 11, \ldots$ är $d = 3$ och
  $a_{\mathit{n}} = 5 + (n - 1) \cdot 3 = 3n + 2$. Figur 50 har då $3 \cdot 50 + 2 = 152$ delar.
- **Ingår ett visst tal i talföljden?** Lös ekvationen. $3n + 2 = 100$ ger
  $n = 32{,}66\ldots$, som inte är ett heltal. Alltså ingår inte 100.

**Geometriska talföljder**

- **Exponenten är $n - 1$,** eftersom det är $n - 1$ steg från $a_1$ till $a_{\mathit{n}}$. I
  $3, 6, 12, \ldots$ är $a_{10} = 3 \cdot 2^9 = 1\,536$.
- **Kvoten ur två element:** räkna stegen mellan dem. Är $a_3 = 20$ och $a_6 = 160$ är det
  tre steg, så $160 = 20 \cdot k^3$. Då är $k^3 = 8$ och $k = \sqrt[3]{8} = 2$.
- **Jämnt antal steg ger två möjliga kvoter.** Är $a_2 = 6$ och $a_4 = 54$ är
  $54 = 6 \cdot k^2$. Då är $k^2 = 9$, som ger $k = 3$ eller $k = -3$.
- **Kvoten avgör hur elementen ändras.** När $a_1$ är positivt växer de om $k > 1$ och
  avtar mot 0 om $0 < k < 1$. Är $k = 1$ är alla element lika. Är $k$ negativ växlar de
  tecken.
- **Samma procentsats varje år** ger en geometrisk talföljd, och kvoten är
  förändringsfaktorn.
- **År 8 eller efter 8 år?** En lön är 30 000 kr det första året och höjs med 2 % varje år.
  År 8 har den höjts 7 gånger och är $30\,000 \cdot 1{,}02^7 \approx 34\,461$ kr. Efter 8 år
  har den höjts 8 gånger och är $30\,000 \cdot 1{,}02^8 \approx 35\,150$ kr.
- **Söks $n$ i exponenten** logaritmeras båda led. Hur många år tar det för ett belopp att
  fördubblas med räntan 3 %?

$$
\begin{aligned}
1{,}03^n &= 2 \\
\lg 1{,}03^n &= \lg 2 \\
n \cdot \lg 1{,}03 &= \lg 2 \\
n &= \frac{\lg 2}{\lg 1{,}03} = 23{,}44\ldots
\end{aligned}
$$

- **Avrunda åt rätt håll.** Efter 23 år har beloppet ännu inte fördubblats, så det tar
  24 år.

**Nuvärde**

- **Framåt eller bakåt i tiden?** Multiplicera med förändringsfaktorn för varje år framåt
  och dividera för varje år bakåt. 50 000 kr som betalas ut om 10 år är vid räntan 4 % värda
  $\dfrac{50\,000}{1{,}04^{10}} \approx 33\,778$ kr i dag.
- **Högre ränta eller längre tid** ger ett lägre nuvärde.
- **Jämföra erbjudanden:** räkna om alla belopp till nuvärden. Vad är mest värt, 20 000 kr i
  dag eller 23 000 kr om 4 år? Vid räntan 3 % är nuvärdet av 23 000 kr cirka 20 435 kr, så då
  är det mest värt. Vid räntan 4 % är nuvärdet cirka 19 660 kr, och då är 20 000 kr i dag
  mest värt.
- **Flera utbetalningar:** beräkna varje utbetalnings nuvärde för sig och addera.

**Geometrisk summa**

- **Hitta $a_1$, $k$ och $n$:** i $2 + 6 + 18 + \ldots + 2 \cdot 3^7$ är $a_1 = 2$ och
  $k = \dfrac{6}{2} = 3$. Antalet termer är exponenten i den sista termen plus 1, alltså
  $n = 8$. Summan är

$$
s_8 = \frac{2(3^8 - 1)}{3 - 1} = 6\,560
$$

- **Kvot mellan 0 och 1:** täljaren och nämnaren blir båda negativa, och summan blir
  positiv när $a_1$ är det. Summan av de fem första elementen i $80, 40, 20, \ldots$ är
  $\dfrac{80(0{,}5^5 - 1)}{0{,}5 - 1} = 155$.
- **Negativ kvot:** skriv parentes runt $k$. Summan av de sex första elementen i
  $1, -2, 4, \ldots$ är $\dfrac{(-2)^6 - 1}{-2 - 1} = \dfrac{63}{-3} = -21$.
- **Är $k = 1$** gäller inte formeln. Då är alla termer lika, och summan är $n \cdot a_1$.

**Regelbundet sparande**

- **Behållningen är en geometrisk summa.** $k$ är förändringsfaktorn och $n$ är antalet
  insättningar. $a_1$ är vad den **sista** insättningen har vuxit till.
- **Insättning i slutet av året:** den sista insättningen har inte vuxit alls. Med 2 000 kr
  om året och räntan 3 % är behållningen direkt efter den tionde insättningen

$$
s_{10} = \frac{2\,000(1{,}03^{10} - 1)}{1{,}03 - 1} \approx 22\,928\ \text{kr}
$$

- **Insättning i början av året:** i slutet av år 10 har varje insättning vuxit ett år
  till. Då är $a_1 = 2\,000 \cdot 1{,}03 = 2\,060$, och behållningen är cirka 23 616 kr.
- **Hur många insättningar behövs?** Sätt summan lika med målbeloppet, lös ut potensen och
  logaritmera båda led. Avrunda uppåt till ett heltal.

**Lån**

- **Varför formeln stämmer:** lånebeloppet är lika med summan av alla betalningarnas
  nuvärden, och den summan är geometrisk.
- **Beräkna annuiteten:** ett lån på 60 000 kr med räntan 5 % betalas tillbaka med fyra
  betalningar, en i slutet av varje år. Annuiteten är

$$
A = \frac{60\,000 \cdot 1{,}05^4 \cdot (1{,}05 - 1)}{1{,}05^4 - 1} = 16\,920{,}709\ldots \approx 16\,921\ \text{kr}
$$

- **Total kostnad och total ränta:** totalt betalas $n \cdot A$, här
  $4 \cdot 16\,920{,}709\ldots \approx 67\,683$ kr. Den totala räntan är $n \cdot A - G$,
  här cirka 7 683 kr.
- **Dela upp en betalning:** räntan är räntesatsen gånger skulden före betalningen. Den
  första räntan är $0{,}05 \cdot 60\,000 = 3\,000$ kr. Resten av annuiteten, cirka
  13 921 kr, är amortering.
- **Samma lån med rak amortering:** amorteringen är $\dfrac{60\,000}{4} = 15\,000$ kr varje
  år. Räntorna blir 3 000 kr, 2 250 kr, 1 500 kr och 750 kr, alltså 7 500 kr totalt. Det är
  lite mindre än med annuitetslånet, men de första betalningarna är större.
- **Betalning varje månad:** $k$ är förändringsfaktorn för månadsräntan och $n$ är antalet
  månader. Månadsräntan är årsräntan dividerad med 12. Årsräntan 3,6 % ger månadsräntan
  0,3 % och $k = 1{,}003$. På fem år görs $5 \cdot 12 = 60$ betalningar.

## Figurer värda att minnas

Kvoten avgör om elementen växer eller avtar. I figuren har de blå punkterna kvoten 1,5 och
de röda kvoten 0,5:

::: figur
<svg viewBox="8 8 270 230" width="395" height="336" font-family="Poppins, system-ui, sans-serif" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Två geometriska talföljder ritade som punkter i ett koordinatsystem med ordningsnumret n på den vågräta axeln. De blå punkterna, med kvoten 1,5, börjar på 1 och växer allt snabbare. De röda punkterna, med kvoten 0,5, börjar på 8 och halveras varje steg."><line x1="28" y1="170" x2="244" y2="170" stroke="#d5cfc2" stroke-width="0.9" /><line x1="28" y1="126" x2="244" y2="126" stroke="#d5cfc2" stroke-width="0.9" /><line x1="28" y1="82" x2="244" y2="82" stroke="#d5cfc2" stroke-width="0.9" /><line x1="28" y1="38" x2="244" y2="38" stroke="#d5cfc2" stroke-width="0.9" /><line x1="28" y1="214" x2="261" y2="214" stroke="#1f2530" stroke-width="1.5" /><polygon points="261,209.5 270,214 261,218.5" fill="#1f2530"/><line x1="28" y1="214" x2="28" y2="21" stroke="#1f2530" stroke-width="1.5" /><polygon points="23.5,21 28,12 32.5,21" fill="#1f2530"/><line x1="64" y1="210" x2="64" y2="218" stroke="#1f2530" stroke-width="1.3" /><text x="64" y="233" font-size="13" text-anchor="middle" fill="#1f2530">1</text><line x1="100" y1="210" x2="100" y2="218" stroke="#1f2530" stroke-width="1.3" /><text x="100" y="233" font-size="13" text-anchor="middle" fill="#1f2530">2</text><line x1="136" y1="210" x2="136" y2="218" stroke="#1f2530" stroke-width="1.3" /><text x="136" y="233" font-size="13" text-anchor="middle" fill="#1f2530">3</text><line x1="172" y1="210" x2="172" y2="218" stroke="#1f2530" stroke-width="1.3" /><text x="172" y="233" font-size="13" text-anchor="middle" fill="#1f2530">4</text><line x1="208" y1="210" x2="208" y2="218" stroke="#1f2530" stroke-width="1.3" /><text x="208" y="233" font-size="13" text-anchor="middle" fill="#1f2530">5</text><line x1="244" y1="210" x2="244" y2="218" stroke="#1f2530" stroke-width="1.3" /><text x="244" y="233" font-size="13" text-anchor="middle" fill="#1f2530">6</text><line x1="24" y1="170" x2="32" y2="170" stroke="#1f2530" stroke-width="1.3" /><text x="20" y="174.5" font-size="13" text-anchor="end" fill="#1f2530">2</text><line x1="24" y1="126" x2="32" y2="126" stroke="#1f2530" stroke-width="1.3" /><text x="20" y="130.5" font-size="13" text-anchor="end" fill="#1f2530">4</text><line x1="24" y1="82" x2="32" y2="82" stroke="#1f2530" stroke-width="1.3" /><text x="20" y="86.5" font-size="13" text-anchor="end" fill="#1f2530">6</text><line x1="24" y1="38" x2="32" y2="38" stroke="#1f2530" stroke-width="1.3" /><text x="20" y="42.5" font-size="13" text-anchor="end" fill="#1f2530">8</text><text x="270" y="205" font-size="14" text-anchor="end" fill="#1f2530"><tspan font-style="italic">n</tspan></text><text x="37" y="21" font-size="14" fill="#1f2530"><tspan font-style="italic">a</tspan><tspan font-size="11" dy="3" font-style="italic">n</tspan></text><circle cx="64" cy="192" r="4.2" fill="#2b5ca8"/><circle cx="100" cy="181" r="4.2" fill="#2b5ca8"/><circle cx="136" cy="164.5" r="4.2" fill="#2b5ca8"/><circle cx="172" cy="139.8" r="4.2" fill="#2b5ca8"/><circle cx="208" cy="102.6" r="4.2" fill="#2b5ca8"/><circle cx="244" cy="46.9" r="4.2" fill="#2b5ca8"/><rect x="60.2" y="34.2" width="7.6" height="7.6" fill="#b5452e"/><rect x="96.2" y="122.2" width="7.6" height="7.6" fill="#b5452e"/><rect x="132.2" y="166.2" width="7.6" height="7.6" fill="#b5452e"/><rect x="168.2" y="188.2" width="7.6" height="7.6" fill="#b5452e"/><rect x="204.2" y="199.2" width="7.6" height="7.6" fill="#b5452e"/><rect x="240.2" y="204.7" width="7.6" height="7.6" fill="#b5452e"/><text x="75" y="56" font-size="13" fill="#b5452e"><tspan font-style="italic">k</tspan> = 0,5 (avtagande)</text><text x="194" y="108" font-size="13" text-anchor="end" fill="#2b5ca8"><tspan font-style="italic">k</tspan> = 1,5 (växande)</text></svg>
:::

Är kvoten negativ växlar elementen tecken. I figuren är $a_1 = 1$ och $k = -2$:

::: figur
<svg viewBox="2 10 248 166" width="362" height="243" font-family="Poppins, system-ui, sans-serif" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Den geometriska talföljden 1, −2, 4, −8, 16 ritad som punkter i ett koordinatsystem. Punkterna ligger omväxlande ovanför och under den vågräta axeln, och de kommer allt längre från den."><line x1="30" y1="42" x2="228" y2="42" stroke="#d5cfc2" stroke-width="0.9" /><line x1="26" y1="42" x2="34" y2="42" stroke="#1f2530" stroke-width="1.3" /><text x="22" y="46.5" font-size="13" text-anchor="end" fill="#1f2530">16</text><line x1="30" y1="82" x2="228" y2="82" stroke="#d5cfc2" stroke-width="0.9" /><line x1="26" y1="82" x2="34" y2="82" stroke="#1f2530" stroke-width="1.3" /><text x="22" y="86.5" font-size="13" text-anchor="end" fill="#1f2530">8</text><line x1="30" y1="162" x2="228" y2="162" stroke="#d5cfc2" stroke-width="0.9" /><line x1="26" y1="162" x2="34" y2="162" stroke="#1f2530" stroke-width="1.3" /><text x="22" y="166.5" font-size="13" text-anchor="end" fill="#1f2530">−8</text><line x1="30" y1="122" x2="237" y2="122" stroke="#1f2530" stroke-width="1.5" /><polygon points="237,117.5 246,122 237,126.5" fill="#1f2530"/><line x1="30" y1="174" x2="30" y2="23" stroke="#1f2530" stroke-width="1.5" /><polygon points="25.5,23 30,14 34.5,23" fill="#1f2530"/><polyline points="66,117 102,132 138,102 174,162 210,42" fill="none" stroke="#2b5ca8" stroke-width="1.2" stroke-dasharray="4 4"/><line x1="66" y1="118" x2="66" y2="126" stroke="#1f2530" stroke-width="1.3" /><text x="66" y="141" font-size="13" text-anchor="middle" fill="#1f2530">1</text><circle cx="66" cy="117" r="4.2" fill="#2b5ca8"/><line x1="102" y1="118" x2="102" y2="126" stroke="#1f2530" stroke-width="1.3" /><text x="102" y="114" font-size="13" text-anchor="middle" fill="#1f2530">2</text><circle cx="102" cy="132" r="4.2" fill="#2b5ca8"/><line x1="138" y1="118" x2="138" y2="126" stroke="#1f2530" stroke-width="1.3" /><text x="138" y="141" font-size="13" text-anchor="middle" fill="#1f2530">3</text><circle cx="138" cy="102" r="4.2" fill="#2b5ca8"/><line x1="174" y1="118" x2="174" y2="126" stroke="#1f2530" stroke-width="1.3" /><text x="174" y="114" font-size="13" text-anchor="middle" fill="#1f2530">4</text><circle cx="174" cy="162" r="4.2" fill="#2b5ca8"/><line x1="210" y1="118" x2="210" y2="126" stroke="#1f2530" stroke-width="1.3" /><text x="210" y="141" font-size="13" text-anchor="middle" fill="#1f2530">5</text><circle cx="210" cy="42" r="4.2" fill="#2b5ca8"/><text x="246" y="113" font-size="14" text-anchor="end" fill="#1f2530"><tspan font-style="italic">n</tspan></text><text x="39" y="23" font-size="14" fill="#1f2530"><tspan font-style="italic">a</tspan><tspan font-size="11" dy="3" font-style="italic">n</tspan></text></svg>
:::

Slutvärdet fås genom multiplikation framåt i tiden och nuvärdet genom division bakåt i
tiden. I figuren är räntan 4 %:

::: figur
<svg viewBox="12 18 268 148" width="364" height="201" font-family="Poppins, system-ui, sans-serif" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Tidslinje från i dag till om fem år med räntan 4 procent. 10 000 kronor i dag multipliceras med 1,04 upphöjt till 5 och blir 12 167 kronor om fem år. Åt andra hållet divideras 12 167 kronor med 1,04 upphöjt till 5 och blir 10 000 kronor i dag."><line x1="36" y1="92" x2="262" y2="92" stroke="#1f2530" stroke-width="1.5"/><polygon points="271,92 262,96.5 262,87.5" fill="#1f2530"/><line x1="50" y1="88" x2="50" y2="96" stroke="#1f2530" stroke-width="1.5"/><text x="50" y="112" font-size="13" text-anchor="middle" fill="#1f2530">i dag</text><line x1="88" y1="88" x2="88" y2="96" stroke="#1f2530" stroke-width="1.5"/><text x="88" y="112" font-size="13" text-anchor="middle" fill="#1f2530">1</text><line x1="126" y1="88" x2="126" y2="96" stroke="#1f2530" stroke-width="1.5"/><text x="126" y="112" font-size="13" text-anchor="middle" fill="#1f2530">2</text><line x1="164" y1="88" x2="164" y2="96" stroke="#1f2530" stroke-width="1.5"/><text x="164" y="112" font-size="13" text-anchor="middle" fill="#1f2530">3</text><line x1="202" y1="88" x2="202" y2="96" stroke="#1f2530" stroke-width="1.5"/><text x="202" y="112" font-size="13" text-anchor="middle" fill="#1f2530">4</text><line x1="240" y1="88" x2="240" y2="96" stroke="#1f2530" stroke-width="1.5"/><text x="240" y="112" font-size="13" text-anchor="middle" fill="#1f2530">5</text><text x="271" y="112" font-size="13" text-anchor="end" fill="#1f2530">år</text><text x="50" y="80" font-size="13" text-anchor="middle" fill="#1f2530" font-weight="600">10 000 kr</text><text x="240" y="80" font-size="13" text-anchor="middle" fill="#1f2530" font-weight="600">12 167 kr</text><path d="M 60 62 C 90 36 192 36 223 57" fill="none" stroke="#2b5ca8" stroke-width="1.8"/><polygon points="230,62 220,60.7 225.1,53.2" fill="#2b5ca8"/><text x="145" y="34" font-size="13" text-anchor="middle" fill="#2b5ca8">multiplicera med 1,04<tspan dy="-5" font-size="11.9">5</tspan></text><path d="M 230 122 C 200 148 98 148 67 127" fill="none" stroke="#c8324a" stroke-width="1.8"/><polygon points="60,122 70,123.3 64.9,130.8" fill="#c8324a"/><text x="145" y="159" font-size="13" text-anchor="middle" fill="#c8324a">dividera med 1,04<tspan dy="-5" font-size="11.9">5</tspan></text></svg>
:::

Figuren visar hur varje utbetalning räknas om till i dag för sig och hur nuvärdena adderas:

::: figur
<svg viewBox="9 8 285 182" width="387" height="247" font-family="Poppins, system-ui, sans-serif" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Tidslinje med tre utbetalningar på 10 000 kronor, om 1, 2 och 3 år. En pil från varje utbetalning går tillbaka till i dag. Beloppen divideras med 1,04, 1,04 upphöjt till 2 och 1,04 upphöjt till 3 och blir 9 615, 9 246 och 8 890 kronor. Summan är 27 751 kronor."><text x="124" y="22" font-size="13" text-anchor="middle" fill="#1f2530">10 000</text><text x="192" y="22" font-size="13" text-anchor="middle" fill="#1f2530">10 000</text><text x="260" y="22" font-size="13" text-anchor="middle" fill="#1f2530">10 000</text><line x1="18" y1="48" x2="282" y2="48" stroke="#1f2530" stroke-width="1.5"/><polygon points="291,48 282,52.5 282,43.5" fill="#1f2530"/><line x1="36" y1="44" x2="36" y2="52" stroke="#1f2530" stroke-width="1.5"/><text x="36" y="38" font-size="13" text-anchor="middle" fill="#1f2530" font-weight="600">i dag</text><line x1="124" y1="44" x2="124" y2="52" stroke="#1f2530" stroke-width="1.5"/><text x="124" y="38" font-size="13" text-anchor="middle" fill="#1f2530">om 1 år</text><line x1="192" y1="44" x2="192" y2="52" stroke="#1f2530" stroke-width="1.5"/><text x="192" y="38" font-size="13" text-anchor="middle" fill="#1f2530">om 2 år</text><line x1="260" y1="44" x2="260" y2="52" stroke="#1f2530" stroke-width="1.5"/><text x="260" y="38" font-size="13" text-anchor="middle" fill="#1f2530">om 3 år</text><line x1="124" y1="55" x2="124" y2="84" stroke="#2b5ca8" stroke-width="1.6"/><line x1="124.8" y1="84" x2="71" y2="84" stroke="#2b5ca8" stroke-width="1.6"/><polygon points="62,84 71,79.5 71,88.5" fill="#2b5ca8"/><text x="56" y="88.5" font-size="13" text-anchor="end" fill="#1f2530">9 615</text><text x="98" y="77" font-size="13" text-anchor="middle" fill="#2b5ca8">/ 1,04</text><line x1="192" y1="55" x2="192" y2="118" stroke="#2b5ca8" stroke-width="1.6"/><line x1="192.8" y1="118" x2="71" y2="118" stroke="#2b5ca8" stroke-width="1.6"/><polygon points="62,118 71,113.5 71,122.5" fill="#2b5ca8"/><text x="56" y="122.5" font-size="13" text-anchor="end" fill="#1f2530">9 246</text><text x="98" y="111" font-size="13" text-anchor="middle" fill="#2b5ca8">/ 1,04<tspan dy="-5" font-size="11.9">2</tspan></text><line x1="260" y1="55" x2="260" y2="152" stroke="#2b5ca8" stroke-width="1.6"/><line x1="260.8" y1="152" x2="71" y2="152" stroke="#2b5ca8" stroke-width="1.6"/><polygon points="62,152 71,147.5 71,156.5" fill="#2b5ca8"/><text x="56" y="156.5" font-size="13" text-anchor="end" fill="#1f2530">8 890</text><text x="98" y="145" font-size="13" text-anchor="middle" fill="#2b5ca8">/ 1,04<tspan dy="-5" font-size="11.9">3</tspan></text><line x1="12" y1="166" x2="58" y2="166" stroke="#1f2530" stroke-width="1.2"/><text x="56" y="183" font-size="13" text-anchor="end" fill="#1f2530" font-weight="600">27 751</text></svg>
:::

Vid regelbundet sparande växer den första insättningen längst. I figuren görs insättningarna
i slutet av varje år, så den sista har inte vuxit alls:

::: figur
<svg viewBox="8 3 284 219" width="400" height="308" font-family="Poppins, system-ui, sans-serif" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Tidslinje över tio år. Insättningarna 1, 2, 3, 9 och 10 görs i slutet av år 1, 2, 3, 9 och 10. En pil från varje insättning till år 10 visar hur länge den växer. Insättning 1 blir 5 000 gånger 1,028 upphöjt till 9, insättning 2 blir 5 000 gånger 1,028 upphöjt till 8, och den sista insättningen, 5 000 kronor, hinner inte växa alls."><line x1="265" y1="14" x2="265" y2="182" stroke="#1f2530" stroke-width="1" stroke-dasharray="3 3" opacity="0.55"/><circle cx="44.5" cy="30" r="3.6" fill="#1f2530"/><line x1="44.5" y1="30" x2="256" y2="30" stroke="#2b5ca8" stroke-width="1.8"/><polygon points="264,30 255,34.5 255,25.5" fill="#2b5ca8"/><text x="44.5" y="21" font-size="13" fill="#1f2530">Insättning 1: 5 000 · 1,028<tspan dy="-5" font-size="11.9">9</tspan></text><circle cx="69" cy="62" r="3.6" fill="#1f2530"/><line x1="69" y1="62" x2="256" y2="62" stroke="#2b5ca8" stroke-width="1.8"/><polygon points="264,62 255,66.5 255,57.5" fill="#2b5ca8"/><text x="69" y="53" font-size="13" fill="#1f2530">Insättning 2: 5 000 · 1,028<tspan dy="-5" font-size="11.9">8</tspan></text><circle cx="93.5" cy="94" r="3.6" fill="#1f2530"/><line x1="93.5" y1="94" x2="256" y2="94" stroke="#2b5ca8" stroke-width="1.8"/><polygon points="264,94 255,98.5 255,89.5" fill="#2b5ca8"/><text x="93.5" y="85" font-size="13" fill="#1f2530">Insättning 3: 5 000 · 1,028<tspan dy="-5" font-size="11.9">7</tspan></text><circle cx="167" cy="108" r="1.4" fill="#1f2530"/><circle cx="167" cy="114" r="1.4" fill="#1f2530"/><circle cx="167" cy="120" r="1.4" fill="#1f2530"/><circle cx="240.5" cy="138" r="3.6" fill="#1f2530"/><line x1="240.5" y1="138" x2="256" y2="138" stroke="#2b5ca8" stroke-width="1.8"/><polygon points="264,138 255,142.5 255,133.5" fill="#2b5ca8"/><text x="231.5" y="142.5" font-size="13" text-anchor="end" fill="#1f2530">Insättning 9: 5 000 · 1,028</text><circle cx="265" cy="162" r="3.6" fill="#1f2530"/><text x="256" y="166.5" font-size="13" text-anchor="end" fill="#1f2530">Insättning 10: 5 000</text><line x1="12" y1="184" x2="280" y2="184" stroke="#1f2530" stroke-width="1.5"/><polygon points="289,184 280,188.5 280,179.5" fill="#1f2530"/><line x1="20" y1="180" x2="20" y2="188" stroke="#1f2530" stroke-width="1.3"/><text x="20" y="203" font-size="13" text-anchor="middle" fill="#1f2530">0</text><line x1="44.5" y1="180" x2="44.5" y2="188" stroke="#1f2530" stroke-width="1.3"/><text x="44.5" y="203" font-size="13" text-anchor="middle" fill="#1f2530">1</text><line x1="69" y1="180" x2="69" y2="188" stroke="#1f2530" stroke-width="1.3"/><text x="69" y="203" font-size="13" text-anchor="middle" fill="#1f2530">2</text><line x1="93.5" y1="180" x2="93.5" y2="188" stroke="#1f2530" stroke-width="1.3"/><text x="93.5" y="203" font-size="13" text-anchor="middle" fill="#1f2530">3</text><line x1="118" y1="180" x2="118" y2="188" stroke="#1f2530" stroke-width="1.3"/><text x="118" y="203" font-size="13" text-anchor="middle" fill="#1f2530">4</text><line x1="142.5" y1="180" x2="142.5" y2="188" stroke="#1f2530" stroke-width="1.3"/><text x="142.5" y="203" font-size="13" text-anchor="middle" fill="#1f2530">5</text><line x1="167" y1="180" x2="167" y2="188" stroke="#1f2530" stroke-width="1.3"/><text x="167" y="203" font-size="13" text-anchor="middle" fill="#1f2530">6</text><line x1="191.5" y1="180" x2="191.5" y2="188" stroke="#1f2530" stroke-width="1.3"/><text x="191.5" y="203" font-size="13" text-anchor="middle" fill="#1f2530">7</text><line x1="216" y1="180" x2="216" y2="188" stroke="#1f2530" stroke-width="1.3"/><text x="216" y="203" font-size="13" text-anchor="middle" fill="#1f2530">8</text><line x1="240.5" y1="180" x2="240.5" y2="188" stroke="#1f2530" stroke-width="1.3"/><text x="240.5" y="203" font-size="13" text-anchor="middle" fill="#1f2530">9</text><line x1="265" y1="180" x2="265" y2="188" stroke="#1f2530" stroke-width="1.3"/><text x="265" y="203" font-size="13" text-anchor="middle" fill="#1f2530">10</text><text x="289" y="218" font-size="13" text-anchor="end" fill="#1f2530">år</text></svg>
:::

I diagrammet för rak amortering är den blå delen lika stor varje år. Med annuitetslån är
hela stapeln lika hög varje år:

::: figur
<svg class="dia-bred" viewBox="2 8 440 210" width="597" height="285" font-family="Poppins, system-ui, sans-serif" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Två stapeldiagram över de fem årliga betalningarna på ett lån på 100 000 kronor med 5 procents ränta. Med rak amortering är amorteringen 20 000 kronor varje år och räntan sjunker från 5 000 till 1 000 kronor, så betalningen minskar från 25 000 till 21 000 kronor. Med annuitetslån är betalningen 23 097 kronor varje år, men räntedelen krymper och amorteringsdelen växer."><line x1="60" y1="138" x2="200" y2="138" stroke="#d5cfc2" stroke-width="0.9"/><line x1="56" y1="138" x2="64" y2="138" stroke="#1f2530" stroke-width="1.3"/><text x="52" y="142.5" font-size="13" text-anchor="end" fill="#1f2530">5 000</text><line x1="60" y1="114" x2="200" y2="114" stroke="#d5cfc2" stroke-width="0.9"/><line x1="56" y1="114" x2="64" y2="114" stroke="#1f2530" stroke-width="1.3"/><text x="52" y="118.5" font-size="13" text-anchor="end" fill="#1f2530">10 000</text><line x1="60" y1="90" x2="200" y2="90" stroke="#d5cfc2" stroke-width="0.9"/><line x1="56" y1="90" x2="64" y2="90" stroke="#1f2530" stroke-width="1.3"/><text x="52" y="94.5" font-size="13" text-anchor="end" fill="#1f2530">15 000</text><line x1="60" y1="66" x2="200" y2="66" stroke="#d5cfc2" stroke-width="0.9"/><line x1="56" y1="66" x2="64" y2="66" stroke="#1f2530" stroke-width="1.3"/><text x="52" y="70.5" font-size="13" text-anchor="end" fill="#1f2530">20 000</text><line x1="60" y1="42" x2="200" y2="42" stroke="#d5cfc2" stroke-width="0.9"/><line x1="56" y1="42" x2="64" y2="42" stroke="#1f2530" stroke-width="1.3"/><text x="52" y="46.5" font-size="13" text-anchor="end" fill="#1f2530">25 000</text><rect x="72" y="66" width="16" height="96" fill="#2b5ca8"/><rect x="72" y="42" width="16" height="24" fill="#c8324a"/><text x="80" y="180" font-size="13" text-anchor="middle" fill="#1f2530">1</text><rect x="98" y="66" width="16" height="96" fill="#2b5ca8"/><rect x="98" y="46.8" width="16" height="19.2" fill="#c8324a"/><text x="106" y="180" font-size="13" text-anchor="middle" fill="#1f2530">2</text><rect x="124" y="66" width="16" height="96" fill="#2b5ca8"/><rect x="124" y="51.6" width="16" height="14.4" fill="#c8324a"/><text x="132" y="180" font-size="13" text-anchor="middle" fill="#1f2530">3</text><rect x="150" y="66" width="16" height="96" fill="#2b5ca8"/><rect x="150" y="56.4" width="16" height="9.6" fill="#c8324a"/><text x="158" y="180" font-size="13" text-anchor="middle" fill="#1f2530">4</text><rect x="176" y="66" width="16" height="96" fill="#2b5ca8"/><rect x="176" y="61.2" width="16" height="4.8" fill="#c8324a"/><text x="184" y="180" font-size="13" text-anchor="middle" fill="#1f2530">5</text><line x1="60" y1="162" x2="204" y2="162" stroke="#1f2530" stroke-width="1.5"/><line x1="60" y1="162" x2="60" y2="23" stroke="#1f2530" stroke-width="1.5"/><polygon points="60,14 64.5,23 55.5,23" fill="#1f2530"/><text x="52" y="23" font-size="13" text-anchor="end" fill="#1f2530">kr</text><text x="136" y="26" font-size="14" text-anchor="middle" fill="#1f2530" font-weight="600">Rak amortering</text><text x="206" y="180" font-size="13" text-anchor="end" fill="#1f2530">år</text><line x1="280" y1="138" x2="420" y2="138" stroke="#d5cfc2" stroke-width="0.9"/><line x1="276" y1="138" x2="284" y2="138" stroke="#1f2530" stroke-width="1.3"/><text x="272" y="142.5" font-size="13" text-anchor="end" fill="#1f2530">5 000</text><line x1="280" y1="114" x2="420" y2="114" stroke="#d5cfc2" stroke-width="0.9"/><line x1="276" y1="114" x2="284" y2="114" stroke="#1f2530" stroke-width="1.3"/><text x="272" y="118.5" font-size="13" text-anchor="end" fill="#1f2530">10 000</text><line x1="280" y1="90" x2="420" y2="90" stroke="#d5cfc2" stroke-width="0.9"/><line x1="276" y1="90" x2="284" y2="90" stroke="#1f2530" stroke-width="1.3"/><text x="272" y="94.5" font-size="13" text-anchor="end" fill="#1f2530">15 000</text><line x1="280" y1="66" x2="420" y2="66" stroke="#d5cfc2" stroke-width="0.9"/><line x1="276" y1="66" x2="284" y2="66" stroke="#1f2530" stroke-width="1.3"/><text x="272" y="70.5" font-size="13" text-anchor="end" fill="#1f2530">20 000</text><line x1="280" y1="42" x2="420" y2="42" stroke="#d5cfc2" stroke-width="0.9"/><line x1="276" y1="42" x2="284" y2="42" stroke="#1f2530" stroke-width="1.3"/><text x="272" y="46.5" font-size="13" text-anchor="end" fill="#1f2530">25 000</text><rect x="292" y="75.1" width="16" height="86.9" fill="#2b5ca8"/><rect x="292" y="51.1" width="16" height="24" fill="#c8324a"/><text x="300" y="180" font-size="13" text-anchor="middle" fill="#1f2530">1</text><rect x="318" y="70.8" width="16" height="91.2" fill="#2b5ca8"/><rect x="318" y="51.1" width="16" height="19.7" fill="#c8324a"/><text x="326" y="180" font-size="13" text-anchor="middle" fill="#1f2530">2</text><rect x="344" y="66.2" width="16" height="95.8" fill="#2b5ca8"/><rect x="344" y="51.1" width="16" height="15.1" fill="#c8324a"/><text x="352" y="180" font-size="13" text-anchor="middle" fill="#1f2530">3</text><rect x="370" y="61.4" width="16" height="100.6" fill="#2b5ca8"/><rect x="370" y="51.1" width="16" height="10.3" fill="#c8324a"/><text x="378" y="180" font-size="13" text-anchor="middle" fill="#1f2530">4</text><rect x="396" y="56.4" width="16" height="105.6" fill="#2b5ca8"/><rect x="396" y="51.1" width="16" height="5.3" fill="#c8324a"/><text x="404" y="180" font-size="13" text-anchor="middle" fill="#1f2530">5</text><line x1="280" y1="162" x2="424" y2="162" stroke="#1f2530" stroke-width="1.5"/><line x1="280" y1="162" x2="280" y2="23" stroke="#1f2530" stroke-width="1.5"/><polygon points="280,14 284.5,23 275.5,23" fill="#1f2530"/><text x="272" y="23" font-size="13" text-anchor="end" fill="#1f2530">kr</text><text x="356" y="26" font-size="14" text-anchor="middle" fill="#1f2530" font-weight="600">Annuitetslån</text><text x="426" y="180" font-size="13" text-anchor="end" fill="#1f2530">år</text><rect x="130" y="195" width="12" height="12" fill="#2b5ca8"/><text x="148" y="206" font-size="13" fill="#1f2530">Amortering</text><rect x="246" y="195" width="12" height="12" fill="#c8324a"/><text x="264" y="206" font-size="13" fill="#1f2530">Ränta</text></svg><svg class="dia-smal" viewBox="2 8 282 392" width="374" height="520" font-family="Poppins, system-ui, sans-serif" xmlns="http://www.w3.org/2000/svg" style="display:none" role="img" aria-label="Två stapeldiagram över de fem årliga betalningarna på ett lån på 100 000 kronor med 5 procents ränta. Med rak amortering är amorteringen 20 000 kronor varje år och räntan sjunker från 5 000 till 1 000 kronor, så betalningen minskar från 25 000 till 21 000 kronor. Med annuitetslån är betalningen 23 097 kronor varje år, men räntedelen krymper och amorteringsdelen växer."><line x1="60" y1="138" x2="270" y2="138" stroke="#d5cfc2" stroke-width="0.9"/><line x1="56" y1="138" x2="64" y2="138" stroke="#1f2530" stroke-width="1.3"/><text x="52" y="142.5" font-size="13" text-anchor="end" fill="#1f2530">5 000</text><line x1="60" y1="114" x2="270" y2="114" stroke="#d5cfc2" stroke-width="0.9"/><line x1="56" y1="114" x2="64" y2="114" stroke="#1f2530" stroke-width="1.3"/><text x="52" y="118.5" font-size="13" text-anchor="end" fill="#1f2530">10 000</text><line x1="60" y1="90" x2="270" y2="90" stroke="#d5cfc2" stroke-width="0.9"/><line x1="56" y1="90" x2="64" y2="90" stroke="#1f2530" stroke-width="1.3"/><text x="52" y="94.5" font-size="13" text-anchor="end" fill="#1f2530">15 000</text><line x1="60" y1="66" x2="270" y2="66" stroke="#d5cfc2" stroke-width="0.9"/><line x1="56" y1="66" x2="64" y2="66" stroke="#1f2530" stroke-width="1.3"/><text x="52" y="70.5" font-size="13" text-anchor="end" fill="#1f2530">20 000</text><line x1="60" y1="42" x2="270" y2="42" stroke="#d5cfc2" stroke-width="0.9"/><line x1="56" y1="42" x2="64" y2="42" stroke="#1f2530" stroke-width="1.3"/><text x="52" y="46.5" font-size="13" text-anchor="end" fill="#1f2530">25 000</text><rect x="72" y="66" width="26" height="96" fill="#2b5ca8"/><rect x="72" y="42" width="26" height="24" fill="#c8324a"/><text x="85" y="180" font-size="13" text-anchor="middle" fill="#1f2530">1</text><rect x="112" y="66" width="26" height="96" fill="#2b5ca8"/><rect x="112" y="46.8" width="26" height="19.2" fill="#c8324a"/><text x="125" y="180" font-size="13" text-anchor="middle" fill="#1f2530">2</text><rect x="152" y="66" width="26" height="96" fill="#2b5ca8"/><rect x="152" y="51.6" width="26" height="14.4" fill="#c8324a"/><text x="165" y="180" font-size="13" text-anchor="middle" fill="#1f2530">3</text><rect x="192" y="66" width="26" height="96" fill="#2b5ca8"/><rect x="192" y="56.4" width="26" height="9.6" fill="#c8324a"/><text x="205" y="180" font-size="13" text-anchor="middle" fill="#1f2530">4</text><rect x="232" y="66" width="26" height="96" fill="#2b5ca8"/><rect x="232" y="61.2" width="26" height="4.8" fill="#c8324a"/><text x="245" y="180" font-size="13" text-anchor="middle" fill="#1f2530">5</text><line x1="60" y1="162" x2="274" y2="162" stroke="#1f2530" stroke-width="1.5"/><line x1="60" y1="162" x2="60" y2="23" stroke="#1f2530" stroke-width="1.5"/><polygon points="60,14 64.5,23 55.5,23" fill="#1f2530"/><text x="52" y="23" font-size="13" text-anchor="end" fill="#1f2530">kr</text><text x="171" y="26" font-size="14" text-anchor="middle" fill="#1f2530" font-weight="600">Rak amortering</text><text x="276" y="180" font-size="13" text-anchor="end" fill="#1f2530">år</text><line x1="60" y1="318" x2="270" y2="318" stroke="#d5cfc2" stroke-width="0.9"/><line x1="56" y1="318" x2="64" y2="318" stroke="#1f2530" stroke-width="1.3"/><text x="52" y="322.5" font-size="13" text-anchor="end" fill="#1f2530">5 000</text><line x1="60" y1="294" x2="270" y2="294" stroke="#d5cfc2" stroke-width="0.9"/><line x1="56" y1="294" x2="64" y2="294" stroke="#1f2530" stroke-width="1.3"/><text x="52" y="298.5" font-size="13" text-anchor="end" fill="#1f2530">10 000</text><line x1="60" y1="270" x2="270" y2="270" stroke="#d5cfc2" stroke-width="0.9"/><line x1="56" y1="270" x2="64" y2="270" stroke="#1f2530" stroke-width="1.3"/><text x="52" y="274.5" font-size="13" text-anchor="end" fill="#1f2530">15 000</text><line x1="60" y1="246" x2="270" y2="246" stroke="#d5cfc2" stroke-width="0.9"/><line x1="56" y1="246" x2="64" y2="246" stroke="#1f2530" stroke-width="1.3"/><text x="52" y="250.5" font-size="13" text-anchor="end" fill="#1f2530">20 000</text><line x1="60" y1="222" x2="270" y2="222" stroke="#d5cfc2" stroke-width="0.9"/><line x1="56" y1="222" x2="64" y2="222" stroke="#1f2530" stroke-width="1.3"/><text x="52" y="226.5" font-size="13" text-anchor="end" fill="#1f2530">25 000</text><rect x="72" y="255.1" width="26" height="86.9" fill="#2b5ca8"/><rect x="72" y="231.1" width="26" height="24" fill="#c8324a"/><text x="85" y="360" font-size="13" text-anchor="middle" fill="#1f2530">1</text><rect x="112" y="250.8" width="26" height="91.2" fill="#2b5ca8"/><rect x="112" y="231.1" width="26" height="19.7" fill="#c8324a"/><text x="125" y="360" font-size="13" text-anchor="middle" fill="#1f2530">2</text><rect x="152" y="246.2" width="26" height="95.8" fill="#2b5ca8"/><rect x="152" y="231.1" width="26" height="15.1" fill="#c8324a"/><text x="165" y="360" font-size="13" text-anchor="middle" fill="#1f2530">3</text><rect x="192" y="241.4" width="26" height="100.6" fill="#2b5ca8"/><rect x="192" y="231.1" width="26" height="10.3" fill="#c8324a"/><text x="205" y="360" font-size="13" text-anchor="middle" fill="#1f2530">4</text><rect x="232" y="236.4" width="26" height="105.6" fill="#2b5ca8"/><rect x="232" y="231.1" width="26" height="5.3" fill="#c8324a"/><text x="245" y="360" font-size="13" text-anchor="middle" fill="#1f2530">5</text><line x1="60" y1="342" x2="274" y2="342" stroke="#1f2530" stroke-width="1.5"/><line x1="60" y1="342" x2="60" y2="203" stroke="#1f2530" stroke-width="1.5"/><polygon points="60,194 64.5,203 55.5,203" fill="#1f2530"/><text x="52" y="203" font-size="13" text-anchor="end" fill="#1f2530">kr</text><text x="171" y="206" font-size="14" text-anchor="middle" fill="#1f2530" font-weight="600">Annuitetslån</text><text x="276" y="360" font-size="13" text-anchor="end" fill="#1f2530">år</text><rect x="60" y="377" width="12" height="12" fill="#2b5ca8"/><text x="78" y="388" font-size="13" fill="#1f2530">Amortering</text><rect x="176" y="377" width="12" height="12" fill="#c8324a"/><text x="194" y="388" font-size="13" fill="#1f2530">Ränta</text></svg>
:::

## Inför provet

- Kan du bestämma ett element ur en sluten och ur en rekursiv formel?
- Kan du avgöra om en talföljd är aritmetisk, geometrisk eller ingetdera?
- Kan du ta fram en formel för ett mönster, och avgöra om ett visst tal ingår i
  talföljden?
- Kan du bestämma kvoten ur två element som inte står bredvid varandra, och förklara när
  det finns två möjliga kvoter?
- Kan du förklara hur kvoten avgör om elementen växer, avtar eller växlar tecken?
- Kan du förklara skillnaden mellan år 8 och efter 8 år?
- Kan du bestämma när en geometrisk talföljd passerar ett visst värde?
- Kan du beräkna slutvärdet och nuvärdet av ett belopp, och förklara hur nuvärdet beror på
  räntan och tiden?
- Kan du jämföra två erbjudanden där pengarna betalas ut vid olika tidpunkter?
- Kan du bestämma $a_1$, $k$ och $n$ i en geometrisk summa och beräkna summan?
- Kan du beräkna en geometrisk summa när kvoten är mindre än 1 och när den är negativ, och
  förklara vad som gäller när kvoten är 1?
- Kan du räkna ut behållningen vid regelbundet sparande, både när insättningarna görs i
  början och när de görs i slutet av året?
- Kan du bestämma hur många insättningar som behövs för att nå ett visst belopp?
- Kan du beräkna annuiteten på ett lån, med betalningar varje år eller varje månad?
- Kan du beräkna den totala räntan för ett lån, och dela upp en betalning i ränta och
  amortering?
- Kan du förklara skillnaden mellan rak amortering och annuitetslån?
