---
id: ma3b-6.5
title: Annuitetslån
course: Matematik fortsättning nivå 1b
chapter: Geometrisk summa
chapterNumber: 6
section: '6.5'
---

# Annuitetslån

Den som köper en bil eller en bostad har sällan hela summan på kontot och
tar därför ett **lån**. Lånet betalas tillbaka med regelbundna
betalningar, och varje betalning består av två delar:

- **Amortering**: den del som betalar tillbaka själva lånet, så att
  skulden minskar.
- **Ränta**: priset för att låna. Räntan räknas på den skuld som finns
  kvar.

I Matematik nivå 1b räknade vi på lån med **rak amortering**. Då
amorterar man lika mycket varje gång. Skulden minskar, så räntan blir
mindre för varje betalning, och därför blir den första betalningen
störst och den sista minst.

## Lika stor betalning varje gång

Med ett **annuitetslån** betalar man i stället **lika mycket varje
gång**. Det belopp som betalas varje gång kallas **annuitet**. Annuiteten
består också av ränta och amortering, men fördelningen mellan dem
ändras. I början är skulden stor, så räntedelen är stor och amorteringen
liten. För varje betalning minskar skulden, räntedelen krymper och en
allt större del av annuiteten går till amortering.

Diagrammen nedan jämför de två lånetyperna för ett lån på 100 000 kr
med räntan 5 %, som betalas tillbaka med en betalning i slutet av varje
år i fem år.

::: figur
<svg class="dia-bred" viewBox="2 8 440 210" width="597" height="285" font-family="Poppins, system-ui, sans-serif" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Två stapeldiagram över de fem årliga betalningarna på ett lån på 100 000 kronor med 5 procents ränta. Med rak amortering är amorteringen 20 000 kronor varje år och räntan sjunker från 5 000 till 1 000 kronor, så betalningen minskar från 25 000 till 21 000 kronor. Med annuitetslån är betalningen 23 097 kronor varje år, men räntedelen krymper och amorteringsdelen växer."><line x1="60" y1="138" x2="200" y2="138" stroke="#d5cfc2" stroke-width="0.9"/><line x1="56" y1="138" x2="64" y2="138" stroke="#1f2530" stroke-width="1.3"/><text x="52" y="142.5" font-size="13" text-anchor="end" fill="#1f2530">5 000</text><line x1="60" y1="114" x2="200" y2="114" stroke="#d5cfc2" stroke-width="0.9"/><line x1="56" y1="114" x2="64" y2="114" stroke="#1f2530" stroke-width="1.3"/><text x="52" y="118.5" font-size="13" text-anchor="end" fill="#1f2530">10 000</text><line x1="60" y1="90" x2="200" y2="90" stroke="#d5cfc2" stroke-width="0.9"/><line x1="56" y1="90" x2="64" y2="90" stroke="#1f2530" stroke-width="1.3"/><text x="52" y="94.5" font-size="13" text-anchor="end" fill="#1f2530">15 000</text><line x1="60" y1="66" x2="200" y2="66" stroke="#d5cfc2" stroke-width="0.9"/><line x1="56" y1="66" x2="64" y2="66" stroke="#1f2530" stroke-width="1.3"/><text x="52" y="70.5" font-size="13" text-anchor="end" fill="#1f2530">20 000</text><line x1="60" y1="42" x2="200" y2="42" stroke="#d5cfc2" stroke-width="0.9"/><line x1="56" y1="42" x2="64" y2="42" stroke="#1f2530" stroke-width="1.3"/><text x="52" y="46.5" font-size="13" text-anchor="end" fill="#1f2530">25 000</text><rect x="72" y="66" width="16" height="96" fill="#2b5ca8"/><rect x="72" y="42" width="16" height="24" fill="#c8324a"/><text x="80" y="180" font-size="13" text-anchor="middle" fill="#1f2530">1</text><rect x="98" y="66" width="16" height="96" fill="#2b5ca8"/><rect x="98" y="46.8" width="16" height="19.2" fill="#c8324a"/><text x="106" y="180" font-size="13" text-anchor="middle" fill="#1f2530">2</text><rect x="124" y="66" width="16" height="96" fill="#2b5ca8"/><rect x="124" y="51.6" width="16" height="14.4" fill="#c8324a"/><text x="132" y="180" font-size="13" text-anchor="middle" fill="#1f2530">3</text><rect x="150" y="66" width="16" height="96" fill="#2b5ca8"/><rect x="150" y="56.4" width="16" height="9.6" fill="#c8324a"/><text x="158" y="180" font-size="13" text-anchor="middle" fill="#1f2530">4</text><rect x="176" y="66" width="16" height="96" fill="#2b5ca8"/><rect x="176" y="61.2" width="16" height="4.8" fill="#c8324a"/><text x="184" y="180" font-size="13" text-anchor="middle" fill="#1f2530">5</text><line x1="60" y1="162" x2="204" y2="162" stroke="#1f2530" stroke-width="1.5"/><line x1="60" y1="162" x2="60" y2="23" stroke="#1f2530" stroke-width="1.5"/><polygon points="60,14 64.5,23 55.5,23" fill="#1f2530"/><text x="52" y="23" font-size="13" text-anchor="end" fill="#1f2530">kr</text><text x="136" y="26" font-size="14" text-anchor="middle" fill="#1f2530" font-weight="600">Rak amortering</text><text x="206" y="180" font-size="13" text-anchor="end" fill="#1f2530">år</text><line x1="280" y1="138" x2="420" y2="138" stroke="#d5cfc2" stroke-width="0.9"/><line x1="276" y1="138" x2="284" y2="138" stroke="#1f2530" stroke-width="1.3"/><text x="272" y="142.5" font-size="13" text-anchor="end" fill="#1f2530">5 000</text><line x1="280" y1="114" x2="420" y2="114" stroke="#d5cfc2" stroke-width="0.9"/><line x1="276" y1="114" x2="284" y2="114" stroke="#1f2530" stroke-width="1.3"/><text x="272" y="118.5" font-size="13" text-anchor="end" fill="#1f2530">10 000</text><line x1="280" y1="90" x2="420" y2="90" stroke="#d5cfc2" stroke-width="0.9"/><line x1="276" y1="90" x2="284" y2="90" stroke="#1f2530" stroke-width="1.3"/><text x="272" y="94.5" font-size="13" text-anchor="end" fill="#1f2530">15 000</text><line x1="280" y1="66" x2="420" y2="66" stroke="#d5cfc2" stroke-width="0.9"/><line x1="276" y1="66" x2="284" y2="66" stroke="#1f2530" stroke-width="1.3"/><text x="272" y="70.5" font-size="13" text-anchor="end" fill="#1f2530">20 000</text><line x1="280" y1="42" x2="420" y2="42" stroke="#d5cfc2" stroke-width="0.9"/><line x1="276" y1="42" x2="284" y2="42" stroke="#1f2530" stroke-width="1.3"/><text x="272" y="46.5" font-size="13" text-anchor="end" fill="#1f2530">25 000</text><rect x="292" y="75.1" width="16" height="86.9" fill="#2b5ca8"/><rect x="292" y="51.1" width="16" height="24" fill="#c8324a"/><text x="300" y="180" font-size="13" text-anchor="middle" fill="#1f2530">1</text><rect x="318" y="70.8" width="16" height="91.2" fill="#2b5ca8"/><rect x="318" y="51.1" width="16" height="19.7" fill="#c8324a"/><text x="326" y="180" font-size="13" text-anchor="middle" fill="#1f2530">2</text><rect x="344" y="66.2" width="16" height="95.8" fill="#2b5ca8"/><rect x="344" y="51.1" width="16" height="15.1" fill="#c8324a"/><text x="352" y="180" font-size="13" text-anchor="middle" fill="#1f2530">3</text><rect x="370" y="61.4" width="16" height="100.6" fill="#2b5ca8"/><rect x="370" y="51.1" width="16" height="10.3" fill="#c8324a"/><text x="378" y="180" font-size="13" text-anchor="middle" fill="#1f2530">4</text><rect x="396" y="56.4" width="16" height="105.6" fill="#2b5ca8"/><rect x="396" y="51.1" width="16" height="5.3" fill="#c8324a"/><text x="404" y="180" font-size="13" text-anchor="middle" fill="#1f2530">5</text><line x1="280" y1="162" x2="424" y2="162" stroke="#1f2530" stroke-width="1.5"/><line x1="280" y1="162" x2="280" y2="23" stroke="#1f2530" stroke-width="1.5"/><polygon points="280,14 284.5,23 275.5,23" fill="#1f2530"/><text x="272" y="23" font-size="13" text-anchor="end" fill="#1f2530">kr</text><text x="356" y="26" font-size="14" text-anchor="middle" fill="#1f2530" font-weight="600">Annuitetslån</text><text x="426" y="180" font-size="13" text-anchor="end" fill="#1f2530">år</text><rect x="130" y="195" width="12" height="12" fill="#2b5ca8"/><text x="148" y="206" font-size="13" fill="#1f2530">Amortering</text><rect x="246" y="195" width="12" height="12" fill="#c8324a"/><text x="264" y="206" font-size="13" fill="#1f2530">Ränta</text></svg><svg class="dia-smal" viewBox="2 8 282 392" width="374" height="520" font-family="Poppins, system-ui, sans-serif" xmlns="http://www.w3.org/2000/svg" style="display:none" role="img" aria-label="Två stapeldiagram över de fem årliga betalningarna på ett lån på 100 000 kronor med 5 procents ränta. Med rak amortering är amorteringen 20 000 kronor varje år och räntan sjunker från 5 000 till 1 000 kronor, så betalningen minskar från 25 000 till 21 000 kronor. Med annuitetslån är betalningen 23 097 kronor varje år, men räntedelen krymper och amorteringsdelen växer."><line x1="60" y1="138" x2="270" y2="138" stroke="#d5cfc2" stroke-width="0.9"/><line x1="56" y1="138" x2="64" y2="138" stroke="#1f2530" stroke-width="1.3"/><text x="52" y="142.5" font-size="13" text-anchor="end" fill="#1f2530">5 000</text><line x1="60" y1="114" x2="270" y2="114" stroke="#d5cfc2" stroke-width="0.9"/><line x1="56" y1="114" x2="64" y2="114" stroke="#1f2530" stroke-width="1.3"/><text x="52" y="118.5" font-size="13" text-anchor="end" fill="#1f2530">10 000</text><line x1="60" y1="90" x2="270" y2="90" stroke="#d5cfc2" stroke-width="0.9"/><line x1="56" y1="90" x2="64" y2="90" stroke="#1f2530" stroke-width="1.3"/><text x="52" y="94.5" font-size="13" text-anchor="end" fill="#1f2530">15 000</text><line x1="60" y1="66" x2="270" y2="66" stroke="#d5cfc2" stroke-width="0.9"/><line x1="56" y1="66" x2="64" y2="66" stroke="#1f2530" stroke-width="1.3"/><text x="52" y="70.5" font-size="13" text-anchor="end" fill="#1f2530">20 000</text><line x1="60" y1="42" x2="270" y2="42" stroke="#d5cfc2" stroke-width="0.9"/><line x1="56" y1="42" x2="64" y2="42" stroke="#1f2530" stroke-width="1.3"/><text x="52" y="46.5" font-size="13" text-anchor="end" fill="#1f2530">25 000</text><rect x="72" y="66" width="26" height="96" fill="#2b5ca8"/><rect x="72" y="42" width="26" height="24" fill="#c8324a"/><text x="85" y="180" font-size="13" text-anchor="middle" fill="#1f2530">1</text><rect x="112" y="66" width="26" height="96" fill="#2b5ca8"/><rect x="112" y="46.8" width="26" height="19.2" fill="#c8324a"/><text x="125" y="180" font-size="13" text-anchor="middle" fill="#1f2530">2</text><rect x="152" y="66" width="26" height="96" fill="#2b5ca8"/><rect x="152" y="51.6" width="26" height="14.4" fill="#c8324a"/><text x="165" y="180" font-size="13" text-anchor="middle" fill="#1f2530">3</text><rect x="192" y="66" width="26" height="96" fill="#2b5ca8"/><rect x="192" y="56.4" width="26" height="9.6" fill="#c8324a"/><text x="205" y="180" font-size="13" text-anchor="middle" fill="#1f2530">4</text><rect x="232" y="66" width="26" height="96" fill="#2b5ca8"/><rect x="232" y="61.2" width="26" height="4.8" fill="#c8324a"/><text x="245" y="180" font-size="13" text-anchor="middle" fill="#1f2530">5</text><line x1="60" y1="162" x2="274" y2="162" stroke="#1f2530" stroke-width="1.5"/><line x1="60" y1="162" x2="60" y2="23" stroke="#1f2530" stroke-width="1.5"/><polygon points="60,14 64.5,23 55.5,23" fill="#1f2530"/><text x="52" y="23" font-size="13" text-anchor="end" fill="#1f2530">kr</text><text x="171" y="26" font-size="14" text-anchor="middle" fill="#1f2530" font-weight="600">Rak amortering</text><text x="276" y="180" font-size="13" text-anchor="end" fill="#1f2530">år</text><line x1="60" y1="318" x2="270" y2="318" stroke="#d5cfc2" stroke-width="0.9"/><line x1="56" y1="318" x2="64" y2="318" stroke="#1f2530" stroke-width="1.3"/><text x="52" y="322.5" font-size="13" text-anchor="end" fill="#1f2530">5 000</text><line x1="60" y1="294" x2="270" y2="294" stroke="#d5cfc2" stroke-width="0.9"/><line x1="56" y1="294" x2="64" y2="294" stroke="#1f2530" stroke-width="1.3"/><text x="52" y="298.5" font-size="13" text-anchor="end" fill="#1f2530">10 000</text><line x1="60" y1="270" x2="270" y2="270" stroke="#d5cfc2" stroke-width="0.9"/><line x1="56" y1="270" x2="64" y2="270" stroke="#1f2530" stroke-width="1.3"/><text x="52" y="274.5" font-size="13" text-anchor="end" fill="#1f2530">15 000</text><line x1="60" y1="246" x2="270" y2="246" stroke="#d5cfc2" stroke-width="0.9"/><line x1="56" y1="246" x2="64" y2="246" stroke="#1f2530" stroke-width="1.3"/><text x="52" y="250.5" font-size="13" text-anchor="end" fill="#1f2530">20 000</text><line x1="60" y1="222" x2="270" y2="222" stroke="#d5cfc2" stroke-width="0.9"/><line x1="56" y1="222" x2="64" y2="222" stroke="#1f2530" stroke-width="1.3"/><text x="52" y="226.5" font-size="13" text-anchor="end" fill="#1f2530">25 000</text><rect x="72" y="255.1" width="26" height="86.9" fill="#2b5ca8"/><rect x="72" y="231.1" width="26" height="24" fill="#c8324a"/><text x="85" y="360" font-size="13" text-anchor="middle" fill="#1f2530">1</text><rect x="112" y="250.8" width="26" height="91.2" fill="#2b5ca8"/><rect x="112" y="231.1" width="26" height="19.7" fill="#c8324a"/><text x="125" y="360" font-size="13" text-anchor="middle" fill="#1f2530">2</text><rect x="152" y="246.2" width="26" height="95.8" fill="#2b5ca8"/><rect x="152" y="231.1" width="26" height="15.1" fill="#c8324a"/><text x="165" y="360" font-size="13" text-anchor="middle" fill="#1f2530">3</text><rect x="192" y="241.4" width="26" height="100.6" fill="#2b5ca8"/><rect x="192" y="231.1" width="26" height="10.3" fill="#c8324a"/><text x="205" y="360" font-size="13" text-anchor="middle" fill="#1f2530">4</text><rect x="232" y="236.4" width="26" height="105.6" fill="#2b5ca8"/><rect x="232" y="231.1" width="26" height="5.3" fill="#c8324a"/><text x="245" y="360" font-size="13" text-anchor="middle" fill="#1f2530">5</text><line x1="60" y1="342" x2="274" y2="342" stroke="#1f2530" stroke-width="1.5"/><line x1="60" y1="342" x2="60" y2="203" stroke="#1f2530" stroke-width="1.5"/><polygon points="60,194 64.5,203 55.5,203" fill="#1f2530"/><text x="52" y="203" font-size="13" text-anchor="end" fill="#1f2530">kr</text><text x="171" y="206" font-size="14" text-anchor="middle" fill="#1f2530" font-weight="600">Annuitetslån</text><text x="276" y="360" font-size="13" text-anchor="end" fill="#1f2530">år</text><rect x="60" y="377" width="12" height="12" fill="#2b5ca8"/><text x="78" y="388" font-size="13" fill="#1f2530">Amortering</text><rect x="176" y="377" width="12" height="12" fill="#c8324a"/><text x="194" y="388" font-size="13" fill="#1f2530">Ränta</text></svg>

Med rak amortering är den blå delen lika stor varje år. Med annuitetslån
är hela stapeln lika hög varje år.
:::

Med annuitetslånet betalar man 23 097,48 kr varje år. Det första året är
räntan 5 000 kr och amorteringen 18 097,48 kr. Det sista året är räntan
bara 1 099,88 kr och amorteringen 21 997,60 kr. Med rak amortering är
amorteringen alltid 20 000 kr, och betalningen sjunker från 25 000 kr
till 21 000 kr.

## Hur stor blir annuiteten?

Annuiteten bestäms med hjälp av nuvärden. Banken lånar ut $G$ kr i dag
och får tillbaka $A$ kr efter ett år, $A$ kr efter två år och så vidare.
En betalning som görs om några år är värd mindre i dag. Som vi såg i
avsnittet om nuvärde är nuvärdet av $A$ kr som betalas om ett år lika med
$\dfrac{A}{k}$, om två år $\dfrac{A}{k^2}$, och så vidare, där $k$ är
förändringsfaktorn. Lånet går jämnt upp när **lånebeloppet är lika med
summan av alla betalningarnas nuvärden**. Den summan är en geometrisk
summa.

::: formel "Annuitet"
$$
A = \frac{G \cdot k^n \cdot (k - 1)}{k^n - 1}
$$

- $A$ = annuitet (belopp som betalas varje gång)
- $G$ = lånebelopp
- $k$ = förändringsfaktor för räntan under en period mellan två betalningar
- $n$ = antal betalningar

::: härledning "Härledning — Formeln för annuiteten"
Lånet $G$ kr betalas tillbaka med $n$ betalningar på $A$ kr, en i slutet
av varje period. Den första betalningen görs om en period och har
nuvärdet $\dfrac{A}{k}$. Den sista görs om $n$ perioder och har
nuvärdet $\dfrac{A}{k^n}$. Lånebeloppet är summan av nuvärdena:

$$
G = \frac{A}{k} + \frac{A}{k^2} + \ldots + \frac{A}{k^n}
$$

Vi skriver summan i omvänd ordning, med den sista betalningen först:

$$
G = \frac{A}{k^n} + \frac{A}{k^{n-1}} + \ldots + \frac{A}{k}
$$

Varje term är den föregående multiplicerad med $k$. Det är alltså en geometrisk
summa med första termen $a_1 = \dfrac{A}{k^n}$, kvoten $k$ och $n$
termer. Formeln $s_{\mathit{n}} = \dfrac{a_1(k^n - 1)}{k - 1}$ ger

$$
G = \frac{A}{k^n} \cdot \frac{k^n - 1}{k - 1}
$$

Vi multiplicerar båda led med $k^n$:

$$
G \cdot k^n = \frac{A(k^n - 1)}{k - 1}
$$

Vi multiplicerar båda led med $k - 1$:

$$
G \cdot k^n \cdot (k - 1) = A(k^n - 1)
$$

Till sist dividerar vi båda led med $k^n - 1$:

$$
A = \frac{G \cdot k^n \cdot (k - 1)}{k^n - 1}
$$

Raden $G \cdot k^n = \dfrac{A(k^n - 1)}{k - 1}$ går också att läsa på ett
annat sätt. Vänsterledet är vad lånebeloppet hade vuxit till efter $n$
perioder med ränta. Högerledet är vad alla betalningarna hade vuxit
till om de satts in på ett konto med samma ränta, precis som vid
regelbundet sparande. Lånet går jämnt upp när de två är lika stora.
:::
:::

::: tips "Räntan för en period"
Görs betalningarna en gång om året är $k$ förändringsfaktorn för
årsräntan, till exempel $1{,}06$ för 6 % ränta. Görs de varje månad är
$k$ förändringsfaktorn för **månadsräntan**, och $n$ är antalet
**månader**. Månadsräntan räknas som årsräntan dividerad med 12: 6 %
årsränta ger månadsräntan 0,5 % och $k = 1{,}005$.
:::

::: exempel "Exempel 1 — Lånet som en summa av nuvärden (Mellan)"
hjälpmedel: räknare
**Nora lånar 30 000 kr. Lånet ska betalas tillbaka med tre lika stora betalningar, en i slutet av varje år. Räntan är 5 %. Hur stor blir varje betalning? Svara i hela kronor.**

::: handskrift
typ: annuitetnuvarde
:::

::: textlosning
Vi kallar betalningen $A$ kr. Förändringsfaktorn är $k = 1{,}05$.
Betalningarna görs om 1, 2 och 3 år, så deras nuvärden är
$\dfrac{A}{1{,}05}$, $\dfrac{A}{1{,}05^2}$ och $\dfrac{A}{1{,}05^3}$.
Lånebeloppet är summan av nuvärdena:

$$
30\,000 = \frac{A}{1{,}05} + \frac{A}{1{,}05^2} + \frac{A}{1{,}05^3}
$$

Vi bryter ut $A$ i högerledet:

$$
30\,000 = A \left( \frac{1}{1{,}05} + \frac{1}{1{,}05^2} + \frac{1}{1{,}05^3} \right)
$$

Parentesen är ett tal som vi räknar ut:

$$
\frac{1}{1{,}05} + \frac{1}{1{,}05^2} + \frac{1}{1{,}05^3} = 2{,}7232\ldots
$$

Ekvationen blir

$$
30\,000 = A \cdot 2{,}7232\ldots
$$

Vi dividerar båda led med $2{,}7232\ldots$:

$$
A = \frac{30\,000}{2{,}7232\ldots} = 11\,016{,}256\ldots \approx 11\,016
$$

Nora betalar alltså tillbaka $3 \cdot 11\,016 = 33\,048$ kr, ungefär
3 000 kr mer än hon lånade. Det är rimligt för tre års ränta på 5 %
av en skuld som minskar.

**Svar:** Cirka 11 016 kr
:::
:::

::: exempel "Exempel 2 — Billånet (Mellan)"
hjälpmedel: räknare
**Sami lånar 120 000 kr till en bil. Lånet är ett annuitetslån med räntan 6 %, och det ska betalas tillbaka med en betalning i slutet av varje år i fem år.<br>a) Hur stor är annuiteten?<br>b) Hur mycket betalar Sami totalt, och hur mycket av det är ränta?<br>c) Hur mycket ränta hade Sami betalat totalt om lånet i stället hade haft rak amortering, med en betalning per år?<br>Svara i hela kronor.**

::: handskrift
typ: annuitetbil
:::

::: textlosning
**a)** Lånebeloppet är $G = 120\,000$, förändringsfaktorn är $k = 1{,}06$
och antalet betalningar är $n = 5$. Insättning i formeln för annuiteten,
$A = \dfrac{G \cdot k^n \cdot (k - 1)}{k^n - 1}$, ger

$$
A = \frac{120\,000 \cdot 1{,}06^5 \cdot (1{,}06 - 1)}{1{,}06^5 - 1} = 28\,487{,}568\ldots \approx 28\,488
$$

**Svar:** Cirka 28 488 kr

**b)** Sami gör fem betalningar på 28 487,568… kr:

$$
5 \cdot 28\,487{,}568\ldots = 142\,437{,}840\ldots \approx 142\,438
$$

Av det är 120 000 kr själva lånet. Resten är ränta:

$$
142\,437{,}840\ldots - 120\,000 = 22\,437{,}840\ldots \approx 22\,438
$$

**Svar:** Totalt cirka 142 438 kr, varav cirka 22 438 kr är ränta.

**c)** Med rak amortering amorterar Sami lika mycket varje år:

$$
\frac{120\,000}{5} = 24\,000
$$

Räntan är 6 % av skulden före varje betalning. Skulden minskar med
24 000 kr varje år, så räntorna blir

$$
\begin{aligned}
\text{år 1:}&\quad 0{,}06 \cdot 120\,000 = 7\,200 \\
\text{år 2:}&\quad 0{,}06 \cdot 96\,000 = 5\,760 \\
\text{år 3:}&\quad 0{,}06 \cdot 72\,000 = 4\,320 \\
\text{år 4:}&\quad 0{,}06 \cdot 48\,000 = 2\,880 \\
\text{år 5:}&\quad 0{,}06 \cdot 24\,000 = 1\,440
\end{aligned}
$$

Den totala räntan är

$$
7\,200 + 5\,760 + 4\,320 + 2\,880 + 1\,440 = 21\,600
$$

Med rak amortering betalar Sami cirka 838 kr mindre i ränta. Skulden
minskar snabbare i början, så det blir mindre skuld att betala ränta
på. I gengäld är de första betalningarna större.

**Svar:** 21 600 kr
:::
:::

::: exempel "Exempel 3 — Månadsbetalningar (Avancerad)"
hjälpmedel: räknare
**Linnea lånar 200 000 kr till en bil. Lånet är ett annuitetslån med årsräntan 6 %. Det ska betalas tillbaka med en betalning i slutet av varje månad i fem år, och månadsräntan räknas som årsräntan dividerad med 12.<br>a) Hur stor är månadsbetalningen?<br>b) Hur mycket ränta betalar Linnea totalt?<br>Svara i hela kronor.**

::: handskrift
typ: annuitetmanad
:::

::: textlosning
**a)** Betalningarna görs varje månad, så vi räknar med månadsränta.
Månadsräntan är

$$
\frac{6\ \%}{12} = 0{,}5\ \%
$$

Förändringsfaktorn för en månad är alltså $k = 1{,}005$. På fem år görs

$$
n = 5 \cdot 12 = 60
$$

betalningar. Lånebeloppet är $G = 200\,000$. Insättning i formeln för
annuiteten, $A = \dfrac{G \cdot k^n \cdot (k - 1)}{k^n - 1}$, ger

$$
A = \frac{200\,000 \cdot 1{,}005^{60} \cdot (1{,}005 - 1)}{1{,}005^{60} - 1} = 3\,866{,}560\ldots \approx 3\,867
$$

**Svar:** Cirka 3 867 kr

**b)** Linnea betalar totalt

$$
60 \cdot 3\,866{,}560\ldots = 231\,993{,}618\ldots
$$

Av det är 200 000 kr själva lånet, så räntan är

$$
231\,993{,}618\ldots - 200\,000 = 31\,993{,}618\ldots \approx 31\,994
$$

**Svar:** Cirka 31 994 kr
:::
:::

::: sammanfattning "Sammanfattning"

::: sampunkt "Begreppen"
- **Amortering**: den del som betalar tillbaka själva lånet.
- **Ränta**: priset för att låna, räknat på den skuld som är kvar.
- **Annuitet**: det lika stora belopp som betalas varje gång.
:::

::: sampunkt "Rak amortering eller annuitet"
- **Rak amortering**: samma amortering varje gång. Betalningen minskar.
- **Annuitetslån**: samma betalning varje gång. Räntedelen minskar och
  amorteringen ökar.
- Rak amortering ger lite mindre ränta totalt.

::: figur
<svg viewBox="4 2 212 112" width="310" height="164" font-family="Poppins, system-ui, sans-serif" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Två stapeldiagram över fem betalningar. Med rak amortering är den blå amorteringen lika stor varje gång och den röda räntan minskar, så betalningen minskar. Med annuitetslån är alla staplar lika höga, men räntan minskar och amorteringen ökar."><text x="56" y="14" font-size="13" text-anchor="middle" fill="#1f2530" font-weight="600">Rak amortering</text><rect x="16" y="36" width="13" height="52" fill="#2b5ca8"/><rect x="16" y="23" width="13" height="13" fill="#c8324a"/><rect x="33" y="36" width="13" height="52" fill="#2b5ca8"/><rect x="33" y="25.6" width="13" height="10.4" fill="#c8324a"/><rect x="50" y="36" width="13" height="52" fill="#2b5ca8"/><rect x="50" y="28.2" width="13" height="7.8" fill="#c8324a"/><rect x="67" y="36" width="13" height="52" fill="#2b5ca8"/><rect x="67" y="30.8" width="13" height="5.2" fill="#c8324a"/><rect x="84" y="36" width="13" height="52" fill="#2b5ca8"/><rect x="84" y="33.4" width="13" height="2.6" fill="#c8324a"/><line x1="10" y1="88" x2="102" y2="88" stroke="#1f2530" stroke-width="1.5"/><text x="168" y="14" font-size="13" text-anchor="middle" fill="#1f2530" font-weight="600">Annuitetslån</text><rect x="128" y="40.9" width="13" height="47.1" fill="#2b5ca8"/><rect x="128" y="27.9" width="13" height="13" fill="#c8324a"/><rect x="145" y="38.6" width="13" height="49.4" fill="#2b5ca8"/><rect x="145" y="27.9" width="13" height="10.6" fill="#c8324a"/><rect x="162" y="36.1" width="13" height="51.9" fill="#2b5ca8"/><rect x="162" y="27.9" width="13" height="8.2" fill="#c8324a"/><rect x="179" y="33.5" width="13" height="54.5" fill="#2b5ca8"/><rect x="179" y="27.9" width="13" height="5.6" fill="#c8324a"/><rect x="196" y="30.8" width="13" height="57.2" fill="#2b5ca8"/><rect x="196" y="27.9" width="13" height="2.9" fill="#c8324a"/><line x1="122" y1="88" x2="214" y2="88" stroke="#1f2530" stroke-width="1.5"/><rect x="14" y="98" width="12" height="12" fill="#2b5ca8"/><text x="32" y="108.5" font-size="13" fill="#1f2530">Amortering</text><rect x="128" y="98" width="12" height="12" fill="#c8324a"/><text x="146" y="108.5" font-size="13" fill="#1f2530">Ränta</text></svg>
:::
:::

::: sampunkt "Formeln för annuiteten"
- $A = \dfrac{G \cdot k^n \cdot (k - 1)}{k^n - 1}$
- $G$ = lånebelopp, $k$ = förändringsfaktor per period, $n$ = antal
  betalningar.
- Total kostnad: $n \cdot A$. Total ränta: $n \cdot A - G$.
:::

::: sampunkt "Varför formeln stämmer"
- Lånebeloppet är lika med summan av betalningarnas **nuvärden**.
- Nuvärdena $\dfrac{A}{k^n}, \ldots, \dfrac{A}{k}$ bildar en geometrisk
  summa.
- Månadsbetalningar: månadsräntan är årsräntan dividerad med 12, och $n$
  räknas i månader.
:::
:::
