---
id: ma1a-3.1
title: 'Formler i arbetslivet: sätta in värden'
course: Matematik nivå 1a
chapter: Formler och ekvationer
chapterNumber: 3
section: '3.1'
---

# Formler i arbetslivet: sätta in värden

Elektrikern räknar ut vad ett jobb kostar, kocken hur länge steken ska stå i
ugnen och sjuksköterskan hur mycket vätska en patient behöver. Ofta finns
det en **formel** som visar hur man ska räkna. En formel är en regel som är
skriven med bokstäver, tal och räknetecken. Samma formel går att använda om
och om igen, med nya värden varje gång.

## Variabler och formler

Ett taxibolag tar 49 kr i startavgift och 13 kr per kilometer. Priset för
en resa kan skrivas som en formel:

::: figur
<svg viewBox="0 0 320 134" width="432" height="181" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, sans-serif" role="img" aria-label="Formeln K = 49 + 13 · s. K är priset, 49 är startavgiften, 13 är priset per kilometer och s är antalet kilometer."><text x="36" y="78" font-size="27" text-anchor="middle" fill="#b8480f"><tspan font-style="italic">K</tspan></text><text x="74" y="78" font-size="27" text-anchor="middle" fill="#1f2933">=</text><text x="116" y="78" font-size="27" text-anchor="middle" fill="#1f5fa8">49</text><text x="156" y="78" font-size="27" text-anchor="middle" fill="#1f2933">+</text><text x="196" y="78" font-size="27" text-anchor="middle" fill="#1f5fa8">13</text><text x="228" y="78" font-size="27" text-anchor="middle" fill="#1f2933">·</text><text x="262" y="78" font-size="27" text-anchor="middle" fill="#b8480f"><tspan font-style="italic">s</tspan></text><line x1="116" y1="30" x2="116" y2="52" stroke="#1f5fa8" stroke-width="1.4"/><text x="116" y="22" font-size="15" text-anchor="middle" fill="#1f5fa8">startavgift</text><line x1="262" y1="30" x2="262" y2="56" stroke="#b8480f" stroke-width="1.4"/><text x="258" y="22" font-size="15" text-anchor="middle" fill="#b8480f">antal kilometer</text><line x1="36" y1="88" x2="36" y2="108" stroke="#b8480f" stroke-width="1.4"/><text x="36" y="124" font-size="15" text-anchor="middle" fill="#b8480f">priset</text><line x1="196" y1="88" x2="196" y2="108" stroke="#1f5fa8" stroke-width="1.4"/><text x="196" y="124" font-size="15" text-anchor="middle" fill="#1f5fa8">pris per kilometer</text></svg>

Formeln för taxiresan. Bokstäverna är variabler, och talen är samma för alla resor.
:::

Bokstäverna kallas **variabler**, eftersom deras värden kan variera. Här är
$K$ priset i kronor och $s$ antalet kilometer. Talen 49 och 13 är däremot
samma för alla resor:

- 49 kr betalar man en gång, hur lång resan än är.
- 13 kr betalar man för varje kilometer. En resa som är 1 km längre blir
  alltså 13 kr dyrare.

En formel går bara att använda om man vet vad bokstäverna betyder. Därför
står det alltid en förklaring intill formeln, med enheterna.

::: formel "Sätta in värden i en formel"
1. Byt ut varje variabel mot sitt värde.
2. Räkna i rätt ordning: parenteser först, sedan potenser, sedan
   multiplikation och division, sist addition och subtraktion.
3. Skriv svaret med rätt enhet.
:::

Mellan ett tal och en bokstav skrivs ofta inget multiplikationstecken:
$13s$ betyder $13 \cdot s$. När bokstaven byts ut mot ett tal måste tecknet
skrivas ut. Med $s = 12$ blir $13s$ alltså $13 \cdot 12$, inte 1 312.

::: exempel "Exempel 1 — Sätt in i formeln (Grund)"
hjälpmedel: räknare
::: variant standard
**Ett taxibolag räknar ut priset för en resa med formeln $K = 49 + 13 \cdot s$, där $K$ är priset i kronor, 49 kr är startavgiften, 13 kr är priset per kilometer och $s$ är antalet kilometer. Vad kostar en resa på 12 km?**

::: handskrift
typ: ma1a-formel
variant: standard
:::

::: textlosning
Vi byter ut $s$ mot 12 i formeln. Multiplikationen räknas före additionen:

$$
K = 49 + 13 \cdot 12 = 49 + 156 = 205
$$

**Svar:** 205 kr
:::
:::

::: variant barn
**Fritidsgården hyr en buss med förare till en utflykt. Priset räknas ut med formeln $K = 1\,800 + 30 \cdot s$, där $K$ är priset i kronor, 1 800 kr är grundavgiften, 30 kr är priset per kilometer och $s$ är antalet kilometer. Utflykten är 85 km tur och retur. Vad kostar bussen?**

::: handskrift
typ: ma1a-formel
variant: barn
:::

::: textlosning
Vi byter ut $s$ mot 85 i formeln. Multiplikationen räknas före additionen:

$$
K = 1\,800 + 30 \cdot 85 = 1\,800 + 2\,550 = 4\,350
$$

**Svar:** 4 350 kr
:::
:::

::: variant bygg
**En firma hyr ut en minigrävare med förare. Priset räknas ut med formeln $K = 1\,200 + 850 \cdot t$, där $K$ är priset i kronor, 1 200 kr är avgiften för transporten, 850 kr är priset per timme och $t$ är antalet timmar. Vad kostar 6 timmars grävning?**

::: handskrift
typ: ma1a-formel
variant: bygg
:::

::: textlosning
Vi byter ut $t$ mot 6 i formeln. Multiplikationen räknas före additionen:

$$
K = 1\,200 + 850 \cdot 6 = 1\,200 + 5\,100 = 6\,300
$$

**Svar:** 6 300 kr
:::
:::

::: variant el
**En elfirma räknar ut priset för ett jobb med formeln $K = 495 + 640 \cdot t$, där $K$ är priset i kronor, 495 kr är framkörningsavgiften, 640 kr är priset per timme och $t$ är antalet timmar. Vad kostar ett jobb som tar 4 timmar?**

::: handskrift
typ: ma1a-formel
variant: el
:::

::: textlosning
Vi byter ut $t$ mot 4 i formeln. Multiplikationen räknas före additionen:

$$
K = 495 + 640 \cdot 4 = 495 + 2\,560 = 3\,055
$$

**Svar:** 3 055 kr
:::
:::

::: variant fordon
**En bilverkstad räknar ut priset för en reparation med formeln $K = 250 + 1\,050 \cdot t$, där $K$ är priset i kronor, 250 kr är en fast avgift för förbrukningsmaterial, 1 050 kr är priset per timme och $t$ är antalet timmar. Vad kostar en reparation som tar 3 timmar?**

::: handskrift
typ: ma1a-formel
variant: fordon
:::

::: textlosning
Vi byter ut $t$ mot 3 i formeln. Multiplikationen räknas före additionen:

$$
K = 250 + 1\,050 \cdot 3 = 250 + 3\,150 = 3\,400
$$

**Svar:** 3 400 kr
:::
:::

::: variant frisor
**En salong räknar ut priset för en färgning med formeln $K = 795 + 2 \cdot m$, där $K$ är priset i kronor, 795 kr är priset för arbetet, 2 kr är priset per gram färg och $m$ är antalet gram färg. Vad kostar en färgning där det går åt 60 g färg?**

::: handskrift
typ: ma1a-formel
variant: frisor
:::

::: textlosning
Vi byter ut $m$ mot 60 i formeln. Multiplikationen räknas före additionen:

$$
K = 795 + 2 \cdot 60 = 795 + 120 = 915
$$

**Svar:** 915 kr
:::
:::

::: variant handel
**En säljare i en elektronikbutik får provision, alltså extra lön för det hen säljer. Lönen för en dag räknas ut med formeln $L = 1\,150 + 45 \cdot n$, där $L$ är lönen i kronor, 1 150 kr är den fasta lönen, 45 kr är provisionen per såld försäkring och $n$ är antalet sålda försäkringar. Vilken lön får säljaren en dag med 14 sålda försäkringar?**

::: handskrift
typ: ma1a-formel
variant: handel
:::

::: textlosning
Vi byter ut $n$ mot 14 i formeln. Multiplikationen räknas före additionen:

$$
L = 1\,150 + 45 \cdot 14 = 1\,150 + 630 = 1\,780
$$

**Svar:** 1 780 kr
:::
:::

::: variant hotell
**Ett konferenshotell räknar ut priset för en dagkonferens med formeln $K = 2\,500 + 395 \cdot n$, där $K$ är priset i kronor, 2 500 kr är hyran för lokalen, 395 kr är priset per deltagare och $n$ är antalet deltagare. Vad kostar konferensen för 24 deltagare?**

::: handskrift
typ: ma1a-formel
variant: hotell
:::

::: textlosning
Vi byter ut $n$ mot 24 i formeln. Multiplikationen räknas före additionen:

$$
K = 2\,500 + 395 \cdot 24 = 2\,500 + 9\,480 = 11\,980
$$

**Svar:** 11 980 kr
:::
:::

::: variant industri
**Tiden för att tillverka en order i en maskin räknas ut med formeln $T = 45 + 3 \cdot n$, där $T$ är tiden i minuter, 45 minuter är tiden för att ställa in maskinen, 3 minuter är tiden per detalj och $n$ är antalet detaljer. Hur lång tid tar en order på 65 detaljer?**

::: handskrift
typ: ma1a-formel
variant: industri
:::

::: textlosning
Vi byter ut $n$ mot 65 i formeln. Multiplikationen räknas före additionen:

$$
T = 45 + 3 \cdot 65 = 45 + 195 = 240
$$

**Svar:** 240 minuter
:::
:::

::: variant natur
**En lantbrukare hyr in en traktor med förare. Priset räknas ut med formeln $K = 800 + 950 \cdot t$, där $K$ är priset i kronor, 800 kr är framkörningsavgiften, 950 kr är priset per timme och $t$ är antalet timmar. Vad kostar ett jobb som tar 4 timmar?**

::: handskrift
typ: ma1a-formel
variant: natur
:::

::: textlosning
Vi byter ut $t$ mot 4 i formeln. Multiplikationen räknas före additionen:

$$
K = 800 + 950 \cdot 4 = 800 + 3\,800 = 4\,600
$$

**Svar:** 4 600 kr
:::
:::

::: variant restaurang
**En cateringfirma räknar ut priset för en buffé med formeln $K = 1\,500 + 185 \cdot n$, där $K$ är priset i kronor, 1 500 kr är avgiften för leverans och uppdukning, 185 kr är priset per gäst och $n$ är antalet gäster. Vad kostar buffén för 40 gäster?**

::: handskrift
typ: ma1a-formel
variant: restaurang
:::

::: textlosning
Vi byter ut $n$ mot 40 i formeln. Multiplikationen räknas före additionen:

$$
K = 1\,500 + 185 \cdot 40 = 1\,500 + 7\,400 = 8\,900
$$

**Svar:** 8 900 kr
:::
:::

::: variant vvs
**En rörfirma räknar ut priset för ett jobb med formeln $K = 595 + 720 \cdot t$, där $K$ är priset i kronor, 595 kr är framkörningsavgiften, 720 kr är priset per timme och $t$ är antalet timmar. Vad kostar ett jobb som tar 3 timmar?**

::: handskrift
typ: ma1a-formel
variant: vvs
:::

::: textlosning
Vi byter ut $t$ mot 3 i formeln. Multiplikationen räknas före additionen:

$$
K = 595 + 720 \cdot 3 = 595 + 2\,160 = 2\,755
$$

**Svar:** 2 755 kr
:::
:::

::: variant vard
**Ett barn som väger mer än 20 kg behöver per dygn ungefär den mängd vätska som formeln $V = 1\,500 + 20 \cdot x$ ger. Här är $V$ mängden vätska i milliliter, 1 500 ml är behovet vid 20 kg, 20 ml är tillägget per kilogram över 20 kg och $x$ är antalet kilogram över 20 kg. Ett barn väger 35 kg, alltså 15 kg över 20 kg. Hur mycket vätska behöver barnet per dygn?**

::: handskrift
typ: ma1a-formel
variant: vard
:::

::: textlosning
Vi byter ut $x$ mot 15 i formeln. Multiplikationen räknas före additionen:

$$
V = 1\,500 + 20 \cdot 15 = 1\,500 + 300 = 1\,800
$$

**Svar:** 1 800 ml
:::
:::
:::

## Formler med negativa tal

I USA mäts temperaturen i grader Fahrenheit (°F). Formeln
$F = 1{,}8 \cdot C + 32$ gör om grader Celsius till grader Fahrenheit.
Den fungerar också för minusgrader. Ett negativt tal sätts in inom
parentes, så att multiplikationstecknet och minustecknet inte står direkt
intill varandra: $1{,}8 \cdot (-10)$.

::: exempel "Exempel 2 — Celsius till Fahrenheit (Grund)"
hjälpmedel: utan
**Temperaturen i grader Fahrenheit räknas ut med formeln $F = 1{,}8 \cdot C + 32$, där $F$ är temperaturen i grader Fahrenheit och $C$ är temperaturen i grader Celsius. Vad blir temperaturen i grader Fahrenheit?<br>a)&nbsp;25 °C&emsp;&emsp;b)&nbsp;−10 °C**

::: handskrift
typ: ma1a-fahrenheit
:::

::: textlosning
**a)** Vi byter ut $C$ mot 25:

$$
F = 1{,}8 \cdot 25 + 32 = 45 + 32 = 77
$$

**Svar:** 77 °F

**b)** Vi byter ut $C$ mot −10 och skriver talet inom parentes. Olika tecken ger ett negativt svar, så $1{,}8 \cdot (-10) = -18$:

$$
F = 1{,}8 \cdot (-10) + 32 = -18 + 32 = 14
$$

**Svar:** 14 °F
:::
:::

## Formler med flera variabler

En formel kan ha flera variabler. Då byter vi ut alla variabler mot sina
värden innan vi börjar räkna.

::: exempel "Exempel 3 — Hyrbilen (Mellan)"
hjälpmedel: utan
**En biluthyrare räknar ut priset med formeln $K = 450 \cdot d + 2{,}5 \cdot s$, där $K$ är priset i kronor, $d$ är antalet dygn och $s$ är antalet körda kilometer. Vad kostar det att hyra bilen i 3 dygn och köra 240 km?**

::: handskrift
typ: ma1a-hyrbil
:::

::: textlosning
Vi byter ut $d$ mot 3 och $s$ mot 240. Båda multiplikationerna räknas före additionen:

$$
K = 450 \cdot 3 + 2{,}5 \cdot 240 = 1\,350 + 600 = 1\,950
$$

**Svar:** 1 950 kr
:::
:::

## Formler med parenteser, bråkstreck och potenser

I många formler räcker det inte med multiplikation och addition. Då
är det extra viktigt att räkna i rätt ordning:

- Räkna ut det som står i en parentes först.
- Räkna ut hela täljaren innan du dividerar med nämnaren.
- En exponent hör bara till det som står närmast före den. I $4 \cdot s^2$
  är det bara $s$ som ska multipliceras med sig själv, inte fyran.

::: exempel "Exempel 4 — Tomten och golvet (Mellan)"
hjälpmedel: utan
**a) Arean av tomten i figuren räknas ut med formeln $A = \dfrac{(a + b) \cdot h}{2}$, där $A$ är arean i kvadratmeter och $a$, $b$ och $h$ är måtten i figuren, i meter. Beräkna arean när $a = 30$, $b = 20$ och $h = 18$.<br>b) Ett kvadratiskt golv ska få plattor som är 50 cm × 50 cm. Antalet plattor räknas ut med formeln $n = 4 \cdot s^2$, där $n$ är antalet plattor och $s$ är golvets sida i meter. Hur många plattor behövs när $s = 5$?**

::: figur
<svg viewBox="0 0 278 194" width="361" height="252" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, sans-serif" role="img" aria-label="En tomt med fyra sidor. Den nedre sidan a och den övre sidan b är parallella. Avståndet h mellan dem är markerat med en streckad linje."><polygon points="34,160 244,160 202,34 62,34" fill="#dcebc8" stroke="#5c7f35" stroke-width="2" stroke-linejoin="round"/><line x1="120" y1="35" x2="120" y2="159" stroke="#1f2933" stroke-width="1.4" stroke-dasharray="5 4"/><path d="M120 149h11v11" fill="none" stroke="#1f2933" stroke-width="1.3"/><text x="132" y="24" font-size="18" text-anchor="middle" fill="#1f2933"><tspan font-style="italic">b</tspan></text><text x="139" y="183" font-size="18" text-anchor="middle" fill="#1f2933"><tspan font-style="italic">a</tspan></text><text x="133" y="102" font-size="18" text-anchor="middle" fill="#1f2933"><tspan font-style="italic">h</tspan></text></svg>
:::

::: handskrift
typ: ma1a-formelbrak
:::

::: textlosning
**a)** Vi räknar först ut parentesen, sedan resten av täljaren och sist divisionen:

$$
A = \dfrac{(30 + 20) \cdot 18}{2} = \dfrac{50 \cdot 18}{2} = \dfrac{900}{2} = 450
$$

**Svar:** $450\ \mathrm{m}^2$

**b)** Potensen räknas före multiplikationen:

$$
n = 4 \cdot 5^2 = 4 \cdot 25 = 100
$$

**Svar:** 100 plattor
:::
:::

::: sammanfattning "Sammanfattning"
::: sampunkt "Formel"
- En regel som visar hur man räknar ut något.
- Bokstäverna är **variabler**: deras värden kan variera.
- Intill formeln står vad bokstäverna betyder, med enheter.
:::

::: sampunkt "Sätta in"
- Byt ut varje variabel mot sitt värde.
- $13s$ betyder $13 \cdot s$. Skriv ut tecknet när du sätter in.
- Negativa tal inom parentes: $1{,}8 \cdot (-10)$.
:::

::: sampunkt "Räkna i rätt ordning"
- Parenteser, potenser, sedan gånger och delat med, sist plus och minus.
- $49 + 13 \cdot 12 = 49 + 156 = 205$
- $4 \cdot 5^2 = 4 \cdot 25 = 100$
:::

::: sampunkt "Bråkstreck och svar"
- Räkna ut hela täljaren innan du dividerar.
- Skriv svaret med rätt enhet.
- Är svaret rimligt? Jämför med det du vet om situationen.
:::
:::
