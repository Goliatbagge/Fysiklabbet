---
id: ma2a-4.2
title: Negativa och rationella exponenter
course: Matematik nivå 2a
chapter: Potenser och exponentialekvationer
chapterNumber: 4
section: '4.2'
---

# Negativa och rationella exponenter

Exponenten i $2^3$ visar att det är 3 faktorer. Men vad betyder $2^0$, $2^{-3}$ och
$25^{1/2}$? Det går inte att skriva ut noll faktorer, minus tre faktorer eller en halv faktor.

För tiopotenser har du redan sett svaret på en del av frågan: $10^0 = 1$ och
$10^{-3} = 0{,}001$. Nu ska du se varför det är så, att det gäller för alla baser, och vad en
exponent i bråkform betyder.

## Exponenten noll och negativa exponenter

Börja med $2^3 = 8$ och minska exponenten med 1 i taget. Då försvinner en tvåa varje gång,
så värdet delas med 2. Vi fortsätter med samma mönster förbi $2^1$:

::: stegvis
| Potens | Värde |
| --- | --- |
| $2^3$ | $8$ |
| $2^2$ | $\dfrac{8}{2}$ $= 4$ |
| $2^1$ | $\dfrac{4}{2}$ $= 2$ |
| $2^0$ | $\dfrac{2}{2}$ $= 1$ |
| $2^{-1}$ | $\dfrac{1}{2}$ |
| $2^{-2}$ | $\dfrac{1}{4}$ |
| $2^{-3}$ | $\dfrac{1}{8}$ |
:::

$2^0$ blir 1, och $2^{-3}$ blir $\dfrac{1}{8} = \dfrac{1}{2^3}$.

Lagen för division ger samma svar för alla baser. I $\dfrac{a^3}{a^3}$ delas ett tal med sig
självt, så värdet är 1. Lagen ger $a^{3 - 3} = a^0$. Alltså är $a^0 = 1$.

I $\dfrac{a^2}{a^5}$ tar två faktorer ut varandra:

$$
\dfrac{a^2}{a^5} = \dfrac{a \cdot a}{a \cdot a \cdot a \cdot a \cdot a} = \dfrac{1}{a^3}
$$

Lagen ger $a^{2 - 5} = a^{-3}$. Alltså är $a^{-3} = \dfrac{1}{a^3}$.

::: formel "Exponenten noll och negativa exponenter"
$$
a^0 = 1 \qquad (a \neq 0)
$$

$$
a^{-n} = \dfrac{1}{a^n} \qquad (a \neq 0)
$$

En negativ exponent betyder 1 delat med potensen.
:::

::: exempel "Exempel 1 — Exponenten noll och negativa exponenter (Grund)"
hjälpmedel: utan
**Beräkna<br>a)&nbsp;$7^0$&emsp;&emsp;b)&nbsp;$4^{-2}$&emsp;&emsp;c)&nbsp;$5^{-1}$, svara i decimalform**

::: handskrift
typ: ma2a-potneg
:::

::: textlosning
**a)** Exponenten noll ger alltid 1:

$$
7^0 = 1
$$

**Svar:** 1

**b)** Den negativa exponenten betyder 1 delat med $4^2$:

$$
4^{-2} = \dfrac{1}{4^2} = \dfrac{1}{16}
$$

**Svar:** $\dfrac{1}{16}$

**c)** Den negativa exponenten betyder 1 delat med $5^1$:

$$
5^{-1} = \dfrac{1}{5^1} = \dfrac{1}{5} = 0{,}2
$$

**Svar:** 0,2
:::
:::

## Rötter

Du kan redan kvadratroten: $\sqrt{25} = 5$, eftersom $5^2 = 25$. Det finns fler rötter.

- **Tredjeroten** ur 8 skrivs $\sqrt[\scriptstyle 3]{8}$. Den är 2, eftersom $2^3 = 8$.
- **Fjärderoten** ur 16 skrivs $\sqrt[\scriptstyle 4]{16}$. Den är 2, eftersom $2^4 = 16$.

Det lilla talet i rottecknet visar vilken exponent det gäller.

::: figur
<svg viewBox="2 2 236 144" width="276" height="168" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, sans-serif" role="img" aria-label="En kvadrat med arean 25 rutor har sidan 5, som är kvadratroten ur 25. En kub med volymen 8 små kuber har kanten 2, som är tredjeroten ur 8."><rect x="26" y="30" width="80" height="80" fill="#dce9f7"/><line x1="42" y1="30" x2="42" y2="110" stroke="#8fb2d6" stroke-width="1"/><line x1="26" y1="46" x2="106" y2="46" stroke="#8fb2d6" stroke-width="1"/><line x1="58" y1="30" x2="58" y2="110" stroke="#8fb2d6" stroke-width="1"/><line x1="26" y1="62" x2="106" y2="62" stroke="#8fb2d6" stroke-width="1"/><line x1="74" y1="30" x2="74" y2="110" stroke="#8fb2d6" stroke-width="1"/><line x1="26" y1="78" x2="106" y2="78" stroke="#8fb2d6" stroke-width="1"/><line x1="90" y1="30" x2="90" y2="110" stroke="#8fb2d6" stroke-width="1"/><line x1="26" y1="94" x2="106" y2="94" stroke="#8fb2d6" stroke-width="1"/><rect x="26" y="30" width="80" height="80" fill="none" stroke="#1f2933" stroke-width="1.6"/><text x="66" y="20" font-size="17" text-anchor="middle" fill="#1f2933">area 25</text><text x="13" y="76" font-size="17" text-anchor="middle" fill="#1f2933">5</text><path d="M 34.8 132 l 3 -2 l 4 8 l 4 -18 H 66.1" fill="none" stroke="#1f5fa8" stroke-width="1.5" stroke-linejoin="round"/><text x="46.8" y="137" font-size="17" text-anchor="start" fill="#1f5fa8">25</text><text x="70.1" y="137" font-size="17" text-anchor="start" fill="#1f5fa8">= 5</text><polygon points="150,54 206,54 206,110 150,110" fill="#f8e0c8" stroke="#1f2933" stroke-width="1.6" stroke-linejoin="round"/><polygon points="150,54 172,32 228,32 206,54" fill="#fdf0e2" stroke="#1f2933" stroke-width="1.6" stroke-linejoin="round"/><polygon points="206,54 228,32 228,88 206,110" fill="#eec9a4" stroke="#1f2933" stroke-width="1.6" stroke-linejoin="round"/><line x1="178" y1="54" x2="178" y2="110" stroke="#c98a55" stroke-width="1"/><line x1="150" y1="82" x2="206" y2="82" stroke="#c98a55" stroke-width="1"/><line x1="178" y1="54" x2="200" y2="32" stroke="#c98a55" stroke-width="1"/><line x1="161" y1="43" x2="217" y2="43" stroke="#c98a55" stroke-width="1"/><line x1="206" y1="82" x2="228" y2="60" stroke="#c98a55" stroke-width="1"/><line x1="217" y1="43" x2="217" y2="99" stroke="#c98a55" stroke-width="1"/><text x="189" y="20" font-size="17" text-anchor="middle" fill="#1f2933">volym 8</text><text x="138" y="88" font-size="17" text-anchor="middle" fill="#1f2933">2</text><text x="163.9" y="130" font-size="12" text-anchor="middle" fill="#b8480f">3</text><path d="M 165.9 132 l 3 -2 l 4 8 l 4 -18 H 188" fill="none" stroke="#b8480f" stroke-width="1.5" stroke-linejoin="round"/><text x="177.9" y="137" font-size="17" text-anchor="start" fill="#b8480f">8</text><text x="192" y="137" font-size="17" text-anchor="start" fill="#b8480f">= 2</text></svg>
Kvadratroten ur arean är kvadratens sida. Tredjeroten ur volymen är kubens kant.
:::

## Exponenter i bråkform

Vad är $25^{1/2}$? Vi upphöjer till 2 och använder lagen för en potens av en potens:

$$
\left(25^{1/2}\right)^2 = 25^{(1/2) \cdot 2} = 25^1 = 25
$$

$25^{1/2}$ är alltså det tal som i kvadrat blir 25. Det är just vad roten ur 25 är, så
$25^{1/2} = \sqrt{25} = 5$.

På samma sätt är $\left(8^{1/3}\right)^3 = 8^{(1/3) \cdot 3} = 8$, så
$8^{1/3} = \sqrt[\scriptstyle 3]{8} = 2$.

Är täljaren inte 1 kan bråket delas upp. $\dfrac{2}{3} = \dfrac{1}{3} \cdot 2$, så

$$
8^{2/3} = \left(8^{1/3}\right)^2 = 2^2 = 4
$$

::: formel "Exponenter i bråkform"
$$
a^{1/2} = \sqrt{a} \qquad a^{1/n} = \sqrt[\scriptstyle n]{a}
$$

$$
a^{m/n} = \left(\sqrt[\scriptstyle n]{a}\right)^m
$$

- Nämnaren $n$ visar vilken rot det är.
- Täljaren $m$ visar vad roten ska upphöjas till.
- Basen $a$ är ett positivt tal.
:::

Ett tal som går att skriva som ett bråk med heltal kallas **rationellt**. Därför kallas exponenter i
bråkform också **rationella exponenter**. De kan även skrivas i decimalform:
$a^{0{,}5} = a^{1/2}$.

::: exempel "Exempel 2 — Rötter skrivna som potenser (Grund)"
hjälpmedel: utan
**Beräkna<br>a)&nbsp;$49^{1/2}$&emsp;&emsp;b)&nbsp;$27^{1/3}$**

::: handskrift
typ: ma2a-potrat
:::

::: textlosning
**a)** Nämnaren är 2, så det är kvadratroten:

$$
49^{1/2} = \sqrt{49} = 7
$$

Kontroll: $7^2 = 49$.

**Svar:** 7

**b)** Nämnaren är 3, så det är tredjeroten:

$$
27^{1/3} = \sqrt[\scriptstyle 3]{27} = 3
$$

Kontroll: $3^3 = 3 \cdot 3 \cdot 3 = 27$.

**Svar:** 3
:::
:::

::: exempel "Exempel 3 — Flera steg (Mellan)"
hjälpmedel: utan
**Beräkna<br>a)&nbsp;$8^{-1/3}$&emsp;&emsp;b)&nbsp;$81^{3/4}$**

::: handskrift
typ: ma2a-potratneg
:::

::: textlosning
**a)** Vi börjar med minustecknet. Det betyder 1 delat med potensen:

$$
8^{-1/3} = \dfrac{1}{8^{1/3}}
$$

Exponenten $1/3$ betyder tredjeroten:

$$
= \dfrac{1}{\sqrt[\scriptstyle 3]{8}}
$$

Eftersom $2^3 = 8$ är tredjeroten 2:

$$
= \dfrac{1}{2}
$$

**Svar:** $\dfrac{1}{2}$

**b)** Nämnaren 4 betyder fjärderoten. Täljaren 3 betyder att roten ska upphöjas till 3:

$$
81^{3/4} = \left(\sqrt[\scriptstyle 4]{81}\right)^3
$$

Eftersom $3^4 = 81$ är fjärderoten 3:

$$
= 3^3 = 27
$$

**Svar:** 27
:::
:::

::: tips "Se upp"
- Minus i exponenten gör inte talet negativt: $2^{-3} = \dfrac{1}{8}$, inte $-8$.
- $49^{1/2}$ är roten ur 49, inte hälften av 49.
- Ta roten **innan** du upphöjer. Då slipper du stora tal.
:::

## Räkna med potenslagarna

Alla potenslagarna från förra avsnittet gäller också när exponenterna är noll, negativa eller
bråk.

::: exempel "Exempel 4 — Förenkla (Mellan)"
hjälpmedel: utan
**Förenkla<br>a)&nbsp;$x^5 \cdot x^{-2}$&emsp;&emsp;b)&nbsp;$\left(x^{1/2}\right)^4$&emsp;&emsp;c)&nbsp;$\dfrac{a^2}{a^{-3}}$**

::: handskrift
typ: ma2a-potforenkla2
:::

::: textlosning
**a)** Två potenser med samma bas multipliceras. Då adderas exponenterna:

$$
x^5 \cdot x^{-2} = x^{5 + (-2)} = x^3
$$

**Svar:** $x^3$

**b)** En potens upphöjs. Då multipliceras exponenterna, och $\dfrac{1}{2} \cdot 4 = 2$:

$$
\left(x^{1/2}\right)^4 = x^{(1/2) \cdot 4} = x^2
$$

**Svar:** $x^2$

**c)** Två potenser med samma bas divideras. Då subtraheras exponenterna. Att subtrahera
$-3$ är samma sak som att addera 3:

$$
\dfrac{a^2}{a^{-3}} = a^{2 - (-3)} = a^{2 + 3} = a^5
$$

**Svar:** $a^5$
:::
:::

Reglerna går också att läsa baklänges. Då kan du skriva bråk och rötter som potenser:

- $\dfrac{1}{x^3} = x^{-3}$
- $\dfrac{4}{x^3} = 4 \cdot \dfrac{1}{x^3} = 4x^{-3}$
- $\sqrt{x} = x^{1/2}$

::: exempel "Exempel 5 — Skriv som en potens (Avancerad)"
hjälpmedel: utan
**Skriv som en potens med basen $x$. Talet $x$ är positivt.<br>a)&nbsp;$\dfrac{1}{\sqrt{x}}$&emsp;&emsp;b)&nbsp;$x^2 \cdot \sqrt{x}$**

::: handskrift
typ: ma2a-potskriv
:::

::: textlosning
**a)** Vi skriver först roten som en potens:

$$
\dfrac{1}{\sqrt{x}} = \dfrac{1}{x^{1/2}}
$$

1 delat med en potens ger en negativ exponent:

$$
= x^{-1/2}
$$

**Svar:** $x^{-1/2}$

**b)** Vi skriver roten som en potens. Då har båda faktorerna basen $x$:

$$
x^2 \cdot \sqrt{x} = x^2 \cdot x^{1/2}
$$

Exponenterna adderas, och $2 + \dfrac{1}{2} = \dfrac{4}{2} + \dfrac{1}{2} = \dfrac{5}{2}$:

$$
= x^{2 + 1/2} = x^{5/2}
$$

**Svar:** $x^{5/2}$
:::
:::

::: sammanfattning "Sammanfattning"
::: sampunkt "Noll och negativa exponenter"
- $a^0 = 1$
- $a^{-n} = \dfrac{1}{a^n}$
- $2^{-3} = \dfrac{1}{8}$, inte $-8$.
:::

::: sampunkt "Exponent i bråkform"
- $a^{1/2} = \sqrt{a}$
- $a^{1/n} = \sqrt[\scriptstyle n]{a}$
- $a^{m/n} = \left(\sqrt[\scriptstyle n]{a}\right)^m$
:::

::: sampunkt "Varför"
- Potenslagarna ska gälla.
- $\dfrac{a^3}{a^3}$ är både 1 och $a^0$.
- $\left(a^{1/2}\right)^2 = a$
:::

::: sampunkt "Räkna och skriv om"
- $x^5 \cdot x^{-2} = x^3$
- $\dfrac{1}{x^3} = x^{-3}$
- $\sqrt{x} = x^{1/2}$
:::
:::
