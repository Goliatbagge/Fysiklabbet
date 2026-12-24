---
id: ma2a-4.1
title: Potenslagarna
course: Matematik nivå 2a
chapter: Potenser och exponentialekvationer
chapterNumber: 4
section: '4.1'
---

# Potenslagarna

Hur mycket är $\dfrac{7^{12}}{7^{10}}$? Både täljaren och nämnaren är större än 200 miljoner.
Ändå går uttrycket att räkna ut i huvudet, om du kan **potenslagarna**.

Från Matematik nivå 1a vet du vad en potens är:

$$
2^5 = 2 \cdot 2 \cdot 2 \cdot 2 \cdot 2 = 32
$$

Talet 2 är **basen**. Talet 5 är **exponenten** och visar hur många faktorer det är. Ett tal
utan exponent är en enda faktor, så $a = a^1$.

Det nya är att räkna med flera potenser på en gång. Varje lag går att förstå genom att
skriva ut faktorerna och räkna dem.

## Multiplikation med samma bas

Vad blir $a^3 \cdot a^2$? Vi skriver ut faktorerna:

::: figur
<svg viewBox="2 2 208 104" width="229" height="114" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, sans-serif" role="img" aria-label="Tre rutor med a för a upphöjt till 3 och två rutor med a för a upphöjt till 2. Tillsammans är det fem faktorer a."><rect x="10" y="34" width="28" height="30" rx="4" fill="#dce9f7" stroke="#8fb2d6" stroke-width="1.2"/><text x="24" y="54.5" font-size="18" text-anchor="middle" fill="#1f2933" font-style="italic">a</text><rect x="48" y="34" width="28" height="30" rx="4" fill="#dce9f7" stroke="#8fb2d6" stroke-width="1.2"/><text x="62" y="54.5" font-size="18" text-anchor="middle" fill="#1f2933" font-style="italic">a</text><circle cx="43" cy="49" r="2.2" fill="#1f2933"/><rect x="86" y="34" width="28" height="30" rx="4" fill="#dce9f7" stroke="#8fb2d6" stroke-width="1.2"/><text x="100" y="54.5" font-size="18" text-anchor="middle" fill="#1f2933" font-style="italic">a</text><circle cx="81" cy="49" r="2.2" fill="#1f2933"/><rect x="136" y="34" width="28" height="30" rx="4" fill="#f8e0c8" stroke="#d9a273" stroke-width="1.2"/><text x="150" y="54.5" font-size="18" text-anchor="middle" fill="#1f2933" font-style="italic">a</text><circle cx="125" cy="49" r="2.2" fill="#1f2933"/><rect x="174" y="34" width="28" height="30" rx="4" fill="#f8e0c8" stroke="#d9a273" stroke-width="1.2"/><text x="188" y="54.5" font-size="18" text-anchor="middle" fill="#1f2933" font-style="italic">a</text><circle cx="169" cy="49" r="2.2" fill="#1f2933"/><text x="62" y="22" font-size="16" text-anchor="middle" fill="#1f5fa8"><tspan font-style="italic">a</tspan><tspan font-size="13" dy="-6">3</tspan></text><text x="169" y="22" font-size="16" text-anchor="middle" fill="#b8480f"><tspan font-style="italic">a</tspan><tspan font-size="13" dy="-6">2</tspan></text><path d="M 10 72 v 6 H 202 v -6" fill="none" stroke="#1f2933" stroke-width="1.6"/><text x="106" y="98" font-size="16" text-anchor="middle" fill="#1f2933">5 faktorer</text></svg>
3 faktorer och 2 faktorer är tillsammans 5 faktorer.
:::

$a^3 \cdot a^2 = a^{3 + 2} = a^5$. Så är det med alla exponenter: antalet faktorer läggs ihop.

::: formel "Multiplikation med samma bas"
$$
a^x \cdot a^y = a^{x + y}
$$

Exponenterna adderas.
:::

## Division med samma bas

Vad blir $\dfrac{a^5}{a^2}$? Varje $a$ i nämnaren tar ut ett $a$ i täljaren, eftersom
$\dfrac{a}{a} = 1$:

::: figur
<svg viewBox="2 2 200 90" width="220" height="99" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, sans-serif" role="img" aria-label="Ett bråk med fem rutor a i täljaren och två rutor a i nämnaren. Två rutor i täljaren och båda i nämnaren är överstrukna. Tre faktorer a är kvar."><rect x="10" y="8" width="28" height="30" rx="4" fill="#dce9f7" stroke="#8fb2d6" stroke-width="1.2"/><text x="24" y="28.5" font-size="18" text-anchor="middle" fill="#1f2933" font-style="italic">a</text><rect x="48" y="8" width="28" height="30" rx="4" fill="#dce9f7" stroke="#8fb2d6" stroke-width="1.2"/><text x="62" y="28.5" font-size="18" text-anchor="middle" fill="#1f2933" font-style="italic">a</text><circle cx="43" cy="23" r="2.2" fill="#1f2933"/><rect x="86" y="8" width="28" height="30" rx="4" fill="#dce9f7" stroke="#8fb2d6" stroke-width="1.2"/><text x="100" y="28.5" font-size="18" text-anchor="middle" fill="#1f2933" font-style="italic">a</text><circle cx="81" cy="23" r="2.2" fill="#1f2933"/><rect x="124" y="8" width="28" height="30" rx="4" fill="#dce9f7" stroke="#8fb2d6" stroke-width="1.2"/><text x="138" y="28.5" font-size="18" text-anchor="middle" fill="#1f2933" font-style="italic">a</text><circle cx="119" cy="23" r="2.2" fill="#1f2933"/><rect x="162" y="8" width="28" height="30" rx="4" fill="#dce9f7" stroke="#8fb2d6" stroke-width="1.2"/><text x="176" y="28.5" font-size="18" text-anchor="middle" fill="#1f2933" font-style="italic">a</text><circle cx="157" cy="23" r="2.2" fill="#1f2933"/><line x1="6" y1="47" x2="194" y2="47" stroke="#1f2933" stroke-width="1.8"/><rect x="10" y="56" width="28" height="30" rx="4" fill="#f8e0c8" stroke="#d9a273" stroke-width="1.2"/><text x="24" y="76.5" font-size="18" text-anchor="middle" fill="#1f2933" font-style="italic">a</text><line x1="9" y1="40" x2="39" y2="6" stroke="#c0392b" stroke-width="2.2"/><line x1="9" y1="88" x2="39" y2="54" stroke="#c0392b" stroke-width="2.2"/><rect x="48" y="56" width="28" height="30" rx="4" fill="#f8e0c8" stroke="#d9a273" stroke-width="1.2"/><text x="62" y="76.5" font-size="18" text-anchor="middle" fill="#1f2933" font-style="italic">a</text><circle cx="43" cy="71" r="2.2" fill="#1f2933"/><line x1="47" y1="40" x2="77" y2="6" stroke="#c0392b" stroke-width="2.2"/><line x1="47" y1="88" x2="77" y2="54" stroke="#c0392b" stroke-width="2.2"/><text x="138" y="76" font-size="16" text-anchor="middle" fill="#1f5fa8">3 faktorer kvar</text></svg>
Två faktorer försvinner. Av 5 faktorer är 3 kvar.
:::

$\dfrac{a^5}{a^2} = a^{5 - 2} = a^3$

::: formel "Division med samma bas"
$$
\dfrac{a^x}{a^y} = a^{x - y} \qquad (a \neq 0)
$$

Exponenterna subtraheras.
:::

Nu kan vi svara på frågan i början: $\dfrac{7^{12}}{7^{10}} = 7^{12 - 10} = 7^2 = 49$.

## Potens av en potens

$\left(a^2\right)^3$ betyder $a^2 \cdot a^2 \cdot a^2$. Det är tre grupper med två faktorer i varje:

::: figur
<svg viewBox="2 2 236 104" width="260" height="114" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, sans-serif" role="img" aria-label="Tre grupper med två rutor a i varje grupp. Varje grupp är a upphöjt till 2. Tillsammans är det sex faktorer a."><rect x="10" y="34" width="28" height="30" rx="4" fill="#dce9f7" stroke="#8fb2d6" stroke-width="1.2"/><text x="24" y="54.5" font-size="18" text-anchor="middle" fill="#1f2933" font-style="italic">a</text><rect x="42" y="34" width="28" height="30" rx="4" fill="#dce9f7" stroke="#8fb2d6" stroke-width="1.2"/><text x="56" y="54.5" font-size="18" text-anchor="middle" fill="#1f2933" font-style="italic">a</text><text x="42" y="22" font-size="16" text-anchor="middle" fill="#1f5fa8"><tspan font-style="italic">a</tspan><tspan font-size="13" dy="-6">2</tspan></text><rect x="90" y="34" width="28" height="30" rx="4" fill="#f8e0c8" stroke="#d9a273" stroke-width="1.2"/><text x="104" y="54.5" font-size="18" text-anchor="middle" fill="#1f2933" font-style="italic">a</text><rect x="122" y="34" width="28" height="30" rx="4" fill="#f8e0c8" stroke="#d9a273" stroke-width="1.2"/><text x="136" y="54.5" font-size="18" text-anchor="middle" fill="#1f2933" font-style="italic">a</text><text x="122" y="22" font-size="16" text-anchor="middle" fill="#b8480f"><tspan font-style="italic">a</tspan><tspan font-size="13" dy="-6">2</tspan></text><circle cx="80" cy="49" r="2.2" fill="#1f2933"/><rect x="170" y="34" width="28" height="30" rx="4" fill="#dce9f7" stroke="#8fb2d6" stroke-width="1.2"/><text x="184" y="54.5" font-size="18" text-anchor="middle" fill="#1f2933" font-style="italic">a</text><rect x="202" y="34" width="28" height="30" rx="4" fill="#dce9f7" stroke="#8fb2d6" stroke-width="1.2"/><text x="216" y="54.5" font-size="18" text-anchor="middle" fill="#1f2933" font-style="italic">a</text><text x="202" y="22" font-size="16" text-anchor="middle" fill="#1f5fa8"><tspan font-style="italic">a</tspan><tspan font-size="13" dy="-6">2</tspan></text><circle cx="160" cy="49" r="2.2" fill="#1f2933"/><path d="M 10 72 v 6 H 230 v -6" fill="none" stroke="#1f2933" stroke-width="1.6"/><text x="120" y="98" font-size="16" text-anchor="middle" fill="#1f2933">3 · 2 = 6 faktorer</text></svg>
3 grupper med 2 faktorer är 6 faktorer.
:::

$\left(a^2\right)^3 = a^{2 \cdot 3} = a^6$

::: formel "Potens av en potens"
$$
\left(a^x\right)^y = a^{x \cdot y}
$$

Exponenterna multipliceras.
:::

## Potens av en produkt och av ett bråk

I $(a \cdot b)^3$ är hela parentesen med tre gånger. Ordningen spelar ingen roll när man
multiplicerar, så vi kan samla alla $a$ för sig och alla $b$ för sig:

$$
(a \cdot b)^3 = ab \cdot ab \cdot ab
$$

$$
= a \cdot a \cdot a \cdot b \cdot b \cdot b = a^3 \cdot b^3
$$

På samma sätt är ett bråk upphöjt till 3 tre likadana bråk som multipliceras:

$$
\left(\dfrac{a}{b}\right)^3 = \dfrac{a}{b} \cdot \dfrac{a}{b} \cdot \dfrac{a}{b} = \dfrac{a^3}{b^3}
$$

::: formel "Potens av en produkt och av ett bråk"
$$
(a \cdot b)^x = a^x \cdot b^x
$$

$$
\left(\dfrac{a}{b}\right)^x = \dfrac{a^x}{b^x} \qquad (b \neq 0)
$$

Båda delarna upphöjs.
:::

::: exempel "Exempel 1 — En lag i taget (Grund)"
hjälpmedel: utan
**Förenkla<br>a)&nbsp;$x^3 \cdot x^5$&emsp;&emsp;b)&nbsp;$\dfrac{a^9}{a^4}$&emsp;&emsp;c)&nbsp;$\left(b^2\right)^4$&emsp;&emsp;d)&nbsp;$(2x)^3$**

::: handskrift
typ: ma2a-potlagar
:::

::: textlosning
**a)** Två potenser med samma bas multipliceras. Då adderas exponenterna:

$$
x^3 \cdot x^5 = x^{3 + 5} = x^8
$$

**Svar:** $x^8$

**b)** Två potenser med samma bas divideras. Då subtraheras exponenterna:

$$
\dfrac{a^9}{a^4} = a^{9 - 4} = a^5
$$

**Svar:** $a^5$

**c)** En potens upphöjs. Då multipliceras exponenterna:

$$
\left(b^2\right)^4 = b^{2 \cdot 4} = b^8
$$

**Svar:** $b^8$

**d)** En produkt upphöjs. Både talet 2 och $x$ ska upphöjas:

$$
(2x)^3 = 2^3 \cdot x^3 = 8x^3
$$

**Svar:** $8x^3$
:::
:::

::: tips "Se upp"
- $a^x \cdot a^y = a^{x + y}$ gäller bara när basen är **samma**. $2^3 \cdot 3^2$ går inte att
  skriva som en enda potens. Räkna ut var för sig: $8 \cdot 9 = 72$.
- Lagarna gäller **multiplikation och division**, inte addition. $a^2 + a^3$ går inte att
  förenkla. Men likadana termer går att slå ihop: $a^3 + a^3 = 2a^3$.
- $(2x)^3 = 8x^3$, inte $2x^3$.
:::

## Lagarna baklänges

Lagarna gäller åt båda hållen. Har två potenser **samma exponent** kan du räkna ihop baserna
först:

- $a^x \cdot b^x = (a \cdot b)^x$
- $\dfrac{a^x}{b^x} = \left(\dfrac{a}{b}\right)^x$

::: exempel "Exempel 2 — Räkna i huvudet (Grund)"
hjälpmedel: utan
**Beräkna<br>a)&nbsp;$\dfrac{2^{10}}{2^7}$&emsp;&emsp;b)&nbsp;$5^3 \cdot 2^3$**

::: handskrift
typ: ma2a-potrakna
:::

::: textlosning
**a)** Basen är samma. Vi subtraherar exponenterna innan vi räknar ut något:

$$
\dfrac{2^{10}}{2^7} = 2^{10 - 7} = 2^3 = 8
$$

**Svar:** 8

**b)** Baserna är olika, men exponenterna är lika. Vi multiplicerar baserna först:

$$
5^3 \cdot 2^3 = (5 \cdot 2)^3 = 10^3 = 1\,000
$$

**Svar:** 1 000
:::
:::

## Flera lagar i samma uttryck

::: formel "Förenkla ett uttryck med potenser"
1. Upphöj parenteserna. Glöm inte talet framför $x$.
2. Räkna ihop täljaren för sig och nämnaren för sig.
3. Dividera talen för sig och potenserna för sig.
:::

::: exempel "Exempel 3 — Ett steg i taget (Mellan)"
hjälpmedel: utan
**Förenkla $\dfrac{\left(3x^2\right)^3 \cdot x}{9x^4}$ så långt som möjligt.**

::: handskrift
typ: ma2a-potforenkla
:::

::: textlosning
Vi börjar med parentesen. Både 3 och $x^2$ ska upphöjas till 3:

$$
\dfrac{\left(3x^2\right)^3 \cdot x}{9x^4} = \dfrac{3^3 \cdot \left(x^2\right)^3 \cdot x}{9x^4}
$$

$3^3 = 27$, och $\left(x^2\right)^3 = x^{2 \cdot 3} = x^6$:

$$
= \dfrac{27x^6 \cdot x}{9x^4}
$$

I täljaren är $x = x^1$, så $x^6 \cdot x = x^{6 + 1} = x^7$:

$$
= \dfrac{27x^7}{9x^4}
$$

Vi dividerar talen för sig och potenserna för sig. $\dfrac{27}{9} = 3$ och
$\dfrac{x^7}{x^4} = x^{7 - 4} = x^3$:

$$
= 3x^3
$$

**Svar:** $3x^3$
:::
:::

## Samma bas i båda leden

Är $2^x = 2^6$ måste $x$ vara 6. När båda leden är potenser med samma bas är alltså
exponenterna lika. Då går det att bestämma en okänd exponent.

Ibland behöver du först skriva om ett tal som en potens, till exempel $8 = 2^3$, $9 = 3^2$
eller $81 = 3^4$.

::: exempel "Exempel 4 — Bestäm exponenten (Avancerad)"
hjälpmedel: utan
**Bestäm $x$ så att<br>a)&nbsp;$3^x \cdot 3^4 = 3^{10}$&emsp;&emsp;b)&nbsp;$4^x = 2^{10}$**

::: handskrift
typ: ma2a-potsammabas
:::

::: textlosning
**a)** Vi skriver vänsterledet som en enda potens. Basen är samma, så exponenterna adderas:

$$
3^x \cdot 3^4 = 3^{10}
$$

$$
3^{x + 4} = 3^{10}
$$

Båda leden har basen 3. Då är exponenterna lika:

$$
x + 4 = 10
$$

Vi subtraherar 4 i båda led:

$$
x + 4 \mathbin{\mathbf{-}} \mathbf{4} = 10 \mathbin{\mathbf{-}} \mathbf{4}
$$

$$
x = 6
$$

Kontroll: $3^6 \cdot 3^4 = 3^{6 + 4} = 3^{10}$.

**Svar:** $x = 6$

**b)** Baserna är olika, men $4 = 2^2$. Då kan båda leden få basen 2:

$$
4^x = 2^{10}
$$

$$
\left(2^2\right)^x = 2^{10}
$$

En potens upphöjs, så exponenterna multipliceras:

$$
2^{2x} = 2^{10}
$$

Båda leden har basen 2. Då är exponenterna lika:

$$
2x = 10
$$

Vi dividerar med 2 i båda led:

$$
\dfrac{2x}{\mathbf{2}} = \dfrac{10}{\mathbf{2}}
$$

$$
x = 5
$$

Kontroll: $4^5 = 1\,024$ och $2^{10} = 1\,024$.

**Svar:** $x = 5$
:::
:::

::: sammanfattning "Sammanfattning"
::: sampunkt "Samma bas"
- $a^x \cdot a^y = a^{x + y}$
- $\dfrac{a^x}{a^y} = a^{x - y}$
- Antalet faktorer läggs ihop eller dras ifrån.
:::

::: sampunkt "Parenteser"
- $\left(a^x\right)^y = a^{x \cdot y}$
- $(a \cdot b)^x = a^x \cdot b^x$
- $\left(\dfrac{a}{b}\right)^x = \dfrac{a^x}{b^x}$
:::

::: sampunkt "Se upp"
- $2^3 \cdot 3^2$ har olika bas. Räkna ut var för sig.
- $a^2 + a^3$ går inte att förenkla.
- $(2x)^3 = 8x^3$, inte $2x^3$.
:::

::: sampunkt "Okänd exponent"
- Skriv båda leden med samma bas.
- Då är exponenterna lika.
- $4^x = 2^{10}$ ger $2x = 10$.
:::
:::
