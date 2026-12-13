---
id: ma2a-1.8
title: Problemlösning med andragradsekvationer
course: Matematik nivå 2a
chapter: Algebra och andragradsekvationer
chapterNumber: 1
section: '1.8'
---

# Problemlösning med andragradsekvationer

Många praktiska problem leder till en andragradsekvation: en yta som ska
få en viss area, en gång runt en rabatt eller ett föremål som kastas upp i
luften. Det svåra är sällan att lösa ekvationen. Det svåra är att ställa
upp den, och att välja rätt lösning till slut.

::: formel "Arbetsgång vid problemlösning"
1. Bestäm vad $x$ står för, och skriv det med enhet.
2. Teckna de andra storheterna med hjälp av $x$.
3. Ställ upp ekvationen och skriv den på normalform.
4. Lös ekvationen, till exempel med *pq*-formeln.
5. Pröva lösningarna. Är båda rimliga i sammanhanget?
6. Svara med ord och enhet.
:::

En andragradsekvation har ofta två lösningar, men ett problem kan ha bara
ett rimligt svar. En sida, en tid eller en bredd kan inte vara negativ.
Skriv ändå ut båda lösningarna, och förklara varför du väljer bort den ena.

::: exempel "Exempel 1 — En rektangel med given area"
hjälpmedel: utan
**En rektangel är 4 cm längre än den är bred. Arean är 60 cm². Bestäm rektangelns bredd och längd.**

::: handskrift
typ: ma2a-rektangelarea
:::

::: textlosning
Låt bredden vara $x$ cm. Då är längden $x + 4$ cm:

$$
x(x + 4) = 60
$$

Vi multiplicerar in $x$:

$$
x^2 + 4x = 60
$$

Vi subtraherar 60 i båda led:

$$
x^2 + 4x - 60 = 0
$$

*pq*-formeln med $p = 4$ och $q = -60$:

$$
x = -2 \pm \sqrt{2^2 + 60} = -2 \pm \sqrt{64} = -2 \pm 8
$$

$$
x_1 = 6 \qquad x_2 = -10
$$

En bredd kan inte vara negativ, så bredden är 6 cm och längden $6 + 4 = 10$ cm.

**Svar:** Bredden är 6 cm och längden 10 cm.
:::
:::

::: exempel "Exempel 2 — En gång runt en bassäng"
hjälpmedel: utan
**En rektangulär bassäng är 8 m bred och 12 m lång. Runt bassängen läggs en gång som är lika bred överallt. Bassängen och gången har tillsammans arean 192 m². Hur bred är gången?**

::: figur
<svg viewBox="38 28 192 144" width="281" height="210" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, sans-serif" role="img" aria-label="En rektangulär bassäng, 8 m bred och 12 m lång, med en gång som är x meter bred runt om">
<rect x="40" y="30" width="188" height="140" fill="#e8dcc6" stroke="#1a2433" stroke-width="1.6"/>
<rect x="62" y="52" width="144" height="96" fill="#cfe1f2" stroke="#1a2433" stroke-width="1.6"/>
<text x="134" y="105" font-size="13" text-anchor="middle" fill="#1a2433">Bassäng</text>
<text x="134" y="140" font-size="13" text-anchor="middle" fill="#1a2433">12 m</text>
<text x="68" y="105" font-size="13" text-anchor="start" fill="#1a2433">8 m</text>
<line x1="194" y1="30" x2="194" y2="52" stroke="#1a2433" stroke-width="1.2" stroke-linecap="butt"/>
<text x="200" y="46" font-size="13" text-anchor="start" fill="#1a2433"><tspan font-style="italic">x</tspan></text>
<text x="134" y="46" font-size="13" text-anchor="middle" fill="#1a2433">Gång</text>
</svg>
:::

::: handskrift
typ: ma2a-gang
:::

::: textlosning
Låt gången vara $x$ m bred. Gången finns på båda sidor, så hela ytan är $8 + 2x$ m bred och $12 + 2x$ m lång:

$$
(8 + 2x)(12 + 2x) = 192
$$

Vi multiplicerar varje term i den första parentesen med varje term i den andra:

$$
96 + 16x + 24x + 4x^2 = 192
$$

$$
4x^2 + 40x + 96 = 192
$$

Vi subtraherar 192 i båda led:

$$
4x^2 + 40x - 96 = 0
$$

Vi dividerar båda led med 4, så att ekvationen står på normalform:

$$
x^2 + 10x - 24 = 0
$$

*pq*-formeln med $p = 10$ och $q = -24$:

$$
x = -5 \pm \sqrt{5^2 + 24} = -5 \pm \sqrt{49} = -5 \pm 7
$$

$$
x_1 = 2 \qquad x_2 = -12
$$

En bredd kan inte vara negativ. Prövning: $12 \cdot 16 = 192$.

**Svar:** Gången är 2 m bred.
:::
:::

::: exempel "Exempel 3 — Längre än den är bred"
hjälpmedel: räknare
::: variant standard
**En rektangulär tomt har arean 300 m². Den är 5 m längre än den är bred. Bestäm bredden och längden.**

::: handskrift
typ: ma2a-rektangel
variant: standard
:::

::: textlosning
Låt bredden vara $x$ m. Då är längden $x + 5$ m, och arean är bredden gånger längden:

$$ x(x + 5) = 300 $$

Vi multiplicerar in $x$:

$$ x^2 + 5x = 300 $$

Vi subtraherar 300 i båda led, så att ekvationen står på normalform:

$$ x^2 + 5x - 300 = 0 $$

*pq*-formeln med $p = 5$ och $q = -300$:

$$ x = -2{,}5 pm sqrt{2{,}5^2 + 300} = -2{,}5 pm sqrt{306{,}25} = -2{,}5 pm 17{,}5 $$

$$ x_1 = 15 qquad x_2 = −20 $$

En bredd kan inte vara negativ, så bredden är 15 m och längden 15 + 5 = 20 m.

Prövning: $15 cdot 20 = 300$.

**Svar:** Bredden är 15 m och längden 20 m.
:::
:::

::: variant barn
**En rektangulär lekplats har arean 160 m². Den är 6 m längre än den är bred. Bestäm bredden och längden.**

::: handskrift
typ: ma2a-rektangel
variant: barn
:::

::: textlosning
Låt bredden vara $x$ m. Då är längden $x + 6$ m, och arean är bredden gånger längden:

$$ x(x + 6) = 160 $$

Vi multiplicerar in $x$:

$$ x^2 + 6x = 160 $$

Vi subtraherar 160 i båda led, så att ekvationen står på normalform:

$$ x^2 + 6x - 160 = 0 $$

*pq*-formeln med $p = 6$ och $q = -160$:

$$ x = -3 pm sqrt{3^2 + 160} = -3 pm sqrt{169} = -3 pm 13 $$

$$ x_1 = 10 qquad x_2 = −16 $$

En bredd kan inte vara negativ, så bredden är 10 m och längden 10 + 6 = 16 m.

Prövning: $10 cdot 16 = 160$.

**Svar:** Bredden är 10 m och längden 16 m.
:::
:::

::: variant bygg
**En rektangulär altan har arean 24 m². Den är 2 m längre än den är bred. Bestäm bredden och längden.**

::: handskrift
typ: ma2a-rektangel
variant: bygg
:::

::: textlosning
Låt bredden vara $x$ m. Då är längden $x + 2$ m, och arean är bredden gånger längden:

$$ x(x + 2) = 24 $$

Vi multiplicerar in $x$:

$$ x^2 + 2x = 24 $$

Vi subtraherar 24 i båda led, så att ekvationen står på normalform:

$$ x^2 + 2x - 24 = 0 $$

*pq*-formeln med $p = 2$ och $q = -24$:

$$ x = -1 pm sqrt{1^2 + 24} = -1 pm sqrt{25} = -1 pm 5 $$

$$ x_1 = 4 qquad x_2 = −6 $$

En bredd kan inte vara negativ, så bredden är 4 m och längden 4 + 2 = 6 m.

Prövning: $4 cdot 6 = 24$.

**Svar:** Bredden är 4 m och längden 6 m.
:::
:::

::: variant el
**En rektangulär yta med solceller på ett tak har arean 40 m². Den är 3 m längre än den är bred. Bestäm bredden och längden.**

::: handskrift
typ: ma2a-rektangel
variant: el
:::

::: textlosning
Låt bredden vara $x$ m. Då är längden $x + 3$ m, och arean är bredden gånger längden:

$$ x(x + 3) = 40 $$

Vi multiplicerar in $x$:

$$ x^2 + 3x = 40 $$

Vi subtraherar 40 i båda led, så att ekvationen står på normalform:

$$ x^2 + 3x - 40 = 0 $$

*pq*-formeln med $p = 3$ och $q = -40$:

$$ x = -1{,}5 pm sqrt{1{,}5^2 + 40} = -1{,}5 pm sqrt{42{,}25} = -1{,}5 pm 6{,}5 $$

$$ x_1 = 5 qquad x_2 = −8 $$

En bredd kan inte vara negativ, så bredden är 5 m och längden 5 + 3 = 8 m.

Prövning: $5 cdot 8 = 40$.

**Svar:** Bredden är 5 m och längden 8 m.
:::
:::

::: variant fordon
**En rektangulär parkeringsyta har arean 600 m². Den är 10 m längre än den är bred. Bestäm bredden och längden.**

::: handskrift
typ: ma2a-rektangel
variant: fordon
:::

::: textlosning
Låt bredden vara $x$ m. Då är längden $x + 10$ m, och arean är bredden gånger längden:

$$ x(x + 10) = 600 $$

Vi multiplicerar in $x$:

$$ x^2 + 10x = 600 $$

Vi subtraherar 600 i båda led, så att ekvationen står på normalform:

$$ x^2 + 10x - 600 = 0 $$

*pq*-formeln med $p = 10$ och $q = -600$:

$$ x = -5 pm sqrt{5^2 + 600} = -5 pm sqrt{625} = -5 pm 25 $$

$$ x_1 = 20 qquad x_2 = −30 $$

En bredd kan inte vara negativ, så bredden är 20 m och längden 20 + 10 = 30 m.

Prövning: $20 cdot 30 = 600$.

**Svar:** Bredden är 20 m och längden 30 m.
:::
:::

::: variant frisor
**En rektangulär salongslokal har arean 45 m². Den är 4 m längre än den är bred. Bestäm bredden och längden.**

::: handskrift
typ: ma2a-rektangel
variant: frisor
:::

::: textlosning
Låt bredden vara $x$ m. Då är längden $x + 4$ m, och arean är bredden gånger längden:

$$ x(x + 4) = 45 $$

Vi multiplicerar in $x$:

$$ x^2 + 4x = 45 $$

Vi subtraherar 45 i båda led, så att ekvationen står på normalform:

$$ x^2 + 4x - 45 = 0 $$

*pq*-formeln med $p = 4$ och $q = -45$:

$$ x = -2 pm sqrt{2^2 + 45} = -2 pm sqrt{49} = -2 pm 7 $$

$$ x_1 = 5 qquad x_2 = −9 $$

En bredd kan inte vara negativ, så bredden är 5 m och längden 5 + 4 = 9 m.

Prövning: $5 cdot 9 = 45$.

**Svar:** Bredden är 5 m och längden 9 m.
:::
:::

::: variant handel
**En rektangulär lagerlokal har arean 240 m². Den är 8 m längre än den är bred. Bestäm bredden och längden.**

::: handskrift
typ: ma2a-rektangel
variant: handel
:::

::: textlosning
Låt bredden vara $x$ m. Då är längden $x + 8$ m, och arean är bredden gånger längden:

$$ x(x + 8) = 240 $$

Vi multiplicerar in $x$:

$$ x^2 + 8x = 240 $$

Vi subtraherar 240 i båda led, så att ekvationen står på normalform:

$$ x^2 + 8x - 240 = 0 $$

*pq*-formeln med $p = 8$ och $q = -240$:

$$ x = -4 pm sqrt{4^2 + 240} = -4 pm sqrt{256} = -4 pm 16 $$

$$ x_1 = 12 qquad x_2 = −20 $$

En bredd kan inte vara negativ, så bredden är 12 m och längden 12 + 8 = 20 m.

Prövning: $12 cdot 20 = 240$.

**Svar:** Bredden är 12 m och längden 20 m.
:::
:::

::: variant hotell
**Ett rektangulärt konferensrum har arean 70 m². Den är 3 m längre än den är bred. Bestäm bredden och längden.**

::: handskrift
typ: ma2a-rektangel
variant: hotell
:::

::: textlosning
Låt bredden vara $x$ m. Då är längden $x + 3$ m, och arean är bredden gånger längden:

$$ x(x + 3) = 70 $$

Vi multiplicerar in $x$:

$$ x^2 + 3x = 70 $$

Vi subtraherar 70 i båda led, så att ekvationen står på normalform:

$$ x^2 + 3x - 70 = 0 $$

*pq*-formeln med $p = 3$ och $q = -70$:

$$ x = -1{,}5 pm sqrt{1{,}5^2 + 70} = -1{,}5 pm sqrt{72{,}25} = -1{,}5 pm 8{,}5 $$

$$ x_1 = 7 qquad x_2 = −10 $$

En bredd kan inte vara negativ, så bredden är 7 m och längden 7 + 3 = 10 m.

Prövning: $7 cdot 10 = 70$.

**Svar:** Bredden är 7 m och längden 10 m.
:::
:::

::: variant industri
**En rektangulär plåt har arean 1 500 cm². Den är 20 cm längre än den är bred. Bestäm bredden och längden.**

::: handskrift
typ: ma2a-rektangel
variant: industri
:::

::: textlosning
Låt bredden vara $x$ cm. Då är längden $x + 20$ cm, och arean är bredden gånger längden:

$$ x(x + 20) = 1\,500 $$

Vi multiplicerar in $x$:

$$ x^2 + 20x = 1\,500 $$

Vi subtraherar 1 500 i båda led, så att ekvationen står på normalform:

$$ x^2 + 20x - 1\,500 = 0 $$

*pq*-formeln med $p = 20$ och $q = -1\,500$:

$$ x = -10 pm sqrt{10^2 + 1\,500} = -10 pm sqrt{1\,600} = -10 pm 40 $$

$$ x_1 = 30 qquad x_2 = −50 $$

En bredd kan inte vara negativ, så bredden är 30 cm och längden 30 + 20 = 50 cm.

Prövning: $30 cdot 50 = 1\,500$.

**Svar:** Bredden är 30 cm och längden 50 cm.
:::
:::

::: variant natur
**En rektangulär inhägnad för får har arean 700 m². Den är 15 m längre än den är bred. Bestäm bredden och längden.**

::: handskrift
typ: ma2a-rektangel
variant: natur
:::

::: textlosning
Låt bredden vara $x$ m. Då är längden $x + 15$ m, och arean är bredden gånger längden:

$$ x(x + 15) = 700 $$

Vi multiplicerar in $x$:

$$ x^2 + 15x = 700 $$

Vi subtraherar 700 i båda led, så att ekvationen står på normalform:

$$ x^2 + 15x - 700 = 0 $$

*pq*-formeln med $p = 15$ och $q = -700$:

$$ x = -7{,}5 pm sqrt{7{,}5^2 + 700} = -7{,}5 pm sqrt{756{,}25} = -7{,}5 pm 27{,}5 $$

$$ x_1 = 20 qquad x_2 = −35 $$

En bredd kan inte vara negativ, så bredden är 20 m och längden 20 + 15 = 35 m.

Prövning: $20 cdot 35 = 700$.

**Svar:** Bredden är 20 m och längden 35 m.
:::
:::

::: variant restaurang
**En rektangulär uteservering har arean 35 m². Den är 2 m längre än den är bred. Bestäm bredden och längden.**

::: handskrift
typ: ma2a-rektangel
variant: restaurang
:::

::: textlosning
Låt bredden vara $x$ m. Då är längden $x + 2$ m, och arean är bredden gånger längden:

$$ x(x + 2) = 35 $$

Vi multiplicerar in $x$:

$$ x^2 + 2x = 35 $$

Vi subtraherar 35 i båda led, så att ekvationen står på normalform:

$$ x^2 + 2x - 35 = 0 $$

*pq*-formeln med $p = 2$ och $q = -35$:

$$ x = -1 pm sqrt{1^2 + 35} = -1 pm sqrt{36} = -1 pm 6 $$

$$ x_1 = 5 qquad x_2 = −7 $$

En bredd kan inte vara negativ, så bredden är 5 m och längden 5 + 2 = 7 m.

Prövning: $5 cdot 7 = 35$.

**Svar:** Bredden är 5 m och längden 7 m.
:::
:::

::: variant vvs
**Ett rektangulärt badrumsgolv har arean 12 m². Den är 1 m längre än den är bred. Bestäm bredden och längden.**

::: handskrift
typ: ma2a-rektangel
variant: vvs
:::

::: textlosning
Låt bredden vara $x$ m. Då är längden $x + 1$ m, och arean är bredden gånger längden:

$$ x(x + 1) = 12 $$

Vi multiplicerar in $x$:

$$ x^2 + 1x = 12 $$

Vi subtraherar 12 i båda led, så att ekvationen står på normalform:

$$ x^2 + 1x - 12 = 0 $$

*pq*-formeln med $p = 1$ och $q = -12$:

$$ x = -0{,}5 pm sqrt{0{,}5^2 + 12} = -0{,}5 pm sqrt{12{,}25} = -0{,}5 pm 3{,}5 $$

$$ x_1 = 3 qquad x_2 = −4 $$

En bredd kan inte vara negativ, så bredden är 3 m och längden 3 + 1 = 4 m.

Prövning: $3 cdot 4 = 12$.

**Svar:** Bredden är 3 m och längden 4 m.
:::
:::

::: variant vard
**Ett rektangulärt dagrum har arean 48 m². Den är 2 m längre än den är bred. Bestäm bredden och längden.**

::: handskrift
typ: ma2a-rektangel
variant: vard
:::

::: textlosning
Låt bredden vara $x$ m. Då är längden $x + 2$ m, och arean är bredden gånger längden:

$$ x(x + 2) = 48 $$

Vi multiplicerar in $x$:

$$ x^2 + 2x = 48 $$

Vi subtraherar 48 i båda led, så att ekvationen står på normalform:

$$ x^2 + 2x - 48 = 0 $$

*pq*-formeln med $p = 2$ och $q = -48$:

$$ x = -1 pm sqrt{1^2 + 48} = -1 pm sqrt{49} = -1 pm 7 $$

$$ x_1 = 6 qquad x_2 = −8 $$

En bredd kan inte vara negativ, så bredden är 6 m och längden 6 + 2 = 8 m.

Prövning: $6 cdot 8 = 48$.

**Svar:** Bredden är 6 m och längden 8 m.
:::
:::
:::

::: sammanfattning "Sammanfattning"
::: sampunkt "Ställ upp"
- Bestäm vad $x$ står för.
- Teckna resten med $x$.
- Skriv ekvationen på normalform.
:::

::: sampunkt "Rektangel"
- Arean är bredd gånger längd.
- $x(x + 4) = 60$ ger $x^2 + 4x - 60 = 0$.
:::

::: sampunkt "Gång eller ram"
- Gången finns på båda sidor: $8 + 2x$.
- Multiplicera ihop parenteserna.
:::

::: sampunkt "Välj lösning"
- Skriv båda lösningarna.
- En längd eller tid kan inte vara negativ.
- Pröva svaret i texten.
:::
:::
