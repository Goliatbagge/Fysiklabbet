---
id: ma2a-3.1
title: Funktionsbegreppet
course: Matematik nivå 2a
chapter: Andragradsfunktioner
chapterNumber: 3
section: '3.1'
---

# Funktionsbegreppet

Från nivå 1a vet du vad en funktion är, hur man räknar med $f(x)$ och hur man läser av en
graf. Det repeterar vi här. Nytt är att sätta in ett uttryck i en funktion, till exempel
$f(a + 1)$, och att beskriva vilka värden $x$ och $y$ kan ha. Det kallas funktionens
definitionsmängd och värdemängd.

## Repetition: funktionsvärden

En **funktion** är en regel som ger exakt ett värde på $y$ för varje värde på $x$. I stället
för $y$ skriver man ofta $f(x)$, som läses ”$f$ av $x$”.

::: formel "Funktionsvärde"
$f(3)$ betyder att man sätter in $x = 3$ i funktionen. Med $f(x) = x^2 + 2x$ blir

$$
f(3) = 3^2 + 2 \cdot 3 = 9 + 6 = 15
$$

Talet 15 är **funktionsvärdet** för $x = 3$. Grafen går genom punkten $(3, 15)$.
:::

Ett negativt tal sätts in inom parentes, också när det ska upphöjas till 2:

$$
f(-3) = (-3)^2 + 2 \cdot (-3) = 9 - 6 = 3
$$

::: exempel "Exempel 1 — Funktionsvärden ur en formel (Grund)"
hjälpmedel: utan
**Funktionen $f$ ges av $f(x) = x^2 - 5x$.<br>a)&nbsp;Beräkna $f(4)$.&emsp;&emsp;b)&nbsp;Beräkna $f(-1)$.<br>c)&nbsp;Lös ekvationen $f(x) = 0$.**

::: handskrift
typ: ma2a-fxinsatt
:::

::: textlosning
**a)** Vi sätter in $x = 4$:

$$
f(4) = 4^2 - 5 \cdot 4 = 16 - 20 = -4
$$

**Svar:** $f(4) = -4$

**b)** Vi sätter in $x = -1$ inom parentes:

$$
f(-1) = (-1)^2 - 5 \cdot (-1) = 1 + 5 = 6
$$

**Svar:** $f(-1) = 6$

**c)** $f(x) = 0$ betyder att uttrycket $x^2 - 5x$ ska vara lika med 0:

$$
x^2 - 5x = 0
$$

Båda termerna innehåller $x$, så vi bryter ut $x$:

$$
x(x - 5) = 0
$$

Nollproduktmetoden ger att någon av faktorerna är 0. Antingen är $x = 0$, eller så är

$$
x - 5 = 0
$$

Vi adderar 5 i båda led:

$$
x - 5 \mathbin{\mathbf{+}} \mathbf{5} = 0 \mathbin{\mathbf{+}} \mathbf{5}
$$

$$
x = 5
$$

Kontroll: $f(0) = 0^2 - 5 \cdot 0 = 0$ och $f(5) = 5^2 - 5 \cdot 5 = 25 - 25 = 0$.

**Svar:** $x_1 = 0$ och $x_2 = 5$
:::
:::

## Sätta in ett uttryck

Det som står inom parentesen sätts in i stället för $x$. Det kan också vara ett uttryck.
Så här blir det med $f(x) = 4x + 1$:

| Skrivs | Sätt in | Förenklat |
| --- | --- | --- |
| $f(5)$ | $4 \cdot 5 + 1$ | $21$ |
| $f(a)$ | $4 \cdot a + 1$ | $4a + 1$ |
| $f(2a)$ | $4 \cdot 2a + 1$ | $8a + 1$ |
| $f(a + 1)$ | $4(a + 1) + 1$ | $4a + 5$ |

Uttrycket $a + 1$ måste stå inom parentes, eftersom hela uttrycket ska multipliceras med 4.

::: exempel "Exempel 2 — Sätt in ett uttryck (Mellan)"
hjälpmedel: utan
**Funktionen $f$ ges av $f(x) = 5x - 2$.<br>a)&nbsp;Förenkla $f(a + 1)$.&emsp;&emsp;b)&nbsp;Lös ekvationen $f(a + 1) = 18$.**

::: handskrift
typ: ma2a-fxuttryck
:::

::: textlosning
**a)** Vi sätter in $a + 1$ i stället för $x$:

$$
f(a + 1) = 5(a + 1) - 2
$$

Vi multiplicerar in 5 i parentesen:

$$
f(a + 1) = 5a + 5 - 2 = 5a + 3
$$

**Svar:** $f(a + 1) = 5a + 3$

**b)** I a) fick vi $f(a + 1) = 5a + 3$. Det ska vara lika med 18:

$$
5a + 3 = 18
$$

Vi subtraherar 3 i båda led:

$$
5a + 3 \mathbin{\mathbf{-}} \mathbf{3} = 18 \mathbin{\mathbf{-}} \mathbf{3}
$$

$$
5a = 15
$$

Vi dividerar båda led med 5:

$$
\dfrac{5a}{\mathbf{5}} = \dfrac{15}{\mathbf{5}}
$$

$$
a = 3
$$

Kontroll: när $a = 3$ är $a + 1 = 4$, och $f(4) = 5 \cdot 4 - 2 = 18$.

**Svar:** $a = 3$
:::
:::

## Definitionsmängd och värdemängd

Ibland får $x$ bara ha vissa värden. I figuren börjar grafen vid $x = 1$ och slutar vid
$x = 6$. I höjdled går den från $y = 1$ till $y = 4$.

::: figur
<svg viewBox="-44 -174 270 221" width="366" height="300" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="En graf som börjar i en ifylld ring i punkten 1, 1 och slutar i en tom ring i punkten 6, 4. Definitionsmängden är markerad på x-axeln från 1 till 6. Värdemängden är markerad på y-axeln från 1 till 4."><line x1="0" y1="0" x2="0" y2="-145" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="29" y1="0" x2="29" y2="-145" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="58" y1="0" x2="58" y2="-145" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="87" y1="0" x2="87" y2="-145" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="116" y1="0" x2="116" y2="-145" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="145" y1="0" x2="145" y2="-145" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="174" y1="0" x2="174" y2="-145" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="203" y1="0" x2="203" y2="-145" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="0" y1="0" x2="203" y2="0" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="0" y1="-29" x2="203" y2="-29" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="0" y1="-58" x2="203" y2="-58" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="0" y1="-87" x2="203" y2="-87" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="0" y1="-116" x2="203" y2="-116" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="0" y1="-145" x2="203" y2="-145" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="0" y1="0" x2="215" y2="0" stroke="#1f2530" stroke-width="1.6"/><polygon points="223,0 213,-4.5 213,4.5" fill="#1f2530"/><line x1="0" y1="0" x2="0" y2="-157" stroke="#1f2530" stroke-width="1.6"/><polygon points="0,-165 -4.5,-155 4.5,-155" fill="#1f2530"/><text x="223" y="-9" font-size="15" text-anchor="end" fill="#1f2530"><tspan font-style="italic">x</tspan></text><text x="9" y="-158" font-size="15" text-anchor="start" fill="#1f2530"><tspan font-style="italic">y</tspan></text><text x="29" y="18" font-size="14" text-anchor="middle" fill="#1f2530">1</text><text x="58" y="18" font-size="14" text-anchor="middle" fill="#1f2530">2</text><text x="87" y="18" font-size="14" text-anchor="middle" fill="#1f2530">3</text><text x="116" y="18" font-size="14" text-anchor="middle" fill="#1f2530">4</text><text x="145" y="18" font-size="14" text-anchor="middle" fill="#1f2530">5</text><text x="174" y="18" font-size="14" text-anchor="middle" fill="#1f2530">6</text><text x="203" y="18" font-size="14" text-anchor="middle" fill="#1f2530">7</text><text x="-7" y="-24.2" font-size="14" text-anchor="end" fill="#1f2530">1</text><text x="-7" y="-53.2" font-size="14" text-anchor="end" fill="#1f2530">2</text><text x="-7" y="-82.2" font-size="14" text-anchor="end" fill="#1f2530">3</text><text x="-7" y="-111.2" font-size="14" text-anchor="end" fill="#1f2530">4</text><text x="-7" y="-140.2" font-size="14" text-anchor="end" fill="#1f2530">5</text><line x1="29" y1="0" x2="174" y2="0" stroke="#b8480f" stroke-width="6"/><line x1="0" y1="-29" x2="0" y2="-116" stroke="#1f7a4d" stroke-width="6"/><line x1="29" y1="-3" x2="29" y2="-23" stroke="#b8480f" stroke-width="1.5" stroke-dasharray="5 4"/><line x1="174" y1="-3" x2="174" y2="-110" stroke="#b8480f" stroke-width="1.5" stroke-dasharray="5 4"/><line x1="3" y1="-29" x2="23" y2="-29" stroke="#1f7a4d" stroke-width="1.5" stroke-dasharray="5 4"/><line x1="3" y1="-116" x2="168" y2="-116" stroke="#1f7a4d" stroke-width="1.5" stroke-dasharray="5 4"/><path d="M29,-29 L31.5,-29.03 L34,-29.1 L36.5,-29.23 L39,-29.41 L41.5,-29.65 L44,-29.93 L46.5,-30.27 L49,-30.66 L51.5,-31.09 L54,-31.59 L56.5,-32.13 L59,-32.72 L61.5,-33.37 L64,-34.07 L66.5,-34.82 L69,-35.62 L71.5,-36.47 L74,-37.38 L76.5,-38.34 L79,-39.34 L81.5,-40.41 L84,-41.52 L86.5,-42.68 L89,-43.9 L91.5,-45.16 L94,-46.48 L96.5,-47.85 L99,-49.28 L101.5,-50.75 L104,-52.28 L106.5,-53.85 L109,-55.48 L111.5,-57.16 L114,-58.9 L116.5,-60.68 L119,-62.52 L121.5,-64.41 L124,-66.34 L126.5,-68.34 L129,-70.38 L131.5,-72.47 L134,-74.62 L136.5,-76.82 L139,-79.07 L141.5,-81.37 L144,-83.72 L146.5,-86.13 L149,-88.59 L151.5,-91.09 L154,-93.66 L156.5,-96.27 L159,-98.93 L161.5,-101.65 L164,-104.41 L166.5,-107.23 L169,-110.1 L171.5,-113.03 L174,-116" fill="none" stroke="#2563c9" stroke-width="2.4" stroke-linejoin="round"/><circle cx="29" cy="-29" r="4.6" fill="#2563c9" stroke="#2563c9" stroke-width="2"/><circle cx="174" cy="-116" r="4.6" fill="#fbf8f1" stroke="#2563c9" stroke-width="2"/><text x="101.5" y="39" font-size="14" text-anchor="middle" fill="#b8480f" font-weight="600">definitionsmängd</text><text transform="translate(-29 -72.5) rotate(-90)" font-size="14" text-anchor="middle" fill="#1f7a4d" font-weight="600">värdemängd</text></svg>
:::

::: formel "Definitionsmängd och värdemängd"
- **Definitionsmängden** är alla värden på $x$ som får sättas in i funktionen.
- **Värdemängden** är alla värden på $y$ som funktionen kan ge.
:::

Ringarna visar om ändpunkterna är med:

- **Ifylld ring:** punkten hör till grafen. Då skriver man $\leq$.
- **Tom ring:** punkten hör inte till grafen. Då skriver man $<$.

Definitionsmängden i figuren är $1 \leq x < 6$. Det läses ”$x$ är större än eller lika med 1
och mindre än 6”. Värdemängden är $1 \leq f(x) < 4$.

Sägs ingenting om $x$ får alla tal sättas in. Då är definitionsmängden alla $x$.

::: formel "Läs av i en graf"
1. **Definitionsmängden:** se på *x*-axeln var grafen börjar till vänster och slutar till höger.
2. **Värdemängden:** se på *y*-axeln hur högt grafen når på det lägsta och det högsta stället.
   Det lägsta eller högsta stället kan ligga mitt på grafen.
:::

Kom ihåg från nivå 1a hur man läser av ett funktionsvärde. För $f(2)$ går man från 2 på
*x*-axeln till grafen och sedan till *y*-axeln. För att lösa $f(x) = 2$ börjar man vid 2 på
*y*-axeln, går till grafen och sedan till *x*-axeln.

::: exempel "Exempel 3 — Läs av i en graf (Avancerad)"
hjälpmedel: utan
**Figuren visar grafen till funktionen $f$.<br>a)&nbsp;Bestäm $f(4)$.&emsp;&emsp;b)&nbsp;Lös ekvationen $f(x) = -2$.<br>c)&nbsp;Ange definitionsmängden och värdemängden.<br>d)&nbsp;Lös ekvationen $f(a - 1) = -3$.**

::: figur
<svg viewBox="-38 -218 223 338" width="303" height="459" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="Grafen till en funktion f. Den börjar i en ifylld ring på y-axeln i punkten 0, 1, går ned till sin lägsta punkt 2, minus 3 och upp till en tom ring i punkten 5, 6."><line x1="-27" y1="108" x2="-27" y2="-189" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="0" y1="108" x2="0" y2="-189" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="27" y1="108" x2="27" y2="-189" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="54" y1="108" x2="54" y2="-189" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="81" y1="108" x2="81" y2="-189" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="108" y1="108" x2="108" y2="-189" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="135" y1="108" x2="135" y2="-189" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="162" y1="108" x2="162" y2="-189" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="-27" y1="108" x2="162" y2="108" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="-27" y1="81" x2="162" y2="81" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="-27" y1="54" x2="162" y2="54" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="-27" y1="27" x2="162" y2="27" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="-27" y1="0" x2="162" y2="0" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="-27" y1="-27" x2="162" y2="-27" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="-27" y1="-54" x2="162" y2="-54" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="-27" y1="-81" x2="162" y2="-81" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="-27" y1="-108" x2="162" y2="-108" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="-27" y1="-135" x2="162" y2="-135" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="-27" y1="-162" x2="162" y2="-162" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="-27" y1="-189" x2="162" y2="-189" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="-35" y1="0" x2="174" y2="0" stroke="#1f2530" stroke-width="1.6"/><polygon points="182,0 172,-4.5 172,4.5" fill="#1f2530"/><line x1="0" y1="116" x2="0" y2="-201" stroke="#1f2530" stroke-width="1.6"/><polygon points="0,-209 -4.5,-199 4.5,-199" fill="#1f2530"/><text x="182" y="-9" font-size="15" text-anchor="end" fill="#1f2530"><tspan font-style="italic">x</tspan></text><text x="9" y="-202" font-size="15" text-anchor="start" fill="#1f2530"><tspan font-style="italic">y</tspan></text><text x="27" y="18" font-size="14" text-anchor="middle" fill="#1f2530">1</text><text x="54" y="18" font-size="14" text-anchor="middle" fill="#1f2530">2</text><text x="81" y="18" font-size="14" text-anchor="middle" fill="#1f2530">3</text><text x="112" y="18" font-size="14" text-anchor="middle" fill="#1f2530">4</text><text x="135" y="18" font-size="14" text-anchor="middle" fill="#1f2530">5</text><text x="162" y="18" font-size="14" text-anchor="middle" fill="#1f2530">6</text><text x="-7" y="112.8" font-size="14" text-anchor="end" fill="#1f2530">−4</text><text x="-7" y="85.8" font-size="14" text-anchor="end" fill="#1f2530">−3</text><text x="-7" y="58.8" font-size="14" text-anchor="end" fill="#1f2530">−2</text><text x="-7" y="31.8" font-size="14" text-anchor="end" fill="#1f2530">−1</text><text x="-7" y="-22.2" font-size="14" text-anchor="end" fill="#1f2530">1</text><text x="-7" y="-49.2" font-size="14" text-anchor="end" fill="#1f2530">2</text><text x="-7" y="-76.2" font-size="14" text-anchor="end" fill="#1f2530">3</text><text x="-7" y="-103.2" font-size="14" text-anchor="end" fill="#1f2530">4</text><text x="-7" y="-130.2" font-size="14" text-anchor="end" fill="#1f2530">5</text><text x="-7" y="-157.2" font-size="14" text-anchor="end" fill="#1f2530">6</text><text x="-7" y="-184.2" font-size="14" text-anchor="end" fill="#1f2530">7</text><path d="M0,-27 L2.5,-17.23 L5,-7.93 L7.5,0.92 L10,9.3 L12.5,17.21 L15,24.67 L17.5,31.66 L20,38.19 L22.5,44.25 L25,49.85 L27.5,54.99 L30,59.67 L32.5,63.88 L35,67.63 L37.5,70.92 L40,73.74 L42.5,76.1 L45,78 L47.5,79.44 L50,80.41 L52.5,80.92 L55,80.96 L57.5,80.55 L60,79.67 L62.5,78.32 L65,76.52 L67.5,74.25 L70,71.52 L72.5,68.32 L75,64.67 L77.5,60.55 L80,55.96 L82.5,50.92 L85,45.41 L87.5,39.44 L90,33 L92.5,26.1 L95,18.74 L97.5,10.92 L100,2.63 L102.5,-6.12 L105,-15.33 L107.5,-25.01 L110,-35.15 L112.5,-45.75 L115,-56.81 L117.5,-68.34 L120,-80.33 L122.5,-92.79 L125,-105.7 L127.5,-119.08 L130,-132.93 L132.5,-147.23 L135,-162" fill="none" stroke="#2563c9" stroke-width="2.4" stroke-linejoin="round"/><circle cx="0" cy="-27" r="4.6" fill="#2563c9" stroke="#2563c9" stroke-width="2"/><circle cx="135" cy="-162" r="4.6" fill="#fbf8f1" stroke="#2563c9" stroke-width="2"/></svg>
:::

::: handskrift
typ: ma2a-fxgraf
:::

::: textlosning
**a)** Vi går från 4 på *x*-axeln upp till grafen. Där är $y = 1$.

**Svar:** $f(4) = 1$

**b)** Vi går vågrätt från $-2$ på *y*-axeln. Grafen har $y = -2$ på två ställen, där $x = 1$ och där $x = 3$.

**Svar:** $x_1 = 1$ och $x_2 = 3$

**c)** Grafen börjar i en ifylld ring där $x = 0$ och slutar i en tom ring där $x = 5$. Därför
är $x = 0$ med, men inte $x = 5$.

Grafens lägsta punkt är $(2, -3)$, så det minsta värdet är $-3$. Högst når grafen vid den tomma ringen där $y = 6$. Värdet 6 är alltså inte med.

**Svar:** Definitionsmängden är $0 \leq x < 5$ och värdemängden är $-3 \leq f(x) < 6$.

**d)** Grafen har $y = -3$ bara i sin lägsta punkt, där $x = 2$. Det som står inom parentesen måste alltså vara 2:

$$
a - 1 = 2
$$

Vi adderar 1 i båda led:

$$
a - 1 \mathbin{\mathbf{+}} \mathbf{1} = 2 \mathbin{\mathbf{+}} \mathbf{1}
$$

$$
a = 3
$$

**Svar:** $a = 3$
:::
:::

## Gränser i verkligheten

När en funktion beskriver något verkligt är det verkligheten som bestämmer
definitionsmängden. En tid kan inte vara negativ, och en behållare kan inte innehålla mindre än 0 liter.

Funktionen får gärna ett namn som passar. $S(t)$ kan vara snödjupet efter tiden $t$.

::: exempel "Exempel 4 — Något som tar slut (Mellan)"
hjälpmedel: utan
::: variant standard
**Snön på en gräsmatta är 45 cm djup och smälter 3 cm per dag. Snödjupet i centimeter efter $t$ dagar är $S(t) = 45 - 3t$. Formeln gäller tills snön är borta.<br>a)&nbsp;Beräkna $S(5)$ och förklara vad svaret betyder.<br>b)&nbsp;Ange funktionens definitionsmängd.<br>c)&nbsp;Ange funktionens värdemängd.**

::: handskrift
typ: ma2a-defmangd
variant: standard
:::

::: textlosning
**a)** Vi sätter in $t = 5$ i formeln:

$$
S(5) = 45 - 3 \cdot 5 = 45 - 15 = 30
$$

**Svar:** $S(5) = 30$. Efter 5 dagar är snön 30 cm djup.

**b)** Tiden kan inte vara negativ, så $t$ är minst 0. Formeln gäller tills snön är borta, alltså tills $S(t) = 0$:

$$
0 = 45 - 3t
$$

Vi adderar $3t$ i båda led:

$$
0 \mathbin{\mathbf{+}} \mathbf{3}\boldsymbol{t} = 45 - 3t \mathbin{\mathbf{+}} \mathbf{3}\boldsymbol{t}
$$

$$
3t = 45
$$

Vi dividerar båda led med 3:

$$
\dfrac{3t}{\mathbf{3}} = \dfrac{45}{\mathbf{3}}
$$

$$
t = 15
$$

**Svar:** $0 \leq t \leq 15$

**c)** Snödjupet är som störst från början och minskar sedan ned till 0:

$$
S(0) = 45 - 3 \cdot 0 = 45
$$

$$
S(15) = 45 - 3 \cdot 15 = 0
$$

**Svar:** $0 \leq S(t) \leq 45$
:::
:::

::: variant barn
**En såpbubbelmaskin på förskolans fest fylls med 600 ml såpvatten och använder 50 ml per minut. Mängden såpvatten i milliliter efter $t$ minuter är $S(t) = 600 - 50t$. Formeln gäller tills maskinen är tom.<br>a)&nbsp;Beräkna $S(4)$ och förklara vad svaret betyder.<br>b)&nbsp;Ange funktionens definitionsmängd.<br>c)&nbsp;Ange funktionens värdemängd.**

::: handskrift
typ: ma2a-defmangd
variant: barn
:::

::: textlosning
**a)** Vi sätter in $t = 4$ i formeln:

$$
S(4) = 600 - 50 \cdot 4 = 600 - 200 = 400
$$

**Svar:** $S(4) = 400$. Efter 4 minuter finns 400 ml såpvatten kvar.

**b)** Tiden kan inte vara negativ, så $t$ är minst 0. Formeln gäller tills maskinen är tom, alltså tills $S(t) = 0$:

$$
0 = 600 - 50t
$$

Vi adderar $50t$ i båda led:

$$
0 \mathbin{\mathbf{+}} \mathbf{50}\boldsymbol{t} = 600 - 50t \mathbin{\mathbf{+}} \mathbf{50}\boldsymbol{t}
$$

$$
50t = 600
$$

Vi dividerar båda led med 50:

$$
\dfrac{50t}{\mathbf{50}} = \dfrac{600}{\mathbf{50}}
$$

$$
t = 12
$$

**Svar:** $0 \leq t \leq 12$

**c)** Mängden såpvatten är som störst från början och minskar sedan ned till 0:

$$
S(0) = 600 - 50 \cdot 0 = 600
$$

$$
S(12) = 600 - 50 \cdot 12 = 0
$$

**Svar:** $0 \leq S(t) \leq 600$
:::
:::

::: variant bygg
**En byggvärmare har 48 liter diesel i tanken och förbrukar 4 liter per timme. Mängden diesel i liter efter $t$ timmar är $D(t) = 48 - 4t$. Formeln gäller tills tanken är tom.<br>a)&nbsp;Beräkna $D(5)$ och förklara vad svaret betyder.<br>b)&nbsp;Ange funktionens definitionsmängd.<br>c)&nbsp;Ange funktionens värdemängd.**

::: handskrift
typ: ma2a-defmangd
variant: bygg
:::

::: textlosning
**a)** Vi sätter in $t = 5$ i formeln:

$$
D(5) = 48 - 4 \cdot 5 = 48 - 20 = 28
$$

**Svar:** $D(5) = 28$. Efter 5 timmar finns 28 liter diesel kvar.

**b)** Tiden kan inte vara negativ, så $t$ är minst 0. Formeln gäller tills tanken är tom, alltså tills $D(t) = 0$:

$$
0 = 48 - 4t
$$

Vi adderar $4t$ i båda led:

$$
0 \mathbin{\mathbf{+}} \mathbf{4}\boldsymbol{t} = 48 - 4t \mathbin{\mathbf{+}} \mathbf{4}\boldsymbol{t}
$$

$$
4t = 48
$$

Vi dividerar båda led med 4:

$$
\dfrac{4t}{\mathbf{4}} = \dfrac{48}{\mathbf{4}}
$$

$$
t = 12
$$

**Svar:** $0 \leq t \leq 12$

**c)** Mängden diesel är som störst från början och minskar sedan ned till 0:

$$
D(0) = 48 - 4 \cdot 0 = 48
$$

$$
D(12) = 48 - 4 \cdot 12 = 0
$$

**Svar:** $0 \leq D(t) \leq 48$
:::
:::

::: variant el
**En arbetslampa har ett batteri med 72 Wh och använder 8 Wh per timme. Energin i wattimmar som finns kvar efter $t$ timmar är $E(t) = 72 - 8t$. Formeln gäller tills batteriet är tomt.<br>a)&nbsp;Beräkna $E(4)$ och förklara vad svaret betyder.<br>b)&nbsp;Ange funktionens definitionsmängd.<br>c)&nbsp;Ange funktionens värdemängd.**

::: handskrift
typ: ma2a-defmangd
variant: el
:::

::: textlosning
**a)** Vi sätter in $t = 4$ i formeln:

$$
E(4) = 72 - 8 \cdot 4 = 72 - 32 = 40
$$

**Svar:** $E(4) = 40$. Efter 4 timmar finns 40 Wh kvar i batteriet.

**b)** Tiden kan inte vara negativ, så $t$ är minst 0. Formeln gäller tills batteriet är tomt, alltså tills $E(t) = 0$:

$$
0 = 72 - 8t
$$

Vi adderar $8t$ i båda led:

$$
0 \mathbin{\mathbf{+}} \mathbf{8}\boldsymbol{t} = 72 - 8t \mathbin{\mathbf{+}} \mathbf{8}\boldsymbol{t}
$$

$$
8t = 72
$$

Vi dividerar båda led med 8:

$$
\dfrac{8t}{\mathbf{8}} = \dfrac{72}{\mathbf{8}}
$$

$$
t = 9
$$

**Svar:** $0 \leq t \leq 9$

**c)** Energin är som störst från början och minskar sedan ned till 0:

$$
E(0) = 72 - 8 \cdot 0 = 72
$$

$$
E(9) = 72 - 8 \cdot 9 = 0
$$

**Svar:** $0 \leq E(t) \leq 72$
:::
:::

::: variant fordon
**En elbil står parkerad med värmen på. Batteriet har 60 kWh, och värmen använder 2 kWh per timme. Energin i kilowattimmar som finns kvar efter $t$ timmar är $E(t) = 60 - 2t$. Formeln gäller tills batteriet är tomt.<br>a)&nbsp;Beräkna $E(12)$ och förklara vad svaret betyder.<br>b)&nbsp;Ange funktionens definitionsmängd.<br>c)&nbsp;Ange funktionens värdemängd.**

::: handskrift
typ: ma2a-defmangd
variant: fordon
:::

::: textlosning
**a)** Vi sätter in $t = 12$ i formeln:

$$
E(12) = 60 - 2 \cdot 12 = 60 - 24 = 36
$$

**Svar:** $E(12) = 36$. Efter 12 timmar finns 36 kWh kvar i batteriet.

**b)** Tiden kan inte vara negativ, så $t$ är minst 0. Formeln gäller tills batteriet är tomt, alltså tills $E(t) = 0$:

$$
0 = 60 - 2t
$$

Vi adderar $2t$ i båda led:

$$
0 \mathbin{\mathbf{+}} \mathbf{2}\boldsymbol{t} = 60 - 2t \mathbin{\mathbf{+}} \mathbf{2}\boldsymbol{t}
$$

$$
2t = 60
$$

Vi dividerar båda led med 2:

$$
\dfrac{2t}{\mathbf{2}} = \dfrac{60}{\mathbf{2}}
$$

$$
t = 30
$$

**Svar:** $0 \leq t \leq 30$

**c)** Energin är som störst från början och minskar sedan ned till 0:

$$
E(0) = 60 - 2 \cdot 0 = 60
$$

$$
E(30) = 60 - 2 \cdot 30 = 0
$$

**Svar:** $0 \leq E(t) \leq 60$
:::
:::

::: variant frisor
**Salongens ångapparat för hårinpackningar fylls med 750 ml vatten och använder 25 ml per minut. Mängden vatten i milliliter efter $t$ minuter är $V(t) = 750 - 25t$. Formeln gäller tills apparaten är tom.<br>a)&nbsp;Beräkna $V(10)$ och förklara vad svaret betyder.<br>b)&nbsp;Ange funktionens definitionsmängd.<br>c)&nbsp;Ange funktionens värdemängd.**

::: handskrift
typ: ma2a-defmangd
variant: frisor
:::

::: textlosning
**a)** Vi sätter in $t = 10$ i formeln:

$$
V(10) = 750 - 25 \cdot 10 = 750 - 250 = 500
$$

**Svar:** $V(10) = 500$. Efter 10 minuter finns 500 ml vatten kvar.

**b)** Tiden kan inte vara negativ, så $t$ är minst 0. Formeln gäller tills apparaten är tom, alltså tills $V(t) = 0$:

$$
0 = 750 - 25t
$$

Vi adderar $25t$ i båda led:

$$
0 \mathbin{\mathbf{+}} \mathbf{25}\boldsymbol{t} = 750 - 25t \mathbin{\mathbf{+}} \mathbf{25}\boldsymbol{t}
$$

$$
25t = 750
$$

Vi dividerar båda led med 25:

$$
\dfrac{25t}{\mathbf{25}} = \dfrac{750}{\mathbf{25}}
$$

$$
t = 30
$$

**Svar:** $0 \leq t \leq 30$

**c)** Mängden vatten är som störst från början och minskar sedan ned till 0:

$$
V(0) = 750 - 25 \cdot 0 = 750
$$

$$
V(30) = 750 - 25 \cdot 30 = 0
$$

**Svar:** $0 \leq V(t) \leq 750$
:::
:::

::: variant handel
**En ny kvittorulle är 80 m lång. Kassan använder 5 m papper per timme. Längden i meter som finns kvar efter $t$ timmar är $L(t) = 80 - 5t$. Formeln gäller tills rullen är slut.<br>a)&nbsp;Beräkna $L(6)$ och förklara vad svaret betyder.<br>b)&nbsp;Ange funktionens definitionsmängd.<br>c)&nbsp;Ange funktionens värdemängd.**

::: handskrift
typ: ma2a-defmangd
variant: handel
:::

::: textlosning
**a)** Vi sätter in $t = 6$ i formeln:

$$
L(6) = 80 - 5 \cdot 6 = 80 - 30 = 50
$$

**Svar:** $L(6) = 50$. Efter 6 timmar finns 50 m papper kvar.

**b)** Tiden kan inte vara negativ, så $t$ är minst 0. Formeln gäller tills rullen är slut, alltså tills $L(t) = 0$:

$$
0 = 80 - 5t
$$

Vi adderar $5t$ i båda led:

$$
0 \mathbin{\mathbf{+}} \mathbf{5}\boldsymbol{t} = 80 - 5t \mathbin{\mathbf{+}} \mathbf{5}\boldsymbol{t}
$$

$$
5t = 80
$$

Vi dividerar båda led med 5:

$$
\dfrac{5t}{\mathbf{5}} = \dfrac{80}{\mathbf{5}}
$$

$$
t = 16
$$

**Svar:** $0 \leq t \leq 16$

**c)** Längden är som störst från början och minskar sedan ned till 0:

$$
L(0) = 80 - 5 \cdot 0 = 80
$$

$$
L(16) = 80 - 5 \cdot 16 = 0
$$

**Svar:** $0 \leq L(t) \leq 80$
:::
:::

::: variant hotell
**Hotellets pool ska rengöras. Den innehåller 120 m³ vatten och töms med 10 m³ per timme. Mängden vatten i kubikmeter efter $t$ timmar är $V(t) = 120 - 10t$. Formeln gäller tills poolen är tom.<br>a)&nbsp;Beräkna $V(7)$ och förklara vad svaret betyder.<br>b)&nbsp;Ange funktionens definitionsmängd.<br>c)&nbsp;Ange funktionens värdemängd.**

::: handskrift
typ: ma2a-defmangd
variant: hotell
:::

::: textlosning
**a)** Vi sätter in $t = 7$ i formeln:

$$
V(7) = 120 - 10 \cdot 7 = 120 - 70 = 50
$$

**Svar:** $V(7) = 50$. Efter 7 timmar finns 50 m³ vatten kvar.

**b)** Tiden kan inte vara negativ, så $t$ är minst 0. Formeln gäller tills poolen är tom, alltså tills $V(t) = 0$:

$$
0 = 120 - 10t
$$

Vi adderar $10t$ i båda led:

$$
0 \mathbin{\mathbf{+}} \mathbf{10}\boldsymbol{t} = 120 - 10t \mathbin{\mathbf{+}} \mathbf{10}\boldsymbol{t}
$$

$$
10t = 120
$$

Vi dividerar båda led med 10:

$$
\dfrac{10t}{\mathbf{10}} = \dfrac{120}{\mathbf{10}}
$$

$$
t = 12
$$

**Svar:** $0 \leq t \leq 12$

**c)** Mängden vatten är som störst från början och minskar sedan ned till 0:

$$
V(0) = 120 - 10 \cdot 0 = 120
$$

$$
V(12) = 120 - 10 \cdot 12 = 0
$$

**Svar:** $0 \leq V(t) \leq 120$
:::
:::

::: variant industri
**En rulle med 300 m plåt matas in i en press med 20 m per minut. Längden i meter som finns kvar på rullen efter $t$ minuter är $L(t) = 300 - 20t$. Formeln gäller tills rullen är slut.<br>a)&nbsp;Beräkna $L(4)$ och förklara vad svaret betyder.<br>b)&nbsp;Ange funktionens definitionsmängd.<br>c)&nbsp;Ange funktionens värdemängd.**

::: handskrift
typ: ma2a-defmangd
variant: industri
:::

::: textlosning
**a)** Vi sätter in $t = 4$ i formeln:

$$
L(4) = 300 - 20 \cdot 4 = 300 - 80 = 220
$$

**Svar:** $L(4) = 220$. Efter 4 minuter finns 220 m plåt kvar på rullen.

**b)** Tiden kan inte vara negativ, så $t$ är minst 0. Formeln gäller tills rullen är slut, alltså tills $L(t) = 0$:

$$
0 = 300 - 20t
$$

Vi adderar $20t$ i båda led:

$$
0 \mathbin{\mathbf{+}} \mathbf{20}\boldsymbol{t} = 300 - 20t \mathbin{\mathbf{+}} \mathbf{20}\boldsymbol{t}
$$

$$
20t = 300
$$

Vi dividerar båda led med 20:

$$
\dfrac{20t}{\mathbf{20}} = \dfrac{300}{\mathbf{20}}
$$

$$
t = 15
$$

**Svar:** $0 \leq t \leq 15$

**c)** Längden är som störst från början och minskar sedan ned till 0:

$$
L(0) = 300 - 20 \cdot 0 = 300
$$

$$
L(15) = 300 - 20 \cdot 15 = 0
$$

**Svar:** $0 \leq L(t) \leq 300$
:::
:::

::: variant natur
**En såmaskin fylls med 900 kg utsäde och sår 180 kg per hektar. Mängden utsäde i kilogram som finns kvar efter $x$ hektar är $U(x) = 900 - 180x$. Formeln gäller tills maskinen är tom.<br>a)&nbsp;Beräkna $U(2)$ och förklara vad svaret betyder.<br>b)&nbsp;Ange funktionens definitionsmängd.<br>c)&nbsp;Ange funktionens värdemängd.**

::: handskrift
typ: ma2a-defmangd
variant: natur
:::

::: textlosning
**a)** Vi sätter in $x = 2$ i formeln:

$$
U(2) = 900 - 180 \cdot 2 = 900 - 360 = 540
$$

**Svar:** $U(2) = 540$. Efter 2 hektar finns 540 kg utsäde kvar.

**b)** Antalet hektar kan inte vara negativt, så $x$ är minst 0. Formeln gäller tills maskinen är tom, alltså tills $U(x) = 0$:

$$
0 = 900 - 180x
$$

Vi adderar $180x$ i båda led:

$$
0 \mathbin{\mathbf{+}} \mathbf{180}\boldsymbol{x} = 900 - 180x \mathbin{\mathbf{+}} \mathbf{180}\boldsymbol{x}
$$

$$
180x = 900
$$

Vi dividerar båda led med 180:

$$
\dfrac{180x}{\mathbf{180}} = \dfrac{900}{\mathbf{180}}
$$

$$
x = 5
$$

**Svar:** $0 \leq x \leq 5$

**c)** Mängden utsäde är som störst från början och minskar sedan ned till 0:

$$
U(0) = 900 - 180 \cdot 0 = 900
$$

$$
U(5) = 900 - 180 \cdot 5 = 0
$$

**Svar:** $0 \leq U(x) \leq 900$
:::
:::

::: variant restaurang
**Värmarna på en uteservering har 20 kg gasol och använder 2 kg per timme. Mängden gasol i kilogram efter $t$ timmar är $G(t) = 20 - 2t$. Formeln gäller tills gasolen är slut.<br>a)&nbsp;Beräkna $G(4)$ och förklara vad svaret betyder.<br>b)&nbsp;Ange funktionens definitionsmängd.<br>c)&nbsp;Ange funktionens värdemängd.**

::: handskrift
typ: ma2a-defmangd
variant: restaurang
:::

::: textlosning
**a)** Vi sätter in $t = 4$ i formeln:

$$
G(4) = 20 - 2 \cdot 4 = 20 - 8 = 12
$$

**Svar:** $G(4) = 12$. Efter 4 timmar finns 12 kg gasol kvar.

**b)** Tiden kan inte vara negativ, så $t$ är minst 0. Formeln gäller tills gasolen är slut, alltså tills $G(t) = 0$:

$$
0 = 20 - 2t
$$

Vi adderar $2t$ i båda led:

$$
0 \mathbin{\mathbf{+}} \mathbf{2}\boldsymbol{t} = 20 - 2t \mathbin{\mathbf{+}} \mathbf{2}\boldsymbol{t}
$$

$$
2t = 20
$$

Vi dividerar båda led med 2:

$$
\dfrac{2t}{\mathbf{2}} = \dfrac{20}{\mathbf{2}}
$$

$$
t = 10
$$

**Svar:** $0 \leq t \leq 10$

**c)** Mängden gasol är som störst från början och minskar sedan ned till 0:

$$
G(0) = 20 - 2 \cdot 0 = 20
$$

$$
G(10) = 20 - 2 \cdot 10 = 0
$$

**Svar:** $0 \leq G(t) \leq 20$
:::
:::

::: variant vvs
**Ett värmesystem med 200 liter vatten ska tömmas. Det rinner ut 8 liter per minut. Mängden vatten i liter efter $t$ minuter är $V(t) = 200 - 8t$. Formeln gäller tills systemet är tomt.<br>a)&nbsp;Beräkna $V(10)$ och förklara vad svaret betyder.<br>b)&nbsp;Ange funktionens definitionsmängd.<br>c)&nbsp;Ange funktionens värdemängd.**

::: handskrift
typ: ma2a-defmangd
variant: vvs
:::

::: textlosning
**a)** Vi sätter in $t = 10$ i formeln:

$$
V(10) = 200 - 8 \cdot 10 = 200 - 80 = 120
$$

**Svar:** $V(10) = 120$. Efter 10 minuter finns 120 liter vatten kvar.

**b)** Tiden kan inte vara negativ, så $t$ är minst 0. Formeln gäller tills systemet är tomt, alltså tills $V(t) = 0$:

$$
0 = 200 - 8t
$$

Vi adderar $8t$ i båda led:

$$
0 \mathbin{\mathbf{+}} \mathbf{8}\boldsymbol{t} = 200 - 8t \mathbin{\mathbf{+}} \mathbf{8}\boldsymbol{t}
$$

$$
8t = 200
$$

Vi dividerar båda led med 8:

$$
\dfrac{8t}{\mathbf{8}} = \dfrac{200}{\mathbf{8}}
$$

$$
t = 25
$$

**Svar:** $0 \leq t \leq 25$

**c)** Mängden vatten är som störst från början och minskar sedan ned till 0:

$$
V(0) = 200 - 8 \cdot 0 = 200
$$

$$
V(25) = 200 - 8 \cdot 25 = 0
$$

**Svar:** $0 \leq V(t) \leq 200$
:::
:::

::: variant vard
**En syrgasflaska innehåller 400 liter syrgas. En patient får 4 liter per minut. Mängden syrgas i liter efter $t$ minuter är $S(t) = 400 - 4t$. Formeln gäller tills flaskan är tom.<br>a)&nbsp;Beräkna $S(30)$ och förklara vad svaret betyder.<br>b)&nbsp;Ange funktionens definitionsmängd.<br>c)&nbsp;Ange funktionens värdemängd.**

::: handskrift
typ: ma2a-defmangd
variant: vard
:::

::: textlosning
**a)** Vi sätter in $t = 30$ i formeln:

$$
S(30) = 400 - 4 \cdot 30 = 400 - 120 = 280
$$

**Svar:** $S(30) = 280$. Efter 30 minuter finns 280 liter syrgas kvar.

**b)** Tiden kan inte vara negativ, så $t$ är minst 0. Formeln gäller tills flaskan är tom, alltså tills $S(t) = 0$:

$$
0 = 400 - 4t
$$

Vi adderar $4t$ i båda led:

$$
0 \mathbin{\mathbf{+}} \mathbf{4}\boldsymbol{t} = 400 - 4t \mathbin{\mathbf{+}} \mathbf{4}\boldsymbol{t}
$$

$$
4t = 400
$$

Vi dividerar båda led med 4:

$$
\dfrac{4t}{\mathbf{4}} = \dfrac{400}{\mathbf{4}}
$$

$$
t = 100
$$

**Svar:** $0 \leq t \leq 100$

**c)** Mängden syrgas är som störst från början och minskar sedan ned till 0:

$$
S(0) = 400 - 4 \cdot 0 = 400
$$

$$
S(100) = 400 - 4 \cdot 100 = 0
$$

**Svar:** $0 \leq S(t) \leq 400$
:::
:::
:::

::: sammanfattning "Sammanfattning"
::: sampunkt "Funktionsvärde"
- $f(4)$: sätt in $x = 4$.
- Sätt negativa tal inom parentes: $f(-1) = (-1)^2 - 5 \cdot (-1) = 6$.
- $f(4) = -4$ betyder att grafen går genom $(4, -4)$.
:::

::: sampunkt "Sätta in ett uttryck"
- Det inom parentesen sätts in i stället för $x$.
- Med $f(x) = 5x - 2$ blir $f(a + 1) = 5(a + 1) - 2 = 5a + 3$.
:::

::: sampunkt "Definitionsmängd"
- Alla värden på $x$ som får sättas in.
- Läs av på *x*-axeln: $1 \leq x < 6$.
- I verkligheten finns gränser. En tid är minst 0.
:::

::: sampunkt "Värdemängd"
- Alla värden på $y$ som funktionen kan ge.
- Läs av på *y*-axeln, från lägsta till högsta stället.
- Ifylld ring är med ($\leq$), tom ring är inte med ($<$).
:::
:::
