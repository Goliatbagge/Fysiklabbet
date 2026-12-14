---
id: ma2a-4.3
title: Potensfunktioner
course: Matematik nivå 2a
chapter: Potenser och exponentialekvationer
chapterNumber: 4
section: '4.3'
---

# Potensfunktioner

En **potensfunktion** har variabeln $x$ i basen och ett fast tal i
exponenten. Arean av en kvadrat, $A = s^2$, och volymen av en kub,
$V = s^3$, är potensfunktioner. Många samband inom teknik och natur har
samma form, till exempel hur fiskars vikt beror på längden eller hur
vindens fart beror på vindstyrkan.

::: formel "Potensfunktion"
$$
y = C \cdot x^a
$$

- $x$ = variabeln, i basen
- $a$ = exponenten, ett fast tal
- $C$ = en konstant. När $x = 1$ är $y = C$, eftersom $1^a = 1$.
:::

Jämför med en exponentialfunktion, $y = C \cdot a^x$, där variabeln står
i exponenten. $y = 3x^2$ är en potensfunktion, men $y = 3 \cdot 2^x$ är
en exponentialfunktion.

## Graferna

Exponenten bestämmer formen. Vi tittar på $x > 0$ och $C > 0$.

- $a > 1$: grafen växer allt snabbare, som $y = x^2$ och $y = x^3$.
- $0 < a < 1$: grafen växer allt långsammare, som $y = x^{\frac{1}{2}} = \sqrt{x}$.
- $a < 0$: grafen avtar, som $y = x^{-1} = \dfrac{1}{x}$.

Alla graferna med $C = 1$ går genom punkten $(1, 1)$.

Dra i reglagen och se hur grafen ändras. Grafen ritas bara för $x > 0$
när exponenten inte är ett heltal.

::: graf
titel: y = C \cdot x^a
uttryck: C*x^a
ekvation: y = {C} \cdot x^{{a}}
C: 1, -3, 3, 0.5
a: 2, -2, 3, 0.5
x: -1, 6
y: -1, 6
:::

## Skriva om till formen $C \cdot x^a$

Med reglerna från förra avsnittet kan rötter och bråk skrivas som
potenser:

$$
\dfrac{5}{x} = 5x^{-1} \qquad \dfrac{4}{\sqrt{x}} = 4x^{-\frac{1}{2}} \qquad 3\sqrt{x} = 3x^{\frac{1}{2}}
$$

::: exempel "Exempel 1 — Funktionsvärden"
hjälpmedel: utan
**Funktionen $f(x) = 2x^3$ är given.<br>a) Beräkna $f(3)$.&emsp;&emsp;b) Beräkna $f(0{,}5)$.**

::: handskrift
typ: ma2a-potfvarde
:::

::: textlosning
a) Bara $x$ upphöjs, inte talet 2:

$$
f(3) = 2 \cdot 3^3 = 2 \cdot 27 = 54
$$

**Svar:** 54

b)

$$
f(0{,}5) = 2 \cdot 0{,}5^3 = 2 \cdot 0{,}125 = 0{,}25
$$

**Svar:** 0,25
:::
:::

::: exempel "Exempel 2 — Skriv som en potensfunktion"
hjälpmedel: utan
**Skriv funktionerna på formen $y = C \cdot x^a$.<br>a)&nbsp;$y = 0{,}5 \cdot \dfrac{1}{x}$&emsp;&emsp;b)&nbsp;$y = \dfrac{4}{\sqrt{x}}$**

::: handskrift
typ: ma2a-potskrivom
:::

::: textlosning
a) Ett genom $x$ är $x^{-1}$:

$$
y = 0{,}5 \cdot \dfrac{1}{x} = 0{,}5 \cdot x^{-1}
$$

**Svar:** $y = 0{,}5x^{-1}$

b) Roten skrivs som en potens, och sedan flyttas den upp med negativ
exponent:

$$
y = \dfrac{4}{\sqrt{x}} = \dfrac{4}{x^{\frac{1}{2}}} = 4x^{-\frac{1}{2}}
$$

**Svar:** $y = 4x^{-\frac{1}{2}}$
:::
:::

::: exempel "Exempel 3 — Bestäm konstanten"
hjälpmedel: utan
**Grafen till $y = C \cdot x^2$ går genom punkten $(3, 36)$.<br>a) Bestäm $C$.<br>b) Bestäm $y$ när $x = 5$.**

::: figur
<svg viewBox="-22 -27 257 309" width="349" height="419" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="En växande kurva från origo som går genom punkten 3 och 36."><line x1="0" y1="0" x2="0" y2="260" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="26" y1="0" x2="26" y2="260" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="52" y1="0" x2="52" y2="260" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="78" y1="0" x2="78" y2="260" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="104" y1="0" x2="104" y2="260" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="130" y1="0" x2="130" y2="260" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="156" y1="0" x2="156" y2="260" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="182" y1="0" x2="182" y2="260" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="208" y1="0" x2="208" y2="260" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0" y1="260" x2="208" y2="260" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0" y1="234" x2="208" y2="234" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0" y1="208" x2="208" y2="208" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0" y1="182" x2="208" y2="182" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0" y1="156" x2="208" y2="156" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0" y1="130" x2="208" y2="130" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0" y1="104" x2="208" y2="104" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0" y1="78" x2="208" y2="78" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0" y1="52" x2="208" y2="52" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0" y1="26" x2="208" y2="26" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0" y1="0" x2="208" y2="0" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0" y1="260" x2="224" y2="260" stroke="#1f2530" stroke-width="1.6"/><polygon points="232,260 222,255.5 222,264.5" fill="#1f2530"/><line x1="0" y1="260" x2="0" y2="-10" stroke="#1f2530" stroke-width="1.6"/><polygon points="0,-18 -4.5,-8 4.5,-8" fill="#1f2530"/><text x="232" y="252" font-size="14" text-anchor="end" fill="#1f2530"><tspan font-style="italic">x</tspan></text><text x="9" y="-12" font-size="14" text-anchor="start" fill="#1f2530"><tspan font-style="italic">y</tspan></text><text x="52" y="276" font-size="12" text-anchor="middle" fill="#1f2530">1</text><text x="104" y="276" font-size="12" text-anchor="middle" fill="#1f2530">2</text><text x="156" y="276" font-size="12" text-anchor="middle" fill="#1f2530">3</text><text x="208" y="276" font-size="12" text-anchor="middle" fill="#1f2530">4</text><text x="-6" y="212" font-size="12" text-anchor="end" fill="#1f2530">8</text><text x="-6" y="160" font-size="12" text-anchor="end" fill="#1f2530">16</text><text x="-6" y="108" font-size="12" text-anchor="end" fill="#1f2530">24</text><text x="-6" y="56" font-size="12" text-anchor="end" fill="#1f2530">32</text><text x="-6" y="4" font-size="12" text-anchor="end" fill="#1f2530">40</text><path d="M0.0 260.0 L3.0 259.9 L6.0 259.7 L9.0 259.2 L12.0 258.6 L14.9 257.9 L17.9 256.9 L20.9 255.8 L23.9 254.5 L26.9 253.0 L29.9 251.4 L32.9 249.6 L35.9 247.6 L38.8 245.5 L41.8 243.2 L44.8 240.7 L47.8 238.0 L50.8 235.2 L53.8 232.2 L56.8 229.0 L59.8 225.7 L62.7 222.2 L65.7 218.5 L68.7 214.6 L71.7 210.6 L74.7 206.4 L77.7 202.0 L80.7 197.4 L83.7 192.7 L86.6 187.8 L89.6 182.8 L92.6 177.5 L95.6 172.1 L98.6 166.5 L101.6 160.8 L104.6 154.9 L107.6 148.8 L110.5 142.5 L113.5 136.1 L116.5 129.5 L119.5 122.7 L122.5 115.7 L125.5 108.6 L128.5 101.3 L131.5 93.8 L134.4 86.2 L137.4 78.4 L140.4 70.4 L143.4 62.3 L146.4 53.9 L149.4 45.4 L152.4 36.8 L155.4 27.9 L158.3 18.9 L161.3 9.7 L164.3 0.4" fill="none" stroke="#2563c9" stroke-width="2.2" stroke-linejoin="round"/><circle cx="156" cy="26" r="3.4" fill="#1f2530"/><text x="166.4" y="39" font-size="14" text-anchor="start" fill="#1f2530">(3, 36)</text></svg>
:::

::: handskrift
typ: ma2a-potC
:::

::: textlosning
a) Punkten ligger på grafen, så $x = 3$ och $y = 36$ gör formeln sann:

$$
C \cdot 3^2 = 36
$$

$$
9C = 36
$$

Vi dividerar båda led med 9:

$$
C = 4
$$

**Svar:** $C = 4$

b) Funktionen är $y = 4x^2$:

$$
y = 4 \cdot 5^2 = 4 \cdot 25 = 100
$$

**Svar:** $y = 100$
:::
:::

::: sammanfattning "Sammanfattning"
::: sampunkt "Potensfunktion"
- $y = C \cdot x^a$
- Variabeln i basen, exponenten fast.
- $y = C \cdot a^x$ är en exponentialfunktion.
:::

::: sampunkt "Exponenten och grafen"
- $a > 1$: växer allt snabbare.
- $0 < a < 1$: växer allt långsammare.
- $a < 0$: avtar.
:::

::: sampunkt "Skriva om"
- $\dfrac{1}{x} = x^{-1}$
- $\sqrt{x} = x^{\frac{1}{2}}$
- $\dfrac{4}{\sqrt{x}} = 4x^{-\frac{1}{2}}$
:::

::: sampunkt "Bestäm C"
- Sätt in en punkt.
- Lös ut $C$.
- $C$ är $y$ när $x = 1$.
:::
:::
