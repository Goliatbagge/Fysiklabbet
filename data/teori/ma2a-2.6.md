---
id: ma2a-2.6
title: Additionsmetoden
course: Matematik nivå 2a
chapter: Räta linjer och ekvationssystem
chapterNumber: 2
section: '2.6'
---

# Additionsmetoden

Summan av två tal är 10. Skillnaden mellan dem är 4. Vilka är talen? Kalla det större talet $x$
och det mindre $y$. Då gäller

$$
\begin{cases} x + y = 10 & (1) \\ x - y = 4 & (2) \end{cases}
$$

Substitutionsmetoden fungerar, men här finns en snabbare väg. Vi lägger ihop de två
ekvationerna. Metoden heter **additionsmetoden**.

## Addera två ekvationer

I en ekvation är vänsterledet och högerledet lika mycket. När vi adderar två ekvationer lägger
vi därför till lika mycket i båda led, och likheten gäller fortfarande. Vi adderar
vänsterleden för sig och högerleden för sig:

$$
\begin{array}{rcr} x + y & = & 10 \\ {} + \quad x - y & = & 4 \\ \hline 2x & = & 14 \end{array}
$$

$y$ försvann, eftersom $+y$ och $-y$ **tar ut varandra**: $y - y = 0$. Figuren visar varför
det blir två hela $x$. I ekvation (2) saknas biten $y$. När vi adderar fyller $y$ från ekvation (1) den luckan:

::: figur
<svg viewBox="4 2 292 363" width="327" height="407" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, sans-serif" role="img" aria-label="Tre staplar. Den första består av x och y och är 10 lång. Den andra är x där biten y är borttagen, och det som är kvar är 4 långt. Den tredje visar summan: biten y från den första stapeln fyller luckan i den andra, så att det blir två hela x som tillsammans är 14 långa."><text x="10" y="18" font-size="16" text-anchor="start" fill="#1f2933">(1)&#160;&#160;<tspan font-style="italic">x</tspan> + <tspan font-style="italic">y</tspan> = 10</text><rect x="10" y="28" width="140" height="34" fill="#dce9f7" stroke="#1f2933" stroke-width="1.5"/><rect x="150" y="28" width="60" height="34" fill="#f8e0c8" stroke="#1f2933" stroke-width="1.5"/><text x="80" y="51" font-size="18" text-anchor="middle" fill="#1f5fa8"><tspan font-style="italic">x</tspan></text><text x="180" y="51" font-size="18" text-anchor="middle" fill="#b8480f"><tspan font-style="italic">y</tspan></text><line x1="18" y1="75" x2="202" y2="75" stroke="#4b5563" stroke-width="1.4"/><polygon points="11,75 20,71 20,79" fill="#4b5563"/><polygon points="209,75 200,71 200,79" fill="#4b5563"/><text x="110" y="94" font-size="15" text-anchor="middle" fill="#1f2933">10</text><text x="10" y="130" font-size="16" text-anchor="start" fill="#1f2933">(2)&#160;&#160;<tspan font-style="italic">x</tspan> − <tspan font-style="italic">y</tspan> = 4</text><rect x="10" y="140" width="80" height="34" fill="#dce9f7" stroke="#1f2933" stroke-width="1.5"/><rect x="90" y="140" width="60" height="34" fill="none" stroke="#b8480f" stroke-width="1.5" stroke-dasharray="5 4"/><text x="120" y="163" font-size="17" text-anchor="middle" fill="#b8480f">−<tspan font-style="italic">y</tspan></text><line x1="18" y1="187" x2="82" y2="187" stroke="#4b5563" stroke-width="1.4"/><polygon points="11,187 20,183 20,191" fill="#4b5563"/><polygon points="89,187 80,183 80,191" fill="#4b5563"/><text x="50" y="206" font-size="15" text-anchor="middle" fill="#1f2933">4</text><text x="10" y="242" font-size="16" text-anchor="start" fill="#1f2933">(1) + (2)&#160;&#160;2<tspan font-style="italic">x</tspan> = 14</text><rect x="10" y="252" width="140" height="34" fill="#dce9f7" stroke="#1f2933" stroke-width="1.5"/><rect x="150" y="252" width="80" height="34" fill="#dce9f7" stroke="#1f2933" stroke-width="1.5" stroke-opacity="0"/><rect x="230" y="252" width="60" height="34" fill="#f8e0c8" stroke="#1f2933" stroke-width="1.5" stroke-opacity="0"/><rect x="150" y="252" width="140" height="34" fill="none" stroke="#1f2933" stroke-width="1.5"/><line x1="230" y1="252" x2="230" y2="286" stroke="#b8480f" stroke-width="1.5" stroke-dasharray="5 4"/><text x="260" y="275" font-size="18" text-anchor="middle" fill="#b8480f"><tspan font-style="italic">y</tspan></text><line x1="18" y1="299" x2="142" y2="299" stroke="#4b5563" stroke-width="1.4"/><polygon points="11,299 20,295 20,303" fill="#4b5563"/><polygon points="149,299 140,295 140,303" fill="#4b5563"/><text x="80" y="318" font-size="15" text-anchor="middle" fill="#1f2933"><tspan font-style="italic">x</tspan></text><line x1="158" y1="299" x2="282" y2="299" stroke="#4b5563" stroke-width="1.4"/><polygon points="151,299 160,295 160,303" fill="#4b5563"/><polygon points="289,299 280,295 280,303" fill="#4b5563"/><text x="220" y="318" font-size="15" text-anchor="middle" fill="#1f2933"><tspan font-style="italic">x</tspan></text><line x1="18" y1="338" x2="282" y2="338" stroke="#4b5563" stroke-width="1.4"/><polygon points="11,338 20,334 20,342" fill="#4b5563"/><polygon points="289,338 280,334 280,342" fill="#4b5563"/><text x="150" y="357" font-size="15" text-anchor="middle" fill="#1f2933">14</text></svg>
:::

$2x = 14$ ger $x = 7$. Detta i ekvation (1), $x + y = 10$, ger $y = 3$. Talen är 7 och 3.

::: formel "Additionsmetoden"
1. Skriv variablerna i samma ordning i båda ekvationerna.
2. Se till att den ena variabeln har samma tal framför sig i båda ekvationerna, men olika tecken. Multiplicera en ekvation eller båda om det behövs.
3. Addera ekvationerna, så att variabeln försvinner. Lös ekvationen.
4. Sätt in värdet i en av de tidigare ekvationerna och räkna ut den andra variabeln.
5. Kontrollera i den ekvation du inte använde i steg 4.
:::

::: exempel "Exempel 1 — Variabeln försvinner direkt (Grund)"
hjälpmedel: utan
**Lös ekvationssystemet med additionsmetoden.**

$$
\begin{cases} 3x + 2y = 19 & (1) \\ x - 2y = 1 & (2) \end{cases}
$$

::: handskrift
typ: ma2a-add1
:::

::: textlosning
I ekvation (1) står $+2y$ och i ekvation (2) står $-2y$. De tar ut varandra när vi adderar ekvationerna:

$$
\begin{array}{rcr} 3x + 2y & = & 19 \\ {} + \quad x - 2y & = & 1 \\ \hline 4x & = & 20 \end{array}
$$

Vi dividerar båda led med 4:

$$
\dfrac{4x}{\mathbf{4}} = \dfrac{20}{\mathbf{4}}
$$

$$
x = 5
$$

Nu vet vi $x$, men inte $y$. Detta i ekvation (1), $3x + 2y = 19$, ger

$$
3 \cdot 5 + 2y = 19
$$

$$
15 + 2y = 19
$$

Vi subtraherar 15 i båda led:

$$
15 + 2y \mathbin{\mathbf{-}} \mathbf{15} = 19 \mathbin{\mathbf{-}} \mathbf{15}
$$

$$
2y = 4
$$

Vi dividerar båda led med 2:

$$
\dfrac{2y}{\mathbf{2}} = \dfrac{4}{\mathbf{2}}
$$

$$
y = 2
$$

Kontroll i ekvation (2): $5 - 2 \cdot 2 = 1$. Det stämmer.

**Svar:** $x = 5$ och $y = 2$
:::
:::

## Multiplicera en ekvation först

Ofta tar termerna inte ut varandra direkt. Då multiplicerar du den ena ekvationen med ett tal
som du väljer själv. Likheten gäller fortfarande, om du multiplicerar **varje term i båda led**.

::: exempel "Exempel 2 — Multiplicera den ena ekvationen (Mellan)"
hjälpmedel: utan
**Lös ekvationssystemet med additionsmetoden.**

$$
\begin{cases} 2x + 3y = 18 & (1) \\ 3x - y = 5 & (2) \end{cases}
$$

::: handskrift
typ: ma2a-add2
:::

::: textlosning
I ekvation (1) står $+3y$. Om vi multiplicerar ekvation (2), $3x - y = 5$, med 3 får vi $-3y$. Vi multiplicerar hela ekvationen, alltså varje term i båda led:

$$
\mathbf{3} \cdot (3x - y) = \mathbf{3} \cdot 5
$$

$$
9x - 3y = 15 \qquad (3)
$$

Vi adderar ekvation (1) och (3):

$$
\begin{array}{rcr} 2x + 3y & = & 18 \\ {} + \quad 9x - 3y & = & 15 \\ \hline 11x & = & 33 \end{array}
$$

Vi dividerar båda led med 11:

$$
\dfrac{11x}{\mathbf{11}} = \dfrac{33}{\mathbf{11}}
$$

$$
x = 3
$$

Detta i ekvation (2), $3x - y = 5$, ger

$$
3 \cdot 3 - y = 5
$$

$$
9 - y = 5
$$

Vi adderar $y$ i båda led:

$$
9 - y \mathbin{\mathbf{+}} \boldsymbol{y} = 5 \mathbin{\mathbf{+}} \boldsymbol{y}
$$

$$
9 = 5 + y
$$

Vi subtraherar 5 i båda led:

$$
9 \mathbin{\mathbf{-}} \mathbf{5} = 5 + y \mathbin{\mathbf{-}} \mathbf{5}
$$

$$
4 = y
$$

Kontroll i ekvation (1): $2 \cdot 3 + 3 \cdot 4 = 6 + 12 = 18$. Det stämmer.

**Svar:** $x = 3$ och $y = 4$
:::
:::

Har termerna samma tecken multiplicerar du den ena ekvationen med ett negativt tal.

::: exempel "Exempel 3 — Termerna har samma tecken (Mellan)"
hjälpmedel: utan
**Lös ekvationssystemet med additionsmetoden.**

$$
\begin{cases} 5x + 2y = 24 & (1) \\ 3x + 2y = 16 & (2) \end{cases}
$$

::: handskrift
typ: ma2a-addsamma
:::

::: textlosning
I båda ekvationerna står $+2y$. Vi multiplicerar ekvation (2), $3x + 2y = 16$, med $-1$. Då byter alla termer tecken:

$$
\mathbf{-1} \cdot (3x + 2y) = \mathbf{-1} \cdot 16
$$

$$
-3x - 2y = -16 \qquad (3)
$$

Vi adderar ekvation (1) och (3):

$$
\begin{array}{rcr} 5x + 2y & = & 24 \\ {} + \quad -3x - 2y & = & -16 \\ \hline 2x & = & 8 \end{array}
$$

Vi dividerar båda led med 2:

$$
\dfrac{2x}{\mathbf{2}} = \dfrac{8}{\mathbf{2}}
$$

$$
x = 4
$$

Detta i ekvation (2), $3x + 2y = 16$, ger

$$
3 \cdot 4 + 2y = 16
$$

$$
12 + 2y = 16
$$

Vi subtraherar 12 i båda led:

$$
12 + 2y \mathbin{\mathbf{-}} \mathbf{12} = 16 \mathbin{\mathbf{-}} \mathbf{12}
$$

$$
2y = 4
$$

Vi dividerar båda led med 2:

$$
\dfrac{2y}{\mathbf{2}} = \dfrac{4}{\mathbf{2}}
$$

$$
y = 2
$$

Kontroll i ekvation (1): $5 \cdot 4 + 2 \cdot 2 = 20 + 4 = 24$. Det stämmer.

**Svar:** $x = 4$ och $y = 2$
:::
:::

## Multiplicera båda ekvationerna

Ibland räcker det inte att multiplicera den ena ekvationen med ett heltal. Då multiplicerar du
båda, var och en med sitt tal.

::: exempel "Exempel 4 — Multiplicera båda ekvationerna (Avancerad)"
hjälpmedel: utan
**Lös ekvationssystemet med additionsmetoden.**

$$
\begin{cases} 3x + 2y = 16 & (1) \\ 4x + 5y = 33 & (2) \end{cases}
$$

::: handskrift
typ: ma2a-add3
:::

::: textlosning
Framför $y$ står 2 och 5. Båda går att göra om till 10. Vi multiplicerar ekvation (1), $3x + 2y = 16$, med 5:

$$
\mathbf{5} \cdot (3x + 2y) = \mathbf{5} \cdot 16
$$

$$
15x + 10y = 80 \qquad (3)
$$

Vi multiplicerar ekvation (2), $4x + 5y = 33$, med $-2$, så att det blir $-10y$:

$$
\mathbf{-2} \cdot (4x + 5y) = \mathbf{-2} \cdot 33
$$

$$
-8x - 10y = -66 \qquad (4)
$$

Vi adderar ekvation (3) och (4):

$$
\begin{array}{rcr} 15x + 10y & = & 80 \\ {} + \quad -8x - 10y & = & -66 \\ \hline 7x & = & 14 \end{array}
$$

Vi dividerar båda led med 7:

$$
\dfrac{7x}{\mathbf{7}} = \dfrac{14}{\mathbf{7}}
$$

$$
x = 2
$$

Detta i ekvation (1), $3x + 2y = 16$, ger

$$
3 \cdot 2 + 2y = 16
$$

$$
6 + 2y = 16
$$

Vi subtraherar 6 i båda led:

$$
6 + 2y \mathbin{\mathbf{-}} \mathbf{6} = 16 \mathbin{\mathbf{-}} \mathbf{6}
$$

$$
2y = 10
$$

Vi dividerar båda led med 2:

$$
\dfrac{2y}{\mathbf{2}} = \dfrac{10}{\mathbf{2}}
$$

$$
y = 5
$$

Kontroll i ekvation (2): $4 \cdot 2 + 5 \cdot 5 = 8 + 25 = 33$. Det stämmer.

**Svar:** $x = 2$ och $y = 5$
:::
:::

## Välj metod

Båda metoderna ger samma svar. Välj den som ger minst att räkna.

| Så ser systemet ut | Metod |
|---|---|
| En variabel står ensam: $y = 3x - 2$ | Substitution |
| En variabel är lätt att lösa ut: $4x + y = 10$ | Substitution |
| Båda variablerna har tal framför sig: $2x + 5y = 9$ | Addition |
| Termerna tar ut varandra: $+3y$ och $-3y$ | Addition |

Försvinner båda variablerna när du adderar betyder det samma sak som i substitutionsmetoden.
Blir det kvar något falskt, som $0 = 5$, saknar systemet lösning. Blir det $0 = 0$ har systemet
oändligt många lösningar.

::: sammanfattning "Sammanfattning"
::: sampunkt "Additionsmetoden"
- Addera vänsterleden för sig och högerleden för sig.
- $+2y$ och $-2y$ tar ut varandra.
- Lös ekvationen och sätt in värdet.
- Kontrollera i den andra ekvationen.
:::

::: sampunkt "Multiplicera först"
- $+3y$ och $-y$: multiplicera den andra med 3.
- $+2y$ och $+2y$: multiplicera den ena med $-1$.
- $+2y$ och $+5y$: multiplicera med 5 och $-2$.
:::

::: sampunkt "Hela ekvationen"
- Varje term i **båda** led multipliceras.
- $3x - y = 5$ gånger 3 blir $9x - 3y = 15$
:::

::: sampunkt "Välj metod"
- Substitution: en variabel står ensam eller är lätt att lösa ut.
- Addition: båda variablerna har tal framför sig, eller termerna tar ut varandra.
:::
:::
