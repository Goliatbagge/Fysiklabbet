---
id: ma1b-3.S
title: Sammanfattning
course: Matematik nivå 1b
chapter: Procentuella förändringar
chapterNumber: 3
section: '3.S'
---

<!-- OBS: egen 1b-version, baserad på motsvarande ma1c-fil. Ändras
     kapitlets GEMENSAMMA innehåll i 1c-sammanfattningen: gör samma
     ändring här (bara de här tre sammanfattningarna är egna filer —
     allt annat delas via MA1B_ALIAS i data/katalog.js). -->

# Sammanfattning: Procentuella förändringar

Det här kapitlet handlade om procent. Du har lärt dig att ange andelar i
procent, promille och ppm, och att räkna ut andelen, delen eller det hela. Med
förändringsfaktorn räknar du ut ett nytt värde i ett enda steg. När flera
förändringar följer på varandra multipliceras förändringsfaktorerna.
Du har också jämfört värden från olika år med hjälp av indextal och räknat om
belopp med konsumentprisindex (KPI).
Till sist har du använt förändringsfaktorer för att räkna på sparande och lån,
både med en enda uträkning och i ett kalkylblad.

## Begrepp att kunna

**Andelar**

- **andel**: hur stor del av det hela något är. Andelen är delen dividerad med
  det hela.
- **procent (%)**: hundradelar.
- **promille (‰)**: tusendelar.
- **ppm (parts per million)**: miljondelar.

**Förändringar**

- **förändringsfaktor (*ff*)**: det tal som det gamla värdet ska multipliceras
  med för att vi ska få det nya.
- **total förändringsfaktor**: produkten av förändringsfaktorerna när flera
  förändringar följer på varandra.
- **procentenheter**: skillnaden mellan två procentsatser. Från 16 % till
  20 % är ökningen 4 procentenheter.

**Index**

- **indextal**: visar ett värde i förhållande till värdet under basåret, som en
  procentuell jämförelse utan procenttecken.
- **basår**: det år som de andra åren jämförs med. Basåret har index 100.
- **konsumentprisindex (KPI)**: visar hur priset på det som hushållen köper
  ändras. SCB räknar ut KPI varje månad. Basåret är 2020 sedan 2026, och
  tidigare var det 1980.
- **inflation**: den allmänna prisnivån stiger, så att pengarna räcker till
  mindre.
- **köpkraft**: hur mycket pengarna räcker till.
- **reallön**: lönen räknad i köpkraft.

**Sparande och lån**

- **ränta**: vid sparande det som banken betalar dig, vid lån priset för att få
  låna.
- **årsränta**: räntan för ett år. Står det bara ”ränta” menas årsräntan.
- **räntesats**: räntan angiven i procent av skulden.
- **behållning**: beloppet som finns på kontot.
- **amortera**: betala tillbaka på själva lånet.
- **rak amortering**: amorteringen är lika stor varje gång.
- **annuitetslån**: hela inbetalningen är lika stor varje gång.
- **kvartal**: tre månader.

**Kalkylblad**

- **cell**: en ruta i kalkylbladet. Namnet består av kolumnens bokstav och
  radens tal, till exempel C5.
- **fyllnadshandtag**: hörnet längst ner till höger på en markerad cell. När vi
  drar i det kopieras formeln till de andra cellerna.
- **låst cell**: en cell som skrivs med dollartecken, till exempel `$B$12`. Den
  ändras inte när formeln kopieras.

## Formler

::: formel "Procent, promille och ppm"
| Andel | Bråk | Decimaltal |
| --- | --- | --- |
| 1 % | $\dfrac{1}{100}$ | 0,01 |
| 1 ‰ | $\dfrac{1}{1\,000}$ | 0,001 |
| 1 ppm | $\dfrac{1}{1\,000\,000}$ | 0,000 001 |
:::

::: formel "Andelen, delen och det hela"
$$
\text{andel} = \frac{\text{delen}}{\text{hela}}
$$

$$
\text{delen} = \text{andelen} \cdot \text{hela}
$$

$$
\text{hela} = \frac{\text{delen}}{\text{andelen}}
$$

Andelen ska stå i bråkform eller decimalform i formlerna.
:::

::: formel "Förändringsfaktor"
$$
\mathit{ff} = \frac{\text{nya värdet}}{\text{gamla värdet}}
$$

$$
\text{nya värdet} = \mathit{ff} \cdot \text{gamla värdet}
$$

$$
\text{gamla värdet} = \frac{\text{nya värdet}}{\mathit{ff}}
$$

Ökning med $p\ \%$:

$$
\mathit{ff} = 1 + \frac{p}{100}
$$

Minskning med $p\ \%$:

$$
\mathit{ff} = 1 - \frac{p}{100}
$$

*ff* = förändringsfaktorn
:::

::: formel "Upprepade förändringar"
$$
\text{total förändringsfaktor}
= \mathit{ff}_1 \cdot \mathit{ff}_2 \cdot \ldots
$$

Är förändringen lika stor varje gång blir produkten en potens:

$$
\text{nya värdet} = \text{gamla värdet} \cdot \mathit{ff}^{\,n}
$$

*ff* = förändringsfaktorn

*n* = antalet förändringar, till exempel antalet år på ett sparkonto
:::

::: formel "Index"
$$
\text{index} = \frac{\text{värdet}}{\text{värdet under basåret}} \cdot 100
$$

Räkna om ett belopp mellan två år:

$$
\mathit{ff} = \frac{\text{index nya året}}{\text{index gamla året}}
$$

$$
\text{nytt belopp} = \mathit{ff} \cdot \text{gammalt belopp}
$$

*ff* = förändringsfaktorn mellan åren
:::

::: formel "Lån"
$$
\text{inbetalning} = \text{amortering} + \text{ränta}
$$

$$
\text{årsränta} = \text{räntesats} \cdot \text{skuld}
$$

$$
\text{ränta för en månad} = \frac{\text{årsränta}}{12}
$$

Räntesatsen ska stå i decimalform, och skulden är den skuld som är kvar.

**Rak amortering:**

$$
\text{amortering} = \frac{\text{lånet}}{\text{antalet inbetalningar}}
$$

Den totala räntan är antalet inbetalningar gånger medelvärdet av den första och
den sista räntan.
:::

## Samband och metoder

**Andelar**

- **Samma enhet:** delen och det hela måste ha samma enhet innan du dividerar.
  120 g av 15 kg är $\dfrac{120}{15\,000}$, inte $\dfrac{120}{15}$.
- **Från decimalform:** multiplicera med 100 för att få procent, med 1 000 för
  att få promille och med 1 000 000 för att få ppm.
  $0{,}008 = 0{,}8\ \% = 8\ \text{‰}$.

**Förändringsfaktor**

- **Från procent till faktor:** utgå från 100 % och lägg till eller dra ifrån
  ändringen. $+5\ \%$ ger 1,05, $+140\ \%$ ger 2,40 och $-25\ \%$ ger 0,75.
- **Från faktor till procent:** jämför med 1. Faktorn 1,32 är en ökning med
  32 %, och faktorn 0,8 är en minskning med 20 %.
- **Det gamla värdet söks:** dividera det nya värdet med förändringsfaktorn.
  Kostar en hjälm 490 kr efter en sänkning med 30 % kostade den
  $\dfrac{490}{0{,}70} = 700$ kr före.
- **Jämföra två värden:** det vi jämför *med* räknas som det gamla värdet och
  står i nämnaren. 22 kr är 22 % dyrare än 18 kr, men 18 kr är 18 % billigare
  än 22 kr.
- **Procent eller procentenheter:** ökar en andel från 16 % till 20 % är
  ökningen 4 procentenheter. Räknat i procent är den 25 %, eftersom
  $\dfrac{20}{16} = 1{,}25$.

**Upprepade förändringar**

- **Multiplicera faktorerna**, addera inte procentsatserna. En höjning med 10 %
  och sedan en med 20 % ger $1{,}10 \cdot 1{,}20 = 1{,}32$, alltså 32 %.
- **Upp och ner lika många procent** ger inte tillbaka det gamla värdet:
  $1{,}15 \cdot 0{,}85 = 0{,}9775$. Sänkningen räknas på det höjda värdet.
- **Förändringen per år söks:** kalla faktorn för ett år $x$ och dra roten.
  $x^3 = 0{,}512$ ger $x = \sqrt[3]{0{,}512} = 0{,}8$, alltså en minskning med
  20 % per år. Det går inte att dela den totala förändringen med antalet år.

**Index**

- **Från index till procent:** dividera indextalet med 100, så får du
  förändringsfaktorn från basåret. Index 175 är 75 % över basårets värde, och
  index 91 är 9 % under.
- **Mellan två år:** kvoten mellan årens indextal är förändringsfaktorn mellan
  dem. KPI var 303,5 år 2010 och 403,7 år 2023. Kvoten är
  $\dfrac{403{,}7}{303{,}5} \approx 1{,}33$, så priserna steg med cirka 33 %.
- **Lön och priser:** dividera lönens förändringsfaktor med prisnivåns, så får
  du ändringen i köpkraft.
- **Byta basår:** dividera alla indextal med det nya basårets gamla
  indextal och multiplicera med 100. Kvoten mellan två år ändras inte.

**Sparande**

- **Ett insatt belopp:** 30 000 kr med 3,5 % ränta är efter 8 år värda
  $30\,000 \cdot 1{,}035^{8}$ kr.
- **En insättning varje år:** insättningarna växer olika länge. Multiplicera
  förra årets behållning med förändringsfaktorn och lägg till den nya
  insättningen. Upprepa för varje år.

**Lån**

- **Räntan räknas på den skuld som är kvar.** Den minskar därför för varje
  inbetalning.
- **Rak amortering:** den första inbetalningen är störst och den sista minst.
- **Annuitetslån:** räntan minskar och amorteringen ökar lika mycket.
- **Del av ett år:** räntan för en månad är årsräntan dividerad med 12, och för
  ett kvartal dividerad med 4.
- **Totalt att betala** är lånet plus all ränta.

**Kalkylblad**

- **En formel börjar med likhetstecken**, till exempel `=B2-2500`.
- **Skriv formeln en gång** och dra i fyllnadshandtaget. B2 blir då B3, B4 och
  så vidare.
- **Lås en cell som alla rader ska använda:** `=B2*$B$12`.
- **Årligt sparande:** `=B2*1,028+5000` ger ränta på förra behållningen och
  lägger till en ny insättning.
- **Månadsränta:** `=B2*0,048/12` när B2 är skulden och årsräntan är 4,8 %.
- **Summera en kolumn:** `=SUM(D2:D61)`. I svenska Excel heter funktionen
  `SUMMA`.

## Figurer värda att minnas

Procenttriangeln i figuren hjälper dig att minnas de tre formlerna för andelar.
Täck över den storhet du söker:

::: figur
<svg viewBox="16 6 288 152" width="342" height="181" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="Procenttriangeln: en triangel med ordet delen i toppen och orden andelen gånger hela i botten, åtskilda av ett vågrätt streck. Delen är lika med andelen gånger hela, andelen är delen genom hela och hela är delen genom andelen."><polygon points="160,10 20,150 300,150" fill="#fdfaf3" stroke="#1f2530" stroke-width="1.5"/><line x1="75" y1="95" x2="245" y2="95" stroke="#1f2530" stroke-width="1.5"/><text x="160" y="72" font-size="16" font-weight="600" text-anchor="middle" fill="#1f2530">delen</text><text x="160" y="132" font-size="16" font-weight="600" text-anchor="middle" fill="#1f2530">andelen · hela</text></svg>

Står de kvarvarande storheterna bredvid varandra ska de multipliceras. Står de
över varandra ska de divideras.
:::

Diagrammet visar rak amortering av ett lån på 40 000 kr under 4 år med räntan
5 %:

::: figur
<svg viewBox="-1 1 248 240" width="337" height="326" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="Stapeldiagram över de fyra årliga inbetalningarna. Amorteringen är 10 000 kronor varje år. Räntan minskar från 2 000 kronor till 500 kronor, så att inbetalningen minskar från 12 000 till 10 500 kronor."><rect x="52" y="4" width="12" height="12" fill="#c8324a"/><text x="69" y="15" font-size="14" fill="#1f2530">Ränta</text><rect x="126" y="4" width="12" height="12" fill="#2563c9"/><text x="143" y="15" font-size="14" fill="#1f2530">Amortering</text><text x="45" y="222" font-size="14" text-anchor="end" fill="#1f2530">0</text><line x1="51" y1="152" x2="244" y2="152" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><text x="45" y="157" font-size="14" text-anchor="end" fill="#1f2530">5&#160;000</text><line x1="51" y1="87" x2="244" y2="87" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><text x="45" y="92" font-size="14" text-anchor="end" fill="#1f2530">10&#160;000</text><rect x="65" y="87" width="30" height="130" fill="#2563c9"/><rect x="65" y="61" width="30" height="26" fill="#c8324a"/><text x="80" y="56" font-size="14" text-anchor="middle" fill="#1f2530">12&#160;000</text><text x="80" y="235" font-size="14" text-anchor="middle" fill="#1f2530">År&#160;1</text><rect x="112" y="87" width="30" height="130" fill="#2563c9"/><rect x="112" y="67.5" width="30" height="19.5" fill="#c8324a"/><text x="127" y="62.5" font-size="14" text-anchor="middle" fill="#1f2530">11&#160;500</text><text x="127" y="235" font-size="14" text-anchor="middle" fill="#1f2530">År&#160;2</text><rect x="159" y="87" width="30" height="130" fill="#2563c9"/><rect x="159" y="74" width="30" height="13" fill="#c8324a"/><text x="174" y="69" font-size="14" text-anchor="middle" fill="#1f2530">11&#160;000</text><text x="174" y="235" font-size="14" text-anchor="middle" fill="#1f2530">År&#160;3</text><rect x="206" y="87" width="30" height="130" fill="#2563c9"/><rect x="206" y="80.5" width="30" height="6.5" fill="#c8324a"/><text x="221" y="75.5" font-size="14" text-anchor="middle" fill="#1f2530">10&#160;500</text><text x="221" y="235" font-size="14" text-anchor="middle" fill="#1f2530">År&#160;4</text><line x1="51" y1="217" x2="244" y2="217" stroke="#1f2530" stroke-width="1.4"/><line x1="51" y1="217" x2="51" y2="42" stroke="#1f2530" stroke-width="1.4"/><polygon points="51,33 46.5,43 55.5,43" fill="#1f2530"/><text x="43" y="44" font-size="14" text-anchor="end" fill="#1f2530">kr</text></svg>

Amorteringen är lika stor varje år, men räntan minskar.
:::

## Inför provet

- Kan du skriva en andel i procent, promille och ppm, och växla mellan
  bråkform, decimalform och procent?
- Kan du bestämma andelen, delen eller det hela när du känner de två andra?
- Kan du bestämma förändringsfaktorn vid en ökning och vid en minskning?
- Kan du räkna ut det nya värdet, det gamla värdet och ändringen i procent?
- Vet du vilket värde som ska stå i nämnaren när två värden jämförs?
- Kan du förklara skillnaden mellan procent och procentenheter?
- Kan du räkna ut den totala förändringen när flera förändringar följer på
  varandra, och förklara varför procentsatserna inte får adderas?
- Kan du bestämma hur många procent något har ändrats per år när du vet den
  totala förändringen?
- Kan du räkna ut ett indextal och förklara vad till exempel index 132 betyder?
- Vet du vad KPI mäter, och kan du räkna om ett belopp till ett annat års
  penningvärde?
- Kan du avgöra om en lön har fått större eller mindre köpkraft?
- Kan du byta basår i en tabell med indextal?
- Kan du räkna ut behållningen på ett konto efter några år, både när ett belopp
  sätts in en gång och när det sätts in lika mycket varje år?
- Vet du skillnaden mellan amortering och ränta?
- Kan du räkna ut den första inbetalningen och den totala räntan för ett lån med
  rak amortering?
- Kan du förklara skillnaden mellan rak amortering och ett annuitetslån?
- Kan du skriva formlerna för ett sparkonto och ett lån i ett kalkylblad, och
  vet du när en cell ska låsas?
