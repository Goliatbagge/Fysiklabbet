---
id: ma3b-2.2
title: Linjär optimering
course: Matematik fortsättning nivå 1b
chapter: Linjär optimering och derivatan
chapterNumber: 2
section: '2.2'
---

# Linjär optimering

En möbelsnickare tillverkar stolar och bord. Varje stol och varje bord ger
en vinst, men verkstaden har bara ett visst antal arbetstimmar i veckan.
Hur många av varje ska tillverkas för att vinsten ska bli så stor som
möjligt? Den sortens fråga löses med **linjär optimering**. Att optimera
betyder att hitta det bästa valet, till exempel störst vinst eller lägst
kostnad, när resurserna är begränsade.

## Begrepp

Ett problem i linjär optimering byggs upp av några delar som alltid
återkommer.

- **Variabler**: de storheter vi själva får välja, till exempel antalet
  stolar $x$ och antalet bord $y$.
- **Bivillkor**: begränsningarna, skrivna som olikheter. Hit hör ofta
  $x \geq 0$ och $y \geq 0$, eftersom antal inte kan vara negativa.
- **Tillåtet område**: området i koordinatsystemet där alla bivillkoren
  gäller. Varje punkt i området är ett möjligt val, men står $x$ och $y$ för
  antal måste koordinaterna också vara heltal.
- **Målfunktion**: den storhet som ska bli så stor eller så liten som
  möjligt, till exempel vinsten $V = 400x + 500y$.

Ordet linjär kommer av att både bivillkoren och målfunktionen är linjära.
De innehåller bara $x$ och $y$ gånger konstanter, aldrig till exempel $x^2$
eller $x \cdot y$. Därför blir alla gränser räta linjer när området ritas.

::: formel "Hörnpunktsmetoden"
Är det tillåtna området begränsat antar målfunktionen sitt **största** och
sitt **minsta** värde i någon av områdets **hörnpunkter**.

Beräkna därför målfunktionens värde i varje hörnpunkt och jämför.
:::

::: exempel "Exempel 1 — Största och minsta värde i ett område (Grund)"
hjälpmedel: utan
**Figuren visar ett område med hörnpunkterna $(0, 0)$, $(5, 0)$, $(3, 2)$ och $(0, 3)$. Bestäm det största och det minsta värdet av $z = 2x + 3y$ i området.**

::: figur
<svg class="dia-bred" viewBox="-41 -207 329 232" width="447" height="315" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="Ett skuggat område som begränsas av axlarna och linjerna x plus y lika med 5 och x plus 3y lika med 9. Hörnpunkterna är 0 komma 0, 5 komma 0, 3 komma 2 och 0 komma 3."><line x1="36" y1="13.6" x2="36" y2="-183.6" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="72" y1="13.6" x2="72" y2="-183.6" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="108" y1="13.6" x2="108" y2="-183.6" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="144" y1="13.6" x2="144" y2="-183.6" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="180" y1="13.6" x2="180" y2="-183.6" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="216" y1="13.6" x2="216" y2="-183.6" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="252" y1="13.6" x2="252" y2="-183.6" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="-14.4" y1="-34" x2="266.4" y2="-34" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="-14.4" y1="-68" x2="266.4" y2="-68" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="-14.4" y1="-102" x2="266.4" y2="-102" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="-14.4" y1="-136" x2="266.4" y2="-136" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="-14.4" y1="-170" x2="266.4" y2="-170" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><polygon points="0,0 180,0 108,-68 0,-102" fill="rgba(37,99,201,0.16)" stroke="none"/><line x1="-14.4" y1="0" x2="276.4" y2="0" stroke="#1f2530" stroke-width="1.6"/><polygon points="284.4,0 274.4,-4.5 274.4,4.5" fill="#1f2530"/><line x1="0" y1="13.6" x2="0" y2="-191.6" stroke="#1f2530" stroke-width="1.6"/><polygon points="0,-199.6 -4.5,-189.6 4.5,-189.6" fill="#1f2530"/><text x="282.4" y="18" font-size="14" text-anchor="end" fill="#1f2530"><tspan font-style="italic">x</tspan></text><text x="9" y="-192.4" font-size="14" text-anchor="start" fill="#1f2530"><tspan font-style="italic">y</tspan></text><line x1="36" y1="-3.5" x2="36" y2="3.5" stroke="#1f2530" stroke-width="1.2"/><text x="36" y="17" font-size="13" text-anchor="middle" fill="#1f2530">1</text><line x1="72" y1="-3.5" x2="72" y2="3.5" stroke="#1f2530" stroke-width="1.2"/><text x="72" y="17" font-size="13" text-anchor="middle" fill="#1f2530">2</text><line x1="108" y1="-3.5" x2="108" y2="3.5" stroke="#1f2530" stroke-width="1.2"/><text x="108" y="17" font-size="13" text-anchor="middle" fill="#1f2530">3</text><line x1="144" y1="-3.5" x2="144" y2="3.5" stroke="#1f2530" stroke-width="1.2"/><text x="144" y="17" font-size="13" text-anchor="middle" fill="#1f2530">4</text><line x1="180" y1="-3.5" x2="180" y2="3.5" stroke="#1f2530" stroke-width="1.2"/><line x1="216" y1="-3.5" x2="216" y2="3.5" stroke="#1f2530" stroke-width="1.2"/><text x="216" y="17" font-size="13" text-anchor="middle" fill="#1f2530">6</text><line x1="252" y1="-3.5" x2="252" y2="3.5" stroke="#1f2530" stroke-width="1.2"/><text x="252" y="17" font-size="13" text-anchor="middle" fill="#1f2530">7</text><line x1="-3.5" y1="-34" x2="3.5" y2="-34" stroke="#1f2530" stroke-width="1.2"/><text x="-7" y="-29.4" font-size="13" text-anchor="end" fill="#1f2530">1</text><line x1="-3.5" y1="-68" x2="3.5" y2="-68" stroke="#1f2530" stroke-width="1.2"/><text x="-7" y="-63.4" font-size="13" text-anchor="end" fill="#1f2530">2</text><line x1="-3.5" y1="-102" x2="3.5" y2="-102" stroke="#1f2530" stroke-width="1.2"/><line x1="-3.5" y1="-136" x2="3.5" y2="-136" stroke="#1f2530" stroke-width="1.2"/><text x="-7" y="-131.4" font-size="13" text-anchor="end" fill="#1f2530">4</text><line x1="-3.5" y1="-170" x2="3.5" y2="-170" stroke="#1f2530" stroke-width="1.2"/><line x1="-7" y1="-176.6" x2="194.4" y2="13.6" stroke="#2563c9" stroke-width="2"/><text x="48.6" y="-136" font-size="13" text-anchor="start" fill="#2563c9"><tspan font-style="italic">x</tspan> + <tspan font-style="italic">y</tspan> = 5</text><line x1="-7" y1="-104.1" x2="266.4" y2="-18" stroke="#4a7d3a" stroke-width="2"/><text x="180" y="-59.5" font-size="13" text-anchor="start" fill="#4a7d3a"><tspan font-style="italic">x</tspan> + 3<tspan font-style="italic">y</tspan> = 9</text><circle cx="0" cy="0" r="3.8" fill="#c8324a"/><text x="-7" y="16" font-size="13" text-anchor="end" fill="#c8324a">(0, 0)</text><circle cx="180" cy="0" r="3.8" fill="#c8324a"/><text x="187" y="-7" font-size="13" text-anchor="start" fill="#c8324a">(5, 0)</text><circle cx="108" cy="-68" r="3.8" fill="#c8324a"/><text x="115" y="-75" font-size="13" text-anchor="start" fill="#c8324a">(3, 2)</text><circle cx="0" cy="-102" r="3.8" fill="#c8324a"/><text x="-9" y="-97.4" font-size="13" text-anchor="end" fill="#c8324a">(0, 3)</text></svg>
<svg class="dia-smal" style="max-width:305px;width:100%;height:auto;display:none" viewBox="-45 -186 244 213" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="Ett skuggat område som begränsas av axlarna och linjerna x plus y lika med 5 och x plus 3y lika med 9. Hörnpunkterna är 0 komma 0, 5 komma 0, 3 komma 2 och 0 komma 3."><line x1="24" y1="12" x2="24" y2="-162" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="48" y1="12" x2="48" y2="-162" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="72" y1="12" x2="72" y2="-162" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="96" y1="12" x2="96" y2="-162" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="120" y1="12" x2="120" y2="-162" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="144" y1="12" x2="144" y2="-162" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="168" y1="12" x2="168" y2="-162" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="-9.6" y1="-30" x2="177.6" y2="-30" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="-9.6" y1="-60" x2="177.6" y2="-60" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="-9.6" y1="-90" x2="177.6" y2="-90" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="-9.6" y1="-120" x2="177.6" y2="-120" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="-9.6" y1="-150" x2="177.6" y2="-150" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><polygon points="0,0 120,0 72,-60 0,-90" fill="rgba(37,99,201,0.16)" stroke="none"/><line x1="-9.6" y1="0" x2="187.6" y2="0" stroke="#1f2530" stroke-width="1.6"/><polygon points="195.6,0 185.6,-4.5 185.6,4.5" fill="#1f2530"/><line x1="0" y1="12" x2="0" y2="-170" stroke="#1f2530" stroke-width="1.6"/><polygon points="0,-178 -4.5,-168 4.5,-168" fill="#1f2530"/><text x="193.6" y="20" font-size="16" text-anchor="end" fill="#1f2530"><tspan font-style="italic">x</tspan></text><text x="9" y="-169.7" font-size="16" text-anchor="start" fill="#1f2530"><tspan font-style="italic">y</tspan></text><line x1="24" y1="-3.5" x2="24" y2="3.5" stroke="#1f2530" stroke-width="1.2"/><text x="24" y="19" font-size="15" text-anchor="middle" fill="#1f2530">1</text><line x1="48" y1="-3.5" x2="48" y2="3.5" stroke="#1f2530" stroke-width="1.2"/><text x="48" y="19" font-size="15" text-anchor="middle" fill="#1f2530">2</text><line x1="72" y1="-3.5" x2="72" y2="3.5" stroke="#1f2530" stroke-width="1.2"/><text x="72" y="19" font-size="15" text-anchor="middle" fill="#1f2530">3</text><line x1="96" y1="-3.5" x2="96" y2="3.5" stroke="#1f2530" stroke-width="1.2"/><text x="96" y="19" font-size="15" text-anchor="middle" fill="#1f2530">4</text><line x1="120" y1="-3.5" x2="120" y2="3.5" stroke="#1f2530" stroke-width="1.2"/><line x1="144" y1="-3.5" x2="144" y2="3.5" stroke="#1f2530" stroke-width="1.2"/><text x="144" y="19" font-size="15" text-anchor="middle" fill="#1f2530">6</text><line x1="168" y1="-3.5" x2="168" y2="3.5" stroke="#1f2530" stroke-width="1.2"/><text x="168" y="19" font-size="15" text-anchor="middle" fill="#1f2530">7</text><line x1="-3.5" y1="-30" x2="3.5" y2="-30" stroke="#1f2530" stroke-width="1.2"/><text x="-7" y="-24.7" font-size="15" text-anchor="end" fill="#1f2530">1</text><line x1="-3.5" y1="-60" x2="3.5" y2="-60" stroke="#1f2530" stroke-width="1.2"/><text x="-7" y="-54.7" font-size="15" text-anchor="end" fill="#1f2530">2</text><line x1="-3.5" y1="-90" x2="3.5" y2="-90" stroke="#1f2530" stroke-width="1.2"/><line x1="-3.5" y1="-120" x2="3.5" y2="-120" stroke="#1f2530" stroke-width="1.2"/><text x="-7" y="-114.7" font-size="15" text-anchor="end" fill="#1f2530">4</text><line x1="-3.5" y1="-150" x2="3.5" y2="-150" stroke="#1f2530" stroke-width="1.2"/><line x1="-7" y1="-158.7" x2="129.6" y2="12" stroke="#2563c9" stroke-width="2"/><text x="32.4" y="-120" font-size="15" text-anchor="start" fill="#2563c9"><tspan font-style="italic">x</tspan> + <tspan font-style="italic">y</tspan> = 5</text><line x1="-7" y1="-92.8" x2="177.6" y2="-15.9" stroke="#4a7d3a" stroke-width="2"/><text x="93.6" y="-75" font-size="15" text-anchor="start" fill="#4a7d3a"><tspan font-style="italic">x</tspan> + 3<tspan font-style="italic">y</tspan> = 9</text><circle cx="0" cy="0" r="3.8" fill="#c8324a"/><text x="-7" y="18" font-size="15" text-anchor="end" fill="#c8324a">(0, 0)</text><circle cx="120" cy="0" r="3.8" fill="#c8324a"/><text x="127" y="-7" font-size="15" text-anchor="start" fill="#c8324a">(5, 0)</text><circle cx="72" cy="-60" r="3.8" fill="#c8324a"/><text x="65" y="-42" font-size="15" text-anchor="end" fill="#c8324a">(3, 2)</text><circle cx="0" cy="-90" r="3.8" fill="#c8324a"/><text x="-9" y="-84.7" font-size="15" text-anchor="end" fill="#c8324a">(0, 3)</text></svg>
:::

::: handskrift
typ: opthorn
:::

::: textlosning
Enligt hörnpunktsmetoden räcker det att beräkna $z = 2x + 3y$ i områdets
fyra hörnpunkter.

| Hörnpunkt | $z = 2x + 3y$ |
| --- | --- |
| $(0, 0)$ | $2 \cdot 0 + 3 \cdot 0 = 0$ |
| $(5, 0)$ | $2 \cdot 5 + 3 \cdot 0 = 10$ |
| $(3, 2)$ | $2 \cdot 3 + 3 \cdot 2 = 12$ |
| $(0, 3)$ | $2 \cdot 0 + 3 \cdot 3 = 9$ |

Det största värdet är 12, i punkten $(3, 2)$. Det minsta värdet är 0, i
punkten $(0, 0)$.

**Svar:** Största värdet är 12 och minsta värdet är 0.
:::
:::

## Varför ligger det bästa värdet i ett hörn?

Vi fortsätter med målfunktionen $z = 2x + 3y$ från Exempel 1. Alla punkter
där $z$ har ett bestämt värde, till exempel $z = 6$, ligger på linjen
$2x + 3y = 6$. En sådan linje kallas en **nivålinje**. Nivålinjerna för
olika värden på $z$ är parallella, och ju större $z$ är, desto längre upp åt
höger ligger linjen. Figuren
visar fyra av dem.

::: figur
<svg class="dia-bred" viewBox="-51 -218 339 243" width="460" height="330" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="Det skuggade området med hörnen 0 komma 0, 5 komma 0, 3 komma 2 och 0 komma 3, och fyra parallella nivålinjer 2x plus 3y lika med z för z lika med 3, 6, 9 och 12. Linjen z lika med 12 nuddar området bara i hörnet 3 komma 2."><line x1="36" y1="14.4" x2="36" y2="-194.4" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="72" y1="14.4" x2="72" y2="-194.4" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="108" y1="14.4" x2="108" y2="-194.4" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="144" y1="14.4" x2="144" y2="-194.4" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="180" y1="14.4" x2="180" y2="-194.4" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="216" y1="14.4" x2="216" y2="-194.4" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="252" y1="14.4" x2="252" y2="-194.4" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="-14.4" y1="-36" x2="266.4" y2="-36" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="-14.4" y1="-72" x2="266.4" y2="-72" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="-14.4" y1="-108" x2="266.4" y2="-108" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="-14.4" y1="-144" x2="266.4" y2="-144" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="-14.4" y1="-180" x2="266.4" y2="-180" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><polygon points="0,0 180,0 108,-72 0,-108" fill="rgba(37,99,201,0.16)" stroke="none"/><line x1="-14.4" y1="0" x2="276.4" y2="0" stroke="#1f2530" stroke-width="1.6"/><polygon points="284.4,0 274.4,-4.5 274.4,4.5" fill="#1f2530"/><line x1="0" y1="14.4" x2="0" y2="-202.4" stroke="#1f2530" stroke-width="1.6"/><polygon points="0,-210.4 -4.5,-200.4 4.5,-200.4" fill="#1f2530"/><text x="282.4" y="18" font-size="14" text-anchor="end" fill="#1f2530"><tspan font-style="italic">x</tspan></text><text x="9" y="-203.2" font-size="14" text-anchor="start" fill="#1f2530"><tspan font-style="italic">y</tspan></text><line x1="36" y1="-3.5" x2="36" y2="3.5" stroke="#1f2530" stroke-width="1.2"/><text x="36" y="17" font-size="13" text-anchor="middle" fill="#1f2530">1</text><line x1="72" y1="-3.5" x2="72" y2="3.5" stroke="#1f2530" stroke-width="1.2"/><text x="72" y="17" font-size="13" text-anchor="middle" fill="#1f2530">2</text><line x1="108" y1="-3.5" x2="108" y2="3.5" stroke="#1f2530" stroke-width="1.2"/><text x="108" y="17" font-size="13" text-anchor="middle" fill="#1f2530">3</text><line x1="144" y1="-3.5" x2="144" y2="3.5" stroke="#1f2530" stroke-width="1.2"/><text x="144" y="17" font-size="13" text-anchor="middle" fill="#1f2530">4</text><line x1="180" y1="-3.5" x2="180" y2="3.5" stroke="#1f2530" stroke-width="1.2"/><text x="180" y="17" font-size="13" text-anchor="middle" fill="#1f2530">5</text><line x1="216" y1="-3.5" x2="216" y2="3.5" stroke="#1f2530" stroke-width="1.2"/><text x="216" y="17" font-size="13" text-anchor="middle" fill="#1f2530">6</text><line x1="252" y1="-3.5" x2="252" y2="3.5" stroke="#1f2530" stroke-width="1.2"/><text x="252" y="17" font-size="13" text-anchor="middle" fill="#1f2530">7</text><line x1="-3.5" y1="-36" x2="3.5" y2="-36" stroke="#1f2530" stroke-width="1.2"/><line x1="-3.5" y1="-72" x2="3.5" y2="-72" stroke="#1f2530" stroke-width="1.2"/><line x1="-3.5" y1="-108" x2="3.5" y2="-108" stroke="#1f2530" stroke-width="1.2"/><line x1="-3.5" y1="-144" x2="3.5" y2="-144" stroke="#1f2530" stroke-width="1.2"/><line x1="-3.5" y1="-180" x2="3.5" y2="-180" stroke="#1f2530" stroke-width="1.2"/><text x="-7" y="-175.4" font-size="13" text-anchor="end" fill="#1f2530">5</text><line x1="-7" y1="-40.7" x2="62.1" y2="5.4" stroke="#b8641c" stroke-width="2" stroke-dasharray="6 4"/><text x="-12" y="-38" font-size="13" text-anchor="end" fill="#b8641c"><tspan font-style="italic">z</tspan> = 3</text><line x1="-7" y1="-76.7" x2="116.1" y2="5.4" stroke="#b8641c" stroke-width="2" stroke-dasharray="6 4"/><text x="-12" y="-74" font-size="13" text-anchor="end" fill="#b8641c"><tspan font-style="italic">z</tspan> = 6</text><line x1="-7" y1="-112.7" x2="170.1" y2="5.4" stroke="#b8641c" stroke-width="2" stroke-dasharray="6 4"/><text x="-12" y="-110" font-size="13" text-anchor="end" fill="#b8641c"><tspan font-style="italic">z</tspan> = 9</text><line x1="-7" y1="-148.7" x2="224.1" y2="5.4" stroke="#c8324a" stroke-width="2"/><text x="-12" y="-146" font-size="13" text-anchor="end" fill="#c8324a"><tspan font-style="italic">z</tspan> = 12</text><circle cx="108" cy="-72" r="3.8" fill="#c8324a"/><text x="115" y="-79" font-size="13" text-anchor="start" fill="#c8324a">(3, 2)</text></svg>
<svg class="dia-smal" style="max-width:293px;width:100%;height:auto;display:none" viewBox="-57 -186 234 213" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="Det skuggade området med hörnen 0 komma 0, 5 komma 0, 3 komma 2 och 0 komma 3, och fyra parallella nivålinjer 2x plus 3y lika med z för z lika med 3, 6, 9 och 12. Linjen z lika med 12 nuddar området bara i hörnet 3 komma 2."><line x1="21" y1="12" x2="21" y2="-162" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="42" y1="12" x2="42" y2="-162" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="63" y1="12" x2="63" y2="-162" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="84" y1="12" x2="84" y2="-162" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="105" y1="12" x2="105" y2="-162" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="126" y1="12" x2="126" y2="-162" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="147" y1="12" x2="147" y2="-162" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="-8.4" y1="-30" x2="155.4" y2="-30" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="-8.4" y1="-60" x2="155.4" y2="-60" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="-8.4" y1="-90" x2="155.4" y2="-90" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="-8.4" y1="-120" x2="155.4" y2="-120" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="-8.4" y1="-150" x2="155.4" y2="-150" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><polygon points="0,0 105,0 63,-60 0,-90" fill="rgba(37,99,201,0.16)" stroke="none"/><line x1="-8.4" y1="0" x2="165.4" y2="0" stroke="#1f2530" stroke-width="1.6"/><polygon points="173.4,0 163.4,-4.5 163.4,4.5" fill="#1f2530"/><line x1="0" y1="12" x2="0" y2="-170" stroke="#1f2530" stroke-width="1.6"/><polygon points="0,-178 -4.5,-168 4.5,-168" fill="#1f2530"/><text x="171.4" y="20" font-size="16" text-anchor="end" fill="#1f2530"><tspan font-style="italic">x</tspan></text><text x="9" y="-169.7" font-size="16" text-anchor="start" fill="#1f2530"><tspan font-style="italic">y</tspan></text><line x1="21" y1="-3.5" x2="21" y2="3.5" stroke="#1f2530" stroke-width="1.2"/><line x1="42" y1="-3.5" x2="42" y2="3.5" stroke="#1f2530" stroke-width="1.2"/><text x="42" y="19" font-size="15" text-anchor="middle" fill="#1f2530">2</text><line x1="63" y1="-3.5" x2="63" y2="3.5" stroke="#1f2530" stroke-width="1.2"/><line x1="84" y1="-3.5" x2="84" y2="3.5" stroke="#1f2530" stroke-width="1.2"/><text x="84" y="19" font-size="15" text-anchor="middle" fill="#1f2530">4</text><line x1="105" y1="-3.5" x2="105" y2="3.5" stroke="#1f2530" stroke-width="1.2"/><line x1="126" y1="-3.5" x2="126" y2="3.5" stroke="#1f2530" stroke-width="1.2"/><text x="126" y="19" font-size="15" text-anchor="middle" fill="#1f2530">6</text><line x1="147" y1="-3.5" x2="147" y2="3.5" stroke="#1f2530" stroke-width="1.2"/><line x1="-3.5" y1="-30" x2="3.5" y2="-30" stroke="#1f2530" stroke-width="1.2"/><line x1="-3.5" y1="-60" x2="3.5" y2="-60" stroke="#1f2530" stroke-width="1.2"/><line x1="-3.5" y1="-90" x2="3.5" y2="-90" stroke="#1f2530" stroke-width="1.2"/><line x1="-3.5" y1="-120" x2="3.5" y2="-120" stroke="#1f2530" stroke-width="1.2"/><line x1="-3.5" y1="-150" x2="3.5" y2="-150" stroke="#1f2530" stroke-width="1.2"/><text x="-7" y="-144.7" font-size="15" text-anchor="end" fill="#1f2530">5</text><line x1="-7" y1="-36.7" x2="36.2" y2="4.5" stroke="#b8641c" stroke-width="2" stroke-dasharray="6 4"/><text x="-12" y="-32" font-size="15" text-anchor="end" fill="#b8641c"><tspan font-style="italic">z</tspan> = 3</text><line x1="-7" y1="-66.7" x2="67.7" y2="4.5" stroke="#b8641c" stroke-width="2" stroke-dasharray="6 4"/><text x="-12" y="-62" font-size="15" text-anchor="end" fill="#b8641c"><tspan font-style="italic">z</tspan> = 6</text><line x1="-7" y1="-96.7" x2="99.2" y2="4.5" stroke="#b8641c" stroke-width="2" stroke-dasharray="6 4"/><text x="-12" y="-92" font-size="15" text-anchor="end" fill="#b8641c"><tspan font-style="italic">z</tspan> = 9</text><line x1="-7" y1="-126.7" x2="130.7" y2="4.5" stroke="#c8324a" stroke-width="2"/><text x="-12" y="-122" font-size="15" text-anchor="end" fill="#c8324a"><tspan font-style="italic">z</tspan> = 12</text><circle cx="63" cy="-60" r="3.8" fill="#c8324a"/><text x="70" y="-67" font-size="15" text-anchor="start" fill="#c8324a">(3, 2)</text></svg>

Nivålinjerna $2x + 3y = z$ för $z = 3$, $6$, $9$ och $12$. Den sista som
fortfarande nuddar området är $z = 12$, och den nuddar bara hörnet
$(3, 2)$.
:::

Alla punkter på en nivålinje ger samma värde på $z$. Går linjen genom det
skuggade området finns det alltså tillåtna punkter som ger just det värdet.
Går linjen helt utanför området kan $z$ inte få det värdet.

**Undersök i grafen nedan.** Glidaren ändrar värdet på $z$, och linjen är
nivålinjen $2x + 3y = z$, omskriven till $y = \dfrac{z - 2x}{3}$.

1. Dra glidaren till $z = 0$. Vilken punkt i området nuddar linjen?
2. Öka $z$ lite i taget. Se hur linjen flyttas parallellt uppåt åt höger,
   och att den hela tiden går genom området.
3. Leta upp det **största** värdet på $z$ där linjen fortfarande nuddar
   området. Vilken punkt nuddar den då?

::: graf
titel: 2x + 3y = z
uttryck: (z - 2*x)/3
ekvation: 2x + 3y = {z}
z: 6, 0, 16, 0.5
område: 0 0; 5 0; 3 2; 0 3
hörn: ja
skärning: nej
x: -0.8, 9
y: -0.8, 6
:::

Vid $z = 0$ nuddar linjen bara hörnet $(0, 0)$, så det minsta värdet är 0.
Vid $z = 12$ nuddar linjen bara hörnet $(3, 2)$, och ökar du $z$ ännu mer
hamnar linjen helt utanför området. Det största värdet är alltså 12. Både
det största och det minsta värdet finns i ett hörn, precis som
hörnpunktsmetoden säger.

::: tips "Arbetsgång vid linjär optimering"
1. Inför variabler och skriv vad de står för.
2. Ställ upp bivillkoren som olikheter. Glöm inte $x \geq 0$ och
   $y \geq 0$.
3. Ställ upp målfunktionen.
4. Rita det tillåtna området.
5. Bestäm hörnpunkterna. Beräkna skärningspunkter med ekvationssystem om de
   inte går att läsa av exakt.
6. Beräkna målfunktionens värde i varje hörnpunkt.
7. Svara på frågan i dess sammanhang.
:::

::: exempel "Exempel 2 — Störst vinst (Mellan)"
hjälpmedel: utan
**En möbelsnickare tillverkar stolar och bord. En stol kräver 2 timmars snickeriarbete och 1 timmes målning. Ett bord kräver 3 timmars snickeriarbete och 1 timmes målning. Varje vecka finns högst 24 timmar för snickeri och högst 10 timmar för målning. Vinsten är 400 kr per stol och 500 kr per bord.<br>a) Ställ upp bivillkoren och målfunktionen.<br>b) Hur många stolar och bord ska snickaren tillverka varje vecka för att vinsten ska bli så stor som möjligt, och hur stor blir vinsten då?**

::: handskrift
typ: optmobler
:::

::: textlosning
**a)** Vi låter $x$ vara antalet stolar och $y$ antalet bord per vecka.

Snickeriet tar $2x$ timmar för stolarna och $3y$ timmar för borden, och
tillsammans får det vara högst 24 timmar. Målningen tar $x + y$ timmar och
får vara högst 10 timmar.

$$
\begin{cases}
x \geq 0 \\
y \geq 0 \\
2x + 3y \leq 24 \\
x + y \leq 10
\end{cases}
$$

Vinsten är 400 kr för varje stol och 500 kr för varje bord.
Målfunktionen är vinsten i kronor:

$$
V = 400x + 500y
$$

**Svar:** Bivillkoren är $x \geq 0$, $y \geq 0$, $2x + 3y \leq 24$ och
$x + y \leq 10$. Målfunktionen är $V = 400x + 500y$.

**b)** Linjen $2x + 3y = 24$ går genom $(0, 8)$ och $(12, 0)$. Linjen
$x + y = 10$ går genom $(0, 10)$ och $(10, 0)$. Testpunkten $(0, 0)$
uppfyller båda olikheterna, så det tillåtna området ligger under båda
linjerna, i första kvadranten.

::: figur
<svg class="dia-bred" viewBox="-41 -263 372 289" width="505" height="392" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="Det tillåtna området för möbelsnickaren: under linjerna 2x plus 3y lika med 24 och x plus y lika med 10 i första kvadranten, med hörnen 0 komma 0, 10 komma 0, 6 komma 4 och 0 komma 8."><line x1="25" y1="9.2" x2="25" y2="-239.2" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="50" y1="9.2" x2="50" y2="-239.2" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="75" y1="9.2" x2="75" y2="-239.2" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="100" y1="9.2" x2="100" y2="-239.2" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="125" y1="9.2" x2="125" y2="-239.2" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="150" y1="9.2" x2="150" y2="-239.2" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="175" y1="9.2" x2="175" y2="-239.2" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="200" y1="9.2" x2="200" y2="-239.2" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="225" y1="9.2" x2="225" y2="-239.2" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="250" y1="9.2" x2="250" y2="-239.2" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="275" y1="9.2" x2="275" y2="-239.2" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="300" y1="9.2" x2="300" y2="-239.2" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="-10" y1="-23" x2="310" y2="-23" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="-10" y1="-46" x2="310" y2="-46" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="-10" y1="-69" x2="310" y2="-69" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="-10" y1="-92" x2="310" y2="-92" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="-10" y1="-115" x2="310" y2="-115" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="-10" y1="-138" x2="310" y2="-138" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="-10" y1="-161" x2="310" y2="-161" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="-10" y1="-184" x2="310" y2="-184" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="-10" y1="-207" x2="310" y2="-207" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="-10" y1="-230" x2="310" y2="-230" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><polygon points="0,0 250,0 150,-92 0,-184" fill="rgba(37,99,201,0.16)" stroke="none"/><line x1="-10" y1="0" x2="320" y2="0" stroke="#1f2530" stroke-width="1.6"/><polygon points="328,0 318,-4.5 318,4.5" fill="#1f2530"/><line x1="0" y1="9.2" x2="0" y2="-247.2" stroke="#1f2530" stroke-width="1.6"/><polygon points="0,-255.2 -4.5,-245.2 4.5,-245.2" fill="#1f2530"/><text x="326" y="18" font-size="14" text-anchor="end" fill="#1f2530"><tspan font-style="italic">x</tspan></text><text x="9" y="-248" font-size="14" text-anchor="start" fill="#1f2530"><tspan font-style="italic">y</tspan></text><line x1="50" y1="-3.5" x2="50" y2="3.5" stroke="#1f2530" stroke-width="1.2"/><text x="50" y="17" font-size="13" text-anchor="middle" fill="#1f2530">2</text><line x1="100" y1="-3.5" x2="100" y2="3.5" stroke="#1f2530" stroke-width="1.2"/><text x="100" y="17" font-size="13" text-anchor="middle" fill="#1f2530">4</text><line x1="150" y1="-3.5" x2="150" y2="3.5" stroke="#1f2530" stroke-width="1.2"/><text x="150" y="17" font-size="13" text-anchor="middle" fill="#1f2530">6</text><line x1="200" y1="-3.5" x2="200" y2="3.5" stroke="#1f2530" stroke-width="1.2"/><text x="200" y="17" font-size="13" text-anchor="middle" fill="#1f2530">8</text><line x1="250" y1="-3.5" x2="250" y2="3.5" stroke="#1f2530" stroke-width="1.2"/><line x1="300" y1="-3.5" x2="300" y2="3.5" stroke="#1f2530" stroke-width="1.2"/><text x="300" y="17" font-size="13" text-anchor="middle" fill="#1f2530">12</text><line x1="-3.5" y1="-46" x2="3.5" y2="-46" stroke="#1f2530" stroke-width="1.2"/><text x="-7" y="-41.4" font-size="13" text-anchor="end" fill="#1f2530">2</text><line x1="-3.5" y1="-92" x2="3.5" y2="-92" stroke="#1f2530" stroke-width="1.2"/><text x="-7" y="-87.4" font-size="13" text-anchor="end" fill="#1f2530">4</text><line x1="-3.5" y1="-138" x2="3.5" y2="-138" stroke="#1f2530" stroke-width="1.2"/><text x="-7" y="-133.4" font-size="13" text-anchor="end" fill="#1f2530">6</text><line x1="-3.5" y1="-184" x2="3.5" y2="-184" stroke="#1f2530" stroke-width="1.2"/><line x1="-3.5" y1="-230" x2="3.5" y2="-230" stroke="#1f2530" stroke-width="1.2"/><text x="-7" y="-225.4" font-size="13" text-anchor="end" fill="#1f2530">10</text><line x1="-7" y1="-188.4" x2="310" y2="6.2" stroke="#2563c9" stroke-width="2"/><text x="203" y="-63.2" font-size="13" text-anchor="start" fill="#2563c9">2<tspan font-style="italic">x</tspan> + 3<tspan font-style="italic">y</tspan> = 24</text><line x1="-7" y1="-236.4" x2="260" y2="9.2" stroke="#4a7d3a" stroke-width="2"/><text x="60" y="-184" font-size="13" text-anchor="start" fill="#4a7d3a"><tspan font-style="italic">x</tspan> + <tspan font-style="italic">y</tspan> = 10</text><circle cx="0" cy="0" r="3.8" fill="#c8324a"/><text x="-7" y="16" font-size="13" text-anchor="end" fill="#c8324a">(0, 0)</text><circle cx="250" cy="0" r="3.8" fill="#c8324a"/><text x="250" y="19" font-size="13" text-anchor="middle" fill="#c8324a">(10, 0)</text><circle cx="150" cy="-92" r="3.8" fill="#c8324a"/><text x="143" y="-76" font-size="13" text-anchor="end" fill="#c8324a">(6, 4)</text><circle cx="0" cy="-184" r="3.8" fill="#c8324a"/><text x="-9" y="-179.4" font-size="13" text-anchor="end" fill="#c8324a">(0, 8)</text></svg>
<svg class="dia-smal" style="max-width:300px;width:100%;height:auto;display:none" viewBox="-45 -222 240 250" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="Det tillåtna området för möbelsnickaren: under linjerna 2x plus 3y lika med 24 och x plus y lika med 10 i första kvadranten, med hörnen 0 komma 0, 10 komma 0, 6 komma 4 och 0 komma 8."><line x1="14" y1="11.4" x2="14" y2="-197.6" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="28" y1="11.4" x2="28" y2="-197.6" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="42" y1="11.4" x2="42" y2="-197.6" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="56" y1="11.4" x2="56" y2="-197.6" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="70" y1="11.4" x2="70" y2="-197.6" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="84" y1="11.4" x2="84" y2="-197.6" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="98" y1="11.4" x2="98" y2="-197.6" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="112" y1="11.4" x2="112" y2="-197.6" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="126" y1="11.4" x2="126" y2="-197.6" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="140" y1="11.4" x2="140" y2="-197.6" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="154" y1="11.4" x2="154" y2="-197.6" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="168" y1="11.4" x2="168" y2="-197.6" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="-8.4" y1="-19" x2="173.6" y2="-19" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="-8.4" y1="-38" x2="173.6" y2="-38" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="-8.4" y1="-57" x2="173.6" y2="-57" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="-8.4" y1="-76" x2="173.6" y2="-76" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="-8.4" y1="-95" x2="173.6" y2="-95" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="-8.4" y1="-114" x2="173.6" y2="-114" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="-8.4" y1="-133" x2="173.6" y2="-133" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="-8.4" y1="-152" x2="173.6" y2="-152" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="-8.4" y1="-171" x2="173.6" y2="-171" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="-8.4" y1="-190" x2="173.6" y2="-190" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><polygon points="0,0 140,0 84,-76 0,-152" fill="rgba(37,99,201,0.16)" stroke="none"/><line x1="-8.4" y1="0" x2="183.6" y2="0" stroke="#1f2530" stroke-width="1.6"/><polygon points="191.6,0 181.6,-4.5 181.6,4.5" fill="#1f2530"/><line x1="0" y1="11.4" x2="0" y2="-205.6" stroke="#1f2530" stroke-width="1.6"/><polygon points="0,-213.6 -4.5,-203.6 4.5,-203.6" fill="#1f2530"/><text x="189.6" y="20" font-size="16" text-anchor="end" fill="#1f2530"><tspan font-style="italic">x</tspan></text><text x="9" y="-205.3" font-size="16" text-anchor="start" fill="#1f2530"><tspan font-style="italic">y</tspan></text><line x1="28" y1="-3.5" x2="28" y2="3.5" stroke="#1f2530" stroke-width="1.2"/><text x="28" y="19" font-size="15" text-anchor="middle" fill="#1f2530">2</text><line x1="56" y1="-3.5" x2="56" y2="3.5" stroke="#1f2530" stroke-width="1.2"/><text x="56" y="19" font-size="15" text-anchor="middle" fill="#1f2530">4</text><line x1="84" y1="-3.5" x2="84" y2="3.5" stroke="#1f2530" stroke-width="1.2"/><text x="84" y="19" font-size="15" text-anchor="middle" fill="#1f2530">6</text><line x1="112" y1="-3.5" x2="112" y2="3.5" stroke="#1f2530" stroke-width="1.2"/><line x1="140" y1="-3.5" x2="140" y2="3.5" stroke="#1f2530" stroke-width="1.2"/><line x1="168" y1="-3.5" x2="168" y2="3.5" stroke="#1f2530" stroke-width="1.2"/><line x1="-3.5" y1="-38" x2="3.5" y2="-38" stroke="#1f2530" stroke-width="1.2"/><text x="-7" y="-32.7" font-size="15" text-anchor="end" fill="#1f2530">2</text><line x1="-3.5" y1="-76" x2="3.5" y2="-76" stroke="#1f2530" stroke-width="1.2"/><text x="-7" y="-70.7" font-size="15" text-anchor="end" fill="#1f2530">4</text><line x1="-3.5" y1="-114" x2="3.5" y2="-114" stroke="#1f2530" stroke-width="1.2"/><text x="-7" y="-108.7" font-size="15" text-anchor="end" fill="#1f2530">6</text><line x1="-3.5" y1="-152" x2="3.5" y2="-152" stroke="#1f2530" stroke-width="1.2"/><line x1="-3.5" y1="-190" x2="3.5" y2="-190" stroke="#1f2530" stroke-width="1.2"/><text x="-7" y="-184.7" font-size="15" text-anchor="end" fill="#1f2530">10</text><line x1="-7" y1="-158.4" x2="173.6" y2="5.1" stroke="#2563c9" stroke-width="2"/><text x="88.2" y="-100.7" font-size="15" text-anchor="start" fill="#2563c9">2<tspan font-style="italic">x</tspan> + 3<tspan font-style="italic">y</tspan> = 24</text><line x1="-7" y1="-199.5" x2="145.6" y2="7.6" stroke="#4a7d3a" stroke-width="2"/><text x="33.6" y="-152" font-size="15" text-anchor="start" fill="#4a7d3a"><tspan font-style="italic">x</tspan> + <tspan font-style="italic">y</tspan> = 10</text><circle cx="0" cy="0" r="3.8" fill="#c8324a"/><text x="-7" y="18" font-size="15" text-anchor="end" fill="#c8324a">(0, 0)</text><circle cx="140" cy="0" r="3.8" fill="#c8324a"/><text x="140" y="21" font-size="15" text-anchor="middle" fill="#c8324a">(10, 0)</text><circle cx="84" cy="-76" r="3.8" fill="#c8324a"/><text x="77" y="-58" font-size="15" text-anchor="end" fill="#c8324a">(6, 4)</text><circle cx="0" cy="-152" r="3.8" fill="#c8324a"/><text x="-9" y="-146.7" font-size="15" text-anchor="end" fill="#c8324a">(0, 8)</text></svg>

Det tillåtna området för snickaren, med hörnpunkterna markerade.
:::

Hörnen $(0, 0)$, $(10, 0)$ och $(0, 8)$ ligger på axlarna. Det fjärde
hörnet är skärningspunkten mellan de sneda linjerna.

$$
\begin{cases}
2x + 3y = 24 \\
x + y = 10
\end{cases}
$$

Vi multiplicerar den andra ekvationen med $-2$, så att den får termen
$-2x$, och skriver upp systemet igen.

$$
\begin{cases}
2x + 3y = 24 \\
-2x - 2y = -20
\end{cases}
$$

Nu adderar vi ekvationerna ledvis, så att $x$-termerna tar ut varandra. Kvar
blir $y = 4$.

Insättning i den andra ekvationen, $x + y = 10$, ger $x + 4 = 10$, alltså
$x = 6$. Det fjärde hörnet är $(6, 4)$.

Vi beräknar vinsten $V = 400x + 500y$ i varje hörn.

| Hörnpunkt | $V = 400x + 500y$ |
| --- | --- |
| $(0, 0)$ | $400 \cdot 0 + 500 \cdot 0 = 0$ |
| $(10, 0)$ | $400 \cdot 10 + 500 \cdot 0 = 4\,000$ |
| $(6, 4)$ | $400 \cdot 6 + 500 \cdot 4 = 4\,400$ |
| $(0, 8)$ | $400 \cdot 0 + 500 \cdot 8 = 4\,000$ |

Störst vinst ger hörnet $(6, 4)$.

**Svar:** 6 stolar och 4 bord ger störst vinst, 4 400 kr per vecka.
:::
:::

## Minsta värde och obegränsade områden

Ibland ska målfunktionen bli så **liten** som möjligt, till exempel en
kostnad. Då står bivillkoren ofta med $\geq$, eftersom något måste
uppnås: minst så många platser, minst så mycket näring. Hörnpunktsmetoden
fungerar på samma sätt. Vi väljer det hörn som ger det minsta värdet.

Ett område som beskrivs av $\geq$-villkor kan fortsätta obegränsat uppåt
och åt höger. Figuren visar området där $x \geq 0$, $y \geq 0$,
$2x + y \geq 8$ och $x + 3y \geq 9$. Det har hörnen $(0, 8)$, $(3, 2)$ och
$(9, 0)$.

::: figur
<svg class="dia-bred" viewBox="-60 -249 362 275" width="491" height="373" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="Ett skuggat område som ligger ovanför linjerna 2x plus y lika med 8 och x plus 3y lika med 9 och fortsätter obegränsat uppåt och åt höger. Hörnen är 0 komma 8, 3 komma 2 och 9 komma 0. En streckad nivålinje går genom hörnet 3 komma 2."><line x1="27" y1="9.6" x2="27" y2="-225.6" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="54" y1="9.6" x2="54" y2="-225.6" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="81" y1="9.6" x2="81" y2="-225.6" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="108" y1="9.6" x2="108" y2="-225.6" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="135" y1="9.6" x2="135" y2="-225.6" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="162" y1="9.6" x2="162" y2="-225.6" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="189" y1="9.6" x2="189" y2="-225.6" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="216" y1="9.6" x2="216" y2="-225.6" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="243" y1="9.6" x2="243" y2="-225.6" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="270" y1="9.6" x2="270" y2="-225.6" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="-10.8" y1="-24" x2="280.8" y2="-24" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="-10.8" y1="-48" x2="280.8" y2="-48" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="-10.8" y1="-72" x2="280.8" y2="-72" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="-10.8" y1="-96" x2="280.8" y2="-96" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="-10.8" y1="-120" x2="280.8" y2="-120" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="-10.8" y1="-144" x2="280.8" y2="-144" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="-10.8" y1="-168" x2="280.8" y2="-168" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="-10.8" y1="-192" x2="280.8" y2="-192" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="-10.8" y1="-216" x2="280.8" y2="-216" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><polygon points="0,-192 81,-48 243,0 280.8,0 280.8,-225.6 0,-225.6" fill="rgba(37,99,201,0.16)" stroke="none"/><line x1="-10.8" y1="0" x2="290.8" y2="0" stroke="#1f2530" stroke-width="1.6"/><polygon points="298.8,0 288.8,-4.5 288.8,4.5" fill="#1f2530"/><line x1="0" y1="9.6" x2="0" y2="-233.6" stroke="#1f2530" stroke-width="1.6"/><polygon points="0,-241.6 -4.5,-231.6 4.5,-231.6" fill="#1f2530"/><text x="296.8" y="18" font-size="14" text-anchor="end" fill="#1f2530"><tspan font-style="italic">x</tspan></text><text x="9" y="-234.4" font-size="14" text-anchor="start" fill="#1f2530"><tspan font-style="italic">y</tspan></text><line x1="54" y1="-3.5" x2="54" y2="3.5" stroke="#1f2530" stroke-width="1.2"/><text x="54" y="17" font-size="13" text-anchor="middle" fill="#1f2530">2</text><line x1="108" y1="-3.5" x2="108" y2="3.5" stroke="#1f2530" stroke-width="1.2"/><text x="108" y="17" font-size="13" text-anchor="middle" fill="#1f2530">4</text><line x1="162" y1="-3.5" x2="162" y2="3.5" stroke="#1f2530" stroke-width="1.2"/><text x="162" y="17" font-size="13" text-anchor="middle" fill="#1f2530">6</text><line x1="216" y1="-3.5" x2="216" y2="3.5" stroke="#1f2530" stroke-width="1.2"/><line x1="270" y1="-3.5" x2="270" y2="3.5" stroke="#1f2530" stroke-width="1.2"/><line x1="-3.5" y1="-48" x2="3.5" y2="-48" stroke="#1f2530" stroke-width="1.2"/><text x="-7" y="-43.4" font-size="13" text-anchor="end" fill="#1f2530">2</text><line x1="-3.5" y1="-96" x2="3.5" y2="-96" stroke="#1f2530" stroke-width="1.2"/><line x1="-3.5" y1="-144" x2="3.5" y2="-144" stroke="#1f2530" stroke-width="1.2"/><text x="-7" y="-139.4" font-size="13" text-anchor="end" fill="#1f2530">6</text><line x1="-3.5" y1="-192" x2="3.5" y2="-192" stroke="#1f2530" stroke-width="1.2"/><line x1="-7" y1="-204.4" x2="113.4" y2="9.6" stroke="#2563c9" stroke-width="2"/><text x="32.4" y="-148.8" font-size="13" text-anchor="start" fill="#2563c9">2<tspan font-style="italic">x</tspan> + <tspan font-style="italic">y</tspan> = 8</text><line x1="-7" y1="-74" x2="270" y2="7.9" stroke="#4a7d3a" stroke-width="2"/><text x="159.3" y="-36" font-size="13" text-anchor="start" fill="#4a7d3a"><tspan font-style="italic">x</tspan> + 3<tspan font-style="italic">y</tspan> = 9</text><line x1="-7" y1="-100.2" x2="172.8" y2="6.5" stroke="#c8324a" stroke-width="2" stroke-dasharray="6 4"/><text x="-12" y="-98" font-size="13" text-anchor="end" fill="#c8324a"><tspan font-style="italic">K</tspan> = 120</text><circle cx="0" cy="-192" r="3.8" fill="#c8324a"/><text x="-9" y="-187.4" font-size="13" text-anchor="end" fill="#c8324a">(0, 8)</text><circle cx="81" cy="-48" r="3.8" fill="#c8324a"/><text x="88" y="-57" font-size="13" text-anchor="start" fill="#c8324a">(3, 2)</text><circle cx="243" cy="0" r="3.8" fill="#c8324a"/><text x="243" y="19" font-size="13" text-anchor="middle" fill="#c8324a">(9, 0)</text></svg>
<svg class="dia-smal" style="max-width:325px;width:100%;height:auto;display:none" viewBox="-67 -212 260 240" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="Ett skuggat område som ligger ovanför linjerna 2x plus y lika med 8 och x plus 3y lika med 9 och fortsätter obegränsat uppåt och åt höger. Hörnen är 0 komma 8, 3 komma 2 och 9 komma 0. En streckad nivålinje går genom hörnet 3 komma 2."><line x1="16.5" y1="10" x2="16.5" y2="-188" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="33" y1="10" x2="33" y2="-188" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="49.5" y1="10" x2="49.5" y2="-188" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="66" y1="10" x2="66" y2="-188" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="82.5" y1="10" x2="82.5" y2="-188" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="99" y1="10" x2="99" y2="-188" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="115.5" y1="10" x2="115.5" y2="-188" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="132" y1="10" x2="132" y2="-188" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="148.5" y1="10" x2="148.5" y2="-188" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="165" y1="10" x2="165" y2="-188" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="-8.2" y1="-20" x2="171.6" y2="-20" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="-8.2" y1="-40" x2="171.6" y2="-40" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="-8.2" y1="-60" x2="171.6" y2="-60" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="-8.2" y1="-80" x2="171.6" y2="-80" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="-8.2" y1="-100" x2="171.6" y2="-100" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="-8.2" y1="-120" x2="171.6" y2="-120" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="-8.2" y1="-140" x2="171.6" y2="-140" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="-8.2" y1="-160" x2="171.6" y2="-160" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="-8.2" y1="-180" x2="171.6" y2="-180" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><polygon points="0,-160 49.5,-40 148.5,0 171.6,0 171.6,-188 0,-188" fill="rgba(37,99,201,0.16)" stroke="none"/><line x1="-8.2" y1="0" x2="181.6" y2="0" stroke="#1f2530" stroke-width="1.6"/><polygon points="189.6,0 179.6,-4.5 179.6,4.5" fill="#1f2530"/><line x1="0" y1="10" x2="0" y2="-196" stroke="#1f2530" stroke-width="1.6"/><polygon points="0,-204 -4.5,-194 4.5,-194" fill="#1f2530"/><text x="187.6" y="20" font-size="16" text-anchor="end" fill="#1f2530"><tspan font-style="italic">x</tspan></text><text x="9" y="-195.7" font-size="16" text-anchor="start" fill="#1f2530"><tspan font-style="italic">y</tspan></text><line x1="33" y1="-3.5" x2="33" y2="3.5" stroke="#1f2530" stroke-width="1.2"/><text x="33" y="19" font-size="15" text-anchor="middle" fill="#1f2530">2</text><line x1="66" y1="-3.5" x2="66" y2="3.5" stroke="#1f2530" stroke-width="1.2"/><text x="66" y="19" font-size="15" text-anchor="middle" fill="#1f2530">4</text><line x1="99" y1="-3.5" x2="99" y2="3.5" stroke="#1f2530" stroke-width="1.2"/><line x1="132" y1="-3.5" x2="132" y2="3.5" stroke="#1f2530" stroke-width="1.2"/><line x1="165" y1="-3.5" x2="165" y2="3.5" stroke="#1f2530" stroke-width="1.2"/><line x1="-3.5" y1="-40" x2="3.5" y2="-40" stroke="#1f2530" stroke-width="1.2"/><text x="-7" y="-34.7" font-size="15" text-anchor="end" fill="#1f2530">2</text><line x1="-3.5" y1="-80" x2="3.5" y2="-80" stroke="#1f2530" stroke-width="1.2"/><line x1="-3.5" y1="-120" x2="3.5" y2="-120" stroke="#1f2530" stroke-width="1.2"/><text x="-7" y="-114.7" font-size="15" text-anchor="end" fill="#1f2530">6</text><line x1="-3.5" y1="-160" x2="3.5" y2="-160" stroke="#1f2530" stroke-width="1.2"/><line x1="-7" y1="-177" x2="69.3" y2="8" stroke="#2563c9" stroke-width="2"/><text x="19.8" y="-124" font-size="15" text-anchor="start" fill="#2563c9">2<tspan font-style="italic">x</tspan> + <tspan font-style="italic">y</tspan> = 8</text><line x1="-7" y1="-62.8" x2="165" y2="6.6" stroke="#4a7d3a" stroke-width="2"/><text x="97.4" y="-30" font-size="15" text-anchor="start" fill="#4a7d3a"><tspan font-style="italic">x</tspan> + 3<tspan font-style="italic">y</tspan> = 9</text><line x1="-7" y1="-85.7" x2="105.6" y2="5.4" stroke="#c8324a" stroke-width="2" stroke-dasharray="6 4"/><text x="-12" y="-82" font-size="15" text-anchor="end" fill="#c8324a"><tspan font-style="italic">K</tspan> = 120</text><circle cx="0" cy="-160" r="3.8" fill="#c8324a"/><text x="-9" y="-154.7" font-size="15" text-anchor="end" fill="#c8324a">(0, 8)</text><circle cx="49.5" cy="-40" r="3.8" fill="#c8324a"/><text x="56.5" y="-49" font-size="15" text-anchor="start" fill="#c8324a">(3, 2)</text><circle cx="148.5" cy="0" r="3.8" fill="#c8324a"/><text x="148.5" y="21" font-size="15" text-anchor="middle" fill="#c8324a">(9, 0)</text></svg>

Området är obegränsat. Den streckade nivålinjen $20x + 30y = 120$ nuddar det
bara i hörnet $(3, 2)$.
:::

Är kostnaden $K = 20x + 30y$ finns inget största värde, för $K$ växer hela
tiden när vi går uppåt eller åt höger i området. Det minsta värdet finns
fortfarande i ett hörn:

| Hörnpunkt | $K = 20x + 30y$ |
| --- | --- |
| $(0, 8)$ | $20 \cdot 0 + 30 \cdot 8 = 240$ |
| $(3, 2)$ | $20 \cdot 3 + 30 \cdot 2 = 120$ |
| $(9, 0)$ | $20 \cdot 9 + 30 \cdot 0 = 180$ |

Det minsta värdet är 120, i hörnet $(3, 2)$.

::: exempel "Exempel 3 — Lägsta kostnad (Mellan)"
hjälpmedel: utan
**En skola ska hyra bussar till en utflykt för 300 personer. En liten buss har 30 platser och kostar 2 000 kr. En stor buss har 50 platser och kostar 4 000 kr. Bussbolaget har bara 8 förare lediga, så skolan kan hyra högst 8 bussar. Hur många bussar av varje sort ska skolan hyra för att kostnaden ska bli så låg som möjligt?**

::: handskrift
typ: optbussar
:::

::: textlosning
Vi låter $x$ vara antalet små bussar och $y$ antalet stora bussar.

Bussarna ska rymma minst 300 personer, och högst 8 bussar kan hyras.

$$
\begin{cases}
x \geq 0 \\
y \geq 0 \\
30x + 50y \geq 300 \\
x + y \leq 8
\end{cases}
$$

Kostnaden ska minimeras, och målfunktionen är $K = 2\,000x + 4\,000y$.

Linjen $30x + 50y = 300$ går genom $(0, 6)$ och $(10, 0)$. Testpunkten
$(0, 0)$ ger $0 \geq 300$, som inte stämmer, så området ligger på den
andra sidan, ovanför linjen. Linjen $x + y = 8$ går genom $(0, 8)$ och
$(8, 0)$, och där ligger området under linjen.

::: figur
<svg class="dia-bred" viewBox="-41 -242 354 267" width="480" height="362" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="Det tillåtna området för bussarna är en triangel ovanför linjen 30x plus 50y lika med 300 och under linjen x plus y lika med 8, med hörnen 0 komma 6, 0 komma 8 och 5 komma 3."><line x1="28" y1="10.4" x2="28" y2="-218.4" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="56" y1="10.4" x2="56" y2="-218.4" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="84" y1="10.4" x2="84" y2="-218.4" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="112" y1="10.4" x2="112" y2="-218.4" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="140" y1="10.4" x2="140" y2="-218.4" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="168" y1="10.4" x2="168" y2="-218.4" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="196" y1="10.4" x2="196" y2="-218.4" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="224" y1="10.4" x2="224" y2="-218.4" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="252" y1="10.4" x2="252" y2="-218.4" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="280" y1="10.4" x2="280" y2="-218.4" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="-11.2" y1="-26" x2="291.2" y2="-26" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="-11.2" y1="-52" x2="291.2" y2="-52" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="-11.2" y1="-78" x2="291.2" y2="-78" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="-11.2" y1="-104" x2="291.2" y2="-104" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="-11.2" y1="-130" x2="291.2" y2="-130" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="-11.2" y1="-156" x2="291.2" y2="-156" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="-11.2" y1="-182" x2="291.2" y2="-182" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="-11.2" y1="-208" x2="291.2" y2="-208" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><polygon points="0,-156 140,-78 0,-208" fill="rgba(37,99,201,0.16)" stroke="none"/><line x1="-11.2" y1="0" x2="301.2" y2="0" stroke="#1f2530" stroke-width="1.6"/><polygon points="309.2,0 299.2,-4.5 299.2,4.5" fill="#1f2530"/><line x1="0" y1="10.4" x2="0" y2="-226.4" stroke="#1f2530" stroke-width="1.6"/><polygon points="0,-234.4 -4.5,-224.4 4.5,-224.4" fill="#1f2530"/><text x="307.2" y="18" font-size="14" text-anchor="end" fill="#1f2530"><tspan font-style="italic">x</tspan></text><text x="9" y="-227.2" font-size="14" text-anchor="start" fill="#1f2530"><tspan font-style="italic">y</tspan></text><line x1="56" y1="-3.5" x2="56" y2="3.5" stroke="#1f2530" stroke-width="1.2"/><text x="56" y="17" font-size="13" text-anchor="middle" fill="#1f2530">2</text><line x1="112" y1="-3.5" x2="112" y2="3.5" stroke="#1f2530" stroke-width="1.2"/><text x="112" y="17" font-size="13" text-anchor="middle" fill="#1f2530">4</text><line x1="168" y1="-3.5" x2="168" y2="3.5" stroke="#1f2530" stroke-width="1.2"/><text x="168" y="17" font-size="13" text-anchor="middle" fill="#1f2530">6</text><line x1="224" y1="-3.5" x2="224" y2="3.5" stroke="#1f2530" stroke-width="1.2"/><text x="224" y="17" font-size="13" text-anchor="middle" fill="#1f2530">8</text><line x1="280" y1="-3.5" x2="280" y2="3.5" stroke="#1f2530" stroke-width="1.2"/><text x="280" y="17" font-size="13" text-anchor="middle" fill="#1f2530">10</text><line x1="-3.5" y1="-52" x2="3.5" y2="-52" stroke="#1f2530" stroke-width="1.2"/><text x="-7" y="-47.4" font-size="13" text-anchor="end" fill="#1f2530">2</text><line x1="-3.5" y1="-104" x2="3.5" y2="-104" stroke="#1f2530" stroke-width="1.2"/><text x="-7" y="-99.4" font-size="13" text-anchor="end" fill="#1f2530">4</text><line x1="-3.5" y1="-156" x2="3.5" y2="-156" stroke="#1f2530" stroke-width="1.2"/><line x1="-3.5" y1="-208" x2="3.5" y2="-208" stroke="#1f2530" stroke-width="1.2"/><line x1="-7" y1="-159.9" x2="291.2" y2="6.2" stroke="#2563c9" stroke-width="2"/><text x="179.2" y="-67.6" font-size="13" text-anchor="start" fill="#2563c9">30<tspan font-style="italic">x</tspan> + 50<tspan font-style="italic">y</tspan> = 300</text><line x1="-7" y1="-214.5" x2="235.2" y2="10.4" stroke="#4a7d3a" stroke-width="2"/><text x="67.2" y="-156" font-size="13" text-anchor="start" fill="#4a7d3a"><tspan font-style="italic">x</tspan> + <tspan font-style="italic">y</tspan> = 8</text><circle cx="0" cy="-156" r="3.8" fill="#c8324a"/><text x="-9" y="-151.4" font-size="13" text-anchor="end" fill="#c8324a">(0, 6)</text><circle cx="0" cy="-208" r="3.8" fill="#c8324a"/><text x="-9" y="-203.4" font-size="13" text-anchor="end" fill="#c8324a">(0, 8)</text><circle cx="140" cy="-78" r="3.8" fill="#c8324a"/><text x="133" y="-62" font-size="13" text-anchor="end" fill="#c8324a">(5, 3)</text></svg>
<svg class="dia-smal" style="max-width:298px;width:100%;height:auto;display:none" viewBox="-45 -209 238 236" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="Det tillåtna området för bussarna är en triangel ovanför linjen 30x plus 50y lika med 300 och under linjen x plus y lika med 8, med hörnen 0 komma 6, 0 komma 8 och 5 komma 3."><line x1="16.5" y1="11" x2="16.5" y2="-184.8" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="33" y1="11" x2="33" y2="-184.8" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="49.5" y1="11" x2="49.5" y2="-184.8" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="66" y1="11" x2="66" y2="-184.8" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="82.5" y1="11" x2="82.5" y2="-184.8" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="99" y1="11" x2="99" y2="-184.8" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="115.5" y1="11" x2="115.5" y2="-184.8" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="132" y1="11" x2="132" y2="-184.8" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="148.5" y1="11" x2="148.5" y2="-184.8" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="165" y1="11" x2="165" y2="-184.8" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="-8.2" y1="-22" x2="171.6" y2="-22" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="-8.2" y1="-44" x2="171.6" y2="-44" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="-8.2" y1="-66" x2="171.6" y2="-66" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="-8.2" y1="-88" x2="171.6" y2="-88" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="-8.2" y1="-110" x2="171.6" y2="-110" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="-8.2" y1="-132" x2="171.6" y2="-132" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="-8.2" y1="-154" x2="171.6" y2="-154" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="-8.2" y1="-176" x2="171.6" y2="-176" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><polygon points="0,-132 82.5,-66 0,-176" fill="rgba(37,99,201,0.16)" stroke="none"/><line x1="-8.2" y1="0" x2="181.6" y2="0" stroke="#1f2530" stroke-width="1.6"/><polygon points="189.6,0 179.6,-4.5 179.6,4.5" fill="#1f2530"/><line x1="0" y1="11" x2="0" y2="-192.8" stroke="#1f2530" stroke-width="1.6"/><polygon points="0,-200.8 -4.5,-190.8 4.5,-190.8" fill="#1f2530"/><text x="187.6" y="20" font-size="16" text-anchor="end" fill="#1f2530"><tspan font-style="italic">x</tspan></text><text x="9" y="-192.5" font-size="16" text-anchor="start" fill="#1f2530"><tspan font-style="italic">y</tspan></text><line x1="33" y1="-3.5" x2="33" y2="3.5" stroke="#1f2530" stroke-width="1.2"/><text x="33" y="19" font-size="15" text-anchor="middle" fill="#1f2530">2</text><line x1="66" y1="-3.5" x2="66" y2="3.5" stroke="#1f2530" stroke-width="1.2"/><text x="66" y="19" font-size="15" text-anchor="middle" fill="#1f2530">4</text><line x1="99" y1="-3.5" x2="99" y2="3.5" stroke="#1f2530" stroke-width="1.2"/><text x="99" y="19" font-size="15" text-anchor="middle" fill="#1f2530">6</text><line x1="132" y1="-3.5" x2="132" y2="3.5" stroke="#1f2530" stroke-width="1.2"/><text x="132" y="19" font-size="15" text-anchor="middle" fill="#1f2530">8</text><line x1="165" y1="-3.5" x2="165" y2="3.5" stroke="#1f2530" stroke-width="1.2"/><text x="165" y="19" font-size="15" text-anchor="middle" fill="#1f2530">10</text><line x1="-3.5" y1="-44" x2="3.5" y2="-44" stroke="#1f2530" stroke-width="1.2"/><text x="-7" y="-38.7" font-size="15" text-anchor="end" fill="#1f2530">2</text><line x1="-3.5" y1="-88" x2="3.5" y2="-88" stroke="#1f2530" stroke-width="1.2"/><text x="-7" y="-82.7" font-size="15" text-anchor="end" fill="#1f2530">4</text><line x1="-3.5" y1="-132" x2="3.5" y2="-132" stroke="#1f2530" stroke-width="1.2"/><line x1="-3.5" y1="-176" x2="3.5" y2="-176" stroke="#1f2530" stroke-width="1.2"/><line x1="-7" y1="-137.6" x2="171.6" y2="5.3" stroke="#2563c9" stroke-width="2"/><text x="75.9" y="-85.8" font-size="15" text-anchor="start" fill="#2563c9">30<tspan font-style="italic">x</tspan> + 50<tspan font-style="italic">y</tspan> = 300</text><line x1="-7" y1="-185.3" x2="138.6" y2="8.8" stroke="#4a7d3a" stroke-width="2"/><text x="39.6" y="-132" font-size="15" text-anchor="start" fill="#4a7d3a"><tspan font-style="italic">x</tspan> + <tspan font-style="italic">y</tspan> = 8</text><circle cx="0" cy="-132" r="3.8" fill="#c8324a"/><text x="-9" y="-126.7" font-size="15" text-anchor="end" fill="#c8324a">(0, 6)</text><circle cx="0" cy="-176" r="3.8" fill="#c8324a"/><text x="-9" y="-170.7" font-size="15" text-anchor="end" fill="#c8324a">(0, 8)</text><circle cx="82.5" cy="-66" r="3.8" fill="#c8324a"/><text x="75.5" y="-48" font-size="15" text-anchor="end" fill="#c8324a">(5, 3)</text></svg>

Det tillåtna området är triangeln mellan de två linjerna och *y*-axeln.
:::

Hörnen $(0, 6)$ och $(0, 8)$ ligger på *y*-axeln. Det tredje hörnet är
skärningspunkten mellan linjerna.

$$
\begin{cases}
30x + 50y = 300 \\
x + y = 8
\end{cases}
$$

Vi multiplicerar den andra ekvationen med $-30$, så att den får termen
$-30x$, och skriver upp systemet igen.

$$
\begin{cases}
30x + 50y = 300 \\
-30x - 30y = -240
\end{cases}
$$

Nu adderar vi ekvationerna ledvis, så att $x$-termerna tar ut varandra.

$$
\begin{aligned}
20y &= 60 \\
y &= 3
\end{aligned}
$$

Insättning i den andra ekvationen, $x + y = 8$, ger $x + 3 = 8$, alltså
$x = 5$. Det tredje hörnet är $(5, 3)$.

| Hörnpunkt | $K = 2\,000x + 4\,000y$ |
| --- | --- |
| $(0, 6)$ | $2\,000 \cdot 0 + 4\,000 \cdot 6 = 24\,000$ |
| $(0, 8)$ | $2\,000 \cdot 0 + 4\,000 \cdot 8 = 32\,000$ |
| $(5, 3)$ | $2\,000 \cdot 5 + 4\,000 \cdot 3 = 22\,000$ |

Lägst kostnad ger hörnet $(5, 3)$. Antalet bussar måste vara heltal, och
här är hörnets koordinater heltal, så valet går att genomföra.

**Svar:** 5 små och 3 stora bussar, som kostar 22 000 kr.
:::
:::

## När hörnet inte har heltalskoordinater

I exemplen ovan var hörnens koordinater heltal. Det är de inte alltid. Ger
hörnet till exempel 4,5 stolar går det valet inte att genomföra, och det
räcker inte att avrunda. Den avrundade punkten kan ligga utanför området,
och även om den ligger i området kan en annan heltalspunkt ge ett bättre
värde. Då prövar vi flera heltalspunkter i området och jämför målfunktionens
värden. Hörnets värde är en gräns: ingen heltalspunkt kan ge ett bättre värde
än det.

## När två hörn ger samma värde

Ibland ger två hörn exakt samma värde. Då är nivålinjen parallell med den
kant som förbinder hörnen, och **alla** punkter på kanten ger samma bästa
värde. Svaret är då inte en enda punkt. Måste svaret vara heltal kan det
finnas flera heltalspunkter på kanten som alla är lika bra.

::: exempel "Exempel 4 — Två hörn ger samma vinst (Mellan)"
hjälpmedel: utan
**Möbelsnickaren från Exempel 2 höjer priset på borden så att vinsten blir 600 kr per bord. Vinsten per stol är fortfarande 400 kr, och bivillkoren är desamma, så det tillåtna området har hörnen $(0, 0)$, $(10, 0)$, $(6, 4)$ och $(0, 8)$, där $x$ är antalet stolar och $y$ antalet bord. Hur många stolar och bord ska snickaren nu tillverka för att vinsten ska bli så stor som möjligt?**

::: figur
<svg class="dia-bred" viewBox="-41 -263 372 289" width="505" height="392" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="Det tillåtna området i exempel 4: under linjerna 2x plus 3y lika med 24 och x plus y lika med 10 i första kvadranten, med hörnen 0 komma 0, 10 komma 0, 6 komma 4 och 0 komma 8."><line x1="25" y1="9.2" x2="25" y2="-239.2" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="50" y1="9.2" x2="50" y2="-239.2" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="75" y1="9.2" x2="75" y2="-239.2" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="100" y1="9.2" x2="100" y2="-239.2" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="125" y1="9.2" x2="125" y2="-239.2" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="150" y1="9.2" x2="150" y2="-239.2" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="175" y1="9.2" x2="175" y2="-239.2" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="200" y1="9.2" x2="200" y2="-239.2" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="225" y1="9.2" x2="225" y2="-239.2" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="250" y1="9.2" x2="250" y2="-239.2" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="275" y1="9.2" x2="275" y2="-239.2" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="300" y1="9.2" x2="300" y2="-239.2" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="-10" y1="-23" x2="310" y2="-23" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="-10" y1="-46" x2="310" y2="-46" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="-10" y1="-69" x2="310" y2="-69" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="-10" y1="-92" x2="310" y2="-92" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="-10" y1="-115" x2="310" y2="-115" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="-10" y1="-138" x2="310" y2="-138" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="-10" y1="-161" x2="310" y2="-161" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="-10" y1="-184" x2="310" y2="-184" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="-10" y1="-207" x2="310" y2="-207" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="-10" y1="-230" x2="310" y2="-230" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><polygon points="0,0 250,0 150,-92 0,-184" fill="rgba(37,99,201,0.16)" stroke="none"/><line x1="-10" y1="0" x2="320" y2="0" stroke="#1f2530" stroke-width="1.6"/><polygon points="328,0 318,-4.5 318,4.5" fill="#1f2530"/><line x1="0" y1="9.2" x2="0" y2="-247.2" stroke="#1f2530" stroke-width="1.6"/><polygon points="0,-255.2 -4.5,-245.2 4.5,-245.2" fill="#1f2530"/><text x="326" y="18" font-size="14" text-anchor="end" fill="#1f2530"><tspan font-style="italic">x</tspan></text><text x="9" y="-248" font-size="14" text-anchor="start" fill="#1f2530"><tspan font-style="italic">y</tspan></text><line x1="50" y1="-3.5" x2="50" y2="3.5" stroke="#1f2530" stroke-width="1.2"/><text x="50" y="17" font-size="13" text-anchor="middle" fill="#1f2530">2</text><line x1="100" y1="-3.5" x2="100" y2="3.5" stroke="#1f2530" stroke-width="1.2"/><text x="100" y="17" font-size="13" text-anchor="middle" fill="#1f2530">4</text><line x1="150" y1="-3.5" x2="150" y2="3.5" stroke="#1f2530" stroke-width="1.2"/><text x="150" y="17" font-size="13" text-anchor="middle" fill="#1f2530">6</text><line x1="200" y1="-3.5" x2="200" y2="3.5" stroke="#1f2530" stroke-width="1.2"/><text x="200" y="17" font-size="13" text-anchor="middle" fill="#1f2530">8</text><line x1="250" y1="-3.5" x2="250" y2="3.5" stroke="#1f2530" stroke-width="1.2"/><line x1="300" y1="-3.5" x2="300" y2="3.5" stroke="#1f2530" stroke-width="1.2"/><text x="300" y="17" font-size="13" text-anchor="middle" fill="#1f2530">12</text><line x1="-3.5" y1="-46" x2="3.5" y2="-46" stroke="#1f2530" stroke-width="1.2"/><text x="-7" y="-41.4" font-size="13" text-anchor="end" fill="#1f2530">2</text><line x1="-3.5" y1="-92" x2="3.5" y2="-92" stroke="#1f2530" stroke-width="1.2"/><text x="-7" y="-87.4" font-size="13" text-anchor="end" fill="#1f2530">4</text><line x1="-3.5" y1="-138" x2="3.5" y2="-138" stroke="#1f2530" stroke-width="1.2"/><text x="-7" y="-133.4" font-size="13" text-anchor="end" fill="#1f2530">6</text><line x1="-3.5" y1="-184" x2="3.5" y2="-184" stroke="#1f2530" stroke-width="1.2"/><line x1="-3.5" y1="-230" x2="3.5" y2="-230" stroke="#1f2530" stroke-width="1.2"/><text x="-7" y="-225.4" font-size="13" text-anchor="end" fill="#1f2530">10</text><line x1="-7" y1="-188.4" x2="310" y2="6.2" stroke="#2563c9" stroke-width="2"/><text x="203" y="-63.2" font-size="13" text-anchor="start" fill="#2563c9">2<tspan font-style="italic">x</tspan> + 3<tspan font-style="italic">y</tspan> = 24</text><line x1="-7" y1="-236.4" x2="260" y2="9.2" stroke="#4a7d3a" stroke-width="2"/><text x="60" y="-184" font-size="13" text-anchor="start" fill="#4a7d3a"><tspan font-style="italic">x</tspan> + <tspan font-style="italic">y</tspan> = 10</text><circle cx="0" cy="0" r="3.8" fill="#c8324a"/><text x="-7" y="16" font-size="13" text-anchor="end" fill="#c8324a">(0, 0)</text><circle cx="250" cy="0" r="3.8" fill="#c8324a"/><text x="250" y="19" font-size="13" text-anchor="middle" fill="#c8324a">(10, 0)</text><circle cx="150" cy="-92" r="3.8" fill="#c8324a"/><text x="143" y="-76" font-size="13" text-anchor="end" fill="#c8324a">(6, 4)</text><circle cx="0" cy="-184" r="3.8" fill="#c8324a"/><text x="-9" y="-179.4" font-size="13" text-anchor="end" fill="#c8324a">(0, 8)</text></svg>
<svg class="dia-smal" style="max-width:300px;width:100%;height:auto;display:none" viewBox="-45 -222 240 250" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="Det tillåtna området i exempel 4: under linjerna 2x plus 3y lika med 24 och x plus y lika med 10 i första kvadranten, med hörnen 0 komma 0, 10 komma 0, 6 komma 4 och 0 komma 8."><line x1="14" y1="11.4" x2="14" y2="-197.6" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="28" y1="11.4" x2="28" y2="-197.6" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="42" y1="11.4" x2="42" y2="-197.6" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="56" y1="11.4" x2="56" y2="-197.6" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="70" y1="11.4" x2="70" y2="-197.6" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="84" y1="11.4" x2="84" y2="-197.6" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="98" y1="11.4" x2="98" y2="-197.6" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="112" y1="11.4" x2="112" y2="-197.6" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="126" y1="11.4" x2="126" y2="-197.6" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="140" y1="11.4" x2="140" y2="-197.6" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="154" y1="11.4" x2="154" y2="-197.6" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="168" y1="11.4" x2="168" y2="-197.6" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="-8.4" y1="-19" x2="173.6" y2="-19" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="-8.4" y1="-38" x2="173.6" y2="-38" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="-8.4" y1="-57" x2="173.6" y2="-57" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="-8.4" y1="-76" x2="173.6" y2="-76" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="-8.4" y1="-95" x2="173.6" y2="-95" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="-8.4" y1="-114" x2="173.6" y2="-114" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="-8.4" y1="-133" x2="173.6" y2="-133" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="-8.4" y1="-152" x2="173.6" y2="-152" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="-8.4" y1="-171" x2="173.6" y2="-171" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="-8.4" y1="-190" x2="173.6" y2="-190" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><polygon points="0,0 140,0 84,-76 0,-152" fill="rgba(37,99,201,0.16)" stroke="none"/><line x1="-8.4" y1="0" x2="183.6" y2="0" stroke="#1f2530" stroke-width="1.6"/><polygon points="191.6,0 181.6,-4.5 181.6,4.5" fill="#1f2530"/><line x1="0" y1="11.4" x2="0" y2="-205.6" stroke="#1f2530" stroke-width="1.6"/><polygon points="0,-213.6 -4.5,-203.6 4.5,-203.6" fill="#1f2530"/><text x="189.6" y="20" font-size="16" text-anchor="end" fill="#1f2530"><tspan font-style="italic">x</tspan></text><text x="9" y="-205.3" font-size="16" text-anchor="start" fill="#1f2530"><tspan font-style="italic">y</tspan></text><line x1="28" y1="-3.5" x2="28" y2="3.5" stroke="#1f2530" stroke-width="1.2"/><text x="28" y="19" font-size="15" text-anchor="middle" fill="#1f2530">2</text><line x1="56" y1="-3.5" x2="56" y2="3.5" stroke="#1f2530" stroke-width="1.2"/><text x="56" y="19" font-size="15" text-anchor="middle" fill="#1f2530">4</text><line x1="84" y1="-3.5" x2="84" y2="3.5" stroke="#1f2530" stroke-width="1.2"/><text x="84" y="19" font-size="15" text-anchor="middle" fill="#1f2530">6</text><line x1="112" y1="-3.5" x2="112" y2="3.5" stroke="#1f2530" stroke-width="1.2"/><line x1="140" y1="-3.5" x2="140" y2="3.5" stroke="#1f2530" stroke-width="1.2"/><line x1="168" y1="-3.5" x2="168" y2="3.5" stroke="#1f2530" stroke-width="1.2"/><line x1="-3.5" y1="-38" x2="3.5" y2="-38" stroke="#1f2530" stroke-width="1.2"/><text x="-7" y="-32.7" font-size="15" text-anchor="end" fill="#1f2530">2</text><line x1="-3.5" y1="-76" x2="3.5" y2="-76" stroke="#1f2530" stroke-width="1.2"/><text x="-7" y="-70.7" font-size="15" text-anchor="end" fill="#1f2530">4</text><line x1="-3.5" y1="-114" x2="3.5" y2="-114" stroke="#1f2530" stroke-width="1.2"/><text x="-7" y="-108.7" font-size="15" text-anchor="end" fill="#1f2530">6</text><line x1="-3.5" y1="-152" x2="3.5" y2="-152" stroke="#1f2530" stroke-width="1.2"/><line x1="-3.5" y1="-190" x2="3.5" y2="-190" stroke="#1f2530" stroke-width="1.2"/><text x="-7" y="-184.7" font-size="15" text-anchor="end" fill="#1f2530">10</text><line x1="-7" y1="-158.4" x2="173.6" y2="5.1" stroke="#2563c9" stroke-width="2"/><text x="88.2" y="-100.7" font-size="15" text-anchor="start" fill="#2563c9">2<tspan font-style="italic">x</tspan> + 3<tspan font-style="italic">y</tspan> = 24</text><line x1="-7" y1="-199.5" x2="145.6" y2="7.6" stroke="#4a7d3a" stroke-width="2"/><text x="33.6" y="-152" font-size="15" text-anchor="start" fill="#4a7d3a"><tspan font-style="italic">x</tspan> + <tspan font-style="italic">y</tspan> = 10</text><circle cx="0" cy="0" r="3.8" fill="#c8324a"/><text x="-7" y="18" font-size="15" text-anchor="end" fill="#c8324a">(0, 0)</text><circle cx="140" cy="0" r="3.8" fill="#c8324a"/><text x="140" y="21" font-size="15" text-anchor="middle" fill="#c8324a">(10, 0)</text><circle cx="84" cy="-76" r="3.8" fill="#c8324a"/><text x="77" y="-58" font-size="15" text-anchor="end" fill="#c8324a">(6, 4)</text><circle cx="0" cy="-152" r="3.8" fill="#c8324a"/><text x="-9" y="-146.7" font-size="15" text-anchor="end" fill="#c8324a">(0, 8)</text></svg>

Det tillåtna området med hörnpunkterna.
:::

::: handskrift
typ: optkant
:::

::: textlosning
Den nya målfunktionen är $V = 400x + 600y$. Vi beräknar vinsten i varje
hörn.

| Hörnpunkt | $V = 400x + 600y$ |
| --- | --- |
| $(0, 0)$ | $400 \cdot 0 + 600 \cdot 0 = 0$ |
| $(10, 0)$ | $400 \cdot 10 + 600 \cdot 0 = 4\,000$ |
| $(6, 4)$ | $400 \cdot 6 + 600 \cdot 4 = 4\,800$ |
| $(0, 8)$ | $400 \cdot 0 + 600 \cdot 8 = 4\,800$ |

Två hörn ger den största vinsten, 4 800 kr. Då ger alla punkter på kanten
mellan $(6, 4)$ och $(0, 8)$ samma vinst. Kanten ligger på linjen
$2x + 3y = 24$, och nivålinjen $400x + 600y = 4\,800$ är samma linje, för
om båda led delas med 200 blir den $2x + 3y = 24$.

::: figur
<svg class="dia-bred" viewBox="-41 -263 372 289" width="505" height="392" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="Det tillåtna området i exempel 4. Kanten mellan hörnen 6 komma 4 och 0 komma 8 är markerad med rött, och heltalspunkterna 0 komma 8, 3 komma 6 och 6 komma 4 på kanten är markerade."><line x1="25" y1="9.2" x2="25" y2="-239.2" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="50" y1="9.2" x2="50" y2="-239.2" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="75" y1="9.2" x2="75" y2="-239.2" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="100" y1="9.2" x2="100" y2="-239.2" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="125" y1="9.2" x2="125" y2="-239.2" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="150" y1="9.2" x2="150" y2="-239.2" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="175" y1="9.2" x2="175" y2="-239.2" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="200" y1="9.2" x2="200" y2="-239.2" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="225" y1="9.2" x2="225" y2="-239.2" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="250" y1="9.2" x2="250" y2="-239.2" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="275" y1="9.2" x2="275" y2="-239.2" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="300" y1="9.2" x2="300" y2="-239.2" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="-10" y1="-23" x2="310" y2="-23" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="-10" y1="-46" x2="310" y2="-46" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="-10" y1="-69" x2="310" y2="-69" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="-10" y1="-92" x2="310" y2="-92" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="-10" y1="-115" x2="310" y2="-115" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="-10" y1="-138" x2="310" y2="-138" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="-10" y1="-161" x2="310" y2="-161" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="-10" y1="-184" x2="310" y2="-184" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="-10" y1="-207" x2="310" y2="-207" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="-10" y1="-230" x2="310" y2="-230" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><polygon points="0,0 250,0 150,-92 0,-184" fill="rgba(37,99,201,0.16)" stroke="none"/><line x1="-10" y1="0" x2="320" y2="0" stroke="#1f2530" stroke-width="1.6"/><polygon points="328,0 318,-4.5 318,4.5" fill="#1f2530"/><line x1="0" y1="9.2" x2="0" y2="-247.2" stroke="#1f2530" stroke-width="1.6"/><polygon points="0,-255.2 -4.5,-245.2 4.5,-245.2" fill="#1f2530"/><text x="326" y="18" font-size="14" text-anchor="end" fill="#1f2530"><tspan font-style="italic">x</tspan></text><text x="9" y="-248" font-size="14" text-anchor="start" fill="#1f2530"><tspan font-style="italic">y</tspan></text><line x1="50" y1="-3.5" x2="50" y2="3.5" stroke="#1f2530" stroke-width="1.2"/><text x="50" y="17" font-size="13" text-anchor="middle" fill="#1f2530">2</text><line x1="100" y1="-3.5" x2="100" y2="3.5" stroke="#1f2530" stroke-width="1.2"/><text x="100" y="17" font-size="13" text-anchor="middle" fill="#1f2530">4</text><line x1="150" y1="-3.5" x2="150" y2="3.5" stroke="#1f2530" stroke-width="1.2"/><text x="150" y="17" font-size="13" text-anchor="middle" fill="#1f2530">6</text><line x1="200" y1="-3.5" x2="200" y2="3.5" stroke="#1f2530" stroke-width="1.2"/><text x="200" y="17" font-size="13" text-anchor="middle" fill="#1f2530">8</text><line x1="250" y1="-3.5" x2="250" y2="3.5" stroke="#1f2530" stroke-width="1.2"/><line x1="300" y1="-3.5" x2="300" y2="3.5" stroke="#1f2530" stroke-width="1.2"/><text x="300" y="17" font-size="13" text-anchor="middle" fill="#1f2530">12</text><line x1="-3.5" y1="-46" x2="3.5" y2="-46" stroke="#1f2530" stroke-width="1.2"/><text x="-7" y="-41.4" font-size="13" text-anchor="end" fill="#1f2530">2</text><line x1="-3.5" y1="-92" x2="3.5" y2="-92" stroke="#1f2530" stroke-width="1.2"/><text x="-7" y="-87.4" font-size="13" text-anchor="end" fill="#1f2530">4</text><line x1="-3.5" y1="-138" x2="3.5" y2="-138" stroke="#1f2530" stroke-width="1.2"/><text x="-7" y="-133.4" font-size="13" text-anchor="end" fill="#1f2530">6</text><line x1="-3.5" y1="-184" x2="3.5" y2="-184" stroke="#1f2530" stroke-width="1.2"/><line x1="-3.5" y1="-230" x2="3.5" y2="-230" stroke="#1f2530" stroke-width="1.2"/><text x="-7" y="-225.4" font-size="13" text-anchor="end" fill="#1f2530">10</text><line x1="-7" y1="-188.4" x2="310" y2="6.2" stroke="#2563c9" stroke-width="2"/><text x="203" y="-63.2" font-size="13" text-anchor="start" fill="#2563c9">2<tspan font-style="italic">x</tspan> + 3<tspan font-style="italic">y</tspan> = 24</text><line x1="-7" y1="-236.4" x2="260" y2="9.2" stroke="#4a7d3a" stroke-width="2"/><text x="60" y="-184" font-size="13" text-anchor="start" fill="#4a7d3a"><tspan font-style="italic">x</tspan> + <tspan font-style="italic">y</tspan> = 10</text><line x1="0" y1="-184" x2="150" y2="-92" stroke="#c8324a" stroke-width="4"/><circle cx="0" cy="0" r="3.8" fill="#1f2530"/><text x="-7" y="16" font-size="13" text-anchor="end" fill="#1f2530">(0, 0)</text><circle cx="250" cy="0" r="3.8" fill="#1f2530"/><text x="250" y="19" font-size="13" text-anchor="middle" fill="#1f2530">(10, 0)</text><circle cx="150" cy="-92" r="4.6" fill="#2563c9"/><text x="143" y="-76" font-size="13" text-anchor="end" fill="#2563c9">(6, 4)</text><circle cx="75" cy="-138" r="4.6" fill="#2563c9"/><text x="68" y="-122" font-size="13" text-anchor="end" fill="#2563c9">(3, 6)</text><circle cx="0" cy="-184" r="4.6" fill="#2563c9"/><text x="-9" y="-179.4" font-size="13" text-anchor="end" fill="#2563c9">(0, 8)</text></svg>
<svg class="dia-smal" style="max-width:300px;width:100%;height:auto;display:none" viewBox="-45 -222 240 250" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="Det tillåtna området i exempel 4. Kanten mellan hörnen 6 komma 4 och 0 komma 8 är markerad med rött, och heltalspunkterna 0 komma 8, 3 komma 6 och 6 komma 4 på kanten är markerade."><line x1="14" y1="11.4" x2="14" y2="-197.6" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="28" y1="11.4" x2="28" y2="-197.6" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="42" y1="11.4" x2="42" y2="-197.6" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="56" y1="11.4" x2="56" y2="-197.6" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="70" y1="11.4" x2="70" y2="-197.6" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="84" y1="11.4" x2="84" y2="-197.6" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="98" y1="11.4" x2="98" y2="-197.6" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="112" y1="11.4" x2="112" y2="-197.6" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="126" y1="11.4" x2="126" y2="-197.6" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="140" y1="11.4" x2="140" y2="-197.6" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="154" y1="11.4" x2="154" y2="-197.6" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="168" y1="11.4" x2="168" y2="-197.6" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="-8.4" y1="-19" x2="173.6" y2="-19" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="-8.4" y1="-38" x2="173.6" y2="-38" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="-8.4" y1="-57" x2="173.6" y2="-57" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="-8.4" y1="-76" x2="173.6" y2="-76" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="-8.4" y1="-95" x2="173.6" y2="-95" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="-8.4" y1="-114" x2="173.6" y2="-114" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="-8.4" y1="-133" x2="173.6" y2="-133" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="-8.4" y1="-152" x2="173.6" y2="-152" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="-8.4" y1="-171" x2="173.6" y2="-171" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><line x1="-8.4" y1="-190" x2="173.6" y2="-190" stroke="rgba(31,37,48,0.15)" stroke-width="1"/><polygon points="0,0 140,0 84,-76 0,-152" fill="rgba(37,99,201,0.16)" stroke="none"/><line x1="-8.4" y1="0" x2="183.6" y2="0" stroke="#1f2530" stroke-width="1.6"/><polygon points="191.6,0 181.6,-4.5 181.6,4.5" fill="#1f2530"/><line x1="0" y1="11.4" x2="0" y2="-205.6" stroke="#1f2530" stroke-width="1.6"/><polygon points="0,-213.6 -4.5,-203.6 4.5,-203.6" fill="#1f2530"/><text x="189.6" y="20" font-size="16" text-anchor="end" fill="#1f2530"><tspan font-style="italic">x</tspan></text><text x="9" y="-205.3" font-size="16" text-anchor="start" fill="#1f2530"><tspan font-style="italic">y</tspan></text><line x1="28" y1="-3.5" x2="28" y2="3.5" stroke="#1f2530" stroke-width="1.2"/><text x="28" y="19" font-size="15" text-anchor="middle" fill="#1f2530">2</text><line x1="56" y1="-3.5" x2="56" y2="3.5" stroke="#1f2530" stroke-width="1.2"/><text x="56" y="19" font-size="15" text-anchor="middle" fill="#1f2530">4</text><line x1="84" y1="-3.5" x2="84" y2="3.5" stroke="#1f2530" stroke-width="1.2"/><text x="84" y="19" font-size="15" text-anchor="middle" fill="#1f2530">6</text><line x1="112" y1="-3.5" x2="112" y2="3.5" stroke="#1f2530" stroke-width="1.2"/><line x1="140" y1="-3.5" x2="140" y2="3.5" stroke="#1f2530" stroke-width="1.2"/><line x1="168" y1="-3.5" x2="168" y2="3.5" stroke="#1f2530" stroke-width="1.2"/><line x1="-3.5" y1="-38" x2="3.5" y2="-38" stroke="#1f2530" stroke-width="1.2"/><text x="-7" y="-32.7" font-size="15" text-anchor="end" fill="#1f2530">2</text><line x1="-3.5" y1="-76" x2="3.5" y2="-76" stroke="#1f2530" stroke-width="1.2"/><text x="-7" y="-70.7" font-size="15" text-anchor="end" fill="#1f2530">4</text><line x1="-3.5" y1="-114" x2="3.5" y2="-114" stroke="#1f2530" stroke-width="1.2"/><text x="-7" y="-108.7" font-size="15" text-anchor="end" fill="#1f2530">6</text><line x1="-3.5" y1="-152" x2="3.5" y2="-152" stroke="#1f2530" stroke-width="1.2"/><line x1="-3.5" y1="-190" x2="3.5" y2="-190" stroke="#1f2530" stroke-width="1.2"/><text x="-7" y="-184.7" font-size="15" text-anchor="end" fill="#1f2530">10</text><line x1="-7" y1="-158.4" x2="173.6" y2="5.1" stroke="#2563c9" stroke-width="2"/><text x="88.2" y="-100.7" font-size="15" text-anchor="start" fill="#2563c9">2<tspan font-style="italic">x</tspan> + 3<tspan font-style="italic">y</tspan> = 24</text><line x1="-7" y1="-199.5" x2="145.6" y2="7.6" stroke="#4a7d3a" stroke-width="2"/><text x="33.6" y="-152" font-size="15" text-anchor="start" fill="#4a7d3a"><tspan font-style="italic">x</tspan> + <tspan font-style="italic">y</tspan> = 10</text><line x1="0" y1="-152" x2="84" y2="-76" stroke="#c8324a" stroke-width="4"/><circle cx="0" cy="0" r="3.8" fill="#1f2530"/><text x="-7" y="18" font-size="15" text-anchor="end" fill="#1f2530">(0, 0)</text><circle cx="140" cy="0" r="3.8" fill="#1f2530"/><text x="140" y="21" font-size="15" text-anchor="middle" fill="#1f2530">(10, 0)</text><circle cx="84" cy="-76" r="4.6" fill="#2563c9"/><text x="77" y="-58" font-size="15" text-anchor="end" fill="#2563c9">(6, 4)</text><circle cx="42" cy="-114" r="4.6" fill="#2563c9"/><text x="35" y="-96" font-size="15" text-anchor="end" fill="#2563c9">(3, 6)</text><circle cx="0" cy="-152" r="4.6" fill="#2563c9"/><text x="-9" y="-146.7" font-size="15" text-anchor="end" fill="#2563c9">(0, 8)</text></svg>

Kanten mellan $(6, 4)$ och $(0, 8)$ är markerad med rött. Varje punkt på kanten ger vinsten 4 800 kr. De blå prickarna är kantens heltalspunkter.
:::

Snickaren kan bara tillverka hela stolar och bord. Vi söker därför
heltalspunkter på kanten, där $x$ går från 0 till 6. Löser vi ut $y$ ur
$2x + 3y = 24$ får vi $y = \dfrac{24 - 2x}{3}$, som är ett heltal för
$x = 0$, $x = 3$ och $x = 6$. Det ger punkterna $(0, 8)$, $(3, 6)$ och
$(6, 4)$.

Kontroll av mittpunkten: $400 \cdot 3 + 600 \cdot 6 = 4\,800$.

**Svar:** Vinsten blir 4 800 kr med 0 stolar och 8 bord, 3 stolar och 6 bord
eller 6 stolar och 4 bord.
:::
:::

::: sammanfattning "Sammanfattning"

::: sampunkt "Begrepp"
- **Variabler**: det vi väljer, till exempel antal stolar $x$ och bord $y$.
- **Bivillkor**: begränsningar skrivna som olikheter, även $x \geq 0$ och
  $y \geq 0$.
- **Tillåtet område**: där alla bivillkor gäller.
- **Målfunktion**: det som ska maximeras eller minimeras.
:::

::: sampunkt "Hörnpunktsmetoden"
- Är området begränsat finns största och minsta värdet i en **hörnpunkt**.
- Beräkna målfunktionen i varje hörn och jämför.
- Hörn mellan två sneda linjer beräknas med ett **ekvationssystem**.

::: figur
<svg viewBox="8 0 176 108" width="239" height="147" xmlns="http://www.w3.org/2000/svg" font-family="Poppins, system-ui, sans-serif" role="img" aria-label="Ett tillåtet område i första kvadranten med fyra hörnpunkter. En streckad nivålinje för målfunktionen nuddar området i den hörnpunkt där det största värdet finns."><polygon points="24,92 108,92 80,50 24,22" fill="#2563c9" fill-opacity="0.16" stroke="#2563c9" stroke-width="1.8"/><line x1="14" y1="92" x2="140" y2="92" stroke="#1f2530" stroke-width="1.4" stroke-linecap="butt"/><polygon points="148,92 140,95.6 140,88.4" fill="#1f2530"/><line x1="24" y1="102" x2="24" y2="12" stroke="#1f2530" stroke-width="1.4" stroke-linecap="butt"/><polygon points="24,4 27.6,12 20.4,12" fill="#1f2530"/><text x="142" y="107" text-anchor="middle" font-size="14" fill="#1f2530"><tspan font-style="italic">x</tspan></text><text x="18" y="12" text-anchor="end" font-size="14" fill="#1f2530"><tspan font-style="italic">y</tspan></text><line x1="46.4" y1="27.6" x2="123.4" y2="78.9" stroke="#c8324a" stroke-width="1.8" stroke-dasharray="5 3"/><circle cx="24" cy="92" r="3" fill="#1f2530"/><circle cx="108" cy="92" r="3" fill="#1f2530"/><circle cx="80" cy="50" r="3" fill="#1f2530"/><circle cx="24" cy="22" r="3" fill="#1f2530"/><circle cx="80" cy="50" r="4.2" fill="#c8324a"/><text x="29" y="62.6" text-anchor="start" font-size="14" fill="#1f2530">tillåtet</text><text x="29" y="78.7" text-anchor="start" font-size="14" fill="#1f2530">område</text><text x="128.4" y="83.9" text-anchor="start" font-size="14" fill="#c8324a">nivålinje</text></svg>
:::
:::

::: sampunkt "Arbetsgång"
1. Variabler, bivillkor och målfunktion.
2. Rita det tillåtna området.
3. Bestäm hörnpunkterna och beräkna målfunktionen i dem.
4. Svara i sammanhanget.
:::

::: sampunkt "Nivålinjer och specialfall"
- **Nivålinje**: målfunktionen lika med en konstant. Alla är parallella.
- Två hörn med samma värde: hela kanten emellan är lika bra.
- Obegränsat område: en kostnad har sitt minsta värde i ett hörn, men inget
  största värde.
- Antal måste vara **heltal**. Avrunda inte hörnet, utan pröva heltalspunkter
  i området.
:::
:::
