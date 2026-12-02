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

Kom ihåg: Om det i uppgifter bara står "ränta" är det underförstått att
de menar årsränta. Ibland förekommer kvartalsränta där ett kvartal är ett
"kvarts år", det vill säga 3 månader.

::: formel "Betala ett lån"
När vi betalar av ett lån betalar vi **amortering** (återbetalning) *och*
**ränta** (lånekostnad).
:::

::: exempel "Exempel 1 — Billånet (Avancerad)"
hjälpmedel: kalkylblad
**Ellen tar ett lån på 150 000 kr för att köpa en bil. Amorteringstiden
är 5 år och hon amorterar lika stora belopp varje månad ("rak
amortering"). Årsräntan på lånet är 4,8 %. Hur<br>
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

::: sampunkt "Vad du betalar varje gång"
- Varje inbetalning består av **amortering plus ränta**.
- Räntan räknas alltid på den **kvarvarande skulden**.
:::

::: sampunkt "Rak amortering"
- Samma **amorteringsbelopp** varje gång:
  $\dfrac{\text{lånet}}{\text{antal betalningar}}$.
- Skulden minskar, så **räntedelen blir mindre för varje gång**.
- Därför blir den **första** inbetalningen störst och den sista minst.

::: figur
<svg viewBox="12 14 300 100" width="407" height="136" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="Stapeldiagram over fem inbetalningar vid rak amortering. Den bla amorteringsdelen ar lika stor varje gang, medan den roda rantedelen blir mindre for varje inbetalning."><rect x="26" y="42" width="22" height="50" fill="#2563c9"/><rect x="26" y="17" width="22" height="25" fill="#c8324a"/><rect x="58" y="42" width="22" height="50" fill="#2563c9"/><rect x="58" y="22" width="22" height="20" fill="#c8324a"/><rect x="90" y="42" width="22" height="50" fill="#2563c9"/><rect x="90" y="27" width="22" height="15" fill="#c8324a"/><rect x="122" y="42" width="22" height="50" fill="#2563c9"/><rect x="122" y="32" width="22" height="10" fill="#c8324a"/><rect x="154" y="42" width="22" height="50" fill="#2563c9"/><rect x="154" y="37" width="22" height="5" fill="#c8324a"/><line x1="16" y1="92" x2="187" y2="92" stroke="#1f2530" stroke-width="1.4" stroke-linecap="butt"/><polygon points="196,92 187,96 187,88" fill="#1f2530"/><text x="194" y="109" font-size="14" text-anchor="end" fill="#1f2530">tid</text><rect x="204" y="34" width="12" height="12" fill="#c8324a"/><text x="222" y="45" font-size="14" fill="#1f2530">Ränta</text><rect x="204" y="62" width="12" height="12" fill="#2563c9"/><text x="222" y="73" font-size="14" fill="#1f2530">Amortering</text></svg>
:::
:::

::: sampunkt "Räkna på månadsbetalningar"
- Årsräntan delas med 12 för att få månadsräntan.
- Ett kvartal är tre månader, alltså ett kvarts år.
:::

::: sampunkt "Total kostnad"
- Summan av alla inbetalningar, alltså lånet plus all ränta.
- Ett lån på $150\,000$ kr med 4,8 % ränta över 5 år kostar totalt
  omkring $168\,300$ kr.
:::
:::
