---
id: ma1c-5.8
title: Komplementhändelse
course: Matematik nivå 1c
chapter: Statistik och sannolikhetslära
chapterNumber: 5
section: '5.8'
---

# Komplementhändelse

**Komplementhändelsen** till en händelse är att händelsen *inte*
inträffar. Den är alltså händelsens motsats, och den består av alla utfall
som inte ingår i händelsen. När man kastar en tärning är till exempel
komplementhändelsen till "att slå ett jämnt tal" att slå ett udda tal.

Antingen inträffar händelsen, eller så gör den det inte. Därför är
sannolikheten för en händelse plus sannolikheten för dess
komplementhändelse alltid 1, det vill säga 100 %.

::: formel "Sannolikhet med komplementhändelse"
$$
P(\text{händelse}) = 1 - P(\text{komplementhändelse})
$$

::: härledning "Härledning — Sannolikhet med komplementhändelse"
Vi skriver $P(\text{h})$ för sannolikheten för händelsen och $P(\text{k})$
för sannolikheten för komplementhändelsen. Tillsammans är de 1:

$$
P(\text{h}) + P(\text{k}) = 1
$$

Vi subtraherar $P(\text{k})$ från båda led:

$$
P(\text{h}) + P(\text{k}) \mathbin{\boldsymbol{-}} \boldsymbol{P(\textbf{k})} = 1 \mathbin{\boldsymbol{-}} \boldsymbol{P(\textbf{k})}
$$

$$
P(\text{h}) = 1 - P(\text{k})
$$

Därmed är formeln visad.
:::
:::

Komplementhändelsen är särskilt användbar när vi söker sannolikheten för
**minst en** eller **åtminstone en**. Minst en kan betyda en, två, tre
eller ännu fler, men motsatsen är bara en enda sak: ingen alls.

$$
P(\text{minst en}) = 1 - P(\text{ingen})
$$

::: exempel "Exempel 1 — Ange komplementhändelsen (Grund)"
hjälpmedel: utan
**Vad är komplementhändelsen till att<br>a) det regnar?<br>b) dra ett hjärter ur en kortlek?<br>c) slå minst en femma på en tärning?**

::: handskrift
typ: komplementhandelse
:::

::: textlosning
**a)** "Att det snöar"? Nej, när det inte regnar behöver det inte snöa.
Det kan vara uppehåll. "Att det är soligt"? Nej, det kan vara mulet utan
att regna.

Det fungerar alltid att sätta ett "inte" i händelsen. Ofta går det att
hitta ett tydligare sätt att säga samma sak, men här är det svårt.

**Svar:** Att det inte regnar.

**b)** Komplementhändelsen är att inte dra ett hjärter. Kortleken har fyra
färger, så då är kortet ett spader, klöver eller ruter.

**Svar:** Att dra ett spader, klöver eller ruter.

**c)** Minst en femma betyder 5 eller 6. Då blir 1, 2, 3 och 4 kvar, och
det kan vi uttrycka som "högst en fyra".

**Svar:** Att slå högst en fyra.
:::
:::

::: exempel "Exempel 2 — Minst en sexa med fem tärningar (Mellan)"
hjälpmedel: räknare
**Vad är sannolikheten att få minst en sexa vid kast med fem vanliga
tärningar?**

::: handskrift
typ: minstensexa
:::

::: textlosning
Minst en sexa kan vi få på väldigt många sätt: en, två, tre, fyra eller
fem sexor, på olika tärningar. Det är mycket enklare att räkna på
komplementhändelsen "ingen sexa".

Sannolikheten att inte få en sexa med en tärning är $\dfrac{5}{6}$.
Tärningarna påverkar inte varandra, så för fem tärningar gäller

$$
P(\text{ingen sexa}) = \left(\frac{5}{6}\right)^5 = \frac{3\,125}{7\,776} = 0{,}401\ldots
$$

Sannolikheten för minst en sexa är resten upp till 1:

$$
P(\text{minst en sexa}) = 1 - 0{,}401\ldots = 0{,}598\ldots \approx 0{,}60 = 60\ \%
$$

**Svar:** Cirka 60 %
:::
:::

::: exempel "Exempel 3 — Minst en vänsterhänt (Mellan)"
hjälpmedel: räknare
**I ett handbollslag finns 12 spelare, och 4 av dem är vänsterhänta. Tre av
spelarna lottas ut till en intervju. Vad är sannolikheten att minst en av
dem är vänsterhänt?**

::: handskrift
typ: minstenvansterhant
:::

::: textlosning
Komplementhändelsen är "ingen vänsterhänt", alltså att alla tre är
högerhänta. Från början är $12 - 4 = 8$ av de 12 spelarna högerhänta.

Samma spelare kan inte lottas ut två gånger, så det är som att dra *utan
återläggning*. Sannolikheten ändras för varje spelare som lottas ut: 8 av
12, sedan 7 av 11 och sist 6 av 10.

$$
P(\text{ingen vänsterhänt}) = \frac{8}{12} \cdot \frac{7}{11} \cdot \frac{6}{10} = \frac{336}{1\,320} = 0{,}254\ldots
$$

$$
P(\text{minst en vänsterhänt}) = 1 - 0{,}254\ldots = 0{,}745\ldots \approx 0{,}75 = 75\ \%
$$

**Svar:** Cirka 75 %
:::
:::

::: fördjupning "Fördjupning — Födelsedagsparadoxen"
**Hur många personer måste vara i ett rum för att det ska vara mer än
50 % chans att minst två av dem fyller år på samma dag?**

Stanna upp och gissa innan du läser vidare. Ett år har 365 dagar. Hur
många personer tror du krävs?

De flesta gissar högt, och resonemangen låter kloka:

- **"Ungefär 183, hälften av 365."** Tanken bakom: för att chansen ska
  komma över hälften borde väl mer än hälften av årets dagar behöva vara
  "upptagna"?
- **"Minst 100."** Tanken bakom: chansen att två bestämda personer delar
  födelsedag är ju bara $\dfrac{1}{365} \approx 0{,}3\ \%$. Då borde det
  väl krävas väldigt många människor innan något händer?

Båda resonemangen gör samma tankefel: de räknar som om frågan gällde en
*bestämd* person eller en *bestämd* dag. Men frågan gäller **vilket par
som helst, vilken dag som helst**, och det ändrar allt.

**Svaret: det räcker med 23 personer.** I en grupp på 23 slumpvis valda
personer är sannolikheten 50,7 % att minst två delar födelsedag. Det är
färre än i många skolklasser. På en fotbollsplan står för övrigt exakt
23 personer (två lag om elva spelare plus domaren), så i drygt varannan
match delar två personer på planen födelsedag. Slutsatsen känns så orimlig
att den har fått namnet **födelsedagsparadoxen**, trots att den inte är
någon paradox, utan helt vanlig sannolikhetslära.

**Därför räcker 23: räkna med komplementhändelsen.** Att räkna direkt på
"minst två delar födelsedag" är hopplöst, för det kan ske på oöverskådligt
många sätt: exakt två delar, tre delar, två olika par delar var sin dag
och så vidare. Men komplementhändelsen är *en enda* sak: **ingen delar
födelsedag.** Precis som i exemplen räknar vi på den i stället.

Låt personerna komma in i rummet en i taget:

- Person 1 får fylla år vilken dag som helst: $\dfrac{365}{365}$.
- Person 2 måste undvika en upptagen dag: $\dfrac{364}{365}$.
- Person 3 måste undvika två upptagna dagar: $\dfrac{363}{365}$.

$$
P(\text{ingen av tre delar}) = \frac{365}{365} \cdot \frac{364}{365} \cdot \frac{363}{365} = 0{,}9917\ldots
$$

$$
P(\text{minst två av tre delar}) = 1 - 0{,}9917\ldots = 0{,}0082\ldots \approx 0{,}8\ \%
$$

Varje ny person lägger till en faktor, som dessutom är lite mindre än
den förra. En produkt av många faktorer strax under 1 sjunker snabbare än
man anar. Med 23 personer är den sista faktorn $\dfrac{343}{365}$:

$$
P(\text{ingen delar}) = \frac{365}{365} \cdot \frac{364}{365} \cdot \frac{363}{365} \cdot \ldots \cdot \frac{343}{365} = 0{,}4927\ldots
$$

$$
P(\text{minst två delar}) = 1 - 0{,}4927\ldots = 0{,}5072\ldots \approx 50{,}7\ \%
$$

Ritar vi sannolikheten som funktion av antalet personer syns hur brant
kurvan stiger. **Dra i den röda punkten**, eller använd glidaren, och läs
av sannolikheten för vilken gruppstorlek du vill:

::: minisim
typ: fodelsedag
:::

Redan vid 30 personer är sannolikheten över 70 %, vid 41 över 90 % och
vid 57 hela 99 %. Först vid 366 personer (367 om vi räknar med
skottdagen) är det *garanterat* att två delar födelsedag, men kurvan
visar att det är nästan säkert långt tidigare.

**Nyckeln: antalet par växer mycket snabbt.** Det som lurar oss är att vi
tänker på *personer*, när vi borde tänka på *par*. Varje ny person som
kommer in i rummet kan dela födelsedag med **alla** som redan är där:
person 2 bildar 1 par, person 3 lägger till 2 nya par, person 4 lägger
till 3 nya, och person 23 lägger till hela 22 nya par. Figuren visar
paren som linjer:

::: figur
<svg viewBox="4 2 212 254" width="269" height="322" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="Tre grupper ritade som punkter med en linje mellan varje par: 3 personer ger 3 par, 5 personer ger 10 par och 8 personer ger 28 par. Antalet linjer växer mycket snabbare än antalet punkter."><line x1="56" y1="14" x2="87.2" y2="68" stroke="#2563c9" stroke-width="1.2" opacity="0.6"/><line x1="56" y1="14" x2="24.8" y2="68" stroke="#2563c9" stroke-width="1.2" opacity="0.6"/><line x1="87.2" y1="68" x2="24.8" y2="68" stroke="#2563c9" stroke-width="1.2" opacity="0.6"/><circle cx="56" cy="14" r="4.2" fill="#1f2530"/><circle cx="87.2" cy="68" r="4.2" fill="#1f2530"/><circle cx="24.8" cy="68" r="4.2" fill="#1f2530"/><text x="56" y="92" font-size="15" text-anchor="middle" fill="#1f2530">3 personer</text><text x="56" y="111" font-size="15" font-weight="600" text-anchor="middle" fill="#2563c9">3 par</text><line x1="160" y1="9" x2="192.3" y2="32.5" stroke="#2563c9" stroke-width="1.2" opacity="0.6"/><line x1="160" y1="9" x2="180" y2="70.5" stroke="#2563c9" stroke-width="1.2" opacity="0.6"/><line x1="160" y1="9" x2="140" y2="70.5" stroke="#2563c9" stroke-width="1.2" opacity="0.6"/><line x1="160" y1="9" x2="127.7" y2="32.5" stroke="#2563c9" stroke-width="1.2" opacity="0.6"/><line x1="192.3" y1="32.5" x2="180" y2="70.5" stroke="#2563c9" stroke-width="1.2" opacity="0.6"/><line x1="192.3" y1="32.5" x2="140" y2="70.5" stroke="#2563c9" stroke-width="1.2" opacity="0.6"/><line x1="192.3" y1="32.5" x2="127.7" y2="32.5" stroke="#2563c9" stroke-width="1.2" opacity="0.6"/><line x1="180" y1="70.5" x2="140" y2="70.5" stroke="#2563c9" stroke-width="1.2" opacity="0.6"/><line x1="180" y1="70.5" x2="127.7" y2="32.5" stroke="#2563c9" stroke-width="1.2" opacity="0.6"/><line x1="140" y1="70.5" x2="127.7" y2="32.5" stroke="#2563c9" stroke-width="1.2" opacity="0.6"/><circle cx="160" cy="9" r="4.2" fill="#1f2530"/><circle cx="192.3" cy="32.5" r="4.2" fill="#1f2530"/><circle cx="180" cy="70.5" r="4.2" fill="#1f2530"/><circle cx="140" cy="70.5" r="4.2" fill="#1f2530"/><circle cx="127.7" cy="32.5" r="4.2" fill="#1f2530"/><text x="160" y="92" font-size="15" text-anchor="middle" fill="#1f2530">5 personer</text><text x="160" y="111" font-size="15" font-weight="600" text-anchor="middle" fill="#2563c9">10 par</text><line x1="110" y1="130" x2="139.7" y2="142.3" stroke="#2563c9" stroke-width="1.2" opacity="0.6"/><line x1="110" y1="130" x2="152" y2="172" stroke="#2563c9" stroke-width="1.2" opacity="0.6"/><line x1="110" y1="130" x2="139.7" y2="201.7" stroke="#2563c9" stroke-width="1.2" opacity="0.6"/><line x1="110" y1="130" x2="110" y2="214" stroke="#2563c9" stroke-width="1.2" opacity="0.6"/><line x1="110" y1="130" x2="80.3" y2="201.7" stroke="#2563c9" stroke-width="1.2" opacity="0.6"/><line x1="110" y1="130" x2="68" y2="172" stroke="#2563c9" stroke-width="1.2" opacity="0.6"/><line x1="110" y1="130" x2="80.3" y2="142.3" stroke="#2563c9" stroke-width="1.2" opacity="0.6"/><line x1="139.7" y1="142.3" x2="152" y2="172" stroke="#2563c9" stroke-width="1.2" opacity="0.6"/><line x1="139.7" y1="142.3" x2="139.7" y2="201.7" stroke="#2563c9" stroke-width="1.2" opacity="0.6"/><line x1="139.7" y1="142.3" x2="110" y2="214" stroke="#2563c9" stroke-width="1.2" opacity="0.6"/><line x1="139.7" y1="142.3" x2="80.3" y2="201.7" stroke="#2563c9" stroke-width="1.2" opacity="0.6"/><line x1="139.7" y1="142.3" x2="68" y2="172" stroke="#2563c9" stroke-width="1.2" opacity="0.6"/><line x1="139.7" y1="142.3" x2="80.3" y2="142.3" stroke="#2563c9" stroke-width="1.2" opacity="0.6"/><line x1="152" y1="172" x2="139.7" y2="201.7" stroke="#2563c9" stroke-width="1.2" opacity="0.6"/><line x1="152" y1="172" x2="110" y2="214" stroke="#2563c9" stroke-width="1.2" opacity="0.6"/><line x1="152" y1="172" x2="80.3" y2="201.7" stroke="#2563c9" stroke-width="1.2" opacity="0.6"/><line x1="152" y1="172" x2="68" y2="172" stroke="#2563c9" stroke-width="1.2" opacity="0.6"/><line x1="152" y1="172" x2="80.3" y2="142.3" stroke="#2563c9" stroke-width="1.2" opacity="0.6"/><line x1="139.7" y1="201.7" x2="110" y2="214" stroke="#2563c9" stroke-width="1.2" opacity="0.6"/><line x1="139.7" y1="201.7" x2="80.3" y2="201.7" stroke="#2563c9" stroke-width="1.2" opacity="0.6"/><line x1="139.7" y1="201.7" x2="68" y2="172" stroke="#2563c9" stroke-width="1.2" opacity="0.6"/><line x1="139.7" y1="201.7" x2="80.3" y2="142.3" stroke="#2563c9" stroke-width="1.2" opacity="0.6"/><line x1="110" y1="214" x2="80.3" y2="201.7" stroke="#2563c9" stroke-width="1.2" opacity="0.6"/><line x1="110" y1="214" x2="68" y2="172" stroke="#2563c9" stroke-width="1.2" opacity="0.6"/><line x1="110" y1="214" x2="80.3" y2="142.3" stroke="#2563c9" stroke-width="1.2" opacity="0.6"/><line x1="80.3" y1="201.7" x2="68" y2="172" stroke="#2563c9" stroke-width="1.2" opacity="0.6"/><line x1="80.3" y1="201.7" x2="80.3" y2="142.3" stroke="#2563c9" stroke-width="1.2" opacity="0.6"/><line x1="68" y1="172" x2="80.3" y2="142.3" stroke="#2563c9" stroke-width="1.2" opacity="0.6"/><circle cx="110" cy="130" r="4.2" fill="#1f2530"/><circle cx="139.7" cy="142.3" r="4.2" fill="#1f2530"/><circle cx="152" cy="172" r="4.2" fill="#1f2530"/><circle cx="139.7" cy="201.7" r="4.2" fill="#1f2530"/><circle cx="110" cy="214" r="4.2" fill="#1f2530"/><circle cx="80.3" cy="201.7" r="4.2" fill="#1f2530"/><circle cx="68" cy="172" r="4.2" fill="#1f2530"/><circle cx="80.3" cy="142.3" r="4.2" fill="#1f2530"/><text x="110" y="232" font-size="15" text-anchor="middle" fill="#1f2530">8 personer</text><text x="110" y="251" font-size="15" font-weight="600" text-anchor="middle" fill="#2563c9">28 par</text></svg>
:::

I en grupp på $n$ personer finns det totalt $\dfrac{n \cdot (n-1)}{2}$
möjliga par. Med 23 personer blir det

$$
\frac{23 \cdot 22}{2} = 253\ \text{par}
$$

Det finns alltså **253 chanser** till en gemensam födelsedag, inte 23.
Varje par är som en lott med vinstchansen $\dfrac{1}{365}$, och med 253
lotter är det inte längre konstigt att någon av dem vinner. Diagrammet
visar hur antalet par växer:

::: figur
<svg viewBox="8 -6 212 254" width="288" height="345" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="Antalet möjliga par som funktion av antalet personer. Kurvan böjer allt brantare uppåt och når 253 par vid 23 personer."><line x1="95" y1="23.30000000000001" x2="95" y2="206" stroke="rgba(31,37,48,0.15)"/><text x="95" y="223" font-size="14" text-anchor="middle" fill="#1f2530">10</text><line x1="146" y1="23.30000000000001" x2="146" y2="206" stroke="rgba(31,37,48,0.15)"/><text x="146" y="223" font-size="14" text-anchor="middle" fill="#1f2530">20</text><line x1="197" y1="23.30000000000001" x2="197" y2="206" stroke="rgba(31,37,48,0.15)"/><text x="197" y="223" font-size="14" text-anchor="middle" fill="#1f2530">30</text><line x1="44" y1="164" x2="202.1" y2="164" stroke="rgba(31,37,48,0.15)"/><text x="38" y="169" font-size="14" text-anchor="end" fill="#1f2530">100</text><line x1="44" y1="122" x2="202.1" y2="122" stroke="rgba(31,37,48,0.15)"/><text x="38" y="127" font-size="14" text-anchor="end" fill="#1f2530">200</text><line x1="44" y1="80" x2="202.1" y2="80" stroke="rgba(31,37,48,0.15)"/><text x="38" y="85" font-size="14" text-anchor="end" fill="#1f2530">300</text><line x1="44" y1="38" x2="202.1" y2="38" stroke="rgba(31,37,48,0.15)"/><text x="38" y="43" font-size="14" text-anchor="end" fill="#1f2530">400</text><line x1="44" y1="206" x2="208" y2="206" stroke="#1f2530" stroke-width="1.6"/><polygon points="216,206 206,201.5 206,210.5" fill="#1f2530"/><line x1="44" y1="206" x2="44" y2="6" stroke="#1f2530" stroke-width="1.6"/><polygon points="44,-2 39.5,8 48.5,8" fill="#1f2530"/><polyline points="49.1,206 51.6,205.8 54.2,205.6 56.8,205.2 59.3,204.7 61.8,204.2 64.4,203.5 67,202.7 69.5,201.8 72,200.8 74.6,199.7 77.2,198.5 79.7,197.2 82.3,195.8 84.8,194.2 87.3,192.6 89.9,190.9 92.4,189 95,187.1 97.5,185.1 100.1,182.9 102.7,180.6 105.2,178.3 107.8,175.8 110.3,173.2 112.8,170.6 115.4,167.8 117.9,164.9 120.5,161.9 123,158.8 125.6,155.6 128.1,152.3 130.7,148.9 133.3,145.4 135.8,141.7 138.3,138 140.9,134.2 143.4,130.2 146,126.2 148.6,122.1 151.1,117.8 153.6,113.4 156.2,109 158.8,104.4 161.3,99.7 163.8,95 166.4,90.1 168.9,85.1 171.5,80 174,74.8 176.6,69.5 179.1,64.1 181.7,58.6 184.3,53 186.8,47.2 189.3,41.4 191.9,35.5 194.4,29.4 197,23.3" fill="none" stroke="#2563c9" stroke-width="2.4" stroke-linejoin="round"/><line x1="161.3" y1="206" x2="161.3" y2="99.7" stroke="#c8324a" stroke-width="1.4" stroke-dasharray="4 3"/><line x1="44" y1="99.7" x2="161.3" y2="99.7" stroke="#c8324a" stroke-width="1.4" stroke-dasharray="4 3"/><circle cx="161.3" cy="99.7" r="4" fill="#c8324a"/><text x="54" y="73.7" font-size="14" fill="#c8324a">23 personer</text><text x="54" y="90.7" font-size="14" fill="#c8324a">253 par</text><text x="52" y="8" font-size="14" fill="#1f2530">antal par</text><text x="216" y="242" font-size="14" text-anchor="end" fill="#1f2530">antal personer</text></svg>
:::

Tabellen visar antalet par och chansen att minst två personer delar
födelsedag:

| Personer | Par | Chans |
| --- | --- | --- |
| 5 | 10 | 2,7 % |
| 10 | 45 | 11,7 % |
| 15 | 105 | 25,3 % |
| 20 | 190 | 41,1 % |
| **23** | **253** | **50,7 %** |
| 30 | 435 | 70,6 % |
| 41 | 820 | 90,3 % |
| 50 | 1 225 | 97,0 % |
| 57 | 1 596 | 99,0 % |
| 70 | 2 415 | 99,9 % |

**"Men ingen delar ju *min* födelsedag!"** Det stämmer säkert. Frågar vi
efter sannolikheten att någon delar just *din* födelsedag räknas bara de
22 par som du själv ingår i, och med 23 personer i rummet är den
sannolikheten bara 5,9 %. För att den ska komma över 50 % krävs det 253
andra personer i rummet. Skillnaden mellan "något par" (253 chanser) och
"mitt par" (22 chanser) förklarar varför paradoxen känns omöjlig.

**Testa själv!** Räkningen bortser från skottdagen och antar att alla
dagar är lika vanliga. I verkligheten är födelsedagarna ojämnt fördelade
över året, vilket bara gör sannolikheten ännu lite högre. Nästa gång du är
i ett klassrum eller på en fest med minst 23 personer kan du fråga runt.
:::

::: sammanfattning "Sammanfattning"

::: sampunkt "Komplementhändelse"
- Händelsens **motsats**: att händelsen inte inträffar.
- Består av alla utfall som inte ingår i händelsen.
- Sannolikheterna för händelsen och komplementet är tillsammans **1**.
:::

::: sampunkt "Formeln"
$$
P(\text{händelse}) = 1 - P(\text{komplement})
$$

- Använd den när komplementet är lättare att räkna ut.
:::

::: sampunkt "Ange komplementet rätt"
- Till "det regnar": att det **inte** regnar.
- Till "dra ett hjärter": att dra ett spader, klöver eller ruter.
- Till "**minst** en femma": att slå **högst** en fyra.
:::

::: sampunkt "Nyckelorden minst en"
- Komplementet till "minst en" eller "åtminstone en" är **ingen alls**.

$$
P(\text{minst en}) = 1 - P(\text{ingen})
$$
:::

::: sampunkt "Minst en sexa, fem tärningar"
- Oberoende: samma faktor varje gång.

$$
1 - \left(\frac{5}{6}\right)^{5} \approx 60\ \%
$$
:::

::: sampunkt "Minst en av 4 bland 12, tre dras"
- Utan återläggning: faktorerna ändras.

$$
1 - \frac{8}{12} \cdot \frac{7}{11} \cdot \frac{6}{10} \approx 75\ \%
$$
:::
:::
