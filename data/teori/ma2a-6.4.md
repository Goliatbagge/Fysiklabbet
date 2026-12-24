---
id: ma2a-6.4
title: Matematikens historia
course: Matematik nivå 2a
chapter: Geometri och matematikens historia
chapterNumber: 6
section: '6.4'
---

# Matematikens historia

Mycket av det du har räknat med i kursen är flera tusen år gammalt. Problem som vi i dag löser med
andragradsekvationer löstes för nästan 4 000 år sedan, men utan $x$ och utan likhetstecken.
Matematiken har vuxit fram på många platser i världen. Ofta behövde någon mäta mark, bygga, handla
eller följa stjärnorna.

## En tidslinje

::: figur
<svg viewBox="-86 -14 220 412" width="286" height="536" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="En tidslinje i skala, uppifrån och ned. Babylonierna 1800 före Kristus, Pythagoras 500 före Kristus, Euklides 300 före Kristus, Brahmagupta 628, al-Khwarizmi 820, Fibonacci 1202, Descartes 1637 och sist i dag. Avståndet från babylonierna till Pythagoras är det längsta."><line x1="0" y1="0" x2="0" y2="382.5" stroke="#1f2530" stroke-width="2.4"/><circle cx="0" cy="0.0" r="4.6" fill="#2563a8"/><text x="-11" y="5" font-size="15" text-anchor="end" fill="#1f2530">1800 f.Kr.</text><text x="12" y="5" font-size="15" text-anchor="start" fill="#1f2530" font-weight="600">Babylonierna</text><circle cx="0" cy="130.0" r="4.6" fill="#2563a8"/><text x="-11" y="135" font-size="15" text-anchor="end" fill="#1f2530">500 f.Kr.</text><text x="12" y="135" font-size="15" text-anchor="start" fill="#1f2530" font-weight="600">Pythagoras</text><circle cx="0" cy="150.0" r="4.6" fill="#2563a8"/><text x="-11" y="155" font-size="15" text-anchor="end" fill="#1f2530">300 f.Kr.</text><text x="12" y="155" font-size="15" text-anchor="start" fill="#1f2530" font-weight="600">Euklides</text><circle cx="0" cy="242.8" r="4.6" fill="#2563a8"/><text x="-11" y="247.8" font-size="15" text-anchor="end" fill="#1f2530">628</text><text x="12" y="247.8" font-size="15" text-anchor="start" fill="#1f2530" font-weight="600">Brahmagupta</text><circle cx="0" cy="262.0" r="4.6" fill="#2563a8"/><text x="-11" y="267" font-size="15" text-anchor="end" fill="#1f2530">820</text><text x="12" y="267" font-size="15" text-anchor="start" fill="#1f2530" font-weight="600">al-Khwarizmi</text><circle cx="0" cy="300.2" r="4.6" fill="#2563a8"/><text x="-11" y="305.2" font-size="15" text-anchor="end" fill="#1f2530">1202</text><text x="12" y="305.2" font-size="15" text-anchor="start" fill="#1f2530" font-weight="600">Fibonacci</text><circle cx="0" cy="343.7" r="4.6" fill="#2563a8"/><text x="-11" y="348.7" font-size="15" text-anchor="end" fill="#1f2530">1637</text><text x="12" y="348.7" font-size="15" text-anchor="start" fill="#1f2530" font-weight="600">Descartes</text><circle cx="0" cy="382.5" r="4.6" fill="#2563a8"/><text x="-11" y="387.5" font-size="15" text-anchor="end" fill="#1f2530">i dag</text></svg>
:::

Avstånden i figuren är i skala. Det är nästan lika långt från babylonierna till Pythagoras som från år 600
till i dag. Årtalen för de äldsta händelserna är ungefärliga.

- **Cirka 1800 f.Kr., Babylonien (i dagens Irak):** Andragradsproblem löses på lertavlor. Sambandet i Pythagoras sats är känt.
- **Cirka 500 f.Kr., södra Italien:** Den grekiske tänkaren Pythagoras och hans elever studerar tal och geometri.
- **Cirka 300 f.Kr., Alexandria i Egypten:** Euklides samlar geometrin i boken *Elementa* och bevisar sats efter sats.
- **628, Indien:** Brahmagupta skriver regler för noll och negativa tal.
- **Cirka 820, Bagdad:** al-Khwarizmi skriver en bok om att lösa ekvationer.
- **1202, Italien:** Fibonacci skriver en bok som hjälper till att sprida siffrorna 0 till 9 i Europa.
- **1557, England:** Robert Recorde använder likhetstecknet i en tryckt bok.
- **1614, Skottland:** John Napier ger ut en bok om logaritmer. De gör det lättare att räkna med stora tal.
- **1637, Nederländerna:** Fransmannen René Descartes ger ut en bok där geometri och algebra kopplas ihop.
- **1889, Stockholm:** Sofia Kovalevskaja blir professor i matematik. Hon är Sveriges första kvinnliga professor.

## Babylonierna: recept på lertavlor

Babylonierna tryckte in tecken i våt lera. När leran torkade blev tavlan hård, och därför finns många
tavlor kvar. En del är uppgifter med lösningar. Lösningen är skriven som ett recept i ord.

::: exempel "Exempel 1 — Ett problem från en lertavla (Mellan)"
hjälpmedel: utan
**Ett babyloniskt problem lyder ungefär så här: ”Jag har lagt ihop arean av en kvadrat och kvadratens sida. Summan är 0,75.” Hur lång är sidan?**

::: handskrift
typ: ma2a-lertavla
:::

::: textlosning
Vi kallar sidan $x$. Då är arean $x^2$:

$$
x^2 + x = 0{,}75
$$

Vi subtraherar 0,75 i båda led:

$$
x^2 + x \mathbin{\mathbf{-}} \mathbf{0{,}75} = 0{,}75 \mathbin{\mathbf{-}} \mathbf{0{,}75}
$$

$$
x^2 + x - 0{,}75 = 0
$$

Nu är $p = 1$ och $q = -0{,}75$. Vi sätter in dem i *pq*-formeln:

$$
x = -\dfrac{1}{2} \pm \sqrt{\left(\frac{1}{2}\right)^2 - (-0{,}75)}
$$

Hälften av 1 är 0,5, och $0{,}5^2 = 0{,}25$:

$$
x = -0{,}5 \pm \sqrt{0{,}25 + 0{,}75}
$$

$$
x = -0{,}5 \pm \sqrt{1}
$$

$$
x = -0{,}5 \pm 1
$$

$$
x_1 = -0{,}5 + 1 = 0{,}5
$$

$$
x_2 = -0{,}5 - 1 = -1{,}5
$$

En sida kan inte vara negativ, så bara $x = 0{,}5$ passar.

Kontroll: $0{,}5^2 + 0{,}5 = 0{,}25 + 0{,}5 = 0{,}75$.

**Svar:** 0,5
:::
:::

På tavlan står ungefär samma steg, men i ord:

1. Ta hälften av 1. Det är 0,5.
2. Multiplicera 0,5 med sig självt. Det är 0,25.
3. Lägg till 0,75. Det är 1.
4. Dra roten ur. Det är 1.
5. Dra bort 0,5. Sidan är 0,5.

Det är samma steg som i *pq*-formeln. Men receptet ger bara den positiva lösningen.

## Grekerna: varför är det sant?

Babylonierna kände till sambandet mellan sidorna i en rätvinklig triangel mer än tusen år före Pythagoras.
Det finns inga texter kvar av Pythagoras själv, så ingen vet säkert om han bevisade satsen.

Det nya hos grekerna var **beviset**. Det räcker inte att en regel stämmer i alla exempel som man har
prövat. Den ska följa logiskt av något som redan är känt. Så arbetar matematiker än i dag.

::: formel "Ett kort bevis"
Vi ska visa att summan av två udda tal alltid är jämn.

Ett udda tal är ett jämnt tal plus 1. Vi kan skriva två udda tal som $2m + 1$ och $2n + 1$, där $m$ och $n$ är heltal.
Summan är

$$
2m + 1 + 2n + 1 = 2m + 2n + 2
$$

Vi bryter ut 2:

$$
2m + 2n + 2 = 2(m + n + 1)
$$

Summan är 2 gånger ett heltal. Därför är den jämn, vilka udda tal vi än börjar med.
:::

## al-Khwarizmi: algebran får sitt namn

I Bagdad skrev Muhammad ibn Musa al-Khwarizmi en bok med allmänna metoder för att lösa ekvationer. Ordet
*al-jabr* i bokens titel har blivit **algebra**. Hans eget namn har blivit **algoritm**, alltså en metod
som följs steg för steg.

Han förklarade metoderna med figurer av kvadrater och rektanglar. Där är $x$ en sida, och därför räknade han
bara med positiva lösningar.

::: exempel "Exempel 2 — al-Khwarizmis kvadrat (Mellan)"
hjälpmedel: utan
**al-Khwarizmi löste ekvationen $x^2 + 10x = 39$ med hjälp av en figur. Den blå kvadraten har arean $x^2$, och de två rektanglarna har arean $5x$ var. De tre delarna är tillsammans 39.<br>a) Hur stor area har hörnet som saknas?<br>b) Lös ekvationen genom att lägga till hörnet.<br>c) Vilken lösning räknade al-Khwarizmi inte med?**

::: figur
<svg viewBox="-22 -24 226 228" width="294" height="296" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="En kvadrat med sidan x har fått en rektangel med bredden 5 på två av sidorna. I hörnet saknas en kvadrat med sidan 5 för att figuren ska bli en stor kvadrat med sidan x plus 5."><rect x="0" y="0" width="75" height="75" fill="#c9dcf2" stroke="#2b3a4a" stroke-width="1.8"/><rect x="75" y="0" width="125" height="75" fill="#f3e2cc" stroke="#2b3a4a" stroke-width="1.8"/><rect x="0" y="75" width="75" height="125" fill="#f3e2cc" stroke="#2b3a4a" stroke-width="1.8"/><rect x="75" y="75" width="125" height="125" fill="none" stroke="#c8324a" stroke-width="1.8" stroke-dasharray="7 5"/><text x="37.5" y="-8" font-size="15" text-anchor="middle" fill="#1f2530" font-style="italic">x</text><text x="137.5" y="-8" font-size="15" text-anchor="middle" fill="#1f2530">5</text><text x="-9" y="42.5" font-size="15" text-anchor="end" fill="#1f2530" font-style="italic">x</text><text x="-9" y="142.5" font-size="15" text-anchor="end" fill="#1f2530">5</text><text x="37.5" y="43" font-size="15" text-anchor="middle" fill="#1f2530"><tspan font-style="italic">x</tspan>²</text><text x="137.5" y="43" font-size="15" text-anchor="middle" fill="#1f2530">5<tspan font-style="italic">x</tspan></text><text x="37.5" y="143" font-size="15" text-anchor="middle" fill="#1f2530">5<tspan font-style="italic">x</tspan></text><text x="137.5" y="143" font-size="15" text-anchor="middle" fill="#c8324a" font-weight="600">?</text></svg>
:::

::: handskrift
typ: ma2a-khwarizmi
:::

::: textlosning
**a)** Hörnet är en kvadrat med sidan 5:

$$
5 \cdot 5 = 25
$$

**Svar:** 25

**b)** Vi lägger till hörnet. Då adderar vi 25 i båda led:

$$
x^2 + 10x \mathbin{\mathbf{+}} \mathbf{25} = 39 \mathbin{\mathbf{+}} \mathbf{25}
$$

$$
x^2 + 10x + 25 = 64
$$

Nu är figuren en hel kvadrat med sidan $x + 5$. Det stämmer med första kvadreringsregeln:

$$
(x + 5)^2 = 64
$$

Vi drar roten ur båda led:

$$
x + 5 = \pm\sqrt{64}
$$

$$
x + 5 = \pm 8
$$

Vi subtraherar 5 i båda led:

$$
x + 5 \mathbin{\mathbf{-}} \mathbf{5} = \pm 8 \mathbin{\mathbf{-}} \mathbf{5}
$$

$$
x = -5 \pm 8
$$

$$
x_1 = -5 + 8 = 3
$$

$$
x_2 = -5 - 8 = -13
$$

Kontroll: $3^2 + 10 \cdot 3 = 9 + 30 = 39$ och $(-13)^2 + 10 \cdot (-13) = 169 - 130 = 39$.

**Svar:** $x_1 = 3$ och $x_2 = -13$

**c)** I figuren är $x$ en sida, och en sida kan inte vara negativ.

**Svar:** $x = -13$
:::
:::

## Descartes: geometri blir algebra

På 1500-talet började matematiker använda bokstäver för tal på ett genomtänkt sätt. René Descartes valde
$x$, $y$ och $z$ för det obekanta, precis som vi gör. Han visade också att en kurva kan beskrivas med en
ekvation. Ungefär samtidigt kom Pierre de Fermat på samma idé.

::: figur
<svg viewBox="-34 -212 192 246" width="250" height="320" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="Ett koordinatsystem med den räta linjen y = 2x + 1. Punkterna (0, 1), (1, 3) och (2, 5) är markerade på linjen."><line x1="26" y1="-3.5" x2="26" y2="3.5" stroke="#1f2530" stroke-width="1.2"/><text x="26" y="18" font-size="13" text-anchor="middle" fill="#1f2530">1</text><line x1="52" y1="-3.5" x2="52" y2="3.5" stroke="#1f2530" stroke-width="1.2"/><text x="52" y="18" font-size="13" text-anchor="middle" fill="#1f2530">2</text><line x1="78" y1="-3.5" x2="78" y2="3.5" stroke="#1f2530" stroke-width="1.2"/><text x="78" y="18" font-size="13" text-anchor="middle" fill="#1f2530">3</text><line x1="104" y1="-3.5" x2="104" y2="3.5" stroke="#1f2530" stroke-width="1.2"/><text x="104" y="18" font-size="13" text-anchor="middle" fill="#1f2530">4</text><line x1="-3.5" y1="-26" x2="3.5" y2="-26" stroke="#1f2530" stroke-width="1.2"/><text x="-9" y="-27" font-size="13" text-anchor="end" fill="#1f2530">1</text><line x1="-3.5" y1="-52" x2="3.5" y2="-52" stroke="#1f2530" stroke-width="1.2"/><text x="-9" y="-47.5" font-size="13" text-anchor="end" fill="#1f2530">2</text><line x1="-3.5" y1="-78" x2="3.5" y2="-78" stroke="#1f2530" stroke-width="1.2"/><text x="-9" y="-73.5" font-size="13" text-anchor="end" fill="#1f2530">3</text><line x1="-3.5" y1="-104" x2="3.5" y2="-104" stroke="#1f2530" stroke-width="1.2"/><text x="-9" y="-99.5" font-size="13" text-anchor="end" fill="#1f2530">4</text><line x1="-3.5" y1="-130" x2="3.5" y2="-130" stroke="#1f2530" stroke-width="1.2"/><text x="-9" y="-125.5" font-size="13" text-anchor="end" fill="#1f2530">5</text><line x1="-3.5" y1="-156" x2="3.5" y2="-156" stroke="#1f2530" stroke-width="1.2"/><text x="-9" y="-151.5" font-size="13" text-anchor="end" fill="#1f2530">6</text><line x1="-3.5" y1="-182" x2="3.5" y2="-182" stroke="#1f2530" stroke-width="1.2"/><line x1="-28" y1="0" x2="122" y2="0" stroke="#1f2530" stroke-width="1.5"/><polygon points="130,0 120,-4.5 120,4.5" fill="#1f2530"/><line x1="0" y1="28" x2="0" y2="-196" stroke="#1f2530" stroke-width="1.5"/><polygon points="0,-206 -4.5,-196 4.5,-196" fill="#1f2530"/><line x1="-20.8" y1="15.6" x2="78" y2="-182" stroke="#2563a8" stroke-width="2.4"/><circle cx="0" cy="-26" r="4" fill="#2563a8"/><circle cx="26" cy="-78" r="4" fill="#2563a8"/><circle cx="52" cy="-130" r="4" fill="#2563a8"/><text x="12" y="-29" font-size="14" text-anchor="start" fill="#1f2530">(0, 1)</text><text x="36" y="-74" font-size="14" text-anchor="start" fill="#1f2530">(1, 3)</text><text x="62" y="-126" font-size="14" text-anchor="start" fill="#1f2530">(2, 5)</text><text x="84" y="-168" font-size="15" text-anchor="start" fill="#2563a8"><tspan font-style="italic">y</tspan> = 2<tspan font-style="italic">x</tspan> + 1</text><text x="128" y="18" font-size="15" text-anchor="middle" fill="#1f2530" font-style="italic">x</text><text x="-11" y="-196" font-size="15" text-anchor="middle" fill="#1f2530" font-style="italic">y</text></svg>
:::

Tack vare dem kan vi gå mellan bild och ekvation. Alla punkter på linjen passar i ekvationen
$y = 2x + 1$. Därför kan vi lösa ett ekvationssystem genom att läsa av var två linjer skär varandra.

Koordinatsystemet kallas ibland **kartesiskt** efter Descartes. Men axlarna så som vi ritar dem i dag finns inte
i hans bok. De kom senare.

## Tillbaka till lertavlan: basen 60

Vi räknar med basen 10. Babylonierna räknade med basen **60**. Det finns kvar när vi mäter tid: en timme har
60 minuter, och en minut har 60 sekunder. Tiden 1 timme och 24 minuter är

$$
1 + \dfrac{24}{60} = 1{,}4\ \text{timmar}
$$

På samma sätt kunde babylonierna skriva tal med bråkdelar. Först står antalet hela, sedan sextiondelar,
sedan delar av $60^2 = 3\,600$ och så vidare.

::: exempel "Exempel 3 — Diagonalen på lertavlan (Avancerad)"
hjälpmedel: räknare
**Figuren visar en nästan 4 000 år gammal lertavla, med våra siffror. Kvadratens sida är 30. Längs diagonalen står talen 1, 24, 51 och 10. De betyder $1 + \dfrac{24}{60}$ $\mathord{}+ \dfrac{51}{60^2}$ $\mathord{}+ \dfrac{10}{60^3}$.<br>a) Skriv talet i decimalform. Avrunda till sex decimaler.<br>b) Multiplicera talet med kvadratens sida. Avrunda till två decimaler.<br>c) Jämför med diagonalens längd enligt Pythagoras sats.<br>d) Lertavlans tal är ett närmevärde till ett tal med rottecken. Vilket tal?**

::: figur
<svg viewBox="-112 -112 224 224" width="291" height="291" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="En rund lertavla med en kvadrat och kvadratens båda diagonaler. Vid en av sidorna står 30. Längs den vågräta diagonalen står talen 1, 24, 51 och 10."><path d="M -104 -8 C -106 -62 -66 -106 -6 -106 C 58 -107 106 -66 106 -4 C 107 60 64 106 2 106 C -62 107 -103 56 -104 -8 Z" fill="#d9bd92" stroke="#8a6a3f" stroke-width="2"/><path d="M -92 30 C -78 74 -42 95 4 95 C 50 95 84 66 94 26" fill="none" stroke="rgba(110,78,38,0.28)" stroke-width="5" stroke-linecap="round"/><polygon points="-88,0 0,-88 88,0 0,88" fill="#e9d6b4" stroke="#2b3a4a" stroke-width="2"/><line x1="0" y1="-88" x2="0" y2="88" stroke="#2b3a4a" stroke-width="1.5"/><line x1="-88" y1="0" x2="88" y2="0" stroke="#c8324a" stroke-width="2.2"/><text x="-52" y="-50" font-size="15" text-anchor="middle" fill="#1f2530" font-weight="600">30</text><text x="-44" y="-7" font-size="15" text-anchor="middle" fill="#c8324a" font-weight="600">1&#160;&#160;24</text><text x="38" y="-7" font-size="15" text-anchor="middle" fill="#c8324a" font-weight="600">51&#160;&#160;10</text></svg>
:::

::: handskrift
typ: ma2a-diagonal
:::

::: textlosning
**a)** Nämnarna är $60^2 = 3\,600$ och $60^3 = 216\,000$. Vi slår in summan på räknaren:

$$
1 + \dfrac{24}{60} + \dfrac{51}{3\,600} + \dfrac{10}{216\,000} \approx 1{,}414213
$$

**Svar:** 1,414213

**b)** Vi multiplicerar med sidan:

$$
30 \cdot 1{,}414213 \approx 42{,}43
$$

**Svar:** 42,43

**c)** Diagonalen $d$ är hypotenusa, och båda kateterna är 30:

$$
d^2 = 30^2 + 30^2
$$

$$
d^2 = 1\,800
$$

Vi drar roten ur båda led:

$$
d = \pm\sqrt{1\,800}
$$

$$
d \approx \pm 42{,}43
$$

En längd kan inte vara negativ, så diagonalen är ungefär 42,43.

**Svar:** Diagonalen är också ungefär 42,43

**d)** Lertavlans tal är diagonalen dividerad med sidan. I en kvadrat med sidan 1 är det samma sak som diagonalen:

$$
d^2 = 1^2 + 1^2 = 2
$$

Den positiva lösningen är $d = \sqrt{2} \approx 1{,}414214$.

**Svar:** $\sqrt{2}$
:::
:::

De sex decimalerna skiljer sig bara i den sista. Så noga kunde man räkna redan för nästan 4 000 år sedan.

::: sammanfattning "Sammanfattning"
::: sampunkt "Babylonierna"
- Cirka 1800 f.Kr., på lertavlor.
- Löste andragradsproblem med recept i ord.
- Basen 60: $1$ h $24$ min $= 1 + \dfrac{24}{60}$ h.
:::

::: sampunkt "Grekerna"
- Pythagoras och Euklides.
- Det nya var **beviset**: att visa varför något alltid gäller.
:::

::: sampunkt "al-Khwarizmi"
- Bagdad, cirka 820.
- Orden algebra och algoritm.
- Lägg till hörnet: $x^2 + 10x + 25 = (x + 5)^2$.
:::

::: sampunkt "Descartes"
- 1637: en kurva kan beskrivas med en ekvation.
- Använde $x$, $y$ och $z$ för det obekanta.
:::
:::
