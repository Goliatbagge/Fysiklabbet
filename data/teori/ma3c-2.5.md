---
id: ma3c-2.5
title: Deriverbarhet och absolutbelopp
course: Matematik fortsättning nivå 1c
chapter: Derivatan
chapterNumber: 2
section: '2.5'
---

# Deriverbarhet och absolutbelopp

Om det går att beräkna derivatan i en punkt, så är funktionen **deriverbar**
i den punkten. För att förstå deriverbarhet behöver vi först gå igenom
begreppen kontinuerlig/diskontinuerlig funktion och absolutbelopp.

## Kontinuerlig och diskontinuerlig funktion

::: tips "Kontinuerlig och diskontinuerlig funktion"
En funktion vars graf
1. hänger ihop är **kontinuerlig**. Grafen till en kontinuerlig funktion kan
   vi rita "utan att lyfta pennan".
2. inte hänger ihop, på grund av ett "hopp" eller "språng", är
   **diskontinuerlig** i punkten.
:::

En diskontinuitet kan se ut på olika sätt. Vid ett **hopp** ändras
funktionsvärdet plötsligt till ett annat värde i punkten — grafen ritas då
ofta med en öppen ring (punkten ingår inte) och en fylld prick (punkten
ingår) på olika höjd. Vid ett **språng** går grafen i stället mot
oändligheten på ömse sidor om punkten, till exempel vid en lodrät asymptot, där
grafen delas i två grenar som går mot $+\infty$ respektive $-\infty$.

## Absolutbelopp

Ett tals avstånd till 0 på tallinjen kallas **absolutbelopp**. Absolut-
beloppet av ett tal $a$ skrivs $|a|$ och utläses "absolutbeloppet av $a$".

Till exempel gäller

$$
|2| = 2 \qquad \text{(avståndet från 2 till 0 på tallinjen är 2)}
$$

$$
|-3| = 3 \qquad \text{(avståndet från −3 till 0 på tallinjen är 3)}
$$

Vi kan också se det som att absolutbelopp "tar bort" minustecknet från
negativa tal.

Vi gör en värdetabell för funktionen $f(x) = |x|$ och undersöker grafens
utseende.

$$
\begin{array}{c|ccccccc}
x & -3 & -2 & -1 & 0 & 1 & 2 & 3 \\ \hline
f(x) = |x| & 3 & 2 & 1 & 0 & 1 & 2 & 3
\end{array}
$$

::: figur
<svg viewBox="-4 -20 221 148" width="300" height="201" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="Grafen till f av x lika med absolutbeloppet av x. Grafen är formad som ett V med spetsen i origo, vilket bildar ett hörn."><line x1="14" y1="0" x2="14" y2="118" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="42" y1="0" x2="42" y2="118" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="70" y1="0" x2="70" y2="118" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="126" y1="0" x2="126" y2="118" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="154" y1="0" x2="154" y2="118" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="182" y1="0" x2="182" y2="118" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0" y1="75.6" x2="199" y2="75.6" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0" y1="47.6" x2="199" y2="47.6" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0" y1="19.6" x2="199" y2="19.6" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0" y1="103.6" x2="205" y2="103.6" stroke="#1f2530" stroke-width="1.6"/><polygon points="213,103.6 203,99.1 203,108.1" fill="#1f2530"/><line x1="98" y1="118" x2="98" y2="-8" stroke="#1f2530" stroke-width="1.6"/><polygon points="98,-16 93.5,-6 102.5,-6" fill="#1f2530"/><text x="14" y="119.6" font-size="12" text-anchor="middle" fill="#1f2530">−3</text><text x="42" y="119.6" font-size="12" text-anchor="middle" fill="#1f2530">−2</text><text x="70" y="119.6" font-size="12" text-anchor="middle" fill="#1f2530">−1</text><text x="126" y="119.6" font-size="12" text-anchor="middle" fill="#1f2530">1</text><text x="154" y="119.6" font-size="12" text-anchor="middle" fill="#1f2530">2</text><text x="182" y="119.6" font-size="12" text-anchor="middle" fill="#1f2530">3</text><text x="92" y="79.6" font-size="12" text-anchor="end" fill="#1f2530">1</text><text x="92" y="51.6" font-size="12" text-anchor="end" fill="#1f2530">2</text><text x="92" y="23.6" font-size="12" text-anchor="end" fill="#1f2530">3</text><text x="211" y="121.6" font-size="14" text-anchor="end" fill="#1f2530"><tspan font-style="italic">x</tspan></text><text x="107" y="-6" font-size="14" text-anchor="start" fill="#1f2530"><tspan font-style="italic">y</tspan></text><path d="M14,19.6 L98,103.6 L182,19.6" fill="none" stroke="#2563c9" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="miter"/><text x="140" y="35" font-size="14" text-anchor="start" fill="#2563c9"><tspan font-style="italic">f</tspan>(<tspan font-style="italic">x</tspan>) = |<tspan font-style="italic">x</tspan>|</text></svg>

Grafen får ett "hörn".
:::

## Deriverbarhet

::: tips "Deriverbarhet"
En funktion är **inte** deriverbar i en viss punkt om funktionen
1. inte är definierad i punkten (till exempel då grafen har ett "språng"),
2. är diskontinuerlig i punkten (till exempel då grafen har ett "hopp"), eller
3. har en hörnpunkt i punkten (då grafen har ett "hörn").
:::

::: härledning "Kuriosa — Deriverbarhet"
Hur kan det komma sig att en funktion med en hörnpunkt inte är deriverbar i
hörnpunkten, trots att den både är definierad och kontinuerlig i punkten?
Vi tittar på grafen till $f(x) = |x|$ igen.

::: figur
<svg viewBox="-10 -20 227 148" width="308" height="201" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="Grafen till f av x lika med absolutbeloppet av x med två streckade trappsteg som visar lutningen minus 1 till vänster om origo och lutningen 1 till höger om origo."><line x1="14" y1="0" x2="14" y2="118" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="42" y1="0" x2="42" y2="118" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="70" y1="0" x2="70" y2="118" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="126" y1="0" x2="126" y2="118" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="154" y1="0" x2="154" y2="118" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="182" y1="0" x2="182" y2="118" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0" y1="75.6" x2="199" y2="75.6" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0" y1="47.6" x2="199" y2="47.6" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0" y1="19.6" x2="199" y2="19.6" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0" y1="103.6" x2="205" y2="103.6" stroke="#1f2530" stroke-width="1.6"/><polygon points="213,103.6 203,99.1 203,108.1" fill="#1f2530"/><line x1="98" y1="118" x2="98" y2="-8" stroke="#1f2530" stroke-width="1.6"/><polygon points="98,-16 93.5,-6 102.5,-6" fill="#1f2530"/><text x="14" y="119.6" font-size="12" text-anchor="middle" fill="#1f2530">−3</text><text x="42" y="119.6" font-size="12" text-anchor="middle" fill="#1f2530">−2</text><text x="70" y="119.6" font-size="12" text-anchor="middle" fill="#1f2530">−1</text><text x="126" y="119.6" font-size="12" text-anchor="middle" fill="#1f2530">1</text><text x="154" y="119.6" font-size="12" text-anchor="middle" fill="#1f2530">2</text><text x="182" y="119.6" font-size="12" text-anchor="middle" fill="#1f2530">3</text><text x="92" y="79.6" font-size="12" text-anchor="end" fill="#1f2530">1</text><text x="92" y="51.6" font-size="12" text-anchor="end" fill="#1f2530">2</text><text x="92" y="23.6" font-size="12" text-anchor="end" fill="#1f2530">3</text><text x="211" y="121.6" font-size="14" text-anchor="end" fill="#1f2530"><tspan font-style="italic">x</tspan></text><text x="107" y="-6" font-size="14" text-anchor="start" fill="#1f2530"><tspan font-style="italic">y</tspan></text><path d="M14,19.6 L98,103.6 L182,19.6" fill="none" stroke="#2563c9" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="miter"/><text x="140" y="35" font-size="14" text-anchor="start" fill="#2563c9"><tspan font-style="italic">f</tspan>(<tspan font-style="italic">x</tspan>) = |<tspan font-style="italic">x</tspan>|</text><line x1="126" y1="75.6" x2="154" y2="75.6" stroke="rgba(31,37,48,0.55)" stroke-width="1.3" stroke-dasharray="4 3"/><line x1="154" y1="75.6" x2="154" y2="47.6" stroke="rgba(31,37,48,0.55)" stroke-width="1.3" stroke-dasharray="4 3"/><text x="160" y="64" font-size="13" text-anchor="start" fill="#1f2530"><tspan font-style="italic">k</tspan> = 1</text><line x1="42" y1="47.6" x2="70" y2="47.6" stroke="rgba(31,37,48,0.55)" stroke-width="1.3" stroke-dasharray="4 3"/><line x1="70" y1="47.6" x2="70" y2="75.6" stroke="rgba(31,37,48,0.55)" stroke-width="1.3" stroke-dasharray="4 3"/><text x="36" y="64" font-size="13" text-anchor="end" fill="#1f2530"><tspan font-style="italic">k</tspan> = −1</text></svg>
:::

Vi ser att om vi undersöker gränsvärdet när vi närmar oss $x = 0$ från
vänster, så gäller $f'(0) = -1$ (lutningen där är $-1$). Om vi i stället
undersöker gränsvärdet när vi närmar oss $x = 0$ från höger, så gäller
$f'(0) = 1$ (lutningen där är $1$). Eftersom gränsvärdet blir olika,
beroende på från vilket håll vi närmar oss $x = 0$, saknar derivatan ett
entydigt värde, och $f(x) = |x|$ är alltså inte deriverbar i $x = 0$.
:::

::: exempel "Exempel 1 — Beräkna absolutbelopp (Grund)"
hjälpmedel: utan
**Beräkna $|x^3 + 5|$ för $x = -2$.**

::: handskrift
typ: absolutbelopp
:::

::: textlosning
Vi sätter $x = -2$ i uttrycket $|x^3 + 5|$ och beräknar.

$$
|(-2)^3 + 5| = |-8 + 5| = |-3| = 3
$$

**Svar:** 3
:::
:::

::: exempel "Exempel 2 — Lös en ekvation med absolutbelopp (Grund)"
hjälpmedel: utan
**Lös ekvationen $|x - 7| = 10$.**

::: handskrift
typ: absolutekvation
:::

::: textlosning
Om $|x - 7| = 10$ gäller antingen $x - 7 = 10$ eller $x - 7 = -10$, som vi
kan lösa separat.

$$
x - 7 = 10 \qquad \text{eller} \qquad x - 7 = -10
$$

vilket ger $x_1 = 17$ respektive $x_2 = -3$.

Alternativt kan vi ställa upp ekvationen $x - 7 = \pm 10$ och få båda
lösningarna direkt.

$$
x - 7 = \pm 10 \quad \Rightarrow \quad x_1 = 7 + 10 = 17, \quad x_2 = 7 - 10 = -3
$$

**Svar:** $x_1 = 17$ och $x_2 = -3$
:::
:::

::: exempel "Exempel 3 — Avläs deriverbarhet ur en graf (Grund)"
hjälpmedel: utan
**Figuren visar grafen till en funktion. För vilka värden på $x$ är
funktionen inte deriverbar?**

::: figur
<svg viewBox="-2 -2 252 136" width="342" height="185" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="Grafen till en funktion med ett hörn vid x lika med minus 4 och ett hopp vid x lika med 0. Peka eller tryck på hörnet eller hoppet så visas varför funktionen inte är deriverbar där." style="overflow:visible"><style>.q25s{cursor:pointer;outline:none}.q25s .q25-lbl{opacity:0;transition:opacity .18s ease;pointer-events:none}.q25s:hover .q25-lbl,.q25s:focus .q25-lbl{opacity:1}.q25s .q25-pt{transition:transform .18s ease;transform-box:fill-box;transform-origin:center}.q25s:hover .q25-pt,.q25s:focus .q25-pt{transform:scale(1.35)}</style><line x1="0" y1="98.4" x2="234.8" y2="98.4" stroke="#1f2530" stroke-width="1.6"/><polygon points="244.8,98.4 234.8,93.9 234.8,102.9" fill="#1f2530"/><line x1="158.4" y1="112" x2="158.4" y2="10" stroke="#1f2530" stroke-width="1.6"/><polygon points="158.4,0 153.9,10 162.9,10" fill="#1f2530"/><text x="62.4" y="114.4" font-size="12" text-anchor="middle" fill="#1f2530">−4</text><text x="110.4" y="114.4" font-size="12" text-anchor="middle" fill="#1f2530">−2</text><text x="148" y="118" font-size="12" text-anchor="end" fill="#1f2530">0</text><text x="206.4" y="114.4" font-size="12" text-anchor="middle" fill="#1f2530">2</text><text x="242.8" y="90.4" font-size="14" text-anchor="end" fill="#1f2530"><tspan font-style="italic">x</tspan></text><text x="167.4" y="10" font-size="14" text-anchor="start" fill="#1f2530"><tspan font-style="italic">y</tspan></text><path d="M14.4,86.4 L62.4,26.4 Q110.4,178.8 158.4,105.6" fill="none" stroke="#2563c9" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="miter"/><path d="M158.4,69.6 Q194.4,56.4 230.4,19.2" fill="none" stroke="#2563c9" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="miter"/><g class="q25s" tabindex="0"><circle cx="62.4" cy="26.4" r="16" fill="transparent"/><g class="q25-lbl"><circle cx="62.4" cy="26.4" r="7" fill="none" stroke="#c8324a" stroke-width="1.6"/><text x="72" y="16" font-size="11" fill="#c8324a">hörn —</text><text x="72" y="29" font-size="11" fill="#c8324a">inte deriverbar</text></g></g><g class="q25s" tabindex="0"><rect x="146" y="60" width="26" height="56" fill="transparent"/><circle class="q25-pt" cx="158.4" cy="105.6" r="4" fill="#fdfaf3" stroke="#2563c9" stroke-width="1.8"/><circle class="q25-pt" cx="158.4" cy="69.6" r="4" fill="#2563c9" stroke="#2563c9" stroke-width="1.8"/><g class="q25-lbl" fill="#c8324a" font-size="11"><text x="164" y="82">hopp —</text><text x="164" y="95">inte deriverbar</text></g></g></svg>

Peka eller tryck på hörnet vid $x = -4$ eller hoppet vid $x = 0$.
:::

::: handskrift
typ: deriverbarhet
:::

::: textlosning
Grafen har ett hörn då $x = -4$ och är diskontinuerlig (den har ett hopp)
då $x = 0$. I dessa punkter är funktionen alltså inte deriverbar.

**Svar:** $x = -4$ och $x = 0$
:::
:::

::: sammanfattning "Sammanfattning"

::: sampunkt "Kontinuerlig eller inte"
- **Kontinuerlig funktion:** grafen hänger ihop och kan ritas utan att pennan lyfts.
- **Diskontinuerlig funktion:** grafen har ett hopp eller ett språng i punkten.
- Ett **hopp** ritas med en öppen ring och en fylld prick på olika höjd.
- Ett **språng** finns till exempel vid en lodrät asymptot, där grafen går mot $+\infty$ och $-\infty$.
:::

::: sampunkt "Absolutbelopp"
- **Absolutbeloppet** av ett tal är dess avstånd till 0 på tallinjen, och skrivs $|a|$.
- $|2| = 2$ och $|-3| = 3$. Absolutbeloppet tar alltså bort minustecknet.
- Grafen till $f(x) = |x|$ är ett V med spetsen i origo, alltså ett hörn.
:::

::: sampunkt "Deriverbarhet"
En funktion är **inte** deriverbar i en punkt där grafen
1. inte är definierad, alltså har ett språng,
2. är diskontinuerlig, alltså har ett hopp,
3. har en hörnpunkt.
- I hörnet på $|x|$ är lutningen $-1$ från vänster och $1$ från höger. Olika gränsvärden ger ingen entydig derivata.

::: figur
<svg viewBox="0 2 260 100" width="329" height="127" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="Tre grafer som inte ar deriverbara i en punkt. Sprang: grafen gar mot minus och plus oandligheten vid en lodrat asymptot. Hopp: en fylld prick och en oppen ring pa olika hojd. Horn: en V-formad graf med en spets."><text x="40" y="16" text-anchor="middle" font-size="15" font-weight="600" fill="#1f2530">Språng</text><text x="130" y="16" text-anchor="middle" font-size="15" font-weight="600" fill="#1f2530">Hopp</text><text x="220" y="16" text-anchor="middle" font-size="15" font-weight="600" fill="#1f2530">Hörn</text><line x1="40" y1="24" x2="40" y2="100" stroke="#1f2530" stroke-width="1.2" stroke-dasharray="4 3"/><polyline points="1.6,68.3 1.8,68.3 2,68.3 2.2,68.3 2.4,68.4 2.6,68.4 2.8,68.5 3,68.5 3.2,68.5 3.4,68.6 3.6,68.6 3.8,68.6 4,68.7 4.2,68.7 4.4,68.7 4.6,68.8 4.8,68.8 5,68.9 5.2,68.9 5.4,68.9 5.6,69 5.8,69 6,69.1 6.2,69.1 6.4,69.1 6.6,69.2 6.8,69.2 7,69.3 7.2,69.3 7.4,69.4 7.6,69.4 7.8,69.4 8,69.5 8.2,69.5 8.4,69.6 8.6,69.6 8.8,69.7 9,69.7 9.2,69.8 9.4,69.8 9.6,69.9 9.8,69.9 10,70 10.2,70 10.4,70.1 10.6,70.2 10.8,70.2 11,70.3 11.2,70.3 11.4,70.4 11.6,70.4 11.8,70.5 12,70.6 12.2,70.6 12.4,70.7 12.6,70.7 12.8,70.8 13,70.9 13.2,70.9 13.4,71 13.6,71.1 13.8,71.1 14,71.2 14.2,71.3 14.4,71.4 14.6,71.4 14.8,71.5 15,71.6 15.2,71.7 15.4,71.7 15.6,71.8 15.8,71.9 16,72 16.2,72.1 16.4,72.2 16.6,72.2 16.8,72.3 17,72.4 17.2,72.5 17.4,72.6 17.6,72.7 17.8,72.8 18,72.9 18.2,73 18.4,73.1 18.6,73.2 18.8,73.3 19,73.4 19.2,73.5 19.4,73.6 19.6,73.7 19.8,73.9 20,74 20.1,74.1 20.3,74.2 20.5,74.3 20.7,74.5 20.9,74.6 21.1,74.7 21.3,74.9 21.5,75 21.7,75.1 21.9,75.3 22.1,75.4 22.3,75.6 22.5,75.7 22.7,75.9 22.9,76.1 23.1,76.2 23.3,76.4 23.5,76.6 23.7,76.8 23.9,76.9 24.1,77.1 24.3,77.3 24.5,77.5 24.7,77.7 24.9,77.9 25.1,78.1 25.3,78.4 25.5,78.6 25.7,78.8 25.9,79.1 26.1,79.3 26.3,79.6 26.5,79.8 26.7,80.1 26.9,80.4 27.1,80.6 27.3,80.9 27.5,81.2 27.7,81.6 27.9,81.9 28.1,82.2 28.3,82.6 28.5,82.9 28.7,83.3 28.9,83.7 29.1,84.1 29.3,84.5 29.5,84.9 29.7,85.4 29.9,85.8 30.1,86.3 30.3,86.8 30.5,87.3 30.7,87.9 30.9,88.4 31.1,89 31.3,89.6 31.5,90.3 31.7,91 31.9,91.7 32.1,92.4 32.3,93.2 32.5,94.1 32.7,94.9 32.9,95.9 33.1,96.9 33.3,97.9 33.5,99" fill="none" stroke="#2563c9" stroke-width="2" stroke-linejoin="round"/><polyline points="46.5,25 46.7,26.1 46.9,27.1 47.1,28.1 47.3,29.1 47.5,29.9 47.7,30.8 47.9,31.6 48.1,32.3 48.3,33 48.5,33.7 48.7,34.4 48.9,35 49.1,35.6 49.3,36.1 49.5,36.7 49.7,37.2 49.9,37.7 50.1,38.2 50.3,38.6 50.5,39.1 50.7,39.5 50.9,39.9 51.1,40.3 51.3,40.7 51.5,41.1 51.7,41.4 51.9,41.8 52.1,42.1 52.3,42.4 52.5,42.8 52.7,43.1 52.9,43.4 53.1,43.6 53.3,43.9 53.5,44.2 53.7,44.4 53.9,44.7 54.1,44.9 54.3,45.2 54.5,45.4 54.7,45.6 54.9,45.9 55.1,46.1 55.3,46.3 55.5,46.5 55.7,46.7 55.9,46.9 56.1,47.1 56.3,47.2 56.5,47.4 56.7,47.6 56.9,47.8 57.1,47.9 57.3,48.1 57.5,48.3 57.7,48.4 57.9,48.6 58.1,48.7 58.3,48.9 58.5,49 58.7,49.1 58.9,49.3 59.1,49.4 59.3,49.5 59.5,49.7 59.7,49.8 59.9,49.9 60,50 60.2,50.1 60.4,50.3 60.6,50.4 60.8,50.5 61,50.6 61.2,50.7 61.4,50.8 61.6,50.9 61.8,51 62,51.1 62.2,51.2 62.4,51.3 62.6,51.4 62.8,51.5 63,51.6 63.2,51.7 63.4,51.8 63.6,51.8 63.8,51.9 64,52 64.2,52.1 64.4,52.2 64.6,52.3 64.8,52.3 65,52.4 65.2,52.5 65.4,52.6 65.6,52.6 65.8,52.7 66,52.8 66.2,52.9 66.4,52.9 66.6,53 66.8,53.1 67,53.1 67.2,53.2 67.4,53.3 67.6,53.3 67.8,53.4 68,53.4 68.2,53.5 68.4,53.6 68.6,53.6 68.8,53.7 69,53.7 69.2,53.8 69.4,53.8 69.6,53.9 69.8,54 70,54 70.2,54.1 70.4,54.1 70.6,54.2 70.8,54.2 71,54.3 71.2,54.3 71.4,54.4 71.6,54.4 71.8,54.5 72,54.5 72.2,54.6 72.4,54.6 72.6,54.6 72.8,54.7 73,54.7 73.2,54.8 73.4,54.8 73.6,54.9 73.8,54.9 74,54.9 74.2,55 74.4,55 74.6,55.1 74.8,55.1 75,55.1 75.2,55.2 75.4,55.2 75.6,55.3 75.8,55.3 76,55.3 76.2,55.4 76.4,55.4 76.6,55.4 76.8,55.5 77,55.5 77.2,55.5 77.4,55.6 77.6,55.6 77.8,55.7 78,55.7 78.2,55.7 78.4,55.8" fill="none" stroke="#2563c9" stroke-width="2" stroke-linejoin="round"/><polyline points="91.6,81 91.8,81 92.1,80.9 92.3,80.9 92.6,80.8 92.8,80.8 93,80.7 93.3,80.7 93.5,80.6 93.8,80.6 94,80.6 94.2,80.5 94.5,80.5 94.7,80.4 95,80.4 95.2,80.3 95.4,80.3 95.7,80.2 95.9,80.2 96.2,80.1 96.4,80.1 96.6,80 96.9,80 97.1,79.9 97.4,79.9 97.6,79.8 97.8,79.8 98.1,79.7 98.3,79.7 98.6,79.6 98.8,79.6 99,79.5 99.3,79.5 99.5,79.4 99.8,79.4 100,79.3 100.2,79.3 100.5,79.2 100.7,79.2 101,79.1 101.2,79.1 101.4,79 101.7,79 101.9,78.9 102.2,78.9 102.4,78.8 102.6,78.8 102.9,78.7 103.1,78.7 103.4,78.6 103.6,78.6 103.8,78.5 104.1,78.5 104.3,78.4 104.6,78.4 104.8,78.3 105,78.3 105.3,78.2 105.5,78.2 105.8,78.1 106,78.1 106.2,78.1 106.5,78 106.7,78 107,77.9 107.2,77.9 107.4,77.8 107.7,77.8 107.9,77.7 108.2,77.7 108.4,77.6 108.6,77.6 108.9,77.5 109.1,77.5 109.4,77.4 109.6,77.4 109.8,77.3 110.1,77.3 110.3,77.2 110.6,77.2 110.8,77.1 111,77.1 111.3,77 111.5,77 111.8,76.9 112,76.9 112.2,76.8 112.5,76.8 112.7,76.7 113,76.7 113.2,76.6 113.4,76.6 113.7,76.5 113.9,76.5 114.2,76.4 114.4,76.4 114.6,76.3 114.9,76.3 115.1,76.2 115.4,76.2 115.6,76.1 115.8,76.1 116.1,76 116.3,76 116.6,75.9 116.8,75.9 117,75.8 117.3,75.8 117.5,75.7 117.8,75.7 118,75.7 118.2,75.6 118.5,75.6 118.7,75.5 119,75.5 119.2,75.4 119.4,75.4 119.7,75.3 119.9,75.3 120.2,75.2 120.4,75.2 120.6,75.1 120.9,75.1 121.1,75 121.4,75 121.6,74.9 121.8,74.9 122.1,74.8 122.3,74.8 122.6,74.7 122.8,74.7 123,74.6 123.3,74.6 123.5,74.5 123.8,74.5 124,74.4 124.2,74.4 124.5,74.3 124.7,74.3 125,74.2 125.2,74.2 125.4,74.1 125.7,74.1 125.9,74 126.2,74 126.4,73.9 126.6,73.9 126.9,73.8 127.1,73.8 127.4,73.7 127.6,73.7 127.8,73.6 128.1,73.6 128.3,73.5 128.6,73.5 128.8,73.4 129,73.4 129.3,73.3 129.5,73.3 129.8,73.2 130,73.2" fill="none" stroke="#2563c9" stroke-width="2" stroke-linejoin="round"/><polyline points="130,42.4 130.2,42.4 130.5,42.3 130.7,42.3 131,42.2 131.2,42.2 131.4,42.1 131.7,42.1 131.9,42 132.2,42 132.4,41.9 132.6,41.9 132.9,41.8 133.1,41.8 133.4,41.7 133.6,41.7 133.8,41.6 134.1,41.6 134.3,41.5 134.6,41.5 134.8,41.4 135,41.4 135.3,41.3 135.5,41.3 135.8,41.2 136,41.2 136.2,41.1 136.5,41.1 136.7,41 137,41 137.2,40.9 137.4,40.9 137.7,40.8 137.9,40.8 138.2,40.7 138.4,40.7 138.6,40.6 138.9,40.6 139.1,40.5 139.4,40.5 139.6,40.4 139.8,40.4 140.1,40.3 140.3,40.3 140.6,40.2 140.8,40.2 141,40.1 141.3,40.1 141.5,40 141.8,40 142,40 142.2,39.9 142.5,39.9 142.7,39.8 143,39.8 143.2,39.7 143.4,39.7 143.7,39.6 143.9,39.6 144.2,39.5 144.4,39.5 144.6,39.4 144.9,39.4 145.1,39.3 145.4,39.3 145.6,39.2 145.8,39.2 146.1,39.1 146.3,39.1 146.6,39 146.8,39 147,38.9 147.3,38.9 147.5,38.8 147.8,38.8 148,38.7 148.2,38.7 148.5,38.6 148.7,38.6 149,38.5 149.2,38.5 149.4,38.4 149.7,38.4 149.9,38.3 150.2,38.3 150.4,38.2 150.6,38.2 150.9,38.1 151.1,38.1 151.4,38 151.6,38 151.8,37.9 152.1,37.9 152.3,37.8 152.6,37.8 152.8,37.7 153,37.7 153.3,37.6 153.5,37.6 153.8,37.5 154,37.5 154.2,37.5 154.5,37.4 154.7,37.4 155,37.3 155.2,37.3 155.4,37.2 155.7,37.2 155.9,37.1 156.2,37.1 156.4,37 156.6,37 156.9,36.9 157.1,36.9 157.4,36.8 157.6,36.8 157.8,36.7 158.1,36.7 158.3,36.6 158.6,36.6 158.8,36.5 159,36.5 159.3,36.4 159.5,36.4 159.8,36.3 160,36.3 160.2,36.2 160.5,36.2 160.7,36.1 161,36.1 161.2,36 161.4,36 161.7,35.9 161.9,35.9 162.2,35.8 162.4,35.8 162.6,35.7 162.9,35.7 163.1,35.6 163.4,35.6 163.6,35.5 163.8,35.5 164.1,35.4 164.3,35.4 164.6,35.3 164.8,35.3 165,35.2 165.3,35.2 165.5,35.1 165.8,35.1 166,35.1 166.2,35 166.5,35 166.7,34.9 167,34.9 167.2,34.8 167.4,34.8 167.7,34.7 167.9,34.7 168.2,34.6 168.4,34.6" fill="none" stroke="#2563c9" stroke-width="2" stroke-linejoin="round"/><circle cx="130" cy="73.2" r="3.4" fill="#2563c9"/><circle cx="130" cy="42.4" r="3.6" fill="#fdfaf3" stroke="#2563c9" stroke-width="1.8"/><polyline points="184,37.4 220,92 256,37.4" fill="none" stroke="#2563c9" stroke-width="2" stroke-linejoin="round"/><circle cx="220" cy="92" r="3.4" fill="#c8324a"/></svg>
:::
:::

::: sampunkt "Räkna med absolutbelopp"
- Beräkna innehållet först och ta beloppet sist: $|(-2)^3 + 5| = |-3| = 3$.
- Ekvationen $|x - 7| = 10$ ger två fall: $x - 7 = 10$ eller $x - 7 = -10$.
- Kortare skrivsätt: $x - 7 = \pm 10$, alltså $x_1 = 17$ och $x_2 = -3$.
:::

:::
