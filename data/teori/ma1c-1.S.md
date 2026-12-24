---
id: ma1c-1.S
title: Sammanfattning
course: Matematik nivå 1c
chapter: Aritmetik
chapterNumber: 1
section: '1.S'
---

# Sammanfattning: Aritmetik

Det här kapitlet handlade om tal och hur man räknar med dem. Du har lärt dig
hur tal delas in i talmängder och hur man räknar med negativa tal och med
bråk. Du har avrundat tal och svarat med rätt antal värdesiffror. Du har också
räknat med potenser, även när exponenten är noll, negativ eller ett bråk, och
använt grundpotensform och prefix. Till sist har du lärt dig i vilken ordning
en beräkning ska utföras och hur den skrivs på räknaren.

## Begrepp att kunna

**Tal**

- **talmängd**: en samling tal med en gemensam egenskap.
- **naturliga tal ($\mathbb{N}$)**: 0, 1, 2, 3 och så vidare.
- **heltal ($\mathbb{Z}$)**: de naturliga talen och de negativa heltalen.
- **rationella tal ($\mathbb{Q}$)**: alla tal som kan skrivas som ett bråk
  med heltal i täljaren och nämnaren.
- **irrationella tal**: tal som inte kan skrivas som ett sådant bråk, till
  exempel $\pi$ och $\sqrt{2}$. Decimalerna tar aldrig slut och börjar aldrig
  upprepa sig.
- **reella tal ($\mathbb{R}$)**: alla tal på tallinjen, både rationella och
  irrationella.

**Bråk**

- **täljare och nämnare**: talet ovanför respektive under bråkstrecket.
- **förlänga**: multiplicera täljaren och nämnaren med samma tal. Bråkets
  värde ändras inte.
- **förkorta**: dividera täljaren och nämnaren med samma tal. Bråkets värde
  ändras inte.
- **enklaste form**: bråket är förkortat så långt det går.
- **minsta gemensamma nämnaren (MGN)**: det minsta tal som alla bråken kan
  få som nämnare.
- **primtal**: ett heltal större än 1 som bara är delbart med 1 och sig
  självt, till exempel 2, 3, 5 och 7.
- **primtalsfaktorisera**: skriva ett tal som en produkt av primtal,
  till exempel $12 = 2 \cdot 2 \cdot 3$.
- **bråkform och blandad form**: två sätt att skriva samma tal, till exempel
  $\dfrac{15}{4}$ (bråkform) och $3\frac{3}{4}$ (blandad form).
- **invertera ett bråk**: låta täljaren och nämnaren byta plats.

**Decimalform**

- **närmevärde**: ett avrundat värde.
- **avrundningssiffra**: den sista siffran som ska vara kvar när ett tal
  avrundas.
- **värdesiffror (gällande siffror)**: antalet värdesiffror visar hur
  noggrant ett värde är angivet.

**Potenser**

- **potens, bas och exponent**: i potensen $3^5$ är 3 basen och 5 exponenten.
- **potensform och faktorform**: $3^5$ är skrivet i potensform och
  $3 \cdot 3 \cdot 3 \cdot 3 \cdot 3$ i faktorform.
- **rationell exponent**: en exponent som är ett bråk.
- **tiopotens**: en potens med basen 10.
- **prefix**: står framför en enhet, skrivs med en eller två bokstäver och ersätter en
  tiopotens. I 5 km står k för $10^3$.

**Räknesätten**

- **term**: ett tal som adderas eller subtraheras.
- **faktor**: ett tal som multipliceras.
- **summa, differens, produkt och kvot**: svaret i en addition,
  subtraktion, multiplikation respektive division.

## Formler

::: formel "Räkneregler för negativa tal"
**Addition och subtraktion:** två lika tecken som står ihop ersätts med plus,
två olika tecken med minus.

$$
a + (-b) = a - b
$$

$$
a - (-b) = a + b
$$

**Multiplikation och division:** lika tecken ger ett positivt resultat, olika
tecken ger ett negativt.

$$
a \cdot (-b) = -(a \cdot b)
$$

$$
(-a) \cdot (-b) = a \cdot b
$$

$$
\frac{a}{(-b)} = -\frac{a}{b}
$$

$$
\frac{(-a)}{(-b)} = \frac{a}{b}
$$
:::

::: formel "Räkneregler för bråk"
**Addition och subtraktion:** bråken måste ha samma nämnare.

$$
\frac{a}{c} + \frac{b}{c} = \frac{a + b}{c}
$$

$$
\frac{a}{c} - \frac{b}{c} = \frac{a - b}{c}
$$

**Multiplikation:** täljare gånger täljare och nämnare gånger nämnare.

$$
\frac{a}{b} \cdot \frac{c}{d} = \frac{a \cdot c}{b \cdot d}
$$

**Division:** invertera bråket i nämnaren och multiplicera.

$$
\frac{a}{b} \Big/ \frac{c}{d} = \frac{a}{b} \cdot \frac{d}{c}
$$

Nämnarna får inte vara noll. Vid division får inte heller $c$ vara noll.
:::

::: formel "Potenslagarna"
$$
a^x \cdot a^y = a^{x+y}
$$

$$
\frac{a^x}{a^y} = a^{x-y}
$$

$$
(a^x)^y = a^{x \cdot y}
$$

$$
(ab)^x = a^x \cdot b^x
$$

$$
\left(\frac{a}{b}\right)^{\!x} = \frac{a^x}{b^x}
$$

De två första lagarna gäller bara när potenserna har **samma bas**. Nämnaren
i ett bråk får inte vara noll. Lagarna gäller även när exponenterna är noll
eller negativa (om baserna inte är noll) och när de är bråk (om baserna är
positiva).
:::

::: formel "Exponenten noll och negativa exponenter"
$$
a^0 = 1
$$

$$
a^{-n} = \frac{1}{a^n}
$$

$$
\left(\frac{a}{b}\right)^{-1} = \frac{b}{a}
$$

$$
\left(\frac{a}{b}\right)^{-n} = \left(\frac{b}{a}\right)^{n}
$$

Talen $a$ och $b$ får inte vara noll.
:::

::: formel "Rationella exponenter"
$$
a^{1/n} = \sqrt[n]{a}
$$

$$
a^{m/n} = \left(\sqrt[n]{a}\right)^m
$$

Reglerna gäller när $a \geq 0$ och när $m$ och $n$ är positiva heltal.
:::

::: formel "Räkneregler för kvadratrötter"
$$
\sqrt{a \cdot b} = \sqrt{a} \cdot \sqrt{b}
$$

$$
\sqrt{\frac{a}{b}} = \frac{\sqrt{a}}{\sqrt{b}}
$$

$$
\sqrt{a^2 \cdot b} = a\sqrt{b}
$$

Reglerna gäller när $a \geq 0$ och $b \geq 0$ (för kvoten $b > 0$).
:::

::: formel "Grundpotensform och prefix"
Ett tal i grundpotensform skrivs

$$
a \cdot 10^n
$$

Talet framför tiopotensen ska vara minst 1 men mindre än 10, alltså
$1 \leq a < 10$. Exponenten $n$ är ett heltal.

| Stora | Små |
| --- | --- |
| T (tera): $10^{12}$ | d (deci): $10^{-1}$ |
| G (giga): $10^{9}$ | c (centi): $10^{-2}$ |
| M (mega): $10^{6}$ | m (milli): $10^{-3}$ |
| k (kilo): $10^{3}$ | µ (mikro): $10^{-6}$ |
| h (hekto): $10^{2}$ | n (nano): $10^{-9}$ |
| da (deka): $10^{1}$ | p (piko): $10^{-12}$ |
:::

::: formel "Prioriteringsregler"
1. **Parenteser**: ( )
2. **Potenser**: $a^b$
3. **Multiplikation och division**: $\cdot$ och /
4. **Addition och subtraktion**: + och −

Räknesätt på samma rad har samma prioritet. De beräknas från **vänster till
höger**.
:::

## Samband och metoder

**Negativa tal**

- **Skilj på $(-5) - 3$ och $(-5) \cdot (-3)$.** I den första beräkningen står
  tecknen inte ihop. Tänk på en termometer: −5 grader som sjunker 3 grader
  blir −8 grader. Den andra är en multiplikation och blir 15.
- **Jämföra tal:** det tal som ligger längst till höger på tallinjen är
  störst, så $-20 < -3$.

**Bråk**

- **Jämföra bråk:** gör om till samma nämnare. Bråket med störst täljare är
  då störst.
- **Hitta en gemensam nämnare:** pröva först att förlänga bråket med den
  minsta nämnaren (metod 1). Går inte det, förläng varje bråk med det andra
  bråkets nämnare (metod 2).
- **Hitta MGN:** skriv upp nämnarnas multiplar och ta den första som är
  gemensam. Är nämnarna stora är det bättre att primtalsfaktorisera dem och
  ta med varje primtal så många gånger som det förekommer flest gånger i
  någon av nämnarna.
- **Från blandad form till bråkform:**
  $3\frac{3}{4} = \dfrac{3 \cdot 4 + 3}{4} = \dfrac{15}{4}$. Gör det innan du
  räknar.
- **Från bråkform till blandad form:** ta ut så många hela som ryms,
  $\dfrac{15}{4} = \dfrac{12}{4} + \dfrac{3}{4} = 3\frac{3}{4}$.
- **Stryka likadana tal** i täljaren och nämnaren går bara när det står
  gångertecken mellan talen, aldrig plus eller minus.
- **Stora tal i en multiplikation:** faktorisera och förkorta innan du
  multiplicerar.
- **En bråkdel av något** beräknas med multiplikation. Fem sjundedelar av
  63 kr är $\dfrac{5}{7} \cdot 63 = 45$ kr.

**Avrundning och värdesiffror**

- **Avrunda:** titta på siffran direkt efter avrundningssiffran. Är den 0 till
  4 behålls avrundningssiffran, är den 5 till 9 ökas den med 1. Utgå alltid
  från det ursprungliga talet.
- **Multiplikation och division:** svaret ska ha lika många **värdesiffror**
  som det värde som har minst antal värdesiffror.
- **Addition och subtraktion:** svaret ska ha lika många **decimaler** som det
  värde som har minst antal decimaler.

**Potenser och rötter**

- **Skilj på $(-9)^2$ och $-9^2$.** I $(-9)^2 = 81$ är hela talet −9 basen. I
  $-9^2 = -81$ är basen bara 9.
- **Ett minustecken i exponenten** gör inte talet negativt:
  $2^{-3} = \dfrac{1}{8}$.
- **Flytta en potens** mellan täljaren och nämnaren: exponenten byter tecken,
  till exempel $\dfrac{5}{x} = 5x^{-1}$.
- **Potensekvation med samma bas:** skriv båda led som en enda potens. Då
  måste exponenterna vara lika. $8^m \cdot 8^5 = 8^7$ ger $m + 5 = 7$, så
  $m = 2$.
- **Bråkuttryck med potenser:** skriv täljaren och nämnaren som en potens
  var, med samma bas. Subtrahera sedan exponenterna.
- **Lyfta ut en faktor ur en rot:** dela upp talet i ett kvadrattal gånger ett
  annat tal, $\sqrt{45} = \sqrt{9 \cdot 5} = 3\sqrt{5}$.
- **Potenslagarna och rotreglerna gäller inte för summor.** Till exempel är
  $\sqrt{9 + 16} = 5$, men $\sqrt{9} + \sqrt{16} = 7$.

**Grundpotensform och prefix**

- **Tal större än 1:** exponenten är antalet heltalssiffror efter den första
  siffran, $743\,000 = 7{,}43 \cdot 10^5$.
- **Tal mindre än 1:** exponenten är minus antalet nollor före den första
  siffran som inte är noll, $0{,}0009 = 9 \cdot 10^{-4}$.
- **Byta tiopotens:** blir tiopotensen 10 gånger så stor ska talet framför
  divideras med 10, $2{,}7 \cdot 10^5 = 0{,}27 \cdot 10^6$.
- **Räkna med prefix:** byt först ut prefixen mot tiopotenser.

**Ordning och räknare**

- **Ett bråkstreck** fungerar som osynliga parenteser kring hela täljaren och
  hela nämnaren. På räknaren måste parenteserna skrivas ut:
  $\dfrac{360}{2 \cdot 3}$ slås in som `360/(2*3)`.
- **E på räknaren** betyder ”gånger 10 upphöjt till”. Visar räknaren 3,7E12
  är talet $3{,}7 \cdot 10^{12}$.

## Figurer värda att minnas

Varje talmängd ryms i nästa:

::: minisim
typ: talmangder
:::

En potens består av en bas och en exponent:

::: figur
<svg viewBox="60 14 268 96" width="300" height="107" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="Potensen 2 upphöjt till 3 i en rundad ruta. Etiketten potens pekar på hela rutan, etiketten exponent pekar på trean och etiketten bas pekar på tvåan. Peka eller tryck på en del så framhävs den och dess namn." style="overflow:visible"><style>.q16-g{cursor:pointer;outline:none}.q16-g .q16-t{transition:transform .18s ease;transform-box:fill-box;transform-origin:center}.q16-g:hover .q16-t,.q16-g:focus .q16-t{transform:scale(1.25)}.q16-g line{transition:stroke-width .18s ease}.q16-g:hover line,.q16-g:focus line{stroke-width:2.2}.q16-g rect{transition:stroke-width .18s ease}.q16-g:hover rect,.q16-g:focus rect{stroke-width:2.8}.q16-g:hover .q16-lbl,.q16-g:focus .q16-lbl{font-weight:600}</style><g class="q16-g" tabindex="0"><rect x="126" y="40" width="52" height="48" rx="10" fill="transparent" stroke="#2563c9" stroke-width="1.6"/><text x="64" y="26" font-size="14" text-anchor="start" fill="#2563c9" class="q16-lbl">Potens</text><line x1="112" y1="29" x2="127" y2="41" stroke="#2563c9" stroke-width="1.1"/></g><g class="q16-g" tabindex="0"><circle cx="161" cy="53" r="11" fill="transparent"/><text x="324" y="34" font-size="14" text-anchor="end" fill="#c8324a" class="q16-lbl">Exponent</text><line x1="256" y1="37" x2="172" y2="52" stroke="#c8324a" stroke-width="1.1"/><text x="158" y="58" font-size="13" font-weight="600" fill="#c8324a" class="q16-t">3</text></g><g class="q16-g" tabindex="0"><circle cx="144" cy="70" r="12" fill="transparent"/><text x="324" y="100" font-size="14" text-anchor="end" fill="#4a7d3a" class="q16-lbl">Bas</text><line x1="292" y1="95" x2="154" y2="79" stroke="#4a7d3a" stroke-width="1.1"/><text x="138" y="76" font-size="17" font-weight="600" fill="#1f2530" class="q16-t">2</text></g></svg>

Peka eller tryck på en del så framhävs den och dess namn.
:::

”Mattedjävulen” är en bild för att komma ihåg prioriteringsreglerna. Läs den
uppifrån och ner:

::: figur
<svg viewBox="0 0 240 376" width="300" height="470" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="Mattedjävulen: ett rött djävulsansikte där delarna är räknesymboler. Hornen är parenteser, ögonbrynen är upphöjt-tecken, ögonen är en multiplikationspunkt och ett divisionsstreck, näsan är ett plustecken och munnen ett minustecken. Under ansiktet listas ordningen: parenteser, potenser, multiplikation och division, addition och subtraktion. Peka eller tryck på en ansiktsdel så framhävs dess rad i listan."><style>.mdj-g{cursor:pointer;outline:none}.mdj-p{transition:transform .18s ease;transform-box:fill-box;transform-origin:center}.mdj-g:hover .mdj-p,.mdj-g:focus .mdj-p{transform:scale(1.14)}.mdj-r{transition:fill .18s ease}.mdj-g:hover .mdj-r,.mdj-g:focus .mdj-r{fill:#a92a2a;font-weight:600}.mdj-g:hover .mdj-b,.mdj-g:focus .mdj-b{fill:#2a1118}</style><defs><radialGradient id="mdj-b" cx="42%" cy="34%" r="75%"><stop offset="0" stop-color="#f47c66"/><stop offset="0.55" stop-color="#dc4a3f"/><stop offset="1" stop-color="#b32d2d"/></radialGradient></defs><path d="M56,120 C40,104 24,98 8,100 C14,126 32,148 58,152 Z" fill="#c23a33"/><path d="M52,128 C42,116 32,110 21,109 C27,125 38,138 54,143 Z" fill="#8f2224"/><g transform="translate(240 0) scale(-1 1)"><path d="M56,120 C40,104 24,98 8,100 C14,126 32,148 58,152 Z" fill="#c23a33"/><path d="M52,128 C42,116 32,110 21,109 C27,125 38,138 54,143 Z" fill="#8f2224"/></g><g class="mdj-g" tabindex="0"><g class="mdj-p"><path d="M90,72 C54,62 44,30 70,4 C62,30 72,50 102,60 Z" fill="#2a1118"/><path d="M61,24 C57,40 64,54 78,62" fill="none" stroke="#8d5560" stroke-width="2.4" stroke-linecap="round"/></g><g class="mdj-p"><g transform="translate(240 0) scale(-1 1)"><path d="M90,72 C54,62 44,30 70,4 C62,30 72,50 102,60 Z" fill="#2a1118"/><path d="M61,24 C57,40 64,54 78,62" fill="none" stroke="#8d5560" stroke-width="2.4" stroke-linecap="round"/></g></g><rect x="0" y="263" width="240" height="26" fill="transparent"/><circle class="mdj-b" cx="24" cy="276" r="10.5" fill="#a92a2a"/><text x="24" y="281" font-size="13" font-weight="600" text-anchor="middle" fill="#fff">1</text><text class="mdj-r" x="43" y="281.5" font-size="15" fill="#1f2530">Parenteser</text></g><path d="M106,208 C108,226 114,240 124,252 C124,238 132,226 134,208 Z" fill="#7d1a1e"/><path d="M120,56 C168,56 193,90 191,130 C189,174 154,211 120,221 C86,211 51,174 49,130 C47,90 72,56 120,56 Z" fill="url(#mdj-b)"/><path d="M62,92 C76,72 104,64 120,90 C136,64 164,72 178,92 C166,68 146,56 120,56 C94,56 74,68 62,92 Z" fill="#7d1a1e"/><ellipse cx="74" cy="166" rx="12" ry="7" fill="#f79a84" opacity="0.55"/><ellipse cx="166" cy="166" rx="12" ry="7" fill="#f79a84" opacity="0.55"/><ellipse cx="87" cy="135" rx="18.5" ry="15" fill="#fffaf0" stroke="#7d1a1e" stroke-width="1.6"/><ellipse cx="153" cy="135" rx="18.5" ry="15" fill="#fffaf0" stroke="#7d1a1e" stroke-width="1.6"/><path d="M100,190 L112,190 L106,203 Z M128,190 L140,190 L134,203 Z" fill="#fffaf0"/><g class="mdj-g" tabindex="0"><g class="mdj-p"><path d="M69,114 L87,99 L105,114" fill="none" stroke="#2a1118" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/></g><g class="mdj-p"><path d="M135,114 L153,99 L171,114" fill="none" stroke="#2a1118" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/></g><rect x="0" y="291" width="240" height="26" fill="transparent"/><circle class="mdj-b" cx="24" cy="304" r="10.5" fill="#a92a2a"/><text x="24" y="309" font-size="13" font-weight="600" text-anchor="middle" fill="#fff">2</text><text class="mdj-r" x="43" y="309.5" font-size="15" fill="#1f2530">Potenser</text></g><g class="mdj-g" tabindex="0"><g class="mdj-p"><circle cx="87" cy="135" r="6.5" fill="#2a1118"/></g><g class="mdj-p"><path d="M147,145 L159,125" fill="none" stroke="#2a1118" stroke-width="5.5" stroke-linecap="round" stroke-linejoin="round"/></g><rect x="0" y="319" width="240" height="26" fill="transparent"/><circle class="mdj-b" cx="24" cy="332" r="10.5" fill="#a92a2a"/><text x="24" y="337" font-size="13" font-weight="600" text-anchor="middle" fill="#fff">3</text><text class="mdj-r" x="43" y="337.5" font-size="15" fill="#1f2530">Multiplikation och division</text></g><g class="mdj-g" tabindex="0"><g class="mdj-p"><path d="M120,151 L120,175 M108,163 L132,163" fill="none" stroke="#2a1118" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/></g><g class="mdj-p"><path d="M96,189 L144,189" fill="none" stroke="#2a1118" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/></g><rect x="0" y="347" width="240" height="26" fill="transparent"/><circle class="mdj-b" cx="24" cy="360" r="10.5" fill="#a92a2a"/><text x="24" y="365" font-size="13" font-weight="600" text-anchor="middle" fill="#fff">4</text><text class="mdj-r" x="43" y="365.5" font-size="15" fill="#1f2530">Addition och subtraktion</text></g></svg>

Hornen är parenteser, ögonbrynen potenser, ögonen multiplikation och
division, näsan addition och munnen subtraktion. Peka eller tryck på en
ansiktsdel så framhävs dess rad i listan.
:::

## Inför provet

- Kan du beskriva de fyra talmängderna ($\mathbb{N}$, $\mathbb{Z}$,
  $\mathbb{Q}$ och $\mathbb{R}$) och hur de ligger inuti varandra?
- Kan du räkna med negativa tal, och skiljer du på $(-5) - 3$ och
  $(-5) \cdot (-3)$?
- Kan du förlänga, förkorta och jämföra bråk?
- Kan du addera och subtrahera bråk med olika nämnare, och hitta den minsta
  gemensamma nämnaren?
- Kan du växla mellan bråkform och blandad form?
- Kan du multiplicera och dividera bråk, och beräkna en bråkdel av något?
- Kan du avrunda ett tal, och vet du hur många värdesiffror eller decimaler
  ett svar ska ha?
- Kan du potenslagarna, och kan du använda dem för att förenkla uttryck och
  lösa potensekvationer med samma bas?
- Vet du vad $a^0$, $a^{-n}$, $a^{1/n}$ och $a^{m/n}$ betyder?
- Kan du beräkna roten ur en produkt och en kvot, och lyfta ut en faktor ur
  rottecknet?
- Kan du skriva tal i grundpotensform och växla mellan tiopotenser och
  prefix?
- Kan du räkna i rätt ordning när ett uttryck innehåller flera räknesätt,
  och sätta ut de parenteser som behövs på räknaren?
