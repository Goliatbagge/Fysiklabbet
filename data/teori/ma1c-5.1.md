---
id: ma1c-5.1
title: Statistiska undersökningar, urval och felkällor
course: Matematik nivå 1c
chapter: Statistik och sannolikhetslära
chapterNumber: 5
section: '5.1'
---

# Statistiska undersökningar, urval och felkällor

## Statistiska undersökningar och urval

Information som behandlas i en undersökning kallas **data**.

Den mängd som undersökningen handlar om kallas **population**. Populationen
kan utgöras av till exempel människor eller föremål.

Om man samlar in data från hela populationen kallas det
**totalundersökning**. Då behöver man inte gissa något om dem som inte är
med, men det tar lång tid om populationen är stor.

Om man bara undersöker en mindre del av populationen kallas det
**stickprovsundersökning**. Den del som undersöks är ett **stickprov**.
Resultatet blir mindre säkert, men undersökningen är lättare att genomföra.

Hur man väljer vilka som ska ingå i stickprovet kallas **urval**. Målet är
att stickprovet ska likna populationen.

::: formel "Tre vanliga urvalsmetoder"
- **Obundet slumpmässigt urval.** Alla har lika stor chans att komma med.
  Varje individ får ett eget tal, och en slumpgenerator lottar fram så många
  tal som behövs. Det är som att dra namnlappar ur en hatt.
- **Systematiskt urval.** Man följer ett system, till exempel att välja var
  femte person på en klasslista. Till skillnad från vad man kan tro är det
  *inte* slumpmässigt, om man inte först har slumpat ordningen på listan.
- **Stratifierat urval.** Man delar in populationen i grupper och låter varje
  grupp få lika stor andel i stickprovet som i populationen. Vilka som väljs
  inom varje grupp lottas. Metoden används när man tror att grupperna svarar
  olika.
:::

Säg att 75 % av en population är kvinnor och att ett stratifierat stickprov
ska ha 40 personer. Då ska $0{,}75 \cdot 40 = 30$ av dem vara kvinnor.

I figuren nedan har en förening 20 medlemmar, 15 vuxna och 5 barn. Fyra
medlemmar ska väljas ut. Barnen är en fjärdedel av föreningen, så det är bara
det stratifierade urvalet som säkert får med rätt antal barn.

::: figur
<svg viewBox="0 0 240 376" width="332" height="520" xmlns="http://www.w3.org/2000/svg" font-family="'DM Sans', 'Segoe UI', sans-serif" fill="#0f1620" role="img" aria-label="Samma tjugo medlemmar, femton vuxna och fem barn, visas tre gånger. Obundet slumpmässigt urval ger här två vuxna och två barn. Systematiskt urval med var femte medlem ger fyra vuxna och inget barn. Stratifierat urval ger tre vuxna och ett barn.">
<text x="6" y="17" font-size="14" font-weight="600">Obundet: fyra lottade tal</text>
<g fill="#2a5ca8" transform="translate(13.0 52) scale(1)"><circle cx="0" cy="-19" r="4.6"/><path d="M-7,0 V-7 Q-7,-13 0,-13 Q7,-13 7,-7 V0 Z"/></g>
<rect x="25.8" y="25" width="22" height="44" rx="5" fill="#f4dc8e" stroke="#0f1620" stroke-width="1.4"/><g fill="#c8324a" transform="translate(36.8 52) scale(0.76)"><circle cx="0" cy="-19" r="4.6"/><path d="M-7,0 V-7 Q-7,-13 0,-13 Q7,-13 7,-7 V0 Z"/></g><text x="36.8" y="65" font-size="13" text-anchor="middle">2</text>
<rect x="49.6" y="25" width="22" height="44" rx="5" fill="#f4dc8e" stroke="#0f1620" stroke-width="1.4"/><g fill="#2a5ca8" transform="translate(60.6 52) scale(1)"><circle cx="0" cy="-19" r="4.6"/><path d="M-7,0 V-7 Q-7,-13 0,-13 Q7,-13 7,-7 V0 Z"/></g><text x="60.6" y="65" font-size="13" text-anchor="middle">3</text>
<g fill="#2a5ca8" transform="translate(84.4 52) scale(1)"><circle cx="0" cy="-19" r="4.6"/><path d="M-7,0 V-7 Q-7,-13 0,-13 Q7,-13 7,-7 V0 Z"/></g>
<g fill="#2a5ca8" transform="translate(108.2 52) scale(1)"><circle cx="0" cy="-19" r="4.6"/><path d="M-7,0 V-7 Q-7,-13 0,-13 Q7,-13 7,-7 V0 Z"/></g>
<g fill="#2a5ca8" transform="translate(132.0 52) scale(1)"><circle cx="0" cy="-19" r="4.6"/><path d="M-7,0 V-7 Q-7,-13 0,-13 Q7,-13 7,-7 V0 Z"/></g>
<g fill="#c8324a" transform="translate(155.8 52) scale(0.76)"><circle cx="0" cy="-19" r="4.6"/><path d="M-7,0 V-7 Q-7,-13 0,-13 Q7,-13 7,-7 V0 Z"/></g>
<g fill="#c8324a" transform="translate(179.6 52) scale(0.76)"><circle cx="0" cy="-19" r="4.6"/><path d="M-7,0 V-7 Q-7,-13 0,-13 Q7,-13 7,-7 V0 Z"/></g>
<g fill="#2a5ca8" transform="translate(203.4 52) scale(1)"><circle cx="0" cy="-19" r="4.6"/><path d="M-7,0 V-7 Q-7,-13 0,-13 Q7,-13 7,-7 V0 Z"/></g>
<g fill="#2a5ca8" transform="translate(227.2 52) scale(1)"><circle cx="0" cy="-19" r="4.6"/><path d="M-7,0 V-7 Q-7,-13 0,-13 Q7,-13 7,-7 V0 Z"/></g>
<rect x="2.0" y="73" width="22" height="44" rx="5" fill="#f4dc8e" stroke="#0f1620" stroke-width="1.4"/><g fill="#2a5ca8" transform="translate(13.0 100) scale(1)"><circle cx="0" cy="-19" r="4.6"/><path d="M-7,0 V-7 Q-7,-13 0,-13 Q7,-13 7,-7 V0 Z"/></g><text x="13.0" y="113" font-size="13" text-anchor="middle">11</text>
<g fill="#2a5ca8" transform="translate(36.8 100) scale(1)"><circle cx="0" cy="-19" r="4.6"/><path d="M-7,0 V-7 Q-7,-13 0,-13 Q7,-13 7,-7 V0 Z"/></g>
<g fill="#c8324a" transform="translate(60.6 100) scale(0.76)"><circle cx="0" cy="-19" r="4.6"/><path d="M-7,0 V-7 Q-7,-13 0,-13 Q7,-13 7,-7 V0 Z"/></g>
<g fill="#2a5ca8" transform="translate(84.4 100) scale(1)"><circle cx="0" cy="-19" r="4.6"/><path d="M-7,0 V-7 Q-7,-13 0,-13 Q7,-13 7,-7 V0 Z"/></g>
<g fill="#2a5ca8" transform="translate(108.2 100) scale(1)"><circle cx="0" cy="-19" r="4.6"/><path d="M-7,0 V-7 Q-7,-13 0,-13 Q7,-13 7,-7 V0 Z"/></g>
<g fill="#2a5ca8" transform="translate(132.0 100) scale(1)"><circle cx="0" cy="-19" r="4.6"/><path d="M-7,0 V-7 Q-7,-13 0,-13 Q7,-13 7,-7 V0 Z"/></g>
<g fill="#2a5ca8" transform="translate(155.8 100) scale(1)"><circle cx="0" cy="-19" r="4.6"/><path d="M-7,0 V-7 Q-7,-13 0,-13 Q7,-13 7,-7 V0 Z"/></g>
<g fill="#2a5ca8" transform="translate(179.6 100) scale(1)"><circle cx="0" cy="-19" r="4.6"/><path d="M-7,0 V-7 Q-7,-13 0,-13 Q7,-13 7,-7 V0 Z"/></g>
<rect x="192.4" y="73" width="22" height="44" rx="5" fill="#f4dc8e" stroke="#0f1620" stroke-width="1.4"/><g fill="#c8324a" transform="translate(203.4 100) scale(0.76)"><circle cx="0" cy="-19" r="4.6"/><path d="M-7,0 V-7 Q-7,-13 0,-13 Q7,-13 7,-7 V0 Z"/></g><text x="203.4" y="113" font-size="13" text-anchor="middle">19</text>
<g fill="#2a5ca8" transform="translate(227.2 100) scale(1)"><circle cx="0" cy="-19" r="4.6"/><path d="M-7,0 V-7 Q-7,-13 0,-13 Q7,-13 7,-7 V0 Z"/></g>
<text x="6" y="144" font-size="14" font-weight="600">Systematiskt: var femte</text>
<g fill="#2a5ca8" transform="translate(13.0 179) scale(1)"><circle cx="0" cy="-19" r="4.6"/><path d="M-7,0 V-7 Q-7,-13 0,-13 Q7,-13 7,-7 V0 Z"/></g>
<g fill="#c8324a" transform="translate(36.8 179) scale(0.76)"><circle cx="0" cy="-19" r="4.6"/><path d="M-7,0 V-7 Q-7,-13 0,-13 Q7,-13 7,-7 V0 Z"/></g>
<g fill="#2a5ca8" transform="translate(60.6 179) scale(1)"><circle cx="0" cy="-19" r="4.6"/><path d="M-7,0 V-7 Q-7,-13 0,-13 Q7,-13 7,-7 V0 Z"/></g>
<g fill="#2a5ca8" transform="translate(84.4 179) scale(1)"><circle cx="0" cy="-19" r="4.6"/><path d="M-7,0 V-7 Q-7,-13 0,-13 Q7,-13 7,-7 V0 Z"/></g>
<rect x="97.2" y="152" width="22" height="44" rx="5" fill="#f4dc8e" stroke="#0f1620" stroke-width="1.4"/><g fill="#2a5ca8" transform="translate(108.2 179) scale(1)"><circle cx="0" cy="-19" r="4.6"/><path d="M-7,0 V-7 Q-7,-13 0,-13 Q7,-13 7,-7 V0 Z"/></g><text x="108.2" y="192" font-size="13" text-anchor="middle">5</text>
<g fill="#2a5ca8" transform="translate(132.0 179) scale(1)"><circle cx="0" cy="-19" r="4.6"/><path d="M-7,0 V-7 Q-7,-13 0,-13 Q7,-13 7,-7 V0 Z"/></g>
<g fill="#c8324a" transform="translate(155.8 179) scale(0.76)"><circle cx="0" cy="-19" r="4.6"/><path d="M-7,0 V-7 Q-7,-13 0,-13 Q7,-13 7,-7 V0 Z"/></g>
<g fill="#c8324a" transform="translate(179.6 179) scale(0.76)"><circle cx="0" cy="-19" r="4.6"/><path d="M-7,0 V-7 Q-7,-13 0,-13 Q7,-13 7,-7 V0 Z"/></g>
<g fill="#2a5ca8" transform="translate(203.4 179) scale(1)"><circle cx="0" cy="-19" r="4.6"/><path d="M-7,0 V-7 Q-7,-13 0,-13 Q7,-13 7,-7 V0 Z"/></g>
<rect x="216.2" y="152" width="22" height="44" rx="5" fill="#f4dc8e" stroke="#0f1620" stroke-width="1.4"/><g fill="#2a5ca8" transform="translate(227.2 179) scale(1)"><circle cx="0" cy="-19" r="4.6"/><path d="M-7,0 V-7 Q-7,-13 0,-13 Q7,-13 7,-7 V0 Z"/></g><text x="227.2" y="192" font-size="13" text-anchor="middle">10</text>
<g fill="#2a5ca8" transform="translate(13.0 227) scale(1)"><circle cx="0" cy="-19" r="4.6"/><path d="M-7,0 V-7 Q-7,-13 0,-13 Q7,-13 7,-7 V0 Z"/></g>
<g fill="#2a5ca8" transform="translate(36.8 227) scale(1)"><circle cx="0" cy="-19" r="4.6"/><path d="M-7,0 V-7 Q-7,-13 0,-13 Q7,-13 7,-7 V0 Z"/></g>
<g fill="#c8324a" transform="translate(60.6 227) scale(0.76)"><circle cx="0" cy="-19" r="4.6"/><path d="M-7,0 V-7 Q-7,-13 0,-13 Q7,-13 7,-7 V0 Z"/></g>
<g fill="#2a5ca8" transform="translate(84.4 227) scale(1)"><circle cx="0" cy="-19" r="4.6"/><path d="M-7,0 V-7 Q-7,-13 0,-13 Q7,-13 7,-7 V0 Z"/></g>
<rect x="97.2" y="200" width="22" height="44" rx="5" fill="#f4dc8e" stroke="#0f1620" stroke-width="1.4"/><g fill="#2a5ca8" transform="translate(108.2 227) scale(1)"><circle cx="0" cy="-19" r="4.6"/><path d="M-7,0 V-7 Q-7,-13 0,-13 Q7,-13 7,-7 V0 Z"/></g><text x="108.2" y="240" font-size="13" text-anchor="middle">15</text>
<g fill="#2a5ca8" transform="translate(132.0 227) scale(1)"><circle cx="0" cy="-19" r="4.6"/><path d="M-7,0 V-7 Q-7,-13 0,-13 Q7,-13 7,-7 V0 Z"/></g>
<g fill="#2a5ca8" transform="translate(155.8 227) scale(1)"><circle cx="0" cy="-19" r="4.6"/><path d="M-7,0 V-7 Q-7,-13 0,-13 Q7,-13 7,-7 V0 Z"/></g>
<g fill="#2a5ca8" transform="translate(179.6 227) scale(1)"><circle cx="0" cy="-19" r="4.6"/><path d="M-7,0 V-7 Q-7,-13 0,-13 Q7,-13 7,-7 V0 Z"/></g>
<g fill="#c8324a" transform="translate(203.4 227) scale(0.76)"><circle cx="0" cy="-19" r="4.6"/><path d="M-7,0 V-7 Q-7,-13 0,-13 Q7,-13 7,-7 V0 Z"/></g>
<rect x="216.2" y="200" width="22" height="44" rx="5" fill="#f4dc8e" stroke="#0f1620" stroke-width="1.4"/><g fill="#2a5ca8" transform="translate(227.2 227) scale(1)"><circle cx="0" cy="-19" r="4.6"/><path d="M-7,0 V-7 Q-7,-13 0,-13 Q7,-13 7,-7 V0 Z"/></g><text x="227.2" y="240" font-size="13" text-anchor="middle">20</text>
<text x="6" y="271" font-size="14" font-weight="600">Stratifierat: 3 vuxna, 1 barn</text>
<g fill="#2a5ca8" transform="translate(13.0 306) scale(1)"><circle cx="0" cy="-19" r="4.6"/><path d="M-7,0 V-7 Q-7,-13 0,-13 Q7,-13 7,-7 V0 Z"/></g>
<g fill="#c8324a" transform="translate(36.8 306) scale(0.76)"><circle cx="0" cy="-19" r="4.6"/><path d="M-7,0 V-7 Q-7,-13 0,-13 Q7,-13 7,-7 V0 Z"/></g>
<g fill="#2a5ca8" transform="translate(60.6 306) scale(1)"><circle cx="0" cy="-19" r="4.6"/><path d="M-7,0 V-7 Q-7,-13 0,-13 Q7,-13 7,-7 V0 Z"/></g>
<rect x="73.4" y="279" width="22" height="44" rx="5" fill="#f4dc8e" stroke="#0f1620" stroke-width="1.4"/><g fill="#2a5ca8" transform="translate(84.4 306) scale(1)"><circle cx="0" cy="-19" r="4.6"/><path d="M-7,0 V-7 Q-7,-13 0,-13 Q7,-13 7,-7 V0 Z"/></g><text x="84.4" y="319" font-size="13" text-anchor="middle">4</text>
<g fill="#2a5ca8" transform="translate(108.2 306) scale(1)"><circle cx="0" cy="-19" r="4.6"/><path d="M-7,0 V-7 Q-7,-13 0,-13 Q7,-13 7,-7 V0 Z"/></g>
<g fill="#2a5ca8" transform="translate(132.0 306) scale(1)"><circle cx="0" cy="-19" r="4.6"/><path d="M-7,0 V-7 Q-7,-13 0,-13 Q7,-13 7,-7 V0 Z"/></g>
<g fill="#c8324a" transform="translate(155.8 306) scale(0.76)"><circle cx="0" cy="-19" r="4.6"/><path d="M-7,0 V-7 Q-7,-13 0,-13 Q7,-13 7,-7 V0 Z"/></g>
<g fill="#c8324a" transform="translate(179.6 306) scale(0.76)"><circle cx="0" cy="-19" r="4.6"/><path d="M-7,0 V-7 Q-7,-13 0,-13 Q7,-13 7,-7 V0 Z"/></g>
<rect x="192.4" y="279" width="22" height="44" rx="5" fill="#f4dc8e" stroke="#0f1620" stroke-width="1.4"/><g fill="#2a5ca8" transform="translate(203.4 306) scale(1)"><circle cx="0" cy="-19" r="4.6"/><path d="M-7,0 V-7 Q-7,-13 0,-13 Q7,-13 7,-7 V0 Z"/></g><text x="203.4" y="319" font-size="13" text-anchor="middle">9</text>
<g fill="#2a5ca8" transform="translate(227.2 306) scale(1)"><circle cx="0" cy="-19" r="4.6"/><path d="M-7,0 V-7 Q-7,-13 0,-13 Q7,-13 7,-7 V0 Z"/></g>
<g fill="#2a5ca8" transform="translate(13.0 354) scale(1)"><circle cx="0" cy="-19" r="4.6"/><path d="M-7,0 V-7 Q-7,-13 0,-13 Q7,-13 7,-7 V0 Z"/></g>
<g fill="#2a5ca8" transform="translate(36.8 354) scale(1)"><circle cx="0" cy="-19" r="4.6"/><path d="M-7,0 V-7 Q-7,-13 0,-13 Q7,-13 7,-7 V0 Z"/></g>
<rect x="49.6" y="327" width="22" height="44" rx="5" fill="#f4dc8e" stroke="#0f1620" stroke-width="1.4"/><g fill="#c8324a" transform="translate(60.6 354) scale(0.76)"><circle cx="0" cy="-19" r="4.6"/><path d="M-7,0 V-7 Q-7,-13 0,-13 Q7,-13 7,-7 V0 Z"/></g><text x="60.6" y="367" font-size="13" text-anchor="middle">13</text>
<g fill="#2a5ca8" transform="translate(84.4 354) scale(1)"><circle cx="0" cy="-19" r="4.6"/><path d="M-7,0 V-7 Q-7,-13 0,-13 Q7,-13 7,-7 V0 Z"/></g>
<g fill="#2a5ca8" transform="translate(108.2 354) scale(1)"><circle cx="0" cy="-19" r="4.6"/><path d="M-7,0 V-7 Q-7,-13 0,-13 Q7,-13 7,-7 V0 Z"/></g>
<rect x="121.0" y="327" width="22" height="44" rx="5" fill="#f4dc8e" stroke="#0f1620" stroke-width="1.4"/><g fill="#2a5ca8" transform="translate(132.0 354) scale(1)"><circle cx="0" cy="-19" r="4.6"/><path d="M-7,0 V-7 Q-7,-13 0,-13 Q7,-13 7,-7 V0 Z"/></g><text x="132.0" y="367" font-size="13" text-anchor="middle">16</text>
<g fill="#2a5ca8" transform="translate(155.8 354) scale(1)"><circle cx="0" cy="-19" r="4.6"/><path d="M-7,0 V-7 Q-7,-13 0,-13 Q7,-13 7,-7 V0 Z"/></g>
<g fill="#2a5ca8" transform="translate(179.6 354) scale(1)"><circle cx="0" cy="-19" r="4.6"/><path d="M-7,0 V-7 Q-7,-13 0,-13 Q7,-13 7,-7 V0 Z"/></g>
<g fill="#c8324a" transform="translate(203.4 354) scale(0.76)"><circle cx="0" cy="-19" r="4.6"/><path d="M-7,0 V-7 Q-7,-13 0,-13 Q7,-13 7,-7 V0 Z"/></g>
<g fill="#2a5ca8" transform="translate(227.2 354) scale(1)"><circle cx="0" cy="-19" r="4.6"/><path d="M-7,0 V-7 Q-7,-13 0,-13 Q7,-13 7,-7 V0 Z"/></g>
</svg>

De utvalda är markerade med gult. Barnen är röda och mindre.
:::

## Felkällor

Statistiska undersökningar kan ge felaktiga resultat. Orsaker till
felaktiga resultat kallas **felkällor**.

Fel som beror på att urvalet inte representerar populationen kallas
**urvalsfel**. Säg att man vill veta hur vanligt det är att tro på Gud i en
stad och ställer frågan utanför en kyrka. De som besöker kyrkan är oftare
troende än andra i staden. Andelen som svarar ja blir därför för hög, hur
många man än frågar.

Fel som gör att de insamlade värdena blir felaktiga kallas **mätfel**. En
felgraderad linjal ger mätfel. I en enkät kan mätfel bero på att

- svarsalternativen inte täcker in alla möjliga svar
- frågan är känslig, så att alla inte svarar ärligt
- frågan är otydlig eller **ledande**. En ledande fråga styr den som svarar mot
  ett visst svar.

| Fråga | Bedömning |
| --- | --- |
| "Matematik är väl ett roligt ämne?" | Mycket ledande. Ordet "väl" visar vilket svar som väntas. |
| "Är matematik ett roligt ämne?" | Ledande. Bara ordet "roligt" nämns. |
| "Är matematik roligt och viktigt?" | Två frågor i en, en **dubbelfråga**. Vad svarar den som bara tycker att det är viktigt? |
| "Vad tycker du om matematik?" | Bra. Alla svar är lika lätta att ge. |

De tillfrågade som inte svarar är undersökningens **svarsbortfall**. Man
måste ta hänsyn till bortfallet om det är stort, eller om man kan misstänka
att de som inte svarade skulle ha svarat annorlunda än de andra.

::: exempel "Exempel 1 — Granska en enkätfråga (Grund)"
hjälpmedel: utan
**Du vill undersöka uppfattningen om språk och ställer nedanstående fråga
i en enkät:**

> Vilket språk tycker du är vackrast: spanska eller franska?<br>
> ☐ Katalanska<br>
> ☐ Franska

**Finns det några problem med undersökningen?**

::: handskrift
typ: enkatfraga
:::

::: textlosning
Vi läser frågan och alternativen och letar efter brister:

1. Den som inte tycker att något av språken är vackrast har inget att kryssa i.
   Alternativet "Inget" saknas.
2. Den som inte vet hur till exempel katalanska låter kan inte heller svara.
   Alternativet "Vet ej" saknas.
3. Frågan och alternativen handlar om olika språk. Frågan nämner spanska, men
   alternativet är katalanska.

**Svar:** Ja, alternativen är ofullständiga och stämmer inte med frågan.
:::
:::

::: exempel "Exempel 2 — Ta hänsyn till bortfallet (Mellan)"
hjälpmedel: räknare
**En kommun vill veta vad invånarna tycker om att bygga ett nytt utegym. En
enkät skickades till 1 000 slumpvis utvalda invånare. Frågan var "Är du positiv
eller negativ till att kommunen bygger ett nytt utegym?". Resultatet blev**

$$
\left[\begin{array}{l}
\text{Positiv: 420 st} \\
\text{Negativ: 380 st} \\
\text{Vet ej: 80 st}
\end{array}\right]
$$

**a) Hur stor andel av dem som svarade var positiva till ett nytt utegym?<br>b) Hur stort var bortfallet procentuellt?<br>c) Om vi tar hänsyn till bortfallet, mellan vilka värden kan andelen positiva till ett nytt utegym ligga?**

::: handskrift
typ: bortfall
:::

::: textlosning
**a)** Vi har 420 positiva av $420 + 380 + 80 = 880$ svarande. Andelen
positiva är då

$$
\frac{420}{880} = 0{,}477\ldots \approx 0{,}48 = 48\ \%
$$

**Svar:** 48 %

**b)** 1 000 enkäter skickades ut och 880 svarade. Antalet i bortfallet är
alltså $1\,000 - 880 = 120$ st. Som andel av alla 1 000 blir det

$$
\frac{120}{1\,000} = 0{,}12 = 12\ \%
$$

**Svar:** 12 %

**c)** Vi får den *undre* gränsen om ingen i bortfallet är positiv.
Antalet positiva är i så fall fortfarande 420 och andelen är då

$$
\frac{420}{1\,000} = 0{,}42 = 42\ \%
$$

Den *övre* gränsen fås om alla i bortfallet är positiva. Antalet positiva
är i så fall $420 + 120 = 540$ st, vilket ger andelen

$$
\frac{540}{1\,000} = 0{,}54 = 54\ \%
$$

**Svar:** Mellan 42 % och 54 %.
:::
:::

::: sammanfattning "Sammanfattning"

::: sampunkt "Grundbegrepp"
- **Data**: informationen som behandlas.
- **Population**: hela den mängd undersökningen handlar om.
- **Totalundersökning**: hela populationen undersöks. Tar ofta lång tid.
- **Stickprovs&shy;undersökning**: bara en del, ett **stickprov**, undersöks.
  Mindre säkert men lättare att genomföra.
:::

::: sampunkt "Tre urvalsmetoder"
- **Obundet slumpmässigt**: alla har lika stor chans. Tal lottas fram.
- **Systematiskt**: efter ett system, till exempel var femte på en lista.
  **Inte slumpmässigt**, om inte listan slumpats först.
- **Stratifierat**: varje grupp får **lika stor andel** i stickprovet som i
  populationen.
:::

::: sampunkt "Felkällor"
- **Urvalsfel**: urvalet representerar inte populationen, som när man frågar
  om gudstro utanför en kyrka.
- **Mätfel**: värdena blir felaktiga, till exempel av ett felaktigt
  mätinstrument, en dålig fråga eller alternativ som inte täcker alla svar.
:::

::: sampunkt "Frågor i en enkät"
- **Ledande fråga**: styr mot ett visst svar. "Matematik är väl roligt?"
- **Dubbelfråga**: två frågor i en. "Är matematik roligt och viktigt?"
- **Bra fråga**: "Vad tycker du om matematik?"
:::

::: sampunkt "Svarsbortfall"
- De tillfrågade som **inte svarar**.
- Ta hänsyn till bortfallet om det är stort, eller om de kan tänkas tycka
  annorlunda.
- Ange då ett **intervall**: från att ingen i bortfallet är positiv till att
  alla är det.
:::
:::
