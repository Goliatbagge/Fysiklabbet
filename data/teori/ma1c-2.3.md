---
id: ma1c-2.3
title: Multiplicera med parenteser
course: Matematik nivå 1c
chapter: Algebra och ekvationer
chapterNumber: 2
section: '2.3'
---

# Multiplicera med parenteser

Om vi har ett parentesuttryck med en faktor framför kan vi **multiplicera
in** faktorn i parentesen. Att skriva om ett uttryck så att det står utan
parenteser kallas att **utveckla** uttrycket. Faktorn framför parentesen
ska multipliceras med *varje term* inuti parentesen. Den regeln kallas
**distributiva lagen**.

::: formel "Distributiva lagen"
$$
a(b + c) = ab + ac
$$

::: härledning "Kontroll — Distributiva lagen"
Vi kontrollerar om den distributiva lagen gäller med de räkneregler vi vet
sedan tidigare. Vi beräknar till exempel $3 \cdot (9 - 4)$ på två olika sätt.

**Med prioriteringsreglerna:**

$$
3 \cdot (9 - 4) = 3 \cdot 5 = 15
$$

**Med distributiva lagen:**

$$
3 \cdot (9 - 4) = 3 \cdot 9 - 3 \cdot 4 = 27 - 12 = 15
$$

Vi får samma svar med distributiva lagen som med prioriteringsreglerna!
Regeln verkar stämma.
:::
:::

Att regeln alltid stämmer för positiva tal syns i figuren nedan. Hela
rektangeln har höjden $a$ och bredden $b + c$, så dess area är $a(b + c)$.
Samma area får vi genom att addera de två delarnas areor, $ab$ och $ac$.

::: figur
<svg viewBox="4 4 252 104" width="299" height="124" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="En rektangel med höjden a, delad i två rektanglar med bredderna b och c. Den vänstra delen har arean a gånger b och den högra arean a gånger c."><rect x="26" y="26" width="140" height="76" fill="#cfe3f2" stroke="#1f2530" stroke-width="1.3"/><rect x="166" y="26" width="84" height="76" fill="#eef4f9" stroke="#1f2530" stroke-width="1.3"/><text x="96" y="18" font-size="16" text-anchor="middle" fill="#1f2530"><tspan font-style="italic">b</tspan></text><text x="208" y="18" font-size="16" text-anchor="middle" fill="#1f2530"><tspan font-style="italic">c</tspan></text><text x="19" y="69" font-size="16" text-anchor="end" fill="#1f2530"><tspan font-style="italic">a</tspan></text><text x="96" y="69" font-size="16" text-anchor="middle" fill="#2563c9"><tspan font-style="italic">ab</tspan></text><text x="208" y="69" font-size="16" text-anchor="middle" fill="#2563c9"><tspan font-style="italic">ac</tspan></text></svg>
:::

::: exempel "Exempel 1 — Multiplicera in i parentesen (Grund)"
hjälpmedel: utan
**Förenkla<br>a)&nbsp;$2(2x - 1)$&emsp;&emsp;b)&nbsp;$8(3x + 4) - 2(5x - 7)$**

::: handskrift
typ: multiplicerain
:::

::: textlosning
**a)** Faktorn 2 multipliceras med varje term i parentesen:

$$
2(2x - 1) = 2 \cdot 2x - 2 \cdot 1 = 4x - 2
$$

**Svar:** $4x - 2$

**b)** Vi multiplicerar in båda faktorerna i samma steg. Minustecknet
framför 2:an gäller hela produkten, så vi behåller en parentes runt den:

$$
8(3x + 4) - 2(5x - 7) = 8 \cdot 3x + 8 \cdot 4 - (2 \cdot 5x - 2 \cdot 7)
= 24x + 32 - (10x - 14)
$$

Vi tar bort parentesen, *byter tecken* på termerna inuti och förenklar:

$$
24x + 32 - 10x + 14 = 14x + 46
$$

**Svar:** $14x + 46$
:::
:::

::: härledning "OBS — Distributiva lagen gäller bara plus och minus"
Distributiva lagen handlar om en faktor framför en parentes vars termer
**adderas eller subtraheras**. Står det i stället en **multiplikation**
inuti parentesen finns det inga termer att fördela faktorn på. Då är hela
parentesen en enda produkt, och faktorn framför multipliceras in **en
gång**:

$$
2(3x) = 2 \cdot 3 \cdot x = 6x
$$

Ett vanligt fel är att multiplicera faktorn med varje faktor inuti
parentesen, som om de vore termer:

$$
2(3x) \neq 2 \cdot 3 \cdot 2x = 12x
$$

Kontrollera med ett tal: för $x = 1$ är $2(3 \cdot 1) = 6$, inte 12.

Fråga dig alltså alltid: står det plus eller minus inuti parentesen? Bara
då ska faktorn in i **varje** term.
:::

## Två parenteser

När två parenteser multipliceras med varandra ska **varje term i den första
parentesen** multipliceras med **varje term i den andra**. Börja med den
första termen i den första parentesen och multiplicera den med alla termer i
den andra. Gör sedan likadant med nästa term i den första parentesen, tills
alla är använda.

::: formel "Multiplicera parenteser"
::: figur
<svg viewBox="8 6 200 94" width="253" height="119" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="Parentesen a plus b gånger parentesen c plus d. Bågar ovanför uttrycket visar att a multipliceras med c och med d, och bågar under uttrycket att b multipliceras med c och med d. Resultatet, som står på raden under, är a gånger c plus a gånger d plus b gånger c plus b gånger d. Peka eller tryck på en båge så framhävs produkten den ger." style="overflow:visible"><style>.q23-g{cursor:pointer;outline:none}.q23-g .q23-arc{transition:stroke-width .18s ease}.q23-g:hover .q23-arc,.q23-g:focus .q23-arc{stroke-width:2.8}.q23-r:hover .q23-term,.q23-r:focus .q23-term{fill:#c8324a;font-weight:600}.q23-b:hover .q23-term,.q23-b:focus .q23-term{fill:#2563c9;font-weight:600}</style><text x="24" y="46" font-size="15" fill="#1f2530">(</text><text x="31" y="46" font-size="15" fill="#1f2530"><tspan font-style="italic">a</tspan></text><text x="46" y="46" font-size="15" fill="#1f2530">+</text><text x="62" y="46" font-size="15" fill="#1f2530"><tspan font-style="italic">b</tspan></text><text x="72" y="46" font-size="15" fill="#1f2530">)(</text><text x="88" y="46" font-size="15" fill="#1f2530"><tspan font-style="italic">c</tspan></text><text x="102" y="46" font-size="15" fill="#1f2530">+</text><text x="118" y="46" font-size="15" fill="#1f2530"><tspan font-style="italic">d</tspan></text><text x="128" y="46" font-size="15" fill="#1f2530">)</text><text x="17.9" y="92" font-size="15" fill="#1f2530">=</text><text x="62.5" y="92" font-size="15" fill="#1f2530">+</text><text x="108.9" y="92" font-size="15" fill="#1f2530">+</text><text x="154.6" y="92" font-size="15" fill="#1f2530">+</text><g class="q23-g q23-r" tabindex="0"><path d="M35,31 C45,12 81,12 91,29" fill="none" stroke="transparent" stroke-width="12"/><path d="M35,31 C45,12 81,12 91,29" fill="none" stroke="#c8324a" stroke-width="1.3" class="q23-arc"/><polygon points="0,0 -6,3 -6,-3" transform="translate(91,29) rotate(58)" fill="#c8324a"/><text x="32.2" y="92" font-size="15" fill="#1f2530" class="q23-term"><tspan font-style="italic">a</tspan> · <tspan font-style="italic">c</tspan></text></g><g class="q23-g q23-r" tabindex="0"><path d="M35,31 C57,2 113,2 123,29" fill="none" stroke="transparent" stroke-width="12"/><path d="M35,31 C57,2 113,2 123,29" fill="none" stroke="#c8324a" stroke-width="1.3" class="q23-arc"/><polygon points="0,0 -6,3 -6,-3" transform="translate(123,29) rotate(50)" fill="#c8324a"/><text x="76.7" y="92" font-size="15" fill="#1f2530" class="q23-term"><tspan font-style="italic">a</tspan> · <tspan font-style="italic">d</tspan></text></g><g class="q23-g q23-b" tabindex="0"><path d="M66,50 C74,63 84,63 91,50" fill="none" stroke="transparent" stroke-width="12"/><path d="M66,50 C74,63 84,63 91,50" fill="none" stroke="#2563c9" stroke-width="1.3" class="q23-arc"/><polygon points="0,0 -6,3 -6,-3" transform="translate(91,50) rotate(-62)" fill="#2563c9"/><text x="123.2" y="92" font-size="15" fill="#1f2530" class="q23-term"><tspan font-style="italic">b</tspan> · <tspan font-style="italic">c</tspan></text></g><g class="q23-g q23-b" tabindex="0"><path d="M66,50 C84,72 112,72 123,50" fill="none" stroke="transparent" stroke-width="12"/><path d="M66,50 C84,72 112,72 123,50" fill="none" stroke="#2563c9" stroke-width="1.3" class="q23-arc"/><polygon points="0,0 -6,3 -6,-3" transform="translate(123,50) rotate(-63)" fill="#2563c9"/><text x="168.9" y="92" font-size="15" fill="#1f2530" class="q23-term"><tspan font-style="italic">b</tspan> · <tspan font-style="italic">d</tspan></text></g></svg>

Peka eller tryck på en båge så framhävs produkten den ger.
:::
:::

::: exempel "Exempel 2 — Utveckla och förenkla (Mellan)"
hjälpmedel: utan
**Utveckla och förenkla<br>a)&nbsp;$(x + 7)(x + 3)$&emsp;&emsp;b)&nbsp;$(3x - 5)(8x + 9)$&emsp;&emsp;c)&nbsp;$10 - (x - 2)(x - 3)$**

::: handskrift
typ: utveckla
:::

::: textlosning
**a)** Varje term i den första parentesen multipliceras med varje term i
den andra:

$$
(x + 7)(x + 3) = x^2 + 3x + 7x + 21 = x^2 + 10x + 21
$$

Vi kan kontrollera genom att sätta in ett enkelt värde i båda uttrycken. För
$x = 1$ är $(1 + 7)(1 + 3) = 8 \cdot 4 = 32$, och $1 + 10 + 21 = 32$. Det
stämmer.

**Svar:** $x^2 + 10x + 21$

**b)** Samma metod. Håll ordning på tecknen:

$$
(3x - 5)(8x + 9) = 24x^2 + 27x - 40x - 45 = 24x^2 - 13x - 45
$$

**Svar:** $24x^2 - 13x - 45$

**c)** När det står ett minustecken framför två parenteser som multipliceras
ska vi *behålla* en stor parentes runt det utvecklade uttrycket, eftersom vi
efteråt ska byta tecken på alla termer inne i parentesen:

$$
10 - (x - 2)(x - 3) = 10 - (x^2 - 3x - 2x + 6) = 10 - (x^2 - 5x + 6)
$$

Nu tar vi bort parentesen, byter tecken på alla termer inuti och förenklar:

$$
10 - x^2 + 5x - 6 = 4 - x^2 + 5x
$$

**Svar:** $4 - x^2 + 5x$

Svaret kan också skrivas $-x^2 + 5x + 4$. Termerna får stå i vilken ordning
som helst, men ofta skriver man den med störst exponent först.
:::
:::

::: sammanfattning "Sammanfattning"

::: sampunkt "Distributiva lagen"
- $a(b + c) = ab + ac$
- Faktorn framför parentesen multipliceras med **varje** term inuti.
- Att skriva om ett uttryck utan parenteser kallas att **utveckla** det.
- Gäller bara plus och minus i parentesen: $2(3x) = 6x$, inte $12x$.
:::

::: sampunkt "Glöm ingen term"
- $8(3x + 4) - 2(5x - 7)$: multiplicera in båda faktorerna, och tänk på
  att $-2 \cdot (-7) = +14$.
- Vanligt fel: att bara multiplicera den första termen. $5(2x + 3)$ är
  $10x + 15$, inte $10x + 3$.
:::

::: sampunkt "Två parenteser"
- **Varje** term i den första parentesen multipliceras med **varje** term
  i den andra.
- $(x + 7)(x + 3)$ $= x^2 + 3x + 7x + 21$ $= x^2 + 10x + 21$.
- Med två termer i varje parentes blir det alltid **fyra** produkter.

::: figur
<svg viewBox="2 2 146 114" width="173" height="135" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="En rektangel med sidorna x plus 7 och x plus 3, delad i fyra rutor med areorna x i kvadrat, 7x, 3x och 21. Tillsammans blir det x i kvadrat plus 10x plus 21."><rect x="22" y="22" width="64" height="64" fill="#cfe3f2" stroke="#1f2530" stroke-width="1.3"/><text x="54" y="59.5" font-size="16" text-anchor="middle" fill="#2563c9"><tspan font-style="italic">x</tspan><tspan font-size="10.6" dy="-6.7">2</tspan><tspan dy="6.7"></tspan></text><rect x="86" y="22" width="56" height="64" fill="#e3eef7" stroke="#1f2530" stroke-width="1.3"/><text x="114" y="59.5" font-size="16" text-anchor="middle" fill="#2563c9">7<tspan font-style="italic">x</tspan></text><rect x="22" y="86" width="64" height="26" fill="#e3eef7" stroke="#1f2530" stroke-width="1.3"/><text x="54" y="104.5" font-size="16" text-anchor="middle" fill="#2563c9">3<tspan font-style="italic">x</tspan></text><rect x="86" y="86" width="56" height="26" fill="#eef4f9" stroke="#1f2530" stroke-width="1.3"/><text x="114" y="104.5" font-size="16" text-anchor="middle" fill="#2563c9">21</text><text x="54" y="15" font-size="16" text-anchor="middle" fill="#1f2530"><tspan font-style="italic">x</tspan></text><text x="114" y="15" font-size="16" text-anchor="middle" fill="#1f2530">7</text><text x="15" y="59.5" font-size="16" text-anchor="end" fill="#1f2530"><tspan font-style="italic">x</tspan></text><text x="15" y="104.5" font-size="16" text-anchor="end" fill="#1f2530">3</text></svg>
:::
:::

::: sampunkt "Minustecken framför två parenteser"
- $10 - (x - 2)(x - 3)$: utveckla produkten **först**, byt sedan tecken
  på hela resultatet.
- Kontrollera alltid genom att sätta in ett enkelt värde, till exempel
  $x = 1$, i både det ursprungliga och det utvecklade uttrycket.
:::
:::
