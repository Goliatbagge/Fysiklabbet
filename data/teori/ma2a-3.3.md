---
id: ma2a-3.3
title: Största och minsta värde i tillämpningar
course: Matematik nivå 2a
chapter: Andragradsfunktioner
chapterNumber: 3
section: '3.3'
---

# Största och minsta värde i tillämpningar

Många frågor i arbetslivet handlar om att göra något så stort eller så
litet som möjligt: den största arean för ett visst staket, det pris som
ger störst intäkt eller den högsta punkten på en båge. Kan storheten
beskrivas med en andragradsfunktion finns svaret i parabelns
extrempunkt.

::: formel "Så hittar du det största eller minsta värdet"
1. Teckna en funktion för det som ska bli störst eller minst.
2. Bestäm funktionens nollställen. Skrivs funktionen som en produkt ger
   nollproduktmetoden dem direkt.
3. Symmetrilinjen ligger mitt emellan nollställena.
4. Sätt in symmetrilinjens $x$ i funktionen. Det ger det största eller
   minsta värdet.
5. Svara på frågan med rätt enhet.
:::

Nollställena behöver inte vara rimliga i verkligheten, till exempel ett
negativt pris. De används bara för att hitta symmetrilinjen.

## En parabel ur bredd och höjd

En båge, en portal eller en vattenstråle har ofta formen av en parabel.
Lägger man origo vid bågens ena fot och $x$-axeln längs marken skär
parabeln $x$-axeln i $x = 0$ och $x = b$, där $b$ är bredden. Då kan den
skrivas

$$
y = k \cdot x(x - b)
$$

eftersom produkten är noll precis när $x = 0$ eller $x = b$. Talet $k$
bestäms ur höjden: mitt på bågen, där $x = \dfrac{b}{2}$, ska $y$ vara
lika med höjden.

::: exempel "Exempel 1 — Största arean mot en vägg"
hjälpmedel: utan
::: variant standard
**Ett kaninhägn ska byggas mot en husvägg. Väggen bildar den ena sidan, och de tre andra sidorna görs av 24 m nät. Låt $x$ m vara längden på de två sidor som går ut från väggen.<br>a) Teckna en funktion $A(x)$ för områdets area.<br>b) Bestäm den största möjliga arean.**

::: handskrift
typ: ma2a-maxhage
variant: standard
:::

::: textlosning
a) De två sidorna som går ut från väggen är $x$ m var. Den tredje sidan, mittemot väggen, får resten: $24 - 2x$ m. Arean är längd gånger bredd:

$$ A(x) = x(24 - 2x) $$

**Svar:** $A(x) = x(24 - 2x)$

b) Arean är noll när någon av faktorerna är noll:

$$ x = 0 \quad \text{eller} \quad 24 - 2x = 0 $$

Vi adderar $2x$ i båda led:

$$ 24 = 2x $$

Vi dividerar båda led med 2:

$$ 12 = x $$

Symmetrilinjen ligger mitt emellan nollställena:

$$ x_s = \dfrac{0 + 12}{2} = 6 $$

Multipliceras parentesen in blir $x^2$-termen $-2x^2$. Talet framför är negativt, så parabeln har en maximipunkt på symmetrilinjen:

$$ A(6) = 6(24 - 2 \cdot 6) = 6 \cdot 12 = 72 $$

**Svar:** Den största arean är $72\ \mathrm{m^2}$, när sidorna är 6 m och 12 m.
:::
:::

::: variant barn
**En lekyta ska hägnas in mot förskolans vägg. Väggen bildar den ena sidan, och de tre andra sidorna görs av 32 m staket. Låt $x$ m vara längden på de två sidor som går ut från väggen.<br>a) Teckna en funktion $A(x)$ för områdets area.<br>b) Bestäm den största möjliga arean.**

::: handskrift
typ: ma2a-maxhage
variant: barn
:::

::: textlosning
a) De två sidorna som går ut från väggen är $x$ m var. Den tredje sidan, mittemot väggen, får resten: $32 - 2x$ m. Arean är längd gånger bredd:

$$ A(x) = x(32 - 2x) $$

**Svar:** $A(x) = x(32 - 2x)$

b) Arean är noll när någon av faktorerna är noll:

$$ x = 0 \quad \text{eller} \quad 32 - 2x = 0 $$

Vi adderar $2x$ i båda led:

$$ 32 = 2x $$

Vi dividerar båda led med 2:

$$ 16 = x $$

Symmetrilinjen ligger mitt emellan nollställena:

$$ x_s = \dfrac{0 + 16}{2} = 8 $$

Multipliceras parentesen in blir $x^2$-termen $-2x^2$. Talet framför är negativt, så parabeln har en maximipunkt på symmetrilinjen:

$$ A(8) = 8(32 - 2 \cdot 8) = 8 \cdot 16 = 128 $$

**Svar:** Den största arean är $128\ \mathrm{m^2}$, när sidorna är 8 m och 16 m.
:::
:::

::: variant bygg
**Ett arbetsområde ska spärras av mot en husvägg. Väggen bildar den ena sidan, och de tre andra sidorna görs av 60 m byggstängsel. Låt $x$ m vara längden på de två sidor som går ut från väggen.<br>a) Teckna en funktion $A(x)$ för områdets area.<br>b) Bestäm den största möjliga arean.**

::: handskrift
typ: ma2a-maxhage
variant: bygg
:::

::: textlosning
a) De två sidorna som går ut från väggen är $x$ m var. Den tredje sidan, mittemot väggen, får resten: $60 - 2x$ m. Arean är längd gånger bredd:

$$ A(x) = x(60 - 2x) $$

**Svar:** $A(x) = x(60 - 2x)$

b) Arean är noll när någon av faktorerna är noll:

$$ x = 0 \quad \text{eller} \quad 60 - 2x = 0 $$

Vi adderar $2x$ i båda led:

$$ 60 = 2x $$

Vi dividerar båda led med 2:

$$ 30 = x $$

Symmetrilinjen ligger mitt emellan nollställena:

$$ x_s = \dfrac{0 + 30}{2} = 15 $$

Multipliceras parentesen in blir $x^2$-termen $-2x^2$. Talet framför är negativt, så parabeln har en maximipunkt på symmetrilinjen:

$$ A(15) = 15(60 - 2 \cdot 15) = 15 \cdot 30 = 450 $$

**Svar:** Den största arean är $450\ \mathrm{m^2}$, när sidorna är 15 m och 30 m.
:::
:::

::: variant el
**Ett område framför en transformatorstation ska spärras av mot stationens vägg. Väggen bildar den ena sidan, och de tre andra sidorna görs av 20 m staket. Låt $x$ m vara längden på de två sidor som går ut från väggen.<br>a) Teckna en funktion $A(x)$ för områdets area.<br>b) Bestäm den största möjliga arean.**

::: handskrift
typ: ma2a-maxhage
variant: el
:::

::: textlosning
a) De två sidorna som går ut från väggen är $x$ m var. Den tredje sidan, mittemot väggen, får resten: $20 - 2x$ m. Arean är längd gånger bredd:

$$ A(x) = x(20 - 2x) $$

**Svar:** $A(x) = x(20 - 2x)$

b) Arean är noll när någon av faktorerna är noll:

$$ x = 0 \quad \text{eller} \quad 20 - 2x = 0 $$

Vi adderar $2x$ i båda led:

$$ 20 = 2x $$

Vi dividerar båda led med 2:

$$ 10 = x $$

Symmetrilinjen ligger mitt emellan nollställena:

$$ x_s = \dfrac{0 + 10}{2} = 5 $$

Multipliceras parentesen in blir $x^2$-termen $-2x^2$. Talet framför är negativt, så parabeln har en maximipunkt på symmetrilinjen:

$$ A(5) = 5(20 - 2 \cdot 5) = 5 \cdot 10 = 50 $$

**Svar:** Den största arean är $50\ \mathrm{m^2}$, när sidorna är 5 m och 10 m.
:::
:::

::: variant fordon
**En uppställningsplats för bilar ska hägnas in mot verkstadens vägg. Väggen bildar den ena sidan, och de tre andra sidorna görs av 80 m staket. Låt $x$ m vara längden på de två sidor som går ut från väggen.<br>a) Teckna en funktion $A(x)$ för områdets area.<br>b) Bestäm den största möjliga arean.**

::: handskrift
typ: ma2a-maxhage
variant: fordon
:::

::: textlosning
a) De två sidorna som går ut från väggen är $x$ m var. Den tredje sidan, mittemot väggen, får resten: $80 - 2x$ m. Arean är längd gånger bredd:

$$ A(x) = x(80 - 2x) $$

**Svar:** $A(x) = x(80 - 2x)$

b) Arean är noll när någon av faktorerna är noll:

$$ x = 0 \quad \text{eller} \quad 80 - 2x = 0 $$

Vi adderar $2x$ i båda led:

$$ 80 = 2x $$

Vi dividerar båda led med 2:

$$ 40 = x $$

Symmetrilinjen ligger mitt emellan nollställena:

$$ x_s = \dfrac{0 + 40}{2} = 20 $$

Multipliceras parentesen in blir $x^2$-termen $-2x^2$. Talet framför är negativt, så parabeln har en maximipunkt på symmetrilinjen:

$$ A(20) = 20(80 - 2 \cdot 20) = 20 \cdot 40 = 800 $$

**Svar:** Den största arean är $800\ \mathrm{m^2}$, när sidorna är 20 m och 40 m.
:::
:::

::: variant frisor
**Salongen ska ha en uteplats för kunderna mot husväggen. Väggen bildar den ena sidan, och de tre andra sidorna görs av 16 m spaljé. Låt $x$ m vara längden på de två sidor som går ut från väggen.<br>a) Teckna en funktion $A(x)$ för områdets area.<br>b) Bestäm den största möjliga arean.**

::: handskrift
typ: ma2a-maxhage
variant: frisor
:::

::: textlosning
a) De två sidorna som går ut från väggen är $x$ m var. Den tredje sidan, mittemot väggen, får resten: $16 - 2x$ m. Arean är längd gånger bredd:

$$ A(x) = x(16 - 2x) $$

**Svar:** $A(x) = x(16 - 2x)$

b) Arean är noll när någon av faktorerna är noll:

$$ x = 0 \quad \text{eller} \quad 16 - 2x = 0 $$

Vi adderar $2x$ i båda led:

$$ 16 = 2x $$

Vi dividerar båda led med 2:

$$ 8 = x $$

Symmetrilinjen ligger mitt emellan nollställena:

$$ x_s = \dfrac{0 + 8}{2} = 4 $$

Multipliceras parentesen in blir $x^2$-termen $-2x^2$. Talet framför är negativt, så parabeln har en maximipunkt på symmetrilinjen:

$$ A(4) = 4(16 - 2 \cdot 4) = 4 \cdot 8 = 32 $$

**Svar:** Den största arean är $32\ \mathrm{m^2}$, när sidorna är 4 m och 8 m.
:::
:::

::: variant handel
**Utanför en butik ska en yta för utomhusförsäljning avgränsas mot fasaden. Fasaden bildar den ena sidan, och de tre andra sidorna görs av 28 m rep. Låt $x$ m vara längden på de två sidor som går ut från fasaden.<br>a) Teckna en funktion $A(x)$ för områdets area.<br>b) Bestäm den största möjliga arean.**

::: handskrift
typ: ma2a-maxhage
variant: handel
:::

::: textlosning
a) De två sidorna som går ut från fasaden är $x$ m var. Den tredje sidan, mittemot fasaden, får resten: $28 - 2x$ m. Arean är längd gånger bredd:

$$ A(x) = x(28 - 2x) $$

**Svar:** $A(x) = x(28 - 2x)$

b) Arean är noll när någon av faktorerna är noll:

$$ x = 0 \quad \text{eller} \quad 28 - 2x = 0 $$

Vi adderar $2x$ i båda led:

$$ 28 = 2x $$

Vi dividerar båda led med 2:

$$ 14 = x $$

Symmetrilinjen ligger mitt emellan nollställena:

$$ x_s = \dfrac{0 + 14}{2} = 7 $$

Multipliceras parentesen in blir $x^2$-termen $-2x^2$. Talet framför är negativt, så parabeln har en maximipunkt på symmetrilinjen:

$$ A(7) = 7(28 - 2 \cdot 7) = 7 \cdot 14 = 98 $$

**Svar:** Den största arean är $98\ \mathrm{m^2}$, när sidorna är 7 m och 14 m.
:::
:::

::: variant hotell
**Ett hotell ska bygga en uteservering mot fasaden. Fasaden bildar den ena sidan, och de tre andra sidorna görs av 36 m räcke. Låt $x$ m vara längden på de två sidor som går ut från fasaden.<br>a) Teckna en funktion $A(x)$ för områdets area.<br>b) Bestäm den största möjliga arean.**

::: handskrift
typ: ma2a-maxhage
variant: hotell
:::

::: textlosning
a) De två sidorna som går ut från fasaden är $x$ m var. Den tredje sidan, mittemot fasaden, får resten: $36 - 2x$ m. Arean är längd gånger bredd:

$$ A(x) = x(36 - 2x) $$

**Svar:** $A(x) = x(36 - 2x)$

b) Arean är noll när någon av faktorerna är noll:

$$ x = 0 \quad \text{eller} \quad 36 - 2x = 0 $$

Vi adderar $2x$ i båda led:

$$ 36 = 2x $$

Vi dividerar båda led med 2:

$$ 18 = x $$

Symmetrilinjen ligger mitt emellan nollställena:

$$ x_s = \dfrac{0 + 18}{2} = 9 $$

Multipliceras parentesen in blir $x^2$-termen $-2x^2$. Talet framför är negativt, så parabeln har en maximipunkt på symmetrilinjen:

$$ A(9) = 9(36 - 2 \cdot 9) = 9 \cdot 18 = 162 $$

**Svar:** Den största arean är $162\ \mathrm{m^2}$, när sidorna är 9 m och 18 m.
:::
:::

::: variant industri
**Ett upplag ska hägnas in mot fabrikens vägg. Väggen bildar den ena sidan, och de tre andra sidorna görs av 100 m stängsel. Låt $x$ m vara längden på de två sidor som går ut från väggen.<br>a) Teckna en funktion $A(x)$ för områdets area.<br>b) Bestäm den största möjliga arean.**

::: handskrift
typ: ma2a-maxhage
variant: industri
:::

::: textlosning
a) De två sidorna som går ut från väggen är $x$ m var. Den tredje sidan, mittemot väggen, får resten: $100 - 2x$ m. Arean är längd gånger bredd:

$$ A(x) = x(100 - 2x) $$

**Svar:** $A(x) = x(100 - 2x)$

b) Arean är noll när någon av faktorerna är noll:

$$ x = 0 \quad \text{eller} \quad 100 - 2x = 0 $$

Vi adderar $2x$ i båda led:

$$ 100 = 2x $$

Vi dividerar båda led med 2:

$$ 50 = x $$

Symmetrilinjen ligger mitt emellan nollställena:

$$ x_s = \dfrac{0 + 50}{2} = 25 $$

Multipliceras parentesen in blir $x^2$-termen $-2x^2$. Talet framför är negativt, så parabeln har en maximipunkt på symmetrilinjen:

$$ A(25) = 25(100 - 2 \cdot 25) = 25 \cdot 50 = 1\,250 $$

**Svar:** Den största arean är $1\,250\ \mathrm{m^2}$, när sidorna är 25 m och 50 m.
:::
:::

::: variant natur
**En hage ska byggas mot ladugårdens vägg. Väggen bildar den ena sidan, och de tre andra sidorna görs av 120 m elstängsel. Låt $x$ m vara längden på de två sidor som går ut från väggen.<br>a) Teckna en funktion $A(x)$ för områdets area.<br>b) Bestäm den största möjliga arean.**

::: handskrift
typ: ma2a-maxhage
variant: natur
:::

::: textlosning
a) De två sidorna som går ut från väggen är $x$ m var. Den tredje sidan, mittemot väggen, får resten: $120 - 2x$ m. Arean är längd gånger bredd:

$$ A(x) = x(120 - 2x) $$

**Svar:** $A(x) = x(120 - 2x)$

b) Arean är noll när någon av faktorerna är noll:

$$ x = 0 \quad \text{eller} \quad 120 - 2x = 0 $$

Vi adderar $2x$ i båda led:

$$ 120 = 2x $$

Vi dividerar båda led med 2:

$$ 60 = x $$

Symmetrilinjen ligger mitt emellan nollställena:

$$ x_s = \dfrac{0 + 60}{2} = 30 $$

Multipliceras parentesen in blir $x^2$-termen $-2x^2$. Talet framför är negativt, så parabeln har en maximipunkt på symmetrilinjen:

$$ A(30) = 30(120 - 2 \cdot 30) = 30 \cdot 60 = 1\,800 $$

**Svar:** Den största arean är $1\,800\ \mathrm{m^2}$, när sidorna är 30 m och 60 m.
:::
:::

::: variant restaurang
**En restaurang ska bygga en uteservering mot sin vägg. Väggen bildar den ena sidan, och de tre andra sidorna görs av 44 m staket. Låt $x$ m vara längden på de två sidor som går ut från väggen.<br>a) Teckna en funktion $A(x)$ för områdets area.<br>b) Bestäm den största möjliga arean.**

::: handskrift
typ: ma2a-maxhage
variant: restaurang
:::

::: textlosning
a) De två sidorna som går ut från väggen är $x$ m var. Den tredje sidan, mittemot väggen, får resten: $44 - 2x$ m. Arean är längd gånger bredd:

$$ A(x) = x(44 - 2x) $$

**Svar:** $A(x) = x(44 - 2x)$

b) Arean är noll när någon av faktorerna är noll:

$$ x = 0 \quad \text{eller} \quad 44 - 2x = 0 $$

Vi adderar $2x$ i båda led:

$$ 44 = 2x $$

Vi dividerar båda led med 2:

$$ 22 = x $$

Symmetrilinjen ligger mitt emellan nollställena:

$$ x_s = \dfrac{0 + 22}{2} = 11 $$

Multipliceras parentesen in blir $x^2$-termen $-2x^2$. Talet framför är negativt, så parabeln har en maximipunkt på symmetrilinjen:

$$ A(11) = 11(44 - 2 \cdot 11) = 11 \cdot 22 = 242 $$

**Svar:** Den största arean är $242\ \mathrm{m^2}$, när sidorna är 11 m och 22 m.
:::
:::

::: variant vvs
**Under ett dräneringsjobb ska ett arbetsområde spärras av mot husgrunden. Grunden bildar den ena sidan, och de tre andra sidorna görs av 40 m avspärrningsband. Låt $x$ m vara längden på de två sidor som går ut från grunden.<br>a) Teckna en funktion $A(x)$ för områdets area.<br>b) Bestäm den största möjliga arean.**

::: handskrift
typ: ma2a-maxhage
variant: vvs
:::

::: textlosning
a) De två sidorna som går ut från grunden är $x$ m var. Den tredje sidan, mittemot grunden, får resten: $40 - 2x$ m. Arean är längd gånger bredd:

$$ A(x) = x(40 - 2x) $$

**Svar:** $A(x) = x(40 - 2x)$

b) Arean är noll när någon av faktorerna är noll:

$$ x = 0 \quad \text{eller} \quad 40 - 2x = 0 $$

Vi adderar $2x$ i båda led:

$$ 40 = 2x $$

Vi dividerar båda led med 2:

$$ 20 = x $$

Symmetrilinjen ligger mitt emellan nollställena:

$$ x_s = \dfrac{0 + 20}{2} = 10 $$

Multipliceras parentesen in blir $x^2$-termen $-2x^2$. Talet framför är negativt, så parabeln har en maximipunkt på symmetrilinjen:

$$ A(10) = 10(40 - 2 \cdot 10) = 10 \cdot 20 = 200 $$

**Svar:** Den största arean är $200\ \mathrm{m^2}$, när sidorna är 10 m och 20 m.
:::
:::

::: variant vard
**Ett äldreboende ska anlägga en trädgård mot husväggen. Väggen bildar den ena sidan, och de tre andra sidorna görs av 48 m staket. Låt $x$ m vara längden på de två sidor som går ut från väggen.<br>a) Teckna en funktion $A(x)$ för områdets area.<br>b) Bestäm den största möjliga arean.**

::: handskrift
typ: ma2a-maxhage
variant: vard
:::

::: textlosning
a) De två sidorna som går ut från väggen är $x$ m var. Den tredje sidan, mittemot väggen, får resten: $48 - 2x$ m. Arean är längd gånger bredd:

$$ A(x) = x(48 - 2x) $$

**Svar:** $A(x) = x(48 - 2x)$

b) Arean är noll när någon av faktorerna är noll:

$$ x = 0 \quad \text{eller} \quad 48 - 2x = 0 $$

Vi adderar $2x$ i båda led:

$$ 48 = 2x $$

Vi dividerar båda led med 2:

$$ 24 = x $$

Symmetrilinjen ligger mitt emellan nollställena:

$$ x_s = \dfrac{0 + 24}{2} = 12 $$

Multipliceras parentesen in blir $x^2$-termen $-2x^2$. Talet framför är negativt, så parabeln har en maximipunkt på symmetrilinjen:

$$ A(12) = 12(48 - 2 \cdot 12) = 12 \cdot 24 = 288 $$

**Svar:** Den största arean är $288\ \mathrm{m^2}$, när sidorna är 12 m och 24 m.
:::
:::
:::

::: exempel "Exempel 2 — Priset som ger störst intäkt"
hjälpmedel: utan
**Ett café säljer 200 bullar om dagen för 20 kr styck. En undersökning visar att för varje krona som priset höjs säljs 5 bullar färre.<br>a) Teckna en funktion $I(x)$ för intäkten när priset höjs med $x$ kr.<br>b) Vilket pris ger den största intäkten, och hur stor är den?**

::: handskrift
typ: ma2a-maxintakt
:::

::: textlosning
a) Priset blir $20 + x$ kr och antalet sålda bullar $200 - 5x$. Intäkten
är pris gånger antal:

$$
I(x) = (20 + x)(200 - 5x)
$$

**Svar:** $I(x) = (20 + x)(200 - 5x)$

b) Intäkten är noll när någon av faktorerna är noll. Den första:

$$
20 + x = 0
$$

Vi subtraherar 20 i båda led:

$$
x = -20
$$

Den andra:

$$
200 - 5x = 0
$$

Vi adderar $5x$ i båda led:

$$
200 = 5x
$$

Vi dividerar båda led med 5:

$$
40 = x
$$

Symmetrilinjen ligger mitt emellan nollställena:

$$
x_s = \dfrac{-20 + 40}{2} = 10
$$

Priset ska alltså höjas med 10 kr, till 30 kr. Då säljs
$200 - 5 \cdot 10 = 150$ bullar, och intäkten blir

$$
I(10) = (20 + 10)(200 - 5 \cdot 10) = 30 \cdot 150 = 4\,500
$$

**Svar:** Priset 30 kr ger den största intäkten, 4 500 kr.
:::
:::

::: exempel "Exempel 3 — Portalen"
hjälpmedel: utan
**En portal till en idrottshall har formen av en parabel. Portalen är 10 m bred vid marken och 5 m hög på mitten.<br>a) Lägg in ett koordinatsystem och bestäm en funktion som beskriver portalens form.<br>b) Hur hög är portalen 2 m från ena kanten?<br>c) Hur bred är portalen på den höjden?**

::: handskrift
typ: ma2a-portal
:::

::: textlosning
a) Vi lägger origo vid portalens vänstra fot och $x$-axeln längs marken.
Då skär parabeln $x$-axeln i $x = 0$ och $x = 10$, och kan skrivas

$$
y = k \cdot x(x - 10)
$$

Mitt på portalen, där $x = 5$, är höjden 5 m:

$$
k \cdot 5 \cdot (5 - 10) = 5
$$

$$
-25k = 5
$$

Vi dividerar båda led med $-25$:

$$
k = -0{,}2
$$

**Svar:** $y = -0{,}2x(x - 10)$, med origo vid portalens vänstra fot

b) Vi sätter in $x = 2$:

$$
y = -0{,}2 \cdot 2 \cdot (2 - 10) = -0{,}4 \cdot (-8) = 3{,}2
$$

**Svar:** 3,2 m

c) Parabeln är symmetrisk kring $x = 5$. Höjden är därför 3,2 m också
2 m från den högra kanten, i $x = 8$. Bredden på den höjden är

$$
8 - 2 = 6
$$

**Svar:** 6 m
:::
:::

::: sammanfattning "Sammanfattning"
::: sampunkt "Största eller minsta värde"
- Teckna funktionen.
- Nollställen, sedan symmetrilinjen mitt emellan.
- Sätt in $x_s$ i funktionen.
:::

::: sampunkt "Area mot en vägg"
- Två sidor $x$, den tredje $L - 2x$.
- $A(x) = x(L - 2x)$
- Nollställen $0$ och $\dfrac{L}{2}$.
:::

::: sampunkt "Intäkt"
- Intäkt = pris gånger antal.
- Höjt pris ger färre sålda.
- Nollställena används bara för symmetrin.
:::

::: sampunkt "Parabel ur bredd och höjd"
- Origo vid ena foten.
- $y = k \cdot x(x - b)$
- $k$ ur höjden mitt på bågen.
:::
:::
