---
id: ma2c-4.12
title: Kordasatsen och inskrivna fyrhörningar
course: Matematik nivå 2c
chapter: Geometri
chapterNumber: 4
section: '4.12'
---

# Kordasatsen och inskrivna fyrhörningar

En sträcka mellan två punkter på en cirkels rand kallas **korda**.

::: formel "Kordasatsen"
Om två kordor skär varandra är produkten av den ena kordans
delsträckor lika med produkten av den andra kordans delsträckor.

$$
a \cdot b = c \cdot d
$$

::: härledning "Bevis — Kordasatsen"
Vi ritar två godtyckliga korsande kordor $AC$ och $BD$ som skär
varandra i punkten $E$, och ritar två hjälpsträckor $AD$ och $BC$
enligt figuren nedan.

::: figur
<svg viewBox="2 2 142 142" width="225" height="225" xmlns="http://www.w3.org/2000/svg" role="img" font-family="Poppins, system-ui, sans-serif" aria-label="En cirkel med kordorna A C och B D som skär varandra i punkten E, samt hjälpsträckorna A D och B C."><circle cx="70" cy="70" r="56" fill="none" stroke="#1f2530" stroke-width="1.6"/><line x1="42" y1="21.5" x2="89.2" y2="122.6" stroke="#1f2530" stroke-width="1.4"/><line x1="14.2" y1="74.9" x2="124.1" y2="55.5" stroke="#1f2530" stroke-width="1.4"/><line x1="42" y1="21.5" x2="14.2" y2="74.9" stroke="#1f2530" stroke-width="1.1" stroke-dasharray="5 4"/><line x1="124.1" y1="55.5" x2="89.2" y2="122.6" stroke="#1f2530" stroke-width="1.1" stroke-dasharray="5 4"/><text x="40" y="15" font-size="12" text-anchor="middle" fill="#1f2530">A</text><text x="132" y="52" font-size="12" text-anchor="start" fill="#1f2530">B</text><text x="92" y="136" font-size="12" text-anchor="middle" fill="#1f2530">C</text><text x="8" y="82" font-size="12" text-anchor="middle" fill="#1f2530">D</text><text x="66" y="60" font-size="12" text-anchor="middle" fill="#1f2530">E</text></svg>
:::

Vi jämför trianglarna $ADE$ och $BCE$:

$$
\angle ADB = \angle ACB \quad \text{(randvinklar på samma båge)}
$$

$$
\angle DAC = \angle DBC \quad \text{(randvinklar på samma båge)}
$$

$$
\angle AED = \angle BEC \quad \text{(vertikalvinklar)}
$$

Trianglarnas vinklar är lika $\implies \triangle ADE \sim \triangle BCE$
(likformiga). Vi ställer upp sidförhållandena, med $a = AE$, $b = EC$,
$c = DE$ och $d = EB$:

$$
\frac{a}{d} = \frac{c}{b}
$$

Korsvis multiplikation ger

$$
a \cdot b = c \cdot d
$$

v.s.b.
:::
:::

::: figur
<svg viewBox="8 8 128 128" width="203" height="203" xmlns="http://www.w3.org/2000/svg" role="img" font-family="Poppins, system-ui, sans-serif" aria-label="En cirkel med två kordor som skär varandra. Den ena kordans delar är a och b, den andra kordans delar är c och d."><circle cx="70" cy="70" r="56" fill="none" stroke="#1f2530" stroke-width="1.6"/><line x1="42" y1="21.5" x2="89.2" y2="122.6" stroke="#1f2530" stroke-width="1.4"/><line x1="14.2" y1="74.9" x2="124.1" y2="55.5" stroke="#1f2530" stroke-width="1.4"/><text x="45" y="46" font-size="12" text-anchor="end" fill="#1f2530"><tspan font-style="italic">a</tspan></text><text x="84" y="99" font-size="12" text-anchor="start" fill="#1f2530"><tspan font-style="italic">b</tspan></text><text x="36" y="64" font-size="12" text-anchor="middle" fill="#1f2530"><tspan font-style="italic">c</tspan></text><text x="95" y="52" font-size="12" text-anchor="middle" fill="#1f2530"><tspan font-style="italic">d</tspan></text></svg>
:::

En fyrhörning med samtliga hörn på en cirkels rand kallas **inskriven
fyrhörning**.

::: formel "Motstående vinklar i inskriven fyrhörning"
Summan av motstående vinklar i en inskriven fyrhörning är 180°.

$$
u + v = 180°
$$

$$
x + y = 180°
$$

::: härledning "Bevis — Motstående vinklar i inskriven fyrhörning"
Vi ritar en godtycklig inskriven fyrhörning. Vi kallar två motstående
hörn för $u$ och $v$ och vill visa att $u + v = 180°$. Vi drar två
hjälpsträckor från två motstående hörn till cirkelns medelpunkt enligt
figuren nedan.

::: figur
<svg viewBox="6 6 144 144" width="228" height="228" xmlns="http://www.w3.org/2000/svg" role="img" font-family="Poppins, system-ui, sans-serif" aria-label="En cirkel med en inskriven fyrhörning. Vinklarna u och v i två motstående hörn är markerade, och hjälpsträckor är dragna till medelpunkten där medelpunktsvinklarna 2v och 2u bildas."><circle cx="80" cy="80" r="62" fill="none" stroke="#1f2530" stroke-width="1.6"/><polygon points="63.9,20.1 18.9,90.8 58.8,138.3 138.3,58.8" fill="none" stroke="#1f2530" stroke-width="1.4"/><line x1="80" y1="80" x2="63.9" y2="20.1" stroke="#1f2530" stroke-width="1.1" stroke-dasharray="5 4"/><line x1="80" y1="80" x2="58.8" y2="138.3" stroke="#1f2530" stroke-width="1.1" stroke-dasharray="5 4"/><circle cx="80" cy="80" r="2.4" fill="#1f2530"/><path d="M 26.6,100 A 12 12 0 0 0 25.4,80.7" fill="none" stroke="#1f2530" stroke-width="1"/><text x="36" y="93" font-size="12" text-anchor="start" fill="#1f2530"><tspan font-style="italic">v</tspan></text><path d="M 129.1,68 A 13 13 0 0 1 126.8,52.8" fill="none" stroke="#1f2530" stroke-width="1"/><text x="116" y="66" font-size="12" text-anchor="middle" fill="#1f2530"><tspan font-style="italic">u</tspan></text><path d="M 76.5,66.8 A 13.7 13.7 0 1 1 75.3,92.9" fill="none" stroke="#1f2530" stroke-width="1"/><text x="104" y="84" font-size="11" text-anchor="middle" fill="#1f2530">2<tspan font-style="italic">v</tspan></text><path d="M 73.5,97.9 A 19 19 0 0 1 75.1,61.7" fill="none" stroke="#1f2530" stroke-width="1"/><text x="53" y="82" font-size="11" text-anchor="middle" fill="#1f2530">2<tspan font-style="italic">u</tspan></text></svg>
:::

Enligt randvinkelsatsen är medelpunktsvinklarna då $2u$ respektive
$2v$. Då gäller

$$
2u + 2v = 360° \quad \text{(ett varv)}
$$

Vi dividerar båda led med 2 och får

$$
u + v = 180°
$$

v.s.b.
:::
:::

::: exempel "Exempel 1 — Kordasatsen (Grund)"
hjälpmedel: utan
**Bestäm längden av sidan markerad $x$.**

::: figur
<svg viewBox="8 6 172 161" width="272" height="255" xmlns="http://www.w3.org/2000/svg" role="img" font-family="Poppins, system-ui, sans-serif" aria-label="En cirkel med två kordor som skär varandra. Den ena kordans delar är x och 10 millimeter, den andra kordans delar är 18 och 20 millimeter."><circle cx="85" cy="85" r="72" fill="none" stroke="#1f2530" stroke-width="1.6"/><line x1="138.8" y1="37.1" x2="66.2" y2="154.5" stroke="#1f2530" stroke-width="1.4"/><line x1="28" y1="129" x2="142" y2="129" stroke="#1f2530" stroke-width="1.4"/><circle cx="138.8" cy="37.1" r="2.4" fill="#1f2530"/><circle cx="66.2" cy="154.5" r="2.4" fill="#1f2530"/><circle cx="28" cy="129" r="2.4" fill="#1f2530"/><circle cx="142" cy="129" r="2.4" fill="#1f2530"/><circle cx="82" cy="129" r="2.4" fill="#1f2530"/><text x="118" y="91.8" font-size="12" text-anchor="start" fill="#1f2530"><tspan font-style="italic">x</tspan></text><text x="67.3" y="141.5" font-size="12" text-anchor="end" fill="#1f2530">10</text><text x="55" y="123" font-size="12" text-anchor="middle" fill="#1f2530">18</text><text x="112" y="123" font-size="12" text-anchor="middle" fill="#1f2530">20</text><text x="176" y="16" font-size="11" text-anchor="end" fill="#1f2530">(mm)</text></svg>
:::

::: handskrift
typ: kordasatsen
:::

::: textlosning
Kordasatsen ger

$$
10x = 18 \cdot 20
$$

Vi förenklar och löser ut $x$:

$$
10x = 360
$$

$$
x = \frac{360}{10} = 36
$$

**Svar:** 36 mm
:::
:::

::: exempel "Exempel 2 — Inskriven fyrhörning (Grund)"
hjälpmedel: utan
**Bestäm vinkeln $x$.**

::: figur
<svg viewBox="8 8 140 140" width="222" height="222" xmlns="http://www.w3.org/2000/svg" role="img" font-family="Poppins, system-ui, sans-serif" aria-label="En cirkel med medelpunkten M och en inskriven fyrhörning. Vinkeln 115 grader är markerad i det övre hörnet och vinkeln x i det motstående nedre hörnet."><circle cx="80" cy="80" r="62" fill="none" stroke="#1f2530" stroke-width="1.6"/><polygon points="63.9,20.1 18.9,90.8 58.8,138.3 138.3,58.8" fill="none" stroke="#1f2530" stroke-width="1.4"/><circle cx="80" cy="80" r="2" fill="#1f2530"/><text x="87" y="86" font-size="11" text-anchor="start" fill="#1f2530">M</text><path d="M 56.9,31.1 A 13 13 0 0 0 75.4,26.1" fill="none" stroke="#1f2530" stroke-width="1"/><text x="66" y="48" font-size="11" text-anchor="middle" fill="#1f2530">115°</text><path d="M 50.4,128.3 A 13 13 0 0 1 68,129.1" fill="none" stroke="#1f2530" stroke-width="1"/><text x="56" y="118" font-size="12" text-anchor="start" fill="#1f2530"><tspan font-style="italic">x</tspan></text></svg>
:::

::: handskrift
typ: inskrivenfyrhorning
:::

::: textlosning
Motstående vinklar i en inskriven fyrhörning är tillsammans 180°:

$$
x + 115° = 180° \quad \text{(motstående vinklar i inskriven fyrhörning)}
$$

$$
x = 180° - 115° = 65°
$$

**Svar:** $x = 65°$
:::
:::

::: sammanfattning "Sammanfattning"

::: sampunkt "Korda"
- En **sträcka mellan två punkter på cirkelns rand**.
- En diameter är den längsta möjliga kordan.
:::

::: sampunkt "Kordasatsen"
- Skär två kordor varandra är **produkten av den ena kordans
  delsträckor** lika med produkten av den andras.
- $a \cdot b = c \cdot d$

::: figur
<svg viewBox="8 6 112 112" width="133" height="133" xmlns="http://www.w3.org/2000/svg" role="img" font-family="Poppins, system-ui, sans-serif" aria-label="En cirkel med tva kordor som skar varandra. Den ena kordan delas i a och b, den andra i c och d."><circle cx="64" cy="62" r="54" fill="none" stroke="#1f2530" stroke-width="1.7"/><line x1="38.6" y1="14.3" x2="82.5" y2="112.7" stroke="#2563c9" stroke-width="1.9"/><line x1="11.2" y1="73.2" x2="116.2" y2="48" stroke="#c0392b" stroke-width="1.9"/><circle cx="59.7" cy="61.6" r="2.6" fill="#1f2530"/><text x="59.2" y="39" font-size="16" text-anchor="middle" fill="#2563c9"><tspan font-style="italic">a</tspan></text><text x="81.1" y="88.2" font-size="16" text-anchor="middle" fill="#2563c9"><tspan font-style="italic">b</tspan></text><text x="38" y="83.6" font-size="16" text-anchor="middle" fill="#c0392b"><tspan font-style="italic">c</tspan></text><text x="90.5" y="71" font-size="16" text-anchor="middle" fill="#c0392b"><tspan font-style="italic">d</tspan></text></svg>
:::
:::

::: sampunkt "Beviset"
- Dra två hjälpsträckor, så bildas två trianglar.
- De har lika vinklar tack vare **randvinklar på samma båge** och
  **vertikalvinklar**, alltså likformiga.
- Sidförhållandena och korsvis multiplikation ger satsen.
:::

::: sampunkt "Inskriven fyrhörning"
- En fyrhörning med **alla fyra hörn på randen**.
- Summan av **motstående** vinklar är $180^\circ$.
- $u + v = 180^\circ$ och $x + y = 180^\circ$.

::: figur
<svg viewBox="8 6 112 112" width="133" height="133" xmlns="http://www.w3.org/2000/svg" role="img" font-family="Poppins, system-ui, sans-serif" aria-label="En inskriven fyrhorning i en cirkel med vinklarna u, x, v och y i tur och ordning runt fyrhorningen. u och v ar motstaende vinklar, liksom x och y."><circle cx="64" cy="62" r="54" fill="none" stroke="#1f2530" stroke-width="1.7"/><polygon points="50,9.8 13.3,80.5 78,114.2 116.2,48" fill="none" stroke="#1f2530" stroke-width="1.8" stroke-linejoin="round"/><path d="M 44,21.4 A 13 13 0 0 0 61.3,16.3" fill="none" stroke="#2563c9" stroke-width="1.5"/><text x="57" y="39.3" font-size="16" text-anchor="middle" fill="#2563c9"><tspan font-style="italic">u</tspan></text><path d="M 24.8,86.5 A 13 13 0 0 0 19.3,68.9" fill="none" stroke="#c0392b" stroke-width="1.5"/><text x="37.1" y="78.5" font-size="16" text-anchor="middle" fill="#c0392b"><tspan font-style="italic">x</tspan></text><path d="M 84.5,102.9 A 13 13 0 0 0 66.4,108.2" fill="none" stroke="#2563c9" stroke-width="1.5"/><text x="71" y="95.7" font-size="16" text-anchor="middle" fill="#2563c9"><tspan font-style="italic">v</tspan></text><path d="M 104.9,41.5 A 13 13 0 0 0 109.7,59.3" fill="none" stroke="#c0392b" stroke-width="1.5"/><text x="92" y="60" font-size="16" text-anchor="middle" fill="#c0392b"><tspan font-style="italic">y</tspan></text></svg>
:::
:::

::: sampunkt "Varför det stämmer"
- Randvinkelsatsen ger medelpunktsvinklarna $2u$ och $2v$.
- Tillsammans utgör de ett helt varv:
  $2u + 2v = 360^\circ$.
- Division med 2 ger $u + v = 180^\circ$.
:::
:::
