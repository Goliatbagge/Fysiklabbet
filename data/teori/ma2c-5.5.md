---
id: ma2c-5.5
title: Tillämpningar av logaritmer
course: Matematik nivå 2c
chapter: Logaritmer
chapterNumber: 5
section: '5.5'
---

# Tillämpningar av logaritmer

När något växer eller minskar exponentiellt vill vi ofta veta **hur lång tid**
det tar att nå ett visst värde. Tiden står då i exponenten. Tidigare löste vi
sådana ekvationer grafiskt. Med tredje logaritmlagen kan vi i stället räkna ut
tiden.

Logaritmer används också i skalor för tal som är väldigt olika stora. I slutet
av avsnittet ser vi hur det fungerar för pH-skalan.

## Räkna ut tiden

::: formel "Exponentiell förändring"
$$
y = C \cdot a^x
$$

- *y* = värdet efter $x$ förändringar
- *C* = startvärdet
- *a* = förändringsfaktorn
- *x* = antalet förändringar, ofta tiden
:::

::: tips "Så räknar du ut tiden"
1. **Ställ upp ekvationen** $y = C \cdot a^x$ med värdena i uppgiften.
2. **Lös ut potensen** genom att dividera båda led med $C$.
3. **Logaritmera båda led** och flytta ner exponenten med tredje
   logaritmlagen, $\lg a^x = x \cdot \lg a$.
4. **Lös ut $x$** och tolka svaret: vad betyder det i uppgiften?
:::

::: exempel "Exempel 1 — Sparkontot (Mellan)"
hjälpmedel: räknare
**Du sätter in 10 000 kr på ett konto med årsräntan 2,3 %. Räntan betalas ut i slutet av varje år. Efter hur många år finns det för första gången mer än 12 000 kr på kontot?**

::: handskrift
typ: sparkontot
:::

::: textlosning
Beloppet ökar med lika många procent varje år, så vi använder formeln för
exponentiell förändring:

$$
y = C \cdot a^x
$$

En ökning med 2,3 % ger förändringsfaktorn $1 + 0{,}023 = 1{,}023$:

$$
\left[ \begin{array}{l}
y = 12\,000 \\
C = 10\,000 \\
a = 1{,}023
\end{array} \right]
$$

Insättning i formeln ger

$$
12\,000 = 10\,000 \cdot 1{,}023^x
$$

Vi dividerar båda led med 10 000:

$$
\frac{12\,000}{\boldsymbol{10\,000}} = \frac{10\,000 \cdot 1{,}023^x}{\boldsymbol{10\,000}}
$$

$$
1{,}2 = 1{,}023^x
$$

Nu står potensen ensam, och vi logaritmerar båda led:

$$
\lg 1{,}2 = \lg 1{,}023^x
$$

Tredje logaritmlagen flyttar ner exponenten:

$$
\lg 1{,}2 = x \cdot \lg 1{,}023
$$

Vi dividerar båda led med $\lg 1{,}023$:

$$
\frac{\lg 1{,}2}{\boldsymbol{\lg 1{,}023}} = \frac{x \cdot \lg 1{,}023}{\boldsymbol{\lg 1{,}023}}
$$

$$
x = \frac{\lg 1{,}2}{\lg 1{,}023} = 8{,}017\ldots
$$

Vad betyder $8{,}017\ldots$ år? Räntan betalas bara ut en gång om året, så beloppet
ändras först när ett helt år har gått. Vi kontrollerar beloppet året före och året efter:

$$
\text{Efter 8 år:} \quad 10\,000 \cdot 1{,}023^8 \approx 11\,995\ \mathrm{kr}
$$

$$
\text{Efter 9 år:} \quad 10\,000 \cdot 1{,}023^9 \approx 12\,271\ \mathrm{kr}
$$

Efter 8 år är beloppet alltså fortfarande lite för litet.

Även om $8{,}017\ldots$ ligger mycket närmare 8 än 9 är det alltså 9 som är rätt svar.

**Svar:** Efter 9 år
:::
:::

Förändringen behöver inte ske per år. När ett radioaktivt ämne sönderfaller
är det praktiskt att räkna i **halveringstider**. Halveringstiden är den tid
det tar tills hälften av ämnet är kvar. Efter en halveringstid är halva mängden
kvar, efter två halveringstider en fjärdedel och så vidare. Förändringsfaktorn
är alltså 0,5 per halveringstid.

::: exempel "Exempel 2 — Hur gammal är träbiten? (Avancerad)"
hjälpmedel: räknare
**Allt levande innehåller en liten mängd av det radioaktiva ämnet kol-14. När ett träd dör tar det inte upp mer kol-14, och mängden minskar sedan med halveringstiden 5 730 år. I en gammal träbit är 70 % av mängden kol-14 kvar. Hur länge sedan är det trädet dog?**

::: handskrift
typ: kolfjorton
:::

::: textlosning
Vi låter $x$ vara antalet halveringstider som har gått sedan trädet dog. För
varje halveringstid halveras mängden, så förändringsfaktorn är 0,5:

$$
y = C \cdot 0{,}5^x
$$

Startmängden $C$ är okänd, men 70 % av den är kvar. Då är $y = 0{,}70C$:

$$
0{,}70C = C \cdot 0{,}5^x
$$

Vi dividerar båda led med $C$, så att startmängden försvinner:

$$
\frac{0{,}70C}{\boldsymbol{C}} = \frac{C \cdot 0{,}5^x}{\boldsymbol{C}}
$$

$$
0{,}70 = 0{,}5^x
$$

Vi logaritmerar båda led:

$$
\lg 0{,}70 = \lg 0{,}5^x
$$

Tredje logaritmlagen flyttar ner exponenten:

$$
\lg 0{,}70 = x \cdot \lg 0{,}5
$$

Vi dividerar båda led med $\lg 0{,}5$:

$$
\frac{\lg 0{,}70}{\boldsymbol{\lg 0{,}5}} = \frac{x \cdot \lg 0{,}5}{\boldsymbol{\lg 0{,}5}}
$$

$$
x = \frac{\lg 0{,}70}{\lg 0{,}5} = 0{,}5145\ldots
$$

Det har alltså gått ungefär en halv halveringstid. Varje halveringstid är
5 730 år, så tiden i år är

$$
0{,}5145\ldots \cdot 5\,730\ \mathrm{år} = 2\,948{,}5\ldots\ \mathrm{år} \approx 2\,900\ \mathrm{år}
$$

Det är rimligt. Mer än hälften av kol-14 är kvar, så det måste ha gått mindre
än en halveringstid.

**Svar:** För cirka 2 900 år sedan
:::
:::

## Logaritmiska skalor

Vissa storheter kan vara miljontals gånger större i ett fall än i ett annat.
Då är det opraktiskt att jämföra talen direkt. I en **logaritmisk skala** anger
man i stället talets logaritm. Varje steg på skalan betyder då att storheten
blir tio gånger så stor eller tio gånger så liten.

Ett exempel är pH, som visar hur sur en vattenlösning är. En lösning är surare
ju fler vätejoner den innehåller.

::: formel "pH"
$$
\mathrm{pH} = -\lg c
$$

- *c* = koncentrationen av vätejoner, som talet framför enheten mol/dm³
:::

Koncentrationen är nästan alltid ett mycket litet tal, till exempel
0,0001 mol/dm³. Eftersom $\lg 0{,}0001 = \lg 10^{-4} = -4$ blir pH-värdet 4.
Minustecknet i formeln gör att pH-värdena blir positiva. Det gör också att ett
**lågt** pH-värde betyder **många** vätejoner, alltså en sur lösning.

::: exempel "Exempel 3 — Surt regn (Mellan)"
hjälpmedel: räknare
**I vanligt regn är koncentrationen av vätejoner ungefär $2{,}5 \cdot 10^{-6}$ mol/dm³. Luftföroreningar kan göra regnet surare. I ett sådant regn är pH-värdet 4,3.<br>a) Vilket pH-värde har vanligt regn?<br>b) Bestäm koncentrationen av vätejoner i det sura regnet.<br>c) Hur många gånger större är koncentrationen i det sura regnet än i vanligt regn?**

::: handskrift
typ: surtregn
:::

::: textlosning
**a)** Vi sätter in $c = 2{,}5 \cdot 10^{-6}$ i formeln $\mathrm{pH} = -\lg c$:

$$
\mathrm{pH} = -\lg\left(2{,}5 \cdot 10^{-6}\right) = 5{,}602\ldots \approx 5{,}6
$$

**Svar:** $\mathrm{pH} \approx 5{,}6$

**b)** Nu är pH-värdet känt och $c$ söks. Insättning i $\mathrm{pH} = -\lg c$
ger

$$
4{,}3 = -\lg c
$$

Vi multiplicerar båda led med $-1$ och får

$$
-4{,}3 = \lg c
$$

Det är en logaritmekvation. Vi skriver om den till potensform: det som står
inuti logaritmen är lika med 10 upphöjt till det andra ledet.

$$
c = 10^{-4{,}3} = 5{,}011\ldots \cdot 10^{-5}
$$

**Svar:** Cirka $5{,}0 \cdot 10^{-5}$ mol/dm³

**c)** Vi dividerar koncentrationen i det sura regnet med koncentrationen i
vanligt regn:

$$
\frac{5{,}011\ldots \cdot 10^{-5}}{2{,}5 \cdot 10^{-6}} = 20{,}04\ldots \approx 20
$$

**Svar:** Cirka 20 gånger större
:::
:::

I figuren syns varför skillnaden blir så stor. Från 5,6 till 4,3 är det bara
1,3 steg på pH-skalan, men för varje helt steg blir koncentrationen tio gånger
så stor. Skillnaden 1,3 steg motsvarar därför $10^{1{,}3} \approx 20$ gånger.

::: figur
<svg viewBox="0 0 192 274" width="269" height="384" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="En lodrät skala med pH från 3 till 8. Bredvid varje pH-värde står koncentrationen av vätejoner, från 10 upphöjt till minus 3 till 10 upphöjt till minus 8 mol per kubikdecimeter. Surt regn ligger vid 4,3, vanligt regn vid 5,6 och rent vatten vid 7. Ett steg uppåt på skalan ger tio gånger så stor koncentration."><text x="78" y="14" font-size="13" fill="#1f2530" text-anchor="start" font-weight="600">pH</text><text x="108" y="14" font-size="13" fill="#1f2530" text-anchor="start" font-weight="600">Vätejoner</text><text x="108" y="30" font-size="13" fill="#4a5261" text-anchor="start">(mol/dm³)</text><line x1="68" y1="40" x2="68" y2="270" stroke="#1f2530" stroke-width="1.8"/><line x1="63" y1="50" x2="73" y2="50" stroke="#1f2530" stroke-width="1.6"/><text x="79" y="54.5" font-size="13" fill="#1f2530" text-anchor="start">3</text><text x="108" y="54.5" font-size="13" fill="#1f2530" text-anchor="start">10<tspan font-size="10" dy="-5">−3</tspan></text><line x1="63" y1="92" x2="73" y2="92" stroke="#1f2530" stroke-width="1.6"/><text x="79" y="96.5" font-size="13" fill="#1f2530" text-anchor="start">4</text><text x="108" y="96.5" font-size="13" fill="#1f2530" text-anchor="start">10<tspan font-size="10" dy="-5">−4</tspan></text><line x1="63" y1="134" x2="73" y2="134" stroke="#1f2530" stroke-width="1.6"/><text x="79" y="138.5" font-size="13" fill="#1f2530" text-anchor="start">5</text><text x="108" y="138.5" font-size="13" fill="#1f2530" text-anchor="start">10<tspan font-size="10" dy="-5">−5</tspan></text><line x1="63" y1="176" x2="73" y2="176" stroke="#1f2530" stroke-width="1.6"/><text x="79" y="180.5" font-size="13" fill="#1f2530" text-anchor="start">6</text><text x="108" y="180.5" font-size="13" fill="#1f2530" text-anchor="start">10<tspan font-size="10" dy="-5">−6</tspan></text><line x1="63" y1="218" x2="73" y2="218" stroke="#1f2530" stroke-width="1.6"/><text x="79" y="222.5" font-size="13" fill="#1f2530" text-anchor="start">7</text><text x="108" y="222.5" font-size="13" fill="#1f2530" text-anchor="start">10<tspan font-size="10" dy="-5">−7</tspan></text><line x1="63" y1="260" x2="73" y2="260" stroke="#1f2530" stroke-width="1.6"/><text x="79" y="264.5" font-size="13" fill="#1f2530" text-anchor="start">8</text><text x="108" y="264.5" font-size="13" fill="#1f2530" text-anchor="start">10<tspan font-size="10" dy="-5">−8</tspan></text><circle cx="68" cy="104.6" r="4.6" fill="#c0392b"/><text x="58" y="101.6" font-size="13" fill="#c0392b" text-anchor="end">Surt</text><text x="58" y="116.6" font-size="13" fill="#c0392b" text-anchor="end">regn 4,3</text><circle cx="68" cy="159.2" r="4.6" fill="#2f6db3"/><text x="58" y="156.2" font-size="13" fill="#2f6db3" text-anchor="end">Vanligt</text><text x="58" y="171.2" font-size="13" fill="#2f6db3" text-anchor="end">regn 5,6</text><circle cx="68" cy="218" r="4.6" fill="#1f2530"/><text x="58" y="215" font-size="13" fill="#1f2530" text-anchor="end">Rent</text><text x="58" y="230" font-size="13" fill="#1f2530" text-anchor="end">vatten 7</text><path d="M 144 88 C 164 82, 164 60, 150 55.5" fill="none" stroke="#4a5261" stroke-width="1.5"/><polygon points="144,54 153.5,52.5 150,60.5" fill="#4a5261"/><text x="165" y="75.5" font-size="13" fill="#4a5261" text-anchor="start">· 10</text><path d="M 144 130 C 164 124, 164 102, 150 97.5" fill="none" stroke="#4a5261" stroke-width="1.5"/><polygon points="144,96 153.5,94.5 150,102.5" fill="#4a5261"/><text x="165" y="117.5" font-size="13" fill="#4a5261" text-anchor="start">· 10</text></svg>

pH-skalan är logaritmisk: ett steg uppåt i figuren ger tio gånger så många vätejoner.
:::

Andra logaritmiska skalor är magnitudskalan för jordbävningar och
decibelskalan för ljud. På decibelskalan är det 10 dB, inte 1 dB, som betyder
tio gånger så stor ljudintensitet.

::: sammanfattning "Sammanfattning"

::: sampunkt "Räkna ut tiden"
1. Ställ upp $y = C \cdot a^x$.
2. Dividera båda led med $C$.
3. Logaritmera båda led och flytta ner exponenten.
4. Lös ut $x$ och tolka svaret.
:::

::: sampunkt "Exempel: sparkontot"
- $12\,000 = 10\,000 \cdot 1{,}023^x$ ger $1{,}2 = 1{,}023^x$.
- $\lg 1{,}2 = x \cdot \lg 1{,}023$ ger $x = \dfrac{\lg 1{,}2}{\lg 1{,}023} \approx 8{,}02$.
- Räntan betalas ut en gång om året, så svaret blir **9 år**.
:::

::: sampunkt "Halveringstid"
- Den tid det tar tills hälften är kvar.
- $y = C \cdot 0{,}5^x$, där $x$ är **antalet halveringstider**.
- Är startvärdet okänt divideras det bort: $0{,}70C = C \cdot 0{,}5^x$ ger $0{,}70 = 0{,}5^x$.
:::

::: sampunkt "Logaritmisk skala"
- Ett steg på skalan betyder **tio gånger** så mycket eller så lite.
- $\mathrm{pH} = -\lg c$, där $c$ är koncentrationen av vätejoner.
- $c$ fås ur $c = 10^{-\mathrm{pH}}$.
- Lågt pH-värde betyder sur lösning med många vätejoner.
:::

:::
