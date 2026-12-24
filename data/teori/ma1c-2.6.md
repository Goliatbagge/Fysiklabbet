---
id: ma1c-2.6
title: Variabler i båda led
course: Matematik nivå 1c
chapter: Algebra och ekvationer
chapterNumber: 2
section: '2.6'
---

# Variabler i båda led

När variabeln finns i båda led samlar vi först variabeltermerna i det ena
ledet. Sedan löser vi ekvationen som vanligt.

Variabeltermer tas bort på samma sätt som andra termer. Enklast brukar det bli
att ta bort variabeltermen från det led som har **minst koefficient**. Då blir
koefficienten som är kvar positiv. I $2x + 8 = 9x - 20$ är 2 mindre än 9, så
där subtraherar vi $2x$ från båda led.

::: exempel "Exempel 1 — Variabler i båda led (Mellan)"
hjälpmedel: utan
**Lös<br>a)&nbsp;$5x + 8 - 3x = 9x - 20$&emsp;&emsp;b)&nbsp;$54 - 4(3x - 5) = 25x$&emsp;&emsp;c)&nbsp;$3(7x - 4) = 7(9 + 3x)$**

::: handskrift
typ: variabelbada
:::

::: textlosning
**a)** Vi börjar med att förenkla vänsterledet, där $5x - 3x = 2x$:

$$
2x + 8 = 9x - 20
$$

Därefter tar vi bort variabeltermen från vänsterledet, eftersom den har minst
koefficient. Vi subtraherar alltså $2x$ från båda led:

$$
2x + 8 \mathbin{\mathbf{-}} \boldsymbol{2x} = 9x - 20 \mathbin{\mathbf{-}} \boldsymbol{2x}
$$

$$
8 = 7x - 20
$$

Sedan löser vi ekvationen enligt tidigare metod. Vi adderar 20 till båda
led:

$$
8 \mathbin{\mathbf{+}} \boldsymbol{20} = 7x - 20 \mathbin{\mathbf{+}} \boldsymbol{20}
$$

$$
28 = 7x
$$

Till sist dividerar vi båda led med 7:

$$
\frac{28}{\mathbf{7}} = \frac{7x}{\mathbf{7}}
$$

$$
4 = x
$$

**Svar:** $x = 4$

**b)** Vi börjar med att förenkla vänsterledet. Vi multiplicerar in $-4$ i
parentesen (tänk på tecknen: $-4 \cdot (-5) = +20$):

$$
54 - 4(3x - 5) = 25x
$$

$$
54 - 12x + 20 = 25x
$$

$$
74 - 12x = 25x
$$

Därefter tar vi bort variabeltermen från vänsterledet, eftersom den har minst
koefficient ($-12$ är mindre än 25). Vi adderar $12x$ till båda led:

$$
74 - 12x \mathbin{\mathbf{+}} \boldsymbol{12x} = 25x \mathbin{\mathbf{+}} \boldsymbol{12x}
$$

$$
74 = 37x
$$

Till sist dividerar vi båda led med 37:

$$
\frac{74}{\mathbf{37}} = \frac{37x}{\mathbf{37}}
$$

$$
2 = x
$$

**Svar:** $x = 2$

**c)** Vi börjar med att utveckla parenteserna i båda led:

$$
3(7x - 4) = 7(9 + 3x)
$$

$$
21x - 12 = 63 + 21x
$$

Vi subtraherar $21x$ från båda led:

$$
21x - 12 \mathbin{\mathbf{-}} \boldsymbol{21x} = 63 + 21x \mathbin{\mathbf{-}} \boldsymbol{21x}
$$

$$
-12 = 63
$$

Detta är falskt eftersom $-12 \neq 63$. Alltså saknar ekvationen lösning.

**Svar:** Ekvationen saknar lösning.
:::
:::

I exempel 1 c) hände något nytt: variabeln försvann. De flesta
förstagradsekvationer har exakt en lösning, men en ekvation med variabler
i båda led kan också **sakna lösning** eller ha **oändligt många
lösningar**. Det händer när variabeltermerna tar ut varandra: står till
exempel $8x$ i båda led och vi subtraherar $8x$ från båda led, så
försvinner $x$ helt, och kvar står bara en likhet mellan två tal. Det som
avgör är om den likheten är sann eller falsk.

::: formel "Hur många lösningar har en förstagradsekvation?"
Förenkla båda led och lös ekvationen som vanligt. En av tre saker händer:

- **Variabeln blir kvar**, till exempel $x = 7$. Ekvationen har **exakt en
  lösning**. Det är det vanliga fallet. Lösningen kan vara vilket tal som
  helst, också $x = 0$.
- **Variabeln försvinner och kvar står en falsk likhet**, till exempel
  $3 = -4$. Inget värde på $x$ kan göra påståendet sant. Ekvationen
  **saknar lösning**.
- **Variabeln försvinner och kvar står en sann likhet**, till exempel
  $3 = 3$. Påståendet är sant vilket värde $x$ än har. Ekvationen har
  **oändligt många lösningar**: varje tal är en lösning.
:::

Att variabeln försvinner är alltså inget räknefel, utan ett tecken på att
ekvationen är av det här slaget. Man känner igen de två fallen redan
innan man börjar lösa: när båda led är förenklade står **samma
variabelterm i båda led**. Är konstanterna olika, som i $4x + 3 = 4x - 4$,
saknar ekvationen lösning. Är leden helt identiska, som i
$4x + 3 = 4x + 3$, är båda led samma uttryck skrivet på två sätt, och då
är alla tal lösningar.

::: exempel "Exempel 2 — Hur många lösningar har ekvationen? (Mellan)"
hjälpmedel: utan
**Lös<br>a)&nbsp;$8x + 3 = 5x + 3$&emsp;&emsp;b)&nbsp;$4(x - 1) + 7 = 4x + 3$**

::: handskrift
typ: losningsantal
:::

::: textlosning
**a)** Variabeltermen i högerledet har minst koefficient. Vi subtraherar $5x$
från båda led:

$$
8x + 3 \mathbin{\mathbf{-}} \boldsymbol{5x} = 5x + 3 \mathbin{\mathbf{-}} \boldsymbol{5x}
$$

$$
3x + 3 = 3
$$

Vi subtraherar 3 från båda led:

$$
3x + 3 \mathbin{\mathbf{-}} \boldsymbol{3} = 3 \mathbin{\mathbf{-}} \boldsymbol{3}
$$

$$
3x = 0
$$

Variabeln är kvar, så ekvationen har exakt en lösning. Vi dividerar båda led
med 3:

$$
\frac{3x}{\mathbf{3}} = \frac{0}{\mathbf{3}}
$$

$$
x = 0
$$

Talet 0 är en lösning som alla andra. Att lösningen är 0 är inte samma sak som
att ekvationen saknar lösning.

**Svar:** $x = 0$

**b)** Vi multiplicerar först in 4 i parentesen:

$$
4x - 4 + 7 = 4x + 3
$$

Sedan slår vi ihop konstanterna i vänsterledet, $-4 + 7 = 3$:

$$
4x + 3 = 4x + 3
$$

Båda led är nu exakt samma uttryck. Vi subtraherar $4x$ från båda led:

$$
4x + 3 \mathbin{\mathbf{-}} \boldsymbol{4x} = 4x + 3 \mathbin{\mathbf{-}} \boldsymbol{4x}
$$

$$
3 = 3
$$

Variabeln försvann, och kvar står en likhet som är sann. Ekvationen
stämmer alltså vilket värde $x$ än har.

**Svar:** Ekvationen har oändligt många lösningar. Varje tal $x$ är en
lösning.
:::
:::

Ibland måste båda led utvecklas innan variablerna kan samlas. Då kan
ekvationen först se ut att innehålla $x^2$, men finns samma $x^2$-term i
båda led tar den ut sig själv när den subtraheras bort, och kvar blir en
vanlig förstagradsekvation.

::: exempel "Exempel 3 — Ekvation med parentesmultiplikation (Mellan)"
hjälpmedel: utan
**Lös ekvationen $(1 + 4x)(3x - 2)$ $= x(12x - 6)$.**

::: handskrift
typ: parentesekv
:::

::: textlosning
Vi utvecklar parenteserna i båda led:

$$
3x - 2 + 12x^2 - 8x = 12x^2 - 6x
$$

Vi förenklar vänsterledet, där $3x - 8x = -5x$:

$$
12x^2 - 5x - 2 = 12x^2 - 6x
$$

Termen $12x^2$ finns i båda led. Vi subtraherar den från båda led:

$$
12x^2 - 5x - 2 \mathbin{\mathbf{-}} \boldsymbol{12x^2} = 12x^2 - 6x \mathbin{\mathbf{-}} \boldsymbol{12x^2}
$$

$$
-5x - 2 = -6x
$$

Nu är det en förstagradsekvation. Vi adderar $6x$ till båda led, eftersom $-6$
är mindre än $-5$:

$$
-5x - 2 \mathbin{\mathbf{+}} \boldsymbol{6x} = -6x \mathbin{\mathbf{+}} \boldsymbol{6x}
$$

$$
x - 2 = 0
$$

Till sist adderar vi 2 till båda led:

$$
x - 2 \mathbin{\mathbf{+}} \boldsymbol{2} = 0 \mathbin{\mathbf{+}} \boldsymbol{2}
$$

$$
x = 2
$$

**Svar:** $x = 2$
:::
:::

::: sammanfattning "Sammanfattning"

::: sampunkt "Variabler i båda led"
- **Samla variabeltermerna i det ena ledet** och konstanterna i det andra.
- Ta bort variabeltermen från det led där koefficienten är **minst**. Då blir
  koefficienten som är kvar positiv.
:::

::: sampunkt "Arbetsgång"
1. Utveckla eventuella parenteser.
2. Förenkla varje led för sig.
3. Samla variabeltermerna i det ena ledet.
4. Samla konstanttermerna i det andra.
5. Dividera med koefficienten.
:::

::: sampunkt "När lösningen saknas"
- Försvinner variabeln och kvar står en **falsk** likhet, som $3 = -4$
  eller $-12 = 63$, **saknar ekvationen lösning**.
- Känns igen på att samma variabelterm står i båda led men konstanterna
  är olika: $4x + 3 = 4x - 4$.
- $x = 0$ är däremot en lösning.
:::

::: sampunkt "Oändligt många lösningar"
- Försvinner variabeln och kvar står en **sann** likhet, som $3 = 3$, är
  **varje tal** en lösning.
- Känns igen på att båda led är samma uttryck: $4x + 3 = 4x + 3$.
- Att variabeln försvinner är inget räknefel utan ett av de tre fallen.
:::
:::
