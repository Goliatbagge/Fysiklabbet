---
id: ma1c-5.5
title: Experimentella sannolikheter
course: Matematik nivå 1c
chapter: Statistik och sannolikhetslära
chapterNumber: 5
section: '5.5'
---

# Experimentella sannolikheter

::: förklaring "Introduktion — Att träffas av en meteorit"
Vad är sannolikheten att en människa någon gång träffas av en meteorit?
Det finns två möjliga utfall:

1. Man blir träffad.
2. Man blir inte träffad.

Enligt den klassiska sannolikhetsdefinitionen skulle sannolikheten då
vara

$$
P(\text{träffas av en meteorit}) = \frac{1}{2} = 0{,}5 = 50\ \%
$$

*Det stämmer såklart inte. Men varför fungerar inte den klassiska
sannolikhetsdefinitionen här?*

Den gäller bara när alla utfall är lika sannolika, och det är inte de här
två utfallen.

*Hur kan man då ta reda på sannolikheten?*

Man får undersöka hur ofta det faktiskt händer. Och det har hänt! I
november 1954 slog en meteorit genom taket på ett hus i Alabama i USA och
träffade Ann Hodges, som låg och vilade i soffan. Hon fick ett stort
blåmärke men överlevde.

Geologen Stephen A. Nelson har uppskattat att risken att under sin livstid
dö av ett nedslag från rymden i närheten är ungefär 1 på 1 600 000. Som
jämförelse uppskattade han risken att dö i en bilolycka i USA till ungefär
1 på 90.
:::

När utfallen inte är lika sannolika kan sannolikheten i stället bestämmas
med upprepade försök. Då får man en **experimentell sannolikhet**. Man
räknar hur stor andel av försöken som händelsen inträffar i, och den
andelen kallas **relativ frekvens**.

::: formel "Relativ frekvens"
$$
\text{relativ frekvens} = \frac{\text{frekvensen}}{\text{antalet försök}}
$$

Frekvensen är antalet gånger händelsen inträffar.
:::

Om det till exempel blir mål på 34 av 50 straffar är den relativa
frekvensen för mål

$$
\frac{34}{50} = 0{,}68 = 68\ \%
$$

Den relativa frekvensen används som ett ungefärligt värde på
sannolikheten. Ju fler försök man gör, desto säkrare blir värdet.

::: exempel "Exempel 1 — Straffläggningen (Grund)"
hjälpmedel: utan
**Asllani lägger 200 straffar på Musovic. Resultatet antecknas löpande i
tabellen nedan.**

| Straffar | Mål | Relativ frekvens för mål |
| --- | --- | --- |
| 1 | 1 | 100 % |
| 2 | 1 | 50 % |
| 5 | 2 | 40 % |
| 10 | 5 | 50 % |
| 50 | 34 | 68 % |
| 100 | 70 | 70 % |
| 200 | 139 | 70 % |

**Vad är sannolikheten i procent att nästa straff<br>a) blir mål?&emsp;&emsp;b) inte blir mål?**

::: handskrift
typ: relativfrekvens
:::

::: textlosning
**a)** Värdet är säkrast efter flest försök. Vi använder därför den
relativa frekvensen efter alla 200 straffar:

$$
P(\text{mål}) \approx \frac{139}{200} = 0{,}695 \approx 70\ \%
$$

**Svar:** Cirka 70 %

**b)** Antingen blir det mål eller så blir det inte mål. De två
sannolikheterna är därför tillsammans 100 %:

$$
P(\text{inte mål}) \approx 100\ \% - 70\ \% = 30\ \%
$$

**Svar:** Cirka 30 %
:::
:::

Diagrammet nedan visar värdena i tabellen. Efter få straffar hoppar den
relativa frekvensen kraftigt, eftersom varje ny straff betyder mycket.
Efter många straffar **stabiliserar** den sig, här kring 70 %:

::: figur
<svg viewBox="8 6 350 210" width="415" height="249" xmlns="http://www.w3.org/2000/svg" font-family="Segoe UI, Helvetica, Arial, sans-serif" role="img" aria-label="Diagram över den relativa frekvensen för mål. Den börjar på 100 procent, faller till 40 procent efter 5 straffar och ligger kring 70 procent efter 100 och 200 straffar."><line x1="52" y1="105" x2="330" y2="105" stroke="#d9d2c0" stroke-width="1"/><line x1="52" y1="40" x2="330" y2="40" stroke="#d9d2c0" stroke-width="1"/><line x1="119.5" y1="40" x2="119.5" y2="170" stroke="#d9d2c0" stroke-width="1"/><line x1="187" y1="40" x2="187" y2="170" stroke="#d9d2c0" stroke-width="1"/><line x1="254.5" y1="40" x2="254.5" y2="170" stroke="#d9d2c0" stroke-width="1"/><line x1="322" y1="40" x2="322" y2="170" stroke="#d9d2c0" stroke-width="1"/><line x1="52" y1="79" x2="330" y2="79" stroke="#b23a2e" stroke-width="1.6" stroke-dasharray="6 5"/><line x1="52" y1="170" x2="340" y2="170" stroke="#1f2530" stroke-width="1.6"/><polygon points="350,170 339,165 339,175" fill="#1f2530"/><line x1="52" y1="170" x2="52" y2="22" stroke="#1f2530" stroke-width="1.6"/><polygon points="52,12 47,23 57,23" fill="#1f2530"/><g stroke="#1d5fa8" stroke-width="2.4" stroke-linecap="round"><line x1="53.4" y1="40" x2="54.7" y2="105"/><line x1="54.7" y1="105" x2="58.8" y2="118"/><line x1="58.8" y1="118" x2="65.5" y2="105"/><line x1="65.5" y1="105" x2="119.5" y2="81.6"/><line x1="119.5" y1="81.6" x2="187" y2="79"/><line x1="187" y1="79" x2="322" y2="79.6"/></g><circle cx="53.4" cy="40" r="3.6" fill="#1d5fa8"/><circle cx="54.7" cy="105" r="3.6" fill="#1d5fa8"/><circle cx="58.8" cy="118" r="3.6" fill="#1d5fa8"/><circle cx="65.5" cy="105" r="3.6" fill="#1d5fa8"/><circle cx="119.5" cy="81.6" r="3.6" fill="#1d5fa8"/><circle cx="187" cy="79" r="3.6" fill="#1d5fa8"/><circle cx="322" cy="79.6" r="3.6" fill="#1d5fa8"/><text x="44" y="24" font-size="16" text-anchor="end" fill="#1f2530">%</text><text x="64" y="24" font-size="16" text-anchor="start" fill="#1f2530">relativ frekvens</text><text x="44" y="45.5" font-size="16" text-anchor="end" fill="#1f2530">100</text><text x="44" y="84.5" font-size="16" text-anchor="end" fill="#b23a2e">70</text><text x="44" y="110.5" font-size="16" text-anchor="end" fill="#1f2530">50</text><text x="44" y="175.5" font-size="16" text-anchor="end" fill="#1f2530">0</text><text x="119.5" y="189" font-size="16" text-anchor="middle" fill="#1f2530">50</text><text x="187" y="189" font-size="16" text-anchor="middle" fill="#1f2530">100</text><text x="254.5" y="189" font-size="16" text-anchor="middle" fill="#1f2530">150</text><text x="322" y="189" font-size="16" text-anchor="middle" fill="#1f2530">200</text><text x="352" y="210" font-size="16" text-anchor="end" fill="#1f2530">antal straffar</text></svg>
:::

Statistik över något som redan har hänt kan användas på samma sätt som ett
försök. Då är varje person eller händelse i statistiken ett försök.

::: exempel "Exempel 2 — Flicka eller pojke? (Grund)"
hjälpmedel: räknare
**Under 2022 föddes 50 858 flickor och 53 876 pojkar i Sverige, enligt
Statistikmyndigheten SCB. Vad är sannolikheten att ett barn som föds är en
flicka? Ange svaret i procent med en decimal.**

::: handskrift
typ: flickapojke
:::

::: textlosning
Varje fött barn är ett försök. Antalet försök är alltså alla barn som
föddes:

$$
50\,858 + 53\,876 = 104\,734
$$

Sannolikheten är den relativa frekvensen för flickor:

$$
P(\text{flicka}) \approx \frac{50\,858}{104\,734} = 0{,}4855\ldots \approx 48{,}6\ \%
$$

**Svar:** Cirka 48,6 %
:::
:::

::: sammanfattning "Sammanfattning"

::: sampunkt "När den klassiska definitionen inte räcker"
- Den kräver att alla utfall är **lika sannolika**.
- Mål och miss på en straff är två utfall, men de är inte lika
  sannolika.
:::

::: sampunkt "Experimentell sannolikhet"
- Bestäms med **upprepade försök**, som relativ frekvens:

$$
\text{relativ frekvens} = \frac{\text{frekvensen}}{\text{antalet försök}}
$$

- **Frekvensen** är antalet gånger händelsen inträffar.
:::

::: sampunkt "Fler försök ger säkrare värde"
- Efter få försök hoppar värdet kraftigt.
- Efter många försök **stabiliserar** det sig.
- Använd därför alltid **alla** försök.
:::

::: sampunkt "Statistik som försök"
- Verklig statistik fungerar som ett stort försök.
- 50 858 flickor av 104 734 födda barn ger sannolikheten cirka 48,6 %.
:::
:::
