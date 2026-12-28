---
id: ma1c-1.6
title: Potenser med positiva heltalsexponenter
course: Matematik nivå 1c
chapter: Aritmetik
chapterNumber: 1
section: '1.6'
---

# Potenser med positiva heltalsexponenter

::: video
ankare: genomgang-film
titel: Genomgång: Potenser med positiva heltalsexponenter
youtube: NLc288UFUes
:::

En lång addition av lika termer kan skrivas kortare som en multiplikation:
$3 + 3 + 3 + 3 + 3 = 5 \cdot 3$. På liknande sätt kan en lång multiplikation av
lika faktorer skrivas kortare som en **potens**:

$$
\underbrace{3 \cdot 3 \cdot 3 \cdot 3 \cdot 3}_{5 \text{ faktorer}} = 3^5
$$

$3^5$ utläses "3 upphöjt till 5". Talet 3 är potensens **bas** och talet 5 är
dess **exponent**, se figuren nedan. Basen talar om vilket tal som multipliceras,
och exponenten talar om hur många faktorerna är.

::: figur
<svg viewBox="50 26 190 74" width="190" height="74" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="Potensen 3 upphöjt till 5. Trean är märkt bas, femman är märkt exponent och en klammer under hela uttrycket är märkt potens. Peka eller tryck på en del så framhävs den och dess namn." style="overflow:visible"><style>.q16-g{cursor:pointer;outline:none}.q16-g .q16-t{transition:transform .18s ease;transform-box:fill-box;transform-origin:center}.q16-g:hover .q16-t,.q16-g:focus .q16-t{transform:scale(1.25)}.q16-g line{transition:stroke-width .18s ease}.q16-g:hover line,.q16-g:focus line{stroke-width:2.2}.q16-g path{transition:stroke-width .18s ease}.q16-g:hover path,.q16-g:focus path{stroke-width:2.8}.q16-g:hover .q16-lbl,.q16-g:focus .q16-lbl{font-weight:600}</style><g class="q16-g" tabindex="0"><rect x="96" y="66" width="56" height="32" fill="transparent"/><path d="M109 67 V73 H138 V67" fill="none" stroke="#2563c9" stroke-width="1.6"/><text x="123.500" y="91" font-size="14" text-anchor="middle" fill="#2563c9" class="q16-lbl">potens</text></g><g class="q16-g" tabindex="0"><rect x="52" y="44" width="70" height="20" fill="transparent"/><text x="78" y="59" font-size="14" text-anchor="end" fill="#4a7d3a" class="q16-lbl">bas</text><line x1="82" y1="54" x2="107" y2="54" stroke="#4a7d3a" stroke-width="1.2"/><text x="118" y="61" font-size="20" font-weight="600" text-anchor="middle" fill="#4a7d3a" class="q16-t">3</text></g><g class="q16-g" tabindex="0"><rect x="126" y="30" width="112" height="22" fill="transparent"/><text x="170" y="47" font-size="14" text-anchor="start" fill="#c8324a" class="q16-lbl">exponent</text><line x1="140" y1="42" x2="166" y2="42" stroke="#c8324a" stroke-width="1.2"/><text x="131" y="49" font-size="14" font-weight="600" text-anchor="middle" fill="#c8324a" class="q16-t">5</text></g></svg>

En potens består av en bas och en exponent. Peka eller tryck på en del så framhävs den och dess namn.
:::

::: tips "Potensform och faktorform"
När ett tal skrivs

- som en **potens** (med bas och exponent) är det skrivet i **potensform**
- med sina **faktorer** (som en multiplikation) är det skrivet i
  **faktorform** eller **som en produkt**.

Exempel: $3^5$ är skrivet i potensform. $3 \cdot 3 \cdot 3 \cdot 3 \cdot 3$
är skrivet i faktorform.
:::

::: tips "Utläsningar"
- Exponenten **2** kan även utläsas "i kvadrat". $7^2$ utläses då "7 i kvadrat".
- Exponenten **3** kan även utläsas "i kubik". $7^3$ utläses då "7 i kubik".
:::

När vi räknar med potenser använder vi **potenslagarna**. De följer direkt av
vad en potens betyder, vilket kolumnen till höger i tabellen visar.

::: formel "Potenslagarna"
| Potenslag | Exempel | Varför? |
| --- | --- | --- |
| $a^x \cdot a^y = a^{x+y}$ | $7^2 \cdot 7^3 = 7^{2+3} = 7^5$ | $(7 \cdot 7) \cdot (7 \cdot 7 \cdot 7) = 7^5$ |
| $\dfrac{a^x}{a^y} = a^{x-y}$ | $\dfrac{7^5}{7^3} = 7^{5-3} = 7^2$ | $\dfrac{7 \cdot 7 \cdot 7 \cdot 7 \cdot 7}{7 \cdot 7 \cdot 7} = 7 \cdot 7 = 7^2$ |
| $(a^x)^y = a^{x \cdot y}$ | $(7^2)^3 = 7^{2 \cdot 3} = 7^6$ | $7^2 \cdot 7^2 \cdot 7^2 = 7^{2+2+2} = 7^6$ |
| $\left(\dfrac{a}{b}\right)^{\!x} = \dfrac{a^x}{b^x}$ | $\left(\dfrac{5}{3}\right)^{\!2} = \dfrac{5^2}{3^2}$ | $\dfrac{5}{3} \cdot \dfrac{5}{3} = \dfrac{5 \cdot 5}{3 \cdot 3} = \dfrac{5^2}{3^2}$ |
| $(ab)^x = a^x \cdot b^x$ | $(3 \cdot 4)^2 = 3^2 \cdot 4^2$ | $3 \cdot 4 \cdot 3 \cdot 4 = 3 \cdot 3 \cdot 4 \cdot 4 = 3^2 \cdot 4^2$ |

De två första lagarna gäller bara när potenserna har **samma bas**. Nämnaren i
ett bråk får inte vara noll.
:::

**Varning!** Potenslagarna gäller för multiplikation och division, inte för
addition. Till exempel är $2^3 + 2^2 = 8 + 4 = 12$, medan $2^{3+2} = 2^5 = 32$.

::: exempel "Exempel 1 — Tecken och potenser (Grund)"
hjälpmedel: utan
**Beräkna<br>a)&nbsp;$(-9)^2$&emsp;&emsp;b)&nbsp;$-9^2$**

::: handskrift
typ: potenstecken
:::

::: textlosning
**a)** Minustecknet står i parentesen, så hela talet −9 är basen. När två
negativa tal multipliceras blir produkten positiv:

$$
(-9)^2 = (-9) \cdot (-9) = 81
$$

**Svar:** 81

**b)** Här finns ingen parentes. Då är basen bara 9, och minustecknet står
*utanför* potensen:

$$
-9^2 = -9 \cdot 9 = -81
$$

**Svar:** −81
:::
:::

::: exempel "Exempel 2 — Skriv som en potens (Grund)"
hjälpmedel: utan
**Skriv 64 som en potens med basen 4.**

::: handskrift
typ: potensskriv
:::

::: textlosning
Hur många fyror ska multipliceras för att produkten ska bli 64? Vi prövar oss
fram:

$$
4 \cdot 4 = 16 \quad \text{(för litet)}
$$

$$
4 \cdot 4 \cdot 4 = 16 \cdot 4 = 64 \quad \text{(stämmer)}
$$

Det behövs tre fyror, så exponenten är 3.

**Svar:** $4^3$
:::
:::

::: exempel "Exempel 3 — Utveckla en parentes (Grund)"
hjälpmedel: utan
**Utveckla $(7x)^2$.**

::: handskrift
typ: potensutveckla
:::

::: textlosning
*Alla faktorer* inne i parentesen ska upphöjas till 2:

$$
(7x)^2 = 7^2 \cdot x^2 = 49x^2
$$

**Svar:** $49x^2$
:::
:::

::: exempel "Exempel 4 — Förenkla ett bråk med potenser (Grund)"
hjälpmedel: utan
**Förenkla $\dfrac{42x^5}{x^2}$.**

::: handskrift
typ: potensforenkla
:::

::: textlosning
Täljaren och nämnaren har samma bas, $x$, så vi använder potenslagen för
division. Talet 42 hör inte till potensen och står kvar:

$$
\frac{42x^5}{x^2} = 42x^{5-2} = 42x^3
$$

**Svar:** $42x^3$
:::
:::

::: exempel "Exempel 5 — Potensekvation med samma bas (Mellan)"
hjälpmedel: utan
**Lös ekvationen $8^m \cdot 8^5 = 8^7$.**

::: handskrift
typ: potensekvation
:::

::: textlosning
Vi skriver vänsterledet som en enda potens av 8. När potenser med samma bas
multipliceras adderas exponenterna:

$$
8^m \cdot 8^5 = 8^7
$$

$$
8^{m+5} = 8^7
$$

Nu är båda led en enda potens av 8. Då måste exponenterna vara lika:

$$
m + 5 = 7
$$

Vi subtraherar 5 från båda led:

$$
m + 5 - 5 = 7 - 5
$$

$$
m = 2
$$

*Kontroll:* $8^2 \cdot 8^5 = 8^{2+5} = 8^7$. Det stämmer.

**Svar:** $m = 2$
:::
:::

::: exempel "Exempel 6 — Förenkla ett bråkuttryck med potenser (Avancerad)"
hjälpmedel: utan
**Förenkla $\dfrac{27^{5x}}{3^x + 3^x + 3^x}$.**

::: handskrift
typ: potensbrak
:::

::: textlosning
Planen är att skriva både täljaren och nämnaren som *en* potens, och att ge de
två potenserna samma bas. Sedan kan vi använda potenslagen för division.

Nämnaren är en summa av tre lika termer. Den kan skrivas som en
multiplikation:

$$
\frac{27^{5x}}{3^x + 3^x + 3^x} = \frac{27^{5x}}{3 \cdot 3^x}
$$

Eftersom $3 = 3^1$ kan nämnaren skrivas som *en* potens:

$$
\frac{27^{5x}}{3 \cdot 3^x} = \frac{27^{5x}}{3^1 \cdot 3^x} = \frac{27^{5x}}{3^{1+x}}
$$

Sedan ger vi potenserna samma bas. Eftersom $27 = 3^3$ gäller

$$
\frac{27^{5x}}{3^{1+x}} = \frac{(3^3)^{5x}}{3^{1+x}} = \frac{3^{15x}}{3^{1+x}}
$$

Basen är nu 3 i både täljaren och nämnaren, så exponenterna subtraheras. Sätt
parentes kring nämnarens exponent, eftersom hela exponenten ska dras bort:

$$
\begin{aligned}
\frac{3^{15x}}{3^{1+x}} &= 3^{15x - (1+x)} \\[0.7em]
&= 3^{15x - 1 - x} = 3^{14x - 1}
\end{aligned}
$$

**Svar:** $3^{14x-1}$
:::
:::

::: sammanfattning "Sammanfattning"

::: sampunkt "Potens, bas och exponent"
- $3^5$ betyder $3 \cdot 3 \cdot 3 \cdot 3 \cdot 3$.
- **Basen** är talet som multipliceras, **exponenten** är antalet faktorer.
- **Potensform**: $3^5$. **Faktorform**: $3 \cdot 3 \cdot 3 \cdot 3 \cdot 3$.
- Exponenten 2 utläses "i kvadrat", exponenten 3 "i kubik".
:::

::: sampunkt "Potenslagarna"
- $a^x \cdot a^y = a^{x+y}$
- $\dfrac{a^x}{a^y} = a^{x-y}$
- $(a^x)^y = a^{x \cdot y}$
- $(ab)^x = a^x b^x$ och
  $\left(\dfrac{a}{b}\right)^{x} = \dfrac{a^x}{b^x}$
:::

::: sampunkt "Villkoret för de två första"
- Att addera eller subtrahera exponenter kräver **samma bas**.
- $2^3 \cdot 5^3$ går alltså inte att slå ihop till en potens av
  2 eller 5.
:::

::: sampunkt "Se upp med tecknet"
- $(-9)^2 = 81$: minustecknet ingår i basen.
- $-9^2 = -81$: bara nian upphöjs, minustecknet står utanför.
- Parentesen avgör alltså helt.
:::

::: sampunkt "Vanliga uppgiftstyper"
- Skriv om ett tal som potens med given bas: $64 = 4^3$.
- Utveckla en parentes: $(7x)^2 = 49x^2$. **Både** talet och variabeln
  upphöjs.
- Lös potensekvation med samma bas: jämför exponenterna direkt.
:::
:::
