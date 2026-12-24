---
id: ma1c-6.2
title: Sinus och cosinus
course: Matematik nivå 1c
chapter: Trigonometri
chapterNumber: 6
section: '6.2'
---

# Sinus och cosinus

Hela genomgången finns också som film, där begreppen och formlerna förklaras steg för steg.

::: video
ankare: genomgang-film
titel: Genomgång: Sinus och cosinus
youtube: Tn_UmbBmq78
:::

Kom ihåg från förra genomgången:

::: formel "Trigonometriska funktioner"
::: figur
<svg viewBox="8 4 234 132" width="296" height="167" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="En rätvinklig triangel med den lodräta kateten a, den vågräta kateten b, hypotenusan c och vinkeln v nere till höger."><polygon points="34,12 34,112 234,112" fill="#cfe3f2" stroke="#1f2530" stroke-width="1.5" stroke-linejoin="round"/><polyline points="46,112 46,100 34,100" fill="none" stroke="#1f2530" stroke-width="1.2"/><path d="M204,112 A30,30 0 0 1 207.2,98.6" fill="none" stroke="#1f2530" stroke-width="1.3"/><text x="189.1" y="105.6" font-size="15" text-anchor="middle" fill="#1f2530"><tspan font-style="italic">v</tspan></text><text x="24" y="66" font-size="15" text-anchor="end" fill="#1f2530"><tspan font-style="italic">a</tspan></text><text x="134" y="130" font-size="15" text-anchor="middle" fill="#1f2530"><tspan font-style="italic">b</tspan></text><text x="140" y="54" font-size="15" fill="#1f2530"><tspan font-style="italic">c</tspan></text></svg>
:::

$$
\tan v = \frac{\text{motstående katet}}{\text{närliggande katet}} = \frac{a}{b}
$$

$$
\sin v = \frac{\text{motstående katet}}{\text{hypotenusa}} = \frac{a}{c}
$$

$$
\cos v = \frac{\text{närliggande katet}}{\text{hypotenusa}} = \frac{b}{c}
$$
:::

Hypotenusan är alltid längre än kateterna. När vi beräknar $\sin v$ och
$\cos v$ dividerar vi alltså en kortare sida med en längre, och därför är
värdena alltid mindre än 1.

::: tips "Geometriska begrepp"
Sidorna i en triangel är sträckor. Här är fyra begrepp som är bra att kunna
skilja på. En streckad ände betyder att linjen eller strålen fortsätter.

::: rutnat
::: figur
<svg viewBox="4 8 192 82" width="278" height="119" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="En rak linje genom punkterna A och B. Den är streckad i båda ändar, eftersom den fortsätter åt båda hållen."><line x1="36" y1="75.6" x2="10" y2="86" stroke="#1f2530" stroke-width="2" stroke-dasharray="5 4"/><line x1="36" y1="75.6" x2="164" y2="24.4" stroke="#1f2530" stroke-width="2"/><line x1="164" y1="24.4" x2="190" y2="14" stroke="#1f2530" stroke-width="2" stroke-dasharray="5 4"/><circle cx="66" cy="63.6" r="3.6" fill="#1f5fa8"/><text x="61" y="54.6" font-size="13" text-anchor="middle" fill="#1f2530">A</text><circle cx="134" cy="36.4" r="3.6" fill="#1f5fa8"/><text x="129" y="27.4" font-size="13" text-anchor="middle" fill="#1f2530">B</text></svg>

**Linje:** är rak och saknar ändpunkter. Den fortsätter oändligt långt åt båda hållen.
:::

::: figur
<svg viewBox="10 8 186 82" width="270" height="119" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="En stråle som börjar i punkten A och går genom punkten B. Den är streckad i den ände där den fortsätter."><line x1="24" y1="80.4" x2="164" y2="24.4" stroke="#1f2530" stroke-width="2"/><line x1="164" y1="24.4" x2="190" y2="14" stroke="#1f2530" stroke-width="2" stroke-dasharray="5 4"/><circle cx="24" cy="80.4" r="3.6" fill="#1f5fa8"/><text x="19" y="71.4" font-size="13" text-anchor="middle" fill="#1f2530">A</text><circle cx="114" cy="44.4" r="3.6" fill="#1f5fa8"/><text x="109" y="35.4" font-size="13" text-anchor="middle" fill="#1f2530">B</text></svg>

**Stråle:** börjar i en punkt och fortsätter oändligt långt åt ett håll.
:::

::: figur
<svg viewBox="16 2 156 84" width="226" height="122" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="En sträcka med ändpunkterna A och B."><line x1="30" y1="78" x2="160" y2="26" stroke="#1f2530" stroke-width="2"/><circle cx="30" cy="78" r="3.6" fill="#1f5fa8"/><text x="25" y="69" font-size="13" text-anchor="middle" fill="#1f2530">A</text><circle cx="160" cy="26" r="3.6" fill="#1f5fa8"/><text x="155" y="17" font-size="13" text-anchor="middle" fill="#1f2530">B</text></svg>

**Sträcka:** den raka vägen mellan två ändpunkter. Den har en bestämd längd.
:::

::: figur
<svg viewBox="20 6 166 84" width="241" height="122" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="En vinkel som delas mitt itu av en blå bisektris. De två halva vinklarna är lika stora."><path d="M66,86 A38,38 0 0 0 62.2,69.3" fill="none" stroke="#1f2530" stroke-width="1.3"/><path d="M62.2,69.3 A38,38 0 0 0 51.4,56.1" fill="none" stroke="#1f2530" stroke-width="1.3"/><line x1="61.1" y1="78.4" x2="68.9" y2="76.6" stroke="#1f2530" stroke-width="1.3"/><line x1="54.4" y1="64.6" x2="60.6" y2="59.6" stroke="#1f2530" stroke-width="1.3"/><line x1="28" y1="86" x2="178" y2="86" stroke="#1f2530" stroke-width="2" stroke-linecap="round"/><line x1="28" y1="86" x2="87.1" y2="10.4" stroke="#1f2530" stroke-width="2" stroke-linecap="round"/><line x1="28" y1="86" x2="141.2" y2="30.8" stroke="#1f5fa8" stroke-width="2.4" stroke-linecap="round"/><line x1="141.2" y1="30.8" x2="166.4" y2="18.5" stroke="#1f5fa8" stroke-width="2.4" stroke-dasharray="5 4"/></svg>

**Bisektris:** en stråle som delar en vinkel i två lika stora vinklar.
:::
:::
:::

::: exempel "Exempel 1 — Sinus och cosinus ur sidorna (Grund)"
hjälpmedel: utan
**Beräkna för triangeln nedan<br>a) sin $u$&emsp;&emsp;b) cos $u$&emsp;&emsp;c) sin $v$&emsp;&emsp;d) cos $v$**

::: figur
<svg viewBox="34 22 226 152" width="330" height="222" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="En rätvinklig triangel med kateterna 3 och 4 centimeter och hypotenusan 5 centimeter. Vinkeln u ligger överst och vinkeln v nere till höger."><polygon points="90,30 90,150 250,150" fill="#cfe3f2" stroke="#1f2530" stroke-width="1.5" stroke-linejoin="round"/><polyline points="90.0,138.0 102.0,138.0 102.0,150.0" fill="none" stroke="#1f2530" stroke-width="1.2"/><path d="M106.0,42.0 A20,20 0 0 1 90.0,50.0" fill="none" stroke="#1f2530" stroke-width="1.3"/><path d="M228.0,150.0 A22,22 0 0 1 232.4,136.8" fill="none" stroke="#1f2530" stroke-width="1.3"/><text x="104" y="58" font-size="13" fill="#1f2530"><tspan font-style="italic">u</tspan></text><text x="212" y="142" font-size="13" text-anchor="end" fill="#1f2530"><tspan font-style="italic">v</tspan></text><text x="78" y="95" font-size="13" text-anchor="end" fill="#1f2530">3 cm</text><text x="170" y="168" font-size="13" text-anchor="middle" fill="#1f2530">4 cm</text><text x="182" y="80" font-size="13" fill="#1f2530">5 cm</text></svg>
:::

::: handskrift
typ: sincossidor
:::

::: textlosning
**a)** Vi ska titta på förhållandet mellan motstående katet till vinkeln
$u$ och hypotenusan:

$$
\sin u = \frac{\text{motstående katet}}{\text{hypotenusa}} = \frac{4}{5} = 0{,}8
$$

**Svar:** $\dfrac{4}{5}$ eller 0,8

**b)** Närliggande katet till $u$ genom hypotenusan:

$$
\cos u = \frac{\text{närliggande katet}}{\text{hypotenusa}} = \frac{3}{5} = 0{,}6
$$

**Svar:** $\dfrac{3}{5}$ eller 0,6

**c)** Motstående katet till $v$ genom hypotenusan:

$$
\sin v = \frac{\text{motstående katet}}{\text{hypotenusa}} = \frac{3}{5} = 0{,}6
$$

**Svar:** $\dfrac{3}{5}$ eller 0,6

**d)** Närliggande katet till $v$ genom hypotenusan:

$$
\cos v = \frac{\text{närliggande katet}}{\text{hypotenusa}} = \frac{4}{5} = 0{,}8
$$

**Svar:** $\dfrac{4}{5}$ eller 0,8
:::
:::

::: exempel "Exempel 2 — Bestäm hypotenusan (Mellan)"
hjälpmedel: räknare
**Bestäm längden av sidan $a$. Figuren är inte skalenlig.**

::: figur
<svg class="dia-bred" viewBox="22 20 280 160" width="380" height="217" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="En rätvinklig triangel med den lodräta kateten 6,1 centimeter, vinkeln 41 grader nere till höger och den okända hypotenusan a."><polygon points="80,28 80,160 290,160" fill="#cfe3f2" stroke="#1f2530" stroke-width="1.5" stroke-linejoin="round"/><polyline points="80.0,148.0 92.0,148.0 92.0,160.0" fill="none" stroke="#1f2530" stroke-width="1.2"/><path d="M264.0,160.0 A26,26 0 0 1 268.0,146.2" fill="none" stroke="#1f2530" stroke-width="1.3"/><text x="244" y="152" font-size="12" text-anchor="end" fill="#1f2530">41°</text><text x="68" y="100" font-size="13" text-anchor="end" fill="#1f2530">6,1 cm</text><text x="192" y="82" font-size="14" fill="#1f2530"><tspan font-style="italic">a</tspan></text></svg><svg class="dia-smal" viewBox="4 20 298 160" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="En rätvinklig triangel med den lodräta kateten 6,1 centimeter, vinkeln 41 grader nere till höger och den okända hypotenusan a." style="max-width:400px;width:100%;height:auto;display:none"><polygon points="80,28 80,160 290,160" fill="#cfe3f2" stroke="#1f2530" stroke-width="1.5" stroke-linejoin="round"/><polyline points="80.0,148.0 92.0,148.0 92.0,160.0" fill="none" stroke="#1f2530" stroke-width="1.2"/><path d="M264.0,160.0 A26,26 0 0 1 268.0,146.2" fill="none" stroke="#1f2530" stroke-width="1.3"/><text x="244" y="154.6" font-size="19.2" text-anchor="end" fill="#1f2530">41°</text><text x="68" y="102.2" font-size="19.2" text-anchor="end" fill="#1f2530">6,1 cm</text><text x="192" y="83.9" font-size="19.2" fill="#1f2530"><tspan font-style="italic">a</tspan></text></svg>
:::

::: handskrift
typ: hypotenusan
:::

::: textlosning
Vi har en vinkel (41°) och dess *motstående katet*. Vi ska beräkna
*hypotenusan* $a$. Då behöver vi en trigonometrisk funktion som
innehåller motstående katet och hypotenusan. Vilken är det? Jo, sinus! Då
använder vi sinus för vinkeln:

$$
\sin 41\degree = \frac{6{,}1}{a}
$$

Nu står $a$ i nämnaren. Först multiplicerar vi båda led med $a$, så att
$a$ kommer upp ur nämnaren:

$$
a \cdot \sin 41\degree = 6{,}1
$$

Sedan dividerar vi båda led med $\sin 41\degree$:

$$
a = \frac{6{,}1}{\sin 41\degree} = 9{,}297\ldots \approx 9{,}3\ \mathrm{cm}
$$

**Svar:** 9,3 cm
:::
:::

::: exempel "Exempel 3 — Triangelns area (Mellan)"
hjälpmedel: räknare
**Beräkna arean av triangeln nedan.**

::: figur
<svg viewBox="58 14 186 178" width="272" height="260" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="En triangel utan rät vinkel. Sidan snett uppåt till höger är 14, basen är 12 och vinkeln mellan dem är 42 grader."><polygon points="95,22 70,165 230,165" fill="#cfe3f2" stroke="#1f2530" stroke-width="1.5" stroke-linejoin="round"/><path d="M204.0,165.0 A26,26 0 0 1 212.2,146.1" fill="none" stroke="#1f2530" stroke-width="1.3"/><text x="196" y="157" font-size="12" text-anchor="end" fill="#1f2530">42°</text><text x="172" y="86" font-size="13" fill="#1f2530">14</text><text x="150" y="183" font-size="13" text-anchor="middle" fill="#1f2530">12</text></svg>
:::

::: handskrift
typ: triangelarea
:::

::: textlosning
Arean av en triangel är

$$
A = \frac{\text{basen} \cdot \text{höjden}}{2} = \frac{b \cdot h}{2}
$$

Eftersom triangeln inte är rätvinklig är ingen av sidorna höjd mot en
annan sida. Vi behöver alltså beräkna höjden $h$. Vi väljer sidan 12 som bas och ritar
in höjden på triangeln:

::: figur
<svg viewBox="58 14 186 178" width="272" height="260" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="Samma triangel där höjden h är inritad som en streckad lodrät linje från toppen ner till basen."><polygon points="95,22 70,165 230,165" fill="#cfe3f2" stroke="#1f2530" stroke-width="1.5" stroke-linejoin="round"/><path d="M204.0,165.0 A26,26 0 0 1 212.2,146.1" fill="none" stroke="#1f2530" stroke-width="1.3"/><line x1="95" y1="22" x2="95" y2="165" stroke="#1f2530" stroke-width="1.4" stroke-dasharray="5 4"/><polyline points="95.0,155.0 105.0,155.0 105.0,165.0" fill="none" stroke="#1f2530" stroke-width="1.2"/><text x="196" y="157" font-size="12" text-anchor="end" fill="#1f2530">42°</text><text x="172" y="86" font-size="13" fill="#1f2530">14</text><text x="150" y="183" font-size="13" text-anchor="middle" fill="#1f2530">12</text><text x="104" y="100" font-size="13" fill="#1f2530"><tspan font-style="italic">h</tspan></text></svg>
:::

Vi har nu bildat en rätvinklig triangel där höjden $h$ är
*motstående katet* till vinkeln 42° och sidan 14 är *hypotenusan*. Vi använder sinus!

$$
\sin 42\degree = \frac{h}{14}
\qquad
h = 14 \cdot \sin 42\degree
$$

Vi har nu höjden! Insättning av $b = 12$ och $h = 14 \cdot \sin 42\degree$
i formeln för triangelarean $A = \dfrac{b \cdot h}{2}$ ger

$$
A = \frac{12 \cdot 14 \cdot \sin 42\degree}{2} = 56{,}206\ldots \approx 56\ \text{a.e. (areaenheter)}
$$

**Svar:** 56 a.e.
:::
:::

::: sammanfattning "Sammanfattning"

::: sampunkt "Formlerna"
- $\sin v
  = \dfrac{\text{motstående}}{\text{hypotenusa}}$
- $\cos v
  = \dfrac{\text{närliggande}}{\text{hypotenusa}}$
- $\tan v
  = \dfrac{\text{motstående}}{\text{närliggande}}$
:::

::: sampunkt "Sinus och cosinus är alltid mindre än 1"
- Hypotenusan är alltid längst, så du dividerar alltid med den längsta
  sidan.
- Får du ett sinus- eller cosinusvärde över 1 har du räknat fel.
- **Tangens** kan däremot bli hur stor som helst.
:::

::: sampunkt "De två spetsiga vinklarna hänger ihop"
- Det som är motstående för den ena vinkeln är närliggande för den andra.
- Därför är $\sin u = \cos v$ när $u$ och $v$ är de två spetsiga
  vinklarna i en rätvinklig triangel.

::: figur
<svg viewBox="4 12 186 108" width="221" height="128" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="En ratvinklig triangel med den lodrata kateten a, den vagrata kateten b och hypotenusan c. Vinkeln u ligger overst och vinkeln v nere till hoger. Kateten b ar motstaende for u och narliggande for v."><polygon points="24,96 184,96 24,20" fill="#cfe3f2" stroke="#1f2530" stroke-width="1.5" stroke-linejoin="round"/><polyline points="36,96 36,84 24,84" fill="none" stroke="#1f2530" stroke-width="1.2"/><path d="M158,96 A26,26 0 0 1 160.5,84.8" fill="none" stroke="#1f2530" stroke-width="1.3"/><text x="147.9" y="92.9" font-size="16" text-anchor="middle" fill="#1f2530"><tspan font-style="italic">v</tspan></text><path d="M24,40 A20,20 0 0 0 42.1,28.6" fill="none" stroke="#1f2530" stroke-width="1.3"/><text x="40.6" y="51.2" font-size="16" text-anchor="middle" fill="#1f2530"><tspan font-style="italic">u</tspan></text><text x="16" y="63" font-size="16" text-anchor="end" fill="#1f2530"><tspan font-style="italic">a</tspan></text><text x="104" y="115" font-size="16" text-anchor="middle" fill="#1f2530"><tspan font-style="italic">b</tspan></text><text x="108.7" y="50.1" font-size="16" text-anchor="middle" fill="#1f2530"><tspan font-style="italic">c</tspan></text></svg>
:::
:::

::: sampunkt "Hitta hypotenusan"
- Är en katet och en vinkel kända: lös ut hypotenusan ur sinus eller
  cosinus.
- Hypotenusan hamnar i **nämnaren**, så multiplicera båda led med hypotenusan
  och dividera sedan med sinus- eller cosinusvärdet.
:::

::: sampunkt "Triangelns area"
- $A = \dfrac{\text{basen} \cdot \text{höjden}}{2}$
- Saknas höjden: räkna först ut den med trigonometri, sedan arean.
- Areaenheter skrivs **a.e.** när enhet saknas.
:::

::: sampunkt "Geometriska begrepp"
- **Linje:** saknar ändpunkter.
- **Stråle:** har en ändpunkt.
- **Sträcka:** har två ändpunkter och en bestämd längd.
- **Bisektris:** delar en vinkel i två lika stora vinklar.
:::
:::
