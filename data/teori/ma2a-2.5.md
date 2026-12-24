---
id: ma2a-2.5
title: Substitutionsmetoden
course: Matematik nivå 2a
chapter: Räta linjer och ekvationssystem
chapterNumber: 2
section: '2.5'
---

# Substitutionsmetoden

En planka på 100 cm ska sågas i två bitar. Den långa biten ska vara 20 cm längre än den korta.
Hur långa blir bitarna? Kalla den korta biten $x$ cm och den långa $y$ cm. Då gäller

$$
\begin{cases} x + y = 100 & (1) \\ y = x + 20 & (2) \end{cases}
$$

Systemet går att lösa grafiskt, men då beror svaret på hur noga du ritar och läser av. Med
**substitutionsmetoden** räknar du i stället ut svaret, och då blir det exakt.

## Byt ut en variabel

Ordet substitution betyder utbyte. Ekvation (2) säger att $y$ är lika mycket som $x + 20$.
Därför kan vi byta ut $y$ mot $x + 20$ i ekvation (1):

::: figur
<svg viewBox="4 2 292 212" width="327" height="237" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, sans-serif" role="img" aria-label="Samma planka ritad två gånger. Överst är plankan delad i den korta biten x och den långa biten y, tillsammans 100 cm. Underst är den långa biten utbytt mot x och 20, så att plankan består av x, x och 20, tillsammans 100 cm."><text x="10" y="18" font-size="16" text-anchor="start" fill="#1f2933">Hela plankan är <tspan font-style="italic">x</tspan> + <tspan font-style="italic">y</tspan></text><rect x="10" y="28" width="112" height="34" fill="#dce9f7" stroke="#1f2933" stroke-width="1.5"/><rect x="122" y="28" width="168" height="34" fill="#dcecd9" stroke="#1f2933" stroke-width="1.5"/><path d="M 16 37 C 43.6 35 77.2 39 115 37" fill="none" stroke="rgba(110,70,30,0.16)" stroke-width="1"/><path d="M 21 45 C 43.6 43 77.2 47 111 45" fill="none" stroke="rgba(110,70,30,0.16)" stroke-width="1"/><path d="M 26 54 C 43.6 52 77.2 56 107 54" fill="none" stroke="rgba(110,70,30,0.16)" stroke-width="1"/><path d="M 128 37 C 172.4 35 222.8 39 283 37" fill="none" stroke="rgba(110,70,30,0.16)" stroke-width="1"/><path d="M 133 45 C 172.4 43 222.8 47 279 45" fill="none" stroke="rgba(110,70,30,0.16)" stroke-width="1"/><path d="M 138 54 C 172.4 52 222.8 56 275 54" fill="none" stroke="rgba(110,70,30,0.16)" stroke-width="1"/><text x="66" y="51" font-size="18" text-anchor="middle" fill="#1f5fa8"><tspan font-style="italic">x</tspan></text><text x="206" y="51" font-size="18" text-anchor="middle" fill="#2f6b3a"><tspan font-style="italic">y</tspan></text><line x1="18" y1="75" x2="282" y2="75" stroke="#4b5563" stroke-width="1.4"/><polygon points="11,75 20,71 20,79" fill="#4b5563"/><polygon points="289,75 280,71 280,79" fill="#4b5563"/><text x="150" y="94" font-size="15" text-anchor="middle" fill="#1f2933">100 cm</text><text x="10" y="132" font-size="16" text-anchor="start" fill="#1f2933"><tspan font-style="italic">y</tspan> är lika lång som <tspan font-style="italic">x</tspan> + 20</text><rect x="10" y="142" width="112" height="34" fill="#dce9f7" stroke="#1f2933" stroke-width="1.5"/><rect x="122" y="142" width="112" height="34" fill="#dce9f7" stroke="#1f2933" stroke-width="1.5"/><rect x="234" y="142" width="56" height="34" fill="#f8e0c8" stroke="#1f2933" stroke-width="1.5"/><path d="M 16 151 C 43.6 149 77.2 153 115 151" fill="none" stroke="rgba(110,70,30,0.16)" stroke-width="1"/><path d="M 21 159 C 43.6 157 77.2 161 111 159" fill="none" stroke="rgba(110,70,30,0.16)" stroke-width="1"/><path d="M 26 168 C 43.6 166 77.2 170 107 168" fill="none" stroke="rgba(110,70,30,0.16)" stroke-width="1"/><path d="M 128 151 C 155.6 149 189.2 153 227 151" fill="none" stroke="rgba(110,70,30,0.16)" stroke-width="1"/><path d="M 133 159 C 155.6 157 189.2 161 223 159" fill="none" stroke="rgba(110,70,30,0.16)" stroke-width="1"/><path d="M 138 168 C 155.6 166 189.2 170 219 168" fill="none" stroke="rgba(110,70,30,0.16)" stroke-width="1"/><path d="M 240 151 C 250.8 149 267.6 153 283 151" fill="none" stroke="rgba(110,70,30,0.16)" stroke-width="1"/><path d="M 245 159 C 250.8 157 267.6 161 279 159" fill="none" stroke="rgba(110,70,30,0.16)" stroke-width="1"/><path d="M 250 168 C 250.8 166 267.6 170 275 168" fill="none" stroke="rgba(110,70,30,0.16)" stroke-width="1"/><text x="66" y="165" font-size="18" text-anchor="middle" fill="#1f5fa8"><tspan font-style="italic">x</tspan></text><text x="178" y="165" font-size="18" text-anchor="middle" fill="#1f5fa8"><tspan font-style="italic">x</tspan></text><text x="262" y="165" font-size="17" text-anchor="middle" fill="#b8480f">20</text><line x1="18" y1="189" x2="282" y2="189" stroke="#4b5563" stroke-width="1.4"/><polygon points="11,189 20,185 20,193" fill="#4b5563"/><polygon points="289,189 280,185 280,193" fill="#4b5563"/><text x="150" y="208" font-size="15" text-anchor="middle" fill="#1f2933">100 cm</text></svg>
:::

Nu finns bara en variabel kvar, och då kan vi lösa ekvationen:

$$
x + {\color{#1f5fa8}(x + 20)} = 100
$$

$$
2x + 20 = 100
$$

$$
2x = 80
$$

$$
x = 40
$$

Detta i ekvation (2), $y = x + 20$, ger $y = 40 + 20 = 60$. Bitarna blir 40 cm och 60 cm.

::: formel "Substitutionsmetoden"
1. Lös ut en av variablerna ur en av ekvationerna, om ingen redan står ensam.
2. Byt ut variabeln mot uttrycket i den **andra** ekvationen. Skriv parentes runt uttrycket.
3. Lös ekvationen. Den innehåller nu bara en variabel.
4. Sätt in värdet i en av de tidigare ekvationerna och räkna ut den andra variabeln.
5. Kontrollera genom att sätta in båda värdena i ekvationerna.
:::

::: exempel "Exempel 1 — $y$ står redan ensamt (Grund)"
hjälpmedel: utan
**Lös ekvationssystemet.**

$$
\begin{cases} y = 2x - 5 & (1) \\ 3x + y = 10 & (2) \end{cases}
$$

::: handskrift
typ: ma2a-subst1
:::

::: textlosning
I ekvation (1) står $y$ ensamt. Vi byter ut $y$ mot $2x - 5$ i ekvation (2), $3x + y = 10$. Det ger

$$
3x + {\color{#1f5fa8}(2x - 5)} = 10
$$

$$
5x - 5 = 10
$$

Vi adderar 5 i båda led:

$$
5x - 5 \mathbin{\mathbf{+}} \mathbf{5} = 10 \mathbin{\mathbf{+}} \mathbf{5}
$$

$$
5x = 15
$$

Vi dividerar båda led med 5:

$$
\dfrac{5x}{\mathbf{5}} = \dfrac{15}{\mathbf{5}}
$$

$$
x = 3
$$

Nu vet vi $x$, men inte $y$. Detta i ekvation (1), $y = 2x - 5$, ger

$$
y = 2 \cdot 3 - 5 = 6 - 5 = 1
$$

Kontroll i ekvation (2): $3 \cdot 3 + 1 = 10$. Det stämmer.

**Svar:** $x = 3$ och $y = 1$
:::
:::

## När $y$ står ensamt i båda ekvationerna

Då är de två uttrycken lika med samma $y$, och därför är de också lika med varandra.

::: exempel "Exempel 2 — Räkna ut en skärningspunkt (Mellan)"
hjälpmedel: utan
**Figuren visar linjerna till ekvationssystemet. Lös systemet med substitutionsmetoden.**

$$
\begin{cases} y = 3x - 4 & (1) \\ y = x + 1 & (2) \end{cases}
$$

::: figur
<svg viewBox="12 -8 262 294" width="291" height="326" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, sans-serif" role="img" aria-label="Linjerna y = 3x − 4 och y = x + 1 i ett koordinatsystem. De skär varandra i en punkt som ligger mitt i en ruta, mellan x = 2 och x = 3 och mellan y = 3 och y = 4."><line x1="24" y1="24" x2="24" y2="276" stroke="rgba(31,37,48,0.16)" stroke-width="1"/><line x1="60" y1="24" x2="60" y2="276" stroke="rgba(31,37,48,0.16)" stroke-width="1"/><line x1="96" y1="24" x2="96" y2="276" stroke="rgba(31,37,48,0.16)" stroke-width="1"/><line x1="132" y1="24" x2="132" y2="276" stroke="rgba(31,37,48,0.16)" stroke-width="1"/><line x1="168" y1="24" x2="168" y2="276" stroke="rgba(31,37,48,0.16)" stroke-width="1"/><line x1="204" y1="24" x2="204" y2="276" stroke="rgba(31,37,48,0.16)" stroke-width="1"/><line x1="240" y1="24" x2="240" y2="276" stroke="rgba(31,37,48,0.16)" stroke-width="1"/><line x1="24" y1="276" x2="240" y2="276" stroke="rgba(31,37,48,0.16)" stroke-width="1"/><line x1="24" y1="240" x2="240" y2="240" stroke="rgba(31,37,48,0.16)" stroke-width="1"/><line x1="24" y1="204" x2="240" y2="204" stroke="rgba(31,37,48,0.16)" stroke-width="1"/><line x1="24" y1="168" x2="240" y2="168" stroke="rgba(31,37,48,0.16)" stroke-width="1"/><line x1="24" y1="132" x2="240" y2="132" stroke="rgba(31,37,48,0.16)" stroke-width="1"/><line x1="24" y1="96" x2="240" y2="96" stroke="rgba(31,37,48,0.16)" stroke-width="1"/><line x1="24" y1="60" x2="240" y2="60" stroke="rgba(31,37,48,0.16)" stroke-width="1"/><line x1="24" y1="24" x2="240" y2="24" stroke="rgba(31,37,48,0.16)" stroke-width="1"/><line x1="18" y1="240" x2="254" y2="240" stroke="#1f2530" stroke-width="1.6"/><polygon points="263,240 253,235.5 253,244.5" fill="#1f2530"/><line x1="60" y1="282" x2="60" y2="10" stroke="#1f2530" stroke-width="1.6"/><polygon points="60,1 55.5,11 64.5,11" fill="#1f2530"/><text x="258" y="230" font-size="16" text-anchor="middle" fill="#1f2933"><tspan font-style="italic">x</tspan></text><text x="74" y="11" font-size="16" text-anchor="middle" fill="#1f2933"><tspan font-style="italic">y</tspan></text><text x="132" y="259" font-size="16" text-anchor="middle" fill="#1f2933">2</text><text x="168" y="259" font-size="16" text-anchor="middle" fill="#1f2933">3</text><text x="204" y="259" font-size="16" text-anchor="middle" fill="#1f2933">4</text><text x="240" y="259" font-size="16" text-anchor="middle" fill="#1f2933">5</text><text x="52" y="173" font-size="16" text-anchor="end" fill="#1f2933">2</text><text x="52" y="137" font-size="16" text-anchor="end" fill="#1f2933">3</text><text x="52" y="101" font-size="16" text-anchor="end" fill="#1f2933">4</text><text x="52" y="65" font-size="16" text-anchor="end" fill="#1f2933">5</text><text x="52" y="29" font-size="16" text-anchor="end" fill="#1f2933">6</text><line x1="96" y1="276" x2="180" y2="24" stroke="#1f5fa8" stroke-width="2.4"/><line x1="24" y1="240" x2="240" y2="24" stroke="#b8480f" stroke-width="2.4"/><circle cx="150" cy="114" r="4.6" fill="#1f2530"/><text x="184.2" y="16" font-size="17" text-anchor="middle" fill="#1f5fa8"><tspan font-style="italic">y</tspan> = 3<tspan font-style="italic">x</tspan> − 4</text><text x="254" y="121.2" font-size="17" text-anchor="end" fill="#b8480f"><tspan font-style="italic">y</tspan> = <tspan font-style="italic">x</tspan> + 1</text></svg>
:::

::: handskrift
typ: ma2a-substlika
:::

::: textlosning
Båda uttrycken är lika med $y$. Vi byter ut $y$ i ekvation (2), $y = x + 1$, mot $3x - 4$:

$$
{\color{#1f5fa8}3x - 4} = x + 1
$$

Vi subtraherar $x$ i båda led:

$$
3x - 4 \mathbin{\mathbf{-}} \boldsymbol{x} = x + 1 \mathbin{\mathbf{-}} \boldsymbol{x}
$$

$$
2x - 4 = 1
$$

Vi adderar 4 i båda led:

$$
2x - 4 \mathbin{\mathbf{+}} \mathbf{4} = 1 \mathbin{\mathbf{+}} \mathbf{4}
$$

$$
2x = 5
$$

Vi dividerar båda led med 2:

$$
\dfrac{2x}{\mathbf{2}} = \dfrac{5}{\mathbf{2}}
$$

$$
x = 2{,}5
$$

Detta i ekvation (2), $y = x + 1$, ger

$$
y = 2{,}5 + 1 = 3{,}5
$$

Kontroll i ekvation (1): $3 \cdot 2{,}5 - 4 = 7{,}5 - 4 = 3{,}5$. Det stämmer. I figuren ligger punkten $(2{,}5;\ 3{,}5)$ mitt i en ruta.

**Svar:** $x = 2{,}5$ och $y = 3{,}5$
:::
:::

## Lös ut en variabel först

Ofta står ingen variabel ensam. Då löser du ut en av dem först. Välj helst en variabel som
varken har ett tal eller ett minustecken framför sig. Då slipper du bråk.

- I $4x + y = 10$ är $y$ enklast att lösa ut: $y = 10 - 4x$.
- I $x - 2y = 1$ är $x$ enklast att lösa ut: $x = 1 + 2y$.

::: exempel "Exempel 3 — Lös först ut en variabel (Mellan)"
hjälpmedel: utan
**Lös ekvationssystemet.**

$$
\begin{cases} x + y = 7 & (1) \\ 2x - y = 5 & (2) \end{cases}
$$

::: handskrift
typ: ma2a-subst2
:::

::: textlosning
Ingen variabel står ensam. I ekvation (1) är $y$ lätt att lösa ut. Vi subtraherar $x$ i båda led:

$$
x + y \mathbin{\mathbf{-}} \boldsymbol{x} = 7 \mathbin{\mathbf{-}} \boldsymbol{x}
$$

$$
y = 7 - x \qquad (3)
$$

Uttrycket kom från ekvation (1), så vi sätter in det i den andra ekvationen. Detta i ekvation (2), $2x - y = 5$, ger

$$
2x - {\color{#1f5fa8}(7 - x)} = 5
$$

Minustecknet framför parentesen gör att båda termerna byter tecken:

$$
2x - 7 + x = 5
$$

$$
3x - 7 = 5
$$

Vi adderar 7 i båda led:

$$
3x - 7 \mathbin{\mathbf{+}} \mathbf{7} = 5 \mathbin{\mathbf{+}} \mathbf{7}
$$

$$
3x = 12
$$

Vi dividerar båda led med 3:

$$
\dfrac{3x}{\mathbf{3}} = \dfrac{12}{\mathbf{3}}
$$

$$
x = 4
$$

Detta i ekvation (3), $y = 7 - x$, ger

$$
y = 7 - 4 = 3
$$

Kontroll: $4 + 3 = 7$ i ekvation (1) och $2 \cdot 4 - 3 = 5$ i ekvation (2). Båda stämmer.

**Svar:** $x = 4$ och $y = 3$
:::
:::

I nästa exempel finns ingen färdig ekvation. Där skriver vi först texten som två ekvationer.

::: exempel "Exempel 4 — Pizza och dryck (Mellan)"
hjälpmedel: utan
**En pizza kostar 80 kr mer än en dryck. Två pizzor och fem drycker kostar tillsammans 370 kr. Vad kostar en dryck och vad kostar en pizza?**

::: handskrift
typ: ma2a-subst3
:::

::: textlosning
En pizza kostar $p$ kr och en dryck $d$ kr. Pizzan kostar 80 kr mer än drycken, och hela köpet kostar 370 kr:

$$
\begin{cases} p = d + 80 & (1) \\ 2p + 5d = 370 & (2) \end{cases}
$$

I ekvation (1) står $p$ ensamt. Detta i ekvation (2), $2p + 5d = 370$, ger

$$
2{\color{#1f5fa8}(d + 80)} + 5d = 370
$$

Vi multiplicerar in 2 i parentesen och slår ihop $d$-termerna:

$$
2d + 160 + 5d = 370
$$

$$
7d + 160 = 370
$$

Vi subtraherar 160 i båda led:

$$
7d + 160 \mathbin{\mathbf{-}} \mathbf{160} = 370 \mathbin{\mathbf{-}} \mathbf{160}
$$

$$
7d = 210
$$

Vi dividerar båda led med 7:

$$
\dfrac{7d}{\mathbf{7}} = \dfrac{210}{\mathbf{7}}
$$

$$
d = 30
$$

Detta i ekvation (1), $p = d + 80$, ger

$$
p = 30 + 80 = 110
$$

Kontroll: två pizzor kostar 220 kr och fem drycker 150 kr. Tillsammans blir det 370 kr.

**Svar:** En dryck kostar 30 kr och en pizza 110 kr.
:::
:::

## När båda variablerna försvinner

Det finns ekvationssystem som saknar lösning. Vi provar att lösa ett med två parallella linjer,
$y = 2x + 3$ och $y = 2x + 1$. Uttrycken ska vara lika:

$$
2x + 3 = 2x + 1
$$

När vi subtraherar $2x$ i båda led försvinner även $x$. Kvar blir

$$
3 = 1
$$

Det är aldrig sant, vilket värde $x$ än har. Därför saknar systemet lösning.

::: formel "Om båda variablerna försvinner"
- Kvar blir något som är **falskt**, till exempel $3 = 1$: systemet saknar lösning. Linjerna är parallella.
- Kvar blir något som är **sant**, till exempel $3 = 3$: systemet har oändligt många lösningar. Ekvationerna beskriver samma linje.
:::

::: sammanfattning "Sammanfattning"
::: sampunkt "Substitutionsmetoden"
- Lös ut en variabel ur den ena ekvationen.
- Byt ut den mot uttrycket i den **andra** ekvationen.
- Lös ekvationen och sätt in värdet.
- Kontrollera i ekvationerna.
:::

::: sampunkt "Välj variabel"
- Ta den som redan står ensam.
- Annars den som varken har ett tal eller ett minustecken framför sig.
- $4x + y = 10$ ger $y = 10 - 4x$
:::

::: sampunkt "Skriv parentes"
- $y = 7 - x$ insatt i $2x - y = 5$:
- $2x - (7 - x) = 5$
- $2x - 7 + x = 5$
- Båda termerna byter tecken.
:::

::: sampunkt "Om variablerna försvinner"
- Falskt, som $3 = 1$: ingen lösning.
- Sant, som $3 = 3$: oändligt många lösningar.
:::
:::
