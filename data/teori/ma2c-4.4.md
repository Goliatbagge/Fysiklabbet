---
id: ma2c-4.4
title: Satser och bevis
course: Matematik nivå 2c
chapter: Geometri
chapterNumber: 4
section: '4.4'
---

# Satser och bevis

Kvadraten av ett jämnt tal verkar alltid vara delbar med 4. Talen
$2^2 = 4$, $6^2 = 36$ och $10^2 = 100$ är det i alla fall. Men gäller det
för **alla** jämna tal? Det spelar ingen roll hur många tal vi prövar,
för det finns alltid tal som vi inte har prövat.

För att vara säkra behöver vi ett **bevis**. Ett bevis är ett logiskt
resonemang utan luckor som visar att ett påstående gäller i alla fall,
inte bara i dem vi har prövat.

## Definition, axiom och sats

Ett bevis måste börja någonstans. Därför skiljer man på tre slags
påståenden:

- En **definition** är en överenskommelse om vad ett begrepp betyder.
  Exempel: *"En månghörning med tre hörn kallas triangel."*
- Ett **axiom** är en grundsats som vi har kommit överens om att utgå
  från, utan bevis. Exempel: *"Varje heltal $n$ följs av heltalet
  $n + 1$"* och *"Mellan två punkter går det att dra en rät linje"*.
- En **sats** är ett påstående som är bevisat. Exempel: vinkelsumman i
  en triangel är 180°.

**Varje steg** i ett bevis ska motiveras med definitioner, axiom eller
satser som redan är bevisade. När beviset är klart skriver vi v.s.v., som
betyder **v**ilket **s**kulle **v**isas. I en del böcker står det i stället
v.s.b., vilket skulle bevisas.

## Bevis i geometri

I ett geometriskt bevis skriver vi upp de samband som finns i figuren,
med en motivering till varje samband. Sedan kombinerar vi dem.

Om en sida i en triangel förlängs bildas en **yttervinkel** mellan
förlängningen och triangelns nästa sida. I figuren i exemplet nedan är $x$
en yttervinkel. De två vinklar i triangeln som inte ligger intill $x$, det
vill säga $a$ och $c$, kallas **motstående** till yttervinkeln.

::: exempel "Exempel 1 — Yttervinkelsatsen (Mellan)"
hjälpmedel: utan
**Yttervinkelsatsen lyder: "En yttervinkel till en triangel är lika med
summan av de två motstående vinklarna." Bevisa satsen, det vill säga visa
att $x = a + c$ i figuren.**

::: figur
<svg viewBox="18 12 194 100" width="307" height="158" xmlns="http://www.w3.org/2000/svg" role="img" font-family="Poppins, system-ui, sans-serif" aria-label="En triangel med vinklarna a i toppen, c nere till vänster och b nere till höger. Basen är förlängd åt höger, och mellan förlängningen och triangelns högra sida finns yttervinkeln x."><polygon points="30,100 150,100 90,20" fill="none" stroke="#1f2530" stroke-width="1.8" stroke-linejoin="round"/><line x1="150" y1="100" x2="205" y2="100" stroke="#1f2530" stroke-width="1.8"/><path d="M 81.6,31.2 A 14 14 0 0 0 98.4,31.2" fill="none" stroke="#1f2530" stroke-width="1.1"/><text x="90" y="48" font-size="12" text-anchor="middle" fill="#1f2530"><tspan font-style="italic">a</tspan></text><path d="M 46,100 A 16 16 0 0 0 39.6,87.2" fill="none" stroke="#1f2530" stroke-width="1.1"/><text x="54" y="95" font-size="12" text-anchor="middle" fill="#1f2530"><tspan font-style="italic">c</tspan></text><path d="M 136,100 A 14 14 0 0 1 141.6,88.8" fill="none" stroke="#1f2530" stroke-width="1.1"/><text x="127" y="95" font-size="12" text-anchor="middle" fill="#1f2530"><tspan font-style="italic">b</tspan></text><path d="M 172,100 A 22 22 0 0 0 136.8,82.4" fill="none" stroke="#1f2530" stroke-width="1.1"/><text x="167" y="74" font-size="12" text-anchor="middle" fill="#1f2530"><tspan font-style="italic">x</tspan></text></svg>
:::

::: handskrift
typ: yttervinkelsatsen
:::

::: textlosning
Vi skriver upp de samband där vinklarna i figuren ingår. Vinkelsumman i
triangeln ger

$$
a + b + c = 180°
$$

Vinklarna $b$ och $x$ är sidovinklar. Därför gäller

$$
b + x = 180°
$$

Båda vänsterleden är lika med 180°. Då är de också lika med varandra:

$$
a + b + c = b + x
$$

Vi subtraherar $b$ från båda led:

$$
a + b + c \mathbin{\boldsymbol{-}} \boldsymbol{b} = b + x \mathbin{\boldsymbol{-}} \boldsymbol{b}
$$

$$
a + c = x
$$

Yttervinkeln $x$ är alltså lika med $a + c$. Vi har inte använt några
särskilda gradtal, så resonemanget gäller för alla trianglar.

v.s.v.
:::
:::

Nu när yttervinkelsatsen är bevisad får vi använda den, både för att räkna
ut vinklar och som ett steg i nya bevis.

## Bevis med heltal

När ett påstående handlar om alla jämna tal, eller om alla heltal, måste
talen skrivas med bokstäver. Då gäller räkningen för alla talen på en gång.

::: formel "Heltal i bevis"
Ett jämnt tal kan alltid skrivas $2k$.

Ett udda tal kan alltid skrivas $2k + 1$.

Heltal som följer på varandra, till exempel 85, 86 och 87, kan skrivas

$$
n, \quad n + 1, \quad n + 2, \quad \ldots
$$

där $k$ och $n$ är heltal.
:::

Att ett tal är **delbart** med 4 betyder att kvoten blir ett heltal när
talet divideras med 4. Det visar vi genom att skriva talet som 4 gånger ett
heltal.

::: exempel "Exempel 2 — Kvadraten av ett jämnt tal (Mellan)"
hjälpmedel: utan
**Visa att kvadraten av ett jämnt tal alltid är delbar med&nbsp;4.**

::: handskrift
typ: jamntkvadrat
:::

::: textlosning
Vi kallar talet $x$. Eftersom talet är jämnt kan det skrivas $x = 2k$,
där $k$ är ett heltal. Kvadraten av talet är

$$
x^2 = (2k)^2 = 4k^2
$$

Vi dividerar med 4 för att se om kvoten är ett heltal:

$$
\frac{4k^2}{4} = k^2
$$

Eftersom $k$ är ett heltal är också $k^2$ ett heltal. Kvadraten är alltså
alltid delbar med 4.

v.s.v.
:::
:::

::: exempel "Exempel 3 — Tre på varandra följande heltal (Mellan)"
hjälpmedel: utan
**Visa att summan av tre på varandra följande heltal alltid är delbar
med&nbsp;3.**

::: handskrift
typ: treheltal
:::

::: textlosning
Vi kallar det minsta talet $n$. Då är de två andra talen $n + 1$ och
$n + 2$. Summan är

$$
n + (n + 1) + (n + 2) = 3n + 3
$$

Vi bryter ut 3:

$$
3n + 3 = 3(n + 1)
$$

Summan är alltså 3 gånger $n + 1$, och $n + 1$ är ett heltal eftersom $n$
är ett heltal. Därför är summan alltid delbar med 3.

v.s.v.
:::
:::

Handlar påståendet om **två** tal som inte har med varandra att göra
behövs två olika bokstäver. Skriver vi båda talen med $k$ har vi redan
bestämt hur de hänger ihop. Då gäller beviset bara för vissa par av tal,
till exempel $2k$ och $2k + 1$, som alltid följer på varandra.

::: exempel "Exempel 4 — Ett jämnt och ett udda tal (Mellan)"
hjälpmedel: utan
**Visa att summan av ett jämnt tal och ett udda tal alltid är udda.**

::: handskrift
typ: jamntplusudda
:::

::: textlosning
Det jämna talet kan skrivas $2k$ och det udda talet $2m + 1$, där $k$ och
$m$ är heltal. Summan är

$$
2k + (2m + 1) = 2k + 2m + 1
$$

Ett udda tal är 2 gånger ett heltal, plus 1. Vi bryter därför ut 2 ur de
två första termerna:

$$
2k + 2m + 1 = 2(k + m) + 1
$$

Eftersom $k$ och $m$ är heltal är $k + m$ också ett heltal. Summan är alltså
2 gånger ett heltal, plus 1, och är därför alltid udda.

v.s.v.
:::
:::

::: sammanfattning "Sammanfattning"

::: sampunkt "Grundbegreppen"
- **Definition**: en överenskommelse om vad ett begrepp betyder.
- **Axiom**: en grundsats som vi utgår från utan bevis.
- **Sats**: ett påstående som **är bevisat**.
- **Bevis**: ett logiskt resonemang utan luckor som gäller i **alla** fall.
  Exempel som stämmer är inget bevis.
:::

::: sampunkt "Så skrivs ett bevis"
- **Varje steg** motiveras med definitioner, axiom eller satser som redan
  är bevisade.
- Avsluta med **v.s.v.** (vilket skulle visas).
:::

::: sampunkt "Bevis med heltal"
- Jämnt tal: $2k$. Udda tal: $2k + 1$.
- Heltal som följer på varandra: $n$, $n + 1$, $n + 2$.
- Två oberoende tal får **olika bokstäver**: $2k$ och $2m + 1$.
- Delbarhet med 3: **bryt ut 3**, till exempel $3n + 3 = 3(n + 1)$.
:::

::: sampunkt "Yttervinkelsatsen"
- En yttervinkel är lika med summan av de två **motstående** vinklarna:
  $x = a + c$.
- Bevis: både $a + b + c$ och $b + x$ är $180^\circ$.

::: figur
<svg viewBox="18 12 194 100" width="307" height="158" xmlns="http://www.w3.org/2000/svg" role="img" font-family="Poppins, system-ui, sans-serif" aria-label="En triangel med vinklarna a i toppen, c nere till vänster och b nere till höger. Basen är förlängd åt höger, och mellan förlängningen och triangelns högra sida finns yttervinkeln x."><polygon points="30,100 150,100 90,20" fill="none" stroke="#1f2530" stroke-width="1.8" stroke-linejoin="round"/><line x1="150" y1="100" x2="205" y2="100" stroke="#1f2530" stroke-width="1.8"/><path d="M 81.6,31.2 A 14 14 0 0 0 98.4,31.2" fill="none" stroke="#1f2530" stroke-width="1.1"/><text x="90" y="48" font-size="12" text-anchor="middle" fill="#1f2530"><tspan font-style="italic">a</tspan></text><path d="M 46,100 A 16 16 0 0 0 39.6,87.2" fill="none" stroke="#1f2530" stroke-width="1.1"/><text x="54" y="95" font-size="12" text-anchor="middle" fill="#1f2530"><tspan font-style="italic">c</tspan></text><path d="M 136,100 A 14 14 0 0 1 141.6,88.8" fill="none" stroke="#1f2530" stroke-width="1.1"/><text x="127" y="95" font-size="12" text-anchor="middle" fill="#1f2530"><tspan font-style="italic">b</tspan></text><path d="M 172,100 A 22 22 0 0 0 136.8,82.4" fill="none" stroke="#1f2530" stroke-width="1.1"/><text x="167" y="74" font-size="12" text-anchor="middle" fill="#1f2530"><tspan font-style="italic">x</tspan></text></svg>
:::
:::
:::
