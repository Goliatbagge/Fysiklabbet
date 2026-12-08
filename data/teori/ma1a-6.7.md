---
id: ma1a-6.7
title: Linjär eller exponentiell modell?
course: Matematik nivå 1a
chapter: Funktioner och modeller
chapterNumber: 6
section: '6.7'
---

# Linjär eller exponentiell modell?

En **modell** är en formel som beskriver hur något förändras. Med en modell
kan man göra en **prognos**, alltså räkna ut hur det kan bli i framtiden.
Men då måste man välja rätt sorts modell, och komma ihåg att verkligheten
inte alltid följer formeln.

## Två sorters förändring

::: formel "Linjär eller exponentiell?"
- **Linjär modell**, $y = kx + m$: $y$ ändras med **lika mycket** i varje steg. Skillnaden mellan två värden i rad är alltid densamma.
- **Exponentiell modell**, $y = C \cdot a^x$: $y$ ändras med **samma procent** i varje steg. Kvoten mellan två värden i rad är alltid densamma.
:::

Figuren visar två modeller som båda börjar i 100. Den linjära ökar med 20
i varje steg. Den exponentiella ökar med 15 %, alltså bara 15 i första
steget. I början ligger den linjära högst, men den exponentiella ökar mer
och mer och går till slut förbi.

::: figur
<svg viewBox="-29 -29 401 322" width="544" height="437" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="Två grafer som båda börjar i 100. Den röda linjära grafen ökar med 20 per steg och når 300 vid x lika med 10. Den blå exponentiella grafen ökar med 15 procent per steg. Den ligger först under den linjära, går förbi den nära x lika med 5 och når ungefär 405 vid x lika med 10."><line x1="0.0" y1="0.0" x2="0.0" y2="252.0" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="34.0" y1="0.0" x2="34.0" y2="252.0" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="68.0" y1="0.0" x2="68.0" y2="252.0" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="102.0" y1="0.0" x2="102.0" y2="252.0" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="136.0" y1="0.0" x2="136.0" y2="252.0" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="170.0" y1="0.0" x2="170.0" y2="252.0" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="204.0" y1="0.0" x2="204.0" y2="252.0" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="238.0" y1="0.0" x2="238.0" y2="252.0" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="272.0" y1="0.0" x2="272.0" y2="252.0" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="306.0" y1="0.0" x2="306.0" y2="252.0" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="340.0" y1="0.0" x2="340.0" y2="252.0" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0.0" y1="252.0" x2="340.0" y2="252.0" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0.0" y1="240.0" x2="340.0" y2="240.0" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0.0" y1="228.0" x2="340.0" y2="228.0" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0.0" y1="216.0" x2="340.0" y2="216.0" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0.0" y1="204.0" x2="340.0" y2="204.0" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0.0" y1="192.0" x2="340.0" y2="192.0" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0.0" y1="180.0" x2="340.0" y2="180.0" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0.0" y1="168.0" x2="340.0" y2="168.0" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0.0" y1="156.0" x2="340.0" y2="156.0" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0.0" y1="144.0" x2="340.0" y2="144.0" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0.0" y1="132.0" x2="340.0" y2="132.0" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0.0" y1="120.0" x2="340.0" y2="120.0" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0.0" y1="108.0" x2="340.0" y2="108.0" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0.0" y1="96.0" x2="340.0" y2="96.0" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0.0" y1="84.0" x2="340.0" y2="84.0" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0.0" y1="72.0" x2="340.0" y2="72.0" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0.0" y1="60.0" x2="340.0" y2="60.0" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0.0" y1="48.0" x2="340.0" y2="48.0" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0.0" y1="36.0" x2="340.0" y2="36.0" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0.0" y1="24.0" x2="340.0" y2="24.0" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0.0" y1="12.0" x2="340.0" y2="12.0" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0.0" y1="0.0" x2="340.0" y2="0.0" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0.0" y1="252.0" x2="360.4" y2="252.0" stroke="#1f2530" stroke-width="1.6"/><polygon points="368.4,252.0 358.4,247.5 358.4,256.5" fill="#1f2530"/><line x1="0.0" y1="252.0" x2="0.0" y2="-7.2" stroke="#1f2530" stroke-width="1.6"/><polygon points="0.0,-15.2 -4.5,-5.2 4.5,-5.2" fill="#1f2530"/><text x="368.4" y="286.0" font-size="14" text-anchor="end" fill="#1f2530"><tspan font-style="italic">x</tspan></text><text x="9.0" y="-13.2" font-size="14" text-anchor="start" fill="#1f2530"><tspan font-style="italic">y</tspan></text><text x="68.0" y="268.0" font-size="12" text-anchor="middle" fill="#1f2530">2</text><text x="136.0" y="268.0" font-size="12" text-anchor="middle" fill="#1f2530">4</text><text x="204.0" y="268.0" font-size="12" text-anchor="middle" fill="#1f2530">6</text><text x="272.0" y="268.0" font-size="12" text-anchor="middle" fill="#1f2530">8</text><text x="340.0" y="268.0" font-size="12" text-anchor="middle" fill="#1f2530">10</text><text x="-6.0" y="196.0" font-size="12" text-anchor="end" fill="#1f2530">100</text><text x="-6.0" y="136.0" font-size="12" text-anchor="end" fill="#1f2530">200</text><text x="-6.0" y="76.0" font-size="12" text-anchor="end" fill="#1f2530">300</text><text x="-6.0" y="16.0" font-size="12" text-anchor="end" fill="#1f2530">400</text><path d="M0.0 192.0 L340.0 72.0" fill="none" stroke="#c0392b" stroke-width="2.2" stroke-linejoin="round"/><path d="M0.0 192.0 L3.0 191.3 L6.0 190.5 L8.9 189.8 L11.9 189.0 L14.9 188.2 L17.9 187.4 L20.9 186.6 L23.9 185.8 L26.8 185.0 L29.8 184.2 L32.8 183.3 L35.8 182.5 L38.8 181.6 L41.8 180.8 L44.7 179.9 L47.7 179.0 L50.7 178.1 L53.7 177.2 L56.7 176.3 L59.6 175.3 L62.6 174.4 L65.6 173.4 L68.6 172.5 L71.6 171.5 L74.6 170.5 L77.5 169.5 L80.5 168.5 L83.5 167.4 L86.5 166.4 L89.5 165.3 L92.5 164.3 L95.4 163.2 L98.4 162.1 L101.4 161.0 L104.4 159.8 L107.4 158.7 L110.4 157.6 L113.3 156.4 L116.3 155.2 L119.3 154.0 L122.3 152.8 L125.3 151.6 L128.2 150.4 L131.2 149.1 L134.2 147.8 L137.2 146.5 L140.2 145.2 L143.2 143.9 L146.1 142.6 L149.1 141.2 L152.1 139.9 L155.1 138.5 L158.1 137.1 L161.1 135.7 L164.0 134.2 L167.0 132.8 L170.0 131.3 L173.0 129.8 L176.0 128.3 L178.9 126.8 L181.9 125.3 L184.9 123.7 L187.9 122.1 L190.9 120.5 L193.9 118.9 L196.8 117.2 L199.8 115.6 L202.8 113.9 L205.8 112.2 L208.8 110.5 L211.8 108.7 L214.7 107.0 L217.7 105.2 L220.7 103.4 L223.7 101.5 L226.7 99.7 L229.6 97.8 L232.6 95.9 L235.6 94.0 L238.6 92.0 L241.6 90.0 L244.6 88.0 L247.5 86.0 L250.5 84.0 L253.5 81.9 L256.5 79.8 L259.5 77.7 L262.5 75.5 L265.4 73.3 L268.4 71.1 L271.4 68.9 L274.4 66.6 L277.4 64.4 L280.4 62.0 L283.3 59.7 L286.3 57.3 L289.3 54.9 L292.3 52.5 L295.3 50.0 L298.2 47.5 L301.2 45.0 L304.2 42.5 L307.2 39.9 L310.2 37.3 L313.2 34.6 L316.1 31.9 L319.1 29.2 L322.1 26.5 L325.1 23.7 L328.1 20.9 L331.1 18.0 L334.0 15.1 L337.0 12.2 L340.0 9.3" fill="none" stroke="#2563c9" stroke-width="2.2" stroke-linejoin="round"/><circle cx="340.0" cy="72.0" r="3.6" fill="#c0392b"/><text x="334.0" y="90.0" font-size="13" text-anchor="end" fill="#1f2530">Linjär</text><circle cx="340.0" cy="9.3" r="3.6" fill="#2563c9"/><text x="332.0" y="11.3" font-size="13" text-anchor="end" fill="#1f2530">Exponentiell</text></svg>
:::

::: exempel "Exempel 1 — Vilken sorts förändring?"
hjälpmedel: utan
**Avgör om ökningen i tabell A och i tabell B är linjär eller exponentiell, och skriv en formel för $y$.**

**Tabell A**

| $x$ | $0$ | $1$ | $2$ | $3$ |
|---|---|---|---|---|
| $y$ | $200$ | $230$ | $260$ | $290$ |

**Tabell B**

| $x$ | $0$ | $1$ | $2$ | $3$ |
|---|---|---|---|---|
| $y$ | $200$ | $240$ | $288$ | $345{,}6$ |

::: handskrift
typ: ma1a-linexp
:::

::: textlosning
**Tabell A.** Vi räknar skillnaden mellan två värden i rad:

$$ 230 - 200 = 30 \qquad 260 - 230 = 30 \qquad 290 - 260 = 30 $$

$y$ ökar med 30 i varje steg. Det är linjärt med $k = 30$ och $m = 200$.

**Svar:** Linjär, $y = 30x + 200$

**Tabell B.** Skillnaderna är 40 och 48, alltså inte lika. Vi räknar kvoten mellan två värden i rad:

$$ \dfrac{240}{200} = 1{,}2 \qquad \dfrac{288}{240} = 1{,}2 \qquad \dfrac{345{,}6}{288} = 1{,}2 $$

$y$ multipliceras med 1,2 i varje steg. Det är exponentiellt med $C = 200$ och $a = 1{,}2$.

**Svar:** Exponentiell, $y = 200 \cdot 1{,}2^x$
:::
:::

## Jämföra två modeller

::: exempel "Exempel 2 — Lika mycket eller samma procent?"
hjälpmedel: räknare
::: variant standard
**Hugo får två jobberbjudanden med samma ingångslön, 26 000 kr i månaden. På jobb A höjs lönen med 700 kr varje år. På jobb B höjs lönen med 2,5 % varje år.<br>a) Skriv en formel för månadslönen $y$ kr efter $x$ år enligt A och enligt B.<br>b) Vilket jobb ger högst lön efter 4 år?<br>c) Vilket jobb ger högst lön efter 10 år?**

::: handskrift
typ: ma1a-modeller
variant: standard
:::

::: textlosning
**a)** Enligt A ökar $y$ med lika mycket varje gång, 700. Det är en linjär modell med $k = 700$ och $m = 26\,000$. Enligt B ökar $y$ med samma procent varje gång. Det är en exponentiell modell med förändringsfaktorn $a = 1{,}025$.

$$ \text{A: } y = 700x + 26\,000 $$

$$ \text{B: } y = 26\,000 \cdot 1{,}025^x $$

**Svar:** A: $y = 700x + 26\,000$&emsp;&emsp;B: $y = 26\,000 \cdot 1{,}025^x$

**b)** Vi sätter in $x = 4$ i båda formlerna:

$$ \text{A: } y = 700 \cdot 4 + 26\,000 = 28\,800 $$

$$ \text{B: } y = 26\,000 \cdot 1{,}025^4 \approx 28\,699 $$

**Svar:** Jobb A ger högst lön efter 4 år.

**c)** Vi sätter in $x = 10$:

$$ \text{A: } y = 700 \cdot 10 + 26\,000 = 33\,000 $$

$$ \text{B: } y = 26\,000 \cdot 1{,}025^{10} \approx 33\,282 $$

**Svar:** Jobb B ger högst lön efter 10 år.

I början ökar A mest. Men procentökningen i B räknas på ett värde som hela tiden blir större, så till slut går B förbi A.
:::
:::

::: variant barn
**Elias är fritidsledare och får två jobberbjudanden med samma ingångslön, 27 500 kr i månaden. På jobb A höjs lönen med 750 kr varje år. På jobb B höjs lönen med 2,5 % varje år.<br>a) Skriv en formel för månadslönen $y$ kr efter $x$ år enligt A och enligt B.<br>b) Vilket jobb ger högst lön efter 4 år?<br>c) Vilket jobb ger högst lön efter 10 år?**

::: handskrift
typ: ma1a-modeller
variant: barn
:::

::: textlosning
**a)** Enligt A ökar $y$ med lika mycket varje gång, 750. Det är en linjär modell med $k = 750$ och $m = 27\,500$. Enligt B ökar $y$ med samma procent varje gång. Det är en exponentiell modell med förändringsfaktorn $a = 1{,}025$.

$$ \text{A: } y = 750x + 27\,500 $$

$$ \text{B: } y = 27\,500 \cdot 1{,}025^x $$

**Svar:** A: $y = 750x + 27\,500$&emsp;&emsp;B: $y = 27\,500 \cdot 1{,}025^x$

**b)** Vi sätter in $x = 4$ i båda formlerna:

$$ \text{A: } y = 750 \cdot 4 + 27\,500 = 30\,500 $$

$$ \text{B: } y = 27\,500 \cdot 1{,}025^4 \approx 30\,355 $$

**Svar:** Jobb A ger högst lön efter 4 år.

**c)** Vi sätter in $x = 10$:

$$ \text{A: } y = 750 \cdot 10 + 27\,500 = 35\,000 $$

$$ \text{B: } y = 27\,500 \cdot 1{,}025^{10} \approx 35\,202 $$

**Svar:** Jobb B ger högst lön efter 10 år.

I början ökar A mest. Men procentökningen i B räknas på ett värde som hela tiden blir större, så till slut går B förbi A.
:::
:::

::: variant bygg
**Sofia är snickare och får två jobberbjudanden med samma ingångslön, 31 000 kr i månaden. På jobb A höjs lönen med 850 kr varje år. På jobb B höjs lönen med 2,5 % varje år.<br>a) Skriv en formel för månadslönen $y$ kr efter $x$ år enligt A och enligt B.<br>b) Vilket jobb ger högst lön efter 4 år?<br>c) Vilket jobb ger högst lön efter 10 år?**

::: handskrift
typ: ma1a-modeller
variant: bygg
:::

::: textlosning
**a)** Enligt A ökar $y$ med lika mycket varje gång, 850. Det är en linjär modell med $k = 850$ och $m = 31\,000$. Enligt B ökar $y$ med samma procent varje gång. Det är en exponentiell modell med förändringsfaktorn $a = 1{,}025$.

$$ \text{A: } y = 850x + 31\,000 $$

$$ \text{B: } y = 31\,000 \cdot 1{,}025^x $$

**Svar:** A: $y = 850x + 31\,000$&emsp;&emsp;B: $y = 31\,000 \cdot 1{,}025^x$

**b)** Vi sätter in $x = 4$ i båda formlerna:

$$ \text{A: } y = 850 \cdot 4 + 31\,000 = 34\,400 $$

$$ \text{B: } y = 31\,000 \cdot 1{,}025^4 \approx 34\,218 $$

**Svar:** Jobb A ger högst lön efter 4 år.

**c)** Vi sätter in $x = 10$:

$$ \text{A: } y = 850 \cdot 10 + 31\,000 = 39\,500 $$

$$ \text{B: } y = 31\,000 \cdot 1{,}025^{10} \approx 39\,683 $$

**Svar:** Jobb B ger högst lön efter 10 år.

I början ökar A mest. Men procentökningen i B räknas på ett värde som hela tiden blir större, så till slut går B förbi A.
:::
:::

::: variant el
**Ett elnätsföretag gör två prognoser för en laddstation. I dag laddas 40 bilar per dag. Enligt prognos A ökar antalet med 6 per år. Enligt prognos B ökar antalet med 12 % per år.<br>a) Skriv en formel för antalet laddningar $y$ per dag efter $x$ år enligt A och enligt B.<br>b) Vilken prognos ger flest laddningar efter 3 år?<br>c) Vilken prognos ger flest laddningar efter 8 år?**

::: handskrift
typ: ma1a-modeller
variant: el
:::

::: textlosning
**a)** Enligt A ökar $y$ med lika mycket varje gång, 6. Det är en linjär modell med $k = 6$ och $m = 40$. Enligt B ökar $y$ med samma procent varje gång. Det är en exponentiell modell med förändringsfaktorn $a = 1{,}12$.

$$ \text{A: } y = 6x + 40 $$

$$ \text{B: } y = 40 \cdot 1{,}12^x $$

**Svar:** A: $y = 6x + 40$&emsp;&emsp;B: $y = 40 \cdot 1{,}12^x$

**b)** Vi sätter in $x = 3$ i båda formlerna:

$$ \text{A: } y = 6 \cdot 3 + 40 = 58 $$

$$ \text{B: } y = 40 \cdot 1{,}12^3 \approx 56 $$

**Svar:** Prognos A ger flest laddningar efter 3 år.

**c)** Vi sätter in $x = 8$:

$$ \text{A: } y = 6 \cdot 8 + 40 = 88 $$

$$ \text{B: } y = 40 \cdot 1{,}12^8 \approx 99 $$

**Svar:** Prognos B ger flest laddningar efter 8 år.

I början ökar A mest. Men procentökningen i B räknas på ett värde som hela tiden blir större, så till slut går B förbi A.
:::
:::

::: variant fordon
**Amir är lastbilschaufför och får två jobberbjudanden med samma ingångslön, 30 000 kr i månaden. På jobb A höjs lönen med 800 kr varje år. På jobb B höjs lönen med 2,5 % varje år.<br>a) Skriv en formel för månadslönen $y$ kr efter $x$ år enligt A och enligt B.<br>b) Vilket jobb ger högst lön efter 4 år?<br>c) Vilket jobb ger högst lön efter 10 år?**

::: handskrift
typ: ma1a-modeller
variant: fordon
:::

::: textlosning
**a)** Enligt A ökar $y$ med lika mycket varje gång, 800. Det är en linjär modell med $k = 800$ och $m = 30\,000$. Enligt B ökar $y$ med samma procent varje gång. Det är en exponentiell modell med förändringsfaktorn $a = 1{,}025$.

$$ \text{A: } y = 800x + 30\,000 $$

$$ \text{B: } y = 30\,000 \cdot 1{,}025^x $$

**Svar:** A: $y = 800x + 30\,000$&emsp;&emsp;B: $y = 30\,000 \cdot 1{,}025^x$

**b)** Vi sätter in $x = 4$ i båda formlerna:

$$ \text{A: } y = 800 \cdot 4 + 30\,000 = 33\,200 $$

$$ \text{B: } y = 30\,000 \cdot 1{,}025^4 \approx 33\,114 $$

**Svar:** Jobb A ger högst lön efter 4 år.

**c)** Vi sätter in $x = 10$:

$$ \text{A: } y = 800 \cdot 10 + 30\,000 = 38\,000 $$

$$ \text{B: } y = 30\,000 \cdot 1{,}025^{10} \approx 38\,403 $$

**Svar:** Jobb B ger högst lön efter 10 år.

I början ökar A mest. Men procentökningen i B räknas på ett värde som hela tiden blir större, så till slut går B förbi A.
:::
:::

::: variant frisor
**En salong har 120 stamkunder. Ägaren gör två prognoser. Enligt prognos A ökar antalet med 15 stamkunder per år. Enligt prognos B ökar antalet med 10 % per år.<br>a) Skriv en formel för antalet stamkunder $y$ efter $x$ år enligt A och enligt B.<br>b) Vilken prognos ger flest stamkunder efter 2 år?<br>c) Vilken prognos ger flest stamkunder efter 6 år?**

::: handskrift
typ: ma1a-modeller
variant: frisor
:::

::: textlosning
**a)** Enligt A ökar $y$ med lika mycket varje gång, 15. Det är en linjär modell med $k = 15$ och $m = 120$. Enligt B ökar $y$ med samma procent varje gång. Det är en exponentiell modell med förändringsfaktorn $a = 1{,}1$.

$$ \text{A: } y = 15x + 120 $$

$$ \text{B: } y = 120 \cdot 1{,}1^x $$

**Svar:** A: $y = 15x + 120$&emsp;&emsp;B: $y = 120 \cdot 1{,}1^x$

**b)** Vi sätter in $x = 2$ i båda formlerna:

$$ \text{A: } y = 15 \cdot 2 + 120 = 150 $$

$$ \text{B: } y = 120 \cdot 1{,}1^2 \approx 145 $$

**Svar:** Prognos A ger flest stamkunder efter 2 år.

**c)** Vi sätter in $x = 6$:

$$ \text{A: } y = 15 \cdot 6 + 120 = 210 $$

$$ \text{B: } y = 120 \cdot 1{,}1^6 \approx 213 $$

**Svar:** Prognos B ger flest stamkunder efter 6 år.

I början ökar A mest. Men procentökningen i B räknas på ett värde som hela tiden blir större, så till slut går B förbi A.
:::
:::

::: variant handel
**En butik säljer för 50 000 kr i månaden på nätet. Enligt prognos A ökar försäljningen med 6 000 kr per månad. Enligt prognos B ökar den med 10 % per månad.<br>a) Skriv en formel för försäljningen $y$ kr per månad efter $x$ månader enligt A och enligt B.<br>b) Vilken prognos ger störst försäljning efter 3 månader?<br>c) Vilken prognos ger störst försäljning efter 8 månader?**

::: handskrift
typ: ma1a-modeller
variant: handel
:::

::: textlosning
**a)** Enligt A ökar $y$ med lika mycket varje gång, 6 000. Det är en linjär modell med $k = 6\,000$ och $m = 50\,000$. Enligt B ökar $y$ med samma procent varje gång. Det är en exponentiell modell med förändringsfaktorn $a = 1{,}1$.

$$ \text{A: } y = 6\,000x + 50\,000 $$

$$ \text{B: } y = 50\,000 \cdot 1{,}1^x $$

**Svar:** A: $y = 6\,000x + 50\,000$&emsp;&emsp;B: $y = 50\,000 \cdot 1{,}1^x$

**b)** Vi sätter in $x = 3$ i båda formlerna:

$$ \text{A: } y = 6\,000 \cdot 3 + 50\,000 = 68\,000 $$

$$ \text{B: } y = 50\,000 \cdot 1{,}1^3 \approx 66\,550 $$

**Svar:** Prognos A ger störst försäljning efter 3 månader.

**c)** Vi sätter in $x = 8$:

$$ \text{A: } y = 6\,000 \cdot 8 + 50\,000 = 98\,000 $$

$$ \text{B: } y = 50\,000 \cdot 1{,}1^8 \approx 107\,179 $$

**Svar:** Prognos B ger störst försäljning efter 8 månader.

I början ökar A mest. Men procentökningen i B räknas på ett värde som hela tiden blir större, så till slut går B förbi A.
:::
:::

::: variant hotell
**Ett hotell har 8 000 gästnätter per år. Enligt prognos A ökar antalet med 650 gästnätter per år. Enligt prognos B ökar antalet med 7 % per år.<br>a) Skriv en formel för antalet gästnätter $y$ per år efter $x$ år enligt A och enligt B.<br>b) Vilken prognos ger flest gästnätter efter 3 år?<br>c) Vilken prognos ger flest gästnätter efter 8 år?**

::: handskrift
typ: ma1a-modeller
variant: hotell
:::

::: textlosning
**a)** Enligt A ökar $y$ med lika mycket varje gång, 650. Det är en linjär modell med $k = 650$ och $m = 8\,000$. Enligt B ökar $y$ med samma procent varje gång. Det är en exponentiell modell med förändringsfaktorn $a = 1{,}07$.

$$ \text{A: } y = 650x + 8\,000 $$

$$ \text{B: } y = 8\,000 \cdot 1{,}07^x $$

**Svar:** A: $y = 650x + 8\,000$&emsp;&emsp;B: $y = 8\,000 \cdot 1{,}07^x$

**b)** Vi sätter in $x = 3$ i båda formlerna:

$$ \text{A: } y = 650 \cdot 3 + 8\,000 = 9\,950 $$

$$ \text{B: } y = 8\,000 \cdot 1{,}07^3 \approx 9\,800 $$

**Svar:** Prognos A ger flest gästnätter efter 3 år.

**c)** Vi sätter in $x = 8$:

$$ \text{A: } y = 650 \cdot 8 + 8\,000 = 13\,200 $$

$$ \text{B: } y = 8\,000 \cdot 1{,}07^8 \approx 13\,745 $$

**Svar:** Prognos B ger flest gästnätter efter 8 år.

I början ökar A mest. Men procentökningen i B räknas på ett värde som hela tiden blir större, så till slut går B förbi A.
:::
:::

::: variant industri
**En fabrik tillverkar 400 detaljer per dag. Produktionen ska effektiviseras. Enligt prognos A ökar antalet med 30 detaljer per dag varje år. Enligt prognos B ökar antalet med 7 % per år.<br>a) Skriv en formel för antalet detaljer $y$ per dag efter $x$ år enligt A och enligt B.<br>b) Vilken prognos ger flest detaljer efter 2 år?<br>c) Vilken prognos ger flest detaljer efter 6 år?**

::: handskrift
typ: ma1a-modeller
variant: industri
:::

::: textlosning
**a)** Enligt A ökar $y$ med lika mycket varje gång, 30. Det är en linjär modell med $k = 30$ och $m = 400$. Enligt B ökar $y$ med samma procent varje gång. Det är en exponentiell modell med förändringsfaktorn $a = 1{,}07$.

$$ \text{A: } y = 30x + 400 $$

$$ \text{B: } y = 400 \cdot 1{,}07^x $$

**Svar:** A: $y = 30x + 400$&emsp;&emsp;B: $y = 400 \cdot 1{,}07^x$

**b)** Vi sätter in $x = 2$ i båda formlerna:

$$ \text{A: } y = 30 \cdot 2 + 400 = 460 $$

$$ \text{B: } y = 400 \cdot 1{,}07^2 \approx 458 $$

**Svar:** Prognos A ger flest detaljer efter 2 år.

**c)** Vi sätter in $x = 6$:

$$ \text{A: } y = 30 \cdot 6 + 400 = 580 $$

$$ \text{B: } y = 400 \cdot 1{,}07^6 \approx 600 $$

**Svar:** Prognos B ger flest detaljer efter 6 år.

I början ökar A mest. Men procentökningen i B räknas på ett värde som hela tiden blir större, så till slut går B förbi A.
:::
:::

::: variant natur
**Det finns 150 vildsvin i ett viltvårdsområde. Enligt prognos A ökar antalet med 45 djur per år. Enligt prognos B ökar antalet med 20 % per år.<br>a) Skriv en formel för antalet vildsvin $y$ efter $x$ år enligt A och enligt B.<br>b) Vilken prognos ger flest vildsvin efter 2 år?<br>c) Vilken prognos ger flest vildsvin efter 6 år?**

::: handskrift
typ: ma1a-modeller
variant: natur
:::

::: textlosning
**a)** Enligt A ökar $y$ med lika mycket varje gång, 45. Det är en linjär modell med $k = 45$ och $m = 150$. Enligt B ökar $y$ med samma procent varje gång. Det är en exponentiell modell med förändringsfaktorn $a = 1{,}2$.

$$ \text{A: } y = 45x + 150 $$

$$ \text{B: } y = 150 \cdot 1{,}2^x $$

**Svar:** A: $y = 45x + 150$&emsp;&emsp;B: $y = 150 \cdot 1{,}2^x$

**b)** Vi sätter in $x = 2$ i båda formlerna:

$$ \text{A: } y = 45 \cdot 2 + 150 = 240 $$

$$ \text{B: } y = 150 \cdot 1{,}2^2 \approx 216 $$

**Svar:** Prognos A ger flest vildsvin efter 2 år.

**c)** Vi sätter in $x = 6$:

$$ \text{A: } y = 45 \cdot 6 + 150 = 420 $$

$$ \text{B: } y = 150 \cdot 1{,}2^6 \approx 448 $$

**Svar:** Prognos B ger flest vildsvin efter 6 år.

I början ökar A mest. Men procentökningen i B räknas på ett värde som hela tiden blir större, så till slut går B förbi A.
:::
:::

::: variant restaurang
**Lina är kock och får två jobberbjudanden med samma ingångslön, 27 000 kr i månaden. På jobb A höjs lönen med 750 kr varje år. På jobb B höjs lönen med 2,5 % varje år.<br>a) Skriv en formel för månadslönen $y$ kr efter $x$ år enligt A och enligt B.<br>b) Vilket jobb ger högst lön efter 4 år?<br>c) Vilket jobb ger högst lön efter 10 år?**

::: handskrift
typ: ma1a-modeller
variant: restaurang
:::

::: textlosning
**a)** Enligt A ökar $y$ med lika mycket varje gång, 750. Det är en linjär modell med $k = 750$ och $m = 27\,000$. Enligt B ökar $y$ med samma procent varje gång. Det är en exponentiell modell med förändringsfaktorn $a = 1{,}025$.

$$ \text{A: } y = 750x + 27\,000 $$

$$ \text{B: } y = 27\,000 \cdot 1{,}025^x $$

**Svar:** A: $y = 750x + 27\,000$&emsp;&emsp;B: $y = 27\,000 \cdot 1{,}025^x$

**b)** Vi sätter in $x = 4$ i båda formlerna:

$$ \text{A: } y = 750 \cdot 4 + 27\,000 = 30\,000 $$

$$ \text{B: } y = 27\,000 \cdot 1{,}025^4 \approx 29\,803 $$

**Svar:** Jobb A ger högst lön efter 4 år.

**c)** Vi sätter in $x = 10$:

$$ \text{A: } y = 750 \cdot 10 + 27\,000 = 34\,500 $$

$$ \text{B: } y = 27\,000 \cdot 1{,}025^{10} \approx 34\,562 $$

**Svar:** Jobb B ger högst lön efter 10 år.

I början ökar A mest. Men procentökningen i B räknas på ett värde som hela tiden blir större, så till slut går B förbi A.
:::
:::

::: variant vvs
**En villa betalar 20 000 kr per år för fjärrvärme. Enligt prognos A ökar kostnaden med 900 kr per år. Enligt prognos B ökar den med 4 % per år.<br>a) Skriv en formel för kostnaden $y$ kr per år efter $x$ år enligt A och enligt B.<br>b) Vilken prognos ger högst kostnad efter 3 år?<br>c) Vilken prognos ger högst kostnad efter 10 år?**

::: handskrift
typ: ma1a-modeller
variant: vvs
:::

::: textlosning
**a)** Enligt A ökar $y$ med lika mycket varje gång, 900. Det är en linjär modell med $k = 900$ och $m = 20\,000$. Enligt B ökar $y$ med samma procent varje gång. Det är en exponentiell modell med förändringsfaktorn $a = 1{,}04$.

$$ \text{A: } y = 900x + 20\,000 $$

$$ \text{B: } y = 20\,000 \cdot 1{,}04^x $$

**Svar:** A: $y = 900x + 20\,000$&emsp;&emsp;B: $y = 20\,000 \cdot 1{,}04^x$

**b)** Vi sätter in $x = 3$ i båda formlerna:

$$ \text{A: } y = 900 \cdot 3 + 20\,000 = 22\,700 $$

$$ \text{B: } y = 20\,000 \cdot 1{,}04^3 \approx 22\,497 $$

**Svar:** Prognos A ger högst kostnad efter 3 år.

**c)** Vi sätter in $x = 10$:

$$ \text{A: } y = 900 \cdot 10 + 20\,000 = 29\,000 $$

$$ \text{B: } y = 20\,000 \cdot 1{,}04^{10} \approx 29\,605 $$

**Svar:** Prognos B ger högst kostnad efter 10 år.

I början ökar A mest. Men procentökningen i B räknas på ett värde som hela tiden blir större, så till slut går B förbi A.
:::
:::

::: variant vard
**Nora är undersköterska och får två jobberbjudanden med samma ingångslön, 28 500 kr i månaden. På jobb A höjs lönen med 750 kr varje år. På jobb B höjs lönen med 2,5 % varje år.<br>a) Skriv en formel för månadslönen $y$ kr efter $x$ år enligt A och enligt B.<br>b) Vilket jobb ger högst lön efter 4 år?<br>c) Vilket jobb ger högst lön efter 10 år?**

::: handskrift
typ: ma1a-modeller
variant: vard
:::

::: textlosning
**a)** Enligt A ökar $y$ med lika mycket varje gång, 750. Det är en linjär modell med $k = 750$ och $m = 28\,500$. Enligt B ökar $y$ med samma procent varje gång. Det är en exponentiell modell med förändringsfaktorn $a = 1{,}025$.

$$ \text{A: } y = 750x + 28\,500 $$

$$ \text{B: } y = 28\,500 \cdot 1{,}025^x $$

**Svar:** A: $y = 750x + 28\,500$&emsp;&emsp;B: $y = 28\,500 \cdot 1{,}025^x$

**b)** Vi sätter in $x = 4$ i båda formlerna:

$$ \text{A: } y = 750 \cdot 4 + 28\,500 = 31\,500 $$

$$ \text{B: } y = 28\,500 \cdot 1{,}025^4 \approx 31\,459 $$

**Svar:** Jobb A ger högst lön efter 4 år.

**c)** Vi sätter in $x = 10$:

$$ \text{A: } y = 750 \cdot 10 + 28\,500 = 36\,000 $$

$$ \text{B: } y = 28\,500 \cdot 1{,}025^{10} \approx 36\,482 $$

**Svar:** Jobb B ger högst lön efter 10 år.

I början ökar A mest. Men procentökningen i B räknas på ett värde som hela tiden blir större, så till slut går B förbi A.
:::
:::
:::

## Modeller och hållbar utveckling

Prognoser används när man planerar för en hållbar framtid: hur mycket
energi som behövs, hur mycket avfall som uppstår eller hur fort utsläppen
kan minska. Valet av modell spelar stor roll för svaret.

En modell gäller bara så länge förutsättningarna inte ändras. En linjär
minskning ger till slut negativa värden, vilket är omöjligt för till
exempel utsläpp. En exponentiell ökning blir till slut så stor att den
inte kan fortsätta, eftersom jorden har begränsade resurser.

::: exempel "Exempel 3 — Två sätt att minska utsläppen"
hjälpmedel: räknare
**Ett företag släpper ut 800 ton koldioxid per år. Målet är att halvera utsläppen på 10 år, alltså till högst 400 ton per år. Förslag A är att minska utsläppen med 35 ton varje år. Förslag B är att minska dem med 7 % varje år.<br>a) Skriv en formel för utsläppen $y$ ton per år efter $x$ år enligt varje förslag.<br>b) Vilket förslag når målet efter 10 år?<br>c) Kan utsläppen enligt förslag B någonsin bli noll? Förklara.**

::: handskrift
typ: ma1a-utslapp
:::

::: textlosning
**a)** Förslag A minskar lika mycket varje år, 35 ton. Det är linjärt med $k = -35$. Förslag B minskar med samma procent varje år. Förändringsfaktorn är $1 - 0{,}07 = 0{,}93$.

**Svar:** A: $y = 800 - 35x$&emsp;&emsp;B: $y = 800 \cdot 0{,}93^x$

**b)** Vi sätter in $x = 10$ i båda formlerna:

$$ \text{A: } y = 800 - 35 \cdot 10 = 450 $$

$$ \text{B: } y = 800 \cdot 0{,}93^{10} \approx 387 $$

A ger 450 ton, vilket är mer än 400 ton. B ger 387 ton.

**Svar:** Förslag B når målet.

**c)** Varje år multipliceras utsläppen med 0,93. Då blir de mindre och mindre, men ett tal som inte är noll blir aldrig noll när det multipliceras med 0,93.

**Svar:** Nej. Utsläppen minskar hela tiden men blir aldrig exakt noll.

Enligt A skulle utsläppen bli noll efter $\dfrac{800}{35} \approx 23$ år, och efter det negativa. Det visar att den linjära modellen bara kan gälla en begränsad tid.
:::
:::

::: sammanfattning "Sammanfattning"
::: sampunkt "Linjär modell"
- $y = kx + m$
- Ändras med lika mycket i varje steg.
- Skillnaden mellan två värden i rad är densamma.
:::

::: sampunkt "Exponentiell modell"
- $y = C \cdot a^x$
- Ändras med samma procent i varje steg.
- Kvoten mellan två värden i rad är densamma.
:::

::: sampunkt "Jämföra"
- Räkna ut båda modellerna för samma $x$.
- En exponentiell ökning går till slut förbi en linjär.
:::

::: sampunkt "Granska modellen"
- En prognos gäller bara en begränsad tid.
- Linjär minskning blir till slut negativ.
- Exponentiell minskning blir aldrig noll.
:::
:::
