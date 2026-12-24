---
id: ma1c-2.7
title: Ekvationer med nämnare
course: Matematik nivå 1c
chapter: Algebra och ekvationer
chapterNumber: 2
section: '2.7'
---

# Ekvationer med nämnare

En ekvation med nämnare är ofta svår att lösa just för att nämnarna är där.
Därför börjar vi med att få bort dem. Det gör vi genom att multiplicera båda
led med något som nämnarna går jämnt upp i. Hur det går till beror på hur
ekvationen ser ut, och det finns tre vanliga varianter.

**Står variabeln i nämnaren får den inte ha ett värde som gör nämnaren lika
med 0**, eftersom division med 0 inte är definierat. Skriv därför alltid ner
vilka värden som *inte* är tillåtna innan du löser ekvationen.

::: formel "1. En bråkterm i ena ledet, ingen bråkterm i andra ledet"
**Metod:** Multiplicera båda led med nämnaren. Då blir täljaren lika med
produkten av kvoten och nämnaren:

$$
\frac{a}{b} = c \quad \text{ger} \quad a = c \cdot b
$$
:::

::: exempel "Exempel 1 — En bråkterm (Grund)"
hjälpmedel: utan
**Lös $\dfrac{130}{3x} = 5$.**

::: handskrift
typ: enbrakterm
:::

::: textlosning
Vi har $3x$ i nämnaren, så $3x \neq 0$, vilket ger $x \neq 0$.

Vi multiplicerar båda led med nämnaren $3x$:

$$
\frac{130}{3x} \mathbin{\boldsymbol{\cdot}} \boldsymbol{3x} = 5 \mathbin{\boldsymbol{\cdot}} \boldsymbol{3x}
$$

I vänsterledet kan $3x$ förkortas bort. Täljaren är alltså lika med
produkten av kvoten och nämnaren:

$$
130 = 5 \cdot 3x
$$

$$
130 = 15x
$$

Dividerar med 15 i båda led:

$$
\frac{130}{\mathbf{15}} = \frac{15x}{\mathbf{15}}
$$

Bråket $\dfrac{130}{15}$ förkortas med 5:

$$
\frac{130/5}{15/5} = x
$$

$$
\frac{26}{3} = x
$$

Lösningen är inte det förbjudna värdet 0, så den är tillåten.

**Svar:** $x = \dfrac{26}{3}$
:::
:::

::: formel "2. En bråkterm i ena ledet, en bråkterm i andra ledet"
**Metod:** Korsvis multiplikation. Täljaren i det ena bråket multipliceras
med nämnaren i det andra. Ur $\dfrac{a}{b} = \dfrac{c}{d}$ får man
$a \cdot d = c \cdot b$.

::: härledning "Härledning — därför fungerar korsvis multiplikation"
Vi multiplicerar båda led med båda nämnarna, $b$ och $d$:

$$
\frac{a}{b} \mathbin{\boldsymbol{\cdot}} \boldsymbol{b} \mathbin{\boldsymbol{\cdot}} \boldsymbol{d} = \frac{c}{d} \mathbin{\boldsymbol{\cdot}} \boldsymbol{b} \mathbin{\boldsymbol{\cdot}} \boldsymbol{d}
$$

I vänsterledet förkortas $b$ bort och i högerledet förkortas $d$ bort:

$$
a \cdot d = c \cdot b
$$
:::
:::

::: exempel "Exempel 2 — Korsvis multiplikation (Grund)"
hjälpmedel: utan
**Lös $\dfrac{9}{2x} = \dfrac{3}{8}$.**

::: handskrift
typ: korsvis
:::

::: textlosning
Vi har $2x$ i nämnaren så $2x \neq 0$, vilket ger $x \neq 0$.

Vi multiplicerar korsvis: täljaren i det ena bråket multipliceras med
nämnaren i det andra. Vilken av produkterna som hamnar i vänsterledet spelar
ingen roll.

::: figur
<svg viewBox="8 6 184 90" width="202" height="99" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="Bråket 9 genom 2x är lika med bråket 3 genom 8. En pil går från täljaren 3 till nämnaren 2x och en från täljaren 9 till nämnaren 8. Under står 3 gånger 2x är lika med 9 gånger 8."><text x="34" y="25" font-size="18" text-anchor="middle" fill="#c8324a">9</text><line x1="20" y1="33" x2="48" y2="33" stroke="#1f2530" stroke-width="1.4"/><text x="34" y="52" font-size="18" text-anchor="middle" fill="#2563c9">2<tspan font-style="italic">x</tspan></text><text x="100" y="39" font-size="18" text-anchor="middle" fill="#1f2530">=</text><text x="166" y="25" font-size="18" text-anchor="middle" fill="#2563c9">3</text><line x1="152" y1="33" x2="180" y2="33" stroke="#1f2530" stroke-width="1.4"/><text x="166" y="52" font-size="18" text-anchor="middle" fill="#c8324a">8</text><line x1="54" y1="20" x2="86" y2="29" stroke="#c8324a" stroke-width="1.6"/><line x1="114" y1="37" x2="139.3" y2="44.1" stroke="#c8324a" stroke-width="1.6"/><polygon points="0,0 -8,3.6 -8,-3.6" transform="translate(146,46) rotate(15.8)" fill="#c8324a"/><line x1="54" y1="46" x2="86" y2="37" stroke="#2563c9" stroke-width="1.6"/><line x1="114" y1="29" x2="139.3" y2="21.9" stroke="#2563c9" stroke-width="1.6"/><polygon points="0,0 -8,3.6 -8,-3.6" transform="translate(146,20) rotate(-15.8)" fill="#2563c9"/><text x="66" y="88" font-size="18" text-anchor="middle" fill="#2563c9">3 · 2<tspan font-style="italic">x</tspan></text><text x="100" y="88" font-size="18" text-anchor="middle" fill="#1f2530">=</text><text x="134" y="88" font-size="18" text-anchor="middle" fill="#c8324a">9 · 8</text></svg>
:::

$$
3 \cdot 2x = 9 \cdot 8
$$

$$
6x = 72
$$

Dividerar med 6 i båda led:

$$
\frac{6x}{\mathbf{6}} = \frac{72}{\mathbf{6}}
$$

$$
x = 12
$$

Lösningen är inte det förbjudna värdet 0, så den är tillåten.

**Svar:** $x = 12$
:::
:::

::: formel "3. Tre eller fler bråktermer i en ekvation"
**Metod:** Multiplicera båda led med MGN (minsta gemensamma nämnaren)
eller skriv om varje led som ett enda bråk och använd korsvis multiplikation.
:::

::: exempel "Exempel 3 — Tre bråktermer (Mellan)"
hjälpmedel: utan
**Lös $\dfrac{x}{3} + \dfrac{1}{4} = \dfrac{5}{6}$.**

::: handskrift
typ: trebrak
:::

::: textlosning
**Alternativ 1: Multiplicera med MGN**

Nämnarna är 3, 4 och 6. Det minsta tal som är delbart med alla tre är 12, så
MGN är 12. (Talet 24 är också delbart med 3, 4 och 6. Det går lika bra att
multiplicera med 24, men då blir talen större.)

Vi multiplicerar båda led med 12:

$$
\boldsymbol{12} \mathbin{\boldsymbol{\cdot}} \left(\frac{x}{3} + \frac{1}{4}\right) = \boldsymbol{12} \mathbin{\boldsymbol{\cdot}} \frac{5}{6}
$$

Varje täljare multipliceras med 12:

$$
\frac{12x}{3} + \frac{12 \cdot 1}{4} = \frac{12 \cdot 5}{6}
$$

Nu går varje bråk att förkorta till ett heltal:

$$
4x + 3 = 10
$$

Subtraherar 3 från båda led:

$$
4x + 3 \mathbin{\mathbf{-}} \mathbf{3} = 10 \mathbin{\mathbf{-}} \mathbf{3}
$$

$$
4x = 7
$$

Dividerar med 4 i båda led:

$$
\frac{4x}{\mathbf{4}} = \frac{7}{\mathbf{4}}
$$

$$
x = \frac{7}{4}
$$

**Svar:** $x = \dfrac{7}{4}$

**Alternativ 2: Skriv varje led som ett enda bråk och använd korsvis
multiplikation**

Vi förlänger bråken i vänsterledet med varandras nämnare, så att de får
samma nämnare:

$$
\frac{x \cdot 4}{3 \cdot 4} + \frac{1 \cdot 3}{4 \cdot 3} = \frac{5}{6}
$$

$$
\frac{4x}{12} + \frac{3}{12} = \frac{5}{6}
$$

$$
\frac{4x + 3}{12} = \frac{5}{6}
$$

Nu använder vi korsvis multiplikation:

$$
6(4x + 3) = 12 \cdot 5
$$

$$
24x + 18 = 60
$$

Subtraherar 18 från båda led:

$$
24x + 18 \mathbin{\mathbf{-}} \mathbf{18} = 60 \mathbin{\mathbf{-}} \mathbf{18}
$$

$$
24x = 42
$$

Dividerar med 24 i båda led och förkortar sedan med 6:

$$
\frac{24x}{\mathbf{24}} = \frac{42}{\mathbf{24}}
$$

$$
x = \frac{42/6}{24/6} = \frac{7}{4}
$$

**Svar:** $x = \dfrac{7}{4}$
:::
:::

::: exempel "Exempel 4 — Variabler i nämnarna (Mellan)"
hjälpmedel: utan
**Lös $\dfrac{5}{3x} - \dfrac{1}{2x} = \dfrac{1}{6}$.**

::: handskrift
typ: variabelnamnare
:::

::: textlosning
Vi har $3x$ och $2x$ i nämnarna. Båda ger villkoret $x \neq 0$.

Ekvationen har tre bråktermer, så vi multiplicerar båda led med MGN. Den ska
vara delbar med 3, 2 och 6 och dessutom innehålla $x$, eftersom $x$ finns i
nämnarna. Därför är MGN $6x$.

Vi multiplicerar *varje täljare* med $6x$:

$$
\frac{6x \cdot 5}{3x} - \frac{6x \cdot 1}{2x} = \frac{6x \cdot 1}{6}
$$

Vi förkortar varje bråk. $6x$ delat med $3x$ är 2, $6x$ delat med $2x$ är 3
och $6x$ delat med 6 är $x$:

$$
2 \cdot 5 - 3 \cdot 1 = x \cdot 1
$$

$$
10 - 3 = x
$$

$$
7 = x
$$

Lösningen är inte det förbjudna värdet 0, så den är tillåten.

**Svar:** $x = 7$
:::
:::

::: exempel "Exempel 5 — Parentes i nämnaren (Mellan)"
hjälpmedel: utan
**Lös $\dfrac{5}{x + 2} - \dfrac{2}{3} = \dfrac{1}{6}$.**

::: handskrift
typ: parentesnamnare
:::

::: textlosning
Vi har $x + 2$ i nämnaren, så $x + 2 \neq 0$, vilket ger $x \neq -2$.

Nämnarna är $x + 2$, 3 och 6. MGN ska vara delbar med alla tre, och då måste
hela parentesen $(x + 2)$ vara en faktor. MGN är $6(x + 2)$.

Vi multiplicerar varje täljare med $6(x + 2)$:

$$
\frac{6(x + 2) \cdot 5}{x + 2} - \frac{6(x + 2) \cdot 2}{3} = \frac{6(x + 2) \cdot 1}{6}
$$

Vi förkortar varje bråk:

$$
30 - 4(x + 2) = x + 2
$$

Vi multiplicerar in $-4$ i parentesen. Båda termerna blir negativa:

$$
30 - 4x - 8 = x + 2
$$

$$
22 - 4x = x + 2
$$

Adderar $4x$ till båda led:

$$
22 - 4x \mathbin{\mathbf{+}} \boldsymbol{4x} = x + 2 \mathbin{\mathbf{+}} \boldsymbol{4x}
$$

$$
22 = 5x + 2
$$

Subtraherar 2 från båda led:

$$
22 \mathbin{\mathbf{-}} \mathbf{2} = 5x + 2 \mathbin{\mathbf{-}} \mathbf{2}
$$

$$
20 = 5x
$$

Dividerar med 5 i båda led:

$$
\frac{20}{\mathbf{5}} = \frac{5x}{\mathbf{5}}
$$

$$
4 = x
$$

Lösningen är tillåten, eftersom nämnaren blir $4 + 2 = 6$ och inte 0.

**Svar:** $x = 4$
:::
:::

::: exempel "Exempel 6 — När lösningen inte är tillåten (Mellan)"
hjälpmedel: utan
**Lös $\dfrac{5x - 35}{x - 7} = 4$.**

::: handskrift
typ: ejtillaten
:::

::: textlosning
Vi har $x - 7$ i nämnaren, så $x - 7 \neq 0$, vilket ger $x \neq 7$.

Täljaren är lika med produkten av kvoten och nämnaren:

$$
5x - 35 = 4(x - 7)
$$

$$
5x - 35 = 4x - 28
$$

Subtraherar $4x$ från båda led:

$$
5x - 35 \mathbin{\mathbf{-}} \boldsymbol{4x} = 4x - 28 \mathbin{\mathbf{-}} \boldsymbol{4x}
$$

$$
x - 35 = -28
$$

Adderar 35 till båda led:

$$
x - 35 \mathbin{\mathbf{+}} \mathbf{35} = -28 \mathbin{\mathbf{+}} \mathbf{35}
$$

$$
x = 7
$$

Men 7 är det förbjudna värdet: sätter vi in $x = 7$ blir nämnaren 0. Det
finns alltså inget tal som löser ekvationen.

**Svar:** Saknar lösning
:::
:::

::: sammanfattning "Sammanfattning"

::: sampunkt "Förbjudna värden"
- Står variabeln i **nämnaren** får den aldrig anta ett värde som gör
  nämnaren 0.
- **Skriv ut det förbjudna värdet innan du löser** och jämför med svaret på
  slutet.
- $\dfrac{5x - 35}{x - 7} = 4$ ger $x = 7$, men just 7 gör nämnaren 0.
  Alltså **saknas lösning**.
:::

::: sampunkt "En bråkterm i ena ledet"
- Multiplicera båda led med nämnaren.
- $\dfrac{130}{3x} = 5$ ger $130 = 5 \cdot 3x$.
:::

::: sampunkt "En bråkterm i varje led"
- **Korsvis multiplikation**: täljaren i det ena bråket gånger nämnaren i
  det andra.
- $\dfrac{9}{2x} = \dfrac{3}{8}$ ger
  $3 \cdot 2x = 9 \cdot 8$.
:::

::: sampunkt "Tre eller fler bråktermer"
- Multiplicera **varje täljare** med den minsta gemensamma nämnaren (MGN).
- Står det $x + 2$ i en nämnare är hela parentesen en faktor i MGN.
- Alternativt: skriv om varje led som **ett enda** bråk och använd korsvis
  multiplikation.
:::
:::
