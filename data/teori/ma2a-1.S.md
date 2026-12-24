---
id: ma2a-1.S
title: Sammanfattning
course: Matematik nivå 2a
chapter: Algebra och andragradsekvationer
chapterNumber: 1
section: '1.S'
---

# Sammanfattning: Algebra och andragradsekvationer

Kapitlet började med uttryck, ekvationer och formler. Sedan har du multiplicerat
parenteser med kvadreringsreglerna och konjugatregeln, och använt reglerna
baklänges för att faktorisera. Du har löst andragradsekvationer på tre sätt:
genom att dra roten ur båda led, med nollproduktmetoden och med *pq*-formeln.
Till sist har du löst problem, beskrivit mönster och visat att något alltid
gäller.

## Begrepp att kunna

**Uttryck**

- **likadana termer**: termer med samma variabel och samma exponent, till exempel
  $3x$ och $-4x$. $x^2$ och $x$ är inte likadana termer.
- **utveckla**: skriva om ett uttryck utan parenteser, till exempel
  $(x + 5)^2 = x^2 + 10x + 25$.
- **kvadrera**: multiplicera något med sig självt.
- **mittentermen**, eller **den dubbla produkten**: termen $2ab$ i
  kvadreringsreglerna.
- **konjugat**: $a + b$ och $a - b$. De har samma termer, och bara tecknet mellan
  termerna skiljer.
- **faktorer**: det som multipliceras med varandra.
- **faktorisera**: skriva ett uttryck som en multiplikation, till exempel
  $x^2 - 6x = x(x - 6)$.

**Andragradsekvationer**

- **andragradsekvation**: en ekvation där $x^2$ är den högsta potensen av $x$.
- **dra roten ur**: gå från $x^2 = 49$ till $x = \pm\sqrt{49}$.
- **$\pm$**: läses ”plus minus”. $x = \pm 7$ betyder $x = 7$ och $x = -7$.
- **$x_1$ och $x_2$**: namnen på de två lösningarna.
- **normalform**: $x^2 + px + q = 0$. Talet framför $x$ är $p$, och talet utan $x$
  är $q$.
- **exakt svar**: ett svar som inte är avrundat, till exempel $x = \pm\sqrt{30}$.

**Mönster och resonemang**

- **delbart**: 8 är delbart med 2, eftersom $8 = 2 \cdot 4$ går att dela med 2 utan
  att något blir över.
- **motexempel**: ett exempel som visar att ett påstående är falskt.

## Regler och metoder

::: formel "Multiplicera parenteser"
- **Multiplicera in:** det som står framför gånger varje term.
  $x(x + 5) = x^2 + 5x$
- **Två parenteser:** varje term gånger varje term.
  $(x + 5)(x - 3) = x^2 - 3x + 5x - 15 = x^2 + 2x - 15$
- **Första kvadreringsregeln:** $(a + b)^2 = a^2 + 2ab + b^2$

  $(3x + 2)^2 = 9x^2 + 12x + 4$
- **Andra kvadreringsregeln:** $(a - b)^2 = a^2 - 2ab + b^2$

  $(x - 8)^2 = x^2 - 16x + 64$
- **Konjugatregeln:** $(a + b)(a - b) = a^2 - b^2$

  $(2x + 7)(2x - 7) = 4x^2 - 49$
:::

::: formel "Välj regel"
- **Likadana parenteser**, som $(x + 7)(x + 7) = (x + 7)^2$: en kvadreringsregel.
- **Samma termer men olika tecken**, som $(x + 7)(x - 7)$: konjugatregeln.
- **Annars**, som $(x + 7)(x - 2)$: varje term gånger varje term.
- **Huvudräkning:** $52 \cdot 48 = (50 + 2)(50 - 2) = 2\,500 - 4 = 2\,496$
:::

::: formel "Faktorisera"
1. **Bryt ut först** det som finns i alla termer:
   $10x^2 + 15x = 5x(2x + 3)$
2. **Se sedan om en regel passar** på det som står i parentesen:
   - Kvadrat minus kvadrat: $x^2 - 64 = (x + 8)(x - 8)$
   - Tre termer: $x^2 - 12x + 36 = (x - 6)^2$, eftersom den dubbla produkten
     $2 \cdot x \cdot 6 = 12x$ stämmer med mittentermen.
3. **Kontrollera** genom att multiplicera ihop igen.

**Båda stegen:** $3x^2 - 75 = 3(x^2 - 25) = 3(x + 5)(x - 5)$
:::

::: formel "Ekvationer med bråk"
- **Flera bråk:** multiplicera varje term med ett tal som alla nämnarna går att
  dela med. $\dfrac{x}{2} + \dfrac{x}{5} = 14$ multipliceras med 10, så blir det
  $5x + 2x = 140$ och $x = 20$.
- **$x$ i nämnaren:** multiplicera båda led med $x$. $\dfrac{20}{x} = 4$ blir
  $20 = 4x$, så $x = 5$.
- **Lösa ut ur en formel:** gör som i en ekvation. $K = 250 + 90n$ ger
  $n = \dfrac{K - 250}{90}$.
- **Formel med parentes:** dividera med hela parentesen. $2A = h(a + b)$ ger
  $h = \dfrac{2A}{a + b}$.
:::

::: formel "Välj metod för en andragradsekvation"
Titta på vilka termer som finns i ekvationen:

- **Ingen $x$-term**, som $3x^2 - 12 = 0$: dra roten ur båda led.
- **Inget tal utan $x$**, som $x^2 - 6x = 0$: nollproduktmetoden.
- **Alla tre termerna**, som $x^2 + 2x - 15 = 0$: *pq*-formeln.

*pq*-formeln fungerar alltid, men de andra metoderna går fortare när de passar.
:::

::: formel "Dra roten ur båda led"
Vi löser ekvationen $3x^2 - 12 = 0$:

1. Få $x^2$ ensamt. Addera 12: $3x^2 = 12$. Dividera med 3: $x^2 = 4$
2. Dra roten ur båda led: $x = \pm\sqrt{4}$, alltså $x = \pm 2$
3. Kontrollera: både $2^2$ och $(-2)^2$ är 4, och $3 \cdot 4 - 12 = 0$ stämmer.

**En parentes i kvadrat:** $(x - 3)^2 = 25$ ger $x - 3 = \pm 5$. Addera 3 i båda led.
Då blir $x_1 = 3 + 5 = 8$ och $x_2 = 3 - 5 = -2$.
:::

::: formel "Nollproduktmetoden"
Om $a \cdot b = 0$ så är $a = 0$ eller $b = 0$. Vi löser ekvationen $3x^2 = 12x$:

1. Samla alla termer i ett led. Subtrahera $12x$: $3x^2 - 12x = 0$
2. Faktorisera: $3x(x - 4) = 0$
3. Sätt varje faktor lika med 0: $3x = 0$ ger $x_1 = 0$, och $x - 4 = 0$ ger
   $x_2 = 4$
4. Kontrollera: $x = 0$ ger 0 i båda leden. $x = 4$ ger $3 \cdot 4^2 = 48$ och
   $12 \cdot 4 = 48$, som är lika.
:::

::: formel "*pq*-formeln"
Ekvationen $x^2 + px + q = 0$ har lösningarna

$$
x = -\dfrac{p}{2} \pm \sqrt{\left(\frac{p}{2}\right)^2 - q}
$$

Vi löser ekvationen $2x^2 - 8x - 10 = 0$:

1. Skriv på normalform. Dividera varje term med 2: $x^2 - 4x - 5 = 0$
2. Läs av med rätt tecken: $p = -4$ och $q = -5$
3. Sätt in i formeln:

$$
x = -\dfrac{-4}{2} \pm \sqrt{\left(\frac{-4}{2}\right)^2 - (-5)}
$$

4. Räkna ut talet under rottecknet och dra roten ur det:

$$
\begin{aligned}
x &= 2 \pm \sqrt{4 + 5} \\
x &= 2 \pm \sqrt{9} \\
x &= 2 \pm 3
\end{aligned}
$$

5. Räkna med plus och med minus: $x_1 = 2 + 3 = 5$ och $x_2 = 2 - 3 = -1$
6. Kontrollera: $x = 5$ ger $50 - 40 - 10 = 0$, och $x = -1$ ger
   $2 + 8 - 10 = 0$.
:::

::: formel "Hur många lösningar?"
Talet under rottecknet avgör:

- **Positivt:** två lösningar. $x^2 = 81$ ger $x = \pm 9$.
- **Noll:** en lösning. $x^2 + 8x + 16 = 0$ ger $x = -4 \pm \sqrt{0}$, alltså
  $x = -4$.
- **Negativt:** ingen lösning. $x^2 + 6x + 13 = 0$ ger $x = -3 \pm \sqrt{-4}$, och
  det går inte att dra roten ur ett negativt tal.
:::

::: formel "Lösa ett problem med en andragradsekvation"
En rektangel är 4 cm längre än den är bred. Arean är 60 cm².

1. **Bestäm vad $x$ står för.** Låt $x$ vara bredden i centimeter.
2. **Teckna uttryck.** Längden är $x + 4$ centimeter.
3. **Ställ upp ekvationen:** $x(x + 4) = 60$
4. **Lös ekvationen.** På normalform är den $x^2 + 4x - 60 = 0$, och lösningarna är
   $x_1 = 6$ och $x_2 = -10$.
5. **Jämför lösningarna med texten.** En bredd kan inte vara negativ, så $x = 6$.
   I andra problem passar båda.
6. **Kontrollera och svara:** $6 \cdot 10 = 60$. Rektangeln är 6 cm bred och 10 cm
   lång.

- **Omkretsen är given:** en bredd och en längd är hälften av omkretsen. Är hälften
  10 m och bredden $x$ m är längden $10 - x$ meter.
- **En lika bred kant runt om:** kanten finns på båda sidor, så bredden 8 m blir
  $8 + 2x$ meter.
:::

::: formel "Mönster och bevis"
- **Formel för ett mönster:** dela upp figuren i delar. En kvadrat med $n \cdot n$
  plattor och två rader med $n$ plattor ger $n^2 + 2n$.
- **Okänt figurnummer:** sätt in antalet. $n^2 + 2n = 80$ ger figur 8.
- **Heltal med en variabel:** ett jämnt tal är $2n$, ett udda tal är $2n + 1$, och
  heltal som följer på varandra är $n$, $n + 1$ och $n + 2$.
- **Visa att något alltid gäller:** räkna med variabeln och skriv om resultatet.
  Två udda tal efter varandra: $(2n + 1) + (2n + 3) = 4n + 4 = 4(n + 1)$, som alltid
  är delbart med 4.
- **Visa att något inte alltid gäller:** ett enda motexempel räcker.
:::

## Lätt att göra fel

- **Mittentermen saknas:** $(x + 5)^2$ är $x^2 + 10x + 25$, inte $x^2 + 25$.
- **Bara $x$ kvadreras:** $(3x)^2$ är $9x^2$, inte $3x^2$.
- **Minus framför en kvadrat:** $-(x - 1)^2$ är $-(x^2 - 2x + 1) = -x^2 + 2x - 1$.
  Alla termer byter tecken.
- **Plus mellan kvadraterna:** $x^2 + 49$ går inte att faktorisera.
- **Bara en lösning:** $x^2 = 49$ ger $x = \pm 7$, inte bara $x = 7$.
- **Roten dras för tidigt:** i $3x^2 = 12$ divideras båda led med 3 först.
- **Dividerat med $x$:** $x^2 = 6x$ har lösningarna 0 och 6. Dividerar du med $x$
  försvinner lösningen $x = 0$.
- **Inte 0 i högerledet:** nollproduktmetoden och *pq*-formeln fungerar bara när
  ena ledet är 0.
- **Fel tecken på $p$ och $q$:** i $x^2 - 4x - 5 = 0$ är $p = -4$ och $q = -5$.
- **Prövat några exempel:** det räcker inte för att visa att något alltid gäller.

## Figurer värda att minnas

Kvadraten med sidan $a + b$ består av fyra delar. Två av dem har arean $ab$:

::: figur
<svg viewBox="8 6 202 202" width="277" height="277" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, sans-serif" role="img" aria-label="En kvadrat med sidan a + b, delad i fyra delar. Delarna är en kvadrat med arean a i kvadrat, två lika stora rektanglar med arean a gånger b och en kvadrat med arean b i kvadrat."><rect x="34" y="32" width="112" height="112" fill="#dce9f7"/><rect x="146" y="32" width="58" height="112" fill="#f8e0c8"/><rect x="34" y="144" width="112" height="58" fill="#f8e0c8"/><rect x="146" y="144" width="58" height="58" fill="#dcecd6"/><rect x="34" y="32" width="170" height="170" fill="none" stroke="#1f2933" stroke-width="1.6"/><line x1="146" y1="32" x2="146" y2="202" stroke="#1f2933" stroke-width="1.6"/><line x1="34" y1="144" x2="204" y2="144" stroke="#1f2933" stroke-width="1.6"/><text x="90" y="24" font-size="14.5" text-anchor="middle" fill="#1f2933"><tspan font-style="italic">a</tspan></text><text x="175" y="24" font-size="14.5" text-anchor="middle" fill="#1f2933"><tspan font-style="italic">b</tspan></text><text x="20" y="94" font-size="14.5" text-anchor="middle" fill="#1f2933"><tspan font-style="italic">a</tspan></text><text x="20" y="179" font-size="14.5" text-anchor="middle" fill="#1f2933"><tspan font-style="italic">b</tspan></text><text x="90" y="94" font-size="14.5" text-anchor="middle" fill="#1f5fa8"><tspan font-style="italic">a</tspan><tspan font-size="12" dy="-5">2</tspan></text><text x="175" y="94" font-size="14.5" text-anchor="middle" fill="#b8480f"><tspan font-style="italic">ab</tspan></text><text x="90" y="179" font-size="14.5" text-anchor="middle" fill="#b8480f"><tspan font-style="italic">ab</tspan></text><text x="175" y="179" font-size="14.5" text-anchor="middle" fill="#2f6b2f"><tspan font-style="italic">b</tspan><tspan font-size="12" dy="-5">2</tspan></text></svg>

$(a + b)^2 = a^2 + 2ab + b^2$
:::

Klipp bort en liten kvadrat ur en stor och flytta en av delarna:

::: figur
<svg viewBox="-14 6 246 338" width="332" height="456" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, sans-serif" role="img" aria-label="Överst en kvadrat med sidan a där en mindre kvadrat med sidan b är borttagen i ett hörn. Resten är delad i två rektanglar, en blå och en orange. Underst ligger samma två rektanglar bredvid varandra och bildar en rektangel med bredden a + b och höjden a − b."><rect x="40" y="32" width="130" height="82" fill="#dce9f7"/><rect x="40" y="114" width="82" height="48" fill="#f8e0c8"/><path d="M40,32 h130 v82 h-48 v48 h-82 Z" fill="none" stroke="#1f2933" stroke-width="1.6" stroke-linejoin="round"/><line x1="40" y1="114" x2="122" y2="114" stroke="#1f2933" stroke-width="1.3"/><line x1="170" y1="114" x2="170" y2="162" stroke="#7a8592" stroke-width="1.3" stroke-dasharray="5 4"/><line x1="122" y1="162" x2="170" y2="162" stroke="#7a8592" stroke-width="1.3" stroke-dasharray="5 4"/><text x="105" y="24" font-size="14.5" text-anchor="middle" fill="#1f2933"><tspan font-style="italic">a</tspan></text><text x="24" y="103" font-size="14.5" text-anchor="middle" fill="#1f2933"><tspan font-style="italic">a</tspan></text><text x="146" y="144" font-size="14.5" text-anchor="middle" fill="#5b6672"><tspan font-style="italic">b</tspan><tspan font-size="12" dy="-5">2</tspan></text><text x="183" y="144" font-size="14.5" text-anchor="middle" fill="#1f2933"><tspan font-style="italic">b</tspan></text><text x="146" y="181" font-size="14.5" text-anchor="middle" fill="#1f2933"><tspan font-style="italic">b</tspan></text><line x1="105" y1="192" x2="105" y2="211" stroke="#1f2933" stroke-width="2"/><polygon points="99,210 111,210 105,220" fill="#1f2933"/><rect x="40" y="256" width="130" height="82" fill="#dce9f7"/><rect x="170" y="256" width="48" height="82" fill="#f8e0c8"/><rect x="40" y="256" width="178" height="82" fill="none" stroke="#1f2933" stroke-width="1.6"/><line x1="170" y1="256" x2="170" y2="338" stroke="#1f2933" stroke-width="1.3"/><text x="105" y="247" font-size="14.5" text-anchor="middle" fill="#1f2933"><tspan font-style="italic">a</tspan></text><text x="194" y="247" font-size="14.5" text-anchor="middle" fill="#1f2933"><tspan font-style="italic">b</tspan></text><text x="32" y="303" font-size="14.5" text-anchor="end" fill="#1f2933"><tspan font-style="italic">a</tspan> − <tspan font-style="italic">b</tspan></text></svg>

$a^2 - b^2 = (a + b)(a - b)$
:::

En gång som är $x$ m bred finns på båda sidor om bassängen:

::: figur
<svg viewBox="0 2 276 194" width="317" height="223" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, sans-serif" role="img" aria-label="Bassängen och gången uppifrån. Hela ytan är 12 + 2x meter lång och 8 + 2x meter bred."><rect x="64" y="36" width="208" height="156" fill="#eadfc9" stroke="#1f2933" stroke-width="1.8"/><path d="M77 36V192M90 36V192M103 36V192M116 36V192M129 36V192M142 36V192M155 36V192M168 36V192M181 36V192M194 36V192M207 36V192M220 36V192M233 36V192M246 36V192M259 36V192M64 49H272M64 62H272M64 75H272M64 88H272M64 101H272M64 114H272M64 127H272M64 140H272M64 153H272M64 166H272M64 179H272" stroke="#d3c3a4" stroke-width="0.7" fill="none"/><rect x="90" y="62" width="156" height="104" fill="#bfdcf0" stroke="#1f2933" stroke-width="1.8"/><path d="M202 78q5 -4 10 0t10 0M216 106q5 -4 10 0t10 0M182 134q5 -4 10 0t10 0M212 150q5 -4 10 0t10 0" stroke="#7fb2d6" stroke-width="1.6" fill="none" stroke-linecap="round"/><line x1="97" y1="154" x2="239" y2="154" stroke="#1f2933" stroke-width="1.4"/><polygon points="90,154 97,150.6 97,157.4" fill="#1f2933"/><polygon points="246,154 239,150.6 239,157.4" fill="#1f2933"/><text x="168" y="148" font-size="17" text-anchor="middle" fill="#1f2933">12 m</text><line x1="101" y1="69" x2="101" y2="159" stroke="#1f2933" stroke-width="1.4"/><polygon points="101,62 97.6,69 104.4,69" fill="#1f2933"/><polygon points="101,166 97.6,159 104.4,159" fill="#1f2933"/><text x="109" y="112" font-size="17" text-anchor="start" fill="#1f2933">8 m</text><text x="178" y="96" font-size="17" text-anchor="middle" fill="#1f2933">Bassäng</text><line x1="168" y1="43" x2="168" y2="55" stroke="#b8480f" stroke-width="1.4"/><polygon points="168,36 164.6,43 171.4,43" fill="#b8480f"/><polygon points="168,62 164.6,55 171.4,55" fill="#b8480f"/><text x="174" y="55" font-size="17" text-anchor="start" fill="#b8480f"><tspan font-style="italic">x</tspan></text><line x1="168" y1="173" x2="168" y2="185" stroke="#b8480f" stroke-width="1.4"/><polygon points="168,166 164.6,173 171.4,173" fill="#b8480f"/><polygon points="168,192 164.6,185 171.4,185" fill="#b8480f"/><text x="174" y="185" font-size="17" text-anchor="start" fill="#b8480f"><tspan font-style="italic">x</tspan></text><line x1="71" y1="114" x2="83" y2="114" stroke="#b8480f" stroke-width="1.4"/><polygon points="64,114 71,110.6 71,117.4" fill="#b8480f"/><polygon points="90,114 83,110.6 83,117.4" fill="#b8480f"/><text x="77" y="108" font-size="17" text-anchor="middle" fill="#b8480f"><tspan font-style="italic">x</tspan></text><line x1="253" y1="114" x2="265" y2="114" stroke="#b8480f" stroke-width="1.4"/><polygon points="246,114 253,110.6 253,117.4" fill="#b8480f"/><polygon points="272,114 265,110.6 265,117.4" fill="#b8480f"/><text x="259" y="108" font-size="17" text-anchor="middle" fill="#b8480f"><tspan font-style="italic">x</tspan></text><line x1="71" y1="26" x2="265" y2="26" stroke="#1f2933" stroke-width="1.4"/><polygon points="64,26 71,22.6 71,29.4" fill="#1f2933"/><polygon points="272,26 265,22.6 265,29.4" fill="#1f2933"/><text x="168" y="19" font-size="17" text-anchor="middle" fill="#1f2933">12 + 2<tspan font-style="italic">x</tspan></text><line x1="54" y1="43" x2="54" y2="185" stroke="#1f2933" stroke-width="1.4"/><polygon points="54,36 50.6,43 57.4,43" fill="#1f2933"/><polygon points="54,192 50.6,185 57.4,185" fill="#1f2933"/><text x="47" y="120" font-size="17" text-anchor="end" fill="#1f2933">8 + 2<tspan font-style="italic">x</tspan></text></svg>

Hela ytan är $8 + 2x$ meter bred och $12 + 2x$ meter lång.
:::

## Inför provet

- Kan du multiplicera in, slå ihop likadana termer och lösa ekvationer med
  parenteser och bråk?
- Kan du lösa ut en variabel ur en formel, även när formeln har en parentes?
- Kan du multiplicera två parenteser med varandra?
- Kan du använda kvadreringsreglerna och konjugatregeln, även med minus framför?
- Kan du räkna ut till exempel $52 \cdot 48$ i huvudet?
- Kan du faktorisera så långt det går?
- Kan du lösa en ekvation som $3x^2 - 12 = 0$, och förklara varför den har två
  lösningar?
- Kan du lösa en ekvation med nollproduktmetoden?
- Kan du skriva en ekvation på normalform och lösa den med *pq*-formeln?
- Kan du se om en ekvation har två, en eller ingen lösning?
- Kan du välja den metod som passar bäst?
- Kan du ställa upp en andragradsekvation ur en text och avgöra vilka lösningar som
  passar?
- Kan du skriva en formel för ett mönster och ta reda på vilken figur som har ett
  visst antal delar?
- Kan du visa att något gäller för alla heltal, eller hitta ett motexempel?
