---
id: ma3c-6.8
title: Tillämpningar av triangelsatserna
course: Matematik fortsättning nivå 1c
chapter: Trigonometri och triangelsatserna
chapterNumber: 6
section: '6.8'
---

# Tillämpningar av triangelsatserna

Areasatsen, sinussatsen och cosinussatsen kallas tillsammans för
**triangelsatserna**. Här använder vi dem för att lösa problem. Det viktigaste steget
är att välja rätt sats.

::: formel "Triangelsatserna"
**Areasatsen**

$$
T = \frac{ab\sin C}{2}
$$

**Sinussatsen**

$$
\frac{a}{\sin A} = \frac{b}{\sin B} = \frac{c}{\sin C}
$$

**Cosinussatsen**

$$
c^2 = a^2 + b^2 - 2ab\cos C
$$

::: figur
<svg viewBox="8 -10 244 176" width="285" height="206" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="Triangeln ABC. Varje sida har samma färg som vinkeln mitt emot: sidan a och vinkeln A, sidan b och vinkeln B, sidan c och vinkeln C."><line x1="30" y1="140" x2="230" y2="140" stroke="#2563c9" stroke-width="2.8"/><line x1="136.1" y1="13.6" x2="230" y2="140" stroke="#c8324a" stroke-width="2.8"/><line x1="30" y1="140" x2="136.1" y2="13.6" stroke="#2f6b34" stroke-width="2.8"/><path d="M120.6,32 A24,24 0 0 0 150.4,32.9" fill="none" stroke="#2563c9" stroke-width="2.2"/><path d="M56,140 A26,26 0 0 0 46.7,120.1" fill="none" stroke="#c8324a" stroke-width="2.2"/><path d="M213.3,117.5 A28,28 0 0 0 202,140" fill="none" stroke="#2f6b34" stroke-width="2.2"/><text x="136.1" y="5.6" font-size="17" text-anchor="middle" fill="#2563c9"><tspan font-style="italic">A</tspan></text><text x="19" y="156" font-size="17" text-anchor="middle" fill="#c8324a"><tspan font-style="italic">B</tspan></text><text x="241" y="156" font-size="17" text-anchor="middle" fill="#2f6b34"><tspan font-style="italic">C</tspan></text><text x="130" y="160" font-size="17" text-anchor="middle" fill="#2563c9"><tspan font-style="italic">a</tspan></text><text x="189.5" y="78" font-size="17" text-anchor="start" fill="#c8324a"><tspan font-style="italic">b</tspan></text><text x="76.9" y="77.7" font-size="17" text-anchor="end" fill="#2f6b34"><tspan font-style="italic">c</tspan></text></svg>

Varje sida ligger mitt emot vinkeln med samma färg.
:::
:::

## Vilken sats passar?

Börja med att se efter vad som är känt i triangeln och vad som söks.

| Vi vet | Vi söker | Sats |
| --- | --- | --- |
| två sidor och vinkeln mellan dem | arean | areasatsen |
| två sidor och vinkeln mellan dem | den tredje sidan | cosinussatsen |
| alla tre sidorna | en vinkel | cosinussatsen |
| en sida och två vinklar | en sida till | sinussatsen |
| två sidor och vinkeln mitt emot en av dem | en vinkel | sinussatsen |

På den sista raden kan det finnas två möjliga vinklar. Är triangeln rätvinklig räcker
sinus, cosinus, tangens och Pythagoras sats.

## När det krävs två steg

Ofta räcker inte det vi vet för att svara på frågan direkt. Då bestämmer vi något annat
först. Börja med den sats som går att använda, och fundera sedan på vad du har fått
veta.

::: exempel "Exempel 1 — Arean när sidorna är kända (Mellan)"
hjälpmedel: räknare
**Bestäm triangelns area. Avrunda till en decimal.**

::: figur
<svg viewBox="8 34 240 112" width="281" height="131" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="En triangel med sidorna 6 centimeter, 8 centimeter och 11 centimeter."><polygon points="152.7,39.1 24,120 233,120" fill="none" stroke="#1f2530" stroke-width="1.8" stroke-linejoin="round"/><text x="128.5" y="141" font-size="17" text-anchor="middle" fill="#1f2530">11 cm</text><text x="83.6" y="77.9" font-size="17" text-anchor="end" fill="#1f2530">8 cm</text><text x="199.2" y="79.2" font-size="17" text-anchor="start" fill="#1f2530">6 cm</text></svg>
:::

::: handskrift
typ: areantresidor
:::

::: textlosning
Areasatsen kräver en vinkel, och vi känner inte till någon. Alla tre sidorna är kända,
så cosinussatsen ger en vinkel. Vi väljer vinkeln $C$ mellan sidorna $6\ \mathrm{cm}$ och
$8\ \mathrm{cm}$. Den ligger mitt emot sidan $11\ \mathrm{cm}$.

$$
c^2 = a^2 + b^2 - 2ab\cos C
$$

$$
11^2 = 6^2 + 8^2 - 2 \cdot 6 \cdot 8 \cdot \cos C
$$

$$
121 = 100 - 96\cos C
$$

$$
121 \mathbin{\boldsymbol{-}} \boldsymbol{100} = 100 - 96\cos C \mathbin{\boldsymbol{-}} \boldsymbol{100}
$$

$$
21 = -96\cos C
$$

$$
\frac{21}{\boldsymbol{-96}} = \frac{-96\cos C}{\boldsymbol{-96}}
$$

$$
\cos C = -0{,}21875
$$

$$
C = \cos^{-1}(-0{,}21875) = 102{,}635\ldots^\circ
$$

Nu vet vi två sidor och vinkeln mellan dem. Areasatsen ger arean.

$$
T = \frac{ab\sin C}{2}
$$

$$
T = \frac{6 \cdot 8 \cdot \sin 102{,}635\ldots^\circ}{2} = 23{,}418\ldots \approx 23{,}4
$$

Rimligt: om vinkeln vore rät skulle arean vara $\dfrac{6 \cdot 8}{2} = 24\ \mathrm{cm^2}$.

**Svar:** Cirka $23{,}4\ \mathrm{cm^2}$
:::
:::

## Flera trianglar efter varandra

I många tillämpningar finns det två trianglar i figuren. Då beräknar vi en sida i den
ena triangeln och använder den i den andra. Börja i en triangel där du vet en sida och
två mått till.

I uppgifter om höjder används ordet **höjdvinkel**. Det är vinkeln mellan en vågrät
linje och siktlinjen upp mot en punkt.

::: exempel "Exempel 2 — Bestäm en kulles höjd (Avancerad)"
hjälpmedel: räknare
**En flaggstång som är $11\ \mathrm{m}$ hög står på toppen av en kulle. Från punkten $B$
på marken är höjdvinkeln till flaggstångens topp $32^\circ$. Höjdvinkeln till kullens
topp är $25^\circ$. Hur hög är kullen? Avrunda till hela meter.**

::: figur
<svg viewBox="10 26 300 170" width="351" height="199" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="En flaggstång står på toppen av en kulle. Från punkten B på marken är höjdvinkeln till flaggstångens topp A 32 grader och höjdvinkeln till kullens topp D 25 grader. Flaggstången AD är 11 meter. Punkten C ligger på marknivå rakt under D."><path d="M108,172 Q187.18402,101.185 229.18402,78.185 Q275.18402000000003,82.185 305.18402000000003,172 Z" fill="#4a7d3a" fill-opacity="0.16" stroke="#4a7d3a" stroke-opacity="0.6" stroke-width="1.4"/><line x1="16" y1="172" x2="306" y2="172" stroke="#1f2530" stroke-width="1.8"/><line x1="229.2" y1="78.2" x2="229.2" y2="172" stroke="#1f2530" stroke-width="1.4" stroke-dasharray="5 4"/><line x1="28" y1="172" x2="229.2" y2="78.2" stroke="#1f2530" stroke-width="1.5" stroke-dasharray="5 4"/><line x1="28" y1="172" x2="229.2" y2="46.3" stroke="#2563c9" stroke-width="1.5" stroke-dasharray="5 4"/><line x1="229.2" y1="78.2" x2="229.2" y2="46.3" stroke="#1f2530" stroke-width="3"/><polygon points="229.18402,46.285 247.18402,51.285 229.18402,56.285" fill="#c8324a"/><path d="M218.18402 172 v-11 h11" fill="none" stroke="#1f2530" stroke-width="1.3"/><path d="M94,172 A66,66 0 0 0 87.8,144.1" fill="none" stroke="#1f2530" stroke-width="1.5"/><path d="M74,172 A46,46 0 0 0 67,147.6" fill="none" stroke="#2563c9" stroke-width="1.6"/><text x="112" y="163" font-size="17" text-anchor="middle" fill="#1f2530">25°</text><text x="56" y="122" font-size="17" text-anchor="middle" fill="#2563c9">32°</text><text x="16" y="190" font-size="17" text-anchor="middle" fill="#1f2530"><tspan font-style="italic">B</tspan></text><text x="229.2" y="192" font-size="17" text-anchor="middle" fill="#1f2530"><tspan font-style="italic">C</tspan></text><text x="239.2" y="103.2" font-size="17" text-anchor="start" fill="#1f2530"><tspan font-style="italic">D</tspan></text><text x="220.2" y="45.3" font-size="17" text-anchor="end" fill="#1f2530"><tspan font-style="italic">A</tspan></text><text x="238.2" y="73.3" font-size="17" text-anchor="start" fill="#1f2530">11 m</text></svg>
:::

::: handskrift
typ: flaggstangkulle
:::

::: textlosning
Den enda kända sidan är flaggstången $AD$. Den ligger i triangeln $ABD$, så vi börjar
där.

**Steg 1: vinklarna i triangeln $ABD$.** Vinkeln vid $B$ är skillnaden mellan
höjdvinklarna.

$$
32^\circ - 25^\circ = 7^\circ
$$

Vinkeln vid $A$ får vi med vinkelsumman i den rätvinkliga triangeln $ABC$.

$$
180^\circ - 90^\circ - 32^\circ = 58^\circ
$$

**Steg 2: sträckan $BD$.** I triangeln $ABD$ vet vi nu en sida och två vinklar.
Sidan $AD$ ligger mitt emot $7^\circ$, och $BD$ ligger mitt emot $58^\circ$. Sinussatsen
ger

$$
\frac{BD}{\sin 58^\circ} = \frac{11}{\sin 7^\circ}
$$

$$
\frac{BD}{\sin 58^\circ} \cdot \boldsymbol{\sin 58^\circ} = \frac{11}{\sin 7^\circ} \cdot \boldsymbol{\sin 58^\circ}
$$

$$
BD = \frac{11 \cdot \sin 58^\circ}{\sin 7^\circ} = 76{,}545\ldots
$$

**Steg 3: kullens höjd $CD$.** Triangeln $BCD$ är rätvinklig. $BD$ är hypotenusa, och
$CD$ är motstående katet till vinkeln $25^\circ$.

$$
\sin 25^\circ = \frac{CD}{BD}
$$

$$
\sin 25^\circ \cdot \boldsymbol{BD} = \frac{CD}{BD} \cdot \boldsymbol{BD}
$$

$$
CD = BD \cdot \sin 25^\circ
$$

$$
CD = 76{,}545\ldots \cdot \sin 25^\circ = 32{,}349\ldots \approx 32
$$

Rimligt: i figuren är kullen ungefär tre gånger så hög som flaggstången.

**Svar:** Cirka $32\ \mathrm{m}$
:::
:::

Avrunda aldrig $BD$ innan du räknar vidare. Använd värdet som står kvar på räknaren.

::: sammanfattning "Sammanfattning"

::: sampunkt "Triangelsatserna"
- Areasatsen: $T = \dfrac{ab\sin C}{2}$
- Sinussatsen: $\dfrac{a}{\sin A} = \dfrac{b}{\sin B} = \dfrac{c}{\sin C}$
- Cosinussatsen: $c^2 = a^2 + b^2 - 2ab\cos C$
:::

::: sampunkt "Välja sats"
- **Areasatsen:** arean söks, och två sidor och vinkeln mellan dem är kända.
- **Cosinussatsen:** två sidor och vinkeln mellan dem, eller alla tre sidorna.
- **Sinussatsen:** en sida och dess motstående vinkel är kända.
:::

::: sampunkt "Arbetsgång"
- Rita en figur och skriv ut allt som är känt.
- Börja i en triangel där du vet tre mått, varav minst en sida.
- Räkna ut det som går. Titta sedan på figuren igen.
:::

::: sampunkt "Flera steg"
- En sida i den ena triangeln används i den andra.
- Räkna vidare med oavrundade värden. Avrunda först i svaret.
- Höjdvinkeln mäts från den vågräta linjen.
:::

:::
