---
id: ma1a-6.6
title: Exponentialfunktioner
course: Matematik nivå 1a
chapter: Funktioner och modeller
chapterNumber: 6
section: '6.6'
---

# Exponentialfunktioner

En linjär funktion ändras med lika mycket i varje steg. Men priser, löner och
antalet följare på ett konto ändras ofta med lika många **procent** varje gång.
Då ser både formeln och grafen annorlunda ut.

## Samma procent varje gång

Ett konto har 1 000 följare, och antalet ökar med 10 % varje månad. I kapitel 4
såg du att vi då multiplicerar med **förändringsfaktorn**
$100\ \% + 10\ \% = 110\ \% = 1{,}1$. Det gör vi en gång för varje månad.

::: stegvis "kolumner"
| Månader | $0$ | $1$ | $2$ | $3$ |
|---|---|---|---|---|
| Följare | $1\,000$ | $1\,100$ | $1\,210$ | $1\,331$ |
:::

Ökningen är 100 den första månaden, 110 den andra och 121 den tredje. Den blir
större och större, eftersom de 10 procenten räknas på ett allt större antal.

Efter 3 månader har vi multiplicerat med 1,1 tre gånger. Det skriver vi som en
potens:

$$
1\,000 \cdot 1{,}1 \cdot 1{,}1 \cdot 1{,}1 = 1\,000 \cdot 1{,}1^3
$$

Exponenten 3 är antalet månader. Efter $x$ månader står det därför $x$ i
exponenten, och antalet följare $y$ är

$$
y = 1\,000 \cdot 1{,}1^x
$$

::: formel "Exponentialfunktion"
$$
y = C \cdot a^x
$$

- $C$ är **startvärdet**, alltså $y$ när $x = 0$.
- $a$ är **förändringsfaktorn** för varje steg, alltså varje gång $x$ ökar med 1.
- Är $a$ större än 1 ökar $y$. Är $a$ mellan 0 och 1 minskar $y$.
:::

Varför är $y = C$ när $x = 0$? Då har ingenting hunnit ändras. Det stämmer med
formeln, eftersom $a^0 = 1$ och $C \cdot 1 = C$.

## Så ser grafen ut

I figuren har båda funktionerna startvärdet 1 000, så båda graferna börjar i
1 000 på *y*-axeln.

::: figur
<svg viewBox="-52 -168 274 196" width="384" height="274" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="Två grafer som båda börjar i 1 000 på y-axeln. Den blå grafen, y = 1 000 · 1,1 upphöjt till x, blir brantare och når ungefär 2 360 när x är 9. Den orange grafen, y = 1 000 · 0,8 upphöjt till x, sjunker först snabbt och sedan allt långsammare, men når aldrig x-axeln."><line x1="18" y1="0" x2="18" y2="-130" stroke="rgba(31,37,48,0.18)" stroke-width="1"/><line x1="36" y1="0" x2="36" y2="-130" stroke="rgba(31,37,48,0.18)" stroke-width="1"/><line x1="54" y1="0" x2="54" y2="-130" stroke="rgba(31,37,48,0.18)" stroke-width="1"/><line x1="72" y1="0" x2="72" y2="-130" stroke="rgba(31,37,48,0.18)" stroke-width="1"/><line x1="90" y1="0" x2="90" y2="-130" stroke="rgba(31,37,48,0.18)" stroke-width="1"/><line x1="108" y1="0" x2="108" y2="-130" stroke="rgba(31,37,48,0.18)" stroke-width="1"/><line x1="126" y1="0" x2="126" y2="-130" stroke="rgba(31,37,48,0.18)" stroke-width="1"/><line x1="144" y1="0" x2="144" y2="-130" stroke="rgba(31,37,48,0.18)" stroke-width="1"/><line x1="162" y1="0" x2="162" y2="-130" stroke="rgba(31,37,48,0.18)" stroke-width="1"/><line x1="180" y1="0" x2="180" y2="-130" stroke="rgba(31,37,48,0.18)" stroke-width="1"/><line x1="0" y1="-26" x2="180" y2="-26" stroke="rgba(31,37,48,0.18)" stroke-width="1"/><line x1="0" y1="-52" x2="180" y2="-52" stroke="rgba(31,37,48,0.18)" stroke-width="1"/><line x1="0" y1="-78" x2="180" y2="-78" stroke="rgba(31,37,48,0.18)" stroke-width="1"/><line x1="0" y1="-104" x2="180" y2="-104" stroke="rgba(31,37,48,0.18)" stroke-width="1"/><line x1="0" y1="-130" x2="180" y2="-130" stroke="rgba(31,37,48,0.18)" stroke-width="1"/><line x1="0" y1="0" x2="204" y2="0" stroke="#1f2933" stroke-width="1.6"/><polygon points="212,0 202,-4.5 202,4.5" fill="#1f2933"/><line x1="0" y1="0" x2="0" y2="-154" stroke="#1f2933" stroke-width="1.6"/><polygon points="0,-162 -4.5,-152 4.5,-152" fill="#1f2933"/><text x="36" y="20" font-size="17" text-anchor="middle" fill="#1f2933">2</text><text x="72" y="20" font-size="17" text-anchor="middle" fill="#1f2933">4</text><text x="108" y="20" font-size="17" text-anchor="middle" fill="#1f2933">6</text><text x="144" y="20" font-size="17" text-anchor="middle" fill="#1f2933">8</text><text x="180" y="20" font-size="17" text-anchor="middle" fill="#1f2933">10</text><text x="-7" y="-20" font-size="17" text-anchor="end" fill="#1f2933">500</text><text x="-7" y="-46" font-size="17" text-anchor="end" fill="#1f2933">1 000</text><text x="-7" y="-72" font-size="17" text-anchor="end" fill="#1f2933">1 500</text><text x="-7" y="-98" font-size="17" text-anchor="end" fill="#1f2933">2 000</text><text x="-7" y="-124" font-size="17" text-anchor="end" fill="#1f2933">2 500</text><text x="-7" y="20" font-size="17" text-anchor="end" fill="#1f2933">0</text><text x="212" y="-10" font-size="17" text-anchor="end" fill="#1f2933" font-style="italic">x</text><text x="10" y="-150" font-size="17" fill="#1f2933" font-style="italic">y</text><path d="M0 -52L2.16 -52.6L4.32 -53.2L6.48 -53.82L8.64 -54.43L10.8 -55.06L12.96 -55.69L15.12 -56.33L17.28 -56.98L19.44 -57.64L21.6 -58.3L23.76 -58.97L25.92 -59.65L28.08 -60.34L30.24 -61.03L32.4 -61.73L34.56 -62.44L36.72 -63.16L38.88 -63.89L41.04 -64.62L43.2 -65.37L45.36 -66.12L47.52 -66.88L49.68 -67.65L51.84 -68.42L54 -69.21L56.16 -70.01L58.32 -70.81L60.48 -71.63L62.64 -72.45L64.8 -73.29L66.96 -74.13L69.12 -74.98L71.28 -75.84L73.44 -76.72L75.6 -77.6L77.76 -78.49L79.92 -79.39L82.08 -80.31L84.24 -81.23L86.4 -82.17L88.56 -83.11L90.72 -84.07L92.88 -85.03L95.04 -86.01L97.2 -87L99.36 -88L101.52 -89.01L103.68 -90.04L105.84 -91.07L108 -92.12L110.16 -93.18L112.32 -94.25L114.48 -95.34L116.64 -96.43L118.8 -97.54L120.96 -98.66L123.12 -99.8L125.28 -100.95L127.44 -102.11L129.6 -103.28L131.76 -104.47L133.92 -105.67L136.08 -106.89L138.24 -108.12L140.4 -109.36L142.56 -110.62L144.72 -111.89L146.88 -113.18L149.04 -114.48L151.2 -115.8L153.36 -117.13L155.52 -118.48L157.68 -119.84L159.84 -121.22L162 -122.61L164.16 -124.02L166.32 -125.45L168.48 -126.89L170.64 -128.35L172.8 -129.83" fill="none" stroke="#2563c9" stroke-width="2.6" stroke-linejoin="round"/><path d="M0 -52L2.25 -50.57L4.5 -49.18L6.75 -47.83L9 -46.51L11.25 -45.23L13.5 -43.99L15.75 -42.78L18 -41.6L20.25 -40.46L22.5 -39.34L24.75 -38.26L27 -37.21L29.25 -36.18L31.5 -35.19L33.75 -34.22L36 -33.28L38.25 -32.36L40.5 -31.47L42.75 -30.61L45 -29.77L47.25 -28.95L49.5 -28.15L51.75 -27.38L54 -26.62L56.25 -25.89L58.5 -25.18L60.75 -24.49L63 -23.81L65.25 -23.16L67.5 -22.52L69.75 -21.9L72 -21.3L74.25 -20.71L76.5 -20.14L78.75 -19.59L81 -19.05L83.25 -18.53L85.5 -18.02L87.75 -17.52L90 -17.04L92.25 -16.57L94.5 -16.11L96.75 -15.67L99 -15.24L101.25 -14.82L103.5 -14.41L105.75 -14.02L108 -13.63L110.25 -13.26L112.5 -12.89L114.75 -12.54L117 -12.19L119.25 -11.86L121.5 -11.53L123.75 -11.21L126 -10.91L128.25 -10.61L130.5 -10.31L132.75 -10.03L135 -9.75L137.25 -9.49L139.5 -9.22L141.75 -8.97L144 -8.72L146.25 -8.48L148.5 -8.25L150.75 -8.02L153 -7.8L155.25 -7.59L157.5 -7.38L159.75 -7.18L162 -6.98L164.25 -6.79L166.5 -6.6L168.75 -6.42L171 -6.24L173.25 -6.07L175.5 -5.9L177.75 -5.74L180 -5.58" fill="none" stroke="#c2570c" stroke-width="2.6" stroke-linejoin="round"/><circle cx="0" cy="-52" r="3.6" fill="#1f2933"/><text x="115.2" y="-118.56" font-size="17" font-weight="600" fill="#2563c9" text-anchor="end"><tspan font-style="italic">a</tspan> = 1,1</text><text x="93.6" y="-29.12" font-size="17" font-weight="600" fill="#c2570c" text-anchor="start"><tspan font-style="italic">a</tspan> = 0,8</text></svg>

Blå graf: $y = 1\,000 \cdot 1{,}1^x$. Orange graf: $y = 1\,000 \cdot 0{,}8^x$.
:::

Den blå grafen i figuren går uppåt och blir brantare och brantare. Där ökar $y$
med 10 % i varje steg. Den orange grafen går nedåt och blir flackare och
flackare. Där minskar $y$ med 20 % i varje steg. Det finns alltid 80 % kvar av
det förra värdet, så grafen når aldrig *x*-axeln.

Dra i reglagen och se hur $C$ och $a$ ändrar grafen. Vad händer när $a$ är
mindre än 1? Vad händer när $a = 1$?

::: graf
titel: y = C \cdot a^x
uttryck: C*a^x
ekvation: y = {C} \cdot {a}^x
C: 2, 1, 5, 0.5
a: 1.5, 0.2, 2, 0.1
x: -1, 6
y: -1, 10
:::

## Skriva och använda formeln

::: formel "Från procent till formel"
En båt kostar 90 000 kr. Värdet minskar med 10 % varje år.

1. **Skriv upp startvärdet.** Här är $C = 90\,000$.
2. **Räkna ut förändringsfaktorn.** Börja med 100 %. Lägg till en ökning eller dra bort en minskning: $a = 100\ \% - 10\ \% = 90\ \% = 0{,}9$
3. **Sätt in $C$ och $a$** i $y = C \cdot a^x$. Här blir formeln $y = 90\,000 \cdot 0{,}9^x$.
:::

::: exempel "Exempel 1 — Från procent till formel (Grund)"
hjälpmedel: utan
**Skriv en formel för $y$ efter $x$ år.<br>a) Startvärdet är 2 000, och värdet ökar med 5 % varje år.<br>b) Startvärdet är 800, och värdet minskar med 20 % varje år.**

::: handskrift
typ: ma1a-expformel
:::

::: textlosning
**a)** Från början har vi 100 %. En ökning med 5 % ger förändringsfaktorn

$$
a = 100\ \% + 5\ \% = 105\ \% = 1{,}05
$$

Startvärdet är $C = 2\,000$.

**Svar:** $y = 2\,000 \cdot 1{,}05^x$

**b)** En minskning med 20 % ger förändringsfaktorn

$$
a = 100\ \% - 20\ \% = 80\ \% = 0{,}8
$$

Startvärdet är $C = 800$.

**Svar:** $y = 800 \cdot 0{,}8^x$
:::
:::

Med formeln räknar vi ut värdet efter hur många steg som helst. Potensen skrivs
med knappen ^ på räknaren. Båten ovan är efter 4 år värd

$$
90\,000 \cdot 0{,}9^4 = 59\,049
$$

alltså 59 049 kr. På räknaren: `90000*0.9^4`

Formeln svarar också på frågan **när** ett värde passerar en gräns. Då prövar vi
oss fram.

::: formel "När passeras gränsen?"
När är båten för första gången värd mindre än 50 000 kr?

1. **Pröva ett värde på $x$.** $x = 5$ ger $90\,000 \cdot 0{,}9^5 \approx 53\,144$. Det är för mycket.
2. **Ta nästa $x$** och fortsätt tills gränsen är passerad. $x = 6$ ger $90\,000 \cdot 0{,}9^6 \approx 47\,830$. Det är mindre än 50 000.
3. **Svara med det första $x$ som räcker.** Här är det efter 6 år.
:::

::: exempel "Exempel 2 — Värdet efter en tid (Mellan)"
hjälpmedel: räknare
::: variant standard
**En ny mobiltelefon kostar 8 400 kr. Värdet minskar med 30 % varje år. Låt $y$ kr vara värdet efter $x$ år.<br>a) Skriv en formel för $y$.<br>b) Vad är mobilen värd efter 3 år? Avrunda till hela kronor.<br>c) Efter hur många hela år är mobilen för första gången värd mindre än 2 000 kr?**

::: handskrift
typ: ma1a-expmodell
variant: standard
:::

::: textlosning
**a)** Startvärdet är $C = 8\,400$. Förändringsfaktorn är

$$
a = 100\ \% - 30\ \% = 70\ \% = 0{,}7
$$

Vi sätter in $C$ och $a$ i $y = C \cdot a^x$.

**Svar:** $y = 8\,400 \cdot 0{,}7^x$

**b)** Vi sätter in $x = 3$ i formeln $y = 8\,400 \cdot 0{,}7^x$:

$$
y = 8\,400 \cdot 0{,}7^3 \approx 2\,881
$$

På räknaren: `8400*0.7^3`

**Svar:** Cirka 2 881 kr

**c)** Vi prövar olika värden på $x$ tills vi har kommit förbi 2 000 kr:

$$
\begin{gathered}
x = 4: \quad 8\,400 \cdot 0{,}7^{4} \approx 2\,017
\\[0.4em]
x = 5: \quad 8\,400 \cdot 0{,}7^{5} \approx 1\,412
\end{gathered}
$$

Efter 4 år är värdet fortfarande större än 2 000 kr. Efter 5 år är det mindre.

**Svar:** Efter 5 år
:::
:::

::: variant barn
**I en kommun går 3 200 barn i förskolan. Det föds färre barn, och kommunen räknar med att antalet förskolebarn minskar med 4 % varje år. Låt $y$ vara antalet barn efter $x$ år.<br>a) Skriv en formel för $y$.<br>b) Hur många barn går i förskolan efter 3 år? Avrunda till ett heltal.<br>c) Efter hur många hela år är antalet barn för första gången mindre än 2 600?**

::: handskrift
typ: ma1a-expmodell
variant: barn
:::

::: textlosning
**a)** Startvärdet är $C = 3\,200$. Förändringsfaktorn är

$$
a = 100\ \% - 4\ \% = 96\ \% = 0{,}96
$$

Vi sätter in $C$ och $a$ i $y = C \cdot a^x$.

**Svar:** $y = 3\,200 \cdot 0{,}96^x$

**b)** Vi sätter in $x = 3$ i formeln $y = 3\,200 \cdot 0{,}96^x$:

$$
y = 3\,200 \cdot 0{,}96^3 \approx 2\,831
$$

På räknaren: `3200*0.96^3`

**Svar:** Cirka 2 831 barn

**c)** Vi prövar olika värden på $x$ tills vi har kommit förbi 2 600:

$$
\begin{gathered}
x = 5: \quad 3\,200 \cdot 0{,}96^{5} \approx 2\,609
\\[0.4em]
x = 6: \quad 3\,200 \cdot 0{,}96^{6} \approx 2\,505
\end{gathered}
$$

Efter 5 år är antalet barn fortfarande större än 2 600. Efter 6 år är det mindre.

**Svar:** Efter 6 år
:::
:::

::: variant bygg
**En byggfirma har 60 ton osorterat avfall per år. Firman sorterar mer och mer, så att det osorterade avfallet minskar med 12 % varje år. Låt $y$ ton vara det osorterade avfallet per år efter $x$ år.<br>a) Skriv en formel för $y$.<br>b) Hur mycket osorterat avfall har firman per år efter 3 år? Avrunda till en decimal.<br>c) Efter hur många hela år är avfallet för första gången mindre än 30 ton per år?**

::: handskrift
typ: ma1a-expmodell
variant: bygg
:::

::: textlosning
**a)** Startvärdet är $C = 60$. Förändringsfaktorn är

$$
a = 100\ \% - 12\ \% = 88\ \% = 0{,}88
$$

Vi sätter in $C$ och $a$ i $y = C \cdot a^x$.

**Svar:** $y = 60 \cdot 0{,}88^x$

**b)** Vi sätter in $x = 3$ i formeln $y = 60 \cdot 0{,}88^x$:

$$
y = 60 \cdot 0{,}88^3 \approx 40{,}9
$$

På räknaren: `60*0.88^3`

**Svar:** Cirka 40,9 ton

**c)** Vi prövar olika värden på $x$ tills vi har kommit förbi 30 ton:

$$
\begin{gathered}
x = 5: \quad 60 \cdot 0{,}88^{5} \approx 31{,}7
\\[0.4em]
x = 6: \quad 60 \cdot 0{,}88^{6} \approx 27{,}9
\end{gathered}
$$

Efter 5 år är avfallet fortfarande större än 30 ton. Efter 6 år är det mindre.

**Svar:** Efter 6 år
:::
:::

::: variant el
**Batteriet i en elbil rymmer 75 kWh när bilen är ny. Det kallas batteriets kapacitet. Den minskar med ungefär 2 % varje år. Låt $y$ kWh vara kapaciteten efter $x$ år.<br>a) Skriv en formel för $y$.<br>b) Hur stor är kapaciteten efter 3 år? Avrunda till en decimal.<br>c) Efter hur många hela år är kapaciteten för första gången mindre än 65 kWh?**

::: handskrift
typ: ma1a-expmodell
variant: el
:::

::: textlosning
**a)** Startvärdet är $C = 75$. Förändringsfaktorn är

$$
a = 100\ \% - 2\ \% = 98\ \% = 0{,}98
$$

Vi sätter in $C$ och $a$ i $y = C \cdot a^x$.

**Svar:** $y = 75 \cdot 0{,}98^x$

**b)** Vi sätter in $x = 3$ i formeln $y = 75 \cdot 0{,}98^x$:

$$
y = 75 \cdot 0{,}98^3 \approx 70{,}6
$$

På räknaren: `75*0.98^3`

**Svar:** Cirka 70,6 kWh

**c)** Vi prövar olika värden på $x$ tills vi har kommit förbi 65 kWh:

$$
\begin{gathered}
x = 7: \quad 75 \cdot 0{,}98^{7} \approx 65{,}1
\\[0.4em]
x = 8: \quad 75 \cdot 0{,}98^{8} \approx 63{,}8
\end{gathered}
$$

Efter 7 år är kapaciteten fortfarande större än 65 kWh. Efter 8 år är den mindre.

**Svar:** Efter 8 år
:::
:::

::: variant fordon
**En bilverkstad servar 120 elbilar per år. Verkstaden räknar med att antalet ökar med 25 % varje år. Låt $y$ vara antalet elbilar per år efter $x$ år.<br>a) Skriv en formel för $y$.<br>b) Hur många elbilar servar verkstaden per år efter 3 år? Avrunda till ett heltal.<br>c) Efter hur många hela år är antalet elbilar för första gången större än 400?**

::: handskrift
typ: ma1a-expmodell
variant: fordon
:::

::: textlosning
**a)** Startvärdet är $C = 120$. Förändringsfaktorn är

$$
a = 100\ \% + 25\ \% = 125\ \% = 1{,}25
$$

Vi sätter in $C$ och $a$ i $y = C \cdot a^x$.

**Svar:** $y = 120 \cdot 1{,}25^x$

**b)** Vi sätter in $x = 3$ i formeln $y = 120 \cdot 1{,}25^x$:

$$
y = 120 \cdot 1{,}25^3 \approx 234
$$

På räknaren: `120*1.25^3`

**Svar:** Cirka 234 elbilar

**c)** Vi prövar olika värden på $x$ tills vi har kommit förbi 400:

$$
\begin{gathered}
x = 5: \quad 120 \cdot 1{,}25^{5} \approx 366
\\[0.4em]
x = 6: \quad 120 \cdot 1{,}25^{6} \approx 458
\end{gathered}
$$

Efter 5 år är antalet elbilar fortfarande mindre än 400. Efter 6 år är det större.

**Svar:** Efter 6 år
:::
:::

::: variant frisor
**En salong har en ny app för bokningar. Första månaden görs 150 bokningar i appen, och antalet ökar med 12 % varje månad. Låt $y$ vara antalet bokningar per månad efter $x$ månader.<br>a) Skriv en formel för $y$.<br>b) Hur många bokningar görs per månad efter 3 månader? Avrunda till ett heltal.<br>c) Efter hur många hela månader är antalet bokningar för första gången större än 300?**

::: handskrift
typ: ma1a-expmodell
variant: frisor
:::

::: textlosning
**a)** Startvärdet är $C = 150$. Förändringsfaktorn är

$$
a = 100\ \% + 12\ \% = 112\ \% = 1{,}12
$$

Vi sätter in $C$ och $a$ i $y = C \cdot a^x$.

**Svar:** $y = 150 \cdot 1{,}12^x$

**b)** Vi sätter in $x = 3$ i formeln $y = 150 \cdot 1{,}12^x$:

$$
y = 150 \cdot 1{,}12^3 \approx 211
$$

På räknaren: `150*1.12^3`

**Svar:** Cirka 211 bokningar

**c)** Vi prövar olika värden på $x$ tills vi har kommit förbi 300:

$$
\begin{gathered}
x = 6: \quad 150 \cdot 1{,}12^{6} \approx 296
\\[0.4em]
x = 7: \quad 150 \cdot 1{,}12^{7} \approx 332
\end{gathered}
$$

Efter 6 månader är antalet bokningar fortfarande mindre än 300. Efter 7 månader är det större.

**Svar:** Efter 7 månader
:::
:::

::: variant handel
**En klädbutik börjar sälja begagnade kläder. Första månaden säljer den för 40 000 kr, och försäljningen ökar med 9 % varje månad. Låt $y$ kr vara försäljningen per månad efter $x$ månader.<br>a) Skriv en formel för $y$.<br>b) Hur stor är försäljningen per månad efter 3 månader? Avrunda till hela kronor.<br>c) Efter hur många hela månader är försäljningen för första gången större än 70 000 kr per månad?**

::: handskrift
typ: ma1a-expmodell
variant: handel
:::

::: textlosning
**a)** Startvärdet är $C = 40\,000$. Förändringsfaktorn är

$$
a = 100\ \% + 9\ \% = 109\ \% = 1{,}09
$$

Vi sätter in $C$ och $a$ i $y = C \cdot a^x$.

**Svar:** $y = 40\,000 \cdot 1{,}09^x$

**b)** Vi sätter in $x = 3$ i formeln $y = 40\,000 \cdot 1{,}09^x$:

$$
y = 40\,000 \cdot 1{,}09^3 \approx 51\,801
$$

På räknaren: `40000*1.09^3`

**Svar:** Cirka 51 801 kr

**c)** Vi prövar olika värden på $x$ tills vi har kommit förbi 70 000 kr:

$$
\begin{gathered}
x = 6: \quad 40\,000 \cdot 1{,}09^{6} \approx 67\,084
\\[0.4em]
x = 7: \quad 40\,000 \cdot 1{,}09^{7} \approx 73\,122
\end{gathered}
$$

Efter 6 månader är försäljningen fortfarande mindre än 70 000 kr. Efter 7 månader är den större.

**Svar:** Efter 7 månader
:::
:::

::: variant hotell
**Ett vandrarhem öppnar en egen webbplats. Första månaden kommer det 200 bokningar genom webbplatsen, och antalet ökar med 8 % varje månad. Låt $y$ vara antalet bokningar per månad efter $x$ månader.<br>a) Skriv en formel för $y$.<br>b) Hur många bokningar kommer det per månad efter 3 månader? Avrunda till ett heltal.<br>c) Efter hur många hela månader är antalet bokningar för första gången större än 350?**

::: handskrift
typ: ma1a-expmodell
variant: hotell
:::

::: textlosning
**a)** Startvärdet är $C = 200$. Förändringsfaktorn är

$$
a = 100\ \% + 8\ \% = 108\ \% = 1{,}08
$$

Vi sätter in $C$ och $a$ i $y = C \cdot a^x$.

**Svar:** $y = 200 \cdot 1{,}08^x$

**b)** Vi sätter in $x = 3$ i formeln $y = 200 \cdot 1{,}08^x$:

$$
y = 200 \cdot 1{,}08^3 \approx 252
$$

På räknaren: `200*1.08^3`

**Svar:** Cirka 252 bokningar

**c)** Vi prövar olika värden på $x$ tills vi har kommit förbi 350:

$$
\begin{gathered}
x = 7: \quad 200 \cdot 1{,}08^{7} \approx 343
\\[0.4em]
x = 8: \quad 200 \cdot 1{,}08^{8} \approx 370
\end{gathered}
$$

Efter 7 månader är antalet bokningar fortfarande mindre än 350. Efter 8 månader är det större.

**Svar:** Efter 8 månader
:::
:::

::: variant industri
**Maskinerna i en fabrik står stilla 120 timmar per år för reparationer. Med bättre underhåll minskar tiden med 10 % varje år. Låt $y$ timmar vara tiden per år efter $x$ år.<br>a) Skriv en formel för $y$.<br>b) Hur länge står maskinerna stilla per år efter 3 år? Avrunda till en decimal.<br>c) Efter hur många hela år är tiden för första gången kortare än 70 timmar per år?**

::: handskrift
typ: ma1a-expmodell
variant: industri
:::

::: textlosning
**a)** Startvärdet är $C = 120$. Förändringsfaktorn är

$$
a = 100\ \% - 10\ \% = 90\ \% = 0{,}9
$$

Vi sätter in $C$ och $a$ i $y = C \cdot a^x$.

**Svar:** $y = 120 \cdot 0{,}9^x$

**b)** Vi sätter in $x = 3$ i formeln $y = 120 \cdot 0{,}9^x$:

$$
y = 120 \cdot 0{,}9^3 \approx 87{,}5
$$

På räknaren: `120*0.9^3`

**Svar:** Cirka 87,5 timmar

**c)** Vi prövar olika värden på $x$ tills vi har kommit förbi 70 timmar:

$$
\begin{gathered}
x = 5: \quad 120 \cdot 0{,}9^{5} \approx 70{,}9
\\[0.4em]
x = 6: \quad 120 \cdot 0{,}9^{6} \approx 63{,}8
\end{gathered}
$$

Efter 5 år är tiden fortfarande längre än 70 timmar. Efter 6 år är den kortare.

**Svar:** Efter 6 år
:::
:::

::: variant natur
**I ett område finns 120 vildsvin. Antalet ökar med 30 % varje år när det inte jagas. Låt $y$ vara antalet vildsvin efter $x$ år utan jakt.<br>a) Skriv en formel för $y$.<br>b) Hur många vildsvin finns det efter 3 år? Avrunda till ett heltal.<br>c) Efter hur många hela år är antalet vildsvin för första gången större än 500?**

::: handskrift
typ: ma1a-expmodell
variant: natur
:::

::: textlosning
**a)** Startvärdet är $C = 120$. Förändringsfaktorn är

$$
a = 100\ \% + 30\ \% = 130\ \% = 1{,}3
$$

Vi sätter in $C$ och $a$ i $y = C \cdot a^x$.

**Svar:** $y = 120 \cdot 1{,}3^x$

**b)** Vi sätter in $x = 3$ i formeln $y = 120 \cdot 1{,}3^x$:

$$
y = 120 \cdot 1{,}3^3 \approx 264
$$

På räknaren: `120*1.3^3`

**Svar:** Cirka 264 vildsvin

**c)** Vi prövar olika värden på $x$ tills vi har kommit förbi 500:

$$
\begin{gathered}
x = 5: \quad 120 \cdot 1{,}3^{5} \approx 446
\\[0.4em]
x = 6: \quad 120 \cdot 1{,}3^{6} \approx 579
\end{gathered}
$$

Efter 5 år är antalet vildsvin fortfarande mindre än 500. Efter 6 år är det större.

**Svar:** Efter 6 år
:::
:::

::: variant restaurang
**En restaurang börjar sälja hämtmat. Första månaden kommer det 250 beställningar, och antalet ökar med 10 % varje månad. Låt $y$ vara antalet beställningar per månad efter $x$ månader.<br>a) Skriv en formel för $y$.<br>b) Hur många beställningar kommer det per månad efter 3 månader? Avrunda till ett heltal.<br>c) Efter hur många hela månader är antalet beställningar för första gången större än 500?**

::: handskrift
typ: ma1a-expmodell
variant: restaurang
:::

::: textlosning
**a)** Startvärdet är $C = 250$. Förändringsfaktorn är

$$
a = 100\ \% + 10\ \% = 110\ \% = 1{,}1
$$

Vi sätter in $C$ och $a$ i $y = C \cdot a^x$.

**Svar:** $y = 250 \cdot 1{,}1^x$

**b)** Vi sätter in $x = 3$ i formeln $y = 250 \cdot 1{,}1^x$:

$$
y = 250 \cdot 1{,}1^3 \approx 333
$$

På räknaren: `250*1.1^3`

**Svar:** Cirka 333 beställningar

**c)** Vi prövar olika värden på $x$ tills vi har kommit förbi 500:

$$
\begin{gathered}
x = 7: \quad 250 \cdot 1{,}1^{7} \approx 487
\\[0.4em]
x = 8: \quad 250 \cdot 1{,}1^{8} \approx 536
\end{gathered}
$$

Efter 7 månader är antalet beställningar fortfarande mindre än 500. Efter 8 månader är det större.

**Svar:** Efter 8 månader
:::
:::

::: variant vvs
**Vattenledningarna i en kommun läcker 80 000 m³ vatten per år. Gamla rör byts ut, så att läckaget minskar med 6 % varje år. Låt $y$ m³ vara läckaget per år efter $x$ år.<br>a) Skriv en formel för $y$.<br>b) Hur stort är läckaget per år efter 3 år? Avrunda till hela kubikmeter.<br>c) Efter hur många hela år är läckaget för första gången mindre än 60 000 m³ per år?**

::: handskrift
typ: ma1a-expmodell
variant: vvs
:::

::: textlosning
**a)** Startvärdet är $C = 80\,000$. Förändringsfaktorn är

$$
a = 100\ \% - 6\ \% = 94\ \% = 0{,}94
$$

Vi sätter in $C$ och $a$ i $y = C \cdot a^x$.

**Svar:** $y = 80\,000 \cdot 0{,}94^x$

**b)** Vi sätter in $x = 3$ i formeln $y = 80\,000 \cdot 0{,}94^x$:

$$
y = 80\,000 \cdot 0{,}94^3 \approx 66\,447
$$

På räknaren: `80000*0.94^3`

**Svar:** Cirka 66 447 m³

**c)** Vi prövar olika värden på $x$ tills vi har kommit förbi 60 000 m³:

$$
\begin{gathered}
x = 4: \quad 80\,000 \cdot 0{,}94^{4} \approx 62\,460
\\[0.4em]
x = 5: \quad 80\,000 \cdot 0{,}94^{5} \approx 58\,712
\end{gathered}
$$

Efter 4 år är läckaget fortfarande större än 60 000 m³. Efter 5 år är det mindre.

**Svar:** Efter 5 år
:::
:::

::: variant vard
**En vårdcentral börjar med läkarbesök på video. Första månaden görs 600 videobesök, och antalet ökar med 7 % varje månad. Låt $y$ vara antalet videobesök per månad efter $x$ månader.<br>a) Skriv en formel för $y$.<br>b) Hur många videobesök görs per månad efter 3 månader? Avrunda till ett heltal.<br>c) Efter hur många hela månader är antalet videobesök för första gången större än 1 000?**

::: handskrift
typ: ma1a-expmodell
variant: vard
:::

::: textlosning
**a)** Startvärdet är $C = 600$. Förändringsfaktorn är

$$
a = 100\ \% + 7\ \% = 107\ \% = 1{,}07
$$

Vi sätter in $C$ och $a$ i $y = C \cdot a^x$.

**Svar:** $y = 600 \cdot 1{,}07^x$

**b)** Vi sätter in $x = 3$ i formeln $y = 600 \cdot 1{,}07^x$:

$$
y = 600 \cdot 1{,}07^3 \approx 735
$$

På räknaren: `600*1.07^3`

**Svar:** Cirka 735 videobesök

**c)** Vi prövar olika värden på $x$ tills vi har kommit förbi 1 000:

$$
\begin{gathered}
x = 7: \quad 600 \cdot 1{,}07^{7} \approx 963
\\[0.4em]
x = 8: \quad 600 \cdot 1{,}07^{8} \approx 1\,031
\end{gathered}
$$

Efter 7 månader är antalet videobesök fortfarande mindre än 1 000. Efter 8 månader är det större.

**Svar:** Efter 8 månader
:::
:::
:::

## Läsa av procenten i en formel

Man kan också gå åt andra hållet, från formeln till procenten. Skriv
förändringsfaktorn i procent och jämför med 100 %. Talet 1,2 är till exempel
120 %, alltså 20 % mer än från början.

::: exempel "Exempel 3 — Ökar eller minskar? (Grund)"
hjälpmedel: utan
**Ökar eller minskar $y$, och med hur många procent när $x$ ökar med 1?<br>a)&nbsp;$y = 4\,500 \cdot 0{,}93^x$&emsp;&emsp;b)&nbsp;$y = 12 \cdot 1{,}35^x$&emsp;&emsp;c)&nbsp;$y = 700 \cdot 1{,}004^x$**

::: handskrift
typ: ma1a-expavlas
:::

::: textlosning
**a)** Förändringsfaktorn är $0{,}93 = 93\ \%$. Det är mindre än 100 %, så $y$ minskar:

$$
100\ \% - 93\ \% = 7\ \%
$$

**Svar:** $y$ minskar med 7 %.

**b)** Förändringsfaktorn är $1{,}35 = 135\ \%$. Det är mer än 100 %, så $y$ ökar:

$$
135\ \% - 100\ \% = 35\ \%
$$

**Svar:** $y$ ökar med 35 %.

**c)** Förändringsfaktorn är $1{,}004 = 100{,}4\ \%$. Det är lite mer än 100 %, så $y$ ökar:

$$
100{,}4\ \% - 100\ \% = 0{,}4\ \%
$$

**Svar:** $y$ ökar med 0,4 %.
:::
:::

::: sammanfattning "Sammanfattning"
::: sampunkt "Exponentialfunktion"
- $y = C \cdot a^x$
- $C$ är startvärdet, $y$ när $x = 0$.
- $a$ är förändringsfaktorn för varje steg.
:::

::: sampunkt "Förändringsfaktorn"
- Ökning med 6 %: $100\ \% + 6\ \% = 106\ \% = 1{,}06$
- Minskning med 6 %: $100\ \% - 6\ \% = 94\ \% = 0{,}94$
:::

::: sampunkt "Grafen"
- Den skär *y*-axeln i $C$.
- $a$ större än 1: uppåt, brantare och brantare.
- $a$ mellan 0 och 1: nedåt, men den når aldrig *x*-axeln.
:::

::: sampunkt "Räkna med formeln"
- Värdet efter 4 år: sätt in $x = 4$.
- När passeras en gräns? Pröva olika $x$ och svara med det första som räcker.
:::
:::
