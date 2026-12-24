---
id: ma1c-5.6
title: Produktregeln
course: Matematik nivå 1c
chapter: Statistik och sannolikhetslära
chapterNumber: 5
section: '5.6'
---

# Produktregeln

::: kuriosa "Kuriosa — Kortleken"
När du blandar en kortlek ordentligt kan du vara tämligen säker på att
ordningen som korten hamnar i aldrig har funnits tidigare. Antalet sätt
att ordna 52 kort är

$$
52 \cdot 51 \cdot 50 \cdot \ldots \cdot 3 \cdot 2 \cdot 1 \approx 8 \cdot 10^{67}
$$

Produkten skrivs $52!$ och utläses "52 fakultet". Hela talet är

$$
\begin{array}{l}
80\,658\,175\,170\,943\,878 \\
571\,660\,636\,856\,403\,766 \\
975\,289\,505\,440\,883\,277 \\
824\,000\,000\,000\,000
\end{array}
$$

Talet är ungefär lika stort som antalet atomer i 600 biljarder jordklot.

Ett annat sätt att förstå hur stort talet är: tänk dig en biljon
människor. Det är mer än åtta gånger så många som någonsin har levt på
jorden. Ge dem en kortlek var och låt dem blanda sina kortlekar en biljon
gånger i sekunden i en biljon år. Låt sedan samma sak ske i en biljon
civilisationer i universum. Om du därefter blandar en kortlek är chansen
att din ordning finns bland alla dessa blandningar ändå bara ungefär
1 på 2,6 biljoner.
:::

Ibland vill man veta sannolikheten att *två eller flera* händelser
inträffar, till exempel att två tärningskast båda ger en sexa. Då
multipliceras sannolikheterna för de enskilda händelserna.

::: formel "Produktregeln"
Sannolikheten att både händelsen $A$ och händelsen $B$ inträffar är

$$
P(A \text{ och } B) = P(A) \cdot P(B)
$$

Om $B$ påverkas av $A$ är $P(B)$ sannolikheten för $B$ när $A$ redan har
inträffat.
:::

Därför måste man först avgöra om händelserna påverkar varandra.

- **Oberoende händelser** påverkar *inte* varandra. När du kastar en
  tärning är sannolikheten för en sexa $\dfrac{1}{6}$. Den är fortfarande
  $\dfrac{1}{6}$ i nästa kast, vad det första kastet än blev. Man brukar
  säga att slumpen inte har något minne.
- **Beroende händelser** påverkar varandra. När du drar ett kort ur en
  kortlek är sannolikheten för ett hjärter $\dfrac{13}{52}$. Lägger du
  sedan undan kortet finns 12 hjärter kvar av 51 kort. Sannolikheten att
  även nästa kort är ett hjärter är då $\dfrac{12}{51}$.

Läggs kortet tillbaka innan nästa dras kallas det dragning **med
återläggning**, och då är dragningarna oberoende. Läggs det inte tillbaka
är det dragning **utan återläggning**, och då är dragningarna beroende.

::: exempel "Exempel 1 — Två sexor i rad (Grund)"
hjälpmedel: utan
**Vad är sannolikheten att slå två sexor i rad med tärning?**

::: handskrift
typ: tvasexor
:::

::: textlosning
Kasten är oberoende händelser. Vi multiplicerar sannolikheterna:

$$
P(\text{två sexor}) = P(\text{sexa}) \cdot P(\text{sexa})
= \frac{1}{6} \cdot \frac{1}{6} = \frac{1}{36}
$$

**Svar:** $\dfrac{1}{36}$
:::
:::

::: exempel "Exempel 2 — Yatzy! (Grund)"
hjälpmedel: räknare
**Vad är sannolikheten att slå fem sexor vid ett kast med fem tärningar?
Yatzy!**

::: handskrift
typ: yatzy
:::

::: textlosning
Tärningarna påverkar inte varandra, så händelserna är oberoende. Alla fem
ska visa en sexa:

$$
P(\text{fem sexor}) = \frac{1}{6} \cdot \frac{1}{6} \cdot \frac{1}{6} \cdot \frac{1}{6} \cdot \frac{1}{6}
= \left(\frac{1}{6}\right)^5 = \frac{1^5}{6^5} = \frac{1}{7\,776}
\approx 0{,}00013 = 0{,}013\ \%
$$

**Svar:** Cirka 0,013 %
:::
:::

::: exempel "Exempel 3 — Kulor med och utan återläggning (Mellan)"
hjälpmedel: utan
**I en skål ligger 6 röda och 4 blå kulor. Vad är sannolikheten att dra
två blå kulor<br>a) med återläggning?&emsp;&emsp;b) utan återläggning?**

::: handskrift
typ: aterlaggning
:::

::: textlosning
**a)** Den första kulan läggs tillbaka innan nästa dras. Då är 4 av 10
kulor blå båda gångerna:

$$
P(\text{två blå}) = P(\text{blå}) \cdot P(\text{blå})
= \frac{4}{10} \cdot \frac{4}{10} = \frac{16}{100} = 0{,}16 = 16\ \%
$$

**Svar:** 16 %

**b)** Första gången är 4 av 10 kulor blå. Har en blå kula dragits finns 3
blå kulor kvar av 9 kulor totalt. Sannolikheten att även den andra kulan
blir blå är därför $\dfrac{3}{9}$:

$$
P(\text{två blå}) = P(\text{blå}) \cdot P(\text{blå})
= \frac{4}{10} \cdot \frac{3}{9} = \frac{12}{90} = \frac{2}{15}
\approx 0{,}13 = 13\ \%
$$

**Svar:** Cirka 13 %
:::
:::

::: sammanfattning "Sammanfattning"

::: sampunkt "Produktregeln"
- Sannolikheten att **både** $A$ **och** $B$ inträffar:

$$
P(A \text{ och } B) = P(A) \cdot P(B)
$$
:::

::: sampunkt "Oberoende händelser"
- Händelserna påverkar **inte** varandra.
- Till exempel tärningskast och dragning **med** återläggning.
- Sannolikheten är densamma varje gång.
:::

::: sampunkt "Beroende händelser"
- Den första händelsen **ändrar** sannolikheten för nästa.
- Till exempel dragning **utan** återläggning.
- Två hjärter: först $\dfrac{13}{52}$, sedan $\dfrac{12}{51}$.
:::

::: sampunkt "Så gör du"
1. Avgör om händelserna är oberoende eller beroende.
2. Skriv sannolikheten för varje steg. Räkna med det som är **kvar** om
   händelserna är beroende.
3. Multiplicera.
:::
:::
