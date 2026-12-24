---
id: ma1c-4.1
title: Koordinatsystem och linjära modeller
course: Matematik nivå 1c
chapter: Räta linjer och funktioner
chapterNumber: 4
section: '4.1'
---

# Koordinatsystem och linjära modeller

## Koordinatsystem

För att ange läget i ett plan behövs två tallinjer som skär varandra i rät
vinkel: en vågrät ***x*-axel** och en lodrät ***y*-axel**. Tillsammans bildar
de ett **koordinatsystem**. Punkten där axlarna skär varandra kallas **origo**.

Läget för en punkt anges med två **koordinater**. De skrivs inom parentes, med
*x*-koordinaten (läget i sidled) först och *y*-koordinaten (läget i höjdled)
sist: $(x, y)$. Origo är alltså punkten $(0, 0)$.

::: figur
<svg viewBox="-16 -21 225 213" width="267" height="253" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="Ett koordinatsystem med två punkter markerade. Punkten 2 komma 3 ligger 2 steg åt höger och 3 steg upp från origo. Punkten minus 1 komma 4 ligger 1 steg åt vänster och 4 steg upp."><line x1="0" y1="0" x2="0" y2="185" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="25" y1="0" x2="25" y2="185" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="50" y1="0" x2="50" y2="185" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="75" y1="0" x2="75" y2="185" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="100" y1="0" x2="100" y2="185" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="125" y1="0" x2="125" y2="185" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="150" y1="0" x2="150" y2="185" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="175" y1="0" x2="175" y2="185" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0" y1="185" x2="185" y2="185" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0" y1="160" x2="185" y2="160" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0" y1="135" x2="185" y2="135" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0" y1="110" x2="185" y2="110" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0" y1="85" x2="185" y2="85" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0" y1="60" x2="185" y2="60" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0" y1="35" x2="185" y2="35" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0" y1="10" x2="185" y2="10" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0" y1="135" x2="197" y2="135" stroke="#1f2530" stroke-width="1.6"/><polygon points="206,135 196,130.5 196,139.5" fill="#1f2530"/><line x1="50" y1="185" x2="50" y2="-8" stroke="#1f2530" stroke-width="1.6"/><polygon points="50,-17 45.5,-7 54.5,-7" fill="#1f2530"/><text x="204" y="155" font-size="16" text-anchor="end" fill="#1f2530"><tspan font-style="italic">x</tspan></text><text x="59" y="-6" font-size="16" fill="#1f2530"><tspan font-style="italic">y</tspan></text><text x="0" y="153" font-size="14" text-anchor="middle" fill="#1f2530">−2</text><text x="25" y="153" font-size="14" text-anchor="middle" fill="#1f2530">−1</text><text x="75" y="153" font-size="14" text-anchor="middle" fill="#1f2530">1</text><text x="100" y="153" font-size="14" text-anchor="middle" fill="#1f2530">2</text><text x="125" y="153" font-size="14" text-anchor="middle" fill="#1f2530">3</text><text x="150" y="153" font-size="14" text-anchor="middle" fill="#1f2530">4</text><text x="175" y="153" font-size="14" text-anchor="middle" fill="#1f2530">5</text><text x="44" y="189.66666666666666" font-size="14" text-anchor="end" fill="#1f2530">−2</text><text x="44" y="114.66666666666667" font-size="14" text-anchor="end" fill="#1f2530">1</text><text x="44" y="89.66666666666667" font-size="14" text-anchor="end" fill="#1f2530">2</text><text x="44" y="64.66666666666667" font-size="14" text-anchor="end" fill="#1f2530">3</text><text x="44" y="39.666666666666664" font-size="14" text-anchor="end" fill="#1f2530">4</text><text x="44" y="14.666666666666668" font-size="14" text-anchor="end" fill="#1f2530">5</text><line x1="100" y1="135" x2="100" y2="60" stroke="#2563c9" stroke-width="1.4" stroke-dasharray="4 3"/><line x1="50" y1="60" x2="100" y2="60" stroke="#2563c9" stroke-width="1.4" stroke-dasharray="4 3"/><circle cx="100" cy="60" r="3.6" fill="#1f2530"/><text x="108" y="54" font-size="14" text-anchor="start" fill="#1f2530">(2, 3)</text><line x1="25" y1="135" x2="25" y2="35" stroke="#2563c9" stroke-width="1.4" stroke-dasharray="4 3"/><circle cx="25" cy="35" r="3.6" fill="#1f2530"/><text x="13" y="27" font-size="14" text-anchor="middle" fill="#1f2530">(−1, 4)</text></svg>

Börja i origo. Punkten $(2, 3)$ nås med 2 steg åt höger och 3 steg uppåt. Punkten
$(-1, 4)$ nås med 1 steg åt vänster och 4 steg uppåt.
:::

Till vänster om origo är *x*-koordinaten negativ, och nedanför origo är
*y*-koordinaten negativ.

::: tips "Så ritar du ett koordinatsystem"
1. Dra en vågrät linje med linjal. Det är *x*-axeln. Rita en pilspets i den **högra** änden, eftersom talen blir större åt höger.
2. Dra en lodrät linje som skär *x*-axeln. Det är *y*-axeln. Rita en pilspets i den **övre** änden, eftersom talen blir större uppåt.
3. Skriv ***x*** vid pilspetsen på den vågräta axeln och ***y*** vid pilspetsen på den lodräta.
4. Skriv ut skalan: **minst ett värde på varje axel**, till exempel 1. Utan värden går det inte att veta hur stort ett steg är. Det ska alltid vara lika långt mellan varje steg på en axel. Däremot får *x*-axeln och *y*-axeln ha olika skala, till exempel 1 per ruta på *x*-axeln och 10 per ruta på *y*-axeln.

Pennan nedan ritar ett koordinatsystem steg för steg. Klicka för att se nästa steg.

::: handskrift
typ: ritakoordinatsystem
:::
:::

Axlarna delar in koordinatsystemet i fyra områden, som kallas **kvadranter**. I
den första kvadranten är både *x*- och *y*-koordinaten positiva. Sedan kommer
den andra, tredje och fjärde kvadranten moturs. Står det i en uppgift att en
punkt ligger i första kvadranten vet vi alltså att båda koordinaterna är
positiva. En punkt som ligger på en av axlarna hör inte till någon kvadrant.

::: figur
<svg viewBox="-10 -21 248 244" width="294" height="290" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="Koordinatsystemets fyra kvadranter: första kvadranten uppe till höger, andra uppe till vänster, tredje nere till vänster och fjärde nere till höger. Peka eller tryck på en kvadrant så visas koordinaternas tecken där."><style>.q41-g{cursor:pointer;outline:none}.q41-g .q41-area{fill:rgba(37,99,201,0);transition:fill .18s ease}.q41-g:hover .q41-area,.q41-g:focus .q41-area{fill:rgba(37,99,201,0.08)}.q41-g .q41-lbl{opacity:0;transition:opacity .18s ease;pointer-events:none}.q41-g:hover .q41-lbl,.q41-g:focus .q41-lbl{opacity:1}.q41-g:hover .q41-n,.q41-g:focus .q41-n{font-weight:600}</style><line x1="0" y1="0" x2="0" y2="216" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0" y1="0" x2="216" y2="0" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="27" y1="0" x2="27" y2="216" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0" y1="27" x2="216" y2="27" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="54" y1="0" x2="54" y2="216" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0" y1="54" x2="216" y2="54" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="81" y1="0" x2="81" y2="216" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0" y1="81" x2="216" y2="81" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="108" y1="0" x2="108" y2="216" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0" y1="108" x2="216" y2="108" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="135" y1="0" x2="135" y2="216" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0" y1="135" x2="216" y2="135" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="162" y1="0" x2="162" y2="216" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0" y1="162" x2="216" y2="162" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="189" y1="0" x2="189" y2="216" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0" y1="189" x2="216" y2="189" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="216" y1="0" x2="216" y2="216" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0" y1="216" x2="216" y2="216" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0" y1="108" x2="226" y2="108" stroke="#1f2530" stroke-width="1.6"/><polygon points="235,108 225,103.5 225,112.5" fill="#1f2530"/><line x1="108" y1="216" x2="108" y2="-9" stroke="#1f2530" stroke-width="1.6"/><polygon points="108,-18 103.5,-8 112.5,-8" fill="#1f2530"/><text x="234" y="99" font-size="16" font-style="italic" text-anchor="end" fill="#1f2530">x</text><text x="117" y="-6" font-size="16" font-style="italic" fill="#1f2530">y</text><text x="0" y="126" font-size="14" text-anchor="middle" fill="#1f2530">−4</text><text x="102" y="221" font-size="14" text-anchor="end" fill="#1f2530">−4</text><text x="54" y="126" font-size="14" text-anchor="middle" fill="#1f2530">−2</text><text x="102" y="167" font-size="14" text-anchor="end" fill="#1f2530">−2</text><text x="162" y="126" font-size="14" text-anchor="middle" fill="#1f2530">2</text><text x="102" y="59" font-size="14" text-anchor="end" fill="#1f2530">2</text><text x="216" y="126" font-size="14" text-anchor="middle" fill="#1f2530">4</text><text x="102" y="5" font-size="14" text-anchor="end" fill="#1f2530">4</text><g class="q41-g" tabindex="0"><rect class="q41-area" x="108" y="0" width="108" height="108"/><rect x="125" y="23" width="78" height="38" fill="#fdfaf3" stroke="#1f2530" stroke-width="1"/><text x="164" y="39" font-size="14" text-anchor="middle" fill="#1f2530" class="q41-n">första</text><text x="164" y="55" font-size="14" text-anchor="middle" fill="#1f2530" class="q41-n">kvadranten</text><g class="q41-lbl"><rect x="134" y="64" width="60" height="22" rx="4" fill="#fdfaf3" stroke="#1f2530" stroke-width="1"/><text x="164" y="80" font-size="15" font-weight="600" text-anchor="middle" fill="#2563c9">(+, +)</text></g></g><g class="q41-g" tabindex="0"><rect class="q41-area" x="0" y="0" width="108" height="108"/><rect x="2" y="23" width="78" height="38" fill="#fdfaf3" stroke="#1f2530" stroke-width="1"/><text x="41" y="39" font-size="14" text-anchor="middle" fill="#1f2530" class="q41-n">andra</text><text x="41" y="55" font-size="14" text-anchor="middle" fill="#1f2530" class="q41-n">kvadranten</text><g class="q41-lbl"><rect x="11" y="64" width="60" height="22" rx="4" fill="#fdfaf3" stroke="#1f2530" stroke-width="1"/><text x="41" y="80" font-size="15" font-weight="600" text-anchor="middle" fill="#2563c9">(−, +)</text></g></g><g class="q41-g" tabindex="0"><rect class="q41-area" x="0" y="108" width="108" height="108"/><rect x="2" y="139" width="78" height="38" fill="#fdfaf3" stroke="#1f2530" stroke-width="1"/><text x="41" y="155" font-size="14" text-anchor="middle" fill="#1f2530" class="q41-n">tredje</text><text x="41" y="171" font-size="14" text-anchor="middle" fill="#1f2530" class="q41-n">kvadranten</text><g class="q41-lbl"><rect x="11" y="180" width="60" height="22" rx="4" fill="#fdfaf3" stroke="#1f2530" stroke-width="1"/><text x="41" y="196" font-size="15" font-weight="600" text-anchor="middle" fill="#2563c9">(−, −)</text></g></g><g class="q41-g" tabindex="0"><rect class="q41-area" x="108" y="108" width="108" height="108"/><rect x="125" y="139" width="78" height="38" fill="#fdfaf3" stroke="#1f2530" stroke-width="1"/><text x="164" y="155" font-size="14" text-anchor="middle" fill="#1f2530" class="q41-n">fjärde</text><text x="164" y="171" font-size="14" text-anchor="middle" fill="#1f2530" class="q41-n">kvadranten</text><g class="q41-lbl"><rect x="134" y="180" width="60" height="22" rx="4" fill="#fdfaf3" stroke="#1f2530" stroke-width="1"/><text x="164" y="196" font-size="15" font-weight="600" text-anchor="middle" fill="#2563c9">(+, −)</text></g></g></svg>

Kvadranterna numreras moturs med start uppe till höger. Peka eller tryck på en kvadrant så visas *x*- och *y*-koordinaternas tecken där.
:::

## Linjära modeller

Med en **modell** beskriver vi något i verkligheten med matematik. Om något ökar
eller minskar lika mycket i varje steg säger vi att det ändras i *jämn takt*. En
modell för en sådan ändring kallas **linjär modell**, eftersom grafen blir en rät
linje. Priset för en taxiresa ökar till exempel lika mycket för varje kilometer,
och ett ljus som brinner blir lika mycket kortare varje timme.

::: figur
<svg viewBox="0 -4 244 180" width="290" height="214" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="Två grafer till linjära modeller. Den vänstra är en rät linje som börjar i ett startvärde på y-axeln och går uppåt. Den högra är en rät linje som börjar i ett startvärde på y-axeln och går nedåt."><text x="56" y="10" font-size="16" text-anchor="middle" fill="#1f2530">Ökar</text><line x1="8" y1="150" x2="102" y2="150" stroke="#1f2530" stroke-width="1.6"/><polygon points="111,150 101,145.5 101,154.5" fill="#1f2530"/><line x1="8" y1="150" x2="8" y2="34" stroke="#1f2530" stroke-width="1.6"/><polygon points="8,25 3.5,35 12.5,35" fill="#1f2530"/><text x="109" y="168" font-size="16" text-anchor="end" fill="#1f2530"><tspan font-style="italic">x</tspan></text><text x="17" y="36" font-size="16" text-anchor="start" fill="#1f2530"><tspan font-style="italic">y</tspan></text><line x1="8" y1="116" x2="98" y2="54" stroke="#2563c9" stroke-width="2" /><circle cx="8" cy="116" r="3.6" fill="#2563c9"/><text x="22" y="134" font-size="14" text-anchor="start" fill="#2563c9">startvärde</text><text x="182" y="10" font-size="16" text-anchor="middle" fill="#1f2530">Minskar</text><line x1="134" y1="150" x2="228" y2="150" stroke="#1f2530" stroke-width="1.6"/><polygon points="237,150 227,145.5 227,154.5" fill="#1f2530"/><line x1="134" y1="150" x2="134" y2="34" stroke="#1f2530" stroke-width="1.6"/><polygon points="134,25 129.5,35 138.5,35" fill="#1f2530"/><text x="235" y="168" font-size="16" text-anchor="end" fill="#1f2530"><tspan font-style="italic">x</tspan></text><text x="143" y="36" font-size="16" text-anchor="start" fill="#1f2530"><tspan font-style="italic">y</tspan></text><line x1="134" y1="60" x2="224" y2="132" stroke="#2563c9" stroke-width="2" /><circle cx="134" cy="60" r="3.6" fill="#2563c9"/><text x="148" y="61" font-size="14" text-anchor="start" fill="#2563c9">startvärde</text></svg>

Grafen till en linjär modell är en rät linje. Startvärdet är *y*-värdet där linjen skär *y*-axeln.
:::

En linjär modell kan beskrivas med en **formel**, en **värdetabell** eller en
**graf**. Formeln byggs upp av startvärdet och ändringen för varje steg:

::: formel "Formeln för en linjär modell"
$$
y = \text{startvärde} + \text{ändring per steg} \cdot x
$$

Startvärdet är *y*-värdet när $x = 0$. Minskar *y* är ändringen negativ, och då
blir det ett minustecken i formeln.
:::

::: exempel "Exempel 1: Bilverkstaden (Grund)"
hjälpmedel: utan
**En bilverkstad tar 500 kr i fast avgift för en reparation och sedan 400 kr
för varje timmes arbete. Visa sambandet mellan kostnaden $y$ kr för $x$
arbetade timmar med en<br>a) formel&emsp;&emsp;b) värdetabell&emsp;&emsp;c) graf.**

::: handskrift
typ: bilverkstad
:::

::: textlosning
**a)** Den fasta avgiften 500 kr betalas alltid, även om arbetet tar 0 timmar.
Den är startvärdet. Varje timme kostar 400 kr, så $x$ timmar kostar
$400 \cdot x = 400x$ kr. Hela kostnaden är summan av de två delarna.

**Svar:** $y = 500 + 400x$

**b)** Vi väljer några värden på $x$ och räknar ut kostnaden $y$ med formeln:

| $x$ (h) | Beräkning | $y$ (kr) |
| --- | --- | --- |
| 0 | $500 + 400 \cdot 0$ | 500 |
| 1 | $500 + 400 \cdot 1$ | 900 |
| 2 | $500 + 400 \cdot 2$ | 1 300 |
| 3 | $500 + 400 \cdot 3$ | 1 700 |
| 4 | $500 + 400 \cdot 4$ | 2 100 |

**c)** Varje rad i värdetabellen är en punkt: $(0,\ 500)$, $(1,\ 900)$,
$(2,\ 1\,300)$, $(3,\ 1\,700)$ och $(4,\ 2\,100)$. Den största *x*-koordinaten är
4 och den största *y*-koordinaten är $2\,100$. Så långt måste axlarna minst gå.
Vi prickar in punkterna:

::: figur
<svg viewBox="-45 -21 203.8 217.5" width="242" height="258" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="Ett koordinatsystem med de fem punkterna 0 komma 500, 1 komma 900, 2 komma 1300, 3 komma 1700 och 4 komma 2100 inprickade."><line x1="0" y1="0" x2="0" y2="172.5" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="28" y1="0" x2="28" y2="172.5" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="56" y1="0" x2="56" y2="172.5" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="84" y1="0" x2="84" y2="172.5" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="112" y1="0" x2="112" y2="172.5" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0" y1="172.5" x2="128.8" y2="172.5" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0" y1="135" x2="128.8" y2="135" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0" y1="97.5" x2="128.8" y2="97.5" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0" y1="60" x2="128.8" y2="60" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0" y1="22.5" x2="128.8" y2="22.5" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0" y1="172.5" x2="146.8" y2="172.5" stroke="#1f2530" stroke-width="1.6"/><polygon points="155.8,172.5 145.8,168 145.8,177" fill="#1f2530"/><line x1="0" y1="172.5" x2="0" y2="-8" stroke="#1f2530" stroke-width="1.6"/><polygon points="0,-17 -4.5,-7 4.5,-7" fill="#1f2530"/><text x="153.8" y="163.5" font-size="16" text-anchor="end" fill="#1f2530"><tspan font-style="italic">x</tspan></text><text x="155.8" y="190.5" font-size="14" text-anchor="end" fill="#1f2530">h</text><text x="9" y="-6" font-size="16" fill="#1f2530"><tspan font-style="italic">y</tspan></text><text x="-9" y="-6" font-size="14" text-anchor="end" fill="#1f2530">kr</text><text x="28" y="190.5" font-size="14" text-anchor="middle" fill="#1f2530">1</text><text x="56" y="190.5" font-size="14" text-anchor="middle" fill="#1f2530">2</text><text x="84" y="190.5" font-size="14" text-anchor="middle" fill="#1f2530">3</text><text x="112" y="190.5" font-size="14" text-anchor="middle" fill="#1f2530">4</text><text x="-6" y="139.66666666666666" font-size="14" text-anchor="end" fill="#1f2530">500</text><text x="-6" y="102.16666666666667" font-size="14" text-anchor="end" fill="#1f2530">1 000</text><text x="-6" y="64.66666666666667" font-size="14" text-anchor="end" fill="#1f2530">1 500</text><text x="-6" y="27.166666666666668" font-size="14" text-anchor="end" fill="#1f2530">2 000</text><circle cx="0" cy="135" r="3.6" fill="#1f2530"/><circle cx="28" cy="105" r="3.6" fill="#1f2530"/><circle cx="56" cy="75" r="3.6" fill="#1f2530"/><circle cx="84" cy="45" r="3.6" fill="#1f2530"/><circle cx="112" cy="15" r="3.6" fill="#1f2530"/></svg>
:::

Punkterna ligger på en rät linje. Vi drar linjen med linjal och får grafen:

::: figur
<svg viewBox="-45 -21 203.8 217.5" width="242" height="258" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="Samma koordinatsystem där de fem punkterna har förbundits med en rät linje: grafen till y lika med 500 plus 400 x."><line x1="0" y1="0" x2="0" y2="172.5" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="28" y1="0" x2="28" y2="172.5" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="56" y1="0" x2="56" y2="172.5" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="84" y1="0" x2="84" y2="172.5" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="112" y1="0" x2="112" y2="172.5" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0" y1="172.5" x2="128.8" y2="172.5" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0" y1="135" x2="128.8" y2="135" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0" y1="97.5" x2="128.8" y2="97.5" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0" y1="60" x2="128.8" y2="60" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0" y1="22.5" x2="128.8" y2="22.5" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="0" y1="172.5" x2="146.8" y2="172.5" stroke="#1f2530" stroke-width="1.6"/><polygon points="155.8,172.5 145.8,168 145.8,177" fill="#1f2530"/><line x1="0" y1="172.5" x2="0" y2="-8" stroke="#1f2530" stroke-width="1.6"/><polygon points="0,-17 -4.5,-7 4.5,-7" fill="#1f2530"/><text x="153.8" y="163.5" font-size="16" text-anchor="end" fill="#1f2530"><tspan font-style="italic">x</tspan></text><text x="155.8" y="190.5" font-size="14" text-anchor="end" fill="#1f2530">h</text><text x="9" y="-6" font-size="16" fill="#1f2530"><tspan font-style="italic">y</tspan></text><text x="-9" y="-6" font-size="14" text-anchor="end" fill="#1f2530">kr</text><text x="28" y="190.5" font-size="14" text-anchor="middle" fill="#1f2530">1</text><text x="56" y="190.5" font-size="14" text-anchor="middle" fill="#1f2530">2</text><text x="84" y="190.5" font-size="14" text-anchor="middle" fill="#1f2530">3</text><text x="112" y="190.5" font-size="14" text-anchor="middle" fill="#1f2530">4</text><text x="-6" y="139.66666666666666" font-size="14" text-anchor="end" fill="#1f2530">500</text><text x="-6" y="102.16666666666667" font-size="14" text-anchor="end" fill="#1f2530">1 000</text><text x="-6" y="64.66666666666667" font-size="14" text-anchor="end" fill="#1f2530">1 500</text><text x="-6" y="27.166666666666668" font-size="14" text-anchor="end" fill="#1f2530">2 000</text><line x1="0" y1="135" x2="123.2" y2="3" stroke="#2563c9" stroke-width="2" /><circle cx="0" cy="135" r="3.6" fill="#1f2530"/><circle cx="28" cy="105" r="3.6" fill="#1f2530"/><circle cx="56" cy="75" r="3.6" fill="#1f2530"/><circle cx="84" cy="45" r="3.6" fill="#1f2530"/><circle cx="112" cy="15" r="3.6" fill="#1f2530"/></svg>

Grafen till $y = 500 + 400x$ är en rät linje.
:::
:::
:::

I nästa exempel är startvärdet inte givet. Då börjar vi med att ta reda på hur
stor ändringen är för varje steg.

::: exempel "Exempel 2: Luftballongen (Mellan)"
hjälpmedel: utan
**En luftballong sjunker i jämn takt. Efter 3 minuter är den på höjden 440 m och
efter 8 minuter på höjden 240 m.<br>a) Hur många meter sjunker ballongen per minut?<br>b) Ställ upp en formel för höjden $y$ m efter $x$ minuter.<br>c) Efter hur många minuter landar ballongen?**

::: handskrift
typ: luftballongen
:::

::: textlosning
**a)** Mellan mätningarna går det $8 - 3 = 5\ \text{minuter}$. Under den tiden sjunker
ballongen $440 - 240 = 200\ \mathrm{m}$. Den sjunker lika mycket varje minut:

$$
\frac{200}{5} = 40
$$

**Svar:** 40 m per minut

**b)** Startvärdet är höjden när $x = 0$. Under de första 3 minuterna sjönk
ballongen $3 \cdot 40 = 120\ \mathrm{m}$, så från början var den 120 m högre upp:

$$
440 + 120 = 560
$$

Höjden minskar med 40 m varje minut, så termen $40x$ dras bort.

**Svar:** $y = 560 - 40x$

**c)** När ballongen landar är höjden 0. Vi sätter in $y = 0$ i formeln:

$$
\begin{aligned}
0 &= 560 - 40x \\
0 \mathbin{\boldsymbol{+}} \boldsymbol{40x} &= 560 - 40x \mathbin{\boldsymbol{+}} \boldsymbol{40x} \\
40x &= 560 \\
\frac{40x}{\boldsymbol{40}} &= \frac{560}{\boldsymbol{40}} \\
x &= 14
\end{aligned}
$$

Kontroll med den andra mätningen: $560 - 40 \cdot 8 = 240$, som i uppgiften.

**Svar:** Efter 14 minuter
:::
:::

::: sammanfattning "Sammanfattning"

::: sampunkt "Koordinatsystem"
- Två tallinjer i rät vinkel: en vågrät ***x*-axel** och en lodrät ***y*-axel**.
- Axlarna skär varandra i **origo**, $(0, 0)$.
- En punkts **koordinater** skrivs $(x, y)$: läget i sidled först, läget i
  höjdled sist.
- Rita pilar åt höger och uppåt, $x$ och $y$ vid pilspetsarna och minst ett
  värde på varje axel.
:::

::: sampunkt "Kvadranterna"
- De fyra områdena numreras **moturs** med start uppe till höger.
- **Första kvadranten**: både $x$ och $y$ positiva.
- En punkt på en axel hör inte till någon kvadrant.

::: figur
<svg viewBox="4 2 200 122" width="238" height="145" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="Ett koordinatsystem med de fyra kvadranterna. Första kvadranten uppe till höger har x och y positiva, andra uppe till vänster x negativ och y positiv, tredje nere till vänster båda negativa och fjärde nere till höger x positiv och y negativ."><line x1="10" y1="62" x2="189" y2="62" stroke="#1f2530" stroke-width="1.5" stroke-linecap="butt"/><polygon points="198,62 189,66 189,58" fill="#1f2530"/><line x1="104" y1="120" x2="104" y2="13" stroke="#1f2530" stroke-width="1.5" stroke-linecap="butt"/><polygon points="104,4 108,13 100,13" fill="#1f2530"/><text x="196" y="79" font-size="16" text-anchor="end" fill="#1f2530"><tspan font-style="italic">x</tspan></text><text x="112" y="14" font-size="16" fill="#1f2530"><tspan font-style="italic">y</tspan></text><text x="152" y="30" font-size="16" text-anchor="middle" font-weight="600" fill="#1f2530">Första</text><text x="152" y="49" font-size="16" text-anchor="middle" fill="#2563c9">(+, +)</text><text x="54" y="30" font-size="16" text-anchor="middle" font-weight="600" fill="#1f2530">Andra</text><text x="54" y="49" font-size="16" text-anchor="middle" fill="#2563c9">(−, +)</text><text x="54" y="88" font-size="16" text-anchor="middle" font-weight="600" fill="#1f2530">Tredje</text><text x="54" y="107" font-size="16" text-anchor="middle" fill="#2563c9">(−, −)</text><text x="152" y="88" font-size="16" text-anchor="middle" font-weight="600" fill="#1f2530">Fjärde</text><text x="152" y="107" font-size="16" text-anchor="middle" fill="#2563c9">(+, −)</text></svg>
:::
:::

::: sampunkt "Linjär modell"
- Beskriver något som ändras i **jämn takt**, lika mycket i varje steg.
- Kan beskrivas med en **formel**, en **värdetabell** eller en **graf**.
- Grafen är en **rät linje**. Den lutar nedåt om *y* minskar.
:::

::: sampunkt "Formeln"
- $y = \text{startvärde}$ $+\ \text{ändring per steg} \cdot x$
- **Startvärdet** är *y*-värdet när $x = 0$, till exempel en fast avgift.
- Minskar *y* blir det minus: $y = 560 - 40x$.
- Två mätningar räcker: dela ändringen i *y* med ändringen i *x*, och räkna
  sedan tillbaka till $x = 0$.
:::
:::
