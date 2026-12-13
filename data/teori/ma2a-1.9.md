---
id: ma2a-1.9
title: Mönster och generella resonemang med algebra
course: Matematik nivå 2a
chapter: Algebra och andragradsekvationer
chapterNumber: 1
section: '1.9'
---

# Mönster och generella resonemang med algebra

Algebra är ett sätt att säga något om **alla** tal på en gång. Ett
exempel med siffror visar att något stämmer en gång. Ett uttryck med en
variabel visar att det stämmer varje gång. I det här avsnittet beskriver
du mönster med formler och visar att påståenden gäller generellt.

## Mönster som växer

När man beskriver ett mönster med en formel brukar man låta $n$ stå för
figurens nummer. Titta på hur figuren är byggd, inte bara på antalet. Då
blir formeln lätt att hitta och lätt att förklara.

::: exempel "Exempel 1 — Ett mönster av plattor"
hjälpmedel: utan
**Figurerna byggs av plattor. Varje figur har en kvadrat av blå plattor och en rad beige plattor ovanpå.<br>a)&nbsp;Hur många plattor har figur 10?<br>b)&nbsp;Skriv en formel för antalet plattor i figur $n$.**

::: figur
<svg viewBox="1 17 206 89" width="301" height="130" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, sans-serif" role="img" aria-label="Tre figurer av plattor: en kvadrat med n gånger n blå plattor och en rad med n beige plattor ovanpå, för n lika med 1, 2 och 3">
<rect x="15.799" y="68" width="16" height="16" fill="#dfe8f4" stroke="#1a2433" stroke-width="1.3"/>
<rect x="15.799" y="52" width="16" height="16" fill="#f3e2cc" stroke="#1a2433" stroke-width="1.3"/>
<text x="23.799" y="102" font-size="13" text-anchor="middle" fill="#1a2433">Figur 1</text>
<rect x="77.799" y="68" width="16" height="16" fill="#dfe8f4" stroke="#1a2433" stroke-width="1.3"/>
<rect x="93.799" y="68" width="16" height="16" fill="#dfe8f4" stroke="#1a2433" stroke-width="1.3"/>
<rect x="77.799" y="52" width="16" height="16" fill="#dfe8f4" stroke="#1a2433" stroke-width="1.3"/>
<rect x="93.799" y="52" width="16" height="16" fill="#dfe8f4" stroke="#1a2433" stroke-width="1.3"/>
<rect x="77.799" y="36" width="16" height="16" fill="#f3e2cc" stroke="#1a2433" stroke-width="1.3"/>
<rect x="93.799" y="36" width="16" height="16" fill="#f3e2cc" stroke="#1a2433" stroke-width="1.3"/>
<text x="93.799" y="102" font-size="13" text-anchor="middle" fill="#1a2433">Figur 2</text>
<rect x="155.799" y="68" width="16" height="16" fill="#dfe8f4" stroke="#1a2433" stroke-width="1.3"/>
<rect x="171.799" y="68" width="16" height="16" fill="#dfe8f4" stroke="#1a2433" stroke-width="1.3"/>
<rect x="187.799" y="68" width="16" height="16" fill="#dfe8f4" stroke="#1a2433" stroke-width="1.3"/>
<rect x="155.799" y="52" width="16" height="16" fill="#dfe8f4" stroke="#1a2433" stroke-width="1.3"/>
<rect x="171.799" y="52" width="16" height="16" fill="#dfe8f4" stroke="#1a2433" stroke-width="1.3"/>
<rect x="187.799" y="52" width="16" height="16" fill="#dfe8f4" stroke="#1a2433" stroke-width="1.3"/>
<rect x="155.799" y="36" width="16" height="16" fill="#dfe8f4" stroke="#1a2433" stroke-width="1.3"/>
<rect x="171.799" y="36" width="16" height="16" fill="#dfe8f4" stroke="#1a2433" stroke-width="1.3"/>
<rect x="187.799" y="36" width="16" height="16" fill="#dfe8f4" stroke="#1a2433" stroke-width="1.3"/>
<rect x="155.799" y="20" width="16" height="16" fill="#f3e2cc" stroke="#1a2433" stroke-width="1.3"/>
<rect x="171.799" y="20" width="16" height="16" fill="#f3e2cc" stroke="#1a2433" stroke-width="1.3"/>
<rect x="187.799" y="20" width="16" height="16" fill="#f3e2cc" stroke="#1a2433" stroke-width="1.3"/>
<text x="179.799" y="102" font-size="13" text-anchor="middle" fill="#1a2433">Figur 3</text>
</svg>
:::

::: handskrift
typ: ma2a-monster
:::

::: textlosning
**a)** Figur 3 har en kvadrat med $3 \cdot 3$ plattor och en rad med 3 plattor. Figur 10 har på samma sätt en kvadrat med $10 \cdot 10$ plattor och en rad med 10:

$$
10 \cdot 10 + 10 = 100 + 10 = 110
$$

**Svar:** 110 plattor

**b)** I figur $n$ har kvadraten $n \cdot n = n^2$ plattor och raden $n$ plattor:

$$
n^2 + n
$$

Kontroll med figur 2: $2^2 + 2 = 6$, som i figuren.

**Svar:** $n^2 + n$
:::
:::

## Visa att något gäller alltid

Ett heltal kan skrivas $n$, och talet efter är $n + 1$. Ett jämnt tal kan
skrivas $2n$, eftersom det är delbart med 2, och ett udda tal $2n + 1$.
Med de skrivsätten går det att visa saker om alla heltal.

::: formel "Skriva heltal med variabler"
- Tre heltal i följd: $n$, $n + 1$ och $n + 2$
- Ett jämnt tal: $2n$
- Ett udda tal: $2n + 1$
- Ett tal som är delbart med 3: $3n$
:::

::: exempel "Exempel 2 — Tre tal i följd"
hjälpmedel: utan
**Visa att summan av tre heltal som följer på varandra alltid är delbar med 3.**

::: handskrift
typ: ma2a-treital
:::

::: textlosning
Kalla det minsta talet $n$. De tre talen är då $n$, $n + 1$ och $n + 2$. Summan är

$$
n + (n + 1) + (n + 2) = 3n + 3 = 3(n + 1)
$$

Summan är 3 gånger heltalet $n + 1$, och är därför alltid delbar med 3. Till exempel är $7 + 8 + 9 = 24 = 3 \cdot 8$.
:::
:::

::: exempel "Exempel 3 — Skillnaden mellan två kvadrater"
hjälpmedel: utan
**a)&nbsp;Visa att $(n + 1)^2 - n^2$ alltid är ett udda tal när $n$ är ett heltal.<br>b)&nbsp;Använd resultatet för att beräkna $51^2 - 50^2$ utan räknare.**

::: handskrift
typ: ma2a-uddatal
:::

::: textlosning
**a)** Vi utvecklar kvadraten med första kvadreringsregeln:

$$
(n + 1)^2 - n^2 = n^2 + 2n + 1 - n^2 = 2n + 1
$$

$2n$ är alltid jämnt, och ett jämnt tal plus 1 är udda. Skillnaden är alltså alltid udda.

**b)** Här är $n = 50$:

$$
51^2 - 50^2 = 2 \cdot 50 + 1 = 101
$$

**Svar:** 101
:::
:::

::: sammanfattning "Sammanfattning"
::: sampunkt "Mönster"
- Låt $n$ vara figurens nummer.
- Se hur figuren är byggd: $n^2 + n$.
- Kontrollera med en av figurerna.
:::

::: sampunkt "Heltal med variabler"
- I följd: $n$, $n + 1$, $n + 2$
- Jämnt $2n$, udda $2n + 1$
:::

::: sampunkt "Visa att"
- Ett exempel visar inte att något gäller alltid.
- Räkna med variabler och förenkla.
:::

::: sampunkt "Delbarhet"
- $3(n + 1)$ är alltid delbart med 3.
- $2n + 1$ är alltid udda.
:::
:::
