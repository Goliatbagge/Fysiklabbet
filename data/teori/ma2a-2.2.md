---
id: ma2a-2.2
title: Räta linjens ekvation
course: Matematik nivå 2a
chapter: Räta linjer och ekvationssystem
chapterNumber: 2
section: '2.2'
---

# Räta linjens ekvation

Från nivå 1a vet du att $y = kx + m$ är ekvationen för en rät linje. Här repeterar vi vad
$k$ och $m$ betyder. Sedan lär du dig att räkna ut var linjen skär *x*-axeln, att skriva om en
ekvation så att $k$ syns och att känna igen parallella linjer.

## Talen *k* och *m*

::: formel "Räta linjens ekvation"
$$
y = kx + m
$$

- $k$ är linjens **lutning**, alltså ändringen i $y$ när $x$ ökar med 1. Talet kallas också **riktningskoefficient**.
- $m$ är det tal på *y*-axeln där linjen skär axeln.
:::

Lutningen visar åt vilket håll linjen går:

- Är $k$ positivt går linjen uppåt åt höger.
- Är $k$ negativt går linjen nedåt åt höger.
- Är $k = 0$ är linjen vågrät. Linjen $y = 0 \cdot x + 3$ skrivs $y = 3$.

Dra i reglagen. Prova vad som händer när $k$ är negativt och när $k = 0$.

::: graf
titel: y = kx + m
uttryck: k*x + m
ekvation: y = {k}x + {m}
lutningstriangel: ja
k: -1, -5, 5, 0.5
m: 2, -6, 6, 1
x: -6, 6
y: -6, 6
:::

## Läs av ekvationen i en graf

Först läser man av $m$ på *y*-axeln. Sedan går man från en punkt till en annan med ett
trappsteg. Välj punkter där linjen går genom ett hörn i rutnätet.

::: formel "Lutningen med ett trappsteg"
$$
k = \dfrac{\text{steg uppåt}}{\text{steg åt höger}} = \dfrac{\Delta y}{\Delta x}
$$

Går linjen nedåt är ändringen i $y$ negativ.
:::

::: exempel "Exempel 1 — Två linjer i en graf (Grund)"
hjälpmedel: utan
**Figuren visar två räta linjer. Bestäm ekvationen för<br>a)&nbsp;linje A&emsp;&emsp;b)&nbsp;linje B**

::: figur
<svg viewBox="-35 -148 203 232" width="257" height="294" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="Två räta linjer. Linje A går nedåt åt höger, skär y-axeln i 3 och går genom hörnet 2, 2 i rutnätet. Linje B går uppåt åt höger, skär y-axeln i minus 3 och går genom hörnet 1, minus 1."><line x1="-24" y1="72" x2="-24" y2="-120" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="0" y1="72" x2="0" y2="-120" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="24" y1="72" x2="24" y2="-120" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="48" y1="72" x2="48" y2="-120" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="72" y1="72" x2="72" y2="-120" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="96" y1="72" x2="96" y2="-120" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="120" y1="72" x2="120" y2="-120" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="144" y1="72" x2="144" y2="-120" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="-24" y1="72" x2="144" y2="72" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="-24" y1="48" x2="144" y2="48" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="-24" y1="24" x2="144" y2="24" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="-24" y1="0" x2="144" y2="0" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="-24" y1="-24" x2="144" y2="-24" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="-24" y1="-48" x2="144" y2="-48" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="-24" y1="-72" x2="144" y2="-72" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="-24" y1="-96" x2="144" y2="-96" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="-24" y1="-120" x2="144" y2="-120" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="-32" y1="0" x2="156" y2="0" stroke="#1f2530" stroke-width="1.6"/><polygon points="164,0 154,-4.5 154,4.5" fill="#1f2530"/><line x1="0" y1="80" x2="0" y2="-132" stroke="#1f2530" stroke-width="1.6"/><polygon points="0,-140 -4.5,-130 4.5,-130" fill="#1f2530"/><text x="164" y="-9" font-size="15" text-anchor="end" fill="#1f2530"><tspan font-style="italic">x</tspan></text><text x="9" y="-133" font-size="15" text-anchor="start" fill="#1f2530"><tspan font-style="italic">y</tspan></text><text x="48" y="18" font-size="14" text-anchor="middle" fill="#1f2530">2</text><text x="72" y="18" font-size="14" text-anchor="middle" fill="#1f2530">3</text><text x="96" y="18" font-size="14" text-anchor="middle" fill="#1f2530">4</text><text x="120" y="18" font-size="14" text-anchor="middle" fill="#1f2530">5</text><text x="144" y="18" font-size="14" text-anchor="middle" fill="#1f2530">6</text><text x="-7" y="76.5" font-size="14" text-anchor="end" fill="#1f2530">−3</text><text x="-7" y="52.5" font-size="14" text-anchor="end" fill="#1f2530">−2</text><text x="-7" y="28.5" font-size="14" text-anchor="end" fill="#1f2530">−1</text><text x="-7" y="-19.5" font-size="14" text-anchor="end" fill="#1f2530">1</text><text x="-7" y="-43.5" font-size="14" text-anchor="end" fill="#1f2530">2</text><text x="-7" y="-91.5" font-size="14" text-anchor="end" fill="#1f2530">4</text><text x="-7" y="-115.5" font-size="14" text-anchor="end" fill="#1f2530">5</text><text x="6" y="-77" font-size="14" text-anchor="start" fill="#1f2530">3</text><text x="20" y="18" font-size="14" text-anchor="middle" fill="#1f2530">1</text><line x1="-24" y1="-84" x2="144" y2="0" stroke="#2563c9" stroke-width="2.4"/><text x="110.4" y="-27.6" font-size="14" text-anchor="start" fill="#2563c9" font-weight="600">A</text><line x1="0" y1="72" x2="96" y2="-120" stroke="#b8480f" stroke-width="2.4"/><text x="73.2" y="-103.2" font-size="14" text-anchor="start" fill="#b8480f" font-weight="600">B</text></svg>
:::

::: handskrift
typ: ma2a-linjegraf
:::

::: textlosning
**a)** Linje A skär *y*-axeln i 3, så $m = 3$. Från $(0, 3)$ går vi 2 steg åt höger och 1 steg nedåt till hörnet $(2, 2)$. Ändringen i $y$ är $-1$:

$$
k = \dfrac{-1}{2} = -0{,}5
$$

**Svar:** $y = -0{,}5x + 3$

**b)** Linje B skär *y*-axeln i $-3$, så $m = -3$. Från $(0, -3)$ går vi 1 steg åt höger och 2 steg uppåt till hörnet $(1, -1)$:

$$
k = \dfrac{2}{1} = 2
$$

**Svar:** $y = 2x - 3$
:::
:::

## Ligger punkten på linjen?

En punkt ligger på linjen om punktens $x$ och $y$ stämmer i linjens ekvation. Sätt in
punktens $x$ och se om du får punktens $y$.

::: exempel "Exempel 2 — Punkter på en linje (Grund)"
hjälpmedel: utan
**En linje har ekvationen $y = 3x - 2$.<br>a)&nbsp;Ligger punkten $(2, 4)$ på linjen?<br>b)&nbsp;Ligger punkten $(-1, -4)$ på linjen?<br>c)&nbsp;Punkten $(a, 10)$ ligger på linjen. Bestäm $a$.**

::: handskrift
typ: ma2a-punktlinje
:::

::: textlosning
**a)** Vi sätter in $x = 2$ i ekvationen $y = 3x - 2$:

$$
y = 3 \cdot 2 - 2 = 6 - 2 = 4
$$

Punkten har också $y = 4$.

**Svar:** Ja

**b)** Vi sätter in $x = -1$ i ekvationen $y = 3x - 2$:

$$
y = 3 \cdot (-1) - 2 = -3 - 2 = -5
$$

Punkten har $y = -4$, och det är inte samma tal.

**Svar:** Nej

**c)** I punkten är $x = a$ och $y = 10$. Vi sätter in det i ekvationen $y = 3x - 2$:

$$
10 = 3a - 2
$$

Vi adderar 2 i båda led:

$$
10 \mathbin{\mathbf{+}} \mathbf{2} = 3a - 2 \mathbin{\mathbf{+}} \mathbf{2}
$$

$$
12 = 3a
$$

Vi dividerar båda led med 3:

$$
\dfrac{12}{\mathbf{3}} = \dfrac{3a}{\mathbf{3}}
$$

$$
4 = a
$$

**Svar:** $a = 4$
:::
:::

## Där linjen skär axlarna

Figuren visar linjen $y = 0{,}5x - 2$. Den skär båda axlarna:

::: figur
<svg viewBox="-37 -80 217 170" width="275" height="215" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="Linjen y = 0,5x minus 2. Den skär y-axeln i punkten 0, minus 2 och x-axeln i punkten 4, 0."><line x1="-26" y1="78" x2="-26" y2="-52" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="0" y1="78" x2="0" y2="-52" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="26" y1="78" x2="26" y2="-52" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="52" y1="78" x2="52" y2="-52" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="78" y1="78" x2="78" y2="-52" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="104" y1="78" x2="104" y2="-52" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="130" y1="78" x2="130" y2="-52" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="156" y1="78" x2="156" y2="-52" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="-26" y1="78" x2="156" y2="78" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="-26" y1="52" x2="156" y2="52" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="-26" y1="26" x2="156" y2="26" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="-26" y1="0" x2="156" y2="0" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="-26" y1="-26" x2="156" y2="-26" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="-26" y1="-52" x2="156" y2="-52" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="-34" y1="0" x2="168" y2="0" stroke="#1f2530" stroke-width="1.6"/><polygon points="176,0 166,-4.5 166,4.5" fill="#1f2530"/><line x1="0" y1="86" x2="0" y2="-64" stroke="#1f2530" stroke-width="1.6"/><polygon points="0,-72 -4.5,-62 4.5,-62" fill="#1f2530"/><text x="176" y="-9" font-size="15" text-anchor="end" fill="#1f2530"><tspan font-style="italic">x</tspan></text><text x="9" y="-65" font-size="15" text-anchor="start" fill="#1f2530"><tspan font-style="italic">y</tspan></text><text x="26" y="18" font-size="14" text-anchor="middle" fill="#1f2530">1</text><text x="52" y="18" font-size="14" text-anchor="middle" fill="#1f2530">2</text><text x="130" y="18" font-size="14" text-anchor="middle" fill="#1f2530">5</text><text x="156" y="18" font-size="14" text-anchor="middle" fill="#1f2530">6</text><text x="-7" y="82.5" font-size="14" text-anchor="end" fill="#1f2530">−3</text><text x="-7" y="30.5" font-size="14" text-anchor="end" fill="#1f2530">−1</text><text x="-7" y="-21.5" font-size="14" text-anchor="end" fill="#1f2530">1</text><text x="-7" y="-47.5" font-size="14" text-anchor="end" fill="#1f2530">2</text><line x1="-26" y1="65" x2="156" y2="-26" stroke="#2563c9" stroke-width="2.4"/><circle cx="0" cy="52" r="4" fill="#1f2530"/><text x="8" y="70" font-size="14" text-anchor="start" fill="#1f2530">(0, −2)</text><circle cx="104" cy="0" r="4" fill="#1f2530"/><text x="100" y="-12" font-size="14" text-anchor="end" fill="#1f2530">(4, 0)</text></svg>
:::

På *y*-axeln är alltid $x = 0$. På *x*-axeln är alltid $y = 0$. Därför kan man räkna ut
skärningspunkterna utan att rita.

::: formel "Skärning med axlarna"
- Linjen skär *y*-axeln där $x = 0$. Det är punkten $(0, m)$.
- Linjen skär *x*-axeln där $y = 0$. Sätt in $y = 0$ i ekvationen och lös ut $x$.
:::

::: exempel "Exempel 3 — Skärning med axlarna (Mellan)"
hjälpmedel: utan
**En linje har ekvationen $y = 4x + 8$. I vilken punkt skär linjen<br>a)&nbsp;*y*-axeln&emsp;&emsp;b)&nbsp;*x*-axeln?**

::: handskrift
typ: ma2a-skaraxlar
:::

::: textlosning
**a)** På *y*-axeln är $x = 0$. Vi sätter in det i ekvationen $y = 4x + 8$:

$$
y = 4 \cdot 0 + 8 = 8
$$

**Svar:** I punkten $(0, 8)$

**b)** På *x*-axeln är $y = 0$. Vi sätter in det i ekvationen $y = 4x + 8$:

$$
0 = 4x + 8
$$

Vi subtraherar 8 i båda led:

$$
0 \mathbin{\mathbf{-}} \mathbf{8} = 4x + 8 \mathbin{\mathbf{-}} \mathbf{8}
$$

$$
-8 = 4x
$$

Vi dividerar båda led med 4:

$$
\dfrac{-8}{\mathbf{4}} = \dfrac{4x}{\mathbf{4}}
$$

$$
-2 = x
$$

**Svar:** I punkten $(-2, 0)$
:::
:::

## Skriv om en ekvation till *y* = *kx* + *m*

Ekvationen $6x + 2y = 10$ hör också till en rät linje, men $k$ och $m$ syns inte direkt. Lös
ut $y$, så att $y$ står ensamt på ena sidan. Då kan du läsa av $k$ och $m$.

::: exempel "Exempel 4 — Lös ut $y$ (Mellan)"
hjälpmedel: utan
**En linje har ekvationen $6x + 2y = 10$. Bestäm linjens lutning.**

::: handskrift
typ: ma2a-kform
:::

::: textlosning
Vi löser ut $y$. Vi subtraherar $6x$ i båda led:

$$
6x + 2y \mathbin{\mathbf{-}} \mathbf{6}\boldsymbol{x} = 10 \mathbin{\mathbf{-}} \mathbf{6}\boldsymbol{x}
$$

$$
2y = 10 - 6x
$$

Vi dividerar båda led med 2. Varje term i högerledet divideras:

$$
\dfrac{2y}{\mathbf{2}} = \dfrac{10}{\mathbf{2}} - \dfrac{6x}{\mathbf{2}}
$$

$$
y = 5 - 3x
$$

Ekvationen kan också skrivas $y = -3x + 5$. Talet framför $x$ är $k = -3$.

**Svar:** Lutningen är $-3$.
:::
:::

## Parallella linjer

Figuren nedan visar linjerna $y = 0{,}5x + 2$ och $y = 0{,}5x - 1$. De har samma lutning och skär aldrig varandra.

::: figur
<svg viewBox="-65 -132 219 196" width="277" height="248" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="Två parallella linjer, y = 0,5x plus 2 och y = 0,5x minus 1. Den blå skär y-axeln i 2 och den orange i minus 1. Avståndet mellan linjerna är lika stort överallt."><line x1="-52" y1="52" x2="-52" y2="-104" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="-26" y1="52" x2="-26" y2="-104" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="0" y1="52" x2="0" y2="-104" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="26" y1="52" x2="26" y2="-104" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="52" y1="52" x2="52" y2="-104" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="78" y1="52" x2="78" y2="-104" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="104" y1="52" x2="104" y2="-104" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="130" y1="52" x2="130" y2="-104" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="-52" y1="52" x2="130" y2="52" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="-52" y1="26" x2="130" y2="26" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="-52" y1="0" x2="130" y2="0" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="-52" y1="-26" x2="130" y2="-26" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="-52" y1="-52" x2="130" y2="-52" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="-52" y1="-78" x2="130" y2="-78" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="-52" y1="-104" x2="130" y2="-104" stroke="rgba(31,37,48,0.17)" stroke-width="1"/><line x1="-60" y1="0" x2="142" y2="0" stroke="#1f2530" stroke-width="1.6"/><polygon points="150,0 140,-4.5 140,4.5" fill="#1f2530"/><line x1="0" y1="60" x2="0" y2="-116" stroke="#1f2530" stroke-width="1.6"/><polygon points="0,-124 -4.5,-114 4.5,-114" fill="#1f2530"/><text x="150" y="-9" font-size="15" text-anchor="end" fill="#1f2530"><tspan font-style="italic">x</tspan></text><text x="9" y="-117" font-size="15" text-anchor="start" fill="#1f2530"><tspan font-style="italic">y</tspan></text><text x="-52" y="18" font-size="14" text-anchor="middle" fill="#1f2530">−2</text><text x="-26" y="18" font-size="14" text-anchor="middle" fill="#1f2530">−1</text><text x="78" y="18" font-size="14" text-anchor="middle" fill="#1f2530">3</text><text x="104" y="18" font-size="14" text-anchor="middle" fill="#1f2530">4</text><text x="130" y="18" font-size="14" text-anchor="middle" fill="#1f2530">5</text><text x="-7" y="56.5" font-size="14" text-anchor="end" fill="#1f2530">−2</text><text x="-7" y="-21.5" font-size="14" text-anchor="end" fill="#1f2530">1</text><text x="-7" y="-73.5" font-size="14" text-anchor="end" fill="#1f2530">3</text><text x="-7" y="-99.5" font-size="14" text-anchor="end" fill="#1f2530">4</text><line x1="-52" y1="-26" x2="104" y2="-104" stroke="#2563c9" stroke-width="2.4"/><line x1="-52" y1="52" x2="130" y2="-39" stroke="#b8480f" stroke-width="2.4"/></svg>
:::

::: formel "Parallella linjer"
Två linjer är **parallella** när de har samma $k$. Har de olika $m$ skär de aldrig varandra.
:::

När du vet lutningen och en punkt på linjen kan du räkna ut $m$. Sätt in punktens $x$ och $y$ i
ekvationen. På samma sätt räknar du ut $k$ när du vet $m$ och en punkt.

::: exempel "Exempel 5 — En parallell linje genom en punkt (Mellan)"
hjälpmedel: utan
**En linje är parallell med linjen $y = 2x + 5$ och går genom punkten $(3, 4)$. Bestäm linjens ekvation.**

::: handskrift
typ: ma2a-parallell
:::

::: textlosning
Parallella linjer har samma $k$, så $k = 2$. Linjens ekvation är

$$
y = 2x + m
$$

Punkten $(3, 4)$ ligger på linjen. Vi sätter in $x = 3$ och $y = 4$ i $y = 2x + m$:

$$
4 = 2 \cdot 3 + m
$$

$$
4 = 6 + m
$$

Vi subtraherar 6 i båda led:

$$
4 \mathbin{\mathbf{-}} \mathbf{6} = 6 + m \mathbin{\mathbf{-}} \mathbf{6}
$$

$$
-2 = m
$$

Kontroll: när $x = 3$ är $y = 2 \cdot 3 - 2 = 4$. Det stämmer med punkten.

**Svar:** $y = 2x - 2$
:::
:::

::: sammanfattning "Sammanfattning"
::: sampunkt "Räta linjens ekvation"
- $y = kx + m$
- $k$ är lutningen: $k = \dfrac{\Delta y}{\Delta x}$, steg uppåt delat med steg åt höger.
- $m$ är talet där linjen skär *y*-axeln.
- Positivt $k$: uppåt. Negativt $k$: nedåt. $k = 0$: vågrät.
:::

::: sampunkt "Punkter på linjen"
- Sätt in punktens $x$. Får du punktens $y$ ligger den på linjen.
- På *y*-axeln är $x = 0$.
- På *x*-axeln är $y = 0$. $y = 4x + 8$ ger $0 = 4x + 8$ och $x = -2$.
:::

::: sampunkt "Skriv om till $y = kx + m$"
- Lös ut $y$.
- $6x + 2y = 10$ ger $2y = 10 - 6x$.
- Dividera varje term: $y = 5 - 3x$, så $k = -3$.
:::

::: sampunkt "Parallella linjer"
- Samma $k$ och olika $m$.
- Bestäm $m$ med en punkt på linjen.
- $k = 2$ och punkten $(3, 4)$: $4 = 2 \cdot 3 + m$ ger $m = -2$.
:::
:::
