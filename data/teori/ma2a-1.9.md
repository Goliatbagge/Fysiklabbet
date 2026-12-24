---
id: ma2a-1.9
title: Mönster och generella resonemang med algebra
course: Matematik nivå 2a
chapter: Algebra och andragradsekvationer
chapterNumber: 1
section: '1.9'
---

# Mönster och generella resonemang med algebra

Med algebra kan man säga något om **alla** tal på en gång. Ett exempel med
tal visar bara att något stämmer en gång. Ett uttryck med en variabel visar
att det stämmer varje gång. Här beskriver du mönster med formler, och du
visar att något alltid gäller.

## Mönster som ökar olika mycket

I en talföljd som 4, 7, 10, 13, … ökar talen lika mycket varje gång. Då har
formeln en term med $n$, som i $3n + 1$. I andra mönster blir ökningen större
och större:

::: stegvis "kolumner"
| Figur | 1 | 2 | 3 | 4 |
| --- | --- | --- | --- | --- |
| Plattor | 1 | 4 | 9 | 16 |
:::

Här ökar talen med 3, sedan med 5 och sedan med 7. Figurerna är kvadrater, och
antalet plattor i figur $n$ är $n \cdot n = n^2$.

När ökningen ändras hjälper det sällan att bara titta på talen. Titta i
stället på **hur figuren är byggd**. Dela upp den i delar som du kan räkna var
för sig.

::: exempel "Exempel 1 — Ett mönster av plattor (Grund)"
hjälpmedel: utan
**Figurerna i bilden är byggda av blå och beige plattor.<br>a)&nbsp;Hur många plattor har figur 10?<br>b)&nbsp;Skriv en formel för antalet plattor i figur $n$.**

::: figur
<svg viewBox="4 5 212 105" width="244" height="121" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, sans-serif" role="img" aria-label="Tre figurer av plattor. Figur 1 har 1 blå platta med en beige platta ovanför och en under. Figur 2 har 2 gånger 2 blå plattor med 2 beige plattor ovanför och 2 under. Figur 3 har 3 gånger 3 blå plattor med 3 beige plattor ovanför och 3 under."><rect x="24.5" y="38" width="15" height="15" fill="#f1d3a6" stroke="#1f2933" stroke-width="1.2"/><rect x="24.5" y="53" width="15" height="15" fill="#bcd6ef" stroke="#1f2933" stroke-width="1.2"/><rect x="24.5" y="68" width="15" height="15" fill="#f1d3a6" stroke="#1f2933" stroke-width="1.2"/><text x="32" y="103" font-size="17" text-anchor="middle" fill="#1f2933">Figur 1</text><rect x="89" y="23" width="15" height="15" fill="#f1d3a6" stroke="#1f2933" stroke-width="1.2"/><rect x="104" y="23" width="15" height="15" fill="#f1d3a6" stroke="#1f2933" stroke-width="1.2"/><rect x="89" y="38" width="15" height="15" fill="#bcd6ef" stroke="#1f2933" stroke-width="1.2"/><rect x="104" y="38" width="15" height="15" fill="#bcd6ef" stroke="#1f2933" stroke-width="1.2"/><rect x="89" y="53" width="15" height="15" fill="#bcd6ef" stroke="#1f2933" stroke-width="1.2"/><rect x="104" y="53" width="15" height="15" fill="#bcd6ef" stroke="#1f2933" stroke-width="1.2"/><rect x="89" y="68" width="15" height="15" fill="#f1d3a6" stroke="#1f2933" stroke-width="1.2"/><rect x="104" y="68" width="15" height="15" fill="#f1d3a6" stroke="#1f2933" stroke-width="1.2"/><text x="104" y="103" font-size="17" text-anchor="middle" fill="#1f2933">Figur 2</text><rect x="163.5" y="8" width="15" height="15" fill="#f1d3a6" stroke="#1f2933" stroke-width="1.2"/><rect x="178.5" y="8" width="15" height="15" fill="#f1d3a6" stroke="#1f2933" stroke-width="1.2"/><rect x="193.5" y="8" width="15" height="15" fill="#f1d3a6" stroke="#1f2933" stroke-width="1.2"/><rect x="163.5" y="23" width="15" height="15" fill="#bcd6ef" stroke="#1f2933" stroke-width="1.2"/><rect x="178.5" y="23" width="15" height="15" fill="#bcd6ef" stroke="#1f2933" stroke-width="1.2"/><rect x="193.5" y="23" width="15" height="15" fill="#bcd6ef" stroke="#1f2933" stroke-width="1.2"/><rect x="163.5" y="38" width="15" height="15" fill="#bcd6ef" stroke="#1f2933" stroke-width="1.2"/><rect x="178.5" y="38" width="15" height="15" fill="#bcd6ef" stroke="#1f2933" stroke-width="1.2"/><rect x="193.5" y="38" width="15" height="15" fill="#bcd6ef" stroke="#1f2933" stroke-width="1.2"/><rect x="163.5" y="53" width="15" height="15" fill="#bcd6ef" stroke="#1f2933" stroke-width="1.2"/><rect x="178.5" y="53" width="15" height="15" fill="#bcd6ef" stroke="#1f2933" stroke-width="1.2"/><rect x="193.5" y="53" width="15" height="15" fill="#bcd6ef" stroke="#1f2933" stroke-width="1.2"/><rect x="163.5" y="68" width="15" height="15" fill="#f1d3a6" stroke="#1f2933" stroke-width="1.2"/><rect x="178.5" y="68" width="15" height="15" fill="#f1d3a6" stroke="#1f2933" stroke-width="1.2"/><rect x="193.5" y="68" width="15" height="15" fill="#f1d3a6" stroke="#1f2933" stroke-width="1.2"/><text x="186" y="103" font-size="17" text-anchor="middle" fill="#1f2933">Figur 3</text></svg>
:::

::: handskrift
typ: ma2a-monster
:::

::: textlosning
**a)** Figur 3 har en kvadrat med $3 \cdot 3$ blå plattor och två rader med 3 beige plattor. På samma sätt har figur 10 en kvadrat med $10 \cdot 10$ blå plattor och två rader med 10 beige plattor:

$$
10 \cdot 10 + 2 \cdot 10 = 100 + 20 = 120
$$

**Svar:** 120 plattor

**b)** Vi byter ut 10 mot $n$. Kvadraten har $n \cdot n$ plattor, och de två raderna har $n$ plattor var:

$$
n \cdot n + 2 \cdot n = n^2 + 2n
$$

Kontroll med figur 2: $2^2 + 2 \cdot 2 = 4 + 4 = 8$. Figuren har 4 blå och 4 beige plattor, så det stämmer.

**Svar:** $n^2 + 2n$ plattor
:::
:::

Ibland är det figurens nummer som är okänt. Då sätter du in antalet i formeln
och får en andragradsekvation.

::: exempel "Exempel 2 — Vilken figur är det? (Mellan)"
hjälpmedel: utan
**I ett mönster har figur $n$ sammanlagt $n^2 + 2n$ plattor. Vilken figur har 80 plattor?**

::: handskrift
typ: ma2a-monsternr
:::

::: textlosning
Antalet plattor ska vara 80:

$$
n^2 + 2n = 80
$$

Vi subtraherar 80 i båda led:

$$
n^2 + 2n \mathbin{\mathbf{-}} \mathbf{80} = 80 \mathbin{\mathbf{-}} \mathbf{80}
$$

$$
n^2 + 2n - 80 = 0
$$

Här är $p = 2$ och $q = -80$. Vi sätter in dem i *pq*-formeln:

$$
n = -\dfrac{p}{2} \pm \sqrt{\left(\frac{p}{2}\right)^2 - q}
$$

$$
n = -\dfrac{2}{2} \pm \sqrt{\left(\frac{2}{2}\right)^2 - (-80)}
$$

$$
n = -1 \pm \sqrt{1 + 80}
$$

$$
n = -1 \pm \sqrt{81}
$$

$$
n = -1 \pm 9
$$

$$
n_1 = -1 + 9 = 8
$$

$$
n_2 = -1 - 9 = -10
$$

Figurens nummer är ett positivt heltal, så $n = -10$ passar inte.

Kontroll: $8^2 + 2 \cdot 8 = 64 + 16 = 80$.

**Svar:** Figur 8
:::
:::

## Visa att något alltid gäller

$8 = 2 \cdot 4$ går att dela med 2 utan att något blir över. Vi säger att 8 är
**delbart** med 2. Alla jämna tal är delbara med 2, så ett jämnt tal är alltid
2 gånger ett heltal. Ett udda tal är 1 större än ett jämnt tal.

::: formel "Skriva heltal med en variabel"
Låt $n$ vara ett heltal.

- Heltal som följer på varandra: $n$, $n + 1$, $n + 2$
- Ett jämnt tal: $2n$
- Ett udda tal: $2n + 1$
- Ett tal som är delbart med 3: $3n$
:::

::: tips "Så visar du att något alltid gäller"
1. **Skriv talen** med en variabel.
2. **Räkna** med uttrycken och förenkla.
3. **Skriv om resultatet** så att det syns att påståendet stämmer. Ska talet vara delbart med 4 bryter du ut 4.
4. **Skriv en slutsats** med ord.
:::

::: exempel "Exempel 3 — Två udda tal efter varandra (Mellan)"
hjälpmedel: utan
**5 och 7 är två udda tal som följer på varandra. Visa att summan av två sådana tal alltid är delbar med 4.**

::: handskrift
typ: ma2a-uddafoljd
:::

::: textlosning
Det första udda talet kan skrivas $2n + 1$, där $n$ är ett heltal. Nästa udda tal är 2 större:

$$
2n + 1 + 2 = 2n + 3
$$

Vi adderar talen:

$$
(2n + 1) + (2n + 3) = 4n + 4
$$

Vi bryter ut 4:

$$
4n + 4 = 4(n + 1)
$$

Summan är 4 gånger heltalet $n + 1$. Den är därför alltid delbar med 4.

Ett exempel är $5 + 7 = 12 = 4 \cdot 3$.
:::
:::

::: exempel "Exempel 4 — Skillnaden mellan två kvadrater (Avancerad)"
hjälpmedel: utan
**a)&nbsp;Visa att $(n + 1)^2 - n^2$ alltid är ett udda tal när $n$ är ett heltal.<br>b)&nbsp;Använd resultatet för att beräkna $51^2 - 50^2$ utan räknare.**

::: handskrift
typ: ma2a-uddatal
:::

::: textlosning
**a)** Vi utvecklar $(n + 1)^2$ med första kvadreringsregeln:

$$
(n + 1)^2 - n^2 = n^2 + 2n + 1 - n^2
$$

$n^2$ och $-n^2$ tar ut varandra:

$$
n^2 + 2n + 1 - n^2 = 2n + 1
$$

$2n$ är alltid ett jämnt tal. Då är $2n + 1$ alltid ett udda tal.

Figuren visar samma sak. Den stora kvadraten har sidan $n + 1$. Tar man bort den blå kvadraten blir det kvar två rader med $n$ plattor och 1 platta i hörnet, alltså $2n + 1$.

::: figur
<svg viewBox="24 3 118 138" width="136" height="159" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, sans-serif" role="img" aria-label="En kvadrat med sidan n + 1. Den består av en blå kvadrat med n gånger n plattor, en rad med n plattor ovanför, en rad med n plattor till höger och 1 platta i hörnet."><rect x="30" y="30" width="84" height="84" fill="#bcd6ef"/><rect x="30" y="9" width="84" height="21" fill="#f1d3a6"/><rect x="114" y="30" width="21" height="84" fill="#f1d3a6"/><rect x="114" y="9" width="21" height="21" fill="#e79a4a"/><path d="M30 9V114M30 30H135M51 9V114M30 51H135M72 9V114M30 72H135M93 9V114M30 93H135M114 9V114M30 114H135" stroke="#8b97a5" stroke-width="0.7" fill="none"/><path d="M30 9h105v105h-105zM30 30h105M114 9v105" fill="none" stroke="#1f2933" stroke-width="1.8"/><text x="72" y="78" font-size="17" text-anchor="middle" fill="#1f2933"><tspan font-style="italic">n</tspan>²</text><text x="72" y="24.5" font-size="17" text-anchor="middle" fill="#1f2933"><tspan font-style="italic">n</tspan></text><text x="124.5" y="78" font-size="17" text-anchor="middle" fill="#1f2933"><tspan font-style="italic">n</tspan></text><text x="124.5" y="25.5" font-size="17" text-anchor="middle" fill="#1f2933">1</text><text x="82.5" y="134" font-size="17" text-anchor="middle" fill="#1f2933"><tspan font-style="italic">n</tspan> + 1</text></svg>
:::

**b)** Här är $n = 50$ och $n + 1 = 51$. Vi sätter in $n = 50$ i resultatet från a), $(n + 1)^2 - n^2 = 2n + 1$:

$$
51^2 - 50^2 = 2 \cdot 50 + 1 = 101
$$

**Svar:** 101
:::
:::

## Ett motexempel räcker

Många exempel räcker inte för att visa att något **alltid** gäller. Men det
räcker med **ett enda** exempel för att visa att något **inte** alltid gäller.
Ett sådant exempel kallas **motexempel**.

Någon påstår: ”Kvadraten på ett tal är alltid större än talet.” Det stämmer för
3, eftersom $3^2 = 9$. Men för 1 är $1^2 = 1$, och 1 är inte större än 1.
Talet 1 är ett motexempel, så påståendet är falskt.

::: sammanfattning "Sammanfattning"
::: sampunkt "Mönster"
- $n$ är figurens nummer.
- Dela upp figuren i delar: en kvadrat och två rader ger $n^2 + 2n$.
- Kontrollera formeln med en av figurerna.
- Okänt nummer: sätt in antalet och lös ekvationen.
:::

::: sampunkt "Heltal med en variabel"
- Följer på varandra: $n$, $n + 1$, $n + 2$
- Jämnt: $2n$
- Udda: $2n + 1$
- Delbart med 3: $3n$
:::

::: sampunkt "Alltid sant"
- Ett exempel räcker inte.
- Räkna med en variabel och skriv om resultatet.
- $4n + 4 = 4(n + 1)$ är alltid delbart med 4.
- Avsluta med en slutsats i ord.
:::

::: sampunkt "Inte alltid sant"
- Ett enda **motexempel** räcker.
- ”Kvadraten är alltid större än talet” är falskt, eftersom $1^2 = 1$.
:::
:::
