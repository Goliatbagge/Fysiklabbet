---
id: ma2a-6.3
title: Geometri som leder till ekvationer
course: Matematik nivå 2a
chapter: Geometri och matematikens historia
chapterNumber: 6
section: '6.3'
---

# Geometri som leder till ekvationer

I nivå 1a satte du in mått i en formel och räknade ut en area eller en
volym. I verkligheten är det ofta tvärtom. Du vet hur mycket tanken ska
rymma eller hur stor ytan ska bli, och det är måtten som saknas. Då blir
formeln en ekvation.

::: formel "Areor och volymer"
**Areor**

$$
\text{rektangel: } A = b \cdot h \qquad \text{triangel: } A = \dfrac{b \cdot h}{2}
$$

$$
\text{cirkel: } A = \pi \cdot r^2
$$

**Volymer**

$$
\text{rätblock: } V = a \cdot b \cdot h \qquad \text{cylinder: } V = \pi \cdot r^2 \cdot h
$$

$$
\text{kon: } V = \dfrac{\pi \cdot r^2 \cdot h}{3} \qquad \text{klot: } V = \dfrac{4 \cdot \pi \cdot r^3}{3}
$$
:::

::: formel "Arbetsgång"
1. Rita en figur och skriv in måtten. Kalla det okända måttet $x$.
2. Skriv de andra måtten med hjälp av $x$.
3. Teckna arean eller volymen, och sätt den lika med det givna värdet.
4. Lös ekvationen.
5. Stryk lösningar som är orimliga, till exempel negativa längder.
:::

## Vilken sorts ekvation blir det?

- Står $x$ i **en** längd blir ekvationen linjär: $3 \cdot x = 12$.
- Står $x$ i **två** längder som multipliceras får ekvationen $x^2$. Det
  händer ofta med areor.
- Står $x$ i **tre** längder, som i en kub eller ett klot, får den $x^3$.

Kontrollera enheterna innan du räknar. Längder i dm ger volymen i dm³,
och 1 dm³ är 1 liter. Längder i cm ger volymen i cm³, och 1 cm³ är 1 ml.

::: exempel "Exempel 1 — En bakform av plåt"
hjälpmedel: utan
**En kvadratisk plåt har sidan $x$ cm. I varje hörn klipps en kvadrat med sidan 5 cm bort. Kanterna viks sedan upp till en öppen form som är 5 cm hög. Formen ska rymma 2 000 cm³. Hur lång ska plåtens sida vara?**

::: figur
<svg viewBox="-6 -21 376 208" width="510" height="282" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="Till vänster en kvadratisk plåt med sidan x där en kvadrat med sidan 5 cm är bortklippt i varje hörn. Till höger den vikta formen, 5 cm hög."><rect x="0" y="0" width="150" height="150" fill="none" stroke="#2b3a4a" stroke-width="1.2" stroke-dasharray="4 4"/><path d="M25 0 H125 V25 H150 V125 H125 V150 H25 V125 H0 V25 H25 Z" fill="#dfe8f4" stroke="#2b3a4a" stroke-width="2"/><rect x="25" y="25" width="100" height="100" fill="none" stroke="#2b3a4a" stroke-width="1.3" stroke-dasharray="6 4"/><line x1="6" y1="162" x2="144" y2="162" stroke="#1f2530" stroke-width="1.3"/><polygon points="0,162 8,165.5 8,158.5" fill="#1f2530"/><polygon points="150,162 142,165.5 142,158.5" fill="#1f2530"/><text x="75" y="180" font-size="14" text-anchor="middle" fill="#1f2530"><tspan font-style="italic">x</tspan></text><text x="12.5" y="-7" font-size="13" text-anchor="middle" fill="#1f2530">5 cm</text><polygon points="225,118 325,118 367,84 267,84" fill="#c9d8ea" stroke="#2b3a4a" stroke-width="1.2"/><polygon points="267,84 367,84 367,59 267,59" fill="#dfe8f4" stroke="#2b3a4a" stroke-width="1.6"/><polygon points="225,118 267,84 267,59 225,93" fill="#d3e0ee" stroke="#2b3a4a" stroke-width="1.6"/><polygon points="325,118 367,84 367,59 325,93" fill="#b7cae0" stroke="#2b3a4a" stroke-width="1.8"/><polygon points="225,118 325,118 325,93 225,93" fill="#dfe8f4" stroke="#2b3a4a" stroke-width="2"/><text x="218" y="110.5" font-size="13" text-anchor="end" fill="#1f2530">5 cm</text></svg>
:::

::: handskrift
typ: ma2a-bakform
:::

::: textlosning
När 5 cm viks upp på två sidor blir bottnen $x - 5 - 5 = x - 10$ cm i båda
riktningarna. Volymen är längden gånger bredden gånger höjden:

$$
(x - 10)(x - 10) \cdot 5 = 2\,000
$$

$$
5(x - 10)^2 = 2\,000
$$

Vi dividerar båda led med 5:

$$
(x - 10)^2 = 400
$$

Vi drar roten ur båda led:

$$
x - 10 = \pm\sqrt{400}
$$

$$
x - 10 = \pm 20
$$

Vi adderar 10 i båda led:

$$
x = 10 \pm 20
$$

$$
x_1 = 30 \qquad x_2 = -10
$$

En längd kan inte vara negativ, så $x = 30$.

Kontroll: bottnen är 20 cm gånger 20 cm, och $20 \cdot 20 \cdot 5 = 2\,000$.

**Svar:** 30 cm
:::
:::

::: exempel "Exempel 2 — Hur bred ska cylindern vara?"
hjälpmedel: räknare
::: variant standard
**En cylindrisk regntunna ska rymma 200 liter, alltså 200 dm³. Tunnan är 9 dm hög. Hur stor ska cylinderns diameter vara? Svara med två värdesiffror.**

::: figur
<svg viewBox="-6 -195 151 210" width="205" height="285" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="En cylinder där diametern söks. Höjden är 9 dm."><path d="M0 -150 V0 A44.3 11.5 0 0 0 88.7 0 V-150" fill="#dfe8f4" stroke="#2b3a4a" stroke-width="2"/><ellipse cx="44.3" cy="-150" rx="44.3" ry="11.5" fill="#c9d8ea" stroke="#2b3a4a" stroke-width="2"/><line x1="6" y1="-173.5" x2="82.7" y2="-173.5" stroke="#1f2530" stroke-width="1.3"/><polygon points="0,-173.5 8,-170 8,-177" fill="#1f2530"/><polygon points="88.7,-173.5 80.7,-170 80.7,-177" fill="#1f2530"/><text x="44.3" y="-180.5" font-size="14" text-anchor="middle" fill="#1f2530">diameter</text><line x1="101.7" y1="-6" x2="101.7" y2="-144" stroke="#1f2530" stroke-width="1.3"/><polygon points="101.7,0 105.2,-8 98.2,-8" fill="#1f2530"/><polygon points="101.7,-150 105.2,-142 98.2,-142" fill="#1f2530"/><text x="109.7" y="-70" font-size="14" text-anchor="start" fill="#1f2530">9 dm</text></svg>
:::

::: handskrift
typ: ma2a-cylinder
variant: standard
:::

::: textlosning
Volymen av en cylinder är basytan gånger höjden, $V = \pi \cdot r^2 \cdot h$. Vi sätter in volymen och höjden:

$$ \pi \cdot r^2 \cdot 9 = 200 $$

Vi dividerar båda led med $\pi \cdot 9$:

$$ r^2 = \dfrac{200}{\pi \cdot 9} = 7{,}073\ldots $$

En längd är positiv, så vi tar den positiva roten:

$$ r = \sqrt{7{,}073\ldots} = 2{,}659\ldots $$

Diametern är dubbelt så lång som radien:

$$ 2 \cdot 2{,}659\ldots \approx 5{,}3 $$

**Svar:** 5,3 dm
:::
:::

::: variant barn
**En förskola bygger en rund sandlåda. Sanden räcker till 0,8 m³, och den ska ligga 0,3 m djupt. Hur stor ska cylinderns diameter vara? Svara med två värdesiffror.**

::: figur
<svg viewBox="-6 -87 255 112" width="346" height="152" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="En cylinder där diametern söks. Höjden är 0,3 m."><path d="M0 -30.9 V0 A95 22 0 0 0 190 0 V-30.9" fill="#dfe8f4" stroke="#2b3a4a" stroke-width="2"/><ellipse cx="95" cy="-30.9" rx="95" ry="22" fill="#c9d8ea" stroke="#2b3a4a" stroke-width="2"/><line x1="6" y1="-64.9" x2="184" y2="-64.9" stroke="#1f2530" stroke-width="1.3"/><polygon points="0,-64.9 8,-61.4 8,-68.4" fill="#1f2530"/><polygon points="190,-64.9 182,-61.4 182,-68.4" fill="#1f2530"/><text x="95" y="-71.9" font-size="14" text-anchor="middle" fill="#1f2530">diameter</text><line x1="203" y1="-6" x2="203" y2="-24.9" stroke="#1f2530" stroke-width="1.3"/><polygon points="203,0 206.5,-8 199.5,-8" fill="#1f2530"/><polygon points="203,-30.9 206.5,-22.9 199.5,-22.9" fill="#1f2530"/><text x="211" y="-10.5" font-size="14" text-anchor="start" fill="#1f2530">0,3 m</text></svg>
:::

::: handskrift
typ: ma2a-cylinder
variant: barn
:::

::: textlosning
Volymen av en cylinder är basytan gånger höjden, $V = \pi \cdot r^2 \cdot h$. Vi sätter in volymen och höjden:

$$ \pi \cdot r^2 \cdot 0{,}3 = 0{,}8 $$

Vi dividerar båda led med $\pi \cdot 0{,}3$:

$$ r^2 = \dfrac{0{,}8}{\pi \cdot 0{,}3} = 0{,}8488\ldots $$

En längd är positiv, så vi tar den positiva roten:

$$ r = \sqrt{0{,}8488\ldots} = 0{,}9213\ldots $$

Diametern är dubbelt så lång som radien:

$$ 2 \cdot 0{,}9213\ldots \approx 1{,}8 $$

**Svar:** 1,8 m
:::
:::

::: variant bygg
**En cylindrisk betongpelare gjuts av 0,15 m³ betong. Pelaren ska bli 2,4 m hög. Hur stor ska cylinderns diameter vara? Svara med två värdesiffror.**

::: figur
<svg viewBox="-22 -188 98 195" width="133" height="265" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="En cylinder där diametern söks. Höjden är 2,4 m."><path d="M0 -150 V0 A8.8 4 0 0 0 17.6 0 V-150" fill="#dfe8f4" stroke="#2b3a4a" stroke-width="2"/><ellipse cx="8.8" cy="-150" rx="8.8" ry="4" fill="#c9d8ea" stroke="#2b3a4a" stroke-width="2"/><line x1="6" y1="-166" x2="11.6" y2="-166" stroke="#1f2530" stroke-width="1.3"/><polygon points="0,-166 8,-162.5 8,-169.5" fill="#1f2530"/><polygon points="17.6,-166 9.6,-162.5 9.6,-169.5" fill="#1f2530"/><text x="8.8" y="-173" font-size="14" text-anchor="middle" fill="#1f2530">diameter</text><line x1="30.6" y1="-6" x2="30.6" y2="-144" stroke="#1f2530" stroke-width="1.3"/><polygon points="30.6,0 34.1,-8 27.1,-8" fill="#1f2530"/><polygon points="30.6,-150 34.1,-142 27.1,-142" fill="#1f2530"/><text x="38.6" y="-70" font-size="14" text-anchor="start" fill="#1f2530">2,4 m</text></svg>
:::

::: handskrift
typ: ma2a-cylinder
variant: bygg
:::

::: textlosning
Volymen av en cylinder är basytan gånger höjden, $V = \pi \cdot r^2 \cdot h$. Vi sätter in volymen och höjden:

$$ \pi \cdot r^2 \cdot 2{,}4 = 0{,}15 $$

Vi dividerar båda led med $\pi \cdot 2{,}4$:

$$ r^2 = \dfrac{0{,}15}{\pi \cdot 2{,}4} = 0{,}01989\ldots $$

En längd är positiv, så vi tar den positiva roten:

$$ r = \sqrt{0{,}01989\ldots} = 0{,}1410\ldots $$

Diametern är dubbelt så lång som radien:

$$ 2 \cdot 0{,}1410\ldots \approx 0{,}28 $$

**Svar:** 0,28 m
:::
:::

::: variant el
**Ett cylindriskt fundament till en lyktstolpe gjuts av 0,2 m³ betong. Fundamentet ska bli 0,9 m djupt. Hur stor ska cylinderns diameter vara? Svara med två värdesiffror.**

::: figur
<svg viewBox="-6 -195 153 210" width="208" height="285" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="En cylinder där diametern söks. Höjden är 0,9 m."><path d="M0 -150 V0 A44.3 11.5 0 0 0 88.7 0 V-150" fill="#dfe8f4" stroke="#2b3a4a" stroke-width="2"/><ellipse cx="44.3" cy="-150" rx="44.3" ry="11.5" fill="#c9d8ea" stroke="#2b3a4a" stroke-width="2"/><line x1="6" y1="-173.5" x2="82.7" y2="-173.5" stroke="#1f2530" stroke-width="1.3"/><polygon points="0,-173.5 8,-170 8,-177" fill="#1f2530"/><polygon points="88.7,-173.5 80.7,-170 80.7,-177" fill="#1f2530"/><text x="44.3" y="-180.5" font-size="14" text-anchor="middle" fill="#1f2530">diameter</text><line x1="101.7" y1="-6" x2="101.7" y2="-144" stroke="#1f2530" stroke-width="1.3"/><polygon points="101.7,0 105.2,-8 98.2,-8" fill="#1f2530"/><polygon points="101.7,-150 105.2,-142 98.2,-142" fill="#1f2530"/><text x="109.7" y="-70" font-size="14" text-anchor="start" fill="#1f2530">0,9 m</text></svg>
:::

::: handskrift
typ: ma2a-cylinder
variant: el
:::

::: textlosning
Volymen av en cylinder är basytan gånger höjden, $V = \pi \cdot r^2 \cdot h$. Vi sätter in volymen och höjden:

$$ \pi \cdot r^2 \cdot 0{,}9 = 0{,}2 $$

Vi dividerar båda led med $\pi \cdot 0{,}9$:

$$ r^2 = \dfrac{0{,}2}{\pi \cdot 0{,}9} = 0{,}07073\ldots $$

En längd är positiv, så vi tar den positiva roten:

$$ r = \sqrt{0{,}07073\ldots} = 0{,}2659\ldots $$

Diametern är dubbelt så lång som radien:

$$ 2 \cdot 0{,}2659\ldots \approx 0{,}53 $$

**Svar:** 0,53 m
:::
:::

::: variant fordon
**En verkstad behöver en cylindrisk tank för spillolja. Den ska rymma 300 liter, alltså 300 dm³, och vara 12 dm hög. Hur stor ska cylinderns diameter vara? Svara med två värdesiffror.**

::: figur
<svg viewBox="-6 -193 140 206" width="190" height="280" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="En cylinder där diametern söks. Höjden är 12 dm."><path d="M0 -150 V0 A35.3 9.2 0 0 0 70.5 0 V-150" fill="#dfe8f4" stroke="#2b3a4a" stroke-width="2"/><ellipse cx="35.3" cy="-150" rx="35.3" ry="9.2" fill="#c9d8ea" stroke="#2b3a4a" stroke-width="2"/><line x1="6" y1="-171.2" x2="64.5" y2="-171.2" stroke="#1f2530" stroke-width="1.3"/><polygon points="0,-171.2 8,-167.7 8,-174.7" fill="#1f2530"/><polygon points="70.5,-171.2 62.5,-167.7 62.5,-174.7" fill="#1f2530"/><text x="35.3" y="-178.2" font-size="14" text-anchor="middle" fill="#1f2530">diameter</text><line x1="83.5" y1="-6" x2="83.5" y2="-144" stroke="#1f2530" stroke-width="1.3"/><polygon points="83.5,0 87,-8 80,-8" fill="#1f2530"/><polygon points="83.5,-150 87,-142 80,-142" fill="#1f2530"/><text x="91.5" y="-70" font-size="14" text-anchor="start" fill="#1f2530">12 dm</text></svg>
:::

::: handskrift
typ: ma2a-cylinder
variant: fordon
:::

::: textlosning
Volymen av en cylinder är basytan gånger höjden, $V = \pi \cdot r^2 \cdot h$. Vi sätter in volymen och höjden:

$$ \pi \cdot r^2 \cdot 12 = 300 $$

Vi dividerar båda led med $\pi \cdot 12$:

$$ r^2 = \dfrac{300}{\pi \cdot 12} = 7{,}957\ldots $$

En längd är positiv, så vi tar den positiva roten:

$$ r = \sqrt{7{,}957\ldots} = 2{,}820\ldots $$

Diametern är dubbelt så lång som radien:

$$ 2 \cdot 2{,}820\ldots \approx 5{,}6 $$

**Svar:** 5,6 dm
:::
:::

::: variant frisor
**En cylindrisk schampoflaska ska rymma 500 cm³. Flaskan är 18 cm hög. Hur stor ska cylinderns diameter vara? Svara med två värdesiffror.**

::: figur
<svg viewBox="-6 -190 118 200" width="160" height="271" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="En cylinder där diametern söks. Höjden är 18 cm."><path d="M0 -150 V0 A24.8 6.4 0 0 0 49.6 0 V-150" fill="#dfe8f4" stroke="#2b3a4a" stroke-width="2"/><ellipse cx="24.8" cy="-150" rx="24.8" ry="6.4" fill="#c9d8ea" stroke="#2b3a4a" stroke-width="2"/><line x1="6" y1="-168.4" x2="43.6" y2="-168.4" stroke="#1f2530" stroke-width="1.3"/><polygon points="0,-168.4 8,-164.9 8,-171.9" fill="#1f2530"/><polygon points="49.6,-168.4 41.6,-164.9 41.6,-171.9" fill="#1f2530"/><text x="24.8" y="-175.4" font-size="14" text-anchor="middle" fill="#1f2530">diameter</text><line x1="62.6" y1="-6" x2="62.6" y2="-144" stroke="#1f2530" stroke-width="1.3"/><polygon points="62.6,0 66.1,-8 59.1,-8" fill="#1f2530"/><polygon points="62.6,-150 66.1,-142 59.1,-142" fill="#1f2530"/><text x="70.6" y="-70" font-size="14" text-anchor="start" fill="#1f2530">18 cm</text></svg>
:::

::: handskrift
typ: ma2a-cylinder
variant: frisor
:::

::: textlosning
Volymen av en cylinder är basytan gånger höjden, $V = \pi \cdot r^2 \cdot h$. Vi sätter in volymen och höjden:

$$ \pi \cdot r^2 \cdot 18 = 500 $$

Vi dividerar båda led med $\pi \cdot 18$:

$$ r^2 = \dfrac{500}{\pi \cdot 18} = 8{,}841\ldots $$

En längd är positiv, så vi tar den positiva roten:

$$ r = \sqrt{8{,}841\ldots} = 2{,}973\ldots $$

Diametern är dubbelt så lång som radien:

$$ 2 \cdot 2{,}973\ldots \approx 5{,}9 $$

**Svar:** 5,9 cm
:::
:::

::: variant handel
**En cylindrisk konservburk ska rymma 400 cm³. Burken är 11 cm hög. Hur stor ska cylinderns diameter vara? Svara med två värdesiffror.**

::: figur
<svg viewBox="-6 -196 161 212" width="219" height="288" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="En cylinder där diametern söks. Höjden är 11 cm."><path d="M0 -150 V0 A46.4 12.1 0 0 0 92.8 0 V-150" fill="#dfe8f4" stroke="#2b3a4a" stroke-width="2"/><ellipse cx="46.4" cy="-150" rx="46.4" ry="12.1" fill="#c9d8ea" stroke="#2b3a4a" stroke-width="2"/><line x1="6" y1="-174.1" x2="86.8" y2="-174.1" stroke="#1f2530" stroke-width="1.3"/><polygon points="0,-174.1 8,-170.6 8,-177.6" fill="#1f2530"/><polygon points="92.8,-174.1 84.8,-170.6 84.8,-177.6" fill="#1f2530"/><text x="46.4" y="-181.1" font-size="14" text-anchor="middle" fill="#1f2530">diameter</text><line x1="105.8" y1="-6" x2="105.8" y2="-144" stroke="#1f2530" stroke-width="1.3"/><polygon points="105.8,0 109.3,-8 102.3,-8" fill="#1f2530"/><polygon points="105.8,-150 109.3,-142 102.3,-142" fill="#1f2530"/><text x="113.8" y="-70" font-size="14" text-anchor="start" fill="#1f2530">11 cm</text></svg>
:::

::: handskrift
typ: ma2a-cylinder
variant: handel
:::

::: textlosning
Volymen av en cylinder är basytan gånger höjden, $V = \pi \cdot r^2 \cdot h$. Vi sätter in volymen och höjden:

$$ \pi \cdot r^2 \cdot 11 = 400 $$

Vi dividerar båda led med $\pi \cdot 11$:

$$ r^2 = \dfrac{400}{\pi \cdot 11} = 11{,}57\ldots $$

En längd är positiv, så vi tar den positiva roten:

$$ r = \sqrt{11{,}57\ldots} = 3{,}402\ldots $$

Diametern är dubbelt så lång som radien:

$$ 2 \cdot 3{,}402\ldots \approx 6{,}8 $$

**Svar:** 6,8 cm
:::
:::

::: variant hotell
**Ett hotell köper en rund badtunna som rymmer 1,5 m³ vatten. Vattnet är 0,9 m djupt. Hur stor ska cylinderns diameter vara? Svara med två värdesiffror.**

::: figur
<svg viewBox="-6 -173 255 198" width="346" height="269" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="En cylinder där diametern söks. Höjden är 0,9 m."><path d="M0 -117.4 V0 A95 22 0 0 0 190 0 V-117.4" fill="#dfe8f4" stroke="#2b3a4a" stroke-width="2"/><ellipse cx="95" cy="-117.4" rx="95" ry="22" fill="#c9d8ea" stroke="#2b3a4a" stroke-width="2"/><line x1="6" y1="-151.4" x2="184" y2="-151.4" stroke="#1f2530" stroke-width="1.3"/><polygon points="0,-151.4 8,-147.9 8,-154.9" fill="#1f2530"/><polygon points="190,-151.4 182,-147.9 182,-154.9" fill="#1f2530"/><text x="95" y="-158.4" font-size="14" text-anchor="middle" fill="#1f2530">diameter</text><line x1="203" y1="-6" x2="203" y2="-111.4" stroke="#1f2530" stroke-width="1.3"/><polygon points="203,0 206.5,-8 199.5,-8" fill="#1f2530"/><polygon points="203,-117.4 206.5,-109.4 199.5,-109.4" fill="#1f2530"/><text x="211" y="-53.7" font-size="14" text-anchor="start" fill="#1f2530">0,9 m</text></svg>
:::

::: handskrift
typ: ma2a-cylinder
variant: hotell
:::

::: textlosning
Volymen av en cylinder är basytan gånger höjden, $V = \pi \cdot r^2 \cdot h$. Vi sätter in volymen och höjden:

$$ \pi \cdot r^2 \cdot 0{,}9 = 1{,}5 $$

Vi dividerar båda led med $\pi \cdot 0{,}9$:

$$ r^2 = \dfrac{1{,}5}{\pi \cdot 0{,}9} = 0{,}5305\ldots $$

En längd är positiv, så vi tar den positiva roten:

$$ r = \sqrt{0{,}5305\ldots} = 0{,}7283\ldots $$

Diametern är dubbelt så lång som radien:

$$ 2 \cdot 0{,}7283\ldots \approx 1{,}5 $$

**Svar:** 1,5 m
:::
:::

::: variant industri
**En cylindrisk tank ska rymma 6 m³. Tanken får vara 2,5 m hög. Hur stor ska cylinderns diameter vara? Svara med två värdesiffror.**

::: figur
<svg viewBox="-6 -197 169 214" width="229" height="290" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="En cylinder där diametern söks. Höjden är 2,5 m."><path d="M0 -150 V0 A52.4 13.6 0 0 0 104.9 0 V-150" fill="#dfe8f4" stroke="#2b3a4a" stroke-width="2"/><ellipse cx="52.4" cy="-150" rx="52.4" ry="13.6" fill="#c9d8ea" stroke="#2b3a4a" stroke-width="2"/><line x1="6" y1="-175.6" x2="98.9" y2="-175.6" stroke="#1f2530" stroke-width="1.3"/><polygon points="0,-175.6 8,-172.1 8,-179.1" fill="#1f2530"/><polygon points="104.9,-175.6 96.9,-172.1 96.9,-179.1" fill="#1f2530"/><text x="52.4" y="-182.6" font-size="14" text-anchor="middle" fill="#1f2530">diameter</text><line x1="117.9" y1="-6" x2="117.9" y2="-144" stroke="#1f2530" stroke-width="1.3"/><polygon points="117.9,0 121.4,-8 114.4,-8" fill="#1f2530"/><polygon points="117.9,-150 121.4,-142 114.4,-142" fill="#1f2530"/><text x="125.9" y="-70" font-size="14" text-anchor="start" fill="#1f2530">2,5 m</text></svg>
:::

::: handskrift
typ: ma2a-cylinder
variant: industri
:::

::: textlosning
Volymen av en cylinder är basytan gånger höjden, $V = \pi \cdot r^2 \cdot h$. Vi sätter in volymen och höjden:

$$ \pi \cdot r^2 \cdot 2{,}5 = 6 $$

Vi dividerar båda led med $\pi \cdot 2{,}5$:

$$ r^2 = \dfrac{6}{\pi \cdot 2{,}5} = 0{,}7639\ldots $$

En längd är positiv, så vi tar den positiva roten:

$$ r = \sqrt{0{,}7639\ldots} = 0{,}8740\ldots $$

Diametern är dubbelt så lång som radien:

$$ 2 \cdot 0{,}8740\ldots \approx 1{,}7 $$

**Svar:** 1,7 m
:::
:::

::: variant natur
**Ett cylindriskt vattenkar till en hage ska rymma 0,6 m³. Karet är 0,5 m högt. Hur stor ska cylinderns diameter vara? Svara med två värdesiffror.**

::: figur
<svg viewBox="-6 -133 255 158" width="346" height="214" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="En cylinder där diametern söks. Höjden är 0,5 m."><path d="M0 -76.9 V0 A95 22 0 0 0 190 0 V-76.9" fill="#dfe8f4" stroke="#2b3a4a" stroke-width="2"/><ellipse cx="95" cy="-76.9" rx="95" ry="22" fill="#c9d8ea" stroke="#2b3a4a" stroke-width="2"/><line x1="6" y1="-110.9" x2="184" y2="-110.9" stroke="#1f2530" stroke-width="1.3"/><polygon points="0,-110.9 8,-107.4 8,-114.4" fill="#1f2530"/><polygon points="190,-110.9 182,-107.4 182,-114.4" fill="#1f2530"/><text x="95" y="-117.9" font-size="14" text-anchor="middle" fill="#1f2530">diameter</text><line x1="203" y1="-6" x2="203" y2="-70.9" stroke="#1f2530" stroke-width="1.3"/><polygon points="203,0 206.5,-8 199.5,-8" fill="#1f2530"/><polygon points="203,-76.9 206.5,-68.9 199.5,-68.9" fill="#1f2530"/><text x="211" y="-33.4" font-size="14" text-anchor="start" fill="#1f2530">0,5 m</text></svg>
:::

::: handskrift
typ: ma2a-cylinder
variant: natur
:::

::: textlosning
Volymen av en cylinder är basytan gånger höjden, $V = \pi \cdot r^2 \cdot h$. Vi sätter in volymen och höjden:

$$ \pi \cdot r^2 \cdot 0{,}5 = 0{,}6 $$

Vi dividerar båda led med $\pi \cdot 0{,}5$:

$$ r^2 = \dfrac{0{,}6}{\pi \cdot 0{,}5} = 0{,}3819\ldots $$

En längd är positiv, så vi tar den positiva roten:

$$ r = \sqrt{0{,}3819\ldots} = 0{,}6180\ldots $$

Diametern är dubbelt så lång som radien:

$$ 2 \cdot 0{,}6180\ldots \approx 1{,}2 $$

**Svar:** 1,2 m
:::
:::

::: variant restaurang
**En cylindrisk gryta ska rymma 10 liter, alltså 10 000 cm³. Grytan är 20 cm hög. Hur stor ska cylinderns diameter vara? Svara med två värdesiffror.**

::: figur
<svg viewBox="-6 -206 257 231" width="349" height="314" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="En cylinder där diametern söks. Höjden är 20 cm."><path d="M0 -150 V0 A94.6 22 0 0 0 189.2 0 V-150" fill="#dfe8f4" stroke="#2b3a4a" stroke-width="2"/><ellipse cx="94.6" cy="-150" rx="94.6" ry="22" fill="#c9d8ea" stroke="#2b3a4a" stroke-width="2"/><line x1="6" y1="-184" x2="183.2" y2="-184" stroke="#1f2530" stroke-width="1.3"/><polygon points="0,-184 8,-180.5 8,-187.5" fill="#1f2530"/><polygon points="189.2,-184 181.2,-180.5 181.2,-187.5" fill="#1f2530"/><text x="94.6" y="-191" font-size="14" text-anchor="middle" fill="#1f2530">diameter</text><line x1="202.2" y1="-6" x2="202.2" y2="-144" stroke="#1f2530" stroke-width="1.3"/><polygon points="202.2,0 205.7,-8 198.7,-8" fill="#1f2530"/><polygon points="202.2,-150 205.7,-142 198.7,-142" fill="#1f2530"/><text x="210.2" y="-70" font-size="14" text-anchor="start" fill="#1f2530">20 cm</text></svg>
:::

::: handskrift
typ: ma2a-cylinder
variant: restaurang
:::

::: textlosning
Volymen av en cylinder är basytan gånger höjden, $V = \pi \cdot r^2 \cdot h$. Vi sätter in volymen och höjden:

$$ \pi \cdot r^2 \cdot 20 = 10\,000 $$

Vi dividerar båda led med $\pi \cdot 20$:

$$ r^2 = \dfrac{10\,000}{\pi \cdot 20} = 159{,}1\ldots $$

En längd är positiv, så vi tar den positiva roten:

$$ r = \sqrt{159{,}1\ldots} = 12{,}61\ldots $$

Diametern är dubbelt så lång som radien:

$$ 2 \cdot 12{,}61\ldots \approx 25 $$

**Svar:** 25 cm
:::
:::

::: variant vvs
**En cylindrisk varmvattenberedare ska rymma 300 liter, alltså 300 dm³. Behållaren är 15 dm hög. Hur stor ska cylinderns diameter vara? Svara med två värdesiffror.**

::: figur
<svg viewBox="-6 -190 120 200" width="163" height="271" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="En cylinder där diametern söks. Höjden är 15 dm."><path d="M0 -150 V0 A25.2 6.6 0 0 0 50.5 0 V-150" fill="#dfe8f4" stroke="#2b3a4a" stroke-width="2"/><ellipse cx="25.2" cy="-150" rx="25.2" ry="6.6" fill="#c9d8ea" stroke="#2b3a4a" stroke-width="2"/><line x1="6" y1="-168.6" x2="44.5" y2="-168.6" stroke="#1f2530" stroke-width="1.3"/><polygon points="0,-168.6 8,-165.1 8,-172.1" fill="#1f2530"/><polygon points="50.5,-168.6 42.5,-165.1 42.5,-172.1" fill="#1f2530"/><text x="25.2" y="-175.6" font-size="14" text-anchor="middle" fill="#1f2530">diameter</text><line x1="63.5" y1="-6" x2="63.5" y2="-144" stroke="#1f2530" stroke-width="1.3"/><polygon points="63.5,0 67,-8 60,-8" fill="#1f2530"/><polygon points="63.5,-150 67,-142 60,-142" fill="#1f2530"/><text x="71.5" y="-70" font-size="14" text-anchor="start" fill="#1f2530">15 dm</text></svg>
:::

::: handskrift
typ: ma2a-cylinder
variant: vvs
:::

::: textlosning
Volymen av en cylinder är basytan gånger höjden, $V = \pi \cdot r^2 \cdot h$. Vi sätter in volymen och höjden:

$$ \pi \cdot r^2 \cdot 15 = 300 $$

Vi dividerar båda led med $\pi \cdot 15$:

$$ r^2 = \dfrac{300}{\pi \cdot 15} = 6{,}366\ldots $$

En längd är positiv, så vi tar den positiva roten:

$$ r = \sqrt{6{,}366\ldots} = 2{,}523\ldots $$

Diametern är dubbelt så lång som radien:

$$ 2 \cdot 2{,}523\ldots \approx 5{,}0 $$

**Svar:** 5,0 dm
:::
:::

::: variant vard
**En spruta är en smal cylinder. Den rymmer 20 ml, alltså 20 cm³, och skalan är 7 cm lång. Hur stor ska cylinderns diameter vara? Svara med två värdesiffror.**

::: figur
<svg viewBox="-11 -189 106 198" width="144" height="269" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="En cylinder där diametern söks. Höjden är 7 cm."><path d="M0 -150 V0 A20.4 5.3 0 0 0 40.9 0 V-150" fill="#dfe8f4" stroke="#2b3a4a" stroke-width="2"/><ellipse cx="20.4" cy="-150" rx="20.4" ry="5.3" fill="#c9d8ea" stroke="#2b3a4a" stroke-width="2"/><line x1="6" y1="-167.3" x2="34.9" y2="-167.3" stroke="#1f2530" stroke-width="1.3"/><polygon points="0,-167.3 8,-163.8 8,-170.8" fill="#1f2530"/><polygon points="40.9,-167.3 32.9,-163.8 32.9,-170.8" fill="#1f2530"/><text x="20.4" y="-174.3" font-size="14" text-anchor="middle" fill="#1f2530">diameter</text><line x1="53.9" y1="-6" x2="53.9" y2="-144" stroke="#1f2530" stroke-width="1.3"/><polygon points="53.9,0 57.4,-8 50.4,-8" fill="#1f2530"/><polygon points="53.9,-150 57.4,-142 50.4,-142" fill="#1f2530"/><text x="61.9" y="-70" font-size="14" text-anchor="start" fill="#1f2530">7 cm</text></svg>
:::

::: handskrift
typ: ma2a-cylinder
variant: vard
:::

::: textlosning
Volymen av en cylinder är basytan gånger höjden, $V = \pi \cdot r^2 \cdot h$. Vi sätter in volymen och höjden:

$$ \pi \cdot r^2 \cdot 7 = 20 $$

Vi dividerar båda led med $\pi \cdot 7$:

$$ r^2 = \dfrac{20}{\pi \cdot 7} = 0{,}9094\ldots $$

En längd är positiv, så vi tar den positiva roten:

$$ r = \sqrt{0{,}9094\ldots} = 0{,}9536\ldots $$

Diametern är dubbelt så lång som radien:

$$ 2 \cdot 0{,}9536\ldots \approx 1{,}9 $$

**Svar:** 1,9 cm
:::
:::
:::

::: exempel "Exempel 3 — Gaveln på ett hus"
hjälpmedel: utan
**En gavel består av en rektangel och en triangel. Väggarna är 3 m höga. Takets höjd över väggarna är hälften så stor som husets bredd $x$. Gavelns area är 40 m². Hur brett är huset?**

::: figur
<svg viewBox="-6 -171 245 208" width="333" height="282" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="En husgavel. Nederst en rektangel med bredden x och höjden 3 m, ovanpå en triangel med höjden 0,5x."><polygon points="0,0 192,0 192,-72 96,-168 0,-72" fill="#f3e2cc" stroke="#2b3a4a" stroke-width="2.2" stroke-linejoin="round"/><line x1="0" y1="-72" x2="192" y2="-72" stroke="#2b3a4a" stroke-width="1.4" stroke-dasharray="6 4"/><line x1="96" y1="-72" x2="96" y2="-168" stroke="#2b3a4a" stroke-width="1.4" stroke-dasharray="6 4"/><polyline points="96,-82 106,-82 106,-72" fill="none" stroke="#2b3a4a" stroke-width="1.2"/><line x1="6" y1="12" x2="186" y2="12" stroke="#1f2530" stroke-width="1.3"/><polygon points="0,12 8,15.5 8,8.5" fill="#1f2530"/><polygon points="192,12 184,15.5 184,8.5" fill="#1f2530"/><text x="96" y="30" font-size="14" text-anchor="middle" fill="#1f2530"><tspan font-style="italic">x</tspan></text><line x1="204" y1="-6" x2="204" y2="-66" stroke="#1f2530" stroke-width="1.3"/><polygon points="204,0 207.5,-8 200.5,-8" fill="#1f2530"/><polygon points="204,-72 207.5,-64 200.5,-64" fill="#1f2530"/><text x="212" y="-31" font-size="14" text-anchor="start" fill="#1f2530">3 m</text><text x="103" y="-112" font-size="14" text-anchor="start" fill="#1f2530">0,5<tspan font-style="italic">x</tspan></text></svg>
:::

::: handskrift
typ: ma2a-gavel
:::

::: textlosning
Rektangelns area är $3x$. Triangelns bas är $x$ och höjden är $0{,}5x$:

$$
\dfrac{x \cdot 0{,}5x}{2} = 0{,}25x^2
$$

Tillsammans är arean 40 m²:

$$
0{,}25x^2 + 3x = 40
$$

Vi multiplicerar båda led med 4, så att det står 1 framför $x^2$:

$$
x^2 + 12x = 160
$$

Vi subtraherar 160 i båda led:

$$
x^2 + 12x - 160 = 0
$$

*pq*-formeln med $p = 12$ och $q = -160$:

$$
x = -6 \pm \sqrt{6^2 + 160}
$$

$$
x = -6 \pm \sqrt{196} = -6 \pm 14
$$

$$
x_1 = 8 \qquad x_2 = -20
$$

En bredd kan inte vara negativ, så $x = 8$.

Kontroll: rektangeln är $8 \cdot 3 = 24$ m² och triangeln
$\dfrac{8 \cdot 4}{2} = 16$ m², tillsammans 40 m².

**Svar:** 8 m
:::
:::

::: sammanfattning "Sammanfattning"
::: sampunkt "Från formel till ekvation"
- Rita, skriv in måtten och kalla det okända $x$.
- Area eller volym = givet värde.
:::

::: sampunkt "Sorts ekvation"
- En okänd längd: linjär.
- Två okända längder: $x^2$.
- Tre okända längder: $x^3$.
:::

::: sampunkt "Lös ekvationen"
- Bara $x^2$ eller $(x - a)^2$: dra roten ur.
- Både $x^2$ och $x$: *pq*-formeln.
- Stryk negativa längder.
:::

::: sampunkt "Enheter"
- 1 dm³ är 1 liter.
- 1 cm³ är 1 ml.
- Samma längdenhet överallt.
:::
:::
