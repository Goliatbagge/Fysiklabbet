---
id: ma3c-1.S
title: Sammanfattning
course: Matematik fortsättning nivå 1c
chapter: Rationella uttryck och gränsvärden
chapterNumber: 1
section: '1.S'
---

# Sammanfattning: Rationella uttryck och gränsvärden

Det här kapitlet handlade om polynom, rationella uttryck och gränsvärden. Du har
multiplicerat och faktoriserat polynom, löst polynomekvationer och sett hur ett
polynoms faktorer hänger ihop med dess nollställen. Sedan har du räknat med
rationella uttryck på samma sätt som med vanliga bråk och löst ekvationer som
innehåller dem. Med gränsvärden har du undersökt vad ett uttryck närmar sig när
variabeln går mot ett tal eller mot oändligheten. Till sist har du låtit GeoGebra
räkna med bokstavsuttryck.

## Begrepp att kunna

**Polynom**

- **polynom**: en summa av termer $a \cdot x^n$, där $n$ är ett heltal som är noll
  eller positivt, till exempel $5x^3 - 2x^2 + x - 7$. Även ett ensamt tal är ett
  polynom.
- **koefficient**: talet framför $x^n$, med tecken.
- **konstantterm**: termen utan $x$.
- **grad**: den högsta exponenten. Polynomet i exemplet har grad 3, och talet 7 har
  grad 0.
- **faktorisera**: skriva ett uttryck som en produkt.
- **polynomekvation**: en ekvation med ett polynom i ena ledet och noll i det andra.
- **rot**: en lösning till en ekvation.
- **nollställe**: ett $x$-värde där polynomet är 0. Där skär eller tangerar grafen
  *x*-axeln.
- **dubbelrot**: ett nollställe som ger två likadana faktorer. Där tangerar grafen
  *x*-axeln.
- **polynomfunktion**: en funktion $y = p(x)$ där $p(x)$ är ett polynom.
- **kontinuerlig**: grafen är en sammanhängande kurva utan hopp eller hål. Alla
  polynomfunktioner är kontinuerliga.

**Rationella uttryck**

- **rationellt uttryck**: ett bråk där täljaren och nämnaren är polynom, till exempel
  $\dfrac{x + 3}{x^2 - 4}$.
- **förlänga**: multiplicera täljaren och nämnaren med samma tal eller uttryck.
- **förkorta**: dividera täljaren och nämnaren med en gemensam faktor.
- **liknämniga**: uttryck som har samma nämnare.
- **minsta gemensamma nämnaren (MGN)**: innehåller alla faktorer som finns i
  nämnarna, men inga onödiga.
- **invertera**: låta täljaren och nämnaren byta plats.
- **falsk rot**: en rot som dyker upp under räkningen men som inte löser den
  ursprungliga ekvationen.

**Gränsvärden**

- **gränsvärde**: det värde som ett uttryck närmar sig.
- $\displaystyle\lim_{x \to a} f(x)$ läses "limes då $x$ går mot $a$ av $f(x)$".
- **oändligheten**, $\infty$: är inte något tal. $x \to \infty$ betyder att $x$ blir hur
  stort som helst, och $x \to -\infty$ att $x$ är negativt och kan ligga
  hur långt från 0 som helst.
- **symbolhanterande hjälpmedel**: räknar med bokstavsuttryck och inte bara med tal,
  till exempel GeoGebra.

## Formler

::: formel "Multiplikation av polynom"
$$
(a + b)(c + d + e) = ac + ad + ae + bc + bd + be
$$

Varje term i den första parentesen multipliceras med varje term i den andra.
Produktens grad är summan av polynomens grader.
:::

::: formel "Kvadreringsreglerna och konjugatregeln"
$$
(a + b)^2 = a^2 + 2ab + b^2
$$

$$
(a - b)^2 = a^2 - 2ab + b^2
$$

$$
(a + b)(a - b) = a^2 - b^2
$$
:::

::: formel "Ekvationen $x^n = a$"
- $n$ udda: en lösning, $x = \sqrt[n]{a}$
- $n$ jämnt och $a > 0$: två lösningar, $x = \pm \sqrt[n]{a}$
- $n$ jämnt och $a = 0$: en lösning, $x = 0$
- $n$ jämnt och $a < 0$: inga reella lösningar
:::

::: formel "Faktorsatsen"
Om $p(a) = 0$ så är $(x - a)$ en faktor i polynomet $p(x)$.
:::

::: formel "Faktorisera med nollställen"
Ett polynom av grad 3 med nollställena $x_1$, $x_2$ och $x_3$ kan skrivas

$$
p(x) = k(x - x_1)(x - x_2)(x - x_3)
$$

- $k$ = koefficienten framför $x^3$

För ett polynom av grad 2 är det två faktorer:
$p(x)$ $= k(x - x_1)(x - x_2)$.
:::

::: formel "Multiplikation av rationella uttryck"
$$
\frac{a}{b} \cdot \frac{c}{d} = \frac{a \cdot c}{b \cdot d}
$$

Nämnarna $b$ och $d$ får inte vara 0.
:::

::: formel "Division av rationella uttryck"
$$
\frac{a}{b} \Big/ \frac{c}{d} = \frac{a}{b} \cdot \frac{d}{c}
$$

Varken $b$, $c$ eller $d$ får vara 0.
:::

## Samband och metoder

**Räkna med polynom**

- **Polynom eller inte?** Står $x$ i en nämnare, under ett rottecken eller i en
  exponent är uttrycket inte ett polynom. $\dfrac{4}{x} = 4x^{-1}$ har exponenten $-1$.
- **Värdet av ett polynom:** sätt in talet på varje ställe där $x$ står, och sätt
  negativa tal inom parentes. $p(x) = x^3 - 4x + 2$ ger
  $p(-2)$ $= (-2)^3 - 4 \cdot (-2) + 2$ $= -8 + 8 + 2 = 2$.
- **Konstanttermen** är alltid lika med $p(0)$.
- **Multiplicera:** $(x + 2)(x^2 - 3x + 1)$
  $= x^3 - 3x^2 + x$ $+\, 2x^2 - 6x + 2$ $= x^3 - x^2 - 5x + 2$. Graderna adderas: $1 + 2 = 3$.

**Faktorisera ett polynom**

Pröva i den här ordningen:

1. **Bryt ut** den största gemensamma faktorn.
2. Använd **konjugatregeln eller en kvadreringsregel** baklänges.
   $5x^3 - 20x = 5x(x^2 - 4)$ $= 5x(x + 2)(x - 2)$.
3. Bestäm **nollställena**. $x^2 - 2x - 15$ har nollställena $-3$ och $5$, så
   $x^2 - 2x - 15$ $= (x + 3)(x - 5)$.

- **Glöm inte $k$:** $3x^2 - 6x - 45$ har samma nollställen, men koefficienten framför
  $x^2$ är 3. Därför är $3x^2 - 6x - 45$ $= 3(x + 3)(x - 5)$.
- **Bestäm $k$ med ett villkor:** ett andragradspolynom har nollställena $-1$ och $3$,
  och $p(0) = -6$. Då är $p(x) = k(x + 1)(x - 3)$. Insättning av $x = 0$ ger
  $-3k = -6$, så $k = 2$ och $p(x) = 2(x + 1)(x - 3)$.

**Lösa polynomekvationer**

- **Antal lösningar:** en ekvation av grad $n$ har högst $n$ reella lösningar.
- **En enda potens av $x$:** lös ut potensen och dra roten ur båda led.
  $2x^4 = 162$ blir $x^4 = 81$, och $x = \pm \sqrt[4]{81} = \pm 3$.
- **Konstantterm saknas:** bryt ut $x$ och använd nollproduktmetoden.
  $x^3 - 3x^2 - 10x = 0$ blir $x(x^2 - 3x - 10) = 0$. Lösningarna är $x_1 = 0$,
  $x_2 = -2$ och $x_3 = 5$.
- **Dividera aldrig båda led med $x$.** Då försvinner lösningen $x = 0$.
- **Bara $x^4$, $x^2$ och en konstant:** byt variabel med $t = x^2$.
  $x^4 - 13x^2 + 36 = 0$ blir $t^2 - 13t + 36 = 0$, som har lösningarna $t_1 = 4$ och
  $t_2 = 9$. Gå tillbaka med $x^2 = t$: $x = \pm 2$ och $x = \pm 3$.
- **Negativt $t$** ger inga reella lösningar, eftersom $x^2$ aldrig är negativt.

**Förlänga och förkorta**

- **Värdet ändras inte** när ett uttryck förlängs eller förkortas.
- **Nämnaren får aldrig vara 0.** $\dfrac{x^2 - 2x - 15}{x - 5}$ är inte definierat för
  $x = 5$, och det gäller även efter förkortningen.
- **Bara faktorer får förkortas**, aldrig enskilda termer. Faktorisera därför först:

$$
\frac{x^2 - 2x - 15}{x - 5} = \frac{(x + 3)(x - 5)}{x - 5} = x + 3
$$

- **Kontrollera** med ett tal. $x = 1$ ger $\dfrac{1 - 2 - 15}{1 - 5} = 4$ i det
  ursprungliga uttrycket och $1 + 3 = 4$ i det förkortade.

**Addera och subtrahera**

Förenkla $\dfrac{2}{x - 3} - \dfrac{12}{x^2 - 9}$:

1. **Faktorisera nämnarna** och bestäm MGN. $x^2 - 9 = (x + 3)(x - 3)$, så MGN är
   $(x + 3)(x - 3)$.
2. **Förläng** så att båda nämnarna blir MGN, och skriv allt på ett bråkstreck:

$$
\frac{2(x + 3) - 12}{(x + 3)(x - 3)}
$$

3. **Förenkla täljaren** och faktorisera den: $2x + 6 - 12 = 2x - 6$ $= 2(x - 3)$.
4. **Förkorta** om det går:

$$
\frac{2(x - 3)}{(x + 3)(x - 3)} = \frac{2}{x + 3}
$$

- **Parentes** ska stå om en täljare som subtraheras, så att alla tecken i den ändras:
  $8x - (3x - 5)$ $= 8x - 3x + 5$.

**Multiplicera och dividera**

- **Faktorisera innan du multiplicerar**, så syns det vad som kan förkortas.
- **Division:** byt mot multiplikation och invertera det uttryck som du dividerar med.

$$
\frac{x^2 - 4}{5x} \Big/ \frac{x + 2}{10} = \frac{(x + 2)(x - 2)}{5x} \cdot \frac{10}{x + 2}
$$

$$
= \frac{10(x + 2)(x - 2)}{5x(x + 2)} = \frac{2(x - 2)}{x}
$$

- **När är en kvot definierad?** Ingen nämnare får vara 0, och inte heller uttrycket som
  vi dividerar med. Undersök alltid det ursprungliga uttrycket. Här är $x = 0$ och
  $x = -2$ inte tillåtna.

**Lösa ekvationer med rationella uttryck**

1. **Bestäm vilka $x$ som inte är tillåtna**, det vill säga de som gör en nämnare till 0.
2. **Multiplicera båda led med MGN**, så att alla nämnare kan förkortas bort. Det går
   också att göra termerna liknämniga och sedan multiplicera båda led med nämnaren.
3. **Lös ekvationen** och förkasta falska rötter.

- **Exempel med en falsk rot:** i $\dfrac{x^2}{x - 4} = \dfrac{16}{x - 4}$ är $x \neq 4$.
  Multiplikation med $x - 4$ ger $x^2 = 16$, så $x = \pm 4$. Men $x = 4$ är inte
  tillåtet, så lösningen är $x = -4$.
- **Ett bråk i vardera ledet:** multiplicera korsvis. $\dfrac{a}{b} = \dfrac{c}{d}$ ger
  $a \cdot d = c \cdot b$. $\dfrac{5}{x + 1} = \dfrac{3}{x - 1}$ blir
  $5(x - 1) = 3(x + 1)$, som har lösningen $x = 4$.

**Gränsvärde när variabeln går mot ett tal**

Pröva i den här ordningen:

1. **Sätt in värdet.** Det fungerar när uttrycket är definierat där.
2. **Faktorisera och förkorta** om insättningen ger $\dfrac{0}{0}$, och sätt sedan in
   värdet.
3. **Gör två tabeller**, en underifrån och en ovanifrån.

$$
\lim_{x \to 5} \frac{x^2 - 25}{x - 5} = \lim_{x \to 5} \frac{(x + 5)(x - 5)}{x - 5}
$$

$$
= \lim_{x \to 5} (x + 5) = 5 + 5 = 10
$$

- **Uttrycket behöver inte vara definierat** för det $x$ som variabeln går mot.
  Gränsvärdet handlar om vad som händer nära det.
- **Gränsvärde saknas** om uttrycket går mot olika värden underifrån och ovanifrån,
  eller växer utan gräns. $\dfrac{x + 1}{x - 3}$ saknar gränsvärde när $x$ går mot 3.

**Gränsvärde när variabeln går mot oändligheten**

- **Bara nämnaren** går mot oändligheten: kvoten går mot 0, till exempel
  $\displaystyle\lim_{x \to \infty} \frac{5}{x} = 0$.
- **Bara täljaren** går mot oändligheten: gränsvärde saknas, till exempel för
  $\dfrac{x}{4}$.
- **Både täljaren och nämnaren** går mot oändligheten: dividera varje term med den högsta
  potensen av $x$ i nämnaren. Här är den $x^2$:

$$
\lim_{x \to \infty} \frac{5x^2 - 3}{2x^2 + x} = \lim_{x \to \infty} \dfrac{\;5 - \dfrac{3}{x^2}\rule[-1em]{0pt}{1em}\;}{\;2 + \dfrac{1}{x}\rule{0pt}{1.7em}\;}
$$

$$
= \frac{5 - 0}{2 + 0} = \frac{5}{2}
$$

**Räkna med GeoGebra**

- **Uttryck:** `Förenkla(uttryck)`, `Utveckla(uttryck)` och `Faktorisera(polynom)`.
- **Ekvationer:** `Lös(ekvation)` svarar exakt, till exempel $x = \sqrt{3}$.
  `NLös(ekvation)` svarar med decimaler, till exempel $x \approx 1{,}73$.
- **Gränsvärden:** `Gränsvärde(f(x), värde)`. Tecknet $\infty$ skrivs `infinity`.
- **Funktioner:** skriv in funktionen på en egen rad, till exempel `f(x)=x^3-4x^2`.
  Sedan ger `f(7)` funktionsvärdet, och `NLös(f(x)=7)` löser ekvationen $f(x) = 7$.
- **Decimaltal** skrivs med punkt: `1.73`.

## Figurer värda att minnas

Varje faktor ger ett nollställe. Här är $y = 0{,}5(x + 2)(x - 1)^2$. Faktorn $(x + 2)$
förekommer en gång, och grafen skär *x*-axeln där $x = -2$. Faktorn $(x - 1)$ förekommer
två gånger, och grafen tangerar *x*-axeln där $x = 1$:

::: figur
<svg viewBox="4 2 184 206" width="258" height="288" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="Grafen till y = 0,5(x + 2)(x − 1)². Kurvan skär x-axeln där x = −2 och tangerar x-axeln där x = 1."><line x1="8" y1="116" x2="174" y2="116" stroke="#1f2530" stroke-width="1.4"/><polygon points="182,116 174,119.8 174,112.2" fill="#1f2530"/><line x1="88" y1="204" x2="88" y2="14" stroke="#1f2530" stroke-width="1.4"/><polygon points="88,6 91.8,14 84.2,14" fill="#1f2530"/><polyline points="25.6,209.3 26.8,199.2 28,189.5 29.2,180.3 30.4,171.5 31.6,163.1 32.8,155.2 34,147.7 35.2,140.6 36.4,133.9 37.6,127.5 38.8,121.6 40,116 41.2,110.8 42.4,105.9 43.6,101.4 44.8,97.2 46,93.3 47.2,89.8 48.4,86.5 49.6,83.6 50.8,80.9 52,78.5 53.2,76.4 54.4,74.5 55.6,72.9 56.8,71.6 58,70.4 59.2,69.5 60.4,68.9 61.6,68.4 62.8,68.1 64,68 65.2,68.1 66.4,68.3 67.6,68.8 68.8,69.3 70,70.1 71.2,70.9 72.4,71.9 73.6,73 74.8,74.2 76,75.5 77.2,76.9 78.4,78.4 79.6,79.9 80.8,81.5 82,83.2 83.2,84.9 84.4,86.6 85.6,88.4 86.8,90.2 88,92 89.2,93.8 90.4,95.6 91.6,97.4 92.8,99.1 94,100.8 95.2,102.5 96.4,104.1 97.6,105.6 98.8,107.1 100,108.5 101.2,109.8 102.4,111 103.6,112.1 104.8,113.1 106,113.9 107.2,114.7 108.4,115.2 109.6,115.7 110.8,115.9 112,116 113.2,115.9 114.4,115.6 115.6,115.1 116.8,114.5 118,113.6 119.2,112.4 120.4,111.1 121.6,109.5 122.8,107.6 124,105.5 125.2,103.1 126.4,100.4 127.6,97.5 128.8,94.2 130,90.7 131.2,86.8 132.4,82.6 133.6,78.1 134.8,73.2 136,68 137.2,62.4 138.4,56.5 139.6,50.1 140.8,43.4 142,36.3 143.2,28.8 144.4,20.9 145.6,12.5" fill="none" stroke="#2563c9" stroke-width="2.2" stroke-linejoin="round"/><circle cx="40" cy="116" r="4" fill="#c8324a"/><circle cx="112" cy="116" r="4" fill="#c8324a"/><text x="48" y="134" text-anchor="middle" font-size="14" fill="#1f2530">−2</text><text x="112" y="134" text-anchor="middle" font-size="14" fill="#1f2530">1</text><text x="34" y="106" text-anchor="end" font-size="14" fill="#c8324a">skär</text><text x="97" y="152" text-anchor="start" font-size="14" fill="#c8324a">tangerar</text><text x="180" y="107" text-anchor="middle" font-size="14" fill="#1f2530"><tspan font-style="italic">x</tspan></text><text x="80" y="16" text-anchor="end" font-size="14" fill="#1f2530"><tspan font-style="italic">y</tspan></text></svg>
:::

$\dfrac{x^2 - 1}{x - 1}$ är inte definierat för $x = 1$, men gränsvärdet är 2 när $x$ går
mot 1. Grafen är linjen $y = x + 1$ med ett hål:

::: figur
<svg viewBox="8 0 200 162" width="270" height="219" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="Linjen y = x + 1 med ett hål i punkten (1, 2). En pil går mot hålet längs linjen från vänster och en från höger."><line x1="12" y1="138" x2="188" y2="138" stroke="#1f2530" stroke-width="1.4"/><polygon points="196,138 188,141.8 188,134.2" fill="#1f2530"/><line x1="66" y1="150" x2="66" y2="14" stroke="#1f2530" stroke-width="1.4"/><polygon points="66,6 69.8,14 62.2,14" fill="#1f2530"/><text x="190" y="129" text-anchor="middle" font-size="14" fill="#1f2530"><tspan font-style="italic">x</tspan></text><text x="75" y="16" text-anchor="start" font-size="14" fill="#1f2530"><tspan font-style="italic">y</tspan></text><line x1="100" y1="138" x2="100" y2="75" stroke="#1f2530" stroke-width="1" stroke-dasharray="4 3"/><line x1="66" y1="70" x2="95" y2="70" stroke="#1f2530" stroke-width="1" stroke-dasharray="4 3"/><text x="100" y="155" text-anchor="middle" font-size="14" fill="#1f2530">1</text><text x="58" y="75" text-anchor="end" font-size="14" fill="#1f2530">2</text><line x1="20.099999999999994" y1="149.9" x2="96.6" y2="73.4" stroke="#2563c9" stroke-width="2.2"/><line x1="103.4" y1="66.6" x2="157.8" y2="12.199999999999989" stroke="#2563c9" stroke-width="2.2"/><circle cx="100" cy="70" r="4.4" fill="#ffffff" stroke="#2563c9" stroke-width="2"/><line x1="61.036038969321076" y1="92.23603896932107" x2="79.2" y2="74.1" stroke="#c8324a" stroke-width="2"/><polygon points="84.8,68.4 81.9,76.8 76.5,71.4" fill="#c8324a"/><line x1="140.66396103067893" y1="46.06396103067892" x2="122.5" y2="64.2" stroke="#c8324a" stroke-width="2"/><polygon points="116.9,69.9 119.8,61.5 125.2,66.9" fill="#c8324a"/><text x="139.7" y="88.7" text-anchor="start" font-size="14" fill="#2563c9"><tspan font-style="italic">y</tspan> = <tspan font-style="italic">x</tspan> + 1</text></svg>
:::

$\dfrac{x + 1}{x - 3}$ saknar gränsvärde när $x$ går mot 3. Grafen går mot minus oändligheten på
ena sidan av linjen $x = 3$ och mot oändligheten på den andra:

::: figur
<svg viewBox="8 0 226 102" width="307" height="138" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="Grafen till (x + 1)/(x − 3) nära den lodräta linjen x = 3. Till vänster går kurvan mot minus oändligheten och till höger mot oändligheten."><line x1="12" y1="50" x2="214" y2="50" stroke="#1f2530" stroke-width="1.4" stroke-linecap="butt"/><polygon points="222,50 214,53.6 214,46.4" fill="#1f2530"/><line x1="44" y1="98" x2="44" y2="10" stroke="#1f2530" stroke-width="1.4" stroke-linecap="butt"/><polygon points="44,2 47.6,10 40.4,10" fill="#1f2530"/><text x="220" y="65" text-anchor="middle" font-size="14" fill="#1f2530"><tspan font-style="italic">x</tspan></text><text x="38" y="11" text-anchor="end" font-size="14" fill="#1f2530"><tspan font-style="italic">y</tspan></text><line x1="116" y1="4" x2="116" y2="98" stroke="#1f2530" stroke-width="1.2" stroke-dasharray="4 3"/><polyline points="20,50 20.5,50 21,50.1 21.5,50.1 22.1,50.2 22.6,50.2 23.1,50.2 23.6,50.3 24.1,50.3 24.6,50.4 25.1,50.4 25.7,50.4 26.2,50.5 26.7,50.5 27.2,50.6 27.7,50.6 28.2,50.7 28.7,50.7 29.3,50.7 29.8,50.8 30.3,50.8 30.8,50.9 31.3,50.9 31.8,51 32.3,51 32.9,51.1 33.4,51.1 33.9,51.2 34.4,51.2 34.9,51.3 35.4,51.3 35.9,51.4 36.5,51.4 37,51.5 37.5,51.6 38,51.6 38.5,51.7 39,51.7 39.5,51.8 40.1,51.8 40.6,51.9 41.1,52 41.6,52 42.1,52.1 42.6,52.2 43.1,52.2 43.7,52.3 44.2,52.4 44.7,52.4 45.2,52.5 45.7,52.6 46.2,52.6 46.7,52.7 47.3,52.8 47.8,52.8 48.3,52.9 48.8,53 49.3,53.1 49.8,53.2 50.3,53.2 50.9,53.3 51.4,53.4 51.9,53.5 52.4,53.6 52.9,53.7 53.4,53.7 53.9,53.8 54.5,53.9 55,54 55.5,54.1 56,54.2 56.5,54.3 57,54.4 57.5,54.5 58.1,54.6 58.6,54.7 59.1,54.8 59.6,54.9 60.1,55 60.6,55.1 61.1,55.3 61.7,55.4 62.2,55.5 62.7,55.6 63.2,55.7 63.7,55.9 64.2,56 64.7,56.1 65.3,56.2 65.8,56.4 66.3,56.5 66.8,56.7 67.3,56.8 67.8,57 68.3,57.1 68.9,57.3 69.4,57.4 69.9,57.6 70.4,57.7 70.9,57.9 71.4,58.1 71.9,58.3 72.5,58.4 73,58.6 73.5,58.8 74,59 74.5,59.2 75,59.4 75.5,59.6 76.1,59.8 76.6,60 77.1,60.3 77.6,60.5 78.1,60.7 78.6,61 79.1,61.2 79.7,61.5 80.2,61.8 80.7,62 81.2,62.3 81.7,62.6 82.2,62.9 82.7,63.2 83.3,63.5 83.8,63.9 84.3,64.2 84.8,64.5 85.3,64.9 85.8,65.3 86.3,65.7 86.9,66.1 87.4,66.5 87.9,66.9 88.4,67.3 88.9,67.8 89.4,68.3 89.9,68.8 90.5,69.3 91,69.8 91.5,70.4 92,71 92.5,71.6 93,72.3 93.5,72.9 94.1,73.6 94.6,74.4 95.1,75.1 95.6,75.9 96.1,76.8 96.6,77.7 97.1,78.6 97.7,79.6 98.2,80.7 98.7,81.8 99.2,83 99.7,84.3 100.2,85.6 100.7,87 101.3,88.6 101.8,90.2 102.3,92" fill="none" stroke="#2563c9" stroke-width="2" stroke-linejoin="round"/><polyline points="133.5,4.5 133.9,5.6 134.4,6.6 134.9,7.5 135.4,8.4 135.9,9.2 136.4,10.1 136.9,10.8 137.4,11.6 137.9,12.3 138.4,13 138.9,13.6 139.3,14.2 139.8,14.8 140.3,15.4 140.8,15.9 141.3,16.4 141.8,17 142.3,17.4 142.8,17.9 143.3,18.4 143.8,18.8 144.3,19.2 144.7,19.6 145.2,20 145.7,20.4 146.2,20.8 146.7,21.1 147.2,21.5 147.7,21.8 148.2,22.1 148.7,22.4 149.2,22.7 149.7,23 150.1,23.3 150.6,23.6 151.1,23.9 151.6,24.1 152.1,24.4 152.6,24.6 153.1,24.9 153.6,25.1 154.1,25.3 154.6,25.6 155.1,25.8 155.5,26 156,26.2 156.5,26.4 157,26.6 157.5,26.8 158,27 158.5,27.2 159,27.4 159.5,27.5 160,27.7 160.5,27.9 160.9,28 161.4,28.2 161.9,28.4 162.4,28.5 162.9,28.7 163.4,28.8 163.9,29 164.4,29.1 164.9,29.3 165.4,29.4 165.9,29.5 166.3,29.7 166.8,29.8 167.3,29.9 167.8,30 168.3,30.2 168.8,30.3 169.3,30.4 169.8,30.5 170.3,30.6 170.8,30.7 171.3,30.8 171.7,30.9 172.2,31.1 172.7,31.2 173.2,31.3 173.7,31.4 174.2,31.5 174.7,31.6 175.2,31.6 175.7,31.7 176.2,31.8 176.7,31.9 177.1,32 177.6,32.1 178.1,32.2 178.6,32.3 179.1,32.4 179.6,32.4 180.1,32.5 180.6,32.6 181.1,32.7 181.6,32.8 182.1,32.8 182.5,32.9 183,33 183.5,33 184,33.1 184.5,33.2 185,33.3 185.5,33.3 186,33.4 186.5,33.5 187,33.5 187.5,33.6 187.9,33.7 188.4,33.7 188.9,33.8 189.4,33.8 189.9,33.9 190.4,34 190.9,34 191.4,34.1 191.9,34.1 192.4,34.2 192.9,34.3 193.3,34.3 193.8,34.4 194.3,34.4 194.8,34.5 195.3,34.5 195.8,34.6 196.3,34.6 196.8,34.7 197.3,34.7 197.8,34.8 198.3,34.8 198.7,34.9 199.2,34.9 199.7,35 200.2,35 200.7,35.1 201.2,35.1 201.7,35.2 202.2,35.2 202.7,35.2 203.2,35.3 203.7,35.3 204.1,35.4 204.6,35.4 205.1,35.5 205.6,35.5 206.1,35.5 206.6,35.6 207.1,35.6 207.6,35.7 208.1,35.7 208.6,35.7 209.1,35.8 209.5,35.8 210,35.9 210.5,35.9 211,35.9 211.5,36 212,36" fill="none" stroke="#2563c9" stroke-width="2" stroke-linejoin="round"/><text x="122" y="94" text-anchor="start" font-size="14" fill="#1f2530"><tspan font-style="italic">x</tspan> = 3</text><text x="148" y="18" text-anchor="start" font-size="14" fill="#2563c9">∞</text><text x="94" y="94" text-anchor="end" font-size="14" fill="#2563c9">−∞</text></svg>
:::

$\dfrac{1}{x}$ går mot 0 när $x$ går mot oändligheten. Grafen kommer allt närmare *x*-axeln:

::: figur
<svg viewBox="4 0 248 146" width="335" height="197" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="Grafen till y = 1/x för positiva x. Kurvan sjunker och kommer allt närmare x-axeln."><line x1="24" y1="122" x2="240" y2="122" stroke="#1f2530" stroke-width="1.4"/><polygon points="248,122 240,125.8 240,118.2" fill="#1f2530"/><line x1="30" y1="128" x2="30" y2="14" stroke="#1f2530" stroke-width="1.4"/><polygon points="30,6 33.8,14 26.2,14" fill="#1f2530"/><line x1="70" y1="119" x2="70" y2="125" stroke="#1f2530" stroke-width="1.1"/><text x="70" y="140" text-anchor="middle" font-size="14" fill="#1f2530">2</text><line x1="110" y1="119" x2="110" y2="125" stroke="#1f2530" stroke-width="1.1"/><text x="110" y="140" text-anchor="middle" font-size="14" fill="#1f2530">4</text><line x1="150" y1="119" x2="150" y2="125" stroke="#1f2530" stroke-width="1.1"/><text x="150" y="140" text-anchor="middle" font-size="14" fill="#1f2530">6</text><line x1="190" y1="119" x2="190" y2="125" stroke="#1f2530" stroke-width="1.1"/><text x="190" y="140" text-anchor="middle" font-size="14" fill="#1f2530">8</text><line x1="230" y1="119" x2="230" y2="125" stroke="#1f2530" stroke-width="1.1"/><text x="230" y="140" text-anchor="middle" font-size="14" fill="#1f2530">10</text><line x1="27" y1="72" x2="33" y2="72" stroke="#1f2530" stroke-width="1.1"/><text x="22" y="77" text-anchor="end" font-size="14" fill="#1f2530">1</text><line x1="27" y1="22" x2="33" y2="22" stroke="#1f2530" stroke-width="1.1"/><text x="22" y="27" text-anchor="end" font-size="14" fill="#1f2530">2</text><text x="242" y="113" text-anchor="middle" font-size="14" fill="#1f2530"><tspan font-style="italic">x</tspan></text><text x="40" y="16" text-anchor="start" font-size="14" fill="#1f2530"><tspan font-style="italic">y</tspan></text><polyline points="41.2,32.7 42.2,39.9 43.1,45.9 44.1,51.2 45.1,55.8 46.1,59.8 47,63.3 48,66.5 49,69.3 50,71.9 50.9,74.2 51.9,76.4 52.9,78.3 53.9,80.1 54.8,81.7 55.8,83.3 56.8,84.7 57.8,86 58.7,87.2 59.7,88.3 60.7,89.4 61.7,90.4 62.6,91.4 63.6,92.2 64.6,93.1 65.6,93.9 66.5,94.6 67.5,95.3 68.5,96 69.4,96.6 70.4,97.3 71.4,97.8 72.4,98.4 73.3,98.9 74.3,99.4 75.3,99.9 76.3,100.4 77.2,100.8 78.2,101.3 79.2,101.7 80.2,102.1 81.1,102.4 82.1,102.8 83.1,103.2 84.1,103.5 85,103.8 86,104.1 87,104.4 88,104.7 88.9,105 89.9,105.3 90.9,105.6 91.8,105.8 92.8,106.1 93.8,106.3 94.8,106.6 95.7,106.8 96.7,107 97.7,107.2 98.7,107.4 99.6,107.6 100.6,107.8 101.6,108 102.6,108.2 103.5,108.4 104.5,108.6 105.5,108.8 106.5,108.9 107.4,109.1 108.4,109.2 109.4,109.4 110.4,109.6 111.3,109.7 112.3,109.8 113.3,110 114.3,110.1 115.2,110.3 116.2,110.4 117.2,110.5 118.1,110.7 119.1,110.8 120.1,110.9 121.1,111 122,111.1 123,111.2 124,111.4 125,111.5 125.9,111.6 126.9,111.7 127.9,111.8 128.9,111.9 129.8,112 130.8,112.1 131.8,112.2 132.8,112.3 133.7,112.4 134.7,112.4 135.7,112.5 136.7,112.6 137.6,112.7 138.6,112.8 139.6,112.9 140.5,113 141.5,113 142.5,113.1 143.5,113.2 144.4,113.3 145.4,113.3 146.4,113.4 147.4,113.5 148.3,113.5 149.3,113.6 150.3,113.7 151.3,113.8 152.2,113.8 153.2,113.9 154.2,113.9 155.2,114 156.1,114.1 157.1,114.1 158.1,114.2 159.1,114.3 160,114.3 161,114.4 162,114.4 163,114.5 163.9,114.5 164.9,114.6 165.9,114.6 166.8,114.7 167.8,114.7 168.8,114.8 169.8,114.8 170.7,114.9 171.7,114.9 172.7,115 173.7,115 174.6,115.1 175.6,115.1 176.6,115.2 177.6,115.2 178.5,115.3 179.5,115.3 180.5,115.4 181.5,115.4 182.4,115.4 183.4,115.5 184.4,115.5 185.4,115.6 186.3,115.6 187.3,115.6 188.3,115.7 189.2,115.7 190.2,115.8 191.2,115.8 192.2,115.8 193.1,115.9 194.1,115.9 195.1,115.9 196.1,116 197,116 198,116 199,116.1 200,116.1 200.9,116.1 201.9,116.2 202.9,116.2 203.9,116.2 204.8,116.3 205.8,116.3 206.8,116.3 207.8,116.4 208.7,116.4 209.7,116.4 210.7,116.5 211.7,116.5 212.6,116.5 213.6,116.6 214.6,116.6 215.5,116.6 216.5,116.6 217.5,116.7 218.5,116.7 219.4,116.7 220.4,116.7 221.4,116.8 222.4,116.8 223.3,116.8 224.3,116.9 225.3,116.9 226.3,116.9 227.2,116.9 228.2,117 229.2,117 230.2,117 231.1,117 232.1,117.1 233.1,117.1 234.1,117.1 235,117.1 236,117.1" fill="none" stroke="#2563c9" stroke-width="2.2" stroke-linejoin="round"/><text x="98" y="58" text-anchor="start" font-size="14" fill="#2563c9"><tspan font-style="italic">y</tspan> =</text><text x="130" y="49" text-anchor="middle" font-size="14" fill="#2563c9">1</text><line x1="124" y1="53.5" x2="136" y2="53.5" stroke="#2563c9" stroke-width="1.2"/><text x="130" y="67" text-anchor="middle" font-size="14" fill="#2563c9"><tspan font-style="italic">x</tspan></text><text x="22" y="140" text-anchor="end" font-size="14" fill="#1f2530">0</text></svg>
:::

## Inför provet

- Kan du avgöra om ett uttryck är ett polynom och ange dess grad?
- Kan du beräkna värdet av ett polynom, även för negativa $x$?
- Kan du multiplicera polynom, och vet du vilken grad produkten får?
- Kan du förklara varför $x^n = a$ har olika många lösningar när $n$ är udda och när $n$
  är jämnt?
- Kan du lösa en polynomekvation genom att bryta ut $x$ eller byta variabel?
- Kan du förklara hur faktorer och nollställen hänger ihop, och bestämma ett polynom när
  du vet nollställena och ett värde till?
- Kan du de tre sätten att faktorisera, och vet du i vilken ordning du ska pröva dem?
- Kan du förklara varför bara faktorer får förkortas?
- Kan du ange för vilka $x$ ett rationellt uttryck inte är definierat, även när det är en
  kvot av två rationella uttryck?
- Kan du addera och subtrahera rationella uttryck med olika nämnare?
- Kan du multiplicera och dividera rationella uttryck?
- Kan du lösa en ekvation med rationella uttryck, och vet du varför lösningarna måste
  kontrolleras?
- Kan du bestämma ett gränsvärde genom insättning, genom förkortning och med tabeller?
- Kan du förklara varför ett uttryck kan ha ett gränsvärde där det inte är definierat?
- Kan du avgöra när gränsvärde saknas?
- Kan du bestämma ett gränsvärde när $x$ går mot oändligheten?
- Kan du använda GeoGebra för att förenkla, faktorisera, lösa ekvationer och bestämma
  gränsvärden, och vet du skillnaden mellan `Lös` och `NLös`?
