---
id: ma1c-2.2
title: Förenkla uttryck
course: Matematik nivå 1c
chapter: Algebra och ekvationer
chapterNumber: 2
section: '2.2'
---

# Förenkla uttryck

När vi skriver ett uttryck på ett enklare sätt kallas det att **förenkla
uttryck**.

::: formel "Förenkla uttryck"
Vi kan bara lägga ihop **likadana termer** med varandra, det vill säga $x$-termer
för sig, $y$-termer för sig, $x^2$-termer för sig, konstanttermer för sig,
och så vidare. Var noga med att titta på tecknet framför varje term!
:::

En term som skrivs utan tal framför har koefficienten 1 eller −1: $x^2$ är
detsamma som $1x^2$, och $-x$ är detsamma som $-1x$.

::: exempel "Exempel 1 — Lägg ihop likadana termer (Grund)"
hjälpmedel: utan
**Förenkla<br>a)&nbsp;$8x + 3y - 2x + 9y$&emsp;&emsp;b)&nbsp;$5x^2 + 3x - x^2$**

::: handskrift
typ: likatermer
:::

::: textlosning
**a)** Vi samlar $x$-termerna för sig och $y$-termerna för sig. Vi ser att
$x$-termerna bildar $8x - 2x = 6x$ och $y$-termerna bildar $3y + 9y = 12y$:

$$
8x + 3y - 2x + 9y = 6x + 12y
$$

$6x$ och $12y$ är inte likadana termer, så uttrycket kan inte förenklas mer.

**Svar:** $6x + 12y$

**b)** Vi lägger ihop $x^2$-termerna för sig. Eftersom $-x^2$ är detsamma som
$-1x^2$ blir det $5x^2 - 1x^2 = 4x^2$. Termen $3x$ är ensam i sitt slag och
står kvar:

$$
5x^2 + 3x - x^2 = 4x^2 + 3x
$$

**Svar:** $4x^2 + 3x$
:::
:::

## Uttryck med parenteser

Du har 500 kr och köper en tröja för 100 kr med 20 kr i rabatt. Tröjan kostar
då $(100 - 20)$ kr, och du har kvar

$$
500 - (100 - 20) = 500 - 80 = 420
$$

Du kan också tänka att du först betalar hela priset, 100 kr, och sedan får
tillbaka rabatten, 20 kr:

$$
500 - 100 + 20 = 420
$$

Svaret blir detsamma. När parentesen togs bort blev $-20$ till $+20$, eftersom
rabatten minskar det du betalar och därför ökar det du har kvar. Så fungerar
det alltid när ett minustecken står framför en parentes.

::: formel "Addition och subtraktion med parentesuttryck"
När ett

- **plustecken** står framför en parentes kan parentesen tas bort *utan att
  ändra något inuti parentesen*:<br>
  $a + (b + c) = a + b + c$&emsp;&emsp;$a + (b - c) = a + b - c$
- **minustecken** står framför en parentes kan parentesen tas bort om man
  samtidigt ändrar tecknen på termerna inuti parentesen (plustecken blir
  minustecken och minustecken blir plustecken):<br>
  $a - (b + c) = a - b - c$&emsp;&emsp;$a - (b - c) = a - b + c$
:::

::: exempel "Exempel 2 — Minustecken framför parentes (Grund)"
hjälpmedel: utan
**Förenkla $20x - (5 + 3x - 7y)$.**

::: handskrift
typ: minusparentes
:::

::: textlosning
Minustecknet framför parentesen gör att alla tecken inuti parentesen byts
när parentesen tas bort:

$$
20x - (5 + 3x - 7y) = 20x - 5 - 3x + 7y = 17x - 5 + 7y
$$

**Svar:** $17x - 5 + 7y$
:::
:::

::: exempel "Exempel 3 — Rektangelns omkrets (Grund)"
hjälpmedel: utan
**Teckna ett förenklat uttryck för omkretsen till rektangeln nedan.**

::: figur
<svg viewBox="16 4 206 118" width="261" height="149" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="En rektangel med höjden x och bredden 2x plus 3."><rect x="20" y="8" width="180" height="84" fill="#9ccfae" stroke="#4f7d47" stroke-width="1.4"/><text x="208" y="55" font-size="15" fill="#1f2530"><tspan font-style="italic">x</tspan></text><text x="110" y="114" font-size="15" text-anchor="middle" fill="#1f2530">2<tspan font-style="italic">x</tspan> + 3</text></svg>
:::

::: handskrift
typ: omkrets
:::

::: textlosning
Eftersom motstående sidor i en rektangel är lika långa måste vänstersidan
vara $x$ och ovansidan vara $2x + 3$. Omkretsen fås genom att lägga ihop
alla sidor, det vill säga som

$$
(2x + 3) + (2x + 3) + x + x = 2x + 3 + 2x + 3 + x + x = 6x + 6
$$

**Svar:** $6x + 6$
:::
:::

::: sammanfattning "Sammanfattning"

::: sampunkt "Förenkla uttryck"
- Att skriva samma uttryck på ett enklare sätt.
- Bara **likadana termer** får läggas ihop: $x$-termer för sig,
  $y$-termer för sig, $x^2$-termer för sig och konstanttermer för sig.
- $x$ och $x^2$ är **inte** likadana termer.
:::

::: sampunkt "Titta på tecknet"
- Tecknet framför en term hör till den termen.
- I $8x + 3y - 2x + 9y$ ger $x$-termerna $8x - 2x = 6x$ och $y$-termerna
  $3y + 9y = 12y$.
- $x^2$ betyder $1x^2$, och $-x$ betyder $-1x$.
:::

::: sampunkt "Plustecken framför parentes"
- Parentesen kan tas bort **utan att något ändras**.
- $a + (b - c) = a + b - c$
:::

::: sampunkt "Minustecken framför parentes"
- Parentesen kan tas bort om **alla tecken inuti byts**.
- $a - (b + c) = a - b - c$
- $a - (b - c) = a - b + c$
- Vanligt fel: att bara byta tecken på den första termen.
:::
:::
