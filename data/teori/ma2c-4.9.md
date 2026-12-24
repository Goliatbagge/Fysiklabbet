---
id: ma2c-4.9
title: Triangelsatserna
course: Matematik nivå 2c
chapter: Geometri
chapterNumber: 4
section: '4.9'
---

# Triangelsatserna

I det här avsnittet finns tre satser om hur en linje delar en triangels
sidor. Tillsammans kallas de **triangelsatserna**. Alla tre bygger på
likformiga trianglar.

## Parallelltransversaler

En **parallelltransversal** i en triangel är en linje som är parallell med
en av sidorna och skär de två andra. I figuren är sträckan $DE$ parallell
med sidan $BC$. Den skär av en mindre triangel, $ADE$, som kallas
**topptriangel**.

::: figur
<svg viewBox="4 4 216 156" width="335" height="242" xmlns="http://www.w3.org/2000/svg" role="img" font-family="Poppins, system-ui, sans-serif" aria-label="Triangeln A B C med en parallelltransversal från punkten D på sidan A B till punkten E på sidan A C. Transversalen är parallell med B C. A D är a, D B är b, A E är c, E C är d, D E är e och B C är f."><polygon points="100,22 68.8,70 140.8,70" fill="rgba(37,99,201,0.10)" stroke="none" stroke-linejoin="round"/><polygon points="100,22 22,142 202,142" fill="none" stroke="#1f2530" stroke-width="1.8" stroke-linejoin="round"/><line x1="68.8" y1="70" x2="140.8" y2="70" stroke="#2563c9" stroke-width="2" stroke-linecap="round"/><text x="100" y="15" font-size="13" text-anchor="middle" fill="#1f2530">A</text><text x="16" y="154" font-size="13" text-anchor="end" fill="#1f2530">B</text><text x="208" y="154" font-size="13" text-anchor="start" fill="#1f2530">C</text><text x="60.8" y="73" font-size="13" text-anchor="end" fill="#1f2530">D</text><text x="148.8" y="73" font-size="13" text-anchor="start" fill="#1f2530">E</text><text x="77.7" y="44.2" font-size="13" text-anchor="end" fill="#1f2530"><tspan font-style="italic">a</tspan></text><text x="38.7" y="104.2" font-size="13" text-anchor="end" fill="#1f2530"><tspan font-style="italic">b</tspan></text><text x="126.5" y="43" font-size="13" text-anchor="start" fill="#1f2530"><tspan font-style="italic">c</tspan></text><text x="177.5" y="103" font-size="13" text-anchor="start" fill="#1f2530"><tspan font-style="italic">d</tspan></text><text x="104.8" y="85" font-size="13" text-anchor="middle" fill="#2563c9"><tspan font-style="italic">e</tspan></text><text x="112" y="136" font-size="13" text-anchor="middle" fill="#1f2530"><tspan font-style="italic">f</tspan></text></svg>
:::

Sidan $AB$ delas i $a$ och $b$, så hela sidan är $a + b$. Sidan $AC$ delas
i $c$ och $d$, så hela sidan är $c + d$. Topptriangelns bas är $e$ och hela
triangelns bas är $f$.

::: formel "Topptriangelsatsen"
En parallelltransversal bildar en topptriangel som är likformig med hela
triangeln.

$$
\frac{AD}{AB} = \frac{AE}{AC} = \frac{DE}{BC}
$$

Med beteckningarna i figuren blir det

$$
\frac{a}{a + b} = \frac{c}{c + d} = \frac{e}{f}
$$

::: härledning "Bevis — Topptriangelsatsen"
Vi visar att $\triangle ADE$ och $\triangle ABC$ har två lika stora vinklar.

::: figur
<svg viewBox="4 4 216 156" width="313" height="226" xmlns="http://www.w3.org/2000/svg" role="img" font-family="Poppins, system-ui, sans-serif" aria-label="Triangeln A B C med parallelltransversalen D E. Vinkeln vid A är gemensam för den lilla och den stora triangeln. Vinklarna vid D och B är markerade som lika stora."><polygon points="100,22 68.8,70 140.8,70" fill="rgba(37,99,201,0.10)" stroke="none" stroke-linejoin="round"/><polygon points="100,22 22,142 202,142" fill="none" stroke="#1f2530" stroke-width="1.8" stroke-linejoin="round"/><line x1="68.8" y1="70" x2="140.8" y2="70" stroke="#2563c9" stroke-width="2" stroke-linecap="round"/><text x="100" y="15" font-size="13" text-anchor="middle" fill="#1f2530">A</text><text x="16" y="154" font-size="13" text-anchor="end" fill="#1f2530">B</text><text x="208" y="154" font-size="13" text-anchor="start" fill="#1f2530">C</text><text x="60.8" y="73" font-size="13" text-anchor="end" fill="#1f2530">D</text><text x="148.8" y="73" font-size="13" text-anchor="start" fill="#1f2530">E</text><path d="M 91.8,34.6 A 15 15 0 0 0 109.7,33.4" fill="none" stroke="#1f2530" stroke-width="1.3"/><path d="M 76.4,58.3 A 14 14 0 0 1 82.8,70" fill="none" stroke="#c8324a" stroke-width="1.3"/><line x1="77.6" y1="65.2" x2="84.6" y2="61.4" stroke="#c8324a" stroke-width="1.3" stroke-linecap="round"/><path d="M 29.6,130.3 A 14 14 0 0 1 36,142" fill="none" stroke="#c8324a" stroke-width="1.3"/><line x1="30.8" y1="137.2" x2="37.8" y2="133.4" stroke="#c8324a" stroke-width="1.3" stroke-linecap="round"/></svg>
:::

Vinkeln vid $A$ finns i båda trianglarna.

$\angle ADE = \angle ABC$, eftersom de är likbelägna vinklar och $DE$ är
parallell med $BC$.

Två vinklar är alltså lika stora, och då är trianglarna likformiga:
$\triangle ADE \sim \triangle ABC$. I likformiga trianglar är förhållandet
mellan motsvarande sidor lika:

$$
\frac{AD}{AB} = \frac{AE}{AC} = \frac{DE}{BC}
$$

v.s.v.
:::
:::

::: formel "Transversalsatsen"
En parallelltransversal delar två av triangelns sidor i samma förhållande.

$$
\frac{AD}{DB} = \frac{AE}{EC}
$$

Med beteckningarna i figuren blir det

$$
\frac{a}{b} = \frac{c}{d}
$$

::: härledning "Bevis — Transversalsatsen"
Topptriangelsatsen är redan bevisad, så vi vet att

$$
\frac{a}{a + b} = \frac{c}{c + d}
$$

Är två bråk lika stora är de också lika stora när vi byter plats på täljare
och nämnare i båda:

$$
\frac{a + b}{a} = \frac{c + d}{c}
$$

Vi delar upp bråken:

$$
\frac{a}{a} + \frac{b}{a} = \frac{c}{c} + \frac{d}{c}
$$

$$
1 + \frac{b}{a} = 1 + \frac{d}{c}
$$

Vi subtraherar 1 från båda led:

$$
\frac{b}{a} = \frac{d}{c}
$$

Till sist byter vi plats på täljare och nämnare i båda led igen:

$$
\frac{a}{b} = \frac{c}{d}
$$

v.s.v.
:::
:::

::: tips "Topptriangelsatsen eller transversalsatsen?"
Titta efter om någon av baserna $DE$ och $BC$ är med i uppgiften.

- **Baserna är med:** använd topptriangelsatsen. Jämför då med **hela**
  sidan, $a + b$. Ett vanligt fel är att skriva
  $\dfrac{a}{b} = \dfrac{e}{f}$.
- **Baserna är inte med:** båda satserna fungerar, men transversalsatsen
  ger oftast enklare räkning.
:::

::: exempel "Exempel 1 — Parallelltransversal (Mellan)"
hjälpmedel: utan
**Sträckan $DE$ är parallell med $BC$. Bestäm $x$.**

::: figur
<svg viewBox="4 4 184 150" width="276" height="225" xmlns="http://www.w3.org/2000/svg" role="img" font-family="Poppins, system-ui, sans-serif" aria-label="Triangeln A B C med sträckan D E parallell med B C. A D är 4 centimeter, D B är 8 centimeter, A E är x och E C är 10 centimeter."><polygon points="65.1,23.2 24,136 164,136" fill="none" stroke="#1f2530" stroke-width="1.8" stroke-linejoin="round"/><line x1="51.4" y1="60.8" x2="98" y2="60.8" stroke="#1f2530" stroke-width="1.8" stroke-linecap="round"/><text x="65.1" y="16.2" font-size="13" text-anchor="middle" fill="#1f2530">A</text><text x="18" y="148" font-size="13" text-anchor="end" fill="#1f2530">B</text><text x="170" y="148" font-size="13" text-anchor="start" fill="#1f2530">C</text><text x="43.4" y="63.8" font-size="13" text-anchor="end" fill="#1f2530">D</text><text x="106" y="63.8" font-size="13" text-anchor="start" fill="#1f2530">E</text><text x="50.7" y="42.6" font-size="13" text-anchor="end" fill="#1f2530">4</text><text x="30.2" y="99" font-size="13" text-anchor="end" fill="#1f2530">8</text><text x="87.6" y="38.9" font-size="13" text-anchor="start" fill="#1f2530"><tspan font-style="italic">x</tspan></text><text x="137" y="95.2" font-size="13" text-anchor="start" fill="#1f2530">10</text><text x="184" y="18" font-size="12" text-anchor="end" fill="#1f2530">(cm)</text></svg>
:::

::: handskrift
typ: paralleltransversal
:::

::: textlosning
Baserna är inte med i uppgiften, så båda satserna fungerar. Vi löser
uppgiften på två sätt och jämför.

**Med transversalsatsen**

$$
\frac{x}{10} = \frac{4}{8}
$$

Vi multiplicerar båda led med 10:

$$
\frac{x}{10} \cdot \boldsymbol{10} = \frac{4}{8} \cdot \boldsymbol{10}
$$

$$
x = \frac{40}{8}
$$

$$
x = 5
$$

**Med topptriangelsatsen**

Nu jämför vi med hela sidorna, som är $4 + 8 = 12$ och $x + 10$:

$$
\frac{4}{12} = \frac{x}{x + 10}
$$

Korsvis multiplikation ger

$$
4(x + 10) = 12x
$$

$$
4x + 40 = 12x
$$

Vi subtraherar $4x$ från båda led:

$$
4x + 40 \mathbin{\boldsymbol{-}} \boldsymbol{4x} = 12x \mathbin{\boldsymbol{-}} \boldsymbol{4x}
$$

$$
40 = 8x
$$

Vi dividerar båda led med 8:

$$
\frac{40}{\boldsymbol{8}} = \frac{8x}{\boldsymbol{8}}
$$

$$
5 = x
$$

Båda satserna ger samma svar, men transversalsatsen är snabbare här.

**Svar:** 5 cm
:::
:::

::: exempel "Exempel 2 — Hur bred är sjön? (Mellan)"
hjälpmedel: utan
**Olivia vill veta hur långt det är över en sjö, från $B$ till $C$. Hon mäter
på land från punkten $A$. Sträckan $DE$ är parallell med $BC$, och måtten
står i figuren. Hur långt är det från $B$ till $C$?**

::: figur
<svg viewBox="-10 2 206 222" width="309" height="333" xmlns="http://www.w3.org/2000/svg" role="img" font-family="Poppins, system-ui, sans-serif" aria-label="En sjö sedd uppifrån. Punkterna B och C ligger på var sin strand, med avståndet x mellan sig. Från punkten A går en rak sträcka till B och en till C. D ligger på A B, 30 meter från A och 60 meter från B. E ligger på A C. Sträckan D E är 25 meter och parallell med B C."><polygon points="173.3,34 175.3,35.8 176.1,37.7 175.4,39.6 173.2,41.5 169.6,43.2 164.7,44.7 158.9,45.9 152.6,47 146.2,47.9 139.9,48.6 133.7,49.4 127.9,50.1 122.1,50.8 116.3,51.6 110.3,52.3 104,53 97.4,53.5 90.6,53.8 83.6,53.8 76.7,53.7 69.9,53.3 63.3,52.7 56.9,52 50.6,51.3 44.5,50.4 38.3,49.5 32.3,48.5 26.5,47.4 21.1,46.1 16.5,44.7 12.9,43 10.5,41.2 9.5,39.4 9.8,37.5 11.1,35.7 13.3,34 15.9,31.8 18.5,29.8 20.9,27.9 22.9,25.9 24.6,24 26.1,21.9 27.9,19.7 30.1,17.5 33.1,15.3 37,13.2 42,11.4 47.9,9.9 54.5,8.8 61.6,8 68.9,7.6 76.2,7.5 83.5,7.5 90.6,7.7 97.6,8 104.5,8.3 111.3,8.8 118,9.5 124.5,10.3 130.6,11.4 136.2,12.8 141.2,14.4 145.4,16.1 149.1,18 152.2,19.9 155.1,21.9 157.9,23.8 160.9,25.6 164,27.6 167.3,29.6 170.5,31.7" fill="#d6e6f2" stroke="#6f9cc0" stroke-width="1.2" stroke-linejoin="round"/><line x1="106" y1="206" x2="8.1" y2="34" stroke="#1f2530" stroke-width="1.6" stroke-linecap="round"/><line x1="106" y1="206" x2="173.1" y2="34" stroke="#1f2530" stroke-width="1.6" stroke-linecap="round"/><line x1="8.1" y1="34" x2="173.1" y2="34" stroke="#2563c9" stroke-width="1.8" stroke-linecap="round" stroke-dasharray="6 5"/><line x1="73.4" y1="148.7" x2="128.4" y2="148.7" stroke="#1f2530" stroke-width="1.8" stroke-linecap="round"/><circle cx="106" cy="206" r="2.8" fill="#1f2530"/><circle cx="8.1" cy="34" r="2.8" fill="#1f2530"/><circle cx="173.1" cy="34" r="2.8" fill="#1f2530"/><circle cx="73.4" cy="148.7" r="2.8" fill="#1f2530"/><circle cx="128.4" cy="148.7" r="2.8" fill="#1f2530"/><text x="106" y="222" font-size="13" text-anchor="middle" fill="#1f2530">A</text><text x="1.1" y="28" font-size="13" text-anchor="middle" fill="#1f2530">B</text><text x="181.1" y="28" font-size="13" text-anchor="middle" fill="#1f2530">C</text><text x="65.4" y="156.7" font-size="13" text-anchor="end" fill="#1f2530">D</text><text x="136.4" y="156.7" font-size="13" text-anchor="start" fill="#1f2530">E</text><text x="82.7" y="187.9" font-size="13" text-anchor="end" fill="#1f2530">30 m</text><text x="33.8" y="101.9" font-size="13" text-anchor="end" fill="#1f2530">60 m</text><text x="100.9" y="141.7" font-size="13" text-anchor="middle" fill="#1f2530">25 m</text><text x="90.6" y="27" font-size="13" text-anchor="middle" fill="#2563c9"><tspan font-style="italic">x</tspan></text></svg>
:::

::: handskrift
typ: sjobredd
:::

::: textlosning
Baserna $DE$ och $BC$ är med i uppgiften, så vi använder
topptriangelsatsen. Hela sidan $AB$ är

$$
30 + 60 = 90
$$

Vi kan lika gärna skriva alla förhållanden med hela triangeln överst. Då
hamnar $x$ i täljaren, och ekvationen blir lättare att lösa:

$$
\frac{BC}{DE} = \frac{AB}{AD}
$$

$$
\frac{x}{25} = \frac{90}{30}
$$

$$
\frac{x}{25} = 3
$$

Vi multiplicerar båda led med 25:

$$
\frac{x}{25} \cdot \boldsymbol{25} = 3 \cdot \boldsymbol{25}
$$

$$
x = 75
$$

Hela sidan $AB$ är tre gånger så lång som $AD$. Då ska $BC$ vara tre gånger
så lång som $DE$, och det stämmer.

**Svar:** 75 m
:::
:::

## Bisektrissatsen

En **bisektris** delar en vinkel mitt itu. I figuren delar bisektrisen
$CD$ vinkeln vid $C$. Den delar också sidan $AB$ i två delar, men de
är oftast olika långa. Den längre delen ligger vid den längre av sidorna
$AC$ och $BC$.

::: figur
<svg viewBox="6 45.865809292112004 204 124.134190707888" width="316" height="192" xmlns="http://www.w3.org/2000/svg" role="img" font-family="Poppins, system-ui, sans-serif" aria-label="Triangeln A B C. Bisektrisen från C delar vinkeln vid C i två lika stora delar och träffar sidan A B i punkten D."><polygon points="24,150 192,150 128.9,69.9" fill="none" stroke="#1f2530" stroke-width="1.8" stroke-linejoin="round"/><line x1="128.9" y1="69.9" x2="118.8" y2="150" stroke="#2563c9" stroke-width="1.8" stroke-linecap="round"/><path d="M 113,82 A 20 20 0 0 0 126.4,89.7" fill="none" stroke="#c8324a" stroke-width="1.3"/><line x1="120.9" y1="83.7" x2="116.9" y2="90.7" stroke="#c8324a" stroke-width="1.3" stroke-linecap="round"/><path d="M 125.9,93.7 A 24 24 0 0 0 143.7,88.7" fill="none" stroke="#c8324a" stroke-width="1.3"/><line x1="134.2" y1="89.1" x2="136.4" y2="96.8" stroke="#c8324a" stroke-width="1.3" stroke-linecap="round"/><text x="18" y="160" font-size="13" text-anchor="end" fill="#1f2530">A</text><text x="198" y="160" font-size="13" text-anchor="start" fill="#1f2530">B</text><text x="128.9" y="62.9" font-size="13" text-anchor="middle" fill="#1f2530">C</text><text x="119.8" y="165" font-size="13" text-anchor="middle" fill="#1f2530">D</text></svg>
:::

::: formel "Bisektrissatsen"
En bisektris delar den motstående sidan i samma förhållande som de två
andra sidorna.

$$
\frac{AD}{BD} = \frac{AC}{BC}
$$

Delen $AD$ ligger vid sidan $AC$, och delen $BD$ ligger vid sidan $BC$.

::: härledning "Bevis — Bisektrissatsen"
Vi förlänger bisektrisen $CD$ till en punkt $P$ och väljer $P$ så att
$BP = BC$. Då är $\triangle CBP$ likbent.

::: figur
<svg viewBox="6 45.865809292112004 204 188.05606534580144" width="275" height="254" xmlns="http://www.w3.org/2000/svg" role="img" font-family="Poppins, system-ui, sans-serif" aria-label="Triangeln A B C med bisektrisen C D förlängd nedåt till punkten P. Sträckorna B C och B P är lika långa. Vinklarna A C D, B C D och B P D är markerade som lika stora."><polygon points="128.9,69.9 24,150 118.8,150" fill="rgba(37,99,201,0.10)" stroke="none" stroke-linejoin="round"/><polygon points="192,150 118.8,150 110.9,211.9" fill="rgba(200,50,74,0.10)" stroke="none" stroke-linejoin="round"/><polygon points="24,150 192,150 128.9,69.9" fill="none" stroke="#1f2530" stroke-width="1.8" stroke-linejoin="round"/><line x1="128.9" y1="69.9" x2="118.8" y2="150" stroke="#2563c9" stroke-width="1.8" stroke-linecap="round"/><line x1="118.8" y1="150" x2="110.9" y2="211.9" stroke="#2563c9" stroke-width="1.8" stroke-linecap="round" stroke-dasharray="6 5"/><line x1="192" y1="150" x2="110.9" y2="211.9" stroke="#1f2530" stroke-width="1.6" stroke-linecap="round"/><path d="M 113,82 A 20 20 0 0 0 126.4,89.7" fill="none" stroke="#c8324a" stroke-width="1.3"/><line x1="120.9" y1="83.7" x2="116.9" y2="90.7" stroke="#c8324a" stroke-width="1.3" stroke-linecap="round"/><path d="M 125.9,93.7 A 24 24 0 0 0 143.7,88.7" fill="none" stroke="#c8324a" stroke-width="1.3"/><line x1="134.2" y1="89.1" x2="136.4" y2="96.8" stroke="#c8324a" stroke-width="1.3" stroke-linecap="round"/><path d="M 113.7,190.1 A 22 22 0 0 1 128.4,198.6" fill="none" stroke="#c8324a" stroke-width="1.3"/><line x1="119.9" y1="196.3" x2="123.9" y2="189.4" stroke="#c8324a" stroke-width="1.3" stroke-linecap="round"/><path d="M 105.8,150 A 13 13 0 0 1 120.4,137.1" fill="none" stroke="#1f2530" stroke-width="1.3"/><line x1="112.1" y1="144" x2="106.1" y2="138.6" stroke="#1f2530" stroke-width="1.3" stroke-linecap="round"/><line x1="113.6" y1="142.6" x2="109.1" y2="136" stroke="#1f2530" stroke-width="1.3" stroke-linecap="round"/><path d="M 131.8,150 A 13 13 0 0 1 117.1,162.9" fill="none" stroke="#1f2530" stroke-width="1.3"/><line x1="125.5" y1="156" x2="131.4" y2="161.4" stroke="#1f2530" stroke-width="1.3" stroke-linecap="round"/><line x1="123.9" y1="157.4" x2="128.5" y2="164" stroke="#1f2530" stroke-width="1.3" stroke-linecap="round"/><line x1="163.2" y1="120.8" x2="170.3" y2="115.2" stroke="#1f2530" stroke-width="1.4" stroke-linecap="round"/><line x1="165.7" y1="123.9" x2="172.8" y2="118.3" stroke="#1f2530" stroke-width="1.4" stroke-linecap="round"/><line x1="160.1" y1="168.7" x2="165.5" y2="175.9" stroke="#1f2530" stroke-width="1.4" stroke-linecap="round"/><line x1="156.9" y1="171.2" x2="162.3" y2="178.3" stroke="#1f2530" stroke-width="1.4" stroke-linecap="round"/><text x="18" y="160" font-size="13" text-anchor="end" fill="#1f2530">A</text><text x="198" y="160" font-size="13" text-anchor="start" fill="#1f2530">B</text><text x="128.9" y="62.9" font-size="13" text-anchor="middle" fill="#1f2530">C</text><text x="108.8" y="166" font-size="13" text-anchor="end" fill="#1f2530">D</text><text x="110.9" y="227.9" font-size="13" text-anchor="middle" fill="#1f2530">P</text></svg>
:::

Vi visar att $\triangle CAD$ och $\triangle PBD$ har två lika stora vinklar.

$\angle ACD = \angle BCD$, eftersom $CD$ är en bisektris.

$\angle BCD = \angle BPD$, eftersom de är basvinklar i den likbenta
triangeln $CBP$.

Alltså är $\angle ACD = \angle BPD$.

$\angle ADC = \angle BDP$, eftersom de är vertikalvinklar.

Två vinklar är lika stora, så $\triangle CAD \sim \triangle PBD$.
Förhållandet mellan motsvarande sidor är då lika:

$$
\frac{AD}{BD} = \frac{AC}{BP}
$$

Vi valde $P$ så att $BP = BC$. Därför kan vi byta ut $BP$ mot $BC$:

$$
\frac{AD}{BD} = \frac{AC}{BC}
$$

v.s.v.
:::
:::

::: exempel "Exempel 3 — Bisektris (Grund)"
hjälpmedel: utan
**En bisektris delar en av triangelns sidor i delarna 3 cm och 5 cm.
Bestäm sidan $x$.**

::: figur
<svg viewBox="8 34.11568423673467 218 81.88431576326533" width="327" height="123" xmlns="http://www.w3.org/2000/svg" role="img" font-family="Poppins, system-ui, sans-serif" aria-label="En triangel där en bisektris från det vänstra hörnet delar den motstående sidan i delarna 3 och 5 centimeter. Den övre sidan, vid delen 3, är 9 centimeter. Den nedre sidan, vid delen 5, är x."><polygon points="124.9,44.1 20,96 215,96" fill="none" stroke="#1f2530" stroke-width="1.8" stroke-linejoin="round"/><line x1="20" y1="96" x2="158.7" y2="63.6" stroke="#1f2530" stroke-width="1.6" stroke-linecap="round"/><path d="M 52.3,80 A 36 36 0 0 1 55.1,87.8" fill="none" stroke="#1f2530" stroke-width="1.3"/><line x1="50.1" y1="85.2" x2="57.6" y2="82.5" stroke="#1f2530" stroke-width="1.3" stroke-linecap="round"/><path d="M 58.9,86.9 A 40 40 0 0 1 60,96" fill="none" stroke="#1f2530" stroke-width="1.3"/><line x1="55.8" y1="91.9" x2="63.7" y2="91" stroke="#1f2530" stroke-width="1.3" stroke-linecap="round"/><text x="68.9" y="64.1" font-size="13" text-anchor="end" fill="#1f2530">9</text><text x="145.8" y="48.2" font-size="13" text-anchor="start" fill="#1f2530">3</text><text x="190.8" y="74.2" font-size="13" text-anchor="start" fill="#1f2530">5</text><text x="117.5" y="112" font-size="13" text-anchor="middle" fill="#1f2530"><tspan font-style="italic">x</tspan></text><text x="224" y="48.1" font-size="13" text-anchor="end" fill="#1f2530">(cm)</text></svg>
:::

::: handskrift
typ: bisektrissatsen
:::

::: textlosning
Delen 5 cm ligger vid sidan $x$, och delen 3 cm ligger vid sidan 9 cm.
Bisektrissatsen ger

$$
\frac{x}{9} = \frac{5}{3}
$$

Vi multiplicerar båda led med 9:

$$
\frac{x}{9} \cdot \boldsymbol{9} = \frac{5}{3} \cdot \boldsymbol{9}
$$

$$
x = \frac{45}{3}
$$

$$
x = 15
$$

Delen 5 cm är längre än delen 3 cm. Då ska $x$ vara längre än 9 cm, och det
stämmer.

**Svar:** 15 cm
:::
:::

::: sammanfattning "Sammanfattning"

::: sampunkt "Topptriangelsatsen"
- En **parallelltransversal** är parallell med en av triangelns sidor.
- **Topptriangeln** är likformig med hela triangeln:
  $\dfrac{a}{a + b} = \dfrac{c}{c + d} = \dfrac{e}{f}$
- I nämnaren står **hela** sidan, inte bara den nedre delen.

::: figur
<svg viewBox="0 1 224 105" width="284" height="133" xmlns="http://www.w3.org/2000/svg" role="img" font-family="Poppins, system-ui, sans-serif" aria-label="En triangel med en parallelltransversal. Vänstra sidan delas i a överst och b nederst, högra sidan i c överst och d nederst. Transversalen har längden e och basen längden f."><polygon points="112,8 70.2,45.7 153.8,45.7" fill="rgba(37,99,201,0.10)" stroke="none" stroke-linejoin="round"/><polygon points="112,8 10,100 214,100" fill="none" stroke="#1f2530" stroke-width="1.8" stroke-linejoin="round"/><line x1="70.2" y1="45.7" x2="153.8" y2="45.7" stroke="#2563c9" stroke-width="2" stroke-linecap="round"/><text x="85.7" y="23" font-size="15" text-anchor="end" fill="#1f2530"><tspan font-style="italic">a</tspan></text><text x="34.7" y="69" font-size="15" text-anchor="end" fill="#1f2530"><tspan font-style="italic">b</tspan></text><text x="138.3" y="23" font-size="15" text-anchor="start" fill="#1f2530"><tspan font-style="italic">c</tspan></text><text x="189.3" y="69" font-size="15" text-anchor="start" fill="#1f2530"><tspan font-style="italic">d</tspan></text><text x="112" y="61.7" font-size="15" text-anchor="middle" fill="#2563c9"><tspan font-style="italic">e</tspan></text><text x="112" y="94" font-size="15" text-anchor="middle" fill="#1f2530"><tspan font-style="italic">f</tspan></text></svg>
:::
:::

::: sampunkt "Transversalsatsen"
- Parallelltransversalen delar de två sidorna i **samma förhållande**:
  $\dfrac{a}{b} = \dfrac{c}{d}$
- Här jämförs bara **delarna** av sidorna.
- Är någon av **baserna** $e$ och $f$ med i uppgiften måste vi använda
  topptriangelsatsen.
- Annars fungerar båda, men transversalsatsen ger oftast enklare räkning.
:::

::: sampunkt "Bisektrissatsen"
- En **bisektris** delar en vinkel mitt itu.
- Den delar den motstående sidan i samma förhållande som de två andra
  sidorna: $\dfrac{AD}{BD} = \dfrac{AC}{BC}$
- Delen $AD$ ligger vid sidan $AC$.

::: figur
<svg viewBox="20 5.22150774342667 184 108.77849225657333" width="234" height="138" xmlns="http://www.w3.org/2000/svg" role="img" font-family="Poppins, system-ui, sans-serif" aria-label="Triangeln A B C där bisektrisen från C delar vinkeln vid C i två lika stora delar och träffar sidan A B i punkten D."><polygon points="42,92 182,92 129.4,25.2" fill="none" stroke="#1f2530" stroke-width="1.8" stroke-linejoin="round"/><line x1="129.4" y1="25.2" x2="121" y2="92" stroke="#2563c9" stroke-width="1.8" stroke-linecap="round"/><path d="M 115.1,36.1 A 18 18 0 0 0 127.2,43.1" fill="none" stroke="#c8324a" stroke-width="1.3"/><line x1="122.4" y1="37.4" x2="118.4" y2="44.3" stroke="#c8324a" stroke-width="1.3" stroke-linecap="round"/><path d="M 126.8,46.1 A 21 21 0 0 0 142.4,41.7" fill="none" stroke="#c8324a" stroke-width="1.3"/><line x1="134" y1="41.6" x2="136.1" y2="49.3" stroke="#c8324a" stroke-width="1.3" stroke-linecap="round"/><text x="36" y="102" font-size="15" text-anchor="end" fill="#1f2530">A</text><text x="188" y="102" font-size="15" text-anchor="start" fill="#1f2530">B</text><text x="129.4" y="19.2" font-size="15" text-anchor="middle" fill="#1f2530">C</text><text x="121" y="110" font-size="15" text-anchor="middle" fill="#1f2530">D</text></svg>
:::
:::

::: sampunkt "Bevisen i korthet"
- **Topptriangelsatsen:** vinkeln vid toppen är gemensam, och vinklarna vid
  basen är likbelägna. Alltså är trianglarna likformiga.
- **Transversalsatsen:** skrivs om från topptriangelsatsen.
- **Bisektrissatsen:** bisektrisen förlängs så att det bildas en likbent
  triangel. Då finns två likformiga trianglar.
:::
:::
