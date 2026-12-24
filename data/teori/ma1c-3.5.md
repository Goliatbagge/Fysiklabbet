---
id: ma1c-3.5
title: Lån och ränteberäkningar
course: Matematik nivå 1c
chapter: Procentuella förändringar
chapterNumber: 3
section: '3.5'
---

# Lån och ränteberäkningar

Om vi inte har pengar kan vi ta ett **lån**. Ett lån kan ges av en bank,
ett låneföretag eller en kompis. Självklart ska vi betala tillbaka lånet.
Att betala tillbaka ett lån kallas **amortera**. Det vi får betala extra
kan man säga är priset för lånet och kallas **ränta**. Ränta anges ofta
som en viss procent av skulden och kallas då för **räntesats**.

Står det bara ”ränta” i en uppgift menas årsräntan. Ofta betalas
räntan flera gånger om året. Räntan för en månad är en tolftedel av räntan för
ett helt år. Ett **kvartal** är tre månader, så räntan för ett kvartal är en
fjärdedel av räntan för ett helt år.

::: formel "Betala ett lån"
Varje inbetalning består av **amortering** (återbetalning) *och* **ränta**
(lånekostnad).

Räntan räknas alltid på den skuld som är kvar.
:::

## Rak amortering

När amorteringen är lika stor varje gång kallas det **rak amortering**.
Ta ett lån på 40 000 kr som betalas tillbaka på 4 år, med en inbetalning per
år och räntan 5 %. Amorteringen är då $\dfrac{40\,000}{4} = 10\,000$ kr
varje år.

::: stegvis
| År | Skuld (kr) | Ränta (kr) | Att betala (kr) |
| --- | --- | --- | --- |
| 1 | $40\,000$ | $0{,}05 \cdot 40\,000 = 2\,000$ | $12\,000$ |
| 2 | $30\,000$ | $0{,}05 \cdot 30\,000 = 1\,500$ | $11\,500$ |
| 3 | $20\,000$ | $0{,}05 \cdot 20\,000 = 1\,000$ | $11\,000$ |
| 4 | $10\,000$ | $0{,}05 \cdot 10\,000 = 500$ | $10\,500$ |
:::

Skulden minskar för varje år, och därför minskar räntan. Figuren visar att
den första inbetalningen är störst och den sista minst.

::: figur
<svg viewBox="-1 1 248 240" width="337" height="326" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="Stapeldiagram över de fyra årliga inbetalningarna. Amorteringen är 10 000 kronor varje år. Räntan minskar från 2 000 kronor till 500 kronor, så att inbetalningen minskar från 12 000 till 10 500 kronor."><rect x="52" y="4" width="12" height="12" fill="#c8324a"/><text x="69" y="15" font-size="14" fill="#1f2530">Ränta</text><rect x="126" y="4" width="12" height="12" fill="#2563c9"/><text x="143" y="15" font-size="14" fill="#1f2530">Amortering</text><text x="45" y="222" font-size="14" text-anchor="end" fill="#1f2530">0</text><line x1="51" y1="152" x2="244" y2="152" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><text x="45" y="157" font-size="14" text-anchor="end" fill="#1f2530">5&#160;000</text><line x1="51" y1="87" x2="244" y2="87" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><text x="45" y="92" font-size="14" text-anchor="end" fill="#1f2530">10&#160;000</text><rect x="65" y="87" width="30" height="130" fill="#2563c9"/><rect x="65" y="61" width="30" height="26" fill="#c8324a"/><text x="80" y="56" font-size="14" text-anchor="middle" fill="#1f2530">12&#160;000</text><text x="80" y="235" font-size="14" text-anchor="middle" fill="#1f2530">År&#160;1</text><rect x="112" y="87" width="30" height="130" fill="#2563c9"/><rect x="112" y="67.5" width="30" height="19.5" fill="#c8324a"/><text x="127" y="62.5" font-size="14" text-anchor="middle" fill="#1f2530">11&#160;500</text><text x="127" y="235" font-size="14" text-anchor="middle" fill="#1f2530">År&#160;2</text><rect x="159" y="87" width="30" height="130" fill="#2563c9"/><rect x="159" y="74" width="30" height="13" fill="#c8324a"/><text x="174" y="69" font-size="14" text-anchor="middle" fill="#1f2530">11&#160;000</text><text x="174" y="235" font-size="14" text-anchor="middle" fill="#1f2530">År&#160;3</text><rect x="206" y="87" width="30" height="130" fill="#2563c9"/><rect x="206" y="80.5" width="30" height="6.5" fill="#c8324a"/><text x="221" y="75.5" font-size="14" text-anchor="middle" fill="#1f2530">10&#160;500</text><text x="221" y="235" font-size="14" text-anchor="middle" fill="#1f2530">År&#160;4</text><line x1="51" y1="217" x2="244" y2="217" stroke="#1f2530" stroke-width="1.4"/><line x1="51" y1="217" x2="51" y2="42" stroke="#1f2530" stroke-width="1.4"/><polygon points="51,33 46.5,43 55.5,43" fill="#1f2530"/><text x="43" y="44" font-size="14" text-anchor="end" fill="#1f2530">kr</text></svg>

Amorteringen är lika stor varje år, men räntan minskar.
:::

Ett lån kan också betalas tillbaka så att hela inbetalningen är lika stor
varje gång. Det kallas **annuitetslån**. I början är en stor del av
inbetalningen ränta. När skulden minskar blir räntan mindre, och då blir
det mer över till amortering.

::: exempel "Exempel 1 — Billånet (Avancerad)"
hjälpmedel: kalkylblad
**Ellen tar ett lån på 150 000 kr för att köpa en bil. Amorteringstiden
är 5 år och hon amorterar lika stora belopp varje månad (rak
amortering). Årsräntan på lånet är 4,8 %. Hur<br>
a) stor blir amorteringen varje månad?<br>
b) mycket ska hon betala totalt vid första inbetalningen?<br>
c) mycket kommer hon att betala totalt för lånet?**

::: handskrift
typ: billan
:::

::: textlosning
**a)** Om hon ska amortera varje månad i 5 år, så kommer hon att göra
$5 \cdot 12 = 60$ stycken inbetalningar. Om hon ska amortera samma belopp
vid varje inbetalning blir amorteringen varje månad

$$
\frac{150\,000\ \mathrm{kr}}{60} = 2\,500\ \mathrm{kr}
$$

**Svar:** 2 500 kr

**b)** Vid den första inbetalningen är hennes skuld 150 000 kr.
Årsräntan är 4,8 % av den, så

$$
\text{årsränta} = 0{,}048 \cdot 150\,000\ \mathrm{kr} = 7\,200\ \mathrm{kr}
$$

Eftersom hon betalar månadsvis, ska hon betala $\dfrac{1}{12}$ av detta
belopp i ränta varje månad (det går 12 månader på ett år), så

$$
\text{ränta} = \frac{7\,200\ \mathrm{kr}}{12} = 600\ \mathrm{kr}
$$

Amorteringen varje månad har vi i a-uppgiften fått till 2 500 kr. Vid den
första inbetalningen ska hon alltså betala

$$
\text{ränta} + \text{amortering} = 600\ \mathrm{kr} + 2\,500\ \mathrm{kr} = 3\,100\ \mathrm{kr}
$$

**Svar:** 3 100 kr

**c)** Vi öppnar ett kalkylark och gör beräkningen i fem steg. Klicka
fram stegen ett i taget i kalkylbladet nedan. Under bladet förklaras vad
som händer i varje steg.

::: minisim
typ: kalkylblad
scen: billan
:::

Av de 168 300 kr är 150 000 kr själva lånet och 18 300 kr ränta.

Räntan går också att räkna ut utan kalkylblad. Den minskar lika mycket varje
månad, från 600 kr den första månaden till 10 kr den sista. Medelvärdet av
den första och den sista räntan är 305 kr, och det gäller 60 inbetalningar:

$$
60 \cdot \frac{600 + 10}{2} = 60 \cdot 305 = 18\,300\ \mathrm{kr}
$$

**Svar:** 168 300 kr
:::
:::

::: sammanfattning "Sammanfattning"

::: sampunkt "Begreppen"
- **Lån**: pengar man får låna och ska betala tillbaka.
- **Amortera**: att betala tillbaka **själva lånet**.
- **Ränta**: priset för att låna, alltså kostnaden ovanpå.
- **Räntesats**: räntan uttryckt som procent av skulden.
:::

::: sampunkt "Varje inbetalning"
- **Amortering plus ränta**.
- Räntan räknas alltid på den **skuld som är kvar**.
- Räntan för en månad är årsräntan delad med 12, och för ett kvartal delad
  med 4.
:::

::: sampunkt "Rak amortering"
- Samma **amorteringsbelopp** varje gång:
  $\dfrac{\text{lånet}}{\text{antal betalningar}}$.
- Skulden minskar, så **räntedelen blir mindre för varje gång**.
- Därför blir den **första** inbetalningen störst och den sista minst.

::: figur
<svg viewBox="1 1 172 131" width="233" height="178" style="--sam-fig-h: 9em" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="Stapeldiagram över fem inbetalningar vid rak amortering. Den blå amorteringsdelen är lika stor varje gång, medan den röda räntedelen blir mindre för varje inbetalning."><rect x="4" y="4" width="12" height="12" fill="#c8324a"/><text x="20" y="15" font-size="14" fill="#1f2530">Ränta</text><rect x="70" y="4" width="12" height="12" fill="#2563c9"/><text x="86" y="15" font-size="14" fill="#1f2530">Amortering</text><rect x="10" y="57" width="21" height="55" fill="#2563c9"/><rect x="10" y="32" width="21" height="25" fill="#c8324a"/><rect x="39" y="57" width="21" height="55" fill="#2563c9"/><rect x="39" y="37" width="21" height="20" fill="#c8324a"/><rect x="68" y="57" width="21" height="55" fill="#2563c9"/><rect x="68" y="42" width="21" height="15" fill="#c8324a"/><rect x="97" y="57" width="21" height="55" fill="#2563c9"/><rect x="97" y="47" width="21" height="10" fill="#c8324a"/><rect x="126" y="57" width="21" height="55" fill="#2563c9"/><rect x="126" y="52" width="21" height="5" fill="#c8324a"/><line x1="3" y1="112" x2="162" y2="112" stroke="#1f2530" stroke-width="1.4"/><polygon points="171,112 162,116 162,108" fill="#1f2530"/><text x="170" y="129" font-size="14" text-anchor="end" fill="#1f2530">tid</text></svg>
:::
:::

::: sampunkt "Hela lånet"
- **Totalt att betala**: lånet plus all ränta.
- Rak amortering: den totala räntan är antalet inbetalningar gånger
  medelvärdet av den första och den sista räntan.
- **Annuitetslån**: hela inbetalningen är lika stor varje gång.
  Räntan minskar och amorteringen ökar.
:::
:::
