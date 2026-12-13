---
id: ma2a-2.2
title: Räta linjens ekvation
course: Matematik nivå 2a
chapter: Räta linjer och ekvationssystem
chapterNumber: 2
section: '2.2'
---

# Räta linjens ekvation

Varje rät linje som inte är lodrät kan skrivas med samma sorts ekvation.
Den säger hur man får fram $y$ för varje punkt på linjen, och de två talen
i ekvationen talar om hur linjen ser ut.

::: formel "Räta linjens ekvation"
$$
y = kx + m
$$

- $k$ = riktningskoefficient, hur många steg linjen går upp när man går ett steg åt höger
- $m$ = det $y$-värde där linjen skär $y$-axeln

Om $k > 0$ stiger linjen, om $k < 0$ faller den och om $k = 0$ är den vågrät.
:::

::: graf
titel: y = kx + m
uttryck: k*x + m
ekvation: y = {k}x + {m}
lutningstriangel: ja
k: 2, -5, 5, 0.5
m: 1, -6, 6, 1
x: -6, 6
y: -6, 6
:::

## Ligger punkten på linjen?

En punkt ligger på linjen om dess koordinater uppfyller ekvationen. Sätt in
punktens $x$ och se om du får punktens $y$.

::: exempel "Exempel 1 — Läs av k och m"
hjälpmedel: utan
**Linjen $y = 3x - 2$ är given.<br>a)&nbsp;Vad är $k$ och $m$?<br>b)&nbsp;Ligger punkterna (2, 4) och $(-1, -4)$ på linjen?**

::: handskrift
typ: ma2a-kmekv
:::

::: textlosning
**a)** Talet framför $x$ är $k$ och det ensamma talet är $m$, med sitt tecken.

**Svar:** $k = 3$ och $m = -2$

**b)** Vi sätter in $x = 2$:

$$
y = 3 \cdot 2 - 2 = 4
$$

Vi får $y = 4$, som punktens $y$. Sedan $x = -1$:

$$
y = 3 \cdot (-1) - 2 = -5
$$

Vi får $-5$, men punktens $y$ är $-4$.

**Svar:** (2, 4) ligger på linjen, men $(-1, -4)$ gör det inte.
:::
:::

::: exempel "Exempel 2 — Linjens ekvation ur grafen"
hjälpmedel: utan
**Bestäm ekvationen för linjen i figuren.**

::: figur
<svg viewBox="-15 -27 202 362" width="274" height="491" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="En rät linje i ett koordinatsystem. Linjen skär y-axeln i 1 och går genom punkten 2 och 5."><line x1="0" y1="0" x2="0" y2="320" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="40" y1="0" x2="40" y2="320" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="80" y1="0" x2="80" y2="320" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="120" y1="0" x2="120" y2="320" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="160" y1="0" x2="160" y2="320" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0" y1="320" x2="160" y2="320" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0" y1="280" x2="160" y2="280" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0" y1="240" x2="160" y2="240" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0" y1="200" x2="160" y2="200" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0" y1="160" x2="160" y2="160" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0" y1="120" x2="160" y2="120" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0" y1="80" x2="160" y2="80" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0" y1="40" x2="160" y2="40" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0" y1="0" x2="160" y2="0" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="-10" y1="280" x2="176" y2="280" stroke="#1f2530" stroke-width="1.6"/><polygon points="184,280 174,275.5 174,284.5" fill="#1f2530"/><line x1="40" y1="330" x2="40" y2="-10" stroke="#1f2530" stroke-width="1.6"/><polygon points="40,-18 35.5,-8 44.5,-8" fill="#1f2530"/><text x="184" y="272" font-size="14" text-anchor="end" fill="#1f2530"><tspan font-style="italic">x</tspan></text><text x="49" y="-12" font-size="14" text-anchor="start" fill="#1f2530"><tspan font-style="italic">y</tspan></text><text x="0" y="296" font-size="12" text-anchor="middle" fill="#1f2530">−1</text><text x="80" y="296" font-size="12" text-anchor="middle" fill="#1f2530">1</text><text x="120" y="296" font-size="12" text-anchor="middle" fill="#1f2530">2</text><text x="160" y="296" font-size="12" text-anchor="middle" fill="#1f2530">3</text><text x="34" y="324" font-size="12" text-anchor="end" fill="#1f2530">−1</text><text x="34" y="244" font-size="12" text-anchor="end" fill="#1f2530">1</text><text x="34" y="204" font-size="12" text-anchor="end" fill="#1f2530">2</text><text x="34" y="164" font-size="12" text-anchor="end" fill="#1f2530">3</text><text x="34" y="124" font-size="12" text-anchor="end" fill="#1f2530">4</text><text x="34" y="84" font-size="12" text-anchor="end" fill="#1f2530">5</text><text x="34" y="44" font-size="12" text-anchor="end" fill="#1f2530">6</text><text x="34" y="4" font-size="12" text-anchor="end" fill="#1f2530">7</text><text x="34" y="296" font-size="12" text-anchor="end" fill="#1f2530">0</text><path d="M0.0 320.0 L160.0 0.0" fill="none" stroke="#2563c9" stroke-width="2.2" stroke-linecap="butt"/></svg>
:::

::: handskrift
typ: ma2a-linjegraf
:::

::: textlosning
Linjen skär $y$-axeln i 1, så $m = 1$. Från den punkten går vi ett steg åt höger. Då har linjen gått två steg upp, så $k = 2$.

**Svar:** $y = 2x + 1$
:::
:::

## Parallella linjer

Två linjer med samma riktningskoefficient lutar lika mycket. De är
**parallella** och skär aldrig varandra, om de inte är samma linje.

::: formel "Parallella linjer"
Linjerna $y = k_1 x + m_1$ och $y = k_2 x + m_2$ är parallella om $k_1 = k_2$.
:::

::: exempel "Exempel 3 — En parallell linje genom en punkt"
hjälpmedel: utan
**Bestäm ekvationen för den linje som är parallell med $y = 2x + 5$ och går genom punkten (3, 4).**

::: handskrift
typ: ma2a-parallell
:::

::: textlosning
Parallella linjer har samma $k$, så den nya linjen har $k = 2$:

$$
y = 2x + m
$$

Punkten (3, 4) ligger på linjen. Vi sätter in $x = 3$ och $y = 4$:

$$
4 = 2 \cdot 3 + m
$$

$$
4 = 6 + m
$$

Vi subtraherar 6 i båda led:

$$
m = -2
$$

**Svar:** $y = 2x - 2$
:::
:::

::: sammanfattning "Sammanfattning"
::: sampunkt "Ekvationen"
- $y = kx + m$
- $k$ = riktningskoefficient.
- $m$ = skärning med $y$-axeln.
:::

::: sampunkt "Lutning"
- $k > 0$: stiger.
- $k < 0$: faller.
- $k = 0$: vågrät.
:::

::: sampunkt "Punkt på linjen"
- Sätt in punktens $x$.
- Blir det punktens $y$ ligger den på linjen.
:::

::: sampunkt "Parallella linjer"
- Samma $k$.
- Bestäm $m$ med en punkt.
:::
:::
