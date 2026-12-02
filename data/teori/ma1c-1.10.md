---
id: ma1c-1.10
title: Prioriteringsregler
course: Matematik nivå 1c
chapter: Aritmetik
chapterNumber: 1
section: '1.10'
---

# Prioriteringsregler

::: härledning "Introduktion"
Beräkningen $5 + 2 \cdot 3$ ger olika svar beroende på i vilken ordning man
räknar.

Om vi först räknar ut $5 + 2$ får vi

$$
\mathbf{5 + 2} \cdot 3 = \mathbf{7} \cdot 3 = 21
$$

Om vi i stället räknar ut $2 \cdot 3$ först får vi

$$
5 + \mathbf{2 \cdot 3} = 5 + 6 = 11
$$

Eftersom svaren blir olika spelar ordningen på räkneoperationerna roll.
:::

Regler för vilka beräkningar man ska utföra först kallas
**prioriteringsregler**.

::: formel "Prioriteringsregler"
1. **Parenteser**: ( )
2. **Potenser**: $a^b$
3. **Multiplikation och division**: $\cdot$ och /
4. **Addition och subtraktion**: + och −
:::

Den korrekta uträkningen för exemplet ovan är alltså att först beräkna
multiplikationen, så

$$
5 + 2 \cdot 3 = 5 + 6 = 11
$$

::: kuriosa "Mattedjävulen"
"Mattedjävulen" är en bild för att komma ihåg prioriteringsreglerna. Läs
den uppifrån och ner!

::: figur
<svg viewBox="10 2 415 164" width="563" height="223" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="Mattedjävulen: ett ansikte byggt av räknesymboler. Hornen är parenteser, ögonbrynen är upphöjt-tecken, ögonen är en multiplikationspunkt och ett divisionsstreck, näsan är ett plustecken och munnen ett minustecken. Bredvid listas ordningen: parenteser, potenser, multiplikation och division, addition och subtraktion. Peka eller tryck på en ansiktsdel så framhävs dess rad i listan." style="overflow:visible"><style>.q110-g{cursor:pointer;outline:none}.q110-g .q110-p{transition:transform .18s ease;transform-box:fill-box;transform-origin:center}.q110-g:hover .q110-p,.q110-g:focus .q110-p{transform:scale(1.18)}.q110-g .q110-r{transition:fill .18s ease}.q110-g:hover .q110-r,.q110-g:focus .q110-r{fill:#c0397c;font-weight:600}.q110-g .q110-box{transition:fill .18s ease}.q110-g:hover .q110-box,.q110-g:focus .q110-box{fill:#c0397c}</style><circle cx="90" cy="98" r="60" fill="#4fb8bd"/><g class="q110-g" tabindex="0"><rect x="42" y="2" width="96" height="44" fill="transparent"/><g class="q110-p"><path d="M60,48 C48,36 46,20 56,8" fill="none" stroke="#c0397c" stroke-width="5" stroke-linecap="round"/><path d="M120,48 C132,36 134,20 124,8" fill="none" stroke="#c0397c" stroke-width="5" stroke-linecap="round"/></g><text x="400" y="28" font-size="14" text-anchor="end" fill="#1f2530" class="q110-r">Parenteser</text><rect x="410" y="18" width="11" height="11" fill="none" stroke="#1f2530" stroke-width="1.2" class="q110-box"/></g><g class="q110-g" tabindex="0"><rect x="56" y="64" width="68" height="26" fill="transparent"/><g class="q110-p"><polyline points="60,84 71,70 82,84" fill="none" stroke="#c0397c" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round"/><polyline points="98,84 109,70 120,84" fill="none" stroke="#c0397c" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round"/></g><text x="400" y="60" font-size="14" text-anchor="end" fill="#1f2530" class="q110-r">Potenser</text><rect x="410" y="50" width="11" height="11" fill="none" stroke="#1f2530" stroke-width="1.2" class="q110-box"/></g><g class="q110-g" tabindex="0"><rect x="52" y="94" width="74" height="22" fill="transparent"/><g class="q110-p"><circle cx="64" cy="106" r="5" fill="#c0397c"/><line x1="100" y1="112" x2="118" y2="92" stroke="#c0397c" stroke-width="4.5" stroke-linecap="round"/></g><text x="400" y="92" font-size="14" text-anchor="end" fill="#1f2530" class="q110-r">Multiplikation och division</text><rect x="410" y="82" width="11" height="11" fill="none" stroke="#1f2530" stroke-width="1.2" class="q110-box"/></g><g class="q110-g" tabindex="0"><rect x="72" y="116" width="36" height="42" fill="transparent"/><g class="q110-p"><line x1="76" y1="130" x2="104" y2="130" stroke="#c0397c" stroke-width="4.5" stroke-linecap="round"/><line x1="90" y1="116" x2="90" y2="144" stroke="#c0397c" stroke-width="4.5" stroke-linecap="round"/></g><g class="q110-p"><line x1="78" y1="152" x2="102" y2="152" stroke="#c0397c" stroke-width="4.5" stroke-linecap="round"/></g><text x="400" y="139" font-size="14" text-anchor="end" fill="#1f2530" class="q110-r">Addition och subtraktion</text><rect x="410" y="129" width="11" height="11" fill="none" stroke="#1f2530" stroke-width="1.2" class="q110-box"/></g></svg>

Hornen är parenteser, ögonbrynen potenser, ögonen multiplikation och
division, näsan addition och munnen subtraktion. Peka eller tryck på en
ansiktsdel så framhävs dess rad i ordningen bredvid.
:::
:::

Nu är det också dags att gå igenom några viktiga begrepp, nämligen vad
delarna heter vid olika räknesätt. Lär dig dessa utantill!

::: formel "Räknesättens delar"
| Räknesätt | Delarna | Svar | Exempel |
| --- | --- | --- | --- |
| Addition | term + term | summa | $3 + 2 = 5$ |
| Subtraktion | term − term | differens | $5 - 2 = 3$ |
| Multiplikation | faktor · faktor | produkt | $3 \cdot 4 = 12$ |
| Division | $\dfrac{\text{täljare}}{\text{nämnare}}$ | kvot | $12/4 = 3$ |
:::

::: exempel "Exempel 1 — Räkna i rätt ordning (Grund)"
hjälpmedel: utan
**Beräkna<br>a)&nbsp;$5 \cdot (3 + 6)$&emsp;&emsp;b)&nbsp;$8 \cdot 10 - (4 \cdot 2 - 3)$&emsp;&emsp;c)&nbsp;$9 \cdot 5 - (10 - 7)^2$&emsp;&emsp;d)&nbsp;$\dfrac{15}{5 - 2}$**

::: handskrift
typ: prioritering
:::

::: textlosning
**a)** Beräkna parentesen först:

$$
5 \cdot (3 + 6) = 5 \cdot 9 = 45
$$

**Svar:** 45

**b)** Multiplikationen i parentesen först, sedan parentesen, sedan
multiplikationen och till sist differensen:

$$
8 \cdot 10 - (4 \cdot 2 - 3) = 8 \cdot 10 - (8 - 3) = 8 \cdot 10 - 5 = 80 - 5 = 75
$$

**Svar:** 75

**c)** Parentesen först, sedan potensen, sedan multiplikationen och till
sist differensen:

$$
9 \cdot 5 - (10 - 7)^2 = 9 \cdot 5 - 3^2 = 9 \cdot 5 - 9 = 45 - 9 = 36
$$

**Svar:** 36

**d)** I divisioner finns "osynliga" parenteser. Man kan tänka sig att det
är en parentes kring täljaren och nämnaren — nämnaren beräknas först:

$$
\frac{15}{5 - 2} = \frac{15}{(5 - 2)} = \frac{15}{3} = 5
$$

**Svar:** 5
:::
:::

::: sammanfattning "Sammanfattning"

::: sampunkt "Varför ordningen spelar roll"
- $5 + 2 \cdot 3$ ger 21 om man adderar först, men 11 om man
  multiplicerar först.
- Bara det ena är rätt, så det behövs regler.
:::

::: sampunkt "Prioriteringsreglerna"
1. **Parenteser**
2. **Potenser**
3. **Multiplikation och division**
4. **Addition och subtraktion**
- Inom samma nivå räknar man från **vänster till höger**.
:::

::: sampunkt "Räknesättens delar"
- **Addition**: term + term = **summa**.
- **Subtraktion**: term − term = **differens**.
- **Multiplikation**: faktor · faktor = **produkt**.
- **Division**: täljare genom nämnare = **kvot**.
:::

::: sampunkt "Bråkstrecket är en osynlig parentes"
- Ett bråkstreck grupperar hela täljaren och hela nämnaren.
- $\dfrac{5 + 3}{2}$ betyder $\dfrac{8}{2} = 4$, inte
  $5 + \dfrac{3}{2}$.
:::
:::
