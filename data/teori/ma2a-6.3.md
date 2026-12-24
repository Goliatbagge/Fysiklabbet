---
id: ma2a-6.3
title: Geometri som leder till ekvationer
course: Matematik nivå 2a
chapter: Geometri och matematikens historia
chapterNumber: 6
section: '6.3'
---

# Geometri som leder till ekvationer

I nivå 1a satte du in mått i en formel och räknade ut en area eller en volym. Ofta är det
tvärtom. Vi vet hur mycket en låda ska rymma, och det är måtten som saknas. Då blir formeln en
ekvation.

## Från volym till ekvation

En låda ska vara 3 dm hög och ha en kvadratisk botten. Den ska rymma 48 liter. Hur lång ska
bottnens sida vara?

::: figur
<svg viewBox="-64 -107 210 135" width="249" height="160" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="En låda med kvadratisk botten. Bottnens sidor är x och höjden är 3 dm. Bottnen är basytan."><polygon points="0,0 96,0 140,-30 44,-30" fill="#8fc0ea" stroke="none" stroke-width="0" stroke-linejoin="round"/><line x1="0" y1="0" x2="44" y2="-30" stroke="#2b3a4a" stroke-width="1.3" stroke-dasharray="5 4"/><line x1="44" y1="-30" x2="140" y2="-30" stroke="#2b3a4a" stroke-width="1.3" stroke-dasharray="5 4"/><line x1="44" y1="-30" x2="44" y2="-102" stroke="#2b3a4a" stroke-width="1.3" stroke-dasharray="5 4"/><polygon points="0,0 96,0 96,-72 0,-72" fill="#e3eefa" stroke="#2b3a4a" stroke-width="2" stroke-linejoin="round" fill-opacity="0.4"/><polygon points="96,0 140,-30 140,-102 96,-72" fill="#d2e2f3" stroke="#2b3a4a" stroke-width="2" stroke-linejoin="round" fill-opacity="0.4"/><polygon points="0,-72 96,-72 140,-102 44,-102" fill="#f3f8fd" stroke="#2b3a4a" stroke-width="2" stroke-linejoin="round" fill-opacity="0.4"/><text x="48" y="20" font-size="16" text-anchor="middle" fill="#1f2530"><tspan font-style="italic">x</tspan></text><text x="127" y="-4" font-size="16" text-anchor="start" fill="#1f2530"><tspan font-style="italic">x</tspan></text><line x1="-12" y1="-6" x2="-12" y2="-66" stroke="#1f2530" stroke-width="1.3"/><polygon points="-12,0 -8.5,-8 -15.5,-8" fill="#1f2530" stroke="none" stroke-width="0" stroke-linejoin="round"/><polygon points="-12,-72 -15.5,-64 -8.5,-64" fill="#1f2530" stroke="none" stroke-width="0" stroke-linejoin="round"/><text x="-20" y="-31" font-size="16" text-anchor="end" fill="#1f2530">3 dm</text></svg>
Bottnen är en kvadrat med sidan $x$.
:::

En liter är en kubikdecimeter, så volymen är 48 dm³. Vi kallar bottnens sida $x$. Bottnens area
är $x \cdot x = x^2$, och volymen är bottnens area gånger höjden:

$$
x^2 \cdot 3 = 48
$$

Vi dividerar båda led med 3:

$$
x^2 = 16
$$

Vi drar roten ur båda led:

$$
x = \pm\sqrt{16}
$$

$$
x = \pm 4
$$

En längd kan inte vara negativ, så bara $x = 4$ passar. Bottnens sida är 4 dm. Kontroll: $4 \cdot 4 \cdot 3 = 48$.

## Areor och volymer

Lådans botten kallas **basytan**. Volymen är basytans area gånger höjden. Det gäller alla kroppar
som är lika breda hela vägen, till exempel ett rätblock, en cylinder och ett tält. Höjden är
avståndet från basytan till den motsatta ytan. Ett tält ligger ner, och där är ”höjden” hur långt
tältet är.

::: figur
<svg viewBox="-4 -95 344 141" width="409" height="167" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="Tre kroppar: ett rätblock, en cylinder och ett liggande prisma med en triangel som basyta. Basytan är mörkblå och höjden h är utsatt."><polygon points="0,0 56,0 84,-20 28,-20" fill="#8fc0ea" stroke="none" stroke-width="0" stroke-linejoin="round"/><line x1="0" y1="0" x2="28" y2="-20" stroke="#2b3a4a" stroke-width="1.3" stroke-dasharray="5 4"/><line x1="28" y1="-20" x2="84" y2="-20" stroke="#2b3a4a" stroke-width="1.3" stroke-dasharray="5 4"/><line x1="28" y1="-20" x2="28" y2="-80" stroke="#2b3a4a" stroke-width="1.3" stroke-dasharray="5 4"/><polygon points="0,0 56,0 56,-60 0,-60" fill="#e3eefa" stroke="#2b3a4a" stroke-width="2" stroke-linejoin="round" fill-opacity="0.4"/><polygon points="56,0 84,-20 84,-80 56,-60" fill="#d2e2f3" stroke="#2b3a4a" stroke-width="2" stroke-linejoin="round" fill-opacity="0.4"/><polygon points="0,-60 56,-60 84,-80 28,-80" fill="#f3f8fd" stroke="#2b3a4a" stroke-width="2" stroke-linejoin="round" fill-opacity="0.4"/><line x1="96" y1="-26" x2="96" y2="-74" stroke="#1f2530" stroke-width="1.3"/><polygon points="96,-20 99.5,-28 92.5,-28" fill="#1f2530" stroke="none" stroke-width="0" stroke-linejoin="round"/><polygon points="96,-80 92.5,-72 99.5,-72" fill="#1f2530" stroke="none" stroke-width="0" stroke-linejoin="round"/><text x="103" y="-45" font-size="16" text-anchor="start" fill="#1f2530"><tspan font-style="italic">h</tspan></text><ellipse cx="164" cy="-10" rx="32" ry="10" fill="#8fc0ea"/><path d="M132 -80 V-10 A32 10 0 0 0 196 -10 V-80" fill="#e3eefa" fill-opacity="0.4" stroke="#2b3a4a" stroke-width="2"/><path d="M132 -10 A32 10 0 0 1 196 -10" fill="none" stroke="#2b3a4a" stroke-width="1.3" stroke-dasharray="5 4"/><ellipse cx="164" cy="-80" rx="32" ry="10" fill="#f3f8fd" stroke="#2b3a4a" stroke-width="2"/><line x1="208" y1="-16" x2="208" y2="-74" stroke="#1f2530" stroke-width="1.3"/><polygon points="208,-10 211.5,-18 204.5,-18" fill="#1f2530" stroke="none" stroke-width="0" stroke-linejoin="round"/><polygon points="208,-80 204.5,-72 211.5,-72" fill="#1f2530" stroke="none" stroke-width="0" stroke-linejoin="round"/><text x="215" y="-39" font-size="16" text-anchor="start" fill="#1f2530"><tspan font-style="italic">h</tspan></text><polygon points="268,-58 290,0 332,-20 310,-78" fill="#d2e2f3" stroke="#2b3a4a" stroke-width="2" stroke-linejoin="round"/><polygon points="246,0 290,0 268,-58" fill="#8fc0ea" stroke="#2b3a4a" stroke-width="2" stroke-linejoin="round"/><line x1="304.4" y1="3.4" x2="330.6" y2="-9" stroke="#1f2530" stroke-width="1.3"/><polygon points="299,6 307.7,5.7 304.7,-0.6" fill="#1f2530" stroke="none" stroke-width="0" stroke-linejoin="round"/><polygon points="336,-11.6 327.3,-11.3 330.3,-5" fill="#1f2530" stroke="none" stroke-width="0" stroke-linejoin="round"/><text x="325" y="16" font-size="16" text-anchor="middle" fill="#1f2530"><tspan font-style="italic">h</tspan></text><text x="38" y="38" font-size="16" text-anchor="middle" fill="#1f2530">Rätblock</text><text x="164" y="38" font-size="16" text-anchor="middle" fill="#1f2530">Cylinder</text><text x="284" y="38" font-size="16" text-anchor="middle" fill="#1f2530">Tält</text></svg>
Basytan är mörkblå. Höjden är $h$.
:::

::: formel "Areor"
- Rektangel: basen gånger höjden, $A = b \cdot h$
- Triangel: basen gånger höjden delat med 2, $A = \dfrac{b \cdot h}{2}$
- Cirkel: $A = \pi \cdot r^2$
:::

::: formel "Volymer"
- Rätblock, cylinder och tält: basytans area gånger höjden, $V = B \cdot h$
- Cylinder: $V = \pi \cdot r^2 \cdot h$
- Kon: $V = \dfrac{\pi \cdot r^2 \cdot h}{3}$
- Klot: $V = \dfrac{4 \cdot \pi \cdot r^3}{3}$

- $B$ = basytans area
- $h$ = höjd
- $r$ = radie
:::

::: formel "Arbetsgång"
1. Rita en figur. Kalla det okända måttet $x$ eller $r$.
2. Skriv de andra måtten med hjälp av $x$.
3. Skriv arean eller volymen med $x$. Sätt den lika med det värde du vet.
4. Lös ekvationen.
5. Stryk lösningar som inte passar, till exempel negativa längder.
:::

Alla mått måste ha samma längdenhet innan du räknar:

| Längder i | Volymen i | Samma som |
| --- | --- | --- |
| cm | cm³ | ml |
| dm | dm³ | liter |
| m | m³ | 1 000 liter |

::: exempel "Exempel 1 — En ask med okänd bredd (Grund)"
hjälpmedel: utan
**En ask är dubbelt så lång som den är bred. Den är 4 cm hög och rymmer 200 cm³. Hur bred är asken?**

::: figur
<svg viewBox="-64 -85 254 113" width="302" height="134" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="En ask sedd snett framifrån. Bredden är x, längden 2x och höjden 4 cm."><polygon points="0,0 140,0 140,-52 0,-52" fill="#e9c9b1" stroke="#2b3a4a" stroke-width="2" stroke-linejoin="round"/><polygon points="140,0 182,-28 182,-80 140,-52" fill="#d9b092" stroke="#2b3a4a" stroke-width="2" stroke-linejoin="round"/><polygon points="0,-52 140,-52 182,-80 42,-80" fill="#f3dfcf" stroke="#2b3a4a" stroke-width="2" stroke-linejoin="round"/><polygon points="62,0 78,0 78,-52 62,-52" fill="#b3261e" stroke="none" stroke-width="0" stroke-linejoin="round"/><polygon points="62,-52 78,-52 120,-80 104,-80" fill="#cf4a40" stroke="none" stroke-width="0" stroke-linejoin="round"/><polygon points="0,0 140,0 140,-52 0,-52" fill="none" stroke="#2b3a4a" stroke-width="2" stroke-linejoin="round"/><polygon points="140,0 182,-28 182,-80 140,-52" fill="none" stroke="#2b3a4a" stroke-width="2" stroke-linejoin="round"/><polygon points="0,-52 140,-52 182,-80 42,-80" fill="none" stroke="#2b3a4a" stroke-width="2" stroke-linejoin="round"/><text x="70" y="20" font-size="16" text-anchor="middle" fill="#1f2530">2<tspan font-style="italic">x</tspan></text><text x="168" y="-4" font-size="16" text-anchor="start" fill="#1f2530"><tspan font-style="italic">x</tspan></text><line x1="-12" y1="-6" x2="-12" y2="-46" stroke="#1f2530" stroke-width="1.3"/><polygon points="-12,0 -8.5,-8 -15.5,-8" fill="#1f2530" stroke="none" stroke-width="0" stroke-linejoin="round"/><polygon points="-12,-52 -15.5,-44 -8.5,-44" fill="#1f2530" stroke="none" stroke-width="0" stroke-linejoin="round"/><text x="-20" y="-21" font-size="16" text-anchor="end" fill="#1f2530">4 cm</text></svg>
:::

::: handskrift
typ: ma2a-ask
:::

::: textlosning
Vi kallar bredden $x$ cm. Då är längden $2x$ cm. Basytans area är

$$
x \cdot 2x = 2x^2
$$

Volymen är basytans area gånger höjden:

$$
2x^2 \cdot 4 = 200
$$

$$
8x^2 = 200
$$

Vi dividerar båda led med 8:

$$
\dfrac{8x^2}{\mathbf{8}} = \dfrac{200}{\mathbf{8}}
$$

$$
x^2 = 25
$$

Vi drar roten ur båda led:

$$
x = \pm\sqrt{25}
$$

$$
x = \pm 5
$$

En bredd kan inte vara negativ, så bara $x = 5$ passar.

Kontroll: bredden är 5 cm och längden 10 cm, och $5 \cdot 10 \cdot 4 = 200$.

**Svar:** 5 cm
:::
:::

I nästa exempel är basytan en cirkel. Räkna med alla decimaler på räknaren och avrunda först i
svaret.

::: exempel "Exempel 2 — Hur bred blir cylindern? (Mellan)"
hjälpmedel: räknare
::: variant standard
**En regntunna är en cylinder. Den ska rymma 200 liter, alltså 200 dm³, och vara 9 dm hög. Hur stor blir tunnans diameter? Svara med två värdesiffror.**

::: figur
<svg viewBox="-5 -175.8 142.2 192.5" width="169" height="229" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="En cylinder. Höjden är 9 dm. Diametern är okänd."><path d="M0 -130 V0 A38.4 10.8 0 0 0 76.8 0 V-130 Z" fill="#7f9f78"/><path d="M9.2 -130 V7 L20 9.4 V-130 Z" fill="#ffffff" fill-opacity="0.45"/><path d="M63 -130 V8.3 L75.7 2.6 V-130 Z" fill="#1f2530" fill-opacity="0.1"/><path d="M0 -130 V0 A38.4 10.8 0 0 0 76.8 0 V-130" fill="none" stroke="#2b3a4a" stroke-width="2"/><ellipse cx="38.4" cy="-130" rx="38.4" ry="10.8" fill="#b9d0b3" stroke="#2b3a4a" stroke-width="2"/><line x1="6" y1="-153.8" x2="70.8" y2="-153.8" stroke="#1f2530" stroke-width="1.3"/><polygon points="0,-153.8 8,-150.3 8,-157.3" fill="#1f2530" stroke="none" stroke-width="0" stroke-linejoin="round"/><polygon points="76.8,-153.8 68.8,-157.3 68.8,-150.3" fill="#1f2530" stroke="none" stroke-width="0" stroke-linejoin="round"/><text x="38.4" y="-161.8" font-size="16" text-anchor="middle" fill="#1f2530">diameter</text><line x1="90.8" y1="-6" x2="90.8" y2="-124" stroke="#1f2530" stroke-width="1.3"/><polygon points="90.8,0 94.3,-8 87.3,-8" fill="#1f2530" stroke="none" stroke-width="0" stroke-linejoin="round"/><polygon points="90.8,-130 87.3,-122 94.3,-122" fill="#1f2530" stroke="none" stroke-width="0" stroke-linejoin="round"/><text x="98.8" y="-59" font-size="16" text-anchor="start" fill="#1f2530">9 dm</text></svg>
:::

::: handskrift
typ: ma2a-cylinder
variant: standard
:::

::: textlosning
Vi använder formeln för cylinderns volym och räknar först ut radien:

$$
V = \pi \cdot r^2 \cdot h
$$

Höjden är 9 och volymen ska vara 200:

$$
\pi \cdot r^2 \cdot 9 = 200
$$

Vi dividerar båda led med $\pi \cdot 9$, så att $r^2$ står ensamt:

$$
\dfrac{\pi \cdot r^2 \cdot 9}{\boldsymbol{\pi \cdot} \mathbf{9}} = \dfrac{200}{\boldsymbol{\pi \cdot} \mathbf{9}}
$$

$$
r^2 = \dfrac{200}{\pi \cdot 9}
$$

$$
r^2 = 7{,}073\ldots
$$

Vi drar roten ur båda led:

$$
r = \pm\sqrt{7{,}073\ldots}
$$

En radie kan inte vara negativ, så vi väljer den positiva lösningen:

$$
r = 2{,}659\ldots
$$

Diametern är två radier:

$$
2 \cdot 2{,}659\ldots \approx 5{,}3
$$

**Svar:** 5,3 dm
:::
:::

::: variant barn
**En förskola bygger en rund sandlåda. Den ska fyllas med 0,8 m³ sand, och sanden ska vara 0,3 m djup. Hur stor blir sandlådans diameter? Svara med två värdesiffror.**

::: figur
<svg viewBox="-5 -77.4 224 101.4" width="266" height="120" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="En cylinder. Höjden är 0,3 m. Diametern är okänd."><path d="M0 -24.4 V0 A75 18 0 0 0 150 0 V-24.4 Z" fill="#c79a63"/><path d="M18 -24.4 V11.7 L39 15.8 V-24.4 Z" fill="#ffffff" fill-opacity="0.45"/><path d="M123 -24.4 V13.8 L147.8 4.4 V-24.4 Z" fill="#1f2530" fill-opacity="0.1"/><path d="M0 -24.4 V0 A75 18 0 0 0 150 0 V-24.4" fill="none" stroke="#2b3a4a" stroke-width="2"/><ellipse cx="75" cy="-24.4" rx="75" ry="18" fill="#f0dcae" stroke="#2b3a4a" stroke-width="2"/><line x1="6" y1="-55.4" x2="144" y2="-55.4" stroke="#1f2530" stroke-width="1.3"/><polygon points="0,-55.4 8,-51.9 8,-58.9" fill="#1f2530" stroke="none" stroke-width="0" stroke-linejoin="round"/><polygon points="150,-55.4 142,-58.9 142,-51.9" fill="#1f2530" stroke="none" stroke-width="0" stroke-linejoin="round"/><text x="75" y="-63.4" font-size="16" text-anchor="middle" fill="#1f2530">diameter</text><line x1="164" y1="0" x2="164" y2="-24.4" stroke="#1f2530" stroke-width="1.3"/><line x1="168" y1="0" x2="160" y2="0" stroke="#1f2530" stroke-width="1.3"/><line x1="168" y1="-24.4" x2="160" y2="-24.4" stroke="#1f2530" stroke-width="1.3"/><text x="172" y="-6.2" font-size="16" text-anchor="start" fill="#1f2530">0,3 m</text></svg>
:::

::: handskrift
typ: ma2a-cylinder
variant: barn
:::

::: textlosning
Vi använder formeln för cylinderns volym och räknar först ut radien:

$$
V = \pi \cdot r^2 \cdot h
$$

Höjden är 0,3 och volymen ska vara 0,8:

$$
\pi \cdot r^2 \cdot 0{,}3 = 0{,}8
$$

Vi dividerar båda led med $\pi \cdot 0{,}3$, så att $r^2$ står ensamt:

$$
\dfrac{\pi \cdot r^2 \cdot 0{,}3}{\boldsymbol{\pi \cdot} \mathbf{0{,}3}} = \dfrac{0{,}8}{\boldsymbol{\pi \cdot} \mathbf{0{,}3}}
$$

$$
r^2 = \dfrac{0{,}8}{\pi \cdot 0{,}3}
$$

$$
r^2 = 0{,}8488\ldots
$$

Vi drar roten ur båda led:

$$
r = \pm\sqrt{0{,}8488\ldots}
$$

En radie kan inte vara negativ, så vi väljer den positiva lösningen:

$$
r = 0{,}9213\ldots
$$

Diametern är två radier:

$$
2 \cdot 0{,}9213\ldots \approx 1{,}8
$$

**Svar:** 1,8 m
:::
:::

::: variant bygg
**En rund pelare gjuts av 0,15 m³ betong. Pelaren ska vara 2,4 m hög. Hur stor blir pelarens diameter? Svara med två värdesiffror.**

::: figur
<svg viewBox="-30.4 -168 114.6 177" width="136" height="210" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="En cylinder. Höjden är 2,4 m. Diametern är okänd."><path d="M0 -130 V0 A7.6 3 0 0 0 15.3 0 V-130 Z" fill="#c4c8cd"/><path d="M1.8 -130 V1.9 L4 2.6 V-130 Z" fill="#ffffff" fill-opacity="0.45"/><path d="M12.5 -130 V2.3 L15.1 0.7 V-130 Z" fill="#1f2530" fill-opacity="0.1"/><path d="M0 -130 V0 A7.6 3 0 0 0 15.3 0 V-130" fill="none" stroke="#2b3a4a" stroke-width="2"/><ellipse cx="7.6" cy="-130" rx="7.6" ry="3" fill="#e2e4e7" stroke="#2b3a4a" stroke-width="2"/><line x1="0" y1="-146" x2="15.3" y2="-146" stroke="#1f2530" stroke-width="1.3"/><line x1="0" y1="-142" x2="0" y2="-150" stroke="#1f2530" stroke-width="1.3"/><line x1="15.3" y1="-142" x2="15.3" y2="-150" stroke="#1f2530" stroke-width="1.3"/><text x="7.6" y="-154" font-size="16" text-anchor="middle" fill="#1f2530">diameter</text><line x1="29.3" y1="-6" x2="29.3" y2="-124" stroke="#1f2530" stroke-width="1.3"/><polygon points="29.3,0 32.8,-8 25.8,-8" fill="#1f2530" stroke="none" stroke-width="0" stroke-linejoin="round"/><polygon points="29.3,-130 25.8,-122 32.8,-122" fill="#1f2530" stroke="none" stroke-width="0" stroke-linejoin="round"/><text x="37.3" y="-59" font-size="16" text-anchor="start" fill="#1f2530">2,4 m</text></svg>
:::

::: handskrift
typ: ma2a-cylinder
variant: bygg
:::

::: textlosning
Vi använder formeln för cylinderns volym och räknar först ut radien:

$$
V = \pi \cdot r^2 \cdot h
$$

Höjden är 2,4 och volymen ska vara 0,15:

$$
\pi \cdot r^2 \cdot 2{,}4 = 0{,}15
$$

Vi dividerar båda led med $\pi \cdot 2{,}4$, så att $r^2$ står ensamt:

$$
\dfrac{\pi \cdot r^2 \cdot 2{,}4}{\boldsymbol{\pi \cdot} \mathbf{2{,}4}} = \dfrac{0{,}15}{\boldsymbol{\pi \cdot} \mathbf{2{,}4}}
$$

$$
r^2 = \dfrac{0{,}15}{\pi \cdot 2{,}4}
$$

$$
r^2 = 0{,}01989\ldots
$$

Vi drar roten ur båda led:

$$
r = \pm\sqrt{0{,}01989\ldots}
$$

En radie kan inte vara negativ, så vi väljer den positiva lösningen:

$$
r = 0{,}1410\ldots
$$

Diametern är två radier:

$$
2 \cdot 0{,}1410\ldots \approx 0{,}28
$$

**Svar:** 0,28 m
:::
:::

::: variant el
**Fundamentet till en lyktstolpe är en cylinder som gjuts av 0,2 m³ betong. Det ska vara 0,9 m högt. Hur stor blir fundamentets diameter? Svara med två värdesiffror.**

::: figur
<svg viewBox="-5 -175.8 150.8 192.5" width="179" height="229" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="En cylinder. Höjden är 0,9 m. Diametern är okänd."><path d="M0 -130 V0 A38.4 10.8 0 0 0 76.8 0 V-130 Z" fill="#c4c8cd"/><path d="M9.2 -130 V7 L20 9.4 V-130 Z" fill="#ffffff" fill-opacity="0.45"/><path d="M63 -130 V8.3 L75.7 2.6 V-130 Z" fill="#1f2530" fill-opacity="0.1"/><path d="M0 -130 V0 A38.4 10.8 0 0 0 76.8 0 V-130" fill="none" stroke="#2b3a4a" stroke-width="2"/><ellipse cx="38.4" cy="-130" rx="38.4" ry="10.8" fill="#e2e4e7" stroke="#2b3a4a" stroke-width="2"/><line x1="6" y1="-153.8" x2="70.8" y2="-153.8" stroke="#1f2530" stroke-width="1.3"/><polygon points="0,-153.8 8,-150.3 8,-157.3" fill="#1f2530" stroke="none" stroke-width="0" stroke-linejoin="round"/><polygon points="76.8,-153.8 68.8,-157.3 68.8,-150.3" fill="#1f2530" stroke="none" stroke-width="0" stroke-linejoin="round"/><text x="38.4" y="-161.8" font-size="16" text-anchor="middle" fill="#1f2530">diameter</text><line x1="90.8" y1="-6" x2="90.8" y2="-124" stroke="#1f2530" stroke-width="1.3"/><polygon points="90.8,0 94.3,-8 87.3,-8" fill="#1f2530" stroke="none" stroke-width="0" stroke-linejoin="round"/><polygon points="90.8,-130 87.3,-122 94.3,-122" fill="#1f2530" stroke="none" stroke-width="0" stroke-linejoin="round"/><text x="98.8" y="-59" font-size="16" text-anchor="start" fill="#1f2530">0,9 m</text></svg>
:::

::: handskrift
typ: ma2a-cylinder
variant: el
:::

::: textlosning
Vi använder formeln för cylinderns volym och räknar först ut radien:

$$
V = \pi \cdot r^2 \cdot h
$$

Höjden är 0,9 och volymen ska vara 0,2:

$$
\pi \cdot r^2 \cdot 0{,}9 = 0{,}2
$$

Vi dividerar båda led med $\pi \cdot 0{,}9$, så att $r^2$ står ensamt:

$$
\dfrac{\pi \cdot r^2 \cdot 0{,}9}{\boldsymbol{\pi \cdot} \mathbf{0{,}9}} = \dfrac{0{,}2}{\boldsymbol{\pi \cdot} \mathbf{0{,}9}}
$$

$$
r^2 = \dfrac{0{,}2}{\pi \cdot 0{,}9}
$$

$$
r^2 = 0{,}07073\ldots
$$

Vi drar roten ur båda led:

$$
r = \pm\sqrt{0{,}07073\ldots}
$$

En radie kan inte vara negativ, så vi väljer den positiva lösningen:

$$
r = 0{,}2659\ldots
$$

Diametern är två radier:

$$
2 \cdot 0{,}2659\ldots \approx 0{,}53
$$

**Svar:** 0,53 m
:::
:::

::: variant fordon
**En verkstad behöver en rund tank för spillolja. Tanken ska rymma 300 liter, alltså 300 dm³, och vara 12 dm hög. Hur stor blir tankens diameter? Svara med två värdesiffror.**

::: figur
<svg viewBox="-7.4 -173.6 137.6 188.1" width="163" height="223" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="En cylinder. Höjden är 12 dm. Diametern är okänd."><path d="M0 -130 V0 A30.6 8.6 0 0 0 61.1 0 V-130 Z" fill="#8c9a6b"/><path d="M7.3 -130 V5.6 L15.9 7.5 V-130 Z" fill="#ffffff" fill-opacity="0.45"/><path d="M50.1 -130 V6.6 L60.2 2.1 V-130 Z" fill="#1f2530" fill-opacity="0.1"/><path d="M0 -130 V0 A30.6 8.6 0 0 0 61.1 0 V-130" fill="none" stroke="#2b3a4a" stroke-width="2"/><ellipse cx="30.6" cy="-130" rx="30.6" ry="8.6" fill="#c4cda9" stroke="#2b3a4a" stroke-width="2"/><line x1="6" y1="-151.6" x2="55.1" y2="-151.6" stroke="#1f2530" stroke-width="1.3"/><polygon points="0,-151.6 8,-148.1 8,-155.1" fill="#1f2530" stroke="none" stroke-width="0" stroke-linejoin="round"/><polygon points="61.1,-151.6 53.1,-155.1 53.1,-148.1" fill="#1f2530" stroke="none" stroke-width="0" stroke-linejoin="round"/><text x="30.6" y="-159.6" font-size="16" text-anchor="middle" fill="#1f2530">diameter</text><line x1="75.1" y1="-6" x2="75.1" y2="-124" stroke="#1f2530" stroke-width="1.3"/><polygon points="75.1,0 78.6,-8 71.6,-8" fill="#1f2530" stroke="none" stroke-width="0" stroke-linejoin="round"/><polygon points="75.1,-130 71.6,-122 78.6,-122" fill="#1f2530" stroke="none" stroke-width="0" stroke-linejoin="round"/><text x="83.1" y="-59" font-size="16" text-anchor="start" fill="#1f2530">12 dm</text></svg>
:::

::: handskrift
typ: ma2a-cylinder
variant: fordon
:::

::: textlosning
Vi använder formeln för cylinderns volym och räknar först ut radien:

$$
V = \pi \cdot r^2 \cdot h
$$

Höjden är 12 och volymen ska vara 300:

$$
\pi \cdot r^2 \cdot 12 = 300
$$

Vi dividerar båda led med $\pi \cdot 12$, så att $r^2$ står ensamt:

$$
\dfrac{\pi \cdot r^2 \cdot 12}{\boldsymbol{\pi \cdot} \mathbf{12}} = \dfrac{300}{\boldsymbol{\pi \cdot} \mathbf{12}}
$$

$$
r^2 = \dfrac{300}{\pi \cdot 12}
$$

$$
r^2 = 7{,}957\ldots
$$

Vi drar roten ur båda led:

$$
r = \pm\sqrt{7{,}957\ldots}
$$

En radie kan inte vara negativ, så vi väljer den positiva lösningen:

$$
r = 2{,}820\ldots
$$

Diametern är två radier:

$$
2 \cdot 2{,}820\ldots \approx 5{,}6
$$

**Svar:** 5,6 dm
:::
:::

::: variant frisor
**En schampoflaska är en cylinder. Den ska rymma 500 ml, alltså 500 cm³, och vara 18 cm hög. Hur stor blir flaskans diameter? Svara med två värdesiffror.**

::: figur
<svg viewBox="-16.5 -171 128.5 183" width="153" height="217" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="En cylinder. Höjden är 18 cm. Diametern är okänd."><path d="M0 -130 V0 A21.5 6 0 0 0 43 0 V-130 Z" fill="#d9a9c0"/><path d="M5.2 -130 V3.9 L11.2 5.3 V-130 Z" fill="#ffffff" fill-opacity="0.45"/><path d="M35.2 -130 V4.6 L42.3 1.5 V-130 Z" fill="#1f2530" fill-opacity="0.1"/><path d="M0 -130 V0 A21.5 6 0 0 0 43 0 V-130" fill="none" stroke="#2b3a4a" stroke-width="2"/><ellipse cx="21.5" cy="-130" rx="21.5" ry="6" fill="#f2dbe6" stroke="#2b3a4a" stroke-width="2"/><line x1="6" y1="-149" x2="37" y2="-149" stroke="#1f2530" stroke-width="1.3"/><polygon points="0,-149 8,-145.5 8,-152.5" fill="#1f2530" stroke="none" stroke-width="0" stroke-linejoin="round"/><polygon points="43,-149 35,-152.5 35,-145.5" fill="#1f2530" stroke="none" stroke-width="0" stroke-linejoin="round"/><text x="21.5" y="-157" font-size="16" text-anchor="middle" fill="#1f2530">diameter</text><line x1="57" y1="-6" x2="57" y2="-124" stroke="#1f2530" stroke-width="1.3"/><polygon points="57,0 60.5,-8 53.5,-8" fill="#1f2530" stroke="none" stroke-width="0" stroke-linejoin="round"/><polygon points="57,-130 53.5,-122 60.5,-122" fill="#1f2530" stroke="none" stroke-width="0" stroke-linejoin="round"/><text x="65" y="-59" font-size="16" text-anchor="start" fill="#1f2530">18 cm</text></svg>
:::

::: handskrift
typ: ma2a-cylinder
variant: frisor
:::

::: textlosning
Vi använder formeln för cylinderns volym och räknar först ut radien:

$$
V = \pi \cdot r^2 \cdot h
$$

Höjden är 18 och volymen ska vara 500:

$$
\pi \cdot r^2 \cdot 18 = 500
$$

Vi dividerar båda led med $\pi \cdot 18$, så att $r^2$ står ensamt:

$$
\dfrac{\pi \cdot r^2 \cdot 18}{\boldsymbol{\pi \cdot} \mathbf{18}} = \dfrac{500}{\boldsymbol{\pi \cdot} \mathbf{18}}
$$

$$
r^2 = \dfrac{500}{\pi \cdot 18}
$$

$$
r^2 = 8{,}841\ldots
$$

Vi drar roten ur båda led:

$$
r = \pm\sqrt{8{,}841\ldots}
$$

En radie kan inte vara negativ, så vi väljer den positiva lösningen:

$$
r = 2{,}973\ldots
$$

Diametern är två radier:

$$
2 \cdot 2{,}973\ldots \approx 5{,}9
$$

**Svar:** 5,9 cm
:::
:::

::: variant handel
**En konservburk är en cylinder. Den ska rymma 400 ml, alltså 400 cm³, och vara 11 cm hög. Hur stor blir burkens diameter? Svara med två värdesiffror.**

::: figur
<svg viewBox="-5 -176.3 154.4 193.5" width="183" height="230" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="En cylinder. Höjden är 11 cm. Diametern är okänd."><path d="M0 -130 V0 A40.2 11.3 0 0 0 80.4 0 V-130 Z" fill="#b9c6d3"/><path d="M9.6 -130 V7.3 L20.9 9.9 V-130 Z" fill="#ffffff" fill-opacity="0.45"/><path d="M65.9 -130 V8.7 L79.2 2.7 V-130 Z" fill="#1f2530" fill-opacity="0.1"/><path d="M0 -130 V0 A40.2 11.3 0 0 0 80.4 0 V-130" fill="none" stroke="#2b3a4a" stroke-width="2"/><ellipse cx="40.2" cy="-130" rx="40.2" ry="11.3" fill="#dde5ec" stroke="#2b3a4a" stroke-width="2"/><line x1="6" y1="-154.3" x2="74.4" y2="-154.3" stroke="#1f2530" stroke-width="1.3"/><polygon points="0,-154.3 8,-150.8 8,-157.8" fill="#1f2530" stroke="none" stroke-width="0" stroke-linejoin="round"/><polygon points="80.4,-154.3 72.4,-157.8 72.4,-150.8" fill="#1f2530" stroke="none" stroke-width="0" stroke-linejoin="round"/><text x="40.2" y="-162.3" font-size="16" text-anchor="middle" fill="#1f2530">diameter</text><line x1="94.4" y1="-6" x2="94.4" y2="-124" stroke="#1f2530" stroke-width="1.3"/><polygon points="94.4,0 97.9,-8 90.9,-8" fill="#1f2530" stroke="none" stroke-width="0" stroke-linejoin="round"/><polygon points="94.4,-130 90.9,-122 97.9,-122" fill="#1f2530" stroke="none" stroke-width="0" stroke-linejoin="round"/><text x="102.4" y="-59" font-size="16" text-anchor="start" fill="#1f2530">11 cm</text></svg>
:::

::: handskrift
typ: ma2a-cylinder
variant: handel
:::

::: textlosning
Vi använder formeln för cylinderns volym och räknar först ut radien:

$$
V = \pi \cdot r^2 \cdot h
$$

Höjden är 11 och volymen ska vara 400:

$$
\pi \cdot r^2 \cdot 11 = 400
$$

Vi dividerar båda led med $\pi \cdot 11$, så att $r^2$ står ensamt:

$$
\dfrac{\pi \cdot r^2 \cdot 11}{\boldsymbol{\pi \cdot} \mathbf{11}} = \dfrac{400}{\boldsymbol{\pi \cdot} \mathbf{11}}
$$

$$
r^2 = \dfrac{400}{\pi \cdot 11}
$$

$$
r^2 = 11{,}57\ldots
$$

Vi drar roten ur båda led:

$$
r = \pm\sqrt{11{,}57\ldots}
$$

En radie kan inte vara negativ, så vi väljer den positiva lösningen:

$$
r = 3{,}402\ldots
$$

Diametern är två radier:

$$
2 \cdot 3{,}402\ldots \approx 6{,}8
$$

**Svar:** 6,8 cm
:::
:::

::: variant hotell
**Ett hotell köper en rund badtunna. Den ska rymma 1,5 m³ vatten när vattnet är 0,9 m djupt. Hur stor blir badtunnans diameter? Svara med två värdesiffror.**

::: figur
<svg viewBox="-5 -145.7 224 169.7" width="266" height="202" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="En cylinder. Höjden är 0,9 m. Diametern är okänd."><path d="M0 -92.7 V0 A75 18 0 0 0 150 0 V-92.7 Z" fill="#b98a5e"/><path d="M18 -92.7 V11.7 L39 15.8 V-92.7 Z" fill="#ffffff" fill-opacity="0.45"/><path d="M123 -92.7 V13.8 L147.8 4.4 V-92.7 Z" fill="#1f2530" fill-opacity="0.1"/><path d="M0 -92.7 V0 A75 18 0 0 0 150 0 V-92.7" fill="none" stroke="#2b3a4a" stroke-width="2"/><ellipse cx="75" cy="-92.7" rx="75" ry="18" fill="#bfe0f5" stroke="#2b3a4a" stroke-width="2"/><line x1="6" y1="-123.7" x2="144" y2="-123.7" stroke="#1f2530" stroke-width="1.3"/><polygon points="0,-123.7 8,-120.2 8,-127.2" fill="#1f2530" stroke="none" stroke-width="0" stroke-linejoin="round"/><polygon points="150,-123.7 142,-127.2 142,-120.2" fill="#1f2530" stroke="none" stroke-width="0" stroke-linejoin="round"/><text x="75" y="-131.7" font-size="16" text-anchor="middle" fill="#1f2530">diameter</text><line x1="164" y1="-6" x2="164" y2="-86.7" stroke="#1f2530" stroke-width="1.3"/><polygon points="164,0 167.5,-8 160.5,-8" fill="#1f2530" stroke="none" stroke-width="0" stroke-linejoin="round"/><polygon points="164,-92.7 160.5,-84.7 167.5,-84.7" fill="#1f2530" stroke="none" stroke-width="0" stroke-linejoin="round"/><text x="172" y="-40.3" font-size="16" text-anchor="start" fill="#1f2530">0,9 m</text></svg>
:::

::: handskrift
typ: ma2a-cylinder
variant: hotell
:::

::: textlosning
Vi använder formeln för cylinderns volym och räknar först ut radien:

$$
V = \pi \cdot r^2 \cdot h
$$

Höjden är 0,9 och volymen ska vara 1,5:

$$
\pi \cdot r^2 \cdot 0{,}9 = 1{,}5
$$

Vi dividerar båda led med $\pi \cdot 0{,}9$, så att $r^2$ står ensamt:

$$
\dfrac{\pi \cdot r^2 \cdot 0{,}9}{\boldsymbol{\pi \cdot} \mathbf{0{,}9}} = \dfrac{1{,}5}{\boldsymbol{\pi \cdot} \mathbf{0{,}9}}
$$

$$
r^2 = \dfrac{1{,}5}{\pi \cdot 0{,}9}
$$

$$
r^2 = 0{,}5305\ldots
$$

Vi drar roten ur båda led:

$$
r = \pm\sqrt{0{,}5305\ldots}
$$

En radie kan inte vara negativ, så vi väljer den positiva lösningen:

$$
r = 0{,}7283\ldots
$$

Diametern är två radier:

$$
2 \cdot 0{,}7283\ldots \approx 1{,}5
$$

**Svar:** 1,5 m
:::
:::

::: variant industri
**En fabrik behöver en rund tank. Tanken ska rymma 6 m³ och vara 2,5 m hög. Hur stor blir tankens diameter? Svara med två värdesiffror.**

::: figur
<svg viewBox="-5 -177.7 164.9 196.5" width="196" height="233" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="En cylinder. Höjden är 2,5 m. Diametern är okänd."><path d="M0 -130 V0 A45.5 12.7 0 0 0 90.9 0 V-130 Z" fill="#b9c6d3"/><path d="M10.9 -130 V8.3 L23.6 11.2 V-130 Z" fill="#ffffff" fill-opacity="0.45"/><path d="M74.5 -130 V9.8 L89.5 3.1 V-130 Z" fill="#1f2530" fill-opacity="0.1"/><path d="M0 -130 V0 A45.5 12.7 0 0 0 90.9 0 V-130" fill="none" stroke="#2b3a4a" stroke-width="2"/><ellipse cx="45.5" cy="-130" rx="45.5" ry="12.7" fill="#dde5ec" stroke="#2b3a4a" stroke-width="2"/><line x1="6" y1="-155.7" x2="84.9" y2="-155.7" stroke="#1f2530" stroke-width="1.3"/><polygon points="0,-155.7 8,-152.2 8,-159.2" fill="#1f2530" stroke="none" stroke-width="0" stroke-linejoin="round"/><polygon points="90.9,-155.7 82.9,-159.2 82.9,-152.2" fill="#1f2530" stroke="none" stroke-width="0" stroke-linejoin="round"/><text x="45.5" y="-163.7" font-size="16" text-anchor="middle" fill="#1f2530">diameter</text><line x1="104.9" y1="-6" x2="104.9" y2="-124" stroke="#1f2530" stroke-width="1.3"/><polygon points="104.9,0 108.4,-8 101.4,-8" fill="#1f2530" stroke="none" stroke-width="0" stroke-linejoin="round"/><polygon points="104.9,-130 101.4,-122 108.4,-122" fill="#1f2530" stroke="none" stroke-width="0" stroke-linejoin="round"/><text x="112.9" y="-59" font-size="16" text-anchor="start" fill="#1f2530">2,5 m</text></svg>
:::

::: handskrift
typ: ma2a-cylinder
variant: industri
:::

::: textlosning
Vi använder formeln för cylinderns volym och räknar först ut radien:

$$
V = \pi \cdot r^2 \cdot h
$$

Höjden är 2,5 och volymen ska vara 6:

$$
\pi \cdot r^2 \cdot 2{,}5 = 6
$$

Vi dividerar båda led med $\pi \cdot 2{,}5$, så att $r^2$ står ensamt:

$$
\dfrac{\pi \cdot r^2 \cdot 2{,}5}{\boldsymbol{\pi \cdot} \mathbf{2{,}5}} = \dfrac{6}{\boldsymbol{\pi \cdot} \mathbf{2{,}5}}
$$

$$
r^2 = \dfrac{6}{\pi \cdot 2{,}5}
$$

$$
r^2 = 0{,}7639\ldots
$$

Vi drar roten ur båda led:

$$
r = \pm\sqrt{0{,}7639\ldots}
$$

En radie kan inte vara negativ, så vi väljer den positiva lösningen:

$$
r = 0{,}8740\ldots
$$

Diametern är två radier:

$$
2 \cdot 0{,}8740\ldots \approx 1{,}7
$$

**Svar:** 1,7 m
:::
:::

::: variant natur
**Ett runt vattenkar ska stå i en hage. Karet ska rymma 0,6 m³ och vara 0,5 m högt. Hur stor blir karets diameter? Svara med två värdesiffror.**

::: figur
<svg viewBox="-5 -113.7 224 137.7" width="266" height="164" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="En cylinder. Höjden är 0,5 m. Diametern är okänd."><path d="M0 -60.7 V0 A75 18 0 0 0 150 0 V-60.7 Z" fill="#9fb0bd"/><path d="M18 -60.7 V11.7 L39 15.8 V-60.7 Z" fill="#ffffff" fill-opacity="0.45"/><path d="M123 -60.7 V13.8 L147.8 4.4 V-60.7 Z" fill="#1f2530" fill-opacity="0.1"/><path d="M0 -60.7 V0 A75 18 0 0 0 150 0 V-60.7" fill="none" stroke="#2b3a4a" stroke-width="2"/><ellipse cx="75" cy="-60.7" rx="75" ry="18" fill="#bfe0f5" stroke="#2b3a4a" stroke-width="2"/><line x1="6" y1="-91.7" x2="144" y2="-91.7" stroke="#1f2530" stroke-width="1.3"/><polygon points="0,-91.7 8,-88.2 8,-95.2" fill="#1f2530" stroke="none" stroke-width="0" stroke-linejoin="round"/><polygon points="150,-91.7 142,-95.2 142,-88.2" fill="#1f2530" stroke="none" stroke-width="0" stroke-linejoin="round"/><text x="75" y="-99.7" font-size="16" text-anchor="middle" fill="#1f2530">diameter</text><line x1="164" y1="-6" x2="164" y2="-54.7" stroke="#1f2530" stroke-width="1.3"/><polygon points="164,0 167.5,-8 160.5,-8" fill="#1f2530" stroke="none" stroke-width="0" stroke-linejoin="round"/><polygon points="164,-60.7 160.5,-52.7 167.5,-52.7" fill="#1f2530" stroke="none" stroke-width="0" stroke-linejoin="round"/><text x="172" y="-24.3" font-size="16" text-anchor="start" fill="#1f2530">0,5 m</text></svg>
:::

::: handskrift
typ: ma2a-cylinder
variant: natur
:::

::: textlosning
Vi använder formeln för cylinderns volym och räknar först ut radien:

$$
V = \pi \cdot r^2 \cdot h
$$

Höjden är 0,5 och volymen ska vara 0,6:

$$
\pi \cdot r^2 \cdot 0{,}5 = 0{,}6
$$

Vi dividerar båda led med $\pi \cdot 0{,}5$, så att $r^2$ står ensamt:

$$
\dfrac{\pi \cdot r^2 \cdot 0{,}5}{\boldsymbol{\pi \cdot} \mathbf{0{,}5}} = \dfrac{0{,}6}{\boldsymbol{\pi \cdot} \mathbf{0{,}5}}
$$

$$
r^2 = \dfrac{0{,}6}{\pi \cdot 0{,}5}
$$

$$
r^2 = 0{,}3819\ldots
$$

Vi drar roten ur båda led:

$$
r = \pm\sqrt{0{,}3819\ldots}
$$

En radie kan inte vara negativ, så vi väljer den positiva lösningen:

$$
r = 0{,}6180\ldots
$$

Diametern är två radier:

$$
2 \cdot 0{,}6180\ldots \approx 1{,}2
$$

**Svar:** 1,2 m
:::
:::

::: variant restaurang
**En gryta är en cylinder. Den ska rymma 10 liter, alltså 10 000 cm³, och vara 20 cm hög. Hur stor blir grytans diameter? Svara med två värdesiffror.**

::: figur
<svg viewBox="-5 -171.9 224 195.9" width="266" height="233" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="En cylinder. Höjden är 20 cm. Diametern är okänd."><path d="M0 -118.9 V0 A75 18 0 0 0 150 0 V-118.9 Z" fill="#b9c6d3"/><path d="M18 -118.9 V11.7 L39 15.8 V-118.9 Z" fill="#ffffff" fill-opacity="0.45"/><path d="M123 -118.9 V13.8 L147.8 4.4 V-118.9 Z" fill="#1f2530" fill-opacity="0.1"/><path d="M0 -118.9 V0 A75 18 0 0 0 150 0 V-118.9" fill="none" stroke="#2b3a4a" stroke-width="2"/><ellipse cx="75" cy="-118.9" rx="75" ry="18" fill="#dde5ec" stroke="#2b3a4a" stroke-width="2"/><line x1="6" y1="-149.9" x2="144" y2="-149.9" stroke="#1f2530" stroke-width="1.3"/><polygon points="0,-149.9 8,-146.4 8,-153.4" fill="#1f2530" stroke="none" stroke-width="0" stroke-linejoin="round"/><polygon points="150,-149.9 142,-153.4 142,-146.4" fill="#1f2530" stroke="none" stroke-width="0" stroke-linejoin="round"/><text x="75" y="-157.9" font-size="16" text-anchor="middle" fill="#1f2530">diameter</text><line x1="164" y1="-6" x2="164" y2="-112.9" stroke="#1f2530" stroke-width="1.3"/><polygon points="164,0 167.5,-8 160.5,-8" fill="#1f2530" stroke="none" stroke-width="0" stroke-linejoin="round"/><polygon points="164,-118.9 160.5,-110.9 167.5,-110.9" fill="#1f2530" stroke="none" stroke-width="0" stroke-linejoin="round"/><text x="172" y="-53.4" font-size="16" text-anchor="start" fill="#1f2530">20 cm</text></svg>
:::

::: handskrift
typ: ma2a-cylinder
variant: restaurang
:::

::: textlosning
Vi använder formeln för cylinderns volym och räknar först ut radien:

$$
V = \pi \cdot r^2 \cdot h
$$

Höjden är 20 och volymen ska vara 10 000:

$$
\pi \cdot r^2 \cdot 20 = 10\,000
$$

Vi dividerar båda led med $\pi \cdot 20$, så att $r^2$ står ensamt:

$$
\dfrac{\pi \cdot r^2 \cdot 20}{\boldsymbol{\pi \cdot} \mathbf{20}} = \dfrac{10\,000}{\boldsymbol{\pi \cdot} \mathbf{20}}
$$

$$
r^2 = \dfrac{10\,000}{\pi \cdot 20}
$$

$$
r^2 = 159{,}1\ldots
$$

Vi drar roten ur båda led:

$$
r = \pm\sqrt{159{,}1\ldots}
$$

En radie kan inte vara negativ, så vi väljer den positiva lösningen:

$$
r = 12{,}61\ldots
$$

Diametern är två radier:

$$
2 \cdot 12{,}61\ldots \approx 25
$$

**Svar:** 25 cm
:::
:::

::: variant vvs
**En varmvattenberedare är en cylinder. Den ska rymma 300 liter, alltså 300 dm³, och vara 15 dm hög. Hur stor blir beredarens diameter? Svara med två värdesiffror.**

::: figur
<svg viewBox="-16.1 -171.1 128.9 183.2" width="153" height="218" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="En cylinder. Höjden är 15 dm. Diametern är okänd."><path d="M0 -130 V0 A21.9 6.1 0 0 0 43.7 0 V-130 Z" fill="#e3e7ea"/><path d="M5.2 -130 V4 L11.4 5.4 V-130 Z" fill="#ffffff" fill-opacity="0.45"/><path d="M35.9 -130 V4.7 L43.1 1.5 V-130 Z" fill="#1f2530" fill-opacity="0.1"/><path d="M0 -130 V0 A21.9 6.1 0 0 0 43.7 0 V-130" fill="none" stroke="#2b3a4a" stroke-width="2"/><ellipse cx="21.9" cy="-130" rx="21.9" ry="6.1" fill="#f7f9fa" stroke="#2b3a4a" stroke-width="2"/><line x1="6" y1="-149.1" x2="37.7" y2="-149.1" stroke="#1f2530" stroke-width="1.3"/><polygon points="0,-149.1 8,-145.6 8,-152.6" fill="#1f2530" stroke="none" stroke-width="0" stroke-linejoin="round"/><polygon points="43.7,-149.1 35.7,-152.6 35.7,-145.6" fill="#1f2530" stroke="none" stroke-width="0" stroke-linejoin="round"/><text x="21.9" y="-157.1" font-size="16" text-anchor="middle" fill="#1f2530">diameter</text><line x1="57.7" y1="-6" x2="57.7" y2="-124" stroke="#1f2530" stroke-width="1.3"/><polygon points="57.7,0 61.2,-8 54.2,-8" fill="#1f2530" stroke="none" stroke-width="0" stroke-linejoin="round"/><polygon points="57.7,-130 54.2,-122 61.2,-122" fill="#1f2530" stroke="none" stroke-width="0" stroke-linejoin="round"/><text x="65.7" y="-59" font-size="16" text-anchor="start" fill="#1f2530">15 dm</text></svg>
:::

::: handskrift
typ: ma2a-cylinder
variant: vvs
:::

::: textlosning
Vi använder formeln för cylinderns volym och räknar först ut radien:

$$
V = \pi \cdot r^2 \cdot h
$$

Höjden är 15 och volymen ska vara 300:

$$
\pi \cdot r^2 \cdot 15 = 300
$$

Vi dividerar båda led med $\pi \cdot 15$, så att $r^2$ står ensamt:

$$
\dfrac{\pi \cdot r^2 \cdot 15}{\boldsymbol{\pi \cdot} \mathbf{15}} = \dfrac{300}{\boldsymbol{\pi \cdot} \mathbf{15}}
$$

$$
r^2 = \dfrac{300}{\pi \cdot 15}
$$

$$
r^2 = 6{,}366\ldots
$$

Vi drar roten ur båda led:

$$
r = \pm\sqrt{6{,}366\ldots}
$$

En radie kan inte vara negativ, så vi väljer den positiva lösningen:

$$
r = 2{,}523\ldots
$$

Diametern är två radier:

$$
2 \cdot 2{,}523\ldots \approx 5{,}0
$$

**Svar:** 5,0 dm
:::
:::

::: variant vard
**En spruta är en smal cylinder. Den ska rymma 20 ml, alltså 20 cm³, och cylindern ska vara 7 cm lång. Hur stor blir sprutans diameter? Svara med två värdesiffror.**

::: figur
<svg viewBox="-20.3 -170 116.1 180.9" width="138" height="215" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="En cylinder. Höjden är 7 cm. Diametern är okänd."><path d="M0 -130 V0 A17.7 5 0 0 0 35.4 0 V-130 Z" fill="#d7e9f7"/><path d="M4.3 -130 V3.2 L9.2 4.4 V-130 Z" fill="#ffffff" fill-opacity="0.45"/><path d="M29 -130 V3.8 L34.9 1.2 V-130 Z" fill="#1f2530" fill-opacity="0.1"/><path d="M0 -130 V0 A17.7 5 0 0 0 35.4 0 V-130" fill="none" stroke="#2b3a4a" stroke-width="2"/><ellipse cx="17.7" cy="-130" rx="17.7" ry="5" fill="#f1f8fd" stroke="#2b3a4a" stroke-width="2"/><line x1="6" y1="-148" x2="29.4" y2="-148" stroke="#1f2530" stroke-width="1.3"/><polygon points="0,-148 8,-144.5 8,-151.5" fill="#1f2530" stroke="none" stroke-width="0" stroke-linejoin="round"/><polygon points="35.4,-148 27.4,-151.5 27.4,-144.5" fill="#1f2530" stroke="none" stroke-width="0" stroke-linejoin="round"/><text x="17.7" y="-156" font-size="16" text-anchor="middle" fill="#1f2530">diameter</text><line x1="49.4" y1="-6" x2="49.4" y2="-124" stroke="#1f2530" stroke-width="1.3"/><polygon points="49.4,0 52.9,-8 45.9,-8" fill="#1f2530" stroke="none" stroke-width="0" stroke-linejoin="round"/><polygon points="49.4,-130 45.9,-122 52.9,-122" fill="#1f2530" stroke="none" stroke-width="0" stroke-linejoin="round"/><text x="57.4" y="-59" font-size="16" text-anchor="start" fill="#1f2530">7 cm</text></svg>
:::

::: handskrift
typ: ma2a-cylinder
variant: vard
:::

::: textlosning
Vi använder formeln för cylinderns volym och räknar först ut radien:

$$
V = \pi \cdot r^2 \cdot h
$$

Höjden är 7 och volymen ska vara 20:

$$
\pi \cdot r^2 \cdot 7 = 20
$$

Vi dividerar båda led med $\pi \cdot 7$, så att $r^2$ står ensamt:

$$
\dfrac{\pi \cdot r^2 \cdot 7}{\boldsymbol{\pi \cdot} \mathbf{7}} = \dfrac{20}{\boldsymbol{\pi \cdot} \mathbf{7}}
$$

$$
r^2 = \dfrac{20}{\pi \cdot 7}
$$

$$
r^2 = 0{,}9094\ldots
$$

Vi drar roten ur båda led:

$$
r = \pm\sqrt{0{,}9094\ldots}
$$

En radie kan inte vara negativ, så vi väljer den positiva lösningen:

$$
r = 0{,}9536\ldots
$$

Diametern är två radier:

$$
2 \cdot 0{,}9536\ldots \approx 1{,}9
$$

**Svar:** 1,9 cm
:::
:::
:::

## Vilken sorts ekvation blir det?

Det beror på hur många gånger $x$ multipliceras med sig självt:

- **Ett** okänt mått ger bara $x$, till exempel $3x = 12$. Dividera.
- **Två** okända mått gånger varandra ger $x^2$. Finns inget $x$ utan exponent drar du roten ur.
- **Tre** okända mått gånger varandra ger $x^3$. Dra tredjeroten ur.
- **Både $x^2$ och $x$** i samma ekvation: använd *pq*-formeln.

::: exempel "Exempel 3 — Radien i ett klot (Mellan)"
hjälpmedel: räknare
**Ett klotformat ljus gjuts av 300 cm³ stearin. Hur stor blir ljusets radie? Svara med två värdesiffror.**

::: figur
<svg viewBox="-68 -103 136 176" width="162" height="209" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="Ett klotformat ljus. Radien r går från mitten till kanten."><ellipse cx="0" cy="63" rx="46" ry="7" fill="#1f2530" fill-opacity="0.12"/><circle cx="0" cy="0" r="62" fill="#f1dcb4" stroke="#2b3a4a" stroke-width="2"/><path d="M-44 -26 Q-34 -43 -14 -49" fill="none" stroke="#fff8e8" stroke-width="7" stroke-linecap="round"/><path d="M0 -62 C1 -68 -1 -72 0 -77" fill="none" stroke="#2b3a4a" stroke-width="2.4"/><path d="M0 -98 C8 -87 8 -76 0 -73 C-8 -76 -8 -87 0 -98 Z" fill="#f2a33a"/><line x1="0" y1="0" x2="62" y2="0" stroke="#1f2530" stroke-width="1.6"/><circle cx="0" cy="0" r="2.8" fill="#1f2530"/><text x="31" y="-8" font-size="16" text-anchor="middle" fill="#1f2530"><tspan font-style="italic">r</tspan></text></svg>
:::

::: handskrift
typ: ma2a-klot
:::

::: textlosning
Vi använder formeln för klotets volym:

$$
V = \dfrac{4 \cdot \pi \cdot r^3}{3}
$$

Volymen ska vara 300:

$$
\dfrac{4 \cdot \pi \cdot r^3}{3} = 300
$$

Vi multiplicerar båda led med 3:

$$
\dfrac{4 \cdot \pi \cdot r^3}{3} \mathbin{\boldsymbol{\cdot}} \mathbf{3} = 300 \mathbin{\boldsymbol{\cdot}} \mathbf{3}
$$

$$
4 \cdot \pi \cdot r^3 = 900
$$

Vi dividerar båda led med $4 \cdot \pi$:

$$
\dfrac{4 \cdot \pi \cdot r^3}{\mathbf{4} \boldsymbol{\cdot \pi}} = \dfrac{900}{\mathbf{4} \boldsymbol{\cdot \pi}}
$$

$$
r^3 = \dfrac{900}{4 \cdot \pi}
$$

$$
r^3 = 71{,}61\ldots
$$

Vi drar tredjeroten ur båda led. Exponenten 3 är udda, så det finns bara en lösning:

$$
r = \sqrt[\scriptstyle 3]{71{,}61\ldots}
$$

$$
r = 4{,}152\ldots \approx 4{,}2
$$

På räknaren kan du skriva `(900/(4π))^(1/3)`.

**Svar:** 4,2 cm
:::
:::

I nästa exempel består ytan av två delar. Då får vi både $x^2$ och $x$ i ekvationen.

::: exempel "Exempel 4 — En husgavel (Avancerad)"
hjälpmedel: utan
**Figuren visar en gavel. Väggarna är 3 m höga. Taket når $0{,}5x$ meter högre än väggarna, där $x$ är husets bredd i meter. Gavelns area är 40 m². Hur brett är huset?**

::: figur
<svg viewBox="-13 -160 246 196" width="292" height="233" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="En husgavel. Nederst en rektangel med bredden x och höjden 3 m. Ovanpå en triangel med höjden 0,5x."><polygon points="0,0 176,0 176,-66 88,-154 0,-66" fill="#e9b59a" stroke="#2b3a4a" stroke-width="2.2" stroke-linejoin="round"/><line x1="1" y1="-11" x2="175" y2="-11" stroke="#c98c6d" stroke-width="0.7"/><line x1="1" y1="-22" x2="175" y2="-22" stroke="#c98c6d" stroke-width="0.7"/><line x1="1" y1="-33" x2="175" y2="-33" stroke="#c98c6d" stroke-width="0.7"/><line x1="1" y1="-44" x2="175" y2="-44" stroke="#c98c6d" stroke-width="0.7"/><line x1="1" y1="-55" x2="175" y2="-55" stroke="#c98c6d" stroke-width="0.7"/><polygon points="24,0 54,0 54,-46 24,-46" fill="#6d4a37" stroke="#2b3a4a" stroke-width="1.6" stroke-linejoin="round"/><circle cx="48" cy="-22" r="2" fill="#f1dcb4"/><polygon points="112,-22 150,-22 150,-48 112,-48" fill="#d7e9f7" stroke="#2b3a4a" stroke-width="1.6" stroke-linejoin="round"/><line x1="131" y1="-22" x2="131" y2="-48" stroke="#2b3a4a" stroke-width="1.4"/><polyline points="-9,-57 88,-154 185,-57" fill="none" stroke="#4b3328" stroke-width="5" stroke-linejoin="round"/><line x1="0" y1="-66" x2="176" y2="-66" stroke="#2b3a4a" stroke-width="1.4" stroke-dasharray="5 4"/><line x1="88" y1="-66" x2="88" y2="-151" stroke="#2b3a4a" stroke-width="1.4" stroke-dasharray="5 4"/><polyline points="88,-75 97,-75 97,-66" fill="none" stroke="#2b3a4a" stroke-width="1.2"/><line x1="6" y1="13" x2="170" y2="13" stroke="#1f2530" stroke-width="1.3"/><polygon points="0,13 8,16.5 8,9.5" fill="#1f2530" stroke="none" stroke-width="0" stroke-linejoin="round"/><polygon points="176,13 168,9.5 168,16.5" fill="#1f2530" stroke="none" stroke-width="0" stroke-linejoin="round"/><text x="88" y="31" font-size="16" text-anchor="middle" fill="#1f2530"><tspan font-style="italic">x</tspan></text><line x1="192" y1="-6" x2="192" y2="-60" stroke="#1f2530" stroke-width="1.3"/><polygon points="192,0 195.5,-8 188.5,-8" fill="#1f2530" stroke="none" stroke-width="0" stroke-linejoin="round"/><polygon points="192,-66 188.5,-58 195.5,-58" fill="#1f2530" stroke="none" stroke-width="0" stroke-linejoin="round"/><text x="200" y="-27" font-size="16" text-anchor="start" fill="#1f2530">3 m</text><text x="95" y="-92" font-size="16" text-anchor="start" fill="#1f2530">0,5<tspan font-style="italic">x</tspan></text></svg>
:::

::: handskrift
typ: ma2a-gavel
:::

::: textlosning
Gaveln är en rektangel och en triangel. Rektangelns area är

$$
x \cdot 3 = 3x
$$

Triangelns bas är $x$ och höjden är $0{,}5x$. Dess area är

$$
\dfrac{x \cdot 0{,}5x}{2} = \dfrac{0{,}5x^2}{2} = 0{,}25x^2
$$

Tillsammans är areorna 40 m²:

$$
0{,}25x^2 + 3x = 40
$$

Vi multiplicerar båda led med 4, så att $x^2$ står utan tal framför:

$$
\mathbf{4} \mathbin{\boldsymbol{\cdot}} (0{,}25x^2 + 3x) = \mathbf{4} \mathbin{\boldsymbol{\cdot}} 40
$$

$$
x^2 + 12x = 160
$$

Vi subtraherar 160 i båda led, så att högerledet blir 0:

$$
x^2 + 12x \mathbin{\mathbf{-}} \mathbf{160} = 160 \mathbin{\mathbf{-}} \mathbf{160}
$$

$$
x^2 + 12x - 160 = 0
$$

Här är $p = 12$ och $q = -160$. Vi sätter in dem i *pq*-formeln:

$$
x = -\dfrac{p}{2} \pm \sqrt{\left(\frac{p}{2}\right)^2 - q}
$$

$$
x = -\dfrac{12}{2} \pm \sqrt{\left(\frac{12}{2}\right)^2 - (-160)}
$$

$$
x = -6 \pm \sqrt{36 + 160}
$$

$$
x = -6 \pm \sqrt{196}
$$

$$
x = -6 \pm 14
$$

$$
x_1 = -6 + 14 = 8
$$

$$
x_2 = -6 - 14 = -20
$$

En bredd kan inte vara negativ, så $x = -20$ passar inte.

Kontroll: rektangeln är $8 \cdot 3 = 24$ m² och triangeln $\dfrac{8 \cdot 4}{2} = 16$ m². Tillsammans är det 40 m².

**Svar:** 8 m
:::
:::

::: sammanfattning "Sammanfattning"
::: sampunkt "Från formel till ekvation"
- Rita, och kalla det okända måttet $x$.
- Skriv arean eller volymen med $x$.
- Sätt den lika med det värde du vet.
:::

::: sampunkt "Volymer"
- Rätblock, cylinder, tält: basytans area gånger höjden.
- Cylinder: $V = \pi \cdot r^2 \cdot h$
- Klot: $V = \dfrac{4 \cdot \pi \cdot r^3}{3}$
:::

::: sampunkt "Lös ekvationen"
- Bara $x^2$: dra roten ur.
- Bara $x^3$: dra tredjeroten ur.
- Både $x^2$ och $x$: *pq*-formeln.
- Stryk negativa längder.
:::

::: sampunkt "Enheter"
- Samma längdenhet överallt.
- 1 cm³ är 1 ml.
- 1 dm³ är 1 liter.
- 1 m³ är 1 000 liter.
:::
:::
