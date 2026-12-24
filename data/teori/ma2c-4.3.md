---
id: ma2c-4.3
title: Implikation och ekvivalens
course: Matematik nivå 2c
chapter: Geometri
chapterNumber: 4
section: '4.3'
---

# Implikation och ekvivalens

Ett **påstående** är något som är antingen sant eller falskt. I matematiken
behöver vi ofta veta om ett påstående leder till ett annat.

## Implikation

Den som bor i Göteborg bor också i Sverige. Är det första påståendet sant,
så **måste** det andra också vara sant. Det kallas en **implikation** och
skrivs

$$
\text{bor i Göteborg} \implies \text{bor i Sverige}
$$

Tecknet ⟹ utläses "medför att" eller "implicerar".

## Motexempel

Vi byter plats på påståendena:

$$
\text{bor i Sverige} \implies \text{bor i Göteborg}
$$

Den implikationen är falsk. Moa i figuren bor i Sverige men inte i Göteborg.

::: figur
<svg viewBox="-141 -85 282 170" width="344" height="207" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="En stor oval med texten bor i Sverige. Inuti den ligger en mindre oval med texten bor i Göteborg. En punkt med namnet Moa ligger i den stora ovalen men utanför den lilla."><ellipse cx="0" cy="0" rx="136" ry="80" fill="none" stroke="#1f2530" stroke-width="1.7"/><ellipse cx="-52" cy="10" rx="68" ry="40" fill="rgba(37,99,201,0.08)" stroke="#2563c9" stroke-width="1.7"/><text x="0" y="-52" font-size="16" text-anchor="middle" fill="#1f2530">bor i Sverige</text><text x="-52" y="6" font-size="16" text-anchor="middle" fill="#2563c9">bor i</text><text x="-52" y="25" font-size="16" text-anchor="middle" fill="#2563c9">Göteborg</text><circle cx="58" cy="22" r="2.6" fill="#1f2530"/><text x="66" y="27" font-size="16" text-anchor="start" fill="#1f2530">Moa</text></svg>
:::

Moa är ett **motexempel**: för Moa är det första påståendet sant, men det
andra är falskt. Det räcker med **ett enda** motexempel för att visa att en
implikation är falsk.

När påståendena byter plats får vi implikationens **omvändning**. Exemplet
visar att en implikation kan vara sann fast omvändningen är falsk. Därför
måste vi undersöka de två hållen var för sig.

## Ekvivalens

Ibland är implikationen sann åt båda hållen. Då kallas det en
**ekvivalens** och skrivs med tecknet ⟺, som utläses "är ekvivalent med".
Ett exempel är

$$
x + 2 = 5 \iff x = 3
$$

Är $x + 2 = 5$, så måste $x$ vara 3. Och är $x = 3$, så är $x + 2 = 5$.

::: formel "Implikation och ekvivalens"
**Implikation**, $A \implies B$: Om $A$ är sant, så är $B$ också sant.

Implikationen kan också skrivas åt andra hållet: $A \impliedby B$ betyder
att $B$ medför $A$.

**Ekvivalens**, $A \iff B$: Både $A \implies B$ och $B \implies A$ är sanna.
:::

::: exempel "Exempel 1: Taxen och hunden (Grund)"
hjälpmedel: utan
**"Om det är en tax, så är det en hund."<br>a) Skriv meningen med tecknet ⟹.<br>b) Är det en ekvivalens?**

::: handskrift
typ: taxenhunden
:::

::: textlosning
**a)** De två påståendena är "det är en tax" och "det är en hund". Det
första medför det andra.

**Svar:** Det är en tax ⟹ det är en hund

**b)** I en ekvivalens måste också omvändningen vara sann. Vi undersöker
den:

*Det är en hund ⟹ det är en tax*

Den är falsk. Motexempel: En pudel är en hund men ingen tax.

**Svar:** Nej
:::
:::

::: exempel "Exempel 2: Vilket tecken? (Mellan)"
hjälpmedel: utan
**Vilket av tecknen ⟹, ⟸ och ⟺ ska stå mellan påståendena?<br>a) Alla vinklar i triangeln är 60° ____ Triangeln är liksidig<br>b) Talet är delbart med 3 ____ Talet är delbart med 6**

::: handskrift
typ: logisktecken
:::

::: textlosning
**a)** Vi undersöker ett håll i taget.

*Alla vinklar i triangeln är 60° ⟹ triangeln är liksidig*

Sant. När vinklarna är lika stora är sidorna lika långa.

*Triangeln är liksidig ⟹ alla vinklar i triangeln är 60°*

Sant. I en liksidig triangel är alla vinklar 60°.

Implikationen är sann åt båda hållen, så det är en ekvivalens.

**Svar:** ⟺

**b)** Vi undersöker ett håll i taget.

*Talet är delbart med 3 ⟹ talet är delbart med 6*

Falskt. Motexempel: 9 är delbart med 3 men inte med 6.

*Talet är delbart med 6 ⟹ talet är delbart med 3*

Sant. Eftersom $6 = 2 \cdot 3$ är varje tal som är delbart med 6 också
delbart med 3.

Implikationen är bara sann från höger till vänster.

**Svar:** ⟸
:::
:::

::: exempel "Exempel 3: Ekvationer (Mellan)"
hjälpmedel: utan
**Är implikationen sann eller falsk?<br>a)&nbsp;$2x + 5 = 11 \implies x = 3$&emsp;&emsp;b)&nbsp;$x^2 = 25 \implies x = 5$&emsp;&emsp;c)&nbsp;$x^3 = 27 \implies x = 3$**

::: handskrift
typ: stammerimplikation
:::

::: textlosning
Implikationen är sann om ekvationen inte har någon annan lösning än den som
står till höger. Vi löser därför ekvationerna.

**a)** Vi subtraherar 5 från båda led:

$$
2x + 5 - 5 = 11 - 5
$$

$$
2x = 6
$$

Vi dividerar båda led med 2:

$$
\frac{2x}{2} = \frac{6}{2}
$$

$$
x = 3
$$

Ekvationen har bara lösningen $x = 3$.

**Svar:** Sann

**b)** Vi drar roten ur båda led:

$$
x = \pm\sqrt{25}
$$

$$
x = \pm 5
$$

Ekvationen har också lösningen $x = -5$. Då är $x^2 = 25$ sant, men $x = 5$
är falskt.

**Svar:** Falsk. Motexempel: $x = -5$

**c)** Vi drar tredjeroten ur båda led:

$$
x = \sqrt[3]{27}
$$

$$
x = 3
$$

Exponenten 3 är udda, så ekvationen har bara den lösningen. Talet $-3$ är
ingen lösning, eftersom $(-3)^3 = -27$.

**Svar:** Sann
:::
:::

::: sammanfattning "Sammanfattning"

::: sampunkt "Implikation"
- $A \implies B$ utläses "$A$ medför att $B$".
- Om $A$ är sant, så **måste** $B$ vara sant.
- $A \impliedby B$ betyder att $B$ medför $A$.
:::

::: sampunkt "Ekvivalens"
- $A \iff B$ utläses "$A$ är ekvivalent med $B$".
- Implikationen är sann **åt båda hållen**.
- Exempel: $x + 2 = 5 \iff x = 3$
:::

::: sampunkt "Motexempel"
- Ett fall där $A$ är sant men $B$ är falskt.
- **Ett enda** räcker för att visa att $A \implies B$ är falsk.
- $x^2 = 25 \implies x = 5$ är falsk. Motexempel: $x = -5$
:::

::: sampunkt "Avgör vilket tecken"
- Undersök $A \implies B$.
- Undersök **omvändningen**, $B \implies A$.
- Är båda sanna? Skriv ⟺.
- Är bara en sann? Skriv ⟹ eller ⟸.
:::
:::
