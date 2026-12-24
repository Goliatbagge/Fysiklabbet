---
id: ma2c-2.7
title: Problemlösning med andragradsekvationer
course: Matematik nivå 2c
chapter: Algebra och andragradsekvationer
chapterNumber: 2
section: '2.7'
---

# Problemlösning med andragradsekvationer

När två okända storheter multipliceras med varandra, som sidorna i en
rektangel, leder problemet ofta till en andragradsekvation. Den kan ha
**två lösningar**, men alla lösningar till ekvationen är inte alltid svar på
frågan. Därför måste vi pröva dem mot texten.

::: tips "Problemlösning"
1. **Tolka problemet.** Skriv ner vad variablerna betyder och rita en
   figur om det hjälper.
2. **Ställ upp en ekvation** eller ett ekvationssystem.
3. **Lös ekvationen** med lämplig metod.
4. **Tolka lösningarna.** Vilka är möjliga i problemet? En längd kan till
   exempel inte vara negativ. Kontrollera mot texten och svara på frågan.
:::

::: exempel "Exempel 1 — Differens och produkt (Mellan)"
hjälpmedel: räknare
**Två positiva tal har differensen 21 och produkten 1 080. Vilka är
talen?**

::: handskrift
typ: differensprodukt
:::

::: textlosning
**1. Vi inför variabler**

- $x$ = det mindre talet
- $y$ = det större talet

**2. Vi ställer upp ett ekvationssystem.** Differensen är det större talet
minus det mindre. Produkten är det vi får när talen multipliceras:

$$
\begin{cases}
y - x = 21 & (1) \\
x \cdot y = 1\,080 & (2)
\end{cases}
$$

**3. Vi löser ekvationssystemet** med substitutionsmetoden. Först löser vi ut
$y$ genom att addera $x$ till båda led i ekvation (1), $y - x = 21$:

$$
y - x + x = 21 + x
$$

$$
y = 21 + x \qquad (3)
$$

Detta i ekvation (2), $x \cdot y = 1\,080$, ger

$$
x(21 + x) = 1\,080
$$

Vi multiplicerar in $x$ i parentesen:

$$
21x + x^2 = 1\,080
$$

Vi subtraherar 1 080 från båda led, så att högerledet blir 0, och skriver
termerna i ordning:

$$
21x + x^2 - 1\,080 = 1\,080 - 1\,080
$$

$$
x^2 + 21x - 1\,080 = 0
$$

*pq*-formeln med $p = 21$ och $q = -1\,080$ ger

$$
x = -\frac{21}{2} \pm \sqrt{\left(\frac{21}{2}\right)^2 + 1\,080}
$$

$$
x = -10{,}5 \pm \sqrt{110{,}25 + 1\,080}
$$

$$
x = -10{,}5 \pm \sqrt{1\,190{,}25}
$$

$$
x = -10{,}5 \pm 34{,}5
$$

$$
x_1 = -10{,}5 - 34{,}5 = -45
$$

$$
x_2 = -10{,}5 + 34{,}5 = 24
$$

**4. Vi tolkar lösningarna.** Talen är positiva enligt texten, så
$x_1 = -45$ förkastas. Kvar är $x = 24$.

Detta i ekvation (3), $y = 21 + x$, ger

$$
y = 21 + 24 = 45
$$

Kontroll mot texten: $45 - 24 = 21$ och $24 \cdot 45 = 1\,080$. Det stämmer.

**Svar:** Talen är 24 och 45.
:::
:::

::: exempel "Exempel 2 — Rektangelns omkrets (Mellan)"
hjälpmedel: utan
**En rektangel har arean $1\,215\ \mathrm{cm}^2$. Den ena sidan är 18 cm kortare
än den andra. Bestäm rektangelns omkrets.**

::: handskrift
typ: rektangelomkrets
:::

::: textlosning
**1. Vi ritar en figur och inför en variabel.** Den längre sidan är $x$ cm. Då är
den kortare $(x - 18)$ cm.

::: figur
<svg viewBox="0 0 252 140" width="302" height="168" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="En rektangel med sidan x cm, den kortare sidan x minus 18 cm och arean 1 215 kvadratcentimeter."><rect x="4" y="6" width="170" height="102" fill="rgba(37,99,201,0.10)" stroke="#1f2530" stroke-width="2"/><text x="89" y="63" font-size="16" text-anchor="middle" fill="#1f2530">1 215 cm²</text><text x="89" y="131" font-size="16" text-anchor="middle" fill="#2563c9"><tspan font-style="italic">x</tspan> cm</text><text x="181" y="55" font-size="16" fill="#2563c9">(<tspan font-style="italic">x</tspan> − 18)</text><text x="181" y="75" font-size="16" fill="#2563c9">cm</text></svg>
:::

**2. Vi ställer upp en ekvation.** Arean är basen gånger höjden:

$$
x(x - 18) = 1\,215
$$

**3. Vi löser ekvationen.** Först multiplicerar vi in $x$ i parentesen:

$$
x^2 - 18x = 1\,215
$$

Vi subtraherar 1 215 från båda led:

$$
x^2 - 18x - 1\,215 = 1\,215 - 1\,215
$$

$$
x^2 - 18x - 1\,215 = 0
$$

*pq*-formeln med $p = -18$ och $q = -1\,215$ ger

$$
x = 9 \pm \sqrt{9^2 + 1\,215}
$$

$$
x = 9 \pm \sqrt{1\,296}
$$

$$
x = 9 \pm 36
$$

$$
x_1 = 9 - 36 = -27
$$

$$
x_2 = 9 + 36 = 45
$$

**4. Vi tolkar lösningarna.** En sida kan inte ha negativ längd, så
$x_1 = -27$ förkastas. Den längre sidan är 45 cm, och den kortare är

$$
45 - 18 = 27\ \mathrm{cm}
$$

Kontroll mot texten: $45 \cdot 27 = 1\,215$. Det stämmer.

Frågan gällde omkretsen $O$. Den är summan av alla fyra sidor:

$$
O = 2 \cdot 45 + 2 \cdot 27 = 90 + 54 = 144\ \mathrm{cm}
$$

**Svar:** Omkretsen är 144 cm.
:::
:::

Ibland är båda lösningarna positiva. Då räcker det inte att titta på tecknet,
utan varje lösning måste prövas mot situationen.

::: exempel "Exempel 3 — Gångar genom en odling (Avancerad)"
hjälpmedel: utan
**En rektangulär odling är 20 m lång och 12 m bred. Två lika breda gångar
läggs tvärs över den, som i figuren. Efteråt finns det
$180\ \mathrm{m}^2$ kvar att odla på. Hur breda är gångarna?**

::: figur
<svg viewBox="0 0 276 186" width="328" height="221" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="En rektangulär odling, 20 m lång och 12 m bred. En lodrät och en vågrät gång, båda x m breda, korsar varandra och delar odlingen i fyra bitar."><rect x="46" y="28" width="200" height="120" fill="#e6d5b4"/><g fill="#b9d3a0" stroke="#5f7f45" stroke-width="1.2"><rect x="46" y="28" width="120" height="66"/><rect x="186" y="28" width="60" height="66"/><rect x="46" y="114" width="120" height="34"/><rect x="186" y="114" width="60" height="34"/></g><rect x="46" y="28" width="200" height="120" fill="none" stroke="#1f2530" stroke-width="1.8"/><text x="176" y="19" font-size="16" text-anchor="middle" fill="#2563c9"><tspan font-style="italic">x</tspan> m</text><text x="251" y="109.5" font-size="16" fill="#2563c9"><tspan font-style="italic">x</tspan> m</text><text x="146" y="172" font-size="16" text-anchor="middle" fill="#1f2530">20 m</text><text x="41" y="93" font-size="16" text-anchor="end" fill="#1f2530">12 m</text></svg>
:::

::: handskrift
typ: gangarodling
:::

::: textlosning
**1. Vi inför en variabel.** Gångarna är $x$ m breda.

**2. Vi ställer upp en ekvation.** Om vi skjuter ihop de fyra gröna bitarna
bildar de en ny rektangel. Den är $(20 - x)$ m lång och $(12 - x)$ m bred,
eftersom en gångbredd har försvunnit åt varje håll. Arean är
$180\ \mathrm{m}^2$:

$$
(20 - x)(12 - x) = 180
$$

**3. Vi löser ekvationen.** Vi multiplicerar ihop parenteserna:

$$
240 - 20x - 12x + x^2 = 180
$$

$$
x^2 - 32x + 240 = 180
$$

Vi subtraherar 180 från båda led:

$$
x^2 - 32x + 240 - 180 = 180 - 180
$$

$$
x^2 - 32x + 60 = 0
$$

*pq*-formeln med $p = -32$ och $q = 60$ ger

$$
x = 16 \pm \sqrt{16^2 - 60}
$$

$$
x = 16 \pm \sqrt{196}
$$

$$
x = 16 \pm 14
$$

$$
x_1 = 16 - 14 = 2
$$

$$
x_2 = 16 + 14 = 30
$$

**4. Vi tolkar lösningarna.** Båda är positiva, men odlingen är bara 12 m
bred. En gång kan alltså inte vara 30 m bred, så $x_2 = 30$ förkastas.

Kontroll mot texten: med $x = 2$ blir arean
$18 \cdot 10 = 180\ \mathrm{m}^2$. Det stämmer.

**Svar:** Gångarna är 2 m breda.
:::
:::

Det händer också att båda lösningarna är svar på frågan. En boll som kastas
uppåt passerar till exempel samma höjd två gånger, först på vägen upp och
sedan på vägen ned.

::: sammanfattning "Sammanfattning"

::: sampunkt "Fyra steg"
1. **Tolka problemet:** inför variabler och rita figur.
2. **Ställ upp** en ekvation eller ett ekvationssystem.
3. **Lös** med lämplig metod.
4. **Tolka lösningarna** och svara på frågan.
:::

::: sampunkt "Från text till ekvation"
- **Differensen** är 21: $y - x = 21$
- **Produkten** är 1 080: $x \cdot y = 1\,080$
- En sida är 18 cm kortare än den andra: $x$ och $x - 18$
- **Rektangelns area:** $x(x - 18)$
:::

::: sampunkt "Pröva varje lösning"
- En längd, en ålder eller ett antal kan inte vara negativ.
- En **positiv** lösning kan också vara omöjlig: en gång genom en 12 m
  bred odling kan inte vara 30 m bred.
- Ibland är **båda** lösningarna svar på frågan.
:::

::: sampunkt "Innan du svarar"
- Skriv varför en lösning **förkastas**.
- Kontrollera mot **texten**, inte bara mot ekvationen.
- Svara på **frågan**. Gäller den omkretsen räcker det inte med $x$.
:::
:::
