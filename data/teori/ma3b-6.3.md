---
id: ma3b-6.3
title: Nuvärde
course: Matematik fortsättning nivå 1b
chapter: Geometrisk summa
chapterNumber: 6
section: '6.3'
---

# Nuvärde

Skulle du hellre vilja ha 10 000 kr i dag eller 10 000 kr om fem år? De
flesta väljer pengarna i dag, och det finns ett matematiskt skäl till det.
Pengar man har i dag kan sättas in på ett konto och växa med ränta. Om fem
år har de blivit mer än 10 000 kr. Ett belopp som betalas ut i framtiden är
därför värt **mindre** än samma belopp i dag. I det här avsnittet räknar vi
ut hur mycket mindre.

## Slutvärde

Sätter vi in ett belopp på ett konto med räntan 4 % multipliceras det med
förändringsfaktorn 1,04 varje år. Efter $n$ år har det multiplicerats med
$1{,}04^n$. Beloppet efter $n$ år kallas **slutvärdet**.

::: formel "Slutvärde"
$$
{B = N \cdot \text{förändringsfaktor}^{\,n}}
$$

- $B$ = belopp efter $n$ år (slutvärde)
- $N$ = belopp i dag
- $n$ = antal år
:::

10 000 kr med räntan 4 % växer på fem år till
$10\,000 \cdot 1{,}04^5 \approx 12\,167$ kr. Beloppen år för år bildar en
geometrisk talföljd med kvoten 1,04.

## Nuvärde

Nu vänder vi på frågan. Ett belopp $B$ betalas ut om $n$ år. Hur stort
belopp skulle vi behöva sätta in i dag för att det ska ha växt till $B$ när
det betalas ut? Det beloppet kallas **nuvärdet** av $B$. Vi får det genom
att **dividera** med förändringsfaktorn i stället för att multiplicera.

::: formel "Nuvärde"
$$
{N = \frac{B}{\text{förändringsfaktor}^{\,n}}}
$$

- $N$ = nuvärde
- $B$ = belopp som betalas ut om $n$ år
- $n$ = antal år

::: härledning "Härledning — Nuvärdet ur slutvärdet"
Nuvärdet $N$ är det belopp som efter $n$ år har vuxit till $B$:

$$
{N \cdot \text{förändringsfaktor}^{\,n} = B}
$$

Vi dividerar båda led med $\text{förändringsfaktor}^{\,n}$ och får

$$
{N = \frac{B}{\text{förändringsfaktor}^{\,n}}}
$$
:::
:::

Vid räntan 4 % är 12 167 kr om fem år alltså värt
$\dfrac{12\,167}{1{,}04^5} \approx 10\,000$ kr i dag. Figuren visar att vi
multiplicerar när vi räknar framåt i tiden och dividerar när vi räknar bakåt.

::: figur
<svg viewBox="12 18 268 148" width="364" height="201" font-family="Poppins, system-ui, sans-serif" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Tidslinje från i dag till om fem år med räntan 4 procent. 10 000 kronor i dag multipliceras med 1,04 upphöjt till 5 och blir 12 167 kronor om fem år. Åt andra hållet divideras 12 167 kronor med 1,04 upphöjt till 5 och blir 10 000 kronor i dag."><line x1="36" y1="92" x2="262" y2="92" stroke="#1f2530" stroke-width="1.5"/><polygon points="271,92 262,96.5 262,87.5" fill="#1f2530"/><line x1="50" y1="88" x2="50" y2="96" stroke="#1f2530" stroke-width="1.5"/><text x="50" y="112" font-size="13" text-anchor="middle" fill="#1f2530">i dag</text><line x1="88" y1="88" x2="88" y2="96" stroke="#1f2530" stroke-width="1.5"/><text x="88" y="112" font-size="13" text-anchor="middle" fill="#1f2530">1</text><line x1="126" y1="88" x2="126" y2="96" stroke="#1f2530" stroke-width="1.5"/><text x="126" y="112" font-size="13" text-anchor="middle" fill="#1f2530">2</text><line x1="164" y1="88" x2="164" y2="96" stroke="#1f2530" stroke-width="1.5"/><text x="164" y="112" font-size="13" text-anchor="middle" fill="#1f2530">3</text><line x1="202" y1="88" x2="202" y2="96" stroke="#1f2530" stroke-width="1.5"/><text x="202" y="112" font-size="13" text-anchor="middle" fill="#1f2530">4</text><line x1="240" y1="88" x2="240" y2="96" stroke="#1f2530" stroke-width="1.5"/><text x="240" y="112" font-size="13" text-anchor="middle" fill="#1f2530">5</text><text x="271" y="112" font-size="13" text-anchor="end" fill="#1f2530">år</text><text x="50" y="80" font-size="13" text-anchor="middle" fill="#1f2530" font-weight="600">10 000 kr</text><text x="240" y="80" font-size="13" text-anchor="middle" fill="#1f2530" font-weight="600">12 167 kr</text><path d="M 60 62 C 90 36 192 36 223 57" fill="none" stroke="#2b5ca8" stroke-width="1.8"/><polygon points="230,62 220,60.7 225.1,53.2" fill="#2b5ca8"/><text x="145" y="34" font-size="13" text-anchor="middle" fill="#2b5ca8">multiplicera med 1,04<tspan dy="-5" font-size="11.9">5</tspan></text><path d="M 230 122 C 200 148 98 148 67 127" fill="none" stroke="#c8324a" stroke-width="1.8"/><polygon points="60,122 70,123.3 64.9,130.8" fill="#c8324a"/><text x="145" y="159" font-size="13" text-anchor="middle" fill="#c8324a">dividera med 1,04<tspan dy="-5" font-size="11.9">5</tspan></text></svg>

Räntan är 4 %. Slutvärdet står till höger och nuvärdet till vänster.
:::

Räntan man räknar med kallas ofta **kalkylränta**. Ett framtida belopp är
mindre värt i dag ju högre räntan är och ju längre bort utbetalningen ligger.

::: exempel "Exempel 1 — Arvet (Grund)"
hjälpmedel: räknare
**Max ska få ett arv på 200 000 kr om 6 år. Vad är arvet värt i dag om vi räknar med räntan 3 %? Svara i hela kronor.**

::: handskrift
typ: nuvardearv
:::

::: textlosning
Vi söker nuvärdet av 200 000 kr som betalas ut om 6 år. Förändringsfaktorn
för räntan 3 % är 1,03.

$$
{N = \frac{B}{\text{förändringsfaktor}^{\,n}} = \frac{200\,000}{1{,}03^6}}
$$

$$
N = 167\,496{,}851\ldots \approx 167\,497
$$

Rimlighet: arvet är värt mindre i dag än när det betalas ut. Kontroll framåt i
tiden: $167\,497 \cdot 1{,}03^6 \approx 200\,000$ kr.

**Svar:** Cirka 167 497 kr
:::
:::

## Jämföra erbjudanden

Belopp som betalas ut vid olika tidpunkter går inte att jämföra direkt.
Räknar vi om dem till nuvärden står de på samma tidpunkt, i dag, och då kan
vi se vilket som är värt mest.

::: exempel "Exempel 2 — Nu eller senare? (Grund)"
hjälpmedel: räknare
**Du har vunnit en tävling och får välja mellan 100 000 kr nu och 120 000 kr om 4 år. Vilket alternativ är mest värt om räntan är<br>a)&nbsp;4 %&emsp;&emsp;b)&nbsp;6 %**

::: handskrift
typ: nuellersenare
:::

::: textlosning
Vi räknar ut nuvärdet av 120 000 kr som betalas ut om 4 år och jämför med
100 000 kr i dag.

**a)** Förändringsfaktorn är 1,04.

$$
N = \frac{120\,000}{1{,}04^4} = 102\,576{,}502\ldots \approx 102\,577
$$

Nuvärdet är större än 100 000 kr.

**Svar:** 120 000 kr om 4 år är mest värt.

**b)** Förändringsfaktorn är 1,06.

$$
N = \frac{120\,000}{1{,}06^4} = 95\,051{,}239\ldots \approx 95\,051
$$

Nu är nuvärdet mindre än 100 000 kr.

**Svar:** 100 000 kr nu är mest värt.

Vilket alternativ som är bäst beror alltså på räntan. Med hög ränta växer
pengarna snabbt på kontot, och då lönar det sig att få dem tidigt.
:::
:::

## Flera framtida utbetalningar

Betalas ett belopp ut vid flera tillfällen räknar vi ut nuvärdet av varje
utbetalning för sig och adderar nuvärdena. Varje utbetalning divideras med
förändringsfaktorn upphöjd till antalet år tills just den betalas ut. Figuren
visar hur det går till för tre utbetalningar på 10 000 kr när räntan är 4 %.

::: figur
<svg viewBox="9 8 285 182" width="387" height="247" font-family="Poppins, system-ui, sans-serif" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Tidslinje med tre utbetalningar på 10 000 kronor, om 1, 2 och 3 år. En pil från varje utbetalning går tillbaka till i dag. Beloppen divideras med 1,04, 1,04 upphöjt till 2 och 1,04 upphöjt till 3 och blir 9 615, 9 246 och 8 890 kronor. Summan är 27 751 kronor."><text x="124" y="22" font-size="13" text-anchor="middle" fill="#1f2530">10 000</text><text x="192" y="22" font-size="13" text-anchor="middle" fill="#1f2530">10 000</text><text x="260" y="22" font-size="13" text-anchor="middle" fill="#1f2530">10 000</text><line x1="18" y1="48" x2="282" y2="48" stroke="#1f2530" stroke-width="1.5"/><polygon points="291,48 282,52.5 282,43.5" fill="#1f2530"/><line x1="36" y1="44" x2="36" y2="52" stroke="#1f2530" stroke-width="1.5"/><text x="36" y="38" font-size="13" text-anchor="middle" fill="#1f2530" font-weight="600">i dag</text><line x1="124" y1="44" x2="124" y2="52" stroke="#1f2530" stroke-width="1.5"/><text x="124" y="38" font-size="13" text-anchor="middle" fill="#1f2530">om 1 år</text><line x1="192" y1="44" x2="192" y2="52" stroke="#1f2530" stroke-width="1.5"/><text x="192" y="38" font-size="13" text-anchor="middle" fill="#1f2530">om 2 år</text><line x1="260" y1="44" x2="260" y2="52" stroke="#1f2530" stroke-width="1.5"/><text x="260" y="38" font-size="13" text-anchor="middle" fill="#1f2530">om 3 år</text><line x1="124" y1="55" x2="124" y2="84" stroke="#2b5ca8" stroke-width="1.6"/><line x1="124.8" y1="84" x2="71" y2="84" stroke="#2b5ca8" stroke-width="1.6"/><polygon points="62,84 71,79.5 71,88.5" fill="#2b5ca8"/><text x="56" y="88.5" font-size="13" text-anchor="end" fill="#1f2530">9 615</text><text x="98" y="77" font-size="13" text-anchor="middle" fill="#2b5ca8">/ 1,04</text><line x1="192" y1="55" x2="192" y2="118" stroke="#2b5ca8" stroke-width="1.6"/><line x1="192.8" y1="118" x2="71" y2="118" stroke="#2b5ca8" stroke-width="1.6"/><polygon points="62,118 71,113.5 71,122.5" fill="#2b5ca8"/><text x="56" y="122.5" font-size="13" text-anchor="end" fill="#1f2530">9 246</text><text x="98" y="111" font-size="13" text-anchor="middle" fill="#2b5ca8">/ 1,04<tspan dy="-5" font-size="11.9">2</tspan></text><line x1="260" y1="55" x2="260" y2="152" stroke="#2b5ca8" stroke-width="1.6"/><line x1="260.8" y1="152" x2="71" y2="152" stroke="#2b5ca8" stroke-width="1.6"/><polygon points="62,152 71,147.5 71,156.5" fill="#2b5ca8"/><text x="56" y="156.5" font-size="13" text-anchor="end" fill="#1f2530">8 890</text><text x="98" y="145" font-size="13" text-anchor="middle" fill="#2b5ca8">/ 1,04<tspan dy="-5" font-size="11.9">3</tspan></text><line x1="12" y1="166" x2="58" y2="166" stroke="#1f2530" stroke-width="1.2"/><text x="56" y="183" font-size="13" text-anchor="end" fill="#1f2530" font-weight="600">27 751</text></svg>

De tre utbetalningarna är tillsammans värda cirka 27 751 kr i dag.
:::

::: exempel "Exempel 3 — Vinsten som betalas ut i delar (Mellan)"
hjälpmedel: räknare
**En vinst betalas ut som 50 000 kr om 1 år, 50 000 kr om 2 år och 50 000 kr om 3 år. Vad är vinsten värd i dag om vi räknar med räntan 5 %? Svara i hela kronor.**

::: handskrift
typ: nuvardeflera
:::

::: textlosning
Vi räknar ut nuvärdet av varje utbetalning. Förändringsfaktorn är 1,05.

$$
\begin{aligned}
\frac{50\,000}{1{,}05} &= 47\,619{,}047\ldots \\[12pt]
\frac{50\,000}{1{,}05^2} &= 45\,351{,}473\ldots \\[12pt]
\frac{50\,000}{1{,}05^3} &= 43\,191{,}879\ldots
\end{aligned}
$$

Vinstens nuvärde är summan av de tre nuvärdena.

$$
\begin{aligned}
N &= 47\,619{,}047\ldots + 45\,351{,}473\ldots \\
&\quad + 43\,191{,}879\ldots \\
&= 136\,162{,}401\ldots \approx 136\,162
\end{aligned}
$$

Rimlighet: utbetalningarna är tillsammans 150 000 kr, och eftersom alla
ligger i framtiden är vinsten värd mindre än så i dag.

**Svar:** Cirka 136 162 kr
:::
:::

Nuvärdena $\dfrac{50\,000}{1{,}05}$, $\dfrac{50\,000}{1{,}05^2}$ och
$\dfrac{50\,000}{1{,}05^3}$ bildar en geometrisk talföljd, där varje
element är det föregående dividerat med 1,05. Kvoten är alltså
$\dfrac{1}{1{,}05}$. Med många utbetalningar blir det mödosamt att
räkna ut varje nuvärde för sig. I nästa avsnitt tar vi fram en formel för
summan av en geometrisk talföljd, och med den går det att räkna ut nuvärdet
av till exempel 20 års utbetalningar i en enda beräkning.

::: sammanfattning "Sammanfattning"

::: sampunkt "Pengar i dag är värda mer"
- Pengar i dag kan sättas in och **växa med ränta**.
- Ett framtida belopp är därför värt **mindre** än samma belopp i dag.
:::

::: sampunkt "Slutvärde och nuvärde"
- Framåt i tiden, **slutvärde**: $B = N \cdot \text{förändringsfaktor}^{\,n}$
- Bakåt i tiden, **nuvärde**: $N = \dfrac{B}{\text{förändringsfaktor}^{\,n}}$
- 200 000 kr om 6 år vid 3 %: $\dfrac{200\,000}{1{,}03^6} \approx 167\,497$ kr.
:::

::: sampunkt "Jämföra erbjudanden"
- Räkna om alla belopp till **nuvärden** och jämför dem.
- Svaret beror på räntan: hög ränta gör tidiga pengar mer värda.
:::

::: sampunkt "Flera utbetalningar"
- Räkna ut **varje** utbetalnings nuvärde och addera.
- Nuvärdena bildar en geometrisk talföljd med kvoten $\dfrac{1}{\text{förändringsfaktor}}$.
:::
:::
