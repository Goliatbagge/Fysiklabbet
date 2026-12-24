---
id: ma2c-5.3
title: Exponentialekvationer och tiologaritmer
course: Matematik nivå 2c
chapter: Logaritmer
chapterNumber: 5
section: '5.3'
---

# Exponentialekvationer och tiologaritmer

I ekvationen $2^x = 37$ står variabeln i exponenten. En sådan ekvation
kallas **exponentialekvation**. Vi vet att $2^5 = 32$ och $2^6 = 64$, så
lösningen måste ligga mellan 5 och 6, närmare 5. För att räkna ut den
exakt använder vi tiologaritmer.

Två saker behövs. Den första är att varje positivt tal kan skrivas som en
tiopotens:

$$
a = 10^{\lg a} \qquad \text{där } a > 0
$$

Den andra är att två potenser med **samma bas** bara kan vara lika om
exponenterna också är lika. Om $2^x = 2^7$ måste alltså $x = 7$. Det
gäller för alla positiva baser utom 1. (Basen 1 fungerar inte, eftersom
till exempel $1^3 = 1^5$ trots att $3 \neq 5$.)

I ekvationen $2^x = 37$ är baserna olika, men med tiologaritmer kan vi
skriva båda leden med basen 10. Sedan kan vi jämföra exponenterna.

::: tips "Så löser du en exponentialekvation"
1. **Lös ut potensen**, så att den står ensam i ena ledet.
2. **Skriv båda led med basen 10** enligt $a = 10^{\lg a}$.
3. **Förenkla med potenslagen** $\left(10^m\right)^n = 10^{m \cdot n}$.
4. **Sätt exponenterna lika** och lös ekvationen.
:::

::: exempel "Exempel 1 — Lös exponentialekvationerna (Mellan)"
hjälpmedel: räknare
**Lös ekvationerna. Svara exakt och med två decimaler.<br>a)&nbsp;$10^x = 53$&emsp;&emsp;b)&nbsp;$2^x = 37$&emsp;&emsp;c)&nbsp;$5 \cdot 3^{2x} - 4 = 31$**

::: handskrift
typ: expekvationer
:::

::: textlosning
**a)** Vänsterledet har redan basen 10. Vi skriver även högerledet med
basen 10, enligt $53 = 10^{\lg 53}$:

$$
10^x = 10^{\lg 53}
$$

Baserna är lika, så exponenterna måste vara lika:

$$
x = \lg 53 \approx 1{,}72
$$

Det går också bra att skriva $x = \lg 53$ direkt. Enligt definitionen är
ju $\lg 53$ det tal som 10 ska upphöjas till för att det ska bli 53.

**Svar:** $x = \lg 53 \approx 1{,}72$

**b)** Vi skriver båda led med basen 10, enligt $2 = 10^{\lg 2}$ och
$37 = 10^{\lg 37}$:

$$
\left(10^{\lg 2}\right)^x = 10^{\lg 37}
$$

I vänsterledet multiplicerar vi exponenterna:

$$
10^{x \cdot \lg 2} = 10^{\lg 37}
$$

Baserna är lika, så exponenterna måste vara lika:

$$
x \cdot \lg 2 = \lg 37
$$

Vi dividerar båda led med $\lg 2$, som är ett vanligt tal:

$$
\frac{x \cdot \lg 2}{\lg 2} = \frac{\lg 37}{\lg 2}
$$

$$
x = \frac{\lg 37}{\lg 2} \approx 5{,}21
$$

Svaret är rimligt, eftersom lösningen skulle ligga mellan 5 och 6.

**Svar:** $x = \dfrac{\lg 37}{\lg 2} \approx 5{,}21$

**c)** Vi löser först ut potensen $3^{2x}$. Vi adderar 4 till båda led:

$$
5 \cdot 3^{2x} - 4 + 4 = 31 + 4
$$

$$
5 \cdot 3^{2x} = 35
$$

Vi dividerar båda led med 5:

$$
\frac{5 \cdot 3^{2x}}{5} = \frac{35}{5}
$$

$$
3^{2x} = 7
$$

Nu står potensen ensam, och vi skriver båda led med basen 10:

$$
\left(10^{\lg 3}\right)^{2x} = 10^{\lg 7}
$$

$$
10^{2x \cdot \lg 3} = 10^{\lg 7}
$$

Baserna är lika, så exponenterna måste vara lika:

$$
2x \cdot \lg 3 = \lg 7
$$

Vi dividerar båda led med $2 \cdot \lg 3$:

$$
\frac{2x \cdot \lg 3}{2 \cdot \lg 3} = \frac{\lg 7}{2 \cdot \lg 3}
$$

$$
x = \frac{\lg 7}{2 \cdot \lg 3} \approx 0{,}89
$$

Kontroll med fler decimaler, $x \approx 0{,}8856$: vänsterledet blir
$5 \cdot 3^{2 \cdot 0{,}8856} - 4 \approx 31{,}0$, vilket stämmer.

**Svar:** $x = \dfrac{\lg 7}{2 \cdot \lg 3} \approx 0{,}89$
:::
:::

I en **logaritmekvation** står variabeln i stället inuti logaritmen, som i
$\lg x = 3$. Den löser vi med definitionen av tiologaritm: $\lg x$ är det
tal som 10 ska upphöjas till för att det ska bli $x$.

::: tips "Så löser du en logaritmekvation"
Skriv om ekvationen från logaritmform till potensform:

$$
\lg x = a \iff x = 10^a
$$

Med ord: det som står inuti logaritmen är lika med 10 upphöjt till det
andra ledet.
:::

::: exempel "Exempel 2 — Lös logaritmekvationerna (Grund)"
hjälpmedel: räknare
**Lös ekvationerna. Svara med två decimaler i b).<br>a)&nbsp;$\lg x = 3$&emsp;&emsp;b)&nbsp;$\lg 5x = 2{,}7$**

::: handskrift
typ: logekvationer
:::

::: textlosning
**a)** Inuti logaritmen står $x$. Det är lika med 10 upphöjt till
högerledet:

$$
x = 10^3
$$

$$
x = 1\,000
$$

Kontroll: $\lg 1\,000 = 3$, vilket stämmer.

**Svar:** $x = 1\,000$

**b)** Inuti logaritmen står hela uttrycket $5x$. Det är lika med 10
upphöjt till högerledet:

$$
5x = 10^{2{,}7}
$$

Vi dividerar båda led med 5:

$$
\frac{5x}{5} = \frac{10^{2{,}7}}{5}
$$

$$
x = \frac{10^{2{,}7}}{5} \approx 100{,}24
$$

Kontroll: $5 \cdot 100{,}24 = 501{,}2$ och $\lg 501{,}2 \approx 2{,}7$,
vilket stämmer.

**Svar:** $x \approx 100{,}24$
:::
:::

::: sammanfattning "Sammanfattning"

::: sampunkt "Två saker att utgå från"
- Varje positivt tal kan skrivas med basen 10: $a = 10^{\lg a}$, där $a > 0$.
- Är två potenser med **samma bas** lika, så är exponenterna lika. Ur $2^x = 2^7$ följer $x = 7$.
:::

::: sampunkt "Exponentialekvation"
- Variabeln står i exponenten.
1. Lös ut potensen.
2. Skriv båda led med basen 10.
3. Förenkla: $\left(10^{\lg a}\right)^x = 10^{x \cdot \lg a}$.
4. Sätt exponenterna lika och lös ekvationen.
:::

::: sampunkt "Exempel"
- $10^x = 53$ ger direkt $x = \lg 53 \approx 1{,}72$.
- $2^x = 37$ ger $x \cdot \lg 2 = \lg 37$, alltså $x = \dfrac{\lg 37}{\lg 2} \approx 5{,}21$.
- $5 \cdot 3^{2x} - 4 = 31$ ger först $3^{2x} = 7$.
:::

::: sampunkt "Logaritmekvation"
- Variabeln står inuti logaritmen.
- Skriv om till potensform: $\lg x = a$ betyder att $x = 10^a$.
- $\lg 5x = 2{,}7$ ger $5x = 10^{2{,}7}$, alltså $x \approx 100{,}24$.
:::

:::
