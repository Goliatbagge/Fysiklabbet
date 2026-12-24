---
id: ma2a-1.5
title: 'Ekvationer av typen *x*² = *a*'
course: Matematik nivå 2a
chapter: Algebra och andragradsekvationer
chapterNumber: 1
section: '1.5'
---

# Ekvationer av typen $x^2 = a$

En kvadratisk uteplats har arean 49 m². Hur lång är sidan? Då behöver vi ett tal som ger 49
när det multipliceras med sig självt, alltså en lösning till ekvationen $x^2 = 49$. Sidan är
7 m. Men ekvationen har en lösning till.

En ekvation där $x^2$ är den högsta potensen av $x$ kallas **andragradsekvation**. I det här
avsnittet löser vi den enklaste sorten, där det bara finns $x^2$ och tal.

## Två lösningar

Både 7 och $-7$ är lösningar till $x^2 = 49$, eftersom lika tecken ger ett positivt svar:

$$
7 \cdot 7 = 49 \qquad (-7) \cdot (-7) = 49
$$

::: figur
<svg viewBox="8 14 284 88" width="318" height="99" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, sans-serif" role="img" aria-label="En tallinje. Talen −7 och 7 ligger båda 7 steg från 0, på var sin sida."><line x1="16" y1="70" x2="277" y2="70" stroke="#1f2933" stroke-width="1.6"/><polygon points="286,70 276,65 276,75" fill="#1f2933"/><line x1="45" y1="64" x2="45" y2="76" stroke="#1f2933" stroke-width="1.4"/><line x1="60" y1="66.5" x2="60" y2="73.5" stroke="#1f2933" stroke-width="1.4"/><line x1="75" y1="66.5" x2="75" y2="73.5" stroke="#1f2933" stroke-width="1.4"/><line x1="90" y1="66.5" x2="90" y2="73.5" stroke="#1f2933" stroke-width="1.4"/><line x1="105" y1="66.5" x2="105" y2="73.5" stroke="#1f2933" stroke-width="1.4"/><line x1="120" y1="66.5" x2="120" y2="73.5" stroke="#1f2933" stroke-width="1.4"/><line x1="135" y1="66.5" x2="135" y2="73.5" stroke="#1f2933" stroke-width="1.4"/><line x1="150" y1="64" x2="150" y2="76" stroke="#1f2933" stroke-width="1.4"/><line x1="165" y1="66.5" x2="165" y2="73.5" stroke="#1f2933" stroke-width="1.4"/><line x1="180" y1="66.5" x2="180" y2="73.5" stroke="#1f2933" stroke-width="1.4"/><line x1="195" y1="66.5" x2="195" y2="73.5" stroke="#1f2933" stroke-width="1.4"/><line x1="210" y1="66.5" x2="210" y2="73.5" stroke="#1f2933" stroke-width="1.4"/><line x1="225" y1="66.5" x2="225" y2="73.5" stroke="#1f2933" stroke-width="1.4"/><line x1="240" y1="66.5" x2="240" y2="73.5" stroke="#1f2933" stroke-width="1.4"/><line x1="255" y1="64" x2="255" y2="76" stroke="#1f2933" stroke-width="1.4"/><path d="M 147 61 Q 97.5 24 50 56" fill="none" stroke="#1f5fa8" stroke-width="1.8"/><polygon points="45,62 56.5,56.5 49.5,50" fill="#1f5fa8"/><text x="97.5" y="32" font-size="16" text-anchor="middle" fill="#1f5fa8">7 steg</text><path d="M 153 61 Q 202.5 24 250 56" fill="none" stroke="#1f5fa8" stroke-width="1.8"/><polygon points="255,62 243.5,56.5 250.5,50" fill="#1f5fa8"/><text x="202.5" y="32" font-size="16" text-anchor="middle" fill="#1f5fa8">7 steg</text><text x="45" y="95" font-size="17" text-anchor="middle" fill="#1f2933">−7</text><text x="150" y="95" font-size="17" text-anchor="middle" fill="#1f2933">0</text><text x="255" y="95" font-size="17" text-anchor="middle" fill="#1f2933">7</text></svg>
De två lösningarna ligger lika långt från 0.
:::

Tecknet $\sqrt{49}$ betyder bara det positiva talet, 7. För att få med båda lösningarna
skriver vi $\pm$ framför rottecknet:

$$
x = \pm\sqrt{49} = \pm 7
$$

$\pm$ läses ”plus minus”. $x = \pm 7$ är ett kort sätt att skriva $x = 7$ och $x = -7$. Att
gå från $x^2 = 49$ till $x = \pm\sqrt{49}$ kallas att **dra roten ur** båda led.

Alla ekvationer av den här typen har inte två lösningar. Ekvationen $x^2 = -49$ har ingen
alls, eftersom ett tal som multipliceras med sig självt aldrig blir negativt.

::: formel "Lösningar till $x^2 = a$"
- $a$ är positivt: två lösningar, $x = \pm\sqrt{a}$
- $a$ är 0: en lösning, $x = 0$
- $a$ är negativt: ekvationen saknar lösning
:::

::: formel "Lösa en ekvation med $x^2$"
1. Gör samma sak i båda led tills $x^2$ står ensamt.
2. Dra roten ur båda led. Skriv $\pm$ framför rottecknet.
3. Kontrollera genom att sätta in lösningarna.
:::

::: exempel "Exempel 1 — Dra roten ur båda led (Grund)"
hjälpmedel: utan
**Lös ekvationerna.<br>a)&nbsp;$x^2 = 81$&emsp;&emsp;b)&nbsp;$x^2 - 11 = 25$**

::: handskrift
typ: ma2a-xkvadrat
:::

::: textlosning
**a)** $x^2$ står redan ensamt. Vi drar roten ur båda led:

$$
x = \pm\sqrt{81}
$$

$$
x = \pm 9
$$

Kontroll: $9^2 = 81$ och $(-9)^2 = 81$.

**Svar:** $x = \pm 9$

**b)** Vi adderar 11 i båda led, så att $x^2$ står ensamt:

$$
x^2 - 11 \mathbin{\mathbf{+}} \mathbf{11} = 25 \mathbin{\mathbf{+}} \mathbf{11}
$$

$$
x^2 = 36
$$

Vi drar roten ur båda led:

$$
x = \pm\sqrt{36}
$$

$$
x = \pm 6
$$

Kontroll: både $6^2$ och $(-6)^2$ är 36, och $36 - 11 = 25$.

**Svar:** $x = \pm 6$
:::
:::

::: exempel "Exempel 2 — Få $x^2$ ensamt i två steg (Mellan)"
hjälpmedel: utan
**Lös ekvationerna.<br>a)&nbsp;$3x^2 - 12 = 0$&emsp;&emsp;b)&nbsp;$2x^2 + 11 = 3$**

::: handskrift
typ: ma2a-xkvadratensam
:::

::: textlosning
**a)** Vi adderar 12 i båda led:

$$
3x^2 - 12 \mathbin{\mathbf{+}} \mathbf{12} = 0 \mathbin{\mathbf{+}} \mathbf{12}
$$

$$
3x^2 = 12
$$

Vi dividerar båda led med 3:

$$
\dfrac{3x^2}{\mathbf{3}} = \dfrac{12}{\mathbf{3}}
$$

$$
x^2 = 4
$$

Nu står $x^2$ ensamt. Vi drar roten ur båda led:

$$
x = \pm\sqrt{4}
$$

$$
x = \pm 2
$$

Kontroll: både $2^2$ och $(-2)^2$ är 4, och $3 \cdot 4 - 12 = 0$.

**Svar:** $x = \pm 2$

**b)** Vi subtraherar 11 i båda led:

$$
2x^2 + 11 \mathbin{\mathbf{-}} \mathbf{11} = 3 \mathbin{\mathbf{-}} \mathbf{11}
$$

$$
2x^2 = -8
$$

Vi dividerar båda led med 2:

$$
\dfrac{2x^2}{\mathbf{2}} = \dfrac{-8}{\mathbf{2}}
$$

$$
x^2 = -4
$$

Inget tal ger ett negativt svar när det multipliceras med sig självt.

**Svar:** Ekvationen saknar lösning.
:::
:::

::: tips "Vanligt fel: roten dras för tidigt"
Vänta med roten tills $x^2$ står ensamt. I $3x^2 = 12$ är det bara $x$ som är upphöjt till
2, inte 3. Dividera med 3 först.
:::

## När roten inte blir ett helt tal

De flesta rötter blir inte hela tal. Då använder du räknarens rotknapp och avrundar. Svaret
med rottecken, till exempel $x = \pm\sqrt{30}$, är **exakt**. Det avrundade värdet skrivs med
$\approx$.

::: exempel "Exempel 3 — Avrunda lösningarna (Grund)"
hjälpmedel: räknare
**Lös ekvationen $x^2 + 5 = 35$. Avrunda till två decimaler.**

::: handskrift
typ: ma2a-xkvadratrot
:::

::: textlosning
Vi subtraherar 5 i båda led:

$$
x^2 + 5 \mathbin{\mathbf{-}} \mathbf{5} = 35 \mathbin{\mathbf{-}} \mathbf{5}
$$

$$
x^2 = 30
$$

Vi drar roten ur båda led:

$$
x = \pm\sqrt{30}
$$

Räknaren ger $\sqrt{30} = 5{,}477\ldots$, som avrundas till 5,48:

$$
x \approx \pm 5{,}48
$$

Kontroll: $5{,}48^2 \approx 30{,}03$, nära 30. Skillnaden beror på avrundningen.

**Svar:** $x \approx \pm 5{,}48$
:::
:::

## Välj den lösning som är rimlig

I praktiska problem passar ofta bara en av lösningarna. En längd, en tid eller en fart kan
inte vara $-7$. Räkna ut båda lösningarna, och välj sedan den som är rimlig.

::: exempel "Exempel 4 — Bara en lösning passar (Mellan)"
hjälpmedel: utan
::: variant standard
**En rektangulär hundgård ska vara dubbelt så lång som den är bred. Arean ska vara 50 m². Hur bred blir hundgården?**

::: handskrift
typ: ma2a-kvadratyta
variant: standard
:::

::: textlosning
Kalla bredden $x$. Längden är dubbelt så stor, alltså $2x$. Arean är bredden gånger längden:

$$
x \cdot 2x = 50
$$

$$
2x^2 = 50
$$

Vi dividerar båda led med 2:

$$
\dfrac{2x^2}{\mathbf{2}} = \dfrac{50}{\mathbf{2}}
$$

$$
x^2 = 25
$$

Vi drar roten ur båda led:

$$
x = \pm\sqrt{25}
$$

$$
x = \pm 5
$$

En bredd kan inte vara negativ. Bara $x = 5$ är ett rimligt svar.

Kontroll: bredden är 5 m och längden $2 \cdot 5 = 10$ m. Arean blir $5 \cdot 10 = 50$ m².

**Svar:** 5 m
:::
:::

::: variant barn
**Förskolans gård ska få en rektangulär lekyta som är dubbelt så lång som den är bred. Arean ska vara 72 m². Hur bred blir lekytan?**

::: handskrift
typ: ma2a-kvadratyta
variant: barn
:::

::: textlosning
Kalla bredden $x$. Längden är dubbelt så stor, alltså $2x$. Arean är bredden gånger längden:

$$
x \cdot 2x = 72
$$

$$
2x^2 = 72
$$

Vi dividerar båda led med 2:

$$
\dfrac{2x^2}{\mathbf{2}} = \dfrac{72}{\mathbf{2}}
$$

$$
x^2 = 36
$$

Vi drar roten ur båda led:

$$
x = \pm\sqrt{36}
$$

$$
x = \pm 6
$$

En bredd kan inte vara negativ. Bara $x = 6$ är ett rimligt svar.

Kontroll: bredden är 6 m och längden $2 \cdot 6 = 12$ m. Arean blir $6 \cdot 12 = 72$ m².

**Svar:** 6 m
:::
:::

::: variant bygg
**Du ska bygga en rektangulär altan som är dubbelt så lång som den är bred. Arean ska vara 32 m². Hur bred blir altanen?**

::: handskrift
typ: ma2a-kvadratyta
variant: bygg
:::

::: textlosning
Kalla bredden $x$. Längden är dubbelt så stor, alltså $2x$. Arean är bredden gånger längden:

$$
x \cdot 2x = 32
$$

$$
2x^2 = 32
$$

Vi dividerar båda led med 2:

$$
\dfrac{2x^2}{\mathbf{2}} = \dfrac{32}{\mathbf{2}}
$$

$$
x^2 = 16
$$

Vi drar roten ur båda led:

$$
x = \pm\sqrt{16}
$$

$$
x = \pm 4
$$

En bredd kan inte vara negativ. Bara $x = 4$ är ett rimligt svar.

Kontroll: bredden är 4 m och längden $2 \cdot 4 = 8$ m. Arean blir $4 \cdot 8 = 32$ m².

**Svar:** 4 m
:::
:::

::: variant el
**Effekten i ett motstånd är $P = R \cdot I^2$, där $P$ är effekten i watt, $R$ resistansen i ohm och $I$ strömmen i ampere. Ett motstånd på 5 ohm utvecklar effekten 45 W. Hur stor är strömmen?**

::: handskrift
typ: ma2a-kvadratyta
variant: el
:::

::: textlosning
Vi sätter in $R = 5$ och $P = 45$ i formeln $P = R \cdot I^2$ och skriver ledet med $I$ först:

$$
5 \cdot I^2 = 45
$$

Vi dividerar båda led med 5:

$$
\dfrac{5 \cdot I^2}{\mathbf{5}} = \dfrac{45}{\mathbf{5}}
$$

$$
I^2 = 9
$$

Vi drar roten ur båda led:

$$
I = \pm\sqrt{9}
$$

$$
I = \pm 3
$$

Vi frågar hur stor strömmen är. Då passar bara den positiva lösningen, $I = 3$.

Kontroll: $5 \cdot 3^2 = 5 \cdot 9 = 45$.

**Svar:** 3 A
:::
:::

::: variant fordon
**En rektangulär uppställningsplats för lastbilar ska vara tre gånger så lång som den är bred. Arean ska vara 48 m². Hur bred blir platsen?**

::: handskrift
typ: ma2a-kvadratyta
variant: fordon
:::

::: textlosning
Kalla bredden $x$. Längden är tre gånger så stor, alltså $3x$. Arean är bredden gånger längden:

$$
x \cdot 3x = 48
$$

$$
3x^2 = 48
$$

Vi dividerar båda led med 3:

$$
\dfrac{3x^2}{\mathbf{3}} = \dfrac{48}{\mathbf{3}}
$$

$$
x^2 = 16
$$

Vi drar roten ur båda led:

$$
x = \pm\sqrt{16}
$$

$$
x = \pm 4
$$

En bredd kan inte vara negativ. Bara $x = 4$ är ett rimligt svar.

Kontroll: bredden är 4 m och längden $3 \cdot 4 = 12$ m. Arean blir $4 \cdot 12 = 48$ m².

**Svar:** 4 m
:::
:::

::: variant frisor
**Salongen ska ha en rektangulär spegel som är dubbelt så hög som den är bred. Arean ska vara 5 000 cm². Hur bred blir spegeln?**

::: handskrift
typ: ma2a-kvadratyta
variant: frisor
:::

::: textlosning
Kalla bredden $x$. Höjden är dubbelt så stor, alltså $2x$. Arean är bredden gånger höjden:

$$
x \cdot 2x = 5\,000
$$

$$
2x^2 = 5\,000
$$

Vi dividerar båda led med 2:

$$
\dfrac{2x^2}{\mathbf{2}} = \dfrac{5\,000}{\mathbf{2}}
$$

$$
x^2 = 2\,500
$$

Vi drar roten ur båda led:

$$
x = \pm\sqrt{2\,500}
$$

$$
x = \pm 50
$$

En bredd kan inte vara negativ. Bara $x = 50$ är ett rimligt svar.

Kontroll: bredden är 50 cm och höjden $2 \cdot 50 = 100$ cm. Arean blir $50 \cdot 100 = 5\,000$ cm².

**Svar:** 50 cm
:::
:::

::: variant handel
**En rektangulär butikslokal ska vara dubbelt så lång som den är bred. Arean ska vara 128 m². Hur bred blir lokalen?**

::: handskrift
typ: ma2a-kvadratyta
variant: handel
:::

::: textlosning
Kalla bredden $x$. Längden är dubbelt så stor, alltså $2x$. Arean är bredden gånger längden:

$$
x \cdot 2x = 128
$$

$$
2x^2 = 128
$$

Vi dividerar båda led med 2:

$$
\dfrac{2x^2}{\mathbf{2}} = \dfrac{128}{\mathbf{2}}
$$

$$
x^2 = 64
$$

Vi drar roten ur båda led:

$$
x = \pm\sqrt{64}
$$

$$
x = \pm 8
$$

En bredd kan inte vara negativ. Bara $x = 8$ är ett rimligt svar.

Kontroll: bredden är 8 m och längden $2 \cdot 8 = 16$ m. Arean blir $8 \cdot 16 = 128$ m².

**Svar:** 8 m
:::
:::

::: variant hotell
**Hotellet ska bygga en rektangulär konferenssal som är dubbelt så lång som den är bred. Arean ska vara 98 m². Hur bred blir salen?**

::: handskrift
typ: ma2a-kvadratyta
variant: hotell
:::

::: textlosning
Kalla bredden $x$. Längden är dubbelt så stor, alltså $2x$. Arean är bredden gånger längden:

$$
x \cdot 2x = 98
$$

$$
2x^2 = 98
$$

Vi dividerar båda led med 2:

$$
\dfrac{2x^2}{\mathbf{2}} = \dfrac{98}{\mathbf{2}}
$$

$$
x^2 = 49
$$

Vi drar roten ur båda led:

$$
x = \pm\sqrt{49}
$$

$$
x = \pm 7
$$

En bredd kan inte vara negativ. Bara $x = 7$ är ett rimligt svar.

Kontroll: bredden är 7 m och längden $2 \cdot 7 = 14$ m. Arean blir $7 \cdot 14 = 98$ m².

**Svar:** 7 m
:::
:::

::: variant industri
**Du ska klippa till en rektangulär plåt som är tre gånger så lång som den är bred. Arean ska vara 300 cm². Hur bred blir plåten?**

::: handskrift
typ: ma2a-kvadratyta
variant: industri
:::

::: textlosning
Kalla bredden $x$. Längden är tre gånger så stor, alltså $3x$. Arean är bredden gånger längden:

$$
x \cdot 3x = 300
$$

$$
3x^2 = 300
$$

Vi dividerar båda led med 3:

$$
\dfrac{3x^2}{\mathbf{3}} = \dfrac{300}{\mathbf{3}}
$$

$$
x^2 = 100
$$

Vi drar roten ur båda led:

$$
x = \pm\sqrt{100}
$$

$$
x = \pm 10
$$

En bredd kan inte vara negativ. Bara $x = 10$ är ett rimligt svar.

Kontroll: bredden är 10 cm och längden $3 \cdot 10 = 30$ cm. Arean blir $10 \cdot 30 = 300$ cm².

**Svar:** 10 cm
:::
:::

::: variant natur
**En rektangulär åker ska vara tre gånger så lång som den är bred. Arean ska vara 30 000 m², alltså 3 hektar. Hur bred blir åkern?**

::: handskrift
typ: ma2a-kvadratyta
variant: natur
:::

::: textlosning
Kalla bredden $x$. Längden är tre gånger så stor, alltså $3x$. Arean är bredden gånger längden:

$$
x \cdot 3x = 30\,000
$$

$$
3x^2 = 30\,000
$$

Vi dividerar båda led med 3:

$$
\dfrac{3x^2}{\mathbf{3}} = \dfrac{30\,000}{\mathbf{3}}
$$

$$
x^2 = 10\,000
$$

Vi drar roten ur båda led:

$$
x = \pm\sqrt{10\,000}
$$

$$
x = \pm 100
$$

En bredd kan inte vara negativ. Bara $x = 100$ är ett rimligt svar.

Kontroll: bredden är 100 m och längden $3 \cdot 100 = 300$ m. Arean blir $100 \cdot 300 = 30\,000$ m².

**Svar:** 100 m
:::
:::

::: variant restaurang
**En rektangulär uteservering längs en fasad ska vara fyra gånger så lång som den är bred. Arean ska vara 64 m². Hur bred blir uteserveringen?**

::: handskrift
typ: ma2a-kvadratyta
variant: restaurang
:::

::: textlosning
Kalla bredden $x$. Längden är fyra gånger så stor, alltså $4x$. Arean är bredden gånger längden:

$$
x \cdot 4x = 64
$$

$$
4x^2 = 64
$$

Vi dividerar båda led med 4:

$$
\dfrac{4x^2}{\mathbf{4}} = \dfrac{64}{\mathbf{4}}
$$

$$
x^2 = 16
$$

Vi drar roten ur båda led:

$$
x = \pm\sqrt{16}
$$

$$
x = \pm 4
$$

En bredd kan inte vara negativ. Bara $x = 4$ är ett rimligt svar.

Kontroll: bredden är 4 m och längden $4 \cdot 4 = 16$ m. Arean blir $4 \cdot 16 = 64$ m².

**Svar:** 4 m
:::
:::

::: variant vvs
**Ett rektangulärt teknikrum ska vara dubbelt så långt som det är brett. Arean ska vara 18 m². Hur brett blir rummet?**

::: handskrift
typ: ma2a-kvadratyta
variant: vvs
:::

::: textlosning
Kalla bredden $x$. Längden är dubbelt så stor, alltså $2x$. Arean är bredden gånger längden:

$$
x \cdot 2x = 18
$$

$$
2x^2 = 18
$$

Vi dividerar båda led med 2:

$$
\dfrac{2x^2}{\mathbf{2}} = \dfrac{18}{\mathbf{2}}
$$

$$
x^2 = 9
$$

Vi drar roten ur båda led:

$$
x = \pm\sqrt{9}
$$

$$
x = \pm 3
$$

En bredd kan inte vara negativ. Bara $x = 3$ är ett rimligt svar.

Kontroll: bredden är 3 m och längden $2 \cdot 3 = 6$ m. Arean blir $3 \cdot 6 = 18$ m².

**Svar:** 3 m
:::
:::

::: variant vard
**Ett rektangulärt väntrum på vårdcentralen ska vara tre gånger så långt som det är brett. Arean ska vara 27 m². Hur brett blir rummet?**

::: handskrift
typ: ma2a-kvadratyta
variant: vard
:::

::: textlosning
Kalla bredden $x$. Längden är tre gånger så stor, alltså $3x$. Arean är bredden gånger längden:

$$
x \cdot 3x = 27
$$

$$
3x^2 = 27
$$

Vi dividerar båda led med 3:

$$
\dfrac{3x^2}{\mathbf{3}} = \dfrac{27}{\mathbf{3}}
$$

$$
x^2 = 9
$$

Vi drar roten ur båda led:

$$
x = \pm\sqrt{9}
$$

$$
x = \pm 3
$$

En bredd kan inte vara negativ. Bara $x = 3$ är ett rimligt svar.

Kontroll: bredden är 3 m och längden $3 \cdot 3 = 9$ m. Arean blir $3 \cdot 9 = 27$ m².

**Svar:** 3 m
:::
:::
:::

## En parentes i kvadrat

Ibland är det en hel parentes som är upphöjd till 2. Då drar du roten ur på samma sätt. Det
ger två enklare ekvationer, en med plus och en med minus. De två lösningarna kallas ofta
$x_1$ och $x_2$.

::: exempel "Exempel 5 — Roten ur en parentes i kvadrat (Avancerad)"
hjälpmedel: utan
**Lös ekvationen $(x - 3)^2 = 25$.**

::: handskrift
typ: ma2a-xparentes
:::

::: textlosning
Parentesen är upphöjd till 2 och står ensam. Vi drar roten ur båda led:

$$
x - 3 = \pm\sqrt{25}
$$

$$
x - 3 = \pm 5
$$

Det är två ekvationer. I båda adderar vi 3 i båda led. Den första:

$$
x - 3 = 5
$$

$$
x - 3 \mathbin{\mathbf{+}} \mathbf{3} = 5 \mathbin{\mathbf{+}} \mathbf{3}
$$

$$
x_1 = 8
$$

Den andra:

$$
x - 3 = -5
$$

$$
x - 3 \mathbin{\mathbf{+}} \mathbf{3} = -5 \mathbin{\mathbf{+}} \mathbf{3}
$$

$$
x_2 = -2
$$

Kontroll: $(8 - 3)^2 = 5^2 = 25$ och $(-2 - 3)^2 = (-5)^2 = 25$.

**Svar:** $x_1 = 8$ och $x_2 = -2$
:::
:::

::: sammanfattning "Sammanfattning"
::: sampunkt "Två lösningar"
- $x^2 = 49$ ger $x = \pm\sqrt{49} = \pm 7$.
- $\pm 7$ betyder både 7 och $-7$.
- Tecknet $\sqrt{49}$ betyder bara det positiva talet, 7.
:::

::: sampunkt "Antal lösningar till $x^2 = a$"
- $a$ är positivt: två lösningar.
- $a$ är 0: en lösning, $x = 0$.
- $a$ är negativt: ekvationen saknar lösning.
:::

::: sampunkt "Metoden"
- Få $x^2$ ensamt med steg i båda led.
- Dra sedan roten ur båda led. Glöm inte $\pm$.
- $3x^2 - 12 = 0$ ger $x^2 = 4$ och $x = \pm 2$.
- $(x - 3)^2 = 25$ ger $x - 3 = \pm 5$.
:::

::: sampunkt "Svaret"
- $x = \pm\sqrt{30}$ är exakt, $x \approx \pm 5{,}48$ är avrundat.
- Längder och tider är inte negativa. Välj den lösning som är rimlig.
- Kontrollera genom att sätta in lösningarna.
:::
:::
