---
id: ma1a-8.3
title: Komplementhändelse, spel och risk
course: Matematik nivå 1a
chapter: Sannolikhet och statistik
chapterNumber: 8
section: '8.3'
---

# Komplementhändelse, spel och risk

Ibland är det lättare att räkna på det som **inte** händer. Då slipper man långa
uträkningar. I avsnittet använder vi också sannolikhet för att se om ett lotteri lönar sig
och för att jämföra risker.

## Komplementhändelse

Antingen regnar det i morgon eller så regnar det inte. Tillsammans har de två händelserna
sannolikheten 1:

::: figur
<svg viewBox="-4 -26 268 86" width="402" height="129" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, sans-serif" role="img" aria-label="En stapel från 0 till 1. Delen för regn är 0,35 och delen för inte regn är 0,65. Tillsammans är de 1.">
<rect x="0" y="0" width="91" height="34" fill="#1d5fa8"/>
<rect x="91" y="0" width="169" height="34" fill="#f3d9a4"/>
<rect x="0" y="0" width="260" height="34" fill="none" stroke="#2b3a4a" stroke-width="1.6"/>
<line x1="91" y1="0" x2="91" y2="34" stroke="#2b3a4a" stroke-width="1.6" stroke-linecap="butt"/>
<text x="45.5" y="22" font-size="16" text-anchor="middle" fill="#fff" font-weight="600">0,35</text>
<text x="175.5" y="22" font-size="16" text-anchor="middle" fill="#1d2733" font-weight="600">0,65</text>
<text x="45.5" y="-9" font-size="15" text-anchor="middle" fill="#1d2733">regn</text>
<text x="175.5" y="-9" font-size="15" text-anchor="middle" fill="#1d2733">inte regn</text>
<line x1="0" y1="34" x2="0" y2="40" stroke="#2b3a4a" stroke-width="1.4" stroke-linecap="butt"/>
<line x1="260" y1="34" x2="260" y2="40" stroke="#2b3a4a" stroke-width="1.4" stroke-linecap="butt"/>
<text x="0" y="55" font-size="15" text-anchor="start" fill="#1d2733">0</text>
<text x="260" y="55" font-size="15" text-anchor="end" fill="#1d2733">1</text>
</svg>

Sannolikheten för regn är 0,35. Då är sannolikheten 0,65 att det inte regnar.
:::

Att en händelse inte händer kallas **komplementhändelsen**. ”Inte regn” är
komplementhändelsen till ”regn”.

::: formel "Komplementhändelse"
Dra bort händelsens sannolikhet från 1:

$$
P(\text{inte regn}) = 1 - 0{,}35 = 0{,}65
$$
:::

::: exempel "Exempel 1 — Vänd på frågan (Grund)"
hjälpmedel: utan
**a) Ett paket kommer fram i tid med sannolikheten 0,92. Hur stor är sannolikheten att det inte kommer fram i tid?<br>b) Du slår en tärning. Hur stor är sannolikheten att du inte får en sexa?**

::: handskrift
typ: ma1a-komplement
:::

::: textlosning
**a)** Vi drar bort sannolikheten från 1:

$$
P(\text{inte i tid}) = 1 - 0{,}92 = 0{,}08 = 8\ \%
$$

**Svar:** 8 %

**b)** Sannolikheten för en sexa är $\dfrac{1}{6}$. Vi skriver 1 som $\dfrac{6}{6}$:

$$
P(\text{inte sexa}) = \dfrac{6}{6} - \dfrac{1}{6} = \dfrac{5}{6} \approx 0{,}83
$$

**Svar:** $\dfrac{5}{6}$, cirka 83 %
:::
:::

## Minst en gång

Du slår två tärningar. Hur stor är sannolikheten att du får minst en sexa? ”Minst en”
betyder en eller två. I figuren är de utfallen färgade:

::: figur
<svg viewBox="-42 -4 228 228" width="365" height="365" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, sans-serif" role="img" aria-label="De 36 utfallen för två tärningar i ett rutnät. De 11 rutorna där minst en tärning visar 6 är färgade. De andra 25 rutorna är vita.">
<rect x="0" y="150" width="30" height="30" fill="#fff" stroke="#2b3a4a" stroke-width="1.1"/>
<rect x="0" y="120" width="30" height="30" fill="#fff" stroke="#2b3a4a" stroke-width="1.1"/>
<rect x="0" y="90" width="30" height="30" fill="#fff" stroke="#2b3a4a" stroke-width="1.1"/>
<rect x="0" y="60" width="30" height="30" fill="#fff" stroke="#2b3a4a" stroke-width="1.1"/>
<rect x="0" y="30" width="30" height="30" fill="#fff" stroke="#2b3a4a" stroke-width="1.1"/>
<rect x="0" y="0" width="30" height="30" fill="#e9b48f" stroke="#2b3a4a" stroke-width="1.1"/>
<rect x="30" y="150" width="30" height="30" fill="#fff" stroke="#2b3a4a" stroke-width="1.1"/>
<rect x="30" y="120" width="30" height="30" fill="#fff" stroke="#2b3a4a" stroke-width="1.1"/>
<rect x="30" y="90" width="30" height="30" fill="#fff" stroke="#2b3a4a" stroke-width="1.1"/>
<rect x="30" y="60" width="30" height="30" fill="#fff" stroke="#2b3a4a" stroke-width="1.1"/>
<rect x="30" y="30" width="30" height="30" fill="#fff" stroke="#2b3a4a" stroke-width="1.1"/>
<rect x="30" y="0" width="30" height="30" fill="#e9b48f" stroke="#2b3a4a" stroke-width="1.1"/>
<rect x="60" y="150" width="30" height="30" fill="#fff" stroke="#2b3a4a" stroke-width="1.1"/>
<rect x="60" y="120" width="30" height="30" fill="#fff" stroke="#2b3a4a" stroke-width="1.1"/>
<rect x="60" y="90" width="30" height="30" fill="#fff" stroke="#2b3a4a" stroke-width="1.1"/>
<rect x="60" y="60" width="30" height="30" fill="#fff" stroke="#2b3a4a" stroke-width="1.1"/>
<rect x="60" y="30" width="30" height="30" fill="#fff" stroke="#2b3a4a" stroke-width="1.1"/>
<rect x="60" y="0" width="30" height="30" fill="#e9b48f" stroke="#2b3a4a" stroke-width="1.1"/>
<rect x="90" y="150" width="30" height="30" fill="#fff" stroke="#2b3a4a" stroke-width="1.1"/>
<rect x="90" y="120" width="30" height="30" fill="#fff" stroke="#2b3a4a" stroke-width="1.1"/>
<rect x="90" y="90" width="30" height="30" fill="#fff" stroke="#2b3a4a" stroke-width="1.1"/>
<rect x="90" y="60" width="30" height="30" fill="#fff" stroke="#2b3a4a" stroke-width="1.1"/>
<rect x="90" y="30" width="30" height="30" fill="#fff" stroke="#2b3a4a" stroke-width="1.1"/>
<rect x="90" y="0" width="30" height="30" fill="#e9b48f" stroke="#2b3a4a" stroke-width="1.1"/>
<rect x="120" y="150" width="30" height="30" fill="#fff" stroke="#2b3a4a" stroke-width="1.1"/>
<rect x="120" y="120" width="30" height="30" fill="#fff" stroke="#2b3a4a" stroke-width="1.1"/>
<rect x="120" y="90" width="30" height="30" fill="#fff" stroke="#2b3a4a" stroke-width="1.1"/>
<rect x="120" y="60" width="30" height="30" fill="#fff" stroke="#2b3a4a" stroke-width="1.1"/>
<rect x="120" y="30" width="30" height="30" fill="#fff" stroke="#2b3a4a" stroke-width="1.1"/>
<rect x="120" y="0" width="30" height="30" fill="#e9b48f" stroke="#2b3a4a" stroke-width="1.1"/>
<rect x="150" y="150" width="30" height="30" fill="#e9b48f" stroke="#2b3a4a" stroke-width="1.1"/>
<rect x="150" y="120" width="30" height="30" fill="#e9b48f" stroke="#2b3a4a" stroke-width="1.1"/>
<rect x="150" y="90" width="30" height="30" fill="#e9b48f" stroke="#2b3a4a" stroke-width="1.1"/>
<rect x="150" y="60" width="30" height="30" fill="#e9b48f" stroke="#2b3a4a" stroke-width="1.1"/>
<rect x="150" y="30" width="30" height="30" fill="#e9b48f" stroke="#2b3a4a" stroke-width="1.1"/>
<rect x="150" y="0" width="30" height="30" fill="#e9b48f" stroke="#2b3a4a" stroke-width="1.1"/>
<text x="15" y="198" font-size="14" text-anchor="middle" fill="#5b6b7a">1</text>
<text x="-10" y="170" font-size="14" text-anchor="middle" fill="#5b6b7a">1</text>
<text x="45" y="198" font-size="14" text-anchor="middle" fill="#5b6b7a">2</text>
<text x="-10" y="140" font-size="14" text-anchor="middle" fill="#5b6b7a">2</text>
<text x="75" y="198" font-size="14" text-anchor="middle" fill="#5b6b7a">3</text>
<text x="-10" y="110" font-size="14" text-anchor="middle" fill="#5b6b7a">3</text>
<text x="105" y="198" font-size="14" text-anchor="middle" fill="#5b6b7a">4</text>
<text x="-10" y="80" font-size="14" text-anchor="middle" fill="#5b6b7a">4</text>
<text x="135" y="198" font-size="14" text-anchor="middle" fill="#5b6b7a">5</text>
<text x="-10" y="50" font-size="14" text-anchor="middle" fill="#5b6b7a">5</text>
<text x="165" y="198" font-size="14" text-anchor="middle" fill="#5b6b7a">6</text>
<text x="-10" y="20" font-size="14" text-anchor="middle" fill="#5b6b7a">6</text>
<text x="90" y="218" font-size="15" text-anchor="middle" fill="#1d2733">tärning 1</text>
<text x="0" y="0" transform="translate(-26 90) rotate(-90)" font-size="15" text-anchor="middle" fill="#1d2733">tärning 2</text>
</svg>

Minst en sexa: 11 av 36 rutor. Ingen sexa: 25 av 36 rutor.
:::

Antingen får du ingen sexa eller så får du minst en sexa. Därför är ”ingen sexa”
komplementhändelsen till ”minst en sexa”. Med den går det att räkna utan rutnät, också när
man slår många gånger.

::: formel "Minst en"
1. **Räkna ut sannolikheten att det inte händer en gång.** Inte en sexa: $\dfrac{5}{6}$
2. **Multiplicera för alla gånger.** Två tärningar påverkar inte varandra:
$$
P(\text{ingen sexa}) = \dfrac{5}{6} \cdot \dfrac{5}{6} = \dfrac{25}{36}
$$
3. **Dra bort svaret från 1:**
$$
P(\text{minst en sexa}) = 1 - \dfrac{25}{36} = \dfrac{11}{36}
$$
:::

Det går **inte** att addera $\dfrac{1}{6} + \dfrac{1}{6}$. Det är $\dfrac{12}{36}$, och då räknas rutan
med två sexor två gånger.

Är det många gånger skriver man multiplikationen som en potens. Sannolikheten för ingen sexa på 10 kast är
$\left(\frac{5}{6}\right)^{10}$. På räknaren använder du knappen för potenser.

::: exempel "Exempel 2 — Minst en gång (Avancerad)"
hjälpmedel: räknare
::: variant standard
**I ett datorspel ger varje kista ett sällsynt föremål med sannolikheten 0,05. Kistorna påverkar inte varandra. Du öppnar 20 kistor. Hur stor är sannolikheten att du får minst ett sällsynt föremål? Svara i procent. Avrunda till heltal.**

::: handskrift
typ: ma1a-minsten
variant: standard
:::

::: textlosning
Komplementhändelsen till ”minst en” är ”ingen”. Vi börjar med sannolikheten att en kista inte ger ett sällsynt föremål:

$$
1 - 0{,}05 = 0{,}95
$$

Det ska gälla alla 20 kistor:

$$
P(\text{inget föremål}) = 0{,}95^{20} = 0{,}3584\ldots
$$

Vi drar bort det från 1:

$$
P(\text{minst ett}) = 1 - 0{,}3584\ldots = 0{,}6415\ldots
$$

**Svar:** Cirka 64 %
:::
:::

::: variant barn
**På en förskola glömmer ett barn sina extrakläder med sannolikheten 0,1. Barnen påverkar inte varandra. I gruppen finns 12 barn. Hur stor är sannolikheten att minst ett barn har glömt extrakläder? Svara i procent. Avrunda till heltal.**

::: handskrift
typ: ma1a-minsten
variant: barn
:::

::: textlosning
Komplementhändelsen till ”minst en” är ”ingen”. Vi börjar med sannolikheten att ett barn inte har glömt sina extrakläder:

$$
1 - 0{,}1 = 0{,}9
$$

Det ska gälla alla 12 barn:

$$
P(\text{inget barn}) = 0{,}9^{12} = 0{,}2824\ldots
$$

Vi drar bort det från 1:

$$
P(\text{minst ett}) = 1 - 0{,}2824\ldots = 0{,}7175\ldots
$$

**Svar:** Cirka 72 %
:::
:::

::: variant bygg
**En gipsskiva skadas under transporten med sannolikheten 0,05. Skivorna påverkar inte varandra. Till ett rum behövs 10 skivor. Hur stor är sannolikheten att minst en skiva är skadad? Svara i procent. Avrunda till heltal.**

::: handskrift
typ: ma1a-minsten
variant: bygg
:::

::: textlosning
Komplementhändelsen till ”minst en” är ”ingen”. Vi börjar med sannolikheten att en skiva inte är skadad:

$$
1 - 0{,}05 = 0{,}95
$$

Det ska gälla alla 10 skivor:

$$
P(\text{ingen skadad}) = 0{,}95^{10} = 0{,}5987\ldots
$$

Vi drar bort det från 1:

$$
P(\text{minst en}) = 1 - 0{,}5987\ldots = 0{,}4012\ldots
$$

**Svar:** Cirka 40 %
:::
:::

::: variant el
**Ett gammalt lysrör går sönder när strömmen slås på med sannolikheten 0,05. Lysrören påverkar inte varandra. I en lokal sitter 8 gamla lysrör. Hur stor är sannolikheten att minst ett lysrör går sönder? Svara i procent. Avrunda till heltal.**

::: handskrift
typ: ma1a-minsten
variant: el
:::

::: textlosning
Komplementhändelsen till ”minst en” är ”ingen”. Vi börjar med sannolikheten att ett lysrör inte går sönder:

$$
1 - 0{,}05 = 0{,}95
$$

Det ska gälla alla 8 lysrör:

$$
P(\text{inget trasigt}) = 0{,}95^{8} = 0{,}6634\ldots
$$

Vi drar bort det från 1:

$$
P(\text{minst ett}) = 1 - 0{,}6634\ldots = 0{,}3365\ldots
$$

**Svar:** Cirka 34 %
:::
:::

::: variant fordon
**En lastbil stoppas för kontroll under en resa med sannolikheten 0,1. Resorna påverkar inte varandra. En förare kör 6 resor. Hur stor är sannolikheten att föraren blir stoppad minst en gång? Svara i procent. Avrunda till heltal.**

::: handskrift
typ: ma1a-minsten
variant: fordon
:::

::: textlosning
Komplementhändelsen till ”minst en” är ”ingen”. Vi börjar med sannolikheten att föraren inte blir stoppad på en resa:

$$
1 - 0{,}1 = 0{,}9
$$

Det ska gälla alla 6 resor:

$$
P(\text{inget stopp}) = 0{,}9^{6} = 0{,}5314\ldots
$$

Vi drar bort det från 1:

$$
P(\text{minst ett}) = 1 - 0{,}5314\ldots = 0{,}4685\ldots
$$

**Svar:** Cirka 47 %
:::
:::

::: variant frisor
**En ny kund bokar en tid till direkt efter klippningen med sannolikheten 0,3. Kunderna påverkar inte varandra. En dag kommer 4 nya kunder. Hur stor är sannolikheten att minst en av dem bokar en tid till? Svara i procent. Avrunda till heltal.**

::: handskrift
typ: ma1a-minsten
variant: frisor
:::

::: textlosning
Komplementhändelsen till ”minst en” är ”ingen”. Vi börjar med sannolikheten att en kund inte bokar en tid till:

$$
1 - 0{,}3 = 0{,}7
$$

Det ska gälla alla 4 kunder:

$$
P(\text{ingen bokar}) = 0{,}7^{4} = 0{,}2400\ldots
$$

Vi drar bort det från 1:

$$
P(\text{minst en}) = 1 - 0{,}2400\ldots = 0{,}7599\ldots
$$

**Svar:** Cirka 76 %
:::
:::

::: variant handel
**En kund betalar med presentkort med sannolikheten 0,05. Kunderna påverkar inte varandra. I kön till kassan står 12 kunder. Hur stor är sannolikheten att minst en av dem betalar med presentkort? Svara i procent. Avrunda till heltal.**

::: handskrift
typ: ma1a-minsten
variant: handel
:::

::: textlosning
Komplementhändelsen till ”minst en” är ”ingen”. Vi börjar med sannolikheten att en kund inte betalar med presentkort:

$$
1 - 0{,}05 = 0{,}95
$$

Det ska gälla alla 12 kunder:

$$
P(\text{ingen}) = 0{,}95^{12} = 0{,}5403\ldots
$$

Vi drar bort det från 1:

$$
P(\text{minst en}) = 1 - 0{,}5403\ldots = 0{,}4596\ldots
$$

**Svar:** Cirka 46 %
:::
:::

::: variant hotell
**En gäst på ett hotell ber om en extra kudde med sannolikheten 0,2. Gästerna påverkar inte varandra. En kväll kommer 6 gäster. Hur stor är sannolikheten att minst en av dem ber om en extra kudde? Svara i procent. Avrunda till heltal.**

::: handskrift
typ: ma1a-minsten
variant: hotell
:::

::: textlosning
Komplementhändelsen till ”minst en” är ”ingen”. Vi börjar med sannolikheten att en gäst inte ber om en kudde:

$$
1 - 0{,}2 = 0{,}8
$$

Det ska gälla alla 6 gäster:

$$
P(\text{ingen}) = 0{,}8^{6} = 0{,}2621\ldots
$$

Vi drar bort det från 1:

$$
P(\text{minst en}) = 1 - 0{,}2621\ldots = 0{,}7378\ldots
$$

**Svar:** Cirka 74 %
:::
:::

::: variant industri
**En maskin stannar under ett skift med sannolikheten 0,1. Skiften påverkar inte varandra. På en vecka körs 5 skift. Hur stor är sannolikheten att maskinen stannar under minst ett skift? Svara i procent. Avrunda till heltal.**

::: handskrift
typ: ma1a-minsten
variant: industri
:::

::: textlosning
Komplementhändelsen till ”minst en” är ”ingen”. Vi börjar med sannolikheten att maskinen inte stannar under ett skift:

$$
1 - 0{,}1 = 0{,}9
$$

Det ska gälla alla 5 skift:

$$
P(\text{inget stopp}) = 0{,}9^{5} = 0{,}5904\ldots
$$

Vi drar bort det från 1:

$$
P(\text{minst ett}) = 1 - 0{,}5904\ldots = 0{,}4095\ldots
$$

**Svar:** Cirka 41 %
:::
:::

::: variant natur
**En nyplanterad buske dör under första vintern med sannolikheten 0,15. Buskarna påverkar inte varandra. En trädgårdsmästare planterar 6 buskar. Hur stor är sannolikheten att minst en buske dör? Svara i procent. Avrunda till heltal.**

::: handskrift
typ: ma1a-minsten
variant: natur
:::

::: textlosning
Komplementhändelsen till ”minst en” är ”ingen”. Vi börjar med sannolikheten att en buske inte dör:

$$
1 - 0{,}15 = 0{,}85
$$

Det ska gälla alla 6 buskar:

$$
P(\text{ingen dör}) = 0{,}85^{6} = 0{,}3771\ldots
$$

Vi drar bort det från 1:

$$
P(\text{minst en}) = 1 - 0{,}3771\ldots = 0{,}6228\ldots
$$

**Svar:** Cirka 62 %
:::
:::

::: variant restaurang
**En gäst på en restaurang beställer efterrätt med sannolikheten 0,2. Gästerna påverkar inte varandra. Vid ett bord sitter 8 gäster. Hur stor är sannolikheten att minst en av dem beställer efterrätt? Svara i procent. Avrunda till heltal.**

::: handskrift
typ: ma1a-minsten
variant: restaurang
:::

::: textlosning
Komplementhändelsen till ”minst en” är ”ingen”. Vi börjar med sannolikheten att en gäst inte beställer efterrätt:

$$
1 - 0{,}2 = 0{,}8
$$

Det ska gälla alla 8 gäster:

$$
P(\text{ingen}) = 0{,}8^{8} = 0{,}1677\ldots
$$

Vi drar bort det från 1:

$$
P(\text{minst en}) = 1 - 0{,}1677\ldots = 0{,}8322\ldots
$$

**Svar:** Cirka 83 %
:::
:::

::: variant vvs
**När vattnet slås på efter ett stopp läcker en gammal koppling med sannolikheten 0,1. Kopplingarna påverkar inte varandra. I ett hus finns 7 gamla kopplingar. Hur stor är sannolikheten att minst en koppling läcker? Svara i procent. Avrunda till heltal.**

::: handskrift
typ: ma1a-minsten
variant: vvs
:::

::: textlosning
Komplementhändelsen till ”minst en” är ”ingen”. Vi börjar med sannolikheten att en koppling inte läcker:

$$
1 - 0{,}1 = 0{,}9
$$

Det ska gälla alla 7 kopplingar:

$$
P(\text{ingen läcker}) = 0{,}9^{7} = 0{,}4782\ldots
$$

Vi drar bort det från 1:

$$
P(\text{minst en}) = 1 - 0{,}4782\ldots = 0{,}5217\ldots
$$

**Svar:** Cirka 52 %
:::
:::

::: variant vard
**Ett blodprov måste tas om med sannolikheten 0,05. Proverna påverkar inte varandra. En sjuksköterska tar 14 prover. Hur stor är sannolikheten att minst ett prov måste tas om? Svara i procent. Avrunda till heltal.**

::: handskrift
typ: ma1a-minsten
variant: vard
:::

::: textlosning
Komplementhändelsen till ”minst en” är ”ingen”. Vi börjar med sannolikheten att ett prov inte måste tas om:

$$
1 - 0{,}05 = 0{,}95
$$

Det ska gälla alla 14 prover:

$$
P(\text{inget tas om}) = 0{,}95^{14} = 0{,}4876\ldots
$$

Vi drar bort det från 1:

$$
P(\text{minst ett}) = 1 - 0{,}4876\ldots = 0{,}5123\ldots
$$

**Svar:** Cirka 51 %
:::
:::
:::

## Lönar det sig att spela?

En klass säljer 200 lotter för 20 kr styck. Vinsterna är värda 3 000 kr sammanlagt. Ingen vet
vem som vinner, men vi kan räkna ut hur det går i genomsnitt.

::: formel "Räkna på ett lotteri"
1. **Vad kostar alla lotter tillsammans?**
$$
200 \cdot 20 = 4\,000\ \mathrm{kr}
$$
2. **Hur stor andel går tillbaka som vinster?**
$$
\dfrac{3\,000}{4\,000} = 0{,}75 = 75\ \%
$$
3. **Hur mycket får man tillbaka per lott i genomsnitt?**
$$
\dfrac{3\,000}{200} = 15\ \mathrm{kr}
$$
En lott kostar 20 kr, så man förlorar i genomsnitt $20 - 15 = 5$ kr per lott.
:::

De flesta får ingenting alls, och några få vinner mycket. Den som spelar många gånger hamnar
nära genomsnittet och förlorar pengar. Därför tjänar den som ordnar lotteriet.

::: exempel "Exempel 3 — Lotteriet (Mellan)"
hjälpmedel: utan
**En förening säljer 1 000 lotter för 10 kr styck. Vinsterna är 1 vinst på 2 000 kr, 5 vinster på 500 kr och 20 vinster på 100 kr.<br>a) Hur stor är sannolikheten att en lott ger vinst?<br>b) Hur många procent av pengarna går tillbaka som vinster?<br>c) Hur mycket förlorar man i genomsnitt per lott?**

::: handskrift
typ: ma1a-lotteri
:::

::: textlosning
**a)** Antalet vinstlotter är $1 + 5 + 20 = 26$:

$$
P(\text{vinst}) = \dfrac{26}{1\,000} = 0{,}026 = 2{,}6\ \%
$$

**Svar:** 2,6 %

**b)** Vinsterna är sammanlagt:

$$
2\,000 + 5 \cdot 500 + 20 \cdot 100 = 6\,500\ \mathrm{kr}
$$

Alla lotter kostar tillsammans $1\,000 \cdot 10 = 10\,000$ kr. Andelen som går tillbaka är:

$$
\dfrac{6\,500}{10\,000} = 0{,}65 = 65\ \%
$$

**Svar:** 65 %

**c)** Så mycket får man tillbaka per lott i genomsnitt:

$$
\dfrac{6\,500}{1\,000} = 6{,}50\ \mathrm{kr}
$$

En lott kostar 10 kr:

$$
10 - 6{,}50 = 3{,}50\ \mathrm{kr}
$$

**Svar:** 3,50 kr
:::
:::

## Jämföra risker

En **risk** är sannolikheten att något dåligt händer. Tänk dig två grupper som går längs
en mörk väg. I den ena gruppen har alla reflex, i den andra har ingen det. De röda prickarna
är de som blir påkörda:

::: figur
<svg viewBox="-10 -32 278 176" width="417" height="264" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, sans-serif" role="img" aria-label="Två grupper med 100 prickar var. I gruppen utan reflex är 4 prickar röda, i gruppen med reflex är 1 prick röd.">
<text x="55.8" y="-14" font-size="15" text-anchor="middle" fill="#1d2733" font-weight="600">Utan reflex</text>
<circle cx="0.0" cy="0.0" r="4.3" fill="#c9d1d8"/>
<circle cx="12.4" cy="0.0" r="4.3" fill="#c9d1d8"/>
<circle cx="24.8" cy="0.0" r="4.3" fill="#c9d1d8"/>
<circle cx="37.2" cy="0.0" r="4.3" fill="#c9d1d8"/>
<circle cx="49.6" cy="0.0" r="4.3" fill="#c9d1d8"/>
<circle cx="62.0" cy="0.0" r="4.3" fill="#c9d1d8"/>
<circle cx="74.4" cy="0.0" r="4.3" fill="#c9d1d8"/>
<circle cx="86.8" cy="0.0" r="4.3" fill="#c9d1d8"/>
<circle cx="99.2" cy="0.0" r="4.3" fill="#c9d1d8"/>
<circle cx="111.6" cy="0.0" r="4.3" fill="#c9d1d8"/>
<circle cx="0.0" cy="12.4" r="4.3" fill="#c9d1d8"/>
<circle cx="12.4" cy="12.4" r="4.3" fill="#c9d1d8"/>
<circle cx="24.8" cy="12.4" r="4.3" fill="#c9d1d8"/>
<circle cx="37.2" cy="12.4" r="4.3" fill="#c2410c"/>
<circle cx="49.6" cy="12.4" r="4.3" fill="#c9d1d8"/>
<circle cx="62.0" cy="12.4" r="4.3" fill="#c9d1d8"/>
<circle cx="74.4" cy="12.4" r="4.3" fill="#c9d1d8"/>
<circle cx="86.8" cy="12.4" r="4.3" fill="#c9d1d8"/>
<circle cx="99.2" cy="12.4" r="4.3" fill="#c9d1d8"/>
<circle cx="111.6" cy="12.4" r="4.3" fill="#c9d1d8"/>
<circle cx="0.0" cy="24.8" r="4.3" fill="#c9d1d8"/>
<circle cx="12.4" cy="24.8" r="4.3" fill="#c9d1d8"/>
<circle cx="24.8" cy="24.8" r="4.3" fill="#c9d1d8"/>
<circle cx="37.2" cy="24.8" r="4.3" fill="#c9d1d8"/>
<circle cx="49.6" cy="24.8" r="4.3" fill="#c9d1d8"/>
<circle cx="62.0" cy="24.8" r="4.3" fill="#c9d1d8"/>
<circle cx="74.4" cy="24.8" r="4.3" fill="#c9d1d8"/>
<circle cx="86.8" cy="24.8" r="4.3" fill="#c9d1d8"/>
<circle cx="99.2" cy="24.8" r="4.3" fill="#c9d1d8"/>
<circle cx="111.6" cy="24.8" r="4.3" fill="#c9d1d8"/>
<circle cx="0.0" cy="37.2" r="4.3" fill="#c9d1d8"/>
<circle cx="12.4" cy="37.2" r="4.3" fill="#c9d1d8"/>
<circle cx="24.8" cy="37.2" r="4.3" fill="#c9d1d8"/>
<circle cx="37.2" cy="37.2" r="4.3" fill="#c9d1d8"/>
<circle cx="49.6" cy="37.2" r="4.3" fill="#c9d1d8"/>
<circle cx="62.0" cy="37.2" r="4.3" fill="#c9d1d8"/>
<circle cx="74.4" cy="37.2" r="4.3" fill="#c9d1d8"/>
<circle cx="86.8" cy="37.2" r="4.3" fill="#c2410c"/>
<circle cx="99.2" cy="37.2" r="4.3" fill="#c9d1d8"/>
<circle cx="111.6" cy="37.2" r="4.3" fill="#c9d1d8"/>
<circle cx="0.0" cy="49.6" r="4.3" fill="#c9d1d8"/>
<circle cx="12.4" cy="49.6" r="4.3" fill="#c9d1d8"/>
<circle cx="24.8" cy="49.6" r="4.3" fill="#c9d1d8"/>
<circle cx="37.2" cy="49.6" r="4.3" fill="#c9d1d8"/>
<circle cx="49.6" cy="49.6" r="4.3" fill="#c9d1d8"/>
<circle cx="62.0" cy="49.6" r="4.3" fill="#c9d1d8"/>
<circle cx="74.4" cy="49.6" r="4.3" fill="#c9d1d8"/>
<circle cx="86.8" cy="49.6" r="4.3" fill="#c9d1d8"/>
<circle cx="99.2" cy="49.6" r="4.3" fill="#c9d1d8"/>
<circle cx="111.6" cy="49.6" r="4.3" fill="#c9d1d8"/>
<circle cx="0.0" cy="62.0" r="4.3" fill="#c9d1d8"/>
<circle cx="12.4" cy="62.0" r="4.3" fill="#c9d1d8"/>
<circle cx="24.8" cy="62.0" r="4.3" fill="#c9d1d8"/>
<circle cx="37.2" cy="62.0" r="4.3" fill="#c9d1d8"/>
<circle cx="49.6" cy="62.0" r="4.3" fill="#c9d1d8"/>
<circle cx="62.0" cy="62.0" r="4.3" fill="#c9d1d8"/>
<circle cx="74.4" cy="62.0" r="4.3" fill="#c9d1d8"/>
<circle cx="86.8" cy="62.0" r="4.3" fill="#c9d1d8"/>
<circle cx="99.2" cy="62.0" r="4.3" fill="#c9d1d8"/>
<circle cx="111.6" cy="62.0" r="4.3" fill="#c9d1d8"/>
<circle cx="0.0" cy="74.4" r="4.3" fill="#c9d1d8"/>
<circle cx="12.4" cy="74.4" r="4.3" fill="#c9d1d8"/>
<circle cx="24.8" cy="74.4" r="4.3" fill="#c2410c"/>
<circle cx="37.2" cy="74.4" r="4.3" fill="#c9d1d8"/>
<circle cx="49.6" cy="74.4" r="4.3" fill="#c9d1d8"/>
<circle cx="62.0" cy="74.4" r="4.3" fill="#c9d1d8"/>
<circle cx="74.4" cy="74.4" r="4.3" fill="#c9d1d8"/>
<circle cx="86.8" cy="74.4" r="4.3" fill="#c9d1d8"/>
<circle cx="99.2" cy="74.4" r="4.3" fill="#c9d1d8"/>
<circle cx="111.6" cy="74.4" r="4.3" fill="#c9d1d8"/>
<circle cx="0.0" cy="86.8" r="4.3" fill="#c9d1d8"/>
<circle cx="12.4" cy="86.8" r="4.3" fill="#c9d1d8"/>
<circle cx="24.8" cy="86.8" r="4.3" fill="#c9d1d8"/>
<circle cx="37.2" cy="86.8" r="4.3" fill="#c9d1d8"/>
<circle cx="49.6" cy="86.8" r="4.3" fill="#c9d1d8"/>
<circle cx="62.0" cy="86.8" r="4.3" fill="#c9d1d8"/>
<circle cx="74.4" cy="86.8" r="4.3" fill="#c9d1d8"/>
<circle cx="86.8" cy="86.8" r="4.3" fill="#c9d1d8"/>
<circle cx="99.2" cy="86.8" r="4.3" fill="#c9d1d8"/>
<circle cx="111.6" cy="86.8" r="4.3" fill="#c9d1d8"/>
<circle cx="0.0" cy="99.2" r="4.3" fill="#c9d1d8"/>
<circle cx="12.4" cy="99.2" r="4.3" fill="#c9d1d8"/>
<circle cx="24.8" cy="99.2" r="4.3" fill="#c9d1d8"/>
<circle cx="37.2" cy="99.2" r="4.3" fill="#c9d1d8"/>
<circle cx="49.6" cy="99.2" r="4.3" fill="#c9d1d8"/>
<circle cx="62.0" cy="99.2" r="4.3" fill="#c9d1d8"/>
<circle cx="74.4" cy="99.2" r="4.3" fill="#c9d1d8"/>
<circle cx="86.8" cy="99.2" r="4.3" fill="#c9d1d8"/>
<circle cx="99.2" cy="99.2" r="4.3" fill="#c2410c"/>
<circle cx="111.6" cy="99.2" r="4.3" fill="#c9d1d8"/>
<circle cx="0.0" cy="111.6" r="4.3" fill="#c9d1d8"/>
<circle cx="12.4" cy="111.6" r="4.3" fill="#c9d1d8"/>
<circle cx="24.8" cy="111.6" r="4.3" fill="#c9d1d8"/>
<circle cx="37.2" cy="111.6" r="4.3" fill="#c9d1d8"/>
<circle cx="49.6" cy="111.6" r="4.3" fill="#c9d1d8"/>
<circle cx="62.0" cy="111.6" r="4.3" fill="#c9d1d8"/>
<circle cx="74.4" cy="111.6" r="4.3" fill="#c9d1d8"/>
<circle cx="86.8" cy="111.6" r="4.3" fill="#c9d1d8"/>
<circle cx="99.2" cy="111.6" r="4.3" fill="#c9d1d8"/>
<circle cx="111.6" cy="111.6" r="4.3" fill="#c9d1d8"/>
<text x="55.8" y="136" font-size="15" text-anchor="middle" fill="#1d2733">4 av 100</text>
<text x="201.8" y="-14" font-size="15" text-anchor="middle" fill="#1d2733" font-weight="600">Med reflex</text>
<circle cx="146.0" cy="0.0" r="4.3" fill="#c9d1d8"/>
<circle cx="158.4" cy="0.0" r="4.3" fill="#c9d1d8"/>
<circle cx="170.8" cy="0.0" r="4.3" fill="#c9d1d8"/>
<circle cx="183.2" cy="0.0" r="4.3" fill="#c9d1d8"/>
<circle cx="195.6" cy="0.0" r="4.3" fill="#c9d1d8"/>
<circle cx="208.0" cy="0.0" r="4.3" fill="#c9d1d8"/>
<circle cx="220.4" cy="0.0" r="4.3" fill="#c9d1d8"/>
<circle cx="232.8" cy="0.0" r="4.3" fill="#c9d1d8"/>
<circle cx="245.2" cy="0.0" r="4.3" fill="#c9d1d8"/>
<circle cx="257.6" cy="0.0" r="4.3" fill="#c9d1d8"/>
<circle cx="146.0" cy="12.4" r="4.3" fill="#c9d1d8"/>
<circle cx="158.4" cy="12.4" r="4.3" fill="#c9d1d8"/>
<circle cx="170.8" cy="12.4" r="4.3" fill="#c9d1d8"/>
<circle cx="183.2" cy="12.4" r="4.3" fill="#c9d1d8"/>
<circle cx="195.6" cy="12.4" r="4.3" fill="#c9d1d8"/>
<circle cx="208.0" cy="12.4" r="4.3" fill="#c9d1d8"/>
<circle cx="220.4" cy="12.4" r="4.3" fill="#c9d1d8"/>
<circle cx="232.8" cy="12.4" r="4.3" fill="#c9d1d8"/>
<circle cx="245.2" cy="12.4" r="4.3" fill="#c9d1d8"/>
<circle cx="257.6" cy="12.4" r="4.3" fill="#c9d1d8"/>
<circle cx="146.0" cy="24.8" r="4.3" fill="#c9d1d8"/>
<circle cx="158.4" cy="24.8" r="4.3" fill="#c9d1d8"/>
<circle cx="170.8" cy="24.8" r="4.3" fill="#c9d1d8"/>
<circle cx="183.2" cy="24.8" r="4.3" fill="#c9d1d8"/>
<circle cx="195.6" cy="24.8" r="4.3" fill="#c9d1d8"/>
<circle cx="208.0" cy="24.8" r="4.3" fill="#c9d1d8"/>
<circle cx="220.4" cy="24.8" r="4.3" fill="#c9d1d8"/>
<circle cx="232.8" cy="24.8" r="4.3" fill="#c9d1d8"/>
<circle cx="245.2" cy="24.8" r="4.3" fill="#c9d1d8"/>
<circle cx="257.6" cy="24.8" r="4.3" fill="#c9d1d8"/>
<circle cx="146.0" cy="37.2" r="4.3" fill="#c9d1d8"/>
<circle cx="158.4" cy="37.2" r="4.3" fill="#c9d1d8"/>
<circle cx="170.8" cy="37.2" r="4.3" fill="#c9d1d8"/>
<circle cx="183.2" cy="37.2" r="4.3" fill="#c9d1d8"/>
<circle cx="195.6" cy="37.2" r="4.3" fill="#c9d1d8"/>
<circle cx="208.0" cy="37.2" r="4.3" fill="#c9d1d8"/>
<circle cx="220.4" cy="37.2" r="4.3" fill="#c9d1d8"/>
<circle cx="232.8" cy="37.2" r="4.3" fill="#c9d1d8"/>
<circle cx="245.2" cy="37.2" r="4.3" fill="#c9d1d8"/>
<circle cx="257.6" cy="37.2" r="4.3" fill="#c9d1d8"/>
<circle cx="146.0" cy="49.6" r="4.3" fill="#c9d1d8"/>
<circle cx="158.4" cy="49.6" r="4.3" fill="#c9d1d8"/>
<circle cx="170.8" cy="49.6" r="4.3" fill="#c9d1d8"/>
<circle cx="183.2" cy="49.6" r="4.3" fill="#c9d1d8"/>
<circle cx="195.6" cy="49.6" r="4.3" fill="#c9d1d8"/>
<circle cx="208.0" cy="49.6" r="4.3" fill="#c2410c"/>
<circle cx="220.4" cy="49.6" r="4.3" fill="#c9d1d8"/>
<circle cx="232.8" cy="49.6" r="4.3" fill="#c9d1d8"/>
<circle cx="245.2" cy="49.6" r="4.3" fill="#c9d1d8"/>
<circle cx="257.6" cy="49.6" r="4.3" fill="#c9d1d8"/>
<circle cx="146.0" cy="62.0" r="4.3" fill="#c9d1d8"/>
<circle cx="158.4" cy="62.0" r="4.3" fill="#c9d1d8"/>
<circle cx="170.8" cy="62.0" r="4.3" fill="#c9d1d8"/>
<circle cx="183.2" cy="62.0" r="4.3" fill="#c9d1d8"/>
<circle cx="195.6" cy="62.0" r="4.3" fill="#c9d1d8"/>
<circle cx="208.0" cy="62.0" r="4.3" fill="#c9d1d8"/>
<circle cx="220.4" cy="62.0" r="4.3" fill="#c9d1d8"/>
<circle cx="232.8" cy="62.0" r="4.3" fill="#c9d1d8"/>
<circle cx="245.2" cy="62.0" r="4.3" fill="#c9d1d8"/>
<circle cx="257.6" cy="62.0" r="4.3" fill="#c9d1d8"/>
<circle cx="146.0" cy="74.4" r="4.3" fill="#c9d1d8"/>
<circle cx="158.4" cy="74.4" r="4.3" fill="#c9d1d8"/>
<circle cx="170.8" cy="74.4" r="4.3" fill="#c9d1d8"/>
<circle cx="183.2" cy="74.4" r="4.3" fill="#c9d1d8"/>
<circle cx="195.6" cy="74.4" r="4.3" fill="#c9d1d8"/>
<circle cx="208.0" cy="74.4" r="4.3" fill="#c9d1d8"/>
<circle cx="220.4" cy="74.4" r="4.3" fill="#c9d1d8"/>
<circle cx="232.8" cy="74.4" r="4.3" fill="#c9d1d8"/>
<circle cx="245.2" cy="74.4" r="4.3" fill="#c9d1d8"/>
<circle cx="257.6" cy="74.4" r="4.3" fill="#c9d1d8"/>
<circle cx="146.0" cy="86.8" r="4.3" fill="#c9d1d8"/>
<circle cx="158.4" cy="86.8" r="4.3" fill="#c9d1d8"/>
<circle cx="170.8" cy="86.8" r="4.3" fill="#c9d1d8"/>
<circle cx="183.2" cy="86.8" r="4.3" fill="#c9d1d8"/>
<circle cx="195.6" cy="86.8" r="4.3" fill="#c9d1d8"/>
<circle cx="208.0" cy="86.8" r="4.3" fill="#c9d1d8"/>
<circle cx="220.4" cy="86.8" r="4.3" fill="#c9d1d8"/>
<circle cx="232.8" cy="86.8" r="4.3" fill="#c9d1d8"/>
<circle cx="245.2" cy="86.8" r="4.3" fill="#c9d1d8"/>
<circle cx="257.6" cy="86.8" r="4.3" fill="#c9d1d8"/>
<circle cx="146.0" cy="99.2" r="4.3" fill="#c9d1d8"/>
<circle cx="158.4" cy="99.2" r="4.3" fill="#c9d1d8"/>
<circle cx="170.8" cy="99.2" r="4.3" fill="#c9d1d8"/>
<circle cx="183.2" cy="99.2" r="4.3" fill="#c9d1d8"/>
<circle cx="195.6" cy="99.2" r="4.3" fill="#c9d1d8"/>
<circle cx="208.0" cy="99.2" r="4.3" fill="#c9d1d8"/>
<circle cx="220.4" cy="99.2" r="4.3" fill="#c9d1d8"/>
<circle cx="232.8" cy="99.2" r="4.3" fill="#c9d1d8"/>
<circle cx="245.2" cy="99.2" r="4.3" fill="#c9d1d8"/>
<circle cx="257.6" cy="99.2" r="4.3" fill="#c9d1d8"/>
<circle cx="146.0" cy="111.6" r="4.3" fill="#c9d1d8"/>
<circle cx="158.4" cy="111.6" r="4.3" fill="#c9d1d8"/>
<circle cx="170.8" cy="111.6" r="4.3" fill="#c9d1d8"/>
<circle cx="183.2" cy="111.6" r="4.3" fill="#c9d1d8"/>
<circle cx="195.6" cy="111.6" r="4.3" fill="#c9d1d8"/>
<circle cx="208.0" cy="111.6" r="4.3" fill="#c9d1d8"/>
<circle cx="220.4" cy="111.6" r="4.3" fill="#c9d1d8"/>
<circle cx="232.8" cy="111.6" r="4.3" fill="#c9d1d8"/>
<circle cx="245.2" cy="111.6" r="4.3" fill="#c9d1d8"/>
<circle cx="257.6" cy="111.6" r="4.3" fill="#c9d1d8"/>
<text x="201.8" y="136" font-size="15" text-anchor="middle" fill="#1d2733">1 av 100</text>
</svg>

Talen är påhittade för att visa hur man räknar.
:::

::: formel "Jämför två risker"
1. **Räkna ut risken i varje grupp:** $\dfrac{4}{100} = 4\ \%$ och $\dfrac{1}{100} = 1\ \%$
2. **Dela den större risken med den mindre:**
$$
\dfrac{4\ \%}{1\ \%} = 4
$$
Risken är 4 gånger så stor utan reflex.
:::

Jämför alltid **andelar**, inte antal. Är grupperna olika stora säger antalen inte vilken
risk som är störst.

::: exempel "Exempel 4 — Två bilmodeller (Mellan)"
hjälpmedel: räknare
**Av 2 000 bilar av modell A fick 60 motorstopp under ett år. Av 1 500 bilar av modell B fick 30 motorstopp.<br>a) Hur stor var risken för motorstopp för varje modell?<br>b) Hur många gånger så stor var risken för modell A som för modell B?**

::: handskrift
typ: ma1a-risk
:::

::: textlosning
**a)** Vi räknar ut andelen för varje modell:

$$
\text{A:}\quad \dfrac{60}{2\,000} = 0{,}03 = 3\ \%
$$

$$
\text{B:}\quad \dfrac{30}{1\,500} = 0{,}02 = 2\ \%
$$

**Svar:** 3 % för modell A och 2 % för modell B

**b)** Vi delar den större risken med den mindre:

$$
\dfrac{0{,}03}{0{,}02} = 1{,}5
$$

**Svar:** 1,5 gånger så stor
:::
:::

::: tips "Dubbelt så stor kan vara litet"
En tidning skriver att risken för en biverkning blir dubbelt så stor. Går den från 1 till 2
av 10 000 personer är den fortfarande mycket liten. Fråga alltid hur stor risken var från
början.
:::

::: sammanfattning "Sammanfattning"

::: sampunkt "Komplementhändelse"
- Att händelsen **inte** händer.
- $P(\text{inte regn}) = 1 - P(\text{regn})$
- Till exempel $1 - 0{,}35 = 0{,}65$.
:::

::: sampunkt "Minst en"
- Komplementhändelsen är ”ingen”.
- $P(\text{minst en}) = 1 - P(\text{ingen})$
- Minst en sexa på två kast: $1 - \dfrac{5}{6} \cdot \dfrac{5}{6} = \dfrac{11}{36}$
:::

::: sampunkt "Spel"
- **Andel tillbaka:** vinsterna delat med vad lotterna kostar.
- **Per lott:** vinsterna delat med antalet lotter.
- I genomsnitt förlorar den som spelar.
:::

::: sampunkt "Risk"
- Sannolikheten att något dåligt händer.
- Jämför **andelar**, inte antal.
- 4 % är 4 gånger så stor risk som 1 %.
:::
:::
