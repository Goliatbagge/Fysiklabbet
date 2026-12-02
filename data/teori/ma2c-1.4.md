---
id: ma2c-1.4
title: Problemlösning med ekvationssystem
course: Matematik nivå 2c
chapter: Linjära ekvationssystem
chapterNumber: 1
section: '1.4'
---

# Problemlösning med ekvationssystem

Problem där vi har mer än en okänd variabel kan ofta lösas med
ekvationssystem.

::: tips "Problemlösning med ekvationssystem"
1. Definiera införda variabler.
2. Sätt upp ett ekvationssystem och lös det.
3. Tolka och svara.
:::

::: exempel "Exempel 1 — Kor och höns (Mellan)"
hjälpmedel: utan
**En bonde har kor och höns. Totalt har djuren 100 huvuden och 352 ben.
Hur många kor respektive höns har bonden?**

::: handskrift
typ: korochhons
:::

::: textlosning
Vi börjar med att definiera våra variabler:

- $k$ = antalet kor
- $h$ = antalet höns

Om vi antar att varje djur har 1 huvud, varje ko 4 ben och varje höna
2 ben ger det

$$
\begin{cases}
k + h = 100 & (1) \\
4k + 2h = 352 & (2)
\end{cases}
$$

Vi löser ut till exempel $h$ från ekvation (1) och använder oss av
substitutionsmetoden:

$$
h = 100 - k \qquad (3)
$$

Insättning av $h = 100 - k$ i ekvation (2) ger

$$
4k + 2(100 - k) = 352
$$

$$
4k + 200 - 2k = 352
$$

$$
2k + 200 = 352
$$

Vi subtraherar 200 från båda led och dividerar sedan med 2:

$$
2k = 152
$$

$$
k = 76
$$

$k = 76$ i ekvation (3) ger

$$
h = 100 - 76 = 24
$$

så ekvationssystemet har lösningen

$$
\begin{cases}
k = 76 \\
h = 24
\end{cases}
$$

**Svar:** Bonden har 76 kor och 24 höns.
:::
:::

::: exempel "Exempel 2 — Summa och differens (Grund)"
hjälpmedel: utan
**Två tal har summan 19 och differensen 5. Vilka är talen?**

::: handskrift
typ: summadifferens
:::

::: textlosning
Vi kallar det största talet $x$ och det minsta talet $y$. Då gäller

$$
\begin{cases}
x + y = 19 & (1) \\
x - y = 5 & (2)
\end{cases}
$$

Vi använder additionsmetoden.

$$
\begin{array}{rcl}
x + y & = & 19 \\
+\quad x - y & = & 5 \\
\hline
2x & = & 24
\end{array}
$$

Division med 2 i båda led ger

$$
x = 12
$$

Insättning av $x = 12$ i till exempel (1) ger

$$
12 + y = 19
$$

$$
y = 19 - 12 = 7
$$

Så ekvationssystemet har lösningen

$$
\begin{cases}
x = 12 \\
y = 7
\end{cases}
$$

**Svar:** Talen är 12 och 7.
:::
:::

::: sammanfattning "Sammanfattning"

::: sampunkt "Metoden"
1. **Definiera** variablerna i klartext.
2. Ställ upp **ett ekvationssystem** och lös det.
3. **Tolka och svara** på frågan som ställdes.
:::

::: sampunkt "Två okända kräver två ekvationer"
- Har problemet två okända storheter behövs **två oberoende** uppgifter i
  texten.
- Varje sådan uppgift blir en ekvation.
:::

::: sampunkt "Typexempel: kor och höns"
- $k + h = 100$ för **huvudena**, ett per djur.
- $4k + 2h = 352$ för **benen**, fyra respektive två per djur.
- Varje ekvation beskriver alltså en egen sorts räkning.
:::

::: sampunkt "Typexempel: summa och differens"
- $x + y = 19$ och $x - y = 5$.
- Här passar **additionsmetoden** perfekt, eftersom $y$ tar ut sig direkt.
:::

::: sampunkt "Sista steget glöms lätt"
- Svara i klartext med rätt enhet: "Bonden har 76 kor och 24 höns".
- Kontrollera rimligheten: antal djur kan inte vara negativt eller ett
  decimaltal.
:::
:::
