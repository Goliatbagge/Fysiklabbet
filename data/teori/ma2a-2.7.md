---
id: ma2a-2.7
title: Problemlösning med ekvationssystem
course: Matematik nivå 2a
chapter: Räta linjer och ekvationssystem
chapterNumber: 2
section: '2.7'
---

# Problemlösning med ekvationssystem

Många vardagsproblem har två okända tal: hur många av två sorter som
såldes, vad en fast avgift och ett pris per enhet är, eller hur lång och
bred en rektangel är. Med två villkor i texten går det att ställa upp ett
ekvationssystem.

::: formel "Arbetsgång för textuppgifter"
1. Bestäm vad $x$ och $y$ står för, och skriv det.
2. Översätt de två villkoren i texten till två ekvationer.
3. Lös systemet med substitution eller addition.
4. Svara på frågan i ord, och pröva att svaret stämmer med texten.
:::

En lösning måste också vara rimlig. Antal personer och föremål är hela
tal, och längder och priser är positiva. Får man något annat har det ofta
blivit fel i uppställningen.

::: exempel "Exempel 1 — Två sorter"
hjälpmedel: utan
::: variant standard
**En skolklass säljer biljetter till en konsert. En vuxenbiljett kostar 250 kr och en ungdomsbiljett 150 kr. De säljer 40 biljetter för sammanlagt 7 600 kr. Hur många vuxenbiljetter och hur många ungdomsbiljetter sålde de?**

::: handskrift
typ: ma2a-tvasorter
variant: standard
:::

::: textlosning
Låt $x$ vara antalet vuxenbiljetter och $y$ antalet ungdomsbiljetter:

$$ \begin{cases} x + y = 40 & (1) \\ 250x + 150y = 7\,600 & (2) \end{cases} $$

Ur ekvation (1) fås

$$ y = 40 - x \qquad (3) $$

Detta i ekvation (2), $250x + 150y = 7\,600$, ger

$$ 250x + 150(40 - x) = 7\,600 $$

$$ 250x + 6\,000 - 150x = 7\,600 $$

$$ 100x + 6\,000 = 7\,600 $$

Vi subtraherar 6 000 i båda led:

$$ 100x = 1\,600 $$

Vi dividerar båda led med 100:

$$ x = 16 $$

Detta i ekvation (3), $y = 40 - x$, ger

$$ y = 40 - 16 = 24 $$

**Svar:** 16 vuxenbiljetter och 24 ungdomsbiljetter.
:::
:::

::: variant barn
**En förskola köper pussel för 120 kr styck och bilderböcker för 80 kr styck. De köper 25 saker för sammanlagt 2 440 kr. Hur många pussel och hur många bilderböcker köper de?**

::: handskrift
typ: ma2a-tvasorter
variant: barn
:::

::: textlosning
Låt $x$ vara antalet pussel och $y$ antalet bilderböcker:

$$ \begin{cases} x + y = 25 & (1) \\ 120x + 80y = 2\,440 & (2) \end{cases} $$

Ur ekvation (1) fås

$$ y = 25 - x \qquad (3) $$

Detta i ekvation (2), $120x + 80y = 2\,440$, ger

$$ 120x + 80(25 - x) = 2\,440 $$

$$ 120x + 2\,000 - 80x = 2\,440 $$

$$ 40x + 2\,000 = 2\,440 $$

Vi subtraherar 2 000 i båda led:

$$ 40x = 440 $$

Vi dividerar båda led med 40:

$$ x = 11 $$

Detta i ekvation (3), $y = 25 - x$, ger

$$ y = 25 - 11 = 14 $$

**Svar:** 11 pussel och 14 bilderböcker.
:::
:::

::: variant bygg
**En byggfirma köper plankor för 60 kr styck och reglar för 35 kr styck. Firman köper 50 stycken för sammanlagt 2 250 kr. Hur många plankor och hur många reglar köper firman?**

::: handskrift
typ: ma2a-tvasorter
variant: bygg
:::

::: textlosning
Låt $x$ vara antalet plankor och $y$ antalet reglar:

$$ \begin{cases} x + y = 50 & (1) \\ 60x + 35y = 2\,250 & (2) \end{cases} $$

Ur ekvation (1) fås

$$ y = 50 - x \qquad (3) $$

Detta i ekvation (2), $60x + 35y = 2\,250$, ger

$$ 60x + 35(50 - x) = 2\,250 $$

$$ 60x + 1\,750 - 35x = 2\,250 $$

$$ 25x + 1\,750 = 2\,250 $$

Vi subtraherar 1 750 i båda led:

$$ 25x = 500 $$

Vi dividerar båda led med 25:

$$ x = 20 $$

Detta i ekvation (3), $y = 50 - x$, ger

$$ y = 50 - 20 = 30 $$

**Svar:** 20 plankor och 30 reglar.
:::
:::

::: variant el
**En elektriker köper dimrar för 250 kr styck och LED-lampor för 90 kr styck. Hon köper 30 stycken för sammanlagt 4 300 kr. Hur många dimrar och hur många LED-lampor köper hon?**

::: handskrift
typ: ma2a-tvasorter
variant: el
:::

::: textlosning
Låt $x$ vara antalet dimrar och $y$ antalet LED-lampor:

$$ \begin{cases} x + y = 30 & (1) \\ 250x + 90y = 4\,300 & (2) \end{cases} $$

Ur ekvation (1) fås

$$ y = 30 - x \qquad (3) $$

Detta i ekvation (2), $250x + 90y = 4\,300$, ger

$$ 250x + 90(30 - x) = 4\,300 $$

$$ 250x + 2\,700 - 90x = 4\,300 $$

$$ 160x + 2\,700 = 4\,300 $$

Vi subtraherar 2 700 i båda led:

$$ 160x = 1\,600 $$

Vi dividerar båda led med 160:

$$ x = 10 $$

Detta i ekvation (3), $y = 30 - x$, ger

$$ y = 30 - 10 = 20 $$

**Svar:** 10 dimrar och 20 LED-lampor.
:::
:::

::: variant fordon
**En verkstad köper oljefilter för 150 kr styck och luftfilter för 100 kr styck. Verkstaden köper 32 filter för sammanlagt 4 200 kr. Hur många oljefilter och hur många luftfilter köper verkstaden?**

::: handskrift
typ: ma2a-tvasorter
variant: fordon
:::

::: textlosning
Låt $x$ vara antalet oljefilter och $y$ antalet luftfilter:

$$ \begin{cases} x + y = 32 & (1) \\ 150x + 100y = 4\,200 & (2) \end{cases} $$

Ur ekvation (1) fås

$$ y = 32 - x \qquad (3) $$

Detta i ekvation (2), $150x + 100y = 4\,200$, ger

$$ 150x + 100(32 - x) = 4\,200 $$

$$ 150x + 3\,200 - 100x = 4\,200 $$

$$ 50x + 3\,200 = 4\,200 $$

Vi subtraherar 3 200 i båda led:

$$ 50x = 1\,000 $$

Vi dividerar båda led med 50:

$$ x = 20 $$

Detta i ekvation (3), $y = 32 - x$, ger

$$ y = 32 - 20 = 12 $$

**Svar:** 20 oljefilter och 12 luftfilter.
:::
:::

::: variant frisor
**En frisör tar 450 kr för en klippning och 200 kr för en skäggtrimning. En dag hade frisören 36 kunder, som fick en behandling var, och tog in 12 200 kr. Hur många klippningar och hur många skäggtrimningar gjorde frisören?**

::: handskrift
typ: ma2a-tvasorter
variant: frisor
:::

::: textlosning
Låt $x$ vara antalet klippningar och $y$ antalet skäggtrimningar:

$$ \begin{cases} x + y = 36 & (1) \\ 450x + 200y = 12\,200 & (2) \end{cases} $$

Ur ekvation (1) fås

$$ y = 36 - x \qquad (3) $$

Detta i ekvation (2), $450x + 200y = 12\,200$, ger

$$ 450x + 200(36 - x) = 12\,200 $$

$$ 450x + 7\,200 - 200x = 12\,200 $$

$$ 250x + 7\,200 = 12\,200 $$

Vi subtraherar 7 200 i båda led:

$$ 250x = 5\,000 $$

Vi dividerar båda led med 250:

$$ x = 20 $$

Detta i ekvation (3), $y = 36 - x$, ger

$$ y = 36 - 20 = 16 $$

**Svar:** 20 klippningar och 16 skäggtrimningar.
:::
:::

::: variant handel
**En butik säljer tröjor för 300 kr och t-shirts för 150 kr. En dag sålde butiken 45 plagg för sammanlagt 9 450 kr. Hur många tröjor och hur många t-shirts sålde butiken?**

::: handskrift
typ: ma2a-tvasorter
variant: handel
:::

::: textlosning
Låt $x$ vara antalet tröjor och $y$ antalet t-shirts:

$$ \begin{cases} x + y = 45 & (1) \\ 300x + 150y = 9\,450 & (2) \end{cases} $$

Ur ekvation (1) fås

$$ y = 45 - x \qquad (3) $$

Detta i ekvation (2), $300x + 150y = 9\,450$, ger

$$ 300x + 150(45 - x) = 9\,450 $$

$$ 300x + 6\,750 - 150x = 9\,450 $$

$$ 150x + 6\,750 = 9\,450 $$

Vi subtraherar 6 750 i båda led:

$$ 150x = 2\,700 $$

Vi dividerar båda led med 150:

$$ x = 18 $$

Detta i ekvation (3), $y = 45 - x$, ger

$$ y = 45 - 18 = 27 $$

**Svar:** 18 tröjor och 27 t-shirts.
:::
:::

::: variant hotell
**En turistbyrå säljer biljetter till båtturer för 350 kr och till stadsvandringar för 200 kr. En dag sålde byrån 40 biljetter för sammanlagt 10 700 kr. Hur många biljetter till båtturer och hur många till stadsvandringar sålde byrån?**

::: handskrift
typ: ma2a-tvasorter
variant: hotell
:::

::: textlosning
Låt $x$ vara antalet båtturer och $y$ antalet stadsvandringar:

$$ \begin{cases} x + y = 40 & (1) \\ 350x + 200y = 10\,700 & (2) \end{cases} $$

Ur ekvation (1) fås

$$ y = 40 - x \qquad (3) $$

Detta i ekvation (2), $350x + 200y = 10\,700$, ger

$$ 350x + 200(40 - x) = 10\,700 $$

$$ 350x + 8\,000 - 200x = 10\,700 $$

$$ 150x + 8\,000 = 10\,700 $$

Vi subtraherar 8 000 i båda led:

$$ 150x = 2\,700 $$

Vi dividerar båda led med 150:

$$ x = 18 $$

Detta i ekvation (3), $y = 40 - x$, ger

$$ y = 40 - 18 = 22 $$

**Svar:** 18 båtturer och 22 stadsvandringar.
:::
:::

::: variant industri
**Ett lager skickar lådor av två storlekar. En stor låda väger 4 kg och en liten låda 2 kg. En leverans med 60 lådor väger sammanlagt 180 kg. Hur många stora och hur många små lådor finns i leveransen?**

::: handskrift
typ: ma2a-tvasorter
variant: industri
:::

::: textlosning
Låt $x$ vara antalet stora lådor och $y$ antalet små lådor:

$$ \begin{cases} x + y = 60 & (1) \\ 4x + 2y = 180 & (2) \end{cases} $$

Ur ekvation (1) fås

$$ y = 60 - x \qquad (3) $$

Detta i ekvation (2), $4x + 2y = 180$, ger

$$ 4x + 2(60 - x) = 180 $$

$$ 4x + 120 - 2x = 180 $$

$$ 2x + 120 = 180 $$

Vi subtraherar 120 i båda led:

$$ 2x = 60 $$

Vi dividerar båda led med 2:

$$ x = 30 $$

Detta i ekvation (3), $y = 60 - x$, ger

$$ y = 60 - 30 = 30 $$

**Svar:** 30 stora lådor och 30 små lådor.
:::
:::

::: variant natur
**En plantskola säljer äppelträd för 350 kr och bärbuskar för 120 kr. En kund köper 40 plantor för sammanlagt 8 940 kr. Hur många äppelträd och hur många bärbuskar köper kunden?**

::: handskrift
typ: ma2a-tvasorter
variant: natur
:::

::: textlosning
Låt $x$ vara antalet äppelträd och $y$ antalet bärbuskar:

$$ \begin{cases} x + y = 40 & (1) \\ 350x + 120y = 8\,940 & (2) \end{cases} $$

Ur ekvation (1) fås

$$ y = 40 - x \qquad (3) $$

Detta i ekvation (2), $350x + 120y = 8\,940$, ger

$$ 350x + 120(40 - x) = 8\,940 $$

$$ 350x + 4\,800 - 120x = 8\,940 $$

$$ 230x + 4\,800 = 8\,940 $$

Vi subtraherar 4 800 i båda led:

$$ 230x = 4\,140 $$

Vi dividerar båda led med 230:

$$ x = 18 $$

Detta i ekvation (3), $y = 40 - x$, ger

$$ y = 40 - 18 = 22 $$

**Svar:** 18 äppelträd och 22 bärbuskar.
:::
:::

::: variant restaurang
**En restaurang säljer luncher för 115 kr och barnportioner för 65 kr. En dag såldes 80 portioner för sammanlagt 7 800 kr. Hur många luncher och hur många barnportioner såldes?**

::: handskrift
typ: ma2a-tvasorter
variant: restaurang
:::

::: textlosning
Låt $x$ vara antalet luncher och $y$ antalet barnportioner:

$$ \begin{cases} x + y = 80 & (1) \\ 115x + 65y = 7\,800 & (2) \end{cases} $$

Ur ekvation (1) fås

$$ y = 80 - x \qquad (3) $$

Detta i ekvation (2), $115x + 65y = 7\,800$, ger

$$ 115x + 65(80 - x) = 7\,800 $$

$$ 115x + 5\,200 - 65x = 7\,800 $$

$$ 50x + 5\,200 = 7\,800 $$

Vi subtraherar 5 200 i båda led:

$$ 50x = 2\,600 $$

Vi dividerar båda led med 50:

$$ x = 52 $$

Detta i ekvation (3), $y = 80 - x$, ger

$$ y = 80 - 52 = 28 $$

**Svar:** 52 luncher och 28 barnportioner.
:::
:::

::: variant vvs
**En rörfirma köper blandare för 1 200 kr styck och packningssatser för 150 kr styck. Firman köper 30 stycken för sammanlagt 12 900 kr. Hur många blandare och hur många packningssatser köper firman?**

::: handskrift
typ: ma2a-tvasorter
variant: vvs
:::

::: textlosning
Låt $x$ vara antalet blandare och $y$ antalet packningssatser:

$$ \begin{cases} x + y = 30 & (1) \\ 1\,200x + 150y = 12\,900 & (2) \end{cases} $$

Ur ekvation (1) fås

$$ y = 30 - x \qquad (3) $$

Detta i ekvation (2), $1\,200x + 150y = 12\,900$, ger

$$ 1\,200x + 150(30 - x) = 12\,900 $$

$$ 1\,200x + 4\,500 - 150x = 12\,900 $$

$$ 1\,050x + 4\,500 = 12\,900 $$

Vi subtraherar 4 500 i båda led:

$$ 1\,050x = 8\,400 $$

Vi dividerar båda led med 1 050:

$$ x = 8 $$

Detta i ekvation (3), $y = 30 - x$, ger

$$ y = 30 - 8 = 22 $$

**Svar:** 8 blandare och 22 packningssatser.
:::
:::

::: variant vard
**Ett äldreboende köper handskar för 80 kr per kartong och munskydd för 50 kr per kartong. De köper 40 kartonger för sammanlagt 2 600 kr. Hur många kartonger handskar och hur många kartonger munskydd köper de?**

::: handskrift
typ: ma2a-tvasorter
variant: vard
:::

::: textlosning
Låt $x$ vara antalet kartonger handskar och $y$ antalet kartonger munskydd:

$$ \begin{cases} x + y = 40 & (1) \\ 80x + 50y = 2\,600 & (2) \end{cases} $$

Ur ekvation (1) fås

$$ y = 40 - x \qquad (3) $$

Detta i ekvation (2), $80x + 50y = 2\,600$, ger

$$ 80x + 50(40 - x) = 2\,600 $$

$$ 80x + 2\,000 - 50x = 2\,600 $$

$$ 30x + 2\,000 = 2\,600 $$

Vi subtraherar 2 000 i båda led:

$$ 30x = 600 $$

Vi dividerar båda led med 30:

$$ x = 20 $$

Detta i ekvation (3), $y = 40 - x$, ger

$$ y = 40 - 20 = 20 $$

**Svar:** 20 kartonger handskar och 20 kartonger munskydd.
:::
:::
:::

::: exempel "Exempel 2 — Fast avgift och pris per kilometer"
hjälpmedel: utan
**Ett taxibolag tar en fast avgift och ett pris per kilometer. En resa på 10 km kostar 290 kr och en resa på 25 km kostar 590 kr. Hur stor är den fasta avgiften och vad kostar en kilometer?**

::: handskrift
typ: ma2a-taxisys
:::

::: textlosning
Låt den fasta avgiften vara $m$ kr och priset per kilometer $k$ kr:

$$
\begin{cases} m + 10k = 290 & (1) \\ m + 25k = 590 & (2) \end{cases}
$$

Vi multiplicerar ekvation (1) med $-1$, så att $m$ försvinner när ekvationerna adderas:

$$
-m - 10k = -290 \qquad (3)
$$

Vi adderar (2) och (3):

$$
(m + 25k) + (-m - 10k) = 590 + (-290)
$$

$$
15k = 300
$$

Vi dividerar båda led med 15:

$$
k = 20
$$

Detta i ekvation (1), $m + 10k = 290$, ger

$$
m + 10 \cdot 20 = 290
$$

$$
m + 200 = 290
$$

Vi subtraherar 200 i båda led:

$$
m = 90
$$

**Svar:** Den fasta avgiften är 90 kr och en kilometer kostar 20 kr.
:::
:::

::: exempel "Exempel 3 — Hagen"
hjälpmedel: utan
**En rektangulär hage har omkretsen 140 m. Hagen är 20 m längre än den är bred. Hur stor är hagens area?**

::: handskrift
typ: ma2a-hage
:::

::: textlosning
Låt längden vara $l$ m och bredden $b$ m:

$$
\begin{cases} 2l + 2b = 140 & (1) \\ l = b + 20 & (2) \end{cases}
$$

Detta i ekvation (1), $2l + 2b = 140$, ger

$$
2(b + 20) + 2b = 140
$$

$$
2b + 40 + 2b = 140
$$

$$
4b + 40 = 140
$$

Vi subtraherar 40 i båda led:

$$
4b = 100
$$

Vi dividerar båda led med 4:

$$
b = 25
$$

Detta i ekvation (2), $l = b + 20$, ger

$$
l = 25 + 20 = 45
$$

Arean är längden gånger bredden:

$$
A = 45 \cdot 25 = 1\,125
$$

Kontroll: $2 \cdot 45 + 2 \cdot 25 = 140$.

**Svar:** Arean är $1\,125\ \mathrm{m^2}$.
:::
:::

::: sammanfattning "Sammanfattning"
::: sampunkt "Ställ upp"
- Skriv vad $x$ och $y$ står för.
- Ett villkor i texten ger en ekvation.
:::

::: sampunkt "Två sorter"
- Antalet: $x + y = N$.
- Värdet: pris gånger antal för varje sort.
:::

::: sampunkt "Fast och rörligt"
- Pris $= m + k \cdot x$.
- Två köp ger två ekvationer.
:::

::: sampunkt "Svara och pröva"
- Svara i ord med enhet.
- Är svaret rimligt? Stämmer det med texten?
:::
:::
