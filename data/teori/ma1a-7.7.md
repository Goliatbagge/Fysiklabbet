---
id: ma1a-7.7
title: Vektorer i arbetslivet
course: Matematik nivå 1a
chapter: Geometri
chapterNumber: 7
section: '7.7'
---

# Vektorer i arbetslivet

Två personer drar i en tung låda, båda med kraften 300 N. Drar de åt samma håll
börjar lådan röra sig. Drar de åt var sitt håll står den still. För en kraft
räcker det alltså inte att veta hur stor den är. Man måste också veta åt vilket
håll den drar.

## Vektorer och skalärer

- En **vektor** har både en storlek och en riktning. Kraft, hastighet och
  förflyttning är vektorer.
- En **skalär** har bara en storlek. Massa, tid och temperatur är skalärer.

Kraft mäts i enheten **newton** (N). Det krävs ungefär 1 N för att hålla upp en
chokladkaka på 100 g.

En vektor ritas som en pil. Pilen pekar åt det håll vektorn verkar. Pilens längd
visar hur stor den är, så en dubbelt så stor kraft får en dubbelt så lång pil.

::: figur
<svg viewBox="-6 -14 232 134" width="259" height="150" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, sans-serif" role="img" aria-label="Tre pilar som visar krafter. Den översta är lång, pekar åt höger och visar 200 N. Den andra är hälften så lång, pekar åt höger och visar 100 N. Den tredje är lika lång som den andra, pekar snett uppåt och visar 100 N.">
<line x1="0" y1="0" x2="149" y2="0" stroke="#b3261e" stroke-width="3.4" stroke-linecap="butt"/><polygon points="160,0 149,5.5 149,-5.5" fill="#b3261e"/>
<text x="170" y="6" font-size="17" text-anchor="start" fill="#b3261e">200 N</text>
<line x1="0" y1="40" x2="69" y2="40" stroke="#b3261e" stroke-width="3.4" stroke-linecap="butt"/><polygon points="80,40 69,45.5 69,34.5" fill="#b3261e"/>
<text x="90" y="46" font-size="17" text-anchor="start" fill="#b3261e">100 N</text>
<line x1="0" y1="112" x2="48.8" y2="63.2" stroke="#b3261e" stroke-width="3.4" stroke-linecap="butt"/><polygon points="56.6,55.4 52.7,67.1 44.9,59.3" fill="#b3261e"/>
<text x="66" y="68" font-size="17" text-anchor="start" fill="#b3261e">100 N</text>
</svg>
De två nedre krafterna är lika stora men har olika riktning. De är därför olika vektorer.
:::

## Krafter längs samma linje

När flera krafter verkar på ett föremål kan man räkna ut en enda kraft som ger
samma verkan. Den kallas **den resulterande kraften** och skrivs $F_R$.

::: formel "Resulterande kraft längs en linje"
- **Åt samma håll:** lägg ihop krafterna.
- **Åt motsatt håll:** dra bort den mindre kraften från den större. Den resulterande kraften verkar åt samma håll som den större kraften.
:::

::: exempel "Exempel 1 — Två som drar (Grund)"
hjälpmedel: utan
**Två personer drar i en låda med krafterna 300 N och 200 N. Bestäm den resulterande kraftens storlek och riktning när de drar<br>a) åt samma håll&emsp;&emsp;b) åt var sitt håll.**

::: figur
<svg viewBox="-27 -64 277 164" width="310" height="183" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, sans-serif" role="img" aria-label="Två lådor. På låda a verkar två krafter åt höger, 300 N och 200 N. På låda b verkar 300 N åt höger och 200 N åt vänster. Pilarnas längd är i skala.">
<text x="-20" y="-48" font-size="17" text-anchor="start" fill="#1d2733">a)</text>
<line x1="52" y1="0" x2="226" y2="0" stroke="#7d766a" stroke-width="3"/>
<rect x="72" y="-44" width="56" height="44" rx="1" fill="#d9b98a" stroke="#2b3a4a" stroke-width="1.6"/>
<line x1="72" y1="-29" x2="128" y2="-29" stroke="#a9875a" stroke-width="1.2"/>
<line x1="72" y1="-15" x2="128" y2="-15" stroke="#a9875a" stroke-width="1.2"/>
<line x1="128" y1="-33" x2="183" y2="-33" stroke="#b3261e" stroke-width="3.4" stroke-linecap="butt"/><polygon points="194,-33 183,-27.5 183,-38.5" fill="#b3261e"/>
<text x="201" y="-27" font-size="17" text-anchor="start" fill="#b3261e">300 N</text>
<line x1="128" y1="-12" x2="161" y2="-12" stroke="#b3261e" stroke-width="3.4" stroke-linecap="butt"/><polygon points="172,-12 161,-6.5 161,-17.5" fill="#b3261e"/>
<text x="179" y="-6" font-size="17" text-anchor="start" fill="#b3261e">200 N</text>
<text x="-20" y="48" font-size="17" text-anchor="start" fill="#1d2733">b)</text>
<line x1="52" y1="96" x2="226" y2="96" stroke="#7d766a" stroke-width="3"/>
<rect x="72" y="52" width="56" height="44" rx="1" fill="#d9b98a" stroke="#2b3a4a" stroke-width="1.6"/>
<line x1="72" y1="67" x2="128" y2="67" stroke="#a9875a" stroke-width="1.2"/>
<line x1="72" y1="81" x2="128" y2="81" stroke="#a9875a" stroke-width="1.2"/>
<line x1="128" y1="74" x2="183" y2="74" stroke="#b3261e" stroke-width="3.4" stroke-linecap="butt"/><polygon points="194,74 183,79.5 183,68.5" fill="#b3261e"/>
<text x="201" y="80" font-size="17" text-anchor="start" fill="#b3261e">300 N</text>
<line x1="72" y1="74" x2="39" y2="74" stroke="#b3261e" stroke-width="3.4" stroke-linecap="butt"/><polygon points="28,74 39,68.5 39,79.5" fill="#b3261e"/>
<text x="22" y="80" font-size="17" text-anchor="end" fill="#b3261e">200 N</text>
</svg>
:::

::: handskrift
typ: ma1a-krafter
:::

::: textlosning
**a)** Krafterna verkar åt samma håll. Vi lägger ihop dem:

$$ F_R = 300 + 200 = 500 $$

**Svar:** 500 N åt höger

**b)** Krafterna verkar åt motsatt håll. Vi drar bort den mindre från den större:

$$ F_R = 300 - 200 = 100 $$

Den större kraften drar åt höger. Då verkar även den resulterande kraften åt höger.

**Svar:** 100 N åt höger
:::
:::

## Två krafter i rät vinkel

Om två krafter bildar en rät vinkel med varandra går det inte att bara lägga
ihop dem. Rita i stället en rektangel där krafterna är två av sidorna. Den
resulterande kraften är rektangelns diagonal.

::: figur
<svg viewBox="-34 -94 192 124" width="215" height="139" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, sans-serif" role="img" aria-label="Kraften F1 pekar åt höger och kraften F2 pekar uppåt, i rät vinkel. Tillsammans bildar de två sidor i en rektangel. Den resulterande kraften FR är rektangelns diagonal.">
<line x1="0" y1="-80" x2="120" y2="-80" stroke="#2b3a4a" stroke-width="1.2" stroke-dasharray="5 4"/>
<line x1="120" y1="0" x2="120" y2="-80" stroke="#2b3a4a" stroke-width="1.2" stroke-dasharray="5 4"/>
<line x1="0" y1="0" x2="109" y2="0" stroke="#b3261e" stroke-width="3.4" stroke-linecap="butt"/><polygon points="120,0 109,5.5 109,-5.5" fill="#b3261e"/>
<line x1="0" y1="0" x2="0" y2="-69" stroke="#b3261e" stroke-width="3.4" stroke-linecap="butt"/><polygon points="0,-80 5.5,-69 -5.5,-69" fill="#b3261e"/>
<polyline points="9,0 9,-9 0,-9" fill="none" stroke="#2b3a4a" stroke-width="1.2"/>
<line x1="0" y1="0" x2="110.8" y2="-73.9" stroke="#b3261e" stroke-width="3.4" stroke-linecap="butt" stroke-dasharray="6 4"/><polygon points="120,-80 113.9,-69.3 107.8,-78.5" fill="#b3261e"/>
<text x="66" y="24" font-size="17" text-anchor="middle" fill="#b3261e"><tspan font-style="italic">F</tspan><tspan font-size="12.5" dy="4">1</tspan></text>
<text x="-9" y="-34" font-size="17" text-anchor="end" fill="#b3261e"><tspan font-style="italic">F</tspan><tspan font-size="12.5" dy="4">2</tspan></text>
<text x="128" y="-76" font-size="17" text-anchor="start" fill="#b3261e"><tspan font-style="italic">F</tspan><tspan font-size="12.5" dy="4">R</tspan></text>
</svg>
Den resulterande kraften är streckad.
:::

Diagonalen delar rektangeln i två rätvinkliga trianglar. Den resulterande kraften
är hypotenusan, så Pythagoras sats ger hur stor den är. Riktningen får man genom att
räkna ut en vinkel med tangens.

::: formel "Resulterande kraft i rät vinkel"
$$ {F_R^2 = F_1^2 + F_2^2} $$

- $F_R$ = den resulterande kraften
- $F_1$ och $F_2$ = de två krafterna, i rät vinkel mot varandra
:::

::: exempel "Exempel 2 — Två rep i rät vinkel (Mellan)"
hjälpmedel: räknare
**En stubbe ska dras upp. Två personer drar i var sitt rep med krafterna 300 N och 400 N. Repen bildar en rät vinkel med varandra. Figuren visar stubben uppifrån.<br>a) Hur stor är den resulterande kraften?<br>b) Hur stor är vinkeln $\alpha$ mellan den resulterande kraften och kraften 300 N? Avrunda till en decimal.**

::: figur
<svg viewBox="-68 -158 236 192" width="264" height="215" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, sans-serif" role="img" aria-label="En stubbe sedd uppifrån. En kraft på 300 N drar åt höger och en kraft på 400 N drar rakt uppåt i bilden. Krafterna bildar en rät vinkel. Den resulterande kraften FR är streckad och bildar vinkeln alfa med kraften 300 N.">
<path d="M-26 6 C-34 -4 -24 -24 -10 -24 C4 -32 22 -22 24 -8 C32 4 20 24 6 24 C-8 32 -24 22 -26 6Z" fill="#8a6a45" stroke="#2b3a4a" stroke-width="1.6"/><circle r="17" fill="#e0c79c"/><circle r="11" fill="none" stroke="#b08f5c" stroke-width="1.3"/><circle r="5.5" fill="none" stroke="#b08f5c" stroke-width="1.3"/>
<line x1="0" y1="-144" x2="108" y2="-144" stroke="#2b3a4a" stroke-width="1.2" stroke-dasharray="5 4"/>
<line x1="108" y1="0" x2="108" y2="-144" stroke="#2b3a4a" stroke-width="1.2" stroke-dasharray="5 4"/>
<line x1="0" y1="0" x2="97" y2="0" stroke="#b3261e" stroke-width="3.4" stroke-linecap="butt"/><polygon points="108,0 97,5.5 97,-5.5" fill="#b3261e"/>
<line x1="0" y1="0" x2="0" y2="-133" stroke="#b3261e" stroke-width="3.4" stroke-linecap="butt"/><polygon points="0,-144 5.5,-133 -5.5,-133" fill="#b3261e"/>
<line x1="0" y1="0" x2="101.4" y2="-135.2" stroke="#b3261e" stroke-width="3.4" stroke-linecap="butt" stroke-dasharray="6 4"/><polygon points="108,-144 105.8,-131.9 97,-138.5" fill="#b3261e"/>
<path d="M40 0 A40 40 0 0 0 24 -32" fill="none" stroke="#2b3a4a" stroke-width="1.4"/>
<text x="46.7" y="-17.4" font-size="17" text-anchor="middle" fill="#1d2733"><tspan font-style="italic">α</tspan></text>
<text x="115" y="6" font-size="17" text-anchor="start" fill="#b3261e">300 N</text>
<text x="-9" y="-124" font-size="17" text-anchor="end" fill="#b3261e">400 N</text>
<text x="115" y="-138" font-size="17" text-anchor="start" fill="#b3261e"><tspan font-style="italic">F</tspan><tspan font-size="12.5" dy="4">R</tspan></text>
</svg>
:::

::: handskrift
typ: ma1a-resultant
:::

::: textlosning
**a)** Krafterna är kateter och den resulterande kraften är hypotenusan. Vi använder Pythagoras sats:

$$ F_R^2 = 300^2 + 400^2 $$

$$ F_R^2 = 90\,000 + 160\,000 $$

$$ F_R^2 = 250\,000 $$

Vi drar roten ur båda led:

$$ F_R = \sqrt{250\,000} = 500 $$

Den resulterande kraften är större än var och en av krafterna, men mindre än summan 700 N. Det är rimligt.

**Svar:** 500 N

**b)** I triangeln är 300 N närliggande katet till $\alpha$. Motstående katet är lika lång som pilen för 400 N. Då är det tangens vi ska använda:

$$ \tan \alpha = \dfrac{400}{300} $$

$$ \alpha = \tan^{-1}\left(\dfrac{400}{300}\right) \approx 53{,}13^\circ $$

**Svar:** Cirka 53,1°
:::
:::

Även hastigheter läggs ihop så. En båt som kör 4 m/s rakt över en å förs
samtidigt 3 m/s åt sidan av strömmen. Då rör den sig snett över ån. Pythagoras
sats ger hastigheten $\sqrt{4^2 + 3^2} = 5$, alltså 5 m/s.

## Dela upp en kraft i komposanter

Man kan också göra tvärtom: dela upp en kraft som drar snett i två delar. Delarna
kallas **komposanter**. Den vågräta komposanten $F_x$ drar föremålet framåt. Den
lodräta komposanten $F_y$ drar uppåt.

::: figur
<svg viewBox="-78 -107.7 212 148.7" width="237" height="166" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, sans-serif" role="img" aria-label="En låda dras snett uppåt åt höger med kraften F. Vinkeln mot det vågräta är alfa. Den vågräta komposanten Fx och den lodräta komposanten Fy är streckade och är två sidor i en rektangel där F är diagonalen.">
<line x1="-76" y1="36" x2="130" y2="36" stroke="#7d766a" stroke-width="3"/>
<rect x="-66" y="-20" width="66" height="56" rx="1" fill="#d9b98a" stroke="#2b3a4a" stroke-width="1.6"/>
<line x1="-66" y1="-1.3" x2="0" y2="-1.3" stroke="#a9875a" stroke-width="1.2"/>
<line x1="-66" y1="17.3" x2="0" y2="17.3" stroke="#a9875a" stroke-width="1.2"/>
<path d="M30 0 A30 30 0 0 0 23 -19.3" fill="none" stroke="#2b3a4a" stroke-width="1.4"/>
<text x="39.7" y="-8.4" font-size="17" text-anchor="middle" fill="#1d2733"><tspan font-style="italic">α</tspan></text>
<line x1="0" y1="-79.7" x2="95" y2="-79.7" stroke="#2b3a4a" stroke-width="1.2" stroke-dasharray="5 4"/>
<line x1="95" y1="0" x2="95" y2="-79.7" stroke="#2b3a4a" stroke-width="1.2" stroke-dasharray="5 4"/>
<line x1="0" y1="0" x2="84" y2="0" stroke="#1f5fa8" stroke-width="3" stroke-linecap="butt" stroke-dasharray="6 4"/><polygon points="95,0 84,5.5 84,-5.5" fill="#1f5fa8"/>
<line x1="0" y1="0" x2="0" y2="-68.7" stroke="#1f5fa8" stroke-width="3" stroke-linecap="butt" stroke-dasharray="6 4"/><polygon points="0,-79.7 5.5,-68.7 -5.5,-68.7" fill="#1f5fa8"/>
<text x="0" y="-88.7" font-size="17" text-anchor="middle" fill="#1f5fa8"><tspan font-style="italic">F</tspan><tspan font-size="12.5" dy="4">y</tspan></text>
<text x="102" y="6" font-size="17" text-anchor="start" fill="#1f5fa8"><tspan font-style="italic">F</tspan><tspan font-size="12.5" dy="4">x</tspan></text>
<line x1="0" y1="0" x2="86.6" y2="-72.6" stroke="#b3261e" stroke-width="3.4" stroke-linecap="butt"/><polygon points="95,-79.7 90.1,-68.4 83,-76.8" fill="#b3261e"/>
<text x="102" y="-77.7" font-size="17" text-anchor="start" fill="#b3261e"><tspan font-style="italic">F</tspan></text>
</svg>
Kraften $F$ och dess komposanter.
:::

Kraften $F$ är hypotenusan i en rätvinklig triangel, och $F_x$ är närliggande
katet till vinkeln $\alpha$. Då gäller

$$ \cos \alpha = \dfrac{F_x}{F} $$

Multiplicera båda led med $F$, så blir $F_x = F \cdot \cos \alpha$. På samma sätt ger sinus den
lodräta komposanten.

::: formel "Komposanter"
$$ F_x = F \cdot \cos \alpha $$

$$ F_y = F \cdot \sin \alpha $$

- $F_x$ = den vågräta komposanten
- $F$ = kraften
- $\alpha$ = vinkeln mellan kraften och det vågräta
- $F_y$ = den lodräta komposanten
:::

::: exempel "Exempel 3 — Dela upp en kraft (Mellan)"
hjälpmedel: räknare
::: variant standard
**Sara drar en resväska efter sig. Handtaget bildar vinkeln 40° med marken. Sara drar med kraften 60 N. Avrunda till hela newton.<br>a) Hur stor är den vågräta komposanten $F_x$?<br>b) Hur stor är den lodräta komposanten $F_y$?**

::: figur
<svg viewBox="-52 -107.7 193.7 150.7" width="216" height="168" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, sans-serif" role="img" aria-label="En resväska dras åt höger med kraften 60 N, snett uppåt i vinkeln 40 grader. Komposanterna Fx, vågrätt, och Fy, lodrätt, är streckade.">
<line x1="-50" y1="38" x2="130" y2="38" stroke="#7d766a" stroke-width="3"/>
<rect x="-40" y="-26" width="40" height="55" rx="5" fill="#4f7396" stroke="#2b3a4a" stroke-width="1.6"/>
<line x1="-29" y1="-20" x2="-29" y2="23" stroke="#3b5873" stroke-width="1.6"/>
<line x1="-20" y1="-20" x2="-20" y2="23" stroke="#3b5873" stroke-width="1.6"/>
<line x1="-11" y1="-20" x2="-11" y2="23" stroke="#3b5873" stroke-width="1.6"/>
<circle cx="-32" cy="33" r="5" fill="#3a4048"/><circle cx="-32" cy="33" r="2" fill="#c9ced3"/>
<circle cx="-8" cy="33" r="5" fill="#3a4048"/><circle cx="-8" cy="33" r="2" fill="#c9ced3"/>
<path d="M30 0 A30 30 0 0 0 23 -19.3" fill="none" stroke="#2b3a4a" stroke-width="1.4"/>
<text x="46.4" y="-10.9" font-size="17" text-anchor="middle" fill="#1d2733">40°</text>
<line x1="0" y1="-79.7" x2="95" y2="-79.7" stroke="#2b3a4a" stroke-width="1.2" stroke-dasharray="5 4"/>
<line x1="95" y1="0" x2="95" y2="-79.7" stroke="#2b3a4a" stroke-width="1.2" stroke-dasharray="5 4"/>
<line x1="0" y1="0" x2="84" y2="0" stroke="#1f5fa8" stroke-width="3" stroke-linecap="butt" stroke-dasharray="6 4"/><polygon points="95,0 84,5.5 84,-5.5" fill="#1f5fa8"/>
<line x1="0" y1="0" x2="0" y2="-68.7" stroke="#1f5fa8" stroke-width="3" stroke-linecap="butt" stroke-dasharray="6 4"/><polygon points="0,-79.7 5.5,-68.7 -5.5,-68.7" fill="#1f5fa8"/>
<text x="0" y="-88.7" font-size="17" text-anchor="middle" fill="#1f5fa8"><tspan font-style="italic">F</tspan><tspan font-size="12.5" dy="4">y</tspan></text>
<text x="102" y="6" font-size="17" text-anchor="start" fill="#1f5fa8"><tspan font-style="italic">F</tspan><tspan font-size="12.5" dy="4">x</tspan></text>
<line x1="0" y1="0" x2="86.6" y2="-72.6" stroke="#b3261e" stroke-width="3.4" stroke-linecap="butt"/><polygon points="95,-79.7 90.1,-68.4 83,-76.8" fill="#b3261e"/>
<text x="102" y="-77.7" font-size="17" text-anchor="start" fill="#b3261e">60 N</text>
</svg>
:::

::: handskrift
typ: ma1a-komposant
variant: standard
:::

::: textlosning
**a)** Kraften 60 N är hypotenusan. Den vågräta komposanten $F_x$ är närliggande katet till 40°. Då är det cosinus vi ska använda:

$$ F_x = F \cdot \cos \alpha $$

$$ F_x = 60 \cdot \cos 40^\circ \approx 46{,}0 $$

**Svar:** Cirka 46 N

**b)** Den lodräta komposanten $F_y$ är lika lång som motstående katet till 40°. Då är det sinus vi ska använda:

$$ F_y = F \cdot \sin \alpha $$

$$ F_y = 60 \cdot \sin 40^\circ \approx 38{,}6 $$

**Svar:** Cirka 39 N
:::
:::

::: variant barn
**En förskollärare drar en pulka med två barn. Snöret bildar vinkeln 35° med marken. Förskolläraren drar med kraften 80 N. Avrunda till hela newton.<br>a) Hur stor är den vågräta komposanten $F_x$?<br>b) Hur stor är den lodräta komposanten $F_y$?**

::: figur
<svg viewBox="-100 -99.1 248.3 126.1" width="277" height="141" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, sans-serif" role="img" aria-label="En pulka med två barn dras åt höger med kraften 80 N, snett uppåt i vinkeln 35 grader. Komposanterna Fx, vågrätt, och Fy, lodrätt, är streckade.">
<line x1="-98" y1="22" x2="130" y2="22" stroke="#7d766a" stroke-width="3"/>
<path d="M-76 12 L-76 -4 q0 -12 12 -12 q12 0 12 12 L-52 12Z" fill="#3f7fb5" stroke="#2b3a4a" stroke-width="1.3"/><circle cx="-64" cy="-24" r="8.5" fill="#f0c9a5" stroke="#2b3a4a" stroke-width="1.2"/><path d="M-73 -26 a9 9 0 0 1 18 0Z" fill="#c2403a" stroke="#2b3a4a" stroke-width="1.2"/>
<path d="M-46 12 L-46 -4 q0 -12 12 -12 q12 0 12 12 L-22 12Z" fill="#e0a12e" stroke="#2b3a4a" stroke-width="1.3"/><circle cx="-34" cy="-24" r="8.5" fill="#8a5a3c" stroke="#2b3a4a" stroke-width="1.2"/><path d="M-43 -26 a9 9 0 0 1 18 0Z" fill="#3f7fb5" stroke="#2b3a4a" stroke-width="1.2"/>
<path d="M-86 20 L-14 20 C-4 20 0 10 0 0 L-10 8 L-86 8Z" fill="#c2403a" stroke="#2b3a4a" stroke-width="1.6" stroke-linejoin="round"/>
<path d="M30 0 A30 30 0 0 0 24.6 -17.2" fill="none" stroke="#2b3a4a" stroke-width="1.4"/>
<text x="47.1" y="-8.8" font-size="17" text-anchor="middle" fill="#1d2733">35°</text>
<line x1="0" y1="-71.1" x2="101.6" y2="-71.1" stroke="#2b3a4a" stroke-width="1.2" stroke-dasharray="5 4"/>
<line x1="101.6" y1="0" x2="101.6" y2="-71.1" stroke="#2b3a4a" stroke-width="1.2" stroke-dasharray="5 4"/>
<line x1="0" y1="0" x2="90.6" y2="0" stroke="#1f5fa8" stroke-width="3" stroke-linecap="butt" stroke-dasharray="6 4"/><polygon points="101.6,0 90.6,5.5 90.6,-5.5" fill="#1f5fa8"/>
<line x1="0" y1="0" x2="0" y2="-60.1" stroke="#1f5fa8" stroke-width="3" stroke-linecap="butt" stroke-dasharray="6 4"/><polygon points="0,-71.1 5.5,-60.1 -5.5,-60.1" fill="#1f5fa8"/>
<text x="0" y="-80.1" font-size="17" text-anchor="middle" fill="#1f5fa8"><tspan font-style="italic">F</tspan><tspan font-size="12.5" dy="4">y</tspan></text>
<text x="108.6" y="6" font-size="17" text-anchor="start" fill="#1f5fa8"><tspan font-style="italic">F</tspan><tspan font-size="12.5" dy="4">x</tspan></text>
<line x1="0" y1="0" x2="92.6" y2="-64.8" stroke="#b3261e" stroke-width="3.4" stroke-linecap="butt"/><polygon points="101.6,-71.1 95.7,-60.3 89.4,-69.3" fill="#b3261e"/>
<text x="108.6" y="-69.1" font-size="17" text-anchor="start" fill="#b3261e">80 N</text>
</svg>
:::

::: handskrift
typ: ma1a-komposant
variant: barn
:::

::: textlosning
**a)** Kraften 80 N är hypotenusan. Den vågräta komposanten $F_x$ är närliggande katet till 35°. Då är det cosinus vi ska använda:

$$ F_x = F \cdot \cos \alpha $$

$$ F_x = 80 \cdot \cos 35^\circ \approx 65{,}5 $$

**Svar:** Cirka 66 N

**b)** Den lodräta komposanten $F_y$ är lika lång som motstående katet till 35°. Då är det sinus vi ska använda:

$$ F_y = F \cdot \sin \alpha $$

$$ F_y = 80 \cdot \sin 35^\circ \approx 45{,}9 $$

**Svar:** Cirka 46 N
:::
:::

::: variant bygg
**En snickare drar en släde med två säckar cement. Repet bildar vinkeln 35° med marken. Snickaren drar med kraften 200 N. Avrunda till hela newton.<br>a) Hur stor är den vågräta komposanten $F_x$?<br>b) Hur stor är den lodräta komposanten $F_y$?**

::: figur
<svg viewBox="-100 -99.1 257.4 126.1" width="288" height="141" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, sans-serif" role="img" aria-label="En släde med två säckar dras åt höger med kraften 200 N, snett uppåt i vinkeln 35 grader. Komposanterna Fx, vågrätt, och Fy, lodrätt, är streckade.">
<line x1="-98" y1="22" x2="130" y2="22" stroke="#7d766a" stroke-width="3"/>
<path d="M-86 19 L-10 19 C-3 19 0 12 0 0" fill="none" stroke="#8a5a33" stroke-width="4"/>
<line x1="-82" y1="9" x2="-6" y2="9" stroke="#8a5a33" stroke-width="4"/>
<line x1="-70" y1="9" x2="-70" y2="20" stroke="#8a5a33" stroke-width="3"/>
<line x1="-26" y1="9" x2="-26" y2="20" stroke="#8a5a33" stroke-width="3"/>
<rect x="-76" y="-7" width="58" height="14" rx="6" fill="#cfcabd" stroke="#2b3a4a" stroke-width="1.6"/>
<rect x="-72" y="-21" width="52" height="14" rx="6" fill="#cfcabd" stroke="#2b3a4a" stroke-width="1.6"/>
<path d="M30 0 A30 30 0 0 0 24.6 -17.2" fill="none" stroke="#2b3a4a" stroke-width="1.4"/>
<text x="47.1" y="-8.8" font-size="17" text-anchor="middle" fill="#1d2733">35°</text>
<line x1="0" y1="-71.1" x2="101.6" y2="-71.1" stroke="#2b3a4a" stroke-width="1.2" stroke-dasharray="5 4"/>
<line x1="101.6" y1="0" x2="101.6" y2="-71.1" stroke="#2b3a4a" stroke-width="1.2" stroke-dasharray="5 4"/>
<line x1="0" y1="0" x2="90.6" y2="0" stroke="#1f5fa8" stroke-width="3" stroke-linecap="butt" stroke-dasharray="6 4"/><polygon points="101.6,0 90.6,5.5 90.6,-5.5" fill="#1f5fa8"/>
<line x1="0" y1="0" x2="0" y2="-60.1" stroke="#1f5fa8" stroke-width="3" stroke-linecap="butt" stroke-dasharray="6 4"/><polygon points="0,-71.1 5.5,-60.1 -5.5,-60.1" fill="#1f5fa8"/>
<text x="0" y="-80.1" font-size="17" text-anchor="middle" fill="#1f5fa8"><tspan font-style="italic">F</tspan><tspan font-size="12.5" dy="4">y</tspan></text>
<text x="108.6" y="6" font-size="17" text-anchor="start" fill="#1f5fa8"><tspan font-style="italic">F</tspan><tspan font-size="12.5" dy="4">x</tspan></text>
<line x1="0" y1="0" x2="92.6" y2="-64.8" stroke="#b3261e" stroke-width="3.4" stroke-linecap="butt"/><polygon points="101.6,-71.1 95.7,-60.3 89.4,-69.3" fill="#b3261e"/>
<text x="108.6" y="-69.1" font-size="17" text-anchor="start" fill="#b3261e">200 N</text>
</svg>
:::

::: handskrift
typ: ma1a-komposant
variant: bygg
:::

::: textlosning
**a)** Kraften 200 N är hypotenusan. Den vågräta komposanten $F_x$ är närliggande katet till 35°. Då är det cosinus vi ska använda:

$$ F_x = F \cdot \cos \alpha $$

$$ F_x = 200 \cdot \cos 35^\circ \approx 163{,}8 $$

**Svar:** Cirka 164 N

**b)** Den lodräta komposanten $F_y$ är lika lång som motstående katet till 35°. Då är det sinus vi ska använda:

$$ F_y = F \cdot \sin \alpha $$

$$ F_y = 200 \cdot \sin 35^\circ \approx 114{,}7 $$

**Svar:** Cirka 115 N
:::
:::

::: variant el
**En elektriker drar ut kabel från en kabeltrumma. Kabeln bildar vinkeln 20° med marken. Elektrikern drar med kraften 150 N. Avrunda till hela newton.<br>a) Hur stor är den vågräta komposanten $F_x$?<br>b) Hur stor är den lodräta komposanten $F_y$?**

::: figur
<svg viewBox="-80 -70.4 252.4 109.4" width="282" height="122" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, sans-serif" role="img" aria-label="En kabeltrumma dras åt höger med kraften 150 N, snett uppåt i vinkeln 20 grader. Komposanterna Fx, vågrätt, och Fy, lodrätt, är streckade.">
<line x1="-78" y1="34" x2="136.5" y2="34" stroke="#7d766a" stroke-width="3"/>
<circle cx="-34" cy="0" r="34" fill="#d9b98a" stroke="#2b3a4a" stroke-width="1.6"/><circle cx="-34" cy="0" r="24" fill="none" stroke="#3a4048" stroke-width="7"/><circle cx="-34" cy="0" r="6" fill="#8a6a45"/>
<path d="M48.3 0 A48.3 48.3 0 0 0 45.4 -16.5" fill="none" stroke="#2b3a4a" stroke-width="1.4"/>
<text x="66.6" y="-5.7" font-size="17" text-anchor="middle" fill="#1d2733">20°</text>
<line x1="0" y1="-42.4" x2="116.5" y2="-42.4" stroke="#2b3a4a" stroke-width="1.2" stroke-dasharray="5 4"/>
<line x1="116.5" y1="0" x2="116.5" y2="-42.4" stroke="#2b3a4a" stroke-width="1.2" stroke-dasharray="5 4"/>
<line x1="0" y1="0" x2="105.5" y2="0" stroke="#1f5fa8" stroke-width="3" stroke-linecap="butt" stroke-dasharray="6 4"/><polygon points="116.5,0 105.5,5.5 105.5,-5.5" fill="#1f5fa8"/>
<line x1="0" y1="0" x2="0" y2="-31.4" stroke="#1f5fa8" stroke-width="3" stroke-linecap="butt" stroke-dasharray="6 4"/><polygon points="0,-42.4 5.5,-31.4 -5.5,-31.4" fill="#1f5fa8"/>
<text x="0" y="-51.4" font-size="17" text-anchor="middle" fill="#1f5fa8"><tspan font-style="italic">F</tspan><tspan font-size="12.5" dy="4">y</tspan></text>
<text x="123.5" y="6" font-size="17" text-anchor="start" fill="#1f5fa8"><tspan font-style="italic">F</tspan><tspan font-size="12.5" dy="4">x</tspan></text>
<line x1="0" y1="0" x2="106.2" y2="-38.6" stroke="#b3261e" stroke-width="3.4" stroke-linecap="butt"/><polygon points="116.5,-42.4 108.1,-33.5 104.3,-43.8" fill="#b3261e"/>
<text x="123.5" y="-40.4" font-size="17" text-anchor="start" fill="#b3261e">150 N</text>
</svg>
:::

::: handskrift
typ: ma1a-komposant
variant: el
:::

::: textlosning
**a)** Kraften 150 N är hypotenusan. Den vågräta komposanten $F_x$ är närliggande katet till 20°. Då är det cosinus vi ska använda:

$$ F_x = F \cdot \cos \alpha $$

$$ F_x = 150 \cdot \cos 20^\circ \approx 141{,}0 $$

**Svar:** Cirka 141 N

**b)** Den lodräta komposanten $F_y$ är lika lång som motstående katet till 20°. Då är det sinus vi ska använda:

$$ F_y = F \cdot \sin \alpha $$

$$ F_y = 150 \cdot \sin 20^\circ \approx 51{,}3 $$

**Svar:** Cirka 51 N
:::
:::

::: variant fordon
**En bil bogseras på en plan väg. Bogserlinan bildar vinkeln 15° med vägen. Linan drar med kraften 900 N. Avrunda till hela newton.<br>a) Hur stor är den vågräta komposanten $F_x$?<br>b) Hur stor är den lodräta komposanten $F_y$?**

::: figur
<svg viewBox="-116 -60.1 291.6 81.1" width="326" height="91" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, sans-serif" role="img" aria-label="En bil dras åt höger med kraften 900 N, snett uppåt i vinkeln 15 grader. Komposanterna Fx, vågrätt, och Fy, lodrätt, är streckade.">
<line x1="-114" y1="16" x2="139.8" y2="16" stroke="#7d766a" stroke-width="3"/>
<g transform="translate(0 16) scale(.8) translate(0 -16)"><path d="M-128 6 L-128 -10 C-126 -16 -112 -18 -104 -19 L-90 -38 L-50 -38 L-32 -19 L-8 -15 C-2 -14 0 -10 0 -4 L0 6Z" fill="#3f7fb5" stroke="#2b3a4a" stroke-width="1.6" stroke-linejoin="round"/><path d="M-97 -20 L-86 -34 L-71 -34 L-71 -20Z M-66 -20 L-66 -34 L-52 -34 L-39 -20Z" fill="#dcebf5" stroke="#2b3a4a" stroke-width="1"/>
<circle cx="-102" cy="5" r="11" fill="#3a4048"/><circle cx="-102" cy="5" r="4.4" fill="#c9ced3"/>
<circle cx="-27" cy="5" r="11" fill="#3a4048"/><circle cx="-27" cy="5" r="4.4" fill="#c9ced3"/></g>
<path d="M64.4 0 A64.4 64.4 0 0 0 62.2 -16.7" fill="none" stroke="#2b3a4a" stroke-width="1.4"/>
<text x="83" y="-4.9" font-size="17" text-anchor="middle" fill="#1d2733">15°</text>
<line x1="0" y1="-32.1" x2="119.8" y2="-32.1" stroke="#2b3a4a" stroke-width="1.2" stroke-dasharray="5 4"/>
<line x1="119.8" y1="0" x2="119.8" y2="-32.1" stroke="#2b3a4a" stroke-width="1.2" stroke-dasharray="5 4"/>
<line x1="0" y1="0" x2="108.8" y2="0" stroke="#1f5fa8" stroke-width="3" stroke-linecap="butt" stroke-dasharray="6 4"/><polygon points="119.8,0 108.8,5.5 108.8,-5.5" fill="#1f5fa8"/>
<line x1="0" y1="0" x2="0" y2="-21.1" stroke="#1f5fa8" stroke-width="3" stroke-linecap="butt" stroke-dasharray="6 4"/><polygon points="0,-32.1 5.5,-21.1 -5.5,-21.1" fill="#1f5fa8"/>
<text x="0" y="-41.1" font-size="17" text-anchor="middle" fill="#1f5fa8"><tspan font-style="italic">F</tspan><tspan font-size="12.5" dy="4">y</tspan></text>
<text x="126.8" y="6" font-size="17" text-anchor="start" fill="#1f5fa8"><tspan font-style="italic">F</tspan><tspan font-size="12.5" dy="4">x</tspan></text>
<line x1="0" y1="0" x2="109.1" y2="-29.2" stroke="#b3261e" stroke-width="3.4" stroke-linecap="butt"/><polygon points="119.8,-32.1 110.6,-23.9 107.7,-34.6" fill="#b3261e"/>
<text x="126.8" y="-30.1" font-size="17" text-anchor="start" fill="#b3261e">900 N</text>
</svg>
:::

::: handskrift
typ: ma1a-komposant
variant: fordon
:::

::: textlosning
**a)** Kraften 900 N är hypotenusan. Den vågräta komposanten $F_x$ är närliggande katet till 15°. Då är det cosinus vi ska använda:

$$ F_x = F \cdot \cos \alpha $$

$$ F_x = 900 \cdot \cos 15^\circ \approx 869{,}3 $$

**Svar:** Cirka 869 N

**b)** Den lodräta komposanten $F_y$ är lika lång som motstående katet till 15°. Då är det sinus vi ska använda:

$$ F_y = F \cdot \sin \alpha $$

$$ F_y = 900 \cdot \sin 15^\circ \approx 232{,}9 $$

**Svar:** Cirka 233 N
:::
:::

::: variant frisor
**En frisör drar en rullvagn med hårprodukter. Handtaget bildar vinkeln 35° med golvet. Frisören drar med kraften 45 N. Avrunda till hela newton.<br>a) Hur stor är den vågräta komposanten $F_x$?<br>b) Hur stor är den lodräta komposanten $F_y$?**

::: figur
<svg viewBox="-82 -99.1 230.3 162.1" width="257" height="181" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, sans-serif" role="img" aria-label="En rullvagn med flaskor dras åt höger med kraften 45 N, snett uppåt i vinkeln 35 grader. Komposanterna Fx, vågrätt, och Fy, lodrätt, är streckade.">
<line x1="-80" y1="58" x2="130" y2="58" stroke="#7d766a" stroke-width="3"/>
<rect x="-70" y="12" width="64" height="9" rx="2" fill="#aeb6bd" stroke="#2b3a4a" stroke-width="1.6"/>
<rect x="-70" y="36" width="64" height="8" rx="2" fill="#aeb6bd" stroke="#2b3a4a" stroke-width="1.6"/>
<line x1="-66" y1="12" x2="-66" y2="44" stroke="#2b3a4a" stroke-width="2"/>
<line x1="-10" y1="12" x2="-10" y2="44" stroke="#2b3a4a" stroke-width="2"/>
<rect x="-60" y="-4" width="20" height="16" rx="2" fill="#7fae9a" stroke="#2b3a4a" stroke-width="1.6"/>
<rect x="-36" y="0" width="18" height="12" rx="2" fill="#d9a55a" stroke="#2b3a4a" stroke-width="1.6"/>
<rect x="-54" y="24" width="30" height="12" rx="2" fill="#d6d2c8" stroke="#2b3a4a" stroke-width="1.6"/>
<line x1="-8" y1="16" x2="0" y2="0" stroke="#2b3a4a" stroke-width="3"/>
<circle cx="-58" cy="51" r="7" fill="#3a4048"/><circle cx="-58" cy="51" r="2.8" fill="#c9ced3"/>
<circle cx="-18" cy="51" r="7" fill="#3a4048"/><circle cx="-18" cy="51" r="2.8" fill="#c9ced3"/>
<path d="M30 0 A30 30 0 0 0 24.6 -17.2" fill="none" stroke="#2b3a4a" stroke-width="1.4"/>
<text x="47.1" y="-8.8" font-size="17" text-anchor="middle" fill="#1d2733">35°</text>
<line x1="0" y1="-71.1" x2="101.6" y2="-71.1" stroke="#2b3a4a" stroke-width="1.2" stroke-dasharray="5 4"/>
<line x1="101.6" y1="0" x2="101.6" y2="-71.1" stroke="#2b3a4a" stroke-width="1.2" stroke-dasharray="5 4"/>
<line x1="0" y1="0" x2="90.6" y2="0" stroke="#1f5fa8" stroke-width="3" stroke-linecap="butt" stroke-dasharray="6 4"/><polygon points="101.6,0 90.6,5.5 90.6,-5.5" fill="#1f5fa8"/>
<line x1="0" y1="0" x2="0" y2="-60.1" stroke="#1f5fa8" stroke-width="3" stroke-linecap="butt" stroke-dasharray="6 4"/><polygon points="0,-71.1 5.5,-60.1 -5.5,-60.1" fill="#1f5fa8"/>
<text x="0" y="-80.1" font-size="17" text-anchor="middle" fill="#1f5fa8"><tspan font-style="italic">F</tspan><tspan font-size="12.5" dy="4">y</tspan></text>
<text x="108.6" y="6" font-size="17" text-anchor="start" fill="#1f5fa8"><tspan font-style="italic">F</tspan><tspan font-size="12.5" dy="4">x</tspan></text>
<line x1="0" y1="0" x2="92.6" y2="-64.8" stroke="#b3261e" stroke-width="3.4" stroke-linecap="butt"/><polygon points="101.6,-71.1 95.7,-60.3 89.4,-69.3" fill="#b3261e"/>
<text x="108.6" y="-69.1" font-size="17" text-anchor="start" fill="#b3261e">45 N</text>
</svg>
:::

::: handskrift
typ: ma1a-komposant
variant: frisor
:::

::: textlosning
**a)** Kraften 45 N är hypotenusan. Den vågräta komposanten $F_x$ är närliggande katet till 35°. Då är det cosinus vi ska använda:

$$ F_x = F \cdot \cos \alpha $$

$$ F_x = 45 \cdot \cos 35^\circ \approx 36{,}9 $$

**Svar:** Cirka 37 N

**b)** Den lodräta komposanten $F_y$ är lika lång som motstående katet till 35°. Då är det sinus vi ska använda:

$$ F_y = F \cdot \sin \alpha $$

$$ F_y = 45 \cdot \sin 35^\circ \approx 25{,}8 $$

**Svar:** Cirka 26 N
:::
:::

::: variant handel
**En butiksanställd drar en pallvagn med varor. Handtaget bildar vinkeln 35° med golvet. Den anställda drar med kraften 300 N. Avrunda till hela newton.<br>a) Hur stor är den vågräta komposanten $F_x$?<br>b) Hur stor är den lodräta komposanten $F_y$?**

::: figur
<svg viewBox="-102 -99.1 259.4 160.1" width="290" height="179" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, sans-serif" role="img" aria-label="En pallvagn med lådor dras åt höger med kraften 300 N, snett uppåt i vinkeln 35 grader. Komposanterna Fx, vågrätt, och Fy, lodrätt, är streckade.">
<line x1="-100" y1="56" x2="130" y2="56" stroke="#7d766a" stroke-width="3"/>
<rect x="-86" y="16" width="60" height="28" rx="1" fill="#d9b98a" stroke="#2b3a4a" stroke-width="1.6"/>
<line x1="-56" y1="16" x2="-56" y2="44" stroke="#a9875a" stroke-width="1.2"/>
<rect x="-90" y="43" width="76" height="6" rx="1" fill="#c2403a" stroke="#2b3a4a" stroke-width="1.6"/>
<line x1="-18" y1="44" x2="0" y2="0" stroke="#c2403a" stroke-width="4"/>
<circle cx="-76" cy="51" r="5" fill="#3a4048"/><circle cx="-76" cy="51" r="2" fill="#c9ced3"/>
<circle cx="-18" cy="50" r="6" fill="#3a4048"/><circle cx="-18" cy="50" r="2.4" fill="#c9ced3"/>
<path d="M30 0 A30 30 0 0 0 24.6 -17.2" fill="none" stroke="#2b3a4a" stroke-width="1.4"/>
<text x="47.1" y="-8.8" font-size="17" text-anchor="middle" fill="#1d2733">35°</text>
<line x1="0" y1="-71.1" x2="101.6" y2="-71.1" stroke="#2b3a4a" stroke-width="1.2" stroke-dasharray="5 4"/>
<line x1="101.6" y1="0" x2="101.6" y2="-71.1" stroke="#2b3a4a" stroke-width="1.2" stroke-dasharray="5 4"/>
<line x1="0" y1="0" x2="90.6" y2="0" stroke="#1f5fa8" stroke-width="3" stroke-linecap="butt" stroke-dasharray="6 4"/><polygon points="101.6,0 90.6,5.5 90.6,-5.5" fill="#1f5fa8"/>
<line x1="0" y1="0" x2="0" y2="-60.1" stroke="#1f5fa8" stroke-width="3" stroke-linecap="butt" stroke-dasharray="6 4"/><polygon points="0,-71.1 5.5,-60.1 -5.5,-60.1" fill="#1f5fa8"/>
<text x="0" y="-80.1" font-size="17" text-anchor="middle" fill="#1f5fa8"><tspan font-style="italic">F</tspan><tspan font-size="12.5" dy="4">y</tspan></text>
<text x="108.6" y="6" font-size="17" text-anchor="start" fill="#1f5fa8"><tspan font-style="italic">F</tspan><tspan font-size="12.5" dy="4">x</tspan></text>
<line x1="0" y1="0" x2="92.6" y2="-64.8" stroke="#b3261e" stroke-width="3.4" stroke-linecap="butt"/><polygon points="101.6,-71.1 95.7,-60.3 89.4,-69.3" fill="#b3261e"/>
<text x="108.6" y="-69.1" font-size="17" text-anchor="start" fill="#b3261e">300 N</text>
</svg>
:::

::: handskrift
typ: ma1a-komposant
variant: handel
:::

::: textlosning
**a)** Kraften 300 N är hypotenusan. Den vågräta komposanten $F_x$ är närliggande katet till 35°. Då är det cosinus vi ska använda:

$$ F_x = F \cdot \cos \alpha $$

$$ F_x = 300 \cdot \cos 35^\circ \approx 245{,}7 $$

**Svar:** Cirka 246 N

**b)** Den lodräta komposanten $F_y$ är lika lång som motstående katet till 35°. Då är det sinus vi ska använda:

$$ F_y = F \cdot \sin \alpha $$

$$ F_y = 300 \cdot \sin 35^\circ \approx 172{,}1 $$

**Svar:** Cirka 172 N
:::
:::

::: variant hotell
**En receptionist drar en bagagevagn genom lobbyn. Handtaget bildar vinkeln 40° med golvet. Receptionisten drar med kraften 90 N. Avrunda till hela newton.<br>a) Hur stor är den vågräta komposanten $F_x$?<br>b) Hur stor är den lodräta komposanten $F_y$?**

::: figur
<svg viewBox="-90 -107.7 231.7 164.7" width="259" height="184" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, sans-serif" role="img" aria-label="En bagagevagn dras åt höger med kraften 90 N, snett uppåt i vinkeln 40 grader. Komposanterna Fx, vågrätt, och Fy, lodrätt, är streckade.">
<line x1="-88" y1="52" x2="130" y2="52" stroke="#7d766a" stroke-width="3"/>
<rect x="-78" y="35" width="70" height="6" rx="2" fill="#b88a2e" stroke="#2b3a4a" stroke-width="1.6"/>
<rect x="-72" y="7" width="30" height="28" rx="3" fill="#6b4a6e" stroke="#2b3a4a" stroke-width="1.6"/>
<rect x="-40" y="15" width="26" height="20" rx="3" fill="#4f7396" stroke="#2b3a4a" stroke-width="1.6"/>
<line x1="-12" y1="38" x2="0" y2="0" stroke="#b88a2e" stroke-width="3.4"/>
<circle cx="-66" cy="46" r="6" fill="#3a4048"/><circle cx="-66" cy="46" r="2.4" fill="#c9ced3"/>
<circle cx="-20" cy="46" r="6" fill="#3a4048"/><circle cx="-20" cy="46" r="2.4" fill="#c9ced3"/>
<path d="M30 0 A30 30 0 0 0 23 -19.3" fill="none" stroke="#2b3a4a" stroke-width="1.4"/>
<text x="46.4" y="-10.9" font-size="17" text-anchor="middle" fill="#1d2733">40°</text>
<line x1="0" y1="-79.7" x2="95" y2="-79.7" stroke="#2b3a4a" stroke-width="1.2" stroke-dasharray="5 4"/>
<line x1="95" y1="0" x2="95" y2="-79.7" stroke="#2b3a4a" stroke-width="1.2" stroke-dasharray="5 4"/>
<line x1="0" y1="0" x2="84" y2="0" stroke="#1f5fa8" stroke-width="3" stroke-linecap="butt" stroke-dasharray="6 4"/><polygon points="95,0 84,5.5 84,-5.5" fill="#1f5fa8"/>
<line x1="0" y1="0" x2="0" y2="-68.7" stroke="#1f5fa8" stroke-width="3" stroke-linecap="butt" stroke-dasharray="6 4"/><polygon points="0,-79.7 5.5,-68.7 -5.5,-68.7" fill="#1f5fa8"/>
<text x="0" y="-88.7" font-size="17" text-anchor="middle" fill="#1f5fa8"><tspan font-style="italic">F</tspan><tspan font-size="12.5" dy="4">y</tspan></text>
<text x="102" y="6" font-size="17" text-anchor="start" fill="#1f5fa8"><tspan font-style="italic">F</tspan><tspan font-size="12.5" dy="4">x</tspan></text>
<line x1="0" y1="0" x2="86.6" y2="-72.6" stroke="#b3261e" stroke-width="3.4" stroke-linecap="butt"/><polygon points="95,-79.7 90.1,-68.4 83,-76.8" fill="#b3261e"/>
<text x="102" y="-77.7" font-size="17" text-anchor="start" fill="#b3261e">90 N</text>
</svg>
:::

::: handskrift
typ: ma1a-komposant
variant: hotell
:::

::: textlosning
**a)** Kraften 90 N är hypotenusan. Den vågräta komposanten $F_x$ är närliggande katet till 40°. Då är det cosinus vi ska använda:

$$ F_x = F \cdot \cos \alpha $$

$$ F_x = 90 \cdot \cos 40^\circ \approx 68{,}9 $$

**Svar:** Cirka 69 N

**b)** Den lodräta komposanten $F_y$ är lika lång som motstående katet till 40°. Då är det sinus vi ska använda:

$$ F_y = F \cdot \sin \alpha $$

$$ F_y = 90 \cdot \sin 40^\circ \approx 57{,}9 $$

**Svar:** Cirka 58 N
:::
:::

::: variant industri
**En vinsch drar en maskin över ett golv. Vajern bildar vinkeln 25° med golvet. Vinschen drar med kraften 1 200 N. Avrunda till hela newton.<br>a) Hur stor är den vågräta komposanten $F_x$?<br>b) Hur stor är den lodräta komposanten $F_y$?**

::: figur
<svg viewBox="-86 -80.4 268.1 115.4" width="300" height="129" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, sans-serif" role="img" aria-label="En maskin dras åt höger med kraften 1 200 N, snett uppåt i vinkeln 25 grader. Komposanterna Fx, vågrätt, och Fy, lodrätt, är streckade.">
<line x1="-84" y1="30" x2="132.4" y2="30" stroke="#7d766a" stroke-width="3"/>
<rect x="-74" y="-30" width="74" height="60" rx="3" fill="#6f8794" stroke="#2b3a4a" stroke-width="1.6"/>
<rect x="-64" y="-20" width="28" height="20" rx="2" fill="#cfe2ef" stroke="#2b3a4a" stroke-width="1.6"/>
<circle cx="-20" cy="-14" r="5" fill="#c2403a"/><circle cx="-20" cy="2" r="5" fill="#7fae6a"/>
<rect x="-64" y="8" width="28" height="12" rx="1" fill="#4b5f6b" stroke="#2b3a4a" stroke-width="1.6"/>
<path d="M38.3 0 A38.3 38.3 0 0 0 34.7 -16.2" fill="none" stroke="#2b3a4a" stroke-width="1.4"/>
<text x="56.3" y="-6.5" font-size="17" text-anchor="middle" fill="#1d2733">25°</text>
<line x1="0" y1="-52.4" x2="112.4" y2="-52.4" stroke="#2b3a4a" stroke-width="1.2" stroke-dasharray="5 4"/>
<line x1="112.4" y1="0" x2="112.4" y2="-52.4" stroke="#2b3a4a" stroke-width="1.2" stroke-dasharray="5 4"/>
<line x1="0" y1="0" x2="101.4" y2="0" stroke="#1f5fa8" stroke-width="3" stroke-linecap="butt" stroke-dasharray="6 4"/><polygon points="112.4,0 101.4,5.5 101.4,-5.5" fill="#1f5fa8"/>
<line x1="0" y1="0" x2="0" y2="-41.4" stroke="#1f5fa8" stroke-width="3" stroke-linecap="butt" stroke-dasharray="6 4"/><polygon points="0,-52.4 5.5,-41.4 -5.5,-41.4" fill="#1f5fa8"/>
<text x="0" y="-61.4" font-size="17" text-anchor="middle" fill="#1f5fa8"><tspan font-style="italic">F</tspan><tspan font-size="12.5" dy="4">y</tspan></text>
<text x="119.4" y="6" font-size="17" text-anchor="start" fill="#1f5fa8"><tspan font-style="italic">F</tspan><tspan font-size="12.5" dy="4">x</tspan></text>
<line x1="0" y1="0" x2="102.4" y2="-47.8" stroke="#b3261e" stroke-width="3.4" stroke-linecap="butt"/><polygon points="112.4,-52.4 104.7,-42.8 100.1,-52.7" fill="#b3261e"/>
<text x="119.4" y="-50.4" font-size="17" text-anchor="start" fill="#b3261e">1 200 N</text>
</svg>
:::

::: handskrift
typ: ma1a-komposant
variant: industri
:::

::: textlosning
**a)** Kraften 1 200 N är hypotenusan. Den vågräta komposanten $F_x$ är närliggande katet till 25°. Då är det cosinus vi ska använda:

$$ F_x = F \cdot \cos \alpha $$

$$ F_x = 1\,200 \cdot \cos 25^\circ \approx 1\,087{,}6 $$

**Svar:** Cirka 1 088 N

**b)** Den lodräta komposanten $F_y$ är lika lång som motstående katet till 25°. Då är det sinus vi ska använda:

$$ F_y = F \cdot \sin \alpha $$

$$ F_y = 1\,200 \cdot \sin 25^\circ \approx 507{,}1 $$

**Svar:** Cirka 507 N
:::
:::

::: variant natur
**En häst drar en stock på en skogsväg. Kättingen bildar vinkeln 20° med marken. Hästen drar med kraften 1 500 N. Avrunda till hela newton.<br>a) Hur stor är den vågräta komposanten $F_x$?<br>b) Hur stor är den lodräta komposanten $F_y$?**

::: figur
<svg viewBox="-108 -70.4 294.2 88.4" width="329" height="99" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, sans-serif" role="img" aria-label="En stock dras åt höger med kraften 1 500 N, snett uppåt i vinkeln 20 grader. Komposanterna Fx, vågrätt, och Fy, lodrätt, är streckade.">
<line x1="-106" y1="13" x2="136.5" y2="13" stroke="#7d766a" stroke-width="3"/>
<rect x="-96" y="-13" width="88" height="26" fill="#8a6a45" stroke="#2b3a4a" stroke-width="1.6"/>
<line x1="-88" y1="-5" x2="-30" y2="-5" stroke="#6d5235" stroke-width="1.4"/>
<line x1="-70" y1="4" x2="-20" y2="4" stroke="#6d5235" stroke-width="1.4"/>
<ellipse cx="-8" cy="0" rx="8" ry="13" fill="#e0c79c" stroke="#2b3a4a" stroke-width="1.6"/><ellipse cx="-8" cy="0" rx="4" ry="7" fill="none" stroke="#b08f5c" stroke-width="1.2"/>
<path d="M48.3 0 A48.3 48.3 0 0 0 45.4 -16.5" fill="none" stroke="#2b3a4a" stroke-width="1.4"/>
<text x="66.6" y="-5.7" font-size="17" text-anchor="middle" fill="#1d2733">20°</text>
<line x1="0" y1="-42.4" x2="116.5" y2="-42.4" stroke="#2b3a4a" stroke-width="1.2" stroke-dasharray="5 4"/>
<line x1="116.5" y1="0" x2="116.5" y2="-42.4" stroke="#2b3a4a" stroke-width="1.2" stroke-dasharray="5 4"/>
<line x1="0" y1="0" x2="105.5" y2="0" stroke="#1f5fa8" stroke-width="3" stroke-linecap="butt" stroke-dasharray="6 4"/><polygon points="116.5,0 105.5,5.5 105.5,-5.5" fill="#1f5fa8"/>
<line x1="0" y1="0" x2="0" y2="-31.4" stroke="#1f5fa8" stroke-width="3" stroke-linecap="butt" stroke-dasharray="6 4"/><polygon points="0,-42.4 5.5,-31.4 -5.5,-31.4" fill="#1f5fa8"/>
<text x="0" y="-51.4" font-size="17" text-anchor="middle" fill="#1f5fa8"><tspan font-style="italic">F</tspan><tspan font-size="12.5" dy="4">y</tspan></text>
<text x="123.5" y="6" font-size="17" text-anchor="start" fill="#1f5fa8"><tspan font-style="italic">F</tspan><tspan font-size="12.5" dy="4">x</tspan></text>
<line x1="0" y1="0" x2="106.2" y2="-38.6" stroke="#b3261e" stroke-width="3.4" stroke-linecap="butt"/><polygon points="116.5,-42.4 108.1,-33.5 104.3,-43.8" fill="#b3261e"/>
<text x="123.5" y="-40.4" font-size="17" text-anchor="start" fill="#b3261e">1 500 N</text>
</svg>
:::

::: handskrift
typ: ma1a-komposant
variant: natur
:::

::: textlosning
**a)** Kraften 1 500 N är hypotenusan. Den vågräta komposanten $F_x$ är närliggande katet till 20°. Då är det cosinus vi ska använda:

$$ F_x = F \cdot \cos \alpha $$

$$ F_x = 1\,500 \cdot \cos 20^\circ \approx 1\,409{,}5 $$

**Svar:** Cirka 1 410 N

**b)** Den lodräta komposanten $F_y$ är lika lång som motstående katet till 20°. Då är det sinus vi ska använda:

$$ F_y = F \cdot \sin \alpha $$

$$ F_y = 1\,500 \cdot \sin 20^\circ \approx 513{,}0 $$

**Svar:** Cirka 513 N
:::
:::

::: variant restaurang
**En servitör drar en vagn med disk till köket. Handtaget bildar vinkeln 35° med golvet. Servitören drar med kraften 70 N. Avrunda till hela newton.<br>a) Hur stor är den vågräta komposanten $F_x$?<br>b) Hur stor är den lodräta komposanten $F_y$?**

::: figur
<svg viewBox="-82 -99.1 230.3 162.1" width="257" height="181" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, sans-serif" role="img" aria-label="En serveringsvagn dras åt höger med kraften 70 N, snett uppåt i vinkeln 35 grader. Komposanterna Fx, vågrätt, och Fy, lodrätt, är streckade.">
<line x1="-80" y1="58" x2="130" y2="58" stroke="#7d766a" stroke-width="3"/>
<rect x="-70" y="12" width="64" height="9" rx="2" fill="#aeb6bd" stroke="#2b3a4a" stroke-width="1.6"/>
<rect x="-70" y="36" width="64" height="8" rx="2" fill="#aeb6bd" stroke="#2b3a4a" stroke-width="1.6"/>
<line x1="-66" y1="12" x2="-66" y2="44" stroke="#2b3a4a" stroke-width="2"/>
<line x1="-10" y1="12" x2="-10" y2="44" stroke="#2b3a4a" stroke-width="2"/>
<rect x="-60" y="-4" width="20" height="16" rx="2" fill="#7fae9a" stroke="#2b3a4a" stroke-width="1.6"/>
<rect x="-36" y="0" width="18" height="12" rx="2" fill="#d9a55a" stroke="#2b3a4a" stroke-width="1.6"/>
<rect x="-54" y="24" width="30" height="12" rx="2" fill="#d6d2c8" stroke="#2b3a4a" stroke-width="1.6"/>
<line x1="-8" y1="16" x2="0" y2="0" stroke="#2b3a4a" stroke-width="3"/>
<circle cx="-58" cy="51" r="7" fill="#3a4048"/><circle cx="-58" cy="51" r="2.8" fill="#c9ced3"/>
<circle cx="-18" cy="51" r="7" fill="#3a4048"/><circle cx="-18" cy="51" r="2.8" fill="#c9ced3"/>
<path d="M30 0 A30 30 0 0 0 24.6 -17.2" fill="none" stroke="#2b3a4a" stroke-width="1.4"/>
<text x="47.1" y="-8.8" font-size="17" text-anchor="middle" fill="#1d2733">35°</text>
<line x1="0" y1="-71.1" x2="101.6" y2="-71.1" stroke="#2b3a4a" stroke-width="1.2" stroke-dasharray="5 4"/>
<line x1="101.6" y1="0" x2="101.6" y2="-71.1" stroke="#2b3a4a" stroke-width="1.2" stroke-dasharray="5 4"/>
<line x1="0" y1="0" x2="90.6" y2="0" stroke="#1f5fa8" stroke-width="3" stroke-linecap="butt" stroke-dasharray="6 4"/><polygon points="101.6,0 90.6,5.5 90.6,-5.5" fill="#1f5fa8"/>
<line x1="0" y1="0" x2="0" y2="-60.1" stroke="#1f5fa8" stroke-width="3" stroke-linecap="butt" stroke-dasharray="6 4"/><polygon points="0,-71.1 5.5,-60.1 -5.5,-60.1" fill="#1f5fa8"/>
<text x="0" y="-80.1" font-size="17" text-anchor="middle" fill="#1f5fa8"><tspan font-style="italic">F</tspan><tspan font-size="12.5" dy="4">y</tspan></text>
<text x="108.6" y="6" font-size="17" text-anchor="start" fill="#1f5fa8"><tspan font-style="italic">F</tspan><tspan font-size="12.5" dy="4">x</tspan></text>
<line x1="0" y1="0" x2="92.6" y2="-64.8" stroke="#b3261e" stroke-width="3.4" stroke-linecap="butt"/><polygon points="101.6,-71.1 95.7,-60.3 89.4,-69.3" fill="#b3261e"/>
<text x="108.6" y="-69.1" font-size="17" text-anchor="start" fill="#b3261e">70 N</text>
</svg>
:::

::: handskrift
typ: ma1a-komposant
variant: restaurang
:::

::: textlosning
**a)** Kraften 70 N är hypotenusan. Den vågräta komposanten $F_x$ är närliggande katet till 35°. Då är det cosinus vi ska använda:

$$ F_x = F \cdot \cos \alpha $$

$$ F_x = 70 \cdot \cos 35^\circ \approx 57{,}3 $$

**Svar:** Cirka 57 N

**b)** Den lodräta komposanten $F_y$ är lika lång som motstående katet till 35°. Då är det sinus vi ska använda:

$$ F_y = F \cdot \sin \alpha $$

$$ F_y = 70 \cdot \sin 35^\circ \approx 40{,}2 $$

**Svar:** Cirka 40 N
:::
:::

::: variant vvs
**En rörmokare drar en bunt kopparrör över golvet. Repet bildar vinkeln 40° med golvet. Rörmokaren drar med kraften 180 N. Avrunda till hela newton.<br>a) Hur stor är den vågräta komposanten $F_x$?<br>b) Hur stor är den lodräta komposanten $F_y$?**

::: figur
<svg viewBox="-106 -107.7 256.9 136.7" width="287" height="153" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, sans-serif" role="img" aria-label="En bunt kopparrör dras åt höger med kraften 180 N, snett uppåt i vinkeln 40 grader. Komposanterna Fx, vågrätt, och Fy, lodrätt, är streckade.">
<line x1="-104" y1="24" x2="130" y2="24" stroke="#7d766a" stroke-width="3"/>
<rect x="-94" y="12" width="94" height="12" fill="#b9793f" stroke="#2b3a4a" stroke-width="1.3"/>
<rect x="-94" y="0" width="94" height="12" fill="#b9793f" stroke="#2b3a4a" stroke-width="1.3"/>
<rect x="-94" y="-12" width="94" height="12" fill="#b9793f" stroke="#2b3a4a" stroke-width="1.3"/>
<line x1="-74" y1="-13" x2="-74" y2="24" stroke="#3a4048" stroke-width="3.4"/>
<line x1="-20" y1="-13" x2="-20" y2="24" stroke="#3a4048" stroke-width="3.4"/>
<path d="M30 0 A30 30 0 0 0 23 -19.3" fill="none" stroke="#2b3a4a" stroke-width="1.4"/>
<text x="46.4" y="-10.9" font-size="17" text-anchor="middle" fill="#1d2733">40°</text>
<line x1="0" y1="-79.7" x2="95" y2="-79.7" stroke="#2b3a4a" stroke-width="1.2" stroke-dasharray="5 4"/>
<line x1="95" y1="0" x2="95" y2="-79.7" stroke="#2b3a4a" stroke-width="1.2" stroke-dasharray="5 4"/>
<line x1="0" y1="0" x2="84" y2="0" stroke="#1f5fa8" stroke-width="3" stroke-linecap="butt" stroke-dasharray="6 4"/><polygon points="95,0 84,5.5 84,-5.5" fill="#1f5fa8"/>
<line x1="0" y1="0" x2="0" y2="-68.7" stroke="#1f5fa8" stroke-width="3" stroke-linecap="butt" stroke-dasharray="6 4"/><polygon points="0,-79.7 5.5,-68.7 -5.5,-68.7" fill="#1f5fa8"/>
<text x="0" y="-88.7" font-size="17" text-anchor="middle" fill="#1f5fa8"><tspan font-style="italic">F</tspan><tspan font-size="12.5" dy="4">y</tspan></text>
<text x="102" y="6" font-size="17" text-anchor="start" fill="#1f5fa8"><tspan font-style="italic">F</tspan><tspan font-size="12.5" dy="4">x</tspan></text>
<line x1="0" y1="0" x2="86.6" y2="-72.6" stroke="#b3261e" stroke-width="3.4" stroke-linecap="butt"/><polygon points="95,-79.7 90.1,-68.4 83,-76.8" fill="#b3261e"/>
<text x="102" y="-77.7" font-size="17" text-anchor="start" fill="#b3261e">180 N</text>
</svg>
:::

::: handskrift
typ: ma1a-komposant
variant: vvs
:::

::: textlosning
**a)** Kraften 180 N är hypotenusan. Den vågräta komposanten $F_x$ är närliggande katet till 40°. Då är det cosinus vi ska använda:

$$ F_x = F \cdot \cos \alpha $$

$$ F_x = 180 \cdot \cos 40^\circ \approx 137{,}9 $$

**Svar:** Cirka 138 N

**b)** Den lodräta komposanten $F_y$ är lika lång som motstående katet till 40°. Då är det sinus vi ska använda:

$$ F_y = F \cdot \sin \alpha $$

$$ F_y = 180 \cdot \sin 40^\circ \approx 115{,}7 $$

**Svar:** Cirka 116 N
:::
:::

::: variant vard
**En undersköterska drar en vagn med tvätt genom korridoren. Handtaget bildar vinkeln 25° med golvet. Undersköterskan drar med kraften 50 N. Avrunda till hela newton.<br>a) Hur stor är den vågräta komposanten $F_x$?<br>b) Hur stor är den lodräta komposanten $F_y$?**

::: figur
<svg viewBox="-82 -80.4 241.1 143.4" width="269" height="160" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, sans-serif" role="img" aria-label="En tvättvagn dras åt höger med kraften 50 N, snett uppåt i vinkeln 25 grader. Komposanterna Fx, vågrätt, och Fy, lodrätt, är streckade.">
<line x1="-80" y1="58" x2="132.4" y2="58" stroke="#7d766a" stroke-width="3"/>
<rect x="-70" y="12" width="64" height="9" rx="2" fill="#aeb6bd" stroke="#2b3a4a" stroke-width="1.6"/>
<rect x="-70" y="36" width="64" height="8" rx="2" fill="#aeb6bd" stroke="#2b3a4a" stroke-width="1.6"/>
<line x1="-66" y1="12" x2="-66" y2="44" stroke="#2b3a4a" stroke-width="2"/>
<line x1="-10" y1="12" x2="-10" y2="44" stroke="#2b3a4a" stroke-width="2"/>
<rect x="-60" y="-4" width="20" height="16" rx="2" fill="#7fae9a" stroke="#2b3a4a" stroke-width="1.6"/>
<rect x="-36" y="0" width="18" height="12" rx="2" fill="#d9a55a" stroke="#2b3a4a" stroke-width="1.6"/>
<rect x="-54" y="24" width="30" height="12" rx="2" fill="#d6d2c8" stroke="#2b3a4a" stroke-width="1.6"/>
<line x1="-8" y1="16" x2="0" y2="0" stroke="#2b3a4a" stroke-width="3"/>
<circle cx="-58" cy="51" r="7" fill="#3a4048"/><circle cx="-58" cy="51" r="2.8" fill="#c9ced3"/>
<circle cx="-18" cy="51" r="7" fill="#3a4048"/><circle cx="-18" cy="51" r="2.8" fill="#c9ced3"/>
<path d="M38.3 0 A38.3 38.3 0 0 0 34.7 -16.2" fill="none" stroke="#2b3a4a" stroke-width="1.4"/>
<text x="56.3" y="-6.5" font-size="17" text-anchor="middle" fill="#1d2733">25°</text>
<line x1="0" y1="-52.4" x2="112.4" y2="-52.4" stroke="#2b3a4a" stroke-width="1.2" stroke-dasharray="5 4"/>
<line x1="112.4" y1="0" x2="112.4" y2="-52.4" stroke="#2b3a4a" stroke-width="1.2" stroke-dasharray="5 4"/>
<line x1="0" y1="0" x2="101.4" y2="0" stroke="#1f5fa8" stroke-width="3" stroke-linecap="butt" stroke-dasharray="6 4"/><polygon points="112.4,0 101.4,5.5 101.4,-5.5" fill="#1f5fa8"/>
<line x1="0" y1="0" x2="0" y2="-41.4" stroke="#1f5fa8" stroke-width="3" stroke-linecap="butt" stroke-dasharray="6 4"/><polygon points="0,-52.4 5.5,-41.4 -5.5,-41.4" fill="#1f5fa8"/>
<text x="0" y="-61.4" font-size="17" text-anchor="middle" fill="#1f5fa8"><tspan font-style="italic">F</tspan><tspan font-size="12.5" dy="4">y</tspan></text>
<text x="119.4" y="6" font-size="17" text-anchor="start" fill="#1f5fa8"><tspan font-style="italic">F</tspan><tspan font-size="12.5" dy="4">x</tspan></text>
<line x1="0" y1="0" x2="102.4" y2="-47.8" stroke="#b3261e" stroke-width="3.4" stroke-linecap="butt"/><polygon points="112.4,-52.4 104.7,-42.8 100.1,-52.7" fill="#b3261e"/>
<text x="119.4" y="-50.4" font-size="17" text-anchor="start" fill="#b3261e">50 N</text>
</svg>
:::

::: handskrift
typ: ma1a-komposant
variant: vard
:::

::: textlosning
**a)** Kraften 50 N är hypotenusan. Den vågräta komposanten $F_x$ är närliggande katet till 25°. Då är det cosinus vi ska använda:

$$ F_x = F \cdot \cos \alpha $$

$$ F_x = 50 \cdot \cos 25^\circ \approx 45{,}3 $$

**Svar:** Cirka 45 N

**b)** Den lodräta komposanten $F_y$ är lika lång som motstående katet till 25°. Då är det sinus vi ska använda:

$$ F_y = F \cdot \sin \alpha $$

$$ F_y = 50 \cdot \sin 25^\circ \approx 21{,}1 $$

**Svar:** Cirka 21 N
:::
:::
:::

::: sammanfattning "Sammanfattning"
::: sampunkt "Vektor och skalär"
- **Vektor:** har storlek och riktning, till exempel kraft och hastighet.
- **Skalär:** har bara storlek, till exempel massa och tid.
- En vektor ritas som en pil. Längden visar storleken.
:::

::: sampunkt "Samma linje"
- **Den resulterande kraften** $F_R$ ger samma verkan som alla krafter tillsammans.
- Åt samma håll: lägg ihop.
- Åt motsatt håll: dra bort den mindre från den större.
:::

::: sampunkt "Rät vinkel"
- Storlek: $F_R^2 = F_1^2 + F_2^2$
- Riktning: räkna ut vinkeln med $\tan^{-1}$.
- Hastigheter läggs ihop på samma sätt.
:::

::: sampunkt "Komposanter"
- En sned kraft delas upp i en vågrät och en lodrät del.
- Vågrätt: $F_x = F \cdot \cos \alpha$
- Lodrätt: $F_y = F \cdot \sin \alpha$
:::
:::
