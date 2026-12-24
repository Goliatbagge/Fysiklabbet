---
id: ma2c-4.12
title: Kordasatsen och inskrivna fyrhörningar
course: Matematik nivå 2c
chapter: Geometri
chapterNumber: 4
section: '4.12'
---

# Kordasatsen och inskrivna fyrhörningar

När två kordor i en cirkel skär varandra delar skärningspunkten varje korda i
två delsträckor. Kordasatsen är ett samband mellan de fyra delsträckorna.

En korda som går genom medelpunkten är en diameter. Den är cirkelns längsta
korda, och satsen gäller även för den.

::: formel "Kordasatsen"
Om två kordor skär varandra är produkten av den ena kordans
delsträckor lika med produkten av den andra kordans delsträckor.

$$
a \cdot b = c \cdot d
$$

::: figur
<svg viewBox="-81 -81 162 162" width="203" height="203" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="En cirkel med två kordor som skär varandra. Den ena kordan delas i delarna a och b, den andra i delarna c och d."><circle cx="0" cy="0" r="78" fill="none" stroke="#1f2530" stroke-width="1.7"/><line x1="-41.3" y1="-66.1" x2="36.6" y2="68.9" stroke="#4a7d3a" stroke-width="2.2"/><line x1="-77.2" y1="10.9" x2="75.7" y2="-18.9" stroke="#2563c9" stroke-width="2.2"/><circle cx="-5.0" cy="-3.2" r="2.8" fill="#1f2530"/><text x="-13.6" y="-34.4" font-size="16" text-anchor="middle" fill="#4a7d3a"><tspan font-style="italic">a</tspan></text><text x="25.3" y="33.1" font-size="16" text-anchor="middle" fill="#4a7d3a"><tspan font-style="italic">b</tspan></text><text x="-39" y="20.4" font-size="16" text-anchor="middle" fill="#2563c9"><tspan font-style="italic">c</tspan></text><text x="33.3" y="-16.1" font-size="16" text-anchor="middle" fill="#2563c9"><tspan font-style="italic">d</tspan></text></svg>
:::

::: härledning "Bevis — Kordasatsen"
Kordorna $AC$ och $BD$ skär varandra i punkten $E$. Vi drar hjälpsträckorna
$AD$ och $BC$, så att trianglarna $ADE$ och $BCE$ bildas.

::: figur
<svg viewBox="-99 -87 195 177" width="244" height="221" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="En cirkel med kordorna AC och BD som skär varandra i E. Hjälpsträckorna AD och BC är streckade. Vinklarna vid D och C är markerade som lika stora, och de två vertikalvinklarna vid E är markerade som lika stora."><circle cx="0" cy="0" r="78" fill="none" stroke="#1f2530" stroke-width="1.7"/><line x1="-41.3" y1="-66.1" x2="-77.2" y2="10.9" stroke="#1f2530" stroke-width="1.5" stroke-dasharray="5 4"/><line x1="75.7" y1="-18.9" x2="36.6" y2="68.9" stroke="#1f2530" stroke-width="1.5" stroke-dasharray="5 4"/><line x1="-41.3" y1="-66.1" x2="36.6" y2="68.9" stroke="#4a7d3a" stroke-width="2.2"/><line x1="-77.2" y1="10.9" x2="75.7" y2="-18.9" stroke="#2563c9" stroke-width="2.2"/><circle cx="-5.0" cy="-3.2" r="2.8" fill="#1f2530"/><text x="-48.2" y="-71.4" font-size="16" text-anchor="middle" fill="#1f2530">A</text><text x="88.3" y="-16.3" font-size="16" text-anchor="middle" fill="#1f2530">B</text><text x="42.7" y="86.1" font-size="16" text-anchor="middle" fill="#1f2530">C</text><text x="-90.1" y="18.4" font-size="16" text-anchor="middle" fill="#1f2530">D</text><text x="-2" y="-14.2" font-size="16" text-anchor="start" fill="#1f2530">E</text><path d="M-70.06 -4.55 A17 17 0 0 1 -60.55 7.61" fill="none" stroke="#1f2530" stroke-width="1.3"/><line x1="-67" y1="2.9" x2="-60.7" y2="-2.1" stroke="#1f2530" stroke-width="1.3"/><path d="M43.53 53.34 A17 17 0 0 0 28.12 54.15" fill="none" stroke="#1f2530" stroke-width="1.3"/><line x1="35.9" y1="55.9" x2="35.5" y2="47.9" stroke="#1f2530" stroke-width="1.3"/><path d="M-11.48 -14.45 A13 13 0 0 0 -17.75 -0.71" fill="none" stroke="#1f2530" stroke-width="1.3"/><line x1="-13.6" y1="-5.6" x2="-21.4" y2="-7.8" stroke="#1f2530" stroke-width="1.3"/><line x1="-12.5" y1="-8.1" x2="-19.2" y2="-12.5" stroke="#1f2530" stroke-width="1.3"/><path d="M1.52 8.07 A13 13 0 0 0 7.78 -5.67" fill="none" stroke="#1f2530" stroke-width="1.3"/><line x1="3.7" y1="-0.8" x2="11.4" y2="1.4" stroke="#1f2530" stroke-width="1.3"/><line x1="2.5" y1="1.8" x2="9.2" y2="6.1" stroke="#1f2530" stroke-width="1.3"/></svg>
:::

Vinklarna vid $D$ och $C$ är randvinklar på samma båge, bågen $AB$. Enligt
randvinkelsatsen är de lika stora:

$$
\angle ADE = \angle BCE
$$

Vinklarna vid $E$ är vertikalvinklar och därför också lika stora:

$$
\angle AED = \angle BEC
$$

Två vinklar är lika stora, så trianglarna är likformiga:
$\triangle ADE \sim \triangle BCE$. Då är förhållandet mellan motsvarande sidor
lika:

$$
\frac{AE}{BE} = \frac{DE}{CE}
$$

Med $AE = a$, $CE = b$, $DE = c$ och $BE = d$ blir det

$$
\frac{a}{d} = \frac{c}{b}
$$

Vi multiplicerar båda led med $d$:

$$
a = \frac{c \cdot d}{b}
$$

Vi multiplicerar båda led med $b$:

$$
a \cdot b = c \cdot d
$$

v.s.v.
:::
:::

::: exempel "Exempel 1 — Kordasatsen (Grund)"
hjälpmedel: utan
**Bestäm längden av sträckan $x$.**

::: figur
<svg viewBox="-97 -102 200 199" width="250" height="249" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="En cirkel med två kordor som skär varandra. Den ena kordan har delarna x och 10 millimeter, den andra 18 och 20 millimeter."><circle cx="0" cy="0" r="93.60000000000001" fill="none" stroke="#1f2530" stroke-width="1.7"/><line x1="69.9" y1="-62.3" x2="-24.4" y2="90.4" stroke="#1f2530" stroke-width="1.7"/><line x1="-74.1" y1="57.2" x2="74.1" y2="57.2" stroke="#1f2530" stroke-width="1.7"/><circle cx="69.9" cy="-62.3" r="2.8" fill="#1f2530"/><circle cx="-24.4" cy="90.4" r="2.8" fill="#1f2530"/><circle cx="-74.1" cy="57.2" r="2.8" fill="#1f2530"/><circle cx="74.1" cy="57.2" r="2.8" fill="#1f2530"/><circle cx="-3.9" cy="57.2" r="2.8" fill="#1f2530"/><text x="43.2" y="9.5" font-size="16" text-anchor="middle" fill="#2563c9"><tspan font-style="italic">x</tspan></text><text x="-25.9" y="77" font-size="16" text-anchor="middle" fill="#1f2530">10</text><text x="-39" y="50" font-size="16" text-anchor="middle" fill="#1f2530">18</text><text x="41.1" y="50" font-size="16" text-anchor="middle" fill="#1f2530">20</text><text x="99.6" y="-85.6" font-size="16" text-anchor="end" fill="#1f2530">(mm)</text></svg>
:::

::: handskrift
typ: kordasatsen
:::

::: textlosning
Den ena kordan har delsträckorna $x$ och 10. Den andra har delsträckorna 18
och 20. Kordasatsen ger

$$
x \cdot 10 = 18 \cdot 20
$$

$$
10x = 360
$$

Vi dividerar båda led med 10:

$$
x = \frac{360}{10} = 36
$$

**Svar:** 36 mm
:::
:::

::: exempel "Exempel 2 — Ett trasigt fat (Mellan)"
hjälpmedel: utan
**En arkeolog hittar en skärva av ett runt fat. Sträckan $AB$ mellan två
punkter på fatets kant är 24 cm. Mitt på $AB$ ligger punkten $C$. Därifrån är
det 8 cm till kanten, vinkelrätt mot $AB$. Vilken diameter hade fatet?**

::: figur
<svg class="dia-bred" viewBox="-153 -164 305 213" width="381" height="266" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="En skärva av ett runt fat. Sträckan AB går mellan två punkter på fatets kant och är 24 centimeter. Från mittpunkten C på AB är det 8 centimeter vinkelrätt upp till punkten D på kanten."><path d="M140.8,-24.8 A143 143 0 0 0 -140.8,-24.8 L-106.7,-16.5 L-70.4,-3.3 L-22.0,-23.1 L28.6,-5.5 L66.0,-27.5 L105.6,-12.1 Z" fill="#e9eef4" stroke="#1f2530" stroke-width="1.8" stroke-linejoin="round"/><polyline points="132.5,-21.0 131.3,-27.9 129.6,-34.7 127.6,-41.5 125.3,-48.1 122.6,-54.6 119.6,-60.9 116.2,-67.1 112.5,-73.1 108.6,-78.9 104.3,-84.5 99.7,-89.8 94.9,-94.9 89.8,-99.7 84.5,-104.3 78.9,-108.6 73.1,-112.5 67.1,-116.2 60.9,-119.6 54.6,-122.6 48.1,-125.3 41.5,-127.6 34.7,-129.6 27.9,-131.3 21.0,-132.5 14.0,-133.5 7.0,-134.0 0.0,-134.2 -7.0,-134.0 -14.0,-133.5 -21.0,-132.5 -27.9,-131.3 -34.7,-129.6 -41.5,-127.6 -48.1,-125.3 -54.6,-122.6 -60.9,-119.6 -67.1,-116.2 -73.1,-112.5 -78.9,-108.6 -84.5,-104.3 -89.8,-99.7 -94.9,-94.9 -99.7,-89.8 -104.3,-84.5 -108.6,-78.9 -112.5,-73.1 -116.2,-67.1 -119.6,-60.9 -122.6,-54.6 -125.3,-48.1 -127.6,-41.5 -129.6,-34.7 -131.3,-27.9 -132.5,-21.0" fill="none" stroke="#7fa3cf" stroke-width="2.4"/><polyline points="126.0,-20.0 124.8,-26.5 123.3,-33.0 121.4,-39.4 119.1,-45.7 116.6,-51.9 113.7,-57.9 110.5,-63.8 107.0,-69.5 103.2,-75.0 99.2,-80.3 94.8,-85.4 90.2,-90.2 85.4,-94.8 80.3,-99.2 75.0,-103.2 69.5,-107.0 63.8,-110.5 57.9,-113.7 51.9,-116.6 45.7,-119.1 39.4,-121.4 33.0,-123.3 26.5,-124.8 20.0,-126.0 13.3,-126.9 6.7,-127.4 0.0,-127.6 -6.7,-127.4 -13.3,-126.9 -20.0,-126.0 -26.5,-124.8 -33.0,-123.3 -39.4,-121.4 -45.7,-119.1 -51.9,-116.6 -57.9,-113.7 -63.8,-110.5 -69.5,-107.0 -75.0,-103.2 -80.3,-99.2 -85.4,-94.8 -90.2,-90.2 -94.8,-85.4 -99.2,-80.3 -103.2,-75.0 -107.0,-69.5 -110.5,-63.8 -113.7,-57.9 -116.6,-51.9 -119.1,-45.7 -121.4,-39.4 -123.3,-33.0 -124.8,-26.5 -126.0,-20.0" fill="none" stroke="#7fa3cf" stroke-width="1"/><line x1="-132" y1="-55" x2="132" y2="-55" stroke="#1f2530" stroke-width="1.6" stroke-dasharray="5 4"/><line x1="0" y1="-55" x2="0" y2="-143" stroke="#1f2530" stroke-width="1.6" stroke-dasharray="5 4"/><circle cx="-132.0" cy="-55.0" r="2.8" fill="#1f2530"/><circle cx="132.0" cy="-55.0" r="2.8" fill="#1f2530"/><circle cx="0.0" cy="-55.0" r="2.8" fill="#1f2530"/><circle cx="0.0" cy="-143.0" r="2.8" fill="#1f2530"/><line x1="-132" y1="-55" x2="-132" y2="29.2" stroke="#5d6470" stroke-width="1.1" stroke-dasharray="4 3"/><line x1="132" y1="-55" x2="132" y2="29.2" stroke="#5d6470" stroke-width="1.1" stroke-dasharray="4 3"/><line x1="-132" y1="25.2" x2="132" y2="25.2" stroke="#5d6470" stroke-width="1.2"/><polygon points="-132.0,25.2 -125.0,28.7 -125.0,21.7" fill="#5d6470"/><polygon points="132.0,25.2 125.0,28.7 125.0,21.7" fill="#5d6470"/><text x="0" y="46" font-size="16" text-anchor="middle" fill="#1f2530">24 cm</text><text x="-144" y="-55.2" font-size="16" text-anchor="middle" fill="#1f2530">A</text><text x="144" y="-55.2" font-size="16" text-anchor="middle" fill="#1f2530">B</text><text x="0" y="-148.2" font-size="16" text-anchor="middle" fill="#1f2530">D</text><text x="0" y="-37.2" font-size="16" text-anchor="middle" fill="#1f2530">C</text><text x="26" y="-90.2" font-size="16" text-anchor="middle" fill="#1f2530">8 cm</text></svg><svg class="dia-smal" viewBox="-97 -104 194 157" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="En skärva av ett runt fat. Sträckan AB går mellan två punkter på fatets kant och är 24 centimeter. Från mittpunkten C på AB är det 8 centimeter vinkelrätt upp till punkten D på kanten." style="max-width:400px;width:100%;height:auto;display:none"><path d="M81.9,-14.4 A83.2 83.2 0 0 0 -81.9,-14.4 L-62.1,-9.6 L-41.0,-1.9 L-12.8,-13.4 L16.6,-3.2 L38.4,-16.0 L61.4,-7.0 Z" fill="#e9eef4" stroke="#1f2530" stroke-width="1.8" stroke-linejoin="round"/><polyline points="77.1,-12.2 76.4,-16.2 75.4,-20.2 74.3,-24.1 72.9,-28.0 71.3,-31.8 69.6,-35.4 67.6,-39.0 65.5,-42.5 63.2,-45.9 60.7,-49.1 58.0,-52.2 55.2,-55.2 52.2,-58.0 49.1,-60.7 45.9,-63.2 42.5,-65.5 39.0,-67.6 35.4,-69.6 31.8,-71.3 28.0,-72.9 24.1,-74.3 20.2,-75.4 16.2,-76.4 12.2,-77.1 8.2,-77.7 4.1,-78.0 0.0,-78.1 -4.1,-78.0 -8.2,-77.7 -12.2,-77.1 -16.2,-76.4 -20.2,-75.4 -24.1,-74.3 -28.0,-72.9 -31.8,-71.3 -35.4,-69.6 -39.0,-67.6 -42.5,-65.5 -45.9,-63.2 -49.1,-60.7 -52.2,-58.0 -55.2,-55.2 -58.0,-52.2 -60.7,-49.1 -63.2,-45.9 -65.5,-42.5 -67.6,-39.0 -69.6,-35.4 -71.3,-31.8 -72.9,-28.0 -74.3,-24.1 -75.4,-20.2 -76.4,-16.2 -77.1,-12.2" fill="none" stroke="#7fa3cf" stroke-width="2.4"/><polyline points="73.3,-11.6 72.6,-15.4 71.7,-19.2 70.6,-22.9 69.3,-26.6 67.8,-30.2 66.1,-33.7 64.3,-37.1 62.3,-40.4 60.1,-43.6 57.7,-46.7 55.2,-49.7 52.5,-52.5 49.7,-55.2 46.7,-57.7 43.6,-60.1 40.4,-62.3 37.1,-64.3 33.7,-66.1 30.2,-67.8 26.6,-69.3 22.9,-70.6 19.2,-71.7 15.4,-72.6 11.6,-73.3 7.8,-73.8 3.9,-74.1 0.0,-74.2 -3.9,-74.1 -7.8,-73.8 -11.6,-73.3 -15.4,-72.6 -19.2,-71.7 -22.9,-70.6 -26.6,-69.3 -30.2,-67.8 -33.7,-66.1 -37.1,-64.3 -40.4,-62.3 -43.6,-60.1 -46.7,-57.7 -49.7,-55.2 -52.5,-52.5 -55.2,-49.7 -57.7,-46.7 -60.1,-43.6 -62.3,-40.4 -64.3,-37.1 -66.1,-33.7 -67.8,-30.2 -69.3,-26.6 -70.6,-22.9 -71.7,-19.2 -72.6,-15.4 -73.3,-11.6" fill="none" stroke="#7fa3cf" stroke-width="1"/><line x1="-76.8" y1="-32" x2="76.8" y2="-32" stroke="#1f2530" stroke-width="1.6" stroke-dasharray="5 4"/><line x1="0" y1="-32" x2="0" y2="-83.2" stroke="#1f2530" stroke-width="1.6" stroke-dasharray="5 4"/><circle cx="-76.8" cy="-32.0" r="2.8" fill="#1f2530"/><circle cx="76.8" cy="-32.0" r="2.8" fill="#1f2530"/><circle cx="0.0" cy="-32.0" r="2.8" fill="#1f2530"/><circle cx="0.0" cy="-83.2" r="2.8" fill="#1f2530"/><line x1="-76.8" y1="-32" x2="-76.8" y2="32.9" stroke="#5d6470" stroke-width="1.1" stroke-dasharray="4 3"/><line x1="76.8" y1="-32" x2="76.8" y2="32.9" stroke="#5d6470" stroke-width="1.1" stroke-dasharray="4 3"/><line x1="-76.8" y1="28.9" x2="76.8" y2="28.9" stroke="#5d6470" stroke-width="1.2"/><polygon points="-76.8,28.9 -69.8,32.4 -69.8,25.4" fill="#5d6470"/><polygon points="76.8,28.9 69.8,32.4 69.8,25.4" fill="#5d6470"/><text x="0" y="49.6" font-size="16" text-anchor="middle" fill="#1f2530">24 cm</text><text x="-88.8" y="-32.2" font-size="16" text-anchor="middle" fill="#1f2530">A</text><text x="88.8" y="-32.2" font-size="16" text-anchor="middle" fill="#1f2530">B</text><text x="0" y="-88.4" font-size="16" text-anchor="middle" fill="#1f2530">D</text><text x="0" y="-14.2" font-size="16" text-anchor="middle" fill="#1f2530">C</text><text x="26" y="-48.8" font-size="16" text-anchor="middle" fill="#1f2530">8 cm</text></svg>
:::

::: handskrift
typ: trasigtfat
:::

::: textlosning
Vi ritar hela fatet. Sträckan $AB$ är en korda.

Fatet är symmetriskt kring linjen som går genom $C$ och är vinkelrät mot $AB$.
Linjen går därför genom fatets medelpunkt, och $DE$ i figuren är en diameter.

::: figur
<svg viewBox="-97 -104 194 209" width="243" height="261" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="Hela fatet är en cirkel. Kordan AB delas av C i två delar på 12 centimeter. Diametern DE går genom C och delas i 8 centimeter och x."><path d="M81.9,-14.4 A83.2 83.2 0 0 0 -81.9,-14.4 L-62.1,-9.6 L-41.0,-1.9 L-12.8,-13.4 L16.6,-3.2 L38.4,-16.0 L61.4,-7.0 Z" fill="#e9eef4" stroke="#1f2530" stroke-width="1.8" stroke-linejoin="round"/><polyline points="77.1,-12.2 76.4,-16.2 75.4,-20.2 74.3,-24.1 72.9,-28.0 71.3,-31.8 69.6,-35.4 67.6,-39.0 65.5,-42.5 63.2,-45.9 60.7,-49.1 58.0,-52.2 55.2,-55.2 52.2,-58.0 49.1,-60.7 45.9,-63.2 42.5,-65.5 39.0,-67.6 35.4,-69.6 31.8,-71.3 28.0,-72.9 24.1,-74.3 20.2,-75.4 16.2,-76.4 12.2,-77.1 8.2,-77.7 4.1,-78.0 0.0,-78.1 -4.1,-78.0 -8.2,-77.7 -12.2,-77.1 -16.2,-76.4 -20.2,-75.4 -24.1,-74.3 -28.0,-72.9 -31.8,-71.3 -35.4,-69.6 -39.0,-67.6 -42.5,-65.5 -45.9,-63.2 -49.1,-60.7 -52.2,-58.0 -55.2,-55.2 -58.0,-52.2 -60.7,-49.1 -63.2,-45.9 -65.5,-42.5 -67.6,-39.0 -69.6,-35.4 -71.3,-31.8 -72.9,-28.0 -74.3,-24.1 -75.4,-20.2 -76.4,-16.2 -77.1,-12.2" fill="none" stroke="#7fa3cf" stroke-width="2.4"/><polyline points="73.3,-11.6 72.6,-15.4 71.7,-19.2 70.6,-22.9 69.3,-26.6 67.8,-30.2 66.1,-33.7 64.3,-37.1 62.3,-40.4 60.1,-43.6 57.7,-46.7 55.2,-49.7 52.5,-52.5 49.7,-55.2 46.7,-57.7 43.6,-60.1 40.4,-62.3 37.1,-64.3 33.7,-66.1 30.2,-67.8 26.6,-69.3 22.9,-70.6 19.2,-71.7 15.4,-72.6 11.6,-73.3 7.8,-73.8 3.9,-74.1 0.0,-74.2 -3.9,-74.1 -7.8,-73.8 -11.6,-73.3 -15.4,-72.6 -19.2,-71.7 -22.9,-70.6 -26.6,-69.3 -30.2,-67.8 -33.7,-66.1 -37.1,-64.3 -40.4,-62.3 -43.6,-60.1 -46.7,-57.7 -49.7,-55.2 -52.5,-52.5 -55.2,-49.7 -57.7,-46.7 -60.1,-43.6 -62.3,-40.4 -64.3,-37.1 -66.1,-33.7 -67.8,-30.2 -69.3,-26.6 -70.6,-22.9 -71.7,-19.2 -72.6,-15.4 -73.3,-11.6" fill="none" stroke="#7fa3cf" stroke-width="1"/><circle cx="0" cy="0" r="83.2" fill="none" stroke="#1f2530" stroke-width="1.6"/><line x1="-76.8" y1="-32" x2="76.8" y2="-32" stroke="#1f2530" stroke-width="1.7"/><line x1="0" y1="-83.2" x2="0" y2="83.2" stroke="#2563c9" stroke-width="2"/><circle cx="-76.8" cy="-32.0" r="2.8" fill="#1f2530"/><circle cx="76.8" cy="-32.0" r="2.8" fill="#1f2530"/><circle cx="0.0" cy="-32.0" r="2.8" fill="#1f2530"/><circle cx="0.0" cy="-83.2" r="2.8" fill="#1f2530"/><circle cx="0.0" cy="83.2" r="2.8" fill="#1f2530"/><path d="M9,-32 v9 h-9" fill="none" stroke="#1f2530" stroke-width="1.2"/><text x="-88.8" y="-32.2" font-size="16" text-anchor="middle" fill="#1f2530">A</text><text x="88.8" y="-32.2" font-size="16" text-anchor="middle" fill="#1f2530">B</text><text x="0" y="-88.4" font-size="16" text-anchor="middle" fill="#1f2530">D</text><text x="0" y="102" font-size="16" text-anchor="middle" fill="#1f2530">E</text><text x="-10" y="-14.2" font-size="16" text-anchor="middle" fill="#1f2530">C</text><text x="-35.8" y="-37.2" font-size="16" text-anchor="middle" fill="#1f2530">12</text><text x="37.1" y="-37.2" font-size="16" text-anchor="middle" fill="#1f2530">12</text><text x="8" y="-57.8" font-size="16" text-anchor="middle" fill="#1f2530">8</text><text x="11" y="37.4" font-size="16" text-anchor="middle" fill="#2563c9"><tspan font-style="italic">x</tspan></text></svg>
:::

$C$ är mitten av $AB$, så delsträckorna $AC$ och $CB$ är 12 cm var. Diametern
delas i 8 cm och $x$ cm. Kordasatsen ger

$$
8 \cdot x = 12 \cdot 12
$$

$$
8x = 144
$$

Vi dividerar båda led med 8:

$$
x = \frac{144}{8} = 18
$$

Diametern är summan av de två delsträckorna:

$$
8 + 18 = 26
$$

Rimligt: diametern är cirkelns längsta korda, och 26 cm är längre än kordan
$AB$, som är 24 cm.

**Svar:** 26 cm
:::
:::

## Inskrivna fyrhörningar

En fyrhörning med alla fyra hörn på cirkelns rand är en **inskriven fyrhörning**.

::: formel "Motstående vinklar i en inskriven fyrhörning"
I en inskriven fyrhörning är summan av två motstående vinklar 180°.

$$
u + v = 180°
$$

$$
x + y = 180°
$$

::: figur
<svg viewBox="-81 -81 162 162" width="203" height="203" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="En fyrhörning med alla fyra hörn på cirkeln. Vinklarna u och v står mitt emot varandra, och vinklarna x och y står mitt emot varandra."><circle cx="0" cy="0" r="78" fill="none" stroke="#1f2530" stroke-width="1.7"/><polygon points="-16.2,-76.3 72.3,-29.2 41.3,66.1 -75,21.5" fill="none" stroke="#1f2530" stroke-width="1.8" stroke-linejoin="round"/><path d="M-2.97 -69.25 A15 15 0 0 1 -23.94 -63.44" fill="none" stroke="#4a7d3a" stroke-width="1.3"/><text x="-9.3" y="-45.5" font-size="16" text-anchor="middle" fill="#4a7d3a"><tspan font-style="italic">u</tspan></text><path d="M27.33 60.77 A15 15 0 0 1 45.97 51.88" fill="none" stroke="#4a7d3a" stroke-width="1.3"/><text x="30.1" y="48.4" font-size="16" text-anchor="middle" fill="#4a7d3a"><tspan font-style="italic">v</tspan></text><path d="M67.69 -14.95 A15 15 0 0 1 59.08 -36.26" fill="none" stroke="#2563c9" stroke-width="1.3"/><text x="48.2" y="-13.7" font-size="16" text-anchor="middle" fill="#2563c9"><tspan font-style="italic">x</tspan></text><path d="M-67.25 8.64 A15 15 0 0 1 -60.97 26.88" fill="none" stroke="#2563c9" stroke-width="1.3"/><text x="-50.4" y="18.8" font-size="16" text-anchor="middle" fill="#2563c9"><tspan font-style="italic">y</tspan></text></svg>
:::

::: härledning "Bevis — Motstående vinklar i en inskriven fyrhörning"
Vinklarna $u$ och $v$ står mitt emot varandra i en inskriven fyrhörning. Vi
drar hjälpsträckor från de två andra hörnen till cirkelns medelpunkt $O$.

::: figur
<svg viewBox="-89 -89 178 178" width="223" height="223" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="En inskriven fyrhörning med vinklarna u och v i två motstående hörn. Streckade hjälpsträckor går från de två andra hörnen till medelpunkten O. Medelpunktsvinklarna 2u och 2v bildar tillsammans ett helt varv."><circle cx="0" cy="0" r="86" fill="none" stroke="#1f2530" stroke-width="1.7"/><polygon points="-17.9,-84.1 79.7,-32.2 45.6,72.9 -82.7,23.7" fill="none" stroke="#1f2530" stroke-width="1.8" stroke-linejoin="round"/><line x1="0" y1="0" x2="79.7" y2="-32.2" stroke="#1f2530" stroke-width="1.5" stroke-dasharray="5 4"/><line x1="0" y1="0" x2="-82.7" y2="23.7" stroke="#1f2530" stroke-width="1.5" stroke-dasharray="5 4"/><circle cx="0.0" cy="0.0" r="2.8" fill="#1f2530"/><path d="M-4.64 -77.08 A15 15 0 0 1 -25.61 -71.26" fill="none" stroke="#4a7d3a" stroke-width="1.3"/><text x="-10.9" y="-53.3" font-size="16" text-anchor="middle" fill="#4a7d3a"><tspan font-style="italic">u</tspan></text><path d="M31.57 67.56 A15 15 0 0 1 50.21 58.67" fill="none" stroke="#2563c9" stroke-width="1.3"/><text x="34.4" y="55.2" font-size="16" text-anchor="middle" fill="#2563c9"><tspan font-style="italic">v</tspan></text><path d="M20.40,-8.24 A22 22 0 0 0 -21.15,6.06" fill="none" stroke="#2563c9" stroke-width="1.4"/><text x="-11.1" y="-26.4" font-size="16" text-anchor="middle" fill="#2563c9">2<tspan font-style="italic">v</tspan></text><path d="M-24.99,7.17 A26 26 0 1 0 24.11,-9.74" fill="none" stroke="#4a7d3a" stroke-width="1.4"/><text x="12.7" y="42.6" font-size="16" text-anchor="middle" fill="#4a7d3a">2<tspan font-style="italic">u</tspan></text><text x="3" y="16" font-size="14" text-anchor="start" fill="#1f2530">O</text></svg>
:::

Vinklarna $u$ och $v$ är randvinklar. Enligt randvinkelsatsen är
medelpunktsvinkeln dubbelt så stor som randvinkeln på samma båge.
Medelpunktsvinklarna är alltså $2u$ och $2v$. Tillsammans är de ett helt varv:

$$
2u + 2v = 360°
$$

Vi dividerar båda led med 2:

$$
u + v = 180°
$$

Vinkelsumman i en fyrhörning är 360°. För de två andra vinklarna gäller därför

$$
x + y = 360° - 180° = 180°
$$

v.s.v.
:::
:::

::: exempel "Exempel 3 — Inskriven fyrhörning (Grund)"
hjälpmedel: utan
**Bestäm vinkeln $x$.**

::: figur
<svg viewBox="-83 -83 166 166" width="208" height="208" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="En cirkel med en inskriven fyrhörning. Vinkeln i det övre hörnet är 115 grader, och vinkeln i det motstående nedre hörnet är x."><circle cx="0" cy="0" r="80" fill="none" stroke="#1f2530" stroke-width="1.7"/><polygon points="-13.9,-78.8 65.5,-45.9 20.7,77.3 -77.3,-20.7" fill="none" stroke="#1f2530" stroke-width="1.8" stroke-linejoin="round"/><path d="M-0.96 -73.43 A14 14 0 0 1 -24.21 -69.33" fill="none" stroke="#1f2530" stroke-width="1.3"/><text x="-9.2" y="-46.4" font-size="16" text-anchor="middle" fill="#1f2530">115°</text><path d="M8.68 65.25 A17 17 0 0 1 26.52 61.30" fill="none" stroke="#2563c9" stroke-width="1.3"/><text x="14.6" y="55.7" font-size="16" text-anchor="middle" fill="#2563c9"><tspan font-style="italic">x</tspan></text></svg>
:::

::: handskrift
typ: inskrivenfyrhorning
:::

::: textlosning
Fyrhörningen är inskriven i en cirkel, och vinklarna $x$ och 115° står mitt
emot varandra. Summan av dem är 180°:

$$
x + 115° = 180°
$$

Vi subtraherar 115° från båda led:

$$
x = 180° - 115° = 65°
$$

**Svar:** $x = 65°$
:::
:::

::: sammanfattning "Sammanfattning"

::: sampunkt "Kordasatsen"
- Två kordor som skär varandra delas i delsträckorna $a$, $b$ och $c$, $d$.
- Då är $a \cdot b = c \cdot d$.

::: figur
<svg viewBox="-59 -59 118 118" width="142" height="142" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="En cirkel med två kordor som skär varandra. Den ena kordan delas i delarna a och b, den andra i delarna c och d."><circle cx="0" cy="0" r="56" fill="none" stroke="#1f2530" stroke-width="1.7"/><line x1="-29.7" y1="-47.5" x2="26.3" y2="49.4" stroke="#4a7d3a" stroke-width="2.2"/><line x1="-55.5" y1="7.8" x2="54.3" y2="-13.5" stroke="#2563c9" stroke-width="2.2"/><circle cx="-3.6" cy="-2.3" r="2.8" fill="#1f2530"/><text x="-7.1" y="-24.6" font-size="16" text-anchor="middle" fill="#4a7d3a"><tspan font-style="italic">a</tspan></text><text x="20.9" y="23.8" font-size="16" text-anchor="middle" fill="#4a7d3a"><tspan font-style="italic">b</tspan></text><text x="-27.4" y="19.3" font-size="16" text-anchor="middle" fill="#2563c9"><tspan font-style="italic">c</tspan></text><text x="23.3" y="-13" font-size="16" text-anchor="middle" fill="#2563c9"><tspan font-style="italic">d</tspan></text></svg>
:::
:::

::: sampunkt "Inskriven fyrhörning"
- Alla fyra hörn ligger på randen.
- Summan av två motstående vinklar är 180°: $u + v = 180°$ och
  $x + y = 180°$.

::: figur
<svg viewBox="-59 -59 118 118" width="142" height="142" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="En fyrhörning med alla fyra hörn på cirkeln. Vinklarna u och v står mitt emot varandra, och vinklarna x och y står mitt emot varandra."><circle cx="0" cy="0" r="56" fill="none" stroke="#1f2530" stroke-width="1.7"/><polygon points="-11.6,-54.8 51.9,-21 29.7,47.5 -53.8,15.4" fill="none" stroke="#1f2530" stroke-width="1.8" stroke-linejoin="round"/><path d="M1.60 -47.73 A15 15 0 0 1 -19.37 -41.92" fill="none" stroke="#4a7d3a" stroke-width="1.3"/><text x="-4.7" y="-24" font-size="16" text-anchor="middle" fill="#4a7d3a"><tspan font-style="italic">u</tspan></text><path d="M15.67 42.12 A15 15 0 0 1 34.31 33.22" fill="none" stroke="#4a7d3a" stroke-width="1.3"/><text x="18.5" y="29.8" font-size="16" text-anchor="middle" fill="#4a7d3a"><tspan font-style="italic">v</tspan></text><path d="M47.29 -6.71 A15 15 0 0 1 38.68 -28.02" fill="none" stroke="#2563c9" stroke-width="1.3"/><text x="27.8" y="-5.5" font-size="16" text-anchor="middle" fill="#2563c9"><tspan font-style="italic">x</tspan></text><path d="M-46.11 2.58 A15 15 0 0 1 -39.83 20.81" fill="none" stroke="#2563c9" stroke-width="1.3"/><text x="-29.2" y="12.7" font-size="16" text-anchor="middle" fill="#2563c9"><tspan font-style="italic">y</tspan></text></svg>
:::
:::

::: sampunkt "Bestäm en cirkels diameter"
- Diametern som är vinkelrät mot en korda delar kordan mitt itu.
- Den är själv en korda. Kordasatsen ger diameterns okända del.
:::

::: sampunkt "Bevisen"
- **Kordasatsen:** randvinklar på samma båge och vertikalvinklar ger två
  likformiga trianglar.
- **Fyrhörningen:** medelpunktsvinklarna $2u$ och $2v$ är tillsammans 360°.
:::
:::
