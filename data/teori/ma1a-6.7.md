---
id: ma1a-6.7
title: Linjär eller exponentiell modell?
course: Matematik nivå 1a
chapter: Funktioner och modeller
chapterNumber: 6
section: '6.7'
---

# Linjär eller exponentiell modell?

En **modell** är en formel som beskriver något i verkligheten, till exempel hur
antalet elbilar ökar. Med en modell kan man göra en **prognos**, alltså räkna ut
hur det kan bli i framtiden. Då gäller det att välja rätt sorts modell.

## Två sorters förändring

::: formel "Linjär eller exponentiell?"
- **Linjär modell**, $y = kx + m$: $y$ ändras med **lika mycket** i varje steg, till exempel med 20 kr varje år.
- **Exponentiell modell**, $y = C \cdot a^x$: $y$ ändras med **samma procent** i varje steg, till exempel med 15 % varje år.
:::

I figuren börjar båda modellerna i 100. Modell A ökar med 20 i varje steg. Modell
B ökar med 15 % i varje steg.

::: figur
<svg viewBox="-40 -246 262 274" width="367" height="384" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="Två grafer som båda börjar i 100 på y-axeln. Den orange grafen A är en rät linje som når 300 när x är 10. Den blå grafen B böjer uppåt. Den ligger först lite under A, går förbi A när x är ungefär 5 och når ungefär 400 när x är 10."><line x1="18" y1="0" x2="18" y2="-208" stroke="rgba(31,37,48,0.18)" stroke-width="1"/><line x1="36" y1="0" x2="36" y2="-208" stroke="rgba(31,37,48,0.18)" stroke-width="1"/><line x1="54" y1="0" x2="54" y2="-208" stroke="rgba(31,37,48,0.18)" stroke-width="1"/><line x1="72" y1="0" x2="72" y2="-208" stroke="rgba(31,37,48,0.18)" stroke-width="1"/><line x1="90" y1="0" x2="90" y2="-208" stroke="rgba(31,37,48,0.18)" stroke-width="1"/><line x1="108" y1="0" x2="108" y2="-208" stroke="rgba(31,37,48,0.18)" stroke-width="1"/><line x1="126" y1="0" x2="126" y2="-208" stroke="rgba(31,37,48,0.18)" stroke-width="1"/><line x1="144" y1="0" x2="144" y2="-208" stroke="rgba(31,37,48,0.18)" stroke-width="1"/><line x1="162" y1="0" x2="162" y2="-208" stroke="rgba(31,37,48,0.18)" stroke-width="1"/><line x1="180" y1="0" x2="180" y2="-208" stroke="rgba(31,37,48,0.18)" stroke-width="1"/><line x1="0" y1="-26" x2="180" y2="-26" stroke="rgba(31,37,48,0.18)" stroke-width="1"/><line x1="0" y1="-52" x2="180" y2="-52" stroke="rgba(31,37,48,0.18)" stroke-width="1"/><line x1="0" y1="-78" x2="180" y2="-78" stroke="rgba(31,37,48,0.18)" stroke-width="1"/><line x1="0" y1="-104" x2="180" y2="-104" stroke="rgba(31,37,48,0.18)" stroke-width="1"/><line x1="0" y1="-130" x2="180" y2="-130" stroke="rgba(31,37,48,0.18)" stroke-width="1"/><line x1="0" y1="-156" x2="180" y2="-156" stroke="rgba(31,37,48,0.18)" stroke-width="1"/><line x1="0" y1="-182" x2="180" y2="-182" stroke="rgba(31,37,48,0.18)" stroke-width="1"/><line x1="0" y1="-208" x2="180" y2="-208" stroke="rgba(31,37,48,0.18)" stroke-width="1"/><line x1="0" y1="0" x2="204" y2="0" stroke="#1f2933" stroke-width="1.6"/><polygon points="212,0 202,-4.5 202,4.5" fill="#1f2933"/><line x1="0" y1="0" x2="0" y2="-232" stroke="#1f2933" stroke-width="1.6"/><polygon points="0,-240 -4.5,-230 4.5,-230" fill="#1f2933"/><text x="36" y="20" font-size="17" text-anchor="middle" fill="#1f2933">2</text><text x="72" y="20" font-size="17" text-anchor="middle" fill="#1f2933">4</text><text x="108" y="20" font-size="17" text-anchor="middle" fill="#1f2933">6</text><text x="144" y="20" font-size="17" text-anchor="middle" fill="#1f2933">8</text><text x="180" y="20" font-size="17" text-anchor="middle" fill="#1f2933">10</text><text x="-7" y="-46" font-size="17" text-anchor="end" fill="#1f2933">100</text><text x="-7" y="-98" font-size="17" text-anchor="end" fill="#1f2933">200</text><text x="-7" y="-150" font-size="17" text-anchor="end" fill="#1f2933">300</text><text x="-7" y="-202" font-size="17" text-anchor="end" fill="#1f2933">400</text><text x="-7" y="20" font-size="17" text-anchor="end" fill="#1f2933">0</text><text x="212" y="-10" font-size="17" text-anchor="end" fill="#1f2933" font-style="italic">x</text><text x="10" y="-228" font-size="17" fill="#1f2933" font-style="italic">y</text><line x1="0" y1="-52" x2="180" y2="-156" stroke="#c2570c" stroke-width="2.6"/><path d="M0 -52L2.23 -52.91L4.46 -53.83L6.68 -54.77L8.91 -55.72L11.14 -56.7L13.37 -57.69L15.59 -58.69L17.82 -59.72L20.05 -60.76L22.28 -61.82L24.5 -62.9L26.73 -63.99L28.96 -65.11L31.19 -66.25L33.41 -67.4L35.64 -68.58L37.87 -69.77L40.1 -70.99L42.32 -72.23L44.55 -73.49L46.78 -74.77L49.01 -76.08L51.23 -77.4L53.46 -78.75L55.69 -80.13L57.92 -81.53L60.14 -82.95L62.37 -84.4L64.6 -85.87L66.83 -87.37L69.05 -88.89L71.28 -90.44L73.51 -92.02L75.74 -93.62L77.96 -95.26L80.19 -96.92L82.42 -98.61L84.65 -100.33L86.87 -102.08L89.1 -103.86L91.33 -105.67L93.56 -107.52L95.78 -109.39L98.01 -111.3L100.24 -113.24L102.47 -115.22L104.69 -117.23L106.92 -119.27L109.15 -121.36L111.38 -123.47L113.6 -125.63L115.83 -127.82L118.06 -130.05L120.29 -132.32L122.51 -134.63L124.74 -136.97L126.97 -139.36L129.2 -141.8L131.42 -144.27L133.65 -146.79L135.88 -149.35L138.11 -151.95L140.33 -154.6L142.56 -157.3L144.79 -160.04L147.02 -162.84L149.24 -165.68L151.47 -168.57L153.7 -171.51L155.92 -174.5L158.15 -177.55L160.38 -180.64L162.61 -183.79L164.84 -187L167.06 -190.26L169.29 -193.58L171.52 -196.96L173.75 -200.4L175.97 -203.89L178.2 -207.45" fill="none" stroke="#2563c9" stroke-width="2.6" stroke-linejoin="round"/><circle cx="0" cy="-52" r="3.6" fill="#1f2933"/><text x="142.2" y="-110.24" font-size="17" font-weight="600" fill="#c2570c" text-anchor="start">A</text><text x="136.8" y="-171.6" font-size="17" font-weight="600" fill="#2563c9" text-anchor="end">B</text></svg>

A är linjär: $y = 20x + 100$. B är exponentiell: $y = 100 \cdot 1{,}15^x$.
:::

I första steget ökar A mest: 20 mot 15. Men de 15 procenten i B räknas på ett
allt större värde, så grafen blir brantare och brantare. Ungefär när $x = 5$ går B
förbi A i figuren. En exponentiell ökning går alltid till slut förbi en linjär
ökning.

## Avgöra från en tabell

När $x$ ökar med 1 för varje kolumn i en tabell kan man se vilken modell som
passar.

::: formel "Vilken modell passar tabellen?"
1. **Räkna skillnaden:** varje *y*-värde minus värdet före. Blir den lika stor varje gång är modellen linjär. Skillnaden är $k$.
2. **Dela annars** varje *y*-värde med värdet före. Blir det samma tal varje gång är modellen exponentiell. Talet är förändringsfaktorn $a$.
3. **Skriv formeln.** Värdet när $x = 0$ är startvärdet, $m$ eller $C$.
:::

Ibland passar ingen av modellerna. Och mäter man i verkligheten stämmer det
sällan exakt. Då räcker det att talen blir ungefär lika.

::: exempel "Exempel 1 — Vilken modell passar? (Mellan)"
hjälpmedel: utan
**Är modellen linjär eller exponentiell? Skriv en formel för $y$.**

**a)**

| $x$ | $0$ | $1$ | $2$ | $3$ |
|---|---|---|---|---|
| $y$ | $500$ | $600$ | $700$ | $800$ |

**b)**

| $x$ | $0$ | $1$ | $2$ | $3$ |
|---|---|---|---|---|
| $y$ | $500$ | $600$ | $720$ | $864$ |

::: handskrift
typ: ma1a-linexp
:::

::: textlosning
**a)** Vi räknar skillnaden, varje värde minus värdet före:

$$
600 - 500 = 100 \qquad 700 - 600 = 100 \qquad 800 - 700 = 100
$$

Skillnaden är 100 varje gång, så modellen är linjär med $k = 100$. När $x = 0$ är $y = 500$, så $m = 500$.

**Svar:** Linjär, $y = 100x + 500$

**b)** Vi börjar med skillnaden:

$$
600 - 500 = 100 \qquad 720 - 600 = 120
$$

Den är inte lika stor varje gång. Då delar vi varje värde med värdet före:

$$
\dfrac{600}{500} = 1{,}2 \qquad \dfrac{720}{600} = 1{,}2 \qquad \dfrac{864}{720} = 1{,}2
$$

Det blir 1,2 varje gång, så modellen är exponentiell med $a = 1{,}2$. När $x = 0$ är $y = 500$, så $C = 500$.

**Svar:** Exponentiell, $y = 500 \cdot 1{,}2^x$
:::
:::

## Jämföra två modeller

Valet av modell påverkar prognosen, mest när man räknar långt fram i tiden. Vi
jämför två modeller genom att sätta in samma $x$ i båda formlerna.

::: exempel "Exempel 2 — Lika mycket eller samma procent? (Mellan)"
hjälpmedel: räknare
::: variant standard
**Hugo får två jobberbjudanden. Båda har lönen 30 000 kr i månaden från början. På jobb A höjs lönen med 1 000 kr varje år. På jobb B höjs den med 3 % varje år. Låt $y$ kr vara lönen efter $x$ år.<br>a) Skriv en formel för lönen på jobb A och en för lönen på jobb B.<br>b) Vilket jobb ger högst lön efter 3 år?<br>c) Vilket jobb ger högst lön efter 10 år?**

::: handskrift
typ: ma1a-modeller
variant: standard
:::

::: textlosning
**a)** Enligt A ökar $y$ med lika mycket varje år. Det är en linjär modell, $y = kx + m$, med $k = 1\,000$ och $m = 30\,000$.

Enligt B ökar $y$ med samma procent varje år. Det är en exponentiell modell, $y = C \cdot a^x$, med $C = 30\,000$ och förändringsfaktorn

$$
a = 100\ \% + 3\ \% = 103\ \% = 1{,}03
$$

**Svar:** A: $y = 1\,000x + 30\,000$&emsp;&emsp;B: $y = 30\,000 \cdot 1{,}03^x$

**b)** Vi sätter in $x = 3$ i båda formlerna:

$$
\text{A: } 1\,000 \cdot 3 + 30\,000 = 33\,000
$$

$$
\text{B: } 30\,000 \cdot 1{,}03^{3} \approx 32\,782
$$

**Svar:** Jobb A

**c)** Vi sätter in $x = 10$ i båda formlerna:

$$
\text{A: } 1\,000 \cdot 10 + 30\,000 = 40\,000
$$

$$
\text{B: } 30\,000 \cdot 1{,}03^{10} \approx 40\,317
$$

Procenten räknas på ett allt större värde. Därför ökar B mer och mer och har nu gått förbi A.

**Svar:** Jobb B
:::
:::

::: variant barn
**En fritidsgård har 80 besökare per kväll. Ledarna gör två prognoser för antalet. Enligt prognos A ökar det med 8 besökare varje år. Enligt prognos B ökar det med 8 % varje år. Låt $y$ vara antalet besökare per kväll efter $x$ år.<br>a) Skriv en formel för $y$ enligt prognos A och en enligt prognos B.<br>b) Vilken prognos ger det största värdet efter 3 år?<br>c) Vilken prognos ger det största värdet efter 10 år?**

::: handskrift
typ: ma1a-modeller
variant: barn
:::

::: textlosning
**a)** Enligt A ökar $y$ med lika mycket varje år. Det är en linjär modell, $y = kx + m$, med $k = 8$ och $m = 80$.

Enligt B ökar $y$ med samma procent varje år. Det är en exponentiell modell, $y = C \cdot a^x$, med $C = 80$ och förändringsfaktorn

$$
a = 100\ \% + 8\ \% = 108\ \% = 1{,}08
$$

**Svar:** A: $y = 8x + 80$&emsp;&emsp;B: $y = 80 \cdot 1{,}08^x$

**b)** Vi sätter in $x = 3$ i båda formlerna:

$$
\text{A: } 8 \cdot 3 + 80 = 104
$$

$$
\text{B: } 80 \cdot 1{,}08^{3} \approx 101
$$

**Svar:** Prognos A

**c)** Vi sätter in $x = 10$ i båda formlerna:

$$
\text{A: } 8 \cdot 10 + 80 = 160
$$

$$
\text{B: } 80 \cdot 1{,}08^{10} \approx 173
$$

Procenten räknas på ett allt större värde. Därför ökar B mer och mer och har nu gått förbi A.

**Svar:** Prognos B
:::
:::

::: variant bygg
**En byggfirma använder 400 ton återvunnet material per år. Firman gör två prognoser för mängden. Enligt prognos A ökar den med 22 ton varje år. Enligt prognos B ökar den med 5 % varje år. Låt $y$ ton vara mängden per år efter $x$ år.<br>a) Skriv en formel för $y$ enligt prognos A och en enligt prognos B.<br>b) Vilken prognos ger det största värdet efter 3 år?<br>c) Vilken prognos ger det största värdet efter 10 år?**

::: handskrift
typ: ma1a-modeller
variant: bygg
:::

::: textlosning
**a)** Enligt A ökar $y$ med lika mycket varje år. Det är en linjär modell, $y = kx + m$, med $k = 22$ och $m = 400$.

Enligt B ökar $y$ med samma procent varje år. Det är en exponentiell modell, $y = C \cdot a^x$, med $C = 400$ och förändringsfaktorn

$$
a = 100\ \% + 5\ \% = 105\ \% = 1{,}05
$$

**Svar:** A: $y = 22x + 400$&emsp;&emsp;B: $y = 400 \cdot 1{,}05^x$

**b)** Vi sätter in $x = 3$ i båda formlerna:

$$
\text{A: } 22 \cdot 3 + 400 = 466
$$

$$
\text{B: } 400 \cdot 1{,}05^{3} \approx 463
$$

**Svar:** Prognos A

**c)** Vi sätter in $x = 10$ i båda formlerna:

$$
\text{A: } 22 \cdot 10 + 400 = 620
$$

$$
\text{B: } 400 \cdot 1{,}05^{10} \approx 652
$$

Procenten räknas på ett allt större värde. Därför ökar B mer och mer och har nu gått förbi A.

**Svar:** Prognos B
:::
:::

::: variant el
**I en kommun finns 400 laddplatser för elbilar. Kommunen gör två prognoser för antalet. Enligt prognos A ökar det med 60 laddplatser varje år. Enligt prognos B ökar det med 12 % varje år. Låt $y$ vara antalet laddplatser efter $x$ år.<br>a) Skriv en formel för $y$ enligt prognos A och en enligt prognos B.<br>b) Vilken prognos ger det största värdet efter 3 år?<br>c) Vilken prognos ger det största värdet efter 10 år?**

::: handskrift
typ: ma1a-modeller
variant: el
:::

::: textlosning
**a)** Enligt A ökar $y$ med lika mycket varje år. Det är en linjär modell, $y = kx + m$, med $k = 60$ och $m = 400$.

Enligt B ökar $y$ med samma procent varje år. Det är en exponentiell modell, $y = C \cdot a^x$, med $C = 400$ och förändringsfaktorn

$$
a = 100\ \% + 12\ \% = 112\ \% = 1{,}12
$$

**Svar:** A: $y = 60x + 400$&emsp;&emsp;B: $y = 400 \cdot 1{,}12^x$

**b)** Vi sätter in $x = 3$ i båda formlerna:

$$
\text{A: } 60 \cdot 3 + 400 = 580
$$

$$
\text{B: } 400 \cdot 1{,}12^{3} \approx 562
$$

**Svar:** Prognos A

**c)** Vi sätter in $x = 10$ i båda formlerna:

$$
\text{A: } 60 \cdot 10 + 400 = 1\,000
$$

$$
\text{B: } 400 \cdot 1{,}12^{10} \approx 1\,242
$$

Procenten räknas på ett allt större värde. Därför ökar B mer och mer och har nu gått förbi A.

**Svar:** Prognos B
:::
:::

::: variant fordon
**En däckfirma förvarar hjul åt 900 kunder. Firman gör två prognoser för antalet. Enligt prognos A ökar det med 60 kunder varje år. Enligt prognos B ökar det med 6 % varje år. Låt $y$ vara antalet kunder efter $x$ år.<br>a) Skriv en formel för $y$ enligt prognos A och en enligt prognos B.<br>b) Vilken prognos ger det största värdet efter 3 år?<br>c) Vilken prognos ger det största värdet efter 10 år?**

::: handskrift
typ: ma1a-modeller
variant: fordon
:::

::: textlosning
**a)** Enligt A ökar $y$ med lika mycket varje år. Det är en linjär modell, $y = kx + m$, med $k = 60$ och $m = 900$.

Enligt B ökar $y$ med samma procent varje år. Det är en exponentiell modell, $y = C \cdot a^x$, med $C = 900$ och förändringsfaktorn

$$
a = 100\ \% + 6\ \% = 106\ \% = 1{,}06
$$

**Svar:** A: $y = 60x + 900$&emsp;&emsp;B: $y = 900 \cdot 1{,}06^x$

**b)** Vi sätter in $x = 3$ i båda formlerna:

$$
\text{A: } 60 \cdot 3 + 900 = 1\,080
$$

$$
\text{B: } 900 \cdot 1{,}06^{3} \approx 1\,072
$$

**Svar:** Prognos A

**c)** Vi sätter in $x = 10$ i båda formlerna:

$$
\text{A: } 60 \cdot 10 + 900 = 1\,500
$$

$$
\text{B: } 900 \cdot 1{,}06^{10} \approx 1\,612
$$

Procenten räknas på ett allt större värde. Därför ökar B mer och mer och har nu gått förbi A.

**Svar:** Prognos B
:::
:::

::: variant frisor
**En salong säljer hårprodukter för 200 000 kr per år. Ägaren gör två prognoser för försäljningen. Enligt prognos A ökar den med 14 000 kr varje år. Enligt prognos B ökar den med 6 % varje år. Låt $y$ kr vara försäljningen per år efter $x$ år.<br>a) Skriv en formel för $y$ enligt prognos A och en enligt prognos B.<br>b) Vilken prognos ger det största värdet efter 3 år?<br>c) Vilken prognos ger det största värdet efter 10 år?**

::: handskrift
typ: ma1a-modeller
variant: frisor
:::

::: textlosning
**a)** Enligt A ökar $y$ med lika mycket varje år. Det är en linjär modell, $y = kx + m$, med $k = 14\,000$ och $m = 200\,000$.

Enligt B ökar $y$ med samma procent varje år. Det är en exponentiell modell, $y = C \cdot a^x$, med $C = 200\,000$ och förändringsfaktorn

$$
a = 100\ \% + 6\ \% = 106\ \% = 1{,}06
$$

**Svar:** A: $y = 14\,000x + 200\,000$&emsp;&emsp;B: $y = 200\,000 \cdot 1{,}06^x$

**b)** Vi sätter in $x = 3$ i båda formlerna:

$$
\text{A: } 14\,000 \cdot 3 + 200\,000 = 242\,000
$$

$$
\text{B: } 200\,000 \cdot 1{,}06^{3} \approx 238\,203
$$

**Svar:** Prognos A

**c)** Vi sätter in $x = 10$ i båda formlerna:

$$
\text{A: } 14\,000 \cdot 10 + 200\,000 = 340\,000
$$

$$
\text{B: } 200\,000 \cdot 1{,}06^{10} \approx 358\,170
$$

Procenten räknas på ett allt större värde. Därför ökar B mer och mer och har nu gått förbi A.

**Svar:** Prognos B
:::
:::

::: variant handel
**En webbutik skickar 5 000 paket per år. Butiken gör två prognoser för antalet. Enligt prognos A ökar det med 600 paket varje år. Enligt prognos B ökar det med 10 % varje år. Låt $y$ vara antalet paket per år efter $x$ år.<br>a) Skriv en formel för $y$ enligt prognos A och en enligt prognos B.<br>b) Vilken prognos ger det största värdet efter 3 år?<br>c) Vilken prognos ger det största värdet efter 10 år?**

::: handskrift
typ: ma1a-modeller
variant: handel
:::

::: textlosning
**a)** Enligt A ökar $y$ med lika mycket varje år. Det är en linjär modell, $y = kx + m$, med $k = 600$ och $m = 5\,000$.

Enligt B ökar $y$ med samma procent varje år. Det är en exponentiell modell, $y = C \cdot a^x$, med $C = 5\,000$ och förändringsfaktorn

$$
a = 100\ \% + 10\ \% = 110\ \% = 1{,}1
$$

**Svar:** A: $y = 600x + 5\,000$&emsp;&emsp;B: $y = 5\,000 \cdot 1{,}1^x$

**b)** Vi sätter in $x = 3$ i båda formlerna:

$$
\text{A: } 600 \cdot 3 + 5\,000 = 6\,800
$$

$$
\text{B: } 5\,000 \cdot 1{,}1^{3} = 6\,655
$$

**Svar:** Prognos A

**c)** Vi sätter in $x = 10$ i båda formlerna:

$$
\text{A: } 600 \cdot 10 + 5\,000 = 11\,000
$$

$$
\text{B: } 5\,000 \cdot 1{,}1^{10} \approx 12\,969
$$

Procenten räknas på ett allt större värde. Därför ökar B mer och mer och har nu gått förbi A.

**Svar:** Prognos B
:::
:::

::: variant hotell
**Ett hotell har 8 000 gästnätter per år. Hotellet gör två prognoser för antalet. Enligt prognos A ökar det med 640 gästnätter varje år. Enligt prognos B ökar det med 7 % varje år. Låt $y$ vara antalet gästnätter per år efter $x$ år.<br>a) Skriv en formel för $y$ enligt prognos A och en enligt prognos B.<br>b) Vilken prognos ger det största värdet efter 3 år?<br>c) Vilken prognos ger det största värdet efter 10 år?**

::: handskrift
typ: ma1a-modeller
variant: hotell
:::

::: textlosning
**a)** Enligt A ökar $y$ med lika mycket varje år. Det är en linjär modell, $y = kx + m$, med $k = 640$ och $m = 8\,000$.

Enligt B ökar $y$ med samma procent varje år. Det är en exponentiell modell, $y = C \cdot a^x$, med $C = 8\,000$ och förändringsfaktorn

$$
a = 100\ \% + 7\ \% = 107\ \% = 1{,}07
$$

**Svar:** A: $y = 640x + 8\,000$&emsp;&emsp;B: $y = 8\,000 \cdot 1{,}07^x$

**b)** Vi sätter in $x = 3$ i båda formlerna:

$$
\text{A: } 640 \cdot 3 + 8\,000 = 9\,920
$$

$$
\text{B: } 8\,000 \cdot 1{,}07^{3} \approx 9\,800
$$

**Svar:** Prognos A

**c)** Vi sätter in $x = 10$ i båda formlerna:

$$
\text{A: } 640 \cdot 10 + 8\,000 = 14\,400
$$

$$
\text{B: } 8\,000 \cdot 1{,}07^{10} \approx 15\,737
$$

Procenten räknas på ett allt större värde. Därför ökar B mer och mer och har nu gått förbi A.

**Svar:** Prognos B
:::
:::

::: variant industri
**En fabrik tillverkar 3 000 elcyklar per år. Fabriken gör två prognoser för antalet. Enligt prognos A ökar det med 450 elcyklar varje år. Enligt prognos B ökar det med 12 % varje år. Låt $y$ vara antalet elcyklar per år efter $x$ år.<br>a) Skriv en formel för $y$ enligt prognos A och en enligt prognos B.<br>b) Vilken prognos ger det största värdet efter 3 år?<br>c) Vilken prognos ger det största värdet efter 10 år?**

::: handskrift
typ: ma1a-modeller
variant: industri
:::

::: textlosning
**a)** Enligt A ökar $y$ med lika mycket varje år. Det är en linjär modell, $y = kx + m$, med $k = 450$ och $m = 3\,000$.

Enligt B ökar $y$ med samma procent varje år. Det är en exponentiell modell, $y = C \cdot a^x$, med $C = 3\,000$ och förändringsfaktorn

$$
a = 100\ \% + 12\ \% = 112\ \% = 1{,}12
$$

**Svar:** A: $y = 450x + 3\,000$&emsp;&emsp;B: $y = 3\,000 \cdot 1{,}12^x$

**b)** Vi sätter in $x = 3$ i båda formlerna:

$$
\text{A: } 450 \cdot 3 + 3\,000 = 4\,350
$$

$$
\text{B: } 3\,000 \cdot 1{,}12^{3} \approx 4\,215
$$

**Svar:** Prognos A

**c)** Vi sätter in $x = 10$ i båda formlerna:

$$
\text{A: } 450 \cdot 10 + 3\,000 = 7\,500
$$

$$
\text{B: } 3\,000 \cdot 1{,}12^{10} \approx 9\,318
$$

Procenten räknas på ett allt större värde. Därför ökar B mer och mer och har nu gått förbi A.

**Svar:** Prognos B
:::
:::

::: variant natur
**I ett område finns 200 kronhjortar. Viltvårdarna gör två prognoser för antalet. Enligt prognos A ökar det med 25 hjortar varje år. Enligt prognos B ökar det med 10 % varje år. Låt $y$ vara antalet kronhjortar efter $x$ år.<br>a) Skriv en formel för $y$ enligt prognos A och en enligt prognos B.<br>b) Vilken prognos ger det största värdet efter 3 år?<br>c) Vilken prognos ger det största värdet efter 10 år?**

::: handskrift
typ: ma1a-modeller
variant: natur
:::

::: textlosning
**a)** Enligt A ökar $y$ med lika mycket varje år. Det är en linjär modell, $y = kx + m$, med $k = 25$ och $m = 200$.

Enligt B ökar $y$ med samma procent varje år. Det är en exponentiell modell, $y = C \cdot a^x$, med $C = 200$ och förändringsfaktorn

$$
a = 100\ \% + 10\ \% = 110\ \% = 1{,}1
$$

**Svar:** A: $y = 25x + 200$&emsp;&emsp;B: $y = 200 \cdot 1{,}1^x$

**b)** Vi sätter in $x = 3$ i båda formlerna:

$$
\text{A: } 25 \cdot 3 + 200 = 275
$$

$$
\text{B: } 200 \cdot 1{,}1^{3} \approx 266
$$

**Svar:** Prognos A

**c)** Vi sätter in $x = 10$ i båda formlerna:

$$
\text{A: } 25 \cdot 10 + 200 = 450
$$

$$
\text{B: } 200 \cdot 1{,}1^{10} \approx 519
$$

Procenten räknas på ett allt större värde. Därför ökar B mer och mer och har nu gått förbi A.

**Svar:** Prognos B
:::
:::

::: variant restaurang
**En restaurang säljer 1 500 luncher i månaden. Ägaren gör två prognoser för antalet. Enligt prognos A ökar det med 90 luncher varje år. Enligt prognos B ökar det med 5 % varje år. Låt $y$ vara antalet luncher i månaden efter $x$ år.<br>a) Skriv en formel för $y$ enligt prognos A och en enligt prognos B.<br>b) Vilken prognos ger det största värdet efter 3 år?<br>c) Vilken prognos ger det största värdet efter 10 år?**

::: handskrift
typ: ma1a-modeller
variant: restaurang
:::

::: textlosning
**a)** Enligt A ökar $y$ med lika mycket varje år. Det är en linjär modell, $y = kx + m$, med $k = 90$ och $m = 1\,500$.

Enligt B ökar $y$ med samma procent varje år. Det är en exponentiell modell, $y = C \cdot a^x$, med $C = 1\,500$ och förändringsfaktorn

$$
a = 100\ \% + 5\ \% = 105\ \% = 1{,}05
$$

**Svar:** A: $y = 90x + 1\,500$&emsp;&emsp;B: $y = 1\,500 \cdot 1{,}05^x$

**b)** Vi sätter in $x = 3$ i båda formlerna:

$$
\text{A: } 90 \cdot 3 + 1\,500 = 1\,770
$$

$$
\text{B: } 1\,500 \cdot 1{,}05^{3} \approx 1\,736
$$

**Svar:** Prognos A

**c)** Vi sätter in $x = 10$ i båda formlerna:

$$
\text{A: } 90 \cdot 10 + 1\,500 = 2\,400
$$

$$
\text{B: } 1\,500 \cdot 1{,}05^{10} \approx 2\,443
$$

Procenten räknas på ett allt större värde. Därför ökar B mer och mer och har nu gått förbi A.

**Svar:** Prognos B
:::
:::

::: variant vvs
**En VVS-firma servar 250 värmepumpar per år. Firman gör två prognoser för antalet. Enligt prognos A ökar det med 20 värmepumpar varje år. Enligt prognos B ökar det med 7 % varje år. Låt $y$ vara antalet värmepumpar per år efter $x$ år.<br>a) Skriv en formel för $y$ enligt prognos A och en enligt prognos B.<br>b) Vilken prognos ger det största värdet efter 3 år?<br>c) Vilken prognos ger det största värdet efter 10 år?**

::: handskrift
typ: ma1a-modeller
variant: vvs
:::

::: textlosning
**a)** Enligt A ökar $y$ med lika mycket varje år. Det är en linjär modell, $y = kx + m$, med $k = 20$ och $m = 250$.

Enligt B ökar $y$ med samma procent varje år. Det är en exponentiell modell, $y = C \cdot a^x$, med $C = 250$ och förändringsfaktorn

$$
a = 100\ \% + 7\ \% = 107\ \% = 1{,}07
$$

**Svar:** A: $y = 20x + 250$&emsp;&emsp;B: $y = 250 \cdot 1{,}07^x$

**b)** Vi sätter in $x = 3$ i båda formlerna:

$$
\text{A: } 20 \cdot 3 + 250 = 310
$$

$$
\text{B: } 250 \cdot 1{,}07^{3} \approx 306
$$

**Svar:** Prognos A

**c)** Vi sätter in $x = 10$ i båda formlerna:

$$
\text{A: } 20 \cdot 10 + 250 = 450
$$

$$
\text{B: } 250 \cdot 1{,}07^{10} \approx 492
$$

Procenten räknas på ett allt större värde. Därför ökar B mer och mer och har nu gått förbi A.

**Svar:** Prognos B
:::
:::

::: variant vard
**Ett team i hemsjukvården har 160 patienter. Regionen gör två prognoser för antalet. Enligt prognos A ökar det med 18 patienter varje år. Enligt prognos B ökar det med 9 % varje år. Låt $y$ vara antalet patienter efter $x$ år.<br>a) Skriv en formel för $y$ enligt prognos A och en enligt prognos B.<br>b) Vilken prognos ger det största värdet efter 3 år?<br>c) Vilken prognos ger det största värdet efter 10 år?**

::: handskrift
typ: ma1a-modeller
variant: vard
:::

::: textlosning
**a)** Enligt A ökar $y$ med lika mycket varje år. Det är en linjär modell, $y = kx + m$, med $k = 18$ och $m = 160$.

Enligt B ökar $y$ med samma procent varje år. Det är en exponentiell modell, $y = C \cdot a^x$, med $C = 160$ och förändringsfaktorn

$$
a = 100\ \% + 9\ \% = 109\ \% = 1{,}09
$$

**Svar:** A: $y = 18x + 160$&emsp;&emsp;B: $y = 160 \cdot 1{,}09^x$

**b)** Vi sätter in $x = 3$ i båda formlerna:

$$
\text{A: } 18 \cdot 3 + 160 = 214
$$

$$
\text{B: } 160 \cdot 1{,}09^{3} \approx 207
$$

**Svar:** Prognos A

**c)** Vi sätter in $x = 10$ i båda formlerna:

$$
\text{A: } 18 \cdot 10 + 160 = 340
$$

$$
\text{B: } 160 \cdot 1{,}09^{10} \approx 379
$$

Procenten räknas på ett allt större värde. Därför ökar B mer och mer och har nu gått förbi A.

**Svar:** Prognos B
:::
:::
:::

## Kan man lita på en modell?

En modell gäller bara så länge förändringen fortsätter på samma sätt. Ju längre
fram i tiden man räknar, desto osäkrare blir prognosen.

::: formel "Granska en prognos"
- **Linjär minskning:** $y$ blir till slut negativt. Det är omöjligt för till exempel en vikt eller ett antal.
- **Exponentiell ökning:** $y$ blir till slut orimligt stort. I verkligheten tar till exempel maten, platsen eller kunderna slut.
- **Exponentiell minskning:** $y$ blir mindre och mindre, men modellen når aldrig noll.
:::

Modeller används ofta i arbetet för en hållbar utveckling, till exempel för att
planera hur fort utsläppen ska minska.

::: exempel "Exempel 3 — Två sätt att minska utsläppen (Avancerad)"
hjälpmedel: räknare
**Ett företag släpper ut 800 ton koldioxid per år. Målet är att utsläppen ska vara högst 400 ton per år efter 10 år. Enligt förslag A minskar utsläppen med 35 ton varje år. Enligt förslag B minskar de med 7 % varje år.<br>a) Skriv en formel för utsläppen $y$ ton per år efter $x$ år enligt varje förslag.<br>b) Vilka av förslagen når målet?<br>c) Kan utsläppen bli noll enligt förslag B? Förklara.**

::: handskrift
typ: ma1a-utslapp
:::

::: textlosning
**a)** Förslag A minskar lika mycket varje år. Det är en linjär modell med startvärdet 800 och $k = -35$.

Förslag B minskar med samma procent varje år. Det är en exponentiell modell med $C = 800$ och förändringsfaktorn

$$
a = 100\ \% - 7\ \% = 93\ \% = 0{,}93
$$

**Svar:** A: $y = 800 - 35x$&emsp;&emsp;B: $y = 800 \cdot 0{,}93^x$

**b)** Vi sätter in $x = 10$ i båda formlerna:

$$
\text{A: } 800 - 35 \cdot 10 = 800 - 350 = 450
$$

$$
\text{B: } 800 \cdot 0{,}93^{10} \approx 387
$$

A ger 450 ton, och det är mer än 400 ton. B ger cirka 387 ton.

**Svar:** Bara förslag B

**c)** Varje år finns 93 % kvar av utsläppen året före. Och 93 % av något är aldrig noll.

**Svar:** Nej, det finns alltid 93 % kvar av utsläppen året före.
:::
:::

Enligt förslag A blir utsläppen däremot noll efter ungefär 23 år, eftersom
$\dfrac{800}{35} \approx 23$. Efter det ger formeln negativa utsläpp. Då gäller
modellen inte längre.

::: sammanfattning "Sammanfattning"
::: sampunkt "Linjär modell"
- $y = kx + m$
- Ändras med lika mycket i varje steg.
- Tabell: skillnaden är lika stor varje gång, och den är $k$.
:::

::: sampunkt "Exponentiell modell"
- $y = C \cdot a^x$
- Ändras med samma procent i varje steg.
- Tabell: dela med värdet före. Det blir samma tal varje gång, och det är $a$.
:::

::: sampunkt "Jämföra"
- Sätt in samma $x$ i båda formlerna.
- En exponentiell ökning går alltid till slut förbi en linjär ökning.
:::

::: sampunkt "Granska en prognos"
- Den blir osäkrare ju längre fram man räknar.
- Linjär minskning blir till slut negativ.
- Exponentiell minskning når aldrig noll.
:::
:::
