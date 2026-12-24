---
id: ma2a-1.6
title: 'Nollproduktmetoden'
course: Matematik nivå 2a
chapter: Algebra och andragradsekvationer
chapterNumber: 1
section: '1.6'
---

# Nollproduktmetoden

I förra avsnittet löste du andragradsekvationer genom att dra roten ur
båda led. Det går inte lika lätt när ekvationen har både en $x^2$-term och
en $x$-term. Här får du en metod som ofta fungerar då.

En trädgårdsslang ligger på marken och sprutar vatten snett uppåt,
som i figuren nedan. Vattenstrålens höjd $h$ meter beskrivs av formeln $h = 3x - x^2$, där $x$ är
avståndet från slangen i meter. Hur långt från slangen landar vattnet?

::: figur
<svg viewBox="4 62 330 262" width="369" height="293" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, sans-serif" role="img" aria-label="En trädgårdsslang på marken sprutar en vattenstråle snett uppåt. Strålen går i en båge och landar längre bort. Höjden h över marken är markerad, och avståndet från slangen till platsen där vattnet landar är markerat med ett frågetecken."><rect x="4" y="262" width="330" height="16" fill="#a9c98f"/><line x1="4" y1="262" x2="334" y2="262" stroke="#5f8a45" stroke-width="2"/><path d="M12 262 l2 -10" stroke="#5f8a45" stroke-width="1.6" stroke-linecap="round" fill="none"/><path d="M25 262 l-2 -6" stroke="#5f8a45" stroke-width="1.6" stroke-linecap="round" fill="none"/><path d="M38 262 l-1 -7" stroke="#5f8a45" stroke-width="1.6" stroke-linecap="round" fill="none"/><path d="M51 262 l0 -8" stroke="#5f8a45" stroke-width="1.6" stroke-linecap="round" fill="none"/><path d="M64 262 l1 -9" stroke="#5f8a45" stroke-width="1.6" stroke-linecap="round" fill="none"/><path d="M77 262 l2 -10" stroke="#5f8a45" stroke-width="1.6" stroke-linecap="round" fill="none"/><path d="M90 262 l-2 -6" stroke="#5f8a45" stroke-width="1.6" stroke-linecap="round" fill="none"/><path d="M103 262 l-1 -7" stroke="#5f8a45" stroke-width="1.6" stroke-linecap="round" fill="none"/><path d="M116 262 l0 -8" stroke="#5f8a45" stroke-width="1.6" stroke-linecap="round" fill="none"/><path d="M129 262 l1 -9" stroke="#5f8a45" stroke-width="1.6" stroke-linecap="round" fill="none"/><path d="M142 262 l2 -10" stroke="#5f8a45" stroke-width="1.6" stroke-linecap="round" fill="none"/><path d="M155 262 l-2 -6" stroke="#5f8a45" stroke-width="1.6" stroke-linecap="round" fill="none"/><path d="M168 262 l-1 -7" stroke="#5f8a45" stroke-width="1.6" stroke-linecap="round" fill="none"/><path d="M181 262 l0 -8" stroke="#5f8a45" stroke-width="1.6" stroke-linecap="round" fill="none"/><path d="M194 262 l1 -9" stroke="#5f8a45" stroke-width="1.6" stroke-linecap="round" fill="none"/><path d="M207 262 l2 -10" stroke="#5f8a45" stroke-width="1.6" stroke-linecap="round" fill="none"/><path d="M220 262 l-2 -6" stroke="#5f8a45" stroke-width="1.6" stroke-linecap="round" fill="none"/><path d="M233 262 l-1 -7" stroke="#5f8a45" stroke-width="1.6" stroke-linecap="round" fill="none"/><path d="M246 262 l0 -8" stroke="#5f8a45" stroke-width="1.6" stroke-linecap="round" fill="none"/><path d="M259 262 l1 -9" stroke="#5f8a45" stroke-width="1.6" stroke-linecap="round" fill="none"/><path d="M272 262 l2 -10" stroke="#5f8a45" stroke-width="1.6" stroke-linecap="round" fill="none"/><path d="M285 262 l-2 -6" stroke="#5f8a45" stroke-width="1.6" stroke-linecap="round" fill="none"/><path d="M298 262 l-1 -7" stroke="#5f8a45" stroke-width="1.6" stroke-linecap="round" fill="none"/><path d="M311 262 l0 -8" stroke="#5f8a45" stroke-width="1.6" stroke-linecap="round" fill="none"/><path d="M324 262 l1 -9" stroke="#5f8a45" stroke-width="1.6" stroke-linecap="round" fill="none"/><path d="M7 257 L32 257 C 42 257 48 264 53 262" fill="none" stroke="#2f7d4f" stroke-width="8" stroke-linecap="round"/><path d="M8 255 L32 255" fill="none" stroke="#6bb58a" stroke-width="2" stroke-linecap="round"/><path d="M54.0 262.0 L56.5 254.5 L59.0 247.2 L61.6 240.0 L64.1 233.0 L66.6 226.1 L69.1 219.4 L71.6 212.8 L74.2 206.4 L76.7 200.1 L79.2 194.0 L81.7 188.0 L84.2 182.2 L86.8 176.5 L89.3 171.0 L91.8 165.6 L94.3 160.4 L96.8 155.3 L99.4 150.4 L101.9 145.7 L104.4 141.0 L106.9 136.6 L109.4 132.3 L112.0 128.1 L114.5 124.1 L117.0 120.2 L119.5 116.5 L122.0 113.0 L124.6 109.6 L127.1 106.3 L129.6 103.2 L132.1 100.3 L134.6 97.5 L137.2 94.8 L139.7 92.4 L142.2 90.0 L144.7 87.8 L147.2 85.8 L149.8 83.9 L152.3 82.1 L154.8 80.6 L157.3 79.1 L159.8 77.8 L162.4 76.7 L164.9 75.7 L167.4 74.9 L169.9 74.2 L172.4 73.7 L175.0 73.3 L177.5 73.1 L180.0 73.0 L182.5 73.1 L185.0 73.3 L187.6 73.7 L190.1 74.2 L192.6 74.9 L195.1 75.7 L197.6 76.7 L200.2 77.8 L202.7 79.1 L205.2 80.6 L207.7 82.1 L210.2 83.9 L212.8 85.8 L215.3 87.8 L217.8 90.0 L220.3 92.4 L222.8 94.8 L225.4 97.5 L227.9 100.3 L230.4 103.2 L232.9 106.3 L235.4 109.6 L238.0 113.0 L240.5 116.5 L243.0 120.3 L245.5 124.1 L248.0 128.1 L250.6 132.3 L253.1 136.6 L255.6 141.0 L258.1 145.7 L260.6 150.4 L263.2 155.3 L265.7 160.4 L268.2 165.6 L270.7 171.0 L273.2 176.5 L275.8 182.2 L278.3 188.0 L280.8 194.0 L283.3 200.1 L285.8 206.4 L288.4 212.8 L290.9 219.4 L293.4 226.1 L295.9 233.0 L298.4 240.0 L301.0 247.2 L303.5 254.5 L306.0 262.0" fill="none" stroke="#8fc3ea" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/><path d="M54.0 262.0 L56.5 254.5 L59.0 247.2 L61.6 240.0 L64.1 233.0 L66.6 226.1 L69.1 219.4 L71.6 212.8 L74.2 206.4 L76.7 200.1 L79.2 194.0 L81.7 188.0 L84.2 182.2 L86.8 176.5 L89.3 171.0 L91.8 165.6 L94.3 160.4 L96.8 155.3 L99.4 150.4 L101.9 145.7 L104.4 141.0 L106.9 136.6 L109.4 132.3 L112.0 128.1 L114.5 124.1 L117.0 120.2 L119.5 116.5 L122.0 113.0 L124.6 109.6 L127.1 106.3 L129.6 103.2 L132.1 100.3 L134.6 97.5 L137.2 94.8 L139.7 92.4 L142.2 90.0 L144.7 87.8 L147.2 85.8 L149.8 83.9 L152.3 82.1 L154.8 80.6 L157.3 79.1 L159.8 77.8 L162.4 76.7 L164.9 75.7 L167.4 74.9 L169.9 74.2 L172.4 73.7 L175.0 73.3 L177.5 73.1 L180.0 73.0 L182.5 73.1 L185.0 73.3 L187.6 73.7 L190.1 74.2 L192.6 74.9 L195.1 75.7 L197.6 76.7 L200.2 77.8 L202.7 79.1 L205.2 80.6 L207.7 82.1 L210.2 83.9 L212.8 85.8 L215.3 87.8 L217.8 90.0 L220.3 92.4 L222.8 94.8 L225.4 97.5 L227.9 100.3 L230.4 103.2 L232.9 106.3 L235.4 109.6 L238.0 113.0 L240.5 116.5 L243.0 120.3 L245.5 124.1 L248.0 128.1 L250.6 132.3 L253.1 136.6 L255.6 141.0 L258.1 145.7 L260.6 150.4 L263.2 155.3 L265.7 160.4 L268.2 165.6 L270.7 171.0 L273.2 176.5 L275.8 182.2 L278.3 188.0 L280.8 194.0 L283.3 200.1 L285.8 206.4 L288.4 212.8 L290.9 219.4 L293.4 226.1 L295.9 233.0 L298.4 240.0 L301.0 247.2 L303.5 254.5 L306.0 262.0" fill="none" stroke="#2f7fc1" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/><circle cx="256.4" cy="120.3" r="1.8" fill="#5aa5dc"/><circle cx="276.6" cy="157.0" r="2.3" fill="#5aa5dc"/><circle cx="295.1" cy="194.0" r="2.8" fill="#5aa5dc"/><circle cx="305.2" cy="228.4" r="1.8" fill="#5aa5dc"/><circle cx="318.6" cy="249.6" r="2.3" fill="#5aa5dc"/><circle cx="242.2" cy="141.0" r="2.8" fill="#5aa5dc"/><circle cx="263.2" cy="178.4" r="1.8" fill="#5aa5dc"/><g transform="translate(54 262) rotate(18.4)"><rect x="-5" y="-6" width="10" height="13" rx="2" fill="#d9822b"/><rect x="-6.5" y="-11" width="13" height="6" rx="2" fill="#b8651a"/></g><ellipse cx="306" cy="262" rx="20" ry="4" fill="#8fc3ea"/><path d="M297 256 q-5 -8 -10 -7 M315 256 q5 -8 9 -7 M306 254 v-8" stroke="#2f7fc1" stroke-width="1.8" fill="none" stroke-linecap="round"/><line x1="142.2" y1="105.0" x2="142.2" y2="252" stroke="#1f2933" stroke-width="1.4"/><path d="M138.2 105.0 L142.2 96.0 L146.2 105.0Z M138.2 252 L142.2 261 L146.2 252Z" fill="#1f2933"/><text x="152.2" y="180" font-size="17" text-anchor="start" fill="#1f2933"><tspan font-style="italic">h</tspan></text><line x1="54" y1="281" x2="54" y2="300" stroke="#1f2933" stroke-width="1" stroke-dasharray="3 3"/><line x1="306" y1="281" x2="306" y2="300" stroke="#1f2933" stroke-width="1" stroke-dasharray="3 3"/><line x1="63" y1="295" x2="297" y2="295" stroke="#1f2933" stroke-width="1.4"/><path d="M63 291 L54 295 L63 299Z M297 291 L306 295 L297 299Z" fill="#1f2933"/><text x="180" y="316" font-size="17" text-anchor="middle" fill="#1f2933">? m</text></svg>
Vattnet landar där höjden är 0.
:::

På marken är höjden 0. Vi behöver alltså lösa ekvationen $3x - x^2 = 0$.

## En produkt som är noll

Tänk dig att du multiplicerar två tal och får 0. Då måste minst ett av
talen vara 0. Produkten $3 \cdot 5$ är inte 0, men $3 \cdot 0$ och $0 \cdot 5$ är det.

::: formel "När en produkt är 0"
$$
\text{Om } a \cdot b = 0 \text{ så är } a = 0 \text{ eller } b = 0
$$
:::

Därför är ekvationen $(x - 3)(x + 5) = 0$ lätt att lösa. Produkten är 0, så
någon av parenteserna är 0. Varje parentes ger en egen, enklare ekvation.

När en ekvation har två lösningar kallar vi dem $x_1$ och $x_2$. Det utläses
”x ett” och ”x två”. Det spelar ingen roll vilken lösning som får vilket
nummer.

::: exempel "Exempel 1 — En produkt som är noll (Grund)"
hjälpmedel: utan
**Lös ekvationerna.<br>a)&nbsp;$(x - 3)(x + 5) = 0$&emsp;&emsp;b)&nbsp;$x(2x - 7) = 0$**

::: handskrift
typ: ma2a-nollprod
:::

::: textlosning
**a)** Produkten är 0, så någon av parenteserna är 0:

$$
x - 3 = 0 \quad \text{eller} \quad x + 5 = 0
$$

Den första ekvationen:

$$
x - 3 \mathbin{\mathbf{+}} \mathbf{3} = 0 \mathbin{\mathbf{+}} \mathbf{3}
$$

$$
x_1 = 3
$$

Den andra ekvationen:

$$
x + 5 \mathbin{\mathbf{-}} \mathbf{5} = 0 \mathbin{\mathbf{-}} \mathbf{5}
$$

$$
x_2 = -5
$$

Kontroll: $x = 3$ ger $(3 - 3)(3 + 5) = 0 \cdot 8 = 0$, och $x = -5$ ger $(-5 - 3)(-5 + 5) = -8 \cdot 0 = 0$.

**Svar:** $x_1 = 3$ och $x_2 = -5$

**b)** De två faktorerna är $x$ och $2x - 7$:

$$
x = 0 \quad \text{eller} \quad 2x - 7 = 0
$$

Den första ekvationen är redan löst, $x_1 = 0$. Den andra löser vi steg för steg:

$$
2x - 7 \mathbin{\mathbf{+}} \mathbf{7} = 0 \mathbin{\mathbf{+}} \mathbf{7}
$$

$$
2x = 7
$$

$$
\dfrac{2x}{\mathbf{2}} = \dfrac{7}{\mathbf{2}}
$$

$$
x_2 = 3{,}5
$$

**Svar:** $x_1 = 0$ och $x_2 = 3{,}5$
:::
:::

Är en av faktorerna bara ett tal ger den ingen lösning. I $2x(x - 6) = 0$ kan
talet 2 aldrig bli 0, så det är $x$ eller $x - 6$ som är 0. Metoden fungerar
också med tre faktorer. Då kan det bli tre lösningar.

## Faktorisera först

Ofta står det inte en produkt från början. Då får du faktorisera, som i
avsnitt 1.4. Tänk på att det måste stå 0 i det andra ledet. Om en produkt är
till exempel 12 vet vi inte vad faktorerna är: det kan vara $3 \cdot 4$, men
också $2 \cdot 6$ eller $24 \cdot 0{,}5$.

::: formel "Nollproduktmetoden"
1. Samla alla termer i ett led, så att det står 0 i det andra.
2. Faktorisera.
3. Sätt varje faktor lika med 0 och lös ekvationerna.
4. Kontrollera lösningarna i den ursprungliga ekvationen.
:::

::: exempel "Exempel 2 — Bryt ut *x* (Grund)"
hjälpmedel: utan
**Lös ekvationen $x^2 - 6x = 0$.**

::: handskrift
typ: ma2a-nollprodbryt
:::

::: textlosning
Det står redan 0 i högerledet. Båda termerna innehåller $x$, så vi bryter ut $x$:

$$
x(x - 6) = 0
$$

Produkten är 0, så någon av faktorerna är 0:

$$
x = 0 \quad \text{eller} \quad x - 6 = 0
$$

Den första ekvationen är redan löst, $x_1 = 0$. Den andra:

$$
x - 6 \mathbin{\mathbf{+}} \mathbf{6} = 0 \mathbin{\mathbf{+}} \mathbf{6}
$$

$$
x_2 = 6
$$

Kontroll: $x = 0$ ger $0^2 - 6 \cdot 0 = 0$, och $x = 6$ ger $6^2 - 6 \cdot 6 = 36 - 36 = 0$.

**Svar:** $x_1 = 0$ och $x_2 = 6$
:::
:::

Nu kan vi också svara på frågan om vattnet. I $3x - x^2 = 0$ bryter vi ut $x$
och får $x(3 - x) = 0$. Alltså är $x = 0$ eller $x = 3$. Vid $x = 0$ lämnar
vattnet slangen. Vattnet landar 3 m från slangen.

::: härledning "Dividera inte med *x*"
Det är lätt hänt att man löser $x^2 = 6x$ genom att dividera båda led med $x$.
Då får man $x = 6$, men lösningen $x = 0$ försvinner. Man får nämligen inte
dividera med 0, och $x$ kan vara 0. Samla i stället alla termer i ett led och
faktorisera.
:::

::: exempel "Exempel 3 — Samla alla termer i ett led (Mellan)"
hjälpmedel: utan
**Lös ekvationen $3x^2 = 12x$.**

::: handskrift
typ: ma2a-nollprodekv
:::

::: textlosning
Vi subtraherar $12x$ i båda led, så att det står 0 i högerledet:

$$
3x^2 \mathbin{\mathbf{-}} \boldsymbol{12x} = 12x \mathbin{\mathbf{-}} \boldsymbol{12x}
$$

$$
3x^2 - 12x = 0
$$

Båda termerna går att dela med $3x$. Vi bryter ut $3x$:

$$
3x(x - 4) = 0
$$

Någon av faktorerna är 0:

$$
3x = 0 \quad \text{eller} \quad x - 4 = 0
$$

$3x$ är 0 bara när $x$ är 0, så $x_1 = 0$. Den andra ekvationen:

$$
x - 4 \mathbin{\mathbf{+}} \mathbf{4} = 0 \mathbin{\mathbf{+}} \mathbf{4}
$$

$$
x_2 = 4
$$

Kontroll: $x = 0$ ger 0 i båda leden. $x = 4$ ger $3 \cdot 4^2 = 48$ i vänsterledet och $12 \cdot 4 = 48$ i högerledet.

**Svar:** $x_1 = 0$ och $x_2 = 4$
:::
:::

## Faktorisera med en regel

Ibland finns det ingen gemensam faktor att bryta ut. Då kan du pröva om
konjugatregeln eller en kvadreringsregel passar baklänges.

Med konjugatregeln blir $x^2 - 16 = 0$ till $(x + 4)(x - 4) = 0$, med
lösningarna $x_1 = -4$ och $x_2 = 4$. Det är samma svar som du får genom att
skriva $x^2 = 16$ och dra roten ur båda led.

::: exempel "Exempel 4 — En enda lösning (Mellan)"
hjälpmedel: utan
**Lös ekvationen $x^2 + 12x + 36 = 0$.**

::: handskrift
typ: ma2a-nollprodkvadrat
:::

::: textlosning
$36 = 6^2$ och $12x = 2 \cdot x \cdot 6$. Då passar första kvadreringsregeln baklänges:

$$
(x + 6)^2 = 0
$$

En kvadrat är en produkt av två lika faktorer:

$$
(x + 6)(x + 6) = 0
$$

Båda faktorerna är $x + 6$, så det blir bara en ekvation att lösa:

$$
x + 6 = 0
$$

$$
x + 6 \mathbin{\mathbf{-}} \mathbf{6} = 0 \mathbin{\mathbf{-}} \mathbf{6}
$$

$$
x = -6
$$

Kontroll: $(-6)^2 + 12 \cdot (-6) + 36 = 36 - 72 + 36 = 0$.

**Svar:** $x = -6$
:::
:::

## En hel parentes som gemensam faktor

Om samma parentes finns i flera termer kan du bryta ut hela parentesen,
precis som du bryter ut $x$. Dividera inte med parentesen, för den kan
vara 0. Då försvinner en lösning.

::: exempel "Exempel 5 — Bryt ut en parentes (Avancerad)"
hjälpmedel: utan
**Lös ekvationen $(x - 5)^2 = 3(x - 5)$.**

::: handskrift
typ: ma2a-nollprodparentes
:::

::: textlosning
Vi subtraherar $3(x - 5)$ i båda led, så att det står 0 i högerledet:

$$
(x - 5)^2 \mathbin{\mathbf{-}} \boldsymbol{3(x - 5)} = 3(x - 5) \mathbin{\mathbf{-}} \boldsymbol{3(x - 5)}
$$

$$
(x - 5)^2 - 3(x - 5) = 0
$$

Vi skriver kvadraten som en multiplikation:

$$
(x - 5)(x - 5) - 3(x - 5) = 0
$$

Nu syns det att båda termerna innehåller $(x - 5)$. Vi bryter ut den:

$$
(x - 5)(x - 5 - 3) = 0
$$

$$
(x - 5)(x - 8) = 0
$$

Någon av parenteserna är 0:

$$
x - 5 = 0 \quad \text{eller} \quad x - 8 = 0
$$

Den första ekvationen:

$$
x - 5 \mathbin{\mathbf{+}} \mathbf{5} = 0 \mathbin{\mathbf{+}} \mathbf{5}
$$

$$
x_1 = 5
$$

Den andra ekvationen:

$$
x - 8 \mathbin{\mathbf{+}} \mathbf{8} = 0 \mathbin{\mathbf{+}} \mathbf{8}
$$

$$
x_2 = 8
$$

Kontroll: $x = 5$ ger 0 i båda leden. $x = 8$ ger $3^2 = 9$ i vänsterledet och $3 \cdot 3 = 9$ i högerledet.

**Svar:** $x_1 = 5$ och $x_2 = 8$
:::
:::

::: sammanfattning "Sammanfattning"
::: sampunkt "En produkt som är 0"
- Om $a \cdot b = 0$ så är $a = 0$ eller $b = 0$.
- $(x - 3)(x + 5) = 0$ ger $x_1 = 3$ och $x_2 = -5$.
:::

::: sampunkt "Nollproduktmetoden"
- Samla alla termer i ett led, så att det står 0 i det andra.
- Faktorisera.
- Sätt varje faktor lika med 0.
:::

::: sampunkt "Exempel"
- $x^2 - 6x = 0$
- $x(x - 6) = 0$
- $x_1 = 0$ och $x_2 = 6$
:::

::: sampunkt "Vanligt fel"
- Dividera inte båda led med $x$.
- Då försvinner lösningen $x = 0$.
:::
:::
